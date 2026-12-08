import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { CoverGrid } from "@/components/cover-grid";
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
      <CoverGrid items={items} kind={kind.slug} />
    </>
  );
}
