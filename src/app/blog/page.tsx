import type { Metadata } from "next";
import { Suspense } from "react";

import { BlogIndex, BlogList } from "@/components/blog-index";
import { JsonLd, PERSON_ID, person, WEBSITE_ID } from "@/lib/json-ld";
import { pageMetadata } from "@/lib/metadata";
import { getPosts, getTags } from "@/lib/posts";
import { absoluteUrl, SITE } from "@/lib/site";

export const metadata: Metadata = pageMetadata({
  title: "Blog",
  description: `Writing by ${SITE.name} on building software: a Rust code editor written by AI agents, the future of LeetCode interviews, Linux versus Windows for developers, and more.`,
  path: "/blog",
});

export default function BlogPage() {
  const posts = getPosts();
  const tags = getTags(posts);
  return (
    <>
      <JsonLd
        graph={[
          {
            "@type": "Blog",
            "@id": absoluteUrl("/blog#blog"),
            url: absoluteUrl("/blog"),
            name: `${SITE.name} · Blog`,
            description: "Notes from building things.",
            inLanguage: "en",
            author: { "@id": PERSON_ID },
            isPartOf: { "@id": WEBSITE_ID },
            blogPost: posts.map((post) => ({
              "@type": "BlogPosting",
              "@id": absoluteUrl(`/blog/${post.slug}#post`),
              url: absoluteUrl(`/blog/${post.slug}`),
              headline: post.title,
              description: post.description,
              datePublished: post.date,
              keywords: post.tags.join(", "),
              author: { "@id": PERSON_ID },
            })),
          },
          person(),
        ]}
      />
      <div className="page-head">
        <h1>Blog</h1>
        <p className="subtle">Notes from building things.</p>
      </div>
      <Suspense fallback={<BlogList posts={posts} tags={tags} active={null} />}>
        <BlogIndex posts={posts} tags={tags} />
      </Suspense>
    </>
  );
}
