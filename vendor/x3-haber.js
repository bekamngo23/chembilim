/* chembilim · 3D түсіндірме: «Аммиак синтезі» (V198, нөлден жаңа, X3K + X3PROC)
   Габер–Бош зауыты: табиғи газ → күкірттен тазарту → түтікті риформинг пеші → екінші риформинг (ауа → N₂) → CO конверсиясы →
   CO₂ сіңіру колоннасы → метандау → компрессор → синтез колоннасы (кесінді: 3 катализатор қабаты, аралық жылу алмастырғыштар) →
   салқындату және бөлгіш (−20 °C, сұйық NH₃) → рециркуляция → сұйық аммиак резервуары.
   Дереккөз: Wikipedia «Haber process»; ΔH(NH₃) — түзілу энтальпиясынан (−45,9 кДж/моль × 2). */
(function () {
  var X = window.X3D, H = window.X3H; if (!X || !H || !window.THREE || !window.X3K) return;
  var old = X.haber || {};
  function fr(lead, rows) { return lead + '<span class="x3-fr">' + rows.map(function (r) { return "<i>" + r[0] + "</i><b>" + r[1] + "</b>"; }).join("") + "</span>"; }
  var CX = 6.5, CY0 = .6, CY1 = 8.6;   /* синтез колоннасы */
  var BEDS = [[6.6, 7.9], [4.4, 5.9], [1.6, 3.7]];
  var jr = old.journey ? JSON.parse(JSON.stringify(old.journey)) : null;
  if (jr) jr.path = [[-15, 1.2, 0], [-13, 1.2, 0], [-11, 2, 0], [-8.6, 3.2, 0], [-8.6, 1.6, .4], [-5.6, 2.8, 0], [-3.4, 3.2, 0], [-1.2, 4.6, 0], [1.6, 2.2, 0], [3.6, 2.2, 0], [CX, 8.4, 0], [CX, 7.2, 0], [CX, 6.2, 0], [CX, 5.2, 0], [CX, 4.0, 0], [CX, 2.8, 0], [CX, 1.4, 0], [8.8, 1.4, 0], [10.6, 3.2, 0], [12.4, 2.2, 0], [12.4, 1.2, 0], [14.6, .8, 2]];

  X.haber = {
    q: "Аммиак синтезі", theme: "warm", bg: ["#2a2c30", "#08090b"], fov: 34, exposure: 1.0, dmin: 1.4, dmax: 64,
    mode0: "ext", free: { az: .22, el: .38, d: 40, tg: [-1, 3, 0], bx: [-20, 20], bz: [-10, 10], by: [0, 12] },
    kz: old.kz, micro: old.micro, journey: jr,
    tags: [
      { p: [-15.5, 1.2, 0], t: "Табиғи газ", u: "CH₄ — сутек көзі", c: "#9fb6c8" },
      { p: [-12.5, 2.6, 0], t: "Күкірттен тазарту", u: "ZnO қабаты", c: "#c8d070" },
      { p: [-8.6, 3.6, 0], t: "Бірінші риформинг", u: "CH₄ + H₂O → CO + 3H₂", c: "#ff8a30" },
      { p: [-5.6, 4.2, 0], t: "Екінші риформинг", u: "ауа қосылады → N₂", c: "#ffb060" },
      { p: [-3.4, 3.4, 1.4], t: "CO конверсиясы", u: "CO + H₂O → CO₂ + H₂", c: "#9ad0a0" },
      { p: [-1.2, 6.6, 0], t: "CO₂ сіңіргіш", u: "амин ерітіндісі", c: "#9fc4ff" },
      { p: [1.4, 2.6, 2], t: "Метандау", u: "CO, CO₂ қалдығы → CH₄", c: "#c8c8c8" },
      { p: [3.4, 1.6, -.2], t: "Компрессор", u: "150–250 бар · N₂ : H₂ = 1 : 3", c: "#5ab0ff" },
      { p: [CX, 7.2, 0], t: "Синтез колоннасы", u: "N₂ + 3H₂ ⇌ 2NH₃ · Fe катализатор", c: "#ff7a30" },
      { p: [10.6, 2.6, 0], t: "Салқындатқыш", u: "газ суытылады", c: "#7ee0b8" },
      { p: [12.4, 2.4, 0], t: "Бөлгіш · −20 °C", u: "NH₃ сұйылады", c: "#c890ff" },
      { p: [15.5, 2.8, 2.5], t: "Сұйық аммиак", u: "резервуар", c: "#c890ff" }
    ],
    steps: [
      { t: "Табиғи газ: тазарту", d: fr("Сутектің негізгі көзі — табиғи газ (метан). Алдымен одан күкірт қосылыстары алынады.", [["Неге", "күкірт катализаторларды улайды"], ["Қалай", "гидросульфидтеу, сосын мырыш оксиді (ZnO) қабаты"], ["Әлемде", "аммиактың 72 %-ы табиғи газдан алынады (2012)"]]), cam: [-.4, .25, 14], tg: [-13, 1.8, 0], hl: [[-12.5, 0, 1.8]], fl: ["ng"] },
      { t: "Бірінші риформинг", d: fr("Метан су буымен бірге жүздеген түтікке толы пештен өтеді; түтіктердің ішінде никель катализаторы.", [["Реакция", "CH₄ + H₂O → CO + 3H₂"], ["Жылу", "ΔH = +206 кДж/моль — жылу сіңіреді, пеш жалынмен қыздырады"], ["Катализатор", "NiO–Al₂O₃"]]), cam: [-.15, .2, 11], tg: [-8.6, 2.6, 0], band: [[.6, 4.2, 0xff8a30, -8.6, 0, 2.0]], fl: ["ng", "syn"] },
      { t: "Екінші риформинг: азот кіреді", d: fr("Газға <b>ауа</b> қосылады: оттек қалған метанды жағады, ал азот газда қалады — синтезге керек N₂ осылай келеді.", [["Не болады", "қалған CH₄ жанып, температура көтеріледі"], ["Нәтиже", "N₂ + H₂ + CO + CO₂ қоспасы"], ["Ауа", "N₂ көзі — ауа"]]), cam: [.0, .2, 10], tg: [-5.6, 2.8, 0], hl: [[-5.6, 0, 1.4]], fl: ["air", "syn"] },
      { t: "CO конверсиясы", d: fr("CO су буымен әрекеттесіп, қосымша сутек береді.", [["Реакция", "CO + H₂O → CO₂ + H₂"], ["Пайдасы", "сутек көбейеді, CO азаяды"], ["Қысым", "риформинг, конверсия, CO₂ жою, метандау — ≈25–35 бар"]]), cam: [.1, .2, 10], tg: [-3.4, 2.4, 1], hl: [[-3.4, 1.4, 1.3]], fl: ["syn"] },
      { t: "CO₂ жою және метандау", d: fr("Енді газдағы CO₂ мен CO-ның қалдығы алынады — олар синтез катализаторын улайды.", [["CO₂", "амин (этаноламин) ерітіндісімен сіңіріледі"], ["Метандау", "қалған CO мен CO₂ катализатормен CH₄-ке айналады"], ["Нәтиже", "таза N₂ + 3H₂ қоспасы"]]), cam: [.15, .2, 12], tg: [0, 3.6, .8], hl: [[-1.2, 0, 1.4], [1.4, 2, 1.0]], fl: ["syn", "co2"] },
      { t: "Компрессор", d: fr("Синтез газы өте жоғары қысымға дейін сығылады.", [["Қысым", "көбіне 150–250 бар (әдіске қарай 60–350 бар)"], ["Қатынас", "N₂ : H₂ = 1 : 3"], ["Неге қысым", "реакцияда газ көлемі азаяды (4 → 2), қысым NH₃ шығымын арттырады"]]), cam: [.2, .2, 9], tg: [3.4, 1.4, 0], hl: [[3.4, 0, 1.6]], fl: ["syn", "rec"] },
      { t: "Синтез колоннасы", d: fr("Газ темір катализаторы бар колоннаға кіреді.", [["Реакция", "N₂ + 3H₂ ⇌ 2NH₃, ΔH ≈ −92 кДж (жылу бөлінеді)"], ["Температура", "450–550 °C (катализатор 400 °C-тан жоғары тиімді)"], ["Катализатор", "темір + промоторлар: K₂O, Al₂O₃, CaO, MgO"], ["Ымыра", "суықта тепе-теңдік NH₃ жағына ығысады, бірақ реакция баяу"]]), cam: [.15, .12, 13], tg: [CX, 4.6, 0], band: [[CY0, CY1, 0xff7a30, CX, 0, 1.25]], fl: ["syn", "hot"] },
      { t: "Катализатор қабаттары", d: fr("Колоннаның ішінде үш катализатор қабаты бар, араларында жылу алмастырғыш.", [["Неге бөлек", "реакция жылу шығарады — газды қабаттар арасында суытпаса, тепе-теңдік кері ығысады"], ["Бір өтуде", "газдың ≈15 %-ы ғана NH₃-ке айналады"], ["Шығатын газда", "≈20 % NH₃"]]), cam: [.1, .08, 9], tg: [CX, 4.6, 0], band: [[BEDS[1][0], BEDS[1][1], 0xffb040, CX, 0, 1.1]], fl: ["hot"] },
      { t: "Салқындату: аммиак сұйылады", d: fr("Ыстық газ жылу алмастырғыштарда суытылып, бөлгішке барады.", [["Бөлгіш", "−20 °C-та аммиак сұйыққа айналып, түбіне жиналады"], ["Қысым", "жоғары қысым астында сұйылу оңай"], ["Газда қалады", "N₂, H₂ және 2–5 % NH₃"]]), cam: [.3, .2, 10], tg: [11.4, 2.2, 0], hl: [[12.4, 0, 1.2], [10.6, 0, 1.4]], fl: ["hot", "nh3"] },
      { t: "Рециркуляция", d: fr("Әрекеттеспеген газ қайтадан колоннаға жіберіледі — цикл тұйық.", [["Жалпы конверсия", "рециркуляциямен 97–98 %"], ["Инерт газдар", "аргон жиналмас үшін аз мөлшері шығарылады"], ["Сорғы", "рецикл компрессоры газды қайта айдайды"]]), cam: [.25, .4, 20], tg: [6, 3, 0], fl: ["rec"] },
      { t: "Сұйық аммиак", d: fr("Сұйық NH₃ салқындатылған резервуарға жиналады.", [["Қолданылуы", "азот тыңайтқыштары: аммиак селитрасы, карбамид"], ["Ауқым", "әлемде жылына ≈230 млн т (2018)"], ["Энергия", "әлемдік энергияның 1–2 %-ы, табиғи газдың 3–5 %-ы"]]), cam: [.4, .25, 11], tg: [15.5, 2, 2.5], hl: [[15.5, 2.5, 2.2]], fl: ["nh3"] }
    ],
    labels: [
      { p: [-15.5, 1.2, 0], t: "Табиғи газ", u: "CH₄", o: [-40, -50], s: [0] },
      { p: [-12.5, 2.6, 0], t: "ZnO қабаты", u: "күкіртті ұстайды", o: [40, -50], s: [0] },
      { p: [-8.6, 2.2, .3], t: "Катализатор түтіктері", u: "ішінде никель катализаторы", o: [-80, -30], s: [1] },
      { p: [-8.6, .6, .5], t: "Жанарғылар", u: "жылу береді", o: [70, 40], s: [1] },
      { p: [-5.6, 3.6, 0], t: "Ауа кіреді", u: "N₂ + O₂", o: [60, -40], s: [2] },
      { p: [-3.4, 3.0, 1.4], t: "CO + H₂O → CO₂ + H₂", u: "", o: [60, -30], s: [3] },
      { p: [-1.2, 6.0, 0], t: "CO₂ сіңіргіш", u: "амин ерітіндісі", o: [-70, -30], s: [4] },
      { p: [1.4, 2.4, 2], t: "Метандау", u: "", o: [60, -30], s: [4] },
      { p: [3.4, 1.6, -.2], t: "Компрессор", u: "150–250 бар", o: [-60, -40], s: [5] },
      { p: [CX, CY1 - .2, .2], t: "Кіретін газ", u: "N₂ + 3H₂", o: [-90, -20], s: [6] },
      { p: [CX, 4.8, .4], t: "Fe катализатор", u: "450–550 °C", o: [-90, 10], s: [6] },
      { p: [CX, 4.0, .5], t: "Аралық жылу алмастырғыш", u: "газды суытады", o: [90, 20], s: [7] },
      { p: [CX, 5.2, .5], t: "2-қабат", u: "N₂ + 3H₂ ⇌ 2NH₃", o: [-90, -20], s: [7] },
      { p: [12.4, .8, .4], t: "Сұйық NH₃", u: "−20 °C", o: [60, 30], s: [8] },
      { p: [9.2, 6.2, -2.4], t: "Рецикл газы", u: "N₂ + H₂ → қайта", o: [60, -30], s: [9] },
      { p: [15.5, 2.8, 2.5], t: "Аммиак резервуары", u: "", o: [60, -30], s: [10] }
    ],
    build: function (ctx) {
      var S = X.haber, K = window.X3K(ctx, S, { scol: { ng: 0xb8c8d8, syn: 0x9fd0ff, air: 0xeaf6ff, co2: 0xb0b0b0, hot: 0xff9a50, nh3: 0xd6a0ff, rec: 0x6ab0ff }, shadow: [-22, 22, 14, -12], fogC: 0x101214 });
      var T = K.T, s = K.s, M = K.M, rep2 = K.rep2, rnd = K.rnd, mt = K.m, P0 = K.P0, PL = K.PL;
      var cutObs = [], fullObs = [];
      function vessel(x, y, z, r, h, m, cut, g) { var ob = new T.Mesh(cut ? new T.CylinderGeometry(r, r, h, 40, 1, true, P0, PL) : new T.CylinderGeometry(r, r, h, 40), m); ob.position.set(x, y + h / 2, z); (g || s).add(ob); [y, y + h].forEach(function (yy, i) { var d = new T.Mesh(cut ? new T.SphereGeometry(r, 32, 10, P0, PL, i ? 0 : Math.PI / 2, Math.PI / 2) : new T.SphereGeometry(r, 32, 10, 0, Math.PI * 2, i ? 0 : Math.PI / 2, Math.PI / 2), m); d.position.set(x, yy, z); d.scale.y = .55; (g || s).add(d); }); return ob; }
      function skirt(x, z, r, h) { K.cyl(r, r * 1.05, h, mt.dark, x, h / 2, z, 32); }
      function platform(x, z, r, y) { var p = new T.Mesh(new T.RingGeometry(r + .02, r + .6, 40), mt.grate); p.rotation.x = -Math.PI / 2; p.position.set(x, y, z); s.add(p); var rl = new T.Mesh(new T.TorusGeometry(r + .58, .02, 6, 40), mt.yel); rl.rotation.x = Math.PI / 2; rl.position.set(x, y + .5, z); s.add(rl); for (var i = 0; i < 10; i++) { var a = i / 10 * Math.PI * 2; K.cyl(.015, .015, .5, mt.yel, x + (r + .58) * Math.cos(a), y + .25, z + (r + .58) * Math.sin(a), 6); } }
      var vesM = M({ color: 0xd0d4d8, map: rep2(H.texBrushed("hv", "#cfd3d7", "rgba(255,255,255,.25)"), 4, 3), metalness: .7, roughness: .35 });
      var hotTube = M({ color: 0xa0401a, emissive: 0xff4a10, emissiveIntensity: 1.1, metalness: .6, roughness: .4 });

      /* ===== 1. Газ кірісі және күкірттен тазарту ===== */
      K.pipe([[-18, 1.2, 0], [-14, 1.2, 0], [-13.4, 1.2, 0]], .18, mt.steel, "ng");
      [-13, -12].forEach(function (x, i) { skirt(x, 0, .5, .4); var v = vessel(x, .4, 0, .5, 3.0, vesM); K.info(v, "Күкірттен тазарту", "Мырыш оксиді (ZnO) қабаты газдағы күкірт қосылыстарын ұстап қалады."); });
      K.pipe([[-12, 3.6, 0], [-12, 4.2, 0], [-10.6, 4.2, 0], [-10.6, 3.8, 0]], .14, mt.steel, "ng");

      /* ===== 2. Бірінші риформинг: түтікті пеш (алдыңғы қабырғасы кесінді) ===== */
      var rf = K.grp(-8.6, 0, 0); var rfM = M({ color: 0x9a9fa5, map: rep2(H.texSteel(), 2, 2), metalness: .5, roughness: .55 });
      K.box(3.6, .3, 2.6, mt.conc, 0, .15, 0, rf); K.box(3.6, 3.6, .12, rfM, 0, 2.1, -1.25, rf); [-1.75, 1.75].forEach(function (x) { K.box(.12, 3.6, 2.6, rfM, x, 2.1, 0, rf); }); K.box(3.6, .14, 2.6, rfM, 0, 3.95, 0, rf);
      var fw = K.box(3.6, 3.6, .12, rfM, 0, 2.1, 1.25, rf); fullObs.push(fw);
      var lin = K.box(3.3, 3.4, .1, M({ color: 0xffffff, map: rep2(H.texBrick(), 3, 3), roughness: .9 }), 0, 2.1, -1.15, rf); lin.userData.thin = 1;
      var tubes = []; for (var tr = 0; tr < 2; tr++) for (var tc = 0; tc < 9; tc++) { var tb = K.cyl(.06, .06, 3.4, hotTube, -1.4 + tc * .35, 2.1, -.35 + tr * .7, 10, rf); tubes.push(tb); }
      K.info(tubes[0], "Риформинг түтіктері", "Ішінде никель катализаторы бар қыздырылған түтіктер. Метан мен су буы осында сутекке айналады: CH₄ + H₂O → CO + 3H₂.");
      tubes.forEach(function (t) { K.info(t, "Риформинг түтіктері", "Ішінде никель катализаторы бар қыздырылған түтіктер: CH₄ + H₂O → CO + 3H₂ (ΔH = +206 кДж/моль)."); });
      var flames = []; var fmat = new T.MeshBasicMaterial({ color: 0x6aa8ff, transparent: true, opacity: .75, blending: T.AdditiveBlending, depthWrite: false });
      for (var fb = 0; fb < 8; fb++) { var f = new T.Mesh(new T.ConeGeometry(.08, .6, 10, 1, true), fmat.clone()); f.position.set(-1.4 + fb * .4, .6, 0); f.userData.keep = 1; rf.add(f); flames.push(f); }
      K.vis(flames, "real ext");
      K.frame(function (dt, t) { flames.forEach(function (f, i) { var q = .85 + .25 * Math.sin(t * 13 + i * 2); f.scale.set(1, q, 1); f.position.y = .55 + .25 * q; }); });
      var rfL = new T.PointLight(0xff7030, 3, 5, 1); rfL.position.set(0, 2, .3); rf.add(rfL);
      K.cyl(.35, .4, 4.5, M({ color: 0x8b8580, roughness: .9 }), 1.2, 6.2, -.8, 20, rf); K.smoke(-7.4, 8.6, -.8, { n: 24, op: .45, h: 5.5, size: 1.1, col: 0xc4c4c4 });
      K.info(K.shadow(rf), "Бірінші риформинг пеші", "Ұзын пеште жүздеген катализатор түтігі тұрады, сыртынан газ жанарғылары қыздырады.");
      K.pipe([[-8.6, 4.0, 0], [-8.6, 4.6, 0], [-5.6, 4.6, 0], [-5.6, 4.1, 0]], .16, mt.steel, "syn");

      /* ===== 3. Екінші риформинг (ауа кіреді) ===== */
      skirt(-5.6, 0, .6, .5); var sr = vessel(-5.6, .5, 0, .6, 3.4, M({ color: 0x9aa0a6, metalness: .6, roughness: .45 }));
      K.info(sr, "Екінші риформинг", "Ішкі жағы отқа төзімді. Ауа қосылып, қалған метан жанады; ауадағы азот синтезге керек N₂ береді.");
      K.pipe([[-5.6, 3.9, 2.8], [-5.6, 3.9, .7]], .1, M({ color: 0xc8d8e8 }), "air");
      var airC = K.grp(-5.6, 0, 3.4); K.box(1.0, 1.0, 1.0, M({ color: 0x3f6fa8, metalness: .4 }), 0, .5, 0, airC); K.pipe([[-5.6, 1.0, 3.4], [-5.6, 3.9, 3.4], [-5.6, 3.9, 2.8]], .1, M({ color: 0xc8d8e8 }), "air"); K.info(airC, "Ауа компрессоры", "Екінші риформингке ауа айдайды.");
      K.pipe([[-5.6, .5, .6], [-5.6, .3, 1.4], [-3.4, .3, 1.4]], .14, mt.steel, "syn");

      /* ===== 4. CO конверсиясы ===== */
      [[-3.8, 1.4], [-3.0, 1.4]].forEach(function (q, i) { skirt(q[0], q[1], .4, .4); var v = vessel(q[0], .4, q[1], .4, 2.2, vesM); K.info(v, i ? "Төмен температуралы конверсия" : "Жоғары температуралы конверсия", "CO + H₂O → CO₂ + H₂: CO азайып, сутек көбейеді."); });
      K.pipe([[-3.0, 2.8, 1.4], [-2.2, 2.8, .4], [-1.2, 1.2, 0]], .12, mt.steel, "syn");
      /* ===== 5. CO₂ сіңіргіш, регенератор, метандау ===== */
      skirt(-1.2, 0, .55, .6); var ab = vessel(-1.2, .6, 0, .55, 6.4, vesM); platform(-1.2, 0, .55, 3.6); platform(-1.2, 0, .55, 6.2);
      K.info(ab, "CO₂ сіңіргіш колонна", "Газ жоғары көтеріледі, амин ерітіндісі төмен ағады — CO₂ сіңіріледі.");
      skirt(-1.2, -2.6, .45, .5); var rg = vessel(-1.2, .5, -2.6, .45, 5.0, vesM); K.info(rg, "Регенератор", "Аминнен CO₂ қыздырып бөлінеді; амин қайта сіңіргішке оралады.");
      K.pipe([[-1.2, 7.2, -.1], [-1.2, 7.8, -1.3], [-1.2, 6.0, -2.5]], .07, M({ color: 0x9fc4ff }), "co2", null, .6);
      K.pipe([[-1.2, 6.0, -2.6], [-1.2, 7.2, -2.6], [-1.2, 8.4, -2.6]], .1, mt.steel, "co2", null, .8);
      skirt(1.4, 2, .4, .4); var mth = vessel(1.4, .4, 2, .4, 1.8, vesM); K.info(mth, "Метандау", "Қалған CO мен CO₂ катализатор бетінде сутекпен әрекеттесіп, зиянсыз CH₄-ке айналады.");
      K.pipe([[-1.2, 7.4, 0], [-.2, 7.4, 0], [1.4, 3.2, 1.6], [1.4, 2.8, 2]], .1, mt.steel, "syn"); K.pipe([[1.4, .4, 2.4], [2.6, .6, 1.4], [2.8, 1.3, .2]], .1, mt.steel, "syn");

      /* ===== 6. Компрессор (турбинамен) ===== */
      var cp = K.grp(3.4, 0, -.2); K.box(3.2, .5, 1.6, mt.conc, 0, .25, 0, cp);
      var cas = K.cyl(.55, .55, 1.6, M({ color: 0x5b7a99, metalness: .5, roughness: .45 }), 0, 1.15, 0, 32, cp); cas.rotation.z = Math.PI / 2;
      var tur = K.cyl(.45, .6, 1.0, M({ color: 0x7a8a9a, metalness: .6, roughness: .4 }), -1.3, 1.15, 0, 32, cp); tur.rotation.z = Math.PI / 2;
      var shaft = K.grp(.9, 1.15, 0, cp); var sh = K.cyl(.08, .08, .5, mt.steel, 0, 0, 0, 12, shaft); sh.rotation.z = Math.PI / 2; K.box(.06, .3, .06, mt.yel, 0, 0, .09, shaft); K.spin(shaft, "x", 20);
      K.info(K.shadow(cp), "Синтез газы компрессоры", "Бу турбинасы айналдыратын көпсатылы компрессор. Газды 150–250 барға дейін сығады.");
      K.pipe([[4.2, 1.15, 0], [4.8, 1.15, 0], [4.8, 9.4, 0], [CX, 9.4, 0], [CX, CY1 + .55, 0]], .14, mt.steel, "syn");

      /* ===== 7. Синтез колоннасы (кесінді: 3 катализатор қабаты) ===== */
      var sc = K.grp(0, 0, 0); var thick = M({ color: 0x8a9096, map: rep2(H.texSteel(), 2, 6), metalness: .7, roughness: .4 });
      K.cyl(1.25, 1.35, CY0, mt.dark, CX, CY0 / 2, 0, 40, sc);
      var shellC = new T.Mesh(new T.CylinderGeometry(1.1, 1.1, CY1 - CY0, 48, 1, true, P0, PL), thick); shellC.position.set(CX, (CY0 + CY1) / 2, 0); sc.add(shellC);
      var shellF = K.cyl(1.1, 1.1, CY1 - CY0, thick, CX, (CY0 + CY1) / 2, 0, 48, sc); fullObs.push(shellF); cutObs.push(shellC);
      var hdC = new T.Mesh(new T.SphereGeometry(1.1, 40, 12, 0, Math.PI * 2, 0, Math.PI / 2), thick); hdC.scale.y = .5; hdC.position.set(CX, CY1, 0); sc.add(hdC);
      for (var bj = 0; bj < 8; bj++) { var bnd = new T.Mesh(new T.TorusGeometry(1.12, .03, 6, 48, PL), mt.steel); bnd.rotation.x = Math.PI / 2; bnd.rotation.z = -P0 - PL + Math.PI / 2; bnd.position.set(CX, CY0 + .5 + bj * 1.0, 0); sc.add(bnd); cutObs.push(bnd); var bf2 = new T.Mesh(new T.TorusGeometry(1.12, .03, 6, 48), mt.steel); bf2.rotation.x = Math.PI / 2; bf2.position.set(CX, CY0 + .5 + bj * 1.0, 0); sc.add(bf2); fullObs.push(bf2); }
      var catM = M({ color: 0x8a7a68, roughness: .85, map: rep2(H.texConcrete(), 3, 2) });
      var beds = BEDS.map(function (b, i) {
        var ob = new T.Mesh(new T.CylinderGeometry(.92, .92, b[1] - b[0], 40, 1, false, P0, PL), catM); ob.position.set(CX, (b[0] + b[1]) / 2, 0); sc.add(ob);
        var ctr = new T.Mesh(new T.CylinderGeometry(.22, .22, b[1] - b[0] + .1, 20, 1, true), mt.steel); ctr.position.set(CX, (b[0] + b[1]) / 2, 0); sc.add(ctr); ctr.userData.thin = 1;
        K.info(ob, (i + 1) + "-катализатор қабаты", "Темір катализаторы түйіршіктері (K₂O, Al₂O₃, CaO промоторларымен). Газ қабаттан радиал бағытта өтеді: N₂ + 3H₂ ⇌ 2NH₃.");
        cutObs.push(ob, ctr); return ob;
      });
      [[5.9, 6.6], [3.7, 4.4]].forEach(function (q) { var hx = K.grp(CX, (q[0] + q[1]) / 2, 0, sc); for (var c = 0; c < 6; c++) { var tb2 = K.cyl(.025, .025, q[1] - q[0] - .05, M({ color: 0xc8a070, metalness: .8, roughness: .3 }), .35 * Math.cos(c), 0, .35 * Math.sin(c), 8, hx); } K.info(hx, "Аралық жылу алмастырғыш", "Қабаттан шыққан ыстық газды суытады — жылу бөлінетін реакцияның тепе-теңдігі NH₃ жағында сақталады."); cutObs.push(hx); });
      var scL = new T.PointLight(0xffa060, 3.0, 7, 1); scL.position.set(CX, 5, 1.2); s.add(scL); cutObs.push(scL);
      platform(CX, 0, 1.1, 3.0); platform(CX, 0, 1.1, 6.2);
      K.info(shellF, "Синтез колоннасы", "Қабырғасы өте қалың (жоғары қысым!) болат цилиндр. Ішінде темір катализаторының үш қабаты бар.");
      K.shadow(sc);
      /* колонна ішіндегі газ ағыны: жоғарыдан төмен, қабаттардан өтеді; түсі NH₃ көбейген сайын өзгереді */
      var GN = 160, gas = H.pts(GN, .08, ctx.glow, true); gas.userData.keep = 1; s.add(gas); var GD = []; for (var gi = 0; gi < GN; gi++) GD.push({ k: rnd(gi * 1.3), a: P0 + rnd(gi + 4) * PL, r: .25 + rnd(gi + 9) * .6 });
      var gc = gas.geometry.attributes.color.array, cA = new T.Color(), cS = new T.Color(0x9fd0ff), cN = new T.Color(0xd6a0ff);
      K.vis([gas], "real xray bp");
      K.frame(function (dt) { if (!gas.visible) return; var p = gas.geometry.attributes.position.array; for (var i = 0; i < GN; i++) { var d = GD[i]; d.k += dt * .07; if (d.k > 1) d.k -= 1; var y = CY1 - .2 - d.k * (CY1 - CY0 - .6); p[i * 3] = CX + d.r * Math.sin(d.a); p[i * 3 + 1] = y; p[i * 3 + 2] = d.r * Math.cos(d.a); cA.copy(cS).lerp(cN, d.k * .9); gc[i * 3] = cA.r; gc[i * 3 + 1] = cA.g; gc[i * 3 + 2] = cA.b; } gas.geometry.attributes.position.needsUpdate = true; gas.geometry.attributes.color.needsUpdate = true; });

      /* ===== 8. Салқындатқыш, бөлгіш ===== */
      K.pipe([[CX, CY0 + .2, 1.0], [CX, .4, 1.6], [9.0, .4, 1.6], [9.6, 2.4, 0]], .14, M({ color: 0x9a7a6a, metalness: .5 }), "hot");
      var cool = K.grp(10.6, 0, 0); var ch = K.cyl(.55, .55, 2.6, M({ color: 0x5b8a7a, metalness: .5, roughness: .45 }), 0, 2.2, 0, 32, cool); ch.rotation.z = Math.PI / 2; [-1, 1].forEach(function (x) { K.box(.2, 1.9, .9, mt.conc, x * .9, .95, 0, cool); });
      K.info(K.shadow(cool), "Салқындатқыш", "Ыстық газ сумен, кейін салқындатқыш агентпен суытылады.");
      K.pipe([[11.9, 2.2, 0], [12.4, 2.2, 0], [12.4, 1.9, 0]], .12, mt.steel, "hot");
      var sepG = K.grp(0, 0, 0); var sep = vessel(12.4, .2, 0, .55, 1.6, vesM, true, sepG); var sepF = vessel(12.4, .2, 0, .55, 1.6, vesM, false, sepG);
      var liq = new T.Mesh(new T.CylinderGeometry(.5, .5, .55, 32, 1, false, P0, PL), M({ color: 0xc8a8ff, transparent: true, opacity: .75, roughness: .1, emissive: 0x3a1a6a, emissiveIntensity: .4 })); liq.position.set(12.4, .5, 0); s.add(liq); liq.userData.thin = 1;
      K.info(liq, "Сұйық аммиак", "−20 °C-та сұйылған NH₃ бөлгіштің түбіне жиналады.");
      cutObs.push(sep, liq); fullObs.push(sepF);
      K.pipe([[12.4, .2, .5], [12.4, .2, 2.5], [14.6, .4, 2.5]], .08, M({ color: 0xa080c8 }), "nh3", null, .6);
      /* рециркуляция */
      K.pipe([[12.4, 2.0, -.2], [12.4, 6.2, -2.4], [4.8, 6.2, -2.4], [2.4, 1.15, -.7]], .12, mt.steel, "rec");
      /* ===== 9. Аммиак резервуары ===== */
      var st = K.grp(15.5, 0, 2.5); K.cyl(1.6, 1.6, 2.6, mt.white, 0, 1.4, 0, 40, st); var dm = new T.Mesh(new T.SphereGeometry(1.6, 40, 10, 0, Math.PI * 2, 0, Math.PI / 2), mt.white); dm.scale.y = .35; dm.position.y = 2.7; st.add(dm); K.box(4, .2, 4, mt.conc, 0, .1, 0, st);
      K.info(K.shadow(st), "Аммиак резервуары", "Сұйық аммиак салқындатылған қос қабырғалы резервуарда сақталады.");
      /* Эстакада және жұмысшылар */
      for (var rx = -14; rx <= 14; rx += 3.5) { K.box(.15, 4.2, .15, mt.blue, rx, 2.1, -4.2); K.box(.15, .15, 1.2, mt.blue, rx, 4.2, -4.2); }
      K.box(28.5, .12, .12, mt.blue, 0, 4.2, -4.6); K.box(28.5, .12, .12, mt.blue, 0, 4.2, -3.8);
      K.worker(function (t) { var a = t * .2; return [CX + 1.45 * Math.cos(a), 3.0, 1.45 * Math.sin(a)]; }, 0xe86a1c, { title: "Оператор", text: "Синтез колоннасының температурасы мен қысымын тексереді." });
      K.worker(function (t) { var u = .5 + .5 * Math.sin(t * .18); return [-12 + u * 20, 0, 3.6]; }, 0x2f6db5);
      K.worker(function (t) { return [3.4, 0, 1.4 + .3 * Math.sin(t * .4), Math.PI, 1]; }, 0xe86a1c, { title: "Машинист", text: "Компрессор мен турбинаның жұмысын бақылайды." });
      /* Рентген: колоннадағы температура */
      var ht = K.heatTex([[0, "#ffd60a"], [.35, "#ff3b30"], [.5, "#ffb020"], [.7, "#ff3b30"], [1, "#ff7a30"]]);
      var hb = new T.Mesh(new T.CylinderGeometry(1.0, 1.0, CY1 - CY0 - .4, 32, 1, true), new T.MeshBasicMaterial({ map: ht, transparent: true, opacity: .35, side: T.DoubleSide, depthWrite: false })); hb.position.set(CX, (CY0 + CY1) / 2, 0); hb.userData.keep = 1; s.add(hb); K.vis([hb], "xray");
      K.xtag("450–550 °C", [CX + 2.2, 5.2, .4], "#ffb070"); K.xtag("−20 °C", [12.4 + 1.6, 1.2, .4], "#9fc4ff");
      K.cutPair(cutObs, fullObs);
      return K.done();
    }
  };
  try { (window.X3LIST || []).forEach(function (l) { if (l[0] === "haber") { l[1] = "Аммиак синтезі"; l[2] = "Габер–Бош: N₂ + 3H₂ ⇌ 2NH₃"; } }); } catch (e) {}
  X.haber.v2 = 1;
  if (window.X3INNER) window.X3INNER("haber", { name: "Синтез колоннасы", steps: [6, 7, 8, 9], c: [6.5, 4.6, 0], r: 3.5, by: [0, 10] });
  setTimeout(function () { var c = window.X3CUR; if (c && c.key === "haber" && !c.v2 && c.box && c.box.isConnected && typeof window.chbRR === "function") window.chbRR(); }, 0);
})();
