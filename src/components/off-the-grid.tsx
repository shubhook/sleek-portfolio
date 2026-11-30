import { OffTheGridTiles } from "@/components/off-the-grid-tiles";
import { SectionLabel } from "@/components/section-label";
import { GRID_KINDS, OFF_THE_GRID } from "@/lib/off-the-grid";

// Bento grid on the home page: a large tile for what I'm watching, with the latest book and
// game stacked beside it as vertical covers. Each tile has its title in a strip along the
// bottom and opens that kind's page.
export function OffTheGrid() {
  const tiles = GRID_KINDS.flatMap((kind) => {
    const item = OFF_THE_GRID[kind.key][0];
    if (!item) return [];
    return [
      {
        key: kind.key,
        href: `/off-the-grid/${kind.slug}`,
        label: `${item.now ? kind.now : kind.last} / ${OFF_THE_GRID[kind.key].length}`,
        title: item.title,
        note: item.note,
        image: item.image,
        wide: kind.key === "watching",
        ariaLabel: `${kind.title}: ${item.title}`,
      },
    ];
  });
  if (tiles.length === 0) return null;

  return (
    <section className="section">
      <SectionLabel title="Off the grid" />
      <OffTheGridTiles tiles={tiles} />
    </section>
  );
}
