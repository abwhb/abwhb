// schema.org data that tells search engines who Abdul is and what each page is.

import { ME } from "@/content/profile";
import { HELP } from "@/content/home";
import { workIndex, workImages, workPath, type ProjectNote } from "@/content/work";
import { WORK_DESCRIPTION, WORK_TITLE } from "@/lib/work";
import { CHIP, WHACK } from "@/content/games";
import { SEO, SITE_URL } from "@/lib/site";
import { type Thought, coverOf, publishedAt, titleOf, toPlainText } from "@/lib/thoughts";

const PERSON_ID = `${SITE_URL}/#person`;
/** Abdul's profiles elsewhere, so search engines and AI tie them to one person. */
const SAME_AS = [ME.linkedin, ME.x, ME.instagram, ME.youtube, ME.github];

/** Home page: the person, the website and the profile page tying them together. */
export function personGraph() {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Person",
        "@id": PERSON_ID,
        name: ME.name,
        alternateName: [ME.githubName, ME.handle, ME.xHandle, "abwhb"],
        url: SITE_URL,
        image: `${SITE_URL}/me.jpg`,
        jobTitle: "Co-founder & CTO",
        description: SEO.description,
        worksFor: { "@type": "Organization", name: "Big O Soft", alternateName: "Bigosoft", url: ME.site },
        address: { "@type": "PostalAddress", addressLocality: "Istanbul", addressCountry: "TR" },
        email: `mailto:${ME.email}`,
        sameAs: SAME_AS,
        knowsAbout: [...HELP.map((h) => h.title), "Software engineering", "Marketing", "Next.js", "React", "AI agents"],
      },
      { "@type": "WebSite", "@id": `${SITE_URL}/#website`, url: SITE_URL, name: SEO.siteName, inLanguage: "en", publisher: { "@id": PERSON_ID } },
      {
        "@type": "ProfilePage", "@id": `${SITE_URL}/#profile`, url: SITE_URL, name: SEO.title,
        isPartOf: { "@id": `${SITE_URL}/#website` }, mainEntity: { "@id": PERSON_ID },
        primaryImageOfPage: `${SITE_URL}/opengraph-image.jpg`,
        hasPart: { "@id": `${SITE_URL}/work#collection` },
      },
    ],
  };
}

/** Describe the log and link its entries to the same entities on the article pages. */
export function blogGraph(posts: Thought[], description: string) {
  return {
    "@context": "https://schema.org",
    "@type": "Blog",
    "@id": `${SITE_URL}/thoughts#blog`,
    url: `${SITE_URL}/thoughts`,
    name: "Thoughts",
    description,
    author,
    inLanguage: "en",
    isPartOf: { "@id": `${SITE_URL}/#website` },
    blogPost: posts.map((post) => ({
      "@type": "BlogPosting",
      "@id": `${SITE_URL}/thoughts/${post.slug}#post`,
      headline: titleOf(post),
      url: `${SITE_URL}/thoughts/${post.slug}`,
      datePublished: publishedAt(post).toISOString(),
      image: `${SITE_URL}${coverOf(post).url}`,
      author: { "@id": PERSON_ID },
    })),
  };
}

/** A single thoughts post. */
export function blogPosting(post: Thought) {
  const url = `${SITE_URL}/thoughts/${post.slug}`;
  return {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    "@id": `${url}#post`,
    headline: titleOf(post),
    datePublished: publishedAt(post).toISOString(),
    description: post.description,
    url,
    mainEntityOfPage: url,
    image: `${SITE_URL}${coverOf(post).url}`,
    inLanguage: "en",
    keywords: post.tags.join(", "),
    wordCount: post.words,
    articleBody: toPlainText(post.markdown),
    author: { "@id": PERSON_ID, "@type": "Person", name: ME.name, url: SITE_URL, sameAs: SAME_AS },
    isPartOf: { "@type": "Blog", "@id": `${SITE_URL}/thoughts#blog`, name: "Thoughts", url: `${SITE_URL}/thoughts` },
    // a post about the game points to it, so search engines tie the two together
    ...(post.markdown.includes(WHACK.path) ? { about: { "@id": `${SITE_URL}${WHACK.path}#game` } } : {}),
  };
}

/** Browser games share the same application and author data. */
export function videoGame(game: typeof WHACK | typeof CHIP = WHACK) {
  const url = `${SITE_URL}${game.path}`;
  return {
    "@context": "https://schema.org",
    "@type": ["VideoGame", "WebApplication"],
    "@id": `${url}#game`,
    name: `${game.title}: ${game.subtitle}`,
    alternateName: game.title,
    description: game.description,
    url,
    mainEntityOfPage: url,
    image: "post" in game ? `${SITE_URL}${game.path}/cover.png` : SITE_URL + game.art.src,
    screenshot: `${SITE_URL}${game.art.src}`,
    datePublished: game.released,
    inLanguage: "en",
    keywords: game.keywords.join(", "),
    genre: "post" in game ? ["Clicker", "Casual", "Comedy"] : ["Arcade", "Flight"],
    gamePlatform: "Web browser",
    applicationCategory: "GameApplication",
    operatingSystem: "Any (web browser)",
    playMode: "SinglePlayer",
    numberOfPlayers: { "@type": "QuantitativeValue", value: 1 },
    isAccessibleForFree: true,
    offers: { "@type": "Offer", price: 0, priceCurrency: "USD", availability: "https://schema.org/InStock" },
    author: { "@id": PERSON_ID, "@type": "Person", name: ME.name, url: SITE_URL, sameAs: SAME_AS },
    isPartOf: { "@id": `${SITE_URL}/#website` },
    ...("post" in game ? { subjectOf: { "@type": "BlogPosting", url: `${SITE_URL}/thoughts/${game.post}` } } : {}),
  };
}

function breadcrumbs(entry?: ProjectNote) {
  const links = [{ name: SEO.siteName, path: "/" }, { name: "Projects", path: "/work" }];
  if (entry) links.push({ name: entry.title, path: entry.path });
  return {
    "@type": "BreadcrumbList",
    itemListElement: links.map(({ name, path }, index) => ({
      "@type": "ListItem", position: index + 1, name, item: SITE_URL + path,
    })),
  };
}

const author = { "@id": PERSON_ID, "@type": "Person", name: ME.name, url: SITE_URL, sameAs: SAME_AS };

/** All visible entries in reading order. A listing represents the project, not an endorsement or offer. */
export function workGraph() {
  const url = SITE_URL + "/work";
  return {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    "@id": url + "#collection",
    url,
    name: WORK_TITLE,
    description: WORK_DESCRIPTION,
    isPartOf: { "@id": SITE_URL + "/#website" },
    author,
    breadcrumb: breadcrumbs(),
    mainEntity: {
      "@type": "ItemList",
      numberOfItems: workIndex.length,
      itemListElement: workIndex.map((project, i) => ({
        "@type": "ListItem",
        position: i + 1,
        name: project.title,
        description: project.note,
        url: SITE_URL + workPath(project),
      })),
    },
  };
}

/** Attribute the portfolio note to Abdul while keeping the team's product separate. */
export function projectGraph(entry: ProjectNote) {
  return {
    "@context": "https://schema.org",
    "@type": "WebPage",
    url: SITE_URL + entry.path,
    name: `${entry.title} · ${entry.subject}`,
    description: entry.description,
    inLanguage: "en",
    author,
    breadcrumb: breadcrumbs(entry),
    isPartOf: { "@id": SITE_URL + "/work#collection" },
    about: { "@type": "Thing", name: entry.title, url: entry.href },
    image: workImages(entry).map((path) => SITE_URL + path),
  };
}
