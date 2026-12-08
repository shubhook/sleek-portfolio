import { Anvil } from "@/components/anvil";
import { BuildTape } from "@/components/build-tape";
import { RowList } from "@/components/row-list";
import type { Work } from "@/lib/content";

// The Projects list on the home page: one row per project, linking to the live site or the code.
export function ProjectRows({ work }: { work: Work[] }) {
  return (
    <RowList>
      {work.map((job) => (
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
              {job.inDevelopment ? <BuildTape /> : null}
            </div>
            <div className="roleline">{job.role}</div>
          </div>
          <div className="when">{job.when}</div>
        </a>
      ))}
    </RowList>
  );
}
