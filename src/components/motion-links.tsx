"use client";

import { m, type Variants } from "motion/react";
import type * as React from "react";

import { HOVER } from "@/lib/motion";

type AnchorProps = Omit<
  React.AnchorHTMLAttributes<HTMLAnchorElement>,
  "onAnimationStart" | "onDrag" | "onDragEnd" | "onDragStart"
>;

const chipName: Variants = {
  rest: {
    width: 0,
    opacity: 0,
    paddingLeft: 0,
    paddingRight: 0,
    transition: HOVER,
  },
  open: {
    width: "auto",
    opacity: 1,
    paddingLeft: 8,
    paddingRight: 4,
    transition: HOVER,
  },
};

// A repo avatar that widens to show the repo name on hover or keyboard focus.
export function RepoChip({
  name,
  children,
  ...props
}: AnchorProps & { name: string }) {
  return (
    <m.a
      className="repo-chip"
      initial="rest"
      whileHover="open"
      whileFocus="open"
      {...props}
    >
      {children}
      <m.span className="repo-chip-name" variants={chipName}>
        {name}
      </m.span>
    </m.a>
  );
}

// A link that rises 2px on hover.
export function LiftLink(props: AnchorProps) {
  return <m.a whileHover={{ y: -2, transition: HOVER }} {...props} />;
}
