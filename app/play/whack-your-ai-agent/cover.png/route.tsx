import { ImageResponse } from "next/og";
import { GameCover } from "@/components/og";
import { OG_FONTS, OG_SIZE } from "@/lib/og";

// The game's share image (/play/whack-your-ai-agent/cover.png), made at build time.
export const dynamic = "force-static";

export function GET() {
  return new ImageResponse(<GameCover />, { ...OG_SIZE, fonts: OG_FONTS });
}
