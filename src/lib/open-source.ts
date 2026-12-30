import { SITE } from "@/lib/site";

// PRs to repos owned by these accounts are never shown: my own accounts, then friends' repos.
export const EXCLUDED_OWNERS = ["shubhook", "shiphook", "tushar00045", "shubhamgupta24b-rgb"];

// Entries are "owner/repo" for a whole repo or "owner/repo#123" for one PR. Case does not matter.
export const HIDDEN: string[] = [];

// Pinned entries are listed first, in this order. The rest follow, merged, then open, then closed, newest first.
export const PINNED: string[] = [];

const REVALIDATE = 6 * 60 * 60;
const PAGE_SIZE = 100;

export const STATUS_ORDER: PullRequestStatus[] = ["merged", "open", "closed"];

// The GitHub search filters that list every PR in one status, for the "Show all" links.
export const STATUS_QUERY: Record<PullRequestStatus, string[]> = {
  merged: ["is:merged"],
  open: ["is:open", "-is:draft"],
  closed: ["is:closed", "is:unmerged"],
};

export type PullRequestStatus = "merged" | "open" | "closed";

export type PullRequest = {
  url: string;
  title: string;
  number: number;
  owner: string;
  repo: string;
  status: PullRequestStatus;
  date: string;
};

type SearchItem = {
  html_url: string;
  title: string;
  number: number;
  state: "open" | "closed";
  draft?: boolean;
  created_at: string;
  closed_at: string | null;
  repository_url: string;
  pull_request?: { merged_at: string | null };
};

function matches(list: string[], repo: string, number: number) {
  const keys = [repo, `${repo}#${number}`].map((key) => key.toLowerCase());
  return list.findIndex((entry) => keys.includes(entry.toLowerCase()));
}

function toPullRequest(item: SearchItem): PullRequest | null {
  const [owner, repo] = item.repository_url.split("/").slice(-2);
  if (!owner || !repo) return null;
  if (EXCLUDED_OWNERS.some((name) => name.toLowerCase() === owner.toLowerCase())) return null;

  const mergedAt = item.pull_request?.merged_at;
  if (mergedAt) {
    return { url: item.html_url, title: item.title, number: item.number, owner, repo, status: "merged", date: mergedAt };
  }
  if (item.state === "closed") {
    return { url: item.html_url, title: item.title, number: item.number, owner, repo, status: "closed", date: item.closed_at ?? item.created_at };
  }
  // Drafts are not under review yet.
  if (item.draft) return null;
  return { url: item.html_url, title: item.title, number: item.number, owner, repo, status: "open", date: item.created_at };
}

export async function getPullRequests(
  user: string = SITE.githubHandle,
): Promise<PullRequest[] | null> {
  const query = ["is:pr", `author:${user}`, ...EXCLUDED_OWNERS.map((owner) => `-user:${owner}`)].join(" ");
  const headers: HeadersInit = {
    Accept: "application/vnd.github+json",
    "X-GitHub-Api-Version": "2022-11-28",
  };
  if (process.env.GITHUB_TOKEN) headers.Authorization = `Bearer ${process.env.GITHUB_TOKEN}`;

  const items = new Map<string, SearchItem>();
  for (const page of [1, 2]) {
    const res = await fetch(
      `https://api.github.com/search/issues?q=${encodeURIComponent(query)}&sort=created&order=desc&per_page=${PAGE_SIZE}&page=${page}`,
      { headers, next: { revalidate: REVALIDATE }, signal: AbortSignal.timeout(5000) },
    ).catch(() => null);
    const data: { items?: SearchItem[]; total_count?: number } | null = res?.ok
      ? await res.json().catch(() => null)
      : null;
    if (!Array.isArray(data?.items)) {
      if (page === 1) return null;
      break;
    }

    // A new PR can move the last result from page one onto page two between requests.
    for (const item of data.items) {
      if (!items.has(item.html_url)) items.set(item.html_url, item);
    }
    if (data.items.length < PAGE_SIZE || (data.total_count ?? Infinity) <= page * PAGE_SIZE) break;
  }

  const prs = [...items.values()]
    .map(toPullRequest)
    .filter((pr): pr is PullRequest => pr !== null)
    .filter((pr) => matches(HIDDEN, `${pr.owner}/${pr.repo}`, pr.number) === -1);

  const rank = (pr: PullRequest) => {
    const index = matches(PINNED, `${pr.owner}/${pr.repo}`, pr.number);
    return index === -1 ? PINNED.length : index;
  };
  const group = (pr: PullRequest) => STATUS_ORDER.indexOf(pr.status);
  return prs.sort(
    (a, b) => rank(a) - rank(b) || group(a) - group(b) || b.date.localeCompare(a.date),
  );
}

export type DiffStat = { additions: number; deletions: number };

// Lines added and removed in one PR. The search API leaves these out, so each PR needs its own call.
export async function getDiffStat(pr: PullRequest): Promise<DiffStat | null> {
  const headers: HeadersInit = {
    Accept: "application/vnd.github+json",
    "X-GitHub-Api-Version": "2022-11-28",
  };
  if (process.env.GITHUB_TOKEN) headers.Authorization = `Bearer ${process.env.GITHUB_TOKEN}`;
  const res = await fetch(`https://api.github.com/repos/${pr.owner}/${pr.repo}/pulls/${pr.number}`, {
    headers,
    next: { revalidate: REVALIDATE },
    signal: AbortSignal.timeout(5000),
  }).catch(() => null);
  if (!res?.ok) return null;
  const data = (await res.json().catch(() => null)) as Partial<DiffStat> | null;
  if (typeof data?.additions !== "number" || typeof data?.deletions !== "number") return null;
  return { additions: data.additions, deletions: data.deletions };
}
