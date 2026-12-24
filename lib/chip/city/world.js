import * as T from "three";
import { RoundedBoxGeometry } from "three/addons/geometries/RoundedBoxGeometry.js";
import { mergeGeometries } from "three/addons/utils/BufferGeometryUtils.js";
const cube = new T.BoxGeometry(),
  cyl = new T.CylinderGeometry(0.5, 0.5, 1, 9),
  cone = new T.ConeGeometry(0.5, 1, 8),
  sphere = new T.IcosahedronGeometry(0.5, 0),
  sphere2 = new T.IcosahedronGeometry(0.5, 1);
let seed = 76;
export function resetSeed() {
  seed = 76;
}
const paints = new Map();
function paint(m) {
  if (!paints.has(m)) paints.set(m, new T.MeshLambertMaterial({ color: m }));
  return paints.get(m);
}
export const rnd = () => (seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0) / 4294967296,
  pick = (a) => a[Math.floor(rnd() * a.length)];
export const clamp = (a) => Math.max(0, Math.min(1, a)),
  smooth = (t) => clamp(t) ** 2 * (3 - 2 * clamp(t)),
  pi = Math.PI;
const mat = new T.MeshLambertMaterial({ color: 0xffffff });
export const grp = (p, x = 0, y = 0, z = 0) => {
  let o = new T.Group();
  if (p) p.add(o);
  o.position.set(x, y, z);
  return o;
};
export function part(p, g, m, x = 0, y = 0, z = 0, sx = 1, sy = 1, sz = 1) {
  const obj = new T.Mesh(g, m.isMaterial || Array.isArray(m) ? m : paint(m));
  obj.position.set(x, y, z);
  obj.scale.set(sx, sy, sz);
  obj.castShadow = obj.receiveShadow = true;
  p.add(obj);
  return obj;
}
export const box = (p, c, x, y, z, w, h, d) => part(p, cube, c, x, y, z, w, h, d);
export const round = (p, c, x, y, z, w, h, d, r = 0.15) =>
  part(p, new RoundedBoxGeometry(w, h, d, 2, r), c, x, y, z);
export const pillar = (p, c, x, y, z, w, h, d = w) => part(p, cyl, c, x, y, z, w, h, d);
export const ball = (p, c, x, y, z, w, h = w, d = w, sub = 1) =>
  part(p, sub ? sphere2 : sphere, c, x, y, z, w, h, d);
export const pine = (p, c, x, y, z, w, h) => part(p, cone, c, x, y, z, w, h, w);
export const beam = (p, c, a, b, w, d = w) => {
  let start = new T.Vector3(...a),
    end = new T.Vector3(...b),
    mid = start.clone().lerp(end, 0.5);
  const o = box(p, c, mid.x, mid.y, mid.z, w, end.distanceTo(start), d);
  o.quaternion.setFromUnitVectors(new T.Vector3(0, 1, 0), end.sub(start).normalize());
  return o;
};
export function batch(p) {
  p.updateWorldMatrix(true, true);
  const inverse = p.matrixWorld.clone().invert(),
    list = new Map();
  p.traverse((m) => {
    if (
      !m.isMesh ||
      m.isInstancedMesh ||
      m.material.vertexColors ||
      m.material.map ||
      Array.isArray(m.material) ||
      m.material.isShaderMaterial ||
      m.material.transparent
    )
      return;
    const geo = m.geometry;
    if (!list.has(geo)) list.set(geo, []);
    list.get(geo).push(m);
  });
  for (const [g, objects] of list) {
    if (objects.length < 3) continue;
    const mesh = new T.InstancedMesh(g, mat, objects.length);
    objects.forEach((o, i) => {
      mesh.setMatrixAt(i, inverse.clone().multiply(o.matrixWorld));
      mesh.setColorAt(i, o.material.color);
      o.removeFromParent();
    });
    mesh.castShadow = mesh.receiveShadow = true;
    p.add(mesh);
  }
}
export function combine(p) {
  p.updateMatrixWorld(true);
  let geos = [],
    inv = p.matrixWorld.clone().invert(),
    detach = [];
  p.traverse((m) => {
    if (
      m.isMesh &&
      !m.isInstancedMesh &&
      !Array.isArray(m.material) &&
      !m.material.map &&
      !m.material.transparent
    ) {
      const geo = m.geometry.index ? m.geometry.toNonIndexed() : m.geometry.clone();
      geo.applyMatrix4(inv.clone().multiply(m.matrixWorld));
      const colors = new Float32Array(geo.attributes.position.count * 3);
      for (let i = 0; i < colors.length; i += 3) m.material.color.toArray(colors, i);
      Object.keys(geo.attributes)
        .filter((n) => !["position", "normal"].includes(n))
        .forEach((n) => geo.deleteAttribute(n));
      geo.setAttribute("color", new T.BufferAttribute(colors, 3));
      geos.push(geo);
      detach.push(m);
    }
  });
  if (!geos.length) return p;
  detach.forEach((m) => m.removeFromParent());
  const mesh = part(p, mergeGeometries(geos), new T.MeshLambertMaterial({ vertexColors: true }));
  return p;
}
export function texture(w, h, paint) {
  const can = document.createElement("canvas");
  can.width = w;
  can.height = h;
  const g = can.getContext("2d");
  paint(g, w, h);
  const t = new T.CanvasTexture(can);
  t.anisotropy = 4;
  t.colorSpace = T.SRGBColorSpace;
  t.wrapS = t.wrapT = T.RepeatWrapping;
  return t;
}
export function print(p, map, x, y, z, w, h, rot = 0, flat = false) {
  const o = part(
    p,
    new T.PlaneGeometry(w, h),
    new T.MeshLambertMaterial({ map, side: T.DoubleSide, alphaTest: 0.36 }),
    x,
    y,
    z,
  );
  o.rotation.order = "YXZ";
  o.rotation.y = rot;
  if (flat) o.rotation.x = -pi / 2;
  o.castShadow = false;
  return o;
}
export function rig(root) {
  const sets = [root],
    skip = [];
  root.traverse((o) => {
    if (o.userData.outline) skip.push(o);
    else if (o.userData.dynamic) sets.push(o);
  });
  skip.forEach((o) => o.removeFromParent());
  const parents = sets.slice(1).map((o) => [o, o.parent]);
  parents.forEach(([o]) => o.removeFromParent());
  sets.forEach(combine);
  parents.forEach(([o, p]) => p.add(o));
  return root;
}
