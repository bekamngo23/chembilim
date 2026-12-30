/* PHY3-BEGIN */
/* chembilim · V297: физикалық химия — f15 кинетика (реакция реті, Аррениус), f16 тепе-теңдік константасы, f17 беттік құбылыстар мен коллоидтар.
   N₂O₄ ⇌ 2NO₂: ΔH° = 57,2 кДж/моль, ΔS° = 175,8 Дж/(моль·К) — NIST Chemistry WebBook мәндерінен. As₂S₃ золінің коагуляция шектері — Freundlich деректері. Бөлшек суреттері — схема. */
(function boot(n) {
  if (window.CHB_PHYS3) return;
  if (!window.CHB_ELECTRO || typeof CRS === "undefined" || typeof VIZ === "undefined") { if ((n || 0) < 400) setTimeout(function () { boot((n || 0) + 1); }, 50); return; }
  window.CHB_PHYS3 = 1;
  function c(v, d) { return v.toFixed(d).replace(".", ",").replace(/^-/, "−"); }
  function calm() { return window.REDUCED || (window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches); }
  function vis(el) { var r = el.getBoundingClientRect(); return r.bottom > 0 && r.top < innerHeight; }
  function sup(k) { return String(k).replace("-", "⁻").replace(/\d/g, function (d) { return "⁰¹²³⁴⁵⁶⁷⁸⁹"[d]; }); }
  function sci(x, d) { if (x === 0) return "0"; var e = Math.floor(Math.log(Math.abs(x)) / Math.LN10 + 1e-9); if (e >= -2 && e <= 3) return c(x, Math.max(0, (d || 2) - 1 - e)); return c(x / Math.pow(10, e), (d || 2) - 1) + "·10" + sup(e); }
  function press(box, at, v) { [].forEach.call(box.querySelectorAll("[" + at + "]"), function (b) { b.setAttribute("aria-pressed", String(b.getAttribute(at) === String(v))); }); }
  function seg(at, L, lb) { return '<div class="ec-seg" role="group" aria-label="' + lb + '">' + L.map(function (q) { return '<button type="button" ' + at + '="' + q[0] + '">' + q[1] + "</button>"; }).join("") + "</div>"; }
  /* график осьтері */
  function axes(o) {
    var s = "", X = function (v) { return 54 + (v - o.x[0]) / (o.x[1] - o.x[0]) * 334; }, Y = function (v) { return 206 - (v - o.y[0]) / (o.y[1] - o.y[0]) * 192; };
    (o.yt || []).forEach(function (t) { var v = t.length ? t[0] : t, l = t.length ? t[1] : String(t).replace(".", ",").replace("-", "−"); s += '<path class="ec-gd" d="M54 ' + Y(v).toFixed(1) + 'H388"/><text class="ec-tx e" x="48" y="' + (Y(v) + 4).toFixed(1) + '">' + l + "</text>"; });
    (o.xt || []).forEach(function (v) { s += '<path class="ec-gd" d="M' + X(v).toFixed(1) + ' 14V206"/><text class="ec-tx" x="' + X(v).toFixed(1) + '" y="223">' + String(v).replace("-", "−").replace(".", ",") + "</text>"; });
    return { X: X, Y: Y, s: s + '<text class="ec-tx" x="221" y="242">' + o.xl + '</text><text class="ec-tx s" x="60" y="26">' + o.yl + "</text>" };
  }

  /* ================= Реакция ретін табу ================= */
  var RX = [["А", 1, .8, .023], ["Б", 2, 1, .05], ["В", 0, .9, .011]];
  VIZ.k_ord = function (box) {
    var r = 0, m = "c", ans = {};
    box.innerHTML = '<section class="ec"><h4>Реакцияның ретін графиктен табыңыз</h4>' + seg("data-r", RX.map(function (q, i) { return [i, q[0] + " реакциясы"]; }), "Реакция") + seg("data-m", [["c", "c"], ["l", "ln c"], ["i", "1/c"]], "Тік ось") + '<svg class="ec-gr" style="max-width:560px" viewBox="0 0 400 250" role="img" aria-label="Концентрация мен уақыт графигі"></svg><p class="ec-l">Нүктелер қай осьте <b>түзу</b> бойына орналасады? Реті:</p>' + seg("data-o", [[0, "0"], [1, "1"], [2, "2"]], "Рет") + '<div class="ec-fb" aria-live="polite"></div></section>';
    var svg = box.querySelector("svg"), fb = box.querySelector(".ec-fb");
    function cn(q, t) { return q[1] === 0 ? Math.max(0, q[2] - q[3] * t) : q[1] === 1 ? q[2] * Math.exp(-q[3] * t) : 1 / (1 / q[2] + q[3] * t); }
    function show() {
      var q = RX[r], f = m === "c" ? function (v) { return v; } : m === "l" ? Math.log : function (v) { return 1 / v; }, P = [], i; for (i = 0; i <= 10; i++) P.push([i * 7, f(cn(q, i * 7))]);
      var a = Math.min.apply(0, P.map(function (p) { return p[1]; })), b = Math.max.apply(0, P.map(function (p) { return p[1]; })), pd = (b - a) * .12, st = (b - a) / 4, yt = []; for (i = 0; i < 5; i++) yt.push([a + st * i, c(a + st * i, 2)]);
      var A = axes({ x: [0, 70], y: [a - pd, b + pd * 1.8], xt: [0, 14, 28, 42, 56, 70], yt: yt, xl: "Уақыт, с", yl: m === "c" ? "c, моль/л" : m === "l" ? "ln c" : "1/c, л/моль" });
      svg.innerHTML = A.s + '<path class="ec-gd" style="stroke:var(--ink2);stroke-dasharray:5 5" d="M' + A.X(0) + " " + A.Y(P[0][1]) + "L" + A.X(70) + " " + A.Y(P[10][1]) + '"/>' + P.map(function (p) { return '<circle class="ec-dot" cx="' + A.X(p[0]).toFixed(1) + '" cy="' + A.Y(p[1]).toFixed(1) + '" r="5.5"/>'; }).join("");
      press(box, "data-r", r); press(box, "data-m", m); press(box, "data-o", ans[r] == null ? "" : ans[r]);
      fb.innerHTML = ans[r] == null ? "<p>Үзік сызық бірінші және соңғы нүктені қосады. Осьті ауыстырып салыстырыңыз.</p>" : ans[r] === q[1] ? "<p><b>Дұрыс: " + q[1] + "-рет.</b> " + ["c уақытқа сызықты азаяды: жылдамдық концентрацияға тәуелді емес.", "ln c түзу береді: жылдамдық концентрацияға тура пропорционал.", "1/c түзу береді: жылдамдық концентрация квадратына пропорционал."][q[1]] + " k = " + c(q[3], 3) + " " + ["моль/(л·с)", "с⁻¹", "л/(моль·с)"][q[1]] + ".</p>" : "<p>Бұл емес. Нүктелер үзік сызықпен дәл түсетін осьті іздеңіз.</p>";
    }
    box.addEventListener("click", function (e) { var b = e.target.closest("button"); if (!b) return; if (b.hasAttribute("data-r")) { r = +b.getAttribute("data-r"); m = "c"; } if (b.hasAttribute("data-m")) m = b.getAttribute("data-m"); if (b.hasAttribute("data-o")) ans[r] = +b.getAttribute("data-o"); show(); }); show();
  };

  /* ================= Аррениус ================= */
  VIZ.k_arr = function (box) {
    var E = 60, t = 25, k = false, R = 8.314;
    box.innerHTML = '<section class="ec"><h4>Температура мен катализатор жылдамдықты неше есе өзгертеді?</h4><div class="ec-two"><svg class="ec-gr" viewBox="0 0 400 250" role="img" aria-label="Жылдамдық константасының температураға тәуелділігі"></svg><div><p class="ec-V"></p><label class="ec-rg"><span class="ec-a"></span><input type="range" data-x="E" min="20" max="120" step="5"></label><label class="ec-rg"><span class="ec-b"></span><input type="range" data-x="t" min="0" max="100" step="1"></label><label class="ec-ck"><input type="checkbox"><span>Катализатор: E<sub>a</sub> 20 кДж/моль-ге төмен</span></label></div></div><div class="ec-fb" aria-live="polite"></div></section>';
    var $ = function (q) { return box.querySelector(q); };
    function rel(e, T) { return Math.exp(-e * 1000 / R / T + E * 1000 / R / 298.15); }
    function show() {
      var T = t + 273.15, e = k ? E - 20 : E, x = rel(e, T), lo = -2, hi = 6, A = axes({ x: [0, 100], y: [lo, hi], xt: [0, 25, 50, 75, 100], yt: [-2, 0, 2, 4, 6].map(function (v) { return [v, v === 0 ? "1" : "10" + sup(v)]; }), xl: "Температура, °C", yl: "k / k(25 °C, катализаторсыз)" });
      function cv(q, d) { var p = [], i, v; for (i = 0; i <= 50; i++) { v = Math.log(rel(q, 273.15 + 2 * i)) / Math.LN10; p.push(A.X(2 * i).toFixed(1) + " " + A.Y(Math.max(lo, Math.min(hi, v))).toFixed(1)); } return '<path class="ec-ln" ' + (d ? 'style="stroke-dasharray:6 6;opacity:.55"' : "") + ' d="M' + p.join("L") + '"/>'; }
      $("svg").innerHTML = A.s + (k ? cv(E, 1) : "") + cv(e) + '<circle class="ec-dot" cx="' + A.X(t) + '" cy="' + A.Y(Math.max(lo, Math.min(hi, Math.log(x) / Math.LN10))).toFixed(1) + '" r="7"/>';
      $('[data-x="E"]').value = E; $('[data-x="t"]').value = t; $(".ec-a").innerHTML = "E<sub>a</sub> = <b>" + E + " кДж/моль</b>"; $(".ec-b").innerHTML = "Температура = <b>" + t + " °C</b>"; $(".ec-V").innerHTML = "<small>Жылдамдық</small>×" + sci(x, 2);
      var g = rel(e, 308.15) / rel(e, 298.15); $(".ec-fb").innerHTML = "<p>25 °C-тан 35 °C-қа қыздыру жылдамдықты " + c(g, 1) + " есе арттырады." + (g < 2 || g > 4 ? " Вант-Гофф ережесіндегі 2–4 аралығы бұл E<sub>a</sub> үшін орындалмайды." : " Бұл Вант-Гофф ережесіне (2–4 есе) сәйкес.") + (k ? " Катализатор 25 °C-та жылдамдықты " + sci(rel(E - 20, 298.15), 2) + " есе арттырады." : "") + "</p>";
    }
    box.addEventListener("input", function (e) { var a = e.target.getAttribute("data-x"); if (a === "E") E = +e.target.value; else if (a === "t") t = +e.target.value; else k = e.target.checked; show(); }); show();
  };

  /* ================= N2O4 = 2NO2 ================= */
  function Kp(T) { return Math.exp(-(57200 - 175.8 * T) / (8.314 * T)); }
  function alp(T, V, n0) { var a = Kp(T) * V / (4 * n0 * .08314 * T); return (-a + Math.sqrt(a * a + 4 * a)) / 2; }
  window.CHB_N2O4 = [Kp, alp];
  VIZ.e_no = function (box) {
    var t = 25, V = 1, n0 = .04, al = alp(298.15, 1, .04), raf = 0, last = 0, P = [], i, msg = "", act = 0;
    box.innerHTML = '<section class="ec"><h4>N₂O₄ ⇌ 2NO₂: тепе-теңдікті бұзып көріңіз</h4><div class="ec-two"><svg class="ec-cs" viewBox="0 0 300 220" role="img" aria-label="Шприцтегі газ қоспасы"></svg><div><label class="ec-rg"><span class="ec-a"></span><input type="range" data-x="t" min="0" max="100" step="1"></label><label class="ec-rg"><span class="ec-b"></span><input type="range" data-x="V" min="0.4" max="2" step="0.05"></label><div class="ec-qk"></div></div></div><div class="ec-fb" aria-live="polite"></div></section>';
    var svg = box.querySelector("svg"), fb = box.querySelector(".ec-fb"), qk = box.querySelector(".ec-qk");
    for (i = 0; i < 40; i++) P.push({ x: Math.random(), y: Math.random(), a: Math.random() * 6.28 });
    function Q() { var T = t + 273.15, p = n0 * (1 + al) * .08314 * T / V; return 4 * al * al / (1 - al * al) * p; }
    function draw() {
      var W = 40 + V / 2 * 210, cN = 2 * al * n0 / V, o = Math.min(.85, cN * 19), nN = Math.round(al * 20), s = '<rect x="24" y="40" width="' + W.toFixed(1) + '" height="140" fill="#9a4a1c" opacity="' + o.toFixed(2) + '"/>', k = 0, j;
      for (j = 0; j < 20; j++) { var A = P[2 * j], B = P[2 * j + 1], x = 36 + A.x * (W - 24), y = 52 + A.y * 116; if (j < nN) { s += nd(x, y, A.a) + nd(36 + B.x * (W - 24), 52 + B.y * 116, B.a); } else s += '<g transform="translate(' + x.toFixed(1) + " " + y.toFixed(1) + ") rotate(" + (A.a * 57).toFixed(0) + ')"><circle class="ec-nn" cx="-5" r="5.5"/><circle class="ec-nn" cx="5" r="5.5"/><circle class="ec-oo" cx="-10" cy="-6" r="4"/><circle class="ec-oo" cx="-10" cy="6" r="4"/><circle class="ec-oo" cx="10" cy="-6" r="4"/><circle class="ec-oo" cx="10" cy="6" r="4"/></g>'; }
      function nd(x, y, a) { return '<g transform="translate(' + x.toFixed(1) + " " + y.toFixed(1) + ") rotate(" + (a * 57).toFixed(0) + ')"><circle class="ec-nn" r="5.5"/><circle class="ec-oo" cx="-6" cy="4" r="4"/><circle class="ec-oo" cx="6" cy="4" r="4"/></g>'; }
      s += '<path class="ec-gl" d="M290 38H22V182H290"/><rect class="ec-pi" x="' + (24 + W).toFixed(1) + '" y="40" width="12" height="140"/><path class="ec-gl" d="M' + (36 + W).toFixed(1) + ' 110H298"/><text class="ec-tx" x="150" y="208">NO₂ қоңыр, N₂O₄ түссіз</text>'; svg.innerHTML = s;
      var q = Q(), K = Kp(t + 273.15), d = Math.log(q / K); qk.innerHTML = "<p>K<sub>p</sub> = <b>" + sci(K, 2) + "</b>, Q = <b>" + sci(q, 2) + "</b></p><p>N₂O₄ ыдырау дәрежесі: <b>" + c(al * 100, 0) + " %</b></p>";
      var h = Math.abs(d) < .03 ? "<p><b>Q = K:</b> тепе-теңдік. Тура және кері реакция бірдей жылдамдықпен жүреді." + msg + "</p>" : d < 0 ? "<p><b>Q &lt; K:</b> реакция оңға жүреді, NO₂ көбейеді.</p>" : "<p><b>Q &gt; K:</b> реакция солға жүреді, N₂O₄ көбейеді.</p>"; if (fb._h !== h) fb.innerHTML = fb._h = h;
    }
    function lab() { box.querySelector('[data-x="t"]').value = t; box.querySelector('[data-x="V"]').value = V; box.querySelector(".ec-a").innerHTML = "Температура = <b>" + t + " °C</b>"; box.querySelector(".ec-b").innerHTML = "Көлем = <b>" + c(V, 2) + " л</b>"; }
    function tick(now) { if (!box.isConnected) return; raf = requestAnimationFrame(tick); var dt = Math.min(.05, (now - last) / 1000); last = now; if (!vis(svg) || document.hidden) return; var e = alp(t + 273.15, V, n0); al += (e - al) * Math.min(1, dt * 1.5); P.forEach(function (p) { p.x += Math.cos(p.a) * dt * .22; p.y += Math.sin(p.a) * dt * .32; if (p.x < 0 || p.x > 1) { p.a = Math.PI - p.a; p.x = Math.max(0, Math.min(1, p.x)); } if (p.y < 0 || p.y > 1) { p.a = -p.a; p.y = Math.max(0, Math.min(1, p.y)); } }); draw(); }
    box.addEventListener("input", function (e) { var a = e.target.getAttribute("data-x"), v = +e.target.value; if (a === "t") { msg = v > t ? " Қыздыру эндотермиялық жаққа, NO₂-ге қарай ығыстырды." : " Суыту N₂O₄ жағына ығыстырды."; t = v; } else { msg = v < V ? " Сығу молекула саны аз жаққа, N₂O₄-ке қарай ығыстырды." : " Кеңейту молекула саны көп жаққа, NO₂-ге қарай ығыстырды."; V = v; } if (calm()) al = alp(t + 273.15, V, n0); lab(); draw(); });
    lab(); draw(); if (!calm()) raf = requestAnimationFrame(tick);
  };

  /* ================= Лэнгмюр ================= */
  VIZ.s_lan = function (box) {
    var p = 1, K = 1, ORD = []; for (var i = 0; i < 60; i++) ORD.push(i); ORD.sort(function (a, b) { return Math.sin(a * 91.7) - Math.sin(b * 91.7); });
    box.innerHTML = '<section class="ec"><h4>Бет неліктен қанығады?</h4><div class="ec-two"><svg class="ec-gr" viewBox="0 0 400 250" role="img" aria-label="Лэнгмюр изотермасы"></svg><div><svg class="ec-st1" viewBox="0 0 240 124" aria-hidden="true"></svg><p class="ec-V"></p><label class="ec-rg"><span class="ec-a"></span><input type="range" data-x="p" min="0" max="10" step="0.1"></label><label class="ec-rg"><span class="ec-b"></span><input type="range" data-x="K" min="0.2" max="5" step="0.1"></label></div></div><div class="ec-fb" aria-live="polite"></div></section>';
    var $ = function (q) { return box.querySelector(q); };
    function show() {
      var th = K * p / (1 + K * p), A = axes({ x: [0, 10], y: [0, 1.08], xt: [0, 2, 4, 6, 8, 10], yt: [0, .25, .5, .75, 1], xl: "Қысым p, шартты бірлік", yl: "Бос емес орындар үлесі θ" }), L = [], i, s = ""; for (i = 0; i <= 80; i++) { var x = i / 8; L.push(A.X(x).toFixed(1) + " " + A.Y(K * x / (1 + K * x)).toFixed(1)); }
      $(".ec-gr").innerHTML = A.s + '<path class="ec-ln" d="M' + L.join("L") + '"/><path class="ec-gd" style="stroke:var(--ink2);stroke-dasharray:5 5" d="M' + A.X(1 / K) + " " + A.Y(0) + "V" + A.Y(.5) + "H" + A.X(0) + '"/><circle class="ec-dot" cx="' + A.X(p) + '" cy="' + A.Y(th).toFixed(1) + '" r="7"/>';
      var on = Math.round(th * 60); ORD.forEach(function (j, k) { s += '<circle class="' + (k < on ? "ec-i p" : "ec-em") + '" cx="' + (12 + j % 12 * 19.6) + '" cy="' + (12 + Math.floor(j / 12) * 25) + '" r="8.5"/>'; }); $(".ec-st1").innerHTML = s;
      $(".ec-V").innerHTML = "<small>θ</small>" + c(th * 100, 0) + " %"; $('[data-x="p"]').value = p; $('[data-x="K"]').value = K; $(".ec-a").innerHTML = "Қысым p = <b>" + c(p, 1) + "</b>"; $(".ec-b").innerHTML = "Адсорбция константасы K = <b>" + c(K, 1) + "</b>";
      $(".ec-fb").innerHTML = "<p>" + (th < .2 ? "Бос орын көп: θ қысымға шамамен пропорционал." : th > .85 ? "Орындардың дерлік бәрі толды: қысымды арттырғанмен θ аз өзгереді." : "Аралық аймақ: қисық иіліп келеді.") + " p = 1/K = " + c(1 / K, 2) + " болғанда орындардың дәл жартысы толады.</p>";
    }
    box.addEventListener("input", function (e) { var a = e.target.getAttribute("data-x"); if (a === "p") p = +e.target.value; else K = +e.target.value; show(); }); show();
  };

  /* ================= Коагуляция ================= */
  var EL = [["NaCl", "Na⁺", 1, 51], ["CaCl₂", "Ca²⁺", 2, .65], ["AlCl₃", "Al³⁺", 3, .093]];
  VIZ.s_col = function (box) {
    var k = 0, v = -2, raf = 0, P = [], i, f = 0; for (i = 0; i < 34; i++) P.push({ x: 14 + Math.random() * 272, y: 14 + Math.random() * 132, a: Math.random() * 6.28, tx: 60 + (i * 53 % 190), ty: 140 - (i % 4) * 11 });
    box.innerHTML = '<section class="ec"><h4>Коллоидты қай ион тезірек ұйытады?</h4><p class="ec-sub">Теріс зарядты As₂S₃ золі. Электролит қосып, коагуляция шегін табыңыз.</p>' + seg("data-k", EL.map(function (e, i) { return [i, e[0]]; }), "Электролит") + '<div class="ec-two"><svg class="ec-cs" viewBox="0 0 300 160" role="img" aria-label="Коллоид бөлшектері"></svg><div><label class="ec-rg"><span class="ec-a"></span><input type="range" min="-2" max="2" step="0.02"></label><div class="ec-fb" aria-live="polite"></div></div></div></section>';
    var svg = box.querySelector("svg"), fb = box.querySelector(".ec-fb"), rg = box.querySelector("input");
    function cc() { return Math.pow(10, v); }
    function show() { var e = EL[k], on = cc() >= e[3]; press(box, "data-k", k); rg.value = v; box.querySelector(".ec-a").innerHTML = "c(" + e[0] + ") = <b>" + sci(cc(), 2) + " ммоль/л</b>"; fb.innerHTML = on ? "<p><b>Коагуляция жүрді.</b> " + e[1] + " иондары теріс зарядты бейтараптады, бөлшектер жабысып, шөгеді. Шегі: " + String(e[3]).replace(".", ",") + " ммоль/л.</p>" : "<p><b>Золь тұрақты.</b> Бөлшектердің аттас заряды оларды бір-бірінен тебеді.</p>"; if (calm()) { f = on ? 1 : 0; draw(); } }
    function draw() { svg.innerHTML = '<rect class="ec-w" width="300" height="160" rx="8"/>' + P.map(function (p) { var x = p.x + (p.tx - p.x) * f, y = p.y + (p.ty - p.y) * f; return '<circle class="ec-sol" cx="' + x.toFixed(1) + '" cy="' + y.toFixed(1) + '" r="8"/>' + (f < .5 ? '<text class="ec-et" x="' + x.toFixed(1) + '" y="' + (y + 3.5).toFixed(1) + '">−</text>' : ""); }).join(""); }
    function tick() { if (!box.isConnected) return; raf = requestAnimationFrame(tick); if (!vis(svg) || document.hidden) return; f += ((cc() >= EL[k][3] ? 1 : 0) - f) * .03; P.forEach(function (p) { p.a += (Math.random() - .5) * .8; p.x += Math.cos(p.a) * .5; p.y += Math.sin(p.a) * .5; if (p.x < 10 || p.x > 290) p.a = Math.PI - p.a; if (p.y < 10 || p.y > 150) p.a = -p.a; p.x = Math.max(10, Math.min(290, p.x)); p.y = Math.max(10, Math.min(150, p.y)); }); draw(); }
    box.addEventListener("click", function (e) { var b = e.target.closest("[data-k]"); if (b) { k = +b.getAttribute("data-k"); show(); } }); rg.oninput = function () { v = +rg.value; show(); }; show(); draw(); if (!calm()) raf = requestAnimationFrame(tick);
  };
  var css = document.createElement("style"); css.textContent = ".ec-nn{fill:#5b78d6}.ec-oo{fill:#e0604c}.ec-pi{fill:var(--ink2,#526170)}.ec-em{fill:none;stroke:var(--ink2,#526170);stroke-dasharray:3 3}.ec-sol{fill:#c99a1f}.ec-sol+.ec-et{font-size:13px}.ec-st1{max-width:300px;margin-bottom:8px}.ec-qk p{margin:0 0 6px}"; document.head.appendChild(css);

  /* ================= Сабақтар ================= */
  function H(x) { return { t: "h", x: x }; } function P(x) { return { t: "p", x: x }; } function UL(x) { return { t: "ul", x: x }; } function EQ(x, y) { return { t: "eq", x: x, c: y }; } function TBL(h, r) { return { t: "tbl", h: h, r: r }; } function V(id) { return { t: "viz", id: id }; } function EX(x, b) { return { t: "ex", x: x, b: b }; }
  var A15 = { id: "f15", t: "Кинетика: реакция реті және Аррениус теңдеуі",
    lead: "Әрекеттесуші массалар заңындағы дәрежелерді реакция теңдеуінен көшіріп алуға әрдайым бола бермейді: оларды **тәжірибеден** анықтайды. Сол дәрежелер — **реакция реті**.",
    key: ["Реакция реті", "Жылдамдық константасы", "Жартылай ыдырау уақыты", "Активтену энергиясы", "Шектеуші саты"],
    body: [
      H("Реакция реті"),
      EQ("v = k·[A]^{a}·[B]^{b}", "a — A бойынша рет, b — B бойынша рет, a + b — жалпы рет"),
      P("Дәрежелер стехиометриялық коэффициентке тең болуы да, болмауы да мүмкін. Тек **бір сатыда** өтетін (элементар) реакцияда олар міндетті түрде сәйкес келеді."),
      EX("Мысал: [A] = 0,10, [B] = 0,10 болғанда v = 2,0·10⁻³; [A] = 0,20, [B] = 0,10 болғанда 8,0·10⁻³; [A] = 0,10, [B] = 0,20 болғанда 4,0·10⁻³ моль/(л·с). Теңдеуін табыңыз.", "[A] 2 есе артқанда v 4 = 2² есе артты: a = 2. [B] 2 есе артқанда v 2 есе артты: b = 1. **v = k·[A]²·[B]**, k = 2,0·10⁻³ / (0,10² · 0,10) = **2,0 л²/(моль²·с)**."),
      H("Концентрация уақытқа қалай тәуелді?"),
      TBL(["Реті", "Теңдеу", "Түзу беретін график", "t½"], [["0", "c = c₀ − k·t", "c — t", "c₀ / 2k"], ["1", "ln c = ln c₀ − k·t", "ln c — t", "0,693 / k"], ["2", "1/c = 1/c₀ + k·t", "1/c — t", "1 / (k·c₀)"]]),
      V("k_ord"),
      P("Бірінші реттің ерекшелігі: **t½ концентрацияға тәуелді емес**. Радиоактивті ыдырау мен көптеген дәрінің қаннан шығуы осылай жүреді."),
      EX("Мысал: дәрінің t½ мәні 6,0 сағ (бірінші рет). 24 сағаттан кейін қанша бөлігі қалады?", "24 / 6,0 = 4 период. (1/2)⁴ = 1/16 = **6,25 %**."),
      H("Аррениус теңдеуі"),
      EQ("k = A·e^{−E_{a}/RT};   ln(k₂/k₁) = (E_{a}/R)·(1/T₁ − 1/T₂)", "R = 8,314 Дж/(моль·К), температура кельвинмен"),
      P("e^{−E_{a}/RT} көбейткіші — энергиясы активтену шегінен асатын соқтығыстардың үлесі. Дәреже көрсеткіште тұрғандықтан, аз ғана өзгеріс жылдамдықты бірнеше есе өзгертеді."),
      EX("Мысал: 25 °C-тан 35 °C-қа қыздырғанда реакция 2 есе тездеді. E_{a} қандай?", "E_{a} = R·ln 2 / (1/298 − 1/308) = 8,314 · 0,693 / 1,09·10⁻⁴ ≈ 53 000 Дж/моль = **53 кДж/моль**. Вант-Гофф ережесінің 2–4 аралығы шамамен 50–110 кДж/моль энергияға сәйкес."),
      V("k_arr"),
      H("Механизм және шектеуші саты"),
      P("NO₂ + CO → NO + CO₂ реакциясының жылдамдығы төмен температурада CO-ға мүлде тәуелді емес: v = k·[NO₂]². Себебі ол екі сатыда жүреді:"),
      UL(["NO₂ + NO₂ → NO₃ + NO — **баяу**, жылдамдықты осы шектейді.", "NO₃ + CO → NO₂ + CO₂ — тез."]),
      { t: "err", x: "Ретті теңдеудегі коэффициенттен көшіру. Жалпы теңдеу тек бастапқы және соңғы заттарды көрсетеді, ал жылдамдықты механизм анықтайды." }
    ],
    check: [
      ["[A] 3 есе артқанда жылдамдық 9 есе артса, A бойынша реті:", "2", "1", "3", "9", "3² = 9."],
      ["ln c — t графигі түзу болса, реакция реті:", "1", "0", "2", "3", "ln c = ln c₀ − k·t."],
      ["Бірінші ретті реакцияда бастапқы концентрацияны екі еселесе, t½:", "Өзгермейді", "2 есе артады", "2 есе азаяды", "4 есе артады", "t½ = 0,693/k, c₀ жоқ."],
      ["Катализатор Аррениус теңдеуінде нені өзгертеді?", "Eₐ-ны азайтады", "R-ді арттырады", "T-ны арттырады", "Тепе-теңдік константасын", "Жаңа механизмнің активтену шегі төмен."],
      ["Механизмде жалпы жылдамдықты қай саты анықтайды?", "Ең баяу саты", "Ең тез саты", "Бірінші саты", "Соңғы саты", "Баяу саты «тар жол» қызметін атқарады; ол бірінші болуы міндетті емес."]
    ] };
  var A16 = { id: "f16", t: "Тепе-теңдік константасы: K, Q және Гиббс энергиясы",
    lead: "Ле Шателье қағидасы тепе-теңдіктің **қай жаққа** ығысатынын айтады. Ал **қаншаға** ығысатынын тепе-теңдік константасы есептейді.",
    key: ["Тепе-теңдік константасы", "Реакция бөліндісі", "K_{c} және K_{p}", "ΔG° = −RT·ln K", "Вант-Гофф теңдеуі"],
    body: [
      H("Константа нені білдіреді?"),
      EQ("aA + bB ⇌ cC + dD;   K_{c} = [C]^{c}·[D]^{d} / ([A]^{a}·[B]^{b})", "Тепе-теңдік концентрациялары қойылады. Қатты зат пен таза сұйықтық жазылмайды"),
      UL(["K ≫ 1: тепе-теңдікте өнім басым.", "K ≪ 1: бастапқы заттар басым.", "K тек **температураға** тәуелді. Концентрация, қысым, катализатор оны өзгертпейді."]),
      H("Q мен K-ны салыстыру"),
      P("Сол өрнекке **қазіргі** концентрацияларды қойсақ, реакция бөліндісі Q шығады. Q < K болса, реакция оңға; Q > K болса, солға жүреді; Q = K болса, жүйе тепе-теңдікте."),
      V("e_no"),
      EX("Мысал: H₂ + I₂ ⇌ 2HI, K_{c} = 50. Бастапқыда H₂ мен I₂ 1,00 моль/л-ден. Тепе-теңдікте [HI] қандай?", "x моль/л әрекеттессін: [H₂] = [I₂] = 1,00 − x, [HI] = 2x. (2x)² / (1 − x)² = 50, түбір алсақ 2x / (1 − x) = 7,07, x = 0,78. **[HI] = 1,56 моль/л**."),
      H("Гиббс энергиясымен байланысы"),
      EQ("ΔG° = −R·T·ln K", "ΔG° кестеден есептеледі, демек K-ны тәжірибесіз болжауға болады"),
      TBL(["ΔG°, кДж/моль (298 К)", "K", "Тепе-теңдікте"], [["−40", "1,0·10⁷", "Дерлік тек өнім"], ["−20", "3,2·10³", "Өнім басым"], ["0", "1", "Екеуі де елеулі"], ["+20", "3,1·10⁻⁴", "Бастапқы зат басым"], ["+40", "9,8·10⁻⁸", "Өнім іс жүзінде жоқ"]]),
      EX("Мысал: N₂ + 3H₂ ⇌ 2NH₃ үшін 298 К-да ΔG° = −32,9 кДж. K қандай?", "ln K = 32 900 / (8,314 · 298) = 13,3. **K ≈ 6·10⁵**. Константа үлкен, бірақ бұл температурада реакция өте баяу, сондықтан өндірісте қыздырып, катализатор қолданады."),
      H("Температураның әсері"),
      EQ("ln(K₂/K₁) = (ΔH°/R)·(1/T₁ − 1/T₂)", "Вант-Гофф теңдеуі"),
      UL(["Эндотермиялық реакцияда (ΔH° > 0) қыздыру K-ны **арттырады**.", "Экзотермиялық реакцияда (ΔH° < 0) қыздыру K-ны **кемітеді**: аммиак синтезінде шығым азаяды."]),
      H("Газдар үшін K_{p}"),
      EQ("K_{p} = K_{c}·(R·T)^{Δn}", "Δn — газ мольдерінің өзгерісі. H₂ + I₂ ⇌ 2HI үшін Δn = 0, сондықтан K_{p} = K_{c}"),
      { t: "err", x: "«Қысымды арттырсақ, K өзгереді» деп ойлау. Қысым Q-ды өзгертеді, жүйе K-ның **бұрынғы** мәніне қайта келеді." },
      { t: "note", x: "N₂O₄ ⇌ 2NO₂ моделіндегі ΔH° = 57,2 кДж/моль, ΔS° = 175,8 Дж/(моль·К): NIST Chemistry WebBook. Газдар идеал деп алынған." }
    ],
    check: [
      ["Q > K болса:", "Реакция солға жүреді", "Реакция оңға жүреді", "Жүйе тепе-теңдікте", "K өседі", "Өнім артық, ол бастапқы заттарға айналады."],
      ["K-ны не өзгертеді?", "Температура", "Катализатор", "Қысым", "Бастапқы концентрация", "ΔG° = −RT·ln K, ал ΔG° температураға тәуелді."],
      ["CaCO₃(қ) ⇌ CaO(қ) + CO₂(г) үшін K_{p}:", "p(CO₂)", "p(CO₂)·[CaO]/[CaCO₃]", "1/p(CO₂)", "[CaO]·p(CO₂)", "Қатты заттар өрнекке кірмейді."],
      ["ΔG° = 0 болса, K:", "1", "0", "Шексіз", "−1", "ln K = 0."],
      ["Экзотермиялық реакцияны қыздырса, K:", "Кемиді", "Артады", "Өзгермейді", "Нөл болады", "Вант-Гофф теңдеуі: ΔH° < 0."]
    ] };
  var A17 = { id: "f17", t: "Беттік құбылыстар және коллоидтар",
    lead: "Сүт, тұман, қан, бояу — **коллоидтар**. Олардың бөлшектері көзге көрінбейді, бірақ беті өте үлкен. Сондықтан мұнда бәрін заттың көлемі емес, **беті** шешеді.",
    key: ["Беттік керілу", "ББЗ", "Адсорбция", "Коллоид", "Тиндаль эффектісі", "Коагуляция"],
    body: [
      H("Беттік керілу"),
      P("Сұйықтың ішіндегі молекуланы көршілері жан-жақтан тартады, ал беттегісін — тек ішке қарай. Сондықтан сұйықтық бетін **кішірейтуге** тырысады: тамшы шар пішінді болады."),
      TBL(["Сұйықтық", "σ, мН/м (≈ 25 °C)"], [["Сынап", "485"], ["Су", "72"], ["Этанол", "22"]]),
      EX("Мысал: радиусы 0,10 мм таза шыны капиллярда су қандай биіктікке көтеріледі?", "h = 2σ / (ρ·g·r) = 2 · 0,072 / (1000 · 9,81 · 1,0·10⁻⁴) = 0,147 м ≈ **15 см**."),
      H("Беттік белсенді заттар (ББЗ)"),
      P("Сабын молекуласының бір ұшы суды, екінші ұшы майды «жақсы көреді». Ол су бетіне жиналып, керілуді төмендетеді. Концентрациясы жоғарылағанда молекулалар **мицеллаға** топталады, майды ішіне алып, сумен шайып әкетеді."),
      H("Адсорбция"),
      P("**Адсорбция** — заттың қатты дене **бетіне** жиналуы. Абсорбцияда зат бүкіл көлемге сіңеді. Белсендірілген көмірдің 1 грамында 500–1500 м² бет болады."),
      EQ("θ = K·p / (1 + K·p)", "Лэнгмюр теңдеуі: θ — бос емес орындардың үлесі"),
      V("s_lan"),
      EX("Мысал: қабырғасы 1 см текшені қабырғасы 10 нм текшелерге бөлсек, жалпы беті неше есе артады?", "Қабырға 10⁻² м / 10⁻⁸ м = 10⁶ есе кішірейді, бет те **10⁶ есе** артады: 6 см²-ден 600 м²-ге."),
      H("Коллоидтық жүйелер"),
      TBL(["Дисперстік фаза", "Орта", "Атауы", "Мысал"], [["Сұйық", "Газ", "Аэрозоль", "Тұман"], ["Қатты", "Газ", "Аэрозоль", "Түтін"], ["Газ", "Сұйық", "Көбік", "Сабын көбігі"], ["Сұйық", "Сұйық", "Эмульсия", "Сүт, майонез"], ["Қатты", "Сұйық", "Золь", "Fe(OH)₃ золі, сулы бояу"], ["Сұйық", "Қатты", "Гель", "Желатин"]]),
      P("Бөлшектерінің өлшемі шамамен 1–1000 нм. Нағыз ерітіндіден айырмасы: жарықты шашыратады. Сәуленің жолы көрінеді, бұл — **Тиндаль эффектісі**."),
      H("Коллоид неге шөкпейді?"),
      P("Бөлшектер бетіне бірдей ион адсорбциялап, **аттас зарядталады** да, бір-бірін тебеді. Электролит қоссақ, қарсы иондар зарядты бейтараптайды, бөлшектер жабысып шөгеді: **коагуляция**."),
      V("s_col"),
      P("**Шульце–Гарди ережесі:** қарсы ионның заряды неғұрлым үлкен болса, коагуляцияға соғұрлым аз мөлшері жетеді. As₂S₃ золі үшін Na⁺: Ca²⁺ : Al³⁺ шектері 51 : 0,65 : 0,093 ммоль/л."),
      { t: "life", x: "Су тазартқанда алюминий тұзын қосады: Al³⁺ лай бөлшектерін ұйытады. Өзен теңізге құйғанда тұзды суда лай коагуляцияланып, атырау түзіледі. Лимон қосылған сүттің іруі де — коагуляция." },
      { t: "err", x: "Адсорбция мен абсорбцияны шатастыру. **Ад**сорбция бетте, **аб**сорбция көлемде жүреді." }
    ],
    check: [
      ["Коллоидты нағыз ерітіндіден қалай ажыратады?", "Жарық сәулесінің жолы көрінеді", "Дәмі бойынша", "Коллоид әрқашан түсті", "Коллоид ток өткізбейді", "Тиндаль эффектісі."],
      ["Теріс зарядты зольді қай ионның ең аз мөлшері ұйытады?", "Al³⁺", "Na⁺", "Ca²⁺", "Cl⁻", "Шульце–Гарди ережесі."],
      ["Лэнгмюр теңдеуінде p = 1/K болса, θ:", "0,5", "1", "0", "0,1", "1/(1 + 1) = 0,5."],
      ["Сабын судың беттік керілуін:", "Төмендетеді", "Арттырады", "Өзгертпейді", "Нөлге түсіреді", "Молекулалары су бетіне жиналады."],
      ["Сүт қай жүйеге жатады?", "Эмульсия", "Аэрозоль", "Көбік", "Нағыз ерітінді", "Май тамшылары суда таралған."]
    ] };
  var PL = CRS.phys.L; function put(l, after) { if (PL.some(function (q) { return q.id === l.id; })) return; var a = -1; PL.forEach(function (q, i) { if (q.id === after) a = i; }); PL.splice(a + 1, 0, l); }
  put(A16, "f3"); put(A15, "f4"); put(A17, "f10");
  try { if (window.LX) { function gm(id, g) { LX[id] = LX[id] || {}; if (!LX[id].game) LX[id].game = g; }
    gm("f15", { type: "sort", t: "Реті нешінші?", cats: ["0", "1", "2"], items: [["v = k", 0], ["v = k·[A]", 1], ["v = k·[A]²", 2], ["v = k·[A]·[B]", 2], ["t½ = 0,693/k", 1], ["1/c — t түзу", 2], ["c — t түзу", 0]] });
    gm("f16", { type: "sort", t: "Реакция қайда жүреді?", cats: ["Оңға", "Солға", "Тепе-теңдік"], items: [["Q = 0,1; K = 5", 0], ["Q = 5; K = 5", 2], ["Q = 80; K = 5", 1], ["Тек бастапқы заттар бар", 0], ["Тек өнім бар", 1], ["ΔG = 0", 2]] });
    gm("f17", { type: "sort", t: "Коллоид па, нағыз ерітінді ме?", cats: ["Коллоид", "Нағыз ерітінді"], items: [["Сүт", 0], ["Ас тұзы суда", 1], ["Тұман", 0], ["Қант суда", 1], ["Желатин", 0], ["Спирт суда", 1], ["Түтін", 0]] }); } } catch (e) {}
  function img(s) { return "data:image/svg+xml," + encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 180"><rect width="320" height="180" fill="#0c1622"/>' + s + "</svg>"); }
  var SX = window.CHB_SIMX = window.CHB_SIMX || [];
  SX.push({ id: "order", grp: "Кинетика", t: "Реакция реті және Аррениус теңдеуі", short: "Реакция реті", d: "Графиктен ретін тап, активтену энергиясын өзгерт.", img: img('<path d="M60 30V145H280" fill="none" stroke="#6f8797" stroke-width="3"/><path d="M66 44Q110 124 274 136" fill="none" stroke="#5ec4b0" stroke-width="5"/>'), lead: "Нүктелер қай осьте түзу болады? Содан кейін температура мен катализатордың әсерін салыстырыңыз.", viz: ["k_ord", "k_arr"], lesson: ["#phys/f15", "Толық сабақ: «Кинетика» →"] });
  SX.push({ id: "surf", grp: "Беттік құбылыстар", t: "Адсорбция және коагуляция", short: "Адсорбция, коллоид", d: "Беттің қанығуы және коллоидтың ұюы.", img: img('<g fill="#c99a1f"><circle cx="70" cy="60" r="13"/><circle cx="130" cy="110" r="13"/><circle cx="190" cy="56" r="13"/><circle cx="246" cy="118" r="13"/><circle cx="96" cy="140" r="13"/></g>'), lead: "Бет неліктен қанығады және коллоид неге шөгеді?", viz: ["s_lan", "s_col"], lesson: ["#phys/f17", "Толық сабақ: «Беттік құбылыстар» →"] });
  if (/^#(phys|sim|chem)\b/.test(location.hash || "")) { try { if (typeof window.chbRR === "function") window.chbRR(); } catch (e) {} }
})(0);
/* PHY3-END */