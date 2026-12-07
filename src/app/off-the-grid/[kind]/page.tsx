import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";

import { pageMetadata } from "@/lib/metadata";
import { GRID_KINDS, gridKind, OFF_THE_GRID } from "@/lib/off-the-grid";
import { SITE } from "@/lib/site";

type Props = {
  params: Promise<{ kind: string }>;
};

export const dynamicParams = false;

export function generateStaticParams() {
  return GRID_KINDS.map((kind) => ({ kind: kind.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const kind = gridKind((await params).kind);
  if (!kind) return { title: "Off the grid" };
  const items = OFF_THE_GRID[kind.key];
  return pageMetadata({
    title: kind.title,
    description: `${kind.title} ${SITE.name} has enjoyed lately, starting with ${items
      .slice(0, 3)
      .map((item) => item.title)
      .join(", ")}.`,
    path: `/off-the-grid/${kind.slug}`,
  });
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
                sizes="(max-width: 640px) 50vw, 180px"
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
