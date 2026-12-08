"use client";

import { Check, Copy } from "@phosphor-icons/react";
import { useEffect, useRef, useState } from "react";

const RESET_MS = 1500;

/** Copies the address, for anyone whose mailto link opens the wrong app or nothing at all. */
export function CopyEmail({ email }: { email: string }) {
  const [copied, setCopied] = useState(false);
  const timer = useRef(0);

  useEffect(() => () => window.clearTimeout(timer.current), []);

  return (
    <button
      type="button"
      className="btn icon copy-email"
      data-copied={copied || undefined}
      aria-label="Copy email address"
      title="Copy email address"
      onClick={async () => {
        try {
          await navigator.clipboard.writeText(email);
        } catch {
          return;
        }
        setCopied(true);
        window.clearTimeout(timer.current);
        timer.current = window.setTimeout(() => setCopied(false), RESET_MS);
      }}
    >
      {/* Both icons share one spot; the copy icon blurs out as the check blurs in. */}
      <span className="copy-email-icons" aria-hidden>
        <Copy className="copy-email-copy" />
        <Check className="copy-email-check" weight="bold" />
      </span>
      <span className="sr-only" aria-live="polite">
        {copied ? "Email copied" : ""}
      </span>
    </button>
  );
}
