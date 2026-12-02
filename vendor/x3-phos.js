/* chembilim · 3D түсіндірме: «Сары фосфор» (V200, нөлден жаңа, X3K + X3PROC)
   Электротермиялық әдіс: фосфорит, кварцит, кокс қоймалары → конвейер → бункерлер → жабық кенді-термиялық пеш (кесінді: шихта,
   шлак, феррофосфор, үш электрод, доға) → пеш газы (P₄ буы + CO) → электрсүзгі (шаң) → су шашыратқыш конденсаторлар →
   фосфор жинағыш (су астында) → резервуарлар; CO → алау/отын; шлак пен феррофосфорды шығару; трансформаторлар.
   Дереккөз: Wikipedia «Phosphorus» (өндіріс бөлімі). */
(function () {
  var X = window.X3D, H = window.X3H; if (!X || !H || !window.THREE || !window.X3K) return;
  var old = X.phos || {};
  function fr(lead, rows) { return lead + '<span class="x3-fr">' + rows.map(function (r) { return "<i>" + r[0] + "</i><b>" + r[1] + "</b>"; }).join("") + "</span>"; }
  var FX = -1.5;
  var jr = old.journey ? JSON.parse(JSON.stringify(old.journey)) : null;
  if (jr) jr.path = [[-12, 1.2, 3], [-9, 2.6, 2], [-6, 6.0, 1], [FX - 1, 7.6, .8], [FX - .4, 3.6, .6], [FX - .2, 2.2, .5], [FX, 1.6, .4], [FX + .2, 2.4, .4], [FX, 3.4, 0], [FX + 2.2, 4.6, 0], [3.6, 4.6, 0], [5.6, 6.2, 0], [5.6, 3.0, 0], [7.6, 1.6, 0], [9.6, 1.2, 0], [11.6, 1.2, 1.4], [12.6, .8, 2.6], [13.6, .8, 3.4], [14.6, .8, 3.4]];

  X.phos = {
    q: "Сары фосфор", theme: "warm", bg: ["#2b2a26", "#090908"], fov: 34, exposure: 1.0, dmin: 1.4, dmax: 64,
    mode0: "ext", free: { az: .22, el: .38, d: 38, tg: [0, 3, 0], bx: [-18, 18], bz: [-10, 10], by: [0, 12] },
    kz: old.kz, micro: old.micro, journey: jr,
    tags: [
      { p: [-13.5, 1.0, 3], t: "Фосфорит", u: "Ca₃(PO₄)₂ · Қаратау", c: "#b8a888" },
      { p: [-13.5, 1.0, -.5], t: "Кварцит", u: "SiO₂", c: "#e8e4dc" },
      { p: [-13.5, 1.0, -4], t: "Кокс", u: "C", c: "#555" },
      { p: [FX, 7.8, 0], t: "Бункерлер", u: "шихта мөлшерленеді", c: "#c8c8c8" },
      { p: [FX, 2.6, .4], t: "Кенді-термиялық пеш", u: "1200–1500 °C · электр доғасы", c: "#ff8a30" },
      { p: [FX, 1.4, .4], t: "Шлак", u: "CaSiO₃", c: "#ffb050" },
      { p: [FX, 1.0, .4], t: "Феррофосфор", u: "Fe₂P", c: "#c8ccd0" },
      { p: [FX - 4.6, 2.2, -2.6], t: "Трансформаторлар", u: "пешке ток береді", c: "#5ab0ff" },
      { p: [3.6, 3.2, 0], t: "Электрсүзгі", u: "шаңды ұстайды", c: "#9fb6c8" },
      { p: [5.6, 4.6, 0], t: "Конденсатор", u: "су шашыратылады → P₄ сұйылады", c: "#7ec8f0" },
      { p: [9.6, 1.2, 0], t: "Фосфор жинағыш", u: "P₄ су астында", c: "#f2e8a0" },
      { p: [8.6, 7.6, -3], t: "CO алауы", u: "CO жағылады / отын", c: "#ffb060" }
    ],
    steps: [
      { t: "Шикізат", d: fr("Пешке үш материал беріледі.", [["Фосфорит", "кальций фосфаты Ca₃(PO₄)₂ (фторапатит Ca₅(PO₄)₃F) — фосфор көзі"], ["Кварцит", "SiO₂ — кальцийді шлакқа байланыстырады"], ["Кокс", "C — тотықсыздандырғыш"]]), cam: [-.45, .25, 13], tg: [-12, 1.2, -.5], hl: [[-13.5, 3, 1.6], [-13.5, -.5, 1.6], [-13.5, -4, 1.6]], fl: ["feed"] },
      { t: "Пеш: электр доғасы", d: fr("Шихта жабық пештің ішінде үш электрод арқылы өтетін токпен қыздырылады.", [["Пеш түрі", "кенді-термиялық (батырылған доғалы) электр пеші"], ["Температура", "1200–1500 °C"], ["Энергия", "электр өте көп жұмсалады"]]), cam: [.15, .2, 12], tg: [FX, 3.2, 0], hl: [[FX, 0, 3.0]], fl: ["feed"] },
      { t: "Тотықсыздану реакциясы", d: fr("Кокс фосфаттан оттекті тартып алады, кремнезем кальцийді шлакқа айналдырады.", [["Реакция", "2Ca₃(PO₄)₂ + 6SiO₂ + 10C → 6CaSiO₃ + 10CO + P₄"], ["Апатиттен", "4Ca₅(PO₄)₃F + 18SiO₂ + 30C → 3P₄ + 30CO + 18CaSiO₃ + 2CaF₂"], ["Фосфор", "P₄ бу күйінде бөлінеді"]]), cam: [.08, .12, 8], tg: [FX, 1.9, 0], band: [[1.2, 3.0, 0xff8a30, FX, 0, 2.0]], fl: [] },
      { t: "Шлак және феррофосфор", d: fr("Пештің түбінде екі сұйық қабат жиналады, олар летка арқылы кезекпен шығарылады.", [["Шлак", "кальций силикаты CaSiO₃ — жоғарғы қабат"], ["Феррофосфор", "Fe₂P — кендегі темір қоспасынан, ауыр, төменгі қабат"], ["Фтор", "кейде бөлек алынады"]]), cam: [.2, .12, 9], tg: [FX + 1.5, 1.2, 1], hl: [[FX + 3.4, 1.2, 1.0], [FX + 3.4, -1.6, 1.0]], fl: ["slag"] },
      { t: "Пеш газы: P₄ + CO", d: fr("Пештен фосфор буы мен көміртек монооксиді шығады.", [["Құрамы", "P₄ буы, CO және шаң"], ["Электрсүзгі", "шаң электр өрісінде ұсталады — әйтпесе фосфор ластанады"]]), cam: [.2, .2, 12], tg: [2.4, 4, 0], hl: [[3.6, 0, 1.4]], fl: ["gas"] },
      { t: "Конденсация", d: fr("Газ су шашыратылатын мұнаралардан өтеді: фосфор буы суып, сұйыққа айналады.", [["Не болады", "P₄ сұйылып, сумен бірге жинағышқа ағады"], ["Неге су астында", "ақ фосфор ауада өздігінен тұтанады"], ["CO", "конденсацияланбайды — алауда жағылады не отын болады"]]), cam: [.3, .2, 12], tg: [6.6, 4, 0], hl: [[5.6, 0, 1.3], [7.4, 0, 1.3]], fl: ["gas", "water"] },
      { t: "Фосфор жинау", d: fr("Сұйық фосфор жинағыштың түбіне шөгеді, үстінде су қабаты тұрады.", [["Сақтау", "резервуарларда су астында"], ["Тасымалдау", "балқытылған күйде арнайы цистерналармен"], ["Қалдық", "құрамында фосфоры бар «шлам» — қауіпті, бөлек өңделеді"]]), cam: [.35, .2, 10], tg: [10.6, 1.4, 1.6], hl: [[9.6, 0, 1.2], [13.4, -3.4, 1.6]], fl: ["p4"] },
      { t: "Фосфордың қолданылуы", d: fr("Сары (ақ) фосфор — көптеген өнімнің бастапқы шикізаты.", [["Фосфор қышқылы", "P₄ жағылып → P₄O₁₀ → H₃PO₄"], ["Өнімдер", "тыңайтқыштар, жуғыш заттар, тағамдық фосфаттар, сіріңке"], ["Қазақстанда", "Тараздағы «Қазфосфат» зауыты электротермиялық әдіспен"]]), cam: [.15, .35, 30], tg: [0, 3, 0], fl: [] }
    ],
    labels: [
      { p: [-13.5, 1.0, 3], t: "Фосфорит", u: "Ca₃(PO₄)₂", o: [-40, -40], s: [0] },
      { p: [-13.5, 1.0, -.5], t: "Кварцит", u: "SiO₂", o: [-60, -10], s: [0] },
      { p: [-13.5, 1.0, -4], t: "Кокс", u: "C", o: [-40, 30], s: [0] },
      { p: [FX, 6.2, .8], t: "Электрод", u: "көміртек", o: [70, -30], s: [1] },
      { p: [FX, 1.75, .6], t: "Электр доғасы", u: "1200–1500 °C", o: [-90, -30], s: [1] },
      { p: [FX - .6, 2.6, .9], t: "Шихта", u: "фосфорит + кварцит + кокс", o: [-90, 10], s: [2] },
      { p: [FX + .6, 1.8, .9], t: "P₄ + CO бөлінеді", u: "", o: [80, -40], s: [2] },
      { p: [FX + 3.4, 1.0, 1.2], t: "Шлак леткасы", u: "CaSiO₃", o: [70, -20], s: [3] },
      { p: [FX + 3.4, .7, -1.6], t: "Феррофосфор", u: "Fe₂P", o: [70, 30], s: [3] },
      { p: [3.6, 3.2, 0], t: "Электрсүзгі", u: "шаң ұсталады", o: [-40, -50], s: [4] },
      { p: [5.6, 4.6, 0], t: "Су шашыратқыш", u: "P₄ буы суиды", o: [-60, -40], s: [5] },
      { p: [8.6, 7.6, -3], t: "CO алауы", u: "", o: [60, -30], s: [5] },
      { p: [9.6, .8, .4], t: "Сұйық P₄", u: "су қабатының астында", o: [60, 30], s: [6] },
      { p: [13.4, 1.6, -3.4], t: "Резервуарлар", u: "су астында сақтау", o: [60, -30], s: [6] }
    ],
    build: function (ctx) {
      var S = X.phos, K = window.X3K(ctx, S, { scol: { feed: 0xd8c8a8, slag: 0xffb050, gas: 0xf0e0a0, water: 0x7ec8f0, p4: 0xf2e8a0 }, shadow: [-20, 20, 14, -12] });
      var T = K.T, s = K.s, M = K.M, rep2 = K.rep2, rnd = K.rnd, mt = K.m, P0 = K.P0, PL = K.PL;
      var cutObs = [], fullObs = [];
      /* ===== Шикізат үйінділері және конвейер ===== */
      [[3, 0xb8a888, "Фосфорит", "Қаратау бассейнінің фосфориті — кальций фосфаты."], [-.5, 0xe8e4dc, "Кварцит", "Кремнезем (SiO₂) — шлак түзеді."], [-4, 0x2e2b29, "Кокс", "Тотықсыздандырғыш көміртек."]].forEach(function (q) {
        var pl = new T.Mesh(new T.ConeGeometry(1.5, 1.4, 20, 2), M({ color: q[1], roughness: .95, map: rep2(H.texConcrete(), 2, 2) })); pl.position.set(-13.5, .7, q[0]); s.add(K.shadow(pl)); K.info(pl, q[2], q[3]);
      });
      var A0 = new T.Vector3(-11.5, .5, 0), A1 = new T.Vector3(FX - 2.0, 7.8, 0), dB = A1.clone().sub(A0), LB = dB.length();
      var gal = K.box(LB, .4, 1.0, M({ color: 0x9a9fa5, metalness: .5, roughness: .5 }), 0, 0, 0); gal.position.copy(A0).lerp(A1, .5).add(new T.Vector3(0, -.3, 0)); gal.rotation.z = Math.atan2(dB.y, dB.x); s.add(gal);
      for (var lg = 0; lg < 4; lg++) { var pp = A0.clone().lerp(A1, .15 + lg * .22); K.box(.2, pp.y - .4, .2, mt.blue, pp.x, (pp.y - .4) / 2, 0); }
      K.info(K.shadow(gal), "Конвейер", "Мөлшерленген шихта пештің үстіндегі бункерлерге жеткізіледі.");
      var NB = 40, lumps = new T.InstancedMesh(new T.DodecahedronGeometry(.1, 0), M({ color: 0xffffff, roughness: .9 }), NB), LU = [], mL = new T.Matrix4(), vL = new T.Vector3(), cL = new T.Color();
      for (var l = 0; l < NB; l++) { LU.push(l / NB); cL.setHex([0xb8a888, 0xe8e4dc, 0x2e2b29][l % 3]); lumps.setColorAt(l, cL); } s.add(lumps);
      K.frame(function (dt) { for (var l = 0; l < NB; l++) { LU[l] = (LU[l] + dt * .03) % 1; vL.copy(A0).lerp(A1, LU[l]); mL.makeRotationY(l); mL.setPosition(vL.x, vL.y + .08, (l % 3 - 1) * .2); lumps.setMatrixAt(l, mL); } lumps.instanceMatrix.needsUpdate = true; });
      /* ===== Пеш ===== */
      var F = K.eaf(FX, 0, { charge: [[0xb8a888, .55], [0xe8e4dc, .2], [0x2e2b29, .25]], metalC: 0xb8bcc0, metalE: 0xff6a10, name: "Фосфор пеші", text: "Жабық кенді-термиялық пеш. Фосфорит, кварцит және кокс үш электрод арқылы өтетін токпен 1200–1500 °C-қа дейін қызады: P₄ буы мен CO бөлінеді.", metalName: "Феррофосфор", metalText: "Fe₂P — кендегі темір қоспасынан түзіледі, ауыр, пештің түбінде жиналады.", slagText: "Кальций силикаты (CaSiO₃) — фосфорсызданған шикізаттың қалдығы.", chargeText: "Фосфорит (сұр-қоңыр), кварцит (ақ) және кокс (қара) кесектері." });
      F.cut.forEach(function (o) { cutObs.push(o); }); F.full.forEach(function (o) { fullObs.push(o); });
      /* трансформаторлар */
      var tr = K.grp(FX - 4.6, 0, -2.6); [0, 1.4, 2.8].forEach(function (z) { var t1 = K.box(1.0, 1.4, 1.0, M({ color: 0x5b7a99, metalness: .4, roughness: .5 }), 0, .7, z, tr); for (var f = 0; f < 5; f++) K.box(.04, 1.0, .9, mt.dark, -.52, .7, z - .4 + f * .2, tr); K.cyl(.08, .08, .4, M({ color: 0xc8a070 }), 0, 1.6, z, 8, tr); });
      K.info(K.shadow(tr), "Пеш трансформаторлары", "Үш фазалы трансформаторлар электродтарға төмен кернеулі, бірақ өте үлкен ток береді.");
      /* шлак пен феррофосфор шығару */
      K.pipe([[FX + 2.3, 1.4, .9], [FX + 3.2, 1.2, 1.0], [FX + 3.4, .8, 1.0]], .07, M({ color: 0xffb050, emissive: 0xff7010, emissiveIntensity: 1.3 }), "slag", null, .5);
      var sp = K.grp(FX + 3.4, 0, 1.0); K.cyl(.55, .4, .8, mt.dark, 0, .4, 0, 20, sp); var sq = K.cyl(.5, .5, .05, M({ color: 0xffb050, emissive: 0xff7010, emissiveIntensity: 1.2 }), 0, .78, 0, 20, sp); sq.userData.keep = 1; K.info(K.shadow(sp), "Шлак ковшы", "Сұйық шлак летка арқылы ковшқа құйылады.");
      var fp = K.grp(FX + 3.4, 0, -1.6); K.cyl(.4, .3, .5, mt.dark, 0, .25, 0, 20, fp); K.info(fp, "Феррофосфор қалыбы", "Ауыр феррофосфор бөлек летка арқылы шығарылады.");
      K.worker(function (t) { return [FX + 4.4, 0, 1.6 + .2 * Math.sin(t * .4), Math.PI, 1]; }, 0, { heat: 1, title: "Пеш жұмысшысы", text: "Летканы ашып, шлак пен феррофосфордың шығуын бақылайды." });
      /* ===== Газ: пештен → электрсүзгі → конденсаторлар ===== */
      var gM = M({ color: 0x8a8f94, metalness: .5, roughness: .5 });
      K.pipe([[FX + 1.2, 3.4, -.6], [FX + 1.6, 4.6, -.6], [2.6, 4.6, 0], [3.0, 4.2, 0]], .22, gM, "gas");
      var esp = K.grp(3.6, 0, 0); K.box(1.4, 3.2, 1.6, M({ color: 0xa0a8b0, metalness: .5, roughness: .45 }), 0, 2.4, 0, esp); K.cyl(.6, .2, .8, M({ color: 0xa0a8b0 }), 0, .5, 0, 4, esp).rotation.y = Math.PI / 4; [[-.6, -.7], [.6, -.7], [-.6, .7], [.6, .7]].forEach(function (q) { K.box(.12, .9, .12, mt.blue, q[0], .45, q[1], esp); });
      K.info(K.shadow(esp), "Электрсүзгі", "Газдағы шаң электр өрісінде зарядталып, пластиналарға жабысады.");
      K.pipe([[4.3, 3.6, 0], [5.6, 3.6, 0], [5.6, 6.6, 0]], .2, gM, "gas");
      var cond = []; [[5.6, 0], [7.4, 0]].forEach(function (q, i) {
        var g = K.grp(q[0], 0, q[1]);
        var f1 = K.cyl(.55, .55, 5.6, M({ color: 0xb8c0c8, metalness: .5, roughness: .4 }), 0, 3.2, 0, 32, g); fullObs.push(f1);
        var c1 = new T.Mesh(new T.CylinderGeometry(.55, .55, 5.6, 32, 1, true, P0, PL), M({ color: 0xb8c0c8, metalness: .5, roughness: .4 })); c1.position.y = 3.2; g.add(c1); cutObs.push(c1);
        K.cyl(.55, .3, .5, M({ color: 0xb8c0c8 }), 0, .2, 0, 32, g);
        K.info(c1, "Конденсатор", "Ішінде су шашыратылады: фосфор буы суып, сұйық тамшыларға айналады да, сумен бірге төмен ағады.");
        cond.push(g);
      });
      K.pipe([[5.6, 6.2, -.4], [6.5, 6.8, -.4], [7.4, 6.2, -.4]], .16, gM, "gas");
      K.pipe([[7.4, 6.0, .3], [8.6, 7.2, -1.6], [8.6, 7.4, -3]], .14, gM, "gas");
      var flare = K.cyl(.15, .2, 7.2, mt.steel, 8.6, 3.6, -3, 12); s.add(flare); var fl = H.glowSprite(ctx, 0xffa040, 1.6, .9); fl.position.set(8.6, 7.6, -3); s.add(fl); K.vis([fl], "ext real");
      K.frame(function (dt, t) { var q = 1 + .2 * Math.sin(t * 9) + .1 * Math.sin(t * 23); fl.scale.set(1.4 * q, 1.8 * q, 1); });
      K.smoke(8.6, 8.3, -3, { n: 18, op: .35, h: 3.5, size: .8, col: 0xb0aca6 });
      K.info(flare, "CO алауы", "Конденсацияланбаған CO жағылады не отын ретінде пайдаланылады.");
      /* су шашырату тамшылары (конденсаторда) */
      var DN = 140, drp = H.pts(DN, .06, ctx.glow, true); drp.userData.keep = 1; s.add(drp); var DD = []; for (var di = 0; di < DN; di++) DD.push({ k: rnd(di * 2.3), c: di % 2, a: P0 + rnd(di + 4) * PL, r: rnd(di + 9) * .45 });
      var dc = drp.geometry.attributes.color.array; for (var q = 0; q < DN; q++) { var yel = q % 5 === 0; dc[q * 3] = yel ? 1 : .55; dc[q * 3 + 1] = yel ? .95 : .85; dc[q * 3 + 2] = yel ? .55 : 1; } drp.geometry.attributes.color.needsUpdate = true;
      K.vis([drp], "real xray bp");
      K.frame(function (dt) { if (!drp.visible) return; var pp2 = drp.geometry.attributes.position.array; for (var i = 0; i < DN; i++) { var d = DD[i]; d.k += dt * .35; if (d.k > 1) d.k -= 1; pp2[i * 3] = [5.6, 7.4][d.c] + d.r * Math.sin(d.a); pp2[i * 3 + 1] = 5.8 - d.k * 5.2; pp2[i * 3 + 2] = d.r * Math.cos(d.a); } drp.geometry.attributes.position.needsUpdate = true; });
      /* ===== Фосфор жинағыш және резервуарлар ===== */
      K.pipe([[5.6, .2, .5], [7.4, .2, .5], [9.0, .3, .5]], .1, M({ color: 0x6aa0c8 }), "water", null, .5);
      var sump = K.grp(9.6, 0, 0); var sb = K.box(2.0, 1.2, 1.6, M({ color: 0x8a9aa8, metalness: .4, roughness: .5 }), 0, .6, -.0, sump); fullObs.push(sb);
      var sbC = K.grp(0, 0, 0, sump); K.box(2.0, 1.2, .1, M({ color: 0x8a9aa8 }), 0, .6, -.75, sbC); [-1, 1].forEach(function (x) { K.box(.1, 1.2, 1.6, M({ color: 0x8a9aa8 }), x, .6, 0, sbC); }); K.box(2.0, .1, 1.6, M({ color: 0x8a9aa8 }), 0, .05, 0, sbC); cutObs.push(sbC);
      var p4 = K.box(1.8, .35, 1.4, M({ color: 0xf2e8a0, emissive: 0x5a5010, emissiveIntensity: .3, roughness: .2 }), 0, .28, 0, sbC); var wat = K.box(1.8, .6, 1.4, M({ color: 0x5aa8e0, transparent: true, opacity: .5, roughness: .05 }), 0, .78, 0, sbC);
      K.info(p4, "Сұйық сары фосфор", "Ауыр болғандықтан түбіне шөгеді. Ауада өздігінен тұтанатындықтан, үстін су қабаты жауып тұрады.");
      K.info(wat, "Су қабаты", "Фосфорды ауадан қорғайды.");
      K.shadow(sump);
      K.pipe([[10.6, .3, -.5], [12.0, .3, -2.0], [12.8, .5, -3.4]], .07, M({ color: 0xd8c880 }), "p4", null, .4);
      var tk = K.grp(13.4, 0, -3.4); [-.9, .9].forEach(function (x) { var c = K.cyl(.7, .7, 2.2, mt.white, x, .9, 0, 24, tk); c.rotation.z = Math.PI / 2; c.position.y = .8; }); K.box(4, .3, 2, mt.conc, 0, .15, 0, tk);
      K.info(K.shadow(tk), "Фосфор резервуарлары", "Сұйық фосфор су қабатының астында сақталады.");
      K.worker(function (t) { var u = .5 + .5 * Math.sin(t * .2); return [-10 + u * 20, 0, 4.2]; }, 0xe86a1c);
      K.worker(function (t) { var a = t * .2; return [FX + 2.8 * Math.cos(a), 6.7, 2.8 * Math.sin(a)]; }, 0x2f6db5, { title: "Оператор", text: "Бункерлерден шихтаның берілуін бақылайды." });
      /* Рентген */
      var ht = K.heatTex([[0, "#ffd60a"], [.5, "#ff3b30"], [1, "#ffffff"]]);
      var hb = new T.Mesh(new T.CylinderGeometry(1.9, 1.9, 2.0, 32, 1, true, P0, PL), new T.MeshBasicMaterial({ map: ht, transparent: true, opacity: .35, side: T.DoubleSide, depthWrite: false })); hb.position.set(FX, 2.0, 0); hb.userData.keep = 1; s.add(hb); K.vis([hb], "xray");
      K.xtag("1200–1500 °C", [FX + 3.2, 2.2, .8], "#ffb070");
      K.cutPair(cutObs, fullObs);
      return K.done();
    }
  };
  try { (window.X3LIST || []).forEach(function (l) { if (l[0] === "phos") { l[1] = "Сары фосфор"; l[2] = "Фосфорит + кварцит + кокс → P₄"; } }); } catch (e) {}
  X.phos.v2 = 1;
  if (window.X3INNER) window.X3INNER("phos", { name: "Фосфор пешінің ішінде", steps: [1, 2, 3, 4], c: [-1.5, 2, 0], r: 3.5, by: [0, 10] });
  setTimeout(function () { var c = window.X3CUR; if (c && c.key === "phos" && !c.v2 && c.box && c.box.isConnected && typeof window.chbRR === "function") window.chbRR(); }, 0);
})();
