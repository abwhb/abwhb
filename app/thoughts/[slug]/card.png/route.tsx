import { ImageResponse } from "next/og";
import { ThoughtCover } from "@/components/og";
import { OG_FONTS, TALL_SIZE } from "@/lib/og";
import { getThought, getThoughts } from "@/lib/thoughts";

// Each thought as a tall 1080×1350 image (/thoughts/<slug>/card.png), to post on LinkedIn, X or Instagram.
export const dynamic = "force-static";
export const dynamicParams = false;

export function generateStaticParams() {
  return getThoughts().map((t) => ({ slug: t.slug }));
}

export async function GET(_req: Request, { params }: { params: Promise<{ slug: string }> }) {
  const found = getThought((await params).slug);
  if (!found) return new Response("Not found", { status: 404 });
  return new ImageResponse(<ThoughtCover post={found.post} number={found.number} format="tall" />, { ...TALL_SIZE, fonts: OG_FONTS });
}
