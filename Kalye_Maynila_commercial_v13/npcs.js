// Painted PS2-style pedestrians (7 types). Uses the crowd skeleton in main.js.
const KM_NPC = [
  { girth: 1.0, hood: 2, bag: "side" },               // hoodie, hood up
  { girth: 0.97, hood: 1, bag: "back" },              // hoodie, hood down
  { girth: 0.9, skirt: 1, long: 1, bag: "back" },     // student
  { girth: 1.12, apron: 1, cap: 1 },                  // vendor
  { girth: 0.98, tie: 1, bag: "side" },               // office
  { girth: 1.03, cane: 1, bald: 1 },                  // elderly
  { girth: 1.05, vest: 1, cap: 1 },                   // road worker
];
const KM_NH = 192, KM_NR = KM_NPC.length;
let kmNpcTexCache = null;
function kmNpcTex() {
  if (kmNpcTexCache) return kmNpcTexCache;
  const cn = document.createElement("canvas");
  cn.width = 1024; cn.height = KM_NR * KM_NH;
  const g = cn.getContext("2d");
  let seed = 11;
  const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  const line = (x1, y1, x2, y2, c, w, a = 1) => { g.globalAlpha = a; g.strokeStyle = c; g.lineWidth = w; g.lineCap = "round"; g.beginPath(); g.moveTo(x1, y1); g.lineTo(x2, y2); g.stroke(); g.globalAlpha = 1; };
  const dot = (x, y, rx, ry, c, a = 1) => { g.globalAlpha = a; g.fillStyle = c; g.beginPath(); g.ellipse(x, y, rx, ry, 0, 0, 7); g.fill(); g.globalAlpha = 1; };
  const folds = (n, y0, y1) => { for (let i = 0; i < n; i++) { const x = rnd() * 128, y = y0 + rnd() * (y1 - y0), l = 12 + rnd() * 28, d = rnd() * 10 - 5; line(x, y, x + l, y + d, "#000", 4, 0.16); line(x, y, x + l, y + d, "#000", 1.5, 0.3); line(x, y + 3, x + l, y + d + 3, "#fff", 2, 0.22); } };
  for (let row = 0; row < KM_NR; row++) {
    const A = KM_NPC[row];
    const cell = (col, base, fn) => {
      g.save(); g.translate(col * 128, row * KM_NH); g.beginPath(); g.rect(0, 0, 128, KM_NH); g.clip();
      g.fillStyle = base; g.fillRect(0, 0, 128, KM_NH);
      for (let i = 0; i < 260; i++) { const x = rnd() * 128, y = rnd() * KM_NH; line(x, y, x + rnd() * 6 - 3, y + 4 + rnd() * 9, rnd() < 0.5 ? "#000" : "#fff", 2 + rnd() * 4, 0.07); }
      const s = g.createLinearGradient(0, 0, 128, 0);
      s.addColorStop(0, "rgba(20,10,30,.3)"); s.addColorStop(0.3, "rgba(0,0,0,0)"); s.addColorStop(0.7, "rgba(0,0,0,0)"); s.addColorStop(1, "rgba(20,10,30,.3)");
      g.fillStyle = s; g.fillRect(0, 0, 128, KM_NH);
      if (fn) fn();
      for (let i = 0; i < 1100; i++) { g.fillStyle = rnd() < 0.5 ? "rgba(0,0,0,.13)" : "rgba(255,255,255,.1)"; g.fillRect(rnd() * 128, rnd() * KM_NH, 1, 1); }
      g.restore();
    };
    // torso (front centre x=64)
    cell(0, "#d2d0ca", () => {
      folds(24, 50, 165);
      if (A.tie) { line(50, 0, 64, 30, "#fff", 6); line(78, 0, 64, 30, "#fff", 6); g.fillStyle = "#33262a"; g.beginPath(); g.moveTo(60, 14); g.lineTo(68, 14); g.lineTo(71, 120); g.lineTo(64, 132); g.lineTo(57, 120); g.fill(); }
      else if (A.vest) { g.fillStyle = "#f4f4ee"; g.fillRect(0, 80, 128, 13); g.fillRect(0, 122, 128, 13); line(64, 0, 64, 170, "#333", 3); }
      else { line(64, 0, 64, 170, "#333", 3); line(64, 0, 64, 170, "#eee", 1); line(52, 100, 42, 145, "#555", 2.5); line(76, 100, 86, 145, "#555", 2.5); line(58, 6, 55, 60, "#fff", 2); line(70, 6, 73, 60, "#fff", 2); }
      g.fillStyle = "rgba(0,0,0,.28)"; g.fillRect(0, 170, 128, 22);
    });
    // face
    cell(1, "#dcd4cc", () => {
      for (const k of [-1, 1]) {
        const x = 64 + k * 17;
        dot(x, 90, 12, 9, "#4a2a20", 0.35); dot(x, 92, 7, 3.6, "#fff"); dot(x, 92, 3.2, 3.6, "#23150f");
        line(x - 9, 87, x + 9, 87, "#2a1710", 2.5); line(x - 11, 79 + k, x + 11, 79 - k, "#2a1b14", A.long ? 2.5 : 4);
        dot(64 + k * 24, 114, 9, 14, "#8a4a38", 0.25);
      }
      line(61, 90, 59, 119, "#6a4030", 3, 0.6); line(68, 93, 68, 116, "#fff", 3, 0.5); dot(60, 122, 2.5, 2, "#3a1e14"); dot(69, 122, 2.5, 2, "#3a1e14");
      line(54, 141, 74, 141, "#6e2e26", 3); line(57, 147, 71, 147, "#b06458", 4, 0.7);
      if (A.cane) { for (let y = 58; y < 74; y += 5) line(42, y, 86, y, "#765", 1, 0.5); line(46, 126, 52, 150, "#765", 1.5, 0.6); line(82, 126, 76, 150, "#765", 1.5, 0.6); }
      if (!A.long) for (let i = 0; i < 260; i++) { const x = 34 + rnd() * 60, y = 128 + rnd() * 50; if (y > 154 || Math.abs(x - 64) > 13) line(x, y, x, y + 1, "#3a2a22", 1.2, 0.35); }
    });
    cell(2, "#d2d0ca", () => { folds(26, 10, 180); folds(8, 85, 110); g.fillStyle = "rgba(0,0,0,.28)"; g.fillRect(0, 178, 128, 14); });
    cell(3, "#cdccc9", () => { folds(8, 10, 60); folds(12, 85, 112); folds(14, 150, 190); line(64, 0, 64, 192, "#000", 2, 0.35); line(2, 0, 2, 192, "#fff", 2, 0.4); dot(64, 70, 20, 40, "#fff", 0.18); });
    // shoes
    cell(4, "#b9aa98", () => { g.fillStyle = "#3a332c"; g.fillRect(0, 150, 128, 42); line(0, 146, 128, 146, "#fff", 3, 0.6); for (let y = 40; y < 115; y += 16) line(48, y, 80, y + 8, "#2a221c", 4); folds(6, 100, 140); });
    cell(5, "#b8aca0", () => { for (let i = 0; i < 420; i++) { const x = rnd() * 128, y = rnd() * KM_NH; line(x, y, x + rnd() * 6 - 3, y + 12, rnd() < 0.5 ? "#2a1c12" : "#fff0dc", 1.2, 0.55); } });
    cell(6, "#dcd4cc", () => { for (let x = 34; x < 100; x += 16) line(x, 120, x, 185, "#6a3a2a", 2, 0.5); });
    cell(7, "#c4b8a6", () => { folds(14, 20, 180); g.setLineDash([5, 4]); g.strokeStyle = "#444"; g.lineWidth = 2; g.strokeRect(10, 14, 108, 164); g.setLineDash([]); line(10, 70, 118, 70, "#333", 4, 0.6); });
  }
  const tex = new cu(cn);
  return ((tex.colorSpace = "srgb"), (tex.anisotropy = 4), (kmNpcTexCache = tex));
}

function kmNpcGeo(arch, L) {
  const A = KM_NPC[arch], N = L === 0 ? 14 : L === 1 ? 8 : 5,
    pos = [], uvs = [], cols = [], idx = [], bws = [], wws = [];
  const vert = (x, y, z, u, v, col, slot, w) => {
    pos.push(x, y, z);
    uvs.push((col + 0.02 + u * 0.96) / 8, 1 - (arch + 0.99 - v * 0.98) / KM_NR);
    cols.push(...KM_SLOT[slot]);
    for (let i = 0; i < 3; i++) (bws.push(w[i] ? w[i][0] : 0), wws.push(w[i] ? w[i][1] : 0));
    return pos.length / 3 - 1;
  };
  // weights: fixed bone, or a soft joint between `up` (above py) and `dn` (below)
  const one = (b) => () => [[b, 1]];
  const joint = (py, up, dn, h = 0.06) => (y) => { const t = Math.max(0, Math.min(1, (y - py + h) / (2 * h))); return t >= 1 ? [[up, 1]] : t <= 0 ? [[dn, 1]] : [[up, t], [dn, 1 - t]]; };
  // rings [y, cx, cz, rx, rz], bottom to top
  const loft = (rings, col, slot, wf, o = {}) => {
    let R = rings;
    if (L === 2 && R.length > 3) R = R.filter((r, i) => i % 2 === 0 || i === R.length - 1);
    const y0 = R[0][0], y1 = R[R.length - 1][0], n = o.n || N, made = [];
    const v = (y) => (y - y0) / (y1 - y0 || 1);
    for (const [y, cx, cz, rx, rz] of R) {
      const ring = [];
      for (let i = 0; i <= n; i++) {
        const a = o.open ? o.open + (i / n) * (Math.PI * 2 - 2 * o.open) : (i / n) * Math.PI * 2 + Math.PI;
        let u = i / n;
        if (o.face) { const d = u * 2 - 1; u = 0.5 + 0.5 * Math.sign(d) * Math.pow(Math.abs(d), 0.65); }
        const s = Math.sin(a), c = Math.cos(a);
        ring.push(vert(cx + Math.sign(s) * Math.pow(Math.abs(s), 0.85) * rx, y, cz + Math.sign(c) * Math.pow(Math.abs(c), 0.85) * rz, u, v(y), col, slot, wf(y)));
      }
      made.push(ring);
    }
    for (let r = 0; r < made.length - 1; r++)
      for (let i = 0; i < n; i++) idx.push(made[r][i], made[r][i + 1], made[r + 1][i + 1], made[r][i], made[r + 1][i + 1], made[r + 1][i]);
    if (!o.open)
      for (const [j, top] of [[0, 0], [R.length - 1, 1]]) {
        const [y, cx, cz] = R[j], c = vert(cx, y, cz, 0.5, v(y), col, slot, wf(y));
        for (let i = 0; i < n; i++) top ? idx.push(c, made[j][i], made[j][i + 1]) : idx.push(c, made[j][i + 1], made[j][i]);
      }
  };
  const B = KM_BONES;
  // pelvis, torso, neck, head
  loft([[0.82, 0, 0, 0.08, 0.07], [0.87, 0, 0, 0.155, 0.1], [0.94, 0, 0, 0.165, 0.108], [1.0, 0, 0, 0.158, 0.103]], 3, "pants", joint(1.0, B.spine, B.hips, 0.05));
  loft([[0.93, 0, 0, 0.172, 0.114], [1.0, 0, 0, 0.165, 0.11], [1.1, 0, 0, 0.152, 0.103], [1.24, 0, 0.005, 0.182, 0.122], [1.34, 0, 0, 0.205, 0.116], [1.4, 0, 0, 0.175, 0.1], [1.45, 0, 0, 0.08, 0.07]], 0, "shirt", joint(1.02, B.spine, B.hips));
  loft([[1.43, 0, 0, 0.052, 0.052], [1.51, 0, 0.005, 0.048, 0.05]], 6, "skin", joint(1.46, B.head, B.spine, 0.04));
  loft([[1.49, 0, 0.04, 0.035, 0.035], [1.515, 0, 0.02, 0.068, 0.074], [1.56, 0, 0.006, 0.086, 0.094], [1.63, 0, 0, 0.091, 0.103], [1.69, 0, 0, 0.087, 0.098], [1.735, 0, 0, 0.062, 0.072], [1.752, 0, 0, 0.02, 0.025]], 1, "skin", one(B.head), { face: 1 });
  if (L < 2) {
    loft([[1.575, 0, 0.098, 0.018, 0.018], [1.59, 0, 0.1, 0.014, 0.016], [1.635, 0, 0.097, 0.007, 0.007]], 6, "skin", one(B.head), { n: 4 });
    for (const s of [-1, 1]) loft([[1.58, s * 0.091, 0, 0.008, 0.012], [1.605, s * 0.094, 0, 0.012, 0.021], [1.635, s * 0.092, 0, 0.008, 0.015]], 6, "skin", one(B.head), { n: 5 });
  }
  // head wear
  if (A.hood === 2) loft([[1.4, 0, -0.035, 0.125, 0.105], [1.46, 0, -0.045, 0.11, 0.1], [1.54, 0, -0.025, 0.112, 0.122], [1.65, 0, -0.012, 0.122, 0.132], [1.75, 0, -0.012, 0.1, 0.112], [1.795, 0, -0.018, 0.02, 0.028]], 2, "shirt", one(B.head), { open: 0.85 });
  else {
    if (A.hood === 1) loft([[1.3, 0, -0.11, 0.05, 0.03], [1.37, 0, -0.115, 0.11, 0.055], [1.44, 0, -0.09, 0.125, 0.05], [1.465, 0, -0.07, 0.07, 0.025]], 2, "shirt", one(B.spine));
    if (A.cap) loft([[1.675, 0, -0.005, 0.098, 0.11], [1.72, 0, -0.005, 0.09, 0.102], [1.765, 0, -0.005, 0.055, 0.065], [1.775, 0, 0, 0.01, 0.012]], 7, A.vest ? "shirt" : "hair", one(B.head));
    if (A.cap) loft([[1.678, 0, 0.11, 0.075, 0.065], [1.69, 0, 0.108, 0.065, 0.06]], 7, "hair", one(B.head));
    else if (A.bald) loft([[1.6, 0, -0.03, 0.09, 0.088], [1.65, 0, -0.035, 0.095, 0.088], [1.69, 0, -0.04, 0.082, 0.075]], 5, "hair", one(B.head), { open: 1.5 });
    else loft([[1.68, 0, -0.012, 0.095, 0.106], [1.725, 0, -0.008, 0.08, 0.092], [1.758, 0, -0.005, 0.05, 0.058], [1.772, 0, -0.005, 0.01, 0.012]], 5, "hair", one(B.head));
    if (!A.bald) loft([[A.long ? 1.36 : 1.58, 0, -0.05, A.long ? 0.11 : 0.082, A.long ? 0.06 : 0.07], [1.55, 0, -0.03, 0.098, 0.095], [1.64, 0, -0.012, 0.1, 0.108], [1.69, 0, -0.012, 0.096, 0.107]], 5, "hair", one(B.head), { open: 1.15 });
  }
  for (const s of [1, -1]) {
    const AR = s > 0 ? B.armL : B.armR, EL = s > 0 ? B.elbowL : B.elbowR, TH = s > 0 ? B.thighL : B.thighR, KN = s > 0 ? B.kneeL : B.kneeR;
    // sleeves: upper arm and forearm overlap at the elbow
    loft([[1.07, s * 0.233, 0, 0.044, 0.046], [1.13, s * 0.228, 0, 0.049, 0.052], [1.24, s * 0.218, 0, 0.055, 0.058], [1.34, s * 0.2, 0, 0.068, 0.07], [1.395, s * 0.17, 0, 0.04, 0.045]], 2, "shirt", joint(1.32, AR, AR));
    loft([[0.885, s * 0.252, 0.012, 0.031, 0.031], [0.93, s * 0.249, 0.009, 0.038, 0.039], [1.05, s * 0.237, 0.002, 0.047, 0.049], [1.11, s * 0.231, 0, 0.044, 0.046]], 2, "shirt", joint(1.09, AR, EL, 0.035));
    // hand: palm, four curled fingers, thumb
    loft([[0.82, s * 0.251, 0.014, 0.017, 0.036], [0.855, s * 0.253, 0.014, 0.022, 0.042], [0.895, s * 0.252, 0.012, 0.021, 0.027]], 6, "skin", one(EL), { n: L === 0 ? 8 : 5 });
    if (L === 0)
      for (let f = 0; f < 4; f++) {
        const z = 0.014 + (f - 1.5) * 0.019, c = 0.012 + f * 0.005;
        loft([[0.765 + Math.abs(f - 1.5) * 0.007 + f * 0.003, s * (0.251 - c * 1.7), z, 0.0065, 0.0065], [0.795, s * (0.251 - c * 0.6), z, 0.009, 0.009], [0.828, s * 0.251, z, 0.01, 0.01]], 6, "skin", one(EL), { n: 5 });
      }
    if (L < 2) loft([[0.8, s * 0.235, 0.072, 0.008, 0.008], [0.84, s * 0.241, 0.058, 0.012, 0.012], [0.875, s * 0.25, 0.03, 0.016, 0.016]], 6, "skin", one(EL), { n: 5 });
    // legs straight under the hips
    const leg = A.skirt ? [6, "skin"] : [3, "pants"];
    loft([[0.44, s * 0.092, 0, 0.056, 0.061], [0.52, s * 0.09, 0, 0.061, 0.065], [0.7, s * 0.089, 0, 0.076, 0.082], [0.86, s * 0.087, 0, 0.082, 0.094], [0.94, s * 0.075, 0, 0.06, 0.08]], leg[0], leg[1], joint(0.9, B.hips, TH, 0.05));
    loft([[0.11, s * 0.096, 0, 0.052, 0.056], [0.16, s * 0.096, 0, 0.066, 0.07], [0.25, s * 0.095, 0, 0.055, 0.061], [0.42, s * 0.093, 0, 0.061, 0.067], [0.52, s * 0.092, 0, 0.058, 0.062]], leg[0], leg[1], joint(0.48, TH, KN, 0.035));
    loft([[0.0, s * 0.099, 0.045, 0.064, 0.13], [0.035, s * 0.099, 0.045, 0.067, 0.135], [0.075, s * 0.098, 0.022, 0.06, 0.1], [0.115, s * 0.097, 0.004, 0.055, 0.068], [0.18, s * 0.096, 0, 0.061, 0.066]], 4, "hair", one(KN));
  }
  if (A.skirt) loft([[0.56, 0, 0, 0.205, 0.15], [0.72, 0, 0, 0.19, 0.138], [0.9, 0, 0, 0.178, 0.122], [1.02, 0, 0, 0.162, 0.108]], 3, "pants", one(B.hips));
  if (A.apron) loft([[0.66, 0, 0.11, 0.13, 0.018], [0.95, 0, 0.115, 0.14, 0.02], [1.24, 0, 0.12, 0.085, 0.015]], 7, "hair", joint(1.0, B.spine, B.hips));
  if (A.vest) loft([[0.99, 0, 0, 0.177, 0.12], [1.1, 0, 0, 0.165, 0.114], [1.24, 0, 0.005, 0.193, 0.133], [1.36, 0, 0, 0.2, 0.125]], 0, "shirt", one(B.spine));
  if (A.bag === "back") loft([[1.03, 0, -0.17, 0.09, 0.05], [1.09, 0, -0.18, 0.13, 0.075], [1.3, 0, -0.17, 0.125, 0.07], [1.37, 0, -0.14, 0.07, 0.035]], 7, "hair", one(B.spine));
  if (A.bag === "side") {
    loft([[0.86, -0.235, -0.015, 0.045, 0.085], [0.9, -0.24, -0.015, 0.062, 0.115], [1.06, -0.23, -0.015, 0.058, 0.11], [1.1, -0.215, -0.015, 0.03, 0.09]], 7, "hair", one(B.hips));
    loft([[1.06, -0.165, 0.11, 0.022, 0.012], [1.23, -0.04, 0.13, 0.022, 0.012], [1.4, 0.12, 0.09, 0.022, 0.012]], 7, "hair", one(B.spine), { n: 4 });
  }
  if (A.cane) loft([[0.0, -0.3, 0.14, 0.012, 0.012], [0.83, -0.265, 0.045, 0.014, 0.014]], 5, "hair", one(B.elbowR), { n: 5 });

  const geo = new jn();
  geo.setAttribute("position", new nn(pos, 3));
  geo.setAttribute("uv", new nn(uvs, 2));
  geo.setAttribute("color", new nn(cols, 3));
  geo.setAttribute("kmBone", new nn(bws, 3));
  geo.setAttribute("kmSW", new nn(bws.map((b, i) => b + Math.min(1, wws[i]) * 0.5), 3));
  geo.setAttribute("kmWeight", new nn(wws, 3));
  geo.setIndex(idx);
  geo.computeVertexNormals();
  return geo;
}
