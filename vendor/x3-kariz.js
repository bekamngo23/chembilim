/* chembilim · 3D түсіндірме: «Кәріз суын тазарту» (V203, нөлден жаңа, X3K + X3PROC)
   Тазарту станциясы: кәріз коллекторы → тор (тырма қозғалады) → құм ұстағыш → бастапқы тұндырғыш (айналмалы көпір-қырғыш) →
   аэротенк (кесінді: ауа таратқыштар, көпіршік, белсенді лай үлпектері) → қайталама тұндырғыш → қайтарылатын лай сорғысы →
   УК залалсыздандыру арнасы → өзен; лай → қойылтқыш → метантенк → биогаз ұстағыш, алау. Жұмысшылар.
   Дереккөз: Wikipedia «Activated sludge». */
(function () {
  var X = window.X3D, H = window.X3H; if (!X || !H || !window.THREE || !window.X3K) return;
  var old = X.kariz || {};
  function fr(lead, rows) { return lead + '<span class="x3-fr">' + rows.map(function (r) { return "<i>" + r[0] + "</i><b>" + r[1] + "</b>"; }).join("") + "</span>"; }
  var WY = .75; /* су деңгейі */
  var jr = old.journey ? JSON.parse(JSON.stringify(old.journey)) : null;
  if (jr) jr.path = [[-17, .7, 0], [-14.6, .7, 0], [-13.2, .7, 0], [-11.6, .7, 0], [-10, .7, 0], [-8.6, .7, 0], [-7, .7, 0], [-5.4, .7, 0], [-3.6, .7, 0], [-2.0, .7, .4], [-.6, .7, 0], [.8, .7, -.4], [2.2, .7, 0], [3.8, .7, 0], [5.6, .7, 0], [7.4, .7, 0], [9.0, .7, 0], [10.4, .7, 0], [11.6, .6, 0], [13.2, .55, 0], [14.6, .5, 0], [16, .45, 0]];

  X.kariz = {
    q: "Кәріз суын тазарту", theme: "warm", bg: ["#26302e", "#070909"], fov: 34, exposure: 1.0, dmin: 1.4, dmax: 64,
    mode0: "ext", free: { az: .2, el: .5, d: 40, tg: [0, 0, 0], bx: [-20, 20], bz: [-12, 10], by: [0, 8] },
    kz: old.kz, micro: old.micro, journey: jr,
    tags: [
      { p: [-16, .8, 0], t: "Кәріз суы", u: "органика, құм, N, P, микробтар", c: "#8a7a5a" },
      { p: [-13.2, 1.2, 0], t: "Тор", u: "ірі қоқыс ұсталады", c: "#9aa0a6" },
      { p: [-10.2, .9, 0], t: "Құм ұстағыш", u: "құм шөгеді", c: "#c8b080" },
      { p: [-6.2, .9, 0], t: "Бастапқы тұндырғыш", u: "лай шөгеді, май алынады", c: "#8a8a70" },
      { p: [0, .9, 0], t: "Аэротенк", u: "ауа + белсенді лай · O₂ ≈2 мг/л", c: "#7ec8a0" },
      { p: [6.4, .9, 0], t: "Қайталама тұндырғыш", u: "үлпектер шөгеді", c: "#7ec8f0" },
      { p: [10.6, 1.0, 0], t: "УК залалсыздандыру", u: "микробтар жойылады", c: "#b08aff" },
      { p: [15, .5, 0], t: "Өзенге", u: "тазартылған су", c: "#5ab0ff" },
      { p: [-4, 3.2, -6.4], t: "Метантенк", u: "лай шіриді → биогаз CH₄", c: "#c8a060" },
      { p: [0, 2.2, -6.4], t: "Газ ұстағыш", u: "биогаз", c: "#e0e0e0" }
    ],
    steps: [
      { t: "Кәріз суы келеді", d: fr("Үйлер мен кәсіпорындардан шыққан су коллектор құбырымен станцияға ағады.", [["Құрамы", "қоқыс, құм, органикалық заттар, азот пен фосфор қосылыстары, микробтар"], ["Мақсат", "суды өзенге зиянсыз күйде қайтару"], ["Тізбек", "механикалық → биологиялық → залалсыздандыру"]]), cam: [-.45, .3, 12], tg: [-14.5, .5, 0], hl: [[-16, 0, 1.4]], fl: ["raw"] },
      { t: "Тор: ірі қоқыс", d: fr("Су темір тордан өтеді: пластик, шүберек, қағаз сияқты ірі заттар ұсталады.", [["Тазалау", "қозғалмалы тырма торды үнемі тазалап тұрады"], ["Қоқыс", "контейнерге жиналып, полигонға әкетіледі"], ["Неге", "сорғылар мен құбырлар бітелмеуі керек"]]), cam: [-.2, .3, 8], tg: [-13.2, .8, 0], hl: [[-13.2, 0, 1.4]], fl: ["raw"] },
      { t: "Құм ұстағыш", d: fr("Ұзын арнада су баяулайды: ауыр құм мен ұсақ тастар түбіне шөгеді.", [["Шығару", "түбінен сорғымен алынады"], ["Неге", "құм сорғыларды тоздырады, резервуарларды толтырады"], ["Органика", "жеңіл — сумен әрі қарай кетеді"]]), cam: [-.1, .35, 9], tg: [-10.2, .5, 0], hl: [[-10.2, 0, 2.0]], fl: ["raw"] },
      { t: "Бастапқы тұндырғыш", d: fr("Үлкен дөңгелек резервуарда су баяу ағады.", [["Шөгеді", "ауыр органикалық бөлшектер — бастапқы лай"], ["Қырғыш", "айналмалы көпір лайды ортаға жинайды"], ["Май", "беттен сыпырылып алынады"]]), cam: [-.05, .45, 11], tg: [-6.2, .5, 0], hl: [[-6.2, 0, 3.0]], fl: ["raw", "sl"] },
      { t: "Аэротенк: бактериялар", d: fr("Ең маңызды кезең. Түбіндегі таратқыштардан ауа үрленеді, ал <b>белсенді лай</b> бактериялары еріген органиканы жейді.", [["Оттек", "суда ≈2 мг/л ұсталады"], ["Реакция (жеңілдетілген)", "органика + O₂ → CO₂ + H₂O + жаңа бактериялар"], ["Үлпектер", "бактериялар топтасып, үлпек (флок) түзеді"]]), cam: [.0, .3, 9], tg: [0, .5, 0], band: [[0, WY, 0x7ec8a0, 0, .8, 2.4]], fl: ["air", "mix"] },
      { t: "Азот пен фосфор", d: fr("Бактериялар азот пен фосфорды да судан алады.", [["Нитрификация (аэробты)", "NH₄⁺ + 2O₂ → NO₃⁻ + 2H⁺ + H₂O"], ["Денитрификация (оттексіз)", "нитрат азот газына (N₂) айналып, ауаға кетеді"], ["Фосфор", "арнайы бактериялар фосфатты жасушасына жинап, лаймен бірге шөгеді"], ["Лай жасы", "нитрификацияда ≈8–12 тәулік"]]), cam: [.1, .25, 8], tg: [1.2, .5, .6], band: [[0, WY, 0x9ad070, 1.2, .8, 2.0]], fl: ["mix"] },
      { t: "Қайталама тұндырғыш", d: fr("Бактерия үлпектері шөгеді, мөлдір су беттен ағып кетеді.", [["Қайтарылатын лай", "бір бөлігі аэротенкке қайтарылады — бактерия азаймасын"], ["Артық лай", "қойылтқышқа, сосын метантенкке"], ["Су", "енді мөлдір"]]), cam: [.1, .45, 11], tg: [6.4, .5, 0], hl: [[6.4, 0, 3.0]], fl: ["clean", "ras"] },
      { t: "Залалсыздандыру және өзенге", d: fr("Соңында ультракүлгін сәуле қалған микробтарды жояды.", [["УК шамдар", "су арнасына батырылған"], ["Өзенге", "тазартылған су өзенге не жинақтауышқа"], ["Қайта пайдалану", "су тапшы жерде — суаруға, өнеркәсіпке"]]), cam: [.25, .3, 10], tg: [12, .4, 0], hl: [[10.6, 0, 1.6]], fl: ["clean"] },
      { t: "Лай → биогаз", d: fr("Лай оттексіз метантенкте шіриді.", [["Өнім", "биогаз — негізінен метан CH₄"], ["Пайдасы", "станцияның өзіне жылу мен электр"], ["Қалдық", "сусыздандырылған лай — тыңайтқыш не көмуге"]]), cam: [.15, .3, 13], tg: [-2.5, 1.6, -6], hl: [[-4, -6.4, 2.0], [0, -6.4, 1.6]], fl: ["sl", "gas"] }
    ],
    labels: [
      { p: [-16, .8, 0], t: "Коллектор", u: "кәріз суы", o: [-40, -40], s: [0] },
      { p: [-13.2, 1.2, 0], t: "Тор", u: "", o: [-40, -40], s: [1] },
      { p: [-13.2, 1.6, .5], t: "Тырма", u: "торды тазалайды", o: [60, -40], s: [1] },
      { p: [-10.2, .3, 0], t: "Құм шөгеді", u: "", o: [60, 30], s: [2] },
      { p: [-6.2, 1.1, 0], t: "Көпір-қырғыш", u: "айналады", o: [60, -40], s: [3] },
      { p: [-6.2, .2, .4], t: "Бастапқы лай", u: "", o: [-70, 30], s: [3] },
      { p: [0, .2, 1.6], t: "Ауа таратқыштар", u: "көпіршік", o: [-80, 30], s: [4] },
      { p: [0, .5, 1.6], t: "Белсенді лай", u: "бактерия үлпектері", o: [80, -20], s: [4] },
      { p: [1.2, .5, 1.6], t: "NH₄⁺ → NO₃⁻", u: "нитрификация", o: [80, -20], s: [5] },
      { p: [6.4, 1.1, 0], t: "Көпір-қырғыш", u: "", o: [60, -40], s: [6] },
      { p: [4.2, .4, 3.2], t: "Қайтарылатын лай", u: "→ аэротенк", o: [-60, 30], s: [6] },
      { p: [10.6, .9, 0], t: "УК шамдар", u: "", o: [-40, -40], s: [7] },
      { p: [15, .5, 0], t: "Өзен", u: "", o: [40, -40], s: [7] },
      { p: [-4, 3.2, -6.4], t: "Метантенк", u: "оттексіз шіру", o: [-60, -30], s: [8] },
      { p: [3.2, 3.2, -6.4], t: "Алау", u: "артық биогаз", o: [60, -30], s: [8] }
    ],
    build: function (ctx) {
      var S = X.kariz, K = window.X3K(ctx, S, { scol: { raw: 0x9a8a60, sl: 0x7a6040, air: 0xeaf6ff, mix: 0x7ec8a0, clean: 0x6ab0ff, ras: 0x8a7040, gas: 0xf0e0a0 }, shadow: [-22, 22, 14, -14], floorC: 0x6f7a6c });
      var T = K.T, s = K.s, M = K.M, rep2 = K.rep2, rnd = K.rnd, mt = K.m, P0 = K.P0, PL = K.PL;
      var cutObs = [], fullObs = [], conc = mt.conc;
      function water(col, op) { return M({ color: col, transparent: true, opacity: op || .78, roughness: .08, metalness: .1 }); }
      var dirty = water(0x6a6040), mid = water(0x6a8a70), clean = water(0x5a8aa8, .7);
      /* ===== Коллектор, тор ===== */
      K.pipe([[-19, .6, 0], [-15.2, .6, 0]], .35, M({ color: 0x5a5a58, roughness: .8 }), "raw");
      var ch = K.grp(-13.2, 0, 0); K.box(3.4, .9, .2, conc, 0, .45, -.7, ch); K.box(3.4, .9, .2, conc, 0, .45, .7, ch); K.box(3.4, .1, 1.4, conc, 0, .05, 0, ch); K.box(3.2, .04, 1.2, dirty, 0, WY - .1, 0, ch);
      var scr = K.grp(0, 0, 0, ch); for (var b = 0; b < 12; b++) { var bar = K.box(.03, 1.3, .03, mt.steel, 0, .6, -.55 + b * .1, scr); bar.rotation.z = .5; }
      var rake = K.box(.1, .1, 1.2, mt.yel, -.2, .4, 0, ch); K.frame(function (dt, t) { var u = (t * .2) % 1; rake.position.set(-.3 + u * .7, .2 + u * 1.2, 0); });
      K.box(.8, .6, .8, M({ color: 0x4a7a5a, metalness: .3 }), 1.0, .3, 1.4, ch); K.info(K.shadow(ch), "Тор", "Ірі қоқысты ұстайды. Тырма торды жоғары қарай тазалап, қоқысты контейнерге төгеді.");
      /* ===== Құм ұстағыш ===== */
      var gc = K.grp(-10.2, 0, 0); K.box(3.6, .9, .2, conc, 0, .45, -.7, gc); K.box(3.6, .9, .2, conc, 0, .45, .7, gc); K.box(3.6, .1, 1.4, conc, 0, .05, 0, gc);
      var sand = K.box(3.4, .12, 1.2, M({ color: 0xc8b080, roughness: 1, map: rep2(H.texConcrete(), 3, 1) }), 0, .16, 0, gc); K.box(3.4, .04, 1.2, dirty, 0, WY - .1, 0, gc);
      K.info(K.shadow(gc), "Құм ұстағыш", "Су баяулағанда ауыр құм түбіне шөгеді.");
      K.pipe([[-8.4, .6, 0], [-7.8, .6, 0], [-7.2, .6, 0]], .2, conc, "raw");
      /* ===== Тұндырғыштар (дөңгелек, көпір-қырғыш) ===== */
      function clarifier(x, wm, name, txt) {
        var g = K.grp(x, 0, 0), R = 2.8;
        var wall = new T.Mesh(new T.CylinderGeometry(R, R, 1.0, 64, 1, true), conc); wall.position.y = .5; g.add(wall); var rim = new T.Mesh(new T.TorusGeometry(R, .08, 8, 64), conc); rim.rotation.x = Math.PI / 2; rim.position.y = 1.0; g.add(rim);
        K.cyl(R, R, .08, conc, 0, .04, 0, 48, g);
        var w = K.cyl(R - .05, R - .05, .04, wm, 0, WY, 0, 64, g); w.userData.keep = 1;
        var cone = new T.Mesh(new T.ConeGeometry(1.0, .4, 32, 1, true), M({ color: 0x5a4a30, roughness: 1, side: T.DoubleSide })); cone.rotation.x = Math.PI; cone.position.y = .25; g.add(cone);
        K.cyl(.35, .35, 1.2, conc, 0, .6, 0, 24, g);
        var br = K.grp(0, 1.15, 0, g); K.box(R * 2 - .2, .12, .5, mt.steel, R / 2 - .1, 0, 0, br); var rl = K.box(R - .1, .4, .04, mt.yel, R / 2, .25, .24, br); K.box(.06, .8, 1.2, mt.steel, R - .5, -.4, 0, br); K.spin(br, "y", .12);
        K.info(K.shadow(g), name, txt); return g;
      }
      clarifier(-6.2, dirty, "Бастапқы тұндырғыш", "Су баяу ағып, ауыр органикалық бөлшектер шөгеді. Айналмалы көпір лайды ортадағы шұңқырға жинайды, майды беттен сыпырады.");
      K.pipe([[-3.4, .6, 0], [-2.6, .6, 0]], .2, conc, "raw");
      /* ===== Аэротенк (кесінді) ===== */
      var ae = K.grp(0, 0, .8), AL = 5.0, AW = 3.0;
      K.box(AL, .1, AW, conc, 0, .05, 0, ae); K.box(AL, 1.0, .2, conc, 0, .5, -AW / 2, ae); [-AL / 2, AL / 2].forEach(function (x) { K.box(.2, 1.0, AW, conc, x, .5, 0, ae); });
      var aeF = K.box(AL, 1.0, .2, conc, 0, .5, AW / 2, ae); fullObs.push(aeF);
      K.box(.2, 1.0, AW, conc, 0, .5, 0, ae);
      var aw = K.box(AL - .3, WY - .1, AW - .3, mid, 0, (WY + .1) / 2, 0, ae); aw.userData.thin = 1; cutObs.push(aw); var awTop = K.box(AL - .3, .02, AW - .3, mid, 0, WY, 0, ae); fullObs.push(awTop);
      K.info(aw, "Белсенді лай қоспасы", "Су + бактериялар үлпектері. Ауа үнемі араластырып, оттек береді (≈2 мг/л).");
      var difM = M({ color: 0xd8dce0, roughness: .5 }); for (var dx = -2; dx <= 2; dx += .5) { K.box(.06, .06, AW - .5, mt.steel, dx, .15, 0, ae); for (var dz = -1.0; dz <= 1.01; dz += .5) K.cyl(.08, .08, .04, difM, dx, .2, dz, 12, ae); }
      K.info(ae, "Аэротенк", "Түбіндегі таратқыштардан ауа көпіршік болып шығады. Бактериялар еріген органиканы жейді, аммонийді нитратқа айналдырады.");
      K.shadow(ae);
      var blw = K.grp(-1.0, 0, -2.6); K.box(1.4, .9, .9, M({ color: 0x3f6fa8, metalness: .4 }), 0, .45, 0, blw); K.info(blw, "Ауа үрлеуіштер", "Аэротенкке ауа айдайды.");
      K.pipe([[-.3, .7, -2.6], [.0, 1.3, -2.6], [.0, 1.3, -.8], [0, .2, -.6]], .1, mt.steel, "air");
      /* көпіршіктер мен үлпектер */
      var BN = 260, bub = H.pts(BN, .06, ctx.glow, true); bub.userData.keep = 1; s.add(bub); var BD = []; for (var i = 0; i < BN; i++) BD.push({ k: rnd(i * 1.7), x: -2.1 + rnd(i + 3) * 4.2, z: .8 - 1.2 + rnd(i + 5) * 2.4 });
      var bc = bub.geometry.attributes.color.array; for (var q = 0; q < BN; q++) { bc[q * 3] = .85; bc[q * 3 + 1] = .95; bc[q * 3 + 2] = 1; } bub.geometry.attributes.color.needsUpdate = true;
      var FN = 140, flc = new T.InstancedMesh(new T.DodecahedronGeometry(.05, 0), M({ color: 0x6a5030, roughness: 1 }), FN), FD = [], mF = new T.Matrix4(); for (var f = 0; f < FN; f++) FD.push({ x: -2.1 + rnd(f * 2.9) * 4.2, y: .2 + rnd(f + 4) * .5, z: .8 - 1.2 + rnd(f + 8) * 2.4, p: rnd(f + 12) * 6.28 }); flc.userData.keep = 1; s.add(flc);
      K.vis([bub, flc], "real xray bp");
      K.frame(function (dt, t) {
        if (!bub.visible) return; var pp = bub.geometry.attributes.position.array; for (var i = 0; i < BN; i++) { var d = BD[i]; d.k += dt * .6; if (d.k > 1) d.k -= 1; pp[i * 3] = d.x + .03 * Math.sin(t * 6 + i); pp[i * 3 + 1] = .2 + d.k * (WY - .2); pp[i * 3 + 2] = d.z; } bub.geometry.attributes.position.needsUpdate = true;
        for (var j = 0; j < FN; j++) { var e = FD[j]; mF.makeTranslation(e.x + .15 * Math.sin(t * .6 + e.p), e.y + .08 * Math.sin(t * .9 + e.p), e.z + .15 * Math.cos(t * .5 + e.p)); flc.setMatrixAt(j, mF); } flc.instanceMatrix.needsUpdate = true;
      });
      K.pipe([[2.6, .6, .8], [3.6, .6, .4]], .2, conc, "mix");
      clarifier(6.4, clean, "Қайталама тұндырғыш", "Белсенді лай үлпектері шөгеді, мөлдір су шеттегі науаға ағады.");
      K.pipe([[6.4, .25, 2.0], [5.0, .25, 3.2], [2.6, .25, 3.2], [1.8, .4, 2.2]], .1, M({ color: 0x8a7040 }), "ras", null, .5);
      var rasP = K.box(.6, .5, .6, M({ color: 0x3f6fa8 }), 4.2, .25, 3.2); s.add(rasP); K.info(rasP, "Қайтарылатын лай сорғысы", "Шөккен лайдың бір бөлігін аэротенкке қайтарады.");
      K.pipe([[9.2, .6, 0], [9.6, .6, 0]], .18, conc, "clean");
      /* ===== УК арнасы ===== */
      var uv = K.grp(10.6, 0, 0); K.box(2.4, .9, .2, conc, 0, .45, -.6, uv); K.box(2.4, .9, .2, conc, 0, .45, .6, uv); K.box(2.4, .1, 1.2, conc, 0, .05, 0, uv); K.box(2.2, .04, 1.0, clean, 0, WY - .1, 0, uv);
      var lamps = []; for (var l = 0; l < 6; l++) { var lm = K.cyl(.035, .035, .9, M({ color: 0xd8c8ff, emissive: 0x8a5aff, emissiveIntensity: 2 }), -.8 + l * .32, .45, 0, 8, uv); lm.rotation.x = Math.PI / 2; lamps.push(lm); var gl = H.glowSprite(ctx, 0x9a6aff, .9, .45); gl.position.set(-.8 + l * .32, .45, 0); uv.add(gl); }
      K.info(K.shadow(uv), "УК залалсыздандыру", "Суға батырылған ультракүлгін шамдар қалған микробтардың ДНҚ-сын бұзады.");
      K.pipe([[11.8, .5, 0], [13.4, .45, 0], [14.2, .3, 0]], .2, conc, "clean");
      var river = new T.Mesh(new T.PlaneGeometry(4, 18), M({ color: 0x3a7aa8, transparent: true, opacity: .8, roughness: .05, metalness: .2 })); river.rotation.x = -Math.PI / 2; river.position.set(16.2, .06, 0); s.add(river); K.info(river, "Өзен", "Тазартылған су өзенге не жинақтауышқа жіберіледі.");
      /* ===== Лай желісі: метантенк, газ ұстағыш, алау ===== */
      K.pipe([[-6.2, .2, -2.8], [-6.2, .2, -5.0], [-4.8, .3, -5.6]], .1, M({ color: 0x7a6040 }), "sl", null, .4);
      var dg = K.grp(-4, 0, -6.4); var dgw = K.cyl(1.6, 1.6, 3.2, M({ color: 0xc8b890, roughness: .7, map: rep2(H.texConcrete(), 2, 2) }), 0, 1.6, 0, 40, dg); var dgd = new T.Mesh(new T.SphereGeometry(1.6, 32, 10, 0, Math.PI * 2, 0, Math.PI / 2), M({ color: 0xb0a080, roughness: .7 })); dgd.scale.y = .4; dgd.position.y = 3.2; dg.add(dgd);
      K.info(K.shadow(dg), "Метантенк", "Лай оттексіз, жылы ортада бактериялармен шіриді — биогаз (CH₄ + CO₂) бөлінеді.");
      K.pipe([[-4, 3.8, -6.4], [-4, 4.2, -6.4], [0, 4.2, -6.4], [0, 2.6, -6.4]], .08, mt.steel, "gas", null, .6);
      var gh = K.grp(0, 0, -6.4); var ghb = new T.Mesh(new T.SphereGeometry(1.3, 32, 16), M({ color: 0xe8e8e4, roughness: .6 })); ghb.position.y = 1.4; ghb.scale.y = .85; gh.add(ghb); K.info(K.shadow(gh), "Газ ұстағыш", "Биогаз жиналады; оны жылу мен электр алуға жағады.");
      K.pipe([[1.2, 1.4, -6.4], [3.2, 1.4, -6.4], [3.2, 3.2, -6.4]], .06, mt.steel, "gas", null, .5);
      var fl2 = H.glowSprite(ctx, 0xffa040, 1.2, .9); fl2.position.set(3.2, 3.5, -6.4); s.add(fl2); K.smoke(3.2, 4.1, -6.4, { n: 12, op: .28, h: 2.2, size: .5, spread: .7, drift: .4, col: 0xbdb8b0 }); K.vis([fl2], "ext real"); K.frame(function (dt, t) { var q = 1 + .2 * Math.sin(t * 9); fl2.scale.set(q, 1.4 * q, 1); });
      K.worker(function (t) { var u = .5 + .5 * Math.sin(t * .15); return [-14 + u * 24, 0, 3.4]; }, 0xe86a1c, { title: "Оператор", text: "Станцияны аралап, судың түсін, иісін, оттек мөлшерін тексереді." });
      K.worker(function (t) { return [1.8, 0, -1.2 + .2 * Math.sin(t * .4), 0, 1]; }, 0x2f6db5, { title: "Зертханашы", text: "Аэротенктен сынама алып, оттек пен лай мөлшерін өлшейді." });
      K.worker(function (t) { var a = t * .12; return [6.4 + 3.2 * Math.cos(a), 0, 3.2 * Math.sin(a)]; }, 0xe86a1c);
      /* Рентген: оттек мөлшері (аэротенкте) */
      var ht = K.heatTex([[0, "#3d7bff"], [1, "#7ee0b8"]]);
      var hb = new T.Mesh(new T.BoxGeometry(AL - .4, WY - .1, AW - .4), new T.MeshBasicMaterial({ map: ht, transparent: true, opacity: .35, depthWrite: false })); hb.position.set(0, (WY + .1) / 2, .8); hb.userData.keep = 1; s.add(hb); K.vis([hb], "xray");
      K.xtag("O₂ ≈ 2 мг/л", [0, 1.6, .8], "#7ee0b8");
      K.cutPair(cutObs, fullObs);
      return K.done();
    }
  };
  try { (window.X3LIST || []).forEach(function (l) { if (l[0] === "kariz") { l[1] = "Кәріз суын тазарту"; l[2] = "Тор, тұндырғыш, аэротенк, УК, биогаз"; } }); } catch (e) {}
  X.kariz.v2 = 1;
  if (window.X3INNER) window.X3INNER("kariz", { name: "Аэротенктің ішінде", steps: [4, 5, 6], c: [1, 0.5, 0], r: 4, by: [0, 6] });
  setTimeout(function () { var c = window.X3CUR; if (c && c.key === "kariz" && !c.v2 && c.box && c.box.isConnected && typeof window.chbRR === "function") window.chbRR(); }, 0);
})();
