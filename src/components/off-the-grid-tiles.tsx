"use client";

import type { Variants } from "motion/react";
import * as m from "motion/react-m";
import { Link } from "next-view-transitions";

import { FadeImage } from "@/components/fade-image";
import { HOVER, PRESS, SNAP } from "@/lib/motion";

export type GridTile = {
  key: string;
  href: string;
  label: string;
  title: string;
  note?: string;
  image: string;
  wide: boolean;
  ariaLabel: string;
};

type Custom = { wide: boolean; index: number };

// Watching slides in from the left, the covers from the right, one after another. The spring
// overshoots a little and settles, so each tile lands with a small snap.
const tileVariants: Variants = {
  hidden: ({ wide }: Custom) => ({ opacity: 0, x: wide ? -20 : 20 }),
  shown: ({ index }: Custom) => ({
    opacity: 1,
    x: 0,
    transition: {
      x: { ...SNAP, delay: index * 0.06 },
      opacity: { duration: 0.3, delay: index * 0.06 },
    },
  }),
  hover: {},
};

// The image zooms slightly while its tile is hovered.
const mediaVariants: Variants = {
  hidden: { scale: 1 },
  shown: { scale: 1, transition: HOVER },
  hover: { scale: 1.03, transition: HOVER },
};

export function OffTheGridTiles({ tiles }: { tiles: GridTile[] }) {
  return (
    <div className="otg-grid" data-count={tiles.length}>
      {tiles.map((tile, index) => (
        <m.div
          key={tile.key}
          className={tile.wide ? "otg-tile otg-wide" : "otg-tile"}
          variants={tileVariants}
          custom={{ wide: tile.wide, index } satisfies Custom}
          initial="hidden"
          whileInView="shown"
          whileHover="hover"
          whileTap={{ scale: 0.98, transition: PRESS }}
          viewport={{ once: true, amount: 0.25 }}
        >
          <Link
            className="otg-link"
            href={tile.href}
            aria-label={tile.ariaLabel}
          >
            <m.span className="otg-media" variants={mediaVariants}>
              <FadeImage
                src={`/off-the-grid/${tile.image}`}
                alt=""
                fill
                sizes={
                  tile.wide
                    ? "(max-width: 480px) 100vw, 560px"
                    : "(max-width: 480px) 50vw, 200px"
                }
              />
            </m.span>
            <span className="otg-strip">
              <span className="otg-label">{tile.label}</span>
              <span className="otg-title">{tile.title}</span>
              {tile.note ? <span className="otg-note">{tile.note}</span> : null}
            </span>
          </Link>
        </m.div>
      ))}
    </div>
  );
}
