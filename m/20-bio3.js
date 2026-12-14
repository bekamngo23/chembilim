/* BIO3-BEGIN */
/* chembilim · Биохимия: аминқышқылын титрлеу және ДНҚ → ақуыз (V240).
   VIZ.aa_tit — pH, заряд, титрлеу қисығы, pI; VIZ.dna_mut — кодондарды оқу және мутация түрлері.
   pKa мәндері: NKU CHE 311 аминқышқылдар кестесі (b_prot сабағындағы глицин мәндерімен бірдей). Генетикалық код — стандартты (NCBI 1-кесте).
   ph-* стильдері vendor/phase.js-те. */
(function boot(n) {
  if (window.CHB_BIO3) return;
  if (typeof CRS === "undefined" || !CRS.bio || typeof VIZ === "undefined" || !CRS.bio.L.some(function (l) { return l.id === "b_nuc"; })) { if ((n || 0) < 400) setTimeout(function () { boot((n || 0) + 1); }, 50); return; }
  function c(v, d) { var s = v.toFixed(d); if (+s === 0) s = s.replace("-", ""); return s.replace(".", ",").replace(/^-/, "−"); }
  function press(el, at, v) { [].forEach.call(el.querySelectorAll("[" + at + "]"), function (b) { b.setAttribute("aria-pressed", String(b.getAttribute(at) === String(v))); }); }

  /* ---------------- 1. Аминқышқылын титрлеу ---------------- */
  /* [атауы, pKa(COOH), pKa(NH3+), бүйір pKa|0, бүйір топтың заряды протонданғанда, протонданған түрі, депротонданған түрі] */
  var AA = {
    Gly: ["глицин", 2.34, 9.60, 0, 0, "H", "H"],
    Ala: ["аланин", 2.34, 9.69, 0, 0, "CH₃", "CH₃"],
    Asp: ["аспарагин қышқылы", 1.88, 9.60, 3.65, 0, "CH₂–COOH", "CH₂–COO⁻"],
    Glu: ["глутамин қышқылы", 2.19, 9.67, 4.25, 0, "(CH₂)₂–COOH", "(CH₂)₂–COO⁻"],
    His: ["гистидин", 1.82, 9.17, 6.00, 1, "CH₂–имидазол–H⁺", "CH₂–имидазол"],
    Lys: ["лизин", 2.18, 8.95, 10.53, 1, "(CH₂)₄–NH₃⁺", "(CH₂)₄–NH₂"],
    Arg: ["аргинин", 2.17, 9.04, 12.48, 1, "(CH₂)₃–гуанидин–H⁺", "(CH₂)₃–гуанидин"],
    Tyr: ["тирозин", 2.20, 9.11, 10.07, 0, "CH₂–C₆H₄–OH", "CH₂–C₆H₄–O⁻"]
  };
  function fr(pH, pk) { return 1 / (1 + Math.pow(10, pH - pk)); } /* протонданған үлесі */
  function charge(a, pH) { return -(1 - fr(pH, a[1])) + fr(pH, a[2]) + (a[3] ? a[4] - (1 - fr(pH, a[3])) : 0); }
  function pI(a) { var lo = 0, hi = 14, m; for (var i = 0; i < 50; i++) { m = (lo + hi) / 2; if (charge(a, m) > 0) lo = m; else hi = m; } return lo; }
  function pks(a) { return [["–COOH", a[1]], ["–NH₃⁺", a[2]]].concat(a[3] ? [["R тобы", a[3]]] : []).sort(function (x, y) { return x[1] - y[1]; }); }
  window.CHB_AA = { AA: AA, charge: charge, pI: pI };
  VIZ.aa_tit = function (el) {
    var id = "Gly", pH = 7, W = 400, H = 300, X0 = 44, X1 = 388, Y0 = 12, Y1 = 254, gm = null;
    el.innerHTML = '<div class="ph aa"><div class="ph-seg" role="group" aria-label="Аминқышқылы">' + Object.keys(AA).map(function (k) { return '<button type="button" data-a="' + k + '"><b>' + k + "</b> " + AA[k][0] + "</button>"; }).join("") + '</div>' +
      '<div class="ph-two"><div><svg class="ph-svg" viewBox="0 0 ' + W + " " + H + '" role="img" aria-label="Титрлеу қисығы: pH пен қосылған OH⁻ мөлшері"></svg><div class="ph-ctl aa-c"><label>pH: <output class="aa-o"></output><input type="range" aria-label="pH" min="0" max="14" step="0.05"></label></div></div>' +
      '<div class="ph-side"><svg class="aa-m" viewBox="0 0 300 190" role="img" aria-label="Молекуланың басым түрі"></svg><p class="ph-now" aria-live="polite"></p><dl class="ph-dl"></dl><div class="aa-e" aria-hidden="true"><span>катод −</span><i></i><span>+ анод</span></div></div></div>' +
      '<div class="ph-bt"><button type="button" class="btn aa-pi">pI-ге қою</button><button type="button" class="btn aa-q">Тапсырма беру</button></div><div class="ph-msg" aria-live="polite"><p>Сырғытпаны жылжытып, қай топ қай pH-та протонын беретінін бақылаңыз.</p></div>' +
      '<p class="ph-cap">Көлденең жазық бөліктер — буферлік аймақтар: ортасында pH = pK<sub>a</sub> (үзік сызықтар). Заряд Гендерсон–Хассельбальх теңдеуімен есептелген. Қисықта бос H⁺ пен OH⁻-ға кететін титрант ескерілмеген.</p></div>';
    var $ = function (q) { return el.querySelector(q); }, svg = $(".ph-svg"), inp = $("input"), msg = $(".ph-msg");
    function show() {
      var a = AA[id], q = charge(a, pH), qm = 1 + a[4], N = a[3] ? 3 : 2, p = pI(a), sx = function (v) { return X0 + v / N * (X1 - X0); }, sy = function (v) { return Y1 - v / 14 * (Y1 - Y0); }, s = "", i, d = [];
      press(el, "data-a", id); inp.value = pH; $(".aa-o").textContent = c(pH, 2);
      [0, 2, 4, 6, 8, 10, 12, 14].forEach(function (v) { s += '<path class="ph-gr" d="M' + X0 + " " + sy(v) + "H" + X1 + '"/><text class="ph-n e" x="' + (X0 - 8) + '" y="' + (sy(v) + 4) + '">' + v + "</text>"; });
      for (i = 0; i <= N; i++) s += '<path class="ph-tk1" d="M' + sx(i) + " " + Y1 + 'v5"/><text class="ph-n' + (i === N ? " s" : "") + '" x="' + (i === N ? X1 + 4 : sx(i)) + '" y="' + (Y1 + 19) + '">' + i + "</text>";
      for (i = 0; i <= 280; i++) { var h = i / 20; d.push(sx(qm - charge(a, h)).toFixed(1) + " " + sy(h).toFixed(1)); }
      s += '<path class="ph-ln" d="M' + d.join("L") + '"/><path class="ph-ax" d="M' + X0 + " " + Y0 + "V" + Y1 + "H" + X1 + '"/><text class="ph-n" x="' + (X0 + X1) / 2 + '" y="' + (Y1 + 39) + '">Қосылған OH⁻, моль / моль аминқышқылы</text><text class="ph-n l" x="0" y="' + (Y0 + Y1) / 2 + '">pH</text>';
      pks(a).forEach(function (k, j) { s += '<path class="ph-ds" d="M' + X0 + " " + sy(k[1]) + "H" + sx(j + .5) + '"/><text class="ph-n l aa-k" x="' + (X0 + 5) + '" y="' + (sy(k[1]) + (j && k[1] - pks(a)[j - 1][1] < 1.2 ? -5 : j < N - 1 && pks(a)[j + 1][1] - k[1] < 1.2 ? 14 : -5)) + '">' + k[0] + ": " + c(k[1], 2) + "</text>"; });
      s += '<circle class="aa-p" cx="' + sx(qm) + '" cy="' + sy(p) + '" r="5"/><text class="ph-n l aa-pt" x="' + (sx(qm) + 10) + '" y="' + (sy(p) + 14) + '">pI = ' + c(p, 2) + '</text><circle class="ph-d aa-d" cx="' + sx(qm - q) + '" cy="' + sy(pH) + '" r="8"/>';
      svg.innerHTML = s;
      var fc = fr(pH, a[1]), fn = fr(pH, a[2]), f3 = a[3] ? fr(pH, a[3]) : 1, R = f3 >= .5 ? a[5] : a[6];
      function g(x, y, t, f, an) { var pr = f == null ? "" : '<tspan class="sm" x="' + x + '" dy="18">протонданған: ' + (f > .995 ? "100" : f < .005 ? "0" : Math.round(f * 100)) + " %</tspan>"; return '<text class="aa-t ' + (/⁺/.test(t) ? "pos" : /⁻/.test(t) ? "neg" : "") + '" text-anchor="' + an + '" x="' + x + '" y="' + y + '">' + t + pr + "</text>"; }
      $(".aa-m").innerHTML = '<path class="aa-b" d="M108 62H130M171 62H192M150 78V108"/><text class="aa-t" text-anchor="middle" x="150" y="69">CH</text>' + g(102, 69, fn >= .5 ? "H₃N⁺" : "H₂N", null, "end") + g(198, 69, fc >= .5 ? "COOH" : "COO⁻", null, "start") + g(150, 128, R, null, "middle") +
        '<text class="aa-s" x="4" y="96"><tspan>–NH₃⁺ түрі: ' + Math.round(fn * 100) + ' %</tspan></text><text class="aa-s" text-anchor="end" x="296" y="96">–COOH түрі: ' + Math.round(fc * 100) + " %</text>" + (a[3] ? '<text class="aa-s" text-anchor="middle" x="150" y="150">R тобының протонданған түрі: ' + Math.round(f3 * 100) + " %</text>" : '<text class="aa-s" text-anchor="middle" x="150" y="150">R тобы ионданбайды</text>');
      var z = Math.abs(q) < .05 ? 0 : q > 0 ? 1 : -1;
      var nw = z ? (z > 0 ? "Орташа заряды оң" : "Орташа заряды теріс") : "Орташа заряды нөлге жуық"; if ($(".ph-now").textContent !== nw) $(".ph-now").textContent = nw;
      $(".ph-dl").innerHTML = "<dt>Орташа заряд</dt><dd>" + (q > .005 ? "+" : "") + c(q, 2) + "</dd><dt>Изоэлектрлік нүкте</dt><dd>" + c(p, 2) + "</dd><dt>Электр өрісінде</dt><dd>" + (z ? (z > 0 ? "катодқа жылжиды" : "анодқа жылжиды") : "жылжымайды") + "</dd>";
      $(".aa-e i").style.setProperty("--x", 50 - Math.max(-1, Math.min(1, q / 2)) * 42 + "%");
    }
    function say(k, h) { msg.className = "ph-msg " + k; msg.innerHTML = "<p>" + h + "</p>"; }
    function check() { if (!gm || gm.done) return; var a = AA[id], q = charge(a, pH); if (id === gm.id && gm.f(a, q, pH)) { gm.done = 1; say("ok", "<b>Дұрыс.</b> " + gm.w(a)); $(".aa-q").textContent = "Келесі тапсырма"; } }
    var QS = [
      { id: "Ala", q: "Аланиннің электр өрісінде жылжымайтын pH мәнін табыңыз.", f: function (a, q, h) { return Math.abs(h - pI(a)) < .16; }, w: function (a) { return "pI = (2,34 + 9,69) / 2 = " + c(pI(a), 2) + "."; } },
      { id: "Lys", q: "Лизиннің орташа зарядын +1,5-ке жеткізіңіз.", f: function (a, q) { return Math.abs(q - 1.5) < .04; }, w: function () { return "Заряд +2-ден +1-ге түсетін аралықтың ортасы: pH ≈ pK<sub>a1</sub> = 2,18. Карбоксил тобының жартысы протонын берген."; } },
      { id: "Glu", q: "Глутамин қышқылы қай pH-та бейтарап болады? Неге 7-ден төмен екенін ойланыңыз.", f: function (a, q, h) { return Math.abs(h - pI(a)) < .12; }, w: function (a) { return "pI = (2,19 + 4,25) / 2 = " + c(pI(a), 2) + ": бейтарап түрдің екі жағында екі карбоксил тобының pK<sub>a</sub>-сы тұр."; } },
      { id: "His", q: "Гистидиннің имидазол тобы дәл жартылай протонданатын pH-ты табыңыз.", f: function (a, q, h) { return Math.abs(h - 6) < .08; }, w: function () { return "pH = pK<sub>a</sub> = 6,00. Бұл мән физиологиялық pH-қа жақын, сондықтан гистидин ферменттерде протонды беріп те, алып та тұрады."; } }
    ], qi = -1;
    inp.oninput = function () { pH = +this.value; show(); check(); };
    $(".aa-pi").onclick = function () { pH = Math.round(pI(AA[id]) * 100) / 100; show(); check(); };
    $(".aa-q").onclick = function () { qi = (qi + 1) % QS.length; gm = { id: QS[qi].id, f: QS[qi].f, w: QS[qi].w }; id = gm.id; pH = 7; say("", "<b>Тапсырма.</b> " + QS[qi].q); show(); };
    el.addEventListener("click", function (ev) { var b = ev.target.closest("[data-a]"); if (b) { id = b.getAttribute("data-a"); if (gm && gm.id !== id) { gm = null; say("", "Сырғытпаны жылжытып, қай топ қай pH-та протонын беретінін бақылаңыз."); } show(); } });
    show();
  };

  /* ---------------- 2. ДНҚ → ақуыз ---------------- */
  var NT = "TCAG", CODE = "FFLLSSSSYY**CC*WLLLLPPPPHHQQRRRRIIIMTTTTNNKKSSRRVVVVAAAADDEEGGGG";
  var A3 = { A: ["Ala", "аланин"], R: ["Arg", "аргинин"], N: ["Asn", "аспарагин"], D: ["Asp", "аспарагин қышқылы"], C: ["Cys", "цистеин"], Q: ["Gln", "глутамин"], E: ["Glu", "глутамин қышқылы"], G: ["Gly", "глицин"], H: ["His", "гистидин"], I: ["Ile", "изолейцин"], L: ["Leu", "лейцин"], K: ["Lys", "лизин"], M: ["Met", "метионин"], F: ["Phe", "фенилаланин"], P: ["Pro", "пролин"], S: ["Ser", "серин"], T: ["Thr", "треонин"], W: ["Trp", "триптофан"], Y: ["Tyr", "тирозин"], V: ["Val", "валин"], "*": ["СТОП", "тоқтау кодоны"] };
  function aaOf(cd) { return CODE.charAt(16 * NT.indexOf(cd[0]) + 4 * NT.indexOf(cd[1]) + NT.indexOf(cd[2])); }
  function prot(d) { if (d.slice(0, 3) !== "ATG") return null; var o = "", i, a; for (i = 0; i + 3 <= d.length; i += 3) { a = aaOf(d.substr(i, 3)); o += a; if (a === "*") break; } return o; }
  function cmp(o, m) {
    if (o === m) return ["Өзгеріс жоқ", "Нуклеотидті басып, оны ауыстырып көріңіз."];
    var P = prot(o), Q = prot(m), df = Math.abs(o.length - m.length) % 3;
    if (!Q) return ["Старт-кодон жоғалды", "AUG жоқ болса, рибосома синтезді осы жерден бастай алмайды."];
    if (P === Q) return ["Үнсіз мутация", "Кодон өзгерді, бірақ сол аминқышқылын кодтайды: генетикалық код артық, бір аминқышқылына бірнеше кодон сәйкес келеді."];
    if (df) return ["Оқу рамкасының жылжуы", "Қосылған не жойылған нуклеотидтер саны 3-ке еселі емес, сондықтан мутациядан кейінгі кодондар басқаша оқылады."];
    if (Q.indexOf("*") >= 0 && (P.indexOf("*") < 0 || Q.length < P.length) && o.length === m.length) return ["Нонсенс-мутация", "Аминқышқылының орнына тоқтау кодоны пайда болды: ақуыз ерте үзіледі."];
    if (o.length !== m.length) return ["Рамка сақталған қосылу не жойылу", "Өзгеріс 3 нуклеотидке еселі: ақуызға аминқышқылы қосылды не одан түсіп қалды, қалған бөлігі сол күйінде оқылады."];
    if (P.indexOf("*") >= 0 && Q.indexOf("*") < 0) return ["Стоп-кодон жоғалды", "Рибосома осы жерде тоқтамай, тізбекті әрі қарай ұзартады."];
    return ["Миссенс-мутация", "Бір аминқышқылы екіншісіне ауысты. Әсері екеуінің қасиеті қаншалықты өзгеше екеніне байланысты."];
  }
  window.CHB_DNA = { aaOf: aaOf, prot: prot, cmp: cmp };
  var HBB = "ATGGTGCATCTGACTCCTGAGGAGAAGTCTTAA";
  VIZ.dna_mut = function (el) {
    var o = HBB, d = HBB, sel = -1;
    var PR = [["Бастапқы тізбек", HBB], ["Орақ тәрізді жасуша", HBB.slice(0, 19) + "T" + HBB.slice(20)], ["Үнсіз", HBB.slice(0, 20) + "A" + HBB.slice(21)], ["Нонсенс", HBB.slice(0, 18) + "T" + HBB.slice(19)], ["Рамка жылжуы", HBB.slice(0, 7) + HBB.slice(8)]];
    el.innerHTML = '<div class="ph dn"><div class="ph-seg" role="group" aria-label="Дайын мысалдар">' + PR.map(function (p, i) { return '<button type="button" data-p="' + i + '">' + p[0] + "</button>"; }).join("") + '</div><div class="dn-k"><span><b>ДНҚ</b> кодтаушы тізбек, 5′→3′</span><span><b>мРНҚ</b></span><span><b>Ақуыз</b> N-ұшынан C-ұшына</span></div><div class="dn-w"></div>' +
      '<div class="dn-ed" role="group" aria-label="Таңдалған нуклеотидті өзгерту"><span class="dn-l"></span><div class="ph-bt"><button type="button" class="btn" data-n="A">A</button><button type="button" class="btn" data-n="T">T</button><button type="button" class="btn" data-n="G">G</button><button type="button" class="btn" data-n="C">C</button><button type="button" class="btn" data-n="+">Алдына A қосу</button><button type="button" class="btn" data-n="-">Жою</button></div></div>' +
      '<div class="ph-msg" aria-live="polite"></div><dl class="dn-r"></dl><p class="ph-cap">Бастапқы тізбек: адамның β-глобин генінің алғашқы он кодоны, соңына көрнекілік үшін тоқтау кодоны (TAA) қосылған. мРНҚ кодтаушы тізбекпен бірдей, тек T орнында U. Метионин дайын β-глобиннен кесіліп тасталады, сондықтан 7-кодон ақуызда 6-орынға сәйкес келеді.</p></div>';
    var $ = function (q) { return el.querySelector(q); }, w = $(".dn-w");
    function show(foc) {
      var s = "", i, stop = prot(d) === null, P = prot(o), k;
      for (i = 0; i < d.length; i += 3) {
        var cd = d.substr(i, 3), full = cd.length === 3, a = full ? aaOf(cd) : "", ob = o.substr(i, 3), ch = full && !stop && a !== (P.charAt(i / 3) || "");
        s += '<div class="dn-c' + (stop || !full ? " off" : "") + '"><div class="dn-d">';
        for (k = 0; k < cd.length; k++) s += '<button type="button" data-i="' + (i + k) + '" class="n' + cd[k] + (cd[k] !== ob[k] ? " ch" : "") + '" aria-pressed="' + (sel === i + k) + '" aria-label="' + (i + k + 1) + "-нуклеотид: " + cd[k] + (cd[k] !== ob[k] ? ", өзгерген" : "") + '">' + cd[k] + "</button>";
        s += '</div><div class="dn-m">' + cd.replace(/T/g, "U") + '</div><div class="dn-a' + (ch ? " ch" : "") + (a === "*" ? " st" : "") + '"' + (full ? ' title="' + A3[a][1] + '"' : "") + ">" + (stop || !full ? "–" : A3[a][0]) + "</div><small>" + (i / 3 + 1) + "</small></div>";
        if (a === "*") stop = true;
      }
      w.innerHTML = s;
      if (foc) { var f = w.querySelector('[data-i="' + sel + '"]'); if (f) f.focus({ preventScroll: true }); }
      $(".dn-l").textContent = sel < 0 ? "Өзгерту үшін ДНҚ-дағы нуклеотидті басыңыз." : sel + 1 + "-нуклеотид таңдалды (" + d[sel] + "). Неге ауыстырамыз?";
      [].forEach.call(el.querySelectorAll("[data-n]"), function (b) { var v = b.getAttribute("data-n"); b.disabled = sel < 0 || v === d[sel] || (v === "+" && d.length >= 45) || (v === "-" && d.length <= 9); });
      press(el, "data-p", PR.map(function (p) { return p[1]; }).indexOf(d));
      var r = cmp(o, d), q = prot(d), sk = d === PR[1][1];
      $(".ph-msg").className = "ph-msg" + (d === o ? "" : r[0] === "Үнсіз мутация" ? " ok" : " no");
      $(".ph-msg").innerHTML = "<p><b>" + r[0] + ".</b> " + (sk ? "GAG → GTG: теріс зарядты глутамин қышқылының орнына полярсыз валин келді. Оттексіз гемоглобин молекулалары бір-біріне жабысып, эритроцит орақ пішініне келеді." : r[1]) + "</p>";
      function seq(x) { return x === null ? "түзілмейді" : x.split("").filter(function (z) { return z !== "*"; }).map(function (z) { return A3[z][0]; }).join("–"); }
      $(".dn-r").innerHTML = "<dt>Бастапқы ақуыз</dt><dd>" + seq(P) + "</dd><dt>Қазіргі ақуыз</dt><dd>" + seq(q) + "</dd>";
    }
    el.addEventListener("click", function (ev) {
      var b = ev.target.closest("button"); if (!b) return;
      if (b.hasAttribute("data-p")) { d = PR[+b.getAttribute("data-p")][1]; sel = -1; show(); }
      else if (b.hasAttribute("data-i")) { var i = +b.getAttribute("data-i"); sel = sel === i ? -1 : i; show(1); }
      else if (b.hasAttribute("data-n") && sel >= 0) { var v = b.getAttribute("data-n"); d = v === "-" ? d.slice(0, sel) + d.slice(sel + 1) : v === "+" ? d.slice(0, sel) + "A" + d.slice(sel) : d.slice(0, sel) + v + d.slice(sel + 1); if (sel >= d.length) sel = d.length - 1; show(1); }
    });
    show();
  };

  var DK = "--aa-p:#ff9b9b;--aa-n:#9dbcff;--dn-a:#1f4030;--dn-t:#4a2c2c;--dn-g:#453a1c;--dn-c:#24364f", css = ".aa,.dn{--aa-p:#b91c1c;--aa-n:#1d4ed8;--dn-a:#dcefe2;--dn-t:#f6dfdf;--dn-g:#f5ebcc;--dn-c:#dde7f5}:root[data-theme=dark] .aa,:root[data-theme=dark] .dn{" + DK + "}@media (prefers-color-scheme:dark){:root:not([data-theme=light]) .aa,:root:not([data-theme=light]) .dn{" + DK + "}}" +
    ".aa .ph-ctl.aa-c{grid-template-columns:1fr}.aa-k{font-size:12px!important;paint-order:stroke;stroke:var(--bench,#f7f8fa);stroke-width:4px;stroke-linejoin:round}.aa-p{fill:var(--surface,#fff);stroke:var(--ink,#1a2a33);stroke-width:2}.aa-pt{font-weight:700!important}.aa-d{fill:var(--pa,#0f766e)!important}" +
    ".aa-m{display:block;width:100%;max-width:340px;margin:0 auto}.aa-b{stroke:var(--ink,#1a2a33);stroke-width:2.2;fill:none;stroke-linecap:round}.aa-t{font:600 20px var(--f-read,system-ui);fill:var(--ink,#1a2a33)}.aa-t.pos{fill:var(--aa-p)}.aa-t.neg{fill:var(--aa-n)}.aa-s{font:500 13px var(--f-read,system-ui);fill:var(--ink2,#4b5b64)}" +
    ".aa-e{display:flex;align-items:center;gap:8px;font-size:14px;color:var(--ink2,#4b5b64);margin-top:12px;white-space:nowrap}.aa-e i{flex:1;height:20px;position:relative;border-radius:10px;border:1px solid var(--line,#dfe4e7)}.aa-e i::after{content:'';position:absolute;top:2px;left:calc(var(--x,50%) - 7px);width:14px;height:14px;border-radius:50%;background:var(--pa,#0f766e);transition:left .25s}@media (prefers-reduced-motion:reduce){.aa-e i::after{transition:none}}" +
    ".dn-k{display:flex;flex-wrap:wrap;gap:2px 16px;font-size:14px;color:var(--ink2,#4b5b64);margin:4px 0 8px}.dn-w{display:flex;flex-wrap:wrap;gap:12px 8px}.dn-c{text-align:center;border:1px solid var(--line,#dfe4e7);border-radius:8px;padding:4px}.dn-c small{font-size:12px;color:var(--ink3,#6b7b85)}.dn-c.off .dn-m,.dn-c.off .dn-a{opacity:.45}" +
    ".dn-d{display:flex;gap:2px}.dn-d button{width:32px;min-height:44px;padding:0;border:1px solid transparent;border-radius:5px;font:700 17px var(--f-read,system-ui);color:var(--ink,#1a2a33);cursor:pointer}.dn-d .nA{background:var(--dn-a)}.dn-d .nT{background:var(--dn-t)}.dn-d .nG{background:var(--dn-g)}.dn-d .nC{background:var(--dn-c)}.dn-d .ch{text-decoration:underline;text-decoration-thickness:3px;text-underline-offset:4px}.dn-d [aria-pressed=true]{border-color:var(--pa,#0f766e);box-shadow:0 0 0 2px var(--pa,#0f766e)}.dn-d button:focus-visible{outline:2px solid var(--pa,#0f766e);outline-offset:2px}" +
    ".dn-m{font:600 15px ui-monospace,Menlo,monospace;letter-spacing:.35em;margin:6px -.35em 2px 0;color:var(--ink2,#4b5b64)}.dn-a{font-weight:700;border-radius:5px;padding:2px 0}.dn-a.ch{background:var(--dn-t)}.dn-a.st{font-size:14px;line-height:1.7}.dn-ed{margin-top:14px}.dn-l{display:block;font-weight:600}.dn-ed .btn{min-width:48px}.dn-r{margin:8px 0;display:grid;gap:2px 16px}.dn-r dt{font-size:14px;color:var(--ink2,#4b5b64)}.dn-r dd{margin:0 0 6px;font-weight:600;overflow-wrap:anywhere}";
  var stl = document.createElement("style"); stl.textContent = css; document.head.appendChild(stl);

  /* ---------------- Сабақтарға қосу ---------------- */
  function les(id) { return CRS.bio.L.filter(function (l) { return l.id === id; })[0]; }
  function after(l, t, has, add) { var at = -1; l.body.forEach(function (b, i) { if (b.t === t && JSON.stringify(b).indexOf(has) >= 0) at = i; }); if (at < 0) at = l.body.length - 1; l.body.splice.apply(l.body, [at + 1, 0].concat(add)); }
  after(les("b_prot"), "note", "екі кіші pK", [{ t: "viz", id: "aa_tit" }]);
  after(les("b_nuc"), "note", "5′→3′", [
    { t: "h", x: "Генетикалық код және мутациялар" },
    { t: "p", x: "Рибосома мРНҚ-ны AUG старт-кодонынан бастап үш-үштен оқиды, UAA, UAG не UGA кодонында тоқтайды. **Мутация** — ДНҚ реттілігінің өзгеруі. Оның әсері кодонның қалай өзгергеніне байланысты."},
    { t: "ul", x: ["**Үнсіз:** кодон басқа, аминқышқылы сол.", "**Миссенс:** бір аминқышқылы екіншісіне ауысады.", "**Нонсенс:** аминқышқылының орнына тоқтау кодоны келеді.", "**Рамка жылжуы:** 3-ке еселі емес нуклеотид қосылады не жойылады, әрі қарайғы кодондардың бәрі өзгереді."] },
    { t: "viz", id: "dna_mut" }]);
  les("b_nuc").key.push("Мутация");
  les("b_nuc").check.push(["GAG кодоны TAG-қа өзгерді. Бұл қандай мутация?", "Нонсенс", "Үнсіз", "Миссенс", "Рамка жылжуы", "мРНҚ-дағы UAG — тоқтау кодоны, ақуыз ерте үзіледі."]);

  function img(b) { return "data:image/svg+xml," + encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 180"><rect width="320" height="180" fill="#0c1622"/>' + b + "</svg>"); }
  var SX = window.CHB_SIMX = window.CHB_SIMX || [], G = "Биохимия";
  SX.push({ id: "aatit", grp: G, t: "Аминқышқылын титрлеу", short: "Титрлеу, pI", d: "pH-ты өзгертіп, аминқышқылының зарядын, титрлеу қисығын және изоэлектрлік нүктесін көріңіз.", img: img('<path d="M40 16V158H296" fill="none" stroke="#7d8d99" stroke-width="2"/><path d="M42 150C50 128 60 124 100 120S150 112 160 88S170 60 220 54S280 44 288 22" fill="none" stroke="#e8eef3" stroke-width="4"/><circle cx="161" cy="86" r="8" fill="#ff9a76"/><text x="176" y="98" font-family="system-ui" font-weight="600" font-size="20" fill="#ff9a76">pI</text>'), lead: "Аминқышқылының заряды pH-қа қалай тәуелді? Сырғытпаны жылжытып көріңіз.", viz: ["aa_tit"], lesson: ["#bio/b_prot", "Толық сабақ: «Аминқышқылдары мен ақуыздар» →"] });
  SX.push({ id: "dna", grp: G, t: "ДНҚ-дан ақуызға: мутациялар", short: "ДНҚ → ақуыз", d: "Бір нуклеотидті ауыстырып, ақуыздың қалай өзгеретінін көріңіз.", img: img('<g font-family="system-ui" font-weight="700" font-size="26" text-anchor="middle" fill="#e8eef3"><text x="70" y="60">GAG</text><text x="70" y="140">Glu</text><text x="250" y="60">G<tspan fill="#ff9a76">T</tspan>G</text><text x="250" y="140" fill="#ff9a76">Val</text></g><path d="M70 74v36M250 74v36M116 52h84" stroke="#7d8d99" stroke-width="3"/><path d="M196 44l12 8-12 8z" fill="#7d8d99"/>'), lead: "Нуклеотидті бас, ауыстыр немесе жой: рибосома енді нені оқиды?", viz: ["dna_mut"], lesson: ["#bio/b_nuc", "Толық сабақ: «Нуклеин қышқылдары» →"] });
  window.CHB_BIO3 = 1;
  if (/^#(bio|sim|chem)\b/.test(location.hash || "")) { try { if (typeof window.chbRR === "function") window.chbRR(); } catch (e) {} }
})(0);
/* BIO3-END */