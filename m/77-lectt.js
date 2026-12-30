/* LECTT-BEGIN */
/* chembilim · V304: «Титрлеу» лекциясы, 14 слайд. pH мәндері заряд балансынан есептеледі (solvepH), K_a(CH3COOH) = 1,8·10⁻⁵, 25 °C. */
(function boot(n) {
  if (window.CHB_L_TITR) return;
  if (!window.CHB_LECT || typeof solvepH === "undefined" || typeof IND === "undefined") { if ((n || 0) < 600) setTimeout(function () { boot((n || 0) + 1); }, 50); return; }
  window.CHB_L_TITR = 1;
  var KA = { HCl: 1e7, HAc: 1.8e-5 }, NM = { HCl: "HCl", HAc: "CH_3COOH" }, CB = .1, VA = 25;
  function pH(ac, ca, v) { var V = VA + v, na = CB * v / V, c = ca * VA / V, K = KA[ac]; return solvepH(function (h) { return h + na - 1e-14 / h - c * K / (K + h); }); }
  function c(x, d) { return Number(x).toFixed(d).replace(".", ",").replace(/^-/, "−"); }
  function volAt(ac, ca, p) { var a = 0, b = 60; for (var i = 0; i < 60; i++) { var m = (a + b) / 2; pH(ac, ca, m) < p ? a = m : b = m; } return (a + b) / 2; }
  function mix(a, b, t) { function q(s, i) { return parseInt(s.slice(i, i + 2), 16); } return "#" + [1, 3, 5].map(function (i) { return ("0" + Math.round(q(a, i) + (q(b, i) - q(a, i)) * t).toString(16)).slice(-2); }).join(""); }
  function q(r, s) { return r.querySelector(s); }
  function bf(t) { return fmt(t).replace(/\*\*(.+?)\*\*/g, "<b>$1</b>"); }
  function li(a, from) { return "<ul class=\"lt-li\">" + a.map(function (t, i) { return "<li" + (i + (from || 0) ? ' data-s="' + (i + (from || 0)) + '"' : "") + ">" + bf(t) + "</li>"; }).join("") + "</ul>"; }
  /* тәжірибе күйі: 8-слайдта жүреді, 9-слайдта қисығы шығады */
  var EX = {}; function fresh(ac) { EX = { ac: ac || EX.ac || "HCl", ca: Math.round((.062 + Math.random() * .03) * 1e4) / 1e4, v: 0, pts: [], flow: 0, end: 0 }; EX.pts.push([0, pH(EX.ac, EX.ca, 0)]); } fresh();
  function tint(p) { return Math.max(0, Math.min(1, (p - 8.2) / 1.8)); }

  /* ---------- титрлеу қисығы ---------- */
  function chart(o) {
    var W = o.w || 900, H = o.h || 760, l = 92, r = 34, t = 62, b = 84, X = function (v) { return l + v / o.xm * (W - l - r); }, Y = function (p) { return H - b - p / 14 * (H - t - b); }, s = '<svg viewBox="0 0 ' + W + " " + H + '" width="100%" height="100%" role="img" aria-label="Титрлеу қисығы: pH-тың қосылған NaOH көлеміне тәуелділігі">', i;
    (o.bands || []).forEach(function (k) { s += '<rect x="' + l + '" width="' + (W - l - r) + '" y="' + Y(k.hi) + '" height="' + (Y(k.lo) - Y(k.hi)) + '" fill="' + k.c + '" opacity=".3"/>' + (k.t ? '<text x="' + (l + 14) + '" y="' + (Y((k.lo + k.hi) / 2) + 9) + '" font-size="25" font-weight="600">' + k.t + "</text>" : ""); });
    for (i = 0; i <= 14; i += 2) s += '<line x1="' + l + '" x2="' + (W - r) + '" y1="' + Y(i) + '" y2="' + Y(i) + '" stroke="var(--line)" stroke-width="' + (i ? 1.5 : 3) + '"/><text x="' + (l - 14) + '" y="' + (Y(i) + 9) + '" font-size="26" text-anchor="end">' + i + "</text>";
    for (i = 0; i <= o.xm; i += o.xs || 5) s += '<line x1="' + X(i) + '" x2="' + X(i) + '" y1="' + Y(0) + '" y2="' + (Y(0) + 9) + '" stroke="var(--ink2)" stroke-width="2"/><text x="' + X(i) + '" y="' + (Y(0) + 38) + '" font-size="26" text-anchor="middle">' + i + "</text>";
    s += '<line x1="' + l + '" x2="' + l + '" y1="' + t + '" y2="' + Y(0) + '" stroke="var(--line)" stroke-width="3"/><text x="' + (W - r) + '" y="' + (H - 8) + '" font-size="26" text-anchor="end">V(NaOH), мл</text><text x="' + (l - 14) + '" text-anchor="end" y="30" font-size="26" font-weight="700">pH</text>';
    (o.lines || []).forEach(function (k) { if (k.p.length > 1) s += '<polyline fill="none" stroke="' + (k.c || "var(--pa)") + '" stroke-width="' + (k.w || 6) + '" stroke-linejoin="round" stroke-linecap="round"' + (k.d ? ' stroke-dasharray="' + k.d + '"' : "") + ' points="' + k.p.map(function (a) { return X(a[0]).toFixed(1) + "," + Y(a[1]).toFixed(1); }).join(" ") + '"/>'; });
    (o.dots || []).forEach(function (k) { s += '<circle cx="' + X(k.x) + '" cy="' + Y(k.y) + '" r="' + (k.r || 11) + '" fill="' + (k.c || "var(--pa)") + '" stroke="var(--surface)" stroke-width="4"/>' + (k.n ? '<text x="' + (X(k.x) + (k.dx || 0)) + '" y="' + (Y(k.y) + (k.dy || 0)) + '" font-size="27" font-weight="700" text-anchor="' + (k.a || "start") + '">' + k.n + "</text>" : ""); });
    return s + "</svg>";
  }
  function theory(ac, ca, xm) { var p = [], ve = ca * VA / CB; for (var v = 0; v <= xm + .001; v += .25) p.push([v, 0]); for (v = ve - 1.2; v < ve + 1.2; v += .02) if (v > 0 && v < xm) p.push([v, 0]); p.sort(function (a, b) { return a[0] - b[0]; }); p.forEach(function (a) { a[1] = pH(ac, ca, a[0]); }); return p; }

  /* ---------- 2D суреттер ---------- */
  function flaskS(x, y, k, col, inner, cap) { return '<g transform="translate(' + x + "," + y + ") scale(" + k + ')"><path d="M-46 92 L46 92 Q66 92 58 74 L37 30 L-37 30 L-58 74 Q-66 92 -46 92Z" fill="' + col + '"/><path d="M-16 -92 L-16 -38 L-62 70 Q-72 98 -44 98 L44 98 Q72 98 62 70 L16 -38 L16 -92 M-21 -92 L21 -92" fill="none" stroke="var(--ink2)" stroke-width="4" stroke-linejoin="round" stroke-linecap="round"/>' + (inner || "") + "</g>" + (cap || ""); }
  function ion(x, y, t, f, r) { return '<g transform="translate(' + x + "," + y + ')"><circle r="' + (r || 30) + '" fill="' + f + '"/><text text-anchor="middle" dy="9" font-size="' + (r ? r * .8 : 25) + '" font-weight="700" style="fill:#fff">' + t + "</text></g>"; }
  var cH = "#c2413b", cO = "#2b62b8", cW = "#5b8fa8", cS = "#8a94a0";

  function bal(st) {
    var a = [-13, -9, -4.5, 0][Math.min(3, st)], n = Math.min(3, st), w = "";
    for (var i = 0; i < 3; i++) if (i < n) w += '<rect x="' + (-72 + i * 50) + '" y="-46" width="44" height="44" rx="6" fill="' + cO + '"/><text x="' + (-50 + i * 50) + '" y="-15" text-anchor="middle" font-size="24" font-weight="700" style="fill:#fff">1</text>';
    function pan(x, inn) { return '<g style="transform:translate(' + x + "px,0) rotate(" + -a + 'deg);transition:transform .6s"><path d="M0 0 L-92 170 M0 0 L92 170" stroke="var(--ink2)" stroke-width="3"/><path d="M-104 170 H104 Q92 204 0 204 Q-92 204 -104 170Z" fill="var(--line)" stroke="var(--ink2)" stroke-width="3"/><g transform="translate(0,170)">' + inn + "</g></g>"; }
    return '<svg viewBox="0 0 760 560" width="100%" height="100%" role="img" aria-label="Таразы: сол жақта белгісіз, оң жақта белгілі гирлер"><path d="M380 110 V500 M270 505 H490" stroke="var(--ink)" stroke-width="12" stroke-linecap="round"/><g transform="translate(380,110)"><g style="transform:rotate(' + a + 'deg);transition:transform .6s"><path d="M-250 0 H250" stroke="var(--ink)" stroke-width="12" stroke-linecap="round"/>' + pan(-250, '<rect x="-60" y="-104" width="120" height="102" rx="10" fill="' + cH + '"/><text y="-32" text-anchor="middle" font-size="62" font-weight="700" style="fill:#fff">?</text>') + pan(250, w) + '</g><circle r="13" fill="var(--pa)"/></g><text x="130" y="545" text-anchor="middle" font-size="28">белгісіз</text><text x="630" y="545" text-anchor="middle" font-size="28">белгілі: ' + n + "</text></svg>";
  }

  /* ---------- бөлшектер ---------- */
  var HP = [[190, 300], [330, 260], [470, 310], [590, 270], [240, 430], [390, 400], [530, 440], [650, 410]], CP = [[120, 380], [280, 520], [430, 520], [700, 330], [130, 490], [590, 540], [400, 210], [690, 510]], NP = [[260, 200], [520, 200], [160, 220], [620, 190], [340, 340], [470, 480], [200, 560], [650, 600], [330, 590], [500, 600]];
  function part(k, f, fx) {
    var s = '<svg viewBox="0 0 800 660" width="100%" height="100%" role="img" aria-label="Колбадағы бөлшектер"><rect x="70" y="150" width="670" height="490" rx="26" fill="color-mix(in srgb,' + (k > 8 ? "#d81b83 24%" : "#7fb7d6 20%") + ',transparent)" stroke="var(--ink2)" stroke-width="4"/>', i;
    CP.forEach(function (p) { s += ion(p[0], p[1], "Cl⁻", cS, 25); });
    for (i = 0; i < k; i++) if (NP[i]) s += ion(NP[i][0], NP[i][1], "Na⁺", "#a9814b", 25);
    HP.forEach(function (p, j) { var done = j < k && !(j === k - 1 && f < 1); s += done ? ion(p[0], p[1], "H₂O", cW, 34) : ion(p[0], p[1], "H⁺", cH, 32); });
    for (i = 8; i < k; i++) if (!(i === k - 1 && f < 1)) s += ion(300 + (i - 8) * 180, 365 + (i - 8) * 30, "OH⁻", cO, 32);
    if (f < 1 && k) { var t = k <= 8 ? HP[k - 1] : [300 + (k - 9) * 180, 365 + (k - 9) * 30], e = f * f * (3 - 2 * f); s += ion(400 + (t[0] - 400) * e, 50 + (t[1] - 50) * e, "OH⁻", cO, 32); }
    return s + "</svg>";
  }

  /* ---------- есеп: сірке суы ---------- */
  var PR = {}; function prob() { PR.v = Math.round((9 + Math.random() * 7) * 20) / 20; PR.c = CB * PR.v / 10; PR.c0 = PR.c * 10; PR.w = PR.c0 * 60.05 / 10; } prob();
  function probH() {
    return '<div class="lt-p"><p>10,00 мл ас сірке суы 100,0 мл-ге дейін сұйылтылды. Сұйылтылған ерітіндінің 10,00 мл-ін титрлеуге 0,1000 М NaOH-тан <b class="ac">' + c(PR.v, 2) + " мл</b> кетті. 100 мл сірке суында неше грамм CH<sub>3</sub>COOH бар?</p></div>" +
      '<ol class="lt-st"><li data-s="1"><b>1. Теңдеу</b><span>' + fmt("CH_3COOH + NaOH → CH_3COONa + H_2O") + "; қатынасы 1 : 1</span></li>" +
      '<li data-s="2"><b>2. Сұйылтылған ерітінді</b><span>C = 0,1000 · ' + c(PR.v, 2) + " / 10,00 = <b>" + c(PR.c, 4) + " М</b></span></li>" +
      '<li data-s="3"><b>3. Бастапқы сірке суы</b><span>100,0 / 10,00 = 10 есе сұйылтылған: C = <b>' + c(PR.c0, 3) + " М</b></span></li>" +
      '<li data-s="4"><b>4. Масса</b><span>m = C · V · M = ' + c(PR.c0, 3) + " · 0,1000 · 60,05 = <b class=\"ac\">" + c(PR.w, 2) + " г</b></span></li>" +
      '<li data-s="5"><b>5. Тексеру</b><span>Заттаңбадағы 6 % не 9 % мәнімен салыстырыңыз.</span></li></ol>';
  }

  var WARE = [["bur", "Бюретка", "Титрантты құяды, көлемді 0,1 мл дәлдікпен санаймыз.", "25 мл, бөлігі 0,1 мл, A класы: ±0,05 мл", "титрантпен"], ["pip", "Мор тамшуыры", "Талданатын ерітіндінің дәл бір үлесін алады.", "10 мл, A класы: ±0,02 мл", "талданатын ерітіндімен"], ["vol", "Өлшеуіш колба", "Дәл концентрациялы ерітінді дайындайды.", "100 мл, A класы: ±0,1 мл", "тазартылған сумен"], ["con", "Конус колба", "Реакция осында жүреді. Дәл көлемді өлшемейді.", "Бөліктері тек шамамен", "тек тазартылған сумен"]];
  var OUT = [["got", "Түсіндім"], ["mid", "Жартылай"], ["no", "Қайта түсіндіріңіз"]];

  var SL = [
    { t: "Титрлеу", min: 1, c: "title", pic: { mode: "setup" }, picset: function () { return { v: 9, color: "#f3c3dc", tint: .4, spin: 0 }; },
      note: ["Сәлемдесіп, тақырыпты айтыңыз.", "Қондырғыны тышқанмен бұрып көрсетіңіз: «Осы екі ыдыс белгісіз концентрацияны табады. Қалай?»"],
      html: function () { return '<div class="lc-2 r"><div><p class="mut">Аналитикалық химия</p><h1 class="lt-h">Титрлеу</h1><p class="big">Белгісіз концентрацияны көлем арқылы табамыз</p><p class="mut">Қышқыл-негіздік титрлеу</p></div><div class="lc-3d"></div></div>'; },
      init: function (r) { var a = CHB_LECT3D(q(r, ".lc-3d"), { mode: "setup" }), v = 6, d = 1; a.set({ v: v, spin: 1 }); var t = setInterval(function () { v += .05 * d; if (v > 13) { d = 0; } a.set({ v: v, flow: d ? .2 : 0 }); }, 500); return function () { clearInterval(t); a.stop(); }; } },

    { t: "Бүгінгі жоспар", min: 1, note: ["Жоспарды бір минутта оқып шығыңыз.", "Кез келген жолды бассаңыз, сол слайд ашылады."],
      html: function () { return '<ol class="lt-plan">' + [["Не үшін керек", 2], ["Титрлеу идеясы", 3], ["Ыдыстар", 4], ["Бөлшектер деңгейі", 5], ["Тірі тәжірибе", 7], ["Қисық және индикатор", 8], ["Есептеу", 10], ["Сұрақтар", 12]].map(function (p, i) { return '<li><button type="button" data-g="' + p[1] + '"><i>' + (i + 1) + "</i>" + p[0] + "</button></li>"; }).join("") + "</ol>"; },
      init: function (r, x) { r.onclick = function (e) { var b = e.target.closest("[data-g]"); if (b) x.go(+b.getAttribute("data-g")); }; } },

    { t: "Не үшін керек?", min: 2, note: ["Сұрақ қойыңыз: «Заттаңбада 9 % деп жазылған. Оған қалай сенеміз?» 20 секунд күтіңіз.", "Содан кейін мысалдарды бір-бірлеп ашыңыз."],
      html: function () { return '<div class="lc-2 r"><svg class="lt-bt" viewBox="0 0 420 640" height="100%" width="100%" role="img" aria-label="Сірке суы құтысы"><path d="M165 40 h90 v90 q0 40 40 80 q35 38 35 90 v270 q0 40 -40 40 h-160 q-40 0 -40 -40 v-270 q0 -52 35 -90 q40 -40 40 -80z" fill="color-mix(in srgb,#cfe6f2 45%,transparent)" stroke="var(--ink2)" stroke-width="6"/><rect x="152" y="14" width="116" height="52" rx="10" fill="var(--pa)"/><rect x="104" y="330" width="212" height="190" rx="10" fill="#fff" stroke="#9aa7b3" stroke-width="3"/><text x="210" y="385" text-anchor="middle" font-size="34" font-weight="700" style="fill:#17212B">Сірке суы</text><text x="210" y="475" text-anchor="middle" font-size="76" font-weight="700" style="fill:' + cH + '">9 % ?</text></svg><div><p class="big">Заттаңбадағы санды қалай тексереміз?</p>' + li(["**Тағам:** сірке суы мен сүттің қышқылдығы", "**Су:** кермектік, яғни Ca^{2+} мен Mg^{2+} мөлшері", "**Дәрі:** таблеткадағы әсер етуші заттың мөлшері", "**Өндіріс:** шикізат пен өнім сапасын бақылау"], 1) + "</div></div>"; } },

    { t: "Титрлеу идеясы", min: 3, note: ["Таразыдан бастаңыз: белгісіз жүкті белгілі гирлермен теңестіреміз.", "Әр басқан сайын бір гир қосылады. Теңелгенде: «Енді белгісізді білеміз бе?» деп сұраңыз.", "Титрлеуде гирдің орнында белгілі концентрациялы ерітіндінің көлемі тұр."],
      html: function () { return '<div class="lc-2"><div class="lt-fig"></div><div><p>Белгісіз жүкті табу үшін белгілі гирлерді <b>теңелгенше</b> қосамыз.</p>' + li(["Белгісіз — колбадағы қышқыл", "Белгілі гирлер — концентрациясы белгілі негіз (**титрант**)", "Теңелді: қосылған титрант көлемі қышқыл мөлшерін береді"], 1) + '<p class="lt-box" data-s="4"><b>Титрлеу</b> — белгілі ерітіндіні реакция толық аяқталғанша қосып, көлемін өлшеу.</p></div></div>'; },
      init: function (r, x) { function d(s) { q(r, ".lt-fig").innerHTML = bal(s); } x.onstep(d); }, still: function (r) { q(r, ".lt-fig").innerHTML = bal(3); } },

    { t: "Ыдыстар мен құралдар", min: 4, pic: { mode: "ware" }, picw: 900, pich: 760, note: ["Ыдыс атын бассаңыз, камера соған жақындайды.", "Негізгі ой: бюретка мен тамшуырды өз ерітіндісімен шаямыз, конус колбаны ешқашан талданатын ерітіндімен шаймаймыз.", "Неге екенін студенттерден сұраңыз: колбада қалған артық қышқыл нәтижені өсіреді."],
      html: function () { return '<div class="lc-2 l"><div class="lc-3d"></div><div><div class="lt-w4">' + WARE.map(function (w) { return '<button type="button" data-w="' + w[0] + '">' + w[1] + "</button>"; }).join("") + '</div><div class="lt-box lt-wi" aria-live="polite"></div></div></div>'; },
      init: function (r) { var a = CHB_LECT3D(q(r, ".lc-3d"), { mode: "ware" }), on = ""; function d() { var w = WARE.filter(function (k) { return k[0] === on; })[0]; a.focus(on); each(r.querySelectorAll("[data-w]"), function (b) { b.setAttribute("aria-pressed", b.getAttribute("data-w") === on); }); q(r, ".lt-wi").innerHTML = w ? "<h3>" + w[1] + "</h3><p>" + w[2] + '</p><p><span class="mut">Дәлдігі:</span> ' + w[3] + '</p><p><span class="mut">Шаямыз:</span> <b>' + w[4] + "</b></p>" : "<p>Ыдысты таңдаңыз: не үшін керек, дәлдігі қандай, немен шаямыз.</p>"; } r.onclick = function (e) { var b = e.target.closest("[data-w]"); if (b) { b = b.getAttribute("data-w"); on = on === b ? "" : b; d(); } }; d(); return function () { a.stop(); }; },
      still: function (r) { q(r, ".lt-w4").innerHTML = ""; q(r, ".lt-wi").innerHTML = "<table><tr><th>Ыдыс</th><th>Немен шаямыз</th></tr>" + WARE.map(function (w) { return "<tr><td><b>" + w[1] + "</b></td><td>" + w[4] + "</td></tr>"; }).join("") + "</table>"; } },

    { t: "Колбада не болады?", min: 4, note: ["Колбада 8 H⁺ бар деп аламыз. «OH⁻ қосу» батырмасын басып, бірге санаңыз.", "8-ші OH⁻-тан кейін тоқтап сұраңыз: «Тағы біреуін қоссақ, не өзгереді?»", "9-шы OH⁻ бос қалады, индикатор осыны сезеді. Cl⁻ мен Na⁺ реакцияға қатыспайды."],
      html: function () { return '<div class="lc-2 l"><div class="lt-fig"></div><div><p class="big">' + fmt("H^{+} + OH^{-} → H_2O") + '</p><div class="lt-cnt"><div><span>Бос H⁺</span><b data-c="h"></b></div><div><span>Қосылған OH⁻</span><b data-c="o"></b></div><div><span>Бос OH⁻</span><b data-c="f"></b></div></div><p class="lt-msg" aria-live="polite"></p><div class="lc-row"><button type="button" class="pr np" data-a="1">OH⁻ қосу</button><button type="button" class="np" data-a="0">Басынан</button></div></div></div>'; },
      init: function (r) { var k = 0, raf = 0; function d(f) { q(r, ".lt-fig").innerHTML = part(k, f); if (f >= 1) txt(); } function txt() { partT(r, k); } function go() { var t0 = performance.now(); cancelAnimationFrame(raf); (function s(t) { var f = Math.min(1, Math.max(0, (t - t0) / 520)); d(f); if (f < 1) raf = requestAnimationFrame(s); })(t0); } r.onclick = function (e) { var b = e.target.closest("[data-a]"); if (!b) return; if (b.getAttribute("data-a") === "1") { if (k < 10) { k++; go(); } } else { k = 0; cancelAnimationFrame(raf); d(1); } }; d(1); return function () { cancelAnimationFrame(raf); }; },
      still: function (r) { q(r, ".lt-fig").innerHTML = part(5, 1); partT(r, 5); } },

    { t: "Эквиваленттік нүкте және соңғы нүкте", min: 3, note: ["Екі ұғымды шатастырмау керек: біріншісі — реакцияның шын аяқталуы, екіншісі — біз көретін түс өзгерісі.", "Жақсы индикатор осы екеуін бір-біріне жақындатады."],
      html: function () { function f(x, col, a, b) { return flaskS(x, 150, 1.25, col, "", '<text x="' + x + '" y="318" text-anchor="middle" font-size="29" font-weight="700">' + a + '</text><text x="' + x + '" y="356" text-anchor="middle" font-size="26" style="fill:var(--ink2)">' + b + "</text>"); }
        return '<svg class="lt-3f" viewBox="60 20 1080 350" role="img" aria-label="Титрлеудің үш сәті">' + f(200, "#dcecf4", "Дейін", "қышқыл артық") + f(600, "#e6f1f6", "Эквиваленттік нүкте", "моль саны тең") + f(1000, "#f2a9cd", "Кейін", "NaOH артық") + '</svg><div class="lc-2 tp lt-eq"><div class="lt-box" data-s="1"><h3>Эквиваленттік нүкте</h3><p>Титрант қышқылмен <b>дәл</b> теңдеудегі қатынаста әрекеттескен сәт. Көзге көрінбейді.</p></div><div class="lt-box" data-s="2"><h3>Титрлеудің соңғы нүктесі</h3><p>Индикатор түсі <b>тұрақты</b> өзгерген сәт. Кранды осы кезде жабамыз.</p></div></div>'; } },

    { t: "Тірі титрлеу", min: 8, c: "live", pic: { mode: "setup" }, picset: function () { return { v: 17, color: "#f0a3c9", tint: .5, spin: 0 }; }, note: ["Кранды «Жылдам» ашып бастаңыз, 14–15 мл-ден кейін «Баяу», соңында «Тамшылап» қойыңыз.", "Студенттер «Тоқта!» деп айтсын: түс 30 секунд сақталса, соңғы нүкте.", "Кранды жапқан соң «Есептеу» батырмасын басыңыз. Концентрация әр сынамада басқа.", "Сынаманы «Жаңа сынама» арқылы ауыстырып, екінші рет басқа топқа жасатыңыз."],
      html: function () { return '<div class="lt-live"><div class="lc-3d"></div><div class="lt-side"><div class="lc-row"><button type="button" class="np" data-ac="HCl">HCl</button><button type="button" class="np" data-ac="HAc"><span>' + fmt("CH_3COOH") + '</span></button><button type="button" class="np" data-nw="1">Жаңа сынама</button></div><p class="sm mut">Колбада 25,00 мл қышқыл мен фенолфталеин. Бюреткада 0,1000 М NaOH.</p><div class="lt-rd"><div class="lt-lp"></div><div><span class="mut">Қосылған көлем</span><b class="lt-v"></b><span class="mut">pH</span><b class="lt-ph"></b></div></div><div class="lt-tap np" role="group" aria-label="Кран"><button type="button" data-f="0">Жабық</button><button type="button" data-f=".2">Тамшылап</button><button type="button" data-f=".5">Баяу</button><button type="button" data-f="1">Жылдам</button><button type="button" data-d="1">1 тамшы</button></div><div class="lt-msg" aria-live="polite"></div><div class="lc-row np"><button type="button" class="pr" data-calc="1">Есептеу</button></div></div></div>'; },
      init: live, still: function (r) { q(r, ".lt-v").textContent = "17,05 мл"; q(r, ".lt-ph").textContent = c(pH("HCl", .0681, 17.05), 2); q(r, ".lt-lp").innerHTML = loupe(17.05); q(r, ".lt-msg").innerHTML = "<b>Соңғы нүкте:</b> ақшыл қызғылт түс тұрақталды. C(HCl) = 0,1000 · 17,05 / 25,00 = <b>" + c(CB * 17.05 / VA, 4) + " М</b>"; } },

    { t: "Титрлеу қисығы", min: 5, note: ["Нүктелер — алдыңғы слайдтағы тәжірибе. Тәжірибе жасалмаса, есептелген қисық қана көрінеді.", "Қисықтың төрт бөлігін бір-бірлеп ашыңыз.", "Екі қышқылды ауыстырып, секірістің биіктігін салыстырыңыз."],
      html: function () { return '<div class="lc-2 l"><div class="lt-fig"></div><div><div class="lc-row np"><button type="button" data-ac="HCl">HCl</button><button type="button" data-ac="HAc"><span>' + fmt("CH_3COOH") + '</span></button></div><ol class="lt-n"><li data-s="1">Басы: колбада тек қышқыл</li><li data-s="2">pH баяу өседі: қышқыл әлі артық</li><li data-s="3"><b>Секіріс:</b> бір тамшының өзі pH-ты күрт көтереді</li><li data-s="4">Негіз артық, pH қайта баяулайды</li></ol><p class="lt-msg" data-s="3"></p></div></div>'; },
      init: function (r, x) { var ac = EX.ac, s = 0; function d(k) { if (k != null) s = k; curve(r, ac, s); } x.onstep(d); r.onclick = function (e) { var b = e.target.closest("[data-ac]"); if (b) { ac = b.getAttribute("data-ac"); d(); } }; }, still: function (r) { curve(r, "HCl", 4); } },

    { t: "Индикаторды қалай таңдаймыз?", min: 4, note: ["Ереже: индикатордың түс өзгеру аралығы секіріске сәйкес келуі керек.", "Алдымен HCl, содан кейін сірке қышқылын таңдап, метилоранжды тексеріңіз: қателігі бірден көрінеді.", "Қателік қисықтан есептеледі, ойдан алынбаған."],
      html: function () { return '<div class="lc-2 l"><div class="lt-fig"></div><div><div class="lc-row np"><button type="button" data-ac="HCl">HCl</button><button type="button" data-ac="HAc"><span>' + fmt("CH_3COOH") + '</span></button></div><div class="lt-ind">' + IND.map(function (k, i) { return '<button type="button" data-i="' + i + '"><i style="background:linear-gradient(90deg,' + k.c1 + " 50%," + k.c2 + ' 50%)"></i>' + k.n + "</button>"; }).join("") + '</div><div class="lt-box" aria-live="polite"></div></div></div>'; },
      init: function (r) { var ac = "HCl", i = 4; r.onclick = function (e) { var a = e.target.closest("[data-ac]"), b = e.target.closest("[data-i]"); if (a) ac = a.getAttribute("data-ac"); if (b) i = +b.getAttribute("data-i"); if (a || b) indic(r, ac, i); }; indic(r, ac, i); }, still: function (r) { indic(r, "HAc", 4); } },

    { t: "Есептеу формуласы", min: 3, note: ["Формуланы жаттатпаңыз: моль сандары тең деген бір ойдан шығарыңыз.", "Соңғы жолда H₂SO₄ мысалымен коэффициенттің рөлін көрсетіңіз."],
      html: function () { return '<div class="lc-2 l"><div class="lt-f"><p>Эквиваленттік нүктеде (қатынасы 1 : 1):</p><p class="big" data-s="1">n(қышқыл) = n(негіз)</p><p class="big" data-s="2">C(қ) · V(қ) = C(н) · V(н)</p><p class="big lt-box ac" data-s="3">C(қ) = ' + '<span class="lt-fr"><span>C(н) · V(н)</span><span>V(қ)</span></span></p></div><div><div class="lt-box" data-s="4"><h3>' + (EX.end ? "Біздің тәжірибе" : "Мысал") + '</h3><p>C(н) = 0,1000 М<br>V(н) = ' + c(EX.end ? EX.v : 20, 2) + " мл<br>V(қ) = 25,00 мл</p><p>C(қ) = <b class=\"ac\">" + c(CB * (EX.end ? EX.v : 20) / VA, 4) + ' М</b></p></div><div class="lt-box" data-s="5" style="margin-top:26px"><h3>Қатынасы 1 : 2 болса</h3><p>' + fmt("H_2SO_4 + 2NaOH") + ": моль саны екіге бөлінеді<br>C(қ) · V(қ) = C(н) · V(н) / 2</p></div></div></div>"; } },

    { t: "Есеп: сірке суының құрамы", min: 5, note: ["Есепті оқып, 1–2 минут өздері ойлансын.", "Әр қадамды басу арқылы ашыңыз. Калькулятор «Құралдар» батырмасында.", "«Жаңа сандар» басқа нұсқа береді: оны топқа өз бетімен шығаруға беруге болады."],
      html: function () { return '<div class="lt-pw">' + probH() + '</div><div class="lc-row np"><button type="button" data-n="1">Жаңа сандар</button></div>'; },
      init: function (r, x) { q(r, "[data-n]").onclick = function () { prob(); x.go(11); }; } },

    { t: "Сұрақтар", min: 5, note: ["Әр сұраққа 30–40 секунд беріңіз, алдымен қол көтертіп дауыс алыңыз.", "Содан кейін ғана «Жауабы» батырмасын басыңыз."],
      html: function () { return '<ol class="lt-q">' + [["Титрлеу алдында колбаға су қостық. Нәтиже өзгере ме?", "Жоқ. Су қышқылдың моль санын өзгертпейді, тек сұйылтады."], ["Бюретканы сумен шайып, титрантпен шаймадық. Қате қай жаққа?", "Титрант сұйылады, оның көлемі көп кетеді. Нәтиже шын мәннен жоғары шығады."], ["25 мл 0,1 М H_2SO_4-ке 0,1 М NaOH-тан қанша керек?", "50 мл: бір H_2SO_4 екі NaOH-пен әрекеттеседі."], ["CH_3COOH титрленгенде эквиваленттік нүкте неге 7-ден жоғары?", "CH_3COO^{-} сумен әрекеттесіп, OH^{-} береді. 0,1 М ерітінділер үшін pH ≈ " + c(pH("HAc", .1, 25), 1) + "."]].map(function (a) { return "<li><p>" + fmt(a[0]) + '</p><button type="button" class="np" aria-expanded="false">Жауабы</button><div class="lt-a" hidden>' + fmt(a[1]) + "</div></li>"; }).join("") + "</ol>"; },
      init: function (r, x) { r.onclick = function (e) { var b = e.target.closest("button"); if (!b) return; var a = b.nextElementSibling; a.hidden = !a.hidden; b.setAttribute("aria-expanded", !a.hidden); b.textContent = a.hidden ? "Жауабы" : "Жасыру"; x.fit(); }; }, still: function (r) { each(r.querySelectorAll(".lt-a"), function (a) { a.hidden = false; }); } },

    { t: "Қорытынды", min: 2, note: ["Төрт ойды қайталап шығыңыз.", "Қол көтертіп, санын белгілеңіз. «Қайта түсіндіріңіз» көп болса, келесі сабақты осы жерден бастаңыз."],
      html: function () { return '<div class="lc-2 l"><div>' + li(["Титрлеу белгісізді **белгілі көлеммен** табады.", "Эквиваленттік нүктеде моль сандары теңдеудегі қатынаста.", "Индикатор **секіріс** аралығына сай таңдалады.", "Дәлдік бюреткаға, шаюға және соңғы тамшыға байланысты."]) + '</div><div class="np"><h3>Бүгінгі сабақ қалай болды?</h3><div class="lt-fb">' + OUT.map(function (o) { return '<button type="button" data-o="' + o[0] + '"><span>' + o[1] + "</span><b>0</b></button>"; }).join("") + '</div><p class="sm mut">Басқан сайын бір дауыс қосылады.</p><div class="lc-row"><a class="lb" href="#acbook/a8">Тақырыпты оқу</a><a class="lb" href="#labs/works">Зертханалық жұмыс</a></div></div></div>'; },
      init: function (r) { r.onclick = function (e) { var b = e.target.closest("[data-o]"); if (b) { b = b.querySelector("b"); b.textContent = +b.textContent + 1; } }; } }
  ];

  function partT(r, k) { q(r, '[data-c="h"]').textContent = Math.max(0, 8 - k); q(r, '[data-c="o"]').textContent = k; q(r, '[data-c="f"]').textContent = Math.max(0, k - 8); q(r, ".lt-msg").innerHTML = k === 8 ? "<b>Эквиваленттік нүкте:</b> қосылған OH⁻ саны H⁺ санына тең." : k > 8 ? "Бос OH⁻ пайда болды: индикатор түсін өзгертеді." : k ? "Әр OH⁻ бір H⁺-ты суға айналдырады." : "Колбада 8 H⁺ бар. Неше OH⁻ керек?"; }

  /* ---------- 8-слайд ---------- */
  var LN = 0;
  function loupe(v) {
    var id = "lt-cl" + (++LN), s = '<svg viewBox="0 0 250 260" width="250" height="260" role="img" aria-label="Бюретка шкаласы, ' + c(v, 2) + ' мл"><defs><clipPath id="' + id + '"><circle cx="125" cy="130" r="116"/></clipPath></defs><g clip-path="url(#' + id + ')"><rect width="250" height="260" fill="#f4f9fc"/><rect x="0" y="136" width="250" height="130" fill="#b9dcee"/><path d="M0 116 Q125 156 250 116 V150 H0Z" fill="#b9dcee"/><path d="M0 116 Q125 156 250 116" fill="none" stroke="#3b7391" stroke-width="4"/>';
    for (var i = Math.floor((v - .9) * 10); i <= Math.ceil((v + .9) * 10); i++) { if (i < 0 || i > 250) continue; var y = 136 + (i / 10 - v) * 140, w = i % 10 === 0 ? 110 : i % 5 === 0 ? 84 : 58; s += '<line x1="30" x2="' + (30 + w) + '" y1="' + y + '" y2="' + y + '" stroke="#16324a" stroke-width="' + (i % 10 ? 2.5 : 4) + '"/>'; if (i % 5 === 0) s += '<text x="' + (38 + w) + '" y="' + (y + 9) + '" font-size="26" font-weight="700" style="fill:#16324a;stroke:#eaf4f9;stroke-width:6px;paint-order:stroke">' + c(i / 10, i % 10 ? 1 : 0) + "</text>"; }
    return s + '</g><circle cx="125" cy="130" r="116" fill="none" stroke="var(--ink2)" stroke-width="7"/></svg>';
  }
  function upd(r) { var p = pH(EX.ac, EX.ca, EX.v); q(r, ".lt-v").textContent = c(EX.v, 2) + " мл"; q(r, ".lt-ph").textContent = c(p, 2); q(r, ".lt-lp").innerHTML = loupe(EX.v); each(r.querySelectorAll("[data-f]"), function (b) { b.setAttribute("aria-pressed", +b.getAttribute("data-f") === EX.flow); b.disabled = EX.v >= 25 && +b.getAttribute("data-f") > 0; }); q(r, "[data-d]").disabled = EX.v >= 25; each(r.querySelectorAll("[data-ac]"), function (b) { b.setAttribute("aria-pressed", b.getAttribute("data-ac") === EX.ac); }); q(r, "[data-calc]").disabled = !EX.end || EX.flow > 0; return p; }
  function live(r) {
    var a = CHB_LECT3D(q(r, ".lc-3d"), { mode: "setup" }), M = q(r, ".lt-msg"), last = 0, raf = 0, dead = false;
    EX.flow = 0;
    function msg() { var ve = EX.ca * VA / CB, over = EX.v - ve; M.className = "lt-msg"; if (EX.calc) return; M.innerHTML = EX.v >= 25 && !EX.end ? "Бюретка таусылды." : !EX.v ? "Кранды ашыңыз. Түс өзгергенде тоқтатыңыз." : !EX.end ? (EX.v > ve - 1.5 ? "Қызғылт дақ баяу жоғалады: енді тамшылатып құйыңыз." : "Түссіз: қышқыл әлі артық.") : EX.flow > 0 ? "<b>Түс тұрақты. Кранды жабыңыз!</b>" : over > .25 ? "Артық құйылды: түс тым қою. Нәтиже шын мәннен жоғары шығады." : "<b>Соңғы нүкте.</b> Ақшыл қызғылт түс 30 секунд сақталады."; }
    function push() { var p = upd(r), t = tint(p) * (.32 + Math.min(.68, Math.max(0, EX.v - EX.ca * VA / CB - .05) * .9)); a.set({ v: EX.v, flow: EX.flow, tint: t, blush: EX.v > EX.ca * VA / CB - 4 ? .75 : .35, color: t < .3 ? mix("#8fc3dc", "#f2a3c9", t / .3) : mix("#f2a3c9", "#e0338f", Math.min(1, (t - .3) / .6)) }); if (!EX.end && p >= 8.4) EX.end = EX.v; msg(); return p; }
    function add(d) { EX.v = Math.min(25, EX.v + d); EX.calc = 0; var p = pH(EX.ac, EX.ca, EX.v), z = EX.pts[EX.pts.length - 1]; if (EX.v - z[0] >= .3 || Math.abs(p - z[1]) > .25) EX.pts.push([EX.v, p]); if (EX.v >= 25) EX.flow = 0; }
    r.onclick = function (e) {
      var b = e.target.closest("button"); if (!b) return;
      if (b.hasAttribute("data-f")) { EX.flow = +b.getAttribute("data-f"); if (EX.flow) EX.calc = 0; }
      else if (b.hasAttribute("data-d")) { EX.flow = 0; if (a.drip) a.drip(); add(.05); }
      else if (b.hasAttribute("data-ac")) fresh(b.getAttribute("data-ac")); else if (b.hasAttribute("data-nw")) fresh();
      else if (b.hasAttribute("data-calc")) { var x = CB * EX.v / VA, er = (x / EX.ca - 1) * 100; EX.calc = 1; M.className = "lt-msg lt-box"; M.innerHTML = "C(" + fmt(NM[EX.ac]) + ") = 0,1000 · " + c(EX.v, 2) + " / 25,00 = <b class=\"ac\">" + c(x, 4) + ' М</b><br><span class="sm mut">Шын мәні ' + c(EX.ca, 4) + " М, қателік " + (er > 0 ? "+" : "") + c(er, 1) + " %</span>"; }
      push();
    };
    function tick(now) { if (dead) return; raf = requestAnimationFrame(tick); var dt = Math.min(.1, (now - last) / 1000); last = now; if (EX.flow > 0) { add(dt * ({ .2: .1, .5: .4, 1: 1.5 })[EX.flow]); push(); } }
    push(); raf = requestAnimationFrame(function (t) { last = t; tick(t); });
    return function () { dead = true; EX.flow = 0; cancelAnimationFrame(raf); a.stop(); };
  }

  /* ---------- 9 және 10-слайд ---------- */
  function curve(r, ac, s) {
    var mine = EX.pts.length > 3 && EX.ac === ac, ca = mine ? EX.ca : .1, ve = ca * VA / CB, xm = mine ? 30 : 40, th = theory(ac, ca, xm), dots = [], lo = pH(ac, ca, ve * .998), hi = pH(ac, ca, ve * 1.002);
    var lp = -9; if (mine) EX.pts.forEach(function (p) { if (Math.hypot(p[0] - lp, (p[1] - (EX.lq || 0)) * 1.6) < .9) return; lp = p[0]; EX.lq = p[1]; dots.push({ x: p[0], y: p[1], r: 8, c: "#d81b83" }); });
    function m(n, x) { if (s >= n) dots.push({ x: x, y: pH(ac, ca, x), n: String(n), dx: n === 3 ? -40 : 0, dy: n === 3 ? 10 : -24, a: "middle", r: 13, c: "var(--ink)" }); }
    m(1, 0); dots.length && s >= 1 && (dots[dots.length - 1].dx = 30); m(2, ve * .5); m(3, ve); m(4, Math.min(xm - 3, ve * 1.35));
    q(r, ".lt-fig").innerHTML = chart({ xm: xm, lines: [{ p: th }], dots: dots, bands: s >= 3 ? [{ lo: lo, hi: hi, c: "#d9a514" }] : [] });
    each(r.querySelectorAll("[data-ac]"), function (b) { b.setAttribute("aria-pressed", b.getAttribute("data-ac") === ac); });
    q(r, ".lt-msg").innerHTML = "Секіріс (±0,2 %): pH " + c(lo, 1) + " → " + c(hi, 1) + ". Эквиваленттік нүкте: V = " + c(ve, 2) + " мл, pH " + c(pH(ac, ca, ve), 1) + "." + (mine ? ' <span class="mut">Қызғылт нүктелер — біздің тәжірибе.</span>' : "");
  }
  function indic(r, ac, i) {
    var k = IND[i], ve = 25, V = volAt(ac, .1, k.pT), er = (V - ve) / ve * 100, g = Math.abs(er) <= .3 ? 0 : Math.abs(er) <= 1 ? 1 : 2;
    q(r, ".lt-fig").innerHTML = chart({ xm: 40, lines: [{ p: theory(ac, .1, 40) }], bands: [{ lo: k.lo, hi: k.hi, c: k.c2 }], dots: [{ x: ve, y: pH(ac, .1, ve), c: "var(--ink)", n: "экв. нүкте", dx: 24, dy: 10 }, { x: V, y: k.pT, c: k.c2 }] });
    each(r.querySelectorAll("[data-ac]"), function (b) { b.setAttribute("aria-pressed", b.getAttribute("data-ac") === ac); }); each(r.querySelectorAll("[data-i]"), function (b) { b.setAttribute("aria-pressed", +b.getAttribute("data-i") === i); });
    q(r, ".lt-box").innerHTML = "<h3>" + ["Жарайды", "Шекте тұр", "Жарамайды"][g] + "</h3><p>" + k.n + ": pH " + c(k.lo, 1) + "–" + c(k.hi, 1) + ", " + k.a + " → " + k.b + ".</p><p>Түс V ≈ " + c(V, 2) + " мл-де өзгереді, қателік " + (er > 0 ? "+" : "") + c(er, Math.abs(er) < 1 ? 2 : 0) + " %.</p>";
  }

  var st = document.createElement("style"); st.textContent = `
:root .lc-s.title .lt-h{font:800 120px/1 var(--f-read)!important;margin:0 0 26px!important;color:var(--pa)!important;letter-spacing:-.02em}
.lt-li{display:grid;gap:20px}.lt-li li{position:relative;padding-left:40px;margin:0}.lt-li li::before{content:"";position:absolute;left:4px;top:.5em;width:14px;height:14px;border-radius:50%;background:var(--pa)}
.lt-plan{display:grid;grid-template-columns:1fr 1fr;grid-auto-flow:column;grid-template-rows:repeat(4,1fr);gap:22px 40px;flex:1}.lt-plan li{margin:0;display:flex}.lc-s .lt-plan button{width:100%;justify-content:flex-start;gap:26px;font-size:36px;text-align:left;padding:14px 30px}.lt-plan i{font-style:normal;font-size:44px;font-weight:800;color:var(--pa);min-width:44px}
.lt-box{padding:22px 28px!important;border:2px solid var(--line);border-radius:16px;background:var(--surface)}.lt-box p:last-child{margin:0}.lt-li+.lt-box{margin-top:26px!important}
.lt-fig{align-self:stretch;min-height:0;position:relative}.lt-fig>svg{position:absolute;inset:0}.port .lt-fig{height:600px}
.lt-w4{display:grid;grid-template-columns:1fr 1fr;gap:14px;margin-bottom:24px}.lt-w4:empty{display:none}.lc-s .lt-wi table{font-size:28px}
.lt-cnt{display:grid;grid-template-columns:repeat(3,1fr);gap:14px;margin:0 0 22px}.lt-cnt div{padding:14px 18px;border:2px solid var(--line);border-radius:14px;background:var(--surface)}.lt-cnt span{display:block;font-size:24px;color:var(--ink2);white-space:nowrap}.lt-cnt b{font-size:58px;line-height:1.15}
.lt-msg{min-height:92px}
.lt-3f{width:100%;flex:1;min-height:0;display:block}.lc-s .lt-eq{flex:none;margin-top:18px}
.live{padding-top:26px!important}.live h2{margin-bottom:14px!important}.lt-live{flex:1;min-height:0;display:grid;grid-template-columns:1fr 1fr;gap:40px}.lt-side{display:flex;flex-direction:column;gap:14px;justify-content:center}.lt-side p{margin:0!important}
.lt-rd{display:flex;gap:34px;align-items:center}.lt-rd span{display:block;font-size:25px}.lt-rd b{display:block;font-size:54px;line-height:1.15;font-variant-numeric:tabular-nums;white-space:nowrap}.lt-lp{flex:none;width:250px;height:260px}
.lt-tap{display:grid;grid-template-columns:repeat(3,1fr);gap:10px}.lc-s .lt-tap button{padding:8px 10px}
.lt-live .lt-msg{min-height:104px;font-size:30px}
.port .lt-live{grid-template-columns:1fr}
.lt-n{counter-reset:n;display:grid;gap:18px;margin:28px 0!important}.lt-n li{counter-increment:n;position:relative;padding-left:58px;margin:0}.lt-n li::before{content:counter(n);position:absolute;left:0;top:2px;width:40px;height:40px;border-radius:50%;background:var(--ink);color:var(--surface);display:grid;place-items:center;font-size:24px;font-weight:700}
.lt-ind{display:grid;grid-template-columns:1fr 1fr;gap:12px;margin:22px 0}.lc-s .lt-ind button{justify-content:flex-start;font-size:26px;padding:8px 16px;min-height:62px}.lt-ind i{flex:none;width:44px;height:28px;border-radius:7px;border:1px solid var(--ink2)}
.lt-f{flex:1;display:flex;flex-direction:column;justify-content:center;align-items:flex-start;gap:20px}.lt-f p{margin:0!important}.lc-s .lt-f .big{font-size:56px}.lt-fr{display:inline-grid;vertical-align:middle;text-align:center}.lt-fr span:first-child{border-bottom:4px solid currentColor;padding:0 14px 4px}
.lt-p{font-size:33px}.lt-st{display:grid;gap:14px;margin:0 0 22px!important}.lt-st li{display:grid;grid-template-columns:430px 1fr;gap:24px;align-items:center;padding:12px 24px;margin:0;border:2px solid var(--line);border-radius:14px;background:var(--surface)}.port .lt-st li{grid-template-columns:1fr;gap:4px}
.lt-q{display:grid;grid-template-columns:1fr 1fr;gap:26px 40px;flex:1}.lt-q li{margin:0;padding:24px 28px;border:2px solid var(--line);border-radius:16px;background:var(--surface);display:flex;flex-direction:column;align-items:flex-start}.lt-a{margin-top:16px;padding-left:18px;border-left:5px solid var(--pa)}.port .lt-q{grid-template-columns:1fr}
.lt-fb{display:grid;gap:12px;margin:18px 0}.lc-s .lt-fb button{justify-content:space-between;width:100%}.lt-fb b{font-size:38px;color:var(--pa)}
.port .lt-plan{grid-template-columns:1fr;grid-auto-flow:row;grid-template-rows:none}
:root .port .lc-s.title .lt-h{font-size:96px!important}.port .lt-3f{flex:none;height:260px}.port .lt-3f text{font-size:33px}.port .lt-bt{height:430px}
`; document.head.appendChild(st);
  CHB_LECT.add({ id: "titr", t: "Титрлеу", page: "acbook/a8", back: "#acbook/a8", sl: SL });
})();
/* LECTT-END */