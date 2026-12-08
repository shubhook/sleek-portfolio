"use client";

import { useLenis } from "lenis/react";
import * as m from "motion/react-m";
import dynamic from "next/dynamic";
import Image from "next/image";
import { useEffect, useRef, useState, useSyncExternalStore } from "react";

import { EASE_OUT, FADE, HOVER, PRESS } from "@/lib/motion";

const loadWindow = () => import("@/components/helm-window");

// The doodle draws itself in on the first home page visit of a session. After that it is
// already drawn when the page opens.
const DOODLE_KEY = "doodle-seen";
const noSubscribe = () => () => {};
function doodleSeen() {
  try {
    return sessionStorage.getItem(DOODLE_KEY) === "1";
  } catch {
    return false;
  }
}
const HelmDialog = dynamic(() => loadWindow().then((mod) => mod.HelmDialog), {
  ssr: false,
});

/** The home page avatar. Clicking it opens this page in Helm. */
export function HelmAvatar() {
  const [open, setOpen] = useState(false);
  // Stays true after the first open, so the window can still play its exit animation.
  const [opened, setOpened] = useState(false);
  const button = useRef<HTMLButtonElement>(null);
  const lenis = useLenis();
  // null on the server and during hydration: the doodle sits outside the layout, so rendering it
  // only in the browser moves nothing.
  const seen = useSyncExternalStore(noSubscribe, doodleSeen, () => null);

  useEffect(() => {
    if (seen !== false) return;
    try {
      sessionStorage.setItem(DOODLE_KEY, "1");
    } catch {}
  }, [seen]);

  // Lenis drives the page's scrolling, so the page has to be paused while the window is open.
  useEffect(() => {
    if (!open) return;
    lenis?.stop();
    return () => {
      lenis?.start();
    };
  }, [open, lenis]);

  // Fetch the window's code once the page is idle, so the first click opens it right away.
  useEffect(() => {
    const id = window.requestIdleCallback?.(() => void loadWindow(), {
      timeout: 4000,
    });
    return () => {
      if (id !== undefined) window.cancelIdleCallback(id);
    };
  }, []);

  return (
    <>
      <m.button
        ref={button}
        type="button"
        className="helm-avatar"
        aria-label="Open this page in Helm"
        aria-haspopup="dialog"
        aria-expanded={open}
        data-state={open ? "open" : "closed"}
        onClick={() => {
          setOpened(true);
          setOpen(true);
        }}
        onPointerEnter={() => void loadWindow()}
        onFocus={() => void loadWindow()}
        whileHover={{ rotate: -4, scale: 1.04, transition: HOVER }}
        whileTap={{ scale: 0.97, transition: PRESS }}
      >
        <Image className="avatar" src="/avatar.jpg" alt="" width={72} height={72} loading="eager" />
        {seen === null ? null : (
          <span className="doodle" aria-hidden>
            <m.span
              className="doodle-text"
              initial={seen ? false : { opacity: 0, y: 4, rotate: -4 }}
              animate={{ opacity: 1, y: 0, rotate: -4 }}
              transition={{ ...FADE, duration: 0.4, delay: 0.2 }}
            >
              psst, click me
            </m.span>
            {/* Wide screens: the note sits in the left margin and the arrow points right. */}
            <DoodleArrow
              drawn={seen}
              className="doodle-arrow doodle-arrow-side"
              viewBox="0 0 52 40"
              line="M4 8 C 10 28, 28 34, 46 24"
              head="M37 19 L 47 24 L 39 32"
            />
            {/* Narrow screens: the note sits under the photo and the arrow points up. */}
            <DoodleArrow
              drawn={seen}
              className="doodle-arrow doodle-arrow-up"
              viewBox="0 0 40 40"
              line="M36 32 C 20 36, 8 26, 10 6"
              head="M4 13 L 10 4 L 17 12"
            />
          </span>
        )}
      </m.button>
      {opened ? <HelmDialog open={open} onOpenChange={setOpen} returnFocus={button} /> : null}
    </>
  );
}

/** A hand-drawn arrow that draws its line, then its head. */
function DoodleArrow({
  drawn,
  className,
  viewBox,
  line,
  head,
}: {
  // Already drawn: show the arrow in full without drawing it again.
  drawn: boolean;
  className: string;
  viewBox: string;
  line: string;
  head: string;
}) {
  const stroke = {
    stroke: "currentColor",
    strokeWidth: 2,
    strokeLinecap: "round",
    strokeLinejoin: "round",
  } as const;
  return (
    <svg className={className} viewBox={viewBox} fill="none">
      <m.path
        d={line}
        {...stroke}
        initial={drawn ? false : { pathLength: 0 }}
        animate={{ pathLength: 1 }}
        transition={{ duration: 0.9, delay: 0.6, ease: [...EASE_OUT] }}
      />
      <m.path
        d={head}
        {...stroke}
        initial={drawn ? false : { pathLength: 0 }}
        animate={{ pathLength: 1 }}
        transition={{ duration: 0.3, delay: 1.4, ease: [...EASE_OUT] }}
      />
    </svg>
  );
}
