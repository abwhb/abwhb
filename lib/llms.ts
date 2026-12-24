import { VALLEY, places } from "@/content/valley";
import { studyText } from "@/lib/studies";
import { casePath, studies } from "@/content/studies";
// Plain-text versions of the site for AI assistants and crawlers: /llms.txt, /llms-full.txt
// and a Markdown copy of each thought. Format: https://llmstxt.org

import { ME } from "@/content/profile";
import { HELP, STEPS, TIMELINE, WINS } from "@/content/home";
import { projectNotes, sections, workPath, type ProjectNote } from "@/content/work";
import { WORK_DESCRIPTION, WORK_TITLE } from "@/lib/work";
import { PROJECTS } from "@/content/projects";
import { CHIP, WHACK } from "@/content/games";
import { SEO, SITE_URL } from "@/lib/site";
import { getThoughts, longDate, titleOf, type Thought } from "@/lib/thoughts";

const absolute = (md: string) => md.replace(/\]\(\//g, `](${SITE_URL}/`).replace(/==(?=\S)(.+?)==/g, "**$1**");
const postUrl = (t: Thought) => `${SITE_URL}/thoughts/${t.slug}`;
/** Where the Markdown copy of a thought lives. */
export const markdownUrl = (t: Thought) => `/thoughts/${t.slug}/post.md`;

const SUMMARY = `${ME.githubName}, also known as ${ME.name} (${ME.xHandle} on X, ${ME.handle} on Instagram, abwhb elsewhere) is a software engineer, marketer and the co-founder & CTO of Big O Soft, based in Istanbul. He turns messy problems into production software, internal tools and skills for AI agents. This is his personal site, "${SEO.siteName}", and his daily log of thoughts.`;

const LINKS = [
  `- Website: ${SITE_URL}`,
  `- Email: ${ME.email}`,
  `- GitHub: ${ME.github}`,
  `- LinkedIn: ${ME.linkedin}`,
  `- X: ${ME.x} (${ME.xHandle})`,
  `- Instagram: ${ME.instagram}`,
  `- YouTube: ${ME.youtube}`,
  `- Company: Big O Soft, ${ME.site}`,
].join("\n");

/** One thought as a Markdown document, with its source and date. */
export function thoughtMarkdown(t: Thought) {
  return `# ${titleOf(t)}

By ${ME.name} (${ME.handle}) · ${longDate(t.date)}${t.tags.length ? ` · ${t.tags.map((g) => `#${g}`).join(" ")}` : ""}
Source: ${postUrl(t)}

${absolute(t.markdown)}
`;
}

export function valleyMarkdown() {
  return [
    "# " + VALLEY.title, VALLEY.intro, "Fly at " + SITE_URL + VALLEY.path,
    "## How to fly", ...VALLEY.howTo, "## Stops",
    places.map(p => "- [" + p.name + "](" + SITE_URL + VALLEY.path + "#" + p.id + ") · " + p.topic).join("\n"),
  ].join("\n\n");
}

export function chipMarkdown() {
  return `# ${CHIP.title}

${CHIP.intro}

Play it at ${SITE_URL}${CHIP.path}

## How to play

${CHIP.howTo.map((s, i) => `${i + 1}. ${s}`).join("\n")}

${CHIP.credits}
`;
}

const gameUrl = `${SITE_URL}${WHACK.path}`;
/** Where the Markdown copy of the game's page lives. */
export const gameMarkdownUrl = `${WHACK.path}.md`;

/** /play/whack-your-ai-agent.md: the game's page as Markdown. */
export function gameMarkdown() {
  return `# ${WHACK.title}: ${WHACK.subtitle}

A free browser game by ${ME.name} (${ME.handle}) · released ${WHACK.released}
Play it: ${gameUrl}

${WHACK.description}

${WHACK.intro}

## How to play

${WHACK.howTo.map((s, i) => `${i + 1}. ${s}`).join("\n")}

## The tools

Bigger tools pay more per whack but take longer to swing.

${WHACK.tools.map((t, i) => `${i + 1}. **${t.name}**: ${t.unlock}`).join("\n")}

## Made with

${WHACK.credits}

More about it: ${SITE_URL}/thoughts/${WHACK.post}

Runs in any modern browser on desktop or phone. No sign-up, no download.
`;
}

/** /llms.txt: who Abdul is and an index of everything worth reading. */
export function llmsIndex() {
  const posts = getThoughts();
  return `# ${SEO.siteName}

> ${SUMMARY}

${ME.positioning.join(" ")} ${ME.since.map((s) => s[0].toUpperCase() + s.slice(1)).join(". ")}.

${LINKS}

## About

- [Home](${SITE_URL}/): who ${ME.name} is, what he helps with, how he works and what he has built
- [Full profile and every thought in one file](${SITE_URL}/llms-full.txt)

${studyText().replace(/^# /, "## ")}

## Things he made

- [Project index](${SITE_URL}/work.md) · ${PROJECTS.length} websites, apps, games and other projects with links to individual notes.
- [${VALLEY.title}](${SITE_URL}${VALLEY.path}.md) · ${VALLEY.description} Fly at ${SITE_URL}${VALLEY.path}
- [${CHIP.title}](${SITE_URL}${CHIP.path}.md) · ${CHIP.description} Play at ${SITE_URL}${CHIP.path}
- [${WHACK.title}: ${WHACK.subtitle}](${SITE_URL}${gameMarkdownUrl}): a free browser game. ${WHACK.intro} Play it at ${gameUrl}

## Thoughts

Short daily notes on building software, AI, marketing and whatever he is curious about. Newest first.

${posts.map((t) => `- [${titleOf(t)}](${SITE_URL}${markdownUrl(t)}): ${t.date}. ${t.description}`).join("\n")}

## Optional

- [Search the thoughts](${SITE_URL}/.well-known/search?q=mcp): replace "mcp" with your words; results in Markdown
- [MCP server](${SITE_URL}/mcp): tools say_hi, list_thoughts, read_thought, search_thoughts ([server card](${SITE_URL}/mcp/server-card))
- [RSS feed](${SITE_URL}/thoughts/feed.xml)
- [Sitemap](${SITE_URL}/sitemap.xml)
`;
}

/** Who Abdul is, what he helps with, how he works, his experience and wins: shared by the Markdown versions of the site. */
function profileMarkdown() {
  return `# ${SEO.siteName}

> ${SUMMARY}

${LINKS}

## What he helps with

${HELP.map((h) => `- **${h.title}**: ${h.text}`).join("\n")}

## How he works

${STEPS.map((s) => `${s.n}. **${s.t}**: ${s.s}`).join("\n")}

## Experience

${TIMELINE.map((t) => `- ${t.when}: ${t.role}, ${t.where}. ${t.what}`).join("\n")}

## Wins

${WINS.map((w) => `- ${w.big} ${w.small}`).join("\n")}

## Case studies

[How the systems work](${SITE_URL}/case-studies) · ${studies.map(s => `[${s.topic}](${SITE_URL}${casePath(s)})`).join(" · ")}

## Personal and team projects

[Browse the project index](${SITE_URL}/work)

${PROJECTS.map(({ title, note, href }) => {
  const link = href ? `[${title}](${new URL(href, SITE_URL).href})` : title;
  return `- ${link} · ${note}`;
}).join("\n")}`;
}

const thoughtList = (posts: Thought[]) =>
  posts.map((t) => `- [${titleOf(t)}](${postUrl(t)}) (${t.date}): ${t.description}`).join("\n");

/** /index.md: the home page as Markdown, for agents that ask for it (Accept: text/markdown). */
export function homeMarkdown() {
  return `${profileMarkdown()}

## Latest thoughts

${thoughtList(getThoughts().slice(0, 5))}

All thoughts: ${SITE_URL}/thoughts · everything in one file: ${SITE_URL}/llms-full.txt
`;
}

/** /thoughts.md: the daily log as Markdown. */
export function thoughtsMarkdown() {
  return `# Thoughts: the daily log

Short daily notes from ${ME.name} on what he's building, learning and noticing in code, marketing and AI. Newest first. Add /post.md to any post's address for its Markdown.

${thoughtList(getThoughts())}
`;
}

/** /llms-full.txt: the profile, project notes and daily log. */
export function llmsFull() {
  return `${profileMarkdown()}

## Software case studies

${studies.map(studyText).join("\n---\n\n")}

## Project notes

${projectNotes.map(projectMarkdown).join("\n---\n\n")}

## Thoughts

${getThoughts().map((t) => thoughtMarkdown(t).replace(/^# /, "### ")).join("\n---\n\n")}`;
}

/** /work.md keeps the same categories and destinations as the visible directory. */
export function workMarkdown() {
  return `# ${WORK_TITLE} · ${ME.name}

${WORK_DESCRIPTION}

Source: ${SITE_URL}/work

[Case studies](${SITE_URL}/case-studies.md)

${sections.map(({ category, entries }) => `## ${category}

${entries.map((p) => {
  const project = `[${p.title}](${SITE_URL}${workPath(p)})`;
  const visit = p.href ? ` [Visit ${p.title}](${new URL(p.href, SITE_URL).href})` : "";
  return `- ${project} · ${p.note}${visit}`;
}).join("\n")}`).join("\n\n")}
`;
}

/** The same project and screenshots as the corresponding HTML note. */
export function projectMarkdown(entry: ProjectNote) {
  return `# ${entry.title} · ${entry.subject}

By ${ME.name} · [Project note](${SITE_URL}${entry.path}) · [All projects](${SITE_URL}/work)

## ${entry.question}

${entry.intro}

![${entry.cover}](${SITE_URL}/work/${entry.id}.webp)

## ${entry.heading}

${entry.paragraph}
${entry.second ? `\n![${entry.second}](${SITE_URL}/work/${entry.id}-detail.webp)\n` : ""}
## ${entry.example.title}

${entry.example.copy.join("\n\n")}

[Visit ${entry.title}](${entry.href})
`;
}
