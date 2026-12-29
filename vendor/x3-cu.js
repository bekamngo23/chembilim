/* chembilim · 3D түсіндірме: «Мыс өндірісі» (V196, нөлден жаңа, X3K + X3PROC)
   Кен қоймасы → шарлы диірмен → флотация машиналары (кесінді) → балқыту пеші (кесінді: штейн, шлак) →
   конвертер (айналады, кесінді) → анод пеші → құю дөңгелегі → электролиз цехы (бір ванна кесінді: анод, катод, электролит, шлам)
   + SO₂ → күкірт қышқылы цехы. Дереккөз: Wikipedia «Copper extraction». */
(function () {
  var X = window.X3D, H = window.X3H; if (!X || !H || !window.THREE || !window.X3K) return;
  var old = X.cu || {};
  function fr(lead, rows) { return lead + '<span class="x3-fr">' + rows.map(function (r) { return "<i>" + r[0] + "</i><b>" + r[1] + "</b>"; }).join("") + "</span>"; }
  var EX = 9.5; /* электролиз ваннасы (кесінді) x */
  var jr = old.journey ? JSON.parse(JSON.stringify(old.journey)) : null;
  if (jr) jr.path = [[-14, 1.2, 1], [-11.5, 1.6, .4], [-8.5, 1.5, 0], [-5.2, 1.4, 0], [-1.5, 2.4, 0], [2.2, 2.0, 0], [5.4, 1.4, .3], [EX - .4, .9, .6], [EX, .9, .6], [EX + .3, .9, .6]];

  X.cu = {
    q: "Мыс өндірісі", theme: "warm", bg: ["#2f2a26", "#090807"], fov: 34, exposure: 1.0, dmin: 1.4, dmax: 64,
    mode0: "ext", free: { az: .3, el: .17, d: 34, tg: [-1, 3.8, 0], bx: [-20, 20], bz: [-10, 10], by: [0, 10] },
    kz: old.kz, micro: old.micro, journey: jr,
    tags: [
      { p: [-16, 1.2, 1], t: "Мыс кені", u: "халькопирит CuFeS₂ · Cu < 1 %", c: "#b08a40" },
      { p: [-11.5, 2.1, 0], t: "Шарлы диірмен", u: "кен < 100 мкм ұнтаққа айналады", c: "#9aa0a6" },
      { p: [-7.6, 1.4, .2], t: "Флотация", u: "мыс минералы көпіршікке жабысады", c: "#c8d070" },
      { p: [-2.0, 2.8, 0], t: "Балқыту пеші", u: "штейн Cu₂S·FeS · шлак Fe₂SiO₄", c: "#ff8a30" },
      { p: [2.6, 1.9, 0], t: "Конвертер", u: "ауа үрленеді → қара мыс 98 %", c: "#ff7a30" },
      { p: [5.6, 1.6, -3], t: "Анод пеші", u: "отпен тазарту → ≈99 % Cu", c: "#e8a050" },
      { p: [5.6, .8, 2.6], t: "Құю дөңгелегі", u: "мыс анодтар құйылады", c: "#e8a050" },
      { p: [EX, .9, .4], t: "Электролиз ваннасы", u: "CuSO₄ + H₂SO₄ ерітіндісі", c: "#4ac0c8" },
      { p: [EX - .5, 1.3, .05], t: "Анод (қара мыс)", u: "Cu → Cu²⁺ + 2e⁻", c: "#c87533" },
      { p: [EX + .5, 1.3, .05], t: "Катод (таза мыс)", u: "Cu²⁺ + 2e⁻ → Cu · 99,99 %", c: "#e8b080" },
      { p: [EX, .25, .05], t: "Анодты шлам", u: "Ag, Au, Se, Te тұнады", c: "#8a8070" },
      { p: [0, 6.5, -6.5], t: "Күкірт қышқылы цехы", u: "SO₂ → H₂SO₄", c: "#ffe27a" }
    ],
    steps: [
      { t: "Мыс кені", d: fr("Негізгі минерал — <b>халькопирит</b>. Кенде мыс өте аз, сондықтан оны алдымен байытады.", [["Минерал", "CuFeS₂ (халькопирит)"], ["Кендегі мыс", "қазіргі кендерде орта есеппен 0,6 %-дан аз"], ["Қазақстанда", "Ақтоғай, Бозшакөл, Жезқазған кен орындары"]]), cam: [-.5, .3, 13], tg: [-14, 1.2, 0], hl: [[-16, 1, 2.2]], fl: ["ore"] },
      { t: "Ұнтақтау", d: fr("Кен ұсақталып, айналмалы <b>шарлы диірменде</b> сумен бірге ұнтақталады.", [["Мақсат", "мыс минералын бос жыныстан ажырату"], ["Бөлшек өлшемі", "100 мкм-ден ұсақ"], ["Диірмен", "ішінде болат шарлар — айналғанда кенді соғып ұнтақтайды"]]), cam: [-.35, .2, 10], tg: [-11.5, 1.6, 0], hl: [[-11.5, 0, 2.0]], fl: ["ore", "pulp"] },
      { t: "Флотация: байыту", d: fr("Ұнтақ су мен реагенттер қосылған машинаға түседі, астынан ауа үрленеді.", [["Қалай", "мыс минералы көпіршікке жабысып, бетке көтеріледі; бос жыныс түбінде қалады"], ["Концентрат", "халькопириттен 27–29 % Cu"], ["Қалдық", "бос жыныс қалдық қоймасына кетеді"]]), cam: [-.1, .25, 9], tg: [-7.6, 1.0, 0], hl: [[-7.6, 0, 2.6]], fl: ["pulp", "conc"] },
      { t: "Балқыту: штейн", d: fr("Құрғатылған концентрат флюспен (SiO₂) бірге пеште балқиды. Сұйық екі қабатқа бөлінеді.", [["Штейн", "Cu₂S·FeS қорытпасы, 30–70 % Cu — ауыр, төменде"], ["Шлак", "2FeO + SiO₂ → Fe₂SiO₄ — жеңіл, үстінде"], ["Температура", "штейн ≈1100 °C, шлак ≈1195 °C (шағылыстырғыш пеште)"], ["Газ", "SO₂ — күкірт қышқылына жіберіледі"]]), cam: [.15, .2, 10], tg: [-2, 1.6, 0], hl: [[-2, 0, 2.6]], fl: ["conc", "so2"] },
      { t: "Конвертер: қара мыс", d: fr("Сұйық штейн конвертерге құйылып, ол арқылы ауа үрленеді. Алдымен темір, сосын күкірт жанып кетеді.", [["1-реакция", "2FeS + 3O₂ → 2FeO + 2SO₂ (FeO шлакқа өтеді)"], ["2-реакция", "2Cu₂S + 3O₂ → 2Cu₂O + 2SO₂"], ["3-реакция", "Cu₂S + 2Cu₂O → 6Cu + SO₂"], ["Нәтиже", "«қара мыс» (блистер) — 98 % Cu"]]), cam: [.2, .2, 9], tg: [2.6, 1.5, 0], hl: [[2.6, 0, 2.2]], fl: ["so2"] },
      { t: "Анод пеші және құю", d: fr("Қара мыстың қалған оттегі мен күкірті отпен тазартылады, сосын құю дөңгелегінде анод пластиналарына құйылады.", [["Тазалығы", "≈99 % Cu"], ["Пішіні", "құлақшасы бар қалың пластина — анод"], ["Құю дөңгелегі", "айналады: әр қалыпқа кезекпен құйылып, суытылады"]]), cam: [.45, .25, 11], tg: [5.6, 1.2, 0], hl: [[5.6, -3, 1.6], [5.6, 2.6, 1.5]], fl: ["cu"] },
      { t: "Электролиз ваннасы", d: fr("Анодтар мен жұқа катодтар ваннаға кезекпен ілінеді, ерітінді үздіксіз айналады.", [["Электролит", "3–4 % CuSO₄ және 10–16 % H₂SO₄"], ["Кернеу", "0,2–0,4 В жеткілікті"], ["Ток тығыздығы", "420 А/м²-ге дейін"]]), cam: [.15, .25, 8], tg: [EX, 1, 0], band: [[.15, 1.6, 0x4ac0c8, EX, -.9, 1.2]], fl: ["el"] },
      { t: "Анод пен катод", d: fr("Ток өткенде мыс анодтан ериді де, катодқа таза күйде қонады.", [["Анодта", "Cu → Cu²⁺ + 2e⁻ (анод жұқарады)"], ["Катодта", "Cu²⁺ + 2e⁻ → Cu (катод қалыңдайды)"], ["Катод мысы", "99,99 % Cu — «А» маркасы; табақтың ауданы ≈1 м²"]]), cam: [.08, .12, 5.5], tg: [EX, 1.0, 0], band: [[.3, 1.6, 0xe8a060, EX, -.9, 1.2]], fl: ["el"] },
      { t: "Анодты шлам", d: fr("Мыстан белсенділігі төмен металдар ерімейді — ваннаның түбіне тұнады.", [["Құрамы", "күміс, алтын, селен, теллур"], ["Әрі қарай", "шламнан бағалы металдар бөлек алынады"], ["Ал Fe, Ni, Zn", "ерітіндіге өтіп, сонда қалады"]]), cam: [.08, .15, 5], tg: [EX, .4, 0], band: [[.12, .4, 0x8a8070, EX, -.9, 1.2]], fl: [] },
      { t: "SO₂ → күкірт қышқылы", d: fr("Балқыту мен конвертерден шыққан SO₂ ауаға жіберілмейді.", [["Жолы", "газ құбыры → тазарту → күкірт қышқылы цехы"], ["Өнім", "H₂SO₄ — уранды шаймалауға, тыңайтқыш өндірісіне"], ["Пайдасы", "ауа ластанбайды, күкірт пайдаға асады"]]), cam: [.1, .35, 22], tg: [0, 4, -4], hl: [[0, -6.5, 2.6]], fl: ["so2"] }
    ],
    labels: [
      { p: [-16, 1.2, 1], t: "Кен үйіндісі", u: "халькопирит CuFeS₂", o: [-40, -50], s: [0] },
      { p: [-13.8, 1.2, 1.5], t: "Конвейер", u: "", o: [40, 40], s: [0] },
      { p: [-11.5, 2.1, 0], t: "Шарлы диірмен", u: "айналады, ішінде болат шарлар", o: [-40, -50], s: [1] },
      { p: [-7.6, 1.4, .2], t: "Көбік", u: "мыс минералы жабысқан", o: [-60, -40], s: [2] },
      { p: [-7.6, .6, .2], t: "Пульпа", u: "кен + су + реагент", o: [60, 30], s: [2] },
      { p: [-7.2, .4, -.4], t: "Араластырғыш", u: "ауа үрлейді", o: [70, -10], s: [2] },
      { p: [-2, 1.35, .2], t: "Шлак", u: "Fe₂SiO₄", o: [-80, -20], s: [3] },
      { p: [-2, .8, .2], t: "Штейн", u: "Cu₂S·FeS · ≈1100 °C", o: [70, 30], s: [3] },
      { p: [2.6, 1.5, .1], t: "Балқыма", u: "ауа фурмадан үрленеді", o: [70, 20], s: [4] },
      { p: [2.6, 2.7, 0], t: "SO₂", u: "→ қышқыл цехы", o: [-60, -30], s: [4] },
      { p: [5.6, 1.6, -3], t: "Анод пеші", u: "≈99 % Cu", o: [-40, -40], s: [5] },
      { p: [5.6, .8, 2.6], t: "Құю дөңгелегі", u: "анод қалыптары", o: [60, 30], s: [5] },
      { p: [EX - .5, 1.3, .05], t: "Анод", u: "Cu → Cu²⁺ + 2e⁻", o: [-80, -30], s: [6, 7] },
      { p: [EX + .5, 1.3, .05], t: "Катод", u: "Cu²⁺ + 2e⁻ → Cu", o: [80, -30], s: [6, 7] },
      { p: [EX, .9, .05], t: "Электролит", u: "CuSO₄ + H₂SO₄", o: [70, 30], s: [6] },
      { p: [EX, .22, .05], t: "Шлам", u: "Ag, Au, Se, Te", o: [70, 20], s: [8] },
      { p: [0, 6.5, -6.5], t: "Күкірт қышқылы цехы", u: "SO₂ → H₂SO₄", o: [60, -30], s: [9] }
    ],
    build: function (ctx) {
      var S = X.cu, K = window.X3K(ctx, S, { mood: "dusk", pad: [42, 20, 0, -1], scol: { ore: 0xc8a060, pulp: 0x9aa8a0, conc: 0xd8c070, so2: 0xf0f080, cu: 0xffa050, el: 0x6ad0e0 }, shadow: [-22, 22, 14, -12] });
      var T = K.T, s = K.s, M = K.M, rep2 = K.rep2, rnd = K.rnd, mt = K.m, P0 = K.P0, PL = K.PL;
      var cuM = M({ color: 0xc87533, metalness: .9, roughness: .3 }), cuBright = M({ color: 0xe8a070, metalness: .95, roughness: .18 });
      var oreM = M({ color: 0x7a6a50, roughness: .95, map: rep2(H.texConcrete(), 2, 2) });
      var hot = K.melt({ dir: [.05, 0, .06], scale: 3, crust: .32, power: 1.6 }), slagM = M({ color: 0x8a5a30, emissive: 0x5a2a08, emissiveIntensity: .7, roughness: .6 });
      var green = M({ color: 0x6f8f6a, metalness: .3, roughness: .5 });
      function partCyl(r, h, m, x, y, z, g, open) { var ob = new T.Mesh(new T.CylinderGeometry(r, r, h, 40, 1, !!open, P0, PL), m); ob.position.set(x, y, z); (g || s).add(ob); return ob; }
      var cutObs = [], fullObs = [];

      /* ===== 1. Кен үйіндісі және конвейер ===== */
      var pile = new T.Mesh(new T.ConeGeometry(2.2, 2.2, 24, 3), oreM); pile.position.set(-16, 1.1, 1); var pp = pile.geometry.attributes.position; for (var i = 0; i < pp.count; i++) { if (pp.getY(i) < 1.0) { pp.setX(i, pp.getX(i) * (1 + (rnd(i) - .5) * .25)); pp.setZ(i, pp.getZ(i) * (1 + (rnd(i + 3) - .5) * .25)); } } pile.geometry.computeVertexNormals(); s.add(K.shadow(pile));
      K.info(pile, "Мыс кені", "Кен карьерден жеткізіледі. Мыс минералы — халькопирит (CuFeS₂) — кеннің аз ғана бөлігі.");
      var belt = K.grp(0, 0, 0); var bA = new T.Vector3(-14.5, .5, 1.4), bB = new T.Vector3(-12.6, 2.2, .2), bl = bA.distanceTo(bB);
      var bm = K.box(bl, .1, .5, M({ color: 0x1c1c1c, roughness: .9 }), 0, 0, 0, belt); bm.position.copy(bA).lerp(bB, .5); bm.lookAt(bB); bm.rotateY(Math.PI / 2);
      K.shadow(belt);
      var NL = 26, lumps = new T.InstancedMesh(new T.DodecahedronGeometry(.09, 0), oreM, NL), LU = []; for (var l = 0; l < NL; l++) LU.push(l / NL); s.add(lumps); var mL = new T.Matrix4(), vL = new T.Vector3();
      K.frame(function (dt) { for (var l = 0; l < NL; l++) { LU[l] = (LU[l] + dt * .08) % 1; vL.copy(bA).lerp(bB, LU[l]); mL.makeRotationY(l); mL.setPosition(vL.x, vL.y + .1, vL.z); lumps.setMatrixAt(l, mL); } lumps.instanceMatrix.needsUpdate = true; });

      /* ===== 2. Шарлы диірмен (айналады) ===== */
      var mill = K.grp(-11.5, 0, 0);
      [-1.3, 1.3].forEach(function (x) { K.box(.7, 1.0, 1.6, mt.conc, x, .5, 0, mill); });
      var drum = K.grp(0, 1.6, 0, mill);
      var dr = K.cyl(1.0, 1.0, 2.4, M({ color: 0x5b7a99, metalness: .5, roughness: .45 }), 0, 0, 0, 32, drum); dr.rotation.z = Math.PI / 2;
      [-1.2, 1.2].forEach(function (x) { var e = K.cyl(.55, 1.0, .25, M({ color: 0x4a6a88, metalness: .5, roughness: .45 }), x + (x > 0 ? .12 : -.12), 0, 0, 32, drum); e.rotation.z = x > 0 ? -Math.PI / 2 : Math.PI / 2; });
      var gear = new T.Mesh(new T.TorusGeometry(1.08, .09, 8, 48), K.m.steel); gear.rotation.y = Math.PI / 2; gear.position.x = .6; drum.add(gear);
      for (var bo = 0; bo < 10; bo++) { var bb = K.box(2.2, .04, .06, K.m.dark, 0, 1.0 * Math.cos(bo * .628), 1.0 * Math.sin(bo * .628), drum); }
      K.spin(drum, "x", .9);
      K.box(.8, .7, .9, M({ color: 0x3f6fa8, metalness: .4, roughness: .45 }), 1.0, .45, 1.6, mill);
      K.info(K.shadow(mill), "Шарлы диірмен", "Айналатын үлкен барабан. Ішіндегі болат шарлар кенді сумен бірге 100 мкм-ден ұсақ ұнтаққа айналдырады.");
      K.pipe([[-10.2, 1.2, 0], [-9.4, 1.2, 0], [-9.0, 1.5, 0]], .12, K.m.steel, "pulp");

      /* ===== 3. Флотация машиналары (біреуі кесінді) ===== */
      var flot = K.grp(-7.6, 0, 0); var froths = [], imps = [];
      [-1.5, 0, 1.5].forEach(function (zz, i) {
        var cut = i === 1, tank;
        if (cut) { tank = partCyl(.7, 1.5, green, 0, .75, zz, flot, true); var fb = partCyl(.69, .05, green, 0, .03, zz, flot); }
        else { tank = K.cyl(.7, .7, 1.5, green, 0, .75, zz, 32, flot); }
        var pulp = cut ? partCyl(.66, 1.1, M({ color: 0x6a7068, roughness: .4, transparent: true, opacity: .85 }), 0, .58, zz, flot) : null; if (pulp) pulp.userData.thin = 1;
        var froth = cut ? partCyl(.66, .28, M({ color: 0xd8c880, roughness: .9, map: rep2(H.texConcrete(), 2, 1) }), 0, 1.27, zz, flot) : K.cyl(.66, .66, .06, M({ color: 0xd8c880, roughness: .9 }), 0, 1.47, zz, 24, flot); froths.push(froth);
        var sh = K.cyl(.04, .04, 1.5, K.m.steel, 0, 1.0, zz, 8, flot); var imp = K.grp(0, .2, zz, flot); for (var b = 0; b < 4; b++) { var bl2 = K.box(.4, .12, .04, K.m.dark, 0, 0, 0, imp); bl2.rotation.y = b * Math.PI / 4; } imps.push(imp); K.spin(imp, "y", 6);
        K.box(.5, .4, .5, M({ color: 0x3f6fa8, metalness: .4, roughness: .45 }), 0, 1.95, zz, flot);
        var lip = K.box(.2, .1, 1.1, green, .8, 1.35, zz, flot);
        if (cut) { cutObs.push(pulp, tank, fb); }
        K.info(tank, "Флотация машинасы", "Пульпаға (кен + су) реагент қосылып, астынан ауа үрленеді. Мыс минералы көпіршікке жабысып көтеріледі, көбік науаға ағып кетеді — бұл концентрат.");
      });
      var fullTank = K.cyl(.7, .7, 1.5, green, 0, .75, 0, 32, flot); fullObs.push(fullTank);
      K.shadow(flot);
      /* көпіршіктер (кесінді машинада) */
      var BN = 90, bub = H.pts(BN, .07, ctx.glow, true); bub.userData.keep = 1; s.add(bub); var BD = []; for (var q = 0; q < BN; q++) BD.push({ k: rnd(q * 2.1), a: P0 + rnd(q + 3) * PL, r: rnd(q + 7) * .6 }); var bc = bub.geometry.attributes.color.array; for (var q2 = 0; q2 < BN; q2++) { bc[q2 * 3] = .95; bc[q2 * 3 + 1] = .9; bc[q2 * 3 + 2] = .55; } bub.geometry.attributes.color.needsUpdate = true;
      K.vis([bub], "real xray bp");
      K.frame(function (dt) { if (!bub.visible) return; var p = bub.geometry.attributes.position.array; for (var i = 0; i < BN; i++) { var d = BD[i]; d.k += dt * .35; if (d.k > 1) d.k -= 1; p[i * 3] = -7.6 + d.r * Math.sin(d.a); p[i * 3 + 1] = .2 + d.k * 1.2; p[i * 3 + 2] = d.r * Math.cos(d.a); } bub.geometry.attributes.position.needsUpdate = true; });
      K.pipe([[-6.8, 1.35, 0], [-5.6, 1.35, 0], [-5.0, 2.6, 0], [-3.4, 2.6, 0]], .1, K.m.steel, "conc");

      /* ===== 4. Балқыту пеші (кесінді: штейн мен шлак) ===== */
      var sm = K.grp(-2, 0, 0);
      var shM = K.m.shell;
      var body = partCyl(1.6, 2.6, shM, 0, 1.3, 0, sm, true);
      var lin = partCyl(1.38, 2.5, M({ color: 0xffffff, map: rep2(H.texBrick(), 6, 3), roughness: .9, side: T.DoubleSide }), 0, 1.3, 0, sm, true); lin.userData.thin = 1;
      var matte = partCyl(1.36, .6, hot, 0, .55, 0, sm); var slag = partCyl(1.36, .45, slagM, 0, 1.08, 0, sm);
      var bot = partCyl(1.6, .1, shM, 0, .05, 0, sm); var roof = new T.Mesh(new T.SphereGeometry(1.6, 32, 10, P0, PL, 0, Math.PI / 2), shM); roof.position.y = 2.6; sm.add(roof);
      var full = K.cyl(1.6, 1.6, 2.6, shM, 0, 1.3, 0, 32, sm); var roofF = new T.Mesh(new T.SphereGeometry(1.6, 32, 10, 0, Math.PI * 2, 0, Math.PI / 2), shM); roofF.position.y = 2.6; sm.add(roofF); fullObs.push(full, roofF); cutObs.push(body, roof, lin, matte, slag, bot);
      K.cyl(.45, .45, 2.6, shM, 0, 4.6, 0, 20, sm);
      for (var bj = 0; bj < 5; bj++) { var bnd = new T.Mesh(new T.TorusGeometry(1.62, .04, 6, 48), K.m.steel); bnd.rotation.x = Math.PI / 2; bnd.position.y = .4 + bj * .5; sm.add(bnd); }
      K.info(matte, "Штейн", "Cu₂S·FeS сұйық қорытпасы, 30–70 % Cu, ≈1100 °C. Ауыр болғандықтан төменде жиналады.");
      K.info(slag, "Шлак", "Темір оксиді мен кремнезем қосылысы (Fe₂SiO₄). Жеңіл — штейннің үстінде қалқиды, бөлек ағызылады.");
      K.info(full, "Балқыту пеші", "Концентрат флюспен бірге балқиды: мыс штейнге, темірдің көбі шлакқа өтеді. Бөлінген SO₂ газы жинап алынады.");
      var smL = new T.PointLight(0xff7a30, 3, 4, 1); smL.position.set(0, 1.3, .6); sm.add(smL); cutObs.push(smL);
      K.shadow(sm);
      K.pipe([[-2, 5.9, 0], [-2, 6.8, -2], [-2, 6.8, -6.5], [-1, 6.0, -6.5]], .25, K.m.steel, "so2");
      /* штейн ковшы (кран) */
      var lad = K.grp(.2, 0, 1.6); K.cyl(.45, .35, .7, M({ color: 0x5a5550, metalness: .5, roughness: .6 }), 0, 1.6, 0, 20, lad); var lq = K.cyl(.42, .42, .05, hot, 0, 1.94, 0, 20, lad); lq.userData.keep = 1;
      K.box(.06, 1.4, .06, K.m.steel, -.45, 2.4, 0, lad); K.box(.06, 1.4, .06, K.m.steel, .45, 2.4, 0, lad); K.box(1.0, .08, .08, K.m.steel, 0, 3.1, 0, lad); K.box(.05, 3, .05, K.m.dark, 0, 4.6, 0, lad);
      K.info(lad, "Штейн ковшы", "Кран сұйық штейнді пештен конвертерге тасиды.");
      K.frame(function (dt, t) { var u = .5 + .5 * Math.sin(t * .25); lad.position.x = -.4 + u * 2.6; lad.position.y = Math.sin(t * .25) > .9 ? .2 : 0; });

      /* ===== 5. Конвертер (айналмалы, кесінді) ===== */
      var cv = K.grp(2.6, 1.5, 0);
      var cvb = K.grp(0, 0, 0, cv);
      var cvS = new T.Mesh(new T.CylinderGeometry(1.0, 1.0, 3.0, 40, 1, true, Math.PI * .4, Math.PI * 1.2), shM); cvS.rotation.z = Math.PI / 2; cvb.add(cvS);
      var cvF = K.cyl(1.0, 1.0, 3.0, shM, 0, 0, 0, 40, cvb); cvF.rotation.z = Math.PI / 2;
      var cvBath = new T.Mesh(new T.CylinderGeometry(.88, .88, 2.8, 40, 1, false, Math.PI * 1.5 - 1.15, 2.3), hot); cvBath.rotation.z = Math.PI / 2; cvb.add(cvBath);
      [-1.5, 1.5].forEach(function (x) { var e = K.cyl(1.0, 1.0, .1, shM, x, 0, 0, 40, cvb); e.rotation.z = Math.PI / 2; var r = new T.Mesh(new T.TorusGeometry(1.12, .1, 8, 40), K.m.steel); r.rotation.y = Math.PI / 2; r.position.x = x * .8; cvb.add(r); });
      var mouth = K.box(.6, .3, .6, shM, 0, .95, 0, cvb);
      for (var tu = 0; tu < 8; tu++) { var tp = K.cyl(.04, .04, .5, K.m.steel, -1.2 + tu * .34, -.3, 1.15, 8, cvb); tp.rotation.x = Math.PI / 2; }
      fullObs.push(cvF); cutObs.push(cvS, cvBath);
      [-1.6, 1.6].forEach(function (x) { K.box(.4, 1.3, 1.6, K.m.conc, x, -.85, 0, cv); });
      K.box(.6, .6, .6, M({ color: 0x3f6fa8 }), 2.0, -.6, 0, cv);
      K.info(K.shadow(cv), "Конвертер", "Көлденең жатқан айналмалы цилиндр. Бүйіріндегі фурмалар арқылы балқыған штейнге ауа үрленеді: темір мен күкірт тотығып шығады, қара мыс (98 % Cu) қалады.");
      K.frame(function (dt, t) { cvb.rotation.x = .18 * Math.sin(t * .2); });
      K.pipe([[2.6, 2.8, 0], [2.6, 4.2, 0], [2.6, 6.8, -3], [1.0, 6.8, -6.5]], .3, K.m.steel, "so2");
      var hood = K.box(1.4, .5, 1.2, K.m.steel, 2.6, 2.8, 0); s.add(hood);
      K.smoke(2.6, 3.1, 0, { n: 16, op: .4, h: 1.1, spread: .5, drift: .1, size: .45, col: 0xe6dfb8 });
      /* анод пешінің мұржасы */
      s.add(K.shadow(K.cyl(.14, .16, 1.6, K.m.steel, 6.6, 2.6, -3, 12))); K.smoke(6.6, 3.4, -3, { n: 14, op: .4, h: 2.2, size: .55, spread: .8, drift: .5, col: 0xb8b4ae });

      /* ===== 6. Анод пеші және құю дөңгелегі ===== */
      var af = K.grp(5.6, 1.2, -3); var afb = K.cyl(.9, .9, 2.6, shM, 0, 0, 0, 32, af); afb.rotation.z = Math.PI / 2; [-1, 1].forEach(function (x) { K.box(.4, .9, 1.4, K.m.conc, x * 1.0, -.75, 0, af); });
      K.info(K.shadow(af), "Анод пеші", "Қара мыстағы қалған күкірт пен оттек отпен тазартылады — ≈99 % Cu. Сосын құю дөңгелегіне құйылады.");
      K.pipe([[5.6, 1.2, -2.0], [5.6, 1.0, 1.4], [5.3, .95, 2.1]], .06, M({ color: 0xffa050, emissive: 0xff6010, emissiveIntensity: 1.2 }), "cu", null, .6);
      var wheel = K.grp(5.6, .55, 2.6); K.cyl(1.4, 1.4, .1, K.m.dark, 0, 0, 0, 48, wheel); var molds = K.grp(0, 0, 0, wheel);
      for (var mo = 0; mo < 12; mo++) { var a = mo / 12 * Math.PI * 2; var an = K.box(.42, .06, .32, mo < 8 ? cuM : M({ color: 0xffa050, emissive: 0xff6010, emissiveIntensity: 1.0 }), 1.05 * Math.cos(a), .08, 1.05 * Math.sin(a), molds); an.rotation.y = -a; }
      K.spin(molds, "y", .25); K.info(K.shadow(wheel), "Құю дөңгелегі", "Дөңгелек баяу айналады: әр қалыпқа сұйық мыс құйылып, суытылады — анод пластиналары дайын болады.");
      K.worker(function (t) { return [6.8, 0, 3.4 + .3 * Math.sin(t * .4), Math.PI, 1]; }, 0, { heat: 1, title: "Құюшы", text: "Мыстың құйылуын бақылайды. Жылу шағылыстыратын киім киеді." });

      /* ===== 7. Электролиз цехы: ванналар қатары (біреуі кесінді) ===== */
      var tank = K.grp(0, 0, 0); var elM = M({ color: 0x3aa8c0, transparent: true, opacity: .55, roughness: .1, metalness: .1 });
      var polyM = M({ color: 0x5a6670, roughness: .7, metalness: .1 }), ssM = M({ color: 0xc8ced4, metalness: .9, roughness: .2 });
      [EX - 2.4, EX, EX + 2.4].forEach(function (cx, ci) {
        [-1, 1].forEach(function (row) {
          var cz = row * 1.5, main = ci === 1 && row === 1, g = K.grp(cx, 0, cz, tank), L = 1.2, W = 2.0, hgt = 1.4;
          /* ванна қабырғалары */
          K.box(W, .08, L, polyM, 0, .04, 0, g);
          K.box(W, hgt, .08, polyM, 0, hgt / 2, -L / 2, g);
          [-W / 2, W / 2].forEach(function (x) { K.box(.08, hgt, L, polyM, x, hgt / 2, 0, g); });
          if (!main) { K.box(W, hgt, .08, polyM, 0, hgt / 2, L / 2, g); K.box(W - .1, .04, L - .1, elM, 0, hgt - .1, 0, g); }
          else { var front = K.box(W, hgt, .08, polyM, 0, hgt / 2, L / 2, g); fullObs.push(front); var el = K.box(W - .16, hgt - .2, L - .16, elM, 0, (hgt - .2) / 2 + .06, 0, g); el.userData.thin = 1; cutObs.push(el); K.info(el, "Электролит", "3–4 % CuSO₄ және 10–16 % H₂SO₄ ерітіндісі. Cu²⁺ иондары анодтан катодқа қарай қозғалады."); var sl = K.box(W - .2, .12, L - .2, M({ color: 0x5a5048, roughness: 1 }), 0, .12, 0, g); K.info(sl, "Анодты шлам", "Ерімейтін бағалы металдар (Ag, Au) мен Se, Te ваннаның түбіне тұнады."); }
          /* анод/катод кезектесіп */
          for (var e = 0; e < 7; e++) { var x = -.75 + e * .25, isA = e % 2 === 0; var pl = K.box(.04 + (isA ? .03 : 0), 1.0, L - .25, isA ? cuM : (main ? cuBright : ssM), x, .75, 0, g); K.box(.04, .05, L + .15, mt.steel, x, 1.43, 0, g); K.info(pl, isA ? "Анод" : "Катод", isA ? "Қара мыстан құйылған қалың пластина. Ериді: Cu → Cu²⁺ + 2e⁻." : "Жұқа табақ. Оған таза мыс қонады: Cu²⁺ + 2e⁻ → Cu (99,99 %)."); }
          K.box(W + .1, .06, .12, busM(), 0, 1.47, L / 2 + .05, g); K.box(W + .1, .06, .12, busM(), 0, 1.47, -L / 2 - .05, g);
        });
      });
      function busM() { return M({ color: 0xd08a50, metalness: .85, roughness: .3 }); }
      K.shadow(tank); K.info(tank, "Электролиз ваннасы", "Ванналарда анодтар мен катодтар кезектесіп ілулі тұрады. Кернеу 0,2–0,4 В, ток тығыздығы 420 А/м²-ге дейін.");
      K.pipe([[EX - 3.6, .3, 3.0], [EX + 3.6, .3, 3.0], [EX + 3.6, 1.6, 3.0]], .07, M({ color: 0x5a6670 }), "el", null, .5);
      /* Cu²⁺ иондары: анодтан катодқа (кесінді ваннада) */
      var IN = 120, ions = H.pts(IN, .07, ctx.glow, true); ions.userData.keep = 1; s.add(ions); var ID = []; for (var q3 = 0; q3 < IN; q3++) ID.push({ k: rnd(q3 * 1.9), e: Math.floor(rnd(q3 + 2) * 3), y: .35 + rnd(q3 + 5) * .85, z: (rnd(q3 + 8) - .5) * .9 });
      var ic = ions.geometry.attributes.color.array; for (var q4 = 0; q4 < IN; q4++) { ic[q4 * 3] = .3; ic[q4 * 3 + 1] = .75; ic[q4 * 3 + 2] = 1; } ions.geometry.attributes.color.needsUpdate = true;
      K.vis([ions], "real xray bp");
      K.frame(function (dt) { if (!ions.visible) return; var p = ions.geometry.attributes.position.array; for (var i = 0; i < IN; i++) { var d = ID[i]; d.k += dt * .25; if (d.k > 1) d.k -= 1; var x0 = -.75 + d.e * 2 * .25 + .04; p[i * 3] = EX + x0 + d.k * .21; p[i * 3 + 1] = d.y; p[i * 3 + 2] = 1.5 + d.z; } ions.geometry.attributes.position.needsUpdate = true; });
      /* катод көтергіш кран */
      var cr = K.grp(EX, 0, 0); K.box(8.4, .3, .3, mt.yel, 0, 4.2, -2.6, cr); K.box(8.4, .3, .3, mt.yel, 0, 4.2, 2.6, cr); var br = K.grp(0, 0, 0, cr); K.box(.35, .35, 5.6, mt.yel, 0, 4.4, 0, br); var hk = K.box(1.8, .1, .1, mt.steel, 0, 2.6, 0, br); var cbl = K.box(.03, 1.6, .03, mt.dark, 0, 3.5, 0, br);
      [-4.2, 4.2].forEach(function (x) { [-2.6, 2.6].forEach(function (z) { K.box(.25, 4.3, .25, mt.blue, x, 2.15, z, cr); }); });
      K.frame(function (dt, t) { br.position.x = 3.2 * Math.sin(t * .12); });
      K.info(K.shadow(cr), "Кран", "Катодтарды ваннадан шығарып, жаңа анодтарды салады.");
      K.worker(function (t) { var u = .5 + .5 * Math.sin(t * .2); return [EX - 3 + u * 6, 0, 3.6]; }, 0xe86a1c);
      K.worker(function (t) { return [-9.4, 0, 1.8 + .4 * Math.sin(t * .3)]; }, 0x2f6db5);

      /* ===== 8. Күкірт қышқылы цехы ===== */
      var ac = K.grp(0, 0, -6.5); K.cyl(1.0, 1.0, 6, M({ color: 0xc9b98a, metalness: .3, roughness: .5 }), 0, 3, 0, 32, ac); K.cyl(.8, .8, 4, M({ color: 0xc9b98a, metalness: .3, roughness: .5 }), 2.4, 2, 0, 32, ac); K.cyl(1.2, 1.2, 1.4, M({ color: 0x9aa0a6, metalness: .4, roughness: .5 }), -2.6, .7, 0, 32, ac);
      var cst = K.cyl(.28, .34, 8.4, K.m.steel, 3.9, 4.2, -1.2, 16, ac); K.info(cst, "Мұржа", "Күкірт қышқылы цехынан тазартылған газ шығады.");
      K.sparks({ p: [2.6, 3.0, 0], v: [.2, 2.2, .1], spread: 1.5, n: 70, life: .9 }); K.glow([2.6, 3.0, 0], 2.2, 0xff8a30, .6); K.glow([5.4, 1.0, 1.9], 2, 0xff7a28, .5); K.lamp([5.2, 1.8, 2], 0xff7a26, 7, 9);
      K.smoke(3.9, 8.5, -7.7, { n: 22, op: .4, h: 5, size: 1, col: 0xd6d6d6 });
      K.info(K.shadow(ac), "Күкірт қышқылы цехы", "SO₂ газы тазартылып, катализатормен SO₃-ке тотығады, сосын сіңіріліп H₂SO₄ алынады.");
      /* Рентген */
      var ht = K.heatTex([[0, "#ffffff"], [.4, "#ff3b30"], [1, "#ffb020"]]);
      var hb = new T.Mesh(new T.CylinderGeometry(1.3, 1.3, 1.1, 32, 1, false, P0, PL), new T.MeshBasicMaterial({ map: ht, transparent: true, opacity: .4, depthWrite: false })); hb.position.set(-2, .8, 0); hb.userData.keep = 1; s.add(hb); K.vis([hb], "xray");
      K.xtag("≈1100–1200 °C", [.2, 1.0, .8], "#ffb070"); K.xtag("электролит", [EX + 1.6, .9, 2.2], "#7ee0f0");
      K.cutPair(cutObs, fullObs);
      return K.done();
    }
  };
  try { (window.X3LIST || []).forEach(function (l) { if (l[0] === "cu") { l[1] = "Мыс өндірісі"; l[2] = "Кен → флотация → штейн → катод мыс"; } }); } catch (e) {}
  X.cu.v2 = 1;
  /* «Негізгі ақпарат»: сайттың алдыңғы нұсқасындағы (V188) мәтін мен жазулар, жаңа модельде */
  if (window.X3INNER) window.X3INNER("cu", {"q": "Мыс кеннен таза металға қалай айналады?", "steps": [{"t": "Кен және байыту", "d": "Негізгі минерал — халькопирит <b>CuFeS₂</b>. Кенде мыс аз (1 %-дан төмен), сондықтан оны ұнтақтап, <b>флотациямен</b> байытады: концентратта 20–30 % Cu болады.", "cam": [-0.3, 0.25, 16], "tg": [-10, 1.4, 0]}, {"t": "Балқыту: штейн", "d": "Концентратты флюспен балқытқанда темірдің көп бөлігі шлакқа өтеді, ал мыс <b>штейн</b>ге (Cu₂S мен FeS қорытпасы) жиналады.", "ref": 3}, {"t": "Конвертер: қара мыс", "d": "Сұйық штейн арқылы ауа үрленеді: <b>2Cu₂S + 3O₂ → 2Cu₂O + 2SO₂</b>, кейін <b>Cu₂S + 2Cu₂O → 6Cu + SO₂</b>. Нәтижесінде 98–99 % таза «қара мыс» шығады. SO₂ күкірт қышқылы цехына жіберіледі.", "ref": 4}, {"t": "Электролиттік тазарту", "d": "Қара мыстан құйылған <b>анодтар</b> мен таза мыстың жұқа <b>катодтары</b> CuSO₄ + H₂SO₄ ерітіндісіне кезекпен ілінеді. Анодта: <b>Cu → Cu²⁺ + 2e⁻</b>. Катодта: <b>Cu²⁺ + 2e⁻ → Cu</b>. Катодтағы мыс 99,99 % таза.", "ref": 6}, {"t": "Анодты шлам", "d": "Мыстан белсенділігі төмен қоспалар (<b>алтын, күміс</b>, селен, теллур) ерімей, ваннаның түбіне <b>шлам</b> болып тұнады. Одан бағалы металдар бөлек алынады.", "ref": 8}], "labels": [{"p": [-7.6, 1.4, 0.2], "t": "Концентрат", "u": "CuFeS₂, 20–30 % Cu", "o": [-60, -30], "s": [0, 1]}, {"p": [2.6, 1.9, 0], "t": "Конвертер", "u": "ауа үрленеді", "o": [-80, -30], "s": [1, 2]}, {"p": [2.6, 2.7, 0], "t": "SO₂", "u": "→ H₂SO₄ цехы", "o": [60, -20], "s": [2]}, {"p": [9, 1.3, 0.05], "t": "Анод", "u": "қара мыс, Cu → Cu²⁺", "o": [-80, -30], "s": [3]}, {"p": [10, 1.3, 0.05], "t": "Катод", "u": "таза мыс, Cu²⁺ → Cu", "o": [80, -30], "s": [3]}, {"p": [9.5, 0.9, 0.05], "t": "Электролит", "u": "CuSO₄ + H₂SO₄", "o": [80, 20], "s": [3]}, {"p": [9.5, 0.22, 0.05], "t": "Анодты шлам", "u": "Au, Ag, Se, Te", "o": [80, 30], "s": [4]}]});
  setTimeout(function () { var c = window.X3CUR; if (c && c.key === "cu" && !c.v2 && c.box && c.box.isConnected && typeof window.chbRR === "function") window.chbRR(); }, 0);
})();
