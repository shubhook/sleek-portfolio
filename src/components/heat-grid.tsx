"use client";

import { useAnimate, useInView, useReducedMotion } from "motion/react";
import * as React from "react";

import type { ContributionDay } from "@/lib/github";
import { EASE_OUT } from "@/lib/motion";

const STEP = 13; // 10px cell + 3px gap
const STAGGER = 0.008; // seconds per week, newest week first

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

  // The first time the graph scrolls into view, each cell grows from 60% and fades in.
  // The newest week starts first and each older week 8ms later.
  React.useEffect(() => {
    if (!inView) return;
    const cells = scope.current.querySelectorAll<HTMLElement>(".heat-cell");
    const weekOf = Array.from(cells, (cell) => Number(cell.dataset.week));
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
  }, [inView, reduced, animate, scope, lastWeek]);

  return (
    <div className="heat" ref={scope}>
      <div className="heat-scroll">
        <div
          className="heat-body"
          style={{ minWidth: weeks.length * STEP - 3 }}
        >
          <div
            className="heat-grid"
            style={{
              gridTemplateColumns: `repeat(${weeks.length}, minmax(10px, 1fr))`,
            }}
            role="img"
            aria-label={`Contributions over the last ${weeks.length} weeks`}
          >
            {weeks.map((week, i) =>
              week.map((day) => (
                <span
                  key={day.date}
                  className={`heat-cell heat-l${day.level}`}
                  title={label(day)}
                  data-week={i}
                  style={{
                    gridColumn: i + 1,
                    gridRow: new Date(`${day.date}T00:00:00Z`).getUTCDay() + 1,
                  }}
                />
              )),
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
