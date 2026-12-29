/* chembilim · 3D түсіндірме: «Күкірт қышқылы» (V199, нөлден жаңа, X3K + X3PROC)
   Түйіспелі әдіс (қос түйісу — қос сіңіру): күкірт қоймасы → балқытқыш → ауа үрлеуіш → кептіру мұнарасы → күкірт пеші (жалын) →
   қазандық-утилизатор → түйіспелі аппарат (кесінді: 4 катализатор қабаты V₂O₅) + жылу алмастырғыштар →
   аралық сіңіргіш → соңғы сіңіргіш (кесінді: саптама) → мұржа; қышқыл айналым ыдыстары, сорғылар, өнім резервуарлары.
   Дереккөз: Wikipedia «Contact process». */
(function () {
  var X = window.X3D, H = window.X3H; if (!X || !H || !window.THREE || !window.X3K) return;
  var old = X.sulf || {};
  function fr(lead, rows) { return lead + '<span class="x3-fr">' + rows.map(function (r) { return "<i>" + r[0] + "</i><b>" + r[1] + "</b>"; }).join("") + "</span>"; }
  var CVX = 1.5, CV0 = .8, CV1 = 9.0, BEDS = [[7.4, 8.2], [5.5, 6.3], [3.6, 4.4], [1.7, 2.5]];
  var jr = old.journey ? JSON.parse(JSON.stringify(old.journey)) : null;
  if (jr) jr.path = [[-15, 1.0, 2], [-13.6, 1.2, 0], [-11.4, 1.4, 0], [-9.2, 1.4, 0], [-7.2, 1.4, 0], [-5.4, 2.6, 0], [-3.4, 9.6, 0], [CVX, 9.6, 0], [CVX, 7.8, 0], [CVX, 5.9, 0], [CVX, 4.0, 0], [CVX, 3.0, 1.4], [5.2, 3.0, 0], [5.2, 6.0, 0], [5.2, 8.6, 0], [7.4, 9.6, 0], [CVX, 2.1, 0], [CVX, 1.0, 0], [8.6, 1.0, 0], [8.6, 4, 0], [8.6, 6.4, 0], [10.4, 1.2, 2.6]];

  X.sulf = {
    q: "Күкірт қышқылы", theme: "warm", bg: ["#2b2c26", "#090a08"], fov: 34, exposure: 1.0, dmin: 1.4, dmax: 64,
    mode0: "ext", free: { az: .24, el: .14, d: 36, tg: [-2, 4.8, 0], bx: [-20, 18], bz: [-10, 10], by: [0, 12] },
    kz: old.kz, micro: old.micro, journey: jr,
    tags: [
      { p: [-15.5, 1.0, 2.2], t: "Күкірт", u: "S · сары кесек, 115 °C-та балқиды", c: "#f2d43a" },
      { p: [-13.6, 1.6, 0], t: "Балқытқыш", u: "сұйық күкірт пешке айдалады", c: "#f2b43a" },
      { p: [-9.2, 4.6, -3], t: "Кептіру мұнарасы", u: "ауа конц. H₂SO₄-пен кептіріледі", c: "#9fc4ff" },
      { p: [-9.2, 1.6, 0], t: "Күкірт пеші", u: "S + O₂ → SO₂", c: "#ff7a30" },
      { p: [-5.4, 2.0, 0], t: "Қазандық-утилизатор", u: "жылу → су буы", c: "#c8c8c8" },
      { p: [CVX, 8.0, 0], t: "Түйіспелі аппарат", u: "2SO₂ + O₂ ⇌ 2SO₃ · V₂O₅", c: "#e0a040" },
      { p: [5.2, 6.2, 0], t: "Аралық сіңіргіш", u: "SO₃ ұсталады → соңғы қабатқа", c: "#7ee0b8" },
      { p: [8.6, 5.0, 0], t: "Соңғы сіңіргіш", u: "SO₃ + H₂SO₄ → H₂S₂O₇", c: "#7ee0b8" },
      { p: [8.6, 12.0, -2.4], t: "Мұржа", u: "тазартылған газ", c: "#c8c8c8" },
      { p: [11.6, 2.4, 3], t: "Өнім", u: "күкірт қышқылы H₂SO₄", c: "#f2e8a0" }
    ],
    steps: [
      { t: "Шикізат: күкірт", d: fr("Түйіспелі әдістің шикізаты — элементті күкірт (не металл балқыту газдарындағы SO₂).", [["Күкірт", "сары кристалл зат, 115 °C-та балқиды"], ["Балқытқыш", "бумен қыздырылып, сұйық күкірт сорғымен пешке беріледі"], ["Тізбек", "S → SO₂ → SO₃ → H₂SO₄"]]), cam: [-.45, .25, 12], tg: [-14, 1.2, 1], hl: [[-15.5, 2.2, 1.8], [-13.6, 0, 1.2]], fl: ["s"] },
      { t: "Ауаны кептіру", d: fr("Жағуға керек ауа алдымен кептіріледі.", [["Қалай", "ауа мұнарада концентрлі H₂SO₄ ағынына қарсы өтеді — ылғал сіңеді"], ["Неге", "ылғал болса SO₃ қышқыл тұманын түзеді, жабдық тот басады"], ["Тазарту", "металл газдары қолданылса — шаң, жуу, кептіру, мышьякты жою"]]), cam: [-.3, .2, 12], tg: [-9.2, 3.4, -2.5], hl: [[-9.2, -3, 1.4]], fl: ["air"] },
      { t: "Күкірт пеші", d: fr("Сұйық күкірт ыстық пешке шашыратылып, кепкен ауада жанады.", [["Реакция", "S + O₂ → SO₂"], ["Жылу", "көп жылу бөлінеді — пеш іші отқа төзімді кірпішпен қапталған"], ["Шығатын газ", "SO₂ + қалған O₂ + N₂"]]), cam: [-.1, .18, 10], tg: [-9.2, 1.5, 0], band: [[.6, 2.4, 0xff7a30, -9.2, 0, 1.2]], fl: ["so2"] },
      { t: "Жылуды пайдалану", d: fr("Ыстық газ қазандық-утилизатордан өтіп суиды, ал оның жылуы су буын береді.", [["Бу", "турбинаға не зауыттың өз қажетіне"], ["Газ", "катализатор қабатына керек температураға дейін суиды"], ["Пайдасы", "зауыт энергияны өзі өндіреді"]]), cam: [.0, .2, 10], tg: [-5.4, 2.0, 0], hl: [[-5.4, 0, 1.6]], fl: ["so2"] },
      { t: "Түйіспелі аппарат", d: fr("Газ катализатор қабаттарынан өтіп, SO₂ SO₃-ке тотығады.", [["Реакция", "2SO₂ + O₂ ⇌ 2SO₃, ΔH = −197 кДж"], ["Катализатор", "V₂O₅ + сілтілі металл сульфаттары (промоторлар)"], ["Температура", "420–620 °C, көбіне ≈450 °C"], ["Қысым", "атмосфералыққа жақын (1–2 атм)"]]), cam: [.15, .12, 13], tg: [CVX, 5, 0], band: [[CV0, CV1, 0xe0a040, CVX, 0, 1.7]], fl: ["so2", "so3"] },
      { t: "Қабаттар және салқындату", d: fr("Аппараттың ішінде бірнеше катализатор қабаты бар (модельде 4).", [["Неге қабат-қабат", "реакция жылу бөледі — қабаттар арасында газ суытылмаса, тепе-теңдік SO₂ жағына ығысады"], ["Жылу алмастырғыштар", "шыққан ыстық газ кіретін газды қыздырады"], ["Төмен t°-та", "катализатор жұмысын тоқтатады, жоғарыда ыдырайды"]]), cam: [.08, .08, 9], tg: [CVX, 5.9, 0], band: [[BEDS[1][0], BEDS[1][1], 0xffb040, CVX, 0, 1.5]], fl: ["so3"] },
      { t: "Аралық сіңіру (қос түйісу)", d: fr("Үш қабаттан кейін газ аралық сіңіргішке барады: түзілген SO₃ ұсталады, ал қалған SO₂ соңғы қабатқа қайтады.", [["Пайдасы", "SO₃ алынғанда тепе-теңдік оңға ығысады"], ["Нәтиже", "SO₂ → SO₃ айналуы 99,8 %-ға дейін"], ["Экология", "мұржадан SO₂ өте аз шығады"]]), cam: [.3, .2, 14], tg: [3.6, 4.5, 0], hl: [[5.2, 0, 1.4]], fl: ["so3", "ret"] },
      { t: "Сіңіру: олеум және қышқыл", d: fr("SO₃ суға емес, концентрлі күкірт қышқылына сіңіріледі.", [["1-реакция", "H₂SO₄ + SO₃ → H₂S₂O₇ (олеум)"], ["2-реакция", "H₂S₂O₇ + H₂O → 2H₂SO₄"], ["Неге суға емес", "SO₃ сумен қатты қызып, сұйық емес — қышқыл тұманын түзеді"], ["Мұнарада", "керамикалық саптама — қышқыл төмен, газ жоғары"]]), cam: [.25, .12, 10], tg: [8.6, 4.5, 0], band: [[1.2, 7.4, 0x7ee0b8, 8.6, 0, 1.2]], fl: ["so3", "acid"] },
      { t: "Өнім: күкірт қышқылы", d: fr("Дайын қышқыл резервуарларға жиналады.", [["Мұржадан", "тазартылған газ (негізінен N₂, O₂)"], ["Қолданылуы", "тыңайтқыштар, уранды шаймалау, металлургия, аккумуляторлар"], ["Қазақстанда", "ең ірі тұтынушысы — уранды жерасты шаймалау"]]), cam: [.35, .22, 13], tg: [11, 2, 2], hl: [[11.6, 3, 2.0]], fl: ["acid"] }
    ],
    labels: [
      { p: [-15.5, 1.0, 2.2], t: "Күкірт қоймасы", u: "S", o: [-40, -40], s: [0] },
      { p: [-13.6, 1.6, 0], t: "Балқытқыш", u: "≈115 °C-тан жоғары", o: [50, -40], s: [0] },
      { p: [-9.2, 4.6, -3], t: "Кептіру мұнарасы", u: "конц. H₂SO₄", o: [-60, -30], s: [1] },
      { p: [-11.6, 1.0, -3], t: "Ауа үрлеуіш", u: "", o: [-40, 40], s: [1] },
      { p: [-9.6, 1.4, .4], t: "Жалын", u: "S + O₂ → SO₂", o: [-80, -30], s: [2] },
      { p: [-8.0, 1.4, .3], t: "Шашыратқыш", u: "сұйық күкірт", o: [70, 30], s: [2] },
      { p: [-5.4, 2.6, 0], t: "Бу барабаны", u: "", o: [-60, -40], s: [3] },
      { p: [CVX, 8.6, .3], t: "1-қабат", u: "V₂O₅", o: [-90, -10], s: [4] },
      { p: [CVX, 6.0, .3], t: "2-қабат", u: "газ суытылып кіреді", o: [-90, -10], s: [5] },
      { p: [CVX + 1.9, 6.6, 0], t: "Жылу алмастырғыш", u: "", o: [70, -20], s: [5] },
      { p: [5.2, 6.2, 0], t: "Аралық сіңіргіш", u: "SO₃ ұсталады", o: [60, -30], s: [6] },
      { p: [CVX, 2.1, .3], t: "4-қабат", u: "қалған SO₂ → SO₃", o: [-90, 10], s: [6] },
      { p: [8.6, 4.0, .3], t: "Саптама", u: "керамика", o: [70, 20], s: [7] },
      { p: [8.6, 7.0, .3], t: "Қышқыл шашыратқыш", u: "H₂SO₄ ↓", o: [-80, -20], s: [7] },
      { p: [11.6, 2.4, 3], t: "Қышқыл резервуарлары", u: "H₂SO₄", o: [60, -30], s: [8] }
    ],
    build: function (ctx) {
      var S = X.sulf, K = window.X3K(ctx, S, { mood: "day", pad: [40, 16, -1, 0], scol: { s: 0xf2d43a, air: 0xeaf6ff, so2: 0xffd080, so3: 0xf0f0a0, ret: 0xc8e070, acid: 0xb8f0d0 }, shadow: [-22, 20, 14, -12] });
      var T = K.T, s = K.s, M = K.M, rep2 = K.rep2, rnd = K.rnd, mt = K.m, P0 = K.P0, PL = K.PL;
      var cutObs = [], fullObs = [];
      var vesM = M({ color: 0xc9cdd1, map: rep2(H.texBrushed("sv", "#c9cdd1", "rgba(255,255,255,.25)"), 4, 3), metalness: .6, roughness: .4 });
      var brickT = M({ color: 0xb8a890, map: rep2(H.texBrick(), 3, 6), roughness: .9 });
      function tower(x, z, r, h, m, cut, fill) {
        var g = K.grp(x, 0, z);
        var full = K.cyl(r, r, h, m, 0, h / 2, 0, 40, g); fullObs.push(full);
        var c = new T.Mesh(new T.CylinderGeometry(r, r, h, 40, 1, true, P0, PL), m); c.position.y = h / 2; g.add(c); cutObs.push(c);
        var dm = new T.Mesh(new T.SphereGeometry(r, 32, 10, 0, Math.PI * 2, 0, Math.PI / 2), m); dm.scale.y = .45; dm.position.y = h; g.add(dm);
        if (fill) fill(g); return g;
      }
      /* ===== 1. Күкірт: қойма, балқытқыш ===== */
      var pile = new T.Mesh(new T.ConeGeometry(1.9, 1.6, 24, 2), M({ color: 0xf2d43a, roughness: .9, map: rep2(H.texConcrete(), 2, 2) })); pile.position.set(-15.5, .8, 2.2); s.add(K.shadow(pile)); K.info(pile, "Күкірт", "Сары, морт, суда ерімейтін зат. 115 °C-та балқиды.");
      var mel = K.grp(-13.6, 0, 0); K.box(2.0, 1.0, 1.4, M({ color: 0x8a7a5a, metalness: .3, roughness: .7 }), 0, .5, 0, mel); var mlq = K.box(1.8, .05, 1.2, M({ color: 0xe0a020, emissive: 0x6a3a00, emissiveIntensity: .6, roughness: .2 }), 0, 1.0, 0, mel); mlq.userData.keep = 1;
      K.info(K.shadow(mel), "Күкірт балқытқыш", "Бу жылытқыш құбырлары күкіртті балқытады; сұйық күкірт сорғымен пешке беріледі.");
      K.worker(function (t) { return [-14.4, 0, 1.4 + .2 * Math.sin(t * .4), 0, 1]; }, 0xe86a1c, { title: "Оператор", text: "Күкірттің балқуын және берілуін бақылайды." });
      K.pipe([[-12.6, .6, 0], [-11.0, .6, 0], [-10.6, 1.4, 0]], .06, M({ color: 0xc8a040 }), "s", null, .5);
      /* ===== 2. Ауа үрлеуіш және кептіру мұнарасы ===== */
      var bl = K.grp(-11.6, 0, -3); K.box(1.0, .9, .9, M({ color: 0x3f6fa8, metalness: .4 }), 0, .45, 0, bl); var fan = K.grp(-.55, .5, 0, bl); for (var f = 0; f < 3; f++) { var bb = K.box(.03, .6, .1, mt.dark, 0, .25, 0, K.grp(0, 0, 0, fan)); bb.parent.rotation.x = f * 2.09; } K.spin(fan, "x", 8); K.info(bl, "Ауа үрлеуіш", "Ауаны кептіру мұнарасы арқылы пешке айдайды.");
      var dtw = tower(-9.2, -3, .7, 4.2, brickT, false); K.info(dtw, "Кептіру мұнарасы", "Ауа концентрлі күкірт қышқылының ағынына қарсы өтіп, ылғалынан айырылады.");
      K.pipe([[-11.1, .5, -3], [-9.9, .5, -3]], .12, mt.steel, "air"); K.pipe([[-9.2, 4.6, -3], [-9.2, 5.2, -2], [-10.4, 1.6, -.2]], .14, mt.steel, "air");
      /* ===== 3. Күкірт пеші (көлденең, кесінді) ===== */
      var bu = K.grp(-9.2, 1.5, 0);
      var buF = K.cyl(1.0, 1.0, 3.4, vesM, 0, 0, 0, 40, bu); buF.rotation.z = Math.PI / 2; fullObs.push(buF);
      var buC = new T.Mesh(new T.CylinderGeometry(1.0, 1.0, 3.4, 40, 1, true, Math.PI * .4, Math.PI * 1.2), vesM); buC.rotation.z = Math.PI / 2; bu.add(buC); cutObs.push(buC);
      var buL = new T.Mesh(new T.CylinderGeometry(.85, .85, 3.3, 40, 1, true, Math.PI * .4, Math.PI * 1.2), M({ color: 0xffffff, map: rep2(H.texBrick(), 6, 3), roughness: .9, side: T.DoubleSide })); buL.rotation.z = Math.PI / 2; buL.userData.thin = 1; bu.add(buL); cutObs.push(buL);
      [-1.7, 1.7].forEach(function (x) { var e = K.cyl(1.0, 1.0, .1, vesM, x, 0, 0, 40, bu); e.rotation.z = Math.PI / 2; });
      [-1.1, 1.1].forEach(function (x) { K.box(.4, 1.2, 1.4, mt.conc, x, -1.0, 0, bu); });
      var flame = new T.Mesh(new T.ConeGeometry(.45, 2.2, 20, 1, true), new T.MeshBasicMaterial({ color: 0x6a9aff, transparent: true, opacity: .55, blending: T.AdditiveBlending, depthWrite: false, side: T.DoubleSide })); flame.rotation.z = Math.PI / 2; flame.position.x = .2; flame.userData.keep = 1; bu.add(flame); var fgl = H.glowSprite(ctx, 0xff8a40, 2.2, .7); fgl.position.x = .3; bu.add(fgl);
      K.vis([flame, fgl], "real xray");
      var buLt = new T.PointLight(0xff7a30, 3, 4, 1); bu.add(buLt); cutObs.push(buLt);
      K.frame(function (dt, t) { var q = .9 + .15 * Math.sin(t * 11) + .05 * Math.sin(t * 27); flame.scale.set(q, 1, q); fgl.material.opacity = .5 + .2 * q; });
      K.info(K.shadow(bu), "Күкірт пеші", "Сұйық күкірт шашыратылып, кепкен ауада жанады: S + O₂ → SO₂. Ішкі қабырғасы отқа төзімді кірпіш.");
      /* ===== 4. Қазандық-утилизатор ===== */
      var wb = K.grp(-5.4, 0, 0); var wbs = K.cyl(.8, .8, 2.6, vesM, 0, 1.3, 0, 32, wb); wbs.rotation.z = Math.PI / 2; var drum = K.cyl(.4, .4, 2.2, M({ color: 0xb0b4b8, metalness: .5 }), 0, 2.8, 0, 24, wb); drum.rotation.z = Math.PI / 2;
      [-.9, .9].forEach(function (x) { K.box(.12, 1.4, .12, mt.dark, x, 2.1, 0, wb); K.box(.4, .6, 1.2, mt.conc, x, .3, 0, wb); });
      K.info(K.shadow(wb), "Қазандық-утилизатор", "Ыстық SO₂ газы құбырлар арасынан өтіп суиды, ал құбырлардағы су буға айналады.");
      K.smoke(-5.4, 3.3, 0, { n: 14, op: .4, h: 1.6, spread: .7, drift: .3, size: .5, col: 0xf2f2f2 });
      K.pipe([[-7.5, 1.5, 0], [-6.7, 1.5, 0]], .25, vesM, "so2");
      K.pipe([[-4.1, 1.3, 0], [-3.4, 1.3, 0], [-3.4, 9.6, 0], [CVX - .6, 9.6, 0], [CVX, CV1 + .2, 0]], .22, vesM, "so2");
      /* ===== 5. Түйіспелі аппарат (кесінді, 4 қабат) ===== */
      var cv = K.grp(CVX, 0, 0); var cvM = M({ color: 0x9a9fa5, map: rep2(H.texSteel(), 2, 6), metalness: .6, roughness: .45 });
      K.cyl(1.75, 1.85, CV0, mt.dark, 0, CV0 / 2, 0, 40, cv);
      var cvF = K.cyl(1.6, 1.6, CV1 - CV0, cvM, 0, (CV0 + CV1) / 2, 0, 48, cv); fullObs.push(cvF);
      var cvC = new T.Mesh(new T.CylinderGeometry(1.6, 1.6, CV1 - CV0, 48, 1, true, P0, PL), cvM); cvC.position.y = (CV0 + CV1) / 2; cv.add(cvC); cutObs.push(cvC);
      var cvD = new T.Mesh(new T.SphereGeometry(1.6, 40, 10, 0, Math.PI * 2, 0, Math.PI / 2), cvM); cvD.scale.y = .35; cvD.position.y = CV1; cv.add(cvD);
      var catM = M({ color: 0xb07030, roughness: .8, map: rep2(H.texConcrete(), 3, 1) }), plateM = M({ color: 0x6a6e72, metalness: .6, roughness: .5 });
      BEDS.forEach(function (b, i) {
        var bed = new T.Mesh(new T.CylinderGeometry(1.48, 1.48, b[1] - b[0], 48, 1, false, P0, PL), catM); bed.position.y = (b[0] + b[1]) / 2; cv.add(bed); cutObs.push(bed);
        var pl = new T.Mesh(new T.CylinderGeometry(1.5, 1.5, .06, 48, 1, false, P0, PL), plateM); pl.position.y = b[0] - .04; cv.add(pl); pl.userData.thin = 1; cutObs.push(pl);
        K.info(bed, (i + 1) + "-катализатор қабаты", "V₂O₅ катализаторының түйіршіктері (сілтілі металл сульфаттарымен). Газ қабаттан өткенде SO₂ тотығады: 2SO₂ + O₂ ⇌ 2SO₃.");
        if (i < 3) { var hx = K.grp(2.2, (b[0] + BEDS[i + 1][1]) / 2, 0, cv); var hs = K.cyl(.45, .45, 1.2, vesM, 0, 0, 0, 24, hx); K.info(hx, "Жылу алмастырғыш", "Қабаттан шыққан ыстық газды суытады: реакция жылу бөледі, ал SO₃ шығымы суықта жоғары."); K.pipe([[CVX + 1.6, b[0] - .1, 0], [CVX + 2.2, b[0] - .1, 0], [CVX + 2.2, b[0] - .4, 0]], .1, vesM, null); }
      });
      var cvL = new T.PointLight(0xffb060, 2.2, 7, 1); cvL.position.set(CVX, 5, 1.4); s.add(cvL); cutObs.push(cvL);
      for (var p = 0; p < 4; p++) { var ring = new T.Mesh(new T.RingGeometry(1.62, 2.2, 40), mt.grate); ring.rotation.x = -Math.PI / 2; ring.position.set(CVX, 2.9 + p * 1.9, 0); s.add(ring); var rail = new T.Mesh(new T.TorusGeometry(2.18, .02, 6, 40), mt.yel); rail.rotation.x = Math.PI / 2; rail.position.set(CVX, 3.4 + p * 1.9, 0); s.add(rail); }
      K.info(cvF, "Түйіспелі аппарат", "Ішінде V₂O₅ катализаторының бірнеше қабаты бар. SO₂ мен O₂ қабаттан қабатқа өтіп, SO₃-ке айналады.");
      K.shadow(cv);
      /* газ ағыны аппарат ішінде (төмен), түсі SO₂ → SO₃ */
      var GN = 150, gas = H.pts(GN, .08, ctx.glow, true); gas.userData.keep = 1; s.add(gas); var GD = []; for (var gi = 0; gi < GN; gi++) GD.push({ k: rnd(gi * 1.7), a: P0 + rnd(gi + 3) * PL, r: .2 + rnd(gi + 7) * 1.2 });
      var gc = gas.geometry.attributes.color.array, cA = new T.Color(), c1 = new T.Color(0xffd080), c2 = new T.Color(0xf0f0a0);
      K.vis([gas], "real xray bp");
      K.frame(function (dt) { if (!gas.visible) return; var pp = gas.geometry.attributes.position.array; for (var i = 0; i < GN; i++) { var d = GD[i]; d.k += dt * .06; if (d.k > 1) d.k -= 1; var y = CV1 - .2 - d.k * (CV1 - CV0 - .6); pp[i * 3] = CVX + d.r * Math.sin(d.a); pp[i * 3 + 1] = y; pp[i * 3 + 2] = d.r * Math.cos(d.a); cA.copy(c1).lerp(c2, d.k); gc[i * 3] = cA.r; gc[i * 3 + 1] = cA.g; gc[i * 3 + 2] = cA.b; } gas.geometry.attributes.position.needsUpdate = true; gas.geometry.attributes.color.needsUpdate = true; });
      /* ===== 6. Аралық және соңғы сіңіргіштер ===== */
      var packM = M({ color: 0xd8d0c4, roughness: .9, map: rep2(H.texConcrete(), 3, 4) });
      var iat = tower(5.2, 0, .8, 7.0, brickT, false); K.info(iat, "Аралық сіңіргіш", "Үш қабаттан кейінгі газдағы SO₃ осында ұсталады. Қалған SO₂ төртінші қабатқа қайтарылады.");
      var fat = tower(8.6, 0, 1.0, 7.6, brickT, true, function (g) { var pk = new T.Mesh(new T.CylinderGeometry(.92, .92, 3.6, 40, 1, false, P0, PL), packM); pk.position.y = 3.6; g.add(pk); pk.userData.thin = 1; cutObs.push(pk); K.info(pk, "Саптама", "Керамикалық сақиналар мен ершіктер — газ бен қышқылдың жанасу бетін арттырады."); var di = K.cyl(.85, .85, .08, mt.steel, 0, 6.6, 0, 32, g); di.userData.thin = 1; cutObs.push(di); });
      K.info(fat, "Соңғы сіңіргіш", "SO₃ концентрлі күкірт қышқылына сіңіріледі: H₂SO₄ + SO₃ → H₂S₂O₇, сосын су қосылып H₂SO₄ шығады.");
      /* тамшылар (соңғы сіңіргіш ішінде) */
      var DN = 120, drips = H.pts(DN, .06, ctx.glow, true); drips.userData.keep = 1; s.add(drips); var DD = []; for (var di2 = 0; di2 < DN; di2++) DD.push({ k: rnd(di2 * 2.9), a: P0 + rnd(di2 + 2) * PL, r: rnd(di2 + 6) * .85 }); var dc = drips.geometry.attributes.color.array; for (var q = 0; q < DN; q++) { dc[q * 3] = .7; dc[q * 3 + 1] = .95; dc[q * 3 + 2] = .85; } drips.geometry.attributes.color.needsUpdate = true;
      K.vis([drips], "real xray bp");
      K.frame(function (dt) { if (!drips.visible) return; var pp = drips.geometry.attributes.position.array; for (var i = 0; i < DN; i++) { var d = DD[i]; d.k += dt * .3; if (d.k > 1) d.k -= 1; pp[i * 3] = 8.6 + d.r * Math.sin(d.a); pp[i * 3 + 1] = 6.5 - d.k * 5.2; pp[i * 3 + 2] = d.r * Math.cos(d.a); } drips.geometry.attributes.position.needsUpdate = true; });
      K.pipe([[CVX + 1.4, 3.0, 1.0], [4.2, 3.0, 1.0], [5.2, 1.0, .9]], .2, vesM, "so3");
      K.pipe([[5.2, 7.4, 0], [5.2, 8.4, 0], [3.6, 8.4, -1.2], [CVX + 1.2, 2.6, -1.0]], .18, vesM, "ret");
      K.pipe([[CVX, CV0 + .2, 1.4], [CVX, .4, 2.0], [7.2, .4, 1.4], [8.6, 1.0, 1.0]], .2, vesM, "so3");
      K.pipe([[8.6, 8.0, 0], [8.6, 8.6, -2.4], [8.6, 9.4, -2.4]], .2, vesM, null);
      var stk = K.cyl(.5, .6, 6, M({ color: 0x8b8580, roughness: .9, map: rep2(H.texConcrete(), 1, 4) }), 8.6, 9, -2.4, 24); s.add(stk); K.info(stk, "Мұржа", "Тазартылған газ шығады — SO₂ өте аз.");
      K.smoke(8.6, 12.3, -2.4, { n: 20, op: .35, h: 4.5, size: 1, col: 0xdedede });
      /* ===== 7. Қышқыл айналымы және өнім ===== */
      [[6.9, 2.2], [10.3, 2.2]].forEach(function (q) { var tk = K.cyl(.6, .6, 1.0, M({ color: 0x7a8a9a, metalness: .4 }), q[0], .5, q[1], 24); s.add(tk); K.info(tk, "Қышқыл айналым ыдысы", "Сіңіргіштен аққан қышқыл осында жиналып, суытылып, қайта мұнараға айдалады; шамадан тыс бөлігі өнімге кетеді."); var pmp = K.box(.5, .4, .4, M({ color: 0x3f6fa8 }), q[0] + .9, .2, q[1], s); });
      K.pipe([[10.3, 1.0, 2.2], [10.3, 7.0, 1.2], [8.9, 7.0, .3]], .07, M({ color: 0x8ac8a8 }), "acid", null, .6);
      K.pipe([[8.6, .3, .9], [9.6, .3, 2.2]], .08, M({ color: 0x8ac8a8 }), "acid", null, .5);
      K.pipe([[10.9, .4, 2.2], [11.6, .4, 3.0]], .08, M({ color: 0x8ac8a8 }), "acid", null, .5);
      var prod = K.grp(11.6, 0, 3.0); [-1, 1].forEach(function (x) { K.cyl(.9, .9, 2.4, mt.white, x * 1.1, 1.3, 0, 32, prod); var dm = new T.Mesh(new T.SphereGeometry(.9, 24, 8, 0, Math.PI * 2, 0, .45), mt.white); dm.position.set(x * 1.1, 2.4, 0); prod.add(dm); }); K.box(4.4, .3, 2.4, mt.conc, 0, .15, 0, prod);
      K.info(K.shadow(prod), "Қышқыл резервуарлары", "Дайын күкірт қышқылы. Темір цистерналармен тұтынушыларға жіберіледі.");
      K.worker(function (t) { var a = t * .18; return [CVX + 1.9 * Math.cos(a), 4.8, 1.9 * Math.sin(a)]; }, 0xe86a1c, { title: "Оператор", text: "Катализатор қабаттарының температурасын тексереді." });
      K.worker(function (t) { var u = .5 + .5 * Math.sin(t * .2); return [-6 + u * 15, 0, 3.4]; }, 0x2f6db5);
      /* Рентген */
      var ht = K.heatTex([[0, "#ff7a30"], [.3, "#ffd60a"], [.55, "#ff9a30"], [.8, "#ffd60a"], [1, "#ffe27a"]]);
      var hb = new T.Mesh(new T.CylinderGeometry(1.45, 1.45, CV1 - CV0 - .4, 32, 1, true), new T.MeshBasicMaterial({ map: ht, transparent: true, opacity: .32, side: T.DoubleSide, depthWrite: false })); hb.position.set(CVX, (CV0 + CV1) / 2, 0); hb.userData.keep = 1; s.add(hb); K.vis([hb], "xray");
      K.xtag("420–620 °C", [CVX + 2.6, 6, .5], "#ffb070");
      K.cutPair(cutObs, fullObs);
      return K.done();
    }
  };
  try { (window.X3LIST || []).forEach(function (l) { if (l[0] === "sulf") { l[1] = "Күкірт қышқылы"; l[2] = "Түйіспелі әдіс: S → SO₂ → SO₃ → H₂SO₄"; } }); } catch (e) {}
  X.sulf.v2 = 1;
  /* «Негізгі ақпарат»: сайттың алдыңғы нұсқасындағы (V188) мәтін мен жазулар, жаңа модельде */
  if (window.X3INNER) window.X3INNER("sulf", {"q": "Күкірт қышқылы қалай өндіріледі?", "steps": [{"t": "Күкірт қышқылы зауыты", "d": "Күкірт қышқылы — әлемде ең көп өндірілетін химиялық өнімдердің бірі. Оны <b>түйіспелі (контактілі) әдіспен</b> алады: күкірт → SO₂ → SO₃ → H₂SO₄. Солдан оңға қарай: күкірт пеші, түйіспелі аппарат, абсорбер, сыйымдылық.", "cam": [0.2, 0.3, 30], "tg": [-2, 3, 0]}, {"t": "Күкіртті жағу", "d": "Балқытылған <b>күкірт</b> пешке шашыратылып, құрғақ ауамен жағылады: <b>S + O₂ → SO₂</b>. Пеште шамамен 1000 °C. Газ шаңнан тазартылып, салқындатылады.", "ref": 2}, {"t": "Түйіспелі аппарат", "d": "<b>2SO₂ + O₂ ⇌ 2SO₃</b> — қайтымды, экзотермиялық реакция. Катализатор — <b>ванадий(V) оксиді (V₂O₅)</b>, 420–450 °C. Газ бірнеше катализатор қабатынан өтеді, арасында салқындатылады: температура тым жоғары болса, тепе-теңдік кері жаққа ығысады (Ле Шателье қағидасы).", "ref": 4}, {"t": "Абсорбция: олеум", "d": "SO₃ суға тікелей сіңірілмейді: ол су буымен ұсақ қышқыл тұманын түзеді. Сондықтан оны абсорберде <b>концентрлі күкірт қышқылына</b> сіңіреді: <b>SO₃ + H₂SO₄ → H₂S₂O₇</b> (олеум). Қышқыл үстінен ағып, газ төменнен көтеріледі.", "ref": 7}, {"t": "Сұйылту және қолданылуы", "d": "Олеумды сумен сұйылтып, қажетті концентрациялы қышқыл алады: <b>H₂S₂O₇ + H₂O → 2H₂SO₄</b>. Күкірт қышқылы тыңайтқыш өндірісінде, металлургияда және уранды жерасты шаймалауда қолданылады.", "ref": 8}], "labels": [{"p": [-9.2, 1.6, 0], "t": "S + O₂ → SO₂", "u": "күкірт пеші, ~1000 °C", "o": [-80, -40], "s": [0, 1], "hot": 1}, {"p": [1.5, 8.6, 0.3], "t": "2SO₂ + O₂ → 2SO₃", "u": "V₂O₅, 420–450 °C (қайтымды)", "o": [-110, 10], "s": [0, 2], "hot": 1}, {"p": [1.5, 6, 0.3], "t": "Катализатор қабаттары", "u": "V₂O₅ түйіршіктері", "o": [-90, -20], "s": [2]}, {"p": [8.6, 4, 0.3], "t": "SO₃ + H₂SO₄ → H₂S₂O₇", "u": "абсорбер, олеум", "o": [80, -30], "s": [0, 3], "hot": 1}, {"p": [8.6, 12, -2.4], "t": "Тазартылған газ", "u": "N₂, аздаған O₂", "o": [70, -20], "s": [3]}, {"p": [11.6, 2.4, 3], "t": "H₂S₂O₇ + H₂O → 2H₂SO₄", "u": "сұйылту, дайын қышқыл", "o": [60, -40], "s": [0, 4], "hot": 1}]});
  setTimeout(function () { var c = window.X3CUR; if (c && c.key === "sulf" && !c.v2 && c.box && c.box.isConnected && typeof window.chbRR === "function") window.chbRR(); }, 0);
})();
