/* ECO3D-BEGIN */
/* chembilim · V284: «Химиялық экология» бөлімінің 3D көріністері (window.CHB_ECO3D).
   Бір ландшафт макеті (құрлық, көл, түптік шөгінді, зауыт, егістік, орман) үш сабақта үш түрлі қолданылады:
   eco1 — биосфера қабаттары, eco2 — ластағыштың орта бөліктеріне бөлінуі, eco3 — C, N, S, P айналымы.
   three.js сурет экранға жақындағанда ғана жүктеледі (CHB3.need). Макет масштабсыз. */
(function () {
  "use strict";
  if (window.CHB_ECO3D) return;
  var RM = window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches, K = {};
  function mount(el, kind) {
    if (!K[kind] || el.getAttribute("data-on")) return; el.setAttribute("data-on", "1");
    el.innerHTML = '<div class="eco-st"><canvas aria-hidden="true"></canvas><div class="eco-wait">3D жүктелуде…</div><div class="eco-hint">↔ айналдыру</div></div><div class="eco-pn">' + K[kind].html + "</div>";
    var st = { set: null }; K[kind].ui(el, st);
    var on = false;
    function go() { if (on) return; on = true; if (window.CHB3 && !CHB3.ready()) { CHB3.on(function () { start(el, kind, st); }); if (CHB3.need) CHB3.need(); } else start(el, kind, st); }
    if ("IntersectionObserver" in window) { var io = new IntersectionObserver(function (e) { if (e[0].isIntersecting) { io.disconnect(); go(); } }, { rootMargin: "300px" }); io.observe(el); } else go();
  }
  function all(el, q) { return [].slice.call(el.querySelectorAll(q)); }
  function press(el, at, v) { all(el, "[" + at + "]").forEach(function (b) { b.setAttribute("aria-pressed", String(b.getAttribute(at) === String(v))); }); }
  function rnd(i, k) { var s = Math.sin(i * 127.1 + (k || 0) * 311.7 + 7.3) * 43758.5453; return s - Math.floor(s); }
  function sm(t) { t = Math.max(0, Math.min(1, t)); return t * t * (3 - 2 * t); }

  /* ---------- жер бедері ---------- */
  var X0 = -4, X1 = 4, Z0 = -2.5, Z1 = 2.5, YB = -2, WL = -.03;
  function dsh(x, z) { return x - (.55 + .28 * Math.sin(z * 1.3 + .5)); }
  function hgt(x, z) {
    var d = dsh(x, z);
    if (d > 0) return .04 - 1.2 * sm(d / 1.5) + .05 * Math.sin(x * 3 + z * 2) * sm(d);
    return .04 + .12 * sm(-d / .9) + .62 * Math.exp(-(Math.pow(x + 3.1, 2) / 1.1 + Math.pow(z + 1.9, 2) / .7)) + .02 * Math.sin(x * 4 + z * 3) * sm(-d);
  }
  function lay(x, z) { return .2 + .05 * Math.sin(x * 2.1); }

  function start(el, kind, stt) {
    var T = window.THREE; if (!T || !el.isConnected) return;
    var st = el.querySelector(".eco-st"), cv = st.querySelector("canvas"), w8 = st.querySelector(".eco-wait"), R;
    try { R = new T.WebGLRenderer({ canvas: cv, antialias: true, alpha: true }); } catch (e) { w8.textContent = "Бұл құрылғыда 3D сурет ашылмады. Түсіндірме қасында берілген."; return; }
    w8.remove();
    R.setPixelRatio(Math.min(innerWidth < 760 ? 1.6 : 2, window.devicePixelRatio || 1)); R.outputColorSpace = T.SRGBColorSpace; R.toneMapping = T.ACESFilmicToneMapping; R.toneMappingExposure = 1.02;
    R.shadowMap.enabled = true; R.shadowMap.type = T.PCFSoftShadowMap; R.shadowMap.autoUpdate = false; R.shadowMap.needsUpdate = true;
    var W = base(T, R, st); if (!K[kind].own) world(T, W); var CM = K[kind].cam || {}; var api = K[kind].scene(T, W, stt), cam = new T.PerspectiveCamera(26, 1, .1, 80);
    var az = CM.az == null ? -.42 : CM.az, ev = CM.ev == null ? .36 : CM.ev, drag = null, vis = true, tgt = new T.Vector3().fromArray(CM.t || [0, -.1, 0]), ct = tgt.clone(), dist = CM.d || 18, cd = dist, last = 0;
    st.addEventListener("pointerdown", function (e) { drag = [e.clientX, e.clientY, az, ev]; try { st.setPointerCapture(e.pointerId); } catch (x) {} st.classList.add("drag"); });
    st.addEventListener("pointermove", function (e) { if (!drag) return; az = Math.max(-1.25, Math.min(1.1, drag[2] - (e.clientX - drag[0]) * .006)); ev = Math.max(.12, Math.min(.9, drag[3] + (e.clientY - drag[1]) * .004)); });
    function up() { drag = null; st.classList.remove("drag"); }
    st.addEventListener("pointerup", up); st.addEventListener("pointercancel", up);
    function size() { var w = st.clientWidth, h = st.clientHeight; if (!w || !h) return; R.setSize(w, h, false); cam.aspect = w / h; cam.updateProjectionMatrix(); }
    var ro = "ResizeObserver" in window ? new ResizeObserver(size) : null; if (ro) ro.observe(st); size();
    if ("IntersectionObserver" in window) new IntersectionObserver(function (e) { vis = e[0].isIntersecting; }).observe(st);
    var v = new T.Vector3();
    function frame(now) {
      if (!el.isConnected) { if (ro) ro.disconnect(); W.S.traverse(function (o) { if (o.geometry) o.geometry.dispose(); if (o.material) o.material.dispose(); }); R.dispose(); try { R.forceContextLoss(); } catch (e) {} return; }
      requestAnimationFrame(frame);
      if (!vis || document.hidden) { last = now; return; }
      var dt = Math.min(.05, (now - (last || now)) / 1000); last = now; if (RM) dt *= .3;
      var q = api.view ? api.view() : null, k = Math.min(1, dt * 3.5);
      ct.lerp(q && q.t ? v.set(q.t[0], q.t[1], q.t[2]) : tgt, k); cd += ((q && q.d || dist) * Math.max(1, (q && q.a || CM.asp || 1.42) / cam.aspect) - cd) * k;
      cam.position.set(ct.x + Math.sin(az) * Math.cos(ev) * cd, ct.y + Math.sin(ev) * cd, ct.z + Math.cos(az) * Math.cos(ev) * cd); cam.lookAt(ct);
      if (W.tick) W.tick(dt, now / 1000); W.fade(dt); api.tick(dt, now / 1000);
      R.render(W.S, cam);
      W.labels.forEach(function (l) { l.el.classList.toggle("off", !l.on); if (!l.on) return; v.copy(l.v).project(cam); var hw = l.el.offsetWidth / 2 + 4, sw = st.clientWidth; l.el.style.left = Math.max(hw, Math.min(sw - hw, (v.x + 1) / 2 * sw)) + "px"; l.el.style.top = (1 - v.y) / 2 * st.clientHeight + "px"; });
    }
    requestAnimationFrame(frame);
  }

  /* ---------- ортақ сахна: жарық, материал, жазу ---------- */
  function base(T, R, st) {
    var S = new T.Scene(), W = { S: S, labels: [], sat: {} };
    function C(h) { return new T.Color(h).convertSRGBToLinear(); }
    W.C = C;
    (function () {
      var e = new T.Scene(); e.add(new T.Mesh(new T.SphereGeometry(10, 24, 16), new T.MeshBasicMaterial({ color: C("#c3d3de"), side: T.BackSide })));
      var pl = new T.Mesh(new T.PlaneGeometry(9, 6), new T.MeshBasicMaterial({ color: new T.Color(3.4, 3.3, 3.1) })); pl.position.y = 8; pl.rotation.x = Math.PI / 2; e.add(pl);
      var pm = new T.PMREMGenerator(R); S.environment = pm.fromScene(e, .04).texture; pm.dispose();
    })();
    if ("environmentIntensity" in S) S.environmentIntensity = .55;
    var sun = new T.DirectionalLight(C("#fff3dc"), .95); sun.position.set(-5, 9, 6); sun.castShadow = true; sun.shadow.mapSize.set(2048, 2048);
    var sc = sun.shadow.camera; sc.left = -6; sc.right = 6; sc.top = 6; sc.bottom = -6; sc.near = 1; sc.far = 24; sun.shadow.bias = -.0006; sun.shadow.normalBias = .02; sun.shadow.radius = 4; S.add(sun, new T.HemisphereLight(C("#dfeefa"), C("#8a7a5c"), .28));
    /* топ бойынша түсін сөндіру: gr — air | water | ground | life | tech */
    function M(gr, o, phys) {
      if (o.color) o.color = C(o.color); if (o.roughness == null) o.roughness = .8;
      var m = new T[phys ? "MeshPhysicalMaterial" : "MeshStandardMaterial"](o), u = W.sat[gr] || (W.sat[gr] = { v: { value: 1 }, to: 1 });
      m.onBeforeCompile = function (s) { s.uniforms.uSat = u.v; s.fragmentShader = "uniform float uSat;\n" + s.fragmentShader.replace("#include <opaque_fragment>", "outgoingLight = mix( vec3( dot( outgoingLight, vec3( .3, .59, .11 ) ) * .55 + .3 ), outgoingLight, uSat );\n#include <opaque_fragment>"); };
      return m;
    }
    W.M = M;
    function add(g, m, x, y, z, par) { var o = new T.Mesh(g, m); o.position.set(x || 0, y || 0, z || 0); o.castShadow = o.receiveShadow = true; (par || S).add(o); return o; }
    W.add = add;
    W.label = function (t, x, y, z) { var d = document.createElement("div"); d.className = "eco-lb"; d.innerHTML = t; st.appendChild(d); var l = { el: d, v: new T.Vector3(x, y, z), on: true }; W.labels.push(l); return l; };
    W.focus = function (o) { for (var k in W.sat) W.sat[k].to = !o || o.indexOf(k) >= 0 ? 1 : 0; };
    W.fade = function (dt) { for (var k in W.sat) { var u = W.sat[k]; u.v.value += (u.to - u.v.value) * Math.min(1, dt * 5); } };
    return W;
  }

  /* ---------- ландшафт макеті ---------- */
  function world(T, W) {
    var S = W.S, C = W.C, M = W.M, add = W.add, m4 = new T.Matrix4(), qt = new T.Quaternion(), eu = new T.Euler(), p3 = new T.Vector3(), s3 = new T.Vector3();
    /* беті */
    var nx = 110, nz = 70, g = new T.PlaneGeometry(X1 - X0, Z1 - Z0, nx, nz); g.rotateX(-Math.PI / 2);
    var a = g.attributes.position, col = new Float32Array(a.count * 3), i, c1 = C("#7fae58"), c2 = C("#97bd68"), sand = C("#dcc793"), bed = C("#7d705a"), c = new T.Color();
    for (i = 0; i < a.count; i++) { var x = a.getX(i), z = a.getZ(i), d = dsh(x, z); a.setY(i, hgt(x, z)); c.copy(c1).lerp(c2, .5 + .5 * Math.sin(x * 2.3 + z * 1.7) * Math.cos(z * 2.9)); if (d > -.35) c.lerp(sand, sm((d + .35) / .3)); if (d > .15) c.lerp(bed, sm((d - .15) / .7)); col.set([c.r, c.g, c.b], i * 3); }
    g.setAttribute("color", new T.BufferAttribute(col, 3)); g.computeVertexNormals(); add(g, M("ground", { vertexColors: true, roughness: .95 })).castShadow = false;
    /* кесік беттер: топырақ, аналық жыныс, тау жынысы; көл астында — шөгінді */
    var P = [], CC = [], soil = C("#5a4230"), sub = C("#a97d4d"), sed = C("#4b443c"), clay = C("#8d8069"), r1 = C("#8f949b"), r2 = C("#777d86");
    function quad(p, q) { P.push(p[0], p[1], p[2], q[0], q[1], q[2], p[3], p[4], p[5], p[3], p[4], p[5], q[0], q[1], q[2], q[3], q[4], q[5]); }
    function side(fx, n, fl) {
      for (var i = 0; i < n; i++) {
        var A = fx(i / n), B = fx((i + 1) / n);
        for (var L = 0; L < 5; L++) {
          var f = function (p) { var h = hgt(p[0], p[1]), t = lay(p[0], p[1]), y = [h, h - t, h - t - .38, (h - t - .38 + YB) / 2 - .12 + .05 * Math.sin(p[0] * 1.6 + p[1]), YB + .34 + .04 * Math.sin(p[0] * 2.2), YB]; return [y[L], y[L + 1]]; };
          var a1 = f(A), b1 = f(B), k = sm(dsh((A[0] + B[0]) / 2, (A[1] + B[1]) / 2) / .5), cc = L === 0 ? soil.clone().lerp(sed, k) : L === 1 ? sub.clone().lerp(clay, k) : L === 3 ? r2 : r1;
          if (fl) quad([A[0], a1[0], A[1], A[0], a1[1], A[1]], [B[0], b1[0], B[1], B[0], b1[1], B[1]]); else quad([B[0], b1[0], B[1], B[0], b1[1], B[1]], [A[0], a1[0], A[1], A[0], a1[1], A[1]]);
          for (var q = 0; q < 6; q++) CC.push(cc.r, cc.g, cc.b);
        }
      }
    }
    side(function (t) { return [X0 + (X1 - X0) * t, Z1]; }, 90, 0); side(function (t) { return [X0 + (X1 - X0) * t, Z0]; }, 40, 1); side(function (t) { return [X0, Z0 + (Z1 - Z0) * t]; }, 40, 0); side(function (t) { return [X1, Z0 + (Z1 - Z0) * t]; }, 40, 1);
    var sg = new T.BufferGeometry(); sg.setAttribute("position", new T.Float32BufferAttribute(P, 3)); sg.setAttribute("color", new T.Float32BufferAttribute(CC, 3)); sg.computeVertexNormals();
    add(sg, M("ground", { vertexColors: true, roughness: .92, side: T.DoubleSide })).castShadow = false;
    add(new T.BoxGeometry(X1 - X0, .02, Z1 - Z0), M("ground", { color: "#6c727b" }), 0, YB, 0);
    var stoneM = M("ground", { color: "#a3a8ae", flatShading: true }), stI = new T.InstancedMesh(new T.IcosahedronGeometry(.05, 0), stoneM, 46);
    for (i = 0; i < 46; i++) { var sx = X0 + .1 + rnd(i, 1) * 4.2, tt = hgt(sx, Z1); m4.compose(p3.set(sx, tt - .26 - rnd(i, 2) * .3, Z1), qt.setFromEuler(eu.set(rnd(i, 3) * 6, rnd(i, 4) * 6, 0)), s3.set(1.2 + rnd(i, 5), .7, .35)); stI.setMatrixAt(i, m4); } S.add(stI);
    /* су */
    var wm = M("water", { color: "#3f9fc4", roughness: .08, metalness: 0, transparent: true, opacity: .62, envMapIntensity: 1.5, depthWrite: false, side: T.DoubleSide }, 1);
    var wg = new T.PlaneGeometry(X1 - .2, Z1 - Z0, 60, 40); wg.rotateX(-Math.PI / 2); wg.translate((X1 + .2) / 2, WL, 0); var wt = add(wg, wm); wt.castShadow = false; wt.renderOrder = 4; var wp = wg.attributes.position, wy = wp.count;
    P = []; function wside(fx, n) { for (var i = 0; i < n; i++) { var A = fx(i / n), B = fx((i + 1) / n), ha = Math.min(WL, hgt(A[0], A[1])), hb = Math.min(WL, hgt(B[0], B[1])); if (ha < WL || hb < WL) quad([A[0], WL, A[1], A[0], ha, A[1]], [B[0], WL, B[1], B[0], hb, B[1]]); } }
    wside(function (t) { return [.2 + (X1 - .2) * t, Z1]; }, 60); wside(function (t) { return [X1, Z0 + (Z1 - Z0) * t]; }, 40);
    var ws = new T.BufferGeometry(); ws.setAttribute("position", new T.Float32BufferAttribute(P, 3)); ws.computeVertexNormals(); var wsm = add(ws, M("water", { color: "#2f86ad", roughness: .2, transparent: true, opacity: .42, depthWrite: false, side: T.DoubleSide })); wsm.castShadow = wsm.receiveShadow = false; wsm.renderOrder = 5;
    /* орман */
    var N = 0, tr = []; for (i = 0; i < 170 && tr.length < 34; i++) { var tx = X0 + .2 + rnd(i, 11) * 2.3, tz = Z0 + .2 + rnd(i, 12) * 2.5; if (tz > .1 - (tx + 4) * .25 || tr.some(function (q) { return Math.hypot(q[0] - tx, q[1] - tz) < .3; })) continue; tr.push([tx, tz, .75 + rnd(i, 13) * .5]); }
    [[-.2, 1.75], [.05, 1.45], [-1.85, 2.2], [-.05, -2.1], [.12, .75]].forEach(function (q) { tr.push([q[0], q[1], .62]); }); N = tr.length;
    var tk = new T.InstancedMesh(new T.CylinderGeometry(.025, .035, .22, 7), M("life", { color: "#7a5a3c" }), N), cn = [0, 1, 2].map(function (k) { return new T.InstancedMesh(new T.ConeGeometry(.2 - k * .045, .27, 9), M("life", { color: ["#2f6b3f", "#387a47", "#43894f"][k], flatShading: true, roughness: .9 }), N); });
    tr.forEach(function (q, j) { var h = hgt(q[0], q[1]); qt.setFromEuler(eu.set(0, rnd(j, 5) * 6, 0)); m4.compose(p3.set(q[0], h + .1 * q[2], q[1]), qt, s3.setScalar(q[2])); tk.setMatrixAt(j, m4); cn.forEach(function (o, k) { m4.compose(p3.set(q[0], h + (.3 + k * .15) * q[2], q[1]), qt, s3.setScalar(q[2])); o.setMatrixAt(j, m4); }); });
    [tk].concat(cn).forEach(function (o) { o.castShadow = o.receiveShadow = true; S.add(o); });
    /* егістік */
    var fm = M("life", { color: "#d9b64a", roughness: .95 }), fs = M("ground", { color: "#8a6440", roughness: 1 });
    for (i = 0; i < 9; i++) { var fx = -3.72 + i * .2, fg = new T.BoxGeometry(.11, .1, 1.35, 1, 1, 14), fa = fg.attributes.position; for (var j2 = 0; j2 < fa.count; j2++) { var top = fa.getY(j2) > 0; fa.setY(j2, hgt(fx, 1.45 + fa.getZ(j2)) + (top ? .1 + .025 * Math.sin(fa.getZ(j2) * 40) : -.02)); } fg.computeVertexNormals(); add(fg, fm, fx, 0, 1.45); }
    /* зауыт */
    var F = new T.Group(); F.position.set(-.95, hgt(-.95, -1.05) - .02, -1.05); S.add(F);
    var wall = M("tech", { color: "#d8dde2", roughness: .6 }), dk = M("tech", { color: "#51606e", roughness: .5 }), red = M("tech", { color: "#c2473a", roughness: .55 }), win = M("tech", { color: "#7fa9c4", roughness: .15, metalness: .2 });
    add(new T.BoxGeometry(1.25, .46, .7), wall, 0, .23, 0, F); add(new T.BoxGeometry(1.29, .05, .74), dk, 0, .03, 0, F);
    for (i = 0; i < 3; i++) { var sh = new T.Shape(); sh.moveTo(0, 0); sh.lineTo(.41, 0); sh.lineTo(0, .22); var rf = new T.ExtrudeGeometry(sh, { depth: .7, bevelEnabled: false }); add(rf, dk, -.625 + i * .417, .46, -.35, F); add(new T.BoxGeometry(.26, .13, .02), win, -.42 + i * .42, .27, .355, F); }
    var ch = [[.38, -.62, 1.35], [.02, -.62, 1.1]].map(function (q) { add(new T.CylinderGeometry(.06, .085, q[2], 20), wall, q[0], q[2] / 2, q[1], F); [.0, .2].forEach(function (d) { add(new T.CylinderGeometry(.0665, .0695, .09, 20), red, q[0], q[2] - .06 - d, q[1], F); }); return new T.Vector3(F.position.x + q[0], F.position.y + q[2] + .05, F.position.z + q[1]); });
    [[.86, .1], [.86, -.28]].forEach(function (q) { add(new T.CylinderGeometry(.15, .15, .34, 24), wall, q[0], .17, q[1], F); add(new T.SphereGeometry(.15, 20, 8, 0, 6.3, 0, 1.4), dk, q[0], .31, q[1], F).scale.y = .4; });
    var pc = new T.CatmullRomCurve3([[-.35, .2, -.75], [-.1, .2, -.45], [.35, .12, -.35], [1.0, -.02, -.3]].map(function (p) { return new T.Vector3(p[0], p[1], p[2]); })); add(new T.TubeGeometry(pc, 24, .045, 10), dk);
    /* үйлер */
    [[-1.35, .75, "#c96a4b"], [-.85, 1.05, "#5d7fa3"], [-1.25, 1.5, "#b8895a"], [-.65, .35, "#c96a4b"]].forEach(function (q, k) { var h = hgt(q[0], q[1]), G = new T.Group(); G.position.set(q[0], h, q[1]); G.rotation.y = .4 * k - .3; S.add(G); add(new T.BoxGeometry(.28, .18, .22), M("tech", { color: "#efe9df" }), 0, .08, 0, G); var rs = new T.Shape(); rs.moveTo(-.18, 0); rs.lineTo(.18, 0); rs.lineTo(0, .14); add(new T.ExtrudeGeometry(rs, { depth: .28, bevelEnabled: false }), M("tech", { color: q[2] }), 0, .17, -.14, G); });
    /* балықтар */
    var fi = M("life", { color: "#e08a3c", roughness: .45 }); W.fish = [];
    for (i = 0; i < 5; i++) { var G2 = new T.Group(), b = add(new T.SphereGeometry(.11, 18, 12), fi, 0, 0, 0, G2); b.scale.set(1.35, .7, .42); var tl = add(new T.ConeGeometry(.075, .12, 4), fi, -.18, 0, 0, G2); tl.rotation.z = -Math.PI / 2; tl.scale.z = .3; G2.userData = { cx: 2.75 + (rnd(i, 21) - .5) * .7, cz: (i - 2) * .85 + .25, r: .35 + rnd(i, 22) * .3, y: -.42 - rnd(i, 23) * .3, w: (.35 + rnd(i, 24) * .25) * (i % 2 ? 1 : -1), a: rnd(i, 25) * 6.28 }; S.add(G2); W.fish.push(G2); }
    /* бұлттар, түтін */
    var cm = M("air", { color: "#ffffff", roughness: 1 }); W.clouds = [[-2.3, 2.45, -1.2, 1], [1.2, 2.75, -1.5, .85], [2.6, 2.3, .4, .8]].map(function (q) { var G3 = new T.Group(); [[0, 0, 0, .34], [.34, -.05, .05, .26], [-.35, -.06, 0, .25], [.12, .14, -.05, .26], [.6, -.1, 0, .16], [-.58, -.1, .04, .15]].forEach(function (s) { var o = add(new T.SphereGeometry(s[3], 20, 14), cm, s[0], s[1], s[2], G3); o.castShadow = false; }); G3.scale.set(q[3], q[3] * .82, q[3]); G3.position.set(q[0], q[1], q[2]); G3.userData.x = q[0]; S.add(G3); return G3; });
    var sc2 = document.createElement("canvas"); sc2.width = sc2.height = 64; var x2 = sc2.getContext("2d"), gr = x2.createRadialGradient(32, 32, 2, 32, 32, 32); gr.addColorStop(0, "rgba(255,255,255,.8)"); gr.addColorStop(1, "rgba(255,255,255,0)"); x2.fillStyle = gr; x2.fillRect(0, 0, 64, 64); var stx = new T.CanvasTexture(sc2), sm2 = [];
    for (i = 0; i < 22; i++) { var sp = new T.Sprite(new T.SpriteMaterial({ map: stx, color: C("#9aa3ab"), transparent: true, depthWrite: false, opacity: 0 })); sp.userData = { t: i / 22, c: i % 2 }; sp.renderOrder = 6; S.add(sp); sm2.push(sp); }
    W.src = { stack: ch[0], pipe: new T.Vector3(1.05, -.06, -.3), field: new T.Vector3(-2.9, .3, 1.45) };
    W.tick = function (dt, t) {
      for (var i = 0; i < wy; i++) wp.setY(i, WL + .012 * Math.sin(wp.getX(i) * 5 + t * 1.6) * Math.cos(wp.getZ(i) * 4 + t * 1.1)); wp.needsUpdate = true;
      W.fish.forEach(function (f) { var u = f.userData; u.a += dt * u.w; f.position.set(u.cx + Math.cos(u.a) * u.r, u.y + Math.sin(t + u.cz) * .03, u.cz + Math.sin(u.a) * u.r * .6); f.rotation.y = -u.a - (u.w > 0 ? Math.PI / 2 : -Math.PI / 2); f.children[1].rotation.y = Math.sin(t * 8 + u.cx * 9) * .35; });
      W.clouds.forEach(function (c, k) { c.position.x = c.userData.x + Math.sin(t * .12 + k * 2) * .25; });
      sm2.forEach(function (s) { var u = s.userData; u.t += dt * .22; if (u.t > 1) u.t -= 1; var o = ch[u.c], q = .16 + u.t * .5; s.position.set(o.x + u.t * u.t * .9, o.y + u.t * .85, o.z); s.scale.set(q, q, 1); s.material.opacity = .55 * Math.sin(Math.PI * Math.min(1, u.t * 1.1)) * (1 - u.t * .4); });
    };
    return W;
  }

  /* ================= 1. Биосфера қабаттары ================= */
  var LY = [
    ["Барлығы", null, "<b>Биосфера</b> — тірі ағзалар таралған және олардың әрекетімен өзгеріп отыратын Жер қабығы. Оған атмосфераның төменгі бөлігі, бүкіл гидросфера және литосфераның жоғарғы бөлігі кіреді.", ["Макет масштабсыз", "қабаттар көрінуі үшін үлкейтілген"]],
    ["Атмосфера", ["air"], "Газ қабық. Ауа массасы мен су буының негізгі бөлігі ең төменгі қабатта — <b>тропосферада</b>. Ластағыш ауамен бірге бірнеше күнде мыңдаған километрге тарай алады.", ["N₂ 78 %, O₂ 21 %, Ar 0,9 %", "құрғақ ауаның көлемдік үлесі"]],
    ["Гидросфера", ["water"], "Мұхит, көл, өзен, мұздық және жерасты сулары. Су — ең маңызды еріткіш: тұздарды, газдарды және ластағыштарды ерітіп тасымалдайды.", ["≈ 96,5 %", "судың мұхиттар мен теңіздердегі үлесі"]],
    ["Литосфера", ["ground"], "Қатты қабық. Кесікте қоңыр топырақ қабаты, аналық жыныс және тау жынысы көрінеді; көл астында — түптік шөгінді. Ауыр металдар мен суда ерімейтін заттар көбіне осында жиналады.", ["O 46 %, Si 28 %, Al 8 %", "жер қыртысындағы массалық үлес"]],
    ["Тірі зат", ["life"], "Барлық тірі ағзалардың жиынтығы. Массасы басқа қабықтардан әлдеқайда аз, бірақ газ құрамын, топырақты және элементтердің айналымын дәл осы тірі зат ұстап тұр.", ["≈ 550 Гт көміртек", "оның ≈ 450 Гт-сы — өсімдіктер"]]
  ];
  K.eco1 = {
    html: '<div class="eco-bt" role="group" aria-label="Биосфера бөлігі">' + LY.map(function (l, i) { return '<button type="button" data-l="' + i + '">' + l[0] + "</button>"; }).join("") + '</div><div class="eco-tx" aria-live="polite"><p></p><div class="eco-fact"><b></b><small></small></div></div>',
    ui: function (el, st) { st.i = 0; function show() { var l = LY[st.i]; press(el, "data-l", st.i); el.querySelector(".eco-tx p").innerHTML = l[2]; el.querySelector(".eco-fact b").textContent = l[3][0]; el.querySelector(".eco-fact small").textContent = l[3][1]; if (st.set) st.set(); } all(el, "[data-l]").forEach(function (b) { b.onclick = function () { st.i = +b.getAttribute("data-l"); show(); }; }); show(); },
    scene: function (T, W, st) {
      var L = [["Атмосфера", -.3, 2.95, -.6, 1], ["Гидросфера", 2.7, .22, 1.2, 2], ["Топырақ", -2.6, -.12, 2.55, 3], ["Тау жынысы", -1.6, -1.35, 2.55, 3], ["Түптік шөгінді", 2.7, -1.33, 2.55, 3], ["Өсімдіктер", -3.1, 1.35, -1.3, 4], ["Балықтар", 2.8, -.5, 1.9, 4]].map(function (q) { var l = W.label(q[0], q[1], q[2], q[3]); l.g = q[4]; return l; });
      st.set = function () { W.focus(LY[st.i][1]); L.forEach(function (l) { l.on = !st.i ? l.g !== 4 && l.el.textContent !== "Тау жынысы" : l.g === st.i; }); }; st.set();
      var V = [null, { t: [0, .8, 0], d: 16 }, { t: [1.6, -.1, 0], d: 13.5 }, { t: [0, -.5, 0], d: 15 }, { t: [-.4, 0, 0], d: 15.5 }];
      return { view: function () { return V[st.i]; }, tick: function () {} };
    }
  };

  /* ================= 2. Ластағыштың бөлінуі ================= */
  /* K(ауа/су) = H/RT (25 °C); Kd = Koc·foc; балық: 0,05·Kow. Дереккөз: ATSDR toxicological profiles, 4-2 кестелер. */
  var RT = 8.206e-5 * 298.15;
  var SB = [
    { n: "Бензол", f: "C₆H₆", H: 5.5e-3, ow: 2.13, oc: 1.85, src: "stack", col: "#e0842a", x: "Ұшқыш, суда аз ериді. Генри тұрақтысы үлкен, сондықтан ауаға шығады: негізгі қауіп — тыныс алатын ауа." },
    { n: "Фенол", f: "C₆H₅OH", H: 3.0e-7, ow: 1.46, oc: 1.6, src: "pipe", col: "#a2459b", x: "OH тобы сумен сутектік байланыс түзеді, ұшқыштығы төмен. Сондықтан толықтай дерлік суда қалады: негізгі қауіп — су көздері." },
    { n: "ДДТ", f: "C₁₄H₉Cl₅", H: 8.3e-6, ow: 6.91, oc: 5.18, src: "field", col: "#cf3b3b", x: "Полюссіз, суда ерімейді дерлік. Топырақтың органикалық затына, шөгіндіге және май тініне сіңеді. Балықтағы мөлшері аз көрінгенімен, концентрациясы судағыдан жүз мыңдаған есе жоғары." }
  ];
  var CP = [["Ауа", "#7fb3d5"], ["Су", "#2f86ad"], ["Топырақ", "#7a5a3c"], ["Шөгінді", "#5b5348"], ["Балық", "#e08a3c"]];
  function part(s) { var oc = Math.pow(10, s.oc), v = [s.H / RT * 1e9, 5e6, oc * .02 * 7.5e7 / 1000, oc * .04 * 1.5e7 / 1000, .05 * Math.pow(10, s.ow) * 5], t = v.reduce(function (a, b) { return a + b; }, 0); return v.map(function (x) { return x / t; }); }
  function pc(x) { x *= 100; return x < .01 ? "< 0,01 %" : (x >= 99.95 ? "> 99,9" : x.toFixed(x < 1 ? 2 : 1).replace(".", ",")) + " %"; }
  window.CHB_ECOPART = { S: SB, part: part };
  K.eco2 = {
    html: '<div class="eco-bt" role="group" aria-label="Ластағыш зат">' + SB.map(function (s, i) { return '<button type="button" data-s="' + i + '">' + s.n + " <small>" + s.f + "</small></button>"; }).join("") + '</div><div class="eco-bars">' + CP.map(function (c, i) { return '<div><span>' + c[0] + '</span><i><u style="background:' + c[1] + '"></u></i><b></b></div>'; }).join("") + '</div><div class="eco-tx" aria-live="polite"><p></p></div><div class="eco-ft"><button type="button" data-re>↻ Қайта шығару</button></div>',
    ui: function (el, st) {
      st.i = 0; st.n = 0; function show() { var s = SB[st.i], f = part(s), r = all(el, ".eco-bars div"); press(el, "data-s", st.i); f.forEach(function (x, i) { r[i].querySelector("u").style.width = Math.max(x * 100, .4) + "%"; r[i].querySelector("b").textContent = pc(x); }); el.querySelector(".eco-tx p").innerHTML = s.x; st.n++; if (st.set) st.set(); }
      all(el, "[data-s]").forEach(function (b) { b.onclick = function () { st.i = +b.getAttribute("data-s"); show(); }; }); el.querySelector("[data-re]").onclick = show; show();
    },
    scene: function (T, W, st) {
      var N = 300, mt = new T.MeshStandardMaterial({ roughness: .35, emissiveIntensity: .35 }), I = new T.InstancedMesh(new T.SphereGeometry(.05, 14, 10), mt, N), P = [], m = new T.Matrix4(), v = new T.Vector3(); I.frustumCulled = false; I.renderOrder = 3; W.S.add(I);
      var LB = [W.label("", -.2, 3, 0), W.label("", 2.6, .25, .8), W.label("", -2.3, -.42, 2.6), W.label("", 2.8, -1.5, 2.6), W.label("", 2.9, -.55, 1.9)];
      function slot(k, i) {
        var a = rnd(i, 31 + st.n), b = rnd(i, 47 + st.n), c = rnd(i, 59 + st.n), x, z, h;
        if (k === 0) return [X0 + .2 + a * 7.6, 1.15 + b * 1.75, Z0 + .2 + c * 4.6];
        if (k === 1) { x = 1.5 + a * 2.4; z = Z0 + .15 + c * 4.6; h = hgt(x, z); return [x, h + .1 + b * Math.max(.05, WL - .1 - h), z]; }
        if (k === 2) { if (i % 4) { x = X0 + .1 + a * 4.1; return [x, hgt(x, Z1) - .03 - b * .15, Z1 + .02]; } z = Z0 + .2 + c * 4.6; x = X0 + .2 + a * 3.8; return [x, hgt(x, z) + .03, z]; }
        if (k === 3) { x = 1.4 + a * 2.5; if (i % 3) return [x, hgt(x, Z1) - .03 - b * .15, Z1 + .02]; z = Z0 + .2 + c * 4.6; return [x, hgt(x, z) + .03, z]; }
        return null;
      }
      st.set = function () {
        var s = SB[st.i], f = part(s), o = W.src[s.src], cnt = f.map(function (x) { return x > .001 ? Math.max(1, Math.round(x * N)) : 0; }), mx = cnt.indexOf(Math.max.apply(null, cnt)), sum = cnt.reduce(function (a, b) { return a + b; }, 0); cnt[mx] += N - sum;
        mt.color.copy(W.C(s.col)); mt.emissive.copy(W.C(s.col)); P = []; var i = 0;
        cnt.forEach(function (n, k) { for (var j = 0; j < n; j++, i++) P.push({ k: k, to: slot(k, i), f: i % 5, p: [o.x + (rnd(i, 3) - .5) * .12, o.y, o.z + (rnd(i, 4) - .5) * .12], d: rnd(i, 71) * 2.6, t: 0, w: rnd(i, 72) * 6.28, s: s.src }); });
        LB.forEach(function (l, k) { l.on = f[k] > .001; l.el.innerHTML = CP[k][0] + " <b>" + pc(f[k]) + "</b>"; });
      }; st.set();
      return { tick: function (dt, t) {
        P.forEach(function (q, i) {
          q.t += dt; var u = sm((q.t - q.d) / 2.2), g = q.to, fx; if (!g) { fx = W.fish[q.f].position; g = [fx.x, fx.y + .02, fx.z + .05]; }
          var mob = q.k < 2 ? .07 : 0, up = q.s === "field" ? .7 : q.s === "stack" ? .9 : .05, x = q.p[0] + (g[0] - q.p[0]) * u + Math.sin(t * .9 + q.w) * mob * u, y = q.p[1] + (g[1] - q.p[1]) * u + Math.sin(Math.PI * u) * up + Math.cos(t * 1.1 + q.w * 2) * mob * .6 * u, z = q.p[2] + (g[2] - q.p[2]) * u + Math.sin(t * .7 + q.w * 3) * mob * u;
          m.makeScale(1, 1, 1); if (q.t < q.d) m.makeScale(.001, .001, .001); m.setPosition(v.set(x, y, z)); I.setMatrixAt(i, m);
        }); I.instanceMatrix.needsUpdate = true;
      } };
    }
  };

  /* ================= 3. Биогеохимиялық айналым ================= */
  var A = { air: [.2, 2.5, .1], airL: [-2.2, 2.1, -.9], airR: [2.6, 2.05, -.4], for: [-3, 1, -1.1], fld: [-2.8, .33, 1.4], fac: [-.93, .85, -1], stk: [-.55, 1.6, -1.65], lake: [2.4, -.02, .3], deep: [2.6, -.7, 1.7], sed: [2.7, -1.27, 2.45], soil: [-2.2, .02, 2.53], hill: [-3.1, .85, -2], sub: [-1.2, -.05, 2.53] };
  /* [атауы, қайдан, қайда, иіні, адам әсері ме, теңдеу, мәтін] */
  var CY = [
    { n: "C", t: "Көміртек", c: "#3f474f", f: [
      ["Фотосинтез", "airL", "for", .1, 0, "6CO₂ + 6H₂O → C₆H₁₂O₆ + 6O₂", "Өсімдік CO₂-ні органикалық затқа айналдырады. Құрлық экожүйелерінің таза жұтуы — жылына 3,2 ± 0,9 Гт С."],
      ["Тыныс алу және ыдырау", "for", "air", .55, 0, "C₆H₁₂O₆ + 6O₂ → 6CO₂ + 6H₂O", "Тыныс алу мен микробтық ыдырау көміртекті ауаға қайтарады. Табиғи айналымда бұл ағын фотосинтезге жуық."],
      ["Қазба отынын жағу", "stk", "air", .35, 1, "C + O₂ → CO₂", "Миллиондаған жыл жиналған көміртек бірнеше ғасырда ауаға шығады: 2014–2023 жж. орта есеппен жылына 9,7 ± 0,5 Гт С."],
      ["Судың CO₂-ні жұтуы", "airR", "lake", .15, 0, "CO₂ + H₂O ⇌ H⁺ + HCO₃⁻", "Мұхит жылына 2,9 ± 0,4 Гт С жұтады. H⁺ көбейгендіктен мұхит суы біртіндеп қышқылданады."],
      ["Карбонаттың шөгуі", "lake", "sed", .1, 0, "Ca²⁺ + 2HCO₃⁻ → CaCO₃↓ + CO₂ + H₂O", "Қабыршақ пен қаңқа құрайтын CaCO₃ түпке шөгеді. Осылай көміртек миллиондаған жылға литосфераға өтеді."]] },
    { n: "N", t: "Азот", c: "#3b6fd1", f: [
      ["Биологиялық фиксация", "airL", "soil", .3, 0, "N₂ + 8H⁺ + 8e⁻ → 2NH₃ + H₂", "Нитрогеназа ферменті бар бактериялар N₂-нің үштік байланысын үзеді. Теңізде осылай жылына ≈ 140 Тг N байланысады."],
      ["Тыңайтқыш өндірісі", "fac", "fld", .7, 1, "N₂ + 3H₂ ⇌ 2NH₃", "Бүкіл антропогендік фиксация (тыңайтқыш, бұршақ дақылдары, жану) жылына ≈ 210 Тг N: табиғи фиксациямен (≈ 203 Тг N) шамалас."],
      ["Нитрификация", "fld", "sub", .35, 0, "NH₄⁺ + 2O₂ → NO₃⁻ + 2H⁺ + H₂O", "Топырақ бактериялары аммонийді нитратқа тотықтырады. NO₃⁻ теріс зарядты, топырақта ұсталмайды."],
      ["Нитраттың шайылуы", "fld", "lake", .5, 1, "NO₃⁻ (топырақ) → NO₃⁻ (су)", "Өзендер мен жерасты сулары арқылы мұхитқа жылына 40–70 Тг N түседі, су қоймалары эвтрофталады."],
      ["Денитрификация", "lake", "airR", .3, 0, "4NO₃⁻ + 5CH₂O + 4H⁺ → 2N₂ + 5CO₂ + 7H₂O", "Оттексіз ортада бактериялар нитратты N₂-ге дейін тотықсыздандырады. Аралық өнім N₂O — парниктік газ."]] },
    { n: "S", t: "Күкірт", c: "#d2a51c", f: [
      ["Отын жағу, кен балқыту", "stk", "air", .35, 1, "S + O₂ → SO₂;  2ZnS + 3O₂ → 2ZnO + 2SO₂", "Көмір мен сульфидті кендегі күкірт SO₂ түрінде шығады. Адам әрекеті — атмосферадағы SO₂-нің негізгі көзі."],
      ["Қышқыл жауын", "airL", "for", .1, 1, "2SO₂ + O₂ + 2H₂O → 2H₂SO₄", "Атмосферада SO₂ күкірт қышқылына дейін тотығып, жауынмен бірге топырақ пен орманға түседі."],
      ["Сульфаттың тотықсыздануы", "lake", "sed", .1, 0, "SO₄²⁻ + 2CH₂O + 2H⁺ → H₂S + 2CO₂ + 2H₂O", "Оттексіз шөгіндіде бактериялар сульфатты H₂S-ке айналдырады. Темір болса, қара FeS түзіледі: Fe²⁺ + H₂S → FeS↓ + 2H⁺."],
      ["Диметилсульфид бөлінуі", "lake", "airR", .3, 0, "(CH₃)₂S — ұшқыш қосылыс", "Теңіз фитопланктоны түзетін диметилсульфид — күкірттің мұхиттан ауаға өтетін негізгі табиғи жолы."]] },
    { n: "P", t: "Фосфор", c: "#d9662b", f: [
      ["Тау жынысының үгілуі", "hill", "soil", .45, 0, "Ca₅(PO₄)₃F + 6H⁺ → 5Ca²⁺ + 3H₂PO₄⁻ + F⁻", "Фосфордың бастапқы көзі — апатит минералдары. Үгілу өте баяу жүреді, сондықтан фосфор көбіне өсімді шектейді."],
      ["Фосфор тыңайтқышы", "fac", "fld", .7, 1, "Ca₃(PO₄)₂ + 2H₂SO₄ → Ca(H₂PO₄)₂ + 2CaSO₄", "Адам фосфатты кенді өндіріп, айналымды жеделдетті: топыраққа түсетін фосфор 1860-жылдардағы 3,8 Тг-дан 2010-жылдары 41 Тг-ға жетті (жылына)."],
      ["Егістіктен шайылу", "fld", "lake", .5, 1, "HPO₄²⁻, H₂PO₄⁻ және топырақ бөлшектері", "Фосфат топырақ бөлшектеріне сіңеді, сондықтан негізінен эрозиямен бірге шайылады. Көлде балдырлар жаппай көбейеді."],
      ["Шөгіндіге өту", "lake", "sed", .1, 0, "Fe³⁺ + PO₄³⁻ → FePO₄↓", "Фосфордың тұрақты газ түрі жоқ: ауаға қайтпайды, шөгіндіде қалады. Оттек таусылса, Fe³⁺ → Fe²⁺ болып, фосфат суға қайта шығады."]] }
  ];
  K.eco3 = {
    html: '<div class="eco-bt" role="group" aria-label="Элемент">' + CY.map(function (c, i) { return '<button type="button" data-c="' + i + '"><b>' + c.n + "</b> " + c.t + "</button>"; }).join("") + '</div><ol class="eco-fl"></ol><div class="eco-tx" aria-live="polite"><div class="eco-eq"></div><p></p></div><div class="eco-ft"><button type="button" data-n="-1" aria-label="Алдыңғы ағын">◀</button><button type="button" data-n="1" aria-label="Келесі ағын">▶</button><span class="eco-kd"><i class="h"></i>адам әсері <i></i>табиғи</span></div>',
    ui: function (el, st) {
      st.i = 0; st.k = 0;
      function show() { var c = CY[st.i], f = c.f[st.k]; press(el, "data-c", st.i); el.querySelector(".eco-fl").innerHTML = c.f.map(function (q, i) { return '<li><button type="button" data-k="' + i + '" class="' + (q[4] ? "h" : "") + '" aria-pressed="' + (i === st.k) + '"><i></i>' + q[0] + "</button></li>"; }).join(""); el.querySelector(".eco-eq").textContent = f[5]; el.querySelector(".eco-tx p").textContent = f[6]; if (st.set) st.set(); }
      el.addEventListener("click", function (e) { var b = e.target.closest("button"); if (!b) return; if (b.hasAttribute("data-c")) { st.i = +b.getAttribute("data-c"); st.k = 0; } else if (b.hasAttribute("data-k")) st.k = +b.getAttribute("data-k"); else if (b.hasAttribute("data-n")) { var n = CY[st.i].f.length; st.k = (st.k + +b.getAttribute("data-n") + n) % n; } else return; var fk = b.hasAttribute("data-k"); show(); if (fk) { var q = el.querySelector('[data-k="' + st.k + '"]'); if (q) q.focus(); } });
      show();
    },
    scene: function (T, W, st) {
      var G = null, FL = [], cur = -1, up = new T.Vector3(0, 1, 0), LB = W.label("", 0, 0, 0);
      function build() {
        if (G) { G.traverse(function (o) { if (o.geometry) o.geometry.dispose(); if (o.material) o.material.dispose(); }); W.S.remove(G); }
        G = new T.Group(); W.S.add(G); FL = CY[st.i].f.map(function (f) {
          var a = new T.Vector3().fromArray(A[f[1]]), b = new T.Vector3().fromArray(A[f[2]]), m = a.clone().add(b).multiplyScalar(.5); m.y += f[3]; m.z += .25; var c = new T.QuadraticBezierCurve3(a, m, b), col = W.C(f[4] ? "#c9402f" : "#2b8a5a");
          var mt = new T.MeshStandardMaterial({ color: col, emissive: col, emissiveIntensity: .25, roughness: .4, transparent: true, opacity: .25 });
          var tb = new T.Mesh(new T.TubeGeometry(c, 40, .034, 10), mt), cn = new T.Mesh(new T.ConeGeometry(.11, .24, 18), mt); cn.position.copy(b); cn.quaternion.setFromUnitVectors(up, c.getTangent(1)); tb.renderOrder = cn.renderOrder = 7;
          var bm = new T.MeshStandardMaterial({ color: W.C(CY[st.i].c), roughness: .3, transparent: true, opacity: 1 }), bl = []; for (var i = 0; i < 6; i++) { var o = new T.Mesh(new T.SphereGeometry(.085, 18, 12), bm); o.renderOrder = 8; G.add(o); bl.push(o); }
          G.add(tb, cn); return { c: c, m: mt, b: bl, bm: bm };
        });
      }
      st.set = function () { if (cur !== st.i) { cur = st.i; build(); } LB.el.innerHTML = "<b>" + CY[st.i].f[st.k][0] + "</b>"; LB.v.copy(FL[st.k].c.getPoint(.5)); LB.v.y += .26; }; st.set();
      return { tick: function (dt, t) { FL.forEach(function (f, i) { var on = i === st.k; f.m.opacity += ((on ? 1 : .2) - f.m.opacity) * Math.min(1, dt * 6); f.m.depthTest = !on; f.bm.depthTest = !on; f.b.forEach(function (o, j) { o.visible = on || j % 3 === 0; var u = (t * (on ? .28 : .14) + j / f.b.length) % 1; f.c.getPoint(u, o.position); var s = Math.min(1, Math.min(u, 1 - u) * 9) * (on ? 1 : .6); o.scale.setScalar(Math.max(.01, s)); }); }); } };
    }
  };

  window.CHB_ECO3D = { mount: mount, kinds: K, cycles: CY, u: { all: all, press: press, rnd: rnd, sm: sm } };
  all(document, ".eco-3d").forEach(function (e) { mount(e, e.getAttribute("data-k")); });
})();
/* ECO3D-END */