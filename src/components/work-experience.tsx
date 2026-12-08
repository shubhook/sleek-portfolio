import { SectionLabel } from "@/components/section-label";
import { OpenSourceRole, type ContributedRepo } from "@/components/work-role";
import { getPullRequests, type PullRequest } from "@/lib/open-source";

// Work experience. Open source is the only entry for now. Its start year is the year of
// my oldest merged or open PR that GitHub returns, and it lists every repo with a merged PR of mine.
export async function WorkExperience() {
  return <WorkExperienceView prs={await getPullRequests()} />;
}

export function WorkExperienceView({ prs }: { prs: PullRequest[] | null }) {
  // Closed PRs were never taken in, so they don't count toward the start year.
  const years = (prs ?? [])
    .filter((pr) => pr.status !== "closed")
    .map((pr) => new Date(pr.date).getUTCFullYear());
  const since = years.length > 0 ? Math.min(...years) : null;

  // Newest merge first, since the PRs come sorted that way.
  const repos = new Map<string, ContributedRepo>();
  for (const pr of prs ?? []) {
    if (pr.status !== "merged") continue;
    const key = `${pr.owner}/${pr.repo}`.toLowerCase();
    const entry = repos.get(key) ?? { owner: pr.owner, repo: pr.repo, merged: 0 };
    entry.merged += 1;
    repos.set(key, entry);
  }

  return (
    <section className="section">
      <SectionLabel title="Work" count={1} />
      <OpenSourceRole
        repos={[...repos.values()]}
        when={since ? `${since} to present` : "Present"}
      />
    </section>
  );
}
