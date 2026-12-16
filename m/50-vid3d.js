/* VID3D-BEGIN */
/* chembilim · V282: бейне-сабақтар — шынайы 3D (three.js) нұсқасы.
   Диктор дауысы, сөйлем уақыттары, субтитр мен дыбыс өзгермейді. v.cam(ctx, u) кадрды three.js-пен
   бөлек WebGL canvas-қа салып, 2D бейне canvas-ына көшіреді; үстіне 3D нүктеге байланған жазулар қосылады.
   three.js бастапқы жүктеуде қолданылмайды: бейне ашылғанда CHB3.need() арқылы жүктеледі. */
(function boot(n) {
  if (window.CHB_VID3) return;
  var NF = window.NF;
  if (!NF || !NF.VID || !window.CHB_VID2) { if ((n || 0) < 600) setTimeout(function () { boot((n || 0) + 1); }, 80); return; }
  window.CHB_VID3 = 1;
  var W = 640, H = 360, FONT = "'Open Sans','Noto Sans',system-ui,sans-serif", RW = 1280, RH = 720;

  function cl(x, a, b) { return Math.max(a, Math.min(b, x)); }
  function sm(a, b, x) { var t = cl((x - a) / (b - a), 0, 1); return t * t * (3 - 2 * t); }
  function eio(t) { t = cl(t, 0, 1); return t < .5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2; }
  function rnd(k) { var t = 43758.5453 * Math.sin(12.9898 * k + 78.233); return t - Math.floor(t); }
  function lerp(a, b, t) { return a + (b - a) * t; }
  function rr(c, x, y, w, h, r) { c.beginPath(); c.moveTo(x + r, y); c.arcTo(x + w, y, x + w, y + h, r); c.arcTo(x + w, y + h, x, y + h, r); c.arcTo(x, y + h, x, y, r); c.arcTo(x, y, x + w, y, r); c.closePath(); }

  /* ---------- three.js ортасы ---------- */
  var R = null;
  function three() {
    if (R) return R;
    if (!window.CHB3 || !window.CHB3.ready()) { if (window.CHB3) window.CHB3.need(); return null; }
    var T = window.THREE, cv = document.createElement("canvas");
    var ren = new T.WebGLRenderer({ canvas: cv, antialias: true, powerPreference: "high-performance" });
    ren.setPixelRatio(1); ren.setSize(RW, RH, false);
    ren.outputColorSpace = T.SRGBColorSpace; ren.toneMapping = T.ACESFilmicToneMapping; ren.toneMappingExposure = .82;
    ren.shadowMap.enabled = true; ren.shadowMap.type = T.PCFSoftShadowMap; ren.localClippingEnabled = true;
    R = { T: T, ren: ren, env: null, id: null, w: null };
    /* жұмсақ студия жарығы (рефлексия үшін) */
    var es = new T.Scene(), box = new T.Mesh(new T.BoxGeometry(10, 10, 10), new T.MeshBasicMaterial({ color: 0x404040, side: T.BackSide })); es.add(box);
    [[0, 4.9, 0, 6, 6, 3.2], [4.9, 1, 1, 3, 4, 1.6], [-4.9, 1.5, -1, 3, 3, 1.0], [0, 1, 4.9, 4, 2, .8]].forEach(function (p) {
      var m = new T.Mesh(new T.PlaneGeometry(p[3], p[4]), new T.MeshBasicMaterial({ color: new T.Color(p[5], p[5], p[5] * .97), side: T.DoubleSide }));
      m.position.set(p[0], p[1], p[2]); m.lookAt(0, 0, 0); es.add(m);
    });
    var pm = new T.PMREMGenerator(ren); R.env = pm.fromScene(es, .04).texture; pm.dispose();
    return R;
  }
  function col(h) { return new R.T.Color(h).convertSRGBToLinear(); }
  function ctex(w, h, draw, rep) {
    var cv = document.createElement("canvas"); cv.width = w; cv.height = h; draw(cv.getContext("2d"), w, h);
    var t = new R.T.CanvasTexture(cv); t.colorSpace = R.T.SRGBColorSpace; t.anisotropy = 4;
    if (rep) { t.wrapS = t.wrapT = R.T.RepeatWrapping; t.repeat.set(rep[0], rep[1]); }
    return t;
  }
  function noiseFill(x, w, h, n, cols, rmin, rmax, seed) { for (var i = 0; i < n; i++) { x.fillStyle = cols[i % cols.length]; x.globalAlpha = .25 + .6 * rnd(seed + i * 3.1); var r = rmin + (rmax - rmin) * Math.pow(rnd(seed + i * 1.7), 2.2); x.beginPath(); x.ellipse(rnd(seed + i) * w, rnd(seed + i * 2.3) * h, r, r * (.6 + .5 * rnd(i + seed * 5)), rnd(i) * 3, 0, 7); x.fill(); } x.globalAlpha = 1; }
  function disposeAll(o) { o.traverse(function (m) { if (m.geometry) m.geometry.dispose(); if (m.material) [].concat(m.material).forEach(function (q) { for (var k in q) if (q[k] && q[k].isTexture) q[k].dispose(); q.dispose(); }); }); }

  /* камера: {t, p:[x,y,z], l:[x,y,z], f} — кадрлар арасы жұмсақ */
  function camAt(K, u) {
    if (u <= K[0].t) return K[0]; var L = K[K.length - 1]; if (u >= L.t) return L;
    for (var i = 0; i < K.length - 1; i++) { var a = K[i], b = K[i + 1]; if (u <= b.t) { var e = eio((u - a.t) / (b.t - a.t)); return { p: a.p.map(function (v, j) { return lerp(v, b.p[j], e); }), l: a.l.map(function (v, j) { return lerp(v, b.l[j], e); }), f: lerp(a.f || 35, b.f || 35, e) }; } }
  }
  /* 2D: 3D нүктеден шығатын жазу */
  function proj(cam, v) { var p = v.clone().project(cam); return { x: (p.x + 1) / 2 * W, y: (1 - p.y) / 2 * H, z: p.z }; }
  function tag(c, u, P, txt, t0, t1, o) {
    o = o || {}; var a = sm(t0, t0 + .35, u) * (1 - sm(t1 - .35, t1, u)); if (a <= 0 || P.z > 1) return;
    var dx = o.dx == null ? 46 : o.dx, dy = o.dy == null ? -42 : o.dy, fs = o.size || 13;
    c.save(); c.globalAlpha = a; c.font = "600 " + fs + "px " + FONT; var tw = c.measureText(txt).width, bw = tw + 20, bh = fs + 14;
    var ex = cl(P.x + dx, 8 + (dx < 0 ? bw : 0), W - 8 - (dx < 0 ? 0 : bw)), ey = cl(P.y + dy, 14 + bh / 2, H - 52 - bh / 2);
    var ln = sm(t0, t0 + .4, u), mx = P.x + (ex - P.x) * ln, my = P.y + (ey - P.y) * ln;
    c.strokeStyle = "rgba(255,255,255,.92)"; c.lineWidth = 1.4; c.beginPath(); c.moveTo(P.x, P.y); c.lineTo(mx, my); c.stroke();
    c.fillStyle = "#fff"; c.beginPath(); c.arc(P.x, P.y, 2.6, 0, 7); c.fill(); c.strokeStyle = "rgba(255,255,255,.6)"; c.beginPath(); c.arc(P.x, P.y, 6 + 2 * Math.sin(u * 4), 0, 7); c.stroke();
    var bx = dx < 0 ? ex - bw : ex, wv = sm(t0 + .25, t0 + .6, u);
    if (wv > 0) { c.save(); rr(c, bx, ey - bh / 2, bw * wv, bh, 6); c.fillStyle = o.dark ? "rgba(20,22,28,.78)" : "rgba(255,255,255,.93)"; c.fill(); c.clip();
      var n = Math.floor(txt.length * sm(t0 + .35, t0 + .35 + .028 * txt.length, u)); c.fillStyle = o.dark ? "#fff" : "#16181d"; c.textBaseline = "middle"; c.fillText(txt.slice(0, n), bx + 10, ey + 1); c.restore(); }
    c.restore();
  }
  function card(c, u, txt, t0, t1, o) {
    o = o || {}; var a = sm(t0, t0 + .4, u) * (1 - sm(t1 - .4, t1, u)); if (a <= 0) return;
    var fs = o.size || 18; c.save(); c.globalAlpha = a; c.font = (o.w || 700) + " " + fs + "px " + FONT; var tw = c.measureText(txt).width;
    var x = o.x == null ? 22 : o.x === "c" ? W / 2 - tw / 2 - 16 : o.x, y = (o.y || 22) + 8 * (1 - eio(sm(t0, t0 + .5, u)));
    rr(c, x, y, tw + 32, fs + 22, 10); c.fillStyle = o.bg || "rgba(14,16,22,.62)"; c.fill();
    c.fillStyle = o.fg || "#fff"; c.textBaseline = "middle"; var n = o.type ? Math.floor(txt.length * sm(t0 + .2, t0 + .2 + .035 * txt.length, u)) : txt.length; c.fillText(txt.slice(0, n), x + 16, y + (fs + 22) / 2 + 1); c.restore();
  }
  function vignette(c) { var g = c.createRadialGradient(W / 2, H / 2, H * .35, W / 2, H / 2, W * .62); g.addColorStop(0, "rgba(0,0,0,0)"); g.addColorStop(1, "rgba(0,0,0,.38)"); c.fillStyle = g; c.fillRect(0, 0, W, H); }
  function fade(c, u, ts, col) { ts.forEach(function (t) { var a = 1 - Math.abs(u - t) / .3; if (a > 0) { c.fillStyle = col || "#fff"; c.globalAlpha = eio(a); c.fillRect(0, 0, W, H); c.globalAlpha = 1; } }); }
  function progress(c, u, v) { var tot = v.sc.reduce(function (s, q) { return s + q.d; }, 0); c.fillStyle = "rgba(255,255,255,.85)"; c.fillRect(0, H - 3, W * cl(u / tot, 0, 1), 3); }

  /* ---------- ортақ 3D бөлшектер ---------- */
  var EL = { C: ["#3a3a3e", .12], O: ["#e2382f", .115], H: ["#f2f2f2", .075] };
  function mol(atoms, bonds) {
    var T = R.T, g = new T.Group(), M = {};
    atoms.forEach(function (a) { var e = EL[a[0]]; if (!M[a[0]]) M[a[0]] = new T.MeshStandardMaterial({ color: col(e[0]), roughness: .28, metalness: .05, envMapIntensity: 1.2 }); var m = new T.Mesh(new T.SphereGeometry(e[1], 28, 20), M[a[0]]); m.position.set(a[1], a[2], a[3]); g.add(m); });
    var bm = new T.MeshStandardMaterial({ color: col("#c9ccd2"), roughness: .35 });
    (bonds || []).forEach(function (b) { var A = g.children[b[0]].position, B = g.children[b[1]].position, d = B.clone().sub(A), L = d.length(); var m = new T.Mesh(new T.CylinderGeometry(.028, .028, L, 12), bm); m.position.copy(A).add(B).multiplyScalar(.5); m.quaternion.setFromUnitVectors(new T.Vector3(0, 1, 0), d.normalize()); g.add(m); });
    return g;
  }
  function glucose() {
    var A = [], B = [], r = .32; for (var i = 0; i < 6; i++) { var an = i * Math.PI / 3; A.push([i === 5 ? "O" : "C", r * Math.cos(an), (i % 2 ? .05 : -.05), r * Math.sin(an)]); B.push([i, (i + 1) % 6]); }
    [0, 1, 2, 3].forEach(function (i) { var an = i * Math.PI / 3, k = A.length; A.push(["O", .58 * Math.cos(an), (i % 2 ? -.12 : .14), .58 * Math.sin(an)]); B.push([i, k]); A.push(["H", .72 * Math.cos(an), (i % 2 ? -.2 : .24), .72 * Math.sin(an)]); B.push([k, k + 1]); });
    var an4 = 4 * Math.PI / 3, k4 = A.length; A.push(["C", .6 * Math.cos(an4), .12, .6 * Math.sin(an4)]); B.push([4, k4]); A.push(["O", .82 * Math.cos(an4), .3, .82 * Math.sin(an4)]); B.push([k4, k4 + 1]);
    return mol(A, B);
  }
  function co2() { return mol([["C", 0, 0, 0], ["O", -.24, 0, 0], ["O", .24, 0, 0]], [[0, 1], [0, 2]]); }
  function ethanol() { return mol([["C", -.17, 0, 0], ["C", .1, .12, 0], ["O", .36, -.02, 0], ["H", .5, .08, 0], ["H", -.3, .1, .12], ["H", -.22, -.12, .1], ["H", -.2, -.03, -.16], ["H", .12, .22, .14], ["H", .12, .24, -.12]], [[0, 1], [1, 2], [2, 3], [0, 4], [0, 5], [0, 6], [1, 7], [1, 8]]); }

  /* ================= НАН НЕГЕ КӨПШИДІ? ================= */
  function breadWorld(v) {
    var T = R.T, TB = (NF.TB2 || {}).bread, sc = new T.Scene(); sc.environment = R.env;
    var cam = new T.PerspectiveCamera(35, 16 / 9, .02, 300);
    var amb = new T.HemisphereLight(col("#fff4e6"), col("#5a4636"), .45); sc.add(amb);
    var key = new T.DirectionalLight(col("#fff1dc"), 2.0); key.position.set(3, 5, 3.5); key.castShadow = true; key.shadow.mapSize.set(2048, 2048); key.shadow.bias = -.0004; key.shadow.radius = 4;
    var kc = key.shadow.camera; kc.left = -3; kc.right = 3; kc.top = 3; kc.bottom = -3; kc.near = .5; kc.far = 20; sc.add(key); sc.add(key.target);
    var rim = new T.DirectionalLight(col("#cfe0ff"), .7); rim.position.set(-4, 2.5, -3); sc.add(rim);

    /* текстуралар */
    var crumbT = ctex(1024, 1024, function (x, w, h) { x.fillStyle = "#ecd6a8"; x.fillRect(0, 0, w, h); noiseFill(x, w, h, 9000, ["#d6b77c", "#f8ead0", "#c9a466", "#e8cf9c"], .6, 6, 11); }, [1.3, 1.3]);
    var crustT = ctex(512, 512, function (x, w, h) { var g = x.createLinearGradient(0, 0, 0, h); g.addColorStop(0, "#a2531a"); g.addColorStop(1, "#c07a35"); x.fillStyle = g; x.fillRect(0, 0, w, h); noiseFill(x, w, h, 1800, ["#7e3d12", "#d89a52", "#8f4a18"], .8, 9, 21); }, [3, 3]);
    var woodT = ctex(1024, 512, function (x, w, h) { x.fillStyle = "#7b4d2c"; x.fillRect(0, 0, w, h); for (var i = 0; i < 160; i++) { x.strokeStyle = i % 3 ? "rgba(60,34,18,.35)" : "rgba(170,120,80,.25)"; x.lineWidth = .6 + 2.4 * rnd(i); x.beginPath(); var y = rnd(i + 3) * h; x.moveTo(0, y); for (var X = 0; X <= w; X += 32) x.lineTo(X, y + 6 * Math.sin(X * .01 + i) + 3 * Math.sin(X * .043 + i * 2)); x.stroke(); } });
    var stoneT = ctex(1024, 1024, function (x, w, h) { x.fillStyle = "#a79f95"; x.fillRect(0, 0, w, h); noiseFill(x, w, h, 5000, ["#958d83", "#bdb6ac", "#7d766d"], .5, 3, 31); }, [3, 3]);
    var doughT = ctex(512, 512, function (x, w, h) { x.fillStyle = "#f2e3c6"; x.fillRect(0, 0, w, h); noiseFill(x, w, h, 900, ["#e8d4ae", "#fbf2df"], 2, 14, 41); }, [2, 2]);
    var crumbM = new T.MeshStandardMaterial({ map: crumbT, bumpMap: crumbT, bumpScale: 2.2, roughness: .92 });
    var crustM = new T.MeshStandardMaterial({ map: crustT, bumpMap: crustT, bumpScale: 3, roughness: .62, color: col("#ffffff") });

    /* ---- A: тақтайдағы нан (0,0,0) ---- */
    var A = new T.Group(); sc.add(A);
    var wallT = ctex(512, 512, function (x, w, h) { var g = x.createRadialGradient(w * .55, h * .45, 20, w * .5, h * .5, w * .75); g.addColorStop(0, "#6e5a49"); g.addColorStop(1, "#2a211b"); x.fillStyle = g; x.fillRect(0, 0, w, h); });
    function wall(par) { var m = new T.Mesh(new T.PlaneGeometry(26, 12), new T.MeshBasicMaterial({ map: wallT })); m.position.set(0, 3, -4.5); par.add(m); return m; }
    wall(A);
    var counter = new T.Mesh(new T.BoxGeometry(12, .4, 7), new T.MeshStandardMaterial({ map: stoneT, roughness: .62, color: col("#9c948a") })); counter.position.y = -.2; counter.receiveShadow = true; A.add(counter);
    var board = new T.Mesh(new T.BoxGeometry(3.0, .08, 1.7), new T.MeshStandardMaterial({ map: woodT, roughness: .7 })); board.position.set(0, .04, 0); board.castShadow = board.receiveShadow = true; A.add(board);
    function breadShape(k) { var s = new T.Shape(); s.moveTo(-.46 * k, 0); s.lineTo(.46 * k, 0); s.bezierCurveTo(.5 * k, .2 * k, .5 * k, .4 * k, .53 * k, .56 * k); s.bezierCurveTo(.6 * k, .8 * k, .3 * k, .95 * k, 0, .95 * k); s.bezierCurveTo(-.3 * k, .95 * k, -.6 * k, .8 * k, -.53 * k, .56 * k); s.bezierCurveTo(-.5 * k, .4 * k, -.5 * k, .2 * k, -.46 * k, 0); return s; }
    var HOLES = [[.05, .45, .05, .036]]; for (var i = 0; i < 140; i++) { var hx = (-.38 + .76 * rnd(i + 5)), hy = .08 + .76 * rnd(i + 9), rr2 = .006 + .03 * Math.pow(rnd(i + 13), 3); if (Math.abs(hx) > .4 - rr2 || hy + rr2 > .85 - Math.abs(hx) * .4 || hy - rr2 < .06) continue; if (HOLES.some(function (q) { return Math.hypot(q[0] - hx, q[1] - hy) < q[2] + rr2 + .014; })) continue; HOLES.push([hx, hy, rr2, rr2 * (.65 + .3 * rnd(i))]); }
    HOLES.sort(function (a, b) { return b[2] - a[2]; });
    var ss = breadShape(.965); HOLES.forEach(function (q, j) { var p = new T.Path(), N = 18, pts = []; for (var a = 0; a < N; a++) { var an = -a / N * Math.PI * 2, f = 1 + .32 * (rnd(j * 31 + a) - .5); pts.push(new T.Vector2(q[0] + q[2] * f * Math.cos(an), q[1] + q[3] * f * Math.sin(an))); } p.setFromPoints(pts); p.closePath(); ss.holes.push(p); });
    var slice = new T.Mesh(new T.ExtrudeGeometry(ss, { depth: .07, bevelEnabled: true, bevelThickness: .006, bevelSize: .004, bevelSegments: 2, curveSegments: 28 }), [crumbM, crumbM]);
    var ringS = breadShape(1); ringS.holes.push(breadShape(.965)); var ring = new T.Mesh(new T.ExtrudeGeometry(ringS, { depth: .07, bevelEnabled: true, bevelThickness: .01, bevelSize: .008, bevelSegments: 3, curveSegments: 40 }), [crustM, crustM]); ring.castShadow = true; ring.position.y = -.0; slice.add(ring);
    slice.position.set(.55, .09, .35); slice.rotation.set(-.12, -.32, 0); slice.castShadow = slice.receiveShadow = true; A.add(slice);
    var loaf = new T.Mesh(new T.ExtrudeGeometry(breadShape(1.08), { depth: 1.2, bevelEnabled: true, bevelThickness: .08, bevelSize: .06, bevelSegments: 5, curveSegments: 32 }), [crumbM, crustM]);
    loaf.position.set(-.35, .09, -.85); loaf.rotation.y = -.32; loaf.castShadow = loaf.receiveShadow = true; A.add(loaf);
    var knife = new T.Group(), kb = new T.Mesh(new T.BoxGeometry(1.1, .006, .14), new T.MeshStandardMaterial({ color: col("#cfd3d8"), metalness: 1, roughness: .22 })), kh = new T.Mesh(new T.BoxGeometry(.5, .05, .1), new T.MeshStandardMaterial({ color: col("#2b1d14"), roughness: .5 }));
    kh.position.x = .78; knife.add(kb, kh); knife.position.set(-.2, .09, .62); knife.rotation.y = .18; kb.castShadow = kh.castShadow = true; A.add(knife);
    /* тесіктердегі газ көпіршіктері */
    var bubM = new T.MeshPhysicalMaterial({ color: col("#ffffff"), roughness: .04, metalness: 0, transparent: true, opacity: .28, envMapIntensity: 2.2, clearcoat: 1, iridescence: .8, iridescenceIOR: 1.3 });
    var bubs = HOLES.slice(0, 12).map(function (q) { var m = new T.Mesh(new T.SphereGeometry(1, 32, 24), bubM); m.userData.q = q; slice.add(m); m.position.set(q[0], q[1], .035); m.scale.setScalar(.001); return m; });
    var hole0 = HOLES[0];

    /* ---- B: микроәлем (40,0,0) ---- */
    var B = new T.Group(); B.position.set(40, 0, 0); sc.add(B);
    var skyT = ctex(512, 256, function (x, w, h) { var g = x.createRadialGradient(w * .5, h * .5, 10, w * .5, h * .5, w * .6); g.addColorStop(0, "#3f7f8a"); g.addColorStop(.55, "#1d4650"); g.addColorStop(1, "#0b1d24"); x.fillStyle = g; x.fillRect(0, 0, w, h); });
    var sky = new T.Mesh(new T.SphereGeometry(40, 32, 16), new T.MeshBasicMaterial({ map: skyT, side: T.BackSide, fog: false, toneMapped: false })); sky.rotation.y = -Math.PI / 2; B.add(sky);
    function cellGeo(seed) { var g = new T.SphereGeometry(1, 72, 54), p = g.attributes.position, v3 = new T.Vector3(); for (var i = 0; i < p.count; i++) { v3.fromBufferAttribute(p, i); var nn = 1 + .025 * Math.sin(v3.x * 7 + seed) * Math.sin(v3.y * 6 + seed * 2) + .018 * Math.sin(v3.z * 11 + seed * 3) + .01 * Math.sin((v3.x + v3.y) * 19); v3.multiplyScalar(nn); p.setXYZ(i, v3.x, v3.y, v3.z); } g.computeVertexNormals(); return g; }
    var cellM = new T.MeshPhysicalMaterial({ color: col("#e6c98a"), roughness: .3, metalness: 0, sheen: 1, sheenColor: col("#fff4d6"), sheenRoughness: .3, clearcoat: 1, clearcoatRoughness: .15, envMapIntensity: .9, transparent: true, opacity: .62, depthWrite: false });
    var farM = new T.MeshPhysicalMaterial({ color: col("#d9bb7c"), roughness: .35, sheen: 1, sheenColor: col("#fff4d6"), clearcoat: .8, envMapIntensity: .7 });
    var cell = new T.Mesh(cellGeo(1), cellM); cell.scale.set(1.15, 1, 1); B.add(cell);
    var nuc = new T.Mesh(new T.SphereGeometry(.3, 32, 24), new T.MeshStandardMaterial({ color: col("#a8743c"), roughness: .5 })); nuc.position.set(-.25, .12, .05); B.add(nuc);
    var vac = new T.Mesh(new T.SphereGeometry(.38, 32, 24), new T.MeshPhysicalMaterial({ color: col("#9cc7d6"), roughness: .2, transparent: true, opacity: .55, clearcoat: 1 })); vac.position.set(.32, -.1, -.05); B.add(vac);
    var granM = new T.MeshStandardMaterial({ color: col("#f0d48a"), roughness: .4, emissive: col("#5a4210"), emissiveIntensity: .3 }); for (var gi = 0; gi < 26; gi++) { var gr = new T.Mesh(new T.SphereGeometry(.035 + .03 * rnd(gi + 300), 12, 8), granM); var th0 = rnd(gi + 310) * 6.28, ph0 = Math.acos(2 * rnd(gi + 320) - 1), rad = .55 + .25 * rnd(gi + 330); gr.position.set(rad * Math.sin(ph0) * Math.cos(th0) * 1.1, rad * Math.cos(ph0) * .85, rad * Math.sin(ph0) * Math.sin(th0) * .85); B.add(gr); }
    var bud = new T.Mesh(cellGeo(5), cellM); bud.position.set(1.05, .55, .1); bud.scale.setScalar(.001); B.add(bud);
    var far = []; for (i = 0; i < 9; i++) { var f = new T.Mesh(cellGeo(i + 7), farM); var a2 = i * 2.4; f.position.set(Math.cos(a2) * (5 + 3 * rnd(i)), (rnd(i + 3) - .5) * 4, -4 - 6 * rnd(i + 5)); f.scale.setScalar(.6 + .7 * rnd(i + 8)); f.scale.x *= 1.15; f.userData.sp = .2 + .3 * rnd(i); B.add(f); far.push(f); }
    var dustG = new T.BufferGeometry(), dp = []; for (i = 0; i < 600; i++) dp.push((rnd(i) - .5) * 30, (rnd(i + 1e3) - .5) * 16, -rnd(i + 2e3) * 20 + 4); dustG.setAttribute("position", new T.Float32BufferAttribute(dp, 3));
    var dust = new T.Points(dustG, new T.PointsMaterial({ color: col("#cfefff"), size: .06, transparent: true, opacity: .5, depthWrite: false })); B.add(dust);
    var GLU = [], CO = [], ET = [];
    for (i = 0; i < 6; i++) { var gm = glucose(); gm.userData.t0 = TB[5] + .6 + i * .55; gm.userData.from = new T.Vector3(3.8 + rnd(i) * 1.5, (rnd(i + 2) - .5) * 3, (rnd(i + 4) - .5) * 2.5); gm.scale.setScalar(.7); B.add(gm); GLU.push(gm); }
    for (i = 0; i < 9; i++) { var cm = co2(); cm.userData.k = i; cm.scale.setScalar(1); B.add(cm); CO.push(cm); }
    for (i = 0; i < 4; i++) { var em = ethanol(); em.userData.k = i; em.scale.setScalar(.8); B.add(em); ET.push(em); }
    var microL = new T.PointLight(col("#ffe2b0"), 16, 20, 2); microL.position.set(2.5, 2.5, 3.5); B.add(microL);
    var microR = new T.PointLight(col("#7fd6ff"), 34, 20, 2); microR.position.set(-3, 1.5, -2.5); B.add(microR);

    /* ---- C: ыдыстағы қамыр (80,0,0) және D: пеш (120,0,0) — ортақ кесік қамыр ---- */
    function doughRig(parent, z0) {
      var g = new T.Group(); parent.add(g);
      var plane = new T.Plane(new T.Vector3(0, 0, -1), 0); var cut = [plane];
      var domeM = new T.MeshStandardMaterial({ map: doughT, bumpMap: doughT, bumpScale: 1.2, roughness: .78, clippingPlanes: cut, clipShadows: true, side: T.DoubleSide });
      var dome = new T.Mesh(new T.SphereGeometry(1, 96, 48, 0, Math.PI * 2, 0, Math.PI / 2), domeM); dome.castShadow = true; g.add(dome);
      var capM = new T.MeshStandardMaterial({ color: col("#e6cfa2"), roughness: .9, map: doughT, bumpMap: doughT, bumpScale: 1.5 });
      var rimM = new T.MeshStandardMaterial({ color: col("#ead9b8"), roughness: .7 }); var rim2 = new T.Mesh(new T.BufferGeometry(), rimM); g.add(rim2);
      var cap = new T.Mesh(new T.BufferGeometry(), capM); g.add(cap);
      var cavM = new T.MeshStandardMaterial({ color: col("#d9bf8d"), roughness: .6, side: T.BackSide, clippingPlanes: cut });
      var bubbles = []; for (var i = 0; i < 26; i++) { var bx = -.75 + 1.5 * rnd(i + 70), by = .08 + .7 * rnd(i + 71), br = .035 + .07 * Math.pow(rnd(i + 72), 1.6); if (by > Math.sqrt(Math.max(0, 1 - bx * bx)) * .8 - br) continue; var m = new T.Mesh(new T.SphereGeometry(1, 24, 16), cavM); m.userData.b = [bx, by, br]; g.add(m); bubbles.push(m); }
      var glM = new T.MeshPhysicalMaterial({ color: col("#fff6dc"), roughness: .3, transparent: true, opacity: .5, sheen: 1, sheenColor: col("#ffffff") });
      var gl = new T.Group(); g.add(gl);
      var state = { rx: 1, ry: .5, k: 1, firm: 0, gl: -1, crust: 0 };
      function rebuild() {
        var rx = state.rx, ry = state.ry, k = state.k;
        dome.scale.set(rx, ry, rx * .8);
        var s = new T.Shape(); s.moveTo(-rx, 0); for (var a = 0; a <= 64; a++) { var t = Math.PI - a / 64 * Math.PI; s.lineTo(rx * Math.cos(t), ry * Math.sin(t)); }
        bubbles.forEach(function (m) { var b = m.userData.b, r = b[2] * k * Math.min(rx, ry * 1.6), x = b[0] * rx, y = b[1] * ry; if (y < r + .02 || Math.abs(x) + r > rx * .96 || y + r > ry * Math.sqrt(Math.max(0, 1 - x * x / (rx * rx))) * .96) { m.visible = false; return; } m.visible = true; m.position.set(x, y, 0); m.scale.setScalar(r); var p = new T.Path(); p.absellipse(x, y, r * .97, r * .97, 0, Math.PI * 2, true); s.holes.push(p); });
        cap.geometry.dispose(); cap.geometry = new T.ShapeGeometry(s, 48);
        var rp = []; for (var a2 = 0; a2 <= 48; a2++) { var t2 = Math.PI - a2 / 48 * Math.PI; rp.push(new T.Vector3(rx * Math.cos(t2) * .985, ry * Math.sin(t2) * .985, .002)); } rim2.geometry.dispose(); rim2.geometry = new T.TubeGeometry(new T.CatmullRomCurve3(rp), 64, .022 + .02 * state.crust, 8, false); var uv = cap.geometry.attributes.uv; for (var i = 0; i < uv.count; i++) uv.setXY(i, uv.getX(i) * .7, uv.getY(i) * .7);
        /* глютен жіптері: көршілес көпіршіктер арасы */
        while (gl.children.length) { var c0 = gl.children.pop(); c0.geometry.dispose(); }
        var vis = bubbles.filter(function (m) { return m.visible; }), th = .006 + .012 * state.firm;
        vis.forEach(function (m, i) { vis.slice(i + 1).forEach(function (q) { var d = m.position.distanceTo(q.position); if (d > .3 * rx) return; var A2 = m.position.clone(), B2 = q.position.clone(), mid = A2.clone().add(B2).multiplyScalar(.5); mid.y += .03; mid.z = .004; A2.z = B2.z = .004; var cu = new T.QuadraticBezierCurve3(A2, mid, B2); gl.add(new T.Mesh(new T.TubeGeometry(cu, 10, th, 6, false), glM)); }); });
      }
      g.userData = { set: function (rx, ry, k, firm) { if (Math.abs(rx - state.rx) + Math.abs(ry - state.ry) + Math.abs(k - state.k) + Math.abs(firm - state.firm) < .004 && cap.geometry.attributes.position) return; state.rx = rx; state.ry = ry; state.k = k; state.firm = firm; rebuild(); },
        dome: domeM, rimM: rimM, glM: glM, plane: plane, bubbles: bubbles, g: g, st: state };
      return g;
    }
    var Cg = new T.Group(); Cg.position.set(80, 0, 0); sc.add(Cg);
    var counter2 = counter.clone(); counter2.position.set(0, -.2, 0); Cg.add(counter2); wall(Cg);
    var prof = []; for (i = 0; i <= 24; i++) { var t = i / 24; prof.push(new T.Vector2(.02 + 1.45 * Math.sin(t * Math.PI / 2) + .05 * t, -.0 + 1.0 * (1 - Math.cos(t * Math.PI / 2)))); }
    var bowlPlane = new T.Plane(new T.Vector3(0, 0, -1), 0);
    var bowl = new T.Mesh(new T.LatheGeometry(prof, 96), new T.MeshPhysicalMaterial({ color: col("#ffffff"), roughness: .04, metalness: 0, transmission: .96, thickness: .06, ior: 1.5, side: T.DoubleSide, clippingPlanes: [bowlPlane], envMapIntensity: 1.5 }));
    bowl.position.y = .01; Cg.add(bowl);
    var dC = doughRig(Cg); dC.position.y = .32; dC.scale.setScalar(1.25);
    var towel = new T.Mesh(new T.BoxGeometry(1.2, .03, .8), new T.MeshStandardMaterial({ color: col("#c9d8e6"), roughness: .95 })); towel.position.set(2.1, .015, .6); towel.rotation.y = .4; towel.receiveShadow = true; Cg.add(towel);
    var warmL = new T.PointLight(col("#ffb36b"), 0, 12, 2); warmL.position.set(2.5, 2.2, 2.5); Cg.add(warmL);

    var Dg = new T.Group(); Dg.position.set(120, 0, 0); sc.add(Dg);
    var ovenM = new T.MeshStandardMaterial({ color: col("#2a2c31"), roughness: .45, metalness: .55, side: T.BackSide });
    var oven = new T.Mesh(new T.BoxGeometry(5, 3, 4), ovenM); oven.position.set(0, 1.3, -.4); oven.receiveShadow = true; Dg.add(oven);
    var tray = new T.Mesh(new T.BoxGeometry(3.6, .05, 2.6), new T.MeshStandardMaterial({ color: col("#5c5f66"), metalness: .9, roughness: .35 })); tray.position.y = -.02; tray.receiveShadow = true; Dg.add(tray);
    var rodM = new T.MeshStandardMaterial({ color: col("#b7bac0"), metalness: 1, roughness: .25 });
    for (i = 0; i < 9; i++) { var rod = new T.Mesh(new T.CylinderGeometry(.018, .018, 4.6, 8), rodM); rod.rotation.z = Math.PI / 2; rod.position.set(0, -.08, -1.4 + i * .3); Dg.add(rod); }
    var elM = new T.MeshStandardMaterial({ color: col("#3a2a24"), emissive: col("#ff5a1a"), emissiveIntensity: 0, roughness: .5 });
    function heater(y) { var pts = []; for (var i = 0; i <= 10; i++) pts.push(new T.Vector3(-2 + 4 * i / 10, y, i % 2 ? -1.4 : 1.0)); var m = new T.Mesh(new T.TubeGeometry(new T.CatmullRomCurve3(pts, false, "catmullrom", .05), 120, .035, 8), elM); Dg.add(m); }
    heater(2.6); heater(-.25);
    var ovL1 = new T.PointLight(col("#ff8a3d"), 0, 10, 2); var ovFill = new T.PointLight(col("#ffe0c0"), 6, 12, 2); ovFill.position.set(-1.5, 2.2, 3); Dg.add(ovFill); ovL1.position.set(0, 2.3, .5); Dg.add(ovL1);
    var ovL2 = new T.PointLight(col("#ffb070"), 0, 10, 2); ovL2.position.set(1.5, 1.2, 2); Dg.add(ovL2);
    var dD = doughRig(Dg); dD.scale.setScalar(1.15);
    var ETD = []; for (i = 0; i < 6; i++) { var e2 = ethanol(); e2.scale.setScalar(.7); Dg.add(e2); ETD.push(e2); }

    /* ---- камера жолы ---- */
    var H0 = new T.Vector3(); function holeW(q) { var v3 = new T.Vector3(q[0], q[1], .08); slice.updateMatrixWorld(); return v3.applyMatrix4(slice.matrixWorld); }
    slice.updateMatrixWorld(true); var hw = holeW(hole0);
    var K = [
      { t: 0, p: [2.6, 1.55, 3.4], l: [0, .45, -.1], f: 34 }, { t: 4.4, p: [1.25, .82, 1.75], l: [.45, .48, .3], f: 32 },
      { t: 6.0, p: [hw.x + .32, hw.y + .08, hw.z + .55], l: [hw.x, hw.y, hw.z], f: 30 }, { t: 7.6, p: [hw.x + .06, hw.y + .01, hw.z + .12], l: [hw.x, hw.y, hw.z], f: 30 },
      { t: 7.75, p: [40.5, .4, 9], l: [40, 0, 0], f: 36 }, { t: 9.4, p: [40.4, .3, 7.5], l: [40, 0, 0], f: 36 }, { t: 12.4, p: [42.0, .9, 4.6], l: [40.2, .1, 0], f: 36 },
      { t: 15.5, p: [41.6, 1.4, 4.2], l: [40.4, .3, 0], f: 36 }, { t: 19.3, p: [42.6, .5, 4.8], l: [40.6, 0, 0], f: 38 }, { t: 23.8, p: [39.2, .7, 5.4], l: [40.2, .1, 0], f: 38 }, { t: 26.3, p: [40, 1.2, 12], l: [40, 0, 0], f: 40 },
      { t: 26.45, p: [83.2, 2.6, 5.2], l: [80, .7, 0], f: 34 }, { t: 29.5, p: [81.6, 1.5, 3.4], l: [80, .9, 0], f: 34 }, { t: 31.8, p: [80.9, 1.6, 3.9], l: [80, 1.0, 0], f: 34 }, { t: 35.4, p: [82.6, 2.2, 5.0], l: [80, .9, 0], f: 34 },
      { t: 35.55, p: [120.4, 1.8, 5.2], l: [120, .6, 0], f: 36 }, { t: 40.3, p: [121.2, 1.7, 3.8], l: [120, .65, 0], f: 34 }, { t: 43.4, p: [119.2, 1.5, 3.4], l: [120, .6, 0], f: 34 }, { t: 49.1, p: [121.4, 2.4, 3.6], l: [120, .7, -.3], f: 34 },
      { t: 49.25, p: [.9, .75, 1.6], l: [.2, .45, -.2], f: 32 }, { t: 54.5, p: [3.2, 2.1, 4.2], l: [0, .35, -.2], f: 34 }];
    var fogB = new T.FogExp2(col("#2a5d68"), .06);
    var dir = new T.Vector3();

    function update(u) {
      var st = u < TB[2] ? "A" : u < TB[8] ? "B" : u < TB[10] ? "C" : u < TB[13] ? "D" : "A";
      A.visible = st === "A"; B.visible = st === "B"; Cg.visible = st === "C"; Dg.visible = st === "D";
      sc.background = st === "B" ? col("#1b3b44") : st === "D" ? col("#0e0b0a") : col("#2a211b"); sc.fog = st === "B" ? fogB : null;
      key.visible = st === "A" || st === "C"; rim.visible = st !== "B"; amb.intensity = st === "B" ? .25 : st === "D" ? .2 : .55;
      /* A */
      bubs.forEach(function (m, i) { var q = m.userData.q, g = sm(TB[1] + .15 + i * .1, TB[1] + .7 + i * .1, u) * (st === "A" && u < TB[2] ? 1 : 0); m.scale.set(q[2] * .92 * g + .0001, q[3] * .92 * g + .0001, Math.min(q[2], q[3]) * .5 * g + .0001); });
      /* B */
      var bd = sm(TB[4] + .6, TB[4] + 2.6, u); bud.scale.set(.42 * bd + .001, .36 * bd + .001, .38 * bd + .001); bud.position.set(1.0 + .25 * bd, .5 + .18 * bd, .1);
      cell.rotation.y = u * .12; cell.scale.set(1.15 + .02 * Math.sin(u * 2), 1 - .02 * Math.sin(u * 2), 1);
      far.forEach(function (f, i) { f.rotation.y = u * f.userData.sp; f.position.y += Math.sin(u * .5 + i) * .0008; });
      dust.rotation.y = u * .01;
      GLU.forEach(function (g, i) { var t0 = g.userData.t0, e = cl((u - t0) / 2.4, 0, 1); g.visible = u > t0 - 1.2 && e < 1; var fr = g.userData.from, to = new T.Vector3(.4, .05, .3); var s0 = u < t0 ? (t0 - u) : 0; g.position.copy(fr).lerp(to, eio(e)).add(new T.Vector3(.4 * s0, 0, 0)); g.rotation.set(u * .7 + i, u * .5, i); g.scale.setScalar(.7 * (1 - sm(.8, 1, e)) + .001); });
      CO.forEach(function (m, i) { var p = ((u - TB[6] - .3) * .16 + i / 9) % 1; m.visible = u > TB[6] + .3 && st === "B"; var an = i * 2.1, el = (rnd(i + 3) - .5) * 1.6, rr3 = 1.25 + 4.5 * p; m.position.set(Math.cos(an) * rr3 * 1.1, el * rr3 * .5 + .3 * p, Math.sin(an) * rr3 * .8); m.rotation.set(u + i, u * .8, i); m.scale.setScalar(.8 * sm(0, .08, p) * (1 - sm(.85, 1, p)) + .001); });
      ET.forEach(function (m, i) { var p = ((u - TB[6] - 1) * .13 + i / 4) % 1; m.visible = u > TB[6] + 1 && st === "B"; var an = i * 1.7 + 1, rr3 = 1.3 + 4 * p; m.position.set(Math.cos(an) * rr3, (i % 2 ? .6 : -.5) * rr3 * .5, Math.sin(an) * rr3 * .7); m.rotation.set(u * .6, u + i, 0); m.scale.setScalar(.8 * sm(0, .1, p) * (1 - sm(.85, 1, p)) + .001); });
      /* C */
      if (st === "C") { var rise = sm(TB[8] + 1.2, TB[9] + 2.5, u), kk = 1 + 1.1 * rise; dC.userData.set(1.0 + .08 * rise, .42 + .5 * rise, kk, 0); var warm = sm(TB[9], TB[9] + 1.2, u); warmL.intensity = 12 * warm; key.color.copy(col("#fff1dc")).lerp(col("#ffcf96"), warm); key.position.set(3 - 4 * sm(TB[9], TB[10], u), 5, 3.5); }
      else { key.color.copy(col("#fff1dc")); key.position.set(3, 5, 3.5); }
      /* D */
      if (st === "D") { var heat = sm(TB[10], TB[10] + 1.5, u), r2 = sm(TB[10] + .5, TB[10] + 3.5, u), firm = sm(TB[11] + .3, TB[11] + 2, u), brown = sm(TB[12] + .8, TB[12] + 4.5, u);
        elM.emissiveIntensity = 2.6 * heat * (1 + .08 * Math.sin(u * 7)); ovL1.intensity = 16 * heat; ovL2.intensity = 8 * heat;
        dD.userData.set(1.1, .95 + .12 * r2, 2.1 + .7 * r2, firm);
        dD.userData.dome.color.copy(col("#ffffff")).lerp(col("#a5561c"), brown * .9); dD.userData.rimM.color.copy(col("#ead9b8")).lerp(col("#7a3810"), brown); if (Math.abs(dD.userData.st.crust - brown) > .05) { dD.userData.st.crust = brown; dD.userData.st.rx = 0; } dD.userData.dome.roughness = .78 - .25 * brown;
        dD.userData.glM.opacity = .5 + .45 * firm; dD.userData.glM.color.copy(col("#fff6dc")).lerp(col("#f0d49a"), firm);
        ETD.forEach(function (m, i) { var p = ((u - TB[10] - 1.6) * .3 + i / 6) % 1; m.visible = u > TB[10] + 1.6 && u < TB[11] + .3; m.position.set(-.8 + i * .32, 1.0 + 1.6 * p, .2 * Math.sin(i * 3)); m.rotation.set(u + i, u * .7, 0); m.scale.setScalar(.7 * Math.sin(Math.PI * p) + .001); }); }
      var C = camAt(K, u), sh = st === "B" ? .02 : .006; cam.position.set(C.p[0] + sh * Math.sin(u * .7), C.p[1] + sh * Math.sin(u * .9 + 1), C.p[2]); cam.lookAt(C.l[0], C.l[1], C.l[2]); cam.fov = C.f; cam.updateProjectionMatrix();
      var ox = st === "B" ? 40 : st === "C" ? 80 : st === "D" ? 120 : 0; key.target.position.set(ox, 0, 0); key.position.x += ox; key.target.updateMatrixWorld();
      var pz = new T.Vector3(); if (st === "C") { dC.updateMatrixWorld(); dC.userData.plane.setFromNormalAndCoplanarPoint(new T.Vector3(0, 0, -1), new T.Vector3(80, 0, 0)); bowlPlane.setFromNormalAndCoplanarPoint(new T.Vector3(0, 0, -1), new T.Vector3(80, 0, 0)); }
      if (st === "D") dD.userData.plane.setFromNormalAndCoplanarPoint(new T.Vector3(0, 0, -1), new T.Vector3(120, 0, 0));
      return st;
    }
    function W3(o, x, y, z) { var p = new T.Vector3(x, y, z); o.updateMatrixWorld(); return p.applyMatrix4(o.matrixWorld); }
    function overlay(c, u, st) {
      vignette(c);
      if (st === "A" && u < TB[2]) { var h1 = HOLES[1] || hole0; tag(c, u, proj(cam, holeW(h1)), "тесіктер", 1.2, 4.5, { dx: -56, dy: -40 }); tag(c, u, proj(cam, holeW(hole0)), "газ көпіршігі", TB[1] + .5, TB[2] - .2, { dx: 40, dy: -50 }); }
      if (st === "B") {
        card(c, u, "Кім жасады?", TB[2] + .1, TB[3] - .1, { x: "c", y: 150, size: 24 });
        tag(c, u, proj(cam, W3(B, -.6, .75, .6)), "ашытқы — тірі жасуша", TB[3] + .4, TB[5] - .1, { dx: -60, dy: -40 });
        tag(c, u, proj(cam, W3(B, 1.25, .68, .3)), "бүршіктеніп көбейеді", TB[4] + 1.6, TB[5] - .1, { dx: 40, dy: -40 });
        var gv = GLU.filter(function (g) { return g.visible; })[0]; if (gv) tag(c, u, proj(cam, gv.getWorldPosition(new T.Vector3())), "қант (глюкоза)", TB[5] + .7, TB[6] - .2, { dx: 30, dy: -46 });
        var cv = CO.filter(function (m) { return m.visible && m.scale.x > .6 && m.position.x > 0; })[0]; if (cv) tag(c, u, proj(cam, cv.getWorldPosition(new T.Vector3())), "CO₂ — көмірқышқыл газы", TB[6] + 1, TB[7], { dx: 30, dy: -40 });
        var ev = ET.filter(function (m) { return m.visible && m.scale.x > .6; })[1]; if (ev) tag(c, u, proj(cam, ev.getWorldPosition(new T.Vector3())), "этанол (спирт)", TB[6] + 2, TB[7], { dx: -50, dy: 40 });
        card(c, u, "C₆H₁₂O₆ → 2C₂H₅OH + 2CO₂", TB[6] + 2.2, TB[8] - .1, { type: 1 });
        card(c, u, "АШУ", TB[7] + .1, TB[8] - .15, { x: "c", y: 140, size: 34, w: 800, bg: "rgba(255,255,255,.9)", fg: "#16181d" });
      }
      if (st === "C") {
        var b0 = dC.userData.bubbles.filter(function (m) { return m.visible; }), bb = b0[2] || b0[0];
        if (bb) tag(c, u, proj(cam, bb.getWorldPosition(new T.Vector3()).add(new T.Vector3(0, 0, .01))), "газ көпіршігі", TB[8] + .5, TB[9] - .1, { dx: 40, dy: -40 });
        tag(c, u, proj(cam, W3(dC, -.35, .25, .005)), "ақуыз торы (глютен)", TB[8] + 1.6, TB[9] - .1, { dx: -60, dy: 50 });
        tag(c, u, proj(cam, W3(dC, .2, dC.children[0].scale.y, 0)), "қамыр көтеріледі", TB[8] + 3.2, TB[9] - .1, { dx: 40, dy: -36 });
        tag(c, u, proj(cam, W3(Cg, 1.4, .9, 0)), "жылы жер → ашытқы белсенді", TB[9] + .6, TB[10] - .2, { dx: 20, dy: -60 });
      }
      if (st === "D") {
        var dm = dD.children[0].scale.y;
        tag(c, u, proj(cam, W3(dD, .55, .3, 0)), "көпіршіктер ұлғаяды", TB[10] + .8, TB[11] - .1, { dx: 50, dy: -30 });
        var ev2 = ETD.filter(function (m) { return m.visible && m.scale.x > .5; })[0]; if (ev2) tag(c, u, proj(cam, ev2.getWorldPosition(new T.Vector3())), "спирт буланады", TB[10] + 2.4, TB[11], { dx: 40, dy: -30 });
        tag(c, u, proj(cam, W3(dD, -.45, .45, .005)), "ақуыз қатаяды → пішін бекиді", TB[11] + .4, TB[12] - .1, { dx: -50, dy: 60 });
        tag(c, u, proj(cam, W3(dD, .3, dm * .95, .3)), "қоңыр қыртыс", TB[12] + 1, TB[13] - .1, { dx: 40, dy: -40 });
        card(c, u, "қант + ақуыз → қоңыр қыртыс (Майяр реакциясы)", TB[12] + 1.8, TB[13] - .1, { type: 1, size: 15 });
      }
      if (u > TB[13]) card(c, u, "Әр нан — шағын химиялық зертхана", TB[13] + 1.2, 99, { x: "c", y: 26, size: 20 });
      fade(c, u, [TB[2], TB[8], TB[10], TB[13]], u > TB[7] && u < TB[9] ? "#fff" : "#000");
      progress(c, u, v);
    }
    return { scene: sc, camera: cam, update: update, overlay: overlay };
  }

  var WORLDS3 = { bread: breadWorld };
  function loading(c) { c.fillStyle = "#15171c"; c.fillRect(0, 0, W, H); c.fillStyle = "rgba(255,255,255,.75)"; c.font = "600 14px " + FONT; c.textAlign = "center"; c.fillText("3D жүктелуде…", W / 2, H / 2); c.textAlign = "left"; }
  NF.VID.forEach(function (v) {
    var mk = WORLDS3[v.id]; if (!mk || !v.voice) return;
    var flat = v.cam;
    v.cam = function (c, u) {
      var r = three(); if (!r) { loading(c); return; }
      if (r.id !== v.id) { if (r.w) { disposeAll(r.w.scene); } r.w = null; r.id = v.id; try { r.w = mk(v); } catch (e) { console.warn("vid3d", e); r.id = null; if (flat) flat(c, u); return; } }
      var st = r.w.update(u); r.ren.render(r.w.scene, r.w.camera);
      c.save(); c.drawImage(r.ren.domElement, 0, 0, W, H); c.restore();
      r.w.overlay(c, u, st);
    };
  });
})(0);
/* VID3D-END */