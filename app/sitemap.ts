import { VALLEY } from "@/content/valley";
import { studies, casePath } from "@/content/studies";
import { caseCard } from "@/lib/studies";
import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/site";
import { getThoughts } from "@/lib/thoughts";
import { CHIP, WHACK } from "@/content/games";
import { projectNotes, workImages, workIndex } from "@/content/work";

export const dynamic = "force-static";

const images = (paths: string[]) => paths.map((path) => SITE_URL + path);

export default function sitemap(): MetadataRoute.Sitemap {
  const posts = getThoughts();
  return [
    { url: `${SITE_URL}/`, images: images(["/me.jpg"]) },
    { url: SITE_URL + casePath(), images: images([caseCard()]) },
    ...studies.map(s => ({ url: SITE_URL + casePath(s), images: images([caseCard(s), casePath(s) + "/card.png"]) })),
    { url: `${SITE_URL}/work`, images: images(workIndex.flatMap((p) => workImages(p).slice(0, 1))) },
    ...projectNotes.map((entry) => ({ url: SITE_URL + entry.path, images: images(workImages(entry)) })),
    { url: `${SITE_URL}/thoughts`, lastModified: posts[0]?.date },
    { url: SITE_URL + VALLEY.path, images: images([VALLEY.art.src]) },
    { url: SITE_URL + CHIP.path, images: images([CHIP.art.src]) },
    { url: SITE_URL + WHACK.path, images: images([WHACK.art.src]) },
    ...posts.map((post) => ({ url: `${SITE_URL}/thoughts/${post.slug}`, lastModified: post.date, images: images([`/thoughts/${post.slug}/cover.png`]) })),
  ];
}
