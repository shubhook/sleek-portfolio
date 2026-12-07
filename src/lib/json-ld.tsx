import { absoluteUrl, SAME_AS, SITE } from "@/lib/site";

// Structured data (schema.org JSON-LD) for search engines and AI crawlers. Each page renders the
// pieces that describe it; ids let them point at each other instead of repeating the person.

export const PERSON_ID = absoluteUrl("/#person");
export const WEBSITE_ID = absoluteUrl("/#website");

export function person() {
  return {
    "@type": "Person",
    "@id": PERSON_ID,
    name: SITE.name,
    url: absoluteUrl("/"),
    image: absoluteUrl("/avatar.jpg"),
    jobTitle: SITE.jobTitle,
    description: SITE.description,
    sameAs: SAME_AS,
    knowsAbout: ["Rust", "TypeScript", "React", "Next.js", "WebSockets", "AI agents", "Developer tools"],
  };
}

export function website() {
  return {
    "@type": "WebSite",
    "@id": WEBSITE_ID,
    url: absoluteUrl("/"),
    name: SITE.name,
    description: SITE.description,
    inLanguage: "en",
    author: { "@id": PERSON_ID },
    publisher: { "@id": PERSON_ID },
  };
}

export function breadcrumbs(items: { name: string; path: string }[]) {
  return {
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: absoluteUrl(item.path),
    })),
  };
}

// Renders one or more schema.org nodes as a single @graph. "<" is escaped so content can never
// close the script tag early.
export function JsonLd({ graph }: { graph: object[] }) {
  const json = JSON.stringify({ "@context": "https://schema.org", "@graph": graph });
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: json.replace(/</g, "\\u003c") }}
    />
  );
}
