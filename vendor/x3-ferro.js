/* chembilim · 3D түсіндірме: «Феррохром» (V201, нөлден жаңа, X3K + X3PROC)
   Ферроқорытпа цехы: хромит, кокс, кварцит қоймалары → бункерлер → кенді-термиялық пеш (кесінді) → летка → науа → шөміш →
   құю төсемі (қалыптар) → ұсақтағыш → сұрыпталған феррохром; газ тазарту (қапшықты сүзгі), трансформаторлар, кран, жұмысшылар.
   Дереккөз: Wikipedia «Ferrochrome». */
(function () {
  var X = window.X3D, H = window.X3H; if (!X || !H || !window.THREE || !window.X3K) return;
  var old = X.ferro || {};
  function fr(lead, rows) { return lead + '<span class="x3-fr">' + rows.map(function (r) { return "<i>" + r[0] + "</i><b>" + r[1] + "</b>"; }).join("") + "</span>"; }
  var FX = 0;
  var jr = old.journey ? JSON.parse(JSON.stringify(old.journey)) : null;
  if (jr) jr.path = [[FX - 1.2, 7.4, .9], [FX - .9, 4.0, .8], [FX - .6, 2.8, .7], [FX - .4, 2.0, .6], [FX - .2, 1.5, .5], [FX + .6, 1.1, .5], [FX + 2.4, 1.0, .6], [FX + 3.6, .9, .7], [FX + 5.2, .9, .7], [FX + 6.2, 1.2, .6]];

  X.ferro = {
    q: "Феррохром", theme: "warm", bg: ["#2c2a27", "#090807"], fov: 34, exposure: 1.0, dmin: 1.4, dmax: 64,
    mode0: "ext", free: { az: .26, el: .15, d: 30, tg: [1, 3.8, 0], bx: [-16, 18], bz: [-10, 10], by: [0, 12] },
    kz: old.kz, micro: old.micro, journey: jr,
    tags: [
      { p: [-11, 1.0, 2.8], t: "Хромит", u: "FeCr₂O₄ · Хромтау", c: "#3a3330" },
      { p: [-11, 1.0, -.6], t: "Кокс", u: "C · тотықсыздандырғыш", c: "#555" },
      { p: [-11, 1.0, -4], t: "Кварцит", u: "SiO₂ · шлак түзуші", c: "#e8e4dc" },
      { p: [FX, 2.4, .4], t: "Кенді-термиялық пеш", u: "үш электрод · доға ≈2800 °C", c: "#ff8a30" },
      { p: [FX, 1.0, .4], t: "Феррохром балқымасы", u: "Fe + Cr (50–70 % Cr)", c: "#c8ccd0" },
      { p: [FX + 3.6, 1.0, .7], t: "Шөміш", u: "металл мен шлак", c: "#ffb050" },
      { p: [FX + 7.2, .5, -1.6], t: "Құю төсемі", u: "қалыптарда суиды", c: "#c8ccd0" },
      { p: [FX + 11, 1.8, -1.6], t: "Ұсақтағыш", u: "кесек феррохром", c: "#9aa0a6" },
      { p: [FX - 5, 2.0, -2.6], t: "Трансформаторлар", u: "", c: "#5ab0ff" },
      { p: [FX + 4, 5.6, -5], t: "Газ тазарту", u: "қапшықты сүзгі · CO", c: "#9fb6c8" }
    ],
    steps: [
      { t: "Шикізат", d: fr("Феррохромның шикізаты — хром кені.", [["Хромит", "FeCr₂O₄ — хром мен темірдің оксиді"], ["Кокс, көмір", "тотықсыздандырғыш"], ["Кварцит", "SiO₂ — шлак түзуге көмектеседі"], ["Қазақстанда", "хромит Хромтау маңында өндіріледі"]]), cam: [-.45, .25, 12], tg: [-9.6, 1.2, -.6], hl: [[-11, 2.8, 1.6], [-11, -.6, 1.6], [-11, -4, 1.6]], fl: ["feed"] },
      { t: "Пеш және доға", d: fr("Шихта пешке беріліп, үш электрод арқылы өтетін токпен балқиды.", [["Электродтар", "үш көміртек электрод, үш фазалы ток"], ["Доға", "≈2800 °C"], ["Электр", "өте көп жұмсалады — өндірістің негізгі шығыны"]]), cam: [.15, .2, 12], tg: [FX, 3.2, 0], hl: [[FX, 0, 3.0]], fl: ["feed"] },
      { t: "Хромит тотықсызданады", d: fr("Көміртек хромиттегі оттекті тартып алады — темір мен хром бірге балқиды.", [["Реакция", "FeCr₂O₄ + 4C → Fe + 2Cr + 4CO"], ["Өнім", "феррохром — темір мен хром қорытпасы, 50–70 % Cr"], ["Газ", "CO бөлінеді"]]), cam: [.08, .12, 8], tg: [FX, 1.9, 0], band: [[1.2, 3.0, 0xff8a30, FX, 0, 2.0]], fl: [] },
      { t: "Металл және шлак", d: fr("Пештің түбінде ауыр феррохром, оның үстінде жеңіл шлак жиналады.", [["Шлак", "кеннің бос жынысы мен кварциттен"], ["Феррохром", "ауыр — төменде"], ["Шығару", "екеуі летка арқылы бірге шығады"]]), cam: [.1, .1, 7], tg: [FX, 1.3, 0], band: [[.85, 1.6, 0xffb050, FX, 0, 2.0]], fl: [] },
      { t: "Шығару", d: fr("Летка ашылып, металл мен шлак науамен шөмішке ағады.", [["Науа", "отқа төзімді"], ["Шөміш", "шлак жоғарғы жағынан төгіледі, металл қалады"], ["Жұмысшылар", "жылу шағылыстыратын киім мен бет қалқанын киеді"]]), cam: [.35, .15, 9], tg: [FX + 3, 1.2, .6], hl: [[FX + 3.6, .7, 1.2]], fl: ["metal"] },
      { t: "Құю және ұсақтау", d: fr("Феррохром құю төсеміне құйылып суиды, сосын ұсақталып, сұрыпталады.", [["Құю", "таяз қалыптарда суиды"], ["Ұсақтау", "кесектерге бөлінеді"], ["Сұрыптау", "өлшемі мен құрамы бойынша"]]), cam: [.45, .25, 12], tg: [FX + 8.6, 1, -1.6], hl: [[FX + 7.2, -1.6, 2.0], [FX + 11, -1.6, 1.4]], fl: ["metal"] },
      { t: "Газды тазарту", d: fr("Пештен шыққан газ (негізінен CO) шаңнан тазартылады.", [["Сүзгі", "қапшықты сүзгі шаңды ұстайды"], ["CO", "отын ретінде пайдаланылады не жағылады"], ["Экология", "шаң ауаға шықпауы керек"]]), cam: [.2, .3, 16], tg: [FX + 3, 4, -4], hl: [[FX + 4, -5, 1.6]], fl: ["gas"] },
      { t: "Қолданылуы", d: fr("Феррохром — тот баспайтын болаттың негізгі шикізаты.", [["Үлесі", "әлемдегі феррохромның 80 %-дан астамы тот баспайтын болатқа"], ["Тот баспайтын болат", "көбіне ≈18 % Cr"], ["Өндірушілер", "негізінен Оңтүстік Африка, Қазақстан, Үндістан"]]), cam: [.2, .35, 28], tg: [1, 3, 0], fl: [] }
    ],
    labels: [
      { p: [-11, 1.0, 2.8], t: "Хромит", u: "FeCr₂O₄", o: [-40, -40], s: [0] },
      { p: [-11, 1.0, -.6], t: "Кокс", u: "C", o: [-60, -10], s: [0] },
      { p: [-11, 1.0, -4], t: "Кварцит", u: "SiO₂", o: [-40, 30], s: [0] },
      { p: [FX, 6.2, .8], t: "Электрод", u: "", o: [70, -30], s: [1] },
      { p: [FX, 1.75, .6], t: "Доға", u: "≈2800 °C", o: [-90, -30], s: [1] },
      { p: [FX - .6, 2.6, .9], t: "Шихта", u: "хромит + кокс + кварцит", o: [-90, 10], s: [2] },
      { p: [FX + .6, 1.8, .9], t: "CO ↑", u: "", o: [80, -40], s: [2] },
      { p: [FX, 1.4, .6], t: "Шлак", u: "", o: [-90, -20], s: [3] },
      { p: [FX, 1.0, .6], t: "Феррохром", u: "50–70 % Cr", o: [80, 20], s: [3] },
      { p: [FX + 2.4, 1.0, .6], t: "Летка → науа", u: "", o: [-40, -50], s: [4] },
      { p: [FX + 3.6, 1.0, .7], t: "Шөміш", u: "", o: [60, -30], s: [4] },
      { p: [FX + 7.2, .5, -1.6], t: "Құю төсемі", u: "", o: [-60, -30], s: [5] },
      { p: [FX + 11, 1.8, -1.6], t: "Ұсақтағыш", u: "", o: [60, -30], s: [5] },
      { p: [FX + 4, 5.6, -5], t: "Қапшықты сүзгі", u: "шаң ұсталады", o: [60, -30], s: [6] }
    ],
    build: function (ctx) {
      var S = X.ferro, K = window.X3K(ctx, S, { mood: "dusk", pad: [36, 20, 0, -1], scol: { feed: 0x6a5a50, metal: 0xffb050, gas: 0xc8c8c8 }, shadow: [-18, 18, 14, -12] });
      var T = K.T, s = K.s, M = K.M, rep2 = K.rep2, rnd = K.rnd, mt = K.m, P0 = K.P0, PL = K.PL;
      var cutObs = [], fullObs = [];
      [[2.8, 0x3a3330, "Хромит", "Хром кені (FeCr₂O₄) — қара, ауыр кесектер."], [-.6, 0x2e2b29, "Кокс", "Тотықсыздандырғыш."], [-4, 0xe8e4dc, "Кварцит", "SiO₂ — шлак түзуші."]].forEach(function (q) { var pl = new T.Mesh(new T.ConeGeometry(1.5, 1.4, 20, 2), M({ color: q[1], roughness: .95, map: rep2(H.texConcrete(), 2, 2) })); pl.position.set(-11, .7, q[0]); s.add(K.shadow(pl)); K.info(pl, q[2], q[3]); });
      var A0 = new T.Vector3(-9.2, .5, 0), A1 = new T.Vector3(FX - 2.0, 7.8, 0), dB = A1.clone().sub(A0), LB = dB.length();
      var gal = K.box(LB, .4, 1.0, M({ color: 0x9a9fa5, metalness: .5, roughness: .5 }), 0, 0, 0); gal.position.copy(A0).lerp(A1, .5).add(new T.Vector3(0, -.3, 0)); gal.rotation.z = Math.atan2(dB.y, dB.x); s.add(K.shadow(gal)); K.info(gal, "Конвейер", "Шихта бункерлерге жеткізіледі.");
      for (var lg = 0; lg < 3; lg++) { var pp = A0.clone().lerp(A1, .2 + lg * .27); K.box(.2, pp.y - .4, .2, mt.blue, pp.x, (pp.y - .4) / 2, 0); }
      var NB = 36, lumps = new T.InstancedMesh(new T.DodecahedronGeometry(.1, 0), M({ color: 0xffffff, roughness: .9 }), NB), LU = [], mL = new T.Matrix4(), vL = new T.Vector3(), cL = new T.Color();
      for (var l = 0; l < NB; l++) { LU.push(l / NB); cL.setHex([0x3a3330, 0x2e2b29, 0xe8e4dc][l % 3]); lumps.setColorAt(l, cL); } s.add(lumps);
      K.frame(function (dt) { for (var l = 0; l < NB; l++) { LU[l] = (LU[l] + dt * .03) % 1; vL.copy(A0).lerp(A1, LU[l]); mL.makeRotationY(l); mL.setPosition(vL.x, vL.y + .08, (l % 3 - 1) * .2); lumps.setMatrixAt(l, mL); } lumps.instanceMatrix.needsUpdate = true; });
      var F = K.eaf(FX, 0, { charge: [[0x3a3330, .55], [0x2e2b29, .3], [0xe8e4dc, .15]], metalC: 0xc8ccd0, metalE: 0xff6a10, name: "Ферроқорытпа пеші", text: "Кенді-термиялық электр пеші. Хромит, кокс және кварцит үш электрод арқылы өтетін токпен балқиды; доға ≈2800 °C.", metalName: "Феррохром балқымасы", metalText: "Темір мен хромның сұйық қорытпасы (50–70 % Cr). Ауыр — пештің түбінде.", slagText: "Кеннің бос жынысы мен кварциттен түзілген шлак.", chargeText: "Хромит (қара-қоңыр), кокс (қара), кварцит (ақ) кесектері." });
      F.cut.forEach(function (o) { cutObs.push(o); }); F.full.forEach(function (o) { fullObs.push(o); });
      var tr = K.grp(FX - 5, 0, -2.6); [0, 1.4, 2.8].forEach(function (z) { K.box(1.0, 1.4, 1.0, M({ color: 0x5b7a99, metalness: .4, roughness: .5 }), 0, .7, z, tr); for (var f = 0; f < 5; f++) K.box(.04, 1.0, .9, mt.dark, -.52, .7, z - .4 + f * .2, tr); });
      K.info(K.shadow(tr), "Пеш трансформаторлары", "Электродтарға үлкен ток береді.");
      /* летка → науа → шөміш */
      var launder = K.box(2.0, .2, .4, M({ color: 0x3a2e28, roughness: .9 }), FX + 2.9, 1.15, .6); s.add(launder); launder.rotation.z = -.15;
      var lq = K.box(1.9, .04, .25, K.melt({ dir: [.7, 0, 0], scale: 5, crust: .28, power: 2.4 }), FX + 2.9, 1.27, .6); lq.rotation.z = -.15; lq.userData.keep = 1; s.add(lq);
      var ladle = K.grp(FX + 4.2, 0, .7); K.cyl(.75, .55, 1.1, M({ color: 0x5a5550, metalness: .5, roughness: .6 }), 0, .6, 0, 24, ladle); var lsurf = K.cyl(.7, .7, .05, K.melt({ dir: [.05, 0, .05], scale: 4, crust: .3, power: 1.9 }), 0, 1.12, 0, 24, ladle); lsurf.userData.keep = 1;
      [-.8, .8].forEach(function (x) { K.box(.08, .4, .2, mt.steel, x, 1.0, 0, ladle); });
      K.info(K.shadow(ladle), "Шөміш", "Металл мен шлак летка арқылы шөмішке құйылады.");
      K.pipe([[FX + 2.2, 1.3, .6], [FX + 3.6, 1.1, .6], [FX + 4.2, 1.2, .7]], .001, mt.steel, "metal", null, .5);
      var sp = 60, spk = H.pts(sp, .08, ctx.glow, true); spk.userData.keep = 1; s.add(spk); var SPD = []; for (var i = 0; i < sp; i++) SPD.push({ k: rnd(i * 2.2), vx: rnd(i + 1) - .3, vz: rnd(i + 5) - .5, vy: .5 + rnd(i + 9) }); var sc2 = spk.geometry.attributes.color.array; for (var q = 0; q < sp; q++) { sc2[q * 3] = 1; sc2[q * 3 + 1] = .75; sc2[q * 3 + 2] = .3; } spk.geometry.attributes.color.needsUpdate = true;
      K.vis([spk], "ext real");
      K.frame(function (dt) { var pp2 = spk.geometry.attributes.position.array; for (var i = 0; i < sp; i++) { var d = SPD[i]; d.k += dt * .9; if (d.k > 1) d.k -= 1; pp2[i * 3] = FX + 4.2 + d.vx * d.k * 1.4; pp2[i * 3 + 1] = 1.2 + d.vy * d.k * 1.2 - d.k * d.k * 1.2; pp2[i * 3 + 2] = .7 + d.vz * d.k * 1.4; } spk.geometry.attributes.position.needsUpdate = true; });
      K.worker(function (t) { return [FX + 3.0, 0, 1.8 + .2 * Math.sin(t * .4), Math.PI, 1]; }, 0, { heat: 1, tool: 1, title: "Балқытушы", text: "Летканы ашып, металдың ағуын бақылайды. Жылу шағылыстыратын киім киеді." });
      /* құю төсемі және кран */
      var bed = K.grp(FX + 7.2, 0, -1.6); K.box(3.6, .2, 2.4, M({ color: 0x5a5048, roughness: 1 }), 0, .1, 0, bed);
      for (var mb = 0; mb < 6; mb++) { var mx = -1.2 + (mb % 3) * 1.2, mz = -.6 + Math.floor(mb / 3) * 1.2; K.box(1.0, .15, 1.0, mt.dark, mx, .27, mz, bed); var cast = K.box(.9, .08, .9, mb < 2 ? M({ color: 0xffb050, emissive: 0xff7010, emissiveIntensity: 1.0 }) : M({ color: 0x9aa0a6, metalness: .8, roughness: .35 }), mx, .36, mz, bed); }
      K.info(K.shadow(bed), "Құю төсемі", "Феррохром таяз қалыптарда суиды.");
      var cr = K.grp(FX + 6, 0, 0); [[-3, -3.6], [3, -3.6], [-3, 3.6], [3, 3.6]].forEach(function (q) { K.box(.25, 5.2, .25, mt.blue, q[0], 2.6, q[1], cr); }); [-3.6, 3.6].forEach(function (z) { K.box(6.3, .3, .3, mt.yel, 0, 5.2, z, cr); }); var brg = K.grp(0, 5.4, 0, cr); K.box(.35, .35, 7.4, mt.yel, 0, 0, 0, brg); var hook = K.grp(0, 0, 0, brg); K.box(.03, 2.6, .03, mt.dark, 0, -1.3, 0, hook); K.box(.4, .2, .2, mt.steel, 0, -2.6, 0, hook);
      K.frame(function (dt, t) { brg.position.x = 2.4 * Math.sin(t * .1); hook.position.z = 1.2 * Math.sin(t * .17); });
      K.info(K.shadow(cr), "Кран", "Шөмішті құю төсеміне тасиды, суыған феррохромды көтереді.");
      var crs = K.grp(FX + 11, 0, -1.6); K.box(1.6, 1.4, 1.4, M({ color: 0x6a7a5a, metalness: .4, roughness: .5 }), 0, .7, 0, crs); K.cyl(.7, .3, .8, M({ color: 0x6a7a5a }), 0, 1.8, 0, 4, crs).rotation.y = Math.PI / 4;
      var jaw = K.grp(0, 1.1, 0, crs); K.box(.1, .6, 1.0, mt.steel, -.2, 0, 0, jaw); K.frame(function (dt, t) { jaw.position.x = .12 * Math.sin(t * 3); });
      for (var pc = 0; pc < 14; pc++) K.box(.15 + rnd(pc) * .1, .1, .15, M({ color: 0x9aa0a6, metalness: .8, roughness: .35 }), FX + 12.4 + rnd(pc + 3) * .8, .06, -1.6 + (rnd(pc + 7) - .5) * 1.2);
      K.info(K.shadow(crs), "Ұсақтағыш", "Суыған феррохромды кесектерге бөледі.");
      /* газ тазарту */
      K.pipe([[FX + 1.2, 3.4, -.6], [FX + 1.6, 5.6, -2], [FX + 3, 5.6, -5]], .22, M({ color: 0x8a8f94, metalness: .5 }), "gas");
      var bag = K.grp(FX + 4, 0, -5); K.box(2.6, 3.2, 1.6, M({ color: 0xa0a8b0, metalness: .5, roughness: .45 }), 0, 3.0, 0, bag); for (var h = 0; h < 4; h++) K.cyl(.35, .1, .7, M({ color: 0xa0a8b0 }), -.95 + h * .63, 1.05, 0, 4, bag); [[-1.2, -.7], [1.2, -.7], [-1.2, .7], [1.2, .7]].forEach(function (q) { K.box(.12, 1.4, .12, mt.blue, q[0], .7, q[1], bag); });
      K.info(K.shadow(bag), "Қапшықты сүзгі", "Газ мата қапшықтардан өтеді — шаң ұсталады.");
      K.sparks({ p: [FX + 4.1, 1.25, .7], v: [.2, 2, .1], spread: 1.7, n: 110, life: 1 }); K.glow([FX + 4.1, 1.3, .7], 3.2, 0xff8a30, .8); K.lamp([FX + 3.8, 2.1, 1.1], 0xff7a26, 12, 12);
      K.smoke(FX + 5.6, 5.0, -5, { n: 22, op: .45, h: 4, size: .95, col: 0xb4b0aa });
      K.worker(function (t) { var u = .5 + .5 * Math.sin(t * .2); return [-8 + u * 18, 0, 4.0]; }, 0xe86a1c);
      K.worker(function (t) { var a = t * .2; return [FX + 2.8 * Math.cos(a), 6.7, 2.8 * Math.sin(a)]; }, 0x2f6db5, { title: "Оператор", text: "Шихтаның берілуін және электродтардың орнын бақылайды." });
      var ht = K.heatTex([[0, "#ffd60a"], [.5, "#ff3b30"], [1, "#ffffff"]]);
      var hb = new T.Mesh(new T.CylinderGeometry(1.9, 1.9, 2.0, 32, 1, true, P0, PL), new T.MeshBasicMaterial({ map: ht, transparent: true, opacity: .35, side: T.DoubleSide, depthWrite: false })); hb.position.set(FX, 2.0, 0); hb.userData.keep = 1; s.add(hb); K.vis([hb], "xray");
      K.xtag("доға ≈2800 °C", [FX + 3.2, 2.2, .8], "#ffb070");
      K.cutPair(cutObs, fullObs);
      return K.done();
    }
  };
  try { (window.X3LIST || []).forEach(function (l) { if (l[0] === "ferro") { l[1] = "Феррохром"; l[2] = "Хромит + кокс → Fe–Cr қорытпасы"; } }); } catch (e) {}
  X.ferro.v2 = 1;
  /* «Негізгі ақпарат»: сайттың алдыңғы нұсқасындағы (V188) мәтін мен жазулар, жаңа модельде */
  if (window.X3INNER) window.X3INNER("ferro", {"q": "Феррохром қалай балқытылады?", "steps": [{"t": "Ферроқорытпа цехы", "d": "<b>Феррохром</b> — темір мен хромның қорытпасы. Ол хром кенінен (хромиттен) <b>кенді-термиялық электр пешінде</b> алынады. Ортада пеш, оңда шөміш пен құймалар.", "cam": [0.2, 0.3, 24], "tg": [1, 2.5, 0]}, {"t": "Шихта", "d": "Пешке <b>хромит концентраты (FeCr₂O₄)</b>, <b>кокс</b> (тотықсыздандырғыш) және <b>кварцит</b> (шлак түзуші) беріледі. Хромит Хромтау маңында өндіріледі.", "cam": [0.15, 0.4, 10], "tg": [0, 2.4, 0]}, {"t": "Электродтар мен доға", "d": "Пешке үш үлкен электрод батырылған. Олардан өткен күшті ток шихта мен балқыма арқылы жүріп, оны <b>1600 °C</b>-тан жоғары қыздырады.", "cam": [0.1, 0.18, 9], "tg": [0, 2, 0]}, {"t": "Тотықсыздану", "d": "Көміртек хромит құрамындағы оттекті тартып алады: <b>FeCr₂O₄ + 4C → Fe + 2Cr + 4CO</b>. Темір мен хром бірге балқып, <b>феррохром</b> түзіледі (жоғары көміртекті феррохромда хромның үлесі көбіне 60 %-дан жоғары).", "ref": 2}, {"t": "Шығару және қолданылуы", "d": "Балқыма мен шлак летка арқылы шөмішке шығарылады, құймаларға құйылып, ұсақталады. Феррохром <b>тот баспайтын болат</b> алуда қолданылады: мұндай болатта кемінде шамамен 10,5 % хром болады.", "cam": [0.4, 0.2, 14], "tg": [5, 1, -0.5]}], "labels": [{"p": [0, 1.8, 0.6], "t": "FeCr₂O₄ + 4C → Fe + 2Cr + 4CO", "u": "1600 °C-тан жоғары", "o": [-120, 30], "s": [0, 3], "hot": 1}, {"p": [0, 6.2, 0.8], "t": "Электродтар", "u": "үш фазалы ток", "o": [-80, -30], "s": [0, 2]}, {"p": [-0.6, 2.6, 0.9], "t": "Шихта", "u": "хромит, кокс, кварцит", "o": [-90, -10], "s": [1]}, {"p": [0.8, 3.2, 0.6], "t": "CO газы", "u": "тазартылып, отын ретінде", "o": [70, -30], "s": [3]}, {"p": [3.6, 1, 0.7], "t": "Шөміш", "u": "сұйық феррохром", "o": [60, -30], "s": [0, 4], "hot": 1}, {"p": [7.2, 0.5, -1.6], "t": "Құймалар", "u": "ұсақталып, сұрыпталады", "o": [60, 10], "s": [4]}]});
  setTimeout(function () { var c = window.X3CUR; if (c && c.key === "ferro" && !c.v2 && c.box && c.box.isConnected && typeof window.chbRR === "function") window.chbRR(); }, 0);
})();
