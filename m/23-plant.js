/* PLANT-BEGIN */
/* chembilim · Химиялық технология: аммиак синтезі циклінің басқару пульті (V243). VIZ.nf_haber-дің орнын басады.
   Тепе-теңдік: K(300–600 °C) кестесінен ln K = −27,4655 + 12623,2/T (ауытқуы 0,4 %-ға дейін), идеал газ жуықтауы.
   Жылдамдық — ОҚУ МОДЕЛІ: тепе-теңдікке жақындау 1 − e^(−k); k 450 °C пен 200 атм-де бір өткендегі айналу ≈ 15 % болатындай алынған.
   Стильдері (ph-*) vendor/phase.js-те. */
(function boot(n) {
  if (window.CHB_PLANT) return;
  if (typeof CRS === "undefined" || !CRS.tech || typeof VIZ === "undefined" || !VIZ.nf_haber || !window.CHB_PHASE) { if ((n || 0) < 400) setTimeout(function () { boot((n || 0) + 1); }, 50); return; }
  function c(v, d) { return v.toFixed(d).replace(".", ",").replace(/^-/, "−"); }
  var I0 = .3, NC = 400;
  function K(T) { return Math.exp(-27.4655 + 12623.2 / T); }
  /* a — N₂ мөлшері (H₂ = 3a), I — инерт газ; қайтарады: N₂ айналу дәрежесі тепе-теңдікте */
  function xeq(a, I, T, P) { var lo = 0, hi = .999999, i, x, t, y, q, k = K(T); for (i = 0; i < 50; i++) { x = (lo + hi) / 2; t = 4 * a + I - 2 * a * x; y = 2 * a * x / t; q = a * (1 - x) / t; if (y * y / (q * Math.pow(3 * q, 3) * P * P) < k) lo = x; else hi = x; } return lo; }
  function run(tc, P, p, cat) {
    var T = tc + 273.15, a = 25, I = I0, h = [], k = .5 * Math.exp(-12000 * (1 / T - 1 / 723.15)) * P / 200 * (cat ? 1 : 0), f = 1 - Math.exp(-k), i, x;
    for (i = 0; i < NC; i++) { x = xeq(a, I, T, P) * f; h.push({ x: x, X: a * x / 25, yi: I / (4 * a + I), L: 4 * a + I, nh3: 2 * a * x }); a = 25 + (1 - p) * a * (1 - x); I = I0 + (1 - p) * I; }
    var x0 = xeq(25, I0, T, P); return { h: h, e: h[NC - 1], y0: 2 * 25 * x0 / (100 + I0 - 50 * x0), W: 8.314 * 298.15 * Math.log(P) * (100 + I0) / h[NC - 1].nh3 / 17.031 / 3.6 };
  }
  window.CHB_PLANT = { run: run, K: K };

  var TK = [
    { t: "Циклді қос", q: "Қайтаруды қосып, жалпы айналуды кемінде 95 %-ға жеткізіңіз.", ok: function (s, r) { return s.rec && s.p > 0 && r.e.X >= .95; }, w: "Бір өткенде газдың аз бөлігі ғана әрекеттеседі, бірақ қалғаны қайта-қайта реакторға түседі. Сондықтан жалпы айналу 95 %-дан асты." },
    { t: "Инерт газ", q: "Цикл газындағы инерт үлесін 5 %-дан төмен түсіріңіз, бірақ жалпы айналу 94 %-дан кем болмасын.", ok: function (s, r) { return s.rec && r.e.yi < .05 && r.e.X >= .94; }, w: "Үрлеу инерт газды шығарады, бірақ онымен бірге N₂ мен H₂-нің бір бөлігі де кетеді. Сондықтан үрлеу үлесі аз болуы керек." },
    { t: "Ең қолайлы температура", q: "200 атм-де бір өткендегі айналу ең үлкен болатын температураны табыңыз (катализатормен, үрлеу 0,5 %).", ok: function (s, r) { if (s.P !== 200 || !s.cat || !s.rec || s.p !== .5) return false; var b = 0, t, v; for (t = 350; t <= 600; t += 10) { v = run(t, 200, .005, true).e.x; if (v > b) b = v; } return r.e.x > b - .0015; }, w: "Төмен температурада реакция баяу, жоғары температурада тепе-теңдік аммиактан алыстайды. Ең жақсы мән екеуінің арасында. Оның дәл орны жылдамдық моделіне тәуелді." }
  ];

  VIZ.nf_haber = function (el) {
    var s = { T: 450, P: 200, p: .5, rec: false, cat: true }, tk = 0, won = {}, W = 400, H = 210, X0 = 44, X1 = 388, Y0 = 26, Y1 = 172;
    el.innerHTML = '<section class="tool ph pl"><h3>Аммиак цехын басқар</h3><p class="intro">Шарттарды өзгертіп, жаңа газдың қанша бөлігі аммиакқа айналатынын бақылаңыз.</p><div class="ph-two"><div><svg class="pl-f" viewBox="0 0 400 270" role="img" aria-label="Аммиак синтезінің айналым сызбасы"></svg><div class="ph-seg"><button type="button" data-f="rec">Қайтару</button><button type="button" data-f="cat">Темір катализаторы</button></div>' +
      '<div class="ph-ctl"><label>Температура: <output data-o="T"></output><input type="range" aria-label="Температура, °C" data-i="T" min="350" max="600" step="10"></label><label>Қысым: <output data-o="P"></output><input type="range" aria-label="Қысым, атм" data-i="P" min="50" max="350" step="10"></label><label class="pl-pl">Үрлеу үлесі: <output data-o="p"></output><input type="range" aria-label="Үрлеу үлесі, %" data-i="p" min="0" max="5" step="0.1"></label></div></div>' +
      '<div class="ph-side"><p class="ph-now" aria-live="polite"></p><p class="ph-ex"></p><dl class="ph-dl"></dl><svg class="ph-svg" viewBox="0 0 ' + W + " " + H + '" role="img" aria-label="Айналым саны артқандағы жалпы айналу және инерт газ үлесі"></svg></div></div>' +
      '<h4>Тапсырмалар</h4><div class="ph-seg" role="group" aria-label="Тапсырмалар">' + TK.map(function (t, i) { return '<button type="button" data-k="' + i + '">' + (i + 1) + ". " + t.t + "</button>"; }).join("") + '</div><div class="ph-msg" aria-live="polite"></div>' +
      '<p class="ph-cap">Тепе-теңдік өлшенген константалардан идеал газ үшін есептелген, нақты зауытта газ идеалдан ауытқиды. Жылдамдық — оқу моделі: 450 °C пен 200 атм-де бір өткенде шамамен 15 % айналатындай алынған. Жаңа газда 0,3 % инерт газ (Ar, CH₄) бар, суытқыш аммиакты толық бөледі деп есептелді.</p></section>';
    var $ = function (q) { return el.querySelector(q); }, msg = $(".ph-msg");
    function box(x, y, w, t, u, cl) { return '<rect class="pl-b ' + (cl || "") + '" x="' + x + '" y="' + y + '" width="' + w + '" height="54" rx="6"/><text class="pl-t" x="' + (x + w / 2) + '" y="' + (y + 24) + '">' + t + '</text><text class="ph-n" x="' + (x + w / 2) + '" y="' + (y + 42) + '">' + u + "</text>"; }
    function pipe(d, v, cl) { return '<path class="pl-p ' + (cl || "") + '" style="stroke-width:' + Math.max(1.6, Math.min(11, 1.6 + Math.sqrt(v) * .32)).toFixed(1) + '" d="' + d + '"/>'; }
    function tip(x, y, d) { return '<path class="pl-h" d="M' + x + " " + y + (d === "r" ? "l-12-8v16z" : d === "d" ? "l-8-12h16z" : d === "l" ? "l12-8v16z" : "l-8 12h16z") + '"/>'; }
    function fl(r) {
      var e = r.e, back = s.rec ? (e.L - 2 * e.nh3) * (1 - s.p / 100) : 0, purge = e.L - 2 * e.nh3 - back, out = e.L - e.nh3, g = "";
      g += pipe("M4 113H24", 100) + tip(32, 113, "r") + '<text class="ph-n l" x="4" y="58">Жаңа газ</text><text class="ph-n l" x="4" y="75">100 моль</text>';
      g += pipe("M134 113H150", e.L) + tip(160, 113, "r") + pipe("M244 113H272", out) + tip(280, 113, "r") + pipe("M326 140V182", e.nh3, "nh") + tip(326, 196, "d") + '<text class="pl-t" x="326" y="216">NH₃, сұйық</text><text class="ph-n" x="326" y="234">' + c(e.nh3, 1) + " моль</text>";
      if (s.rec) g += pipe("M326 86V36H88V74", back) + tip(88, 86, "d") + '<text class="ph-n" x="206" y="22">қайтарылатын газ: ' + (s.cat ? c(back, 0) + " моль" : "жиналып қалады") + "</text>";
      g += purge > .005 && (s.cat || !s.rec) ? pipe("M372 86V44", purge, "pu") + tip(372, 32, "u") + '<text class="ph-n e" x="396" y="20">' + (s.rec ? "үрлеу" : "шығын") + " " + c(purge, purge < 10 ? 1 : 0) + "</text>" : "";
      g += box(32, 86, 102, "Компрессор", s.P + " атм") + box(160, 86, 84, "Реактор", s.T + " °C", s.cat ? "cat" : "") + box(280, 86, 112, "Суытқыш", "NH₃ сұйылады");
      $(".pl-f").innerHTML = g + '<text class="ph-n l" x="4" y="262">Мәндер ' + NC + "-айналымға сай, 100 моль жаңа газға есептелген</text>";
    }
    function ch(r) {
      var g = "", x = function (i) { return X0 + i / (NC - 1) * (X1 - X0); }, y = function (v) { return Y1 - v * (Y1 - Y0); }, ln = function (k) { return r.h.map(function (o, i) { return (i ? "L" : "M") + x(i).toFixed(1) + " " + y(Math.min(1, o[k])).toFixed(1); }).join(""); };
      [0, .25, .5, .75, 1].forEach(function (v) { g += '<path class="ph-gr" d="M' + X0 + " " + y(v) + "H" + X1 + '"/><text class="ph-n e" x="' + (X0 - 6) + '" y="' + (y(v) + 4) + '">' + v * 100 + "</text>"; });
      [1, 100, 200, 300, 400].forEach(function (v) { g += '<text class="ph-n" x="' + Math.min(x(v - 1), X1 - 10) + '" y="' + (Y1 + 17) + '">' + v + "</text>"; });
      var ye = y(r.e.X), yi = y(r.e.yi);
      g += '<path class="ph-lv" d="' + ln("yi") + '"/><path class="ph-ln" d="' + ln("X") + '"/><path class="ph-ax" d="M' + X0 + " " + Y0 + "V" + Y1 + "H" + X1 + '"/><text class="ph-n l" x="4" y="13">%</text><text class="ph-n" x="' + (X0 + X1) / 2 + '" y="' + (Y1 + 34) + '">айналым саны</text><text class="ph-n e pl-hl" x="' + (X1 - 4) + '" y="' + (ye < 50 ? ye + 19 : ye - 9) + '">жалпы айналу</text><text class="ph-n e pl-hl" x="' + (X1 - 4) + '" y="' + (yi - 8) + '">инерт үлесі</text>';
      $(".ph-side .ph-svg").innerHTML = g;
    }
    function show(user) {
      var r = run(s.T, s.P, s.rec ? s.p / 100 : 1, s.cat), e = r.e, a, b;
      ["T", "P", "p"].forEach(function (k) { $('[data-i="' + k + '"]').value = s[k]; }); $('[data-o="T"]').textContent = s.T + " °C"; $('[data-o="P"]').textContent = s.P + " атм"; $('[data-o="p"]').textContent = c(s.p, 1) + " %";
      ["rec", "cat"].forEach(function (k) { $('[data-f="' + k + '"]').setAttribute("aria-pressed", String(s[k])); }); $(".pl-pl").style.opacity = s.rec ? 1 : .45; $('[data-i="p"]').disabled = !s.rec;
      if (!s.cat) { a = "Реакция жүрмейді деуге болады"; b = "N≡N байланысы өте берік. Катализаторсыз газ реактордан өзгеріссіз дерлік өтеді."; }
      else if (!s.rec) { a = "Газдың көбі шығын болады"; b = "Бір өткенде жаңа газдың тек " + c(e.x * 100, 0) + " %-ы әрекеттеседі. Қалған N₂ мен H₂-ні қайтару керек."; }
      else if (s.p === 0) { a = "Инерт газ жиналып жатыр"; b = "Үрлеу жоқ, сондықтан Ar мен CH₄ шыға алмайды: олардың үлесі айналым сайын артады, N₂ мен H₂-нің парциалдық қысымы төмендейді."; }
      else if (s.T < 410) { a = "Реакция баяу"; b = "Тепе-теңдікте аммиак көп болар еді, бірақ газ реактордан өтіп үлгергенше аз ғана бөлігі айналады."; }
      else if (s.T > 560) { a = "Тепе-теңдік аммиактан алыстады"; b = "Реакция жылдам, бірақ экзотермиялық: қыздырған сайын аммиактың тепе-теңдік үлесі азаяды."; }
      else if (e.X < .9) { a = "Үрлеу тым көп"; b = "Инерт газбен бірге N₂ мен H₂ де шығып кетіп жатыр."; }
      else { a = "Цех тұрақты жұмыс істеп тұр"; b = "Әрекеттеспеген газ қайтарылады, аммиак үздіксіз бөлінеді."; }
      if ($(".ph-now").textContent !== a) $(".ph-now").textContent = a; $(".ph-ex").textContent = b;
      $(".ph-dl").innerHTML = "<dt>Тепе-теңдіктегі NH₃ (таза газда)</dt><dd>" + c(r.y0 * 100, 1) + " %</dd><dt>Бір өткендегі айналу</dt><dd>" + c(e.x * 100, 1) + " %</dd><dt>Жалпы айналу</dt><dd>" + c(Math.min(99.9, e.X * 100), 1) + " %</dd><dt>Циклдегі инерт газ</dt><dd>" + c(e.yi * 100, 1) + " %</dd><dt>Жаңа газды сығу, ең аз жұмыс</dt><dd>" + (s.cat ? c(Math.round(r.W / 10) * 10, 0) + " кВт·сағ/т NH₃" : "—") + "</dd>";
      fl(r); ch(r);
      [].forEach.call(el.querySelectorAll("[data-k]"), function (o, i) { o.setAttribute("aria-pressed", String(i === tk)); o.textContent = (won[i] ? "✓ " : i + 1 + ". ") + TK[i].t; });
      var d = user && TK[tk].ok(s, r); if (d) won[tk] = 1; var h = won[tk] && (d || msg.className.indexOf("ok") > 0) ? "<p><b>Дұрыс.</b> " + TK[tk].w + "</p>" : "<p>" + TK[tk].q + "</p>"; msg.className = "ph-msg" + (h.indexOf("Дұрыс") > 0 ? " ok" : ""); if (msg._h !== h) msg.innerHTML = msg._h = h;
    }
    el.addEventListener("input", function (ev) { var k = ev.target.getAttribute("data-i"); if (k) { s[k] = +ev.target.value; show(1); } });
    el.addEventListener("click", function (ev) { var b = ev.target.closest("button"), k; if (!b) return; if ((k = b.getAttribute("data-f"))) { s[k] = !s[k]; show(1); } else if ((k = b.getAttribute("data-k"))) { tk = +k; msg.className = "ph-msg"; show(0); } });
    show(0);
  };
  var stl = document.createElement("style");
  stl.textContent = ".pl-f{display:block;width:100%;max-width:620px}.pl-b{fill:var(--surface,#fff);stroke:var(--line2,#c5ced4);stroke-width:1.5}.pl-b.cat{stroke:var(--pa,#0f766e);stroke-width:2.5}.pl-t{font-size:14px;font-weight:700;fill:var(--ink,#1a2a33);text-anchor:middle}.pl-p{fill:none;stroke:var(--ink2,#526170);stroke-linejoin:round}.pl-p.nh{stroke:var(--pa,#0f766e)}.pl-p.pu{stroke-dasharray:5 4}.pl-h{fill:var(--ink,#1a2a33)}.pl .ph-seg{margin:8px 0}.pl .ph-side .ph-svg{margin-top:12px}.pl-hl{font-weight:700;paint-order:stroke;stroke:var(--surface,#fff);stroke-width:4px;stroke-linejoin:round}";
  document.head.appendChild(stl);

  /* Сабақ мәтіні: сан мен себеп нақтыланды */
  try {
    CRS.tech.L.forEach(function (l) { if (l.id !== "t3") return; l.body.forEach(function (b) { if (b.t === "ul") b.x = b.x.map(function (x) { return x.indexOf("**Циркуляция**") === 0 ? "**Циркуляция**: бір өткенде N₂ мен H₂-нің шамамен 15 %-ы ғана айналады. Аммиакты суытып сұйылтып бөледі, ал әрекеттеспеген газды қайта жібереді. Осылай жалпы айналу 97–98 %-ға жетеді." : x; }); });
      l.body.some(function (b, i) { if (b.t === "h" && b.x === "Шикізат") { l.body.splice(i, 0, { t: "note", x: "**Үрлеу не үшін керек?** Жаңа газда аздаған инерт газ (Ar, CH₄) болады. Ол әрекеттеспейді, сондықтан циклде жиналып, N₂ мен H₂-нің парциалдық қысымын төмендетеді. Оны шығару үшін цикл газының аз бөлігін үнемі сыртқа жіберіп отырады." }); return true; } });
      l.check.push(["Цикл газының бір бөлігін неге үнемі сыртқа шығарады?", "Инерт газ жиналып қалмауы үшін", "Аммиакты бөлу үшін", "Катализаторды суыту үшін", "Азот артық болғандықтан", "Ar мен CH₄ әрекеттеспейді, үрлеусіз олардың үлесі үздіксіз артады."]); });
  } catch (e) {}
  var IMG = "data:image/svg+xml," + encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 180"><rect width="320" height="180" fill="#0c1622"/><g fill="none" stroke="#8fa3b3" stroke-width="5" stroke-linejoin="round"><path d="M20 90h40M110 90h30M200 90h30"/><path d="M255 65V30H85v30"/></g><path d="M255 115v30" stroke="#2fb5a3" stroke-width="6"/><g fill="#16232f" stroke="#e8eef3" stroke-width="3"><rect x="60" y="64" width="50" height="52" rx="6"/><rect x="140" y="50" width="60" height="80" rx="10" stroke="#2fb5a3"/><rect x="230" y="64" width="50" height="52" rx="6"/></g><text x="255" y="168" fill="#2fb5a3" font-family="system-ui" font-size="20" font-weight="700" text-anchor="middle">NH₃</text></svg>');
  (window.CHB_SIMX = window.CHB_SIMX || []).push({ id: "ammonia", grp: "Химиялық технология", t: "Аммиак цехын басқару", short: "Аммиак цехы", d: "Температура, қысым, қайтару және үрлеу: 100 моль газдан барынша көп аммиак алыңыз.", img: IMG, lead: "Бір өткенде газдың аз бөлігі ғана әрекеттеседі. Зауыт оны 97 %-ға қалай жеткізеді?", viz: ["nf_haber"], lesson: ["#tech/t3", "Толық сабақ: «Аммиак және тыңайтқыштар өндірісі» →"] });
  if (/^#(tech|sim|chem)\b/.test(location.hash || "")) { try { if (typeof window.chbRR === "function") window.chbRR(); } catch (e) {} }
})(0);
/* PLANT-END */