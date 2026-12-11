"use client";
import { useEffect, useRef } from "react";
import { useReducedMotion } from "motion/react";
import { ME } from "@/content/profile";

/** Whack Your AI Agent: mounts the canvas game (lib/whack/game.ts) with the notebook's fonts. */
export function WhackAgent() {
  const ref = useRef<HTMLDivElement>(null);
  const still = useReducedMotion();
  useEffect(() => {
    let destroy: (() => void) | undefined;
    let cancelled = false;
    import("@/lib/whack/game").then(({ mountWhack }) => {
      if (cancelled || !ref.current) return;
      const css = getComputedStyle(document.documentElement);
      destroy = mountWhack(ref.current, {
        markerFont: css.getPropertyValue("--font-marker").trim() || undefined,
        handFont: css.getPropertyValue("--font-hand").trim() || undefined,
        assets: "/games/whack/", // music, sound effects and card art
        name: "Abdul Wahab",
        handle: ME.handle,
        xHandle: ME.xHandle,
        showTitle: false, // the page has the <h1>
        footer: false, // credits are on the page
        soundButton: false, // the page's top bar has the mute button (MuteButton)
        fitParent: true, // fill the game screen, not the window
        reducedMotion: Boolean(still),
      });
    });
    return () => { cancelled = true; destroy?.(); };
  }, [still]);
  return <div ref={ref} className="whack" />;
}
