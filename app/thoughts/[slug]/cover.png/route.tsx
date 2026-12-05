import { ImageResponse } from "next/og";
import { ThoughtCover } from "@/components/og";
import { OG_FONTS, OG_SIZE } from "@/lib/og";
import { getThought, getThoughts } from "@/lib/thoughts";

// Each thought's share image (/thoughts/<slug>/cover.png), made at build time.
export const dynamic = "force-static";
export const dynamicParams = false;

export function generateStaticParams() {
  return getThoughts().map((t) => ({ slug: t.slug }));
}

export async function GET(_req: Request, { params }: { params: Promise<{ slug: string }> }) {
  const found = getThought((await params).slug);
  if (!found) return new Response("Not found", { status: 404 });
  return new ImageResponse(<ThoughtCover post={found.post} number={found.number} />, { ...OG_SIZE, fonts: OG_FONTS });
}
