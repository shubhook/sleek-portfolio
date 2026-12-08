import { FadeImage } from "@/components/fade-image";

import type { GridItem } from "@/lib/off-the-grid";

// Every entry of one off the grid kind, as covers with the title underneath.
export function CoverGrid({ items, kind }: { items: GridItem[]; kind: string }) {
  return (
    <ul className="otg-covers" data-kind={kind}>
      {items.map((item, index) => (
        <li key={item.image}>
          <span className="otg-cover-image">
            <FadeImage
              src={`/off-the-grid/${item.image}`}
              alt=""
              fill
              sizes="(max-width: 640px) 50vw, 180px"
              loading={index < 4 ? "eager" : "lazy"}
            />
          </span>
          <span className="otg-cover-title">{item.title}</span>
          {item.note ? <span className="otg-cover-note">{item.note}</span> : null}
        </li>
      ))}
    </ul>
  );
}
