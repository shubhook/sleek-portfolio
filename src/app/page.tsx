import {
  EnvelopeSimple,
  GithubLogo,
  LinkedinLogo,
  XLogo,
} from "@phosphor-icons/react/dist/ssr";
import type { Metadata } from "next";
import { siBuymeacoffee } from "simple-icons";

import { CopyEmail } from "@/components/copy-email";
import { HelmAvatar } from "@/components/helm-egg";
import { Heatmap } from "@/components/heatmap";
import { OffTheGrid } from "@/components/off-the-grid";
import { OpenSource } from "@/components/open-source";
import { PostRow } from "@/components/post-row";
import { ProjectRows } from "@/components/project-rows";
import { RowList } from "@/components/row-list";
import { SectionLabel } from "@/components/section-label";
import { WorkExperience } from "@/components/work-experience";
import { WORK } from "@/lib/content";
import { JsonLd, person, PERSON_ID, website } from "@/lib/json-ld";
import { RSS_ALTERNATE } from "@/lib/metadata";
import { getPosts } from "@/lib/posts";
import { absoluteUrl, SITE } from "@/lib/site";

// The title and description come from the layout.
export const metadata: Metadata = {
  alternates: { canonical: "/", types: RSS_ALTERNATE },
};

export default function HomePage() {
  const posts = getPosts();
  return (
    <main className="home-page">
      <JsonLd
        graph={[
          {
            "@type": "ProfilePage",
            "@id": absoluteUrl("/#profile"),
            url: absoluteUrl("/"),
            name: `${SITE.name} · ${SITE.jobTitle}`,
            mainEntity: { "@id": PERSON_ID },
          },
          person(),
          website(),
          {
            "@type": "ItemList",
            name: "Projects",
            itemListElement: WORK.map((job, index) => ({
              "@type": "ListItem",
              position: index + 1,
              name: job.org,
              description: job.role,
              url: job.liveUrl ?? job.codeUrl,
            })),
          },
        ]}
      />
      <div className="hero">
        <HelmAvatar />
        <div>
          <h1>Shubham Khakha</h1>
          <p className="role">I write software</p>
        </div>
      </div>
      <p className="lede">
        I build things until I understand them. {"I still don't share food."}
      </p>
      <div className="cta">
        <a
          className="btn solid icon"
          href={`mailto:${SITE.email}`}
          aria-label="Send an email"
          title="Send an email"
        >
          <EnvelopeSimple />
        </a>
        <CopyEmail email={SITE.email} />
        <a
          className="btn icon"
          href={SITE.github}
          target="_blank"
          rel="noreferrer"
          aria-label="GitHub"
          title="GitHub"
        >
          <GithubLogo />
        </a>
        <a
          className="btn icon"
          href={SITE.twitter}
          target="_blank"
          rel="noreferrer"
          aria-label="Twitter"
          title="Twitter"
        >
          <XLogo />
        </a>
        <a
          className="btn icon"
          href={SITE.linkedin}
          target="_blank"
          rel="noreferrer"
          aria-label="LinkedIn"
          title="LinkedIn"
        >
          <LinkedinLogo />
        </a>
        <a
          className="btn icon"
          href={SITE.buyMeACoffee}
          target="_blank"
          rel="noreferrer"
          aria-label="Buy me a coffee"
          title="Buy me a coffee"
        >
          <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden>
            <path d={siBuymeacoffee.path} />
          </svg>
        </a>
      </div>
      <WorkExperience />
      {WORK.length > 0 ? (
        <section className="section">
          <SectionLabel
            title="Projects"
            count={WORK.length}
            href="/projects"
            linkLabel="All projects"
          />
          <ProjectRows work={WORK} />
        </section>
      ) : null}
      {posts.length > 0 ? (
        <section className="section">
          <SectionLabel
            title="Writing"
            count={posts.length}
            href="/blog"
            linkLabel="All writing"
          />
          <RowList>
            {posts.slice(0, 3).map((post) => (
              <PostRow post={post} key={post.slug} dek={false} />
            ))}
          </RowList>
        </section>
      ) : null}
      <OpenSource />
      <OffTheGrid />
      <Heatmap />
    </main>
  );
}
