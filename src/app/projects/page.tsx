import type { Metadata } from "next";

import { ProjectIndex } from "@/components/project-index";
import { PROJECTS } from "@/lib/content";
import { JsonLd, PERSON_ID, person } from "@/lib/json-ld";
import { pageMetadata } from "@/lib/metadata";
import { absoluteUrl, SITE } from "@/lib/site";
import { TECH_NAME } from "@/lib/tech";

export const metadata: Metadata = pageMetadata({
  title: "Projects",
  description: `Software ${SITE.name} has built and shipped. ${PROJECTS.map((p) => `${p.name}: ${p.dek}`).join(" ")}`,
  path: "/projects",
  image: {
    url: "/nook-og.png",
    width: 1200,
    height: 630,
    alt: "Nook, a collection of React components installable with shadcn",
  },
});

export default function ProjectsPage() {
  return (
    <>
      <JsonLd
        graph={[
          {
            "@type": "CollectionPage",
            "@id": absoluteUrl("/projects#page"),
            url: absoluteUrl("/projects"),
            name: `Projects · ${SITE.name}`,
            author: { "@id": PERSON_ID },
            mainEntity: {
              "@type": "ItemList",
              itemListElement: PROJECTS.map((project, index) => ({
                "@type": "ListItem",
                position: index + 1,
                item: {
                  "@type": "SoftwareSourceCode",
                  name: project.name,
                  description: `${project.dek} ${project.about}`,
                  codeRepository: project.codeUrl,
                  url: project.liveUrl ?? project.codeUrl,
                  programmingLanguage: project.stack.map((key) => TECH_NAME[key]),
                  author: { "@id": PERSON_ID },
                },
              })),
            },
          },
          person(),
        ]}
      />
      <div className="page-head">
        <h1>Projects</h1>
      </div>
      <ProjectIndex projects={PROJECTS} />
    </>
  );
}
