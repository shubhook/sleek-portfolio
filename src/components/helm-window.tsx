"use client";

import * as Dialog from "@radix-ui/react-dialog";
import { AnimatePresence } from "motion/react";
import * as m from "motion/react-m";
import { useCallback, useEffect, useMemo, useState, type RefObject } from "react";

import { useMediaQuery } from "@/hooks/use-media-query";
import { WORK } from "@/lib/content";
import { FADE, SPRING } from "@/lib/motion";

// The Helm window behind the home page avatar. It loads on its own, the first time the avatar
// is hovered, focused or the browser goes idle, so the dialog code stays off the first page load.

// ---------- The files ----------

const SHUBHAM_RS = `//! I write software.

pub struct Shubham {
    role: &'static str,
    building: Project,
    shares_food: bool,
}

impl Shubham {
    pub fn new() -> Self {
        Self {
            role: "writes software",
            building: Project::Helm,
            shares_food: false, // still no
        }
    }

    /// I build things until I understand them.
    pub fn learn(&mut self, thing: &Thing) {
        while !self.understands(thing) {
            self.build(thing);
        }
    }
}
`;

// Built from the same list the projects section uses, so it never goes stale.
const PROJECTS_RS = `use crate::Status::*;

pub const PROJECTS: [Project; ${WORK.length}] = [
${WORK.map(
  (job) => `    Project {
        name: "${job.org}",
        what: "${job.role}",
        year: ${job.when},
        status: ${job.inDevelopment ? "Building, // no window yet" : "Live,"}
    },`,
).join("\n")}
];
`;

const FILES = [
  { name: "shubham.rs", source: SHUBHAM_RS },
  { name: "projects.rs", source: PROJECTS_RS },
] as const;

type FileName = (typeof FILES)[number]["name"];

// ---------- A tiny Rust highlighter: just enough for these two files ----------

type Token = { kind: string; text: string };

const TOKEN =
  /(\/\/[^\n]*)|("(?:[^"\\\n]|\\.)*")|(&'static)|\b(pub|struct|impl|fn|let|mut|self|Self|while|loop|if|use|crate|const|enum|match|return|true|false|for|in)\b|\b([A-Z][A-Za-z0-9_]*)\b|\b(\d+)\b|\b([a-z_][a-z0-9_]*)(?=\()/g;

const KINDS = ["comment", "string", "keyword", "keyword", "type", "number", "fn"];

function tokenize(source: string): Token[] {
  const tokens: Token[] = [];
  let last = 0;
  for (const match of source.matchAll(TOKEN)) {
    const index = match.index ?? 0;
    if (index > last) tokens.push({ kind: "plain", text: source.slice(last, index) });
    const group = match.slice(1).findIndex((g) => g !== undefined);
    tokens.push({ kind: KINDS[group] ?? "plain", text: match[0] });
    last = index + match[0].length;
  }
  if (last < source.length) tokens.push({ kind: "plain", text: source.slice(last) });
  return tokens;
}

/** The tokens covering the first `count` characters, with the last one cut short if needed. */
function sliceTokens(tokens: Token[], count: number): Token[] {
  const out: Token[] = [];
  let left = count;
  for (const token of tokens) {
    if (left <= 0) break;
    out.push(left >= token.text.length ? token : { ...token, text: token.text.slice(0, left) });
    left -= token.text.length;
  }
  return out;
}

// ---------- Typing ----------

const CHARS_PER_FRAME = 5;

/** Types `length` characters out over a few frames. Shows everything at once when `done`. */
function useTyped(length: number, done: boolean, onDone: () => void) {
  const [typed, setTyped] = useState(done ? length : 0);
  useEffect(() => {
    if (done) return;
    let frame = 0;
    let count = 0;
    const step = () => {
      count = Math.min(length, count + CHARS_PER_FRAME);
      setTyped(count);
      if (count < length) frame = requestAnimationFrame(step);
      else onDone();
    };
    frame = requestAnimationFrame(step);
    return () => cancelAnimationFrame(frame);
  }, [length, done, onDone]);
  return done ? length : typed;
}

// ---------- The window ----------

function Editor({
  file,
  typedBefore,
  onTyped,
}: {
  file: (typeof FILES)[number];
  typedBefore: boolean;
  onTyped: () => void;
}) {
  const tokens = useMemo(() => tokenize(file.source), [file.source]);
  const reduced = useMediaQuery("(prefers-reduced-motion: reduce)");
  const typed = useTyped(file.source.length, typedBefore || reduced, onTyped);
  const visible = sliceTokens(tokens, typed);

  const text = file.source.slice(0, typed);
  const lines = text.split("\n");
  const line = lines.length;
  const col = lines[lines.length - 1].length + 1;

  return (
    <>
      {/* data-lenis-prevent hands wheel and touch scrolling back to the browser inside the editor. */}
      <div className="helm-editor" data-lenis-prevent>
        <div className="helm-gutter" aria-hidden>
          {lines.map((_, i) => (
            <span key={i} className={i + 1 === line ? "on" : undefined}>
              {i + 1}
            </span>
          ))}
        </div>
        <pre className="helm-code">
          <span className="helm-current-line" style={{ top: `${(line - 1) * 20}px` }} aria-hidden />
          <code>
            {visible.map((token, i) => (
              <span key={i} className={`tok-${token.kind}`}>
                {token.text}
              </span>
            ))}
            <span className="helm-cursor" aria-hidden />
          </code>
        </pre>
      </div>
      <div className="helm-status">
        <span className="helm-mode">NORMAL</span>
        <span className="helm-status-right">
          <span>
            Ln {line}, Col {col}
          </span>
          <span>UTF-8</span>
          <span>LF</span>
          <span>Rust</span>
        </span>
      </div>
    </>
  );
}

function HelmWindow({ onClose }: { onClose: () => void }) {
  const [active, setActive] = useState<FileName>("shubham.rs");
  const [typed, setTyped] = useState<Partial<Record<FileName, boolean>>>({});
  const file = FILES.find((f) => f.name === active) ?? FILES[0];

  const markTyped = useCallback(
    () => setTyped((t) => (t[active] ? t : { ...t, [active]: true })),
    [active],
  );

  return (
    <>
      <div className="helm-titlebar">
        <span className="helm-lights">
          <button type="button" className="helm-light close" onClick={onClose} aria-label="Close" />
          <span className="helm-light min" aria-hidden />
          <span className="helm-light max" aria-hidden />
        </span>
        <Dialog.Title className="helm-title">helm · ~/shubham</Dialog.Title>
        <kbd className="helm-esc">esc</kbd>
      </div>
      <div className="helm-tabs" role="tablist">
        {FILES.map((f) => (
          <button
            key={f.name}
            type="button"
            role="tab"
            aria-selected={f.name === active}
            className="helm-tab"
            onClick={() => setActive(f.name)}
          >
            {f.name}
          </button>
        ))}
      </div>
      <Editor key={file.name} file={file} typedBefore={!!typed[file.name]} onTyped={markTyped} />
    </>
  );
}

export function HelmDialog({
  open,
  onOpenChange,
  returnFocus,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  returnFocus: RefObject<HTMLButtonElement | null>;
}) {
  return (
    <Dialog.Root open={open} onOpenChange={onOpenChange}>
      <AnimatePresence>
        {open ? (
          <Dialog.Portal forceMount>
            <Dialog.Overlay asChild forceMount>
              <m.div
                className="helm-overlay"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={FADE}
              />
            </Dialog.Overlay>
            <Dialog.Content
              asChild
              forceMount
              aria-describedby={undefined}
              // The avatar is not a Radix trigger, so focus goes back to it by hand.
              onCloseAutoFocus={(event) => {
                event.preventDefault();
                returnFocus.current?.focus();
              }}
            >
              <m.div
                className="helm-window"
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1, transition: SPRING }}
                exit={{ opacity: 0, scale: 0.98, transition: FADE }}
              >
                <HelmWindow onClose={() => onOpenChange(false)} />
              </m.div>
            </Dialog.Content>
          </Dialog.Portal>
        ) : null}
      </AnimatePresence>
    </Dialog.Root>
  );
}
