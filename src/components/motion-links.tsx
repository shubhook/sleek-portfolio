"use client";

import * as m from "motion/react-m";
import type * as React from "react";

import { HOVER } from "@/lib/motion";

type AnchorProps = Omit<
  React.AnchorHTMLAttributes<HTMLAnchorElement>,
  "onAnimationStart" | "onDrag" | "onDragEnd" | "onDragStart"
>;

// A link that rises 2px on hover.
export function LiftLink(props: AnchorProps) {
  return <m.a whileHover={{ y: -2, transition: HOVER }} {...props} />;
}
