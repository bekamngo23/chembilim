/* ECO3D2-BEGIN */
/* chembilim · V285: «Гидросфера» модулінің 3D көріністері (vendor/eco3d.js қозғалтқышына қосылады).
   eco4 — карбонат тепе-теңдігі және pH, eco5 — көлдің эвтрофталу кезеңдері, eco6 — ақаба су тазалау станциясы.
   Макеттер масштабсыз; eco4 үлестері K₁, K₂ бойынша есептеледі (тұщы су, 25 °C). */
(function boot(n) {
  "use strict";
  if (window.CHB_ECO3D2) return;
  if (!window.CHB_ECO3D || !CHB_ECO3D.u) { if ((n || 0) < 400) setTimeout(function () { boot((n || 0) + 1); }, 50); return; }
  window.CHB_ECO3D2 = 1;
  var K = CHB_ECO3D.kinds, all = CHB_ECO3D.u.all, press = CHB_ECO3D.u.press, rnd = CHB_ECO3D.u.rnd, sm = CHB_ECO3D.u.sm;
  function lerp(a, b, k) { return a + (b - a) * k; }

  /* ================= 4. Карбонат тепе-теңдігі ================= */
  var K1 = Math.pow(10, -6.35), K2 = Math.pow(10, -10.33);
  function alpha(ph) { var h = Math.pow(10, -ph), d = h * h + K1 * h + K1 * K2; return [h * h / d, K1 * h / d, K1 * K2 / d]; }
  window.CHB_ECOALPHA = alpha;
  var SP = [["CO₂ (ерг.)", "#d98a2b"], ["HCO₃⁻", "#2f86ad"], ["CO₃²⁻", "#7a5ea8"]];
  function pct(x) { x *= 100; return x < .1 ? "< 0,1 %" : x.toFixed(1).replace(".", ",") + " %"; }
  function phTx(p) {
    if (Math.abs(p - 6.35) < .03) return "<b>pH = pK₁.</b> Еріген CO₂ мен HCO₃⁻ мөлшері тең. Осы маңда су қышқыл мен сілтінің аз қоспасына ең төзімді.";
    if (Math.abs(p - 10.33) < .03) return "<b>pH = pK₂.</b> HCO₃⁻ мен CO₃²⁻ мөлшері тең. Кальций жеткілікті болса, CaCO₃ тұнады.";
    if (p < 6.35) return "<b>Қышқыл су.</b> Еріген CO₂ басым. Мұндай су әктасты ерітеді: CaCO₃ + CO₂ + H₂O → Ca²⁺ + 2HCO₃⁻.";
    if (p < 8.3) return "<b>Табиғи сулардың көбі осы аралықта.</b> Негізгі түрі — HCO₃⁻. Ол қышқылды да, сілтіні де байланыстырып, pH-ты тұрақты ұстайды.";
    if (p < 10.33) return "<b>Сілтілі су.</b> CO₃²⁻ үлесі өседі. Ca²⁺ жеткілікті болса, CaCO₃ тұнбаға түседі: көл түбіндегі әктас осылай түзіледі.";
    return "<b>Күшті сілтілі су.</b> CO₃²⁻ басым. Суды әкпен жұмсартқанда pH-ты осылай көтеріп, кальцийді CaCO₃ түрінде тұндырады.";
  }
  K.eco4 = {
    own: 1, cam: { az: -.35, ev: .2, asp: 1.42, d: 12.2, t: [0, -.2, 0] },
    html: '<label class="eco-rg"><span>Судың pH-ы <b></b></span><input type="range" min="4" max="12" step="0.1" value="7"></label><div class="eco-bt" role="group" aria-label="pH мәні">' + [[5.6, "жаңбыр"], [6.35, "pK₁"], [8.3, "HCO₃⁻ ең көп"], [10.33, "pK₂"]].map(function (q) { return '<button type="button" data-p="' + q[0] + '">' + String(q[0]).replace(".", ",") + " <small>" + q[1] + "</small></button>"; }).join("") + '</div><div class="eco-bars">' + SP.map(function (c) { return '<div><span>' + c[0] + '</span><i><u style="background:' + c[1] + '"></u></i><b></b></div>'; }).join("") + '</div><div class="eco-tx" aria-live="polite"><p></p></div>',
    ui: function (el, st) {
      st.p = 7; var r = el.querySelector("input"), o = el.querySelector(".eco-rg b"), bs = all(el, ".eco-bars div");
      function show() { var a = alpha(st.p); r.value = st.p; o.textContent = (+st.p).toFixed(st.p * 10 % 1 ? 2 : 1).replace(".", ","); press(el, "data-p", st.p); a.forEach(function (x, i) { bs[i].querySelector("u").style.width = x * 100 + "%"; bs[i].querySelector("b").textContent = pct(x); }); el.querySelector(".eco-tx p").innerHTML = phTx(st.p); if (st.set) st.set(); }
      r.addEventListener("input", function () { st.p = +r.value; show(); }); all(el, "[data-p]").forEach(function (b) { b.onclick = function () { st.p = +b.getAttribute("data-p"); show(); }; }); show();
    },
    scene: function (T, W, st) {
      var N = 24, C = W.C, add = W.add, S = W.S, i;
      var gl = new T.MeshPhysicalMaterial({ color: C("#dff1f8"), roughness: .05, transparent: true, opacity: .16, depthWrite: false, side: T.DoubleSide });
      [[0, 0, 1.31, 5.4, 3.3, .04], [0, 0, -1.31, 5.4, 3.3, .04]].forEach(function (q) { var m = add(new T.BoxGeometry(q[3], q[4], q[5]), gl, q[0], q[1], q[2]); m.castShadow = false; m.renderOrder = 9; });
      [-2.7, 2.7].forEach(function (x) { var m = add(new T.BoxGeometry(.04, 3.3, 2.66), gl, x, 0, 0); m.castShadow = false; m.renderOrder = 9; });
      add(new T.BoxGeometry(5.6, .12, 2.85), W.M("ground", { color: "#4d5a66", roughness: .5 }), 0, -1.72, 0);
      var wt = new T.MeshPhysicalMaterial({ color: C("#4aa6cb"), roughness: .1, transparent: true, opacity: .2, depthWrite: false }), wb = add(new T.BoxGeometry(5.3, 2.75, 2.56), wt, 0, -.25, 0); wb.castShadow = wb.receiveShadow = false; wb.renderOrder = 8;
      /* түбіндегі әктас және CaCO₃ тұнбасы */
      var rk = W.M("ground", { color: "#d9d2c0", flatShading: true, roughness: .95 }); for (i = 0; i < 26; i++) { var o = add(new T.IcosahedronGeometry(.2 + rnd(i, 1) * .2, 0), rk, -2.4 + rnd(i, 2) * 4.8, -1.6 + rnd(i, 3) * .08, -1 + rnd(i, 4) * 2); o.scale.y = .55; o.rotation.set(rnd(i, 5) * 6, rnd(i, 6) * 6, 0); }
      var cr = new T.InstancedMesh(new T.BoxGeometry(.075, .075, .075), new T.MeshStandardMaterial({ color: C("#ffffff"), roughness: .35 }), 90), m4 = new T.Matrix4(), q4 = new T.Quaternion(), eu = new T.Euler(), v = new T.Vector3(), s = new T.Vector3(), am = 0; cr.castShadow = true; S.add(cr);
      /* молекулалар: C, O, H атомдары және байланыстар */
      var mat = { C: "#3b4148", O: "#d5402f", H: "#f4f4f2" }, R = { C: .13, O: .12, H: .075 }, TAU = Math.PI * 2 / 3;
      function tri(k) { return [Math.cos(k * TAU + Math.PI / 2) * .24, Math.sin(k * TAU + Math.PI / 2) * .24]; }
      var MOL = [{ a: [["C", 0, 0], ["O", -.23, 0], ["O", .23, 0]] }, { a: [["C", 0, 0]].concat([0, 1, 2].map(function (k) { return ["O"].concat(tri(k)); })).concat([["H", .14, .36]]) }, { a: [["C", 0, 0]].concat([0, 1, 2].map(function (k) { return ["O"].concat(tri(k)); })) }];
      var ats = []; MOL.forEach(function (m, k) { m.a.forEach(function (a) { var me = new T.InstancedMesh(new T.SphereGeometry(R[a[0]], 20, 14), new T.MeshStandardMaterial({ color: C(mat[a[0]]), roughness: .32 }), N); me.frustumCulled = false; me.castShadow = true; me.renderOrder = 3; S.add(me); ats.push([k, new T.Vector3(a[1], a[2], 0), me]); }); });
      var P = []; for (i = 0; i < N; i++) P.push({ x: -2.35 + (i % 6 + .5 + (rnd(i, 8) - .5) * .45) / 6 * 4.7, y: -1.12 + (Math.floor(i / 6) % 4 + .5 + (rnd(i, 9) - .5) * .4) / 4 * 2.1, z: (i + Math.floor(i / 6)) % 2 ? .55 : -.55, o: rnd(i, 12), k: [0, 0, 0], w: rnd(i, 13) * 6.28 });
      var ord = P.map(function (_, i) { return i; }).sort(function (a, b) { return P[a].o - P[b].o; });
      var LB = [W.label("еріген CO₂", 0, 0, 0), W.label("HCO₃⁻", 0, 0, 0), W.label("CO₃²⁻", 0, 0, 0), W.label("CaCO₃ тұнбасы", 0, -1.25, 1.4)], pick = [-1, -1, -1];
      st.set = function () { var a = alpha(st.p); ord.forEach(function (j, r) { var f = (r + .5) / N; P[j].t = f < a[0] ? 0 : f < a[0] + a[1] ? 1 : 2; }); pick = [0, 1, 2].map(function (k) { var c = -1; P.forEach(function (p, j) { var g = [-1.4, 0, 1.4][k]; if (p.t === k && (c < 0 || p.z * 2 + p.y - Math.abs(p.x - g) > P[c].z * 2 + P[c].y - Math.abs(P[c].x - g))) c = j; }); return c; }); }; st.set();
      return { tick: function (dt, t) {
        var u = Math.min(1, dt * 4);
        P.forEach(function (p, i) {
          p.px = p.x + Math.sin(t * .5 + p.w) * .13; p.py = p.y + Math.sin(t * .7 + p.w * 2) * .1; p.pz = p.z + Math.cos(t * .4 + p.w * 3) * .1;
          eu.set(Math.sin(t * .3 + p.w) * .5, t * .25 + p.w, Math.sin(t * .2 + p.w * 2) * .6); q4.setFromEuler(eu);
          for (var k = 0; k < 3; k++) p.k[k] += ((p.t === k ? 1.12 : 0) - p.k[k]) * u;
          ats.forEach(function (a) { var sc = Math.max(.0001, p.k[a[0]]); v.copy(a[1]).multiplyScalar(sc).applyQuaternion(q4); v.x += p.px; v.y += p.py; v.z += p.pz; m4.compose(v, q4, s.setScalar(sc)); a[2].setMatrixAt(i, m4); });
        });
        ats.forEach(function (a) { a[2].instanceMatrix.needsUpdate = true; });
        pick.forEach(function (j, k) { LB[k].on = j >= 0; if (j >= 0) LB[k].v.set(P[j].px, P[j].py + .52, P[j].pz); });
        am += (Math.max(0, Math.min(1, (st.p - 8.3) / 2)) - am) * u * .6; LB[3].on = am > .25;
        for (var i = 0; i < 90; i++) { var on = i / 90 < am, f = (t * .12 + rnd(i, 21)) % 1, fall = i % 3 === 0; v.set(-2.4 + rnd(i, 22) * 4.8, fall ? .9 - f * 2.3 : -1.42 + rnd(i, 23) * .1, -1.1 + rnd(i, 24) * 2.2); eu.set(rnd(i, 25) * 6 + (fall ? t : 0), rnd(i, 26) * 6, 0); m4.compose(v, q4.setFromEuler(eu), s.setScalar(on ? 1 : .0001)); cr.setMatrixAt(i, m4); } cr.instanceMatrix.needsUpdate = true;
      } };
    }
  };

  /* ================= 5. Көлдің эвтрофталуы ================= */
  var LK = [
    ["Таза көл", "Су мөлдір, жарық түбіне жетеді, су өсімдіктері O₂ бөледі. Фосфор аз, сондықтан балдыр көп өсе алмайды.", "106CO₂ + 16NO₃⁻ + HPO₄²⁻ + 122H₂O + 18H⁺ → балдыр + 138O₂", { p: .08, a: .06, s: 0, o: 1, h: 0, f: 0, w: 1 }, [90, 85, 8, 5]],
    ["Қоректік зат түседі", "Егістіктен, малдан және тазаланбаған ақаба судан фосфат пен нитрат келеді. Фосфордың шектеуі жойылады.", "Ca(H₂PO₄)₂ → Ca²⁺ + 2H₂PO₄⁻", { p: 1, a: .28, s: .05, o: .95, h: 0, f: 0, w: .9 }, [92, 75, 80, 30]],
    ["Балдыр гүлдейді", "Балдыр су бетін жауып, жарықты бөгейді. Түптегі өсімдіктер өледі. Күндіз бетінде O₂ көп, түнде тыныс алудан күрт азаяды.", "CO₂ + H₂O → CH₂O + O₂ (жарықта)", { p: .5, a: 1, s: .25, o: .6, h: 0, f: 0, w: .25 }, [100, 50, 40, 100]],
    ["Өлген балдыр ыдырайды", "Балдыр түпке шөгеді. Оны аэробты бактериялар тотықтырып, түптегі еріген оттекті тауысады. Жазда су қабаттары араласпайды, O₂ жоғарыдан келмейді.", "CH₂O + O₂ → CO₂ + H₂O", { p: .3, a: .85, s: 1, o: .2, h: .1, f: .4, w: 0 }, [75, 15, 35, 80]],
    ["Оттексіз түп", "O₂ біткен соң сульфат тотықсызданып, улы H₂S бөлінеді. Fe³⁺ тотықсызданып, шөгіндідегі фосфат суға қайта шығады: көл өзін-өзі «тыңайтады».", "SO₄²⁻ + 2CH₂O + 2H⁺ → H₂S + 2CO₂ + 2H₂O", { p: .75, a: .8, s: .7, o: 0, h: 1, f: 1, w: 0 }, [60, 0, 90, 75]]
  ];
  var LB5 = [["O₂ бетінде", "#4a90c2"], ["O₂ түбінде", "#2c5f8a"], ["Фосфат", "#d9662b"], ["Балдыр", "#4f8f35"]];
  function steps(el, st, L, at, show) { all(el, "[" + at + "]").forEach(function (b) { b.onclick = function () { st.i = +b.getAttribute(at); show(); }; }); all(el, "[data-n]").forEach(function (b) { b.onclick = function () { st.i = (st.i + +b.getAttribute("data-n") + L.length) % L.length; show(); }; }); }
  var NAV = '<button type="button" data-n="-1" aria-label="Алдыңғы">◀</button><button type="button" data-n="1" aria-label="Келесі">▶</button>';
  K.eco5 = {
    own: 1, cam: { az: -.3, ev: .3, asp: 1.42, d: 15.4, t: [0, -.35, 0] },
    html: '<ol class="eco-fl eco-stp">' + LK.map(function (l, i) { return '<li><button type="button" data-l="' + i + '"><b>' + (i + 1) + "</b>" + l[0] + "</button></li>"; }).join("") + '</ol><div class="eco-bars">' + LB5.map(function (c) { return '<div><span>' + c[0] + '</span><i><u style="background:' + c[1] + '"></u></i></div>'; }).join("") + '</div><div class="eco-tx" aria-live="polite"><div class="eco-eq"></div><p></p></div><div class="eco-ft">' + NAV + '<span class="eco-kd">жолақтар — шартты шкала</span></div>',
    ui: function (el, st) { st.i = 0; function show() { var l = LK[st.i], b = all(el, ".eco-bars u"); press(el, "data-l", st.i); el.querySelector(".eco-eq").textContent = l[2]; el.querySelector(".eco-tx p").textContent = l[1]; l[4].forEach(function (x, i) { b[i].style.width = x + "%"; }); if (st.set) st.set(); } steps(el, st, LK, "data-l", show); show(); },
    scene: function (T, W, st) {
      var S = W.S, C = W.C, M = W.M, add = W.add, X0 = -4.2, X1 = 4.2, Z0 = -2.6, Z1 = 1.9, YB = -2.7, i, j;
      function rr(x, z) { return Math.hypot((x - .55) / 3.1, (z - 1.5) / 3.1); }
      function hg(x, z) { var r = rr(x, z), hl = .55 * Math.exp(-(Math.pow(x - 3.2, 2) / 1.6 + Math.pow(z + 2.2, 2) / .8)); return r < 1 ? .14 - 2.0 * sm((1 - r) * 1.75) + .03 * Math.sin(x * 4 + z * 3) : .14 + .1 * sm((r - 1) * 2) + hl + .02 * Math.sin(x * 4 + z * 2); }
      var g = new T.PlaneGeometry(X1 - X0, Z1 - Z0, 120, 70); g.rotateX(-Math.PI / 2); g.translate(0, 0, (Z0 + Z1) / 2);
      var a = g.attributes.position, cl = new Float32Array(a.count * 3), c1 = C("#6f9a50"), c2 = C("#86a85c"), sd = C("#d8c48f"), bd = C("#6f624d"), c = new T.Color();
      for (i = 0; i < a.count; i++) { var x = a.getX(i), z = a.getZ(i), r = rr(x, z); a.setY(i, hg(x, z)); c.copy(c1).lerp(c2, .5 + .5 * Math.sin(x * 2.3) * Math.cos(z * 3)); if (r < 1.07) c.lerp(sd, sm((1.07 - r) / .08)); if (r < .93) c.lerp(bd, sm((.93 - r) / .25)); cl.set([c.r, c.g, c.b], i * 3); }
      g.setAttribute("color", new T.BufferAttribute(cl, 3)); g.computeVertexNormals(); add(g, M("ground", { vertexColors: true, roughness: .95 })).castShadow = false;
      var P = [], CC = []; function quad(p, q, col) { P.push(p[0], p[1], p[2], q[0], q[1], q[2], p[3], p[4], p[5], p[3], p[4], p[5], q[0], q[1], q[2], q[3], q[4], q[5]); if (col) for (var k = 0; k < 6; k++) CC.push(col.r, col.g, col.b); }
      var LY = [C("#5a4230"), C("#a97d4d"), C("#8f949b"), C("#777d86")], mud = C("#3f3a33");
      function side(f, n) { for (var i = 0; i < n; i++) { var A = f(i / n), B = f((i + 1) / n), ha = hg(A[0], A[1]), hb = hg(B[0], B[1]), wet = rr(A[0], A[1]) < .93; [[0, .2], [.2, .55], [.55, .85], [.85, 9]].forEach(function (d, k) { function y(h, q) { return Math.max(YB, h - q); } quad([A[0], y(ha, d[0]), A[1], A[0], y(ha, d[1]), A[1]], [B[0], y(hb, d[0]), B[1], B[0], y(hb, d[1]), B[1]], k === 0 && wet ? mud : LY[k]); }); } }
      side(function (t) { return [X0 + (X1 - X0) * t, Z1]; }, 100); side(function (t) { return [X0, Z0 + (Z1 - Z0) * t]; }, 30); side(function (t) { return [X1, Z0 + (Z1 - Z0) * t]; }, 30); side(function (t) { return [X0 + (X1 - X0) * t, Z0]; }, 30);
      function geo(col) { var q = new T.BufferGeometry(); q.setAttribute("position", new T.Float32BufferAttribute(P, 3)); if (col) q.setAttribute("color", new T.Float32BufferAttribute(CC, 3)); q.computeVertexNormals(); return q; }
      add(geo(1), M("ground", { vertexColors: true, roughness: .93, side: T.DoubleSide })).castShadow = false;
      /* су */
      var top = M("water", { color: "#2f8fb8", roughness: .06, wave: .05, envMapIntensity: 1.6, transparent: true, opacity: .55, depthWrite: false }, 1), fr = new T.MeshStandardMaterial({ color: C("#2f86ad"), roughness: .3, transparent: true, opacity: .42, depthWrite: false, side: T.DoubleSide });
      var wg = new T.PlaneGeometry(6.5, 3.4, 50, 26); wg.rotateX(-Math.PI / 2); wg.translate(.55, 0, .2); var wm = add(wg, top); wm.castShadow = false; wm.renderOrder = 4; var wp = wg.attributes.position;
      P = []; for (i = 0; i < 100; i++) { var xa = X0 + (X1 - X0) * i / 100, xb = X0 + (X1 - X0) * (i + 1) / 100, ya = Math.min(0, hg(xa, Z1)), yb = Math.min(0, hg(xb, Z1)); if (ya < 0 || yb < 0) quad([xa, 0, Z1, xa, ya, Z1], [xb, 0, Z1, xb, yb, Z1]); } var wf = add(geo(), fr); wf.castShadow = wf.receiveShadow = false; wf.renderOrder = 5;
      /* жаға: егістік, ағаш, ферма */
      var gd = M("ground", { color: "#7a5636", roughness: 1 }); for (i = 0; i < 6; i++) { var fg = new T.BoxGeometry(.13, .05, 1.5, 1, 1, 12), fa = fg.attributes.position, fx = -4.0 + i * .2; for (j = 0; j < fa.count; j++) fa.setY(j, hg(fx, .6 + fa.getZ(j)) + (fa.getY(j) > 0 ? .035 : -.02)); fg.computeVertexNormals(); add(fg, gd, fx, 0, .6); }
      W.grass(1100, function (i) { var x = -4.0 + (i % 6) * .2 + (rnd(i, 41) - .5) * .07, z = -.13 + rnd(i, 42) * 1.44; return [x, hg(x, z) + .03, z]; }, ["#8f9a3a", "#f0cf62"], .16, .022);
      W.grass(2600, function (i) { var x = X0 + .05 + rnd(i, 31) * 8.3, z = Z0 + .05 + rnd(i, 32) * 4.4; if (rr(x, z) < 1.1 || (x < -2.85 && z > -.25)) return null; return [x, hg(x, z), z]; }, ["#557f3a", "#93b563"], .08);
      W.grass(260, function (i) { var a = rnd(i, 51) * 6.28, r = .97 + rnd(i, 52) * .1, x = .55 + Math.cos(a) * 3.1 * r, z = 1.5 + Math.sin(a) * 3.1 * r; return z > Z1 - .05 || z < Z0 + .05 || x > X1 - .05 || a % .9 < .35 ? null : [x, Math.max(-.02, hg(x, z)), z]; }, ["#4d7f36", "#9fb95a"], .26, .02);
      var TL = []; for (i = 0; i < 120 && TL.length < 26; i++) { var tx = X0 + .25 + rnd(i, 1) * 7.9, tz = Z0 + .2 + rnd(i, 2) * 1.7; if (rr(tx, tz) < 1.13 || (tx < -2 && tz > -1.1) || Math.hypot(tx + 3.3, tz + 1.3) < .55) continue; TL.push([tx, hg(tx, tz), tz, .75 + rnd(i, 3) * .4, TL.length % 4 === 1]); } W.trees(TL);
      W.house(-3.3, hg(-3.3, -1.3), -1.3, .15, "#a8452f", 1.7);
      /* нүктелік бөлшектер */
      var m4 = new T.Matrix4(), qt = new T.Quaternion(), eu = new T.Euler(), v = new T.Vector3(), s = new T.Vector3();
      function inst(ge, col, n, em) { var m = new T.InstancedMesh(ge, new T.MeshStandardMaterial({ color: C(col), roughness: .45, emissive: C(em || "#000000"), emissiveIntensity: em ? .3 : 0 }), n); m.frustumCulled = false; m.renderOrder = 6; S.add(m); return m; }
      function inLake(i, k) { for (var q = 0; q < 12; q++) { var x = -2.3 + rnd(i, k + q * 3) * 5.7, z = -1.3 + rnd(i, k + 1 + q * 3) * 3.15; if (rr(x, z) < .8) return [x, z]; } return [.5, 1.5]; }
      var nA = 420, nS = 110, nO = 90, nP = 60, nH = 40, nW = 60, pt = {};
      var al = inst(new T.SphereGeometry(.055, 10, 8), "#5b9a2f", nA, "#3f7a1a"), sk = inst(new T.SphereGeometry(.035, 8, 6), "#6d6a2c", nS), ox = inst(new T.SphereGeometry(.036, 10, 8), "#7fd0ff", nO, "#4ab3f0"), ph = inst(new T.SphereGeometry(.045, 10, 8), "#e0702c", nP, "#c2521a"), hy = inst(new T.SphereGeometry(.045, 10, 8), "#e8d23c", nH, "#b89a10"), wd = inst(new T.ConeGeometry(.035, .5, 5), "#3f8a3a", nW);
      function pts(n, k) { return pt[k] || (pt[k] = Array.apply(null, Array(n)).map(function (_, i) { return inLake(i, k); })); }
      var fish = []; for (i = 0; i < 5; i++) { var G = W.fishy(["#c98b45", "#6f8796", "#d9772e"][i % 3], 1.05); G.userData = { a: rnd(i, 60) * 6.28, y: -.45 - rnd(i, 61) * .55, r: .5 + rnd(i, 62) * .5, x: .2 + (i - 2) * .55, w: (i % 2 ? 1 : -1) * (.35 + rnd(i, 63) * .2), fl: 0 }; S.add(G); fish.push(G); }
      var cur = {}, k0; for (k0 in LK[0][3]) cur[k0] = LK[0][3][k0]; var cT = [C("#3f9fc4"), C("#5c9a3c")], cF = [C("#2f86ad"), C("#6b8a3f")], LB = [W.label("балдыр", 1.3, .28, 1.7), W.label("O₂", -.2, -1.0, 1.95), W.label("фосфат, нитрат", -2.6, .62, 1.0), W.label("өлген балдыр", 1.6, -.95, 1.95), W.label("H₂S", .8, -1.35, 1.95), W.label("түптік шөгінді", .55, -2.12, 1.95), W.label("су өсімдіктері", 2.2, -.75, 1.95)];
      st.set = function () { var i = st.i; [i > 1, i < 3, i === 1, i === 3, i === 4, i !== 4, i === 0].forEach(function (o, k) { LB[k].on = o; }); }; st.set();
      return { tick: function (dt, t) {
        var to = LK[st.i][3], u = Math.min(1, dt * 1.6), k, i, q, f; for (k in cur) cur[k] = lerp(cur[k], to[k], u);
        top.color.copy(cT[0]).lerp(cT[1], Math.min(1, cur.a * 1.05)); top.opacity = .5 + .32 * cur.a; fr.color.copy(cF[0]).lerp(cF[1], cur.a * .8); fr.opacity = .4 + .14 * cur.a;
        for (i = 0; i < wp.count; i++) wp.setY(i, .012 * Math.sin(wp.getX(i) * 5 + t * 1.6) * Math.cos(wp.getZ(i) * 4 + t)); wp.needsUpdate = true;
        function put(m, i, x, y, z, sc, sy) { m4.compose(v.set(x, y, z), qt.identity(), s.set(sc, sy || sc, sc)); m.setMatrixAt(i, m4); }
        q = pts(nA, 100); for (i = 0; i < nA; i++) { var on = i / nA < cur.a; put(al, i, q[i][0] + Math.sin(t * .3 + i) * .05, .005 - (i % 4 === 0 ? rnd(i, 7) * .3 : 0), q[i][1] + (i % 5 === 0 ? 0 : 0), on ? .8 + rnd(i, 8) * .9 : .0001, on ? .55 : .0001); }
        q = pts(nS, 200); for (i = 0; i < nS; i++) { f = (t * .07 + rnd(i, 9)) % 1; var bt = hg(q[i][0], q[i][1]); put(sk, i, q[i][0] + Math.sin(t + i) * .04, lerp(-.05, bt + .04, f), q[i][1], i / nS < cur.s ? 1 : .0001); }
        q = pts(nO, 300); for (i = 0; i < nO; i++) { var b2 = hg(q[i][0], q[i][1]), y2 = lerp(-.15, b2 + .12, rnd(i, 10)), dp = y2 / b2; put(ox, i, q[i][0] + Math.sin(t * .6 + i) * .06, y2 + Math.cos(t * .8 + i) * .05, q[i][1], rnd(i, 11) < cur.o + (1 - dp) * .35 ? 1 : .0001); }
        for (i = 0; i < nP; i++) { f = (t * .1 + rnd(i, 12)) % 1; var z = .1 + rnd(i, 13) * 1.3, x = lerp(-3.6, .6 + rnd(i, 14) * 2, f); if (st.i === 4) { q = pts(nA, 100)[i]; x = q[0]; z = q[1]; } var hh = hg(x, z), yy = st.i === 4 ? lerp(hh + .05, -.4, f) : Math.max(hh + .12, hh < 0 ? -.12 - f * .4 : -9); put(ph, i, x, yy, z, i / nP < cur.p && (st.i === 4 || st.i < 3 || i % 3) ? Math.min(1, Math.min(f, 1 - f) * 8) + .0001 : .0001); }
        q = pts(nH, 400); for (i = 0; i < nH; i++) { f = (t * .13 + rnd(i, 15)) % 1; put(hy, i, q[i][0] + Math.sin(t * 2 + i) * .03, lerp(hg(q[i][0], q[i][1]) + .05, -.35, f), q[i][1], i / nH < cur.h ? Math.min(1, Math.min(f, 1 - f) * 7) + .0001 : .0001); }
        for (i = 0; i < nW; i++) { var wx = 1.6 + rnd(i, 16) * 1.5, wz = .4 + rnd(i, 17) * 1.4, wh = hg(wx, wz), so = i / nW < cur.w && wh < -.45 ? 1 : .0001; eu.set(Math.sin(t + i) * .12, 0, Math.cos(t * .8 + i) * .12); m4.compose(v.set(wx, wh + .2, wz), qt.setFromEuler(eu), s.setScalar(so)); wd.setMatrixAt(i, m4); }
        [al, sk, ox, ph, hy, wd].forEach(function (m) { m.instanceMatrix.needsUpdate = true; });
        fish.forEach(function (G, i) { var d = G.userData, dead = cur.f > .55 + i * .08; d.fl += ((dead ? 1 : 0) - d.fl) * u; if (!dead) d.a += dt * d.w * (1 - cur.f * .6); var up = cur.f * .35; G.position.set(d.x + Math.cos(d.a) * d.r, lerp(d.y + up, .03, d.fl), 1.0 + Math.sin(d.a) * d.r * .55); G.rotation.set(d.fl * Math.PI * .92, -d.a - (d.w > 0 ? Math.PI / 2 : -Math.PI / 2), 0); G.children[1].rotation.y = d.fl > .5 ? 0 : Math.sin(t * 8 + i) * .35; });
      } };
    }
  };

  /* ================= 6. Ақаба су тазалау станциясы ================= */
  var PL = [
    ["Жалпы көрініс", null, "механикалық → биологиялық → зарарсыздандыру", "Су солдан оңға жүреді. Алдымен ірі және ауыр қоспа физикалық жолмен бөлінеді, сосын еріген органикалық затты бактериялар тотықтырады, соңында ауру тудыратын микробтар жойылады."],
    ["Тор", -5.35, "ұсталады: шүберек, пластик, жапырақ", "Металл сырықтар ірі қоқысты ұстап, сорғылар мен құбырды бітелуден қорғайды. Бұл — таза механикалық кезең, судың химиялық құрамы өзгермейді."],
    ["Құмұстағыш", -3.8, "v = g(ρ − ρ₀)d² / 18η", "Ағын баяулағанда ауыр құм түбіне түседі. Стокс заңы бойынша шөгу жылдамдығы бөлшек диаметрінің квадратына пропорционал, сондықтан ірі құм бірнеше минутта шөгеді."],
    ["Бастапқы тұндырғыш", -1.95, "Al³⁺ + 3HCO₃⁻ → Al(OH)₃↓ + 3CO₂", "Ұсақ қалқыма баяу шөгеді. Коагулянт қосса, Al(OH)₃ үлпегі бөлшектерді біріктіріп, шөгуді жылдамдатады. Түбіндегі шикі тұнба метантенкке жіберіледі."],
    ["Аэротенк", .55, "CH₂O + O₂ → CO₂ + H₂O;  NH₄⁺ + 2O₂ → NO₃⁻ + 2H⁺ + H₂O", "Түбінен ауа үрленеді. Белсенді лай — бактериялар мен қарапайымдар үлпегі — еріген органикалық затты тотықтырып, өз жасушасын құрады. Нитрификация да осында жүреді."],
    ["Екінші тұндырғыш", 3.05, "лай → түбіне, таза су → жоғарыға", "Белсенді лай судан бөлініп шөгеді. Бір бөлігі аэротенкке қайтарылады, артығы шығарылады. Осы қайтарым болмаса, бактериялар сумен шайылып кетер еді."],
    ["Зарарсыздандыру", 4.85, "УК-сәуле → ДНҚ зақымдалады", "Ультракүлгін сәуле микробтың ДНҚ-сын бұзып, көбейуін тоқтатады. Суға зат қосылмайды. Хлор қолданылса, органикалық затпен хлороформ сияқты жанама өнім түзілуі мүмкін."]
  ];
  K.eco6 = {
    own: 1, cam: { az: -.24, ev: .3, d: 13.4, asp: 2.35, t: [0, -.35, 0] },
    html: '<ol class="eco-fl eco-stp">' + PL.map(function (l, i) { return '<li><button type="button" data-l="' + i + '"><b>' + (i || "•") + "</b>" + l[0] + "</button></li>"; }).join("") + '</ol><div class="eco-tx" aria-live="polite"><div class="eco-eq"></div><p></p></div><div class="eco-ft">' + NAV + "</div>",
    ui: function (el, st) { st.i = 0; function show() { var l = PL[st.i]; press(el, "data-l", st.i); el.querySelector(".eco-eq").textContent = l[2]; el.querySelector(".eco-tx p").textContent = l[3]; if (st.set) st.set(); } steps(el, st, PL, "data-l", show); show(); },
    scene: function (T, W, st) {
      var S = W.S, C = W.C, M = W.M, add = W.add, i, con = M("tech", { color: "#c9ced3", roughness: .85 }), dk = M("tech", { color: "#56636f", roughness: .5, metalness: .3 }), pipe = M("tech", { color: "#3f7f9d", roughness: .4, metalness: .2 }), brn = M("tech", { color: "#7a5638", roughness: .5 });
      add(new T.BoxGeometry(13.4, .3, 4.2), M("ground", { color: "#6f9a50", roughness: .95 }), 0, -.75, -.2); add(new T.BoxGeometry(13.4, .7, 4.2), M("ground", { color: "#8b6a48", roughness: .95 }), 0, -1.25, -.2); add(new T.BoxGeometry(13.4, .35, 4.2), M("ground", { color: "#8f949b" }), 0, -1.77, -.2);
      /* ыдыстар: алдыңғы жағы ашық кесік */
      var TK = [{ x: -5.35, w: 1.2, c: "#8a7350", o: .72 }, { x: -3.8, w: 1.4, c: "#857553", o: .66 }, { x: -1.95, w: 1.8, c: "#7f8158", o: .55, hop: 1 }, { x: .55, w: 2.7, c: "#8c6a44", o: .6 }, { x: 3.05, w: 1.8, c: "#5fa9bd", o: .42, hop: 1 }, { x: 4.85, w: 1.3, c: "#4fb3dc", o: .36 }], H = 1.35, D = 1.7, Y = -.6;
      TK.forEach(function (k) {
        add(new T.BoxGeometry(k.w, .08, D), con, k.x, Y + .04, 0); add(W.rbox(k.w, H, .08, .012), con, k.x, Y + H / 2, -D / 2); [-1, 1].forEach(function (s) { add(W.rbox(.075, H, D, .012), con, k.x + s * (k.w / 2 - .035), Y + H / 2, 0); }); add(new T.BoxGeometry(k.w, .07, .1), con, k.x, Y + .035, D / 2 - .05);
        var w = add(new T.BoxGeometry(k.w - .15, H - .3, D - .06), new T.MeshPhysicalMaterial({ color: C(k.c), roughness: .12, transparent: true, opacity: k.o, depthWrite: false }), k.x, Y + (H - .3) / 2 + .08, .01); w.castShadow = false; w.renderOrder = 5; k.top = Y + H - .22;
        if (k.hop) { var sh = new T.Shape(), hw = k.w / 2 - .08; sh.moveTo(-hw, 0); sh.lineTo(-hw, .5); sh.lineTo(-.22, .06); sh.lineTo(.22, .06); sh.lineTo(hw, .5); sh.lineTo(hw, 0); add(new T.ExtrudeGeometry(sh, { depth: D - .12, bevelEnabled: false }), con, k.x, Y + .08, -D / 2 + .06); }
      });
      /* құбырлар */
      function tube(p, m, r) { add(new T.TubeGeometry(new T.CatmullRomCurve3(p.map(function (q) { return new T.Vector3(q[0], q[1], q[2]); }), false, "catmullrom", .08), 60, r || .07, 12), m); }
      for (i = 0; i < 5; i++) { var a = TK[i], b = TK[i + 1]; tube([[a.x + a.w / 2 - .05, .35, -.2], [b.x - b.w / 2 + .05, .35, -.2]], pipe, .085); }
      tube([[-6.6, .35, -.2], [-5.9, .35, -.2]], brn, .11); tube([[5.45, .3, -.2], [6.05, .3, -.2], [6.2, 0, -.2], [6.2, -.5, -.2]], pipe, .085);
      tube([[3.05, -.55, .6], [3.05, -.95, .95], [.8, -.95, .95], [.55, -.95, .95], [.55, -.62, .8]], brn, .06);
      var rv = add(new T.BoxGeometry(.85, .06, 4.1), M("water", { color: "#2f8fb8", roughness: .06, wave: .05 }, 1), 6.28, -.6, -.2); rv.castShadow = false;
      /* тор, сырғыш, шамдар, ауа таратқыш, қалақшалар */
      for (i = 0; i < 15; i++) { var br = add(new T.CylinderGeometry(.018, .018, 1.35, 8), dk, -5.2, Y + .68, -.74 + i * .105); br.rotation.z = -.2; }
      add(W.rbox(.5, .12, 1.5, .015), dk, -5.0, Y + H + .06, 0);
      for (i = 0; i < 4; i++) { var pp = add(new T.CylinderGeometry(.03, .03, D - .25, 10), dk, -.45 + i * .67, Y + .16, 0); pp.rotation.x = Math.PI / 2; } add(new T.CylinderGeometry(.04, .04, 2.3, 10), dk, .55, Y + .16, -.7).rotation.z = Math.PI / 2; tube([[-.55, Y + .16, -.7], [-.62, .4, -.75], [-.62, 1.0, -.9], [-.4, 1.05, -1.6]], dk, .045);
      add(W.rbox(1.5, .8, .8, .012), M("tech", { color: "#e6e0d4" }), .3, -.2, -1.75); add(W.rbox(1.62, .08, .92, .012), dk, .3, .24, -1.75); for (i = 0; i < 4; i++) add(W.rbox(.2, .22, .02, .005), M("tech", { color: "#4f7690", roughness: .12, metalness: .3, tex: null }), -.25 + i * .37, -.12, -1.35);
      var uv = new T.MeshStandardMaterial({ color: C("#b99cff"), emissive: C("#8a5cff"), emissiveIntensity: 1.6 }), lamps = []; for (i = 0; i < 5; i++) { var lm = add(new T.CylinderGeometry(.032, .032, .95, 12), uv, 4.55 + i * .15, Y + .68, .25 - (i % 2) * .4); lamps.push(lm); }
      var arm = [2, 4].map(function (k) { var g = new T.Group(); g.position.set(TK[k].x, TK[k].top + .16, 0); add(new T.BoxGeometry(TK[k].w - .25, .05, .12), dk, 0, 0, 0, g); add(new T.CylinderGeometry(.07, .07, .14, 16), dk, 0, .04, 0, g); add(new T.CylinderGeometry(.022, .022, .95, 8), dk, 0, -.5, 0, g); S.add(g); return g; });
      /* ағаштар */
      var TL = []; for (i = 0; i < 22; i++) { var x = -6.4 + i * .58 + rnd(i, 1) * .3, z = -2.05 + rnd(i, 2) * .4; if (Math.abs(x - .3) < 1.05 || x > 5.6) continue; TL.push([x, -.6, z, .95 + rnd(i, 3) * .5, i % 3 === 1]); } W.trees(TL);
      W.grass(3000, function (i) { var x = -6.65 + rnd(i, 31) * 12.4, z = -2.25 + rnd(i, 32) * 4.1; if (Math.abs(z) < .92 && x > -6 && x < 5.55) return null; return [x, -.6, z]; }, ["#557f3a", "#93b563"], .085);
      /* бөлшектер */
      var m4 = new T.Matrix4(), qt = new T.Quaternion(), eu = new T.Euler(), v = new T.Vector3(), s = new T.Vector3();
      function inst(g, col, n, em) { var m = new T.InstancedMesh(g, new T.MeshStandardMaterial({ color: C(col), roughness: .6, emissive: C(em || "#000"), emissiveIntensity: em ? .35 : 0 }), n); m.frustumCulled = false; m.renderOrder = 3; S.add(m); return m; }
      var tr = [inst(new T.BoxGeometry(.13, .13, .02), "#e2553d", 9), inst(new T.CylinderGeometry(.04, .04, .17, 10), "#4a8fd0", 9), inst(new T.BoxGeometry(.16, .015, .1), "#e8e2d0", 9)], sa = inst(new T.IcosahedronGeometry(.026, 0), "#e2c27a", 150), f1 = inst(new T.IcosahedronGeometry(.036, 0), "#6b5a38", 130), f2 = inst(new T.IcosahedronGeometry(.045, 1), "#8a5a30", 150), f3 = inst(new T.IcosahedronGeometry(.045, 1), "#7d4f28", 110), bu = inst(new T.SphereGeometry(.03, 10, 8), "#ffffff", 170, "#cfe8f5"), ba = inst(new T.CapsuleGeometry(.022, .06, 4, 8), "#59b84a", 34, "#2f8a20"), bd = inst(new T.CapsuleGeometry(.022, .06, 4, 8), "#9aa3aa", 34);
      function put(m, i, x, y, z, k, r) { if (r) { eu.set(r, r * 1.7, r * .6); qt.setFromEuler(eu); } else qt.identity(); m4.compose(v.set(x, y, z), qt, s.setScalar(k || .0001)); m.setMatrixAt(i, m4); }
      var L = PL.slice(1).map(function (p) { return W.label("", p[1], 1.18, 0); }), kir = W.label("ақаба су", -6.35, .72, 0), shy = W.label("тазартылған су", 6.05, .62, 0), ret = W.label("лай қайтарымы", 1.8, -1.12, 1.3); if (kir.el.parentNode.clientWidth < 560) { kir.v.y = 2.1; shy.v.y = 2.1; }
      st.set = function () { L.forEach(function (l, i) { var on = !st.i || st.i === i + 1; l.on = on; l.el.innerHTML = st.i ? "<b>" + PL[i + 1][0] + "</b>" : "<b>" + (i + 1) + "</b>"; }); kir.on = !st.i || st.i === 1; shy.on = !st.i || st.i === 6; ret.on = !st.i || st.i === 5 || st.i === 4; }; st.set();
      function cl(x) { return Math.max(0, Math.min(1, x)); }
      return { view: function () { return st.i ? { t: [PL[st.i][1], .12, 0], d: st.i === 4 ? 7.2 : 6.2, a: 1.5 } : null; }, tick: function (dt, t) {
        var i, f, x, y, z, B = Y + .12;
        tr.forEach(function (m, k) { for (i = 0; i < 9; i++) { f = (t * .05 + rnd(i, 30 + k)) % 1; x = lerp(-5.85, -5.34, cl(f * 2.2)); y = .28 - rnd(i, 33 + k) * .55 + Math.sin(t * 1.5 + i) * .02; z = -.65 + rnd(i, 36 + k) * 1.35; put(m, i, x + (y - .1) * .2 * cl(f * 2), y + cl((f - .8) * 5) * .9, z, f > .97 ? 0 : 1, rnd(i, 39 + k) * 6 + (f < .45 ? t : 0)); } m.instanceMatrix.needsUpdate = true; });
        for (i = 0; i < 150; i++) { x = -4.35 + rnd(i, 41) * .4; z = -.75 + rnd(i, 42) * 1.5; if (i < 70) { var pile = rnd(i, 43); put(sa, i, -4.3 + rnd(i, 44) * 1.0, B + .02 + pile * .12, z, 1); } else { f = (t * .16 + rnd(i, 45)) % 1; put(sa, i, x + f * .75, lerp(.35, B + .05, f * f * .6 + f * .4), z, 1); } } sa.instanceMatrix.needsUpdate = true;
        function set(m, n, X, w, sp, k) { for (i = 0; i < n; i++) { var u = (rnd(i, k) - .5) * (w - .4); z = -.72 + rnd(i, k + 1) * 1.45; if (i < n * .45) { var q = (rnd(i, k + 2) - .5) * .5; put(m, i, X + q, B + .1 + rnd(i, k + 3) * .22, z, 1); } else { f = (t * sp + rnd(i, k + 4)) % 1; var y0 = .2 - rnd(i, k + 5) * .25, fl = B + .1 + Math.max(0, Math.abs(u) - .2) * .72; y = lerp(y0, fl, cl(f * 1.3)); var sl = cl((f - .77) * 4.3); put(m, i, X + u * (1 - sl * .75), lerp(y, B + .16, sl), z, 1); } } m.instanceMatrix.needsUpdate = true; }
        set(f1, 130, -1.95, 1.8, .045, 50); set(f3, 110, 3.05, 1.8, .06, 60);
        for (i = 0; i < 150; i++) { var ax = -.62 + rnd(i, 70) * 2.35, w = rnd(i, 71) * 6.28; put(f2, i, ax + Math.sin(t * .8 + w) * .16, B + .12 + rnd(i, 72) * .8 + Math.sin(t * 1.3 + w * 2) * .12, -.7 + rnd(i, 73) * 1.4, .7 + rnd(i, 74) * .7); } f2.instanceMatrix.needsUpdate = true;
        for (i = 0; i < 170; i++) { f = (t * (.35 + rnd(i, 75) * .2) + rnd(i, 76)) % 1; put(bu, i, -.45 + i % 4 * .67 + Math.sin(t * 3 + i) * .05 + (rnd(i, 77) - .5) * .14 * (1 + f * 2), lerp(B + .06, .5, f), -.7 + rnd(i, 78) * 1.45, .6 + f * .8); } bu.instanceMatrix.needsUpdate = true;
        for (i = 0; i < 34; i++) { f = (t * .07 + rnd(i, 80)) % 1; x = lerp(4.32, 5.38, f); y = B + .1 + rnd(i, 81) * .8; z = -.65 + rnd(i, 82) * 1.35; var dead = cl((x - 4.72) * 6); put(ba, i, x, y, z, 1 - dead, t * 1.5 + i); put(bd, i, x, y, z, dead, i); } ba.instanceMatrix.needsUpdate = bd.instanceMatrix.needsUpdate = true;
        uv.emissiveIntensity = 1.5 + Math.sin(t * 5) * .15; arm.forEach(function (g) { g.children[0].scale.x = 1; g.rotation.y = Math.sin(t * .25) * .35; });
      } };
    }
  };

  var c = document.createElement("style"); c.textContent = ".eco-rg{display:block;font-size:15px}.eco-rg span{display:flex;justify-content:space-between}.eco-rg b{font-size:18px}.main .eco-rg input[type=range]{width:100%;height:5px!important;min-height:0!important;margin:16px 0;padding:0;accent-color:var(--pa);touch-action:pan-y}.eco-stp button{padding-top:3px;padding-bottom:3px;min-height:38px}.eco-stp b{flex:none;width:20px;text-align:center;color:var(--pa)}.eco-stp{gap:5px!important}.eco-3d[data-k=eco6]{grid-template-columns:minmax(0,1fr)}.eco-3d[data-k=eco6] .eco-pn{border-left:0;border-top:1px solid var(--line)}@media(min-width:901px){.eco-3d[data-k=eco6] .eco-st{min-height:400px}.eco-3d[data-k=eco6] .eco-stp{display:flex;flex-wrap:wrap}.eco-3d[data-k=eco6] .eco-pn{display:grid;grid-template-columns:minmax(0,1fr) auto}.eco-3d[data-k=eco6] .eco-stp{grid-column:1/-1}}.eco-bars div:not(:has(b)){grid-template-columns:86px minmax(0,1fr)}@media(max-width:900px){.eco-stp button{min-height:40px}}"; document.head.appendChild(c);
  all(document, ".eco-3d").forEach(function (e) { CHB_ECO3D.mount(e, e.getAttribute("data-k")); });
})(0);
/* ECO3D2-END */