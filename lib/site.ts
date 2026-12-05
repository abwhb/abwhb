import { ME } from "@/content/profile";

/**
 * The site's public address, used for canonical links, the sitemap and absolute share-image URLs.
 * Comes from NEXT_PUBLIC_SITE_URL if set; otherwise, on Vercel, the project's primary domain
 * (https://www.abwhb.com). It must be the address that loads without a redirect.
 */
export const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL ||
  (process.env.VERCEL_PROJECT_PRODUCTION_URL ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}` : "http://localhost:3000")
).replace(/\/$/, "");

/** Google Tag Manager container. Set to "" to turn tracking off. */
export const GTM_ID = "GTM-MPZ87NRL";

export const SEO = {
  siteName: "Abdul's notebook",
  // ~60 characters: what shows as the blue link in Google and the browser tab.
  title: `${ME.name} (${ME.handle}) · Engineer, Marketer & CTO of Big O Soft`,
  // ~155 characters: the grey snippet under the link in Google.
  description:
    "Software engineer, marketer and co-founder & CTO of Big O Soft in Istanbul. I turn messy problems into production software, internal tools and AI agent skills.",
  // Shorter copy for link previews (WhatsApp, LinkedIn, X, Slack).
  shareTitle: `Hi, I'm ${ME.name}. Engineer. Marketer. Curious about everything.`,
  shareDescription:
    "Co-founder & CTO of Big O Soft. I build production software, internal tools and skills for AI agents. This is my notebook.",
  keywords: [
    "Abdul", "abwhb", "ab_whb", "Big O Soft", "Bigosoft", "CTO", "software engineer", "full-stack developer",
    "Next.js", "React", "ecommerce development", "CRM", "ERP", "AI agents", "AI agent skills", "marketing", "Istanbul",
  ],
};

/** Credits Abdul on X link cards (twitter:site and twitter:creator). Spread into every `twitter` metadata. */
export const X_CARD = { site: ME.xHandle, creator: ME.xHandle };

/** The notebook cover (app/opengraph-image.jpg), for pages that set their own share text. */
export const SHARE_IMAGE = {
  url: "/opengraph-image.jpg",
  width: 1200,
  height: 630,
  alt: "Abdul's notebook: Hi, I'm Abdul. Engineer. Marketer. Curious about everything.",
};
