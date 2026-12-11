// schema.org data that tells search engines who Abdul is and what each page is.

import { ME } from "@/content/profile";
import { HELP } from "@/content/home";
import { WHACK } from "@/content/games";
import { SEO, SITE_URL } from "@/lib/site";
import { type Thought, coverOf, publishedAt, titleOf, toPlainText } from "@/lib/thoughts";

const PERSON_ID = `${SITE_URL}/#person`;
/** Abdul's profiles elsewhere, so search engines and AI tie them to one person. */
const SAME_AS = [ME.linkedin, ME.x, ME.instagram, ME.youtube];

/** Home page: the person, the website and the profile page tying them together. */
export function personGraph() {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Person",
        "@id": PERSON_ID,
        name: ME.name,
        alternateName: [ME.handle, ME.xHandle, "abwhb"],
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
      },
    ],
  };
}

/** A single thoughts post. */
export function blogPosting(post: Thought) {
  const url = `${SITE_URL}/thoughts/${post.slug}`;
  return {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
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
    isPartOf: { "@type": "Blog", name: "Thoughts", url: `${SITE_URL}/thoughts` },
    // a post about the game points to it, so search engines tie the two together
    ...(post.markdown.includes(WHACK.path) ? { about: { "@id": `${SITE_URL}${WHACK.path}#game` } } : {}),
  };
}

/** Whack Your AI Agent: a free browser game, playable on its page. */
export function videoGame() {
  const url = `${SITE_URL}${WHACK.path}`;
  return {
    "@context": "https://schema.org",
    "@type": ["VideoGame", "WebApplication"],
    "@id": `${url}#game`,
    name: `${WHACK.title}: ${WHACK.subtitle}`,
    alternateName: WHACK.title,
    description: WHACK.description,
    url,
    mainEntityOfPage: url,
    image: `${SITE_URL}${WHACK.path}/cover.png`,
    screenshot: `${SITE_URL}${WHACK.art.src}`,
    datePublished: WHACK.released,
    inLanguage: "en",
    keywords: WHACK.keywords.join(", "),
    genre: ["Clicker", "Casual", "Comedy"],
    gamePlatform: "Web browser",
    applicationCategory: "GameApplication",
    operatingSystem: "Any (web browser)",
    playMode: "SinglePlayer",
    numberOfPlayers: { "@type": "QuantitativeValue", value: 1 },
    isAccessibleForFree: true,
    offers: { "@type": "Offer", price: 0, priceCurrency: "USD", availability: "https://schema.org/InStock" },
    author: { "@id": PERSON_ID, "@type": "Person", name: ME.name, url: SITE_URL, sameAs: SAME_AS },
    isPartOf: { "@id": `${SITE_URL}/#website` },
    subjectOf: { "@type": "BlogPosting", url: `${SITE_URL}/thoughts/${WHACK.post}` },
  };
}
