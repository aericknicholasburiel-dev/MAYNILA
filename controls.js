"use strict";


// Landmark tours share the jobs interface's street routing and minimap.
function kmInstallTour(game) {
  const hud = document.createElement("div");
  hud.id = "km-landmark-tour";
  hud.style.cssText = "position:fixed;left:50%;top:9%;transform:translateX(-50%);z-index:35;pointer-events:none;display:none;background:#11242de8;border:1px solid #e8c77a88;border-radius:9px;padding:8px 15px;color:#fff3d2;font:600 14px system-ui;box-shadow:0 3px 14px #0005;text-align:center";
  document.body.appendChild(hud);
  let tour = null, timer = 0, routeTimer = 0;
  const available = () => !game.paused && game.bk && game.bk.el("phone").hidden;
  function stop(message) {
    if (tour) game.bk.route = [];
    tour = null;
    if (message) game.bk.notify(message);
  }
  function destination(l) {
    let best = null, distance = Infinity;
    for (const edge of game.world.build_.graph.edges) {
      if (edge.type === "highway" || edge.type === "parkway") continue;
      const p = edge.poly.project(l);
      if (p.d < distance) { distance = p.d; best = { edge, s:p.s }; }
    }
    if (!best || distance > 55) return null;
    const edge = best.edge, s = Math.max(edge.trimA + 4, Math.min(edge.poly.length - edge.trimB - 4, best.s));
    const offset = edge.spec.half + Math.min(1.1, edge.spec.sidewalk * 0.5);
    const a = edge.poly.point(s, offset), b = edge.poly.point(s, -offset);
    const p = Math.hypot(a.x-l.x,a.z-l.z) < Math.hypot(b.x-l.x,b.z-l.z) ? a : b;
    return { x:p.x, z:p.z, name:l.name };
  }
  function toggle() {
    if (tour) { stop("Landmark tour ended."); return; }
    if (game.bk.active) { game.bk.notify("Finish or cancel your current trip first."); return; }
    const p = game.player, seen = new Set(), candidates = [];
    for (const l of game.world.build_.landmarks) {
      if (!l.name || seen.has(l.name) || l.icon === "🚶" || l.icon === "M") continue;
      seen.add(l.name);
      const d = Math.hypot(l.x-p.x,l.z-p.z);
      if (d >= 90 && d <= 900) candidates.push({l,d});
    }
    candidates.sort((a,b)=>a.d-b.d);
    const stops = [];
    for (const {l} of candidates) {
      const d = destination(l);
      if (d && stops.every(s=>Math.hypot(s.x-d.x,s.z-d.z)>120)) stops.push(d);
      if (stops.length === 3) break;
    }
    if (stops.length < 3) { game.bk.notify("Move to another district to find three tour stops."); return; }
    game.kmMap?.clear();
    tour = {stops,index:0}; routeTimer = 0;
    game.bk.notify("Landmark tour started. Follow the cyan route.");
  }
  function key(e) {
    if (e.code !== "KeyL" || e.repeat || !available()) return;
    e.preventDefault(); e.stopImmediatePropagation(); toggle();
  }
  window.addEventListener("keydown", key, true);
  function dispose() { window.removeEventListener("keydown",key,true); window.removeEventListener("pagehide",dispose); hud.remove(); }
  window.addEventListener("pagehide",dispose);
  return { toggle, end() { if (tour) stop("Landmark tour ended."); }, dispose, tick(dt) {
    if (game.disposed) return dispose();
    timer -= dt;
    if (timer > 0) return;
    timer = 0.18;
    hud.style.display = available() ? "block" : "none";
    if (!available()) return;
    if (!tour) { hud.textContent = "L · Landmark tour"; return; }
    if (game.bk.active) { stop("Tour ended for your current trip."); return; }
    const d = tour.stops[tour.index], p = game.player, distance = Math.hypot(d.x-p.x,d.z-p.z);
    routeTimer -= 0.18;
    if (routeTimer <= 0) { game.bk.route = game.bk.nav.line(p,d); routeTimer = 2; }
    if (distance < 14 && p.y < 2 && (!p.vehicle || Math.abs(p.vehicle.speed) < 2)) {
      game.bk.data.money += 150; tour.index++; routeTimer = 0;
      if (tour.index === 3) {
        game.bk.data.money += 200; game.bk.save(); stop("Tour complete! +₱200 bonus."); return;
      }
      game.bk.save(); game.bk.notify("Landmark visited! +₱150.");
      return;
    }
    hud.textContent = "TOUR " + (tour.index+1) + "/3 · " + d.name + " · " + Math.round(distance) + " m";
  }};
}

// The city map uses the same world coordinates and road graph as the minimap.
function kmCityMap(game) {
  let waypoint = null, routeTimer = 0, ownedRoute = null;
  let zoom = 1, cx = 0, cz = 0, canvas = null, status = null;
  function clear() {
    if (game.bk.route === ownedRoute) game.bk.route = [];
    waypoint = null; ownedRoute = null; routeTimer = 0;
  }
  function dimensions() {
    const w = canvas.clientWidth, h = canvas.clientHeight;
    return {w,h,scale:Math.min(w,h)/(2*He)*zoom};
  }
  function draw() {
    if (!canvas || !canvas.isConnected) return;
    const {w,h,scale} = dimensions();
    if (!w || !h || !scale) return;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.round(w*dpr); canvas.height = Math.round(h*dpr);
    const ctx = canvas.getContext("2d");
    ctx.setTransform(dpr,0,0,dpr,0,0);
    ctx.fillStyle="#172e35"; ctx.fillRect(0,0,w,h);
    const x = v=>w/2+(v-cx)*scale, z = v=>h/2+(v-cz)*scale;
    const image = game.world.minimap;
    if (image) ctx.drawImage(image,x(-He),z(-He),2*He*scale,2*He*scale);
    function line(points,color) {
      if (!points?.length) return;
      ctx.beginPath(); ctx.strokeStyle=color; ctx.lineWidth=3; ctx.lineJoin="round";
      points.forEach((p,i)=>i?ctx.lineTo(x(p.x),z(p.z)):ctx.moveTo(x(p.x),z(p.z))); ctx.stroke();
    }
    line(game.bk.route,"#25ddea");
    const p=game.player;
    function dot(q,r,color) {
      ctx.beginPath();ctx.arc(x(q.x),z(q.z),r,0,Math.PI*2);
      ctx.fillStyle=color;ctx.fill();ctx.strokeStyle="#152932";ctx.lineWidth=2;ctx.stroke();
    }
    if (waypoint) dot(waypoint,7,"#ffd075");
    dot(p,6,"#fff");
    if (status) status.textContent=waypoint?"Waypoint set · "+waypoint.name:"Click a road to set a waypoint.";
  }
  function clampCenter() {
    cx=Math.max(-He,Math.min(He,cx)); cz=Math.max(-He,Math.min(He,cz));
  }
  function changeZoom(factor) { zoom=Math.max(1,Math.min(16,zoom*factor)); if (zoom===1) cx=cz=0; draw(); }
  function mount(c,s) {
    canvas=c; status=s; draw();
    let drag=null;
    c.onpointerdown=e=>{drag={x:e.clientX,y:e.clientY,cx,cz,moved:false};c.setPointerCapture(e.pointerId);};
    c.onpointermove=e=>{
      if (!drag) return;
      const dx=e.clientX-drag.x,dy=e.clientY-drag.y;
      if (Math.hypot(dx,dy)>5) drag.moved=true;
      if (drag.moved) {const {scale}=dimensions();cx=drag.cx-dx/scale;cz=drag.cz-dy/scale;clampCenter();draw();}
    };
    c.onpointercancel=()=>{drag=null;};
    c.onpointerup=e=>{
      if (!drag) return;
      const moved=drag.moved;drag=null;
      if (moved) return;
      if (game.bk.active) {status.textContent="Finish or cancel your current trip first.";return;}
      const r=c.getBoundingClientRect(), {w,h,scale}=dimensions();
      const point={x:cx+(e.clientX-r.left-w/2)/scale,z:cz+(e.clientY-r.top-h/2)/scale};
      if (Math.abs(point.x)>He || Math.abs(point.z)>He) return;
      const hit=game.bk.nav.project(point,true);
      if (!hit || hit.d>70) {status.textContent="Select a road closer to the city streets.";return;}
      game.kmTour?.end();
      clear();
      const p=hit.e.poly.point(hit.s,hit.e.spec.lanes[0]||1.5);
      waypoint={x:p.x,z:p.z,name:hit.e.name||"City road"};routeTimer=0;tick(0);draw();
    };
    c.onwheel=e=>{e.preventDefault();changeZoom(e.deltaY<0?1.3:1/1.3);};
  }
  function tick(dt) {
    if (!waypoint) return;
    if (game.bk.active) {clear();return;}
    routeTimer-=dt;
    if (routeTimer>0) return;
    routeTimer=2;
    ownedRoute=game.bk.nav.line(game.player,waypoint);game.bk.route=ownedRoute;
    if (Math.hypot(game.player.x-waypoint.x,game.player.z-waypoint.z)<10) {
      clear();game.bk.notify("Waypoint reached.");
    }
  }
  function resize() { draw(); }
  window.addEventListener("resize",resize);
  return {mount,changeZoom,clear,tick,reset(){zoom=1;cx=cz=0;draw();},dispose(){window.removeEventListener("resize",resize);}};
}

function kmInstallFront(game) {
  const map = game.kmMap = kmCityMap(game);
  const root = document.createElement("div");
  root.id = "km-front";
  root.setAttribute("role", "dialog");
  root.setAttribute("aria-modal", "true");
  const launch = document.createElement("button");
  launch.id = "km-menu-launch";
  launch.textContent = "☰  Menu · Esc";
  launch.hidden = true;
  const fps = document.createElement("div");
  fps.id = "km-fps"; fps.hidden = true;
  document.body.append(root, launch, fps);
  let frames = 0, elapsed = 0;
  let page = "title", returnPage = "title", isOpen = true;
  const action = (id, label, primary=false) => '<button class="km-action '+(primary?'primary':'')+'" data-act="'+id+'"><span>'+label+'</span><span aria-hidden="true">›</span></button>';
  function select(key, label, options, fallback) {
    const current = key === "shadow" && !["off","high","ultra"].includes(Ai[key]) ? "high" : (Ai[key] ?? fallback);
    return '<label class="km-field"><span>'+label+'</span><select data-setting="'+key+'">'+options.map(
      ([v,n]) => '<option value="'+v+'" '+(String(current)===v?'selected':'')+'>'+n+'</option>').join('')+'</select></label>';
  }
  function range(key,label,min,max) {
    return '<label class="km-field"><span>'+label+' <output>'+Ai[key]+'</output></span><input data-setting="'+key+'" type="range" min="'+min+'" max="'+max+'" step="5" value="'+Ai[key]+'"></label>';
  }
  function check(key,label) {
    return '<label class="km-field"><span>'+label+'</span><input data-setting="'+key+'" type="checkbox" '+(Ai[key]?'checked':'')+'></label>';
  }
  function draw() {
    document.body.classList.toggle("km-menu-open", isOpen);
    root.hidden = !isOpen;
    launch.hidden = isOpen;
    if (!isOpen) return;
    if (page === "title" || page === "pause") {
      const title = page === "title";
      root.innerHTML = '<div class="km-top"><span class="km-mark">✦</span> METRO MANILA · OPEN WORLD</div>'+
        '<main class="km-body"><div class="km-kicker">'+(title?'Philippine street life':'Game paused')+'</div>'+
        '<h1>Kalye <span>Maynila</span></h1><p class="km-intro">Explore the streets, drive local transport and take on jobs across the city.</p>'+
        '<div class="km-actions">'+action("play",title?"Enter city":"Resume game",true)+
        (!title?action("jobs","Jobs &amp; phone")+action("map","City map")+action("tour","Toggle landmark tour"):'')+action("settings","Graphics &amp; settings")+
        action("controls","Controls")+'</div></main>'+
        '<footer class="km-foot"><span>BUHAY KALSADA</span><span>Full map · Optimized Edition</span></footer>';
    } else if (page === "map") {
      root.innerHTML = '<section class="km-panel km-map-panel"><div class="km-kicker">Navigation</div><h2>City map</h2>'+
        '<p id="km-map-status"></p><canvas id="km-map-canvas" aria-label="City map. Drag to pan and select a road to set a waypoint."></canvas>'+
        '<div class="km-panel-actions">'+action("zoom-in","Zoom +")+action("zoom-out","Zoom −")+action("map-reset","Overview")+
        action("map-clear","Clear")+action("back","Back")+'</div></section>';
      map.mount(root.querySelector("canvas"),root.querySelector("#km-map-status"));
    } else if (page === "settings") {
      root.innerHTML = '<section class="km-panel"><div class="km-kicker">Preferences</div><h2>Graphics &amp; settings</h2>'+
        '<p>Changes apply immediately except edge smoothing, which takes effect after reloading.</p>'+
        '<div class="km-section">Display</div>'+
        select("resolution","Render resolution",[["native","Native · device pixels"],["auto","Auto · preset"],["720","720p height"],["1080","1080p height"],["1440","1440p height"],["2160","2160p height"]],"native")+
        select("quality","Scene quality",[["auto","Auto · adaptive"],["low","Low"],["medium","Medium"],["high","High"]],"auto")+
        select("shadow","Dynamic shadows",[["off","Off"],["high","High · 2048"],["ultra","Ultra · 4096"]],"high")+
        select("smooth","Edge smoothing",[["auto","Auto"],["on","On"],["off","Off"]],"auto")+
        check("fps","Show frame rate")+
        '<div class="km-section">Audio &amp; input</div>'+range("volume","Master volume",0,100)+range("music","Radio volume",0,100)+range("sens","Mouse sensitivity",20,250)+check("invert","Invert camera Y")+
        '<div class="km-panel-actions">'+action("back","Back")+'</div></section>';
    } else {
      root.innerHTML = '<section class="km-panel"><div class="km-kicker">Field guide</div><h2>Controls</h2>'+
        '<div class="km-keys"><kbd>W A S D</kbd><span>Move / steer</span><kbd>Mouse</kbd><span>Look around</span>'+
        '<kbd>F</kbd><span>Enter or exit a nearby vehicle</span><kbd>J</kbd><span>Open jobs and phone</span>'+
        '<kbd>C</kbd><span>Cycle camera distance</span><kbd>G / T</kbd><span>Toggle rain / cycle time of day</span>'+
        '<kbd>R</kbd><span>Recover your position</span><kbd>M</kbd><span>Open city map</span><kbd>L</kbd><span>Start or end a landmark tour</span><kbd>Esc / P</kbd><span>Open this menu</span></div>'+
        '<div class="km-panel-actions">'+action("back","Back")+'</div></section>';
    }
    root.querySelector("button, select")?.focus({preventScroll:true});
  }
  function open(next) {
    isOpen = true; page = next;
    game.paused = true;
    game.input.release(); game.input.enabled = false;
    game.audio.suspend();
    if (document.pointerLockElement) document.exitPointerLock();
    draw();
  }
  function resume() {
    isOpen = false; page = "pause";
    game.paused = false;
    game.input.release(); game.input.enabled = true;
    game.audio.start();
    draw();
  }
  root.addEventListener("click", e => {
    const button = e.target.closest("[data-act]");
    if (!button) return;
    const a = button.dataset.act;
    if (a === "play") resume();
    else if (a === "settings" || a === "controls" || a === "map") { returnPage = page; open(a); }
    else if (a === "back") { if (returnPage === "game") resume(); else open(returnPage); }
    else if (a === "zoom-in") map.changeZoom(1.5);
    else if (a === "zoom-out") map.changeZoom(1/1.5);
    else if (a === "map-reset") map.reset();
    else if (a === "map-clear") { map.clear(); draw(); }
    else if (a === "jobs") { resume(); game.bk.togglePhone(); }
    else if (a === "tour") { resume(); game.kmTour?.toggle(); }
  });
  function change(e) {
    const el = e.target, key = el.dataset.setting;
    if (!key || !["resolution","quality","shadow","smooth","fps","volume","music","sens","invert"].includes(key)) return;
    Ai[key] = el.type === "checkbox" ? el.checked : el.type === "range" ? Number(el.value) : el.value;
    if (el.type === "range") el.parentElement.querySelector("output").textContent = el.value;
    kmSaveSettings();
    if (key === "quality") kmApplyQuality(game);
    else if (["resolution","shadow"].includes(key) && game.kmBase) game.kmApply(game.kmBase);
    if (game.audio.ctx && game.audio.master) game.audio.master.gain.value = game.audio.muted ? 0 : Rg();
  }
  root.addEventListener("input", e => { if (e.target.type === "range") change(e); });
  root.addEventListener("change", e => { if (e.target.type !== "range") change(e); });
  launch.onclick = () => open("pause");
  const keydown = e => {
    if (isOpen) {
      if (e.code === "Escape") {
        e.preventDefault(); e.stopImmediatePropagation();
        if (page === "settings" || page === "controls" || page === "map") {
          if (returnPage === "game") resume(); else open(returnPage);
        }
        else if (page === "pause") resume();
      } else if (e.code !== "Tab") {
        // Keep gameplay shortcuts out of the underlying game while editing settings.
        e.stopImmediatePropagation();
      }
    } else if ((e.code === "KeyG" || e.code === "KeyT") && !e.repeat && game.bk.el("phone").hidden && !game.ticketDesk) {
      e.preventDefault(); e.stopImmediatePropagation();
      if (e.code === "KeyG") {
        game.sky.raining = !game.sky.raining;
        game.bk.notify(game.sky.raining ? "Rain started." : "Rain stopped.");
      } else { game.sky.cycleTime(); game.bk.notify("Time of day changed."); }
    } else if (e.code === "KeyM" && !e.repeat && game.bk.el("phone").hidden && !game.ticketDesk) {
      e.preventDefault(); e.stopImmediatePropagation(); returnPage = "game"; open("map");
    } else if ((e.code === "KeyP" || e.code === "Escape") && !e.repeat &&
      game.bk.el("phone").hidden && !game.ticketDesk) {
      e.preventDefault(); e.stopImmediatePropagation(); open("pause");
    }
  };
  window.addEventListener("keydown", keydown, true);
  open("title");
  return { get isOpen() { return isOpen; }, tick(dt) {
    if (!isOpen) map.tick(Math.min(dt,0.05));
    fps.hidden = !Ai.fps || isOpen;
    if (fps.hidden) { frames = 0; elapsed = 0; return; }
    frames++; elapsed += Math.max(0,dt);
    if (elapsed >= 0.5) { fps.textContent = Math.round(frames/elapsed)+" FPS"; frames = 0; elapsed = 0; }
  }, dispose() {
    window.removeEventListener("keydown", keydown, true); document.body.classList.remove("km-menu-open");
    map.dispose(); root.remove(); launch.remove(); fps.remove();
  }};
}
function tC({ menu: a, onBuy: e, onClose: t }) {
  On.useEffect(() => {
    const r = (s) => {
      const i = Number(s.key);
      i >= 1 && i <= a.options.length ? e(a.options[i - 1].index) : (s.code === "Escape" || s.code === "KeyE") && t();
    };
    return (window.addEventListener("keydown", r), () => window.removeEventListener("keydown", r));
  }, [a, e, t]);
  const n = a.lineNo === 1 ? "#0b3d91" : "#5b21b6";
  return be.jsx("div", {
    className: "absolute inset-0 flex items-center justify-center bg-black/45 p-3",
    children: be.jsxs("div", {
      className: "anim-rise max-h-full w-full max-w-xl overflow-y-auto rounded-xl border-4 border-[#c9d0d4] bg-[#0f1a2b] shadow-2xl",
      role: "dialog",
      "aria-label": "Ticket booth",
      children: [
        be.jsxs("div", {
          className: "flex items-center justify-between gap-3 border-b-4 border-[#ffc400] px-4 py-3",
          style: { background: n },
          children: [
            be.jsxs("div", {
              children: [
                be.jsx("div", {
                  className: "font-gta text-3xl leading-none tracking-widest text-[#ffc400]",
                  children: "BILIHAN NG TICKET",
                }),
                be.jsxs("div", {
                  className: "mt-1 font-hud text-lg leading-none text-white/90",
                  children: ["LRT ", a.lineNo, " · ", a.station],
                }),
              ],
            }),
            be.jsxs("div", {
              className: "text-right font-gta text-2xl leading-none tracking-wide text-[#9be07a]",
              children: ["₱", a.money],
            }),
          ],
        }),
        be.jsx("p", { className: "px-4 pt-3 font-hud text-xl text-white", children: "“Saan po kayo?” Choose where you are going." }),
        be.jsx("div", {
          className: "grid gap-2 p-4",
          children: a.options.map((r, s) =>
            be.jsxs(
              "button",
              {
                onClick: () => e(r.index),
                disabled: a.money < r.fare,
                className:
                  "flex cursor-pointer items-center gap-3 rounded-md bg-white/10 px-3 py-2 text-left text-white transition hover:bg-[#ffc400] hover:text-black disabled:cursor-not-allowed disabled:opacity-40",
                children: [
                  be.jsx("kbd", { className: "min-w-8 rounded bg-black/40 text-center font-gta text-xl text-[#ffc400]", children: s + 1 }),
                  be.jsx("span", { className: "flex-1 font-gta text-2xl leading-none tracking-wide", children: r.name }),
                  be.jsxs("span", {
                    className: "font-hud text-lg leading-none opacity-80",
                    children: ["Platform ", r.platform, " · ", r.stops, " ", r.stops === 1 ? "stop" : "stops"],
                  }),
                  be.jsxs("span", { className: "w-14 text-right font-gta text-2xl leading-none", children: ["₱", r.fare] }),
                ],
              },
              r.index,
            ),
          ),
        }),
        be.jsx("button", {
          onClick: t,
          className:
            "w-full cursor-pointer bg-black/40 py-2 font-gta text-xl tracking-widest text-white/80 hover:bg-black/70 hover:text-white",
          children: "CANCEL (ESC)",
        }),
      ],
    }),
  });
}
function Jl({ game: a, code: e, label: t, className: n }) {
  const r = () => a.touchButton(e, !1);
  return be.jsx("button", {
    onPointerDown: (s) => {
      (s.preventDefault(), a.touchButton(e, !0));
    },
    onPointerUp: r,
    onPointerLeave: r,
    onPointerCancel: r,
    className: pr(
      "touch-none select-none rounded-full border-2 border-white/40 bg-black/45 font-gta text-lg tracking-wide text-white active:bg-white/30",
      n,
    ),
    children: t,
  });
}
function aC({ game: a }) {
  const e = On.useRef(null),
    [t, n] = On.useState({ x: 0, y: 0 }),
    r = On.useRef(null),
    s = (l) => {
      if (r.current !== l.pointerId || !e.current) return;
      const u = e.current.getBoundingClientRect();
      let c = (l.clientX - (u.left + u.width / 2)) / (u.width / 2),
        f = (l.clientY - (u.top + u.height / 2)) / (u.height / 2);
      const d = Math.hypot(c, f);
      (d > 1 && ((c /= d), (f /= d)), n({ x: c, y: f }), a.joystick(c, -f));
    },
    i = () => {
      ((r.current = null), n({ x: 0, y: 0 }), a.joystick(0, 0));
    };
  return be.jsxs("div", {
    className: "pointer-events-none absolute inset-0",
    children: [
      be.jsx("div", {
        ref: e,
        onPointerDown: (l) => {
          ((r.current = l.pointerId), l.currentTarget.setPointerCapture(l.pointerId), s(l));
        },
        onPointerMove: s,
        onPointerUp: i,
        onPointerCancel: i,
        className: "pointer-events-auto absolute bottom-6 left-6 h-32 w-32 touch-none rounded-full border-2 border-white/35 bg-black/30",
        children: be.jsx("div", {
          className: "absolute left-1/2 top-1/2 h-14 w-14 rounded-full bg-white/60",
          style: { transform: `translate(calc(-50% + ${t.x * 40}px), calc(-50% + ${t.y * 40}px))` },
        }),
      }),
      be.jsxs("div", {
        className: "pointer-events-auto absolute bottom-5 right-4 grid grid-cols-3 gap-2.5",
        children: [
          be.jsx(Jl, { game: a, code: "KeyH", label: "HORN", className: "h-14 w-14" }),
          be.jsx(Jl, { game: a, code: "KeyE", label: "E", className: "h-14 w-14" }),
          be.jsx(Jl, { game: a, code: "KeyF", label: "F", className: "h-14 w-14 bg-[#ffd23f]/40" }),
          be.jsx(Jl, { game: a, code: "KeyM", label: "MAP", className: "h-14 w-14" }),
          be.jsx(Jl, { game: a, code: "ShiftLeft", label: "RUN", className: "h-14 w-14" }),
          be.jsx(Jl, { game: a, code: "Space", label: "JUMP", className: "h-14 w-14" }),
        ],
      }),
      be.jsxs("div", {
        className: "pointer-events-auto absolute bottom-[9.5rem] right-4 flex gap-2",
        children: [
          be.jsx(Jl, { game: a, code: "Escape", label: "II", className: "h-11 w-11 text-sm" }),
          be.jsx(Jl, { game: a, code: "KeyV", label: "TEL", className: "h-11 w-11 text-sm" }),
          be.jsx(Jl, { game: a, code: "KeyJ", label: "JOB", className: "h-11 w-11 text-sm" }),
          be.jsx(Jl, { game: a, code: "KeyR", label: "RAD", className: "h-11 w-11 text-sm" }),
          be.jsx(Jl, { game: a, code: "KeyC", label: "CAM", className: "h-11 w-11 text-sm" }),
        ],
      }),
    ],
  });
}
function rC() {
  const a = On.useRef(null);
  const [s, i] = On.useState({ label: "Starting the engine\u2026", p: 0 });
  const [l, u] = On.useState("loading");
  const [n, r] = On.useState(null);
  const [hidden, setHidden] = On.useState(!1);
  const [speed, setSpeed] = On.useState(70);
  On.useEffect(() => {
    let v = !0, _;
    try {
      _ = new yg(a.current, () => {});
    } catch (S) {
      (console.error(S), u("error"));
      return;
    }
    r(_);
    _.init((L, R) => v && i({ label: L, p: R }))
      .then(() => v && u("env"))
      .catch((S) => { v && (console.error(S), u("error")); });
    const onKey = (ev) => { if (ev.code === "KeyH") setHidden((h) => !h); };
    window.addEventListener("keydown", onKey);
    return () => { (v = !1), window.removeEventListener("keydown", onKey), _.dispose(); };
  }, []);
  const onReset = () => n && n.resetCamera();
  const onToggleHide = () => setHidden((h) => !h);
  const onSpeed = (e) => { setSpeed(e); n && n.setFlySpeed(e); };
  const btn = () => ({ cursor: "pointer", border: "1px solid rgba(255,255,255,0.25)", background: "rgba(255,255,255,0.08)", color: "#fff", borderRadius: "7px", padding: "6px 10px", fontSize: "12px" });
  return be.jsxs("div", {
    style: { position: "fixed", inset: 0, overflow: "hidden", background: "#0b0d12", fontFamily: "system-ui, -apple-system, Segoe UI, Roboto, sans-serif" },
    children: [
      be.jsx("div", { ref: a, style: { position: "absolute", top: 0, left: 0, width: "100%", height: "100%" } }),
      l === "loading" && be.jsxs("div", {
        style: { position: "absolute", inset: 0, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", color: "#e8eef7", gap: "14px" },
        children: [
          be.jsx("div", { style: { fontSize: "22px", letterSpacing: "2px", opacity: 0.9 }, children: s.label }),
          be.jsx("div", { style: { width: "280px", height: "6px", background: "rgba(255,255,255,0.15)", borderRadius: "3px", overflow: "hidden" }, children: be.jsx("div", { style: { width: Math.round(s.p * 100) + "%", height: "100%", background: "#7fd1ff" } }) }),
        ],
      }),
      l === "error" && be.jsx("div", { style: { position: "absolute", inset: 0, display: "flex", alignItems: "center", justifyContent: "center", padding: "32px", textAlign: "center", fontSize: "20px", color: "#fff" }, children: "Sorry \u2014 this browser could not start the 3D city. Please enable WebGL (hardware acceleration) and reload." }),
      false && !hidden && be.jsxs("div", {
        style: { position: "absolute", left: "14px", bottom: "14px", maxWidth: "360px", padding: "14px 16px", background: "rgba(10,14,20,0.72)", color: "#dce6f2", fontSize: "13px", lineHeight: "1.5", borderRadius: "10px", backdropFilter: "blur(6px)" },
        children: [
          be.jsx("div", { style: { fontWeight: 700, fontSize: "14px", marginBottom: "6px", color: "#fff" }, children: "Kalye Maynila \u2014 Environment Inspector" }),
          be.jsx("div", { style: { opacity: 0.85 }, children: "WASD move \u00b7 E/Q up\u00b7down \u00b7 Shift boost \u00b7 Ctrl slow \u00b7 Mouse look (click to lock) \u00b7 Wheel speed \u00b7 R reset view \u00b7 H hide UI" }),
          be.jsx("div", { style: { display: "flex", alignItems: "center", gap: "8px", marginTop: "10px" }, children: [
            be.jsx("button", { onClick: onReset, style: btn(), children: "Reset view" }),
            be.jsx("button", { onClick: onToggleHide, style: btn(), children: "Hide (H)" }),
          ] }),
          be.jsx("label", { style: { display: "flex", alignItems: "center", gap: "8px", marginTop: "10px" }, children: [
            be.jsx("span", { children: "Speed" }),
            be.jsx("input", { type: "range", min: 5, max: 600, value: speed, onChange: (e) => onSpeed(Number(e.target.value)), style: { flex: 1 } }),
            be.jsx("span", { style: { width: "44px", textAlign: "right" }, children: Math.round(speed) }),
          ] }),
        ],
      }),
      false && hidden && be.jsx("button", { onClick: onToggleHide, style: { ...btn(), position: "absolute", left: "14px", bottom: "14px" }, children: "Show UI (H)" }),
    ],
  });
}
