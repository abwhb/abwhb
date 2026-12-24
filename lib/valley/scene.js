import { makeCity } from "../chip/city/render.js";
import { roof } from "../chip/city/roofs.js";
import skyline from "../chip/city/valley.json";
import { frame, cs, sn, sinE, cosE, height } from "../chip/city/view.js";

export function steer(x, y) {
  y /= sinE;
  const m = Math.max(1, Math.hypot(x, y));
  return { x: (x * cs + y * sn) / m, z: (y * cs - x * sn) / m };
}
const mix = (a, b, t) => a + (b - a) * t;
const offset = (p, u, v) => ({ x: p.x + cs * u + (sn * v) / sinE, z: p.z - sn * u + (cs * v) / sinE });
function camera(w, h, p, home, focus, zoom) {
  const intro = frame(w, h, p, true),
    wide = w / h > 1.12;
  if (!wide && h < 605) {
    const adjusted = offset(intro, 0, (-0.08 * h) / intro.px);
    Object.assign(intro, adjusted);
    intro.pilot = offset(intro.pilot, 0, (-0.055 * h) / intro.px);
  }
  const normal = Math.min(91, Math.max(37, (46 * w) / h)),
    close = Math.min(53, Math.max(24, (27 * w) / h));
  const span = mix(mix(normal, close, focus), intro.span, home) / zoom;
  const px = w / span;
  // Shift the destination above the postcard on a phone and to its right on desktop.
  const look = offset(p, wide ? -span * 0.12 * focus : 0, (focus * (wide ? 0.065 : 0.156) * h) / px);
  const target = { x: mix(look.x, intro.x, home), z: mix(look.z, intro.z, home) };
  const y = mix(mix(9, 4.5, focus), intro.y, home);
  const project = (o, level = height) => {
    const dx = o.x - target.x,
      dz = o.z - target.z;
    return [w / 2 + px * (cs * dx - sn * dz), h / 2 + px * ((sn * dx + cs * dz) * sinE - (level - y) * cosE)];
  };
  const perched = offset(p, -6.3 * focus, 1.35 * focus);
  const pilot = { x: mix(perched.x, intro.pilot.x, home), z: mix(perched.z, intro.pilot.z, home) };
  const size = mix(
    mix(Math.max(1.2, 14 / px), 1.05, focus),
    Math.min(3.5, intro.span * (wide ? 0.042 : 0.063)),
    home,
  );
  return { ...target, y, px, w, h, pilot, span, project, size, menu: home > 0.99 };
}
function pin(g, x, y, text, selected) {
  g.font = "bold 14px system-ui,sans-serif";
  const width = g.measureText(text).width + 28;
  g.fillStyle = selected ? "#ffde3c" : "#fff7de";
  g.strokeStyle = "#222";
  g.lineWidth = 2;
  g.beginPath();
  g.roundRect(x - width / 2, y - 29, width, 30, 8);
  g.fill();
  g.stroke();
  g.fillStyle = "#222";
  g.textAlign = "center";
  g.fillText(text, x, y - 9);
}
function drawMap(g, v, places, night) {
  g.fillStyle = night ? "#26345d" : "#a3c5c7";
  g.fillRect(0, 0, v.w, v.h);
  for (const p of places) {
    const [x, y] = v.project(p, 4);
    g.save();
    g.translate(x, y);
    g.transform(v.px * cs, v.px * sn * sinE, -v.px * sn, v.px * cs * sinE, 0, 0);
    for (const [l, depth, color] of [
      [9, 8, "#f8ecd1"],
      [8, 7, "#9bbc6f"],
      [6.5, 5, "#d9d4bf"],
    ]) {
      g.fillStyle = color;
      g.strokeStyle = "#252b2a";
      g.lineWidth = 0.11;
      g.beginPath();
      g.roundRect(-l, -depth, l * 2, depth * 2, 0.62);
      g.fill();
      g.stroke();
    }
    g.restore();
    pin(g, x, y + 14, p.name, false);
  }
  const [x, y] = v.project({ x: 0, z: 0 }, 5);
  pin(g, x, y, "SILICON VALLEY", true);
  g.save();
  g.translate(...v.project(v.pilot));
  g.lineWidth = 4;
  for (const a of [-1, 1])
    for (const b of [-1, 1]) {
      g.beginPath();
      g.moveTo(0, 0);
      g.lineTo(18 * a, 18 * b);
      g.stroke();
      g.fillStyle = "#ffde3c";
      g.beginPath();
      g.arc(18 * a, 18 * b, 10, 0, Math.PI * 2);
      g.fill();
      g.stroke();
    }
  g.fillStyle = "#ffde3c";
  g.fillRect(-14, -14, 28, 28);
  g.strokeRect(-14, -14, 28, 28);
  g.fillStyle = "#222";
  g.fillRect(-7, -7, 14, 14);
  g.restore();
}
export function makeScene(canvas, overlay, places, lost) {
  const g = overlay.getContext("2d");
  let model, view;
  const dispose = () => {
    model?.dispose();
    model = undefined;
  };
  function fallback(e) {
    e?.preventDefault();
    dispose();
    canvas.hidden = true;
    lost();
  }
  canvas.addEventListener("webglcontextlost", fallback);
  try {
    if (canvas.getContext("webgl2", { antialias: true, alpha: false }))
      model = makeCity(canvas, { places, roof, skyline });
  } catch (e) {
    console.warn("Using the drawn valley map.", e);
    dispose();
  }
  const hit = (x, y) => {
    if (!view) return;
    let closest,
      dist = Infinity;
    for (const p of places) {
      const [u, v] = view.project(p, 4);
      const dx = (x - u) / view.px,
        dz = (y - v) / (view.px * sinE);
      const d = Math.hypot(dx * cs + dz * sn, (dz * cs - dx * sn) * 1.13);
      if (d < 9.25 && d < dist) {
        closest = p;
        dist = d;
      }
    }
    return closest;
  };
  function draw(p, t, still, night, home, focus, zoom, hover, going) {
    const w = overlay.clientWidth,
      h = overlay.clientHeight;
    if (!w || !h) return;
    const dpr = Math.min(2, devicePixelRatio || 1);
    const width = Math.round(w * dpr),
      high = Math.round(h * dpr);
    if (overlay.width !== width || overlay.height !== high) {
      overlay.width = width;
      overlay.height = high;
    }
    g.setTransform(dpr, 0, 0, dpr, 0, 0);
    g.clearRect(0, 0, w, h);
    view = camera(w, h, p, home, focus, zoom);
    if (model) model.draw(view, { ...p, night, dwell: 0, boost: 0 }, t, still);
    else drawMap(g, view, places, night);
    const marker = going || hover;
    if (marker) {
      const [x, y] = view.project(marker, 6.5);
      if (x > 0 && x < w && y > 5 && y < h) {
        pin(g, Math.min(w - 85, Math.max(85, x)), Math.max(46, y - 14), marker.name, true);
        g.lineWidth = 2;
        g.beginPath();
        g.arc(x, y, 6, 0, Math.PI * 2);
        g.fillStyle = "#ffde3c";
        g.fill();
        g.stroke();
      }
    }
  }
  return {
    draw,
    hit,
    three: () => !!model,
    dispose() {
      canvas.removeEventListener("webglcontextlost", fallback);
      dispose();
    },
  };
}
