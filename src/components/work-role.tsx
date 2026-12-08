"use client";

import { CaretDown } from "@phosphor-icons/react";
import { MarkGithubIcon } from "@primer/octicons-react";
import { AnimatePresence } from "motion/react";
import * as m from "motion/react-m";
import Image from "next/image";
import { useId, useState } from "react";

import { EASE_OUT, FADE, HOVER, SPRING } from "@/lib/motion";

export type ContributedRepo = { owner: string; repo: string; merged: number };

// The Open Source work row. Closed, it is a plain borderless row like the others. Pressing
// anywhere on it turns the chevron over, fades a card in behind it, and grows open a list of
// every repo with a merged PR of mine.
export function OpenSourceRole({
  repos,
  when,
}: {
  repos: ContributedRepo[];
  when: string;
}) {
  const [open, setOpen] = useState(false);
  const panelId = useId();

  // With no merged repos there is nothing to open, so the row is not a button.
  if (repos.length === 0) {
    return (
      <div className="job-item">
        <div className="job has-icon">
          <span className="row-icon" aria-hidden>
            <MarkGithubIcon size={28} />
          </span>
          <span>
            <span className="org">
              <span className="org-name">Open Source</span>
            </span>
            <span className="roleline">Contributor</span>
          </span>
          <span className="when">{when}</span>
        </div>
      </div>
    );
  }

  return (
    <div className="job-item">
      <AnimatePresence initial={false}>
        {open ? (
          <m.span
            key="card"
            className="job-card"
            aria-hidden
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1, transition: SPRING }}
            exit={{ opacity: 0, scale: 0.98, transition: FADE }}
          />
        ) : null}
      </AnimatePresence>
      <m.button
        type="button"
        className="job has-icon job-toggle"
        aria-expanded={open}
        aria-controls={panelId}
        onClick={() => setOpen((value) => !value)}
      >
        <span className="row-icon" aria-hidden>
          <MarkGithubIcon size={28} />
        </span>
        <span>
          <span className="org">
            <span className="org-name">Open Source</span>
          </span>
          <span className="roleline">
            {`Merged into ${repos.length} ${repos.length === 1 ? "repo" : "repos"}`}
          </span>
        </span>
        <span className="when">
          {when}
          <m.span
            className="job-chevron"
            animate={{ rotate: open ? 180 : 0 }}
            transition={HOVER}
            aria-hidden
          >
            <CaretDown size={12} weight="bold" />
          </m.span>
        </span>
      </m.button>
      <AnimatePresence initial={false}>
        {open ? (
          <m.div
            key="panel"
            id={panelId}
            className="job-panel"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1, transition: { ...SPRING, opacity: FADE } }}
            exit={{ height: 0, opacity: 0, transition: { type: "tween", duration: 0.24, ease: EASE_OUT } }}
          >
            <m.div
              className="job-panel-body"
              initial={{ y: -4, filter: "blur(3px)" }}
              animate={{ y: 0, filter: "blur(0px)", transition: FADE }}
              exit={{ y: -4, filter: "blur(3px)", transition: FADE }}
            >
              <ul className="job-repos">
                {repos.map(({ owner, repo, merged }) => (
                  <li key={`${owner}/${repo}`}>
                    <a
                      className="job-repo"
                      href={`https://github.com/${owner}/${repo}`}
                      target="_blank"
                      rel="noreferrer"
                    >
                      <Image
                        src={`https://avatars.githubusercontent.com/${owner}?size=40`}
                        alt=""
                        width={20}
                        height={20}
                        unoptimized
                      />
                      <span className="job-repo-main" title={`${owner}/${repo}`}>
                        <span className="job-repo-owner">{owner}</span>
                        <span className="job-repo-name">{repo}</span>
                      </span>
                      <span className="job-repo-count">{merged} merged</span>
                    </a>
                  </li>
                ))}
              </ul>
            </m.div>
          </m.div>
        ) : null}
      </AnimatePresence>
    </div>
  );
}
