import type { StaticImageData } from "next/image";

import huddlePreview from "@/assets/projects/huddle.png";
import nookPreview from "@/assets/projects/nook.png";
import skillsyncPreview from "@/assets/projects/skillsync.png";
import { SITE } from "@/lib/site";
import type { TechKey } from "@/lib/tech";

export type ProjectStatus = "live" | "building" | "archived";

export type Project = {
  slug: string;
  name: string;
  status: ProjectStatus;
  dek: string;
  about: string;
  highlights: string[];
  stack: TechKey[];
  inDevelopment?: boolean;
  codeUrl: string;
  liveUrl?: string;
  previewImage: StaticImageData;
};

export type Work = {
  org: string;
  role: string;
  when: string;
  inDevelopment?: boolean;
  codeUrl: string;
  liveUrl?: string;
};

export const WORK: Work[] = [
  {
    org: "Helm",
    role: "Rust code editor for macOS",
    when: "2026",
    inDevelopment: true,
    codeUrl: SITE.helmRepo,
  },
  {
    org: "Nook",
    role: "React component library",
    when: "2026",
    codeUrl: SITE.nookRepo,
    liveUrl: SITE.nookLive,
  },
  {
    org: "Huddle",
    role: "Temporary group chat",
    when: "2026",
    codeUrl: SITE.huddleRepo,
    liveUrl: SITE.huddleLive,
  },
  {
    org: "SkillSync",
    role: "Project ideas matched to a stack",
    when: "2025 to 2026",
    codeUrl: SITE.skillsyncRepo,
    liveUrl: SITE.skillsyncLive,
  },
];

export const PROJECTS: Project[] = [
  {
    slug: "nook",
    name: "Nook",
    status: "live",
    dek: "React components you can try live and install with shadcn.",
    about:
      "A collection of React components for portfolios, chat, and web tools. Try them in the showcase, then use shadcn to add the source to your own project.",
    highlights: [
      "Interactive demos with light and dark themes",
      "Install individual components with the shadcn CLI",
      "Component guides with examples and setup requirements",
    ],
    stack: ["react", "typescript", "tailwind", "vite", "bun"],
    codeUrl: SITE.nookRepo,
    liveUrl: SITE.nookLive,
    previewImage: nookPreview,
  },
  {
    slug: "huddle",
    name: "Huddle",
    status: "live",
    dek: "Group chat that deletes itself. Built to learn WebSockets.",
    about:
      "Start a workspace, share a link, and chat live. When the owner ends it or it expires, the workspace and every message in it are deleted for good.",
    highlights: [
      "Workspaces end after 1 hour, 24 hours, 7 days, or when the owner ends them",
      "Guests join by link with only a name; accounts use email or GitHub",
      "Live chat over WebSocket with acks, heartbeats, and reconnect with backoff",
      "Redis pub/sub keeps several API processes in sync",
      "Sessions are revoked on the server, not just forgotten by the browser",
    ],
    stack: ["typescript", "bun", "express", "websocket", "postgres", "react", "prisma", "redis"],
    codeUrl: SITE.huddleRepo,
    liveUrl: SITE.huddleLive,
    previewImage: huddlePreview,
  },
  {
    slug: "skillsync",
    name: "SkillSync",
    status: "live",
    dek: "Project ideas matched to a stack, not another CRUD app.",
    about: "Pick your stack and get project ideas that actually use it.",
    highlights: [
      "Stack picker with 48 technologies",
      "Ideas tuned to your level, time, and goal",
      "More like this, easier, or harder on any idea",
      "Bookmarks with Markdown export",
      "Shareable links that reproduce the same results",
    ],
    stack: ["typescript", "react", "vite", "tailwind", "express", "gemini"],
    codeUrl: SITE.skillsyncRepo,
    liveUrl: SITE.skillsyncLive,
    previewImage: skillsyncPreview,
  },
];
