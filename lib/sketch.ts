// Tiny hand-drawn path generator. Every shape is seeded from its own arguments,
// so the server and the browser always draw the exact same wobble.

type Pt = [number, number];

function hash(s: string) {
  let h = 2166136261;
  for (let i = 0; i < s.length; i++) h = Math.imul(h ^ s.charCodeAt(i), 16777619);
  return h >>> 0;
}
function rng(seed: number) {
  return () => {
    seed |= 0; seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
const r2 = (n: number) => Math.round(n * 10) / 10;

/** Smooth path through points (Catmull-Rom -> cubic Bezier). */
export function smooth(pts: Pt[], closed = false): string {
  if (pts.length < 2) return "";
  const p = closed ? [pts[pts.length - 1], ...pts, pts[0], pts[1]] : [pts[0], ...pts, pts[pts.length - 1]];
  let d = `M${r2(p[1][0])} ${r2(p[1][1])}`;
  for (let i = 1; i < p.length - 2; i++) {
    const [p0, p1, p2, p3] = [p[i - 1], p[i], p[i + 1], p[i + 2]];
    const c1: Pt = [p1[0] + (p2[0] - p0[0]) / 6, p1[1] + (p2[1] - p0[1]) / 6];
    const c2: Pt = [p2[0] - (p3[0] - p1[0]) / 6, p2[1] - (p3[1] - p1[1]) / 6];
    d += ` C${r2(c1[0])} ${r2(c1[1])} ${r2(c2[0])} ${r2(c2[1])} ${r2(p2[0])} ${r2(p2[1])}`;
  }
  return d;
}

/** Slightly bowed, wobbly line. */
export function line(x1: number, y1: number, x2: number, y2: number, wobble = 2): string {
  const R = rng(hash(`l${x1},${y1},${x2},${y2}`));
  const len = Math.hypot(x2 - x1, y2 - y1);
  const n = Math.max(3, Math.round(len / 40));
  const nx = -(y2 - y1) / (len || 1), ny = (x2 - x1) / (len || 1);
  const bow = (R() - 0.5) * Math.min(10, len * 0.04);
  const pts: Pt[] = [];
  for (let i = 0; i <= n; i++) {
    const t = i / n, b = Math.sin(t * Math.PI) * bow, j = i === 0 || i === n ? 0 : (R() - 0.5) * wobble;
    pts.push([x1 + (x2 - x1) * t + nx * (b + j), y1 + (y2 - y1) * t + ny * (b + j)]);
  }
  return smooth(pts);
}

/** Wobbly polyline through corner points (each segment drawn as its own bowed line). */
export function poly(points: Pt[], closed = false): string {
  const ps = closed ? [...points, points[0]] : points;
  return ps.slice(1).map((p, i) => line(ps[i][0], ps[i][1], p[0], p[1])).join(" ");
}

export function rect(x: number, y: number, w: number, h: number): string {
  const R = rng(hash(`r${x},${y},${w},${h}`));
  const o = () => (R() - 0.5) * 6;
  // corners overshoot a little, like a real pen
  return [
    line(x + o(), y + o(), x + w + 4, y + o()),
    line(x + w + o(), y - 3, x + w + o(), y + h + 3),
    line(x + w + 3, y + h + o(), x - 3, y + h + o()),
    line(x + o(), y + h + 4, x + o(), y - 2),
  ].join(" ");
}

/** The classic hand-drawn loop: an ellipse that overshoots its start. */
export function ellipse(cx: number, cy: number, rx: number, ry: number, turns = 1.12, tilt = -4): string {
  const R = rng(hash(`e${cx},${cy},${rx},${ry},${turns}`));
  const n = Math.round(18 * turns);
  const a0 = R() * Math.PI * 2, t = (tilt * Math.PI) / 180;
  const pts: Pt[] = [];
  for (let i = 0; i <= n; i++) {
    const a = a0 + (i / n) * Math.PI * 2 * turns;
    const k = 1 + (R() - 0.5) * 0.06 + (i / n) * 0.08; // spirals out slightly
    const x = Math.cos(a) * rx * k, y = Math.sin(a) * ry * k;
    pts.push([cx + x * Math.cos(t) - y * Math.sin(t), cy + x * Math.sin(t) + y * Math.cos(t)]);
  }
  return smooth(pts);
}

/** Curved arrow with a two-stroke head. `bend` pushes the curve sideways. */
export function arrow(x1: number, y1: number, x2: number, y2: number, bend = 30, head = 14): string {
  const mx = (x1 + x2) / 2, my = (y1 + y2) / 2;
  const len = Math.hypot(x2 - x1, y2 - y1) || 1;
  const nx = -(y2 - y1) / len, ny = (x2 - x1) / len;
  const c: Pt = [mx + nx * bend, my + ny * bend];
  const shaft = smooth([[x1, y1], [(x1 + c[0]) / 2 + nx * bend * 0.3, (y1 + c[1]) / 2 + ny * bend * 0.3], c, [x2, y2]]);
  const ang = Math.atan2(y2 - c[1], x2 - c[0]);
  const h1: Pt = [x2 - head * Math.cos(ang - 0.5), y2 - head * Math.sin(ang - 0.5)];
  const h2: Pt = [x2 - head * Math.cos(ang + 0.5), y2 - head * Math.sin(ang + 0.5)];
  // Round before seeding the wobble. Trig can differ in the last digit across engines.
  return `${shaft} ${line(r2(h1[0]), r2(h1[1]), x2, y2, 0.5)} ${line(x2, y2, r2(h2[0]), r2(h2[1]), 0.5)}`;
}

/** Zig-zag scribble underline. */
export function scribble(x: number, y: number, w: number, passes = 2): string {
  const pts: Pt[] = [];
  const R = rng(hash(`s${x},${y},${w},${passes}`));
  for (let p = 0; p < passes; p++) {
    const fwd = p % 2 === 0;
    pts.push([fwd ? x : x + w, y + p * 5 + (R() - 0.5) * 3]);
    pts.push([fwd ? x + w : x, y + p * 5 + 3 + (R() - 0.5) * 3]);
  }
  return smooth(pts);
}

/** Wavy line, for water, hair, signatures. */
export function wave(x: number, y: number, w: number, amp = 6, waves = 4): string {
  const pts: Pt[] = [];
  const n = waves * 4;
  for (let i = 0; i <= n; i++) pts.push([x + (w * i) / n, y + Math.sin((i / n) * waves * Math.PI * 2) * amp]);
  return smooth(pts);
}

/** Lumpy cloud outline. */
export function cloud(cx: number, cy: number, rx: number, ry: number, bumps = 7): string {
  const R = rng(hash(`c${cx},${cy},${rx},${ry}`));
  const pts: Pt[] = [];
  const n = bumps * 4;
  for (let i = 0; i <= n + 2; i++) {
    const a = (i / n) * Math.PI * 2;
    const k = 1 + 0.16 * Math.abs(Math.sin((i / n) * bumps * Math.PI)) + (R() - 0.5) * 0.04;
    pts.push([cx + Math.cos(a) * rx * k, cy + Math.sin(a) * ry * k]);
  }
  return smooth(pts);
}
