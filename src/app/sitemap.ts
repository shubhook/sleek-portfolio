import type { MetadataRoute } from "next";

import { GRID_KINDS } from "@/lib/off-the-grid";
import { getPosts } from "@/lib/posts";
import { absoluteUrl } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const posts = getPosts();
  const latest = posts[0]?.date;

  return [
    { url: absoluteUrl("/"), lastModified: latest, changeFrequency: "weekly", priority: 1 },
    { url: absoluteUrl("/blog"), lastModified: latest, changeFrequency: "weekly", priority: 0.8 },
    { url: absoluteUrl("/projects"), changeFrequency: "monthly", priority: 0.8 },
    ...posts.map((post) => ({
      url: absoluteUrl(`/blog/${post.slug}`),
      lastModified: post.date,
      changeFrequency: "yearly" as const,
      priority: 0.7,
    })),
    ...GRID_KINDS.map((kind) => ({
      url: absoluteUrl(`/off-the-grid/${kind.slug}`),
      changeFrequency: "monthly" as const,
      priority: 0.3,
    })),
  ];
}
