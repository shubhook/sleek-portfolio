import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";

import { GRID_KINDS, gridKind, OFF_THE_GRID } from "@/lib/off-the-grid";

type Props = {
  params: Promise<{ kind: string }>;
};

export const dynamicParams = false;

export function generateStaticParams() {
  return GRID_KINDS.map((kind) => ({ kind: kind.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const kind = gridKind((await params).kind);
  return { title: kind?.title ?? "Off the grid" };
}

export default async function OffTheGridKindPage({ params }: Props) {
  const kind = gridKind((await params).kind);
  if (!kind) notFound();
  const items = OFF_THE_GRID[kind.key];

  return (
    <>
      <div className="page-head">
        <h1>{kind.title}</h1>
      </div>
      <ul className="otg-covers" data-kind={kind.slug}>
        {items.map((item, index) => (
          <li key={item.image}>
            <span className="otg-cover-image">
              <Image
                src={`/off-the-grid/${item.image}`}
                alt=""
                fill
                sizes={
                  kind.slug === "games"
                    ? "(max-width: 640px) 100vw, 360px"
                    : "(max-width: 640px) 50vw, 180px"
                }
                loading={index < 4 ? "eager" : "lazy"}
              />
            </span>
            <span className="otg-cover-title">{item.title}</span>
            {item.note ? (
              <span className="otg-cover-note">{item.note}</span>
            ) : null}
          </li>
        ))}
      </ul>
    </>
  );
}
