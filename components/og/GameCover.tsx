// The share image for Whack Your AI Agent (1200×630): a notebook page with the title in marker
// and the game's card art taped in. Rendered by next/og (Satori): inline styles and flexbox only.

import { readFileSync } from "node:fs";
import { join } from "node:path";
import { WHACK } from "@/content/games";
import { OG_SIZE } from "@/lib/og";

const C = { paper: "#f4efe0", ink: "#222", red: "#d63c34", blue: "#325ac8", green: "#289646", hl: "#ffde3c", line: "#cdd8e4", margin: "#e8a0a0", muted: "#6b665c" };

/** The card art (og/whack-intro.jpg, 900×502), inlined so the image needs no network. */
const ART = `data:image/jpeg;base64,${readFileSync(join(process.cwd(), "og/whack-intro.jpg")).toString("base64")}`;

/** Whack Your AI Agent as a notebook page with the card art taped in. */
export function GameCover() {
  const lh = 42;
  return (
    <div style={{ ...OG_SIZE, display: "flex", position: "relative", background: C.paper, fontFamily: "Kalam", color: C.ink }}>
      {Array.from({ length: 13 }, (_, i) => (
        <div key={i} style={{ position: "absolute", left: 0, right: 0, top: 84 + i * lh, height: 2, background: C.line }} />
      ))}
      <div style={{ position: "absolute", top: 0, bottom: 0, left: 120, width: 3, background: C.margin }} />
      {Array.from({ length: 9 }, (_, i) => (
        <div key={i} style={{ position: "absolute", left: 22, top: 38 + i * 68, width: 52, height: 16, borderRadius: 8, background: "#555", boxShadow: "inset 0 -4px 0 #333" }} />
      ))}

      <div style={{ display: "flex", flexDirection: "column", position: "absolute", left: 150, top: 46, bottom: 40, width: 440 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
          <div style={{ display: "flex", background: C.ink, color: C.paper, fontFamily: "Marker", fontSize: 22, padding: "4px 14px", borderRadius: 4 }}>a tiny game</div>
          <div style={{ display: "flex", fontSize: 28, color: C.muted }}>free, in your browser</div>
        </div>
        <div style={{ display: "flex", flexWrap: "wrap", marginTop: 30, marginLeft: -12, fontFamily: "Marker", fontSize: 76, lineHeight: 1.12 }}>
          <span style={{ display: "flex", padding: "0 12px" }}>WHACK</span>
          <span style={{ display: "flex", padding: "0 12px" }}>YOUR</span>
          <span style={{ display: "flex", padding: "0 12px", background: C.hl }}>AI AGENT</span>
        </div>
        <div style={{ display: "flex", marginTop: 18, fontFamily: "Marker", fontSize: 34, color: C.green }}>{WHACK.subtitle.toUpperCase()}</div>
        <div style={{ display: "flex", marginTop: 8, fontSize: 28, lineHeight: 1.35 }}>Whack it to ship. Stop, and it burns your cash.</div>
        <div style={{ display: "flex", flexDirection: "column", marginTop: "auto" }}>
          <div style={{ display: "flex", fontSize: 24, color: C.blue }}>{`abwhb.com${WHACK.path}`}</div>
        </div>
      </div>

      <div style={{ position: "absolute", right: 54, top: 120, display: "flex", flexDirection: "column", alignItems: "center", background: "#fff", padding: "12px 12px 8px", transform: "rotate(3deg)", boxShadow: "0 10px 22px rgba(0,0,0,.25)" }}>
        <img src={ART} width={510} height={285} style={{ objectFit: "cover" }} alt="" />
        <div style={{ display: "flex", marginTop: 6, fontSize: 24, fontWeight: 700 }}>made by @ab_whb</div>
        <div style={{ position: "absolute", top: -14, left: 220, width: 96, height: 28, background: "rgba(255,222,60,.75)", transform: "rotate(-4deg)" }} />
      </div>
    </div>
  );
}
