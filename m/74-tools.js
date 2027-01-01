/* TOOLS-BEGIN */
/* chembilim · V304: «Құралдар» — кез келген беттің үстінен ашылатын терезе: калькулятор, молярлық масса, тұрақтылар, периодтық кесте, ерігіштік.
   Деректер сайттың өзінен: ELS, parseFormula/molMass, SCATs/SANs/solStatus/PCOL/SALTS, CHEMCALC (өрнек талдағыш пен CODATA тұрақтылары).
   window.CHB_TOOLS.open("calc" | "mass" | "const" | "pt" | "sol"), .close(), .toggle(). */
(function boot(n) {
  if (window.CHB_TOOLS) return;
  if (typeof ELS === "undefined" || !window.CHEMCALC || !window.CHEMCALC.ev || !document.getElementById("srchBtn")) { if ((n || 0) < 600) setTimeout(function () { boot((n || 0) + 1); }, 60); return; }
  var CC = { ev: window.CHEMCALC.ev, C: window.CHEMCALC.C, fmt: function (x, n) { return window.CHEMCALC.fmt(x, n).replace(/^-/, "−"); } }, st = { tab: "calc", ex: "", ans: 0, hist: [], f: "", paint: "c", el: 0, sol: null }, box = null, back = null;
  try { var sv = JSON.parse(localStorage.getItem("chb_tools") || "{}"); if (sv.tab) st.tab = sv.tab; if (Array.isArray(sv.hist)) st.hist = sv.hist.slice(0, 12); } catch (e) {}
  function save() { try { localStorage.setItem("chb_tools", JSON.stringify({ tab: st.tab, hist: st.hist })); } catch (e) {} }
  function E(s) { return String(s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }
  function c(v, d) { return Number(v).toFixed(d).replace(".", ","); }
  function ar(e) { return e.m === Math.round(e.m) && (e.z > 82 || e.z === 43 || e.z === 61) ? "[" + e.m + "]" : String(e.m).replace(".", ","); }
  function hf(f) { return E(f).replace(/([A-Za-z)\]])(\d+)/g, "$1<sub>$2</sub>"); }
  var TABS = [["calc", "Калькулятор"], ["mass", "Молярлық масса"], ["const", "Тұрақтылар"], ["pt", "Периодтық кесте"], ["sol", "Ерігіштік"]];

  /* ---------- электрондық конфигурация: Клечковский реті + белгілі ерекшеліктер ---------- */
  var ORD = "1s 2s 2p 3s 3p 4s 3d 4p 5s 4d 5p 6s 4f 5d 6p 7s 5f 6d 7p".split(" "), CAP = { s: 2, p: 6, d: 10, f: 14 }, NG = [[86, "Rn"], [54, "Xe"], [36, "Kr"], [18, "Ar"], [10, "Ne"], [2, "He"]];
  var EXC = { 24: "3d5 4s1", 29: "3d10 4s1", 41: "4d4 5s1", 42: "4d5 5s1", 44: "4d7 5s1", 45: "4d8 5s1", 46: "4d10", 47: "4d10 5s1", 57: "5d1 6s2", 58: "4f1 5d1 6s2", 64: "4f7 5d1 6s2", 78: "4f14 5d9 6s1", 79: "4f14 5d10 6s1", 89: "6d1 7s2", 90: "6d2 7s2", 91: "5f2 6d1 7s2", 92: "5f3 6d1 7s2", 93: "5f4 6d1 7s2", 96: "5f7 6d1 7s2", 103: "5f14 7s2 7p1" };
  function conf(z) {
    var g = NG.filter(function (q) { return q[0] < z; })[0], left = z - (g ? g[0] : 0), i = 0, s = [], cnt = 0, out;
    if (EXC[z]) out = EXC[z].split(" ");
    else {
      while (cnt < (g ? g[0] : 0)) cnt += CAP[ORD[i++][1]];
      while (left > 0) { var k = Math.min(left, CAP[ORD[i][1]]); s.push(ORD[i] + k); left -= k; i++; }
      out = s.sort(function (a, b) { return a[0] - b[0] || "spdf".indexOf(a[1]) - "spdf".indexOf(b[1]); });
    }
    return { core: g ? g[1] : "", cz: g ? g[0] : 0, v: out };
  }
  function shells(z) {
    var a = [0, 0, 0, 0, 0, 0, 0], q = z;
    while (q > 0) { var k = conf(q); k.v.forEach(function (o) { a[+o[0] - 1] += +o.slice(2); }); q = k.cz; }
    return a.filter(Boolean);
  }
  function confH(z) { var k = conf(z); return (k.core ? "[" + k.core + "] " : "") + k.v.map(function (o) { return o.slice(0, 2) + "<sup>" + o.slice(2) + "</sup>"; }).join(" "); }
  window.CHB_ECONF = { conf: conf, shells: shells };

  /* ---------- калькулятор ---------- */
  var KEYS = [["lg", "lg("], ["ln", "ln("], ["√", "√("], ["xʸ", "^"], ["×10ⁿ", "·10^"], ["(", "("], [")", ")"], ["1/x", "1/("], ["x²", "^2"], ["Ans", "Ans"], ["7", "7"], ["8", "8"], ["9", "9"], ["⌫", "\b", "del"], ["C", "\0", "del"], ["4", "4"], ["5", "5"], ["6", "6"], ["×", "×", "op"], ["÷", "÷", "op"], ["1", "1"], ["2", "2"], ["3", "3"], ["+", "+", "op"], ["−", "−", "op"], ["0", "0"], [",", ","], ["M( )", "M("], ["=", "=", "eq"]];
  function val(ex) {
    var s = ex.replace(/Ans/g, "(" + st.ans + ")").replace(/(\d(?:[\d.,]*))\s*[·]\s*10\^\(?([-−+]?\d+)\)?/g, function (_, a, b) { return a + "e" + b.replace("−", "-"); }).replace(/·/g, "×");
    var o = (s.match(/\(/g) || []).length - (s.match(/\)/g) || []).length; while (o-- > 0) s += ")";
    return CC.ev(s);
  }
  function calc(b) {
    b.innerHTML = '<div class="tl-scr"><input class="tl-in" type="text" inputmode="none" autocomplete="off" spellcheck="false" aria-label="Өрнек" placeholder="0"><output class="tl-out" aria-live="polite"></output></div><div class="tl-keys">' + KEYS.map(function (k, i) { return '<button type="button" data-k="' + i + '" class="' + (k[2] || (/^\d$|^,$/.test(k[0]) ? "num" : "fn")) + '"' + (k[0] === "⌫" ? ' aria-label="Соңғы таңбаны өшіру"' : k[0] === "C" ? ' aria-label="Бәрін өшіру"' : "") + ">" + k[0] + "</button>"; }).join("") + '</div><div class="tl-hist"></div>';
    var I = b.querySelector(".tl-in"), O = b.querySelector(".tl-out"), H = b.querySelector(".tl-hist");
    if (matchMedia("(pointer:fine)").matches) I.inputMode = "text";
    function live() { st.ex = I.value; if (!I.value.trim()) { O.textContent = ""; O.className = "tl-out"; return; } try { O.textContent = "= " + CC.fmt(val(I.value), 7); O.className = "tl-out"; } catch (e) { O.textContent = ""; } }
    function hist() { H.innerHTML = st.hist.length ? "<b>Соңғы есептер</b>" + st.hist.slice(0, 6).map(function (h, i) { return '<button type="button" data-h="' + i + '"><span>' + E(h[0]) + "</span><strong>" + CC.fmt(h[1], 7) + "</strong></button>"; }).join("") : ""; }
    function ins(t) { var a = I.selectionStart == null ? I.value.length : I.selectionStart, z = I.selectionEnd == null ? a : I.selectionEnd; if (document.activeElement !== I && !I._t) a = z = I.value.length; I._t = 1; I.value = I.value.slice(0, a) + t + I.value.slice(z); I.setSelectionRange(a + t.length, a + t.length); I.scrollLeft = 1e5; live(); }
    function eq() { if (!I.value.trim()) return; try { var r = val(I.value); if (!isFinite(r)) throw new Error("Есептеу мүмкін емес"); st.hist = [[I.value, r]].concat(st.hist.filter(function (h) { return h[0] !== I.value; })).slice(0, 12); st.ans = r; O.textContent = "= " + CC.fmt(r, 7); O.className = "tl-out ok"; hist(); save(); } catch (e) { O.textContent = e.message; O.className = "tl-out er"; } }
    b.querySelector(".tl-keys").onclick = function (e) {
      var k = e.target.closest("[data-k]"); if (!k) return; k = KEYS[+k.getAttribute("data-k")][1];
      if (k === "\0") { I.value = ""; live(); } else if (k === "\b") { var a = I.selectionStart, z = I.selectionEnd; if (a === z) a = Math.max(0, a - 1); I.value = I.value.slice(0, a) + I.value.slice(z); I.setSelectionRange(a, a); live(); } else if (k === "=") eq(); else ins(k);
    };
    H.onclick = function (e) { var h = e.target.closest("[data-h]"); if (h) { I.value = st.hist[+h.getAttribute("data-h")][0]; live(); } };
    I.oninput = live; I.onkeydown = function (e) { if (e.key === "Enter") { e.preventDefault(); eq(); } };
    I.value = st.ex; I.setSelectionRange(st.ex.length, st.ex.length); live(); hist();
    if (matchMedia("(pointer:fine)").matches) I.focus();
  }

  /* ---------- молярлық масса ---------- */
  function mass(b) {
    b.innerHTML = '<label class="tl-l">Формула<input class="tl-f" type="text" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="Мысалы: CuSO4·5H2O" value="' + E(st.f) + '"></label><div class="tl-chips">' + ["H2SO4", "NaOH", "CH3COOH", "KMnO4", "CuSO4·5H2O", "Na2CO3"].map(function (f) { return '<button type="button" data-f="' + f + '">' + hf(f) + "</button>"; }).join("") + '</div><div class="tl-res" aria-live="polite"></div>';
    var I = b.querySelector(".tl-f"), R = b.querySelector(".tl-res");
    function go() {
      st.f = I.value.trim(); if (!st.f) { R.innerHTML = '<p class="tl-n">Формуланы жазыңыз: бас және кіші әріпті сақтаңыз. Кристалл суы нүктемен жазылады.</p>'; return; }
      var P, M = 0, bad = 0;
      try { P = parseFormula(st.f); } catch (e) { P = null; }
      var ks = P ? Object.keys(P) : []; ks.forEach(function (k) { var e = ELS.filter(function (x) { return x.s === k; })[0]; if (!e || !(P[k] > 0)) bad = 1; else M += e.m * P[k]; });
      if (!ks.length || bad || !isFinite(M)) { R.innerHTML = '<p class="tl-w">Формула танылмады. Мысалы, CO — көміртек оксиді, Co — кобальт.</p>'; return; }
      R.innerHTML = '<div class="tl-m"><span>M(' + hf(st.f) + ')</span><b>' + c(M, 3) + '</b><em>г/моль</em></div><table class="tl-t"><thead><tr><th>Элемент</th><th>Саны</th><th>A<sub>r</sub></th><th>ω, %</th></tr></thead><tbody>' + ks.map(function (k) { var e = ELS.filter(function (x) { return x.s === k; })[0], w = e.m * P[k] / M * 100; return "<tr><td><b>" + k + "</b> " + E(e.n) + "</td><td>" + P[k] + "</td><td>" + ar(e) + '</td><td><i style="width:' + w.toFixed(1) + '%"></i>' + c(w, 2) + "</td></tr>"; }).join("") + '</tbody></table><button type="button" class="tl-b">Калькуляторға қою</button>';
      R.querySelector(".tl-b").onclick = function () { st.ex += (/[\d)]$/.test(st.ex) ? "×" : "") + c(M, 3); show("calc"); };
    }
    b.querySelector(".tl-chips").onclick = function (e) { var f = e.target.closest("[data-f]"); if (f) { I.value = f.getAttribute("data-f"); go(); } };
    I.oninput = go; go(); if (matchMedia("(pointer:fine)").matches) I.focus();
  }

  /* ---------- тұрақтылар ---------- */
  function konst(b) {
    var K = CC.C.concat([]);
    b.innerHTML = '<p class="tl-n">Тұрақтыны басыңыз — мәні калькуляторға қойылады.</p><ul class="tl-c">' + K.map(function (k, i) { return '<li><button type="button" data-c="' + i + '"><b>' + E(k[1]).replace(/_(\w+)/, "<sub>$1</sub>") + "</b><span>" + E(k[4]) + "</span><strong>" + CC.fmt(k[2], 9) + " " + E(k[3]) + "</strong></button></li>"; }).join("") + '</ul><h3>Қышқыл-негіз индикаторлары</h3><table class="tl-t"><thead><tr><th>Индикатор</th><th>pH аралығы</th><th>Түсі</th></tr></thead><tbody>' + IND.map(function (k) { return "<tr><td>" + E(k.n) + "</td><td>" + c(k.lo, 1) + "–" + c(k.hi, 1) + "</td><td>" + E(k.a) + " → " + E(k.b) + "</td></tr>"; }).join("") + "</tbody></table>";
    b.querySelector(".tl-c").onclick = function (e) { var k = e.target.closest("[data-c]"); if (!k) return; var id = K[+k.getAttribute("data-c")][0]; st.ex += (/[\d)A-Za-z]$/.test(st.ex) ? "×" : "") + id; show("calc"); };
  }

  /* ---------- периодтық кесте ---------- */
  var PC = { ash: "#f3c6c6", ass: "#f6d9b8", tm: "#cfe0f3", pm: "#d5dbe3", mt: "#d9e8c4", nm: "#c9ead6", hal: "#f5e9ad", ng: "#e0d3f1", la: "#cdeaea", ac: "#ecd2e2" };
  function heat(t) { var a = [232, 241, 250], z = [240, 150, 96]; return "rgb(" + a.map(function (v, i) { return Math.round(v + (z[i] - v) * t); }).join(",") + ")"; }
  function cell(e) {
    var bg = PC[e.c], sub = ar(e);
    if (st.paint === "en") { bg = e.en ? heat((e.en - .7) / 3.28) : "#e7eaee"; sub = e.en ? c(e.en, 2) : "–"; }
    if (st.paint === "st") { bg = { "газ": "#f7d9b5", "сұйық": "#bfe0f5", "қатты": "#d9dee4" }[e.st] || "#f1f3f5"; sub = e.st; }
    var r = e.p, g = e.g; if (e.c === "la") { r = 9; g = e.z - 57 + 3; } if (e.c === "ac") { r = 10; g = e.z - 89 + 3; }
    return '<button type="button" class="tl-e' + (st.el === e.z ? " on" : "") + '" data-z="' + e.z + '" style="grid-row:' + r + ";grid-column:" + g + ";background:" + bg + '" aria-label="' + E(e.n) + ", " + e.z + '"><i>' + e.z + "</i><b>" + e.s + "</b><span>" + E(sub) + "</span></button>";
  }
  function pt(b) {
    b.innerHTML = '<div class="tl-bar"><input class="tl-q" type="search" placeholder="Элемент: темір, Fe, 26" aria-label="Элемент іздеу"><div class="tl-sg" role="group" aria-label="Кестені бояу">' + [["c", "Топтары"], ["en", "Электртерістілік"], ["st", "Күйі, 25 °C"]].map(function (k) { return '<button type="button" data-p="' + k[0] + '" aria-pressed="' + (st.paint === k[0]) + '">' + k[1] + "</button>"; }).join("") + '</div></div><div class="tl-ptw"><div class="tl-pt"></div><div class="tl-card" aria-live="polite"></div></div>';
    var G = b.querySelector(".tl-pt"), K = b.querySelector(".tl-card"), Q = b.querySelector(".tl-q");
    function draw() { G.innerHTML = '<span class="tl-fm" style="grid-row:6;grid-column:3">57–71</span><span class="tl-fm" style="grid-row:7;grid-column:3">89–103</span>' + ELS.map(cell).join(""); }
    function lvl(z) { var k = conf(z).v; return '<div class="tl-orb">' + k.map(function (o) { var n = +o.slice(2), q = CAP[o[1]] / 2, h = ""; for (var i = 0; i < q; i++) h += "<i>" + (i < n ? "↑" : "") + (i + q < n ? "↓" : "") + "</i>"; return "<span><em>" + h + "</em>" + o.slice(0, 2) + "</span>"; }).join("") + "</div>"; }
    function card() {
      var e = ELS[st.el - 1]; b.classList.toggle("has", !!e); if (!e) { K.innerHTML = '<p class="tl-n">Элементті басыңыз: массасы, электртерістілігі, электрондық конфигурациясы шығады.</p>'; return; }
      var f = e.c === "la" || e.c === "ac";
      K.innerHTML = '<button type="button" class="tl-kx" aria-label="Карточканы жабу">×</button><div class="tl-kh"><span style="background:' + PC[e.c] + '"><i>' + e.z + "</i><b>" + e.s + "</b></span><div><h3>" + E(e.n) + "</h3><p>" + E(CATN[e.c]) + "</p></div></div><dl><dt>A<sub>r</sub></dt><dd>" + ar(e) + "</dd><dt>Орны</dt><dd>" + e.p + "-период" + (f ? "" : ", " + e.g + "-топ") + "</dd><dt>Электртерістілік</dt><dd>" + (e.en ? c(e.en, 2) : "дерек жоқ") + "</dd><dt>Күйі, 25 °C</dt><dd>" + E(e.st) + "</dd><dt>Конфигурация</dt><dd>" + confH(e.z) + "</dd><dt>Қабаттары</dt><dd>" + shells(e.z).join(", ") + "</dd></dl>" + lvl(e.z) + (e.z > 103 ? '<p class="tl-n">Конфигурация — теориялық болжам.</p>' : "");
      K.querySelector(".tl-kx").onclick = function () { st.el = 0; draw(); card(); };
    }
    G.onclick = function (e) { var z = e.target.closest("[data-z]"); if (!z) return; st.el = +z.getAttribute("data-z"); draw(); card(); };
    b.querySelector(".tl-sg").onclick = function (e) { var p = e.target.closest("[data-p]"); if (!p) return; st.paint = p.getAttribute("data-p"); [].forEach.call(this.children, function (x) { x.setAttribute("aria-pressed", x === p); }); draw(); };
    Q.oninput = function () { var q = Q.value.trim().toLowerCase(); if (!q) return; var f = ELS.filter(function (e) { return e.s.toLowerCase() === q || String(e.z) === q; })[0] || ELS.filter(function (e) { return e.n.toLowerCase().indexOf(q) === 0; })[0]; if (f) { st.el = f.z; draw(); card(); } };
    draw(); card();
  }

  /* ---------- ерігіштік ---------- */
  function sol(b) {
    var SN = { R: "Е", M: "АЕ", N: "ЕМ", "-": "Ы", "?": "?" };
    b.innerHTML = '<div class="tl-lg"><span class="R">Е ериді</span><span class="M">АЕ аз ериді</span><span class="N">ЕМ ерімейді</span><span class="D">Ы ыдырайды не жоқ</span><span class="Q">? дерек жоқ</span></div><div class="tl-slw"><div class="tl-stw"><table class="tl-s"><thead><tr><th></th>' + SANs.map(function (a) { return "<th>" + fmt(a.lab) + "</th>"; }).join("") + "</tr></thead><tbody>" + SCATs.map(function (k, i) { return "<tr><th>" + fmt(k.lab) + "</th>" + SANs.map(function (a, j) { var s = solStatus(k, a); return '<td><button type="button" class="' + ({ "-": "D", "?": "Q" }[s] || s) + '" data-s="' + i + "," + j + '" aria-label="' + E(compFormula(k, a) + ": " + SNAME[s]) + '">' + SN[s] + "</button></td>"; }).join("") + "</tr>"; }).join("") + '</tbody></table></div><div class="tl-card" aria-live="polite"></div></div>';
    var K = b.querySelector(".tl-card");
    function card() {
      b.classList.toggle("has", !!st.sol); if (!st.sol) { K.innerHTML = '<p class="tl-n">Катион мен анионның қиылысын басыңыз.</p>'; return; }
      var k = SCATs[st.sol[0]], a = SANs[st.sol[1]], s = solStatus(k, a), f = compFormula(k, a), p = PCOL[k.id + "|" + a.id], q = SALTS.filter(function (x) { return x.f === f; })[0], M = NaN; try { M = molMass(f); } catch (e) {}
      each(b.querySelectorAll("[data-s]"), function (x) { x.classList.toggle("on", x.getAttribute("data-s") === st.sol.join(",")); });
      K.innerHTML = '<button type="button" class="tl-kx" aria-label="Карточканы жабу">×</button><h3 class="tl-sf">' + hf(f) + '</h3><p>' + E(SNAME[s]) + "</p><dl><dt>Иондары</dt><dd>" + fmt(k.lab) + ", " + fmt(a.lab) + "</dd>" + (s !== "-" && isFinite(M) ? "<dt>M</dt><dd>" + c(M, 2) + " г/моль</dd>" : "") + (s === "N" || s === "M" ? "<dt>Ионды теңдеу</dt><dd>" + fmt(ionicEq(k, a)) + "</dd>" + (p ? '<dt>Тұнба түсі</dt><dd><i class="tl-sw" style="background:' + p[0] + '"></i>' + E(p[1]) + "</dd>" : "") : "") + (q ? "<dt>K<sub>sp</sub>, 25 °C</dt><dd>" + fmt(nf(q.ksp, 2)) + "</dd>" : "") + "</dl>";
      K.querySelector(".tl-kx").onclick = function () { st.sol = null; each(b.querySelectorAll(".on"), function (x) { x.classList.remove("on"); }); card(); };
    }
    b.querySelector("table").onclick = function (e) { var x = e.target.closest("[data-s]"); if (x) { st.sol = x.getAttribute("data-s").split(",").map(Number); card(); } };
    card();
  }
  var DRAW = { calc: calc, mass: mass, "const": konst, pt: pt, sol: sol };

  /* ---------- терезе ---------- */
  function build() {
    box = document.createElement("section"); box.id = "chb-tl"; box.setAttribute("role", "dialog"); box.setAttribute("aria-label", "Құралдар"); box.hidden = true;
    box.innerHTML = '<div class="tl-h"><div class="tl-tabs" role="tablist">' + TABS.map(function (t) { return '<button type="button" role="tab" data-t="' + t[0] + '">' + t[1] + "</button>"; }).join("") + '</div><button type="button" class="tl-x" aria-label="Құралдарды жабу">×</button></div><div class="tl-bd"></div>';
    document.body.appendChild(box);
    box.querySelector(".tl-tabs").onclick = function (e) { var t = e.target.closest("[data-t]"); if (t) show(t.getAttribute("data-t")); };
    box.querySelector(".tl-x").onclick = close;
    box.addEventListener("keydown", function (e) { if (e.key === "Escape") { e.stopPropagation(); e.preventDefault(); close(); } else if (e.key !== "Tab") e.stopPropagation(); });
    document.addEventListener("keydown", function (e) { if (e.key === "Escape" && !box.hidden) { e.stopImmediatePropagation(); e.preventDefault(); close(); } }, true);
    /* терезені тақырып жолынан сүйреп жылжыту (тек кең экранда) */
    var h = box.querySelector(".tl-h"), d = null;
    h.addEventListener("pointerdown", function (e) { if (innerWidth < 760 || e.target.closest("button")) return; var r = box.getBoundingClientRect(); d = [e.clientX - r.left, e.clientY - r.top]; h.setPointerCapture(e.pointerId); });
    h.addEventListener("pointermove", function (e) { if (!d) return; box.style.right = box.style.bottom = "auto"; box.style.left = Math.max(0, Math.min(innerWidth - 120, e.clientX - d[0])) + "px"; box.style.top = Math.max(0, Math.min(innerHeight - 60, e.clientY - d[1])) + "px"; });
    h.addEventListener("pointerup", function () { d = null; });
  }
  function show(t) {
    if (!DRAW[t]) t = "calc"; st.tab = t; save();
    each(box.querySelectorAll("[data-t]"), function (x) { var on = x.getAttribute("data-t") === t; x.setAttribute("aria-selected", on); if (on && x.parentNode.scrollWidth > x.parentNode.clientWidth) x.parentNode.scrollLeft = x.offsetLeft - 60; });
    var wide = t === "pt" || t === "sol"; if (box.classList.contains("wide") !== wide) box.style.cssText = ""; box.classList.toggle("wide", wide);
    var b = box.querySelector(".tl-bd"); b.className = "tl-bd tlb-" + t; b.innerHTML = ""; b.scrollTop = 0; DRAW[t](b);
  }
  function open(t) { if (!box) build(); if (box.hidden) back = document.activeElement; box.hidden = false; document.documentElement.classList.add("tl-open"); show(t || st.tab); if (!box.contains(document.activeElement)) box.querySelector('[aria-selected="true"]').focus({ preventScroll: true }); }
  function close() { if (!box || box.hidden) return; box.hidden = true; box.style.cssText = ""; document.documentElement.classList.remove("tl-open"); if (box.contains(document.activeElement)) document.activeElement.blur(); if (back && back !== document.body && back.isConnected) back.focus({ preventScroll: true }); }
  window.CHB_TOOLS = { open: open, close: close, toggle: function (t) { box && !box.hidden ? close() : open(t); }, isOpen: function () { return !!box && !box.hidden; } };

  /* ---------- мәзірдегі батырма ---------- */
  var ICO = '<svg class="ico" viewBox="0 0 24 24" width="18" height="18" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="5" y="3" width="14" height="18" rx="2"/><path d="M8 7h8M8 12h.01M12 12h.01M16 12h.01M8 16h.01M12 16h.01M16 16h.01"/></svg>';
  function btn() { var s = document.getElementById("srchBtn"); if (!s || document.getElementById("tlBtn")) return; var x = document.createElement("button"); x.type = "button"; x.className = "btn"; x.id = "tlBtn"; x.setAttribute("aria-label", "Құралдар: калькулятор мен кестелер"); x.innerHTML = ICO + '<span class="btx">Құралдар</span>'; x.onclick = function () { window.CHB_TOOLS.toggle(); }; s.insertAdjacentElement("afterend", x); }
  btn();

  var css = document.createElement("style"); css.id = "tools-css";
  css.textContent = `
#chb-tl{position:fixed;z-index:100060;right:20px;bottom:20px;width:440px;max-height:calc(100vh - 40px);max-height:calc(100dvh - 40px);display:flex;flex-direction:column;background:var(--surface,#fff);color:var(--ink,#17212B);border:1px solid var(--line,#DCE2E8);border-radius:14px;box-shadow:0 18px 50px rgba(10,25,40,.24);font-family:var(--f-read,system-ui);overflow:hidden}
#chb-tl[hidden]{display:none}
#chb-tl.wide{width:min(1120px,calc(100vw - 40px));right:auto;left:50%;bottom:auto;top:50%;transform:translate(-50%,-50%)}
#chb-tl.wide[style*="left"]{transform:none}
#chb-tl *{box-sizing:border-box}
.tl-h{display:flex;align-items:center;gap:8px;padding:8px 8px 8px 10px;border-bottom:1px solid var(--line,#DCE2E8);touch-action:none}
.tl-tabs{display:flex;flex-wrap:wrap;gap:2px;flex:1;min-width:0}
.tl-tabs button{flex:none;min-height:38px;padding:0 11px;border:0;border-radius:9px;background:none;color:var(--ink2,#526170);font:600 14px var(--f-read,system-ui);cursor:pointer}
.tl-tabs button[aria-selected=true]{background:color-mix(in srgb,var(--pa,#0F766E) 14%,transparent);color:var(--pa,#0F766E)}
.tl-x{flex:none;width:44px;height:44px;border:1px solid var(--line,#DCE2E8);border-radius:10px;background:none;color:inherit;font-size:24px;line-height:1;cursor:pointer}
.tl-bd{padding:14px;overflow:auto;overscroll-behavior:contain}
#chb-tl button:focus-visible,#chb-tl input:focus-visible{outline:2px solid var(--pa,#0F766E);outline-offset:1px}
.tl-scr{border:1px solid var(--line,#DCE2E8);border-radius:12px;padding:10px 14px;background:var(--bench,#F7F8FA)}
#chb-tl .tl-in{width:100%;border:0;background:none;color:inherit;font:600 24px/1.3 var(--f-read,system-ui);text-align:right;outline:0!important;padding:0;min-height:36px;box-shadow:none}
.tl-out{display:block;text-align:right;min-height:26px;font-size:17px;color:var(--ink2,#526170)}.tl-out.ok{color:var(--pa,#0F766E);font-weight:700;font-size:20px}.tl-out.er{color:#b42318}
.tl-keys{display:grid;grid-template-columns:repeat(5,1fr);gap:7px;margin-top:10px}
.tl-keys button{min-height:0;height:46px;border:1px solid var(--line,#DCE2E8);border-radius:10px;background:var(--surface,#fff);color:var(--ink,#17212B);font:600 18px var(--f-read,system-ui);cursor:pointer;padding:0}
.tl-keys .fn{font-size:16px;background:var(--bench,#F7F8FA);color:var(--ink2,#526170)}.tl-keys .op{background:color-mix(in srgb,var(--pa,#0F766E) 12%,transparent);color:var(--pa,#0F766E);font-size:21px}.tl-keys .del{color:#b42318}
.tl-keys .eq{grid-column:span 2;background:var(--pa,#0F766E);border-color:var(--pa,#0F766E);color:#fff;font-size:22px}
.tl-keys button:active{transform:scale(.97)}
.tl-hist{margin-top:10px;display:grid;gap:2px}.tl-hist b{font-size:13px;color:var(--ink2,#526170)}.tl-hist button{display:flex;justify-content:space-between;gap:12px;min-height:38px;align-items:center;border:0;border-bottom:1px solid var(--line,#DCE2E8);background:none;color:inherit;font:15px var(--f-read,system-ui);cursor:pointer;padding:0 4px;text-align:left}.tl-hist span{overflow:hidden;text-overflow:ellipsis;white-space:nowrap;min-width:0}
.tl-l{display:grid;gap:6px;font-weight:600;font-size:15px}#chb-tl .tl-f,#chb-tl .tl-q{width:100%;min-height:46px;border:1px solid var(--line,#DCE2E8);border-radius:10px;background:var(--surface,#fff);color:inherit;font:18px var(--f-read,system-ui);padding:0 12px}
.tl-chips{display:flex;flex-wrap:wrap;gap:6px;margin:10px 0}.tl-chips button{min-height:38px;padding:0 11px;border:1px solid var(--line,#DCE2E8);border-radius:9px;background:none;color:inherit;font:15px var(--f-read,system-ui);cursor:pointer}
.tl-m{display:flex;align-items:baseline;flex-wrap:wrap;gap:4px 10px;padding:12px 14px;border-radius:12px;background:color-mix(in srgb,var(--pa,#0F766E) 10%,transparent)}.tl-m b{font-size:28px;color:var(--pa,#0F766E)}.tl-m em{font-style:normal}
.tl-t{width:100%;border-collapse:collapse;margin:12px 0;font-size:15px}.tl-t th{text-align:left;font-size:13px;color:var(--ink2,#526170);font-weight:600}.tl-t :is(th,td){padding:7px 5px;border-bottom:1px solid var(--line,#DCE2E8);position:relative}.tl-t td i{position:absolute;left:0;bottom:0;height:3px;background:var(--pa,#0F766E)}
.tl-b{min-height:46px;width:100%;border:0;border-radius:10px;background:var(--pa,#0F766E);color:#fff;font:600 16px var(--f-read,system-ui);cursor:pointer}
.tl-n{font-size:14px;line-height:1.5;color:var(--ink2,#526170);margin:0 0 10px}.tl-w{color:#b42318;font-size:15px;margin:4px 0}
.tl-c{list-style:none;margin:0 0 16px;padding:0;display:grid;gap:6px}.tl-c li{margin:0}.tl-c button{width:100%;display:grid;grid-template-columns:44px 1fr;gap:0 8px;text-align:left;min-height:52px;padding:7px 10px;border:1px solid var(--line,#DCE2E8);border-radius:10px;background:none;color:inherit;font:14px/1.35 var(--f-read,system-ui);cursor:pointer}.tl-c b{grid-row:span 2;align-self:center;font-size:18px;color:var(--pa,#0F766E)}.tl-c span{color:var(--ink2,#526170)}.tl-c strong{font-size:15px}
.tl-bd h3{font-size:17px;margin:0 0 4px}
.tl-bar{display:flex;flex-wrap:wrap;gap:10px;margin-bottom:12px}#chb-tl .tl-q{width:240px;font-size:16px;min-height:42px}.tl-sg{display:flex;gap:3px;padding:3px;border:1px solid var(--line,#DCE2E8);border-radius:11px}.tl-sg button{min-height:36px;padding:0 12px;border:0;border-radius:8px;background:none;color:var(--ink2,#526170);font:600 14px var(--f-read,system-ui);cursor:pointer}.tl-sg [aria-pressed=true]{background:var(--pa,#0F766E);color:#fff}
.tl-ptw,.tl-slw{display:grid;grid-template-columns:1fr 262px;gap:16px;align-items:start}
.tl-pt{display:grid;grid-template-columns:repeat(18,minmax(0,1fr));grid-template-rows:repeat(7,auto) 8px;gap:3px}
.tl-e{position:relative;min-width:0;height:49px;padding:2px 0 0;border:1px solid rgba(20,40,60,.14);border-radius:6px;color:#17212B;font-family:var(--f-read,system-ui);cursor:pointer;display:flex;flex-direction:column;align-items:center;justify-content:center;overflow:hidden;line-height:1.1}
.tl-e i{position:absolute;left:3px;top:2px;font:10px var(--f-read,system-ui);opacity:.75}.tl-e b{font-size:16px;margin-top:5px}.tl-e span{font-size:10px;opacity:.8;white-space:nowrap}.tl-e.on{outline:3px solid var(--pa,#0F766E);outline-offset:0;z-index:2}.tl-fm{display:grid;place-items:center;font-size:11px;color:var(--ink2,#526170)}
.tl-card{position:relative;border:1px solid var(--line,#DCE2E8);border-radius:12px;padding:14px;min-height:120px;background:var(--surface,#fff)}
.tl-kx{display:none;position:absolute;right:6px;top:6px;width:44px;height:44px;border:0;background:none;color:inherit;font-size:24px;cursor:pointer}
.tl-kh{display:flex;gap:12px;align-items:center}.tl-kh>span{position:relative;display:grid;place-items:center;flex:none;width:62px;height:62px;border-radius:10px;color:#17212B}.tl-kh span b{font-size:27px}.tl-kh span i{position:absolute;left:6px;top:4px;font:12px var(--f-read,system-ui)}.tl-card p{margin:0;font-size:14px;color:var(--ink2,#526170)}
.tl-card dl{display:grid;grid-template-columns:auto 1fr;gap:5px 10px;margin:12px 0 0;font-size:14.5px}.tl-card dt{color:var(--ink2,#526170)}.tl-card dd{margin:0;font-weight:600;overflow-wrap:anywhere}.tl-card sup{line-height:0}
.tl-orb{display:flex;flex-wrap:wrap;gap:8px;margin-top:12px;font-size:13px}.tl-orb>span{display:grid;justify-items:center}.tl-orb em{display:flex;font-style:normal}.tl-orb em i{display:grid;place-items:center;width:21px;height:23px;border:1px solid var(--ink2,#526170);margin-left:-1px;font:13px/1 system-ui;letter-spacing:-2px}
.tl-lg{display:flex;flex-wrap:wrap;gap:6px;margin-bottom:10px}.tl-lg span{padding:3px 9px;border-radius:7px;font-size:13.5px;color:#17212B}
.tl-lg .R,.tl-s .R{background:#cfe6f7}.tl-lg .M,.tl-s .M{background:#e0eebc}.tl-lg .N,.tl-s .N{background:#f8e2a0}.tl-lg .D,.tl-s .D{background:#eac9dc}.tl-lg .Q,.tl-s .Q{background:#e3e7eb}
.tl-s{width:100%;border-collapse:separate;border-spacing:2px;table-layout:fixed;font-size:13px}.tl-s th{font-weight:600;padding:2px 0;font-size:12.5px;white-space:nowrap;text-align:center}.tl-s th:first-child{width:50px;text-align:left}.tl-s td{padding:0}.tl-s button{display:block;width:100%;height:25px;border:0;border-radius:5px;color:#17212B;font:600 13px var(--f-read,system-ui);cursor:pointer;padding:0}.tl-s button.on{outline:3px solid var(--pa,#0F766E)}
.tl-sf{font-size:24px!important}.tl-sw{display:inline-block;width:18px;height:18px;border-radius:5px;border:1px solid var(--ink2,#526170);vertical-align:-4px;margin-right:6px}
html.lc-on #chb-tl:not(.wide){bottom:76px;max-height:calc(100vh - 92px)}
@media(max-width:759px){
html.lc-on #chb-tl:not(.wide){bottom:0;max-height:92dvh}
#chb-tl,#chb-tl.wide{left:0;right:0;top:auto;bottom:0;width:100%;transform:none;max-height:92vh;max-height:92dvh;border-radius:16px 16px 0 0;border-width:1px 0 0;padding-bottom:env(safe-area-inset-bottom,0)}
.tl-bd{padding:12px}.tl-keys button{height:50px}.tl-tabs button{font-size:13.5px;padding:0 9px}
.tl-ptw,.tl-slw{grid-template-columns:1fr}.tl-pt{gap:1px}.tl-e{height:38px;border-radius:3px;border-width:0}.tl-e i,.tl-e span{display:none}.tl-e b{font-size:11px;margin:0;letter-spacing:-.4px}.tl-fm{font-size:0}
.tl-s{border-spacing:1px}.tl-s thead th{writing-mode:vertical-rl;transform:rotate(180deg);height:58px;font-size:12px;text-align:left}.tl-s th:first-child{width:38px;font-size:11px}.tl-s button{height:27px;font-size:11px;border-radius:3px}
.has .tl-card{position:sticky;bottom:-12px;box-shadow:0 -8px 24px rgba(10,25,40,.16);z-index:3}.has .tl-kx{display:block}
#chb-tl .tl-q{width:100%}.tl-sg{width:100%}.tl-sg button{flex:1;padding:0 4px;font-size:13px}
#tlBtn .btx{display:none}
}
@media print{#chb-tl{display:none!important}}
/* «Тақырыптар» батырмасы: мәтінді жаппайтын жіңішке белгіше, тышқанмен барғанда жазуы шығады */
@media(min-width:641px){html.t-drawer:not(.t-open) .t-edge{padding:12px 4px!important;width:26px;overflow:hidden}html.t-drawer:not(.t-open) .t-edge b{display:none}html.t-drawer:not(.t-open) .t-edge:is(:hover,:focus-visible){width:auto;padding:12px 7px!important}html.t-drawer:not(.t-open) .t-edge:is(:hover,:focus-visible) b{display:block}}`;
  document.head.appendChild(css);
})();
/* TOOLS-END */