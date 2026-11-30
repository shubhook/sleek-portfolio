import { MarkGithubIcon } from "@primer/octicons-react";
import Image from "next/image";

import { SectionLabel } from "@/components/section-label";
import { getPullRequests } from "@/lib/open-source";
import { SITE } from "@/lib/site";

// Work experience. Open source is the only entry for now. Its start year is the year of
// my oldest PR that GitHub returns, and it lists every repo with a merged PR of mine.
export async function WorkExperience() {
  const prs = await getPullRequests();
  const years = (prs ?? []).map((pr) => new Date(pr.date).getUTCFullYear());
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
      <div className="job has-icon">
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
            </a>
          </div>
          <div className="roleline repo-line">
            {repos.size > 0 ? "Contributed in" : "Contributor"}
            {[...repos.values()].map(({ owner, repo }) => (
              <a
                key={`${owner}/${repo}`}
                className="repo-chip"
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
                <span className="repo-chip-name">{repo}</span>
              </a>
            ))}
          </div>
        </div>
        <div className="when">{since ? `${since} to present` : "Present"}</div>
      </div>
    </section>
  );
}
