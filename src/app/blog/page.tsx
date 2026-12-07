import type { Metadata } from "next";
import { Suspense } from "react";

import { BlogIndex, BlogList } from "@/components/blog-index";
import { pageMetadata } from "@/lib/metadata";
import { getPosts, getTags } from "@/lib/posts";
import { SITE } from "@/lib/site";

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
