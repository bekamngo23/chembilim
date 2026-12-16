/* TB3D-BEGIN */
/* Оқулық сабақтарына арналған шынайы 3D суреттер (CHB_TB3D).
   three.js-ті тек сурет экранға жақындағанда жүктейді (CHB3.need). */
(function () {
  "use strict";
  var RM = window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches;
  var KINDS = {};
  window.CHB_TB3D = { mount: mount, kinds: KINDS };

  function mount(el, kind) {
    var K = KINDS[kind]; if (!K) return;
    el.classList.add("t3-fig");
    el.innerHTML = '<div class="t3-st"><canvas></canvas><div class="t3-wait">3D жүктелуде…</div><div class="t3-hint">↔ айналдыру</div></div>' + K.ctl + '<p class="t3-cap"></p>';
    var started = false;
    function go() { if (started) return; started = true; if (window.CHB3 && !CHB3.ready()) { CHB3.need(); CHB3.on(function () { start(el, K); }); } else start(el, K); }
    if ("IntersectionObserver" in window) { var io = new IntersectionObserver(function (e) { if (e[0].isIntersecting) { io.disconnect(); go(); } }, { rootMargin: "300px" }); io.observe(el); } else go();
  }

  function start(el, K) {
    var T = window.THREE; if (!T) return;
    var st = el.querySelector(".t3-st"), cv = st.querySelector("canvas"), w8 = st.querySelector(".t3-wait");
    var R; try { R = new T.WebGLRenderer({ canvas: cv, antialias: true, alpha: true }); } catch (e) { w8.textContent = "Бұл құрылғыда 3D сурет ашылмады."; return; }
    w8.remove();
    R.setPixelRatio(Math.min(2, window.devicePixelRatio || 1)); R.toneMapping = T.NeutralToneMapping; R.toneMappingExposure = 1.05; R.outputColorSpace = T.SRGBColorSpace;
    var H = helpers(T, R);
    var api = K.build(T, H, el);
    var cam = new T.PerspectiveCamera(30, 1, .1, 60), az = api.az || .35, el0 = api.el || .3, drag = null, vis = true;
    st.addEventListener("pointerdown", function (e) { drag = [e.clientX, e.clientY, az, el0]; try { st.setPointerCapture(e.pointerId); } catch (x) {} st.classList.add("drag"); });
    st.addEventListener("pointermove", function (e) { if (!drag) return; az = Math.max(-1, Math.min(1.3, drag[2] - (e.clientX - drag[0]) * .008)); el0 = Math.max(.05, Math.min(.8, drag[3] + (e.clientY - drag[1]) * .004)); });
    function up() { drag = null; st.classList.remove("drag"); }
    st.addEventListener("pointerup", up); st.addEventListener("pointercancel", up);
    function size() { var w = st.clientWidth, h = st.clientHeight; if (!w || !h) return; R.setSize(w, h, false); cam.aspect = w / h; cam.updateProjectionMatrix(); }
    var ro = "ResizeObserver" in window ? new ResizeObserver(size) : null; if (ro) ro.observe(st); size();
    if ("IntersectionObserver" in window) new IntersectionObserver(function (e) { vis = e[0].isIntersecting; }).observe(st);
    var last = 0;
    function frame(now) {
      if (!el.isConnected) { R.dispose(); if (ro) ro.disconnect(); api.dispose && api.dispose(); return; }
      requestAnimationFrame(frame);
      if (!vis || document.hidden) { last = now; return; }
      var dt = Math.min(.05, (now - (last || now)) / 1000); last = now; if (RM) dt *= .35;
      var v = api.view(); var d = v.d;
      cam.position.set(Math.sin(az) * Math.cos(el0) * d, v.ty + Math.sin(el0) * d, Math.cos(az) * Math.cos(el0) * d); cam.lookAt(0, v.ty, 0);
      api.tick(dt, now / 1000, cam);
      R.render(v.scene, cam);
      (api.labels || []).forEach(function (l) { if (!l.v || l.el.style.display === "none") return; var p = l.v.clone().project(cam); l.el.style.left = ((p.x + 1) / 2 * st.clientWidth) + "px"; l.el.style.top = ((1 - p.y) / 2 * st.clientHeight) + "px"; });
    }
    requestAnimationFrame(frame);
  }

  function helpers(T, R) {
    var H = {};
    H.C = function (h) { return new T.Color(h).convertSRGBToLinear(); };
    H.env = (function () {
      var s = new T.Scene();
      s.add(new T.Mesh(new T.BoxGeometry(12, 8, 12), new T.MeshBasicMaterial({ color: H.C("#8d949c"), side: T.BackSide })));
      function panel(w, h, x, y, z, ry, k) { var m = new T.Mesh(new T.PlaneGeometry(w, h), new T.MeshBasicMaterial({ color: new T.Color(k, k, k), side: T.DoubleSide })); m.position.set(x, y, z); m.rotation.y = ry || 0; s.add(m); }
      var top = new T.Mesh(new T.PlaneGeometry(6, 4), new T.MeshBasicMaterial({ color: new T.Color(6, 6, 6) })); top.position.set(0, 3.9, 0); top.rotation.x = Math.PI / 2; s.add(top);
      panel(3, 4, -5.9, 1, 0, Math.PI / 2, 4); panel(3, 3, 5.9, 1.5, -1, -Math.PI / 2, 2.2); panel(4, 2.5, 0, 1.5, -5.9, 0, 1.6);
      var fl = new T.Mesh(new T.PlaneGeometry(12, 12), new T.MeshBasicMaterial({ color: H.C("#b9bec4") })); fl.rotation.x = -Math.PI / 2; fl.position.y = -3.9; s.add(fl);
      var pm = new T.PMREMGenerator(R), e = pm.fromScene(s, .03).texture; pm.dispose(); return e;
    })();
    H.scene = function () { var s = new T.Scene(); s.environment = H.env; var k = new T.DirectionalLight(0xffffff, 1.6); k.position.set(-3, 6, 4); s.add(k); s.add(new T.HemisphereLight(0xffffff, 0x9aa4ad, .35)); return s; };
    H.tex = function (w, h, draw) { var c = document.createElement("canvas"); c.width = w; c.height = h; draw(c.getContext("2d"), w, h); var t = new T.CanvasTexture(c); t.colorSpace = T.SRGBColorSpace; return t; };
    H.shadow = function (s, r) { var m = new T.Mesh(new T.PlaneGeometry(r, r), new T.MeshBasicMaterial({ map: H.tex(128, 128, function (g) { var q = g.createRadialGradient(64, 64, 8, 64, 64, 64); q.addColorStop(0, "rgba(0,0,0,.42)"); q.addColorStop(.55, "rgba(0,0,0,.15)"); q.addColorStop(1, "rgba(0,0,0,0)"); g.fillStyle = q; g.fillRect(0, 0, 128, 128); }), transparent: true, depthWrite: false, toneMapped: false })); m.rotation.x = -Math.PI / 2; m.position.y = .002; s.add(m); return m; };
    H.glass = function (o) { return new T.MeshPhysicalMaterial({ color: H.C("#eef5f8"), roughness: .04, transparent: true, opacity: o || .22, envMapIntensity: 1.6, clearcoat: 1, clearcoatRoughness: .03, side: T.DoubleSide, depthWrite: false }); };
    H.beaker = function (s, rb, hb, y0) {
      var W = .035, pr = [[0, 0], [rb - .08, 0], [rb, .06], [rb, hb - .02], [rb + .05, hb + .01], [rb + .05, hb + .03], [rb - W, hb], [rb - W, .08], [rb - .1, W], [0, W]].map(function (p) { return new T.Vector2(p[0], p[1]); });
      var g = new T.Group(), b = new T.Mesh(new T.LatheGeometry(pr, 72), H.glass()); b.renderOrder = 5; g.add(b);
      var tm = new T.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: .7 });
      for (var i = 1; i <= 4; i++) { var a = new T.Mesh(new T.CylinderGeometry(rb + .003, rb + .003, .012, 40, 1, true, -.5, i % 2 ? .28 : .45), tm); a.position.y = hb * .18 * i; g.add(a); }
      g.position.y = y0 || 0; s.add(g); g.W = W; return g;
    };
    H.ball = function (col, r, met, rough) { return new T.Mesh(new T.SphereGeometry(r, 32, 22), new T.MeshStandardMaterial({ color: H.C(col), metalness: met || 0, roughness: rough == null ? .35 : rough })); };
    H.label = function (st, html) { var d = document.createElement("div"); d.className = "t3-lb"; d.innerHTML = html; st.appendChild(d); return d; };
    H.ease = function (x) { x = Math.max(0, Math.min(1, x)); return x * x * (3 - 2 * x); };
    return H;
  }

  /* ============ 1-сабақ: мұзды қыздыру (физикалық құбылыс) ============ */
  KINDS.ice = {
    ctl: '<div class="t3-ctl"><button type="button" class="on" data-m="0">Тәжірибе</button><button type="button" data-m="1">Бөлшектер деңгейі</button><label class="t3-rg">Қыздыру <input type="range" min="0" max="100" step="1" value="0" aria-label="Қыздыру"><output>−10 °C</output></label></div>',
    build: function (T, H, el) {
      var st = el.querySelector(".t3-st"), cap = el.querySelector(".t3-cap"), rg = el.querySelector("input"), out = el.querySelector("output");
      var S = H.scene(), P = H.scene(), mode = 0, p = 0;
      /* ---- макро ---- */
      var Y0 = .32;
      /* электр плитасы */
      var plate = new T.Group(); S.add(plate);
      var body = new T.Mesh(new T.CylinderGeometry(1.35, 1.42, .26, 64), new T.MeshStandardMaterial({ color: H.C("#d9dde1"), roughness: .45, metalness: .1 })); body.position.y = .13; plate.add(body);
      var top = new T.Mesh(new T.CylinderGeometry(1.2, 1.2, .05, 64), new T.MeshStandardMaterial({ color: H.C("#2b2f33"), roughness: .55, metalness: .3 })); top.position.y = .285; plate.add(top);
      var ringM = new T.MeshStandardMaterial({ color: H.C("#3a3e42"), roughness: .5, emissive: new T.Color(0, 0, 0) });
      [.35, .62, .88].forEach(function (r) { var q = new T.Mesh(new T.TorusGeometry(r, .025, 8, 64), ringM); q.rotation.x = -Math.PI / 2; q.position.y = .312; plate.add(q); });
      var knob = new T.Mesh(new T.CylinderGeometry(.1, .1, .08, 24), new T.MeshStandardMaterial({ color: H.C("#41464b"), roughness: .4 })); knob.rotation.x = Math.PI / 2; knob.position.set(0, .13, 1.42); plate.add(knob);
      H.shadow(S, 3.8);
      var RB = .95, HB = 1.45, bk = H.beaker(S, RB, HB, Y0), W = bk.W, IN = RB - W - .006;
      /* су */
      var wM = new T.MeshPhysicalMaterial({ color: H.C("#bfe0f1"), roughness: .05, transparent: true, opacity: .5, envMapIntensity: .9, depthWrite: false, side: T.DoubleSide });
      var water = new T.Mesh(new T.CylinderGeometry(IN, IN - .06, 1, 64), wM); water.renderOrder = 2; S.add(water);
      var sM = new T.MeshPhysicalMaterial({ color: H.C("#d8eef8"), roughness: .02, transparent: true, opacity: .55, envMapIntensity: 2, depthWrite: false });
      var surf = new T.Mesh(new T.CircleGeometry(IN, 64), sM); surf.rotation.x = -Math.PI / 2; surf.renderOrder = 3; S.add(surf);
      /* мұз кесектері */
      var iceM = new T.MeshPhysicalMaterial({ color: H.C("#d6ecf6"), roughness: .22, transparent: true, opacity: .88, envMapIntensity: 1.5, clearcoat: 1, clearcoatRoughness: .1, depthWrite: true });
      var cubes = [[-.32, .08, .2, .3], [.3, .12, -.18, -.5], [.02, .36, .05, .9], [-.1, .1, -.38, .2], [.36, .37, .22, -.2]].map(function (q, i) {
        var g = new T.BoxGeometry(.44, .4, .44, 3, 3, 3), pa = g.attributes.position; for (var k = 0; k < pa.count; k++) { var x = pa.getX(k), y = pa.getY(k), z = pa.getZ(k), f = .93 + .07 * Math.cos(x * 9 + y * 7 + i) * Math.cos(z * 8); pa.setXYZ(k, x * f, y * f, z * f); } g.computeVertexNormals();
        var m = new T.Mesh(g, iceM); m.userData.q = q; m.rotation.set(.1 * i, q[3], .07 * i); m.renderOrder = 1; S.add(m); return m; });
      /* термометр */
      var th = new T.Group(); th.position.set(.55, Y0 + .1, .3); th.rotation.z = -.16; S.add(th);
      var tg = new T.Mesh(new T.CylinderGeometry(.045, .045, 1.95, 20), H.glass(.32)); tg.position.y = 1; tg.renderOrder = 6; th.add(tg);
      var bulb = new T.Mesh(new T.SphereGeometry(.07, 20, 14), new T.MeshStandardMaterial({ color: H.C("#c62828"), roughness: .3 })); bulb.position.y = .06; th.add(bulb);
      var col = new T.Mesh(new T.CylinderGeometry(.018, .018, 1, 12), new T.MeshStandardMaterial({ color: H.C("#d32f2f"), roughness: .3 })); th.add(col);
      for (var k = 0; k <= 11; k++) { var tk = new T.Mesh(new T.BoxGeometry(k % 5 === 1 ? .07 : .045, .006, .006), new T.MeshBasicMaterial({ color: 0x333333 })); tk.position.set(.05, .3 + k * .14, .03); th.add(tk); }
      /* көпіршіктер мен бу */
      var bubM = new T.MeshPhysicalMaterial({ color: 0xffffff, roughness: .05, transparent: true, opacity: .55, envMapIntensity: 2, depthWrite: false });
      var bubs = []; for (var b = 0; b < 46; b++) { var bm = new T.Mesh(new T.SphereGeometry(1, 12, 8), bubM); bm.userData = { a: Math.random() * 6.28, r: Math.sqrt(Math.random()) * (IN - .12), y: Math.random(), s: .02 + Math.random() * .035, v: .5 + Math.random() * .7 }; bm.visible = false; bm.renderOrder = 3; S.add(bm); bubs.push(bm); }
      var stT = H.tex(64, 64, function (g) { var q = g.createRadialGradient(32, 32, 2, 32, 32, 32); q.addColorStop(0, "rgba(255,255,255,.75)"); q.addColorStop(1, "rgba(255,255,255,0)"); g.fillStyle = q; g.fillRect(0, 0, 64, 64); });
      var steam = []; for (var s2 = 0; s2 < 22; s2++) { var sp = new T.Sprite(new T.SpriteMaterial({ map: stT, transparent: true, depthWrite: false, opacity: 0, color: H.C("#e9eef2") })); sp.userData = { a: Math.random() * 6.28, r: Math.random() * .5, t: Math.random(), v: .25 + Math.random() * .3 }; sp.renderOrder = 8; S.add(sp); steam.push(sp); }
      var L1 = H.label(st, "мұз"), L2 = H.label(st, "су"), L3 = H.label(st, "термометр"), L4 = H.label(st, "су буы");
      /* ---- бөлшектер ---- */
      var N = 36, mols = [], lat = [], liq = [], gas = [];
      function h2o() { var g = new T.Group(), o = H.ball("#d8433a", .17, 0, .3), h1 = H.ball("#f4f4f4", .1, 0, .3), h2 = h1.clone(), A = 104.5 / 2 * Math.PI / 180; h1.position.set(Math.sin(A) * .2, Math.cos(A) * .2, 0); h2.position.set(-Math.sin(A) * .2, Math.cos(A) * .2, 0); g.add(o, h1, h2); return g; }
      var boxM = new T.LineBasicMaterial({ color: 0x9aa7b4, transparent: true, opacity: .5 }), box = new T.LineSegments(new T.EdgesGeometry(new T.BoxGeometry(3.8, 3.0, 2.2)), boxM); box.position.y = 1.5; P.add(box);
      for (var i = 0; i < N; i++) {
        var ix = i % 6, iy = Math.floor(i / 12), iz = Math.floor(i / 6) % 2;
        lat.push(new T.Vector3((ix - 2.5) * .5 + (iy % 2) * .12, .3 + iy * .5, (iz - .5) * .55 + (ix % 2) * .06));
        liq.push(new T.Vector3((Math.random() - .5) * 3.2, .25 + Math.random() * 1.05, (Math.random() - .5) * 1.7));
        gas.push({ p: new T.Vector3((Math.random() - .5) * 3.3, .4 + Math.random() * 2.7, (Math.random() - .5) * 1.8), v: new T.Vector3(Math.random() - .5, Math.random() - .5, Math.random() - .5).normalize().multiplyScalar(1.4) });
        var m = h2o(); m.rotation.set(i * 1.3 % 3, i * 2.1 % 3, 0); if (iy % 2) m.rotation.y += Math.PI / 2; m.position.copy(lat[i]); m.userData = { o: Math.random(), w: Math.random() * 6.28, r0: m.rotation.clone() }; P.add(m); mols.push(m);
      }
      var tmp = new T.Vector3();
      /* ---- күй ---- */
      function temp(p) { return p < 10 ? -10 + p : p < 45 ? 0 : p < 80 ? (p - 45) / 35 * 100 : 100; }
      function melt(p) { return H.ease((p - 10) / 35); }
      function boil(p) { return p < 80 ? 0 : (p - 80) / 20; }
      function nf(x) { return (Math.round(x) + "").replace("-", "−"); }
      function text() {
        var t = temp(p), m = melt(p), b = boil(p);
        out.textContent = nf(t) + " °C";
        var s = mode ? (m === 0 ? "<b>Мұз.</b> Су молекулалары тұрақты торда орналасқан, тек орнында тербеледі." : m < 1 ? "<b>Балқу.</b> Тордан босаған молекулалар бір-бірінің үстімен сырғып қозғала бастайды." : b === 0 ? "<b>Сұйық су.</b> Молекулалар бір-біріне жақын, бірақ еркін қозғалады. Температура артқан сайын олар тезірек қозғалады." : "<b>Қайнау.</b> Ең жылдам молекулалар судан ұшып шығып, бір-бірінен алыс орналасады — бұл су буы.") + " Барлық күйде молекула өзгермейді — бәрі H₂O."
          : (m === 0 ? "<b>" + nf(t) + " °C.</b> Стақанда мұз кесектері тұр. Плитаны қосу үшін жүгірткіні жылжытыңыз." : m < 1 ? "<b>0 °C.</b> Мұз ериді. Мұз толық еріп біткенше температура 0 °C-та тұрады." : b === 0 ? "<b>" + nf(t) + " °C.</b> Мұз түгел еріп, су пайда болды. Енді судың температурасы көтеріледі." : "<b>100 °C.</b> Су қайнайды: ішінде бу көпіршіктері пайда болып, су буға айналады. Қайнау кезінде температура 100 °C-та тұрады.") + " Мұз, су және бу — бір ғана зат, H₂O: жаңа зат түзілмеді, сондықтан бұл <b>физикалық құбылыс</b>.";
        cap.innerHTML = s;
      }
      rg.addEventListener("input", function () { p = +rg.value; text(); });
      [].forEach.call(el.querySelectorAll("[data-m]"), function (b) { b.addEventListener("click", function () { mode = +b.getAttribute("data-m"); [].forEach.call(el.querySelectorAll("[data-m]"), function (x) { x.classList.toggle("on", x === b); }); [L1, L2, L3, L4].forEach(function (l) { l.style.display = mode ? "none" : ""; }); text(); }); });
      text();
      var api = {
        az: .3, el: .3, labels: [{ el: L1 }, { el: L2 }, { el: L3, v: new T.Vector3(.85, Y0 + 1.75, .3) }, { el: L4 }],
        view: function () { return mode ? { scene: P, d: 8.6, ty: 1.45 } : { scene: S, d: 7.4, ty: Y0 + .95 }; },
        tick: function (dt, t) {
          var m = melt(p), b = boil(p), tc = temp(p), lvl = .06 + m * .62 - b * .1;
          /* макро */
          var wl = Math.max(.001, lvl - W); water.scale.y = wl; water.position.y = Y0 + W + wl / 2; water.visible = m > .01; surf.visible = m > .01; surf.position.y = Y0 + W + wl + .001;
          var wob = b > 0 ? Math.sin(t * 14) * .006 * b : 0; surf.position.y += wob;
          cubes.forEach(function (c, i) { var q = c.userData.q, sc = Math.max(0, 1 - m * (1.05 + i * .08)); c.visible = sc > .02; c.scale.setScalar(Math.max(.02, sc)); var floatY = Y0 + W + Math.max(.2 * sc, wl - .12 * sc); c.position.set(q[0], Math.max(Y0 + W + .2 * sc + q[1] * (1 - m), floatY), q[2]); });
          var heat = Math.min(1, p / 45 + .15) * (p > 0 ? 1 : 0); ringM.emissive.setRGB(heat * .9, heat * .14, heat * .02);
          var ty = .3 + (tc + 10) / 110 * 1.54; col.scale.y = ty; col.position.y = .1 + ty / 2;
          bubs.forEach(function (q) { var u = q.userData; q.visible = b > 0 && u.v < .45 + b * .9; if (!q.visible) return; u.y += dt * u.v * (.4 + b); if (u.y > 1) { u.y = 0; u.a = Math.random() * 6.28; } q.position.set(Math.cos(u.a) * u.r, Y0 + W + .04 + u.y * (wl - .06), Math.sin(u.a) * u.r); q.scale.setScalar(u.s * (.6 + u.y)); });
          steam.forEach(function (q) { var u = q.userData; u.t += dt * u.v; if (u.t > 1) { u.t = 0; u.a = Math.random() * 6.28; u.r = Math.random() * .5; } var ss = .35 + u.t * .9; q.scale.set(ss, ss, 1); q.position.set(Math.cos(u.a) * u.r + u.t * .2, Y0 + W + wl + .1 + u.t * 1.6, Math.sin(u.a) * u.r); q.material.opacity = b * .55 * Math.sin(u.t * Math.PI) * (tc > 60 ? 1 : 0); });
          api.labels[0].v = cubes[2].position.clone().add(new T.Vector3(-.55, .1, 0)); L1.style.opacity = m < .9 ? 1 : 0;
          api.labels[1].v = new T.Vector3(-.55, Y0 + W + Math.max(.05, wl * .45), .55); L2.style.opacity = m > .25 ? 1 : 0;
          api.labels[3].v = new T.Vector3(-.4, Y0 + HB + .7, 0); L4.style.opacity = b > .15 ? 1 : 0;
          /* бөлшектер */
          if (mode) {
            var kin = .25 + Math.max(0, tc) / 100 * .75;
            mols.forEach(function (q, i) {
              var u = q.userData, isGas = b * .85 > u.o, isLiq = m > u.o * .97 && !isGas, tgt;
              if (isGas) { var g = gas[i]; g.p.addScaledVector(g.v, dt * 1.2); ["x", "y", "z"].forEach(function (ax, k) { var lim = [1.7, 0, .95][k]; if (ax === "y") { if (g.p.y < .3 || g.p.y > 3.0) g.v.y *= -1; g.p.y = Math.max(.3, Math.min(3.0, g.p.y)); } else if (Math.abs(g.p[ax]) > lim) { g.v[ax] *= -1; g.p[ax] = Math.sign(g.p[ax]) * lim; } }); tgt = g.p; }
              else if (isLiq) { var l = liq[i]; tmp.set(l.x + Math.sin(t * 1.3 * kin * 2 + u.w) * .25, l.y + Math.cos(t * 1.1 * kin * 2 + u.w * 2) * .12, l.z + Math.sin(t * .9 + u.w * 3) * .15); tgt = tmp; }
              else { tmp.copy(lat[i]); tmp.x += Math.sin(t * 9 + u.w) * .025 * kin * 2; tmp.y += Math.cos(t * 11 + u.w) * .025 * kin * 2; tgt = tmp; }
              q.position.lerp(tgt, Math.min(1, dt * (isGas ? 9 : 3.5)));
              if (isGas || isLiq) { q.rotation.x += dt * (isGas ? 2 : .8) * (u.o + .3); q.rotation.y += dt * (isGas ? 1.6 : .6); } else q.rotation.copy(u.r0);
            });
          }
        }
      };
      return api;
    }
  };

  var st = document.createElement("style");
  st.textContent = ".t3-fig{margin:0}.t3-st{position:relative;aspect-ratio:4/3.3;touch-action:pan-y;cursor:grab;background:var(--surface)}.t3-st.drag{cursor:grabbing}.t3-st canvas{display:block;width:100%;height:100%}"
    + ".t3-wait{position:absolute;inset:0;display:grid;place-items:center;color:var(--ink2);font-size:14px}"
    + ".t3-hint{position:absolute;right:10px;bottom:6px;font-size:12px;color:var(--ink2);opacity:.8;pointer-events:none}"
    + ".t3-lb{position:absolute;transform:translate(-50%,-50%);font-size:12.5px;color:var(--ink2);white-space:nowrap;pointer-events:none;background:color-mix(in srgb,var(--surface) 80%,transparent);padding:1px 6px;border-radius:5px;transition:opacity .3s}"
    + ".t3-ctl{display:flex;flex-wrap:wrap;gap:8px;align-items:center;padding:10px 12px;border-top:1px solid var(--line)}.t3-ctl button{min-height:38px;padding:0 12px;border-radius:8px;border:1px solid var(--line);background:var(--surface);color:var(--ink);font:500 14px var(--f-read,inherit);cursor:pointer}.t3-ctl button.on{border-color:var(--pa);background:var(--pa-soft);color:var(--pa);font-weight:600}.t3-ctl button:focus-visible{outline:2px solid var(--pa);outline-offset:2px}"
    + ".t3-rg{display:flex;align-items:center;gap:10px;flex:1 1 100%;font-size:14px;color:var(--ink2)}.t3-rg input{flex:1;min-width:100px;accent-color:var(--pa);background:none;border:0;padding:0;height:auto;box-shadow:none}.t3-rg input[type=range]{background:linear-gradient(var(--ink2),var(--ink2)) center/100% 3px no-repeat!important;border:0!important;box-shadow:none!important;padding:0!important;height:24px!important;min-height:0!important}.t3-rg output{font-weight:600;color:var(--ink);min-width:62px;text-align:right}"
    + ".t3-cap{margin:0;padding:10px 14px;border-top:1px solid var(--line);font-size:14.5px;line-height:1.5}.t3-cap b{color:var(--pa)}";
  document.head.appendChild(st);
})();
/* TB3D-END */