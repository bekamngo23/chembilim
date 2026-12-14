/* MECH-BEGIN */
/* chembilim · Органика: SN1 және SN2 механизмдері (V238).
   VIZ.sn_mech — электрон жұбының бағдаршасын студент өзі салады; VIZ.sn_pick — шартқа қарай механизмді болжау.
   Сандық мәндер (нуклеофилдердің салыстырмалы жылдамдығы, еріткіш әсері) — OpenStax «Organic Chemistry» 11.3, 11.5.
   Энергия сызбасы сапалық: биіктіктері өлшенген мән емес. */
(function boot(n) {
  if (window.CHB_MECH) return;
  if (typeof CRS === "undefined" || !CRS.org || !CRS.org.L || typeof VIZ === "undefined") { if ((n || 0) < 400) setTimeout(function () { boot((n || 0) + 1); }, 50); return; }
  window.CHB_MECH = 1;

  /* ---------------- Геометрия ----------------
     C ортада; кетуші топ бастапқыда оң жақта. Орынбасарлар: [жоғары (жазықтықта), бізге қарай (сына), бізден әрі (үзік)].
     s = 0 — сол жаққа еңкейген тетраэдр, 0,5 — жазық, 1 — оң жаққа еңкейген (айналған). */
  var CX = 240, CY = 150, R = 88;
  function subPos(i, s) {
    var c = 1 - 2 * s;
    return i === 0 ? [CX - .34 * c * R, CY - .95 * R] : i === 1 ? [CX + (-.36 * c - .24) * R, CY + .88 * R] : [CX + (-.36 * c + .32) * R, CY + .66 * R];
  }
  var RX = {
    sn2a: { kind: 2, name: "CH₃Br + OH⁻", subs: ["H", "H", "H"], nu: "HO", nuT: "OH⁻",
      eq: "CH₃Br + OH⁻ → CH₃OH + Br⁻", rate: "v = k·[CH₃Br]·[OH⁻]",
      end: "Метил тобында үш бірдей H тұр, сондықтан айналу өнімнің атауын өзгертпейді. Айналуды көру үшін «2-бромбутан» мысалын ашыңыз." },
    sn2b: { kind: 2, name: "(S)-2-бромбутан + HS⁻", subs: ["C₂H₅", "CH₃", "H"], nu: "HS", nuT: "HS⁻",
      eq: "C₄H₉Br + HS⁻ → C₄H₉SH + Br⁻", rate: "v = k·[C₄H₉Br]·[HS⁻]",
      end: "(S)-2-бромбутаннан (R)-бутан-2-тиол түзілді: конфигурация толық айналды (Вальден айналуы)." },
    sn1a: { kind: 1, name: "(CH₃)₃CBr + H₂O", subs: ["CH₃", "CH₃", "CH₃"],
      eq: "(CH₃)₃CBr + 2H₂O → (CH₃)₃COH + H₃O⁺ + Br⁻", rate: "v = k·[(CH₃)₃CBr]",
      end: { L: "Үш орынбасар бірдей, сондықтан су қай жақтан келсе де, өнім біреу: 2-метилпропан-2-ол.", R: "Үш орынбасар бірдей, сондықтан су қай жақтан келсе де, өнім біреу: 2-метилпропан-2-ол." } },
    sn1b: { kind: 1, name: "(S)-3-бром-3-метилгексан + H₂O", subs: ["C₃H₇", "C₂H₅", "CH₃"],
      eq: "C₇H₁₅Br + 2H₂O → C₇H₁₅OH + H₃O⁺ + Br⁻", rate: "v = k·[C₇H₁₅Br]",
      end: { L: "Су сол жақтан, яғни Br⁻ кеткен жаққа қарсы беттен келді: (R)-3-метилгексан-3-ол түзілді. ", R: "Су оң жақтан, яғни Br⁻ тұрған беттен келді: (S)-3-метилгексан-3-ол түзілді. " },
      rac: "Карбокатион жазық, сондықтан екі шабуыл да мүмкін: нәтижесінде R мен S-тің қоспасы шығады. Іс жүзінде айналған өнім сәл көбірек болуы мүмкін: Br⁻ өз жағын біраз уақыт көлегейлейді." }
  };

  /* Кадр: атомдар {id:[x,y,мәтін,заряд,мөлдірлік,жұп бұрышы°|null]}, байланыстар {id:[a,b,мөлдірлік,түрі]} */
  function base(rx, s) {
    var f = { s: s, a: { C: [CX, CY, "C", "", 1, null] }, b: {} };
    for (var i = 0; i < 3; i++) { var p = subPos(i, s); f.a["r" + i] = [p[0], p[1], rx.subs[i], "", 1, null]; f.b["cr" + i] = ["C", "r" + i, 1, i === 0 ? "s" : i === 1 ? "w" : "h"]; }
    return f;
  }
  function water(f, side, stage, o) {
    var k = side === "R" ? -1 : 1, X = function (x) { return k === 1 ? x : 480 - x; };
    var ox = stage ? 148 : 66, hx = stage ? 112 : 32;
    f.a["o" + side] = [X(ox), CY, "O", stage === 1 ? "+" : "", o, stage ? null : (k === 1 ? 0 : 180)];
    f.a["h" + side] = [X(hx), CY - (stage ? 40 : 30), "H", "", o, null];
    f.a["x" + side] = [X(hx), CY + (stage ? 40 : 30), "H", "", stage === 2 ? 0 : o, null];
    f.b["oh" + side] = ["o" + side, "h" + side, o, "s"]; f.b["ox" + side] = ["o" + side, "x" + side, stage === 2 ? 0 : o, "s"];
    f.b["co" + side] = ["C", "o" + side, stage ? 1 : 0, "s"];
  }
  function frames(rx) {
    var f, o = [];
    if (rx.kind === 2) {
      f = base(rx, 0); f.a.C[3] = "δ+"; f.a.lg = [CX + 94, CY, "Br", "δ−", 1, null]; f.a.nu = [62, CY, rx.nu, "−", 1, 0]; f.b.cl = ["C", "lg", 1, "s"]; f.b.cn = ["C", "nu", 0, "s"]; o.push(f);
      f = base(rx, .5); f.ts = 1; f.a.lg = [CX + 118, CY, "Br", "δ−", 1, null]; f.a.nu = [CX - 118, CY, rx.nu, "δ−", 1, null]; f.b.cl = ["C", "lg", 1, "p"]; f.b.cn = ["C", "nu", 1, "p"]; o.push(f);
      f = base(rx, 1); f.a.lg = [430, CY, "Br", "−", 1, null]; f.a.nu = [CX - 94, CY, rx.nu, "", 1, null]; f.b.cl = ["C", "lg", 0, "s"]; f.b.cn = ["C", "nu", 1, "s"]; o.push(f);
    } else {
      f = base(rx, 0); f.a.C[3] = "δ+"; f.a.lg = [CX + 94, CY, "Br", "δ−", 1, null]; f.b.cl = ["C", "lg", 1, "s"]; water(f, "L", 0, 1); o.push(f);
      f = base(rx, .5); f.a.C[3] = "+"; f.a.lg = [425, 42, "Br", "−", 1, 200]; f.b.cl = ["C", "lg", 0, "s"]; water(f, "L", 0, 1); o.push(f);
    }
    return o;
  }
  /* SN1: карбокатионнан кейінгі кадрлар шабуыл жағына тәуелді */
  function sn1Frame(rx, st, side) {
    var f = base(rx, st === 1 ? .5 : (side === "L" ? 1 : 0)), other = side === "L" ? "R" : "L";
    f.a.lg = [425, 42, "Br", "−", 1, st === 1 ? 200 : null]; if (side === "L" && st > 1) f.a.lg[4] = .55;
    if (st === 1) { f.a.C[3] = "+"; water(f, "L", 0, 1); water(f, "R", 0, 1); return f; }
    water(f, side, st === 2 ? 1 : 2, 1); water(f, other, 0, 0);
    f.a.w = [side === "L" ? 46 : 434, 252, st === 3 ? "H₃O" : "H₂O", st === 3 ? "+" : "", 1, st === 2 ? (side === "L" ? -42 : 258) : null];
    return f;
  }

  var NOE = "Бағдарша атомнан емес, электрон жұбынан басталады: бос жұптан не байланыстан.";
  function steps(rx, side) {
    var N = rx.nuT;
    if (rx.kind === 2) return [{
      t: "Нуклеофил шабуылы", q: "Екі бағдарша салыңыз: жаңа байланыс қалай түзіледі және ескісі қалай үзіледі?",
      need: [["nu", "C"], ["cl", "lg"]], spots: ["nu", "C", "lg", "cl"], e: ["nu", "cl"],
      hint: "Электрон жұбы көп жерден (" + N + ") электрон жетіспейтін δ+ атомға ауысады. C бесінші толық байланысты ұстай алмайды, сондықтан C–Br жұбы Br-ға кетеді.",
      bad: { "nu>lg": "Br-да δ− бар, ол нуклеофилді тебеді. Нуклеофилге δ+ заряды бар атом керек.", "nu>cl": "Бағдарша байланысқа емес, жаңа байланыс түзілетін атомға барады.", "cl>C": "Br электртерістілеу, сондықтан C–Br жұбы C-де қалмай, Br-ға кетеді.", "cl>nu": N + " онсыз да электрон жұбына бай. C–Br жұбы кетуші топқа ауысады.", C: NOE + " Мұндағы C δ+ зарядты, ол жұпты қабылдайды.", lg: "Br бұл қадамда жұп бермейді: ол C–Br байланысының жұбын алып кетеді." },
      ok: "Екі бағдарша бір мезгілде жүреді: " + (rx.nu === "HS" ? "S···C" : "O···C") + " байланысы түзілген сайын C···Br үзіле береді. Аралық зат жоқ, тек өтпелі күй бар." }];
    return [{
      t: "C–Br байланысының үзілуі", q: "Бұл — ең баяу саты. Бір бағдарша салыңыз: C–Br электрон жұбы қайда кетеді?",
      need: [["cl", "lg"]], spots: ["cl", "lg", "C", "oL"], e: ["cl", "oL"],
      hint: "Үшіншілік C-ны үш топ қоршап тұр, су оған жете алмайды. Алдымен байланыс өзі үзіледі: жұпты электртерістілеу атом алады.",
      bad: { "oL>C": "Бұл SN2 жолы болар еді. Мұнда C-ны үш көлемді топ жауып тұр, сондықтан су байланыс үзілгенше күтеді.", "oL>lg": "Br-да δ− бар, ол судың электрон жұбын қабылдамайды.", "oL>cl": "Бағдарша атомға баруы керек. Ал су бұл сатыға әлі қатыспайды.", "cl>C": "Жұп C-де қалса, C⁻ мен Br⁺ түзілер еді. Br электртерістілеу, жұпты сол алады.", "cl>oL": "Суға жұп керек емес: ол өзі донор.", C: NOE, lg: "Br бұл қадамда жұпты қабылдайды, бермейді." },
      ok: "Карбокатион түзілді: C-де 6 электрон, пішіні жазық. Бұл сатыға су қатыспады, сондықтан жылдамдық оның концентрациясына тәуелсіз." }, {
      t: "Судың қосылуы", q: "Карбокатион жазық, екі жағы да ашық. Судың бірін таңдап, бағдарша салыңыз.",
      need: [["oL|oR", "C"]], spots: ["oL", "oR", "C", "lg"], e: ["oL", "oR", "lg"],
      hint: "C⁺ — электрофил, оған электрон жұбы керек. Судың O атомында бос жұп бар. Екі жақтың екеуі де дұрыс.",
      bad: { "lg>C": "Бұл — кері реакция: Br⁻ қайта қосылып, бастапқы зат шығады. Ол шынымен жүреді, бірақ бізге спирт керек.", C: NOE + " C⁺-та бос орбиталь бар, жұп жоқ.", "*": "C⁺-қа электрон жұбы керек: бағдарша сонда аяқталуы тиіс." },
      ok: "Оксоний ионы түзілді: O үш байланыс ұстап тұр, сондықтан заряды +1." }, {
      t: "Протонның бөлінуі", q: "Екінші су молекуласы протонды алып кетеді. Екі бағдарша салыңыз.",
      need: [["w", "x" + side], ["ox" + side, "o" + side]], spots: ["w", "x" + side, "o" + side, "ox" + side], e: ["w", "ox" + side],
      hint: "Су — негіз: жұбымен H-ты алады. O–H байланысының жұбы оң зарядты O-ға қайтып, зарядын жояды.",
      bad: (function () { var b = {}, o = "o" + side, x = "x" + side, l = "ox" + side; b["w>" + o] = "O⁺-та октет толық: ол тағы бір байланыс түзе алмайды. Су H-ты алады."; b["w>" + l] = "Бағдарша байланысқа емес, H атомына барады."; b[l + ">" + x] = "H протон (H⁺) болып кетеді, яғни жұпты алмайды. Жұп O-да қалады."; b[l + ">w"] = "Су жұпты қабылдамайды, керісінше береді."; b[x] = NOE + " H-тың бос жұбы жоқ."; b[o] = "O⁺-тан емес, O–H байланысынан бастаңыз: үзілетін — сол байланыс."; return b; })(),
      ok: "Спирт түзілді. Протонның берілуі өте жылдам, сондықтан жалпы жылдамдыққа әсер етпейді." }];
  }

  var PROF = {
    2: { k: [[0, .42], [.5, 1], [1, .12]], cut: [0, 1], lb: [[.5, "өтпелі күй ‡"]], st: "бастапқы заттар", en: "өнім" },
    1: { k: [[0, .3], [.2, 1], [.36, .72], [.47, .84], [.6, .34], [.72, .48], [1, .1]], cut: [0, .36, .6, 1], lb: [[.2, "‡ ең баяу саты"], [.38, "карбокатион", 1], [.6, "оксоний ионы", 1]], st: "бастапқы заттар", en: "өнім" }
  };
  function ener(P, x) { for (var i = 1; i < P.k.length; i++) if (x <= P.k[i][0]) { var a = P.k[i - 1], b = P.k[i], t = (x - a[0]) / (b[0] - a[0]); return a[1] + (b[1] - a[1]) * (1 - Math.cos(Math.PI * t)) / 2; } return P.k[P.k.length - 1][1]; }
  function lerp(a, b, t) { return a + (b - a) * t; }
  function mixF(A, B, t) {
    if (t <= 0) return A; if (t >= 1) return B;
    var f = { s: 0, a: {}, b: {} }, k, ks = {};
    for (k in A.a) ks[k] = 1; for (k in B.a) ks[k] = 1;
    for (k in ks) { var p = A.a[k], q = B.a[k]; if (!p) { p = q.slice(); p[4] = 0; } if (!q) { q = p.slice(); q[4] = 0; } var h = t < .5 ? p : q; f.a[k] = [lerp(p[0], q[0], t), lerp(p[1], q[1], t), h[2], h[3], lerp(p[4], q[4], t), t < .12 ? p[5] : null, h[6]]; }
    ks = {}; for (k in A.b) ks[k] = 1; for (k in B.b) ks[k] = 1;
    for (k in ks) { var u = A.b[k] || B.b[k], v = B.b[k] || A.b[k], uo = A.b[k] ? u[2] : 0, vo = B.b[k] ? v[2] : 0; f.b[k] = [u[0], u[1], lerp(uo, vo, t), uo === vo && u[3] === v[3] ? u[3] : u[3].charAt(0) === "q" || v[3].charAt(0) === "q" ? "qp" : "p"]; }
    return f;
  }
  function half(tx) { return /^(C₂H₅|C₃H₇|H₂O|H₃O)$/.test(tx) ? 24 : /^CH₃$/.test(tx) ? 18 : tx.length > 1 ? 13 : 8; }
  /* HO, HS: байланысатын атом — оң жақтағы әріп, сондықтан оның ортасы координатада тұрады */
  function txtDx(tx) { return tx === "C₂H₅O" ? -25 : tx === "HO" || tx === "HS" ? -8 : tx === "H₂O" || tx === "H₃O" ? -12 : 0; }
  function n1(x) { return x.toFixed(1); }
  function bondSvg(f, b) {
    var A = f.a[b[0]], B = f.a[b[1]], o = b[2] * Math.min(A[4], B[4]); if (o < .03) return "";
    var dx = B[0] - A[0], dy = B[1] - A[1], d = Math.hypot(dx, dy) || 1, ux = dx / d, uy = dy / d, px = -uy, py = ux;
    var g1 = 12 + Math.abs(ux) * Math.max(0, (txtDx(A[2]) ? 8 : half(A[2])) - 8), tip = txtDx(B[2]) ? 8 : half(B[2]), g2 = 12 + Math.abs(ux) * Math.max(0, tip - 8);
    if (d < g1 + g2 + 4) { g1 = g2 = d / 2 - 2; }
    var x1 = A[0] + ux * g1, y1 = A[1] + uy * g1, x2 = B[0] - ux * g2, y2 = B[1] - uy * g2, op = ' opacity="' + o.toFixed(2) + '"';
    if (b[3] === "w") return '<path class="sn-w"' + op + ' d="M' + n1(x1) + ' ' + n1(y1) + 'L' + n1(x2 + px * 5.5) + ' ' + n1(y2 + py * 5.5) + 'L' + n1(x2 - px * 5.5) + ' ' + n1(y2 - py * 5.5) + 'Z"/>';
    if (b[3] === "h") { var s = ""; for (var i = 0; i < 7; i++) { var t = (i + .5) / 7, w = 1 + 4.5 * t, x = lerp(x1, x2, t), y = lerp(y1, y2, t); s += 'M' + n1(x + px * w) + ' ' + n1(y + py * w) + 'L' + n1(x - px * w) + ' ' + n1(y - py * w); } return '<path class="sn-b"' + op + ' d="' + s + '"/>'; }
    if (b[3].charAt(0) === "q") { x1 -= px * 7; x2 -= px * 7; y1 -= py * 7; y2 -= py * 7; }
    return '<line class="sn-b' + (b[3] === "p" || b[3] === "qp" ? " sn-p" : "") + '"' + op + ' x1="' + n1(x1) + '" y1="' + n1(y1) + '" x2="' + n1(x2) + '" y2="' + n1(y2) + '"/>';
  }
  function atomSvg(id, a) {
    if (a[4] < .03) return "";
    var el = /^(Br|Cl)$/.test(a[2]) ? " br" : /O/.test(a[2]) ? " ox" : /S/.test(a[2]) ? " su" : a[2] === "H" ? " hy" : "", s = '<g opacity="' + a[4].toFixed(2) + '"><text class="sn-a' + el + '" x="' + n1(a[0] + txtDx(a[2])) + '" y="' + n1(a[1] + 7) + '">' + a[2] + '</text>';
    if (a[3]) s += '<text class="sn-q' + (/[−]/.test(a[3]) ? " neg" : " pos") + '" x="' + n1(a[0] + (a[6] ? a[6][0] : id === "C" ? 17 : id === "oR" ? -14 : txtDx(a[2]) ? 16 : half(a[2]) + 7)) + '" y="' + n1(a[1] + (a[6] ? a[6][1] : -11)) + '">' + a[3] + '</text>';
    if (a[5] != null) { var r = a[5] * Math.PI / 180, e = lp(a), px = -Math.sin(r) * 4.2, py = Math.cos(r) * 4.2; s += '<circle class="sn-e" cx="' + n1(e[0] + px) + '" cy="' + n1(e[1] + py) + '" r="2.6"/><circle class="sn-e" cx="' + n1(e[0] - px) + '" cy="' + n1(e[1] - py) + '" r="2.6"/>'; }
    return s + '</g>';
  }
  function lp(a) { var r = a[5] * Math.PI / 180, d = 18; return [a[0] + Math.cos(r) * d, a[1] + Math.sin(r) * d]; }

  /* Ортақ бағдарша құралы: RX — мысалдар жинағы. rx.frames/steps/path/prof берілсе, дайын кадрлар бойынша жүреді (vendor/mech2.js). */
  function arrowTool(el, RX, O) {
    var id = Object.keys(RX)[0], rx, fr, st, si, side, done, sel, cur, busy = false, raf = 0, tm = 0, prog = 0, finished, drag = null, run = 0, asked = -1;
    el.innerHTML = '<section class="tool sn"><h3>' + (O.t || "Механизмді өзің сал") + '</h3><p class="intro">Электрон жұбы қайдан қайда ауысады? Алдымен жұп тұрған жерді (бос жұп не байланыс), сосын ол баратын атомды басыңыз. Сүйреп салуға да болады.</p>' +
      '<div class="sn-ex" role="group" aria-label="Мысал">' + Object.keys(RX).map(function (k) { return '<button type="button" data-k="' + k + '"><b>' + (RX[k].tag || "S<sub>N</sub>" + RX[k].kind) + '</b> ' + RX[k].name + '</button>'; }).join("") + '</div>' +
      '<div class="sn-st"></div><p class="sn-qs"></p><svg class="sn-svg" viewBox="0 0 480 290" role="group" aria-label="Реакция сызбасы"></svg><div class="sn-msg" aria-live="polite"></div>' +
      '<div class="tt-btns sn-bt"><button type="button" class="btn pri sn-nx" hidden>Келесі қадам →</button><button type="button" class="btn sn-hi">Кеңес</button><button type="button" class="btn sn-sh">Шешуін көру</button><button type="button" class="btn sn-re">Қайта бастау</button></div>' +
      '<svg class="sn-en" viewBox="0 0 480 170" role="img" aria-label="Энергия сызбасы"></svg><p class="sn-cap">Энергия сызбасы сапалық: қай саты қиын екенін көрсетеді, нақты мәндер емес. Сызбада тек реакцияға қатысатын электрон жұптары салынған. Сына — топ бізге қарай, үзік сызық — бізден әрі. ' + (O.link || "") + '</p><div class="sn-out"></div></section>';
    function $(s) { return el.querySelector(s); }
    var svg = $(".sn-svg"), msg = $(".sn-msg"), nx = $(".sn-nx"), en = $(".sn-en"), out = $(".sn-out");
    function S() { return st[si]; }
    function say(t, c) { msg.className = "sn-msg" + (c ? " " + c : ""); msg.innerHTML = t || ""; }
    function anchor(id) { var b = cur.b[id]; if (b) { var A = cur.a[b[0]], B = cur.a[b[1]], pi = b[3].charAt(0) === "q" ? 7 / (Math.hypot(B[0] - A[0], B[1] - A[1]) || 1) : 0; return [(A[0] + B[0]) / 2 + (B[1] - A[1]) * pi, (A[1] + B[1]) / 2 - (B[0] - A[0]) * pi]; } return cur.a[id]; }
    function nm(id) { var b = cur.b[id]; if (b) return b[3].charAt(0) === "q" ? "C=C қос байланысының π-жұбы" : cur.a[b[0]][2] + "–" + cur.a[b[1]][2] + " байланысы"; var a = cur.a[id]; return a[2] + (a[5] != null ? " (бос электрон жұбы бар)" : "") + (id === "oL" ? ", сол жақтағы су" : id === "oR" ? ", оң жақтағы су" : ""); }
    function arrow(fr0, to, cls, free) {
      var a = cur.b[fr0] ? anchor(fr0) : (cur.a[fr0][5] != null ? lp(cur.a[fr0]) : cur.a[fr0]), q = free || anchor(to), dx = q[0] - a[0], dy = q[1] - a[1], d = Math.hypot(dx, dy) || 1;
      var bul = free ? 18 : Math.max(26, Math.min(48, d * .42)), sg = dx >= 0 ? 1 : -1, nxx = dy / d * sg, nyy = -dx / d * sg;
      var c = [(a[0] + q[0]) / 2 + nxx * bul, (a[1] + q[1]) / 2 + nyy * bul], ex = q[0] - c[0], ey = q[1] - c[1], ed = Math.hypot(ex, ey) || 1, cut = free ? 0 : 15;
      var e = [q[0] - ex / ed * cut, q[1] - ey / ed * cut], s0 = cur.b[fr0] ? [a[0], a[1] - 5] : [a[0], a[1] - 7], ux = ex / ed, uy = ey / ed;
      return '<path class="sn-ar ' + (cls || "") + '" d="M' + n1(s0[0]) + ' ' + n1(s0[1]) + 'Q' + n1(c[0]) + ' ' + n1(c[1]) + ' ' + n1(e[0]) + ' ' + n1(e[1]) + '"/><path class="sn-ah ' + (cls || "") + '" d="M' + n1(e[0]) + ' ' + n1(e[1]) + 'L' + n1(e[0] - ux * 11 - uy * 5) + ' ' + n1(e[1] - uy * 11 + ux * 5) + 'L' + n1(e[0] - ux * 11 + uy * 5) + ' ' + n1(e[1] - uy * 11 - ux * 5) + 'Z"/>';
    }
    function draw(noSpots) {
      var s = "", k, act = document.activeElement, fid = act && svg.contains(act) ? act.getAttribute("data-sp") : null;
      for (k in cur.b) s += bondSvg(cur, cur.b[k]);
      for (k in cur.a) s += atomSvg(k, cur.a[k]);
      if (cur.ts) s += '<path class="sn-br" d="M' + (cur.ts > 1 ? cur.ts + 12 : 92) + ' 34H' + (cur.ts > 1 ? cur.ts : 80) + 'V256h12M392 34H404V256H392"/><text class="sn-ts" x="414" y="46">‡</text>';
      if (!noSpots && !busy && !finished) {
        S().spots.forEach(function (p) { var q = anchor(p); s += '<g class="sn-sp' + (sel === p ? " on" : "") + (cur.b[p] ? " bd" : "") + '" data-sp="' + p + '" tabindex="0" role="button" aria-pressed="' + (sel === p) + '" aria-label="' + nm(p) + '"><circle cx="' + n1(q[0]) + '" cy="' + n1(q[1]) + '" r="' + (cur.b[p] ? 9 : 17) + '"/></g>'; });
      }
      if (!noSpots || busy === 1) done.forEach(function (d) { s += arrow(d[0], d[1]); });
      if (drag && drag.mv) s += arrow(drag.id, null, "tmp", drag.p);
      svg.innerHTML = s;
      if (fid) { var r = svg.querySelector('[data-sp="' + fid + '"]'); if (r) r.focus({ preventScroll: true }); }
    }
    function energy() {
      var P = rx.prof || PROF[rx.kind], x0 = 34, x1 = 462, y0 = 140, y1 = 34, X = function (x) { return lerp(x0 + 10, x1 - 10, x); }, Y = function (e) { return lerp(y0 - 6, y1, e); }, d = "", i;
      for (i = 0; i <= 120; i++) d += (i ? "L" : "M") + n1(X(i / 120)) + " " + n1(Y(ener(P, i / 120)));
      var s = '<path class="sn-ax" d="M' + x0 + ' 14V' + y0 + 'H' + x1 + '"/><text class="sn-el" x="' + (x0 + 6) + '" y="20">E</text><path class="sn-cv" d="' + d + '"/>';
      P.lb.forEach(function (l) { s += '<text class="sn-el" text-anchor="' + (l[2] ? "start" : "middle") + '" x="' + n1(X(l[0]) + (l[2] ? (l[0] < .5 ? -26 : -30) : 0)) + '" y="' + n1(Y(ener(P, l[0])) + (l[2] ? 20 : -10)) + '">' + l[1] + '</text>'; });
      s += '<text class="sn-el" x="' + X(0) + '" y="158">' + P.st + '</text><text class="sn-el" text-anchor="end" x="' + X(1) + '" y="158">' + P.en + '</text>';
      s += '<circle class="sn-dot" cx="' + n1(X(prog)) + '" cy="' + n1(Y(ener(P, prog))) + '" r="7"/>';
      en.innerHTML = s;
    }
    function head() {
      $(".sn-st").innerHTML = st.map(function (x, i) { return '<span class="' + (i < si || finished ? "ok" : i === si ? "on" : "") + '">' + (i + 1) + ". " + x.t + '</span>'; }).join("");
      $(".sn-qs").textContent = finished ? "Реакция аяқталды." : S().q;
      [].forEach.call(el.querySelectorAll("[data-k]"), function (b) { b.setAttribute("aria-pressed", String(b.getAttribute("data-k") === id)); });
    }
    function btns() { $(".sn-hi").disabled = $(".sn-sh").disabled = !!busy || finished || !nx.hidden; }
    function start() {
      run++; cancelAnimationFrame(raf); clearTimeout(tm); rx = RX[id]; fr = rx.frames || frames(rx); side = "L"; st = rx.steps || steps(rx, side); si = 0; done = []; sel = null; drag = null; busy = false; finished = false; prog = 0; asked = -1; cur = fr[0]; nx.hidden = true; out.innerHTML = ""; say("");
      head(); draw(); energy(); btns(); ask();
    }
    /* Болжау сұрағы: бағдарша салмай тұрып жауап беріледі */
    function ask() { var a = S().ask; if (!a || asked === si) return; msg.className = "sn-msg"; msg.innerHTML = "<p><b>" + a.q + "</b></p>" + a.o.map(function (o, i) { return '<button type="button" class="btn" data-o="' + i + '">' + o[0] + "</button>"; }).join(" "); }
    function matchNeed(a, b) { return S().need.filter(function (q) { return q[0].split("|").indexOf(a) >= 0 && q[1] === b; })[0]; }
    function tryArrow(a, b) {
      sel = null;
      if (done.some(function (d) { return d[0] === a && d[1] === b; })) { say("Бұл бағдарша салынған. Енді екіншісін салыңыз."); draw(); return; }
      if (matchNeed(a, b)) {
        done.push([a, b]); if (rx.kind === 1 && si === 1) side = a === "oR" ? "R" : "L";
        try { if (window.sfx) sfx("tick"); } catch (e) {}
        if (done.length < S().need.length) { say("Дұрыс. Тағы бір бағдарша қалды.", "ok"); draw(); } else react();
      } else {
        var B = S().bad; say(B[a + ">" + b] || B["*"] || "Бұл бағыт дұрыс емес: электрон жұбы электрон жетіспейтін атомға ауысады.", "no");
        try { if (window.sfx) sfx("thud"); } catch (e) {} draw();
      }
    }
    function pick(p) {
      if (busy || finished || !nx.hidden) return;
      if (sel == null) {
        if (S().e.indexOf(p) < 0) { say(S().bad[p] || NOE, "no"); draw(); return; }
        sel = p; say("Таңдалды: " + nm(p) + ". Енді жұп баратын атомды басыңыз."); draw(); return;
      }
      if (sel === p) { sel = null; say(""); draw(); return; }
      tryArrow(sel, p);
    }
    function anim(A, B, ms, cb, p0, p1) {
      var t0 = 0, my = run;
      if (window.REDUCED || (window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches)) { cur = B; prog = p1; draw(true); energy(); tm = setTimeout(function () { if (my === run) cb(); }, 500); return; }
      (function f(now) {
        if (my !== run || !document.body.contains(el)) return; if (!now) { raf = requestAnimationFrame(f); return; } if (!t0) t0 = now;
        var t = Math.min(1, (now - t0) / ms), e = t * t * (3 - 2 * t); cur = mixF(A, B, e); prog = lerp(p0, p1, e); draw(true); energy();
        if (t < 1) raf = requestAnimationFrame(f); else cb();
      })();
    }
    function react() {
      busy = 1; sel = null; say("Дұрыс! Реакция жүріп жатыр…", "ok"); btns(); draw(true); var my = run;
      tm = setTimeout(function () {
        if (my !== run) return; busy = 2; done = [];
        if (rx.kind === 2) anim(fr[0], fr[1], 1500, function () {
          say("Өтпелі күй: екі байланыс та жартылай, үш топ бір жазықтықта. Энергия ең жоғары.", "ok");
          tm = setTimeout(function () { if (my === run) anim(fr[1], fr[2], 1500, fin, .5, 1); }, 1300);
        }, 0, .5);
        else if (rx.path) (function go(i, from) {
          var q = rx.path[si][i]; if (!q) return fin();
          anim(cur, fr[q[0]], 1400, function () { if (q[2]) { say(q[2], "ok"); tm = setTimeout(function () { if (my === run) go(i + 1, q[1]); }, 1300); } else go(i + 1, q[1]); }, from, q[1]);
        })(0, prog);
        else { var c = PROF[1].cut, A = cur, B = si === 0 ? sn1Frame(rx, 1) : si === 1 ? sn1Frame(rx, 2, side) : sn1Frame(rx, 3, side); anim(A, B, 1600, fin, c[si], c[si + 1]); }
      }, 900);
    }
    function fin() {
      busy = false; say("✓ " + S().ok, "ok");
      if (si < st.length - 1) { nx.hidden = false; draw(true); btns(); return; }
      finished = true; head(); draw(true); btns(); try { if (window.sfx) sfx("ding"); } catch (e) {}
      var e = typeof rx.end === "string" ? rx.end : rx.end[side];
      out.innerHTML = '<h4>Қорытынды</h4><dl><dt>Теңдеу</dt><dd>' + rx.eq + '</dd><dt>Жылдамдық заңы</dt><dd>' + rx.rate + '</dd><dt>' + (rx.endT || "Стереохимия") + '</dt><dd>' + e + (rx.rac || "") + '</dd></dl>' + (rx.rac ? '<p><button type="button" class="btn sn-ot">Екінші жақтан шабуылдап көру</button></p>' : "");
      var ot = $(".sn-ot"); if (ot) ot.onclick = function () { run++; clearTimeout(tm); finished = false; busy = false; done = []; st = steps(rx, "L"); si = 1; cur = sn1Frame(rx, 1); prog = PROF[1].cut[1]; out.innerHTML = ""; nx.hidden = true; say("Енді екінші жақтағы суды таңдаңыз."); head(); draw(); energy(); btns(); };
    }
    nx.onclick = function () { si++; st = rx.steps || steps(rx, side); done = []; nx.hidden = true; say(""); head(); draw(); btns(); ask(); };
    msg.addEventListener("click", function (ev) { var b = ev.target.closest("[data-o]"); if (!b) return; var o = S().ask.o[+b.getAttribute("data-o")]; asked = si; say((o[1] ? "<b>Дұрыс.</b> " : "<b>Олай емес.</b> ") + o[2] + " Енді бағдаршаларды салыңыз.", o[1] ? "ok" : "no"); });
    $(".sn-re").onclick = start;
    $(".sn-hi").onclick = function () { say("Кеңес: " + S().hint); };
    $(".sn-sh").onclick = function () { if (busy || finished || !nx.hidden) return; done = S().need.map(function (q) { return [q[0].split("|")[0], q[1]]; }); if (rx.kind === 1 && si === 1) side = "L"; react(); };
    $(".sn-ex").addEventListener("click", function (ev) { var b = ev.target.closest("[data-k]"); if (b) { id = b.getAttribute("data-k"); start(); } });
    function pt(ev) { var r = svg.getBoundingClientRect(); return [(ev.clientX - r.left) * 480 / r.width, (ev.clientY - r.top) * 290 / r.height]; }
    function near(p) { var b = null, bd = 34; if (busy || finished || !nx.hidden) return null; S().spots.forEach(function (k) { var q = anchor(k), d = Math.hypot(q[0] - p[0], q[1] - p[1]); if (cur.a[k] && cur.a[k][5] != null) { var l = lp(cur.a[k]); d = Math.min(d, Math.hypot(l[0] - p[0], l[1] - p[1])); } if (d < bd) { bd = d; b = k; } }); return b; }
    svg.addEventListener("pointerdown", function (ev) { var p = pt(ev), k = near(p); drag = k ? { id: k, p: p, o: p, mv: false } : null; });
    svg.addEventListener("pointermove", function (ev) { if (!drag) return; drag.p = pt(ev); if (Math.hypot(drag.p[0] - drag.o[0], drag.p[1] - drag.o[1]) > 22 && S().e.indexOf(drag.id) >= 0 && sel == null) drag.mv = true; if (drag.mv) draw(); });
    svg.addEventListener("pointerup", function (ev) { if (!drag) return; var d = drag, k = near(pt(ev)); drag = null; if (d.mv) { if (k && k !== d.id) tryArrow(d.id, k); else draw(); } else pick(d.id); });
    ["pointercancel", "pointerleave"].forEach(function (t) { svg.addEventListener(t, function () { if (drag) { drag = null; draw(busy || finished || !nx.hidden); } }); });
    svg.addEventListener("keydown", function (ev) { if (ev.key !== "Enter" && ev.key !== " ") return; var g = ev.target.closest && ev.target.closest("[data-sp]"); if (g) { ev.preventDefault(); pick(g.getAttribute("data-sp")); } });
    start();
  }
  window.CHB_ARROW = arrowTool;
  VIZ.sn_mech = function (el) { arrowTool(el, RX, { link: '<a href="#explore/sn2">S<sub>N</sub>2-ні 3D-да көру →</a>' }); };

  /* ---------------- Шартқа қарай болжау ---------------- */
  var SUB = [["me", "Метил", "CH₃Br"], ["p", "Біріншілік", "CH₃CH₂Br"], ["s", "Екіншілік", "(CH₃)₂CHBr"], ["t", "Үшіншілік", "(CH₃)₃CBr"], ["bn", "Бензилдік", "C₆H₅CH₂Br"]];
  var NUC = [["n", "Күшті нуклеофил, әлсіз негіз", "I⁻, HS⁻"], ["b", "Күшті нуклеофил, күшті негіз", "OH⁻, C₂H₅O⁻"], ["w", "Әлсіз нуклеофил", "H₂O, C₂H₅OH"]];
  var SOL = [["pr", "Полюсті протонды", "су, спирт"], ["ap", "Полюсті апротонды", "ДМСО, ацетон"]];
  function verdict(s, u, l) {
    var A = { me: "Метил тобында C ашық тұр: нуклеофил еркін жетеді. Метил карбокатионы өте тұрақсыз, сондықтан S<sub>N</sub>1 жүрмейді.", p: "Біріншілік C-ге жету оңай, ал біріншілік карбокатион тұрақсыз.", s: "Екіншілік C — аралық жағдай: екі жол да мүмкін, шешуші рөлді нуклеофил мен еріткіш атқарады.", t: "Үш топ C-ны жауып тұр, S<sub>N</sub>2 іс жүзінде жүрмейді. Есесіне үшіншілік карбокатион тұрақты.", bn: "C-ге жету оңай, әрі карбокатион бензол сақинасымен резонанс арқылы тұрақтанады: екі жол да мүмкін." }[s];
    var B = u === "w" ? "Әлсіз нуклеофил шабуылды баяу жүргізеді." : u === "b" ? "Күшті негіз көрші C-ден H-ты жұлып алып, элиминирлеуге (E2) жол ашуы мүмкін." : "Күшті нуклеофил S<sub>N</sub>2-ні жылдамдатады.";
    var C = l === "pr" ? "Протонды еріткіш аниондарды сутектік байланыспен қоршап, S<sub>N</sub>2-ні баяулатады, бірақ карбокатион мен Br⁻ иондарын тұрақтандырып, S<sub>N</sub>1-ге көмектеседі." : "Апротонды еріткіш анионды «байламайды», сондықтан нуклеофил белсенді: S<sub>N</sub>2-ге қолайлы.";
    var m, x = "";
    if (s === "me" || s === "p") { m = "S<sub>N</sub>2"; x = u === "w" ? "өте баяу" : l === "ap" ? "жылдам" : "жүреді, апротонды еріткішке қарағанда баяу"; if (s === "p" && u === "b") x += "; E2 қосымша өнім береді"; if (s === "me" && u === "b") B = "Метилде көрші C жоқ, сондықтан элиминирлеу мүмкін емес."; }
    else if (s === "s") { if (u === "n") { m = "S<sub>N</sub>2"; x = l === "ap" ? "негізгі жол" : "негізгі жол, бірақ баяу"; } else if (u === "b") { m = "E2"; x = "элиминирлеу басым, S<sub>N</sub>2 — қосымша өнім"; } else if (l === "pr") { m = "S<sub>N</sub>1"; x = "баяу, E1 қатар жүреді"; } else { m = "Өте баяу"; x = "нуклеофил әлсіз, карбокатионға да қолайсыз"; } }
    else if (s === "t") { if (u === "b") { m = "E2"; x = "орынбасу емес, элиминирлеу: алкен түзіледі"; } else if (l === "pr") { m = "S<sub>N</sub>1"; x = "E1 қатар жүреді"; } else { m = "S<sub>N</sub>1, баяу"; x = "S<sub>N</sub>2 жүрмейді, ал иондануға еріткіш аз көмектеседі"; } }
    else { if (u === "b") B = "Күшті нуклеофил S<sub>N</sub>2-ні жылдамдатады. Мұнда көрші C-де алып кететін H жоқ, сондықтан E2 мүмкін емес."; if (u === "w" && l === "pr") { m = "S<sub>N</sub>1"; x = "карбокатион резонанспен тұрақтанған, S<sub>N</sub>2 қоса жүруі мүмкін"; } else { m = "S<sub>N</sub>2"; x = u === "w" ? "баяу" : "жылдам"; } }
    return [m, x, [A, B, C]];
  }
  window.CHB_SNV = verdict;
  VIZ.sn_pick = function (el) {
    var v = { s: "s", u: "n", l: "ap" };
    function grp(k, t, L) { return '<div class="sn-g" role="group" aria-label="' + t + '"><small>' + t + '</small><div>' + L.map(function (o) { return '<button type="button" data-g="' + k + '" data-v="' + o[0] + '"><b>' + o[1] + '</b><i>' + o[2] + '</i></button>'; }).join("") + '</div></div>'; }
    el.innerHTML = '<section class="tool sn sn-pk"><h3>Қай механизм басым болады?</h3><p class="intro">Алдымен өзіңіз болжаңыз, сосын шарттарды таңдап, тексеріңіз.</p>' + grp("s", "Субстрат", SUB) + grp("u", "Реагент", NUC) + grp("l", "Еріткіш", SOL) + '<div class="sn-vd" aria-live="polite"></div></section>';
    function show() { [].forEach.call(el.querySelectorAll("[data-g]"), function (b) { b.setAttribute("aria-pressed", String(v[b.getAttribute("data-g")] === b.getAttribute("data-v"))); }); var r = verdict(v.s, v.u, v.l); el.querySelector(".sn-vd").innerHTML = '<p class="sn-v"><b>' + r[0] + '</b> <span>' + r[1] + '</span></p><ul>' + r[2].map(function (x) { return '<li>' + x + '</li>'; }).join("") + '</ul>'; }
    el.addEventListener("click", function (ev) { var b = ev.target.closest("[data-g]"); if (b) { v[b.getAttribute("data-g")] = b.getAttribute("data-v"); show(); } });
    show();
  };

  var DK = '--sn-br:#f0a17c;--sn-ox:#ff9b9b;--sn-su:#e5cb5a;--sn-ng:#9dbcff;--sn-ar:#ff9a76';
  var css = '.sn{--sn-br:#9a3412;--sn-ox:#b91c1c;--sn-su:#8a6d00;--sn-ng:#1d4ed8;--sn-ar:#c2410c}:root[data-theme=dark] .sn{' + DK + '}@media (prefers-color-scheme:dark){:root:not([data-theme=light]) .sn{' + DK + '}}' +
    '.sn-ex,.sn-g>div{display:flex;flex-wrap:wrap;gap:8px}.sn-ex button,.sn-g button{min-height:44px;padding:6px 12px;border:1px solid var(--line,#dfe4e7);border-radius:8px;background:var(--surface,#fff);color:inherit;font:inherit;font-size:15px;text-align:left;cursor:pointer}' +
    '.sn-ex [aria-pressed=true],.sn-g [aria-pressed=true]{border-color:var(--pa,#0f766e);box-shadow:inset 0 0 0 1px var(--pa,#0f766e)}.sn-ex b{color:var(--pa,#0f766e);margin-right:4px}.sn-ex button:focus-visible,.sn-g button:focus-visible{outline:2px solid var(--pa,#0f766e);outline-offset:2px}' +
    '.sn-st{display:flex;flex-wrap:wrap;gap:4px 16px;margin:14px 0 4px;font-size:14px;color:var(--ink3,#6b7b85)}.sn-st .on{color:var(--pa,#0f766e);font-weight:700}.sn-st .ok{color:var(--ink2,#4b5b64)}.sn-st .ok::before{content:"✓ "}.sn-qs{font-weight:600;margin:4px 0 8px}' +
    '.sn-svg,.sn-en{display:block;width:100%;max-width:600px;height:auto;margin:0 auto}.sn-svg{border:1px solid var(--line,#dfe4e7);border-radius:8px;touch-action:pan-y;user-select:none;-webkit-user-select:none}' +
    '.sn-a{font:600 20px var(--f-read,system-ui);text-anchor:middle;fill:var(--ink,#1a2a33)}.sn-a.br{fill:var(--sn-br)}.sn-a.ox{fill:var(--sn-ox)}.sn-a.su{fill:var(--sn-su)}.sn-a.hy{fill:var(--ink2,#4b5b64)}' +
    '.sn-q{font:700 15px var(--f-read,system-ui);text-anchor:middle}.sn-q.neg{fill:var(--sn-ng)}.sn-q.pos{fill:var(--sn-ox)}' +
    '.sn-b{stroke:var(--ink,#1a2a33);stroke-width:2.4;fill:none;stroke-linecap:round}.sn-p{stroke-dasharray:5 6}.sn-w{fill:var(--ink,#1a2a33)}.sn-e{fill:var(--ink,#1a2a33)}.sn-br{fill:none;stroke:var(--ink2,#4b5b64);stroke-width:1.8}.sn-ts{font:700 20px var(--f-read,system-ui);fill:var(--ink2,#4b5b64)}' +
    '.sn-sp{cursor:pointer;outline:none}.sn-sp circle{fill:transparent;stroke:var(--ink3,#8a979f);stroke-width:1.2;stroke-dasharray:3 3}.sn-sp.bd circle{fill:var(--surface,#fff);fill-opacity:.7}.sn-sp:hover circle,.sn-sp:focus-visible circle{stroke:var(--pa,#0f766e);stroke-width:2;stroke-dasharray:none}.sn-sp.on circle{stroke:var(--sn-ar);stroke-width:2.6;stroke-dasharray:none}' +
    '.sn-ar{fill:none;stroke:var(--sn-ar);stroke-width:2.6;stroke-linecap:round;pointer-events:none}.sn-ah{fill:var(--sn-ar);pointer-events:none}.sn-ar.tmp{opacity:.6}.sn-ah.tmp{opacity:.6}' +
    '.sn-msg{min-height:52px;margin:8px 0;padding:10px 12px;border-left:3px solid var(--line,#dfe4e7)}.sn-msg.ok{border-color:var(--pa,#0f766e)}.sn-msg.no{border-color:var(--sn-ar)}.sn-bt{display:flex;flex-wrap:wrap;gap:8px;margin-bottom:12px}.sn-bt .btn[hidden]{display:none!important}.sn-bt .btn:disabled{opacity:.5;cursor:default}' +
    '.sn-ax{fill:none;stroke:var(--ink3,#8a979f);stroke-width:1.3}.sn-cv{fill:none;stroke:var(--ink2,#4b5b64);stroke-width:2.4}.sn-el{font:600 13px var(--f-read,system-ui);fill:var(--ink2,#4b5b64)}.sn-dot{fill:var(--pa,#0f766e);stroke:var(--surface,#fff);stroke-width:2}.sn-cap{font-size:14px;color:var(--ink2,#4b5b64)}' +
    '.sn-out h4{margin:12px 0 4px}.sn-out dl{display:grid;gap:2px 16px;margin:0}@media (min-width:700px){.sn-out dl{grid-template-columns:max-content 1fr;gap:6px 16px}}.sn-out dt{font-weight:600;color:var(--ink2,#4b5b64)}.sn-out dd{margin:0 0 6px}' +
    '.sn-g{margin:10px 0}.sn-g small{display:block;font-size:14px;font-weight:600;color:var(--ink2,#4b5b64);margin-bottom:4px}.sn-g b{display:block;font-weight:600}.sn-g i{font-style:normal;font-size:14px;color:var(--ink2,#4b5b64)}.sn-vd{margin-top:12px;padding-top:12px;border-top:1px solid var(--line,#dfe4e7)}.sn-v b{font-size:22px;margin-right:6px}.sn-vd ul{margin:6px 0 0;padding-left:20px}.sn-vd li{margin:4px 0}';
  var stl = document.createElement("style"); stl.textContent = css; document.head.appendChild(stl);

  /* ---------------- Сабақ ---------------- */
  function H(x) { return { t: "h", x: x }; }
  function P(x) { return { t: "p", x: x }; }
  function UL(x) { return { t: "ul", x: x }; }
  function OL(x) { return { t: "ol", x: x }; }
  function EQ(x, c) { return { t: "eq", x: x, c: c }; }
  function NOTE(x) { return { t: "note", x: x }; }
  function EX(x, b) { return { t: "ex", x: x, b: b }; }
  function TBL(h, r) { return { t: "tbl", h: h, r: r }; }
  function ERR(x) { return { t: "err", x: x }; }
  function V(id) { return { t: "viz", id: id }; }
  var LES = { id: "o_sn", t: "SN1 және SN2 механизмдері",
    lead: "Нуклеофильді орынбасу екі жолмен жүреді. **S_{N}2**-де ескі байланыс үзіліп, жаңасы түзілуі бір мезгілде өтеді. **S_{N}1**-де алдымен карбокатион түзіледі, нуклеофил содан кейін қосылады. Қай жол басым болатынын субстрат, нуклеофил және еріткіш шешеді.",
    key: ["Электрон жұбының бағдаршасы", "Өтпелі күй", "Карбокатион", "Вальден айналуы", "Рацемат", "Кетуші топ"],
    body: [
      H("Механизм тілі: иілген бағдарша"),
      P("Иілген бағдарша атомның емес, **электрон жұбының** қозғалысын көрсетеді. Ол жұп тұрған жерден (бос жұптан не байланыстан) басталып, жұп баратын атомда аяқталады."),
      UL(["**Нуклеофил** — электрон жұбын беретін бөлшек: OH⁻, CN⁻, HS⁻, NH₃, H₂O.", "**Субстрат** — шабуылға ұшырайтын зат: R–Br. C–Br байланысы полюсті, C-де δ+ бар.", "**Кетуші топ** — байланыс жұбын алып бөлінетін бөлшек: Br⁻, I⁻, Cl⁻."]),
      V("sn_mech"),
      H("S_{N}2: бір саты"),
      P("Нуклеофил C-ге кетуші топқа **қарама-қарсы жақтан** жақындайды. **Өтпелі күйде** екі байланыс та жартылай, ал қалған үш топ бір жазықтықта тұрады. Аралық зат түзілмейді."),
      EQ("v = k·[RBr]·[Nu⁻]", "жылдамдық екі заттың да концентрациясына тәуелді"),
      P("Үш топ желге қайырылған қолшатыр сияқты екінші жаққа аударылады. Мұны **Вальден айналуы** дейді: хиралды орталықтың конфигурациясы өзгереді."),
      EX("Мысал: конфигурацияның айналуы", "(S)-2-бромбутан + HS⁻ → (**R**)-бутан-2-тиол + Br⁻. Тек бір энантиомер түзіледі."),
      H("S_{N}1: карбокатион арқылы"),
      OL(["C–Br байланысы үзіліп, **карбокатион** мен Br⁻ түзіледі. Бұл — ең баяу саты.", "Нуклеофил жазық карбокатионға екі жақтан да қосыла алады.", "Нуклеофил су немесе спирт болса, соңында артық протон бөлінеді."]),
      EQ("(CH₃)₃CBr + 2H₂O → (CH₃)₃COH + H₃O⁺ + Br⁻", "v = k·[(CH₃)₃CBr]: судың концентрациясы жылдамдыққа кірмейді"),
      P("Хиралды субстраттан екі энантиомердің қоспасы шығады. Олардың саны тең болса, қоспа **рацемат** деп аталады. Іс жүзінде айналған өнім сәл көбірек болуы мүмкін, себебі кетуші топ өз жағын біраз уақыт көлегейлейді."),
      H("Салыстыру"),
      TBL(["Белгі", "S_{N}2", "S_{N}1"], [
        ["Саты саны", "бір", "екі не одан көп"],
        ["Жылдамдық заңы", "v = k·[RX]·[Nu⁻]", "v = k·[RX]"],
        ["Аралық бөлшек", "жоқ, тек өтпелі күй", "карбокатион"],
        ["Субстрат реті", "метил > біріншілік > екіншілік; үшіншілік жүрмейді", "үшіншілік > екіншілік > біріншілік, метил"],
        ["Стереохимия", "толық айналу", "рацемдену (жиі толық емес)"],
        ["Қолайлы еріткіш", "полюсті апротонды: ДМСО, ацетон", "полюсті протонды: су, спирт"]]),
      H("Нуклеофилдің күші"),
      P("S_{N}2-де нуклеофил жылдамдықты анықтайтын сатыға қатысады, сондықтан оның табиғаты маңызды. S_{N}1-де нуклеофил баяу сатыдан кейін қосылады, сондықтан жылдамдыққа әсер етпейді."),
      TBL(["Нуклеофил", "CH₃Br-мен салыстырмалы жылдамдық"], [["H₂O", "1"], ["CH₃COO⁻", "500"], ["NH₃", "700"], ["Cl⁻", "1 000"], ["OH⁻", "10 000"], ["CH₃O⁻", "25 000"], ["I⁻", "100 000"], ["CN⁻, HS⁻", "125 000"]]),
      NOTE("Кестедегі және келесі тармақтағы сандар: OpenStax «Organic Chemistry», 11.3 және 11.5-бөлімдер."),
      H("Еріткіштің әсері"),
      UL(["**S_{N}2:** метанолдан апротонды ГМФТА-ға (гексаметилфосфортриамид) ауысқанда азид-ион мен 1-бромбутан реакциясы 200 000 есе жылдамдайды. Протонды еріткіш анионды сутектік байланыспен қоршап, белсенділігін азайтады.", "**S_{N}1:** этанолдан суға ауысқанда 2-хлор-2-метилпропан реакциясы 100 000 есе жылдамдайды. Су карбокатион мен Cl⁻ иондарын тұрақтандырады."]),
      V("sn_pick"),
      ERR("Үшіншілік галогентуындыға күшті негіз (OH⁻, C₂H₅O⁻) қосып, спирт күту. Мұнда S_{N}2 жүрмейді, ал күшті негіз протонды жұлып алады: E2 элиминирлеу арқылы алкен түзіледі.")
    ],
    check: [
      ["[OH⁻] екі есе артқанда CH₃Br + OH⁻ реакциясының жылдамдығы қалай өзгереді?", "2 есе артады", "Өзгермейді", "4 есе артады", "2 есе кемиді", "S_{N}2: v = k·[CH₃Br]·[OH⁻], OH⁻ бойынша реті 1."],
      ["(CH₃)₃CBr гидролизінде қай саты жылдамдықты анықтайды?", "C–Br байланысының үзілуі", "Судың карбокатионға қосылуы", "Протонның бөлінуі", "Br⁻ ионының гидраттануы", "Карбокатион түзілетін сатының энергия тосқауылы ең биік."],
      ["(S)-2-бромбутан HS⁻-пен S_{N}2 бойынша әрекеттессе, не түзіледі?", "(R)-бутан-2-тиол", "(S)-бутан-2-тиол", "Екі энантиомердің тең қоспасы", "Бутен-2", "Арт жақтан шабуыл конфигурацияны айналдырады."],
      ["Қай субстрат S_{N}2-де ең жылдам?", "CH₃Br", "CH₃CH₂Br", "(CH₃)₂CHBr", "(CH₃)₃CBr", "Метил тобында C ең ашық: шабуылға кедергі жоқ."],
      ["S_{N}1-де хиралды субстраттан неге екі энантиомер шығады?", "Карбокатион жазық, нуклеофил екі жақтан да қосылады", "Нуклеофил тек арт жақтан келеді", "Өтпелі күйде C бес байланысты", "Br⁻ нуклеофилмен бірге қосылады", "sp²-гибридтенген C-ның екі беті де ашық."]
    ] };
  var OL_ = CRS.org.L, at = -1;
  if (!OL_.some(function (l) { return l.id === LES.id; })) { OL_.forEach(function (l, k) { if (l.id === "o12") at = k; }); if (at < 0) OL_.push(LES); else OL_.splice(at + 1, 0, LES); }
  try { if (window.LX) { LX.o_sn = LX.o_sn || {}; if (!LX.o_sn.game) LX.o_sn.game = { type: "sort", t: "SN1 ме, SN2 ме?", cats: ["SN1", "SN2"], items: [["v = k·[RX]", 0], ["v = k·[RX]·[Nu⁻]", 1], ["Карбокатион түзіледі", 0], ["Бір сатыда жүреді", 1], ["Екі энантиомер шығады", 0], ["Конфигурация толық айналады", 1], ["(CH₃)₃CBr + H₂O", 0], ["CH₃Br + CN⁻", 1]] }; } } catch (e) {}

  /* ---------------- Симуляциялар тізілімі ---------------- */
  var IMG = "data:image/svg+xml," + encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 180"><rect width="320" height="180" fill="#0c1622"/><g font-family="system-ui" font-weight="600" font-size="26" text-anchor="middle" fill="#e8eef3"><text x="64" y="112" fill="#ff9b9b">HO⁻</text><text x="176" y="112">C</text><text x="256" y="112" fill="#f0a17c">Br</text></g><g stroke="#e8eef3" stroke-width="3" stroke-linecap="round"><path d="M192 103h44M170 84l-12-36M166 120l-22 30M178 122l4 30"/></g><g fill="none" stroke="#ff9a76" stroke-width="4" stroke-linecap="round"><path d="M92 84Q122 48 156 88"/><path d="M214 92Q232 62 252 82"/></g><path d="M160 95l-13-7 11-7zM257 89l-13-4 9-9z" fill="#ff9a76"/></svg>');
  (window.CHB_SIMX = window.CHB_SIMX || []).push({ id: "sn", grp: "Органикалық реакция механизмдері", t: "SN1 және SN2 механизмі", short: "SN1 / SN2", d: "Электрон жұбының бағдаршасын өзің сал: сайт тексеріп, реакцияны жүргізеді.", img: IMG, lead: "Электрон жұбы қайдан қайда ауысады? Бағдаршаны өзіңіз салып, реакцияның қалай жүретінін көріңіз.", viz: ["sn_mech", "sn_pick"], lesson: ["#org/o_sn", "Толық сабақ: «SN1 және SN2 механизмдері» →"] });

  if (/^#(org|sim|chem)\b/.test(location.hash || "")) { try { if (typeof window.chbRR === "function") window.chbRR(); } catch (e) {} }
})(0);
/* MECH-END */