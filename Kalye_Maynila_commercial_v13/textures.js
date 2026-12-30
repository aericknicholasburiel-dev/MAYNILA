"use strict";

function kmPedTex() {
  if (kmPedTexCache !== null) return kmPedTexCache;
  const S = 1024,
    C = 128;
  let cn;
  try {
    cn = document.createElement("canvas");
    cn.width = cn.height = S;
  } catch (e) {
    return (kmPedTexCache = null);
  }
  const c = cn.getContext("2d");
  if (!c) return (kmPedTexCache = null);
  const rnd = (a) => {
    let s = a * 9301 + 49297;
    return () => ((s = (s * 9301 + 49297) % 233280), s / 233280);
  };
  const base = (col) => ((c.fillStyle = col), c.fillRect(0, 0, C, C));
  const line = (x1, y1, x2, y2, w, col, a = 1) => {
    (c.save(),
      (c.globalAlpha = a),
      (c.strokeStyle = col),
      (c.lineWidth = w),
      (c.lineCap = "round"),
      c.beginPath(),
      c.moveTo(x1, y1),
      c.lineTo(x2, y2),
      c.stroke(),
      c.restore());
  };
  const blob = (x, y, rx, ry, col, a = 1, rot = 0) => {
    (c.save(),
      (c.globalAlpha = a),
      (c.fillStyle = col),
      c.translate(x, y),
      c.rotate(rot),
      c.beginPath(),
      c.ellipse(0, 0, rx, ry, 0, 0, Math.PI * 2),
      c.fill(),
      c.restore());
  };
  // soft vertical folds — the cheap way to read "cloth" at 2 m
  const folds = (n, seed, dark, alpha) => {
    const r = rnd(seed);
    for (let i = 0; i < n; i++) {
      const x = 6 + r() * (C - 12),
        w = 2 + r() * 5;
      line(x, -4, x + (r() - 0.5) * 14, C + 4, w, dark, alpha * (0.5 + r() * 0.5));
    }
  };
  const stitch = (x1, y1, x2, y2) => {
    line(x1, y1, x2, y2, 1.6, "#9a9a9a", 0.55);
  };

  const shirt = (row, long, apron) => {
    base(long ? "#e2e2e2" : "#dedede");
    folds(9, row * 31 + 7, "#b4b4b4", 0.4);
    // shoulder shading at the top of the tube
    const g = c.createLinearGradient(0, 0, 0, C);
    g.addColorStop(0, "rgba(120,120,120,0.30)");
    g.addColorStop(0.35, "rgba(255,255,255,0)");
    g.addColorStop(1, "rgba(90,90,90,0.30)");
    c.fillStyle = g;
    c.fillRect(0, 0, C, C);
    if (!apron) {
      // placket + buttons down the front (u = 0.5 is the front)
      c.fillStyle = "#cfcfcf";
      c.fillRect(C * 0.5 - 4, 0, 8, C);
      stitch(C * 0.5 - 6, 8, C * 0.5 - 6, C - 6);
      stitch(C * 0.5 + 6, 8, C * 0.5 + 6, C - 6);
      for (let i = 0; i < 5; i++) blob(C * 0.5, 18 + i * 22, 2.6, 2.6, "#8f8f8f", 0.85);
      // chest pocket
      c.fillStyle = "#d2d2d2";
      c.fillRect(C * 0.5 + 16, 34, 30, 26);
      stitch(C * 0.5 + 16, 60, C * 0.5 + 46, 60);
      stitch(C * 0.5 + 16, 34, C * 0.5 + 16, 60);
    }
    // collar
    c.fillStyle = "#c9c9c9";
    c.fillRect(0, 0, C, 10);
    stitch(0, 11, C, 11);
  };
  const pants = (row, skirt) => {
    base("#e0e0e0");
    folds(7, row * 17 + 3, "#b0b0b0", 0.35);
    if (!skirt) {
      // outside seams at u = 0 / 1, inside seam at 0.5
      for (const x of [2, C / 2, C - 2]) stitch(x, 4, x, C - 4);
      // pocket openings near the waist
      c.strokeStyle = "#a8a8a8";
      c.lineWidth = 2;
      (c.beginPath(), c.arc(C * 0.5 - 26, 16, 20, 0.1, 1.5), c.stroke());
      // cuff band
      c.fillStyle = "rgba(140,140,140,0.35)";
      c.fillRect(0, C - 12, C, 12);
    } else {
      for (let i = 0; i < 9; i++) {
        const x = (i / 9) * C;
        line(x, 6, x + 4, C - 4, 2.4, "#b6b6b6", 0.5);
      }
      c.fillStyle = "rgba(120,120,120,0.28)";
      c.fillRect(0, C - 16, C, 16);
    }
  };
  const skin = (row) => {
    base("#ececec");
    const g = c.createLinearGradient(0, 0, 0, C);
    g.addColorStop(0, "rgba(150,150,150,0.22)");
    g.addColorStop(0.5, "rgba(255,255,255,0.06)");
    g.addColorStop(1, "rgba(140,140,140,0.25)");
    c.fillStyle = g;
    c.fillRect(0, 0, C, C);
    // elbow / knee creases
    line(C * 0.5 - 30, C * 0.52, C * 0.5 + 30, C * 0.52, 2.2, "#c8c8c8", 0.6);
    line(C * 0.5 - 22, C * 0.58, C * 0.5 + 22, C * 0.58, 1.6, "#d2d2d2", 0.5);
    if (row === 4) {
      // older skin: fine lines
      for (let i = 0; i < 6; i++) line(10 + i * 18, 8, 16 + i * 18, C - 8, 1.2, "#c4c4c4", 0.4);
    }
  };
  const face = (row, style) => {
    base("#eaeaea");
    // cheek shading
    blob(C * 0.32, C * 0.62, 22, 26, "#d8d8d8", 0.55);
    blob(C * 0.68, C * 0.62, 22, 26, "#d8d8d8", 0.55);
    // v grows from chin (0) to crown (1) in the head UV
    const eyeY = C * (1 - 0.62),
      browY = C * (1 - 0.69),
      noseTop = C * (1 - 0.6),
      noseBot = C * (1 - 0.46),
      mouthY = C * (1 - 0.38);
    // brows
    for (const sx of [-1, 1])
      (c.save(), c.translate(C * 0.5 + sx * 17, browY), c.rotate(sx * 0.12), (c.fillStyle = "#8a8a8a"), c.fillRect(-11, -2.5, 22, 5), c.restore());
    // eyes: sclera + iris + lid line
    for (const sx of [-1, 1]) {
      const x = C * 0.5 + sx * 17;
      (blob(x, eyeY, 10, 5.5, "#f4f4f4", 0.95),
        blob(x, eyeY, 5, 5.2, style === 4 ? "#7d7d7d" : "#4c4c4c", 1),
        blob(x - 1.5, eyeY - 1.5, 1.6, 1.6, "#ffffff", 0.9),
        line(x - 11, eyeY - 6.5, x + 11, eyeY - 6.5, 2, "#8f8f8f", 0.85));
    }
    // nose: subtle vertical shadow + nostrils
    (c.save(), (c.fillStyle = "rgba(150,150,150,0.35)"), c.beginPath(), c.moveTo(C * 0.5, noseTop), c.lineTo(C * 0.5 - 6, noseBot), c.lineTo(C * 0.5 + 6, noseBot), c.closePath(), c.fill(), c.restore());
    blob(C * 0.5 - 5, noseBot + 1, 2.4, 1.8, "#bdbdbd", 0.8);
    blob(C * 0.5 + 5, noseBot + 1, 2.4, 1.8, "#bdbdbd", 0.8);
    // mouth
    (line(C * 0.5 - 10, mouthY, C * 0.5 + 10, mouthY, 3, "#a86a6a", 0.85), line(C * 0.5 - 7, mouthY + 3, C * 0.5 + 7, mouthY + 3, 1.4, "#c39a9a", 0.5));
    // ears at u≈0.24 / 0.76
    for (const x of [C * 0.24, C * 0.76]) (blob(x, C * 0.5, 7, 11, "#dcdcdc", 0.85), blob(x, C * 0.5, 3.5, 6, "#c6c6c6", 0.9));
    if (style === 4) for (let i = 0; i < 5; i++) line(C * 0.5 - 12 + i * 6, C * 0.3, C * 0.5 - 10 + i * 6, C * 0.36, 1.4, "#c4c4c4", 0.5);
    if (style === 1) {
      // student: younger, rounder
      blob(C * 0.36, C * 0.5, 16, 14, "#e0e0e0", 0.4);
      blob(C * 0.64, C * 0.5, 16, 14, "#e0e0e0", 0.4);
    }
  };
  const hair = (row, kind) => {
    base("#d4d4d4");
    const r = rnd(row * 53 + 11);
    for (let i = 0; i < 60; i++) {
      const x = r() * C,
        y = r() * C;
      line(x, y, x + (r() - 0.5) * 10, y + 12 + r() * 16, 1.4, i % 3 ? "#b9b9b9" : "#a9a9a9", 0.5);
    }
    const g = c.createLinearGradient(0, 0, 0, C);
    g.addColorStop(0, "rgba(255,255,255,0.10)");
    g.addColorStop(1, "rgba(90,90,90,0.35)");
    c.fillStyle = g;
    c.fillRect(0, 0, C, C);
    if (kind === "bald") base("#dcdcdc");
  };
  const shoe = (row) => {
    base("#d0d0d0");
    // sole band at the bottom of the V range
    c.fillStyle = "#9e9e9e";
    c.fillRect(0, C - 26, C, 26);
    line(0, C - 26, C, C - 26, 2, "#8a8a8a", 0.8);
    // laces
    for (let i = 0; i < 4; i++) line(C * 0.34, 14 + i * 12, C * 0.66, 20 + i * 12, 2.4, "#f2f2f2", 0.75);
    // toe cap
    line(0, 24, C, 24, 1.6, "#bcbcbc", 0.6);
  };
  const cloth = (row) => {
    base("#dadada");
    for (let i = 0; i < 8; i++) stitch(6, 10 + i * 15, C - 6, 10 + i * 15);
    line(6, 6, C - 6, C - 6, 1.6, "#c2c2c2", 0.5);
    bank(row);
  };
  const bank = () => {};

  for (let row = 0; row < 6; row++) {
    const long = row === 1,
      apron = row === 2;
    const style = row;
    c.save();
    c.translate(0, row * C);
    const at = (col) => {
      c.save();
      c.translate(col * C, 0);
    };
    const done = () => c.restore();
    at(0);
    shirt(row, long, apron);
    done();
    at(1);
    long ? pants(row, true) : pants(row, false);
    done();
    at(2);
    skin(row);
    done();
    at(3);
    face(row, style);
    done();
    at(4);
    hair(row, row === 4 ? "bald" : long ? "long" : "short");
    done();
    at(5);
    shoe(row);
    done();
    at(6);
    cloth(row);
    done();
    c.restore();
  }
  const tex = new cu(cn);
  return ((tex.colorSpace = "srgb"), (tex.anisotropy = 4), (tex.kmPed = !0), (kmPedTexCache = tex));
}
function le(a, e, t, n, r, s) {
  ((a.fillStyle = s), a.fillRect(e, t, n, r));
}
function Ei(a, e, t) {
  for (let n = 0; n < e; n++) {
    const r = on.int(0, 1) ? 255 : 0;
    ((a.fillStyle = `rgba(${r},${r},${r},${t * on.next()})`), a.fillRect(on.int(0, Pe), on.int(0, Pe), on.int(1, 5), on.int(1, 5)));
  }
}
function da(a, e, t, n, r, s = "#6b8494", i = "#1e2a35") {
  const l = a.createLinearGradient(e, t, e, t + r);
  (l.addColorStop(0, s),
    l.addColorStop(1, i),
    (a.fillStyle = l),
    a.fillRect(e, t, n, r),
    le(a, e, t, n, 14, "rgba(0,0,0,0.5)"),
    le(a, e, t, 9, r, "rgba(0,0,0,0.38)"),
    le(a, e, t + r - 4, n, 4, "rgba(255,255,255,0.4)"),
    a.save(),
    a.beginPath(),
    a.rect(e, t, n, r),
    a.clip(),
    (a.fillStyle = "rgba(255,255,255,0.13)"),
    a.beginPath(),
    a.moveTo(e + n * 0.15, t),
    a.lineTo(e + n * 0.45, t),
    a.lineTo(e + n * 0.1, t + r),
    a.lineTo(e - n * 0.2, t + r),
    a.fill(),
    a.restore());
}
function Un(a, e, t, n, r, s) {
  ((a.fillStyle = s), a.fillRect(e, t, n, r));
}
function Qx(a, e) {
  for (let t = 0; t < e; t++) {
    const n = on.int(0, Pe),
      r = on.int(0, Pe),
      s = a.createRadialGradient(n, r, 1, n, r, on.int(10, 34));
    (s.addColorStop(0, "rgba(140,72,30,0.55)"),
      s.addColorStop(1, "rgba(140,72,30,0)"),
      (a.fillStyle = s),
      a.fillRect(n - 40, r - 40, 80, 80));
  }
}
function xk(a, e, t) {
  const n = [1, 3, 5, 7, 9, 17, 19, 21, 23, 25, 41].includes(a);
  switch (a) {
    case G.WIN_GRILL:
    case G.WIN_GRILL_LIT:
      Ul(e, t, n, "grill");
      break;
    case G.JALOUSIE:
    case G.JALOUSIE_LIT:
      Ul(e, t, n, "jalousie");
      break;
    case G.WIN_AC:
    case G.WIN_AC_LIT:
      Ul(e, t, n, "ac");
      break;
    case G.WIN_SLIDE:
    case G.WIN_SLIDE_LIT:
      Ul(e, t, n, "slide");
      break;
    case G.AWNING_WIN:
      Ul(e, t, !1, "awning");
      break;
    case G.CAPIZ:
    case G.CAPIZ_LIT: {
      (le(e, 0, 0, Pe, Pe, "#7a4a2a"),
        Ei(e, 500, 0.12),
        le(e, 0, 0, Pe, 18, "#5a321b"),
        le(e, 0, 22, Pe, 8, "#a06a40"),
        le(e, 10, 36, 236, 146, "#4a2814"));
      for (let r = 0; r < 6; r++)
        for (let s = 0; s < 10; s++) {
          const i = 15 + s * 23,
            l = 41 + r * 23,
            u = on.int(-12, 8);
          (le(e, i, l, 19, 19, `rgb(${233 + u},${226 + u},${200 + u})`), n && Un(t, i, l, 19, 19, "#d99a48"));
        }
      for (const r of [128]) le(e, r - 4, 36, 8, 146, "#4a2814");
      (le(e, 0, 184, Pe, 9, "#a06a40"), le(e, 10, 196, 236, 48, "#2c170b"), le(e, 0, 244, Pe, 12, "#5a321b"));
      break;
    }
    case G.STONE_DOOR:
    case G.CHURCH_DOOR: {
      vu(e, "#9d9482");
      const r = a === G.CHURCH_DOOR,
        s = r ? 58 : 66,
        i = Pe - s * 2,
        l = r ? 22 : 50;
      ((e.fillStyle = "#cdbf9f"),
        e.beginPath(),
        e.arc(128, l + i / 2, i / 2 + 14, Math.PI, 0),
        e.lineTo(128 + i / 2 + 14, Pe),
        e.lineTo(128 - i / 2 - 14, Pe),
        e.fill(),
        (e.fillStyle = "#53321d"),
        e.beginPath(),
        e.arc(128, l + i / 2, i / 2, Math.PI, 0),
        e.lineTo(128 + i / 2, Pe),
        e.lineTo(128 - i / 2, Pe),
        e.fill());
      for (let u = s + 14; u < s + i; u += 24) le(e, u, l + i / 2 - 20, 3, Pe, "rgba(0,0,0,0.35)");
      (le(e, 126, l, 4, Pe, "#2a160b"), le(e, 112, 176, 8, 8, "#d4a832"), le(e, 136, 176, 8, 8, "#d4a832"));
      break;
    }
    case G.STONE_WINDOW: {
      (vu(e, "#9d9482"), le(e, 74, 76, 108, 118, "#cdbf9f"), le(e, 84, 86, 88, 98, "#171310"));
      break;
    }
    case G.ROLLUP: {
      (ur(e, "#d8d3c8"), le(e, 14, 28, 228, 228, "#4b4f54"));
      for (let r = 34; r < 256; r += 11) (le(e, 20, r, 216, 7, "#9aa0a6"), le(e, 20, r + 7, 216, 3, "#666b70"));
      (le(e, 14, 16, 228, 16, "#6b7075"),
        le(e, 116, 226, 26, 7, "#333"),
        (e.strokeStyle = "rgba(40,60,200,0.5)"),
        (e.lineWidth = 5),
        e.beginPath(),
        e.moveTo(40, 150),
        e.bezierCurveTo(70, 90, 90, 200, 120, 130),
        e.bezierCurveTo(140, 100, 160, 180, 196, 138),
        e.stroke());
      break;
    }
    case G.SHOP_OPEN: {
      (ur(e, "#ddd7ca"), le(e, 10, 22, 236, 234, "#2b2420"));
      const r = ["#e63946", "#f4a261", "#2a9d8f", "#e9c46a", "#457b9d", "#f1faee", "#ff70a6", "#70e000"];
      for (let s = 0; s < 4; s++) {
        const i = 44 + s * 40;
        for (let l = 18; l < 236; l += on.int(12, 18)) {
          const u = on.int(16, 30);
          le(e, l, i + 30 - u, 10, u, on.pick(r));
        }
        le(e, 14, i + 30, 228, 5, "#7b5a3c");
      }
      (le(e, 20, 208, 216, 48, "#6e4b2d"), le(e, 20, 208, 216, 8, "#b98a57"), Un(t, 12, 24, 232, 180, "#8a6a3a"));
      break;
    }
    case G.SHOP_GLASS: {
      (ur(e, "#d5d5d0"), le(e, 6, 20, 244, 236, "#3c4248"), da(e, 14, 28, 228, 228, "#9fc2cf", "#34495a"));
      for (const r of [86, 166]) le(e, r, 28, 7, 228, "#3c4248");
      le(e, 14, 60, 228, 5, "#3c4248");
      for (let r = 0; r < 5; r++) le(e, 24 + r * 44, on.int(170, 196), 30, 60, on.pick(["#c0392b", "#f1c40f", "#ecf0f1", "#27ae60"]));
      (le(e, 110, 150, 6, 30, "#d9d9d9"),
        le(e, 20, 70, 58, 44, "#ffe135"),
        le(e, 26, 78, 46, 8, "#d00000"),
        le(e, 26, 94, 34, 8, "#222"),
        Un(t, 14, 28, 228, 228, "#9a9684"));
      break;
    }
    case G.SARI: {
      (ur(e), bo(e, 28, 52, 200, 140, "#d0332d", 9), le(e, 28, 52, 200, 140, "#2a211b"));
      const r = ["#e63946", "#ffd60a", "#0077b6", "#ffffff", "#ff7b00", "#8ac926", "#b5179e"];
      for (let s = 36; s < 220; s += 17) {
        const i = on.pick(r);
        le(e, s, 58, 2, 70, "#999");
        for (let l = 60; l < 122; l += 15) le(e, s - 6, l, 13, 11, i);
      }
      for (let s = 34; s < 214; s += 22) (le(e, s, 146, 16, 30, on.pick(r)), le(e, s + 3, 138, 10, 10, "#ddd"));
      (le(e, 22, 176, 212, 20, "#8d5b34"),
        le(e, 28, 210, 200, 40, "#c8102e"),
        (e.fillStyle = "#fff"),
        (e.font = "bold 28px Arial"),
        (e.textAlign = "center"),
        e.fillText("SIGLA COLA", 128, 240),
        Un(t, 28, 52, 200, 122, "#c7a064"));
      break;
    }
    case G.CURTAIN_BLUE:
    case G.CURTAIN_BLUE_LIT:
    case G.CURTAIN_GREEN:
    case G.CURTAIN_GREEN_LIT: {
      const r = a >= G.CURTAIN_GREEN;
      le(e, 0, 0, Pe, Pe, r ? "#2f5f58" : "#2c4a66");
      for (let s = 0; s < 4; s++)
        (da(e, s * 64 + 3, 4, 58, 178, r ? "#9fd8c8" : "#a9d2f0", r ? "#2f6b60" : "#2f567c"),
          da(e, s * 64 + 3, 188, 58, 62, r ? "#3d7a6e" : "#3f6c94", r ? "#24493f" : "#213a55"),
          n && on.chance(0.55) && Un(t, s * 64 + 3, 30, 58, 150, on.chance(0.6) ? "#cfe0ee" : "#f3d59b"));
      le(e, 0, 182, Pe, 6, "#c6ccd2");
      break;
    }
    case G.BALCONY:
    case G.BALCONY_LIT: {
      (ur(e),
        le(e, 26, 24, 204, 214, "#59606a"),
        da(e, 34, 32, 188, 206),
        le(e, 125, 32, 7, 206, "#59606a"),
        n && Un(t, 34, 32, 90, 206, "#f4c880"),
        le(e, 34, 32, 40, 200, "rgba(235,225,205,0.55)"),
        le(e, 0, 240, Pe, 16, "#bdbab2"));
      break;
    }
    case G.CHINESE:
    case G.CHINESE_LIT: {
      (ur(e, "#eee6da"), le(e, 0, 0, Pe, 16, "#2f6b4f"));
      for (let r = 6; r < Pe; r += 26) le(e, r, 16, 14, 12, "#c99a2e");
      (bo(e, 72, 58, 112, 136, "#b3261e", 7), da(e, 72, 58, 112, 136), n && Un(t, 72, 58, 112, 136, "#ffb45e"));
      for (const r of [20, 196]) {
        le(e, r, 54, 42, 146, "#8f1f18");
        for (let s = 62; s < 196; s += 12) le(e, r + 5, s, 32, 5, "#c2382c");
      }
      le(e, 8, 216, 240, 8, "#b3261e");
      for (let r = 14; r < 248; r += 22) le(e, r, 224, 6, 32, "#b3261e");
      break;
    }
    case G.ARTDECO:
    case G.ARTDECO_LIT: {
      ur(e);
      for (let r = 10; r < 40; r += 10) le(e, 0, r, Pe, 4, "rgba(0,0,0,0.14)");
      for (const r of [44, 140])
        (le(e, r - 8, 60, 88, 152, "#cfc7b8"),
          (e.fillStyle = "#cfc7b8"),
          e.beginPath(),
          e.arc(r + 36, 62, 44, Math.PI, 0),
          e.fill(),
          da(e, r, 68, 72, 136),
          n && Un(t, r, 68, 72, 136, "#eab76c"),
          le(e, r + 33, 68, 6, 136, "#6c5b45"),
          le(e, r, 110, 72, 5, "#6c5b45"),
          le(e, r, 156, 72, 5, "#6c5b45"));
      for (let r = 0; r < 5; r++)
        ((e.strokeStyle = "rgba(90,70,40,0.45)"), (e.lineWidth = 3), e.beginPath(), e.arc(128, 256, 16 + r * 10, Math.PI, 0), e.stroke());
      break;
    }
    case G.SCHOOL: {
      (ur(e),
        le(e, 0, 0, Pe, 34, "#e8e3d6"),
        le(e, 16, 34, 240, 212, "#d9d2bd"),
        le(e, 16, 170, 240, 76, "#8fa58c"),
        le(e, 32, 76, 68, 170, "#5f3a1c"),
        le(e, 38, 82, 56, 164, "#7b4a22"),
        le(e, 46, 94, 40, 46, "#20272d"),
        le(e, 116, 82, 116, 88, "#8a8474"),
        da(e, 122, 88, 104, 76));
      for (let r = 96; r < 164; r += 13) le(e, 122, r, 104, 3, "rgba(235,245,250,0.5)");
      (le(e, 172, 88, 5, 76, "#8a8474"), le(e, 0, 246, Pe, 10, "#3f6d4e"), le(e, 0, 0, 16, Pe, "#f1ede2"));
      break;
    }
    case G.CHURCH_WALL:
      vu(e, "#b3a68c");
      break;
    case G.CHURCH_WINDOW: {
      (vu(e, "#b3a68c"),
        (e.fillStyle = "#d9cdb0"),
        e.beginPath(),
        e.arc(128, 90, 56, Math.PI, 0),
        e.lineTo(184, 204),
        e.lineTo(72, 204),
        e.fill(),
        e.save(),
        e.beginPath(),
        e.arc(128, 92, 42, Math.PI, 0),
        e.lineTo(170, 190),
        e.lineTo(86, 190),
        e.closePath(),
        e.clip());
      const r = ["#1d4ed8", "#b91c1c", "#ca8a04", "#047857", "#6d28d9"];
      for (let s = 46; s < 200; s += 22)
        for (let i = 84; i < 172; i += 22) (le(e, i, s, 20, 20, on.pick(r)), Un(t, i, s, 20, 20, "#6a4a22"));
      e.restore();
      break;
    }
    case G.YERO: {
      (Qm(e, 0, 0, Pe, Pe, [186, 188, 190]), Qx(e, 9), le(e, 0, 122, Pe, 4, "rgba(0,0,0,0.35)"), Ei(e, 500, 0.15));
      break;
    }
    case G.PATCH:
    case G.PATCH2: {
      Qm(e, 0, 0, Pe, Pe, [170, 168, 160]);
      const r = a === G.PATCH ? ["#a9844f", "#3566a8", "#7d8b6a"] : ["#b9552f", "#8c7b65", "#2b7d74"];
      le(e, 0, 0, 120, 150, r[0]);
      for (let s = 8; s < 150; s += 18) le(e, 0, s, 120, 2, "rgba(0,0,0,0.18)");
      (le(e, 150, 110, 106, 146, r[1]),
        Qm(e, 0, 150, 96, 106, a === G.PATCH ? [150, 100, 80] : [90, 130, 160]),
        le(e, 128, 34, 92, 64, "#5b3d25"),
        le(e, 136, 42, 76, 48, "#171310"),
        le(e, 136, 42, 30, 48, r[2]),
        le(e, 96, 150, 56, 106, "#6b4a2e"),
        Qx(e, 8),
        Ei(e, 700, 0.18));
      break;
    }
    case G.MALL: {
      le(e, 0, 0, Pe, Pe, "#eef0f2");
      for (let r = 0; r < Pe; r += 64) le(e, r, 0, 3, Pe, "#c5c9ce");
      for (let r = 0; r < Pe; r += 85) le(e, 0, r, Pe, 3, "#c5c9ce");
      (le(e, 100, 0, 56, Pe, "#d9dee4"), Ei(e, 300, 0.05));
      break;
    }
    case G.HOLLOW: {
      le(e, 0, 0, Pe, Pe, "#8f8d87");
      for (let r = 0; r < 10; r++)
        for (let s = -1; s < 5; s++) {
          const i = s * 60 + (r % 2 ? 30 : 0),
            l = on.int(-10, 10);
          le(e, i + 2, r * 26 + 2, 56, 22, `rgb(${168 + l},${165 + l},${158 + l})`);
        }
      Ei(e, 1400, 0.18);
      break;
    }
    case G.DOOR: {
      (ur(e),
        le(e, 66, 50, 124, 206, "#d7d3ca"),
        le(e, 74, 58, 108, 198, "#2f5d62"),
        le(e, 86, 72, 84, 70, "#1b2b2e"),
        bk(e, 86, 72, 84, 70, "#c9c9c9", 17),
        le(e, 160, 158, 10, 16, "#d8b442"),
        le(e, 66, 248, 124, 8, "#777"));
      break;
    }
    case G.GATE: {
      (le(e, 0, 0, Pe, Pe, "#4a4038"), da(e, 30, 30, 90, 80), le(e, 0, 30, Pe, 8, "#2a2a2a"));
      for (let r = 8; r < Pe; r += 18) le(e, r, 30, 6, 226, "#222426");
      le(e, 0, 130, Pe, 8, "#222426");
      for (let r = 14; r < Pe; r += 36) ((e.fillStyle = "#caa43a"), e.beginPath(), e.arc(r - 3, 30, 6, 0, Math.PI * 2), e.fill());
      le(e, 0, 170, Pe, 86, "#3b3f44");
      break;
    }
    case G.LAUNDRY: {
      (Ul(e, t, !1, "jalousie"), le(e, 0, 150, Pe, 3, "#444"));
      const r = ["#e63946", "#ffffff", "#1d3557", "#ffb703", "#8ecae6", "#2a9d8f", "#ff8fab"];
      for (let s = 14; s < 220; s += 42) {
        const i = on.pick(r);
        (le(e, s, 153, 30, 44, i), le(e, s - 8, 153, 46, 14, i), le(e, s, 153, 4, 6, "#c8a060"));
      }
      break;
    }
    case G.PLAIN:
      ur(e);
      break;
    case G.GRIME: {
      ur(e);
      for (let r = 0; r < 16; r++) {
        const s = on.int(0, Pe),
          i = e.createLinearGradient(s, 0, s, on.int(90, 240));
        (i.addColorStop(0, "rgba(60,55,45,0.35)"),
          i.addColorStop(1, "rgba(60,55,45,0)"),
          (e.fillStyle = i),
          e.fillRect(s, 0, on.int(5, 22), 240));
      }
      ((e.strokeStyle = "rgba(60,50,40,0.45)"),
        (e.lineWidth = 2),
        e.beginPath(),
        e.moveTo(40, 30),
        e.lineTo(70, 90),
        e.lineTo(62, 130),
        e.lineTo(100, 180),
        e.stroke());
      break;
    }
    case G.BAND:
    case G.BAND_LIT: {
      (ur(e, "#e6e8ea"), le(e, 0, 56, Pe, 130, "#2d3a46"));
      for (let r = 0; r < 4; r++)
        (da(e, r * 64 + 2, 60, 60, 122, "#8fb6cc", "#24394d"), n && on.chance(0.7) && Un(t, r * 64 + 2, 60, 60, 122, "#d7e6f0"));
      break;
    }
    case G.BRICK: {
      le(e, 0, 0, Pe, Pe, "#c9b9a6");
      for (let r = 0; r < 12; r++)
        for (let s = -1; s < 5; s++) {
          const i = on.int(-18, 18);
          le(e, s * 56 + (r % 2 ? 28 : 0) + 2, r * 22 + 2, 52, 18, `rgb(${166 + i},${84 + i / 2},${60 + i / 2})`);
        }
      Ei(e, 800, 0.15);
      break;
    }
    case G.TILES: {
      le(e, 0, 0, Pe, Pe, "#bcb8af");
      for (let r = 0; r < Pe; r += 21)
        for (let s = 0; s < Pe; s += 21) {
          const i = on.int(-10, 10);
          le(e, s + 1, r + 1, 19, 19, `rgb(${226 + i},${223 + i},${214 + i})`);
        }
      (le(e, 58, 60, 140, 196, "#4b4f54"), da(e, 66, 68, 124, 188), le(e, 124, 68, 7, 188, "#4b4f54"), Un(t, 66, 68, 124, 188, "#6b6250"));
      break;
    }
    case G.GARAGE: {
      (ur(e), le(e, 16, 40, 224, 216, "#31363b"));
      for (let r = 24; r < 232; r += 16) le(e, r, 48, 8, 208, "#596069");
      (le(e, 16, 118, 224, 9, "#20242a"), le(e, 16, 196, 224, 9, "#20242a"));
      break;
    }
    case G.FASTFOOD: {
      (le(e, 0, 0, Pe, Pe, "#c1121f"), da(e, 12, 46, 232, 196, "#c6e2ea", "#48606c"));
      for (const r of [88, 164]) le(e, r, 46, 7, 196, "#c1121f");
      le(e, 0, 20, Pe, 18, "#ffc300");
      for (let r = 0; r < 3; r++) (le(e, 22 + r * 78, 58, 56, 40, "#ffc300"), le(e, 28 + r * 78, 64, 44, 20, "#7f1d1d"));
      Un(t, 12, 46, 232, 196, "#e9d9a8");
      break;
    }
    case G.GOTHIC: {
      (vu(e, "#8d9298"),
        le(e, 0, 0, Pe, Pe, "rgba(132,142,156,0.5)"),
        (e.fillStyle = "#d6d8da"),
        e.beginPath(),
        e.arc(128, 100, 53, Math.PI, 0),
        e.lineTo(181, 207),
        e.lineTo(75, 207),
        e.fill(),
        e.save(),
        e.beginPath(),
        e.arc(128, 100, 40, Math.PI, 0),
        e.lineTo(168, 193),
        e.lineTo(88, 193),
        e.closePath(),
        e.clip());
      for (let r = 58; r < 194; r += 15)
        for (let s = 88; s < 170; s += 16)
          (le(e, s, r, 14, 13, on.pick(["#1e40af", "#1d4ed8", "#7c3aed", "#be123c", "#eab308", "#0f766e"])),
            Un(t, s, r, 14, 13, "#5a4a6a"));
      (le(e, 125, 58, 6, 140, "#c9ccd0"), e.restore());
      break;
    }
    case G.MOSAIC: {
      le(e, 0, 0, Pe, Pe, "#f3f1ea");
      for (let r = 0; r < 8; r++)
        for (let s = 0; s < 8; s++)
          ((e.fillStyle = (s + r) % 2 ? "#2563a8" : "#d9a91f"),
            e.beginPath(),
            e.moveTo(s * 32 + 16, r * 32 + 4),
            e.lineTo(s * 32 + 28, r * 32 + 16),
            e.lineTo(s * 32 + 16, r * 32 + 28),
            e.lineTo(s * 32 + 4, r * 32 + 16),
            e.fill());
      (le(e, 0, 0, Pe, 14, "#1e4f8a"),
        le(e, 0, 242, Pe, 14, "#1e4f8a"),
        (e.fillStyle = "#f7f5ee"),
        e.beginPath(),
        e.arc(128, 100, 66, Math.PI, 0),
        e.lineTo(194, 232),
        e.lineTo(62, 232),
        e.fill(),
        e.save(),
        e.beginPath(),
        e.arc(128, 100, 50, Math.PI, 0),
        e.lineTo(178, 217),
        e.lineTo(78, 217),
        e.closePath(),
        e.clip(),
        da(e, 78, 50, 100, 168, "#2f6d86", "#123044"),
        (e.strokeStyle = "#d9a91f"),
        (e.lineWidth = 3));
      for (let r = -8; r < 12; r++)
        (e.beginPath(),
          e.moveTo(78 + r * 18, 218),
          e.lineTo(78 + r * 18 + 170, 48),
          e.moveTo(178 - r * 18, 218),
          e.lineTo(178 - r * 18 - 170, 48),
          e.stroke());
      (Un(t, 78, 50, 100, 168, "#8a6a2a"), e.restore());
      break;
    }
    case G.FINS: {
      le(e, 0, 0, Pe, Pe, "#eceff1");
      for (let r = 0; r < 8; r++)
        (da(e, r * 32 + 7, 0, 18, Pe, "#8fb9c9", "#294755"), r % 3 !== 1 && Un(t, r * 32 + 7, 40, 18, 180, "#b9c6cc"));
      le(e, 0, 226, Pe, 14, "#cfd5d8");
      break;
    }
    case G.GABALDON: {
      le(e, 0, 0, Pe, Pe, "#f1ede0");
      for (let r = 0; r < Pe; r += 16) le(e, 0, r, Pe, 2, "rgba(90,80,60,0.2)");
      le(e, 16, 52, 224, 196, "#5b7a62");
      for (let r = 0; r < 5; r++)
        for (let s = 0; s < 9; s++) {
          const i = on.int(-10, 8);
          (le(e, 27 + s * 23, 63 + r * 25, 20, 21, `rgb(${234 + i},${229 + i},${208 + i})`),
            Un(t, 27 + s * 23, 63 + r * 25, 20, 21, "#7a5a2c"));
        }
      le(e, 24, 196, 208, 44, "#2b2a22");
      break;
    }
    case G.CONCRETE: {
      (le(e, 0, 0, Pe, Pe, "#c9c7c1"), Ei(e, 1300, 0.1));
      for (const r of [0, 126, 252]) (le(e, r, 0, 4, Pe, "rgba(60,58,52,0.35)"), le(e, 0, r, Pe, 4, "rgba(60,58,52,0.35)"));
      for (const r of [34, 94, 160, 220]) for (const s of [34, 94, 160, 220]) le(e, r - 3, s - 3, 6, 6, "rgba(50,48,44,0.45)");
      break;
    }
    case G.WAINSCOT: {
      (ur(e), le(e, 0, 178, Pe, 78, "rgba(20,30,20,0.34)"), bo(e, 40, 60, 176, 110), da(e, 40, 60, 176, 110, "#9bb4bd", "#3f5560"));
      for (let r = 66; r < 170; r += 15) le(e, 40, r, 176, 4, "rgba(230,245,250,0.5)");
      (le(e, 124, 60, 7, 110, "#f7f6f2"), Un(t, 40, 60, 176, 110, "#4e4a38"));
      break;
    }
    case G.LOBBY: {
      (le(e, 0, 0, Pe, Pe, "#4a4f55"), da(e, 6, 8, 244, 248, "#b4d5e6", "#2b4257"));
      for (const r of [66, 126, 186]) le(e, r, 8, 5, 248, "#c9ced3");
      (le(e, 6, 70, 244, 6, "#c9ced3"), Un(t, 6, 76, 244, 180, "#8f8a74"));
      break;
    }
  }
}
function yk() {
  const a = document.createElement("canvas"),
    e = document.createElement("canvas");
  ((a.width = a.height = Jm), (e.width = e.height = Jm / 2));
  const t = a.getContext("2d"),
    n = e.getContext("2d");
  ((n.fillStyle = "#000"), n.fillRect(0, 0, e.width, e.height), n.scale(0.5, 0.5));
  for (let i = 0; i < mk; i++) {
    const l = (i % wi) * Pe,
      u = Math.floor(i / wi) * Pe;
    for (const c of [t, n]) (c.save(), c.translate(l, u), c.beginPath(), c.rect(0, 0, Pe, Pe), c.clip());
    (xk(i, t, n), t.restore(), n.restore());
  }
  kmCommercialTiles(t);
  const r = new cu(a);
  ((r.colorSpace = Pa), (r.anisotropy = 8));
  const s = new cu(e);
  return ((s.colorSpace = Pa), { texture: r, emissive: s });
}
function St(a, e, t, n, r, s) {
  ((a.fillStyle = s), a.fillRect(e, t, n, r));
}
function Ck() {
  const a = new my(2048, 2816);
  kmStoreSigns(a);
  return (
    Bl.forEach(([e, t, n, r], s) => {
      a.add("shop" + s, 506, 128, (i, l, u) => {
        (St(i, 0, 0, l, u, n), (i.strokeStyle = r), (i.lineWidth = 5), i.strokeRect(7, 7, l - 14, u - 14));
        const c = s % 3 === 0;
        c &&
          (La(i, 58, u / 2, 40, "#d00000"),
          it(i, "SIGLA", 58, u / 2 - 6, 66, 26, "#ffffff"),
          it(i, "COLA", 58, u / 2 + 18, 66, 20, "#ffffff"));
        const f = c ? 302 : l / 2,
          d = c ? 390 : 470;
        (it(i, e, f, u * 0.42, d, 70, r), it(i, t, f, u * 0.77, d, 24, r, tr, "bold"));
      });
    }),
    Fx.forEach(([e, t, n, r], s) => {
      a.add("hotel" + s, 506, 128, (i, l, u) => {
        (St(i, 0, 0, l, u, n),
          (i.strokeStyle = r),
          (i.lineWidth = 6),
          i.strokeRect(8, 8, l - 16, u - 16),
          it(i, e, l / 2, u * 0.45, 460, 68, r),
          it(i, t, l / 2, u * 0.79, 440, 22, r, tr, "bold"));
      });
    }),
    Rk.forEach((e, t) => {
      a.add("chinese" + t, 506, 128, (n, r, s) => {
        (St(n, 0, 0, r, s, t % 2 ? "#8b0000" : "#b3131b"),
          (n.strokeStyle = "#ffd166"),
          (n.lineWidth = 8),
          n.strokeRect(8, 8, r - 16, s - 16),
          it(n, e, r / 2, s / 2 + 4, 470, 62, "#ffd166", "'Noto Sans SC', 'PingFang SC', 'Microsoft YaHei', sans-serif", "bold"));
      });
    }),
    gy.forEach(([e, t, n, r, s], i) => {
      a.add("tarp" + i, 384, 256, (l, u, c) => {
        St(l, 0, 0, u, c, r);
        for (let d = 0; d < 6; d++) La(l, (d * 97) % u, (d * 53) % c, 30 + d * 6, "rgba(255,255,255,0.09)");
        const f = i < 4;
        (f &&
          (La(l, 66, 168, 44, "#c68b59"),
          St(l, 22, 208, 90, 48, i % 2 ? "#f4f4f4" : "#2b59c3"),
          (l.fillStyle = "#1b1210"),
          l.beginPath(),
          l.arc(66, 152, 44, Math.PI, 0),
          l.fill(),
          La(l, 52, 168, 4, "#222"),
          La(l, 80, 168, 4, "#222"),
          (l.strokeStyle = "#7a2d1d"),
          (l.lineWidth = 3),
          l.beginPath(),
          l.arc(66, 182, 12, 0.2, Math.PI - 0.2),
          l.stroke()),
          it(l, e, u / 2, 48, u - 24, 64, s),
          it(l, t, f ? 250 : u / 2, 130, f ? 250 : u - 30, 46, s),
          it(l, n, f ? 250 : u / 2, 208, f ? 250 : u - 30, 20, s, tr, "bold"));
      });
    }),
    zk.forEach(([e, t, n, r, s], i) => {
      a.add("bill" + i, 506, 256, (l, u, c) => {
        const f = l.createLinearGradient(0, 0, u, c);
        if (
          (f.addColorStop(0, n),
          f.addColorStop(1, r),
          (l.fillStyle = f),
          l.fillRect(0, 0, u, c),
          La(l, u - 80, 70, 110, "rgba(255,255,255,0.14)"),
          i === 3)
        )
          for (let d = 0; d < 3; d++) {
            St(l, 350 + d * 50, 70 - d * 14, 40, 190, "rgba(255,255,255,0.75)");
            for (let m = 80; m < 240; m += 18) St(l, 355 + d * 50, m, 30, 8, "#0b3d91");
          }
        else (St(l, 390, 80, 70, 150, "rgba(255,255,255,0.9)"), St(l, 402, 56, 46, 28, "#222"), St(l, 390, 130, 70, 50, n));
        (it(l, e, 200, 100, 360, 88, s), it(l, t, 200, 178, 350, 30, s, tr, "bold italic"));
      });
    }),
    a.finish()
  );
}
function So(a, e, t = !0) {
  const n = document.createElement("canvas");
  n.width = n.height = a;
  const r = n.getContext("2d");
  e(r, a);
  const s = new cu(n);
  return ((s.colorSpace = Pa), t && (s.wrapS = s.wrapT = eo), (s.anisotropy = 8), s);
}
function rg(a, e, t, n, r, s, i = 3) {
  for (let l = 0; l < t; l++) {
    const u = Ot.int(n, r);
    ((a.fillStyle = `rgba(${u},${u},${u},${s})`), a.fillRect(Ot.int(0, e), Ot.int(0, e), Ot.int(1, i), Ot.int(1, i)));
  }
}
// PS2-style painted road surfaces
function kmPs2(a, e) {
  const d = a.getImageData(0, 0, e, e), p = d.data;
  for (let i = 0; i < p.length; i += 4) {
    const n = (((i >> 2) % e) + (((i >> 2) / e) | 0)) % 2 ? 4 : 0;
    for (let c = 0; c < 3; c++) p[i + c] = (p[i + c] + n) & 248;
  }
  a.putImageData(d, 0, 0);
}
function kmCracks(a, e, n, w, col) {
  ((a.strokeStyle = col), (a.lineWidth = w));
  for (let t = 0; t < n; t++) {
    let x = Ot.int(0, e), y = Ot.int(0, e);
    (a.beginPath(), a.moveTo(x, y));
    for (let s = 0; s < 8; s++) ((x += Ot.int(-6, 22)), (y += Ot.int(-14, 14)), a.lineTo(x, y));
    a.stroke();
  }
}
function kmBlots(a, e, n, lo, hi, rgb, al) {
  for (let t = 0; t < n; t++) {
    const x = Ot.int(hi, e - hi), y = Ot.int(hi, e - hi), r = Ot.int(lo, hi), g = a.createRadialGradient(x, y, 1, x, y, r);
    (g.addColorStop(0, `rgba(${rgb},${al})`), g.addColorStop(1, `rgba(${rgb},0)`), (a.fillStyle = g), a.fillRect(x - r, y - r, r * 2, r * 2));
  }
}
function hR() {
  return So(512, (a, e) => {
    ((a.fillStyle = "#47484b"), a.fillRect(0, 0, e, e), rg(a, e, 22e3, 20, 160, 0.3));
    kmBlots(a, e, 18, 20, 90, "128,112,88", 0.2);
    for (let t = 0; t < 8; t++) {
      const x = Ot.int(0, e - 130), y = Ot.int(0, e - 80), w = Ot.int(40, 130), h = Ot.int(24, 80);
      ((a.fillStyle = t % 3 ? "rgba(32,33,36,0.6)" : "rgba(140,136,126,0.45)"), a.fillRect(x, y, w, h));
      ((a.strokeStyle = "rgba(18,18,19,0.7)"), (a.lineWidth = 3), a.strokeRect(x, y, w, h));
    }
    (kmCracks(a, e, 16, 2, "rgba(18,18,18,0.6)"), kmCracks(a, e, 4, 5, "rgba(14,14,15,0.55)"));
    (kmBlots(a, e, 12, 8, 30, "12,10,9", 0.6), kmPs2(a, e));
  });
}
function fR() {
  return So(256, (a, e) => {
    ((a.fillStyle = "#a5a29b"), a.fillRect(0, 0, e, e));
    (rg(a, e, 9e3, 60, 200, 0.2), kmBlots(a, e, 16, 12, 48, "110,106,98", 0.18), kmBlots(a, e, 30, 2, 4, "55,52,48", 0.45));
    ((a.fillStyle = "rgba(60,58,54,0.55)"), a.fillRect(0, 0, e, 2), a.fillRect(0, 0, 2, e));
    ((a.fillStyle = "rgba(225,222,214,0.3)"), a.fillRect(0, 2, e, 1), a.fillRect(2, 0, 1, e));
    (kmCracks(a, e, 4, 1, "rgba(70,66,60,0.55)"), kmPs2(a, e));
  });
}
function dR() {
  return So(512, (a, e) => {
    ((a.fillStyle = "#8b857a"), a.fillRect(0, 0, e, e));
    for (let t = 0; t < 90; t++) {
      const n = Ot.int(0, e),
        r = Ot.int(0, e),
        s = Ot.int(14, 60),
        i = a.createRadialGradient(n, r, 1, n, r, s),
        l = Ot.pick(["116,103,82", "150,146,136", "92,104,66", "105,100,94"]);
      (i.addColorStop(0, `rgba(${l},0.55)`), i.addColorStop(1, `rgba(${l},0)`), (a.fillStyle = i), a.fillRect(n - s, r - s, s * 2, s * 2));
    }
    rg(a, e, 16e3, 30, 210, 0.22);
  });
}
function pR() {
  return So(128, (a, e) => {
    for (let t = 0; t < e; t += 2) {
      const n = Math.sin((t / 16) * Math.PI * 2),
        r = Math.round(200 + n * 48);
      ((a.fillStyle = `rgb(${r},${r},${r + 3})`), a.fillRect(t, 0, 2, e));
    }
    ((a.fillStyle = "rgba(0,0,0,0.18)"), a.fillRect(0, e - 4, e, 4));
    for (let t = 0; t < 6; t++) {
      const n = Ot.int(0, e),
        r = Ot.int(0, e),
        s = a.createRadialGradient(n, r, 1, n, r, Ot.int(6, 20));
      (s.addColorStop(0, "rgba(130,68,28,0.5)"),
        s.addColorStop(1, "rgba(130,68,28,0)"),
        (a.fillStyle = s),
        a.fillRect(n - 22, r - 22, 44, 44));
    }
  });
}
function mR() {
  return So(256, (a, e) => {
    ((a.fillStyle = "#4d6660"), a.fillRect(0, 0, e, e));
    for (let t = 0; t < 420; t++) {
      const n = Ot.int(0, e),
        r = Ot.int(0, e),
        s = Ot.int(8, 46);
      ((a.strokeStyle = Ot.chance(0.5) ? "rgba(190,215,200,0.22)" : "rgba(20,35,30,0.3)"), (a.lineWidth = Ot.int(1, 3)));
      for (const i of [0, -e, e]) (a.beginPath(), a.moveTo(n + i, r), a.quadraticCurveTo(n + i + s / 2, r - 3, n + i + s, r), a.stroke());
    }
    for (let t = 0; t < 16; t++)
      ((a.fillStyle = "rgba(78,128,52,0.9)"),
        a.beginPath(),
        a.ellipse(Ot.int(8, e - 8), Ot.int(8, e - 8), Ot.int(3, 8), Ot.int(2, 5), Ot.next() * 3, 0, Math.PI * 2),
        a.fill());
  });
}
function gR() {
  return So(256, (a, e) => {
    ((a.fillStyle = "#3c6f86"), a.fillRect(0, 0, e, e));
    for (let t = 0; t < 380; t++) {
      const n = Ot.int(0, e),
        r = Ot.int(0, e),
        s = Ot.int(10, 60);
      ((a.strokeStyle = Ot.chance(0.45) ? "rgba(205,232,238,0.26)" : "rgba(16,48,66,0.3)"), (a.lineWidth = Ot.int(1, 3)));
      for (const i of [0, -e, e]) (a.beginPath(), a.moveTo(n + i, r), a.quadraticCurveTo(n + i + s / 2, r - 5, n + i + s, r), a.stroke());
    }
  });
}
function bR() {
  return So(
    128,
    (a, e) => {
      const t = a.createRadialGradient(e / 2, e / 2, 2, e / 2, e / 2, e / 2);
      (t.addColorStop(0, "rgba(255,236,190,1)"),
        t.addColorStop(0.3, "rgba(255,206,130,0.45)"),
        t.addColorStop(1, "rgba(255,190,110,0)"),
        (a.fillStyle = t),
        a.fillRect(0, 0, e, e));
    },
    !1,
  );
}
// Stage 1 texture look: ground uses a small painted texture, baked AO and one flat light colour.
function kmSmallTexture(src, size, tint) {
  const n = document.createElement("canvas");
  n.width = n.height = size;
  const g = n.getContext("2d");
  g.drawImage(src.image, 0, 0, size, size);
  const d = g.getImageData(0, 0, size, size), p = d.data, rnd = new Dn(77);
  for (let y = 0; y < size; y++)
    for (let x = 0; x < size; x++) {
      const i = (y * size + x) * 4,
        // blocky patches plus fine grain; wraps cleanly because the cell count divides the size
        patch = Math.sin((x / size) * 6.2832 * 2 + 1.7) * Math.sin((y / size) * 6.2832 * 3) * 0.055,
        k = 1 + patch + (rnd.next() - 0.5) * 0.16;
      for (let c = 0; c < 3; c++) p[i + c] = Math.max(0, Math.min(255, p[i + c] * k * tint[c]));
    }
  g.putImageData(d, 0, 0);
  const t = new cu(n);
  t.colorSpace = src.colorSpace;
  t.wrapS = src.wrapS;
  t.wrapT = src.wrapT;
  t.repeat.copy(src.repeat);
  t.anisotropy = 4;
  return t;
}
function kmTextureMaterial(old, kind) {
  let map = old.map;
  if (kind === "asphalt") map = kmSmallTexture(old.map, 256, [1.04, 1.0, 0.95]);
  if (kind === "pave") map = kmSmallTexture(old.map, 256, [1, 1, 1]);
  if (kind === "land") map = kmSmallTexture(old.map, 256, [1.05, 1.0, 0.9]);
  return new Cn({ map, color: old.color, vertexColors: old.vertexColors,
    side: old.side, alphaTest: old.alphaTest, polygonOffset: old.polygonOffset,
    polygonOffsetFactor: old.polygonOffsetFactor, polygonOffsetUnits: old.polygonOffsetUnits });
}
// Everything that never moves is flagged once (kmS): no matrix updates, and its shadow lives in the cached layer.
function kmGpu() {
  let a = "";
  try {
    const e = document.createElement("canvas").getContext("webgl2"),
      t = e.getExtension("WEBGL_debug_renderer_info");
    ((a = String(e.getParameter(t ? t.UNMASKED_RENDERER_WEBGL : e.RENDERER) || "")), e.getExtension("WEBGL_lose_context")?.loseContext());
  } catch {}
  return {
    name: a,
    weak:
      /Radeon(\s*\(TM\))?\s*(HD|R[2-7]\b)|RX-?4\d\dB|FirePro|FireGL|FireMV|Intel.*\b(HD|UHD|GMA)\b|GeForce\s*(GT\s*)?\d{3}M?\b|GeForce\s*\d{4}\s*(GS|GT|GE)|Quadro\s*(NVS|[KPM]?\d{3}M?\b)|Mali|Adreno|PowerVR|VideoCore|Tegra|SwiftShader|llvmpipe|softpipe|Basic Render|Software/i.test(
        a,
      ),
  };
}
function zg(a, e = "#c1121f", t = "#fff", n = 2.6) {
  const r = document.createElement("canvas");
  ((r.width = 512), (r.height = 128));
  const s = r.getContext("2d");
  ((s.fillStyle = e),
    s.fillRect(0, 0, 512, 128),
    (s.strokeStyle = t),
    (s.lineWidth = 8),
    s.strokeRect(8, 8, 496, 112),
    (s.fillStyle = t),
    (s.textAlign = "center"),
    (s.textBaseline = "middle"));
  let i = 78;
  do s.font = `${i}px 'Bebas Neue', Arial`;
  while (s.measureText(a).width > 465 && (i -= 4) > 26);
  s.fillText(a, 256, 68);
  const l = new hC(r);
  return ((l.colorSpace = "srgb"), (l.anisotropy = 4), new x0(new bv(n, n / 4), new Lu({ map: l, side: Mv })));
}
