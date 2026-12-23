import type { Metadata } from "next";
import { ME } from "@/content/profile";
import { caseIntro, caseTitle, caseMarkdownPath, casePath, feedPath, studies, type Study } from "@/content/studies";
import { SEO, SITE_URL, X_CARD } from "@/lib/site";

export const caseParams = () => studies.map(({ slug }) => ({ slug }));
export const caseFeed = { "application/rss+xml": feedPath };
export const caseCard = (s?: Study) => casePath(s) + "/cover.png";

/** Keep the share image, canonical page, feed and plain-text alternate together. */
export function studyMeta(s?: Study): Metadata {
  const title = s?.title ?? caseTitle;
  const description = s?.description ?? caseIntro;
  const url = casePath(s);
  const image = { url: caseCard(s), width: 1200, height: 630, alt: s ? s.headline + " " + s.alt : caseTitle };
  return {
    title: { absolute: title.length <= 40 ? title + " · " + SEO.siteName : title },
    description,
    alternates: { canonical: url, types: { ...caseFeed, "text/markdown": caseMarkdownPath(s) } },
    openGraph: { type: s ? "article" : "website", title, url, siteName: SEO.siteName, description, images: [image] },
    twitter: { ...X_CARD, card: "summary_large_image", title, description, images: [image] },
  };
}

/** Index and Article schema for the same content rendered in the notebook. */
export function studyGraph(s?: Study) {
  const url = SITE_URL + casePath(s);
  const parent = SITE_URL + casePath();
  const crumbs = [[SEO.siteName, SITE_URL + "/"], ["Case studies", parent]];
  if (s) crumbs.push([s.topic, url]);
  const author = { "@type": "Person", "@id": SITE_URL + "/#person", name: ME.name, alternateName: ME.githubName, url: SITE_URL, sameAs: [ME.github, ME.linkedin] };
  const page = {
    "@type": s ? "WebPage" : "CollectionPage", "@id": url + "#page", url, name: s?.title ?? caseTitle,
    description: s?.description ?? caseIntro, inLanguage: "en", author,
    isPartOf: { "@id": s ? parent + "#page" : SITE_URL + "/#website" },
    breadcrumb: { "@type": "BreadcrumbList", itemListElement: crumbs.map(([name, item], i) =>
      ({ "@type": "ListItem", position: i + 1, name, item })) },
    mainEntity: s ? {
      "@type": "Article", "@id": url + "#study", url, headline: s.headline, name: s.title, author,
      description: s.description, articleSection: s.topic, genre: "Case study", inLanguage: "en",
      image: [SITE_URL + caseCard(s), url + "/card.png"], mainEntityOfPage: { "@id": url + "#page" },
    } : {
      "@type": "ItemList", numberOfItems: studies.length,
      itemListElement: studies.map((study, i) => ({
        "@type": "ListItem", position: i + 1, name: study.title, url: SITE_URL + casePath(study),
      })),
    },
  };
  return { "@context": "https://schema.org", ...page };
}

/** Every branch is readable in the text representation too. */
export function studyText(s?: Study) {
  const parent = SITE_URL + casePath();
  if (!s) return `# ${caseTitle}

${caseIntro}

${studies.map((entry) => `- [${entry.title}](${SITE_URL}${casePath(entry)}) · ${entry.description} [Markdown](${SITE_URL}${caseMarkdownPath(entry)})`).join("\n")}

[Follow the series](${SITE_URL}${feedPath})
`;
  return `# ${s.headline}

${s.topic} · By ${ME.name} · [Original](${SITE_URL}${casePath(s)}) · [All case studies](${parent})

${s.intro}

## ${s.question}

${s.paragraphs.join("\n\n")}

## Example · ${s.exercise}

${s.branches.map(([option, answer]) => `- **${option}** — ${answer}`).join("\n")}

## ${s.lesson}

${s.result}

${s.prompt}
${s.link ? `\n[${s.link[0]}](${s.link[1]})\n` : ""}
`;
}
