"use client";

import {
  GitMergeIcon,
  GitPullRequestClosedIcon,
  GitPullRequestIcon,
  type Icon,
} from "@primer/octicons-react";
import { ArrowUpRight } from "@phosphor-icons/react";
import * as m from "motion/react-m";
import Image from "next/image";
import { useState, type ReactNode } from "react";

import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import type { DiffStat, PullRequest, PullRequestStatus } from "@/lib/open-source";
import { FADE } from "@/lib/motion";

export type PullRequestGroup = {
  status: PullRequestStatus;
  total: number;
  shown: { pr: PullRequest; stat: DiffStat | null }[];
  allUrl: string;
};

// GitHub's own icons for each state. The name only shows to screen readers and on hover.
const TAB: Record<PullRequestStatus, { label: string; icon: Icon }> = {
  merged: { label: "Merged", icon: GitMergeIcon },
  open: { label: "Open", icon: GitPullRequestIcon },
  closed: { label: "Closed", icon: GitPullRequestClosedIcon },
};

// "Nov 26" for a PR merged in November 2026.
function shortDate(iso: string) {
  const date = new Date(iso);
  const month = date.toLocaleDateString("en-US", {
    month: "short",
    timeZone: "UTC",
  });
  return `${month} ${String(date.getUTCFullYear()).slice(2)}`;
}

// 2000 -> "2K", 2300 -> "2.3K", 584 -> "584", 1284337 -> "1.3M".
const COMPACT = new Intl.NumberFormat("en-US", {
  notation: "compact",
  maximumFractionDigits: 1,
});
const WHOLE = new Intl.NumberFormat("en-US");

function avatar(owner: string) {
  return `https://avatars.githubusercontent.com/${owner}?size=80`;
}

function Row({ pr, stat }: { pr: PullRequest; stat: DiffStat | null }) {
  return (
    <li>
      <a className="os-row" href={pr.url} target="_blank" rel="noreferrer">
        <Image
          className="os-owner"
          src={avatar(pr.owner)}
          alt=""
          width={32}
          height={32}
          unoptimized
        />
        <span className="os-main">
          <span className="os-title" title={pr.title}>
            {pr.title}
          </span>
          <span className="os-meta">
            <span title={`${pr.owner}/${pr.repo}`}>
              {pr.owner}/{pr.repo}
            </span>
            {stat ? (
              <>
                <span className="os-add">+{COMPACT.format(stat.additions)}</span>
                <span className="os-del">-{COMPACT.format(stat.deletions)}</span>
              </>
            ) : null}
          </span>
        </span>
        <span className="os-date">{shortDate(pr.date)}</span>
      </a>
    </li>
  );
}

// The avatars sit on the left of the tab row, and the caption goes under the card.
export function OpenSourceTabs({
  groups,
  avatars,
  caption,
}: {
  groups: PullRequestGroup[];
  avatars?: ReactNode;
  caption?: ReactNode;
}) {
  const [active, setActive] = useState(groups[0]?.status);
  // The first list renders on the server and shows at once; only later switches fade in.
  const [switched, setSwitched] = useState(false);

  return (
    <Tabs
      value={active}
      onValueChange={(value) => {
        setActive(value as PullRequestStatus);
        setSwitched(true);
      }}
    >
      <div className="os-head">
        {avatars}
        <TabsList className="os-tabs" aria-label="Pull requests by state">
          {groups.map(({ status, total }) => {
            const { label, icon: StatusIcon } = TAB[status];
            return (
              <TabsTrigger
                key={status}
                value={status}
                className={`os-tab ${status}`}
                aria-label={`${label}, ${WHOLE.format(total)}`}
                title={label}
              >
                <StatusIcon size={12} aria-hidden />
                <span className="n">{WHOLE.format(total)}</span>
              </TabsTrigger>
            );
          })}
        </TabsList>
      </div>
      {groups.map(({ status, total, shown, allUrl }) => (
        <TabsContent key={status} value={status}>
          <m.div
            className="os-list"
            initial={switched ? { opacity: 0, y: 4 } : false}
            animate={{ opacity: 1, y: 0, transition: FADE }}
          >
            <ul>
              {shown.map(({ pr, stat }) => (
                <Row key={pr.url} pr={pr} stat={stat} />
              ))}
            </ul>
            {/* The rest open on GitHub, from the card's last row. */}
            {total > shown.length ? (
              <a className="os-all" href={allUrl} target="_blank" rel="noreferrer">
                Show all {WHOLE.format(total)}
                <ArrowUpRight size={12} weight="bold" aria-hidden />
              </a>
            ) : null}
          </m.div>
        </TabsContent>
      ))}
      {/* Radix passes its children on as an array, so React would ask the caption that came
          from the server for a key. Wrapping it here keeps it a single static child. */}
      <>{caption}</>
    </Tabs>
  );
}
