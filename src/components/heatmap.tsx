import { HeatGrid } from "@/components/heat-grid";
import { SectionLabel } from "@/components/section-label";
import { getContributions } from "@/lib/github";
import { SITE } from "@/lib/site";

export async function Heatmap() {
  const data = await getContributions();
  const heading = (
    <SectionLabel
      title="Contributions"
      count={
        data
          ? `${data.total.toLocaleString("en-US")} in the last year`
          : undefined
      }
      href={SITE.github}
      linkLabel={`@${SITE.githubHandle}`}
      external
    />
  );

  return (
    <section className="section">
      {heading}
      {data ? (
        <HeatGrid weeks={data.weeks} />
      ) : (
        <p className="heat-caption">
          GitHub did not answer. <a href={SITE.github}>See the profile</a>.
        </p>
      )}
    </section>
  );
}
