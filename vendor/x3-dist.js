/* chembilim · 3D түсіндірме: «Мұнай фракциялары» (V190, нөлден жаңа)
   Атмосфералық айдау қондырғысы (АТ): резервуар → сорғы → жылу алмастырғыш → электродегидратор → құбырлы пеш →
   ректификациялық колонна (тарелкалар, қалпақшалар, перетоктар) → ауамен салқындатқыш → флегма сыйымдылығы →
   бүйір стриппинг-колонналар → өнім резервуарлары. Мазут → вакуумдық айдауға.
   Дереккөздер: Penn State FSC 432 «Atmospheric and Vacuum Distillation Units»; J. Jechura, Colorado School of Mines,
   «Crude Units» (CBEN409); ҚР Энергетика министрлігі (зауыттар қуаты).
   Режимдер қозғалтқыштікі: Сырты · Ішкі · Сызба · Рентген · Химизм — өзгертілмейді. */
(function () {
  var X = window.X3D, H = window.X3H; if (!X || !H || !window.THREE) return;
  var old = X.dist || {};
  /* Фракциялар (нақты зауыт деректері, ҚТ — қайнау температурасы) */
  var F = {
    gas: { n: "Газ", u: "C₁–C₄ · пропан, бутан", c: 0xbfe0ff },
    ln: { n: "Жеңіл бензин", u: "C₅–C₆ · ҚТ 30–100 °C", c: 0xffe680 },
    hn: { n: "Ауыр бензин", u: "C₇–C₁₀ · ҚТ 100–180 °C", c: 0xffc94a },
    ke: { n: "Керосин", u: "C₁₀–C₁₄ · ҚТ 180–250 °C", c: 0xffa040 },
    di: { n: "Дизель отыны", u: "C₁₄–C₂₀ · ҚТ 250–350 °C", c: 0xe0782a },
    re: { n: "Мазут", u: "C₂₀ және ауыр · ҚТ >350 °C", c: 0x7a4a26 },
    crude: { c: 0xb07a35 }, hot: { c: 0xff7a30 }, steam: { c: 0xeaf6ff }, water: { c: 0x4aa8ff }
  };
  var Y = { top: 10.9, hn: 9.2, ke: 7.3, di: 5.3, flash: 2.3, bot: .9 };  /* колоннадағы деңгейлер */
  var R0 = 1.3, P0 = Math.PI * .25, PL = Math.PI * 1.5;                    /* колонна радиусы және кесінді */

  X.dist = {
    q: "Мұнай фракциялары", theme: "warm", bg: ["#3b3029", "#0b0908"], fov: 34, exposure: 1.0, dmin: 7, dmax: 52,
    kz: '<p>Қазақстанда үш ірі мұнай өңдеу зауыты бар: <b>Атырау</b> (1945 жылдан), <b>Павлодар</b> (1978) және <b>Шымкент</b> (1985). Үшеуі бірге жылына шамамен <b>18 млн тонна</b> мұнай өңдейді. Жаңарту жоспары бойынша Шымкент зауытының қуаты 6-дан 12 млн тоннаға, Павлодардікі 9 млн тоннаға, Атыраудікі 6,7 млн тоннаға дейін артады (ҚР Энергетика министрлігі).</p><p>Шикі мұнай <b>Теңіз, Қашаған, Қарашығанақ</b> кен орындарынан келеді. Әр зауыттың басты қондырғысы — осы атмосфералық айдау (АТ): мұнай алдымен осында фракцияларға бөлінеді.</p>',
    micro: old.micro,
    steps: [
      { t: "Шикізат және тұзсыздандыру", d: "Шикі мұнай резервуардан <b>сорғымен</b> алынып, <b>жылу алмастырғыштарда</b> ыстық өнімдердің жылуымен 120–150 °C-қа дейін қызады. <b>Электродегидраторда</b> мұнайды сумен жуады, электр өрісі тұзды су тамшыларын біріктіріп, түбіне шөктіреді. Тұз қалса, құбырлар мен колонна тот басады.", cam: [-.5, .28, 19], tg: [-7.4, 2.0, 0] },
      { t: "Құбырлы пеш: 330–370 °C", d: "Мұнай пештің ішіндегі иілген құбырлар арқылы өтіп, жалынмен <b>330–370 °C</b>-қа дейін қызады. Бұдан ыстық болмайды: ауыр молекулалар ыдырап (крекинг), құбырда кокс түзіледі. Мұнайдың бір бөлігі буға айналып, колоннаның <b>булану аймағына</b> кіреді.", cam: [-.25, .2, 13], tg: [-4.6, 2.6, 0] },
      { t: "Колонна және тарелкалар", d: "Колоннада <b>30-ға жуық тарелка</b> бар. Бу жоғары көтеріліп, әр тарелкадағы сұйық арқылы <b>қалпақшалардан</b> көпіршіп өтеді, ал сұйық <b>перетоктармен</b> төмен ағады. Төменде ≈350 °C, жоғарыда ≈100–120 °C: әр зат өз қайнау температурасына сай деңгейде сұйыққа айналады.", cam: [.4, .14, 21], tg: [0, 6.2, 0] },
      { t: "Жоғарғы бөлік: газ және жеңіл бензин", d: "Колоннаның басынан шыққан буды <b>ауамен салқындатқыш</b> суытады. <b>Флегма сыйымдылығында</b> ол үшке бөлінеді: газ (C₁–C₄), жеңіл бензин және су. Бензиннің бір бөлігі <b>флегма</b> ретінде колоннаға қайта құйылып, бөлінуді дәлдейді.", cam: [.7, .26, 17], tg: [3.6, 7, 0] },
      { t: "Бүйір өнімдер", d: "Колоннаның бүйірінен үш өнім алынады: <b>ауыр бензин</b> (100–180 °C), <b>керосин</b> (180–250 °C), <b>дизель</b> (250–350 °C). Олар <b>стриппинг-колонналарда</b> су буымен үрленіп, жеңіл қоспалардан тазарады, ал бөлінген бу негізгі колоннаға қайтады.", cam: [.55, .16, 17], tg: [1.8, 5.6, 0] },
      { t: "Мазут және өнімдер", d: "Колоннаның түбінен 350 °C-тан жоғары қайнайтын <b>мазут</b> шығады. Оны су буымен үрлеп, ішіндегі жеңіл бөлігін ажыратады да, <b>вакуумдық айдауға</b> жібереді: одан майлау майлары мен битум алынады. Дайын өнімдер резервуарларға жиналады.", cam: [.08, .3, 34], tg: [2.2, 2.6, -1.5] }
    ],
    labels: [
      { p: [-13.4, 2.7, 0], t: "Шикі мұнай", u: "резервуар", o: [-40, -30], s: [0, 0] },
      { p: [-10.6, 1.4, 0], t: "Жылу алмастырғыш", u: "120–150 °C дейін", o: [-30, 40], s: [0, 0] },
      { p: [-7.9, 1.6, 0], t: "Электродегидратор", u: "тұзды су бөлінеді", o: [40, -46], s: [0, 0] },
      { p: [-5.2, 3.7, 0], t: "Құбырлы пеш", u: "330–370 °C", o: [-60, -30], s: [1, 1] },
      { p: [-2.2, 2.3, 0], t: "Мұнай буы колоннаға", u: "булану аймағы", o: [10, 50], s: [1, 1] },
      { p: [0, Y.top - .4, 0], t: "≈100–120 °C", u: "колоннаның басы", o: [-70, -10], s: [2, 2] },
      { p: [0, 6.2, 0], t: "Тарелкалар", u: "≈30 тарелка", o: [-80, 10], s: [2, 2] },
      { p: [0, 2.0, 0], t: "≈350 °C", u: "колоннаның түбі", o: [-90, -40], s: [2, 2] },
      { p: [4.9, 8.4, 0], t: "Ауамен салқындатқыш", u: "желдеткіштер", o: [40, -40], s: [3, 3] },
      { p: [5.2, 4.3, 0], t: "Флегма сыйымдылығы", u: "газ · бензин · су", o: [60, 10], s: [3, 3] },
      { p: [1.3, Y.hn, 0], t: F.hn.n, u: F.hn.u, o: [90, 30], s: [4, 4] },
      { p: [1.3, Y.ke, 0], t: F.ke.n, u: F.ke.u, o: [80, 0], s: [4, 4] },
      { p: [1.3, Y.di, 0], t: F.di.n, u: F.di.u, o: [80, 30], s: [4, 4] },
      { p: [.4, .5, 0], t: F.re.n, u: "→ вакуумдық айдауға", o: [-40, 50], s: [5, 5] },
      { p: [8.6, 3.2, -4], t: "Газ", u: "шар тәрізді сақтағыш", o: [-90, -20], s: [5, 5] },
      { p: [12.9, 2.6, -4], t: "Өнім резервуарлары", u: "бензин · керосин · дизель", o: [-10, -90], s: [5, 5] }
    ],
    build: function (ctx) {
      var T = ctx.T, s = ctx.scene, M = H.M, rep2 = H.rep2, rnd = H.rnd, cl = H.cl;
      s.environment = H.envMap(ctx.R, 0xb9a48c, 0x1c1612, [[10, 12, 8, 14, 8, 0xfff1dc], [-12, 6, -6, 10, 6, 0x9fb4d8]]);
      s.fog = new T.Fog(0x1a1411, 30, 70);
      /* жарық: кешкі зауыт — жылы негізгі жарық + салқын жиек */
      s.add(new T.HemisphereLight(0xffe2c4, 0x2a2018, .55));
      var sun = new T.DirectionalLight(0xffd7a8, 2.0); sun.position.set(-10, 16, 12); sun.castShadow = true; sun.shadow.mapSize.set(2048, 2048);
      var sc = sun.shadow.camera; sc.left = -20; sc.right = 20; sc.top = 16; sc.bottom = -8; sc.far = 60; sun.shadow.bias = -.0005; s.add(sun);
      var rim = new T.DirectionalLight(0x8fb0ff, .7); rim.position.set(12, 6, -10); s.add(rim);
      var fl = H.floor(ctx, 0x8c8780, 0, true); fl.geometry.dispose(); fl.geometry = new T.CircleGeometry(48, 72);

      /* ---- материалдар ---- */
      var clad = M({ color: 0xd2d6da, map: rep2(H.texBrushed("clad-d", "#c4c9ce", "rgba(255,255,255,.22)"), 10, 6), metalness: .8, roughness: .32 });
      var cladIn = M({ color: 0x6b6f73, metalness: .55, roughness: .55, side: T.BackSide });
      var steel = M({ color: 0x7d858d, metalness: .75, roughness: .42 }), dark = M({ color: 0x3e444a, metalness: .7, roughness: .5 });
      var paintG = M({ color: 0x5f7f6a, metalness: .35, roughness: .5 }), paintB = M({ color: 0x5b7a99, metalness: .35, roughness: .5 }), white = M({ color: 0xe8eaec, metalness: .2, roughness: .45 });
      var yel = M({ color: 0xe5ad28, metalness: .3, roughness: .5 }), conc = M({ color: 0xa7a39b, map: rep2(H.texConcrete(), 1, 1), roughness: .95, metalness: 0 });
      var grate = M({ color: 0x55595e, metalness: .65, roughness: .55 }), brick = M({ color: 0xffffff, map: rep2(H.texBrick(), 2, 2), roughness: .9 });
      var tubeHot = M({ color: 0x6a2a18, emissive: 0x5a1606, emissiveIntensity: .9, metalness: .6, roughness: .45 });
      function info(o, t, d) { o.traverse(function (x) { x.userData.info = [t, d]; }); return o; }
      function shadow(o) { o.traverse(function (x) { if (x.isMesh) { x.castShadow = true; x.receiveShadow = true; } }); return o; }
      function box(w, h, d, m, x, y, z) { var o = new T.Mesh(new T.BoxGeometry(w, h, d), m); o.position.set(x, y, z); return o; }
      function cyl(rt, rb, h, m, x, y, z, seg) { var o = new T.Mesh(new T.CylinderGeometry(rt, rb, h, seg || 32), m); o.position.set(x, y, z); return o; }
      function flange(r, m) { return new T.Mesh(new T.CylinderGeometry(r * 1.45, r * 1.45, r * .55, 24), m || steel); }

      /* ---- құбыр: түзу сызықтар, бұрыштары дөңгеленген; ағын бөлшектеріне қисық береді ---- */
      var LINES = [];
      function pipe(ptsA, r, m, stream, g) {
        var P = ptsA.map(function (p) { return new T.Vector3(p[0], p[1], p[2] || 0); }), path = new T.CurvePath(), rr = Math.min(.5, r * 4);
        for (var i = 0; i < P.length - 1; i++) {
          var a = P[i], b = P[i + 1], dab = b.clone().sub(a), L = dab.length(); dab.normalize();
          var s0 = i === 0 ? a : a.clone().addScaledVector(dab, Math.min(rr, L / 2)), e0 = i === P.length - 2 ? b : b.clone().addScaledVector(dab, -Math.min(rr, L / 2));
          path.add(new T.LineCurve3(s0, e0));
          if (i < P.length - 2) { var c = P[i + 2], dbc = c.clone().sub(b); var Lb = dbc.length(); dbc.normalize(); path.add(new T.QuadraticBezierCurve3(e0, b, b.clone().addScaledVector(dbc, Math.min(rr, Lb / 2)))); }
        }
        var mesh = new T.Mesh(new T.TubeGeometry(path, Math.max(24, P.length * 18), r, 12, false), m || steel); mesh.castShadow = true; (g || s).add(mesh);
        /* фланецтер: ұштарында */
        [0, 1].forEach(function (k) { var f = flange(r); var t0 = path.getPointAt(k), tg = path.getTangentAt(k); f.position.copy(t0); f.quaternion.setFromUnitVectors(new T.Vector3(0, 1, 0), tg); (g || s).add(f); });
        if (stream) LINES.push({ c: path, s: stream, L: path.getLength() });
        return mesh;
      }

      /* ================= 1. Шикі мұнай резервуары ================= */
      var tank = new T.Group(); s.add(tank); tank.position.set(-13.4, 0, -.4);
      tank.add(cyl(1.75, 1.75, .25, conc, 0, .12, 0, 48));
      var shell = cyl(1.6, 1.6, 2.3, M({ color: 0xdfe2e4, map: rep2(H.texBrushed("tank-w", "#dcdfe2", "rgba(255,255,255,.3)"), 6, 2), metalness: .35, roughness: .5 }), 0, 1.4, 0, 48); tank.add(shell);
      for (var ri = 0; ri < 4; ri++) tank.add(cyl(1.615, 1.615, .03, steel, 0, .5 + ri * .55, 0, 48));
      var roof = new T.Mesh(new T.SphereGeometry(1.75, 48, 10, 0, Math.PI * 2, 0, .38), white); roof.position.y = 1.0; tank.add(roof);
      /* бұрама баспалдақ */
      var stepM = M({ color: 0x9aa0a6, metalness: .6, roughness: .5 }); for (var si = 0; si < 22; si++) { var a = si / 22 * Math.PI * .9 + .4, st = box(.34, .035, .16, stepM, 1.8 * Math.cos(a), .35 + si * .11, 1.8 * Math.sin(a)); st.rotation.y = -a; tank.add(st); if (si % 3 === 0) tank.add(cyl(.012, .012, .5, yel, 1.97 * Math.cos(a), .6 + si * .11, 1.97 * Math.sin(a), 6)); }
      var hr = []; for (var hi = 0; hi <= 22; hi++) { var ah = hi / 22 * Math.PI * .9 + .4; hr.push(new T.Vector3(1.97 * Math.cos(ah), .85 + hi * .11, 1.97 * Math.sin(ah))); } tank.add(new T.Mesh(new T.TubeGeometry(new T.CatmullRomCurve3(hr), 60, .018, 6), yel));
      info(shadow(tank), "Шикі мұнай резервуары", "Кен орнынан құбыр арқылы келген мұнай осында жиналады. Ішінде мұнай буы жиналмауы үшін төбесі қалқымалы не күмбез тәрізді болады.");

      /* ================= 2. Сорғы (айналатын муфта) ================= */
      var spinners = [];
      function pump(x, z, col) {
        var g = new T.Group(); g.position.set(x, 0, z);
        g.add(box(1.3, .18, .55, conc, 0, .09, 0));
        g.add(box(1.1, .08, .45, dark, 0, .22, 0));
        var motor = cyl(.2, .2, .55, M({ color: col || 0x3f6fa8, metalness: .4, roughness: .45 }), -.25, .48, 0); motor.rotation.z = Math.PI / 2; g.add(motor);
        for (var k = 0; k < 8; k++) { var fin = box(.5, .02, .44, motor.material, -.25, .48, 0); fin.rotation.x = k * Math.PI / 8; g.add(fin); }
        var cas = new T.Mesh(new T.TorusGeometry(.17, .1, 12, 24), M({ color: 0xb33a2e, metalness: .4, roughness: .45 })); cas.position.set(.33, .46, 0); cas.rotation.y = Math.PI / 2; g.add(cas);
        var hub = cyl(.08, .08, .12, steel, .08, .48, 0); hub.rotation.z = Math.PI / 2; g.add(hub);
        var coup = new T.Group(); coup.position.set(.08, .48, 0); g.add(coup);
        [0, 1, 2].forEach(function (k) { var b2 = box(.13, .025, .2, yel, 0, 0, 0); b2.rotation.x = k * Math.PI / 3; coup.add(b2); });
        spinners.push([coup, "x", 18]); s.add(shadow(g));
        return info(g, "Сорғы", "Электр қозғалтқышы ортадан тепкіш сорғыны айналдырады. Сорғы мұнайды қысыммен келесі аппаратқа айдайды.");
      }
      pump(-11.9, 1.3); pump(4.2, 2.2, 0x4f7a5c); pump(.9, -1.7, 0x6a5a8a);

      /* ================= 3. Жылу алмастырғыштар (қаптама-құбырлы) ================= */
      var hx = new T.Group(); hx.position.set(-10.6, 0, -.2); s.add(hx);
      [.75, 1.65].forEach(function (yy, k) {
        var sh = cyl(.32, .32, 2.2, paintB, 0, yy, 0); sh.rotation.z = Math.PI / 2; hx.add(sh);
        var hd = cyl(.36, .36, .35, steel, -1.25, yy, 0); hd.rotation.z = Math.PI / 2; hx.add(hd);
        [-1.07, -1.43, 1.12].forEach(function (xx) { var f = flange(.3, steel); f.scale.set(1, .4, 1); f.position.set(xx, yy, 0); f.rotation.z = Math.PI / 2; hx.add(f); });
        var dome = new T.Mesh(new T.SphereGeometry(.32, 20, 10, 0, Math.PI * 2, 0, Math.PI / 2), paintB); dome.rotation.z = -Math.PI / 2; dome.position.set(1.1, yy, 0); hx.add(dome);
        [-.6, .6].forEach(function (xx) { var n = cyl(.07, .07, .3, steel, xx, yy + .38, 0); hx.add(n); });
      });
      [-.7, .7].forEach(function (xx) { hx.add(box(.12, 2, .5, dark, xx, 1, 0)); });
      info(shadow(hx), "Жылу алмастырғыштар", "Қаптаманың ішінде жүздеген жіңішке құбыр бар. Құбырдағы суық мұнай қаптамадағы ыстық өнімдердің жылуын алады — пешке жұмсалатын отын үнемделеді.");

      /* ================= 4. Электродегидратор (кесінді: электродтар, су қабаты) ================= */
      var ds = new T.Group(); ds.position.set(-7.9, 1.25, -.2); s.add(ds);
      var dsh = new T.Mesh(new T.CylinderGeometry(.62, .62, 2.6, 40, 1, true, P0, PL), M({ color: 0xc9ccd0, metalness: .5, roughness: .4, side: T.DoubleSide })); dsh.rotation.z = Math.PI / 2; ds.add(dsh);
      [-1.3, 1.3].forEach(function (xx) { var cap = new T.Mesh(new T.SphereGeometry(.62, 32, 12, 0, Math.PI * 2, 0, Math.PI / 2), dsh.material); cap.rotation.z = xx < 0 ? Math.PI / 2 : -Math.PI / 2; cap.position.x = xx; ds.add(cap); });
      var water = box(2.5, .32, .9, M({ color: 0x2f7fc4, transparent: true, opacity: .75, roughness: .1 }), 0, -.35, 0); water.userData.thin = 1; ds.add(water);
      var oil = box(2.5, .5, .9, M({ color: 0x7a4a1c, transparent: true, opacity: .55, roughness: .15 }), 0, .06, 0); oil.userData.thin = 1; ds.add(oil);
      for (var ei = 0; ei < 3; ei++) { var el = box(2.2, .025, .8, M({ color: 0xd9a441, emissive: 0x6a4a10, emissiveIntensity: .6, metalness: .8, roughness: .3 }), 0, .02 + ei * .14, 0); el.userData.thin = 1; ds.add(el); }
      [-.9, .9].forEach(function (xx) { ds.add(box(.16, .7, 1.0, conc, xx, -.85, 0)); });
      var tr = cyl(.12, .12, .45, M({ color: 0x8a8f2a, metalness: .3, roughness: .6 }), 0, .78, 0); ds.add(tr);
      info(shadow(ds), "Электродегидратор", "Мұнайға 5–10 % су қосып, 120–150 °C-та электр өрісіне өткізеді. Тұз еріген ұсақ су тамшылары бірігіп, ауырлап, түбіне (көк қабат) шөгеді. Тұзсызданған мұнай жоғарыдан шығады.");

      /* ================= 5. Құбырлы пеш (радиант + конвекция + мұржа) ================= */
      var fu = new T.Group(); fu.position.set(-5.2, 0, -.2); s.add(fu);
      var casing = M({ color: 0xb7b9ba, map: rep2(H.texSteel(), 2, 2), metalness: .5, roughness: .55 });
      [-1.05, 1.05].forEach(function (xx) { fu.add(box(.12, 3.0, 2.0, casing, xx, 1.75, 0)); });
      fu.add(box(2.22, .12, 2.0, casing, 0, 3.3, 0)); fu.add(box(2.22, .25, 2.0, conc, 0, .2, 0));
      var back = box(2.1, 3.0, .12, casing, 0, 1.75, -.95); fu.add(back);
      var front = box(2.1, 3.0, .12, casing, 0, 1.75, .95); front.userData.frontWall = 1; fu.add(front);
      var lin = box(1.9, 2.8, .1, brick, 0, 1.75, -.85); lin.userData.thin = 1; fu.add(lin);
      /* радиант құбырлары — иілген серпантин (қызған, қызыл) */
      var serp = []; for (var k2 = 0; k2 < 7; k2++) { var x0 = -.75 + k2 * .25; serp.push([x0, .55, -.7]); serp.push([x0, 2.9, -.7]); }
      var serpPts = []; for (var k3 = 0; k3 < 7; k3++) { var xa = -.75 + k3 * .25; if (k3 % 2 === 0) { serpPts.push([xa, .55, -.7], [xa, 2.9, -.7]); } else { serpPts.push([xa, 2.9, -.7], [xa, .55, -.7]); } }
      pipe(serpPts, .055, tubeHot, null, fu);
      /* конвекция бөлігі және мұржа */
      fu.add(box(1.5, .9, 1.4, casing, 0, 3.8, 0));
      for (var cb = 0; cb < 5; cb++) { var ct = cyl(.04, .04, 1.3, steel, 0, 3.55 + (cb % 2) * .18, -.45 + cb * .22); ct.rotation.z = Math.PI / 2; ct.userData.thin = 1; fu.add(ct); }
      fu.add(cyl(.42, .5, .5, casing, 0, 4.5, 0)); var stack = cyl(.3, .34, 3.6, M({ color: 0x6d7278, metalness: .6, roughness: .5 }), 0, 6.5, 0); fu.add(stack);
      [5.6, 7.4].forEach(function (yy) { fu.add(cyl(.36, .36, .08, steel, 0, yy, 0)); });
      var redL = new T.Mesh(new T.SphereGeometry(.06, 10, 8), M({ color: 0xff2222, emissive: 0xff0000, emissiveIntensity: 2 })); redL.position.set(0, 8.35, 0); fu.add(redL);
      /* жанарғылар: түбіндегі жалын */
      var flames = [], fmat = new T.MeshBasicMaterial({ color: 0xff8a2a, transparent: true, opacity: .8, blending: T.AdditiveBlending, depthWrite: false });
      for (var bi = 0; bi < 3; bi++) { var bx = -.6 + bi * .6; fu.add(cyl(.09, .11, .14, dark, bx, .38, 0)); var fl2 = new T.Mesh(new T.ConeGeometry(.12, .9, 16, 1, true), fmat.clone()); fl2.position.set(bx, .9, 0); fl2.userData.keep = 1; fu.add(fl2); flames.push(fl2); var gl = H.glowSprite(ctx, 0xff7a2a, 1.4, .7); gl.position.set(bx, 1.0, 0); fu.add(gl); flames.push(gl); }
      var fLight = new T.PointLight(0xff7a30, 6, 5, 1); fLight.position.set(0, 1.3, .2); fu.add(fLight);
      info(shadow(fu), "Құбырлы пеш", "Түбіндегі жанарғылардың жалыны пеш қабырғасындағы иілген құбырларды (радиант бөлік) қыздырады. Жоғарыдағы конвекция бөлігінде түтін газының жылуы да пайдаланылады. Мұнай құбыр ішінде 330–370 °C-қа дейін қызады.");
      /* мұржа түтіні */
      var SMN = 90, smoke = H.pts(SMN, .9, ctx.glow, false); smoke.material.opacity = .22; smoke.material.color = new T.Color(0x8d8a86); smoke.userData.keep = 1; s.add(smoke); var SM = []; for (var sm = 0; sm < SMN; sm++) SM.push({ k: rnd(sm * 3.1), x: rnd(sm) - .5, z: rnd(sm + 9) - .5 });

      /* ================= 6. Ректификациялық колонна (қалыңдығы бар кесінді) ================= */
      var col = new T.Group(); s.add(col);
      var HC = Y.top - .6;  /* цилиндр биіктігі */
      col.add(cyl(R0 + .25, R0 + .35, .6, conc, 0, .3, 0, 48));
      var skirt = new T.Mesh(new T.CylinderGeometry(R0, R0, .7, 48, 1, true), dark); skirt.position.y = .95; col.add(skirt);
      var outer = new T.Mesh(new T.CylinderGeometry(R0, R0, HC, 72, 1, true, P0, PL), clad); outer.position.y = 1.3 + HC / 2; col.add(outer);
      var head = new T.Mesh(new T.SphereGeometry(R0, 48, 16, P0, PL, 0, Math.PI / 2), clad); head.position.y = 1.3 + HC; col.add(head);
      /* сырты: оқшаулағыш белдеулері */
      for (var bj = 0; bj < 9; bj++) { var band = new T.Mesh(new T.TorusGeometry(R0 + .012, .018, 6, 72, PL), steel); band.rotation.x = Math.PI / 2; band.rotation.z = -P0 - PL + Math.PI / 2; band.position.y = 1.8 + bj * 1.05; band.userData.thin = 0; col.add(band); }
      info(outer, "Ректификациялық колонна", "Биіктігі 40–50 м, диаметрі 4–8 м болат колонна. Сырты жылуды сақтау үшін оқшаулағышпен және алюминий қабықпен қапталған. Ішінде 30-ға жуық тарелка бар.");
      /* тарелкалар, қалпақшалар, перетоктар */
      var NT = 24, trayY = [], trayM = M({ color: 0x8b939b, metalness: .75, roughness: .4 }), liqM = M({ color: 0xc58a2e, transparent: true, opacity: .55, roughness: .1, metalness: .1 });
      var capGeo = new T.CylinderGeometry(.075, .075, .07, 12), capTop = new T.CylinderGeometry(.095, .095, .02, 12), caps = [];
      for (var ti = 0; ti < NT; ti++) {
        var ty = 1.55 + ti * ((Y.top - 1.6 - 1.55) / (NT - 1)); trayY.push(ty);
        var plate = new T.Mesh(new T.CylinderGeometry(R0 - .1, R0 - .1, .05, 56, 1, false, P0, PL), trayM); plate.position.y = ty; col.add(plate);
        var lq = new T.Mesh(new T.CylinderGeometry(R0 - .12, R0 - .12, .05, 56, 1, false, P0, PL), liqM); lq.position.y = ty + .05; lq.userData.thin = 1; col.add(lq);
        var side = ti % 2 ? 1 : -1, dcx = side * (R0 - .45);
        var dc = box(.05, (Y.top - 1.6 - 1.55) / (NT - 1) - .02, R0 * 1.2, trayM, dcx, ty - .19, 0); dc.userData.thin = 1; col.add(dc);
        var weir = box(.05, .1, R0 * 1.3, trayM, -dcx * .55, ty + .06, 0); weir.userData.thin = 1; col.add(weir);
        for (var ci = 0; ci < 9; ci++) { var cx = -side * .1 + (ci % 3 - 1) * .32 - side * .2, cz = (Math.floor(ci / 3) - 1) * .36; var ang2 = Math.atan2(cx, cz); if (ang2 < 0) ang2 += Math.PI * 2; if (ang2 < P0 - .05) continue; caps.push([cx, ty, cz]); }
        info(plate, "Тарелка", "Тесікті болат табақ. Әр тесіктің үстінде қалпақша бар: бу қалпақшаның астынан шығып, табақтағы сұйық арқылы көпіршіп өтеді. Сұйық бір жақтағы шекпе (порог) арқылы перетокқа ағып, төменгі тарелкаға түседі.");
      }
      var capsI = new T.InstancedMesh(capGeo, steel, caps.length), capsT = new T.InstancedMesh(capTop, dark, caps.length), m4 = new T.Matrix4();
      caps.forEach(function (c, i) { m4.makeTranslation(c[0], c[1] + .06, c[2]); capsI.setMatrixAt(i, m4); m4.makeTranslation(c[0], c[1] + .105, c[2]); capsT.setMatrixAt(i, m4); });
      capsI.userData.thin = 1; capsT.userData.thin = 1; col.add(capsI); col.add(capsT);
      info(capsI, "Қалпақша", "Бу қалпақшаның тістері арасынан шығып, сұйыққа енеді: бу мен сұйық жанасып, жылу мен затпен алмасады. Жеңіл заттар буда жоғары кетеді, ауырлары сұйықта қалады.");
      /* алаңдар (қалың тор табақ), қоршау, баспалдақ, жарық шамдары */
      var lamps = [];
      [3.3, 5.3, 7.3, 9.3, 11.1].forEach(function (y2, pi) {
        var pl = new T.Mesh(new T.RingGeometry(R0 + .05, R0 + .75, 48, 1, P0 + .1, PL * .55), grate); pl.rotation.x = -Math.PI / 2; pl.position.y = y2; col.add(pl);
        var plb = new T.Mesh(new T.CylinderGeometry(R0 + .75, R0 + .75, .07, 48, 1, true, Math.PI / 2 - P0 - .1 - PL * .55 + Math.PI, PL * .55), grate); plb.position.y = y2 - .035; col.add(plb);
        for (var a3 = 0; a3 <= 6; a3++) { var aa = -(P0 + .1) - a3 / 6 * PL * .55 + Math.PI / 2, px = (R0 + .72) * Math.cos(aa), pz = (R0 + .72) * Math.sin(aa); col.add(cyl(.018, .018, .55, yel, px, y2 + .27, pz, 6)); }
        var rail = new T.Mesh(new T.TorusGeometry(R0 + .72, .022, 6, 48, PL * .55), yel); rail.rotation.x = -Math.PI / 2; rail.rotation.z = P0 + .1; rail.position.y = y2 + .55; col.add(rail);
        var lamp = new T.Mesh(new T.SphereGeometry(.05, 10, 8), M({ color: 0xffd38a, emissive: 0xffb050, emissiveIntensity: 2.5 })); lamp.position.set((R0 + .7) * Math.cos(-P0), y2 + .7, (R0 + .7) * Math.sin(-P0)); col.add(lamp); var lg = H.glowSprite(ctx, 0xffb050, .9, .6); lg.position.copy(lamp.position); col.add(lg); lamps.push(lg);
      });
      var lad = new T.Group(); [-.2, .2].forEach(function (z) { lad.add(cyl(.025, .025, 11, yel, 0, 5.5 + .6, z, 6)); }); for (var yy2 = .8; yy2 < 11.4; yy2 += .3) { var rg = cyl(.016, .016, .4, yel, 0, yy2, 0, 6); rg.rotation.x = Math.PI / 2; lad.add(rg); }
      for (var hy = 2.6; hy < 11.4; hy += .6) { var hoop = new T.Mesh(new T.TorusGeometry(.32, .015, 5, 16, Math.PI), yel); hoop.rotation.y = Math.PI / 2; hoop.position.set(-.3, hy, 0); lad.add(hoop); }
      lad.position.set(-R0 - .12, 0, 0); col.add(lad);
      var beacon = new T.Mesh(new T.SphereGeometry(.07, 10, 8), M({ color: 0xff2222, emissive: 0xff0000, emissiveIntensity: 2 })); beacon.position.set(0, Y.top + .85, 0); col.add(beacon);
      shadow(col);

      /* ================= 7. Бүйір стриппинг-колонналар ================= */
      var spr = new T.Group(); spr.position.set(2.9, 0, .9); s.add(spr);
      [[4.0, 6.9, F.ke], [1.0, 3.6, F.di]].forEach(function (seg) {
        var h2 = seg[1] - seg[0]; var c2 = new T.Mesh(new T.CylinderGeometry(.36, .36, h2, 32, 1, true, P0, PL), clad); c2.position.y = seg[0] + h2 / 2; spr.add(c2);
        [seg[0], seg[1]].forEach(function (yy) { var hd2 = new T.Mesh(new T.SphereGeometry(.36, 24, 8, P0, PL, yy === seg[0] ? Math.PI / 2 : 0, Math.PI / 2), clad); hd2.position.y = yy; spr.add(hd2); });
        for (var t2 = 0; t2 < 5; t2++) { var p2 = new T.Mesh(new T.CylinderGeometry(.29, .29, .03, 24, 1, false, P0, PL), trayM); p2.position.y = seg[0] + .35 + t2 * (h2 - .7) / 4; p2.userData.thin = 1; spr.add(p2); }
        info(c2, "Стриппинг-колонна: " + seg[2].n.toLowerCase(), "Бүйірден алынған өнімді астынан су буымен үрлейді. Бу ішіндегі жеңіл қоспаларды (тұтанғыш бөлігін) алып, негізгі колоннаға қайтады. Тазарған өнім төменнен шығады.");
      });
      spr.add(box(.9, .2, .9, conc, 0, .1, 0)); [[-.3, -.3], [.3, -.3], [-.3, .3], [.3, .3]].forEach(function (q) { spr.add(cyl(.04, .04, 1, dark, q[0], .5, q[1], 8)); });
      shadow(spr);

      /* ================= 8. Ауамен салқындатқыш (желдеткіштері айналады) және эстакада ================= */
      var ac = new T.Group(); ac.position.set(4.9, 0, -.4); s.add(ac);
      [[-1.3, -.8], [1.3, -.8], [-1.3, .8], [1.3, .8]].forEach(function (q) { ac.add(box(.16, 7.6, .16, M({ color: 0x4d6e8f, metalness: .5, roughness: .5 }), q[0], 3.8, q[1])); });
      [3.0, 5.8].forEach(function (yy) { ac.add(box(2.8, .14, .14, M({ color: 0x4d6e8f, metalness: .5, roughness: .5 }), 0, yy, -.8)); ac.add(box(2.8, .14, .14, M({ color: 0x4d6e8f, metalness: .5, roughness: .5 }), 0, yy, .8)); });
      var bundle = box(2.8, .3, 1.8, M({ color: 0xa9b0b6, map: rep2(H.texBrushed("fin", "#9ea6ad", "rgba(255,255,255,.35)"), 1, 12), metalness: .7, roughness: .35 }), 0, 7.75, 0); ac.add(bundle);
      ac.add(box(2.9, .16, .14, steel, 0, 7.98, -.9)); ac.add(box(2.9, .16, .14, steel, 0, 7.98, .9));
      [-.7, .7].forEach(function (xx) {
        var ring = new T.Mesh(new T.CylinderGeometry(.62, .62, .32, 40, 1, true), M({ color: 0x5e6670, metalness: .6, roughness: .45, side: T.DoubleSide })); ring.position.set(xx, 7.35, 0); ac.add(ring);
        var fan = new T.Group(); fan.position.set(xx, 7.32, 0); ac.add(fan); fan.add(cyl(.08, .08, .12, dark, 0, 0, 0, 12));
        for (var bl = 0; bl < 4; bl++) { var b3 = box(.56, .018, .13, M({ color: 0x2c3136, metalness: .6, roughness: .4 }), .3, 0, 0); var pivot = new T.Group(); pivot.rotation.y = bl * Math.PI / 2; b3.rotation.x = .3; pivot.add(b3); fan.add(pivot); }
        spinners.push([fan, "y", 9]);
        var mot = cyl(.13, .13, .3, M({ color: 0x3f6fa8, metalness: .4, roughness: .45 }), xx, 6.95, 0); ac.add(mot);
      });
      ac.add(box(2.8, .06, 1.8, grate, 0, 6.6, 0));
      info(shadow(ac), "Ауамен салқындатқыш", "Колоннаның басынан шыққан ыстық бу қанатты құбырлар шоғыры арқылы өтеді. Астындағы үлкен желдеткіштер ауаны үрлеп, буды суытады: бу сұйыққа айналады.");

      /* ================= 9. Флегма сыйымдылығы (газ / бензин / су) ================= */
      var rd = new T.Group(); rd.position.set(5.2, 4.3, 1.6); s.add(rd);
      var rds = new T.Mesh(new T.CylinderGeometry(.55, .55, 2.2, 40, 1, true, P0, PL), M({ color: 0xd4d7da, metalness: .45, roughness: .45, side: T.DoubleSide })); rds.rotation.z = Math.PI / 2; rd.add(rds);
      [-1.1, 1.1].forEach(function (xx) { var cp = new T.Mesh(new T.SphereGeometry(.55, 28, 10, 0, Math.PI * 2, 0, Math.PI / 2), rds.material); cp.rotation.z = xx < 0 ? Math.PI / 2 : -Math.PI / 2; cp.position.x = xx; rd.add(cp); });
      var nap = box(2.1, .38, .85, M({ color: 0xffd35a, transparent: true, opacity: .55, roughness: .1 }), 0, -.12, 0); nap.userData.thin = 1; rd.add(nap);
      var boot = cyl(.18, .18, .55, rds.material, .6, -.75, 0); rd.add(boot); var bw = cyl(.15, .15, .4, M({ color: 0x2f7fc4, transparent: true, opacity: .8 }), .6, -.78, 0); bw.userData.thin = 1; rd.add(bw);
      [-.7, .7].forEach(function (xx) { rd.add(box(.16, 1.6, .8, conc, xx, -1.6, 0)); });
      info(shadow(rd), "Флегма сыйымдылығы", "Салқындаған қоспа үш қабатқа бөлінеді: жоғарыда газ (C₁–C₄), ортада жеңіл бензин, ал төмендегі «етікте» ауыр су жиналады. Бензиннің бір бөлігі флегма болып колоннаға қайтарылады.");

      /* ================= 10. Өнім резервуарлары және газ шары ================= */
      var prod = new T.Group(); s.add(prod);
      var sph = new T.Mesh(new T.SphereGeometry(1.15, 40, 24), M({ color: 0xeef0f2, metalness: .3, roughness: .4 })); sph.position.set(8.6, 2.0, -4); prod.add(sph);
      for (var lg2 = 0; lg2 < 6; lg2++) { var a4 = lg2 / 6 * Math.PI * 2; prod.add(cyl(.06, .06, 2, dark, 8.6 + 1.05 * Math.cos(a4), 1, -4 + 1.05 * Math.sin(a4), 8)); }
      info(sph, "Газ сақтағыш шар", "Сұйытылған пропан-бутан қысыммен сақталады — шар пішіні қысымды біркелкі көтереді. Одан тұрмыстық газ баллондары толтырылады.");
      [[11.0, F.ln, "Бензин"], [12.9, F.ke, "Керосин"], [14.8, F.di, "Дизель"]].forEach(function (tk) {
        var g2 = new T.Group(); g2.position.set(tk[0], 0, -4); prod.add(g2);
        g2.add(cyl(.95, .95, .2, conc, 0, .1, 0, 40));
        g2.add(cyl(.85, .85, 2.2, M({ color: 0xe3e5e7, map: rep2(H.texBrushed("tank-w2", "#dfe2e5", "rgba(255,255,255,.3)"), 4, 2), metalness: .35, roughness: .5 }), 0, 1.3, 0, 40));
        g2.add(cyl(.86, .86, .22, M({ color: tk[1].c, metalness: .2, roughness: .5 }), 0, 2.1, 0, 40));
        var rf = new T.Mesh(new T.SphereGeometry(.92, 32, 8, 0, Math.PI * 2, 0, .4), white); rf.position.y = 2.05; g2.add(rf);
        info(g2, tk[2] + " резервуары", tk[2] === "Бензин" ? "Бензин автокөлік отыны және мұнай химиясына шикізат болады." : tk[2] === "Керосин" ? "Керосиннен реактивті ұшақ отыны жасалады." : "Дизель отыны жүк көліктеріне, тракторларға, тепловоздарға жұмсалады.");
      });
      shadow(prod);

      /* ================= 11. Эстакада (құбыр тіреуі) ================= */
      var rack = new T.Group(); s.add(rack);
      for (var rx = -9; rx <= 14; rx += 2.3) { rack.add(box(.14, 3.1, .14, M({ color: 0x4d6e8f, metalness: .5, roughness: .5 }), rx, 1.55, -2.3)); rack.add(cyl(.35, .4, .2, conc, rx, .1, -2.3, 12)); rack.add(box(.14, .14, 1.1, M({ color: 0x4d6e8f, metalness: .5, roughness: .5 }), rx, 3.05, -2.3)); }
      rack.add(box(23.4, .12, .12, M({ color: 0x4d6e8f, metalness: .5, roughness: .5 }), 2.5, 3.05, -2.75)); rack.add(box(23.4, .12, .12, M({ color: 0x4d6e8f, metalness: .5, roughness: .5 }), 2.5, 3.05, -1.85));
      shadow(rack);

      /* ================= 12. Құбырлар (ағын бағытымен) ================= */
      var pCrude = M({ color: 0x4a3a2a, metalness: .5, roughness: .5 }), pHot = M({ color: 0x5c4a3c, metalness: .5, roughness: .5 }), pVap = clad, pProd = M({ color: 0x8f969c, metalness: .7, roughness: .35 }), pStm = M({ color: 0xc9cdd1, metalness: .4, roughness: .5 });
      pipe([[-11.8, .5, -.4], [-12.6, .5, -.4]], .09, pCrude, "crude");
      pipe([[-11.4, .46, 1.3], [-11.4, .46, -.2], [-11.4, .75, -.2], [-11.85, .75, -.2]], .08, pCrude, "crude");
      pipe([[-9.35, 1.65, -.2], [-8.6, 1.65, -.2], [-8.6, 1.95, -.2], [-8.3, 1.95, -.2]], .08, pCrude, "crude");
      pipe([[-7.5, 1.95, -.2], [-6.8, 1.95, -.2], [-6.8, 3.0, -.2], [-6.25, 3.0, -.2]], .08, pCrude, "crude");
      pipe([[-4.15, 2.6, -.2], [-3.0, 2.6, -.2], [-3.0, Y.flash, -.2], [-R0 - .05, Y.flash, -.2]], .14, pHot, "hot");
      /* жоғарғы бу → салқындатқыш → флегма сыйымдылығы → флегма қайтару */
      pipe([[0, Y.top + .8, 0], [0, 12.2, 0], [3.6, 12.2, 0], [3.6, 8.0, -.4]], .16, pVap, "vap");
      pipe([[6.2, 7.6, -.4], [6.6, 7.6, -.4], [6.6, 4.3, 1.6], [6.45, 4.3, 1.6]], .1, pProd, "cond");
      pipe([[4.4, 3.85, 1.6], [4.4, 2.6, 1.6], [4.4, 2.6, 2.2], [4.55, .5, 2.2]], .07, pProd, "ln");
      pipe([[3.75, .46, 2.2], [2.0, .46, 2.2], [2.0, Y.top - .3, 1.1], [R0 * .8, Y.top - .3, .5]], .07, pProd, "reflux");
      pipe([[5.2, 4.85, 1.6], [5.2, 5.6, 1.6], [7.6, 5.6, -2.3], [8.6, 3.2, -4]], .06, pProd, "gas");
      pipe([[5.8, 3.6, 1.6], [5.8, 3.05, -2.3], [11.0, 3.05, -2.3], [11.0, 2.4, -4]], .07, pProd, "ln");
      /* бүйір өнімдер */
      pipe([[R0, Y.hn, .2], [2.0, Y.hn, .2], [2.0, 3.05, -1.9], [11.0, 3.05, -1.9]], .06, pProd, "hn");
      pipe([[R0, Y.ke, .3], [2.6, Y.ke, .7], [2.9, 6.9, .9]], .07, pProd, "ke");
      pipe([[R0, Y.di, .3], [2.4, Y.di, .7], [2.9, 3.6, .9]], .07, pProd, "di");
      pipe([[2.9, 4.0, .9], [2.9, 3.7, 1.6], [12.9, 3.05, -2.0], [12.9, 2.4, -4]], .06, pProd, "ke");
      pipe([[2.9, 1.0, .9], [2.9, .5, 1.5], [14.8, .5, 1.5], [14.8, .5, -4], [14.8, 1.0, -4]], .06, pProd, "di");
      /* бүйір стрипперлерден колоннаға қайтатын бу */
      pipe([[2.9, 6.95, .9], [2.9, 7.9, .9], [R0 * .7, 7.9, .4]], .05, pStm, "steam");
      pipe([[2.9, 3.65, .9], [2.6, 5.9, .9], [R0 * .7, 5.9, .4]], .05, pStm, "steam");
      /* су буы колонна түбіне */
      pipe([[-3.2, .5, 1.2], [-1.4, .5, 1.2], [-1.4, 1.5, .6], [-R0 * .8, 1.5, .4]], .05, pStm, "steam");
      /* мазут → вакуумдық айдауға (шетке кетеді) */
      pipe([[0, 1.0, R0 - .1], [0, .45, 2.2], [-3.0, .45, 4.5], [-9.0, .45, 4.5]], .1, M({ color: 0x2c2520, metalness: .5, roughness: .6 }), "re");
      var vacSign = new T.Mesh(new T.BoxGeometry(.9, .45, .04), M({ color: 0x2b5d8a, roughness: .5 })); vacSign.position.set(-9.4, .9, 4.5); s.add(vacSign); s.add(cyl(.025, .025, .7, dark, -9.4, .35, 4.5, 6));
      info(vacSign, "Вакуумдық айдауға", "Мазутты атмосфералық қысымда қыздыруды жалғастыруға болмайды — ыдырайды. Сондықтан оны вакуумдық колоннада төмен қысымда айдап, майлау майлары мен битум алады.");

      /* ================= 13. Жұмысшылар (каска, жүріс анимациясы) ================= */
      var workers = [];
      function worker(pathFn, speed, suit) {
        var g = new T.Group(), body = M({ color: suit || 0xe86a1c, roughness: .7 }), skin = M({ color: 0xc98f6a, roughness: .8 }), helm = M({ color: 0xf2f2f2, roughness: .4 }), refl = M({ color: 0xd9e05a, emissive: 0x606010, emissiveIntensity: .4, roughness: .5 });
        var torso = new T.Mesh(new T.CapsuleGeometry(.11, .26, 4, 10), body); torso.position.y = .66; g.add(torso);
        var stripe = cyl(.115, .115, .04, refl, 0, .62, 0, 12); g.add(stripe);
        var hd = new T.Mesh(new T.SphereGeometry(.085, 14, 10), skin); hd.position.y = .95; g.add(hd);
        var hm = new T.Mesh(new T.SphereGeometry(.098, 14, 8, 0, Math.PI * 2, 0, Math.PI / 2), helm); hm.position.y = .97; g.add(hm); var brim = cyl(.12, .12, .015, helm, .02, .97, 0, 14); g.add(brim);
        var legs = [], arms = [];
        [-.055, .055].forEach(function (z) { var lp = new T.Group(); lp.position.set(0, .45, z); var lgm = new T.Mesh(new T.CapsuleGeometry(.045, .3, 4, 8), M({ color: 0x2f3e5a, roughness: .8 })); lgm.position.y = -.2; lp.add(lgm); g.add(lp); legs.push(lp); var ap = new T.Group(); ap.position.set(0, .8, z * 2.4); var am = new T.Mesh(new T.CapsuleGeometry(.035, .24, 4, 8), body); am.position.y = -.16; ap.add(am); g.add(ap); arms.push(ap); });
        info(g, "Оператор", "Қондырғыны тәулік бойы операторлар бақылайды: температура, қысым және деңгей өлшеуіштерін тексереді, сынама алады. Каска, арнайы киім және газ анализаторы — міндетті.");
        g.traverse(function (x) { if (x.isMesh) x.castShadow = true; }); s.add(g);
        workers.push({ g: g, f: pathFn, v: speed, legs: legs, arms: arms, t: rnd(workers.length * 7) * 10 });
      }
      /* колонна алаңында (5,3 м) доғамен жүреді */
      worker(function (t) { var a = -(P0 + .2) - (.5 + .5 * Math.sin(t * .35)) * PL * .45 + Math.PI / 2; return [(R0 + .42) * Math.cos(a), 5.3, (R0 + .42) * Math.sin(a), a]; }, 1);
      /* жерде: сорғы мен дегидратор арасында */
      worker(function (t) { var u = .5 + .5 * Math.sin(t * .28); return [-11.2 + u * 4.2, 0, 2.2, Math.cos(t * .28) > 0 ? 0 : Math.PI]; }, 1, 0x2f6db5);
      /* флегма сыйымдылығы жанында */
      worker(function (t) { var u = .5 + .5 * Math.sin(t * .22); return [3.6 + u * 3.0, 0, 3.4, Math.cos(t * .22) > 0 ? 0 : Math.PI]; }, 1);

      /* ================= 14. Ағын бөлшектері (тек құбыр мен аппарат ішінде) ================= */
      var SCOL = { crude: F.crude.c, hot: F.hot.c, vap: 0xffb070, cond: 0xffd070, ln: F.ln.c, reflux: F.ln.c, gas: F.gas.c, hn: F.hn.c, ke: F.ke.c, di: F.di.c, re: 0xa0602a, steam: F.steam.c };
      var PER = 26, NF = LINES.length * PER, flow = H.pts(NF, .17, ctx.glow); flow.userData.keep = 1; flow.material.depthTest = false; flow.renderOrder = 4; s.add(flow);
      var fc = flow.geometry.attributes.color.array, cc = new T.Color(); for (var li = 0; li < LINES.length; li++) for (var pk = 0; pk < PER; pk++) { cc.setHex(SCOL[LINES[li].s] || 0xffffff); var j = (li * PER + pk) * 3; fc[j] = cc.r; fc[j + 1] = cc.g; fc[j + 2] = cc.b; }
      flow.geometry.attributes.color.needsUpdate = true;
      /* колонна ішінде: бу (жоғары) және сұйық (перетокпен төмен) */
      var VN = 520, vap = H.pts(VN, .11, ctx.glow); vap.userData.keep = 1; s.add(vap); var VD = []; for (var vi = 0; vi < VN; vi++) VD.push({ k: rnd(vi * 1.7), a: P0 + rnd(vi + 3) * PL, r: .2 + Math.sqrt(rnd(vi + 5)) * (R0 - .4), d: rnd(vi + 11) < .32 });
      var vc = vap.geometry.attributes.color.array;
      /* Рентген: температура градиенті (тек колонна ішінде) */
      var gcv = document.createElement("canvas"); gcv.width = 4; gcv.height = 256; var gx = gcv.getContext("2d"), gg = gx.createLinearGradient(0, 0, 0, 256); gg.addColorStop(0, "#3d7bff"); gg.addColorStop(.35, "#7ee0b8"); gg.addColorStop(.65, "#ffd60a"); gg.addColorStop(1, "#ff3b30"); gx.fillStyle = gg; gx.fillRect(0, 0, 4, 256);
      var gtx = new T.CanvasTexture(gcv); gtx.encoding = T.sRGBEncoding;
      var heat = new T.Mesh(new T.CylinderGeometry(R0 - .15, R0 - .15, HC - .2, 48, 1, true), new T.MeshBasicMaterial({ map: gtx, transparent: true, opacity: .42, side: T.DoubleSide, depthWrite: false })); heat.position.y = 1.3 + HC / 2; heat.userData.keep = 1; heat.visible = false; s.add(heat);
      function tag(text, y, col2) { var c = document.createElement("canvas"); c.width = 256; c.height = 64; var x = c.getContext("2d"); x.fillStyle = "rgba(10,14,20,.72)"; x.beginPath(); if (x.roundRect) x.roundRect(4, 8, 248, 48, 24); else x.rect(4, 8, 248, 48); x.fill(); x.fillStyle = col2; x.font = "700 30px system-ui,sans-serif"; x.textAlign = "center"; x.textBaseline = "middle"; x.fillText(text, 128, 33); var t = new T.CanvasTexture(c); t.encoding = T.sRGBEncoding; var sp = new T.Sprite(new T.SpriteMaterial({ map: t, transparent: true, depthTest: false })); sp.scale.set(2.2, .55, 1); sp.position.set(R0 + 1.5, y, .6); sp.userData.keep = 1; sp.renderOrder = 6; sp.visible = false; s.add(sp); return sp; }
      var xtags = [tag("≈110 °C", Y.top - .2, "#9fc4ff"), tag("≈150 °C", Y.hn, "#bfe8d0"), tag("≈200 °C", Y.ke, "#ffe27a"), tag("≈270 °C", Y.di, "#ffb070"), tag("≈350 °C", Y.flash, "#ff7a6a")];

      var mode = "real";
      return {
        onMode: function (m) {
          mode = m; front.visible = m === "ext"; lin.visible = m !== "ext";
          heat.visible = m === "xray"; xtags.forEach(function (t) { t.visible = m === "xray"; });
          flow.visible = m !== "ext" && m !== "chem"; vap.visible = m === "real" || m === "xray" || m === "bp";
          workers.forEach(function (w) { w.g.visible = m === "ext" || m === "real"; });
          smoke.visible = m === "ext" || m === "real";
        },
        update: function (dt, t) {
          /* айналатындар */
          spinners.forEach(function (sp2) { sp2[0].rotation[sp2[1]] += dt * sp2[2]; });
          /* жалын жыбыры */
          for (var i = 0; i < flames.length; i++) { var f2 = flames[i]; var q = .85 + .25 * Math.sin(t * 13 + i * 2.1) + .1 * Math.sin(t * 31 + i); if (f2.isSprite) f2.material.opacity = .45 + .25 * q; else { f2.scale.set(1, q, 1); f2.position.y = .9 * q + .05; } }
          fLight.intensity = 5 + 1.6 * Math.sin(t * 17) + .8 * Math.sin(t * 7.3);
          var bl2 = (Math.sin(t * 3) > .6); beacon.material.emissiveIntensity = bl2 ? 3 : .2; redL.material.emissiveIntensity = bl2 ? .2 : 3;
          /* түтін */
          var sp3 = smoke.geometry.attributes.position.array, sc3 = smoke.geometry.attributes.color.array;
          for (var k = 0; k < SMN; k++) { var d = SM[k]; d.k += dt * .09; if (d.k > 1) d.k -= 1; var yy3 = 8.3 + d.k * 5; sp3[k * 3] = -5.2 + d.x * (.3 + d.k * 2.2) + d.k * 1.6; sp3[k * 3 + 1] = yy3; sp3[k * 3 + 2] = -.2 + d.z * (.3 + d.k * 2.2); var gco = .55 * (1 - d.k); sc3[k * 3] = sc3[k * 3 + 1] = sc3[k * 3 + 2] = gco; }
          smoke.geometry.attributes.position.needsUpdate = true; smoke.geometry.attributes.color.needsUpdate = true;
          /* жұмысшылар */
          workers.forEach(function (w) { w.t += dt * w.v; var p = w.f(w.t), p2 = w.f(w.t + .05), dx = p2[0] - p[0], dz = p2[2] - p[2], mv = Math.hypot(dx, dz) > 1e-4; w.g.position.set(p[0], p[1], p[2]); if (mv) w.g.rotation.y = Math.atan2(dx, dz) - Math.PI / 2; var sw = mv ? Math.sin(w.t * 7) * .55 : 0; w.legs[0].rotation.z = sw; w.legs[1].rotation.z = -sw; w.arms[0].rotation.z = -sw * .7; w.arms[1].rotation.z = sw * .7; });
          /* құбыр ағыны */
          if (flow.visible) { var fp = flow.geometry.attributes.position.array, v3 = new T.Vector3(); for (var li2 = 0; li2 < LINES.length; li2++) { var Ln = LINES[li2], sp4 = (Ln.s === "vap" || Ln.s === "hot" || Ln.s === "gas" || Ln.s === "steam") ? .16 : .09; for (var pk2 = 0; pk2 < PER; pk2++) { var u = ((pk2 / PER) + t * sp4 * 6 / Ln.L) % 1; Ln.c.getPointAt(u, v3); var jj = (li2 * PER + pk2) * 3; fp[jj] = v3.x; fp[jj + 1] = v3.y; fp[jj + 2] = v3.z; } } flow.geometry.attributes.position.needsUpdate = true; }
          /* колонна іші: бу көтеріледі, сұйық перетокпен түседі; түсі деңгейге қарай (ыстық төменде) */
          if (vap.visible) { var vp = vap.geometry.attributes.position.array; for (var vi2 = 0; vi2 < VN; vi2++) { var e = VD[vi2]; if (e.d) { e.k -= dt * .07; if (e.k < 0) e.k += 1; } else { e.k += dt * .06; if (e.k > 1) e.k -= 1; } var yv = Y.flash + e.k * (Y.top - Y.flash - .3); var ti2 = Math.min(NT - 1, Math.max(0, Math.round((yv - 1.55) / ((Y.top - 1.6 - 1.55) / (NT - 1))))); var side2 = ti2 % 2 ? 1 : -1; var xv, zv; if (e.d) { xv = side2 * (R0 - .3); zv = (e.r - R0 / 2) * .8; } else { xv = e.r * Math.sin(e.a + Math.sin(t + vi2) * .05); zv = e.r * Math.cos(e.a); } vp[vi2 * 3] = xv; vp[vi2 * 3 + 1] = yv; vp[vi2 * 3 + 2] = zv; var hot = 1 - cl((yv - Y.flash) / (Y.top - Y.flash), 0, 1); cc.setHex(e.d ? 0xd98a2e : 0xffc890).lerp(new T.Color(0xff6a3a), hot * .6); vc[vi2 * 3] = cc.r; vc[vi2 * 3 + 1] = cc.g; vc[vi2 * 3 + 2] = cc.b; } vap.geometry.attributes.position.needsUpdate = true; vap.geometry.attributes.color.needsUpdate = true; }
          /* шамдар жыбыры */
          lamps.forEach(function (lp, i) { lp.material.opacity = .5 + .08 * Math.sin(t * 2 + i); });
        }
      };
    }
  };
  /* Таңдау тізіміндегі атауы */
  try { (window.X3LIST || []).forEach(function (l) { if (l[0] === "dist") { l[1] = "Мұнай фракциялары"; l[2] = "Атмосфералық айдау: пеш, колонна, стриппинг, өнімдер"; } }); } catch (e) {}
  X.dist.v2 = 1;
})();
