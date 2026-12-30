"use strict";

function VA(a, e, t) {
  const body = a.body,
    paint = t.pick([1920728, 756298, 15001836, 14034984, 10494192]),
    L = 11.2,
    W = 2.55,
    half = W / 2,
    wr = 0.52;
  for (const z of [3.9, -3.2]) for (const x of [-half + 0.12, half - 0.12]) Vr(body, x, wr + 0.06, z, wr, 0.34, 13225683);
  if (kmLod === 2) {
    body.box(0, 1.8, 0, W, 2.4, L, paint, N);
    body.box(0, 2.6, 0, W * 0.98, 0.8, L * 0.98, _i, ke);
    return;
  }
  const seg = kmLod === 0 ? 14 : 8,
    p = 0.55;
  // rounded body with a slight taper at the roof and a raked front
  kmShell(body, [
    { z: -L / 2, w: half * 0.94, y0: 0.5, y1: 3.1, topW: 0.94, p: 0.62 },
    { z: -L / 2 + 0.3, w: half, y0: 0.42, y1: 3.2, topW: 0.93, p },
    { z: -L / 2 + 1.2, w: half, y0: 0.4, y1: 3.22, topW: 0.93, p },
    { z: L / 2 - 1.9, w: half, y0: 0.4, y1: 3.22, topW: 0.93, p },
    { z: L / 2 - 0.9, w: half * 0.99, y0: 0.44, y1: 3.16, topW: 0.93, p },
    { z: L / 2 - 0.2, w: half * 0.96, y0: 0.5, y1: 2.9, topW: 0.95, p: 0.66 },
    { z: L / 2, w: half * 0.88, y0: 0.6, y1: 2.5, topW: 0.96, p: 0.7 },
  ], paint, seg, true, true);
  body.box(0, 3.28, 0, W * 0.94, 0.16, L * 0.96, we(paint, 1.05), N);
  // window band with pillars; glass sunk so the seats are visible
  const yb = 1.72,
    yt = 2.72;
  for (const sx of [-1, 1]) {
    const x = sx * half;
    kmPanel(body, [[x * 0.995, yb, -L / 2 + 1.1], [x * 0.995, yb, L / 2 - 2.6], [x * 0.985, yt, L / 2 - 2.6], [x * 0.985, yt, -L / 2 + 1.1]], KM_GLASS);
    for (let z = -L / 2 + 1.1; z <= L / 2 - 2.6; z += 1.35) body.box(x, (yb + yt) / 2, z, 0.08, yt - yb, 0.14, we(paint, 0.85), N);
    body.box(x * 0.99, yb - 0.06, -0.6, 0.06, 0.12, L * 0.72, 1118481, N);
  }
  // windscreen + door + destination sign
  kmPanel(body, [[-half * 0.9, 1.6, L / 2 - 0.05], [half * 0.9, 1.6, L / 2 - 0.05], [half * 0.86, 2.86, L / 2 - 0.12], [-half * 0.86, 2.86, L / 2 - 0.12]], KM_GLASS);
  kmPanel(body, [[half * 0.94, 1.2, L / 2 - 2.15], [half * 0.94, 1.2, L / 2 - 3.45], [half * 0.94, 2.72, L / 2 - 3.45], [half * 0.94, 2.72, L / 2 - 2.15]], KM_GLASS);
  body.box(half * 0.955, 1.96, L / 2 - 2.8, 0.05, 1.55, 0.1, 1973790, N);
  a.sign.quad([-0.95, 2.94, L / 2 - 0.14], [0.95, 2.94, L / 2 - 0.14], [0.95, 3.2, L / 2 - 0.14], [-0.95, 3.2, L / 2 - 0.14], 16777215, e.uv("jboard3"));
  // headlamps, tail, bumpers
  for (const x of [-0.9, 0.9]) kmHeadlamp(body, x, 0.9, L / 2 - 0.06, 0.3, 0.22);
  for (const x of [-0.95, 0.95]) kmTaillamp(body, x, 1.0, -L / 2 + 0.02, 0.3, 0.3);
  body.box(0, 0.66, L / 2 - 0.1, W * 0.96, 0.3, 0.24, we(paint, 0.6), N);
  body.box(0, 0.66, -L / 2 + 0.1, W * 0.96, 0.3, 0.24, we(paint, 0.6), N);
  kmPlate(a, e, 0, 0.7, L / 2 + 0.02, false);
  kmPlate(a, e, 0, 0.7, -L / 2 - 0.02, true);
  if (kmLod === 0) {
    // interior: seat rows seen through the glass, driver, grab poles
    for (let z = -L / 2 + 1.6; z < L / 2 - 2.3; z += 1.2) {
      body.box(0, 0.92, z, W * 0.86, 0.16, 0.5, 2829875, N);
      body.box(0, 1.2, z - 0.24, W * 0.86, 0.44, 0.12, 2499104, N);
    }
    for (const x of [-0.6, 0.6]) kmTube(body, [x, 0.6, 1.2], [x, 2.7, 1.2], 0.035, 0.035, 9211020, 5);
    fo(body, 0.72, 1.42, L / 2 - 1.5, 15858414);
    body.box(-0.72, 1.6, L / 2 - 1.4, 0.5, 0.4, 0.4, 1973790, N);
  }
  if (kmLod === 0) body.box(0, 3.36, -1.4, 1.5, 0.12, 4.2, we(paint, 0.8), N);
}
function jA(a, e, t) {
  const body = a.body,
    paint = t.pick([16053492, 1920728, 14034984, 10494192]),
    L = 6.6,
    W = 2.3,
    half = W / 2,
    wr = 0.44;
  for (const z of [2.3, -1.9]) for (const x of [-half + 0.12, half - 0.12]) Vr(body, x, wr + 0.05, z, wr, 0.3, 13225683);
  if (kmLod === 2) {
    body.box(0, 1.0, -0.1, W * 0.9, 0.3, L, 2764081, N);
    body.box(0, 1.7, 2.2, W, 1.5, 2.1, paint, N);
    body.box(0, 2.0, -1.0, W, 2.2, 4.4, 14672870, N);
    return;
  }
  const seg = kmLod === 0 ? 12 : 7,
    p = 0.55;
  // chassis
  body.box(0, 0.72, -0.1, W * 0.72, 0.24, L, 2368548, N);
  // cab: rounded, raked windscreen, low roof
  kmShell(body, [
    { z: 1.0, w: half * 0.96, y0: 0.86, y1: 2.5, topW: 0.92, p },
    { z: 1.35, w: half, y0: 0.84, y1: 2.54, topW: 0.92, p },
    { z: 2.7, w: half, y0: 0.84, y1: 2.5, topW: 0.93, p },
    { z: 3.15, w: half * 0.94, y0: 0.9, y1: 2.3, topW: 0.95, p: 0.62 },
    { z: 3.32, w: half * 0.86, y0: 0.98, y1: 2.1, topW: 0.96, p: 0.66 },
  ], paint, seg, true, true);
  body.box(0, 2.58, 2.1, W * 0.98, 0.12, 2.3, we(paint, 1.05), N);
  kmPanel(body, [[-half * 0.9, 1.34, 3.28], [half * 0.9, 1.34, 3.28], [half * 0.86, 2.42, 3.06], [-half * 0.86, 2.42, 3.06]], KM_GLASS);
  for (const sx of [-1, 1]) {
    kmPanel(body, [[sx * half * 0.99, 1.34, 1.45], [sx * half * 0.99, 1.34, 2.72], [sx * half * 0.99, 2.4, 2.72], [sx * half * 0.99, 2.4, 1.45]], KM_GLASS);
    body.box(sx * half * 1.01, 1.9, 2.1, 0.05, 1.15, 0.1, we(paint, 0.8), N);
    kmMirror(body, sx * half * 0.99, 1.9, 2.9, paint, 1.1);
  }
  kmHeadlamp(body, -0.78, 1.15, 3.34, 0.32, 0.2);
  kmHeadlamp(body, 0.78, 1.15, 3.34, 0.32, 0.2);
  kmTaillamp(body, -0.85, 0.98, -3.3, 0.26, 0.2);
  kmTaillamp(body, 0.85, 0.98, -3.3, 0.26, 0.2);
  body.box(0, 0.86, 3.4, W * 0.94, 0.26, 0.14, 1973790, N);
  // cargo box with rounded edges and ribs
  kmShell(body, [
    { z: 0.95, w: half, y0: 1.0, y1: 2.9, topW: 0.97, p: 0.42 },
    { z: 0.75, w: half * 1.02, y0: 0.98, y1: 3.0, topW: 0.98, p: 0.4 },
    { z: -3.2, w: half * 1.02, y0: 0.98, y1: 3.0, topW: 0.98, p: 0.4 },
    { z: -3.34, w: half, y0: 1.04, y1: 2.9, topW: 0.97, p: 0.44 },
  ], kmLod === 0 ? 14672870 : 11449530, seg, true, true);
  if (kmLod === 0) {
    for (let z = 0.4; z > -3.1; z -= 0.62) {
      for (const sx of [-1, 1]) body.box(sx * half * 1.03, 2.0, z, 0.03, 1.9, 0.08, 11449530, ke);
    }
    body.box(0, 3.06, -1.2, W * 1.02, 0.1, 4.2, 9211020, N);
    body.box(half * 0.7, 2.0, -3.36, 0.1, 1.7, 0.06, 9211020, N); // rear door hinge
  }
  const uv = e.uv("jart" + t.int(0, 3));
  for (const sx of [-1, 1]) a.sign.quad([sx * half * 1.035, 1.5, -0.4], [sx * half * 1.035, 1.5, -2.6], [sx * half * 1.035, 2.5, -2.6], [sx * half * 1.035, 2.5, -0.4], 16777215, uv);
  kmPlate(a, e, 0, 0.9, 3.47, false);
  kmPlate(a, e, 0, 1.0, -3.38, true);
  if (kmLod === 0) {
    fo(body, 0.6, 1.36, 2.2, 15858414);
    body.box(0.66, 1.55, 2.6, 0.4, 0.34, 0.34, 1973790, N);
    kmTube(body, [half * 0.8, 1.0, 2.4], [half * 0.8, 3.1, 2.4], 0.07, 0.07, 9211020, 6);
  }
}
function Le(a, e, t, n, r, s, i, l, u, c = 0) {
  const f = [
      [-e / 2, t / 2, 1, 0, e],
      [e / 2, t / 2, 0, -1, t],
      [e / 2, -t / 2, -1, 0, e],
      [-e / 2, -t / 2, 0, 1, t],
    ],
    d = a.seed,
    kmSamples = kmFarCurrent && (a === kmFarCurrent.facade || a.q === kmFarCurrent.facade) ? [[], [], [], []] : null;
  (f.forEach(([m, g, x, y, v], _) => {
    const S = Math.max(1, Math.round(v / i)),
      R = v / S;
    a.tag = Tk(R, s);
    let T = 0;
    for (let P = 0; P < r; P++) {
      const L = n + P * s;
      for (let I = 0; I < S; I++) {
        const U = l(P, _, I, S);
        if (kmSamples && I === 0 && P < 2) kmSamples[_][P] = U;
        I === 0 &&
          Sk.has(U) &&
          (T++, a.trim(Ze.BOX, m + (x * v) / 2, L + s - 0.13, g + (y * v) / 2 + c, Su[_], v + 0.12, 0.15, we(u, 0.93)));
        for (const [K, se, X] of py[U]?.trims ?? []) {
          const re = (I + by((se[0] + se[2]) / 2)) * R;
          a.trim(
            K,
            m + x * re,
            L + (1 - by(se[3])) * s,
            g + y * re + c,
            Su[_],
            ((se[2] - se[0]) / 251) * R,
            ((se[3] - se[1]) / 251) * s,
            Ek(X, u, d + (X === "bright" ? I * 0.013 : 0)),
          );
        }
        const E = m + x * I * R,
          A = g + y * I * R + c,
          D = m + x * (I + 1) * R,
          k = g + y * (I + 1) * R + c;
        a.quad([E, L, A], [D, L, k], [D, L + s, k], [E, L + s, A], u, gk(U));
        const z = a.q ?? a,
          O = z.count - 4,
          C = pt.cat * 9,
          F = I === 0 ? 0 : 1,
          W = I === S - 1 ? 2 : 1,
          H = P === r - 1 ? 6 : 3;
        ((z.nor[O * 4 + 3] = C + F + 3), (z.nor[O * 4 + 7] = C + W + 3), (z.nor[O * 4 + 11] = C + W + H), (z.nor[O * 4 + 15] = C + F + H));
      }
    }
    if (_ === 0 && T === r && e > 5) for (const P of [-1, 1]) a.trim(Ze.BOX, P * (e / 2 - 0.12), n, t / 2 + c, 0, 0.3, r * s, we(u, 1.05));
  }),
    (a.tag = 255));
  if (kmSamples) kmFarWalls(a, f, n, r, s, u, c, kmSamples);
}
function hr(a, e, t, n, r, s = 0.7) {
  if ((a.solid.box(0, n - 0.05, 0, e, 0.1, t, 9144448, Ma), s > 0)) {
    const i = we(r, 0.86);
    (a.solid.box(0, n + s / 2, t / 2 - 0.18 / 2, e, s, 0.18, i), a.solid.box(0, n + s / 2, -t / 2 + 0.18 / 2, e, s, 0.18, i));
    for (const [l, u, c] of [
      [0, e, t / 2],
      [1, t, e / 2],
      [2, e, t / 2],
      [3, t, e / 2],
    ])
      a.facade.trim(Ze.BOX, Math.sin(Su[l]) * c, n + s - 0.02, Math.cos(Su[l]) * c, Su[l], u + 0.2, 0.13, we(r, 1.04));
    (a.solid.box(e / 2 - 0.18 / 2, n + s / 2, 0, 0.18, s, t - 0.18 * 2, i),
      a.solid.box(-e / 2 + 0.18 / 2, n + s / 2, 0, 0.18, s, t - 0.18 * 2, i));
  }
}
function Gk(a, e, t, n, r) {
  if (Object.hasOwn(KM_COM, a)) return kmCommercial(a, e, t, n, r);
  const s = e.rng;
  if (a === "tower" || a === "midrise" || a === "cafe") return Bv(a, e, t, n, r);
  switch (a) {
    case "shophouse": {
      const i = s.weighted([
          [2, 3],
          [3, 4],
          [4, 1.6],
          [5, 0.4],
        ]),
        l = s.pick(ef),
        u = 3.5,
        c = 3,
        f = [s.pick([G.ROLLUP, G.SHOP_OPEN, G.SHOP_GLASS]), s.pick([G.SHOP_OPEN, G.SHOP_GLASS, G.TILES])];
      Le(e.facade, t, n, 0, 1, u, 2.8, (x, y, v) => (y === 0 ? f[v % 2] : s.chance(0.7) ? G.PLAIN : G.GRIME), 16777215);
      const d = s.pick([G.WIN_GRILL, G.JALOUSIE, G.WIN_AC, G.WIN_SLIDE, G.AWNING_WIN, G.WIN_GRILL]);
      Le(
        e.facade,
        t,
        n,
        u,
        i - 1,
        c,
        2.7,
        (x, y) =>
          y === 0
            ? d === G.AWNING_WIN
              ? d
              : rn(e, d)
            : y === 2
              ? s.pick([G.GRIME, G.PLAIN, G.LAUNDRY, G.HOLLOW])
              : s.chance(0.22)
                ? rn(e, G.WIN_GRILL)
                : s.chance(0.6)
                  ? G.PLAIN
                  : G.GRIME,
        l,
      );
      const m = u + (i - 1) * c;
      e.solid.box(0, u, n / 2 + 0.06, t, 0.18, 0.12, we(l, 0.7), N);
      const g = "shop" + s.int(0, Bl.length - 1);
      if (
        (s.chance(0.92) && xo(e, g, t, n / 2 + 0.14, u - 0.02, 1.15),
        s.chance(0.45) && xy(e, -t / 2 + 0.15, t / 2 - 0.15, u - 0.05, n / 2, Math.min(1.25, r + 1.1)),
        s.chance(0.28) && rf(e, "shop" + s.int(0, Bl.length - 1), s.chance(0.5) ? t / 2 - 0.3 : -t / 2 + 0.3, n / 2, u + 1.5),
        i > 2 &&
          s.chance(0.25) &&
          (e.solid.box(0, u + c, n / 2 + 0.4, t - 0.4, 0.14, 0.8, we(l, 0.75), N), eg(e, t - 0.4, u + c, n / 2 + 0.76, 3093559)),
        s.chance(0.11))
      ) {
        const x = Math.min(t - 0.6, 3.6),
          y = s.range(-(t - x) / 2, (t - x) / 2);
        e.shop.quad(
          [y - x / 2, u + 1, n / 2 + 0.46],
          [y + x / 2, u + 1, n / 2 + 0.46],
          [y + x / 2, u + 1 + x * 0.66, n / 2 + 0.46],
          [y - x / 2, u + 1 + x * 0.66, n / 2 + 0.46],
          16777215,
          e.atlas.uv("tarp" + s.int(0, Pk - 1)),
        );
      }
      return (
        s.chance(0.7)
          ? (hr(e, t, n, m, l, s.range(0.4, 1)), af(e, t, n, m))
          : e.roof.gableRoof(0, m, 0, t, n, s.range(0.9, 1.6), 0.15, s.pick(tf), we(l, 0.85)),
        m
      );
    }
    case "bahay": {
      Le(
        e.facade,
        t,
        n,
        0,
        1,
        3.3,
        2.8,
        (c, f, d, m) => (f === 0 && d === Math.floor(m / 2) ? G.STONE_DOOR : s.chance(0.65) ? G.STONE_WINDOW : G.CHURCH_WALL),
        16777215,
      );
      const i = s.pick([16777215, 16771535, 14675680, 16774102, 15260159, 13623528]),
        l = t + 0.8,
        u = n + 0.8;
      (Le(e.facade, l, u, 3.3, 1, 3.1, 2.6, () => rn(e, G.CAPIZ, 0.4), i),
        e.solid.quad([-l / 2, 3.3, -u / 2], [l / 2, 3.3, -u / 2], [l / 2, 3.3, u / 2], [-l / 2, 3.3, u / 2], 4861466),
        e.solid.box(0, 3.3 + 0.1, 0, l + 0.1, 0.22, u + 0.1, 5912610, ke | Ma));
      for (let c = -l / 2 + 0.25; c < l / 2; c += 1.6) e.solid.box(c, 3.3 - 0.12, n / 2 + 0.2, 0.16, 0.24, 0.45, 4861466, N);
      return (e.roof.hipRoof(0, 3.3 + 3.1, 0, l, u, s.range(2, 2.8), 0.6, s.pick([11883311, 10111530, 9059626, 8153688])), 3.3 + 3.1 + 1.5);
    }
    case "chinese": {
      const i = s.int(3, 4),
        l = s.pick([14701375, 16180934, 5151352, 15776597, 14173754, 15915445]),
        u = 3.5,
        c = 3;
      (Le(e.facade, t, n, 0, 1, u, 2.8, (d, m) => (m === 0 ? s.pick([G.SHOP_OPEN, G.SHOP_GLASS, G.SHOP_OPEN]) : G.PLAIN), 16777215),
        Le(e.facade, t, n, u, i - 1, c, 2.5, (d, m) => (m === 0 ? rn(e, G.CHINESE, 0.45) : s.chance(0.2) ? G.JALOUSIE : G.GRIME), l));
      const f = u + (i - 1) * c;
      xo(e, "chinese" + s.int(0, 3), t, n / 2 + 0.16, u - 0.05, 1.05);
      for (let d = 1; d < i - 1; d++) {
        const m = u + d * c;
        (e.solid.box(0, m, n / 2 + 0.35, t, 0.12, 0.7, 9051156, N), r > -1 && eg(e, t - 0.2, m, n / 2 + 0.65, 11740702));
      }
      for (let d = -t / 2 + 0.9; d < t / 2 - 0.5; d += 1.7)
        (e.solid.box(d, u - 0.1, n / 2 + 0.55, 0.02, 0.25, 0.02, 2236962),
          e.solid.cylinder(d, u - 0.7, n / 2 + 0.55, 0.14, 0.24, 0.24, 6, 14222377),
          e.solid.cylinder(d, u - 0.46, n / 2 + 0.55, 0.24, 0.12, 0.24, 6, 14222377));
      return (
        s.chance(0.6) && rf(e, "chinese" + s.int(0, 3), t / 2 - 0.3, n / 2, u + 1.3),
        e.roof.hipRoof(0, f, 0, t, n, 1.3, 0.7, s.pick([3111509, 3111509, 10631722, 12880428])),
        f + 1
      );
    }
    case "artdeco": {
      const i = s.int(3, 5),
        l = s.pick([15983555, 16041889, 13625044, 15911375, 15327952, 13229032]),
        u = 3.8,
        c = 3.1;
      (Le(e.facade, t, n, 0, 1, u, 2.9, (g, x) => (x === 0 ? s.pick([G.SHOP_GLASS, G.ROLLUP, G.TILES, G.SHOP_GLASS]) : G.PLAIN), l),
        Le(
          e.facade,
          t,
          n,
          u,
          i - 1,
          c,
          2.8,
          (g, x) => (x === 2 ? G.GRIME : x === 0 || s.chance(0.6) ? rn(e, G.ARTDECO, 0.3) : G.PLAIN),
          l,
        ));
      const f = u + (i - 1) * c,
        d = Math.max(1, Math.round(t / 2.8)),
        m = we(l, 0.82);
      for (let g = 0; g <= d; g++) e.solid.box(-t / 2 + (t * g) / d, u + (f - u) / 2 + 0.3, n / 2 + 0.12, 0.28, f - u + 0.6, 0.28, m);
      return (
        e.solid.box(0, u, n / 2 + 0.4, t, 0.25, 0.8, m, N),
        xo(e, "shop" + s.int(0, Bl.length - 1), t, n / 2 + 0.82, u - 0.3, 0.8),
        hr(e, t, n, f, l, 0.5),
        e.solid.box(0, f + 0.75, n / 2 - 0.2, t * 0.55, 0.6, 0.4, m),
        e.solid.box(0, f + 1.35, n / 2 - 0.2, t * 0.24, 0.7, 0.4, l),
        e.solid.box(0, f + 2.4, n / 2 - 0.2, 0.14, 1.4, 0.14, m),
        af(e, t, n - 1, f),
        f + 0.5
      );
    }
    case "house": {
      const i = s.chance(0.6) ? 2 : 1,
        l = s.pick(ef),
        u = 2.9,
        c = s.pick([G.JALOUSIE, G.WIN_GRILL, G.JALOUSIE, G.WIN_SLIDE]);
      Le(
        e.facade,
        t,
        n,
        0,
        i,
        u,
        2.6,
        (d, m, g) =>
          m === 0
            ? d === 0 && g === 0
              ? G.DOOR
              : rn(e, c)
            : m === 2
              ? s.pick([G.HOLLOW, G.PLAIN, G.LAUNDRY])
              : s.chance(0.35)
                ? rn(e, G.JALOUSIE)
                : G.PLAIN,
        l,
      );
      const f = i * u;
      if ((e.roof.gableRoof(0, f, 0, t, n, s.range(1.1, 1.9), 0.4, s.pick(tf), we(l, 0.9)), r > 1)) {
        const d = n / 2 + r - 0.15,
          m = s.pick([2435115, 2046764, 3874591, 9080724]);
        (e.solid.box(-t / 2 + 0.15, 0.85, d, 0.3, 1.7, 0.3, l),
          e.solid.box(t / 2 - 0.15, 0.85, d, 0.3, 1.7, 0.3, l),
          e.solid.box(0, 1.55, d, t - 0.3, 0.06, 0.06, m),
          e.solid.box(0, 0.35, d, t - 0.3, 0.06, 0.06, m));
        for (let g = -t / 2 + 0.5; g < t / 2 - 0.3; g += 0.32) e.solid.box(g, 0.88, d, 0.045, 1.55, 0.045, m, ke);
        if (s.chance(0.4))
          for (let g = 0; g < 3; g++) {
            const x = s.range(-t / 2 + 0.6, t / 2 - 0.6);
            (e.solid.box(x, 0.2, n / 2 + 0.45, 0.35, 0.4, 0.35, 10506797), e.solid.blob(x, 0.65, n / 2 + 0.45, 0.32, 0.35, 4165434, 5));
          }
      }
      return f + 1;
    }
    case "apartment": {
      const i = s.int(3, 5),
        l = s.pick(ef),
        u = 2.9;
      Le(
        e.facade,
        t,
        n,
        0,
        i,
        u,
        2.7,
        (f, d) =>
          d === 0
            ? f === 0
              ? s.pick([G.DOOR, G.DOOR, G.GARAGE, G.ROLLUP])
              : s.pick([rn(e, G.WIN_GRILL, 0.4), rn(e, G.WIN_AC, 0.4), G.LAUNDRY, rn(e, G.JALOUSIE, 0.4)])
            : d === 2
              ? s.pick([G.HOLLOW, G.GRIME, G.LAUNDRY])
              : f > 0 && s.chance(0.35)
                ? rn(e, G.WIN_GRILL)
                : G.HOLLOW,
        l,
      );
      const c = i * u;
      if (s.chance(0.55))
        for (let f = 1; f < i; f++)
          (e.solid.box(0, f * u, n / 2 + 0.45, t, 0.12, 0.9, 13223613, N),
            eg(e, t - 0.1, f * u, n / 2 + 0.86, s.pick([3093559, 8007202, 2776390])));
      return (hr(e, t, n, c, l, 0.9), nf(e, -t / 4, 0, c), af(e, t, n, c), c);
    }
    case "barong": {
      const i = s.chance(0.3) ? 2 : 1,
        l = [16777215, 9418456, 14263172, 11976356, 15132390, 12941157, 7645352, 14271098],
        u = 2.5;
      for (let y = 0; y < i; y++) {
        const v = y === 0 ? t : t * s.range(0.75, 1),
          _ = y === 0 ? n : n * s.range(0.75, 1),
          S = s.pick(l);
        Le(
          e.facade,
          v,
          _,
          y * u,
          1,
          u,
          2.3,
          (R, T, P) =>
            y === 0 && T === 0 && P === 0
              ? s.pick([G.DOOR, G.PATCH, G.PATCH2])
              : s.pick([G.YERO, G.YERO, G.PATCH, G.PATCH2, G.HOLLOW, G.JALOUSIE]),
          S,
        );
      }
      const c = i * u,
        f = s.range(0.25, 0.7),
        d = s.pick([13224388, 11897450, 10135470, 10772293, 13948890]),
        m = 0.25;
      (e.roof.quad(
        [-t / 2 - m, c + f, n / 2 + m],
        [t / 2 + m, c + f, n / 2 + m],
        [t / 2 + m, c, -n / 2 - m],
        [-t / 2 - m, c, -n / 2 - m],
        d,
        [0, 0, t / 1.2, n / 1.2],
      ),
        e.solid.tri([t / 2, c, n / 2], [t / 2, c, -n / 2], [t / 2, c + f, n / 2], 9075298),
        e.solid.tri([-t / 2, c, -n / 2], [-t / 2, c, n / 2], [-t / 2, c + f, n / 2], 9075298),
        e.solid.quad([-t / 2, c, n / 2], [t / 2, c, n / 2], [t / 2, c + f, n / 2], [-t / 2, c + f, n / 2], 9075298));
      const g = (y) => c + f * ((y + n / 2) / n) + 0.08,
        x = s.int(1, 4);
      for (let y = 0; y < x; y++) {
        const v = s.range(-t / 2 + 0.4, t / 2 - 0.4),
          _ = s.range(-n / 2 + 0.4, n / 2 - 0.4);
        s.chance(0.6)
          ? e.solid.cylinder(v, g(_), _, 0.36, 0.36, 0.16, 8, 1907997)
          : e.solid.box(v, g(_) + 0.08, _, 0.45, 0.2, 0.3, 9143933);
      }
      return (
        s.chance(0.3) && e.solid.box(s.range(-t / 5, t / 5), g(0) + 0.1, 0, t * 0.45, 0.05, n * 0.5, s.pick([1994713, 2792847, 15087942])),
        c + f
      );
    }
    case "sari": {
      const i = s.chance(0.55) ? 2 : 1,
        l = s.pick(ef),
        u = 3;
      Le(
        e.facade,
        t,
        n,
        0,
        i,
        u,
        2.6,
        (f, d, m) => (d === 0 ? (f === 0 ? (m === 0 ? G.SARI : G.DOOR) : rn(e, G.JALOUSIE, 0.5)) : s.chance(0.3) ? G.JALOUSIE : G.PLAIN),
        l,
      );
      const c = i * u;
      return (
        xo(e, "shop" + s.pick([0, 0, 1, 3, 5, 7, 11, 12, 15, 17, 18, 19, 22]), t, n / 2 + 0.12, u - 0.45, 0.9),
        xy(e, -t / 2 + 0.1, t / 2 - 0.1, u - 0.45, n / 2, 0.9),
        e.solid.box(-t / 5, 0.48, n / 2 + 0.35, 1.5, 0.08, 0.35, 9133620, N),
        e.solid.box(-t / 5 - 0.65, 0.22, n / 2 + 0.35, 0.08, 0.44, 0.3, 7029795),
        e.solid.box(-t / 5 + 0.65, 0.22, n / 2 + 0.35, 0.08, 0.44, 0.3, 7029795),
        e.roof.gableRoof(0, c, 0, t, n, 1, 0.3, s.pick(tf), we(l, 0.9)),
        c + 0.8
      );
    }
    case "townhouse": {
      const i = s.pick([15986403, 15258557, 13621468, 16179891, 14674136]),
        l = 2.9,
        u = s.int(2, 3);
      Le(
        e.facade,
        t,
        n,
        0,
        u,
        l,
        2.5,
        (f, d, m) => (d === 0 ? (f === 0 ? (m === 0 ? G.DOOR : G.GARAGE) : rn(e, G.WIN_SLIDE, 0.4)) : d === 2 ? rn(e, G.WIN_AC) : G.PLAIN),
        i,
      );
      const c = u * l;
      return (
        e.roof.gableRoof(0, c, 0, t, n, 1.3, 0.12, s.pick([10107695, 7031354, 4808814]), we(i, 0.9)),
        e.solid.box(-t / 2 + 0.06, c / 2, n / 2 + 0.15, 0.14, c, 0.3, we(i, 0.7)),
        c + 1
      );
    }
    case "condo": {
      const i = s.int(14, 24),
        l = s.pick([15920870, 14206893, 13095900, 15786184, 14935784]);
      (Le(e.facade, t, n, 0, 2, 3.6, 3.6, (g, x) => (g === 0 ? (x === 0 ? G.LOBBY : G.SHOP_GLASS) : G.BAND), l), hr(e, t, n, 7.2, l, 0.6));
      const u = t * 0.84,
        c = n * 0.78,
        f = 2.9;
      Le(
        e.facade,
        u,
        c,
        7.2,
        i,
        f,
        3.2,
        (g, x, y) => (x % 2 === 0 ? rn(e, G.BALCONY, 0.35) : y % 2 ? rn(e, G.WIN_SLIDE, 0.35) : G.PLAIN),
        l,
      );
      const d = 7.2 + i * f,
        m = s.pick([2781071, 10249796, 3494e3, 7166330]);
      for (const g of [-u / 2, 0, u / 2]) e.solid.box(g, 7.2 + (i * f) / 2, c / 2 + 0.2, 0.35, i * f, 0.45, m);
      for (let g = 0; g < i; g += 3) e.solid.box(0, 7.2 + g * f, 0, u + 0.3, 0.18, c + 0.3, we(l, 0.8), ke | Ma);
      return (
        hr(e, u, c, d, l, 1),
        e.solid.box(0, d + 1.4, -c / 6, u * 0.5, 2.8, c * 0.45, we(l, 0.85)),
        e.solid.box(0, d + 4.3, -c / 6, 0.18, 3, 0.18, 13631488),
        nf(e, u / 3, c / 5, d),
        s.chance(0.5) && xo(e, "bill3", u, c / 2 + 0.5, d - 3.2, 3),
        d
      );
    }
    case "office": {
      const i = s.int(9, 20),
        l = s.chance(0.55) ? G.CURTAIN_BLUE : G.CURTAIN_GREEN,
        u = s.pick([14210251, 12567753, 13482396, 15658734]);
      (Le(e.facade, t, n, 0, 2, 3.8, 3.5, (g) => (g === 0 ? G.LOBBY : l), 16777215), e.solid.box(0, 7.6, 0, t + 0.6, 0.5, n + 0.6, u, N));
      const c = t * 0.86,
        f = n * 0.86,
        d = 3.4;
      Le(e.facade, c, f, 7.8, i, d, 4, () => rn(e, l, 0.3), s.pick([16777215, 14674687, 16772829]));
      const m = 7.8 + i * d;
      for (const g of [-c / 2, c / 2]) for (const x of [-f / 2, f / 2]) e.solid.box(g, 7.8 + (i * d) / 2, x, 0.6, i * d + 1.2, 0.6, u);
      return (
        hr(e, c, f, m, u, 1.2),
        s.chance(0.5)
          ? (e.solid.cylinder(0, m, 0, 3.4, 3.4, 0.25, 14, 5593438),
            e.solid.box(-0.9, m + 0.27, 0, 0.4, 0.03, 2.6, 16764928),
            e.solid.box(0.9, m + 0.27, 0, 0.4, 0.03, 2.6, 16764928),
            e.solid.box(0, m + 0.27, 0, 1.6, 0.03, 0.4, 16764928))
          : (e.solid.box(0, m + 1.2, 0, c * 0.6, 2.4, f * 0.5, u),
            e.solid.box(1, m + 6, 0, 0.22, 7.5, 0.22, 13378082),
            e.solid.box(1, m + 8.5, 0, 1.2, 0.1, 0.1, 15658734)),
        m
      );
    }
    case "fastfood": {
      const i = s.pick([12653087, 15228164, 2855752]);
      return (
        Le(e.facade, t, n, 0, 1, 4.6 - 0.4, 3.2, (l, u) => (u === 2 ? G.PLAIN : G.FASTFOOD), 16777215),
        e.solid.box(0, 4.6, 0, t + 0.8, 0.9, n + 0.8, i, N),
        e.solid.box(0, 4.6 - 0.5, 0, t + 0.85, 0.14, n + 0.85, 16761600, ke),
        xo(e, "bill4", t * 0.7, n / 2 + 0.45, 4.6 + 0.5, 2.4),
        e.solid.box(-t * 0.2, 4.6 + 0.8, n / 2 + 0.3, 0.2, 0.8, 0.2, 4473924),
        e.solid.box(t * 0.2, 4.6 + 0.8, n / 2 + 0.3, 0.2, 0.8, 0.2, 4473924),
        af(e, t, n - 2, 4.6 + 0.45),
        4.6 + 2
      );
    }
    case "warehouse": {
      const i = s.range(4.5, 6),
        l = s.pick([12109004, 9085104, 13219740, 10466714, 14277081]);
      return (
        Le(e.facade, t, n, 0, 1, i, 3.2, (u, c, f, d) => (c === 0 && f === Math.floor(d / 2) ? G.GARAGE : G.YERO), l),
        e.roof.gableRoof(0, i, 0, t, n, 1.8, 0.3, s.pick(tf), l),
        s.chance(0.4) &&
          e.shop.quad(
            [-3, i - 1.8, n / 2 + 0.05],
            [3, i - 1.8, n / 2 + 0.05],
            [3, i - 0.3, n / 2 + 0.05],
            [-3, i - 0.3, n / 2 + 0.05],
            16777215,
            e.atlas.uv("shop" + s.pick([8, 14, 20])),
          ),
        i + 1.2
      );
    }
  }
}
function In(a, e, t, n) {
  const r = a.chunks.at(e, t);
  return {
    facade: r.facade.frame(e, 0, t, n),
    solid: r.solid.frame(e, 0, t, n),
    roof: r.roof.frame(e, 0, t, n),
    shop: r.shop.frame(e, 0, t, n),
    atlas: a.shopAtlas,
    rng: a.rng,
  };
}
function tg(a, e, t, n, r, s, i, l, u, c = 0) {
  const f = { x: t, z: n, hw: s / 2, hd: i / 2, yaw: r };
  if (!a.raster.isFree(f, c)) return !1;
  ((Dv = t), (Uv = n));
  const context = In(a, t, n, r), previous = kmFarCurrent, start = context.facade.icount;
  if (a.kmFar) kmFarCurrent = { facade: context.facade, tile: a.kmFar.tile(t, n) };
  const d = Fk(e, context, s, i, l);
  if (a.kmFar && context.facade.icount > start) (context.facade.kmFarSkip ??= []).push([start, context.facade.icount]);
  kmFarCurrent = previous;
  (a.raster.stampOBB(f, nr, 0.1), kmSolid(a, context.kmPark, t, n, s, i, r, d));
  const m = It(t, n, r, 0, i / 2 - (context.kmPark || 0));
  return (
    a.fronts.push({ x: m.x, z: m.z, nx: Math.sin(r), nz: Math.cos(r), w: s, h: d }),
    a.blocks.push({ obb: f, color: e === "office" || e === "condo" || e === "tower" ? "#6f86ad" : Yk[u] }),
    !0
  );
}
function Kk(a, e, t) {
  const n = a.rng,
    r = t.poly.length,
    s = t.type === "rotonda" ? [1] : [-1, 1];
  for (const i of s) {
    let l = t.trimA + 0.3;
    const u = r - t.trimB - 0.3;
    let c = null;
    for (; l < u - 3;) {
      const f = t.poly.point(Math.min(u, l + 4), i * (t.spec.half + t.spec.sidewalk + 4)),
        d = wu(f.x, f.z, e);
      let m = n.weighted($k[d]);
      (m === "fastfood" && c === "fastfood" && (m = "shophouse"),
        t.type === "avenue" && (d === "commercial" || d === "katipunan" || d === "timog") && n.chance(0.14) && (m = "office"));
      const g = [],
        x = Fl[m],
        y = n.range(x.w[0], x.w[1]),
        v = n.range(x.d[0], x.d[1]);
      g.push([m, y, v], [m, Math.max(x.w[0], y * 0.75), Math.max(x.d[0], v * 0.75)]);
      const _ = d === "riverside" ? "barong" : d === "chinatown" ? "chinese" : d === "bgc" ? "cafe" : n.chance(0.5) ? "sari" : "shophouse",
        S = d === "riverside" || d === "barangay" ? "barong" : "sari";
      (d === "bgc" && g.push(["midrise", 11, 11]),
        g.push([_, Fl[_].w[0], Fl[_].d[0]], [_ === "chinese" ? "sari" : _, 4.2, 5], [S, 3.4, 3.4]));
      let R = !1;
      for (const [T, P, L] of g) {
        if (l + P > u + 0.5) continue;
        const I = Fl[T].setback + 0.25,
          U = t.poly.at(l + P / 2),
          E = fa({ x: U.tx, z: U.tz }),
          A = t.spec.half + t.spec.sidewalk + I + L / 2,
          D = U.x + E.x * i * A,
          k = U.z + E.z * i * A,
          z = Math.atan2(-E.x * i, -E.z * i);
        if (tg(a, T, D, k, z, P, L, I, d)) {
          ((l += P + Fl[T].gap), (c = T), (R = !0));
          break;
        }
      }
      R || (l += 1.2);
    }
  }
}
function Zk(a, e) {
  const t = a.rng;
  for (const n of a.graph.nodes.values()) {
    Ta(a, "n" + n.id);
    for (const r of n.corners) {
      const s = r.outer[5],
        i = po(Us(s, n)),
        l = wu(s.x, s.z, e),
        u =
          l === "riverside"
            ? "barong"
            : l === "chinatown"
              ? "chinese"
              : l === "heritage" || l === "intramuros"
                ? "bahay"
                : l === "cbd"
                  ? t.pick(["fastfood", "shophouse", "artdeco"])
                  : l === "bgc"
                    ? "cafe"
                    : "shophouse";
      for (const [c, f, d] of [
        [9, 9, 0.5],
        [7, 7, 0.6],
        [6, 6, 1.5],
        [4.5, 5, 0.8],
        [4, 4, 2],
      ]) {
        const m = c < 5 ? "sari" : u,
          g = s.x + i.x * (f / 2 + d),
          x = s.z + i.z * (f / 2 + d);
        if (tg(a, m, g, x, Math.atan2(-i.x, -i.z), c, f, 0.5, l)) break;
      }
    }
  }
}
function wR(a) {
  const e = a.rng,
    { z0: t, z1: n, width: r } = os;
  for (let s = t; s < n; s += 4) {
    const i = Math.min(n, s + 4),
      l = Ut(s),
      u = Ut(i),
      c = a.chunks.at(l - 4, s).solid.reset();
    (c.quad([l - r, 0.018, s], [u - r, 0.018, i], [u, 0.018, i], [l, 0.018, s], (s / 4) % 2 ? 15392710 : 15063228),
      c.quad([l - r - 4, -0.7, s], [u - r - 4, -0.7, i], [u - r, 0.018, i], [l - r, 0.018, s], 13482900),
      c.quad([l - r - 14, -2.4, s], [u - r - 14, -2.4, i], [u - r - 4, -0.7, i], [l - r - 4, -0.7, s], 11048559));
  }
  for (const s of [t, n])
    for (let i = 0; i < 26; i++)
      a.chunks
        .at(Ut(s), s)
        .solid.reset()
        .blob(
          Ut(s) - i * 1.5,
          -0.6 + e.range(-0.3, 0.5),
          s + (s === t ? -1 : 1) * e.range(0.2, 1.6),
          e.range(1, 1.7),
          e.range(0.8, 1.3),
          e.pick([7170659, 8091501]),
          5,
        );
  for (let s = t + 9; s < n - 8; s += 11) {
    const i = Ut(s),
      l = i - e.range(8, 19),
      u = a.chunks.at(l, s).solid.frame(l, 0, s, 0),
      c = e.pick([15087942, 1920728, 16760331, 2792847]);
    if (e.chance(0.3)) {
      for (const f of [-1.4, 1.4]) for (const d of [-1.4, 1.4]) u.box(f, 1.1, d, 0.12, 2.2, 0.12, 8018486);
      (a.chunks.at(l, s).roof.frame(l, 0, s, 0).hipRoof(0, 2.1, 0, 3.4, 3.2, 1.5, 0.4, 11569742),
        u.box(0, 0.5, 0, 1.8, 0.08, 1, 9133620, N));
    } else {
      u.box(0, 1.1, 0, 0.06, 2.2, 0.06, 15856106);
      for (let f = 0; f < 8; f++) {
        const d = (f / 8) * Math.PI * 2,
          m = ((f + 1) / 8) * Math.PI * 2,
          g = [Math.cos(d) * 1.5, 1.9, Math.sin(d) * 1.5],
          x = [Math.cos(m) * 1.5, 1.9, Math.sin(m) * 1.5],
          y = f % 2 ? c : 16316664;
        u.tri([0, 2.45, 0], x, g, y);
      }
      (u.box(1.2, 0.04, 0, 0.9, 0.03, 1.9, we(c, 0.9), N), u.box(-1.3, 0.04, 0.3, 0.9, 0.03, 1.9, 16765286, N));
    }
    for (let f = 0; f < 3; f++) a.npcs.push({ x: i - e.range(3, 23), z: s + e.range(-5, 5), y: 0.02, yaw: e.range(0, 6.28) });
    e.chance(0.3) && og(a, i - 24.5, s + 5, e.range(-0.3, 0.3), 0.1);
  }
  a.landmarks.push({ x: Ut(220) - 12, z: 220, name: "Dalampasigan Beach", icon: "🏖" });
}
function TR(a) {
  const e = a.chunks.at(-603, -124).solid.frame(-603, 0, -124, 0);
  e.cylinder(0, 0, 0, 4.4, 4.2, 0.8, 14, 13616820);
  for (let t = 0; t < 6; t++) e.cylinder(0, 0.8 + t * 2.7, 0, 2.5 - t * 0.17, 2.33 - t * 0.17, 2.7, 14, t % 2 ? 12653087 : 16184556, !1);
  (e.cylinder(0, 17, 0, 2.3, 2.3, 0.35, 14, 3359061),
    e.cylinder(0, 17.35, 0, 1.05, 1.05, 1.9, 10, 16773567),
    e.cylinder(0, 19.25, 0, 1.6, 0.1, 1.5, 10, 12653087),
    a.lamps.push({ x: -603, y: 18.3, z: -124 }),
    a.colliders.circle(-603, -124, 4.4, 20),
    Va(a, -603, -124, Math.PI / 2).quad(
      [-2.4, 3.4, 2.55],
      [2.4, 3.4, 2.55],
      [2.4, 4.1, 2.55],
      [-2.4, 4.1, 2.55],
      16777215,
      a.roadAtlas.uv("land21"),
    ),
    a.landmarks.push({ x: -603, z: -124, name: "Parola Lighthouse", icon: "🗼" }));
}
function UR(a) {
  ((pt.cat = 6), qa(a, { x: -115 + 2.6, z: -50, hw: 18 / 2 + 3, hd: 27 / 2 + 1, yaw: 0 }, nr));
  const e = In(a, -115, -50, 0),
    t = 12;
  (Le(
    e.facade,
    18,
    27,
    0,
    3,
    4,
    3.4,
    (f, d, m, g) =>
      d === 0 && f === 0 && Math.abs(m - (g - 1) / 2) <= 1
        ? m === Math.floor(g / 2)
          ? G.CHURCH_DOOR
          : G.STONE_DOOR
        : d !== 2 && f === 1
          ? G.CHURCH_WINDOW
          : G.CHURCH_WALL,
    16774886,
  ),
    e.roof.frame(-115, 0, -50, 0 + Math.PI / 2).gableRoof(0, t, 0, 26, 18, 4.5, 0.4, 9062962, 13482904));
  const n = 14272931;
  (e.solid.box(0, t + 1.2, 27 / 2 + 0.15, 18 + 0.6, 2.4, 0.6, n, N),
    e.solid.box(0, t + 3.3, 27 / 2 + 0.15, 18 * 0.62, 1.8, 0.6, n, N),
    e.solid.box(0, t + 4.9, 27 / 2 + 0.15, 18 * 0.3, 1.4, 0.6, n, N),
    e.solid.box(0, t + 6.7, 27 / 2 + 0.15, 0.3, 2.2, 0.3, 5917232),
    e.solid.box(0, t + 7.1, 27 / 2 + 0.15, 1.3, 0.3, 0.3, 5917232, N),
    e.solid.cylinder(0, t + 2.9, 27 / 2 + 0.2, 0.1, 0.1, 1.2, 6, 5592405),
    e.solid.blob(0, t + 3.4, 27 / 2 + 0.55, 0.9, 0.9, 3943198, 8));
  for (const f of [-18 / 2 + 0.3, -18 / 4 - 0.4, 18 / 4 + 0.4, 18 / 2 - 0.3])
    (e.solid.cylinder(f, 0, 27 / 2 + 0.3, 0.4, 0.33, t, 8, n), e.solid.box(f, t - 0.2, 27 / 2 + 0.3, 1, 0.4, 0.9, n, N));
  for (const f of [4, 8]) e.solid.box(0, f, 27 / 2 + 0.2, 18 + 0.4, 0.3, 0.5, we(n, 0.85), N);
  (e.solid.box(0, 0.1, 27 / 2 + 0.9, 10, 0.2, 1.4, 12103062, N), Xa(a, -115, -50, 0, 9.2, 27 / 2 + 0.66, 7.5, 10));
  const r = 18 / 2 + 2.6,
    s = 27 / 2 - 2.5,
    i = In(a, -115, -50, 0),
    l = 5;
  (i.facade.frame(-115 + r, 0, -50 + s, 0),
    Le(i.facade, l, l, 0, 4, 3.5, 2.5, (f) => (f === 2 ? G.CHURCH_WINDOW : G.CHURCH_WALL), 16773852));
  const u = e.solid;
  let c = 14;
  for (const [f, d] of [
    [4.6, 3.6],
    [3.6, 3.2],
  ]) {
    u.box(r, c + 0.15, s, f + 0.8, 0.3, f + 0.8, n, N);
    for (const m of [-1, 1]) for (const g of [-1, 1]) u.box(r + (m * f) / 2.4, c + d / 2, s + (g * f) / 2.4, f * 0.22, d, f * 0.22, n);
    (u.cylinder(r, c + d * 0.35, s, 0.55, 0.35, 0.9, 8, 7035438), (c += d));
  }
  (u.box(r, c + 0.15, s, 4, 0.3, 4, n, N),
    u.cylinder(r, c + 0.3, s, 1.9, 0.9, 1.5, 8, 8014389),
    u.cylinder(r, c + 1.8, s, 0.9, 0.05, 1.3, 8, 8014389),
    u.box(r, c + 3.8, s, 0.14, 1.5, 0.14, 3813152),
    u.box(r, c + 4.1, s, 0.8, 0.14, 0.14, 3813152, N),
    Da(a, -115, -50, 0, 0, 0, 18 / 2, 27 / 2, t + 4, "#c9b58a"),
    Da(a, -115, -50, 0, r, s, 2.6, 2.6, 24, "#c9b58a"),
    a.landmarks.push({ x: -115, z: -50, name: "Sto. Niño Church", icon: "✝" }));
}
function FR(a) {
  const e = { x: -34, z: -28, hw: 14.5, hd: 10.5, yaw: 0 };
  (qa(a, e, Ln), wa(a, e, 9407104));
  const t = a.chunks.at(-34, -28).solid.frame(-34, 0, -28, 0);
  for (let s = 0; s <= 4; s++)
    for (let i = 0; i <= 2; i++) {
      const l = -14 + (28 * s) / 4,
        u = -20 / 2 + (20 * i) / 2;
      (t.box(l, 2.4, u, 0.3, 4.8, 0.3, 3107663), a.colliders.circle(-34 + l, -28 + u, 0.22, 5));
    }
  const n = a.chunks.at(-34, -28).roof.frame(-34, 0, -28, 0);
  (n.gableRoof(0, 4.8, 0, 28, 20, 3, 0.7, 8363658, 3107663),
    n.gableRoof(0, 7.4, 0, 28 * 0.6, 20 * 0.28, 1.2, 0.3, 10107695, 3107663),
    Xa(a, -34, -28, 0, 4.6, 20 / 2 + 0.75, 10, 2),
    Xa(a, -34, -28, Math.PI, 4.6, 20 / 2 + 0.75, 10, 2));
  const r = [
    [16743168, 16764928, 9095462],
    [14034984, 10166822, 5420936],
    [9485933, 4434571, 16369487],
    [13161955, 9349315, 15902298],
  ];
  for (let s = -1; s <= 1; s++)
    for (let i = -3; i <= 3; i++) {
      if (i === 0) continue;
      const l = -34 + i * 3.6,
        u = -28 + s * 6;
      (_o(a, l, u, s === 1 ? 0 : Math.PI, r[(i + s + 8) % 4]),
        a.npcs.push({ x: l, z: u + (s === 1 ? -1.1 : 1.1), y: 0.03, yaw: s === 1 ? 0 : Math.PI }),
        a.rng.chance(0.6) &&
          a.npcs.push({ x: l + a.rng.range(-0.6, 0.6), z: u + (s === 1 ? 1.4 : -1.4), y: 0.03, yaw: s === 1 ? Math.PI : 0 }));
    }
  (a.blocks.push({ obb: e, color: "#5f8b6e" }), a.landmarks.push({ x: -34, z: -28, name: "Palengke (Public Market)", icon: "🥭" }));
}
function GR(a) {
  pt.cat = 7;
  const e = Math.PI,
    t = 42,
    n = 26;
  qa(a, { x: 193, z: 208, hw: t / 2 + 1, hd: n / 2 + 2, yaw: e }, nr);
  const r = In(a, 193, 208, e);
  (Le(r.facade, t, n, 0, 1, 5, 3.5, (s, i, l, u) => (i === 0 && Math.abs(l - u / 2) < 3 ? G.LOBBY : G.SHOP_GLASS), 16777215),
    Le(
      r.facade,
      t,
      n,
      5,
      3,
      4,
      3.5,
      (s, i, l) => (i === 0 ? (s < 2 && l % 3 === 1 ? G.BAND_LIT : G.MALL) : l % 2 ? G.BAND_LIT : G.MALL),
      15659254,
    ),
    r.solid.box(0, 17, 0, t + 0.4, 0.4, n + 0.4, 1789439, N),
    r.solid.box(0, 5, n / 2 + 1.2, t * 0.42, 0.35, 2.6, 1789439, N));
  for (const s of [-7, -2.4, 2.4, 7]) r.solid.cylinder(s, 0, n / 2 + 2, 0.2, 0.2, 5, 8, 14278112, !1);
  (Xa(a, 193, 208, e, 13.2, n / 2 + 0.12, 22, 0),
    r.shop.quad(
      [-19, 8, n / 2 + 0.1],
      [-9, 8, n / 2 + 0.1],
      [-9, 12.8, n / 2 + 0.1],
      [-19, 12.8, n / 2 + 0.1],
      16777215,
      a.shopAtlas.uv("bill1"),
    ),
    r.shop.quad(
      [9, 8, n / 2 + 0.1],
      [19, 8, n / 2 + 0.1],
      [19, 12.8, n / 2 + 0.1],
      [9, 12.8, n / 2 + 0.1],
      16777215,
      a.shopAtlas.uv("bill0"),
    ));
  for (let s = 0; s < 6; s++) r.solid.box(a.rng.range(-18, 18), 17.8, a.rng.range(-10, 10), 2, 1.3, 1.5, 13094097);
  Da(a, 193, 208, e, 0, 0, t / 2, n / 2, 17, "#3b5ba9");
  for (let s = 0; s < 8; s++)
    a.npcs.push({ x: 193 + a.rng.range(-8, 8), z: 208 - n / 2 - a.rng.range(0.5, 1.8), y: 0.03, yaw: a.rng.range(0, 6.28) });
  a.landmarks.push({ x: 193, z: 208, name: "Mega Mabuhay Mall", icon: "🛍" });
}
function HR(a) {
  pt.cat = 8;
  kmSchool(new Cf(a, -85, 148, Math.PI), 41, 25, { floors: 2, wings: [-1], court: 1, sign: "bayani" });
  a.landmarks.push({ x: -85, z: 148, name: "Bayani Elementary School", icon: "🏫" });
}
function Vl(a, e, t, n, r) {
  const s = { x: e, z: t, hw: 8.6, hd: 6.6, yaw: n };
  (qa(a, s, Ln), wa(a, s, 7304055, 0.025));
  const i = a.chunks.at(e, t).solid.frame(e, 0, t, n);
  wa(a, { x: e, z: t, hw: 7.8, hd: 5.6, yaw: n }, 3043230, 0.035);
  const l = (u, c, f, d) => {
    const m = a.chunks.at(e, t).solid.frame(e, 0, t, n),
      g = 0.08;
    m.quad([u - g, 0.045, d + g], [f + g, 0.045, d + g], [f + g, 0.045, c - g], [u - g, 0.045, c - g], 16053492);
  };
  (l(-7.6, -5.4, 7.6, -5.4), l(-7.6, 5.4, 7.6, 5.4), l(-7.6, -5.4, -7.6, 5.4), l(7.6, -5.4, 7.6, 5.4), l(0, -5.4, 0, 5.4));
  for (const u of [-1, 1]) {
    (l(u * 7.6 - (u > 0 ? 3.8 : 0), -2, u * 7.6 + (u > 0 ? 0 : 3.8), -2),
      l(u * 7.6 - (u > 0 ? 3.8 : 0), 2, u * 7.6 + (u > 0 ? 0 : 3.8), 2),
      l(u * 3.8, -2, u * 3.8, 2),
      i.frame(e, 0, t, n),
      i.box(u * 8.1, 1.6, 0, 0.18, 3.2, 0.18, 4473924),
      i.box(u * 7.6, 3.4, 0, 0.1, 1.1, 1.8, 16053492, N),
      i.box(u * 7.2, 3.05, 0, 0.6, 0.06, 0.6, 16733184, N));
    const c = It(e, t, n, u * 8.1, 0);
    a.colliders.circle(c.x, c.z, 0.2, 4);
  }
  if ((i.frame(e, 0, t, n), r)) {
    for (const f of [-8.4, 0, 8.4])
      for (const d of [-6.3, 6.3]) {
        i.box(f, 3.2, d, 0.25, 6.4, 0.25, 1920728);
        const m = It(e, t, n, f, d);
        a.colliders.circle(m.x, m.z, 0.2, 6);
      }
    const u = a.chunks.at(e, t).roof.frame(e, 0, t, n),
      c = 8;
    for (let f = 0; f < c; f++) {
      const d = -6.9 + (13.8 * f) / c,
        m = -6.9 + (13.8 * (f + 1)) / c,
        g = 6.4 + Math.sin((Math.PI * f) / c) * 2.3,
        x = 6.4 + Math.sin((Math.PI * (f + 1)) / c) * 2.3;
      u.quad([-9, x, m], [9, x, m], [9, g, d], [-9, g, d], f % 3 === 1 ? 7317724 : 13225940, [0, 0, 15, 2]);
    }
    (i.frame(e, 0, t, n), i.box(0, 6.4, 6.3, 17, 0.5, 0.12, 1920728, N), i.box(0, 6.4, -6.3, 17, 0.5, 0.12, 1920728, N));
  }
  for (let u = 0; u < 8; u++) {
    const c = It(e, t, n, a.rng.range(-6, 6), a.rng.range(-4, 4));
    a.npcs.push({ x: c.x, z: c.z, y: 0.045, yaw: a.rng.range(0, 6.28) });
  }
  a.landmarks.push({ x: e, z: t, name: "Basketball Court", icon: "🏀" });
}
function Ny(a, e, t, n) {
  ((pt.cat = 6), qa(a, { x: e, z: t, hw: 4.4, hd: 4.9, yaw: n }, nr));
  const r = In(a, e, t, n);
  (Le(r.facade, 8, 8.6, 0, 2, 3, 2.6, (s, i, l) => (i === 0 && s === 0 && l === 1 ? G.DOOR : G.WIN_GRILL), 12574920),
    r.solid.box(0, 6.2, 0, 8.4, 0.35, 9, 3107642, N),
    Xa(a, e, t, n, 2.75, 4.4, 6.4, 3),
    r.solid.box(0, 7.1, 3.9, 1.6, 0.9, 0.4, 16053492, N),
    Da(a, e, t, n, 0, 0, 4, 4.3, 7, "#7fb08c"));
}
function VR(a) {
  ((pt.cat = 6),
    qa(a, { x: 190, z: -8 + 1.5, hw: 36 / 2 + 2, hd: 15 / 2 + 4, yaw: 0 }, Ln),
    wa(a, { x: 190, z: -8 + 1.5, hw: 36 / 2 + 2, hd: 15 / 2 + 4, yaw: 0 }, 13090734));
  const e = In(a, 190, -8, 0),
    t = 15853256;
  (Le(e.facade, 36, 15, 0.8, 3, 3.4, 3, (r, s, i, l) => (s === 0 && r === 0 && i === Math.floor(l / 2) ? G.STONE_DOOR : G.ARTDECO), t),
    e.solid.box(0, 0.4, 0, 37, 0.8, 16, 12103062, N),
    e.solid.box(0, 0.4, 15 / 2 + 1.6, 12, 0.5, 2, 12103062, N));
  for (let r = -36 / 2 + 1.5; r <= 36 / 2 - 1.5; r += 3) e.solid.cylinder(r, 0.8, 15 / 2 + 1, 0.38, 0.32, 9, 8, 16248792);
  (e.solid.box(0, 10.2, 15 / 2 + 0.6, 36, 1, 1.6, t, N),
    e.solid.box(0, 11.3, 0, 36 + 0.6, 0.8, 15 + 0.6, 14273706, N),
    e.solid.tri([-9, 11.7, 15 / 2 + 1], [9, 11.7, 15 / 2 + 1], [0, 14.6, 15 / 2 + 1], t),
    Le(e.facade, 7, 7, 11.7, 3, 3.5, 2.4, () => G.ARTDECO, t),
    e.solid.box(0, 22.4, 0, 7.8, 0.5, 7.8, 14273706, N),
    e.solid.box(0, 24, 0, 5.6, 2.8, 5.6, t));
  for (const [r, s, i] of [
    [0, 2.85, !0],
    [0, -2.85, !0],
    [2.85, 0, !1],
    [-2.85, 0, !1],
  ])
    i
      ? (e.solid.box(r, 24, s, 2.1, 2.1, 0.06, 16777215, N),
        e.solid.box(r, 24.4, s * 1.02, 0.12, 0.85, 0.06, 1118481, N),
        e.solid.box(r + 0.3, 24, s * 1.02, 0.65, 0.12, 0.06, 1118481, N))
      : (e.solid.box(r, 24, s, 0.06, 2.1, 2.1, 16777215, N),
        e.solid.box(r * 1.02, 24.4, s, 0.06, 0.85, 0.12, 1118481, N),
        e.solid.box(r * 1.02, 24, s + 0.3, 0.06, 0.12, 0.65, 1118481, N));
  (e.solid.cylinder(0, 25.4, 0, 3.4, 0.3, 3, 4, 6983546),
    e.solid.cylinder(0, 28.4, 0, 0.1, 0.06, 4, 6, 14278112),
    Xa(a, 190, -8, 0, 9.75, 15 / 2 + 1.42, 10, 4));
  const n = Va(a, 190, -8, 0);
  ((n.tag = Mu),
    n.quad([0.1, 30.6, 0], [2.6, 30.6, 0], [2.6, 32.2, 0], [0.1, 32.2, 0], 16777215, a.roadAtlas.uv("flag")),
    (n.tag = 255),
    Da(a, 190, -8, 0, 0, 0, 36 / 2 + 0.5, 15 / 2 + 0.5, 22, "#d8cba6"));
  for (const r of [-14, -7, 7, 14]) ja(a, 190 + r, -8 + 15 / 2 + 4.2);
  for (let r = 0; r < 10; r++)
    a.npcs.push({ x: 190 + a.rng.range(-16, 16), z: -8 + 15 / 2 + a.rng.range(2.4, 4), y: 0.03, yaw: a.rng.range(0, 6.28) });
  (a.landmarks.push({ x: 190, z: -8, name: "Munisipyo (City Hall)", icon: "🏛" }),
    a.services.push({ kind: "police", name: "the Munisipyo", x: 190, z: 14, yaw: 0 }));
}
function XR(a) {
  ((pt.cat = 9), qa(a, { x: -168, z: 116, hw: 20 / 2 + 1, hd: 12 / 2 + 1.5, yaw: 0 }, nr));
  const e = In(a, -168, 116, 0);
  (Le(
    e.facade,
    20,
    12,
    0,
    5,
    3.2,
    2.8,
    (t, n) => (t === 0 ? (n === 0 ? G.LOBBY : G.WIN_SLIDE) : (t + n) % 3 ? G.WIN_SLIDE : G.WIN_SLIDE_LIT),
    16185594,
  ),
    e.solid.box(0, 16.2, 0, 20 + 0.4, 0.4, 12 + 0.4, 2792847, N),
    e.solid.box(0, 18, 12 / 2 - 0.4, 3.2, 3.2, 0.3, 16777215, N),
    e.solid.box(0, 18, 12 / 2 - 0.2, 0.7, 2.4, 0.1, 13631488, N),
    e.solid.box(0, 18, 12 / 2 - 0.2, 2.4, 0.7, 0.1, 13631488, N),
    e.solid.box(0, 3.3, 12 / 2 + 0.8, 8, 0.25, 1.8, 13631488, N),
    Xa(a, -168, 116, 0, 3.45, 12 / 2 + 1.72, 7, 7),
    Da(a, -168, 116, 0, 0, 0, 20 / 2, 12 / 2, 16, "#dfe6ea"),
    a.landmarks.push({ x: -168, z: 116, name: "Ospital Mabuhay", icon: "✚" }),
    a.services.push({ kind: "hospital", name: "Ospital Mabuhay", x: -168, z: 116 + 10.5, yaw: 0 }));
}
function YR(a) {
  const e = a.graph.edges.find((u) => u.a.id === "n_k" && u.b.id === "j10");
  if (!e) return;
  const t = e.poly.length * 0.62,
    n = e.poly.at(t),
    r = Math.atan2(n.tx, n.tz),
    s = e.spec.half + 1.2,
    i = a.chunks.at(n.x, n.z).solid.frame(n.x, 0, n.z, r);
  for (const u of [-s, s]) {
    (i.cylinder(u, 0, 0, 0.42, 0.38, 6.4, 10, 11735835), i.box(u, 0.35, 0, 1.2, 0.7, 1.2, 10133670, N));
    const c = It(n.x, n.z, r, u, 0);
    a.colliders.circle(c.x, c.z, 0.55, 7);
  }
  (i.box(0, 6.2, 0, s * 2 + 1.4, 0.5, 0.7, 11735835, N),
    i.box(0, 7.5, 0, s * 2, 0.4, 0.6, 13934615, N),
    i.box(0, 6.85, 0, s * 1.3, 1, 0.4, 7998476, N));
  for (const u of [-s, s]) i.box(u, 6.9, 0, 0.4, 1.1, 0.4, 11735835);
  const l = a.chunks.at(n.x, n.z).roof.frame(n.x, 0, n.z, r);
  (l.hipRoof(0, 7.7, 0, s * 1.3, 0.8, 1.2, 0.7, 3111509),
    l.hipRoof(-s, 7.6, 0, 1.4, 0.8, 0.8, 0.5, 3111509),
    l.hipRoof(s, 7.6, 0, 1.4, 0.8, 0.8, 0.5, 3111509));
  for (const u of [r, r + Math.PI])
    Va(a, n.x, n.z, u).quad(
      [-2.6, 6.45, 0.24],
      [2.6, 6.45, 0.24],
      [2.6, 7.25, 0.24],
      [-2.6, 7.25, 0.24],
      16777215,
      a.roadAtlas.uv("land6"),
    );
  for (let u = -s + 1.2; u < s - 1; u += 1.6)
    (i.frame(n.x, 0, n.z, r), i.cylinder(u, 5.35, 0, 0.18, 0.3, 0.3, 8, 14222377), i.cylinder(u, 5.65, 0, 0.3, 0.16, 0.3, 8, 14222377));
  a.landmarks.push({ x: n.x, z: n.z, name: "Barrio Tsino Arch", icon: "⛩" });
}
function KR(a) {
  const e = { x: 190, z: -284, hw: 21, hd: 21, yaw: 0 };
  (qa(a, e, Ln), wa(a, e, 12235944));
  const t = a.chunks.at(190, -284).solid.frame(190, 0, -284, 0);
  (t.cylinder(0, 0, 0, 18.5, 19, 4.5, 24, 15262938),
    t.cylinder(0, 4.5, 0, 19.3, 19.3, 1.2, 24, 7153881),
    t.cylinder(0, 5.7, 0, 18.5, 16, 4.5, 24, 14210250));
  for (let r = 0; r < 16; r++) {
    const s = (r / 16) * Math.PI * 2;
    t.box(Math.cos(s) * 18.8, 5, Math.sin(s) * 18.8, 0.7, 10, 0.7, 13091510, N);
  }
  const n = a.chunks.at(190, -284).roof.frame(190, 0, -284, 0);
  (n.cylinder(0, 10.2, 0, 17, 10, 3.2, 24, 14673130),
    n.cylinder(0, 13.4, 0, 10, 0.5, 2.2, 24, 15907084),
    Xa(a, 190, -284, 0, 4.6, 19.45, 14, 12),
    a.colliders.circle(190, -284, 19, 15),
    a.blocks.push({ obb: { x: 190, z: -284, hw: 18, hd: 18, yaw: 0 }, color: "#7c5ba6" }));
  for (const [r, s] of [
    [-18, 17],
    [18, 17],
    [-18, -17],
    [18, -17],
  ])
    ja(a, 190 + r, -284 + s);
  (cs(a, 180, -284 + 19.5, 0), cs(a, 200, -284 + 19.5, 0));
  for (let r = 0; r < 12; r++)
    a.npcs.push({ x: 190 + a.rng.range(-15, 15), z: -284 + 19.5 + a.rng.range(-1, 1.2), y: 0.03, yaw: a.rng.range(0, 6.28) });
  a.landmarks.push({ x: 190, z: -284, name: "Maynila Coliseum", icon: "🏟" });
}
function ZR(a) {
  pt.cat = 8;
  const e = Math.PI,
    t = { x: -292, z: -294, hw: 21, hd: 17, yaw: e };
  (qa(a, t, Ln), wa(a, t, 12103583), wa(a, { x: -292, z: -293, hw: 9, hd: 7, yaw: e }, 5209910, 0.035));
  const n = 16050898,
    r = (l, u, c, f, d) => {
      const m = It(-292, -294, e, l, u),
        g = In(a, m.x, m.z, e + d);
      (Le(g.facade, c, f, 0, 3, 3.3, 3.2, (x, y) => (y === 0 ? G.ARTDECO : G.WIN_SLIDE), n),
        g.roof.hipRoof(0, 9.9, 0, c, f, 2.1, 0.5, 9119261),
        a.colliders.box(m.x, m.z, c / 2, f / 2, e + d, 12),
        a.blocks.push({ obb: { x: m.x, z: m.z, hw: c / 2, hd: f / 2, yaw: e + d }, color: "#b5695a" }));
    };
  (r(0, -10.5, 36, 8, 0), r(-15, 2.5, 15, 7.5, Math.PI / 2), r(15, 2.5, 15, 7.5, -Math.PI / 2));
  const s = a.chunks.at(-292, -294).solid.frame(-292, 0, -294, e);
  for (const l of [-4.5, -1.5, 1.5, 4.5]) s.cylinder(l, 0, -5.8, 0.35, 0.3, 9.5, 8, 16249572);
  (s.box(0, 9.8, -6.2, 11, 0.8, 1.8, 16249572, N), s.cylinder(0, 0, 2, 0.09, 0.06, 9, 6, 14278112));
  const i = Va(a, -292, -294, e);
  ((i.tag = Mu), i.quad([0.08, 7.4, 2], [2.5, 7.4, 2], [2.5, 8.9, 2], [0.08, 8.9, 2], 16777215, a.roadAtlas.uv("flag")), (i.tag = 255));
  for (const l of [-3.5, 3.5]) s.box(l, 2.1, 16.5, 0.7, 4.2, 0.7, 8330525, N);
  (s.box(0, 4.5, 16.5, 8.4, 1.1, 0.45, 8330525, N), Xa(a, -292, -294, e, 4.05, 16.75, 7.2, 13));
  for (const l of [-10, 10]) wn(a, -292 + l, -289, 0.9);
  for (let l = 0; l < 16; l++) {
    const u = It(-292, -294, e, a.rng.range(-10, 10), a.rng.range(-4, 12));
    a.npcs.push({ x: u.x, z: u.z, y: 0.035, yaw: a.rng.range(0, 6.28) });
  }
  a.landmarks.push({ x: -292, z: -294, name: "Unibersidad ng Maynila", icon: "🎓" });
}
function QR(a) {
  pt.cat = 2;
  const e = Math.PI / 2,
    t = { x: -404, z: 114, hw: 13, hd: 14, yaw: e };
  (qa(a, t, Ln), wa(a, t, 7435384));
  const n = In(a, -404, 114, e);
  (Le(n.facade, 22, 8, 0, 1, 5.5, 3.6, (s, i, l) => (i === 0 && l % 2 === 0 ? G.GARAGE : G.YERO), 13094097, -8),
    n.roof.gableRoof(0, 5.5, -8, 22, 8, 2, 0.3, 5399667, 3359061),
    Xa(a, -404, 114, e, 4.4, -3.85, 10, 15),
    Da(a, -404, 114, e, 0, -8, 11, 4, 7.5, "#475569"));
  const r = [12131356, 1920728, 292951, 14251782, 1013358];
  ([
    [-6, 3, 1],
    [-6, 3, 2],
    [0, 3, 1],
    [6, 3, 1],
    [6, 3, 2],
    [-6, 8, 1],
    [1, 8, 1],
  ].forEach(([s, i, l], u) => {
    for (let c = 0; c < l; c++) n.solid.box(s, 1.3 + c * 2.6, i, 2.5, 2.55, 6, r[(u + c) % r.length], N);
    Da(a, -404, 114, e, s, i, 1.3, 3.05, l * 2.6, "#64748b");
  }),
    a.parked.push({ ...It(-404, 114, e, 8, 9), yaw: e + Math.PI / 2, type: "truck" }),
    a.landmarks.push({ x: -404, z: 114, name: "Puwerto Maynila", icon: "📦" }));
}
function ez(a) {
  pt.cat = 9;
  const e = Math.PI,
    t = 22,
    n = 13;
  qa(a, { x: 414, z: 90, hw: t / 2 + 1, hd: n / 2 + 1.5, yaw: e }, nr);
  const r = In(a, 414, 90, e);
  (Le(
    r.facade,
    t,
    n,
    0,
    6,
    3.2,
    2.8,
    (s, i) => (s === 0 ? (i === 0 ? G.LOBBY : G.WIN_SLIDE) : (s + i) % 3 ? G.WIN_SLIDE : G.WIN_SLIDE_LIT),
    16185594,
  ),
    r.solid.box(0, 19.4, 0, t + 0.4, 0.4, n + 0.4, 1013358, N),
    r.solid.box(0, 21.2, n / 2 - 0.4, 3.2, 3.2, 0.3, 16777215, N),
    r.solid.box(0, 21.2, n / 2 - 0.2, 0.7, 2.4, 0.1, 13631488, N),
    r.solid.box(0, 21.2, n / 2 - 0.2, 2.4, 0.7, 0.1, 13631488, N),
    r.solid.box(0, 3.3, n / 2 + 0.8, 8, 0.25, 1.8, 1013358, N),
    Xa(a, 414, 90, e, 3.45, n / 2 + 1.72, 7.5, 16),
    Da(a, 414, 90, e, 0, 0, t / 2, n / 2, 19, "#dfe6ea"),
    a.landmarks.push({ x: 414, z: 90, name: "Ospital Silangan", icon: "✚" }),
    a.services.push({ kind: "hospital", name: "Ospital Silangan", x: 414, z: 78, yaw: Math.PI }));
}
function az(a) {
  (Le(
    a.at(0, -2).f,
    12,
    31,
    0,
    3,
    4.6,
    3.9,
    (t, n, r) =>
      n === 0
        ? t === 0
          ? r === 1
            ? G.CHURCH_DOOR
            : G.GOTHIC
          : t === 1
            ? G.CONCRETE
            : G.GOTHIC
        : t === 2 && n !== 2
          ? G.GOTHIC
          : G.CONCRETE,
    14870766,
  ),
    a.at(0, -2, Math.PI / 2).r.gableRoof(0, 13.8, 0, 31, 12, 7.4, 0.35, 4608607, 12765907));
  for (const t of Gt) {
    (Le(a.at(t * 8.7, -3.5).f, 5.4, 26, 0, 1, 5.4, 4.3, (r, s) => (s % 2 ? G.GOTHIC : G.CONCRETE), 14673388),
      a.r.quad([t * 6, 9.2, 9.7], [t * 11.8, 5.2, 9.7], [t * 11.8, 5.2, -16.7], [t * 6, 9.2, -16.7], 4608607, [0, 0, 22, 5]));
    for (const r of [9.5, -16.5]) a.g.tri([t * 6, 5.4, r], [t * 11.4, 5.4, r], [t * 6, 9.1, r], 13423321);
    for (const r of [-15.6, -10.2, -4.8, 0.6, 6])
      (a.g.box(t * 12, 3.3, r, 1, 6.6, 1, 13423321, N),
        a.g.cylinder(t * 12, 6.6, r, 0.55, 0.04, 2, 4, 13423321),
        a.g.beam([t * 11.8, 6.1, r], [t * 6.1, 12.3, r], 0.45, 13423321));
    const n = a.at(t * 8.6, 14.4);
    Le(n.f, 5.6, 5.6, 0, 5, 4.7, 2.8, (r) => (r === 0 ? G.CONCRETE : G.GOTHIC), 15133680);
    for (let r = 1; r <= 5; r++) n.g.box(0, r * 4.7, 0, 6.1, 0.34, 6.1, 13423321, N);
    for (const r of Gt) for (const s of Gt) n.g.cylinder(r * 2.6, 23.6, s * 2.6, 0.5, 0.04, 3, 4, 13423321);
    (n.g.cylinder(0, 23.7, 0, 2.7, 0.08, 12.5, 8, 4608607),
      ws(n.g, 0, 35.8, 0, 1.9, 14267466),
      a.block(t * 8.6, 14.4, 5.7, 5.7, 25, "#8f9aa7"));
  }
  const e = [2377656, 13114954, 14723346, 1013358];
  for (let t = 0; t < 16; t++) {
    const n = (t / 16) * Math.PI * 2,
      r = ((t + 1) / 16) * Math.PI * 2;
    (a
      .glow(185)
      .tri(
        [0, 16.4, 13.62],
        [Math.cos(n) * 2.1, 16.4 + Math.sin(n) * 2.1, 13.62],
        [Math.cos(r) * 2.1, 16.4 + Math.sin(r) * 2.1, 13.62],
        e[t % 4],
      ),
      a.g.beam(
        [Math.cos(n) * 2.25, 16.4 + Math.sin(n) * 2.25, 13.68],
        [Math.cos(r) * 2.25, 16.4 + Math.sin(r) * 2.25, 13.68],
        0.34,
        13423321,
      ),
      t % 2 && a.g.beam([0, 16.4, 13.68], [Math.cos(n) * 2.1, 16.4 + Math.sin(n) * 2.1, 13.68], 0.09, 13423321));
  }
  (ws(a.g, 0, 21, 13.5, 2, 14267466),
    a.name("cathedral", 6.6, 13.9, 7.6),
    a.steps(10.6, 13.6, 0.5, 4, 13225168),
    a.block(0, -2, 24.6, 31, 15, "#aab3bd"),
    a.people(12, -11, 11, 17.6, 18));
}
function rz(a) {
  (Le(
    a.at(-3.6, -2.5).f,
    15,
    30,
    0,
    2,
    5.4,
    5,
    (n, r, s) => (r === 0 && n === 0 && s === 1 ? G.CHURCH_DOOR : n === 1 && r !== 2 ? G.CHURCH_WINDOW : G.CHURCH_WALL),
    16772296,
  ),
    a.at(-3.6, -2.5, Math.PI / 2).r.gableRoof(0, 10.8, 0, 30, 15, 4.6, 0.5, 10111794, 14995108));
  for (const n of Gt) {
    const r = -3.6 + n * 7.5;
    for (let s = 0; s < 7; s++) {
      const i = Math.max(-16.6, Math.min(11.6, -17.5 + s * 5));
      for (const [l, u, c] of [
        [4.2, 0, 3.8],
        [3, 3.8, 2.6],
        [1.8, 6.4, 2.6],
      ])
        (a.g.box(r + (n * l) / 2, u + c / 2, i, l, c, 1.8, s % 2 ? 13281655 : we(13281655, 1.05), N),
          a.g.box(r + (n * l) / 2, u + c, i, l + 0.25, 0.22, 2.05, 14995108, N),
          a.g.cylinder(r + n * (l - 0.45), u + c + 0.1, i, 0.34, 0.03, 0.95, 6, 14995108));
    }
  }
  for (const [n, r, s] of [
    [16.6, 10.6, 1.8],
    [12, 12.4, 1.9],
    [7.4, 14.3, 1.8],
    [3.4, 16.1, 1.5],
  ]) {
    a.g.box(-3.6, r + s / 2, 12.7, n, s, 1.1, 14995108, N);
    for (const i of Gt) a.g.cylinder(-3.6 + i * (n / 2 - 0.5), r + s, 12.7, 0.42, 0.04, 1.3, 6, 13281655);
  }
  ws(a.g, -3.6, 17.6, 12.7, 2.2);
  for (const n of [-7.3, -2.8, 2.8, 7.3]) a.g.box(-3.6 + n, 5.3, 12.8, 1.1, 10.6, 0.9, 14995108, N);
  for (const n of [5.4, 10.6]) a.g.box(-3.6, n, 12.85, 16.8, 0.4, 1.1, we(14995108, 0.93), N);
  (a.name("baroque", 7.4, 13.45, 7.8, -3.6), a.steps(9, 13, 0.45, 3, 13482904));
  const e = a.at(11.4, 7.6);
  let t = 0;
  for (const [n, r] of [
    [7.6, 6.4],
    [6, 5.2],
    [4.5, 4.4],
  ]) {
    (Le(e.f, n, n, t, 1, r, n, () => G.CHURCH_WINDOW, 16770747), (t += r), e.g.box(0, t, 0, n + 0.9, 0.5, n + 0.9, 14995108, N));
    for (const s of Gt) for (const i of Gt) e.g.cylinder(s * (n / 2), t + 0.2, i * (n / 2), 0.36, 0.04, 1.3, 6, 13281655);
  }
  (e.g.cylinder(0, t + 0.2, 0, 3, 0.1, 2.8, 4, 10111794),
    ws(e.g, 0, t + 2.9, 0, 1.5),
    a.block(-3.6, -2.5, 23.4, 30, 12, "#c2a878"),
    a.block(11.4, 7.6, 7.8, 7.8, 17, "#c2a878"));
  for (const n of [-13, -5]) m0(a, 13, n, 1.1);
  a.people(14, -14, 14, 15.5, 18.5);
}
function By(a, e, t) {
  return (n) => {
    (Le(
      n.at(0, -1.5).f,
      8,
      11,
      0,
      1,
      4.6,
      2.7,
      (r, s, i) => (s === 0 ? (i === 1 ? G.CHURCH_DOOR : G.PLAIN) : s === 2 ? G.PLAIN : G.WAINSCOT),
      e,
    ),
      n.at(0, -1.5, Math.PI / 2).r.gableRoof(0, 4.6, 0, 11, 8, 2.7, 0.55, t, e),
      n.g.box(0, 6.1, 4.1, 5.4, 3, 0.55, we(e, 1.04), N));
    for (const r of Gt) n.g.box(r * 0.95, 8.7, 4.1, 0.5, 2.3, 0.55, we(e, 1.04), N);
    (n.g.box(0, 10, 4.1, 2.9, 0.4, 0.8, we(e, 0.85), N), n.g.cylinder(0, 8.1, 4.1, 0.5, 0.22, 0.9, 8, 9071916), ws(n.g, 0, 10.2, 4.1, 1.7));
    for (const r of Gt)
      (n.g.cylinder(r * 2.9, 0, 6.8, 0.2, 0.18, 3, 8, 16052712, !1),
        n.post(r * 2.9, 6.8),
        jl(n, r * 5.2, 5),
        Eo(n, r * 4.7, -1, (r * Math.PI) / 2));
    (n.r.gableRoof(0, 3, 5.6, 7, 3.2, 1, 0.3, t, e),
      n.name(a, 5.3, 4.42, 5),
      n.block(0, -1.5, 8.2, 11.2, 6, "#d8cdb4"),
      n.people(5, -4, 4, 6.5, 7.6));
  };
}
function iz(a) {
  (Le(a.at(0, -4).f, 18, 17, 0, 2, 3.8, 3.6, (t, n, r) => (n === 0 && t === 0 && r === 2 ? G.CHURCH_DOOR : G.MOSAIC), 16777215),
    a.g.box(0, 7.75, -4, 18.8, 0.4, 17.8, 1986442, N));
  for (let t = 0; t <= 12; t++) for (const n of [-12.6, 4.6]) a.g.cylinder(-9 + t * 1.5, 7.9, n, 0.42, 0.04, 0.95, 4, 15987178);
  a.g.cylinder(0, 7.9, -4, 6.3, 6.1, 2.4, 20, 15987178);
  for (let t = 0; t < 12; t++) {
    const n = (t / 12) * Math.PI * 2;
    a.g.box(Math.cos(n) * 6.15, 9, -4 + Math.sin(n) * 6.15, 0.8, 1.5, 0.8, 2450344, N);
  }
  (qr(a.g, 0, 10.3, -4, 6.1, 7, 14724651, 20),
    a.g.cylinder(0, 17.2, -4, 0.12, 0.05, 2, 6, 14724651),
    a.glow(110).blob(0, 19.4, -4, 0.45, 0.45, 14724651, 8));
  for (const t of Gt) for (const n of [-11, 3]) qr(a.g, t * 7.4, 7.9, n, 1.5, 2, 14724651, 10);
  const e = 11.6;
  a.g.cylinder(e, 0, 8, 1.7, 1.45, 13.5, 10, 15987178);
  for (const t of [4.4, 8.8]) a.g.cylinder(e, t, 8, 1.66, 1.62, 0.5, 10, 2450344, !1);
  (a.g.cylinder(e, 13.5, 8, 2.3, 2.3, 0.35, 12, 14724651),
    a.g.cylinder(e, 14.6, 8, 2.25, 2.25, 0.08, 12, 1986442, !1),
    a.g.cylinder(e, 13.8, 8, 1.1, 1, 4.6, 10, 15987178),
    qr(a.g, e, 18.4, 8, 1.35, 2.2, 14724651, 10),
    a.g.cylinder(e, 20.5, 8, 0.08, 0.04, 1.4, 6, 14724651),
    a.block(e, 8, 3, 3, 18, null));
  for (let t = 0; t <= 6; t++) {
    const n = -9 + t * 3;
    if ((a.g.cylinder(n, 0, 7.4, 0.26, 0.22, 3.4, 8, 15987178, !1), a.post(n, 7.4, 0.25), t === 6)) break;
    for (let r = 0; r < 6; r++) {
      const s = (i) => [n + 1.5 - Math.cos((i / 6) * Math.PI) * 1.5, 3.2 + Math.sin((i / 6) * Math.PI) * 1.1, 7.4];
      a.g.beam(s(r), s(r + 1), 0.34, 2450344);
    }
  }
  (a.g.box(0, 4.75, 6.1, 19, 0.7, 3.6, 15987178, N),
    a.name("mosque", 4.42, 7.95, 7),
    a.g.cylinder(-8.5, 0, 10.5, 1.9, 1.9, 0.55, 12, 15262418, !1),
    a.g.cylinder(-8.5, 0.42, 10.5, 1.7, 1.7, 0.04, 12, 4169656),
    a.post(-8.5, 10.5, 2, 1));
  for (const t of [-12.2, 4.5]) jl(a, t, 11.6);
  (a.block(0, -4, 18.4, 17.4, 11, "#e6c35c"), a.people(10, -6, 8, 8.6, 13));
}
function lz(a) {
  kmSchool(a, 37, 21, { floors: 1, wings: [-1, 1], court: 0, sign: "gabaldon" });
}
function dz(a) {
  (Le(a.at(0, -1).f, 13, 9, 0, 2, 3.2, 3.25, (e, t, n) => (t === 0 && e === 0 && n === 1 ? G.TILES : G.WAINSCOT), 15333356),
    a.r.gableRoof(0, 6.4, -1, 13, 9, 2, 0.7, 2067020, 15333356),
    a.g.box(0, 3.15, 4.6, 7, 0.24, 2.6, 2067020, N));
  for (const e of Gt) (a.g.cylinder(e * 3.2, 0, 5.6, 0.13, 0.13, 3.1, 8, 16777215, !1), a.post(e * 3.2, 5.6), Eo(a, e * 5, 4.6));
  (a.name("clinic", 3.35, 5.94, 6),
    pf(a, 0, 6.6, 3.7, 1.4),
    a.block(0, -1, 13, 9, 7, "#bfe0c8"),
    a.service("hospital", "Baywalk Health Center", 7.4),
    a.people(5, -5, 5, 4.6, 6));
}
function mz(a) {
  (Le(a.at(-12.4, -6).f, 9, 10, 0, 2, 3.4, 3, (t, n) => (t === 0 && n === 0 ? G.SHOP_GLASS : G.WIN_GRILL), 15780260),
    a.r.gableRoof(-12.4, 6.8, -6, 9, 10, 1.8, 0.5, 8138002, 15780260),
    a.block(-12.4, -6, 9, 10, 7, "#b5714f"));
  const e = a.at(-14, 5);
  Le(e.f, 4.2, 4.2, 0, 4, 3.6, 4.2, (t) => (t === 0 || t === 3 ? G.BRICK : G.ARTDECO), 16767416);
  for (let t = 0; t < 4; t++) {
    const n = (t * Math.PI) / 2,
      r = e.at(Math.sin(n) * 2.16, Math.cos(n) * 2.16, n);
    (r.glow(170).box(0, 12.6, 0, 2.3, 2.3, 0.1, 16644326, N),
      r.g.box(0, 13, 0.07, 0.13, 0.95, 0.06, 1118481, N),
      r.g.box(0.3, 12.6, 0.07, 0.7, 0.13, 0.06, 1118481, N));
  }
  (e.g.box(0, 14.5, 0, 4.9, 0.4, 4.9, 16049092, N),
    e.g.cylinder(0, 14.7, 0, 3.3, 0.1, 3.2, 4, 8138002),
    a.block(-14, 5, 4.2, 4.2, 15, null));
  for (const t of [-2.6, 9.4]) {
    a.r.gableRoof(t, 5.4, 0, 11.4, 21, 2.3, 0.4, 11817737, 16049092);
    for (const n of [-5.4, 5.4])
      for (const r of [-9, -3, 3, 9]) (a.g.box(t + n, 2.7, r, 0.3, 5.4, 0.3, 8138002, N), a.post(t + n, r, 0.25));
  }
  (a.name("eastterminal", 5.6, 10.95, 9.6, 3.4),
    a.g.box(3.4, 6.3, 10.75, 10.2, 1.8, 0.3, 8138002, N),
    a.park("bus", -5, 0.5, 0),
    a.park("bus", 0.2, 0.5, Math.PI),
    a.park("bus", 8, 0.5, 0),
    a.park("truck", 13, 3, Math.PI),
    a.people(16, -8, 14, 8, 11),
    a.people(8, 2.8, 5, -8, 8));
}
function bz(a) {
  for (let e = 0; e <= 8; e++) {
    const t = -16 + e * 4;
    if ((a.g.box(t, 2.1, 9.6, 0.8, 4.2, 0.9, 16054522, N), a.g.box(t, 0.4, 9.6, 1, 0.8, 1.1, 223649, N), a.post(t, 9.6, 0.5), e === 8))
      break;
    for (let n = 0; n < 8; n++) {
      const r = (c) => [t + 2 - Math.cos((c / 8) * Math.PI) * 1.6, 3.6 + Math.sin((c / 8) * Math.PI) * 1.3],
        [s, i] = r(n),
        [l, u] = r(n + 1);
      for (const c of [9.2, 10]) a.g.quad([s, i, c], [l, u, c], [l, 5.6, c], [s, 5.6, c], 16054522);
      a.g.quad([s, i, 9.2], [l, u, 9.2], [l, u, 10], [s, i, 10], 13622756);
    }
    for (const n of [0.2, 3.6]) a.g.box(t + n + 0.1, 4.6, 9.6, 0.5, 2, 0.82, 16054522, N);
  }
  (a.g.box(0, 6.1, 9.6, 33.6, 1.1, 1.2, 223649, N),
    a.g.box(0, 7.6, 9.6, 13, 2, 0.8, 16054522, N),
    a.name("fishmarket", 6.9, 10.04, 10.4),
    a.r.gableRoof(0, 6, -1.4, 33, 20, 3, 0.4, 9418956, 16054522),
    a.r.gableRoof(0, 9, -1.4, 26, 7, 1.7, 0.3, 223649, 16054522));
  for (const e of [-16, -8, 8, 16]) for (const t of [-11, -4, 3]) (a.g.box(e, 3, t, 0.34, 6, 0.34, 14937328, N), a.post(e, t, 0.25));
  for (const e of [-9, -3.4, 2.2]) for (let t = 0; t < 7; t++) t !== 3 && cg(a, -13.5 + t * 4.5, e, hg, e > 0 || t % 2 ? 0 : Math.PI);
  for (let e = 0; e < 5; e++) a.g.box(-13 + e * 6.5, 0.35, 6.4, 1.2, 0.7, 0.9, e % 2 ? 1940433 : 15266550, N);
  (a.b.blocks.push({ obb: { x: a.x, z: a.z, hw: 16, hd: 11, yaw: a.yaw }, color: "#6fa3ba" }), a.people(22, -14, 14, -10, 8));
}
function xz(a) {
  for (const e of Gt)
    (Le(a.at(e * 9.6, 7.6).f, 13.6, 6, 0, 2, 3.5, 3.4, (t, n) => (t === 0 ? (n === 0 ? G.SHOP_OPEN : G.PLAIN) : G.ARTDECO), 16180157),
      a.g.box(e * 9.6, 7.2, 7.6, 14.2, 0.5, 6.6, 12741178, N),
      a.block(e * 9.6, 7.6, 13.6, 6, 7.4, "#c9a26a"));
  (Le(a.at(0, 7.6).f, 5.8, 6, 4.6, 3, 3.6, 2.9, () => G.ARTDECO, 16180157), a.g.box(0, 4.5, 7.6, 5.8, 0.3, 6.2, 12741178, N));
  for (const [e, t] of [
    [6.6, 15.5],
    [4.8, 17],
    [3, 18.4],
  ])
    a.g.box(0, t, 7.6, e, 1.5, e, t > 16 ? 16180157 : 12741178, N);
  (a.g.cylinder(0, 19.1, 7.6, 0.16, 0.05, 3, 6, 12174022),
    a.glow(170).box(0, 13.4, 10.72, 2.6, 2.6, 0.1, 16644326, N),
    a.g.box(0, 13.9, 10.8, 0.15, 1.1, 0.06, 1118481, N),
    a.g.box(0.36, 13.4, 10.8, 0.85, 0.15, 0.06, 1118481, N),
    a.name("eastmarket", 6.7, 10.92, 9),
    a.r.gableRoof(0, 5.4, -3.6, 32, 15, 3, 0.5, 10465446, 16180157));
  for (const e of [-15, -7.5, 7.5, 15])
    for (const t of [-10, -3.6, 2.8]) (a.g.box(e, 2.7, t, 0.3, 5.4, 0.3, 3107663, N), a.post(e, t, 0.25));
  for (const e of [-8, -2]) for (let t = 0; t < 8; t++) t !== 3 && t !== 4 && cg(a, -13 + t * 3.7, e, t % 3 ? Fy : hg, t % 2 ? 0 : Math.PI);
  (a.b.blocks.push({
    obb: { x: a.x - Math.sin(a.yaw) * 3.6, z: a.z - Math.cos(a.yaw) * 3.6, hw: 16, hd: 7.5, yaw: a.yaw },
    color: "#8fa294",
  }),
    a.people(16, -13, 13, -9, 2.5),
    a.people(8, -12, 12, 11, 12));
}
function _z(a) {
  (Le(
    a.at(0, -6).f,
    36,
    16,
    0,
    1,
    5.4,
    4,
    (e, t, n, r) => (t === 0 ? (Math.abs(n - (r - 1) / 2) < 2.6 ? G.LOBBY : G.SHOP_GLASS) : G.CONCRETE),
    16777215,
  ),
    a.g.box(0, 6.6, -6, 36.6, 2.4, 16.6, 16250869, N),
    a.g.box(0, 6.1, -6, 36.8, 0.6, 16.8, 14753096, N));
  for (let e = 0; e < 6; e++) a.r.gableRoof(-15 + e * 6, 7.8, -6, 6, 15, 1.3, 0, e % 2 ? 13883869 : 12765904, 14753096);
  (a.g.box(0, 9.1, 2.5, 15, 3, 0.6, 14753096, N),
    a.name("supermart", 8, 2.84, 14),
    a.g.box(0, 4.3, 3.6, 18, 0.35, 3.2, 14753096, N),
    a.block(0, -6, 36, 16, 8, "#c98a94"));
  for (let e = 0; e <= 8; e++) a.ground(0.14, 5, 16053488, 0.036, -17 + e * 3.1, 10.4);
  (["sedan", "suv", "taxi", "sedan", "suv", "sedan"].forEach((e, t) =>
    a.park(e, -15.4 + [0, 1, 3, 5, 6, 7][t] * 3.1, 10.4, t % 2 ? Math.PI : 0),
  ),
    a.g.box(16.6, 5, 11.6, 1, 10, 0.6, 16250869, N),
    a.g.box(16.6, 9, 11.6, 3, 3, 0.7, 14753096, N),
    a.post(16.6, 11.6, 0.6),
    a.people(12, -8, 8, 4, 7));
}
function wz(a) {
  ([16172115, 8115136, 16030401, 9090809].forEach((e, t) => a.ground(12.6, 9.6, e, 0.034, t % 2 ? 6.6 : -6.6, t < 2 ? -5 : 5)),
    Vy(a, -7, -5.4));
  for (const e of [5.6, 7.6]) for (const t of [-6.4, -4.4]) a.g.box(e, 1.7, t, 0.16, 3.4, 0.16, 1920728, N);
  (a.g.box(6.6, 1.8, -5.4, 2.2, 0.14, 2.2, 16760331, N),
    a.r.gableRoof(6.6, 3.4, -5.4, 2.4, 2.4, 0.9, 0.2, 15087942, 16777215),
    a.g.quad([5.9, 1.86, -4.3], [7.3, 1.86, -4.3], [7.3, 0.25, -0.9], [5.9, 0.25, -0.9], 15087942));
  for (const e of [5.9, 7.3]) a.g.beam([e, 2.05, -4.3], [e, 0.45, -0.9], 0.12, 16760331);
  for (let e = 0; e < 6; e++) a.g.box(6.6, 0.3 + e * 0.3, -6.8 - 0.06 * (5 - e), 1.2, 0.07, 0.1, 16777215, N);
  a.block(6.6, -4.6, 2.3, 4.6, 2, null);
  for (const e of [-9, -5.6])
    (a.g.cylinder(e, 0, 5, 0.3, 0.12, 0.7, 6, 5592405), a.g.beam([e, 0.35, 3.4], [e, 1.05, 6.6], 0.16, 2792847), a.post(e, 5, 0.3, 1));
  for (let e = 0; e < 6; e++) {
    const t = (e / 6) * Math.PI,
      n = (r) => {
        const s = (r / 8) * Math.PI;
        return [6.4 + Math.cos(t) * Math.cos(s) * 2.2, Math.sin(s) * 2, 5 + Math.sin(t) * Math.cos(s) * 2.2];
      };
    for (let r = 0; r < 8; r++) a.g.beam(n(r), n(r + 1), 0.07, [15087942, 16760331, 1920728][e % 3]);
  }
  a.post(6.4, 5, 2, 1.6);
  for (const [e, t] of [
    [-12, -8.6],
    [12, -8.6],
    [12.2, 1],
  ])
    m0(a, e, t);
  (Eo(a, -2, 8.6, Math.PI), Eo(a, 2, 8.6, Math.PI));
  for (const e of Gt) (a.g.box(e * 4.4, 1.7, 10.4, 0.4, 3.4, 0.4, 16020150, N), a.post(e * 4.4, 10.4, 0.3));
  (a.g.box(0, 3.7, 10.4, 9.6, 1.3, 0.35, 16020150, N), a.name("playground", 3.1, 10.6, 8), a.people(16, -11, 11, -1.5, 9.4));
}
function Tz(a) {
  (a.g.box(0, 0.75, -3, 36, 1.5, 16, 13616296, N),
    Le(
      a.f,
      35,
      14.6,
      1.5,
      2,
      4.3,
      3.9,
      (e, t, n, r) => (t === 0 && e === 0 && n === (r - 1) / 2 ? G.CHURCH_DOOR : G.ARTDECO),
      15985364,
      -3.2,
    ),
    a.g.box(0, 10.5, -3.2, 36.4, 0.9, 16, 14932154, N));
  for (const e of Gt) (a.g.box(e * 16.6, 5.8, 4.4, 2.2, 8.7, 1.2, 15327172, N), a.g.box(e * 10.5, 11.7, -3.2, 13, 1.5, 13, 15327172, N));
  a.g.box(0, 0.75, 6.4, 19, 1.5, 4.4, 13616296, N);
  for (let e = 0; e < 8; e++) {
    const t = -8.4 + e * 2.4;
    (a.g.cylinder(t, 1.5, 7.8, 0.62, 0.62, 0.35, 12, 14932154),
      a.g.cylinder(t, 1.85, 7.8, 0.5, 0.42, 6.9, 12, 16446950, !1),
      a.g.box(t, 8.9, 7.8, 1.25, 0.4, 1.25, 14932154, N));
  }
  a.g.box(0, 9.65, 6.4, 19.6, 1.1, 4.6, 15985364, N);
  for (const e of [8.75, 4.2]) a.g.tri([-10.2, 10.2, e], [10.2, 10.2, e], [0, 13.6, e], 15985364);
  for (const e of Gt) a.g.quad([e * 10.4, 10.1, 8.95], [0, 13.75, 8.95], [0, 13.75, 3.6], [e * 10.4, 10.1, 3.6], 12160862);
  (a.g.cylinder(0, 11, 8.86, 0.9, 0.9, 0.1, 10, 14267466),
    a.g.cylinder(0, 10.9, -4, 5.2, 5, 2.6, 18, 15985364),
    qr(a.g, 0, 13.4, -4, 5.1, 4.6, 7314570, 18),
    a.g.cylinder(0, 17.9, -4, 0.7, 0.5, 1.3, 10, 15985364),
    qr(a.g, 0, 19.1, -4, 0.7, 0.8, 7314570, 10),
    a.steps(17, 8.6, 1.5, 7, 14208692),
    a.name("museum", 9.24, 8.76, 9.6));
  for (const e of Gt)
    (a.g.box(e * 11.4, 1, 9.4, 1.6, 2, 1.6, 14932154, N),
      a.g.box(e * 11.4, 2.9, 9.4, 0.6, 1.8, 0.45, 6122314, N),
      a.g.blob(e * 11.4, 4.1, 9.4, 0.3, 0.34, 6122314, 7),
      a.block(e * 11.4, 9.4, 1.6, 1.6, 4, null),
      jl(a, e * 15.4, 9.6));
  (a.block(0, -3, 36, 16, 12, "#cbbd97"), a.block(0, 6.4, 19, 4.4, 1.3, null), a.people(12, -9, 9, 11.4, 12.6));
}
function Cz(a) {
  const e = Object.assign(new Ht(), { m: Ux[a] }),
    t = 16777215,
    n = (s, i, l, u, c, f, d = t, m = Rz) => e.box((s + i) / 2, (l + u) / 2, (c + f) / 2, i - s, u - l, f - c, d, m),
    r = (s = 0.08, i = 0.2) => {
      (n(-0.545, -0.485, -0.02, 1.04, 0, s, t, pn | ta | ea),
        n(0.485, 0.545, -0.02, 1.04, 0, s, t, pn | ta | ea),
        n(-0.485, 0.485, 0.98, 1.04, 0, s, t, pn | Ma | f0),
        n(-0.6, 0.6, -0.085, -0.01, 0, i, 15329248));
    };
  switch (a) {
    case Ze.BOX:
      n(-0.5, 0.5, 0, 1, 0, 0.11);
      break;
    case Ze.WINDOW:
      r();
      break;
    case Ze.HOODED: {
      r();
      const s = [
        [-0.62, 1.16, 0],
        [0.62, 1.16, 0],
        [0.62, 1.1, 0.4],
        [-0.62, 1.1, 0.4],
        [-0.62, 1.1, 0],
        [0.62, 1.1, 0],
        [0.62, 1.05, 0.4],
        [-0.62, 1.05, 0.4],
      ];
      (e.quad(s[3], s[2], s[1], s[0], 15789800),
        e.quad(s[7], s[6], s[2], s[3], 16777215),
        e.quad(s[4], s[5], s[6], s[7], 12170926),
        e.quad(s[4], s[7], s[3], s[0], 14605267),
        e.quad(s[6], s[5], s[1], s[2], 14605267));
      break;
    }
    case Ze.SILL:
      (n(-0.56, 0.56, -0.07, 0, 0, 0.24), n(-0.56, 0.56, 1, 1.06, 0, 0.16, 15789800));
      break;
    case Ze.AC:
      n(-0.5, 0.5, 0.05, 0.95, 0, 0.42);
      for (let s = 0; s < 5; s++) n(-0.44, 0.12, 0.18 + s * 0.13, 0.23 + s * 0.13, 0.42, 0.435, 7172726, pn);
      (n(0.2, 0.44, 0.2, 0.8, 0.42, 0.435, 12172736, pn),
        n(-0.4, -0.34, -0.12, 0.05, 0, 0.36, 5593438),
        n(0.34, 0.4, -0.12, 0.05, 0, 0.36, 5593438));
      break;
    case Ze.AWNING: {
      for (let s = 0; s < 7; s++) {
        const i = -0.54 + (1.08 * s) / 7,
          l = -0.54 + (1.08 * (s + 1)) / 7,
          u = s % 2 ? 16775920 : 12105912;
        (e.quad([i, 0.12, 0.72], [l, 0.12, 0.72], [l, 1, 0], [i, 1, 0], u),
          e.quad([i, -0.16, 0.72], [l, -0.16, 0.72], [l, 0.12, 0.72], [i, 0.12, 0.72], u));
      }
      (e.tri([-0.54, 0.12, 0], [-0.54, 0.12, 0.72], [-0.54, 1, 0], 12105912),
        e.tri([0.54, 0.12, 0.72], [0.54, 0.12, 0], [0.54, 1, 0], 12105912));
      break;
    }
    case Ze.CLOTHES: {
      const s = [15087942, 16777215, 1914199, 16758531, 9358054, 2792847];
      for (const i of [-0.5, 0.49]) n(i, i + 0.012, 0.92, 1, 0, 0.5, 4936280);
      (n(-0.5, 0.5, 0.955, 0.97, 0.45, 0.46, 3355443, pn | Ma),
        s.forEach((i, l) => {
          const u = -0.4 + l * 0.155,
            c = 0.955,
            f = l % 3 === 2 ? 1.05 : 0.8;
          (e.quad([u, c - f, 0.455], [u + 0.11, c - f, 0.455], [u + 0.11, c, 0.455], [u, c, 0.455], i),
            l % 3 !== 2 &&
              e.quad([u - 0.03, c - 0.3, 0.458], [u + 0.14, c - 0.3, 0.458], [u + 0.14, c, 0.458], [u - 0.03, c, 0.458], we(i, 0.93)));
        }));
      break;
    }
    case Ze.COUNTER: {
      (n(-0.5, 0.5, 0, 0.88, 0, 0.3, 14272424),
        n(-0.52, 0.52, 0.88, 1, -0.2, 0.42, 16050902),
        n(-0.5, 0.5, 0.36, 0.5, 0.3, 0.32, 16777215, pn),
        [16766474, 15087942, 9494767, 16219904, 8449433, 15858414, 13073919].forEach((s, i) => {
          const l = -0.44 + i * 0.135;
          n(l, l + 0.075, 1, 1.24 + (i % 3) * 0.1, 0.06, 0.24, s, pn | ta | ea | Ma);
        }),
        n(-0.46, -0.24, 0, 0.42, 0.34, 0.62, 11569754),
        n(-0.45, -0.25, 0.42, 0.52, 0.36, 0.6, 16752412, pn | Ma | ta | ea));
      break;
    }
    case Ze.ROLLUP:
      (n(-0.52, 0.52, 0.89, 1, 0, 0.32),
        n(-0.52, -0.475, 0, 0.89, 0, 0.12, 13619151, pn | ta | ea),
        n(0.475, 0.52, 0, 0.89, 0, 0.12, 13619151, pn | ta | ea),
        n(-0.52, 0.52, 0, 0.03, 0, 0.2, 10196620, pn | Ma | ta | ea));
      break;
    case Ze.DOOR:
      (n(-0.55, -0.47, 0, 1.03, 0, 0.1, t, pn | ta | ea),
        n(0.47, 0.55, 0, 1.03, 0, 0.1, t, pn | ta | ea),
        n(-0.47, 0.47, 0.97, 1.03, 0, 0.1, t, pn | Ma | f0),
        n(-0.72, 0.72, 0, 0.05, 0, 0.42, 10722706, pn | Ma | ta | ea),
        n(-0.8, 0.8, 1.08, 1.13, 0, 0.7, 15329248));
      for (const s of [-0.7, 0.66]) e.beam([s, 0.95, 0.02], [s, 1.08, 0.55], 0.04, 9277324);
      break;
    case Ze.SHOPFRONT:
      n(-0.5, 0.5, 0.92, 1, 0, 0.2);
      for (const s of [-0.5, -0.18, 0.15, 0.465]) n(s, s + 0.035, 0.02, 0.92, 0, 0.13, 15001319, pn | ta | ea);
      (n(-0.5, 0.5, 0, 0.07, 0, 0.18, 10132636, pn | Ma), n(0.03, 0.055, 0.32, 0.55, 0.05, 0.16, 14201922, pn | ta | ea));
      break;
    case Ze.BALCONY:
      (n(-0.53, 0.53, -0.06, 0.06, 0, 0.34, 15000282),
        n(-0.52, 0.52, 0.98, 1.05, 0, 0.12),
        n(-0.52, -0.48, 0.06, 0.98, 0, 0.12, t, pn | ta | ea),
        n(0.48, 0.52, 0.06, 0.98, 0, 0.12, t, pn | ta | ea));
      break;
    case Ze.MULLION:
      for (let s = 0; s < 4; s++) n(-0.5 + s * 0.25 - 0.012, -0.5 + s * 0.25 + 0.012, 0, 1, 0, 0.17, t, pn | ta | ea);
      n(-0.5, 0.5, 0.27, 0.295, 0, 0.11, 14869218, pn | Ma | f0);
      break;
    case Ze.ARCH: {
      for (let s = 0; s < 8; s++) {
        const i = (S, R) => [Math.cos(S) * 0.5 * R, 0.7 + Math.sin(S) * 0.3 * R],
          l = (s / 8) * Math.PI,
          u = ((s + 1) / 8) * Math.PI,
          [c, f] = i(l, 1),
          [d, m] = i(u, 1),
          [g, x] = i(l, 1.24),
          [y, v] = i(u, 1.24),
          _ = s % 2 ? 16777215 : 15131610;
        (e.quad([g, x, 0.14], [y, v, 0.14], [d, m, 0.14], [c, f, 0.14], _),
          e.quad([y, v, 0], [g, x, 0], [g, x, 0.14], [y, v, 0.14], _),
          e.quad([c, f, 0], [d, m, 0], [d, m, 0.14], [c, f, 0.14], 13223354));
      }
      for (const s of [-1, 1])
        (n(s * 0.56 - 0.06, s * 0.56 + 0.06, 0, 0.7, 0, 0.14, t, pn | ta | ea),
          n(s * 0.56 - 0.08, s * 0.56 + 0.08, 0.68, 0.74, 0, 0.2, 16052712));
      (n(-0.07, 0.07, 0.97, 1.13, 0, 0.22, 16052712), n(-0.68, 0.68, -0.05, 0.015, 0, 0.26, 13617853, pn | Ma | ta | ea));
      break;
    }
    case Ze.SHUTTERS:
      r(0.09, 0.24);
      for (const s of [-1, 1]) {
        n(s * 0.76 - 0.19, s * 0.76 + 0.19, -0.02, 1.04, 0, 0.08, 14277081);
        for (let i = 0; i < 7; i++) n(s * 0.76 - 0.15, s * 0.76 + 0.15, 0.05 + i * 0.135, 0.12 + i * 0.135, 0.08, 0.1, 16777215, pn | f0);
      }
      break;
    case Ze.CAPIZ:
      (n(-0.53, 0.53, 0.98, 1.05, 0, 0.18), n(-0.53, 0.53, 0.25, 0.31, 0, 0.28, 16049872), n(-0.53, 0.53, -0.04, 0.04, 0, 0.18));
      for (const s of [-0.53, -0.02, 0.49]) n(s, s + 0.04, 0.02, 0.99, 0, 0.13, 14733499, pn | ta | ea);
      break;
  }
  return e;
}
// Every banderitas rope ends on a bamboo pole, so none is left hanging in mid air.
function kmBanderitaPole(a, x, z, h) {
  const g = a.chunks.at(x, z).solid.reset();
  g.cylinder(x, 0, z, 0.075, 0.055, h, 6, 10521935);
  for (let y = 0.9; y < h - 0.3; y += 1.1) g.cylinder(x, y, z, 0.085, 0.085, 0.06, 6, 7034416, !1);
  a.colliders.circle(x, z, 0.09, h);
  (window.kmPoles ||= []).push([Math.round(x * 10) / 10, Math.round(z * 10) / 10]);
}
// Hang the collected banderitas once every building exists: each rope end is tied to the first
// wall found just beyond it; where there is no wall it ends on a bamboo pole. Nothing floats.
function kmHangBanderitas(a) {
  kmFlags.length = 0;
  const ends = [], cells = new Map(), stats = (window.kmBanderitaStats = { strings: 0, onWall: 0, onPole: 0, samples: [] });
  for (const s of a.banderitas ?? [])
    for (const [p, o] of [[s.a, s.b], [s.b, s.a]]) {
      const l = Math.hypot(p[0] - o[0], p[1] - o[1]), dx = (p[0] - o[0]) / l, dz = (p[1] - o[1]) / l,
        end = { p, dx, dz, y: s.y, x0: p[0] - dx * 0.5, z0: p[1] - dz * 0.5, best: 1 / 0 };
      ends.push(end);
      const keys = new Set();
      for (let t = -0.5; t <= 2.6; t += 0.5) keys.add(Math.floor((p[0] + dx * t) / 4) + "," + Math.floor((p[1] + dz * t) / 4));
      for (const k of keys) (cells.get(k) ?? cells.set(k, []).get(k)).push(end);
    }
  // horizontal ray (length 3 m) against every building triangle near a rope end
  const cast = (g) => {
    const P = g.pos, I = g.idx;
    for (let f = 0; f < g.icount; f += 3) {
      const i = I[f] * 3, j = I[f + 1] * 3, k = I[f + 2] * 3;
      if (Math.min(P[i + 1], P[j + 1], P[k + 1]) > 5.6 || Math.max(P[i + 1], P[j + 1], P[k + 1]) < 5.6) continue;
      const x0 = Math.floor(Math.min(P[i], P[j], P[k]) / 4), x1 = Math.floor(Math.max(P[i], P[j], P[k]) / 4),
        z0 = Math.floor(Math.min(P[i + 2], P[j + 2], P[k + 2]) / 4), z1 = Math.floor(Math.max(P[i + 2], P[j + 2], P[k + 2]) / 4);
      for (let cx = x0; cx <= x1; cx++)
        for (let cz = z0; cz <= z1; cz++)
          for (const e of cells.get(cx + "," + cz) ?? []) {
            const ax = P[j] - P[i], ay = P[j + 1] - P[i + 1], az = P[j + 2] - P[i + 2],
              bx = P[k] - P[i], by = P[k + 1] - P[i + 1], bz = P[k + 2] - P[i + 2],
              hx = -e.dz * by, hy = e.dz * bx - e.dx * bz, hz = e.dx * by, det = ax * hx + ay * hy + az * hz;
            if (Math.abs(det) < 1e-6) continue;
            const sx = e.x0 - P[i], sy = e.y - P[i + 1], sz = e.z0 - P[i + 2], u = (sx * hx + sy * hy + sz * hz) / det;
            if (u < 0 || u > 1) continue;
            const qx = sy * az - sz * ay, qy = sz * ax - sx * az, qz = sx * ay - sy * ax,
              v = (e.dx * qx + e.dz * qz) / det;
            if (v < 0 || u + v > 1) continue;
            const t = (bx * qx + by * qy + bz * qz) / det;
            t > 0 && t < 3 && t < e.best && (e.best = t);
          }
    }
  };
  for (const c of a.chunks.all()) cast(c.facade);
  ends.forEach((e, n) => {
    if (e.best < 3) {
      e.q = [e.x0 + e.dx * e.best, e.z0 + e.dz * e.best];
      stats.onWall++;
    } else {
      e.q = e.p;
      kmBanderitaPole(a, e.p[0], e.p[1], e.y + 0.08);
      stats.onPole++;
    }
    n % 97 === 0 && stats.samples.push([Math.round(e.q[0]), Math.round(e.q[1]), e.best < 3 ? 1 : 0]);
  });
  (a.banderitas ?? []).forEach((s, n) => {
    const p = ends[2 * n].q, q = ends[2 * n + 1].q;
    const top = [], bot = [];
    for (let k = 0; k <= 8; k++) {
      const f = k / 8, x = p[0] + (q[0] - p[0]) * f, z = p[1] + (q[1] - p[1]) * f, y = s.y - Math.sin(Math.PI * f) * 0.7;
      top.push([x, y + 0.01, z]); bot.push([x, y - 0.44, z]);
    }
    kmFlags.push({ top, bot, colors: s.colors, len: Math.hypot(q[0] - p[0], q[1] - p[1]) / 4.4 });
    stats.strings++;
  });
}
function kmPrepareSurface(material) {
  if (Array.isArray(material)) { for (const m of material) kmPrepareSurface(m); return; }
  const m = material;
  if (!m || kmSurfaceSeen.has(m)) return;
  kmSurfaceSeen.add(m);
  // Transparent particles, light pools, sky and depth passes have their own shaders.
  const glass = /glass|window|windscreen/.test((m.name || "").toLowerCase()) ||
    (m.isMeshPhongMaterial && m.opacity >= 0.3);
  if (!(m.isMeshLambertMaterial || m.isMeshPhongMaterial || m.isMeshBasicMaterial) ||
      (m.transparent && !glass) || (m.depthWrite === false && !glass) || m.colorWrite === false) return;
  const pre = m.onBeforeCompile, key = m.customProgramCacheKey();
  const kind = kmSurfaceKind(m), strength = m.userData.kmTex ? 0.12 : m.map ? 0.22 : 0.55;
  m.onBeforeCompile = function(sh, renderer) {
    pre.call(this, sh, renderer);
    if (!sh.vertexShader.includes("#include <project_vertex>") ||
        !sh.fragmentShader.includes("#include <color_fragment>")) return;
    sh.uniforms.kmMatSurf = pt.u.kmSurf;
    sh.vertexShader = "varying vec3 vKmMatP;\n" + sh.vertexShader.replace(
      "#include <project_vertex>",
      "#include <project_vertex>\n vKmMatP = transformed;"
    );
    sh.fragmentShader = "varying vec3 vKmMatP;\nuniform sampler2DArray kmMatSurf;\n" + sh.fragmentShader.replace(
      "#include <color_fragment>",
      `#include <color_fragment>
      vec3 kmN = abs(cross(dFdx(vKmMatP), dFdy(vKmMatP)));
      vec2 kmUV = kmN.y > max(kmN.x,kmN.z) ? vKmMatP.xz :
        (kmN.x > kmN.z ? vKmMatP.zy : vKmMatP.xy);
      float kmFade = 1.0 - smoothstep(25.0, 110.0, 1.0 / gl_FragCoord.w);
      float kmGrain = texture(kmMatSurf, vec3(kmUV * 0.55, ${kind}.0)).a * 2.0;
      diffuseColor.rgb *= mix(1.0, clamp(kmGrain, 0.62, 1.38), ${strength} * kmFade);
      `
    );
    if (sh.fragmentShader.includes("vViewPosition") &&
        sh.fragmentShader.includes("#include <normal_fragment_maps>")) {
      sh.fragmentShader = sh.fragmentShader.replace("#include <normal_fragment_maps>", `
        #include <normal_fragment_maps>
        vec3 kmDx=dFdx(-vViewPosition), kmDy=dFdy(-vViewPosition);
        vec3 kmR1=cross(kmDy,normal), kmR2=cross(normal,kmDx);
        float kmDet=dot(kmDx,kmR1);
        vec3 kmGrad=sign(kmDet)*(dFdx(kmGrain)*kmR1+dFdy(kmGrain)*kmR2);
        if(abs(kmDet)>0.000000001) normal=normalize(abs(kmDet)*normal-kmGrad*0.008*kmFade);
      `);
    }
  };
  m.customProgramCacheKey = () => key + "-km-matte-" + kind + "-" + strength;
  m.needsUpdate = true;
}

// User-selected render dimensions and shadow maps are independent of scene detail.
function kmResolutionRatio(game, height) {
  const mode = Ai.resolution || "native";
  if (mode === "auto") return null;
  if (mode === "native") return Math.max(0.5, window.devicePixelRatio || 1);
  const target = Number(mode);
  if (![720,1080,1440,2160].includes(target)) return null;
  const h = height || game.container.clientHeight || window.innerHeight || 1;
  return Math.max(0.25, Math.min(4, target / h));
}
function kmApplyQuality(game) {
  if (Ai.quality === "auto") { game.kmAuto(); return; }
  game.ladder = null;
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  const presets = {
    low:{q:0,r:0.7,s:512}, medium:{q:1,r:Math.min(dpr,1),s:1024},
    high:{q:2,r:dpr,s:2048}
  };
  game.kmApply(presets[Ai.quality] || presets.high);
}
function HC(a) {
  return {
    raw: a,
    all: () => a.all(),
    at: (e, t) => {
      const n = a.at(e, t),
        r = { cx: n.cx, cz: n.cz };
      for (const s of ["facade", "solid", "roof", "shop", "sign", "glass"]) r[s] = new ju(n[s]);
      return r;
    },
  };
}
function Bv(a, e, t, n, r) {
  const s = e.rng,
    i = e.solid,
    l = Math.max(0, 1 - Math.hypot(Dv - 1034, (Uv - 190) * 0.8) / 270),
    u = (c, f) =>
      Le(
        e.facade,
        t,
        n,
        0,
        1,
        c,
        f,
        (d, m, g, x) => (m === 2 ? (g % 3 ? G.PLAIN : G.GARAGE) : m === 0 && Math.abs(g - (x - 1) / 2) < 0.8 ? G.LOBBY : G.SHOP_GLASS),
        16777215,
      );
  if (a === "cafe") {
    const c = s.chance(0.5),
      f = s.pick([16117990, 10116924, 4016210, 15196886, 11817775, 6126182]),
      d = c ? 8.4 : 4.4;
    (u(4.4, 3.2),
      c && Le(e.facade, t, n, 4.4, 1, 4, 3.2, (m, g) => (g === 0 ? G.BAND_LIT : g === 2 ? G.PLAIN : rn(e, G.WIN_SLIDE, 0.4)), f),
      i.box(0, d + 0.25, 0, t + 0.5, 0.6, n + 0.5, f, N),
      hr(e, t, n, d + 0.5, 13223096, 0.4),
      i.box(0, 3.75, n / 2 + 0.7, t - 0.3, 0.16, 1.4, we(f, 0.7), N),
      xo(e, "shop" + s.int(0, Bl.length - 1), t * 0.8, n / 2 + 0.15, 3.95, 0.95));
    for (const m of [-t / 2 + 0.25, t / 2 - 0.25]) i.box(m, d / 2, n / 2 + 0.14, 0.4, d, 0.3, we(f, 0.85), N);
    if (c) for (let m = 0; m <= 6; m++) i.box(-t / 2 + (t * m) / 6, 6.4, n / 2 + 0.2, 0.09, 3.8, 0.3, we(f, 0.6), ke);
    return (
      i.box(t * 0.2, d + 1.2, -n * 0.2, 1.8, 1.1, 1.2, 12831181, N),
      i.box(-t * 0.2, d + 1, -n * 0.25, 1.1, 0.8, 1.1, 13949146, N),
      d + 0.6
    );
  }
  if (a === "midrise") {
    const c = s.int(3, 5) + Math.round(l * 5),
      f = s.pick([15920352, 14275527, 13209451, 15133162, 12108486, 15260088, 11098172]),
      d = s.pick([16250351, 4870746, 14735560]),
      m = s.pick([8018492, 4016210, 9411235]),
      g = 4.4,
      x = 3.1,
      y = g + c * x,
      v = s.int(0, 2),
      _ = Math.max(3, Math.round(t / 3.4));
    (u(g, 3.4),
      Le(
        e.facade,
        t,
        n,
        g,
        c,
        x,
        3.4,
        (S, R, T, P) =>
          R === 2
            ? T % 2
              ? G.PLAIN
              : rn(e, G.WIN_AC, 0.3)
            : R === 0 && v === 1
              ? G.BAND
              : T % 2 || R
                ? rn(e, G.WIN_SLIDE, 0.35)
                : rn(e, G.BALCONY, 0.35),
        f,
      ),
      i.box(0, g + 0.05, n / 2 + 0.75, t, 0.22, 1.5, m, N),
      i.box(0, g + 0.35, 0, t + 0.35, 0.4, n + 0.35, d, N));
    for (let S = 0; S <= _; S++) i.box(-t / 2 + (t * S) / _, g / 2, n / 2 + 0.16, 0.42, g, 0.34, d, N);
    if (v === 0)
      for (let S = 0; S < c; S++)
        for (let R = 0; R < _; R += 2) {
          const T = -t / 2 + (t * (R + 0.5)) / _,
            P = g + S * x;
          (i.box(T, P + 0.08, n / 2 + 0.6, 2.7, 0.16, 1.2, d, N),
            i.box(T, P + 0.6, n / 2 + 1.16, 2.7, 0.85, 0.07, 10470614, N),
            S % 2 === (R % 4) >> 1 && i.blob(T + 0.8, P + 0.5, n / 2 + 0.8, 0.34, 0.36, 5079608, 5));
        }
    else if (v === 1) for (let S = 0; S <= _; S++) i.box(-t / 2 + (t * S) / _, g + (c * x) / 2, n / 2 + 0.3, 0.26, c * x, 0.6, d, N);
    else {
      const S = t * 0.36;
      i.box(0, g + (c * x) / 2 + 0.4, n / 2 + 0.55, S + 0.5, c * x, 0.5, m, N);
      for (let R = 0; R < c; R++)
        (i.box(0, g + R * x + 1.6, n / 2 + 0.84, S - 0.4, 1.7, 0.1, 8366267, N),
          i.box(0, g + R * x + 0.45, n / 2 + 0.86, S + 0.2, 0.2, 0.14, d, N));
    }
    (i.box(0, y + 0.15, 0, t + 0.7, 0.4, n + 0.7, d, N),
      hr(e, t, n, y + 0.3, f, 1),
      i.box(-t * 0.26, y + 1.9, -n * 0.2, 3.4, 3, 3.6, we(f, 0.92), N),
      i.box(-t * 0.26, y + 3.5, -n * 0.2, 3.9, 0.25, 4.1, d, N));
    for (const S of [0.08, 0.36]) for (const R of [-0.05, 0.32]) i.box(S * t, y + 1.6, R * n, 0.14, 2.5, 0.14, 8018492, ke);
    for (let S = 0; S < 6; S++) i.box(t * 0.22, y + 2.9, n * (-0.08 + S * 0.086), t * 0.34, 0.12, 0.14, 9071176, N);
    return (
      i.box(t * 0.4, y + 0.75, n * 0.1, 0.7, 0.8, n * 0.6, 5079608, N),
      nf(e, t * 0.3, -n * 0.3, y + 0.3),
      s.chance(0.5) && rf(e, "shop" + s.int(0, Bl.length - 1), t / 2 - 0.4, n / 2 + 0.1, g + 1.2),
      y + 1
    );
  }
  return YC(e, t, n, Math.round(s.range(9, 14) + l * 20), s.int(0, 19));
}
function YC(a, e, t, n, r) {
  const s = [G.CURTAIN_BLUE, G.CURTAIN_GREEN, G.CURTAIN_BLUE, G.CURTAIN_BLUE][r % 4],
    i = r % 5 > 2,
    l = $C[r % 6],
    u = [16777215, 15135487, 16774370, 14673902][(r + n) % 4],
    c = a.solid,
    f = 2 + (r % 2);
  (Le(
    a.facade,
    e,
    t,
    0,
    1,
    5,
    4.2,
    (A, D, k, z) => (D % 2 === 0 && Math.abs(k - (z - 1) / 2) < 1.2 ? G.LOBBY : D === 2 ? G.GARAGE : G.SHOP_GLASS),
    16777215,
  ),
    Le(a.facade, e, t, 5, f, 3.6, 4.2, (A, D) => (i ? G.BAND : D === 0 ? rn(a, s, 0.4) : G.FINS), l));
  const d = 5 + f * 3.6 + 0.3;
  (c.box(0, 5, 0, e + 0.8, 0.35, t + 0.8, we(l, 0.92), N), c.box(0, 4.3, t / 2 + 1.1, e * 0.42, 0.24, 2.2, 4016210, N));
  for (const A of [-1, 1])
    (c.box(A * e * 0.19, 2.1, t / 2 + 1.9, 0.22, 4.2, 0.22, 4016210, ke),
      c.box(A * e * 0.34, 0.35, t / 2 + 0.7, e * 0.2, 0.7, 0.9, 9411220, N),
      c.box(A * e * 0.34, 0.85, t / 2 + 0.7, e * 0.19, 0.5, 0.7, 5079608, N));
  const m = Math.round(e / 4.2);
  for (let A = 0; A <= m; A++) c.box(-e / 2 + (e * A) / m, 2.5, t / 2 + 0.14, 0.5, 5, 0.34, l, N);
  (c.box(0, d - 0.1, 0, e + 0.4, 0.5, t + 0.4, l, N),
    c.quad([-e / 2, d + 0.16, t / 2], [e / 2, d + 0.16, t / 2], [e / 2, d + 0.16, -t / 2], [-e / 2, d + 0.16, -t / 2], 7309911));
  const g = e * 0.84,
    x = t * 0.82,
    y = 3.4,
    v = r % 3 === 1,
    _ = v ? Math.floor(n * 0.62) : n,
    S = (A, D, k) => (i ? (k % 2 ? rn(a, G.WIN_SLIDE, 0.35) : rn(a, G.BALCONY, 0.35)) : rn(a, s, 0.28));
  for (let A = 0; A < 6; A++) c.blob(-e * 0.44 + A * e * 0.176, d + 0.7, t / 2 - 0.9, 0.8, 0.75, A % 2 ? 5079608 : 6263876, 5);
  Le(a.facade, g, x, d, _, y, 4, S, i ? l : u);
  let R = d + _ * y,
    T = g,
    P = x;
  const L = _ * y;
  for (const A of [-1, 1]) for (const D of [-1, 1]) c.box((A * g) / 2, d + L / 2, (D * x) / 2, 0.9, L + 1, 0.9, l, ke);
  if (r % 3 === 0)
    for (const A of [-1, 1])
      for (let D = 1; D < 6; D++) c.box(-g / 2 + (g * D) / 6, d + L / 2, A * (x / 2 + 0.25), 0.28, L, 0.55, we(l, 0.94), ke);
  else if (i)
    for (const A of [-1, 1])
      for (const D of [-0.29, 0.29]) {
        c.box(D * g, d + L / 2, A * (x / 2 + 0.55), 0.2, L, 1.1, l, ke);
        for (let k = 0; k < _; k++)
          (c.box(D * g, d + k * y + 0.1, A * (x / 2 + 0.65), g * 0.24, 0.2, 1.3, l, N),
            c.box(D * g, d + k * y + 0.65, A * (x / 2 + 1.26), g * 0.24, 0.85, 0.07, 10470614, ke));
      }
  else
    (c.box(0, d + L * 0.46, x / 2 + 0.6, g * 0.3, L * 0.92, 1.2, 8365757, N),
      c.box(g * 0.16, d + L * 0.47, x / 2 + 0.7, 0.4, L * 0.94, 1.6, l, N),
      c.box(-g * 0.16, d + L * 0.47, x / 2 + 0.7, 0.4, L * 0.94, 1.6, l, N));
  if (v) {
    (c.box(0, R + 0.2, 0, g + 0.5, 0.5, x + 0.5, l, N),
      (T = g * 0.74),
      (P = x * 0.74),
      Le(a.facade, T, P, R + 0.4, n - _, y, 4, S, u),
      (R += (n - _) * y + 0.4));
    for (const A of [-1, 1]) for (const D of [-1, 1]) c.box((A * T) / 2, R - ((n - _) * y) / 2, (D * P) / 2, 0.7, (n - _) * y, 0.7, l, ke);
  }
  for (let A = d + 5 * y; A < R - 5; A += 5 * y) {
    const D = A < d + L;
    c.box(0, A, 0, (D ? g : T) + 0.5, 0.34, (D ? x : P) + 0.5, we(l, 0.95), ke);
  }
  const I = T / 2,
    U = P / 2,
    E = r % 4;
  if (E === 0)
    (hr(a, T, P, R, l, 1.4),
      c.box(0, R + 2, 0, T * 0.5, 4, P * 0.5, l, N),
      c.box(0, R + 4.2, 0, T * 0.56, 0.4, P * 0.56, we(l, 0.85), N),
      c.cylinder(0, R + 4, 0, 0.35, 0.05, 13, 6, 14673386),
      (c.tag = 0),
      c.blob(0, R + 17, 0, 0.35, 0.35, 16722474, 5),
      (c.tag = 255));
  else if (E === 1)
    (hr(a, T, P, R, l, 0.6),
      c.quad([-I, R + 0.5, U], [I, R + 0.5, U], [I, R + 7, -U], [-I, R + 7, -U], 10470614),
      c.quad([I, R, -U], [-I, R, -U], [-I, R + 7, -U], [I, R + 7, -U], l),
      c.tri([I, R + 0.5, U], [I, R + 0.5, -U], [I, R + 7, -U], l),
      c.tri([-I, R + 0.5, -U], [-I, R + 0.5, U], [-I, R + 7, -U], l));
  else if (E === 2) {
    hr(a, T, P, R, l, 1.2);
    for (let A = -2; A <= 2; A++) c.box((A * T) / 5, R + 2.4, 0, 0.5, 4.8, P + 0.6, l, N);
    c.box(0, R + 4.9, 0, T * 0.86, 0.35, 0.6, l, N);
  } else {
    (hr(a, T, P, R, l, 1), c.cylinder(0, R, 0, 5, 5, 0.6, 18, 5002848), c.box(T * 0.3, R + 1.6, -P * 0.3, T * 0.28, 3.2, P * 0.26, l, N));
    for (const [A, D, k] of [
      [-1.3, 0.6, 5],
      [1.3, 0.6, 5],
      [0, 2, 0.6],
    ])
      c.box(A, R + 0.62, 0, D, 0.05, k, 16765503, N);
  }
  return R;
}
function KC(a) {
  const e = a.rng,
    t = (s, i, l = 200, u = 200) => {
      const c = [aa(s, i), aa(s + 1, i), aa(s, i + 1), aa(s + 1, i + 1)].map((f) => go[f]);
      return VC(a, (c[0][0] + c[1][0] + c[2][0] + c[3][0]) / 4, (c[0][1] + c[1][1] + c[2][1] + c[3][1]) / 4, l, u, 0);
    },
    n = (s, i = 7) => ({ x0: s.x0 - i, z0: s.z0 - i, x1: s.x1 + i, z1: s.z1 + i }),
    r = (s, i, l, u = 8) => {
      const c = n(s);
      (Yn(a, c.x0, c.z0, c.x1, c.z1), Je(a, c.x0, c.z0, c.x1, c.z1, i, M0, u, 0.95), Dt(a, c.x0, c.z0, c.x1, c.z1, l));
    };
  for (let s = 0; s < 3; s++)
    for (let i = 0; i < 6; i++) {
      const l = n(t(s, i), 9);
      Je(a, l.x0, l.z0, l.x1, l.z1, [11775650, 11183772, 12103840][(s + i) % 3], 0.0135, 14, 0.96);
    }
  for (let s = 0; s < 3; s++)
    for (let i = 0; i < 6; i++) {
      if (i === 2 || (i === 3 && s > 0) || (i === 4 && s === 1) || (i === 5 && s === 2)) continue;
      const { cx: l, cz: u } = t(s, i),
        c = 17,
        f = i % 2 ? 10 : 12;
      (Yn(a, l - c, u - f, l + c, u + f),
        Je(a, l - c, u - f, l + c, u + f, 13617336, M0, 5, 0.94),
        Dt(a, l - c, u - f, l + c, u + f, "#b7bfa8"),
        zo(a, l, u, 3),
        Je(a, l - c + 1, u - f + 1, l - 6, u + f - 1, 6192199, 0.034),
        Je(a, l + 6, u - f + 1, l + c - 1, u + f - 1, 6192199, 0.034));
      for (const d of [-1, 1]) {
        for (const m of [-1, 1]) (wn(a, l + d * 13, u + m * 5.4, 0.95), Sa(a, l + d * 5, u + m * (f - 1.4), 3095108));
        (Wa(a, l + d * 4.6, u, (d * Math.PI) / -2), ga(a, l + d * 9, u, s + i), S0(a, l + d * 9.4, u + d * 5, 0.4));
      }
      At(a, l, u).people(5, -5, 5, -f + 1, f - 1);
    }
  for (let s = 0; s < 3; s++) {
    const i = t(s, 2),
      { cx: l, cz: u, w: c } = i;
    (r(i, 14603974, "#c8b89a", 6),
      Je(a, i.x0 + 8, u - 5, l - 7, u + 5, 6192199, 0.036),
      Je(a, l + 7, u - 5, i.x1 - 8, u + 5, 6192199, 0.036),
      Dt(a, i.x0 + 6, u - 5, i.x1 - 6, u + 5, "#69a34d"));
    for (const f of [-1, 1])
      for (let d = 0; d < 4; d++) {
        const m = (c - 14) / 4,
          g = i.x0 + 7 + m * (d + 0.5) + (d > 1 ? 1.6 : -1.6),
          x = f > 0 ? i.z1 - 8 : i.z0 + 8,
          y = f > 0 ? Math.PI : 0,
          v = 13,
          _ = In(a, g, x, y),
          S = ((pt.cat = 3), Bv("cafe", _, m - 1.2, v, 1));
        Da(a, g, x, y, 0, 0, (m - 1.2) / 2, v / 2, S, "#d9cbb0");
        const R = It(g, x, y, (d % 2 ? 1 : -1) * m * 0.16, 10.4),
          T = [14964526, 3049131, 16166445, 3960391][(d + s + (f > 0 ? 1 : 0)) % 4];
        ($r(a, "umb" + T, R.x, 0, R.z, 0, 1, (P) => {
          (P.cylinder(0, 0, 0, 0.05, 0.05, 2.7, 5, 5592405), P.cylinder(0, 0.7, 0, 0.7, 0.7, 0.07, 10, 15986144));
          for (let L = 0; L < 8; L++) {
            const I = (U) => [Math.cos((U / 4) * Math.PI) * 1.7, 2.5, Math.sin((U / 4) * Math.PI) * 1.7];
            (P.tri([0, 3.1, 0], I(L + 1), I(L), L % 2 ? T : 16777215), P.tri([0, 3.05, 0], I(L), I(L + 1), 14209732));
          }
          for (const L of [-1.15, 1.15])
            (P.box(L, 0.44, 0, 0.45, 0.07, 0.45, 4016210, N),
              P.box(L * 1.18, 0.75, 0, 0.06, 0.6, 0.45, 4016210, N),
              P.box(L, 0.2, 0, 0.06, 0.4, 0.06, 4016210, ke));
        }),
          a.colliders.circle(R.x, R.z, 0.7, 1),
          a.npcs.push({ x: R.x + 2.1, z: R.z, y: 0.03, yaw: -Math.PI / 2 }, { x: R.x - 2.1, z: R.z, y: 0.03, yaw: Math.PI / 2 }));
      }
    for (let f = i.x0 + 12; f < i.x1 - 8; f += 11)
      Math.abs(f - l) > 8 &&
        (wn(a, f, u - 3, 0.95),
        wn(a, f + 4, u + 3, 0.8),
        Wa(a, f + 2, u - 6.2, Math.PI),
        Sa(a, f - 3, u + 6.4, 3095108),
        ga(a, f + 5, u - 0.4, s));
    if (s === 1) (zo(a, l, u, 5), $s(a, l, i.z0 + 4, 0, 11, 6.6, "highst", 3095108), $s(a, l, i.z1 - 4, 0, 11, 6.6, "highst", 3095108));
    else {
      const f = a.chunks.at(l, u).solid.frame(l, 0, u, 0.6);
      if ((f.box(0, 0.4, 0, 5, 0.8, 5, 4016210, N), a.colliders.box(l, u, 2.5, 2.5, 0.6, 6), s === 0))
        for (let d = 0; d < 7; d++) {
          const m = (g, x, y) => [Math.cos(g) * x, y, Math.sin(g) * x];
          f.beam(m(d * 0.9, 1.6, 0.8), m(d * 0.9 + 1.7, 1.4, 6.5), 0.34, [14964526, 16166445, 3049131][d % 3]);
        }
      else
        (f.blob(0, 2.6, 0, 1.7, 1.9, 12597547, 10),
          f.blob(0, 5.3, 0, 1, 1.1, 16044095, 9),
          f.beam([-2.6, 4.4, 0], [2.6, 3.2, 0], 0.4, 3049131));
    }
    At(a, l, u).people(16, -c / 2 + 8, c / 2 - 8, -11, 11);
  }
  {
    const s = t(1, 2);
    _t(a, s.cx, s.cz, "BGC High Street", "🛍");
  }
  {
    const s = t(1, 3),
      { cx: i, cz: l } = s,
      u = [
        [i, s.z0 - 3],
        [i, s.z1 + 3],
        [s.x0 - 3, l],
        [s.x1 + 3, l],
      ];
    (r(s, 6192199, "#5f9a45", 10),
      Je(a, i - 2.5, s.z0 - 6, i + 2.5, s.z1 + 6, 14274749, 0.036),
      Je(a, s.x0 - 6, l - 2.5, s.x1 + 6, l + 2.5, 14274749, 0.038));
    for (const [c, f, d, m] of [
      [s.x0 + 5, s.z0 + 5, s.x1 - 5, s.z0 + 7.4],
      [s.x0 + 5, s.z1 - 7.4, s.x1 - 5, s.z1 - 5],
      [s.x0 + 5, s.z0 + 5, s.x0 + 7.4, s.z1 - 5],
      [s.x1 - 7.4, s.z0 + 5, s.x1 - 5, s.z1 - 5],
    ])
      Je(a, c, f, d, m, 13482394, 0.034, 9, 0.96);
    (gr(a.chunks.at(i, l).solid.frame(i, 0, l, 0), 0, 0.062, 0, 13, 15129798, 32), zo(a, i, l, 6), Uu(a, n(s, 9), "black", u, 5));
    for (const [c, f, d] of u.map(([m, g], x) => [m, g, x < 2 ? 0 : Math.PI / 2]))
      for (const m of [-1, 1]) {
        const g = It(c, f, d, m * 5.4, 0);
        At(a, g.x, g.z).g.box(0, 1.5, 0, 0.9, 3, 0.9, 9075552, N);
      }
    (Tf(a, i - 24, l - 22), S0(a, i + 20, l + 18, 0.3), S0(a, i + 27, l + 21, 1.1), S0(a, i + 19, l + 26, 0.8));
    for (let c = 0; c < 40; c++) {
      const f = e.range(s.x0 + 2, s.x1 - 2),
        d = e.range(s.z0 + 2, s.z1 - 2);
      Math.hypot(f - i, d - l) > 16 &&
        Math.abs(f - i) > 4.4 &&
        Math.abs(d - l) > 4.4 &&
        Math.min(f - s.x0, s.x1 - f, d - s.z0, s.z1 - d) > 9.4 &&
        !a.colliders.resolve(f, d, 2.6, 0.2, 3).hit &&
        wn(a, f, d, e.range(0.9, 1.35));
    }
    for (let c = 0; c < 8; c++) {
      const f = (c / 8) * Math.PI * 2 + 0.39,
        d = Math.cos(f),
        m = Math.sin(f);
      (Wa(a, i + d * 11, l + m * 11, Math.atan2(-d, -m)),
        Sa(a, i + Math.cos(f + 0.39) * 13.4, l + Math.sin(f + 0.39) * 13.4, 3095108),
        ga(a, i + d * 16.4, l + m * 16.4, c));
    }
    (At(a, i, l).people(20, -34, 34, -32, 32), _t(a, i, l, "Bonifacio Central Park", "🌳"));
  }
  {
    const s = t(2, 3),
      { cx: i, cz: l } = s,
      u = At(a, i, l + 4, Math.PI),
      c = u.g;
    r(s, 13948888, "#b9c4cc", 9);
    for (const [g, x, y, v, _] of [
      [0, 0, 18, 15, 13095898],
      [-18, 5, 11, 10, 9418694],
      [18, 4, 12, 11, 11060665],
      [3, -13, 11, 9, 14736591],
    ]) {
      (qr(c, g, 0, x, y, v, _, 22), u.post(g, x, y * 0.93, v));
      for (let S = 0; S < 12; S++) {
        const R = (S / 12) * Math.PI * 2,
          T = (P) => [
            g + Math.cos(R) * Math.cos((P * Math.PI) / 2) * (y + 0.1),
            Math.sin((P * Math.PI) / 2) * (v + 0.12),
            x + Math.sin(R) * Math.cos((P * Math.PI) / 2) * (y + 0.1),
          ];
        for (let P = 0; P < 5; P++) c.beam(T(P / 5), T((P + 1) / 5), 0.22, 16119800);
      }
    }
    (c.box(0, 2.6, 18.5, 13, 5.2, 5, 947344, N),
      kn(u, "mind", 5.4, 21.1, 13),
      u.glass.quad([-5.5, 0.1, 21.05], [5.5, 0.1, 21.05], [5.5, 4.4, 21.05], [-5.5, 4.4, 21.05], 10476784),
      u.block(0, 18.5, 13, 5, 5.2, null));
    const f = u.spot(-22, 24),
      d = a.chunks.at(f.x, f.z).solid.frame(f.x, 0, f.z, 0.5),
      m = 9067068;
    (d.beam([0, 0, 0], [0, 4, 0.6], 0.9, m),
      d.beam([0, 4, 0.6], [0, 7.4, 2.4], 0.55, m),
      d.box(0, 7.7, 3, 0.8, 0.8, 1.7, m, N),
      d.beam([0, 3.4, 0], [0, 2.6, -4.6], 0.6, m));
    for (const g of [-30, -12, 12, 30]) {
      const x = u.spot(g, 29);
      (ga(a, x.x, x.z, 2), wn(a, u.spot(g + 5, 29).x, x.z, 0.9));
    }
    (a.colliders.circle(f.x, f.z, 1.2, 4), u.people(10, -16, 16, 23, 27), _t(a, i, l, "Museo ng Isip", "🔬"));
  }
  {
    const s = t(1, 4),
      { cx: i, cz: l } = s,
      u = Math.min(70, s.w - 16),
      c = Math.min(56, s.d - 18),
      f = In(a, i, l, 0),
      d = At(a, i, l, 0),
      m = d.g;
    (r(s, 13814975, "#b8b2c9"),
      (pt.cat = 7),
      Le(f.facade, u, c, 0, 1, 5.4, 4.4, (g, x, y, v) => (Math.abs(y - v / 2) < 2.2 ? G.LOBBY : G.SHOP_GLASS), 16777215),
      Le(f.facade, u, c, 5.4, 4, 4.4, 4.4, (g, x, y) => ((y + g) % 3 ? G.MALL : G.BAND_LIT), 15331058),
      m.box(0, 23.4, 0, u + 1, 0.8, c + 1, 16119800, N),
      d.ground(u - 6, c - 6, 6192199, 23.84));
    for (const g of [-1, 1]) {
      for (let x = -3; x <= 3; x++) Math.abs(x) > 0 && m.box((x * u) / 7, 14.2, g * (c / 2 + 0.5), 0.9, 17.6, 1.1, 16119800, N);
      (m.box(g * (u / 2 + 0.5), 14.2, 0, 1.1, 17.6, c * 0.5, 12175314, N),
        m.box(0, 9.7, g * (c / 2 + 0.4), u * 0.9, 0.5, 0.9, 9406136, N),
        m.box(0, 5.5, g * (c / 2 + 1.8), u * 0.5, 0.4, 3.6, 2042167, N),
        [-0.22, 0.22].forEach(
          (x) => (m.box(x * u, 2.7, g * (c / 2 + 3.2), 0.4, 5.4, 0.4, 16119800, ke), d.post(x * u, g * (c / 2 + 3.2), 0.3, 5)),
        ));
    }
    (qr(m, -14, 23.8, 0, 12, 9, 16052712, 20), ws(m, -14, 32.6, 0, 3, 14267482));
    for (let g = 0; g < 9; g++) m.blob(e.range(4, u / 2 - 5), 25, e.range(-c / 2 + 5, c / 2 - 5), 1.8, 1.6, 5079608, 6);
    for (const g of [0, Math.PI]) kn(At(a, i, l, g), "mall", 13, c / 2 + 1.1, 26);
    for (let g = -u / 2; g <= u / 2; g += u / 6)
      for (const x of [-1, 1]) Math.abs(g) > 14 && (ga(a, i + g, l + x * (c / 2 + 6.6), 1), wn(a, i + g + 4, l + x * (c / 2 + 6.6), 0.8));
    (Da(a, i, l, 0, 0, 0, u / 2, c / 2, 24, "#8f86b8"), d.people(12, -20, 20, c / 2 + 2, c / 2 + 6), _t(a, i, l, "Aura Sky Mall", "🛍"));
  }
  {
    const s = t(2, 5),
      { cx: i, cz: l } = s,
      u = At(a, i, l, 0);
    r(s, 13814975, "#c4d6d8");
    for (const [c, f, d, m, g] of [
      [0, -20, 62, 24, 9],
      [-20, 12, 22, 38, 7],
    ]) {
      const x = u.spot(c, f),
        y = In(a, x.x, x.z, 0);
      ((pt.cat = 9),
        Le(y.facade, d, m, 0, 1, 4.6, 4, (_, S, R, T) => (Math.abs(R - T / 2) < 2 ? G.LOBBY : G.SHOP_GLASS), 16777215),
        Le(y.facade, d, m, 4.6, g, 3.5, 3.6, (_, S, R) => (R % 3 ? rn(y, G.WIN_SLIDE, 0.4) : rn(y, G.CURTAIN_BLUE, 0.4)), 16185592));
      const v = y.solid;
      for (let _ = 0; _ <= 8; _++)
        for (const S of [-1, 1]) v.box(-d / 2 + (d * _) / 8, 4.6 + g * 1.75, S * (m / 2 + 0.2), 0.4, g * 3.5, 0.5, 14673898, ke);
      for (let _ = 1; _ < g; _ += 2) v.box(0, 4.6 + _ * 3.5, 0, d + 0.7, 0.3, m + 0.7, 14673898, ke);
      (hr(y, d, m, 4.6 + g * 3.5, 16185592, 1.2), Da(a, x.x, x.z, 0, 0, 0, d / 2, m / 2, 40, "#e3eef0"));
    }
    (u.g.box(12, 4.7, -5, 18, 0.5, 6, 12131356, N),
      u.g.box(4, 2.3, -2.6, 0.4, 4.6, 0.4, 16119800, ke),
      u.g.box(20, 2.3, -2.6, 0.4, 4.6, 0.4, 16119800, ke),
      kn(u, "stluke", 27, -7.4, 24, 12),
      _t(a, i, l, "St. Lukas Medical Center", "🏥"),
      u.park("suv", 20, 14, 0.4),
      u.park("sedan", 26, 20, 0.4),
      u.people(8, 4, 28, 2, 26));
    for (const [c, f] of [
      [4, 26],
      [14, 28],
      [24, 28],
      [32, 6],
    ])
      (wn(a, i + c, l + f, 0.9), ga(a, i + c - 4, l + f, 3));
    a.services.push({ kind: "hospital", name: "St. Lukas Medical Center", x: i + 14, z: l + 6, yaw: 0 });
  }
  {
    (Yn(a, 832, 8, 856, 34), Je(a, 832, 8, 856, 34, 6192199, M0, 8, 0.95), Dt(a, 832, 8, 856, 34, "#5f9a45"));
    const s = At(a, 840, 22, -Math.PI / 2);
    (s.g.box(0, 1.2, 0, 14, 2.5, 1.2, 1120295, N),
      kn(s, "bgc", 0.2, 0.65, 13.6),
      kn(s, "bgc", 0.2, -0.65, 13.6, 0, Math.PI),
      s.block(0, 0, 14, 1.2, 2.4, null));
    for (const i of [11, 18, 25, 32]) (wn(a, 851, i, 1), ga(a, 845.6, i - 1, 1));
  }
  {
    const s = At(a, 842, 112, -Math.PI / 2),
      i = s.g,
      l = 12094010;
    (Yn(a, 812, 86, 870, 138),
      Je(a, 812, 86, 870, 138, 15064264, 0.03),
      Dt(a, 814, 88, 868, 136, "#e5dcc8"),
      i.box(0, 2, 0, 24, 4, 18, 15986662, N),
      i.box(0, 4.2, 0, 26, 0.5, 20, 14267482, N));
    for (let u = -4; u <= 4; u++) i.cylinder(u * 2.7, 0, 9.5, 0.42, 0.36, 4, 10, 16777215);
    for (const u of [-1, 0, 1]) (i.box(u * 7, 1.6, 9.06, 2.6, 3.2, 0.12, 5912607, N), i.box(u * 7, 3.4, 9.1, 3, 0.35, 0.2, 14267482, N));
    (i.cylinder(0, 4.4, 0, 3.2, 2.2, 3, 12, 15064264),
      i.cylinder(0, 7.4, 0, 2.5, 1.2, 1.2, 12, l),
      i.cylinder(0, 7.4, 0, 1.9, 0.9, 6, 12, l),
      i.blob(0, 14.4, 0, 0.85, 1, l, 9));
    for (const u of [-1, 1]) i.beam([u * 0.7, 12.4, 0.2], [u * 3.4, 10.7, 2], 0.5, l);
    (i.cylinder(0, 15.1, 0, 1, 1.25, 0.4, 10, 15780970),
      kn(s, "shrine", 4.5, 10.1, 12),
      s.block(0, 0, 25, 20, 10, "#d9b45a"),
      s.people(8, -10, 10, 12, 20),
      _t(a, 842, 112, "EDBA Shrine", "🕊"),
      Uu(a, { x0: 808, z0: 86, x1: 872, z1: 138 }, "white", [[814, 112]], 9));
    for (const u of [91, 133]) for (const c of [820, 830, 840, 850, 860]) c % 20 ? ja(a, c, u) : ga(a, c, u, 1);
  }
  _t(a, 1035, 20, "Bonifacio Global Center", "🏙");
  for (const s of a.graph.edges)
    if (s.type === "parkway")
      for (let i = s.trimA + 10, l = 0; i < s.poly.length - s.trimB - 8; i += 13, l++)
        for (const u of [-1, 1]) {
          const c = s.poly.point(i, u * (s.spec.half + 1));
          a.colliders.resolve(c.x, c.z, 0.8, 0.2, 3).hit ||
            a.raster.get(c.x, c.z) === fr ||
            (l % 2
              ? Sa(a, c.x, c.z, 3095108)
              : ($r(a, "planter", c.x, 0, c.z, 0, 1, (f) => f.box(0, 0.32, 0, 1.3, 0.34, 1.3, 9146258, N)), wn(a, c.x, c.z, 0.72)));
        }
}
function Af(a, e, t, n, r, s, i, l, u, c = {}) {
  const f = At(a, e, t, n),
    d = In(a, e, t, n),
    m = f.g,
    g = 1.4 + i * 4.4,
    x = c.pw ?? r * 0.42,
    y = Math.max(4, Math.round(x / 3.6)),
    v = s / 2 + 4.6,
    _ = x / 2 + 1.6;
  (m.box(0, 0.7, 0, r + 1.6, 1.4, s + 1.6, we(l, 0.86), N),
    (pt.cat = /nat|hist/.test(u) ? 5 : 6),
    Le(d.facade, r, s, 1.4, i, 4.4, 3.8, () => rn(d, G.ARTDECO, 0.35), l),
    m.box(0, g + 0.5, 0, r + 1.4, 1, s + 1.4, we(l, 1.03), N),
    m.box(0, g + 1.5, 0, r, 1, s, we(l, 0.95), N),
    f.steps(x + 3, v + 1.2, 1.4, 5, we(l, 0.92)),
    m.box(0, 0.7, s / 2 + 2.8, x + 2, 1.4, 6.6, we(l, 0.9), N));
  for (let T = 0; T <= y; T++) {
    const P = -x / 2 + (x * T) / y;
    (m.cylinder(P, 1.4, v, 0.72, 0.6, g - 2.4, 12, 16447210), m.box(P, g - 0.8, v, 1.7, 0.5, 1.7, 16447210, N), f.post(P, v, 0.7, g));
  }
  (m.box(0, g + 0.2, s / 2 + 2.9, x + 2.6, 1.6, 6.4, we(l, 1.03), N),
    m.tri([-_, g + 1, v + 1.6], [_, g + 1, v + 1.6], [0, g + 5, v + 1.6], we(l, 0.97)),
    m.quad([_, g + 1, v + 1.6], [_, g + 1, 0], [0, g + 5, 0], [0, g + 5, v + 1.6], 10181180),
    m.quad([-_, g + 1, 0], [-_, g + 1, v + 1.6], [0, g + 5, v + 1.6], [0, g + 5, 0], 10181180),
    m.blob(0, g + 2.3, v + 1.7, 1, 1, 14267482, 8));
  const S = Math.min(x, 16);
  (kn(f, u, g + 0.2 - (S * 0.15) / 2, s / 2 + 6.2, S), f.block(0, 0, r + 1.4, s + 1.4, g + 2, c.map ?? "#cbbf9d"));
  for (let T = 0; T < 5; T++) {
    const P = f.spot(0, v + 1.2 + 0.36 * (T + 0.5));
    a.walkables.push({ x: P.x, z: P.z, hw: x / 2 + 1.5, hl: 0.24, yaw: n, y0: 1.4 - T * 0.28, y1: 1.4 - T * 0.28 });
  }
  const R = f.spot(0, s / 2 + 3.6);
  return (a.walkables.push({ x: R.x, z: R.z, hw: x / 2 + 1, hl: 2.4, yaw: n, y0: 1.4, y1: 1.4 }), { k: f, h: g });
}
function Fv(a, e, t, n, r) {
  const { w: s, d: i, h: l, col: u, roof: c = 9063218, trim: f = 14273446 } = r,
    d = At(a, e, t, n),
    m = In(a, e, t, n),
    g = (v, _) => Math.abs(v - (_ - 1) / 2);
  (Le(
    m.facade,
    s,
    i,
    0,
    3,
    l / 3,
    3.4,
    (v, _, S, R) =>
      _ === 0 && v === 0 && g(S, R) <= 1
        ? g(S, R) < 0.6
          ? G.CHURCH_DOOR
          : G.STONE_DOOR
        : _ !== 2 && v >= 1
          ? G.CHURCH_WINDOW
          : G.CHURCH_WALL,
    u,
  ),
    m.roof.frame(e, 0, t, n + Math.PI / 2).gableRoof(0, l, 0, i - 1, s, 4.6, 0.4, c, we(u, 0.9)));
  let x = d.g;
  for (const v of [l / 3, (l * 2) / 3, l]) x.box(0, v, i / 2 + 0.2, s + 0.6, 0.45, 0.7, f, N);
  for (const v of [-0.46, -0.24, 0.24, 0.46]) x.cylinder(v * s, 0, i / 2 + 0.45, 0.5, 0.42, l, 8, f);
  (x.box(0, l + 1.6, i / 2 + 0.1, s * 0.7, 3.2, 0.7, we(u, 0.97), N),
    x.box(0, l + 4.2, i / 2 + 0.1, s * 0.4, 2, 0.7, we(u, 0.97), N),
    ws(x, 0, l + 5.2, i / 2 + 0.1, 2.6),
    d.block(0, 0, s, i, l + 4, "#c9b58a"));
  for (const v of r.towers ?? []) {
    const _ = v * (s / 2 + 2.9),
      S = i / 2 - 3,
      R = d.spot(_, S),
      T = In(a, R.x, R.z, n);
    (Le(T.facade, 5.8, 5.8, 0, 4, (l + 2) / 4, 2.9, (L, I) => (I !== 2 && L ? G.CHURCH_WINDOW : G.CHURCH_WALL), u), (x = d.g));
    let P = l + 2;
    for (const L of [5, 4]) {
      x.box(_, P + 0.2, S, L + 1, 0.4, L + 1, f, N);
      for (const I of [-1, 1]) for (const U of [-1, 1]) x.box(_ + I * L * 0.4, P + 2, S + U * L * 0.4, 0.9, 3.8, 0.9, u);
      (x.blob(_, P + 2, S, 0.8, 0.9, 7035690, 7), (P += 4));
    }
    (x.box(_, P + 0.2, S, 5, 0.4, 5, f, N),
      qr(x, _, P + 0.4, S, 2.2, 2.6, c, 10),
      ws(x, _, P + 2.8, S, 2),
      d.block(_, S, 5.8, 5.8, 26, "#c9b58a"));
  }
  const y = -i * 0.22;
  return (
    r.dome &&
      (x.cylinder(0, l + 1.5, y, 5.4, 5.2, 4.4, 16, u),
      qr(x, 0, l + 5.9, y, 5.6, 5, 6131579, 16),
      x.cylinder(0, l + 10.8, y, 1, 0.8, 1.8, 8, f),
      ws(x, 0, l + 12.4, y, 2.6)),
    d
  );
}
function QC(a) {
  pt.cat = 0;
  const e = a.rng,
    t = -588,
    r = 836,
    s = 1042;
  kmIntraGround(a);
  kmIntraWalls(a);
  /* stairs up to the wall walk */
  kf(a, -350, 845.6, -Math.PI / 2, 18);
  kf(a, -250.2, 892, Math.PI, 18);
  kf(a, -455, 1042, Math.PI / 2, 18);
  kf(a, -597.8, 976, 0, 18);
  {
    const x = t + 5,
      y = r + 5,
      v = -514,
      _ = 928;
    (Yn(a, x, y, v, _),
      Je(a, x, y, v, _, 6454347, M0, 9, 0.95),
      Dt(a, x, y, v, _, "#6b9a4e"),
      Je(a, -546, y, -540, _, 13483935, 0.036),
      Je(a, x + 4, 882, v + 3, 888, 13483935, 0.038),
      Gu(a, -560, 885, Math.PI / 2, 6, "fort"),
      Og(a, -560, 849, -560, 877.4, 5, 3),
      Og(a, -560, 892.6, -560, 924, 5, 3));
    const S = In(a, -574, 908, Math.PI / 2);
    (Le(S.facade, 17, 9, 0, 1, 3.4, 2.8, (T, P, L) => (P === 0 && L === 3 ? G.STONE_DOOR : G.STONE_WINDOW), 16777215),
      Le(S.facade, 17.8, 9.8, 3.4, 1, 3, 2.8, () => rn(S, G.CAPIZ, 0.5), 15260864),
      S.roof.hipRoof(0, 6.4, 0, 17.8, 9.8, 2.6, 0.6, 10177076),
      Da(a, -574, 908, Math.PI / 2, 0, 0, 9, 5, 8, "#b08a5e"),
      zo(a, -530, 866, 3.6));
    for (const [T, P] of [
      [-552, 850],
      [-524, 850],
      [-520, 872],
      [-552, 900],
      [-530, 902],
      [-521, 914],
      [-572, 858],
      [-576, 872],
    ])
      wn(a, T, P, e.range(0.9, 1.3));
    for (const T of [856, 876, 896, 916]) (Sa(a, -548, T, 2829099), Wa(a, -538, T, -Math.PI / 2));
    (At(a, -533, 885).people(14, -18, 14, -30, 34), _t(a, -548, 885, "Fuerza de Santiago", "🏰"));
    const R = a.chunks.at(-574, 885).solid.frame(-574, 0, 885, Math.PI / 2);
    (R.box(0, 0.9, 0, 2.4, 1.8, 2.4, 14273446, N),
      R.cylinder(0, 1.8, 0, 0.42, 0.34, 1.6, 8, 5917226),
      R.blob(0, 3.75, 0, 0.3, 0.34, 5917226, 7),
      a.colliders.circle(-574, 885, 1.6, 4));
  }
  const m = (x, y, v, _, S, R) => (Yn(a, x, y, v, _), Je(a, x, y, v, _, S, M0, 5.4, 0.93), Dt(a, x, y, v, _, R));
  {
    m(-495, 886, -408, 940, 13286815, "#c9b893");
    const x = Fv(a, -470, 912.5, Math.PI / 2, { w: 22, d: 40, h: 16, col: 14207396, towers: [1], dome: !0 });
    (kn(x, "mcath", 17.2, 20.55, 12),
      x.people(12, -10, 10, 23, 30),
      zo(a, -427, 912.5, 4.2),
      _t(a, -470, 912, "Katedral ng Maynila", "⛪"));
    for (const y of [-442, -430, -418])
      for (const v of [895, 930]) (wn(a, y, v, 0.9), Sa(a, y + 2.6, v, 2829099), ga(a, y - 3.4, v, y & 3));
    Uu(a, { x0: -497, z0: 884, x1: -444, z1: 942 }, "black", [[-470, 888]], 4);
    for (const y of [-434, -420]) (Wa(a, y, 905, 0), Wa(a, y, 920, Math.PI));
    At(a, -428, 912).people(16, -12, 12, -14, 14);
  }
  (m(-398, 887, -314, 938, 13286815, "#c9b893"),
    Af(a, -355, 919, Math.PI, 58, 20, 2, 15787724, "ayun", { map: "#d9c79c", pw: 26 }),
    _t(a, -355, 916, "Ayuntamiento", "🏛"));
  for (const x of [-386, -376, -334, -324]) (wn(a, x, 899, 0.85), ga(a, x + 5, 899.5, 1), Wa(a, x, 903.4, Math.PI));
  const g = (x, y, v, _, S, R, T) => {
    const P = In(a, x, y, S);
    (Le(P.facade, v, _, 0, 1, 3.5, 2.9, (L, I, U, E) => (I === 0 && U === Math.floor(E / 2) ? G.STONE_DOOR : G.STONE_WINDOW), 16777215),
      Le(P.facade, v + 0.8, _ + 0.8, 3.5, 1, 3.2, 2.7, () => rn(P, G.CAPIZ, 0.45), R),
      P.solid.box(0, 3.55, 0, v + 1, 0.24, _ + 1, 5912607, N),
      P.roof.hipRoof(0, 6.7, 0, v + 0.8, _ + 0.8, 2.5, 0.7, 10702643),
      Da(a, x, y, S, 0, 0, v / 2, _ / 2, 9, T));
  };
  {
    m(-495, 949, -400, 996, 12562577, "#c0a97c");
    const x = Fv(a, -432, 966, Math.PI / 2, { w: 18, d: 34, h: 13, col: 15126426, towers: [-1], roof: 10177076 });
    (x.name("baroque", 14, 17.55, 10),
      Je(a, -480, 962, -460, 978, 6192199, 0.038),
      zo(a, -470, 970, 2.2),
      g(-469, 957.6, 34, 6.4, 0, 15720632, "#b08a5e"),
      g(-469, 983.4, 34, 6.4, Math.PI, 15720632, "#b08a5e"),
      g(-484.6, 970.5, 17, 6, Math.PI / 2, 15720632, "#b08a5e"),
      x.people(8, -8, 8, 19, 22),
      _t(a, -440, 966, "Simbahan ng San Agustin", "⛪"));
  }
  {
    m(-396, 945, -314, 996, 12562577, "#c0a97c");
    for (const [x, y, v, _, S] of [
      [-374, 954, 28, 10, Math.PI],
      [-340, 954, 28, 10, Math.PI],
      [-382.6, 972, 16, 9, -Math.PI / 2],
      [-328.6, 972, 16, 9, Math.PI / 2],
      [-355, 982, 34, 9, 0],
    ])
      g(x, y, v, _, S, e.pick([16777215, 15982516, 14280918]), "#b0703e");
    (kn(At(a, -374, 954, Math.PI), "casa", 3, 5.85, 8),
      zo(a, -355, 968, 2.4),
      _t(a, -355, 966, "Casa Maynila Museum", "🏛"),
      At(a, -355, 968).people(8, -14, 14, -6, 6));
  }
  {
    const x = a.chunks.at(-543, 1006).solid.frame(-543, 0, 1006, 0);
    (Yn(a, t + 5, 976, -511, s - 5),
      Je(a, t + 7, 976, -511, s - 5, 6454347, M0, 9, 0.95),
      Dt(a, t + 5, 976, -511, s - 5, "#6b9a4e"),
      gr(x, 0, 0.038, 0, 19, 13483935, 30),
      gr(x, 0, 0.05, 0, 12.6, 6192199, 30));
    for (const [y, v] of [
      [11, 1.6],
      [6.5, 2.4],
    ])
      for (let _ = 0; _ < 26; _++) {
        if (_ % 13 < 2) continue;
        const S = (_ / 26) * Math.PI * 2,
          R = { x: -543 + Math.cos(S) * y, z: 1006 + Math.sin(S) * y };
        (a.chunks
          .at(-543, 1006)
          .solid.frame(R.x, 0, R.z, -S)
          .box(0, v / 2, 0, 1.2, v, (y * Math.PI * 2) / 25, _ % 2 ? 9404776 : 9931378, N),
          a.colliders.box(R.x, R.z, 0.6, (y * Math.PI) / 25, -S, v));
      }
    for (let y = 0; y < 9; y++) wn(a, -543 + Math.cos(y * 0.7 + 0.3) * 16, 1006 + Math.sin(y * 0.7 + 0.3) * 16, 0.8);
    (At(a, -543, 1006).people(8, -16, 16, -16, 16), _t(a, -543, 1006, "Baluarte de San Diego", "🏰"));
  }
  {
    /* bahay-na-bato rows lining the inner streets, with gardens behind them */
    const tints = [15720632, 15982516, 14280918, 15262920, 16053480, 14803140],
      roofs = "#a4643c";
    const house = (x, z, w, d, yaw) => g(x, z, w, d, yaw, e.pick(tints), roofs);
    for (const x of [-480, -462, -442, -423]) house(x, 865, 15, 10, 0);
    for (const x of [-378, -357, -337]) house(x, 866, 16, 10, 0);
    house(-317, 867, 12, 9, 0);
    for (const x of [-480, -460, -440, -421]) house(x, 1019, 16, 10, Math.PI);
    for (const x of [-379, -358, -337, -316]) house(x, 1019, 17, 10, Math.PI);
    for (const z of [866, 884, 902, 920, 975, 993]) house(-288, z, 14, 10, -Math.PI / 2);
    for (const [x, z] of [[-264, 866], [-266, 893], [-263, 920], [-266, 975], [-264, 1002], [-285, 1022], [-270, 1028]])
      wn(a, x, z, e.range(0.85, 1.15));
    for (const x of [-488, -470, -452, -432, -414, -386, -366, -346, -324]) {
      wn(a, x, 851, e.range(0.8, 1.05));
      wn(a, x + 3, 1034, e.range(0.8, 1.05));
    }
    for (const [x, z] of [[-585, 962], [-566, 968], [-548, 962], [-528, 966], [-585, 944], [-518, 1022], [-520, 1036]])
      wn(a, x, z, e.range(0.9, 1.2));
    for (const x of [-486, -466, -446, -426, -386, -366, -346, -326]) {
      Sa(a, x, 875.5, 2829099);
      Sa(a, x, 1007.5, 2829099);
    }
    for (const z of [862, 882, 902, 922, 968, 988]) Sa(a, -297, z, 2829099);
    for (const [x, z] of [[-282, 935], [-270, 960]]) zo(a, x, z, 2);
    At(a, -440, 870).people(6, -30, 30, 5, 8);
    At(a, -356, 1006).people(6, -30, 30, -2, 2);
  }
  for (const [x, y, v] of [
    [-416, 903, 0],
    [-416, 921, 0],
    [-366, 894, Math.PI / 2],
    [-343, 894, -Math.PI / 2],
    [-545, 921, 0],
    [-522, 984, Math.PI / 2],
    [-411, 975, 0],
  ])
    Dg(a, x, y, v);
  _t(a, -400, 858, "Intramuros (Walled City)", "🏯");
}
/* tiled hip roof with up-turned eaves, shared by the garden pavilions */
function kmPavilionRoof(g, y, w, d, h, col) {
  g.hipRoof(0, y, 0, w, d, h, 0.9, col);
  for (const i of [-1, 1]) for (const j of [-1, 1]) g.beam([(i * w) / 2, y + 0.1, (j * d) / 2], [(i * (w + 2)) / 2, y + 0.75, (j * (d + 2)) / 2], 0.28, we(col, 0.8));
}
function kmParkHalls(a) {
  const red = 10688033, stone = 14274490, jade = 3111514, wood = 9067060;
  { /* planetarium: stepped plinth, colonnade all round, ribbed dome */
    const y = At(a, -300, 1112, 0), g = y.g, L = In(a, -300, 1112, 0);
    g.box(0, 0.3, 0, 34, 0.6, 26, 12432287, N);
    g.box(0, 0.75, 0, 31, 0.4, 23, stone, N);
    Le(L.facade, 26, 18, 0.95, 1, 3.6, 3, () => G.STONE_WINDOW, 15327952);
    for (let x = -14; x <= 14; x += 3.5) for (const z of [-10.4, 10.4]) g.cylinder(x, 0.95, z, 0.36, 0.3, 3.7, 8, 16447210);
    for (let z = -6.9; z <= 7; z += 3.46) for (const x of [-14, 14]) g.cylinder(x, 0.95, z, 0.36, 0.3, 3.7, 8, 16447210);
    g.box(0, 5, 0, 30.4, 0.7, 22.4, 15327952, N);
    g.box(0, 5.6, 0, 31.4, 0.5, 23.4, 13748402, N);
    g.cylinder(0, 5.8, 0, 11, 11, 1.6, 24, 15327952);
    for (let k = 0; k < 12; k++) {
      const q = (k / 12) * Math.PI * 2;
      g.box(Math.cos(q) * 11, 6.6, Math.sin(q) * 11, 0.7, 1.9, 0.7, 13748402, N);
    }
    qr(g, 0, 7.4, 0, 10.2, 8.4, 14673386, 24);
    for (let k = 0; k < 12; k++) {
      const q = (k / 12) * Math.PI * 2, p = (t) => [Math.cos(q) * Math.cos(t) * 10.35, 7.4 + Math.sin(t) * 8.55, Math.sin(q) * Math.cos(t) * 10.35];
      for (let s = 0; s < 5; s++) g.beam(p((s / 5) * 1.45), p(((s + 1) / 5) * 1.45), 0.22, 11115650);
    }
    g.cylinder(0, 15.7, 0, 1, 0.8, 1, 8, 12432287);
    for (let s = 0; s < 3; s++) g.box(0, 0.45 - s * 0.14, 12.8 + s * 0.6, 9, 0.28, 0.7, stone, N);
    g.box(0, 2.6, 9.1, 4.4, 3.3, 0.25, 1973067, N);
    kn(y, "planet", 4.75, 11.35, 9);
    y.block(0, 0, 31, 23, 12, "#cfd3dc");
    y.people(6, -8, 8, 14, 17);
    _t(a, -300, 1112, "Planetaryo", "🔭");
  }
  { /* Chinese garden: moon-gate wall, three tier pagoda, lotus pond */
    const y = At(a, -482, 1110, 0), g = y.g;
    $s(a, -482, 1127, 0, 7, 5, "chinese", red);
    g.cylinder(0, 0, 0, 6.6, 6.6, 0.5, 8, stone);
    gr(g, 0, 0.51, 0, 6.6, stone, 8);
    let h = 0.5;
    for (let tier = 0; tier < 3; tier++) {
      const r = 4.4 - tier * 1.15, H = 3.4 - tier * 0.6;
      for (let k = 0; k < 8; k++) {
        const q = (k / 8) * Math.PI * 2, px = Math.cos(q) * r, pz = Math.sin(q) * r;
        g.cylinder(px, h, pz, 0.22, 0.22, H, 7, red);
        tier === 0 && y.post(px, pz, 0.28, 4);
      }
      g.cylinder(0, h + H - 0.45, 0, r + 0.15, r + 0.15, 0.45, 8, we(red, 0.82), !1);
      g.cylinder(0, h + H, 0, r + 1.9, r * 0.55, 1.2, 8, jade);
      for (let k = 0; k < 8; k++) {
        const q = (k / 8) * Math.PI * 2;
        g.beam([Math.cos(q) * (r + 1.6), h + H + 0.2, Math.sin(q) * (r + 1.6)], [Math.cos(q) * (r + 2.5), h + H + 0.75, Math.sin(q) * (r + 2.5)], 0.2, we(jade, 0.75));
      }
      h += H + 0.9;
    }
    g.cylinder(0, h, 0, 0.5, 0.05, 2, 8, 15780970);
    for (const s of [-1, 1]) {
      /* white garden walls with tiled caps */
      for (const [wx, wz, w, d] of [[s * 12.4, 2, 0.45, 20], [s * 8.4, -8.2, 8, 0.45]]) {
        g.box(wx, 1.2, wz, w, 2.4, d, 15855335, N);
        g.box(wx, 2.55, wz, w + 0.4, 0.3, d + 0.4, jade, N);
        y.block(wx, wz, w, d, 2.6, null);
      }
      for (let k = -1; k <= 1; k++) g.box(s * 12.4, 1.45, 2 + k * 5.5, 0.52, 1.1, 1.5, 4864544, ke);
      g.blob(s * 8.5, 0.7, 7, 1.5, 1, 10132116, 6);
      g.blob(s * 9.4, 1.4, 6.2, 0.8, 0.9, 9079434, 5);
    }
    gr(g, -8, 0.07, 1, 3.2, 3906244, 18);
    for (let k = 0; k < 7; k++) gr(g, -8 + Math.cos(k * 2.3) * 2.1, 0.09, 1 + Math.sin(k * 2.3) * 2.1, 0.45, 5079608, 7);
  }
  { /* Japanese garden: torii, raked gravel, arched bridge over the koi pond, tea house */
    const y = At(a, -400, 1112, 0), g = y.g, L = In(a, -400, 1102, 0);
    $s(a, -400, 1127, 0, 7, 5, "japan", 8004144);
    gr(g, 0, 0.055, 1, 8.5, 3906244, 22);
    Dt(a, -408, 1105, -392, 1121, "#4aa3c7");
    for (let k = 0; k < 9; k++) {
      const x = -8 + k * 2, h = 0.12 + Math.cos((x / 8) * 1.4) * 1.1;
      g.box(x, h, 1, 2.1, 0.2, 2.6, 12071466, N);
      for (const z of [-0.2, 2.2]) g.box(x, h + 0.6, z, 0.14, 1.1, 0.14, 9051164, ke);
      a.walkables.push({ x: -400 + x, z: 1113, hw: 1.05, hl: 1.3, yaw: 0, y0: h + 0.1, y1: h + 0.1 });
    }
    g.box(0, 0.35, -10.5, 14, 0.7, 7.4, 10189378, N);
    Le(L.facade, 9, 4.6, 0.7, 1, 2.8, 1.5, () => G.CAPIZ, 14270090);
    for (let x = -6.6; x <= 6.7; x += 3.3) g.box(x, 2.1, -7.1, 0.2, 2.8, 0.2, wood, ke);
    kmPavilionRoof(L.roof, 3.6, 14, 8, 2.4, 4280118);
    y.block(0, -10.5, 14, 7.4, 4.5, "#6b5748");
    for (const s of [-3.4, 3.4]) g.box(s, 2.1, 10.4, 0.42, 4.2, 0.42, red, N);
    g.box(0, 4.35, 10.4, 9.2, 0.45, 0.62, red, N);
    g.box(0, 3.55, 10.4, 7.6, 0.3, 0.34, red, N);
    for (const [x, z] of [[-11, -5], [11, -5], [-12, 6], [12, 5], [0, -16]]) {
      g.cylinder(x, 0, z, 0.2, 0.12, 2, 6, 5912607);
      g.blob(x, 3, z, 1.9, 1.4, 15771839, 8);
      g.blob(x + 0.9, 2.6, z - 0.5, 1, 0.8, 16759769, 6);
    }
    for (const [x, z] of [[9.6, -9], [-9.6, 8]]) {
      g.box(x, 0.6, z, 0.5, 1.2, 0.5, 10132116, N);
      g.box(x, 1.5, z, 1, 0.6, 1, 10132116, N);
      g.cylinder(x, 1.8, z, 0.9, 0.1, 0.5, 4, 8224120);
    }
  }
  { /* orchidarium: a framed glasshouse with a clerestory, planting beds inside */
    const y = At(a, -400, 1206, 0), g = y.g, glass = y.glass, white = 16119800;
    g.box(0, 0.2, 0, 27, 0.4, 13, 12170408, N);
    for (const s of [-1, 1]) {
      for (let k = 0; k <= 8; k++) {
        const x = -12.8 + k * 3.2;
        g.box(x, 2, s * 5.6, 0.16, 3.2, 0.16, white, ke);
        g.beam([x, 3.6, s * 5.6], [x, 5.1, s * 2.2], 0.14, white);
        g.beam([x, 5.1, s * 2.2], [x, 6.3, s * 1.8], 0.14, white);
        g.beam([x, 6.3, s * 1.8], [x, 7.3, 0], 0.14, white);
      }
      for (const [h, z] of [[1, 5.6], [3.6, 5.6], [5.1, 2.2], [6.3, 1.8]]) g.box(0, h, s * z, 25.8, 0.14, 0.14, white, N);
    }
    g.box(0, 7.3, 0, 25.8, 0.18, 0.18, white, N);
    for (let k = 0; k < 8; k++) {
      const x = -12.8 + k * 3.2;
      for (const s of [-1, 1]) {
        const q = [[x, 3.6, s * 5.6], [x + 3.2, 3.6, s * 5.6], [x + 3.2, 5.1, s * 2.2], [x, 5.1, s * 2.2]],
          p = [[x, 6.3, s * 1.8], [x + 3.2, 6.3, s * 1.8], [x + 3.2, 7.3, 0], [x, 7.3, 0]];
        for (const f of [q, p]) glass.quad(...(s > 0 ? f : [...f].reverse()), 10470614);
      }
    }
    for (let k = 0; k < 60; k++) {
      const x = a.rng.range(-12, 12), z = (k % 2 ? 1 : -1) * a.rng.range(1.4, 4.4);
      g.blob(x, 0.75, z, 0.5, 0.55, 5079608, 5);
      g.blob(x + 0.15, 1.3, z, 0.24, 0.22, a.rng.pick([14239375, 16044095, 16777215, 11032055, 16347926]), 5);
    }
    for (const s of [-1, 1]) y.block(0, s * 5.6, 26, 0.4, 3.6, null);
    Dt(a, -413, 1200, -387, 1212, "#bcd9d4");
    _t(a, -400, 1206, "Orchidarium", "🌸");
  }
  /* open kiosks where the paths meet, with seats around them */
  for (const [x, z] of [[-600, 1112], [-600, 1208], [-520, 1198], [-262, 1198], [-190, 1190]]) {
    if (a.colliders.resolve(x + 12, z, 3.5, 0.2, 3).hit) continue;
    const y = At(a, x + 12, z, 0), g = y.g;
    g.cylinder(0, 0, 0, 3.6, 3.6, 0.45, 8, stone);
    gr(g, 0, 0.46, 0, 3.6, stone, 8);
    for (let k = 0; k < 8; k++) {
      const q = (k / 8) * Math.PI * 2;
      g.cylinder(Math.cos(q) * 3, 0.45, Math.sin(q) * 3, 0.14, 0.14, 2.9, 6, 16447210);
      y.post(Math.cos(q) * 3, Math.sin(q) * 3, 0.18, 3);
    }
    g.cylinder(0, 3.35, 0, 3.9, 0.5, 1.5, 8, 10177076);
    g.cylinder(0, 4.8, 0, 0.45, 0.05, 1, 8, 15780970);
  }
}
function tI(a) {
  pt.cat = 5;
  const e = a.rng,
    t = 223649,
    n = 16119800;
  ky(a, "Bagumbayan Boulevard");
  for (let u = 985; u < 1262; u++)
    a.raster.cells(Ut(u + 0.5) + 1, -678, u, u + 0.99, (c, f, d) => {
      const m = a.raster.data[d];
      (m === Ln || m === pa) && (a.raster.data[d] = nr);
    });
  for (let u = 1e3; u < 1262; u += 6) {
    const c = Math.max(Ut(u), Ut(u + 6)) + 1.4;
    for (let f = -712; f > c; f -= 12)
      Je(a, Math.max(c, f - 12), u, f, u + 6, Math.floor(f / 12 + u / 6) % 2 ? 14077369 : 13616560, 0.032, 12);
    Dt(a, c, u, -704, u + 6, "#d3c9b4");
  }
  {
    const u = At(a, -738, 1062, Math.PI / 2),
      c = u.g;
    (c.box(0, 1.2, 0, 44, 2.4, 14, 15327952, N), u.steps(20, 7, 2.2, 6, 13748402));
    for (let f = 0; f < 5; f++) c.box(0, 2.6 + f * 0.6, -1 - f * 1.3, 40, 1.2 + f * 1.2, 1.3, f % 2 ? 13748402 : 12892835, N);
    for (const f of [-1, 1]) (c.box(f * 20, 7, -5, 2.4, 14, 3, n, N), c.box(f * 13, 7.5, 5, 0.8, 11, 0.8, n, ke), u.flag(f * 26, 8, 14));
    (c.box(0, 13.4, 0, 46, 1.2, 17, n, N),
      c.box(0, 15, -4, 30, 2.2, 6, 8330525, N),
      kn(u, "stand", 14.1, -0.9, 12),
      u.block(0, 0, 44, 14, 13, "#e2d9c2"),
      _t(a, -738, 1062, "Luneta Grandstand", "🎪"));
  }
  {
    const u = At(a, -775, 1176, Math.PI / 2),
      c = In(a, -775, 1176, Math.PI / 2),
      f = u.g,
      d = (y) => 11 + Math.sin(y * 5.2 + 0.4) * 2.8 + y * 3;
    (Le(c.facade, 64, 40, 0, 1, 5.6, 4.6, (y, v, _) => (v === 0 && _ > 4 && _ < 9 ? G.LOBBY : G.CURTAIN_BLUE), 16777215),
      Le(c.facade, 64, 40, 5.6, 1, 4.6, 4.6, () => rn(c, G.CURTAIN_BLUE, 0.6), 14676479));
    for (let y = 0; y < 20; y++) {
      const v = y / 20,
        _ = (y + 1) / 20,
        S = -35 + v * 70,
        R = -35 + _ * 70;
      (f.quad([S, d(v), 23], [R, d(_), 23], [R, d(_), -23], [S, d(v), -23], y % 2 ? 3711953 : 2854848),
        f.quad([R, d(_) - 0.7, 23], [S, d(v) - 0.7, 23], [S, d(v) - 0.7, -23], [R, d(_) - 0.7, -23], n));
      for (const T of [-1, 1]) f.quad([S, d(v) - 0.7, T * 23], [R, d(_) - 0.7, T * 23], [R, d(_), T * 23], [S, d(v), T * 23], n);
    }
    (f.box(0, 6.2, 22.6, 26, 0.5, 5, t, N),
      kn(u, "ocean", 6.5, 25.2, 24),
      u.block(0, 0, 64, 40, 13, "#3b9ac4"),
      u.people(20, -20, 20, 24, 36),
      _t(a, -775, 1176, "Maynila Ocean Park", "🐠"));
    for (const y of [-26, 26]) {
      const v = u.spot(y, 36);
      ja(a, v.x, v.z);
    }
    const m = u.spot(-15, 41),
      g = a.chunks.at(m.x, m.z).solid.frame(m.x, 0, m.z, 0.4),
      x = 4153203;
    (g.cylinder(0, 0, 0, 1.6, 1.2, 1.6, 10, 14077369),
      g.beam([0, 1.5, 0], [0, 4, 0], 0.6, 9081755),
      Bu(
        g,
        [
          [6.4, 1.3, 4.6],
          [5, 1.9, 4.8],
          [1, 1.9, 5],
          [-4, 1, 5.4],
          [-7, 0.3, 6],
        ],
        10,
        (y, v) => (v > 0.3 && v < 0.7 ? 15134192 : x),
      ));
    for (let y = 0; y < 26; y++) g.blob(e.range(-0.9, 0.9), 6.72 + e.range(-0.12, 0.06), e.range(-1, 4.6), 0.16, 0.1, 15660278, 5);
    (g.beam([0, 6.6, 0.4], [0, 8.2, -1], 0.5, x),
      g.beam([0, 6, -6.6], [0, 8.8, -8.4], 0.36, x),
      g.beam([0, 6, -6.6], [0, 4.4, -7.8], 0.3, x));
    for (const y of [-1, 1]) g.beam([y * 1.4, 4.2, 2.6], [y * 3.8, 3.2, 1], 0.5, x);
    a.colliders.circle(m.x, m.z, 1.8, 6);
  }
  {
    const u = At(a, -762, 1110, Math.PI / 2),
      c = u.g,
      f = u.glass,
      d = 30,
      m = 3,
      g = 805486;
    u.ground(m * 2, d, g, 0.06);
    for (const x of [-1, 1]) {
      (c.box(x * 9.4, 3.4, 0, 0.8, 6.8, d, g, N), u.block(x * 9.4, 0, 0.8, d, 6.8, "#0c4a6e"), u.block(x * 3.3, 0, 0.5, d, 4.4, null));
      for (const y of [-1, 1]) (c.box(x * 6.4, 3.4, (y * d) / 2, 6.4, 6.8, 0.6, g, N), u.block(x * 6.4, (y * d) / 2, 6.4, 0.7, 6.8, null));
      ((c.tag = 120), u.ground.call({ g: c, x: 0 }, 6, d - 0.8, 1869496, 0.08, x * 6), (c.tag = 255));
      for (let y = -d / 2 + 2; y < d / 2; y += 5) {
        ((c.tag = 0), c.box(x * 6, 6.6, y, 1.6, 0.1, 0.5, 12577535, N), (c.tag = 255));
        for (let _ = 0; _ < 3; _++)
          c.blob(
            x * e.range(4.4, 8.4),
            0.4,
            y + e.range(-2, 2),
            e.range(0.4, 0.8),
            e.range(0.4, 1.3),
            e.pick([16744302, 16758861, 13073919, 6220500]),
            6,
          );
        const v = u.spot(x * 6, y);
        a.lamps.push({ x: v.x, y: 5.6, z: v.z, r: 4, floor: 0.1 });
      }
    }
    c.box(0, 6.9, 0, 19.6, 0.4, d + 0.6, t, N);
    for (const x of [-1, 1])
      (c.box(0, 5.8, (x * d) / 2, 6.6, 2.2, 0.6, g, N), kn(u, "tunnel", 5.2, x * (d / 2 + 0.4), 8.6, 0, x > 0 ? 0 : Math.PI));
    for (let x = 0; x < 10; x++) {
      const y = (v, _) => [-Math.cos((v / 10) * Math.PI) * m, Math.sin((v / 10) * Math.PI) * 4.4, _];
      f.quad(y(x, d / 2), y(x + 1, d / 2), y(x + 1, -d / 2), y(x, -d / 2), 8246268);
    }
    (_t(a, -762, 1110, "Oceanarium Tunnel", "🦈"), u.people(6, -2, 2, d / 2 + 1, d / 2 + 8));
  }
  {
    const u = a.chunks.at(-808, 1229).solid.frame(-808, 0, 1229, 0);
    (u.cylinder(0, 0, 0, 12, 12, 1.2, 26, 14077369, !1),
      gr(u, 0, 1.2, 0, 12, 15660278, 26),
      gr(u, 0, 1.25, 0, 11.2, 2854848, 26),
      a.colliders.circle(-808, 1229, 12, 1.6));
    for (let c = 0; c < 4; c++)
      for (let f = 0; f < 9; f++) {
        const d = -0.9 + (f / 8) * 1.8,
          m = 15 + c * 1.6,
          g = { x: -808 + Math.cos(d) * m, z: 1229 + Math.sin(d) * m };
        (a.chunks
          .at(-808, 1229)
          .solid.frame(g.x, 0, g.z, -d)
          .box(0, 0.35 + c * 0.4, 0, 1.6, 0.7 + c * 0.8, m * 0.24, c % 2 ? 3711953 : n, N),
          a.colliders.box(g.x, g.z, 0.8, m * 0.12, -d, 0.7 + c * 0.8),
          c && e.chance(0.5) && a.npcs.push({ x: g.x, z: g.z, y: 0.72 + c * 0.8, yaw: -Math.PI / 2 - d }));
      }
    _t(a, -808, 1229, "Dolphin Arena", "🐬");
  }
  const r = (u, c, f, d) => {
    (Je(a, u, c, f, d, 6192199, 0.04, 10, 0.95), Dt(a, u, c, f, d, "#5f9a45"));
    for (const [m, g, x, y] of [
      [u, c, f, c],
      [u, d, f, d],
      [u, c, u, d],
      [f, c, f, d],
    ])
      Lg(a, m, g, x, y);
    for (let m = u + 5; m < f - 2; m += 9)
      for (let g = c + 5; g < d - 2; g += 9) Math.round(m + g) % 3 ? wn(a, m, g, e.range(0.8, 1.2)) : ja(a, m, g);
  };
  for (const u of [
    [-800, 1006, -770, 1030],
    [-812, 1042, -786, 1084],
    [-834, 1098, -806, 1136],
    [-838, 1150, -814, 1200],
    [-742, 1196, -722, 1240],
    [-772, 1216, -752, 1244],
    [-746, 1128, -728, 1142],
  ])
    u[0] > Ut((u[1] + u[3]) / 2) + 4 && r(...u);
  for (let u = 0; u < 7; u++) {
    const c = 1092 + u * 7;
    u !== 4 &&
      u !== 5 &&
      (_o(a, -722, c, -Math.PI / 2, [3718648, 16777215, 16347926]), a.npcs.push({ x: -724, z: c + 1, y: 0.04, yaw: Math.PI / 2 }));
  }
  for (let u = 1012; u < 1240; u += 14) Wa(a, Ut(u) + 5, u, -Math.PI / 2);
  const s = new Map();
  for (const u of a.graph.edges)
    if (u.name === "Bagumbayan Boulevard")
      for (let c = 0; c <= u.poly.length; c += 0.5)
        for (const f of [-1, 1]) {
          const d = u.poly.point(c, f * (u.spec.half + u.spec.sidewalk)),
            m = Math.round(d.z);
          s.set(m, Math.min(s.get(m) ?? 1e9, d.x));
        }
  const i = (u) => s.get(Math.round(u)) ?? s.get(Math.round(u) + 1) ?? -704,
    l = [1062, 1110, 1176];
  for (const u of l) {
    const c = u === 1110 ? 5 : 7;
    for (let f = u - c; f < u + c; f += 2) Je(a, -704, f, Math.min(i(f), i(f + 2)) + 0.3, f + 2, 14077369, 0.044, 12);
    (Dt(a, -704, u - c, i(u), u + c, "#d3c9b4"), ga(a, -701, u - c - 5, 1), ga(a, -701, u + c + 5, 2));
  }
  {
    const u = l.map((c) => [i(c) - 0.7, c, c === 1110 ? 5.4 : 7.4]);
    for (let c = 1006; c < 1226; c += 10) Ef(a, i(c) - 0.7, c, i(c + 10) - 0.7, c + 10, "white", u, 7, 0);
  }
  for (let u = 1012; u < 1226; u += 8) {
    const c = (i(u) - 704) / 2;
    l.some((f) => Math.abs(u - f) < 15) || i(u) + 704 < 5 || a.colliders.resolve(c, u, 1.2, 0.2, 3).hit || wn(a, c, u, e.range(0.8, 1.15));
  }
  for (let u = 1006; u < 1250; u += 19) (Sa(a, Ut(u) + 3, u, t), Math.abs(u - 1062) > 26 && ja(a, -714, u));
}
function Gv(a, e, t, n, r = 6) {
  const s = At(a, e, t, n),
    i = s.g;
  for (const l of [-1, 1]) for (const u of [-1, 1]) i.cylinder(l * r * 0.42, 0, u * r * 0.36, 0.13, 0.11, 1.7, 6, 7031338);
  (i.box(0, 1.7, 0, r, 0.18, r * 0.84, 9069110, N), i.box(0, 2.9, 0, r * 0.86, 2.3, r * 0.7, 13215078, ke));
  for (let l = -3; l <= 3; l++) i.box(l * r * 0.13, 2.9, r * 0.355, 0.1, 2.3, 0.05, 10189378, ke);
  (i.box(0, 2.75, r * 0.36, 1, 2, 0.08, 3876630, N),
    s.r.hipRoof(0, 4, 0, r, r * 0.84, 2.5, 0.7, 10848082),
    i.beam([0, 0, r * 0.75], [0, 1.7, r * 0.42], 0.6, 9069110),
    s.block(0, 0, r * 0.9, r * 0.76, 6, "#a58752"));
}
function nI(a) {
  const e = a.rng,
    t = 768,
    n = 988,
    r = 662,
    s = 836,
    i = 3906244,
    l = 14271642;
  (Yn(a, t, r, n, s),
    Je(a, t, r, n, s, 6323528, 0.02, 22, 0.95),
    Dt(a, t, r, n, s, "#67a04a"),
    Yn(a, 872, 836, 888, 896),
    Je(a, 875, 740, 885, 890, l, 0.034, 10, 0.95),
    Je(a, t + 6, 746, n - 6, 752, l, 0.038, 11, 0.95),
    Dt(a, 875, 740, 885, 890, "#d9c49a"),
    Dt(a, t + 6, 746, n - 6, 752, "#d9c49a"),
    $s(a, 880, 838, 0, 13, 6.6, "nayong", 8007453),
    Lv(a, { x0: t, z0: r, x1: n, z1: s }, "wood", [[880, s, 8]], 5));
  for (let u = 0; u < 9; u++)
    (S0(a, 822 + (u % 3) * 7, 816 + Math.floor(u / 3) * 6, u), ga(a, 868 - (u % 2) * 0, 756 + u * 9, u), ga(a, 892, 756 + u * 9, u + 1));
  {
    const u = a.chunks.at(880, 700).solid.frame(880, 0, 700, 0);
    (gr(u, 0, 0.05, 0, 27, 14930853, 34),
      gr(u, 0, 0.08, 0, 24, i, 34),
      Dt(a, 860, 680, 900, 720, "#3b9ac4"),
      a.colliders.circle(880, 700, 23, 0.4));
    for (const [c, f, d] of [
      [-9, 4, 0.6],
      [8, -6, 2.4],
      [4, 12, 1.6],
    ]) {
      const m = a.chunks.at(880, 700).solid.frame(880 + c, 0, 700 + f, d);
      (m.box(0, 0.3, 0, 0.8, 0.5, 5, 9063202, N), m.beam([0, 0.4, -0.6], [0, 6.1, -0.6], 0.09, 7031338));
      for (const g of [-1, 1]) (m.beam([g * 1.8, 0.2, -2], [g * 1.8, 0.2, 2], 0.12, l), m.beam([0, 0.5, g], [g * 1.8, 0.2, g], 0.07, l));
      [14753096, 16044095, 1483594, 2450411, 16347926].forEach((g, x) => {
        const y = (v) => [0, 1 + v * 0.12, -2 + v * 0.8];
        (m.tri([0, 6, -0.6], y(x), y(x + 1), g), m.tri([0, 6, -0.6], y(x + 1), y(x), g));
      });
    }
  }
  {
    const u = a.chunks.at(806, 706).solid.frame(806, 0, 706, 0),
      c = [
        [30, 0],
        [21, 5],
        [13, 12],
        [6.5, 21],
        [2.6, 29],
        [1.6, 30.5],
      ],
      f = (m, g) => 1 + Math.sin(m * 7) * 0.05 * (g % 2 ? 1 : 0.6),
      d = (m, g) => [Math.cos(m) * c[g][0] * f(m, g), c[g][1], Math.sin(m) * c[g][0] * f(m, g)];
    for (let m = 0; m < 5; m++)
      for (let g = 0; g < 26; g++) {
        const x = (g / 13) * Math.PI,
          y = ((g + 1) / 13) * Math.PI;
        u.quad(d(y, m), d(x, m), d(x, m + 1), d(y, m + 1), [5079608, 6586687, 8023890, 7169113, 5917250][m]);
      }
    for (const [m, g] of [
      [26, 1.6],
      [21, 5],
      [13, 12],
    ])
      a.colliders.circle(806, 706, m, g);
    ((u.tag = 0), gr(u, 0, 30.4, 0, 1.5, 16734751, 10), (u.tag = 255), _t(a, 806, 706, "Munting Mayon", "🌋"));
  }
  {
    const u = a.chunks.at(946, 696).solid.frame(946, 0, 696, 0);
    for (let c = 0; c < 9; c++) {
      const f = 60 - c * 4.4,
        d = 42 - c * 4,
        m = 0.55 * (c + 1),
        g = -c * 1.9;
      (u.box(0, m / 2, g, f, m, d, c % 2 ? 9073488 : 8218695, ke),
        u.quad(
          [-f / 2, m, g + d / 2],
          [f / 2, m, g + d / 2],
          [f / 2, m, g - d / 2],
          [-f / 2, m, g - d / 2],
          c % 3 === 1 ? 9421674 : 7647309,
        ));
      for (let x = -f / 2 + 1; x < f / 2; x += 2.6) u.box(x, m + 0.12, g + d / 2 - 0.5, 1.7, 0.24, 0.3, 10276716, N);
      a.walkables.push({ x: 946, z: 696 + g, hw: f / 2, hl: d / 2, yaw: 0, y0: m, y1: m });
    }
    (Gv(a, 970, 725, 0, 5), _t(a, 946, 696, "Hagdan-Hagdang Palayan", "🌾"));
  }
  for (const [u, c, f, d] of [
    [786, 768, 8, 7],
    [800, 778, 10, 9],
    [816, 768, 7, 6],
    [790, 792, 9, 8],
    [810, 798, 11, 9.5],
    [828, 786, 8, 7],
  ])
    (qr(a.chunks.at(u, c).solid.frame(u, 0, c, 0), 0, 0, 0, f, d, 9071164, 14), a.colliders.circle(u, c, f * 0.9, d));
  _t(a, 806, 784, "Chocolate Hills", "🍫");
  for (const [u, c, f] of [
    [908, 772, 0.2],
    [922, 786, -0.5],
    [940, 772, 0.4],
    [956, 788, -0.2],
    [972, 772, 0],
    [928, 808, Math.PI],
  ])
    Gv(a, u, c, f, 6.4);
  {
    const u = At(a, 962, 816, -Math.PI / 2),
      c = u.g,
      f = [14753096, 16044095, 1483594, 2450411];
    for (let d = -3; d <= 3; d++) for (const m of [-1, 1]) c.cylinder(d * 2.6, 0, m * 5, 0.4, 0.3, 2, 8, 5912607);
    (c.box(0, 2.2, 0, 18, 0.5, 12, 8014374, N),
      c.box(0, 4, 0, 16, 3.2, 10, 11893055, ke),
      u.r.gableRoof(0, 5.6, 0, 17, 11, 6.5, 1.2, 9067055, 11893055));
    for (let d = 0; d < 8; d++)
      (c.box(-7 + d * 2, 4, 5.06, 1.2, 2, 0.1, f[d % 4], N), c.beam([-8.6 + d * 2.4, 2.4, 6.2], [-8.6 + d * 2.4, 3.6, 7.2], 0.3, 16044095));
    for (const d of [-1, 1]) c.beam([d * 10, 12, 0], [d * 11.4, 14.4, 0], 0.4, 16044095);
    (u.block(0, 0, 17, 11, 8, "#8a5a2f"), _t(a, 962, 816, "Torogan ng Maranao", "🛖"));
  }
  {
    const u = At(a, 850, 806, 0),
      c = u.g;
    for (let f = 0; f < 8; f++) {
      const d = Math.cos((f / 4) * Math.PI) * 4,
        m = Math.sin((f / 4) * Math.PI) * 4;
      (c.cylinder(d, 0.4, m, 0.34, 0.3, 3.8, 8, 15327952), u.post(d, m, 0.35, 4));
    }
    (c.cylinder(0, 0, 0, 5, 5, 0.4, 8, 13089695),
      c.cylinder(0, 4.2, 0, 5.6, 0.2, 3, 8, 10177076),
      ws(c, 0, 0.4, 0, 3.4, 4861720),
      _t(a, 850, 806, "Krus ni Magallanes", "✝"));
  }
  for (let u = 0; u < 190; u++) {
    const c = e.range(t + 3, n - 3),
      f = e.range(r + 3, s - 3);
    Math.abs(c - 880) < 8 ||
      Math.abs(f - 749) < 6 ||
      Math.hypot(c - 880, f - 700) < 29 ||
      Math.hypot(c - 806, f - 706) < 32 ||
      (Math.abs(c - 946) < 32 && f < 722) ||
      a.colliders.resolve(c, f, 3, 0.2, 3).hit ||
      (e.chance(0.6) ? ja(a, c, f) : wn(a, c, f, 1));
  }
  for (let u = t + 14, c = 0; u < n - 8; u += 18, c++) (Sa(a, u, 744.6, 8007453), c % 2 && cs(a, u + 6, 754.6, Math.PI));
  (At(a, 880, 749).people(36, -96, 96, -3, 3), At(a, 880, 800).people(12, -4, 4, -30, 60), _t(a, 880, 742, "Nayong Pilipino", "🛖"));
}
function rI(a) {
  pt.cat = 7;
  const e = a.rng;
  {
    a.raster.stampCircle(326, -1e3, 66, nr);
    for (let n = 0; n < 24; n++) {
      const r = (n / 12) * Math.PI,
        s = ((n + 1) / 12) * Math.PI,
        i = (r + s) / 2,
        l = (c, f) => [326 + Math.cos(c) * f, 0.03, -1e3 + Math.sin(c) * f],
        u = n % 2 ? 6192199 : 6586444;
      for (const [c, f, d] of [
        [2, 24, 15064264],
        [24, 44, u],
        [44, 49, 14274490],
        [49, 66, u],
      ])
        a.chunks
          .at(326 + Math.cos(i) * f, -1e3 + Math.sin(i) * f)
          .solid.reset()
          .quad(l(s, c), l(r, c), l(r, f), l(s, f), d);
    }
    for (let n = 0; n < 4; n++)
      for (let r = 24; r < 66; r += 7) {
        const s = (n * Math.PI) / 2,
          i = 326 + Math.cos(s) * (r + 3.5),
          l = -1e3 + Math.sin(s) * (r + 3.5);
        wa(a, { x: i, z: l, hw: 3.5, hd: 3, yaw: s }, 15064264, 0.045);
      }
    let t = a.chunks.at(326, -1e3).solid.frame(326, 0, -1e3, 0);
    (t.cylinder(0, 0, 0, 13, 11, 2.4, 3, 13616820), t.cylinder(0, 2.4, 0, 8, 7.4, 4, 18, 15722191));
    for (let n = 0; n < 3; n++) {
      const r = (n / 3) * Math.PI * 2 + 0.5,
        s = Math.cos(r) * 9,
        i = Math.sin(r) * 9,
        l = a.chunks.at(326, -1e3).solid.frame(326 + s, 0, -1e3 + i, -r);
      (l.box(0, 27, 0, 3.4, 54, 4.6, 15722191, ke),
        l.box(1.75, 27, 0, 0.3, 52, 2.2, 14076848, ke),
        l.box(0, 54.4, 0, 4.4, 0.9, 5.6, 14273446, N),
        l.cylinder(0, 54.8, 0, 1, 0.5, 3.4, 9, 6968624),
        l.blob(0, 58.7, 0, 0.6, 0.7, 6968624, 7));
      for (const u of [-1, 1]) l.beam([0, 57, u * 0.4], [0, 60.4, u * 2.4], 0.5, 6968624);
      a.colliders.box(326 + s, -1e3 + i, 1.8, 2.4, -r, 50);
    }
    ((t = a.chunks.at(326, -1e3).solid.frame(326, 0, -1e3, 0)),
      t.cylinder(0, 47, 0, 8.4, 8.4, 1.2, 18, 14273446),
      a.colliders.circle(326, -1e3, 9.5, 8),
      kn(At(a, 326, -1e3), "bantayog", 4, 8.2, 8),
      Dt(a, 316, -1010, 336, -990, "#e5dcc8"),
      _t(a, 326, -1e3, "Bantayog Memorial Circle", "🗽"));
    for (let n = 0; n < 132; n++) {
      const r = ((n + 0.5) / 132) * Math.PI * 2,
        s = 1.5 / 65;
      (Math.abs(Math.sin(r * 2)) > 0.12 &&
        Ef(a, 326 + Math.cos(r - s) * 65, -1e3 + Math.sin(r - s) * 65, 326 + Math.cos(r + s) * 65, -1e3 + Math.sin(r + s) * 65, "iron"),
        n % 6 === 3 && Math.abs(Math.sin(r * 2)) > 0.2 && ga(a, 326 + Math.cos(r) * 39, -1e3 + Math.sin(r) * 39, n % 4));
    }
    for (let n = 0; n < 80; n++) {
      const r = e.range(0, 6.28),
        s = e.range(51, 62),
        i = 326 + Math.cos(r) * s,
        l = -1e3 + Math.sin(r) * s;
      Math.abs(Math.sin(r * 2)) > 0.18 && !a.colliders.resolve(i, l, 3, 0.2, 3).hit && wn(a, i, l, e.range(0.9, 1.4));
    }
    for (let n = 0; n < 16; n++) {
      const r = (n / 8) * Math.PI + 0.2,
        s = Math.cos(r),
        i = Math.sin(r);
      n % 2 ? Sa(a, 326 + s * 43, -1e3 + i * 43) : Wa(a, 326 + s * 43, -1e3 + i * 43, Math.atan2(-s, -i));
    }
    At(a, 326, -1e3).people(36, -44, 44, -44, 44);
  }
  {
    const t = [1925044, 14964526, 1409085, 16166445, 12131356, 8141549];
    (Yn(a, -346, -993, -238, -897), Je(a, -346, -993, -238, -897, 10986132, 0.024, 9, 0.93), Dt(a, -346, -988, -238, -897, "#c06a4a"));
    for (let r = 0; r < 5; r++)
      for (let s = 0; s < 13; s++) {
        const i = -339 + s * 7.8,
          l = -976 + r * 13,
          u = 3 + e.range(0, 0.5),
          c = e.pick(t);
        if (s === 6) continue;
        const f = a.chunks.at(i, l).solid.frame(i, 0, l, 0);
        for (const d of [-3.3, 3.3]) for (const m of [-3, 3]) f.box(d, u / 2, m, 0.1, u, 0.1, 9081755, ke);
        (f.quad([-3.6, u - 0.3, 3.6], [3.6, u - 0.3, 3.6], [3.6, u + 0.5, 0], [-3.6, u + 0.5, 0], c),
          f.quad([-3.6, u + 0.5, 0], [3.6, u + 0.5, 0], [3.6, u - 0.3, -3.6], [-3.6, u - 0.3, -3.6], we(c, 0.9)));
        for (const d of [-1, 1])
          (_o(a, i - 1.6, l + d * 1.4, d > 0 ? 0 : Math.PI, [14753096, 16765503, 2278750, 3718648, 16777215]),
            e.chance(0.5) && a.npcs.push({ x: i + 1.8, z: l + d * 1.6, y: 0.04, yaw: d > 0 ? Math.PI : 0 }),
            e.chance(0.4) && a.npcs.push({ x: i + e.range(-2, 2), z: l + d * 5, y: 0.04, yaw: e.range(0, 6.28) }));
      }
    const n = In(a, -292, -906, Math.PI);
    (Le(n.facade, 92, 14, 0, 1, 4.6, 3.6, (r, s, i) => (i % 2 ? G.SHOP_OPEN : G.ROLLUP), 16777215),
      Le(n.facade, 92, 14, 4.6, 3, 3.6, 3.6, (r, s, i) => (i % 4 === 1 ? G.BAND_LIT : G.MALL), 15982516));
    for (const r of [-1, 1]) {
      for (let s = 0; s <= 13; s++) n.solid.box(-46 + (92 * s) / 13, 7.8, r * 7.2, 0.6, 15.6, 0.6, 14263132, N);
      for (const s of [4.6, 8.2, 11.8, 15.3]) n.solid.box(0, s, r * 7.25, 93, 0.35, 0.8, 14964526, N);
      for (let s = 0; s < 13; s++)
        (n.solid.quad(
          [-45.6 + s * 7.08, 3.4, r * 9],
          [-45.6 + s * 7.08, 4.4, r * 7.2],
          [-39.2 + s * 7.08, 4.4, r * 7.2],
          [-39.2 + s * 7.08, 3.4, r * 9],
          t[s % 6],
        ),
          n.solid.quad(
            [-39.2 + s * 7.08, 3.4, r * 9],
            [-39.2 + s * 7.08, 4.4, r * 7.2],
            [-45.6 + s * 7.08, 4.4, r * 7.2],
            [-45.6 + s * 7.08, 3.4, r * 9],
            t[s % 6],
          ));
    }
    (hr(n, 92, 14, 15.4, 14964526, 1),
      kn(At(a, -292, -906, Math.PI), "divi", 8.6, 7.25, 30),
      Da(a, -292, -906, 0, 0, 0, 46, 7, 16, "#d58a5a"),
      Ro(a, -318, -1004, -266, -992, 10986132),
      Ro(a, -346, -898, -238, -872, 10986132),
      $s(a, -292, -989, 0, 9, 5.6, "divi", 12131356),
      _t(a, -292, -945, "Divisorya Market", "🥭"));
  }
}
