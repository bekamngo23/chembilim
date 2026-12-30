/* LECT3D-BEGIN */
/* chembilim · V304: лекция слайдтарына арналған 3D титрлеу қондырғысы мен ыдыстар (өз геометриямыз, 1 бірлік = 1 см).
   window.CHB_LECT3D(host, {mode:"setup"|"ware", onpick}) → {set(o), focus(k), snap(w,h), stop()}. three.js тек сұралғанда жүктеледі. */
(function () {
  if (window.CHB_LECT3D) return;
  var calm = function () { return matchMedia("(prefers-reduced-motion:reduce)").matches || document.documentElement.classList.contains("look-calm"); };
  window.CHB_LECT3D = function (host, opt) {
    var dead = false, api = { set: function (o) { Object.assign(P, o); }, focus: function (k) { foc = k || ""; }, stop: function () { dead = true; }, snap: function () { return ""; }, ready: false };
    var P = { v: 0, vmax: 25, color: "#8fc3dc", tint: 0, flow: 0, spin: 1 }, foc = "";
    opt = opt || {}; host.innerHTML = '<div class="lc-w8">3D жүктелуде…</div>';
    if (CHB3.need) CHB3.need();
    CHB3.on(function () { if (dead) return; try { run(window.THREE); } catch (e) { host.innerHTML = '<div class="lc-w8">Бұл құрылғыда 3D ашылмады. Түсіндірме мәтінде берілген.</div>'; } });

    function run(T) {
      var cv = document.createElement("canvas"); host.innerHTML = ""; host.appendChild(cv); cv.setAttribute("role", "img"); cv.setAttribute("aria-label", opt.mode === "ware" ? "Титрлеу ыдыстарының 3D үлгісі" : "Титрлеу қондырғысының 3D үлгісі");
      var R = new T.WebGLRenderer({ canvas: cv, antialias: true, alpha: true, preserveDrawingBuffer: !!opt.snap, powerPreference: "high-performance" });
      R.outputColorSpace = T.SRGBColorSpace; R.toneMapping = T.NeutralToneMapping || T.ACESFilmicToneMapping; R.shadowMap.enabled = true; R.shadowMap.type = T.PCFSoftShadowMap;
      var S = new T.Scene(), cam = new T.PerspectiveCamera(24, 1, 1, 600), G = new T.Group(); S.add(G);
      function C(h) { return new T.Color(h).convertSRGBToLinear(); }
      /* студия жарығы: үлкен ақ тақталар шыныда таза жолақ болып шағылысады */
      (function () {
        var e = new T.Scene(); e.add(new T.Mesh(new T.SphereGeometry(40, 24, 16), new T.MeshBasicMaterial({ color: C("#aebccb"), side: T.BackSide })));
        function p(w, h, x, y, z, k) { var m = new T.Mesh(new T.PlaneGeometry(w, h), new T.MeshBasicMaterial({ color: new T.Color(k, k, k * 1.02), side: T.DoubleSide })); m.position.set(x, y, z); m.lookAt(0, 0, 0); e.add(m); }
        p(10, 26, -20, 6, 12, 5); p(5, 26, 22, 4, 8, 3); p(26, 12, 0, 26, 0, 3.4); p(30, 6, 0, -20, 6, .6); p(3, 24, 6, 4, -24, 3);
        var pm = new T.PMREMGenerator(R); S.environment = pm.fromScene(e, .02).texture; pm.dispose();
      })();
      var sun = new T.DirectionalLight(0xffffff, 1.7); sun.position.set(-24, 62, 40); sun.castShadow = true; sun.shadow.mapSize.set(1024, 1024); sun.shadow.radius = 6; sun.shadow.bias = -.0008; sun.shadow.normalBias = .05;
      var sc = sun.shadow.camera; sc.left = -34; sc.right = 34; sc.top = 40; sc.bottom = -34; sc.near = 1; sc.far = 160; S.add(sun, new T.HemisphereLight(0xffffff, C("#8d99a6"), .5));

      /* ---- материалдар: шынының денесі мөлдір, шеті мен жарқылы көрінеді ---- */
      var bgc = (getComputedStyle(host).color.match(/[\d.]+/g) || [0, 0, 0]).map(Number), EDGE = bgc[0] + bgc[1] + bgc[2] > 380 && !opt.snap ? ".50,.64,.72" : ".09,.17,.22";
      function glass(base) {
        var m = new T.MeshPhysicalMaterial({ color: C("#0a1013"), roughness: .03, metalness: 0, envMapIntensity: 1.15, transparent: true, depthWrite: false, side: T.DoubleSide, specularIntensity: 1 });
        m.onBeforeCompile = function (s) { s.fragmentShader = s.fragmentShader.replace("#include <opaque_fragment>", "#include <opaque_fragment>\n float fr=pow(1.0-abs(dot(normalize(normal),normalize(vViewPosition))),1.8); float sp=clamp(dot(outgoingLight,vec3(.333))*1.3-.12,0.,1.); gl_FragColor.rgb=mix(gl_FragColor.rgb,vec3(" + EDGE + "),fr*.8); gl_FragColor.a=max(mix(" + (base || .045).toFixed(3) + ",.86,fr),sp*.9);"); };
        return m;
      }
      function std(c, r, m) { return new T.MeshStandardMaterial({ color: C(c), roughness: r, metalness: m || 0 }); }
      var M = { glass: glass(), steel: std("#c4ccd3", .28, 1), iron: std("#46525d", .5, .35), white: std("#f1f3f4", .42), dark: std("#2c3640", .5), ptfe: std("#fbfbfa", .35), teal: std("#0f766e", .45) };
      function liq(c, o) { return new T.MeshPhysicalMaterial({ color: C(c), roughness: .2, transparent: true, opacity: o, envMapIntensity: .35, side: T.DoubleSide, depthWrite: false }); }
      function mesh(g, m, x, y, z, sh) { var k = new T.Mesh(g, m); k.position.set(x || 0, y || 0, z || 0); if (sh !== 0) { k.castShadow = m !== M.glass; k.receiveShadow = m !== M.glass; } if (m === M.glass) k.renderOrder = 5; return k; }
      function cyl(r, h, m, x, y, z, r2) { return mesh(new T.CylinderGeometry(r2 == null ? r : r2, r, h, 40), m, x, y + h / 2, z); }
      function smooth(p, n) { var c = new T.CatmullRomCurve3(p.map(function (q) { return new T.Vector3(q[0], q[1], 0); }), false, "centripetal"); return c.getPoints(n || 90).map(function (v) { return new T.Vector2(Math.max(0, v.x), v.y); }); }
      function lathe(p, m, n) { return mesh(new T.LatheGeometry(p, n || 72), m); }
      function slab(w, h, d, r, m) { var s = new T.Shape(), a = w / 2 - r, b = d / 2 - r; s.absarc(a, b, r, 0, Math.PI / 2); s.absarc(-a, b, r, Math.PI / 2, Math.PI); s.absarc(-a, -b, r, Math.PI, Math.PI * 1.5); s.absarc(a, -b, r, Math.PI * 1.5, Math.PI * 2); var g = new T.ExtrudeGeometry(s, { depth: h - .3, bevelEnabled: true, bevelSize: .15, bevelThickness: .15, bevelSegments: 4, curveSegments: 14 }); g.rotateX(-Math.PI / 2); g.translate(0, .15, 0); return mesh(g, m); }
      function rod(a, b, r, m) { var v = new T.Vector3().subVectors(b, a), k = mesh(new T.CylinderGeometry(r, r, v.length(), 20), m); k.position.copy(a).addScaledVector(v, .5); k.quaternion.setFromUnitVectors(new T.Vector3(0, 1, 0), v.normalize()); return k; }
      function V(x, y, z) { return new T.Vector3(x, y, z); }

      var floor = new T.Mesh(new T.PlaneGeometry(200, 200), new T.ShadowMaterial({ opacity: .26 })); floor.rotation.x = -Math.PI / 2; floor.receiveShadow = true; G.add(floor);

      /* ---- бюретка: 25 мл, 0 жоғарыда ---- */
      var L = 26;
      function scaleTex() {
        var c = document.createElement("canvas"); c.width = 256; c.height = 2048; var x = c.getContext("2d"); x.fillStyle = "#16324a"; x.font = "600 46px system-ui,sans-serif"; x.textAlign = "left"; x.textBaseline = "middle";
        for (var i = 0; i <= 250; i++) { var y = 30 + i / 250 * 1988, w = i % 10 === 0 ? 120 : i % 5 === 0 ? 84 : 52; x.fillRect(18, y - (i % 10 ? 1.1 : 2), w, i % 10 ? 2.2 : 4); if (i % 10 === 0) x.fillText(String(i / 10), 152, y); }
        var t = new T.CanvasTexture(c); t.colorSpace = T.SRGBColorSpace; t.anisotropy = 8; return t;
      }
      function burette(x, y0) {
        var g = new T.Group(); g.position.set(x, y0, 0);
        g.add(lathe(smooth([[.09, -3.6], [.2, -2.4], [.3, -1.2], [.32, -.2]], 30), M.glass, 40));
        var tap = cyl(.62, 1.9, M.glass, 0, 0, 0); tap.rotation.z = Math.PI / 2; tap.position.set(0, .3, 0); g.add(tap);
        var key = new T.Group(); key.position.set(0, .3, 0); var kb = cyl(.42, 2.7, M.ptfe, 0, 0, 0); kb.rotation.x = Math.PI / 2; kb.position.set(0, 0, 0); key.add(kb); var h = slab(3.1, .6, .8, .38, M.teal); h.rotation.x = Math.PI / 2; h.position.set(0, 0, 1.1); key.add(h); g.add(key); g.key = key;
        g.add(lathe(smooth([[.34, .7], [.45, 1.4], [.74, 2.4], [.78, 3.2]], 24).concat([new T.Vector2(.78, L + 5.2), new T.Vector2(.9, L + 5.5)]), M.glass, 48));
        var fl = new T.Mesh(new T.CylinderGeometry(.66, .66, 1, 36, 1, false), liq("#8cc0da", .5)); fl.renderOrder = 2; g.add(fl);
        var lo = mesh(new T.LatheGeometry([[.05, -3.5], [.17, -2.3], [.26, -1], [.28, .6], [.4, 1.4], [.66, 2.5]].map(function (q) { return new T.Vector2(q[0], q[1]); }), 30), liq("#8cc0da", .5)); lo.renderOrder = 2; g.add(lo);
        var men = new T.Mesh(new T.TorusGeometry(.6, .06, 10, 40), std("#5c8296", .3)); men.rotation.x = Math.PI / 2; g.add(men);
        var sm = new T.Mesh(new T.CylinderGeometry(.8, .8, L * 2048 / 1988, 40, 1, true, -.62, 1.5), new T.MeshBasicMaterial({ map: scaleTex(), transparent: true, depthWrite: false, toneMapped: false })); sm.position.y = 3.6 + L / 2; sm.renderOrder = 7; g.add(sm);
        g.level = function (v) { var top = 3.6 + L * (1 - Math.min(1, v / 25)), h = top - 2.5; fl.scale.y = h; fl.position.y = 2.5 + h / 2; men.position.y = top; }; g.level(0); g.scale.set(1.45, 1, 1.45); return g;
      }
      /* ---- штатив ---- */
      function stand(x, z, H) { var g = new T.Group(); g.position.set(x, 0, z); g.add(slab(9, 1, 15, 1, M.iron)); g.children[0].position.z = 3; g.add(cyl(.42, H, M.steel, 0, 1, 0)); var c = new T.Mesh(new T.SphereGeometry(.43, 24, 12), M.steel); c.position.y = H + 1; g.add(c); return g; }
      function clamp(x0, z0, x1, y, r) {
        var g = new T.Group(), s = Math.sign(x1 - x0); g.add(mesh(new T.BoxGeometry(1.7, 1.7, 1.7), M.iron, x0, y, z0)); g.add(rod(V(x0, y, z0), V(x1 - s * (r + .6), y, 0), .24, M.steel)); var k = cyl(.3, 1.6, M.dark, 0, 0, 0); k.rotation.x = Math.PI / 2; k.position.set(x0, y, z0 + 1.6); g.add(k);
        [1, -1].forEach(function (q) { var a = new T.Mesh(new T.TorusGeometry(r + .12, .2, 12, 26, Math.PI * .8), M.dark); a.rotation.x = Math.PI / 2; a.rotation.z = (s > 0 ? Math.PI : 0) + (q > 0 ? 0 : -Math.PI * .8); a.position.set(x1, y + (q > 0 ? .12 : -.12), 0); a.castShadow = true; g.add(a); }); return g;
      }
      /* ---- конус колбасы ---- */
      var CON = [[0, 0], [3.7, 0], [4.15, .12], [4.3, .55], [4.1, 1.3], [3.2, 3.9], [2.2, 6.7], [1.62, 8.4], [1.45, 9.3], [1.45, 11.2], [1.62, 11.6], [1.75, 11.7]];
      function rCon(y) { for (var i = 3; i < CON.length; i++) if (CON[i][1] >= y) { var a = CON[i - 1], b = CON[i]; return a[0] + (b[0] - a[0]) * (y - a[1]) / (b[1] - a[1]); } return 1.4; }
      function conical(x, y0) {
        var g = new T.Group(); g.position.set(x, y0, 0); g.add(lathe([new T.Vector2(0, 0), new T.Vector2(3.6, 0)].concat(smooth(CON.slice(1), 90)), M.glass, 84));
        var ml = liq("#b4d6e6", .5), lm = null, top = null; g.mat = ml; g.h = 0;
        g.fill = function (h) {
          if (Math.abs(h - g.h) < .015) return; g.h = h; if (lm) { g.remove(lm, top); lm.geometry.dispose(); top.geometry.dispose(); }
          var p = [new T.Vector2(0, .34), new T.Vector2(3.6, .34)]; for (var i = 1; i <= 16; i++) { var y = .34 + (h - .34) * i / 16; p.push(new T.Vector2(Math.max(.1, rCon(Math.max(.5, y)) - .16 - (y < .5 ? (.5 - y) * .7 : 0)), y)); }
          lm = new T.Mesh(new T.LatheGeometry(p, 60), ml); lm.renderOrder = 1; top = new T.Mesh(new T.CircleGeometry(p[p.length - 1].x, 60), ml); top.rotation.x = -Math.PI / 2; top.position.y = h; top.renderOrder = 2; g.add(lm, top);
        }; return g;
      }
      var bur, flask, drops = [], jet, bar, blush, focus = {}, tipY = 0;
      function material(o) { flask.mat.color.copy(o); }

      if (opt.mode !== "ware") {
        /* магнитті араластырғыш + колба + штатив */
        var st = new T.Group(); st.add(slab(12, 3, 13, 1.1, M.white)); var pl = cyl(4.9, .28, std("#dfe4e7", .25), 0, 3, 0); st.add(pl); var kn = cyl(.85, .7, M.dark, 0, 0, 0); kn.rotation.x = Math.PI / 2; kn.position.set(3.4, 1.5, 6.7); st.add(kn); var led = new T.Mesh(new T.SphereGeometry(.2, 16, 10), new T.MeshBasicMaterial({ color: C("#22c55e") })); led.position.set(-3.6, 1.5, 6.62); st.add(led); G.add(st);
        flask = conical(0, 3.3); flask.fill(3); G.add(flask);
        bar = mesh(new T.CapsuleGeometry(.28, 1.9, 6, 16), M.ptfe, 0, .5, 0); bar.rotation.z = Math.PI / 2; var bg = new T.Group(); bg.add(bar); flask.add(bg); bar = bg;
        bur = burette(0, 18.6); G.add(bur); tipY = 15; G.add(stand(-9, -3, 50)); G.add(clamp(-9, -3, 0, 27, 1.16), clamp(-9, -3, 0, 42, 1.16));
        for (var i = 0; i < 4; i++) { var d = new T.Mesh(new T.SphereGeometry(.2, 18, 14), liq("#bfe0f0", .9)); d.scale.y = 1.3; d.visible = false; d.renderOrder = 4; G.add(d); drops.push({ m: d, y: 0, v: 0 }); }
        jet = new T.Mesh(new T.CylinderGeometry(.09, .13, 1, 14), liq("#bfe0f0", .85)); jet.visible = false; jet.renderOrder = 4; G.add(jet);
        var bt = document.createElement("canvas"); bt.width = bt.height = 64; var bx = bt.getContext("2d"), gr = bx.createRadialGradient(32, 32, 2, 32, 32, 31); gr.addColorStop(0, "rgba(255,255,255,1)"); gr.addColorStop(1, "rgba(255,255,255,0)"); bx.fillStyle = gr; bx.fillRect(0, 0, 64, 64);
        blush = new T.Mesh(new T.PlaneGeometry(3.4, 3.4), new T.MeshBasicMaterial({ map: new T.CanvasTexture(bt), color: C("#d81b83"), transparent: true, opacity: 0, depthWrite: false })); blush.rotation.x = -Math.PI / 2; blush.renderOrder = 3; G.add(blush);
        focus[""] = [-3, 25.6, 53, 27]; focus.flask = [0, 11, 23, 20]; focus.read = [0, 38, 13, 10];
      } else {
        G.add(stand(-9.5, -4, 50)); bur = burette(-16, 12); G.add(bur); G.add(clamp(-9.5, -4, -16, 21, 1.16), clamp(-9.5, -4, -16, 37, 1.16));
        /* Мор тамшуыры: кеңейген бөлігі мен бір белгісі бар */
        var pi = new T.Group(); pi.position.set(-3, 7, 0); pi.add(lathe(smooth([[.07, 0], [.14, 1.4], [.32, 3.4], [.34, 11]], 40).concat(smooth([[.34, 11.2], [.7, 12.2], [1.05, 13.6], [1.05, 19], [.7, 20.4], [.34, 21.4]], 50), [new T.Vector2(.34, 36), new T.Vector2(.36, 36.3)]), M.glass, 44));
        var pl2 = lathe(smooth([[.04, .1], [.1, 1.5], [.25, 3.5], [.27, 11.2], [.62, 12.4], [.95, 13.8], [.95, 18.8], [.62, 20.2], [.26, 21.6], [.26, 28]], 70), liq("#8cc0da", .5), 40); pl2.renderOrder = 2; pi.add(pl2); var rg = new T.Mesh(new T.TorusGeometry(.36, .05, 10, 40), std("#16324a", .5)); rg.rotation.x = Math.PI / 2; rg.position.y = 28; pi.add(rg); G.add(pi, clamp(-9.5, -4, -3, 32.5, .36), clamp(-9.5, -4, -3, 16, .36));
        /* өлшеуіш колба: 100 мл, мойнында бір белгі */
        var vf = new T.Group(); vf.position.set(8, 0, 0); vf.add(lathe([new T.Vector2(0, .25), new T.Vector2(2, .1)].concat(smooth([[2, .1], [2.8, .15], [3.25, 1.2], [3.3, 2.6], [2.8, 4.7], [1.5, 6.7], [.85, 8], [.72, 9.2], [.72, 16.2], [.95, 16.7]], 110)), M.glass, 72));
        var vl = lathe([new T.Vector2(0, .4)].concat(smooth([[2.6, .4], [3.08, 1.3], [3.12, 2.6], [2.64, 4.6], [1.38, 6.6], [.72, 8], [.6, 9.2], [.6, 12.6]], 80), [new T.Vector2(0, 12.55)]), liq("#8cc0da", .5), 60); vl.renderOrder = 2; vf.add(vl); var r2 = new T.Mesh(new T.TorusGeometry(.75, .05, 10, 44), std("#16324a", .5)); r2.rotation.x = Math.PI / 2; r2.position.y = 12.6; vf.add(r2); vf.add(cyl(.62, 1.4, M.teal, 0, 16.2, 0, .7), cyl(1.05, .6, M.teal, 0, 17.5, 0)); G.add(vf);
        flask = conical(18.5, 0); flask.fill(2.6); G.add(flask);
        focus[""] = [1.5, 25, 54, 47]; focus.bur = [-15, 31, 34, 13]; focus.pip = [-3.2, 25, 40, 12]; focus.vol = [8, 9, 22, 13]; focus.con = [18.5, 6, 17, 13];
      }
      cam.near = 5;
      var cur = focus[foc] ? focus[foc].slice() : focus[""].slice(), yaw = opt.mode === "ware" ? .12 : .32, pit = .1, drag = null, W = 0, H = 0, t0 = performance.now(), col = C("#8fc3dc"), fv = 0, acc = 0, bl = 0;
      cv.style.touchAction = "pan-y"; cv.style.cursor = "grab";
      cv.addEventListener("pointerdown", function (e) { drag = [e.clientX, e.clientY, yaw, pit, 0]; cv.setPointerCapture(e.pointerId); });
      cv.addEventListener("pointermove", function (e) { if (!drag) return; yaw = drag[2] - (e.clientX - drag[0]) * .008; pit = Math.max(-.05, Math.min(.7, drag[3] + (e.clientY - drag[1]) * .004)); drag[4] = 1; });
      cv.addEventListener("pointerup", function () { drag = null; }); cv.addEventListener("pointercancel", function () { drag = null; });
      function size(w, h, pr) { R.setPixelRatio(pr); R.setSize(w, h, false); cam.aspect = w / h; }
      function fit() { var r = cv.getBoundingClientRect(), w = Math.round(r.width), h = Math.round(r.height); if (w < 4 || h < 4) return false; if (w !== W || h !== H) { W = w; H = h; size(w, h, Math.min(2, devicePixelRatio || 1)); } return true; }
      function look(f, y, p) { var th = Math.tan(cam.fov * Math.PI / 360), d = Math.max(f[2] / 2 / th, f[3] / 2 / th / cam.aspect) * 1.04; cam.position.set(f[0] + Math.sin(y) * Math.cos(p) * d, f[1] + Math.sin(p) * d, Math.cos(y) * Math.cos(p) * d); cam.lookAt(f[0], f[1], 0); cam.near = Math.max(1, d - 60); cam.far = d + 160; cam.updateProjectionMatrix(); }
      function state(dt, now) {
        if (opt.mode === "ware") return;
        fv += (P.v - fv) * Math.min(1, dt * 14); bur.level(fv); flask.fill(3 + fv * .05); col.lerp(C(P.color), Math.min(1, dt * 7)); material(col); flask.mat.opacity = .55 + .25 * P.tint;
        bur.key.rotation.z += ((P.flow > 0 ? Math.PI / 2 * Math.min(1, .45 + P.flow) : 0) - bur.key.rotation.z) * Math.min(1, dt * 9);
        if (P.spin) bar.rotation.y += dt * 11;
        var surf = 3.3 + flask.h; blush.position.y = surf + .04; bl = Math.max(0, bl - dt * 1.9); blush.material.opacity = bl * (P.tint > .5 ? 0 : (P.blush || 0));
        if (P.flow >= .9) { jet.visible = true; jet.scale.y = tipY - surf; jet.position.y = (tipY + surf) / 2; bl = 1; } else jet.visible = false;
        if (P.flow > 0 && P.flow < .9) { acc += dt * (P.flow > .3 ? 6 : 2); if (acc > 1) { acc = 0; drip(); } }
        drops.forEach(function (d) { if (!d.m.visible) return; d.v += 90 * dt; d.y -= d.v * dt; d.m.position.set(0, d.y, 0); if (d.y < surf) { d.m.visible = false; bl = 1; } });
      }
      function drip() { var d = drops.filter(function (q) { return !q.m.visible; })[0]; if (d) { d.y = tipY; d.v = 0; d.m.visible = true; d.m.position.set(0, tipY, 0); } }
      api.drip = drip;
      api.snap = function (w, h) { size(w, h, 1); W = 0; state(1, 0); look(focus[foc] || focus[""], yaw, pit); R.render(S, cam); return cv.toDataURL("image/png"); };
      var last = 0;
      function frame(now) {
        if (dead || !cv.isConnected) { if (dead || api._on) { R.dispose(); if (S.environment) S.environment.dispose(); S.traverse(function (o) { if (o.geometry) o.geometry.dispose(); if (o.material) { if (o.material.map) o.material.map.dispose(); o.material.dispose(); } }); if (R.forceContextLoss) R.forceContextLoss(); return; } }
        requestAnimationFrame(frame); if (document.hidden || opt.snap) { last = now; return; } var dt = Math.min(.05, (now - last) / 1000 || .016); last = now; if (!fit()) return; api._on = 1;
        state(dt, now); var f = focus[foc] || focus[""], k = calm() ? 1 : Math.min(1, dt * 5); cur = cur.map(function (v, i) { return v + (f[i] - v) * k; });
        look(cur, yaw + (calm() || drag ? 0 : Math.sin((now - t0) / 4200) * .13), pit); R.render(S, cam);
      }
      api.ready = true; if (opt.onready) opt.onready(api); requestAnimationFrame(frame);
    }
    return api;
  };
})();
/* LECT3D-END */