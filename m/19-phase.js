/* PHASE-BEGIN */
/* chembilim · Физикалық химия: фазалық тепе-теңдік, Рауль заңы, айдау (V239).
   VIZ.ph_w — судың p–T диаграммасы; VIZ.ph_r — бензол–толуол қоспасы (p–x, T–x, сатылап айдау).
   Су: балқу және сублимация қисықтары — IAPWS R14-08(2011), (1) және (6) теңдеулер; қанығу қысымы — IAPWS SR1-86(1992), (1) теңдеу.
   Бензол, толуол: Антуан теңдеуі, NIST Chemistry WebBook (Willingham et al., 1945). CO₂: NIST WebBook.
   Бөлшектер суреті — схема, масштабы сақталмаған. */
(function boot(n) {
  if (window.CHB_PHASE) return;
  if (typeof CRS === "undefined" || !CRS.phys || !CRS.phys.L || typeof VIZ === "undefined") { if ((n || 0) < 400) setTimeout(function () { boot((n || 0) + 1); }, 50); return; }

  /* ---------------- Теңдеулер (T — К, p — Па) ---------------- */
  var K = 273.15, Tt = 273.16, pt = 611.657, Tc = 647.096, pc = 22.064e6, ATM = 101325, TIII = 251.165;
  function psat(T) { var t = 1 - T / Tc; return pc * Math.exp(Tc / T * (-7.85951783 * t + 1.84408259 * Math.pow(t, 1.5) - 11.7866497 * Math.pow(t, 3) + 22.6807411 * Math.pow(t, 3.5) - 15.9618719 * Math.pow(t, 4) + 1.80122502 * Math.pow(t, 7.5))); }
  function psub(T) { var h = T / Tt; return pt * Math.exp((-21.2144006 * Math.pow(h, 1 / 300) + 27.3203819 * Math.pow(h, 1.20666667) - 6.1059813 * Math.pow(h, 1.70333333)) / h); }
  function pmelt(T) { var h = T / Tt; return pt * (1 + 1195393.37 * (1 - Math.pow(h, 3)) + 80818.3159 * (1 - Math.pow(h, 25.75)) + 3338.2686 * (1 - Math.pow(h, 103.75))); }
  function inv(f, a, b, p) { var up = f(b) > f(a), m, i; for (i = 0; i < 60; i++) { m = (a + b) / 2; if ((f(m) < p) === up) a = m; else b = m; } return (a + b) / 2; }
  function Tboil(p) { return p >= pt && p <= pc ? inv(psat, Tt, Tc, p) : null; }
  function Tmelt(p) { return p >= pt ? inv(pmelt, TIII, Tt, p) : null; }
  function Tsub(p) { return p < pt ? inv(psub, 150, Tt, p) : null; }
  function region(T, p) {
    if (T >= Tc) return p >= pc ? "X" : "G";
    if (T >= Tt) return p >= psat(T) ? "L" : "G";
    if (p < psub(T)) return "G";
    return T >= TIII && p > pmelt(T) ? "L" : "S";
  }
  /* Сызықтың үстінде тұр ма? (рұқсат: ±0,6 °C) */
  function state(T, p) {
    var d = .6, lp = Math.log(p / pt) / Math.LN10, b, m, s;
    if (Math.abs(T - Tt) < d && Math.abs(lp) < .06) return "T";
    if (Math.abs(T - Tc) < 2 && Math.abs(Math.log(p / pc) / Math.LN10) < .03) return "C";
    b = Tboil(p); m = Tmelt(p); s = Tsub(p);
    if (b && Math.abs(T - b) < d && (!m || Math.abs(T - b) <= Math.abs(T - m))) return "LG";
    if (m && Math.abs(T - m) < d) return "SL";
    if (s && Math.abs(T - s) < d) return "SG";
    return region(T, p);
  }
  function anB(T) { return 1e5 * Math.pow(10, 4.01814 - 1203.835 / (T - 53.226)); }
  function anT(T) { return 1e5 * Math.pow(10, 4.07827 - 1343.943 / (T - 53.773)); }
  function Tmix(x) { return inv(function (T) { return x * anB(T) + (1 - x) * anT(T); }, 340, 390, ATM); }
  function yOf(x, T) { var a = x * anB(T); return a / (a + (1 - x) * anT(T)); }
  window.CHB_PHASE = { psat: psat, psub: psub, pmelt: pmelt, Tboil: Tboil, Tmelt: Tmelt, Tsub: Tsub, region: region, state: state, anB: anB, anT: anT, Tmix: Tmix, yOf: yOf };

  function c(v, d) { return v.toFixed(d).replace(".", ",").replace(/^-/, "−"); }
  function pTxt(p) { return p < 1e3 ? c(p, p < 10 ? 1 : 0) + " Па" : p < 1e6 ? c(p / 1e3, p < 1e5 ? 2 : 1) + " кПа" : c(p / 1e6, p < 1e7 ? 2 : 1) + " МПа"; }
  function atm(p) { var a = p / ATM; return a < .001 ? "0,001 атм-ден аз" : (a >= 100 ? c(a, 0) : a >= 10 ? c(a, 1) : a >= .1 ? c(a, 2) : c(a, 3)) + " атм"; }
  function calm() { return window.REDUCED || (window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches); }

  /* ---------------- 1. Судың фазалық диаграммасы ---------------- */
  var INFO = {
    S: ["Мұз (қатты)", "Молекулалар кристалл торында тұрып, орнында ғана тербеледі."],
    L: ["Су (сұйық)", "Молекулалар бір-біріне жақын, бірақ орын ауыстыра алады."],
    G: ["Бу (газ)", "Молекулалар бір-бірінен алыс, ыдыстың бүкіл көлемін алады."],
    X: ["Аса критикалық флюид", "Сұйық пен газдың шекарасы жоқ: екеуінің қасиеті бір фазада."],
    SL: ["Мұз ⇌ су", "Балқу сызығы: екі фаза қатар тұрады."],
    LG: ["Су ⇌ бу", "Қайнау сызығы: сұйық пен бу қатар тұрады."],
    SG: ["Мұз ⇌ бу", "Сублимация сызығы: мұз сұйыққа айналмай буланады."],
    T: ["Үштік нүкте: мұз ⇌ су ⇌ бу", "Үш фаза тек осы нүктеде қатар тұрады: 0,01 °C және 611,657 Па."],
    C: ["Критикалық нүкте", "Қайнау сызығы осында аяқталады: 373,95 °C және 22,064 МПа."]
  };
  var FREE = { S: 2, L: 2, G: 2, X: 2, SL: 1, LG: 1, SG: 1, T: 0 };
  var TASKS = [
    { t: "80 °C-та қайнату", q: "Суды 80 °C-та қайнатыңыз.", s: [80, ATM], h: "Температураны 80 °C-та қалдырып, қысымды біртіндеп азайтыңыз.",
      ok: function (S) { return S.st === "LG" && Math.abs(S.T - K - 80) < 1.05; }, bad: function () { return ""; },
      w: function (S) { return "Су 80 °C-та шамамен " + pTxt(psat(S.T)) + " қысымда қайнайды. Тауда судың 100 °C-тан төмен қайнауының себебі де осы."; } },
    { t: "Мұзды бірден буға айналдыру", q: "Мұзды сұйық суға айналдырмай буландырыңыз.", s: [-20, ATM], h: "Алдымен қысымды үштік нүктеден төмен (611 Па-дан аз) түсіріңіз, содан кейін қыздырыңыз.",
      ok: function (S) { return S.r === "G"; }, bad: function (S) { return S.seen.L ? "Жол сұйық су аймағы арқылы өтті. Қысым үштік нүктеден төмен болуы керек." : ""; },
      w: function () { return "Бұл — сублимация. Тағамды сублимациялық кептіру осы жолмен жүреді."; } },
    { t: "Қайнатпай газға өту", q: "Сұйық суды қайнау сызығынан өткізбей газға айналдырыңыз.", s: [25, ATM], h: "Критикалық нүктені айналып өтіңіз: қысымды 22,1 МПа-дан асырыңыз, 374 °C-тан жоғары қыздырыңыз, содан кейін қысымды түсіріңіз.",
      ok: function (S) { return S.r === "G" && S.seen.X; }, bad: function (S) { return S.seen.S ? "Жол мұз аймағына кірді." : S.boil ? "Жол қайнау сызығын қиып өтті: су қайнап кетті." : ""; },
      w: function () { return "Қайнау болған жоқ: сұйық газға үздіксіз ауысты. Критикалық нүктеден жоғары бұл екі күйдің шекарасы жоқ."; } },
    { t: "Мұзды қысыммен еріту", q: "Температураны −5 °C-та ұстап, мұзды тек қысыммен ерітіңіз.", s: [-5, ATM], h: "Тек қысым сырғытпасын оңға жылжытыңыз.", zoom: 1,
      ok: function (S) { return S.r === "L" && S.st === "L"; }, bad: function (S) { return Math.abs(S.T - K + 5) > .55 ? "Температура өзгеріп кетті. Бұл тапсырмада тек қысымды өзгертіңіз." : ""; },
      w: function () { return "−5 °C-та мұз шамамен 60 МПа (≈ 590 атм) қысымда ериді. Мұздың тығыздығы судан аз, сондықтан қысым балқу температурасын төмендетеді."; } }
  ];
  var W = 400, HH = 330, X0 = 64, X1 = 390, Y0 = 12, Y1 = 282;
  var uid = 0;

  VIZ.ph_w = function (el) {
    var id = "phw" + (++uid), T = 25 + K, p = ATM, zoom = 0, task = -1, won = false, S = null, trail = [], pts = [], raf = 0;
    el.innerHTML = '<div class="ph"><div class="ph-two"><div><div class="ph-seg" role="group" aria-label="Диаграмма ауқымы"><button type="button" data-z="0">Толық диаграмма</button><button type="button" data-z="1">0 °C маңы</button></div>' +
      '<svg class="ph-svg" viewBox="0 0 ' + W + ' ' + HH + '" role="img" aria-label="Судың фазалық диаграммасы: қысым мен температура"></svg>' +
      '<div class="ph-ctl"><label>Температура: <output class="ph-to"></output><input type="range" aria-label="Температура, °C" class="ph-t" min="-70" max="420" step="1"></label>' +
      '<label>Қысым: <output class="ph-po"></output><input type="range" aria-label="Қысым" class="ph-p" min="0" max="8" step="0.01"></label></div></div>' +
      '<div class="ph-side"><svg class="ph-ves" viewBox="0 0 200 170" aria-hidden="true"></svg><p class="ph-now" aria-live="polite"></p><p class="ph-ex"></p><dl class="ph-dl"></dl></div></div>' +
      '<div class="ph-bt"><button type="button" class="btn ph-sn"></button><button type="button" class="btn" data-go="25,101325">25 °C, 1 атм</button><button type="button" class="btn" data-go="0.01,611.657">Үштік нүкте</button><button type="button" class="btn" data-go="373.946,22064000">Критикалық нүкте</button></div>' +
      '<h4>Тапсырмалар</h4><div class="ph-seg ph-tk" role="group" aria-label="Тапсырмалар">' + TASKS.map(function (t, i) { return '<button type="button" data-k="' + i + '">' + (i + 1) + ". " + t.t + '</button>'; }).join("") + '</div><div class="ph-msg" aria-live="polite"></div>' +
      '<p class="ph-cap">Нүктені сүйреңіз, диаграмманы түртіңіз немесе сырғытпаларды жылжытыңыз. Қисықтар IAPWS теңдеулерімен есептелген, қысым осі логарифмдік. Жоғарғы оң бұрыш — аса критикалық аймақ. Бөлшектер суреті — схема.</p></div>';
    var $ = function (q) { return el.querySelector(q); }, svg = $(".ph-svg"), ves = $(".ph-ves"), msg = $(".ph-msg");
    function rng() { return zoom ? [-25, 25] : [-70, 420]; }
    function sx(t) { var r = rng(); return X0 + (t - r[0]) / (r[1] - r[0]) * (X1 - X0); }
    function sy(q) { return Y1 - Math.log(q) / Math.LN10 / 8 * (Y1 - Y0); }
    function curve(f, a, b, k) { var o = [], i, t; for (i = 0; i <= k; i++) { t = a + (b - a) * i / k; o.push(sx(t - K).toFixed(1) + " " + sy(Math.max(f(t), 1e-3)).toFixed(1)); } return o; }
    function base() {
      var r = rng(), sub = curve(psub, 190, Tt, 60), mT = Tmelt(1e8), mel = [], i, q, sat = curve(psat, Tt, Tc, 90), tx;
      for (i = 0; i <= 60; i++) { q = pt * Math.pow(1e8 / pt, i / 60); mel.push(sx(Tmelt(q) - K).toFixed(1) + " " + sy(q).toFixed(1)); }
      var L = X0 - 400, out = '<defs><clipPath id="' + id + '"><rect x="' + X0 + '" y="' + Y0 + '" width="' + (X1 - X0) + '" height="' + (Y1 - Y0) + '"/></clipPath></defs><g clip-path="url(#' + id + ')"><rect class="ph-G" x="' + X0 + '" y="' + Y0 + '" width="' + (X1 - X0) + '" height="' + (Y1 - Y0) + '"/>' +
        '<path class="ph-S" d="M' + L + " " + (Y1 + 99) + "L" + sub.join("L") + "L" + mel.join("L") + "L" + L + " " + Y0 + 'Z"/>' +
        '<path class="ph-L" d="M' + sat.join("L") + "L" + sx(Tc - K) + " " + Y0 + "L" + mel.slice().reverse().join("L") + 'Z"/>' +
        '<path class="ph-X" d="M' + sx(Tc - K) + " " + Y0 + "V" + sy(pc) + "H" + (X1 + 999) + "V" + Y0 + 'Z"/>' +
        '<path class="ph-ds" d="M' + sx(Tc - K) + " " + Y0 + "V" + sy(pc) + "H" + (X1 + 999) + '"/>' +
        '<path class="ph-at" d="M' + X0 + " " + sy(ATM) + "H" + X1 + '"/><path class="ph-ln" d="M' + sub.join("L") + '"/><path class="ph-ln" d="M' + mel.join("L") + '"/><path class="ph-ln" d="M' + sat.join("L") + '"/><g class="ph-tr"></g></g>';
      for (i = 0, tx = zoom ? [-20, -10, 0, 10, 20] : [0, 100, 200, 300, 400]; i < tx.length; i++) out += '<path class="ph-tk1" d="M' + sx(tx[i]) + " " + Y1 + 'v5"/><text class="ph-n" x="' + sx(tx[i]) + '" y="' + (Y1 + 19) + '">' + String(tx[i]).replace("-", "−") + '</text>';
      [[1, "1 Па"], [1e3, "1 кПа"], [1e6, "1 МПа"], [1e8, "100 МПа"]].forEach(function (a) { var y = sy(a[0]); out += '<path class="ph-tk1" d="M' + X0 + " " + y + 'h-5"/><text class="ph-n e" x="' + (X0 - 8) + '" y="' + (a[0] === 1e8 ? y + 8 : a[0] === 1 ? y : y + 4) + '">' + a[1] + '</text>'; });
      out += '<path class="ph-ax" d="M' + X0 + " " + Y0 + "V" + Y1 + "H" + X1 + '"/><text class="ph-n" x="' + (X0 + X1) / 2 + '" y="' + (Y1 + 38) + '">Температура, °C</text><text class="ph-n s" x="' + (X1 - 4) + '" y="' + (sy(ATM) - 5) + '">1 атм</text>';
      out += zoom ? '<text class="ph-lb" x="' + sx(-15) + '" y="' + sy(3e6) + '">Мұз</text><text class="ph-lb" x="' + sx(12) + '" y="' + sy(3e6) + '">Су</text><text class="ph-lb" x="' + sx(12) + '" y="' + sy(20) + '">Бу</text>' :
        '<text class="ph-lb" x="' + sx(-38) + '" y="' + sy(1e6) + '">Мұз</text><text class="ph-lb" x="' + sx(130) + '" y="' + sy(1.2e7) + '">Су</text><text class="ph-lb" x="' + sx(230) + '" y="' + sy(1.5e3) + '">Бу</text>';
      out += '<circle class="ph-pt" cx="' + sx(.01) + '" cy="' + sy(pt) + '" r="4"/>' + (zoom ? "" : '<circle class="ph-pt" cx="' + sx(Tc - K) + '" cy="' + sy(pc) + '" r="4"/>');
      out += '<g class="ph-me" tabindex="0" role="slider" aria-label="Күй нүктесі: көрсеткі пернелермен жылжытыңыз"><circle class="hit" r="24"/><circle class="dot" r="8"/></g>';
      svg.innerHTML = out;
      [].forEach.call(el.querySelectorAll("[data-z]"), function (b) { b.setAttribute("aria-pressed", String(+b.getAttribute("data-z") === zoom)); });
    }
    function snapT() { return p < pt ? Tsub(p) : p <= pc ? Tboil(p) : null; }
    function show() {
      var st = state(T, p), I = INFO[st], a = sx(T - K), b = sy(p), me = $(".ph-me"), m = Tmelt(p), bo = Tboil(p), s = Tsub(p), sn = $(".ph-sn");
      a = Math.max(X0, Math.min(X1, a));
      me.setAttribute("transform", "translate(" + a.toFixed(1) + " " + b.toFixed(1) + ")"); me.setAttribute("aria-valuenow", Math.round(T - K)); me.setAttribute("aria-valuetext", c(T - K, 1) + " °C, " + pTxt(p) + ", " + I[0]);
      $(".ph-tr").innerHTML = trail.length > 1 ? '<path d="M' + trail.map(function (q) { return sx(q[0] - K).toFixed(1) + " " + sy(q[1]).toFixed(1); }).join("L") + '"/>' : "";
      $(".ph-t").value = T - K; $(".ph-p").value = Math.log(p) / Math.LN10;
      $(".ph-to").textContent = c(T - K, Math.abs(T - K - Math.round(T - K)) < .005 ? 0 : Math.abs(T - Tt) < .02 ? 2 : 1) + " °C"; $(".ph-po").textContent = pTxt(p) + " (" + atm(p) + ")";
      if ($(".ph-now").textContent !== I[0]) $(".ph-now").textContent = I[0]; $(".ph-ex").textContent = I[1];
      $(".ph-dl").innerHTML = (s ? "<dt>Осы қысымда сублимация</dt><dd>" + c(s - K, 1) + " °C</dd>" : "<dt>Осы қысымда балқу</dt><dd>" + c(m - K, Math.abs(m - K) < .05 ? 2 : 1) + " °C</dd><dt>Осы қысымда қайнау</dt><dd>" + (bo ? c(bo - K, 1) + " °C" : "болмайды (p > p<sub>кр</sub>)") + "</dd>") + (st === "C" ? "" : "<dt>Еркіндік дәрежесі F</dt><dd>" + FREE[st] + "</dd>");
      sn.disabled = !snapT(); sn.textContent = p < pt ? "Сублимация сызығына қою" : "Қайнау сызығына қою";
      cast(st);
    }
    function note(st) { if (!S) return; S.T = T; S.p = p; S.st = state(T, p); S.r = region(T, p); }
    /* Екі нүктенің арасы түзу жолмен өтеді: жолдағы аймақтар есепке алынады */
    function go(T2, p2) {
      T2 = Math.max(K - 70, Math.min(K + 420, T2)); p2 = Math.max(1, Math.min(1e8, p2));
      if (S && !won) {
        var i, k = 60, a, b, r, l1 = Math.log(p), l2 = Math.log(p2);
        for (i = 1; i <= k; i++) { a = T + (T2 - T) * i / k; b = Math.exp(l1 + (l2 - l1) * i / k); r = region(a, b); if ((S.last === "L" && r === "G") || (S.last === "G" && r === "L")) S.boil = true; S.seen[r] = 1; S.last = r; }
      }
      if (S) { trail.push([T2, p2]); if (trail.length > 400) trail.shift(); }
      T = T2; p = p2; note(); judge(); show();
    }
    function judge() {
      if (!S || won) return; var t = TASKS[task], b = t.bad(S);
      if (b) { say("no", "<p>" + b + '</p><button type="button" class="btn ph-re">Қайта бастау</button>'); S.fail = true; }
      else if (!S.fail && t.ok(S)) { won = true; say("ok", "<p><b>Орындалды.</b> " + t.w(S) + "</p>" + (task < TASKS.length - 1 ? '<button type="button" class="btn ph-nx">Келесі тапсырма</button>' : "")); }
    }
    function say(k, h) { msg.className = "ph-msg " + k; if (msg._h !== h) msg.innerHTML = msg._h = h; }
    function start(i) {
      var t = TASKS[i]; task = i; won = false; T = t.s[0] + K; p = t.s[1]; trail = [[T, p]]; zoom = t.zoom ? 1 : 0; S = { seen: {}, boil: false, last: region(T, p) }; note(); base(); show();
      say("", "<p><b>" + t.q + '</b> Бастапқы күй: ' + c(t.s[0], 0) + ' °C, 1 атм.</p><button type="button" class="btn ph-hi">Кеңес</button>');
      [].forEach.call(el.querySelectorAll("[data-k]"), function (b) { b.setAttribute("aria-pressed", String(+b.getAttribute("data-k") === i)); });
    }
    /* Бөлшектер */
    var NP = 42, mode = "";
    for (var i = 0; i < NP; i++) pts.push({ x: 20 + Math.random() * 160, y: 20 + Math.random() * 130, a: Math.random() * 6.28, hx: 0, hy: 0, z: "G" });
    ves.innerHTML = '<rect class="ph-bx" x="4" y="4" width="192" height="162" rx="8"/>' + pts.map(function () { return '<circle r="6"/>'; }).join("");
    var cs = ves.querySelectorAll("circle");
    function cast(st) {
      if (st === mode) return; mode = st;
      var f = { S: [1, 0], L: [0, 1], G: [0, 0], X: [0, 0], SL: [.5, .5], LG: [0, .6], SG: [.6, 0], T: [.35, .35], C: [0, 0] }[st], ns = Math.round(NP * f[0]), nl = Math.round(NP * f[1]), gas = NP - ns - nl;
      pts.forEach(function (q, j) {
        q.z = j < ns ? "S" : j < ns + nl ? "L" : "G";
        if (q.z === "S") { var row = Math.floor(j / 7), col = j % 7; q.hx = 28 + col * 21 + (row % 2) * 10; q.hy = 154 - row * 18; }
        cs[j].style.display = (st === "G" || st === "LG" || st === "SG" || st === "T") && q.z === "G" && (j - ns - nl) % (st === "G" ? 3 : 2) ? "none" : "";
        cs[j].setAttribute("class", "ph-m" + q.z + (st === "X" || st === "C" ? " x" : ""));
      });
      var full = st === "SL" || st === "T" ? 90 : 70; pts.top = nl ? 160 - (nl * 13 * 13) / 176 - (st === "SL" || st === "T" ? 6 : 0) : 10; pts.full = full; pts.ns = ns;
      for (var k = 0; k < 40; k++) move(1); paint(); if (!raf && !calm()) raf = requestAnimationFrame(tick);
    }
    function move(v) {
      var hot = .6 + Math.max(0, T - 200) / 400, top = pts.top;
      pts.forEach(function (q, j) {
        if (q.z === "S") { q.x += (q.hx + (Math.random() - .5) * 3 * hot - q.x) * .35; q.y += (q.hy + (Math.random() - .5) * 3 * hot - q.y) * .35; return; }
        var sp = q.z === "L" ? .7 * hot : mode === "X" || mode === "C" ? 1.3 * hot : 2 * hot, y0 = q.z === "L" ? top : 12, y1 = 158;
        if (q.z === "L") { q.a += (Math.random() - .5) * 1.2; if (pts.ns && mode !== "T") { y1 = 158 - Math.ceil(pts.ns / 7) * 18; y0 = y1 - 44; } else if (mode === "T") { y1 = 158 - Math.ceil(pts.ns / 7) * 18; y0 = y1 - 30; } }
        else if (mode === "LG") y1 = top - 10; else if (mode === "SG") y1 = 150 - Math.ceil(pts.ns / 7) * 18; else if (mode === "T") y1 = 70;
        q.x += Math.cos(q.a) * sp; q.y += Math.sin(q.a) * sp;
        if (q.x < 12 || q.x > 188) { q.a = Math.PI - q.a; q.x = Math.max(12, Math.min(188, q.x)); }
        if (q.y < y0 || q.y > y1) { q.a = -q.a; q.y = q.y < y0 ? Math.min(y0, q.y + 6) : Math.max(y1, q.y - 6); }
      });
      if (mode === "L" || mode === "LG" || mode === "SL" || mode === "T" || mode === "X" || mode === "C") for (var a = 0; a < NP; a++) for (var b = a + 1; b < NP; b++) { var A = pts[a], B = pts[b]; if (A.z === "S" || A.z !== B.z) continue; var dx = B.x - A.x, dy = B.y - A.y, d = Math.sqrt(dx * dx + dy * dy) || 1; if (d < 12.5) { var f = (12.5 - d) / d * .4; A.x -= dx * f; A.y -= dy * f; B.x += dx * f; B.y += dy * f; } }
      pts.forEach(function (q) { if (q.z !== "S") { q.x = Math.max(11, Math.min(189, q.x)); q.y = Math.max(11, Math.min(159, q.y)); } });
    }
    function paint() { pts.forEach(function (q, j) { cs[j].setAttribute("cx", q.x.toFixed(1)); cs[j].setAttribute("cy", q.y.toFixed(1)); }); }
    function tick() { if (!el.isConnected) { raf = 0; return; } var r = ves.getBoundingClientRect(); if (r.bottom > 0 && r.top < innerHeight) { move(); paint(); } raf = requestAnimationFrame(tick); }

    function at(ev) { var r = svg.getBoundingClientRect(), x = (ev.clientX - r.left) / r.width * W, y = (ev.clientY - r.top) / r.height * HH, g = rng(); x = Math.max(X0, Math.min(X1, x)); y = Math.max(Y0, Math.min(Y1, y)); go(K + g[0] + (x - X0) / (X1 - X0) * (g[1] - g[0]), Math.pow(10, (Y1 - y) / (Y1 - Y0) * 8)); }
    var drag = false;
    svg.addEventListener("pointerdown", function (ev) { if (ev.target.closest(".ph-me")) { drag = true; try { svg.setPointerCapture(ev.pointerId); } catch (e) {} ev.preventDefault(); $(".ph-me").focus({ preventScroll: true }); } });
    svg.addEventListener("pointermove", function (ev) { if (drag) at(ev); });
    svg.addEventListener("pointerup", function () { setTimeout(function () { drag = false; }, 0); }); svg.addEventListener("pointercancel", function () { drag = false; });
    svg.addEventListener("click", function (ev) { if (!drag && !ev.target.closest(".ph-me")) at(ev); });
    svg.addEventListener("keydown", function (ev) { var k = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, 1], ArrowDown: [0, -1] }[ev.key]; if (!k) return; ev.preventDefault(); var m = ev.shiftKey ? 10 : 1; go(T + k[0] * m, p * Math.pow(10, k[1] * .02 * m)); });
    $(".ph-t").oninput = function () { go(+this.value + K, p); };
    $(".ph-p").oninput = function () { var v = +this.value; go(T, Math.abs(v - Math.log(ATM) / Math.LN10) < .0051 ? ATM : Math.pow(10, v)); };
    el.addEventListener("click", function (ev) {
      var b = ev.target.closest("button"); if (!b) return;
      if (b.hasAttribute("data-z")) { zoom = +b.getAttribute("data-z"); var g = rng(); base(); if (T - K < g[0] || T - K > g[1]) go(Math.max(g[0], Math.min(g[1], T - K)) + K, p); else show(); }
      else if (b.hasAttribute("data-go")) { var q = b.getAttribute("data-go").split(","); if (zoom && +q[0] > 25) { zoom = 0; base(); } go(+q[0] + K, +q[1]); }
      else if (b.hasAttribute("data-k")) start(+b.getAttribute("data-k"));
      else if (b.classList.contains("ph-sn")) { var s = snapT(); if (s) { if (zoom && s - K > 25) { zoom = 0; base(); } go(s, p); } }
      else if (b.classList.contains("ph-re")) start(task);
      else if (b.classList.contains("ph-nx")) start(task + 1);
      else if (b.classList.contains("ph-hi")) say("", "<p><b>" + TASKS[task].q + "</b> Кеңес: " + TASKS[task].h + "</p>");
    });
    base(); show(); say("", "<p>Тапсырманы таңдаңыз: нүктенің жүрген жолы тексеріледі.</p>");
  };

  /* ---------------- 2. Бензол–толуол: Рауль заңы және айдау ---------------- */
  VIZ.ph_r = function (el) {
    var md = "p", x = .5, t = 80, xs = null, GOAL = .99;
    el.innerHTML = '<div class="ph"><div class="ph-seg" role="group" aria-label="Диаграмма түрі"><button type="button" data-m="p">Бу қысымы (T тұрақты)</button><button type="button" data-m="t">Қайнау және айдау (1 атм)</button></div>' +
      '<div class="ph-two"><div><svg class="ph-svg" viewBox="0 0 ' + W + ' ' + HH + '" role="img"></svg><div class="ph-ctl"><label>Сұйықтағы бензол үлесі x: <output class="ph-xo"></output><input type="range" aria-label="Сұйықтағы бензол үлесі" class="ph-xi" min="0" max="1" step="0.01"></label><label class="ph-tl">Температура: <output class="ph-to"></output><input type="range" aria-label="Температура, °C" class="ph-ti" min="40" max="80" step="1"></label></div></div><div class="ph-side"><p class="ph-lg"><span class="b"></span>бензол, C₆H₆ <span class="t"></span>толуол, C₇H₈</p><div class="ph-bars"></div><dl class="ph-dl"></dl></div></div>' +
      '' +
      '<div class="ph-ds1"><div class="ph-bt"><button type="button" class="btn ph-st">Буландырып, қайта сұйылту</button><button type="button" class="btn ph-cl">Басынан бастау</button></div><div class="ph-msg" aria-live="polite"></div></div><p class="ph-cap"></p></div>';
    var $ = function (q) { return el.querySelector(q); }, svg = $(".ph-svg");
    function sx(v) { return X0 + v * (X1 - X0); }
    function bar(n, v) { var d = v > 0 && v < 1 && (v < .01 || v > .99) ? 1 : 0, a = c(v * 100, d), k = c(100 - v * 100, d); return '<div class="ph-bar"><small>' + n + '</small><div><i class="b" style="width:' + v * 100 + '%"></i><i class="t" style="width:' + (1 - v) * 100 + '%"></i></div><small>бензол ' + a + " %, толуол " + k + " %</small></div>"; }
    function axes(tk, f, ttl) {
      var o = ""; tk.forEach(function (v) { o += '<path class="ph-gr" d="M' + X0 + " " + f(v) + "H" + X1 + '"/><text class="ph-n e" x="' + (X0 - 8) + '" y="' + (f(v) + 4) + '">' + v + "</text>"; });
      [0, .25, .5, .75, 1].forEach(function (v) { o += '<path class="ph-tk1" d="M' + sx(v) + " " + Y1 + 'v5"/><text class="ph-n' + (v === 1 ? " s" : "") + '" x="' + (v === 1 ? X1 + 4 : sx(v)) + '" y="' + (Y1 + 19) + '">' + String(v).replace(".", ",") + "</text>"; });
      return o + '<path class="ph-ax" d="M' + X0 + " " + Y0 + "V" + Y1 + "H" + X1 + '"/><text class="ph-n" x="' + (X0 + X1) / 2 + '" y="' + (Y1 + 38) + '">Бензолдың мольдік үлесі</text><text class="ph-n l" x="' + (X0 + 6) + '" y="' + (Y0 + 12) + '">' + ttl + "</text>";
    }
    function path(f, a, b, k) { var o = [], i; for (i = 0; i <= k; i++) o.push(f(a + (b - a) * i / k)); return "M" + o.join("L"); }
    function show() {
      var T, y, o, f, B, A;
      [].forEach.call(el.querySelectorAll("[data-m]"), function (b) { b.setAttribute("aria-pressed", String(b.getAttribute("data-m") === md)); });
      $(".ph-tl").style.display = md === "p" ? "" : "none"; $(".ph-ds1").style.display = md === "t" ? "" : "none";
      var cx = xs ? xs[xs.length - 1] : x;
      $(".ph-xi").value = cx; $(".ph-xo").textContent = c(cx, xs ? 3 : 2); $(".ph-ti").value = t; $(".ph-to").textContent = t + " °C";
      if (md === "p") {
        T = t + K; B = anB(T) / 1e3; A = anT(T) / 1e3; y = yOf(x, T); f = function (v) { return Y1 - v / 110 * (Y1 - Y0); };
        o = axes([0, 25, 50, 75, 100], f, "Қысым, кПа") + '<path class="ph-cb" d="M' + sx(0) + " " + f(0) + "L" + sx(1) + " " + f(B) + '"/><path class="ph-ct" d="M' + sx(0) + " " + f(A) + "L" + sx(1) + " " + f(0) + '"/><path class="ph-ln" d="M' + sx(0) + " " + f(A) + "L" + sx(1) + " " + f(B) + '"/>';
        o += '<path class="ph-ds" d="M' + sx(x) + " " + Y1 + "V" + f(x * B + (1 - x) * A) + '"/>';
        [[x * B, "b"], [(1 - x) * A, "t"], [x * B + (1 - x) * A, ""]].forEach(function (q) { o += '<circle class="ph-d ' + q[1] + '" cx="' + sx(x) + '" cy="' + f(q[0]) + '" r="6"/>'; });
        svg.setAttribute("aria-label", "Бу қысымының құрамға тәуелділігі: бензол, толуол және жалпы қысым түзулері");
        $(".ph-dl").innerHTML = "<dt>p(бензол) = x·p°</dt><dd>" + c(x, 2) + " · " + c(B, 1) + " = " + c(x * B, 1) + " кПа</dd><dt>p(толуол)</dt><dd>" + c(1 - x, 2) + " · " + c(A, 1) + " = " + c((1 - x) * A, 1) + " кПа</dd><dt>Жалпы қысым</dt><dd>" + c(x * B + (1 - x) * A, 1) + " кПа</dd>";
        $(".ph-bars").innerHTML = bar("Сұйық", x) + bar("Бу", y);
        $(".ph-cap").textContent = "Қалың сызық — жалпы қысым. p° мәндері Антуан теңдеуімен есептелген (NIST WebBook).";
      } else {
        T = Tmix(cx); y = yOf(cx, T); f = function (v) { return Y1 - (v - 75) / 40 * (Y1 - Y0); };
        var tl = function (v) { return sx(v).toFixed(1) + " " + f(Tmix(v) - K).toFixed(1); }, tv = function (v) { var q = Tmix(v); return sx(yOf(v, q)).toFixed(1) + " " + f(q - K).toFixed(1); }, pl = path(tl, 0, 1, 60), pv = path(tv, 0, 1, 60);
        o = axes([80, 90, 100, 110], f, "Температура, °C") + '<path class="ph-two-f" d="' + pl + "L" + path(tv, 1, 0, 60).slice(1) + 'Z"/><path class="ph-ln" d="' + pl + '"/><path class="ph-lv" d="' + pv + '"/>' +
          '<text class="ph-lb" x="' + sx(.8) + '" y="' + f(103) + '">Бу</text><text class="ph-lb" x="' + sx(.2) + '" y="' + f(83) + '">Сұйық</text>';
        var L = xs || [x], d = "";
        L.forEach(function (v, i) { var q = Tmix(v), w = yOf(v, q); if (i < L.length - 1) d += (d ? "L" : "M") + sx(v) + " " + f(q - K) + "L" + sx(w) + " " + f(q - K) + "L" + sx(w) + " " + f(Tmix(w) - K); });
        if (d) o += '<path class="ph-sr" d="' + d + '"/>';
        o += '<path class="ph-ds" d="M' + sx(cx) + " " + f(T - K) + "H" + sx(y) + '"/><circle class="ph-d" cx="' + sx(cx) + '" cy="' + f(T - K) + '" r="6"/><circle class="ph-d v" cx="' + sx(y) + '" cy="' + f(T - K) + '" r="6"/>';
        svg.setAttribute("aria-label", "Бензол–толуол қоспасының қайнау диаграммасы: сұйық және бу қисықтары");
        $(".ph-dl").innerHTML = "<dt>Қайнау температурасы</dt><dd>" + c(T - K, 1) + " °C</dd><dt>Будағы бензол үлесі y</dt><dd>" + c(y, 3) + "</dd>";
        $(".ph-bars").innerHTML = bar("Сұйық", cx) + bar("Бу", y);
        var n = xs ? xs.length - 1 : 0, done = cx >= GOAL, ms = $(".ph-msg");
        $(".ph-st").disabled = done || x === 0; $(".ph-cl").disabled = !n; ms.className = "ph-msg" + (n && done ? " ok" : "");
        ms.innerHTML = x === 0 ? "<p>Таза толуол: бөлетін ештеңе жоқ.</p>" : !n ? (done ? "<p>Сұйық онсыз да таза бензолға жақын.</p>" : "<p>Мақсат: бензолдың үлесін 0,99-ға жеткізу. Батырманы басқан сайын бу жиналып, жаңа сұйыққа айналады.</p>") : done ? "<p><b>" + n + " сатыда</b> бензолдың мольдік үлесі өсті: " + c(x, 2) + " → " + c(cx, 3) + ". Айдау бағанында бұл сатылар бір аппараттың ішінде қатар жүреді.</p>" : "<p><b>" + n + "-саты.</b> Жаңа сұйықтағы бензол үлесі: " + c(cx, 3) + ".</p>";
        $(".ph-cap").textContent = "Тұтас қисық — сұйықтың, үзік қисық — будың құрамы. Әр сатыда будың аз ғана бөлігі алынады деп есептелген. 81 °C-тан жоғары бензолдың қысымы Антуан теңдеуінің экстраполяциясымен алынған.";
      }
      svg.innerHTML = o;
    }
    $(".ph-xi").oninput = function () { x = +this.value; xs = null; show(); };
    $(".ph-ti").oninput = function () { t = +this.value; show(); };
    $(".ph-st").onclick = function () { xs = xs || [x]; var v = xs[xs.length - 1]; if (v < GOAL) xs.push(yOf(v, Tmix(v))); show(); };
    $(".ph-cl").onclick = function () { xs = null; show(); };
    el.addEventListener("click", function (ev) { var b = ev.target.closest("[data-m]"); if (b) { md = b.getAttribute("data-m"); xs = null; show(); } });
    show();
  };

  /* ---------------- Стиль ---------------- */
  var DK = "--ph-s:#24364a;--ph-l:#1c4048;--ph-g:#26292f;--ph-x:#3b3347;--ph-b:#9dbcff;--ph-t:#f0a17c;--ph-ms:#9dbcff;--ph-ml:#5cc4b8;--ph-mg:#c3ccd3;--ph-mx:#c9a7ee";
  var css = ".ph{--ph-s:#dde9f5;--ph-l:#d9efec;--ph-g:#f4f3ee;--ph-x:#ebe3f3;--ph-b:#1d4ed8;--ph-t:#b45309;--ph-ms:#3b6fb5;--ph-ml:#0f766e;--ph-mg:#64727c;--ph-mx:#7c4dab}:root[data-theme=dark] .ph{" + DK + "}@media (prefers-color-scheme:dark){:root:not([data-theme=light]) .ph{" + DK + "}}" +
    ".ph-two{display:grid;gap:12px;margin-top:8px}.ph-two>*{min-width:0}@media (min-width:760px){.ph-two{grid-template-columns:minmax(0,1.7fr) minmax(0,1fr);gap:20px}}" +
    ".ph-seg{display:flex;flex-wrap:wrap;gap:8px;margin-bottom:8px}.ph-seg button{min-height:44px;padding:6px 12px;border:1px solid var(--line,#dfe4e7);border-radius:8px;background:var(--surface,#fff);color:inherit;font:inherit;font-size:15px;text-align:left;cursor:pointer}.ph-seg [aria-pressed=true]{border-color:var(--pa,#0f766e);box-shadow:inset 0 0 0 1px var(--pa,#0f766e)}.ph-seg button:focus-visible{outline:2px solid var(--pa,#0f766e);outline-offset:2px}" +
    ".ph-svg{display:block;width:100%;max-width:620px;height:auto;margin:0 auto;touch-action:pan-y;user-select:none;-webkit-user-select:none}.ph-S{fill:var(--ph-s)}.ph-L{fill:var(--ph-l)}.ph-G{fill:var(--ph-g)}.ph-X{fill:var(--ph-x)}" +
    ".ph-ln{fill:none;stroke:var(--ink,#1a2a33);stroke-width:2.4;stroke-linejoin:round}.ph-lv{fill:none;stroke:var(--ink,#1a2a33);stroke-width:2;stroke-dasharray:6 5}.ph-ds{fill:none;stroke:var(--ink2,#4b5b64);stroke-width:1.3;stroke-dasharray:4 4}.ph-at{stroke:var(--ink3,#8a979f);stroke-width:1;stroke-dasharray:2 4}.ph-ax,.ph-tk1{fill:none;stroke:var(--ink3,#8a979f);stroke-width:1.3}.ph-gr{stroke:var(--line,#dfe4e7);stroke-width:1}" +
    ".ph-n{font:500 13px var(--f-read,system-ui);fill:var(--ink2,#4b5b64);text-anchor:middle}.ph-n.e,.ph-n.s{text-anchor:end}.ph-n.l{text-anchor:start}.ph-lb{font:700 17px var(--f-read,system-ui);fill:var(--ink,#1a2a33);text-anchor:middle;pointer-events:none}" +
    ".ph-pt{fill:var(--ink,#1a2a33)}.ph-tr path{fill:none;stroke:var(--pa,#0f766e);stroke-width:2;stroke-dasharray:1 5;stroke-linecap:round}.ph-me{cursor:grab;outline:none;touch-action:none}.ph-me .hit{fill:transparent;touch-action:none}.ph-me .dot{fill:var(--pa,#0f766e);stroke:var(--surface,#fff);stroke-width:2.5}.ph-me:focus-visible .dot{stroke:var(--ink,#1a2a33)}" +
    ".ph-ves{display:block;width:100%;max-width:240px;margin:0 auto}.ph-bx{fill:none;stroke:var(--ink3,#8a979f);stroke-width:2}.ph-mS{fill:var(--ph-ms)}.ph-mL{fill:var(--ph-ml)}.ph-mG{fill:var(--ph-mg)}.ph-mG.x{fill:var(--ph-mx)}" +
    ".ph-now{font-size:19px;font-weight:700;margin:8px 0 2px}.ph-ex{margin:0 0 8px;min-height:3em}.ph-dl{display:grid;grid-template-columns:1fr auto;gap:4px 12px;margin:8px 0 0;font-size:15px}.ph-dl dt{color:var(--ink2,#4b5b64)}.ph-dl dd{margin:0;font-weight:600;text-align:right}" +
    ".ph-ctl{display:grid;gap:4px 24px;margin:12px 0}@media (min-width:760px){.ph-ctl{grid-template-columns:1fr 1fr}}.ph-ctl output{font-weight:700}.ph .ph-ctl input[type=range]{display:block;width:100%;height:44px!important;margin:0!important;background:linear-gradient(var(--line2,#c5ced4),var(--line2,#c5ced4)) center/100% 6px no-repeat!important}.ph-bt{display:flex;flex-wrap:wrap;gap:8px;margin:12px 0}.ph .btn{min-height:44px}.ph .btn:disabled{opacity:.5;cursor:default}" +
    ".ph-msg{margin:8px 0;padding:10px 12px;border-left:3px solid var(--line,#dfe4e7);min-height:48px}.ph-msg p{margin:0 0 8px}.ph-msg p:last-child{margin:0}.ph-msg.ok{border-color:var(--pa,#0f766e)}.ph-msg.no{border-color:var(--ph-t)}.ph-cap{font-size:14px;color:var(--ink2,#4b5b64)}.ph h4{margin:16px 0 8px}" +
    ".ph-cb,.ph-ct{fill:none;stroke-width:2}.ph-cb{stroke:var(--ph-b)}.ph-ct{stroke:var(--ph-t)}.ph-d{fill:var(--ink,#1a2a33);stroke:var(--surface,#fff);stroke-width:2}.ph-d.b{fill:var(--ph-b)}.ph-d.t{fill:var(--ph-t)}.ph-d.v{fill:var(--surface,#fff);stroke:var(--ink,#1a2a33)}.ph-two-f{fill:var(--ph-l)}.ph-sr{fill:none;stroke:var(--pa,#0f766e);stroke-width:2.4}" +
    ".ph-lg{margin:0 0 8px}.ph-lg span{display:inline-block;width:12px;height:12px;border-radius:3px;margin-right:6px}.ph-lg .t{margin-left:10px}.ph-lg .b,.ph-bar .b{background:var(--ph-b)}.ph-lg .t,.ph-bar .t{background:var(--ph-t)}.ph-bar{margin:6px 0}.ph-bar div{display:flex;height:16px;border-radius:4px;overflow:hidden;margin:2px 0}.ph-bar i{display:block;height:100%}.ph-bar small{font-size:14px;color:var(--ink2,#4b5b64)}";
  var stl = document.createElement("style"); stl.textContent = css; document.head.appendChild(stl);

  /* ---------------- Сабақтар ---------------- */
  function H(x) { return { t: "h", x: x }; }
  function P(x) { return { t: "p", x: x }; }
  function UL(x) { return { t: "ul", x: x }; }
  function EQ(x, c) { return { t: "eq", x: x, c: c }; }
  function NOTE(x) { return { t: "note", x: x }; }
  function EX(x, b) { return { t: "ex", x: x, b: b }; }
  function TBL(h, r) { return { t: "tbl", h: h, r: r }; }
  function ERR(x) { return { t: "err", x: x }; }
  function LIFE(x) { return { t: "life", x: x }; }
  function V(id) { return { t: "viz", id: id }; }

  var L1 = { id: "f8", t: "Фазалық тепе-теңдік",
    lead: "Заттың қатты, сұйық не газ күйінде болуы температура мен қысымға бірдей тәуелді. **Фазалық диаграмма** қай жағдайда қай фаза тұрақты екенін бір суретте көрсетеді.",
    key: ["Фаза", "Фазалық диаграмма", "Үштік нүкте", "Критикалық нүкте", "Гиббстің фазалар ережесі", "Клапейрон–Клаузиус теңдеуі"],
    body: [
      H("Фаза және фазалық ауысу"),
      P("**Фаза** — құрамы мен қасиеттері біркелкі, басқа бөліктерден айқын шекарамен бөлінген бөлік. Мұз салынған суда екі фаза бар: мұз бен су. Мұз кесектерінің саны маңызды емес, олар бәрі бір фаза."),
      UL(["**Балқу — қату:** қатты ⇌ сұйық.", "**Булану — конденсация:** сұйық ⇌ газ.", "**Сублимация — десублимация:** қатты ⇌ газ, сұйық күй болмайды."]),
      H("Диаграмманы оқу"),
      P("Диаграммадағы әр **аймақта** бір ғана фаза тұрақты. **Сызықтың** үстінде екі фаза тепе-теңдікте болады. Үш сызық түйісетін **үштік нүктеде** үш фаза қатар тұрады."),
      V("ph_w"),
      P("Қайнау сызығы шексіз созылмайды: ол **критикалық нүктеде** үзіледі. Одан жоғары температура мен қысымда сұйық пен газдың айырмасы жоғалады, зат **аса критикалық флюидке** айналады."),
      H("Гиббстің фазалар ережесі"),
      EQ("F = C − Φ + 2", "F — еркіндік дәрежесі, C — компоненттер саны, Φ — фазалар саны"),
      P("**Еркіндік дәрежесі** — фазалар санын сақтай отырып, еркін өзгертуге болатын шамалар саны. Таза су үшін C = 1."),
      TBL(["Диаграммадағы орны", "Φ", "F", "Мағынасы"], [["Аймақ", "1", "2", "T мен p еркін өзгереді"], ["Сызық", "2", "1", "T берілсе, p белгілі"], ["Үштік нүкте", "3", "0", "T мен p тұрақты"]]),
      H("Сызықтың көлбеулігі: Клапейрон теңдеуі"),
      EQ("dp/dT = ΔH / (T·ΔV)", "ΔH — фазалық ауысу жылуы, ΔV — көлем өзгерісі"),
      P("Балқу кезінде жылу сіңіріледі: ΔH > 0. Заттардың көбінде сұйықтың көлемі қаттыдан үлкен (ΔV > 0), сондықтан балқу сызығы оңға еңкейген. Мұз еріген кезде көлем **кемиді** (ΔV < 0), сол себепті судың балқу сызығы солға еңкейеді."),
      P("Бірақ бұл әсер әлсіз: мұздың балқу температурасын 1 °C-қа төмендету үшін қысымды шамамен 13 МПа-ға (130 атм) арттыру керек."),
      H("Қайнау температурасын есептеу: Клапейрон–Клаузиус теңдеуі"),
      P("Сұйық оның **қаныққан бу қысымы** сыртқы қысымға теңескенде қайнайды. Будың көлемі сұйықтан әлдеқайда үлкен екенін ескеріп, буды идеал газ деп алсақ:"),
      EQ("ln(p₂/p₁) = −(ΔH/R)·(1/T₂ − 1/T₁)", "ΔH — булану энтальпиясы (тұрақты деп алынады), R = 8,314 Дж/(моль·К)"),
      EX("Мысал: сыртқы қысым 0,70 атм. Су қандай температурада қайнайды? ΔH(булану) = 40,65 кДж/моль.", "1-нүкте: p₁ = 1 атм, T₁ = 373,12 К. ln(0,70) = −0,357. 1/T₂ = 1/373,12 + 0,357 · 8,314 / 40 650 = 0,002680 + 0,000073 = 0,002753 К⁻¹. T₂ = 363,2 К ≈ **90 °C**. Диаграммадан тексеріңіз: 0,70 атм-де 90,3 °C."),
      H("Су мен көмірқышқыл газын салыстыру"),
      TBL(["", "H₂O", "CO₂"], [["Үштік нүкте, T", "0,01 °C", "−56,57 °C"], ["Үштік нүкте, p", "0,00612 бар", "5,185 бар"], ["Критикалық нүкте, T", "373,95 °C", "31,0 °C"], ["Критикалық нүкте, p", "220,6 бар", "73,8 бар"]]),
      P("CO₂-нің үштік нүктесіндегі қысым атмосфера қысымынан 5 еседей жоғары. Сондықтан «құрғақ мұз» 1 атм-де балқымайды, бірден газға айналады."),
      NOTE("Су мәндері: IAPWS R14-08(2011), SR1-86(1992). CO₂ мәндері: NIST Chemistry WebBook."),
      LIFE("**Сублимациялық кептіру:** тағамды қатырып, қысымды 611 Па-дан төмен түсіреді де, сәл жылытады. Мұз сұйыққа айналмай буланады. **Қысымды қазанда** 2 атм-де су шамамен 120 °C-та қайнайды, сондықтан тағам тез піседі."),
      ERR("«Су әрқашан 100 °C-та қайнайды» деу. 100 °C — тек 1 атм-дегі қайнау температурасы. Қысым төмендесе, су бөлме температурасында да қайнайды: 25 °C-та ол үшін 3,17 кПа қысым керек.")
    ],
    check: [
      ["Фазалық диаграммадағы сызық нені білдіреді?", "Екі фаза тепе-теңдікте тұратын T мен p мәндерін", "Тек сұйық күйдің аймағын", "Үш фаза қатар тұратын жағдайды", "Заттың тығыздығын", "Сызықта Φ = 2, сондықтан F = 1."],
      ["Таза заттың үштік нүктесінде еркіндік дәрежесі нешеге тең?", "0", "1", "2", "3", "F = 1 − 3 + 2 = 0."],
      ["Судың балқу сызығы неге солға еңкейген?", "Мұз ерігенде көлем кемиді", "Мұз ерігенде жылу бөлінеді", "Судың молярлық массасы аз", "Мұз судан ауыр", "ΔH > 0, ΔV < 0, сондықтан dp/dT < 0."],
      ["CO₂-нің үштік нүктесі 5,185 бар-да. Құрғақ мұз 1 атм-де қыздырылса, не болады?", "Бірден газға айналады", "Алдымен балқиды", "Аса критикалық флюидке айналады", "Өзгермейді", "1 атм үштік нүктенің қысымынан төмен: сұйық CO₂ бұл қысымда тұрақсыз."],
      ["Сыртқы қысым төмендесе, судың қайнау температурасы қалай өзгереді?", "Төмендейді", "Жоғарылайды", "Өзгермейді", "Алдымен артып, кейін кемиді", "Қаныққан бу қысымы сыртқы қысымға төменірек температурада теңеседі."]
    ] };

  var L2 = { id: "f9", t: "Рауль заңы және айдау",
    lead: "Екі сұйықтың қоспасы қайнағанда бу мен сұйықтың құрамы бірдей болмайды: буда **ұшқыш** зат көбірек. Айдау осы айырмаға негізделген, ал айырманы **Рауль заңы** есептеп береді.",
    key: ["Рауль заңы", "Идеал ерітінді", "Парциал қысым", "Фракциялап айдау", "Теориялық тарелка", "Азеотроп"],
    body: [
      H("Рауль заңы"),
      P("Қоспадағы әр сұйықтың бу қысымы оның сұйықтағы **мольдік үлесіне** пропорционал. Бетте оның молекулалары азайған сайын, буға да азырақ өтеді."),
      EQ("p_{A} = x_{A}·p°_{A}", "x_{A} — сұйықтағы мольдік үлес, p°_{A} — таза A-ның сол температурадағы қаныққан бу қысымы"),
      EQ("p = x_{A}·p°_{A} + x_{B}·p°_{B};   y_{A} = p_{A} / p", "y_{A} — будағы мольдік үлес (Дальтон заңы)"),
      P("Бұл заңға барлық құрамда бағынатын қоспа **идеал ерітінді** деп аталады. Ол үшін A–A, B–B және A–B молекулалары арасындағы күштер шамалас болуы керек. Бензол мен толуол осыған жақын: құрылыстары ұқсас."),
      EX("Мысал: 80 °C-та бензолдың p° = 101,0 кПа, толуолдың p° = 38,8 кПа. Сұйықта x(бензол) = 0,50. Будың құрамын табыңыз.", "p(бензол) = 0,50 · 101,0 = 50,5 кПа. p(толуол) = 0,50 · 38,8 = 19,4 кПа. p = 69,9 кПа. y(бензол) = 50,5 / 69,9 = **0,72**. Бу бензолға байыды: 0,50 → 0,72."),
      V("ph_r"),
      H("Қайнау диаграммасы және айдау"),
      P("Қоспа бу қысымдарының қосындысы сыртқы қысымға жеткенде қайнайды. Диаграмманың төменгі қисығы — қайнайтын **сұйықтың**, жоғарғысы — онымен тепе-теңдіктегі **будың** құрамы. Көлденең кесінді екеуін қосады."),
      UL(["**Жай айдау:** қоспаны бір рет буландырып, буды сұйылтады. Қайнау температуралары алшақ заттарға жарайды.", "**Фракциялап айдау:** булану мен конденсация бағанның ішінде көп рет қайталанады. Жоғарыдан ұшқыш зат, төменнен қиын ұшатын зат алынады.", "**Теориялық тарелка:** бу мен сұйық тепе-теңдікке жететін бір саты. Диаграммадағы әр баспалдақ соған сәйкес."]),
      H("Рауль заңынан ауытқу және азеотроп"),
      TBL(["Ауытқу", "Молекулааралық күштер", "Бу қысымы", "Мысал"], [["Оң", "A–B әлсізірек", "Есептегеннен жоғары", "этанол — су"], ["Теріс", "A–B күштірек", "Есептегеннен төмен", "ацетон — хлороформ"]]),
      P("Ауытқу үлкен болса, бір құрамда бу мен сұйықтың құрамы теңеседі. Мұндай қоспа **азеотроп** деп аталады: ол таза зат сияқты тұрақты температурада қайнайды, жай айдаумен бөлінбейді."),
      P("Этанол мен су 1 атм-де шамамен 95,5 % (масса) этанол болғанда азеотроп түзеді, ол 78,1 °C-та қайнайды. Сондықтан судағы ерітіндіні қалыпты қысымда айдап, абсолют спирт алу мүмкін емес."),
      LIFE("Мұнай бағаны да осы қағидамен жұмыс істейді: төменнен көтерілген бу әр тарелкада жартылай сұйылып, жеңіл фракциялар жоғарыда жиналады. 3D үлгісі «Процесс» бөлімінде бар."),
      ERR("Мольдік үлестің орнына массалық үлесті қою. Рауль заңында тек **мольдік үлес** қолданылады: 50 г бензол мен 50 г толуол қоспасында x(бензол) = 0,54, ал 0,50 емес.")
    ],
    check: [
      ["80 °C-та бензолдың p° = 101,0 кПа. x(бензол) = 0,20 болса, оның парциал қысымы қандай?", "20,2 кПа", "80,8 кПа", "101,0 кПа", "5,05 кПа", "p = 0,20 · 101,0 = 20,2 кПа."],
      ["Идеал қоспаның буында қай зат сұйықтағыдан көбірек болады?", "Ұшқыш зат (p° жоғары)", "Қиын ұшатын зат", "Молярлық массасы үлкен зат", "Екеуі тең", "p° жоғары заттың y мәні x-тен үлкен."],
      ["Фракциялап айдаудағы теориялық тарелка нені білдіреді?", "Бу мен сұйық тепе-теңдікке жететін бір сатыны", "Бағанның биіктігін", "Қыздырғыштың қуатын", "Таза өнім жиналатын ыдысты", "Диаграммада ол бір баспалдаққа сай."],
      ["Азеотропты неге жай айдаумен бөлуге болмайды?", "Бу мен сұйықтың құрамы бірдей", "Ол қайнамайды", "Компоненттері әрекеттеседі", "Ол тек қатты күйде болады", "y = x болса, булану құрамды өзгертпейді."],
      ["A–B күштері A–A мен B–B күштерінен әлсіз болса, бу қысымы қалай ауытқиды?", "Рауль заңынан жоғары болады", "Рауль заңынан төмен болады", "Нөлге тең болады", "Дәл сәйкес келеді", "Молекулалар буға оңайырақ өтеді: оң ауытқу."]
    ] };
  var PL = CRS.phys.L;
  [L1, L2].forEach(function (l, k) { if (PL.some(function (q) { return q.id === l.id; })) return; var a = -1; PL.forEach(function (q, i) { if (q.id === (k ? "f8" : "f3")) a = i; }); PL.splice(a < 0 ? PL.length : a + 1, 0, l); });
  try { if (window.LX) {
    LX.f8 = LX.f8 || {}; if (!LX.f8.game) LX.f8.game = { type: "sort", t: "Неше фаза тепе-теңдікте?", cats: ["Бір фаза", "Екі фаза", "Үш фаза"], items: [["Су, 25 °C, 1 атм", 0], ["Су, 100 °C, 1 атм", 1], ["Су, 0,01 °C, 611,657 Па", 2], ["Бу, 150 °C, 1 атм", 0], ["Мұз, −20 °C, 1 атм", 0], ["Қайнау сызығындағы нүкте", 1], ["Аса критикалық флюид", 0], ["Сублимация сызығындағы нүкте", 1]] };
    LX.f9 = LX.f9 || {}; if (!LX.f9.game) LX.f9.game = { type: "sort", t: "Айдаумен бөлінуі", cats: ["Айдаумен бөлінеді", "Жай айдаумен толық бөлінбейді"], items: [["Бензол мен толуол", 0], ["95,5 % этанол мен су (азеотроп)", 1], ["Тұзды судан таза су алу", 0], ["y = x болатын қоспа", 1], ["Мұнай фракциялары", 0]] };
  } } catch (e) {}

  /* ---------------- Симуляциялар тізілімі ---------------- */
  function img(b) { return "data:image/svg+xml," + encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 180"><rect width="320" height="180" fill="#0c1622"/>' + b + "</svg>"); }
  var SX = window.CHB_SIMX = window.CHB_SIMX || [], G = "Фазалық тепе-теңдік";
  SX.push({ id: "phase", grp: G, t: "Судың фазалық диаграммасы", short: "Фазалық диаграмма", d: "Температура мен қысымды өзгертіп, мұз, су, бу және аса критикалық күйді көріңіз.", img: img('<path d="M30 20H112L118 118Q80 136 30 144Z" fill="#24364a"/><path d="M112 20H262V56Q190 70 118 118Z" fill="#1c4048"/><path d="M30 144Q80 136 118 118Q190 70 262 56M118 118L112 20" fill="none" stroke="#e8eef3" stroke-width="3"/><path d="M30 16V160H296" fill="none" stroke="#7d8d99" stroke-width="2"/><circle cx="118" cy="118" r="6" fill="#ff9a76"/><circle cx="262" cy="56" r="6" fill="#ff9a76"/><g font-family="system-ui" font-weight="600" font-size="20" text-anchor="middle" fill="#e8eef3"><text x="70" y="80">Мұз</text><text x="178" y="58">Су</text><text x="216" y="128">Бу</text></g>'), lead: "Нүктені жылжытыңыз: берілген температура мен қысымда су қай күйде болады?", viz: ["ph_w"], lesson: ["#phys/f8", "Толық сабақ: «Фазалық тепе-теңдік» →"] });
  SX.push({ id: "raoult", grp: G, t: "Рауль заңы және айдау", short: "Рауль заңы", d: "Бензол мен толуол қоспасын сатылап айдап, құрамы қалай өзгеретінін көріңіз.", img: img('<path d="M40 34Q180 46 280 142Q130 112 40 34Z" fill="#1c4048"/><path d="M40 34Q130 112 280 142" fill="none" stroke="#e8eef3" stroke-width="3"/><path d="M40 34Q180 46 280 142" fill="none" stroke="#e8eef3" stroke-width="3" stroke-dasharray="8 6"/><path d="M85 69H145V109H221V133" fill="none" stroke="#ff9a76" stroke-width="4"/><path d="M40 16V160H296" fill="none" stroke="#7d8d99" stroke-width="2"/>'), lead: "Неге буда ұшқыш зат көбірек? Құрамды өзгертіп, қоспаны сатылап айда.", viz: ["ph_r"], lesson: ["#phys/f9", "Толық сабақ: «Рауль заңы және айдау» →"] });

  if (/^#(phys|sim|chem)\b/.test(location.hash || "")) { try { if (typeof window.chbRR === "function") window.chbRR(); } catch (e) {} }
})(0);
/* PHASE-END */