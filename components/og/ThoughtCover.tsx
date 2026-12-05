// A thought drawn as a notebook page, for sharing: the title in marker, the first lines
// in handwriting, the date stamp and the polaroid. Two formats:
//   wide (1200×630) for link previews, tall (1080×1350) to post as an image on LinkedIn, X, Instagram.
// Rendered by next/og (Satori), so it uses inline styles and flexbox only.

import { OG_PHOTO, OG_SIZE, TALL_SIZE } from "@/lib/og";
import { dateParts, titleOf, toPlainText, type Thought } from "@/lib/thoughts";

const C = { paper: "#f4efe0", ink: "#222", red: "#d63c34", blue: "#325ac8", green: "#289646", hl: "#ffde3c", line: "#cdd8e4", margin: "#e8a0a0", muted: "#6b665c" };

const LAYOUT = {
  wide: { size: OG_SIZE, lh: 42, firstLine: 84, margin: 150, rings: 9, ringGap: 68, title: [84, 70, 58], titleWidth: 880, text: 30, textMax: 150, textWidth: 800, photo: 150, pad: 46 },
  tall: { size: TALL_SIZE, lh: 52, firstLine: 120, margin: 140, rings: 15, ringGap: 88, title: [104, 88, 72], titleWidth: 860, text: 38, textMax: 330, textWidth: 840, photo: 200, pad: 64 },
};
export type CoverFormat = keyof typeof LAYOUT;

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
  const t = s.replace(/[\p{Extended_Pictographic}▶️]/gu, "").replace(/\s+/g, " ").trim();
  if (t.length <= max && !t.endsWith("…")) return t;
  return t.slice(0, max).replace(/\s+\S*$/, "").replace(/[\s.,;:!?…-]+$/, "") + "…";
}

/** A thought as a notebook page, in the given format. */
export function ThoughtCover({ post, number, format = "wide" }: { post: Thought; number: number; format?: CoverFormat }) {
  const L = LAYOUT[format];
  const title = titleOf(post);
  const size = title.length <= 28 ? L.title[0] : title.length <= 52 ? L.title[1] : L.title[2];
  const pad = Math.round(size * 0.16);
  const d = dateParts(post.date);
  const lines = Math.ceil((L.size.height - L.firstLine) / L.lh);
  const text = format === "wide" ? post.excerpt : toPlainText(post.markdown);
  return (
    <div style={{ ...L.size, display: "flex", position: "relative", background: C.paper, fontFamily: "Kalam", color: C.ink }}>
      {/* ruled lines, margin and spiral rings */}
      {Array.from({ length: lines }, (_, i) => (
        <div key={i} style={{ position: "absolute", left: 0, right: 0, top: L.firstLine + i * L.lh, height: 2, background: C.line }} />
      ))}
      <div style={{ position: "absolute", top: 0, bottom: 0, left: L.margin - 30, width: 3, background: C.margin }} />
      {Array.from({ length: L.rings }, (_, i) => (
        <div key={i} style={{ position: "absolute", left: 22, top: 38 + i * L.ringGap, width: 52, height: 16, borderRadius: 8, background: "#555", boxShadow: "inset 0 -4px 0 #333" }} />
      ))}

      <div style={{ display: "flex", flexDirection: "column", position: "absolute", left: L.margin, right: 70, top: L.pad, bottom: L.pad - 6 }}>
        {/* note chip */}
        <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
          <div style={{ display: "flex", background: C.ink, color: C.paper, fontFamily: "Marker", fontSize: 22 * (format === "tall" ? 1.2 : 1), padding: "4px 14px", borderRadius: 4 }}>
            {`note ${String(number).padStart(2, "0")}`}
          </div>
          <div style={{ display: "flex", fontSize: 28 * (format === "tall" ? 1.2 : 1), color: C.muted }}>the daily log</div>
        </div>

        {/* title with the highlighter */}
        <div style={{ display: "flex", flexWrap: "wrap", marginTop: format === "tall" ? 70 : 34, marginLeft: -pad, maxWidth: L.titleWidth, fontFamily: "Marker", fontSize: size, lineHeight: 1.18, textTransform: "uppercase" }}>
          {splitTitle(title, post.highlight).map(({ w, hl }, k) => (
            <span key={k} style={{ display: "flex", padding: `0 ${pad}px`, background: hl ? C.hl : "transparent" }}>{w}</span>
          ))}
        </div>

        {/* first lines of the post */}
        <div style={{ display: "flex", marginTop: format === "tall" ? 40 : 22, maxWidth: L.textWidth, fontSize: L.text, lineHeight: format === "tall" ? `${L.lh}px` : 1.4 }}>{clip(text, L.textMax)}</div>

        {/* signature */}
        <div style={{ display: "flex", flexDirection: "column", marginTop: "auto" }}>
          {format === "tall" && <div style={{ display: "flex", fontSize: 30, color: C.muted, marginBottom: 14 }}>read the full note →</div>}
          <div style={{ display: "flex", fontFamily: "Marker", fontSize: format === "tall" ? 44 : 34 }}>Abdul</div>
          <div style={{ display: "flex", flexDirection: format === "tall" ? "column" : "row", fontSize: format === "tall" ? 32 : 26, color: C.muted }}>
            <span style={{ color: C.blue }}>abwhb.com/thoughts</span>
            {post.tags.length ? <span style={{ marginLeft: format === "tall" ? 0 : 18, color: C.green, fontWeight: 700 }}>{post.tags.slice(0, 3).map((t) => `#${t}`).join("  ")}</span> : null}
          </div>
        </div>
      </div>

      {/* date stamp */}
      <div style={{ position: "absolute", top: L.pad - 12, right: 70, display: "flex", flexDirection: "column", alignItems: "center", color: C.red, transform: "rotate(-4deg)" }}>
        <div style={{ display: "flex", fontFamily: "Marker", fontSize: format === "tall" ? 84 : 64, lineHeight: 1 }}>{d.day}</div>
        <div style={{ display: "flex", fontFamily: "Marker", fontSize: format === "tall" ? 30 : 24, textTransform: "uppercase" }}>{d.month}</div>
        <div style={{ display: "flex", fontSize: format === "tall" ? 28 : 22, color: C.muted }}>{d.weekday}</div>
      </div>

      {/* taped-in polaroid */}
      <div style={{ position: "absolute", right: 64, bottom: L.pad - 2, display: "flex", flexDirection: "column", alignItems: "center", background: "#fff", padding: "10px 10px 6px", transform: "rotate(3deg)", boxShadow: "0 8px 18px rgba(0,0,0,.22)" }}>
        <img src={OG_PHOTO} width={L.photo} height={Math.round(L.photo * 1.25)} style={{ objectFit: "cover" }} alt="" />
        <div style={{ display: "flex", fontSize: format === "tall" ? 26 : 20, fontWeight: 700 }}>@ab_whb</div>
        <div style={{ position: "absolute", top: -14, left: L.photo / 2 - 30, width: 80, height: 26, background: "rgba(255,222,60,.75)", transform: "rotate(-4deg)" }} />
      </div>
    </div>
  );
}
