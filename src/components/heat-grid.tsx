"use client";

import { useInView, useReducedMotion } from "motion/react";
// The WAAPI-only build: the stagger runs on the compositor and skips Motion's full animation engine.
import { useAnimate } from "motion/react-mini";
import * as React from "react";

import type { ContributionDay } from "@/lib/github";
import { EASE_OUT } from "@/lib/motion";

const STEP = 13; // 10px cell + 3px gap
const STAGGER = 0.008; // seconds per week, newest week first
const TIP_DELAY = 300; // ms before the first tooltip opens, and how long after one closes the next opens at once
const TAP_HOLD = 2000; // ms a tapped day stays shown on touch

function label(day: ContributionDay) {
  const when = new Date(`${day.date}T00:00:00Z`).toLocaleDateString("en-US", {
    weekday: "long",
    month: "long",
    day: "numeric",
    year: "numeric",
    timeZone: "UTC",
  });
  if (day.count === 0) return `No contributions on ${when}`;
  return `${day.count} contribution${day.count === 1 ? "" : "s"} on ${when}`;
}

export function HeatGrid({ weeks }: { weeks: ContributionDay[][] }) {
  const [scope, animate] = useAnimate<HTMLDivElement>();
  const inView = useInView(scope, { once: true, amount: 0.3 });
  const reduced = useReducedMotion();
  const lastWeek = weeks.length - 1;
  // The week each cell belongs to, in the order the cells render.
  const weekOf = React.useMemo(() => weeks.flatMap((week, i) => week.map(() => i)), [weeks]);
  // Cells flow down each week's column (globals.css), so only the first one needs placing: the
  // year can start mid-week.
  const firstRow = weeks[0]?.[0] ? new Date(`${weeks[0][0].date}T00:00:00Z`).getUTCDay() + 1 : 1;
  const days = React.useMemo(() => weeks.flat(), [weeks]);

  // The tooltip is driven straight through the DOM, so moving across cells renders nothing.
  const tip = React.useRef<HTMLDivElement>(null);
  const tipBody = React.useRef<HTMLDivElement>(null);
  const tipState = React.useRef({ open: false, closedAt: 0, timer: 0 });

  React.useEffect(() => () => window.clearTimeout(tipState.current.timer), []);

  const openTip = (instant: boolean) => {
    const body = tipBody.current;
    if (!body) return;
    body.toggleAttribute("data-instant", instant);
    body.setAttribute("data-open", "");
    tipState.current.open = true;
  };

  const hideTip = () => {
    const state = tipState.current;
    window.clearTimeout(state.timer);
    if (!state.open) return;
    state.open = false;
    state.closedAt = performance.now();
    tipBody.current?.removeAttribute("data-instant");
    tipBody.current?.removeAttribute("data-open");
  };

  const showTip = (cell: HTMLElement, immediate: boolean) => {
    const day = days[Number(cell.dataset.i)];
    const root = scope.current;
    const outer = tip.current;
    const body = tipBody.current;
    if (!day || !root || !outer || !body) return;
    const state = tipState.current;
    body.textContent = label(day);

    // Centered over the cell, kept inside the graph's width.
    const box = root.getBoundingClientRect();
    const rect = cell.getBoundingClientRect();
    const half = body.offsetWidth / 2;
    const x = Math.min(Math.max(rect.left + rect.width / 2 - box.left, half), box.width - half);
    outer.style.transform = `translate(${x}px, ${rect.top - box.top}px)`;

    window.clearTimeout(state.timer);
    if (state.open) {
      // Already open: move to the new cell with no animation.
      body.setAttribute("data-instant", "");
    } else if (immediate || performance.now() - state.closedAt < TIP_DELAY) {
      openTip(!immediate);
    } else {
      state.timer = window.setTimeout(() => openTip(false), TIP_DELAY);
    }
    // A finger lifts straight away, so a tapped day closes on its own.
    if (immediate) state.timer = window.setTimeout(hideTip, TAP_HOLD);
  };

  const cellFrom = (target: EventTarget) =>
    target instanceof Element ? target.closest<HTMLElement>(".heat-cell") : null;

  // The first time the graph scrolls into view, each cell grows from 60% and fades in.
  // The newest week starts first and each older week 8ms later.
  React.useEffect(() => {
    if (!inView) return;
    const cells = scope.current.querySelectorAll<HTMLElement>(".heat-cell");
    animate(
      cells,
      { opacity: [0, 1], scale: reduced ? 1 : [0.6, 1] },
      reduced
        ? { duration: 0 }
        : {
            duration: 0.3,
            ease: EASE_OUT,
            delay: (index) => (lastWeek - weekOf[index]) * STAGGER,
          },
    );
  }, [inView, reduced, animate, scope, lastWeek, weekOf]);

  return (
    <div className="heat" ref={scope}>
      <div className="heat-scroll">
        <div className="heat-body" style={{ minWidth: weeks.length * STEP - 3 }}>
          <div
            className="heat-grid"
            style={{
              gridTemplateColumns: `repeat(${weeks.length}, minmax(10px, 1fr))`,
            }}
            role="img"
            aria-label={`Contributions over the last ${weeks.length} weeks`}
            onPointerOver={(event) => {
              if (event.pointerType !== "mouse") return;
              const cell = cellFrom(event.target);
              if (cell) showTip(cell, false);
            }}
            // Touch has no hover: a tap shows the day at once.
            onPointerDown={(event) => {
              if (event.pointerType === "mouse") return;
              const cell = cellFrom(event.target);
              if (cell) showTip(cell, true);
            }}
            // Touch fires this as the finger lifts; tapped days close on a timer instead.
            onPointerLeave={(event) => {
              if (event.pointerType === "mouse") hideTip();
            }}
          >
            {days.map((day, i) => (
              <span
                key={day.date}
                className={`heat-cell heat-l${day.level}`}
                data-i={i}
                style={i === 0 && firstRow > 1 ? { gridRowStart: firstRow } : undefined}
              />
            ))}
          </div>
        </div>
      </div>
      <div className="heat-tip" ref={tip} aria-hidden>
        <div className="heat-tip-body" ref={tipBody} />
      </div>
    </div>
  );
}
