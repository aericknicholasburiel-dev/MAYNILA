"use strict";
/* Public schools: beige and off-white walls, green only on roofs and rails. */
const KM_SCH = { wall: 0xe9dfc4, white: 0xf2eee1, green: 0x2f6b48, glass: 0x5d7480, door: 0x8a5a36, floor: 0xa8998a };

// classroom block, front toward local +z
function kmSchoolBlock(c, len, floors, stairs) {
  const C = KM_SCH, g = c.g, H = 3.3, bays = Math.max(2, Math.round(len / 4.4)), bw = len / bays;
  Le(c.f, len, 6, 0, floors, H, 3.4, () => G.PLAIN, C.wall);
  // window with depth: glass, slats, head, jambs and a projecting sill
  const win = (x, y, z, s, full) => {
    g.box(x, y, z + s * 0.03, 1.4, 1.3, 0.04, C.glass, N);
    g.box(x, y - 0.72, z + s * 0.17, 1.72, 0.12, 0.34, C.white, N);
    g.box(x, y + 0.72, z + s * 0.11, 1.6, 0.12, 0.22, C.white, N);
    if (!full) return;
    for (const k of [-1, 1]) g.box(x + k * 0.73, y, z + s * 0.09, 0.1, 1.32, 0.18, C.white, N);
    for (const k of [-0.3, 0.05, 0.4]) g.box(x, y + k, z + s * 0.07, 1.36, 0.06, 0.06, C.white, ke);
  };
  for (let f = 0; f < floors; f++) {
    const y = f * H;
    for (let i = 0; i < bays; i++) {
      const x = -len / 2 + (i + 0.5) * bw;
      g.box(x - bw * 0.3, y + 1.2, 3.03, 0.95, 2.2, 0.05, C.door, N);
      g.box(x - bw * 0.3, y + 2.38, 3.08, 1.15, 0.12, 0.16, C.white, N);
      win(x + bw * 0.18, y + 1.75, 3, 1, true);
      win(x, y + 1.75, -3, -1, false);
    }
    g.box(0, y + 0.08, 3.8, len, 0.16, 1.6, C.white, N);
    if (f) {
      for (const h of [0.65, 1.15]) g.box(0, y + h, 4.55, len, 0.08, 0.08, C.green, N);
      for (let x = -len / 2; x <= len / 2; x += 0.7) g.box(x, y + 0.62, 4.55, 0.06, 1.05, 0.06, C.green, ke);
    }
  }
  for (let i = 0; i <= bays; i++) g.box(-len / 2 + i * bw, (floors * H) / 2, 4.5, 0.26, floors * H, 0.26, C.white, N);
  c.r.gableRoof(0, floors * H, 0.75, len, 7.8, 1.8, 0.6, C.green, C.wall);
  if (stairs && floors > 1)
    for (let i = 0; i < 9; i++) g.box(len / 2 + 2.9 - i * 0.32, ((i + 1) * H) / 18, 3.8, 0.32, ((i + 1) * H) / 9, 1.4, C.white, N);
  c.block(0, 0, len, 6, floors * H + 1, "#d8cdae");
}

// o: floors, wings (-1 left, 1 right), court (-1, 0, 1), sign id
function kmSchool(a, W, D, o) {
  const C = KM_SCH, back = -D / 2 + 3.4, z0 = back + 3, front = D / 2 - 0.6;
  kmSchoolBlock(a.at(0, back), W - 7, o.floors, true);
  const len = front - z0 - 5;
  for (const s of o.wings)
    kmSchoolBlock(a.at(s * (W / 2 - 3.6), z0 + 3.2 + len / 2, -s * Math.PI / 2), len, Math.min(2, o.floors), false);
  a.ground(W - 1, D - 1, 0xb9b2a0, 0.025);
  if (o.court) {
    const cw = Math.min(15, W * 0.36), cx = o.court * (W / 2 - cw / 2 - 1.4), za = z0 + 2.6, zb = front - 1.6;
    a.ground(cw, zb - za, C.floor, 0.04, cx, (za + zb) / 2);
    for (const s of [-1, 1])
      for (const z of [za + 0.3, (za + zb) / 2, zb - 0.3]) {
        a.g.box(cx + (s * cw) / 2, 2.3, z, 0.26, 4.6, 0.26, 0x8d979c, N);
        a.post(cx + (s * cw) / 2, z, 0.22);
      }
    for (let t = 0; t < 8; t++) {
      const p = (u) => [cx - cw / 2 - 0.3 + ((cw + 0.6) * u) / 8, 4.6 + Math.sin((Math.PI * u) / 8) * 2.2];
      const [x0, y0] = p(t), [x1, y1] = p(t + 1);
      a.r.quad([x0, y0, zb], [x1, y1, zb], [x1, y1, za], [x0, y0, za], C.green, [0, 0, 2, 16]);
      a.r.quad([x0, y0, za], [x1, y1, za], [x1, y1, zb], [x0, y0, zb], C.green, [0, 0, 2, 16]);
    }
    for (const [z, s] of [[za + 1, 1], [zb - 1, -1]]) {
      a.g.box(cx, 1.6, z, 0.16, 3.2, 0.16, 0x4a4a4a, N);
      a.g.box(cx, 3.4, z + s * 0.2, 1.6, 1, 0.08, C.white, N);
      a.g.box(cx, 3.05, z + s * 0.5, 0.55, 0.05, 0.55, 0xc4532a, N);
    }
  }
  // perimeter wall
  const wall = (x, z, w, d) => {
    a.g.box(x, 0.85, z, w, 1.7, d, C.wall, N);
    a.g.box(x, 1.78, z, w + 0.1, 0.16, d + 0.1, C.white, N);
    a.block(x, z, w, d, 1.9, null);
  };
  const side = (W - 7) / 2;
  wall(-(3.5 + side / 2), front, side, 0.3);
  wall(3.5 + side / 2, front, side, 0.3);
  wall(0, -D / 2 + 0.1, W, 0.2);
  for (const s of [-1, 1]) {
    wall(s * (W / 2), 0, 0.3, D - 1.2);
    a.g.box(s * 3.3, 2.2, front, 0.7, 4.4, 0.7, C.white, N);
    a.post(s * 3.3, front, 0.45);
    for (let k = 0; k < 6; k++) a.g.box(s * (3.0 - 0.0), 1.15, front - 0.3 - k * 0.4, 0.07, 2.1, 0.07, C.green, ke);
    for (const y of [0.3, 1.3, 2.15]) a.g.box(s * 3.0, y, front - 1.3, 0.08, 0.08, 2.1, C.green, N);
  }
  a.g.box(0, 4.55, front, 7.6, 1.3, 0.35, C.white, N);
  a.name(o.sign, 3.9, front + 0.2, 7);
  a.flag(-4.5, z0 + 4, 9);
  for (const x of [-W * 0.22, W * 0.22]) if (!o.court || Math.sign(x) !== o.court) m0(a, x, front - 2.5);
  a.people(14, -6, 6, z0 + 3, front - 2);
}
