// Shared Motion (Framer Motion) settings, so every animation on the site moves the same way.
//
// Import `m` as `import * as m from "motion/react-m"`, never `{ m } from "motion/react"`. With the
// barrel import, Turbopack's scope hoisting drags drag, layout and gesture code into every page,
// about 100 KB raw, and LazyMotion stops deferring anything. For one-off DOM animations, prefer
// `useAnimate` from "motion/react-mini": it runs on WAAPI and skips the full animation engine.

// Fast start, long soft landing. Used for hovers and fades.
export const EASE_OUT = [0.23, 1, 0.32, 1] as const;

// Even start and finish. Used for large, slow changes like the theme spread.
export const EASE_IN_OUT = [0.45, 0, 0.25, 1] as const;

// Opening and closing panels: settles in about 0.45s with a small, barely visible bounce.
export const SPRING = {
  type: "spring",
  visualDuration: 0.45,
  bounce: 0.12,
} as const;

// Entrances that should land with a little snap.
export const SNAP = {
  type: "spring",
  visualDuration: 0.6,
  bounce: 0.3,
} as const;

// Hover zooms and lifts. Hovers happen often, so they stay short.
export const HOVER = { type: "tween", duration: 0.25, ease: EASE_OUT } as const;

// Press feedback: the element gives under the pointer as soon as it lands.
export const PRESS = { type: "tween", duration: 0.16, ease: EASE_OUT } as const;

// Quick fades for things that appear and disappear.
export const FADE = { type: "tween", duration: 0.2, ease: EASE_OUT } as const;
