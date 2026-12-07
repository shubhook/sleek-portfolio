import type { Metadata } from "next";

import { ProjectIndex } from "@/components/project-index";
import { PROJECTS } from "@/lib/content";
import { pageMetadata } from "@/lib/metadata";
import { SITE } from "@/lib/site";

export const metadata: Metadata = pageMetadata({
  title: "Projects",
  description: `Software ${SITE.name} has built and shipped. ${PROJECTS.map((p) => `${p.name}: ${p.dek}`).join(" ")}`,
  path: "/projects",
});

export default function ProjectsPage() {
  return (
    <>
      <div className="page-head">
        <h1>Projects</h1>
      </div>
      <ProjectIndex projects={PROJECTS} />
    </>
  );
}
