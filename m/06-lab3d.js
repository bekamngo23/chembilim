/* LAB3D-BEGIN */
/* chembilim · 3D зертхана: локациялар (V208). Бөлме мен үстел толығымен осында салынады.
   «Заманауи зертхана» — ақ арал-үстел (қиғаш ұшында раковина), жарықтандырылған реактив сөресі, кептіргіш тақта,
   торлы төбе мен жарық панельдері, терезелер мен радиатор, артта екінші арал, қабырға үстелі, шкафтар, есік, газ құбыры.
   «Мектеп кабинеті» — көрсету үстелі, жасыл тақта, парталар, перделі терезелер, плакаттар, шкаф.
   Үстел беті y=0, заттар аймағы x ±2.95, z ±1.3 (бұрынғыдай). Қабырғалар ішке қарайды. */
(function boot(n) {
  if (window.LAB3D) return;
  /* V231: three.js әлі жүктелмесе күтеміз (window.THREE-ге жүгіну оны синхронды жүктейді); жүктелген сәтте бірден іске қосыламыз */
  if (window.CHB3 && !window.CHB3.ready()) { window.CHB3.on(function () { boot(n); }); return; }
  if (typeof window.l3buildRoom !== "function" || !window.THREE) { if ((n || 0) < 400) setTimeout(function () { boot((n || 0) + 1); }, 50); return; }
  window.LAB3D = 1;
  var EXP = 0, T = window.THREE, FL = -3.2, CE = 7.4, XW = 12, ZB = -11, ZF = 22;
  function C(h) { try { if (typeof window.l3c === "function") return window.l3c(h); } catch (e) {} var c = new T.Color(h); if (c.convertSRGBToLinear) c.convertSRGBToLinear(); return c; }
  function tex(w, h, fn, rx, ry) { var cv = document.createElement("canvas"); cv.width = w; cv.height = h; fn(cv.getContext("2d"), w, h); var t = new T.CanvasTexture(cv); if ("colorSpace" in t) t.colorSpace = T.SRGBColorSpace || "srgb"; else t.encoding = T.sRGBEncoding; t.anisotropy = 8; if (rx) { t.wrapS = t.wrapT = T.RepeatWrapping; t.repeat.set(rx, ry || rx); } return t; }
  function rn(i) { var x = Math.sin(i * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); }
  function speck(g, w, h, n, cols) { for (var i = 0; i < n; i++) { g.fillStyle = cols[i % cols.length]; g.fillRect(Math.random() * w, Math.random() * h, 1 + Math.random() * 1.6, 1 + Math.random() * 1.6); } }
  function M(o) { var m = new T.MeshStandardMaterial(o); if (typeof o.color === "number") m.color = C(o.color); if (typeof o.emissive === "number") m.emissive = C(o.emissive); return m; }
  function box(w, h, d, m, x, y, z, g) { var o = new T.Mesh(new T.BoxGeometry(w, h, d), m); o.position.set(x, y, z); o.castShadow = o.receiveShadow = true; g.add(o); return o; }
  function cyl(rt, rb, h, m, x, y, z, g, seg) { var o = new T.Mesh(new T.CylinderGeometry(rt, rb, h, seg || 20), m); o.position.set(x, y, z); o.castShadow = o.receiveShadow = true; g.add(o); return o; }
  function plane(w, h, m, x, y, z, ry, rx, g) { var o = new T.Mesh(new T.PlaneGeometry(w, h), m); o.position.set(x, y, z); o.rotation.set(rx || 0, ry || 0, 0); o.receiveShadow = true; g.add(o); return o; }
  function grp(x, y, z, ry, g) { var o = new T.Group(); o.position.set(x, y, z); o.rotation.y = ry || 0; g.add(o); return o; }
  function slab(pts, h, m, y, g) { var s = new T.Shape(); pts.forEach(function (p, i) { i ? s.lineTo(p[0], -p[1]) : s.moveTo(p[0], -p[1]); }); var ge = new T.ExtrudeGeometry(s, { depth: h, bevelEnabled: true, bevelThickness: .012, bevelSize: .012, bevelSegments: 2 }); ge.rotateX(-Math.PI / 2); var o = new T.Mesh(ge, m); o.position.y = y; o.castShadow = o.receiveShadow = true; g.add(o); return o; }
  function label(w, h, txt, bg, fg) { return new T.MeshBasicMaterial({ map: tex(Math.round(w * 200), Math.round(h * 200), function (c, W, H) { c.fillStyle = bg; c.fillRect(0, 0, W, H); c.fillStyle = fg; c.font = "700 " + Math.round(H * .42) + "px system-ui,sans-serif"; c.textAlign = "center"; c.textBaseline = "middle"; c.fillText(txt, W / 2, H / 2); }) }); }

  function mats(o) {
    var m = {};
    m.solid = M({ map: tex(512, 512, function (c, W, H) { c.fillStyle = o.top || "#e9ebec"; c.fillRect(0, 0, W, H); speck(c, W, H, 9000, ["rgba(255,255,255,.05)", "rgba(0,0,0,.18)"]); }, 4, 2), color: 0xffffff, roughness: .62, envMapIntensity: .25 });
    m.white = M({ color: o.cab || 0xeef0f1, roughness: .42 });
    m.white2 = M({ color: o.cab2 || 0xe2e6e8, roughness: .45 });
    m.gap = M({ color: 0x8e979d, roughness: .7 });
    m.chrome = M({ color: 0xd8dde1, metalness: .95, roughness: .18 });
    m.alu = M({ color: 0xc4cacf, metalness: .85, roughness: .32 });
    m.dark = M({ color: 0x2d3237, roughness: .55 });
    m.led = M({ color: 0xffffff, emissive: 0xfffaf0, emissiveIntensity: 1.6 });
    m.basin = M({ color: 0x4a5056, roughness: .35, metalness: .1 });
    m.glass = new T.MeshStandardMaterial({ color: C(0xe4f1f6), transparent: true, opacity: .22, roughness: .12, metalness: 0, envMapIntensity: .4, depthWrite: false });
    m.frost = new T.MeshStandardMaterial({ color: C(0xcfd8dd), transparent: true, opacity: .75, roughness: .4, depthWrite: false });
    return m;
  }
  function cabinetRun(g, x0, x1, zf, h, y0, m, pattern) {
    var n = pattern.length, w = (x1 - x0) / n;
    box(x1 - x0, h, .04, m.gap, (x0 + x1) / 2, y0 + h / 2, zf - .02, g);
    pattern.forEach(function (p, i) {
      var cx = x0 + w * (i + .5);
      if (p === "d") for (var k = 0; k < 3; k++) { var dh = (h - .08) / 3; box(w - .04, dh - .04, .05, m.white, cx, y0 + .04 + dh * (k + .5), zf, g); box(w * .42, .035, .05, m.chrome, cx, y0 + .04 + dh * (k + .5) + dh * .3, zf + .05, g); }
      else { box(w - .04, h - .08, .05, m.white, cx, y0 + h / 2, zf, g); box(.035, .42, .05, m.chrome, cx + (p === "l" ? w * .38 : -w * .38), y0 + h * .72, zf + .05, g); }
    });
  }
  /* кең арал-үстел: заттар аймағы x ±4.5, z ±1.75; артында реактив сөресі, оң ұшы қиғаш — раковина */
  var BX0 = -5.2, BX1 = 5.2, BZF = 2.1, BZB = -2.9;
  function bench(g, m, hood) {
    if (hood) return hoodBench(g, m);
    var B = grp(0, 0, 0, 0, g); B.name = "bench";
    var top = slab([[BX0, BZB], [BX1, BZB], [BX1 + 1.3, BZB + 1.0], [BX1 + 1.3, BZF - 1.0], [BX1, BZF], [BX0, BZF]], .1, m.solid, -.1, B); top.userData.top = 1;
    var L = BX1 - BX0, cx = (BX0 + BX1) / 2, D = BZF - BZB, cz = (BZF + BZB) / 2;
    box(L - .2, 2.86, D - .25, m.white2, cx, -1.6, cz, B); box(L - .4, .22, D - .45, m.dark, cx, -3.09, cz, B);
    slab([[BX1 - .2, BZB + .12], [BX1, BZB + .12], [BX1 + 1.18, BZB + 1.05], [BX1 + 1.18, BZF - 1.05], [BX1, BZF - .12], [BX1 - .2, BZF - .12]], 2.86, m.white2, -3.03, B);
    cabinetRun(B, BX0 + .05, BX1, BZF - .08, 2.7, -2.95, m, ["l", "d", "r", "l", "d", "r", "l", "d", "r"]);
    cabinetRun(grp(0, 0, 2 * cz, Math.PI, B), -BX1, -BX0 - .05, BZF - .08, 2.7, -2.95, m, ["l", "d", "r", "l", "d", "r", "l", "d", "r"]);
    var ca = Math.atan2(1.0, 1.3);
    [[BX1 + .65, BZF - .5, -ca], [BX1 + 1.2, cz, -Math.PI / 2], [BX1 + .65, BZB + .5, -Math.PI + ca]].forEach(function (q) { var d = grp(q[0], 0, q[1], q[2] + Math.PI / 2, B); box(1.4, 2.62, .05, m.white, 0, -1.6, .02, d); box(.035, .42, .05, m.chrome, .5, -.9, .07, d); });
    [[BX0 + .1, BZF - .2], [BX0 + .1, BZB + .2], [BX1 + .9, BZF - .4], [BX1 + .9, BZB + .4], [cx, BZF - .2], [cx, BZB + .2]].forEach(function (q) { cyl(.05, .05, .2, m.dark, q[0], -3.1, q[1], B, 10); });
    /* раковина */
    var sk = grp(BX1 + .45, 0, cz, 0, B);
    box(1.3, .03, 1.5, m.basin, 0, .01, 0, sk); box(1.1, .55, 1.3, m.basin, 0, -.3, 0, sk);
    var fau = grp(.6, 0, -.85, -Math.PI / 2, sk); cyl(.05, .06, .9, m.chrome, 0, .45, 0, fau, 16); var arc = new T.Mesh(new T.TorusGeometry(.3, .045, 12, 28, Math.PI), m.chrome); arc.position.set(-.3, .9, 0); fau.add(arc); cyl(.04, .04, .12, m.chrome, -.6, .84, 0, fau, 12);
    [-.16, .16].forEach(function (dz) { cyl(.04, .04, .14, M({ color: 0x2e9d57, roughness: .4 }), 0, .55, dz, fau, 12).rotation.x = Math.PI / 2; });
    /* реактив сөресі — үстелдің артқы жиегінде (жұмыс аймағын жаппайды) */
    var R = grp(0, 0, BZB + .38, 0, g), W = BX1 - BX0 - .3, ups = [BX0 + .2, cx - W / 6, cx + W / 6, BX1 - .2];
    ups.forEach(function (x) {
      box(.1, 3.0, .56, m.white, x, 1.5, 0, R);
      [.55, 1.05].forEach(function (y, j) { var sm = M({ color: j ? 0xd23b2b : 0xf4f4f4, roughness: .35 }); box(.02, .24, .18, sm, x + .06, y, .14, R); box(.02, .24, .18, sm, x - .06, y, .14, R); });
    });
    [1.65, 2.85].forEach(function (y) { box(W + .1, .07, .56, m.white, cx, y, 0, R); box(W - .2, .015, .08, m.led, cx, y - .045, .18, R).castShadow = false; });
    var kinds = ["w", "a", "w", "f", "a", "w", "b", "a", "w", "f", "w", "a", "b", "w"];
    for (var j = 0; j < 22; j++) {
      var sh = j % 2, xx = BX0 + .5 + (j >> 1) * ((W - .6) / 10) + (sh ? .25 : 0), gb = grp(xx, sh ? 2.89 : 1.69, 0, 0, R), k = kinds[j % kinds.length];
      if (k === "a" || k === "w") { var am = k === "a", h = .34 + (j % 3) * .05; cyl(.09, .1, h, am ? M({ color: 0x6b3e14, roughness: .15 }) : new T.MeshStandardMaterial({ color: C(0xf2f6f8), roughness: .3, transparent: true, opacity: .8 }), 0, h / 2, 0, gb, 16); cyl(.05, .05, .07, M({ color: [0x1d1d1f, 0xb3261e, 0x2f6db5][j % 3] }), 0, h + .035, 0, gb, 12); plane(.15, .12, M({ color: 0xfdfcf7 }), 0, h * .5, .101, 0, 0, gb); }
      else if (k === "f") gb.add(new T.Mesh(new T.LatheGeometry([[0, 0], [.15, 0], [.06, .22], [.06, .32]].map(function (a) { return new T.Vector2(a[0], a[1]); }), 20), m.glass));
      else cyl(.12, .11, .26, m.glass, 0, .13, 0, gb, 20).castShadow = false;
    }
    /* кептіргіш тақта — раковина үстінде */
    var Dr = grp(BX1 + .5, 1.2, BZB + .55, 0, B);
    box(1.3, 1.7, .06, m.white, 0, .85, 0, Dr); box(.06, 1.2, .06, m.alu, 0, -.55, 0, Dr);
    for (var r = 0; r < 4; r++) for (var c2 = 0; c2 < 4; c2++) cyl(.018, .018, .42, m.white, -.45 + c2 * .3, .3 + r * .38, .18, Dr, 8).rotation.x = .9;
    box(1.3, .05, .3, m.alu, 0, .05, .12, Dr);
    return B;
  }
  function stool(g, x, z) { var s = grp(x, FL, z, rn(x + z) * 1.5, g), lm = M({ color: 0xbfc4c8, metalness: .8, roughness: .35 }); box(.85, .1, .85, M({ color: 0xa59c8c, roughness: .7 }), 0, 2.25, 0, s); [[-.33, -.33], [.33, -.33], [-.33, .33], [.33, .33]].forEach(function (q) { var l = box(.06, 2.2, .06, lm, q[0] * 1.15, 1.1, q[1] * 1.15, s); l.rotation.set(q[1] * .12, 0, -q[0] * .12); }); box(.8, .04, .04, lm, 0, .7, .38, s); box(.8, .04, .04, lm, 0, .7, -.38, s); return s; }
  function windowPVC(g, x, z, w, h, y, ry, view) {
    var W = grp(x, y, z, ry, g), fm = M({ color: 0xf6f7f7, roughness: .4 });
    plane(w, h, new T.MeshBasicMaterial({ map: tex(512, 512, function (c, Wd, Hd) { var gr = c.createLinearGradient(0, 0, 0, Hd); gr.addColorStop(0, view[0]); gr.addColorStop(1, view[1]); c.fillStyle = gr; c.fillRect(0, 0, Wd, Hd); for (var i = 0; i < 40; i++) { var tx = rn(i * 3 + z) * Wd, ty = Hd * .45 + rn(i + 7 + z) * Hd * .35, r = 30 + rn(i + 2) * 60; c.fillStyle = "rgba(" + (60 + rn(i) * 40 | 0) + "," + (110 + rn(i + 1) * 50 | 0) + "," + (50 + rn(i + 4) * 30 | 0) + ",.85)"; c.beginPath(); c.arc(tx, ty, r, 0, 6.3); c.fill(); } c.fillStyle = "rgba(225,220,210,.95)"; c.fillRect(Wd * .55, Hd * .5, Wd * .32, Hd * .3); c.fillStyle = "rgba(120,130,140,.6)"; for (var k = 0; k < 6; k++) c.fillRect(Wd * .58 + k * 24, Hd * .56, 12, 18); }) }), 0, 0, -.06, 0, 0, W);
    box(w + .2, .12, .18, fm, 0, h / 2 + .06, 0, W); box(w + .2, .12, .18, fm, 0, -h / 2 - .06, 0, W); box(.12, h, .18, fm, -w / 2 - .06, 0, 0, W); box(.12, h, .18, fm, w / 2 + .06, 0, 0, W); box(.1, h, .14, fm, 0, 0, 0, W);
    box(w + .5, .06, .45, M({ color: 0xffffff, roughness: .3 }), 0, -h / 2 - .14, .2, W);
    var rad = grp(0, -h / 2 - 1.35, .16, 0, W), rm = M({ color: 0xf8f8f8, roughness: .4 }); for (var i = 0; i < 12; i++) box(.1, 1.0, .12, rm, -w * .32 + i * (w * .64 / 11), 0, 0, rad);
    return W;
  }
  var LOUV = null;
  function louverPanel(g, x, z) { if (!LOUV) LOUV = tex(256, 256, function (c, W, H) { c.fillStyle = "#fffdf8"; c.fillRect(0, 0, W, H); c.strokeStyle = "rgba(160,165,170,.85)"; c.lineWidth = 5; for (var i = 0; i <= W; i += 32) { c.beginPath(); c.moveTo(i, 0); c.lineTo(i, H); c.stroke(); } for (var k = 0; k <= H; k += 64) { c.beginPath(); c.moveTo(0, k); c.lineTo(W, k); c.stroke(); } }); box(2.0, .05, 2.0, new T.MeshStandardMaterial({ color: C(0xffffff), emissive: C(0xfff8ee), emissiveIntensity: 1.25, emissiveMap: LOUV, map: LOUV }), x, CE - .02, z, g).castShadow = false; }
  function tallCabinet(g, x, z, ry, m, frosted) { var c = grp(x, FL, z, ry, g); box(2.2, 6.0, .9, m.white, 0, 3.0, 0, c); [-.55, .55].forEach(function (dx) { box(1.06, 2.5, .04, m.white2, dx, 1.3, .47, c); box(.03, .35, .05, m.chrome, dx + (dx < 0 ? .45 : -.45), 2.2, .5, c); plane(1.0, 3.1, frosted ? m.frost : m.glass, dx, 4.35, .48, 0, 0, c).renderOrder = 3; box(1.06, .04, .05, m.white, dx, 5.9, .48, c); box(1.06, .04, .05, m.white, dx, 2.8, .48, c); }); for (var s = 0; s < 3; s++) { box(2.0, .03, .8, m.white, 0, 3.3 + s * .85, 0, c); for (var b = 0; b < 5; b++) { var h = .28 + (b % 2) * .1; cyl(.08, .09, h, M({ color: (b + s) % 2 ? 0x7a4a1c : 0xd9e8ee, roughness: .2 }), -.75 + b * .37, 3.32 + s * .85 + h / 2, 0, c, 12); } } return c; }
  function wallBench(g, x0, x1, z, m, extras) { var L = x1 - x0, R = grp((x0 + x1) / 2, 0, z, 0, g); box(L, 2.86, 1.3, m.white2, 0, -1.6, 0, R); box(L - .2, .22, 1.1, m.dark, 0, -3.09, .05, R); box(L + .05, .1, 1.45, m.solid, 0, -.05, .07, R); var pat = []; for (var i = 0; i < Math.round(L / 1.1); i++) pat.push(i % 3 === 1 ? "d" : i % 2 ? "r" : "l"); cabinetRun(R, -L / 2, L / 2, .67, 2.7, -2.95, m, pat); [1.3, 2.5].forEach(function (y) { box(L - .2, .05, .5, m.white, 0, y, -.35, R); }); [-L / 2 + .1, L / 2 - .1].forEach(function (x) { box(.05, 2.7, .5, m.white, x, 1.35, -.35, R); }); if (extras) extras(R, L); return R; }
  function monitor(g, x, y, z, ry) { var s = grp(x, y, z, ry, g); box(.95, .6, .05, M({ color: 0xf2f3f4, roughness: .3 }), 0, .62, 0, s); plane(.86, .5, new T.MeshBasicMaterial({ map: tex(430, 250, function (c, W, H) { c.fillStyle = "#0e1a26"; c.fillRect(0, 0, W, H); c.strokeStyle = "rgba(255,255,255,.08)"; for (var i = 0; i < W; i += 30) { c.beginPath(); c.moveTo(i, 0); c.lineTo(i, H); c.stroke(); } c.strokeStyle = "#4fb3ff"; c.lineWidth = 3; c.beginPath(); for (var x2 = 0; x2 < W; x2 += 3) { var y2 = H * .82 - 120 * Math.exp(-Math.pow((x2 - 210) / 34, 2)) - 55 * Math.exp(-Math.pow((x2 - 320) / 20, 2)); x2 ? c.lineTo(x2, y2) : c.moveTo(x2, y2); } c.stroke(); }) }), 0, .63, .03, 0, 0, s); box(.08, .3, .08, M({ color: 0xe8e9ea }), 0, .2, -.05, s); box(.4, .03, .3, M({ color: 0xe8e9ea }), 0, .02, -.05, s); box(.75, .03, .25, M({ color: 0xfafafa }), 0, .02, .4, s); return s; }
  function microscope(g, x, y, z, ry) { var s = grp(x, y, z, ry, g), w = M({ color: 0xf3f4f5, roughness: .35 }), b = M({ color: 0x1d1f22, roughness: .4 }); box(.45, .07, .55, w, 0, .035, 0, s); box(.13, .75, .15, w, 0, .42, -.18, s).rotation.x = .15; box(.2, .16, .28, w, 0, .82, -.05, s); cyl(.04, .045, .22, b, 0, .98, -.1, s, 12).rotation.x = -.6; cyl(.08, .1, .07, b, 0, .67, .07, s, 16); box(.28, .03, .24, b, 0, .38, .08, s); return s; }
  function door(g, x, z, ry, txt) { var d = grp(x, FL, z, ry, g), fm = M({ color: 0xf4f5f5, roughness: .4 }); box(2.2, .14, .2, fm, 0, 5.36, 0, d); box(.14, 5.4, .2, fm, -1.04, 2.7, 0, d); box(.14, 5.4, .2, fm, 1.04, 2.7, 0, d); box(1.94, 5.3, .08, M({ color: 0xf9fafa, roughness: .35 }), 0, 2.65, -.03, d); plane(1.2, 1.6, new T.MeshStandardMaterial({ color: C(0x9fb8c8), roughness: .05, metalness: .3 }), 0, 3.6, .02, 0, 0, d); box(.3, .05, .08, M({ color: 0xc9ced3, metalness: .9, roughness: .2 }), .7, 2.5, .06, d); plane(1.2, .26, label(1.2, .26, txt, "#2b4b6a", "#fff"), 0, 4.75, .03, 0, 0, d); return d; }
  function gasPipe(g, y) { var pm = M({ color: 0xf2c230, roughness: .4, metalness: .3 }); cyl(.06, .06, XW * 2, pm, 0, y, ZB + .15, g, 12).rotation.z = Math.PI / 2; cyl(.06, .06, ZF - ZB, pm, -XW + .15, y, (ZB + ZF) / 2, g, 12).rotation.x = Math.PI / 2; for (var x = -XW + 1; x < XW; x += 2.5) box(.08, .25, .2, M({ color: 0xb9bdc0 }), x, y, ZB + .08, g); }
  function poster(g, x, y, z, ry, w, h, draw) { return plane(w, h, M({ map: tex(Math.round(w * 220), Math.round(h * 220), draw), roughness: .8 }), x, y, z, ry, 0, g); }
  function ptable(c, W, H) { c.fillStyle = "#fbfbf8"; c.fillRect(0, 0, W, H); c.fillStyle = "#1c2a36"; c.font = "700 " + Math.round(H * .065) + "px system-ui"; c.textAlign = "center"; c.fillText("Периодтық жүйе", W / 2, H * .09); var cw = (W - 30) / 18, ch = (H * .78) / 9, z = 1, cols = { s: "#f28b82", p: "#fbbc04", d: "#8ab4f8", f: "#c58af9" }; function cell(r, k, b) { var x = 15 + (k - 1) * cw, y = H * .14 + r * ch; c.fillStyle = cols[b]; c.fillRect(x + 1, y + 1, cw - 2, ch - 2); c.fillStyle = "#14202a"; c.font = "600 " + Math.round(ch * .34) + "px system-ui"; c.fillText(String(z), x + cw / 2, y + ch * .6); z++; } for (var r = 0; r < 7; r++) { var cs = r === 0 ? [1, 18] : r < 3 ? [1, 2, 13, 14, 15, 16, 17, 18] : null; if (cs) cs.forEach(function (k) { cell(r, k, k <= 2 ? "s" : "p"); }); else for (var k = 1; k <= 18; k++) { if (r >= 5 && k === 3) { cell(r, k, "f"); z += 14; continue; } cell(r, k, k <= 2 ? "s" : k <= 12 ? "d" : "p"); } } for (var rr = 0; rr < 2; rr++) for (var k2 = 0; k2 < 14; k2++) { c.fillStyle = cols.f; c.globalAlpha = .7; c.fillRect(15 + (k2 + 3) * cw + 1, H * .14 + (7.3 + rr) * ch + 1, cw - 2, ch - 2); c.globalAlpha = 1; } }
  function shell(g, s) {
    plane(XW * 2, ZF - ZB, s.floor, 0, FL, (ZB + ZF) / 2, 0, -Math.PI / 2, g);
    plane(XW * 2, ZF - ZB, s.ceil, 0, CE, (ZB + ZF) / 2, 0, Math.PI / 2, g);
    plane(XW * 2, CE - FL, s.wall, 0, (CE + FL) / 2, ZB, 0, 0, g);
    plane(ZF - ZB, CE - FL, s.wall, -XW, (CE + FL) / 2, (ZB + ZF) / 2, Math.PI / 2, 0, g);
    plane(ZF - ZB, CE - FL, s.wall, XW, (CE + FL) / 2, (ZB + ZF) / 2, -Math.PI / 2, 0, g);
    plane(XW * 2, CE - FL, s.wall, 0, (CE + FL) / 2, ZF, Math.PI, 0, g);
    var sk = M({ color: s.skirt, roughness: .5 });
    box(XW * 2, .2, .05, sk, 0, FL + .1, ZB + .03, g); box(.05, .2, ZF - ZB, sk, -XW + .03, FL + .1, (ZB + ZF) / 2, g); box(.05, .2, ZF - ZB, sk, XW - .03, FL + .1, (ZB + ZF) / 2, g);
  }

  /* V344: тартпа шкаф ішіндегі жұмыс орны. Терезе (sash) мен төбесі бөлек топ — қозғалады, жоғарыдан қарағанда жасырылады */
  function hoodBench(g, m) {
    var B = grp(0, 0, 0, 0, g); B.name = "bench";
    var X = 5.25, ZF2 = 2.25, ZB2 = -2.55, D = ZF2 - ZB2, cz = (ZF2 + ZB2) / 2, pan = M({ color: 0xc9d1d5, roughness: .55 }), pan2 = M({ color: 0xb4bec4, roughness: .5 }), slot = M({ color: 0x3a444c, roughness: .8 });
    var top = box(2 * X, .1, D, m.solid, 0, -.05, cz, B); top.userData.top = 1;
    box(2 * X, .05, .12, m.alu, 0, .005, ZF2 - .06, B);
    box(2 * X - .1, 2.86, D - .25, m.white2, 0, -1.6, cz, B); box(2 * X - .3, .22, D - .45, m.dark, 0, -3.09, cz, B);
    cabinetRun(B, -X + .05, X - .05, ZF2 - .08, 2.7, -2.95, m, ["l", "d", "r", "l", "d", "r", "l", "d", "r"]);
    /* қабырғалары мен артқы тосқауыл: төменгі, ортаңғы, жоғарғы саңылау арқылы ауа сорылады */
    [-1, 1].forEach(function (s) { box(.16, 5.0, D - .1, pan, s * (X + .06), 2.5, cz, B); box(.34, 5.6, .34, m.white, s * (X + .1), 2.7, ZF2 - .05, B); });
    box(2 * X, 5.0, .1, slot, 0, 2.5, ZB2, B); [[.16, 1.5], [1.78, 1.5], [3.4, 1.35]].forEach(function (q) { box(2 * X - .1, q[1], .06, pan, 0, q[0] + q[1] / 2, ZB2 + .18, B); });
    for (var i = -2; i <= 2; i++) box(.03, 4.6, .02, pan2, i * 2.05, 2.4, ZB2 + .215, B);
    /* бүйірдегі крандар: газ, су, вакуум */
    [[0xe3b62a, 1.0], [0x2f9d57, 1.45], [0x8b959c, 1.9]].forEach(function (q) { var c = cyl(.07, .07, .14, M({ color: q[0], roughness: .4 }), X - .1, q[1], 1.55, B, 16); c.rotation.z = Math.PI / 2; var t = cyl(.022, .03, .3, m.chrome, X - .28, q[1] - .02, 1.55, B, 12); t.rotation.z = Math.PI / 2 - .35; });
    [-1, 1].forEach(function (s) { box(.2, .34, .03, m.white2, s * (X + .1), 1.2, ZF2 + .13, B); [.1, -.02].forEach(function (y) { box(.07, .07, .02, slot, s * (X + .1), 1.2 + y, ZF2 + .15, B); }); });
    /* төбесі, шамы, алдыңғы тақтасы */
    var U = grp(0, 0, 0, 0, g); U.name = "hoodtop"; U.userData.keep = 1;
    box(2 * X + .3, .14, D, m.white, 0, 5.05, cz, U); box(6, .05, .5, m.led, 0, 4.96, -.4, U).castShadow = false; box(2 * X + .55, 1.15, .3, m.white, 0, 5.1, ZF2 - .02, U); cyl(.62, .62, 2.4, m.alu, 0, 6.3, -1.2, U, 30);
    plane(1.9, .42, label(1.9, .42, "Тартпа шкаф", "#e7edf0", "#24404f"), 0, 5.1, ZF2 + .14, 0, 0, U);
    U.children.forEach(function (o) { o.castShadow = false; });
    /* көтерілмелі терезе */
    var S = grp(0, 0, ZF2 - .2, 0, g); S.name = "sash"; S.userData.keep = 1;
    var gl = plane(2 * X - .1, 3.1, m.glass, 0, 1.6, 0, 0, 0, S); gl.renderOrder = 7; gl.castShadow = gl.receiveShadow = false; gl.userData.noPick = 1;
    box(2 * X - .1, .11, .12, m.alu, 0, .03, 0, S).castShadow = false; box(1.5, .05, .1, m.dark, 0, .03, .09, S).castShadow = false;
    [-1, 1].forEach(function (s) { box(.07, 3.1, .08, m.alu, s * (X - .08), 1.6, 0, S).castShadow = false; });
    S.position.y = 1.6; window.L3LOC && (window.L3LOC.sash = S);
  }
  var LOC = {
    lab: { n: "Заманауи зертхана", d: "Арал-үстелдер, жарық сөрелер, раковина", bg: 0x252c33, hemi: [0xdfe8f2, 0x3a4048, .26], key: [0xfff3e2, 1.05], spot: 0xfff1dc, env: .35, exp: .92, mats: { top: "#262b31", cab: 0xd3d9dd, cab2: 0xbfc7cc },
      build: function (g, m) {
        var wallT = tex(512, 512, function (c, W, H) { c.fillStyle = "#a9b6b4"; c.fillRect(0, 0, W, H); speck(c, W, H, 4000, ["rgba(0,0,0,.025)", "rgba(255,255,255,.25)"]); }, 6, 2);
        var floorT = tex(1024, 1024, function (c, W, H) { for (var y = 0; y < H; y += 256) for (var x = 0; x < W; x += 256) { var v = 66 + rn(x * 3 + y) * 10 | 0; c.fillStyle = "rgb(" + v + "," + (v + 8) + "," + (v + 18) + ")"; c.fillRect(x, y, 256, 256); } speck(c, W, H, 40000, ["rgba(150,170,200,.22)", "rgba(20,26,34,.3)", "rgba(220,230,240,.12)"]); c.strokeStyle = "rgba(20,26,32,.45)"; c.lineWidth = 3; for (var k = 0; k <= W; k += 256) { c.beginPath(); c.moveTo(k, 0); c.lineTo(k, H); c.stroke(); c.beginPath(); c.moveTo(0, k); c.lineTo(W, k); c.stroke(); } }, 6, 8);
        var ceilT = tex(512, 512, function (c, W, H) { c.fillStyle = "#c9cdd0"; c.fillRect(0, 0, W, H); speck(c, W, H, 9000, ["rgba(90,96,100,.22)", "rgba(150,155,160,.18)"]); c.strokeStyle = "#cfd4d8"; c.lineWidth = 8; c.strokeRect(0, 0, W, H); }, 12, 16);
        shell(g, { floor: M({ map: floorT, color: 0xffffff, roughness: .55, metalness: .02 }), ceil: M({ map: ceilT, color: 0xffffff, roughness: .95 }), wall: M({ map: wallT, color: 0xffffff, roughness: .85 }), skirt: 0xd6dadc });
        for (var z = -9; z < 20; z += 5) [-8, -2.5, 2.5, 8].forEach(function (x) { louverPanel(g, x, z); });
        gasPipe(g, CE - .9);
        [-7.5, -2.5, 2.5, 7.5].forEach(function (z) { windowPVC(g, -XW + .02, z, 3.0, 3.4, 2.4, Math.PI / 2, ["#bfe0f6", "#e8f3fa"]); });
        wallBench(g, -11.2, -2.2, ZB + .7, m, function (R) { monitor(R, 1.2, 0, .1, 0); microscope(R, -2.4, 0, .1, .3); for (var i = 0; i < 6; i++) cyl(.08, .09, .3, M({ color: i % 2 ? 0x7a4a1c : 0xd9e8ee, roughness: .2 }), -3.8 + i * .5, 1.48, -.35, R, 12); });
        tallCabinet(g, 0, ZB + .5, 0, m, true); tallCabinet(g, 2.4, ZB + .5, 0, m, true);
        door(g, 8.8, ZB + .06, 0, "Зертхана");
        poster(g, 5.2, 2.6, ZB + .02, 0, 2.6, 1.6, ptable);
        var I2 = grp(-1.5, 0, -6.2, 0, g); box(8, 2.86, 2.6, m.white2, 0, -1.6, 0, I2); box(8.1, .1, 2.8, m.solid, 0, -.05, 0, I2); cabinetRun(I2, -4, 4, 1.32, 2.7, -2.95, m, ["l", "d", "r", "l", "d", "r", "l"]); [-3.9, 0, 3.9].forEach(function (x) { box(.1, 2.4, .6, m.white, x, 1.2, 0, I2); }); [1.3, 2.3].forEach(function (y) { box(8, .06, .6, m.white, 0, y, 0, I2); box(7.8, .015, .08, m.led, 0, y - .04, .2, I2).castShadow = false; }); for (var b = 0; b < 10; b++) cyl(.08, .09, .3, M({ color: b % 3 ? 0xe4eef2 : 0x7a4a1c, roughness: .2 }), -3.4 + b * .75, 1.48, 0, I2, 12);
        tallCabinet(g, XW - .5, -6, -Math.PI / 2, m, false); tallCabinet(g, XW - .5, -3.7, -Math.PI / 2, m, false);
        var H = grp(XW - .55, FL, 1.2, -Math.PI / 2, g); box(2.8, 3.0, 1.1, m.white, 0, 1.5, 0, H); box(2.8, 2.8, 1.1, m.white, 0, 5.4, -.05, H); box(2.5, 1.9, .9, M({ color: 0xdfe6ea, emissive: 0x2a3a44, emissiveIntensity: .3, roughness: .7 }), 0, 4.0, .02, H); plane(2.5, 1.5, m.glass, 0, 4.3, .56, 0, 0, H).renderOrder = 3; box(2.5, .06, .08, m.alu, 0, 3.55, .58, H); box(2.6, .8, .04, m.white2, 0, 6.3, .56, H); plane(1.0, .24, label(1.0, .24, "Сорғыш шкаф", "#0f5132", "#fff"), 0, 6.3, .59, 0, 0, H);
        [[-3.6, 3.1], [-1.2, 3.2], [1.2, 3.1], [3.6, 3.2], [-6, -4.4], [-3.5, -4.5], [1.5, -4.4]].forEach(function (q) { stool(g, q[0], q[1]); });
      } },
    school: { n: "Мектеп кабинеті", d: "Көрсету үстелі, жасыл тақта, парталар", bg: 0x2e2620, hemi: [0xffe9cf, 0x4a3a2c, .26], key: [0xffe8c8, 1.05], spot: 0xffe6c4, env: .35, exp: .92, mats: { top: "#2c2d30", cab: 0xd8cfbf, cab2: 0xc7bca8 },
      build: function (g, m) {
        var wallT = tex(512, 512, function (c, W, H) { c.fillStyle = "#c9bb9f"; c.fillRect(0, 0, W, H); speck(c, W, H, 5000, ["rgba(0,0,0,.03)", "rgba(255,255,255,.3)"]); }, 6, 2);
        var lowT = tex(512, 256, function (c, W, H) { c.fillStyle = "#5f8270"; c.fillRect(0, 0, W, H); speck(c, W, H, 5000, ["rgba(0,0,0,.05)", "rgba(255,255,255,.12)"]); }, 8, 1);
        var linT = tex(1024, 1024, function (c, W, H) { c.fillStyle = "#6e4a2e"; c.fillRect(0, 0, W, H); for (var y = 0; y < H; y += 64) for (var x = 0; x < W; x += 256) { var o = (y / 64) % 2 ? 128 : 0, v = rn(x + y * 3) * 30; c.fillStyle = "rgba(" + (60 + v | 0) + "," + (35 + v * .6 | 0) + ",20,.25)"; c.fillRect(x - o, y, 254, 62); c.fillRect(x - o + W, y, 254, 62); } speck(c, W, H, 20000, ["rgba(0,0,0,.08)", "rgba(255,230,200,.08)"]); }, 6, 8);
        var ceilT = tex(256, 256, function (c, W, H) { c.fillStyle = "#cfc8bc"; c.fillRect(0, 0, W, H); speck(c, W, H, 1500, ["rgba(0,0,0,.03)"]); }, 10, 14);
        shell(g, { floor: M({ map: linT, color: 0xffffff, roughness: .5 }), ceil: M({ map: ceilT, color: 0xffffff, roughness: .95 }), wall: M({ map: wallT, color: 0xffffff, roughness: .9 }), skirt: 0x6b4a2c });
        var lm = M({ map: lowT, color: 0xffffff, roughness: .6 });
        plane(XW * 2, 2.2, lm, 0, FL + 1.1, ZB + .02, 0, 0, g); plane(ZF - ZB, 2.2, lm, -XW + .02, FL + 1.1, (ZB + ZF) / 2, Math.PI / 2, 0, g); plane(ZF - ZB, 2.2, lm, XW - .02, FL + 1.1, (ZB + ZF) / 2, -Math.PI / 2, 0, g);
        for (var z = -9; z < 18; z += 4) [-6, 0, 6].forEach(function (x) { box(.5, .1, 3.2, M({ color: 0xfafafa, roughness: .5 }), x, CE - .06, z, g); box(.32, .04, 3.0, m.led, x, CE - .12, z, g).castShadow = false; });
        var bt = tex(2000, 640, function (c, W, H) { c.fillStyle = "#23493a"; c.fillRect(0, 0, W, H); speck(c, W, H, 30000, ["rgba(255,255,255,.035)", "rgba(0,0,0,.08)"]); c.fillStyle = "rgba(255,255,255,.9)"; c.font = "84px 'Segoe Print','Comic Sans MS',cursive"; c.fillText("Тақырып: Иондық алмасу реакциялары", 90, 130); c.font = "72px 'Segoe Print','Comic Sans MS',cursive"; c.fillText("Ag⁺ + Cl⁻ → AgCl↓  (ақ тұнба)", 90, 280); c.fillText("Cu²⁺ + 2OH⁻ → Cu(OH)₂↓  (көк)", 90, 400); c.fillText("CO₃²⁻ + 2H⁺ → CO₂↑ + H₂O", 90, 520); c.strokeStyle = "rgba(255,255,255,.5)"; c.lineWidth = 4; c.beginPath(); c.moveTo(1400, 200); c.lineTo(1400, 560); c.stroke(); c.font = "60px 'Segoe Print',cursive"; c.fillText("Үй жұмысы: §12", 1460, 300); });
        plane(10, 3.2, M({ map: bt, roughness: .9 }), 0, 3.0, ZB + .12, 0, 0, g); box(10.3, 3.5, .1, M({ color: 0x8a5a34, roughness: .7 }), 0, 3.0, ZB + .03, g); box(10, .1, .3, M({ color: 0x8a5a34 }), 0, 1.35, ZB + .18, g);
        poster(g, -8.2, 3.2, ZB + .02, 0, 2.6, 1.7, ptable);
        poster(g, 8.2, 3.2, ZB + .02, 0, 2.6, 1.7, function (c, W, H) { c.fillStyle = "#fffdf6"; c.fillRect(0, 0, W, H); c.fillStyle = "#1c4f8a"; c.font = "700 " + Math.round(H * .08) + "px system-ui"; c.textAlign = "center"; c.fillText("Ерігіштік кестесі", W / 2, H * .11); var cw = W / 9, ch = H * .8 / 7; for (var r = 0; r < 7; r++) for (var k = 0; k < 9; k++) { var v = rn(r * 9 + k); c.fillStyle = r === 0 || k === 0 ? "#dce7f3" : v < .55 ? "#e6f4e6" : v < .8 ? "#fff1c9" : "#f9d5d2"; c.fillRect(k * cw + 2, H * .16 + r * ch + 2, cw - 4, ch - 4); } });
        [-7.5, -2.5, 2.5, 7.5].forEach(function (z) { windowPVC(g, -XW + .02, z, 2.8, 3.4, 2.4, Math.PI / 2, ["#a9d3f2", "#e6f2fb"]); [-1.65, 1.65].forEach(function (dz) { box(.08, 4.4, .7, M({ color: 0xc98b5b, roughness: .95 }), -XW + .25, 2.6, z + dz, g).castShadow = false; }); box(.12, .12, 4.4, m.alu, -XW + .2, 4.9, z, g); });
        tallCabinet(g, XW - .5, -7, -Math.PI / 2, m, false); tallCabinet(g, XW - .5, -4.6, -Math.PI / 2, m, false);
        poster(g, XW - .02, 2.6, -1.4, -Math.PI / 2, 1.6, 2.0, function (c, W, H) { c.fillStyle = "#fffdf6"; c.fillRect(0, 0, W, H); c.fillStyle = "#b3261e"; c.fillRect(0, 0, W, H * .15); c.fillStyle = "#fff"; c.font = "700 " + Math.round(H * .07) + "px system-ui"; c.textAlign = "center"; c.fillText("Қауіпсіздік", W / 2, H * .1); c.fillStyle = "#222"; c.textAlign = "left"; c.font = Math.round(H * .05) + "px system-ui"; ["1. Халат пен көзілдірік", "2. Иіскеме, татпа", "3. Қышқылды суға құй", "4. Жалынды қараусыз", "   қалдырма", "5. Қолыңды жу"].forEach(function (l, i) { c.fillText(l, W * .06, H * .27 + i * H * .12); }); });
        function desk(x, z) { var d = grp(x, FL, z, 0, g), wd = M({ color: 0xc8a47a, roughness: .6 }), mt = M({ color: 0x3d6f93, metalness: .5, roughness: .4 }); box(3.0, .1, 1.3, wd, 0, 2.6, 0, d); [-1.35, 1.35].forEach(function (sx) { box(.08, 2.55, 1.1, mt, sx, 1.3, 0, d); }); box(2.6, .5, .05, wd, 0, 2.2, -.55, d); [-.75, .75].forEach(function (sx) { var c2 = grp(sx, 0, 1.1, Math.PI, d); box(.9, .08, .85, wd, 0, 1.6, 0, c2); box(.9, .9, .06, wd, 0, 2.15, -.42, c2); [[-.4, -.38], [.4, -.38], [-.4, .38], [.4, .38]].forEach(function (q) { box(.05, 1.6, .05, mt, q[0], .8, q[1], c2); }); }); return d; }
        [[-7.5, 4.5], [7.5, 4.5], [-7.5, 8.5], [7.5, 8.5], [-3, 8.5], [3, 8.5]].forEach(function (q) { desk(q[0], q[1]); });
        door(g, 9.2, ZB + .06, 0, "Химия кабинеті");
      } }
  };
  LOC.hood = { n: "Тартпа шкаф", d: "Улы, ұшқыш заттармен жұмыс", hood: 1, bg: LOC.lab.bg, hemi: LOC.lab.hemi, key: LOC.lab.key, spot: LOC.lab.spot, env: LOC.lab.env, exp: LOC.lab.exp, mats: LOC.lab.mats, build: LOC.lab.build };
  var ORDER = ["lab", "hood", "school"];
  window.L3LOC = { list: ORDER.map(function (k) { return [k, LOC[k].n]; }), cur: null, set: null };
  function curLoc() { var k = null; try { k = localStorage.getItem("l3loc"); } catch (e) {} return LOC[k] ? k : "lab"; }

  window.l3buildRoom = function (sc) {
    window.L3SC = sc;
    var dummy = function () { var o = new T.Mesh(new T.PlaneGeometry(.01, .01), new T.MeshBasicMaterial({ color: 0xffffff })); o.visible = false; sc.add(o); return o; };
    sc.userData.room = { wall: dummy(), side: dummy(), side2: dummy(), floor: dummy(), tiles: dummy(), base: dummy() };
    var holder = new T.Group(); holder.name = "l3loc"; sc.add(holder); var lastK = "";
    function apply(k) {
      while (holder.children.length) { var o = holder.children.pop(); o.traverse(function (x) { if (x.geometry) x.geometry.dispose(); if (x.material) (Array.isArray(x.material) ? x.material : [x.material]).forEach(function (mm) { if (mm.map && mm.map !== LOUV) mm.map.dispose(); mm.dispose(); }); }); }
      var L = LOC[k], m = mats(L.mats); window.L3LOC.sash = null; bench(holder, m, L.hood); L.build(holder, m);
      sc.background = C(L.bg); sc.fog = new T.Fog(C(L.bg), 20, 52); sc.environmentIntensity = L.env; EXP = L.exp;
      /* үстелге түсетін жарық шоғы — айналасы күңгірттеу, реакция анық көрінеді (процесс сахналарындағыдай) */
      var sp = new T.SpotLight(C(L.spot), 1.0, 28, .55, .85, 1); sp.position.set(.4, 9, 3.5); sp.target.position.set(.4, 0, -.2); holder.add(sp); holder.add(sp.target);
      sc.traverse(function (o) { if (o.isHemisphereLight) { o.color = C(L.hemi[0]); o.groundColor = C(L.hemi[1]); o.intensity = L.hemi[2]; } else if (o.isDirectionalLight && o.castShadow) { o.color = C(L.key[0]); o.intensity = L.key[1]; var sc2 = o.shadow.camera; sc2.left = -7.5; sc2.right = 8; sc2.top = 4.5; sc2.bottom = -4.5; sc2.far = 24; sc2.updateProjectionMatrix(); } });
      lastK = "#"; window.L3LOC.cur = k; try { localStorage.setItem("l3loc", k); } catch (e) {}
      updUI();
    }
    window.L3LOC.set = apply; apply(curLoc());
    var probe = new T.Mesh(new T.BoxGeometry(.001, .001, .001), new T.MeshBasicMaterial({ colorWrite: false, depthWrite: false })); probe.frustumCulled = false; sc.add(probe);
    probe.onBeforeRender = function (r, s2, cam) {
      if (EXP && Math.abs(r.toneMappingExposure - EXP) > .01) r.toneMappingExposure = EXP;
      try { fxTick(sc); } catch (e) {}
      var p = cam.position, k = (p.x < -XW + .2 ? "l" : p.x > XW - .2 ? "r" : "") + (p.y > CE - .2 ? "c" : "") + (p.z > ZF - .2 ? "f" : "");
      if (k === lastK) return; lastK = k;
      holder.children.forEach(function (o) { if (!o.userData.cz) { var c = new T.Vector3(); new T.Box3().setFromObject(o).getCenter(c); o.userData.cz = c; } var q = o.userData.cz, hide = false; if (o.name !== "bench") { if (k.indexOf("l") >= 0 && q.x < -XW + 2.5) hide = true; if (k.indexOf("r") >= 0 && q.x > XW - 2.5) hide = true; if (k.indexOf("c") >= 0 && q.y > CE - 1.2) hide = true; if (k.indexOf("f") >= 0 && q.z > ZF - 2.5) hide = true; } o.visible = !hide; });
    };
    setTimeout(ui, 0);
  };

  /* ================= Шынайы эффекттер: құю ағыны, тамшы, шашырау, лайлану, сұйықтың түрі ================= */
  var FX = window.L3FX = { t: performance.now(), streams: [], spray: null, sprayD: [], clouds: new WeakMap(), flowTex: null, drops: [] };
  function flowTex() { if (FX.flowTex) return FX.flowTex; FX.flowTex = tex(64, 256, function (c, W, H) { c.fillStyle = "rgba(255,255,255,.55)"; c.fillRect(0, 0, W, H); for (var i = 0; i < 60; i++) { var x = Math.random() * W, w = 2 + Math.random() * 6, a = .25 + Math.random() * .7; c.fillStyle = "rgba(255,255,255," + a.toFixed(2) + ")"; c.fillRect(x, 0, w, H); } for (var k = 0; k < 40; k++) { c.fillStyle = "rgba(255,255,255," + (.3 + Math.random() * .7).toFixed(2) + ")"; c.fillRect(Math.random() * W, Math.random() * H, 3 + Math.random() * 10, 6 + Math.random() * 24); } }); FX.flowTex.wrapS = FX.flowTex.wrapT = T.RepeatWrapping; if ("colorSpace" in FX.flowTex) FX.flowTex.colorSpace = T.NoColorSpace || ""; return FX.flowTex; }
  function sprayMesh(sc) { if (FX.spray && FX.spray.parent === sc) return FX.spray; var n = 160, m = new T.InstancedMesh(new T.SphereGeometry(1, 8, 6), new T.MeshStandardMaterial({ color: 0xffffff, roughness: .05, metalness: 0, transparent: true, opacity: .85, envMapIntensity: .6 }), n); m.instanceMatrix.setUsage(T.DynamicDrawUsage); m.frustumCulled = false; m.userData.noPick = 1; m.count = 0; sc.add(m); FX.spray = m; FX.sprayD = []; return m; }
  function emitSpray(sc, x, y, z, col, n, sp) { var m = sprayMesh(sc); for (var i = 0; i < n && FX.sprayD.length < 160; i++) { var a = Math.random() * 6.283, v = (.4 + Math.random() * .9) * (sp || 1); FX.sprayD.push({ x: x + Math.cos(a) * .02, y: y, z: z + Math.sin(a) * .02, vx: Math.cos(a) * v * .6, vy: .6 + Math.random() * 1.1 * (sp || 1), vz: Math.sin(a) * v * .6, r: .008 + Math.random() * .016, l: .25 + Math.random() * .35, c: col }); } }
  FX.emit = emitSpray;
  var _m4 = new T.Matrix4(), _q = new T.Quaternion(), _v = new T.Vector3(), _s = new T.Vector3(), _c = new T.Color();
  function fxTick(sc) {
    var now = performance.now(), dt = Math.min(.05, (now - FX.t) / 1000); FX.t = now; if (dt <= 0) return;
    var A = window.L3APP;
    /* 1) жаңа ағындарды табу: қолданбаның жай цилиндрін шынайы ағынмен ауыстырамыз */
    for (var i = 0; i < sc.children.length; i++) {
      var o = sc.children[i];
      if (!o.isMesh || o.userData.fxDone || !o.userData.noPick || !o.geometry || o.geometry.type !== "CylinderGeometry" || !o.material || !o.material.transparent) continue;
      var gp = o.geometry.parameters; if (!gp || gp.radialSegments !== 12 || gp.height !== 1) continue;
      o.userData.fxDone = 1; var drop = gp.radiusTop < .02, col = o.material.color.clone();
      var st = { src: o, drop: drop, col: col, t: 0, last: 0 };
      if (!drop) {
        var core = new T.Mesh(new T.CylinderGeometry(.034, .022, 1, 18, 8, true), new T.MeshStandardMaterial({ color: col.clone().lerp(new T.Color(1, 1, 1), .25), transparent: true, opacity: .9, roughness: .04, metalness: 0, envMapIntensity: 1.1, alphaMap: flowTex(), depthWrite: false, side: T.DoubleSide }));
        core.material.alphaMap = flowTex().clone(); core.material.alphaMap.needsUpdate = true; core.material.alphaMap.repeat.set(1, 2);
        var inner = new T.Mesh(new T.CylinderGeometry(.018, .012, 1, 12), new T.MeshStandardMaterial({ color: col, transparent: true, opacity: .75, roughness: .1, depthWrite: false }));
        core.userData.noPick = inner.userData.noPick = 1; core.renderOrder = inner.renderOrder = 5; sc.add(core); sc.add(inner); st.core = core; st.inner = inner;
      }
      o.visible = false; FX.streams.push(st);
    }
    /* 2) ағындарды анимациялау */
    FX.streams = FX.streams.filter(function (st) {
      var o = st.src, alive = !!o.parent; st.t += dt;
      var top = o.position.y + o.scale.y / 2, bot = o.position.y - o.scale.y / 2, x = o.position.x, z = o.position.z;
      if (!st.drop) {
        if (!alive) { st.fade = (st.fade || 0) + dt; }
        var f = st.fade ? Math.max(0, 1 - st.fade / .25) : Math.min(1, st.t / .12), h = Math.max(.02, (top - bot) * (st.fade ? f : 1));
        [st.core, st.inner].forEach(function (m, j) { m.position.set(x + Math.sin(st.t * 37 + j) * .0025, top - h / 2, z + Math.cos(st.t * 29) * .0025); m.scale.set(1 + Math.sin(st.t * 40) * .06, h, 1 + Math.cos(st.t * 33) * .06); m.material.opacity = (j ? .75 : .9) * f; });
        st.core.material.alphaMap.offset.y -= dt * 3.2;
        if (alive && st.t > .1) { st.last += dt; if (st.last > .03) { st.last = 0; emitSpray(sc, x, bot + .01, z, st.col, 3, 1); } }
        if (st.fade && st.fade > .3) { [st.core, st.inner].forEach(function (m) { sc.remove(m); m.geometry.dispose(); m.material.dispose(); }); return false; }
        return true;
      }
      /* тамшылап: жеке тамшылар құлайды */
      if (alive) { st.last += dt; if (st.last > .22) { st.last = 0; var d = new T.Mesh(new T.SphereGeometry(.02, 12, 10), new T.MeshStandardMaterial({ color: st.col.clone().lerp(new T.Color(1, 1, 1), .2), transparent: true, opacity: .92, roughness: .03, envMapIntensity: 1.2 })); d.userData.noPick = 1; d.position.set(x, top, z); d.userData.v = 0; d.userData.bot = bot; d.userData.col = st.col; sc.add(d); FX.drops.push(d); } }
      return alive;
    });
    FX.drops = FX.drops.filter(function (d) { d.userData.v += 9.8 * dt * .6; d.position.y -= d.userData.v * dt; d.scale.set(.85, 1 + Math.min(.8, d.userData.v * .25), .85); if (d.position.y <= d.userData.bot) { emitSpray(sc, d.position.x, d.userData.bot + .01, d.position.z, d.userData.col, 7, .7); sc.remove(d); d.geometry.dispose(); d.material.dispose(); return false; } return true; });
    /* 3) шашыраған тамшылар (бір InstancedMesh) */
    if (FX.spray) {
      var m = FX.spray, n = 0; FX.sprayD = FX.sprayD.filter(function (p) { p.l -= dt; if (p.l <= 0) return false; p.vy -= 9.8 * .55 * dt; p.x += p.vx * dt; p.y += p.vy * dt; p.z += p.vz * dt; return true; });
      FX.sprayD.forEach(function (p, k) { _s.setScalar(p.r * Math.min(1, p.l * 4)); _m4.compose(_v.set(p.x, p.y, p.z), _q, _s); m.setMatrixAt(k, _m4); m.setColorAt(k, _c.copy(p.c).lerp(new T.Color(1, 1, 1), .35)); n = k + 1; });
      m.count = n; m.instanceMatrix.needsUpdate = true; if (m.instanceColor) m.instanceColor.needsUpdate = true;
    }
    if (!A || !A.S || !A.S.items || window.L3NX) return; /* V247: сұйық пен тұнбаны lab3dfx.js өзі көрсетеді */
    /* 4) ыдыстағы сұйық: шынайы мөлдірлік, «сүт» сияқты жарқырауды азайту; лайлану бұлты */
    A.S.items.forEach(function (it) {
      var vm = it.vm; if (!vm || !vm.liqM || !it.vis) return;
      var Lm = vm.liqM; Lm.emissiveIntensity = Math.min(Lm.emissiveIntensity, .035); Lm.roughness = .3; Lm.metalness = 0; Lm.envMapIntensity = .18;
      var view = it.view, hasCol = view && view.col, ppt = view && view.ppt;
      if (hasCol && !ppt) Lm.opacity = Math.max(Lm.opacity, .72);
      if (vm.pptM) { vm.pptM.roughness = .9; if (vm.pptM.emissive) vm.pptM.emissive.multiplyScalar(.25); }
      /* лайлану бұлты: тұнба түзілгенде ыдыс ішінде бөлшектер пайда болып, баяу шөгеді */
      var cl = FX.clouds.get(it), P = vm.P, g = it.g, sx = g.scale.x || 1;
      if (ppt && it.turb > 0 && it.vis.dv > 0) {
        if (!cl) { var N = 90, im = new T.InstancedMesh(new T.IcosahedronGeometry(1, 0), new T.MeshStandardMaterial({ color: 0xffffff, roughness: .9, transparent: true, opacity: .95 }), N); im.instanceMatrix.setUsage(T.DynamicDrawUsage); im.frustumCulled = false; im.userData.noPick = 1; im.renderOrder = 5; sc.add(im); cl = { im: im, p: [], col: null }; for (var q = 0; q < N; q++) cl.p.push({ a: Math.random() * 6.283, r: Math.sqrt(Math.random()), h: Math.random(), v: .03 + Math.random() * .06, s: .006 + Math.random() * .012, w: Math.random() * 6 }); FX.clouds.set(it, cl); }
        cl.col = new T.Color(ppt); cl.on = 1;
      }
      if (!cl) return;
      if (!(ppt && it.turb > 0)) cl.on = Math.max(0, (cl.on || 0) - dt * .6);
      if (cl.on <= 0 || !g.parent) { sc.remove(cl.im); cl.im.geometry.dispose(); cl.im.material.dispose(); FX.clouds.delete(it); return; }
      var yb = P.yb, ly = l3level(it.id, it.vis.dv); cl.im.material.color.copy(cl.col); cl.im.material.opacity = .95 * Math.min(1, cl.on);
      cl.p.forEach(function (p, k) {
        p.h = Math.max(0, p.h - p.v * dt * (1 - p.h * .3)); p.w += dt * 1.5;
        var y = yb + .02 + p.h * Math.max(.02, ly - yb - .04), rr = (window.l3rat ? l3rat(P.p, y) : (P.rad || .3)) - P.ro - .02, a = p.a + Math.sin(p.w) * .15;
        _v.set(Math.cos(a) * p.r * rr, y, Math.sin(a) * p.r * rr).multiplyScalar(1); _v.x *= sx; _v.z *= sx; _v.y *= (g.scale.y || 1); _v.add(g.position);
        _s.setScalar(p.s * sx * (p.h > 0 ? 1 : .7)); _q.setFromEuler(new T.Euler(p.w, p.a, 0)); _m4.compose(_v, _q, _s); cl.im.setMatrixAt(k, _m4);
      });
      cl.im.instanceMatrix.needsUpdate = true;
    });
  }
  /* Fe³⁺ + SCN⁻: қан-қызыл комплекс түсі басым болуы керек (бұрын сары түспен араласып, қызғылт-сары шығатын) */
  if (typeof window.evalTube === "function" && !window.evalTube.__fx) { var ET = window.evalTube; window.evalTube = function (t) { var ev = ET.apply(this, arguments); try { if (ev && ev.sol === "FeSCN" && !ev.ppt.length) ev.liq = "#b3121c"; } catch (e) {} return ev; }; window.evalTube.__fx = 1; }

  /* ================= Майнкрафттағыдай таңдау жолағы (9 ұяшық) + «Толық көру» ================= */
  var TOOLS3 = [["burner", "Спирт шамы", "#ff9f43"], ["stirrer", "Магнитті араластырғыш", "#9aa6ae"], ["balance", "Таразы", "#c9ced3"], ["ph", "pH-метр", "#2b8cf0"], ["titr", "Титрлеу қондырғысы", "#8aa0b4"], ["photo", "Спектрофотометр", "#e58a2b"], ["therm", "Термометр", "#2fa36b"], ["funnel", "Сүзгі воронкасы", "#d9d4c4"], ["litmus", "Лакмус қағазы", "#8e6bbf"], ["unip", "Индикатор қағазы", "#f2c14e"]];
  function catalog() {
    var S = [], V = window.L3VES || {}, R = window.L3R || {}, O = window.L3ORDER || [], SOL = window.L3SOL || [], EX = window.L3EXP || [];
    S.push(["Ыдыстар", ["tube", "beaker", "flask", "rflask", "vflask", "cyl", "evap"].filter(function (t) { return V[t]; }).map(function (t) { return { k: "vessel", id: t, n: V[t].n, s: V[t].cap + " мл-ге дейін", c: "#cfe8f2" }; })]);
    S.push(["Құралдар", TOOLS3.concat(window.L3KIT ? L3KIT.tools : []).map(function (t) { return { k: "tool", id: t[0], n: t[1], c: t[2] }; })]);
    function rg(f) { return O.filter(function (i) { return R[i] && f(R[i], i); }).map(function (i) { var r = R[i]; return { k: "reg", id: i, n: (r.g === "ind" || i === "s_DMG") ? r.n : r.s, s: r.g === "ind" ? "индикатор" : r.n, c: r.col }; }); }
    S.push(["Реактивтер", rg(function (r) { return r.g === "main" || r.g === "ind"; })]);
    S.push(["Катиондар", rg(function (r) { return r.g === "cat"; })]);
    S.push(["Аниондар", rg(function (r) { return r.g === "an"; })]);
    S.push(["Арнайы реагенттер", rg(function (r) { return r.g === "sp"; })]);
    S.push(["Органика", rg(function (r) { return r.g === "org"; })]);
    S.push(["Элементтер", SOL.map(function (s) { return { k: "sol", id: s.s, n: s.s === "I" ? "I₂" : s.s, s: s.n, c: s.col }; })]);
    S.push(["Тәжірибелер", EX.map(function (e, i) { return { k: "exp", id: String(i), n: (i + 1) + ". " + e.t, s: e.steps.length + " қадам", c: "#0f766e" }; })]);
    return S;
  }
  function findItem(k, id) { var r = null; catalog().some(function (s) { return s[1].some(function (it) { if (it.k === k && it.id === id) { r = it; return true; } }); }); return r; }
  function ico(it) {
    var c = it.c || "#ccc", k = it.k, id = it.id;
    if (k === "vessel") { var p = { tube: "M17 5v22a5 5 0 0 0 10 0V5", beaker: "M10 7v22a3 3 0 0 0 3 3h18a3 3 0 0 0 3-3V7", flask: "M18 5h8v9l8 16a2 2 0 0 1-2 3H12a2 2 0 0 1-2-3l8-16z", rflask: "M19 5h6v9a10 10 0 1 1-6 0z", vflask: "M20 4h4v14a9 7 0 1 1-4 0z", cyl: "M15 5v25h14V5M12 32h20", evap: "M7 20h30a15 9 0 0 1-30 0z" }[id] || "M10 7v22h24V7"; return '<svg viewBox="0 0 44 40" aria-hidden="true"><path d="' + p + '" fill="rgba(200,230,245,.25)" stroke="#e8f4fa" stroke-width="2" stroke-linejoin="round"/></svg>'; }
    if (k === "reg") return '<svg viewBox="0 0 44 40" aria-hidden="true"><rect x="18" y="3" width="8" height="5" rx="1" fill="#2b2f33"/><path d="M15 8h14v5c4 2 6 5 6 9v13a3 3 0 0 1-3 3H12a3 3 0 0 1-3-3V22c0-4 2-7 6-9z" fill="rgba(240,246,250,.92)"/><path d="M10 24h24v11a3 3 0 0 1-3 3H13a3 3 0 0 1-3-3z" fill="' + c + '"/></svg>';
    if (k === "sol") return '<svg viewBox="0 0 44 40" aria-hidden="true"><rect x="10" y="6" width="24" height="5" rx="2" fill="#2b2f33"/><rect x="11" y="11" width="22" height="26" rx="3" fill="rgba(220,235,242,.35)" stroke="#e8f4fa" stroke-width="1.5"/><g fill="' + c + '" stroke="rgba(0,0,0,.25)" stroke-width=".6"><path d="M14 33l4-6 5 3-2 4z"/><path d="M22 34l3-7 6 2-1 5z"/><path d="M17 27l3-5 4 2-1 4z"/></g></svg>';
    if (k === "exp") return '<svg viewBox="0 0 44 40" aria-hidden="true"><path d="M18 4h8v10l9 17a3 3 0 0 1-3 5H12a3 3 0 0 1-3-5l9-17z" fill="rgba(15,118,110,.35)" stroke="#e8f4fa" stroke-width="2"/><text x="22" y="31" text-anchor="middle" font-size="11" font-weight="700" fill="#fff">' + (+id + 1) + '</text></svg>';
    return '<svg viewBox="0 0 44 40" aria-hidden="true"><circle cx="22" cy="20" r="14" fill="' + c + '"/><circle cx="22" cy="20" r="14" fill="none" stroke="rgba(255,255,255,.6)" stroke-width="2"/><text x="22" y="25" text-anchor="middle" font-size="13" font-weight="800" fill="#fff">' + E(it.n.slice(0, 2)) + '</text></svg>';
  }
  function E(s) { return String(s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }
  var HOT = null, HSEL = 0, ALLB = '<button type="button" class="l3h-all" aria-expanded="false" title="Барлық заттар"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/></svg><span>Зат қосу</span></button>';
  function loadHot() { if (HOT) return HOT; try { HOT = JSON.parse(localStorage.getItem("l3hot") || "null"); } catch (e) {} if (!Array.isArray(HOT) || HOT.length !== 9) HOT = [null, null, null, null, null, null, null, null, null]; return HOT; }
  function saveHot() { try { localStorage.setItem("l3hot", JSON.stringify(HOT)); } catch (e) {} }
  /* жаңа зат кадрдан тыс түссе, камераны соған бұру (үлкен құралдарды L3KIT өзі көрсетеді) */
  function look(A, o) {
    if (!o || !o.g || !A.cm || !A.X || (window.L3X && L3X.pn && L3X.pn[o.id])) return; var c = A.cm, a = c.tx, b = o.g.position.x;
    if (typeof a === "number" && Math.abs(b - a) > .9) A.X.tw(.5, function (k) { c.tx = a + (b - a) * k; }, null);
  }
  function useItem(it, place) {
    var A = window.L3APP; if (!A || !it) return;
    try {
      if (it.k === "exp") { var ex = (window.L3EXP || [])[+it.id]; if (ex && A.startExp) A.startExp(ex); return; }
      if (it.k === "reg" || it.k === "sol") {
        var S = A.S, vs = S.items.filter(function (i) { return i.kind === "vessel"; }), ves = (S.sel && S.sel.kind === "vessel") ? S.sel : (S.lastVes && vs.indexOf(S.lastVes) >= 0 ? S.lastVes : (vs.length === 1 ? vs[0] : null));
        if (place || !vs.length || !ves) { look(A, A.spawn(it.k, it.id)); if (!place && vs.length > 1 && !ves) A.toast("Бөтелке үстелге қойылды. Құю үшін ыдысты басып таңдаңыз, сосын қайта басыңыз.", ""); return; }
        if (ves.busy) { A.toast("Ыдыс бос емес: алдыңғы әрекет аяқталсын.", "err"); return; }
        var src = A.spawn(it.k, it.id); if (src) { A.pourFrom(src, ves); S.sel = ves; S.lastVes = ves; A.refresh && A.refresh(); } return;
      }
      look(A, A.spawn(it.k, it.id));
    } catch (e) { try { A.toast("Бұл затты қосу мүмкін болмады.", "err"); } catch (x) {} }
  }
  function drawHot(bar) {
    loadHot();
    bar.innerHTML = ALLB + HOT.map(function (s, i) { var it = s && findItem(s.k, s.id); return '<div class="l3h-s' + (i === HSEL ? " on" : "") + '" data-i="' + i + '"><button type="button" class="l3h-b" data-i="' + i + '" aria-label="' + (i + 1) + '-ұяшық: ' + (it ? E(it.n) + ' — қолдану' : 'бос, зат таңдау') + '" title="' + (it ? E(it.n) + (it.s ? " — " + E(it.s) : "") : "Бос ұяшық — «Зат қосу» батырмасын басыңыз") + '"><span class="l3h-n">' + (i + 1) + '</span>' + (it ? ico(it) + '<span class="l3h-t">' + E(it.n) + '</span>' : '<span class="l3h-plus" aria-hidden="true">+</span>') + '</button>' + (it ? '<button type="button" class="l3h-x" data-x="' + i + '" aria-label="' + (i + 1) + '-ұяшықты босату" title="Босату">×</button>' : '') + '</div>'; }).join("") +
      '';
  }
  function drawInvPanel(pan, q) {
    q = (q || "").trim().toLowerCase();
    var h = '<div class="l3i-h"><b>Барлық заттар</b><button type="button" class="l3i-c" aria-label="Жабу">×</button></div><input class="l3i-q" type="search" placeholder="Іздеу: HCl, колба, темір…" aria-label="Зат іздеу" value="' + E(q) + '"><p class="l3i-tip">Затты басыңыз — бірден үстелге шығады және ' + (HSEL + 1) + '-ұяшыққа сақталады.</p><div class="l3i-sc">';
    catalog().forEach(function (sec) { var its = sec[1].filter(function (it) { return !q || (it.n + " " + (it.s || "")).toLowerCase().indexOf(q) >= 0; }); if (!its.length) return; h += '<h4>' + sec[0] + '</h4><div class="l3i-g">' + its.map(function (it) { return '<button type="button" class="l3i-it" draggable="true" data-k="' + it.k + '" data-id="' + E(it.id) + '" title="' + E(it.n + (it.s ? " — " + it.s : "")) + '">' + ico(it) + '<span>' + E(it.n) + '</span></button>'; }).join("") + '</div>'; });
    pan.innerHTML = h + '</div>';
  }
  function hotbar(host) {
    if (host.querySelector(".l3h")) return;
    var bar = document.createElement("div"); bar.className = "l3h"; bar.setAttribute("role", "toolbar"); bar.setAttribute("aria-label", "Таңдау жолағы: 1–9");
    var pan = document.createElement("div"); pan.className = "l3i"; pan.hidden = true; pan.setAttribute("role", "dialog"); pan.setAttribute("aria-label", "Барлық заттар");
    host.appendChild(bar); host.appendChild(pan); drawHot(bar);
    function fit() { var w = host.clientWidth || 600, hs = Math.max(44, Math.min(58, Math.floor((w - 66) / 10))); bar.style.setProperty("--hs", hs + "px"); bar.classList.toggle("sm", hs < 50); }
    fit(); try { new ResizeObserver(fit).observe(host); } catch (e) { window.addEventListener("resize", fit); }
    var root = host.closest(".l3"); if (root) root.classList.add("l3-hot");
    function openInv(on) { pan.hidden = !on; var b = bar.querySelector(".l3h-all"); if (b) b.setAttribute("aria-expanded", on ? "true" : "false"); if (on) { var hp = host.querySelector(".l3-help.on"); if (hp) hp.classList.remove("on"); drawInvPanel(pan); var i = pan.querySelector(".l3i-q"); if (i) i.focus(); } }
    window.L3CAT = function (k) { openInv(true); if (k !== "exp") return; var h = [].filter.call(pan.querySelectorAll("h4"), function (x) { return x.textContent === "Тәжірибелер"; })[0], c = pan.querySelector(".l3i-sc"); if (h && c) c.scrollTop = h.offsetTop - c.offsetTop; };
    function put(k, id) { loadHot(); var i = HOT[HSEL] ? HOT.indexOf(null) : HSEL; if (i < 0) i = HSEL; HOT[i] = { k: k, id: id }; HSEL = i; saveHot(); drawHot(bar); openInv(false); var it = findItem(k, id); if (it) useItem(it, true); }
    bar.addEventListener("click", function (e) {
      var x = e.target.closest("[data-x]"); if (x) { HOT[+x.getAttribute("data-x")] = null; saveHot(); drawHot(bar); return; }
      if (e.target.closest(".l3h-all")) { openInv(pan.hidden); return; }
      var b = e.target.closest(".l3h-b"); if (!b) return; var i = +b.getAttribute("data-i"); HSEL = i;
      var s = HOT[i]; if (s) { useItem(findItem(s.k, s.id)); drawHot(bar); } else { drawHot(bar); openInv(true); }
    });
    bar.addEventListener("dragover", function (e) { if (e.target.closest(".l3h-s")) e.preventDefault(); });
    bar.addEventListener("drop", function (e) { var s = e.target.closest(".l3h-s"); if (!s) return; e.preventDefault(); var d = (e.dataTransfer.getData("text/plain") || "").split("|"); if (d.length === 2) { HSEL = +s.getAttribute("data-i"); HOT[HSEL] = null; put(d[0], d[1]); } });
    pan.addEventListener("click", function (e) { if (e.target.closest(".l3i-c")) { openInv(false); return; } var it = e.target.closest(".l3i-it"); if (it) put(it.getAttribute("data-k"), it.getAttribute("data-id")); });
    pan.addEventListener("dragstart", function (e) { var it = e.target.closest(".l3i-it"); if (it) e.dataTransfer.setData("text/plain", it.getAttribute("data-k") + "|" + it.getAttribute("data-id")); });
    pan.addEventListener("input", function (e) { if (e.target.classList.contains("l3i-q")) { var v = e.target.value, pos = e.target.selectionStart; drawInvPanel(pan, v); var i = pan.querySelector(".l3i-q"); i.focus(); try { i.setSelectionRange(pos, pos); } catch (x) {} } });
    pan.addEventListener("keydown", function (e) { if (e.key === "Escape") { openInv(false); bar.querySelector(".l3h-all").focus(); } });
    document.addEventListener("keydown", function (e) { if (!host.isConnected) return; if (e.target.closest && e.target.closest("input,textarea,select,[contenteditable]")) return; if (e.key >= "1" && e.key <= "9" && !e.ctrlKey && !e.metaKey && !e.altKey) { var r = host.getBoundingClientRect(); if (r.bottom < 0 || r.top > innerHeight) return; HSEL = +e.key - 1; var s = HOT[HSEL]; drawHot(bar); if (s) useItem(findItem(s.k, s.id)); } else if ((e.key === "e" || e.key === "у") && !e.ctrlKey) { var r2 = host.getBoundingClientRect(); if (r2.bottom < 0 || r2.top > innerHeight) return; openInv(pan.hidden); } });
  }

  /* локация ауыстыру: «Локация» батырмасы → суретті карталар */
  var ICON = {
    hood: '<svg viewBox="0 0 120 72" aria-hidden="true"><rect width="120" height="72" fill="#dfe6e9"/><rect x="52" width="16" height="10" fill="#aab6bd"/><rect x="18" y="8" width="84" height="42" rx="2" fill="#fff" stroke="#9fb0b8" stroke-width="2"/><rect x="24" y="17" width="72" height="31" fill="#c3ccd1"/><path d="M24 27h72M24 37h72" stroke="#77868f"/><rect x="24" y="15" width="72" height="17" fill="#a9d4e8" opacity=".6"/><rect x="24" y="31" width="72" height="2.5" fill="#5d6c75"/><rect x="18" y="48" width="84" height="4" fill="#3b464e"/><rect x="20" y="52" width="80" height="18" fill="#eef1f2" stroke="#c5ced3"/><path d="M50 48v-8h8v8M66 48l4-9h2l4 9z" fill="#5aa7d6"/></svg>',
    lab: '<svg viewBox="0 0 120 72" aria-hidden="true"><rect width="120" height="72" fill="#e6ede9"/><rect y="52" width="120" height="20" fill="#c3c8cb"/><g fill="#fff" stroke="#c9cfd2"><rect x="8" y="6" width="20" height="10"/><rect x="50" y="6" width="20" height="10"/><rect x="92" y="6" width="20" height="10"/></g><rect x="4" y="22" width="16" height="22" fill="#cfe7f6" stroke="#fff" stroke-width="2"/><rect x="28" y="38" width="64" height="5" fill="#eceeef"/><rect x="30" y="43" width="60" height="14" fill="#e4e8ea"/><rect x="34" y="24" width="2" height="14" fill="#fff"/><rect x="84" y="24" width="2" height="14" fill="#fff"/><rect x="34" y="28" width="52" height="2" fill="#fff"/><rect x="38" y="20" width="4" height="8" fill="#7a4a1c"/><rect x="60" y="20" width="4" height="8" fill="#d9e8ee"/><rect y="18" width="120" height="1.5" fill="#f2c230"/><rect x="98" y="26" width="16" height="30" fill="#f4f5f5" stroke="#d6dadc"/></svg>',
    school: '<svg viewBox="0 0 120 72" aria-hidden="true"><rect width="120" height="72" fill="#efe7d6"/><rect y="44" width="120" height="10" fill="#8fb3a0"/><rect y="54" width="120" height="18" fill="#9c6f4a"/><rect x="28" y="10" width="64" height="24" fill="#23493a" stroke="#8a5a34" stroke-width="2"/><g stroke="#fff" stroke-width="1.2" opacity=".85"><path d="M34 17h30M34 23h40M34 29h22"/></g><rect x="4" y="12" width="14" height="22" fill="#cfe7f6" stroke="#fff" stroke-width="2"/><rect x="2" y="10" width="4" height="28" fill="#c98b5b"/><rect x="16" y="10" width="4" height="28" fill="#c98b5b"/><rect x="36" y="44" width="48" height="5" fill="#dcd4c4"/><rect x="38" y="49" width="44" height="12" fill="#e6dfd0"/><rect x="98" y="16" width="14" height="10" fill="#fbfbf8" stroke="#ccc"/></svg>'
  };
  function updUI() { var b = document.querySelector(".l3lc-b"); if (b && window.L3LOC.cur) b.querySelector("span").textContent = LOC[window.L3LOC.cur].n; [].forEach.call(document.querySelectorAll(".l3lc-c"), function (c) { c.setAttribute("aria-pressed", c.getAttribute("data-loc") === window.L3LOC.cur ? "true" : "false"); }); }
  function ui() {
    var cv = document.querySelector("#lbp canvas"); if (!cv) return; var host = cv.parentNode; if (host.querySelector(".l3lc")) { updUI(); hotbar(host); return; }
    if (getComputedStyle(host).position === "static") host.style.position = "relative";
    var d = document.createElement("div"); d.className = "l3lc";
    d.innerHTML = '<button type="button" class="l3lc-b" aria-expanded="false" aria-haspopup="true" title="Локацияны ауыстыру"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M12 21s-7-6.3-7-11.5A7 7 0 0 1 19 9.5C19 14.7 12 21 12 21z"/><circle cx="12" cy="9.5" r="2.5"/></svg><span></span></button>' +
      '<div class="l3lc-p" hidden role="group" aria-label="Локация таңдау"><b>Локация</b>' + ORDER.map(function (k) { return '<button type="button" class="l3lc-c" data-loc="' + k + '" aria-pressed="false">' + ICON[k] + '<span><strong>' + LOC[k].n + '</strong><small>' + LOC[k].d + '</small></span></button>'; }).join("") + '</div>';
    var btn = d.querySelector(".l3lc-b"), pan = d.querySelector(".l3lc-p");
    function open(on) { pan.hidden = !on; btn.setAttribute("aria-expanded", on ? "true" : "false"); }
    btn.onclick = function () { open(pan.hidden); };
    pan.onclick = function (e) { var c = e.target.closest("[data-loc]"); if (!c) return; open(false); if (c.getAttribute("data-loc") !== window.L3LOC.cur) window.L3LOC.set(c.getAttribute("data-loc")); btn.focus(); };
    d.addEventListener("keydown", function (e) { if (e.key === "Escape") { open(false); btn.focus(); } });
    document.addEventListener("click", function (e) { if (!d.contains(e.target)) open(false); });
    host.appendChild(d); updUI(); hotbar(host);
  }
  try { var st = document.createElement("style"); st.textContent = '#main #lbt.tabs.labt{background:var(--bench,#f6f7f8)!important;z-index:30!important;padding-bottom:6px!important}.l3lc{position:absolute;left:10px;top:10px;z-index:5}.l3lc-b{display:flex;align-items:center;gap:6px;min-height:36px;padding:6px 12px;border:0;border-radius:10px;background:rgba(255,255,255,.92);color:#1b2730;font:inherit;font-size:13px;font-weight:600;box-shadow:0 2px 10px rgba(0,0,0,.15);cursor:pointer}.l3lc-p{position:absolute;left:0;top:44px;width:min(300px,80vw);padding:10px;border-radius:14px;background:#fff;color:#1b2730;box-shadow:0 10px 30px rgba(0,0,0,.22);display:flex;flex-direction:column;gap:8px}.l3lc-p[hidden]{display:none}.l3lc-p>b{font-size:12px;letter-spacing:.05em;text-transform:uppercase;color:#6b7b85}.l3lc-c{display:flex;gap:10px;align-items:center;padding:6px;border:2px solid transparent;border-radius:12px;background:#f4f6f7;color:inherit;font:inherit;text-align:left;cursor:pointer}.l3lc-c svg{width:96px;height:58px;border-radius:8px;flex:none}.l3lc-c strong{display:block;font-size:14px}.l3lc-c small{display:block;font-size:12px;color:#5b6b73;margin-top:2px}.l3lc-c[aria-pressed="true"]{border-color:#0f766e;background:#e8f4f2}.l3lc-b:focus-visible,.l3lc-c:focus-visible{outline:3px solid #7fe0ff}.l3-setp label:has(.l3-bgsel){display:none}@media (max-width:600px){.l3-rx{left:8px!important;right:8px!important;top:auto!important;bottom:118px!important;max-width:none!important;max-height:42%;overflow:auto;font-size:13px}}.l3h{position:absolute;left:50%;bottom:58px;transform:translateX(-50%);z-index:5;display:flex;gap:4px;padding:5px;border-radius:12px;background:rgba(18,22,28,.72);backdrop-filter:blur(8px);-webkit-backdrop-filter:blur(8px);box-shadow:0 6px 20px rgba(0,0,0,.3);max-width:calc(100% - 16px);overflow-x:auto}.l3h-s{position:relative;flex:none}.l3h-b{position:relative;width:var(--hs,58px);height:var(--hs,58px);display:flex;flex-direction:column;align-items:center;justify-content:center;gap:1px;padding:2px;border:2px solid rgba(255,255,255,.16);border-radius:9px;background:linear-gradient(180deg,rgba(255,255,255,.1),rgba(255,255,255,.03));color:#fff;font:inherit;cursor:pointer}.l3h-b svg{width:34px;height:30px}.l3h-s.on .l3h-b{border-color:#ffd54a;box-shadow:0 0 0 2px rgba(255,213,74,.35) inset}.l3h-n{position:absolute;left:4px;top:2px;font-size:10px;font-weight:700;opacity:.7}.l3h-t{font-size:9.5px;line-height:1.1;max-width:54px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.l3h-plus{font-size:20px;opacity:.35}.l3h-x{position:absolute;right:-4px;top:-4px;width:20px;height:20px;border:0;border-radius:50%;background:#d23b2b;color:#fff;font-size:13px;line-height:1;cursor:pointer;opacity:0}.l3h-s:hover .l3h-x,.l3h-x:focus-visible{opacity:1}.l3h-all{position:sticky;left:0;z-index:1;flex:none;background:rgba(40,36,20,.96)!important;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:2px;min-width:calc(var(--hs,58px) + 12px);height:var(--hs,58px);padding:2px 6px;border:2px solid rgba(255,213,74,.6);border-radius:9px;background:rgba(255,213,74,.14);color:#ffe58a;font:inherit;font-size:11px;font-weight:700;cursor:pointer}.l3h-b:focus-visible,.l3h-all:focus-visible,.l3i-it:focus-visible{outline:3px solid #7fe0ff;outline-offset:1px}.l3i{position:absolute;right:8px;top:8px;bottom:8px;width:min(360px,calc(100% - 16px));z-index:6;display:flex;flex-direction:column;border-radius:14px;background:rgba(20,25,31,.94);color:#eef3f6;box-shadow:0 12px 40px rgba(0,0,0,.45);padding:10px}.l3i[hidden]{display:none}.l3i-h{display:flex;justify-content:space-between;align-items:center}.l3i-c{width:36px;height:36px;border:0;border-radius:9px;background:rgba(255,255,255,.1);color:#fff;font-size:20px;cursor:pointer}.l3i-q{margin:8px 0 4px;min-height:40px;padding:6px 10px;border-radius:10px;border:1px solid rgba(255,255,255,.2);background:rgba(255,255,255,.08);color:#fff;font:inherit;font-size:14px}.l3i-tip{margin:0 0 6px;font-size:12px;opacity:.7}.l3i-sc{overflow:auto;flex:1;padding-right:2px}.l3i h4{margin:10px 0 6px;font-size:11px;letter-spacing:.06em;text-transform:uppercase;opacity:.65}.l3i-g{display:grid;grid-template-columns:repeat(auto-fill,minmax(74px,1fr));gap:6px}.l3i-it{display:flex;flex-direction:column;align-items:center;gap:3px;min-height:74px;padding:6px 4px;border:1px solid rgba(255,255,255,.12);border-radius:10px;background:rgba(255,255,255,.05);color:inherit;font:inherit;font-size:11.5px;line-height:1.15;text-align:center;cursor:pointer}.l3i-it:hover{background:rgba(255,213,74,.14);border-color:rgba(255,213,74,.5)}.l3i-it svg{width:40px;height:34px}.l3-hot .l3-inv,.l3-hot [data-bar=inv]{display:none!important}.l3h.sm .l3h-t{display:none}.l3h.sm .l3h-b svg{width:26px;height:22px}.l3h.sm .l3h-all span{display:none}.l3h.sm{gap:3px;padding:4px}'; document.head.appendChild(st); } catch (e) {}
  setTimeout(function () { if (window.L3LOC.cur == null && document.querySelector("#lbp canvas") && /^#labs(\/bench)?$/.test(location.hash || "") && typeof window.chbRR === "function") window.chbRR(); }, 0);
})(0);
/* LAB3D-END */