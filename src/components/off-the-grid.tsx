import { ArrowUpRight } from "@phosphor-icons/react/dist/ssr";
import Image from "next/image";

import { SectionLabel } from "@/components/section-label";
import { type GridItem, OFF_THE_GRID } from "@/lib/off-the-grid";

const SLOTS = [
  { key: "watching", label: "Watching" },
  { key: "reading", label: "Reading" },
  { key: "playing", label: "Playing now" },
] as const;

function Tile({
  item,
  label,
  slot,
}: {
  item: GridItem;
  label: string;
  slot: string;
}) {
  const body = (
    <>
      <div className="otg-media">
        <Image
          src={`/off-the-grid/${item.image}`}
          alt=""
          fill
          sizes={
            slot === "watching"
              ? "(max-width: 640px) 100vw, 480px"
              : "(max-width: 640px) 100vw, 240px"
          }
        />
      </div>
      <div className="otg-caption">
        <div>
          <p className="otg-label">{label}</p>
          <p className="otg-title">{item.title}</p>
          {item.note ? <p className="otg-note">{item.note}</p> : null}
        </div>
        {item.href ? (
          <ArrowUpRight size={16} className="otg-arrow" aria-hidden />
        ) : null}
      </div>
    </>
  );

  return item.href ? (
    <a
      className={`otg-tile otg-${slot}`}
      href={item.href}
      target="_blank"
      rel="noreferrer"
    >
      {body}
    </a>
  ) : (
    <div className={`otg-tile otg-${slot}`}>{body}</div>
  );
}

export function OffTheGrid() {
  const tiles = SLOTS.flatMap(({ key, label }) => {
    const item = OFF_THE_GRID[key];
    return item ? [{ key, label, item }] : [];
  });
  if (tiles.length === 0) return null;

  return (
    <section className="section">
      <SectionLabel title="Off the grid" />
      <div className="otg-grid" data-count={tiles.length}>
        {tiles.map(({ key, label, item }) => (
          <Tile key={key} item={item} label={label} slot={key} />
        ))}
      </div>
    </section>
  );
}
