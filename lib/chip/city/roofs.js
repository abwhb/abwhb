import * as T from "three";
import { grp, part, box, pillar, ball, beam, pi } from "./world.js";
import { exhibit } from "./exhibits.js";

const ink = 0x172236,
  white = 0xfff8ed,
  gold = 0xffbc38,
  blue = 0x2187e4,
  green = 0x30c78a,
  red = 0xff4433;
export function roof(name) {
  const built = exhibit(T, name);
  if (built) return built;
  const r = new T.Group(),
    b = (color, x, y, z, w, h, d) => box(r, color, x, y, z, w, h, d);
  let animate = () => {};
  if (name === "Stripe") {
    b(ink, 0, 0.55, 0, 4, 1.1, 2.4);
    b(0x6472f7, 0, 1.08, 0, 3.85, 0.25, 2.2);
    b(ink, 0, 1.22, 0, 3, 0.1, 0.32);
    const card = grp(r),
      light = b(green, 1.5, 1.25, 0.7, 0.5, 0.15, 0.32);
    box(card, white, 0, 0, 0, 2.8, 1.77, 0.14);
    box(card, ink, 0, 0.47, 0.08, 2.8, 0.35, 0.05);
    box(card, gold, -0.86, -0.19, 0.08, 0.48, 0.38, 0.05);
    animate = (t) => {
      card.position.y = 1.97 + 0.72 * Math.cos(2 * t);
      light.material.color.setHex(card.position.y < 1.6 ? green : gold);
    };
  } else if (name === "Netflix") {
    b(ink, 0, 1.7, -1.65, 7, 3.4, 0.35);
    b(0x8e1723, 0, 1.7, -1.44, 6.4, 2.84, 0.09);
    for (let i = -2; i <= 2; i++)
      for (let z = 0; z <= 1; z++) {
        b(red, i * 1.15, 0.36, 0.1 + z * 1.46, 0.93, 0.5, 0.94);
        b(red, i * 1.15, 0.73, 0.53 + z * 1.46, 0.93, 0.88, 0.25);
      }
    const sun = ball(r, gold, 0, 2, -1.26, 0.95, 0.95, 0.13);
    animate = (t) => {
      sun.position.x = Math.sin(t * 0.85) * 2.5;
      sun.position.y = 1.2 + Math.cos(t * 0.85) * 0.7;
    };
  } else if (name === "Intel") {
    b(blue, 0, 0.5, 0, 5, 0.9, 4);
    b(ink, 0, 1, 0, 3.8, 0.2, 2.78);
    b(0x72d5fb, 0, 1.28, 0, 2.6, 0.39, 2.1);
    for (let j of [-1, 1])
      for (let k = -3; k <= 3; k++) {
        b(gold, k * 0.62, 0.4, j * 2.21, 0.3, 0.32, 0.76);
        b(gold, j * 2.7, 0.4, k * 0.54, 0.78, 0.32, 0.25);
      }
  } else if (name === "Adobe") {
    const fan = [red, 0xf99031, gold, green, blue, 0x5242e9, 0x9d4ad8].map((c, i) => {
      const a = grp(r, 0, 0.22 + 0.14 * i, 1.65);
      box(a, c, 0, 0, -1.7, 1.22, 0.13, 4.4);
      box(a, white, 0, 0.07, -0.86, 1.02, 0.02, 0.44);
      return a;
    });
    pillar(r, ink, 0, 0.8, 1.65, 0.35, 1.45);
    animate = (t) => fan.forEach((a, i) => (a.rotation.y = (i - 3) * (0.3 + 0.145 * Math.sin(1.4 * t))));
  } else if (name === "Mistral") {
    for (let i = 0; i < 7; i++)
      for (let j = 0; j < [4, 3, 2, 1, 2, 3, 4][i]; j++)
        b([0xff4822, 0xff742a, 0xff9831, 0xffce43][j], i - 3, j * 0.84 + 0.42, 0, 0.97, 0.82, 2.44);
  } else if (name === "Perplexity") {
    b(white, 0, 0.2, 0, 6, 0.3, 4.15);
    for (let j = -2; j <= 2; j++) b(ink, -0.5, 0.38, j * 0.68, 4 - j * 0.32, 0.05, 0.14);
    const lens = grp(r, 0, 1.05, 0);
    part(lens, new T.TorusGeometry(1.26, 0.2, 8, 30), 0x129b99).rotation.x = -pi / 2;
    beam(lens, ink, [1, 0, 0.83], [2.38, 0, 1.97], 0.5);
    animate = (t) => (lens.position.x = 1.08 * Math.sin(t * 1.8));
  } else if (name === "Grok") {
    ball(r, ink, 0, 1.95, 0, 3.7, 3.7, 3.7);
    const orbit = part(r, new T.TorusGeometry(2.74, 0.105, 8, 40), white, 0, 1.95, 0);
    orbit.rotation.x = 1.16;
    orbit.rotation.y = 0.5;
    const moon = ball(r, 0x38baff, 0, 0, 0, 0.58);
    animate = (t) =>
      moon.position
        .set(2.74 * Math.cos(t), 2.74 * Math.sin(t), 0)
        .applyQuaternion(orbit.quaternion)
        .add(orbit.position);
  } else if (name === "Cursor") {
    for (let i = -2; i <= 2; i++)
      for (let j = -1; j <= 1; j++)
        b((i + j) % 2 ? 0xb3cbef : 0x435873, i * 1.52, 0.23, j * 1.52, 1.46, 0.35, 1.46);
    const shape = new T.Shape();
    shape.moveTo(-1.5, 1.9);
    for (const pt of [
      [1.5, 0.13],
      [0.24, -0.03],
      [0.94, -1.3],
      [0.21, -1.67],
      [-0.61, -0.32],
      [-1.5, -1.18],
    ])
      shape.lineTo(...pt);
    shape.closePath();
    const cursor = part(
      r,
      new T.ExtrudeGeometry(shape, { depth: 0.32, bevelThickness: 0.04, bevelSize: 0.06, bevelSegments: 1 }),
      white,
      0,
      1.32,
      0,
    );
    cursor.rotation.x = -pi / 2;
    animate = (t) => {
      cursor.position.x = 1.63 * Math.sin(t * 1.63);
      cursor.position.y = 1.28 + 0.28 * Math.cos(t * 3.26);
    };
  } else if (name === "Eleven") {
    const bars = Array.from({ length: 15 }, (_, i) => b(i % 3 ? ink : blue, (i - 7) * 0.51, 1, 0, 0.34, 1, 1.52));
    animate = (t) =>
      bars.forEach((o, i) => {
        o.scale.y = 0.25 + Math.abs(2 * Math.sin(t * 2.45 + i * 0.62) + Math.cos(i + t * 3));
        o.position.y = o.scale.y / 2;
      });
  } else if (name === "Codex" || name === "Linear") {
    b(ink, 0, 1.75, -0.46, 6.4, 3.5, 0.39);
    b(0x203e68, 0, 1.75, -0.23, 6.08, 3.24, 0.15);
    const ticks = Array.from({ length: 4 }, (_, i) => {
      const a = grp(r, -2.58, 2.83 - i * 0.72, 0);
      if (name === "Linear") {
        beam(a, green, [0, 0, 0], [0.17, -0.18, 0], 0.12);
        beam(a, green, [0.17, -0.18, 0], [0.54, 0.2, 0], 0.12);
      }
      box(a, [green, white, gold, white][i], 0.84 + i * 0.13, 0, -0.06, 0.96, 0.18, 0.15);
      return a;
    });
    animate = (t) =>
      ticks.forEach((a, i) => {
        const f = Math.max(0, Math.min(1, ((t + 3.5) % 5) - i));
        a.visible = f > 0;
        a.children.at(-1).scale.x = f * (3.8 - 0.33 * i);
        a.children.at(-1).position.x = 0.85 + a.children.at(-1).scale.x / 2;
      });
  } else if (name === "GitHub") {
    b(ink, 0, 0.15, 0, 8, 0.3, 4.92);
    beam(r, white, [-3, 0.52, 0.9], [3, 0.52, 0.9], 0.17);
    for (let s of [-1, 1]) {
      beam(r, green, [s * 2, 0.52, 0.9], [s, 0.52, -0.96], 0.19);
      pillar(r, blue, s * 3, 0.58, 0.9, 0.73, 0.51);
      pillar(r, green, s, 0.58, -0.96, 0.77, 0.51);
    }
    beam(r, green, [1, 0.52, -0.96], [-1, 0.52, -0.96], 0.19);
    pillar(r, white, 0, 0.58, 0.9, 0.76, 0.51);
  } else if (name === "Salesforce") {
    for (let i = -2; i <= 2; i++) {
      const h = 1 + Math.cos(i * 2) * 0.6;
      b(0x829ba3, i * 0.93, h / 2, 0, 0.86, h, 1.43);
    }
    for (let i = -2; i <= 2; i++) ball(r, 0x009ced, i * 1.02, 2.32 + 0.55 * Math.cos(i * 1.42), 0, 2.43, 1.96, 2);
  } else if (name === "Spotify") {
    b(0x25be75, 0, 0.36, 0, 6.7, 0.7, 4.66);
    pillar(r, ink, -0.7, 0.79, 0, 4.28, 0.28);
    pillar(r, green, -0.7, 0.96, 0, 1.18, 0.08);
    pillar(r, white, 2.38, 1.02, -1, 0.58, 0.81);
    beam(r, white, [2.38, 1.38, -1], [0.62, 1.05, 0.85], 0.2);
    const dot = pillar(r, gold, 0, 0.984, 0, 0.37, 0.12);
    animate = (t) => {
      dot.position.x = -0.7 + 1.58 * Math.cos(3 * t);
      dot.position.z = 1.58 * Math.sin(3 * t);
    };
  } else return null;
  return { root: r, animate };
}
