import { GitMergeIcon, GitPullRequestIcon } from "@primer/octicons-react";
import Image from "next/image";

import { LiftLink } from "@/components/motion-links";
import { SectionLabel } from "@/components/section-label";
import {
  EXCLUDED_OWNERS,
  getDiffStat,
  getPullRequests,
} from "@/lib/open-source";
import { SITE } from "@/lib/site";

const SHOWN = 5;
const AVATARS = 10;
const NAMED = 3;

// "Nov 26" for a PR merged in November 2026.
function shortDate(iso: string) {
  const date = new Date(iso);
  const month = date.toLocaleDateString("en-US", {
    month: "short",
    timeZone: "UTC",
  });
  return `${month} ${String(date.getUTCFullYear()).slice(2)}`;
}

// 2000 -> "2K", 2300 -> "2.3K", 584 -> "584".
function compact(n: number) {
  if (n < 1000) return String(n);
  return `${(n / 1000).toFixed(1).replace(/\.0$/, "")}K`;
}

// Comma between names, " and " before the last one unless "and N more" follows.
function separator(index: number, named: number, more: boolean) {
  return index === named - 1 && !more ? " and " : ", ";
}

function avatar(owner: string) {
  return `https://avatars.githubusercontent.com/${owner}?size=80`;
}

export async function OpenSource() {
  const prs = await getPullRequests();
  if (prs?.length === 0) return null;

  const searchUrl = `https://github.com/search?type=pullrequests&q=${encodeURIComponent(
    [
      "is:pr",
      "is:merged",
      `author:${SITE.githubHandle}`,
      ...EXCLUDED_OWNERS.map((o) => `-user:${o}`),
    ].join(" "),
  )}`;

  if (!prs) {
    return (
      <section className="section">
        <SectionLabel title="Open source" />
        <p className="heat-caption">
          GitHub did not answer. <a href={searchUrl}>See the pull requests</a>.
        </p>
      </section>
    );
  }

  const merged = prs.filter((pr) => pr.status === "merged");
  // Every account I have shipped into, in the order of my latest merge there.
  const owners = [...new Set(merged.map((pr) => pr.owner))];
  const shown = prs.slice(0, SHOWN);
  const stats = await Promise.all(shown.map(getDiffStat));

  return (
    <section className="section">
      <SectionLabel title="Open source" count={`${merged.length} merged`} />
      {owners.length > 0 ? (
        <div className="os-orgs">
          <div className="os-avatars">
            {owners.slice(0, AVATARS).map((owner) => (
              <LiftLink
                key={owner}
                href={`https://github.com/${owner}`}
                target="_blank"
                rel="noreferrer"
                title={owner}
              >
                <Image
                  src={avatar(owner)}
                  alt={owner}
                  width={40}
                  height={40}
                  unoptimized
                />
              </LiftLink>
            ))}
          </div>
          <p className="os-caption">
            Shipped into{" "}
            {owners.slice(0, NAMED).map((owner, index) => (
              <span key={owner}>
                {index > 0
                  ? separator(
                      index,
                      Math.min(owners.length, NAMED),
                      owners.length > NAMED,
                    )
                  : null}
                <span className="os-name">{owner}</span>
              </span>
            ))}
            {owners.length > NAMED
              ? ` and ${owners.length - NAMED} more`
              : null}
          </p>
        </div>
      ) : null}
      <ul className="os-list">
        {shown.map((pr, index) => {
          const stat = stats[index];
          return (
            <li key={pr.url}>
              <a
                className="os-row"
                href={pr.url}
                target="_blank"
                rel="noreferrer"
              >
                <Image
                  className="os-owner"
                  src={avatar(pr.owner)}
                  alt=""
                  width={32}
                  height={32}
                  unoptimized
                />
                <span className="os-main">
                  <span className="os-title">{pr.title}</span>
                  <span className="os-meta">
                    <span>
                      {pr.owner}/{pr.repo}
                    </span>
                    {stat ? (
                      <>
                        <span className="os-add">
                          +{compact(stat.additions)}
                        </span>
                        <span className="os-del">
                          -{compact(stat.deletions)}
                        </span>
                      </>
                    ) : null}
                  </span>
                </span>
                <span className="os-side">
                  <span className="os-date">{shortDate(pr.date)}</span>
                  {pr.status === "merged" ? (
                    <span className="os-status merged">
                      <GitMergeIcon size={12} aria-hidden /> Merged
                    </span>
                  ) : (
                    <span className="os-status open">
                      <GitPullRequestIcon size={12} aria-hidden /> Open
                    </span>
                  )}
                </span>
              </a>
            </li>
          );
        })}
      </ul>
      {merged.length > SHOWN ? (
        <a className="os-all" href={searchUrl} target="_blank" rel="noreferrer">
          Show all {merged.length}
        </a>
      ) : null}
    </section>
  );
}
