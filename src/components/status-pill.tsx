import type { ProjectStatus } from "@/lib/content";

const LABEL: Record<ProjectStatus, string> = {
  live: "Live",
  building: "Building",
  archived: "Archived",
};

export function StatusPill({ status }: { status: ProjectStatus }) {
  return (
    <span className={`status status-${status}`}>
      <span className="status-dot" aria-hidden />
      {LABEL[status]}
    </span>
  );
}
