import type { Metadata } from "next";
import { PROJECTS } from "@/content/projects";
import { workImages, type ProjectNote } from "@/content/work";
import { SEO, X_CARD } from "@/lib/site";

export const WORK_TITLE = "Websites, apps and games";
export const WORK_DESCRIPTION = `Browse ${PROJECTS.length} personal and team projects by Abdul, co-founder of Big O Soft, including Shopify stores, Mac apps, AI tools and browser games.`;

/** The index and project notes use the same titles, images and canonical URLs across search and social previews. */
export function workMetadata(note?: ProjectNote): Metadata {
  const title = note ? `${note.title} · ${note.subject}` : WORK_TITLE;
  const description = note?.description ?? WORK_DESCRIPTION;
  const path = note?.path ?? "/work";
  const markdown = note ? `${path}/note.md` : "/work.md";
  const image = note
    ? { url: workImages(note)[0], alt: note.cover }
    : { url: "/work/cover.png", width: 1200, height: 630, alt: "Websites, apps and games from Abdul’s notebook" };
  const withBrand = `${title} · ${SEO.siteName}`;
  return {
    title: { absolute: withBrand.length > 60 ? title : withBrand },
    description,
    alternates: { canonical: path, types: { "text/markdown": markdown } },
    openGraph: { type: "website", url: path, siteName: SEO.siteName, title, description, images: [image] },
    twitter: { ...X_CARD, card: "summary_large_image", title, description, images: [image] },
  };
}
