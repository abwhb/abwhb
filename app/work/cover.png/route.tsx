import { ImageResponse } from "next/og";
import { readFileSync } from "node:fs";
import { join } from "node:path";
import { OG_FONTS, OG_SIZE } from "@/lib/og";
import { PROJECTS } from "@/content/projects";

export const dynamic = "force-static";

/** A notebook cover for sharing the complete portfolio. */
export function GET() {
  const art = readFileSync(join(process.cwd(), "og/whack-intro.jpg")).toString("base64");
  return new ImageResponse(
    <div style={{ display: "flex", ...OG_SIZE, background: "#f4efe0", fontFamily: "Kalam", color: "#222", alignItems: "center" }}>
      {Array.from({ length: 15 }, (_, i) =>
        <div key={i} style={{ position: "absolute", top: 25 + i * 42, width: 1200, height: 2, background: "#cdd8e4" }} />)}
      <div style={{ position: "absolute", top: 0, bottom: 0, left: 78, width: 3, background: "#e8a0a0" }} />
      <div style={{ display: "flex", flexDirection: "column", alignItems: "flex-start", marginLeft: 106 }}>
        <div style={{ fontSize: 38, color: "#325ac8" }}>Abdul’s notebook</div>
        <div style={{ fontFamily: "Marker", fontSize: 98 }}>PROJECT</div>
        <div style={{ fontFamily: "Marker", fontSize: 98, background: "#ffde3c", padding: "0 16px" }}>INDEX</div>
        <div style={{ fontSize: 33, marginTop: 24 }}>{`${PROJECTS.length} projects · websites, apps & games`}</div>
      </div>
      <div style={{ display: "flex", flexDirection: "column", alignItems: "center", background: "white", padding: 16,
        position: "absolute", right: 70, top: 160, transform: "rotate(5deg)", boxShadow: "4px 10px 16px #0003" }}>
        <img width={454} height={253} alt="" src={`data:image/jpeg;base64,${art}`} />
        <div style={{ fontSize: 26, marginTop: 12 }}>whack your AI agent</div>
        <div style={{ position: "absolute", width: 130, height: 38, top: -14, background: "#ffde3caa", transform: "rotate(-10deg)" }} />
      </div>
    </div>,
    { ...OG_SIZE, fonts: OG_FONTS },
  );
}
