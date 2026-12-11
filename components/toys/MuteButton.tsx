"use client";
import { useEffect, useState } from "react";

/** The game's mute switch, for the page's top bar. Talks to lib/whack/game.ts with "wya:mute" / "wya:state" events. */
export function MuteButton() {
  const [muted, setMuted] = useState(false);
  useEffect(() => {
    try { setMuted(localStorage.getItem("wya-mute") === "on"); } catch {}
    const onState = (e: Event) => setMuted(Boolean((e as CustomEvent<{ muted: boolean }>).detail?.muted));
    window.addEventListener("wya:state", onState);
    return () => window.removeEventListener("wya:state", onState);
  }, []);
  return (
    <button type="button" className={`arcade-mute ${muted ? "on" : ""}`} aria-pressed={muted}
      aria-label={muted ? "Unmute the game" : "Mute the game"} title={muted ? "Unmute (M)" : "Mute (M)"}
      onClick={() => window.dispatchEvent(new CustomEvent("wya:mute", { detail: { muted: !muted } }))}>
      <svg viewBox="0 0 32 28" width="26" height="23" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round">
        <path d="M3 10.5 L9 10 L16 4 L16.5 24 L9 18.5 L3.5 18 Z" fill="currentColor" fillOpacity=".15" />
        {muted ? (
          <path d="M21 9.5 L29 18.5 M29 9.5 L21 18.5" />
        ) : (
          <>
            <path d="M20.5 10 C22.5 12 22.5 16 20.5 18" />
            <path d="M24 6.5 C28 10.5 28 17.5 24 21.5" />
          </>
        )}
      </svg>
      <span className="arcade-mute-label">{muted ? "unmute" : "mute"}</span>
    </button>
  );
}
