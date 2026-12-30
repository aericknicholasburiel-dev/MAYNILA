"use strict";

function Vr(a, x, y, z, r, w, col = 13225683) {
  const front = z > 0.01 ? 1 : 0;
  if (kmLod === 0) {
    // wheel arch shade so the body is not see-through behind the tyre
    a.box(x, y + r * 0.1, z, w * 2.1, r * 1.7, r * 1.85, 1118481, N & ~32);
    if (kmWheelsOut) kmWheelsOut.push({ x, y, z, r, w, front });
    return;
  }
  const seg = kmLod === 1 ? 8 : 5,
    f = (d, m, s) => [m, y + Math.sin(d) * s, z + Math.cos(d) * s],
    inner = r * 0.62;
  for (let i = 0; i < seg; i++) {
    const d0 = (i / seg) * Math.PI * 2,
      d1 = ((i + 1) / seg) * Math.PI * 2,
      xi = x - w / 2,
      xo = x + w / 2;
    // tread
    a.quad(f(d0, xi, r), f(d0, xo, r), f(d1, xo, r), f(d1, xi, r), 1513498);
    // sidewalls (outer face slightly proud so the rim reads)
    a.quad(f(d1, xo, r), f(d1, xo, inner), f(d0, xo, inner), f(d0, xo, r), 2237222);
    a.quad(f(d0, xi, r), f(d0, xi, inner), f(d1, xi, inner), f(d1, xi, r), 2237222);
    if (kmLod === 1) {
      a.tri([xo + 0.01, y, z], f(d1, xo + 0.01, inner), f(d0, xo + 0.01, inner), col);
      a.tri([xi - 0.01, y, z], f(d0, xi - 0.01, inner), f(d1, xi - 0.01, inner), col);
    }
  }
}
// --- car shell: lower body + cabin, glass, interior -------------------
function kmCarShell(a, o) {
  const { L, W, suv } = o,
    paint = o.paint,
    seg = kmLod === 0 ? 16 : kmLod === 1 ? 9 : 5,
    p = kmLod === 2 ? 0.72 : 0.6,
    belt = o.belt ?? 1.02,
    nose = o.nose ?? 0.9,
    y0 = o.floor ?? 0.3;
  const half = W / 2,
    zR = -L / 2,
    zF = L / 2;
  // lower body: taper into the bumpers at both ends
  const prof = [
    { z: zR + 0.02, w: half * 0.86, y0: y0 + 0.12, y1: belt - 0.09, topW: 0.94, p },
    { z: zR + 0.24, w: half * 0.96, y0: y0 + 0.03, y1: belt - 0.02, topW: 0.93, p },
    { z: zR + 0.95, w: half, y0: y0, y1: belt, topW: 0.9, p },
    { z: zR + (L - 2.1) * 0.5 + 0.35, w: half, y0: y0, y1: belt + 0.01, topW: 0.9, p },
    { z: zF - 0.95, w: half, y0: y0, y1: belt, topW: 0.9, p },
    { z: zF - 0.3, w: half * 0.95, y0: y0 + 0.02, y1: belt - 0.03, topW: 0.92, p },
    { z: zF - 0.06, w: half * 0.85, y0: y0 + 0.1, y1: belt - 0.1, topW: 0.94, p },
  ];
  kmShell(a, prof, paint, seg, true, true);
  if (kmLod === 2) return;
  // cabin / greenhouse with sloped windscreen and rear window
  const cw = half * (o.cabin ?? 0.9),
    roof = o.roof ?? (suv ? 1.82 : 1.46),
    cBack = o.cabinBack ?? zR + (suv ? 0.55 : 0.95),
    cFront = o.cabinFront ?? zF - (suv ? 1.5 : 1.45),
    base = belt - 0.02;
  const cprof = [
    { z: cBack - 0.16, w: cw * 0.95, y0: base, y1: base + 0.06, topW: 0.97, p: 0.8 },
    { z: cBack, w: cw, y0: base, y1: roof - (suv ? 0.12 : 0.2), topW: 0.92, p: 0.72 },
    { z: cBack + 0.42, w: cw, y0: base, y1: roof, topW: 0.86, p: 0.66 },
    { z: cFront - 0.42, w: cw, y0: base, y1: roof, topW: 0.86, p: 0.66 },
    { z: cFront, w: cw, y0: base, y1: roof - (suv ? 0.1 : 0.22), topW: 0.92, p: 0.72 },
    { z: cFront + 0.16, w: cw * 0.95, y0: base, y1: base + 0.06, topW: 0.97, p: 0.8 },
  ];
  kmShell(a, cprof, paint, seg, true, true);
  if (kmLod === 1) return;
  const gx = cw + 0.012,
    wTop = roof - 0.06,
    wBot = base + 0.1;
  // windscreen + rear window (full glass)
  kmPanel(a, [
    [-cw * 0.9, base + 0.12, cFront + 0.03],
    [cw * 0.9, base + 0.12, cFront + 0.03],
    [cw * 0.8, roof - 0.12, cFront - 0.5],
    [-cw * 0.8, roof - 0.12, cFront - 0.5],
  ], KM_GLASS);
  kmPanel(a, [
    [cw * 0.88, base + 0.12, cBack - 0.03],
    [-cw * 0.88, base + 0.12, cBack - 0.03],
    [-cw * 0.78, roof - 0.14, cBack + 0.48],
    [cw * 0.78, roof - 0.14, cBack + 0.48],
  ], KM_GLASS);
      for (const sx of [-1, 1]) {
      kmTube(a, [sx * cw * 0.12, base + 0.14, cFront + 0.045], [sx * cw * 0.52, base + 0.27, cFront - 0.10], 0.012, 0.012, 0x303738, 4);
      kmTube(a, [sx * cw * 0.38, base + 0.24, cFront - 0.065], [sx * cw * 0.77, base + 0.35, cFront - 0.19], 0.016, 0.016, 0x303738, 4);
    }
    // side glass: only the upper half, so the interior shows through the opening
  const zm = (cBack + cFront) / 2;
  for (const sx of [-1, 1]) {
    const x = sx * gx;
    kmPanel(a, [
      [x, wBot + 0.16, cFront - 0.52],
      [x, wBot + 0.16, zm + 0.03],
      [x, wTop, zm + 0.03],
      [x, wTop, cFront - 0.52],
    ], KM_GLASS);
    kmPanel(a, [
      [x, wBot + 0.16, zm - 0.03],
      [x, wBot + 0.16, cBack + 0.5],
      [x, wTop, cBack + 0.5],
      [x, wTop, zm - 0.03],
    ], KM_GLASS);
    // B-pillar + door seam
    a.box(x * 1.005, (wBot + wTop) / 2, zm, 0.03, wTop - wBot + 0.04, 0.09, we(paint, 0.55), N);
    a.box(x * 1.01, base + 0.42, cFront - 1.24, 0.02, 0.68, 0.02, we(paint, 0.42), N);
    // handle
    a.box(x * 1.03, base + 0.2, cFront - 1.05, 0.05, 0.05, 0.2, 1973790, N);
    // sill
    a.box(x * 1.03, base + 0.2, zm - 0.28, 0.05, 0.05, 0.18, 1973790, N);
      a.box(x * 0.99, y0 + 0.06, (zR + zF) / 2, 0.06, 0.12, L * 0.62, we(paint, 0.55), N);
  }
  // interior: dash, wheel, seats — visible through the open windows
  const dz = cFront - 0.28;
  a.box(0, base + 0.12, dz, cw * 1.5, 0.22, 0.34, 2499104, N);
  kmTube(a, [-0.34, base + 0.02, dz + 0.18], [-0.34, base + 0.4, dz - 0.02], 0.03, 0.03, 1907997, 5);
  a.box(-0.34, base + 0.42, dz - 0.04, 0.3, 0.04, 0.3, 1447446, N);
  for (const sx of [-0.38, 0.38]) {
    a.box(sx, base + 0.2, dz - 0.62, 0.44, 0.2, 0.44, 3487032, N);
    a.box(sx, base + 0.44, dz - 0.78, 0.4, 0.42, 0.14, 3223857, N);
  }
  a.box(0, base + 0.2, cBack + 0.75, cw * 1.5, 0.18, 0.5, 3223857, N);
  a.box(0, base + 0.38, cBack + 0.52, cw * 1.5, 0.38, 0.12, 3223857, N);
  // mirrors
  kmMirror(a, -half * 0.98, base + 0.26, cFront - 0.1, paint, 1);
  kmMirror(a, half * 0.98, base + 0.26, cFront - 0.1, paint, 1);
  // lamps, grille, plates
  const lampY = belt - (suv ? 0.24 : 0.2);
  kmHeadlamp(a, -half * 0.66, lampY, zF - 0.05, suv ? 0.36 : 0.3, 0.15);
  kmHeadlamp(a, half * 0.66, lampY, zF - 0.05, suv ? 0.36 : 0.3, 0.15);
  kmTaillamp(a, -half * 0.66, lampY, zR + 0.02, suv ? 0.32 : 0.28, 0.15);
  kmTaillamp(a, half * 0.66, lampY, zR + 0.02, suv ? 0.32 : 0.28, 0.15);
  a.box(0, lampY - 0.14, zF - 0.02, half * 0.62, 0.2, 0.08, 1447446, N);
  for (let i = -2; i <= 2; i++) a.box(i * half * 0.2, lampY - 0.14, zF + 0.01, 0.03, 0.18, 0.04, 1118481, N);
  a.box(0, y0 + 0.22, zF + 0.01, half * 1.7, 0.14, 0.07, we(paint, 0.5), N);
  a.box(0, y0 + 0.24, zR - 0.01, half * 1.7, 0.14, 0.07, we(paint, 0.5), N);
  kmPlate(a, kmAtlas, 0, y0 + 0.26, zF + 0.06, false);
  kmPlate(a, kmAtlas, 0, y0 + 0.26, zR - 0.06, true);
  if (kmLod) return;
  // ---- near-only trim: bumpers, arches, wipers, badges, interior bits ----
  const dark = we(paint, 0.34),
    wb = o.wz || [zF - 0.88, zR + 0.88],
    wr = o.wr || 0.33;
  for (const bz of [zF + 0.01, zR - 0.01]) kmTube(a, [-half * 0.97, y0 + 0.24, bz], [half * 0.97, y0 + 0.24, bz], 0.085, 0.085, dark, 7);
  for (const bz of wb)
    for (const sx of [-1, 1]) {
      const x = sx * (half - 0.01);
      a.box(x, wr + 0.1, bz, 0.07, wr * 0.7, wr * 3.1, we(paint, 0.62), N);
      a.box(x * 1.02, y0 + 0.45, bz - wr * 1.5, 0.05, 0.06, wr * 0.5, we(paint, 0.5), N);
    }
  for (const sx of [-1, 1]) {
    a.box(sx * half * 0.96, belt - 0.3, zF - 0.02, 0.09, 0.06, 0.05, 16429575, N);
    a.box(sx * half * 0.96, belt - 0.3, zR + 0.02, 0.09, 0.06, 0.05, 12331538, N);
  }
  kmTube(a, [-0.26, y0 + 0.2, zR - 0.03], [-0.2, y0 + 0.16, zR - 0.12], 0.045, 0.05, 11053224, 5);
  for (const sx of [-1, 1]) a.box(sx * cw * 0.5, roof - 0.14, cFront - 0.28, 0.5, 0.03, 0.05, 1118481, N);
  kmTube(a, [half * 0.72, roof + 0.02, cBack + 0.1], [half * 0.7, roof + 0.26, cBack + 0.16], 0.012, 0.01, 2236962, 4);
  a.box(0, belt + 0.02, zF - 0.34, 0.2, 0.05, 0.05, 12698261, N);
  a.box(0, roof - 0.02, cBack + 0.3, 0.34, 0.06, 0.06, 2236962, N);
  a.box(0, roof - 0.1, cBack + 0.42, 0.03, 0.09, 0.03, 2236962, N);
  for (const sx of [-0.38, 0.38]) a.box(sx, base + 0.34, dz - 0.66, 0.06, 0.5, 0.03, 2499104, N);
  a.box(-0.16, base + 0.5, dz + 0.02, 0.24, 0.1, 0.12, 16777215, N);
}
function BA(a, e, t, n) {
  const body = a.body,
    paint = t.pick(Bm),
    trim = t.pick(Bm.filter((c) => c !== paint)),
    chrome = 13225683,
    steel = 9211020,
    L = 6.6,
    W = 2.15,
    half = W / 2;
  const wr = 0.42,
    wz = [2.1, -1.85],
    wx = half - 0.1;
  for (const z of wz) for (const x of [-wx, wx]) Vr(body, x, wr + 0.05, z, wr, 0.3, 13225683);
  const seg = kmLod === 0 ? 12 : kmLod === 1 ? 7 : 4,
    p = kmLod === 2 ? 0.75 : 0.58;
  // long bonnet at the nose, then the passenger box with OPEN sides
  kmShell(
    body,
    [
      { z: 1.24, w: half * 0.99, y0: 0.42, y1: 1.22, topW: 0.95, p },
      { z: 2.55, w: half * 0.96, y0: 0.44, y1: 1.2, topW: 0.94, p },
      { z: 3.1, w: half * 0.86, y0: 0.5, y1: 1.08, topW: 0.96, p },
      { z: 3.28, w: half * 0.78, y0: 0.56, y1: 1.0, topW: 0.98, p },
    ],
    paint,
    seg,
    !0,
    !0,
  );
  // skirt + roof band: the waist is left open so the benches and riders show
  kmShell(
    body,
    [
      { z: -3.3, w: half * 0.92, y0: 0.52, y1: 1.16, topW: 0.96, p },
      { z: -3.15, w: half * 0.99, y0: 0.44, y1: 1.18, topW: 0.95, p },
      { z: -1.2, w: half, y0: 0.4, y1: 1.18, topW: 0.94, p },
      { z: 0.85, w: half, y0: 0.4, y1: 1.18, topW: 0.94, p },
      { z: 1.24, w: half * 0.99, y0: 0.42, y1: 1.18, topW: 0.95, p },
    ],
    paint,
    seg,
    !0,
    !1,
  );
  kmShell(
    body,
    [
      { z: -3.3, w: half * 0.94, y0: 2.36, y1: 2.52, topW: 0.97, p: 0.7 },
      { z: -1.2, w: half, y0: 2.34, y1: 2.56, topW: 0.95, p: 0.66 },
      { z: 0.85, w: half, y0: 2.34, y1: 2.56, topW: 0.95, p: 0.66 },
      { z: 1.3, w: half * 0.99, y0: 2.36, y1: 2.54, topW: 0.96, p: 0.7 },
    ],
    paint,
    seg,
    !0,
    !0,
  );
  if (kmLod === 0) {
    // floor, bulkhead behind the cab, ceiling ribs, interior lamp
    body.box(0, 0.62, -1.0, W * 0.9, 0.1, 4.3, 7368816, N);
    body.box(0, 1.9, 1.3, W * 0.94, 1.35, 0.12, we(paint, 0.86), N);
    for (let z = -3.0; z < 1.2; z += 0.72) body.box(0, 2.32, z, W * 0.86, 0.06, 0.07, we(paint, 0.9), N);
    body.box(0, 2.3, -1.0, 0.3, 0.06, 0.4, 16772744, N);
    body.box(-0.62, 1.06, 2.6, 0.06, 0.06, 0.5, 2236962, N);
    body.box(0.62, 1.06, 2.6, 0.06, 0.06, 0.5, 2236962, N);
  }
  // rounded roof + drip rails
  body.box(0, 2.62, -1.15, W * 0.98, 0.12, 4.5, we(paint, 1.06), N);
  if (kmLod === 0) {
    for (const x of [-half * 0.64, half * 0.64]) kmTube(body, [x, 2.72, -3.05], [x, 2.72, 1.05], 0.025, 0.025, chrome, 6);
  }
  for (const x of [-half * 0.96, half * 0.96]) body.box(x, 2.5, -1.15, 0.07, 0.16, 4.45, chrome, N);
  if (kmLod === 2) return;
  // bonnet detail: chrome nose, grille, headlamps, ornament
  body.box(0, 1.18, 3.3, W * 0.72, 0.22, 0.1, chrome, N);
  for (let i = -4; i <= 4; i++) body.box(i * 0.11, 0.92, 3.3, 0.035, 0.44, 0.06, 5593954, N);
  body.box(0, 0.66, 3.34, W * 0.94, 0.2, 0.16, chrome, N);
  for (const x of [-0.62, 0.62]) {
    kmHeadlamp(body, x, 1.06, 3.29, 0.34, 0.2);
    body.box(x, 1.28, 3.24, 0.4, 0.1, 0.1, chrome, N);
  }
  kmHeadlamp(body, 0, 0.5, 3.3, 0.2, 0.12);
  body.box(0, 1.36, 3.06, 0.16, 0.16, 0.1, 15858414, N); // hood ornament
  for (const x of [-half * 0.62, half * 0.62]) body.box(x, 1.1, 2.72, 0.1, 0.1, 0.1, chrome, N);
  // fenders over the front wheels
  for (const x of [-wx, wx]) {
    kmTube(body, [x, 0.78, 2.62], [x, 0.78, 1.6], 0.16, 0.16, we(paint, 0.85), 6);
    body.box(x, 0.52, 2.1, 0.34, 0.26, 1.2, we(paint, 0.8), N);
  }
  // cab: windscreen split by a chrome bar, wipers, mirrors
  const gz = 1.36;
  for (const sx of [-1, 1]) {
    kmPanel(body, [
      [sx * half * 0.98, 1.28, gz + 0.02],
      [sx * 0.05, 1.28, gz + 0.02],
      [sx * 0.05, 2.34, gz - 0.16],
      [sx * half * 0.93, 2.34, gz - 0.16],
    ], KM_GLASS);
  }
  if (kmLod === 0) for (const s of [-1, 1]) {
    kmTube(body, [s * 0.25, 1.35, gz + 0.05], [s * 0.62, 1.68, gz - 0.01], 0.018, 0.018, 0x30383a, 5);
    kmTube(body, [s * 0.48, 1.58, gz + 0.01], [s * 0.78, 1.85, gz - 0.04], 0.024, 0.024, 0x30383a, 5);
  }
  body.box(0, 1.8, gz - 0.06, 0.07, 1.1, 0.08, chrome, N);
  body.box(0, 2.4, gz - 0.16, W * 0.96, 0.14, 0.1, we(paint, 0.8), N);
  for (const x of [-half * 0.98, half * 0.98]) {
    kmMirror(body, x, 1.72, gz - 0.12, paint, 1.25);
    // door seam + step
    body.box(x * 1.01, 1.2, 0.5, 0.02, 1.5, 0.02, we(paint, 0.4), N);
    body.box(x * 1.03, 0.62, 0.35, 0.1, 0.1, 0.4, chrome, N);
  }
  // passenger sides: open with only pillars and a waist rail, so benches show
  const zA = -3.1,
    zB = 1.3;
  for (const sx of [-1, 1]) {
    const x = sx * half;
    body.box(x, 0.9, (zA + zB) / 2, 0.1, 0.5, zB - zA, we(paint, 0.75), N); // lower panel
    body.box(x, 2.42, (zA + zB) / 2, 0.08, 0.3, zB - zA, we(paint, 0.9), N); // above the windows
    for (let z = zA; z <= zB + 0.01; z += 0.74) body.box(x, 1.7, z, 0.09, 1.5, 0.1, chrome, N);
    body.box(x * 1.01, 1.16, (zA + zB) / 2, 0.05, 0.09, zB - zA, chrome, N); // grab rail
    // paint art band
    a.sign.quad(
      [x * 1.06, 0.98, zB],
      [x * 1.06, 0.98, zA],
      [x * 1.06, 1.14, zA],
      [x * 1.06, 1.14, zB],
      16777215,
      e.uv("jart" + t.int(0, 3)),
    );
    // benches with riders
    if (kmLod === 0) {
      body.box(sx * 0.55, 0.86, -0.9, 0.5, 0.14, 3.9, 9187129, N);
      body.box(sx * 0.82, 1.02, -1.2, 0.12, 0.42, 3.6, we(paint, 0.5), N);
      for (let i = 0; i < 4; i++) {
        if (n === "npc" && t.chance(0.6)) fo(body, sx * 0.62, 0.92, -2.6 + i * 0.9, t.pick([15087942, 4553629, 15858414, 2792847, 3355443]));
        else if (n === "player" && i === 1) fo(body, sx * 0.62, 0.92, -1.7, 16053488, 12653087);
      }
    }
  }
  // driver
  if (n !== "none" && kmLod === 0) fo(body, 0.5, 1.0, 1.0, n === "player" ? 16053488 : t.pick([15087942, 2792847, 3355443]), n === "player" ? 12653087 : void 0);
  // roof rack
  for (const x of [-0.86, 0.86]) {
    body.box(x, 2.72, -1.2, 0.06, 0.06, 4.2, chrome, N);
    for (let z = -3.1; z <= 1.2; z += 1.07) body.box(x, 2.66, z, 0.05, 0.2, 0.05, chrome, ke);
  }
  // route sign over the windscreen + rear board
  a.sign.quad([-0.86, 2.44, gz - 0.02], [0.86, 2.44, gz - 0.02], [0.86, 2.62, gz - 0.02], [-0.86, 2.62, gz - 0.02], 16777215, e.uv("jboard" + t.int(0, 4)));
  a.sign.quad([0.8, 2.2, zA - 0.06], [-0.8, 2.2, zA - 0.06], [-0.8, 2.44, zA - 0.06], [0.8, 2.44, zA - 0.06], 16777215, e.uv("jboard" + t.int(0, 4)));
  // open rear entry with grab poles and a step
  body.box(0, 0.5, zA - 0.1, W * 0.9, 0.1, 0.3, chrome, N);
  for (const x of [-0.7, 0.7]) kmTube(body, [x, 0.5, zA - 0.05], [x, 2.4, zA - 0.05], 0.04, 0.04, chrome, 5);
  kmTaillamp(body, -half * 0.8, 0.9, zA - 0.02, 0.26, 0.2);
  kmTaillamp(body, half * 0.8, 0.9, zA - 0.02, 0.26, 0.2);
  kmPlate(a, e, 0, 0.72, 3.4, false);
  kmPlate(a, e, 0, 0.9, zA - 0.12, true);
}
function FA(a, e, t) {
  const lo = na[e],
    suv = e === "suv",
    taxi = e === "taxi",
    police = e === "police",
    paint = taxi ? 16053492 : police ? 16054008 : t.pick(DA),
    L = lo.length,
    W = lo.width,
    wr = suv ? 0.38 : 0.33,
    wz = suv ? [L / 2 - 0.95, -L / 2 + 0.95] : [L / 2 - 0.88, -L / 2 + 0.88],
    wx = W / 2 - (suv ? 0.02 : 0.06);
  for (const z of wz) for (const x of [-wx, wx]) Vr(a.body, x, wr + 0.04, z, wr, suv ? 0.26 : 0.22, suv ? 12632256 : 11842740);
  kmCarShell(a.body, {
    L, W, suv, paint, atlas: t,
    belt: suv ? 1.22 : 1.02,
    floor: suv ? 0.4 : 0.3,
    roof: suv ? 1.88 : taxi ? 1.46 : 1.44,
    cabin: suv ? 0.93 : 0.9,
    cabinBack: -L / 2 + (suv ? 0.4 : 0.9),
    cabinFront: L / 2 - (suv ? 1.35 : 1.42),
  });
  if (suv) {
    a.body.box(0, 1.94, -0.15, 1.2, 0.07, 1.9, 3356219, N);
    for (const sx of [-0.56, 0.56]) a.body.box(sx, 2.02, -0.15, 0.07, 0.1, 1.9, 2236962, N);
    for (const z of [-0.9, 0.6]) a.body.box(0, 2.02, z, 1.24, 0.08, 0.08, 2236962, N);
  }
  if (taxi) {
    a.body.box(0, 1.62, -0.35, 0.62, 0.2, 0.3, 16764928, N);
    a.body.box(0, 1.73, -0.35, 0.5, 0.06, 0.22, 16777215, N);
    for (const x of [-W / 2 - 0.004, W / 2 + 0.004]) {
      a.body.quad([x, 0.7, 1.6], [x, 0.7, -1.3], [x, 0.9, -1.3], [x, 0.9, 1.6], 16761600);
    }
    kmPlate(a.body, kmAtlas, 0.42, 1.06, 1.0, false);
  }
  if (police) {
    for (const x of [-W / 2 - 0.006, W / 2 + 0.006]) {
      a.body.quad([x, 0.5, -L / 2 + 0.15], [x, 0.5, L / 2 - 0.4], [x, 0.86, L / 2 - 0.4], [x, 0.86, -L / 2 + 0.15], 3223857);
    }
    a.body.box(0, 1.56, -0.25, 1.16, 0.09, 0.32, 2236962, N);
    a.body.box(-0.32, 1.66, -0.25, 0.46, 0.14, 0.28, 16718362, N);
    a.body.box(0.32, 1.66, -0.25, 0.46, 0.14, 0.28, 1727743, N);
    if (kmLampOut) kmLampOut.push({ x: -0.32, y: 1.72, z: -0.25, front: 2, w: 0.5 }, { x: 0.32, y: 1.72, z: -0.25, front: 3, w: 0.5 });
  }

}
function GA(a, e, t, n) {
  const body = a.body,
    paint = t.pick(Bm),
    seatCol = t.pick([15858414, 15087942, 1914199]),
    chrome = 13225683,
    sx = 0.5;
  const wr = 0.28;
  Vr(body, 0, wr + 0.03, 1.02, wr, 0.1, 1118481);
  Vr(body, 0, wr + 0.03, -0.72, wr, 0.12, 1118481);
  Vr(body, -0.62, 0.26, -0.2, 0.26, 0.12, 1118481);
  Vr(body, 0.62, 0.26, -0.2, 0.26, 0.12, 1118481);
  if (kmLod === 2) {
    body.box(0, 0.6, 0, 0.3, 0.4, 1.2, 2829875, N);
    body.box(-0.6, 0.8, -0.2, 0.9, 0.7, 1.3, paint, N);
    return;
  }
  // motorcycle front: mudguard, tank, forks, bars, lamp
  kmShell(body, [
    { z: 1.18, w: 0.1, y0: 0.5, y1: 0.62, topW: 0.8, p: 0.8 },
    { z: 0.95, w: 0.16, y0: 0.46, y1: 0.78, topW: 0.8, p: 0.7 },
    { z: 0.55, w: 0.2, y0: 0.5, y1: 0.9, topW: 0.7, p: 0.6 },
    { z: 0.18, w: 0.22, y0: 0.56, y1: 0.86, topW: 0.75, p: 0.6 },
  ], paint, kmLod === 0 ? 8 : 6, true, true);
  kmTube(body, [0, 0.42, 1.02], [0, 0.98, 0.72], 0.045, 0.04, chrome, 5);
  body.box(0, 1.0, 0.7, 0.72, 0.05, 0.05, 2236962, N);
  for (const x of [-0.36, 0.36]) body.box(x, 1.02, 0.7, 0.05, 0.12, 0.05, 1118481, N);
  kmHeadlamp(body, 0, 0.92, 0.8, 0.2, 0.14);
  body.box(0, 0.72, 0.42, 0.34, 0.3, 0.5, 2829875, N);
  // sidecar body: rounded tub, open side, canopy over it
  const cx = -0.62;
  kmShell(body, [
    { z: 0.82, w: 0.46, y0: 0.42, y1: 0.86, topW: 0.9, p: 0.6 },
    { z: 0.72, w: 0.52, y0: 0.3, y1: 0.98, topW: 0.88, p: 0.55 },
    { z: -0.35, w: 0.52, y0: 0.3, y1: 1.0, topW: 0.88, p: 0.55 },
    { z: -0.72, w: 0.48, y0: 0.34, y1: 0.96, topW: 0.9, p: 0.6 },
  ].map((r) => ({ ...r, z: r.z })), paint, kmLod === 0 ? 10 : 6, true, true);
  body.box(cx, 0.62, 0.05, 1.0, 0.42, 1.5, paint, N);
  body.box(cx, 0.86, 0.05, 0.9, 0.42, 1.5, we(paint, 0.9), N);
  body.box(cx, 1.12, 0.05, 1.02, 0.12, 1.6, we(paint, 1.05), N);
  body.box(cx, 1.28, 0.05, 0.98, 0.22, 1.55, we(paint, 0.95), N);
  body.box(cx, 1.42, 0.05, 0.9, 0.06, 1.5, chrome, N);
  body.box(cx + 0.02, 0.78, -0.24, 0.86, 0.14, 0.5, seatCol, N);
  body.box(cx + 0.02, 1.0, -0.42, 0.86, 0.4, 0.14, we(seatCol, 0.8), N);
  body.box(cx - 0.42, 0.62, -0.1, 0.14, 0.5, 0.9, 2499104, N);
  // canopy posts
  for (const [px, pz] of [[-1.02, 0.7], [-0.22, 0.7], [-1.02, -0.6], [-0.22, -0.6]]) kmTube(body, [px, 1.0, pz], [px, 1.45, pz], 0.03, 0.03, 1118481, 4);
  // lamps + sign
  kmTaillamp(body, cx - 0.4, 0.72, -0.76, 0.16, 0.14);
  kmHeadlamp(body, cx - 0.34, 0.78, 0.86, 0.14, 0.12);
  if (n !== "none" && kmLod === 0) {
    fo(body, cx + 0.04, 0.92, -0.12, n === "player" ? 16053488 : seatCol, n === "player" ? 12653087 : t.pick([14034984, 1118481, 16053492]));
  }
  if (n !== "none" && kmLod === 0) fo(body, 0, 0.62, 0.2, n === "player" ? 16053488 : 3355443, n === "player" ? 12653087 : 2508371);
  const uv = e.uv("toda");
  a.sign.quad([cx + 0.45, 1.16, -0.8], [cx - 0.45, 1.16, -0.8], [cx - 0.45, 1.42, -0.8], [cx + 0.45, 1.42, -0.8], 16777215, uv);
  a.sign.quad([cx - 1.04, 0.9, -0.3], [cx - 1.04, 0.9, 0.5], [cx - 1.04, 1.16, 0.5], [cx - 1.04, 1.16, -0.3], 16777215, uv);
  kmPlate(a, e, cx, 0.6, -0.8, true);
}
// =====================================================================
//  KALYE — instanced wheels (spin + steer) and light glows (P1)
//  Every wheel in the world = 1 draw call, every glow = 1 draw call.
// =====================================================================
function kmWheelGeo(a) {
  const n=20, tire=0x252a2d, side=0x34393c, rim=0x9fa6aa, rotor=0x52595e;
  const p=(x,t,r)=>[x,Math.cos(t)*r,Math.sin(t)*r];
  for(let i=0;i<n;i++) {
    const t=i*Math.PI*2/n, u=(i+1)*Math.PI*2/n;
    a.quad(p(-0.39,t,1),p(0.39,t,1),p(0.39,u,1),p(-0.39,u,1),tire);
    for(const s of [-1,1]) {
      const face=(x0,r0,x1,r1,col)=>{
        const q=[p(s*x0,t,r0),p(s*x1,t,r1),p(s*x1,u,r1),p(s*x0,u,r0)];
        if(s<0)q.reverse();a.quad(...q,col);
      };
      face(0.39,1,0.5,0.9,side);
      face(0.5,0.9,0.5,0.67,tire);
      face(0.5,0.67,0.45,0.60,rim);
      const q=[p(s*0.43,0,0),p(s*0.43,t,0.60),p(s*0.43,u,0.60)];
      if(s<0)q.reverse();a.tri(...q,rotor);
    }
    // Narrow tread grooves catch the light as the tyre turns.
    for(const x of [-0.22,0.22]) {
      const m=t+(u-t)*0.14, v=t+(u-t)*0.30;
      a.quad(p(x-0.11,m,1.002),p(x+0.11,m+0.025,1.002),
        p(x+0.11,v+0.025,1.002),p(x-0.11,v,1.002),side);
    }
  }
  for(const s of [-1,1]) {
    for(let i=0;i<6;i++) {
      const t=i*Math.PI/3, q=[p(s*0.49,t-0.23,0.19),p(s*0.49,t-0.08,0.61),
        p(s*0.49,t+0.08,0.61),p(s*0.49,t+0.23,0.19)];
      if(s<0)q.reverse();a.quad(...q,rim);
      const b=p(s*0.52,t,0.16);
      a.box(b[0],b[1],b[2],0.035,0.075,0.075,0xc3c6c7,N);
    }
    for(let i=0;i<n;i++) {
      const t=i*Math.PI*2/n,u=(i+1)*Math.PI*2/n;
      const q=[p(s*0.53,0,0),p(s*0.53,t,0.12),p(s*0.53,u,0.12)];
      if(s<0)q.reverse();a.tri(...q,rim);
    }
  }
}
// vehicle showroom (Y): eight models in a row, facing the player
function kmShowroom(game) {
  const scene = game.scene,
    t = game.world.roadAtlas,
    assets = game.world.vehicleAssets;
  if (game.kmShow) {
    for (const m of game.kmShow) scene.remove(m);
    (game.kmShow = null, game.say("Showroom cleared."));
    return;
  }
  const yaw = game.rig?.yaw ?? 0,
    fx = Math.sin(yaw),
    fz = Math.cos(yaw),
    rx = Math.cos(yaw),
    rz = -Math.sin(yaw),
    types = ["jeepney", "tricycle", "motorcycle", "sedan", "suv", "taxi", "bus", "truck"],
    out = [];
  for (let i = 0; i < types.length; i++) {
    const m = Fm(types[i], 1, t, assets, (s) => new Dn(s)),
      ox = (i - 3.5) * 3.6;
    (m.position.set(game.player.x + rx * ox + fx * 11, 0.02, game.player.z + rz * ox + fz * 11),
      (m.rotation.y = yaw + Math.PI),
      scene.add(m),
      out.push(m));
  }
  ((game.kmShow = out), game.say("Showroom: jeepney · tricycle · motor · sedan · SUV · taxi · bus · truck — press Y to clear."));
}
function jx(a, e, t, n) {
  const r = a + ":" + e;
  let s = W1.get(r);
  if (!s) {
    const build = (lod) => {
      const u = { body: Object.assign(new Ht(), { body: !0 }), sign: new Ht() },
        c = n((e % 100) * 977 + a.length * 131 + a.charCodeAt(0)),
        f = UA(e);
      (kmLod = lod), (kmAtlas = t), (kmSignB = u.sign), (kmWheelsOut = lod === 0 ? [] : null), (kmLampOut = lod === 0 ? [] : null);
      a === "jeepney"
        ? BA(u, t, c, f)
        : a === "tricycle"
          ? GA(u, t, c, f)
          : a === "motorcycle"
            ? HA(u, c, f)
            : a === "bus"
              ? VA(u, t, c)
              : a === "truck"
                ? jA(u, t, c)
                : FA(u, a, c);
      if (lod === 0) kmVehicleDetails(u.body, a);
      const w = kmWheelsOut,
        l = kmLampOut;
      (kmLod = 0), (kmAtlas = null), (kmSignB = null), (kmWheelsOut = null), (kmLampOut = null);
      return { body: u.body.build(), sign: u.sign.build(), wheels: w || [], lamps: l || [] };
    };
    const near = build(0),
      mid = build(1),
      far = build(2);
    s = [near.body, near.sign];
    ((s.mid = mid.body), (s.far = far.body), (s.wheels = near.wheels), (s.lamps = near.lamps), W1.set(r, s));
  }
  return s;
}
function Fm(a, e, t, n, r) {
  const s = jx(a, e, t, r),
    i = new Gr(),
    l = [n.solid, n.sign];
  (s.forEach((u, c) => {
    if (!u.getAttribute("position").count) return;
    const f = new an(u, l[c]);
    (c === 0 && ((f.castShadow = !0), (f.receiveShadow = !0)), i.add(f));
  }),
    (i.kmCar = [s[0], s.mid || s[0], s.far || s[0]]),
    kmFx.add(i, s.wheels, s.lamps));
  return i;
}
function Uk() {
  const a = new my(2048, 6144),
    e = 128,
    t = (c, f) => a.add(c, e, e, (d) => f(d)),
    n = (c) => {
      (La(c, 64, 64, 62, "#ffffff"),
        (c.strokeStyle = "#d00000"),
        (c.lineWidth = 13),
        c.beginPath(),
        c.arc(64, 64, 55, 0, Math.PI * 2),
        c.stroke());
    },
    r = (c) => {
      ((c.strokeStyle = "#d00000"), (c.lineWidth = 11), c.beginPath(), c.moveTo(26, 26), c.lineTo(102, 102), c.stroke());
    };
  (t("stop", (c) => {
    ((c.fillStyle = "#c1121f"), (c.strokeStyle = "#fff"), (c.lineWidth = 6), c.beginPath());
    for (let f = 0; f < 8; f++) {
      const d = (f / 8) * Math.PI * 2 + Math.PI / 8;
      c.lineTo(64 + Math.cos(d) * 62, 64 + Math.sin(d) * 62);
    }
    (c.closePath(), c.fill(), c.stroke(), it(c, "STOP", 64, 68, 104, 52, "#fff"));
  }),
    t("yield", (c) => {
      ((c.fillStyle = "#c1121f"),
        c.beginPath(),
        c.moveTo(2, 10),
        c.lineTo(126, 10),
        c.lineTo(64, 120),
        c.fill(),
        (c.fillStyle = "#fff"),
        c.beginPath(),
        c.moveTo(22, 21),
        c.lineTo(106, 21),
        c.lineTo(64, 96),
        c.fill(),
        it(c, "MAGBIGAY", 64, 40, 60, 20, "#c1121f"));
    }));
  const s = (c, f, d, m, g) => {
    ((c.strokeStyle = g),
      (c.fillStyle = g),
      (c.lineWidth = 7 * m),
      (c.lineCap = "round"),
      La(c, f + 3 * m, d - 24 * m, 8 * m, g),
      c.beginPath(),
      c.moveTo(f, d - 12 * m),
      c.lineTo(f - 3 * m, d + 8 * m),
      c.lineTo(f - 14 * m, d + 28 * m),
      c.moveTo(f - 3 * m, d + 8 * m),
      c.lineTo(f + 12 * m, d + 26 * m),
      c.moveTo(f - 14 * m, d),
      c.lineTo(f, d - 9 * m),
      c.lineTo(f + 15 * m, d + 1 * m),
      c.stroke());
  };
  (t("pedxing", (c) => {
    (St(c, 2, 2, 124, 124, "#0057b8"),
      (c.fillStyle = "#fff"),
      c.beginPath(),
      c.moveTo(64, 14),
      c.lineTo(118, 112),
      c.lineTo(10, 112),
      c.fill(),
      s(c, 64, 76, 1, "#111"));
  }),
    t("pedwarn", (c) => {
      ((c.fillStyle = "#ffd000"),
        (c.strokeStyle = "#111"),
        (c.lineWidth = 5),
        c.beginPath(),
        c.moveTo(64, 3),
        c.lineTo(125, 64),
        c.lineTo(64, 125),
        c.lineTo(3, 64),
        c.closePath(),
        c.fill(),
        c.stroke(),
        s(c, 64, 70, 0.95, "#111"));
    }),
    t("noload", (c) => {
      (St(c, 0, 0, 128, 128, "#ffffff"),
        (c.strokeStyle = "#111"),
        (c.lineWidth = 4),
        c.strokeRect(3, 3, 122, 122),
        it(c, "BAWAL", 64, 27, 112, 40, "#d00000"),
        it(c, "MAGBABA AT", 64, 58, 112, 28, "#111"),
        it(c, "MAGSAKAY", 64, 84, 112, 30, "#111"),
        it(c, "DITO • MMDA", 64, 110, 112, 22, "#d00000"));
    }),
    t("loading", (c) => {
      (St(c, 0, 0, 128, 128, "#0050a4"),
        (c.strokeStyle = "#fff"),
        (c.lineWidth = 4),
        c.strokeRect(4, 4, 120, 120),
        it(c, "LOADING &", 64, 30, 108, 34, "#fff"),
        it(c, "UNLOADING", 64, 62, 108, 34, "#fff"),
        it(c, "ZONE", 64, 92, 108, 34, "#ffd000"),
        it(c, "PUV • 1 MINUTE", 64, 113, 108, 16, "#fff", tr, "bold"));
    }),
    t("noparking", (c) => {
      (n(c), it(c, "P", 64, 68, 80, 84, "#111", tr, "bold"), r(c));
    }));
  for (const c of ["30", "40", "60"])
    t("speed" + c, (f) => {
      (n(f), it(f, c, 64, 69, 80, 70, "#111"));
    });
  (t("oneway", (c) => {
    (St(c, 0, 34, 128, 60, "#111"),
      (c.fillStyle = "#fff"),
      c.beginPath(),
      c.moveTo(10, 52),
      c.lineTo(84, 52),
      c.lineTo(84, 40),
      c.lineTo(120, 64),
      c.lineTo(84, 88),
      c.lineTo(84, 76),
      c.lineTo(10, 76),
      c.fill(),
      it(c, "ONE WAY", 50, 65, 66, 18, "#111"));
  }),
    t("nouturn", (c) => {
      (n(c),
        (c.strokeStyle = "#111"),
        (c.lineWidth = 11),
        c.beginPath(),
        c.moveTo(84, 96),
        c.lineTo(84, 54),
        c.arc(66, 54, 18, 0, Math.PI, !0),
        c.lineTo(48, 72),
        c.stroke(),
        (c.fillStyle = "#111"),
        c.beginPath(),
        c.moveTo(36, 68),
        c.lineTo(60, 68),
        c.lineTo(48, 86),
        c.fill(),
        r(c));
    }),
    t("school", (c) => {
      ((c.fillStyle = "#ffd000"),
        c.beginPath(),
        c.moveTo(64, 2),
        c.lineTo(126, 64),
        c.lineTo(64, 126),
        c.lineTo(2, 64),
        c.fill(),
        s(c, 50, 68, 0.75, "#111"),
        s(c, 82, 76, 0.6, "#111"));
    }),
    t("jaywalk", (c) => {
      (St(c, 0, 0, 128, 128, "#0b6f78"),
        (c.strokeStyle = "#ffffff"),
        (c.lineWidth = 4),
        c.strokeRect(5, 5, 118, 118),
        it(c, "GUMAMIT NG", 64, 27, 108, 30, "#ffffff"),
        it(c, "TAWIRAN", 64, 60, 108, 42, "#ffd23f"),
        it(c, "NAKAMAMATAY", 64, 88, 108, 24, "#ffffff"),
        it(c, "ANG PAGTAWID SA IBABA", 64, 109, 106, 16, "#ffffff", tr, "bold"));
    }),
    t("rotonda", (c) => {
      (La(c, 64, 64, 62, "#0057b8"), (c.strokeStyle = "#fff"), (c.lineWidth = 10));
      for (let f = 0; f < 3; f++) {
        const d = (f / 3) * Math.PI * 2;
        (c.beginPath(), c.arc(64, 64, 32, d, d + 1.4), c.stroke());
        const m = d,
          g = 64 + Math.cos(m) * 32,
          x = 64 + Math.sin(m) * 32;
        (c.save(),
          c.translate(g, x),
          c.rotate(m + Math.PI),
          (c.fillStyle = "#fff"),
          c.beginPath(),
          c.moveTo(-13, 0),
          c.lineTo(13, 0),
          c.lineTo(0, 17),
          c.fill(),
          c.restore());
      }
    }),
    t("busstop", (c) => {
      (St(c, 0, 0, 128, 128, "#0b7a3b"), it(c, "BUS / PUV", 64, 34, 112, 36, "#fff"), it(c, "STOP", 64, 80, 112, 56, "#ffd000"));
    }),
    t("moto", (c) => {
      (St(c, 0, 0, 128, 128, "#0050a4"), it(c, "MOTORCYCLE", 64, 44, 112, 32, "#fff"), it(c, "LANE", 64, 84, 112, 46, "#fff"));
    }),
    Mi.forEach((c, f) => {
      a.add("street" + f, 384, 72, (d, m, g) => {
        const x = c.major ? "#0b6b3a" : "#1247a8";
        (St(d, 0, 0, m, g, x),
          (d.strokeStyle = "#fff"),
          (d.lineWidth = 4),
          d.strokeRect(5, 5, m - 10, g - 10),
          it(d, c.name.toUpperCase(), m / 2, g / 2 + 3, m - 32, 46, "#fff"));
      });
    }));
  const i = 200,
    l = (c, f, d) =>
      a.add(c, i, i, (m) => {
        const g = i / f.length;
        f.forEach((x, y) => it(m, x, i / 2, g * (y + 0.5), i - 8, Math.min(120, g * 1.1), d));
      });
  (l("d_loading", ["LOADING", "UNLOADING"], "#ffd000"),
    l("d_slow", ["SLOW"], "#f4f4f4"),
    l("d_ped", ["PED", "XING"], "#f4f4f4"),
    l("d_noparking", ["NO", "PARKING"], "#ffd000"),
    l("d_bus", ["BUS", "STOP"], "#ffd000"),
    l("d_moto", ["MOTOR", "CYCLE"], "#cfe4ff"),
    l("d_school", ["SCHOOL", "ZONE"], "#ffd000"));
  for (const c of ["s", "l", "r", "sl", "sr", "lr"]) a.add("a_" + c, i, i, (f, d, m) => Dk(f, d, m, c));
  (Lk.forEach((c, f) => {
    a.add("jboard" + f, 256, 64, (d, m, g) => {
      (St(d, 0, 0, m, g, ["#ffd000", "#ffffff", "#ff5d5d", "#9ef01a", "#ffd000"][f]),
        (d.strokeStyle = "#111"),
        (d.lineWidth = 4),
        d.strokeRect(3, 3, m - 6, g - 6),
        it(d, c, m / 2, g / 2 + 3, m - 16, 42, "#111"));
    });
  }),
    a.add("toda", 256, 64, (c, f, d) => {
      (St(c, 0, 0, f, d, "#ffd000"), it(c, "TODA 142 • #27", f / 2, d / 2 + 3, f - 10, 42, "#0033a0"));
    }),
    a.add("plate", 128, 64, (c, f, d) => {
      (St(c, 0, 0, f, d, "#f2f3ee"),
        (c.strokeStyle = "#20304f"),
        (c.lineWidth = 4),
        c.strokeRect(2, 2, f - 4, d - 4),
        St(c, 0, 0, f, 12, "#0b2f6b"),
        it(c, "ABC 1234", f / 2, d / 2 + 10, f - 18, 30, "#12203c", tr, "bold"),
        it(c, "PHILIPPINES", f / 2, 7, f - 20, 11, "#ffffff", tr, "bold"));
    }),
    Nk.forEach((c, f) => {
      a.add("jart" + f, 506, 64, (d, m, g) => {
        const x = ["#c1121f", "#1d4ed8", "#047857", "#7c3aed"];
        St(d, 0, 0, m, g, "#e9edf0");
        for (let y = 0; y < 14; y++)
          ((d.fillStyle = y % 2 ? x[f] : "#ffb703"),
            d.beginPath(),
            d.moveTo(y * 40 - 20, g),
            d.lineTo(y * 40 + 10, 0),
            d.lineTo(y * 40 + 24, 0),
            d.lineTo(y * 40 - 6, g),
            d.fill());
        (St(d, 70, 10, m - 140, g - 20, "#ffffff"), it(d, c, m / 2, g / 2 + 3, m - 160, 40, x[f]));
      });
    }),
    Ik.forEach((c, f) => {
      a.add("land" + f, 506, 76, (d, m, g) => {
        const x = [
            "#1b4dff",
            "#2f6b3a",
            "#b45309",
            "#1e3a8a",
            "#e5e0d0",
            "#d00000",
            "#8b0000",
            "#ffffff",
            "#2f5d3a",
            "#f59e0b",
            "#d8cdb4",
            "#d8cdb4",
            "#6d28d9",
            "#7f1d1d",
            "#0f766e",
            "#334155",
            "#ffffff",
            "#1e3a8a",
          ],
          y = [
            "#fff",
            "#fff",
            "#fff",
            "#fff",
            "#3b2f1e",
            "#fff",
            "#ffd166",
            "#c1121f",
            "#fff",
            "#111",
            "#4a3520",
            "#4a3520",
            "#ffd166",
            "#fde68a",
            "#fff",
            "#fbbf24",
            "#0f766e",
            "#fff",
          ],
          v = x[f % x.length],
          _ = y[f % y.length];
        (St(d, 0, 0, m, g, v),
          (d.strokeStyle = _),
          (d.lineWidth = 3.5),
          d.strokeRect(4, 4, m - 8, g - 8),
          it(d, c, m / 2, g / 2 + 3, m - 32, 54, _));
      });
    }),
    ZA.forEach((c, f) => {
      const d = c.line.includes("3"),
        m = c.line.includes("2"),
        g = d ? "#0f5e57" : m ? "#5b21b6" : "#0b3d91",
        x = d ? "#5eead4" : m ? "#a78bfa" : "#ffc400";
      a.add("station" + f, 506, 84, (y, v, _) => {
        (St(y, 0, 0, v, _, "#f4f4f4"),
          St(y, 0, _ - 18, v, 18, x),
          St(y, 0, 0, 108, _ - 18, g),
          it(y, d ? "MRT 3" : m ? "LRT 2" : "LRT 1", 54, 34, 96, 44, "#ffc400"),
          it(y, c.name, 310, 32, 380, 48, g),
          it(y, `${c.line} • ISTASYON`, 256, _ - 8, 380, 14, "#111", tr, "bold"));
      });
    }),
    a.add("flag", 256, 160, (c, f, d) => {
      (St(c, 0, 0, f, d / 2, "#0038a8"),
        St(c, 0, d / 2, f, d / 2, "#ce1126"),
        (c.fillStyle = "#fff"),
        c.beginPath(),
        c.moveTo(0, 0),
        c.lineTo(f * 0.45, d / 2),
        c.lineTo(0, d),
        c.fill(),
        La(c, 36, d / 2, 16, "#fcd116"),
        (c.strokeStyle = "#fcd116"),
        (c.lineWidth = 4));
      for (let m = 0; m < 8; m++) {
        const g = (m / 8) * Math.PI * 2;
        (c.beginPath(),
          c.moveTo(36 + Math.cos(g) * 19, d / 2 + Math.sin(g) * 19),
          c.lineTo(36 + Math.cos(g) * 29, d / 2 + Math.sin(g) * 29),
          c.stroke());
      }
      for (const [m, g] of [
        [12, 16],
        [12, 144],
        [88, 80],
      ])
        La(c, m, g, 6, "#fcd116");
    }));
  const u = (c, f, d, m, g = "#ffc400") => {
    (St(c, 0, 0, f, d, m), St(c, 0, d - 8, f, 8, g));
  };
  a.add("st_tickets", 506, 84, (c, f, d) => {
    (u(c, f, d, "#0b2f6b"),
      it(c, "TICKETS", f / 2, 32, f - 40, 54, "#ffc400"),
      it(c, "BILIHAN NG TICKET  •  IMPORMASYON", f / 2, 63, f - 40, 18, "#ffffff", tr, "bold"));
  });
  for (const [c, f, d, m, g] of [
    ["st_in", "PASUKAN", "ENTRANCE", "#0b7a3b", "▲"],
    ["st_out", "LABASAN", "EXIT", "#b45309", "▼"],
  ])
    a.add(c, 250, 84, (x, y, v) => {
      (u(x, y, v, m, "#ffffff"),
        it(x, g, 34, 38, 40, 44, "#ffffff", tr),
        it(x, f, y / 2 + 24, 28, y - 80, 44, "#ffffff"),
        it(x, d, y / 2 + 24, 58, y - 80, 20, "#ffffff", tr, "bold"));
    });
  (qm.forEach((c, f) => {
    const d = f === 2 ? "#0f5e57" : f ? "#5b21b6" : "#0b3d91";
    for (const m of [1, -1]) {
      const g = c.stations[m > 0 ? c.stations.length - 1 : 0].name;
      a.add(`plat${f}_${m}`, 506, 84, (x, y, v) => {
        (u(x, y, v, "#14181d", f ? "#a78bfa" : "#ffc400"),
          La(x, 44, 38, 30, d),
          it(x, m > 0 ? "A" : "B", 44, 41, 40, 48, "#ffffff"),
          it(x, "PATUNGO SA  •  TO", 284, 18, 380, 17, "#d5dadd", tr, "bold"),
          it(x, g, 284, 50, 400, 44, "#ffc400"));
      });
    }
    a.add(`st_map${f}`, 506, 150, (m, g, x) => {
      (St(m, 0, 0, g, x, "#f7f7f4"), St(m, 0, 0, g, 32, d), it(m, `${c.name}  •  RUTA`, g / 2, 18, g - 30, 28, "#ffffff"));
      const y = c.stations.length,
        v = (_) => 40 + (_ * (g - 80)) / (y - 1);
      (St(m, v(0), 76, v(y - 1) - v(0), 9, d),
        c.stations.forEach((_, S) => {
          (La(m, v(S), 80, 12, d), La(m, v(S), 80, 7, "#ffffff"), it(m, _.name, v(S), S % 2 ? 52 : 112, 118, 20, "#1b1b1b"));
        }),
        it(m, "Bawat istasyon ₱5  •  Minimum ₱15", g / 2, 138, g - 40, 15, "#444444", tr, "bold"));
    });
  }),
    a.add("st_tvm", 128, 256, (c, f, d) => {
      (St(c, 0, 0, f, d, "#1d4ed8"),
        St(c, 0, 0, f, 40, "#ffc400"),
        it(c, "TICKET", f / 2, 22, 116, 36, "#0b2f6b"),
        St(c, 14, 52, 100, 76, "#0b1a2e"),
        St(c, 18, 56, 92, 68, "#bfe6f2"));
      for (let m = 0; m < 6; m++) St(c, 23 + (m % 3) * 29, 61 + Math.floor(m / 3) * 31, 24, 25, ["#0b3d91", "#0f766e", "#b91c1c"][m % 3]);
      for (let m = 0; m < 9; m++) St(c, 18 + (m % 3) * 15, 140 + Math.floor(m / 3) * 14, 11, 10, "#d5dadd");
      (St(c, 74, 142, 40, 8, "#111111"),
        St(c, 74, 160, 40, 14, "#0b7a3b"),
        St(c, 26, 196, 76, 32, "#0b1a2e"),
        it(c, "KUNIN DITO", f / 2, 240, 110, 16, "#ffffff", tr, "bold"));
    }),
    a.add("st_logo", 160, 160, (c) => {
      (La(c, 80, 80, 78, "#ffffff"),
        La(c, 80, 80, 70, "#0b3d91"),
        St(c, 0, 58, 160, 46, "#ffc400"),
        it(c, "LRT", 80, 84, 120, 60, "#0b3d91"));
    }),
    [
      ["SIOPAO EXPRESS", "#b3261e", "#fff3b0"],
      ["KAPE BARAKO", "#3b1f0b", "#ffe8c2"],
      ["TINAPAY ATBP.", "#0f766e", "#ffffff"],
    ].forEach(([c, f, d], m) =>
      a.add("st_kiosk" + m, 250, 60, (g, x, y) => (St(g, 0, 0, x, y, f), it(g, c, x / 2, y / 2 + 3, x - 24, 46, d))),
    ),
    a.add("st_gap", 380, 48, (c, f, d) => {
      (St(c, 0, 0, f, d, "#ffd23f"), it(c, "LUMAYO SA GILID  •  MIND THE GAP", f / 2, d / 2 + 2, f - 20, 34, "#111111"));
    }),
    a.add("tawiran", 506, 84, (c, f, d) => {
      (u(c, f, d, "#0b6f78", "#ffd23f"),
        it(c, "TAWIRAN", f / 2, 30, f - 40, 54, "#ffffff"),
        it(c, "LIGTAS NA PAGTAWID  •  FOOTBRIDGE", f / 2, 62, f - 40, 19, "#ffd23f", tr, "bold"));
    }));
  for (const [c, [f, d, m]] of Object.entries(Ok))
    a.add("civ_" + c, 506, 76, (g, x, y) => {
      (St(g, 0, 0, x, y, d),
        (g.strokeStyle = m),
        (g.lineWidth = 3.5),
        g.strokeRect(4, 4, x - 8, y - 8),
        it(g, f, x / 2, y / 2 + 3, x - 32, 54, m));
    });
  for (const [c, [f, d, m, g]] of Object.entries(BC))
    a.add("n2_" + c, 506, 76, (x, y, v) => {
      (St(x, 0, 0, y, v, d),
        (x.strokeStyle = m),
        (x.lineWidth = 3.5),
        x.strokeRect(4, 4, y - 8, v - 8),
        it(x, f, y / 2, v / 2 + 3, y - 32, 54, m));
    });
  return (
    console.info("atlas used", a.y + a.rowH, "of", a.height),
    a.add("helipad", 160, 160, (c) => {
      (La(c, 80, 80, 78, "#ffffff"), La(c, 80, 80, 70, "#1f7a4d"), it(c, "H", 80, 86, 110, 118, "#ffffff", tr, "bold"));
    }),
    a.add("white", 32, 32, (c, f, d) => St(c, 0, 0, f, d, "#ffffff")),
    a.finish()
  );
}
function _y(a, e, t) {
  const n = a.rng,
    r = Jk(a),
    s = [],
    i = 3.7,
    l = t ? He : 700;
  for (let u = -l + 4; u < l - 4; u += i)
    for (let c = -l + 4; c < l - 4; c += i)
      (t && ((Math.abs(u) < 694 && Math.abs(c) < 694) || n.next() > 0.3)) ||
        s.push({ x: u + n.range(-1.2, 1.2), z: c + n.range(-1.2, 1.2) });
  for (let u = s.length - 1; u > 0; u--) {
    const c = Math.floor(n.next() * (u + 1));
    [s[u], s[c]] = [s[c], s[u]];
  }
  for (const u of s) {
    if (a.raster.get(u.x, u.z) !== pa) continue;
    const c = wu(u.x, u.z, e),
      f = r(u.x, u.z),
      d = Math.atan2(f.x, f.z) + n.range(-0.08, 0.08),
      m = [];
    if (c === "intramuros") m.push(["bahay", n.range(8, 11), n.range(8, 10)], ["bahay", 6.5, 6.5]);
    else if (c === "rizal") m.push(["artdeco", 9, 9]);
    else if (c === "bgc") m.push(["tower", 21, 18], ["midrise", 12, 12], ["cafe", 7, 7]);
    else if (c === "riverside") m.push(["barong", n.range(4, 5.6), n.range(4, 6)], ["barong", 3.4, 3.4]);
    else {
      (c === "cbd" && n.chance(0.38) && m.push(n.chance(0.5) ? ["office", 15, 13] : ["condo", 15, 13]),
        c === "katipunan" && n.chance(0.18) && m.push(["condo", 15, 13]));
      const v = n.weighted([
          ["house", 4],
          ["apartment", c === "cbd" || c === "university" ? 3 : 1.5],
          ["townhouse", c === "silangan" || c === "katipunan" ? 2.2 : 0.7],
          ["warehouse", c === "port" ? 3 : 0.5],
          ["barong", c === "barangay" || c === "port" ? 1.6 : 0.7],
          ["shophouse", 1.5],
          ["bahay", c === "heritage" ? 4 : 0.1],
        ]),
        _ = Fl[v];
      m.push([v, n.range(_.w[0], _.w[1]), n.range(_.d[0], _.d[1])], ["house", 6, 6], ["barong", 4.2, 4.2]);
    }
    let g = !1;
    for (const [v, _, S] of m)
      if (tg(a, v, u.x, u.z, d, _, S, -2, c, 0.25)) {
        g = !0;
        break;
      }
    if (g) continue;
    const x = { x: u.x, z: u.z, hw: 1.3, hd: 1.3, yaw: 0 };
    if (!a.raster.isFree(x, 0)) continue;
    const y = n.next();
    if (y < 0.42) (wn(a, u.x, u.z, n.range(0.65, 1)), a.raster.stampCircle(u.x, u.z, 1.4, ma));
    else if (y < 0.55) {
      const v = a.chunks.at(u.x, u.z).solid.frame(u.x, 0, u.z, d);
      for (let _ = 0; _ < 3; _++)
        v.cylinder(n.range(-0.8, 0.8), 0, n.range(-0.8, 0.8), 0.33, 0.33, 0.95, 8, n.pick([1920728, 1920728, 9268835, 2792847]));
      (v.box(n.range(-0.5, 0.5), 0.3, n.range(-0.5, 0.5), 1.1, 0.6, 0.7, 10254928, N), a.raster.stampCircle(u.x, u.z, 1.3, ma));
    } else if (y < 0.68) {
      const v = a.chunks.at(u.x, u.z).solid.frame(u.x, 0, u.z, d);
      (v.box(-1.2, 1, 0, 0.08, 2, 0.08, 6710886), v.box(1.2, 1, 0, 0.08, 2, 0.08, 6710886), v.box(0, 1.95, 0, 2.4, 0.02, 0.02, 3355443));
      for (let _ = 0; _ < 4; _++)
        v.box(-0.9 + _ * 0.6, 1.6, 0, 0.42, 0.65, 0.04, n.pick([16777215, 15087942, 4553629, 16765286, 2792847, 16033472]), N);
      a.raster.stampCircle(u.x, u.z, 1.3, ma);
    } else
      y < 0.74
        ? (a.parked.push({ x: u.x, z: u.z, yaw: d + Math.PI / 2, type: n.chance(0.6) ? "motorcycle" : "tricycle" }),
          a.raster.stampCircle(u.x, u.z, 1.5, ma))
        : y < 0.77 && (_o(a, u.x, u.z, d, [16743168, 9095462, 14034984]), a.raster.stampCircle(u.x, u.z, 1.5, ma));
  }
}
function jR(a) {
  pt.cat = 3;
  const e = Math.PI;
  (qa(a, { x: 215, z: 63, hw: 12, hd: 10, yaw: e }, Ln), wa(a, { x: 215, z: 63, hw: 12, hd: 10, yaw: e }, 7829884));
  const t = In(a, 215, 63, e);
  (t.solid.box(0, 5.2, 3, 16, 0.7, 9, 13631488, N), t.solid.box(0, 4.82, 3, 15.6, 0.1, 8.6, 16053492, N));
  for (const n of [-5.5, 5.5]) {
    (t.solid.box(n, 2.5, 3, 0.45, 5, 0.45, 16053492), t.solid.box(n, 0.12, 3, 2.6, 0.24, 1.2, 12893872, N));
    for (const s of [-0.9, 0.9])
      (t.solid.box(n + s, 0.9, 3, 0.6, 1.4, 0.45, 13631488, N), t.solid.box(n + s, 1.35, 3.24, 0.4, 0.3, 0.02, 2042167));
    const r = It(215, 63, e, n, 3);
    a.colliders.box(r.x, r.z, 1.35, 0.65, e, 2);
  }
  (Xa(a, 215, 63, e, 4.85, 7.53, 10, 5),
    Le(t.facade, 14, 5, 0, 1, 3.6, 3.5, (n, r) => (r === 0 ? G.FASTFOOD : G.PLAIN), 16777215, -6.5),
    t.solid.box(0, 3.75, -6.5, 14.4, 0.35, 5.4, 13631488, N),
    Da(a, 215, 63, e, 0, -6.5, 7, 2.5, 4, "#b33"),
    t.solid.box(-10.5, 3.5, 8.5, 1.8, 7, 0.4, 13631488, N));
  for (let n = 0; n < 4; n++) t.solid.box(-10.5, 2.6 + n * 1, 8.72, 1.4, 0.6, 0.02, n % 2 ? 1118481 : 16764928);
  (a.parked.push({ ...It(215, 63, e, -5.5, 5.2), yaw: e + Math.PI / 2, type: "taxi" }),
    a.parked.push({ ...It(215, 63, e, 6.5, 0.8), yaw: e - Math.PI / 2, type: "jeepney" }),
    a.landmarks.push({ x: 215, z: 63, name: "Gas Station", icon: "⛽" }));
}
function $R(a) {
  const e = { x: -172, z: 58, hw: 7, hd: 4.5, yaw: 0 };
  (qa(a, e, Ln), wa(a, e, 9078139));
  const t = a.chunks.at(-172, 58).solid.frame(-172, 0, 58, 0);
  for (const n of [-6, 0, 6])
    for (const r of [-3.6, 3.6]) (t.box(n, 1.6, r, 0.14, 3.2, 0.14, 1920728), a.colliders.circle(-172 + n, 58 + r, 0.12, 3));
  (a.chunks.at(-172, 58).roof.frame(-172, 0, 58, 0).gableRoof(0, 3.2, 0, 13, 8, 1.1, 0.4, 4156058, 1920728),
    Xa(a, -172, 58, 0, 3, 4.45, 5.6, 9));
  for (let n = 0; n < 4; n++) a.parked.push({ x: -172 - 4.8 + n * 3.1, z: 58 - 0.5, yaw: 0, type: "tricycle" });
  for (let n = 0; n < 4; n++) a.npcs.push({ x: -176 + n * 2.5, z: 58 + 2.8, y: 0.03, yaw: Math.PI });
}
function JR(a) {
  const e = { x: 6, z: 304, hw: 17, hd: 12, yaw: 0 };
  (qa(a, e, Ln), wa(a, e, 8027262));
  const t = a.chunks.at(6, 304).solid.frame(6, 0, 304, 0);
  for (const n of [-13, -4, 5, 13])
    for (const r of [-8, 0, 8]) (t.box(n, 2.2, r, 0.25, 4.4, 0.25, 1013358), a.colliders.circle(6 + n, 304 + r, 0.2, 4.5));
  (a.chunks.at(6, 304).roof.frame(6, 0, 304, 0).gableRoof(0, 4.4, 0, 30, 19, 2.2, 0.6, 9348272, 1013358),
    Xa(a, 6, 304, 0, 4.3, 9.65, 12, 14),
    Xa(a, 6, 304, Math.PI, 4.3, 9.65, 12, 14),
    a.parked.push({ x: -3, z: 304 - 3.5, yaw: 0, type: "bus" }),
    a.parked.push({ x: 6 + 0.5, z: 304 - 3.5, yaw: 0, type: "bus" }),
    a.parked.push({ x: 15, z: 306, yaw: Math.PI, type: "jeepney" }),
    a.parked.push({ x: -5, z: 309, yaw: Math.PI / 2, type: "tricycle" }));
  for (let n = 0; n < 10; n++)
    a.npcs.push({ x: 6 + a.rng.range(-14, 14), z: 304 + a.rng.range(4, 10), y: 0.03, yaw: a.rng.range(0, 6.28) });
  (a.blocks.push({ obb: e, color: "#0f766e" }), a.landmarks.push({ x: 6, z: 304, name: "Timog Central Terminal", icon: "🚌" }));
}
function gz(a) {
  const e = [14034984, 1920728, 756298, 15902976, 8072383, 38599];
  (a.g.box(0, 5, 0, 28, 0.35, 16, 16764416, N), a.g.box(0, 5.3, 0, 26, 0.3, 14, 16053488, N));
  for (let n = 0; n < 7; n++)
    for (const r of [-7, 7]) {
      const s = -13 + n * 4.33;
      (a.g.box(s, 2.45, r, 0.34, 4.9, 0.34, e[n % 6], N), a.g.box(s, 0.4, r, 0.5, 0.8, 0.5, 2236962, N), a.post(s, r, 0.3));
    }
  for (let n = 0; n < 6; n++) {
    const r = -10.8 + n * 4.33;
    (a.ground(3.4, 11, 6251882, 0.036, r, 0),
      n !== 2 && a.park("jeepney", r, n % 2 ? -0.8 : 0.6, 0),
      a.sign("jboard" + (n % 5), r, 4.2, 7.25, 2.8, 0.66));
  }
  (a.g.box(0, 5.95, 8.05, 13.4, 1.8, 0.3, 1315860, N), a.name("jeepterminal", 5.05, 8.24, 12));
  const t = a.spot(-15, 7);
  (cs(a.b, t.x, t.z, a.yaw), a.people(18, -13, 13, 7.6, 8.8));
}
function ug(a, e) {
  return (t) => {
    for (const n of [-6, 0, 6]) for (const r of [-3.4, 3.4]) (t.g.box(n, 1.6, r, 0.16, 3.2, 0.16, e, N), t.post(n, r, 0.15, 3));
    (t.r.gableRoof(0, 3.2, 0, 13, 7.6, 1.2, 0.5, we(e, 0.8), e),
      t.g.box(0, 3.55, 4.4, 6.6, 1.05, 0.16, 2236962, N),
      t.name(a, 3.1, 4.5, 6));
    for (let n = 0; n < 4; n++) t.park("tricycle", -4.7 + n * 3.1, 0.2, 0);
    t.people(6, -5, 5, 3.6, 4.6);
  };
}
function fg(a, e, t) {
  return (n) => {
    (n.g.box(0, 5.3, 3, 17, 0.9, 9.6, e, N),
      n.g.box(0, 5.3, 3, 17.1, 0.24, 9.7, t, ke),
      n.glow(120).box(0, 4.82, 3, 16.4, 0.08, 9, 16316660, N));
    for (const r of [-5.5, 5.5]) {
      (n.g.cylinder(r, 0, 3, 0.28, 0.28, 4.9, 10, 16053492, !1), n.g.box(r, 0.13, 3, 3, 0.26, 1.3, 12893872, N));
      for (const s of Gt)
        (n.g.box(r + s, 0.98, 3, 0.7, 1.5, 0.5, e, N),
          n.g.box(r + s, 1.4, 3.27, 0.46, 0.36, 0.04, 858918, N),
          n.g.box(r + s, 1.82, 3, 0.74, 0.2, 0.54, t, N));
      n.block(r, 3, 2.8, 1.2, 2, null);
    }
    (Le(n.f, 16, 5, 0, 1, 3.6, 3.2, (r, s) => (s === 0 ? G.SHOP_GLASS : G.PLAIN), 16777215, -6.8),
      n.g.box(0, 3.85, -6.8, 16.6, 0.5, 5.6, e, N),
      n.block(0, -6.8, 16, 5, 4, "#a9a9a9"),
      n.name(a, 4.9, 7.86, 8),
      n.g.box(-11.6, 3.6, 7.6, 2, 7.2, 0.5, e, N));
    for (let r = 0; r < 4; r++) n.glow(130).box(-11.6, 2 + r * 1.15, 7.87, 1.6, 0.8, 0.04, r % 2 ? 1842204 : t, N);
    (n.post(-11.6, 7.6, 0.7), n.park("sedan", -5.5, 5.3, Math.PI / 2), n.park("motorcycle", 7.4, 0.6, 1), n.people(4, -7, 7, -3, 0.5));
  };
}
function Yz(a) {
  for (const e of a.graph.edges) {
    if (e.type === "rotonda") continue;
    const t = e.trimA + 3,
      n = e.poly.length - e.trimB - 3;
    for (let r = t; r < n; r += a.rng.range(9, 22)) {
      const s = a.rng.chance(0.5) ? 1 : -1,
        i = s * (e.spec.half + e.spec.sidewalk - 0.55),
        l = e.poly.point(r, i);
      if (
        a.colliders.resolve(l.x, l.z, 1, 0.2, 2).hit ||
        a.walkables.some((d) => Math.hypot(d.x - l.x, d.z - l.z) < (d.y0 < 1.2 || d.y1 < 1.2 ? 6 : 3)) ||
        Yy(a, l)
      )
        continue;
      const u = e.poly.at(r),
        c = Math.atan2(u.tz * s, -u.tx * s),
        f = a.rng.next();
      if (f < 0.18 && e.spec.sidewalk > 2.1) cs(a, l.x, l.z, c);
      else if (f < 0.55) {
        const d = e.poly.point(r, s * (e.spec.half + 0.95));
        a.parked.push({
          x: d.x,
          z: d.z,
          yaw: Math.atan2(u.tx, u.tz) + a.rng.range(-0.3, 0.3) + (s > 0 ? 0.9 : -0.9),
          type: "motorcycle",
          y: 0.17,
        });
      }
    }
  }
}
// One instanced draw with a soft dark disc under every vehicle and pedestrian: contact shadow at any distance, no shadow map needed.
function kmSize(a) {
  const e = a.kmCar[0].boundingBox ?? (a.kmCar[0].computeBoundingBox(), a.kmCar[0].boundingBox);
  return [Math.max(e.max.x, -e.min.x) + 0.22, Math.max(e.max.z, -e.min.z) + 0.25];
}
function kmSurfaceKind(m) {
  const n = (m.name || "").toLowerCase();
  if (/wood|timber|plank/.test(n)) return 4;
  if (/bark|trunk/.test(n)) return 6;
  if (/leaf|foliage|grass/.test(n)) return 5;
  if (/brick/.test(n)) return 8;
  if (/stone|rock/.test(n)) return 7;
  if (/metal|steel|chrome/.test(n) || m.isMeshPhongMaterial) return 3;
  if (/paint|car|vehicle/.test(n)) return 2;
  if (/plaster|wall/.test(n)) return 1;
  return 0;
}

// Additional geometry is merged into each vehicle's near-detail body.
function kmVehicleDetails(body, type) {
  if (kmLod !== 0) return;
  const metal=0x899399, dark=0x333a3d, rubber=0x252a2d, amber=0xe49a32;
  const tube=(a,b,r,c=metal)=>kmTube(body,a,b,r,r,c,6);
  if (type==="jeepney") {
    for(const x of [-0.78,0.78]) {
      for(const z of [-2.8,-1.4,0,0.9]) tube([x,2.65,z],[x,2.82,z],0.025);
      tube([x,2.82,-2.8],[x,2.82,0.9],0.035);
    }
    for(const side of [-1,1]) {
      const x=side*1.07;
      body.box(x,0.48,-0.9,0.19,0.07,2.8,metal,N);
      for(const z of [-2.05,0.25]) tube([x,0.5,z],[side*0.92,0.75,z],0.026,dark);
      for(const z of [-2.7,-1.5,-0.3]) body.box(x,0.91,z,0.025,0.08,0.36,amber,N);
    }
  } else if(type==="tricycle") {
    for(const z of [-0.55,0.05,0.65]) tube([-1.06,1.44,z],[-0.18,1.44,z],0.018,dark);
    body.box(-1.09,0.43,-0.05,0.2,0.06,0.85,metal,N);
    tube([-1.1,0.5,-0.58],[-1.1,0.5,0.62],0.028);
    for(const z of [-0.3,0.25]) body.box(-1.14,0.88,z,0.025,0.06,0.18,amber,N);
  } else if(type==="motorcycle") {
    for(const side of [-1,1]) {
      for(let j=0;j<4;j++) body.box(side*0.16,0.48+j*0.055,0.18,0.08,0.022,0.25,metal,N);
      tube([side*0.12,0.44,-0.55],[side*0.12,0.69,-0.35],0.022);
      tube([side*0.14,0.45,0.18],[side*0.29,0.45,0.18],0.032,rubber);
    }
    tube([-0.15,0.9,-0.54],[0.15,0.9,-0.54],0.025);
  } else if(type==="bus") {
    for(const x of [-0.8,0.8]) {
      tube([x,3.26,-3.2],[x,3.26,2.8],0.025);
      for(const z of [-3,-1,1,2.5]) body.box(x,3.24,z,0.08,0.06,0.12,dark,N);
    }
    for(let z=-2.9;z<0.4;z+=0.26) body.box(0,3.44,z,1.22,0.035,0.055,dark,N);
    for(const side of [-1,1]) for(let z=-4.5;z<4;z+=1.5)
      body.box(side*1.28,0.92,z,0.035,0.1,0.22,amber,N);
  } else if(type==="truck") {
    for(const side of [-1,1]) {
      const x=side*1.17;
      for(let z=-3.0;z<0.8;z+=0.5) body.box(x,2.02,z,0.045,1.7,0.045,metal,N);
      body.box(x,1.24,-1.15,0.07,0.1,4.1,dark,N);
      body.box(side*1.12,0.85,1.55,0.2,0.12,0.85,metal,N);
    }
    for(const x of [-0.8,0,0.8]) body.box(x,2.67,2.75,0.16,0.08,0.19,amber,N);
  } else if(["sedan","taxi","suv","police"].includes(type)) {
    const spec=na[type], x=spec.width/2, L=spec.length;
    for(const side of [-1,1]) {
      body.box(side*x,0.87,L/2-0.55,0.035,0.07,0.18,amber,N);
      body.box(side*x,0.62,0,0.055,0.09,L*0.48,dark,N);
      tube([side*x,0.9,-L*0.29],[side*x,0.9,L*0.24],0.014,metal);
    }
  }
}
function KP({ hud: a, miniRef: e, touch: t }) {
  const n = mv(a.toast, 4200),
    r = mv(a.banner, 4e3),
    s = Math.max(0, a.money).toString().padStart(8, "0"),
    i = a.timer !== null ? Math.max(0, Math.ceil(a.timer)) : null;
  return be.jsxs("div", {
    className: "pointer-events-none absolute inset-0 select-none overflow-hidden",
    children: [
      r && r.tone !== "gold" && be.jsx("div", { className: "absolute inset-0 bg-black/35 backdrop-grayscale" }),
      be.jsxs("div", {
        className: "absolute right-3 top-3 flex flex-col items-end gap-0.5 sm:right-6 sm:top-5",
        children: [
          be.jsx("div", { className: "outlined font-gta text-2xl tracking-wide text-white sm:text-3xl", children: a.clock }),
          be.jsxs("div", {
            className: "outlined font-gta text-3xl tracking-wider text-[#8fd16a] sm:text-[42px] sm:leading-10",
            children: ["₱", s],
          }),
          be.jsx("div", {
            className: pr("flex gap-0.5 text-2xl sm:text-3xl", a.wanted > 0 && a.wantedFlash && "animate-pulse"),
            children: [4, 3, 2, 1, 0].map((l) =>
              be.jsx(
                "span",
                { className: pr("outlined leading-none", l < a.wanted ? "text-[#ffd23f]" : "text-white/20"), children: "★" },
                l,
              ),
            ),
          }),
          i !== null &&
            be.jsxs("div", {
              className: pr("outlined mt-1 font-gta text-2xl text-white", i < 15 && "animate-pulse text-red-400"),
              children: ["TIME ", Math.floor(i / 60), ":", String(i % 60).padStart(2, "0")],
            }),
          a.passengers !== null &&
            be.jsxs("div", {
              className: "outlined font-gta text-xl text-[#ffd23f]",
              children: ["PASAHERO ", a.passengers[0], "/", a.passengers[1]],
            }),
          a.ticket &&
            be.jsxs("div", {
              className: "mt-1 rounded border-l-4 border-[#ffc400] bg-[#0b2f6b]/90 px-3 py-0.5 font-gta text-lg tracking-wide text-white",
              children: ["🎫 ", a.ticket],
            }),
          a.raining && be.jsx("div", { className: "outlined font-hud text-lg text-sky-200", children: "☔ Monsoon" }),
        ],
      }),
      n &&
        be.jsx(
          "div",
          {
            className:
              "anim-rise absolute left-3 top-3 max-w-[min(62vw,340px)] rounded bg-black/70 px-4 py-2.5 font-hud text-lg leading-snug text-white shadow-lg sm:left-6 sm:top-5 sm:text-xl",
            children: n.text,
          },
          n.id,
        ),
      be.jsxs("div", {
        className: pr("absolute flex flex-col items-center gap-1.5", t ? "left-3 top-20" : "bottom-4 left-4 sm:bottom-6 sm:left-6"),
        children: [
          be.jsx("div", {
            className: "rounded-full border-[5px] border-black/70 shadow-[0_6px_24px_rgba(0,0,0,0.5)] ring-1 ring-white/25",
            children: be.jsx("canvas", {
              ref: e,
              width: 440,
              height: 440,
              className: pr("block rounded-full", t ? "h-[120px] w-[120px]" : "h-[170px] w-[170px] sm:h-[210px] sm:w-[210px]"),
            }),
          }),
          be.jsxs("div", {
            className: pr("flex gap-1", t ? "w-[124px]" : "w-[180px] sm:w-[220px]"),
            children: [
              be.jsx("div", {
                className: "h-2.5 flex-1 overflow-hidden rounded-sm border border-black/80 bg-black/60",
                children: be.jsx("div", {
                  className: pr("h-full transition-[width] duration-200", a.health < 30 ? "animate-pulse bg-red-500" : "bg-[#5fae4c]"),
                  style: { width: `${a.health}%` },
                }),
              }),
              be.jsx("div", {
                className: "h-2.5 flex-1 overflow-hidden rounded-sm border border-black/80 bg-black/60",
                children: be.jsx("div", {
                  className: "h-full bg-[#4aa8d8] transition-[width] duration-200",
                  style: { width: `${a.stamina}%` },
                }),
              }),
            ],
          }),
        ],
      }),
      be.jsxs("div", {
        className: pr("absolute right-3 flex flex-col items-end sm:right-6", t ? "top-44" : "bottom-4 sm:bottom-6"),
        children: [
          a.radio &&
            be.jsxs("div", {
              className: "anim-rise outlined mb-1 rounded bg-black/40 px-3 font-gta text-xl tracking-wide text-[#8ee3ff]",
              children: ["♫ ", a.radio],
            }),
          a.vehicle &&
            be.jsx("div", {
              className: "anim-rise outlined font-gta text-3xl italic tracking-wide text-[#ffe08a] sm:text-4xl",
              children: a.vehicle,
            }),
          a.speed !== null &&
            be.jsxs("div", {
              className: "outlined font-gta text-2xl text-white/90",
              children: [a.speed, " ", be.jsx("span", { className: "text-base text-white/70", children: "KM/H" })],
            }),
          be.jsxs(
            "div",
            {
              className: "anim-rise flex flex-col items-end",
              children: [
                be.jsx("div", { className: "outlined font-gta text-2xl tracking-wide text-white sm:text-4xl", children: a.street }),
                be.jsxs("div", {
                  className: "outlined -mt-1 font-hud text-lg text-white/80 sm:text-xl",
                  children: [a.district, " · Metro Maynila"],
                }),
              ],
            },
            a.street,
          ),
        ],
      }),
      be.jsxs("div", {
        className: pr("absolute inset-x-0 flex flex-col items-center gap-3 px-4", t ? "bottom-44" : "bottom-[252px] sm:bottom-10"),
        children: [
          a.prompt &&
            !r &&
            be.jsx("div", {
              className:
                "rounded-md border border-white/15 bg-black/65 px-4 py-1.5 font-hud text-xl tracking-wide text-white shadow-lg sm:text-2xl",
              children: a.prompt,
            }),
          a.objective && !r && be.jsx("div", { className: "sm:max-w-[46vw]", children: be.jsx(YP, { text: a.objective }) }),
          a.riding &&
            be.jsx("p", {
              className: "outlined font-hud text-lg text-white/80",
              children: ["Riding ", a.rideLine, " · enjoy the view (mouse to look around)"],
            }),
        ],
      }),
      r &&
        be.jsxs(
          "div",
          {
            className: "absolute inset-0 flex flex-col items-center justify-center gap-2",
            children: [
              be.jsx("div", {
                className: pr(
                  "anim-slam outlined font-gta text-6xl tracking-widest sm:text-8xl",
                  r.tone === "gold" ? "text-[#ffcf45]" : r.tone === "red" ? "text-[#e3342f]" : "text-[#5b9cff]",
                ),
                children: r.title,
              }),
              be.jsx("div", { className: "anim-rise outlined font-hud text-2xl text-white sm:text-3xl", children: r.sub }),
            ],
          },
          r.id,
        ),
    ],
  });
}
function QP({ onPlay: a }) {
  const [e] = On.useState(pC),
    [t, n] = On.useState(!1);
  return be.jsx("div", {
    className: "absolute inset-0 overflow-y-auto bg-gradient-to-r from-black/80 via-black/40 to-transparent",
    children: be.jsxs("div", {
      className: "flex min-h-full max-w-2xl flex-col justify-center gap-5 p-6 sm:p-12",
      children: [
        be.jsxs("div", {
          className: "anim-rise",
          children: [
            be.jsx("p", { className: "mb-2 font-gta text-xl tracking-[0.35em] text-white/80", children: "AN OPEN WORLD STORY" }),
            be.jsx(wg, {}),
          ],
        }),
        be.jsx("p", {
          className: "anim-rise max-w-md font-hud text-xl leading-snug text-white/90",
          children:
            "Winding streets, hidden eskinitas, jeepneys and tricycles, tangled power lines, the LRT, and a city that runs all the way to the bay.",
        }),
        be.jsxs("div", {
          className: "anim-rise flex items-center gap-3",
          children: [
            be.jsx("button", {
              autoFocus: !0,
              onClick: () => a(e ? "continue" : "new"),
              className:
                "w-fit cursor-pointer rounded bg-[#ffd23f] px-12 py-2 font-gta text-4xl tracking-widest text-black shadow-[0_6px_0_#a5610a] transition hover:bg-[#ffe27a] active:translate-y-1 active:shadow-[0_2px_0_#a5610a]",
              children: e ? "CONTINUE" : "PLAY",
            }),
            e &&
              be.jsx("button", {
                onClick: () => (t ? a("new") : n(!0)),
                className:
                  "w-fit cursor-pointer rounded bg-white/10 px-4 py-2 font-gta text-2xl tracking-wider text-white hover:bg-white/25",
                children: t ? "ERASE SAVE AND START OVER?" : "NEW GAME",
              }),
          ],
        }),
        be.jsx(gv, { className: "anim-rise mt-2 max-w-xl rounded-lg bg-black/45 p-4" }),
        be.jsx("p", {
          className: "font-hud text-sm text-white/50",
          children: "Fictional city. Any resemblance to real businesses or people is coincidental.",
        }),
      ],
    }),
  });
}
function eC({ muted: a, onResume: e, onMap: t, onMute: n, onSettings: r, onSave: s }) {
  const i =
    "w-full cursor-pointer border-l-4 border-transparent bg-white/5 px-4 py-2 text-left font-gta text-3xl tracking-wider text-white transition hover:border-[#ffd23f] hover:bg-white/15";
  return be.jsx("div", {
    className: "absolute inset-0 flex items-center justify-center overflow-y-auto bg-black/65 p-4 backdrop-blur-sm",
    children: be.jsxs("div", {
      className: "anim-rise grid w-full max-w-3xl gap-6 sm:grid-cols-[240px_1fr]",
      children: [
        be.jsxs("div", {
          className: "flex flex-col gap-2",
          children: [
            be.jsx(wg, { small: !0 }),
            be.jsx("button", { className: pr(i, "mt-4"), onClick: e, children: "RESUME" }),
            be.jsx("button", { className: i, onClick: t, children: "MAP" }),
            be.jsx("button", { className: i, onClick: r, children: "SETTINGS" }),
            be.jsx("button", { className: i, onClick: s, children: "SAVE" }),
            be.jsxs("button", { className: i, onClick: n, children: ["SOUND ", a ? "OFF" : "ON"] }),
          ],
        }),
        be.jsxs("div", {
          className: "rounded-lg bg-black/50 p-5",
          children: [
            be.jsx("h2", { className: "mb-3 font-gta text-2xl tracking-widest text-[#ffd23f]", children: "CONTROLS" }),
            be.jsx(gv, {}),
            be.jsx("h2", { className: "mb-2 mt-5 font-gta text-2xl tracking-widest text-[#ffd23f]", children: "THINGS TO DO" }),
            be.jsxs("ul", {
              className: "list-disc space-y-1 pl-5 font-hud text-lg text-white/85",
              children: [
                be.jsx("li", { children: "Follow the story: look for the yellow ! on the map." }),
                be.jsx("li", { children: "Press J in a jeepney, tricycle, taxi, bus, truck or motorcycle to work." }),
                be.jsx("li", { children: "Buy vehicles, upgrades, clothes and businesses with what you earn." }),
                be.jsx("li", { children: "Win the four street races (🏁) and find the 25 hidden parols." }),
                be.jsx("li", { children: "A respray at a gas station makes the pulis lose track of you." }),
                be.jsx("li", { children: "Click the map to set a route. Press V for the phone." }),
                be.jsx("li", { children: "Ride the LRT, and catch the sunset at the Baywalk." }),
              ],
            }),
          ],
        }),
      ],
    }),
  });
}
function nC({ canvasRef: a, onClose: e }) {
  return be.jsxs("div", {
    className: "absolute inset-0 flex flex-col items-center justify-center gap-3 bg-black/75 p-3",
    children: [
      be.jsxs("div", {
        className: "flex w-[min(94vw,82vh)] items-center justify-between",
        children: [
          be.jsx("h2", { className: "font-gta text-3xl tracking-widest text-[#ffd23f]", children: "METRO MAYNILA" }),
          be.jsx("button", {
            onClick: e,
            className: "cursor-pointer rounded bg-white/10 px-4 font-gta text-2xl tracking-wider text-white hover:bg-white/25",
            children: "CLOSE (M)",
          }),
        ],
      }),
      be.jsx("canvas", {
        ref: a,
        width: 1400,
        height: 1400,
        className: "h-[min(94vw,82vh)] w-[min(94vw,82vh)] rounded-lg border-4 border-black shadow-2xl",
      }),
      be.jsx("p", {
        className: "font-hud text-base text-white/70",
        children:
          "Click: set a route · Click it again: remove · Wheel: zoom · Drag: move · 🔧 talyer  🍢 food  🚗 dealer  👕 clothes  💰 business  🏁 race",
      }),
    ],
  });
}
/* ground service equipment, instanced so that a whole apron costs very little */
function kmGse(a, kind, x, z, yaw = 0) {
  const wheels = (g, xs, zs, r = 0.34) => {
    for (const i of xs) for (const j of zs) g.box(i, r, j, 0.28, r * 2, r * 2, 2039583, N);
  };
  const builds = {
    carts: (g) => {
      for (let k = 0; k < 3; k++) {
        const o = -3.4 + k * 2.8;
        g.box(0, 0.75, o, 1.6, 0.18, 2.3, 9081755, N);
        g.box(0, 1.35, o, 1.4, 1, 1.8, [2379883, 15251232, 8226446][k], N);
        g.box(0, 0.55, o + 1.35, 0.1, 0.1, 0.5, 3092271, N);
        wheels(g, [-0.72, 0.72], [o - 0.8, o + 0.8]);
      }
      g.box(0, 0.8, 5, 1.5, 0.7, 2.2, 16096779, N);
      g.box(0, 1.5, 4.4, 1.4, 0.8, 0.9, 16771496, N);
      wheels(g, [-0.72, 0.72], [4.3, 5.7]);
    },
    stairs: (g) => {
      g.box(0, 0.9, 0, 2.2, 0.6, 5, 15330800, N);
      g.box(0, 1.6, 2.1, 2.2, 1, 1.2, 733035, N);
      g.beam([0, 1.3, 1.2], [0, 4.4, -3], 1.7, 13818334);
      for (const s of [-0.86, 0.86]) g.beam([s, 2.3, 1.2], [s, 5.4, -3], 0.1, 3092271);
      g.box(0, 4.45, -3.2, 2, 0.18, 1, 13818334, N);
      wheels(g, [-1.05, 1.05], [-1.8, 1.9], 0.45);
    },
    fuel: (g) => {
      g.box(0, 0.9, 0, 2.2, 0.4, 7, 3092271, N);
      g.box(0, 1.9, 2.6, 2.4, 1.8, 1.8, 12131356, N);
      g.box(0, 2.3, 3.52, 2, 0.7, 0.08, 1920728, N);
      g.beam([0, 2.1, -3.2], [0, 2.1, 1.3], 2.1, 15330800);
      g.box(0, 2.1, -1, 2.16, 0.3, 4.5, 12131356, N);
      wheels(g, [-1.05, 1.05], [-2.5, -1.2, 2.4], 0.5);
    },
    tug: (g) => {
      g.box(0, 0.75, 0, 2.3, 0.8, 4, 16771496, N);
      g.box(0, 1.5, -0.9, 1.5, 0.8, 1.2, 3092271, N);
      g.box(0, 0.7, 3.2, 0.2, 0.2, 2.6, 8226446, N);
      wheels(g, [-1.15, 1.15], [-1.3, 1.3], 0.5);
    },
    cone: (g) => {
      g.box(0, 0.05, 0, 0.5, 0.1, 0.5, 2039583, N);
      g.cylinder(0, 0.1, 0, 0.18, 0.04, 0.65, 6, 16096779);
      g.cylinder(0, 0.35, 0, 0.13, 0.1, 0.14, 6, 16119800, !1);
    },
    gpu: (g) => {
      g.box(0, 0.8, 0, 1.6, 1, 2.6, 15251232, N);
      g.box(0, 1.38, 0.5, 1.2, 0.16, 0.9, 3092271, N);
      wheels(g, [-0.8, 0.8], [-0.9, 0.9]);
    },
  };
  $r(a, "kmgse_" + kind, x, 0, z, yaw, 1, builds[kind], kind === "cone" ? 160 : 320);
  const big = { carts: [1, 5.5], stairs: [1.2, 3.4], fuel: [1.3, 3.8], tug: [1.3, 2.2], gpu: [0.9, 1.4], cone: [0.25, 0.25] }[kind];
  a.colliders.box(x, z, big[0], big[1], yaw, 2);
}
function ZC(a) {
  pt.cat = 2;
  const e = a.rng,
    west = -40, east = 1250, rz = 1196, rh = 23, tz = 1122,
    white = 16053488, yellow = 15777834, tarmac = 4935249, apron = 12171958;
  Yn(a, -80, 862, 1299, 1299);
  for (const [gx0, gz0, gx1, gz1] of [[-76, 862, 1298, 990], [-76, 990, -40, 1086], [940, 990, 1298, 1086], [-76, 1086, 1298, 1298]])
    Je(a, gx0, gz0, gx1, gz1, 6914639, 0.016, 42, 0.95);
  Dt(a, -74, 920, 1274, 1274, "#8fa07c");
  /* apron, taxiway, runway */
  Je(a, -40, 990, 940, 1086, apron, 0.018, 18, 0.965);
  Dt(a, -40, 990, 940, 1086, "#a9abaa");
  Je(a, west, rz - rh - 4, east, rz + rh + 4, 5593179, 0.026, 43);
  Je(a, west, rz - rh, east, rz + rh, 3882304, 0.034, 43);
  Dt(a, west, rz - rh, east, rz + rh, "#3b3d40");
  Je(a, -20, tz - 10, 1230, tz + 10, tarmac, 0.03, 50);
  Dt(a, -20, tz - 10, 1230, tz + 10, "#54575a");
  const Y = 0.0426, YL = 0.082;
  /* rapid exits between runway and taxiway, and links to the apron, all with curved corners */
  for (const X of [0, 300, 620, 940, 1210]) {
    Je(a, X - 11, tz + 10, X + 11, rz - rh, tarmac, 0.03);
    Dt(a, X - 11, tz + 10, X + 11, rz - rh, "#54575a");
    for (const s of [-1, 1]) {
      kmFillet(a, X + s * 11, tz + 10, s, 1, 16, tarmac, Y);
      kmFillet(a, X + s * 11, rz - rh - 4, s, -1, 16, tarmac, 0.0482);
    }
    for (const s of [-1, 1]) {
      if ((s < 0 && X < 30) || (s > 0 && X > 1180)) continue;
      kmStroke(a, kmArc(X + s * 24, tz + 24, 24, -Math.PI / 2, s > 0 ? -Math.PI : 0), 0.6, yellow, YL);
    }
    kmStroke(a, [[X, tz + 24], [X, rz - 24]], 0.6, yellow, YL);
    kmStroke(a, kmArc(X + (X > 1180 ? -20 : 20), rz - 24, 20, X > 1180 ? 0 : Math.PI, X > 1180 ? Math.PI / 2 : Math.PI / 2), 0.6, yellow, YL);
  }
  for (const X of [130, 420, 560, 760]) {
    Je(a, X - 10, 1086, X + 10, tz - 10, tarmac, 0.028);
    for (const s of [-1, 1]) {
      kmFillet(a, X + s * 10, 1086, s, 1, 12, apron, 0.0308);
      kmFillet(a, X + s * 10, tz - 10, s, -1, 12, tarmac, 0.0414);
      kmStroke(a, kmArc(X + s * 16, tz - 16, 16, Math.PI / 2, s > 0 ? Math.PI : 0), 0.6, yellow, YL);
    }
    kmStroke(a, [[X, 1056], [X, tz - 16]], 0.6, yellow, YL);
  }
  kmStroke(a, [[-16, tz], [1226, tz]], 0.6, yellow, YL);
  kmStroke(a, [[30, 1070], [880, 1070]], 0.45, yellow, YL);
  /* runway paint: centreline, edges, threshold bars, numbers, aiming points, touchdown zone */
  for (let X = 70; X < 1140; X += 50) kmStroke(a, [[X, rz], [X + 30, rz]], 0.9, white, YL);
  for (const s of [-1, 1]) kmStroke(a, [[west + 2, rz + s * (rh - 1.2)], [east - 2, rz + s * (rh - 1.2)]], 0.9, white, YL);
  for (const [dir, x0, num] of [[1, west + 4, "06"], [-1, east - 4, "24"]]) {
    const bar = (u0, u1, off, w) => kmStroke(a, [[x0 + dir * u0, rz + off], [x0 + dir * u1, rz + off]], w, white, YL);
    for (let k = 0; k < 6; k++) for (const s of [-1, 1]) bar(0, 24, s * (3.4 + k * 3), 1.7);
    [...num].forEach((ch, i) =>
      kmDigit(a, ch, (u, v) => [x0 + dir * (32 + v), rz + dir * (u + (i ? 6 : -6))], YL, white));
    for (const s of [-1, 1]) {
      bar(110, 140, s * 10, 4.6);
      for (const [d, n] of [[64, 3], [170, 2], [200, 1]]) for (let k = 0; k < n; k++) bar(d, d + 18, s * (8 + k * 2.6), 1.4);
    }
  }
  for (let X = west + 2; X < east; X += 32)
    for (const s of [-1, 1]) {
      $r(a, "kmrwl", X, 0, rz + s * (rh + 2), 0, 1, (g) => g.box(0, 0.25, 0, 0.4, 0.5, 0.4, 16771496, N), 300);
      a.lamps.push({ x: X, y: 0.7, z: rz + s * (rh + 2), r: 3.4, floor: 0.04 });
      $r(a, "kmtxl", X + 14, 0, tz + s * 11.4, 0, 1, (g) => g.box(0, 0.2, 0, 0.3, 0.4, 0.3, 3107839, N), 200);
    }
  for (const [X, s] of [[150, -1], [1100, 1]])
    for (let k = 0; k < 4; k++)
      $r(a, "kmpapi", X, 0, rz + s * (rh + 8 + k * 3), 0, 1, (g) => {
        g.box(0, 0.45, 0, 0.9, 0.5, 1.1, 16096779, N);
        g.box(0.46, 0.45, 0, 0.04, 0.3, 0.8, 16775120, N);
      }, 300);

  /* ---- Terminal 3: long glazed hall, wave roof, two boarding piers ---- */
  const x0 = 250, x1 = 590, zc = 966, depth = 36, bays = 10, bw = (x1 - x0) / bays,
    hall = At(a, (x0 + x1) / 2, zc, Math.PI);
  for (let k = 0; k < bays; k++) {
    const cx = x0 + bw * (k + 0.5), L = In(a, cx, zc, Math.PI), R = L.solid,
      H = (A) => 14.8 + Math.sin(A * Math.PI) * 5 + (k === 4 || k === 5 ? 2.2 : 0);
    Le(L.facade, bw, depth, 0, 1, 5.4, 4.8, (A, D, c) => (D === 0 ? (c % 3 === 1 ? G.LOBBY : G.SHOP_GLASS) : G.CURTAIN_BLUE), 16777215);
    Le(L.facade, bw, depth, 5.4, 2, 4.6, 4.8, () => rn(L, G.CURTAIN_BLUE, 0.45), 16777215);
    R.box(0, 5.4, 0, bw + 0.2, 0.35, depth + 0.6, 14673385, N);
    for (let s = 0; s < 8; s++) {
      const A = s / 8, B = (s + 1) / 8, za = 27 - A * 48, zb = 27 - B * 48, col = k % 2 ? 15330800 : 14673385;
      R.quad([-bw / 2, H(A), za], [bw / 2, H(A), za], [bw / 2, H(B), zb], [-bw / 2, H(B), zb], col);
      R.quad([bw / 2, H(A) - 0.6, za], [-bw / 2, H(A) - 0.6, za], [-bw / 2, H(B) - 0.6, zb], [bw / 2, H(B) - 0.6, zb], 12034684);
      for (const c of [-1, 1]) {
        const xx = (c * bw) / 2;
        R.quad(
          [xx, 14.4, c > 0 ? za : zb], [xx, 14.4, c > 0 ? zb : za],
          [xx, H(c > 0 ? B : A) - 0.3, c > 0 ? zb : za], [xx, H(c > 0 ? A : B) - 0.3, c > 0 ? za : zb], 10470614);
      }
    }
    R.box(0, H(0) - 0.35, 27, bw, 0.9, 0.5, 733035, N);
    R.box(0, H(1) - 0.35, -21, bw, 0.9, 0.5, 733035, N);
    for (const px of [-12, 12]) {
      for (const s of [-3, 3]) R.beam([px, 0, 24], [px + s, H(0.06) - 0.6, 23], 0.55, 16119800);
      const q = It(cx, zc, Math.PI, px, 24);
      a.colliders.circle(q.x, q.z, 0.5, 8);
      a.lamps.push({ x: q.x, y: 6, z: q.z, r: 6, floor: 0.04 });
    }
    Da(a, cx, zc, Math.PI, 0, 0, bw / 2, depth / 2, 18, "#dbe3ea");
  }
  kn(hall, "airport", 8.6, 27.6, 46, 0);
  kn(hall, "t3", 5.7, 27.6, 24, 0);
  kn(hall, "arrivals", 5.7, 18.4, 14, -80);
  kn(hall, "arrivals", 5.7, 18.4, 14, 80);
  for (const px of [330, 510]) {
    const L = In(a, px, 1014, 0), R = L.solid;
    Le(L.facade, 14, 60, 0, 1, 4, 4, () => G.SHOP_GLASS, 14673385);
    Le(L.facade, 14.6, 60.6, 4, 1, 4.4, 3.4, () => rn(L, G.CURTAIN_BLUE, 0.5), 16777215);
    R.box(0, 8.6, 0, 16, 0.5, 62, 15330800, N);
    R.box(0, 9.3, 0, 10, 0.9, 56, 14673385, N);
    R.cylinder(0, 0, 33, 10, 10, 9, 10, 10470614);
    R.cylinder(0, 9, 33, 10.8, 9.5, 1, 10, 15330800);
    a.colliders.circle(px, 1047, 10, 9);
    Da(a, px, 1014, 0, 0, 0, 7.5, 30.5, 9, "#dbe3ea");
    a.walkables.push({ x: px, z: 1014, hw: 8, hl: 31, yaw: 0, y0: 8.9, y1: 8.9 });
  }
  const liveries = [[7999522, 10165297], [16763176, 15902976], [736657, 1925044], [1013358, 1357990]];
  /* jet bridge from (x0,z0) at the building to (x1,z1) at the forward door */
  const bridge = (ax, az, bx, bz) => {
    const L = Math.hypot(bx - ax, bz - az), mx = (ax + bx) / 2, mz = (az + bz) / 2,
      g = a.chunks.at(mx, mz).solid.frame(mx, 0, mz, Math.atan2(bx - ax, bz - az));
    g.box(0, 4.6, 0, 2.8, 2.7, L, 15330800, N);
    g.box(0, 3.3, 0, 2.95, 0.3, L + 0.1, 733035, N);
    for (const s of [-1.43, 1.43]) g.box(s, 4.9, 0, 0.06, 0.8, L - 1, 1920728, ke);
    g.box(0, 4.6, L / 2, 3.6, 3, 1.6, 13818334, N);
    g.box(0, 1.65, L / 2 - 2, 0.6, 3.3, 0.6, 9081755, ke);
    g.box(0, 0.4, L / 2 - 2, 2.4, 0.8, 1.1, 3092271, N);
    a.colliders.box(bx - ((bx - ax) / L) * 2, bz - ((bz - az) / L) * 2, 0.5, 0.5, 0, 3);
  };
  const stand = (x, z, yaw, i, from) => {
    Fu(a, x, z, yaw, ...liveries[i % 4]);
    const fwd = [Math.sin(yaw), Math.cos(yaw)], right = [Math.cos(yaw), -Math.sin(yaw)],
      p = (f, r) => [x + fwd[0] * f + right[0] * r, z + fwd[1] * f + right[1] * r];
    from && bridge(from[0], from[1], ...p(12, from[2] ?? 3));
    kmStroke(a, [p(-24, 0), p(21, 0)], 0.45, yellow, YL);
    kmStroke(a, [p(21, -3), p(21, 3)], 0.45, yellow, YL);
    kmStroke(a, [p(-23, -19), p(20, -19)], 0.3, 12131356, YL);
    kmStroke(a, [p(-23, 19), p(20, 19)], 0.3, 12131356, YL);
    const put = (k, f, r, t) => kmGse(a, k, ...p(f, r), yaw + t);
    put(i % 2 ? "carts" : "fuel", -4, -11, 0);
    put("gpu", 16, -6, 0);
    put("cone", -2, 17, 0);
    put("cone", -19, 2.4, 0);
    put(i % 2 ? "stairs" : "carts", -10, 11, i % 2 ? Math.PI / 2 : 0);
  };
  stand(300, 1018, Math.PI / 2, 0, [323, 1018]);
  stand(360, 1018, -Math.PI / 2, 1, [337, 1018]);
  stand(480, 1018, Math.PI / 2, 2, [503, 1018]);
  stand(540, 1018, -Math.PI / 2, 3, [517, 1018]);
  stand(420, 1014, Math.PI, 1, [420, 984]);
  stand(590, 1016, Math.PI, 0, [580, 984, -3]);
  Fu(a, 660, 1045, Math.PI * 0.8, ...liveries[1]);
  Fu(a, 215, 1052, Math.PI * 1.2, ...liveries[0]);
  Fu(a, 850, 1122, Math.PI / 2, ...liveries[2]);
  for (const x of [120, 262, 400, 455, 620, 700]) kmMast(a, x, 1082);
  kmGse(a, "tug", 420, 988 + 8, 0);

  /* ---- control tower ---- */
  {
    const tx = 215, tzz = 1006, L = In(a, tx, tzz, 0), P = L.solid;
    Le(L.facade, 22, 18, 0, 2, 4, 3.6, () => rn(L, G.CURTAIN_BLUE, 0.4), 16777215);
    hr(L, 22, 18, 8, 15330800, 0.8);
    for (const [y, r0, r1, h, col] of [
      [8, 3.6, 2.7, 30, 15659507], [38, 2.7, 6, 3, 13818334], [41, 5.4, 6.4, 3.4, 2379883], [44.4, 6.9, 6.9, 0.7, 16119800], [45, 0.3, 0.1, 8, 12131356],
    ]) P.cylinder(0, y, 0, r0, r1, h, 14, col);
    for (let k = 0; k < 14; k++) {
      const q = (k / 14) * Math.PI * 2;
      P.beam([Math.cos(q) * 5.45, 41, Math.sin(q) * 5.45], [Math.cos(q) * 6.45, 44.4, Math.sin(q) * 6.45], 0.18, 16119800);
    }
    Da(a, tx, tzz, 0, 0, 0, 11, 9, 40, "#dbe3ea");
    _t(a, tx, tzz, "Control Tower", "🗼");
  }
  /* ---- hangars and cargo, airside ---- */
  const shed = (x, z, w, d, h, sign, col, plane) => {
    const k = At(a, x, z, 0), g = k.g;
    for (let i = 0; i < 10; i++) {
      const F = (n, s) => [-Math.cos((n / 10) * Math.PI) * w * 0.5, h * 0.45 + Math.sin((n / 10) * Math.PI) * h * 0.55, (s * d) / 2],
        W = F(i, -1), H = F(i + 1, -1);
      g.quad(F(i, 1), F(i + 1, 1), H, W, i % 2 ? col : we(col, 0.93));
      g.quad([W[0], 0, -d / 2], [H[0], 0, -d / 2], H, W, we(col, 0.85));
    }
    for (const s of [-1, 1]) {
      g.box((s * w) / 2, h * 0.23, 0, 0.5, h * 0.46, d, we(col, 0.9), N);
      k.block((s * w) / 2, 0, 1, d, h * 0.5, null);
    }
    k.block(0, -d / 2, w, 1, h, null);
    g.box(0, h * 0.82, d / 2, w * 0.7, 2.6, 0.5, we(col, 0.7), N);
    kn(k, sign, h * 0.82 - 1.3, d / 2 + 0.3, Math.min(17, w * 0.55));
    a.blocks.push({ obb: { x, z, hw: w / 2, hd: d / 2, yaw: 0 }, color: "#c8ced3" });
    plane && Fu(a, x, z + 2, 0, ...plane);
  };
  shed(770, 1020, 46, 44, 18, "hangar", 14673385, liveries[0]);
  shed(826, 1020, 46, 44, 18, "hangar", 14673385, liveries[3]);
  shed(70, 1018, 60, 40, 14, "cargo", 13226714);
  for (let k = 0; k < 9; k++) {
    const x = 6 + (k % 3) * 3.4, z = 1046 + Math.floor(k / 3) * 13;
    Ng(a, x, 0, z, e.pick([12131356, 1920728, 16096779, 1409085]));
    k % 2 && Ng(a, x, 1, z, 13226714);
    a.colliders.box(x, z, 1.3, 6.1, 0, 2.6);
  }
  kmGse(a, "carts", 112, 1028, Math.PI / 2);
  kmGse(a, "tug", 130, 1046, 0.4);
  /* fuel farm, fire station, radar, windsock */
  for (const [x, z] of [[892, 1008], [912, 1008], [892, 1030], [912, 1030]]) {
    const g = a.chunks.at(x, z).solid.frame(x, 0, z, 0);
    g.cylinder(0, 0, 0, 8, 8, 9, 16, 15330800);
    g.cylinder(0, 9, 0, 8, 1, 1.6, 16, 14673385);
    g.cylinder(0, 3, 0, 8.08, 8.08, 0.7, 16, 12131356, !1);
    a.colliders.circle(x, z, 8, 10);
    a.blocks.push({ obb: { x, z, hw: 8, hd: 8, yaw: 0 }, color: "#e2e6ea" });
  }
  {
    const x = 978, z = 1018, k = At(a, x, z, 0), g = k.g;
    Je(a, 958, 996, 1000, 1060, apron, 0.025, 10);
    g.box(0, 4, 0, 34, 8, 18, 12131356, N);
    g.box(0, 8.3, 0, 35, 0.6, 19, 15330800, N);
    g.box(-13, 12, 0, 6, 8, 6, 12131356, N);
    g.box(-13, 16.4, 0, 7, 0.8, 7, 15330800, N);
    for (const s of [-3, 7, 14]) g.box(s, 2.6, 9.05, 5.6, 5.2, 0.12, 15330800, N);
    k.block(0, 0, 34, 18, 8, "#c0392b");
    for (const s of [-3, 7]) kmGse(a, "fuel", x + s, z + 18, 0);
  }
  {
    const x = 1110, z = 1040, g = a.chunks.at(x, z).solid.frame(x, 0, z, 0);
    for (const i of [-3, 3]) for (const j of [-3, 3]) g.beam([i, 0, j], [i * 0.4, 16, j * 0.4], 0.35, 13818334);
    g.box(0, 16.2, 0, 5, 0.4, 5, 8226446, N);
    g.beam([0, 16.4, 0], [0, 18.4, 0], 0.5, 3092271);
    g.box(0, 19.6, 0, 9, 2.6, 0.5, 12131356, N);
    a.colliders.box(x, z, 3.5, 3.5, 0, 4);
    for (const [wx, wz] of [[60, 1160], [1190, 1232]]) {
      const w = a.chunks.at(wx, wz).solid.frame(wx, 0, wz, 0);
      w.cylinder(0, 0, 0, 0.16, 0.12, 7, 6, 15330800);
      for (let i = 0; i < 4; i++) w.cylinder(0.6 + i * 0.85, 6.6 - i * 0.18, 0, 0.55 - i * 0.08, 0.5 - i * 0.08, 0.55, 8, i % 2 ? white : 16096779, !1);
      a.colliders.circle(wx, wz, 0.3, 3);
    }
  }
  /* ---- landside: drop-off curb, car park joined to the road, gardens ---- */
  Je(a, 252, 920, 588, 938, 14144198, 0.022, 9, 0.94);
  for (let k = 0; k < 28; k++) {
    const x = e.range(300, 540), z = e.range(924, 936);
    a.npcs.push({ x, z, y: 0.05, yaw: e.range(0, 6.28) });
    k % 2 && $r(a, "kmbag" + (k % 4), x + 0.6, 0, z, e.range(0, 3), 1, (g) =>
      g.box(0, 0.45, 0, 0.45, 0.7, 0.3, [12131356, 1920728, 1409085, 1120295][k % 4], N), 90);
  }
  for (let x = 258; x < 590; x += 26) ja(a, x, 921.5);
  /* the driveways carry the asphalt over the sidewalk right down to the carriageway */
  const drive = (xa, xb) => {
    let lip = null;
    for (let x = xa; x < xb - 0.01; x += 1) {
      /* kerb line = centre of Paliparan Road plus its half width */
      let z = 0, half = 7.6, best = 9;
      for (const ed of a.graph.edges)
        for (let s = 0; s <= ed.poly.length; s += 1) {
          const q = ed.poly.at(s);
          q.z > 885 && q.z < 918 && Math.abs(q.x - x - 0.5) < best && ((best = Math.abs(q.x - x - 0.5)), (z = q.z), (half = ed.spec.half));
        }
      z += half;
      const g = a.chunks.at(x, z).solid.frame(0, 0, 0, 0), kerb = z, y = 0.26;
      g.quad([x, y, 925], [x + 1, y, 925], [x + 1, y, kerb + 0.9], [x, y, kerb + 0.9], 3882304);
      g.quad([x, y, kerb + 0.9], [x + 1, y, kerb + 0.9], [x + 1, 0.035, kerb - 0.5], [x, 0.035, kerb - 0.5], 3882304);
      lip = kerb;
    }
    for (const x of [xa - 0.15, xb + 0.15]) kmStroke(a, [[x, lip + 0.8], [x, 925]], 0.3, white, 0.2);
    a.keepClear.push({ x: (xa + xb) / 2, z: lip + 8, r: (xb - xa) / 2 + 3 }, { x: (xa + xb) / 2, z: lip, r: (xb - xa) / 2 + 3 });
  };
  Je(a, 624, 924, 800, 984, 4935249, 0.03, 8);
  Dt(a, 624, 924, 800, 984, "#54575a");
  drive(646, 658);
  drive(758, 770);
  for (const z of [940, 962]) {
    for (let x = 632; x <= 793; x += 3.2) kmStroke(a, [[x, z - 5.5], [x, z + 5.5]], 0.14, white, 0.062);
    kmStroke(a, [[632, z], [792.8, z]], 0.14, white, 0.062);
  }
  for (let x = 632; x <= 793; x += 3.2) kmStroke(a, [[x, 973], [x, 983]], 0.14, white, 0.062);
  for (const x of [652, 764]) {
    kmStroke(a, [[x, 926], [x, 932]], 0.3, white, 0.064);
    kmStroke(a, [[x - 1.6, 930], [x, 933], [x + 1.6, 930]], 0.3, white, 0.064);
  }
  for (const x of [641, 753]) {
    const k = At(a, x, 928, 0), g = k.g;
    g.box(0, 1.3, 0, 2.2, 2.6, 2.6, 15330800, N);
    g.box(0, 1.7, 0, 2.26, 0.9, 2, 1920728, ke);
    g.box(0, 2.75, 0, 3, 0.3, 3.4, 733035, N);
    k.block(0, 0, 2.2, 2.6, 2.8, null);
    g.box(2, 0.6, 2.4, 0.4, 1.2, 0.4, 15251232, N);
    g.beam([2, 1.2, 2.4], [2.6, 5, 2.4], 0.16, 12131356);
  }
  for (const [x, z] of [[628, 951], [712, 951], [796, 951], [670, 972], [754, 972]]) kmMast(a, x, z);
  for (let x = 628; x <= 796; x += 21) wn(a, x, 988 - 2, e.range(0.8, 1));
  {
    const k = At(a, 712, 926, Math.PI), g = k.g;
    for (const s of [-4.6, 4.6]) g.box(s, 1.7, 0, 0.35, 3.4, 0.35, 8226446, N);
    g.box(0, 3.6, 0, 11, 1.9, 0.3, 1920728, N);
    kn(k, "pkg", 2.9, 0.2, 10);
    kn(k, "pkg", 2.9, -0.2, 10, 0, Math.PI);
    k.post(-4.6, 0, 0.3, 4);
    k.post(4.6, 0, 0.3, 4);
  }
  /* lawns and palms around the landside, in place of the houses that used to crowd it */
  for (let x = -60; x < 236; x += 17) {
    ja(a, x, 924);
    x % 34 === 8 && ga(a, x + 8, 930, x & 3);
  }
  for (let x = 820; x < 1270; x += 19) ja(a, x, x > 1000 ? 934 : 924);
  for (let k = 0; k < 90; k++) {
    const x = e.range(-60, 232), z = e.range(938, 978);
    wn(a, x, z, e.range(0.85, 1.2));
  }
  for (let k = 0; k < 120; k++) wn(a, e.range(826, 1270), e.range(942, 978), e.range(0.85, 1.2));

  /* ---- perimeter fence: one unbroken run that ends against the terminal at both sides ---- */
  kmFenceRing(a, [
    [x0, zc + 8], [202, zc + 8], [202, 991], [-70, 991], [-70, 1268], [1262, 1268], [1262, 991], [606, 991], [606, zc + 8], [x1, zc + 8],
  ], { closed: !1, stone: 12171958, iron: 8226446 });
  for (const x of [202, 606]) kn(At(a, x, 978, x < 400 ? -Math.PI / 2 : Math.PI / 2), "airside", 2.1, 0.3, 9);
  _t(a, 420, 930, "Paliparang Pandaigdig (Airport)", "✈️");
  _t(a, 1000, rz, "Runway 06-24", "🛫");
}
function JC(a) {
  pt.cat = 2;
  const e = a.rng,
    t = [11740702, 1920728, 1013358, 14251782, 8161169, 10105874, 1400437, 15067115],
    n = -1258,
    r = -986;
  (Yn(a, -812, -1262, -616, -790),
    Ro(a, -650, -988, -600, -944, 10198425),
    Ro(a, -640, -896, -584, -868),
    Ro(a, -640, -824, -580, -790),
    Je(a, -797, n, -616, r, 9145738, 0.018, 23, 0.96),
    Dt(a, -797, n, -616, r, "#7d8389"),
    Je(a, -797, -1250, -780, r, 7237999, 0.024, 26));
  for (const s of [-782, -640]) Je(a, s - 0.25, n, s + 0.25, r, 15777834, 0.05, 45);
  for (const s of [-1191, -1130, -1068]) Je(a, -780, s - 5, -616, s + 5, 7764343, 0.026, 41);
  for (const s of [-1222, -1160, -1099, -1036])
    for (let i = -768; i < -650; i += 11.5)
      for (const l of [-8.4, 7]) {
        const u = e.int(1, 4),
          c = s + l;
        for (const f of [0, 2.6, 5.2]) for (let d = 0; d < Math.max(1, u - (f === 5.2 ? 1 : 0)); d++) Ng(a, i + f, d, c, e.pick(t));
        (a.colliders.box(i + 2.6, c, 3.9, 6.15, 0, u * 2.6),
          Dt(a, i - 1.3, c - 6, i + 6.5, c + 6, ["#b3563f", "#4a6fb0", "#4b8a80", "#c79248"][Math.abs(Math.round(i + s)) % 4]));
      }
  for (let s = -986; s < -790; s += 6) {
    const i = Math.max(Ut(s), Ut(s + 6)) + 1.6,
      l = s < -944 ? -664 : s > -940 && s < -826 ? -688 : -646;
    for (let u = l; u > i; u -= 14) Je(a, Math.max(i, u - 14), s, u, s + 6, Math.floor(u / 14 + s / 6) % 2 ? 10198425 : 9737871, 0.017, 14);
    i < l && Dt(a, i, s, l, s + 6, "#8b9090");
  }
  for (const [s, i] of [
    [-1205, 1925044],
    [-1130, 1925044],
    [-1050, 12730636],
  ]) {
    const l = a.chunks.at(-788, s).solid.frame(-788, 0, s, 0);
    for (const u of [-6, 7]) {
      for (const c of [-7, 7])
        (l.box(u, 13, c, 1.1, 26, 1.1, i, ke),
          l.box(u, 0.8, c, 1.8, 1.6, 2.4, 3095108, N),
          a.colliders.box(-788 + u, s + c, 0.9, 1.2, 0, 20));
      (l.box(u, 12, 0, 0.8, 1.2, 14, i, N), l.box(u, 26, 0, 1.2, 1.5, 15, i, N), l.beam([u, 12, -7], [u, 26, 7], 0.5, i));
    }
    for (const u of [-7, 7]) (l.beam([-6, 26, u], [7, 12, u], 0.5, i), l.box(0.5, 26, u, 14, 1.2, 1, i, N));
    for (const u of [-2, 2])
      (l.box(-15, 28, u, 66, 1.4, 0.8, i, N),
        l.beam([-6, 28, u], [-4, 41, u * 0.4], 0.6, i),
        l.beam([-4, 41, u * 0.4], [-44, 29, u], 0.22, 3095108),
        l.beam([-4, 41, u * 0.4], [17, 29, u], 0.22, 3095108));
    (l.box(9, 30.5, 0, 7, 4, 6, 15330800, N),
      l.box(-27, 26.6, 0, 3, 2, 3, 15330800, N),
      l.beam([-27, 26, 0], [-27, 21, 0], 0.12, 1118481),
      l.box(-27, 20, 0, 2.4, 2.5, 12, 11740702, N),
      (l.tag = 0),
      l.blob(-4, 41.6, 0, 0.5, 0.5, 16722474, 5),
      (l.tag = 255));
  }
  (p0(a, -827, -1170, 0, 128, 1194590, !0), p0(a, -824, -1040, Math.PI, 100, 9051164, !0));
  for (const [s, i] of [
    [-738.6, -1160],
    [-692.6, -1036],
    [-715.6, -1222],
  ]) {
    const l = a.chunks.at(s, i).solid.frame(s, 0, i, 0);
    for (const u of [-18, 18]) {
      for (const c of [-3, 3]) (l.box(c, 8, u, 0.7, 16, 0.7, 15777834, ke), a.colliders.box(s + c, i + u, 0.5, 0.5, 0, 15));
      l.box(0, 0.7, u, 8, 1.2, 1, 3095108, N);
    }
    for (const u of [-3, 3]) l.box(u, 16.4, 0, 0.9, 1.2, 38, 15777834, N);
    l.box(0, 15.4, -5, 5, 2, 3, 15330800, N);
  }
  for (let s = 0; s < 11; s++) a.parked.push({ x: -628, z: -1240 + s * 22, yaw: 0, type: "truck" });
  {
    const s = At(a, -634, -972, 0),
      i = s.g;
    (Je(a, -664, -986, -613, -944, 10198425, 0.026),
      i.box(0, 6.4, 0, 34, 1.4, 10, 736606, N),
      kn(s, "port", 7.2, 5.1, 24),
      kn(s, "port", 7.2, -5.1, 24, 0, Math.PI));
    for (const l of [-15, -5, 5, 15])
      (i.box(l, 3, 0, 0.7, 6, 0.7, 15330800, ke), i.box(l, 1.3, 2, 1.8, 2.6, 2.6, 16119800, N), s.block(l, 1.2, 1.8, 4.4, 4, null));
    s.people(6, -14, 14, 5, 9);
  }
  {
    const s = At(a, -650, -882, Math.PI / 2),
      i = In(a, -650, -882, Math.PI / 2),
      l = s.g;
    (Je(a, -688, -940, -604, -826, 13617336, 0.022, 10, 0.95),
      Dt(a, -688, -940, -604, -826, "#b8b2a4"),
      Le(i.facade, 60, 26, 0, 1, 5, 4.4, (u, c, f) => (f % 3 === 1 ? G.LOBBY : G.SHOP_GLASS), 16777215),
      Le(i.facade, 60, 26, 5, 1, 4.4, 4.4, () => rn(i, G.CURTAIN_GREEN, 0.5), 16777215));
    for (let u = 0; u < 6; u++) {
      const c = -25 + u * 10;
      (l.quad([c - 5, 9.6, 17], [c, 13.4, 17], [c, 13.4, -15], [c - 5, 9.6, -15], 16119800),
        l.quad([c, 13.4, 17], [c + 5, 9.6, 17], [c + 5, 9.6, -15], [c, 13.4, -15], 14673900),
        l.tri([c - 5, 9.6, 17], [c + 5, 9.6, 17], [c, 13.4, 17], 745098));
    }
    (kn(s, "ferry", 5.4, 13.3, 26),
      s.block(0, 0, 60, 26, 13, "#d5dee4"),
      s.people(16, -26, 26, 14, 24),
      _t(a, -650, -882, "North Harbor Passenger Terminal", "⛴"),
      p0(a, -729, -872, 0.3, 92, 16119800, !1),
      s.park("bus", -20, 30, Math.PI / 2),
      s.park("taxi", 2, 30, Math.PI / 2),
      s.park("jeepney", 20, 30, Math.PI / 2));
  }
  {
    const { k: s } = Af(a, -632, -806, Math.PI / 2, 30, 20, 3, 15722191, "customs");
    (Je(a, -646, -824, -601, -790, 13617336, 0.02, 9, 0.95), s.flag(-11, 17, 12), _t(a, -632, -806, "Aduana (Customs House)", "🏛"));
  }
  (Er(a, -620, -1e3, Math.PI / 2, "bill5", "bill1"),
    Er(a, -620, -1250, Math.PI / 2, "bill2", "bill4"),
    _t(a, -720, -1120, "Port of Manila", "🚢"));
}
function aI(a, e, t) {
  const n = a.rng,
    r = 730,
    s = 1244,
    i = -1254,
    l = -986,
    u = 7153881,
    c = 14964602,
    f = 16765503,
    d = 14929832;
  (Yn(a, r, i, s, l),
    Je(a, r, i, s, l, 6323528, 0.018, 26, 0.95),
    Dt(a, r, i, s, l, "#74aa57"),
    Je(a, 868, l - 100, 912, l, d, 0.03, 11, 0.93),
    Je(a, 760, -1096, 1210, -1080, d, 0.036, 12, 0.93),
    Je(a, 980, -1230, 992, -1090, d, 0.03, 12, 0.93),
    Dt(a, 868, l - 100, 912, l, "#e3cfa8"),
    Dt(a, 760, -1096, 1210, -1080, "#e3cfa8"),
    Yn(a, 868, l, 912, -890),
    Je(a, 870, l, 910, -890, d, 0.026, 10, 0.93),
    Lv(a, { x0: r, z0: i, x1: s, z1: l }, "violet", [[890, l, 46]], 5));
  for (let v = 772; v < 1204; v += 14)
    Math.abs(v - 890) > 26 && Math.abs(v - 986) > 9 && (ga(a, v, -1093.6, v & 3), v % 28 === 4 && Wa(a, v + 6, -1082, Math.PI));
  (Tf(a, 1112, -1056), Tf(a, 1112, -1030));
  {
    const v = At(a, 890, -992, 0),
      _ = v.g;
    for (const S of [-1, 1]) {
      for (const [R, T, P] of [
        [11, 3.4, 13],
        [19, 2.6, 9],
      ])
        (_.cylinder(S * R, 0, 0, T, T * 0.92, P, 12, S > 0 ? 16179184 : 16642776),
          _.cylinder(S * R, P, 0, T * 1.25, 0.05, P * 0.55, 12, R === 11 ? u : c),
          _.beam([S * R, P * 1.55, 0], [S * R, P * 1.55 + 2, 0], 0.1, 5592405),
          _.box(S * R + 0.8, P * 1.55 + 1.6, 0, 1.6, 0.9, 0.06, f, N),
          v.post(S * R, 0, T, P));
      (_.box(S * 32, 1.6, 0, 22, 3.2, 1, 16179184, N), v.block(S * 32, 0, 22, 1, 3.2, null));
    }
    (_.box(0, 9.4, 0, 19, 3.4, 2.6, 16179184, N),
      kn(v, "kaharian", 8.2, 1.5, 16),
      kn(v, "kaharian", 8.2, -1.5, 16, 0, Math.PI),
      v.people(18, -7, 7, 4, 40));
  }
  {
    const v = (_) => Rf((_ % 190) / 190);
    for (let _ = 0; _ < 190; _++) {
      const S = v(_),
        R = v(_ + 1),
        T = v(_ + 2),
        P = a.chunks.at(850 + S[0], -1172 + S[2]).solid.frame(850, 0, -1172, 0),
        L = (D, k) => {
          const z = Math.hypot(k[0] - D[0], k[2] - D[2]) || 1;
          return [(-(k[2] - D[2]) / z) * 0.7, ((k[0] - D[0]) / z) * 0.7];
        },
        [I, U] = L(S, R),
        [E, A] = L(R, T);
      for (const D of [-1, 1]) P.beam([S[0] + I * D, S[1], S[2] + U * D], [R[0] + E * D, R[1], R[2] + A * D], 0.2, c);
      (P.beam([S[0], S[1] - 0.6, S[2]], [R[0], R[1] - 0.6, R[2]], 0.36, u),
        P.beam([S[0] + I, S[1], S[2] + U], [S[0] - I, S[1], S[2] - U], 0.12, 16119800),
        _ % 6 === 0 &&
          (P.cylinder(S[0], 0, S[2], 0.42, 0.3, S[1] - 0.6, 7, 16119800),
          a.colliders.circle(850 + S[0], -1172 + S[2], 0.45, 8),
          _ % 12 === 0 && S[1] > 9 && P.beam([S[0] + I * 7, 0, S[2] + U * 7], [S[0], S[1] - 1, S[2]], 0.3, 16119800)));
    }
    _t(a, 850, -1172, "Agila Roller Coaster", "🎢");
  }
  {
    const v = a.chunks.at(960, -1040).solid.frame(960, 0, -1040, 0);
    (v.cylinder(0, 0, 0, 9, 9, 0.6, 18, 15320170), v.cylinder(0, 0.6, 0, 1.6, 1.6, 6, 12, 16179184));
    for (let _ = 0; _ < 18; _++) {
      const S = (T, P, L) => [Math.cos((T / 9) * Math.PI) * P, L, Math.sin((T / 9) * Math.PI) * P],
        R = S(_, 6.6, 0);
      (v.tri([0, 10, 0], S(_ + 1, 9.4, 6), S(_, 9.4, 6), _ % 2 ? c : 16642776),
        _ % 2 &&
          (v.cylinder(R[0], 0.6, R[2], 0.07, 0.07, 5.4, 5, f),
          v.box(R[0], 1.9 + (_ % 4) * 0.2, R[2], 0.7, 0.8, 1.5, [16119800, 9067055, 2042167][_ % 3], N)));
    }
    (a.colliders.circle(960, -1040, 9, 7), _t(a, 960, -1040, "Carousel ng Bayan", "🎠"));
  }
  {
    const v = a.chunks.at(1080, -1160).solid.frame(1080, 0, -1160, 0);
    (v.box(0, 1, 0, 10, 2, 10, u, N), v.box(0, 25, 0, 2.6, 50, 2.6, 16119800, ke));
    for (let _ = 4; _ < 50; _ += 4) v.box(0, _, 0, 3, 0.7, 3, _ % 8 ? c : f, ke);
    (v.cylinder(0, 50, 0, 3, 0.1, 5, 10, u),
      v.box(0, 9, 0, 6.4, 1.4, 6.4, f, N),
      a.colliders.box(1080, -1160, 5, 5, 0, 40),
      _t(a, 1080, -1160, "Tore ng Bilis", "🗼"));
  }
  {
    const v = a.chunks.at(1160, -1050).solid.frame(1160, 0, -1050, 0),
      _ = 15,
      S = 17.5;
    for (let R = 0; R < 16; R++) {
      const T = (L, I) => [Math.cos((L / 8) * Math.PI) * _, S + Math.sin((L / 8) * Math.PI) * _, I],
        P = T(R, 0);
      for (const L of [-1, 1]) (v.beam(T(R, L), T(R + 1, L), 0.26, 16119800), v.beam([0, S, L], T(R, L), 0.12, 15330800));
      v.box(P[0], P[1] - 1.2, 0, 1.9, 1.7, 1.7, [c, f, 3718648, 4906624][R % 4], N);
    }
    for (const R of [-1, 1])
      for (const T of [-1, 1]) (v.beam([T * 8, 0, R * 2], [0, S, R * 2], 0.6, u), a.colliders.circle(1160 + T * 8, -1050 + R * 2, 0.6, 6));
    _t(a, 1160, -1050, "Ferris Wheel", "🎡");
  }
  for (let v = 0; v < 12; v++) {
    const _ = 780 + v * 34;
    Math.abs(_ - 890) > 28 &&
      (_o(a, _, -1099, 0, [c, f, 3718648]), a.npcs.push({ x: _, z: -1100.6, y: 0.04, yaw: 0 }), cs(a, _ + 9, -1077.4, Math.PI));
  }
  for (let v = 0; v < 9; v++) {
    const _ = 768 + v * 27.5,
      S = -1064,
      R = a.chunks.at(_, S).solid.frame(_, 0, S, 0),
      T = [c, f, 3718648, 4906624, u][v % 5];
    Math.abs(_ - 890) < 30 ||
      Math.abs(_ - 960) < 18 ||
      (R.box(0, 1.7, 0, 9, 3.4, 7, 16642776, N),
      R.box(0, 1.9, -3.6, 6.4, 1.6, 0.2, 3876630, N),
      R.box(0, 1, -3.9, 6.8, 0.25, 0.8, T, N),
      R.cylinder(0, 3.4, 0, 6.6, 0.1, 4, 4, T),
      R.blob(0, 7.6, 0, 0.4, 0.4, f, 6),
      a.colliders.box(_, S, 4.5, 3.5, 0, 4),
      Dt(a, _ - 4.5, S - 3.5, _ + 4.5, S + 3.5, "#d98fb0"),
      a.npcs.push({ x: _, z: S - 5.6, y: 0.04, yaw: 0 }, { x: _ + 1.4, z: S - 5.8, y: 0.04, yaw: 0.2 }));
  }
  {
    const v = a.chunks.at(1020, -1030).solid.frame(1020, 0, -1030, 0);
    (v.cylinder(0, 0, 0, 4, 3, 1.4, 12, u),
      v.cylinder(0, 1.4, 0, 1, 0.8, 12, 10, 16642776),
      v.cylinder(0, 13, 0, 2, 8.4, 1.6, 14, c),
      v.cylinder(0, 14.6, 0, 8.4, 0.2, 2.6, 14, f));
    for (let _ = 0; _ < 14; _++) {
      const S = (_ / 7) * Math.PI,
        R = Math.cos(S),
        T = Math.sin(S);
      (v.beam([R * 7.6, 14, T * 7.6], [R * 10.6, 5.4, T * 10.6], 0.07, 5592405),
        v.box(R * 10.7, 5, T * 10.7, 0.8, 0.7, 0.8, [c, f, 3718648][_ % 3], N));
    }
    (a.colliders.circle(1020, -1030, 4, 8), _t(a, 1020, -1030, "Lipad Swing Ride", "🎪"));
  }
  {
    const v = a.chunks.at(806, -1030).solid.frame(806, 0, -1030, 0.5),
      _ = 8014374;
    for (const S of [-1, 1]) for (const R of [-1, 1]) v.beam([R * 6, 0, S * 4], [0, 14, S * 2.6], 0.6, u);
    (v.box(0, 14, 0, 1, 1, 6.4, u, N), v.beam([0, 14, 0], [0, 4, 0], 0.5, f));
    for (let S = -4; S <= 4; S++) v.box(S * 1.9, 2.4 + S * S * 0.2, 0, 2, 1.8, 3.6 - Math.abs(S) * 0.3, S % 2 ? _ : 9067055, N);
    (v.beam([-8, 5.6, 0], [-10.6, 8.4, 0], 0.5, f),
      v.beam([8, 5.6, 0], [9.6, 9, 0], 0.7, _),
      a.colliders.box(806, -1030, 8, 4, 0.5, 8),
      _t(a, 806, -1030, "Pirata ng Look", "🏴‍☠️"));
  }
  for (let v = l - 12; v > -1074; v -= 11)
    for (const _ of [-1, 1])
      (wn(a, 890 + _ * 25.4, v, 1.1),
        Sa(a, 890 + _ * 21, v - 5, u),
        ga(a, 890 + _ * 18, v, v & 3),
        Wa(a, 890 + _ * 20.4, v - 2.6, (_ * Math.PI) / -2));
  zo(a, 890, -1040, 6);
  for (const [v, _] of [
    [1040, -1130],
    [1040, -1200],
    [1130, -1120],
    [1180, -1180],
    [1200, -1110],
    [760, -1130],
    [760, -1215],
    [1130, -1220],
  ]) {
    const S = a.chunks.at(v, _).solid.frame(v, 0, _, v * 0.1);
    (gr(S, 0, 0.05, 0, 8, d, 18),
      S.cylinder(0, 0, 0, 3, 3, 0.4, 8, 16179184),
      S.cylinder(0, 3.4, 0, 4, 0.1, 2.4, 8, [c, u, 3718648][v % 3]),
      a.colliders.circle(v, _, 1, 4));
    for (let R = 0; R < 6; R++) S.cylinder(Math.cos(R * 1.047) * 2.7, 0.4, Math.sin(R * 1.047) * 2.7, 0.14, 0.14, 3, 6, 16642776);
    for (let R = 0; R < 5; R++) S0(a, v + Math.cos(R * 1.257) * 6.2, _ + Math.sin(R * 1.257) * 6.2, R);
  }
  for (let v = 0; v < 420; v++) {
    const _ = n.range(r + 4, s - 4),
      S = n.range(i + 4, l - 4);
    Math.abs(S + 1088) < 14 ||
      Math.abs(_ - 890) < 26 ||
      (Math.abs(_ - 850) < 98 && Math.abs(S + 1172) < 60) ||
      Math.abs(_ - 986) < 10 ||
      a.colliders.resolve(_, S, 4, 0.2, 3).hit ||
      (n.chance(0.3) ? ja(a, _, S) : wn(a, _, S, n.range(0.9, 1.4)));
  }
  for (let v = 770; v < 1210; v += 22) (Sa(a, v, -1078, u), Sa(a, v + 11, -1098, u));
  (At(a, 985, -1088).people(60, -215, 215, -6, 6), _t(a, 890, -1e3, "Kaharian Theme Park", "🏰"));
  const m = new Ht();
  (m.box(0, 0.75, 0, 1.7, 0.9, 2.5, f, N), m.box(0, 1.5, -0.6, 1.5, 0.9, 0.3, 3874667, N), m.box(0, 0.55, 1.1, 1.8, 0.5, 0.5, c, N));
  for (const v of [-0.4, 0.4]) (m.box(v, 1.55, 0, 0.44, 0.7, 0.36, 1920728, N), m.blob(v, 2.15, 0, 0.21, 0.24, 11038780, 6));
  const g = m.build(),
    x = Array.from({ length: 5 }, () => {
      const v = new an(g, t);
      return (e.add(v), v);
    });
  let y = 0;
  return (v, _) => {
    y = (y + (v * (9 + Math.max(0, 25 - Rf(y)[1]) * 0.75)) / 330) % 1;
    const S = !_ || Math.hypot(_.x - 850, _.z + 1172) < 420;
    x.forEach((R, T) => {
      if (!(R.visible = S)) return;
      const P = (y - T * 0.0085 + 1) % 1,
        L = Rf(P),
        I = Rf((P + 0.004) % 1);
      (R.position.set(850 + L[0], L[1], -1172 + L[2]), R.lookAt(850 + I[0], I[1], -1172 + I[2]));
    });
  };
}
