"use client";

import { Moon, Sun } from "lucide-react";
import type * as React from "react";
import { useEffect, useLayoutEffect, useSyncExternalStore } from "react";

import { EASE_IN_OUT } from "@/lib/motion";
import {
  applyTheme,
  preferredTheme,
  saveTheme,
  THEME_KEY,
  type Theme,
} from "@/lib/theme";

// Server rendering has no document, so the layout effect only runs in the browser.
const useBrowserLayoutEffect = typeof window === "undefined" ? useEffect : useLayoutEffect;

// The <head> script sets the theme before the first paint. If React ever re-renders <html> from
// scratch (it does after a hydration error), the class it set is lost, so this puts it back. It
// also follows a toggle in another tab, and the OS setting while nothing is saved.
export function ThemeSync() {
  useBrowserLayoutEffect(() => {
    applyTheme(preferredTheme());

    const onStorage = (event: StorageEvent) => {
      if (event.key === THEME_KEY || event.key === null) applyTheme(preferredTheme());
    };
    const os = matchMedia("(prefers-color-scheme: dark)");
    const onOsChange = () => applyTheme(preferredTheme());
    window.addEventListener("storage", onStorage);
    os.addEventListener("change", onOsChange);
    return () => {
      window.removeEventListener("storage", onStorage);
      os.removeEventListener("change", onOsChange);
    };
  }, []);

  return null;
}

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

// Motion's WAAPI helper loads on its own, once the page is idle or the pointer reaches the button,
// so the theme switch doesn't put Motion's DOM code on every page's first load.
let waapi: Promise<typeof import("@/lib/theme-spread")["startWaapiAnimation"]> | undefined;
const loadWaapi = () =>
  (waapi ??= import("@/lib/theme-spread").then((mod) => mod.startWaapiAnimation));

// While this class is on <html>, the theme switch owns the view transition (see globals.css).
const SWITCHING = "theme-switching";
// Long enough to follow the circle across the page, short enough that the toggle still feels like
// a response to the click.
const SPREAD_MS = 500;

export function ThemeToggle() {
  const theme = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);

  useEffect(() => {
    const id = window.requestIdleCallback?.(() => void loadWaapi(), { timeout: 4000 });
    return () => {
      if (id !== undefined) window.cancelIdleCallback(id);
    };
  }, []);

  function toggle(event: React.MouseEvent<HTMLButtonElement>) {
    const next: Theme = theme === "dark" ? "light" : "dark";
    const root = document.documentElement;
    // Saved right away, so a reload during the spread still opens in the new theme.
    saveTheme(next);
    const apply = () => applyTheme(next);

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
    Promise.all([loadWaapi(), transition.ready])
      .then(([startWaapiAnimation]) => {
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
      onPointerEnter={() => void loadWaapi()}
      onFocus={() => void loadWaapi()}
      aria-label={theme === "dark" ? "Switch to light" : "Switch to dark"}
    >
      {theme === "dark" ? <Sun size={16} /> : <Moon size={16} />}
    </button>
  );
}
