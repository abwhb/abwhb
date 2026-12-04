"use client";
// Little pen marks used around the page: tick, margin arrow, squiggle divider, star.
import { Sketch, Stroke, RED, BLUE, GREEN } from "@/components/pen/Draw";
import { rect, arrow, poly, wave, smooth } from "@/lib/sketch";

/** Tick that draws in a checkbox. */
export function Tick({ at = 0 }: { at?: number }) {
  return (
    <Sketch w={40} h={40} className="tick" amount={1}>
      <Stroke d={rect(6, 10, 24, 24)} w={2.4} dur={0.3} at={at} />
      <Stroke d={smooth([[10, 20], [17, 30], [36, 4]])} c={GREEN} w={4} dur={0.35} at={at + 0.3} />
    </Sketch>
  );
}

/** Loose arrow for margin notes. */
export function MarginArrow({ className, flip = false }: { className?: string; flip?: boolean }) {
  return (
    <Sketch w={120} h={70} className={className} amount={1}>
      <g transform={flip ? "translate(120 0) scale(-1 1)" : undefined}>
        <Stroke d={arrow(110, 12, 14, 52, 22, 12)} c={RED} w={2.6} dur={0.6} />
      </g>
    </Sketch>
  );
}

/** Hand-written signature-ish squiggle. */
export function Squiggle({ className, c = BLUE }: { className?: string; c?: string }) {
  return (
    <Sketch w={300} h={40} className={className} amount={1}>
      <Stroke d={wave(4, 20, 292, 7, 6)} c={c} w={3} dur={1} />
    </Sketch>
  );
}

/** Star burst sticker. */
export function Star({ className, c = RED }: { className?: string; c?: string }) {
  const pts: [number, number][] = [];
  for (let i = 0; i < 10; i++) {
    const a = -Math.PI / 2 + (i * Math.PI) / 5, r = i % 2 ? 16 : 38;
    pts.push([50 + Math.cos(a) * r, 50 + Math.sin(a) * r]);
  }
  return (
    <Sketch w={100} h={100} className={className} amount={1}>
      <Stroke d={poly(pts, true)} c={c} w={3} dur={0.8} />
    </Sketch>
  );
}
