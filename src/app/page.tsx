import {
  ChatsCircle,
  Code,
  EnvelopeSimple,
  GithubLogo,
  Lightbulb,
  LinkedinLogo,
  XLogo,
} from "@phosphor-icons/react/dist/ssr";
import type { Icon } from "@phosphor-icons/react";
import Image from "next/image";
import { siBuymeacoffee } from "simple-icons";

import { Anvil } from "@/components/anvil";
import { Heatmap } from "@/components/heatmap";
import { OpenSource } from "@/components/open-source";
import { PostRow } from "@/components/post-row";
import { QuoteCard } from "@/components/quote-card";
import { SectionLabel } from "@/components/section-label";
import { StatusPill } from "@/components/status-pill";
import { WORK } from "@/lib/content";
import { getPosts } from "@/lib/posts";
import { SITE } from "@/lib/site";

// One icon per work row, keyed by org name.
const WORK_ICON: Record<string, Icon> = {
  Helm: Code,
  Huddle: ChatsCircle,
  SkillSync: Lightbulb,
};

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
        <a className="btn solid" href={`mailto:${SITE.email}`}>
          <EnvelopeSimple size={16} /> Send an email
        </a>
        <a className="btn" href={SITE.github} target="_blank" rel="noreferrer">
          <GithubLogo size={16} /> GitHub
        </a>
        <a className="btn" href={SITE.twitter} target="_blank" rel="noreferrer">
          <XLogo size={16} /> Twitter
        </a>
        <a
          className="btn"
          href={SITE.linkedin}
          target="_blank"
          rel="noreferrer"
        >
          <LinkedinLogo size={16} /> LinkedIn
        </a>
        <a
          className="btn coffee"
          href={SITE.buyMeACoffee}
          target="_blank"
          rel="noreferrer"
        >
          <svg
            width={14}
            height={14}
            viewBox="0 0 24 24"
            fill="currentColor"
            aria-hidden
          >
            <path d={siBuymeacoffee.path} />
          </svg>{" "}
          Buy me a coffee
        </a>
      </div>
      <section className="section">
        <SectionLabel
          title="Work"
          count={WORK.length}
          href="/projects"
          linkLabel="All projects"
        />
        {WORK.map((job) => {
          const JobIcon = WORK_ICON[job.org] ?? Code;
          return (
            <a
              className="job"
              key={job.org}
              href={job.liveUrl ?? job.codeUrl}
              target="_blank"
              rel="noreferrer"
            >
              <span className="row-icon" aria-hidden>
                <JobIcon size={16} />
              </span>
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
          <PostRow post={post} key={post.slug} />
        ))}
      </section>
      <OpenSource />
      <section className="section">
        <SectionLabel title="GitHub" />
        <Heatmap />
      </section>
      <QuoteCard />
    </main>
  );
}
