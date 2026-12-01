"use client";

import { m, type Variants } from "motion/react";
import { Link } from "next-view-transitions";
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

// The line under a project name. It grows from the left when its row is hovered and shrinks off
// to the right when the row is left, so moving down a list looks like one line passing along.
const underline: Variants = {
  rest: { scaleX: 0, originX: 1, transition: { ...HOVER, originX: { duration: 0 } } },
  hover: { scaleX: 1, originX: 0, transition: { ...HOVER, originX: { duration: 0 } } },
};

export function Underline() {
  return <m.span className="row-underline" variants={underline} aria-hidden />;
}

// A project row that links somewhere. Hover and keyboard focus draw its name's underline.
export function ProjectRow(props: AnchorProps) {
  return <m.a initial="rest" whileHover="hover" whileFocus="hover" {...props} />;
}

// A row that isn't a link itself (the Open Source row) but still draws the underline on hover.
export function HoverRow(props: Omit<React.HTMLAttributes<HTMLDivElement>, "onAnimationStart" | "onDrag" | "onDragEnd" | "onDragStart">) {
  return <m.div initial="rest" whileHover="hover" {...props} />;
}

// The same underline for text that can wrap onto several lines, like post titles. It's a 1px
// background on the text, so it draws across each line in turn.
const textUnderline: Variants = {
  rest: {
    backgroundSize: "0% 1px",
    backgroundPosition: "100% 100%",
    transition: { ...HOVER, backgroundPosition: { duration: 0 } },
  },
  hover: {
    backgroundSize: "100% 1px",
    backgroundPosition: "0% 100%",
    transition: { ...HOVER, backgroundPosition: { duration: 0 } },
  },
};

export function TextUnderline({ children }: { children: React.ReactNode }) {
  return (
    <m.span className="text-underline" variants={textUnderline}>
      {children}
    </m.span>
  );
}

// A site link (with page view transitions) that draws its underline on hover and keyboard focus.
const MotionLink = m.create(Link);

export function UnderlineLink(props: React.ComponentProps<typeof MotionLink>) {
  return <MotionLink initial="rest" whileHover="hover" whileFocus="hover" {...props} />;
}
