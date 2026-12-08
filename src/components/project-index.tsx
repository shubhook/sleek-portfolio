"use client";

import { ArrowUpRight, X } from "@phosphor-icons/react";
import { useLenis } from "lenis/react";
import { AnimatePresence, MotionConfig, useIsPresent } from "motion/react";
import * as m from "motion/react-m";
import { preload } from "react-dom";
import { getImageProps } from "next/image";
import * as React from "react";

import { Anvil } from "@/components/anvil";
import { StatusPill } from "@/components/status-pill";
import { TechList, TechRow } from "@/components/tech";
import type { Project } from "@/lib/content";
import { FADE, HOVER, PRESS, SPRING } from "@/lib/motion";
import type { TechKey } from "@/lib/tech";

type Props = {
  projects: Project[];
};

// The preview only shows in the opened panel.
function previewProps(project: Project) {
  const { props } = getImageProps({
    src: project.previewImage,
    alt: "",
    sizes: "(max-width: 680px) 100vw, 640px",
    loading: "eager",
  });
  const { src, srcSet, sizes, width, height, loading, decoding, alt } = props;
  return { src, srcSet, sizes, width, height, loading, decoding, alt };
}

// Start loading the preview when a card is hovered or focused, so it is ready when the panel opens.
function preloadPreview(project: Project) {
  const { src, srcSet, sizes } = previewProps(project);
  if (src)
    preload(src, { as: "image", imageSrcSet: srcSet, imageSizes: sizes });
}

function Links({ project }: { project: Project }) {
  return (
    <div className="pcard-links">
      {project.liveUrl ? (
        <a
          className="btn solid"
          href={project.liveUrl}
          target="_blank"
          rel="noreferrer"
          onClick={(event) => event.stopPropagation()}
        >
          Live <ArrowUpRight size={12} weight="bold" />
        </a>
      ) : null}
      <a
        className="btn soft"
        href={project.codeUrl}
        target="_blank"
        rel="noreferrer"
        onClick={(event) => event.stopPropagation()}
      >
        Code <ArrowUpRight size={12} weight="bold" />
      </a>
    </div>
  );
}

function Expanded({
  project,
  stack,
  onClose,
}: {
  project: Project;
  stack: TechKey[];
  onClose: () => void;
}) {
  const closeRef = React.useRef<HTMLButtonElement>(null);
  const present = useIsPresent();

  React.useEffect(() => {
    closeRef.current?.focus({ preventScroll: true });
  }, []);

  React.useEffect(() => {
    function onKey(event: KeyboardEvent) {
      if (event.key === "Escape") onClose();
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose]);

  return (
    <div
      className="pcard-stage"
      style={present ? undefined : { pointerEvents: "none" }}
      onClick={onClose}
    >
      <m.article
        layoutId={`pcard-${project.slug}`}
        layoutCrossfade={false}
        className="pcard pcard-open"
        style={{ borderRadius: 8 }}
        role="dialog"
        aria-modal="true"
        aria-labelledby={`pcard-title-${project.slug}`}
        onClick={(event) => event.stopPropagation()}
      >
        <button
          ref={closeRef}
          type="button"
          className="pcard-close"
          onClick={onClose}
          aria-label="Close"
        >
          <X size={16} weight="bold" />
        </button>
        <m.div className="pcard-scroll" layoutScroll data-lenis-prevent>
          <m.img
            className="preview"
            {...previewProps(project)}
            style={{ borderRadius: 4 }}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1, transition: { ...FADE, duration: 0.3 } }}
            exit={{ opacity: 0, transition: { ...FADE, duration: 0.12 } }}
          />
          <div className="body">
            <m.h3
              layoutId={`pcard-title-${project.slug}`}
              layoutCrossfade={false}
              id={`pcard-title-${project.slug}`}
            >
              <span className="pcard-name">
                {project.name}
                {project.inDevelopment ? <Anvil /> : null}
              </span>{" "}
              <StatusPill status={project.status} />
            </m.h3>
            <m.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1, transition: { ...FADE, delay: 0.08 } }}
              exit={{ opacity: 0, transition: { ...FADE, duration: 0.12 } }}
            >
              <p className="about">{project.about}</p>
              <ul className="highlights">
                {project.highlights.slice(0, 5).map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
              <p className="label">Stack</p>
              <TechList stack={stack} />
              <Links project={project} />
            </m.div>
          </div>
        </m.div>
      </m.article>
    </div>
  );
}

export function ProjectIndex({ projects }: Props) {
  const [active, setActive] = React.useState<string | null>(null);
  const [returning, setReturning] = React.useState<string | null>(null);
  const refocus = React.useRef<string | null>(null);
  const triggers = React.useRef(new Map<string, HTMLButtonElement>());
  const lenis = useLenis();
  const open = projects.find((project) => project.slug === active);

  React.useEffect(() => {
    if (!open) return;
    lenis?.stop();
    const root = document.documentElement;
    // Hiding the scrollbar widens the page by its width. Pad that back so nothing behind the
    // panel moves sideways (only classic scrollbars take up width; overlay ones give 0).
    const gap = window.innerWidth - root.clientWidth;
    root.style.overflow = "hidden";
    if (gap > 0) root.style.paddingRight = `${gap}px`;
    return () => {
      lenis?.start();
      root.style.overflow = "";
      root.style.paddingRight = "";
    };
  }, [open, lenis]);

  const close = React.useCallback(() => {
    if (!active) return;
    setActive(null);
    setReturning(active);
    refocus.current = active;
  }, [active]);

  // The grid card stays hidden while its panel is open, and focus() on a hidden element does
  // nothing. Return focus once the card is shown again.
  React.useEffect(() => {
    const slug = refocus.current;
    if (active || !slug) return;
    refocus.current = null;
    const id = requestAnimationFrame(() =>
      triggers.current.get(slug)?.focus({ preventScroll: true }),
    );
    return () => cancelAnimationFrame(id);
  }, [active]);

  return (
    <MotionConfig transition={SPRING}>
      <div className="pgrid">
        {projects.map((project) => (
          <m.article
            key={project.slug}
            layoutId={`pcard-${project.slug}`}
            layoutCrossfade={false}
            className="pcard"
            style={{
              borderRadius: 8,
              zIndex: returning === project.slug ? 30 : undefined,
            }}
            onLayoutAnimationComplete={() =>
              setReturning((slug) => (slug === project.slug ? null : slug))
            }
            onClick={() => setActive(project.slug)}
            // The same slight zoom as the off the grid tiles on the home page.
            whileHover={{ scale: 1.015, transition: HOVER }}
            whileTap={{ scale: 0.98, transition: PRESS }}
            onPointerEnter={() => preloadPreview(project)}
            onFocus={() => preloadPreview(project)}
          >
            <button
              type="button"
              className="pcard-trigger"
              aria-haspopup="dialog"
              aria-label={`Open ${project.name} details`}
              ref={(node) => {
                if (node) triggers.current.set(project.slug, node);
                else triggers.current.delete(project.slug);
              }}
            />
            <div className="body">
              <m.h3
                layoutId={`pcard-title-${project.slug}`}
                layoutCrossfade={false}
              >
                <span className="pcard-name">
                  {project.name}
                  {project.inDevelopment ? <Anvil /> : null}
                </span>{" "}
                <StatusPill status={project.status} />
              </m.h3>
              <p>{project.dek}</p>
              <TechRow stack={project.stack} limit={6} />
              <Links project={project} />
            </div>
          </m.article>
        ))}
      </div>
      <AnimatePresence>
        {open ? (
          <m.div
            key="backdrop"
            className="pcard-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1, transition: FADE }}
            exit={{ opacity: 0, transition: FADE }}
          />
        ) : null}
      </AnimatePresence>
      <AnimatePresence>
        {open ? (
          <Expanded
            key={open.slug}
            project={open}
            stack={open.stack}
            onClose={close}
          />
        ) : null}
      </AnimatePresence>
    </MotionConfig>
  );
}
