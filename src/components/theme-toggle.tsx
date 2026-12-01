"use client";

import { Moon, Sun } from "lucide-react";
import { startWaapiAnimation } from "motion/react";
import type * as React from "react";
import { useSyncExternalStore } from "react";

import { EASE_IN_OUT } from "@/lib/motion";

function subscribe(onStoreChange: () => void) {
  const observer = new MutationObserver(onStoreChange);
  observer.observe(document.documentElement, {
    attributes: true,
    attributeFilter: ["class"],
  });
  return () => observer.disconnect();
}

function getSnapshot() {
  return document.documentElement.classList.contains("dark") ? "dark" : "light";
}

function getServerSnapshot() {
  return "light" as const;
}

// While this class is on <html>, the theme switch owns the view transition (see globals.css).
const SWITCHING = "theme-switching";
// Slow enough to match the page's smooth scroll (Lenis runs at about 1.1s).
const SPREAD_MS = 900;

export function ThemeToggle() {
  const theme = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);

  function toggle(event: React.MouseEvent<HTMLButtonElement>) {
    const next = theme === "dark" ? "light" : "dark";
    const root = document.documentElement;
    const apply = () => {
      root.classList.toggle("dark", next === "dark");
      localStorage.setItem("theme", next);
    };

    const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!("startViewTransition" in document) || reduced) {
      apply();
      return;
    }

    // The new theme spreads out in a circle from the middle of this button.
    const box = event.currentTarget.getBoundingClientRect();
    const x = box.left + box.width / 2;
    const y = box.top + box.height / 2;
    const radius = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y));

    // CSS starts the new snapshot as a zero-size circle at this point (globals.css), so the new
    // theme never shows in full for a frame before Motion's animation picks it up.
    root.style.setProperty("--spread-x", `${x}px`);
    root.style.setProperty("--spread-y", `${y}px`);
    root.classList.add(SWITCHING);
    // The new snapshot is live, so the icon swap still shows even though React re-renders it a moment later.
    const transition = document.startViewTransition(apply);
    transition.ready
      .then(() => {
        startWaapiAnimation(
          root,
          "clipPath",
          [`circle(0px at ${x}px ${y}px)`, `circle(${radius}px at ${x}px ${y}px)`],
          { duration: SPREAD_MS, ease: [...EASE_IN_OUT] },
          "::view-transition-new(root)",
        );
      })
      .catch(() => {});
    const done = () => {
      root.classList.remove(SWITCHING);
      root.style.removeProperty("--spread-x");
      root.style.removeProperty("--spread-y");
    };
    transition.finished.then(done, done);
  }

  return (
    <button
      type="button"
      className="icon-btn"
      onClick={toggle}
      aria-label={theme === "dark" ? "Switch to light" : "Switch to dark"}
    >
      {theme === "dark" ? <Sun size={16} /> : <Moon size={16} />}
    </button>
  );
}
