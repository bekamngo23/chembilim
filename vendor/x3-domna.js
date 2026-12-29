/* chembilim · 3D түсіндірме: «Домна пеші» (V193, нөлден жаңа, «Процесс» шаблоны — X3PROC)
   Домна цехы: шихта конвейері → науасы айналатын колошник → домна (горн, заплечик, распар, шахта, колошник; кесінді:
   отқа төзімді кірпіш, қабат-қабат шихта, балқу аймағы, фурма алдындағы жалын, горнда шойын мен шлак) →
   фурмалар және сақиналы ауа құбыры ← 3 ауа жылытқыш (Каупер) → колошник газы: көтергіш құбырлар → шаң ұстағыш →
   шойын науасы → миксер-вагон; шлак → шлак ковшы. Жұмысшылар — шығару алаңында.
   Дереккөздер: Wikipedia «Blast furnace»; tec-science.com «Blast furnace process»; hypertextbook.com (schoolscience.co.uk);
   Қазақстанская правда «Всем домнам дали газ» (Qarmet, 3 домна). */
(function () {
  var X = window.X3D, H = window.X3H; if (!X || !H || !window.THREE) return;
  var old = X.domna || {};
  var P0 = Math.PI * .25, PL = Math.PI * 1.5;
  /* пеш профилі: [биіктік, ішкі радиус] — горн, заплечик, распар, шахта, колошник */
  var PRO = [[.6, 1.85], [2.6, 1.85], [3.0, 1.95], [4.3, 2.35], [5.0, 2.35], [10.6, 1.6], [11.4, 1.6], [12.1, .95]];
  function rAt(y) { for (var i = 0; i < PRO.length - 1; i++) if (y <= PRO[i + 1][0]) { var a = PRO[i], b = PRO[i + 1], k = (y - a[0]) / (b[0] - a[0]); return a[1] + (b[1] - a[1]) * Math.max(0, Math.min(1, k)); } return PRO[PRO.length - 1][1]; }
  var YT = 2.75; /* фурма деңгейі */
  function fr(lead, rows) { return lead + '<span class="x3-fr">' + rows.map(function (r) { return "<i>" + r[0] + "</i><b>" + r[1] + "</b>"; }).join("") + "</span>"; }
  var jr = old.journey ? JSON.parse(JSON.stringify(old.journey)) : null;
  if (jr) jr.path = [[3.3, YT, 0], [2.6, YT, 0], [1.9, YT + .1, 0], [1.1, 3.2, 0], [.4, 4.0, 0], [0, 5.2, 0], [0, 6.7, 0], [0, 8.2, 0], [.2, 9.7, 0], [.7, 11.4, 0], [1.4, 13.2, 0]];

  X.domna = {
    q: "Домна пеші", theme: "warm", bg: ["#3a2c24", "#090706"], fov: 34, exposure: .92, dmin: 1.6, dmax: 64,
    mode0: "ext", free: { az: -.42, el: .13, d: 40, tg: [-1.5, 8, 0], bx: [-16, 18], bz: [-10, 10], by: [0, 16] },
    kz: '<p>Қазақстандағы толық циклді металлургиялық комбинат — <b>Qarmet</b> (Теміртау, Қарағанды облысы). Онда <b>үш домна пеші</b> жұмыс істейді; соңғы жылдары олар табиғи газға көшірілді — бұл коксты үнемдейді (Қазақстанская правда).</p><p>Кокс Қарағанды көмірінен жасалады. Домнадан шыққан шойын оттекті конвертерлерде болатқа айналады.</p>',
    micro: old.micro, journey: jr,
    tags: [
      { p: [0, 11.0, .3], t: "Колошник · ≈200 °C", u: "шихта түседі, колошник газы шығады", c: "#8fc8ff", r: 16 },
      { p: [0, 9.4, .3], t: "3Fe₂O₃ + CO → 2Fe₃O₄ + CO₂", u: "шахтаның жоғарғы бөлігі · 200–700 °C", c: "#c0603a", r: 16 },
      { p: [0, 7.7, .3], t: "Fe₃O₄ + CO → 3FeO + CO₂", u: "шахта ортасы · ≈850 °C", c: "#d98a3a", r: 16 },
      { p: [0, 6.2, .3], t: "FeO + CO → Fe + CO₂", u: "шахтаның төменгі бөлігі · 1200 °C-қа дейін", c: "#e8b04a", r: 16 },
      { p: [0, 4.6, .3], t: "Балқу аймағы", u: "3Fe + C → Fe₃C · балқу t° ≈1200 °C-қа түседі", c: "#ffd060", r: 16 },
      { p: [0, YT + .1, .3], t: "Фурмалар · 2000 °C-қа дейін", u: "C + O₂ → CO₂ · CO₂ + C → 2CO", c: "#ff7a30", r: 16 },
      { p: [0, 1.75, .3], t: "Шлак · CaSiO₃", u: "CaO + SiO₂ → CaSiO₃ · шойынның үстінде", c: "#d9c060", r: 15 },
      { p: [0, 1.0, .3], t: "Шойын · ≈1500 °C", u: "Fe + ≈4,5 % C, 2,5 % Si, 1,5 % Mn", c: "#ffb040", r: 15 },
      { p: [-9, 10.2, 0], t: "Ауа жылытқыштар (Каупер)", u: "ауа 900–1300 °C-қа дейін қызады", c: "#ff9a50", r: 18 },
      { p: [0, 4.6, 3.6], t: "Сақиналы ауа құбыры", u: "ыстық ауа фурмаларға таралады", c: "#ff9a50", r: 14 },
      { p: [8.2, 4.4, -6], t: "Шаң ұстағыш", u: "колошник газы: CO, CO₂, N₂", c: "#9fb6c8", r: 15 },
      { p: [9.5, 7.5, 0], t: "Шихта конвейері", u: "кен · кокс · әктас кезекпен", c: "#c8a060", r: 16 },
      { p: [5.6, 2.6, 0], t: "Шойын науасы", u: "летка → скиммер → вагон", c: "#ffb040", r: 13 },
      { p: [8.6, 1.9, 2.2], t: "Миксер-вагон", u: "шойын болат цехына кетеді", c: "#ffb040", r: 14 },
      { p: [5.4, 1.5, -3.4], t: "Шлак ковшы", u: "шлак → цемент, жол құрылысы", c: "#d9c060", r: 13 }
    ],
    steps: [
      { t: "Шихта: кен, кокс, әктас", d: fr("Домнаға кезекпен үш материал салынады. Конвейер оларды колошникке жеткізеді.", [["Темір кені", "Fe₂O₃, Fe₃O₄ — агломерат пен окатыш түрінде"], ["Кокс", "C — отын әрі тотықсыздандырғыш; жанып, жылу мен CO береді"], ["Әктас", "CaCO₃ — флюс: бос жынысты (SiO₂) шлакқа айналдырады"]]), cam: [.55, .22, 22], tg: [7, 6, 0], hl: [[13.2, 0, 1.6]], fl: ["belt"] },
      { t: "Колошник: шихтаны тиеу", d: "Шихта бункерге түседі, одан <b>айналмалы науа</b> оны пештің ішіне шеңбер бойымен біркелкі төгеді: кен мен кокс <b>қабат-қабат</b> жатады. Пеш тұйық — колошник газы сыртқа шықпайды. Мұнда шамамен <b>200 °C</b>.", cam: [.35, .25, 11], tg: [0, 12, 0], band: [[10.4, 12.0, 0x8fc8ff]], fl: ["belt", "top"] },
      { t: "Ауа жылытқыштар (Каупер)", d: fr("Үш мұнара кезекпен жұмыс істейді: біреуі колошник газын жағып қызады, қалғандары салқын ауаны қыздырады. Ішінде — жылуды жинайтын саңылаулы кірпіш (насадка).", [["Ауа", "салқын ауа → 900–1300 °C (көбіне ≈1200 °C)"], ["Отын", "домнаның өз колошник газы (CO)"], ["Неге", "ыстық ауа кокс шығынын азайтады, фурма алдындағы температураны көтереді"]]), cam: [-.55, .2, 22], tg: [-8, 5, 0], hl: [[-9, -3.6, 1.5], [-9, 0, 1.5], [-9, 3.6, 1.5]], fl: ["cold", "hot"] },
      { t: "Фурмалар: кокс жанады", d: fr("Ыстық ауа <b>сақиналы құбырдан</b> 16 фурма арқылы пешке үрленеді. Фурма алдында кокс жанып, жылу мен тотықсыздандырғыш газ түзіледі.", [["Температура", "фурма алдында 2000 °C-қа дейін"], ["1-реакция", "C + O₂ → CO₂ (жылу бөлінеді)"], ["2-реакция", "CO₂ + C ⇌ 2CO (жылу сіңіріледі; 1000 °C-тан жоғары тепе-теңдік толық CO жағында)"], ["Нәтиже", "жоғары көтерілетін ыстық CO — басты тотықсыздандырғыш"]]), cam: [.3, .1, 10], tg: [0, 3, 0], band: [[2.4, 3.2, 0xff6a2a]], fl: ["hot", "gas"] },
      { t: "Fe₂O₃ → Fe₃O₄", d: fr("Шихта баяу төмен түседі, ыстық газ оған қарсы жоғары көтеріледі. Шахтаның жоғарғы бөлігінде тотықсыздану басталады.", [["Аймақ", "шахтаның жоғарғы бөлігі"], ["Температура", "200–700 °C"], ["Реакция", "3Fe₂O₃ + CO → 2Fe₃O₄ + CO₂"], ["Не болады", "гематит магнетитке айналады; шихта кебеді, қызады"]]), cam: [.35, .12, 13], tg: [0, 9.2, 0], band: [[8.6, 10.3, 0xc0603a]], fl: ["gas"] },
      { t: "Fe₃O₄ → FeO", d: fr("Шахтаның ортасында CO магнетиттен тағы оттек тартып алады.", [["Аймақ", "шахта ортасы"], ["Температура", "≈850 °C"], ["Реакция", "Fe₃O₄ + CO → 3FeO + CO₂"], ["Тағы", "әктас ыдырайды: CaCO₃ → CaO + CO₂"]]), cam: [.35, .12, 13], tg: [0, 7.6, 0], band: [[6.9, 8.5, 0xd98a3a]], fl: ["gas"] },
      { t: "FeO → Fe", d: fr("Төменгі бөлікте темір толық тотықсызданады. Мұнда кокстың өзі де (C) тотықсыздандырады.", [["Аймақ", "шахтаның төменгі бөлігі және распар"], ["Температура", "1200 °C-қа дейін"], ["Жанама", "FeO + CO → Fe + CO₂"], ["Тікелей", "FeO + C → Fe + CO (800 °C-тан жоғары, жылу сіңіреді)"]]), cam: [.35, .12, 13], tg: [0, 6, 0], band: [[5.2, 6.9, 0xe8b04a]], fl: ["gas"] },
      { t: "Көміртектену және балқу", d: fr("Таза темір 1536 °C-та балқиды. Бірақ ол коксқа тиіп, көміртекті сіңіреді — сондықтан әлдеқайда төмен температурада балқып, тамшылап горнға ағады.", [["Аймақ", "распар мен заплечик (балқу аймағы)"], ["Реакция", "3Fe + C → Fe₃C; 3Fe + 2CO → Fe₃C + CO₂"], ["Балқу t°", "таза темір 1536 °C → көміртекпен ≈1200 °C"], ["Шлак", "CaO + SiO₂ → CaSiO₃ — бос жыныс шлакқа өтеді"]]), cam: [.3, .1, 12], tg: [0, 4.2, 0], band: [[3.3, 5.1, 0xffd060]], fl: ["gas"] },
      { t: "Горн: шойын мен шлак", d: fr("Пештің түбінде сұйық шойын жиналады, жеңіл шлак оның үстінде қалқиды.", [["Температура", "≈1500 °C"], ["Шойын құрамы", "Fe + ≈4,5 % C, 2,5 % Si, 1,5 % Mn, 0,5 % P, 0,1 % S"], ["Шлак", "негізінен кальций силикаты (CaSiO₃)"], ["Неге шлак үстінде", "тығыздығы шойыннан әлдеқайда аз"]]), cam: [.3, .14, 10], tg: [0, 1.5, 0], band: [[.6, 2.1, 0xffb040]], fl: [] },
      { t: "Шойынды шығару", d: "Горнның қабырғасындағы <b>летка</b> тесігі бұрғыланып ашылады. Шойын мен шлак <b>науамен</b> ағады; <b>скиммер</b> қалқыған шлакты бөліп, басқа жаққа бұрады. Шойын <b>миксер-вагонға</b> құйылып, болат балқыту цехына жеткізіледі; шлак ковшқа түседі. Летканы кейін балшық массамен бітейді. Шығару алаңында жұмысшылар жылу шағылыстыратын арнайы киіммен жұмыс істейді.", cam: [.9, .2, 13], tg: [5.5, 1.6, 0], hl: [[5.5, 0, 2.2], [8.6, 2.2, 1.6], [5.4, -3.4, 1.0]], fl: ["iron", "slag"] },
      { t: "Колошник газы", d: fr("Пештің басынан шыққан газ тастап кетілмейді.", [["Құрамы", "CO, CO₂, N₂ және су буы"], ["Жолы", "көтергіш құбырлар → түсіргіш құбыр → шаң ұстағыш → газ тазарту"], ["Қолданылуы", "ауа жылытқыштарда отын ретінде жағылады"], ["Неге маңызды", "құрамында әлі жанатын CO бар — оны жағу жылуды үнемдейді"]]), cam: [.55, .3, 24], tg: [3.5, 9, -3], hl: [[8.2, -6, 1.6]], fl: ["top"] }
    ],
    labels: [
      { p: [9.5, 7.5, 0], t: "Конвейер", u: "шихта колошникке барады", o: [60, -30], s: [0] },
      { p: [13.2, 1.0, 0], t: "Кен · кокс · әктас", u: "кезекпен беріледі", o: [40, 40], s: [0] },
      { p: [0, 13.2, 0], t: "Бункер", u: "шихта жиналады", o: [-80, -30], s: [1] },
      { p: [0, 11.3, .4], t: "Айналмалы науа", u: "шихтаны шеңбер бойымен төгеді", o: [70, 20], s: [1] },
      { p: [.8, 14.6, 0], t: "Колошник газы", u: "≈200 °C, жоғары шығады", o: [80, -20], s: [1] },
      { p: [-9, 9.6, -3.6], t: "Ауа жылытқыш", u: "насадка қызады", o: [-60, -30], s: [2] },
      { p: [-9, 5, 3.6], t: "Насадка (кесінді)", u: "саңылаулы кірпіш", o: [60, 30], s: [2] },
      { p: [-5.5, 3.9, 0], t: "Ыстық ауа", u: "≈1200 °C → пешке", o: [-30, -50], s: [2] },
      { p: [-12.5, 2.2, 0], t: "Салқын ауа", u: "үрлеуіштен", o: [-40, 40], s: [2] },
      { p: [0, 3.9, 3.1], t: "Сақиналы құбыр", u: "ауаны 16 фурмаға таратады", o: [60, -40], s: [3] },
      { p: [1.6, YT, .5], t: "Жалын", u: "2000 °C-қа дейін", o: [-80, 30], s: [3] },
      { p: [0, 9.4, 0], t: "Fe₂O₃ → Fe₃O₄", u: "200–700 °C", o: [-90, -10], s: [4] },
      { p: [.9, 9.4, .6], t: "Шихта ↓ · газ ↑", u: "қарсы ағын", o: [80, 30], s: [4] },
      { p: [0, 7.7, 0], t: "Fe₃O₄ → FeO", u: "≈850 °C", o: [-90, -10], s: [5] },
      { p: [0, 6.1, 0], t: "FeO → Fe", u: "1200 °C-қа дейін", o: [-90, -10], s: [6] },
      { p: [0, 4.4, 0], t: "Балқу аймағы", u: "3Fe + C → Fe₃C", o: [-90, -20], s: [7] },
      { p: [.6, 3.4, .6], t: "Тамшылар", u: "шойын мен шлак ағады", o: [80, 30], s: [7] },
      { p: [0, 1.75, .3], t: "Шлак", u: "CaSiO₃", o: [-90, -20], s: [8] },
      { p: [0, 1.0, .3], t: "Шойын ≈1500 °C", u: "C ≈ 4,5 %", o: [-90, 20], s: [8] },
      { p: [2.55, 1.0, 0], t: "Летка", u: "бұрғыланып ашылады", o: [-60, 40], s: [9] },
      { p: [5.0, 2.45, 0], t: "Скиммер", u: "шлакты бөледі", o: [20, -60], s: [9] },
      { p: [8.6, 1.8, 2.2], t: "Миксер-вагон", u: "шойын болат цехына", o: [60, 20], s: [9] },
      { p: [5.4, 1.3, -3.4], t: "Шлак ковшы", u: "", o: [50, -30], s: [9] },
      { p: [1.4, 14.3, 0], t: "Көтергіш құбырлар", u: "колошник газы", o: [-90, -30], s: [10] },
      { p: [8.2, 4.4, -6], t: "Шаң ұстағыш", u: "шаң түбіне түседі", o: [70, -20], s: [10] }
    ],
    build: function (ctx) {
      var T = ctx.T, s = ctx.scene, Q = window.X3PRO, M = H.M, rep2 = H.rep2, rnd = H.rnd, cl = H.cl;
      /* V291: кешкі алтын сағат — төмен жылы күн (сол жақ алдынан), суық аспан жарығы, артынан жиек жарығы */
      var SUN = new T.Vector3(-15, 12, 15), TUNE = Q.tune(ctx);
      s.environment = H.envMap(ctx.R, 0x5a6a88, 0x2a211c, [[-16, 5, 16, 16, 9, 0xffc890], [14, 9, 6, 10, 10, 0x7d93b8], [0, 7, -18, 34, 7, 0xd8986a], [0, 20, 0, 18, 18, 0x6b7da0]]);
      s.environmentIntensity = .5; s.fog = new T.Fog(0x59424a, 50, 150);
      s.add(new T.HemisphereLight(0x8fa6d0, 0x33261f, .5));
      var sun = new T.DirectionalLight(0xffbd8a, 2.6); sun.position.copy(SUN).multiplyScalar(1.25); sun.castShadow = true; sun.shadow.mapSize.setScalar(Q.low ? 1024 : 2048);
      var sc = sun.shadow.camera; sc.left = -21; sc.right = 21; sc.top = 20; sc.bottom = -12; sc.far = 80; sun.shadow.bias = -.0004; sun.shadow.normalBias = .035; s.add(sun);
      var rim = new T.DirectionalLight(0x86a6ff, 1.3); rim.position.set(12, 9, -14); s.add(rim);
      var fl = H.floor(ctx, 0x857f78, 0, true); fl.geometry.dispose(); fl.geometry = new T.CircleGeometry(150, 72); fl.material = Q.ground(13, 0x66625f);
      var sky = Q.sky({ sunU: .36 }); s.add(sky);

      var steel = M({ color: 0x7d858d, metalness: .75, roughness: .42 }), dark = M({ color: 0x3e444a, metalness: .7, roughness: .5 });
      var shellM = M({ color: 0x5c6068, map: rep2(Q.plateMap(), 5, 5), normalMap: rep2(Q.plateN(), 5, 5), metalness: .45, roughness: .56 });
      var brick = M({ color: 0xffffff, map: rep2(H.texBrick(), 8, 10), normalMap: rep2(Q.brickN(), 8, 10), roughness: .9, side: T.DoubleSide });
      var brickCap = M({ color: 0xa08c7c, map: rep2(H.texBrick(), 2, 4), roughness: .95, side: T.DoubleSide });
      var conc = M({ color: 0xa7a39b, map: rep2(H.texConcrete(), 1, 1), normalMap: rep2(Q.roughN(), 2, 2), normalScale: new T.Vector2(.4, .4), roughness: .95, metalness: 0 });
      var yel = M({ color: 0xe5ad28, metalness: .3, roughness: .5 }), blue = M({ color: 0x4d6e8f, metalness: .5, roughness: .5 });
      var grate = M({ color: 0x5c6167, metalness: .6, roughness: .55, side: T.DoubleSide });
      var stoveM = M({ color: 0x858a92, map: rep2(Q.plateMap(), 3, 4), normalMap: rep2(Q.plateN(), 3, 4), metalness: .4, roughness: .55 });
      function info(o, t, d) { o.traverse(function (x) { x.userData.info = [t, d]; }); return o; }
      function shadow(o) { o.traverse(function (x) { if (x.isMesh) { x.castShadow = true; x.receiveShadow = true; } }); return o; }
      function box(w, h, d, m, x, y, z) { var o = new T.Mesh(new T.BoxGeometry(w, h, d), m); o.position.set(x, y, z); return o; }
      function cyl(rt, rb, h, m, x, y, z, seg) { var o = new T.Mesh(new T.CylinderGeometry(rt, rb, h, seg || 32), m); o.position.set(x, y, z); return o; }
      var LINES = [];
      /* V291: болт, фланец, таяныш, баспалдақ — әр түрі бір draw call */
      var boltM = M({ color: 0x8f8a84, metalness: .8, roughness: .38 });
      var BOLT = Q.bucket(new T.CylinderGeometry(1, 1, 1, 6), boltM), FLG = Q.bucket(new T.CylinderGeometry(1, 1, 1, 24), steel);
      function boltRing(c, dir, R0, n, len) { var d = dir.clone().normalize(), u = Math.abs(d.y) > .9 ? new T.Vector3(1, 0, 0) : new T.Vector3(0, 1, 0), a = u.clone().cross(d).normalize(), b = d.clone().cross(a); for (var i = 0; i < n; i++) { var q = i / n * 6.2832; BOLT.at(c.clone().addScaledVector(a, Math.cos(q) * R0).addScaledVector(b, Math.sin(q) * R0), d, new T.Vector3(.032, len || .1, .032)); } }
      function pipe(ptsA, r, m, stream, g) {
        var P = ptsA.map(function (p) { return new T.Vector3(p[0], p[1], p[2] || 0); }), path = new T.CurvePath(), rr = Math.min(.6, r * 3);
        for (var i = 0; i < P.length - 1; i++) {
          var a = P[i], b = P[i + 1], dab = b.clone().sub(a), L = dab.length(); dab.normalize();
          var s0 = i === 0 ? a : a.clone().addScaledVector(dab, Math.min(rr, L / 2)), e0 = i === P.length - 2 ? b : b.clone().addScaledVector(dab, -Math.min(rr, L / 2));
          path.add(new T.LineCurve3(s0, e0));
          if (i < P.length - 2) { var c = P[i + 2], dbc = c.clone().sub(b); var Lb = dbc.length(); dbc.normalize(); path.add(new T.QuadraticBezierCurve3(e0, b, b.clone().addScaledVector(dbc, Math.min(rr, Lb / 2)))); }
        }
        var mesh = new T.Mesh(new T.TubeGeometry(path, Math.max(24, P.length * 18), r, 14, false), m || steel); mesh.castShadow = true; (g || s).add(mesh);
        [0, 1].forEach(function (k) { var f = new T.Mesh(new T.CylinderGeometry(r * 1.35, r * 1.35, r * .4, 20), steel); f.position.copy(path.getPointAt(k)); f.quaternion.setFromUnitVectors(new T.Vector3(0, 1, 0), path.getTangentAt(k)); (g || s).add(f); });
        var PL0 = path.getLength(); if (r >= .2 && !g) for (var fd = 1.3; fd < PL0 - .8; fd += 2.4) { var fp0 = path.getPointAt(fd / PL0), ft = path.getTangentAt(fd / PL0); FLG.at(fp0, ft, new T.Vector3(r * 1.34, r * .34, r * 1.34)); boltRing(fp0, ft, r * 1.2, 10, r * .5); }
        if (stream) LINES.push({ c: path, s: stream, L: PL0 });
        return mesh;
      }

      /* ================= 1. Домна пеші: іргетас, қабық, отқа төзімді қабат (кесінді) ================= */
      var bf = new T.Group(); s.add(bf);
      bf.add(cyl(3.4, 3.7, .6, conc, 0, .3, 0, 56));
      var TH = .42, outerPts = (function () { var o = []; for (var i = 0; i <= 46; i++) { var y = .6 + 11.5 * i / 46; o.push(new T.Vector2(rAt(y) + TH, y)); } return o; })(), innerPts = PRO.map(function (q) { return new T.Vector2(q[1], q[0]); });
      var shell = new T.Mesh(new T.LatheGeometry(outerPts, 72, P0, PL), shellM); bf.add(shell);
      var lining = new T.Mesh(new T.LatheGeometry(innerPts, 72, P0, PL), brick); lining.userData.thin = 1; shell.add(lining);
      /* кесінді беттері: қабырға қалыңдығы (кірпіш) */
      var capShape = new T.Shape(); capShape.moveTo(innerPts[0].x, innerPts[0].y); innerPts.forEach(function (v) { capShape.lineTo(v.x, v.y); }); for (var oi = outerPts.length - 1; oi >= 0; oi--) capShape.lineTo(outerPts[oi].x, outerPts[oi].y);
      [P0, P0 + PL].forEach(function (ang) { var cp = new T.Mesh(new T.ShapeGeometry(capShape), brickCap); cp.rotation.y = ang - Math.PI / 2; cp.userData.thin = 1; shell.add(cp); });
      /* сыртқы белдеулер (салқындату құбырлары) */
      var bandsCut = [], bandsFull = [];
      for (var bj = 0; bj < 11; bj++) { var yb = 1.2 + bj * .95, rb = rAt(yb) + TH + .03; var b1 = new T.Mesh(new T.TorusGeometry(rb, .045, 6, 72, PL), steel); b1.rotation.x = Math.PI / 2; b1.rotation.z = -P0 - PL + Math.PI / 2; b1.position.y = yb; bf.add(b1); bandsCut.push(b1); var b2 = new T.Mesh(new T.TorusGeometry(rb, .045, 6, 72), steel); b2.rotation.x = Math.PI / 2; b2.position.y = yb; b2.visible = false; bf.add(b2); bandsFull.push(b2); }
      info(shell, "Домна пеші", "Биіктігі 30 м-ге жуық болат мұнара. Ішкі жағы отқа төзімді кірпішпен қапталған, қабырғасы сумен салқындатылады. Пештің бөліктері (жоғарыдан): колошник, шахта, распар, заплечик, горн.");
      /* колошник қақпағы және бункер */
      var top = new T.Group(); s.add(top);
      top.add(cyl(1.0, 1.35, .6, shellM, 0, 12.4, 0, 40));
      var hop = cyl(1.1, .35, 1.3, stoveM, 0, 13.4, 0, 32); top.add(hop); top.add(cyl(1.15, 1.15, .5, stoveM, 0, 14.3, 0, 32));
      [[-1.1, -1.1], [1.1, -1.1], [-1.1, 1.1], [1.1, 1.1]].forEach(function (q) { top.add(box(.14, 3.2, .14, blue, q[0] * 1.4, 13.2, q[1] * 1.4)); });
      var tp = new T.Mesh(new T.RingGeometry(1.4, 2.4, 48), grate); tp.rotation.x = -Math.PI / 2; tp.position.y = 12.75; top.add(tp);
      var tpr = new T.Mesh(new T.TorusGeometry(2.35, .03, 6, 48), yel); tpr.rotation.x = Math.PI / 2; tpr.position.y = 13.35; top.add(tpr);
      for (var ti = 0; ti < 12; ti++) { var ta = ti / 12 * Math.PI * 2; top.add(cyl(.025, .025, .6, yel, 2.35 * Math.cos(ta), 13.05, 2.35 * Math.sin(ta), 6)); }
      info(shadow(top), "Колошник жабдығы", "Шихта бункерге жиналады, одан қақпақтар арқылы пешке түседі. Пеш тұйық болғандықтан колошник газы сыртқа шықпайды.");
      /* айналмалы науа (ішінде) */
      var chute = new T.Group(); chute.position.y = 11.7; s.add(chute);
      var ch = new T.Mesh(new T.CylinderGeometry(.18, .26, 1.3, 16, 1, true), M({ color: 0x8a6a40, metalness: .6, roughness: .5, side: T.DoubleSide })); ch.rotation.z = .75; ch.position.x = .45; ch.position.y = -.2; chute.add(ch);
      chute.add(cyl(.32, .32, .3, dark, 0, .25, 0, 20));
      chute.traverse(function (o) { o.userData.thin = 1; });

      /* ================= 2. Пеш ішіндегі шихта: нақты кесектер (агломерат, окатыш, кокс) — кесінді жазықтықтарда ================= */
      var Ytop = 10.4, Ycoh = 4.6, Ylow = 2.2, LH = (Ytop - Ycoh) / 8, VDOWN = .1;
      var lumpGeo = new T.DodecahedronGeometry(.1, 0), lumpM = M({ color: 0xffffff, roughness: .92, metalness: .05 });
      var LP = [], ii = 0, cA0 = new T.Color(), cHot = new T.Color(0xff8a30).convertSRGBToLinear(), cCokeHot = new T.Color(0xc8501a).convertSRGBToLinear();
      function addLump(y, f, side, dep, zone) { LP.push({ y: y, f: f, side: side, dep: dep, zone: zone, typ: zone === 1 ? 1 : (Math.floor((y - Ycoh + .35 * f) / LH) % 2 + 2) % 2, sc: .75 + rnd(ii * 3.7) * .7, rot: rnd(ii * 1.3) * 6.28, j: rnd(ii * 5.1), id: ii++ }); }
      [0, 1].forEach(function (side) { [.04, .19].forEach(function (dep) {
        for (var y = Ycoh + .05; y < Ytop; y += .19) for (var f = .06; f < .98; f += .2 / Math.max(.6, rAt(y))) addLump(y + (rnd(ii) - .5) * .08, Math.min(.96, f + (rnd(ii + 7) - .5) * .03), side, dep, 0);
        for (var y2 = Ylow; y2 < Ycoh; y2 += .2) for (var f2 = .06; f2 < .96; f2 += .21 / Math.max(.6, rAt(y2))) addLump(y2, f2, side, dep, 1);
      }); });
      /* шихта беті (колошникте) */
      for (var tq = 0; tq < 170; tq++) { var ff = Math.sqrt(rnd(tq * 9.7)), aa = P0 + .05 + rnd(tq * 4.4) * (PL - .1); LP.push({ top: 1, a: aa, f: ff, y: Ytop - .05 + .3 * ff, typ: tq % 3 ? 0 : 1, sc: .8 + rnd(tq) * .6, rot: tq, id: ii++ }); }
      var NLP = LP.length, lumps3 = new T.InstancedMesh(lumpGeo, lumpM, NLP); lumps3.userData.keep = 1; lumps3.castShadow = false; s.add(lumps3);
      for (var q0 = 0; q0 < NLP; q0++) lumps3.setColorAt(q0, cA0.setHex(0xffffff));
      info(lumps3, "Шихта кесектері", "Қызыл-қоңыр — агломерат пен окатыш (темір кені), қара — кокс. Олар қабат-қабат жатады, қабаттың шекарасы қабырғаға қарай көтеріңкі. Баяу төмен түседі: жолда қызып, тотықсызданып, төменде жұмсарып балқиды; кокс фурмаға дейін жетеді.");
      var mI = new T.Matrix4(), qI = new T.Quaternion(), eI = new T.Euler(), sI = new T.Vector3(), pI = new T.Vector3();
      function placeLumps(dt) {
        for (var i = 0; i < NLP; i++) {
          var L = LP[i], r, ang;
          if (L.top) { r = L.f * (rAt(L.y) - .1); ang = L.a; }
          else {
            L.y -= dt * (L.zone === 1 ? .035 : VDOWN);
            if (L.zone === 0 && L.y < Ycoh) L.y += Ytop - Ycoh; if (L.zone === 1 && L.y < Ylow) L.y += Ycoh - Ylow;
            r = L.f * (rAt(L.y) - .08); var dr = Math.max(.25, r); ang = L.side ? P0 + PL - L.dep / dr - .02 : P0 + L.dep / dr + .02;
          }
          pI.set(r * Math.sin(ang), L.y, r * Math.cos(ang)); eI.set(L.rot, L.rot * .7, 0); qI.setFromEuler(eI); var sc2 = .1 * L.sc / .1; sI.set(sc2 * (L.typ ? 1.2 : 1), sc2, sc2);
          mI.compose(pI, qI, sI); lumps3.setMatrixAt(i, mI);
          /* түсі: кен қабаты — қызыл-қоңыр, кокс — қара; төмендеген сайын қызады */
          if (L.typ) cA0.setRGB(.2 + L.j * .07, .19 + L.j * .06, .18 + L.j * .06); else cA0.setRGB(.46 + L.j * .12, .24 + L.j * .06, .17 + L.j * .04); cA0.convertSRGBToLinear();
          var heat = L.top ? 0 : Math.max(0, Math.min(1, (6.6 - L.y) / 2.0));
          if (!L.typ) cA0.lerp(cHot, heat * heat * .8); else cA0.lerp(cCokeHot, Math.max(0, Math.min(1, (3.6 - L.y) / 1.2)) * .7);
          lumps3.setColorAt(i, cA0);
        }
        lumps3.instanceMatrix.needsUpdate = true; lumps3.instanceColor.needsUpdate = true;
      }
      placeLumps(0);
      /* кесектердің артындағы жазықтықтар (шихтаның ішкі көлемі) */
      var backM = M({ color: 0x3a2a22, roughness: .95, map: rep2(H.texConcrete(), 2, 4), side: T.DoubleSide });
      var bShape = new T.Shape(); bShape.moveTo(0, Ylow); PRO.forEach(function (q) { if (q[0] >= Ylow && q[0] <= Ytop + .3) bShape.lineTo(q[1] - .06, q[0]); }); bShape.lineTo(rAt(Ytop + .3) - .06, Ytop + .3); bShape.lineTo(0, Ytop + .3);
      var backs = [];
      [P0 + .3, P0 + PL - .3].forEach(function (ang2) { var bp = new T.Mesh(new T.ShapeGeometry(bShape), backM); bp.rotation.y = ang2 - Math.PI / 2; bp.userData.thin = 1; s.add(bp); backs.push(bp); });
      var LAY = [];
      var coh = { visible: true }, dm = { visible: true };
      /* горн: шойын және шлак */
      var ironM = Q.melt({ dir: [.05, .02, .04], scale: 1.6, crust: .3, power: 1.15 });
      var slagM = Q.melt({ dir: [-.04, .01, .03], scale: 2.4, crust: .56, power: 1.1 });
      var iron = new T.Mesh(new T.CylinderGeometry(1.82, 1.82, .8, 56, 1, false, P0, PL), ironM); iron.position.y = 1.0; s.add(iron);
      var slag = new T.Mesh(new T.CylinderGeometry(1.82, 1.82, .45, 56, 1, false, P0, PL), slagM); slag.position.y = 1.62; s.add(slag);
      info(iron, "Шойын", "Горнда жиналған сұйық шойын, ≈1500 °C. Құрамы: темір + ≈4,5 % көміртек, кремний, марганец, аздап фосфор мен күкірт.");
      info(slag, "Шлак", "Шойынның үстінде қалқиды. Негізінен кальций силикаты (CaSiO₃): кеннің бос жынысы мен әктастан түзіледі.");
      var hearthL = new T.PointLight(0xff8030, 5, 6, 1); hearthL.position.set(0, 1.9, .8); s.add(hearthL);
      var shaftL = new T.PointLight(0xffc890, .7, 10, 1); shaftL.position.set(0, 7.6, 1.6); s.add(shaftL); var shaftL2 = new T.PointLight(0xff9050, .9, 7, 1); shaftL2.position.set(0, 4.2, 1.4); s.add(shaftL2);

      /* ================= 3. Фурмалар, сақиналы құбыр, жалын ================= */
      var NTU = 16, tuy = new T.Group(); s.add(tuy); var raceways = [];
      var rwM = new T.MeshBasicMaterial({ color: 0xffd080, transparent: true, opacity: .85, blending: T.AdditiveBlending, depthWrite: false });
      var bustle = new T.Mesh(new T.TorusGeometry(3.25, .32, 14, 72), M({ color: 0x6a5a50, metalness: .5, roughness: .6 })); bustle.rotation.x = Math.PI / 2; bustle.position.y = 3.9; s.add(bustle);
      info(bustle, "Сақиналы ауа құбыры", "Ауа жылытқыштан келген ≈1200 °C ауа осы сақинамен пешті айналып, 16 фурмаға біркелкі таралады. Іші отқа төзімді кірпішпен қапталған.");
      for (var tu = 0; tu < NTU; tu++) {
        var ang = tu / NTU * Math.PI * 2 + .2, cx = Math.sin(ang), cz = Math.cos(ang);
        var inCut = !(ang % (Math.PI * 2) >= P0 - .02 && ang % (Math.PI * 2) <= P0 + PL + .02);
        var g = new T.Group(); tuy.add(g); g.userData.cut = inCut;
        var down = pipe([[3.25 * cx, 3.62, 3.25 * cz], [3.05 * cx, 3.0, 3.05 * cz], [2.55 * cx, YT, 2.55 * cz]], .1, steel, null, g);
        var noz = cyl(.11, .08, .55, M({ color: 0xb87333, metalness: .85, roughness: .3 }), 2.2 * cx, YT, 2.2 * cz, 14); noz.rotation.set(Math.PI / 2, 0, 0); noz.lookAt(0, YT, 0); noz.rotateX(Math.PI / 2); g.add(noz);
        var peep = cyl(.05, .05, .12, M({ color: 0xffd060, emissive: 0xffa020, emissiveIntensity: 2 }), 2.62 * cx, YT + .08, 2.62 * cz, 10); g.add(peep);
        if (!inCut) { var rw = new T.Mesh(new T.SphereGeometry(.38, 18, 12), rwM.clone()); rw.scale.set(1, .7, 1); rw.position.set(1.55 * cx, YT, 1.55 * cz); rw.userData.keep = 1; s.add(rw); raceways.push(rw); }
        info(g, "Фурма", "Сумен салқындатылатын мыс саптама. Ол арқылы ыстық ауа пешке үрленеді. Қасындағы кішкене терезеден жалынды бақылайды.");
      }
      shadow(tuy);
      /* ================= 4. Ауа жылытқыштар (Каупер): 3 мұнара, біреуі кесінді ================= */
      var stoves = new T.Group(); s.add(stoves); var stovePos = [[-9, -3.6], [-9, 0], [-9, 3.6]];
      stovePos.forEach(function (q, i) {
        var g = new T.Group(); g.position.set(q[0], 0, q[1]); stoves.add(g);
        g.add(cyl(1.5, 1.6, .5, conc, 0, .25, 0, 40));
        var cut = i === 2;
        var body = new T.Mesh(cut ? new T.CylinderGeometry(1.25, 1.25, 8.4, 48, 1, true, P0, PL) : new T.CylinderGeometry(1.25, 1.25, 8.4, 48), stoveM); body.position.y = 4.7; g.add(body);
        var dome = new T.Mesh(cut ? new T.SphereGeometry(1.25, 40, 14, P0, PL, 0, Math.PI / 2) : new T.SphereGeometry(1.25, 40, 14, 0, Math.PI * 2, 0, Math.PI / 2), stoveM); dome.position.y = 8.9; g.add(dome);
        for (var k = 0; k < 6; k++) { var rr2 = new T.Mesh(new T.TorusGeometry(1.27, .03, 6, 48, cut ? PL : Math.PI * 2), steel); rr2.rotation.x = Math.PI / 2; if (cut) rr2.rotation.z = -P0 - PL + Math.PI / 2; rr2.position.y = 1.5 + k * 1.4; g.add(rr2); }
        if (cut) {
          /* ішкі құрылыс: жану камерасы + насадка (саңылаулы кірпіш) */
          var chk = M({ color: 0xffffff, map: rep2(H.texBrick(), 3, 8), roughness: .9 });
          var nas = new T.Mesh(new T.CylinderGeometry(1.15, 1.15, 6.6, 40, 1, false, P0, PL), chk); nas.position.y = 4.6; nas.userData.thin = 1; g.add(nas);
          var holes = new T.InstancedMesh(new T.BoxGeometry(.07, 6.4, .07), M({ color: 0x1a1210 }), 60), mh = new T.Matrix4(), hi = 0;
          for (var hx = -1; hx <= 1.01; hx += .22) for (var hz = -1; hz <= 1.01; hz += .22) { if (hi >= 60) break; var ah = Math.atan2(hx, hz); if (ah < 0) ah += Math.PI * 2; if (Math.hypot(hx, hz) > 1.05 || ah < P0 + .05) continue; mh.makeTranslation(hx, 4.6, hz); holes.setMatrixAt(hi++, mh); }
          holes.count = hi; holes.userData.thin = 1; g.add(holes);
          var cc = new T.Mesh(new T.CylinderGeometry(.42, .42, 7.6, 24, 1, false, P0, PL), M({ color: 0x5a2a18, emissive: 0xff5010, emissiveIntensity: .9, roughness: .8 })); cc.position.set(-.55, 4.8, -.55); cc.userData.thin = 1; g.add(cc);
          info(nas, "Насадка", "Ауа жылытқыштың ішіндегі мыңдаған саңылаулы кірпіш. Алдымен ыстық жану газы оларды қыздырады, кейін салқын ауа сол саңылаулардан өтіп, ≈1200 °C-қа дейін қызады.");
        }
        info(body, "Ауа жылытқыш (Каупер)", "Кезекпен жұмыс істейді: біреуі колошник газын жағып қызады, екіншісі салқын ауаны қыздырады. Ыстық ауа 900–1300 °C-қа дейін жетеді.");
        var noz2 = cyl(.32, .32, .6, steel, 1.35, 2.2, 0, 16); noz2.rotation.z = Math.PI / 2; g.add(noz2);
      });
      shadow(stoves);
      var chim = cyl(.55, .75, 16, M({ color: 0x8b8580, map: rep2(H.texConcrete(), 1, 6), roughness: .9 }), -12.5, 8, 0, 32); s.add(shadow(chim));
      [6, 12].forEach(function (yy) { s.add(cyl(.62, .62, .2, M({ color: 0xc23a2e, roughness: .6 }), -12.5, yy, 0, 32)); });
      info(chim, "Мұржа", "Ауа жылытқыштардағы жану газы осы мұржамен шығады.");
      /* ыстық ауа магистралі және салқын ауа */
      var hotM = M({ color: 0x6a5a50, metalness: .5, roughness: .6 });
      pipe([[-7.6, 2.2, 3.6], [-7.0, 2.2, 3.6], [-7.0, 3.9, 3.6], [-7.0, 3.9, 0], [-3.57, 3.9, 0]], .32, hotM, "hot");
      pipe([[-7.6, 2.2, 0], [-7.0, 2.2, 0], [-7.0, 3.9, 0]], .25, hotM, "hot");
      pipe([[-7.6, 2.2, -3.6], [-7.0, 2.2, -3.6], [-7.0, 3.9, -3.6], [-7.0, 3.9, 0]], .25, hotM, "hot");
      pipe([[-14.5, 1.0, 1.6], [-11.2, 1.0, 1.6], [-11.2, 1.0, 3.6], [-10.2, 1.0, 3.6]], .2, M({ color: 0x5b7a99, metalness: .4, roughness: .5 }), "cold");
      var blower = box(1.6, 1.2, 1.2, M({ color: 0x3f6fa8, metalness: .4, roughness: .45 }), -15.2, .6, 1.6); s.add(shadow(blower)); info(blower, "Ауа үрлеуіш", "Қуатты компрессор салқын ауаны ауа жылытқыштарға айдайды.");
      var spinners = []; var fan = new T.Group(); fan.position.set(-14.35, .6, 1.6); s.add(fan); for (var fb = 0; fb < 3; fb++) { var bl = box(.04, .9, .12, dark, 0, 0, 0); var pv = new T.Group(); pv.rotation.x = fb * Math.PI * 2 / 3; bl.position.y = .3; pv.add(bl); fan.add(pv); } spinners.push([fan, "x", 6]);

      /* ================= 5. Колошник газы: көтергіштер → түсіргіш → шаң ұстағыш ================= */
      var gasM = M({ color: 0x7d7a76, metalness: .5, roughness: .55 });
      [[1, 0], [0, 1], [-1, 0], [0, -1]].forEach(function (q) { pipe([[q[0] * .8, 12.6, q[1] * .8], [q[0] * 1.2, 14.6, q[1] * 1.2], [q[0] * .6 + .0, 16.0, q[1] * .6]], .2, gasM, "top"); });
      pipe([[0, 16.0, 0], [2.5, 16.0, -1.5], [8.2, 8.0, -6], [8.2, 6.4, -6]], .32, gasM, "top");
      var dc = new T.Group(); dc.position.set(8.2, 0, -6); s.add(dc);
      dc.add(cyl(1.3, 1.3, 2.4, gasM, 0, 5.0, 0, 40)); dc.add(cyl(1.3, .3, 1.6, gasM, 0, 3.0, 0, 40)); dc.add(cyl(.3, .3, .6, dark, 0, 1.9, 0, 16));
      [[-1, -1], [1, -1], [-1, 1], [1, 1]].forEach(function (q) { dc.add(box(.16, 4.4, .16, blue, q[0] * .95, 2.2, q[1] * .95)); });
      info(shadow(dc), "Шаң ұстағыш", "Колошник газы мұнда кенет баяулап, бағытын өзгертеді: ауыр шаң түбіне түседі. Кейін газ скрубберде сумен жуылып, ауа жылытқыштарға отын болып барады.");
      pipe([[8.2, 4.0, -7.3], [8.2, 1.0, -8.5], [-9, 1.0, -8.5], [-9, 1.0, -4.9]], .22, gasM, "top");

      /* ================= 6. Шихта конвейері (таспа қозғалады) ================= */
      var belt = new T.Group(); s.add(belt);
      var A0 = new T.Vector3(13.2, .9, 0), A1 = new T.Vector3(1.1, 13.9, 0), dirB = A1.clone().sub(A0), LB = dirB.length(); dirB.normalize();
      var angB = Math.atan2(dirB.y, dirB.x);
      var gal = new T.Mesh(new T.BoxGeometry(LB, .45, 1.1), M({ color: 0x9a9fa5, map: rep2(H.texBrushed("gal", "#9aa0a6", "rgba(255,255,255,.2)"), 12, 1), metalness: .6, roughness: .45 }));
      gal.position.copy(A0.clone().add(A1).multiplyScalar(.5)).add(new T.Vector3(0, -.35, 0)); gal.rotation.z = angB; belt.add(gal);
      var beltS = new T.Mesh(new T.BoxGeometry(LB, .04, .8), M({ color: 0x1c1c1c, roughness: .9 })); beltS.position.copy(A0.clone().add(A1).multiplyScalar(.5)).add(new T.Vector3(0, -.1, 0)); beltS.rotation.z = angB; belt.add(beltS);
      [[.45], [-.45]].forEach(function (q) { var rl = box(LB, .05, .05, yel, 0, 0, 0); rl.position.copy(A0.clone().add(A1).multiplyScalar(.5)).add(new T.Vector3(0, .35, q[0])); rl.rotation.z = angB; belt.add(rl); });
      for (var ts = 0; ts < 6; ts++) { var u = .1 + ts * .16, pp = A0.clone().lerp(A1, u); var leg = box(.22, pp.y - .4, .22, blue, pp.x, (pp.y - .4) / 2, 0); belt.add(leg); var leg2 = box(1.3, .14, .14, blue, pp.x, pp.y - .45, 0); leg2.rotation.y = Math.PI / 2; belt.add(leg2); }
      var hopG = new T.Group(); hopG.position.set(13.2, 0, 0); belt.add(hopG); var hb = cyl(1.3, .5, 1.4, stoveM, 0, 1.8, 0, 4); hb.rotation.y = Math.PI / 4; hopG.add(hb); [[-1, -1], [1, -1], [-1, 1], [1, 1]].forEach(function (q) { hopG.add(box(.14, 2.4, .14, blue, q[0] * .8, 1.2, q[1] * .8)); });
      info(shadow(belt), "Шихта конвейері", "Кен, кокс және әктас кезекпен, белгілі салмақпен таспаға түсіп, колошниктің бункеріне жеткізіледі. Таспа тәулік бойы тоқтамайды.");
      /* таспадағы шихта кесектері */
      var NB = 70, lumps = new T.InstancedMesh(new T.DodecahedronGeometry(.13, 0), M({ color: 0xffffff, roughness: .9 }), NB), LU = [], mL = new T.Matrix4(), cL = new T.Color();
      for (var lu = 0; lu < NB; lu++) { var typ = Math.floor(lu / 7) % 3; LU.push({ u: lu / NB, t: typ, o: (rnd(lu) - .5) * .4 }); cL.setHex(typ === 0 ? 0x8a3a24 : typ === 1 ? 0x2a2725 : 0xd8d2c4); lumps.setColorAt(lu, cL); }
      lumps.castShadow = true; s.add(lumps); info(lumps, "Шихта", "Қызыл-қоңыр — темір кені (агломерат, окатыш), қара — кокс, ақшыл — әктас.");

      /* ================= 7. Шығару алаңы: летка, науа, скиммер, миксер-вагон, шлак ковшы ================= */
      var ch2 = new T.Group(); s.add(ch2);
      var plat = box(7.5, .25, 6, conc, 6.2, 2.0, 0); ch2.add(plat);
      [[3, -2.6], [9.6, -2.6], [3, 2.6], [9.6, 2.6], [6.3, -2.6], [6.3, 2.6]].forEach(function (q) { ch2.add(box(.4, 1.9, .4, conc, q[0], .95, q[1])); });
      var runnerM = M({ color: 0x3a2e28, roughness: .9 });
      ch2.add(box(3.2, .3, .7, runnerM, 3.9, 2.2, 0)); ch2.add(box(3.0, .3, .5, runnerM, 6.9, 2.2, .9)); ch2.add(box(2.0, .3, .5, runnerM, 5.6, 2.2, -1.4));
      var meltA = Q.melt({ dir: [.55, 0, 0], scale: 3.2, crust: .34, power: 3.2 }), meltB = Q.melt({ dir: [0, -1.6, 0], scale: 4, crust: .22, power: 2.4 }), meltC = Q.melt({ dir: [.3, 0, 0], scale: 3.4, crust: .48, power: 2.2 }), MELT = [meltA, meltB, meltC, ironM, slagM];
      var liq = new T.Mesh(new T.BoxGeometry(3.1, .1, .5), meltA); liq.position.set(3.9, 2.36, 0); liq.userData.keep = 1; ch2.add(liq);
      var liq2 = new T.Mesh(new T.BoxGeometry(2.9, .1, .34), liq.material); liq2.position.set(6.9, 2.36, .9); liq2.userData.keep = 1; ch2.add(liq2);
      var liq3 = new T.Mesh(new T.BoxGeometry(1.9, .1, .34), meltC); liq3.position.set(5.6, 2.36, -1.4); liq3.userData.keep = 1; ch2.add(liq3);
      var skim = box(.08, .5, .9, M({ color: 0x8a8278, roughness: .9 }), 5.0, 2.45, 0); ch2.add(skim);
      var tapStream = new T.Mesh(new T.CylinderGeometry(.09, .12, 1.6, 12), meltB); tapStream.position.set(8.5, 1.4, 2.0); tapStream.userData.keep = 1; ch2.add(tapStream);
      /* летка: горн қабырғасынан науаға */
      var tapHole = pipe([[2.2, 1.0, 0], [2.6, 1.4, 0], [2.6, 2.3, 0]], .12, M({ color: 0xffb040, emissive: 0xff6a10, emissiveIntensity: 1.6 }), "iron", ch2);
      info(ch2, "Шығару алаңы", "Летка ашылғанда шойын мен шлак науамен ағады. Скиммер деп аталатын бөгет қалқыған шлакты ұстап, бүйір науаға бұрады.");
      /* миксер-вагон (торпеда) рельсте */
      var tor = new T.Group(); tor.position.set(8.6, 0, 2.2); s.add(tor);
      var tb = new T.Mesh(new T.CapsuleGeometry(.75, 2.4, 8, 24), M({ color: 0x5a5550, metalness: .5, roughness: .6 })); tb.rotation.z = Math.PI / 2; tb.position.y = 1.05; tor.add(tb);
      tor.add(cyl(.35, .35, .25, dark, 0, 1.85, 0, 20));
      [-1.3, 1.3].forEach(function (x) { tor.add(box(.8, .4, 1.2, dark, x, .3, 0)); [-.45, .45].forEach(function (z) { var wh = cyl(.22, .22, .1, steel, x, .22, z, 16); wh.rotation.x = Math.PI / 2; tor.add(wh); }); });
      info(shadow(tor), "Миксер-вагон", "Іші отқа төзімді кірпішпен қапталған «торпеда». Сұйық шойынды суытпай болат балқыту цехына жеткізеді.");
      var rails = new T.Group(); s.add(rails); [-.45, .45].forEach(function (z) { rails.add(box(26, .08, .08, steel, 8, .04, 2.2 + z)); }); for (var sl = -4.5; sl < 21; sl += .6) rails.add(box(.18, .05, 1.3, M({ color: 0x5a4632, roughness: .9 }), sl, .02, 2.2));
      var pot = new T.Group(); pot.position.set(5.4, 0, -3.4); s.add(pot); pot.add(cyl(.7, .45, 1.1, dark, 0, .85, 0, 24)); var potL = cyl(.62, .62, .06, liq3.material, 0, 1.35, 0, 24); potL.userData.keep = 1; pot.add(potL); [-.75, .75].forEach(function (x) { pot.add(box(.3, .3, 1.2, dark, x, .2, 0)); });
      info(shadow(pot), "Шлак ковшы", "Шлак ковшқа құйылып, шлак өңдеу орнына әкетіледі. Одан цемент, тыңайтқыш, жол төсемі жасалады.");
      /* ұшқын, жарқыл, шойын жарығы */
      var SPK = [Q.sparks({ p: [2.75, 2.35, 0], v: [1.5, 2.3, .1], spread: 1.9, n: 130, life: 1.15 }), Q.sparks({ p: [8.5, 2.0, 2.0], v: [0, 1.3, 0], spread: 1.6, n: 80, life: .8 })], sparks = new T.Group(); s.add(sparks); SPK.forEach(function (q) { sparks.add(q.obj); });
      var tapL = new T.PointLight(0xff7a26, 13, 14, 1.5); tapL.position.set(4.4, 3.1, .5); s.add(tapL);
      var GLW = [[[2.8, 2.45, 0], 3.6, 0xff8a30, .85], [[4.6, 2.5, 0], 5, 0xff6a1c, .5], [[7, 2.5, .9], 3.6, 0xff6a1c, .4], [[8.4, 1.9, 2.0], 2.0, 0xff8a30, .6], [[5.4, 1.6, -3.4], 2.2, 0xff6a20, .45]].map(function (q) { var g = Q.glow(ctx, q[0], q[1], q[2], q[3]); g.userData.o = q[3]; s.add(g); return g; });

      /* ================= 8. Эстакада, баспалдақ ================= */
      var str = new T.Group(); s.add(str);
      [[-3.2, -3.2], [3.2, -3.2], [-3.2, 3.2], [3.2, 3.2]].forEach(function (q) { str.add(box(.3, 12.6, .3, blue, q[0], 6.3, q[1])); });
      [4.6, 8.4, 12.4].forEach(function (yy) { [-3.2, 3.2].forEach(function (z) { str.add(box(6.7, .18, .18, blue, 0, yy, z)); str.add(box(.18, .18, 6.7, blue, z, yy, 0)); }); });
      shadow(str);
      info(str, "Пеш каркасы", "Колошник жабдығы мен газ құбырларының салмағын көтеретін болат каркас.");

      /* ================= 8б. Бөлшектер (V291): алаңдар, баспалдақ, таяныш, салқындату иіндері, шамдар, алыстағы цехтар ================= */
      var DET = new T.Group(), frontG = new T.Group(), LMP = []; s.add(DET); s.add(frontG);
      var RAIL = Q.bucket(new T.BoxGeometry(1, 1, 1), yel), RAILF = Q.bucket(new T.BoxGeometry(1, 1, 1), yel), BEAM = Q.bucket(new T.BoxGeometry(1, 1, 1), blue), STEP = Q.bucket(new T.BoxGeometry(1, 1, 1), grate);
      var gridM = M({ color: 0x8a8580, metalness: .6, roughness: .5, side: T.DoubleSide, alphaMap: rep2(Q.grateA(), 2.2, 2.2), alphaTest: .5 });
      function rail(B, pts, y) { for (var i = 0; i < pts.length - 1; i++) { var a = pts[i], b = pts[i + 1], L = Math.hypot(b[0] - a[0], b[1] - a[1]), n = Math.max(1, Math.round(L / 1.1)); [.5, .95].forEach(function (h) { B.beam([a[0], y + h * .85, a[1]], [b[0], y + h * .85, b[1]], .035); }); B.beam([a[0], y + .06, a[1]], [b[0], y + .06, b[1]], .02, .1); for (var j = 0; j <= n; j++) { var x = a[0] + (b[0] - a[0]) * j / n, z = a[1] + (b[1] - a[1]) * j / n; B.beam([x, y, z], [x, y + .82, z], .035); } } }
      var HS = 4.1;
      [4.75, 8.55].forEach(function (y) {
        var R1 = rAt(y) + TH + .22, back = new T.Shape(), front = new T.Shape(), i, n = 30;
        /* пішін жазықтығы: (x, -z) */
        for (i = 0; i <= n; i++) { var a = P0 + PL * i / n; back[i ? "lineTo" : "moveTo"](R1 * Math.sin(a), -R1 * Math.cos(a)); } [[-HS, HS], [-HS, -HS], [HS, -HS], [HS, HS]].forEach(function (q) { back.lineTo(q[0], -q[1]); });
        for (i = 0; i <= 12; i++) { var a2 = -P0 + 2 * P0 * i / 12; front[i ? "lineTo" : "moveTo"](R1 * Math.sin(a2), -R1 * Math.cos(a2)); } front.lineTo(HS, -HS); front.lineTo(-HS, -HS);
        [[back, DET], [front, frontG]].forEach(function (q) { var m = new T.Mesh(new T.ShapeGeometry(q[0]), gridM); m.rotation.x = -Math.PI / 2; m.position.y = y; m.receiveShadow = m.castShadow = true; m.userData.thin = 1; q[1].add(m); info(m, "Қызмет көрсету алаңы", "Торлы төсем. Жұмысшылар осында шығып, салқындату жүйесін, фурмалар мен өлшеуіштерді тексереді."); });
        [[-HS, -HS, HS, -HS], [HS, -HS, HS, HS], [-HS, -HS, -HS, HS]].forEach(function (q) { BEAM.beam([q[0], y - .1, q[1]], [q[2], y - .1, q[3]], .16); });
        rail(RAIL, [[-HS, HS - 1], [-HS, -HS], [HS, -HS], [HS, HS]], y); rail(RAILF, [[HS, HS], [-HS, HS]], y);
        [[-1, -1], [1, -1], [-1, 1], [1, 1]].forEach(function (q) { BEAM.beam([q[0] * 3.2, y - 1.0, q[1] * 3.2], [q[0] * HS, y - .1, q[1] * HS], .1); });
      });
      /* каркастың қиғаш тіректері (артқы және бүйір жақ) */
      [[0, 4.6], [4.6, 8.4], [8.4, 12.4]].forEach(function (q) { [[-3.2, -3.2, 3.2, -3.2], [3.2, -3.2, 3.2, 3.2]].forEach(function (e) { BEAM.beam([e[0], q[0], e[1]], [e[2], q[1], e[3]], .1); BEAM.beam([e[2], q[0], e[3]], [e[0], q[1], e[1]], .1); }); });
      /* баспалдақ маршы: сол жақта, жерден колошникке дейін */
      [[0, -3.3, 4.75, 3.1], [4.75, 3.1, 8.55, -3.1], [8.55, -3.1, 12.6, 3.1]].forEach(function (q, k) {
        var X = -4.62, W2 = .42, n = 19; [-W2, W2].forEach(function (w) { BEAM.beam([X + w, q[0], q[1]], [X + w, q[2], q[3]], .05, .16); RAIL.beam([X + w, q[0] + .8, q[1]], [X + w, q[2] + .8, q[3]], .035); });
        for (var i = 0; i <= n; i++) { var u = i / n, y = q[0] + (q[2] - q[0]) * u, z = q[1] + (q[3] - q[1]) * u; STEP.at(new T.Vector3(X, y, z), null, new T.Vector3(W2 * 2, .035, .26)); if (i % 4 === 0) [-W2, W2].forEach(function (w) { RAIL.beam([X + w, y, z], [X + w, y + .8, z], .03); }); }
        STEP.at(new T.Vector3(X, q[2] - .02, q[3] + (k % 2 ? -.45 : .45)), null, new T.Vector3(1.05, .05, .95));
      });
      BEAM.beam([-5.1, 0, 3.7], [-5.1, 12.6, 3.7], .12); BEAM.beam([-5.1, 0, -3.7], [-5.1, 8.5, -3.7], .12);
      /* қабықтағы салқындату иіндері (су құбырлары) */
      var loopM = M({ color: 0x9aa0a4, metalness: .75, roughness: .35 }), loopG = new T.TorusGeometry(.115, .026, 6, 12, Math.PI), LOOP = Q.bucket(loopG, loopM), LOOPF = Q.bucket(loopG, loopM), mL2 = new T.Matrix4(), eL2 = new T.Euler(), qL2 = new T.Quaternion(), one = new T.Vector3(1, 1, 1);
      for (var lr = 0; lr < 6; lr++) for (var lc = 0; lc < 34; lc++) { var ly = 5.35 + lr * .95 + (lc % 2) * .12, la = lc / 34 * 6.2832, lrr = rAt(ly) + TH; eL2.set(0, la - Math.PI / 2, 0); mL2.compose(new T.Vector3(lrr * Math.sin(la), ly, lrr * Math.cos(la)), qL2.setFromEuler(eL2), one); (la >= P0 && la <= P0 + PL ? LOOP : LOOPF).put(mL2); }
      /* ауа жылытқыштар: төбе алаңы, торлы саты, люк, тіреу болттары */
      stovePos.forEach(function (q) {
        var pr = [], i; for (i = 0; i <= 20; i++) { var a = i / 20 * 6.2832; pr.push([q[0] + 1.62 * Math.sin(a), q[1] + 1.62 * Math.cos(a)]); }
        var ring = new T.Mesh(new T.RingGeometry(1.26, 1.66, 40), gridM); ring.rotation.x = -Math.PI / 2; ring.position.set(q[0], 8.85, q[1]); ring.castShadow = ring.receiveShadow = true; ring.userData.thin = 1; DET.add(ring);
        for (i = 0; i < 20; i++) { [.42, .8].forEach(function (h) { RAIL.beam([pr[i][0], 8.85 + h, pr[i][1]], [pr[i + 1][0], 8.85 + h, pr[i + 1][1]], .03); }); if (i % 2 === 0) RAIL.beam([pr[i][0], 8.85, pr[i][1]], [pr[i][0], 9.65, pr[i][1]], .03); }
        /* саты */ var lx = q[0] - 1.42, lz = q[1]; [-.17, .17].forEach(function (z) { RAIL.beam([lx, .5, lz + z], [lx, 9.6, lz + z], .035); }); for (var y = .7; y < 9.4; y += .26) RAIL.beam([lx, y, lz - .17], [lx, y, lz + .17], .025);
        boltRing(new T.Vector3(q[0], .54, q[1]), new T.Vector3(0, 1, 0), 1.42, 22, .16);
        FLG.at(new T.Vector3(q[0] + 1.27, 6.4, q[1]), new T.Vector3(1, 0, 0), new T.Vector3(.36, .12, .36)); boltRing(new T.Vector3(q[0] + 1.35, 6.4, q[1]), new T.Vector3(1, 0, 0), .3, 10, .06);
        FLG.at(new T.Vector3(q[0], 10.2, q[1]), null, new T.Vector3(.3, .3, .3));
      });
      boltRing(new T.Vector3(0, .62, 0), new T.Vector3(0, 1, 0), 2.62, 40, .2);
      /* құю алаңының таянышы, жылу қалқаны */
      rail(RAIL, [[3.2, -2.9], [9.8, -2.9], [9.8, 1.2]], 2.13);
      /* шамдар: каркас, алаң, конвейер */
      var lampM = new T.MeshBasicMaterial({ color: 0xffe9c0 });
      [[-3.2, 12.0, 3.4], [3.2, 12.0, 3.4], [-3.4, 8.1, 3.4], [3.4, 4.3, 3.5], [3.2, 4.9, -2.9], [9.7, 4.9, -2.9], [-9, 10.6, 0], [8, 7.5, .8], [11, 4.3, .8]].forEach(function (q) { var l = new T.Mesh(new T.SphereGeometry(.085, 10, 8), lampM); l.position.fromArray(q); l.userData.keep = 1; DET.add(l); var g = Q.glow(ctx, q, 1.15, 0xffc070, .5); LMP.push(g); s.add(g); });
      [[3.2, -2.9], [9.7, -2.9]].forEach(function (q) { BEAM.beam([q[0], 2.1, q[1]], [q[0], 4.9, q[1]], .08); });
      /* алыстағы цехтар мен мұржалар: тұманда силуэт болып көрінеді */
      var farM = M({ color: 0x1d1a20, roughness: 1 }), FAR = Q.bucket(new T.BoxGeometry(1, 1, 1), farM), FARC = Q.bucket(new T.CylinderGeometry(.75, 1, 1, 14), farM), WIN = Q.bucket(new T.BoxGeometry(1, 1, 1), new T.MeshBasicMaterial({ color: 0xffb866 }));
      for (var fi = 0; fi < 46; fi++) { var fa = fi / 46 * 6.2832 + rnd(fi) * .1, fr0 = 84 + rnd(fi + 40) * 34, fw = 8 + rnd(fi + 3) * 12, fh = 3 + rnd(fi + 9) * 8, fx = fr0 * Math.sin(fa), fz = fr0 * Math.cos(fa); FAR.at(new T.Vector3(fx, fh / 2, fz), null, new T.Vector3(fw, fh, 7 + rnd(fi + 5) * 7)); if (fi % 3 === 0) FARC.at(new T.Vector3(fx * 1.06, 9 + rnd(fi) * 5, fz * 1.06), null, new T.Vector3(.8, 18 + rnd(fi) * 10, .8)); for (var wi = 0; wi < 4; wi++) if (rnd(fi * 5 + wi) > .5) { var wr = fr0 - 8; WIN.at(new T.Vector3(wr * Math.sin(fa + (wi - 1.5) * .025), fh * .55, wr * Math.cos(fa + (wi - 1.5) * .025)), null, new T.Vector3(.4, .28, .4)); } }
      [RAIL, BEAM, STEP, LOOP].forEach(function (b) { b.done(DET); }); [RAILF, LOOPF].forEach(function (b) { b.done(frontG); }); FLG.done(DET); BOLT.done(DET, false); FAR.done(DET, false); FARC.done(DET, false); WIN.done(DET, false).userData.keep = 1;
      /* ================= 9. Жұмысшылар ================= */
      var workers = [];
      function worker(pathFn, suit, helmC, lance) {
        var g = new T.Group(), body = M({ color: suit, roughness: suit === 0xc8ccd0 ? .3 : .7, metalness: suit === 0xc8ccd0 ? .6 : 0 }), skin = M({ color: 0xc98f6a, roughness: .8 }), helm = M({ color: helmC || 0xf2f2f2, roughness: .4 });
        var torso = new T.Mesh(new T.CapsuleGeometry(.11, .26, 4, 10), body); torso.position.y = .66; g.add(torso);
        var hd = new T.Mesh(new T.SphereGeometry(.085, 14, 10), suit === 0xc8ccd0 ? M({ color: 0x2a3a4a, metalness: .8, roughness: .2 }) : skin); hd.position.y = .95; g.add(hd);
        var hm = new T.Mesh(new T.SphereGeometry(.098, 14, 8, 0, Math.PI * 2, 0, Math.PI / 2), helm); hm.position.y = .97; g.add(hm);
        var legs = [], arms = [];
        [-.055, .055].forEach(function (z) { var lp = new T.Group(); lp.position.set(0, .45, z); var lgm = new T.Mesh(new T.CapsuleGeometry(.045, .3, 4, 8), body); lgm.position.y = -.2; lp.add(lgm); g.add(lp); legs.push(lp); var ap = new T.Group(); ap.position.set(0, .8, z * 2.4); var am = new T.Mesh(new T.CapsuleGeometry(.035, .24, 4, 8), body); am.position.y = -.16; ap.add(am); g.add(ap); arms.push(ap); });
        if (lance) { var ln = cyl(.015, .015, 1.4, steel, .6, .62, 0, 6); ln.rotation.z = Math.PI / 2 - .2; g.add(ln); }
        info(g, suit === 0xc8ccd0 ? "Горновой (шойын шығарушы)" : "Оператор", suit === 0xc8ccd0 ? "Летканы ашып-жабады, шойын ағынын бақылайды. Жылу шағылыстыратын алюминийленген киім, бет қалқаны мен каска — міндетті." : "Пештің жұмысын бақылайды: ауа шығынын, температураны, қысымды тексереді.");
        g.traverse(function (x) { if (x.isMesh) x.castShadow = !Q.low; }); s.add(g); workers.push({ g: g, f: pathFn, legs: legs, arms: arms, t: workers.length * 3.7 });
      }
      worker(function (t) { return [3.3 + .25 * Math.sin(t * .5), 2.13, -.9, 0]; }, 0xc8ccd0, 0xc8ccd0, true);
      worker(function (t) { var u = .5 + .5 * Math.sin(t * .3); return [4.2 + u * 4.2, 2.13, -2.1, 0]; }, 0xc8ccd0, 0xc8ccd0);
      worker(function (t) { var u = .5 + .5 * Math.sin(t * .22); return [-11.2, 0, -5.6 + u * 11, 0]; }, 0xe86a1c);
      worker(function (t) { var a = t * .18; return [2.0 * Math.cos(a), 12.88, 2.0 * Math.sin(a), 0]; }, 0x2f6db5);

      /* ================= 10. Ағындар: құбыр ішінде; пеш ішінде газ ↑, тамшылар ↓ ================= */
      var SCOL = { hot: 0xff8a40, cold: 0x9fd0ff, top: 0xb8c4cc, iron: 0xffc050, slag: 0xe0b060, belt: 0xffffff, gas: 0xffd080 };
      var PER = 24, flow = H.pts(LINES.length * PER, .2, ctx.glow); flow.userData.keep = 1; flow.material.depthTest = false; flow.renderOrder = 4; s.add(flow);
      var fc = flow.geometry.attributes.color.array, ccol = new T.Color();
      function setFlowEmph(list) { for (var li2 = 0; li2 < LINES.length; li2++) { var on = !list || !list.length || list.indexOf(LINES[li2].s) >= 0; ccol.setHex(SCOL[LINES[li2].s] || 0xffffff); if (!on) ccol.multiplyScalar(.28); for (var pk = 0; pk < PER; pk++) { var j = (li2 * PER + pk) * 3; fc[j] = ccol.r; fc[j + 1] = ccol.g; fc[j + 2] = ccol.b; } } flow.geometry.attributes.color.needsUpdate = true; }
      setFlowEmph(null);
      var GN = 420, gas = H.pts(GN, .12, ctx.glow, true); gas.userData.keep = 1; s.add(gas); var GD = []; for (var gi = 0; gi < GN; gi++) GD.push({ k: rnd(gi * 1.9), a: P0 + rnd(gi + 3) * PL, r: Math.sqrt(rnd(gi + 7)) });
      var gcA = gas.geometry.attributes.color.array, cA = new T.Color(), cB = new T.Color(0x6aa8ff);
      var DN = 120, drips = H.pts(DN, .1, ctx.glow, true); drips.userData.keep = 1; s.add(drips); var DD = []; for (var di = 0; di < DN; di++) DD.push({ k: rnd(di * 4.1), a: P0 + rnd(di + 2) * PL, r: .3 + rnd(di + 8) * 1.3 });
      var dcA = drips.geometry.attributes.color.array; for (var dq = 0; dq < DN; dq++) { var sl2 = dq % 4 === 0; dcA[dq * 3] = 1; dcA[dq * 3 + 1] = sl2 ? .85 : .62; dcA[dq * 3 + 2] = sl2 ? .45 : .2; } drips.geometry.attributes.color.needsUpdate = true;
      /* мұржа түтіні */
      var SMK = Q.smoke({ p: [-12.5, 16.1, 0], n: 110, h: 7, wind: [13, 1, -5], s0: .6, s1: 3.6, speed: .065, spread: 2.2, op: .62, sun: SUN, lit: 0xf6d2ae, dark: 0x4d4654 }), smoke = new T.Group(); s.add(smoke); smoke.add(SMK.obj);
      var STM = [SMK, Q.smoke({ p: [0, 16.3, 0], n: 34, h: 3, wind: [5, .6, -2.4], s0: .3, s1: 1.7, speed: .16, spread: 1.2, op: .34, sun: SUN, lit: 0xffe6cc, dark: 0x6f6a78 }), Q.smoke({ p: [5.4, 1.5, -3.4], n: 30, h: 3.4, wind: [1.8, .2, -1], s0: .35, s1: 1.5, speed: .15, spread: 1.1, op: .32, sun: SUN, lit: 0xffd9b4, dark: 0x5c4f55, glow: 0xff7a28 }), Q.smoke({ p: [3.4, 2.5, 0], n: 30, h: 3.2, wind: [2.4, .2, .6], s0: .35, s1: 1.5, speed: .17, spread: 1.3, op: .3, sun: SUN, lit: 0xffd2a8, dark: 0x5c4b4c, glow: 0xff8a30 })];
      STM.slice(1).forEach(function (q) { smoke.add(q.obj); });
      /* Рентген: температура градиенті */
      var gcv = document.createElement("canvas"); gcv.width = 4; gcv.height = 256; var gx = gcv.getContext("2d"), gg = gx.createLinearGradient(0, 0, 0, 256);
      gg.addColorStop(0, "#3d7bff"); gg.addColorStop(.25, "#7ee0b8"); gg.addColorStop(.55, "#ffd60a"); gg.addColorStop(.8, "#ff3b30"); gg.addColorStop(.88, "#ffffff"); gg.addColorStop(1, "#ff7a30"); gx.fillStyle = gg; gx.fillRect(0, 0, 4, 256);
      var gtx = new T.CanvasTexture(gcv); gtx.encoding = T.sRGBEncoding;
      var heat = new T.Mesh(new T.LatheGeometry(PRO.map(function (q) { return new T.Vector2(q[1] - .1, q[0]); }), 64), new T.MeshBasicMaterial({ map: gtx, transparent: true, opacity: .32, side: T.DoubleSide, depthWrite: false }));
      heat.userData.keep = 1; heat.visible = false; s.add(heat);
      function tag(text, y, col2) { var c = document.createElement("canvas"); c.width = 256; c.height = 64; var x = c.getContext("2d"); x.fillStyle = "rgba(10,14,20,.75)"; if (x.roundRect) { x.beginPath(); x.roundRect(4, 8, 248, 48, 24); x.fill(); } else x.fillRect(4, 8, 248, 48); x.fillStyle = col2; x.font = "700 30px system-ui,sans-serif"; x.textAlign = "center"; x.textBaseline = "middle"; x.fillText(text, 128, 33); var t = new T.CanvasTexture(c); t.encoding = T.sRGBEncoding; var sp = new T.Sprite(new T.SpriteMaterial({ map: t, transparent: true, depthTest: false })); sp.scale.set(2.2, .55, 1); sp.position.set(rAt(y) + 1.4, y, .8); sp.userData.keep = 1; sp.renderOrder = 6; sp.visible = false; s.add(sp); return sp; }
      var xtags = [tag("≈200 °C", 11.0, "#9fc4ff"), tag("200–700 °C", 9.4, "#7ee0b8"), tag("≈850 °C", 7.7, "#ffe27a"), tag("≤1200 °C", 6.0, "#ffb070"), tag("≤2000 °C", YT, "#ff6a5a"), tag("≈1500 °C", 1.2, "#ffb070")];

      /* ---- кезең белгілері ---- */
      var STEPS = (ctx.innerS || X.domna).steps, HLs = [];
      STEPS.forEach(function (st) {
        var g = new T.Group(); g.visible = false; g.userData.keep = 1; s.add(g); var mats = [];
        (st.band || []).forEach(function (b) {
          var bc = new T.Color(b[2]); bc.offsetHSL(0, .3, -.08);
          var m = new T.MeshBasicMaterial({ color: bc, transparent: true, opacity: .35, side: T.DoubleSide, depthWrite: false });
          var y0 = b[0], y1 = b[1], pts2 = [new T.Vector2(rAt(y0) - .12, y0), new T.Vector2(rAt((y0 + y1) / 2) - .12, (y0 + y1) / 2), new T.Vector2(rAt(y1) - .12, y1)];
          var c = new T.Mesh(new T.LatheGeometry(pts2, 64, P0, PL), m); c.userData.keep = 1; c.renderOrder = 3; g.add(c); mats.push([m, .25, .5]);
          [y0, y1].forEach(function (yy) { var e = new T.Mesh(new T.TorusGeometry(rAt(yy) + TH + .08, .06, 8, 72), new T.MeshBasicMaterial({ color: bc, transparent: true, opacity: .95, depthWrite: false })); e.rotation.x = Math.PI / 2; e.position.y = yy; e.userData.keep = 1; g.add(e); mats.push([e.material, .65, 1]); });
        });
        (st.hl || []).forEach(function (h) { var m = new T.MeshBasicMaterial({ color: 0xffd54a, transparent: true, opacity: .4, depthWrite: false, blending: T.AdditiveBlending, side: T.DoubleSide }); var r = new T.Mesh(new T.RingGeometry(h[2] * .92, h[2], 64), m); r.rotation.x = -Math.PI / 2; r.position.set(h[0], .05, h[1]); r.userData.keep = 1; g.add(r); mats.push([m, .25, .6]); });
        HLs.push({ g: g, m: mats, fl: st.fl || null });
      });
      var curStep = -2, mode = "real";
      function freeOn() { var h = ctx.R.domElement.closest && ctx.R.domElement.closest(".x3"); return h && h.classList.contains("x3-free"); }
      ctx.v2 = 1; ctx.S0dmin = X.domna.dmin; var PROC = window.X3PROC ? window.X3PROC(ctx, X.domna) : null;
      var pv3 = new T.Vector3();
      return {
        onMode: function (m) {
          mode = m;
          bandsCut.forEach(function (b) { b.visible = m !== "ext"; }); bandsFull.forEach(function (b) { b.visible = m === "ext"; });
          tuy.children.forEach(function (g) { if (g.userData.cut) g.visible = m === "ext"; });
          heat.visible = m === "xray"; xtags.forEach(function (t) { t.visible = m === "xray"; });
          flow.visible = m !== "ext" && m !== "chem"; gas.visible = drips.visible = m === "real" || m === "xray" || m === "bp";
          raceways.forEach(function (r) { r.visible = m !== "ext"; });
          workers.forEach(function (w) { w.g.visible = m === "ext" || m === "real"; });
          var solid = m === "ext" || m === "real"; smoke.visible = sparks.visible = solid; sky.visible = solid && Q.skyOK(); DET.visible = solid; frontG.visible = m === "ext"; GLW.concat(LMP).forEach(function (g) { g.visible = solid; }); s.userData.fog = s.fog || s.userData.fog; TUNE.on = solid; TUNE.dirty(); shaftL.visible = shaftL2.visible = m !== "ext";
          lumps3.visible = m !== "ext"; backs.forEach(function (b) { b.visible = m !== "ext"; }); iron.visible = slag.visible = chute.visible = m !== "ext";
        },
        update: function (dt, t, step) {
          if (PROC) PROC.update(mode);
          var st2 = freeOn() ? -1 : (step == null ? ctx.step : step);
          if (st2 !== curStep) { curStep = st2; HLs.forEach(function (h, i) { h.g.visible = i === st2; }); setFlowEmph(st2 >= 0 && HLs[st2] ? HLs[st2].fl : null); }
          if (curStep >= 0 && HLs[curStep]) { var pz = .5 + .5 * Math.sin(t * 2.4); HLs[curStep].m.forEach(function (q) { q[0].opacity = q[1] + (q[2] - q[1]) * pz; }); }
          spinners.forEach(function (sp2) { sp2[0].rotation[sp2[1]] += dt * sp2[2]; });
          chute.rotation.y += dt * .9;
          /* шихта кесектері баяу түседі */
          if (lumps3.visible) placeLumps(Math.min(dt, .1));
          /* фурма алдындағы жалын */
          for (var ri = 0; ri < raceways.length; ri++) { var q = .8 + .2 * Math.sin(t * 11 + ri * 1.7) + .1 * Math.sin(t * 27 + ri); raceways[ri].scale.set(q, .7 * q, q); raceways[ri].material.opacity = .6 + .3 * q - .2; }
          hearthL.intensity = 2.4 + .5 * Math.sin(t * 5);
          /* таспа */
          for (var lu2 = 0; lu2 < NB; lu2++) { var e = LU[lu2]; e.u = (e.u + dt * .035) % 1; pv3.copy(A0).lerp(A1, e.u); mL.makeRotationY(lu2); mL.setPosition(pv3.x, pv3.y + .02, e.o); lumps.setMatrixAt(lu2, mL); }
          lumps.instanceMatrix.needsUpdate = true;
          /* шойын ағыны (жылтылдайды) */
          tapL.intensity = 13 + 2 * Math.sin(t * 6) + .9 * Math.sin(t * 17); GLW.forEach(function (q, i) { q.material.opacity = q.userData.o * (.9 + .1 * Math.sin(t * 7 + i)); }); tapStream.scale.set(1 + .1 * Math.sin(t * 13), 1, 1 + .1 * Math.sin(t * 13));
          SPK.forEach(function (q) { q.update(dt); });
          /* газ ↑ (пеш ішінде, түсі температураға қарай) */
          if (gas.visible) { var gp = gas.geometry.attributes.position.array; for (var g2 = 0; g2 < GN; g2++) { var G = GD[g2]; G.k += dt * .08; if (G.k > 1) G.k -= 1; var yy = YT + G.k * (11.2 - YT), rr = rAt(yy) * .9 * G.r; gp[g2 * 3] = rr * Math.sin(G.a); gp[g2 * 3 + 1] = yy; gp[g2 * 3 + 2] = rr * Math.cos(G.a); cA.setHex(0xfff0c0).lerp(new T.Color(0xff7a30), cl(G.k * 2, 0, 1)).lerp(cB, cl(G.k * 1.4 - .4, 0, 1)); gcA[g2 * 3] = cA.r; gcA[g2 * 3 + 1] = cA.g; gcA[g2 * 3 + 2] = cA.b; } gas.geometry.attributes.position.needsUpdate = true; gas.geometry.attributes.color.needsUpdate = true;
            var dp = drips.geometry.attributes.position.array; for (var d2 = 0; d2 < DN; d2++) { var Dd = DD[d2]; Dd.k += dt * .35; if (Dd.k > 1) Dd.k -= 1; var y3 = 4.0 - Dd.k * 2.1; dp[d2 * 3] = Dd.r * Math.sin(Dd.a); dp[d2 * 3 + 1] = y3; dp[d2 * 3 + 2] = Dd.r * Math.cos(Dd.a); } drips.geometry.attributes.position.needsUpdate = true; }
          /* құбыр ағыны */
          if (flow.visible) { var fp = flow.geometry.attributes.position.array, v3 = new T.Vector3(); for (var l3 = 0; l3 < LINES.length; l3++) { var Ln = LINES[l3]; for (var pk2 = 0; pk2 < PER; pk2++) { var u2 = ((pk2 / PER) + t * .9 / Ln.L) % 1; Ln.c.getPointAt(u2, v3); var jj = (l3 * PER + pk2) * 3; fp[jj] = v3.x; fp[jj + 1] = v3.y; fp[jj + 2] = v3.z; } } flow.geometry.attributes.position.needsUpdate = true; }
          /* түтін */
          STM.forEach(function (q) { q.update(dt); }); MELT.forEach(function (q) { q.userData.tick(dt); }); TUNE.tick();
          /* жұмысшылар */
          workers.forEach(function (w) { w.t += dt; var p = w.f(w.t), p2 = w.f(w.t + .05), dx = p2[0] - p[0], dz = p2[2] - p[2], mv = Math.hypot(dx, dz) > 1e-4; w.g.position.set(p[0], p[1], p[2]); if (mv) w.g.rotation.y = Math.atan2(dx, dz) - Math.PI / 2; var sw = mv ? Math.sin(w.t * 7) * .55 : 0; w.legs[0].rotation.z = sw; w.legs[1].rotation.z = -sw; w.arms[0].rotation.z = -sw * .7; w.arms[1].rotation.z = sw * .7; });
        }
      };
    }
  };
  try { (window.X3LIST || []).forEach(function (l) { if (l[0] === "domna") { l[1] = "Домна пеші"; l[2] = "Кен, кокс, әктас → шойын мен шлак"; } }); } catch (e) {}
  X.domna.v2 = 1;
  /* «Негізгі ақпарат»: сайттың алдыңғы нұсқасындағы (V188) мәтін мен жазулар, жаңа модельде */
  if (window.X3INNER) window.X3INNER("domna", {"q": "Домна пешінде шойын қалай алынады?", "steps": [{"t": "Домна пеші — кесінді", "d": "Биіктігі 30 м-ге жететін мұнара. Жоғарыдан <b>шихта</b> түседі, төменнен <b>ыстық ауа</b> үрленеді. Екі ағын бір-біріне қарсы қозғалады.", "cam": [-0.35, 0.2, 26], "tg": [0, 6.5, 0]}, {"t": "Шихта: кен + кокс + әктас", "d": "Колошниктен кезекпен темір кені (Fe₂O₃), кокс (C) және әктас (CaCO₃) салынады. Қабаттар баяу төмен жылжиды.", "ref": 1}, {"t": "Фурмалар: 1900 °C", "d": "Фурмалардан 1200 °C ауа үрленеді. <b>1-кезең.</b> Кокс жанады: <b>C + O₂ → CO₂</b> (жылу бөлінеді). <b>2-кезең.</b> CO₂ ыстық кокспен әрекеттеседі: <b>CO₂ + C → 2CO</b>. Түзілген CO — басты тотықсыздандырғыш.", "ref": 3}, {"t": "Тотықсыздану аймағы", "d": "Көтерілген CO кенді біртіндеп тотықсыздандырады: <b>Fe₂O₃ → Fe₃O₄ → FeO → Fe</b>. <b>3-кезең:</b> <b>Fe₂O₃ + 3CO → 2Fe + 3CO₂</b> (қадаммен: FeO + CO → Fe + CO₂). Жоғарыда 200 °C, төменде 1000 °C-тан жоғары.", "cam": [0.35, 0.12, 15], "tg": [0, 7.6, 0], "band": [[5.2, 10.3, 14721088]]}, {"t": "Шлак және шойын", "d": "<b>4-кезең.</b> Әктас ыдырайды: <b>CaCO₃ → CaO + CO₂</b>. <b>5-кезең.</b> CaO бос жынысты байланыстырады: <b>CaO + SiO₂ → CaSiO₃</b> (шлак). Сұйық темір ауыр, ол төменге жиналады, шлак оның үстінде қалқиды. Шойын — темір мен көміртек қорытпасы (≈4 % C, аздап Si, Mn, P, S), летка арқылы шығарылады.", "cam": [0.5, 0.16, 12], "tg": [1.5, 1.5, 0], "band": [[0.6, 2.1, 16756800]]}], "labels": [{"p": [0, 11.3, 0.4], "t": "Колошник", "u": "шихта түседі", "o": [-70, -30], "s": [0, 1]}, {"p": [0, 12.2, 0.3], "t": "Fe₂O₃ · C · CaCO₃", "u": "кен, кокс, әктас", "o": [-90, 10], "s": [1]}, {"p": [0.8, 14.6, 0], "t": "Колошник газы", "u": "CO, CO₂, N₂ — жоғары шығады", "o": [70, -20], "s": [0, 1]}, {"p": [0.8, 2.85, 0.3], "t": "Фурма", "u": "ыстық ауа 1200 °C", "o": [60, -10], "s": [0, 2], "hot": 1}, {"p": [1.6, 2.75, 0.5], "t": "C + O₂ → CO₂", "u": "≈1900 °C", "o": [-130, 40], "s": [2], "hot": 1}, {"p": [-0.3, 3.6, 0.3], "t": "CO₂ + C → 2CO", "u": "CO түзіледі", "o": [-120, -60], "s": [2]}, {"p": [0, 9.4, 0], "t": "Fe₂O₃ → Fe₃O₄", "u": "≈400–500 °C", "o": [-80, 0], "s": [3]}, {"p": [0, 7.7, 0], "t": "Fe₃O₄ → FeO", "u": "≈600–700 °C", "o": [-80, 0], "s": [3]}, {"p": [0, 6.1, 0], "t": "FeO + CO → Fe + CO₂", "u": "≈800–1000 °C", "o": [-90, 0], "s": [3], "hot": 1}, {"p": [0, 1.75, 0.3], "t": "Шлак", "u": "CaSiO₃", "o": [-80, -10], "s": [0, 4]}, {"p": [0, 1, 0.3], "t": "Шойын", "u": "Fe–C қорытпасы (C ≈ 4 %, Si, Mn, P, S), 1500 °C", "o": [-80, 20], "s": [0, 4], "hot": 1}, {"p": [2.55, 1, 0], "t": "Летка", "u": "шойын шығару", "o": [60, 20], "s": [4]}]});
  setTimeout(function () { var c = window.X3CUR; if (c && c.key === "domna" && !c.v2 && c.box && c.box.isConnected && typeof window.chbRR === "function") window.chbRR(); }, 0);
})();
