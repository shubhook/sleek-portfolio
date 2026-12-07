import { PROJECTS, WORK } from "@/lib/content";
import { GRID_KINDS, OFF_THE_GRID } from "@/lib/off-the-grid";
import { getPost, getPosts } from "@/lib/posts";
import { absoluteUrl, SITE } from "@/lib/site";
import { TECH_NAME } from "@/lib/tech";

// llms.txt (https://llmstxt.org): a Markdown summary of the site for AI assistants and AI search.
// Both files are built from the same content as the pages, so they never go stale.

function header() {
  return `# ${SITE.name}

> ${SITE.description}

This is ${SITE.name}'s personal site: a home page, a blog and a projects page.

- GitHub: ${SITE.github}
- X: ${SITE.twitter}
- LinkedIn: ${SITE.linkedin}
- Email: ${SITE.email}
- Resume: ${SITE.resume}
- RSS: ${absoluteUrl("/feed.xml")}
- Site source code: ${SITE.sourceRepo}, a minimal Next.js developer portfolio template (MIT)
`;
}

function projects() {
  return PROJECTS.map(
    (p) =>
      `- [${p.name}](${p.liveUrl ?? p.codeUrl}): ${p.dek} Stack: ${p.stack.map((k) => TECH_NAME[k]).join(", ")}. Code: ${p.codeUrl}`,
  ).join("\n");
}

function inDevelopment() {
  return WORK.filter((w) => w.inDevelopment)
    .map((w) => `- [${w.org}](${w.codeUrl}): ${w.role}. In development.`)
    .join("\n");
}

export function llmsTxt() {
  const posts = getPosts();
  return `${header()}
## Pages

- [Home](${absoluteUrl("/")}): Introduction, work, projects, recent writing, open source pull requests and the GitHub contribution graph
- [Projects](${absoluteUrl("/projects")}): Everything shipped, with write-ups and tech stacks
- [Blog](${absoluteUrl("/blog")}): All posts, filterable by tag

## Projects

${inDevelopment()}
${projects()}

## Blog posts

${posts.map((p) => `- [${p.title}](${absoluteUrl(`/blog/${p.slug}`)}): ${p.description} (${p.date})`).join("\n")}

## Optional

- [Full text of every post](${absoluteUrl("/llms-full.txt")})
${GRID_KINDS.map((k) => `- [${k.title}](${absoluteUrl(`/off-the-grid/${k.slug}`)}): ${OFF_THE_GRID[k.key].length} entries`).join("\n")}
`;
}

export function llmsFullTxt() {
  const posts = getPosts();
  const bodies = posts.map((meta) => {
    const post = getPost(meta.slug);
    return `---

# ${meta.title}

URL: ${absoluteUrl(`/blog/${meta.slug}`)}
Published: ${meta.date}
Tags: ${meta.tags.join(", ")}

> ${meta.description}

${post?.content.trim() ?? ""}
`;
  });

  return `${header()}
## Projects

${PROJECTS.map(
  (p) => `### ${p.name}

${p.dek} ${p.about}

${p.highlights.map((h) => `- ${h}`).join("\n")}

Stack: ${p.stack.map((k) => TECH_NAME[k]).join(", ")}
Code: ${p.codeUrl}${p.liveUrl ? `\nLive: ${p.liveUrl}` : ""}
`,
).join("\n")}
${inDevelopment()}

## Off the grid

${GRID_KINDS.map(
  (k) => `### ${k.title}

${OFF_THE_GRID[k.key].map((i) => `- ${i.title}${i.note ? ` (${i.note})` : ""}${i.now ? `, ${k.now.toLowerCase()}` : ""}`).join("\n")}
`,
).join("\n")}
## Blog posts

${bodies.join("\n")}`;
}
