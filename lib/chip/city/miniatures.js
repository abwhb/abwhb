// Miniatures for the 2026 opener. Y up, base at y = 0, no imports: pass THREE as T.
// Named exports: vehicle(T, kind, color), observatory(T).
//
// Batching: any Group with userData.dynamic === true moves. Merge meshes per nearest
// dynamic ancestor (or root), in that group's local space, and per material.
// Outline shells use a BackSide material and are tagged userData.outline.

const INK = 0x17232b,
  GUN = 0x46545f,
  STEEL = 0x8b98a1,
  SILVER = 0xd5dde1,
  WHITE = 0xf5f3ea;
const GLASS = 0x1d3b52,
  SKY = 0x5fa6c9,
  BLUE = 0x2467b3,
  YELLOW = 0xf6b414,
  AMBER = 0xffa62b;
const RED = 0xd8322a,
  CONCRETE = 0xb9b5aa,
  TIRE = 0x22272b;

// ---------------------------------------------------------------- shared toolkit
function kit(T) {
  const cache = new Map();
  const unit = new T.BoxGeometry(1, 1, 1);
  const up = new T.Vector3(0, 1, 0);

  // metalness stays low so paint keeps its color without an environment map
  function mat(color, roughness = 0.6, metalness = 0.05, glow = 0) {
    const key = [color, roughness, metalness, glow].join("|");
    if (!cache.has(key)) {
      cache.set(
        key,
        new T.MeshStandardMaterial({
          color,
          roughness,
          metalness,
          emissive: glow ? color : 0x000000,
          emissiveIntensity: glow,
        }),
      );
    }
    return cache.get(key);
  }
  const ink = new T.MeshLambertMaterial({ color: INK, side: T.BackSide });

  function group(parent, name, x = 0, y = 0, z = 0, dynamic = false) {
    const g = new T.Group();
    g.name = name;
    g.position.set(x, y, z);
    if (dynamic) g.userData.dynamic = true;
    if (parent) parent.add(g);
    return g;
  }
  function add(parent, geometry, material, x = 0, y = 0, z = 0) {
    const m = new T.Mesh(geometry, material);
    m.position.set(x, y, z);
    m.castShadow = m.receiveShadow = true;
    parent.add(m);
    return m;
  }
  function box(parent, w, h, d, material, x, y, z) {
    const m = add(parent, unit, material, x, y, z);
    m.scale.set(w, h, d);
    return m;
  }
  // square bar between two [x, y, z] points
  function beam(parent, a, b, thick, material) {
    const p = new T.Vector3(...a),
      q = new T.Vector3(...b);
    const dir = q.clone().sub(p),
      len = dir.length();
    const m = add(parent, unit, material);
    m.position.copy(p).add(q).multiplyScalar(0.5);
    m.scale.set(thick, len, thick);
    m.quaternion.setFromUnitVectors(up, dir.divideScalar(len));
    return m;
  }
  // thin slab lying along an XY segment, spanning w in Z (windshields, awnings)
  function plate(parent, x0, y0, x1, y1, w, thick, material) {
    const m = box(parent, Math.hypot(x1 - x0, y1 - y0), thick, w, material, (x0 + x1) / 2, (y0 + y1) / 2, 0);
    m.rotation.z = Math.atan2(y1 - y0, x1 - x0);
    return m;
  }
  function cyl(parent, rTop, rBottom, h, material, x, y, z, axis = "y", seg = 20) {
    const g = new T.CylinderGeometry(rTop, rBottom, h, seg);
    if (axis === "x") g.rotateZ(-Math.PI / 2);
    if (axis === "z") g.rotateX(Math.PI / 2);
    return add(parent, g, material, x, y, z);
  }
  // XY outline (counter-clockwise) extruded across Z. The bevel stays inside the outline.
  function profileGeometry(points, width, bevel = 0) {
    const shape = new T.Shape(points.map(([x, y]) => new T.Vector2(x, y)));
    const depth = width - 2 * bevel;
    const g = new T.ExtrudeGeometry(shape, {
      depth,
      steps: 1,
      bevelEnabled: bevel > 0,
      bevelThickness: bevel,
      bevelSize: bevel,
      bevelOffset: -bevel,
      bevelSegments: 2,
    });
    g.translate(0, 0, -depth / 2);
    return g;
  }
  // lean the sides inward above y0, as car cabins do
  function taper(g, y0, k) {
    const p = g.attributes.position;
    for (let i = 0; i < p.count; i++) p.setZ(i, p.getZ(i) * (1 - k * Math.max(0, p.getY(i) - y0)));
    p.needsUpdate = true;
    g.computeVertexNormals();
    return g;
  }
  // rounded box; the largest corner rounding runs along `axis` ('z' or 'x')
  function rbox(parent, w, h, d, r, material, x, y, z, axis = "z") {
    const a = (axis === "x" ? d : w) / 2,
      b = h / 2,
      pts = [];
    [
      [a - r, r - b, -90],
      [a - r, b - r, 0],
      [r - a, b - r, 90],
      [r - a, r - b, 180],
    ].forEach(([cx, cy, start]) => {
      for (let i = 0; i <= 3; i++) {
        const t = ((start + i * 30) * Math.PI) / 180;
        pts.push([cx + r * Math.cos(t), cy + r * Math.sin(t)]);
      }
    });
    const g = profileGeometry(pts, axis === "x" ? w : d, r * 0.55);
    if (axis === "x") g.rotateY(Math.PI / 2);
    return add(parent, g, material, x, y, z);
  }
  // inverted hull: the same geometry grown by t on every side, back faces only
  function outline(mesh, t) {
    mesh.geometry.computeBoundingBox();
    const size = new T.Vector3(),
      mid = new T.Vector3();
    mesh.geometry.boundingBox.getSize(size);
    mesh.geometry.boundingBox.getCenter(mid);
    const s = new T.Vector3(1 + (2 * t) / size.x, 1 + (2 * t) / size.y, 1 + (2 * t) / size.z);
    const m = add(mesh.parent, mesh.geometry, ink);
    m.scale.copy(s);
    m.position.copy(mesh.position).add(mid).sub(mid.clone().multiply(s));
    m.castShadow = m.receiveShadow = false;
    m.userData.outline = true;
    return m;
  }
  return { mat, group, add, box, beam, plate, cyl, profileGeometry, taper, rbox, outline };
}

// ---------------------------------------------------------------- commuter train
function train(k, g, color) {
  const stripe = k.mat(color, 0.4, 0.08),
    glass = k.mat(GLASS, 0.18, 0.1),
    dark = k.mat(INK, 0.7),
    white = k.mat(WHITE, 0.4);
  const silver = k.mat(SILVER, 0.4),
    grey = k.mat(GUN, 0.8);
  // symmetrical ends: carriages chain at a pitch of 2.8
  k.outline(k.rbox(g, 2.6, 1.06, 1.18, 0.17, white, 0, 0.79, 0, "x"), 0.014);
  k.box(g, 2.8, 0.76, 0.72, dark, 0, 0.76, 0);
  for (const s of [-1, 1]) k.box(g, 0.035, 0.84, 0.8, grey, s * 1.35, 0.76, 0);
  // running gear
  k.box(g, 2.3, 0.18, 0.8, grey, 0, 0.22, 0);
  for (const x of [-0.85, 0.85]) {
    k.box(g, 0.5, 0.1, 0.92, dark, x, 0.18, 0);
    for (const s of [-1, 1]) k.cyl(g, 0.13, 0.13, 0.14, k.mat(TIRE, 0.9), x, 0.13, s * 0.44, "z", 18);
  }
  // panoramic ribbon, pillars, color band
  k.box(g, 2.44, 0.42, 1.194, glass, 0, 0.88, 0);
  for (const x of [-1.0, -0.36, 0.36, 1.0]) k.box(g, 0.05, 0.43, 1.206, white, x, 0.88, 0);
  k.box(g, 2.5, 0.13, 1.2, stripe, 0, 0.52, 0);
  k.box(g, 2.5, 0.025, 1.202, dark, 0, 0.435, 0);
  // double doors, both sides through one mesh each
  k.box(g, 0.52, 0.8, 1.204, silver, 0, 0.72, 0);
  for (const x of [-0.125, 0.125]) k.box(g, 0.2, 0.44, 1.214, k.mat(SKY, 0.25), x, 0.84, 0);
  k.box(g, 0.022, 0.8, 1.218, dark, 0, 0.72, 0);
  k.box(g, 0.56, 0.035, 1.22, stripe, 0, 1.13, 0);
  // end glazing and marker lights beside the gangways
  for (const s of [-1, 1]) {
    for (const z of [-0.47, 0.47])
      k.box(
        g,
        0.03,
        0.07,
        0.09,
        s > 0 ? k.mat(0xfff1c4, 0.3, 0, 0.45) : k.mat(RED, 0.4, 0, 0.3),
        s * 1.3,
        0.5,
        z,
      );
  }
  // roof
  k.box(g, 2.3, 0.02, 0.2, stripe, 0, 1.325, 0);
  for (const x of [-0.75, 0.75]) {
    k.rbox(g, 0.62, 0.12, 0.56, 0.035, silver, x, 1.37, 0);
    k.box(g, 0.42, 0.02, 0.36, grey, x, 1.435, 0);
  }
}

export function vehicle(T, kind, color) {
  const k = kit(T),
    g = k.group(null, "vehicle-" + kind);
  if (kind === "train") {
    train(k, g, color);
    return g;
  }
  // Low-poly traffic. One shared geometry per model and colour after merging.
  const long = kind === "bus" || kind === "truck",
    van = kind === "van";
  const w = long ? 2.95 : 1.9,
    h = long ? 0.91 : van ? 0.79 : 0.62;
  const paint = k.mat(color),
    rubber = k.mat(TIRE),
    window = k.mat(GLASS);
  k.box(g, w * 0.92, 0.2, 0.83, rubber, 0, 0.14, 0);
  k.box(g, w, 0.35, 0.92, paint, 0, 0.34, 0);
  k.box(g, w * (long || van ? 0.93 : 0.61), h - 0.25, 0.83, window, -0.05, h / 2 + 0.31, 0);
  k.box(g, w * (long || van ? 0.95 : 0.55), 0.08, 0.85, paint, -0.06, h + 0.21, 0);
  if (kind === "taxi") k.box(g, 0.18, 0.13, 0.39, k.mat(WHITE), 0, h + 0.32, 0);
  for (const s of [-1, 1]) {
    k.box(g, 0.05, 0.12, 0.22, k.mat(WHITE), w / 2, 0.32, s * 0.31);
    k.box(g, 0.05, 0.12, 0.24, k.mat(RED), -w / 2, 0.32, s * 0.31);
    k.box(g, 0.3, 0.27, 0.97, rubber, w * 0.31 * s, 0.17, 0);
  }
  return g;
}

// ---------------------------------------------------------------- twin observatory
export function observatory(T) {
  const k = kit(T);
  const white = k.mat(WHITE, 0.5),
    silver = k.mat(SILVER, 0.4, 0.12),
    gun = k.mat(GUN, 0.6, 0.1),
    dark = k.mat(INK, 0.8);
  const blue = k.mat(BLUE, 0.4, 0.08),
    sky = k.mat(SKY, 0.35),
    glass = k.mat(GLASS, 0.18, 0.1),
    paving = k.mat(CONCRETE, 0.95);
  const lit = k.mat(0xffd889, 0.4, 0, 0.35),
    hollow = k.mat(0x0b1319, 1, 0);
  const root = k.group(null, "observatory");

  // site slab fills the 12 x 8 footprint
  k.box(root, 12, 0.1, 8, gun, 0, 0.05, 0);
  k.box(root, 11.8, 0.1, 7.8, paving, 0, 0.12, 0);
  // two-storey office block: x +-5.6, z -3.4 to 2.6, roof at 2.85
  k.box(root, 11.36, 0.2, 6.16, dark, 0, 0.25, -0.4);
  k.outline(k.rbox(root, 11.2, 2.55, 6, 0.09, white, 0, 1.575, -0.4), 0.03);

  // banded windows. put(u, y, along, h, proud) places a bar on one wall
  function windows(put, width, count) {
    for (const y of [0.88, 2.06]) {
      put(0, y, width, 0.68, 0.06, glass);
      put(0, y - 0.4, width + 0.12, 0.08, 0.2, gun);
      put(0, y + 0.39, width + 0.12, 0.07, 0.26, silver);
      for (let i = 0; i <= count; i++) put((i / count - 0.5) * width, y, 0.06, 0.7, 0.14, white);
      // a few warm rooms and blue blinds, fixed pattern
      for (let i = 0; i < count; i++) {
        const pick = (i * 5 + (y > 1 ? 3 : 0)) % 7;
        if (pick < 2)
          put(
            ((i + 0.5) / count - 0.5) * width,
            y + (pick ? 0.17 : 0),
            width / count - 0.12,
            pick ? 0.3 : 0.56,
            0.075,
            pick ? sky : lit,
          );
      }
    }
    put(0, 1.46, width + 0.12, 0.09, 0.1, blue);
  }
  for (const s of [-1, 1]) {
    windows(
      (u, y, along, h, proud, m) => k.box(root, along, h, proud, m, s * 4.08 + u, y, 2.6 + proud / 2),
      2.7,
      5,
    );
    windows(
      (u, y, along, h, proud, m) => k.box(root, proud, h, along, m, s * (5.6 + proud / 2), y, -0.4 + u),
      5.4,
      9,
    );
  }
  for (const y of [0.88, 2.06]) k.box(root, 10.4, 0.6, 0.06, glass, 0, y, -3.43);

  // roof deck, parapets, plant
  k.box(root, 10.9, 0.04, 5.7, gun, 0, 2.86, -0.4);
  for (const z of [-3.36, 2.56]) k.box(root, 11.3, 0.2, 0.14, silver, 0, 2.92, z);
  for (const x of [-5.56, 5.56]) k.box(root, 0.14, 0.2, 6.06, silver, x, 2.92, -0.4);
  for (const s of [-1, 1]) {
    for (let i = 0; i < 3; i++) {
      const panel = k.box(root, 0.62, 0.04, 0.42, blue, s * (3.5 + i * 0.72), 3.02, 2.18);
      panel.rotation.x = 0.35;
    }
  }
  k.rbox(root, 0.62, 0.42, 0.9, 0.06, silver, 0, 3.08, -2.75);
  k.cyl(root, 0.2, 0.2, 0.05, dark, 0, 3.31, -2.75);

  // entrance pavilion carries the sign: front wall at z = 3.3
  k.outline(k.rbox(root, 5.1, 3.3, 1.5, 0.08, gun, 0, 1.85, 2.55), 0.03);
  k.box(root, 5.26, 0.1, 1.62, silver, 0, 3.52, 2.55);
  k.box(root, 5.28, 0.05, 1.64, blue, 0, 3.44, 2.55);
  k.box(root, 3.7, 1.28, 0.06, glass, 0, 0.86, 3.32);
  k.box(root, 1.1, 1.14, 0.08, lit, 0, 0.79, 3.33);
  for (const x of [-1.85, -1.2, -0.55, 0, 0.55, 1.2, 1.85])
    k.box(root, 0.05, 1.28, 0.12, silver, x, 0.86, 3.34);
  k.rbox(root, 4.0, 0.12, 0.62, 0.04, white, 0, 1.6, 3.58);
  k.box(root, 4.02, 0.045, 0.64, blue, 0, 1.55, 3.58);
  for (const x of [-1.85, 1.85]) k.cyl(root, 0.045, 0.045, 1.38, silver, x, 0.86, 3.8, "y", 12);
  for (let i = 0; i < 2; i++)
    k.box(root, 3.2 - i * 0.3, 0.07, 0.6 - i * 0.2, white, 0, 0.2 + i * 0.06, 3.65 - i * 0.1);

  // blank sign face, 4.4 x 1.0, framed. Front surface is z = 3.40
  const SIGN = { x: 0, y: 2.55, z: 3.41, width: 4.4, height: 1.0 };
  const face = k.box(root, SIGN.width, SIGN.height, 0.12, white, SIGN.x, SIGN.y, 3.34);
  face.name = "gemini-sign-panel";
  for (const s of [-1, 1]) {
    k.box(root, SIGN.width + 0.16, 0.08, 0.2, blue, 0, SIGN.y + s * 0.54, 3.36);
    k.box(root, 0.08, SIGN.height, 0.2, blue, s * 2.24, SIGN.y, 3.36);
  }
  root.userData.sign = SIGN;

  // forecourt planters
  for (const s of [-1, 1]) {
    k.rbox(root, 2.2, 0.24, 0.5, 0.05, silver, s * 4.2, 0.29, 3.45);
    for (let i = 0; i < 4; i++) {
      k.add(
        root,
        new T.IcosahedronGeometry(0.23, 1),
        k.mat(i % 2 ? 0x4f8f4a : 0x6faa50, 0.9),
        s * (3.45 + i * 0.5),
        0.52,
        3.45,
      );
    }
  }

  // domes. Inside a turning group the slot is centered on local +Z.
  const R = 2.4,
    gap = (26 * Math.PI) / 180,
    Q = Math.PI / 2,
    base = 4.05;
  const rib = new T.TorusGeometry(R, 0.045, 6, 20, Q);
  const lip = new T.TorusGeometry(R - 0.04, 0.085, 8, 24, Q * 0.98);
  const shell = new T.SphereGeometry(R, 44, 18, Q + gap, 2 * Math.PI - 2 * gap, 0, Q);
  const inner = new T.SphereGeometry(R * 0.955, 32, 14, 0, 2 * Math.PI, 0, Q);
  const apron = new T.SphereGeometry(R, 8, 4, Q - gap, 2 * gap, Q * 0.84, Q * 0.16);

  function dome(name, x) {
    const z = -0.7;
    k.cyl(root, 2.5, 2.55, 1.12, white, x, 3.42, z, "y", 48);
    k.cyl(root, 2.57, 2.57, 0.1, blue, x, 3.28, z, "y", 48);
    k.cyl(root, 2.6, 2.6, 0.12, gun, x, 3.94, z, "y", 48);
    k.cyl(root, 2.62, 2.62, 0.12, dark, x, 2.92, z, "y", 48);
    for (let i = 0; i < 16; i++) {
      const a = (i * Math.PI) / 8;
      const vent = k.box(root, 0.5, 0.26, 0.06, glass, x + 2.53 * Math.sin(a), 3.6, z + 2.53 * Math.cos(a));
      vent.rotation.y = a;
    }

    const turn = k.group(root, `${name}-turn`, x, base, z, true);
    k.add(turn, shell, silver);
    k.add(turn, inner, hollow);
    k.add(turn, apron, blue);
    const ring = k.add(turn, new T.TorusGeometry(R + 0.03, 0.08, 8, 56), gun);
    ring.rotation.x = Q;
    // a torus quarter starts on +X; rotation.y = a sends it to (cos a, 0, -sin a), so the slot is a = -Q
    const span = 2 * Math.PI - 2 * gap;
    for (let i = 1; i < 14; i++) k.add(turn, rib, white).rotation.y = -Q + gap + (span * i) / 14;
    for (const s of [-1, 1]) k.add(turn, lip, gun).rotation.y = -Q + s * gap;
    // horizontal seams stop at the slot edges
    for (const el of [0.42, 0.86]) {
      const seam = new T.TorusGeometry(R * Math.cos(el), 0.025, 5, 48, span);
      seam.rotateX(-Q);
      k.add(turn, seam, gun, 0, R * Math.sin(el), 0).rotation.y = -Q + gap;
    }

    // telescope points along local +Z; YXZ order gives azimuth then elevation
    const scope = k.group(turn, `${name}-telescope`, 0, 0, 0, true);
    scope.rotation.order = "YXZ";
    k.cyl(scope, 0.4, 0.4, 1.9, blue, 0, 0, 1.8, "z", 28);
    k.cyl(scope, 0.45, 0.45, 0.14, white, 0, 0, 2.36, "z", 28);
    k.cyl(scope, 0.47, 0.45, 0.16, gun, 0, 0, 2.74, "z", 28);
    k.cyl(scope, 0.38, 0.38, 0.02, dark, 0, 0, 2.822, "z", 28);
    k.cyl(scope, 0.29, 0.29, 0.02, sky, 0, 0, 2.832, "z", 28);
    k.cyl(scope, 0.1, 0.1, 0.02, white, 0, 0, 2.842, "z", 16);
    k.cyl(scope, 0.08, 0.08, 0.7, silver, 0.44, -0.12, 2.42, "z", 14);
    return { turn, scope };
  }
  const west = dome("dome-west", -2.95),
    east = dome("dome-east", 2.95);

  // shells follow the slow azimuth, telescopes add a small offset inside the slot
  function animate(t) {
    west.turn.rotation.y = 0.22 + 0.3 * Math.sin(t * 0.31);
    west.scope.rotation.y = 0.07 * Math.sin(t * 0.53 + 0.8);
    west.scope.rotation.x = -(0.72 + 0.09 * Math.sin(t * 0.43 + 0.5));
    east.turn.rotation.y = 0.62 + 0.26 * Math.sin(t * 0.23 + 2.1);
    east.scope.rotation.y = 0.07 * Math.sin(t * 0.47 + 2.6);
    east.scope.rotation.x = -(0.7 + 0.09 * Math.sin(t * 0.37 + 3.4));
  }
  animate(0);
  return { root, animate };
}
