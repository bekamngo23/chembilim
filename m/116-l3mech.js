/* L3MECH-BEGIN */
/* chembilim · L3MECH (V344): 3D зертхана — жұмыс алдындағы қорғаныс терезесі, ықшам басқару, қолмен шайқау мен араластыру,
   вортекс, орбиталық шайқағыш, центрифуга, су моншасы, тартпа шкафтың терезесі мен ауа ағыны. */
(function boot(n) {
  if (window.L3MECH) return;
  if (!window.L3X || !L3X.mk || !window.L3NX || !window.L3KIT || !window.L3EXP || !window.L3LOC || !window.L3PRO || typeof window.lab3dPage !== "function") { if ((n || 0) < 900) setTimeout(function () { boot((n || 0) + 1); }, 60); return; }
  var T = window.THREE, H = L3NX.h, PI = Math.PI, M = window.L3MECH = { T: { vortex: 1, shaker: 1, centr: 1, bath: 1 } }, WORN = false, R = null, root = null;
  function snd(k) { try { sfx(k); } catch (e) {} }
  function $(s, r) { return (r || root).querySelector(s); }
  function A() { return window.L3APP; }
  function mat(c, r, m, o) { var q = H.std(new T.MeshStandardMaterial({ color: H.C(c), roughness: r == null ? .5 : r, metalness: m || 0 })); if (o != null) { q.transparent = true; q.opacity = o; q.depthWrite = false; } return q; }
  function add(g, ge, m, x, y, z) { var o = new T.Mesh(ge, m); o.position.set(x || 0, y || 0, z || 0); g.add(o); return o; }
  function rbox(w, h, d, r) { var s = new T.Shape(), a = w / 2, b = d / 2; s.moveTo(-a + r, -b); s.lineTo(a - r, -b); s.quadraticCurveTo(a, -b, a, -b + r); s.lineTo(a, b - r); s.quadraticCurveTo(a, b, a - r, b); s.lineTo(-a + r, b); s.quadraticCurveTo(-a, b, -a, b - r); s.lineTo(-a, -b + r); s.quadraticCurveTo(-a, -b, -a + r, -b); var g = new T.ExtrudeGeometry(s, { depth: h - .04, bevelEnabled: true, bevelThickness: .02, bevelSize: .02, bevelSegments: 3, curveSegments: 8 }); g.rotateX(-PI / 2); g.translate(0, .02, 0); return g; }
  function cyl(a, b, h, n) { return new T.CylinderGeometry(a, b, h, n || 40); }
  /* сандық табло */
  function disp(w, h) { var cv = document.createElement("canvas"); cv.width = 256; cv.height = Math.round(256 * h / w); var g = cv.getContext("2d"), t = new T.CanvasTexture(cv); t.colorSpace = T.SRGBColorSpace; var q = new T.Mesh(new T.PlaneGeometry(w, h), H.std(new T.MeshBasicMaterial({ map: t }))), last = null; q.show = function (s, c) { if (s + c === last) return; last = s + c; g.fillStyle = "#10202a"; g.fillRect(0, 0, 256, cv.height); g.fillStyle = c || "#8fe3ff"; g.font = "700 " + Math.round(Math.min(cv.height * .6, 400 / Math.max(4, s.length))) + "px system-ui,sans-serif"; g.textAlign = "center"; g.textBaseline = "middle"; g.fillText(s, 128, cv.height * .54); t.needsUpdate = true; }; q.show("0"); return q; }
  var steel = function () { return mat("#c9d0d5", .28, .85); }, white = function () { return mat("#e9edef", .38, .05); }, dark = function () { return mat("#262e35", .6, .05); }, blue = function () { return mat("#2f6db3", .45, .05); };

  /* ================= құралдар ================= */
  var MK = {
    vortex: function () {
      var g = new T.Group(), b = add(g, cyl(.3, .44, .4), white(), 0, .22, 0); add(g, cyl(.46, .47, .04), dark(), 0, .02, 0); add(g, cyl(.301, .32, .05), blue(), 0, .4, 0);
      var cup = new T.Group(); g.add(cup); add(cup, l3lathe([[0, .44], [.14, .44], [.2, .5], [.22, .56], [.19, .565], [.1, .5], [0, .49]], 36), dark());
      var k = add(g, cyl(.07, .07, .05, 24), dark(), .16, .17, .385); k.rotation.x = PI / 2 - .3; var d = disp(.26, .1); d.position.set(-.1, .2, .395); d.rotation.x = -.3; g.add(d);
      return { g: g, r: .5, top: .46, cup: cup, d: d, b: b };
    },
    shaker: function () {
      var g = new T.Group(); add(g, rbox(1.5, .3, 1.1, .08), white(), 0, 0, 0); var p = new T.Group(); g.add(p);
      add(p, rbox(1.56, .05, 1.16, .08), steel(), 0, .345, 0); add(p, rbox(1.44, .012, 1.04, .06), dark(), 0, .392, 0);
      add(g, cyl(.16, .16, .06), dark(), 0, .33, 0);
      for (var i = 0; i < 4; i++) { var a = i * PI / 2 + PI / 4, c = add(p, rbox(.1, .16, .03, .01), steel(), Math.cos(a) * .56, .4, Math.sin(a) * .5); c.rotation.y = -a + PI / 2; }
      var d = disp(.34, .12); d.position.set(-.45, .17, .572); g.add(d); var k = add(g, cyl(.06, .06, .05, 24), blue(), .5, .17, .58); k.rotation.x = PI / 2;
      return { g: g, r: .84, top: .41, pl: p, d: d };
    },
    centr: function () {
      var g = new T.Group(); add(g, l3lathe([[0, 0], [.8, 0], [.86, .04], [.9, .3], [.86, .56], [.8, .62], [.7, .62], [.68, .58], [.66, .2], [0, .2]], 56), white()); add(g, l3lathe([[.66, .205], [0, .205]], 40), dark());
      add(g, l3lathe([[.882, .1], [.906, .28], [.895, .34]], 56), blue());
      var rt = new T.Group(); rt.position.y = .3; g.add(rt); add(rt, l3lathe([[0, .2], [.1, .2], [.16, .14], [.5, .02], [.56, -.04], [.5, -.08], [0, -.08]], 48), steel()); add(rt, cyl(.06, .06, .1, 20), dark(), 0, .22, 0);
      var tb = []; for (var i = 0; i < 8; i++) { var a = i * PI / 4, h = new T.Group(); h.rotation.y = a; rt.add(h); var q = new T.Group(); q.position.set(.34, .09, 0); q.rotation.z = -.95 + PI; h.add(q); add(q, cyl(.07, .07, .06, 20), dark(), 0, 0, 0); if (i % 4 === 0) { var l = add(q, cyl(.045, .045, .2, 18), mat("#cfe4ee", .2, 0, .8), 0, -.06, 0), s = add(q, new T.SphereGeometry(.046, 16, 10), mat("#ffffff", .8), 0, .04, 0), c = add(q, cyl(.055, .055, .05, 18), blue(), 0, -.18, 0); q.visible = true; l.visible = s.visible = c.visible = false; tb.push({ l: l, s: s, c: c }); } }
      var ld = new T.Group(); ld.position.set(0, .63, -.74); g.add(ld); add(ld, l3lathe([[0, .12], [.4, .1], [.68, .05], [.76, 0], [.73, 0], [.66, .035], [.4, .08], [0, .1]], 48), mat("#9fc4dc", .15, 0, .42), 0, 0, .74); add(ld, cyl(.05, .05, .5, 16), dark(), 0, 0, -.03).rotation.z = PI / 2; var hd = add(ld, rbox(.3, .05, .08, .02), dark(), 0, .02, 1.48);
      var d = disp(.46, .13); d.position.set(0, .33, .93); d.rotation.x = -.1; g.add(d); ld.rotation.x = -1.25; hd.castShadow = false;
      return { g: g, r: .96, top: .34, rt: rt, tb: tb, ld: ld, d: d };
    },
    bath: function () {
      var g = new T.Group(); add(g, rbox(1.5, .2, 1.5, .1), white(), 0, 0, 0); add(g, cyl(.72, .72, .03, 48), steel(), 0, .215, 0);
      var gl = add(g, l3lathe([[0, .235], [.68, .235], [.71, .27], [.71, .85], [.735, .87], [.69, .87], [.685, .28], [0, .255]], 56), l3mats().glass); gl.renderOrder = 6; gl.userData.shadow = 1;
      var w = add(g, cyl(.682, .682, .46, 48), mat("#8cc4de", .12, 0, .3), 0, .49, 0); w.renderOrder = 5; w.userData.shadow = 1;
      var d = disp(.4, .12); d.position.set(0, .11, .772); g.add(d); var k = add(g, cyl(.06, .06, .05, 24), blue(), .5, .11, .78); k.rotation.x = PI / 2; var lp = add(g, new T.SphereGeometry(.025, 12, 8), H.std(new T.MeshBasicMaterial({ color: 0x555555 })), -.5, .11, .775);
      return { g: g, r: .88, top: .26, d: d, lp: lp };
    }
  };
  var NM = { vortex: "Вортекс", shaker: "Орбиталық шайқағыш", centr: "Центрифуга", bath: "Су моншасы" };
  var mk0 = L3X.mk, tk0 = L3X.tick; L3X.mk = function (id) { return MK[id] ? MK[id]() : mk0.apply(this, arguments); };
  Object.keys(NM).forEach(function (k) { L3X.names[k] = NM[k]; });
  L3X.hints.vortex = "Сынауықты тостағанға қойып, төменгі «Қосу» батырмасын басыңыз: сұйық құйынға айналып, тез араласады";
  L3X.hints.shaker = "Колбаны не стақанды платформаға қойып, қосыңыз: ұзақ әрі бірқалыпты шайқайды";
  L3X.hints.centr = "Тұнбасы бар сынауықты салыңыз. Қарсы ұяға су құйылған теңгеретін сынауық өзі қойылады";
  L3X.hints.bath = "Ыдысты суға батырып, температураны таңдаңыз: ашық жалынсыз, 100 °C-тан асырмай қыздырады";
  L3KIT.tools.push(["vortex", "Вортекс", "#5d6b75", "сынауықты араластыру"], ["shaker", "Орбиталық шайқағыш", "#8fa0ab", "колбаларды шайқау"], ["centr", "Центрифуга", "#2f6db3", "тұнбаны бөлу"], ["bath", "Су моншасы", "#8cc4de", "жалынсыз қыздыру"]);

  function done(it, k) { (it.did = it.did || {})[k] = 1; }
  function resus(v) { if (v.view && v.view.ppt) { v.nx && (v.nx.sk = Math.min(v.nx.sk, .3)); } }
  function hot(X, it) { X.refresh(); }
  function start(X, it, on) {
    if (on && !it.load) { X.toast(NM[it.id] + ": алдымен үстіне ыдыс қойыңыз.", "warn"); return; }
    var v = it.load;
    if (on && it.id === "vortex" && v.id !== "tube") { X.toast("Вортекс тостағанына тек сынауық сияды. Колбаға орбиталық шайқағышты алыңыз.", "warn"); return; }
    if (on && it.id === "centr") { if (v.id !== "tube") { X.toast("Центрифуга ұясына тек сынауық сияды.", "warn"); return; } if (v.V.vol <= 0) { X.toast("Сынауық бос.", "warn"); return; } it.ct = 0; it.st = 1; it.busy = v.busy = true; snd("click"); X.jr("Сынауық центрифугаға салынды, қарсы ұяға массасы бірдей сынауық қойылды.", "", "ok"); X.refresh(); return; }
    it.run = on ? 1 : 0; snd("click"); if (it.id !== "bath") X.jr(on ? NM[it.id] + " қосылды." : NM[it.id] + " тоқтатылды.", "", "ok"); else X.jr(on ? "Су моншасы қосылды: " + (it.set || 60) + " °C." : "Су моншасы өшірілді.", "", "ok"); X.refresh();
  }
  var TK = {
    vortex: function (X, it, dt) { it.w = (it.w || 0) + ((it.run ? 1 : 0) - (it.w || 0)) * Math.min(1, dt * 5); it.a = (it.a || 0) + dt * 34 * it.w; var ox = Math.cos(it.a) * .028 * it.w, oz = Math.sin(it.a) * .028 * it.w; it.pt.cup.position.set(ox, 0, oz); it.pt.d.show(it.run ? "ҚОСУЛЫ" : "0"); var v = it.load; if (v && !v.busy && (it.w > .01 || it.nz)) { v.g.position.set(it.g.position.x + ox, it.g.position.y + it.pt.top, it.g.position.z + oz); it.nz = it.w > .01; v.mx = it.run ? 1 : 0; if (it.run) { it.tt = (it.tt || 0) + dt; if (it.tt > 1.5) done(it, "mix"); } } if (!v) it.run = 0; },
    shaker: function (X, it, dt) { it.w = (it.w || 0) + ((it.run ? 1 : 0) - (it.w || 0)) * Math.min(1, dt * 2.5); it.a = (it.a || 0) + dt * 13 * it.w; var ox = Math.cos(it.a) * .07 * it.w, oz = Math.sin(it.a) * .07 * it.w; it.pt.pl.position.set(ox, 0, oz); it.pt.d.show(it.run ? "ҚОСУЛЫ" : "0"); var v = it.load; if (v && !v.busy && (it.w > .01 || it.nz)) { v.g.position.set(it.g.position.x + ox, it.g.position.y + it.pt.top, it.g.position.z + oz); it.nz = it.w > .01; v.mx = it.run ? 1 : 0; if (it.run) { it.tt = (it.tt || 0) + dt; if (it.tt > 2) done(it, "mix"); } } if (!v) it.run = 0; },
    bath: function (X, it, dt) { var s = it.set || 60; if (it.tw == null) it.tw = 22; it.tw += ((it.run ? s : 22) - it.tw) * Math.min(1, dt * (it.run ? .35 : .05)); it.pt.d.show(Math.round(it.tw) + " °C"); it.pt.lp.material.color.set(it.run ? 0xe0562b : 0x555555); var v = it.load; if (v && v.V && v.V.temp < it.tw) v.V.temp = Math.min(it.tw, v.V.temp + (5 + (it.tw - v.V.temp) * .35) * dt + (v.V.temp > 40 ? 5 : 2) * dt); it.rf = (it.rf || 0) + dt; if (v && it.run && it.rf > 1) { it.rf = 0; if (X.S.sel === v || X.S.sel === it) X.refresh(); } if (v && v.V && v.V.temp > s - 5 && it.run) done(it, "heat"); if (it.run && it.tw > 55 && Math.random() < dt * 2.2) H.puff && steam(X, it); },
    centr: function (X, it, dt) {
      var P = it.pt, v = it.load; it.lo = it.lo == null ? 1 : it.lo; var want = it.st === 1 || it.st === 2 ? 0 : 1; it.lo += (want - it.lo) * Math.min(1, dt * 4); P.ld.rotation.x = -1.25 * it.lo; var on = it.st > 0 && v;
      P.tb.forEach(function (q, i) { q.l.visible = q.c.visible = !!on; q.s.visible = !!on && i === 0 && !!(v.view && v.view.ppt); });
      if (on) { v.g.visible = it.lo > .8 && it.st === 1; var c = v.view && v.view.col; P.tb[0].l.material.color.copy(H.C(c || "#cfe4ee")); if (v.view && v.view.ppt) P.tb[0].s.material.color.copy(H.C(v.view.ppt)); }
      it.ct = (it.ct || 0) + dt; var w = it.st === 2 ? Math.min(1, it.ct / 1.6) * Math.min(1, Math.max(0, (6.2 - it.ct) / 1.6)) : 0; P.rt.rotation.y += w * 26 * dt; P.d.show(it.st === 2 ? "АЙНАЛУДА" : on ? "ҚАҚПАҚ" : "0", it.st === 2 ? "#ffd98a" : "");
      if (it.st === 1 && it.ct > 1.1) { it.st = 2; it.ct = 0; snd("whoosh"); }
      else if (it.st === 2 && it.ct > 6.2) { it.st = 3; it.ct = 0; if (v && v.nx) { v.nx.sk = 1; v.nx.tb = 0; v.nx.hold = 0; v.nx.vo = 0; } }
      else if (it.st === 3 && it.ct > .9) { it.st = 0; it.busy = false; if (v) { v.busy = false; v.g.visible = true; v.g.rotation.z = 0; v.spun = 1; done(it, "spin"); X.jr(v.view && v.view.ppt ? "Центрифугалау аяқталды: тұнба сынауық түбіне тығыздалды, үстінде мөлдір ерітінді (центрифугат) қалды." : "Центрифугалау аяқталды: тұнба жоқ, ерітінді өзгерген жоқ.", "", "ok"); X.toast(v.view && v.view.ppt ? "Тұнба түбіне жиналды." : "Тұнба жоқ.", "ok"); snd("ok"); } X.refresh(); if (v) { off(X, v); it.lv = null; v.g.rotation.z = 0; } }
      if (it.lv && it.lv !== it.load) { it.lv.g.rotation.z = 0; it.lv = null; }
      if (it.load && !it.load.busy && !it.st) { it.lv = it.load; it.lv.g.position.set(it.g.position.x + .3, it.g.position.y + .3, it.g.position.z); it.lv.g.rotation.z = -.5; }
      if (!v && !it.st) it.busy = false;
    }
  };
  function steam(X, it) { var sp = steam.p || (steam.p = new T.SpriteMaterial({ map: dot(), transparent: true, opacity: .14, depthWrite: false })), s = new T.Sprite(H.std(sp.clone())); s.userData.noPick = 1; var x = it.g.position.x + (Math.random() - .5), z = it.g.position.z + (Math.random() - .5); s.position.set(x, .8, z); X.scene.add(s); X.tw(1.6, function (f) { s.position.y = .8 + f * .8; s.scale.setScalar(.2 + f * .5); s.material.opacity = .14 * Math.sin(PI * f); }, function () { X.scene.remove(s); s.material.dispose(); }); }
  function dot() { if (dot.t) return dot.t; var c = document.createElement("canvas"); c.width = c.height = 64; var g = c.getContext("2d"), q = g.createRadialGradient(32, 32, 0, 32, 32, 32); q.addColorStop(0, "#fff"); q.addColorStop(1, "rgba(255,255,255,0)"); g.fillStyle = q; g.fillRect(0, 0, 64, 64); return dot.t = new T.CanvasTexture(c); }
  L3X.tick = function (X, it, dt) { if (!MK[it.id]) return tk0.apply(this, arguments); try { TK[it.id](X, it, dt); } catch (e) { if (!M.er) { M.er = 1; console.error("L3MECH", e && e.stack); } } };

  /* ================= қолмен шайқау, шыны таяқша, аударып араластыру ================= */
  function stirOn(it, k) { it.mx = k; }
  var nt0 = L3NX.tick; L3NX.tick = function (X, dt) {
    X.S.items.forEach(function (it) { if (it.V && it.mx) { if (it.V.vol > 0) it.V.stir = true; } });
    nt0.apply(this, arguments); try { if (dt > 0) tick(X, dt); } catch (e) { if (!M.er3) { M.er3 = 1; console.error("L3MECH3", e && e.stack); } }
  };
  var ACT = {
    swirl: function (X, v) { var p = v.g.position, x = p.x, y = p.y, z = p.z, tb = v.id === "tube" || v.id === "cyl"; v.busy = true; stirOn(v, 1); snd("click"); X.tw(2.4, function (f) { var q = raw(f, 2.4), e = Math.min(1, q * 6, (1 - q) * 6), a = q * 2.4 * (tb ? 24 : 13); p.y = y + .3 * e; if (tb) { p.x = x + Math.sin(a) * .05 * e; v.g.rotation.z = Math.sin(a) * .13 * e; } else { p.x = x + Math.cos(a) * .1 * e; p.z = z + Math.sin(a) * .1 * e; } }, function () { p.set(x, y, z); v.g.rotation.z = 0; end(X, v, tb ? "Сынауық жеңіл сілкілеп араластырылды." : "Ыдыс айналдыра шайқалды."); }); },
    rod: function (X, v) { var g = new T.Group(), P = v.vm.P, m = H.std(new T.MeshStandardMaterial({ color: H.C("#dcebf1"), roughness: .05, transparent: true, opacity: .75 })); add(g, cyl(.022, .022, 1.7, 16), m, 0, .85, 0); add(g, new T.SphereGeometry(.026, 12, 8), m); g.traverse(function (o) { o.userData.noPick = 1; o.renderOrder = 3; }); v.g.add(g); v.busy = true; X.tw(3, function (f) { var q = raw(f, 3), e = Math.min(1, q * 7, (1 - q) * 7), a = q * 3 * 10, r = P.rad * .55; if (q > .1 && q < .9) stirOn(v, 1); g.position.set(Math.cos(a) * r, P.yb + .03 + (1 - e) * 1.4, Math.sin(a) * r); g.rotation.set(Math.sin(a) * .16, 0, -Math.cos(a) * .16); g.rotation.z -= .1; }, function () { v.g.remove(g); g.traverse(function (o) { o.geometry && o.geometry.dispose(); }); m.dispose(); end(X, v, "Ерітінді шыны таяқшамен араластырылды."); }); },
    flip: function (X, v) { var P = v.vm.P, c = new T.Group(), p = v.g.position, x = p.x, y = p.y, z = p.z, rr = v.id === "tube" ? .13 : .085; add(c, cyl(rr + .03, rr * .86, .16, 24), mat("#3b7f8f", .6), 0, P.top + .03, 0); c.children[0].userData.noPick = 1; v.g.add(c); v.busy = true; stirOn(v, 1); X.tw(4, function (f) { var q = raw(f, 4), e = Math.min(1, q * 8, (1 - q) * 8), a = Math.max(0, Math.sin(Math.max(0, Math.min(1, (q - .1) / .8)) * PI * 2 - PI / 2) * .5 + .5), h = P.top * .5; a *= 2.5 * (q > .05 && q < .95 ? 1 : 0); v.g.rotation.z = a; p.x = x + Math.sin(a) * h; p.y = y + .55 * e + h * (1 - Math.cos(a)); p.z = z; }, function () { v.g.rotation.z = 0; p.set(x, y, z); v.g.remove(c); end(X, v, "Ыдыс тығындалып, төңкеріп араластырылды."); }); }
  };
  /* X.tw жұмсартылған уақыт береді: бірқалыпты қозғалыс үшін кері айналдырамыз */
  function raw(f) { return f < .5 ? Math.sqrt(f / 2) : 1 - Math.sqrt((1 - f) / 2); }
  function end(X, v, t) { stirOn(v, 0); v.busy = false; v.mixed = 1; if (v.nx) v.nx.pp.copy(v.g.position); X.jr(t, "", "ok"); X.refresh(); }
  /* камера құралға бұрылады: әрекет кадрда көрінсін */
  function follow(X, t) { var c = A().cm, p = t.g.position, h = L3LOC.cur === "hood", to = { tx: p.x * .92, ty: t.def.top + (t.r > .7 ? .2 : .28), tz: p.z * .8, zoom: t.r > .7 ? .56 : .44, az: 0, el: t.id === "centr" ? .62 : h ? .22 : .36 }, f = {}; for (var k in to) f[k] = c[k]; X.tw(.8, function (q) { for (var k in to) c[k] = f[k] + (to[k] - f[k]) * q; }); }
  function place(X, v, t) { follow(X, t); if (v.on) { v.on.load = null; v.on.run = 0; } v.on = t; t.load = v; v.mx = 0; var p = t.g.position; snd("clink"); X.moveTo(v, p.x, p.y + t.def.top + .35, p.z, 0, .35, function () { X.moveTo(v, p.x, p.y + t.def.top, p.z, 0, .2, null); }); X.refresh(); }
  function off(X, v) { var t = v.on; if (!t) return; t.load = null; t.run = 0; v.on = null; v.mx = 0; X.moveTo(v, t.g.position.x + (t.g.position.x > 2.5 ? -1 : 1) * (t.r + .45), 0, t.g.position.z + .3, 0, .5, function () { X.placeFree(v); X.refresh(); }); }

  /* ================= әрекет жолағы ================= */
  var ICO = { swirl: '<path d="M8 4h8M9 4v5l-4 8a2.5 2.5 0 0 0 2.3 3.5h9.4A2.5 2.5 0 0 0 19 17l-4-8V4"/><path d="M3 8c-1 1-1 3 0 4M21 8c1 1 1 3 0 4"/>', rod: '<path d="M5 8h14l-1 11a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2zM17 2 10 17"/>', flip: '<path d="M12 3v4M8 7h8l-1 12a2 2 0 0 1-2 2h-2a2 2 0 0 1-2-2zM20 8a9 9 0 0 1 0 8M4 16a9 9 0 0 1 0-8"/>', go: '<path d="M7 5v14l11-7z"/>', stop: '<path d="M7 6h10v12H7z"/>', put: '<path d="M12 3v11M8 10l4 4 4-4M4 20h16"/>', off: '<path d="M12 15V4M8 8l4-4 4 4M4 20h16"/>' };
  function ic(k) { return '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + ICO[k] + "</svg>"; }
  function acts(S) {
    var s = S.sel, o = []; if (!s || s.busy) return o; var v = s.V ? s : s.load, t = s.V ? s.on : s;
    if (t && (M.T[t.id] || t.id === "stirrer" || t.id === "burner")) { var run = t.id === "burner" ? S.burnerLit : t.id === "stirrer" ? t.spin : t.run; o.push([run ? "stop" : "go", run ? (t.id === "burner" ? "Өшіру" : "Тоқтату") : t.id === "burner" ? "Жағу" : "Қосу", run ? "stop" : "go"]); if (t.id === "bath") o.push(["set"]); }
    if (v && v.on) o.push(["off", "Түсіру", "off"]);
    if (s.V && !s.on && s.V.vol > 0) { o.push(["swirl", "Шайқау", "swirl"]); if (s.id === "beaker" || s.id === "flask" || s.id === "evap") o.push(["rod", "Таяқшамен", "rod"]); if (s.id === "tube" || s.id === "vflask" || s.id === "cyl") o.push(["flip", "Төңкеріп", "flip"]); }
    if (s.V && !s.on) { var q = S.items.filter(function (i) { return M.T[i.id] && !i.load && !i.busy && (s.id === "tube" || i.id !== "vortex" && i.id !== "centr"); })[0]; if (q) o.push(["put:" + S.items.indexOf(q), { vortex: "Вортекске қою", shaker: "Шайқағышқа қою", centr: "Центрифугаға салу", bath: "Су моншасына қою" }[q.id], "put"]); }
    return o;
  }
  var lastB = "";
  function drawBar(X) {
    var bar = $(".l3m"); if (!bar) return; var a = acts(X.S), t = X.S.sel && (X.S.sel.V ? X.S.sel.on : X.S.sel), key = JSON.stringify(a) + (t && t.set || ""); if (key === lastB) return; lastB = key;
    bar.hidden = !a.length; bar.innerHTML = a.map(function (b) { return b[0] === "set" ? '<label>t° <input type="range" min="30" max="100" step="5" value="' + (t.set || 60) + '" aria-label="Су моншасының температурасы"><b>' + (t.set || 60) + " °C</b></label>" : '<button type="button" data-m="' + b[0] + '">' + ic(b[2]) + b[1] + "</button>"; }).join("");
  }
  function onBar(e) {
    var b = e.target.closest("[data-m]"), X = A() && A().X; if (!b || !X) return; var S = X.S, s = S.sel, k = b.dataset.m; if (!s || s.busy) return; var t = s.V ? s.on : s, v = s.V ? s : s.load;
    if (ACT[k]) { X.nA && X.nA(false, ""); ACT[k](X, s); } else if (k === "off") off(X, v); else if (k.indexOf("put:") === 0) place(X, s, S.items[+k.slice(4)]);
    else if (k === "go" || k === "stop") { var on = k === "go"; if (t.id === "burner") { S.burnerLit = on; snd(on ? "whoosh" : "off"); X.jr(on ? "Спирт шамы жағылды." : "Спирт шамы өшірілді.", "", "ok"); X.refresh(); } else if (t.id === "stirrer") { t.spin = on; snd("click"); X.jr(on ? "Магнитті араластырғыш қосылды." : "Араластырғыш өшірілді.", "", "ok"); X.refresh(); } else start(X, t, on); }
    drawBar(X);
  }

  /* ================= тартпа шкаф: терезе, ауа ағыны, улы газ ескертуі ================= */
  var TOX = { H2S: "H₂S", NH3: "NH₃", "H₂S": "H₂S", "NH₃": "NH₃", "NO₂": "NO₂", NO: "NO", "SO₂": "SO₂", "Cl₂": "Cl₂", "Br₂": "Br₂", "CO": "CO" }, AIR = null, airT = 0, sash = 45;
  function setSash(cm, X) { sash = cm; var q = L3LOC.sash; if (q) q.position.y = cm / 28; var o = $(".l3sash b"); if (o) { o.textContent = cm + " см"; o.parentNode.classList.toggle("bad", cm > 46); } airT = 5; }
  function air(X, dt) {
    var hood = L3LOC.cur === "hood"; if (AIR && AIR.parent !== X.scene) AIR = null; if (!hood || airT <= 0) { if (AIR) AIR.visible = false; return; } airT -= dt;
    if (!AIR) { AIR = new T.InstancedMesh(new T.BoxGeometry(.012, .012, .34), H.std(new T.MeshBasicMaterial({ color: 0x9fd8ff, transparent: true, opacity: .5, depthWrite: false })), 70); AIR.frustumCulled = false; AIR.userData.noPick = 1; AIR.renderOrder = 6; X.scene.add(AIR); }
    AIR.visible = true; AIR.material.opacity = .5 * Math.min(1, airT); var o = air.o || (air.o = new T.Object3D()), t = performance.now() / 1000, ys = sash / 28;
    for (var i = 0; i < 70; i++) { var r = function (k) { var v = Math.sin(i * 127.1 + k * 311.7) * 43758.5; return v - Math.floor(v); }, f = (t * (.32 + .1 * r(1)) * Math.min(1.4, 1.3 / ys + .3) + r(2)) % 1, y0 = .08 + r(3) * Math.max(.1, ys - .15), yb = [.08, 1.72, 3.33][i % 3], z = 3.4 - f * 5.7, k = Math.max(0, (f - .25) / .75); k = k * k * (3 - 2 * k); o.position.set(-4.8 + r(4) * 9.6, y0 + (yb - y0) * k, z); o.rotation.x = Math.atan2(yb - y0, 5) * (f > .25 ? 1 : 0); o.scale.setScalar(Math.sin(PI * f)); o.updateMatrix(); AIR.setMatrixAt(i, o.matrix); } AIR.instanceMatrix.needsUpdate = true;
  }
  /* жуғыш бөтелкенің корпусы ортадан ауытқыған: жапсырмасы корпустың үстіне қойылады */
  function washLabel(it) {
    var vis = null; it.g.children.forEach(function (c) { if (c.visible && !c.isMesh && c.children.length) vis = c; }); if (!vis) return; var ry = vis.rotation.y; if (it.wl === ry) return; it.wl = ry;
    if (it.wx == null) { var b = null, h = 0; it.g.updateMatrixWorld(true); vis.traverse(function (m) { if (!m.isMesh) return; var q = new T.Box3().setFromObject(m), s = q.getSize(new T.Vector3()); if (s.y > .6 && s.x < .45 && s.y > h) { h = s.y; b = q; } }); if (!b) return; it.wx = b.getCenter(new T.Vector3()).x - it.g.position.x; it.wr = ry; }
    var x = it.wx * (Math.cos(ry - it.wr) < 0 ? -1 : 1); it.g.children.forEach(function (c) { if (c.isMesh && c.visible && c.geometry.type === "PlaneGeometry" && Math.abs(c.rotation.x) < .5 && c.position.y > .1) c.position.x = x; });
  }
  function tick(X, dt) {
    X.S.items.forEach(function (it) { if (it.reg && it.reg.id === "water" && !it.busy) washLabel(it); });
    X.S.items.forEach(function (it) {
      if (it.V && !it.busy && it.mx && (!it.on || !it.on.run)) it.mx = 0;
      if (!it.V || it.tox || L3LOC.cur === "hood") return; var g = (it.view && it.view.gas || []).concat(it.V.gasT > 0 && it.V.gn ? [it.V.gn] : []).filter(function (x) { return TOX[x]; })[0];
      if (g) { it.tox = 1; X.jr(TOX[g] + " — улы газ: мұндай тәжірибе тартпа шкафта жасалады.", "", "err"); setTimeout(function () { X.toast(TOX[g] + " улы газ. Локациядан «Тартпа шкафты» таңдаңыз.", "err"); }, 1800); }
    });
    if (!root || !root.isConnected) return; air(X, dt); var w = $(".l3sash"); if (w) { var h = L3LOC.cur === "hood"; if (w.hidden === h) { w.hidden = !h; if (h) setSash(sash, X); } } drawBar(X);
  }

  /* ================= жұмыс алдындағы қорғаныс ================= */
  var PP = [["coat", "Халат", "түймеленген, мақтадан"], ["gog", "Көзілдірік", "жұмыс біткенше шешілмейді"], ["glo", "Қолғап", "нитрил"]];
  var FIG = '<svg viewBox="0 0 220 260" role="img" aria-label="Зертханашы"><path d="M62 260v-62c0-26 20-38 48-38s48 12 48 38v62z" fill="#8aa0ad"/><path d="M96 138h28v28c-6 8-22 8-28 0z" fill="#d9a67f"/><path d="M62 200c-14 10-22 34-16 56M158 200c14 10 22 34 16 56" stroke="#8aa0ad" stroke-width="22" stroke-linecap="round" fill="none"/><g data-on="coat"><path d="M56 260v-62c0-28 18-40 42-42l12 22 12-22c24 2 42 14 42 42v62z" fill="#fff" stroke="#b9c7cf" stroke-width="2"/><path d="M110 178v82M98 156l-10 22 14 8M122 156l10 22-14 8" fill="none" stroke="#b9c7cf" stroke-width="2"/><path d="M60 200c-15 12-22 34-15 50M160 200c15 12 22 34 15 50" stroke="#b9c7cf" stroke-width="28" stroke-linecap="round" fill="none"/><path d="M60 200c-15 12-22 34-15 50M160 200c15 12 22 34 15 50" stroke="#fff" stroke-width="24" stroke-linecap="round" fill="none"/><path d="M126 214h24v20h-24z" fill="none" stroke="#b9c7cf" stroke-width="2"/><circle cx="116" cy="206" r="2.5" fill="#8fa3ae"/><circle cx="116" cy="230" r="2.5" fill="#8fa3ae"/></g><circle cx="45" cy="252" r="13" fill="#e5b893"/><circle cx="175" cy="252" r="13" fill="#e5b893"/><g data-on="glo" fill="#3d7fc4" stroke="#2c62a0" stroke-width="1.5"><path d="M31 240q14-7 28 0l1 20H30zM161 240q14-7 28 0l1 20h-30z"/></g><path d="M74 92c0-30 14-46 36-46s36 16 36 46-16 56-36 56-36-26-36-56z" fill="#e5b893"/><path d="M70 96c-6-38 12-62 42-62 28 0 44 22 38 60-4-18-10-28-18-32-16 8-36 8-48 4-8 6-12 16-14 30z" fill="#3a2c24"/><g fill="#33261f"><circle cx="96" cy="98" r="3.4"/><circle cx="124" cy="98" r="3.4"/></g><path d="M101 126q9 6 18 0" stroke="#8d5a43" stroke-width="2.5" stroke-linecap="round" fill="none"/><path d="M110 102v10" stroke="#c98f6b" stroke-width="2.5" stroke-linecap="round"/><g data-on="gog"><path d="M70 92h80" stroke="#2c3b45" stroke-width="5"/><path d="M78 84h64q6 0 6 7v8q0 14-15 14-12 0-17-9-3-4-12 0-5 9-17 9-15 0-15-14v-8q0-7 6-7z" fill="#a9dcf5" fill-opacity=".62" stroke="#2c3b45" stroke-width="3"/><path d="M84 90l10 0M122 90l10 0" stroke="#fff" stroke-width="3" stroke-linecap="round"/></g></svg>';
  function gate() {
    var st = $(".l3-stage"), X = A().X; if (!st || $(".l3g")) return; var on = {}, d = document.createElement("div"); d.className = "l3g"; d.setAttribute("role", "dialog"); d.setAttribute("aria-label", "Қорғаныс құралдары");
    d.innerHTML = '<div class="l3g-c"><div class="l3g-f">' + FIG + '</div><div class="l3g-t"><h2>Алдымен қорғаныс құралдарын киіңіз</h2><div class="l3g-l">' + PP.map(function (p) { return '<button type="button" data-p="' + p[0] + '" aria-pressed="false"><i aria-hidden="true"></i><span><b>' + p[1] + "</b><small>" + p[2] + "</small></span></button>"; }).join("") + '</div><p>Аяқкиім жабық, шалбар ұзын болсын.</p><div class="l3g-b"><button type="button" class="btn pri" data-go disabled>Жұмысты бастау</button><button type="button" class="btn" data-all>Бәрін кию</button></div></div></div>';
    st.appendChild(d); root.classList.add("gated"); if (root.querySelector(".l3-cv")) root.querySelector(".l3-cv").tabIndex = -1;
    function up() { PP.forEach(function (p) { var b = d.querySelector('[data-p="' + p[0] + '"]'); b.setAttribute("aria-pressed", on[p[0]] ? "true" : "false"); d.querySelector('[data-on="' + p[0] + '"]').classList.toggle("on", !!on[p[0]]); }); d.querySelector("[data-go]").disabled = !(on.coat && on.gog && on.glo); }
    d.onclick = function (e) { var b = e.target.closest("button"); if (!b) return; if (b.dataset.p) { on[b.dataset.p] = !on[b.dataset.p]; snd("click"); up(); } else if (b.hasAttribute("data-all")) { PP.forEach(function (p) { on[p[0]] = 1; }); snd("click"); up(); d.querySelector("[data-go]").focus(); } else { WORN = true; X.S.ppe = true; X.jr("Қорғаныс киілді: көзілдірік, халат, қолғап.", "", "ok"); d.classList.add("out"); root.classList.remove("gated"); root.querySelector(".l3-cv").tabIndex = 0; setTimeout(function () { d.remove(); }, 260); X.refresh(); } };
    up();
  }
  /* ================= терезеге орнату ================= */
  function mount(box) {
    root = (box && box.querySelector && box.querySelector(".l3.nu")) || document.querySelector("#lbp .l3.nu") || document.querySelector(".l3.nu"); if (!root || !A() || !A().X || root.dataset.mech) return; root.dataset.mech = 1; lastB = ""; AIR = null;
    var st = $(".l3-stage"), br = $(".l3-br"), sp = $(".l3-setp"), X = A().X, z = document.createElement("div"); z.className = "l3z"; (function () { var c = $("[data-bar=cam]"); if (c) c.onclick = function () { view(1); }; })(); ["zin", "zout", "cam"].forEach(function (k) { var b = $("[data-bar=" + k + "]"); if (b) z.appendChild(b); }); if (sp) { sp.insertBefore(z, sp.firstChild); var pp = $(".l3-ppe"); sp.appendChild(pp); pp.onclick = function () { X.S.ppe = false; WORN = false; var s = $(".l3-set"); if (s) s.open = false; X.jr("Қорғаныс шешілді.", "", ""); X.refresh(); gate(); }; }
    var bar = document.createElement("div"); bar.className = "l3m"; bar.hidden = true; bar.setAttribute("role", "toolbar"); bar.setAttribute("aria-label", "Ыдыспен әрекет"); st.appendChild(bar); bar.onclick = onBar;
    bar.addEventListener("input", function (e) { var s = X.S.sel, t = s && (s.V ? s.on : s); if (t && t.id === "bath") { t.set = +e.target.value; e.target.nextSibling.textContent = t.set + " °C"; lastB = JSON.stringify(acts(X.S)) + t.set; } });
    var w = document.createElement("label"); w.className = "l3sash"; w.hidden = true; w.innerHTML = 'Терезе <input type="range" min="15" max="80" step="1" value="' + sash + '" aria-label="Тартпа шкаф терезесінің биіктігі"><b></b>'; st.appendChild(w);
    w.addEventListener("input", function (e) { var c = +e.target.value, o = sash; setSash(c, X); if (c > 46 && o <= 46) X.toast("Терезе 46 см-ден жоғары: зиянды бу бөлмеге шығуы мүмкін.", "warn"); });
    view(0); if (!L3LOC.v344) { L3LOC.v344 = 1; var ls = L3LOC.set; L3LOC.set = function (k) { ls.call(this, k); view(1); }; }
    if (WORN || X.S.ppe) { X.S.ppe = true; X.refresh(); } else gate();
  }
  /* тартпа шкафта камера терезенің астынан қарайды */
  function view(an) { var c = A() && A().cm, X = A() && A().X; if (!c) return; var h = L3LOC.cur === "hood", to = { el: h ? .2 : .46, zoom: h ? .84 : .8, az: 0, tx: 0, ty: h ? 1.0 : .62, tz: .1 }, f = {}; for (var k in to) f[k] = c[k]; if (!an) { for (k in to) c[k] = to[k]; return; } X.tw(.7, function (q) { for (var k in to) c[k] = f[k] + (to[k] - f[k]) * q; }); }
  var lp0 = window.lab3dPage; window.lab3dPage = function (a) { var r = lp0.apply(this, arguments); try { mount(a); } catch (e) { console.error("L3MECH mount", e && e.stack); } return r; };
  M.mount = mount; M.act = ACT; M.start = start; M.place = place;

  L3EXP.push({ id: "mech1", t: "Тұнбаны центрифугалап бөлу", items: [["v", "tube"], ["t", "centr"], ["r", "c_Ba"], ["r", "a_SO4"]], why: "Центрифугада ауыр бөлшектер сынауық түбіне тез ығысады. Ұсақ кристалды BaSO₄ өздігінен баяу шөгеді, ал центрифугада тез арада тығыз тұнбаға жиналады.", steps: [["Сынауыққа Ba²⁺ және SO₄²⁻ ерітінділерін құйыңыз", function (S) { return S.items.some(function (i) { return i.V && i.view && i.view.ppt; }); }], ["Сынауықты таңдап, «Шайқау» батырмасын басыңыз", function (S) { return S.items.some(function (i) { return i.mixed; }); }], ["Сынауықты центрифугаға салып, қосыңыз", function (S) { return S.items.some(function (i) { return i.spun; }); }]] });

  var Gx = ":root #main .l3.nu ", css = [
    [".l3-setp .btn.l3-ppe", "position:static!important;box-shadow:none!important;background:var(--note,var(--bench))!important;color:var(--ink)!important;justify-content:center;width:100%!important"],
    [".l3-setp", "width:230px;background:var(--surface)!important;color:var(--ink)!important;border:1px solid var(--line)!important;border-radius:14px!important;padding:10px!important;top:0!important;bottom:auto!important;right:50px!important"],
    [".l3z", "display:grid;grid-template-columns:repeat(3,1fr);gap:6px"], [".l3z .btn.l3-ib", "display:inline-flex!important;align-items:center;justify-content:center;width:auto!important;min-height:40px!important;padding:0!important;border:0!important;border-radius:10px!important;background:var(--note,var(--bench))!important;color:var(--ink)!important;box-shadow:none!important"],
    [".l3h", "bottom:10px!important;background:var(--surface)!important;backdrop-filter:none!important;-webkit-backdrop-filter:none!important;border:1px solid var(--line);border-radius:14px!important;box-shadow:0 2px 12px rgba(0,0,0,.14)!important;max-width:calc(100% - 420px)!important"],
    [".l3h-s:not(:has(.l3h-x))", "display:none!important"], [".l3h-b", "border:1px solid var(--line)!important;background:var(--bench)!important;color:var(--ink)!important"], [".l3h-s.on .l3h-b", "border-color:var(--pa)!important;box-shadow:none!important"], [".l3h-n", "display:none"], [".l3h-x", "background:#56646e!important"],
    [".l3h-all", "background:var(--pa)!important;border:0!important;color:var(--on-pa,#fff)!important;flex-direction:row!important;gap:8px!important;padding:0 16px!important;font-size:14px!important;font-weight:600!important;border-radius:10px!important;height:auto!important;min-height:46px"],
    [".l3h-all span", "display:inline!important"],
    [".l3i", "background:var(--surface)!important;color:var(--ink)!important;border:1px solid var(--line);z-index:9!important"], [".l3i-c", "background:var(--note,var(--bench))!important;color:var(--ink)!important"], [".l3i-q", "background:var(--bench)!important;color:var(--ink)!important;border:1px solid var(--line)!important"], [".l3i-it", "background:var(--bench)!important;border-color:var(--line)!important;color:var(--ink)"], [".l3i-it:hover", "border-color:var(--pa)!important;background:color-mix(in srgb,var(--pa) 10%,var(--surface))!important"], [".l3i-it svg [stroke=\"#e8f4fa\"]", "stroke:var(--ink2)"], [".l3i-it", "overflow-wrap:anywhere;hyphens:auto"], [".l3i h4", "text-transform:none!important;letter-spacing:0!important;font-size:13px!important;opacity:.75!important"],
    [".l3-seg", "background:var(--surface)!important;border:1px solid var(--line)!important;box-shadow:0 2px 12px rgba(0,0,0,.14)"], [".l3-seg button", "color:var(--ink2)!important"], [".l3-seg button.on", "background:color-mix(in srgb,var(--pa) 15%,var(--surface))!important;color:var(--pa)!important"],
    [".l3m", "position:absolute;left:50%;bottom:78px;transform:translateX(-50%);z-index:6;display:flex;gap:4px;padding:4px;border:1px solid var(--line);border-radius:13px;background:var(--surface);color:var(--ink);box-shadow:0 2px 12px rgba(0,0,0,.14);width:max-content;max-width:calc(100% - 20px);flex-wrap:wrap;justify-content:center"], [".l3m[hidden]", "display:none"],
    [".l3m button", "display:inline-flex;align-items:center;gap:7px;min-height:40px;padding:0 13px;border:0;border-radius:9px;background:none;color:var(--ink);font:600 14px/1 var(--f-read,inherit);cursor:pointer;white-space:nowrap"], [".l3m button:hover", "background:var(--note,var(--bench))"], [".l3m button[data-m=go]", "background:var(--pa);color:var(--on-pa,#fff)"],
    [".l3m label", "display:flex;align-items:center;gap:8px;padding:0 10px;font-size:14px"], [".l3m input,.l3sash input", "width:120px;accent-color:var(--pa)"],
    [".l3sash", "position:absolute;left:10px;top:54px;z-index:5;display:flex;align-items:center;gap:8px;min-height:36px;padding:0 12px;border-radius:10px;background:var(--surface);color:var(--ink);font-size:13.5px;box-shadow:0 2px 10px rgba(0,0,0,.15)"], [".l3sash[hidden]", "display:none"], [".l3sash b", "min-width:44px;font-variant-numeric:tabular-nums"], [".l3sash.bad b", "color:#c0392b"],
    [".l3g", "position:absolute;inset:0;z-index:12;display:grid;place-items:center;padding:12px;background:rgba(20,28,34,.5);transition:opacity .25s;overflow:auto"], [".l3g.out", "opacity:0"],
    [".l3g-c", "display:grid;grid-template-columns:200px minmax(0,330px);gap:26px;align-items:end;padding:26px 28px 0;border-radius:20px;background:var(--surface);color:var(--ink);overflow:hidden"], [".l3g-f svg", "display:block;width:100%"], [".l3g [data-on]", "opacity:0;transform:translateY(-14px);transition:opacity .25s,transform .25s"], [".l3g [data-on].on", "opacity:1;transform:none"],
    [".l3g h2", "margin:0 0 14px!important;padding:0!important;font-size:21px!important;line-height:1.25!important"], [".l3g-t", "padding-bottom:26px"], [".l3g p", "margin:12px 0 16px;font-size:14px;color:var(--ink2)"], [".l3g-l", "display:grid;gap:8px"],
    [".l3g-l button", "display:flex;align-items:center;gap:12px;min-height:50px;padding:6px 14px;border:1px solid var(--line);border-radius:12px;background:var(--surface);color:var(--ink);font:inherit;text-align:left;cursor:pointer"], [".l3g-l button[aria-pressed=true]", "border-color:var(--pa);background:color-mix(in srgb,var(--pa) 9%,var(--surface))"], [".l3g-l b", "display:block;font-size:15.5px"], [".l3g-l small", "font-size:13px;color:var(--ink2)"],
    [".l3g-l i", "width:22px;height:22px;flex:none;border:2px solid var(--line2,#9fb0bb);border-radius:50%"], [".l3g-l button[aria-pressed=true] i", "border-color:var(--pa);background:var(--pa) url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%23fff' stroke-width='3.5'%3E%3Cpath d='M5 12l5 5 9-10'/%3E%3C/svg%3E\") center/15px no-repeat"],
    [".l3g-b", "display:flex;gap:8px;flex-wrap:wrap"], [".l3g-b .btn", "margin:0!important;min-height:44px"], [".l3g-b .btn:disabled", "opacity:.45;cursor:default"]
  ].map(function (r) { return r[0].split(",").map(function (x) { return Gx + x; }).join(",") + "{" + r[1] + "}"; }).join("") +
    "@media(min-width:900px){:root #main .l3.nu:not(.full) .l3-hint{display:none!important}}:root #main .l3.nu.gated :is(.l3h,.l3-seg,.l3lc,.l3-br,.l3m,.l3sash,.l3-hint){visibility:hidden}" +
    "@media(max-width:899px){" + Gx + ".l3h{bottom:58px!important;max-width:calc(100% - 16px)!important}" + Gx + ".l3m{bottom:122px}" + Gx + ".l3g-c{grid-template-columns:minmax(0,1fr);padding:18px;gap:10px}" + Gx + ".l3g-f{display:none}" + Gx + ".l3g-t{padding:0}}@media(min-width:900px) and (max-width:1279px){" + Gx + ".l3h{left:auto!important;right:10px!important;transform:none!important;max-width:calc(100% - 250px)!important}" + Gx + ".l3g-c{grid-template-columns:minmax(0,340px);padding:20px}" + Gx + ".l3g-f{display:none}" + Gx + ".l3g-t{padding:0}}@media(prefers-reduced-motion:reduce){" + Gx + ".l3g [data-on]{transition:none}}";
  var se = document.createElement("style"); se.id = "l3m-css"; se.textContent = css; document.head.appendChild(se);
  if (A() && A().X && A().S && A().S.run) try { mount(); } catch (e) { console.error(e); }
})(0);
/* L3MECH-END */