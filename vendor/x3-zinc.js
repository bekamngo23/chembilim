/* chembilim · 3D түсіндірме: «Мырыш электролизі» (V202, нөлден жаңа, X3K + X3PROC)
   Күйдіру — шаймалау — электролиз: концентрат қоймасы → қайнау қабатты пеш (кесінді) → SO₂ → қышқыл цехы; огарок →
   шаймалау резервуарлары (араластырғыштар) → қойылтқыш (қырғыш) → тазарту (мырыш ұнтағы) → электролиз цехы (бір ванна кесінді:
   алюминий катодтар, анодтар, электролит, O₂ көпіршіктері) → катодтан сыдыру → индукциялық пеш → құймалар.
   Дереккөз: Wikipedia «Zinc smelting». */
(function () {
  var X = window.X3D, H = window.X3H; if (!X || !H || !window.THREE || !window.X3K) return;
  var old = X.zinc || {};
  function fr(lead, rows) { return lead + '<span class="x3-fr">' + rows.map(function (r) { return "<i>" + r[0] + "</i><b>" + r[1] + "</b>"; }).join("") + "</span>"; }
  var EX = 6.0;
  var jr = old.journey ? JSON.parse(JSON.stringify(old.journey)) : null;
  if (jr) jr.path = [[-15, 1.0, 2.6], [-13, 2, 0], [-11, 2.6, 0], [-11, 5.2, 0], [-9, 3.0, 0], [-7.4, 1.6, 0], [-5.6, 1.4, 0], [-4.4, 1.2, 0], [-3.2, 1.2, 0], [-1.6, 1.0, 0], [0, 1.2, 0], [1.4, 1.2, 0], [3.0, 1.0, 0], [EX - .5, .9, 1.4], [EX - .3, .9, 1.4], [EX, .9, 1.4], [EX + .2, .9, 1.4], [EX + 2.4, 1.0, 3.4], [12, 1.2, 2]];

  X.zinc = {
    q: "Мырыш электролизі", theme: "warm", bg: ["#2a2b2c", "#08090a"], fov: 34, exposure: 1.0, dmin: 1.4, dmax: 64,
    mode0: "ext", free: { az: .28, el: .17, d: 34, tg: [-1.5, 3.4, 0], bx: [-20, 18], bz: [-10, 10], by: [0, 12] },
    kz: old.kz, micro: old.micro, journey: jr,
    tags: [
      { p: [-15, 1.0, 2.6], t: "Мырыш концентраты", u: "ZnS (сфалерит)", c: "#8a8070" },
      { p: [-11, 3.0, 0], t: "Қайнау қабатты пеш", u: "≈1000 °C · 2ZnS + 3O₂ → 2ZnO + 2SO₂", c: "#ff8a30" },
      { p: [-11, 7.2, -3], t: "SO₂ → қышқыл цехы", u: "H₂SO₄", c: "#f0f080" },
      { p: [-6.5, 1.6, 0], t: "Шаймалау", u: "ZnO + H₂SO₄ → ZnSO₄ + H₂O", c: "#7ec8f0" },
      { p: [-3.0, .9, 0], t: "Қойылтқыш", u: "қатты қалдық шөгеді", c: "#9aa0a6" },
      { p: [0, 1.6, 0], t: "Тазарту", u: "Zn ұнтағы: Cu, Cd, Co, Ni алынады", c: "#c8c8c8" },
      { p: [EX, 1.0, .4], t: "Электролиз ваннасы", u: "ZnSO₄ + H₂SO₄ · 30–35 °C", c: "#7ec8f0" },
      { p: [EX - .5, 1.3, 1.5], t: "Алюминий катод", u: "Zn²⁺ + 2e⁻ → Zn", c: "#d0d6dc" },
      { p: [EX + .5, 1.3, 1.5], t: "Анод", u: "2H₂O → O₂ + 4H⁺ + 4e⁻", c: "#7a7a7a" },
      { p: [EX + 4.4, 1.2, 3.4], t: "Индукциялық пеш", u: "катод мырышы балқиды", c: "#ffb050" },
      { p: [EX + 7, .5, 3.4], t: "Мырыш құймалары", u: "", c: "#c8ccd0" }
    ],
    steps: [
      { t: "Концентрат", d: fr("Шикізат — байытылған мырыш кенінің концентраты.", [["Минерал", "сфалерит ZnS"], ["Қазақстанда", "Шығыс Қазақстанның полиметалл кендері"], ["Тізбек", "күйдіру → шаймалау → тазарту → электролиз"]]), cam: [-.45, .25, 12], tg: [-13, 1.5, 1], hl: [[-15, 2.6, 1.8]], fl: ["conc"] },
      { t: "Күйдіру", d: fr("Концентрат ыстық ауа үрленетін «қайнау қабатты» пеште күйдіріледі.", [["Реакция", "2ZnS + 3O₂ → 2ZnO + 2SO₂"], ["Температура", "қайнау қабатты пеште орташа ≈1000 °C"], ["Өнім", "огарок: ≈90 % мырыш ZnO-ға, ≈10 % мырыш ферритіне айналады"], ["SO₂", "күкірт қышқылы цехына"]]), cam: [-.1, .2, 11], tg: [-11, 2.6, 0], band: [[.8, 4.0, 0xff8a30, -11, 0, 1.6]], fl: ["so2", "air"] },
      { t: "Шаймалау", d: fr("Огарок күкірт қышқылы ерітіндісінде ерітіледі.", [["Реакция", "ZnO + H₂SO₄ → ZnSO₄ + H₂O"], ["Екі саты", "алдымен бейтарап, сосын күшті қышқыл — ферриттегі мырыш та ериді"], ["Темір", "гетит, ярозит не гематит түрінде бөлінеді"]]), cam: [.0, .25, 10], tg: [-6.5, 1.2, 0], hl: [[-7.4, 0, 1.0], [-5.6, 0, 1.0]], fl: ["sol"] },
      { t: "Қойылтқыш", d: fr("Ерітінді үлкен дөңгелек резервуарда тұндырылады.", [["Не болады", "ерімеген қалдық түбіне шөгеді, қырғыш ортаға жинайды"], ["Қалдық", "құрамында қорғасын мен күміс — бөлек сатылады"], ["Ерітінді", "мөлдір ZnSO₄ ерітіндісі әрі қарай"]]), cam: [.05, .35, 9], tg: [-3, .8, 0], hl: [[-3, 0, 2.0]], fl: ["sol"] },
      { t: "Ерітіндіні тазарту", d: fr("Ерітіндідегі басқа металдар мырыш ұнтағымен ығыстырылады (цементация).", [["Реакциялар", "Zn + Cu²⁺ → Zn²⁺ + Cu; Zn + Cd²⁺ → Zn²⁺ + Cd"], ["Тағы", "кобальт пен никель де алынады"], ["Неге", "қоспалар қалса, катодта мырыштың орнына сутек бөлінеді"], ["Шарт", "40–85 °C; қоспалар < 0,05 мг/л"]]), cam: [.1, .25, 9], tg: [0, 1.2, 0], hl: [[0, 0, 1.3]], fl: ["sol"] },
      { t: "Электролиз", d: fr("Таза ерітінді жүздеген ваннаға құйылады; ваннада алюминий катодтар мен анодтар кезектесіп тұр.", [["Электролит", "ZnSO₄ + H₂SO₄ (≈10 % қышқыл)"], ["Температура", "30–35 °C"], ["Ток тығыздығы", "270–325 А/м²"]]), cam: [.15, .25, 8], tg: [EX, 1, 1], band: [[.15, 1.6, 0x7ec8f0, EX, .6, 1.2]], fl: ["el"] },
      { t: "Катод пен анод", d: fr("Ток өткенде мырыш катодқа қонады, анодта оттек бөлінеді.", [["Катодта", "Zn²⁺ + 2e⁻ → Zn"], ["Анодта", "2H₂O → O₂↑ + 4H⁺ + 4e⁻"], ["Жалпы", "2ZnSO₄ + 2H₂O → 2Zn + O₂ + 2H₂SO₄"], ["Қышқыл", "қайта түзіліп, шаймалауға оралады"]]), cam: [.08, .12, 5.5], tg: [EX, 1.0, 1.5], band: [[.3, 1.6, 0xd0d6dc, EX, .6, 1.2]], fl: ["el"] },
      { t: "Сыдыру және балқыту", d: fr("Әр 24–48 сағатта катодтар шығарылып, мырыш табақтары сыдырылады.", [["Сыдыру", "мырыш алюминий табақтан механикалық түрде ажыратылады"], ["Балқыту", "индукциялық пеште, құймаларға құйылады"], ["Энергия", "≈3900 кВт·сағ / 1 т мырыш (оның ≈⅓-і электролиз)"]]), cam: [.35, .25, 11], tg: [EX + 4.6, 1.2, 3], hl: [[EX + 4.4, 3.4, 1.2], [EX + 7, 3.4, 1.4]], fl: ["zn"] }
    ],
    labels: [
      { p: [-15, 1.0, 2.6], t: "Концентрат", u: "ZnS", o: [-40, -40], s: [0] },
      { p: [-11, 2.0, .4], t: "Қайнау қабаты", u: "ауа астынан үрленеді", o: [-80, -20], s: [1] },
      { p: [-11, .9, .4], t: "Тор (ауа таратқыш)", u: "", o: [70, 30], s: [1] },
      { p: [-7.4, 1.6, 0], t: "Бейтарап шаймалау", u: "", o: [-60, -40], s: [2] },
      { p: [-5.6, 1.6, 0], t: "Қышқыл шаймалау", u: "", o: [60, -40], s: [2] },
      { p: [-3.0, .9, 0], t: "Қырғыш", u: "айналады", o: [60, -30], s: [3] },
      { p: [0, 1.6, 0], t: "Мырыш ұнтағы", u: "цементация", o: [60, -30], s: [4] },
      { p: [EX, .9, 1.5], t: "Электролит", u: "ZnSO₄ + H₂SO₄", o: [70, 30], s: [5] },
      { p: [EX - .5, 1.3, 1.5], t: "Катод (Al)", u: "Zn қонады", o: [-80, -30], s: [5, 6] },
      { p: [EX + .5, 1.3, 1.5], t: "Анод", u: "O₂ ↑", o: [80, -30], s: [5, 6] },
      { p: [EX + 2.6, 1.6, 3.4], t: "Сыдыру машинасы", u: "", o: [-60, -40], s: [7] },
      { p: [EX + 4.4, 1.2, 3.4], t: "Индукциялық пеш", u: "", o: [60, -30], s: [7] },
      { p: [EX + 7, .5, 3.4], t: "Құймалар", u: "", o: [60, 20], s: [7] }
    ],
    build: function (ctx) {
      var S = X.zinc, K = window.X3K(ctx, S, { mood: "dawn", pad: [40, 18, -1, -1], scol: { conc: 0x9a9080, so2: 0xf0f080, air: 0xeaf6ff, sol: 0x7ec8f0, el: 0x6ad0e0, zn: 0xc8ccd0 }, shadow: [-20, 20, 14, -12] });
      var T = K.T, s = K.s, M = K.M, rep2 = K.rep2, rnd = K.rnd, mt = K.m, P0 = K.P0, PL = K.PL;
      var cutObs = [], fullObs = [];
      var vesM = M({ color: 0xc9cdd1, map: rep2(H.texBrushed("zv", "#c9cdd1", "rgba(255,255,255,.25)"), 4, 3), metalness: .6, roughness: .4 });
      var pile = new T.Mesh(new T.ConeGeometry(1.8, 1.5, 22, 2), M({ color: 0x8a8070, roughness: .95, map: rep2(H.texConcrete(), 2, 2) })); pile.position.set(-15, .75, 2.6); s.add(K.shadow(pile)); K.info(pile, "Мырыш концентраты", "Байытылған кен: негізінен сфалерит (ZnS).");
      K.pipe([[-13.8, .5, 2.0], [-12.6, 1.4, .6], [-12.3, 2.4, .3]], .12, mt.steel, "conc", null, .5);
      /* ===== Қайнау қабатты пеш (кесінді) ===== */
      var fb = K.grp(-11, 0, 0);
      K.cyl(1.7, 1.8, .4, mt.conc, 0, .2, 0, 40, fb);
      var shF = K.cyl(1.5, 1.5, 4.0, K.m.shell, 0, 2.4, 0, 40, fb); fullObs.push(shF);
      var shC = new T.Mesh(new T.CylinderGeometry(1.5, 1.5, 4.0, 40, 1, true, P0, PL), K.m.shell); shC.position.y = 2.4; fb.add(shC); cutObs.push(shC);
      var lin = new T.Mesh(new T.CylinderGeometry(1.3, 1.3, 3.9, 40, 1, true, P0, PL), M({ color: 0xffffff, map: rep2(H.texBrick(), 6, 4), roughness: .9, side: T.DoubleSide })); lin.position.y = 2.4; lin.userData.thin = 1; fb.add(lin); cutObs.push(lin);
      var grid = new T.Mesh(new T.CylinderGeometry(1.28, 1.28, .08, 40, 1, false, P0, PL), mt.steel); grid.position.y = .9; fb.add(grid); cutObs.push(grid);
      var bedM = M({ color: 0xff9a40, emissive: 0xff5a10, emissiveIntensity: 1.0, roughness: .8, map: rep2(H.texConcrete(), 2, 1) });
      var bed = new T.Mesh(new T.CylinderGeometry(1.27, 1.27, 1.0, 40, 1, false, P0, PL), bedM); bed.position.y = 1.45; fb.add(bed); cutObs.push(bed);
      K.info(bed, "Қайнау қабаты", "Астынан үрленген ауа ұнтақты «қайнатып» тұрады — әр түйіршік ауамен жақсы жанасады: 2ZnS + 3O₂ → 2ZnO + 2SO₂.");
      var dm = new T.Mesh(new T.SphereGeometry(1.5, 32, 10, 0, Math.PI * 2, 0, Math.PI / 2), K.m.shell); dm.scale.y = .4; dm.position.y = 4.4; fb.add(dm);
      var fbL = new T.PointLight(0xff7a30, 2.4, 4, 1); fbL.position.set(0, 1.8, .8); fb.add(fbL); cutObs.push(fbL);
      K.info(K.shadow(fb), "Қайнау қабатты пеш", "Мырыш концентраты ≈1000 °C-та күйдіріліп, мырыш оксидіне (огарокқа) айналады.");
      /* қайнаған бөлшектер */
      var PN = 160, prt = H.pts(PN, .07, ctx.glow, true); prt.userData.keep = 1; s.add(prt); var PD = []; for (var i = 0; i < PN; i++) PD.push({ k: rnd(i * 2.1), a: P0 + rnd(i + 3) * PL, r: rnd(i + 7) * 1.2, p: rnd(i + 11) * 6.28 });
      var pc = prt.geometry.attributes.color.array; for (var q = 0; q < PN; q++) { pc[q * 3] = 1; pc[q * 3 + 1] = .7; pc[q * 3 + 2] = .35; } prt.geometry.attributes.color.needsUpdate = true;
      K.vis([prt], "real xray bp");
      K.frame(function (dt, t) { if (!prt.visible) return; var pp = prt.geometry.attributes.position.array; for (var i = 0; i < PN; i++) { var d = PD[i]; pp[i * 3] = -11 + d.r * Math.sin(d.a); pp[i * 3 + 1] = 1.0 + .5 + .5 * Math.sin(t * 3 + d.p) * .8 + d.k * .3; pp[i * 3 + 2] = d.r * Math.cos(d.a); } prt.geometry.attributes.position.needsUpdate = true; });
      var bl = K.grp(-13.2, 0, -1.6); K.box(.9, .8, .8, M({ color: 0x3f6fa8, metalness: .4 }), 0, .4, 0, bl); K.info(bl, "Ауа үрлеуіш", "Пештің астына ауа айдайды.");
      K.pipe([[-12.8, .5, -1.4], [-11.6, .5, -1.1], [-11.2, .6, -.6]], .1, mt.steel, "air");
      K.pipe([[-11, 4.8, 0], [-11, 7.2, 0], [-11, 7.2, -3], [-11, 3.0, -3]], .25, mt.steel, "so2");
      var ap = K.grp(-11, 0, -3.6); K.cyl(.7, .7, 3.0, M({ color: 0xc9b98a, metalness: .3 }), 0, 1.5, 0, 24, ap); K.cyl(.5, .5, 2.4, M({ color: 0xc9b98a, metalness: .3 }), 1.4, 1.2, 0, 24, ap); var zst = K.cyl(.22, .26, 6.4, mt.steel, -1.4, 3.2, 0, 14, ap); K.info(zst, "Мұржа", "Күкірт қышқылы цехынан тазартылған газ шығады.");
      K.smoke(-12.4, 6.5, -3.6, { n: 22, op: .4, h: 4.5, size: .95, col: 0xd6d6d6 });
      K.info(K.shadow(ap), "Күкірт қышқылы цехы", "Күйдіруден шыққан SO₂ күкірт қышқылына айналады — ол шаймалауға жұмсалады.");
      K.pipe([[-9.5, 1.0, 0], [-8.4, 1.0, 0], [-7.8, 1.6, 0]], .1, mt.steel, "sol", null, .5);
      /* ===== Шаймалау резервуарлары ===== */
      var agits = [];
      [-7.4, -5.6].forEach(function (x, i) {
        var g = K.grp(x, 0, 0); var tk = K.cyl(.75, .75, 1.6, M({ color: 0x8a9aa8, metalness: .4, roughness: .45 }), 0, .8, 0, 32, g);
        var ag = K.grp(0, 1.8, 0, g); K.cyl(.03, .03, 1.4, mt.steel, 0, -.6, 0, 8, ag); K.box(.6, .06, .12, mt.dark, 0, -1.3, 0, ag); K.spin(ag, "y", 2.5); K.box(.4, .35, .4, M({ color: 0x3f6fa8 }), 0, 1.85, 0, g);
        K.info(K.shadow(g), i ? "Қышқыл шаймалау" : "Бейтарап шаймалау", "Огарок күкірт қышқылы ерітіндісінде араластырылады: ZnO + H₂SO₄ → ZnSO₄ + H₂O.");
      });
      K.pipe([[-6.7, 1.2, 0], [-6.3, 1.2, 0]], .08, mt.steel, "sol", null, .5); K.pipe([[-4.9, 1.0, 0], [-4.4, 1.0, 0], [-4.2, .9, 0]], .08, mt.steel, "sol", null, .5);
      /* ===== Қойылтқыш ===== */
      var th = K.grp(-3, 0, 0); var thw = K.cyl(1.6, 1.6, .9, mt.conc, 0, .45, 0, 48, th); var thl = K.cyl(1.52, 1.52, .04, M({ color: 0x5a8aa0, transparent: true, opacity: .8, roughness: .05 }), 0, .86, 0, 48, th); thl.userData.keep = 1;
      var rake = K.grp(0, .9, 0, th); K.box(3.0, .12, .12, mt.yel, 0, .15, 0, rake); K.cyl(.12, .12, .5, mt.steel, 0, .3, 0, 12, rake); K.spin(rake, "y", .15);
      K.info(K.shadow(th), "Қойылтқыш", "Ерітінді тынышталып, ерімеген қалдық түбіне шөгеді. Айналмалы қырғыш тұнбаны ортаға жинайды.");
      K.pipe([[-1.4, .7, 0], [-.6, .7, 0]], .08, mt.steel, "sol", null, .5);
      /* ===== Тазарту ===== */
      var pu = K.grp(0, 0, 0); K.cyl(.6, .6, 1.4, M({ color: 0x9aa0a6, metalness: .4 }), 0, .7, 0, 28, pu); var ag2 = K.grp(0, 1.6, 0, pu); K.cyl(.03, .03, 1.2, mt.steel, 0, -.5, 0, 8, ag2); K.box(.5, .06, .1, mt.dark, 0, -1.1, 0, ag2); K.spin(ag2, "y", 3);
      var dust = K.cyl(.25, .1, .5, M({ color: 0xc8ccd0, metalness: .6 }), .9, 1.6, 0, 16, pu); K.info(dust, "Мырыш ұнтағы бункері", "Ерітіндіге мырыш ұнтағы беріледі — ол мыс, кадмий, кобальт, никельді ығыстырады.");
      K.info(K.shadow(pu), "Тазарту ыдысы", "Цементация: Zn + Cu²⁺ → Zn²⁺ + Cu. Қоспалар 0,05 мг/л-ден аз болғанша тазартылады.");
      var press = K.box(1.4, .7, .5, M({ color: 0x5a6670, metalness: .4 }), 1.6, .4, -1.3); s.add(press); K.info(press, "Сүзгі-пресс", "Цементтелген металдар (Cu, Cd) сүзіліп алынады.");
      K.pipe([[.6, .5, 0], [2.6, .5, 0], [3.2, .4, 1.4], [EX - 3.6, .3, 3.0]], .08, mt.steel, "sol", null, .5);
      /* ===== Электролиз цехы ===== */
      var polyM = M({ color: 0x5a6670, roughness: .7, metalness: .1 }), alC = M({ color: 0xd0d6dc, metalness: .9, roughness: .2 }), znC = M({ color: 0xa8b0b8, metalness: .6, roughness: .45 }), anM = M({ color: 0x6a6a6e, metalness: .6, roughness: .5 }), elM = M({ color: 0x7ec8f0, transparent: true, opacity: .45, roughness: .05 });
      var tanks = K.grp(0, 0, 0);
      [EX - 2.4, EX, EX + 2.4].forEach(function (cx, ci) {
        [-1, 1].forEach(function (row) {
          var cz = .6 + row * .9, main = ci === 1 && row === 1, g = K.grp(cx, 0, cz, tanks), L = 1.0, W = 2.0, hgt = 1.4;
          K.box(W, .08, L, polyM, 0, .04, 0, g); K.box(W, hgt, .08, polyM, 0, hgt / 2, -L / 2, g); [-W / 2, W / 2].forEach(function (x) { K.box(.08, hgt, L, polyM, x, hgt / 2, 0, g); });
          if (!main) { K.box(W, hgt, .08, polyM, 0, hgt / 2, L / 2, g); K.box(W - .1, .04, L - .1, elM, 0, hgt - .1, 0, g); }
          else { var fr2 = K.box(W, hgt, .08, polyM, 0, hgt / 2, L / 2, g); fullObs.push(fr2); var el = K.box(W - .16, hgt - .2, L - .16, elM, 0, (hgt - .2) / 2 + .06, 0, g); el.userData.thin = 1; cutObs.push(el); K.info(el, "Электролит", "Тазартылған ZnSO₄ ерітіндісі мен күкірт қышқылы, 30–35 °C."); }
          for (var e = 0; e < 7; e++) { var x = -.75 + e * .25, isC = e % 2 === 1; var pl = K.box(isC ? .03 : .05, 1.0, L - .2, isC ? alC : anM, x, .75, 0, g); if (isC && main) { var zn = K.box(.05, .8, L - .26, znC, x, .65, 0, g); zn.userData.zn = 1; } K.box(.04, .05, L + .15, mt.steel, x, 1.43, 0, g); K.info(pl, isC ? "Алюминий катод" : "Анод", isC ? "Мырыш осы алюминий табаққа қонады: Zn²⁺ + 2e⁻ → Zn. 24–48 сағатта сыдырылады." : "Анодта су ыдырап, оттек бөлінеді: 2H₂O → O₂ + 4H⁺ + 4e⁻."); }
        });
      });
      K.shadow(tanks); K.info(tanks, "Электролиз ваннасы", "Цехта жүздеген ванна болады. Ток тығыздығы 270–325 А/м².");
      /* O₂ көпіршіктері — анодтарда (кесінді ваннада) */
      var BN = 120, bub = H.pts(BN, .06, ctx.glow, true); bub.userData.keep = 1; s.add(bub); var BD = []; for (var bi = 0; bi < BN; bi++) BD.push({ k: rnd(bi * 1.7), e: Math.floor(rnd(bi + 3) * 4), z: (rnd(bi + 6) - .5) * .75 });
      var bcA = bub.geometry.attributes.color.array; for (var q2 = 0; q2 < BN; q2++) { bcA[q2 * 3] = .9; bcA[q2 * 3 + 1] = .95; bcA[q2 * 3 + 2] = 1; } bub.geometry.attributes.color.needsUpdate = true;
      K.vis([bub], "real xray bp");
      K.frame(function (dt) { if (!bub.visible) return; var pp = bub.geometry.attributes.position.array; for (var i = 0; i < BN; i++) { var d = BD[i]; d.k += dt * .5; if (d.k > 1) d.k -= 1; pp[i * 3] = EX - .75 + d.e * .5 + .04; pp[i * 3 + 1] = .3 + d.k * 1.0; pp[i * 3 + 2] = 1.5 + d.z; } bub.geometry.attributes.position.needsUpdate = true; });
      var cr = K.grp(EX, 0, .6); [[-3.6, -2.2], [3.6, -2.2], [-3.6, 2.6], [3.6, 2.6]].forEach(function (q) { K.box(.22, 4.0, .22, mt.blue, q[0], 2.0, q[1], cr); }); [-2.2, 2.6].forEach(function (z) { K.box(7.4, .25, .25, mt.yel, 0, 4.0, z, cr); }); var brg = K.grp(0, 4.2, 0, cr); K.box(.3, .3, 5.0, mt.yel, 0, 0, .2, brg); K.box(1.8, .1, .1, mt.steel, 0, -1.6, .2, brg); K.box(.03, 1.6, .03, mt.dark, 0, -.8, .2, brg);
      K.frame(function (dt, t) { brg.position.x = 3 * Math.sin(t * .11); });
      K.info(K.shadow(cr), "Кран", "Катодтарды ваннадан шығарып, сыдыру машинасына апарады.");
      K.pipe([[EX + 3.6, .3, 1.5], [EX + 3.6, .3, -1.4], [EX - 3.6, .3, -1.4], [-6, .3, -1.4], [-5.6, .5, -.6]], .07, M({ color: 0x5a6670 }), "sol", null, .4);
      /* ===== Сыдыру, балқыту, құю ===== */
      var st = K.grp(EX + 2.6, 0, 3.4); K.box(1.0, 1.4, 1.2, M({ color: 0x6a7a8a, metalness: .5 }), 0, .7, 0, st); var arm = K.box(.06, .8, 1.0, alC, .6, 1.0, 0, st); K.frame(function (dt, t) { arm.position.y = 1.0 + .3 * Math.sin(t * 1.2); });
      K.info(K.shadow(st), "Сыдыру машинасы", "Мырыш табақтарын алюминий катодтан механикалық түрде ажыратады.");
      var ind = K.grp(EX + 4.4, 0, 3.4); K.cyl(.7, .7, 1.2, M({ color: 0x5a5550, metalness: .5 }), 0, .6, 0, 24, ind); var mlt = K.cyl(.6, .6, .05, M({ color: 0xd8dce0, emissive: 0x6a5a50, emissiveIntensity: .5, metalness: .8, roughness: .2 }), 0, 1.2, 0, 24, ind); mlt.userData.keep = 1;
      K.info(K.shadow(ind), "Индукциялық пеш", "Катод мырышы балқытылады (қорытпа үшін басқа металдар қосылуы мүмкін).");
      K.pipe([[EX + 4.4, 1.1, 3.9], [EX + 5.4, .6, 3.9], [EX + 5.8, .5, 3.4]], .05, M({ color: 0xd8dce0, metalness: .8 }), "zn", null, .4);
      var ing = K.grp(EX + 7, 0, 3.4); for (var ig = 0; ig < 16; ig++) K.box(.5, .14, .22, M({ color: 0xa8b0b8, metalness: .8, roughness: .35 }), (ig % 2) * .55, .08 + Math.floor(ig / 4) * .16, (Math.floor(ig / 2) % 2) * .26, ing);
      K.info(ing, "Мырыш құймалары", "Мырыш болатты мырыштауға (тоттан қорғау), жез бен қорытпаларға жұмсалады.");
      K.worker(function (t) { var u = .5 + .5 * Math.sin(t * .2); return [EX - 3 + u * 6, 0, -1.9]; }, 0xe86a1c, { title: "Электролизші", text: "Ванналардағы ток пен ерітіндінің температурасын бақылайды." });
      K.worker(function (t) { return [-9.4, 0, 1.8 + .3 * Math.sin(t * .4), 0, 1]; }, 0x2f6db5);
      K.worker(function (t) { return [EX + 3.4, 0, 4.4, Math.PI, 1]; }, 0, { heat: 1, title: "Балқытушы", text: "Мырыштың құйылуын бақылайды." });
      var ht = K.heatTex([[0, "#ff3b30"], [.5, "#ffd60a"], [1, "#ffffff"]]);
      var hb = new T.Mesh(new T.CylinderGeometry(1.25, 1.25, 1.0, 32, 1, true, P0, PL), new T.MeshBasicMaterial({ map: ht, transparent: true, opacity: .35, side: T.DoubleSide, depthWrite: false })); hb.position.set(-11, 1.45, 0); hb.userData.keep = 1; s.add(hb); K.vis([hb], "xray");
      K.xtag("≈1000 °C", [-9.0, 2.0, .6], "#ffb070"); K.xtag("30–35 °C", [EX + 1.8, 1.2, 2.0], "#7ee0f0");
      K.cutPair(cutObs, fullObs);
      return K.done();
    }
  };
  try { (window.X3LIST || []).forEach(function (l) { if (l[0] === "zinc") { l[1] = "Мырыш электролизі"; l[2] = "Күйдіру → шаймалау → тазарту → электролиз"; } }); } catch (e) {}
  X.zinc.v2 = 1;
  /* «Негізгі ақпарат»: сайттың алдыңғы нұсқасындағы (V188) мәтін мен жазулар, жаңа модельде */
  if (window.X3INNER) window.X3INNER("zinc", {"q": "Мырыш электролизбен қалай алынады?", "steps": [{"t": "Мырыш зауыты", "d": "Мырыш көбіне <b>гидрометаллургиялық әдіспен</b> алынады: концентрат күйдіріледі, күкірт қышқылында ерітіледі, ерітінді тазартылып, мырыш <b>электролизбен</b> бөлінеді. Солдан оңға: күйдіру пеші, шаймалау, тазарту, электролиз ванналары, балқыту.", "cam": [0.25, 0.35, 30], "tg": [-1, 2, 0]}, {"t": "Күйдіру", "d": "Мырыш концентраты (сфалерит, <b>ZnS</b>) қайнау қабатты пеште шамамен 950 °C-та күйдіріледі: <b>2ZnS + 3O₂ → 2ZnO + 2SO₂</b>. Бөлінген SO₂ күкірт қышқылы цехына жіберіледі.", "ref": 1}, {"t": "Шаймалау", "d": "Мырыш оксиді күкірт қышқылында ериді: <b>ZnO + H₂SO₄ → ZnSO₄ + H₂O</b>. Ерімеген қалдық тұндырылып, сүзіледі.", "ref": 2}, {"t": "Ерітіндіні тазарту", "d": "Ерітіндідегі мыс пен кадмий мырыш ұнтағымен тұндырылады (цементация): <b>Zn + Cu²⁺ → Zn²⁺ + Cu</b>. Бұл қоспалар қалса, электролиз кезінде мырыш катодқа нашар тұнады.", "ref": 4}, {"t": "Электролиз", "d": "Алюминий <b>катодта</b> мырыш тұнады: <b>Zn²⁺ + 2e⁻ → Zn</b>. Қорғасын <b>анодта</b> су тотығады: <b>2H₂O → O₂ + 4H⁺ + 4e⁻</b>. Түзілген күкірт қышқылы қайтадан шаймалауға жіберіледі.", "ref": 5}, {"t": "Балқыту", "d": "Бір-екі тәулікте катодқа жиналған мырыш парақтары сыпырылып алынады, балқытылып, құймаға құйылады (тазалығы 99,99 %-ға дейін). Мырыш көбіне болатты тоттан қорғау үшін (мырыштау) қолданылады.", "ref": 7}], "labels": [{"p": [-11, 3, 0], "t": "2ZnS + 3O₂ → 2ZnO + 2SO₂", "u": "қайнау қабатты пеш, ~950 °C", "o": [-110, -30], "s": [0, 1], "hot": 1}, {"p": [-6.5, 1.6, 0], "t": "ZnO + H₂SO₄ → ZnSO₄ + H₂O", "u": "шаймалау, ~60–80 °C", "o": [-60, -60], "s": [0, 2], "hot": 1}, {"p": [0, 1.6, 0], "t": "Zn + Cu²⁺ → Zn²⁺ + Cu", "u": "цементация", "o": [40, -70], "s": [0, 3], "hot": 1}, {"p": [5.5, 1.3, 1.5], "t": "Zn²⁺ + 2e⁻ → Zn", "u": "катод (Al), ~35–40 °C", "o": [60, -50], "s": [0, 4], "hot": 1}, {"p": [6.5, 1.3, 1.5], "t": "2H₂O → O₂ + 4H⁺ + 4e⁻", "u": "анод (Pb)", "o": [-100, -40], "s": [4], "hot": 1}, {"p": [13, 0.5, 3.4], "t": "Мырыш құймалары", "u": "99,99 % Zn", "o": [60, 10], "s": [0, 5]}]});
  setTimeout(function () { var c = window.X3CUR; if (c && c.key === "zinc" && !c.v2 && c.box && c.box.isConnected && typeof window.chbRR === "function") window.chbRR(); }, 0);
})();
