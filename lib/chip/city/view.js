// Same projection for rooftop guidance, the WebGL scene and the paper map.
export const yaw = Math.PI * 0.14,
  elevation = Math.PI * 0.275;
export const cs = Math.cos(yaw),
  sn = Math.sin(yaw),
  sinE = Math.sin(elevation),
  cosE = Math.cos(elevation);
export const height = 11.4;

export function frame(w, h, s, menu) {
  const landscape = w / h > 1.12;
  const span = menu
    ? Math.min(107, Math.max(46, landscape ? (52 * w) / h : (57 * w) / h))
    : Math.min(86, Math.max(36, (43 * w) / h));
  const px = w / span;
  let x = s.x,
    z = s.z,
    y = height;
  let pilot = { x, z };
  if (menu) {
    // Leave room on the left for the dispatch note. In portrait it sits below.
    const right = landscape ? Math.min(17, span * 0.157) : 0;
    const down = (h / px) * (landscape ? 0.1 : h < 605 ? 0.265 : 0.21);
    x = -cs * right + (sn * down) / sinE;
    z = sn * right + (cs * down) / sinE;
    y = 6;
    const offsetX = landscape ? 0.084 * span : -0.12 * span;
    const offsetZ =
      (Math.min(23, (h / px) * (landscape ? 0.23 : h < 605 ? -0.03 : 0.01)) + (height - y) * cosE) / sinE;
    pilot = { x: x + cs * offsetX + sn * offsetZ, z: z - sn * offsetX + cs * offsetZ };
  }
  const project = (point, level = height) => {
    const dx = point.x - x,
      dz = point.z - z;
    return [w / 2 + px * (cs * dx - sn * dz), h / 2 + px * ((sn * dx + cs * dz) * sinE - (level - y) * cosE)];
  };
  return { x, y, z, span, w, h, px, project, pilot, menu };
}
