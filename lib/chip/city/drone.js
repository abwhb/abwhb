// Chip Drop hero courier. Pass THREE as T; nose faces local +Z, Y up, centered on the origin.
// root is never touched by animate(), so the caller owns its position and yaw.

export function courier(T) {
  const paint = (color, roughness = 0.5, glow = 0) =>
    new T.MeshStandardMaterial({
      color,
      roughness,
      metalness: 0.05,
      emissive: glow ? color : 0x000000,
      emissiveIntensity: glow,
    });
  const yellow = paint(0xffc91f, 0.42);
  const black = paint(0x182127, 0.6);
  const grey = paint(0x5d6b75, 0.5);
  const gold = paint(0xf0a22e, 0.35);
  const white = paint(0xf7f4ea, 0.45);
  const sky = paint(0x5fcfff, 0.25, 0.6);
  const red = paint(0xe5392c, 0.4, 0.3);
  const kraft = paint(0xd39a5b, 0.85);
  const outline = new T.MeshLambertMaterial({ color: 0x182127, side: T.BackSide });

  // shared geometry: boxes are unit sized and scaled per mesh
  const cube = new T.BoxGeometry(1, 1, 1);
  const hanging = new T.BoxGeometry(1, 1, 1).translate(0, -0.5, 0); // pivot at the top
  const blade = new T.BoxGeometry(1, 1, 1).translate(0.5, 0, 0); // pivot at the hub
  const guard = new T.TorusGeometry(0.79, 0.073, 8, 36).rotateX(Math.PI / 2);
  const trim = new T.TorusGeometry(0.79, 0.084, 6, 36).rotateX(Math.PI / 2);
  const motor = new T.CylinderGeometry(0.17, 0.21, 0.3, 16);
  const cap = new T.CylinderGeometry(0.07, 0.11, 0.09, 14);
  const lampRim = new T.CylinderGeometry(0.17, 0.17, 0.12, 18).rotateX(Math.PI / 2);
  const lampGlass = new T.CylinderGeometry(0.125, 0.125, 0.14, 18).rotateX(Math.PI / 2);

  const root = new T.Group();
  root.name = "courier";

  function group(parent, x, y, z) {
    const g = new T.Group();
    g.position.set(x, y, z);
    parent.add(g);
    return g;
  }
  function add(parent, geometry, material, x, y, z) {
    const mesh = new T.Mesh(geometry, material);
    mesh.position.set(x, y, z);
    mesh.castShadow = mesh.receiveShadow = true;
    parent.add(mesh);
    return mesh;
  }
  function box(parent, w, h, d, material, x, y, z, geometry = cube) {
    const mesh = add(parent, geometry, material, x, y, z);
    mesh.scale.set(w, h, d);
    return mesh;
  }
  // square bar between two points
  const up = new T.Vector3(0, 1, 0);
  function bar(parent, from, to, thick, material) {
    const a = new T.Vector3(...from),
      b = new T.Vector3(...to);
    const mesh = box(parent, thick, a.distanceTo(b), thick, material, 0, 0, 0);
    mesh.position.addVectors(a, b).multiplyScalar(0.5);
    mesh.quaternion.setFromUnitVectors(up, b.sub(a).normalize());
    return mesh;
  }
  // slab with rounded corners in plan view and beveled top and bottom edges
  function slab(w, d, h, r, bevel) {
    const x = w / 2,
      y = d / 2;
    const shape = new T.Shape();
    shape.moveTo(-x + r, -y);
    shape.lineTo(x - r, -y);
    shape.quadraticCurveTo(x, -y, x, -y + r);
    shape.lineTo(x, y - r);
    shape.quadraticCurveTo(x, y, x - r, y);
    shape.lineTo(-x + r, y);
    shape.quadraticCurveTo(-x, y, -x, y - r);
    shape.lineTo(-x, -y + r);
    shape.quadraticCurveTo(-x, -y, -x + r, -y);
    const depth = h - 2 * bevel;
    return new T.ExtrudeGeometry(shape, {
      depth,
      steps: 1,
      curveSegments: 5,
      bevelEnabled: true,
      bevelThickness: bevel,
      bevelSize: bevel,
      bevelOffset: -bevel,
      bevelSegments: 3,
    })
      .translate(0, 0, -depth / 2)
      .rotateX(-Math.PI / 2);
  }

  // `body` carries every flight motion; the offset centers the model's height on the origin
  const REST_Y = 0.14;
  const body = group(root, 0, REST_Y, 0);

  // fuselage
  const hull = slab(1.34, 1.76, 0.5, 0.36, 0.1);
  add(body, hull, yellow, 0, 0.16, 0);
  const ink = add(body, hull, outline, 0, 0.16, 0);
  ink.scale.set(1.035, 1.09, 1.03);
  ink.castShadow = ink.receiveShadow = false;
  add(body, slab(1.04, 1.4, 0.24, 0.24, 0.05), black, 0, -0.16, 0);
  for (const x of [-0.2, 0.2]) box(body, 0.13, 0.03, 0.2, black, x, 0.405, -0.7); // racing stripes
  box(body, 0.42, 0.07, 0.05, red, 0, 0.17, -0.88);
  box(body, 0.34, 0.1, 0.05, black, 0, 0.12, 0.87);
  for (const x of [-0.37, 0.37]) {
    add(body, lampRim, black, x, 0.18, 0.87);
    add(body, lampGlass, sky, x, 0.18, 0.9);
  }

  // the chip: each pin bar crosses the whole package, so it reads on both sides
  const chip = group(body, 0, 0.41, 0.03);
  for (let i = 0; i < 4; i++) {
    const at = -0.33 + i * 0.22;
    box(chip, 1.2, 0.05, 0.095, gold, 0, 0.035, at);
    box(chip, 0.095, 0.05, 1.2, gold, at, 0.035, 0);
  }
  add(chip, slab(1.0, 1.0, 0.16, 0.08, 0.03), black, 0, 0.1, 0);
  box(chip, 0.62, 0.04, 0.62, white, 0, 0.19, 0);
  box(chip, 0.5, 0.05, 0.5, black, 0, 0.2, 0);
  const core = box(chip, 0.3, 0.06, 0.3, sky, 0, 0.21, 0);
  box(chip, 0.08, 0.03, 0.08, gold, -0.4, 0.19, 0.4); // pin-one mark

  // arms and rotors
  const HUB = 1.355;
  const rotors = [];
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      bar(body, [sx * 0.42, 0.14, sz * 0.52], [sx * HUB, 0.16, sz * HUB], 0.17, yellow);
      bar(body, [sx * 0.84, 0.152, sz * 0.9], [sx * 0.98, 0.154, sz * 1.03], 0.2, black);
      const pod = group(body, sx * HUB, 0.2, sz * HUB);
      add(pod, guard, yellow, 0, 0.14, 0);
      add(pod, trim, black, 0, 0.05, 0);
      box(pod, 1.56, 0.05, 0.07, black, 0, 0.03, 0).rotation.y = (sx * sz * Math.PI) / 4;
      add(pod, motor, grey, 0, 0.02, 0);
      const spin = group(pod, 0, 0.21, 0);
      for (let i = 0; i < 3; i++) {
        box(spin, 0.7, 0.03, 0.15, black, 0, 0, 0, blade).rotation.y = (i * Math.PI * 2) / 3;
      }
      add(spin, cap, yellow, 0, 0.045, 0);
      spin.rotation.y = sx + sz * 0.4;
      rotors.push({ spin, start: spin.rotation.y, direction: sx * sz });
    }
  }

  // landing skids
  for (const x of [-1, 1]) {
    box(body, 0.09, 0.09, 1.5, black, x * 0.68, -0.72, 0);
    for (const z of [-0.45, 0.45]) bar(body, [x * 0.44, -0.18, z], [x * 0.68, -0.7, z], 0.075, grey);
  }

  // package: hangs from the belly on two lines, held by two side claws
  const LINE = 0.2;
  const sling = group(body, 0, -0.26, 0);
  const lines = [-0.2, 0.2].map((x) => box(sling, 0.035, LINE, 0.035, grey, x, 0, 0, hanging));
  const claws = [-1, 1].map((side) => {
    const mesh = box(sling, 0.06, 0.42, 0.24, gold, side * 0.44, 0, 0, hanging);
    return { mesh, side };
  });
  const parcel = group(sling, 0, -LINE, 0);
  box(parcel, 0.76, 0.52, 0.76, kraft, 0, -0.26, 0);
  box(parcel, 0.78, 0.54, 0.14, white, 0, -0.26, 0);
  box(parcel, 0.14, 0.535, 0.78, sky, 0, -0.26, 0);

  let last = null,
    phase = 0,
    thrust = 0,
    pace = 0,
    drop = 0;

  // Rotor phase is accumulated, because t * changingSpeed would make the blades jump.
  function animate(t, speed, boost, dwell) {
    const dt = last === null ? 0 : Math.min(0.1, Math.max(0, t - last));
    last = t;
    // Eased, since a delivery or a wall can take dwell or speed to 0 in one frame.
    pace += (Math.min(1, Math.max(0, speed)) - pace) * (1 - Math.exp(-12 * dt));
    drop += (Math.min(1, Math.max(0, dwell)) - drop) * (1 - Math.exp(-16 * dt));
    thrust += ((boost ? 1 : 0) - thrust) * (1 - Math.exp(-9 * dt));

    // Peak 30 rad/s keeps three blades from strobing backwards even at 30 fps.
    phase = (phase + dt * (16 + 9 * pace + 5 * thrust)) % (Math.PI * 2);
    for (const { spin, start, direction } of rotors) spin.rotation.y = start + direction * phase;

    // lean into travel, sway a little, settle level for the drop
    const calm = 1 - drop;
    const lean = (0.2 * pace + 0.08 * thrust * pace) * (1 - 0.7 * drop);
    body.rotation.x = lean + 0.018 * Math.sin(t * 2.1) * calm;
    body.rotation.z = (0.022 + 0.035 * pace) * Math.sin(t * 2.7) * calm;
    body.position.y = REST_Y + 0.035 * Math.sin(t * 3.2) * calm;

    // the package trails behind, then lowers as the claws open
    const ease = drop * drop * (3 - 2 * drop);
    sling.rotation.x = 0.35 * lean + 0.05 * Math.sin(t * 2.6 + 0.7) * calm;
    sling.rotation.z = -0.6 * body.rotation.z;
    const length = LINE + 0.16 * ease;
    parcel.position.y = -length;
    for (const line of lines) line.scale.y = length;
    for (const { mesh, side } of claws) mesh.rotation.z = side * 0.6 * ease;

    const pulse = 0.3 + 0.02 * Math.sin(t * 4) + 0.08 * thrust + 0.06 * ease;
    core.scale.x = core.scale.z = pulse;
  }

  animate(0, 0, false, 0);
  return { root, animate };
}
