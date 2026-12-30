/* SCNS-BEGIN */
/* chembilim · V259: сабақтағы қадамдық көріністер (VIZ.scn). Бір үлкен сурет + қадам батырмалары + астында түсіндірме.
   Көрініс: SC.аты = { t, w, h, s:[{n, x, cam?, mv?}], d(m) → SVG }. Элемент белгілері:
   data-f="0,1" — осы қадамдарда анық, қалғанында бәсең; data-v="0,1" — тек осы қадамдарда көрінеді;
   data-m="x,y,бұрыш;…" — әр қадамдағы орны. cam — телефондағы көрініс терезесі [x, y]. Схемалар масштабсыз. */
(function boot(n) {
  if (window.CHB_SCN) return;
  if (typeof CRS === "undefined" || !CRS.bio || !window.CHB_BIO2 || typeof VIZ === "undefined" || typeof LX === "undefined") { if ((n || 0) < 400) setTimeout(function () { boot((n || 0) + 1); }, 50); return; }
  var SC = window.CHB_SCN = {}, still = window.matchMedia("(prefers-reduced-motion:reduce)"), small = window.matchMedia("(max-width:640px)"), uid = 0;
  function T(x, y, s, c, a) { return '<text x="' + x + '" y="' + y + '" class="' + (c || "t") + '"' + (a === 0 ? "" : ' text-anchor="' + (a || "middle") + '"') + ">" + s + "</text>"; }
  function ln(d, c, e) { return '<path d="' + d + '" class="l ' + (c || "") + '"' + (e || "") + "/>"; }
  function ci(x, y, r, c) { return '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" class="' + c + '"/>'; }
  function G(a, s) { return "<g " + a + ">" + s + "</g>"; }
  function rep(n, f) { for (var s = "", i = 0; i < n; i++) s += f(i); return s; }
  function sb(s) { return s.replace(/_(max|M|A|i)/g, "<sub>$1</sub>"); }
  var AR = ' marker-end="url(#@a)"';

  /* ---- глюкоза: Хеуорс сақинасы. an: "a" | "b" | "" (C1 орынбасарын бөлек саламыз) ---- */
  function glc(x, y, o) {
    o = o || {}; var P = [[x + 56, y], [x + 28, y + 27], [x - 28, y + 27], [x - 56, y], [x - 28, y - 27], [x + 28, y - 27]];
    var s = '<path class="ring"' + (o.open ? ' opacity=".4"' : "") + ' d="M' + P.map(function (p) { return p.join(" "); }).join("L") + 'Z"/>';
    s += ln("M" + P[2] + "L" + P[1], "k b3") + ln("M" + P[1] + "L" + P[0], "k b2") + ln("M" + P[3] + "L" + P[2], "k b2") + ln("M" + P[3] + "L" + P[4] + "L" + (x + 18) + " " + (y - 27), "k") + (o.open ? "" : ln("M" + (x + 37) + " " + (y - 18) + "L" + P[0], "k")) + (o.open ? "" : T(x + 28, y - 21, "O", "t o"));
    s += ln("M" + P[4] + "v-24", "k") + T(x - 28, y - 57, "CH₂OH", "s") + ln("M" + P[1] + "v22", "k") + T(x + 28, y + 64, "OH", "s") + ln("M" + P[2] + "v-22", "k") + T(x - 28, y + 2, "OH", "s");
    if (!o.no4) s += ln("M" + P[3] + "v24", "k") + T(x - 56, y + 39, "OH", "s");
    return s;
  }
  SC.ring = { t: "Глюкоза сақинасы қалай ашылып, қайта жабылады", w: 680, h: 350, s: [
    { n: "α-глюкоза", x: "C1 — аномерлік көміртек. Мұнда оның OH тобы сақинаның астында, сондықтан бұл α-аномер." },
    { n: "Сақина ашылады", x: "Оттек пен C1 арасындағы байланыс үзіліп, ашық тізбек түзіледі. Енді C1-де альдегид тобы (–CHO) бар. Cu²⁺-ты дәл осы түрі тотықсыздандырады." },
    { n: "C1 бұрылады", x: "Ашық тізбекте C1 өз байланысының бойымен еркін айнала алады. C5-тегі OH тобы оған екі жағының кез келгенінен қосылуы мүмкін." },
    { n: "β-глюкоза", x: "Сақина қайта жабылды, бірақ C1-дегі OH енді үстінде — бұл β-аномер. Тепе-теңдікте шамамен 1/3 α және 2/3 β болады." }],
    d: function () {
      var x = 326, y = 150, c = x + 56;
      return '<g transform="translate(-101 -42) scale(1.32)">' + G('data-v="0,3"', glc(x, y)) + G('data-v="1,2"', glc(x, y, { open: 1 }) + ln("M" + (x - 28) + " " + (y - 27) + "L" + (x + 14) + " " + (y - 36), "k") + T(x + 30, y - 36, "OH", "t o")) +
        G('data-v="0"', ln("M" + c + " " + y + "v26", "hot") + T(c, y + 44, "OH", "t hotx") + T(c + 17, y + 44, "астында", "s", "start")) +
        G('data-v="3"', ln("M" + c + " " + y + "v-26", "hot") + T(c, y - 32, "OH", "t hotx") + T(c + 17, y - 32, "үстінде", "s", "start")) +
        '<g data-v="1,2"><g data-m="0,0,0;0,0,0;0,0,-64;0,0,-64" style="transform-origin:' + c + "px " + y + 'px">' + ln("M" + c + " " + y + "l26 17M" + (c + 3) + " " + (y - 5) + "l26 17", "hot") + "</g>" + G('data-v="1"', T(c + 42, y + 30, "O", "t hotx")) + G('data-v="2"', T(c + 30, y - 22, "O", "t hotx") + ln("M" + (c + 50) + " " + (y + 24) + "q16 -24 2 -44", "mut", AR)) + "</g>" +
        ci(c, y, 8, "hotf") + G('data-v="0,3"', T(c + 15, y + 5, "C1", "t", "start")) + G('data-v="1"', T(c + 12, y - 9, "C1", "t", "start")) + G('data-v="2"', T(c + 12, y + 20, "C1", "t", "start")) + "</g>" +
        G('data-v="3"', T(340, 284, "Тепе-теңдіктегі үлесі", "s") + '<rect x="190" y="296" width="100" height="26" class="f3"/><rect x="290" y="296" width="200" height="26" class="f1"/>' + T(240, 314, "α ≈ 1/3", "s in") + T(390, 314, "β ≈ 2/3", "s in"));
    } };
  SC.link = { t: "Екі глюкоза қалай бірігеді", w: 680, h: 320, s: [
    { n: "Екі молекула", x: "Солдағы глюкозаның C1-дегі OH тобы оңдағының C4-тегі OH тобына жақындайды. Екеуінен бір су молекуласы құралады.", cam: 0 },
    { n: "Су бөлінеді", x: "Бір молекуладан OH, екіншісінен H бөлініп, H₂O түзіледі. Мұндай реакция конденсация деп аталады.", cam: 0 },
    { n: "Байланыс түзіледі", x: "C1 мен C4 бір оттек атомы арқылы байланысты. Солдағы C1 α күйінде болғандықтан, бұл — α(1→4)-гликозидтік байланыс, ал өнім — мальтоза.", cam: 0 },
    { n: "Бос C1", x: "Оңдағы глюкозаның C1 көміртегі бос қалды: сақина ол жақта ашыла алады. Сондықтан мальтоза — тотықсыздандырғыш қант. Сахарозада мұндай бос C1 жоқ.", cam: 1 }],
    d: function () {
      var y = 140;
      return G('data-m="0,0;0,0;12,0;12,0"', glc(240, y) + T(240, y + 98, "глюкоза", "s") + ci(296, y, 7, "hotf") + T(301, y - 12, "C1", "t", "start") + G('data-v="0"', ln("M296 " + y + "v26", "hot") + T(298, y + 44, "OH", "t hotx"))) +
        G('data-m="0,0;0,0;-12,0;-12,0"', glc(440, y, { no4: 1 }) + T(440, y + 98, "глюкоза", "s") + ci(384, y, 7, "hotf") + T(379, y - 12, "C4", "t", "end") + G('data-v="0"', ln("M384 " + y + "v26", "hot") + T(382, y + 44, "HO", "t hotx")) + G('data-v="1"', ln("M384 " + y + "v26", "hot") + T(384, y + 44, "O", "t hotx")) + ln("M496 " + y + "v26", "k") + T(496, y + 44, "OH", "s") + G('data-v="3"', ci(496, y, 8, "hotf") + T(508, y - 8, "бос C1", "t hotx", "start"))) +
        G('data-v="1,2"', G('data-m="0,-70;0,0;0,40;0,40" data-f="1,2"', '<rect x="304" y="206" width="72" height="34" rx="17" class="f2"/>' + T(340, 229, "H₂O"))) +
        G('data-v="2,3"', ln("M308 " + y + "v22L330 " + (y + 31) + "M372 " + y + "v22L350 " + (y + 31), "hot") + T(340, y + 40, "O", "t hotx")) + G('data-v="2"', T(340, 60, "α(1→4)", "t hotx"));
    }, cams: [[170, 340], [222, 340]] };
  /* ---- полисахаридтер ---- */
  function hx(x, y, r, c) { var s = ""; for (var i = 0; i < 6; i++) s += (i ? "L" : "M") + (x + r * Math.cos(i * Math.PI / 3)).toFixed(1) + " " + (y + r * Math.sin(i * Math.PI / 3)).toFixed(1); return '<path class="' + (c || "hx") + '" d="' + s + 'Z"/>'; }
  function tree(x, y, a, len, dep, every, out) {
    var k = 0, px = x, py = y;
    for (var i = 0; i < len; i++) { px += 17 * Math.cos(a); py += 17 * Math.sin(a); out.b.push([x, y, px, py]); out.h.push([px, py, i === len - 1 && 1]); x = px; y = py; if (dep && i % every === every - 2) { var sd = (k++ % 2 ? -1 : 1), na = a + sd * .95, bx = x + 25 * Math.cos(na), by = y + 25 * Math.sin(na); out.r.push([x, y, bx, by]); out.h.push([bx, by]); tree(bx, by, na - sd * .25, dep > 1 ? len - 2 : (len > 9 ? 5 : 3), dep - 1, every, out); } }
    return out;
  }
  function tre(o) { return ln(o.b.map(function (q) { return "M" + q.map(function (v) { return v.toFixed(1); }).join(" "); }).join("").replace(/M(\S+) (\S+) (\S+) (\S+?)(?=M|$)/g, "M$1 $2L$3 $4"), "k") + ln(o.r.map(function (q) { return "M" + q[0].toFixed(1) + " " + q[1].toFixed(1) + "L" + q[2].toFixed(1) + " " + q[3].toFixed(1); }).join(""), "hot b3") + o.h.map(function (h) { return hx(h[0], h[1], 7.5, h[2] ? "hx e" : "hx"); }).join(""); }
  SC.poly = { t: "Бір мономер — төрт түрлі материал", w: 680, h: 360, s: [
    { n: "Амилоза", x: "Крахмалдың тармақталмаған бөлігі. α(1→4) байланыстары тізбекті спираль етіп бұрайды. Йод осы спиральдің ішіне еніп, көк түс береді." },
    { n: "Амилопектин", x: "Крахмалдың тармақталған бөлігі. Әр 24–30 қалдықтан кейін α(1→6) байланысынан жаңа тармақ басталады, ол қызғылт сары түспен берілген." },
    { n: "Гликоген", x: "Құрылысы сондай, бірақ тармақтары жиі: әр 8–12 қалдықта. Жасыл ұштар көп, ал ферменттер глюкозаны дәл ұштарынан үзеді. Сондықтан ол тез босайды." },
    { n: "Целлюлоза", x: "β(1→4) байланыстары тізбекті түзу етеді. Көрші тізбектер сутектік байланыспен (үзік сызық) бірігіп, берік талшық түзеді." }],
    d: function () {
      var i, p = [], am = "", t1, t2, ce = "";
      function sg(k) { var a = (k * 60 + 30) * Math.PI / 180; return [10 + k * 13, 160 + 52 * Math.sin(a), Math.cos(a)]; }
      var bk = "", fr = ""; for (i = 0; i < 52; i++) { var q0 = sg(i), d1 = "", z; for (z = 0; z <= 6; z++) { var w = sg(i + z / 6); d1 += (z ? "L" : "M") + w[0].toFixed(1) + " " + w[1].toFixed(1); } var fro = sg(i + .5)[2] > 0; if (fro) fr += ln(d1, "k b2"); else bk += ln(d1, "k"); p.push(q0); }
      p.forEach(function (q) { var g = hx(q[0], q[1], q[2] > -.01 ? 10.5 : 8); if (q[2] > -.01) fr += g; else bk += g; });
      am = '<g opacity=".5">' + bk + "</g>" + '<path d="M16 160H668" class="l iod"/>' + fr + T(340, 262, "спираль ішіндегі йод тізбегі", "s");
      t1 = { b: [], r: [], h: [[196, 180]] }; tree(196, 180, 0, 17, 1, 7, t1);
      t2 = { b: [], r: [], h: [[340, 168]] }; [0, 2.09, 4.19].forEach(function (q) { tree(340, 168, q - .5, 6, 2, 3, t2); });
      for (var r = 0; r < 4; r++) { for (i = 0; i < 22; i++) { var x = 46 + i * 28, y = 92 + r * 48; ce += (i ? ln("M" + (x - 18) + " " + y + "H" + (x - 10), "k") : "") + hx(x, y, 10) + (r < 3 && i % 2 === r % 2 ? ln("M" + x + " " + (y + 12) + "v24", "hb") : ""); } }
      return G('data-v="0"', am) + G('data-v="1"', tre(t1) + T(340, 300, "α(1→6) — тармақ басталатын жер", "s")) + G('data-v="2"', '<g transform="translate(340 160) scale(.74) translate(-340 -168)">' + tre(t2) + "</g>") + G('data-v="3"', ce + T(340, 290, "көрші тізбектер арасында сутектік байланыс", "s")) + T(340, 346, "Алтыбұрыш — бір глюкоза қалдығы. Масштабсыз", "s mutx");
    } };
  /* ---- май қышқылдары ---- */
  function fa(x, y, bent) {
    var s = "M" + x + " " + y, px = x, py = y, a, i, db = "", sd;
    for (i = 1; i < 18; i++) { sd = i % 2 ? 1 : -1; if (bent && i > 8) a = -.62 + sd * .5; else a = sd * .5; if (bent && i === 9) a = -.3; var nx = px + 10.4 * Math.sin(a), ny = py + 10.4 * Math.cos(a); if (bent && i === 9) db = ln("M" + (px - 4).toFixed(1) + " " + py.toFixed(1) + "L" + (nx - 4).toFixed(1) + " " + ny.toFixed(1) + "M" + px.toFixed(1) + " " + py.toFixed(1) + "L" + nx.toFixed(1) + " " + ny.toFixed(1), "hot b3"); s += "L" + nx.toFixed(1) + " " + ny.toFixed(1); px = nx; py = ny; }
    return ln(s, "tail") + db + ci(x, y - 6, 9, "f5");
  }
  SC.pack = { t: "Неге май қатты, ал өсімдік майы сұйық", w: 680, h: 340, s: [
    { n: "Стеарин (18:0)", x: "Қос байланысы жоқ, тізбегі түзу. Мұндай тізбектер бір-біріне тығыз жанасады, араларындағы тартылыс күшті.", cam: 0 },
    { n: "Олеин (18:1)", x: "Ортасында бір цис қос байланыс бар, ол қызғылт сары түспен берілген. Тізбек дәл сол жерде иіледі.", cam: 1 },
    { n: "Жиналуы", x: "Иілген тізбектер арасында бос орын қалады. Жанасуы аз, демек тартылысы да әлсіз.", cam: 1 },
    { n: "Бөлме температурасы", x: "20 °C-та стеарин қышқылы қатты күйде қалады (балқу температурасы 69,6 °C), ал олеин қышқылы сұйық (13,4 °C).", cam: 1 }],
    d: function (m) {
      var L = rep(7, function (i) { return G('data-m="0,0;0,0;0,0;0,0"', fa(92 + i * 25, 74)); }), dx = [-112, -56, 0, 56, 112];
      var R = dx.map(function (d, i) { var f = function (q) { return (d * q).toFixed(0); }; return i === 2 ? G('style="transform-origin:520px 150px" data-m="0,0;0,0;0,0;4,4,5"', fa(520, 74, 1)) : '<g data-v="0,2,3">' + G('style="transform-origin:' + (520 + d) + 'px 150px" data-m="' + f(0) + ",0;" + f(0) + ",0;" + f(-.24) + ",0;" + f(-.08) + "," + [10, -6, 0, 12, -4][i] + "," + [8, -7, 0, 9, -8][i] + '"', fa(520 + d, 74, 1)) + "</g>"; }).join("");
      var ph = m ? '0,0;0,0;0,0;' : "", tt = function (a) { return m ? 'data-v="' + a + '"' : 'data-v="0,1,2,3"'; };
      return G('data-f="0,3"', G(m ? 'data-m="' + ph + '333,62,0,.55"' : "", L) + G(tt("0,1,2"), T(170, 40, "Стеарин қышқылы", "h") + T(170, 268, "тығыз орналасқан", "s"))) +
        G('data-f="1,2,3"', G(m ? 'data-m="' + ph + '317,62,0,.55"' : "", R) + G(tt("0,1,2"), T(505, 40, "Олеин қышқылы", "h")) + G('data-v="1"', ln("M462 168H488", "mut", AR) + T(456, 164, "цис", "t hotx", "end") + T(456, 182, "C=C", "t hotx", "end")) + G('data-v="0,2"', T(505, 268, "арасында бос орын бар", "s"))) +
        G('data-v="3"', (m ? T(428, 76, "Стеарин", "h") + T(592, 76, "Олеин", "h") : "") + [[m ? 428 : 170, "қатты", "f2"], [m ? 592 : 505, "сұйық", "f3"]].map(function (q) { return '<rect x="' + (q[0] - 50) + '" y="' + (m ? 236 : 288) + '" width="100" height="30" rx="15" class="' + q[2] + '"/>' + T(q[0], m ? 256 : 308, q[1], "t in"); }).join(""));
    }, cams: [[5, 330], [345, 330]] };
  /* ---- фосфолипидтер ---- */
  function pl(x, y, up, c) { var d = up ? -1 : 1; return ln("M" + (x - 3.5) + " " + (y + 8 * d) + "q-3 " + 12 * d + " 0 " + 24 * d + "t0 " + 24 * d + "M" + (x + 3.5) + " " + (y + 8 * d) + "q3 " + 12 * d + " 0 " + 24 * d + "t0 " + 24 * d, "tail") + ci(x, y, 8, c || "f5"); }
  SC.bilayer = { t: "Фосфолипидтер қабықшаны өздері құрайды", w: 680, h: 360, s: [
    { n: "Бір молекула", x: "Басы суды ұнатады (гидрофильді): онда фосфат тобы бар. Екі құйрығы — май қышқылының тізбектері, олар судан қашады (гидрофобты)." },
    { n: "Суға түскенде", x: "Молекулалар суда шашырап тұрғанда құйрықтары сумен жанасады. Бұл тиімсіз күй." },
    { n: "Қос қабат", x: "Құйрықтар ішке жасырынып, бастары екі жақтағы суға қарайды. Қос қабат осылай, сырттан көмексіз түзіледі." },
    { n: "Не өтеді", x: "Кішкентай полярсыз O₂ қабаттың өзінен өтеді. Na⁺ ионын гидрофобты орта өткізбейді, ол тек арнайы ақуыз арқылы өтеді.", mv: [["n", "M235 60V300", 2, "O₂"], ["p", "M440 60V300", 2, "Na⁺"]] }],
    d: function () {
      var s = "", N = 34, seed = 7, rnd = function () { seed = (seed * 16807) % 2147483647; return seed / 2147483647; };
      for (var i = 0; i < N; i++) { var x = 14 + i * 20, gap = x > 412 && x < 468; if (gap) continue; [0, 1].forEach(function (u) { var rx = (rnd() * 60 - 30).toFixed(0), ry = ((u ? 1 : -1) * rnd() * 46).toFixed(0), ro = (rnd() * 300 - 150).toFixed(0), q = rx + "," + ry + "," + ro; s += '<g data-m="' + q + ";" + q + ';0,0,0;0,0,0" style="transform-origin:' + x + "px " + (u ? 218 : 142) + 'px">' + (i % 2 ? pl(x, u ? 238 : 122, u) : pl(x, u ? 238 : 122, u)) + "</g>"; }); }
      return '<rect width="680" height="360" class="wat"/>' + G('data-v="1,2,3"', s) + G('data-v="2,3"', '<rect x="419" y="106" width="16" height="148" rx="8" class="f1"/><rect x="445" y="106" width="16" height="148" rx="8" class="f1"/>' + T(454, 278, "ақуыз", "s", "start")) + G('data-v="2"', T(340, 84, "су", "s") + T(340, 290, "су", "s")) + G('data-v="3"', T(318, 60, "Na⁺") + ln("M318 68V106", "hot") + ln("M308 104l20 14M328 104l-20 14", "hot b3")) +
        G('data-v="0"', '<g transform="translate(290 92)">' + ln("M-9 24q-10 32 0 64t0 64M9 24q10 32 0 64t0 64", "tail b4") + ci(0, 0, 27, "f5") + T(0, 5, "P", "h") + "</g>" + T(336, 88, "бас", "h", "start") + T(336, 108, "гидрофильді", "s", "start") + T(336, 178, "екі құйрық", "h", "start") + T(336, 198, "гидрофобты", "s", "start"));
    } };
  SC.soap = { t: "Сабын май тамшысын қалай шаяды", w: 680, h: 340, s: [
    { n: "Сабын мен май", x: "Сабын молекуласының бір ұшы иондық (–COO⁻), екінші ұшы — ұзын көмірсутек құйрығы. Май тамшысы суда ерімейді." },
    { n: "Құйрық майға енеді", x: "Гидрофобты құйрықтар май тамшысына енеді, ал теріс зарядты бастары сыртта, су жағында қалады." },
    { n: "Мицелла", x: "Тамшы иондық бастармен толық қоршалды. Бірдей зарядты тамшылар бір-бірін тебеді, сондықтан қайта бірікпейді." },
    { n: "Шайылады", x: "Қоршалған тамшы суда қалқып жүреді де, сумен бірге шайылып кетеді." }],
    d: function (m) {
      var s = ""; for (var i = 0; i < 16; i++) { var a = i * 22.5, r = a * Math.PI / 180, ux = Math.cos(r), uy = Math.sin(r), o1 = 34 + (i * 37 % 30), q = (ux * o1).toFixed(0) + "," + (uy * o1 * .5).toFixed(0) + "," + (i * 67 % 150 - 75), z = i % 2 ? "0,0,0" : (ux * 22).toFixed(0) + "," + (uy * 20).toFixed(0) + ",24"; s += '<g data-m="' + q + ";" + z + ';0,0,0;0,0,0" style="transform-origin:' + (340 + 92 * ux).toFixed(0) + "px " + (164 + 92 * uy).toFixed(0) + 'px"><g transform="translate(340 164) rotate(' + a + ')">' + ln("M40 0l8 -5 8 10 8 -10 8 10 8 -10 8 10 5 -5", "tail") + ci(100, 0, 9, "f5") + '<path d="M96 0h8" class="l k" /></g></g>'; }
      return '<rect width="680" height="340" class="wat"/>' + G('data-m="0,0;0,0;0,0;' + (m ? 58 : 110) + ',0"', ci(340, 164, 60, "oil") + s + T(340, 169, "май", "h")) + G('data-v="0"', T(340, 322, "су", "s")) + G('data-v="3"', [60, 130, 290].map(function (y, i) { return ln("M" + (196 + i * 14) + " " + y + "h" + (i === 2 ? 120 : 74), "mut", AR); }).join("") + T(200, 170, "су ағыны", "s", "start"));
    } };
  /* ---- фотосинтез ---- */
  SC.light = { t: "Жарық реакциялары: тилакоид мембранасында", w: 680, h: 400, s: [
    { n: "Су ыдырайды", x: "Жарық II фотожүйеден электронды қоздырып шығарады. Оның орнын судан алынған электрон толтырады, сондықтан O₂ судан бөлінеді.", cam: 0, mv: [["e", "M130 304V268Q104 256 98 190", 3], ["p", "M152 312Q206 296 226 346", 3]] },
    { n: "Электрон тізбегі", x: "Электрон b₆f кешені арқылы I фотожүйеге өтеді. Сол кезде протондар стромадан тилакоид ішіне айдалады.", cam: 1, mv: [["e", "M170 240H288Q330 292 354 276T396 236", 4], ["p", "M257 112V340", 3]] },
    { n: "NADPH түзіледі", x: "I фотожүйе жарықты сіңіріп, электронға қайтадан энергия береді. Екі электрон бір NADP⁺-ты NADPH-қа дейін тотықсыздандырады.", cam: 2, mv: [["e", "M460 236V180Q458 130 470 118", 3]] },
    { n: "АТФ түзіледі", x: "Тилакоид ішінде жиналған протондар АТФ-синтаза арқылы стромаға қайтады. Осы ағынның энергиясымен АДФ пен фосфаттан АТФ түзіледі.", cam: 3, mv: [["p", "M470 336Q552 352 580 290V168L662 124V60", 5]] }],
    d: function (m) {
      var s = ""; for (var x = 8; x < 680; x += 14) { if (Math.abs(x - 130) < 50 || Math.abs(x - 285) < 38 || Math.abs(x - 430) < 48 || Math.abs(x - 580) < 22) continue; s += ln("M" + (x - 2) + " 190v22M" + (x + 2) + " 190v22M" + (x - 2) + " 240v-22M" + (x + 2) + " 240v-22", "tail b1") + ci(x, 184, 5, "lip") + ci(x, 246, 5, "lip"); }
      function sun(a) { return ln("M" + a + " 62q9 -7 14 4t14 4t14 4t14 4t9 28", "sun", AR) + T(a + 4, 50, "жарық", "s"); }
      return '<rect y="246" width="680" height="154" class="wat"/>' + s + G('data-f="0"', sun(52) + '<ellipse cx="130" cy="212" rx="46" ry="58" class="f1"/>' + T(130, 209, "ФЖ II", "h in") + T(130, 228, "P680", "s in") + T(130, 318, "2H₂O") + ln("M106 322L76 342", "mut", AR) + T(56, 358, "O₂")) +
        G('data-f="1"', '<ellipse cx="285" cy="214" rx="35" ry="50" class="f3"/>' + T(285, 212, "b₆f", "h in") + T(285, 230, "кешені", "s in")) + G('data-f="2"', sun(352) + '<ellipse cx="430" cy="212" rx="44" ry="56" class="f1"/>' + T(430, 209, "ФЖ I", "h in") + T(430, 228, "P700", "s in") + T(490, 84, "NADP⁺", "s") + ln("M490 90v12", "mut", AR) + T(494, 120, "NADPH")) +
        G('data-f="3"', '<rect x="563" y="158" width="34" height="98" rx="8" class="f4"/><ellipse cx="580" cy="132" rx="48" ry="36" class="f4"/>' + T(580, 130, "АТФ-", "h in") + T(580, 148, "синтаза", "s in") + T(590, 78, "АДФ + Pᵢ → АТФ")) +
        (m ? [0, 116, 280, 340] : [0]).map(function (x, i) { var q = T(x + 14, 24, "строма", "s mutx", "start") + T(x + 14, 388, "тилакоид іші", "s mutx", "start"); return m ? G('data-v="' + i + '"', q) : q; }).join("");
    }, cams: [[0, 340], [116, 340], [280, 340], [340, 340]], key: "ep" };
  function chain(x, y, n, hot) { return ln("M" + x + " " + y + "h" + (n - 1) * 11, "k") + rep(n, function (i) { return ci(x + i * 11, y, 5, i === hot ? "hotf" : "cb"); }); }
  SC.calvin = { t: "Кальвин циклі: көміртекті санап шығайық", w: 680, h: 432, s: [
    { n: "Бекіту", x: "Үш CO₂ молекуласы бес көміртекті үш рибулоза-1,5-бисфосфатқа (РуБФ) қосылады. Рубиско катализдейді, алты 3-фосфоглицерат (3-ФГ) түзіледі: 15 + 3 = 18 көміртек.", mv: [["c", "M340 34V92Q400 100 424 138", 3]] },
    { n: "Тотықсыздану", x: "3-ФГ молекулалары 6 АТФ пен 6 NADPH жұмсап, глицеральдегид-3-фосфатқа (ГАФ) айналады. Көміртек саны өзгермейді: 18.", mv: [["e", "M446 220Q436 284 384 316", 3]] },
    { n: "Өнім шығады", x: "Алты ГАФ-тың біреуі циклден шығып, глюкоза мен крахмал түзуге жұмсалады: 3 көміртек кетті, 15 қалды." },
    { n: "Қалпына келу", x: "Қалған бес ГАФ (5 × 3 = 15 көміртек) 3 АТФ есебінен қайтадан үш РуБФ түзеді (3 × 5 = 15). Айналым жабылды.", mv: [["c", "M296 316Q244 284 234 220", 3]] }],
    d: function () {
      function stack(x, y, r, c, n, hot) { var s = ""; for (var i = 0; i < r * c; i++) s += '<g' + (n === 3 && x === 298 && i === 5 ? ' data-m="0,0;0,0;72,28;72,28"' : "") + ">" + chain(x + (i % c) * 44, y + Math.floor(i / c) * 17, n, hot && i % 2 === 0 ? 0 : -1) + "</g>"; return s; }
      return ln("M262 112A118 118 0 0 1 418 112", "cyc", AR) + ln("M452 212A118 118 0 0 1 396 300", "cyc", AR) + ln("M284 300A118 118 0 0 1 228 212", "cyc", AR) +
        G('data-f="0"', T(340, 24, "3 CO₂", "h") + T(340, 128, "рубиско", "s")) + G('data-f="0,3"', T(222, 138, "3 × РуБФ", "h") + stack(200, 156, 3, 1, 5)) + G('data-f="0,1"', T(456, 138, "6 × 3-ФГ", "h") + stack(424, 156, 3, 2, 3, 1)) +
        G('data-f="1"', T(482, 244, "6 АТФ", "t hotx") + T(476, 264, "6 NADPH", "t hotx")) + G('data-f="1,2,3"', G('data-v="0,1"', T(340, 318, "6 × ГАФ", "h")) + G('data-v="2,3"', T(340, 318, "5 × ГАФ", "h")) + stack(298, 336, 3, 2, 3)) + G('data-v="2,3"', T(425, 382, "1 × ГАФ", "h") + T(425, 422, "глюкозаға", "s")) + G('data-f="3"', T(206, 254, "3 АТФ", "t hotx")) +
        ["15 + 3 = 18 C", "18 C", "18 − 3 = 15 C", "15 C"].map(function (c, i) { return G('data-v="' + i + '"', T(340, 216, c, "h big")); }).join("") + T(340, 238, "көміртек саны", "s");
    } };

  VIZ.scn = function (el, id) {
    var S = SC[id]; if (!S) return; var u = "sc" + (++uid), st = 0, mov = [], on = true, vis = false, raf = 0, hasMv = S.s.some(function (q) { return q.mv; });
    el.innerHTML = '<figure class="scn"><figcaption class="scn-h">' + S.t + '</figcaption><div class="scn-w"><svg role="img" aria-label="' + S.t + '"></svg>' + (hasMv && !still.matches ? '<button type="button" class="scn-p">Тоқтату</button>' : "") + "</div>" + (S.key ? '<p class="scn-k"><i class="e"></i>электрон<i class="p"></i>протон H⁺</p>' : "") + '<div class="scn-b" role="group" aria-label="Қадамдар">' + S.s.map(function (q, i) { return '<button type="button" data-i="' + i + '"><b>' + (i + 1) + "</b><span>" + sb(q.n) + "</span></button>"; }).join("") + '</div><p class="scn-x" aria-live="polite"></p></figure>';
    var svg = el.querySelector("svg"), x = el.querySelector(".scn-x"), pb = el.querySelector(".scn-p"), ly, cam = null;
    function has(e, k) { return e.getAttribute(k).split(",").indexOf(String(st)) >= 0; }
    function build() { svg.innerHTML = '<defs><marker id="' + u + '" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M2 1L8 5L2 9" class="l" style="stroke:context-stroke;stroke-width:1.6"/></marker></defs>' + S.d(small.matches).replace(/#@a/g, "#" + u) + '<g class="mv"></g>'; ly = svg.querySelector(".mv"); cam = null; }
    function setCam(c) { svg.setAttribute("viewBox", c.map(function (v) { return v.toFixed(1); }).join(" ")); cam = c; }
    function target() { if (!small.matches) return [0, 0, S.w, S.h]; var c = S.cams ? S.cams[S.s[st].cam] : [170, 340]; return [c[0], 0, c[1], S.h]; }
    function go(i, first) {
      st = i; [].forEach.call(el.querySelectorAll(".scn-b button"), function (b, k) { b.setAttribute("aria-pressed", String(k === i)); });
      x.innerHTML = sb(S.s[i].x);
      [].forEach.call(svg.querySelectorAll("[data-f]"), function (e) { e.classList.toggle("dim", !has(e, "data-f")); });
      [].forEach.call(svg.querySelectorAll("[data-v]"), function (e) { e.classList.toggle("hid", !has(e, "data-v")); });
      [].forEach.call(svg.querySelectorAll("[data-m]"), function (e) { var q = (e.getAttribute("data-m").split(";")[i] || "0,0").split(","); e.style.transform = "translate(" + q[0] + "px," + q[1] + "px) rotate(" + (q[2] || 0) + "deg) scale(" + (q[3] || 1) + ")"; });
      var a = cam, b = target(), t0 = performance.now(); if (!a || first || still.matches || a[0] === b[0] && a[2] === b[2]) setCam(b); else (function f(t) { if (st !== i || !svg.isConnected) return; var k = Math.min(1, Math.max(0, (t - t0) / 450)), q = 1 - Math.pow(1 - k, 3); setCam(a.map(function (v, j) { return v + (b[j] - v) * q; })); if (k < 1) requestAnimationFrame(f); })(t0);
      mov = []; ly.innerHTML = ""; (S.s[i].mv || []).forEach(function (m) { var p = document.createElementNS("http://www.w3.org/2000/svg", "path"); p.setAttribute("d", m[1]); p.setAttribute("class", "l way " + m[0]); ly.appendChild(p); var L = p.getTotalLength(); for (var j = 0; j < m[2]; j++) { var g = document.createElementNS("http://www.w3.org/2000/svg", "g"); g.innerHTML = m[3] ? '<rect x="-19" y="-12" width="38" height="24" rx="12" class="m ' + m[0] + '"/><text y="5" text-anchor="middle" class="s inm">' + m[3] + "</text>" : '<circle r="6" class="m ' + m[0] + '"/>'; ly.appendChild(g); mov.push({ p: p, L: L, o: (j + .5) / m[2], g: g }); } });
      if (pb) pb.hidden = !mov.length; put(clock); run();
    }
    var clock = 0, last = 0;
    function put(t) { mov.forEach(function (q) { var k = (t / 4200 + q.o) % 1, c = q.p.getPointAtLength(k * q.L); q.g.setAttribute("transform", "translate(" + c.x.toFixed(1) + " " + c.y.toFixed(1) + ")"); q.g.setAttribute("opacity", Math.min(1, k * 8, (1 - k) * 8).toFixed(2)); }); }
    function run() { if (raf || still.matches) return; last = 0; raf = requestAnimationFrame(function f(t) { raf = 0; if (!svg.isConnected || !vis || !on || !mov.length || document.hidden) return; clock += last ? Math.min(60, t - last) : 0; last = t; put(clock); raf = requestAnimationFrame(f); }); }
    el.querySelector(".scn-b").addEventListener("click", function (e) { var b = e.target.closest("button"); if (b) go(+b.getAttribute("data-i")); });
    if (pb) pb.addEventListener("click", function () { on = !on; pb.textContent = on ? "Тоқтату" : "Жалғастыру"; run(); });
    if (window.IntersectionObserver) new IntersectionObserver(function (r) { vis = r[r.length - 1].isIntersecting; if (vis) run(); }).observe(svg); else vis = true;
    document.addEventListener("visibilitychange", function () { if (!document.hidden) run(); });
    if (small.addEventListener) small.addEventListener("change", function () { if (svg.isConnected) { build(); go(st, 1); } });
    build(); go(0, 1);
  };

  /* ---- сабақтарға қосу: тақырыптың соңына көрініс, содан кейін қадамдық есеп ---- */
  function les(id) { for (var f in CRS) { var r = (CRS[f].L || []).filter(function (l) { return l.id === id; })[0]; if (r) return r; } }
  function rm(id, v) { var l = les(id); if (l) l.body = l.body.filter(function (b) { return !(b.t === "viz" && b.id === v); }); }
  function put(id, head, blocks) { var l = les(id); if (!l) return; var b = l.body, i = -1, j; b.forEach(function (q, k) { if (q.t === "h" && q.x === head) i = k; }); if (i < 0) return; for (j = i + 1; j < b.length && b[j].t !== "h"; j++) if (b[j].t === "life" || b[j].t === "err" || (b[j].t === "note" && /^Қорытынды/.test(b[j].x))) break; b.splice.apply(b, [j, 0].concat(blocks)); }
  function V(x) { return { t: "viz", id: "scn:" + x }; }
  function EX(o) { o.t = "ex"; return o; }
  put("b_carb", "Циклдік пішін және аномерлер", [V("ring")]);
  put("b_carb", "Дисахаридтер және гликозидтік байланыс", [V("link")]);
  put("b_carb", "Полисахаридтер", [V("poly"), EX({ title: "Крахмалдан қанша глюкоза алынады?", given: ["m(крахмал) = 8,1 г", "M(C₆H₁₀O₅) = 162 г/моль", "M(C₆H₁₂O₆) = 180 г/моль"], find: "m(глюкоза), гидролиз толық жүрді", steps: [["Теңдеуін жазамыз", "(C₆H₁₀O₅)ₙ + nH₂O → nC₆H₁₂O₆. Әр қалдыққа бір су қосылып, бір глюкоза береді."], ["Қалдықтардың зат мөлшері", "n = 8,1 / 162 = **0,05 моль**."], ["Глюкоза массасы", "Глюкоза да 0,05 моль: m = 0,05 · 180 = **9,0 г**."], ["Тексереміз", "Масса 0,9 г артты. Бұл — қосылған судың массасы: 0,05 · 18 = 0,9 г."]], ans: "9,0 г глюкоза" })]);
  put("b_lip", "Май қышқылдары", [V("pack")]);
  put("b_lip", "Триацилглицеролдар — энергия қоры", [V("soap"), EX({ title: "Тристеаринді сабындауға қанша NaOH керек?", given: ["m(тристеарин) = 89 г", "M(C₅₇H₁₁₀O₆) = 890 г/моль", "M(NaOH) = 40 г/моль"], find: "m(NaOH) және m(сабын)", steps: [["Теңдеуін жазамыз", "C₅₇H₁₁₀O₆ + 3NaOH → C₃H₅(OH)₃ + 3C₁₇H₃₅COONa. Майда үш эфир байланысы бар, сондықтан NaOH үш есе көп."], ["Майдың зат мөлшері", "n = 89 / 890 = **0,1 моль**."], ["NaOH массасы", "n(NaOH) = 3 · 0,1 = 0,3 моль; m = 0,3 · 40 = **12 г**."], ["Сабын массасы", "n(C₁₇H₃₅COONa) = 0,3 моль, M = 306 г/моль; m = 0,3 · 306 = **91,8 г**."]], ans: "12 г NaOH; 91,8 г натрий стеараты" })]);
  put("b_lip", "Фосфолипидтер және липидтік қос қабат", [V("bilayer")]);
  put("b_photo", "Жарық реакциялары", [V("light")]);
  put("b_photo", "Кальвин циклі (көміртекті бекіту)", [V("calvin"), EX({ title: "Бір глюкоза молекуласының «бағасы»", given: ["Глюкозада 6 көміртек бар", "бір CO₂-ге 3 АТФ және 2 NADPH жұмсалады", "бір O₂ бөлінгенде 2 NADPH түзіледі"], find: "АТФ, NADPH және бөлінген O₂ саны", steps: [["CO₂ саны", "6 көміртек үшін **6 CO₂** бекітілуі керек."], ["АТФ пен NADPH", "АТФ: 6 · 3 = **18**. NADPH: 6 · 2 = **12**."], ["Бөлінген O₂", "12 NADPH / 2 = **6 O₂**."], ["Тексереміз", "Жалпы теңдеуде де 6CO₂ + 6H₂O → C₆H₁₂O₆ + 6O₂. Сәйкес келді."]], ans: "18 АТФ, 12 NADPH, 6 O₂" })]);
  function Q(id, q) { var o = LX[id] = LX[id] || {}; o.q = (o.q || []).concat(q); }
  Q("b_carb", [["α-глюкоза β-глюкозаға қалай айналады?", "Сақина ашылып, C1 бұрылып, қайта жабылады", "C4-тегі OH тобы үзіліп кетеді", "Екі молекула бірігеді", "Су молекуласы бөлінеді", "Ауысу ашық тізбек арқылы жүреді: мутаротация."], ["Екі глюкоза мальтозаға біріккенде не бөлінеді?", "H₂O", "CO₂", "O₂", "H₂", "Бұл — конденсация реакциясы."]]);
  Q("b_lip", [["Сабын мицелласында молекуланың қай бөлігі суға қарайды?", "Иондық басы (–COO⁻)", "Көмірсутек құйрығы", "Екеуі де", "Ешқайсысы", "Құйрықтар май тамшысының ішінде қалады."], ["Na⁺ ионы жасуша қабықшасынан қалай өтеді?", "Арнайы ақуыз арқылы", "Құйрықтар арасынан еркін", "Майда еріп", "Мүлде өтпейді", "Гидрофобты орта ионды өткізбейді."]]);
  Q("b_photo", [["Кальвин циклінде алты ГАФ-тың нешеуі циклден шығады?", "Біреуі", "Үшеуі", "Бесеуі", "Алтауы", "Қалған бесеуі үш РуБФ-ны қалпына келтіреді: 5 × 3 = 3 × 5."], ["Тилакоид ішінде жиналған протондардың энергиясы неге жұмсалады?", "АТФ түзуге", "Суды ыдыратуға", "CO₂ бекітуге", "Хлорофилл түзуге", "Протондар АТФ-синтаза арқылы стромаға қайтады."]]);

  window.CHB_SCNK = { T: T, ln: ln, ci: ci, G: G, rep: rep, AR: AR, chain: chain, put: put, rm: rm, V: V, EX: EX, Q: Q };
  var c = document.createElement("style"); c.textContent =
    ".scn{--s1:#cfe6d6;--s2:#d5e5f2;--s3:#f5e2c0;--s4:#ded8ee;--s5:#f3d3c6;--sw:#eef4f8;--sk:#46545f;--st:#b59a5c;--sh:#c2571f;--se:#2f78b7;--sc:#6d7a84;--sg:#2f8a5b;--sin:#22303a;margin:8px 0 22px;border:1px solid var(--line);border-radius:12px;background:var(--surface);overflow:hidden}" +
    ':root[data-theme="dark"] .scn{--s1:#24513c;--s2:#23455c;--s3:#5b4520;--s4:#443a66;--s5:#6b3b2a;--sw:#172733;--sk:#b9c6ce;--st:#c9ad6b;--sh:#f0915a;--se:#74b4ea;--sc:#93a3ad;--sg:#67c795;--sin:#f0f5f7}@media(prefers-color-scheme:dark){:root:not([data-theme]) .scn{--s1:#24513c;--s2:#23455c;--s3:#5b4520;--s4:#443a66;--s5:#6b3b2a;--sw:#172733;--sk:#b9c6ce;--st:#c9ad6b;--sh:#f0915a;--se:#74b4ea;--sc:#93a3ad;--sg:#67c795;--sin:#f0f5f7}}' +
    ".scn-h{padding:14px 18px 10px;font:600 17px/1.4 var(--f-read,inherit);color:var(--ink);text-align:left}.scn-w{position:relative;border-block:1px solid var(--line)}.scn svg{display:block;width:100%;height:auto;max-width:none;margin:0;background:none}.scn-p{position:absolute;right:10px;top:10px;min-height:36px;padding:4px 12px;border:1px solid var(--line2,var(--line));border-radius:8px;background:var(--surface);color:var(--ink2);font:500 13px var(--f-read,inherit);cursor:pointer}.scn-p[hidden]{display:none}" +
    ".scn .scn-k{display:flex;gap:8px;align-items:center;margin:0;padding:10px 18px 0;font-size:14px;color:var(--ink2);max-width:none}.scn-k i{width:12px;height:12px;border-radius:50%;background:var(--se)}.scn-k i.p{background:var(--sh);margin-left:12px}.scn-b{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:8px;padding:14px 18px 0}.scn-b button{display:flex;align-items:center;gap:8px;min-height:48px;padding:6px 10px;border:1px solid var(--line2,var(--line));border-radius:10px;background:var(--surface);color:var(--ink);font:500 15px/1.25 var(--f-read,inherit);text-align:left;cursor:pointer}.scn-b b{font-weight:600;color:var(--ink2)}.scn-b button:hover{border-color:var(--pa)}.scn-b button[aria-pressed=true]{border-color:var(--pa);box-shadow:inset 0 0 0 1px var(--pa);color:var(--pa)}.scn-b button[aria-pressed=true] b{color:var(--pa)}.scn-b button:focus-visible,.scn-p:focus-visible{outline:2px solid var(--pa);outline-offset:2px}.scn .scn-x{margin:0;padding:14px 18px 18px;max-width:72ch;min-height:5.6em;font-size:16px;line-height:1.6;color:var(--ink)}" +
    ".scn text{font-family:var(--f-read,inherit);fill:var(--ink);font-size:14.5px}.scn text.s{font-size:13px;fill:var(--ink2)}.scn text.h{font-weight:600}.scn text.big{font-size:19px}.scn text.mutx{fill:var(--ink2)}.scn text.hotx{fill:var(--sh);font-weight:600}.scn text.o{font-weight:600}.scn text.in,.scn text.inm{fill:var(--sin)}" +
    ".scn .l{fill:none;stroke:var(--sk);stroke-width:1.6;stroke-linecap:round;stroke-linejoin:round}.scn .l.b1{stroke-width:1}.scn .l.b2{stroke-width:3}.scn .l.b3{stroke-width:4}.scn .l.b4{stroke-width:4}.scn .l.hot{stroke:var(--sh);stroke-width:2.6}.scn .l.mut{stroke:var(--ink2)}.scn .l.hot.b3{stroke-width:3.4}.scn .l.tail{stroke:var(--st);stroke-width:2}.scn .l.tail.b1{stroke-width:1}.scn .l.tail.b4{stroke-width:4}.scn .l.sun{stroke:#dd9a1c;stroke-width:2.4}.scn .l.iod{stroke:#4a5bb5;stroke-width:5;stroke-dasharray:2 11}.scn .l.hb{stroke:var(--se);stroke-dasharray:3 5}.scn .l.cyc{stroke:var(--sg);stroke-width:3}.scn .ring{fill:var(--s2)}.scn .hx{fill:var(--s2);stroke:var(--sk);stroke-width:1.1}.scn .hx.e{fill:var(--sg)}.scn .hotf{fill:var(--sh)}.scn .cb{fill:var(--sk)}.scn .lip{fill:var(--sc)}.scn .wat{fill:var(--sw)}.scn .oil{fill:var(--s3)}" +
    ".scn .f1{fill:var(--s1)}.scn .f2{fill:var(--s2)}.scn .f3{fill:var(--s3)}.scn .f4{fill:var(--s4)}.scn .f5{fill:var(--s5);stroke:var(--sh);stroke-width:1.2}.scn .l.way{stroke-width:1;stroke-dasharray:3 5;opacity:.7}.scn .l.way.e{stroke:var(--se)}.scn .l.way.p{stroke:var(--sh)}.scn .m.e{fill:var(--se)}.scn .m.p{fill:var(--sh)}.scn .m.c{fill:var(--sk)}.scn rect.m.n{fill:var(--s2);stroke:var(--se)}.scn rect.m.p{fill:var(--s5);stroke:var(--sh)}.scn [data-f],.scn [data-v]{transition:opacity .35s}.scn [data-m]{transition:transform .8s cubic-bezier(.3,.7,.2,1)}.scn .dim{opacity:.28}.scn .hid{opacity:0;visibility:hidden}" +
    '#main [id^="n23-s"],#main #lx-vz,#main .viz,#main #lx-qz{scroll-margin-top:130px}' +
    "@media(max-width:640px){.scn-b{grid-template-columns:repeat(2,minmax(0,1fr));padding:12px 12px 0}.scn-h{padding:12px 14px 10px}.scn .scn-x{padding:12px 14px 16px}.scn .scn-k{padding:10px 14px 0}}@media(max-width:380px){.scn-b{gap:6px;padding-inline:8px}.scn-b button{font-size:13px;padding:6px;gap:5px}.scn-b button span{min-width:0;overflow-wrap:anywhere}}@media(prefers-reduced-motion:reduce){.scn *{transition:none!important}}@media print{.scn-b,.scn-p{display:none}}";
  document.head.appendChild(c);
  if (/^#bio\/b_(carb|lip|photo)/.test(location.hash) && window.chbRR) window.chbRR();
})(0);
/* SCNS-END */