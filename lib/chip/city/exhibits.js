// Rooftop sculptures for Explore Silicon Valley. Pass THREE as T.
// Each fits x [-4, 4], y [0, 4], z [-2.4, 2.4] at every moment, faces +Z, and loops every LOOP seconds.

const LOOP = 8;
const TAU = Math.PI * 2;

const INK = 0x17212b,
  SLATE = 0x3b4a57,
  GREY = 0x8d9aa3,
  WHITE = 0xfaf8f0,
  CREAM = 0xffedbd;
const RED = 0xe5302b,
  ORANGE = 0xff8a1f,
  YELLOW = 0xffcc1c,
  GREEN = 0x35b26b,
  BLUE = 0x2583e6;
const SKY = 0x67cdf7,
  PURPLE = 0x8d5cf0,
  PINK = 0xff7f9e,
  WOOD = 0xf2c48b;

// n whole cycles per loop keeps every motion seamless
const wave = (t, n, offset = 0) => Math.sin(TAU * ((n * t) / LOOP + offset));
const fract = (v) => v - Math.floor(v);
const smooth = (a, b, v) => {
  const u = Math.min(1, Math.max(0, (v - a) / (b - a)));
  return u * u * (3 - 2 * u);
};

function kit(T) {
  const materials = new Map();
  const cube = new T.BoxGeometry(1, 1, 1);
  const standing = new T.BoxGeometry(1, 1, 1).translate(0, 0.5, 0); // grows up from its base
  const hanging = new T.BoxGeometry(1, 1, 1).translate(0, -0.5, 0); // grows down from its top
  const up = new T.Vector3(0, 1, 0);
  const root = new T.Group();

  function mat(color) {
    if (!materials.has(color)) materials.set(color, new T.MeshLambertMaterial({ color }));
    return materials.get(color);
  }
  function group(parent, x = 0, y = 0, z = 0) {
    const g = new T.Group();
    g.position.set(x, y, z);
    parent.add(g);
    return g;
  }
  function add(parent, geometry, color, x = 0, y = 0, z = 0) {
    const mesh = new T.Mesh(geometry, mat(color));
    mesh.position.set(x, y, z);
    mesh.castShadow = mesh.receiveShadow = true;
    parent.add(mesh);
    return mesh;
  }
  function box(parent, w, h, d, color, x, y, z, geometry = cube) {
    const mesh = add(parent, geometry, color, x, y, z);
    mesh.scale.set(w, h, d);
    return mesh;
  }
  function cyl(parent, rTop, rBottom, h, color, x, y, z, axis = "y", segments = 20) {
    const g = new T.CylinderGeometry(rTop, rBottom, h, segments);
    if (axis === "x") g.rotateZ(-Math.PI / 2);
    if (axis === "z") g.rotateX(Math.PI / 2);
    return add(parent, g, color, x, y, z);
  }
  // square bar between two points
  function bar(parent, from, to, thick, color) {
    const a = new T.Vector3(...from),
      b = new T.Vector3(...to);
    const mesh = box(parent, thick, a.distanceTo(b), thick, color, 0, 0, 0);
    mesh.position.addVectors(a, b).multiplyScalar(0.5);
    mesh.quaternion.setFromUnitVectors(up, b.sub(a).normalize());
    return mesh;
  }
  const outline = (points) => new T.Shape(points.map(([x, y]) => new T.Vector2(x, y)));
  // XY shape extruded across Z and centered; the bevel stays inside the outline
  function extrude(shape, width, bevel = 0) {
    const depth = width - 2 * bevel;
    return new T.ExtrudeGeometry(shape, {
      depth,
      steps: 1,
      curveSegments: 8,
      bevelEnabled: bevel > 0,
      bevelThickness: bevel,
      bevelSize: bevel,
      bevelOffset: -bevel,
      bevelSegments: 2,
    }).translate(0, 0, -depth / 2);
  }
  function roundedRect(w, h, r) {
    const x = w / 2,
      y = h / 2,
      s = new T.Shape();
    s.moveTo(-x + r, -y);
    s.lineTo(x - r, -y);
    s.quadraticCurveTo(x, -y, x, -y + r);
    s.lineTo(x, y - r);
    s.quadraticCurveTo(x, y, x - r, y);
    s.lineTo(-x + r, y);
    s.quadraticCurveTo(-x, y, -x, y - r);
    s.lineTo(-x, -y + r);
    s.quadraticCurveTo(-x, -y, -x + r, -y);
    return s;
  }
  // horizontal rounded slab, y is its underside
  function slab(parent, w, d, h, r, color, x, y, z, bevel = 0.03) {
    const g = extrude(roundedRect(w, d, r), h, bevel).rotateX(-Math.PI / 2);
    return add(parent, g, color, x, y + h / 2, z);
  }
  return { root, group, add, box, cyl, bar, outline, extrude, roundedRect, slab, standing, hanging };
}

// ---------------------------------------------------------------- launch pad
function spacex(T, k) {
  const { root } = k;
  k.slab(root, 7.6, 4.5, 0.18, 0.4, SLATE, 0, 0, 0);
  k.cyl(root, 1.0, 1.12, 0.12, GREY, 0.6, 0.24, 0, "y", 28);
  k.add(root, new T.TorusGeometry(0.44, 0.07, 8, 24).rotateX(Math.PI / 2), INK, 0.6, 0.4, 0);

  const REST = 0.5,
    RISE = 0.5;
  const rocket = k.group(root, 0.6, REST, 0);
  k.cyl(rocket, 0.18, 0.28, 0.24, GREY, 0, 0.12, 0);
  k.cyl(rocket, 0.34, 0.34, 1.4, WHITE, 0, 0.92, 0, "y", 24);
  k.cyl(rocket, 0.355, 0.355, 0.2, INK, 0, 0.34, 0, "y", 24);
  k.cyl(rocket, 0.355, 0.355, 0.2, INK, 0, 1.68, 0, "y", 24);
  k.cyl(rocket, 0.34, 0.34, 0.5, WHITE, 0, 2.02, 0, "y", 24);
  const nose = k.add(rocket, new T.SphereGeometry(0.34, 24, 10, 0, TAU, 0, Math.PI / 2), WHITE, 0, 2.26, 0);
  nose.scale.y = 1.7;
  const fin = k.extrude(
    k.outline([
      [0.3, 0.3],
      [0.7, 0.08],
      [0.7, 0.34],
      [0.3, 0.95],
    ]),
    0.08,
  );
  for (let i = 0; i < 4; i++) k.add(rocket, fin, INK).rotation.y = Math.PI / 4 + (i * Math.PI) / 2;
  k.cyl(rocket, 0.11, 0.11, 0.06, SKY, 0.15, 2.08, 0.32, "z", 16).rotation.y = 0.44;

  // unit-long flames hang point-down from the nozzle
  const flame = (r) => new T.ConeGeometry(r, 1, 14).rotateX(Math.PI).translate(0, -0.5, 0);
  const outer = k.add(rocket, flame(0.27), ORANGE, 0, 0.03, 0);
  const core = k.add(rocket, flame(0.16), YELLOW, 0, 0.02, 0.0);
  for (const f of [outer, core]) f.castShadow = f.receiveShadow = false;

  // gantry tower
  const tower = k.group(root, -1.45, 0, 0);
  const H = 0.38;
  for (const x of [-H, H]) for (const z of [-H, H]) k.box(tower, 0.12, 3.32, 0.12, RED, x, 0.18, z, k.standing);
  [0.95, 1.7, 2.5, 3.3].forEach((y, i, levels) => {
    k.box(tower, 1.0, 0.08, 1.0, GREY, 0, y, 0);
    const below = i ? levels[i - 1] : 0.2;
    const s = i % 2 ? 1 : -1;
    k.bar(tower, [-H * s, below, H], [H * s, y, H], 0.07, WHITE);
  });
  k.box(tower, 1.1, 0.14, 1.1, INK, 0, 3.55, 0);
  const arms = [1.7, 2.5].map((y) => {
    const arm = k.group(root, -1.05, y, 0);
    k.box(arm, 1.28, 0.13, 0.26, YELLOW, 0.64, 0.02, 0);
    return arm;
  });

  // ground equipment
  k.add(root, new T.SphereGeometry(0.52, 20, 14), WHITE, -3.05, 0.72, 0.95);
  k.cyl(root, 0.54, 0.54, 0.12, BLUE, -3.05, 0.72, 0.95, "y", 24);
  k.box(root, 0.1, 1.9, 0.1, INK, 3.1, 0.18, -1.3, k.standing);
  k.box(root, 0.56, 0.3, 0.16, YELLOW, 3.1, 2.15, -1.27);

  const cloud = new T.IcosahedronGeometry(1, 1);
  const puffs = [];
  for (let i = 0; i < 8; i++) {
    const mesh = k.add(root, cloud, i % 2 ? WHITE : CREAM);
    mesh.castShadow = false;
    puffs.push({ mesh, angle: (i * TAU) / 8 + 0.2, offset: fract(i * 0.375) });
  }

  return (t) => {
    const u = fract(t / LOOP);
    const flight = smooth(0.16, 0.42, u) - smooth(0.62, 0.88, u);
    const lift = RISE * flight;
    rocket.position.y = REST + lift + 0.025 * flight * wave(t, 6);
    rocket.rotation.z = 0.015 * flight * wave(t, 4);
    // flames always stop short of the pad
    const length = (0.17 + 0.95 * lift) * (0.92 + 0.08 * wave(t, 24));
    outer.scale.set(0.8 + 0.2 * flight, length, 0.8 + 0.2 * flight);
    core.scale.set(1, length * 0.72, 1);
    const open = 1.25 * (smooth(0.03, 0.17, u) - smooth(0.87, 0.99, u));
    for (const arm of arms) arm.rotation.y = open;
    for (const { mesh, angle, offset } of puffs) {
      const p = fract((3 * t) / LOOP + offset);
      const reach = 0.42 + 0.85 * p;
      mesh.position.set(0.6 + Math.cos(angle) * reach, 0.42 + 0.14 * p, Math.sin(angle) * reach);
      mesh.scale.setScalar(0.001 + 0.37 * Math.sin(Math.PI * p) * (0.5 + 0.5 * flight));
    }
  };
}

// ---------------------------------------------------------------- self-driving test oval
function waymo(T, k) {
  const { root } = k;
  const S = 1.6,
    MID = 1.25,
    LANE = 0.37; // half straight, centerline radius, lane offset
  const oval = (r, y, h, color) => {
    const s = new T.Shape();
    s.moveTo(-S, -r);
    s.lineTo(S, -r);
    s.absarc(S, 0, r, -Math.PI / 2, Math.PI / 2, false);
    s.lineTo(-S, r);
    s.absarc(-S, 0, r, Math.PI / 2, Math.PI * 1.5, false);
    const g = new T.ExtrudeGeometry(s, { depth: h, bevelEnabled: false, curveSegments: 20 }).rotateX(-Math.PI / 2);
    return k.add(root, g, color, 0, y, 0);
  };
  k.slab(root, 7.7, 4.6, 0.16, 0.5, GREEN, 0, 0, 0);
  oval(2.08, 0.15, 0.05, CREAM);
  oval(2.0, 0.16, 0.08, INK);
  oval(0.52, 0.17, 0.11, CREAM);
  oval(0.44, 0.18, 0.18, GREEN);

  // point at distance fraction p around an oval of radius r, counter-clockwise from above
  function pose(p, r) {
    const straight = 2 * S,
      bend = Math.PI * r;
    let d = fract(p) * 2 * (straight + bend),
      turned = 0,
      side = 1;
    if (d >= straight + bend) {
      d -= straight + bend;
      turned = Math.PI;
      side = -1;
    }
    if (d < straight) return { x: side * (d - S), z: side * r, yaw: Math.PI / 2 + turned };
    const a = (d - straight) / r;
    return { x: side * (S + r * Math.sin(a)), z: side * r * Math.cos(a), yaw: Math.PI / 2 + turned + a };
  }
  const place = (object, { x, z, yaw }) => {
    object.position.x = x;
    object.position.z = z;
    object.rotation.y = yaw;
  };
  for (let i = 0; i < 14; i++) place(k.box(root, 0.09, 0.03, 0.46, CREAM, 0, 0.245, 0), pose(i / 14, MID));

  // little trees in the infield
  for (const [x, h] of [
    [-1.05, 1.0],
    [1.15, 1.25],
  ])
    k.cyl(root, 0, 0.34, h, 0x1f8a55, x, 0.34 + h / 2, 0, "y", 9);

  const body = k
    .extrude(
      k.outline([
        [-0.55, 0.1],
        [0.55, 0.1],
        [0.55, 0.27],
        [0.47, 0.35],
        [-0.5, 0.37],
        [-0.55, 0.31],
      ]),
      0.56,
      0.035,
    )
    .rotateY(-Math.PI / 2);
  const cabin = k
    .extrude(
      k.outline([
        [-0.45, 0.34],
        [0.32, 0.34],
        [0.14, 0.56],
        [-0.36, 0.56],
      ]),
      0.49,
      0.03,
    )
    .rotateY(-Math.PI / 2);
  const cars = [1, -1].map((direction) => {
    const car = k.group(root, 0, 0.24, 0);
    k.add(car, body, WHITE);
    k.add(car, cabin, INK);
    k.box(car, 0.43, 0.05, 0.46, WHITE, 0, 0.575, -0.11);
    for (const z of [-0.33, 0.33]) k.cyl(car, 0.12, 0.12, 0.59, SLATE, 0, 0.12, z, "x", 16);
    k.box(car, 0.44, 0.06, 0.03, SKY, 0, 0.25, 0.555);
    k.box(car, 0.44, 0.06, 0.03, RED, 0, 0.28, -0.555);
    k.cyl(car, 0.15, 0.17, 0.07, INK, 0, 0.63, -0.1);
    const lidar = k.group(car, 0, 0.75, -0.1);
    k.cyl(lidar, 0.11, 0.14, 0.19, BLUE, 0, 0, 0, "y", 14);
    k.box(lidar, 0.13, 0.09, 0.05, WHITE, 0, 0, 0.12);
    return { car, lidar, direction };
  });

  // right-hand traffic: outer lane counter-clockwise, inner lane clockwise
  return (t) => {
    for (const { car, lidar, direction } of cars) {
      const at = pose((direction * t) / LOOP + (direction > 0 ? 0.05 : 0.62), MID + direction * LANE);
      if (direction < 0) at.yaw += Math.PI;
      place(car, at);
      lidar.rotation.y = TAU * fract((10 * t) / LOOP);
    }
  };
}

// ---------------------------------------------------------------- cloud and parcels
function amazon(T, k) {
  const { root } = k;
  k.slab(root, 7.7, 4.5, 0.18, 0.4, SLATE, 0, 0, 0);

  const lights = [];
  [-3.15, -2.2, 2.2, 3.15].forEach((x, i) => {
    const h = i === 0 || i === 3 ? 1.95 : 1.55;
    k.box(root, 0.82, h, 1.1, BLUE, x, 0.18, -0.1, k.standing);
    k.box(root, 0.66, h - 0.2, 0.05, INK, x, 0.28, 0.46, k.standing);
    for (let row = 0; row < 3; row++) {
      const mesh = k.box(
        root,
        0.5,
        0.11,
        0.05,
        [SKY, YELLOW, WHITE][(row + i) % 3],
        x,
        0.55 + (row * (h - 0.7)) / 2,
        0.495,
      );
      lights.push({ mesh, offset: i * 0.17 + row * 0.31 });
    }
  });

  const cloud = k.group(root);
  const ball = new T.SphereGeometry(1, 24, 16);
  for (const [x, y, z, r] of [
    [0, 2.95, -0.7, 0.88],
    [-0.95, 2.78, -0.6, 0.72],
    [0.98, 2.82, -0.65, 0.76],
    [-1.75, 2.6, -0.6, 0.5],
    [1.82, 2.6, -0.6, 0.52],
    [-0.45, 2.6, -0.1, 0.62],
    [0.55, 2.58, -0.1, 0.6],
  ])
    k.add(cloud, ball, WHITE, x, y, z).scale.set(r, r * 0.96, r);

  // cords start inside the cloud's lower lobes
  const parcels = [
    [-1.3, -0.35],
    [-0.43, -0.1],
    [0.43, -0.1],
    [1.3, -0.35],
  ].map(([x, z], i) => {
    const swing = k.group(cloud, x, 2.45, z);
    const cord = k.box(swing, 0.045, 1, 0.045, INK, 0, 0, 0, k.hanging);
    const parcel = k.group(swing);
    k.box(parcel, 0.54, 0.5, 0.54, ORANGE, 0, -0.25, 0);
    k.box(parcel, 0.13, 0.515, 0.555, CREAM, 0, -0.25, 0);
    return { swing, cord, parcel, offset: i * 0.29 };
  });

  return (t) => {
    cloud.position.y = 0.05 * wave(t, 1);
    for (const { swing, cord, parcel, offset } of parcels) {
      const length = 0.88 + 0.3 * wave(t, 1, offset);
      cord.scale.y = length;
      parcel.position.y = -length;
      parcel.rotation.y = 0.3 * wave(t, 1, offset + 0.3);
      swing.rotation.z = 0.07 * wave(t, 3, offset);
      swing.rotation.x = 0.06 * wave(t, 2, offset);
    }
    for (const { mesh, offset } of lights) mesh.scale.x = 0.34 + 0.18 * wave(t, 4, offset);
  };
}

// ---------------------------------------------------------------- charging stop
function tesla(T, k) {
  const { root } = k;
  k.slab(root, 7.7, 4.5, 0.16, 0.4, SLATE, 0, 0, 0);
  for (const x of [-2.75, 1.35]) k.box(root, 0.09, 0.03, 2.5, WHITE, x, 0.17, 0.75);

  // arches: a rounded frame with an open center
  const frame = k.roundedRect(0.98, 2.1, 0.34);
  const opening = k.roundedRect(0.44, 1.3, 0.2);
  frame.holes.push(
    new T.Path(
      opening
        .getPoints(6)
        .map((p) => new T.Vector2(p.x, p.y + 0.06))
        .reverse(),
    ),
  );
  const arch = k.extrude(frame, 0.36, 0.05);
  for (const x of [-2.4, -0.9, 0.6]) {
    k.add(root, arch, WHITE, x, 1.24, -1.35);
    k.box(root, 1.2, 0.1, 0.7, INK, x, 0.21, -1.35);
    k.box(root, 0.36, 0.09, 0.05, RED, x, 2.09, -1.16);
  }

  // car: nose toward +X so its profile faces the viewer
  const car = k.group(root, -0.7, 0.16, 0.85);
  const wheel = 0.31,
    well = 0.37,
    axles = [-1.05, 1.08],
    low = 0.17;
  const pts = [[-1.68, low]];
  for (const cx of axles) {
    pts.push([cx - well, low]);
    for (let i = 0; i <= 8; i++) {
      const a = Math.PI * (1 - i / 8);
      pts.push([cx + well * Math.cos(a), wheel + well * Math.sin(a)]);
    }
    pts.push([cx + well, low]);
  }
  pts.push(
    [1.64, low],
    [1.7, 0.36],
    [1.62, 0.56],
    [1.2, 0.72],
    [0.6, 0.79],
    [-1.1, 0.84],
    [-1.64, 0.82],
    [-1.7, 0.55],
  );
  k.add(car, k.extrude(k.outline(pts), 1.36, 0.05), RED);
  k.box(car, 2.9, 0.3, 0.9, INK, 0, 0.32, 0);
  k.add(
    car,
    k.extrude(
      k.outline([
        [-1.42, 0.79],
        [0.88, 0.74],
        [0.24, 1.18],
        [-0.12, 1.24],
        [-0.55, 1.2],
      ]),
      1.12,
      0.09,
    ),
    INK,
  );
  // red roof rails trace the fastback line on both sides
  for (const z of [-0.5, 0.5]) {
    k.bar(car, [0.86, 0.79, z], [0.2, 1.22, z], 0.07, RED);
    k.bar(car, [-0.1, 1.25, z], [-1.38, 0.84, z], 0.07, RED);
  }
  for (const x of axles) {
    for (const s of [-1, 1]) {
      k.cyl(car, wheel, wheel, 0.24, 0x0d1318, x, wheel, s * 0.57, "z", 24);
      k.cyl(car, 0.2, 0.2, 0.04, GREY, x, wheel, s * 0.69, "z", 10);
    }
  }
  for (const z of [-0.47, 0.47]) k.box(car, 0.2, 0.07, 0.3, WHITE, 1.58, 0.57, z).rotation.z = -0.5;
  k.box(car, 0.05, 0.07, 1.1, ORANGE, -1.69, 0.66, 0);

  // cable and the charge running along it into the rear quarter
  const cable = new T.CatmullRomCurve3(
    [
      [-2.05, 1.0, -1.2],
      [-1.95, 1.25, -0.8],
      [-1.95, 1.3, -0.35],
      [-2.0, 1.12, 0.02],
      [-2.05, 0.88, 0.21],
    ].map((p) => new T.Vector3(...p)),
  );
  k.add(root, new T.TubeGeometry(cable, 28, 0.05, 8), INK);
  const bead = new T.SphereGeometry(0.1, 12, 8);
  const beads = [0, 1, 2].map((i) => ({ mesh: k.add(root, bead, YELLOW), offset: i / 3 }));

  // bolt: yellow face on a larger dark backing
  const bolt = k.group(root, 2.65, 2.15, -0.35);
  const zig = [
    [0.12, 1.35],
    [-0.72, -0.18],
    [-0.08, -0.18],
    [-0.34, -1.35],
    [0.72, 0.32],
    [0.08, 0.32],
    [0.52, 1.35],
  ];
  const big = zig.map(([x, y]) => [x * 1.17, y * 1.09]);
  k.add(bolt, k.extrude(k.outline(big), 0.22), INK, 0, 0, -0.12);
  k.add(bolt, k.extrude(k.outline(zig), 0.42, 0.06), YELLOW, 0, 0, 0.08);
  k.cyl(root, 0.62, 0.74, 0.3, WHITE, 2.65, 0.3, -0.35, "y", 28);

  return (t) => {
    bolt.position.y = 2.15 + 0.07 * wave(t, 2);
    bolt.rotation.y = 0.35 + 0.3 * wave(t, 1);
    bolt.scale.setScalar(1 + 0.03 * wave(t, 4));
    for (const { mesh, offset } of beads) {
      const p = fract((4 * t) / LOOP + offset);
      cable.getPoint(p, mesh.position);
      mesh.scale.setScalar(0.001 + Math.sin(Math.PI * p));
    }
  };
}

// ---------------------------------------------------------------- drafting table
function figma(T, k) {
  const { root } = k;
  k.slab(root, 7.7, 4.6, 0.16, 0.35, PURPLE, 0, 0, 0);
  k.slab(root, 7.3, 4.2, 0.08, 0.2, WHITE, 0, 0.14, 0, 0.02);
  const TOP = 0.22;
  for (const x of [-2.4, -0.8, 0.8, 2.4]) k.box(root, 0.03, 0.012, 4.0, SKY, x, TOP, 0);
  for (const z of [-0.9, 0.9]) k.box(root, 7.1, 0.012, 0.03, SKY, 0, TOP, z);

  // the pencil tip follows the very line it appears to be drawing
  const track = (a, out) => out.set(0.95 * Math.sin(a), TOP + 0.02, 0.2 + 0.5 * Math.sin(2 * a));
  const loop = [];
  for (let i = 0; i < 40; i++) loop.push(track((i * TAU) / 40, new T.Vector3()));
  k.add(root, new T.TubeGeometry(new T.CatmullRomCurve3(loop, true), 90, 0.045, 6, true), BLUE);

  // giant pencil, pivoting on its point
  const pencil = k.group(root);
  k.cyl(pencil, 0.08, 0.005, 0.2, INK, 0, 0.1, 0, "y", 12);
  k.cyl(pencil, 0.29, 0.08, 0.46, WOOD, 0, 0.43, 0, "y", 12);
  k.cyl(pencil, 0.29, 0.29, 1.95, YELLOW, 0, 1.635, 0, "y", 6);
  k.cyl(pencil, 0.3, 0.3, 0.12, INK, 0, 2.4, 0, "y", 6);
  k.cyl(pencil, 0.28, 0.28, 0.24, GREY, 0, 2.72, 0, "y", 18);
  k.cyl(pencil, 0.22, 0.27, 0.26, PINK, 0, 2.96, 0, "y", 18);

  // sliding ruler with alternating tick lengths
  const ruler = k.group(root, 0, TOP + 0.12, 1.62);
  k.box(ruler, 5.6, 0.14, 0.72, ORANGE, 0, 0, 0);
  for (let i = 0; i < 11; i++) {
    const d = i % 2 ? 0.2 : 0.38;
    k.box(ruler, 0.055, 0.02, d, INK, -2.5 + i * 0.5, 0.075, -0.36 + d / 2);
  }

  // eraser in a blue sleeve
  const eraser = k.group(root, 2.7, TOP + 0.3, 0.45);
  k.add(eraser, k.extrude(k.roundedRect(1.25, 0.52, 0.12), 0.66, 0.06), PINK);
  k.box(eraser, 0.68, 0.55, 0.69, BLUE, 0.16, 0, 0);

  // standing set square
  const square = new T.Shape(
    [
      [-0.8, -0.8],
      [0.8, -0.8],
      [-0.8, 0.95],
    ].map(([x, y]) => new T.Vector2(x, y)),
  );
  square.holes.push(
    new T.Path(
      [
        [-0.5, -0.5],
        [-0.5, 0.2],
        [0.14, -0.5],
      ].map(([x, y]) => new T.Vector2(x, y)),
    ),
  );
  const triangle = k.group(root, 2.65, TOP + 0.86, -1.5);
  k.add(triangle, k.extrude(square, 0.2, 0.03), GREEN);

  // compass sweeping around its own drawn circle
  const compass = k.group(root, -2.4, TOP, -0.5);
  k.add(root, new T.TorusGeometry(0.72, 0.045, 6, 44).rotateX(Math.PI / 2), RED, -2.4, TOP + 0.02, -0.5);
  k.bar(compass, [0, 0.03, 0], [0.36, 1.85, 0], 0.13, RED);
  k.bar(compass, [0.72, 0.28, 0], [0.36, 1.85, 0], 0.13, RED);
  k.cyl(compass, 0.07, 0.01, 0.28, INK, 0.72, 0.15, 0, "y", 10);
  k.add(compass, new T.SphereGeometry(0.18, 16, 12), YELLOW, 0.36, 1.87, 0);
  k.cyl(compass, 0.06, 0.06, 0.34, INK, 0.36, 2.15, 0, "y", 10);

  return (t) => {
    track(TAU * fract(t / LOOP), pencil.position);
    pencil.rotation.z = -0.48 - 0.09 * wave(t, 2);
    pencil.rotation.x = -0.26 + 0.07 * wave(t, 1, 0.2);
    ruler.position.x = -0.25 + 0.4 * wave(t, 1);
    eraser.position.x = 2.7 + 0.22 * wave(t, 3);
    eraser.rotation.y = 0.22 + 0.1 * wave(t, 1, 0.3);
    triangle.rotation.y = 0.2 + 0.18 * wave(t, 1, 0.6);
    compass.rotation.y = TAU * fract(t / LOOP);
  };
}

// ---------------------------------------------------------------- kinetic voxel landscape
function microsoft(T, k) {
  const { root } = k;
  const COLS = 8,
    ROWS = 5,
    CELL = 0.9,
    FLOOR = 0.16;
  k.slab(root, 7.7, 4.75, FLOOR, 0.25, INK, 0, 0, 0);
  const colors = [BLUE, GREEN, YELLOW, ORANGE];
  const blocks = [];
  for (let ix = 0; ix < COLS; ix++) {
    for (let iz = 0; iz < ROWS; iz++) {
      const x = (ix - (COLS - 1) / 2) * CELL,
        z = (iz - (ROWS - 1) / 2) * CELL;
      // terrain climbs toward the back, so front blocks never hide the peak
      const peak =
        1.15 * Math.exp(-((ix - 2) ** 2 / 3 + iz ** 2 / 3)) +
        0.55 * Math.exp(-((ix - 6) ** 2 / 2 + (iz - 1) ** 2 / 2));
      const height = 0.4 + 0.2 * (ROWS - 1 - iz) + peak;
      const mesh = k.box(
        root,
        CELL - 0.08,
        height,
        CELL - 0.08,
        colors[Math.floor((ix + iz) / 3)],
        x,
        FLOOR,
        z,
        k.standing,
      );
      blocks.push({ mesh, height, offset: -(ix * 0.11 + iz * 0.08) });
    }
  }
  // blocks grow from a fixed floor; tallest reach is about 3.4
  return (t) => {
    for (const { mesh, height, offset } of blocks) {
      mesh.scale.y = height + 0.42 * (1 + wave(t, 2, offset));
    }
  };
}

const EXHIBITS = new Map([
  ["SpaceX", spacex],
  ["Waymo", waymo],
  ["Amazon", amazon],
  ["Tesla", tesla],
  ["Figma", figma],
  ["Microsoft", microsoft],
]);

export function exhibit(T, name) {
  const build = EXHIBITS.get(name);
  if (!build) return null;
  const k = kit(T);
  k.root.name = `exhibit-${name}`;
  const animate = build(T, k);
  animate(0);
  return { root: k.root, animate };
}
