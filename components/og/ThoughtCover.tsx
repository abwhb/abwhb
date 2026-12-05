// The share image for one thought: a notebook page with the title in marker.
// Rendered by next/og (Satori), so it uses inline styles and flexbox only.

import { OG_PHOTO, OG_SIZE } from "@/lib/og";
import { dateParts, titleOf, type Thought } from "@/lib/thoughts";

const C = { paper: "#f4efe0", ink: "#222", red: "#d63c34", blue: "#325ac8", green: "#289646", hl: "#ffde3c", line: "#cdd8e4", margin: "#e8a0a0", muted: "#6b665c" };
const LH = 42; // ruled-line spacing on the image
const MARGIN = 150;

/** Which title words get the highlighter: the `highlight` phrase, else the last word or two. */
function splitTitle(title: string, highlight: string | null) {
  const words = title.split(/\s+/).filter(Boolean);
  if (highlight) {
    const i = title.toLowerCase().indexOf(highlight.toLowerCase());
    if (i >= 0) {
      const start = title.slice(0, i).split(/\s+/).filter(Boolean).length;
      const n = highlight.split(/\s+/).filter(Boolean).length;
      return words.map((w, k) => ({ w, hl: k >= start && k < start + n }));
    }
  }
  const n = words.length > 3 ? 2 : 1;
  return words.map((w, k) => ({ w, hl: k >= words.length - n }));
}

/** Shortens text at a word, ending in one "…"; drops emoji the image fonts can't draw. */
function clip(s: string, max: number) {
  const t = s.replace(/[\p{Extended_Pictographic}\u25B6\uFE0F]/gu, "").replace(/\s+/g, " ").trim();
  if (t.length <= max && !t.endsWith("…")) return t;
  return t.slice(0, max).replace(/\s+\S*$/, "").replace(/[\s.,;:!?…-]+$/, "") + "…";
}

/** 1200×630 notebook page for a thought. */
export function ThoughtCover({ post, number }: { post: Thought; number: number }) {
  const title = titleOf(post);
  const size = title.length <= 28 ? 84 : title.length <= 52 ? 70 : 58;
  const d = dateParts(post.date);
  return (
    <div style={{ ...OG_SIZE, display: "flex", position: "relative", background: C.paper, fontFamily: "Kalam", color: C.ink }}>
      {/* ruled lines, margin and spiral rings */}
      {Array.from({ length: 13 }, (_, i) => (
        <div key={i} style={{ position: "absolute", left: 0, right: 0, top: 84 + i * LH, height: 2, background: C.line }} />
      ))}
      <div style={{ position: "absolute", top: 0, bottom: 0, left: MARGIN - 30, width: 3, background: C.margin }} />
      {Array.from({ length: 9 }, (_, i) => (
        <div key={i} style={{ position: "absolute", left: 22, top: 38 + i * 68, width: 52, height: 16, borderRadius: 8, background: "#555", boxShadow: "inset 0 -4px 0 #333" }} />
      ))}

      <div style={{ display: "flex", flexDirection: "column", position: "absolute", left: MARGIN, right: 70, top: 46, bottom: 40 }}>
        {/* note chip */}
        <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
          <div style={{ display: "flex", background: C.ink, color: C.paper, fontFamily: "Marker", fontSize: 22, padding: "4px 14px", borderRadius: 4 }}>
            {`note ${String(number).padStart(2, "0")}`}
          </div>
          <div style={{ display: "flex", fontSize: 28, color: C.muted }}>the daily log</div>
        </div>

        {/* title with the highlighter */}
        <div style={{ display: "flex", flexWrap: "wrap", marginTop: 34, marginLeft: -Math.round(size * 0.16), maxWidth: 880, fontFamily: "Marker", fontSize: size, lineHeight: 1.18, textTransform: "uppercase" }}>
          {splitTitle(title, post.highlight).map(({ w, hl }, k) => (
            <span key={k} style={{ display: "flex", padding: `0 ${Math.round(size * 0.16)}px`, background: hl ? C.hl : "transparent" }}>{w}</span>
          ))}
        </div>

        {/* first lines of the post */}
        <div style={{ display: "flex", marginTop: 22, maxWidth: 800, fontSize: 30, lineHeight: 1.4 }}>{clip(post.excerpt, 150)}</div>

        {/* signature */}
        <div style={{ display: "flex", flexDirection: "column", marginTop: "auto" }}>
          <div style={{ display: "flex", fontFamily: "Marker", fontSize: 34 }}>Abdul</div>
          <div style={{ display: "flex", fontSize: 26, color: C.muted }}>
            <span style={{ color: C.blue }}>abwhb.com/thoughts</span>
            {post.tags.length ? <span style={{ marginLeft: 18, color: C.green, fontWeight: 700 }}>{post.tags.slice(0, 3).map((t) => `#${t}`).join("  ")}</span> : null}
          </div>
        </div>
      </div>

      {/* date stamp */}
      <div style={{ position: "absolute", top: 34, right: 70, display: "flex", flexDirection: "column", alignItems: "center", color: C.red, transform: "rotate(-4deg)" }}>
        <div style={{ display: "flex", fontFamily: "Marker", fontSize: 64, lineHeight: 1 }}>{d.day}</div>
        <div style={{ display: "flex", fontFamily: "Marker", fontSize: 24, textTransform: "uppercase" }}>{d.month}</div>
        <div style={{ display: "flex", fontSize: 22, color: C.muted }}>{d.weekday}</div>
      </div>

      {/* taped-in polaroid */}
      <div style={{ position: "absolute", right: 64, bottom: 44, display: "flex", flexDirection: "column", alignItems: "center", background: "#fff", padding: "10px 10px 6px", transform: "rotate(3deg)", boxShadow: "0 8px 18px rgba(0,0,0,.22)" }}>
        <img src={OG_PHOTO} width={150} height={188} style={{ objectFit: "cover" }} alt="" />
        <div style={{ display: "flex", fontSize: 20, fontWeight: 700 }}>@ab_whb</div>
        <div style={{ position: "absolute", top: -14, left: 50, width: 80, height: 26, background: "rgba(255,222,60,.75)", transform: "rotate(-4deg)" }} />
      </div>
    </div>
  );
}
