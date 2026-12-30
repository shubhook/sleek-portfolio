function siteUrl() {
  if (process.env.NEXT_PUBLIC_SITE_URL) return process.env.NEXT_PUBLIC_SITE_URL.replace(/\/$/, "");
  if (process.env.VERCEL_PROJECT_PRODUCTION_URL) {
    return `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`;
  }
  return "http://localhost:3000";
}

export const SITE = {
  name: "Shubham Khakha",
  jobTitle: "Software engineer",
  // Used in search results, link previews, the RSS feed and llms.txt. Keep it to facts.
  description:
    "Shubham Khakha is a software engineer building Helm, a Rust code editor for macOS that coding agents write. Other work includes Nook, Huddle, SkillSync and open source contributions. The blog covers Rust, AI agents, developer tools and hiring.",
  keywords: [
    "Shubham Khakha",
    "software engineer",
    "developer portfolio",
    "Rust",
    "TypeScript",
    "Next.js",
    "AI agents",
    "code editor",
    "open source",
  ],
  twitterHandle: "@khakha_x",
  // The repo this site is built from.
  sourceRepo: "https://github.com/shubhook/sleek-portfolio",
  email: "khakhashubham@gmail.com",
  github: "https://github.com/shubhook",
  githubHandle: "shubhook",
  twitter: "https://x.com/khakha_x",
  linkedin: "https://www.linkedin.com/in/shubham-khakha/",
  buyMeACoffee: "https://buymeacoffee.com/khakha_",
  resume: "https://drive.google.com/file/d/1w1IkEKSGNM2adiIW4-t81JbhPeFBevcr/view?usp=sharing",
  url: siteUrl(),
  helmRepo: "https://github.com/shubhook/helm",
  nookRepo: "https://github.com/shubhook/nook",
  nookLive: "https://nook-showcase.vercel.app/",
  huddleRepo: "https://github.com/shubhook/huddle",
  huddleLive: "https://chatonhuddle.vercel.app",
  skillsyncRepo: "https://github.com/shubhook/skillsync.ai",
  skillsyncLive: "https://aiskillsync.vercel.app",
} as const;

// Profiles that belong to the same person, for structured data.
export const SAME_AS = [SITE.github, SITE.twitter, SITE.linkedin];

export function absoluteUrl(path = "/") {
  return `${SITE.url}${path === "/" ? "" : path}`;
}
