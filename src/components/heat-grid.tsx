"use client";

import * as React from "react";

import type { ContributionDay } from "@/lib/github";

const STEP = 13; // 10px cell + 3px gap
const STAGGER_MS = 8; // per week, newest week first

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
  const ref = React.useRef<HTMLDivElement>(null);
  const [shown, setShown] = React.useState(false);

  // Cells grow in the first time the graph scrolls into view.
  React.useEffect(() => {
    const node = ref.current;
    if (!node) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        setShown(true);
        observer.disconnect();
      },
      { threshold: 0.3 },
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  const lastWeek = weeks.length - 1;

  return (
    <div className="heat" ref={ref}>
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
            data-shown={shown}
            role="img"
            aria-label={`Contributions over the last ${weeks.length} weeks`}
          >
            {weeks.map((week, i) =>
              week.map((day) => (
                <span
                  key={day.date}
                  className={`heat-cell heat-l${day.level}`}
                  title={label(day)}
                  style={{
                    gridColumn: i + 1,
                    gridRow: new Date(`${day.date}T00:00:00Z`).getUTCDay() + 1,
                    transitionDelay: `${(lastWeek - i) * STAGGER_MS}ms`,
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
