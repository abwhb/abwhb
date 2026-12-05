// Shared bits for generated share images (next/og): size, brand fonts, the portrait.

import { readFileSync } from "node:fs";
import { join } from "node:path";

/** Size every network expects for a large link preview. */
export const OG_SIZE = { width: 1200, height: 630 };

/** Portrait 4:5, the biggest an image gets in the LinkedIn, Instagram and X feeds. */
export const TALL_SIZE = { width: 1080, height: 1350 };

const file = (...p: string[]) => readFileSync(join(process.cwd(), ...p));

/** Permanent Marker for titles, Kalam for handwriting. Read once at build time. */
export const OG_FONTS = [
  { name: "Marker", data: file("og/fonts/PermanentMarker-Regular.ttf"), weight: 400 as const, style: "normal" as const },
  { name: "Kalam", data: file("og/fonts/Kalam-Regular.ttf"), weight: 400 as const, style: "normal" as const },
  { name: "Kalam", data: file("og/fonts/Kalam-Bold.ttf"), weight: 700 as const, style: "normal" as const },
];

/** The polaroid portrait, inlined so the image needs no network. */
export const OG_PHOTO = `data:image/jpeg;base64,${file("public/me.jpg").toString("base64")}`;
