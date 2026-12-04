"use client";
import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence, useReducedMotion } from "motion/react";

/* ------------------------------------------------------------------ */
/* Pen-drawn wireframe that spins (drag it). Stand-in for 3D work.     */
/* ------------------------------------------------------------------ */
type V = [number, number, number];
const CUBE: V[] = [[-1, -1, -1], [1, -1, -1], [1, 1, -1], [-1, 1, -1], [-1, -1, 1], [1, -1, 1], [1, 1, 1], [-1, 1, 1]];
const EDGES = [[0, 1], [1, 2], [2, 3], [3, 0], [4, 5], [5, 6], [6, 7], [7, 4], [0, 4], [1, 5], [2, 6], [3, 7]];
// icosahedron-ish "gem" on top of the cube for a bit more 3D flavour
const t = (1 + Math.sqrt(5)) / 2;
const ICO: V[] = ([[-1, t, 0], [1, t, 0], [-1, -t, 0], [1, -t, 0], [0, -1, t], [0, 1, t], [0, -1, -t], [0, 1, -t], [t, 0, -1], [t, 0, 1], [-t, 0, -1], [-t, 0, 1]] as V[]).map(([x, y, z]) => [x * 0.55, y * 0.55, z * 0.55] as V);
const ICO_E: number[][] = [];
for (let i = 0; i < 12; i++) for (let j = i + 1; j < 12; j++) {
  const d = Math.hypot(ICO[i][0] - ICO[j][0], ICO[i][1] - ICO[j][1], ICO[i][2] - ICO[j][2]);
  if (Math.abs(d - 1.1) < 0.05) ICO_E.push([i, j]);
}

export function SpinningWire({ className }: { className?: string }) {
  const [ang, setAng] = useState({ x: -0.5, y: 0.6 });
  const drag = useRef<{ x: number; y: number } | null>(null);
  const vel = useRef({ x: 0.0, y: 0.008 });
  const still = useReducedMotion();
  useEffect(() => {
    if (still) return;
    let raf = 0;
    const tick = () => {
      if (!drag.current) {
        vel.current.y += (0.008 - vel.current.y) * 0.02;
        vel.current.x *= 0.96;
        setAng((a) => ({ x: a.x + vel.current.x, y: a.y + vel.current.y }));
      }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [still]);
  const proj = (v: V, s: number): [number, number, number] => {
    let [x, y, z] = v;
    const cy = Math.cos(ang.y), sy = Math.sin(ang.y), cx = Math.cos(ang.x), sx = Math.sin(ang.x);
    [x, z] = [x * cy - z * sy, x * sy + z * cy];
    [y, z] = [y * cx - z * sx, y * sx + z * cx];
    const p = 4 / (4 + z);
    return [100 + x * s * p, 100 + y * s * p, z];
  };
  const cube = CUBE.map((v) => proj(v, 52));
  const ico = ICO.map((v) => proj(v, 52));
  return (
    <svg
      viewBox="0 0 200 200" className={className} style={{ touchAction: "none", cursor: "grab" }}
      role="img" aria-label="A spinning wireframe you can drag"
      onPointerDown={(e) => { drag.current = { x: e.clientX, y: e.clientY }; (e.target as Element).setPointerCapture?.(e.pointerId); }}
      onPointerMove={(e) => {
        if (!drag.current) return;
        const dx = e.clientX - drag.current.x, dy = e.clientY - drag.current.y;
        drag.current = { x: e.clientX, y: e.clientY };
        vel.current = { x: -dy * 0.004, y: dx * 0.004 };
        setAng((a) => ({ x: a.x - dy * 0.01, y: a.y + dx * 0.01 }));
      }}
      onPointerUp={() => (drag.current = null)} onPointerCancel={() => (drag.current = null)}
    >
      {EDGES.map(([a, b], i) => (
        <line key={i} x1={cube[a][0]} y1={cube[a][1]} x2={cube[b][0]} y2={cube[b][1]}
          stroke="var(--ink)" strokeWidth={cube[a][2] + cube[b][2] > 0 ? 1.4 : 2.8} strokeLinecap="round"
          strokeDasharray={cube[a][2] + cube[b][2] > 0 ? "4 5" : undefined} />
      ))}
      {ICO_E.map(([a, b], i) => (
        <line key={`i${i}`} x1={ico[a][0]} y1={ico[a][1]} x2={ico[b][0]} y2={ico[b][1]}
          stroke={ico[a][2] + ico[b][2] > 0 ? "rgba(50,90,200,.35)" : "var(--blue)"} strokeWidth={2} strokeLinecap="round" />
      ))}
    </svg>
  );
}

/* ------------------------------------------------------------------ */
/* Doodle pad: visitors scribble on the last page.                     */
/* ------------------------------------------------------------------ */
const PENS = [{ c: "#222222", n: "ink" }, { c: "#d63c34", n: "red" }, { c: "#325ac8", n: "blue" }, { c: "#289646", n: "green" }];
export function DoodlePad() {
  const ref = useRef<HTMLCanvasElement>(null);
  const last = useRef<[number, number] | null>(null);
  const [pen, setPen] = useState(PENS[0].c);
  const [dirty, setDirty] = useState(false);
  useEffect(() => {
    const cv = ref.current!;
    const fit = () => {
      const r = cv.getBoundingClientRect(), dpr = window.devicePixelRatio || 1;
      cv.width = r.width * dpr; cv.height = r.height * dpr;
      const ctx = cv.getContext("2d")!; ctx.scale(dpr, dpr); ctx.lineCap = "round"; ctx.lineJoin = "round";
    };
    fit();
    window.addEventListener("resize", fit);
    return () => window.removeEventListener("resize", fit);
  }, []);
  const pt = (e: React.PointerEvent): [number, number] => {
    const r = ref.current!.getBoundingClientRect();
    return [e.clientX - r.left, e.clientY - r.top];
  };
  const draw = (e: React.PointerEvent) => {
    if (!last.current) return;
    const ctx = ref.current!.getContext("2d")!, p = pt(e);
    ctx.strokeStyle = pen; ctx.lineWidth = 3.2 + Math.min(2, (e.pressure || 0.5) * 2);
    ctx.beginPath(); ctx.moveTo(...last.current); ctx.lineTo(...p); ctx.stroke();
    last.current = p; if (!dirty) setDirty(true);
  };
  return (
    <div className="pad">
      <canvas
        ref={ref} aria-label="Drawing area: leave a doodle"
        onPointerDown={(e) => { last.current = pt(e); ref.current!.setPointerCapture(e.pointerId); draw(e); }}
        onPointerMove={draw} onPointerUp={() => (last.current = null)} onPointerCancel={() => (last.current = null)}
      />
      {!dirty && <span className="pad-hint">draw something here ✎</span>}
      <div className="pad-tools">
        {PENS.map((p) => (
          <button key={p.c} aria-label={`${p.n} pen`} className={`pen ${pen === p.c ? "on" : ""}`} style={{ background: p.c }} onClick={() => setPen(p.c)} />
        ))}
        <button className="pad-clear" onClick={() => {
          const cv = ref.current!; cv.getContext("2d")!.clearRect(0, 0, cv.width, cv.height); setDirty(false);
        }}>rub out</button>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Notebook cover that swings open on first visit.                     */
/* ------------------------------------------------------------------ */
export function Cover({ name }: { name: string }) {
  const [open, setOpen] = useState<boolean | null>(null);
  const still = useReducedMotion();
  useEffect(() => {
    let seen = false;
    try { seen = sessionStorage.getItem("nb-opened") === "1"; } catch {}
    if (seen || still) { setOpen(true); return; }
    setOpen(false);
    const id = setTimeout(() => setOpen(true), 1700);
    return () => clearTimeout(id);
  }, [still]);
  useEffect(() => {
    if (open) try { sessionStorage.setItem("nb-opened", "1"); } catch {}
  }, [open]);
  return (
    <AnimatePresence>
      {open === false && (
        <motion.div className="cover-wrap" onClick={() => setOpen(true)} exit={{ opacity: 0, transition: { delay: 0.75, duration: 0.25 } }}>
          <motion.div
            className="cover"
            initial={{ rotateY: 0, scale: 0.9, y: 30 }} animate={{ scale: 1, y: 0 }}
            exit={{ rotateY: -105, transition: { duration: 0.95, ease: [0.6, 0, 0.3, 1] } }}
            transition={{ type: "spring", stiffness: 160, damping: 18 }}
          >
            <div className="cover-band" />
            <div className="cover-label">
              <span className="cover-small">property of</span>
              <span className="cover-name">{name}</span>
              <span className="cover-small">notes · ideas · things i built</span>
            </div>
            <span className="cover-hint">click to open</span>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
