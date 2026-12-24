import * as T from "three";
import { grp, box, pillar, smooth, pi, batch, pick, rnd, beam, combine } from "./world.js";
import { model } from "./blocks.js";
export function mobility(scene) {
  const cars = [],
    rail = grp(scene),
    pods = [];
  const vehicles = ["sedan", "van", "truck", "bus", "taxi", "sedan", "sedan", "van"];
  const colors = [
    0x2d7896, 0xf9f6e1, 0xd62f24, 0x18624a, 0x435d6e, 0xcbd5d9, 0x993435, 0x30333e, 0xf1ae32, 0x70a3b7,
  ];
  for (let vert = 0; vert < 2; vert++)
    for (let lane of [-1, 1])
      for (let k = -3; k <= 4; k++) {
        const axis = vert ? 22 * k : 20 * k + 10;
        if (vert && k === 0) continue;
        for (let j = -4; j <= 4; j++) {
          if (rnd() > 0.78) continue;
          const kind = pick(vehicles),
            car = model(kind, kind === "taxi" ? 0xffae20 : pick(colors));
          car.traverse((o) => {
            o.castShadow = false;
          });
          scene.add(car);
          car.rotation.y = (lane < 0 ? pi : 0) - (vert ? pi / 2 : 0);
          const r = (vert ? 0.5 : 0) + j + (rnd() - 0.5) * 0.157;
          cars.push((t) => {
            const d = lane * (((t / 3.36 + r + 4.5) % 9) - 4.5) * (vert ? 20 : 22);
            const x = vert ? axis - lane * 1.028 : d,
              z = vert ? d : axis + lane * 1.022;
            car.visible = Math.abs(x) < 64 && z < 82 && z > -56;
            car.position.set(x, 0.029, z);
          });
        }
      }
  function line(points, init, dir = 1) {
    const track = new T.CatmullRomCurve3(points.map((p) => new T.Vector3(p[0], 3.72, p[1])));
    track.arcLengthDivisions = 850;
    const dist = track.getLength(),
      steps = Math.floor(dist * 2.31);
    for (let i = 0; i < steps; i++) {
      const t = i / steps,
        mid = track.getPointAt((i + 0.5) / steps),
        tan = track.getTangentAt(t);
      let tie = grp(rail, mid.x, mid.y, mid.z);
      tie.rotation.y = -Math.atan2(tan.z, tan.x);
      box(tie, 0x939897, 0, -0.26, 0, 0.565, 0.37, 1.78);
      box(tie, 0x353e46, 0, -0.096, 0, 0.535, 0.108, 1.56);
      box(tie, 0x625846, 0, -0.029, 0, 0.128, 0.034, 1.18);
      for (let s of [-1, 1]) {
        box(tie, 0xdee2e1, 0, -0.027, s * 0.414, 0.518, 0.069, 0.071);
        box(tie, 0xdadad8, 0, -0.069, s * 0.854, 0.534, 0.157, 0.118);
      }
      if (i % 17 === 4) {
        const streetX = Math.abs(mid.x / 22 - Math.round(mid.x / 22));
        const streetZ = Math.abs((mid.z - 10) / 20 - Math.round((mid.z - 10) / 20));
        if ((streetX > 0.15 && streetZ < 0.008) || (streetZ > 0.15 && streetX < 0.008)) {
          box(tie, 0xb2ac9f, 0, -1.93, 0, 0.79, 3.49, 0.55);
          box(tie, 0xdddacf, 0, -0.49, 0, 1.033, 0.51, 1.59);
        }
      }
    }
    for (let j = 0; j < 7; j++) {
      const pod = model("train", 0xd7262f);
      pod.traverse((o) => {
        o.castShadow = false;
      });
      scene.add(pod);
      pods.push((t) => {
        const f = ((((init + dir * (t * 8.55 - j * 2.81)) % (dist + 25)) + dist + 25) % (dist + 25)) / dist;
        pod.visible = f >= 0 && f < 1;
        if (!pod.visible) return;
        const p = track.getPointAt(f),
          a = track.getTangentAt(f);
        pod.position.copy(p);
        pod.rotation.y = -Math.atan2(a.z, a.x) + (dir < 0 ? pi : 0);
      });
    }
  }
  line(
    [
      [-75, 30],
      [-59, 30],
      [-36, 30],
      [-17, 30],
      [-6, 30],
      [-3, 30.66],
      [-0.7, 33],
      [0, 36],
      [0, 43],
      [0.68, 47],
      [3.1, 49.26],
      [6, 50],
      [16, 50],
      [40, 50],
      [75, 50],
    ],
    92,
    -1,
  );
  line(
    [
      [-75, -30],
      [-48, -30],
      [-30, -30],
      [-24.7, -31],
      [-22.48, -34],
      [-22, -41],
      [-22, -55],
    ],
    -7,
    1,
  );
  batch(rail);
  return (t) => {
    for (const update of cars) update(t);
    for (const update of pods) update(t);
  };
}
