import {
  EnvelopeSimple,
  GithubLogo,
  LinkedinLogo,
  XLogo,
} from "@phosphor-icons/react/dist/ssr";
import Image from "next/image";
import { siBuymeacoffee } from "simple-icons";

import { Anvil } from "@/components/anvil";
import { Heatmap } from "@/components/heatmap";
import { OffTheGrid } from "@/components/off-the-grid";
import { OpenSource } from "@/components/open-source";
import { PostRow } from "@/components/post-row";
import { SectionLabel } from "@/components/section-label";
import { StatusPill } from "@/components/status-pill";
import { WorkExperience } from "@/components/work-experience";
import { WORK } from "@/lib/content";
import { getPosts } from "@/lib/posts";
import { SITE } from "@/lib/site";

export default function HomePage() {
  const posts = getPosts();
  return (
    <main className="home-page">
      <div className="hero">
        <Image
          className="avatar"
          src="/avatar.jpg"
          alt=""
          width={72}
          height={72}
          loading="eager"
        />
        <div>
          <h1>Shubham Khakha</h1>
          <p className="role">I write software</p>
        </div>
      </div>
      <p className="lede">
        I build things until I understand them. {"I still don't share food."}
      </p>
      <ul className="facts">
        <li className="fact-status">
          <StatusPill status="building" />
          <span>
            <strong>Helm</strong> is a Rust code editor for macOS.
          </span>
        </li>
      </ul>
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
        {WORK.map((job) => {
          return (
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
                </div>
                <div className="roleline">{job.role}</div>
              </div>
              <div className="when">{job.when}</div>
            </a>
          );
        })}
      </section>
      <section className="section">
        <SectionLabel
          title="Writing"
          count={posts.length}
          href="/blog"
          linkLabel="All writing"
        />
        {posts.slice(0, 3).map((post) => (
          <PostRow post={post} key={post.slug} dek={false} />
        ))}
      </section>
      <OpenSource />
      <OffTheGrid />
      <Heatmap />
    </main>
  );
}
