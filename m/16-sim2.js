/* SIM2-BEGIN */
/* chembilim · жаңа симуляциялар (V229): гальваникалық элемент құрастыру, тотығу дәрежесі тренажері.
   Стандартты электродтық потенциалдар (25 °C, В) — анықтамалық кестелерден, дөңгелектелген. */
(function boot(n) {
  if (window.CHB_SIMS2) return;
  if (!window.VIZ || !window.PAGES || !PAGES.sim) { if ((n || 0) < 400) setTimeout(function () { boot((n || 0) + 1); }, 50); return; }
  window.CHB_SIMS2 = 1;
  function c(x, d) { return (d == null ? String(x) : x.toFixed(d)).replace(".", ","); }
  function sg(x) { return (x > 0 ? "+" : x < 0 ? "−" : "") + c(Math.abs(x), 2); }
  var SUP = { 1: "⁺", 2: "²⁺", 3: "³⁺" };
  var MET = [
    { s: "Mg", n: 2, e: -2.37, salt: "MgSO₄", col: "#cfd6db", sol: "rgba(220,230,240,.45)" },
    { s: "Al", n: 3, e: -1.66, salt: "Al₂(SO₄)₃", col: "#c8d0d6", sol: "rgba(220,230,240,.45)" },
    { s: "Zn", n: 2, e: -0.76, salt: "ZnSO₄", col: "#9aa7b0", sol: "rgba(220,230,240,.45)" },
    { s: "Fe", n: 2, e: -0.44, salt: "FeSO₄", col: "#6d757b", sol: "rgba(170,210,170,.45)" },
    { s: "Ni", n: 2, e: -0.26, salt: "NiSO₄", col: "#a6a28f", sol: "rgba(120,200,140,.5)" },
    { s: "Sn", n: 2, e: -0.14, salt: "SnCl₂", col: "#b9bec2", sol: "rgba(220,230,240,.45)" },
    { s: "Pb", n: 2, e: -0.13, salt: "Pb(NO₃)₂", col: "#6f7a84", sol: "rgba(220,230,240,.45)" },
    { s: "Cu", n: 2, e: 0.34, salt: "CuSO₄", col: "#c47a45", sol: "rgba(70,140,230,.45)" },
    { s: "Ag", n: 1, e: 0.80, salt: "AgNO₃", col: "#d9dde0", sol: "rgba(220,230,240,.45)" },
    { s: "Au", n: 3, e: 1.50, salt: "AuCl₃", col: "#d9b44a", sol: "rgba(240,215,120,.4)" }
  ];
  function gcd(a, b) { return b ? gcd(b, a % b) : a; }
  function k(x) { return x === 1 ? "" : String(x); }

  /* ---------------- Гальваникалық элемент ---------------- */
  VIZ.galv = function (el) {
    var L = 2, Rr = 7, on = false, t = 0, raf = 0;
    el.innerHTML = '<section class="tool gv"><h3>Гальваникалық элементті құрастыр</h3><p class="intro">Екі металды таңдаңыз да, сымды қосыңыз. Қай металл анод болатынын, электрондар қай жаққа ағатынын және кернеуді көресіз.</p>' +
      '<div class="gv-pk"><div><small>Сол жақ электрод</small><div class="gv-row" data-side="L">' + MET.map(function (m, i) { return '<button type="button" data-i="' + i + '">' + m.s + '</button>'; }).join("") + '</div></div>' +
      '<div><small>Оң жақ электрод</small><div class="gv-row" data-side="R">' + MET.map(function (m, i) { return '<button type="button" data-i="' + i + '">' + m.s + '</button>'; }).join("") + '</div></div></div>' +
      '<svg class="gv-svg" viewBox="0 0 360 230" role="img" aria-label="Гальваникалық элемент"></svg>' +
      '<div class="tt-btns"><button type="button" class="btn pri gv-on">Сымды қосу</button></div><div class="gv-out" aria-live="polite"></div></section>';
    var sv = el.querySelector(".gv-svg"), out = el.querySelector(".gv-out"), bt = el.querySelector(".gv-on");
    function cell() { var a = MET[L], b = MET[Rr]; if (a.e === b.e) return null; var an = a.e < b.e ? a : b, ca = an === a ? b : a; return { an: an, ca: ca, anL: an === a, emf: ca.e - an.e }; }
    function draw() {
      var a = MET[L], b = MET[Rr], C = cell(), g = "", run = on && C, wear = run ? Math.min(t / 40, 1) : 0;
      /* стакандар */
      [[70, a], [290, b]].forEach(function (p, i) {
        var x = p[0], m = p[1], isAn = C && ((i === 0) === C.anL), w = 14 + (run ? (isAn ? -6 * wear : 5 * wear) : 0);
        g += '<path d="M' + (x - 52) + ' 112 L' + (x - 48) + ' 214 Q' + x + ' 222 ' + (x + 48) + ' 214 L' + (x + 52) + ' 112" class="gv-gl"/>';
        g += '<path d="M' + (x - 50) + ' 140 L' + (x - 47) + ' 212 Q' + x + ' 219 ' + (x + 47) + ' 212 L' + (x + 50) + ' 140 Z" fill="' + m.sol + '"/>';
        g += '<rect x="' + (x - w / 2) + '" y="70" width="' + w + '" height="126" rx="2" fill="' + m.col + '" stroke="rgba(0,0,0,.25)"/>';
        var lx = i === 0 ? x - 34 : x + 34; g += '<text class="gv-m" x="' + lx + '" y="86">' + m.s + '</text><text class="gv-s" x="' + x + '" y="206">' + m.salt + '</text>';
        if (C) g += '<text class="gv-r ' + (isAn ? "an" : "ca") + '" x="' + lx + '" y="66">' + (isAn ? "Анод (−)" : "Катод (+)") + '</text>';
      });
      /* тұзды көпір */
      g += '<path d="M104 150 L104 104 Q104 92 116 92 L244 92 Q256 92 256 104 L256 150" class="gv-br"/><text class="gv-s" x="180" y="120">тұзды көпір (KNO₃)</text>';
      /* сым және вольтметр */
      g += '<path d="M70 70 L70 22 L158 22 M202 22 L290 22 L290 70" class="gv-w' + (run ? " on" : "") + '"/><circle cx="180" cy="22" r="20" class="gv-vm"/><text class="gv-v" x="180" y="27">' + (run ? c(C.emf, 2) + " В" : "0 В") + '</text>';
      if (run) {
        /* электрондар: анодтан катодқа */
        var path = C.anL ? [[70, 70], [70, 22], [290, 22], [290, 70]] : [[290, 70], [290, 22], [70, 22], [70, 70]], seg = [48, 220, 48], tot = 316;
        for (var j = 0; j < 7; j++) { var d = ((t * 2.2 + j * tot / 7) % tot), si = 0; while (si < 2 && d > seg[si]) { d -= seg[si]; si++; } var p0 = path[si], p1 = path[si + 1], f = d / seg[si], ex = p0[0] + (p1[0] - p0[0]) * f, ey = p0[1] + (p1[1] - p0[1]) * f; if (Math.abs(ex - 180) < 22 && ey < 30) continue; g += '<circle class="gv-e" cx="' + ex.toFixed(1) + '" cy="' + ey.toFixed(1) + '" r="3.4"/>'; }
        g += '<text class="gv-lb" x="180" y="56">e⁻ → ' + (C.anL ? "оңға" : "солға") + '</text>';
        /* көпірдегі иондар: NO₃⁻ анодқа, K⁺ катодқа */
        for (j = 0; j < 4; j++) { var u = ((t * 0.9 + j * 35) % 140) / 140, xa = C.anL ? 236 - 112 * u : 124 + 112 * u, xc = C.anL ? 124 + 112 * u : 236 - 112 * u; g += '<circle class="gv-an" cx="' + xa.toFixed(1) + '" cy="96" r="3"/><circle class="gv-ca" cx="' + xc.toFixed(1) + '" cy="88" r="3"/>'; }
      }
      sv.innerHTML = g;
      [].forEach.call(el.querySelectorAll("[data-side=L] [data-i]"), function (q) { q.setAttribute("aria-pressed", String(+q.getAttribute("data-i") === L)); });
      [].forEach.call(el.querySelectorAll("[data-side=R] [data-i]"), function (q) { q.setAttribute("aria-pressed", String(+q.getAttribute("data-i") === Rr)); });
    }
    function text() {
      var C = cell();
      if (!C) { out.innerHTML = '<p class="gv-no">Екі электрод бірдей: потенциалдар айырмасы 0 В, ток жүрмейді. Әртүрлі металдарды таңдаңыз.</p>'; return; }
      var an = C.an, ca = C.ca, lc = an.n * ca.n / gcd(an.n, ca.n), ka = lc / an.n, kc = lc / ca.n;
      out.innerHTML = '<div class="gv-sch">' + an.s + ' | ' + an.s + SUP[an.n] + ' ‖ ' + ca.s + SUP[ca.n] + ' | ' + ca.s + '</div>' +
        '<dl><dt>Анод (−), тотығу</dt><dd>' + an.s + ' − ' + k(an.n) + 'e⁻ → ' + an.s + SUP[an.n] + ' &nbsp; <small>E° = ' + sg(an.e) + ' В</small></dd>' +
        '<dt>Катод (+), тотықсыздану</dt><dd>' + ca.s + SUP[ca.n] + ' + ' + k(ca.n) + 'e⁻ → ' + ca.s + ' &nbsp; <small>E° = ' + sg(ca.e) + ' В</small></dd>' +
        '<dt>Жалпы реакция</dt><dd>' + k(ka) + an.s + ' + ' + k(kc) + ca.s + SUP[ca.n] + ' → ' + k(ka) + an.s + SUP[an.n] + ' + ' + k(kc) + ca.s + '</dd>' +
        '<dt>ЭҚК</dt><dd><b>E = E°(катод) − E°(анод) = ' + sg(ca.e) + ' − (' + sg(an.e) + ') = ' + c(C.emf, 2) + ' В</b></dd></dl>' +
        '<p class="gv-n">Потенциалы кішірек (белсендірек) металл — анод: ол ериді. Электрондар сыртқы сым арқылы анодтан катодқа ағады, ал тұзды көпірдегі иондар ерітінділерді бейтарап ұстайды (NO₃⁻ анодқа, K⁺ катодқа).</p>';
    }
    function tick() { if (!document.body.contains(el)) return; t += 1; draw(); raf = requestAnimationFrame(tick); }
    function stop() { on = false; t = 0; cancelAnimationFrame(raf); bt.textContent = "Сымды қосу"; draw(); }
    el.querySelector(".gv-pk").addEventListener("click", function (ev) { var q = ev.target.closest("[data-i]"); if (!q) return; var sd = q.parentNode.getAttribute("data-side"); if (sd === "L") L = +q.getAttribute("data-i"); else Rr = +q.getAttribute("data-i"); stop(); text(); });
    bt.onclick = function () { if (on) { stop(); return; } if (!cell()) { text(); return; } on = true; bt.textContent = "Сымды ажырату"; if (window.REDUCED) { t = 30; draw(); } else tick(); try { if (window.sfx) sfx("tick"); } catch (e) {} };
    draw(); text();
  };

  /* ---------------- Тотығу дәрежесі тренажері ---------------- */
  /* [көрсетілетін формула, заряд, [[элемент, саны, дәреже], ...], ізделетін элемент индексі, ескерту] */
  var OX = [
    ["H₂SO₄", 0, [["H", 2, 1], ["S", 1, 6], ["O", 4, -2]], 1],
    ["KMnO₄", 0, [["K", 1, 1], ["Mn", 1, 7], ["O", 4, -2]], 1],
    ["K₂Cr₂O₇", 0, [["K", 2, 1], ["Cr", 2, 6], ["O", 7, -2]], 1],
    ["HNO₃", 0, [["H", 1, 1], ["N", 1, 5], ["O", 3, -2]], 1],
    ["NH₃", 0, [["N", 1, -3], ["H", 3, 1]], 0],
    ["NO₂", 0, [["N", 1, 4], ["O", 2, -2]], 0],
    ["Fe₂O₃", 0, [["Fe", 2, 3], ["O", 3, -2]], 0],
    ["CH₄", 0, [["C", 1, -4], ["H", 4, 1]], 0],
    ["CO₂", 0, [["C", 1, 4], ["O", 2, -2]], 0],
    ["HClO₄", 0, [["H", 1, 1], ["Cl", 1, 7], ["O", 4, -2]], 1],
    ["HClO", 0, [["H", 1, 1], ["Cl", 1, 1], ["O", 1, -2]], 1],
    ["H₃PO₄", 0, [["H", 3, 1], ["P", 1, 5], ["O", 4, -2]], 1],
    ["SO₄²⁻", -2, [["S", 1, 6], ["O", 4, -2]], 0],
    ["NH₄⁺", 1, [["N", 1, -3], ["H", 4, 1]], 0],
    ["Cr₂O₇²⁻", -2, [["Cr", 2, 6], ["O", 7, -2]], 0],
    ["MnO₄⁻", -1, [["Mn", 1, 7], ["O", 4, -2]], 0],
    ["H₂O₂", 0, [["H", 2, 1], ["O", 2, -1]], 1, "Пероксидтерде оттектің тотығу дәрежесі −1 (ерекше жағдай)."],
    ["NaH", 0, [["Na", 1, 1], ["H", 1, -1]], 1, "Металл гидридтерінде сутектің тотығу дәрежесі −1."],
    ["OF₂", 0, [["O", 1, 2], ["F", 2, -1]], 0, "Фтор әрқашан −1, сондықтан мұнда оттек оң: +2."],
    ["CH₃OH", 0, [["C", 1, -2], ["H", 4, 1], ["O", 1, -2]], 0],
    ["Cl₂", 0, [["Cl", 2, 0]], 0, "Жай заттағы элементтің тотығу дәрежесі 0."],
    ["Na₂SO₃", 0, [["Na", 2, 1], ["S", 1, 4], ["O", 3, -2]], 1],
    ["FeCl₃", 0, [["Fe", 1, 3], ["Cl", 3, -1]], 0],
    ["CaH₂", 0, [["Ca", 1, 2], ["H", 2, -1]], 1, "Металл гидридтерінде сутектің тотығу дәрежесі −1."]
  ];
  function os(v) { return v > 0 ? "+" + v : v < 0 ? "−" + (-v) : "0"; }
  VIZ.oxst = function (el) {
    var order = [], qi = 0, sc = 0, tot = 0, done = false;
    function shuffle() { order = OX.map(function (_, i) { return i; }); for (var i = order.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)), x = order[i]; order[i] = order[j]; order[j] = x; } qi = 0; }
    shuffle();
    el.innerHTML = '<section class="tool ox"><h3>Тотығу дәрежесін тап</h3><p class="intro">Белгіленген элементтің тотығу дәрежесін таңдаңыз. Қателессеңіз, есептің жолы көрсетіледі.</p>' +
      '<details class="ox-rl"><summary>Ережелер</summary><ul><li>Жай заттарда — 0.</li><li>F әрқашан −1.</li><li>O әдетте −2 (пероксидте −1, OF₂-де +2).</li><li>H әдетте +1 (металл гидридтерінде −1).</li><li>IA топ металдары +1, IIA топ +2, Al +3.</li><li>Барлық атомның тотығу дәрежелерінің қосындысы бөлшектің зарядына тең (молекулада 0).</li></ul></details>' +
      '<div class="ox-q"></div><div class="ox-b" role="group" aria-label="Жауап нұсқалары">' + [-4, -3, -2, -1, 0, 1, 2, 3, 4, 5, 6, 7].map(function (v) { return '<button type="button" data-v="' + v + '">' + os(v) + '</button>'; }).join("") + '</div>' +
      '<div class="ox-o" aria-live="polite"></div><div class="tt-btns"><span class="ox-sc"></span><button type="button" class="btn pri ox-nx">Келесі →</button></div></section>';
    var q = el.querySelector(".ox-q"), o = el.querySelector(".ox-o"), scE = el.querySelector(".ox-sc");
    function cur() { return OX[order[qi % order.length]]; }
    function show() {
      var X = cur(), tg = X[2][X[3]][0]; done = false; o.innerHTML = "";
      q.innerHTML = '<div class="ox-f">' + X[0] + '</div><p>Элемент: <b class="ox-t">' + tg + '</b> — тотығу дәрежесі қандай?</p>';
      [].forEach.call(el.querySelectorAll("[data-v]"), function (b) { b.disabled = false; b.className = ""; });
      scE.textContent = tot ? "Дұрыс: " + sc + " / " + tot : "";
    }
    function solve(X) {
      var tg = X[2][X[3]], s = 0, parts = [];
      X[2].forEach(function (a, i) { if (i === X[3]) return; s += a[1] * a[2]; parts.push(a[0] + ": " + os(a[2]) + " × " + a[1] + " = " + os(a[1] * a[2])); });
      var eq = (tg[1] > 1 ? tg[1] + "x" : "x") + (s ? (s > 0 ? " + " + s : " − " + (-s)) : "") + " = " + (X[1] < 0 ? "−" + (-X[1]) : X[1]);
      return (parts.length ? parts.join("; ") + ".<br>" : "") + "Қосынды заряд: " + eq + " ⇒ x = <b>" + os(tg[2]) + "</b>" + (X[4] ? '<br><i>' + X[4] + '</i>' : "");
    }
    el.querySelector(".ox-b").addEventListener("click", function (ev) {
      var b = ev.target.closest("[data-v]"); if (!b || done) return; done = true; tot++;
      var X = cur(), ans = X[2][X[3]][2], v = +b.getAttribute("data-v"), ok = v === ans; if (ok) sc++;
      [].forEach.call(el.querySelectorAll("[data-v]"), function (x) { x.disabled = true; if (+x.getAttribute("data-v") === ans) x.className = "ok"; else if (x === b) x.className = "no"; });
      o.innerHTML = '<p class="' + (ok ? "ox-ok" : "ox-no") + '">' + (ok ? "✓ Дұрыс!" : "✕ Дұрыс жауап: " + os(ans)) + '</p><p>' + solve(X) + '</p>';
      scE.textContent = "Дұрыс: " + sc + " / " + tot; try { if (window.sfx) sfx(ok ? "ding" : "thud"); } catch (e) {}
    });
    el.querySelector(".ox-nx").onclick = function () { qi++; if (qi >= order.length) shuffle(); show(); };
    show();
  };

  var css = '.gv-pk{display:grid;gap:8px;margin:4px 0 8px}@media (min-width:700px){.gv-pk{grid-template-columns:1fr 1fr}}.gv-pk small{display:block;font-size:12px;font-weight:600;color:var(--ink3,#6b7b85);margin-bottom:4px}.gv-row,.ox-b{display:flex;flex-wrap:wrap;gap:6px}' +
    '.gv-row button,.ox-b button{min-height:40px;min-width:44px;padding:0 10px;border:1px solid var(--line,#dfe4e7);border-radius:10px;background:var(--surface,#fff);color:inherit;font:inherit;font-weight:600;cursor:pointer}.gv-row [aria-pressed=true]{background:var(--pa,#0f766e);color:#fff;border-color:transparent}' +
    '.gv-svg{display:block;width:100%;max-width:560px;margin:0 auto;height:auto}.gv-gl{fill:none;stroke:var(--ink3,#8a979f);stroke-width:2}.gv-br{fill:none;stroke:rgba(200,200,200,.75);stroke-width:12;stroke-linecap:round}:root[data-theme=dark] .gv-br{stroke:rgba(140,150,160,.55)}' +
    '.gv-w{fill:none;stroke:var(--ink2,#4b5b64);stroke-width:2.5}.gv-w.on{stroke:#d9480f}.gv-vm{fill:var(--surface,#fff);stroke:var(--ink2,#4b5b64);stroke-width:2}.gv-v{font:700 11px system-ui;text-anchor:middle;fill:var(--ink,#1a2a33)}' +
    '.gv-m{font:700 15px system-ui;text-anchor:middle;fill:var(--ink,#1a2a33)}.gv-s{font:600 10.5px system-ui;text-anchor:middle;fill:var(--ink2,#4b5b64)}.gv-r{font:700 11.5px system-ui;text-anchor:middle}.gv-r.an{fill:#c2410c}.gv-r.ca{fill:#0f766e}:root[data-theme=dark] .gv-r.an{fill:#ff9a76}:root[data-theme=dark] .gv-r.ca{fill:#5fd4bd}' +
    '.gv-e{fill:#2563eb}.gv-an{fill:#c2410c}.gv-ca{fill:#7c3aed}.gv-lb{font:600 11px system-ui;text-anchor:middle;fill:#2563eb}' +
    '.gv-out dl{display:grid;grid-template-columns:auto 1fr;gap:6px 14px;margin:8px 0}.gv-out dt{color:var(--ink3,#6b7b85);font-size:13.5px}.gv-out dd{margin:0}.gv-sch{font:700 18px system-ui;margin:8px 0;color:var(--pa,#0f766e)}.gv-n{font-size:14px;color:var(--ink2,#4b5b64)}.gv-no{font-weight:600;color:#b4441c}@media (max-width:560px){.gv-out dl{grid-template-columns:1fr}.gv-out dt{margin-top:4px}}' +
    '.ox-rl{margin:4px 0 10px}.ox-rl summary{cursor:pointer;font-weight:600}.ox-rl ul{margin:6px 0 0;padding-left:20px}.ox-f{font:700 30px system-ui;margin:6px 0 2px}.ox-t{color:var(--pa,#0f766e);font-size:18px}.ox-b button.ok{background:#0f766e;color:#fff;border-color:transparent}.ox-b button.no{background:#b4441c;color:#fff;border-color:transparent}.ox-b button:disabled{cursor:default}' +
    '.ox-o{min-height:3.5em;margin:10px 0}.ox-ok{color:var(--pa,#0f766e);font-weight:700;margin:0 0 4px}.ox-no{color:#b4441c;font-weight:700;margin:0 0 4px}:root[data-theme=dark] .ox-no{color:#ff9a76}.ox-sc{margin-right:auto;font-weight:600;align-self:center}';
  var stl = document.createElement("style"); stl.textContent = css; document.head.appendChild(stl);

  function svg(b) { return "data:image/svg+xml;utf8," + encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 180"><rect width="320" height="180" fill="#0c1622"/>' + b + '</svg>'); }
  var G1 = svg('<path d="M40 70 L44 160 Q90 168 136 160 L140 70" fill="none" stroke="#8aa0b0" stroke-width="3"/><path d="M180 70 L184 160 Q230 168 276 160 L280 70" fill="none" stroke="#8aa0b0" stroke-width="3"/><rect x="40" y="100" width="100" height="58" fill="#9aa7b0" opacity=".25"/><rect x="180" y="100" width="100" height="58" fill="#4f8ce6" opacity=".4"/><rect x="83" y="50" width="14" height="100" fill="#9aa7b0"/><rect x="223" y="50" width="14" height="100" fill="#c47a45"/><path d="M90 50 V22 H230 V50" fill="none" stroke="#ff7a3d" stroke-width="3"/><circle cx="160" cy="22" r="15" fill="#0c1622" stroke="#e8f1f8" stroke-width="2"/><text x="160" y="27" font-family="system-ui" font-size="12" font-weight="700" fill="#e8f1f8" text-anchor="middle">V</text><path d="M120 100 V80 H200 V100" fill="none" stroke="#cfd8df" stroke-width="9" stroke-linecap="round" opacity=".7"/>');
  var G2 = svg('<text x="160" y="105" font-family="system-ui" font-size="54" font-weight="700" fill="#e8f1f8" text-anchor="middle">KMnO₄</text><text x="171" y="52" font-family="system-ui" font-size="26" font-weight="700" fill="#3fc1a5" text-anchor="middle">+7</text><text x="94" y="52" font-family="system-ui" font-size="20" fill="#9fb0bf" text-anchor="middle">+1</text><text x="244" y="52" font-family="system-ui" font-size="20" fill="#9fb0bf" text-anchor="middle">−2</text>');
  var SX = window.CHB_SIMX = window.CHB_SIMX || [];
  SX.push({ id: "galv", grp: "Электрохимия", t: "Гальваникалық элемент құрастыр", short: "Гальваникалық элемент", d: "10 металдан кез келген жұп: анод, катод, электрон ағыны және ЭҚК.", img: G1, lead: "Екі металл электродтан ток көзін жинаңыз: қайсысы ериді, электрон қайда ағады, кернеу қанша?", viz: ["galv"], lesson: ["#phys/f5", "Толық сабақ: «Даниэль–Якоби элементі» →"] });
  SX.push({ id: "oxst", grp: "Электрохимия", t: "Тотығу дәрежесі тренажері", short: "Тотығу дәрежесі", d: "24 формула: белгіленген элементтің тотығу дәрежесін тап, шешу жолын көріңіз.", img: G2, lead: "Атомдардың тотығу дәрежелерінің қосындысы бөлшектің зарядына тең. Осы ереже арқылы белгісізін табыңыз.", viz: ["oxst"], lesson: ["#gen/l9", "Толық сабақ: «Тотығу дәрежесі және тотығу-тотықсыздану» →"] });
  if (/^#sim/.test(location.hash)) { try { if (typeof window.chbRR === "function") chbRR(); } catch (e) {} }
})(0);
/* SIM2-END */