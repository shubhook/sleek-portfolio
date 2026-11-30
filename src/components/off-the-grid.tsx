import type * as React from "react";
import Image from "next/image";
import { Link } from "next-view-transitions";

import { Reveal } from "@/components/reveal";
import { SectionLabel } from "@/components/section-label";
import { GRID_KINDS, OFF_THE_GRID } from "@/lib/off-the-grid";

// Bento grid on the home page: a large tile for what I'm watching, with the latest book and
// game stacked beside it as vertical covers. Each tile has its title in a strip along the
// bottom and opens that kind's page.
export function OffTheGrid() {
  const tiles = GRID_KINDS.flatMap((kind) => {
    const item = OFF_THE_GRID[kind.key][0];
    return item ? [{ kind, item }] : [];
  });
  if (tiles.length === 0) return null;

  return (
    <section className="section">
      <SectionLabel title="Off the grid" />
      <Reveal className="otg-grid" data-count={tiles.length}>
        {tiles.map(({ kind, item }, index) => (
          <Link
            key={kind.key}
            className={
              kind.key === "watching" ? "otg-tile otg-wide" : "otg-tile"
            }
            href={`/off-the-grid/${kind.slug}`}
            style={{ "--i": index } as React.CSSProperties}
            aria-label={`${kind.title}: ${item.title}`}
          >
            <Image
              src={`/off-the-grid/${item.image}`}
              alt=""
              fill
              sizes={
                kind.key === "watching"
                  ? "(max-width: 480px) 100vw, 560px"
                  : "(max-width: 480px) 50vw, 200px"
              }
            />
            <span className="otg-strip">
              <span className="otg-label">
                {item.now ? kind.now : kind.last} /{" "}
                {OFF_THE_GRID[kind.key].length}
              </span>
              <span className="otg-title">{item.title}</span>
              {item.note ? <span className="otg-note">{item.note}</span> : null}
            </span>
          </Link>
        ))}
      </Reveal>
    </section>
  );
}
