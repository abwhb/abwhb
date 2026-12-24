import { places, type Place } from "@/content/valley";
import { autopilot, bound, closest, fly, nextIndex, start, trip, type Trip } from "./pilot";
import { makeScene, steer } from "./scene";

const keys = ["ArrowUp", "ArrowRight", "ArrowDown", "ArrowLeft", "KeyW", "KeyD", "KeyS", "KeyA"];
const STORAGE = "valley:visited:1";
export type State = {
  mode: "home" | "free" | "flying" | "visiting";
  place?: Place;
  tour: boolean;
  night: boolean;
  seen: string[];
  zoom: number;
  map: boolean;
};
export type Control = "home" | "tour" | "next" | "daylight" | "in" | "out" | "leave" | "directory" | "close";
export function explore(canvas: HTMLCanvasElement, layer: HTMLCanvasElement, publish: (s: State) => void) {
  const saved = new Set<string>();
  try {
    for (const id of JSON.parse(localStorage.getItem(STORAGE) || "[]"))
      if (places.some((o) => o.id === id)) saved.add(id);
  } catch {}
  const state: State = { mode: "home", tour: false, night: false, zoom: 1, seen: [...saved], map: false };
  const p = start(),
    pressed = new Set<string>(),
    motion = matchMedia("(prefers-reduced-motion: reduce)");
  let leg: Trip | undefined, hover: Place | undefined, hide: Place | undefined;
  let home = 1,
    focus = 0,
    zoom = 1,
    clock = 0,
    raf = 0,
    last = 0,
    waiting = 0,
    stillTime = 0,
    tourEnd = 0;
  let visible = true,
    dialog = false,
    dirty = true,
    dead = false;
  let pointer: { id: number; u: number; v: number; dx: number; dy: number; drag: boolean } | undefined;
  const scene = makeScene(canvas, layer, places, () => {
    state.map = true;
    notify();
  });
  state.map = !scene.three();
  function notify() {
    dirty = true;
    publish({ ...state });
  }
  function address(stop?: Place) {
    const hash = stop ? "#" + stop.id : "";
    if (location.hash === hash) return;
    history.replaceState(history.state, "", location.pathname + location.search + hash);
  }
  function clear() {
    pressed.clear();
    pointer = undefined;
    hover = undefined;
    layer.style.cursor = "";
  }
  function arrive(stop: Place) {
    state.place = stop;
    state.mode = "visiting";
    leg = undefined;
    waiting = 0;
    stillTime = 0;
    hide = undefined;
    if (!saved.has(stop.id)) {
      saved.add(stop.id);
      state.seen = Array.from(saved);
      try {
        localStorage.setItem(STORAGE, JSON.stringify(state.seen));
      } catch {}
    }
    p.x = stop.x;
    p.z = stop.z;
    p.vx = p.vz = 0;
    address(stop);
    notify();
  }
  function go(stop: Place, auto = false) {
    clear();
    state.place = stop;
    state.mode = "flying";
    state.tour = auto;
    leg = trip(p, stop, motion.matches);
    if (motion.matches) arrive(stop);
    else notify();
  }
  function leave() {
    if (state.mode === "free") return;
    if (state.mode === "visiting") hide = state.place;
    if (state.mode === "flying") p.vx = p.vz = 0;
    state.tour = false;
    state.mode = "free";
    leg = undefined;
    state.place = undefined;
    hover = undefined;
    stillTime = 0;
    address();
    notify();
  }
  function advance() {
    const i = state.place ? places.indexOf(state.place) : -1;
    go(places[nextIndex(i, places.length)], state.tour);
  }
  function command(a: Control | Place) {
    if (typeof a === "object") {
      go(a);
      return;
    }
    if (a === "directory" || a === "close") {
      dialog = a === "directory";
      clear();
      last = 0;
      if (dialog && state.tour) {
        state.tour = false;
        notify();
      }
      return;
    }
    if (a === "home") {
      clear();
      Object.assign(p, start());
      state.mode = "home";
      state.place = undefined;
      state.tour = false;
      state.zoom = 1;
      leg = undefined;
      hide = undefined;
      address();
    }
    if (a === "leave") leave();
    if (a === "daylight") state.night = !state.night;
    if (a === "in" || a === "out") state.zoom = bound(state.zoom + (a === "in" ? 0.2 : -0.2), 0.8, 1.6);
    if (a === "tour") {
      state.tour = !state.tour;
      waiting = 0;
      if (state.tour) {
        tourEnd = state.place ? places.indexOf(state.place) : 0;
        if (!state.place) go(places[0], true);
        else if (state.mode === "visiting") advance();
      }
    }
    if (a === "next") advance();
    notify();
  }
  function step(dt: number) {
    const axis = (i: number) => Number(pressed.has(keys[i]) || pressed.has(keys[i + 4]));
    const input = pointer?.drag
      ? steer(pointer.dx / 48, pointer.dy / 48)
      : steer(axis(1) - axis(3), axis(2) - axis(0));
    const manual = Math.hypot(input.x, input.z) > 0.05;
    if (manual) leave();
    if (state.mode === "free") {
      fly(p, input, dt);
      const n = closest(p, places);
      if (n !== hide) hide = undefined;
      stillTime = manual ? 0 : stillTime + dt;
      if (n && n !== hide && stillTime > 0.31) arrive(n);
    } else if (leg && state.place) {
      if (autopilot(p, leg, dt)) arrive(state.place);
    } else if (state.tour && state.place) {
      waiting += dt;
      if (waiting >= 6.3) {
        if (nextIndex(places.indexOf(state.place), places.length) === tourEnd) {
          state.tour = false;
          notify();
        } else advance();
      }
    }
    const blend = motion.matches ? 1 : 1 - Math.exp(-dt * 5.5);
    home += (Number(state.mode === "home") - home) * blend;
    focus += (Number(state.mode === "visiting") - focus) * blend;
    zoom += (state.zoom - zoom) * blend;
  }
  function frame(ts: number) {
    if (dead) return;
    raf = requestAnimationFrame(frame);
    if (!visible || document.hidden || dialog) {
      last = 0;
      return;
    }
    const busy = pointer?.drag || pressed.size > 0 || state.mode === "flying" || state.mode === "free";
    const elapsed = last ? ts - last : 0;
    if (last && elapsed < (busy ? 15 : 32) && !dirty) return;
    last = ts;
    const dt = Math.min(elapsed / 1000, 0.15);
    clock += dt;
    step(dt);
    if (!dirty && motion.matches && !busy) return;
    scene.draw(p, clock, motion.matches, state.night, home, focus, zoom, hover, leg ? state.place : undefined);
    dirty = false;
  }
  const abort = new AbortController(),
    opt = { signal: abort.signal };
  function key(e: KeyboardEvent) {
    if (e.type === "keyup") {
      pressed.delete(e.code);
      return;
    }
    if (dialog || !visible || e.metaKey || e.ctrlKey || e.altKey) return;
    if (keys.includes(e.code)) {
      e.preventDefault();
      pressed.add(e.code);
      hover = undefined;
    } else if (e.key === "+" || e.key === "=") command("in");
    else if (e.key === "-") command("out");
    else if (e.key === "Escape") command("leave");
  }
  function hit(e: PointerEvent) {
    const r = layer.getBoundingClientRect();
    return scene.hit(e.clientX - r.left, e.clientY - r.top);
  }
  layer.addEventListener(
    "pointerdown",
    (e) => {
      if (e.button !== 0 || pointer) return;
      layer.setPointerCapture(e.pointerId);
      pointer = { id: e.pointerId, u: e.clientX, v: e.clientY, dx: 0, dy: 0, drag: false };
    },
    opt,
  );
  layer.addEventListener(
    "pointermove",
    (e) => {
      if (pointer?.id === e.pointerId) {
        pointer.dx = e.clientX - pointer.u;
        pointer.dy = e.clientY - pointer.v;
        if (Math.hypot(pointer.dx, pointer.dy) > 7) {
          pointer.drag = true;
          hover = undefined;
          layer.style.cursor = "grabbing";
        }
      } else if (e.pointerType === "mouse") {
        hover = hit(e);
        layer.style.cursor = hover ? "pointer" : "grab";
      }
      dirty = true;
    },
    opt,
  );
  layer.addEventListener(
    "pointerup",
    (e) => {
      if (pointer?.id !== e.pointerId) return;
      const tap = !pointer.drag;
      pointer = undefined;
      layer.style.cursor = "";
      if (tap) {
        const dest = hit(e);
        if (dest) {
          window.scrollTo({ top: 0, behavior: "instant" });
          go(dest);
        } else if (state.mode !== "home") leave();
      }
    },
    opt,
  );
  for (const ev of ["pointercancel", "lostpointercapture"] as const)
    layer.addEventListener(
      ev,
      (e) => {
        if (pointer?.id === e.pointerId) clear();
      },
      opt,
    );
  layer.addEventListener(
    "pointerleave",
    () => {
      hover = undefined;
      dirty = true;
    },
    opt,
  );
  layer.addEventListener("contextmenu", (e) => e.preventDefault(), opt);
  function deepLink() {
    const dest = places.find((c) => "#" + c.id === location.hash);
    if (dest) {
      window.scrollTo({ top: 0, behavior: "instant" });
      go(dest);
    } else if (!location.hash) command("home");
  }
  const size = new ResizeObserver(() => (dirty = true));
  size.observe(layer);
  const obs = new IntersectionObserver(
    ([e]) => {
      visible = e.intersectionRatio > 0.47;
      if (!visible) clear();
      dirty = true;
    },
    { threshold: [0, 0.47, 1] },
  );
  obs.observe(layer);
  window.addEventListener("hashchange", deepLink, opt);
  window.addEventListener("blur", clear, opt);
  window.addEventListener("keydown", key, opt);
  window.addEventListener("keyup", key, opt);
  motion.addEventListener("change", () => (dirty = true), opt);
  deepLink();
  notify();
  raf = requestAnimationFrame(frame);
  return {
    command,
    dispose() {
      dead = true;
      cancelAnimationFrame(raf);
      abort.abort();
      size.disconnect();
      obs.disconnect();
      scene.dispose();
    },
  };
}
