"use client";

import { useInView, useReducedMotion } from "motion/react";
// The WAAPI-only build: the stagger runs on the compositor and skips Motion's full animation engine.
import { useAnimate } from "motion/react-mini";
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
  // The week each cell belongs to, in the order the cells render.
  const weekOf = React.useMemo(() => weeks.flatMap((week, i) => week.map(() => i)), [weeks]);
  // Cells flow down each week's column (globals.css), so only the first one needs placing: the
  // year can start mid-week.
  const firstRow = weeks[0]?.[0] ? new Date(`${weeks[0][0].date}T00:00:00Z`).getUTCDay() + 1 : 1;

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
            {weeks.flat().map((day, i) => (
              <span
                key={day.date}
                className={`heat-cell heat-l${day.level}`}
                title={label(day)}
                style={i === 0 && firstRow > 1 ? { gridRowStart: firstRow } : undefined}
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
