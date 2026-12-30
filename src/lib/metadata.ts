import type { Metadata } from "next";

import { SITE } from "@/lib/site";

// The site-wide share card from app/opengraph-image.tsx. Pages that set openGraph lose the
// inherited image, so they name it again.
const SHARE_IMAGE = { url: "/opengraph-image", width: 1200, height: 630, alt: SITE.name };

export const RSS_ALTERNATE = {
  "application/rss+xml": [{ url: "/feed.xml", title: `${SITE.name} · Blog` }],
};

// Next merges metadata one top-level key at a time, so a page that sets `alternates` or
// `openGraph` replaces the layout's whole object. This builds the full set for one page:
// its own canonical URL, the RSS link, and matching Open Graph and X previews.
export function pageMetadata({
  title,
  description,
  path,
  image = SHARE_IMAGE,
}: {
  title: string;
  description: string;
  path: string;
  image?: { url: string; width: number; height: number; alt: string };
}): Metadata {
  const fullTitle = `${title} · ${SITE.name}`;
  return {
    title,
    description,
    alternates: { canonical: path, types: RSS_ALTERNATE },
    openGraph: {
      type: "website",
      locale: "en_US",
      siteName: SITE.name,
      title: fullTitle,
      description,
      url: path,
      images: [image],
    },
    twitter: {
      card: "summary_large_image",
      site: SITE.twitterHandle,
      creator: SITE.twitterHandle,
      title: fullTitle,
      description,
      images: [{ url: image.url, alt: image.alt }],
    },
  };
}
