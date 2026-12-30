"use strict";
/* Convenience stores and mini marts (invented brands). Edit KM_STORES to rename or recolour. */
const KM_STORES = [
  { name: "SUKI 24", wall: 0xe9e2cc, sign: "#f7f4ea", ink: "#14633c", a: "#ef7d22", b: "#14833f", awn: 0x2855752, up: false },
  { name: "BIDA MART", wall: 0xf0c64a, sign: "#c4242b", ink: "#fff4c2", a: "#f6c519", b: "#ffffff", awn: 12653087, up: false },
  { name: "GABI GO", wall: 0xb9624a, sign: "#232a5c", ink: "#ffe36e", a: "#8c5cf0", b: "#38c6d9", awn: 1920728, up: true },
  { name: "KANTO STOP", wall: 0xbfe0e6, sign: "#0f6f9e", ink: "#ffffff", a: "#ffb000", b: "#ffffff", awn: 15228164, up: false },
];
KM_STORES.forEach((d) => (d.awn &= 0xffffff));
const kmStoreSpots = []; // [x, z, design], also handy for checking where they landed
const KM_STORE_GAP = 80; // metres between stores

function kmStoreSigns(atlas) {
  const label = (g, t, x, y, size, col, max) => {
    g.font = "900 " + size + "px Arial Narrow, Arial, sans-serif";
    g.fillStyle = col;
    g.fillText(t, x, y, max);
  };
  const box = (g, x, y, w, h, c) => ((g.fillStyle = c), g.fillRect(x, y, w, h));
  KM_STORES.forEach((d, i) => {
    atlas.add("km7sign" + i, 506, 128, (g, w, h) => {
      box(g, 0, 0, w, h, d.sign);
      box(g, 0, h - 30, w, 12, d.a);
      box(g, 0, h - 16, w, 12, d.b);
      label(g, d.name, w / 2, h * 0.4, 68, d.ink, w - 30);
    });
    atlas.add("km7pole" + i, 256, 256, (g, w, h) => {
      box(g, 0, 0, w, h, d.sign);
      box(g, 0, 150, w, 16, d.a);
      box(g, 0, 170, w, 16, d.b);
      d.name.split(" ").forEach((t, k) => label(g, t, w / 2, 45 + k * 62, 56, d.ink, 236));
      label(g, "24 HOURS", w / 2, 222, 34, d.ink);
    });
  });
  for (const door of [false, true])
    atlas.add(door ? "km7door" : "km7glass", 256, 256, (g, w, h) => {
      box(g, 0, 0, w, h, "#d9e2cc");
      for (let x = 8; x < w; x += 84) {
        box(g, x, 66, 70, 160, "#6d6a66");
        for (let y = 72; y < 215; y += 36) {
          for (let k = 0; k < 8; k++) box(g, x + 3 + k * 8, y + 6 + ((k * 7) % 10), 6, 24 - ((k * 7) % 10), "hsl(" + ((x + y + k * 47) % 360) + ",65%,55%)");
          box(g, x, y + 30, 70, 5, "#ddd8c8");
        }
        box(g, x + 14, 18, 44, 9, "#ffffff");
      }
      if (door) {
        box(g, 122, 0, 12, h, "#3b4044");
        box(g, 80, 80, 96, 34, "#c8322b");
        label(g, "OPEN", w / 2, 97, 26, "#fff");
      } else {
        box(g, 20, 160, 100, 40, "#c62828");
        label(g, "SIOPAO ₱35", 70, 180, 18, "#fff", 92);
        box(g, 140, 140, 96, 40, "#1565c0");
        label(g, "E-LOAD", 188, 160, 20, "#fff");
      }
    });
}

// Returns a design index when this lot should become a store, else -1. Lots with parking never qualify.
function kmStorePick(type, f, w, d, park) {
  if (park || w < 5.5 || d < 6 || !["sari", "cafe", "fastfood", "shophouse"].includes(type)) return -1;
  for (const [x, z, i] of kmStoreSpots) {
    const gap = Math.hypot(x - f.ox, z - f.oz);
    if (gap < 0.5) return i;
    if (gap < KM_STORE_GAP) return -1;
  }
  const i = kmStoreSpots.length % KM_STORES.length;
  kmStoreSpots.push([f.ox, f.oz, i]);
  return i;
}

// Local space matches the lot: +z faces the street, z = d/2 is the lot's front edge.
function kmStore(i, e, w, d, setback) {
  const D = KM_STORES[i], f = e.facade;
  // two of every three stores on a deep enough lot get front parking
  const spot = kmStoreSpots.find(([x, z]) => Math.hypot(x - f.ox, z - f.oz) < 0.5);
  if (spot[3] === undefined) spot[3] = d >= 9 && kmStoreSpots.filter((s) => s[3] !== undefined && s[4]).length % 3 !== 2;
  spot[4] = d >= 9;
  const P = spot[3] ? Math.min(4.5, d - 5.8) : 0;
  const front = d / 2 - 1.6 - P, back = -d / 2, H = D.up ? 6.6 : 4.3;
  e.kmPark = 1.6 + P; // keeps the forecourt and parking walkable
  const box = (x, y, z, bw, bh, dp, tile, col = 16777215) => {
    const a = x - bw / 2, b = x + bw / 2, c = y - bh / 2, t = y + bh / 2, k = z - dp / 2, m = z + dp / 2, uv = gk(tile);
    f.quad([a, c, m], [b, c, m], [b, t, m], [a, t, m], col, uv);
    f.quad([b, c, k], [a, c, k], [a, t, k], [b, t, k], col, uv);
    f.quad([b, c, m], [b, c, k], [b, t, k], [b, t, m], col, uv);
    f.quad([a, c, k], [a, c, m], [a, t, m], [a, t, k], col, uv);
    f.quad([a, t, m], [b, t, m], [b, t, k], [a, t, k], col, uv);
  };
  const art = (name, x0, x1, y0, y1, z) =>
    e.shop.quad([x0, y0, z], [x1, y0, z], [x1, y1, z], [x0, y1, z], 16777215, e.atlas.uv(name));
  // glass or window with a raised head, jambs and a projecting sill
  const frame = (x, y, z, fw, fh) => {
    box(x, y + fh / 2 + 0.05, z + 0.08, fw + 0.2, 0.12, 0.16, KMT.metal);
    for (const s of [-1, 1]) box(x + s * (fw / 2 + 0.04), y, z + 0.07, 0.1, fh, 0.14, KMT.metal);
    box(x, y - fh / 2 - 0.05, z + 0.14, fw + 0.3, 0.12, 0.28, KMT.trim);
  };

  box(0, H / 2, (front + back) / 2, w, H, front - back, G.PLAIN, D.wall);
  box(0, H + 0.2, front - 0.1, w + 0.2, 0.4, 0.3, KMT.trim);
  box(0, H + 0.02, (front + back) / 2, w - 0.2, 0.06, front - back - 0.2, KMT.roof);
  // shopfront: two display windows and a centre door
  const gw = (w - 1.8) / 2 - 0.3;
  for (const s of [-1, 1]) {
    const x = s * (0.9 + 0.12 + gw / 2);
    art("km7glass", x - gw / 2, x + gw / 2, 0.45, 2.6, front + 0.02);
    frame(x, 1.525, front, gw, 2.15);
    box(x, 1.525, front + 0.06, 0.07, 2.15, 0.08, KMT.metal);
  }
  art("km7door", -0.85, 0.85, 0.08, 2.55, front + 0.03);
  for (const x of [-0.92, 0.92]) box(x, 1.32, front + 0.1, 0.12, 2.55, 0.2, KMT.metal);
  box(0, 2.64, front + 0.1, 1.96, 0.12, 0.2, KMT.metal);
  box(0, 2.82, front + 0.45, w - 0.2, 0.12, 0.9, KMT.stripe, D.awn);
  // fascia sign
  const sw = Math.min(w - 0.4, 4.2), y0 = 3.05, y1 = y0 + sw / 4;
  box(0, (y0 + y1) / 2, front + 0.08, sw + 0.12, y1 - y0 + 0.12, 0.16, KMT.metal);
  art("km7sign" + i, -sw / 2, sw / 2, y0, y1, front + 0.17);
  if (D.up)
    for (const x of [-w / 4, w / 4]) {
      f.quad([x - 0.6, 4.6, front + 0.02], [x + 0.6, 4.6, front + 0.02], [x + 0.6, 5.8, front + 0.02], [x - 0.6, 5.8, front + 0.02], 0x6f93ad, gk(KMT.metal));
      frame(x, 5.2, front, 1.2, 1.2);
    }
  // forecourt, ice chest, bin and pole sign, all inside the lot
  box(0, 0.04, front + 0.8, w, 0.08, 1.6, KMT.pave);
  box(w / 2 - 1.1, 0.5, front + 0.5, 1.1, 0.85, 0.6, KMT.trim);
  box(w / 2 - 1.1, 0.98, front + 0.5, 1.14, 0.1, 0.64, KMT.stripe, D.awn);
  box(-w / 2 + 0.35, 0.45, front + 0.4, 0.4, 0.75, 0.4, KMT.metal);
  if (P) {
    const flat = (x0, x1, z0, z1, y, tile) =>
      f.quad([x0, y, z1], [x1, y, z1], [x1, y, z0], [x0, y, z0], 16777215, gk(tile));
    const n = Math.max(2, Math.floor(w / 2.6)), gap = w / n, z0 = front + 1.6, z1 = d / 2;
    for (let k = 0; k < n; k++) {
      const x = -w / 2 + k * gap;
      flat(x, x + gap, z0, z1, 0.04, KMT.asphalt);
      box(x + gap / 2, 0.14, z0 + 0.35, 1.4, 0.14, 0.22, KMT.yellow);
    }
    for (let k = 0; k <= n; k++) {
      const x = Math.max(-w / 2, Math.min(w / 2 - 0.12, -w / 2 + k * gap - 0.06));
      flat(x, x + 0.12, z0 + 0.15, z1 - 0.3, 0.05, KMT.white);
    }
    if (setback > 0) flat(-w / 2, w / 2, d / 2, d / 2 + setback, 0.05, KMT.pave); // apron to the sidewalk
  }
  const px = w / 2 - 0.68, pz = d / 2 - 0.2;
  box(px, 2.2, pz, 0.14, 4.4, 0.14, KMT.metal);
  box(px, 5.05, pz, 1.32, 1.32, 0.16, KMT.metal);
  art("km7pole" + i, px - 0.6, px + 0.6, 4.45, 5.65, pz + 0.09);
  e.shop.quad([px + 0.6, 4.45, pz - 0.09], [px - 0.6, 4.45, pz - 0.09], [px - 0.6, 5.65, pz - 0.09], [px + 0.6, 5.65, pz - 0.09], 16777215, e.atlas.uv("km7pole" + i));
  return H + 0.4;
}
