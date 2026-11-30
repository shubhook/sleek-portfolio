import { GithubLogo } from "@phosphor-icons/react/dist/ssr";

import { SectionLabel } from "@/components/section-label";
import { getPullRequests } from "@/lib/open-source";
import { SITE } from "@/lib/site";

// Work experience. Open source is the only entry for now; its start year is the year of
// my oldest PR that GitHub returns.
export async function WorkExperience() {
  const prs = await getPullRequests();
  const years = (prs ?? []).map((pr) => new Date(pr.date).getUTCFullYear());
  const since = years.length > 0 ? Math.min(...years) : null;

  return (
    <section className="section">
      <SectionLabel title="Work" count={1} />
      <a
        className="job has-icon"
        href={SITE.github}
        target="_blank"
        rel="noreferrer"
      >
        <span className="row-icon" aria-hidden>
          <GithubLogo size={16} weight="fill" />
        </span>
        <div>
          <div className="org">
            <span className="org-name">Open Source</span>
          </div>
          <div className="roleline">Contributor</div>
        </div>
        <div className="when">{since ? `${since} to present` : "Present"}</div>
      </a>
    </section>
  );
}
