import Image from "next/image";

import { LiftLink } from "@/components/motion-links";
import {
  OpenSourceTabs,
  type PullRequestGroup,
} from "@/components/open-source-tabs";
import { SectionLabel } from "@/components/section-label";
import {
  EXCLUDED_OWNERS,
  getDiffStat,
  getPullRequests,
  STATUS_ORDER,
  STATUS_QUERY,
  type DiffStat,
  type PullRequest,
  type PullRequestStatus,
} from "@/lib/open-source";
import { SITE } from "@/lib/site";

const SHOWN = 5;
const AVATARS = 10;
const NAMED = 3;

// Comma between names, " and " before the last one unless "and N more" follows.
function separator(index: number, named: number, more: boolean) {
  return index === named - 1 && !more ? " and " : ", ";
}

function avatar(owner: string) {
  return `https://avatars.githubusercontent.com/${owner}?size=80`;
}

function searchUrl(status?: PullRequestStatus) {
  const query = [
    "is:pr",
    ...(status ? STATUS_QUERY[status] : []),
    `author:${SITE.githubHandle}`,
    ...EXCLUDED_OWNERS.map((o) => `-user:${o}`),
  ].join(" ");
  return `https://github.com/search?type=pullrequests&q=${encodeURIComponent(query)}`;
}

export async function OpenSource() {
  return <OpenSourceView prs={await getPullRequests()} />;
}

export async function OpenSourceView({
  prs,
  getStat = getDiffStat,
}: {
  prs: PullRequest[] | null;
  getStat?: (pr: PullRequest) => Promise<DiffStat | null>;
}) {
  if (prs?.length === 0) return null;

  if (!prs) {
    return (
      <section className="section">
        <SectionLabel title="Open source" />
        <p className="heat-caption">
          GitHub did not answer.{" "}
          <a href={searchUrl()}>See the pull requests</a>.
        </p>
      </section>
    );
  }

  const merged = prs.filter((pr) => pr.status === "merged");
  // Every account I have shipped into, in the order of my latest merge there.
  const owners = [...new Set(merged.map((pr) => pr.owner))];

  // One tab per state that has any PRs, merged first. Line counts are fetched only for the rows shown.
  const groups: PullRequestGroup[] = await Promise.all(
    STATUS_ORDER.map((status) => prs.filter((pr) => pr.status === status))
      .filter((list) => list.length > 0)
      .map(async (list) => {
        const shown = list.slice(0, SHOWN);
        const stats = await Promise.all(shown.map((pr) => getStat(pr)));
        return {
          status: list[0].status,
          total: list.length,
          shown: shown.map((pr, index) => ({ pr, stat: stats[index] })),
          allUrl: searchUrl(list[0].status),
        };
      }),
  );

  return (
    <section className="section">
      <SectionLabel title="Open source" count={`${merged.length.toLocaleString("en-US")} merged`} />
      <OpenSourceTabs
        groups={groups}
        avatars={
          owners.length > 0 ? (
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
          ) : null
        }
        caption={
          owners.length > 0 ? (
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
                  {owner}
                </span>
              ))}
              {owners.length > NAMED
                ? ` and ${owners.length - NAMED} more`
                : null}
            </p>
          ) : null
        }
      />
    </section>
  );
}
