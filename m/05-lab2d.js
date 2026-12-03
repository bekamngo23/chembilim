/* LAB2D-BEGIN */
/* chembilim · Зертхана «Реакциялар» (2D) — анимациялық ыдыс және толық ақпарат (V206)
   Химиялық есептеу өзгермейді (evalTube); тек көрсету жаңарады:
   шыны ыдыс, құю/тамшы, түстің біртіндеп ауысуы, тұнбаның түзіліп шөгуі (лайлану → тұнба қабаты),
   еру, газ көпіршіктері, спирт шамы мен бу; «Не болып жатыр?» панелі (теңдеу, бақылау, зат, неге). */
(function boot(n) {
  if (window.LAB2D) return;
  if (typeof window.vesselSVG !== "function") { if ((n || 0) < 200) setTimeout(function () { boot((n || 0) + 1); }, 50); return; }
  window.LAB2D = 1;
  try { var st0 = document.createElement("style"); st0.textContent = ".lv2{display:flex;justify-content:center}.lv2c{width:min(100%,290px);height:auto;aspect-ratio:480/680;display:block}.lv2i{margin-top:12px;display:flex;flex-direction:column;gap:8px;text-align:left}.lv2h{font-size:12px;font-weight:700;letter-spacing:.04em;text-transform:uppercase;color:var(--ink3,#6b7b85)}.lv2ions{display:flex;flex-wrap:wrap;gap:6px}.lv2ions span{padding:4px 9px;border-radius:999px;background:var(--surface2,rgba(127,127,127,.12));font-size:13px;font-weight:600}.lv2ions small{font-weight:500;opacity:.7}.lv2ions .hot{background:#ffe3c2;color:#7a3d00}.lv2r{padding:10px 12px;border-radius:12px;background:var(--surface2,rgba(127,127,127,.08));border:1px solid var(--line,rgba(127,127,127,.18))}.lv2q{display:flex;gap:8px;align-items:baseline;font-size:15px}.lv2ic{flex:none;width:22px;height:22px;border-radius:50%;display:inline-grid;place-items:center;background:var(--pa,#0f766e);color:var(--on-pa,#fff);font-size:13px;font-weight:700}.lv2o{margin:4px 0 0 30px;font-size:14px}.lv2p{display:flex;align-items:center;gap:6px;margin-top:4px;font-size:13px}.lv2sw{width:16px;height:16px;border-radius:4px;border:1px solid rgba(0,0,0,.2);display:inline-block}.lv2r details{margin:6px 0 0 30px;font-size:13.5px}.lv2r summary,.lv2lg summary{cursor:pointer;font-weight:600;color:var(--pa,#0f766e);min-height:28px}.lv2e,.lv2n{font-size:14px;margin:0;color:var(--ink2,#41505a)}.lv2lg ol{margin:6px 0 0;padding-left:20px;font-size:13.5px}.lab2 .lv2 ~ * #lg,.bn:has(.lv2i) #lg{display:none}"; document.head.appendChild(st0); } catch (e) {}
  var RED = false; try { RED = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches; } catch (e) {}
  var ST = new WeakMap(), PW = "#f4f4f2";
  var SHAPE = {
    tube: { p: "M40 18v120a20 20 0 0 0 40 0V18", top: 18, bot: 158, x0: 40, x1: 80, rim: [34, 86] },
    flask: { p: "M50 18h20v38l34 86c3 9-3 18-13 18H29c-10 0-16-9-13-18l34-86z", top: 18, bot: 160, x0: 16, x1: 104, rim: [44, 76] },
    beaker: { p: "M24 26v128a8 8 0 0 0 8 8h56a8 8 0 0 0 8-8V26", top: 26, bot: 162, x0: 24, x1: 96, rim: [20, 100] }
  };
  function hex(c) { c = String(c || "#cfe6f2").trim(); if (c[0] !== "#") { var m = c.match(/rgba?\(\s*([\d.]+)[ ,]+([\d.]+)[ ,]+([\d.]+)/); return m ? [+m[1], +m[2], +m[3]] : [207, 230, 242]; } if (c.length === 4) c = "#" + c[1] + c[1] + c[2] + c[2] + c[3] + c[3]; var n = parseInt(c.slice(1, 7), 16); return [n >> 16 & 255, n >> 8 & 255, n & 255]; }
  function mix(a, b, k) { return [a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k, a[2] + (b[2] - a[2]) * k]; }
  function rgba(c, a) { return "rgba(" + (c[0] | 0) + "," + (c[1] | 0) + "," + (c[2] | 0) + "," + a.toFixed(3) + ")"; }
  function rnd(i) { var x = Math.sin(i * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); }
  function f(s) { try { return window.fmt ? window.fmt(s) : String(s); } catch (e) { return String(s); } }
  function E(s) { return String(s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }
  var WATER = [214, 236, 246];
  var NAMES = {
    Ag: "күміс", Pb: "қорғасын", Ba: "барий", Ca: "кальций", Mg: "магний", Zn: "мырыш", Al: "алюминий", Cr: "хром(III)", Mn: "марганец(II)", Fe2: "темір(II)", Fe3: "темір(III)", Ni: "никель", Cu: "мыс(II)", NH4: "аммоний", Na: "натрий", K: "калий"
  };
  var WHY = {
    ppt: "Ерітінділер араласқанда иондар кездесіп, суда нашар еритін қосылыс түзеді. Ол алдымен ерітіндіні лайландырады, сосын ұсақ бөлшектер біріктіріліп, түбіне шөгеді.",
    gas: "Реакция өнімі — газ. Ол суда аз ериді, сондықтан көпіршік болып ерітіндіден бөлініп шығады.",
    amph: "Амфотерлі гидроксид артық сілтімен еритін гидроксокомплекс түзеді — тұнба жоғалады.",
    amm: "Аммиак металл ионымен еритін аммиакат-комплекс түзеді, сондықтан тұнба ериді және ерітінді түсі өзгеруі мүмкін.",
    agdis: "Күміс галогениді аммиакта [Ag(NH₃)₂]⁺ комплексін түзіп ериді.",
    acidDiss: "Қышқыл гидроксидті бейтараптайды (H⁺ + OH⁻ → H₂O), сондықтан тұнба еріп кетеді.",
    sol: "Тұнба түзілмейді, бірақ ион реактивпен түсті комплекс береді — сапалық реакцияда осы түс белгі болады.",
    pbiHot: "PbI₂ ыстық суда жақсы ериді; ерітінді суыса, алтын түсті қабыршақтар болып қайта бөлінеді («алтын жаңбыр»)."
  };

  /* --- ыдыс күйі: ағымдағы көрініс (анимацияланады) --- */
  function state(t) {
    var s = ST.get(t); if (!s) { s = { lvl: 0, col: WATER.slice(), ppt: {}, bub: [], drops: [], stream: 0, streamCol: WATER, splash: [], prev: null, steam: [], t: 0, canvas: null, raf: 0, ev: null, tube: t }; ST.set(t, s); }
    return s;
  }
  function snap(t) { return { n: t.n, cats: t.cats.slice(), ans: t.ans.slice(), H: t.Hs, OH: t.OHs, NH3: t.NH3s, sp: Object.keys(t.sp || {}).filter(function (k) { return t.sp[k]; }), vessel: t.vessel }; }
  function addedColor(t, pv) {
    try {
      var c = t.cats.filter(function (x) { return pv.cats.indexOf(x) < 0; })[0];
      if (c && window.CATCOL && CATCOL[c]) return hex(CATCOL[c]);
      if (t.OHs + t.NH3s > pv.OH + pv.NH3) return [205, 215, 244];
      if (t.Hs > pv.H) return [244, 215, 215];
    } catch (e) {}
    return [226, 238, 244];
  }

  /* --- жаңа vesselSVG: canvas + жоғарыдағы күйге сәйкес анимация --- */
  window.vesselSVG = function (t, ev) {
    var s = state(t), sh = SHAPE[t.vessel] || SHAPE.tube, pv = s.prev;
    var lvlT = t.n ? Math.min(.85, .3 + .06 * t.n) : 0;
    if (!pv || pv.vessel !== t.vessel || (t.n === 0 && pv.n > 0)) { s.ppt = {}; s.bub = []; s.drops = []; s.stream = 0; if (!t.n) { s.lvl = 0; s.col = WATER.slice(); } }
    var poured = pv && t.n > pv.n;
    if (poured && !RED) { var big = pv.n === 0 || (t.OHs + t.NH3s + t.Hs) - (pv.OH + pv.NH3 + pv.H) >= 3 || t.cats.length > pv.cats.length; s.streamCol = addedColor(t, pv); if (big) s.stream = .9; else for (var d = 0; d < 3; d++) s.drops.push({ y: -6 - d * 14, v: 0, k: d }); }
    /* тұнбалар: жаңасы түзіледі, жоғалғаны ериді */
    var keys = {}; (ev.ppt || []).forEach(function (p, i) {
      keys[p.key] = 1; var q = s.ppt[p.key];
      if (!q) { q = s.ppt[p.key] = { col: hex(p.col), h: RED ? 1 : 0, sus: RED ? 0 : 1, parts: [], dying: 0, i: i, name: p.name, f: p.f }; if (!RED) for (var k = 0; k < 110; k++) q.parts.push({ x: rnd(k * 3.7 + i) , y: rnd(k * 9.1 + i * 2), v: 5 + rnd(k + 17) * 12, a: 0, r: .7 + rnd(k * 2.3) * 1.3, d: rnd(k + 5) * 6.28 }); }
      q.dying = 0; q.i = i;
    });
    Object.keys(s.ppt).forEach(function (k) { if (!keys[k]) s.ppt[k].dying = s.ppt[k].dying || .001; });
    s.ev = ev; s.lvlT = lvlT; s.colT = ev.liq ? hex(ev.liq) : WATER; s.hot = !!t.hot; s.gas = (ev.gas || []).slice(); s.sh = sh; s.prev = snap(t);
    if (RED) { s.lvl = lvlT; s.col = s.colT.slice(); }
    if (poured && s.gas.length && !RED) for (var b = 0; b < 14; b++) s.bub.push(newBub(s, true));
    setTimeout(function () { attach(s); info(t, ev, s); }, 0);
    return '<canvas class="lv2c" width="480" height="680" role="img" aria-label="Реакция ыдысы: ' + E(descr(ev, t)) + '"></canvas>';
  };
  function descr(ev, t) {
    if (!t.n) return "бос";
    var a = []; (ev.ppt || []).forEach(function (p) { a.push(p.name + " тұнба"); }); (ev.gas || []).forEach(function (g) { a.push(g + " газы бөлінеді"); });
    return a.length ? a.join(", ") : "ерітінді";
  }
  function newBub(s, burst) { var sh = s.sh; return { x: sh.x0 + 6 + Math.random() * (sh.x1 - sh.x0 - 12), y: sh.bot - 6 - Math.random() * (burst ? 20 : 4), r: .8 + Math.random() * 2.2, v: 14 + Math.random() * 20, w: Math.random() * 6.28 }; }

  function attach(s) {
    var c = document.querySelector("#vz canvas.lv2c"); if (!c) return;
    s.canvas = c; c.parentNode.classList.add("lv2");
    if (!s.raf) { s.last = performance.now(); s.raf = requestAnimationFrame(function loop(now) { if (!s.canvas || !s.canvas.isConnected) { var c2 = document.querySelector("#vz canvas.lv2c"); if (c2 && ST.get(s.tube) === s) s.canvas = c2; else { s.raf = 0; return; } } var dt = Math.min(.05, (now - s.last) / 1000); s.last = now; step(s, dt); draw(s); s.raf = requestAnimationFrame(loop); }); }
    else draw(s);
  }

  function step(s, dt) {
    s.t += dt; var sh = s.sh;
    /* деңгей мен түс біртіндеп */
    s.lvl += (s.lvlT - s.lvl) * Math.min(1, dt * (s.stream > 0 ? 2.2 : 3.5));
    var k = Math.min(1, dt * .9); s.col = mix(s.col, s.colT, k);
    if (s.stream > 0) s.stream -= dt;
    s.drops.forEach(function (d) { d.v += 260 * dt; d.y += d.v * dt; }); var surf = liqY(s);
    s.drops = s.drops.filter(function (d) { if (d.y >= surf) { s.splash.push({ x: 60 + (d.k - 1) * 3, y: surf, t: 0 }); return false; } return true; });
    s.splash.forEach(function (p) { p.t += dt; }); s.splash = s.splash.filter(function (p) { return p.t < .6; });
    /* тұнба: лайлану → шөгу → қабат */
    var keys = Object.keys(s.ppt), layer = 0;
    keys.sort(function (a, b) { return s.ppt[a].i - s.ppt[b].i; }).forEach(function (key) {
      var q = s.ppt[key];
      if (q.dying) { q.dying += dt; q.h = Math.max(0, q.h - dt * 1.2); q.sus = Math.max(0, q.sus - dt); if (q.dying > 1.2) { delete s.ppt[key]; return; } }
      var top = sh.bot - 3 - layer, settled = 0;
      q.parts.forEach(function (p) {
        if (p.a < 1) p.a = Math.min(1, p.a + dt * 1.6);
        var py = surf + 4 + p.y * (top - surf - 6);
        if (p.y < 1 && s.t > .25) { p.y = Math.min(1, p.y + p.v * dt / Math.max(20, top - surf)); p.d += dt * 2; }
        else settled++;
        p.py = py;
      });
      if (q.parts.length) { var fr = settled / q.parts.length; q.sus = q.dying ? q.sus : 1 - fr; q.h = Math.max(q.h, q.dying ? 0 : fr); }
      q.top = top; layer += 11 * q.h;
    });
    /* газ көпіршіктері */
    if (s.gas.length && !RED && s.t % .08 < dt && s.bub.length < 40) s.bub.push(newBub(s));
    s.bub.forEach(function (b) { b.y -= b.v * dt; b.w += dt * 6; b.r = Math.min(3.4, b.r + dt * .6); });
    s.bub = s.bub.filter(function (b) { return b.y > surf + 1; });
    /* бу (қыздырғанда) */
    if (s.hot && s.lvl > .05 && !RED && s.t % .12 < dt && s.steam.length < 26) s.steam.push({ x: 60 + (Math.random() - .5) * 14, y: sh.top - 2, t: 0, s: Math.random() });
    s.steam.forEach(function (p) { p.t += dt; p.y -= dt * 22; p.x += Math.sin(p.t * 2 + p.s * 6) * dt * 6; }); s.steam = s.steam.filter(function (p) { return p.t < 2.2; });
  }
  function liqY(s) { var sh = s.sh; return sh.bot - (sh.bot - sh.top) * s.lvl; }

  function draw(s) {
    var c = s.canvas; if (!c) return; var g = c.getContext("2d"), W = c.width, H = c.height, sc = Math.min(W / 120, H / 238) * .94, ox = (W - 120 * sc) / 2, oy = 40 * sc;
    var cs = getComputedStyle(c), ink = (cs.getPropertyValue("--ink2") || "#41505a").trim() || "#41505a", dark = matchMedia && matchMedia("(prefers-color-scheme: dark)").matches && document.documentElement.getAttribute("data-theme") !== "light";
    g.setTransform(1, 0, 0, 1, 0, 0); g.clearRect(0, 0, W, H); g.setTransform(sc, 0, 0, sc, ox, oy);
    var sh = s.sh, P = new Path2D(sh.p), Pz = new Path2D(sh.p + "z"), y = liqY(s);
    /* көлеңке */
    g.save(); g.fillStyle = "rgba(0,0,0,.10)"; g.beginPath(); g.ellipse(60, sh.bot + 30, (sh.x1 - sh.x0) / 2 + 8, 4, 0, 0, 6.283); g.fill(); g.restore();
    /* спирт шамы */
    if (s.hot) burner(g, s, sh);
    /* шыны ішкі фоны */
    g.save(); g.clip(Pz); var gl = g.createLinearGradient(sh.x0, 0, sh.x1, 0); gl.addColorStop(0, "rgba(255,255,255,.18)"); gl.addColorStop(.5, "rgba(255,255,255,.04)"); gl.addColorStop(1, "rgba(255,255,255,.14)"); g.fillStyle = gl; g.fillRect(0, 0, 120, 200);
    if (s.lvl > .01) {
      /* сұйық: градиент + менискус + толқын */
      var turb = 0, tc = null; Object.keys(s.ppt).forEach(function (k) { var q = s.ppt[k]; if (q.sus > turb) { turb = q.sus; tc = q.col; } });
      var base = s.col, deep = mix(base, [40, 60, 80], .18), lg = g.createLinearGradient(0, y, 0, sh.bot); lg.addColorStop(0, rgba(mix(base, [255, 255, 255], .25), .9)); lg.addColorStop(1, rgba(deep, .96));
      g.fillStyle = lg; g.beginPath(); var wv = RED ? 0 : .6;
      g.moveTo(-5, y + 2); for (var x = -5; x <= 125; x += 4) g.lineTo(x, y + Math.sin(x * .12 + s.t * 2.4) * wv + (x < sh.x0 + 6 || x > sh.x1 - 6 ? -1.6 : 0)); g.lineTo(125, 210); g.lineTo(-5, 210); g.closePath(); g.fill();
      if (turb > .02 && tc) { g.fillStyle = rgba(tc, Math.min(.75, turb * .7)); g.fillRect(0, y, 120, sh.bot - y + 10); }
      /* тұнба қабаттары */
      Object.keys(s.ppt).forEach(function (k) { var q = s.ppt[k]; if (q.h <= 0) return; var hh = 11 * q.h, top = q.top - hh + 3; var pg = g.createLinearGradient(0, top, 0, top + hh); pg.addColorStop(0, rgba(mix(q.col, [255, 255, 255], .12), .9)); pg.addColorStop(1, rgba(mix(q.col, [0, 0, 0], .12), 1)); g.fillStyle = pg; g.beginPath(); g.moveTo(0, top + 1.5); for (var x2 = 0; x2 <= 120; x2 += 6) g.lineTo(x2, top + Math.sin(x2 * .5 + q.i) * .8); g.lineTo(120, 210); g.lineTo(0, 210); g.closePath(); g.fill(); });
      /* шөгіп жатқан бөлшектер */
      Object.keys(s.ppt).forEach(function (k) { var q = s.ppt[k]; if (!q.parts.length) return; var fade = q.dying ? Math.max(0, 1 - q.dying) : 1; q.parts.forEach(function (p) { if (p.y >= 1 || p.py == null) return; var px = sh.x0 + 3 + p.x * (sh.x1 - sh.x0 - 6) + Math.sin(p.d) * 1.2; g.fillStyle = rgba(q.col, .85 * p.a * fade); g.beginPath(); g.arc(px, p.py, p.r, 0, 6.283); g.fill(); }); });
      /* көпіршіктер */
      g.lineWidth = .7; s.bub.forEach(function (b) { g.strokeStyle = "rgba(255,255,255,.95)"; g.fillStyle = "rgba(255,255,255,.18)"; g.beginPath(); g.arc(b.x + Math.sin(b.w) * 1.2, b.y, b.r, 0, 6.283); g.fill(); g.stroke(); });
      /* шашырау */
      s.splash.forEach(function (p) { var k2 = p.t / .6; g.strokeStyle = "rgba(255,255,255," + (.8 * (1 - k2)).toFixed(2) + ")"; g.lineWidth = .8; g.beginPath(); g.ellipse(p.x, p.y + .5, 2 + k2 * 10, .8 + k2 * 1.5, 0, 0, 6.283); g.stroke(); });
      /* бет жарқылы */
      g.strokeStyle = "rgba(255,255,255,.65)"; g.lineWidth = .8; g.beginPath(); g.moveTo(sh.x0 + 3, y - .6); g.quadraticCurveTo(60, y + 1.4, sh.x1 - 3, y - .6); g.stroke();
    }
    g.restore();
    /* құйылып жатқан ағын / тамшылар */
    if (s.stream > 0) { var a = Math.min(1, s.stream * 3); g.strokeStyle = rgba(s.streamCol, .9 * a); g.lineWidth = 2.4; g.lineCap = "round"; g.beginPath(); g.moveTo(60, -10); g.bezierCurveTo(61, sh.top, 59, y - 20, 60, y); g.stroke(); dropper(g, s.streamCol, a, true); }
    if (s.drops.length) { dropper(g, s.streamCol, 1, false); s.drops.forEach(function (d) { g.fillStyle = rgba(s.streamCol, .95); g.beginPath(); g.ellipse(60, d.y, 1.6, 2.4, 0, 0, 6.283); g.fill(); }); }
    /* шыны: қабырға, жиек, жарқыл */
    g.lineJoin = g.lineCap = "round";
    g.strokeStyle = dark ? "rgba(225,235,245,.75)" : ink; g.lineWidth = 2.6; g.stroke(P);
    g.strokeStyle = "rgba(255,255,255,.55)"; g.lineWidth = 1.2; g.save(); g.clip(Pz); g.beginPath(); g.moveTo(sh.x0 + 4.5, sh.top + 8); g.lineTo(sh.x0 + 4.5, sh.bot - 18); g.stroke(); g.restore();
    g.strokeStyle = dark ? "rgba(225,235,245,.8)" : ink; g.lineWidth = 3.4; g.beginPath(); g.moveTo(sh.rim[0], sh.top); g.lineTo(sh.rim[1], sh.top); g.stroke();
    if (s.tube.vessel === "beaker") { g.lineWidth = .8; g.strokeStyle = dark ? "rgba(225,235,245,.5)" : "rgba(60,75,85,.55)"; for (var m = 1; m < 6; m++) { var yy = sh.bot - m * 22; g.beginPath(); g.moveTo(sh.x1 - 12, yy); g.lineTo(sh.x1 - 4, yy); g.stroke(); } }
    /* бу */
    s.steam.forEach(function (p) { var k3 = p.t / 2.2, r = 3 + k3 * 9; var rg = g.createRadialGradient(p.x, p.y, 0, p.x, p.y, r); rg.addColorStop(0, "rgba(255,255,255," + (.35 * (1 - k3)).toFixed(3) + ")"); rg.addColorStop(1, "rgba(255,255,255,0)"); g.fillStyle = rg; g.beginPath(); g.arc(p.x, p.y, r, 0, 6.283); g.fill(); });
  }
  function dropper(g, col, a, bottle) {
    g.save(); g.globalAlpha = a; g.translate(60, -2);
    if (bottle) { g.rotate(-.5); g.fillStyle = "rgba(240,244,248,.95)"; g.strokeStyle = "rgba(70,85,95,.8)"; g.lineWidth = 1; g.beginPath(); g.roundRect ? g.roundRect(-8, -30, 16, 26, 3) : g.rect(-8, -30, 16, 26); g.fill(); g.stroke(); g.fillStyle = rgba(col, .9); g.fillRect(-7, -16, 14, 11); }
    else { g.fillStyle = "rgba(240,244,248,.95)"; g.strokeStyle = "rgba(70,85,95,.8)"; g.lineWidth = 1; g.beginPath(); g.rect(-2.5, -22, 5, 20); g.fill(); g.stroke(); g.fillStyle = "#c0392b"; g.beginPath(); g.ellipse(0, -25, 4, 5, 0, 0, 6.283); g.fill(); }
    g.restore();
  }
  function burner(g, s, sh) {
    var by = sh.bot + 30, t = s.t;
    g.fillStyle = "rgba(205,225,235,.85)"; g.strokeStyle = "rgba(70,85,95,.8)"; g.lineWidth = 1; g.beginPath(); g.ellipse(60, by - 2, 16, 4, 0, 0, 6.283); g.fill(); g.stroke();
    g.beginPath(); g.moveTo(46, by - 2); g.quadraticCurveTo(44, by - 16, 54, by - 18); g.lineTo(66, by - 18); g.quadraticCurveTo(76, by - 16, 74, by - 2); g.fill(); g.stroke();
    g.fillStyle = "#777"; g.fillRect(57, by - 23, 6, 5);
    var fh = 16 + Math.sin(t * 19) * 1.6 + Math.sin(t * 7.3) * 1.2, fy = by - 23;
    var fg = g.createLinearGradient(0, fy - fh, 0, fy); fg.addColorStop(0, "rgba(255,170,40,0)"); fg.addColorStop(.35, "rgba(255,160,40,.85)"); fg.addColorStop(1, "rgba(90,140,255,.9)");
    g.fillStyle = fg; g.beginPath(); g.moveTo(60, fy - fh); g.bezierCurveTo(67, fy - fh * .55, 66, fy, 60, fy); g.bezierCurveTo(54, fy, 53, fy - fh * .55, 60, fy - fh); g.fill();
    g.fillStyle = "rgba(255,240,170,.9)"; g.beginPath(); g.moveTo(60, fy - fh * .55); g.bezierCurveTo(63, fy - fh * .3, 62.5, fy, 60, fy); g.bezierCurveTo(57.5, fy, 57, fy - fh * .3, 60, fy - fh * .55); g.fill();
  }

  /* --- «Не болып жатыр?» панелі --- */
  function info(t, ev, s) {
    var vz = document.getElementById("vz"); if (!vz) return; var bn = vz.closest(".bn") || vz.parentNode, box = bn.querySelector(".lv2i");
    if (!box) { box = document.createElement("div"); box.className = "lv2i"; box.setAttribute("aria-live", "polite"); bn.appendChild(box); }
    if (!t.n) { box.innerHTML = '<p class="lv2e">Ыдыс бос. Оң жақтан ерітіндіні (катионды) таңдаңыз, сосын реактив қосыңыз.</p>'; return; }
    var h = '<div class="lv2h">Ыдыста не бар?</div><div class="lv2ions">' + t.cats.map(function (c) { return '<span>' + f((window.scat && scat(c) && scat(c).lab) || c) + (NAMES[c] ? ' <small>' + NAMES[c] + '</small>' : '') + '</span>'; }).join("") + t.ans.map(function (a) { return '<span>' + f((window.san && san(a) && san(a).lab) || a) + '</span>'; }).join("") + (t.OHs ? '<span>OH⁻ <small>×' + t.OHs + '</small></span>' : '') + (t.NH3s ? '<span>NH₃ <small>×' + t.NH3s + '</small></span>' : '') + (t.Hs ? '<span>H⁺ <small>×' + t.Hs + '</small></span>' : '') + Object.keys(t.sp || {}).filter(function (k) { return t.sp[k] && k !== "OH" && k !== "NH3" && k !== "H"; }).map(function (k) { return '<span>' + E(k === "FCN" ? "[Fe(CN)₆]⁴⁻" : k === "SCN" ? "SCN⁻" : k) + '</span>'; }).join("") + (t.hot ? '<span class="hot">қыздырылған</span>' : '') + '</div>';
    var rx = Object.keys(ev.rx || {});
    if (!rx.length) h += '<p class="lv2e">Әзірге көрінетін реакция жоқ: иондар ерітіндіде бос жүр. ' + (t.cats.length ? 'Реактив қосып көріңіз.' : 'Катион ерітіндісін қосыңыз.') + '</p>';
    else {
      h += '<div class="lv2h">Не болып жатыр?</div>';
      rx.forEach(function (k) {
        var r = ev.rx[k], type = k.split(":")[0], why = "", sw = "", ic = "";
        if (type === "ppt") { var key = k.slice(4), p = (ev.ppt || []).filter(function (x) { return x.key === key; })[0]; why = WHY.ppt; if (p) sw = '<span class="lv2sw" style="background:' + E(p.col) + '"></span><span>' + E(p.name) + (p.f ? ' · ' + f(p.f.replace(/(\d+)/g, "_$1")) : '') + '</span>'; ic = "↓"; }
        else if (type === "gas") { why = WHY.gas; ic = "↑"; }
        else if (type === "sol") { why = WHY.sol; var lc = ev.liq; if (lc) sw = '<span class="lv2sw" style="background:' + E(lc) + '"></span>ерітінді түсі'; ic = "◐"; }
        else if (type === "acid") { why = WHY.acidDiss; ic = "⇣"; }
        else if (ev.flags && ev.flags.amph && /OH/.test(k)) { why = WHY.amph; ic = "⇣"; }
        else if (ev.flags && ev.flags.agdis) { why = WHY.agdis; ic = "⇣"; }
        else if (ev.flags && ev.flags.amm) { why = WHY.amm; ic = "⇣"; }
        else if (ev.flags && ev.flags.pbiHot) { why = WHY.pbiHot; ic = "⇣"; }
        else { why = "Ион реактивпен әрекеттесіп, бақыланатын өзгеріс береді."; ic = "•"; }
        h += '<div class="lv2r"><div class="lv2q"><span class="lv2ic" aria-hidden="true">' + ic + '</span><b>' + f(r.eq) + '</b></div><div class="lv2o">' + E(r.text) + (sw ? '<div class="lv2p">' + sw + '</div>' : '') + '</div><details><summary>Неге?</summary><p>' + E(why) + '</p></details></div>';
      });
    }
    if (t.log && t.log.length) h += '<details class="lv2lg"><summary>Тәжірибе журналы (' + t.log.length + ')</summary><ol>' + t.log.map(function (l) { return '<li><b>' + f(l[0]) + '</b> — ' + E(l[1]) + '</li>'; }).join("") + '</ol></details>';
    box.innerHTML = h;
  }
})(0);
/* LAB2D-END */