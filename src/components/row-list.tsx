"use client";

import * as m from "motion/react-m";
import { Children, isValidElement, useState, type ReactNode } from "react";

import { EASE_OUT } from "@/lib/motion";

const DIMMED = 0.4;
// Rows fading back take a little longer than the row you point at takes to come forward.
const DIM = { type: "tween", duration: 0.25, ease: EASE_OUT } as const;
const LIGHT = { type: "tween", duration: 0.15, ease: EASE_OUT } as const;
// The first dim waits a moment, so a pointer just passing over the list doesn't flicker it.
const ENTER_DELAY = 0.08;
// Tabbing through the list is a keyboard action, so it dims and lights at once.
const INSTANT = { duration: 0 } as const;

// A list of link rows. Pointing at one row (or tabbing to it) fades the others back, so the
// row you're on stands out. Touch screens never dim.
export function RowList({ children }: { children: ReactNode }) {
  // Moving from one row to the next dims right away; only entering the list waits.
  const [{ active, delay, keyboard }, setState] = useState<{
    active: number | null;
    delay: number;
    keyboard: boolean;
  }>({ active: null, delay: ENTER_DELAY, keyboard: false });
  const point = (index: number, keyboard = false) =>
    setState((s) => ({
      active: index,
      delay: s.active === null ? ENTER_DELAY : 0,
      keyboard,
    }));
  const clear = () => setState((s) => ({ active: null, delay: ENTER_DELAY, keyboard: s.keyboard }));

  return (
    <div
      className="row-list"
      onPointerLeave={clear}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget as Node | null)) clear();
      }}
    >
      {Children.toArray(children).map((child, index) => {
        const dimmed = active !== null && active !== index;
        return (
          <m.div
            key={isValidElement(child) && child.key != null ? child.key : index}
            className="row-list-item"
            initial={false}
            animate={{ opacity: dimmed ? DIMMED : 1 }}
            transition={keyboard ? INSTANT : dimmed ? { ...DIM, delay } : LIGHT}
            onPointerEnter={(event) => {
              if (event.pointerType === "mouse" || event.pointerType === "pen") point(index);
            }}
            onFocus={(event) => {
              if (event.target.matches(":focus-visible")) point(index, true);
            }}
          >
            {child}
          </m.div>
        );
      })}
    </div>
  );
}
