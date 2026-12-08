// Worst-case data for /dev/break-ui. Every value is something real data could plausibly hold.
// None of the content types have length limits (content.ts, off-the-grid.ts and the post
// frontmatter schema only require non-empty strings), so long values are long but believable.
import type { StaticImageData } from "next/image";

import huddlePreview from "@/assets/projects/huddle.png";
import type { Project, Work } from "@/lib/content";
import type { ContributionDay, Contributions } from "@/lib/github";
import type { GridItem, GridKey } from "@/lib/off-the-grid";
import type { PullRequest } from "@/lib/open-source";
import type { PostMeta } from "@/lib/posts";

export type DataSet = {
  work: Work[];
  projects: Project[];
  posts: PostMeta[];
  prs: PullRequest[] | null;
  contributions: Contributions | null;
  grid: Record<GridKey, GridItem[]>;
};

const REPO = "https://github.com/shubhook/helm";

// --- Projects list rows -------------------------------------------------------------------

export const WORST_WORK: Work[] = [
  {
    // Long name, in development, so the anvil and the "still building" tape sit beside it.
    org: "Northwind Observability Pipeline",
    role: "Self-hosted feature flags with audit logs, SSO and per-environment rollouts for teams",
    when: "2019 to present",
    inDevelopment: true,
    codeUrl: REPO,
  },
  {
    org: "Jo",
    role: "CLI",
    when: "2026",
    codeUrl: REPO,
  },
  {
    // A repo name used as the project name: one long word with no break opportunities.
    org: "terraform-provider-northwind-industries-holdings",
    role: "github.com/aleksandra-wisniewska-kowalczyk/terraform-provider-northwind-industries-holdings",
    when: "2024 to 2026",
    codeUrl: REPO,
  },
];

// --- Posts --------------------------------------------------------------------------------

function post(partial: Partial<PostMeta> & Pick<PostMeta, "slug" | "title">): PostMeta {
  return {
    description: "Notes from building things.",
    tags: [],
    date: "2026-11-30",
    dateLabel: "Nov 30, 2026",
    minutes: 6,
    words: 1300,
    ...partial,
  };
}

export const WORST_POSTS: PostMeta[] = [
  post({
    slug: "integration-tests",
    title:
      "Why I stopped writing integration tests for my Rust code editor and started recording agent sessions instead",
    description:
      "Six months of flaky end-to-end tests, a 40 minute CI run and one afternoon with a session recorder. What changed, what broke, and the three tests I kept.",
    tags: [
      "rust",
      "testing",
      "ai-agents",
      "developer-experience-and-tooling",
      "ci",
      "helm",
      "debugging",
      "observability",
    ],
    date: "2026-12-01",
    dateLabel: "Dec 1, 2026",
    minutes: 38,
  }),
  post({
    slug: "use-sync-external-store",
    // One long identifier in the title, the way code-heavy posts are often named.
    title: "useSyncExternalStoreWithSelector",
    description:
      "https://github.com/facebook/react/blob/main/packages/use-sync-external-store/src/useSyncExternalStoreWithSelector.js",
    tags: ["react"],
    date: "2026-05-09",
    dateLabel: "May 9, 2026",
    minutes: 1,
  }),
  post({
    slug: "hi",
    title: "Hi",
    description: "Hi.",
    tags: [],
    date: "2025-12-25",
    dateLabel: "Dec 25, 2025",
    minutes: 1,
  }),
  post({
    slug: "zażółć",
    title: "Zażółć gęślą jaźń: Unicode in file names on Windows, macOS and Linux",
    description: "Ðiều gì xảy ra khi tên tệp có dấu? 文件名 and emoji 🧑🏽‍💻 in paths.",
    tags: ["unicode", "windows"],
    date: "2025-02-11",
    dateLabel: "Feb 11, 2025",
    minutes: 12,
  }),
];

// --- Projects grid ------------------------------------------------------------------------

function project(partial: Partial<Project> & Pick<Project, "slug" | "name">): Project {
  return {
    status: "live",
    dek: "",
    about: "",
    highlights: [],
    stack: [],
    codeUrl: REPO,
    previewImage: huddlePreview as StaticImageData,
    ...partial,
  };
}

export const WORST_PROJECTS: Project[] = [
  project({
    slug: "northwind",
    name: "Northwind Observability Pipeline",
    status: "building",
    inDevelopment: true,
    dek: "Self-hosted feature flags with audit logs, SSO, per-environment rollouts and a staged kill switch for every flag.",
    about:
      "A feature flag service that runs inside your own network. Flags roll out per environment, every change lands in an audit log, and any flag can be killed from the CLI.",
    highlights: [
      "Rollouts by environment, percentage, or a list of user IDs from a CSV upload",
      "SSO through SAML or OIDC",
      "Audit log with the before and after value of every change",
      "Kill switch from the CLI",
      "SDKs for TypeScript, Go and Rust",
      "A sixth highlight that should never render",
    ],
    stack: [
      "typescript", "react", "tailwind", "vite", "bun", "node", "express", "websocket",
      "postgres", "prisma", "redis", "gemini", "zod", "radix", "docker", "vitest",
    ],
    codeUrl: REPO,
  }),
  project({
    slug: "jo",
    name: "Jo",
    status: "archived",
    dek: "CLI.",
    about: "A CLI.",
    highlights: [],
    stack: ["bun"],
  }),
  project({
    slug: "terraform-provider",
    name: "terraform-provider-northwind-industries-holdings",
    status: "live",
    dek: "github.com/aleksandra-wisniewska-kowalczyk/terraform-provider-northwind-industries-holdings",
    about: "Manage Northwind resources from Terraform.",
    highlights: ["Imports existing resources"],
    stack: ["typescript", "docker"],
    liveUrl: "https://registry.terraform.io",
  }),
];

// --- Pull requests ------------------------------------------------------------------------

function pr(
  partial: Partial<PullRequest> & Pick<PullRequest, "title" | "owner" | "repo" | "status" | "number">,
): PullRequest {
  return {
    url: `https://github.com/${partial.owner}/${partial.repo}/pull/${partial.number}`,
    date: "2026-11-20T10:00:00Z",
    ...partial,
  };
}

const LONG_OWNER = "aleksandra-wisniewska-kowalczyk";
const LONG_REPO = "terraform-provider-northwind-industries-holdings";

const WORST_MERGED: PullRequest[] = [
  pr({
    status: "merged",
    number: 48213,
    owner: "vercel",
    repo: "next.js",
    title:
      "fix(router): preserve scroll position when navigating back from a parallel route with an intercepted modal",
  }),
  pr({ status: "merged", number: 7, owner: LONG_OWNER, repo: LONG_REPO, title: "Fix typo" }),
  pr({
    status: "merged",
    number: 1,
    owner: "a",
    repo: "x",
    title: "docs: update README.md",
    date: "2019-03-02T10:00:00Z",
  }),
  // Many more merged PRs into many accounts, so the avatar stack and "and N more" fill up.
  ...Array.from({ length: 1281 }, (_, i) =>
    pr({
      status: "merged",
      number: 1000 + i,
      owner: `contributor-org-${i % 14}`,
      repo: "toolkit",
      title: `chore: bump dependency ${i}`,
      date: `2025-${String((i % 12) + 1).padStart(2, "0")}-15T10:00:00Z`,
    }),
  ),
];

export const WORST_PRS: PullRequest[] = [
  ...WORST_MERGED,
  pr({
    status: "open",
    number: 2,
    owner: "rust-lang",
    repo: "rust",
    title: "Stabilize `impl Trait` in associated type position (RFC 2515) behind the type_alias_impl_trait feature",
  }),
  pr({ status: "closed", number: 3, owner: "oven-sh", repo: "bun", title: "wip" }),
];

// Line counts for each worst-case PR: huge, tiny and missing.
export const WORST_STATS: Record<string, { additions: number; deletions: number } | null> = {
  [WORST_MERGED[0].url]: { additions: 999_950, deletions: 1_284_337 },
  [WORST_MERGED[1].url]: { additions: 1, deletions: 0 },
  [WORST_MERGED[2].url]: null,
};

// --- Contributions ------------------------------------------------------------------------

function contributionYear(count: (index: number) => number): Contributions {
  const start = new Date("2025-12-03T00:00:00Z"); // a Wednesday, so the year starts mid-week
  const days: ContributionDay[] = [];
  for (let i = 0; i < 371; i++) {
    const date = new Date(start.getTime() + i * 86_400_000).toISOString().slice(0, 10);
    const n = count(i);
    const level = (n === 0 ? 0 : Math.min(4, Math.ceil(n / 30))) as ContributionDay["level"];
    days.push({ date, count: n, level });
  }
  const weeks: ContributionDay[][] = [];
  for (const day of days) {
    const weekday = new Date(`${day.date}T00:00:00Z`).getUTCDay();
    if (weeks.length === 0 || weekday === 0) weeks.push([]);
    weeks[weeks.length - 1].push(day);
  }
  return { total: days.reduce((sum, day) => sum + day.count, 0), weeks };
}

export const WORST_CONTRIBUTIONS = contributionYear((i) => (i * 37) % 131);
export const ONE_CONTRIBUTION = contributionYear((i) => (i === 300 ? 1 : 0));

// --- Off the grid -------------------------------------------------------------------------

export const WORST_GRID: Record<GridKey, GridItem[]> = {
  watching: [
    {
      title: "Everything Everywhere All at Once: The Extended Director's Cut",
      note: "Film, second watch, with the commentary track on",
      image: "the-odyssey.jpg",
      now: true,
    },
  ],
  reading: [
    {
      title: "The Pragmatic Programmer: Your Journey to Mastery, 20th Anniversary Edition",
      note: "David Thomas and Andrew Hunt",
      image: "deep-work.jpg",
      now: true,
    },
  ],
  playing: [{ title: "It", image: "minecraft-cover.jpg" }],
};

// Only one kind has anything in it.
export const ONE_GRID: Record<GridKey, GridItem[]> = {
  watching: [{ title: "Oppenheimer", note: "2023", image: "oppenheimer.jpg" }],
  reading: [],
  playing: [],
};

export const EMPTY_GRID: Record<GridKey, GridItem[]> = { watching: [], reading: [], playing: [] };
