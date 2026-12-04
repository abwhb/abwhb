import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/site";
import { getThoughts } from "@/lib/thoughts";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const posts = getThoughts();
  return [
    { url: `${SITE_URL}/`, lastModified: new Date(), changeFrequency: "monthly", priority: 1, images: [`${SITE_URL}/me.jpg`] },
    { url: `${SITE_URL}/thoughts`, lastModified: posts[0] ? new Date(posts[0].date) : new Date(), changeFrequency: "daily", priority: 0.8 },
    ...posts.map((t) => ({ url: `${SITE_URL}/thoughts/${t.slug}`, lastModified: new Date(t.date), changeFrequency: "yearly" as const, priority: 0.6 })),
  ];
}
