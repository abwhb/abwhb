import { SITE_URL } from "@/lib/site";
import { ImageResponse } from "next/og";
import { readFileSync } from "node:fs";
import { join } from "node:path";
import { type Study } from "@/content/studies";
import { OG_FONTS, OG_SIZE, TALL_SIZE } from "@/lib/og";

/** The same illustrated cover in landscape for links and portrait for the feed. */
export function caseImage(s?: Study, portrait = false) {
  const size = portrait ? TALL_SIZE : OG_SIZE;
  const lines = s?.card ?? ["How we", "built it.", "Case studies"];
  const topic = s ? s.number + "   /   " + s.topic : "Abdul’s notebook";
  const drawing = readFileSync(join(process.cwd(), "public/studies", (s?.slug ?? "lead-automation") + ".svg"));
  const marker = Math.min(portrait ? 112 : 92, (portrait ? 1200 : 840) / Math.max(...lines.map(l => l.length)));
  return new ImageResponse(
    <div style={{ display: "flex", ...size, color: "#222222", background: "#f4efe0", fontFamily: "Kalam" }}>
      {Array.from({ length: portrait ? 27 : 14 }, (_, i) =>
        <div key={i} style={{ position: "absolute", top: 30 + i * (portrait ? 51 : 46), width: size.width, height: 2, background: "#cdd8e4" }} />)}
      <div style={{ position: "absolute", top: 0, bottom: 0, left: 74, width: 3, background: "#e8a0a0" }} />
      {[0.17, 0.5, 0.83].map(t => <div key={t} style={{ display: "flex", position: "absolute", left: 19, top: size.height*t, background: "#2e2823", borderRadius: 50, width: 28, height: 28 }}/>)}
      <div style={{ position: "absolute", top: 46, left: 109, fontSize: portrait ? 46 : 38, color: "#325ac8", fontWeight: 700 }}>{topic}</div>
      <div style={{ display: "flex", position: "absolute", top: portrait ? 133 : 119, left: 100, flexDirection: "column", alignItems: "flex-start", fontFamily: "Marker", fontSize: marker, lineHeight: 1.23 }}>
        {lines.map((line, i) => <div key={line} style={{ padding: "0 12px", background: i === 1 ? "#ffde3c" : "transparent", transform: i === 1 ? "rotate(-2deg)" : "rotate(0deg)" }}>{line.toUpperCase()}</div>)}
      </div>
      <img alt="" width={portrait ? 750 : 505} height={portrait ? 577 : 388} src={`data:image/svg+xml;base64,${drawing.toString("base64")}`}
        style={{ position: "absolute", bottom: portrait ? 165 : 115, right: portrait ? 142 : 24 }} />
      <div style={{ display: "flex", position: "absolute", bottom: portrait ? 64 : 32, left: 110, right: 54, justifyContent: "space-between", fontSize: portrait ? 42 : 34 }}>
        <span>{new URL(SITE_URL).hostname.replace(/^www\./, "")}/case-studies</span><span style={{ color: "#d63c34" }}>by Abdul</span>
      </div>
    </div>, { ...size, fonts: OG_FONTS },
  );
}
