// Dev-only page: every data-fed section of the site, rendered with demo or worst-case data.
// Switch data sets with the control at the bottom (?data=demo|worst|empty|one). Production
// builds return a 404.
import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { BlogList } from "@/components/blog-index";
import { CoverGrid } from "@/components/cover-grid";
import { HeatmapView } from "@/components/heatmap";
import { OffTheGrid } from "@/components/off-the-grid";
import { OpenSourceView } from "@/components/open-source";
import { PostRow } from "@/components/post-row";
import { ProjectIndex } from "@/components/project-index";
import { ProjectRows } from "@/components/project-rows";
import { RowList } from "@/components/row-list";
import { SectionLabel } from "@/components/section-label";
import { WorkExperienceView } from "@/components/work-experience";
import { PROJECTS, WORK } from "@/lib/content";
import { getContributions } from "@/lib/github";
import { OFF_THE_GRID } from "@/lib/off-the-grid";
import { getDiffStat, getPullRequests, type PullRequest } from "@/lib/open-source";
import { getPosts, getTags } from "@/lib/posts";

import {
  EMPTY_GRID,
  ONE_CONTRIBUTION,
  ONE_GRID,
  WORST_CONTRIBUTIONS,
  WORST_GRID,
  WORST_POSTS,
  WORST_PRS,
  WORST_PROJECTS,
  WORST_STATS,
  WORST_WORK,
  type DataSet,
} from "./fixtures";

export const metadata: Metadata = { title: "Break UI", robots: { index: false } };

const STATES = [
  { key: "demo", label: "Demo data" },
  { key: "worst", label: "Worst case" },
  { key: "empty", label: "Empty" },
  { key: "one", label: "One" },
] as const;

type State = (typeof STATES)[number]["key"];

async function load(state: State): Promise<DataSet> {
  switch (state) {
    case "worst":
      return {
        work: WORST_WORK,
        projects: WORST_PROJECTS,
        posts: WORST_POSTS,
        prs: WORST_PRS,
        contributions: WORST_CONTRIBUTIONS,
        grid: WORST_GRID,
      };
    case "empty":
      // Nothing written yet, and GitHub not answering.
      return { work: [], projects: [], posts: [], prs: null, contributions: null, grid: EMPTY_GRID };
    case "one":
      return {
        work: WORST_WORK.slice(1, 2),
        projects: WORST_PROJECTS.slice(1, 2),
        posts: WORST_POSTS.slice(2, 3),
        prs: WORST_PRS.slice(1, 2),
        contributions: ONE_CONTRIBUTION,
        grid: ONE_GRID,
      };
    default:
      return {
        work: WORK,
        projects: PROJECTS,
        posts: getPosts(),
        prs: await getPullRequests(),
        contributions: await getContributions(),
        grid: OFF_THE_GRID,
      };
  }
}

function stat(state: State) {
  if (state === "demo") return getDiffStat;
  return async (pr: PullRequest) =>
    pr.url in WORST_STATS ? WORST_STATS[pr.url] : { additions: 12, deletions: 3 };
}

export default async function BreakUiPage({
  searchParams,
}: {
  searchParams: Promise<{ data?: string }>;
}) {
  if (process.env.NODE_ENV === "production") notFound();
  const param = (await searchParams).data;
  const state: State = STATES.some((s) => s.key === param) ? (param as State) : "demo";
  const data = await load(state);
  const tags = getTags(data.posts);
  const longestTag = [...tags].sort((a, b) => b.name.length - a.name.length)[0]?.name ?? null;

  return (
    <main className="home-page" style={{ paddingBottom: 96 }}>
      <WorkExperienceView prs={data.prs} />
      {data.work.length > 0 ? (
        <section className="section">
          <SectionLabel title="Projects" count={data.work.length} href="/projects" linkLabel="All projects" />
          <ProjectRows work={data.work} />
        </section>
      ) : null}
      {data.posts.length > 0 ? (
        <section className="section">
          <SectionLabel title="Writing" count={data.posts.length} href="/blog" linkLabel="All writing" />
          <RowList>
            {data.posts.slice(0, 3).map((post) => (
              <PostRow post={post} key={post.slug} dek={false} />
            ))}
          </RowList>
        </section>
      ) : null}
      <OpenSourceView prs={data.prs} getStat={stat(state)} />
      <OffTheGrid lists={data.grid} />
      <HeatmapView data={data.contributions} />

      <section className="section">
        <SectionLabel title="Blog page" />
        <BlogList posts={data.posts} tags={tags} active={null} />
      </section>
      <section className="section">
        <SectionLabel title="Blog page, filtered by the longest tag" />
        <BlogList posts={data.posts} tags={tags} active={longestTag} />
      </section>
      <section className="section">
        <SectionLabel title="Projects page" />
        <ProjectIndex projects={data.projects} />
      </section>
      <section className="section">
        <SectionLabel title="Books page" />
        <CoverGrid items={data.grid.reading} kind="books" />
      </section>

      <nav
        aria-label="Data set"
        style={{
          position: "fixed",
          left: "50%",
          bottom: 16,
          transform: "translateX(-50%)",
          zIndex: 100,
          display: "flex",
          gap: 2,
          padding: 2,
          borderRadius: 999,
          background: "#e5e5e5",
          font: "500 12px/16px system-ui, sans-serif",
          whiteSpace: "nowrap",
        }}
      >
        {STATES.map((s) => (
          <a
            key={s.key}
            href={`?data=${s.key}`}
            aria-current={s.key === state ? "page" : undefined}
            style={{
              padding: "6px 12px",
              borderRadius: 999,
              color: "#171717",
              textDecoration: "none",
              background: s.key === state ? "#ffffff" : "transparent",
            }}
          >
            {s.label}
          </a>
        ))}
      </nav>
    </main>
  );
}
