"use client";
import { useEffect, useRef, useState } from "react";
import { places, type Place } from "@/content/valley";
import type { Control, State } from "@/lib/valley/explorer";

function MapIcon() {
  return (
    <svg
      width="23"
      height="23"
      viewBox="0 0 24 24"
      aria-hidden="true"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.9"
      strokeLinejoin="round"
    >
      <path d="M2 5 9 2l6 3 7-3v17l-7 3-6-3-7 3zM9 2v17m6-14v17" />
    </svg>
  );
}
function Light({ dark }: { dark: boolean }) {
  return (
    <svg
      width="23"
      height="23"
      viewBox="0 0 24 24"
      aria-hidden="true"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {dark ? (
        <>
          <circle cx="12" cy="12" r="5" fill="var(--yel)" />
          <path d="M12 1v2m0 18v2M1 12h2m18 0h2M4 4l1.7 1.7m12.6 12.6L20 20M4 20l1.7-1.7m12.6-12.6L20 4" />
        </>
      ) : (
        <path fill="var(--yel)" d="M20.8 14A9 9 0 0 1 10 3.2 9.1 9.1 0 1 0 20.8 14Z" />
      )}
    </svg>
  );
}
export function Valley() {
  const base = useRef<HTMLCanvasElement>(null),
    controls = useRef<HTMLCanvasElement>(null);
  const directory = useRef<HTMLDialogElement>(null);
  const send = useRef<(a: Control | Place) => void>(() => {});
  const [s, set] = useState<State>(),
    [failed, fail] = useState(false),
    [q, query] = useState("");
  useEffect(() => {
    let gone = false,
      cleanup = () => {};
    import("@/lib/valley/explorer")
      .then(({ explore }) => {
        if (gone) return;
        const experience = explore(base.current!, controls.current!, set);
        send.current = experience.command;
        cleanup = experience.dispose;
      })
      .catch(() => {
        if (!gone) fail(true);
      });
    return () => {
      gone = true;
      cleanup();
    };
  }, []);
  const chosen = s?.place,
    travel = s?.mode === "flying",
    visiting = s?.mode === "visiting",
    atHome = !s || s.mode === "home";
  const results = places.filter((p) =>
    [p.name, p.model, p.id, p.topic].join(" ").toLowerCase().includes(q.toLowerCase().trim()),
  );
  const show = () => {
    query("");
    send.current("directory");
    directory.current?.showModal();
  };
  const select = (p: Place) => {
    directory.current?.close();
    send.current(p);
    controls.current?.focus({ preventScroll: true });
  };
  const toggle = (
    <button className="sv-action" disabled={!s} onClick={() => send.current("tour")}>
      {s?.tour ? "Pause tour" : atHome ? "Tour all 30 →" : "Start tour"}
    </button>
  );
  return (
    <div
      className="sv"
      data-mode={s?.mode || "loading"}
      data-scene={s ? (s.map ? "map" : "3d") : "loading"}
      data-stop={chosen?.id}
    >
      <canvas className="sv-base" ref={base} aria-hidden="true" />
      <canvas
        className="sv-touch"
        ref={controls}
        tabIndex={0}
        aria-label="Explore with WASD or arrow keys. Drag to fly. Tap a company to visit."
      />
      <div className="sv-tools">
        <button className="sv-browse" disabled={!s} onClick={show}>
          <MapIcon />
          Companies <span>{s?.seen.length || 0}/30</span>
        </button>
        <button
          aria-label={s?.night ? "Switch to day" : "Switch to night"}
          disabled={!s}
          onClick={() => send.current("daylight")}
        >
          <Light dark={!!s?.night} />
        </button>
      </div>
      <div className="sv-zoom">
        {(!atHome || s?.zoom !== 1) && s && (
          <button aria-label="Return to the city center" title="City center" onClick={() => send.current("home")}>
            <svg
              width="22"
              height="22"
              aria-hidden="true"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinejoin="round"
            >
              <path d="M2 11 12 2l10 9m-3-2v12h-5v-7h-4v7H5V9" />
            </svg>
          </button>
        )}
        <button aria-label="Zoom in" disabled={!s || s.zoom >= 1.59} onClick={() => send.current("in")}>
          +
        </button>
        <button aria-label="Zoom out" disabled={!s || s.zoom <= 0.81} onClick={() => send.current("out")}>
          −
        </button>
      </div>
      {atHome ? (
        <article className="sv-card sv-start">
          <div className="sv-line">
            <span>PIP · YOUR AI GUIDE</span>
            <b>✦</b>
          </div>
          <h2>
            WHERE TO<span>?</span>
          </h2>
          <p>
            {failed
              ? "The city couldn’t load."
              : s
                ? "Tap a building or drag to fly. I’ll show you around."
                : "Warming up the propellers…"}
          </p>
          {failed ? (
            <a href="/play/silicon-valley">Reload the city</a>
          ) : (
            <div className="sv-actions">
              {toggle}
              <button className="sv-link" disabled={!s} onClick={show}>
                Pick a stop
              </button>
            </div>
          )}
        </article>
      ) : visiting && chosen ? (
        <article className="sv-card sv-note" key={chosen.id} aria-live="polite">
          <div className="sv-line">
            <span>{chosen.topic}</span>
            <button aria-label="Close field note" onClick={() => send.current("leave")}>
              ×
            </button>
          </div>
          <h2>{chosen.name}</h2>
          <p>{chosen.note}</p>
          <div className="sv-actions">
            <button className="sv-action" onClick={() => send.current("next")}>
              Next stop →
            </button>
            <button className="sv-link" onClick={() => send.current("tour")}>
              {s.tour ? "Pause tour" : "Start tour"}
            </button>
          </div>
          {s.tour && <div className="sv-progress" />}
        </article>
      ) : (
        <div className="sv-flight">
          <span aria-live="polite">{travel ? "Flying to " + chosen?.name : "Free flight"}</span>
          <button onClick={() => send.current(travel ? "leave" : "tour")}>
            {travel ? "Stop" : "Tour all 30 →"}
          </button>
        </div>
      )}
      <dialog
        className="sv-book"
        ref={directory}
        aria-labelledby="sv-dir"
        onClose={() => send.current("close")}
        onClick={(e) => {
          if (e.target === directory.current) directory.current.close();
        }}
      >
        <div className="sv-sheet">
          <div className="sv-top">
            <h2 id="sv-dir">COMPANIES</h2>
            <button aria-label="Close companies" onClick={() => directory.current?.close()}>
              ×
            </button>
          </div>
          <div className="sv-find">
            <input
              type="search"
              value={q}
              onChange={(e) => query(e.target.value)}
              placeholder="Find a company or product"
              aria-label="Find a company or product"
              onKeyDown={(e) => {
                if (e.key === "Enter" && results.length) select(results[0]);
              }}
            />
            <span>{s?.seen.length}/30 visited</span>
          </div>
          <div className="sv-list">
            {results.map((p) => (
              <button key={p.id} data-company={p.id} onClick={() => select(p)}>
                <span className="sv-n">
                  {s?.seen.includes(p.id) ? (
                    <b aria-label="Visited">✓</b>
                  ) : (
                    String(places.indexOf(p) + 1).padStart(2, "0")
                  )}
                </span>
                <span>
                  <strong>{p.name}</strong>
                  <small>{p.topic}</small>
                </span>
                <span className="sv-arrow" aria-hidden="true">
                  ↗
                </span>
              </button>
            ))}
            {!results.length && (
              <p>
                No stop by that name.{" "}
                <button className="sv-link" onClick={() => query("")}>
                  Show all 30
                </button>
              </p>
            )}
          </div>
        </div>
      </dialog>
    </div>
  );
}
