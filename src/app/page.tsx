import {
  EnvelopeSimple,
  GithubLogo,
  LinkedinLogo,
  XLogo,
} from "@phosphor-icons/react/dist/ssr";
import type { Metadata } from "next";
import { siBuymeacoffee } from "simple-icons";

import { Anvil } from "@/components/anvil";
import { BuildTape } from "@/components/build-tape";
import { HelmAvatar } from "@/components/helm-egg";
import { Heatmap } from "@/components/heatmap";
import { OffTheGrid } from "@/components/off-the-grid";
import { OpenSource } from "@/components/open-source";
import { PostRow } from "@/components/post-row";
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
      <section className="section">
        <SectionLabel
          title="Projects"
          count={WORK.length}
          href="/projects"
          linkLabel="All projects"
        />
        <RowList>
          {WORK.map((job) => (
            <a
              className="job"
              key={job.org}
              href={job.liveUrl ?? job.codeUrl}
              target="_blank"
              rel="noreferrer"
            >
              <div>
                <div className="org">
                  <span className="org-name">{job.org}</span>
                  {job.inDevelopment ? <Anvil /> : null}
                  {job.inDevelopment ? <BuildTape /> : null}
                </div>
                <div className="roleline">{job.role}</div>
              </div>
              <div className="when">{job.when}</div>
            </a>
          ))}
        </RowList>
      </section>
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
      <OpenSource />
      <OffTheGrid />
      <Heatmap />
    </main>
  );
}
