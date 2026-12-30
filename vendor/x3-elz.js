/* chembilim · 3D түсіндірме: «Электролиз» (V296). Үш ерітінді бір қондырғыда: CuCl₂, NaCl (фенолфталеинмен), CuSO₄.
   Бөлшектер мен көпіршіктер — схема, масштабсыз. Фарадей заңының мысалы: I = 2 А, t = 30 мин. */
(function () {
  var X = window.X3D, H = window.X3H, B = window.X3B, T = window.THREE; if (!X || !H || !B || !T || X.elz) return;
  X.elz = {
    q: "Электролизде электродтарда не бөлінеді?", theme: "dark", bg: ["#43525f", "#0f151b"], fov: 34, exposure: .86, dmin: 4, dmax: 28, noPorts: 1,
    steps: [
      { t: "Қондырғы", d: "Стаканда <b>CuCl₂</b> ерітіндісі, екі <b>графит</b> электрод және тұрақты ток көзі. Теріс полюске жалғанған электрод — <b>катод</b>, оң полюске жалғанғаны — <b>анод</b>. Реакция өздігінен жүрмейді, оған сырттан энергия беріледі.", cam: [.22, .26, 13.5], tg: [0, 2.3, 0] },
      { t: "Иондар қозғалады", d: "Ток қосылғанда <b>катиондар</b> (Cu²⁺, қызғылт сары) катодқа, <b>аниондар</b> (Cl⁻, жасыл) анодқа қарай жылжиды. Ерітіндіде токты электрондар емес, <b>иондар</b> тасиды.", cam: [0, .16, 8.6], tg: [0, 1.6, 0] },
      { t: "Катод: мыс қонады", d: "Катодқа ток көзінен электрон келеді. Cu²⁺ оны қабылдап, металға айналады: <b>Cu²⁺ + 2e⁻ → Cu</b>. Бұл — тотықсыздану. Графит қызыл-қоңыр мыспен қапталады.", cam: [-.45, .16, 5.6], tg: [-1.05, 1.5, 0] },
      { t: "Анод: хлор бөлінеді", d: "Анод иондардан электрон алады: <b>2Cl⁻ → Cl₂ + 2e⁻</b>. Бұл — тотығу. Сарғыш-жасыл улы газ бөлінеді, сондықтан тәжірибені тартпа шкафта жасайды.", cam: [.45, .16, 5.6], tg: [1.05, 1.6, 0] },
      { t: "NaCl: натрий бөлінбейді", d: "Ерітіндіні NaCl-ға ауыстырдық. Na⁺ суда тотықсызданбайды, орнына су реакцияға түседі: <b>2H₂O + 2e⁻ → H₂ + 2OH⁻</b>. Катод маңында сілті жиналып, фенолфталеин <b>қызарады</b>. Анодта бұрынғыдай хлор бөлінеді.", cam: [-.15, .18, 9], tg: [0, 1.7, 0] },
      { t: "CuSO₄: анодта оттек", d: "SO₄²⁻ суда тотықпайды, оның орнына су тотығады: <b>2H₂O → O₂ + 4H⁺ + 4e⁻</b>. Катодта мыс бөлінеді. Фарадей заңы бойынша 2 А ток 30 минутта <b>m = M·I·t/(z·F) = 63,55·2·1800/(2·96485) ≈ 1,19 г</b> мыс береді.", cam: [.2, .22, 10.5], tg: [0, 2, 0] }
    ],
    labels: [
      { p: [-1.05, 3.75, 0], t: "Катод (−)", u: "тотықсыздану", o: [-90, -10], s: [0, 1, 2, 4, 5] }, { p: [1.05, 3.75, 0], t: "Анод (+)", u: "тотығу", o: [90, -10], s: [0, 1, 3, 4, 5] },
      { p: [0, 5.2, -1.6], t: "Тұрақты ток көзі", u: "4,5 В · 2 А", o: [70, -40], s: [0] }, { p: [1.6, .7, 1.2], t: "CuCl₂ ерітіндісі", u: "Cu²⁺ және Cl⁻", o: [90, 30], s: [0] },
      { p: [-1.25, 1.3, .15], t: "Cu", u: "қызыл-қоңыр қабат", o: [-90, 20], s: [2, 5] }, { p: [1.25, 2.3, .15], t: "Cl₂ ↑", u: "сарғыш-жасыл газ", o: [90, 10], s: [3, 4] },
      { p: [-1.25, 2.3, .15], t: "H₂ ↑", u: "түссіз газ", o: [-90, 10], s: [4] }, { p: [-1.5, .8, .6], t: "OH⁻", u: "фенолфталеин қызарды", o: [-90, 40], s: [4] }, { p: [1.25, 2.3, .15], t: "O₂ ↑", u: "түссіз газ", o: [90, 10], s: [5] }
    ],
    build: function (U) {
      var S = U.scene, C = B.C, i, O = new T.Object3D(), rnd = H.rnd, low = B.low; H.lights(U, { sky: 0xffffff, gnd: 0x8a92a0, hi: .3, ki: 1.3 }); B.light(U, {}); B.desk(U, { r: 13, info: ["Зертхана үстелі", "Хлор улы, сондықтан бұл тәжірибе тартпа шкафта жүргізіледі."] });
      var R = 2.2, G = 2.75, gm = B.glass(B.own(new T.MeshPhysicalMaterial({ side: T.DoubleSide }))), bk = new T.Mesh(B.beaker(R, 3.3), gm); bk.renderOrder = 4; bk.userData.info = ["Стакан", "Екі электрод бір ерітіндіде тұрады: гальваникалық элементтен айырмасы осында."]; S.add(bk); B.sh(U, 0, 0, 6.2, 6.2, .6);
      var lm = B.liq(B.own(new T.MeshPhysicalMaterial({ color: C(0x3fa7a0), transparent: true, opacity: .34 }))), lq = new T.Mesh(B.liquid(R * .945, .1, G), lm); lq.renderOrder = 1; lq.userData.info = function () { return [["CuCl₂ ерітіндісі", "Cu²⁺ және Cl⁻ иондары бар. Түсі көк-жасыл."], ["NaCl ерітіндісі", "Na⁺ және Cl⁻ иондары, бірнеше тамшы фенолфталеин."], ["CuSO₄ ерітіндісі", "Cu²⁺ және SO₄²⁻ иондары. Түсі көк."]][mode]; }; S.add(lq);
      var mode = 0, COL = [C(0x3fa7a0), C(0xb9d6e2), C(0x2f86d8)], OP = [.34, .36, .38], cs = B.caus(U, 1.5, 1.2, 4.6, 4.2, 0x7fd6cc, .16);
      /* электродтар мен ұстағыш */
      var gr = B.std({ color: 0x33383d, roughness: .62, metalness: .25 }), rods = [-1.05, 1.05].map(function (x, k) { var m = new T.Mesh(new T.CylinderGeometry(.17, .17, 3.5, 32), gr); m.position.set(x, 2.15, 0); m.castShadow = true; m.userData.info = k ? ["Анод (+)", "Графит инертті: өзі тотықпайды, тек электрон алады."] : ["Катод (−)", "Осы электродқа ток көзінен электрон келеді."]; S.add(m); return m; });
      var bar = new T.Mesh(B.rbox(3.6, .2, .5, .06), B.std({ color: 0x2c4650, roughness: .55 })); bar.position.set(0, 3.55, 0); bar.castShadow = true; bar.userData.info = ["Электрод ұстағыш", "Электродтарды бір-біріне тигізбей ұстайды."]; S.add(bar);
      [-1.05, 1.05].forEach(function (x, k) { var c = new T.Mesh(new T.CylinderGeometry(.1, .1, .22, 20), B.std({ color: k ? 0xc0392b : 0x22272c, roughness: .5 })); c.position.set(x, 3.98, 0); S.add(c); });
      /* ток көзі */
      var ps = new T.Group(), bx = new T.Mesh(B.rbox(2.9, 1.5, 1.2, .1), B.std({ color: 0xd8dcd9, roughness: .5 })); bx.castShadow = bx.receiveShadow = true; ps.add(bx); var cv = document.createElement("canvas"); cv.width = 256; cv.height = 96; var g = cv.getContext("2d"); g.fillStyle = "#0b1a14"; g.fillRect(0, 0, 256, 96); g.fillStyle = "#6dff9a"; g.font = "bold 42px monospace"; g.textAlign = "center"; g.fillText("4,5V 2,0A", 128, 62); var tx = new T.CanvasTexture(cv); tx.colorSpace = T.SRGBColorSpace;
      var sc = new T.Mesh(new T.PlaneGeometry(1.7, .62), B.own(new T.MeshBasicMaterial({ map: tx }))); sc.position.set(0, .25, .611); sc.userData.keep = 1; ps.add(sc); [[-.9, 0x22272c], [.9, 0xc0392b]].forEach(function (q) { var k = new T.Mesh(new T.CylinderGeometry(.1, .12, .2, 24), B.std({ color: q[1], roughness: .4 })); k.rotation.x = Math.PI / 2; k.position.set(q[0], -.4, .66); ps.add(k); }); ps.position.set(0, .76, -4.1); ps.userData.info = ["Тұрақты ток көзі", "Электрондарды анодтан сорып алып, катодқа айдайды."]; S.add(ps); B.sh(U, 0, -4.1, 4.6, 2.8, .7);
      var W = [new T.CatmullRomCurve3([[-.9, .36, -3.4], [-1.7, .7, -3], [-2.75, 2.6, -2.2], [-2.1, 4.75, -.8], [-1.05, 4.55, 0], [-1.05, 4.05, 0]].map(function (p) { return new T.Vector3(p[0], p[1], p[2]); })), new T.CatmullRomCurve3([[1.05, 4.05, 0], [1.05, 4.55, 0], [2.1, 4.75, -.8], [2.75, 2.6, -2.2], [1.7, .7, -3], [.9, .36, -3.4]].map(function (p) { return new T.Vector3(p[0], p[1], p[2]); }))];
      W.forEach(function (c, k) { var m = new T.Mesh(new T.TubeGeometry(c, 90, .05, 10, false), B.std({ color: k ? 0xc63a2c : 0x24292e, roughness: .5 })); m.castShadow = true; m.userData.info = ["Сым", k ? "Электрондар анодтан ток көзіне қайтады." : "Электрондар ток көзінен катодқа келеді."]; S.add(m); });
      X.elz.labels[2].p = [0, 1.7, -3.6];
      var NE = 26, ep = H.pts(NE, .36, U.glow, false); ep.userData.keep = 1; S.add(ep);
      /* иондар */
      function inst(n, r, h, info) { var m = new T.InstancedMesh(new T.SphereGeometry(r, low ? 14 : 20, low ? 10 : 14), B.atom(B.own(new T.MeshStandardMaterial({ color: C(h) }))), n); m.userData.info = info; m.frustumCulled = false; m.renderOrder = 2; S.add(m); return m; }
      var NC = 26, NA = 34, ct = inst(NC, .085, 0xe8853a, function () { return mode === 1 ? ["Na⁺ иондары", "Катодқа жылжиды, бірақ суда тотықсызданбайды."] : ["Cu²⁺ иондары", "Катодқа жылжып, 2 электрон қабылдайды."]; }), an = inst(NA, .1, 0x46b35a, function () { return mode === 2 ? ["SO₄²⁻ иондары", "Анодқа жылжиды, бірақ суда тотықпайды."] : ["Cl⁻ иондары", "Анодқа жылжып, электронын береді."]; });
      var CA = [C(0xe8853a), C(0x9a6be0), C(0xe8853a)], AN = [C(0x46b35a), C(0x46b35a), C(0xe3c33a)];
      function seed(n, k) { var a = []; for (var j = 0; j < n; j++) { var q = rnd(j * 3 + k) * 6.283, r = Math.sqrt(rnd(j * 5 + k + 1)) * 1.85; a.push({ x: r * Math.cos(q), z: r * Math.sin(q), y: .3 + 2.2 * rnd(j * 7 + k + 2), s: rnd(j + k), v: .5 + .6 * rnd(j * 11 + k) }); } return a; }
      var CI = seed(NC, 3), AI = seed(NA, 77);
      function drift(L, m, tx0, dt, t, gone) { L.forEach(function (p, j) { if (dt) { var dx = tx0 - p.x, dz = -p.z, d = Math.sqrt(dx * dx + dz * dz); if (d < .3) { if (gone) { var s = tx0 > 0 ? -1 : 1, q = (rnd(j + Math.floor(t * 7)) - .5) * 2; p.x = s * (1.3 + .5 * Math.abs(q)); p.z = q * 1.2; p.y = .3 + 2.2 * rnd(j * 3 + Math.floor(t * 5)); if (Math.abs(p.x - s * 1.05) < .3 && Math.abs(p.z) < .3) p.z = .5; } } else { p.x += dx / d * p.v * dt * .42; p.z += dz / d * p.v * dt * .42; } } var w = .03 * Math.sin(t * 2.1 + p.s * 40); O.position.set(p.x, p.y + w, p.z + w); O.rotation.set(0, 0, 0); O.scale.setScalar(1); O.updateMatrix(); m.setMatrixAt(j, O.matrix); }); m.instanceMatrix.needsUpdate = true; }
      /* мыс қабаты */
      var ND = low ? 420 : 900, cu = new T.InstancedMesh(new T.IcosahedronGeometry(1, 0), B.std({ color: 0xd9602c, metalness: .45, roughness: .42, envMapIntensity: 1.1 }), ND), CD = []; cu.userData.info = ["Мыс қабаты", "Масса Фарадей заңы бойынша өткен зарядқа пропорционал: m = M·I·t/(z·F)."]; cu.frustumCulled = false; S.add(cu);
      for (i = 0; i < ND; i++) CD.push([rnd(i) * 6.283, .44 + 2.26 * rnd(i + 900), .02 + .035 * rnd(i + 40), rnd(i + 77)]);
      var slv = new T.Mesh(new T.CylinderGeometry(1, 1, 2.3, 32), B.std({ color: 0xc4552a, metalness: .4, roughness: .55 })); slv.position.set(-1.05, 1.57, 0); slv.visible = false; slv.userData.info = cu.userData.info; S.add(slv);
      var grow = 0; function dep() { slv.visible = grow > .15; slv.scale.set(.168 + .02 * grow, 1, .168 + .02 * grow); CD.forEach(function (d, j) { var k = Math.max(0, Math.min(1, (grow - d[3] * .75) * 4)), r = .17 + .012 * grow; O.position.set(-1.05 + r * Math.cos(d[0]), d[1], r * Math.sin(d[0])); O.rotation.set(d[0] * 3, d[1] * 5, 0); O.scale.setScalar(Math.max(.0001, d[2] * k)); O.updateMatrix(); cu.setMatrixAt(j, O.matrix); }); cu.instanceMatrix.needsUpdate = true; } dep();
      /* көпіршіктер */
      var NB = 46, bm = B.glass(B.own(new T.MeshPhysicalMaterial({})), 1.6); function bub(x, info) { var m = new T.InstancedMesh(new T.SphereGeometry(1, 14, 10), bm, NB); m.frustumCulled = false; m.renderOrder = 3; m.userData.info = info; m._x = x; S.add(m); return m; }
      var ba = bub(1.05, function () { return mode === 2 ? ["O₂ көпіршіктері", "2H₂O → O₂ + 4H⁺ + 4e⁻"] : ["Cl₂ көпіршіктері", "2Cl⁻ → Cl₂ + 2e⁻. Хлор улы газ."]; }), bc = bub(-1.05, ["H₂ көпіршіктері", "2H₂O + 2e⁻ → H₂ + 2OH⁻"]);
      function rise(m, t, on) { for (var j = 0; j < NB; j++) { var f = (t * (.22 + .16 * rnd(j)) + rnd(j + 9)) % 1, a = rnd(j + 21) * 6.283 + f * 2, r = .2 + .16 * f, y = .5 + 2 * rnd(j + 33), Y = y + (G - y) * f; O.position.set(m._x + r * Math.cos(a), Y, r * Math.sin(a)); O.rotation.set(0, 0, 0); O.scale.setScalar(on ? .018 + .04 * f : .0001); O.updateMatrix(); m.setMatrixAt(j, O.matrix); } m.instanceMatrix.needsUpdate = true; m.visible = on; }
      /* фенолфталеин бұлты және хлор түсі */
      function puff(h, x, y, s) { var a = []; for (var j = 0; j < 9; j++) { var m = new T.Sprite(B.own(new T.SpriteMaterial({ map: U.glow, color: C(h), transparent: true, opacity: 0, depthWrite: false }))); m.renderOrder = 2; m.userData.keep = 1; m._p = [x + (rnd(j + s) - .5) * .7, y + (rnd(j + s + 5) - .5) * 1.9, (rnd(j + s + 9) - .5) * .7, 1.1 + .7 * rnd(j + s + 3)]; S.add(m); a.push(m); } return a; }
      var pk = puff(0xe0287f, -1.15, 1.35, 4), cg = puff(0xb8c83a, 1.05, 3.1, 60), pv = 0, gv = 0, was = -1;
      return { update: function (dt, t, s) {
        mode = s === 4 ? 1 : s === 5 ? 2 : 0; if (s !== was) { if (s === 2 || (s >= 4 && was < 4)) grow = s === 2 ? .05 : grow; was = s; ct.material.color.copy(CA[mode]); an.material.color.copy(AN[mode]); }
        var run = s >= 1, gt = s === 0 ? 0 : s === 1 ? .12 : s === 4 ? 0 : 1, sp = Math.min(1, dt * (s === 2 || s === 5 ? .35 : 1.2)); if (Math.abs(gt - grow) > .002) { grow += (gt - grow) * sp; dep(); }
        var gh = lq.userData.m0 && lq.material !== lq.userData.m0; lm.color.lerp(COL[mode], Math.min(1, dt * 2)); if (!gh) lm.opacity += (OP[mode] - lm.opacity) * Math.min(1, dt * 2);
        drift(CI, ct, -1.05, run ? dt : 0, t, mode !== 1 || true); drift(AI, an, 1.05, run ? dt : 0, t, true); rise(ba, t, run && s !== 2 || s === 5); rise(bc, t, s === 4);
        pv += ((s === 4 ? 1 : 0) - pv) * Math.min(1, dt * .8); gv += ((s === 3 || s === 4 ? 1 : 0) - gv) * Math.min(1, dt); pk.forEach(function (m, j) { m.material.opacity = .34 * pv; m.position.set(m._p[0] + .05 * Math.sin(t + j), m._p[1], m._p[2]); m.scale.setScalar(m._p[3] * (.5 + .5 * pv)); }); cg.forEach(function (m, j) { m.material.opacity = .1 * gv; m.position.set(m._p[0] + .06 * Math.sin(t * .7 + j), 2.95 + ((t * .12 + j / 9) % 1) * .5, m._p[2]); m.scale.setScalar(m._p[3] * .8); });
        var p = ep.geometry.attributes.position.array, q = ep.geometry.attributes.color.array; for (var j = 0; j < NE; j++) { var w = W[j % 2], f = (t * .16 + j / NE) % 1, v = w.getPointAt(f); p[3 * j] = v.x; p[3 * j + 1] = run ? v.y : -99; p[3 * j + 2] = v.z; q[3 * j] = .25; q[3 * j + 1] = .6; q[3 * j + 2] = 1; } ep.geometry.attributes.position.needsUpdate = ep.geometry.attributes.color.needsUpdate = true;
        cs.material.color.copy(COL[mode]);
      } };
    }
  };
  if (window.X3LIST && !window.X3LIST.some(function (l) { return l[0] === "elz"; })) window.X3LIST.push(["elz", "Электролиз", "CuCl₂, NaCl, CuSO₄: катод пен анодта не бөлінеді", "⚡"]);
  window.X3ELZ = 1;
})();
