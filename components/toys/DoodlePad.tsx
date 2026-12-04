"use client";
import { useEffect, useRef, useState } from "react";

const PENS = [{ c: "#222222", n: "ink" }, { c: "#d63c34", n: "red" }, { c: "#325ac8", n: "blue" }, { c: "#289646", n: "green" }];

/** Doodle pad on the last page: visitors scribble with four pens and can rub it out. */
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
