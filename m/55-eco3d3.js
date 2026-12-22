/* ECO3D3-BEGIN */
/* chembilim · V287: «Топырақ және атмосфера» модулінің 3D көріністері (vendor/eco3d.js қозғалтқышына қосылады).
   eco7 — топырақ профилі және катион алмасу, eco8 — қышқыл жауынның жолы, eco9 — озонның түзілуі мен ыдырауы (молекулалар),
   eco10 — жылыжай әсері (CO₂ жүгірткісі). Ортақ көмекшілер CHB_ECO3D.u ішінде: stepK, strata, atoms, reactor, inst. Макеттер масштабсыз. */
(function boot(n) {
  "use strict";
  if (window.CHB_ECO3D3) return;
  if (!window.CHB_ECO3D || !CHB_ECO3D.u) { if ((n || 0) < 400) setTimeout(function () { boot((n || 0) + 1); }, 50); return; }
  window.CHB_ECO3D3 = 1;
  var K = CHB_ECO3D.kinds, X = CHB_ECO3D.u, all = X.all, press = X.press, rnd = X.rnd, sm = X.sm;
  function lerp(a, b, k) { return a + (b - a) * k; }
  function cl(x) { return Math.max(0, Math.min(1, x)); }
  var NAV = '<button type="button" data-n="-1" aria-label="Алдыңғы">◀</button><button type="button" data-n="1" aria-label="Келесі">▶</button>';

  /* қадамдық көрініс: P = [[атауы, теңдеу, түсіндірме], …]; o = { cam, own, scene, note, zero } */
  function stepK(P, o) {
    return {
      own: o.own, cam: o.cam, scene: o.scene,
      html: '<ol class="eco-fl eco-stp">' + P.map(function (l, i) { return '<li><button type="button" data-l="' + i + '"><b>' + (o.zero ? i || "•" : i + 1) + "</b>" + l[0] + "</button></li>"; }).join("") + '</ol><div class="eco-tx" aria-live="polite"><div class="eco-eq"></div><p></p></div><div class="eco-ft">' + NAV + (o.note ? '<span class="eco-kd">' + o.note + "</span>" : "") + "</div>",
      ui: function (el, st) {
        st.i = 0; var eq = el.querySelector(".eco-eq"), p = el.querySelector(".eco-tx p");
        function show() { var l = P[st.i]; press(el, "data-l", st.i); eq.textContent = l[1]; eq.style.display = l[1] ? "" : "none"; p.textContent = l[2]; if (st.set) st.set(); }
        all(el, "[data-l]").forEach(function (b) { b.onclick = function () { st.i = +b.getAttribute("data-l"); show(); }; });
        all(el, "[data-n]").forEach(function (b) { b.onclick = function () { st.i = (st.i + +b.getAttribute("data-n") + P.length) % P.length; show(); }; }); show();
      }
    };
  }
  /* қабатты кесік: L = [{ f(x,z) → y, c, tex, gr }], bot — түбі */
  function strata(T, W, o) {
    return o.L.map(function (l, k) {
      var w = o.x[1] - o.x[0], d = o.z[1] - o.z[0], g = new T.BoxGeometry(w, 1, d, Math.round(w * 11), 1, Math.round(d * 11)), a = g.attributes.position, i, nx = o.L[k + 1];
      g.translate((o.x[0] + o.x[1]) / 2, 0, (o.z[0] + o.z[1]) / 2);
      for (i = 0; i < a.count; i++) { var x = a.getX(i), z = a.getZ(i); a.setY(i, a.getY(i) > 0 ? l.f(x, z) : nx ? Math.min(l.f(x, z), nx.f(x, z)) : o.bot); }
      g.computeVertexNormals(); var m = W.add(g, l.m || W.M(l.gr || "ground", { color: l.c, roughness: .95, tex: l.tex || { s: 9, a: .22, b: .014 } })); m.castShadow = !k; return m;
    });
  }
  /* атомдар: түс, радиус */
  var AT = { O: ["#d5402f", .3], H: ["#f2f2ef", .19], C: ["#3d444b", .32], N: ["#3f66c9", .31], S: ["#e2b52a", .38], Cl: ["#3f9f4c", .4], F: ["#9ad37a", .27], Ca: ["#d7dade", .4], Mg: ["#77b8a6", .33], K: ["#9a6bc4", .43], Al: ["#a9b3bd", .3], Fe: ["#c4662c", .33], Na: ["#8e7bd6", .36], Pb: ["#59616b", .42], P: ["#e08a2c", .36], M: ["#b7bec5", .34] };
  function atomM(T, W, e, op) { return new T.MeshPhysicalMaterial({ color: W.C(AT[e][0]), roughness: .28, clearcoat: .7, clearcoatRoughness: .22, transparent: op != null, opacity: op == null ? 1 : op }); }
  /* реакция ойнатқышы: q = { a: [[элемент, x0,y0,z0, x1,y1,z1]], b0: [[i,j,еселік]], b1, hv: [x,y] | 0, l0: [[жазу,x,y]], l1 } */
  function reactor(T, W, RX, sc) {
    var up = new T.Vector3(0, 1, 0), v = new T.Vector3(), a = new T.Vector3(), b = new T.Vector3(), d = new T.Vector3(), sg = new T.SphereGeometry(1, 40, 28), cg = new T.CylinderGeometry(1, 1, 1, 18), mats = {}, bm = new T.MeshPhysicalMaterial({ color: W.C("#c3c8cd"), roughness: .35, clearcoat: .4 });
    var sets = RX.map(function (q) {
      var G = new T.Group(); G.visible = false; W.S.add(G); sc = sc || 1;
      var A = q.a.map(function (t) { var e = t[0], o = new T.Mesh(sg, mats[e] || (mats[e] = atomM(T, W, e))); o.castShadow = o.receiveShadow = true; o.userData.r = AT[e][1] * sc; G.add(o); return o; });
      function bonds(L) { return (L || []).map(function (t) { var L2 = []; for (var i = 0; i < (t[2] || 1); i++) { var o = new T.Mesh(cg, bm); o.castShadow = true; G.add(o); L2.push(o); } return [t[0], t[1], L2]; }); }
      var P = null; if (q.hv) { P = new T.Group(); var pt = [], i; for (i = 0; i <= 60; i++) pt.push(new T.Vector3(-1.5 + i / 60 * 1.3, Math.sin(i / 60 * 25) * .11, 0)); var hm = new T.MeshStandardMaterial({ color: W.C("#7a4fd0"), emissive: W.C("#7a4fd0"), emissiveIntensity: .9, roughness: .4 }); P.add(new T.Mesh(new T.TubeGeometry(new T.CatmullRomCurve3(pt), 160, .032, 10), hm)); var cn = new T.Mesh(new T.ConeGeometry(.09, .22, 18), hm); cn.rotation.z = -Math.PI / 2; cn.position.x = -.1; P.add(cn); P.rotation.z = -.55; G.add(P); }
      return { q: q, G: G, A: A, B0: bonds(q.b0), B1: bonds(q.b1), P: P, l0: (q.l0 || []).map(function (l) { return W.label(l[0], l[1], l[2], 0); }), l1: (q.l1 || []).map(function (l) { return W.label(l[0], l[1], l[2], 0); }) };
    });
    function bond(L, k, A) { L.forEach(function (q) { a.copy(A[q[0]].position); b.copy(A[q[1]].position); d.copy(b).sub(a); var ln = d.length(); d.normalize(); v.set(-d.y, d.x, 0).normalize(); q[2].forEach(function (o, i) { var n = q[2].length, of = (i - (n - 1) / 2) * .15 * sc, r = (n > 1 ? .045 : .07) * sc * k; o.visible = k > .02; o.position.copy(a).add(b).multiplyScalar(.5).addScaledVector(v, of); o.quaternion.setFromUnitVectors(up, d); o.scale.set(r, ln, r); }); }); }
    var cur = -1, tm = 0;
    return { set: function (i) { if (cur !== i) tm = 0; cur = i; sets.forEach(function (s, k) { s.G.visible = k === i; if (k !== i) s.l0.concat(s.l1).forEach(function (l) { l.on = false; }); }); }, tick: function (dt, t) {
      var s = sets[cur]; if (!s) return; tm += dt; var u = tm % 5.2 / 5.2, m = sm((u - .3) / .34), k0 = 1 - sm((u - .4) / .1), k1 = sm((u - .5) / .1);
      s.A.forEach(function (o, i) { var c = s.q.a[i], w = .035; o.position.set(lerp(c[1], c[4], m) + Math.sin(t * 1.3 + i) * w * .5, lerp(c[2], c[5], m) + Math.sin(t * 1.7 + i * 2) * w, lerp(c[3], c[6], m)); var e = u < .04 ? u / .04 : u > .96 ? (1 - u) / .04 : 1; o.scale.setScalar(o.userData.r * Math.max(.01, e)); });
      bond(s.B0, k0 * cl(u * 25), s.A); bond(s.B1, k1 * cl((1 - u) * 25), s.A);
      if (s.P) { var f = sm(u / .32); s.P.visible = u < .36; s.P.position.set(lerp(s.q.hv[0] - 2.4, s.q.hv[0] - .15, f), lerp(s.q.hv[1] + 1.5, s.q.hv[1] + .12, f), .1); }
      s.l0.forEach(function (l) { l.on = u < .42; }); s.l1.forEach(function (l) { l.on = u > .58; });
    } };
  }
  function inst(T, W, g, m, n) { var o = new T.InstancedMesh(g, m.isMaterial ? m : new T.MeshPhysicalMaterial({ color: W.C(m), roughness: .35, clearcoat: .5 }), n); o.frustumCulled = false; o.castShadow = true; o.renderOrder = 3; W.S.add(o); return o; }
  function putter(T) { var m4 = new T.Matrix4(), q = new T.Quaternion(), e = new T.Euler(), v = new T.Vector3(), s = new T.Vector3(); return function (m, i, x, y, z, k, r) { if (r) q.setFromEuler(e.set(r, r * 1.7, r * .6)); else q.identity(); m4.compose(v.set(x, y, z), q, s.setScalar(k || .0001)); m.setMatrixAt(i, m4); }; }
  X.stepK = stepK; X.strata = strata; X.AT = AT; X.atomM = atomM; X.reactor = reactor; X.inst = inst; X.putter = putter; X.lerp = lerp; X.cl = cl;

  /* ================= 7. Топырақ профилі және катион алмасу ================= */
  var SO = [
    ["Топырақ профилі", "", "Топырақ бірден пайда болмайды: тау жынысы үгіліп, өсімдік қалдығымен араласып, қабаттарға (горизонттарға) бөлінеді. Әр қабаттың құрамы, түсі және ластағышты ұстау қабілеті әртүрлі."],
    ["O — органикалық төсеніш", "CH₂O + O₂ → CO₂ + H₂O", "Жапырақ пен шөп қалдығы. Саңырауқұлақ пен бактерия оны ыдыратып, CO₂ бөледі және қарашірікке айналдырады."],
    ["A — қарашірікті қабат", "R–COOH ⇌ R–COO⁻ + H⁺", "Гумин заттарының карбоксил топтары теріс зарядталып, катиондарды және ауыр металдарды ұстайды. Тамырдың көбі осында."],
    ["B — жуылып жиналу қабаты", "Fe³⁺ + 3H₂O ⇌ Fe(OH)₃ + 3H⁺", "Жоғарыдан су алып келген саз, темір және алюминий гидроксидтері жиналады. Түсі қызғылт-қоңыр."],
    ["C және R — аналық жыныс", "CaCO₃ + CO₂ + H₂O → Ca²⁺ + 2HCO₃⁻", "Аз өзгерген борпылдақ жыныс, астында тұтас тау жынысы. Карбонатты жыныс қышқылды бейтараптайды."],
    ["Катион алмасу", "Топырақ–Ca²⁺ + 2K⁺ ⇌ Топырақ–(K⁺)₂ + Ca²⁺", "Саз бөлшегінің беті теріс зарядты. Ол катиондарды тартып тұрады, бірақ берік байлап тастамайды: ерітіндіде K⁺ көбейсе, ол Ca²⁺-ні ығыстырады. Өсімдік қорегі осылай алмасады."],
    ["Қышқылдану", "Топырақ–Ca²⁺ + 2H⁺ → Топырақ–(H⁺)₂ + Ca²⁺", "Қышқыл жауындағы H⁺ беттегі Ca²⁺ пен Mg²⁺-ні ығыстырады, су оларды шайып кетеді. Топырақ қорегінен айырылып, pH төмендейді."]
  ];
  K.eco7 = stepK(SO, { own: 1, zero: 1, cam: { az: -.4, ev: .24, asp: 1.15, d: 12.6, t: [0, -.35, 0] }, scene: function (T, W, st) {
    var M = W.M, add = W.add, i, wv = function (a, b) { return function (x, z) { return a + b * Math.sin(x * 2.1 + a * 5) * Math.cos(z * 1.7 + a * 3) + b * .6 * Math.sin(x * 4.7 + z * 2.3); }; };
    var top = wv(1.25, .05), fA = wv(1.1, .04), fB = wv(.35, .07), fC = wv(-.65, .1), fR = wv(-1.5, .13);
    strata(T, W, { x: [-2.1, 2.1], z: [-1.4, 1.4], bot: -2.3, L: [{ f: top, c: "#5d4a2c", tex: { s: 24, a: .4, b: .03 } }, { f: fA, c: "#46352a", tex: { s: 15, a: .3, b: .022 } }, { f: fB, c: "#97674a", tex: { s: 11, a: .22, b: .016 } }, { f: fC, c: "#c2a878", tex: { s: 13, a: .24, b: .02 } }, { f: fR, c: "#8b929a", tex: { s: 5, y: 1.8, a: .3, b: .035 } }] });
    W.grass(2600, function (i) { var x = -2.06 + rnd(i, 1) * 4.12, z = -1.36 + rnd(i, 2) * 2.72; return [x, top(x, z), z]; }, ["#4f7836", "#9dbd68"], .26, .04);
    W.trees([[-1.35, 1.24, -.75, 1.5, 1], [1.45, 1.24, -.9, 1.15, 0], [.75, 1.24, -1.05, .95, 0]]);
    /* жапырақ төсеніші, тас, тамыр */
    var put = putter(T), lf = inst(T, W, new T.SphereGeometry(.06, 8, 5).scale(1, .12, .6), M("life", { color: "#a8763a", roughness: .9 }), 130); for (i = 0; i < 130; i++) { var x = -2 + rnd(i, 3) * 4, z = -1.3 + rnd(i, 4) * 2.65; put(lf, i, x, top(x, z) + .02, z, .7 + rnd(i, 5) * .7, .2 + rnd(i, 6) * .5); }
    var rk = inst(T, W, W.rough(new T.IcosahedronGeometry(.13, 2), .22, 17), M("ground", { color: "#a9a69c", roughness: .9 }), 64); for (i = 0; i < 64; i++) { var fr = i % 4 !== 3; var dp = Math.pow(rnd(i, 7), .6), rx = fr ? -2 + rnd(i, 8) * 4 : 2.1 * (i % 8 < 4 ? -1 : 1), rz = fr ? 1.4 : -1.3 + rnd(i, 8) * 2.6; put(rk, i, rx, lerp(-.1, -1.45, dp), rz, .35 + dp * 1.1 * (.5 + rnd(i, 9) * .7), rnd(i, 10) * 6); }
    var rm = M("life", { color: "#b99a72", roughness: .85 }); for (i = 0; i < 17; i++) { var x0 = -1.95 + i * .245, L = .45 + rnd(i, 11) * 1.05, P = [[x0, 1.2, 1.405]]; for (var k = 1; k < 5; k++) P.push([x0 + (rnd(i, 12 + k) - .5) * .2 * k * .6, 1.2 - L * k / 4, 1.41]); W.tube(P, .012 + rnd(i, 19) * .012, rm); if (i % 2) W.tube([P[2], [P[2][0] + .13, P[2][1] - .13, 1.41], [P[2][0] + .2, P[2][1] - .3, 1.41]], .008, rm); }
    W.tube([[-.5, .62, 1.42], [-.38, .7, 1.45], [-.24, .62, 1.45], [-.1, .7, 1.45], [.02, .64, 1.42]], .032, M("life", { color: "#c4786a", roughness: .4 }));
    /* саз бөлшегі: екі қабатты пластина, беттегі теріс заряд, ерітіндідегі иондар */
    var CX = 6.4, G = new T.Group(); G.position.set(CX, 0, 0); G.visible = false; W.S.add(G);
    var gs = [M("clay", { color: "#b0967a", roughness: .9, tex: { s: 12, a: .25, b: .02 } }), M("clay", { color: "#9b8068", roughness: .9, tex: { s: 12, a: .25, b: .02 } })];
    for (i = 0; i < 3; i++) { var pl = add(W.rbox(4.1 - i * .25, .26, 2.3 - i * .12, .05), gs[i % 2], (rnd(i, 30) - .5) * .12, -1.05 - i * .31, 0, G); pl.rotation.y = (rnd(i, 31) - .5) * .05; }
    var nm = new T.MeshStandardMaterial({ color: W.C("#2f6fb5"), roughness: .4 }); var SL = []; for (i = 0; i < 15; i++) { var sx = -1.72 + i % 5 * .86, sz = -.85 + Math.floor(i / 5) * .85; SL.push([sx, sz]); add(new T.CylinderGeometry(.1, .1, .02, 24), new T.MeshStandardMaterial({ color: W.C("#e9f0f7"), roughness: .5 }), sx, -.915, sz, G); add(new T.BoxGeometry(.12, .012, .03), nm, sx, -.9, sz, G); }
    var wt = add(new T.BoxGeometry(4.4, 2.3, 2.6), new T.MeshPhysicalMaterial({ color: W.C("#62b2d2"), roughness: .1, transparent: true, opacity: .13, depthWrite: false }), 0, .28, 0, G); wt.castShadow = wt.receiveShadow = false; wt.renderOrder = 8;
    /* ион: 9 Ca²⁺/Mg²⁺ бетте, 18 K⁺ не H⁺ ерітіндіде */
    var ca = [], kk = [], hh = [], sg = new T.SphereGeometry(1, 36, 24), mm = { Ca: atomM(T, W, "Ca"), Mg: atomM(T, W, "Mg"), K: atomM(T, W, "K"), H: atomM(T, W, "H") };
    function ion(e, L) { var o = add(sg, mm[e], 0, 0, 0, G); o.scale.setScalar(AT[e][1] * .56); L.push(o); return o; }
    for (i = 0; i < 8; i++) ion(i % 3 === 2 ? "Mg" : "Ca", ca); for (i = 0; i < 12; i++) { ion("K", kk); ion("H", hh); }
    var LB = [W.label("O", -2.35, 1.22, 1.4), W.label("A", -2.35, .75, 1.4), W.label("B", -2.35, -.15, 1.4), W.label("C", -2.35, -1.1, 1.4), W.label("R", -2.35, -1.9, 1.4)], LC = [W.label("саз бөлшегі (−)", CX - 1.2, -1.5, 1.2), W.label("Ca²⁺", 0, 0, 0), W.label("K⁺", 0, 0, 0)], am = 0, w8 = 0;
    st.set = function () { LB.forEach(function (l, i) { l.on = st.i < 5 && (!st.i || i === st.i - 1 || (st.i === 4 && i === 4)); }); w8 = 0; }; st.set();
    return { view: function () { var i = st.i; return i > 4 ? { t: [CX, -.15, 0], d: 9.4, a: 1.2 } : i ? { t: [0, [0, 1.05, .7, -.1, -1.35][i], .3], d: 9.2, a: 1.15 } : null; }, tick: function (dt, t) {
      var on = st.i > 4, hy = st.i === 6; if (on) w8 += dt; am = on ? sm((w8 % 9 - 1.5) / 2.5) * (1 - sm((w8 % 9 - 8.3) / .7)) : 0;
      ca.forEach(function (o, i) { var s = SL[[0, 2, 4, 6, 8, 10, 12, 14][i]], ex = i % 2 === 0 ? am : am * (hy ? 1 : 0), fx = -1.8 + rnd(i, 40) * 3.6, fy = .2 + rnd(i, 41) * .95; o.position.set(lerp(s[0], fx, ex) + Math.sin(t + i) * .05, lerp(-.66, fy, ex) + Math.sin(t * 1.6 + i * 2) * .03, lerp(s[1], (rnd(i, 42) - .5) * 1.8, ex)); });
      [kk, hh].forEach(function (L, q) { L.forEach(function (o, i) { var use = q ? hy : !hy; o.visible = use && on; if (!o.visible) return; var tg = i < (hy ? 12 : 8), s = SL[[0, 2, 4, 6, 8, 10, 12, 14][(hy ? i >> 1 : (i >> 1) * 2) % 8]], fx = -1.9 + rnd(i, 50) * 3.8, fy = .25 + rnd(i, 51) * 1.0, e = tg ? am : 0, dx = (i % 2 ? .23 : -.23); o.position.set(lerp(fx, s[0] + dx, e) + Math.sin(t * 1.2 + i) * .05, lerp(fy, -.74, e) + Math.sin(t * 1.9 + i) * .04, lerp((rnd(i, 52) - .5) * 1.9, s[1] + dx * .4, e)); }); });
      LC.forEach(function (l) { l.on = on; }); G.visible = on; var a = ca[4].position; LC[1].v.set(CX + a.x, a.y + .42, a.z); var b = (hy ? hh : kk)[9].position; LC[2].v.set(CX + b.x, b.y + .4, b.z); var tx = hy ? "H⁺" : "K⁺"; if (LC[2].el.textContent !== tx) LC[2].el.textContent = tx;
    } };
  } });

  /* ================= 8. Қышқыл жауынның жолы ================= */
  var AR = [
    ["Жану: SO₂ және NOₓ шығады", "S + O₂ → SO₂;  N₂ + O₂ ⇌ 2NO", "Көмір мен мұнайдағы күкірт жанғанда SO₂-ге айналады. Жоғары температурада ауаның азоты мен оттегі қосылып, NO береді."],
    ["Ауада тотығады", "SO₂ + ·OH → HOSO₂·;  NO₂ + ·OH → HNO₃", "Гидроксил радикалы SO₂ мен NO₂-ні тотықтырады. HOSO₂· радикалы ауа оттегімен SO₃ түзеді, ол сумен H₂SO₄ береді. Осы уақытта жел газды ондаған, жүздеген километрге апарады."],
    ["Бұлт тамшысында", "HSO₃⁻ + H₂O₂ → SO₄²⁻ + H⁺ + H₂O", "SO₂ тамшыда еріп, сутек пероксидімен өте тез тотығады. Бұлттағы сульфаттың едәуір бөлігі осы жолмен түзіледі."],
    ["Қышқыл жауын", "H₂SO₄ → 2H⁺ + SO₄²⁻;  HNO₃ → H⁺ + NO₃⁻", "Таза жаңбырдың pH-ы CO₂ салдарынан ≈ 5,6. Күшті қышқылдар оны төмендетеді. Құрғақ күнде де газ бен бөлшек беттерге шөгеді."],
    ["Топырақта Al³⁺ босайды", "Al(OH)₃ + 3H⁺ → Al³⁺ + 3H₂O", "H⁺ топырақтан Ca²⁺ пен Mg²⁺-ні ығыстырады, ал pH төмендегенде алюминий гидроксиді ериді. Еріген Al³⁺ тамырды зақымдап, көлге шайылады."],
    ["Көл қышқылданады", "HCO₃⁻ + H⁺ → CO₂ + H₂O", "Сілтілік таусылғанша pH баяу өзгереді, сосын күрт төмендейді. Қышқыл суда Al³⁺ балық желбезегіне шөгіп, тыныс алуын бұзады."]
  ];
  K.eco8 = stepK(AR, { cam: { az: -.38, ev: .34, d: 17.2, asp: 1.25, t: [0, .2, 0] }, scene: function (T, W, st) {
    var add = W.add, i, put = putter(T), CL = new T.Vector3(1.15, 2.35, .1);
    W.clouds[1].visible = false; W.clouds[2].visible = false;
    var cm = W.M("air", { color: "#8d99a5", roughness: 1 }), G = new T.Group(); G.position.copy(CL); W.S.add(G);
    [[0, 0, 0, .52], [.55, -.08, .05, .42], [-.58, -.1, 0, .4], [.2, .24, -.1, .42], [1, -.16, 0, .27], [-1, -.16, .05, .26], [.45, .16, .22, .33], [-.28, .2, .18, .36], [-.7, .03, -.2, .3], [.75, .05, -.22, .3]].forEach(function (s) { add(W.rough(new T.SphereGeometry(s[3], 40, 28), .06, 9), cm, s[0], s[1], s[2], G); }); G.scale.set(1, .74, .9);
    /* молекулалар: SO₂, NO₂ → H₂SO₄, HNO₃ */
    var sg = new T.SphereGeometry(1, 24, 16), mm = {}; ["S", "O", "N", "H"].forEach(function (e) { mm[e] = atomM(T, W, e); });
    function mol(L) { var g = new T.Group(); L.forEach(function (a) { var o = add(sg, mm[a[0]], a[1], a[2], a[3], g); o.scale.setScalar(AT[a[0]][1] * .42); }); W.S.add(g); return g; }
    var SO2 = [["S", 0, 0, 0], ["O", -.15, -.09, 0], ["O", .15, -.09, 0]], NO2 = [["N", 0, 0, 0], ["O", -.14, -.08, 0], ["O", .14, -.08, 0]], SU = [["S", 0, 0, 0], ["O", .16, .08, 0], ["O", -.16, .08, 0], ["O", 0, -.1, .14], ["O", 0, -.1, -.14], ["H", .08, -.16, .2], ["H", -.08, -.16, -.2]], NI = [["N", 0, 0, 0], ["O", -.14, -.08, 0], ["O", .14, -.08, 0], ["O", 0, .15, 0], ["H", .1, .2, 0]];
    var c = new T.CatmullRomCurve3([W.src.stack.clone(), new T.Vector3(-.35, 2.1, -1.4), new T.Vector3(.3, 2.35, -.7), CL.clone()]), ML = []; for (i = 0; i < 8; i++) ML.push([mol(i % 3 === 2 ? NO2 : SO2), mol(i % 3 === 2 ? NI : SU)]);
    /* жаңбыр, иондар */
    var rn = inst(T, W, new T.CapsuleGeometry(.011, .11, 4, 8), "#5d8fb5", 260); rn.castShadow = false;
    var sp = inst(T, W, new T.SphereGeometry(.026, 10, 8), "#5d8fb5", 60), hp = inst(T, W, sg, atomM(T, W, "H"), 26), al = inst(T, W, sg, atomM(T, W, "Al"), 14), cc = inst(T, W, sg, atomM(T, W, "Ca"), 10);
    var LB = { a: W.label("SO₂, NOₓ", W.src.stack.x, W.src.stack.y + .55, W.src.stack.z), b: W.label("H₂SO₄, HNO₃", .1, 2.75, -.8), c: W.label("бұлт тамшысы", CL.x, CL.y + .62, CL.z), d: W.label("pH < 5,6", 1.2, 1.15, .6), e: W.label("Al³⁺, Ca²⁺ шайылады", -.2, -.55, 2.55), f: W.label("H⁺ + Al³⁺", 2.5, -.55, 2.5) }, ks = "abcdef".split(""), rk = 0, ik = 0;
    st.set = function () { ks.forEach(function (k, i) { LB[k].on = i === st.i; }); }; st.set();
    return { view: function () { return [{ t: [-.8, .9, -.6], d: 11.5 }, { t: [.1, 1.6, -.5], d: 11 }, { t: [1.05, 2.0, .1], d: 9.5 }, { t: [.8, .8, 0], d: 13.5 }, { t: [-.2, -.2, 1.4], d: 10.5 }, { t: [2.1, -.1, 1], d: 10.5 }][st.i]; }, tick: function (dt, t) {
      var i, r = st.i >= 3 ? 1 : 0; rk += (r - rk) * Math.min(1, dt * 2); ik += ((st.i >= 4 ? 1 : 0) - ik) * Math.min(1, dt * 2);
      ML.forEach(function (m, i) { var u = (t * .09 + i / 8) % 1, x = sm((u - .42) / .12), o = c.getPoint(u, m[0].position), e = Math.min(1, u * 10, (1 - u) * 6); o.y += .1 * Math.sin(i * 2.4); o.z += .2 * Math.sin(i * 4.1); m[1].position.copy(o); m.forEach(function (g, k) { var s = e * (k ? x : 1 - x) * 1.25; g.visible = s > .02; g.scale.setScalar(s || .001); g.rotation.set(t * .6 + i, t * .8 + i * 2, 0); }); });
      for (i = 0; i < 260; i++) { var u = (t * (.55 + rnd(i, 1) * .15) + rnd(i, 2)) % 1, x = CL.x - 1.15 + rnd(i, 3) * 2.4, z = CL.z - .75 + rnd(i, 4) * 2.1; put(rn, i, x - u * .15, CL.y - .3 - u * 2.35, z, rk > .05 && i / 260 < rk ? 1 : 0); } rn.instanceMatrix.needsUpdate = true;
      for (i = 0; i < 60; i++) { var a = (t * .9 + rnd(i, 5)) % 1, rr = st.i === 2 ? 1 : 0; put(sp, i, CL.x - 1 + rnd(i, 6) * 2.1, CL.y - .34 - rnd(i, 7) * .1 + Math.sin(a * 6.28) * .03, CL.z + .1 + rnd(i, 8) * .5, rr * 1.4); } sp.instanceMatrix.needsUpdate = true;
      for (i = 0; i < 26; i++) { var q = (t * .16 + i / 26) % 1; put(hp, i, -2.4 + i % 13 * .25 + Math.sin(i * 3) * .06, lerp(.5, -.28, sm(q * 1.4)), 2.56, ik * .055 * Math.min(1, (1 - q) * 5)); } hp.instanceMatrix.needsUpdate = true;
      function flow(m, n, k, r) { for (var i = 0; i < n; i++) { var q = (t * .075 + i / n + k) % 1, x = lerp(-2.1, 3.3, q), y = q < .5 ? -.22 - .1 * Math.sin(i * 3) : lerp(-.25, -.62, sm((q - .5) * 2.4)) + .07 * Math.sin(i * 5 + t); put(m, i, x, y, 2.6, ik * r * Math.min(1, q * 8, (1 - q) * 8)); } m.instanceMatrix.needsUpdate = true; } flow(al, 14, 0, .09); flow(cc, 10, .04, .1);
      G.position.x = CL.x + Math.sin(t * .2) * .05;
    } };
  } });

  /* ================= 9. Озон: Чепмен және хлор циклі ================= */
  var OZ = [
    ["O₂ сәуледен ыдырайды", "O₂ + hν (λ < 242 нм) → 2O", "Стратосферада қысқатолқынды ультракүлгін сәуле O₂ молекуласын екі атомға бөледі. Жер бетіне мұндай сәуле жетпейді."],
    ["Озон түзіледі", "O + O₂ + M → O₃ + M", "Оттек атомы O₂-ге қосылады. M — артық энергияны алып кететін үшінші молекула (N₂ не O₂). Онсыз жаңа O₃ бірден қайта ыдырар еді."],
    ["Озон сәулені жұтады", "O₃ + hν (λ < 320 нм) → O₂ + O", "Озон Жерге қауіпті УК-сәулені осы реакцияда ұстайды. Атом қайтадан озон береді, сәуле энергиясы жылуға айналады. Сондықтан стратосфера биіктеген сайын жылынады."],
    ["Озон жойылады", "O + O₃ → 2O₂", "Табиғи тепе-теңдікті жабатын баяу реакция. Түзілу мен ыдырау теңескенде озонның тұрақты мөлшері орнайды."],
    ["Фреоннан Cl бөлінеді", "CFCl₃ + hν → CFCl₂· + Cl·", "Фреон тропосферада ыдырамайды, стратосфераға дейін көтеріледі. Онда УК-сәуле әлсіз C–Cl байланысын үзеді."],
    ["Cl озонды бұзады", "Cl· + O₃ → ClO· + O₂", "Хлор радикалы озоннан бір оттек атомын тартып алады."],
    ["Cl қайта босайды", "ClO· + O → Cl· + O₂", "Хлор өзгеріссіз қайтады, демек ол — катализатор. АҚШ EPA бағасы бойынша бір хлор атомы 100 000-нан астам озон молекуласын жоя алады."]
  ];
  var o2 = [[0, 1, 2]], o3 = [[0, 1], [1, 2]];
  var OR = [
    { hv: [0, .35], a: [["O", -.36, .35, 0, -1.7, .55, 0], ["O", .36, .35, 0, 1.7, .1, 0]], b0: [[0, 1, 2]], b1: [], l0: [["O₂", 0, 1.05]], l1: [["O", -1.7, 1.2], ["O", 1.7, .75]] },
    { a: [["O", -2.4, .75, 0, -.62, .1, 0], ["O", .5, .3, 0, 0, .52, 0], ["O", 1.2, .1, 0, .62, .1, 0], ["N", 1.8, -1.0, .3, 2.2, -1.15, .3], ["N", 2.4, -.75, .3, 2.8, -.9, .3]], b0: [[1, 2, 2], [3, 4, 3]], b1: [[0, 1], [1, 2], [3, 4, 3]], l0: [["O", -2.4, 1.4], ["O₂", .85, .95], ["M (N₂)", 2.1, -.25]], l1: [["O₃", 0, 1.2]] },
    { hv: [0, .35], a: [["O", -.62, .1, 0, -1.25, .1, 0], ["O", 0, .52, 0, -.6, .4, 0], ["O", .62, .1, 0, 1.8, .55, 0]], b0: o3, b1: [[0, 1, 2]], l0: [["O₃", 0, 1.2]], l1: [["O₂", -.95, 1.0], ["O", 1.8, 1.2]] },
    { a: [["O", -2.4, .3, 0, -1.55, .3, 0], ["O", .4, .1, 0, -.85, .3, 0], ["O", 1.02, .52, 0, 1.1, .5, 0], ["O", 1.64, .1, 0, 1.75, .2, 0]], b0: [[1, 2], [2, 3]], b1: [[0, 1, 2], [2, 3, 2]], l0: [["O", -2.4, .95], ["O₃", 1.02, 1.2]], l1: [["O₂", -1.2, .95], ["O₂", 1.45, 1.1]] },
    { hv: [.62, .5], a: [["C", 0, .2, 0, -.7, .2, 0], ["F", -.62, .55, .1, -1.3, .55, .1], ["Cl", -.25, -.5, .3, -.95, -.5, .3], ["Cl", .1, .25, -.8, -.6, .25, -.8], ["Cl", .75, .5, .15, 2.1, .7, .15]], b0: [[0, 1], [0, 2], [0, 3], [0, 4]], b1: [[0, 1], [0, 2], [0, 3]], l0: [["CFCl₃", 0, 1.3]], l1: [["CFCl₂·", -.8, 1.15], ["Cl·", 2.1, 1.4]] },
    { a: [["Cl", -2.3, .3, 0, -1.7, .2, 0], ["O", .1, .1, 0, -.98, .25, 0], ["O", .72, .52, 0, 1.1, .5, 0], ["O", 1.34, .1, 0, 1.75, .2, 0]], b0: [[1, 2], [2, 3]], b1: [[0, 1], [2, 3, 2]], l0: [["Cl·", -2.3, 1.05], ["O₃", .72, 1.2]], l1: [["ClO·", -1.35, .95], ["O₂", 1.45, 1.1]] },
    { a: [["Cl", -1.3, .2, 0, -2.1, .3, 0], ["O", -.58, .25, 0, .8, .3, 0], ["O", 2.2, .4, 0, 1.5, .35, 0]], b0: [[0, 1]], b1: [[1, 2, 2]], l0: [["ClO·", -.95, .95], ["O", 2.2, 1.05]], l1: [["Cl·", -2.1, 1.05], ["O₂", 1.15, 1.0]] }
  ];
  /* Жер көкжиегі: мұхит, құрлық, бұлт жолақтары, атмосфера қабығы */
  function limb(T, W, y) {
    var m = new T.MeshStandardMaterial({ roughness: .75 }), u = { a: W.C("#1f5f8f"), b: W.C("#3f8fb4"), l: W.C("#6f8f4e"), d: W.C("#bfa776"), w: W.C("#f6f8fa") };
    m.onBeforeCompile = function (s) {
      s.uniforms.uTm = W.time; for (var k in u) s.uniforms["e" + k] = { value: u[k] };
      s.vertexShader = "varying vec3 vWq;\n" + s.vertexShader.replace("#include <project_vertex>", "#include <project_vertex>\nvWq = position;");
      s.fragmentShader = X.NS + "uniform vec3 ea, eb, el, ed, ew;\nfloat f5( vec3 p ) { float s = 0., k = .5; for ( int i = 0; i < 5; i ++ ) { s += k * vn( p ); p = p * 2.07 + 3.1; k *= .5; } return s; }\n" + s.fragmentShader.replace("#include <color_fragment>", "#include <color_fragment>\nfloat h = f5( vWq * .55 + 2. ), sh = smoothstep( .5, .52, h ); vec3 q = mix( mix( ea, eb, smoothstep( .36, .5, h ) ), mix( el, ed, smoothstep( .52, .68, h + .1 * f5( vWq * 2.3 ) ) ), sh );\nvec3 pw = vWq * vec3( .5, .9, .8 ) + .7 * f5( vWq * .7 + uTm * .01 ); float cl = smoothstep( .5, .72, f5( pw * 1.5 + 9. ) ); diffuseColor.rgb = mix( q, ew, cl * .92 );");
    };
    var e = W.add(new T.SphereGeometry(9, 128, 96), m, 0, y - 9, -1.5); e.castShadow = false;
    [[9.18, .2, "#7fbbe6"], [9.42, .12, "#8fc6ee"], [9.8, .07, "#a9d5f5"]].forEach(function (p) { var m = W.add(new T.SphereGeometry(p[0], 96, 64), new T.MeshBasicMaterial({ color: W.C(p[2]), transparent: true, opacity: p[1], depthWrite: false }), 0, y - 9, -1.5); m.castShadow = m.receiveShadow = false; }); return e;
  }
  X.limb = limb;
  K.eco9 = stepK(OZ, { own: 1, cam: { az: -.16, ev: .14, asp: 1.35, d: 11.4, t: [0, -.05, 0] }, scene: function (T, W, st) {
    var e = limb(T, W, -1.15), R = reactor(T, W, OR, 1.12); W.label("стратосфера", -2.1, -1.0, 1).el.style.opacity = ".75";
    st.set = function () { R.set(st.i); }; st.set();
    return { tick: function (dt, t) { e.rotation.y = t * .012; R.tick(dt, t); } };
  } });

  /* ================= 10. Жылыжай әсері ================= */
  function dF(c) { return 5.35 * Math.log(c / 278); }
  function nf(x, k) { return x.toFixed(k).replace(".", ",").replace("-", "−"); }
  K.eco10 = {
    cam: { az: -.34, ev: .3, d: 17.8, asp: 1.25, t: [0, .35, 0] },
    html: '<label class="eco-rg"><span>CO₂ концентрациясы <b></b></span><input type="range" min="278" max="1112" step="1" value="423"></label><div class="eco-bt" role="group" aria-label="CO₂ мәні">' + [[278, "1750 ж."], [423, "2024 ж."], [556, "екі есе"], [1112, "төрт есе"]].map(function (q) { return '<button type="button" data-p="' + q[0] + '">' + q[0] + " <small>" + q[1] + "</small></button>"; }).join("") + '</div><div class="eco-bars"><div><span>ΔF, Вт/м²</span><i><u style="background:#d9662b"></u></i><b></b></div></div><div class="eco-tx" aria-live="polite"><div class="eco-eq">ΔF = 5,35 · ln(C / 278)</div><p></p></div><div class="eco-ft"><span class="eco-kd" style="margin:0"><i style="background:#f0b429"></i>көрінетін жарық <i class="h"></i>жылу сәулесі</span></div>',
    ui: function (el, st) {
      st.p = 423; var r = el.querySelector("input"), o = el.querySelector(".eco-rg b"), u = el.querySelector(".eco-bars u"), b = el.querySelector(".eco-bars b"), p = el.querySelector(".eco-tx p");
      function show() { var f = dF(st.p); r.value = st.p; o.textContent = st.p + " ppm"; press(el, "data-p", st.p); u.style.width = f / 7.5 * 100 + "%"; b.textContent = (f > .005 ? "+" : "") + nf(f, 2); p.textContent = st.p < 300 ? "Табиғи жылыжай әсері: су буы мен CO₂ жер бетінің жылу сәулесін жұтып, бір бөлігін кері қайтарады. Онсыз Жердің орташа температурасы 0 °C-тан төмен болар еді." : st.p < 470 ? "Қазіргі ауа. Қосымша CO₂ жылу сәулесінің ғарышқа шығуын азайтады, Жер алған энергиясынан аз қайтарады, сондықтан жылынады." : st.p < 800 ? "CO₂ екі еселенсе, қосымша әсер ≈ 3,7 Вт/м². IPCC (AR6) бағасы бойынша ұзақ мерзімде бұл ≈ 3 °C жылыну береді, ықтимал аралық 2,5–4 °C." : "CO₂ төрт есе артса, әсер төрт есе емес, тек екі есе күшейеді: 2 · 3,7 = 7,4 Вт/м². Тәуелділік логарифмдік, себебі жұту жолағының ортасы қаныққан."; if (st.set) st.set(); }
      r.addEventListener("input", function () { st.p = +r.value; show(); }); all(el, "[data-p]").forEach(function (q) { q.onclick = function () { st.p = +q.getAttribute("data-p"); show(); }; }); show();
    },
    scene: function (T, W, st) {
      var i, put = putter(T), N = 60, sg = new T.SphereGeometry(1, 20, 14), cM = inst(T, W, sg, atomM(T, W, "C"), N), oM = inst(T, W, sg, atomM(T, W, "O"), N * 2);
      W.clouds.forEach(function (c) { c.scale.multiplyScalar(.8); }); W.clouds[0].userData.x = -3; W.clouds[2].userData.x = 3.1; W.clouds[1].position.z = -2;
      var P = []; for (i = 0; i < N; i++) P.push([-3.7 + rnd(i, 1) * 7.4, 1.55 + rnd(i, 2) * 1.05, -2 + rnd(i, 3) * 4, rnd(i, 4) * 6.28]);
      /* күн сәулесі: сол жақтан төмен; жылу сәулесі: жерден жоғары, жартысы газдан кері */
      function wave(col, n, amp, len) { var pt = []; for (var i = 0; i <= 70; i++) pt.push(new T.Vector3(Math.sin(i / 70 * 6.283 * n) * amp, i / 70 * len, 0)); var g = W.merge([[new T.TubeGeometry(new T.CatmullRomCurve3(pt), 110, .026, 8), W.C(col)], [new T.ConeGeometry(.075, .18, 14).translate(0, len + .07, 0), W.C(col)]]); return g; }
      function rays(col, n, amp, len, k) { return inst(T, W, wave(col, n, amp, len), new T.MeshStandardMaterial({ color: W.C(col), emissive: W.C(col), emissiveIntensity: .55, roughness: .5 }), k); }
      var su = rays("#f0b429", 5, .035, .75, 14), up = rays("#c9402f", 2.5, .06, .7, 26); su.castShadow = up.castShadow = false;
      var m4 = new T.Matrix4(), q4 = new T.Quaternion(), e = new T.Euler(), v = new T.Vector3(), s = new T.Vector3(), a = 0, ho = new T.Vector3();
      function ray(m, i, x, y, z, rot, k) { m4.compose(v.set(x, y, z), q4.setFromEuler(e.set(0, 0, rot)), s.setScalar(k || .0001)); m.setMatrixAt(i, m4); }
      W.label("күн сәулесі", -3.2, 3.15, .4); W.label("жылу сәулесі", .9, .95, 1.6); W.label("жылыжай газдары", 1.7, 2.75, 0);
      st.set = function () {}; a = st.p;
      return { tick: function (dt, t) {
        a += (st.p - a) * Math.min(1, dt * 3); var n = a / 1112 * N, abs = cl(.42 + .16 * Math.log(a / 278) / Math.LN2);
        P.forEach(function (p, i) { var k = cl(n - i), x = p[0] + Math.sin(t * .3 + p[3]) * .12, y = p[1] + Math.sin(t * .5 + p[3] * 2) * .06, r = t * .4 + p[3], dx = Math.cos(r) * .13, dy = Math.sin(r) * .13; put(cM, i, x, y, p[2], .082 * k); put(oM, i * 2, x + dx, y + dy, p[2], .078 * k); put(oM, i * 2 + 1, x - dx, y - dy, p[2], .078 * k); }); cM.instanceMatrix.needsUpdate = oM.instanceMatrix.needsUpdate = true;
        for (i = 0; i < 14; i++) { var u = (t * .2 + rnd(i, 7)) % 1, x0 = -5.1 + i % 7 * .95, z0 = i < 7 ? 1.3 : -.6; ray(su, i, x0 + u * 1.9, 3.7 - u * 3.5, z0, Math.PI + .5, Math.min(1, u * 6, (1 - u) * 7)); } su.instanceMatrix.needsUpdate = true;
        for (i = 0; i < 26; i++) { var w = (t * .15 + rnd(i, 8)) % 1, cy = Math.floor(t * .15 + rnd(i, 8)), hit = rnd(i + cy * 31, 9) < abs, x = -3.3 + (i % 13) * .53, z = i < 13 ? 1.7 : .1, ym = 1.45 + rnd(i, 10) * .5; if (w < .5 || !hit) { var y = .35 + w * 2 * (ym - .5) * (hit ? 1 : 1.25); ray(up, i, x, y, z, 0, Math.min(1, w * 10, hit ? (.5 - w) * 12 : (1 - w) * 8)); } else { var d = (w - .5) * 2; ray(up, i, x + .14, ym + .5 - d * (ym - .1), z, Math.PI, Math.min(1, d * 6, (1 - d) * 6)); } } up.instanceMatrix.needsUpdate = true;
      } };
    }
  };
  all(document, ".eco-3d").forEach(function (e) { CHB_ECO3D.mount(e, e.getAttribute("data-k")); });
})();
/* ECO3D3-END */