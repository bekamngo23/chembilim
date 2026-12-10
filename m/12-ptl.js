/* PTL-BEGIN */
/* chembilim · Периодтық кесте: баспа-оқулық стилі және әр элементтің өз 3D үлгісі (V221).
   1) Кесте: қағаз түсті ұяшықтар, санат — астыңғы жолақ (күңгірт сия түстері), топ нөмірлері, анық типографика.
   2) «Постер 360°»: r3build ауыстырылады — 20-ға жуық пішін түрі (разряд түтігі, керосиндегі металл, Дьюар ыдысы,
      құйма, кристалды өзек, висмуттың сатылы кристалы, электролиттік қабыршақ, дендрит, түйіршік, ампула, кремний
      пластинасы, анодталған ниобий, вольфрам спиралі, галлий, селен, радиоактивті үлгі, синтезделген элемент т.б.).
   Модельдер — шартты көрнекілік, нақты фотосурет емес (постердегі ескерту сақталады). */
(function boot(n) {
  if (window.CHB_PTL) return;
  /* V231: three.js әлі жүктелмесе күтеміз (window.THREE-ге жүгіну оны синхронды жүктейді); жүктелген сәтте бірден іске қосыламыз */
  if (window.CHB3 && !window.CHB3.ready()) { window.CHB3.on(function () { boot(n); }); return; }
  if (!window.THREE || typeof window.r3build !== "function" || typeof window.r3mat !== "function" || typeof window.r3f !== "function") { if ((n || 0) < 400) setTimeout(function () { boot((n || 0) + 1); }, 60); return; }
  window.CHB_PTL = 1;
  var T = THREE, oBuild = window.r3build;

  /* ---------- көмекшілер ---------- */
  var CMOFF = !(T.ColorManagement && T.ColorManagement.enabled);
  function C(c) { var x = new T.Color(c); if (CMOFF && x.convertSRGBToLinear) x.convertSRGBToLinear(); return x; }
  function H(a, b, c) { return r3h(a, b, c); }
  function M(c, m, r, x) { var cc = C(c), lum = cc.r * .3 + cc.g * .59 + cc.b * .11; var o = new T.MeshPhysicalMaterial({ color: cc, metalness: m, roughness: r, envMapIntensity: m > .5 ? .95 : lum < .1 ? .1 : .32 }); if (lum < .1 && m <= .5 && r < .45 && !(x && x.keepGloss)) o.roughness = .5; if (x) for (var k in x) o[k] = x[k]; return o; }
  function mesh(g, m, p, r, s) { var o = new T.Mesh(g, m); if (p) o.position.set(p[0], p[1], p[2]); if (r) o.rotation.set(r[0], r[1], r[2]); if (s) o.scale.set(s[0], s[1], s[2]); return o; }
  function glass(op) { return new T.MeshPhysicalMaterial({ color: 0xffffff, metalness: 0, roughness: .03, transparent: true, opacity: op || .2, envMapIntensity: 1.8, clearcoat: 1, clearcoatRoughness: 0, side: T.DoubleSide, depthWrite: false }); }
  /* бұдыр: радиус бойымен шу (seed — элементке тән) */
  function rockG(r, det, amp, seed, sc, flat) {
    var g = new T.IcosahedronGeometry(r, det), p = g.attributes.position, v = new T.Vector3();
    for (var i = 0; i < p.count; i++) { v.fromBufferAttribute(p, i); var l = v.length() || 1, k = 1 + amp * (r3f(v.x / l * 1.6 + seed, v.y / l * 1.6 + seed * 1.7, v.z / l * 1.6 + seed * .6, 4) - .5) * 2; v.multiplyScalar(k); if (sc) { v.x *= sc[0]; v.y *= sc[1]; v.z *= sc[2]; } p.setXYZ(i, v.x, v.y, v.z); }
    if (flat) g.computeVertexNormals(); else r3smooth(g); return g;
  }
  function mergeV(g) { try { if (T.BufferGeometryUtils && T.BufferGeometryUtils.mergeVertices) return T.BufferGeometryUtils.mergeVertices(g); } catch (e) {} try { return r3smooth(g); } catch (e) { return g; } }
  function lathe(pts, seg) { return new T.LatheGeometry(pts.map(function (p) { return new T.Vector2(p[0], p[1]); }), seg || 48); }
  var glowTex = null;
  function glowT() { if (glowTex) return glowTex; var c = document.createElement("canvas"); c.width = c.height = 128; var x = c.getContext("2d"), g = x.createRadialGradient(64, 64, 2, 64, 64, 62); g.addColorStop(0, "rgba(255,255,255,1)"); g.addColorStop(.35, "rgba(255,255,255,.45)"); g.addColorStop(1, "rgba(255,255,255,0)"); x.fillStyle = g; x.fillRect(0, 0, 128, 128); glowTex = new T.CanvasTexture(c); return glowTex; }
  function glow(col, s, op) { var m = new T.SpriteMaterial({ map: glowT(), color: C(col), transparent: true, opacity: op || .8, blending: T.AdditiveBlending, depthWrite: false }); var sp = new T.Sprite(m); sp.scale.set(s, s, 1); return sp; }
  function base(g, w, d) { g.add(mesh(new T.BoxGeometry(w || 2.6, .12, d || 1.1), M("#3b2f27", 0, .62), [0, -1.05, 0])); }

  /* ---------- пішін түрлері ---------- */
  var A = {};
  /* 1. Газ-разряд түтігі */
  A.tube = function (g, col) {
    var gl = glass(.16), core = new T.MeshBasicMaterial({ color: C(col), transparent: true, opacity: .95 });
    g.add(mesh(new T.CapsuleGeometry(.2, 2.2, 8, 32), gl, [0, 0, 0], [0, 0, Math.PI / 2]));
    var c = mesh(new T.CylinderGeometry(.07, .07, 2.0, 24), core, [0, 0, 0], [0, 0, Math.PI / 2]); g.add(c);
    [-1, 1].forEach(function (s) { g.add(mesh(new T.CylinderGeometry(.13, .13, .26, 24), M("#b9bcc0", 1, .3), [s * 1.33, 0, 0], [0, 0, Math.PI / 2])); g.add(mesh(new T.CylinderGeometry(.02, .02, .4, 8), M("#9a9ea3", 1, .35), [s * 1.33, -.32, 0])); });
    var gw = glow(col, 2.6, .28); g.add(gw); g.scale.setScalar(1.15);
    base(g, 3.1, .8); g.children[g.children.length - 1].position.y = -.55;
    c.userData.tick = function (t) { var f = .82 + .1 * Math.sin(t * 37) * Math.sin(t * 13) + .06 * Math.sin(t * 5); core.opacity = f; gw.material.opacity = .22 * f + .06; };
  };
  /* 2. Керосин/вазелин астындағы металл */
  A.oil = function (g, crust, cut, oilC, n, w, floatOn) {
    var gl = glass(.2); g.add(mesh(lathe([[0, -1], [.95, -1], [1, -.94], [1, .55], [.88, .7], [.88, .85], [0, .85]]), gl));
    g.add(mesh(new T.CylinderGeometry(.9, .9, .2, 48), M("#2a2d31", .2, .45), [0, .95, 0]));
    var oil = new T.MeshPhysicalMaterial({ color: C(oilC), transparent: true, opacity: .32, roughness: .05, depthWrite: false }); g.add(mesh(new T.CylinderGeometry(.95, .95, 1.25, 48), oil, [0, -.36, 0]));
    for (var i = 0; i < n; i++) { var s = w * (.75 + .5 * H(i, 2, 7)), m = mesh(rockG(s, 1, .12, i + 3, [1.25, .8, 1], true), M(crust, .35, .72, { flatShading: true }), [(H(i, 3, 1) - .5) * 1.2, floatOn ? .2 - s * .3 : -.98 + s * .7 + (i > 2 ? s : 0), (H(i, 4, 1) - .5) * 1.1], [H(i, 5, 1), H(i, 6, 1) * 6, 0]); g.add(m);
      if (i === 0) g.add(mesh(new T.CircleGeometry(s * .55, 24), M(cut, 1, .1), [m.position.x, m.position.y, m.position.z + s * .82])); }
  };
  /* 3. Дьюар ыдысындағы сұйытылған газ */
  A.dewar = function (g, liq) {
    g.add(mesh(lathe([[0, -1.1], [.82, -1.1], [.9, -1], [.9, .9], [.78, 1], [.7, .95], [.7, -.85], [0, -.85]]), M("#c7ccd1", 1, .18)));
    g.add(mesh(new T.CircleGeometry(.69, 48), new T.MeshPhysicalMaterial({ color: C(liq), roughness: .02, metalness: 0, transparent: true, opacity: .85 }), [0, .55, 0], [-Math.PI / 2, 0, 0]));
    var fog = [], fm = new T.SpriteMaterial({ map: glowT(), color: 0xffffff, transparent: true, opacity: .35, depthWrite: false });
    for (var i = 0; i < 9; i++) { var f = new T.Sprite(fm.clone()); f.userData.o = H(i, 1, 9); g.add(f); fog.push(f); }
    fog[0].userData.tick = function (t) { fog.forEach(function (f) { var k = (t * .25 + f.userData.o) % 1; f.position.set(Math.sin(f.userData.o * 20 + t * .7) * .35 + (k - .3) * .9, .6 + k * 1.3, Math.cos(f.userData.o * 13) * .3); var s = .5 + k * 1.4; f.scale.set(s, s, 1); f.material.opacity = .32 * (1 - k); }); };
  };
  /* 4. Түсті газ толтырылған колба */
  A.gas = function (g, col, op) {
    var gl = glass(.18); g.add(mesh(new T.SphereGeometry(1.05, 64, 48), gl, [0, -.15, 0])); g.add(mesh(new T.CylinderGeometry(.26, .3, .8, 32, 1, true), gl, [0, 1.15, 0]));
    g.add(mesh(new T.CylinderGeometry(.24, .2, .32, 24), M("#e9e2d2", 0, .9), [0, 1.62, 0]));
    var gm = new T.MeshBasicMaterial({ color: C(col), transparent: true, opacity: op || .4, depthWrite: false }); g.add(mesh(new T.SphereGeometry(1.0, 48, 32), gm, [0, -.15, 0]));
    g.add(mesh(new T.TorusGeometry(1.0, .04, 8, 48), M("#7c6a55", 0, .8), [0, -1.2, 0], [Math.PI / 2, 0, 0]));
  };
  /* 5. Құйма */
  A.ingot = function (g, col, m, r, w, stack) {
    function bar(wd, p, ry) { var geo = new T.BoxGeometry(wd, .62, wd * .45, 24, 8, 12), q = geo.attributes.position; for (var i = 0; i < q.count; i++) { var x = q.getX(i), y = q.getY(i), z = q.getZ(i), k = 1 - .14 * (y + .31) / .62; q.setXYZ(i, x * k + (r3f(x * 3, y * 3, z * 3, 3) - .5) * .02, y, z * k); } geo.computeVertexNormals(); return mesh(geo, M(col, m, r, { clearcoat: r < .25 ? .3 : 0 }), p, [0, ry || 0, 0]); }
    g.add(bar(w || 2, [0, -.55, 0], .35)); if (stack) { g.add(bar((w || 2) * .8, [.1, .08, .05], -.2)); }
  };
  /* 6. Кристалды өзек (ван Аркел әдісі) */
  A.bar = function (g, col) {
    var rod = new T.Group(); rod.add(mesh(new T.CylinderGeometry(.26, .26, 2.6, 32), M(col, 1, .35)));
    var n = 420, im = new T.InstancedMesh(new T.OctahedronGeometry(.07, 0), M(col, 1, .22, { flatShading: true }), n), o = new T.Object3D();
    for (var i = 0; i < n; i++) { var a = H(i, 1, 3) * 6.283, y = (H(i, 2, 3) - .5) * 2.5, s = .6 + H(i, 3, 3) * 1.4; o.position.set(Math.cos(a) * .29, y, Math.sin(a) * .29); o.rotation.set(H(i, 4, 3) * 3, a, H(i, 5, 3) * 3); o.scale.set(s, s * (1 + H(i, 6, 3)), s); o.updateMatrix(); im.setMatrixAt(i, o.matrix); }
    rod.add(im); rod.rotation.set(0, 0, 1.15); g.add(rod);
  };
  /* 7. Висмуттың сатылы (hopper) кристалы — ирризация */
  A.hopper = function (g) {
    var mt = M("#e2d6dc", .85, .12, { iridescence: 1, iridescenceIOR: 2.2, iridescenceThicknessRange: [250, 950] });
    for (var k = 0; k < 8; k++) { var s = .55 + k * .2, y = -.8 + k * .16, th = .1; [[0, s], [0, -s], [s, 0], [-s, 0]].forEach(function (p, j) { var horiz = j < 2; g.add(mesh(new T.BoxGeometry(horiz ? 2 * s + th : th, .12, horiz ? th : 2 * s + th), mt, [p[0], y, p[1]])); }); }
    g.add(mesh(new T.BoxGeometry(1.0, .12, 1.0), mt, [0, -.86, 0])); g.rotation.set(.55, .6, 0); g.scale.setScalar(.62);
  };
  /* 8. Электролиттік қабыршақтар */
  A.flakes = function (g, col, m, r, seed) { for (var i = 0; i < 13; i++) g.add(mesh(rockG(.42 + .2 * H(i, seed, 2), 1, .3, seed + i, [1.3, .16, 1], true), M(col, m, r, { flatShading: true }), [(H(i, 1, seed) - .5) * 2, -.7 + (H(i, 2, seed)) * .8, (H(i, 3, seed) - .5) * 1.3], [(H(i, 4, seed) - .5) * 1.2, H(i, 5, seed) * 6, (H(i, 6, seed) - .5) * 1.2])); };
  /* 9. Бөлшек (сынған кесек) */
  A.chunk = function (g, col, m, r, seed, flat, n) { n = n || 1; for (var i = 0; i < n; i++) { var s = i ? .45 : .95; g.add(mesh(rockG(s, flat ? 2 : 4, flat ? .28 : .24, seed + i * 3, [1.15, .85, 1], flat), M(col, m, r, { flatShading: !!flat }), i ? [1.15 * (i % 2 ? 1 : -1), -.6, .4] : [0, -.1, 0], [H(i, seed, 1), H(seed, i, 2) * 6, 0])); } };
  /* 10. Дендрит (айдалған кристалдар) */
  A.dendrite = function (g, col, seed) {
    g.add(mesh(rockG(.6, 3, .3, seed, [1.4, .45, 1.1]), M(col, .9, .4), [0, -.75, 0]));
    var n = 150, im = new T.InstancedMesh(new T.ConeGeometry(.05, .5, 5), M(col, 1, .2, { flatShading: true }), n), o = new T.Object3D(), up = new T.Vector3(0, 1, 0);
    for (var i = 0; i < n; i++) { var a = H(i, seed, 1) * 6.283, r = Math.sqrt(H(i, 2, seed)) * .75, d = new T.Vector3(Math.cos(a) * .7, 1, Math.sin(a) * .7).normalize().lerp(new T.Vector3(H(i, 3, seed) - .5, 1, H(i, 4, seed) - .5).normalize(), .5); o.position.set(Math.cos(a) * r, -.6 + H(i, 5, seed) * .25, Math.sin(a) * r); o.quaternion.setFromUnitVectors(up, d.normalize()); var s = .5 + H(i, 6, seed) * 1.6; o.scale.set(s * .8, s, s * .8); o.translateY(.25 * s); o.updateMatrix(); im.setMatrixAt(i, o.matrix); }
    g.add(im);
  };
  /* 11. Түйіршіктер / дәндер */
  A.granules = function (g, col, m, r, seed, shape) {
    var n = 34; for (var i = 0; i < n; i++) { var a = H(i, seed, 2) * 6.283, d = Math.sqrt(H(i, 2, seed)) * 1.15, s = .2 + .1 * H(i, 3, seed), geo = shape === "ball" ? new T.SphereGeometry(s, 24, 16) : rockG(s, 2, .35, seed + i, [1, shape === "drop" ? 1.35 : .8, 1], shape === "flat"); g.add(mesh(geo, M(col, m, r, { flatShading: shape === "flat" }), [Math.cos(a) * d, -.85 + s + (1.15 - d) * .45 * H(i, 4, seed), Math.sin(a) * d], [H(i, 5, seed) * 3, H(i, 6, seed) * 3, 0], shape === "ball" ? [1, .82, 1] : null)); }
  };
  /* 12. Ампула (инертті газ астында) */
  A.ampoule = function (g, col, m, r, liquid) {
    var gl = glass(.2), amp = new T.Group();
    amp.add(mesh(new T.CapsuleGeometry(.42, 1.6, 8, 32), gl)); amp.add(mesh(new T.ConeGeometry(.42, .9, 32, 1, true), gl, [0, 1.65, 0])); amp.add(mesh(new T.CylinderGeometry(.04, .05, .5, 12), gl, [0, 2.3, 0]));
    if (liquid) amp.add(mesh(new T.SphereGeometry(.38, 48, 32), M(col, m, r), [0, -.82, 0], 0, [1, .55, 1]));
    else amp.add(mesh(rockG(.32, 3, .25, 7, [1, 1.3, 1]), M(col, m, r), [0, -.75, 0]));
    amp.rotation.set(0, 0, 1.25); amp.position.y = -.2; g.add(amp);
    g.add(mesh(new T.BoxGeometry(2.8, .1, .9), M("#d9d4c8", 0, .8), [0, -.82, 0]));
  };
  /* 13. Кремний пластинасы */
  A.wafer = function (g) {
    var w = mesh(new T.CylinderGeometry(1.25, 1.25, .05, 96), M("#3b4352", 1, .06, { iridescence: .8, iridescenceIOR: 2.0, iridescenceThicknessRange: [250, 500] }), [0, -.25, 0], [.5, 0, 0]); g.add(w);
    g.add(mesh(rockG(.55, 2, .3, 4, [1.1, .8, 1], true), M("#5a5f6a", .85, .3, { flatShading: true }), [1.05, -.7, .65]));
  };
  /* 14. Анодталған ниобий пластиналары */
  A.anod = function (g) { g.scale.setScalar(1.45); [[160, 0], [300, 1], [420, 2], [560, 3], [700, 4]].forEach(function (c, i) { g.add(mesh(new T.BoxGeometry(1.5, .04, .55), M("#8c8f96", 1, .2, { iridescence: 1, iridescenceIOR: 2.2, iridescenceThicknessRange: [c[0], c[0] + 60] }), [0, -.6 + i * .08, 0], [0, -.5 + i * .25, 0])); }); };
  /* 15. Вольфрам/молибден спиралі */
  A.coil = function (g, col) { var pts = []; for (var i = 0; i <= 600; i++) { var a = i / 600 * 6.283 * 14; pts.push(new T.Vector3(Math.cos(a) * .32, i / 600 * 2.4 - 1.2, Math.sin(a) * .32)); } var c = mesh(new T.TubeGeometry(new T.CatmullRomCurve3(pts), 1400, .045, 8, false), M(col, 1, .25)); c.rotation.z = 1.2; g.add(c); g.add(mesh(new T.CylinderGeometry(.1, .1, 2.8, 24), M(col, 1, .3), [.2, -.75, .6], [0, .3, 1.5])); };
  /* 16. Галлий: қолда еритін металл */
  A.melt = function (g, col) { g.add(mesh(rockG(.75, 4, .2, 3, [1.1, .9, 1]), M(col, 1, .08), [-.35, -.2, 0])); g.add(mesh(new T.SphereGeometry(.9, 64, 32), M(col, 1, .03), [.6, -.88, .4], 0, [1.1, .12, .9])); };
  /* 17. Селен: шыны тәрізді қара түйіршіктер + қызыл ұнтақ */
  A.selen = function (g) { A.granules(g, "#1c1d20", .2, .12, 5, "ball"); var h = new T.ConeGeometry(.7, .55, 48); g.add(mesh(h, M("#a8322a", 0, .95), [1.0, -.6, .7])); };
  /* 18. Радиоактивті үлгі (қорғасын контейнерде) */
  A.rad = function (g, col, metal) {
    g.add(mesh(lathe([[0, -1], [.85, -1], [.85, .2], [.55, .2], [.55, -.6], [0, -.6]]), M("#5b6066", .8, .5)));
    var s = mesh(metal ? rockG(.4, 3, .2, 9) : new T.SphereGeometry(.36, 32, 24), M(metal || "#cfd3d6", metal ? .7 : 0, .35, { emissive: C(col), emissiveIntensity: .9 }), [0, .05, 0]); g.add(s);
    var gw = glow(col, 2.2, .55); gw.position.y = -.1; g.add(gw);
    g.add(mesh(new T.CylinderGeometry(.9, .9, .25, 48), M("#4d5258", .8, .5), [1.25, -.88, .5], [0, 0, 0]));
    s.userData.tick = function (t) { var f = .5 + .15 * Math.sin(t * 2.2); s.material.emissiveIntensity = f + .4; gw.material.opacity = .35 + .2 * Math.sin(t * 2.2); };
  };
  /* 19. Синтезделген элемент: тек бірнеше атом */
  A.synth = function (g, z) {
    var core = new T.Group(), np = Math.min(60, 18 + Math.round(z / 4)); for (var i = 0; i < np; i++) { var u = H(i, z, 1) * 2 - 1, a = H(i, 2, z) * 6.283, r = .45 * Math.cbrt(H(i, 3, z)); core.add(mesh(new T.SphereGeometry(.09, 16, 12), M(i % 2 ? "#e2574c" : "#e8c45a", 0, .4), [r * Math.sqrt(1 - u * u) * Math.cos(a), r * u, r * Math.sqrt(1 - u * u) * Math.sin(a)])); }
    g.add(core); var sh = mesh(new T.SphereGeometry(1.35, 48, 32), new T.MeshBasicMaterial({ color: 0x7fb7ff, transparent: true, opacity: .07, depthWrite: false, side: T.BackSide })); g.add(sh);
    var gw = glow("#9fd0ff", 2.4, .35); g.add(gw);
    var tr = []; for (var k = 0; k < 6; k++) { var pts = [], ang = k * 1.05; for (var j = 0; j <= 30; j++) { var tt = j / 30; pts.push(new T.Vector3(Math.cos(ang) * tt * 1.6, (tt * tt - .2) * Math.sin(ang * 2) * .8, Math.sin(ang) * tt * 1.6)); } var m = mesh(new T.TubeGeometry(new T.CatmullRomCurve3(pts), 40, .012, 6), new T.MeshBasicMaterial({ color: 0x9fd0ff, transparent: true, opacity: .6 })); g.add(m); tr.push(m); }
    core.userData.tick = function (t) { core.rotation.y = t * .5; var f = (t * .6) % 1; tr.forEach(function (m, i) { m.material.opacity = .65 * (1 - ((f + i / 6) % 1)); }); gw.material.opacity = .25 + .12 * Math.sin(t * 3); };
  };
  /* 20. Магний таспасы */
  A.ribbon = function (g, col) { var pos = [], idx = [], N = 900, h = .34; for (var i = 0; i <= N; i++) { var t = i / N, a = t * 6.283 * 9, r = .25 + .9 * t, x = r * Math.cos(a), z = r * Math.sin(a); pos.push(x, -h / 2, z, x, h / 2, z); if (i < N) { var k = i * 2; idx.push(k, k + 1, k + 2, k + 1, k + 3, k + 2); } } var geo = new T.BufferGeometry(); geo.setAttribute("position", new T.Float32BufferAttribute(pos, 3)); geo.setIndex(idx); geo.computeVertexNormals(); g.add(mesh(geo, M(col, 1, .28, { side: T.DoubleSide }), [0, -.6, 0], [.35, 0, 0])); };
  /* 21. Темір: шойын кесек + шегелер */
  A.iron = function (g) { g.add(mesh(rockG(.7, 4, .24, 11, [1.15, .85, 1]), M("#55585c", .9, .55), [-.2, -.25, -.2])); var nm = M("#7d8186", 1, .3); for (var i = 0; i < 4; i++) { var L = 1.6, geo = lathe([[0, -L / 2], [.03, -L / 2 + .06], [.06, -L / 2 + .22], [.06, L / 2 - .06], [.16, L / 2 - .05], [.16, L / 2], [0, L / 2]], 16); g.add(mesh(geo, nm, [-.4 + i * .35, -.85, .9], [Math.PI / 2, 0, 1.3 + i * .2])); } };
  /* 22. Фосфор, т.б. ескісі сақталады */

  /* ---------- элемент → пішін ---------- */
  var L = {
    H: ["tube", "#ff8fd0"], He: ["tube", "#ffb27a"], Ne: ["tube", "#ff4a1c"], Ar: ["tube", "#b06cff"], Kr: ["tube", "#e9e1ff"], Xe: ["tube", "#76a6ff"],
    N: ["dewar", "#eef4f8"], O: ["dewar", "#8fb6e8"], F: ["gas", "#f1f2a0", .35], Cl: ["gas", "#c6e04a", .5],
    Li: ["oil", "#7d7b76", "#e2e3e5", "#f1ece0", 6, .32, 1], Na: ["oil", "#8f8c84", "#eceef0", "#f1e6b4", 3, .5], K: ["oil", "#77737f", "#e8e9ee", "#f1e6b4", 3, .46], Rb: ["ampoule", "#d9dadc", 1, .12, 0], Cs: ["ampoule", "#e7c35a", 1, .08, 1], Sr: ["oil", "#cfc8a6", "#eae6da", "#f1e6b4", 4, .38], Ba: ["ampoule", "#bfc1b6", .9, .35, 0], Ca: ["granules", "#bdb8ab", .3, .7, 4, "rock"],
    Be: ["chunk", "#a9aeb3", .9, .38, 5, true, 2], Mg: ["ribbon", "#d2d5d9"], Al: ["ingot", "#e3e7eb", 1, .16, 2.4, true], Si: ["wafer"], Fe: ["iron"], Ni: ["granules", "#c2c0b6", 1, .22, 6, "ball"], Co: ["flakes", "#8c95a3", 1, .32, 7], Cr: ["flakes", "#c9d1da", 1, .14, 3],
    Mn: ["chunk", "#9b9ba3", .8, .55, 13, true, 3], Ti: ["bar", "#aab1b7"], V: ["dendrite", "#9ea6ad", 4], Sc: ["dendrite", "#c9ccc8", 8], Zn: ["granules", "#8e9caf", .9, .45, 13, "flat"], Ga: ["melt", "#cdd4dc"], Ge: ["chunk", "#8e939a", 1, .2, 6, true, 2], As: ["chunk", "#7d7f84", .7, .45, 9, true, 3],
    Se: ["selen"], B: ["chunk", "#2e2621", .2, .3, 4, true, 3], Y: ["dendrite", "#c4c7c5", 3], Zr: ["bar", "#b7bcbf"], Nb: ["anod"], Mo: ["chunk", "#a4a9ae", 1, .25, 16, true, 2], Ru: ["granules", "#b9bcc0", 1, .3, 5, "ball"], Rh: ["granules", "#dfe1e3", 1, .12, 8, "ball"], Pd: ["ingot", "#cfd2d4", 1, .18, 1.6, true],
    Ag: ["ingot", "#e6e8ea", 1, .12, 1.8, true], Cd: ["ingot", "#b9c1c8", 1, .3, 1.7, false], In: ["ingot", "#c9ccd0", 1, .35, 1.5, false], Sn: ["granules", "#cdd1d5", 1, .2, 7, "drop"], Sb: ["chunk", "#b8bcc2", 1, .18, 10, true, 2], Te: ["chunk", "#a9adb3", 1, .2, 12, true, 3],
    Hf: ["bar", "#9fa6ab"], Ta: ["ingot", "#8d9399", 1, .3, 1.9, false], W: ["coil", "#8a9097"], Re: ["granules", "#b5b9bd", 1, .28, 9, "ball"], Os: ["chunk", "#8a9cb3", 1, .15, 14, true, 3], Ir: ["granules", "#dadde0", 1, .12, 10, "ball"], Pt: ["ingot", "#dfe2e4", 1, .1, 1.7, true],
    Tl: ["ampoule", "#b6b9bc", .9, .4, 0], Pb: ["ingot", "#6f757c", .9, .55, 2.0, true], Bi: ["hopper"],
    La: ["chunk", "#c2c4bf", .8, .4, 3, false, 2], Ce: ["chunk", "#b9b6aa", .8, .45, 5, false, 2], Pr: ["chunk", "#b7b8a2", .75, .45, 7, true, 2], Nd: ["ingot", "#aaa9a2", .9, .4, 1.8, false], Sm: ["dendrite", "#c8c6bc", 9], Eu: ["ampoule", "#c9c4b3", .8, .5, 0], Gd: ["ingot", "#bcbfbd", .95, .3, 1.7, false],
    Tb: ["dendrite", "#c3c5c2", 12], Dy: ["chunk", "#c0c2c0", .9, .3, 11, true, 2], Ho: ["dendrite", "#c6c8c5", 15], Er: ["ingot", "#c9cbc8", .95, .28, 1.6, true], Tm: ["dendrite", "#bfc1bf", 18], Yb: ["dendrite", "#d6d7d1", 21], Lu: ["chunk", "#c7c9c7", .95, .25, 17, false, 1],
    Th: ["ingot", "#7c7f80", .85, .45, 1.8, false], U: ["ingot", "#4a4d50", .8, .5, 1.9, false], Pu: ["rad", "#ff7a2a", "#6b5a4a"], Ra: ["rad", "#7fc8ff"], Ac: ["rad", "#8fd0ff"], Po: ["rad", "#a9d6ff"], Tc: ["rad", "#9fe0c8", "#9aa0a6"], Pm: ["rad", "#a8ffb0", "#b9bbb6"],
    At: ["rad", "#d8b0ff"], Rn: ["tube", "#ff6b6b"], Fr: ["rad", "#ffd38a"], Pa: ["rad", "#b8e0ff", "#a0a6ab"], Np: ["rad", "#b0ffd0", "#8c9196"], Am: ["rad", "#9fe7ff"], Cm: ["rad", "#c7b3ff"]
  };
  var KEEP = { Au: 1, Cu: 1, Hg: 1, Br: 1, P: 1, S: 1, I: 1, C: 1 };
  window.r3build = function (el) {
    var s = el.s, spec = L[s];
    if (KEEP[s] || (!spec && el.z < 95)) { var g0 = oBuild(el); return g0; }
    var g = new T.Group();
    try {
      if (!spec) A.synth(g, el.z);
      else { var f = A[spec[0]]; f.apply(null, [g].concat(spec.slice(1))); }
    } catch (e) { return oBuild(el); }
    return g;
  };

})(0);

/* V235: кестенің баспа стилі three.js-ке тәуелді емес — бірден қосылады (V231-де ол three.js жүктелгенше кешігіп, телефонда кесте стильсіз көрінетін) */
(function () {
  if (window.CHB_PTL_CSS) return; window.CHB_PTL_CSS = 1;
  /* ---------- кесте: баспа стилі ---------- */
  try {
    /* V224: сала түстері қайтты — бірақ оқулықтағыдай тыныш: жалпақ пастель, градиент/жарқырау жоқ */
    var css = "#main .pt .el{background:hsl(var(--h,210) 42% 92%);border:1px solid hsl(var(--h,210) 28% 78%);border-radius:6px;box-shadow:none;color:var(--ink,#1a2a33);transition:border-color .15s,background-color .15s}" +
      ":root[data-theme=dark] #main .pt .el{background:hsl(var(--h,210) 20% 19%);border-color:hsl(var(--h,210) 18% 32%)}" +
      "@media (prefers-color-scheme:dark){:root:not([data-theme=light]) #main .pt .el{background:hsl(var(--h,210) 20% 19%);border-color:hsl(var(--h,210) 18% 32%)}}" +
      "#main .legend .lgc .sw{background:hsl(var(--h,210) 42% 88%)!important;border:1px solid hsl(var(--h,210) 28% 70%)!important;box-shadow:none!important}" +
      "#main .pt .el i{font-style:normal;font-size:9.5px;color:var(--ink3,#7a8790);padding:2px 0 0 2px}#main .pt .el b{font-weight:600;font-size:17px;color:var(--ink,#1a2a33)}#main .pt .el small{font-size:9px;color:var(--ink3,#7a8790);padding-bottom:3px}" +
      "#main .pt .el:hover{background:hsl(var(--h,210) 48% 86%);border-color:hsl(var(--h,210) 35% 50%)}:root[data-theme=dark] #main .pt .el:hover{background:hsl(var(--h,210) 24% 25%)}" +
      "#main .pt .el.sel{outline:2px solid var(--pa,#0f766e);outline-offset:1px}" +
      ".ptl-gh{display:grid;grid-template-columns:repeat(18,minmax(40px,1fr));gap:3px;min-width:790px;margin:2px 0 4px}.ptl-gh span{text-align:center;font-size:10.5px;font-weight:600;line-height:1.3;color:var(--ink3,#7a8790)}.ptl-gh span small{display:none}" +
      /* V235: телефонда ұяшық ≈ 19 px — 17 px таңба сыймай, қиылып қалатын; таңба өлшемі экран еніне қарай кішірейеді, топ нөмірлері кесте еніне сыяды */
      "@media (max-width:820px){#main .pt .el b{font-size:clamp(9px,2.7vw,15px);letter-spacing:-.02em}.ptl-gh{min-width:0;grid-template-columns:repeat(18,minmax(0,1fr));gap:1px}.ptl-gh span{font-size:8.5px}}";
    var st = document.createElement("style"); st.textContent = css; document.head.appendChild(st);
    var RN = ["IA", "IIA", "IIIB", "IVB", "VB", "VIB", "VIIB", "VIIIB", "VIIIB", "VIIIB", "IB", "IIB", "IIIA", "IVA", "VA", "VIA", "VIIA", "VIIIA"];
    var addHead = function () { var pt = document.querySelector("#main .pt"); if (!pt || pt.querySelector(".el[data-z]") == null || pt.previousElementSibling && pt.previousElementSibling.classList.contains("ptl-gh")) return; var cs = getComputedStyle(pt); if (cs.display !== "grid" || cs.gridTemplateColumns.split(" ").length !== 18 || pt.querySelectorAll(".el").length < 100) return; var h = document.createElement("div"); h.className = "ptl-gh"; h.setAttribute("aria-hidden", "true"); h.innerHTML = RN.map(function (r, i) { return "<span>" + (i + 1) + "<small>" + r + "</small></span>"; }).join(""); pt.parentNode.insertBefore(h, pt); };
    new MutationObserver(function () { addHead(); }).observe(document.body, { childList: true, subtree: true }); addHead();
  } catch (e) {}
})();
/* PTL-END */