"use client";
import { useRef, type ReactNode } from "react";
import { motion, useInView, useReducedMotion } from "motion/react";
import { ellipse, scribble, line } from "@/lib/sketch";

function useOn(amount = 0.3) {
  const ref = useRef<HTMLSpanElement>(null);
  const on = useInView(ref, { once: true, amount });
  const still = !!useReducedMotion();
  return { ref, on: on || still, still };
}

/** Yellow highlighter that sweeps in behind the words (wraps across lines). */
export function Hl({ children, delay = 0.15, color = "var(--yel)" }: { children: ReactNode; delay?: number; color?: string }) {
  const { ref, on, still } = useOn();
  return (
    <motion.span
      ref={ref} className="hl"
      style={{ backgroundImage: `linear-gradient(${color}, ${color})` }}
      initial={{ backgroundSize: "0% 62%" }}
      animate={{ backgroundSize: on ? "100% 62%" : "0% 62%" }}
      transition={still ? { duration: 0 } : { duration: 0.6, delay, ease: [0.6, 0, 0.2, 1] }}
    >
      {children}
    </motion.span>
  );
}

type MarkKind = "circle" | "underline" | "scribble" | "strike" | "box";
const D: Record<MarkKind, string> = {
  circle: ellipse(50, 20, 49, 19, 1.15, -2),
  underline: line(1, 36, 99, 33, 1.2),
  scribble: scribble(1, 32, 98, 3),
  strike: line(0, 22, 100, 18, 1),
  box: `${line(0, 2, 100, 0)} ${line(100, 0, 99, 40)} ${line(99, 40, 1, 39)} ${line(1, 39, 0, 2)}`,
};

/** Pen mark around / under inline text, drawn when visible. */
export function Mark({ children, kind = "circle", color = "var(--red)", delay = 0.2, width = 2.6 }: {
  children: ReactNode; kind?: MarkKind; color?: string; delay?: number; width?: number;
}) {
  const { ref, on, still } = useOn();
  return (
    <span ref={ref} className={`mark mark-${kind}`}>
      {children}
      {kind === "circle" || kind === "box" ? (
        <svg viewBox="0 0 100 40" preserveAspectRatio="none" aria-hidden fill="none">
          <motion.path
            d={D[kind]} stroke={color} strokeWidth={width} vectorEffect="non-scaling-stroke" strokeLinecap="round"
            initial={{ pathLength: 0 }} animate={{ pathLength: on ? 1 : 0 }}
            transition={still ? { duration: 0 } : { duration: 0.75, delay, ease: [0.5, 0, 0.3, 1] }}
          />
        </svg>
      ) : (
        // straight-ish marks: reveal with a sweep (dash-drawing glitches with non-scaling strokes)
        <motion.svg
          viewBox="0 0 100 40" preserveAspectRatio="none" aria-hidden fill="none"
          initial={{ clipPath: "inset(0% 100% 0% 0%)" }} animate={{ clipPath: on ? "inset(0% 0% 0% 0%)" : "inset(0% 100% 0% 0%)" }}
          transition={still ? { duration: 0 } : { duration: kind === "scribble" ? 0.6 : 0.5, delay, ease: [0.5, 0, 0.3, 1] }}
        >
          <path d={D[kind]} stroke={color} strokeWidth={width} vectorEffect="non-scaling-stroke" strokeLinecap="round" />
        </motion.svg>
      )}
    </span>
  );
}

/** A line of text that writes itself in left to right. */
export function Write({ children, delay = 0, dur = 0.9, as: Tag = "span", className }: {
  children: ReactNode; delay?: number; dur?: number; as?: "span" | "div" | "h1" | "h2" | "p"; className?: string;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const on = useInView(ref, { once: true, amount: 0.5 });
  const still = !!useReducedMotion();
  const M = motion[Tag] as typeof motion.div;
  // observe a plain wrapper: a clipped element can look "not visible" to IntersectionObserver
  return (
    <span ref={ref} className="write-wrap">
      <M
        className={`write ${className ?? ""}`}
        initial={{ clipPath: "inset(0% 100% 0% 0%)" }}
        animate={{ clipPath: on || still ? "inset(0% 0% 0% 0%)" : "inset(0% 100% 0% 0%)" }}
        transition={still ? { duration: 0 } : { duration: dur, delay, ease: [0.3, 0, 0.4, 1] }}
      >
        {children}
      </M>
    </span>
  );
}
