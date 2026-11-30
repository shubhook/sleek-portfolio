import Image from "next/image";
import { Link } from "next-view-transitions";

import { SectionLabel } from "@/components/section-label";
import { GRID_KINDS, OFF_THE_GRID } from "@/lib/off-the-grid";

// Bento grid on the home page: one tile per kind with the latest entry's image as the
// banner and its title in a strip along the bottom. Each tile opens that kind's page.
export function OffTheGrid() {
  const tiles = GRID_KINDS.flatMap((kind) => {
    const item = OFF_THE_GRID[kind.key][0];
    return item ? [{ kind, item }] : [];
  });
  if (tiles.length === 0) return null;

  return (
    <section className="section">
      <SectionLabel title="Off the grid" />
      <div className="otg-grid" data-count={tiles.length}>
        {tiles.map(({ kind, item }, index) => (
          <Link
            key={kind.key}
            className="otg-tile"
            href={`/off-the-grid/${kind.slug}`}
            aria-label={`${kind.title}: ${item.title}`}
          >
            <Image
              src={`/off-the-grid/${item.image}`}
              alt=""
              fill
              sizes={
                index === 0
                  ? "(max-width: 640px) 100vw, 480px"
                  : "(max-width: 640px) 100vw, 240px"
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
      </div>
    </section>
  );
}
