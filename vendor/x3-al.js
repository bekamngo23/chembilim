/* chembilim · 3D түсіндірме: «Алюминий электролизі» (V195, нөлден жаңа, X3K + X3PROC)
   Электролиз цехы: глинозем силосы → тығыз ағынды құбыр → ванналар қатары (6 ванна, біреуі кесінді) ← түзеткіш (тұрақты ток);
   ванна: болат қаптама, отқа төзімді қабат, көміртек катод, коллектор шиналары, сұйық алюминий, криолит балқымасы,
   қабық, 16 күйдірілген анод, анод арқалығы, нүктелік қоректендіргіштер, газ жинағыш; анод алмастырғыш кран; вакуум-ковш;
   газ тазарту (құрғақ скруббер). Дереккөздер: Wikipedia «Hall–Héroult process»; SMM / metal.com (Павлодар кластері). */
(function () {
  var X = window.X3D, H = window.X3H; if (!X || !H || !window.THREE || !window.X3K) return;
  var old = X.al || {};
  var MX = -1.8, CW = 2.6, CL = 5.2;           /* басты ванна: орталығы, ені (x), ұзындығы (z) */
  var Y = { sh0: .1, sh1: 1.5, cat0: .38, cat1: .7, al1: .95, bath1: 1.25, crust1: 1.38, an0: .99, an1: 1.45, beam: 2.75 };
  var CELLS = [-9, -5.4, -1.8, 1.8, 5.4, 9];
  function fr(lead, rows) { return lead + '<span class="x3-fr">' + rows.map(function (r) { return "<i>" + r[0] + "</i><b>" + r[1] + "</b>"; }).join("") + "</span>"; }
  var jr = old.journey ? JSON.parse(JSON.stringify(old.journey)) : null;
  if (jr) jr.path = [[MX, 2.9, -1.2], [MX, 2.1, -1.2], [MX, 1.42, -1.2], [MX, 1.18, -1.05], [MX + .25, 1.1, -.85], [MX + .45, 1.02, -.7], [MX + .55, .9, -.55], [MX + .6, .82, -.45]];

  X.al = {
    q: "Алюминий электролизі", theme: "warm", bg: ["#2f2a28", "#090807"], fov: 34, exposure: 1.0, dmin: 1.4, dmax: 60,
    mode0: "ext", free: { az: .35, el: .4, d: 34, tg: [0, 2, 0], bx: [-18, 18], bz: [-10, 10], by: [0, 8] },
    kz: '<p>Қазақстанда алюминий толық циклмен өндіріледі (ERG, Павлодар кластері). Боксит Қостанай және Павлодар облыстарында өндіріледі (жылына ≈5,5 млн т). <b>Павлодар глинозем зауыты</b> одан жылына ≈1,3 млн т глинозем (Al₂O₃) алады — Орталық Азиядағы жалғыз глинозем зауыты.</p><p><b>Қазақстан электролиз зауыты</b> (Павлодар) глиноземді осы әдіспен жылына ≈260 мың т алюминийге айналдырады (SMM). Электр көп жұмсалатындықтан зауыт Екібастұз көмірімен жұмыс істейтін электр станцияларына жақын.</p>',
    micro: old.micro, journey: jr,
    tags: [
      { p: [MX, Y.an1 - .1, -.4], t: "Анодтар (көміртек)", u: "2O²⁻ + C → CO₂ + 4e⁻ · жұмсалады", c: "#555", r: 0 },
      { p: [MX - .9, 1.1, -.05], t: "Криолит балқымасы · 940–980 °C", u: "Na₃AlF₆ + еріген Al₂O₃", c: "#ff8a30" },
      { p: [MX + .9, .83, -.05], t: "Сұйық алюминий", u: "Al³⁺ + 3e⁻ → Al · түбіне жиналады", c: "#c8d0d8" },
      { p: [MX - .6, .55, -.05], t: "Катод (көміртек блоктар)", u: "ток коллектор шиналарымен шығады", c: "#3a3a3a" },
      { p: [MX + .5, 1.33, -.05], t: "Қабық және глинозем қабаты", u: "жылуды сақтайды", c: "#e8e4dc" },
      { p: [MX, 2.55, -1.3], t: "Нүктелік қоректендіргіш", u: "қабықты тесіп, Al₂O₃ себеді", c: "#ffd54a" },
      { p: [MX, Y.beam, -2.2], t: "Анод арқалығы", u: "анодтарды ұстайды, ток береді", c: "#9aa0a6" },
      { p: [MX + 1.6, .45, -2.9], t: "Шина", u: "ваннадан ваннаға тұрақты ток", c: "#d89a5a" },
      { p: [-15.5, 2.2, 0], t: "Түзеткіш", u: "айнымалы → тұрақты ток · 100–300 кА", c: "#5ab0ff" },
      { p: [-14.5, 5.5, -6], t: "Глинозем силосы", u: "Al₂O₃ ұнтағы", c: "#e8e4dc" },
      { p: [14.5, 4.6, -6], t: "Газ тазарту (скруббер)", u: "фторидті глинозем ұстайды", c: "#9fb6c8" },
      { p: [0, 5.6, 0], t: "Анод алмастырғыш кран", u: "жаңа анод салады, қабықты бұзады", c: "#ffb040" },
      { p: [MX + 2.0, .9, 3.7], t: "Вакуум-ковш", u: "алюминийді сорып алады", c: "#c8d0d8" }
    ],
    steps: [
      { t: "Глинозем (Al₂O₃)", d: fr("Шикізат — ақ ұнтақ глинозем. Ол силостан құбырмен (сығылған ауамен) әр ваннаның бункерлеріне жеткізіледі.", [["Не", "Al₂O₃ — алюминий оксиді, бокситтен Байер әдісімен алынады"], ["Балқу t°", "2050 °C — тікелей балқыту тым қымбат"], ["Шешім", "балқыған криолитте ерітіп, 940–980 °C-та электролиздейді"]]), cam: [-.5, .25, 18], tg: [-10, 3, -3], hl: [[-14.5, -6, 2.0]], fl: ["alu"] },
      { t: "Түзеткіш: тұрақты ток", d: fr("Электролизге тек тұрақты ток жарайды. Түзеткіш станция айнымалы токты тұрақтыға айналдырады, ал ванналар бір-бірімен <b>тізбектей</b> жалғанады.", [["Ток күші", "100–300 кА (жүздеген мың ампер)"], ["Бір ваннаның кернеуі", "5 В-тан төмен"], ["Шина", "алюминий шиналар ваннадан ваннаға ток өткізеді"]]), cam: [-.4, .25, 20], tg: [-8, 1.5, 0], hl: [[-15.5, 0, 2.0]], fl: ["cur"] },
      { t: "Электролиз ваннасы: құрылысы", d: fr("Ванна — ішкі жағы көміртекпен қапталған болат «қорап».", [["Қаптама", "болат, сыртынан ауамен салқындайды"], ["Отқа төзімді қабат", "жылуды ұстайды"], ["Катод", "көміртек блоктар (кокс пен пек); 2–6 жылда ауыстырылады"], ["Коллектор шиналары", "болат, катодтан токты шығарады"]]), cam: [.05, .18, 8], tg: [MX, 1.0, 0], band: [[Y.sh0, Y.sh1, 0x9aa0a6, MX, -1.3, 1.6]], fl: ["cur"] },
      { t: "Криолит балқымасы", d: fr("Ваннада балқыған <b>криолит</b> бар — глинозем осында ериді.", [["Құрамы", "Na₃AlF₆ (криолит) + еріген Al₂O₃"], ["Температура", "940–980 °C"], ["Неге криолит", "таза криолит 1009 °C-та балқиды, глинозем оны одан да төмендетеді"], ["Тығыздығы", "2,1 г/мл-ден аз — алюминийден жеңіл, үстінде тұрады"]]), cam: [.05, .12, 6.5], tg: [MX, 1.1, 0], band: [[Y.al1, Y.bath1, 0xff8a30, MX, -1.3, 1.6]], fl: ["bub"] },
      { t: "Глинозем беру", d: fr("Глинозем ваннаға біркелкі, аз-аздан беріледі: алюминий шыққан сайын жаңасы қосылады.", [["Қоректендіргіш", "анод қатарларының ортасында, бірнеше нүктеде"], ["Қалай", "соққыш (плунжер) қабықты тесіп, мөлшерлегіш бір порция ұнтақ себеді"], ["Глинозем жетпесе", "«анод әсері»: кернеу күрт өседі, CF₄ газы бөлінеді"]]), cam: [.15, .35, 8], tg: [MX, 2.0, -1.2], hl: [[MX, -1.2, 1.0, 2.2]], fl: ["alu"] },
      { t: "Катодта: алюминий", d: fr("Ток әсерінен алюминий иондары түбіндегі катодқа барып, электрон алады.", [["Реакция", "Al³⁺ + 3e⁻ → Al"], ["Неге түбінде", "сұйық Al тығыздығы ≈2,3 г/мл — балқымадан ауыр"], ["Металл қабаты", "өзі де катод болып жұмыс істейді"]]), cam: [.1, .1, 6], tg: [MX, .85, 0], band: [[Y.cat1, Y.al1, 0xc8d0d8, MX, -1.3, 1.6]], fl: [] },
      { t: "Анодта: CO₂", d: fr("Оттек иондары анодқа барып, көміртекпен қосылады. Анод біртіндеп «жанып» таусылады.", [["Реакция", "2O²⁻ + C → CO₂ + 4e⁻"], ["Анодтар", "бір ваннада ≈24 күйдірілген анод, екі қатар"], ["Ауыстыру", "кран ескі анодты алып, жаңасын салады; әрқайсысын компьютер төмен түсіреді"]]), cam: [.1, .2, 7], tg: [MX, 1.6, -.5], band: [[Y.an0, Y.an1 + .2, 0x777777, MX, -1.3, 1.6]], fl: ["bub"] },
      { t: "Газды тазарту", d: fr("Ванна үстіндегі қақпақтар газды жинап, тазартуға жібереді.", [["Газ", "CO₂, аздап фторидтер (HF) және шаң"], ["Құрғақ скруббер", "фторидтерді глинозем сіңіреді, ол кейін ваннаға қайтады"], ["CO₂", "≈12,7 т CO₂ / 1 т алюминий (2012 жылғы бағалау)"]]), cam: [.45, .3, 20], tg: [8, 3.5, -3], hl: [[14.5, -6, 2.2]], fl: ["gas"] },
      { t: "Алюминийді сору", d: fr("Жиналған сұйық алюминийді <b>вакуум-ковш</b> сифон құбырымен сорып алады.", [["Жиілігі", "1–3 күнде бір рет"], ["Тазалығы", "99,5–99,8 % Al"], ["Әрі қарай", "құю цехында құймаға (чушкаға) не қорытпаға айналады"]]), cam: [.45, .2, 9], tg: [MX + 1.0, 1.2, 1.8], hl: [[MX + 2.0, 3.7, 1.1]], fl: ["al"] },
      { t: "Жалпы теңдеу және энергия", d: fr("Ваннада екі электрод реакциясы бірге жүреді.", [["Жалпы теңдеу", "2Al₂O₃ + 3C → 4Al + 3CO₂"], ["Электр шығыны", "≈15 кВт·сағ / 1 кг Al (теориялық минимум 6,23)"], ["Жұмыс тәртібі", "тәулік бойы тоқтамайды — балқыма қатып қалмауы керек"]]), cam: [.3, .32, 26], tg: [0, 2, 0], hl: [[MX, 0, 3.4]], fl: ["cur", "bub"] }
    ],
    labels: [
      { p: [-14.5, 5.5, -6], t: "Глинозем силосы", u: "Al₂O₃ ұнтағы", o: [60, -30], s: [0] },
      { p: [-9, 3.0, -2.0], t: "Ванна бункері", u: "глинозем жиналады", o: [60, -40], s: [0] },
      { p: [-15.5, 2.2, 0], t: "Түзеткіш", u: "тұрақты ток", o: [-40, -50], s: [1] },
      { p: [-7.2, .45, -2.9], t: "Шина", u: "ваннадан ваннаға", o: [40, 40], s: [1] },
      { p: [MX - 1.35, .8, -.05], t: "Болат қаптама", u: "", o: [-70, -10], s: [2] },
      { p: [MX - .9, .3, -.05], t: "Отқа төзімді қабат", u: "", o: [-70, 30], s: [2] },
      { p: [MX - .3, .55, -.05], t: "Катод", u: "көміртек блоктар", o: [-40, 60], s: [2] },
      { p: [MX + 1.1, .45, -.05], t: "Коллектор шинасы", u: "болат", o: [70, 30], s: [2] },
      { p: [MX - .5, 1.1, -.05], t: "Криолит балқымасы", u: "940–980 °C", o: [-90, -20], s: [3] },
      { p: [MX + .5, 1.33, -.05], t: "Қабық", u: "қатқан балқыма + глинозем", o: [70, -40], s: [3] },
      { p: [MX, 2.55, -1.3], t: "Қоректендіргіш", u: "плунжер қабықты тесіп, ұнтақ себеді", o: [70, -30], s: [4] },
      { p: [MX + .4, .83, -.05], t: "Al³⁺ + 3e⁻ → Al", u: "сұйық алюминий", o: [70, 20], s: [5] },
      { p: [MX - .3, 1.25, -.3], t: "2O²⁻ + C → CO₂ + 4e⁻", u: "анодтың астында", o: [-90, -30], s: [6] },
      { p: [MX + .3, 1.9, -.3], t: "Анод ұстағыш", u: "алюминий штанга", o: [80, -20], s: [6] },
      { p: [9, 3.6, -2.2], t: "Газ жинағыш", u: "CO₂, HF", o: [-40, -50], s: [7] },
      { p: [14.5, 4.6, -6], t: "Скруббер", u: "фторидті глинозем ұстайды", o: [40, -40], s: [7] },
      { p: [MX + 2.0, 1.2, 3.7], t: "Вакуум-ковш", u: "сифонмен сорады", o: [60, -30], s: [8] },
      { p: [MX + .9, .83, -.05], t: "Сұйық алюминий", u: "99,5–99,8 %", o: [70, 30], s: [8] }
    ],
    build: function (ctx) {
      var S = X.al, K = window.X3K(ctx, S, { scol: { alu: 0xf2efe6, cur: 0x6ad0ff, gas: 0xb8c4cc, bub: 0xd8e8ff, al: 0xe0e8f0 }, shadow: [-20, 20, 12, -10], sunP: [-10, 18, 16] });
      var T = K.T, s = K.s, M = K.M, rep2 = K.rep2, rnd = K.rnd, mt = K.m, P0 = K.P0, PL = K.PL;
      var alM = M({ color: 0xd0d6dc, metalness: .9, roughness: .25 }), busM = M({ color: 0xc8a070, metalness: .85, roughness: .3 });
      var carbon = M({ color: 0x2a2a2c, roughness: .8, metalness: .2, map: rep2(H.texConcrete(), 2, 2) });
      var anodeM = M({ color: 0x303032, roughness: .85, metalness: .15, map: rep2(H.texConcrete(), 1, 1) });
      var refr = M({ color: 0xc9b59a, map: rep2(H.texBrick(), 4, 1), roughness: .9 });
      var bathM = M({ color: 0xff9a40, emissive: 0xff5a10, emissiveIntensity: 1.1, roughness: .4 });
      var metalM = M({ color: 0xd8dee6, emissive: 0x6a5a50, emissiveIntensity: .35, metalness: .9, roughness: .15 });
      var crustM = M({ color: 0xe6e1d8, roughness: .95, map: rep2(H.texConcrete(), 2, 2) });
      var hoodM = M({ color: 0x9aa3ab, map: rep2(H.texBrushed("hood", "#9aa3ab", "rgba(255,255,255,.2)"), 2, 2), metalness: .6, roughness: .4 });

      /* ================= Цех: колонналар, кран жолы, еден ================= */
      var hall = K.grp(0, 0, 0);
      [-12.6, -10.8, -7.2, -3.6, 0, 3.6, 7.2, 10.8, 12.6].forEach(function (hx) { [-4.2, 4.2].forEach(function (z) { if (z > 0 && (hx === -3.6 || hx === 0)) return; K.box(.35, 6.4, .35, mt.blue, hx, 3.2, z, hall); K.box(.6, .25, .6, mt.conc, hx, .12, z, hall); }); });
      [-4.2, 4.2].forEach(function (z) { K.box(27, .3, .3, mt.blue, 0, 6.0, z, hall); K.box(27, .08, .12, mt.steel, 0, 6.2, z, hall); });
      K.box(27, .06, 8.6, M({ color: 0x6a6660, roughness: .9, map: rep2(H.texConcrete(), 8, 3) }), 0, .03, 0, hall);
      K.shadow(hall); K.info(hall, "Электролиз цехы", "Ұзындығы жүздеген метр болатын ғимаратта жүздеген ванна қатар тұрады. Бұл жерде тек бір бөлігі көрсетілген.");

      /* ================= Ванналар ================= */
      var cutObs = [], fullObs = [], feeders = [], anodesMain = [];
      function cell(cx, main) {
        var g = K.grp(cx, 0, 0);
        var hw = CW / 2, hl = CL / 2, th = .1;
        /* болат қаптама (басты ваннада алдыңғы жартысы ғана — ext режимінде) */
        function shellPart(z0, z1, par) {
          var L = z1 - z0, zc = (z0 + z1) / 2;
          K.box(CW, th, L, mt.shell, 0, Y.sh0 + th / 2, zc, par);
          [-hw + th / 2, hw - th / 2].forEach(function (x) { K.box(th, Y.sh1 - Y.sh0, L, mt.shell, x, (Y.sh0 + Y.sh1) / 2, zc, par); });
          /* қабырға қаттылық қабырғалары (cradles) */
          for (var zz = z0 + .3; zz < z1; zz += .6) [-hw - .06, hw + .06].forEach(function (x) { K.box(.12, Y.sh1 - Y.sh0 + .05, .1, mt.shell, x, (Y.sh0 + Y.sh1) / 2, zz, par); });
        }
        if (main) {
          var back = K.grp(0, 0, 0, g), front = K.grp(0, 0, 0, g);
          shellPart(-hl, 0, back); K.box(CW, Y.sh1 - Y.sh0, th, mt.shell, 0, (Y.sh0 + Y.sh1) / 2, -hl + th / 2, back);
          shellPart(0, hl, front); K.box(CW, Y.sh1 - Y.sh0, th, mt.shell, 0, (Y.sh0 + Y.sh1) / 2, hl - th / 2, front);
          K.box(CW - .02, 1.5, CL / 2, hoodM, 0, Y.sh1 + .75, hl / 2, front);
          fullObs.push(front);
          /* ішкі қабаттар (артқы жартысы, кесінді беті z=0) */
          var inW = CW - 2 * th;
          K.box(inW, Y.cat0 - Y.sh0 - th, hl - th, refr, 0, (Y.sh0 + th + Y.cat0) / 2, -hl / 2 + th / 2, back);
          [-1, 1].forEach(function (sx) { K.box(.12, Y.al1 - Y.cat0 + .1, hl - th, carbon, sx * (inW / 2 - .06), (Y.cat0 + Y.al1 + .1) / 2, -hl / 2 + th / 2, back); });
          for (var cb = 0; cb < 5; cb++) { var bz = -hl + th + .05 + cb * (hl - th - .1) / 5; K.box(inW - .24, Y.cat1 - Y.cat0, (hl - th - .1) / 5 - .03, carbon, 0, (Y.cat0 + Y.cat1) / 2, bz + (hl - th - .1) / 10, back); K.box(CW + .5, .09, .1, mt.steel, 0, Y.cat0 + .07, bz + (hl - th - .1) / 10, back); }
          var pool = K.box(inW - .24, Y.al1 - Y.cat1, hl - th, metalM, 0, (Y.cat1 + Y.al1) / 2, -hl / 2 + th / 2, back);
          var bath = K.box(inW - .24, Y.bath1 - Y.al1, hl - th, bathM, 0, (Y.al1 + Y.bath1) / 2, -hl / 2 + th / 2, back);
          var crust = K.box(inW - .24, Y.crust1 - Y.bath1, hl - th, crustM, 0, (Y.bath1 + Y.crust1) / 2, -hl / 2 + th / 2, back);
          K.info(pool, "Сұйық алюминий", "Түбінде жиналған сұйық алюминий (≈2,3 г/мл). Оның үстіндегі балқымадан ауыр. Мұнда катодтық реакция жүреді: Al³⁺ + 3e⁻ → Al.");
          K.info(bath, "Криолит балқымасы", "Балқыған криолит (Na₃AlF₆) + еріген глинозем, 940–980 °C. Анодтар осы балқымаға батырылған.");
          K.info(crust, "Қабық", "Балқыманың беті қатып, үстіне глинозем себілген қабық түзеді — жылуды сақтайды.");
          var glow = new T.PointLight(0xff7a30, 3, 4, 1); glow.position.set(0, 1.4, .5); g.add(glow);
          cutObs.push(glow);
        } else {
          shellPart(-hl, hl, g); [-hl + th / 2, hl - th / 2].forEach(function (z) { K.box(CW, Y.sh1 - Y.sh0, th, mt.shell, 0, (Y.sh0 + Y.sh1) / 2, z, g); });
          K.box(CW - .02, .12, CL - .02, crustM, 0, Y.sh1 - .1, 0, g);
          /* қақпақтар (газ жинағыш) */
          [-1, 1].forEach(function (sx) { var hd = K.box(CW / 2, .05, CL, hoodM, sx * CW / 4, Y.sh1 + .55, 0, g); hd.rotation.z = -sx * .55; });
        }
        /* анодтар: 2 қатар × 8 */
        var anodeG = K.grp(0, 0, 0, g);
        for (var ai = 0; ai < 8; ai++) [-1, 1].forEach(function (sx) {
          var az = -2.2 + ai * .63; if (main && az > -.1) return;
          var an = K.box(.95, Y.an1 - Y.an0, .55, anodeM, sx * .55, (Y.an0 + Y.an1) / 2, az, anodeG);
          var rod = K.box(.07, Y.beam - Y.an1, .07, alM, sx * .55, (Y.an1 + Y.beam) / 2, az, anodeG);
          [-.25, .25].forEach(function (dx) { K.cyl(.05, .05, .14, mt.steel, sx * .55 + dx, Y.an1 + .07, az, 10, anodeG); });
          K.box(.5, .05, .05, mt.steel, sx * .55, Y.an1 + .16, az, anodeG);
          if (main) anodesMain.push(an);
          K.info(an, "Күйдірілген анод", "Кокс пен пектен престеліп, пеште күйдірілген көміртек блок. Астыңғы беті балқымаға батып тұрады: 2O²⁻ + C → CO₂ + 4e⁻. Біртіндеп таусылады, сондықтан ауыстырылып отырады.");
        });
        /* анод арқалығы және қаңқа */
        [-1, 1].forEach(function (sx) { K.box(.16, .28, CL - .2, busM, sx * .2, Y.beam + .14, 0, g); });
        [-hl + .2, hl - .2].forEach(function (z) { K.box(.25, Y.beam + .9 - Y.sh1, .25, mt.blue, 0, (Y.sh1 + Y.beam + .9) / 2, z, g); });
        K.box(.25, .25, CL, mt.blue, 0, Y.beam + .9, 0, g);
        /* нүктелік қоректендіргіштер: бункер + плунжер */
        [-1.6, .2].forEach(function (fz) {
          if (main && fz > 0) fz = -.5;
          var hp = K.cyl(.26, .08, .55, M({ color: 0xc9ccd0, metalness: .5, roughness: .4 }), 0, Y.beam + .45, fz, 16, g);
          var pl = K.cyl(.035, .035, 1.2, mt.steel, 0, Y.bath1 + .9, fz, 8, g);
          var tub = K.cyl(.025, .025, .9, M({ color: 0xc9ccd0 }), .14, Y.bath1 + .9, fz, 8, g);
          feeders.push({ p: pl, y0: pl.position.y, x: cx, z: fz, t0: rnd(cx * 3 + fz) * 20, main: main });
          K.info(hp, "Нүктелік қоректендіргіш", "Бункерден мөлшерленген глинозем порциясы түседі. Алдымен плунжер қабықты тесіп, тесік ашады.");
        });
        /* шиналар (ұзын қабырғалар бойымен) */
        [-1, 1].forEach(function (sz) { K.box(3.6, .1, .35, busM, 1.8, .45, sz * (hl + .35), g); var rs = K.box(.3, Y.beam - .45, .12, busM, 1.6, (Y.beam + .45) / 2, sz * (hl + .35), g); });
        K.shadow(g);
        if (!main) K.info(g, "Электролиз ваннасы", "Барлық ванналар бір-бірімен тізбектей жалғанған: бір ваннаның катоды келесі ваннаның анодына шина арқылы қосылады.");
        return g;
      }
      CELLS.forEach(function (cx) { cell(cx, cx === MX); });

      /* ================= Ток: түзеткіш және шина ================= */
      var rect = K.grp(-15.5, 0, 0);
      K.box(2.2, 2.6, 3.2, M({ color: 0x5b7a99, metalness: .4, roughness: .5 }), 0, 1.3, 0, rect);
      for (var rf = 0; rf < 10; rf++) K.box(.04, 1.8, 2.6, mt.dark, -1.15 - rf * .0, 1.2, 0, rect).position.x = -1.15 - (rf % 2) * .06;
      K.box(.6, .6, .6, mt.yel, 0, 2.9, 0, rect);
      K.info(K.shadow(rect), "Түзеткіш станция", "Трансформатор мен түзеткіштер желідегі айнымалы токты тұрақты токқа айналдырады. Ток күші — 100–300 кА.");
      K.pipe([[-14.4, .45, 2.95], [-11, .45, 2.95], [-10.5, .45, 2.95]], .12, busM, "cur", null, 1.4);
      K.pipe([[-14.4, .45, -2.95], [-11, .45, -2.95], [-10.5, .45, -2.95]], .12, busM, "cur", null, 1.4);
      CELLS.forEach(function (cx, i) { if (i === CELLS.length - 1) return; [-1, 1].forEach(function (sz) { K.pipe([[cx + .3, .45, sz * 2.95], [cx + 3.3, .45, sz * 2.95]], .06, busM, "cur", null, 1.4); }); });

      /* ================= Глинозем: силос → құбыр → бункерлер ================= */
      var silo = K.grp(-14.5, 0, -6);
      K.cyl(1.4, 1.4, 5, M({ color: 0xd9dcdf, map: rep2(H.texBrushed("silo", "#d6d9dc", "rgba(255,255,255,.3)"), 4, 2), metalness: .4, roughness: .45 }), 0, 3.6, 0, 40, silo);
      K.cyl(1.4, .25, 1.3, M({ color: 0xd9dcdf, metalness: .4, roughness: .45 }), 0, .45, 0, 40, silo);
      [[-1, -1], [1, -1], [-1, 1], [1, 1]].forEach(function (q) { K.box(.15, 1.6, .15, mt.blue, q[0], .8, q[1], silo); });
      var dome = new T.Mesh(new T.SphereGeometry(1.4, 32, 10, 0, Math.PI * 2, 0, Math.PI / 2), mt.white); dome.position.y = 6.1; silo.add(dome);
      K.info(K.shadow(silo), "Глинозем силосы", "Павлодар глинозем зауытынан келген Al₂O₃ ұнтағы осында сақталады.");
      K.pipe([[-14.5, .5, -6], [-14.5, 6.6, -6], [-13, 6.6, -3.4], [10, 6.6, -3.4]], .09, M({ color: 0xc9ccd0, metalness: .5, roughness: .4 }), "alu");
      CELLS.forEach(function (cx) { K.pipe([[cx, 6.6, -3.4], [cx, 4.1, -1.6], [cx, Y.beam + .75, -1.6]], .05, M({ color: 0xc9ccd0, metalness: .5, roughness: .4 }), "alu", null, .7); });

      /* ================= Газ: жинағыш → магистраль → скруббер ================= */
      var gasM = M({ color: 0x8a8f94, metalness: .5, roughness: .5 });
      CELLS.forEach(function (cx) { if (cx === MX) return; K.pipe([[cx, Y.sh1 + 1.0, -1.2], [cx, 4.0, -2.2], [cx, 4.0, -3.0]], .14, gasM, "gas"); });
      K.pipe([[-11, 4.0, -3.0], [12, 4.0, -3.0], [14.5, 4.0, -6], [14.5, 3.0, -6]], .3, gasM, "gas");
      var scr = K.grp(14.5, 0, -6);
      K.cyl(1.2, 1.2, 3.6, gasM, 0, 2.6, 0, 32, scr); K.cyl(1.2, .4, 1, gasM, 0, .5, 0, 32, scr); K.cyl(.35, .4, 4, M({ color: 0x8b8580, roughness: .9 }), 1.8, 4.6, 0, 20, scr);
      K.info(K.shadow(scr), "Құрғақ скруббер", "Ванналардан жиналған газдағы фторидтер (HF) глинозем бетіне сіңеді. Сол глинозем кейін ваннаға қайта беріледі — фтор жоғалмайды.");
      K.smoke(16.3, 6.8, -6, { n: 22, op: .45, h: 4.5, size: 1, col: 0xbfbfbf });

      /* ================= Анод алмастырғыш кран ================= */
      var crane = K.grp(0, 0, 0);
      K.box(.45, .45, 8.8, M({ color: 0xe5ad28, metalness: .4, roughness: .45 }), 0, 6.45, 0, crane);
      var trol = K.grp(0, 6.0, 0, crane); K.box(1.0, .5, 1.0, mt.dark, 0, 0, 0, trol); K.box(.7, .6, .7, mt.glass, .7, -.35, 0, trol);
      var tele = K.box(.16, 2.0, .16, mt.steel, 0, -1.25, 0, trol); var grab = K.box(.5, .18, .3, mt.yel, 0, -2.3, 0, trol);
      K.info(K.shadow(crane), "Анод алмастырғыш кран", "Цехтың бойымен жүріп, қабықты бұзады, ескі анодты алып, жаңасын салады, глинозем себеді. Ішінде оператор отырады.");
      K.worker(function (t) { return [.7 + crane.position.x, 5.05, 0, Math.PI / 2]; }, 0x2f6db5, { title: "Кран операторы", text: "Анод алмастырғыш кранды басқарады." });
      var crT = 0;
      K.frame(function (dt, t) { crT += dt; var u = (Math.sin(crT * .07) * .5 + .5); crane.position.x = -9 + u * 18; var dip = Math.max(0, Math.sin(crT * .45)); tele.position.y = -1.25 - dip * .6; grab.position.y = -2.3 - dip * .6; });

      /* ================= Вакуум-ковш және тасымалдағыш ================= */
      var cru = K.grp(MX + 2.0, 0, 3.7);
      K.box(1.6, .35, 1.2, mt.dark, 0, .25, 0, cru);
      K.cyl(.55, .48, .9, M({ color: 0x5a5550, metalness: .5, roughness: .6 }), 0, .9, 0, 24, cru); K.cyl(.58, .58, .1, mt.steel, 0, 1.38, 0, 24, cru);
      var siph = K.pipe([[MX + 1.9, 1.4, 3.5], [MX + 1.6, 2.0, 2.6], [MX + .7, 2.0, 1.0], [MX + .5, .85, -.08]], .05, mt.steel, "al", null, .6);
      K.info(K.shadow(cru), "Вакуум-ковш", "Ковштың ішіндегі ауаны сорады — сұйық алюминий сифон құбырымен ковшқа көтеріледі. Әр ваннадан 1–3 күнде бір рет алынады.");
      K.worker(function (t) { return [MX + 3.1, 0, 3.2 + .2 * Math.sin(t * .4), -Math.PI / 2, 1]; }, 0, { heat: 1, title: "Электролизші", text: "Ваннаны бақылайды: температураны өлшейді, алюминийді сорады, қабықты тексереді. Жылу шағылыстыратын киім мен бет қалқаны киеді." });
      K.worker(function (t) { var u = .5 + .5 * Math.sin(t * .2); return [-11 + u * 22, 0, 3.7]; }, 0xe86a1c);
      var ingots = K.grp(6, 0, 6.2); for (var ig = 0; ig < 12; ig++) { var b = K.box(.6, .18, .25, alM, (ig % 3) * .65, .1 + Math.floor(ig / 6) * .2, (Math.floor(ig / 3) % 2) * .3, ingots); } K.info(ingots, "Алюминий құймалары", "Таза алюминий құю цехында чушкаға құйылады.");

      /* ================= Ванна ішіндегі CO₂ көпіршіктері ================= */
      var BN = 160, bub = H.pts(BN, .08, ctx.glow, true); bub.userData.keep = 1; s.add(bub); var BD = []; for (var bi = 0; bi < BN; bi++) BD.push({ k: rnd(bi * 2.3), x: (rnd(bi + 4) < .5 ? -1 : 1) * (.55 + (rnd(bi + 9) - .5) * .95), z: -2.4 + rnd(bi + 13) * 2.25 });
      var bc = bub.geometry.attributes.color.array; for (var q = 0; q < BN; q++) { bc[q * 3] = .85; bc[q * 3 + 1] = .9; bc[q * 3 + 2] = 1; } bub.geometry.attributes.color.needsUpdate = true;
      K.vis([bub], "real xray bp");
      K.frame(function (dt) { if (!bub.visible) return; var p = bub.geometry.attributes.position.array; for (var i = 0; i < BN; i++) { var d = BD[i]; d.k += dt * .55; if (d.k > 1) d.k -= 1; var edge = d.x > 0 ? 1 : -1; var xx = d.k < .5 ? d.x : edge * (.55 + .48 + (d.k - .5) * .1); p[i * 3] = MX + xx; p[i * 3 + 1] = Y.an0 - .01 + d.k * (Y.bath1 - Y.an0 + .05); p[i * 3 + 2] = d.z; } bub.geometry.attributes.position.needsUpdate = true; });
      /* қоректендіргіш плунжерлері + глинозем бұрқылы */
      var DUST = 50, dust = H.pts(DUST, .12, ctx.glow, false); dust.material.opacity = .5; dust.userData.keep = 1; s.add(dust); var DD = []; for (var di = 0; di < DUST; di++) DD.push({ a: rnd(di) * 6.28, r: rnd(di + 3) * .3, k: 1 });
      K.vis([dust], "real ext");
      K.frame(function (dt, t) {
        feeders.forEach(function (f) { var ph = ((t + f.t0) % 9) / 9, dn = ph < .06 ? ph / .06 : ph < .12 ? 1 - (ph - .06) / .06 : 0; f.p.position.y = f.y0 - dn * .45; });
        var fm = feeders.filter(function (f) { return f.main; })[0]; if (!fm || !dust.visible) return; var ph2 = ((t + fm.t0) % 9) / 9;
        var p = dust.geometry.attributes.position.array, c = dust.geometry.attributes.color.array; for (var i = 0; i < DUST; i++) { var d = DD[i]; var k = ph2 < .25 ? ph2 / .25 : 1; p[i * 3] = MX + Math.cos(d.a) * d.r * (.3 + k); p[i * 3 + 1] = Y.crust1 + .05 + k * .35 * (1 - d.r); p[i * 3 + 2] = fm.z + Math.sin(d.a) * d.r * (.3 + k); var g = ph2 < .25 ? .8 * (1 - k * .7) : 0; c[i * 3] = c[i * 3 + 1] = c[i * 3 + 2] = g; } dust.geometry.attributes.position.needsUpdate = true; dust.geometry.attributes.color.needsUpdate = true;
      });
      /* Рентген */
      var ht = K.heatTex([[0, "#ff3b30"], [.5, "#ffd60a"], [1, "#3d7bff"]]);
      var heat = new T.Mesh(new T.BoxGeometry(CW - .3, Y.crust1 - Y.cat0, CL / 2 - .2), new T.MeshBasicMaterial({ map: ht, transparent: true, opacity: .35, depthWrite: false })); heat.position.set(MX, (Y.cat0 + Y.crust1) / 2, -CL / 4); heat.userData.keep = 1; s.add(heat); K.vis([heat], "xray");
      K.xtag("940–980 °C", [MX + 2.4, 1.1, .3], "#ffb070");
      K.cutPair(cutObs, fullObs);
      return K.done();
    }
  };
  try { (window.X3LIST || []).forEach(function (l) { if (l[0] === "al") { l[1] = "Алюминий электролизі"; l[2] = "Глинозем + криолит → алюминий"; } }); } catch (e) {}
  X.al.v2 = 1;
  if (window.X3INNER) window.X3INNER("al", { name: "Электролиз ваннасы", steps: [2, 3, 4, 5, 6, 8], c: [-1.8, 1, 0], r: 3, by: [0, 6] });
  setTimeout(function () { var c = window.X3CUR; if (c && c.key === "al" && !c.v2 && c.box && c.box.isConnected && typeof window.chbRR === "function") window.chbRR(); }, 0);
})();
