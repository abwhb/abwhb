import * as T from "three";
import { grp, part, box, texture, pi } from "./world.js";
import skyline from "./skyline.json";
function skins() {
  return [0, 1, 2].map((k) =>
    texture(1024, 256, (c, w, h) => {
      c.fillStyle = k === 0 ? "#efe5d6" : k === 1 ? "#d6d7cf" : "#c3beb1";
      c.fillRect(0, 0, w, h);
      c.fillStyle = "#948e86";
      c.fillRect(0, 0, w, 13);
      for (let i = 0; i < 8; i++) {
        const l = i * 128 + (k === 0 ? 24 : 8),
          t = k === 0 ? 40 : 39,
          ww = k === 0 ? 80 : 119,
          hh = k === 0 ? 167 : 169;
        c.fillStyle = "#fffbec";
        c.fillRect(l - 4, t, ww + 7, hh + 10);
        c.fillStyle = "#2e3c41";
        c.fillRect(l, t, ww, hh);
        c.fillStyle = ["#55757c", "#61777a", "#4c656d", "#6b8183", "#536a72", "#485c65", "#425c68", "#698985"][
          (i + 3 * k) % 8
        ];
        c.fillRect(l + 7, t + 20, ww - 9, hh - 20);
        if ((i + 2 * k) % 5 === 0) {
          c.fillStyle = "#b2b9b0";
          c.fillRect(l + 6, t + 10, ww - 10, hh * 0.41);
        }
        c.fillStyle = "#243337";
        c.fillRect(l + ww * 0.52, t, 4, hh);
        c.fillStyle = "#38484a";
        c.fillRect(l, t + hh * 0.27, ww, 5);
      }
    }),
  );
}
function glyph(d, w, h) {
  const a = new T.ShapePath(),
    sx = w / d.w,
    sy = h / d.h;
  for (let [cmd, x, y, a1, b1, a2, b2] of d.cmd) {
    if (cmd === "M") a.moveTo(x * sx, y * sy);
    if (cmd === "L") a.lineTo(x * sx, y * sy);
    if (cmd === "Q") a.quadraticCurveTo(a1 * sx, b1 * sy, x * sx, y * sy);
    if (cmd === "C") a.bezierCurveTo(a1 * sx, b1 * sy, a2 * sx, b2 * sy, x * sx, y * sy);
    if (cmd === "Z") a.currentPath.closePath();
  }
  const paths = a.subPaths
    .map((p) => ({ p, pts: p.getPoints(5) }))
    .sort((a, b) => Math.abs(T.ShapeUtils.area(b.pts)) - Math.abs(T.ShapeUtils.area(a.pts)));
  const s = new T.Shape(paths[0].pts);
  for (let i = 1; i < paths.length; i++) s.holes.push(new T.Path(paths[i].pts));
  return s;
}
function shape(s, d, b = 0) {
  const geom = new T.ExtrudeGeometry(s, {
    depth: d,
    bevelEnabled: b > 0,
    bevelSegments: 2,
    bevelSize: b,
    bevelThickness: b,
    curveSegments: 7,
  });
  geom.rotateX(-pi / 2);
  return geom;
}
function facade(s) {
  const g = shape(s, 1),
    { position: p, uv } = g.attributes;
  let u = 0;
  for (let i = g.groups[1].start; i < p.count; i += 6) {
    const dist = Math.hypot(p.getX(i + 1) - p.getX(i), p.getZ(i + 1) - p.getZ(i));
    for (let j = 0; j < 6; j++)
      uv.setXY(i + j, (u + ([1, 3, 4].includes(j) ? dist : 0)) / 4.95, [2, 4, 5].includes(j) ? 8 : 0);
    u += dist;
  }
  return g;
}
// The final frame of the reel. One extrusion per tower, with a repeating
// eight-storey facade, replaces the individually animated floors.
export function title(scene, letters = skyline) {
  const glass = skins().map((map) => new T.MeshLambertMaterial({ map }));
  const roof = new T.MeshLambertMaterial({ color: 0xcb142e });
  scene.userData.redRoof = roof;
  const deck = new T.MeshLambertMaterial({ color: 0xada298 });
  box(scene, 0xbba894, 0, 0.117, 0, 37.3, 0.07, 14.74);
  for (const [row, glyphs] of letters.entries()) {
    const wide = 35.8,
      gap = 0.33,
      high = row ? 6.56 : 6.55;
    const ratios = glyphs.map((d) => (d.c === " " ? 0.37 : d.c === "I" ? 0.231 : Math.max(0.274, d.w / d.h)));
    const unit = (wide - gap * (glyphs.length - 1)) / ratios.reduce((a, b) => a + b, 0);
    let x = -wide * 0.5;
    for (let [j, d] of glyphs.entries()) {
      const w = unit * ratios[j];
      if (d.c !== " ") {
        const s = glyph(d, w, high),
          g = grp(scene, x, 0.17, row ? 6.92 : -0.24);
        part(g, facade(s), [deck, glass[(j + row) % 3]], 0, 0, 0, 1, 8.24, 1);
        part(g, shape(s, 0.14), 0x4c4540, 0, 8.24, 0);
        part(g, shape(s, 0.216, 0.054), roof, 0, 8.388, 0);
      }
      x += w + gap;
    }
  }
}
