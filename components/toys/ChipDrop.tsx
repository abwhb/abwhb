"use client";

import { useEffect, useRef, useState } from "react";
import { CHIP } from "@/content/games";
import { startFlight, stepFlight } from "@/lib/chip/flight";
import type { Drop } from "@/lib/chip/city/screen";

type Mode = "menu" | "playing" | "paused" | "lost" | "won";
type Action = "timed" | "practice" | "pause" | "resume" | "menu" | "switch";
const bestKey = (night: boolean) => (night ? "chip-drop:night-best" : "chip-drop:best");
const directions = ["ArrowUp", "ArrowRight", "ArrowDown", "ArrowLeft", "KeyW", "KeyD", "KeyS", "KeyA"];
const initial = {
  mode: "menu" as Mode,
  ready: false,
  best: 0,
  score: 0,
  delivered: 0,
  clock: 45,
  night: false,
  timed: true,
  boosted: false,
  moved: false,
  record: false,
  three: false,
};

export function ChipDrop() {
  const stage = useRef<HTMLDivElement>(null);
  const surface = useRef<HTMLCanvasElement>(null);
  const overlay = useRef<HTMLCanvasElement>(null);
  const action = useRef<(a: Action) => void>(() => {});
  const [ui, setUI] = useState(initial);
  const [failed, setFailed] = useState(false);
  useEffect(() => {
    const root = stage.current!,
      canvas = surface.current!,
      layer = overlay.current!;
    let disposed = false,
      cleanup = () => {};
    import("@/lib/chip/city/screen")
      .then(({ screen, steer }) => {
        if (disposed) return;
        let sim = startFlight(CHIP.stops, true),
          mode: Mode = "menu";
        let now = 0,
          last = 0,
          raf = 0,
          best = 0,
          moved = false,
          record = false,
          visible = true;
        let pointer: { id: number; x: number; y: number } | undefined;
        let drop: Drop | undefined;
        const keys = new Set<string>();
        const reduced = matchMedia("(prefers-reduced-motion: reduce)");
        const view = screen(canvas, layer, () => {
          if (mode === "playing") send("pause");
          else refresh();
        });
        function loadScore() {
          best = 0;
          try {
            best = Number(localStorage.getItem(bestKey(sim.night))) || 0;
          } catch {}
        }
        loadScore();
        let snapshot = initial;
        function publish() {
          const next = {
            mode,
            ready: true,
            best,
            score: sim.score,
            delivered: sim.delivered,
            timed: sim.timed,
            night: sim.night,
            clock: sim.timed
              ? mode === "won"
                ? Math.floor(sim.timeLeft * 10) / 10
                : Math.ceil(sim.timeLeft)
              : Math.floor(sim.elapsed),
            boosted: sim.boost > 0,
            moved,
            record,
            three: view.is3D(),
          };
          if ((Object.keys(next) as (keyof typeof next)[]).some((k) => snapshot[k] !== next[k])) {
            snapshot = next;
            setUI(snapshot);
          }
        }
        function update(dt: number) {
          const axis = (i: number) => Number(keys.has(directions[i]) || keys.has(directions[i + 4]));
          const input = pointer ? steer(pointer.x, pointer.y) : steer(axis(1) - axis(3), axis(2) - axis(0));
          if (input.x || input.z) moved = true;
          if (drop) {
            drop.age += dt;
            if (drop.age > 1) drop = undefined;
          }
          const count = sim.delivered;
          stepFlight(sim, input, dt);
          if (sim.delivered > count) drop = { ...sim.route[count], age: 0 };
          if (sim.status !== "playing") {
            mode = sim.status;
            if (sim.timed && sim.score > best) {
              record = true;
              best = sim.score;
              try {
                localStorage.setItem(bestKey(sim.night), String(best));
              } catch {}
            }
            keys.clear();
            pointer = undefined;
          }
        }
        function draw() {
          view.draw(sim, mode === "menu", now, reduced.matches, drop);
          publish();
        }
        function loop(ts: number) {
          if (disposed || !visible || document.hidden) return;
          const playing = mode === "playing";
          if (!playing && (mode !== "menu" || reduced.matches || !view.is3D())) return;
          const ms = last ? ts - last : 0;
          if (!last || ms >= (playing ? 15 : 40)) {
            last = ts;
            const dt = Math.min(ms / 1000, 0.25);
            now += dt;
            if (playing) update(dt);
            draw();
          }
          raf = requestAnimationFrame(loop);
        }
        function refresh() {
          cancelAnimationFrame(raf);
          last = 0;
          draw();
          raf = requestAnimationFrame(loop);
        }
        function send(a: Action) {
          pointer = undefined;
          keys.clear();
          if (a === "pause" && mode === "playing") mode = "paused";
          if (a === "resume" && mode === "paused") mode = "playing";
          if (a === "menu" || a === "switch" || a === "timed" || a === "practice") {
            const night = a === "switch" ? !sim.night : sim.night;
            sim = startFlight(night ? CHIP.nightStops : CHIP.stops, a !== "practice", night);
            loadScore();
            mode = a === "menu" || a === "switch" ? "menu" : "playing";
            drop = undefined;
            moved = false;
            record = false;
          }
          if (mode === "playing") {
            layer.focus({ preventScroll: true });
            if (window.scrollY > 2) window.scrollTo({ top: 0, behavior: "instant" });
          }
          refresh();
        }
        action.current = send;
        const pause = () => {
          if (mode === "playing") send("pause");
        };
        const visibility = () => {
          if (document.hidden) pause();
          else refresh();
        };
        const keyboard = (e: KeyboardEvent) => {
          if (e.type === "keyup") {
            keys.delete(e.code);
            return;
          }
          if (e.metaKey || e.altKey || e.ctrlKey) return;
          if (
            (e.code === "Escape" || e.code === "KeyP") &&
            !e.repeat &&
            (mode === "playing" || mode === "paused")
          ) {
            e.preventDefault();
            send(mode === "playing" ? "pause" : "resume");
            return;
          }
          if (mode !== "playing" || !directions.includes(e.code)) return;
          e.preventDefault();
          keys.add(e.code);
        };
        function position(e: PointerEvent) {
          const r = layer.getBoundingClientRect();
          const dx = e.clientX - r.left - r.width / 2,
            dy = e.clientY - r.top - r.height / 2;
          const scale = Math.hypot(dx, dy) < 9 ? 0 : 1 / 42;
          pointer = { id: e.pointerId, x: dx * scale, y: dy * scale };
        }
        function start(e: PointerEvent) {
          if (mode !== "playing" || e.button !== 0 || pointer) return;
          layer.setPointerCapture(e.pointerId);
          position(e);
        }
        function move(e: PointerEvent) {
          if (pointer?.id === e.pointerId) position(e);
        }
        function end(e: PointerEvent) {
          if (pointer?.id === e.pointerId) pointer = undefined;
        }
        const listener = new AbortController(),
          options = { signal: listener.signal };
        window.addEventListener("keydown", keyboard, options);
        window.addEventListener("keyup", keyboard, options);
        window.addEventListener("blur", pause, options);
        document.addEventListener("visibilitychange", visibility, options);
        reduced.addEventListener("change", refresh, options);
        layer.addEventListener("pointerdown", start, options);
        layer.addEventListener("pointermove", move, options);
        for (const event of ["pointercancel", "pointerup", "lostpointercapture"] as const)
          layer.addEventListener(event, end, options);
        layer.addEventListener("contextmenu", (e) => e.preventDefault(), options);
        root
          .closest("section")
          ?.querySelector('a[href="#how-to-play"]')
          ?.addEventListener("click", pause, options);
        const size = new ResizeObserver(refresh);
        size.observe(root);
        const seen = new IntersectionObserver(
          ([entry]) => {
            visible = entry.intersectionRatio > 0.5;
            if (!visible) pause();
            else refresh();
          },
          { threshold: [0, 0.5, 1] },
        );
        seen.observe(root);
        refresh();
        cleanup = () => {
          cancelAnimationFrame(raf);
          listener.abort();
          size.disconnect();
          seen.disconnect();
          view.destroy();
          action.current = () => {};
        };
      })
      .catch(() => {
        if (!disposed) setFailed(true);
      });
    return () => {
      disposed = true;
      cleanup();
    };
  }, []);
  const menu = ui.mode === "menu",
    paused = ui.mode === "paused",
    won = ui.mode === "won";
  const next = (ui.night ? CHIP.nightStops : CHIP.stops)[ui.delivered];
  const button = (label: string, command: Action, main = false) => (
    <button
      className={main ? "cd-main" : "cd-alt"}
      disabled={!ui.ready}
      onClick={() => action.current(command)}
    >
      {label}
    </button>
  );
  return (
    <div
      ref={stage}
      className="cd"
      data-mode={ui.mode}
      data-night={ui.night}
      data-renderer={!ui.ready ? "loading" : ui.three ? "3d" : "map"}
    >
      <canvas ref={surface} aria-hidden="true" className="cd-city" />
      <canvas
        ref={overlay}
        className="cd-controls"
        tabIndex={-1}
        aria-label="Flight controls. Use arrow keys or hold in the direction of the green ring. P to pause."
      />
      {menu ? (
        <div className="cd-note">
          <span className="cd-tape" />
          <div className="cd-label">
            <span>{ui.best > 0 ? "Best · " + ui.best + " pts" : ui.night ? "NIGHT RUN" : "DAY RUN"}</span>
            <button disabled={!ui.ready} className="cd-shift" onClick={() => action.current("switch")}>
              <span aria-hidden="true">{ui.night ? "☀" : "☾"}</span> {ui.night ? "Day run" : "Night run"}
            </button>
          </div>
          <h2>
            CHIP <span>DROP</span>
          </h2>
          <p>Five rooftops. {ui.night ? 30 : 45} seconds.</p>
          <p className="cd-how">
            <span className="cd-keys">WASD or arrows to fly.</span> Hold to steer.
          </p>
          <div className="cd-actions">
            {failed ? (
              <a className="cd-main" href={CHIP.path}>
                Retry load
              </a>
            ) : (
              button(ui.ready ? "Fly now →" : "Loading…", "timed", true)
            )}
            {button("Practice", "practice")}
          </div>
        </div>
      ) : ui.mode === "playing" ? (
        <>
          <div className="cd-hud">
            <div className="cd-slip">
              <span className="cd-heading">
                {ui.delivered}/5 <span aria-hidden="true">→</span>
              </span>
              <strong aria-live="polite">{next?.name}</strong>
            </div>
            <div className="cd-slip cd-clock" data-late={ui.timed && ui.clock <= 10}>
              <b>{ui.timed ? ui.clock + "s" : "∞"}</b>
              <span>{ui.score} pts</span>
            </div>
            <button className="cd-pause" aria-label="Pause flight" onClick={() => action.current("pause")}>
              <i />
              <i />
            </button>
          </div>
          {(!ui.moved || ui.boosted) && (
            <div className="cd-tip">
              {ui.boosted ? (
                "⚡ Boost  +25"
              ) : (
                <>
                  <span className="cd-keys">Arrow keys or </span>hold toward the green ring
                </>
              )}
            </div>
          )}
        </>
      ) : (
        <div className="cd-scrim">
          {won && (
            <div aria-hidden="true" className="cd-celebrate">
              {Array.from({ length: 32 }, (_, i) => (
                <i
                  key={i}
                  style={{
                    left: ((i * 17) % 101) + "%",
                    animationDelay: ((i * 31) % 69) / 100 + "s",
                    animationDuration: 1.2 + ((i * 71) % 85) / 100 + "s",
                  }}
                />
              ))}
            </div>
          )}
          <div className="cd-note cd-result">
            <span className="cd-tape" />
            <div className="cd-label">
              <span>{ui.timed ? (ui.night ? "NIGHT RUN" : "DAY RUN") : "PRACTICE"}</span>
              <b>{ui.delivered}/5</b>
            </div>
            <h2 aria-live="polite">{paused ? "PAUSED" : won ? "DELIVERED!" : "TIME’S UP"}</h2>
            <p>
              {ui.score} pts · {ui.timed ? ui.clock + "s left" : ui.clock + "s in flight"}
            </p>
            <p className="cd-how">
              {paused
                ? "Next stop · " + next?.name
                : ui.record
                  ? "New personal best!"
                  : ui.timed
                    ? "Best · " + ui.best + " pts"
                    : "Ready to race the clock?"}
            </p>
            <div className="cd-actions">
              {paused
                ? button("Resume", "resume", true)
                : button(ui.timed ? "Fly again" : "Race now", "timed", true)}
              {button("Main menu", "menu")}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
