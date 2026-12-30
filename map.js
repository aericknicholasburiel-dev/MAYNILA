"use strict";

// Turn every hard elbow (two road pieces meeting at an angle) into a drivable curve, and
// relax any over-tight kink inside a main road. Runs before junction geometry is built.
function kmRoundRoads(nodes, edges) {
  const pts = (p) => p.samples(0, p.length, 2).map((s) => p.point(s, 0)),
    d = (a, b) => Math.hypot(a.x - b.x, a.z - b.z),
    stats = (window.kmRoundStats = { elbows: [], kinks: [] });
  const ends = new Map();
  for (const e of edges)
    for (const atA of [!0, !1]) {
      const n = atA ? e.a : e.b;
      ends.has(n) || ends.set(n, []);
      ends.get(n).push({ e, atA });
    }
  for (const [node, list] of ends) {
    if (list.length !== 2 || list.some((q) => q.e.type === "rotonda" || q.e.rail)) continue;
    // both pieces read outward from the node
    const [P, Q] = list.map((q) => { const l = pts(q.e.poly); return q.atA ? l : l.reverse(); }),
      walk = (l, t) => {
        let acc = 0;
        for (let i = 1; i < l.length; i++) {
          const g = d(l[i - 1], l[i]);
          if (acc + g >= t) {
            const k = (t - acc) / g, dx = (l[i].x - l[i - 1].x) / g, dz = (l[i].z - l[i - 1].z) / g;
            return { i, p: { x: l[i - 1].x + dx * g * k, z: l[i - 1].z + dz * g * k }, dx, dz };
          }
          acc += g;
        }
        const n = l.length - 1, g = d(l[n - 1], l[n]);
        return { i: n, p: l[n], dx: (l[n].x - l[n - 1].x) / g, dz: (l[n].z - l[n - 1].z) / g };
      },
      a0 = walk(P, 8), b0 = walk(Q, 8),
      ux = a0.p.x - node.x, uz = a0.p.z - node.z, vx = b0.p.x - node.x, vz = b0.p.z - node.z,
      turn = Math.PI - Math.acos(Math.max(-1, Math.min(1, (ux * vx + uz * vz) / (Math.hypot(ux, uz) * Math.hypot(vx, vz)))));
    if (turn < 0.3) continue;
    const wide = Math.max(...list.map((q) => q.e.spec.half + q.e.spec.sidewalk)),
      R = wide + (wide > 8 ? 20 : 12),
      t = Math.min(R * Math.tan(turn / 2), 0.45 * Math.min(...list.map((q) => q.e.poly.length))),
      A = walk(P, t), B = walk(Q, t), h = 0.55 * t,
      c1 = { x: A.p.x - A.dx * h, z: A.p.z - A.dz * h }, c2 = { x: B.p.x - B.dx * h, z: B.p.z - B.dz * h },
      bez = (k) => {
        const m = 1 - k, f = (p) => m * m * m * A.p[p] + 3 * m * m * k * c1[p] + 3 * m * k * k * c2[p] + k * k * k * B.p[p];
        return { x: f("x"), z: f("z") };
      },
      curve = Array.from({ length: 17 }, (_, i) => bez(i / 16)), mid = curve[8],
      newP = [...curve.slice(0, 9).reverse(), ...P.slice(A.i)],
      newQ = [...curve.slice(8), ...Q.slice(B.i)];
    [newP, newQ].forEach((l, i) => {
      const q = list[i];
      q.e.poly = new _s(q.atA ? l : l.slice().reverse());
    });
    stats.elbows.push([node.id, Math.round(mid.x), Math.round(mid.z), Math.round((turn * 180) / Math.PI)]);
    ((node.x = mid.x), (node.z = mid.z));
  }
  for (const e of edges) {
    if (e.type === "rotonda" || e.rail) continue;
    const limit = e.type === "street" || e.type === "cobble" ? 0.72 : 0.42; // heading change allowed over 14 m
    let l = pts(e.poly), hit = !1;
    for (let pass = 0; pass < 60; pass++) {
      const bad = [];
      for (let i = 0; i + 8 < l.length; i++) {
        const h = (j) => Math.atan2(l[j + 1].z - l[j].z, l[j + 1].x - l[j].x);
        let t = Math.abs(h(i + 7) - h(i));
        t > Math.PI && (t = Math.PI * 2 - t);
        t > limit && bad.push(i);
      }
      if (!bad.length) break;
      hit = !0;
      for (const i of bad)
        for (let j = Math.max(2, i - 2); j < Math.min(l.length - 2, i + 11); j++)
          l[j] = { x: (l[j - 1].x + 2 * l[j].x + l[j + 1].x) / 4, z: (l[j - 1].z + 2 * l[j].z + l[j + 1].z) / 4 };
    }
    if (hit) {
      e.poly = new _s(l);
      stats.kinks.push([e.name, Math.round(l[l.length >> 1].x), Math.round(l[l.length >> 1].z)]);
    }
  }
}
function nk() {
  const a = new Map();
  for (const [c, [f, d]] of Object.entries(go))
    a.set(c, { id: c, x: f, z: d, incident: [], polygon: [], corners: [], signalized: tk.includes(c) });
  const e = [],
    t = (c, f, d, m, g, x, y = !1, v) => {
      e.push({
        id: e.length,
        a: a.get(c),
        b: a.get(f),
        poly: new _s(d),
        type: m,
        spec: Xx[m],
        name: g,
        nameId: x,
        rail: v,
        oneway: y,
        trimA: 0,
        trimB: 0,
      });
    },
    n = (c) => {
      for (const f of c) {
        const d = f.pts.map((v) => {
            const [_, S] = typeof v == "string" ? go[v] : v;
            return { x: _, z: S };
          }),
          { pts: m, knots: g } = q1(d, !!f.closed, 2),
          x = [];
        f.pts.forEach((v, _) => typeof v == "string" && x.push(_));
        const y = Si.get(f.name) ?? 0;
        for (let v = 0; v < x.length - 1; v++) {
          const _ = x[v],
            S = x[v + 1];
          t(f.pts[_], f.pts[S], m.slice(g[_], g[S] + 1), f.type, f.name, y, !1, f.rail);
        }
        if (f.closed) {
          const v = x[x.length - 1];
          t(f.pts[v], f.pts[0], m.slice(g[v]), f.type, f.name, y, !1, f.rail);
        }
      }
    };
  n($x);
  const r = (c) => {
    for (const f of c)
      for (let d = 0; d < 4; d++) {
        const m = Math.PI / 2 - (d * Math.PI) / 2,
          g = [];
        for (let x = 0; x <= 18; x++) {
          const y = m - (x / 18) * (Math.PI / 2);
          g.push({ x: f.x + Math.cos(y) * f.r, z: f.z + Math.sin(y) * f.r });
        }
        t(f.nodes[d], f.nodes[(d + 1) % 4], g, "rotonda", f.name, f.nameId, !0);
      }
  };
  (r(xu.filter((c) => !c.big)), n(X1), r(xu.filter((c) => c.big)));
  kmRoundRoads(a, e);
  for (const c of e)
    for (const f of [!0, !1]) {
      const d = f ? c.a : c.b,
        m = Xm(c, f, Math.min(5, c.poly.length / 2)),
        g = po(Us(m, d));
      d.incident.push({ edge: c, atA: f, dir: g, angle: Math.atan2(g.z, g.x) });
    }
  const s = (c, f) => {
      const d = is(f, 0, c.edge.poly.length * 0.45);
      c.atA ? (c.edge.trimA = Math.max(c.edge.trimA, d)) : (c.edge.trimB = Math.max(c.edge.trimB, d));
    },
    i = (c) => (c.atA ? c.edge.trimA : c.edge.trimB),
    l = (c, f) => {
      let d = f.angle - c.angle;
      for (; d <= 0;) d += Math.PI * 2;
      return d;
    };
  for (const c of a.values()) {
    c.incident.sort((d, m) => d.angle - m.angle);
    const f = c.incident.length;
    if (!(f < 2))
      for (let d = 0; d < f; d++) {
        const m = c.incident[d],
          g = c.incident[(d + 1) % f];
        if ((s(m, 1.5), l(m, g) >= 2.7)) continue;
        const x = Hm(Bs(c, fa(m.dir), m.edge.spec.half), m.dir, Bs(c, fa(g.dir), -g.edge.spec.half), g.dir);
        x &&
          (s(m, Math.min(x.t, m.edge.type === "highway" || g.edge.type === "highway" ? 27 : 22) + 3),
          s(g, Math.min(x.u, m.edge.type === "highway" || g.edge.type === "highway" ? 27 : 22) + 3));
      }
  }
  const u = (c, f, d, m, g) => {
    const x = { x: (c.x + d.x) / 2, z: (c.z + d.z) / 2 };
    if (g) return x;
    const y = Hm(c, Ol(f, -1), d, Ol(m, -1));
    return !y || y.t < -0.5 || y.u < -0.5 || Ct(y.point, x) > 30 ? x : y.point;
  };
  for (const c of a.values()) {
    const f = c.incident.length;
    if (f < 2) continue;
    const d = c.incident.map((m) => {
      const g = Xm(m.edge, m.atA, i(m)),
        x = { x: g.x, z: g.z },
        y = { x: g.tx, z: g.tz },
        v = fa(y),
        _ = m.edge.spec.half,
        S = _ + m.edge.spec.sidewalk;
      return { p: x, t: y, L: Bs(x, v, -_), R: Bs(x, v, _), Lo: Bs(x, v, -S), Ro: Bs(x, v, S) };
    });
    ((c.polygon = []), (c.corners = []));
    for (let m = 0; m < f; m++) {
      const g = d[m],
        x = d[(m + 1) % f],
        y = l(c.incident[m], c.incident[(m + 1) % f]) > 2.75,
        v = u(g.R, g.t, x.L, x.t, y),
        _ = u(g.Ro, g.t, x.Lo, x.t, y),
        S = [],
        R = [];
      for (let T = 0; T <= 10; T++) (S.push(Vm(g.R, v, x.L, T / 10)), R.push(Vm(g.Ro, _, x.Lo, T / 10)));
      (c.corners.push({ inner: S, outer: R, control: v }), c.polygon.push(g.L, g.R, ...S.slice(1, -1)));
    }
  }
  return { nodes: a, edges: e };
}
function rk(a, e, t, n) {
  const r = (i, l) => {
    const u = i.incident.find((c) => c.edge === l);
    return yu(i, u) ? 5.2 : i.incident.length > 2 ? 0.8 : 0;
  };
  for (const i of a.edges) {
    const l = i.spec.half,
      u = i.trimA + r(i.a, i),
      c = i.poly.length - i.trimB - r(i.b, i);
    if (c - u < 2) continue;
    const f = Math.min(14, (c - u) / 2),
      d = (g, x = Gs, y = 0.13) => {
        (Ss(t, i, g, u, u + f, y, x), Ss(t, i, g, u + f, c - f, y, x, 3, 4.5), Ss(t, i, g, c - f, c, y, x));
      },
      m = (g, x, y = 0.13) => Ss(t, i, g, u, c, y, x);
    if (i.type === "rotonda") {
      (Ss(t, i, 0, i.trimA, i.poly.length - i.trimB, 0.14, Gs, 2, 2.5),
        Ss(t, i, -(l - 0.35), 0, i.poly.length, 0.15, Qa),
        Ss(t, i, l - 0.35, i.trimA, i.poly.length - i.trimB, 0.13, Gs));
      continue;
    }
    for (const g of [-1, 1]) m(g * (l - 0.38), Gs);
    switch (i.type) {
      case "avenue":
        for (const g of [-1, 1]) (m(g * (i.spec.median / 2 + 0.3), Qa, 0.16), d(g * 4.75), Ss(t, i, g * 5.02, u, c, 0.16, Yx, 2, 1.5));
        break;
      case "boulevard":
        (m(-0.17, Qa), m(0.17, Qa), d(-3.7), d(3.7));
        break;
      case "highway":
        for (const g of [-1, 1])
          (m(g * (i.spec.median / 2 + 0.3), Qa, 0.18),
            d(g * 4.75, Gs, 0.16),
            m(g * 8.65, Gs, 0.18),
            m(g * 12.6, Qa, 0.18),
            d(g * 15.75, Gs, 0.16),
            Ss(t, i, g * 5.02, u, c, 0.16, Yx, 2, 1.5));
        break;
      case "parkway":
        (m(-0.15, Qa, 0.12), m(0.15, Qa, 0.12), d(-3.2), d(3.2));
        break;
      case "cobble":
        break;
      case "road":
        (m(-0.15, Qa, 0.12), m(0.15, Qa, 0.12), d(-3.2), d(3.2));
        break;
      default:
        d(0, Qa, 0.14);
    }
  }
  for (const i of a.nodes.values()) {
    if (i.incident.length < 3) continue;
    for (const u of i.incident) {
      const c = u.edge,
        f = c.spec.half,
        d = K1(u);
      if (!yu(i, u)) continue;
      const m = i.incident.some((P) => P.edge.type === "rotonda");
      for (let P = -(f - 0.45); P < f - 0.8; P += 1.05)
        (c.spec.median && Math.abs(P + 0.27) < c.spec.median / 2 + 0.3) ||
          $1(t, er(u, d + 0.6, P), er(u, d + 0.6, P + 0.55), er(u, d + 3.6, P + 0.55), er(u, d + 3.6, P), Gs);
      const g = -(f - 0.3),
        x = -(c.spec.median / 2 + 0.25);
      if (m)
        for (let P = g; P < x - 0.5; P += 0.85) {
          const L = er(u, d + 5.2, P),
            I = er(u, d + 5.2, P + 0.6),
            U = er(u, d + 4.4, P + 0.3);
          t.flatTri(L.x, L.z, I.x, I.z, U.x, U.z, d0, Gs);
        }
      else $1(t, er(u, d + 4.4, g), er(u, d + 4.4, x), er(u, d + 4.9, x), er(u, d + 4.9, g), Gs);
      const y = c.poly.length - c.trimA - c.trimB;
      if (y < 30) continue;
      const v = Ol(u.dir, -1);
      let _ = !1,
        S = !1,
        R = !1;
      for (const P of i.incident) {
        if (P === u || (P.edge.oneway && !P.atA)) continue;
        const L = Dl(P.dir, v),
          I = Dl(P.dir, fa(v));
        L > 0.72 ? (R = !0) : I > 0 ? (S = !0) : (_ = !0);
      }
      const T = c.spec.lanes;
      if (
        (T.forEach((P, L) => {
          let I;
          T.length > 1
            ? L === 0
              ? (I = _ ? (R ? "sl" : "l") : "s")
              : L < T.length - 1
                ? (I = "s")
                : (I = S ? (R ? "sr" : "r") : "s")
            : (I = R ? (_ && !S ? "sl" : S && !_ ? "sr" : "s") : _ && S ? "lr" : _ ? "l" : "r");
          const U = er(u, d + 9, -P);
          Y1(n, e, "a_" + I, U, { x: -U.t.x, z: -U.t.z }, 1.7, 4.2);
        }),
        c.type === "street" || c.type === "road")
      ) {
        const P = er(u, d + 14.5, -T[0]);
        c.type !== "cobble" &&
          y > 45 &&
          Y1(n, e, c.name.includes("Kalayaan") ? "d_school" : i.signalized ? "d_slow" : "d_ped", P, { x: -P.t.x, z: -P.t.z }, 2, 4.4);
      } else if (c.type === "avenue" && y > 40) {
        const P = er(u, d + 16, -T[1]);
        Y1(n, e, "d_moto", P, { x: -P.t.x, z: -P.t.z }, 2.2, 4.6);
      }
    }
    const l = i.incident.find((u) => u.edge.type === "avenue" || u.edge.type === "boulevard" || u.edge.type === "road");
    if (i.incident.length >= 4 && l) {
      const u = qA(i.corners.map((c) => c.control)).map((c) => {
        const f = Ct(c, i) || 1;
        return Bs(i, Us(c, i), Math.max(0, f - 0.6) / f);
      });
      if (u.length >= 3) {
        for (let f = 0; f < u.length; f++) Ym(t, u[f], u[(f + 1) % u.length], 0.26, Qa, d0 + 0.002);
        const c = Math.atan2(l.dir.z, l.dir.x);
        for (const f of [c + Math.PI / 4, c - Math.PI / 4]) {
          const d = { x: Math.cos(f), z: Math.sin(f) },
            m = fa(d);
          for (let g = -40; g <= 40; g += 2.4) {
            const x = Bs(i, m, g),
              y = XA(Bs(x, d, -50), Bs(x, d, 50), u);
            y && Ct(y[0], y[1]) > 0.5 && Ym(t, y[0], y[1], 0.14, Qa, d0 + 0.001);
          }
        }
      }
    }
  }
  const s = [];
  for (const [i, l, u, c, f] of ak) {
    const { e: d, flip: m } = $m(a, i, l),
      g = m ? -c : c,
      x = d.trimA + 12,
      y = d.poly.length - d.trimB - 12,
      v = Math.max(x, Math.min(y, d.poly.length * (m ? 1 - u : u))),
      _ = d.spec.half,
      S = g * (_ - 2.75),
      R = g * (_ - 0.3),
      T = Math.min(13, Math.max(8, y - x + 8));
    (Ss(t, d, S, v - T / 2, v + T / 2, 0.18, Qa, 1, 0.6), Ss(t, d, R, v - T / 2, v + T / 2, 0.18, Qa));
    for (const U of [v - T / 2, v + T / 2]) Ym(t, d.poly.point(U, S), d.poly.point(U, R), 0.2, Qa, d0 + 0.003);
    const P = d.poly.at(v),
      L = { x: P.tx * g, z: P.tz * g },
      I = d.poly.point(v, g * (_ - 1.5));
    (Y1(n, e, "d_loading", I, L, 2.2, 5.6),
      s.push({ edge: d, s: v, side: g, x: I.x, z: I.z, walk: d.poly.point(v, g * (_ + 1.5)), heading: L, name: f }));
  }
  return s;
}


// darken the two lowest vertices of a quad that meets the pavement: a baked
// contact band that costs no triangles at all
function kmGroundify(ht, a1, a2, a3, a4, color) {
  const W = [ht.w(a1), ht.w(a2), ht.w(a3), ht.w(a4)],
    n = ht.normal(W[0], W[1], W[3]);
  if (Math.abs(n[1]) > 0.55) return; // vertical faces only
  const ys = [W[0][1], W[1][1], W[2][1], W[3][1]];
  let b0, b1, t0, t1;
  if (ys[0] <= ys[2] && ys[1] <= ys[3]) ((b0 = W[0]), (b1 = W[1]), (t0 = W[3]), (t1 = W[2]));
  else ((b0 = W[3]), (b1 = W[2]), (t0 = W[0]), (t1 = W[1]));
  const len = Math.hypot(b1[0] - b0[0], b1[2] - b0[2]);
  if (len < 0.45) return;
  const yb = Math.min(b0[1], b1[1]),
    yt = Math.min(t0[1], t1[1]);
  if (yt - yb < 0.5) return; // too low to be a wall foot
  const gh0 = kmGY(b0[0], b0[2]),
    gh1 = kmGY(b1[0], b1[2]),
    gh = (gh0 + gh1) * 0.5;
  // a wall foot must meet the pavement AND rise above it, otherwise it is
  // buried (kerb sides, foundations under a slab) and must not be decorated
  const atFoot = yb <= gh + 0.3 && yb >= gh - 2.5 && yt > gh + 0.35;
  if (!atFoot) return;
  const ox = n[0],
    oz = n[2],
    hb = kmHash((b0[0] + b1[0]) * 0.5, (b0[2] + b1[2]) * 0.5);
  // free: baked contact shading on the wall foot itself
  // bridge small gaps so walls never float over the pavement
  if (yb > gh + 0.06 && yb - gh < 1.2) {
    kmEmit(ht, [[b0[0], gh0, b0[2]], [b1[0], gh1, b1[2]], [b1[0], yb, b1[2]], [b0[0], yb, b0[2]]], we(color, 0.82), ox, 0, oz);
    kmGStats.fill++;
  }
  // is this face on a street / public frontage?
  const mx = (b0[0] + b1[0]) * 0.5 + ox * 0.95,
    mz = (b0[2] + b1[2]) * 0.5 + oz * 0.95,
    cell = kmCtx.raster.get(mx, mz),
    street = cell === wr || cell === fr || cell === Gl;
  if (street) kmGStats.street++;
  if (!street) return;
  if (kmGStats.quads > KM_G_CAP) {
    kmGStats.capped++;
    return;
  }
  kmGStats.faces++;
  const P = 0.28,
    off = 0.055,
    ybase = gh, // foundations always sit on the pavement, never in the air
    plinthTop = ybase + P,
    wallLow = Math.max(yb, ybase);
  // ---- foundation course (proud of the wall) + its ledge
  const q0 = [b0[0] + ox * off, ybase, b0[2] + oz * off],
    q1 = [b1[0] + ox * off, ybase, b1[2] + oz * off],
    q2 = [b1[0] + ox * off, plinthTop, b1[2] + oz * off],
    q3 = [b0[0] + ox * off, plinthTop, b0[2] + oz * off];
  if (kmGSamples.length < 90) {
    kmGCur = { wall: [b0.slice(), b1.slice(), t1.slice(), t0.slice()], gh, yb, yt, len, hb, street, added: [] };
    kmGSamples.push(kmGCur);
  }
  const pc = hb < 0.25 ? we(color, 0.78) : hb < 0.6 ? we(color, 0.9) : we(kmMix3(color, 0x6e6459, 0.3), 0.95);
  kmEmit(ht, [q0, q1, q2, q3], pc, ox, 0, oz);
  kmGStats.plinth++;
  if (wallLow <= plinthTop + 0.05)
    kmEmit(ht, [[q3[0], plinthTop, q3[2]], [q2[0], plinthTop, q2[2]], [b1[0], plinthTop, b1[2]], [b0[0], plinthTop, b0[2]]], we(color, 0.8), 0, 1, 0);
  const bandFrom = Math.max(plinthTop, wallLow);
  if (yt > bandFrom + 0.12) {
    // ---- water stain / moss climbing the wall
    if (hb < 0.46 && yt > bandFrom + 0.7) {
      const ux = (b1[0] - b0[0]) / len,
        uz = (b1[2] - b0[2]) / len,
        s0 = 0.05 + kmHash(b0[0], b1[2], 5) * 0.45,
        sw = Math.min(len - 0.1, 0.6 + kmHash(b0[2], b1[0], 2) * 1.5),
        hh = 0.45 + kmHash(b0[2], b1[0], 2) * 1.1,
        top = Math.min(yt - 0.06, bandFrom + 0.3 + hh),
        mossy = kmHash(b0[0], b1[2], 3) < 0.6,
        sc = we(kmMix3(color, mossy ? 0x47542f : 0x4b453c, mossy ? 0.42 : 0.5), 0.72),
        o3 = 0.005,
        ax = b0[0] + ux * s0,
        az = b0[2] + uz * s0,
        bx = b0[0] + ux * (s0 + sw),
        bz = b0[2] + uz * (s0 + sw);
      if (top > bandFrom + 0.4 && sw > 0.3) {
        kmEmit(
          ht,
          [
            [ax + ox * o3, bandFrom + 0.3, az + oz * o3],
            [bx + ox * o3, bandFrom + 0.3, bz + oz * o3],
            [bx + ox * o3, top, bz + oz * o3],
            [ax + ox * o3, top, az + oz * o3],
          ],
          sc,
          ox,
          0,
          oz,
        );
        // a narrow run-off streak below the stain
        const sx2 = ax + ux * sw * 0.45,
          sz2 = az + uz * sw * 0.45;
        kmEmit(
          ht,
          [
            [sx2 + ox * o3, bandFrom + 0.28, sz2 + oz * o3],
            [sx2 + ux * 0.12 + ox * o3, bandFrom + 0.28, sz2 + uz * 0.12 + oz * o3],
            [sx2 + ux * 0.12 + ox * o3, bandFrom + 0.3 + hh * 0.5, sz2 + uz * 0.12 + oz * o3],
            [sx2 + ox * o3, bandFrom + 0.3 + hh * 0.5, sz2 + oz * o3],
          ],
          we(sc, 0.86),
          ox,
          0,
          oz,
        );
        kmGStats.stain++;
      }
    }
    // ---- chipped paint flakes near the base
    if (hb > 0.86) {
      for (let i = 0; i < 2; i++) {
        const t2 = kmHash(b0[0] + i * 3.1, b0[2] - i * 1.7, 4 + i),
          t3 = kmHash(b1[0] - i * 2.3, b1[2] + i * 1.1, 6 + i),
          cx = b0[0] + (b1[0] - b0[0]) * (0.15 + t2 * 0.55),
          cz = b0[2] + (b1[2] - b0[2]) * (0.15 + t2 * 0.55),
          sw = Math.min(0.16 + t3 * 0.3, len * 0.25),
          sh = 0.12 + t2 * 0.22,
          cy = Math.min(bandFrom + 0.3 + t3 * 0.9, yt - sh - 0.06),
          o4 = 0.006,
          ux = (b1[0] - b0[0]) / len,
          uz = (b1[2] - b0[2]) / len;
        kmEmit(
          ht,
          [
            [cx + ox * o4, cy, cz + oz * o4],
            [cx + ux * sw + ox * o4, cy, cz + uz * sw + oz * o4],
            [cx + ux * sw + ox * o4, cy + sh, cz + uz * sw + oz * o4],
            [cx + ox * o4, cy + sh, cz + oz * o4],
          ],
          we(color, 0.88),
          ox,
          0,
          oz,
        );
        kmGStats.chips++;
      }
    }
  }
  // ---- entrance step / threshold across the plinth
  if (hb > 0.8 && len > 1.4) {
    const ux = (b1[0] - b0[0]) / len,
      uz = (b1[2] - b0[2]) / len,
      wT = Math.min(1.5, len * 0.45),
      half = wT / 2,
      c0 = len / 2 - half,
      hT = 0.15,
      dT = 0.26,
      ax2 = b0[0] + ux * c0,
      az2 = b0[2] + uz * c0,
      bx2 = ax2 + ux * wT,
      bz2 = az2 + uz * wT;
    // tread
    kmEmit(
      ht,
      [
        [ax2, ybase + hT, az2],
        [bx2, ybase + hT, bz2],
        [bx2 + ox * (dT + off), ybase + hT, bz2 + oz * (dT + off)],
        [ax2 + ox * (dT + off), ybase + hT, az2 + oz * (dT + off)],
      ],
      we(color, 0.94),
      0,
      1,
      0,
    );
    // riser
    kmEmit(
      ht,
      [
        [ax2 + ox * (dT + off), ybase, az2 + oz * (dT + off)],
        [bx2 + ox * (dT + off), ybase, bz2 + oz * (dT + off)],
        [bx2 + ox * (dT + off), ybase + hT, bz2 + oz * (dT + off)],
        [ax2 + ox * (dT + off), ybase + hT, az2 + oz * (dT + off)],
      ],
      we(color, 0.82),
      ox,
      0,
      oz,
    );
    kmGStats.thresh = (kmGStats.thresh || 0) + 1;
  }
  // ---- gutter channel along long wall feet
  if (len > 2.2 && hb > 0.34 && hb < 0.92) {
    const g0 = 0.12,
      g1 = 0.3,
      gy = ybase + 0.004;
    kmEmit(
      ht,
      [
        [b0[0] + ox * g0, gy, b0[2] + oz * g0],
        [b1[0] + ox * g0, gy, b1[2] + oz * g0],
        [b1[0] + ox * g1, gy, b1[2] + oz * g1],
        [b0[0] + ox * g1, gy, b0[2] + oz * g1],
      ],
      0x59594f,
      0,
      1,
      0,
    );
    kmEmit(
      ht,
      [
        [b0[0] + ox * g1, gy, b0[2] + oz * g1],
        [b1[0] + ox * g1, gy, b1[2] + oz * g1],
        [b1[0] + ox * g1, gy + 0.05, b1[2] + oz * g1],
        [b0[0] + ox * g1, gy + 0.05, b0[2] + oz * g1],
      ],
      we(color, 0.7),
      ox,
      0,
      oz,
    );
    kmGStats.gutter++;
  }
  kmGCur = null;
  // ---- scatter: pipes, pots, crates, weeds, litter against the wall
  if (hb < 0.3 && kmCtx && !kmCtx.mute) {
    const t4 = kmHash(b0[0] * 1.7, b1[2] * 0.9, 9),
      mid = 0.15 + t4 * 0.7,
      px = b0[0] + (b1[0] - b0[0]) * mid,
      pz = b0[2] + (b1[2] - b0[2]) * mid,
      d = 0.3 + kmHash(px, pz, 11) * 0.22,
      sx = px + ox * d,
      sz = pz + oz * d;
    if (kmCtx.colliders.resolve(sx, sz, 0.4, 0.15, 2).hit === !1 && kmCtx.raster.get(sx, sz) !== fr) {
      const yaw = Math.atan2(ox, oz),
        pick = Math.floor(kmHash(px, pz, 13) * 5);
      const gy2 = kmGY(sx, sz);
      if (pick === 0) {
        $r(
          kmCtx,
          "kg_pipe",
          px + ox * 0.09,
          gy2,
          pz + oz * 0.09,
          yaw,
          1,
          (r) => {
            (r.cylinder(0, 0, 0, 0.075, 0.07, 3.4, 7, 0x6e7370), r.cylinder(0, 3.36, 0, 0.085, 0.05, 0.14, 7, 0x5d625f));
            for (const y of [0.5, 1.9]) r.box(0, y, 0.07, 0.2, 0.08, 0.16, 0x565b58, N);
          },
          240,
        );
      } else if (pick === 1) {
        $r(
          kmCtx,
          "kg_pot",
          sx,
          gy2,
          sz,
          yaw + 0.4,
          1,
          (r) => {
            (r.cylinder(0, 0.16, 0, 0.2, 0.26, 0.32, 8, 0x9a6b4c), r.blob(0, 0.46, 0, 0.27, 0.3, 0x3f6b3c, 6), r.blob(0.1, 0.6, 0.06, 0.16, 0.2, 0x4d7a44, 5));
          },
          200,
        );
      } else if (pick === 2) {
        $r(
          kmCtx,
          "kg_crate",
          sx,
          gy2,
          sz,
          yaw,
          1,
          (r) => {
            (r.box(0, 0.2, 0, 0.5, 0.4, 0.44, 0x8b6a45, N), r.box(0.02, 0.44, 0, 0.42, 0.08, 0.38, 0x7a5b3a, N), r.box(0, 0.2, 0.225, 0.5, 0.06, 0.02, 0x6b4f33, N));
          },
          190,
        );
        kmCtx.colliders.box(sx, sz, 0.28, 0.26, 0, 0.5);
      } else if (pick === 3) {
        $r(
          kmCtx,
          "kg_weed",
          sx,
          gy2,
          sz,
          yaw,
          1,
          (r) => {
            for (let i = 0; i < 5; i++) {
              const a = i * 1.3,
                rr = 0.05 + (i % 3) * 0.03;
              r.blob(Math.cos(a) * rr, 0.12 + (i % 2) * 0.08, Math.sin(a) * rr, 0.09 + (i % 3) * 0.025, 0.16 + (i % 2) * 0.1, i % 2 ? 0x4c6b35 : 0x5d7a3d, 5);
            }
          },
          150,
        );
      } else {
        $r(
          kmCtx,
          "kg_litter",
          sx,
          gy2,
          sz,
          yaw,
          1,
          (r) => {
            (r.box(0, 0.012, 0, 0.16, 0.02, 0.12, 0xd8d2c4, N), r.box(0.14, 0.03, 0.1, 0.07, 0.06, 0.07, 0xb5482f, N), r.box(-0.1, 0.015, 0.14, 0.1, 0.03, 0.09, 0x9fb0a4, N));
          },
          130,
        );
      }
      kmGStats.props++;
    }
  }
}
function Hk(a, e, t, n, r) {
  const s = lf(a, e, t, n),
    i = a.rng.pick([1920728, 12653087, 752187, 16219904]);
  for (const c of [-2, 2]) s.box(c, 1.4, -0.55, 0.12, 2.8, 0.12, i);
  (s.box(0, 2.85, -0.1, 4.6, 0.12, 1.5, i, N),
    s.box(0, 3.05, 0.55, 4.6, 0.35, 0.08, i, N),
    s.box(0, 0.5, -0.45, 3.6, 0.08, 0.35, 10133670, N),
    s.box(0, 1.7, -0.62, 3.8, 1.2, 0.05, 14673642),
    Va(a, e, t, n).quad([-1.8, 2.88, 0.6], [1.8, 2.88, 0.6], [1.8, 3.22, 0.6], [-1.8, 3.22, 0.6], 16777215, a.roadAtlas.uv(r)));
  const l = It(e, t, n, -2, -0.55),
    u = It(e, t, n, 2, -0.55);
  (a.colliders.circle(l.x, l.z, 0.12, 3), a.colliders.circle(u.x, u.z, 0.12, 3));
}
function Mo(a, e, t, n, r, s = 0.85, i = 2.5) {
  const l = lf(a, e, t, n);
  l.box(0, i / 2, -0.06, 0.09, i, 0.09, 9146518, ke);
  const u = Va(a, e, t, n),
    c = s / 2;
  (u.quad([-c, i, 0.02], [c, i, 0.02], [c, i + s, 0.02], [-c, i + s, 0.02], 16777215, a.roadAtlas.uv(r)),
    l.box(0, i + s / 2, -0.02, s * 0.7, s * 0.7, 0.03, 10133670),
    a.colliders.circle(e, t, 0.1, i + s));
}
function Vk(a, e, t, n, r, s, i) {
  lf(a, e, t, 0).cylinder(0, 0, 0, 0.07, 0.06, 3.5, 6, 7041141);
  const l = (u, c, f) => {
    const d = Va(a, e, t, u),
      m = a.roadAtlas.uv("street" + c);
    (d.quad([-0.85, f, 0.035], [0.85, f, 0.035], [0.85, f + 0.32, 0.035], [-0.85, f + 0.32, 0.035], 16777215, m),
      d.quad([0.85, f, -0.035], [-0.85, f, -0.035], [-0.85, f + 0.32, -0.035], [0.85, f + 0.32, -0.035], 16777215, m));
  };
  (l(n, r, 3.15), l(s, i, 3.5), a.colliders.circle(e, t, 0.1, 3.5));
}
function wu(a, e, t) {
  return (
    FC(a, e) ||
    (a < -545
      ? "baywalk"
      : Xk(a, e, t) < Ia + 17
        ? "riverside"
        : a < -300 && e < -430
          ? "navotas"
          : a > 480
            ? "silangan"
            : a < -170 && e < -185
              ? "university"
              : a < -270 && e >= -120 && e < 320
                ? "port"
                : a > 80 && e > -20 && e < 320
                  ? "cbd"
                  : a > 250 && e <= -20
                    ? "silangan"
                    : a >= -60 && a <= 250 && e < -220
                      ? "katipunan"
                      : e > 255
                        ? "timog"
                        : e > 165 || e < -185
                          ? "barangay"
                          : a < -145 && e < 40
                            ? "heritage"
                            : a > -150 && a < -14 && e >= 8 && e < 112
                              ? "chinatown"
                              : a > -150 && a < -14 && e > -105 && e < 8
                                ? "old"
                                : "commercial")
  );
}
function nR(a, e, t) {
  const { b: n } = a,
    r = n.rng,
    s = e.s,
    i = ag(t),
    l = e.concourseY,
    u = e.platformY,
    c = e.color,
    f = we(c, 1.5),
    d = e.lineIndex,
    m = [1, -1],
    g = (k, z) => {
      const O = a.path.point(s + k, z);
      return n.raster.get(O.x, O.z);
    },
    x = (k, z) => [wr, ma, pa, Ln].includes(g(k, z)) && g(k, z) !== nr,
    y = 7.4,
    v = y + i.climb,
    _ = y + i.climb * ((u - 2.6 - l) / (u - l)) - 0.2,
    S = [-26, -19.5, -13, -6.5, 0, 6.5, 13, 19.5, 26],
    R = u + 3.7,
    T = Array.from({ length: 11 }, (k, z) => {
      const O = Math.PI * (1 - z / 10);
      return [Math.cos(O) * 10.3, R + Math.sin(O) * 3.1];
    });
  for (const k of S) {
    const z = s + k;
    for (const O of m) {
      const C = O * 9.32,
        F = Math.abs(k) <= i.half - 1 && x(k - 0.4, C) && x(k + 0.4, C),
        W = a.put(z, C);
      (F &&
        (W.box(0, (l - 0.35) / 2, 0, 0.46, l - 0.35, 0.62, dr, ke),
        W.box(0, 0.55, 0, 0.52, 1.1, 0.68, Eu, ke),
        W.box(0, 1.22, 0, 0.53, 0.24, 0.69, 2236962, ke),
        a.block(z - 0.32, z + 0.32, C - 0.24, C + 0.24, -1, l)),
        a.put(z, C).box(0, (l + R) / 2 - 0.2, 0, 0.3, R - l + 0.4, 0.42, dr, ke),
        a.beam([z, O * 9.4, R - 1.3], [z, O * 10.3, R], 0.16, dr));
      const H = Math.abs(k) > _ - 0.5 && Math.abs(k) < v + 0.5;
      a.prism(z - 0.2, z + 0.2, O * 4.3, O * (H ? 6.1 : 9.4), u - 0.9, u - 0.35, 13223354);
    }
    for (let O = 0; O < 10; O++) a.beam([z, T[O][0], T[O][1] - 0.12], [z, T[O + 1][0], T[O + 1][1] - 0.12], 0.2, dr);
    a.beam([z, -9.4, R + 0.05], [z, 9.4, R + 0.05], 0.08, 11450300);
    for (const O of [-4.6, 0, 4.6]) a.beam([z, O, R + 0.05], [z, O, R + 3.1 * Math.sqrt(1 - (O / 10.3) ** 2) - 0.15], 0.07, 11450300);
    Math.abs(k) <= i.hall && a.prism(z - 0.3, z + 0.3, -9.3, 9.3, l - 0.9, l - 0.35, 13223354);
  }
  const P = en + 1.2,
    L = 17;
  for (let k = 0; k < L; k++) {
    const z = s - P + (2 * P * k) / L,
      O = s - P + (2 * P * (k + 1)) / L;
    for (let C = 0; C < 10; C++) {
      const [F, W] = T[C],
        [H, K] = T[C + 1],
        se = C === 4 || C === 5;
      a.sheet(
        [z, F, W],
        [O, F, W],
        [O, H, K],
        [z, H, K],
        se ? Wr : k % 4 === 1 ? 16054006 : C === 0 || C === 9 ? we(c, 0.8) : c,
        se ? "glass" : "solid",
      );
    }
  }
  for (const k of m) {
    a.prism(s - P, s + P, k * 10.12, k * 10.48, R - 0.2, R + 0.14, 15907084);
    for (const z of [-1, 1])
      for (let O = k > 0 ? 5 : 0; O < (k > 0 ? 10 : 5); O++)
        a.sheet(
          [s + z * P, T[O][0], R + 0.05],
          [s + z * P, T[O + 1][0], R + 0.05],
          [s + z * P, T[O + 1][0], T[O + 1][1]],
          [s + z * P, T[O][0], T[O][1]],
          f,
          "glass",
        );
  }
  for (const k of [-1, 1])
    (a.put(s + k * (P + 0.02), 0).box(0, R + 1.28, 0, 9.3, 1.7, 0.16, Na, N),
      a.sign(s + k * (P + 0.12), 0, R + 0.55, 9, 1.46, k, 0, "station" + e.atlasIndex),
      a.put(s + k * (P + 0.02), 0).box(0, R + 0.05, 0, 20.4, 0.24, 0.3, 15907084, N));
  for (const k of m) {
    const z = (C) => k * C,
      O = (C, F, W, H) => a.prism(s + C, s + F, z(W), z(H), u - 0.35, u, 13619144);
    (O(-en, en, ff, 6.25), O(-_, _, 6.25, Hl), O(-en, -v, 6.25, Hl), O(v, en, 6.25, Hl));
    for (let C = -en; C < en; C += 2) Math.round(C / 2) % 2 === 0 && a.floor(s + C, s + C + 2, z(4.7), z(6.2), u + 0.006, wy);
    (a.floor(s - en, s + en, z(4.1), z(4.5), u + 0.012, Eu),
      a.floor(s - en, s + en, z(3.6), z(3.72), u + 0.012, 16053488),
      a.walk(s - en + 0.3, s + en - 0.3, z(3.75), z(6.3), u, u),
      a.walk(s - _ + 0.3, s + _ - 0.3, z(6.2), z(8.35), u, u),
      a.walk(s - en + 0.3, s - v + 0.1, z(6.2), z(8.35), u, u),
      a.walk(s + v - 0.1, s + en - 0.3, z(6.2), z(8.35), u, u),
      a.prism(s - en, s + en, z(8.62), z(8.76), u, u + 0.95, 15790834),
      a.prism(s - en, s + en, z(8.6), z(8.78), u + 0.62, u + 0.8, c),
      a.panel(s - en, s + en, z(8.7), u + 0.95, u + 2.3, u + 0.95, u + 2.3, Wr),
      a.beam([s - en, z(8.7), u + 2.34], [s + en, z(8.7), u + 2.34], 0.09, dr));
    for (let C = -en; C <= en + 0.1; C += 3.5) a.beam([s + C, z(8.7), u + 0.95], [s + C, z(8.7), u + 2.34], 0.07, dr);
    for (const C of [-1, 1])
      (a.cross(s + C * en, z(ff + 0.3), z(Hl), u, u + 1.1, 15790834),
        a.cross(s + C * en, z(ff + 0.3), z(Hl), u + 1.1, u + 2.2, Wr, "glass"));
    for (const C of [-1, 1]) {
      const F = { steel: dr, accent: c, glass: Wr, escalator: !0, up: C * k > 0, canopy: !1, outdoor: !1 };
      (ng(a, s + C * y, s + C * v, k, 6.45, 8.5, l, u, F),
        a.panel(s + C * _, s + C * (v - 0.1), z(6.3), u, u + 1.05, u, u + 1.05, Wr),
        a.beam([s + C * _, z(6.3), u + 1.08], [s + C * (v - 0.1), z(6.3), u + 1.08], 0.085, c),
        a.cross(s + C * _, z(6.3), z(8.6), u, u + 1.05, Wr, "glass"),
        a.beam([s + C * _, z(6.3), u + 1.08], [s + C * _, z(8.6), u + 1.08], 0.085, c),
        a.sign(s + C * (v + 0.5), z(7.45), u + 2.55, 2.1, 0.7, C, 0, "st_out"),
        [-0.9, 0.9].forEach((H) => a.beam([s + C * (v + 0.5), z(7.45 + H), u + 3.25], [s + C * (v + 0.5), z(7.45 + H), R + 1], 0.06, Na)),
        a.sign(s + C * (y - 0.35), z(7.4), l + 2.8, 4.2, 0.7, -C, 0, `plat${d}_${k}`),
        [-1.7, 1.7].forEach((H) => a.beam([s + C * (y - 0.4), z(7.4 + H), l + 3.4], [s + C * (y - 0.4), z(7.4 + H), u - 0.35], 0.09, Na)));
      for (const H of [2.6, v + 2.4]) {
        if (H > en - 1.5) continue;
        const K = a.put(s + C * H, z(8.1));
        (K.box(0, u + 0.46, 0, 0.5, 0.08, 2.2, 11039039, N), K.box(k * -0.24, u + 0.8, 0, 0.07, 0.5, 2.2, 11039039, N));
        for (const se of [-0.9, 0.9]) K.box(0, u + 0.22, se, 0.42, 0.44, 0.08, Na, N);
        r.chance(0.8) && a.npc(s + C * (H + r.range(-0.7, 0.7)), z(7.7), u, 0, -k, 0.2);
      }
      (a.put(s + C * 5.2, z(8.25)).cylinder(0, u, 0, 0.24, 0.28, 0.8, 9, 752187),
        a.put(s + C * 1.05, z(8.55)).box(0, u + 1.65, 0, 0.1, 1.25, 1.7, Na, N));
      const W = a.path.point(s + C * 1.05, z(8.48));
      n.chunks
        .at(W.x, W.z)
        .shop.frame(W.x, 0, W.z, a.face(s, 0, -k))
        .quad(
          [-0.8, u + 1.08, 0.02],
          [0.8, u + 1.08, 0.02],
          [0.8, u + 2.22, 0.02],
          [-0.8, u + 2.22, 0.02],
          16777215,
          n.shopAtlas.uv("tarp" + r.int(0, 6)),
        );
      for (const H of [10, 23.5]) {
        a.put(s + C * H, z(5.4)).box(0, u + 2.95, 0, 3.5, 0.66, 0.12, Na, N);
        for (const K of [-1, 1]) a.sign(s + C * H, z(5.4), u + 2.66, 3.4, 0.56, K, 0, "station" + e.atlasIndex, 0.075);
        for (const K of [4.2, 6.6]) a.beam([s + C * H, z(K), u + 3.25], [s + C * H, z(K), R + 1], 0.05, Na);
      }
      (a.sign(s + C * 13.5, z(8.6), u + 1.35, 4.2, 0.7, 0, -k, "station" + e.atlasIndex, 0.06),
        [-1.8, 1.8].forEach((H) => a.beam([s + C * 24 + H, z(8.68), u], [s + C * 24 + H, z(8.68), u + 1.4], 0.09, Na)),
        a.sign(s + C * 24, z(8.6), u + 1.35, 4.2, 0.7, 0, -k, "station" + e.atlasIndex, 0.06),
        a.sign(s + C * 5.2, z(Hl - 0.08), u + 0.25, 3, 0.36, 0, -k, "st_gap", 0.06));
      for (const H of [4, 13, 22])
        ((a.tag = ho),
          a.put(s + C * H, z(5.6)).box(0, R - 0.05, 0, 0.3, 0.1, 1.7, 16774351, N),
          (a.tag = 255),
          [-0.7, 0.7].forEach((K) => a.beam([s + C * H, z(5.6 + K), R], [s + C * H, z(5.6 + K), R + 1], 0.05, Na)),
          a.lamp(s + C * H, z(5.6), R - 0.2, u, 2.3));
    }
    a.put(s, z(5.4)).box(0, u + 2.95, 0, 3.9, 0.74, 0.16, 1119256, N);
    for (const C of [-1, 1]) a.sign(s, z(5.4), u + 2.63, 3.8, 0.63, C, 0, `plat${d}_${k}`, 0.095);
    for (const C of [-1.6, 1.6]) a.beam([s + C, z(5.4), u + 3.3], [s + C, z(5.4), R + 1], 0.07, Na);
    for (let C = 0; C < 9; C++) a.npc(s + r.range(-en + 2, en - 2), z(r.range(4.8, 6)), u, 0, -k, 1.4);
  }
  const I = Math.min(t.soffitY - 0.07, l + 4.4),
    U = Math.min(u - 0.98, l + 4.6);
  ((a.tag = OA), a.prism(s - i.hall + 0.2, s + i.hall - 0.2, -2.6, 2.6, I, I + 0.05, 15133419));
  for (const k of m) a.prism(s - _ + 0.4, s + _ - 0.4, k * 4.5, k * 8.9, U, U + 0.05, 15133419);
  a.tag = ho;
  for (let k = -i.hall + 2; k < i.hall - 1; k += 3.4)
    if (
      (a.prism(s + k, s + k + 1.7, -1.75, -1.45, I - 0.04, I, 16774876),
      a.prism(s + k, s + k + 1.7, 1.45, 1.75, I - 0.04, I, 16774876),
      Math.abs(k) < _ - 2)
    )
      for (const z of m) a.prism(s + k, s + k + 1.7, z * 6.5, z * 6.8, U - 0.04, U, 16774876);
  ((a.tag = 255), a.prism(s - i.hall, s + i.hall, -Bn - 0.1, Bn + 0.1, l - 0.35, l, Sy));
  for (let k = 0, z = -i.hall; z < i.hall - 0.1; z += 3, k++)
    for (let O = 0; O < 6; O++) (k + O) % 2 && a.floor(s + z, s + Math.min(i.hall, z + 3), -9 + O * 3, -6 + O * 3, l + 0.006, wy);
  const E = Math.min(l + 2.5, u - 1),
    A = (k, z) => a.beam([s + k, z, l], [s + k, z, E], 0.09, dr),
    D = (k, z, O) => {
      (a.prism(s + k, s + z, O - 0.06, O + 0.06, l - 0.35, l + 0.85, 15790834),
        a.prism(s + k, s + z, O - 0.075, O + 0.075, l + 0.5, l + 0.7, c),
        a.panel(s + k, s + z, O, l + 0.85, E, l + 0.85, E, Wr),
        a.beam([s + k, O, E], [s + z, O, E], 0.11, dr));
      const C = Math.max(1, Math.round(Math.abs(z - k) / 2.4));
      for (let F = 0; F <= C; F++) A(k + ((z - k) * F) / C, O);
    };
  for (const k of m) {
    const z = (O) => k * O;
    (a.prism(s - i.wing, s + i.wing, z(Bn + 0.1), z(Vs), l - 0.35, l, Sy),
      a.floor(s - i.wing, s + i.wing, z(10.38), z(10.72), l + 0.012, Eu),
      D(-i.wing, i.wing, z(Vs - 0.05)));
    for (const O of [-1, 1]) {
      (D(O * vt, O * i.wing, z(Bn)), D(O * i.wing, O * i.hall, z(Bn)), a.walk(s + O * 0.1, s + O * i.wing, z(9.45), z(11.55), l, l));
      for (let H = 0; H < i.wing - 0.1; H += i.wing / 4) {
        const K = H + i.wing / 4;
        (a.sheet(
          [s + O * H, z(Bn + 0.1), l + 3.5],
          [s + O * K, z(Bn + 0.1), l + 3.5],
          [s + O * K, z(Vs + 0.2), l + 3.05],
          [s + O * H, z(Vs + 0.2), l + 3.05],
          f,
        ),
          a.beam([s + O * K, z(Bn + 0.1), l + 3.5], [s + O * K, z(Vs + 0.2), l + 3.05], 0.1, dr),
          a.beam([s + O * K, z(Vs - 0.05), E], [s + O * K, z(Vs - 0.05), l + 3.1], 0.09, dr));
      }
      (a.beam([s, z(Vs + 0.15), l + 3.05], [s + O * i.wing, z(Vs + 0.15), l + 3.05], 0.13, c),
        a.lamp(s + O * i.wing * 0.55, z(10.5), l + 2.9, l, 2),
        a.sign(s + O * (vt + 2.4), z(Bn + 0.1), l + 1, 3.4, 1.05, 0, k, "st_map" + d, 0.05));
      const C = s + O * (i.wing + i.run),
        F = { steel: dr, accent: c, glass: f, escalator: !0, up: O * k > 0, canopy: !0, outdoor: !0 };
      if (![0, 1.2, 2.4].every((H) => x(O * (i.wing + i.run - H), z(10.7)))) {
        a.cross(s + O * i.wing, z(Bn), z(Vs), l, l + 1.1, 15790834);
        continue;
      }
      (ng(a, C, s + O * i.wing, k, 9.72, 11.72, 0.17, l, F), a.cross(s + O * i.wing, z(Bn), z(9.66), l, E, Wr, "glass"));
      for (const H of [9.6, 11.86]) {
        const K = a.put(C + O * 0.25, z(H));
        (K.box(0, 1.75, 0, 0.3, 3.5, 0.44, c, N),
          K.box(0, 0.35, 0, 0.36, 0.7, 0.5, Na, N),
          a.block(C + O * 0.02, C + O * 0.48, z(H) - 0.16, z(H) + 0.16, -1, 3.5));
      }
      (a.put(C + O * 0.25, z(10.73)).box(0, 3.35, 0, 2.7, 0.78, 0.36, c, N),
        a.sign(C + O * 0.44, z(10.73), 3.02, 2.4, 0.4, O, 0, "station" + e.atlasIndex, 0.02),
        a.sign(C + O * 0.44, z(10.73), 3.42, 1, 0.28, O, 0, "st_in", 0.02));
      const W = a.put(C + O * 0.25, z(9.6));
      (W.cylinder(0, 3.5, 0, 0.06, 0.06, 1, 6, Na), W.box(0, 4.98, 0, 1.1, 1.1, 0.12, Na, N));
      for (const H of [-1, 1]) a.sign(C + O * 0.25, z(9.6), 4.46, 1.04, 1.04, H, 0, "st_logo", 0.075);
      a.lamp(C + O * 1.4, z(10.8), 3.3, 0.17, 2.6);
    }
    for (const O of [-1, 1])
      (a.put(s + O * (i.hall + 0.1), z(4.6)).box(0, l + 0.2, 0, 8.4, 1.5, 0.14, Na, N),
        a.sign(s + O * (i.hall + 0.18), z(4.6), l - 0.48, 8.2, 1.36, O, 0, "station" + e.atlasIndex));
  }
  for (const k of [-1, 1]) {
    const z = s + k * i.hall;
    (a.prism(z - 0.06, z + 0.06, -Bn, Bn, l - 0.35, l + 0.95, 15790834),
      a.cross(z, -Bn, Bn, l + 0.95, E, Wr, "glass"),
      a.beam([z, -Bn, E], [z, Bn, E], 0.11, dr));
    for (let O = -Bn; O <= Bn + 0.1; O += Bn / 4) A(k * i.hall, O);
  }
  (a.walk(s - vt + 0.35, s + vt - 0.35, -9.6, 9.6, l, l), a.floor(s - 0.17, s + 0.17, -10.4, 10.4, l + 0.012, Eu));
  for (const k of [-7.4, -2.3, 2.3, 7.4]) {
    const z = (Math.abs(k) < 3 ? I : U) - 0.04;
    ((a.tag = ho), a.put(s, k).box(0, z, 0, 1.6, 0.08, 0.35, 16774351, N), (a.tag = 255), a.lamp(s, k, z - 0.07, l, 2.6));
  }
  for (const k of [-1, 1]) {
    const z = (O) => s + k * O;
    a.walk(z(hf - 0.05), z(i.hall - 0.4), -6.25, 6.25, l, l);
    for (const O of m)
      (a.walk(z(hf - 0.05), z(y + 0.1), O * 6.2, O * 8.7, l, l), a.walk(z(v + 0.5), z(i.hall - 0.4), O * 6.2, O * 8.7, l, l));
    (a.prism(z(vt - 0.05), z(vt + 2.5), -1.85, 1.85, l, l + 1.02, c),
      a.prism(z(vt - 0.3), z(vt + 0.12), -1.95, 1.95, l + 1, l + 1.09, 16053488));
    for (const O of [-1.8, -0.6, 0.6, 1.8]) a.beam([z(vt), O, l + 1.05], [z(vt), O, l + 2.15], 0.08, dr);
    (a.cross(z(vt), -1.8, -0.6, l + 1.09, l + 2.12, Wr, "glass"),
      a.cross(z(vt), 0.6, 1.8, l + 1.09, l + 2.12, Wr, "glass"),
      a.cross(z(vt), -0.6, 0.6, l + 1.42, l + 2.12, Wr, "glass"));
    for (const O of [-1.82, 1.82]) a.panel(z(vt), z(vt + 2.45), O, l + 1.02, l + 2.12, l + 1.02, l + 2.12, Wr);
    (a.prism(z(vt + 2.4), z(vt + 2.5), -1.85, 1.85, l + 1.02, l + 2.12, 15790834),
      a.prism(z(vt - 0.35), z(vt + 2.6), -2.05, 2.05, l + 2.1, l + 2.54, 733035),
      a.sign(z(vt - 0.35), 0, l + 2.11, 2.52, 0.42, -k, 0, "st_tickets", 0.02),
      a.prism(z(vt + 0.45), z(vt + 0.95), -1.5, 1.5, l + 1.02, l + 1.06, 9067060),
      a.npc(z(vt + 1.35), 0, l + 0.12, -k, 0, 0.15),
      a.npc(z(vt + 1.7), 1.15, l + 0.12, -k, 0, 0.3),
      a.block(z(vt - 0.1), z(vt + 2.55), -1.95, 1.95, l, l + 2.3),
      a.lamp(z(vt + 1), 0, l + 2.05, l + 1.05, 1.6));
    for (let O = 0; O < r.int(1, 3); O++) a.npc(z(vt - 1.5 - O * 0.85), 1.25 + r.range(-0.15, 0.15), l, k, 0, 0.2);
    for (const O of m) {
      const C = (se) => O * se;
      for (let se = 0; se <= 3; se++) {
        const X = C(2.1 + se * 1.26),
          re = a.put(z(vt + 0.6), X);
        if (
          (re.box(0, l + 0.5, 0, 0.2, 1, 1.25, 14015711, N),
          re.box(0, l + 1.03, 0, 0.24, 0.07, 1.3, Na, N),
          re.box(0, l + 1.08, k * -0.4, 0.16, 0.05, 0.24, se < 3 ? 2278750 : 1920728, N),
          se === 3)
        )
          break;
        const me = a.path.point(z(vt + 0.6), C(2.73 + se * 1.26));
        (n.gates.push({ x: me.x, y: l + 0.55, z: me.z, yaw: a.yaw(s) }),
          a.walk(z(vt - 0.4), z(hf), C(2.73 + se * 1.26 - 0.44), C(2.73 + se * 1.26 + 0.44), l, l, { gate: !0 }));
      }
      (a.prism(z(vt + 0.35), z(vt + 0.75), C(2), C(6), l + 2.2, l + 2.32, Na),
        a.sign(z(vt + 0.33), C(4), l + 1.72, 2.3, 0.62, -k, 0, "st_in", 0.02),
        a.sign(z(vt + 0.77), C(4), l + 1.72, 2.3, 0.62, k, 0, "st_out", 0.02),
        a.beam([z(vt + 0.55), C(6), l], [z(vt + 0.55), C(6), l + 2.3], 0.12, dr),
        a.prism(z(vt + 0.62), z(vt + 0.74), C(6), C(Bn), l, l + 2.32, 15790834));
      for (let se = 0; se < 3; se++) {
        const X = C(6.6 + se * 0.95);
        (a.put(z(vt + 0.34), X).box(0, l + 0.98, 0, 0.82, 1.96, 0.55, 1456778, N),
          a.sign(z(vt + 0.05), X, l + 0.08, 0.78, 1.84, -k, 0, "st_tvm", 0.02));
      }
      (a.block(z(vt + 0.05), z(vt + 0.8), C(6.1), C(Bn), l, l + 2.3),
        r.chance(0.6) && a.npc(z(vt - 0.85), C(6.6 + r.int(0, 2) * 0.95), l, k, 0, 0.15));
      const F = i.hall - 1.7,
        W = a.put(z(F), C(3.1)),
        H = [11740702, 5911576, 1013358][(e.atlasIndex + (O > 0 ? 1 : 0) + (k > 0 ? 1 : 0)) % 3];
      (W.box(0, l + 0.5, k * -0.75, 3.2, 1, 0.5, H, N),
        W.box(0, l + 1.04, k * -0.75, 3.3, 0.08, 0.7, 16050902, N),
        W.box(0, l + 1.2, k * 0.95, 3.2, 2.4, 0.16, we(H, 0.7), N));
      for (let se = 0; se < 6; se++)
        W.box(-1.25 + se * 0.5, l + 1.24, k * -0.75, 0.26, 0.32, 0.3, [16765286, 16052712, 15167313][se % 3], N);
      W.box(0, l + 2.42, k * -0.1, 3.4, 0.14, 2.3, H, N);
      for (const se of [-1.55, 1.55]) W.box(se, l + 1.7, k * -1.1, 0.08, 1.4, 0.08, Na, ke);
      (a.sign(z(F - 1.3), C(3.1), l + 1.86, 2.9, 0.5, -k, 0, "st_kiosk" + ((e.atlasIndex + (O > 0 ? 1 : 0) + (k > 0 ? 1 : 0)) % 3), 0.02),
        a.block(z(F - 1.05), z(i.hall - 0.3), C(1.4), C(4.8), l, l + 2.4),
        a.npc(z(F + 0.2), C(3.1), l, -k, 0, 0.3),
        r.chance(0.7) && a.npc(z(F - 1.9), C(3.1 + r.range(-1, 1)), l, k, 0, 0.3));
      const K = a.put(z(Math.min(i.hall - 4.2, 14)), C(5.4));
      K.box(0, l + 0.46, 0, 0.5, 0.08, 2.4, 11039039, N);
      for (const se of [-1, 1]) K.box(0, l + 0.22, se, 0.42, 0.44, 0.08, Na, N);
      a.npc(z(r.range(9, 13)), C(r.range(1.5, 4.8)), l, r.range(-1, 1), O, 1);
      for (const se of [9.5, i.hall - 4])
        ((a.tag = ho),
          a.put(z(se), C(2.2)).box(0, I - 0.04, 0, 1.6, 0.08, 0.35, 16774351, N),
          (a.tag = 255),
          a.lamp(z(se), C(2.2), I - 0.12, l, 2.8));
    }
  }
  a.block(s - i.hall, s + i.hall, -Bn, Bn, l - 0.9, l - 0.05);
  for (const k of m) a.block(s - en, s + en, k * ff, k * 6.2, u - 0.9, u - 0.05);
  n.landmarks.push({ x: e.x, z: e.z, name: `${d === 2 ? "MRT" : "LRT"} ${e.name}`, icon: "M" });
}
function vR(a, e, t) {
  const n = a.rng,
    r = e.length;
  if (r < 14) return;
  for (let u = 8; u < r - 8; u += 13) {
    const c = e.at(u),
      f = Math.atan2(c.tx, c.tz),
      d = a.chunks.at(c.x, c.z).solid.frame(c.x, 0, c.z, f),
      m = n.next();
    if (m < 0.4) {
      d.box(0, 3.5, 0, 3.4, 0.03, 0.03, 3355443);
      for (let g = 0; g < 5; g++)
        d.box(-1.2 + g * 0.6, 3.14, 0, 0.42, 0.68, 0.04, n.pick([16777215, 15087942, 4553629, 16765286, 2792847, 16033472]), N);
    } else if (m < 0.65) {
      (d.box(1.25, 1.7, 0, 0.08, 3.4, 0.08, 7041141), d.box(1, 3.4, 0, 0.55, 0.12, 0.2, 16774084, N));
      const g = e.point(u, 1);
      a.lamps.push({ x: g.x, y: 3.35, z: g.z });
    } else if (m < 0.85) {
      const g = e.point(u, n.range(-0.7, 0.7));
      a.npcs.push({ x: g.x, z: g.z, y: 0.03, yaw: n.range(0, 6.28) });
    }
  }
  const s = r - 1.6,
    i = e.at(s),
    l = e.at(r);
  if (r > 24 && a.raster.get(l.x, l.z) === wr) {
    const u = Math.atan2(i.tx, i.tz),
      c = a.chunks.at(i.x, i.z).solid.frame(i.x, 0, i.z, u);
    for (const f of [-1.42, 1.42]) c.box(f, 1.6, 0, 0.14, 3.2, 0.14, 1920728);
    c.box(0, 3.4, 0, 3.1, 0.5, 0.1, 1920728, N);
    for (const f of [u, u + Math.PI])
      Va(a, i.x, i.z, f).quad(
        [-1.45, 3.19, 0.06],
        [1.45, 3.19, 0.06],
        [1.45, 3.62, 0.06],
        [-1.45, 3.62, 0.06],
        16777215,
        a.roadAtlas.uv("land" + (25 + (t % 3))),
      );
  }
}
function ky(a, e = "Baywalk Boulevard") {
  const t = new Map();
  for (const u of a.graph.edges)
    if (u.name === e)
      for (let c = 0; c <= u.poly.length; c += 0.5) {
        const f = u.poly.point(c, u.spec.half + u.spec.sidewalk);
        t.set(Math.round(f.z), f.x);
      }
  const n = Math.min(...t.keys()),
    r = Math.max(...t.keys()),
    s = (u) => t.get(Math.round(u)) ?? Ut(u);
  for (let u = n; u < r; u++)
    for (let c = Math.floor(Ut(u + 0.5)); c <= s(u) + 1; c++) a.raster.get(c + 0.5, u + 0.5) === pa && a.raster.set(c + 0.5, u + 0.5, Ln);
  for (let u = n; u < r; u += 2) {
    const c = Ut(u),
      f = Ut(u + 2),
      d = s(u),
      m = s(u + 2);
    if (a.raster.get((c + d) / 2, u + 1) === yo || d - c < 1) continue;
    const g = a.chunks.at(c, u).solid.reset(),
      x = Math.floor(u / 2) % 6 === 0,
      y = (v, _, S) =>
        g.quad(
          [c + (d - c) * v, 0.024, u],
          [f + (m - f) * v, 0.024, u + 2],
          [f + (m - f) * _, 0.024, u + 2],
          [c + (d - c) * _, 0.024, u],
          S,
        );
    (y(0, 0.3, x ? 10966591 : 13352872), y(0.3, 0.72, x ? 9406068 : 12168599), y(0.72, 1, 6130239));
  }
  const i = a.rng,
    l = (u, c) => a.raster.get(u, c) === Ln;
  for (let u = n + 6; u < r - 6; u += 9) {
    const c = Ut(u),
      f = s(u) - c;
    if (f < 10) continue;
    const d = Math.round((u - n) / 9);
    if (
      (l(c + f * 0.85, u) && ja(a, c + f * 0.85, u),
      d % 2 === 0 && l(c + 2.4, u) ? Sa(a, c + 2.4, u, 2046559) : l(c + 3, u) && Wa(a, c + 3, u, -Math.PI / 2),
      d % 5 === 2 && l(c + f * 0.55, u) && cs(a, c + f * 0.55, u, Math.PI / 2),
      l(c + f * 0.4, u))
    )
      for (let m = 0; m < 2; m++)
        a.npcs.push({ x: c + i.range(1.6, f * 0.65), z: u + i.range(-3, 3), y: 0.03, yaw: -Math.PI / 2 + i.range(-0.5, 0.5) });
  }
}
function ER(a) {
  const { z: e, length: t, half: n } = jr,
    r = Ut(e),
    s = r - t;
  for (let c = s; c < r; c += 4) {
    const f = Math.min(r, c + 4),
      d = a.chunks.at(c, e).solid.reset();
    d.quad([c, 0.02, e + n], [f, 0.02, e + n], [f, 0.02, e - n], [c, 0.02, e - n], Math.round((c - s) / 4) % 2 ? 11774616 : 10985100);
    for (const m of [-1, 1]) {
      const g = e + m * n;
      (d.box((c + f) / 2, -0.35, g, f - c, 0.75, 0.35, 9143671, ke),
        d.cylinder(c + 1, -3.4, g - m * 0.8, 0.4, 0.4, 3.2, 7, 7301727, !1),
        d.beam([c, 1.05, g], [f, 1.05, g], 0.09, 15921900),
        d.beam([c, 0.6, g], [f, 0.6, g], 0.06, 15921900),
        d.box(c, 0.53, g, 0.1, 1.06, 0.1, 15921900));
    }
  }
  const i = a.chunks.at(s, e).solid.reset();
  (i.quad([s, -0.7, e - n], [s, -0.7, e + n], [s, 0.02, e + n], [s, 0.02, e - n], 9143671),
    i.beam([s, 1.05, e - n], [s, 1.05, e + n], 0.09, 15921900));
  for (const c of [-1, 1]) a.colliders.box((s + r) / 2, e + c * n, t / 2, 0.12, 0, 1.2);
  a.colliders.box(s, e, 0.12, n, 0, 1.2);
  for (let c = s + 5; c < r - 4; c += 15) Sa(a, c, e - n + 0.7, 2046559);
  const l = r + 1.5,
    u = a.chunks.at(l, e).solid.frame(l, 0, e, Math.PI / 2);
  for (const c of [-5, 5]) {
    u.box(c, 2.4, 0, 0.5, 4.8, 0.5, 2046559, N);
    const f = It(l, e, Math.PI / 2, c, 0);
    a.colliders.circle(f.x, f.z, 0.4, 5);
  }
  u.box(0, 5, 0, 11, 1.2, 0.4, 2046559, N);
  for (const c of [Math.PI / 2, -Math.PI / 2])
    Va(a, l, e, c).quad([-3.6, 4.48, 0.22], [3.6, 4.48, 0.22], [3.6, 5.52, 0.22], [-3.6, 5.52, 0.22], 16777215, a.roadAtlas.uv("land22"));
  p0(a, s + 24, e - n - 5.5, Math.PI / 2, 34, 1920728, !1);
  for (let c = 0; c < 14; c++)
    a.npcs.push({ x: a.rng.range(s + 2, r - 3), z: e + a.rng.range(-3.6, 3.6), y: 0.03, yaw: a.rng.range(0, 6.28) });
  a.landmarks.push({ x: (s + r) / 2, z: e, name: "Muelle Pier 7", icon: "⛴" });
}
function AR(a, e, t) {
  const n = Ut(446) + 9,
    r = 15,
    s = 18,
    i = a.chunks.at(n, 446).solid.frame(n, 0, 446, 0);
  i.box(0, 0.25, 0, 7, 0.5, 14, 13352872, N);
  for (const d of [-1, 1]) for (const m of [-1, 1]) i.beam([d * 2.2, 0.5, m * 6], [d * 1.5, s, 0], 0.5, 16053488);
  (a.colliders.box(n, 446, 3.5, 7, 0, 3),
    Va(a, n, 446, Math.PI / 2).quad([-4, 2, 3.6], [4, 2, 3.6], [4, 3.2, 3.6], [-4, 3.2, 3.6], 16777215, a.roadAtlas.uv("land23")));
  const l = new Ht(),
    u = 16,
    c = [15087942, 16760331, 2792847, 1920728];
  for (let d = 0; d < u; d++) {
    const m = (d / u) * Math.PI * 2,
      g = ((d + 1) / u) * Math.PI * 2,
      x = (y, v, _) => [_, Math.sin(y) * v, Math.cos(y) * v];
    for (const y of [-1.1, 1.1]) (l.beam(x(m, r, y), x(g, r, y), 0.26, 16053488), l.beam([y, 0, 0], x(m, r, y), 0.12, 14278112));
    (l.beam(x(m, r, -1.1), x(m, r, 1.1), 0.16, 14278112), l.blob(0, Math.sin(m) * r, Math.cos(m) * r, 1.15, 1.2, c[d % 4], 8));
  }
  l.beam([-1.9, 0, 0], [1.9, 0, 0], 1, 15907084);
  const f = new an(l.build(), t);
  (f.position.set(n, s, 446), (f.castShadow = !0), e.add(f));
  for (let d = 0; d < 6; d++) {
    const m = 422 - d * 5;
    (_o(a, Ut(m) + 8, m, Math.PI / 2, [16765286, 15681391, 448160]), a.npcs.push({ x: Ut(m) + 9.6, z: m, y: 0.03, yaw: -Math.PI / 2 }));
  }
  return (a.landmarks.push({ x: n, z: 446, name: "Bay Eye Perya", icon: "🎡" }), f);
}
function PR(a) {
  const e = (t, n, r, s) => {
    const i = Math.hypot(r - t, s - n),
      l = Math.ceil(i / 8),
      u = Math.atan2(r - t, s - n);
    for (let c = 0; c < l; c++) {
      const f = (c + 0.5) / l,
        d = t + (r - t) * f,
        m = n + (s - n) * f;
      if (d > En - 1 && Math.abs(m - Tu) < Ia + 4) continue;
      const g = a.chunks.at(d, m).solid.frame(d, 0, m, u),
        x = i / l;
      (g.box(0, 2.6, 0, 0.8, 5.2, x, c % 2 ? 11183255 : 11775391, N),
        g.box(0, 0.5, 0, 0.86, 1, x, 7305820, ke),
        g.box(0, 5.35, 0, 1.1, 0.3, x, 13617595, N),
        g.box(0, 2.8, -x / 2, 1.3, 5.6, 0.9, 10130568, N),
        a.colliders.box(d, m, 0.65, x / 2 + 0.1, u, 6));
    }
  };
  (e(Ut(-En) - 2, -En, En, -En), e(En, -En, En, En), e(En, En, Ut(En) - 2, En));
  for (const [t, n, r] of [
    [-54, -En + 0.9, 0],
    [En - 0.9, 44, -Math.PI / 2],
    [326, -En + 0.9, 0],
  ]) {
    const s = a.chunks.at(t, n).solid.frame(t, 0, n, r);
    s.box(0, 6.6, -0.1, 13, 2.2, 0.25, 1981066, N);
    for (const i of [-5.6, 5.6]) s.box(i, 3, 0, 0.3, 6, 0.3, 4936280);
    Va(a, t, n, r).quad([-6.2, 5.7, 0.05], [6.2, 5.7, 0.05], [6.2, 7.5, 0.05], [-6.2, 7.5, 0.05], 16777215, a.roadAtlas.uv("land24"));
  }
}
function Ry(a) {
  const e = [];
  for (const [r, s] of ek) {
    const { e: i } = $m(a.graph, r, s);
    for (const l of i.poly.samples(0, i.poly.length, 5)) e.push(i.poly.point(l, -(i.spec.half + i.spec.sidewalk + 0.8)));
  }
  const t = e[0],
    n = e[e.length - 1];
  return [...e.filter((r) => r.z > 232 && r.z < 374), { x: 686, z: 380 }, { x: 676, z: 236 }];
}
function LR(a) {
  const e = Ry(a),
    t = a.rng,
    n = Math.min(...e.map((f) => f.x)),
    r = Math.max(...e.map((f) => f.x)),
    s = Math.min(...e.map((f) => f.z)),
    i = Math.max(...e.map((f) => f.z));
  a.raster.fillPoly(e, (f) => (f === pa ? ma : f));
  const l = (f, d) => qx(f, d, e) && a.raster.get(f, d) === ma;
  for (let f = n; f < r; f += 4)
    for (let d = s; d < i; d += 4) {
      if (!l(f + 2, d + 2)) continue;
      const m = we(10123858, 0.93 + lg(f / 22, d / 22) * 0.12 + t.next() * 0.02);
      a.chunks
        .at(f, d)
        .solid.reset()
        .quad([f, 0.03, d + 4], [f + 4, 0.03, d + 4], [f + 4, 0.03, d], [f, 0.03, d], m);
    }
  const u = e.length - 2;
  for (let f = 0; f < u - 1; f++) {
    const d = e[f],
      m = e[f + 1],
      g = Math.hypot(m.x - d.x, m.z - d.z);
    if (g < 0.6) continue;
    const x = (d.x + m.x) / 2,
      y = (d.z + m.z) / 2,
      v = ((m.z - d.z) / g) * 1.8,
      _ = (-(m.x - d.x) / g) * 1.8;
    if ([d, m, { x, z: y }].some((T) => a.raster.get(T.x + v, T.z + _) !== ma)) continue;
    const S = Math.atan2(m.x - d.x, m.z - d.z),
      R = a.chunks.at(x, y).solid.frame(x, 0, y, S);
    if ((R.box(0, 1.2, 0, 0.1, 2.4, g, f % 2 ? 3107663 : 15263968, N), a.colliders.box(x, y, 0.1, g / 2 + 0.05, S, 2.4), f % 8 === 4)) {
      const T = S - Math.PI / 2;
      (R.box(0.5, 3.7, 0, 0.2, 3, 11, 1981066, N),
        Va(a, x, y, T).quad(
          [-5.2, 2.9, -0.32],
          [5.2, 2.9, -0.32],
          [5.2, 4.5, -0.32],
          [-5.2, 4.5, -0.32],
          16777215,
          a.roadAtlas.uv("land20"),
        ));
    }
  }
  const c = (f) => {
    for (let d = 0; d < 60; d++) {
      const m = t.range(n, r),
        g = t.range(s, i);
      let x = !0;
      for (let y = 0; y < 8 && x; y++) x = l(m + Math.cos(y * 0.785) * f, g + Math.sin(y * 0.785) * f);
      if (x && !a.colliders.resolve(m, g, f, 0.2, 3).hit) return { x: m, z: g };
    }
    return null;
  };
  for (let f = 0; f < 3; f++) {
    const d = c(9);
    if (!d) continue;
    const m = a.chunks.at(d.x, d.z).solid.frame(d.x, 0, d.z, t.range(0, 6.28));
    m.box(0, 0.5, 0, 4, 1, 4, 10130568, N);
    for (const g of [-0.8, 0.8]) for (const x of [-0.8, 0.8]) m.box(g, 17, x, 0.22, 34, 0.22, 15907084, ke);
    for (let g = 2; g < 34; g += 2.4)
      (m.beam([-0.8, g, 0.8], [0.8, g + 2.2, 0.8], 0.12, 15907084), m.beam([0.8, g, -0.8], [-0.8, g + 2.2, -0.8], 0.12, 15907084));
    (m.box(0, 34.8, 6, 1.1, 1, 34, 15907084, N),
      m.box(0, 34, -9, 2, 2.4, 3, 8091501, N),
      m.box(1.3, 33.4, 1, 1.4, 1.8, 1.8, 15263968, N),
      m.beam([0, 34.3, 17], [0, 17, 17], 0.06, 2236962),
      m.box(0, 16.4, 17, 1.5, 1, 1.5, 9133620, N),
      a.colliders.box(d.x, d.z, 2, 2, 0, 34));
  }
  for (let f = 0; f < 5; f++) {
    const d = c(9);
    if (!d) continue;
    const m = t.range(0, 1.5),
      g = a.chunks.at(d.x, d.z).solid.frame(d.x, 0, d.z, m),
      x = t.int(1, 4);
    for (let y = 0; y < x; y++) {
      for (const v of [-5, 0, 5]) for (const _ of [-4, 4]) g.box(v, y * 3.2 + 1.6, _, 0.5, 3.2, 0.5, 10722706, ke);
      (g.box(0, y * 3.2 + 3.2, 0, 11.5, 0.3, 9.4, 11775391, N),
        g.quad(
          [-5.75, y * 3.2 + 3.04, -4.7],
          [5.75, y * 3.2 + 3.04, -4.7],
          [5.75, y * 3.2 + 3.04, 4.7],
          [-5.75, y * 3.2 + 3.04, 4.7],
          8091501,
        ));
    }
    for (const y of [-5, 0, 5])
      for (const v of [-4, 4]) for (const _ of [-0.15, 0.15]) g.box(y + _, x * 3.2 + 1, v + _, 0.05, 1.7, 0.05, 8014378, ke);
    for (const y of [-5, 0, 5])
      for (const v of [-4, 4]) {
        const _ = It(d.x, d.z, m, y, v);
        a.colliders.box(_.x, _.z, 0.25, 0.25, m, 3.2);
      }
  }
  for (let f = 0; f < 18; f++) {
    const d = c(3.4);
    if (!d) continue;
    const m = a.chunks.at(d.x, d.z).solid.frame(d.x, 0, d.z, t.range(0, 6.28)),
      g = f % 4;
    if (g === 0) (m.cylinder(0, 0, 0, 3, 0.2, 1.9, 10, t.pick([9407104, 12032618, 7301730])), a.colliders.circle(d.x, d.z, 2, 1.6));
    else if (g === 1) {
      for (let x = 0; x < 3; x++) m.box(0, 0.55, (x - 1) * 1.25, 4.6, 1.1, 1.1, 11775391, N);
      a.colliders.circle(d.x, d.z, 1.9, 1.2);
    } else
      g === 2
        ? (m.box(0, 0.5, 0, 2.6, 0.9, 3.4, 2829875, N),
          m.box(0, 1.7, -0.2, 2.3, 1.4, 2.6, 15907084, N),
          m.box(-0.6, 2.8, 0.4, 1, 1.1, 1.2, 2241343, N),
          m.beam([0.4, 2, 1], [0.4, 4.4, 3.6], 0.4, 15907084),
          m.beam([0.4, 4.4, 3.6], [0.4, 1.4, 5.2], 0.32, 15907084),
          m.box(0.4, 1, 5.2, 1, 0.8, 0.8, 4936280, N),
          a.colliders.circle(d.x, d.z, 1.9, 3))
        : a.parked.push({ x: d.x, z: d.z, yaw: t.range(0, 6.28), type: "truck" });
  }
  (a.landmarks.push({ x: (Math.max(...e.slice(0, u).map((f) => f.x)) + 676) / 2 - 10, z: 300, name: "Phase 2 Expansion Site", icon: "🚧" }),
    a.blocks.push({ obb: { x: 632, z: 300, hw: 30, hd: 120, yaw: 0 }, color: "#8f744f" }));
}
function Xa(a, e, t, n, r, s, i, l) {
  const u = Va(a, e, t, n),
    c = (i * 96) / 640;
  u.quad([-i / 2, r, s], [i / 2, r, s], [i / 2, r + c, s], [-i / 2, r + c, s], 16777215, a.roadAtlas.uv("land" + l));
}
function qR(a) {
  xu.filter((e) => !e.big).forEach((e, t) => {
    const { x: n, z: r, r: s } = e,
      i = s - 4.8 - 2.4,
      l = a.chunks.at(n, r).solid.frame(n, 0, r, 0);
    (a.raster.stampCircle(n, r, i + 2.4, Ln, !0),
      l.cylinder(0, 0, 0, i + 0.5, i + 0.5, 0.3, 24, 14209730),
      l.cylinder(0, 0.3, 0, i - 0.2, i - 0.2, 0.06, 24, 5209910),
      a.colliders.circle(n, r, i + 0.5, 0.9),
      t === 0
        ? (l.cylinder(0, 0.3, 0, 4, 4, 0.9, 16, 13616820),
          l.cylinder(0, 1.2, 0, 1.6, 0.7, 16, 4, 15327952),
          l.cylinder(0, 17.2, 0, 0.7, 0.05, 1.4, 4, 15327952),
          l.blob(0, 19, 0, 0.5, 0.5, 15907084, 8))
        : (l.cylinder(0, 0.3, 0, 5.2, 5.2, 0.7, 18, 13946560),
          l.cylinder(0, 0.95, 0, 4.7, 4.7, 0.08, 18, 4886440),
          l.cylinder(0, 0.3, 0, 1.4, 1.1, 4, 10, 15065040),
          l.cylinder(0, 4.3, 0, 2.2, 2.6, 0.4, 12, 15065040),
          l.cylinder(0, 4.7, 0, 0.4, 0.1, 4.5, 6, 15907084)));
    for (let u = 0; u < 10; u++) {
      const c = (u / 10) * Math.PI * 2,
        f = Math.cos(c) * (i - 1.8),
        d = Math.sin(c) * (i - 1.8);
      if (u % 2) ja(a, n + f, r + d);
      else {
        a.chunks.at(n, r).solid.frame(n, 0, r, 0).cylinder(f, 0.3, d, 0.08, 0.05, 7, 6, 14278112);
        const m = Va(a, n, r, 0);
        ((m.tag = Mu),
          m.quad([f + 0.05, 5.8, d], [f + 1.8, 5.8, d], [f + 1.8, 7, d], [f + 0.05, 7, d], 16777215, a.roadAtlas.uv("flag")),
          (m.tag = 255));
      }
    }
    for (let u = 0; u < 24; u++) {
      const c = (u / 24) * Math.PI * 2;
      a.chunks
        .at(n, r)
        .solid.frame(n, 0, r, 0)
        .blob(Math.cos(c) * 6, 0.6, Math.sin(c) * 6, 0.6, 0.45, [15087942, 16765286, 16740518, 4165434][u % 4], 5);
    }
    a.landmarks.push({ x: n, z: r, name: e.name, icon: "◎" });
  });
}
function Dy(a, e, t, n, r, s = 3) {
  let i = null,
    l = 1 / 0;
  const u = a.landmarks.filter((c) => c.icon === "M");
  for (const c of a.graph.edges)
    if (!(c.type === "rotonda" || c.poly.project({ x: e, z: t }).d > 170))
      for (let f = c.trimA + 6; f < c.poly.length - c.trimB - 6; f += 4) {
        const d = c.poly.at(f);
        if (c.rail && u.some((g) => Math.hypot(g.x - d.x, g.z - d.z) < 38)) continue;
        const m = fa({ x: d.tx, z: d.tz });
        for (const g of [1, -1]) {
          const x = m.x * g,
            y = m.z * g;
          for (const v of [3.6, 5, 7, 10, 13, 17]) {
            const _ = c.spec.half + c.spec.sidewalk + v + r / 2,
              S = d.x + x * _,
              R = d.z + y * _,
              T = Math.hypot(S - e, R - t) + v * 1.5;
            if (T >= l || T > 190) continue;
            const P = Math.atan2(-x, -y);
            if (!a.raster.isFree({ x: S, z: R, hw: n / 2 + s, hd: r / 2 + s, yaw: P })) continue;
            let L = 0,
              I = !1,
              U = 0;
            for (let E = -n / 2 + 1; E <= n / 2 - 1; E += 2) {
              U++;
              for (let A = 0; A < v + 7; A += 0.5) {
                const D = It(S, R, P, E, r / 2 + A),
                  k = a.raster.get(D.x, D.z);
                if (k === wr) {
                  L++;
                  break;
                }
                if (k !== pa && k !== ma) {
                  I = !0;
                  break;
                }
              }
              if (I) break;
            }
            I || L < U * 0.8 || ((i = { x: S, z: R, yaw: P, w: n, d: r }), (l = T));
          }
        }
      }
  return i;
}
function hz(a) {
  (Le(a.at(0, -2).f, 30, 21, 0, 2, 4.3, 3.7, (r, s) => (r === 0 && s !== 2 ? G.LOBBY : G.BAND), 16054778),
    a.g.box(0, 8.8, -2, 30.8, 0.5, 21.8, 756368, N));
  const e = a.at(-3, -4);
  Le(e.f, 20, 13, 9, 9, 3.4, 3.3, (r, s) => (s % 2 ? (r % 2 ? G.BAND : G.BAND_LIT) : G.FINS), 16777215);
  const t = 9 + 9 * 3.4;
  (e.g.box(0, t + 0.2, 0, 20.8, 0.5, 13.8, 15660020, N),
    e.g.box(8.6, 9 + 15.3, 6.6, 3.4, 30.6, 0.7, 756368, N),
    e.g.cylinder(0, t + 0.4, 0, 6.6, 6.6, 0.5, 20, 9411230));
  const n = e.spot(0, 0);
  (e.b.chunks
    .at(e.x, e.z)
    .sign.frame(n.x, t + 0.93, n.z, e.yaw)
    .quad([-5.6, 0, 5.6], [5.6, 0, 5.6], [5.6, 0, -5.6], [-5.6, 0, -5.6], 16777215, a.b.roadAtlas.uv("helipad")),
    pf(a, 5.6, t - 2.6, 3, 3.4),
    a.g.box(-6, 3.7, 10.6, 11, 0.35, 4.4, 756368, N));
  for (const r of [-11, -1]) (a.g.cylinder(r, 0, 12.2, 0.18, 0.18, 3.6, 8, 15265005, !1), a.post(r, 12.2));
  (a.name("medcenter", 4, 12.84, 9.4, -6), a.g.box(9.6, 3.5, 10.6, 8.6, 0.35, 4.4, 14753070, N));
  for (const r of [5.6, 13.6]) (a.g.cylinder(r, 0, 12.2, 0.18, 0.18, 3.4, 8, 15265005, !1), a.post(r, 12.2));
  (pf(a, 9.6, 4.6, 12.7, 1.3),
    a.park("suv", 8, 10.6, 0),
    a.park("suv", 11.2, 10.6, 0),
    a.block(0, -2, 30, 21, t, "#cfe3e6"),
    a.service("hospital", "Hilaga Medical Center", 14.6),
    a.people(9, -11, 3, 9.2, 12));
}
function Nz(a) {
  return qy(a).map(({ edge: e, s: t }) => {
    const n = e.poly.at(t);
    return { x: n.x, z: n.z, hw: e.spec.half + e.spec.sidewalk + 1, hd: Fn + 1.2, yaw: Math.atan2(n.tx, n.tz) };
  });
}
function Oz(a) {
  const e = a.rng;
  for (const { edge: t, s: n } of qy(a)) {
    const r = new My(a, t.poly),
      s = t.spec.half,
      i = s + t.spec.sidewalk - 0.2,
      l = i - 0.05,
      u = l - 1.75,
      c = s - 0.25,
      f = 3.3,
      d = (y) => wt + 0.15 + f * (1 - (y / c) ** 2);
    r.prism(n - Fn, n + Fn, -i, i, wt - 0.32, wt, 14277848);
    for (let y = -i + 0.2; y < i - 0.3; y += 1.2)
      Math.round(y / 1.2) % 2 && r.floor(n - Fn, n + Fn, y, Math.min(i, y + 1.2), wt + 0.006, 12831431);
    (r.floor(n - 0.16, n + 0.16, -i + 0.3, i - 0.3, wt + 0.012, mf),
      r.walk(n - Fn + 0.12, n + Fn - 0.12, -i + 0.25, i - 0.25, wt, wt),
      r.block(n - Fn, n + Fn, -i, i, wt - 0.6, wt - 0.05));
    for (const y of [-1, 1]) {
      const v = n + y * (Fn + 0.12);
      (r.prism(v - 0.14, v + 0.14, -i, i, wt - 0.62, wt + 0.1, zu), r.prism(v - 0.155, v + 0.155, -i, i, wt - 0.3, wt - 0.18, ql));
      const _ = y < 0 ? -i : -u + 0.02,
        S = y < 0 ? u - 0.02 : i;
      (r.cross(v, _, S, wt + 0.1, wt + 1.02, gg, "glass"), r.beam([v, _, wt + 1.08], [v, S, wt + 1.08], 0.1, mf));
      const R = Math.round((S - _) / 1.5);
      for (let P = 0; P <= R; P++) {
        const L = _ + ((S - _) * P) / R;
        r.beam([v, L, wt], [v, L, wt + 1.08], 0.06, ql);
      }
      const T = 16;
      for (let P = 0; P < T; P++) {
        const L = -c + (2 * c * P) / T,
          I = -c + (2 * c * (P + 1)) / T;
        (r.beam([v, L, d(L)], [v, I, d(I)], 0.3, ql), P > 0 && r.beam([v, L, wt + 0.05], [v, L, d(L)], 0.05, 13950174));
      }
      for (const P of [-c, c]) r.put(v, P).box(0, wt - 0.1, 0, 0.75, 0.9, 0.5, Wl, N);
      for (let P = _ + 0.9; P < S - 0.5; P += 1.9) {
        const L = r.put(v + y * 0.32, P);
        L.box(0, wt - 0.02, 0, 1.3, 0.3, 0.34, Wl, N);
        for (let I = 0; I < 4; I++)
          L.blob(
            -0.48 + I * 0.32,
            wt + 0.2 - (I % 2) * 0.12,
            y * e.range(0, 0.14),
            0.24,
            0.2,
            e.pick([14034030, 14696586, 12720219, 4165434]),
            5,
          );
      }
      (r.sign(v + y * 0.52, 0, wt - 0.74, 4.6, 0.76, y, 0, "tawiran", 0.03),
        r.put(v + y * 0.5, 0).box(0, wt - 0.36, 0, 4.76, 0.9, 0.08, Wl, N));
      for (const P of [-s * 0.62, s * 0.62])
        (r.put(v + y * 0.5, P).box(0, wt - 0.36, 0, 1.36, 1.36, 0.08, Wl, N),
          r.sign(v + y * 0.52, P, wt - 0.98, 1.24, 1.24, y, 0, "jaywalk", 0.03));
    }
    for (const y of [-0.5, -0.25, 0, 0.25, 0.5]) r.beam([n - Fn - 0.12, c * y, d(c * y)], [n + Fn + 0.12, c * y, d(c * y)], 0.14, ql);
    const m = s - 1.1,
      g = Math.max(3, Math.round((2 * m) / 2.2));
    for (let y = 0; y <= g; y++) {
      const v = -m + (2 * m * y) / g;
      for (const S of [-1, 1])
        (r.beam([n + S * Fn, v, wt], [n + S * Fn, v, wt + 2.35], 0.08, zu),
          r.beam([n + S * Fn, v, wt + 2.35], [n, v, wt + 2.72], 0.08, zu));
      if (y === g) break;
      const _ = -m + (2 * m * (y + 1)) / g;
      for (const S of [-1, 1])
        r.sheet([n + S * (Fn + 0.15), v, wt + 2.32], [n + S * (Fn + 0.15), _, wt + 2.32], [n, _, wt + 2.72], [n, v, wt + 2.72], gg);
      y % 2 === 0 &&
        ((r.tag = ho),
        r.put(n, (v + _) / 2).box(0, wt + 2.6, 0, 0.9, 0.06, 0.16, 16774351, N),
        (r.tag = 255),
        r.lamp(n, (v + _) / 2, wt + 2.45, wt, 1.7));
    }
    for (const y of [-1, 1]) r.beam([n + y * Fn, -m, wt + 2.35], [n + y * Fn, m, wt + 2.35], 0.1, ql);
    r.beam([n, -m, wt + 2.72], [n, m, wt + 2.72], 0.1, mf);
    for (const y of [1, -1]) {
      const v = y * (s + 0.55);
      r.put(n, v).box(0, 0.3, 0, 0.62, 0.6, 1, Wl, N);
      for (const T of [-1, 1]) r.beam([n + T * 0.2, v, 0.5], [n + T * (Fn - 0.1), v, wt - 0.4], 0.32, zu);
      r.block(n - 0.5, n + 0.5, v - 0.3, v + 0.3, -1, 1.2);
      const _ = n - y * Fn,
        S = _ - y * mg;
      (ng(r, S, _, y, u, l, 0.17, wt, { steel: ql, accent: mf, glass: gg, escalator: !1, canopy: !0, outdoor: !0 }),
        r.prism(_ - y * 0.02, _ + y * 0.3, y * u, y * l, wt - 0.3, wt + 0.004, 14277848));
      const R = S - y * 0.2;
      for (const T of [u - 0.12, l + 0.1])
        (r.put(R, y * T).box(0, 1.6, 0, 0.24, 3.2, 0.34, zu, N), r.block(R - 0.18, R + 0.18, y * T - 0.13, y * T + 0.13, -1, 3.2));
      (r.put(R, (y * (u + l)) / 2).box(0, 3.12, 0, 2.3, 0.56, 0.3, Wl, N),
        r.sign(R - y * 0.17, (y * (u + l)) / 2, 2.93, 2.1, 0.38, -y, 0, "tawiran", 0.02));
      for (let T = 0; T < 2; T++) e.chance(0.7) && r.npc(n + e.range(-0.8, 0.8), y * e.range(1, s), wt, e.range(-1, 1), y, 1.2);
    }
    const x = t.poly.at(n);
    a.landmarks.push({ x: x.x, z: x.z, name: "Footbridge", icon: "🚶" });
  }
}
function Bz(a, e, t, n, r, s, i) {
  kmCurbSegs.length = 0;
  const l = (c) => (c === Hs || c === vo || c === fr ? c : wr),
    u = (c) => (f) => (f === yo || f === fr ? fr : c);
  for (const c of a.edges) {
    const f = c.spec.half,
      d = f + c.spec.sidewalk,
      m = c.poly.length,
      g = c.trimA,
      x = m - c.trimB;
    if (x <= g) continue;
    const y = c.poly.samples(g, x, 2);
    for (const v of [-1, 1])
      for (let _ = 0; _ < y.length - 1; _++) {
        const S = y[_],
          R = y[_ + 1],
          T = c.poly.point(S, v * f),
          P = c.poly.point(R, v * f),
          L = c.poly.point(R, v * d),
          I = c.poly.point(S, v * d);
        ($l(n, T, P, L, I, Xl, 16777215, 1 / 3), e.fillPoly([T, P, L, I], l));
        const U = r.at(T.x, T.z).solid.reset(),
          E = c.type !== "rotonda" && (S - g < 9 || x - R < 9);
        (kmCurbSegs.push([T, P, c.poly.point((S + R) / 2)]),
          Ws(U, I, L, 0, Xl, c.poly.point((S + R) / 2, v * (d + 3)), 10328463));
      }
  }
  for (const c of a.nodes.values())
    for (const f of c.corners) {
      const d = r.at(c.x, c.z).solid.reset();
      for (let m = 0; m < f.inner.length - 1; m++) {
        const g = f.inner[m],
          x = f.inner[m + 1],
          y = f.outer[m + 1],
          v = f.outer[m];
        ($l(n, g, x, y, v, Xl, 16777215, 1 / 3),
          e.fillPoly([g, x, y, v], l),
          kmCurbSegs.push([g, x, c]),
          Ws(d, v, y, 0, Xl, { x: v.x * 2 - c.x, z: v.z * 2 - c.z }, 10328463));
      }
    }
  for (const c of a.edges) {
    const f = c.spec.half,
      d = c.trimA,
      m = c.poly.length - c.trimB;
    if (m <= d) continue;
    const g = c.poly.samples(d, m, 2);
    for (let x = 0; x < g.length - 1; x++) {
      const y = c.poly.point(g[x], -f),
        v = c.poly.point(g[x + 1], -f),
        _ = c.poly.point(g[x + 1], f),
        S = c.poly.point(g[x], f);
      ($l(
        t,
        y,
        v,
        _,
        S,
        Xy,
        c.type === "cobble" ? 16767408 : c.type === "parkway" ? 15659768 : 16777215,
        1 / (c.type === "cobble" ? 5 : 14),
      ),
        e.fillPoly([y, v, _, S], u(Hs)));
    }
  }
  for (const c of a.nodes.values()) {
    const f = c.polygon;
    for (let d = 0; d < f.length; d++) {
      const m = f[d],
        g = f[(d + 1) % f.length];
      Ct(m, g) < 0.01 || (t.flatTri(c.x, c.z, m.x, m.z, g.x, g.z, Xy + 0.001, 15921906, 1 / 14), e.fillPoly([c, m, g], u(vo)));
    }
  }
  (Fz(a, e, r, s), Gz(a, r, s, i));
}
function Gz(a, e, t, n) {
  for (const r of a.nodes.values()) {
    if (r.incident.length !== 1) continue;
    const s = r.incident[0],
      i = s.edge,
      l = s.atA ? 4 : i.poly.length - 4,
      u = i.poly.at(l),
      c = Wx({ x: u.tx, z: u.tz }),
      f = i.spec.half + i.spec.sidewalk,
      d = e.at(u.x, u.z).solid.frame(u.x, 0, u.z, c);
    for (let m = -f; m < f; m += 2)
      (d.box(m + 0.9, 0.55, 0, 1.7, 1.1, 0.6, Math.round((m + f) / 2) % 2 ? 15909402 : 2829099),
        d.box(m + 0.9, 1.25, 0, 0.12, 0.3, 0.12, 16738816));
    for (const m of [-3, 3]) d.box(m, 2, 0, 0.16, 2, 0.16, 4936280);
    for (const m of [0, Math.PI])
      e.at(u.x, u.z)
        .sign.frame(u.x, 0, u.z, c + m)
        .quad([-3.4, 2.3, 0.12], [3.4, 2.3, 0.12], [3.4, 3.32, 0.12], [-3.4, 3.32, 0.12], 16777215, n.uv("land19"));
    t.box(u.x, u.z, f, 0.4, c, 3);
  }
}
function Xz(a, e) {
  for (const t of e) {
    const n = t.edge,
      r = n.spec.half,
      s = n.poly.at(t.s),
      i = fa({ x: s.tx, z: s.tz }),
      l = Math.atan2(-i.x * t.side, -i.z * t.side),
      u = t.side * (r + Math.min(1.6, n.spec.sidewalk - 0.6)),
      c = (m) => a.walkables.some((g) => Math.min(g.y0, g.y1) < 2.6 && Math.hypot(g.x - m.x, g.z - m.z) < g.hl + 2.6),
      f = [0, 3, -3, 6, -6, 9, -9].find((m) => ![-2, 0, 2].some((g) => c(n.poly.point(t.s + m + g, u)))),
      d = n.poly.point(t.s + (f ?? 0), u);
    if (f !== void 0 && a.raster.get(d.x, d.z) !== fr) {
      Hk(a, d.x, d.z, l, "street" + n.nameId);
      for (let m = 0; m < 6; m++) {
        const g = n.poly.point(t.s + a.rng.range(-4, 4), t.side * (r + a.rng.range(0.7, Math.max(0.8, n.spec.sidewalk - 0.9))));
        a.npcs.push({ x: g.x, z: g.z, y: 0.17, yaw: l + a.rng.range(-0.6, 0.6) });
      }
    }
    for (const m of [-7.2, 7.2]) {
      const g = t.s + m,
        x = n.poly.point(g, t.side * (r + 0.5));
      if (c(x) || a.colliders.resolve(x.x, x.z, 0.25, 0.5, 3).hit) continue;
      const y = n.poly.at(g);
      Mo(a, x.x, x.z, Math.atan2(-y.tx * t.side, -y.tz * t.side), m * t.side < 0 ? "loading" : "busstop", 0.85, 2.4);
    }
  }
}
function $z(a, e) {
  const t = { ...a, chunks: new zy(), colliders: new jy(), mute: !0 };
  for (const n of a.graph.edges) {
    if (n.type !== "boulevard" && n.type !== "ring" && n.type !== "road" && n.type !== "highway") continue;
    const r = n.type === "road" ? 27 : n.type === "highway" ? 22 : 17;
    for (let s = n.trimA + 9; s < n.poly.length - n.trimB - 6; s += r)
      for (const i of [1, -1]) {
        if (n.type === "ring" && i < 0) continue;
        const l = n.poly.point(s + (i > 0 ? 0 : 5), i * (n.spec.half + 1.15));
        if (
          a.colliders.resolve(l.x, l.z, 1.3, 0.2, 3).hit ||
          a.walkables.some((c) => Math.hypot(c.x - l.x, c.z - l.z) < (c.y0 < 1.2 || c.y1 < 1.2 ? 6.5 : 3)) ||
          a.raster.get(l.x, l.z) === fr ||
          Yy(a, l)
        )
          continue;
        const u = e.project(l).d < Ia + 1.5 ? t : a;
        (n.type === "boulevard" && s % 34 < 17) || n.type === "ring" ? ja(u, l.x, l.z) : wn(u, l.x, l.z, 0.75);
      }
  }
}
function Kz(a, e) {
  const t = [
    [16726832, 16763904, 3458905, 31487, 16723349],
    [14504, 16777215, 13504806, 16568598],
  ];
  for (const n of a.graph.edges) {
    if (n.type !== "street") continue;
    const r = n.poly.at(n.poly.length / 2),
      s = wu(r.x, r.z, e);
    if (s === "cbd" || (s === "commercial" && a.rng.chance(0.6)) || a.rng.chance(0.45)) continue;
    const i = a.rng.pick(t),
      l = n.spec.half + n.spec.sidewalk + 0.15,
      u = n.trimA + 8;
    for (let c = u, f = 0; c < n.poly.length - n.trimB - 8 && f < 7; c += 5.5, f++) {
      const d = n.poly.point(c, -l),
        m = n.poly.point(c + (f % 2 ? 3 : -3), l);
      (a.banderitas ||= []).push({ a: [d.x, d.z], b: [m.x, m.z], y: 5.6, colors: i });
    }
    if (a.rng.chance(0.5)) {
      const c = n.poly.length * 0.5,
        f = n.poly.at(c),
        d = Math.atan2(f.tx, f.tz),
        m = n.poly.at(c),
        g = a.chunks.at(m.x, m.z).shop.frame(m.x, 0, m.z, d),
        x = n.spec.half - 0.6,
        y = a.shopAtlas.uv("tarp" + a.rng.pick([0, 2, 6]));
      (g.quad([-x, 5.3, 0.02], [x, 5.3, 0.02], [x, 6.6, 0.02], [-x, 6.6, 0.02], 16777215, y),
        g.quad([x, 5.3, -0.02], [-x, 5.3, -0.02], [-x, 6.6, -0.02], [x, 6.6, -0.02], 16777215, y),
        a.chunks.at(m.x, m.z).solid.frame(m.x, 0, m.z, d).beam([-l, 6.8, 0], [l, 6.8, 0], 0.02, 4473924));
      // the tarpaulin is tied to the rope and the rope to a post on each side
      const ties = a.chunks.at(m.x, m.z).solid.frame(m.x, 0, m.z, d);
      for (const k of [-x, -x / 3, x / 3, x]) ties.beam([k, 6.6, 0], [k, 6.8, 0], 0.015, 4473924);
      for (const k of [-l, l]) kmBanderitaPole(a, m.x + Math.cos(d) * k, m.z - Math.sin(d) * k, 6.86);
    }
  }
}
function aP(a, e) {
  const t = mR(),
    n = new Tm({ map: t, color: 11125428, specular: 8956586, shininess: 90 }),
    r = [],
    s = [],
    i = [],
    l = e.samples(0, e.length, 5);
  l.forEach((d, m) => {
    for (const g of [-1, 1]) {
      const x = e.point(d, g * (Ia + 0.3));
      (r.push(x.x, -1.9, x.z), s.push(d / 18, (g * Ia) / 18));
    }
    if (m < l.length - 1) {
      const g = m * 2;
      i.push(g, g + 1, g + 2, g + 1, g + 3, g + 2);
    }
  });
  const u = new jn();
  (u.setAttribute("position", new nn(r, 3)), u.setAttribute("uv", new nn(s, 2)), u.setIndex(i), u.computeVertexNormals());
  const c = new an(u, n),
    f = e.samples(0, e.length, 3);
  for (const d of [-1, 1])
    for (let m = 0; m < f.length - 1; m++) {
      const g = e.point(f[m], d * Ia),
        x = e.point(f[m + 1], d * Ia);
      if (g.x > He + 40 || g.x < Ut(g.z) + 1) continue;
      const y = a.chunks.at(g.x, g.z).solid.reset(),
        v = m % 2 ? 9275775 : 9867910;
      for (const [U, E, A] of [
        [-3, -1.5, 5204799],
        [-1.5, 0, v],
      ]) {
        const D = [
          [g.x, U, g.z],
          [x.x, U, x.z],
          [x.x, E, x.z],
          [g.x, E, g.z],
        ];
        d > 0 ? y.quad(D[1], D[0], D[3], D[2], A) : y.quad(D[0], D[1], D[2], D[3], A);
      }
      const _ = (g.x + x.x) / 2,
        S = (g.z + x.z) / 2,
        R = e.point((f[m] + f[m + 1]) / 2, d * (Ia + 0.5)),
        T = a.raster.get(R.x, R.z);
      if (T === Hs || T === wr || T === vo || T === fr) continue;
      const P = Math.atan2(x.x - g.x, x.z - g.z),
        L = Math.hypot(x.x - g.x, x.z - g.z),
        I = a.chunks.at(_, S).solid.frame(R.x, 0, R.z, P);
      (I.box(0, 0.45, 0, 0.35, 0.9, L + 0.05, 12104356),
        I.box(0, 0.95, 0, 0.45, 0.1, L + 0.05, 13946560, N),
        a.colliders.box(R.x, R.z, 0.25, L / 2 + 0.2, P, 1));
    }
  for (const d of a.graph.edges) {
    const m = d.spec.half + d.spec.sidewalk,
      g = d.poly.samples(d.trimA, d.poly.length - d.trimB, 2);
    let x = 0;
    for (let y = 0; y < g.length - 1; y++) {
      const v = g[y],
        _ = g[y + 1],
        S = d.poly.at((v + _) / 2);
      if (e.project(S).d > Ia + 1.5) continue;
      const R = a.chunks.at(S.x, S.z).solid.reset(),
        T = (P, L, I) => {
          const U = d.poly.point(P, L);
          return [U.x, I, U.z];
        };
      for (const P of [-1, 1]) {
        const L = P * m,
          I = [T(v, L, -0.9), T(_, L, -0.9), T(_, L, 0.17), T(v, L, 0.17)];
        P > 0 ? R.quad(I[0], I[1], I[2], I[3], 10196619) : R.quad(I[1], I[0], I[3], I[2], 10196619);
        const U = T(v, P * (m - 0.15), 0.17),
          E = T(_, P * (m - 0.15), 0.17);
        (R.beam(U, [U[0], 1.3, U[2]], 0.12, 14275781),
          R.beam([U[0], 1.3, U[2]], [E[0], 1.3, E[2]], 0.14, 15907084),
          R.beam([U[0], 0.75, U[2]], [E[0], 0.75, E[2]], 0.07, 14275781));
        const A = d.poly.at((v + _) / 2),
          D = d.poly.point((v + _) / 2, P * (m - 0.15));
        a.colliders.box(D.x, D.z, 0.12, (_ - v) / 2 + 0.1, Math.atan2(A.tx, A.tz), 1.4);
      }
      if ((R.quad(T(v, -m, -0.9), T(_, -m, -0.9), T(_, m, -0.9), T(v, m, -0.9), 7301986), x++ % 5 === 2)) {
        const P = Math.atan2(S.tx, S.tz);
        a.chunks
          .at(S.x, S.z)
          .solid.frame(S.x, 0, S.z, P)
          .box(0, -2.1, 0, m * 1.6, 2.4, 1.1, 9078139, ke);
      }
    }
  }
  for (let d = 0; d < 28; d++) {
    const m = a.rng.range(40, e.length - 660),
      g = a.rng.chance(0.5) ? 1 : -1,
      x = e.point(m, g * (Ia - 2)),
      y = e.at(m);
    if (a.raster.get(x.x, x.z) !== yo) continue;
    const v = a.chunks.at(x.x, x.z).solid.frame(x.x, -1.9, x.z, Math.atan2(y.tx, y.tz)),
      _ = a.rng.pick([1920728, 12653087, 15907084, 752187]);
    if (
      (v.box(0, 0.25, 0, 1.2, 0.45, 4.2, 15856106, N),
      v.box(0, 0.45, 0, 1.24, 0.14, 4.24, _, ke),
      v.tri([-0.6, 0.45, 2.1], [0.6, 0.45, 2.1], [0, 0.75, 3], _),
      d % 3 === 0)
    ) {
      for (const S of [-1, 1]) v.box(0, 1.1, S, 0.08, 1.3, 0.08, 3355443);
      v.box(0, 1.8, 0, 1.3, 0.08, 2.6, _, N);
    }
  }
  return { water: c, update: (d) => ((t.offset.x = (t.offset.x + d * 0.025) % 1), (t.offset.y = Math.sin(t.offset.x * 6.28) * 0.01)) };
}
function kmFlyPath(a) {
  if (a.kmFly) return a.kmFly;
  const es = a.graph.edges.filter((e) => e.name === "Timog - Vito Cruz Blvd"),
    pick = (x) => es.find((e) => Math.abs(e.a.x - x) < 2), P = [];
  // follow the real road centreline (the deck markings must meet the street markings)
  for (const x of [262, 345, 416]) {
    const e = pick(x), n = Math.ceil(e.poly.length / 2);
    for (let i = P.length ? 1 : 0; i <= n; i++) { const p = e.poly.at((e.poly.length * i) / n); P.push([p.x, p.z]); }
  }
  for (let k = 0; k < 2; k++) for (let i = 1; i < P.length - 1; i++) P[i] = [(P[i-1][0] + 2*P[i][0] + P[i+1][0]) / 4, (P[i-1][1] + 2*P[i][1] + P[i+1][1]) / 4];
  return (a.kmFly = P);
}
function kmFlyover(a, road, paint) {
  const P = kmFlyPath(a), S = [0];
  for (let i = 1; i < P.length; i++) S.push(S[i-1] + Math.hypot(P[i][0]-P[i-1][0], P[i][1]-P[i-1][1]));
  const T = S[S.length-1], s0 = 14, s1 = T - 12, H = 5.4,
    clamp = (k) => Math.max(0, Math.min(1, k)),
    // boulevard lane line is 3.7 m from centre, the narrower east road's is 3.2 m: the deck edge line lands on both
    half = (s) => 4.15 - 0.5 * clamp((s - 146) / 28),
    at = (s) => { let i = 1; while (i < P.length-1 && S[i] < s) i++; const k = (s-S[i-1])/(S[i]-S[i-1]),
      A = P[i-1], B = P[i], N = (j) => { const u = P[Math.max(0,j-1)], v = P[Math.min(P.length-1,j+1)], d = Math.hypot(v[0]-u[0], v[1]-u[1]); return [(v[0]-u[0])/d, (v[1]-u[1])/d]; },
      t0 = N(i-1), t1 = N(i);
      return { x: A[0]+(B[0]-A[0])*k, z: A[1]+(B[1]-A[1])*k, tx: t0[0]+(t1[0]-t0[0])*k, tz: t0[1]+(t1[1]-t0[1])*k }; },
    ease = (k) => { k = clamp(k); const r = 0.15; return k < r ? k*k/(2*r*(1-r)) : k > 1-r ? 1-(1-k)*(1-k)/(2*r*(1-r)) : (k-r/2)/(1-r); },
    hy = (s) => 0.052 + H * Math.min(ease((s-s0)/60), ease((s1-s)/54)),
    wall = (s) => 0.9 * (0.12 + 0.88 * clamp(Math.min(s - s0, s1 - s) / 7)),
    V = (s, o, y) => { const p = at(s); return [p.x - p.tz*o, y, p.z + p.tx*o]; },
    solid = (x, z) => { const g = a.chunks.at(x, z).solid.reset(); g.m = mt.CONCRETE; return g; },
    // one face only, wound so its normal points along `out` (doubled faces rendered black under the deck)
    q = (g, A, B, C, D, c, out) => {
      const n = g.normal(A, B, D);
      n[0]*out[0] + n[1]*out[1] + n[2]*out[2] < 0 ? g.quad(A, D, C, B, c) : g.quad(A, B, C, D, c);
    },
    side = (s, d) => { const p = at(s); return [-p.tz*d, 0, p.tx*d]; },
    fwd = (s, d) => { const p = at(s); return [p.tx*d, 0, p.tz*d]; },
    UP = [0, 1, 0], DOWN = [0, -1, 0],
    // deck surface goes into the city's asphalt mesh with the same world UVs as the street
    tarmac = (A, B, C, D) => {
      const uv = (v) => [v[0] / 14, -v[2] / 14];
      road.frame(0, 0, 0, 0);
      road.tri(A, B, C, 16777215, uv(A), uv(B), uv(C));
      road.tri(A, C, D, 16777215, uv(A), uv(C), uv(D));
    },
    stripe = (s, e, o0, o1, col, w0 = 0, w1 = 0) => {
      paint.frame(0, 0, 0, 0);
      paint.tri(V(s,o0,hy(s)+0.014), V(e,o0+w0,hy(e)+0.014), V(e,o1+w0,hy(e)+0.014), col);
      paint.tri(V(s,o0,hy(s)+0.014), V(e,o1+w0,hy(e)+0.014), V(s,o1,hy(s)+0.014), col);
    };
  const STEP = 2, segs = [];
  for (let s = s0; s < s1 - 0.01; s += STEP) segs.push([s, Math.min(s1, s + STEP)]);
  const low = segs.map(([s, e]) => hy(s) < 3 || hy(e) < 3);
  segs.forEach(([s, e], n) => {
    const m = at((s+e)/2), g = solid(m.x, m.z), y0 = hy(s), y1 = hy(e), W = half(s), X = half(e), isLow = low[n],
      b0 = isLow ? 0 : y0 - 0.75, b1 = isLow ? 0 : y1 - 0.75;
    // flip the winding so the asphalt faces the sky
    tarmac(V(s,-(W-0.3),y0), V(s,W-0.3,y0), V(e,X-0.3,y1), V(e,-(X-0.3),y1));
    for (const d of [-1, 1]) {
      // yellow centre pair continues the street's pair; white edge line continues the street's lane line
      stripe(s, e, d*0.17 - 0.06, d*0.17 + 0.06, 15907084);
      stripe(s, e, d*(W-0.45) - 0.065, d*(W-0.45) + 0.065, 15329764, d*(X-W));
      const h0 = wall(s), h1 = wall(e), o = d*W, p = d*X, i = d*(W-0.3), j = d*(X-0.3);
      q(g, V(s,o,b0), V(e,p,b1), V(e,p,y1+h1), V(s,o,y0+h0), 12236202, side(s, d));
      q(g, V(s,i,y0), V(e,j,y1), V(e,j,y1+h1), V(s,i,y0+h0), 13223096, side(s, -d));
      q(g, V(s,o,y0+h0), V(e,p,y1+h1), V(e,j,y1+h1), V(s,i,y0+h0), 13223096, UP);
      if (!isLow) q(g, V(s,d*(W+0.03),y0-0.12), V(e,d*(X+0.03),y1-0.12), V(e,d*(X+0.03),y1+0.12), V(s,d*(W+0.03),y0+0.12), n&1 ? 10397618 : 9342606, side(s, d));
      if (n % 4 === 0 && h0 > 0.6) q(g, V(s,d*(W+0.04),y0+0.5), V(s+0.3,d*(W+0.04),y0+0.5), V(s+0.3,d*(W+0.04),y0+0.68), V(s,d*(W+0.04),y0+0.68), 16499724, side(s, d));
    }
    if (!isLow) {
      // closed soffit plus two edge girders and a centre girder
      q(g, V(s,-W,b0), V(e,-X,b1), V(e,X,b1), V(s,W,b0), 12500405, DOWN);
      for (const k of [-0.82, 0, 0.82]) {
        const o = k*W, p = k*X, t = 0.22, z0 = b0 - 0.24, z1 = b1 - 0.24;
        q(g, V(s,o-t,z0), V(e,p-t,z1), V(e,p+t,z1), V(s,o+t,z0), 11051928, DOWN);
        for (const d of [-1, 1]) q(g, V(s,o+d*t,z0), V(e,p+d*t,z1), V(e,p+d*t,b1), V(s,o+d*t,b0), 10397618, side(s, d));
        if (low[n-1]) q(g, V(s,o-t,z0), V(s,o+t,z0), V(s,o+t,b0), V(s,o-t,b0), 10397618, fwd(s, -1));
        if (low[n+1]) q(g, V(e,p-t,z1), V(e,p+t,z1), V(e,p+t,b1), V(e,p-t,b1), 10397618, fwd(e, 1));
      }
    }
    // abutment walls where the filled ramp hands over to the open span
    const cap = (c, y, dir) => q(g, V(c,-half(c),0), V(c,half(c),0), V(c,half(c),y), V(c,-half(c),y), 11051928, fwd(c, dir));
    if (isLow && low[n+1] === false) cap(e, y1, 1);
    if (isLow && low[n-1] === false) cap(s, y0, -1);
    // parapet end faces at the two noses
    for (const [c, y, on, dir] of [[s, y0, n === 0, -1], [e, y1, n === segs.length-1, 1]]) if (on) for (const d of [-1, 1]) {
      const Wc = half(c);
      q(g, V(c,d*Wc,0), V(c,d*(Wc-0.3),0), V(c,d*(Wc-0.3),y+wall(c)), V(c,d*Wc,y+wall(c)), 16499724, fwd(c, dir));
    }
    g.m = -1;
    
    {
      const yaw = Math.atan2(m.tx,m.tz);

      const deck = {
        x:m.x,
        z:m.z,
        hw:Math.max(W,X)-0.20,
        hl:(e-s)/2+0.10,
        yaw:yaw,
        y0:y0,
        y1:y1,
        bkDeck:true
      };

      a.walkables.push(deck);

      for(const side of [-1,1]){
        const d = side*(W-0.12);

        a.colliders.box(
          m.x-m.tz*d,
          m.z+m.tx*d,
          0.15,
          (e-s)/2+0.12,
          yaw,
          Math.max(y0,y1)+0.9,
          isLow ? -1 : Math.min(y0,y1)-0.3
        );
      }
    }
    
  });
  const junction = [S[0] + 84, S[0] + 161],
    frame = (s, y) => { const p = at(s), yaw = Math.atan2(p.tx, p.tz); return { p, yaw, h: a.chunks.at(p.x, p.z).solid.frame(p.x, y, p.z, yaw) }; };
  for (let s = 52; s < s1 - 34; s += 15) {
    const u = hy(s) - 0.75, W = half(s);
    if (u < 2.2 || junction.some((j) => Math.abs(s - j) < 14)) continue;
    const { p, yaw, h } = frame(s, 0);
    h.box(0, u/2, 0, 1.2, u, 1.0, 11841444, ke);
    for (let k = 0; k < 4; k++) h.box(0, 0.18 + k*0.34, 0, 1.28, 0.34, 1.08, k&1 ? 1973791 : 16499724, ke);
    h.box(0, u - 0.3 - 0.2, 0, 2*W - 0.2, 0.6, 1.3, 11446686, ke);
    h.box(0.66, u/2, 0, 0.1, u - 0.4, 0.14, 5592405, ke);
    a.colliders.box(p.x, p.z, 0.65, 0.55, yaw, u);
  }
  for (let s = 34; s < s1 - 20; s += 30) {
    const { h } = frame(s, hy(s)), d = (s / 30) & 1 ? -1 : 1, W = half(s);
    h.box(d*(W-0.15), 3, 0, 0.14, 4.4, 0.14, 3816770, ke);
    h.box(d*(W-0.7), 5.2, 0, 1.2, 0.12, 0.2, 3816770, ke);
    h.box(d*(W-1.2), 5.1, 0, 0.45, 0.14, 0.3, 16773312, ke);
  }
  const panel = (s, y, x, w, ht, key, face) => {
    const { p, yaw } = frame(s, 0), b = a.chunks.at(p.x, p.z).sign.frame(p.x, y, p.z, yaw + face);
    b.quad([x-w/2, 0, 0.14], [x+w/2, 0, 0.14], [x+w/2, ht, 0.14], [x-w/2, ht, 0.14], 16777215, a.roadAtlas.uv("n2_" + key));
  };
  // entry gantries at both ramps, clearance boards over each junction
  for (const [s, face] of [[s0 + 5, Math.PI], [s1 - 5, 0]]) {
    const { h } = frame(s, 0), W = half(s);
    for (const d of [-1, 1]) h.box(d*(W+0.15), 2.9, 0, 0.22, 5.8, 0.22, 3816770, ke);
    h.box(0, 5.75, 0, 2*W + 0.5, 0.2, 0.2, 3816770, ke);
    panel(s, 4.4, 0, 6.2, 1.25, "fly1", face);
  }
  for (const j of junction) for (const d of [-1, 1]) {
    const p = at(j), W = half(j), yaw = Math.atan2(p.tx, p.tz), b = a.chunks.at(p.x, p.z).sign.frame(p.x, hy(j) - 0.7, p.z, yaw + d*Math.PI/2);
    b.quad([-1.7, 0, W+0.08], [1.7, 0, W+0.08], [1.7, 0.75, W+0.08], [-1.7, 0.75, W+0.08], 16777215, a.roadAtlas.uv("n2_fly2"));
  }
  // through traffic keeps to the outer lanes beside the flyover instead of driving through the ramps
  for (const e of a.graph.edges)
    if (e.name === "Timog - Vito Cruz Blvd" && [262, 345, 416].some((x) => Math.abs(e.a.x - x) < 2))
      e.spec = { ...e.spec, lanes: [e.spec.half > 7 ? 5.8 : 4.9] };
  window.kmFlyInfo = [Math.round(T), P[0], P[P.length-1]];
}
function kmConcreteBarrier(b, plain) {
  const Y = plain ? 10397618 : 16499724, K = plain ? 10397618 : 1973791, CHIP = plain ? 8095121 : 8420212, DARK = 3815994, L = KM_BAR.L.concrete, e = L / 2;
  b.m = mt.CONCRETE;
  // cross-section: [y, half width]  (wide foot, step, tapered stem)
  const prof = [[0.09, 0.3], [0.2, 0.29], [0.36, 0.17], [0.83, 0.115]],
    TOP = 0.9, topW = 0.11,
    xAt = (y) => {
      const all = [...prof, [TOP, topW]];
      for (let i = 0; i < all.length - 1; i++)
        if (y <= all[i + 1][0]) return all[i][1] + ((all[i + 1][1] - all[i][1]) * (y - all[i][0])) / (all[i + 1][0] - all[i][0]);
      return topW;
    };
  // painted long faces: diagonal stripes clipped into each profile band
  const face = (cell, y0, y1, side) => {
    if (plain) return kmBarFace(b, cell.map(([z, y]) => [side * xAt(y), y, z]), Y, [side, 0.2, 0]);
    const s = (p) => p[0] * -side + p[1] * 0.55, W = 0.3;
    for (let k = -6; k <= 6; k++) {
      let p = kmBarClip(cell, (q) => s(q) - k * W);
      p = kmBarClip(p, (q) => (k + 1) * W - s(q));
      if (p.length < 3) continue;
      kmBarFace(b, p.map(([z, y]) => [side * xAt(y), y, z]), k & 1 ? K : Y, [side, 0.2, 0]);
    }
  };
  for (const side of [-1, 1]) {
    for (let i = 0; i < prof.length - 1; i++)
      face([[-e, prof[i][0]], [e, prof[i][0]], [e, prof[i + 1][0]], [-e, prof[i + 1][0]]], prof[i][0], prof[i + 1][0], side);
    // top band with the shallow V notch in the middle
    for (const [z0, z1, t0, t1] of plain ? [[-e, e, TOP, TOP]] : [[-e, -0.11, TOP, TOP], [-0.11, 0, TOP, 0.845], [0, 0.11, 0.845, TOP], [0.11, e, TOP, TOP]])
      face([[z0, 0.83], [z1, 0.83], [z1, t1], [z0, t0]], 0.83, TOP, side);
    // chipped, unpainted feet with two drain / forklift notches
    for (const [z0, z1] of [[-e, -0.5], [-0.24, 0.24], [0.5, e]]) {
      kmBarFace(b, [[side * 0.3, 0, z0], [side * 0.3, 0, z1], [side * 0.3, 0.09, z1], [side * 0.3, 0.09, z0]], CHIP, [side, 0, 0]);
    }
  }
  for (const [z0, z1] of [[-e, -0.5], [-0.24, 0.24], [0.5, e]])
    for (const [z, d] of [[z0, -1], [z1, 1]])
      kmBarFace(b, [[-0.3, 0, z], [0.3, 0, z], [0.3, 0.09, z], [-0.3, 0.09, z]], DARK, [0, 0, d]);
  // undersides of the notches
  for (const [z0, z1] of [[-0.5, -0.24], [0.24, 0.5]])
    kmBarFace(b, [[-0.3, 0.09, z0], [0.3, 0.09, z0], [0.3, 0.09, z1], [-0.3, 0.09, z1]], DARK, [0, -1, 0]);
  // top
  for (const [z0, z1, t0, t1] of plain ? [[-e, e, TOP, TOP]] : [[-e, -0.11, TOP, TOP], [-0.11, 0, TOP, 0.845], [0, 0.11, 0.845, TOP], [0.11, e, TOP, TOP]])
    kmBarFace(b, [[-topW, t0, z0], [topW, t0, z0], [topW, t1, z1], [-topW, t1, z1]], Y, [0, 1, 0]);
  // end caps, band by band
  const all = [...prof, [TOP, topW]];
  for (const d of [-1, 1])
    for (let i = 0; i < all.length - 1; i++) {
      const [ya, xa] = all[i], [yb, xb] = all[i + 1];
      kmBarFace(b, [[-xa, ya, d * e], [xa, ya, d * e], [xb, yb, d * e], [-xb, yb, d * e]], i & 1 ? K : Y, [0, 0, d]);
    }
}
function kmPlasticBarrier(b) {
  const O = 16747551, O2 = 15630356, O3 = 13129743, L = KM_BAR.L.plastic, e = L / 2;
  b.m = mt.PLASTIC;
  const HZ = 0.34, HY = 0.67, HA = 0.16, HB = 0.082, H0 = 0.53, H1 = 0.81;
  const prof = [[0.08, 0.24], [0.38, 0.235], [0.51, 0.135], [H0, 0.134], [H1, 0.122], [0.96, 0.115]],
    xAt = (y) => {
      for (let i = 0; i < prof.length - 1; i++)
        if (y <= prof[i + 1][0]) return prof[i][1] + ((prof[i + 1][1] - prof[i][1]) * (y - prof[i][0])) / (prof[i + 1][0] - prof[i][0]);
      return prof[prof.length - 1][1];
    };
  const band = (z0, z1, y0, y1, col, side, t0 = y1, t1 = y1) =>
    kmBarFace(b, [[side * xAt(y0), y0, z0], [side * xAt(y0), y0, z1], [side * xAt(t1), t1, z1], [side * xAt(t0), t0, z0]], col, [side, 0.3, 0]);
  // z samples across the two hand holes
  const zs = [-e];
  for (const c of [-HZ, HZ]) for (let i = 0; i <= 6; i++) zs.push(c - HA * Math.cos((i / 6) * Math.PI));
  zs.push(e);
  const holeH = (z) => {
    for (const c of [-HZ, HZ]) {
      const u = (z - c) / HA;
      if (Math.abs(u) < 0.9999) return HB * Math.sqrt(1 - u * u);
    }
    return 0;
  };
  // top edge with two small notches
  const top = [[-e, -0.4, 0.96, 0.96], [-0.4, -0.35, 0.96, 0.92], [-0.35, -0.3, 0.92, 0.96], [-0.3, 0.3, 0.96, 0.96],
    [0.3, 0.35, 0.96, 0.92], [0.35, 0.4, 0.92, 0.96], [0.4, e, 0.96, 0.96]];
  for (const side of [-1, 1]) {
    for (let i = 0; i < 3; i++) band(-e, e, prof[i][0], prof[i + 1][0], O, side);
    for (let i = 0; i < zs.length - 1; i++) {
      const z0 = zs[i], z1 = zs[i + 1], a = holeH(z0), c = holeH(z1);
      if (z1 - z0 < 1e-4) continue;
      band(z0, z1, H0, HY - a, O, side, HY - a, HY - c);
      const x0 = side * xAt(HY + a), x1 = side * xAt(HY + c), xt = side * xAt(H1);
      kmBarFace(b, [[x0, HY + a, z0], [x1, HY + c, z1], [xt, H1, z1], [xt, H1, z0]], O, [side, 0.1, 0]);
    }
    for (const [z0, z1, t0, t1] of top) band(z0, z1, H1, t0, O, side, t0, t1);
    // four embossed ">" chevrons on the lower flare
    const x = side * 0.246, tip = -side * 0.075, th = 0.03;
    for (const c of [-0.49, -0.165, 0.165, 0.49])
      for (const [ya, ym] of [[0.34, 0.235], [0.13, 0.235]]) {
        const za = c - tip, zb = c + tip;
        kmBarFace(b, [[x, ya, za - th], [x, ya, za + th], [x, ym, zb + th], [x, ym, zb - th]], O3, [side, 0, 0]);
      }
    // moulded ribs
    kmBarFace(b, [[side * 0.142, 0.862, -e], [side * 0.142, 0.862, e], [side * 0.14, 0.885, e], [side * 0.14, 0.885, -e]], O2, [side, 0, 0]);
    for (const [z0, z1] of [[-e, -0.52], [-0.3, -0.1], [0.1, 0.3], [0.52, e]])
      kmBarFace(b, [[side * 0.24, 0, z0], [side * 0.24, 0, z1], [side * 0.24, 0.08, z1], [side * 0.24, 0.08, z0]], O2, [side, 0, 0]);
  }
  // inside walls of the see-through holes
  for (const c of [-HZ, HZ])
    for (let i = 0; i < 12; i++) {
      const t0 = (i / 12) * Math.PI * 2, t1 = ((i + 1) / 12) * Math.PI * 2,
        a = [c + HA * Math.cos(t0), HY + HB * Math.sin(t0)], d = [c + HA * Math.cos(t1), HY + HB * Math.sin(t1)];
      kmBarFace(b, [[-xAt(a[1]), a[1], a[0]], [xAt(a[1]), a[1], a[0]], [xAt(d[1]), d[1], d[0]], [-xAt(d[1]), d[1], d[0]]],
        O3, [0, -Math.sin((t0 + t1) / 2), -Math.cos((t0 + t1) / 2)]);
    }
  for (const [z0, z1, t0, t1] of top) kmBarFace(b, [[-0.115, t0, z0], [0.115, t0, z0], [0.115, t1, z1], [-0.115, t1, z1]], O, [0, 1, 0]);
  for (const d of [-1, 1])
    for (let i = 0; i < prof.length - 1; i++) {
      const [ya, xa] = prof[i], [yb, xb] = prof[i + 1];
      kmBarFace(b, [[-xa, ya, d * e], [xa, ya, d * e], [xb, yb, d * e], [-xb, yb, d * e]], O2, [0, 0, d]);
    }
  for (const [z0, z1] of [[-e, -0.52], [-0.3, -0.1], [0.1, 0.3], [0.52, e]])
    for (const [z, d] of [[z0, -1], [z1, 1]])
      kmBarFace(b, [[-0.24, 0, z], [0.24, 0, z], [0.24, 0.08, z], [-0.24, 0.08, z]], O2, [0, 0, d]);
  kmBarFace(b, [[-0.24, 0.08, -e], [0.24, 0.08, -e], [0.24, 0.08, e], [-0.24, 0.08, e]], O3, [0, -1, 0]);
  // interlock tab on one end (stays inside the gap to the next unit)
  b.box(0, 0.19, e + 0.045, 0.16, 0.2, 0.09, O2);
}
function kmBarriers(a, zones, river, lrt) {
  const PLAN = {
    // off = metres from the road centre line, chosen to sit between traffic lanes and kerbs
    road: [{ kind: "plain", off: 0 }],
    parkway: [{ kind: "plain", off: 0 }],
    boulevard: [{ kind: "concrete", off: 0 }],
    avenue: [-8.55, 8.55].map((off) => ({ kind: "plastic", off })),
    highway: [-8.55, 8.55].map((off) => ({ kind: "concrete", off })).concat([-18.9, 18.9].map((off) => ({ kind: "plastic", off }))),
  };
  const roads = a.graph.edges.map((e) => {
    const pts = e.poly.samples(0, e.poly.length, 3).map((s) => e.poly.point(s, 0)), m = e.spec.half + 2;
    return { e, pts, x0: Math.min(...pts.map((p) => p.x)) - m, x1: Math.max(...pts.map((p) => p.x)) + m,
      z0: Math.min(...pts.map((p) => p.z)) - m, z1: Math.max(...pts.map((p) => p.z)) + m };
  });
  // footbridge / station crossings painted across the highway
  const stations = lrt?.lines?.[2]?.stations ?? [];
  const placed = [], cells = new Map(), blocks = [];
  const stats = { concrete: 0, plain: 0, plastic: 0, verts: 0, list: placed, blocks, why: {} };
  const no = (w) => ((stats.why[w] = (stats.why[w] || 0) + 1), false);
  // true when the two footprints (with 2 cm of air) would touch: separating-axis test
  const touches = (p, q) => {
    const box = (o) => {
      const K = o.kind === "plastic" ? "plastic" : "concrete", w = KM_BAR.hw[K] + 0.01,
        h = KM_BAR.L[K] / 2 + 0.01 + (K === "plastic" ? 0.045 : 0), c = Math.cos(o.yaw), n = Math.sin(o.yaw),
        shift = K === "plastic" ? 0.045 : 0;
      return [[-w, -h], [w, -h], [w, h], [-w, h]].map(([u, v]) => [o.x + u * c + (v + shift) * n, o.z - u * n + (v + shift) * c]);
    };
    const A = box(p), B = box(q);
    for (const P of [A, B])
      for (let i = 0; i < 4; i++) {
        const nx = P[(i + 1) % 4][1] - P[i][1], nz = P[i][0] - P[(i + 1) % 4][0];
        const u = A.map((v) => v[0] * nx + v[1] * nz), v = B.map((t) => t[0] * nx + t[1] * nz);
        if (Math.max(...u) < Math.min(...v) || Math.max(...v) < Math.min(...u)) return false;
      }
    return true;
  };
  const near = (o) => {
    for (let i = -1; i <= 1; i++)
      for (let j = -1; j <= 1; j++)
        for (const q of cells.get(Math.floor(o.x / 4) + i + "," + (Math.floor(o.z / 4) + j)) ?? [])
          if (Math.hypot(q.x - o.x, q.z - o.z) < 2.2 && touches(o, q)) return true;
    return false;
  };
  const clear = (edge, x, z, yaw, plan) => {
    const K = plan.kind === "plastic" ? "plastic" : "concrete",
      L = KM_BAR.L[K], w = KM_BAR.hw[K], sn = Math.sin(yaw), cs = Math.cos(yaw);
    // the joint between two pieces of the same road (no side street there)
    const joint = [edge.a, edge.b].filter((n) => n.incident.length === 2);
    const atJoint = joint.some((n) => Math.hypot(n.x - x, n.z - z) < 8);
    for (const dz of [-L / 2, -L / 4, 0, L / 4, L / 2])
      for (const dx of plan.off ? [0] : [-w, 0, w]) {
        // kerb-side lines sample 0.8 m towards the road centre: the 1 m surface grid reads pavement at the very edge
        const u = dx + (plan.off ? Math.sign(plan.off) * 0.8 : 0),
          c = a.raster.get(x + u * cs + dz * sn, z - u * sn + dz * cs);
        if (!(c === Hs || c === fr || (atJoint && c === vo))) return no("notRoad");
      }
    for (const dz of [-0.7, -0.35, 0, 0.35, 0.7])
      if (a.colliders.resolve(x + dz * sn, z + dz * cs, w + 0.08, 0.05, 1.4).hit) return no("object");
    for (const r of roads) {
      if (r.e === edge || x < r.x0 || x > r.x1 || z < r.z0 || z > r.z1) continue;
      if (joint.some((n) => (r.e.a === n || r.e.b === n) && Math.hypot(n.x - x, n.z - z) < 24)) continue;
      const lim = r.e.spec.half + 1.2;
      for (const p of r.pts) if (Math.hypot(p.x - x, p.z - z) < lim) return no("otherRoad");
    }
    if (plan.off && zones.some((q) => Math.hypot(q.x - x, q.z - z) < 12)) return no("loading");
    // the station zebra only spans the outer lanes, 23 to 27 m either side of a station
    if (edge.type === "highway" && Math.abs(plan.off) > 12 &&
      stations.some((q) => {
        const along = Math.abs((x - q.x) * sn + (z - q.z) * cs), side = Math.abs((x - q.x) * cs - (z - q.z) * sn);
        return along > 21.5 && along < 28.5 && side < 26;
      })) return no("crossing");
    if (a.parked.some((q) => Math.hypot(q.x - x, q.z - z) < (na[q.type]?.length ?? 5) / 2 + 1)) return no("parked");
    if (a.walkables.some((q) => q.x !== void 0 && (q.y0 < 1.2 || q.y1 < 1.2) && Math.hypot(q.x - x, q.z - z) < 3.5)) return no("stairs");
    return !kmFlyPath(a).some((p) => Math.hypot(p[0]-x, p[1]-z) < 4.8) && !near({ x, z, yaw, kind: plan.kind }) || no("barrier");
  };
  for (const edge of a.graph.edges) {
    const plans = PLAN[edge.type];
    if (!plans) continue;
    const mid = edge.poly.at(edge.poly.length / 2),
      district = wu(mid.x, mid.z, river),
      // the bayfront boulevard gets a complete line even though the bay is not residential
      homes = KM_HOMES.has(district) || edge.name === "Baywalk Boulevard" || edge.name === "Bagumbayan Boulevard",
      // stop behind the zebra crossing and stop line at intersections; run straight through plain joints
      startAt = (node, trim) => (node.incident.length === 2 ? 0 : trim + 6),
      s0 = startAt(edge.a, edge.trimA),
      end = edge.poly.length - startAt(edge.b, edge.trimB);
    for (const plan of plans) {
      const K = plan.kind === "plastic" ? "plastic" : "concrete",
        L = KM_BAR.L[K], pitch = L + (K === "plastic" ? 0.12 : 0.08), few = pitch * 4;
      let group = [], count = 0;
      const flush = () => {
        if (group.length >= 2)
          for (const q of group) {
            const h = a.chunks.at(q.x, q.z).solid.frame(q.x, d0 - 0.012, q.z, q.yaw), n0 = h.count;
            K === "plastic" ? kmPlasticBarrier(h) : kmConcreteBarrier(h, q.kind === "plain");
            h.m = -1;
            stats.verts += h.count - n0;
            a.colliders.box(q.x, q.z, KM_BAR.hw[K], L / 2, q.yaw, KM_BAR.h[K]);
            placed.push(q);
            stats[q.kind]++;
            count++;
          }
        group = [];
      };
      for (let s = s0 + L / 2; s + L / 2 <= end;) {
        if (!homes && s - s0 > few && end - s > few) {
          flush();
          s += 0.5;
          continue;
        }
        const A = edge.poly.point(s - L / 2, plan.off), B = edge.poly.point(s + L / 2, plan.off),
          x = (A.x + B.x) / 2, z = (A.z + B.z) / 2, yaw = Math.atan2(B.x - A.x, B.z - A.z);
        if (clear(edge, x, z, yaw, plan)) {
          const q = { x, z, yaw, kind: plan.kind };
          group.push(q);
          const k = Math.floor(x / 4) + "," + Math.floor(z / 4);
          (cells.get(k) ?? cells.set(k, []).get(k)).push(q);
          s += pitch;
        } else {
          flush();
          s += 0.4;
        }
      }
      flush();
      blocks.push({ name: edge.name, type: edge.type, district, homes, off: plan.off, len: Math.max(0, end - s0), covered: count * pitch, x: mid.x, z: mid.z });
    }
  }
  window.kmBarrierStats = stats;
  console.info("km barriers", stats.concrete, "striped,", stats.plain, "plain,", stats.plastic, "plastic");
}


// Small, deterministic batches of Philippine street furniture. Geometry is
// grouped spatially so the renderer can cull whole blocks outside the view.
function kmStreetLife(game) {
  const data = game.world.build_;
  if (!data?.graph?.edges || !data.raster) return;
  const batches = new Map();
  const hash = (n) => {
    const v = Math.sin(n * 127.1 + 311.7) * 43758.5453;
    return v - Math.floor(v);
  };
  const batch = (x, z) => {
    const key = Math.floor(x / 160) + ":" + Math.floor(z / 160);
    if (!batches.has(key)) batches.set(key, new Ht());
    return batches.get(key);
  };
  const iron = 0x344b4b, brass = 0xb59652, stone = 0xb6aa90;
  // Bevelled, eight-sided rings give nearby furniture real edge silhouettes.
  function bevel(b,x,y,z,w,h,d,r,col) {
    const a=w/2, c=d/2, v=h/2, e=Math.min(r,a*0.45,c*0.45,v*0.8);
    function ring(yy, inset) {
      const X=a-inset,Z=c-inset,R=Math.max(e*0.5,e-inset*0.5);
      return [[-X+R,-Z],[X-R,-Z],[X,-Z+R],[X,Z-R],
        [X-R,Z],[-X+R,Z],[-X,Z-R],[-X,-Z+R]].map(([u,t])=>[x+u,y+yy,z+t]);
    }
    const rings=[ring(-v,e),ring(-v+e,0),ring(v-e,0),ring(v,e)];
    for(let j=0;j<3;j++) for(let i=0;i<8;i++) {
      const k=(i+1)%8;
      b.quad(rings[j][i],rings[j+1][i],rings[j+1][k],rings[j][k],col);
    }
    for(let i=0;i<8;i++) {
      const k=(i+1)%8;
      b.tri([x,y+v,z],rings[3][k],rings[3][i],col);
      b.tri([x,y-v,z],rings[0][i],rings[0][k],col);
    }
  }
  function lamp(b) {
    b.cylinder(0, 0, 0, 0.22, 0.18, 0.22, 8, iron);
    b.cylinder(0, 0.22, 0, 0.13, 0.09, 0.48, 8, iron);
    b.cylinder(0, 0.7, 0, 0.085, 0.052, 2.35, 8, iron);
    b.cylinder(0, 2.92, 0, 0.09, 0.09, 0.09, 8, brass);
    // Tapered lantern and its four corner supports.
    b.cylinder(0, 3.04, 0, 0.11, 0.19, 0.36, 4, 0xf0d79e);
    for (const x of [-0.14, 0.14]) for (const z of [-0.14, 0.14])
      kmTube(b, [x * 0.65, 3.04, z * 0.65], [x, 3.4, z], 0.018, 0.018, iron, 4);
    b.cylinder(0, 3.4, 0, 0.25, 0.035, 0.19, 4, iron);
    b.cylinder(0, 3.59, 0, 0.045, 0.012, 0.12, 6, brass);
  }
  function planter(b, seed) {
    b.box(0, 0.20, 0, 0.66, 0.4, 1.55, stone);
    bevel(b, 0, 0.39, 0, 0.73, 0.12, 1.63, 0.035, 0xc8bda4);
    b.box(0, 0.46, 0, 0.56, 0.04, 1.44, 0x574c37);
    // Lanceolate leaves, in two staggered rosettes.
    for (const z of [-0.39, 0.39]) {
      for (let k = 0; k < 7; k++) {
        const a = k * Math.PI * 2 / 7 + seed;
        const dx = Math.cos(a), dz = Math.sin(a);
        const h = 0.31 + hash(seed * 31 + k) * 0.22;
        const p = [0, 0.46, z], tip = [dx * 0.29, 0.46 + h, z + dz * 0.29];
        const l = [dx * 0.12 - dz * 0.065, 0.46 + h * 0.65, z + dz * 0.12 + dx * 0.065];
        const r = [dx * 0.12 + dz * 0.065, 0.46 + h * 0.65, z + dz * 0.12 - dx * 0.065];
        b.quad(p, l, tip, r, k % 2 ? 0x568547 : 0x78994d);
        b.quad(r, tip, l, p, k % 2 ? 0x568547 : 0x78994d);
      }
    }
  }
  // Covered jeepney waiting areas on wider sidewalks.
  function waitingShed(b) {
    const wood = 0xa97148, roof = 0x317f78, stripe = 0xe2b65f;
    for (const z of [-1.3, 1.3]) {
      b.cylinder(-0.35, 0, z, 0.14, 0.12, 0.12, 8, iron);
      b.cylinder(-0.35, 0.12, z, 0.055, 0.045, 2.35, 8, iron);
      b.cylinder(0.35, 0, z, 0.10, 0.045, 2.25, 7, iron);
      b.box(0, 0.24, z, 0.48, 0.48, 0.08, iron);
    }
    for (let x = -0.21; x <= 0.22; x += 0.14) bevel(b,x,0.51,0,0.11,0.08,2.2,0.018,wood);
    b.box(-0.28, 0.82, 0, 0.08, 0.17, 2.2, wood);
    b.quad([-0.65,2.52,-1.65],[0.65,2.29,-1.65],[0.65,2.29,1.65],[-0.65,2.52,1.65],roof);
    b.box(0.65, 2.25, 0, 0.08, 0.15, 3.35, stripe);
    b.box(-0.65, 2.51, 0, 0.08, 0.12, 3.35, roof);
    for (const z of [-1.3, 0, 1.3]) {
      kmTube(b, [-0.61,2.52,z], [0.62,2.30,z], 0.022,0.022,iron,5);
      kmTube(b, [-0.35,1.90,z], [0.15,2.38,z], 0.025,0.025,iron,5);
    }
    for (const z of [-0.85, 0.85]) {
      b.box(-0.28, 0.67, z, 0.045, 0.32, 0.06, iron);
    }
    // Three-color stop marker, facing the street.
    b.box(0.32, 1.69, -1.30, 0.12, 0.65, 0.55, iron);
    b.box(0.39, 1.86, -1.30, 0.04, 0.18, 0.48, 0x315c9a);
    b.box(0.39, 1.68, -1.30, 0.04, 0.17, 0.48, 0xb94f39);
    b.box(0.39, 1.51, -1.30, 0.04, 0.15, 0.48, stripe);
  }
  // Fiesta pennants over selected local streets, with clearance for buses.
  function fiestaSpan(edge, s) {
    const width = edge.spec.half + edge.spec.sidewalk * 0.65;
    const a = edge.poly.point(s, -width), c = edge.poly.point(s, width);
    if (kmInDrive(a.x,a.z) || kmInDrive(c.x,c.z) ||
        data.raster.get(a.x,a.z) !== wr || data.raster.get(c.x,c.z) !== wr ||
        data.colliders.resolve(a.x,a.z,0.35,0.2,6.8).hit ||
        data.colliders.resolve(c.x,c.z,0.35,0.2,6.8).hit) return;
    const center = edge.poly.at(s), b = batch(center.x,center.z).frame(0,0,0);
    for (const p of [a,c]) {
      b.cylinder(p.x,0.17,p.z,0.18,0.14,0.24,8,iron);
      b.cylinder(p.x,0.4,p.z,0.065,0.045,6.35,8,iron);
    }
    const colors = [0x3568a3,0xc6533e,0xe7bd58,0xf0dfb1,0x278b79];
    const at = t => [a.x+(c.x-a.x)*t,6.72-0.7*4*t*(1-t),a.z+(c.z-a.z)*t];
    const count = Math.max(6,Math.round(width*2/0.85));
    for (let k=0;k<count;k++) {
      const p=at(k/count), q=at((k+1)/count), m=at((k+0.5)/count);
      kmTube(b,p,q,0.013,0.013,iron,4);
      const l=at((k+0.17)/count), r=at((k+0.83)/count);
      b.tri(l,r,[m[0],m[1]-0.52,m[2]],colors[k%colors.length]);
    }
  }
  let id = 0;
  for (const edge of data.graph.edges) {
    const spec = edge.spec;
    if (!spec || spec.sidewalk < 1.8 || edge.type === "highway" || edge.type === "parkway") continue;
    const end = edge.poly.length - edge.trimB - 5;
    // Inlaid sidewalk bands on wider streets. Keep the walking surface clear.
    if (spec.sidewalk >= 2.8 && edge.type !== "street") {
      for (const side of [-1,1]) for (let s = edge.trimA + 18; s < end; s += 52) {
        const p = edge.poly.point(s, side * (spec.half + spec.sidewalk * 0.5));
        if (Math.hypot(p.x-Cu.x,p.z-Cu.z)>400 || data.raster.get(p.x,p.z)!==wr ||
            kmInDrive(p.x,p.z) || data.colliders.resolve(p.x,p.z,1.1,0.17,0.4).hit) continue;
        const t=edge.poly.at(s), b=batch(p.x,p.z).frame(p.x,0.17,p.z,Math.atan2(t.tx,t.tz));
        for (const z of [-0.4,0.4]) b.box(0,0.009,z,1.75,0.012,0.065,0xa89a7a);
        for (const x of [-0.55,0,0.55]) {
          b.quad([x-0.14,0.016,0],[x,0.016,-0.17],[x+0.14,0.016,0],[x,0.016,0.17],0xb8a575);
        }
      }
    }
    if (edge.type === "street" && end-edge.trimA > 32) {
      const s=(edge.trimA+end)/2, p=edge.poly.at(s);
      const nearStart=Math.hypot(p.x-Cu.x,p.z-Cu.z)<220;
      if (hash(p.x*0.37+p.z*0.19) < (nearStart ? 0.6 : 0.075)) fiestaSpan(edge,s);
    }
    if (spec.sidewalk >= 2.6 && ["avenue","boulevard","road"].includes(edge.type) &&
        end - edge.trimA > 40 && hash(++id) < 0.28) {
      const s = (edge.trimA + end) / 2, side = hash(id + 8) < 0.5 ? -1 : 1;
      const p = edge.poly.point(s, side * (spec.half + spec.sidewalk * 0.5));
      if (data.raster.get(p.x,p.z) === wr && !kmInDrive(p.x,p.z) &&
          !data.colliders.resolve(p.x,p.z,1.7,0.2,2.8).hit) {
        const t = edge.poly.at(s);
        waitingShed(batch(p.x,p.z).frame(p.x,0.17,p.z,Math.atan2(t.tx,t.tz)));
      }
    }
    for (const side of [-1, 1]) {
      const seed = ++id;
      for (let s = edge.trimA + 12 + hash(seed) * 26; s < end; s += 68 + hash(seed + s) * 24) {
        const p = edge.poly.point(s, side * (spec.half + spec.sidewalk - 0.48));
        if (data.raster.get(p.x, p.z) !== wr || kmInDrive(p.x, p.z)) continue;
        if (data.colliders.resolve(p.x, p.z, 0.45, 0.2, 3.7).hit) continue;
        const t = edge.poly.at(s);
        const b = batch(p.x, p.z).frame(p.x, 0.17, p.z, Math.atan2(t.tx, t.tz));
        if (hash(seed + s + 5) < 0.52) lamp(b);
        else planter(b, seed + s);
      }
    }
  }
  const material = new Cn({ vertexColors: true, side: 2 });
  const root = new Gr();
  for (const b of batches.values()) {
    if (!b.count) continue;
    const mesh = new an(b.build(), material);
    mesh.castShadow = true;
    mesh.receiveShadow = true;
    root.add(mesh);
  }
  game.scene.add(root);

  let elapsed = 1;
  game.kmStreetTick = (dt, camera) => {
    elapsed += dt;
    if (elapsed < 0.5) return;
    elapsed = 0;
    const range = 220 * Math.max(0.65, pt.lod);
    for (const mesh of root.children) {
      const sphere = mesh.geometry.boundingSphere;
      mesh.visible = !sphere || sphere.center.distanceTo(camera) < range + sphere.radius;
    }
  };

}
function Uu(a, e, t, n = [], r = 4.5) {
  const s = (i) => i.x > e.x0 && i.x < e.x1 && i.z > e.z0 && i.z < e.z1;
  for (const i of a.graph.edges) {
    const l = i.poly.length,
      u = i.poly.at(l / 2);
    if (!(u.x < e.x0 - 150 || u.x > e.x1 + 150 || u.z < e.z0 - 150 || u.z > e.z1 + 150))
      for (const c of [-1, 1]) {
        const f = c * (i.spec.half + i.spec.sidewalk + 0.8),
          d = Math.max(1, Math.round(l / 3));
        for (let m = 0; m < d; m++) {
          const g = i.poly.point((l * m) / d, f),
            x = i.poly.point((l * (m + 1)) / d, f);
          if (!s(g) || !s(x)) continue;
          const y = { x: (g.x + x.x) / 2, z: (g.z + x.z) / 2 };
          a.raster.get(g.x, g.z) === nr &&
            a.raster.get(x.x, x.z) === nr &&
            !a.colliders.resolve(y.x, y.z, 0.5, 0.3, 1.5).hit &&
            Ef(a, g.x, g.z, x.x, x.z, t, n, r, 0);
        }
      }
  }
}
/* one continuous iron fence along a polyline: it only opens where a street really crosses it,
   and every opening is closed off with a pair of gate posts */
function kmFenceRing(a, pts, o = {}) {
  const { closed = !0, gates = [], stone = 11115650, iron = 2632745 } = o;
  const n = closed ? pts.length : pts.length - 1;
  const cells = [];
  for (let e = 0; e < n; e++) {
    const p = pts[e], q = pts[(e + 1) % pts.length],
      L = Math.hypot(q[0] - p[0], q[1] - p[1]);
    if (L < 0.2) continue;
    const k = Math.max(1, Math.round(L / 3)), d = L / k, yaw = Math.atan2(q[0] - p[0], q[1] - p[1]);
    for (let i = 0; i < k; i++) {
      const s = (i + 0.5) / k, x = p[0] + (q[0] - p[0]) * s, z = p[1] + (q[1] - p[1]) * s,
        ex = ((q[0] - p[0]) / L) * d / 2, ez = ((q[1] - p[1]) / L) * d / 2;
      const open =
        kmOnStreet(a, x, z) || kmOnStreet(a, x - ex, z - ez) || kmOnStreet(a, x + ex, z + ez) ||
        gates.some(([gx, gz, r = 4]) => Math.hypot(gx - x, gz - z) < r);
      cells.push({ x, z, d, yaw, open, from: [x - ex, z - ez], to: [x + ex, z + ez] });
    }
  }
  const m = cells.length;
  cells.forEach((c, i) => {
    if (c.open) return;
    $r(a, "kmfence" + iron + "_" + stone, c.x, 0, c.z, c.yaw, c.d / 3, (g) => {
      g.box(0, 0.16, 0, 0.36, 0.32, 3.04, stone, N);
      g.box(0, 1, -1.5, 0.3, 1.7, 0.3, stone, N);
      g.box(0, 1.92, -1.5, 0.42, 0.14, 0.42, we(stone, 1.08), N);
      for (const y of [0.55, 1.55]) g.box(0, y, 0, 0.07, 0.08, 3, iron, ke);
      for (let j = -4; j <= 4; j++) g.box(0, 1.05, j * 0.3, 0.05, 1.45, 0.05, iron, ke);
    }, 300);
    a.colliders.box(c.x, c.z, 0.18, c.d / 2 + 0.05, c.yaw, 1.8);
    const prev = cells[(i + m - 1) % m], next = cells[(i + 1) % m];
    (prev.open || (!closed && i === 0)) && kmGatePost(a, c.from[0], c.from[1], stone);
    (next.open || (!closed && i === m - 1)) && kmGatePost(a, c.to[0], c.to[1], stone);
  });
}
function kmIntraWalls(a) {
  const P = kmIntraOutline, n = P.length, outer = kmOffset(P, 1);
  let idx = 0;
  for (let e = 0; e < n; e++) {
    const p = P[e], q = P[(e + 1) % n], dx = q[0] - p[0], dz = q[1] - p[1], L = Math.hypot(dx, dz),
      at = (s) => [p[0] + (dx * s) / L, p[1] + (dz * s) / L];
    const gate = kmIntraGates.find((G) => G[0] === e);
    let spans = [[0, L]];
    if (gate) {
      const s = ((gate[1] - p[0]) * dx + (gate[2] - p[1]) * dz) / L;
      spans = [[0, Math.max(0, s - 10.8)], [Math.min(L, s + 10.8), L]];
      const c = at(s);
      Gu(a, c[0], c[1], Math.atan2(-dz, dx), 12.8, "intra");
    }
    for (const [s0, s1] of spans) {
      if (s1 - s0 < 0.3) continue;
      const k = Math.max(1, Math.round((s1 - s0) / 8));
      for (let i = 0; i < k; i++) kmWallSlice(a, at(s0 + ((s1 - s0) * i) / k), at(s0 + ((s1 - s0) * (i + 1)) / k), idx++);
    }
  }
  const O = kmOffset(P, 1);
  P.forEach((v, i) => {
    const dx = O[i][0] - v[0], dz = O[i][1] - v[1], l = Math.hypot(dx, dz) || 1,
      size = { 0: 1, 4: 0.95, 6: 0.95, 9: 1.05 }[i];
    const g = a.chunks.at(v[0], v[1]).solid.frame(v[0], 0, v[1], 0);
    g.cylinder(0, 0, 0, 4.1, 3.2, 6.42, 10, 9932652);
    gr(g, 0, 6.43, 0, 3.2, 12170408, 10);
    a.colliders.circle(v[0], v[1], 3.4, 6.25);
    size ? kmBastion(a, v, dx / l, dz / l, size) : 0;
  });
  /* moat: water between two stone kerbs, interrupted by the bridges at the gates */
  const inner = kmOffset(P, 4.6), rim = kmOffset(P, 11);
  for (let e = 0; e < n; e++) {
    const j = (e + 1) % n,
      L = Math.hypot(P[j][0] - P[e][0], P[j][1] - P[e][1]), k = Math.max(1, Math.round(L / 3)),
      lerp = (A, s) => [A[e][0] + (A[j][0] - A[e][0]) * s, A[e][1] + (A[j][1] - A[e][1]) * s];
    for (let i = 0; i < k; i++) {
      const a0 = lerp(inner, i / k), a1 = lerp(inner, (i + 1) / k), b0 = lerp(rim, i / k), b1 = lerp(rim, (i + 1) / k),
        probe = [a0, a1, b0, b1, [(a0[0] + b1[0]) / 2, (a0[1] + b1[1]) / 2]];
      if (probe.some(([x, z]) => kmOnStreet(a, x, z))) continue;
      const g = a.chunks.at(a0[0], a0[1]).solid.frame(0, 0, 0, 0), Y = 0.046;
      g.quad([a0[0], Y, a0[1]], [a1[0], Y, a1[1]], [b1[0], Y, b1[1]], [b0[0], Y, b0[1]], i % 2 ? 3831164 : 4169668);
      g.beam([b0[0], 0.22, b0[1]], [b1[0], 0.22, b1[1]], 0.6, 11115650);
      a.colliders.box((b0[0] + b1[0]) / 2, (b0[1] + b1[1]) / 2, 0.3, Math.hypot(b1[0] - b0[0], b1[1] - b0[1]) / 2, Math.atan2(b1[0] - b0[0], b1[1] - b0[1]), 0.45);
    }
  }
  kmFenceRing(a, kmOffset(P, 13.4));
}
function kmIntraGround(a) {
  const P = kmIntraOutline;
  Yn(a, -662, 810, -224, 1066);
  /* grass only on the city side of Bagumbayan Boulevard, so the baywalk paving stays as it was */
  for (let z = 812; z < 1065; z += 9) {
    const road = z < 862 ? -608 - (z - 770) * 0.239 : z < 1012 ? -630 - (z - 862) * 0.2 : -660 - (z - 1012) * 0.176;
    Je(a, road + 4, z, -224, Math.min(1065, z + 9), 6454347, 0.019, 9, 0.95);
  }
  for (let x = -608; x < -240; x += 6)
    for (let z = 828; z < 1056; z += 6)
      kmInPoly(P, x + 3, z + 3) && Je(a, x, z, x + 6, z + 6, 10130315, 0.025, 3, 0.93);
  Dt(a, -603, 835, -246, 1047, "#b7a987");
}
/* walk out from a point until the pavement starts: gives the real edge of a block, rounded corners and all */
function kmEdge(a, x, z, dx, dz, back = 1) {
  let d = 0;
  while (d < 420 && !kmOnStreet(a, x + dx * (d + 0.5), z + dz * (d + 0.5))) d += 0.5;
  return Math.max(0, d - back);
}
function kmPlanting(a) {
  const e = a.rng, i = 1160, NS = [-600, -520, -455, -345, -262, -140];
  const free = (x, z, r) => !kmOnStreet(a, x, z) && !NS.some((s) => Math.abs(s - x) < 3.6 + r) && Math.abs(Math.abs(z - i) - 21) > 3.4 + r;
  let k = 0;
  /* hedged flower parterres along the walks, palm avenues beside the lagoons */
  for (let x = -640; x < -110; x += 4.6)
    for (const z of [i - 30, i - 17, i + 17, i + 30]) {
      if (++k % 9 === 0 || !free(x, z, 1) || Math.abs(x + 560) < 40 || Math.abs(x + 192) < 20) continue;
      a.colliders.resolve(x, z, 0.8, 0.2, 2).hit || kmShrub(a, x, z, Math.abs(z - i) < 20 ? 2 + (k % 2) : k % 2);
    }
  for (let x = -508; x < -268; x += 11)
    for (const s of [-1, 1]) free(x, i + s * 15, 0.5) && !a.colliders.resolve(x, i + s * 15, 1, 0.2, 3).hit && ja(a, x, i + s * 15);
  for (let n = 0; n < 900; n++) {
    const x = e.range(-668, -102), z = e.range(1092, 1232);
    if (Math.abs(z - i) < 30 || !free(x, z, 1.5) || tc(a, x, z, 1.6) || a.colliders.resolve(x, z, 1.6, 0.2, 3).hit) continue;
    n % 5 < 2 ? kmShrub(a, x, z, n) : n % 11 === 0 ? ga(a, x, z, n & 3) : n % 3 ? wn(a, x, z, e.range(0.8, 1.35)) : kmShrub(a, x, z, n + 1);
  }
}

// Painted yellow kerbs: road-facing side plus a lip on the sidewalk, 1.5 m per colour
const kmCurbSegs = [];
function kmCurbMeshes() {
  const tex = So(256, (g, e) => {
    g.fillStyle = "#e8b014"; g.fillRect(0, 0, e, e);
    for (let i = 0; i < 2600; i++) { g.fillStyle = i % 3 ? "rgba(40,34,28,0.3)" : "rgba(190,186,172,0.35)"; g.fillRect(Ot.int(0, e), Ot.int(0, e), Ot.int(1, 5), Ot.int(1, 5)); }
    g.fillStyle = "rgba(30,24,18,0.35)"; g.fillRect(0, e - 40, e, 40); 
  });
  const mat = new Cn({ map: tex, side: ya }), cells = new Map();
  let run = 0;
  for (const [a, b, road] of kmCurbSegs) {
    const len = Math.hypot(b.x - a.x, b.z - a.z);
    if (len < 0.02) continue;
    let nx = -(b.z - a.z) / len, nz = (b.x - a.x) / len;
    if (nx * (road.x - a.x) + nz * (road.z - a.z) < 0) (nx = -nx), (nz = -nz);
    const key = Math.floor(a.x / 200) + "," + Math.floor(a.z / 200);
    let c = cells.get(key);
    c || cells.set(key, (c = { p: [], n: [], u: [], i: [] }));
    const u0 = run / 3, u1 = (run += len) / 3;
    const quad = (pts, nor, v0, v1) => {
      const k = c.p.length / 3;
      for (const q of pts) (c.p.push(...q), c.n.push(...nor));
      c.u.push(u0, v0, u1, v0, u1, v1, u0, v1);
      c.i.push(k, k + 1, k + 2, k, k + 2, k + 3);
    };
    quad([[a.x, 0, a.z], [b.x, 0, b.z], [b.x, Xl, b.z], [a.x, Xl, a.z]], [nx, 0, nz], 0, 0.7);
    const y = Xl + 0.006, w = 0.28;
    quad([[a.x, y, a.z], [b.x, y, b.z], [b.x - nx * w, y, b.z - nz * w], [a.x - nx * w, y, a.z - nz * w]], [0, 1, 0], 0.7, 1);
  }
  return [...cells.values()].map((c) => {
    const geo = new bv(), Attr = geo.attributes.position.constructor;
    geo.setAttribute("position", new Attr(new Float32Array(c.p), 3));
    geo.setAttribute("normal", new Attr(new Float32Array(c.n), 3));
    geo.setAttribute("uv", new Attr(new Float32Array(c.u), 2));
    geo.setIndex(c.i);
    geo.computeBoundingSphere();
    const mesh = new an(geo, mat);
    mesh.receiveShadow = !0;
    return mesh;
  });
}

// Textured ribbons for bundled wires and banderitas: one strip replaces many separate strands
function kmRibbonMeshes(list, mat) {
  const cells = new Map();
  for (const { top, bot, len } of list) {
    const key = Math.floor(top[0][0] / 270) + "," + Math.floor(top[0][2] / 270);
    let c = cells.get(key);
    c || cells.set(key, (c = { p: [], n: [], u: [], i: [] }));
    const base = c.p.length / 3, m = top.length - 1, a = top[0], b = top[m],
      l = Math.hypot(b[0] - a[0], b[2] - a[2]) || 1, flat = Math.abs(top[0][1] - bot[0][1]) < 0.01,
      nor = flat ? [0, 1, 0] : [-(b[2] - a[2]) / l, 0, (b[0] - a[0]) / l];
    for (let k = 0; k <= m; k++) {
      c.p.push(...top[k], ...bot[k]); c.n.push(...nor, ...nor);
      c.u.push((len * k) / m, 1, (len * k) / m, 0);
      if (k < m) { const v = base + 2 * k; c.i.push(v, v + 1, v + 3, v, v + 3, v + 2); }
    }
  }
  return [...cells.values()].map((c) => {
    const geo = new bv(), Attr = geo.attributes.position.constructor;
    geo.setAttribute("position", new Attr(new Float32Array(c.p), 3));
    geo.setAttribute("normal", new Attr(new Float32Array(c.n), 3));
    geo.setAttribute("uv", new Attr(new Float32Array(c.u), 2));
    geo.setIndex(c.i);
    geo.computeBoundingSphere();
    return new an(geo, mat);
  });
}
// wires: [distance across the ribbon in metres, ...], painted dark on a clear background
function kmWireTexture(width, at) {
  return So(256, (g, e) => {
    g.clearRect(0, 0, e, e);
    g.fillStyle = "#15151a";
    const t = Math.max(3, (0.028 / width) * e);
    for (const d of at) g.fillRect(0, (d / width) * e - t / 2, e, t);
  });
}
const kmFlags = [];
function kmFlagTexture(colors) {
  return So(512, (g, e) => {
    g.clearRect(0, 0, e, e);
    const w = e / 8;
    g.fillStyle = "#555555"; g.fillRect(0, 8, e, 20);
    for (let k = 0; k < 8; k++) {
      g.fillStyle = "#" + colors[k % colors.length].toString(16).padStart(6, "0");
      g.beginPath(); g.moveTo(k * w, 20); g.lineTo((k + 1) * w, 20); g.lineTo((k + 0.5) * w, e - 12); g.fill();
    }
  });
}
function kmFlagMeshes() {
  const groups = new Map();
  for (const f of kmFlags) (groups.get(f.colors.join()) ?? groups.set(f.colors.join(), []).get(f.colors.join())).push(f);
  return [...groups.values()].flatMap((list) =>
    kmRibbonMeshes(list, new Cn({ map: kmFlagTexture(list[0].colors), side: ya, alphaTest: 0.35 })));
}
