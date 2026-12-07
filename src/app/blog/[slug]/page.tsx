import { ArrowLeft, Calendar } from "lucide-react";
import type { Metadata } from "next";
import { MDXRemote } from "next-mdx-remote/rsc";
import type { ComponentProps } from "react";
import { Link } from "next-view-transitions";
import { notFound } from "next/navigation";
import remarkGfm from "remark-gfm";

import { PostRow } from "@/components/post-row";
import { ReadingProgress } from "@/components/reading-progress";
import { SectionLabel } from "@/components/section-label";
import { breadcrumbs, JsonLd, PERSON_ID, person, WEBSITE_ID } from "@/lib/json-ld";
import { RSS_ALTERNATE } from "@/lib/metadata";
import { getNextPost, getPost, getPosts } from "@/lib/posts";
import { postSlugSchema } from "@/lib/schemas";
import { absoluteUrl, SITE } from "@/lib/site";

type Props = {
  params: Promise<{ slug: string }>;
};

export const dynamicParams = false;

// Short plain-text cells such as "NF-3" or "T-101" stay on one line, so a narrow table
// doesn't break them at the hyphen. Long cells still wrap.
function Cell({ children, className, ...props }: ComponentProps<"td">) {
  const short = typeof children === "string" && children.length <= 8;
  return (
    <td className={short ? [className, "nowrap"].filter(Boolean).join(" ") : className} {...props}>
      {children}
    </td>
  );
}

const MDX_COMPONENTS = { td: Cell };

export function generateStaticParams() {
  return getPosts().map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const parsed = postSlugSchema.safeParse(slug);
  const post = parsed.success ? getPost(parsed.data) : undefined;
  if (!post) return { title: "Post" };
  return {
    title: post.title,
    description: post.description,
    keywords: post.tags,
    authors: [{ name: SITE.name, url: SITE.url }],
    alternates: { canonical: `/blog/${post.slug}`, types: RSS_ALTERNATE },
    openGraph: {
      type: "article",
      locale: "en_US",
      siteName: SITE.name,
      title: post.title,
      description: post.description,
      url: `/blog/${post.slug}`,
      publishedTime: post.date,
      authors: [SITE.url],
      section: "Blog",
      tags: post.tags,
    },
    twitter: {
      card: "summary_large_image",
      site: SITE.twitterHandle,
      creator: SITE.twitterHandle,
      title: post.title,
      description: post.description,
    },
  };
}

export default async function PostPage({ params }: Props) {
  const { slug } = await params;
  const parsed = postSlugSchema.safeParse(slug);
  if (!parsed.success) notFound();
  const post = getPost(parsed.data);
  if (!post) notFound();
  const next = getNextPost(post.slug);
  const url = absoluteUrl(`/blog/${post.slug}`);

  return (
    <>
      <JsonLd
        graph={[
          {
            "@type": "BlogPosting",
            "@id": `${url}#post`,
            mainEntityOfPage: url,
            url,
            headline: post.title,
            description: post.description,
            datePublished: post.date,
            dateModified: post.date,
            image: absoluteUrl(`/blog/${post.slug}/opengraph-image`),
            keywords: post.tags.join(", "),
            wordCount: post.words,
            timeRequired: `PT${post.minutes}M`,
            inLanguage: "en",
            author: { "@id": PERSON_ID },
            publisher: { "@id": PERSON_ID },
            isPartOf: { "@id": WEBSITE_ID },
          },
          person(),
          breadcrumbs([
            { name: "Home", path: "/" },
            { name: "Blog", path: "/blog" },
            { name: post.title, path: `/blog/${post.slug}` },
          ]),
        ]}
      />
      <div className="page-head">
        <Link className="btn soft" href="/blog">
          <ArrowLeft size={16} /> Blog
        </Link>
        <h1 style={{ marginTop: 24 }}>{post.title}</h1>
      </div>
      <article className="article">
        <div className="byline">
          <span className="date">
            <Calendar size={12} /> <time dateTime={post.date}>{post.dateLabel}</time>
          </span>
          <span>{post.minutes} min</span>
          {post.tags.map((tag) => (
            <Link className="tag" href={`/blog?tag=${encodeURIComponent(tag)}`} key={tag}>
              #{tag}
            </Link>
          ))}
        </div>
        <MDXRemote
          options={{ mdxOptions: { remarkPlugins: [remarkGfm] } }}
          components={MDX_COMPONENTS}
          source={post.content}
        />
      </article>
      <ReadingProgress />
      {next ? (
        <section className="section next-post">
          <SectionLabel title="Next" />
          <PostRow post={next} />
        </section>
      ) : null}
    </>
  );
}
