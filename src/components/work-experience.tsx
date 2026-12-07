import { MarkGithubIcon } from "@primer/octicons-react";
import Image from "next/image";

import { HoverRow, RepoChip, Underline } from "@/components/motion-links";
import { SectionLabel } from "@/components/section-label";
import { getPullRequests } from "@/lib/open-source";
import { SITE } from "@/lib/site";

// Work experience. Open source is the only entry for now. Its start year is the year of
// my oldest merged or open PR that GitHub returns, and it lists every repo with a merged PR of mine.
export async function WorkExperience() {
  const prs = await getPullRequests();
  // Closed PRs were never taken in, so they don't count toward the start year.
  const years = (prs ?? [])
    .filter((pr) => pr.status !== "closed")
    .map((pr) => new Date(pr.date).getUTCFullYear());
  const since = years.length > 0 ? Math.min(...years) : null;

  const repos = new Map<string, { owner: string; repo: string }>();
  for (const pr of prs ?? []) {
    if (pr.status !== "merged") continue;
    repos.set(`${pr.owner}/${pr.repo}`.toLowerCase(), {
      owner: pr.owner,
      repo: pr.repo,
    });
  }

  return (
    <section className="section">
      <SectionLabel title="Work" count={1} />
      <HoverRow className="job has-icon">
        <span className="row-icon" aria-hidden>
          <MarkGithubIcon size={28} />
        </span>
        <div>
          <div className="org">
            <a
              className="org-name"
              href={SITE.github}
              target="_blank"
              rel="noreferrer"
            >
              Open Source
              <Underline />
            </a>
          </div>
          <div className="roleline repo-line">
            {repos.size > 0 ? "Contributed in" : "Contributor"}
            {[...repos.values()].map(({ owner, repo }) => (
              <RepoChip
                key={`${owner}/${repo}`}
                name={repo}
                href={`https://github.com/${owner}/${repo}`}
                target="_blank"
                rel="noreferrer"
                aria-label={`${owner}/${repo}`}
              >
                <Image
                  src={`https://avatars.githubusercontent.com/${owner}?size=40`}
                  alt=""
                  width={20}
                  height={20}
                  unoptimized
                />
              </RepoChip>
            ))}
          </div>
        </div>
        <div className="when">{since ? `${since} to present` : "Present"}</div>
      </HoverRow>
    </section>
  );
}
