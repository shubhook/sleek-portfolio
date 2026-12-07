"use client";

import { AnimatePresence, useReducedMotion, useSpring } from "motion/react";
import * as m from "motion/react-m";
import * as React from "react";

import { FADE } from "@/lib/motion";

// 0 when the top of the article reaches the top of the screen, 1 when its end reaches the bottom.
function measure(article: HTMLElement) {
  const rect = article.getBoundingClientRect();
  const view = window.innerHeight;
  const scrollable = rect.height - view;
  const progress =
    scrollable <= 0 ? 1 : Math.min(1, Math.max(0, -rect.top / scrollable));
  const inside = rect.top < 0 && rect.bottom > view * 0.5;
  return { progress, inside };
}

export function ReadingProgress({
  selector = ".article",
}: {
  selector?: string;
}) {
  const [state, setState] = React.useState({ progress: 0, inside: false });

  React.useEffect(() => {
    const article = document.querySelector<HTMLElement>(selector);
    if (!article) return;
    let frame = 0;
    const update = () => {
      frame = 0;
      setState(measure(article));
    };
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
    };
  }, [selector]);

  const percent = Math.round(state.progress * 100);
  // Shown while reading; hidden before the article and once it is finished, so the pill and
  // its blur never sit over the footer.
  const visible = state.inside && percent < 100;

  // The bar eases toward the scroll position instead of jumping between frames.
  const reduced = useReducedMotion();
  const fill = useSpring(state.progress, {
    stiffness: 300,
    damping: 40,
    mass: 0.4,
  });
  React.useEffect(() => {
    if (reduced) fill.jump(state.progress);
    else fill.set(state.progress);
  }, [state.progress, reduced, fill]);

  return (
    <AnimatePresence>
      {visible ? (
        <m.div
          key="reading"
          className="reading"
          role="progressbar"
          aria-label="Reading progress"
          aria-valuemin={0}
          aria-valuemax={100}
          aria-valuenow={percent}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1, transition: FADE }}
          exit={{ opacity: 0, transition: FADE }}
        >
          <m.span
            className="reading-pill"
            initial={{ y: 8 }}
            animate={{ y: 0, transition: FADE }}
            exit={{ y: 8, transition: FADE }}
          >
            <span className="reading-track">
              <m.span className="reading-fill" style={{ scaleX: fill }} />
            </span>
            <span className="reading-label">{percent}%</span>
          </m.span>
        </m.div>
      ) : null}
    </AnimatePresence>
  );
}
