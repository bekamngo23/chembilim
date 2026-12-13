/* L3KIT-BEGIN */
/* 3D зертхана: газ жинау құралы, электролиз ұяшығы, гальвани элементі (L3KIT).
   Құралдар L3X тізіліміне қосылады; панельдері — L3X.pn[id]. */
(function () {
  "use strict";
  function boot() {
    if (!window.L3X || !L3X.mk || !window.L3NX || !window.L3EXP || typeof window.l3lathe !== "function" && typeof l3lathe === "undefined") { if ((boot.n = (boot.n || 0) + 1) < 400) setTimeout(boot, 60); return; }
    if (window.L3KIT) return; init();
  }
  function init() {
    var T, H, PI = Math.PI, rnd = Math.random, KIT = window.L3KIT = {}, F = 96485, VM = 24.5;
    function h() { T = window.THREE; H = L3NX.h; }
    function clamp(x, a, b) { return x < a ? a : x > b ? b : x; }
    function nf2(x, n) { return Number(x).toFixed(n == null ? 1 : n).replace(".", ",").replace("-", "−"); }
    function snd(n) { try { sfx(n); } catch (e) {} }
    function esc2(s) { return fmt(s); }
    function mesh(g, m, x, y, z, o) { var q = new T.Mesh(g, m); q.position.set(x || 0, y || 0, z || 0); q.userData.noPick = 1; if (o != null) q.renderOrder = o; return q; }
    function mat(col, r, m, o) { var q = H.std(new T.MeshStandardMaterial({ color: H.C(col), roughness: r == null ? .5 : r, metalness: m || 0 })); if (o != null) { q.transparent = true; q.opacity = o; q.depthWrite = false; } return q; }
    function glassL(p, seg) { var q = mesh(l3lathe(p, seg || 32), l3mats().glass, 0, 0, 0, 4); q.userData.shadow = 1; return q; }
    function tube(pts, r, m, o, seg) { var c = new T.CatmullRomCurve3(pts.map(function (p) { return new T.Vector3(p[0], p[1], p[2] || 0); }), false, "catmullrom", .18), q = mesh(new T.TubeGeometry(c, seg || 70, r, 12, false), m, 0, 0, 0, o); q.curve = c; return q; }
    /* жазу: кішкене жапсырма */
    function label(txt, col, hgt, bg) {
      var cv = document.createElement("canvas"), g = cv.getContext("2d"), f = "700 56px 'Noto Sans',Arial,sans-serif"; g.font = f; var w = Math.ceil(g.measureText(txt).width) + 44; cv.width = w; cv.height = 84; g.font = f;
      g.fillStyle = bg || "rgba(255,255,255,.92)"; g.beginPath(); if (g.roundRect) g.roundRect(2, 2, w - 4, 80, 18); else g.rect(2, 2, w - 4, 80); g.fill(); g.fillStyle = col; g.textAlign = "center"; g.textBaseline = "middle"; g.fillText(txt, w / 2, 45);
      var t = new T.CanvasTexture(cv); t.anisotropy = 4; var s = new T.Sprite(H.std(new T.SpriteMaterial({ map: t, transparent: true, depthWrite: false }))); s.scale.set(hgt * w / 84, hgt, 1); s.renderOrder = 9; s.userData.noPick = 1; return s;
    }
    function screen(w, hh, W, HH) { var cv = document.createElement("canvas"); cv.width = W; cv.height = HH; var tx = new T.CanvasTexture(cv), m = mesh(new T.PlaneGeometry(w, hh), H.std(new T.MeshBasicMaterial({ map: tx }))), last = ""; m.show = function (a, b) { var k = a + "|" + b; if (k === last) return; last = k; var g = cv.getContext("2d"); g.fillStyle = "#12261c"; g.fillRect(0, 0, W, HH); g.fillStyle = "#8cf2a2"; g.textAlign = "center"; g.textBaseline = "middle"; g.font = "600 " + Math.round(HH * (b ? .42 : .55)) + "px 'Noto Sans',Arial"; g.fillText(a, W / 2, HH * (b ? .36 : .52)); if (b) { g.font = "500 " + Math.round(HH * .24) + "px 'Noto Sans',Arial"; g.fillText(b, W / 2, HH * .78); } tx.needsUpdate = true; }; return m; }
    function glowT() { var cv = document.createElement("canvas"); cv.width = cv.height = 128; var g = cv.getContext("2d"), r = g.createRadialGradient(64, 64, 2, 64, 64, 63); r.addColorStop(0, "rgba(255,255,255,1)"); r.addColorStop(.25, "rgba(255,255,255,.5)"); r.addColorStop(1, "rgba(255,255,255,0)"); g.fillStyle = r; g.fillRect(0, 0, 128, 128); return new T.CanvasTexture(cv); }
    /* сұйық: негізгі ыдыстардағы материалмен бірдей */
    function liquid(par, prof, yb, col, k, o) {
      var m = H.liqMat(false), q = mesh(new T.BufferGeometry(), m, 0, 0, 0, o || 2), rad = Math.max.apply(null, prof.map(function (p) { return p[0]; })); q.frustumCulled = false; par.add(q);
      var it = { id: "kit", g: par, V: { T: {} }, vm: { P: { p: prof, yb: yb, rad: rad }, liqM: m, liq: q, bub: { parent: par } }, vis: { dv: 1, gl: 0 } }, u = m.userData.u; u.uA.value.copy(H.C(col)); u.uB.value.copy(H.C(col)); u.uKa.value = u.uKb.value = k; u.uMix.value = 1; u.uUni.value = 1;
      return { m: q, u: u, lev: -1, set: function (y) { if (Math.abs(y - this.lev) < .0012) return; this.lev = y; it.vis.dv = y > yb + .004 ? 1 : 0; L3NX.liq(it, y); }, col: function (c, kk) { u.uA.value.copy(H.C(c)); u.uB.value.copy(u.uA.value); if (kk != null) u.uKa.value = u.uKb.value = kk; }, mix: function (a, b, f, ka, kb) { u.uA.value.copy(H.C(a)).lerp(H.C(b), f); u.uB.value.copy(u.uA.value); u.uKa.value = u.uKb.value = ka + (kb - ka) * f; }, rip: function (x, z, a) { L3NX.ripple(it, x, z, a); }, tick: function (dt, t) { u.uT.value = t; for (var i = 0; i < 4; i++) { var r = u.uRp.value[i]; if (r.w > 0) { r.z += dt; if (r.z > 2) r.w = 0; } } } };
    }
    /* көпіршіктер */
    function bubbles(par, n) {
      var im = new T.InstancedMesh(new T.SphereGeometry(1, 10, 7), H.bubMat(), n), L = [], o = new T.Object3D(); im.frustumCulled = false; im.userData.noPick = 1; im.renderOrder = 5; im.count = 0; par.add(im);
      return { add: function (x, y, z, r, top, v, R) { if (L.length < n) L.push({ x: x, y: y, z: z, r: r, t: top, v: v || .35, w: rnd() * 6, R: R }); }, n: function () { return L.length; }, clear: function () { L = []; im.count = 0; }, tick: function (dt, t, pop) { L = L.filter(function (b) { b.s = Math.min(1, (b.s || .3) + dt * 5); b.y += b.v * (.6 + b.r * 45) * dt * b.s; b.x += Math.sin(t * 9 + b.w) * .03 * dt; var tp = typeof b.t === "function" ? b.t() : b.t; if (b.y >= tp - b.r) { pop && pop(b); return false; } return true; }); L.forEach(function (b, i) { o.position.set(b.x, b.y, b.z); o.scale.setScalar(b.r * (.5 + .5 * b.s)); o.updateMatrix(); im.setMatrixAt(i, o.matrix); }); im.count = L.length; im.instanceMatrix.needsUpdate = true; } };
    }
    function rocks(par, n, R, y, s, m, flat) { var a = []; for (var i = 0; i < n; i++) { var g = new T.IcosahedronGeometry(s * (.75 + rnd() * .5), 0), an = i * 2.4, r = R * Math.sqrt((i + .4) / n), q = mesh(g, m, Math.cos(an) * r, y + s * .5, Math.sin(an) * r, 1); q.scale.y = flat || .7; q.rotation.set(rnd() * 3, rnd() * 3, rnd() * 3); par.add(q); a.push(q); } return a; }
    function btn(k, t, on, pri, dis) { return '<button type="button" class="btn' + (pri ? " pri" : "") + (on ? " on" : "") + '" data-k="' + k + '"' + (on != null ? ' aria-pressed="' + !!on + '"' : "") + (dis ? " disabled" : "") + "><span>" + t + "</span></button>"; }
    function live(it, o) { if (!KIT.X || KIT.X.S.sel !== it) return; Object.keys(o).forEach(function (k) { var e = document.querySelector('.l3 [data-v="' + k + '"]'); if (e && e.textContent !== o[k]) e.textContent = o[k]; }); }
    L3X.pn = L3X.pn || {};
    var css = document.createElement("style"); css.id = "l3k-css"; css.textContent = ".l3k h4{margin:12px 0 4px;font-size:14px}.l3k p{margin:6px 0}.l3k .row{display:flex;flex-wrap:wrap;gap:8px;margin:8px 0}.l3k .btn{min-height:44px}.l3k .btn.on{border-color:var(--pa);color:var(--pa)}.l3k .l3-sub{display:flex;flex-wrap:wrap;gap:6px}.l3k .l3-sub button{min-height:44px;min-width:46px}.l3k-eq{font-weight:600;overflow-wrap:anywhere}.l3k-ob{margin:8px 0;padding-left:18px}.l3k-ob li{margin:6px 0}.l3k-bad{color:#b3261e}.l3k-t{width:100%;border-collapse:collapse;font-size:13.5px}.l3k-t th,.l3k-t td{border:1px solid var(--line);padding:6px 8px;text-align:left;font-weight:400;vertical-align:top}.l3k-t td{font-weight:600}.l3k-2{display:grid;grid-template-columns:1fr 1fr;gap:8px}.l3 .l3k label{flex-wrap:wrap}.l3k select{width:100%;min-height:44px;padding:6px 8px;border:1px solid var(--line);border-radius:8px;background:var(--surface);color:var(--ink);font:inherit}.l3k input[type=range]{flex:1;min-width:120px;margin:16px 0;accent-color:var(--pa)}:root[data-theme=dark] .l3k-bad{color:#ff9b92}@media (prefers-color-scheme:dark){:root:not([data-theme=light]) .l3k-bad{color:#ff9b92}}"; document.head.appendChild(css);

    /* ================= 1. Газ жинау ================= */
    var GAS = {
      H2: { n: "Сутек", f: "H_2", eq: "Zn + 2HCl → ZnCl_2 + H_2↑", r: "Колбада мырыш түйіршіктері, воронкада тұз қышқылы.", way: "Суды ығыстыру арқылы жиналады: сутек суда өте аз ериді.", liq: ["#e3eeee", .2] },
      O2: { n: "Оттек", f: "O_2", eq: "2H_2O_2 → 2H_2O + O_2↑ (MnO_2 — катализатор)", r: "Колбада MnO_2 ұнтағы, воронкада сутек пероксиді.", way: "Суды ығыстыру арқылы жиналады: оттек суда аз ериді.", liq: ["#8d9296", .9] },
      CO2: { n: "Көміртек диоксиді", f: "CO_2", eq: "CaCO_3 + 2HCl → CaCl_2 + H_2O + CO_2↑", r: "Колбада мәрмәр кесектері, воронкада тұз қышқылы.", way: "Ауаны ығыстыру арқылы жиналады: CO_2 ауадан шамамен 1,5 есе ауыр, сондықтан ыдыстың аузы жоғары қарайды.", liq: ["#e6ecea", .25] }
    };
    var TST = { fire: "Жанған шырпы", glow: "Шоқтанған шырпы", lime: "Әк суы" };
    var RES = {
      H2: { fire: ["«Пах» еткен дыбыс шығып, газ жанады, түтік қабырғасында су тамшылары пайда болады.", "2H_2 + O_2 → 2H_2O"], glow: ["Шоқ сөнеді: сутек жануды қолдамайды.", ""], lime: ["Өзгеріс жоқ.", ""] },
      O2: { fire: ["Шырпы әлдеқайда жарық жанады: оттек жануды қолдайды.", "C + O_2 → CO_2"], glow: ["Шоқтанған шырпы қайта лап етіп жанады. Бұл — оттектің сапалық сынағы.", "C + O_2 → CO_2"], lime: ["Өзгеріс жоқ.", ""] },
      CO2: { fire: ["Шырпы бірден сөнеді: CO_2 жануды қолдамайды.", ""], glow: ["Шоқ сөнеді.", ""], lime: ["Әк суы лайланады: ақ CaCO_3 тұнбасы түзіледі. Бұл — CO_2-нің сапалық сынағы. Газ артық берілсе, тұнба қайта ериді.", "Ca(OH)_2 + CO_2 → CaCO_3↓ + H_2O"] }
    };
    function mkGas() {
      h(); var M = l3mats(), g = new T.Group(), P = { g: g, r: .86, top: .05 }, gen = P.gen = new T.Group(), q; g.add(gen);
      q = mesh(new T.BoxGeometry(1.66, .04, .72), mat("#3c4654", .55, .4), 0, .02, 0); q.userData.noPick = 0; g.add(q);
      /* колба */
      var FP = [[.2, 0], [.255, .012], [.262, .04], [.085, .42], [.08, .55], [.092, .56], [.092, .57], [.07, .57], [.07, .42], [.25, .045], [.24, .02], [0, .018]], fl = P.fl = new T.Group(); fl.position.set(-.5, .04, 0); gen.add(fl); fl.add(glassL(FP));
      P.fq = liquid(fl, [[0, .02], [.24, .021], [.25, .045], [.07, .42]], .02, "#e3eeee", .2);
      P.zn = rocks(fl, 9, .15, .022, .034, mat("#aeb6bd", .35, .85)); P.mr = rocks(fl, 8, .14, .022, .045, mat("#f1ede4", .8)); P.mn = rocks(fl, 46, .2, .02, .011, mat("#1d1c1e", .95));
      fl.add(mesh(new T.CylinderGeometry(.078, .068, .09, 20), M.rubber, 0, .575, 0)); P.fb = bubbles(fl, 110);
      /* тамшылатқыш воронка */
      fl.add(glassL([[.012, .3], [.012, .74], [.075, .79], [.085, .86], [.05, .93], [.04, .99], [.05, 1], [.044, 1], [.034, .985], [.044, .93], [.078, .86], [.068, .795], [.006, .745], [.006, .3]], 22)); P.ac = liquid(fl, [[0, .75], [.02, .755], [.068, .795], [.078, .86], [.044, .93]], .75, "#e8f1ea", .3);
      q = mesh(new T.CylinderGeometry(.014, .014, .07, 10), mat("#d9d4c4", .5), 0, .7, 0); q.rotation.x = PI / 2; fl.add(q); P.tap = q;
      P.jet = mesh(new T.CylinderGeometry(.005, .004, .4, 8), H.dropMat(H.C("#e4f0f5"), .6), 0, .24, 0, 3); P.jet.visible = false; fl.add(P.jet);
      /* газ өткізгіш түтік */
      var gm = mat("#dbe9ee", .12, 0, .55), y0 = .62;
      P.tA = tube([[-.46, .56], [-.46, .74], [-.43, .8], [-.36, .82], [-.1, .82], [-.04, .79], [-.02, .7], [-.02, .24], [.02, .135], [.1, .12], [.34, .12], [.39, .135], [.4, .19]], .012, gm, 4); P.tB = tube([[-.46, .56], [-.46, .86], [-.43, .93], [-.36, .95], [.32, .95], [.38, .92], [.4, .84], [.4, .17]], .012, gm, 4); gen.add(P.tA); gen.add(P.tB); void y0;
      /* астау */
      var tr = P.tr = new T.Group(); tr.position.set(.36, .04, 0); gen.add(tr); tr.add(glassL([[.36, 0], [.39, .015], [.395, .3], [.385, .3], [.38, .02], [0, .016]], 44)); P.tw = liquid(tr, [[0, .018], [.378, .02], [.383, .3]], .018, "#a4d0e4", .6); P.tw.set(.235);
      P.tb = bubbles(g, 70);
      /* жинағыш түтік: аузы төмен / жоғары */
      var cl = P.cl = new T.Group(); g.add(cl); cl.add(glassL([[.085, 0], [.085, .58], [.06, .64], [0, .665], [0, .655], [.055, .632], [.078, .576], [.078, 0]], 28)); P.cw = liquid(cl, [[0, .002], [.076, .003], [.076, .58], [.052, .634], [0, .654]], .002, "#a4d0e4", .55, 3); P.lm = liquid(cl, [[0, .002], [.076, .003], [.076, .58]], .002, "#e6eef0", .25, 3); P.lm.m.visible = false;
      P.hz = mesh(new T.CylinderGeometry(.074, .074, 1, 20, 1, true), H.std(new T.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0, depthWrite: false, side: T.DoubleSide })), 0, 0, 0, 3); cl.add(P.hz);
      for (var i = 1; i <= 5; i++) { q = mesh(new T.TorusGeometry(.0852, .0016, 5, 20, 1.1), mat("#1d3a47", .6), 0, .58 - i * .096, 0); q.rotation.set(PI / 2, 0, -PI / 2 + .5); cl.add(q); }
      /* штатив */
      var st = P.st = new T.Group(); gen.add(st); st.add(mesh(new T.CylinderGeometry(.013, .013, 1.02, 12), M.steel, .68, .55, -.27)); q = mesh(new T.CylinderGeometry(.009, .009, .38, 10), M.steel, .54, .62, -.14); q.rotation.set(PI / 2, 0, 0); q.rotation.z = .8; st.add(q); q = mesh(new T.TorusGeometry(.094, .009, 8, 24), M.steelD, .4, .62, 0); q.rotation.x = PI / 2; st.add(q);
      /* шырпы */
      var sp = P.sp = new T.Group(); g.add(sp); sp.add(mesh(new T.BoxGeometry(.012, .4, .008), mat("#d8b483", .8), 0, -.2, 0)); P.ch = mesh(new T.BoxGeometry(.0125, .05, .0085), mat("#1f1a17", .95), 0, -.02, 0); sp.add(P.ch); P.em = mesh(new T.SphereGeometry(.0105, 10, 8), H.std(new T.MeshBasicMaterial({ color: H.C("#ff6a1c") })), 0, .003, 0, 5); sp.add(P.em);
      P.sf = L3NX.flame(.1, .16, "#ffb04a"); g.add(P.sf); P.sf.visible = false; P.hf = L3NX.flame(.26, .24, "#9ec7ff"); P.hf.visible = false; g.add(P.hf); P.li = new T.PointLight(H.C("#ffb060"), 0, 1.8); sp.add(P.li); sp.visible = false; P.dw = [];
      return P;
    }
    function gasReset(it, gas, unk) {
      var k = it.k = { id: ++uid, gas: gas, unk: unk, ph: unk ? "full" : "idle", v: unk ? 50 : 0, ac: 1, obs: {}, t: 0, acc: 0 }, P = it.pt, up = gas === "CO2" || unk; it.kdone = it.kdone || {};
      P.gen.visible = !unk; P.tr.visible = P.tA.visible = gas !== "CO2"; P.tB.visible = gas === "CO2"; P.zn.forEach(function (m) { m.visible = gas === "H2"; }); P.mr.forEach(function (m) { m.visible = gas === "CO2"; m.scale.setScalar(1); }); P.mn.forEach(function (m) { m.visible = gas === "O2"; });
      P.fq.col(GAS[gas].liq[0], GAS[gas].liq[1]); P.fq.set(.021); P.ac.set(.9); P.sp.visible = P.sf.visible = P.hf.visible = P.jet.visible = false; P.lm.m.visible = false; P.lm.lev = -1; P.fb.clear(); P.tb.clear(); P.hz.material.opacity = 0; cond(P, 0);
      pose(P, gas, unk); P.cw.lev = -1; P.cw.m.visible = !up; if (!up) P.cw.set(.652);
    }
    function pose(P, gas, unk) { var c = P.cl; if (gas === "CO2" || unk) { c.rotation.set(0, 0, PI); c.position.set(unk ? 0 : .4, .71 + (unk ? .06 : 0), 0); } else { c.rotation.set(0, 0, 0); c.position.set(.4, .165, 0); } }
    function cond(P, n) { P.dw.forEach(function (m) { P.cl.remove(m); }); P.dw = []; for (var i = 0; i < n; i++) { var a = rnd() * 6.28, m = mesh(KIT.dg || (KIT.dg = new T.SphereGeometry(1, 8, 6)), KIT.dm || (KIT.dm = H.dropMat(H.C("#eef6fa"), .45)), Math.cos(a) * .076, .1 + rnd() * .44, Math.sin(a) * .076, 5); m.scale.setScalar(.003 + rnd() * .005); P.cl.add(m); P.dw.push(m); } }
    var uid = 0;
    function same(it, id) { return it.k && it.k.id === id && it.g.parent; }
    function gasTest(X, it, ts) {
      var k = it.k, P = it.pt, gs = k.gas, c = P.cl, id = k.id; if (k.ph !== "full" || k.busy) return; k.busy = ts; X.refresh();
      var down = gs === "H2" && !k.unk, p0 = c.position.clone(), r0 = c.rotation.z, tx = .06, p1 = new T.Vector3(k.unk ? 0 : tx, down ? .5 : .98, .32), r1 = down ? 0 : PI;
      if (ts === "lime") { r1 = PI; p1.y = .98; }
      var first = c.position.distanceTo(p1) > .05 || Math.abs(r0 - r1) > .1;
      X.tw(first ? .9 : .05, function (f) { if (!same(it, id)) return; c.position.lerpVectors(p0, p1, f); c.rotation.z = r0 + (r1 - r0) * f; }, function () { if (!same(it, id)) return; ts === "lime" ? lime() : splint(); });
      function finish() { if (!same(it, id)) return; k.busy = null; k.obs[ts] = 1; if (!k.unk) it.kdone[gs + ts] = 1; var r = RES[gs][ts]; X.jr((k.unk && !k.ok ? "Белгісіз газ. " : GAS[gs].n + ". ") + TST[ts] + ": " + plain(k.unk && !k.ok ? short(r[0]) : r[0]), k.unk && !k.ok ? "" : r[1], "ok"); X.refresh(); }
      function lime() {
        P.lm.m.visible = true; P.lm.lev = -1; P.lm.col("#e6eef0", .25); var y0 = .5; /* түтік аударылған: сұйық түбінде тұруы үшін топты бөлек айналдырамыз */
        P.lm.m.rotation.z = PI; P.lm.m.position.y = .655; snd("pour");
        X.tw(1.1, function (f) { if (same(it, id)) { P.lm.set(.01 + .2 * f); if (rnd() < .3) P.lm.rip((rnd() - .5) * .06, (rnd() - .5) * .06, .05); } }, function () { if (!same(it, id)) return; X.tw(gs === "CO2" ? 2.4 : 1.1, function (f) { if (same(it, id) && gs === "CO2") P.lm.mix("#e6eef0", "#f7f7f4", f, .25, 7); }, finish); }); void y0;
      }
      function splint() {
        var sp = P.sp, x = p1.x, mouth = p1.y, inn = down ? mouth + .03 : mouth - .1, sg = down ? 1 : -1, a = new T.Vector3(x + .55, mouth + (down ? -.25 : .3), .34), b = new T.Vector3(x + .02, mouth - sg * .05, .32), lit = ts === "fire"; sp.visible = true; P.sf.visible = lit; P.em.visible = !lit; P.ch.visible = true; P.li.intensity = lit ? .5 : .1; k.sk = lit ? 1 : 0; sp.position.copy(a); sp.rotation.z = down ? .75 : PI - .75; var rz = sp.rotation.z; if (lit) snd("whoosh");
                X.tw(1, function (f) { if (!same(it, id)) return; sp.position.lerpVectors(a, b, f); sp.rotation.z = rz + (down ? -.35 : .3) * f; }, function () {
          if (!same(it, id)) return; var pb = b.clone(); pb.y = inn;
          if (gs === "H2" && lit) {
            snd("pop"); P.hf.visible = true; P.hf.position.set(x, mouth - (down ? .1 : -.01), .32); P.li.color.copy(H.C("#bfe0ff")); P.li.intensity = 3; KIT.X.flash && 0; L3NX.puff(X.scene, it.g.position.x + x, it.g.position.y + mouth, it.g.position.z + .32, { s: .12, g: .6, a: .25, l: .8 });
            X.tw(.5, function (f) { if (!same(it, id)) return; P.hf.scale.set(1 + f * .8, (1 - f) * 1.6 + .02, 1); P.li.intensity = 3 * (1 - f); c.position.x = p1.x + Math.sin(f * 40) * .012 * (1 - f); }, function () { if (!same(it, id)) return; P.hf.visible = false; cond(P, 40); P.li.color.copy(H.C("#ffb060")); k.sk = 0; end(); }); return;
          }
          X.tw(.6, function (f) {
            if (!same(it, id)) return; sp.position.lerpVectors(b, pb, f);
            if (gs === "O2") { if (f > .5) { if (!P.sf.visible) { P.sf.visible = true; P.em.visible = false; snd("whoosh"); } k.sk = (lit ? 1 : 0) + (f - .5) * (lit ? 2.2 : 3.6); P.li.intensity = k.sk * 1.2; } }
            else if (gs === "CO2" || !lit) { k.sk = lit ? Math.max(0, 1 - f * 1.8) : 0; if (f > .55) { if (P.em.visible || P.sf.visible) { P.sf.visible = false; P.em.visible = false; P.li.intensity = 0; if (gs === "CO2" || !lit) for (var i = 0; i < 4; i++) L3NX.puff(X.scene, it.g.position.x + x + (rnd() - .5) * .03, it.g.position.y + mouth + .02, it.g.position.z + .32, { s: .06, g: .22, a: .35, l: 1.6 }); } } }
          }, function () { X.tw(gs === "O2" ? 1.6 : .5, function () {}, end); });
        });
        function end() { if (!same(it, id)) return; var s0 = sp.position.clone(); X.tw(.6, function (f) { if (same(it, id)) sp.position.lerpVectors(s0, a, f); }, function () { if (!same(it, id)) return; sp.visible = P.sf.visible = false; P.li.intensity = 0; finish(); }); }
      }
    }
    function short(s) { return s.split(/[.:]/)[0] + "."; }
    function plain(s) { return String(s).replace(/_(\d)/g, function (a, d) { return "₀₁₂₃₄₅₆₇₈₉"[d]; }); }
    function gasTick(X, it, dt, t) {
      var k = it.k, P = it.pt; P.fq.tick(dt, t); P.ac.tick(dt, t); P.tw.tick(dt, t); P.cw.tick(dt, t); P.lm.tick(dt, t);
      if (P.sp.visible && P.sf.visible) { P.sf.position.copy(P.sp.position); P.sf.position.y -= .012; var s = Math.max(.02, k.sk); P.sf.scale.set(.6 + .4 * s, s * (.9 + .12 * Math.sin(t * 23)), 1); } if (P.em.visible) P.em.material.color.copy(H.C("#ff6a1c")).multiplyScalar(.75 + .25 * Math.sin(t * 13));
      var on = k.ph === "run"; P.jet.visible = on && k.ac > 0 && k.t > .2;
      if (on) {
        k.t += dt; k.ac = Math.max(0, k.ac - dt / 2.6); P.ac.set(.752 + .148 * k.ac); P.fq.set(.021 + .105 * (1 - k.ac)); P.tap.rotation.z = k.ac > 0 ? PI / 2 : 0; if (P.jet.visible) { var ly = P.fq.lev; P.jet.scale.y = (.3 - ly) / .4; P.jet.position.y = (.3 + ly) / 2; if (rnd() < dt * 8) P.fq.rip((rnd() - .5) * .05, (rnd() - .5) * .05, .05); }
        var rt = clamp((k.t - .9) / 1.2, 0, 1) * (k.v > 46 ? .7 : 1); k.acc += dt * 80 * rt; while (k.acc > 1) { k.acc--; var R = k.gas === "O2" ? .2 : .15, a = rnd() * 6.28, rr = Math.sqrt(rnd()) * R; P.fb.add(Math.cos(a) * rr, .035, Math.sin(a) * rr, .004 + rnd() * .007, function () { return P.fq.lev; }, .3); }
        /* алғашқы ауа порциясы */
        if (k.t > 2.2) { k.v = Math.min(50, k.v + dt * 5.4 * rt); k.b = (k.b || 0) + dt * 17; if (k.gas !== "CO2") { while (k.b > 1) { k.b--; P.tb.add(.4 + (rnd() - .5) * .03, .2, (rnd() - .5) * .03, .009 + rnd() * .009, function () { return .165 + Math.max(.05, .652 - .6 * k.v / 50); }, .42); } P.cw.set(.652 - .6 * k.v / 50); if (rnd() < dt * 5) { P.tw.rip(.04 + (rnd() - .5) * .1, (rnd() - .5) * .1, .02); P.cw.rip(0, 0, .05); } } else { var hh = .6 * k.v / 50; P.hz.material.opacity = .07; P.hz.scale.y = Math.max(.01, hh); P.hz.position.y = .65 - hh / 2; } }
        if (k.gas === "CO2") P.mr.forEach(function (m) { m.scale.multiplyScalar(1 - dt * .02); });
        if (k.v >= 50) { k.ph = "full"; it.kdone[k.gas] = 1; X.jr(GAS[k.gas].n + " жиналды: 50 мл.", GAS[k.gas].eq, "ok"); X.refresh(); }
        live(it, { v: nf2(k.v, 0) + " мл" });
      } else if (k.ph === "full" && !k.unk && k.t < 40) { k.t += dt; var q = clamp((40 - k.t) / 30, 0, 1) * .25; k.acc += dt * 70 * q; while (k.acc > 1) { k.acc--; var a2 = rnd() * 6.28, r2 = Math.sqrt(rnd()) * .14; P.fb.add(Math.cos(a2) * r2, .035, Math.sin(a2) * r2, .003 + rnd() * .005, function () { return P.fq.lev; }, .28); } }
      P.fb.tick(dt, t, function (b) { if (rnd() < .06) P.fq.rip(b.x, b.z, .02); }); P.tb.tick(dt, t);
    }
    L3X.names.gaskit = "Газ жинау құралы"; L3X.hints.gaskit = "Панельден газды таңдап, «Бастау» батырмасын басыңыз";
    L3X.pn.gaskit = {
      h: function (X, it) {
        var k = it.k; if (!k) return ""; var g = GAS[k.gas], hid = k.unk && !k.ok, s = '<div class="l3-card l3-titr l3k"><h3>Газ алу және жинау</h3><div class="l3-sub">' + ["H2", "O2", "CO2"].map(function (i) { return '<button type="button" data-k="g-' + i + '" class="' + (!k.unk && k.gas === i ? "on" : "") + '"' + (k.busy ? " disabled" : "") + ">" + fmt(GAS[i].f) + "</button>"; }).join("") + '<button type="button" data-k="unk" class="' + (k.unk ? "on" : "") + '"' + (k.busy ? " disabled" : "") + ">Белгісіз газ</button></div>";
        if (k.unk) s += "<p>" + (k.ok ? "Дұрыс: бұл — " + g.n.toLowerCase() + " (" + fmt(g.f) + ")." : "Түтікте белгісіз газ бар: H₂, O₂ немесе CO₂. Сынақтар жүргізіп, анықтаңыз.") + "</p>";
        else s += '<p class="l3k-eq">' + fmt(g.eq) + "</p><p>" + fmt(g.r) + " " + fmt(g.way) + '</p><p class="l3-meta"><span>Жиналған газ: <b data-v="v">' + nf2(k.v, 0) + " мл</b></span></p>";
        if (k.ph === "idle") s += '<div class="row">' + btn("go", "Бастау", null, 1) + "</div>";
        else if (k.ph === "run") s += '<p class="tnote">Алғашқы көпіршіктер — колбадағы ауа, сондықтан газ сәл кейінірек жиналады.</p>';
        else { s += '<h4>Газды сынау</h4><div class="row">' + Object.keys(TST).map(function (i) { return btn("t-" + i, TST[i], null, 0, !!k.busy); }).join("") + "</div>"; var o = Object.keys(TST).filter(function (i) { return k.obs[i]; }); if (o.length) s += '<ul class="l3k-ob">' + o.map(function (i) { var r = RES[k.gas][i], tx = hid ? short(r[0]) : r[0]; return "<li><b>" + TST[i] + ":</b> " + fmt(tx) + (r[1] && !hid ? '<br><span class="l3k-eq">' + fmt(r[1]) + "</span>" : "") + "</li>"; }).join("") + "</ul>"; if (hid && o.length) s += '<h4>Бұл қандай газ?</h4><div class="row">' + ["H2", "O2", "CO2"].map(function (i) { return btn("a-" + i, fmt(GAS[i].f)); }).join("") + "</div>" + (k.bad ? '<p class="l3k-bad" role="status">Сынақ нәтижесімен сәйкес келмейді. Бақылауды қайта қараңыз.</p>' : ""); s += '<div class="row">' + btn("again", k.unk ? "Басқа белгісіз газ" : "Қайта бастау", null, 0, !!k.busy) + "</div>"; }
        return s + "</div>";
      },
      b: function (X, it, a) {
        var k = it.k, p = a.split("-"); if (p[0] === "g") gasReset(it, p[1]); else if (a === "unk" || (a === "again" && k.unk)) gasReset(it, ["H2", "O2", "CO2"][Math.floor(rnd() * 3)], true); else if (a === "again") gasReset(it, k.gas); else if (a === "go") { if (!X.S.ppe) X.toast("Қышқылмен жұмыс істегенде көзілдірік пен қолғап киіңіз.", "warn"); k.ph = "run"; snd("pour"); } else if (p[0] === "t") { gasTest(X, it, p[1]); return; } else if (p[0] === "a") { if (p[1] === k.gas) { k.ok = 1; it.kdone.unk = 1; X.jr("Белгісіз газ анықталды: " + plain(GAS[k.gas].f) + ".", "", "ok"); } else k.bad = 1; }
        X.refresh();
      }
    };

    /* ================= 2. Электролиз ================= */
    var EL = {
      CuCl2: { n: "CuCl_2", c: ["#3fa7b5", 1.5], k: "Cu^{2+} + 2e^{-} → Cu", a: "2Cl^{-} − 2e^{-} → Cl_2↑", eq: "CuCl_2 → Cu + Cl_2↑", cu: 1, ag: "Cl2", t: "Cl_2 суда біршама ериді, сондықтан нақты көлемі есептегеннен аз болады.", ions: ["Cu²⁺", "Cl⁻"] },
      CuSO4: { n: "CuSO_4", c: ["#4c9fd6", 1.6], k: "Cu^{2+} + 2e^{-} → Cu", a: "2H_2O − 4e^{-} → O_2↑ + 4H^{+}", eq: "2CuSO_4 + 2H_2O → 2Cu + O_2↑ + 2H_2SO_4", cu: 1, ag: "O2", t: "SO_4^{2-} ионы сулы ерітіндіде тотықпайды, анодта су тотығады.", ions: ["Cu²⁺", "SO₄²⁻"] },
      Na2SO4: { n: "Na_2SO_4 + лакмус", c: ["#8d6bb8", 1.1], k: "2H_2O + 2e^{-} → H_2↑ + 2OH^{-}", a: "2H_2O − 4e^{-} → O_2↑ + 4H^{+}", eq: "2H_2O → 2H_2↑ + O_2↑", ag: "O2", ca: "#3b62c4", cb: "#d2403f", t: "Газ көлемдерінің қатынасы H_2 : O_2 = 2 : 1. Лакмус катод маңында көгереді (OH^{-}), анод маңында қызарады (H^{+}).", ions: ["Na⁺", "SO₄²⁻"] },
      KI: { n: "KI + фенолфталеин", c: ["#dfe9ec", .25], k: "2H_2O + 2e^{-} → H_2↑ + 2OH^{-}", a: "2I^{-} − 2e^{-} → I_2", eq: "2KI + 2H_2O → 2KOH + H_2↑ + I_2", ag: "", ca: "#e0187f", cb: "#8a4510", t: "Катод маңында сілті түзіліп, фенолфталеин таңқурай түсті болады; анод маңында йод ерітіндіні қоңыр түске бояйды.", ions: ["K⁺", "I⁻"] }
    };
    var ACC = 20;
    function mkEl() {
      h(); var M = l3mats(), g = new T.Group(), P = { g: g, r: .82, top: .05 }, q; q = mesh(new T.BoxGeometry(1.5, .05, .86), mat("#3c4654", .55, .4), 0, .025, 0); q.userData.noPick = 0; g.add(q);
      q = mesh(new T.BoxGeometry(.44, .42, .32), mat("#e6eaee", .45, .1), -.5, .26, -.14); g.add(q); P.sc = screen(.34, .15, 340, 150); P.sc.position.set(-.5, .36, .023); g.add(P.sc);
      var c = P.c = new T.Group(); c.position.set(.26, .05, .02); g.add(c); c.add(glassL([[.29, 0], [.325, .015], [.33, .4], [.342, .41], [.342, .418], [.322, .418], [.317, .03], [.3, .014], [0, .012]], 44)); P.lq = liquid(c, [[0, .014], [.3, .015], [.316, .03], [.321, .4]], .014, "#3fa7b5", 1.5);
      function side(s) {
        var o = { x: s * .15 }, w = s < 0 ? "#2a2f36" : "#c9302c"; c.add(mesh(new T.CylinderGeometry(.03, .034, .05, 18), M.rubber, o.x, .035, 0, 1)); o.rod = mesh(new T.CylinderGeometry(.019, .019, .26, 18), mat("#2d2e31", .65, .25), o.x, .17, 0, 1); c.add(o.rod);
        o.cu = mesh(new T.CylinderGeometry(.0205, .0205, .255, 22, 18), mat("#b8623a", .75, .25), o.x, .17, 0, 3.5); var ps = o.cu.geometry.attributes.position; for (var i = 0; i < ps.count; i++) { var f = 1 + .18 * Math.sin(ps.getY(i) * 90) * Math.cos(i * 2.7); ps.setX(i, ps.getX(i) * f); ps.setZ(i, ps.getZ(i) * f); } o.cu.geometry.computeVertexNormals(); o.cu.visible = false; o.cu.material.transparent = true; o.cu.material.opacity = .86; c.add(o.cu);
        o.tu = new T.Group(); o.tu.position.set(o.x, .075, 0); c.add(o.tu); o.tu.add(glassL([[.062, 0], [.062, .66], [.04, .71], [0, .725], [0, .717], [.036, .703], [.056, .655], [.056, 0]], 24)); for (i = 1; i <= 4; i++) { var m = mesh(new T.TorusGeometry(.0622, .0014, 5, 16, 1.1), mat("#1d3a47", .6), 0, .66 - i * .13, 0); m.rotation.set(PI / 2, 0, -PI / 2 + .5); o.tu.add(m); }
        o.lq = liquid(o.tu, [[0, .002], [.0545, .003], [.0545, .655], [.034, .7], [0, .715]], .002, "#3fa7b5", .5, 3); o.lq.set(.71);
        o.gs = mesh(new T.CylinderGeometry(.054, .054, 1, 18), H.std(new T.MeshBasicMaterial({ color: H.C("#c9d94a"), transparent: true, opacity: 0, depthWrite: false })), 0, .6, 0, 3); o.tu.add(o.gs);
        var l = label(s < 0 ? "Катод (−)" : "Анод (+)", s < 0 ? "#1f3f8f" : "#b02420", .085); l.position.set(o.x * 1.55, .9, .05); c.add(l); g.add(tube([[.26 + o.x, .07, .03], [.26 + o.x, .07, .3 + s * .03], [-.1, .07, .36 + s * .05], [-.5 + s * .1, .1, .3 + s * .03], [-.5 + s * .1, .16, .03]], .011, mat(w, .5), 1, 40)); var kn = mesh(new T.CylinderGeometry(.022, .022, .03, 16), mat(w, .4), -.5 + s * .1, .16, .035); kn.rotation.x = PI / 2; g.add(kn); o.b = bubbles(c, 70); return o;
      }
      P.k = side(-1); P.a = side(1); P.ions = []; P.ig = new T.Group(); c.add(P.ig); return P;
    }
    function elReset(it, s) {
      var P = it.pt, o = it.k || { I: 1 }, e = EL[s]; it.k = { id: ++uid, s: s, I: o.I, on: false, t: 0, ion: o.ion, acc: [0, 0] }; it.kdone = it.kdone || {}; P.lq.lev = -1; P.lq.col(e.c[0], e.c[1]); P.lq.set(.34); [P.k, P.a].forEach(function (x) { x.cu.visible = false; x.lq.lev = -1; x.lq.set(.71); x.lq.col(e.c[0], e.c[1] * .45); x.gs.material.opacity = 0; x.b.clear(); });
      while (P.ig.children.length) P.ig.remove(P.ig.children[0]); P.ions = []; e.ions.forEach(function (n, j) { for (var i = 0; i < 6; i++) { var l = label(n, j ? "#b02420" : "#1f3f8f", .062, j ? "rgba(255,228,226,.92)" : "rgba(225,234,255,.92)"); l.position.set((rnd() - .5) * .5, .06 + rnd() * .24, .2 + (rnd() - .5) * .16); l.userData.j = j; l.material.depthTest = false; P.ig.add(l); P.ions.push(l); } }); P.ig.visible = !!it.k.ion;
    }
    function elRes(k) { var e = EL[k.s], Q = k.I * k.t, n = k.q / F; void Q; return { Q: k.q, n: n, mCu: e.cu ? n / 2 * 63.55 : 0, vk: e.cu ? 0 : n / 2 * VM * 1e3, va: e.ag === "O2" ? n / 4 * VM * 1e3 : e.ag === "Cl2" ? n / 2 * VM * 1e3 : 0, mI: k.s === "KI" ? n / 2 * 253.8 : 0 }; }
    function elTick(X, it, dt, t) {
      var k = it.k, P = it.pt, e = EL[k.s]; k.q = k.q || 0; P.lq.tick(dt, t); P.k.lq.tick(dt, t); P.a.lq.tick(dt, t);
      if (k.on) {
        k.t += dt * ACC; k.q += k.I * dt * ACC; var r = elRes(k), f;
        [[P.k, e.cu ? 0 : 1, r.vk, 0], [P.a, e.ag ? (e.ag === "O2" ? .5 : 1) : 0, r.va, 1]].forEach(function (z) { var o = z[0], i = z[3]; k.acc[i] += dt * 42 * z[1] * Math.sqrt(k.I); while (k.acc[i] > 1) { k.acc[i]--; var a = rnd() * 6.28; o.b.add(o.x + Math.cos(a) * .025, .06 + rnd() * .22, Math.sin(a) * .025, (i ? .004 : .003) + rnd() * .004, function () { return o.tu.position.y + o.lq.lev; }, .4); } if (z[2] > .05) o.lq.set(.71 - .56 * Math.min(1, z[2] / 20)); });
        if (e.cu) { P.k.cu.visible = r.mCu > .002; f = clamp(r.mCu / .35, 0, 1); P.k.cu.scale.set(.94 + .5 * f, 1, .94 + .5 * f); var u = P.lq.u; u.uKa.value = u.uKb.value = e.c[1] * (1 - .75 * clamp(r.n / 2 / .01, 0, 1)); }
        if (e.ag === "Cl2") { var hg = .56 * Math.min(1, r.va / 20); P.a.gs.material.opacity = .3; P.a.gs.scale.y = Math.max(.01, hg); P.a.gs.position.y = .7 - hg / 2; }
        if (e.ca) { f = clamp(r.n / .0006, 0, 1); P.k.lq.mix(e.c[0], e.ca, f, e.c[1] * .45, 1.3); P.a.lq.mix(e.c[0], e.cb, f, e.c[1] * .45, 1.5); }
        if (Math.max(r.vk, r.va) >= 20 || k.t >= 1800) { k.on = false; it.kdone[k.s] = 1; X.jr("Электролиз аяқталды (" + plain(EL[k.s].n) + "): Q = " + nf2(r.Q, 0) + " Кл.", e.eq, "ok"); X.refresh(); }
        live(it, { t: tm(k.t), q: nf2(r.Q, 0) + " Кл", n: nf2(r.n * 1e3, 2) + " ммоль", k: kTxt(k, r), a: aTxt(k, r) });
      }
      P.sc.show(k.on ? nf2(k.I, 1) + " A" : "0,0 A", k.on ? "уақыт ×" + ACC : "өшірулі");
      P.k.b.tick(dt, t); P.a.b.tick(dt, t);
      if (k.ion) P.ions.forEach(function (l) { var d = l.userData.j ? 1 : -1, v = k.on ? .07 * Math.sqrt(k.I) : 0; l.position.x += d * v * dt + Math.sin(t * 2 + l.position.y * 40) * .01 * dt; l.position.y = clamp(l.position.y + Math.cos(t * 1.7 + l.position.x * 30) * .012 * dt, .05, .31); if (d * l.position.x > .2) { l.position.x = -d * (.05 + rnd() * .2); l.position.y = .06 + rnd() * .24; } });
    }
    function tm(s) { s = Math.round(s); return Math.floor(s / 60) + " мин " + (s % 60 < 10 ? "0" : "") + s % 60 + " с"; }
    function kTxt(k, r) { return EL[k.s].cu ? "Cu, " + nf2(r.mCu, 3) + " г" : "H₂, " + nf2(r.vk, 1) + " мл"; }
    function aTxt(k, r) { var a = EL[k.s].ag; return a === "O2" ? "O₂, " + nf2(r.va, 1) + " мл" : a === "Cl2" ? "Cl₂, " + nf2(r.va, 1) + " мл" : "I₂, " + nf2(r.mI, 3) + " г"; }
    L3X.names.elyz = "Электролиз ұяшығы"; L3X.hints.elyz = "Панельден электролитті таңдап, токты қосыңыз";
    L3X.pn.elyz = {
      h: function (X, it) {
        var k = it.k; if (!k) return ""; k.q = k.q || 0; var e = EL[k.s], r = elRes(k); return '<div class="l3-card l3-titr l3k"><h3>Электролиз</h3><div class="l3-sub">' + Object.keys(EL).map(function (i) { return '<button type="button" data-k="s-' + i + '" class="' + (k.s === i ? "on" : "") + '">' + fmt(EL[i].n.split(" ")[0]) + "</button>"; }).join("") + '</div><p>Электролит: ' + fmt(e.n) + '. Электродтар графиттен (инертті).</p><label>Ток күші <input type="range" min="0.5" max="2" step="0.5" value="' + k.I + '" data-r="I" aria-label="Ток күші, ампер"> <b data-v="I">' + nf2(k.I, 1) + ' А</b></label><div class="row">' + btn("on", k.on ? "Токты өшіру" : "Токты қосу", null, !k.on) + btn("ion", "Иондар қозғалысы", !!k.ion) + btn("rst", "Тазалау") + '</div><div class="tblw"><table class="l3k-t"><tbody><tr><th>Уақыт (×' + ACC + ')</th><td data-v="t">' + tm(k.t) + '</td></tr><tr><th>Q = I·t</th><td data-v="q">' + nf2(r.Q, 0) + ' Кл</td></tr><tr><th>n(e⁻) = Q/F</th><td data-v="n">' + nf2(r.n * 1e3, 2) + ' ммоль</td></tr><tr><th>Катод (−)</th><td data-v="k">' + kTxt(k, r) + '</td></tr><tr><th>Анод (+)</th><td data-v="a">' + aTxt(k, r) + '</td></tr></tbody></table></div><p class="l3k-eq">К(−): ' + fmt(e.k) + "<br>А(+): " + fmt(e.a) + "<br>" + fmt(e.eq) + '</p><p class="tnote">' + fmt(e.t) + " Есеп Фарадей заңымен: n = I·t/(z·F), F = 96 485 Кл/моль; газ көлемі 25 °C, 1 атм үшін (24,5 л/моль), ток бойынша шығым 100 % деп алынған.</p></div>";
      },
      b: function (X, it, a) { var k = it.k; if (a.slice(0, 2) === "s-") elReset(it, a.slice(2)); else if (a === "on") { if (!k.on && k.t > 0 && (k.t >= 1800 || Math.max(elRes(k).vk, elRes(k).va) >= 20)) elReset(it, k.s); it.k.on = !it.k.on; snd("click"); } else if (a === "ion") { k.ion = !k.ion; it.pt.ig.visible = k.ion; } else if (a === "rst") elReset(it, k.s); X.refresh(); },
      r: function (X, it, n, v) { it.k.I = v; live(it, { I: nf2(v, 1) + " А" }); }
    };

    /* ================= 3. Гальвани элементі ================= */
    var ME = { Mg: [-2.37, 2, "#dfe3e6", "", "магний"], Al: [-1.66, 3, "#cfd5da", "", "алюминий"], Zn: [-.76, 2, "#a9b2ba", "", "мырыш"], Fe: [-.44, 2, "#7d8388", "#cfe3cf", "темір"], Ni: [-.25, 2, "#c2bfae", "#59b27a", "никель"], Pb: [-.13, 2, "#6f757c", "", "қорғасын"], Cu: [.34, 2, "#b8623a", "#4c9fd6", "мыс"], Ag: [.8, 1, "#e6e9ec", "", "күміс"] }, CS = [1, .1, .01, .001];
    function mkGv() {
      h(); var g = new T.Group(), P = { g: g, r: .84, top: .05 }, q; q = mesh(new T.BoxGeometry(1.56, .04, .84), mat("#3c4654", .55, .4), 0, .02, 0); q.userData.noPick = 0; g.add(q);
      q = mesh(new T.BoxGeometry(.46, .3, .16), mat("#2f5d8c", .5, .1), 0, .78, -.3); g.add(q); g.add(mesh(new T.CylinderGeometry(.018, .018, .62, 12), l3mats().steel, 0, .34, -.32)); P.sc = screen(.36, .17, 360, 170); P.sc.position.set(0, .79, -.217); g.add(P.sc);
      P.lamp = mesh(new T.SphereGeometry(.05, 20, 14), H.std(new T.MeshStandardMaterial({ color: H.C("#fff6dc"), emissive: H.C("#ffcf66"), emissiveIntensity: 0, roughness: .15, transparent: true, opacity: .75 })), 0, 1.02, -.3, 5); g.add(P.lamp); g.add(mesh(new T.CylinderGeometry(.03, .034, .05, 16), l3mats().steelD, 0, .955, -.3)); P.gw = new T.Sprite(H.std(new T.SpriteMaterial({ map: glowT(), color: H.C("#ffd27a"), transparent: true, opacity: 0, depthWrite: false, blending: T.AdditiveBlending }))); P.gw.position.set(0, 1.02, -.28); P.gw.scale.setScalar(.5); P.gw.userData.noPick = 1; P.gw.renderOrder = 8; g.add(P.gw); P.ll = new T.PointLight(H.C("#ffd98a"), 0, 1.6); P.ll.position.set(0, 1.05, -.2); g.add(P.ll);
      function side(s) {
        var o = { s: s, g: new T.Group() }; o.g.position.set(s * .42, .04, .08); g.add(o.g); o.g.add(glassL([[.235, 0], [.265, .015], [.27, .4], [.282, .41], [.282, .418], [.262, .418], [.257, .03], [.24, .014], [0, .012]], 40)); o.lq = liquid(o.g, [[0, .014], [.24, .015], [.256, .03], [.261, .4]], .014, "#d3e7ef", .25); o.lq.set(.3);
        o.pl = mesh(new T.BoxGeometry(.12, .5, .022, 6, 24, 1), mat("#aaaaaa", .42, .5), s * .06, .31, 0, 1); o.g.add(o.pl); o.cp = mesh(new T.BoxGeometry(.13, .27, .032, 10, 20, 2), mat("#b8623a", .8, .2), s * .06, .16, 0, 3.5); var ps = o.cp.geometry.attributes.position; for (var i = 0; i < ps.count; i++) ps.setZ(i, ps.getZ(i) * (1 + .22 * Math.sin(ps.getX(i) * 61 + 1) * Math.cos(ps.getY(i) * 47))); o.cp.geometry.computeVertexNormals(); o.cp.visible = false; o.cp.material.transparent = true; o.cp.material.opacity = .86; o.g.add(o.cp);
        o.w = tube([[s * .48, .58, .08], [s * .48, .72, .06], [s * .42, .84, -.1], [s * .3, .8, -.22], [s * .23, .72, -.3]], .01, mat(s < 0 ? "#2a2f36" : "#c9302c", .5), 1, 50); g.add(o.w); o.cl = mesh(new T.BoxGeometry(.05, .06, .05), l3mats().steelD, s * .48, .59, .08); g.add(o.cl); return o;
      }
      P.L = side(-1); P.R = side(1);
      P.br = tube([[-.3, .16, .2], [-.3, .42, .2], [-.26, .52, .2], [-.16, .56, .2], [.16, .56, .2], [.26, .52, .2], [.3, .42, .2], [.3, .16, .2]], .034, mat("#e9eef0", .15, 0, .6), 4, 60); g.add(P.br); [-1, 1].forEach(function (s) { P.br.add(mesh(new T.CylinderGeometry(.036, .036, .03, 14), mat("#f6f4ee", .95), s * .3, .165, .2, 4)); });
      P.el = []; for (var i = 0; i < 16; i++) { q = mesh(new T.SphereGeometry(.015, 10, 8), H.std(new T.MeshBasicMaterial({ color: H.C("#2f7df0") })), 0, 0, 0, 6); q.visible = false; g.add(q); P.el.push(q); }
      P.tg = new T.Group(); g.add(P.tg); return P;
    }
    function nern(m, c) { return ME[m][0] + .05916 / ME[m][1] * Math.log(c) / Math.LN10; }
    function gvE(k) { var a = nern(k.L, k.cl), b = nern(k.R, k.cr); return { l: a, r: b, E: Math.abs(b - a), an: a <= b ? "L" : "R", z: Math.abs(b - a) < 5e-4 }; }
    function gvSet(it, o) {
      var P = it.pt, k = it.k = Object.assign({ L: "Zn", R: "Cu", cl: 1, cr: 1, br: 1, on: 0, w: 0 }, it.k, o); it.kdone = it.kdone || {}; if (o && (o.L || o.R || o.cl || o.cr)) k.w = 0;
      [["L", "cl"], ["R", "cr"]].forEach(function (z) { var s = P[z[0]], m = ME[k[z[0]]]; s.pl.material.color.copy(H.C(m[2])); s.pl.scale.set(1, 1, 1); s.cp.visible = false; s.lq.col(m[3] || "#d3e7ef", m[3] ? .35 + 1.5 * Math.pow(k[z[1]], .45) : .25); });
      var e = gvE(k); while (P.tg.children.length) P.tg.remove(P.tg.children[0]); [["L", -1], ["R", 1]].forEach(function (z) { var an = e.an === z[0], l = label(k[z[0]] + (e.z ? "" : an ? " · анод (−)" : " · катод (+)"), an && !e.z ? "#1f3f8f" : "#b02420", .085); l.position.set(z[1] * .56, 1.0, .1); P.tg.add(l); });
    }
    function gvOK(k) { return k.br && k.on && !gvE(k).z; }
    function gvTick(X, it, dt, t) {
      var k = it.k, P = it.pt, e = gvE(k), run = gvOK(k), a = P[e.an], c = P[e.an === "L" ? "R" : "L"]; P.L.lq.tick(dt, t); P.R.lq.tick(dt, t); P.br.visible = !!k.br; P.sc.show(k.br ? nf2(e.E, 2) + " В" : "0,00 В", k.br ? (k.on ? "шам қосулы" : "вольтметр") : "тізбек ашық");
      var b = run ? clamp((e.E - .25) / 1.6, 0, 1) : 0; P.lamp.material.emissiveIntensity += (b * 2.2 - P.lamp.material.emissiveIntensity) * Math.min(1, dt * 5); P.ll.intensity = P.lamp.material.emissiveIntensity * .35; P.gw.material.opacity = clamp(P.lamp.material.emissiveIntensity * .55, 0, 1);
      P.el.forEach(function (q, i) { q.visible = run; if (!run) return; var f = (i / P.el.length + t * (.06 + .05 * e.E)) % 1; if (f < .5) a.w.curve.getPointAt(Math.min(1, f * 2), q.position); else c.w.curve.getPointAt(Math.max(0, 1 - (f - .5) * 2), q.position); q.position.z += .013; });
      if (run) { k.w = Math.min(1, k.w + dt / 22 * clamp(e.E, .3, 1.5)); var m = ME[k[e.an === "L" ? "R" : "L"]]; a.pl.scale.set(1 - .1 * k.w, 1, 1 - .45 * k.w); c.cp.visible = k.w > .02; c.cp.material.color.copy(H.C(m[2])); c.cp.scale.set(.95 + .06 * k.w, 1, .72 + .9 * k.w); if (k.w > .3 && !it.kdone.run) { it.kdone.run = 1; X.refresh(); } }
    }
    function gcd(a, b) { return b ? gcd(b, a % b) : a; }
    function ion(m) { return m + "^{" + (ME[m][1] > 1 ? ME[m][1] : "") + "+}"; }
    L3X.names.galv = "Гальвани элементі"; L3X.hints.galv = "Панельден екі металды таңдап, вольтметр көрсетуін салыстырыңыз";
    L3X.pn.galv = {
      h: function (X, it) {
        var k = it.k; if (!k) return ""; var e = gvE(k), A = e.an === "L" ? k.L : k.R, C = e.an === "L" ? k.R : k.L, ca = e.an === "L" ? k.cl : k.cr, cc = e.an === "L" ? k.cr : k.cl, za = ME[A][1], zc = ME[C][1], l = za * zc / gcd(za, zc), na = l / za, nc = l / zc, N = function (n) { return n > 1 ? n : ""; };
        function sel(n, v, t) { return '<label>' + t + ' <select data-s="' + n + '">' + Object.keys(ME).map(function (m) { return '<option value="' + m + '"' + (m === v ? " selected" : "") + ">" + m + " (" + ME[m][4] + ")</option>"; }).join("") + "</select></label>"; }
        function cs(n, v) { return '<label>c(ион) <select data-s="' + n + '">' + CS.map(function (c) { return '<option value="' + c + '"' + (c === v ? " selected" : "") + ">" + String(c).replace(".", ",") + " М</option>"; }).join("") + "</select></label>"; }
        var s = '<div class="l3-card l3-titr l3k"><h3>Гальвани элементі</h3><div class="l3k-2">' + sel("L", k.L, "Сол жақ") + cs("cl", k.cl) + sel("R", k.R, "Оң жақ") + cs("cr", k.cr) + '</div><div class="row">' + btn("br", k.br ? "Тұз көпірін алу" : "Тұз көпірін қою") + btn("on", k.on ? "Шамды ажырату" : "Шамды қосу", null, !k.on) + "</div>";
        if (!k.br) return s + '<p role="status">Тұз көпірі жоқ: иондар қозғала алмайды, тізбек тұйықталмаған, кернеу 0 В.</p></div>';
        if (e.z) return s + "<p>Екі жақ бірдей, потенциалдар айырымы жоқ: E = 0. Металды немесе концентрацияны өзгертіңіз.</p></div>";
        s += '<p class="l3k-eq">(−) ' + A + " | " + fmt(ion(A)) + " (" + String(ca).replace(".", ",") + " М) || " + fmt(ion(C)) + " (" + String(cc).replace(".", ",") + " М) | " + C + ' (+)</p><div class="tblw"><table class="l3k-t"><tbody><tr><th>Анод (−), тотығу</th><td>' + fmt(A + " − " + N(za) + "e^{-} → " + ion(A)) + "</td></tr><tr><th>Катод (+), тотықсыздану</th><td>" + fmt(ion(C) + " + " + N(zc) + "e^{-} → " + C) + "</td></tr>";
        if (A !== C) s += "<tr><th>Жалпы теңдеу</th><td>" + fmt(N(na) + A + " + " + N(nc) + ion(C) + " → " + N(na) + ion(A) + " + " + N(nc) + C) + "</td></tr><tr><th>E° = E°(К) − E°(А)</th><td>" + nf2(ME[C][0], 2) + " − (" + nf2(ME[A][0], 2) + ") = " + nf2(ME[C][0] - ME[A][0], 2) + " В</td></tr>";
        return s + "<tr><th>E (Нернст, 25 °C)</th><td><b>" + nf2(e.E, 2) + ' В</b></td></tr></tbody></table></div><p class="tnote">' + (A === C ? "Бұл — концентрациялық элемент: электрон сұйық ерітіндіден концентрлі ерітіндіге қарай жүреді. " : "Электрон анодтан катодқа сыртқы тізбекпен жүреді. Анод ериді, катодта металл бөлінеді. ") + "Нернст теңдеуі: E = E° + (0,059/z)·lg c(ион)." + (A === "Al" || C === "Al" || A === "Mg" || C === "Mg" ? " Al мен Mg беті оксидпен қапталатындықтан, нақты кернеу есептегеннен төмен болады." : "") + "</p></div>";
      },
      b: function (X, it, a) { var k = it.k; if (a === "br") { k.br = k.br ? 0 : 1; it.kdone.br = 1; } else if (a === "on") k.on = k.on ? 0 : 1; snd("click"); X.refresh(); },
      s: function (X, it, n, v) { var o = {}; o[n] = n === "L" || n === "R" ? v : +v; gvSet(it, o); if (n[0] === "c") it.kdone.c = 1; X.refresh(); }
    };

    /* ================= тізілімге қосу ================= */
    var MK = { gaskit: mkGas, elyz: mkEl, galv: mkGv }, INI = { gaskit: function (it) { gasReset(it, "H2"); }, elyz: function (it) { elReset(it, "CuCl2"); }, galv: function (it) { gvSet(it, {}); } }, TK = { gaskit: gasTick, elyz: elTick, galv: gvTick }, t0 = 0;
    var mk0 = L3X.mk, tk0 = L3X.tick;
    L3X.mk = function (id) { if (MK[id]) { var o = MK[id](); o.g.scale.setScalar(1.15); o.r *= 1.1; return o; } return mk0.apply(this, arguments); };
    /* үлкен құралға үстелдің ортасынан орын: жолындағы бос заттар шетке жылжиды */
    KIT.spot = function (items, id, r, tw) {
      if (!MK[id]) return null;
      function hit(x, z, rr, o, f) { return Math.hypot(o.x - x, o.z - z) < f * (o.r + rr); }
      var O = items.map(function (it) { return { it: it, x: it.g.position.x, z: it.g.position.z, r: it.r, fix: it.fixed || it.on || it.load || it.busy || it.kind === "tool" }; }), c = null;
      [[0, .6], [2.4, .6], [-2.4, .6]].some(function (p) { if (O.every(function (o) { return !o.fix || !hit(p[0], p[1], r, o, .78); })) { c = p; return true; } });
      if (!c) return null;
      var K = { x: c[0], z: c[1], r: r, me: 1 }; O.push(K); function bad(x, z, rr) { return hit(x, z, rr, K, .95) || (z > -.8 && Math.abs(x - K.x) < (r + rr) * .9); }
      O.forEach(function (o) {
        if (o.me || o.fix || !bad(o.x, o.z, o.r)) return;
        var best = null, bd = 1e9; for (var x = -4; x <= 4; x += .4) for (var z = -1.2; z <= 1.3; z += .5) { var dd = Math.hypot(x - o.x, z - o.z); if (dd < bd && O.every(function (q) { return q === o || (q.me ? !bad(x, z, o.r) : !hit(x, z, o.r, q, .85)); })) { bd = dd; best = [x, z]; } }
        if (!best) return; var x0 = o.x, z0 = o.z, g = o.it.g; o.x = best[0]; o.z = best[1];
        tw(.4, function (f) { g.position.x = x0 + (best[0] - x0) * f; g.position.z = z0 + (best[1] - z0) * f; }, null);
      });
      return c;
    };
    function focus(X, it) { var a = window.L3APP, c = a && a.cm; if (!c) return; var f = { tx: c.tx, ty: c.ty, tz: c.tz, zoom: c.zoom }, p = it.g.position, to = { tx: p.x, ty: .5, tz: p.z, zoom: Math.min(c.zoom, .5) }; X.tw(.7, function (q) { Object.keys(to).forEach(function (k) { if (typeof f[k] === "number") c[k] = f[k] + (to[k] - f[k]) * q; }); }); }
    L3X.tick = function (X, it, dt) {
      if (!MK[it.id]) return tk0.apply(this, arguments); KIT.X = X; t0 += dt;
      try { if (!it.k) { it.g.traverse(function (m) { if (m.isMesh && m.userData.noPick) m.receiveShadow = false; }); INI[it.id](it); ALL.push(it); if (!X.S.sel || X.S.sel.kind !== "vessel" || X.S.exp) X.select(it); X.refresh(); focus(X, it); } if (dt > 0) TK[it.id](X, it, dt, t0); } catch (e) { if (!KIT.er) { KIT.er = 1; console.error("L3KIT", e && e.stack); } }
    };
    /* үстелден алынған құралдың жадын босату */
    var ALL = [], kt0 = L3NX.kit; L3NX.kit = function () { if (kt0) kt0.apply(this, arguments); if (!ALL.length) return; ALL = ALL.filter(function (it) { if (it.g.parent) return true; it.g.traverse(function (m) { if (m.geometry && m.geometry !== KIT.dg && !m.isSprite) m.geometry.dispose(); if (m.material && m.material.map && (m.isSprite || m.material.isMeshBasicMaterial)) { m.material.map.dispose(); m.material.dispose(); } }); return false; }); };
    L3X.pb = function (X, root, it) {
      var p = L3X.pn[it.id]; if (!p) return; Array.prototype.forEach.call(root.querySelectorAll(".l3k [data-k]"), function (b) { b.onclick = function () { p.b(X, it, b.getAttribute("data-k")); }; }); Array.prototype.forEach.call(root.querySelectorAll(".l3k [data-r]"), function (b) { b.oninput = function () { p.r(X, it, b.getAttribute("data-r"), +b.value); }; }); Array.prototype.forEach.call(root.querySelectorAll(".l3k [data-s]"), function (b) { b.onchange = function () { p.s(X, it, b.getAttribute("data-s"), b.value); }; });
    };
    function tl(id, f) { return function (S) { return S.items.some(function (i) { return i.id === id && i.k && f(i.k, i.kdone || {}, i); }); }; }
    L3EXP.push(
      { id: "gas3", t: "Газдарды алу және анықтау: H₂, O₂, CO₂", items: [["t", "gaskit"]], why: "Сутек «пах» еткен дыбыспен жанады, оттекте шоқтанған шырпы қайта жанады, көміртек диоксиді әк суын лайландырады. Аз еритін газды суды ығыстырып, ауадан ауыр газды ауаны ығыстырып жинайды.", steps: [["H₂ алып, жанған шырпымен сынаңыз", tl("gaskit", function (k, d) { return d.H2fire; })], ["O₂ алып, шоқтанған шырпымен сынаңыз", tl("gaskit", function (k, d) { return d.O2glow; })], ["CO₂ алып, әк суымен сынаңыз", tl("gaskit", function (k, d) { return d.CO2lime; })], ["«Белгісіз газ» тапсырмасын шешіңіз", tl("gaskit", function (k, d) { return d.unk; })]] },
      { id: "elyz1", t: "Электролиз: катод пен анодта не бөлінеді", items: [["t", "elyz"]], why: "Катодта тотықсыздану, анодта тотығу жүреді. Cu²⁺ судан оңай тотықсызданады, ал Na⁺ пен K⁺ сулы ерітіндіде тотықсызданбайды, олардың орнына су тотықсызданады. Масса мен көлем Фарадей заңымен есептеледі.", steps: [["CuCl₂ ерітіндісіне ток жіберіңіз: катодта мыс бөлінеді", tl("elyz", function (k, d) { return d.CuCl2; })], ["Na₂SO₄ ерітіндісін таңдап, H₂ : O₂ көлем қатынасын тексеріңіз", tl("elyz", function (k, d) { return d.Na2SO4; })], ["KI ерітіндісін электролиздеңіз: екі электрод маңындағы түсті салыстырыңыз", tl("elyz", function (k, d) { return d.KI; })]] },
      { id: "galv1", t: "Гальвани элементі: Zn–Cu және басқа жұптар", items: [["t", "galv"]], why: "Потенциалы төмен металл — анод, ол ериді; электрон сыртқы тізбекпен катодқа барады. E° = E°(катод) − E°(анод). Zn–Cu жұбы үшін E° = 0,34 − (−0,76) = 1,10 В.", steps: [["Zn мен Cu жұбына шамды қосып, электрон ағынын бақылаңыз", tl("galv", function (k, d) { return d.run; })], ["Тұз көпірін алып, кернеудің нөлге түсетінін көріңіз", tl("galv", function (k, d) { return d.br; })], ["Кернеуі 1,5 В-тан жоғары жұп табыңыз", tl("galv", function (k) { return gvE(k).E > 1.5; })], ["Ион концентрациясын өзгертіп, Нернст теңдеуін тексеріңіз", tl("galv", function (k, d) { return d.c; })]] }
    );
    KIT.tools = [["gaskit", "Газ жинау құралы", "#7fb2c9", "H₂, O₂, CO₂ алу және сынау"], ["elyz", "Электролиз ұяшығы", "#c07a4a", "ток, Фарадей заңы"], ["galv", "Гальвани элементі", "#2f5d8c", "электрод потенциалы, кернеу"]];
    KIT.label = label;
    try { var A = window.L3APP; if (A && A.refresh) A.refresh(); } catch (e) {}
  }
  boot();
})();
/* L3KIT-END */