"use client";

import * as React from "react";

import type { ContributionDay } from "@/lib/github";

const STEP = 13; // 10px cell + 3px gap
const STAGGER_MS = 8; // per week, newest week first
const DAY_LABELS = ["", "Mon", "", "Wed", "", "Fri", ""];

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

// A month label sits above the first week that starts in that month.
function monthLabels(weeks: ContributionDay[][]) {
  const labels: { text: string; left: number }[] = [];
  let last = -1;
  weeks.forEach((week, i) => {
    const date = new Date(`${week[0].date}T00:00:00Z`);
    const month = date.getUTCMonth();
    if (month === last) return;
    last = month;
    // Skip a label that would collide with the previous one.
    const prev = labels.at(-1);
    if (prev && i * STEP - prev.left < 3 * STEP) labels.pop();
    labels.push({
      text: date.toLocaleDateString("en-US", {
        month: "short",
        timeZone: "UTC",
      }),
      left: i * STEP,
    });
  });
  return labels;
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
      <div className="heat-days" aria-hidden>
        {DAY_LABELS.map((day, i) => (
          <span key={i}>{day}</span>
        ))}
      </div>
      <div className="heat-scroll">
        <div className="heat-body" style={{ width: weeks.length * STEP - 3 }}>
          <div className="heat-months" aria-hidden>
            {monthLabels(weeks).map((month) => (
              <span
                key={`${month.text}-${month.left}`}
                style={{ left: month.left }}
              >
                {month.text}
              </span>
            ))}
          </div>
          <div
            className="heat-grid"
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
