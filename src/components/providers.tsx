"use client";

import { ReactLenis, useLenis } from "lenis/react";
import { LazyMotion, MotionConfig, type FeatureBundle } from "motion/react";
import { usePathname } from "next/navigation";
import { useEffect, type ReactNode } from "react";

import { ThemeSync } from "@/components/theme-toggle";

function ScrollReset() {
  const pathname = usePathname();
  const lenis = useLenis();

  useEffect(() => {
    lenis?.scrollTo(0, { immediate: true });
    window.scrollTo(0, 0);
  }, [pathname, lenis]);

  return null;
}

function ViewTransitionGuard() {
  useEffect(() => {
    if (!("startViewTransition" in document)) return;
    const original = document.startViewTransition;
    document.startViewTransition = (
      ...args: Parameters<Document["startViewTransition"]>
    ) => {
      const transition = original.apply(document, args);
      // The browser skips transitions in hidden tabs and rejects these; the DOM update still runs.
      const ignore = () => {};
      transition.ready.catch(ignore);
      transition.finished.catch(ignore);
      transition.updateCallbackDone.catch(ignore);
      return transition;
    };
    return () => {
      document.startViewTransition = original;
    };
  }, []);

  return null;
}

// Motion's animation code loads after the page, so it never blocks the first paint. The fetch
// starts as soon as this module runs in the browser, alongside hydration, not after it.
let features: Promise<FeatureBundle> | undefined;
const loadFeatures = () =>
  (features ??= import("@/components/motion-features").then((mod) => mod.default));
if (typeof window !== "undefined") void loadFeatures();

export function Providers({ children }: { children: ReactNode }) {
  return (
    // Wheel and touch scrolling stay native: the page stops when the hand stops. Lenis is kept
    // for stopping the page while a panel is open and for programmatic scrolls.
    <ReactLenis root options={{ smoothWheel: false }}>
      <ThemeSync />
      <ViewTransitionGuard />
      <ScrollReset />
      <LazyMotion features={loadFeatures} strict>
        <MotionConfig reducedMotion="user">{children}</MotionConfig>
      </LazyMotion>
    </ReactLenis>
  );
}
