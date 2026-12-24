import { frame, cs, sn, sinE } from "./view.js";
import { makeCity } from "./render.js";

const ink = "#222",
  paper = "#fffcf0",
  yellow = "#ffde3c",
  mint = "#62ffc2",
  tau = Math.PI * 2;
const clamp = (v, min, max) => Math.max(min, Math.min(v, max));
function fill(g, color, line = ink, stroke = 2) {
  if (color) {
    g.fillStyle = color;
    g.fill();
  }
  if (line) {
    g.lineWidth = stroke;
    g.strokeStyle = line;
    g.stroke();
  }
}
function disc(g, x, y, r, color, line = ink, stroke = 2, aspect = 1) {
  g.beginPath();
  g.ellipse(x, y, r, r * aspect, 0, 0, tau);
  fill(g, color, line, stroke);
}
function path(g, points, color, line, width = 2) {
  g.beginPath();
  for (const [x, y] of points) g.lineTo(x, y);
  if (color) g.closePath();
  fill(g, color, line, width);
}
function label(g, text, x, y, bg, fg = ink, size = 15) {
  g.save();
  g.translate(x, y);
  g.font = "bold " + size + "px system-ui, sans-serif";
  g.textAlign = "center";
  g.textBaseline = "middle";
  const w = g.measureText(text).width + 20,
    h = size + 13;
  g.beginPath();
  g.roundRect(-w / 2, -h / 2, w, h, 8);
  fill(g, bg);
  g.fillStyle = fg;
  g.fillText(text, 0, 0);
  g.restore();
}

// Low-power map mode stays playable if the browser doesn't offer WebGL2.
function blueprint(g, v, s) {
  if (v.menu) return;
  const { w, h, project, px } = v;
  g.fillStyle = s.night ? "#27304d" : "#bed4e5";
  g.fillRect(0, 0, w, h);
  for (let x = -77; x <= 77; x += 22)
    for (let z = -80; z <= 100; z += 20) {
      const [u, b] = project({ x, z });
      if (u < -px * 17 || u > w + px * 17 || b < -px * 17 || b > h + px * 17) continue;
      g.save();
      g.translate(u, b);
      g.transform(px * cs, px * sn * sinE, -px * sn, px * cs * sinE, 0, 0);
      for (const [a, c, color] of [
        [9, 8, "#fcf7dc"],
        [8, 7, "#b9ce89"],
        [6, 4, "#ede7d4"],
      ]) {
        g.beginPath();
        g.roundRect(-a, -c, a * 2, c * 2, 0.75);
        fill(g, color, ink, 0.12);
      }
      for (const i of [-1, 1]) disc(g, 7 * i, 4, 1, "#669865", ink, 0.1);
      g.restore();
    }
  for (const stop of s.route) label(g, stop.name, ...project(stop), paper, ink, 12);
  g.save();
  g.translate(w / 2, h / 2);
  g.rotate(Math.atan2(s.vx * sn + s.vz * cs, s.vx * cs - s.vz * sn) + Math.PI / 2);
  for (const i of [-1, 1])
    for (const j of [-1, 1]) {
      path(
        g,
        [
          [0, 0],
          [i * 15, j * 15],
        ],
        null,
        ink,
        6,
      );
      disc(g, i * 15, j * 15, 10, yellow);
      disc(g, i * 15, j * 15, 6, ink);
    }
  disc(g, 0, 0, 14, yellow);
  g.fillStyle = ink;
  g.fillRect(-7, -7, 14, 14);
  g.restore();
}

function guide(g, v, s, t, drop, still) {
  const stop = s.route[s.delivered];
  if (!stop) return;
  const { w, h, px, project } = v,
    cx = w / 2,
    cy = h / 2;
  const [u, b] = project(stop),
    dx = u - cx,
    dy = b - cy,
    d = Math.hypot(dx, dy);
  const r = 3.8 * px;
  const pulse = still ? 0 : Math.sin(5 * t);
  const safe = Math.min(
    1,
    (cx - 50) / Math.max(1, Math.abs(dx)),
    (cy - (dy < 0 ? Math.min(112, h * 0.33) : 76)) / Math.max(1, Math.abs(dy)),
  );
  const x = cx + dx * safe,
    y = cy + dy * safe;
  const active = s.dwell > 0;
  const droneRadius = Math.max(2.7 * px, 29);
  const angle = Math.atan2(dy, dx);
  // Route dashes stop at the target rather than painting over the drone.
  if (d > droneRadius + r) {
    g.save();
    g.translate(cx, cy);
    g.rotate(angle);
    const pts = [
      [droneRadius, 0],
      [d - r * 0.75, 0],
    ];
    g.setLineDash([2, 13]);
    g.lineDashOffset = still ? 0 : -t * 24;
    path(g, pts, null, ink, 8);
    path(g, pts, null, paper, 4);
    g.restore();
  }
  if (Math.abs(dx) < cx + r && Math.abs(dy) < cy + r) {
    disc(g, u, b, r, active ? "#61ffb64d" : "#71ffcb1a", ink, 8, sinE);
    disc(g, u, b, r, null, mint, 4 + pulse, sinE);
    if (active) {
      g.beginPath();
      g.ellipse(u, b, r, r * sinE, 0, -Math.PI / 2, -Math.PI / 2 + tau * s.dwell);
      fill(g, null, yellow, 7);
    } else if (d > droneRadius + 10) {
      disc(g, u, b, 9, mint);
      disc(g, u, b, 3, ink);
    }
  }
  if ((u < 0 || u > w || b < 85 || b > h - 42) && d > r + droneRadius) {
    g.save();
    g.translate(x, y);
    g.rotate(angle);
    path(
      g,
      [
        [21, 0],
        [-12, -14],
        [-6, 0],
        [-12, 14],
      ],
      mint,
      ink,
      3,
    );
    g.restore();
  } else if (b > 100 && !active && d > r + droneRadius && u > 60 && u < w - 60) {
    const ly = b < cy ? b - r * sinE - 21 : b + r * sinE + 20;
    if (ly > 86 && ly < h - 45) label(g, stop.name, u, ly, mint, ink, 13);
  }
  const cell = s.cells[0];
  if (cell) {
    const [a, c] = project(cell);
    if (Math.hypot(cx - a, cy - c) > droneRadius * 0.75) {
      g.save();
      g.translate(a, c);
      g.scale(1 + 0.045 * pulse, 1 + 0.045 * pulse);
      disc(g, 0, 0, 17, paper, ink, 2.6);
      path(
        g,
        [
          [1, -13],
          [-9, 2],
          [-1, 2],
          [-3, 13],
          [9, -3],
          [1, -3],
          [5, -13],
        ],
        yellow,
        ink,
        1.9,
      );
      g.restore();
    }
  }
  if (s.boost > 0 && !still) {
    g.save();
    g.translate(cx, cy);
    g.rotate(Math.atan2((s.vx * sn + s.vz * cs) * sinE, s.vx * cs - s.vz * sn));
    for (const j of [-1, 0, 1]) {
      const s = -droneRadius + 3;
      path(
        g,
        [
          [s, j * 12],
          [s - 15 - (j ? 0 : 13) - 4 * pulse, j * 12],
        ],
        null,
        yellow,
        4,
      );
    }
    g.restore();
  }
  if (drop && drop.age < 0.85) {
    const [a, c] = project(drop);
    if (!still)
      for (let i = 0; i < 14; i++) {
        const phase = i * 2.4,
          l = drop.age * (48 + (i % 3) * 32);
        const lX = a + Math.cos(phase) * l,
          lY = c + Math.sin(phase) * l - 50 * drop.age + 68 * drop.age ** 2;
        path(
          g,
          [
            [lX, lY],
            [lX + 5 * Math.sin(phase), lY + 5 * Math.cos(phase)],
          ],
          null,
          [paper, yellow, mint][i % 3],
          4,
        );
      }
    label(g, "+100", a, c - 42 - (still ? 0 : drop.age * 44), mint);
  }
}

export function screen(canvas, overlay, failure) {
  const g = overlay.getContext("2d");
  let city;
  function dispose() {
    city?.dispose();
    city = undefined;
  }
  function loss(e) {
    e.preventDefault();
    dispose();
    failure();
  }
  canvas.addEventListener("webglcontextlost", loss);
  try {
    if (canvas.getContext("webgl2", { antialias: true, alpha: false })) city = makeCity(canvas);
  } catch (error) {
    console.warn("Using the flight map.", error);
    dispose();
  }
  function draw(s, menu, t, still, drop) {
    const w = overlay.clientWidth,
      h = overlay.clientHeight;
    if (!w || !h) return;
    const dpr = Math.min(2, window.devicePixelRatio || 1);
    if (overlay.width !== Math.round(w * dpr) || overlay.height !== Math.round(h * dpr)) {
      overlay.width = Math.round(w * dpr);
      overlay.height = Math.round(h * dpr);
    }
    g.setTransform(dpr, 0, 0, dpr, 0, 0);
    g.clearRect(0, 0, w, h);
    g.lineJoin = g.lineCap = "round";
    const view = frame(w, h, s, menu);
    if (city) city.draw(view, s, t, still, drop);
    else blueprint(g, view, s);
    canvas.style.visibility = city ? "visible" : "hidden";
    if (!menu) guide(g, view, s, t, drop, still);
  }
  return {
    draw,
    is3D: () => !!city,
    destroy() {
      canvas.removeEventListener("webglcontextlost", loss);
      dispose();
    },
  };
}

// Invert the orthographic projection so holding a finger over a waypoint
// takes the drone straight there, even on a steep diagonal.
export function steer(x, y) {
  y /= sinE;
  const n = Math.max(1, Math.hypot(x, y));
  return { x: (cs * x + sn * y) / n, z: (cs * y - sn * x) / n };
}
