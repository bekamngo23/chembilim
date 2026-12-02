/* chembilim · Химиялық калькулятор (V213) — «Практика» бетінің басында.
   1) «Калькулятор»: ғылыми есептеуіш + химиялық тұрақтылар + M(формула) — молярлық масса сайттың molMass() функциясынан.
   2) «Формула бойынша»: формуланы таңда → кез келген шаманы белгісіз ет → мәндерді қой → жауап, қадамдар және «Неге олай?» түсіндірмесі.
   Тұрақтылар: CODATA 2018 (SI 2019 бойынша дәл мәндер: N_A, k_B, h, c, e; R = N_A·k_B; F = N_A·e); V_m — қ.ж. (0 °C, 101,325 кПа); K_w = 1,0·10⁻¹⁴ (25 °C). */
(function () {
  if (window.CHEMCALC) return;
  var CONST = [
    ["NA", "N_A", 6.02214076e23, "моль⁻¹", "Авогадро саны — 1 мольдегі бөлшектер саны"],
    ["R", "R", 8.314462618, "Дж/(моль·К)", "Әмбебап газ тұрақтысы"],
    ["F", "F", 96485.33212, "Кл/моль", "Фарадей тұрақтысы — 1 моль электронның заряды"],
    ["Vm", "V_m", 22.414, "л/моль", "Газдың молярлық көлемі (қ.ж.: 0 °C, 101,325 кПа)"],
    ["Kw", "K_w", 1e-14, "", "Судың иондық көбейтіндісі (25 °C)"],
    ["kB", "k_B", 1.380649e-23, "Дж/К", "Больцман тұрақтысы"],
    ["h", "h", 6.62607015e-34, "Дж·с", "Планк тұрақтысы"],
    ["c", "c", 299792458, "м/с", "Жарық жылдамдығы"],
    ["e", "e", 1.602176634e-19, "Кл", "Элементар заряд"]
  ];
  var CV = {}; CONST.forEach(function (c) { CV[c[0]] = c[2]; });
  function E(s) { return String(s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }
  function sub(s) { return E(s).replace(/_([A-Za-zА-Яа-я0-9]+)/g, "<sub>$1</sub>"); }
  var SUP = { "-": "⁻", "0": "⁰", "1": "¹", "2": "²", "3": "³", "4": "⁴", "5": "⁵", "6": "⁶", "7": "⁷", "8": "⁸", "9": "⁹" };
  function fmt(x, sig) {
    if (x == null || !isFinite(x)) return "—"; sig = sig || 5;
    if (x === 0) return "0";
    var a = Math.abs(x);
    if (a >= 1e6 || a < 1e-3) { var ex = Math.floor(Math.log10(a)), m = x / Math.pow(10, ex); m = +m.toPrecision(sig); if (Math.abs(m) >= 10) { m /= 10; ex++; } return String(m).replace(".", ",") + "·10" + String(ex).split("").map(function (d) { return SUP[d]; }).join(""); }
    return String(+x.toPrecision(sig)).replace(".", ",");
  }
  function num(s) { if (s == null) return NaN; s = String(s).trim().replace(/\s/g, "").replace(",", ".").replace(/[·x×]10\^?/i, "e").replace(/\*10\^/, "e"); if (s === "") return NaN; return Number(s); }
  function M(f) { try { return typeof window.molMass === "function" ? window.molMass(f) : NaN; } catch (e) { return NaN; } }

  /* ---------- өрнек талдағыш (eval жоқ) ---------- */
  function evaluate(src) {
    var s = src.replace(/×/g, "*").replace(/÷/g, "/").replace(/−/g, "-").replace(/,/g, ".").replace(/√/g, "sqrt"), i = 0;
    function ws() { while (s[i] === " ") i++; }
    function expr() { var v = term(); for (;;) { ws(); var c = s[i]; if (c === "+") { i++; v += term(); } else if (c === "-") { i++; v -= term(); } else return v; } }
    function term() { var v = power(); for (;;) { ws(); var c = s[i]; if (c === "*") { i++; v *= power(); } else if (c === "/") { i++; var d = power(); if (d === 0) throw new Error("Нөлге бөлуге болмайды"); v /= d; } else if (c && /[A-Za-z(0-9.]/.test(c)) { v *= power(); } else return v; } }
    function power() { var b = unary(); ws(); if (s[i] === "^") { i++; return Math.pow(b, power()); } return b; }
    function unary() { ws(); if (s[i] === "-") { i++; return -unary(); } if (s[i] === "+") { i++; return unary(); } return atom(); }
    function atom() {
      ws(); var c = s[i];
      if (c === "(") { i++; var v = expr(); ws(); if (s[i] !== ")") throw new Error("Жақша жабылмаған"); i++; return v; }
      var m = /^(\d+\.?\d*|\.\d+)(e[-+]?\d+)?/i.exec(s.slice(i)); if (m) { i += m[0].length; return parseFloat(m[0]); }
      var id = /^[A-Za-z]+/.exec(s.slice(i)); if (id) {
        var w = id[0]; i += w.length;
        if (w === "M") { ws(); if (s[i] !== "(") throw new Error("M(формула) деп жазыңыз"); var j = s.indexOf(")", i); if (j < 0) throw new Error("M(формула) жақшасы жабылмаған"); var raw = s.slice(i + 1, j); i = j + 1; var mm = M(raw); if (!isFinite(mm)) throw new Error("Формула танылмады: " + raw); return mm; }
        if (CV[w] != null) return CV[w];
        var fn = { log: Math.log10, lg: Math.log10, ln: Math.log, sqrt: Math.sqrt, exp: Math.exp };
        if (fn[w]) { ws(); var a = atom(); if ((w === "log" || w === "lg" || w === "ln") && a <= 0) throw new Error("Логарифм тек оң санға"); if (w === "sqrt" && a < 0) throw new Error("Теріс саннан түбір жоқ"); return fn[w](a); }
        throw new Error("Белгісіз: " + w);
      }
      throw new Error("Өрнек толық емес");
    }
    var v = expr(); ws(); if (i < s.length) throw new Error("Артық таңба: " + s[i]); return v;
  }

  /* ---------- формулалар ---------- */
  var FS = [
    { id: "nm", t: "Зат мөлшері: n = m / M", v: [["n", "n", "моль"], ["m", "m", "г"], ["M", "M", "г/моль"]], f: { n: "m / M", m: "n · M", M: "m / n" }, s: { n: function (x) { return x.m / x.M; }, m: function (x) { return x.n * x.M; }, M: function (x) { return x.m / x.n; } }, why: "Мольдік масса M — 1 моль заттың массасы. Масса неше «бір моль массасына» бөлінсе, зат сонша моль. Мысалы, 98 г H₂SO₄ (M ≈ 98 г/моль) — шамамен 1 моль.", mf: "M" },
    { id: "na", t: "Бөлшектер саны: N = n · N_A", v: [["N", "N", "бөлшек"], ["n", "n", "моль"]], f: { N: "n · N_A", n: "N / N_A" }, s: { N: function (x) { return x.n * CV.NA; }, n: function (x) { return x.N / CV.NA; } }, why: "1 моль кез келген затта бірдей сан бөлшек болады — 6,022·10²³ (Авогадро саны). Сондықтан моль санын осыған көбейтсек, молекула (атом, ион) саны шығады." },
    { id: "cv", t: "Молярлық концентрация: C = n / V", v: [["C", "C", "моль/л"], ["n", "n", "моль"], ["V", "V", "л"]], f: { C: "n / V", n: "C · V", V: "n / C" }, s: { C: function (x) { return x.n / x.V; }, n: function (x) { return x.C * x.V; }, V: function (x) { return x.n / x.C; } }, why: "Концентрация — 1 литр ерітіндіде неше моль зат бар екені. Көлем миллилитрмен берілсе, алдымен литрге айналдырыңыз (1000-ға бөліңіз)." },
    { id: "cm", t: "Массадан концентрация: C = m / (M · V)", v: [["C", "C", "моль/л"], ["m", "m", "г"], ["M", "M", "г/моль"], ["V", "V", "л"]], f: { C: "m / (M · V)", m: "C · M · V", M: "m / (C · V)", V: "m / (C · M)" }, s: { C: function (x) { return x.m / (x.M * x.V); }, m: function (x) { return x.C * x.M * x.V; }, M: function (x) { return x.m / (x.C * x.V); }, V: function (x) { return x.m / (x.C * x.M); } }, why: "Бұл екі формуланың бірігуі: алдымен n = m / M (моль саны), сосын C = n / V. Ерітінді дайындағанда өлшеп алатын массаны осылай табамыз.", mf: "M" },
    { id: "w", t: "Массалық үлес: ω = m(зат) / m(ерітінді) · 100 %", v: [["w", "ω", "%"], ["ms", "m(зат)", "г"], ["mr", "m(ерітінді)", "г"]], f: { w: "m(зат) / m(ерітінді) · 100 %", ms: "ω · m(ерітінді) / 100 %", mr: "m(зат) · 100 % / ω" }, s: { w: function (x) { return x.ms / x.mr * 100; }, ms: function (x) { return x.w * x.mr / 100; }, mr: function (x) { return x.ms * 100 / x.w; } }, why: "Массалық үлес — ерітінді массасының қанша пайызы еріген зат екені. Ерітінді массасы = еріген зат + су, сондықтан ω әрқашан 100 %-дан аз.", chk: function (x, r, k) { if (k === "w" && r > 100) return "ω 100 %-дан аспауы керек: зат массасы ерітінді массасынан үлкен болмайды."; } },
    { id: "dil", t: "Сұйылту: C₁V₁ = C₂V₂", v: [["C1", "C_1", "моль/л"], ["V1", "V_1", "мл"], ["C2", "C_2", "моль/л"], ["V2", "V_2", "мл"]], f: { C1: "C₂ · V₂ / V₁", V1: "C₂ · V₂ / C₁", C2: "C₁ · V₁ / V₂", V2: "C₁ · V₁ / C₂" }, s: { C1: function (x) { return x.C2 * x.V2 / x.V1; }, V1: function (x) { return x.C2 * x.V2 / x.C1; }, C2: function (x) { return x.C1 * x.V1 / x.V2; }, V2: function (x) { return x.C1 * x.V1 / x.C2; } }, why: "Суды қосқанда еріген зат мөлшері (n = C·V) өзгермейді — тек көлем артады. Сондықтан сұйылтуға дейінгі және кейінгі C·V тең. Көлемдердің бірлігі бірдей болса жеткілікті (екеуі де мл).", chk: function (x, r, k) { if ((k === "C2" && r > x.C1) || (k === "C1" && r < x.C2)) return "Сұйылтқанда концентрация азаяды — мәндерді тексеріңіз."; } },
    { id: "ph", t: "pH = −lg[H⁺]", v: [["pH", "pH", ""], ["H", "[H⁺]", "моль/л"]], f: { pH: "−lg[H⁺]", H: "10^(−pH)" }, s: { pH: function (x) { return -Math.log10(x.H); }, H: function (x) { return Math.pow(10, -x.pH); } }, why: "pH — сутек иондарының концентрациясын ыңғайлы сан етіп жазу. [H⁺] 10 есе артса, pH 1-ге кемиді. pH < 7 — қышқыл, 7 — бейтарап, > 7 — сілтілі орта (25 °C).", chk: function (x, r, k) { if (k === "pH" && (r < 0 || r > 14)) return "Сұйылтылған ерітінділерде pH әдетте 0–14 аралығында болады."; } },
    { id: "poh", t: "[OH⁻] бойынша pH: pH = 14 − pOH", v: [["pH", "pH", ""], ["OH", "[OH⁻]", "моль/л"]], f: { pH: "14 + lg[OH⁻]", OH: "10^(pH − 14)" }, s: { pH: function (x) { return 14 + Math.log10(x.OH); }, OH: function (x) { return Math.pow(10, x.pH - 14); } }, why: "Суда [H⁺]·[OH⁻] = K_w = 1,0·10⁻¹⁴ (25 °C), яғни pH + pOH = 14. Сілті ерітіндісінде алдымен pOH = −lg[OH⁻] табылады, сосын pH = 14 − pOH." },
    { id: "gas", t: "Газ күйінің теңдеуі: pV = nRT", v: [["p", "p", "кПа"], ["V", "V", "л"], ["n", "n", "моль"], ["T", "T", "К"]], f: { p: "n · R · T / V", V: "n · R · T / p", n: "p · V / (R · T)", T: "p · V / (n · R)" }, s: { p: function (x) { return x.n * CV.R * x.T / x.V; }, V: function (x) { return x.n * CV.R * x.T / x.p; }, n: function (x) { return x.p * x.V / (CV.R * x.T); }, T: function (x) { return x.p * x.V / (x.n * CV.R); } }, why: "Идеал газда қысым, көлем, зат мөлшері мен температура байланысты. Бірліктер: кПа · л = Дж, сондықтан R = 8,314 Дж/(моль·К) осы бірліктермен тура келеді. Температура міндетті түрде Кельвинмен: T = t(°C) + 273,15.", chk: function (x, r, k) { if (k !== "T" && x.T != null && x.T < 0) return "Температура Кельвинмен теріс бола алмайды."; } },
    { id: "vm", t: "Газ көлемі (қ.ж.): n = V / V_m", v: [["n", "n", "моль"], ["V", "V", "л"]], f: { n: "V / V_m", V: "n · V_m" }, s: { n: function (x) { return x.V / CV.Vm; }, V: function (x) { return x.n * CV.Vm; } }, why: "Қалыпты жағдайда (0 °C, 101,325 кПа) кез келген газдың 1 молі ≈ 22,4 л алады. Бұл тек қ.ж. үшін дұрыс; басқа жағдайда pV = nRT пайдаланыңыз." },
    { id: "rho", t: "Тығыздық: m = ρ · V", v: [["m", "m", "г"], ["rho", "ρ", "г/мл"], ["V", "V", "мл"]], f: { m: "ρ · V", rho: "m / V", V: "m / ρ" }, s: { m: function (x) { return x.rho * x.V; }, rho: function (x) { return x.m / x.V; }, V: function (x) { return x.m / x.rho; } }, why: "Тығыздық — 1 мл заттың массасы. Ерітінді көлемі белгілі болса, оның массасын осылай табамыз (сосын ω немесе C есептеуге болады)." },
    { id: "eta", t: "Өнім шығымы: η = m(практ.) / m(теор.) · 100 %", v: [["eta", "η", "%"], ["mp", "m(практ.)", "г"], ["mt", "m(теор.)", "г"]], f: { eta: "m(практ.) / m(теор.) · 100 %", mp: "η · m(теор.) / 100 %", mt: "m(практ.) · 100 % / η" }, s: { eta: function (x) { return x.mp / x.mt * 100; }, mp: function (x) { return x.eta * x.mt / 100; }, mt: function (x) { return x.mp * 100 / x.eta; } }, why: "Теориялық масса — теңдеу бойынша есептелген ең көп өнім. Іс жүзінде шығын болады, сондықтан алынған масса аз. Шығым — соның пайызы.", chk: function (x, r, k) { if (k === "eta" && r > 100) return "Шығым 100 %-дан аспайды — мәндерді тексеріңіз."; } }
  ];

  window.CHEMCALC = function (root) {
    var st = { mode: "calc", ex: "", ans: null, hist: [], f: FS[0], unk: FS[0].v[0][0], vals: {} };
    try { var sv = JSON.parse(sessionStorage.getItem("chb_cc") || "null"); if (sv) { st.mode = sv.mode || st.mode; } } catch (e) {}
    root.innerHTML = '<div class="cc-h"><h2>Химиялық калькулятор</h2><div class="cc-tabs" role="tablist"><button type="button" role="tab" data-m="calc">Калькулятор</button><button type="button" role="tab" data-m="form">Формула бойынша</button></div></div><div class="cc-b"></div>';
    var body = root.querySelector(".cc-b");
    function tabs() { [].forEach.call(root.querySelectorAll("[data-m]"), function (b) { var on = b.getAttribute("data-m") === st.mode; b.setAttribute("aria-selected", on ? "true" : "false"); b.tabIndex = on ? 0 : -1; }); }
    root.querySelector(".cc-tabs").addEventListener("click", function (e) { var b = e.target.closest("[data-m]"); if (!b) return; st.mode = b.getAttribute("data-m"); try { sessionStorage.setItem("chb_cc", JSON.stringify({ mode: st.mode })); } catch (x) {} draw(); });
    function draw() { tabs(); if (st.mode === "calc") drawCalc(); else drawForm(); }

    /* ===== 1. Калькулятор ===== */
    var KEYS = [["(", "("], [")", ")"], ["^", "xʸ"], ["sqrt(", "√"], ["C", "C"], ["⌫", "⌫"], ["7"], ["8"], ["9"], ["÷", "÷"], ["log(", "lg"], ["ln(", "ln"], ["4"], ["5"], ["6"], ["×", "×"], ["10^(", "10ˣ"], ["e^", "×10ⁿ"], ["1"], ["2"], ["3"], ["−", "−"], ["±", "±"], ["Ans", "Ans"], ["0"], [",", ","], ["=", "="], ["+", "+"]];
    function drawCalc() {
      body.innerHTML = '<div class="cc-calc"><div class="cc-disp" aria-live="polite"><input class="cc-in" type="text" inputmode="decimal" autocomplete="off" spellcheck="false" aria-label="Өрнек" placeholder="Мысалы: 2,5 × M(H2SO4)"><output class="cc-out">0</output><small class="cc-err" role="alert"></small></div>' +
        '<div class="cc-keys">' + KEYS.map(function (k) { var cls = /^[0-9,]$/.test(k[0]) ? "n" : k[0] === "=" ? "eq" : (k[0] === "C" || k[0] === "⌫") ? "cl" : "op"; return '<button type="button" class="cc-k ' + cls + '" data-k="' + E(k[0]) + '">' + E(k[1] || k[0]) + '</button>'; }).join("") + '</div>' +
        '<div class="cc-side"><div class="cc-sh">Тұрақтылар</div><div class="cc-consts">' + CONST.map(function (c) { return '<button type="button" class="cc-c" data-c="' + c[0] + '" title="' + E(c[4]) + '"><b>' + sub(c[1]) + '</b><small>' + fmt(c[2], 6) + (c[3] ? " " + E(c[3]) : "") + '</small></button>'; }).join("") + '</div>' +
        '<div class="cc-sh">Молярлық масса</div><div class="cc-mm"><input class="cc-mf" type="text" placeholder="H2SO4, CuSO4·5H2O" aria-label="Формула"><button type="button" class="cc-mb">M қою</button></div><small class="cc-mo"></small>' +
        '<div class="cc-hist"></div></div></div>';
      var inp = body.querySelector(".cc-in"), out = body.querySelector(".cc-out"), er = body.querySelector(".cc-err"), mf = body.querySelector(".cc-mf"), mo = body.querySelector(".cc-mo"), hi = body.querySelector(".cc-hist");
      inp.value = st.ex;
      function prev() { er.textContent = ""; if (!inp.value.trim()) { out.textContent = st.ans != null ? fmt(st.ans, 8) : "0"; return; } try { var v = evaluate(inp.value.replace(/Ans/g, st.ans != null ? "(" + st.ans + ")" : "0")); out.textContent = "= " + fmt(v, 8); } catch (e) { out.textContent = ""; } }
      function ins(t) { var a = inp.selectionStart != null ? inp.selectionStart : inp.value.length, b = inp.selectionEnd != null ? inp.selectionEnd : a; inp.value = inp.value.slice(0, a) + t + inp.value.slice(b); var p = a + t.length; inp.focus(); try { inp.setSelectionRange(p, p); } catch (e) {} st.ex = inp.value; prev(); }
      function calc() { try { var v = evaluate(inp.value.replace(/Ans/g, st.ans != null ? "(" + st.ans + ")" : "0")); if (!isFinite(v)) throw new Error("Нәтиже шексіз"); st.hist.unshift([inp.value, v]); st.hist = st.hist.slice(0, 5); st.ans = v; out.textContent = "= " + fmt(v, 10); er.textContent = ""; drawHist(); } catch (e) { er.textContent = e.message; } }
      function drawHist() { hi.innerHTML = st.hist.length ? '<div class="cc-sh">Соңғы есептер</div>' + st.hist.map(function (h, i) { return '<button type="button" class="cc-hr" data-h="' + i + '"><span>' + E(h[0]) + '</span><b>' + fmt(h[1], 6) + '</b></button>'; }).join("") : ""; }
      body.querySelector(".cc-keys").addEventListener("click", function (e) {
        var b = e.target.closest("[data-k]"); if (!b) return; var k = b.getAttribute("data-k");
        if (k === "=") calc(); else if (k === "C") { inp.value = ""; st.ex = ""; prev(); inp.focus(); } else if (k === "⌫") { var a = inp.selectionStart || inp.value.length; if (a > 0) { inp.value = inp.value.slice(0, a - 1) + inp.value.slice(a); try { inp.setSelectionRange(a - 1, a - 1); } catch (x) {} } st.ex = inp.value; prev(); inp.focus(); }
        else if (k === "±") { inp.value = "-(" + inp.value + ")"; st.ex = inp.value; prev(); } else if (k === "e^") ins("e"); else ins(k === "10^(" ? "10^(" : k);
      });
      body.querySelector(".cc-consts").addEventListener("click", function (e) { var b = e.target.closest("[data-c]"); if (b) ins(b.getAttribute("data-c")); });
      function addM() { var f = mf.value.trim(); if (!f) return; var m = M(f); if (!isFinite(m)) { mo.textContent = "Формула танылмады. Мысалы: H2SO4, Ca(OH)2, CuSO4·5H2O"; return; } mo.textContent = "M(" + f + ") = " + fmt(m, 6) + " г/моль"; ins("M(" + f.replace(/\s/g, "") + ")"); }
      body.querySelector(".cc-mb").onclick = addM; mf.addEventListener("keydown", function (e) { if (e.key === "Enter") { e.preventDefault(); addM(); } });
      hi.addEventListener("click", function (e) { var b = e.target.closest("[data-h]"); if (!b) return; inp.value = st.hist[+b.getAttribute("data-h")][0]; st.ex = inp.value; prev(); inp.focus(); });
      inp.addEventListener("input", function () { st.ex = inp.value; prev(); });
      inp.addEventListener("keydown", function (e) { if (e.key === "Enter" || e.key === "=") { e.preventDefault(); calc(); } else if (e.key === "Escape") { inp.value = ""; st.ex = ""; prev(); } });
      prev(); drawHist();
    }

    /* ===== 2. Формула бойынша ===== */
    function drawForm() {
      var F = st.f;
      body.innerHTML = '<div class="cc-form"><label class="cc-fl"><span>Формула</span><select class="cc-fs">' + FS.map(function (f) { return '<option value="' + f.id + '"' + (f === F ? " selected" : "") + '>' + E(f.t) + '</option>'; }).join("") + '</select></label>' +
        '<fieldset class="cc-unk"><legend>Нені табамыз?</legend>' + F.v.map(function (v) { return '<label><input type="radio" name="cc-u" value="' + v[0] + '"' + (v[0] === st.unk ? " checked" : "") + '> ' + sub(v[1]) + '</label>'; }).join("") + '</fieldset>' +
        '<div class="cc-vals">' + F.v.filter(function (v) { return v[0] !== st.unk; }).map(function (v) { return '<label class="cc-v"><span>' + sub(v[1]) + '</span><input type="text" inputmode="decimal" data-v="' + v[0] + '" value="' + E(st.vals[F.id + v[0]] || "") + '" placeholder="мән"><em>' + E(v[2]) + '</em></label>'; }).join("") +
        (F.mf && st.unk !== F.mf ? '<label class="cc-v cc-vm"><span>M формуладан</span><input type="text" class="cc-ff" placeholder="мысалы NaCl" value="' + E(st.vals[F.id + "_f"] || "") + '"><button type="button" class="cc-mb2">Қою</button></label>' : '') +
        '</div><button type="button" class="cc-go">Есептеу</button><div class="cc-res" aria-live="polite"></div></div>';
      var res = body.querySelector(".cc-res");
      body.querySelector(".cc-fs").onchange = function () { st.f = FS.filter(function (f) { return f.id === this.value; }, this)[0]; st.unk = st.f.v[0][0]; drawForm(); };
      [].forEach.call(body.querySelectorAll('[name="cc-u"]'), function (r) { r.onchange = function () { st.unk = r.value; drawForm(); }; });
      [].forEach.call(body.querySelectorAll("[data-v]"), function (i) { i.addEventListener("input", function () { st.vals[F.id + i.getAttribute("data-v")] = i.value; }); i.addEventListener("keydown", function (e) { if (e.key === "Enter") go(); }); });
      var mb = body.querySelector(".cc-mb2"); if (mb) mb.onclick = function () { var f = body.querySelector(".cc-ff").value.trim(), m = M(f); st.vals[F.id + "_f"] = f; if (!isFinite(m)) { res.innerHTML = '<p class="cc-warn">Формула танылмады. Мысалы: H2SO4, Ca(OH)2.</p>'; return; } var inM = body.querySelector('[data-v="' + F.mf + '"]'); if (inM) { inM.value = String(+m.toFixed(3)).replace(".", ","); st.vals[F.id + F.mf] = inM.value; } res.innerHTML = '<p class="cc-ok">M(' + E(f) + ') = ' + fmt(m, 6) + ' г/моль — атомдық массалардың қосындысы.</p>'; };
      body.querySelector(".cc-go").onclick = go;
      function go() {
        var x = {}, miss = [];
        F.v.forEach(function (v) { if (v[0] === st.unk) return; var n = num(st.vals[F.id + v[0]]); if (!isFinite(n)) miss.push(v[1]); x[v[0]] = n; });
        if (miss.length) { res.innerHTML = '<p class="cc-warn">Мәнін жазыңыз: ' + miss.map(sub).join(", ") + '</p>'; return; }
        var r = F.s[st.unk](x), U = F.v.filter(function (v) { return v[0] === st.unk; })[0];
        if (!isFinite(r)) { res.innerHTML = '<p class="cc-warn">Есептеу мүмкін емес: нөлге бөлу не теріс саннан логарифм. Мәндерді тексеріңіз.</p>'; return; }
        var lhs = sub(U[1]), rhs = F.f[st.unk], subst = rhs;
        /* мәндерді формулаға қою */
        var names = F.v.slice().sort(function (a, b) { return b[1].length - a[1].length; });
        [["N_A", CV.NA, "моль⁻¹"], ["V_m", CV.Vm, "л/моль"], ["R", CV.R, "Дж/(моль·К)"]].forEach(function (c) { subst = subst.split(c[0]).join("(" + fmt(c[1], 6) + " " + c[2] + ")"); });
        names.forEach(function (v) { if (v[0] === st.unk) return; var lab = v[1].replace(/_([0-9])/, function (_, d) { return "₀₁₂₃₄₅₆₇₈₉"[+d]; }); var val = fmt(x[v[0]], 6) + (v[2] && v[2] !== "%" ? " " + v[2] : ""); subst = subst.split(lab).join("(" + val + ")"); if (lab.indexOf("[") === 0) subst = subst.split(lab).join("(" + val + ")"); });
        var warn = F.chk ? F.chk(x, r, st.unk) : null;
        res.innerHTML = '<div class="cc-ans"><span>' + lhs + ' =</span><b>' + fmt(r, 5) + '</b><em>' + E(U[2]) + '</em></div>' +
          '<ol class="cc-steps"><li><b>Формула:</b> ' + sub(F.t.split(": ").pop()) + '</li><li><b>Белгісізді өрнектейміз:</b> ' + lhs + ' = ' + sub(rhs) + '</li><li><b>Мәндерді қоямыз:</b> ' + lhs + ' = ' + sub(subst) + '</li><li><b>Есептейміз:</b> ' + lhs + ' = <b>' + fmt(r, 5) + ' ' + E(U[2]) + '</b></li></ol>' +
          (warn ? '<p class="cc-warn">' + E(warn) + '</p>' : '') + '<div class="cc-why"><b>Неге олай?</b><p>' + E(F.why) + '</p></div>';
      }
    }
    draw();
  };
  try {
    var css = '.cc{margin:18px 0;padding:16px;border-radius:18px;border:1px solid var(--line,#dfe4e7);background:var(--surface,#fff)}.cc-h{display:flex;justify-content:space-between;align-items:center;gap:10px;flex-wrap:wrap;margin-bottom:12px}.cc-h h2{font-size:18px;margin:0}.cc-tabs{display:flex;gap:2px;padding:3px;border-radius:12px;background:var(--surface2,rgba(127,127,127,.12))}.cc-tabs button{min-height:38px;padding:0 14px;border:0;border-radius:9px;background:transparent;color:inherit;font:inherit;font-size:14px;font-weight:600;cursor:pointer}.cc-tabs [aria-selected="true"]{background:var(--acc,#0f766e);color:#fff}' +
      '.cc-calc{display:grid;grid-template-columns:minmax(0,1.2fr) minmax(0,1fr);grid-template-areas:"d s" "k s";gap:12px}.cc-disp{grid-area:d;display:grid;gap:2px;padding:10px 12px;border-radius:12px;background:#0f1c24;color:#e9f3f7}.cc-in{width:100%;border:0;background:transparent;color:inherit;font:500 18px/1.3 ui-monospace,Menlo,Consolas,monospace;outline:none}.cc-out{font:700 26px/1.2 ui-monospace,Menlo,Consolas,monospace;text-align:right;color:#ffd54a;min-height:32px;overflow-wrap:anywhere}.cc-err{color:#ff8a80;min-height:16px;font-size:12.5px}.cc-keys{grid-area:k;display:grid;grid-template-columns:repeat(6,1fr);gap:6px}.cc-k{min-height:46px;border:1px solid var(--line,#dfe4e7);border-radius:10px;background:var(--surface,#fff);color:inherit;font:inherit;font-size:16px;font-weight:600;cursor:pointer}.cc-k.n{background:var(--surface2,#f3f5f6)}.cc-k.op{color:var(--acc,#0f766e)}.cc-k.eq{background:var(--acc,#0f766e);color:#fff;border-color:transparent}.cc-k.cl{color:#c0392b}.cc-k:active{transform:scale(.97)}' +
      '.cc-side{grid-area:s;display:grid;gap:6px;align-content:start}.cc-sh{font-size:11.5px;font-weight:700;letter-spacing:.05em;text-transform:uppercase;color:var(--ink3,#6b7b85);margin-top:4px}.cc-consts{display:grid;grid-template-columns:repeat(auto-fill,minmax(112px,1fr));gap:6px}.cc-c{display:grid;gap:1px;text-align:left;padding:6px 8px;min-height:44px;border:1px solid var(--line,#dfe4e7);border-radius:10px;background:var(--surface,#fff);color:inherit;font:inherit;cursor:pointer}.cc-c b{font-size:14px}.cc-c small{font-size:11px;color:var(--ink3,#6b7b85)}.cc-c:hover,.cc-k:hover{border-color:var(--acc,#0f766e)}.cc-mm{display:flex;gap:6px}.cc-mm input,.cc-v input,.cc-fs{flex:1;min-width:0;min-height:42px;padding:6px 10px;border:1px solid var(--line,#cfd6da);border-radius:10px;background:var(--surface,#fff);color:inherit;font:inherit;font-size:15px}.cc-mb,.cc-mb2,.cc-go{min-height:42px;padding:0 14px;border:0;border-radius:10px;background:var(--acc,#0f766e);color:#fff;font:inherit;font-weight:700;cursor:pointer}.cc-mo{font-size:12.5px;color:var(--ink2,#41505a)}.cc-hr{display:flex;justify-content:space-between;gap:8px;width:100%;padding:6px 8px;border:0;border-bottom:1px dashed var(--line,#dfe4e7);background:transparent;color:inherit;font:inherit;font-size:13px;cursor:pointer;text-align:left}.cc-hr span{overflow:hidden;text-overflow:ellipsis;white-space:nowrap}' +
      '.cc-form{display:grid;gap:12px;max-width:760px}.cc-fl{display:grid;gap:4px;font-size:13px;font-weight:600}.cc-unk{display:flex;flex-wrap:wrap;gap:6px;border:0;padding:0;margin:0}.cc-unk legend{font-size:13px;font-weight:600;margin-bottom:6px}.cc-unk label{display:flex;align-items:center;gap:6px;min-height:38px;padding:0 12px;border:1px solid var(--line,#dfe4e7);border-radius:999px;cursor:pointer;font-size:14px}.cc-unk label:has(input:checked){background:var(--acc,#0f766e);color:#fff;border-color:transparent}.cc-vals{display:grid;gap:8px}.cc-v{display:grid;grid-template-columns:120px minmax(0,1fr) auto;align-items:center;gap:8px;font-size:14px}.cc-v em{font-style:normal;color:var(--ink3,#6b7b85);min-width:60px}.cc-vm{grid-template-columns:120px minmax(0,1fr) auto}.cc-go{justify-self:start;padding:0 26px}.cc-ans{display:flex;align-items:baseline;gap:8px;flex-wrap:wrap;padding:12px 14px;border-radius:12px;background:#0f1c24;color:#e9f3f7;font-size:16px}.cc-ans b{font-size:28px;color:#ffd54a}.cc-ans em{font-style:normal;opacity:.8}.cc-steps{margin:10px 0 0;padding-left:22px;display:grid;gap:6px;font-size:14.5px;line-height:1.5}.cc-why{margin-top:10px;padding:10px 12px;border-radius:12px;background:var(--surface2,rgba(15,118,110,.07));border-left:4px solid var(--acc,#0f766e)}.cc-why p{margin:4px 0 0;font-size:14px;line-height:1.55}.cc-warn{margin:8px 0 0;padding:8px 10px;border-radius:10px;background:#fff4e0;color:#7a4a00;font-size:13.5px}.cc-ok{margin:0;font-size:13.5px;color:var(--ink2,#41505a)}' +
      '.cc button:focus-visible,.cc input:focus-visible,.cc select:focus-visible{outline:3px solid #7fe0ff;outline-offset:1px}@media (max-width:760px){.cc-calc{grid-template-columns:1fr;grid-template-areas:"d" "k" "s"}.cc{padding:12px}.cc-v{grid-template-columns:90px minmax(0,1fr) auto}}';
    var s = document.createElement("style"); s.textContent = css; document.head.appendChild(s);
  } catch (e) {}
})();
