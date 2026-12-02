/* chembilim · 3D зертхана: локациялар (V208). Бөлме мен үстел толығымен осында салынады.
   «Заманауи зертхана» — ақ арал-үстел (қиғаш ұшында раковина), жарықтандырылған реактив сөресі, кептіргіш тақта,
   торлы төбе мен жарық панельдері, терезелер мен радиатор, артта екінші арал, қабырға үстелі, шкафтар, есік, газ құбыры.
   «Мектеп кабинеті» — көрсету үстелі, жасыл тақта, парталар, перделі терезелер, плакаттар, шкаф.
   Үстел беті y=0, заттар аймағы x ±2.95, z ±1.3 (бұрынғыдай). Қабырғалар ішке қарайды. */
(function boot(n) {
  if (window.LAB3D) return;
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
  function bench(g, m) {
    var B = grp(0, 0, 0, 0, g); B.name = "bench";
    var top = slab([[-3.4, -1.62], [4.3, -1.62], [5.4, -.8], [5.4, .8], [4.3, 1.62], [-3.4, 1.62]], .1, m.solid, -.1, B); top.userData.top = 1;
    box(7.0, 2.86, 3.0, m.white2, .15, -1.6, 0, B); box(6.8, .22, 2.8, m.dark, .15, -3.09, 0, B);
    slab([[3.6, -1.5], [4.25, -1.5], [5.25, -.75], [5.25, .75], [4.25, 1.5], [3.6, 1.5]], 2.86, m.white2, -3.03, B);
    cabinetRun(B, -3.35, 3.6, 1.52, 2.7, -2.95, m, ["l", "d", "r", "l", "d", "r"]);
    cabinetRun(grp(0, 0, 0, Math.PI, B), -3.6, 3.35, 1.52, 2.7, -2.95, m, ["l", "d", "r", "l", "d", "r"]);
    [[4.75, 1.13, -Math.PI / 4.6], [5.27, 0, -Math.PI / 2], [4.75, -1.13, -Math.PI + Math.PI / 4.6]].forEach(function (q) { var d = grp(q[0], 0, q[1], q[2] + Math.PI / 2, B); box(1.15, 2.62, .05, m.white, 0, -1.6, .02, d); box(.035, .42, .05, m.chrome, .4, -.9, .07, d); });
    [[-3.3, 1.45], [-3.3, -1.45], [4.6, 1.3], [4.6, -1.3], [5.2, 0]].forEach(function (q) { cyl(.05, .05, .2, m.dark, q[0], -3.1, q[1], B, 10); });
    /* раковина */
    var sk = grp(4.45, 0, 0, 0, B);
    box(1.2, .03, 1.3, m.basin, 0, .01, 0, sk); box(1.0, .5, 1.1, m.basin, 0, -.27, 0, sk);
    var fau = grp(.75, 0, 0, 0, sk); cyl(.05, .06, .9, m.chrome, 0, .45, 0, fau, 16); var arc = new T.Mesh(new T.TorusGeometry(.3, .045, 12, 28, Math.PI), m.chrome); arc.position.set(-.3, .9, 0); fau.add(arc); cyl(.04, .04, .12, m.chrome, -.6, .84, 0, fau, 12);
    [-.16, .16].forEach(function (dz) { var v = cyl(.04, .04, .14, M({ color: 0x2e9d57, roughness: .4 }), 0, .55, dz, fau, 12); v.rotation.x = Math.PI / 2; });
    /* реактив сөресі */
    var R = grp(0, 0, -.05, 0, B);
    [-3.2, 0, 3.2].forEach(function (x) {
      box(.1, 2.9, .6, m.white, x, 1.45, 0, R);
      [.6, 1.1].forEach(function (y, j) { var sm = M({ color: j ? 0xd23b2b : 0xf4f4f4, roughness: .35 }); box(.02, .26, .2, sm, x + .07, y, .18, R); box(.02, .26, .2, sm, x - .07, y, .18, R); });
    });
    [1.55, 2.75].forEach(function (y) { box(6.5, .07, .78, m.white, 0, y, 0, R); box(6.3, .015, .1, m.led, 0, y - .045, .25, R).castShadow = false; });
    var BOT = [[-2.7, 0, "w"], [-2.35, 0, "a"], [-1.95, 0, "w"], [-1.2, 0, "f"], [-.6, 0, "a"], [.5, 0, "w"], [1.0, 0, "w"], [1.6, 0, "b"], [2.4, 0, "a"], [-2.6, 1, "b"], [-1.7, 1, "w"], [-.9, 1, "a"], [.4, 1, "f"], [1.3, 1, "w"], [2.2, 1, "b"], [2.7, 1, "w"]];
    BOT.forEach(function (q, j) {
      var gb = grp(q[0], q[1] ? 2.79 : 1.59, 0, 0, R), k = q[2];
      if (k === "a" || k === "w") { var am = k === "a", h = .34 + (j % 3) * .05; cyl(.09, .1, h, am ? M({ color: 0x6b3e14, roughness: .15 }) : new T.MeshStandardMaterial({ color: C(0xf2f6f8), roughness: .3, transparent: true, opacity: .8 }), 0, h / 2, 0, gb, 16); cyl(.05, .05, .07, M({ color: [0x1d1d1f, 0xb3261e, 0x2f6db5][j % 3] }), 0, h + .035, 0, gb, 12); plane(.15, .12, M({ color: 0xfdfcf7 }), 0, h * .5, .101, 0, 0, gb); }
      else if (k === "f") { gb.add(new T.Mesh(new T.LatheGeometry([[0, 0], [.15, 0], [.06, .22], [.06, .32]].map(function (a) { return new T.Vector2(a[0], a[1]); }), 20), m.glass)); }
      else cyl(.12, .11, .26, m.glass, 0, .13, 0, gb, 20).castShadow = false;
    });
    /* кептіргіш тақта */
    var D = grp(3.75, 1.15, -.1, Math.PI / 2, B);
    box(1.3, 1.7, .06, m.white, 0, .85, 0, D); box(.06, 1.15, .06, m.alu, 0, -.55, 0, D);
    for (var r = 0; r < 4; r++) for (var c2 = 0; c2 < 4; c2++) cyl(.018, .018, .42, m.white, -.45 + c2 * .3, .3 + r * .38, .18, D, 8).rotation.x = .9;
    box(1.3, .05, .3, m.alu, 0, .05, .12, D);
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
        [[-2.2, 2.6], [-.4, 2.7], [1.4, 2.6], [-2.2, -2.7], [.6, -2.7], [-6, -4.2], [-3.5, -4.3], [1.5, -4.2]].forEach(function (q) { stool(g, q[0], q[1]); });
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
        plane(10, 3.2, M({ map: bt, roughness: .9 }), 0, 3.0, ZB + .08, 0, 0, g); box(10.3, 3.5, .1, M({ color: 0x8a5a34, roughness: .7 }), 0, 3.0, ZB + .03, g); box(10, .1, .3, M({ color: 0x8a5a34 }), 0, 1.35, ZB + .18, g);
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
  var ORDER = ["lab", "school"];
  window.L3LOC = { list: ORDER.map(function (k) { return [k, LOC[k].n]; }), cur: null, set: null };
  function curLoc() { var k = null; try { k = localStorage.getItem("l3loc"); } catch (e) {} return LOC[k] ? k : "lab"; }

  window.l3buildRoom = function (sc) {
    window.L3SC = sc;
    var dummy = function () { var o = new T.Mesh(new T.PlaneGeometry(.01, .01), new T.MeshBasicMaterial({ color: 0xffffff })); o.visible = false; sc.add(o); return o; };
    sc.userData.room = { wall: dummy(), side: dummy(), side2: dummy(), floor: dummy(), tiles: dummy(), base: dummy() };
    var holder = new T.Group(); holder.name = "l3loc"; sc.add(holder); var lastK = "";
    function apply(k) {
      while (holder.children.length) { var o = holder.children.pop(); o.traverse(function (x) { if (x.geometry) x.geometry.dispose(); if (x.material) (Array.isArray(x.material) ? x.material : [x.material]).forEach(function (mm) { if (mm.map && mm.map !== LOUV) mm.map.dispose(); mm.dispose(); }); }); }
      var L = LOC[k], m = mats(L.mats); bench(holder, m); L.build(holder, m);
      sc.background = C(L.bg); sc.fog = new T.Fog(C(L.bg), 20, 52); sc.environmentIntensity = L.env; EXP = L.exp;
      /* үстелге түсетін жарық шоғы — айналасы күңгірттеу, реакция анық көрінеді (процесс сахналарындағыдай) */
      var sp = new T.SpotLight(C(L.spot), 1.0, 28, .55, .85, 1); sp.position.set(.4, 9, 3.5); sp.target.position.set(.4, 0, -.2); holder.add(sp); holder.add(sp.target);
      sc.traverse(function (o) { if (o.isHemisphereLight) { o.color = C(L.hemi[0]); o.groundColor = C(L.hemi[1]); o.intensity = L.hemi[2]; } else if (o.isDirectionalLight && o.castShadow) { o.color = C(L.key[0]); o.intensity = L.key[1]; } });
      lastK = "#"; window.L3LOC.cur = k; try { localStorage.setItem("l3loc", k); } catch (e) {}
      updUI();
    }
    window.L3LOC.set = apply; apply(curLoc());
    var probe = new T.Mesh(new T.BoxGeometry(.001, .001, .001), new T.MeshBasicMaterial({ colorWrite: false, depthWrite: false })); probe.frustumCulled = false; sc.add(probe);
    probe.onBeforeRender = function (r, s2, cam) {
      if (EXP && Math.abs(r.toneMappingExposure - EXP) > .01) r.toneMappingExposure = EXP;
      var p = cam.position, k = (p.x < -XW + .2 ? "l" : p.x > XW - .2 ? "r" : "") + (p.y > CE - .2 ? "c" : "") + (p.z > ZF - .2 ? "f" : "");
      if (k === lastK) return; lastK = k;
      holder.children.forEach(function (o) { if (!o.userData.cz) { var c = new T.Vector3(); new T.Box3().setFromObject(o).getCenter(c); o.userData.cz = c; } var q = o.userData.cz, hide = false; if (o.name !== "bench") { if (k.indexOf("l") >= 0 && q.x < -XW + 2.5) hide = true; if (k.indexOf("r") >= 0 && q.x > XW - 2.5) hide = true; if (k.indexOf("c") >= 0 && q.y > CE - 1.2) hide = true; if (k.indexOf("f") >= 0 && q.z > ZF - 2.5) hide = true; } o.visible = !hide; });
    };
    setTimeout(ui, 0);
  };

  /* локация ауыстыру: «Локация» батырмасы → суретті карталар */
  var ICON = {
    lab: '<svg viewBox="0 0 120 72" aria-hidden="true"><rect width="120" height="72" fill="#e6ede9"/><rect y="52" width="120" height="20" fill="#c3c8cb"/><g fill="#fff" stroke="#c9cfd2"><rect x="8" y="6" width="20" height="10"/><rect x="50" y="6" width="20" height="10"/><rect x="92" y="6" width="20" height="10"/></g><rect x="4" y="22" width="16" height="22" fill="#cfe7f6" stroke="#fff" stroke-width="2"/><rect x="28" y="38" width="64" height="5" fill="#eceeef"/><rect x="30" y="43" width="60" height="14" fill="#e4e8ea"/><rect x="34" y="24" width="2" height="14" fill="#fff"/><rect x="84" y="24" width="2" height="14" fill="#fff"/><rect x="34" y="28" width="52" height="2" fill="#fff"/><rect x="38" y="20" width="4" height="8" fill="#7a4a1c"/><rect x="60" y="20" width="4" height="8" fill="#d9e8ee"/><rect y="18" width="120" height="1.5" fill="#f2c230"/><rect x="98" y="26" width="16" height="30" fill="#f4f5f5" stroke="#d6dadc"/></svg>',
    school: '<svg viewBox="0 0 120 72" aria-hidden="true"><rect width="120" height="72" fill="#efe7d6"/><rect y="44" width="120" height="10" fill="#8fb3a0"/><rect y="54" width="120" height="18" fill="#9c6f4a"/><rect x="28" y="10" width="64" height="24" fill="#23493a" stroke="#8a5a34" stroke-width="2"/><g stroke="#fff" stroke-width="1.2" opacity=".85"><path d="M34 17h30M34 23h40M34 29h22"/></g><rect x="4" y="12" width="14" height="22" fill="#cfe7f6" stroke="#fff" stroke-width="2"/><rect x="2" y="10" width="4" height="28" fill="#c98b5b"/><rect x="16" y="10" width="4" height="28" fill="#c98b5b"/><rect x="36" y="44" width="48" height="5" fill="#dcd4c4"/><rect x="38" y="49" width="44" height="12" fill="#e6dfd0"/><rect x="98" y="16" width="14" height="10" fill="#fbfbf8" stroke="#ccc"/></svg>'
  };
  function updUI() { var b = document.querySelector(".l3lc-b"); if (b && window.L3LOC.cur) b.querySelector("span").textContent = LOC[window.L3LOC.cur].n; [].forEach.call(document.querySelectorAll(".l3lc-c"), function (c) { c.setAttribute("aria-pressed", c.getAttribute("data-loc") === window.L3LOC.cur ? "true" : "false"); }); }
  function ui() {
    var cv = document.querySelector("#lbp canvas"); if (!cv) return; var host = cv.parentNode; if (host.querySelector(".l3lc")) { updUI(); return; }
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
    host.appendChild(d); updUI();
  }
  try { var st = document.createElement("style"); st.textContent = '.l3lc{position:absolute;left:10px;top:10px;z-index:5}.l3lc-b{display:flex;align-items:center;gap:6px;min-height:36px;padding:6px 12px;border:0;border-radius:10px;background:rgba(255,255,255,.92);color:#1b2730;font:inherit;font-size:13px;font-weight:600;box-shadow:0 2px 10px rgba(0,0,0,.15);cursor:pointer}.l3lc-p{position:absolute;left:0;top:44px;width:min(300px,80vw);padding:10px;border-radius:14px;background:#fff;color:#1b2730;box-shadow:0 10px 30px rgba(0,0,0,.22);display:flex;flex-direction:column;gap:8px}.l3lc-p[hidden]{display:none}.l3lc-p>b{font-size:12px;letter-spacing:.05em;text-transform:uppercase;color:#6b7b85}.l3lc-c{display:flex;gap:10px;align-items:center;padding:6px;border:2px solid transparent;border-radius:12px;background:#f4f6f7;color:inherit;font:inherit;text-align:left;cursor:pointer}.l3lc-c svg{width:96px;height:58px;border-radius:8px;flex:none}.l3lc-c strong{display:block;font-size:14px}.l3lc-c small{display:block;font-size:12px;color:#5b6b73;margin-top:2px}.l3lc-c[aria-pressed="true"]{border-color:#0f766e;background:#e8f4f2}.l3lc-b:focus-visible,.l3lc-c:focus-visible{outline:3px solid #7fe0ff}.l3-setp label:has(.l3-bgsel){display:none}'; document.head.appendChild(st); } catch (e) {}
  setTimeout(function () { if (window.L3LOC.cur == null && document.querySelector("#lbp canvas") && /^#labs(\/bench)?$/.test(location.hash || "") && typeof window.chbRR === "function") window.chbRR(); }, 0);
})(0);
