"use client";
import { createContext, useContext, useRef, type ReactNode, type CSSProperties } from "react";
import { motion, useInView, useReducedMotion } from "motion/react";

export const INK = "var(--ink)", RED = "var(--red)", BLUE = "var(--blue)", GREEN = "var(--green)", YEL = "var(--yel)", GREY = "var(--grey)";

const Ctx = createContext({ on: true, still: false });

/** An SVG that "draws itself" when it scrolls into view. Children use <Stroke>. */
export function Sketch({
  w, h, children, className, style, amount = 0.4, label,
}: { w: number; h: number; children: ReactNode; className?: string; style?: CSSProperties; amount?: number; label?: string }) {
  const ref = useRef<SVGSVGElement>(null);
  const on = useInView(ref, { once: true, amount });
  const still = !!useReducedMotion();
  return (
    <svg
      ref={ref} viewBox={`0 0 ${w} ${h}`} className={className} style={style}
      role={label ? "img" : undefined} aria-label={label} aria-hidden={label ? undefined : true}
      fill="none" strokeLinecap="round" strokeLinejoin="round"
    >
      <Ctx.Provider value={{ on, still }}>{children}</Ctx.Provider>
    </svg>
  );
}

/** One pen stroke. `at` = seconds after the sketch enters view, `dur` = how long the pen takes. */
export function Stroke({ d, c = INK, w = 3.2, at = 0, dur = 0.7, fill }: { d: string; c?: string; w?: number; at?: number; dur?: number; fill?: string }) {
  const { on, still } = useContext(Ctx);
  return (
    <motion.path
      d={d} stroke={c} strokeWidth={w} fill={fill ?? "none"}
      initial={{ pathLength: 0, opacity: 0 }}
      animate={on || still ? { pathLength: 1, opacity: 1 } : { pathLength: 0, opacity: 0 }}
      transition={still ? { duration: 0 } : { pathLength: { duration: dur, delay: at, ease: [0.45, 0, 0.3, 1] }, opacity: { duration: 0.01, delay: at } }}
    />
  );
}

/** Handwritten label that pops in at a given moment of the drawing. */
export function Word({ x, y, children, c = INK, size = 22, at = 0, font = "marker", anchor = "middle", rotate = 0 }: {
  x: number; y: number; children: ReactNode; c?: string; size?: number; at?: number; font?: "marker" | "hand"; anchor?: "start" | "middle" | "end"; rotate?: number;
}) {
  const { on, still } = useContext(Ctx);
  return (
    <g transform={rotate ? `rotate(${rotate} ${x} ${y})` : undefined}>
    <motion.text
      x={x} y={y} fill={c} fontSize={size} textAnchor={anchor}
      style={{ fontFamily: font === "marker" ? "var(--font-marker)" : "var(--font-hand)", fontWeight: font === "hand" ? 700 : 400 }}
      initial={{ opacity: 0, scale: 0.6 }}
      animate={on || still ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.6 }}
      transition={still ? { duration: 0 } : { delay: at, type: "spring", stiffness: 320, damping: 16 }}
    >
      {children}
    </motion.text>
    </g>
  );
}
