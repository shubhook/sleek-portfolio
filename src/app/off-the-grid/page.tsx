import type { Metadata } from "next";
import Image from "next/image";

import { SectionLabel } from "@/components/section-label";
import {
  GRID_SLOTS,
  gridCount,
  type GridItem,
  OFF_THE_GRID,
} from "@/lib/off-the-grid";

export const metadata: Metadata = {
  title: "Off the grid",
};

function Row({ item }: { item: GridItem }) {
  const body = (
    <>
      <span className="otg-thumb">
        <Image src={`/off-the-grid/${item.image}`} alt="" fill sizes="96px" />
      </span>
      <span>
        <span className="otg-row-title">{item.title}</span>
        {item.note ? <span className="otg-row-note">{item.note}</span> : null}
      </span>
    </>
  );
  return item.href ? (
    <a className="otg-row" href={item.href} target="_blank" rel="noreferrer">
      {body}
    </a>
  ) : (
    <div className="otg-row">{body}</div>
  );
}

export default function OffTheGridPage() {
  return (
    <>
      <div className="page-head">
        <h1>Off the grid</h1>
        <p>Films, series, books and games, newest first.</p>
      </div>
      {gridCount() === 0 ? (
        <p className="otg-empty">Nothing here yet.</p>
      ) : null}
      {GRID_SLOTS.map(({ key, heading }) =>
        OFF_THE_GRID[key].length > 0 ? (
          <section className="section otg-list" key={key}>
            <SectionLabel title={heading} count={OFF_THE_GRID[key].length} />
            {OFF_THE_GRID[key].map((item) => (
              <Row item={item} key={`${item.title}-${item.image}`} />
            ))}
          </section>
        ) : null,
      )}
    </>
  );
}
