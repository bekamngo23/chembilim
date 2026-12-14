/* PHASE2-BEGIN */
/* chembilim · Физикалық химия: коллигативтік қасиеттер (V242).
   VIZ.co_t — қату/қайнау температурасының ығысуы; VIZ.co_os — осмос және жасуша; VIZ.co_m — криоскопиямен молярлық масса табу.
   K_f, K_b, Вант-Гофф коэффициенттері (0,050 моль/кг), дене сұйықтығының осмостық қысымы — OpenStax «Chemistry 2e» 11.4. ph-* стильдері vendor/phase.js-те. */
(function boot(n) {
  if (window.CHB_PHASE2) return;
  if (typeof CRS === "undefined" || !CRS.phys || typeof VIZ === "undefined" || !CRS.phys.L.some(function (l) { return l.id === "f9"; })) { if ((n || 0) < 400) setTimeout(function () { boot((n || 0) + 1); }, 50); return; }
  window.CHB_PHASE2 = 1;
  function c(v, d) { var s = v.toFixed(d); if (+s === 0) s = s.replace("-", ""); return s.replace(".", ",").replace(/^-/, "−"); }
  var R = .08206, KF = 1.86, KB = .512;

  /* ---------------- 1. Қату және қайнау температурасы ---------------- */
  var SO = { suc: ["Сахароза", "C₁₂H₂₂O₁₁", 1, 1, "ыдырамайды", ["m"]], mgso: ["MgSO₄", "MgSO₄", 2, 1.3, "Mg²⁺ + SO₄²⁻", ["p", "n"]], nacl: ["NaCl", "NaCl", 2, 1.9, "Na⁺ + Cl⁻", ["p", "n"]], mgcl: ["MgCl₂", "MgCl₂", 3, 2.7, "Mg²⁺ + 2Cl⁻", ["p", "n", "n"]], fecl: ["FeCl₃", "FeCl₃", 4, 3.4, "Fe³⁺ + 3Cl⁻", ["p", "n", "n", "n"]] };
  VIZ.co_t = function (el) {
    var id = "nacl", m = .2, W = 400, H = 300, X0 = 52, X1 = 388, Y0 = 34, Y1 = 258;
    el.innerHTML = '<div class="ph co"><div class="ph-seg" role="group" aria-label="Еріген зат">' + Object.keys(SO).map(function (k) { return '<button type="button" data-s="' + k + '">' + SO[k][0] + "</button>"; }).join("") + '</div><div class="ph-two"><div><svg class="ph-svg" viewBox="0 0 ' + W + " " + H + '" role="img" aria-label="Судағы ерітіндінің қату температурасы мен моляльдік концентрация"></svg><div class="ph-ctl co-1"><label>Моляльдік концентрация: <output></output><input type="range" aria-label="Моляльдік концентрация, моль/кг" min="0" max="0.5" step="0.01"></label></div></div>' +
      '<div class="ph-side"><svg class="co-b" viewBox="0 0 240 150" aria-hidden="true"></svg><p class="ph-ex"></p><dl class="ph-dl"></dl></div></div><p class="ph-cap">Тұтас сызық — өлшенген i, үзік сызық — толық диссоциация болса. Өлшенген i мәндері 0,050 моль/кг ерітіндіге тән, мұнда барлық концентрация үшін тұрақты деп алынды.</p></div>';
    var $ = function (q) { return el.querySelector(q); }, inp = $("input");
    function show() {
      var S = SO[id], sx = function (v) { return X0 + v / .5 * (X1 - X0); }, sy = function (t) { return Y0 - t / 4 * (Y1 - Y0); }, s = "", k;
      [].forEach.call(el.querySelectorAll("[data-s]"), function (b) { b.setAttribute("aria-pressed", String(b.getAttribute("data-s") === id)); });
      inp.value = m; $("output").textContent = c(m, 2) + " моль/кг";
      [0, -1, -2, -3, -4].forEach(function (t) { s += '<path class="ph-gr" d="M' + X0 + " " + sy(t) + "H" + X1 + '"/><text class="ph-n e" x="' + (X0 - 8) + '" y="' + (sy(t) + 4) + '">' + String(t).replace("-", "−") + "</text>"; });
      [0, .1, .2, .3, .4, .5].forEach(function (v) { s += '<path class="ph-tk1" d="M' + sx(v) + " " + Y1 + 'v5"/><text class="ph-n" x="' + Math.min(sx(v), X1 - 8) + '" y="' + (Y1 + 19) + '">' + c(v, v ? 1 : 0) + "</text>"; });
      for (k in SO) if (k !== id) s += '<path class="co-o" d="M' + sx(0) + " " + sy(0) + "L" + sx(.5) + " " + sy(-SO[k][3] * KF * .5) + '"/>';
      s += '<path class="ph-lv" d="M' + sx(0) + " " + sy(0) + "L" + sx(.5) + " " + sy(-S[2] * KF * .5) + '"/><path class="ph-ln" d="M' + sx(0) + " " + sy(0) + "L" + sx(.5) + " " + sy(-S[3] * KF * .5) + '"/><path class="ph-ax" d="M' + X0 + " " + (Y0 - 10) + "V" + Y1 + "H" + X1 + '"/><text class="ph-n l" x="' + X0 + '" y="' + (Y0 - 17) + '">Қату температурасы, °C</text><text class="ph-n" x="' + (X0 + X1) / 2 + '" y="' + (Y1 + 37) + '">моль зат / 1 кг су</text>';
      s += '<circle class="ph-d aa-d" cx="' + sx(m) + '" cy="' + sy(-S[3] * KF * m) + '" r="8"/>'; $(".ph-svg").innerHTML = s;
      /* бөлшек схемасы: 6 формулалық бірлік = 0,5 моль/кг */
      var N = Math.round(m * 12), b = '<rect class="ph-bx" x="3" y="3" width="234" height="144" rx="8"/>', j = 0, u, v;
      for (u = 0; u < N; u++) for (v = 0; v < S[5].length; v++) { var q = (j * 11 + 3) % 24; b += '<circle class="co-' + S[5][v] + '" cx="' + (26 + q % 6 * 38 + (Math.floor(q / 6) % 2) * 8) + '" cy="' + (26 + Math.floor(q / 6) * 33) + '" r="' + (S[5][v] === "m" ? 13 : S[5][v] === "p" ? 8 : 10) + '"/>'; j++; }
      $(".co-b").innerHTML = b; $(".ph-ex").innerHTML = "<b>" + S[1] + "</b>: " + (S[2] > 1 ? S[4] : "суда молекула күйінде қалады, " + S[4]) + ".";
      $(".ph-dl").innerHTML = "<dt>i: толық ыдыраса / өлшенген</dt><dd>" + S[2] + " / " + c(S[3], 1) + "</dd><dt>Қату температурасы</dt><dd>" + c(-S[3] * KF * m, 2) + " °C</dd><dt>Қайнау температурасы</dt><dd>" + c(100 + S[3] * KB * m, 2) + " °C</dd>";
    }
    inp.oninput = function () { m = +this.value; show(); };
    el.addEventListener("click", function (ev) { var b = ev.target.closest("[data-s]"); if (b) { id = b.getAttribute("data-s"); show(); } });
    show();
  };

  /* ---------------- 2. Осмос және жасуша ---------------- */
  var PIN = 7.7, TB = 310.15, MN = 58.44, IN = 1.9; /* 7,7 атм — OpenStax; 37 °C */
  function piN(g) { return IN * g / MN * R * TB; }
  window.CHB_COL = { SO: SO, piN: piN };
  VIZ.co_os = function (el) {
    var g = 9, cur = 1, raf = 0;
    el.innerHTML = '<div class="ph co"><div class="ph-two"><div><svg class="co-c" viewBox="0 0 400 240" role="img" aria-label="NaCl ерітіндісіндегі эритроцит"></svg><div class="ph-ctl co-1"><label>NaCl концентрациясы: <output></output><input type="range" aria-label="NaCl концентрациясы, г/л" min="0" max="30" step="0.5"></label></div></div><div class="ph-side"><p class="ph-now" aria-live="polite"></p><p class="ph-ex"></p><dl class="ph-dl"></dl><div class="ph-bt"><button type="button" class="btn" data-g="0">Таза су</button><button type="button" class="btn" data-g="9">9 г/л (0,9 %)</button><button type="button" class="btn" data-g="25">25 г/л</button></div></div></div><p class="ph-cap">Есепте i(NaCl) = 1,9, температура 37 °C. Жасушаның өлшемі мен пішіні схемалық.</p></div>';
    var $ = function (q) { return el.querySelector(q); }, inp = $("input");
    function goal() { return Math.max(.62, Math.min(1.3, Math.pow(PIN / Math.max(piN(g), 2.2), .45))); }
    function cell(k) {
      var s = '<rect class="co-w" x="4" y="4" width="392" height="232" rx="10"/>', i, j, d = "", r = 62 * k, n = Math.round(g * 1.6), z = piN(g) / PIN, dir = z < .93 ? 1 : z > 1.07 ? -1 : 0;
      for (i = 0, j = 0; i < n && j < 400; j++) { var x = 14 + (j * .7549 % 1) * 372, y = 14 + (j * .5698 % 1) * 212; if (Math.hypot(x - 200, y - 120) < 100) continue; s += '<circle class="co-' + (i % 2 ? "n" : "p") + '" cx="' + x.toFixed(1) + '" cy="' + y.toFixed(1) + '" r="4.5"/>'; i++; }
      var w = Math.max(0, .95 - k) * .55; for (i = 0; i <= 72; i++) { var t = i / 72 * 6.2832, rr = r * (1 + w * Math.sin(t * 9)); d += (i ? "L" : "M") + (200 + Math.cos(t) * rr).toFixed(1) + " " + (120 + Math.sin(t) * rr).toFixed(1); }
      s += '<path class="co-e" d="' + d + 'Z"/>' + (k > .85 && k < 1.2 ? '<ellipse class="co-i" cx="200" cy="120" rx="' + 24 * k + '" ry="' + 24 * k + '"/>' : "");
      if (dir) [0, 90, 180, 270].forEach(function (a) { var A = a * Math.PI / 180, p = dir > 0 ? r + 30 : r + 6, e = dir > 0 ? r + 8 : r + 28, X = Math.cos(A), Y = Math.sin(A), sg = dir > 0 ? -1 : 1; s += '<path class="co-a" d="M' + (200 + X * p) + " " + (120 + Y * p) + "L" + (200 + X * e) + " " + (120 + Y * e) + "M" + (200 + X * (e - sg * 7) - Y * 5) + " " + (120 + Y * (e - sg * 7) + X * 5) + "L" + (200 + X * e) + " " + (120 + Y * e) + "L" + (200 + X * (e - sg * 7) + Y * 5) + " " + (120 + Y * (e - sg * 7) - X * 5) + '"/>'; });
      $(".co-c").innerHTML = s;
    }
    function show() {
      var p = piN(g), z = p / PIN, st = z < .93 ? ["Гипотониялық ерітінді", z < .45 ? "Су жасушаға кіреді, ол ісініп, жарылып кетуі мүмкін (гемолиз)." : "Су жасушаға кіреді, ол ісінеді."] : z > 1.07 ? ["Гипертониялық ерітінді", "Су жасушадан шығады, ол бүрісіп қалады."] : ["Изотониялық ерітінді", "Екі жақтың осмостық қысымы шамалас: жасуша пішінін сақтайды."];
      inp.value = g; $("output").textContent = c(g, 1) + " г/л"; if ($(".ph-now").textContent !== st[0]) $(".ph-now").textContent = st[0]; $(".ph-ex").textContent = st[1];
      $(".ph-dl").innerHTML = "<dt>Сыртта: Π = i·c·R·T</dt><dd>" + c(p, 1) + " атм</dd><dt>Дене сұйықтығында</dt><dd>≈ 7,7 атм</dd>";
      cancelAnimationFrame(raf); if (window.REDUCED || (window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches)) { cur = goal(); cell(cur); } else (function f() { if (!el.isConnected && cur !== 1) return; var t = goal(); cur += (t - cur) * .12; if (Math.abs(t - cur) < .004) cur = t; cell(cur); if (cur !== t) raf = requestAnimationFrame(f); })();
    }
    inp.oninput = function () { g = +this.value; show(); };
    el.addEventListener("click", function (ev) { var b = ev.target.closest("[data-g]"); if (b) { g = +b.getAttribute("data-g"); show(); } });
    show();
  };

  /* ---------------- 3. Криоскопия: белгісіз зат ---------------- */
  var SV = [["бензол", 5.12, 5.5], ["нитробензол", 8.1, 5.67], ["су", 1.86, 0]];
  var UN = [["нафталин", 128.17, [0, 1]], ["бифенил", 154.21, [0, 1]], ["антрацен", 178.23, [0]], ["несепнәр (карбамид)", 60.06, [2]], ["глюкоза", 180.16, [2]], ["сахароза", 342.30, [2]]];
  VIZ.co_m = function (el) {
    var t = null;
    el.innerHTML = '<div class="ph co"><h4>Белгісіз затты тап</h4><p class="co-q"></p><div class="co-f"><label>M, г/моль <input type="text" inputmode="decimal" autocomplete="off"></label><button type="button" class="btn" data-x="c">Тексеру</button><button type="button" class="btn" data-x="h">Шешуін көру</button><button type="button" class="btn" data-x="n">Жаңа есеп</button></div><div class="ph-msg" aria-live="polite"></div></div>';
    var $ = function (q) { return el.querySelector(q); }, msg = $(".ph-msg");
    function neu() { var old = t, k = 0; do { t = old; mk(); } while (Math.abs(t.M / t.u[1] - 1) > .008 && ++k < 200); /* ΔT 0,01 °C-қа дөңгелектенеді: M ауытқымайтын сандар ғана алынады */ ask(); }
    function mk() {
      var u; do { u = UN[Math.floor(Math.random() * UN.length)]; } while (t && t.u === u);
      var s = SV[u[2][Math.floor(Math.random() * u[2].length)]], ms = [50, 80, 100, 200][Math.floor(Math.random() * 4)], mol = .1 + Math.floor(Math.random() * 5) * .05, g = Math.round(mol * ms / 1000 * u[1] * 100) / 100, dT = Math.round(s[1] * g / u[1] / (ms / 1000) * 100) / 100;
      t = { u: u, s: s, ms: ms, g: g, dT: dT, M: s[1] * g / dT / (ms / 1000) };
    }
    function ask() {
      var u = t.u, s = t.s, ms = t.ms, g = t.g, dT = t.dT;
      $(".co-q").innerHTML = c(ms, 0) + " г " + (s[0] === "су" ? "суда" : s[0] + "да") + " " + c(g, 2) + " г электролит емес зат ерітілді. Ерітіндінің қату температурасы " + c(dT, 2) + " °C-қа төмендеді. K<sub>f</sub>(" + s[0] + ") = " + c(s[1], 2) + " °C·кг/моль. Заттың молярлық массасы қандай?";
      $("input").value = ""; msg.className = "ph-msg"; msg.innerHTML = "<p>Бүтін санға дейін дөңгелектесеңіз жеткілікті.</p>";
    }
    function sol() { var mo = t.dT / t.s[1]; return "m = ΔT / K<sub>f</sub> = " + c(t.dT, 2) + " / " + c(t.s[1], 2) + " = " + c(mo, 4) + " моль/кг. n = " + c(mo, 4) + " · " + c(t.ms / 1000, 3) + " кг = " + c(mo * t.ms / 1000, 5) + " моль. M = " + c(t.g, 2) + " / " + c(mo * t.ms / 1000, 5) + " ≈ <b>" + c(t.M, 0) + " г/моль</b>. Бұл " + t.u[0] + " болуы мүмкін (M = " + c(t.u[1], 2) + ")."; }
    function chk() {
      var v = parseFloat($("input").value.replace(",", ".")); if (!(v > 0)) { msg.className = "ph-msg no"; msg.innerHTML = "<p>Оң сан енгізіңіз.</p>"; return; }
      var ok = Math.abs(v / t.M - 1) < .02, why = "Қайта тексеріп көріңіз: алдымен m = ΔT / K<sub>f</sub>, содан кейін n = m · еріткіш массасы (кг).";
      if (Math.abs(v / (t.M / 1000) - 1) < .03 || Math.abs(v / (t.M * 1000) - 1) < .03) why = "Еріткіштің массасын килограммен алу керек.";
      else if (Math.abs(v / (t.g / (t.dT / t.s[1])) - 1) < .03) why = "Бұл — 1 кг еріткішке шаққандағы емес, толық есептелмеген мән: n = m · еріткіш массасы (кг).";
      msg.className = "ph-msg " + (ok ? "ok" : "no"); msg.innerHTML = "<p>" + (ok ? "<b>Дұрыс.</b> " + sol() : "<b>Олай емес.</b> " + why) + "</p>";
    }
    el.addEventListener("click", function (ev) { var b = ev.target.closest("[data-x]"); if (!b) return; var x = b.getAttribute("data-x"); if (x === "n") neu(); else if (x === "c") chk(); else { msg.className = "ph-msg"; msg.innerHTML = "<p>" + sol() + "</p>"; } });
    $("input").addEventListener("keydown", function (ev) { if (ev.key === "Enter") chk(); });
    el._t = function () { return t; }; neu();
  };

  var DK = "--co-p:#ff9b9b;--co-n:#9dbcff;--co-m:#e5cb5a;--co-w:#1c3038;--co-e:#a03a3a;--co-i:#7d2b2b", stl = document.createElement("style");
  stl.textContent = ".co{--co-p:#c2410c;--co-n:#1d4ed8;--co-m:#b08a00;--co-w:#e4f0f3;--co-e:#d9605a;--co-i:#c04a45}:root[data-theme=dark] .co{" + DK + "}@media (prefers-color-scheme:dark){:root:not([data-theme=light]) .co{" + DK + "}}" +
    ".co{margin-bottom:28px}.co h4{margin-top:0}.co .co-1{grid-template-columns:1fr}.co-o{stroke:var(--line2,#c5ced4);stroke-width:1.5;fill:none}.co-b,.co-c{display:block;width:100%;margin:0 auto}.co-b{max-width:280px}.co-c{max-width:560px}.co-p{fill:var(--co-p)}.co-n{fill:var(--co-n)}.co-m{fill:var(--co-m)}.co-w{fill:var(--co-w)}.co-e{fill:var(--co-e)}.co-i{fill:var(--co-i)}.co-a{fill:none;stroke:var(--ink,#1a2a33);stroke-width:2.6;stroke-linecap:round;stroke-linejoin:round}.co .aa-d{fill:var(--pa,#0f766e)}" +
    ".co-q{margin:4px 0 12px}.co-f{display:flex;flex-wrap:wrap;gap:8px;align-items:end}.co-f label{font-size:14px}.co-f input{display:block;width:130px;min-height:44px;margin-top:2px;padding:6px 10px;border:1px solid var(--line2,#c5ced4);border-radius:8px;background:var(--surface,#fff);color:inherit;font:inherit}.co-f input:focus-visible{outline:2px solid var(--pa,#0f766e);outline-offset:1px}";
  document.head.appendChild(stl);

  function H(x) { return { t: "h", x: x }; } function P(x) { return { t: "p", x: x }; } function UL(x) { return { t: "ul", x: x }; } function EQ(x, c) { return { t: "eq", x: x, c: c }; } function TBL(h, r) { return { t: "tbl", h: h, r: r }; } function V(id) { return { t: "viz", id: id }; }
  var LES = { id: "f10", t: "Ерітінділердің коллигативтік қасиеттері",
    lead: "Суға тұз салсақ, ол төменірек температурада қатады, жоғарырақ температурада қайнайды. Мұндай қасиеттер еріген заттың табиғатына емес, **бөлшектерінің санына** тәуелді. Оларды **коллигативтік қасиеттер** дейді.",
    key: ["Моляльдік концентрация", "Криоскопия", "Эбулиоскопия", "Вант-Гофф коэффициенті", "Осмос", "Осмостық қысым"],
    body: [
      H("Неге еріген зат температураны ығыстырады?"),
      P("Ұшпайтын зат еріген кезде еріткіштің мольдік үлесі азаяды. Рауль заңы бойынша оның бу қысымы да төмендейді. Сондықтан бу қысымын 1 атм-ге жеткізу үшін ерітіндіні **қаттырақ қыздыру** керек, ал қатуы үшін **көбірек суыту** керек."),
      EQ("ΔT_{қайнау} = i·K_{b}·m;   ΔT_{қату} = i·K_{f}·m", "m — моляльдік концентрация (моль/кг еріткіш), K_{b}, K_{f} — еріткіштің тұрақтылары"),
      TBL(["Еріткіш", "Қайнау, °C", "K_{b}, °C·кг/моль", "Қату, °C", "K_{f}, °C·кг/моль"], [["Су", "100,0", "0,512", "0,0", "1,86"], ["Сірке қышқылы", "118,1", "3,07", "16,6", "3,9"], ["Бензол", "80,1", "2,53", "5,5", "5,12"], ["Хлороформ", "61,26", "3,63", "−63,5", "4,68"], ["Нитробензол", "210,9", "5,24", "5,67", "8,1"]]),
      H("Вант-Гофф коэффициенті"),
      P("Электролит иондарға ыдырайды, сондықтан бөлшектер саны артады. **i** — бір формулалық бірліктен шығатын бөлшектердің орташа саны. Иондардың бір бөлігі жұп түзетіндіктен, өлшенген i толық диссоциациядағыдан аз болады."),
      V("co_t"),
      H("Молярлық массаны анықтау"),
      { t: "ex", x: "Мысал: 100 г бензолда 2,56 г белгісіз зат ерітілді. Қату температурасы 1,02 °C-қа төмендеді. M қандай?", b: "m = 1,02 / 5,12 = 0,199 моль/кг. n = 0,199 · 0,100 = 0,0199 моль. M = 2,56 / 0,0199 ≈ **128 г/моль** (нафталинге сәйкес келеді)." },
      V("co_m"),
      H("Осмос"),
      P("**Осмос** — еріткіштің жартылай өткізгіш мембрана арқылы концентрациясы аз жақтан көп жаққа өтуі. Осы ағынды тоқтататын қысым **осмостық қысым** деп аталады."),
      EQ("Π = i·c·R·T", "c — молярлық концентрация (моль/л), R = 0,08206 л·атм/(моль·К)"),
      V("co_os"),
      UL(["**Изотониялық** ерітіндінің осмостық қысымы жасушанікіндей. Көктамырға құятын ерітінді осындай болуы керек.", "**Гипотониялық** ерітіндіде су жасушаға кіреді.", "**Гипертониялық** ерітіндіде су жасушадан шығады."]),
      { t: "life", x: "Қыста жолға тұз себеді: ерітінді 0 °C-тан төмен температурада қатады. Теңіз суын тұщыландыруда **кері осмос** қолданылады: осмостық қысымнан жоғары қысым беріп, таза суды мембранадан өткізеді." },
      { t: "err", x: "Моляльдік пен молярлық концентрацияны шатастыру. ΔT формуласында моль саны **1 кг еріткішке** шағылады, 1 л ерітіндіге емес." },
      { t: "note", x: "Тұрақтылар, i мәндері және дене сұйықтығының осмостық қысымы (≈ 7,7 атм): OpenStax «Chemistry 2e», 11.4-бөлім." }
    ],
    check: [
      ["Коллигативтік қасиеттер неге тәуелді?", "Еріген бөлшектердің санына", "Еріген заттың түсіне", "Еріген заттың химиялық белсенділігіне", "Ыдыстың көлеміне", "Бөлшек қандай екені маңызды емес, қанша екені маңызды."],
      ["0,50 моль/кг сахароза ерітіндісінің қату температурасы (K_{f} = 1,86):", "−0,93 °C", "−1,86 °C", "0,93 °C", "−3,72 °C", "i = 1: ΔT = 1,86 · 0,50 = 0,93 °C."],
      ["Моляльдігі бірдей қай ерітінді ең төмен температурада қатады?", "MgCl₂", "NaCl", "Сахароза", "MgSO₄", "Өлшенген i ең үлкені — 2,7."],
      ["Эритроцитті таза суға салса, не болады?", "Су ішіне кіріп, жасуша ісінеді", "Су сыртқа шығып, бүріседі", "Өзгермейді", "Ішінен тұз бөлініп шығып, қатады", "Таза судың осмостық қысымы нөл: су жасушаға қарай өтеді."],
      ["NaCl үшін өлшенген i неге 2-ден сәл аз?", "Иондардың бір бөлігі жұп түзеді", "NaCl мүлде ыдырамайды", "Су буланып кетеді", "Na⁺ тұнбаға түседі", "Қарама-қарсы иондар бір-бірін тартады, сондықтан тиімді бөлшек саны азаяды."]
    ] };
  var PL = CRS.phys.L, a = -1; if (!PL.some(function (l) { return l.id === "f10"; })) { PL.forEach(function (q, i) { if (q.id === "f9") a = i; }); PL.splice(a + 1, 0, LES); }
  try { if (window.LX) { LX.f10 = LX.f10 || {}; if (!LX.f10.game) LX.f10.game = { type: "sort", t: "Жасушаға не болады?", cats: ["Ісінеді", "Өзгермейді", "Бүріседі"], items: [["Таза су", 0], ["NaCl, 9 г/л", 1], ["NaCl, 25 г/л", 2], ["Гипотониялық ерітінді", 0], ["Гипертониялық ерітінді", 2], ["Изотониялық ерітінді", 1], ["NaCl, 3 г/л", 0]] }; } } catch (e) {}
  (window.CHB_SIMX = window.CHB_SIMX || []).push({ id: "colig", grp: "Фазалық тепе-теңдік", t: "Коллигативтік қасиеттер және осмос", short: "Осмос, криоскопия", d: "Тұз қосып, қату температурасын төмендет. Жасушаны әр ерітіндіге салып көріңіз.", img: "data:image/svg+xml," + encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 180"><rect width="320" height="180" fill="#0c1622"/><circle cx="160" cy="90" r="46" fill="#a03a3a"/><circle cx="160" cy="90" r="18" fill="#7d2b2b"/><g fill="none" stroke="#e8eef3" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"><path d="M60 90h40M90 82l10 8-10 8M260 90h-40M230 82l-10 8 10 8"/></g><g fill="#9dbcff"><circle cx="40" cy="40" r="6"/><circle cx="280" cy="140" r="6"/><circle cx="90" cy="150" r="6"/></g><g fill="#ff9b9b"><circle cx="250" cy="34" r="6"/><circle cx="50" cy="130" r="6"/></g></svg>'), lead: "Еріген бөлшектердің саны нені өзгертеді? Тұз қосып, нәтижесін бақылаңыз.", viz: ["co_t", "co_os", "co_m"], lesson: ["#phys/f10", "Толық сабақ: «Ерітінділердің коллигативтік қасиеттері» →"] });
  if (/^#(phys|sim|chem)\b/.test(location.hash || "")) { try { if (typeof window.chbRR === "function") window.chbRR(); } catch (e) {} }
})(0);
/* PHASE2-END */