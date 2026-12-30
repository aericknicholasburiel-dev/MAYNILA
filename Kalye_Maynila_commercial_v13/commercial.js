"use strict";
/* Commercial buildings. Every surface is a painted tile from the facade or sign atlas. */
const KM_COM = { sari: [1, 2], fastfood: [1, 2], warehouse: [1, 2], cafe: [1, 3], shophouse: [2, 4], midrise: [4, 6], office: [3, 6] };
const KMT = { asphalt: 54, pave: 55, yellow: 56, white: 57, metal: 58, roof: 59, leaf: 60, stripe: 61, trim: 62 };

function kmCommercialTiles(c) {
  const at = (i) => [(i % wi) * Pe, Math.floor(i / wi) * Pe];
  const asphalt = hR().image, pave = fR().image;
  const paint = (i, src, wash, alpha) => {
    const [x, y] = at(i);
    c.save();
    c.drawImage(src, x, y, Pe, Pe);
    if (wash) { c.globalAlpha = alpha; c.fillStyle = wash; c.fillRect(x, y, Pe, Pe); }
    c.restore();
  };
  paint(KMT.asphalt, asphalt);
  paint(KMT.pave, pave);
  paint(KMT.yellow, asphalt, "#e8b820", 0.8);
  paint(KMT.white, asphalt, "#e8e4d6", 0.8);
  paint(KMT.metal, asphalt, "#8d979c", 0.65);
  paint(KMT.roof, pave, "#55585a", 0.4);
  paint(KMT.leaf, pave, "#3f6b2c", 0.75);
  paint(KMT.trim, pave, "#e6e0d2", 0.75);
  paint(KMT.stripe, pave, "#eeeadd", 0.75);
  const [sx, sy] = at(KMT.stripe);
  c.fillStyle = "rgba(60,60,60,0.45)";
  for (let k = 0; k < Pe; k += 64) c.fillRect(sx + k, sy, 32, Pe);
}

function kmCommercial(type, e, w, d, setback) {
  const s = e.rng, f = e.facade;
  const park = w >= 7 && d >= 9 && s.chance(0.6) ? Math.min(5.5, d - 5) : 0;
  const bd = d - park, zc = -park / 2, front = zc + bd / 2;
  e.kmPark = park; // tg() keeps the parking area out of the solid collider
  const store = e.kmDry ? -1 : kmStorePick(type, f, w, d, park);
  if (store >= 0) {
    const dry = Object.create(e);
    dry.kmDry = true;
    dry.rng = new Dn(0);
    dry.rng.s = e.rng.s;
    for (const k of ["facade", "shop"]) (dry[k] = new Ht()).frame(e[k].ox, e[k].oy, e[k].oz, e[k].yaw);
    kmCommercial(type, dry, w, d, setback);
    e.rng.s = dry.rng.s;
    return kmStore(store, e, w, d, setback);
  }
  const [lo, hi] = KM_COM[type], floors = s.int(lo, hi), h0 = 3.5, h = s.pick([2.8, 3, 3.2]);
  const H = h0 + (floors - 1) * h;
  const tint = s.pick(ef), trim = we(s.pick(ef), s.pick([0.55, 0.75, 1]));

  const flat = (x0, x1, z0, z1, y, tile, col = 16777215) =>
    f.quad([x0, y, z1], [x1, y, z1], [x1, y, z0], [x0, y, z0], col, gk(tile));
  const tiled = (x0, x1, z0, z1, y, tile, cell, col) => {
    const nx = Math.max(1, Math.round((x1 - x0) / cell)), nz = Math.max(1, Math.round((z1 - z0) / cell));
    const dx = (x1 - x0) / nx, dz = (z1 - z0) / nz;
    for (let i = 0; i < nx; i++) for (let j = 0; j < nz; j++) flat(x0 + i * dx, x0 + (i + 1) * dx, z0 + j * dz, z0 + (j + 1) * dz, y, tile, col);
  };
  const box = (x, y, z, bw, bh, dp, tile, col = 16777215) => {
    const a = x - bw / 2, b = x + bw / 2, c = y - bh / 2, t = y + bh / 2, k = z - dp / 2, m = z + dp / 2, uv = gk(tile);
    f.quad([a, c, m], [b, c, m], [b, t, m], [a, t, m], col, uv);
    f.quad([b, c, k], [a, c, k], [a, t, k], [b, t, k], col, uv);
    f.quad([b, c, m], [b, c, k], [b, t, k], [b, t, m], col, uv);
    f.quad([a, c, k], [a, c, m], [a, t, m], [a, t, k], col, uv);
    f.quad([a, t, m], [b, t, m], [b, t, k], [a, t, k], col, uv);
  };

  const balc = floors > 2 && s.chance(0.4);
  const bays = Math.max(1, Math.round(w / 2.8)), bay = w / bays;
  // the tiles' ledge boxes would duplicate our own cornices and corner posts
  const trimFn = f.trim;
  f.trim = (k, ...args) => { if (k !== Ze.BOX) trimFn.call(f, k, ...args); };
  // walls: the game's own tiles, so windows and doors get its recesses and trims
  const shops = type === "office" || type === "midrise" ? [G.LOBBY, G.SHOP_GLASS, G.MALL]
    : type === "warehouse" ? [G.ROLLUP, G.GARAGE] : type === "fastfood" ? [G.FASTFOOD]
    : [G.SHOP_OPEN, G.SHOP_GLASS, G.ROLLUP, G.SARI, G.TILES];
  const ground = [s.pick(shops), s.pick(shops), s.pick(shops)];
  const up = s.pick([G.WIN_GRILL, G.JALOUSIE, G.WIN_AC, G.WIN_SLIDE, G.CAPIZ, G.AWNING_WIN, G.WAINSCOT]);
  const up2 = s.pick([up, G.WIN_SLIDE, G.WIN_AC, G.LAUNDRY]);
  const side = s.pick([G.PLAIN, G.GRIME, G.BRICK, G.CONCRETE]);
  Le(f, w, bd, 0, 1, h0, bay, (y, v, i) => (v === 0 ? ground[i % 3] : side), kmcTone(tint), zc);
  if (floors > 1) Le(f, w, bd, h0, floors - 1, h, bay,
    (y, v, i) => (v === 0 ? (balc && y === 0 ? G.WIN_SLIDE : i % 2 ? up2 : up) : (y + i) % 3 === 0 ? G.WIN_GRILL : side), tint, zc);
  f.trim = trimFn;

  // facade: pilasters, cornices, parapet and pediment
  for (let i = 0; i <= bays; i++) box(-w / 2 + (i * w) / bays, H / 2, front + 0.08, 0.22, H, 0.2, KMT.trim, trim);
  for (let n = 0; n < floors; n++) box(0, h0 + n * h, front + 0.1, w + 0.2, 0.18, 0.3, KMT.trim, trim);
  flat(-w / 2, w / 2, zc - bd / 2, front, H, KMT.roof);
  for (const z of [front - 0.1, zc - bd / 2 + 0.1]) box(0, H + 0.35, z, w, 0.7, 0.2, side === G.BRICK ? G.BRICK : G.PLAIN, tint);
  for (const x of [-w / 2 + 0.1, w / 2 - 0.1]) box(x, H + 0.35, zc, 0.2, 0.7, bd - 0.4, G.PLAIN, tint);
  box(0, H + 0.75, front - 0.08, w + 0.3, 0.12, 0.36, KMT.trim);
  const style = s.int(0, 2);
  if (style === 1) box(0, H + 1.1, front - 0.1, w * 0.4, 0.6, 0.22, KMT.trim, trim);
  if (style === 2) for (const x of [-w / 3, 0, w / 3]) box(x, H + 1, front - 0.1, 0.4, 0.4, 0.3, KMT.trim, trim);
  if (balc) {
    const y = h0 + h, edge = front + 0.85;
    box(0, y, front + 0.45, w - 0.4, 0.14, 0.9, KMT.trim, trim);
    box(0, y + 0.95, edge, w - 0.4, 0.08, 0.08, KMT.metal);
    for (const x of [-w / 2 + 0.24, w / 2 - 0.24]) box(x, y + 0.95, front + 0.45, 0.08, 0.08, 0.86, KMT.metal);
    const posts = Math.max(2, Math.round((w - 0.5) / 0.55));
    for (let i = 0; i <= posts; i++) box(-w / 2 + 0.24 + (i * (w - 0.48)) / posts, y + 0.5, edge, 0.06, 0.86, 0.06, KMT.metal);
  }
  // awning: tucked under the sign, held by struts fixed to the wall
  if (type !== "warehouse" && s.chance(0.6)) {
    const col = s.pick([12653087, 2855752, 1920728, 15228164]), out = front + 0.95;
    box(0, 2.96, front + 0.5, w - 0.3, 0.1, 0.95, KMT.stripe, col);
    box(0, 2.82, out, w - 0.3, 0.2, 0.05, KMT.stripe, col);
    for (const x of [-w / 2 + 0.2, w / 2 - 0.2])
      f.quad([x, 2.35, front + 0.02], [x, 2.42, front + 0.02], [x, 2.94, out - 0.1], [x, 2.87, out - 0.1], 16777215, gk(KMT.metal));
  }
  box(-w / 4, H + 0.6, zc, 1.2, 1.2, 1.2, KMT.metal);

  // fascia sign: mounted flat on the first cornice, clear of the windows above and awning below
  const sw = Math.min(w - 0.5, 3.4), y0 = 3.04, y1 = y0 + sw / 4, z = front + 0.27;
  box(0, (y0 + y1) / 2, front + 0.13, sw + 0.1, y1 - y0 + 0.1, 0.26, KMT.metal);
  e.shop.quad([-sw / 2, y0, z], [sw / 2, y0, z], [sw / 2, y1, z], [-sw / 2, y1, z], 16777215, e.atlas.uv("shop" + s.int(0, Bl.length - 1)));

  // grounds, painted with the game's road and pavement textures
  if (park) {
    tiled(-w / 2, w / 2, front, d / 2, 0.04, KMT.asphalt, 6, 16777215);
    tiled(-w / 2, w / 2, front, front + 1, 0.07, KMT.pave, 2.4, 16777215);
    // apron: close the bare strip between the sidewalk and the lot
    if (setback > 0) tiled(-w / 2, w / 2, d / 2, d / 2 + setback, 0.05, KMT.pave, 2.4, 16777215);
    const n = Math.max(1, Math.floor(w / 2.6)), gap = w / n;
    for (let i = 0; i <= n; i++) flat(Math.max(-w / 2, -w / 2 + i * gap - 0.06), Math.min(w / 2, -w / 2 + i * gap + 0.06), front + 1.1, d / 2 - 0.2, 0.08, KMT.white);
    for (let i = 0; i < n; i++) box(-w / 2 + (i + 0.5) * gap, 0.12, front + 1.5, 1.5, 0.14, 0.25, KMT.yellow);
  } else {
    tiled(-w / 2, w / 2, front, front + 0.9, 0.05, KMT.pave, 2.4, 16777215);
    if (s.chance(0.4)) for (const x of [-w / 2 + 0.45, w / 2 - 0.45]) {
      box(x, 0.3, front + 0.55, 0.6, 0.5, 0.6, G.BRICK);
      box(x, 0.85, front + 0.55, 0.7, 0.6, 0.7, KMT.leaf);
    }
  }
  return H + 0.8;
}
const kmcTone = (c) => we(c, 0.96);

/* solid only where the building stands: back wall to the front of the pilasters */
function kmSolid(a, park, x, z, w, depth, yaw, h) {
  if (!park) return a.colliders.box(x, z, w / 2, depth / 2, yaw, h);
  const m = It(x, z, yaw, 0, (0.2 - park) / 2);
  a.colliders.box(m.x, m.z, w / 2, (depth - park + 0.2) / 2, yaw, h);
}
