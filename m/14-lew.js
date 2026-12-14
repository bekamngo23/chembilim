/* LEW-BEGIN */
/* chembilim · Жалпы химия: «Донорлы-акцепторлы байланыс және Льюис теориясы» сабағы (V225).
   Интерактив: электрон жұбының донордан акцепторға берілуі (4 мысал, 3 қадам). */
(function boot(n) {
  if (window.CHB_LEW) return;
  if (!window.CRS || !CRS.gen || !CRS.gen.L || !window.VIZ || typeof window.blockH !== "function") { if ((n || 0) < 400) setTimeout(function () { boot((n || 0) + 1); }, 50); return; }
  window.CHB_LEW = 1;
  var ID = "l19";

  /* ---------- интерактив ---------- */
  var EX = [
    { k: "NH₄⁺", d: "H₃N", a: "H⁺", ds: "N", as: "H", prod: "NH₄⁺", eq: "NH₃ + H⁺ → NH₄⁺",
      s: ["Азотта бес валенттік электрон бар: үшеуі H-пен байланысқан, екеуі — **бөлінбеген жұп**. Протонның (H⁺) электроны жоқ, оның 1s-орбиталі **бос**.", "Азот өзінің жұбын бос орбитальға береді: аммиак — **донор**, протон — **акцептор**.", "Жаңа N–H байланысы түзілді. Ол қалған үшеуінен еш айырмашылығы жоқ: NH₄⁺ ионындағы төрт байланыс бірдей, ион тетраэдр пішінді."] },
    { k: "H₃O⁺", d: "H₂O", a: "H⁺", ds: "O", as: "H", prod: "H₃O⁺", eq: "H₂O + H⁺ → H₃O⁺",
      s: ["Оттекте екі бөлінбеген жұп бар. Протонның бос 1s-орбиталі электрон жұбын күтіп тұр.", "Оттектің бір жұбы протонға беріледі: су — **донор**, H⁺ — **акцептор**.", "**Гидроксоний** ионы түзілді. Қышқыл ерітінділерде H⁺ жеке жүрмейді, осы H₃O⁺ түрінде болады."] },
    { k: "BF₃·NH₃", d: "H₃N", a: "BF₃", ds: "N", as: "B", prod: "H₃N→BF₃", eq: "NH₃ + BF₃ → H₃N→BF₃",
      s: ["Бор үш байланыс түзген, айналасында тек 6 электрон — бір p-орбиталь **бос**. Аммиакта азоттың бөлінбеген жұбы бар.", "Азоттың жұбы бордың бос орбиталіне өтеді. Протон жоқ, бірақ бұл да қышқыл-негіздік реакция: BF₃ — **Льюис қышқылы**, NH₃ — **Льюис негізі**.", "Аддукт түзілді. Енді бордың да айналасында 8 электрон (октет). Байланысты көрсеткімен белгілейді: H₃N→BF₃."] },
    { k: "[Cu(NH₃)₄]²⁺", d: "H₃N", a: "Cu²⁺", ds: "N", as: "Cu", prod: "[Cu(NH₃)₄]²⁺", eq: "Cu²⁺ + 4NH₃ → [Cu(NH₃)₄]²⁺",
      s: ["Мыс ионында электрон жұптарын қабылдай алатын **бос орбитальдар** бар. Аммиак — бөлінбеген жұбы бар **лиганд**.", "Төрт аммиак молекуласының әрқайсысы бір жұптан береді: NH₃ — донор, Cu²⁺ — акцептор (комплекс түзуші).", "Ашық көк түсті **комплекс ион** түзілді. Координациялық сан — 4: орталық ионға төрт донор атом қосылған."] }
  ];
  function rich2(t) { try { return window.rich ? rich(t) : t; } catch (e) { return t; } }
  VIZ.lewis = function (el) {
    var ei = 0, st = 0;
    el.innerHTML = '<section class="tool lw"><h3>Электрон жұбы қалай беріледі?</h3><p class="intro">Мысалды таңдап, «Келесі қадам» батырмасын басыңыз.</p>' +
      '<div class="lw-ex" role="group" aria-label="Мысалдар">' + EX.map(function (x, i) { return '<button type="button" data-i="' + i + '" aria-pressed="' + (i === 0) + '">' + x.k + '</button>'; }).join("") + '</div>' +
      '<svg class="lw-svg" viewBox="0 0 340 150" role="img" aria-label="Донор мен акцептор"></svg>' +
      '<div class="lw-st" aria-live="polite"></div><div class="tt-btns"><button type="button" class="btn lw-back">← Артқа</button><button type="button" class="btn pri lw-next">Келесі қадам →</button></div></section>';
    var sv = el.querySelector(".lw-svg"), cap = el.querySelector(".lw-st"), nx = el.querySelector(".lw-next"), bk = el.querySelector(".lw-back");
    function draw() {
      var x = EX[ei], g = "";
      /* донор (сол) және акцептор (оң) */
      g += '<text class="lw-lb" x="80" y="28">ДОНОР</text><text class="lw-lb" x="262" y="28">АКЦЕПТОР</text>';
      g += '<circle class="lw-at d" cx="80" cy="80" r="30"/><text class="lw-sy" x="80" y="88">' + x.ds + '</text><text class="lw-sub" x="80" y="128">' + x.d + '</text>';
      g += '<circle class="lw-at a" cx="262" cy="80" r="' + (x.as === "H" ? 20 : 28) + '"/><text class="lw-sy" x="262" y="88">' + x.as + '</text><text class="lw-sub" x="262" y="128">' + x.a + '</text>';
      /* бос орбиталь */
      g += '<rect class="lw-orb' + (st >= 2 ? " full" : "") + '" x="' + (x.as === "H" ? 216 : 208) + '" y="66" width="26" height="28" rx="5"/>';
      if (st === 0) g += '<text class="lw-tip" x="' + (x.as === "H" ? 229 : 221) + '" y="56">бос</text>';
      /* көрсеткі */
      if (st === 1) g += '<path class="lw-arr" d="M122 70 Q 170 30 ' + (x.as === "H" ? 214 : 206) + ' 70" marker-end="url(#lwh)"/>';
      /* байланыс сызығы */
      if (st >= 2) g += '<line class="lw-bond" x1="110" y1="80" x2="' + (x.as === "H" ? 242 : 234) + '" y2="80"/>';
      /* электрон жұбы */
      var px = st === 0 ? 118 : st === 1 ? 118 : (x.as === "H" ? 176 : 172);
      g += '<g class="lw-pair" style="transform:translateX(' + (px - 118) + 'px)"><circle cx="118" cy="73" r="4.2"/><circle cx="118" cy="87" r="4.2"/></g>';
      if (st >= 2) g += '<text class="lw-prod" x="171" y="146">' + x.prod + '</text>';
      sv.innerHTML = '<defs><marker id="lwh" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" class="lw-mh"/></marker></defs>' + g;
      cap.innerHTML = '<b>' + (st + 1) + ' / 3.</b> ' + rich2(x.s[st]) + (st === 2 ? '<div class="rx-eq">' + x.eq + '</div>' : '');
      nx.textContent = st < 2 ? "Келесі қадам →" : "↺ Басынан"; bk.disabled = st === 0;
      [].forEach.call(el.querySelectorAll("[data-i]"), function (b) { b.setAttribute("aria-pressed", String(+b.getAttribute("data-i") === ei)); });
    }
    el.querySelector(".lw-ex").addEventListener("click", function (e) { var b = e.target.closest("[data-i]"); if (!b) return; ei = +b.getAttribute("data-i"); st = 0; draw(); });
    nx.onclick = function () { st = st < 2 ? st + 1 : 0; draw(); try { if (st === 2 && window.sfx) sfx("ding"); } catch (e) {} };
    bk.onclick = function () { if (st > 0) { st--; draw(); } };
    draw();
  };
  var css = '.lw-ex{display:flex;flex-wrap:wrap;gap:6px;margin:4px 0 10px}.lw-ex button{min-height:38px;padding:0 12px;border:1px solid var(--line,#dfe4e7);border-radius:999px;background:var(--surface,#fff);color:inherit;font:inherit;font-size:14px;font-weight:600;cursor:pointer}.lw-ex [aria-pressed=true]{background:var(--pa,#0f766e);color:#fff;border-color:transparent}' +
    '.lw-svg{display:block;width:100%;max-width:520px;margin:0 auto;height:auto}.lw-lb{font:700 10px system-ui;letter-spacing:.08em;fill:var(--ink3,#7a8790);text-anchor:middle}' +
    '.lw-at{stroke-width:1.5}.lw-at.d{fill:hsl(210 45% 92%);stroke:hsl(210 35% 60%)}.lw-at.a{fill:hsl(35 55% 91%);stroke:hsl(35 40% 58%)}' +
    ':root[data-theme=dark] .lw-at.d{fill:hsl(210 25% 22%)}:root[data-theme=dark] .lw-at.a{fill:hsl(35 25% 22%)}@media (prefers-color-scheme:dark){:root:not([data-theme=light]) .lw-at.d{fill:hsl(210 25% 22%)}:root:not([data-theme=light]) .lw-at.a{fill:hsl(35 25% 22%)}}' +
    '.lw-sy{font:700 22px system-ui;text-anchor:middle;fill:var(--ink,#1a2a33)}.lw-sub{font:600 13px system-ui;text-anchor:middle;fill:var(--ink2,#4b5b64)}' +
    '.lw-orb{fill:none;stroke:hsl(35 40% 50%);stroke-width:1.5;stroke-dasharray:4 3}.lw-orb.full{stroke-dasharray:none;stroke:var(--pa,#0f766e)}.lw-tip{font:600 10px system-ui;text-anchor:middle;fill:hsl(35 40% 45%)}' +
    '.lw-arr{fill:none;stroke:var(--pa,#0f766e);stroke-width:2;stroke-dasharray:5 4}.lw-mh{fill:var(--pa,#0f766e)}.lw-bond{stroke:var(--pa,#0f766e);stroke-width:3;stroke-linecap:round}' +
    '.lw-pair circle{fill:#d9480f}.lw-pair{transition:transform .7s cubic-bezier(.2,.8,.2,1)}.lw-prod{font:700 15px system-ui;text-anchor:middle;fill:var(--ink,#1a2a33)}' +
    '.lw-st{min-height:4.6em;margin:8px 0;line-height:1.55}.lw-st .rx-eq{margin-top:6px}@media (prefers-reduced-motion:reduce){.lw-pair{transition:none}}';
  var stl = document.createElement("style"); stl.textContent = css; document.head.appendChild(stl);

  /* ---------- V226: симулятор — донор мен акцепторды таңда, жақындат ---------- */
  var DN = {
    NH3: { n: "NH₃", c: "N", sub: ["H", "H", "H"], lp: 1, q: "" },
    H2O: { n: "H₂O", c: "O", sub: ["H", "H"], lp: 2, q: "" },
    OH: { n: "OH⁻", c: "O", sub: ["H"], lp: 3, q: "−" },
    F: { n: "F⁻", c: "F", sub: [], lp: 4, q: "−" },
    Cl: { n: "Cl⁻", c: "Cl", sub: [], lp: 4, q: "−" },
    CH4: { n: "CH₄", c: "C", sub: ["H", "H", "H", "H"], lp: 0, q: "" }
  };
  var AC = {
    H: { n: "H⁺", c: "H", sub: [], e0: 0, e1: 2, q: "+", orb: "бос 1s-орбиталь" },
    BF3: { n: "BF₃", c: "B", sub: ["F", "F", "F"], e0: 6, e1: 8, q: "", orb: "бос 2p-орбиталь" },
    AlCl3: { n: "AlCl₃", c: "Al", sub: ["Cl", "Cl", "Cl"], e0: 6, e1: 8, q: "", orb: "бос 3p-орбиталь" },
    Ag: { n: "Ag⁺", c: "Ag", sub: [], q: "+", orb: "бос 5s/5p-орбитальдар" },
    Cu: { n: "Cu²⁺", c: "Cu", sub: [], q: "2+", orb: "бос 4s/4p-орбитальдар" },
    CH4: { n: "CH₄", c: "C", sub: ["H", "H", "H", "H"], q: "", full: 1 }
  };
  /* [өнім, теңдеу, түсініктеме]; null — тұрақты донорлы-акцепторлы өнім жоқ (түсініктеме ғана) */
  var RX = {
    "NH3|H": ["NH₄⁺", "NH₃ + H⁺ → NH₄⁺", "Аммоний ионы. Төрт N–H байланысы бірдей, ион тетраэдр пішінді."],
    "H2O|H": ["H₃O⁺", "H₂O + H⁺ → H₃O⁺", "Гидроксоний ионы. Қышқыл ерітінділерде H⁺ осы түрде болады."],
    "OH|H": ["H₂O", "OH⁻ + H⁺ → H₂O", "Бейтараптану реакциясының мәні осы: гидроксид-ион протонға электрон жұбын береді."],
    "F|H": ["HF", "F⁻ + H⁺ → HF", "Фтор сутек — әлсіз қышқыл, сондықтан F⁻ протонды жақсы ұстайды."],
    "Cl|H": ["HCl", "Cl⁻ + H⁺ → HCl", "Байланыс түзіледі, бірақ суда HCl толық иондарға ыдырайды: Cl⁻ — өте әлсіз негіз."],
    "NH3|BF3": ["H₃N→BF₃", "NH₃ + BF₃ → H₃N→BF₃", "Аддукт. Бордың айналасында енді 8 электрон."],
    "H2O|BF3": ["H₂O→BF₃", "H₂O + BF₃ → H₂O→BF₃", "Су да донор: оттектің бір жұбы борға беріледі."],
    "OH|BF3": ["[BF₃OH]⁻", "OH⁻ + BF₃ → [BF₃OH]⁻", "Анион — күшті донор, бор тетраэдрлік ортаға ие болады."],
    "F|BF3": ["BF₄⁻", "F⁻ + BF₃ → BF₄⁻", "Тетрафторборат ионы: төрт B–F байланысы бірдей."],
    "Cl|BF3": [null, "", "Тұрақты өнім түзілмейді: бор кішкентай, ал Cl⁻ үлкен әрі әлсіз донор."],
    "NH3|AlCl3": ["H₃N→AlCl₃", "NH₃ + AlCl₃ → H₃N→AlCl₃", "Аддукт: алюминийдің айналасында 8 электрон."],
    "H2O|AlCl3": ["[Al(H₂O)₆]³⁺", "AlCl₃ + 6H₂O → [Al(H₂O)₆]³⁺ + 3Cl⁻", "Суда алюминий алты су молекуласынан жұп алады (аквакомплекс), сосын гидролизденеді."],
    "OH|AlCl3": ["[Al(OH)₄]⁻", "Al³⁺ + 4OH⁻ → [Al(OH)₄]⁻", "Артық сілтіде тетрагидроксоалюминат түзіледі. Аз сілтіде алдымен Al(OH)₃↓ тұнады."],
    "F|AlCl3": ["[AlF₆]³⁻", "Al³⁺ + 6F⁻ → [AlF₆]³⁻", "Гексафтороалюминат — криолит Na₃[AlF₆] құрамындағы ион."],
    "Cl|AlCl3": ["AlCl₄⁻", "AlCl₃ + Cl⁻ → AlCl₄⁻", "Осы қасиеті үшін AlCl₃ органикалық синтезде катализатор (Льюис қышқылы) болады."],
    "NH3|Ag": ["[Ag(NH₃)₂]⁺", "Ag⁺ + 2NH₃ → [Ag(NH₃)₂]⁺", "Күміс аммиакаты: координациялық сан 2. «Күміс айна» реакциясының реактиві."],
    "H2O|Ag": [null, "", "Ag⁺ суда гидраттанады, бірақ су молекулалары әлсіз ұсталады — тұрақты комплекс жоқ."],
    "OH|Ag": [null, "2Ag⁺ + 2OH⁻ → Ag₂O↓ + H₂O", "Комплекс емес, қоңыр Ag₂O тұнбасы түзіледі."],
    "F|Ag": [null, "", "AgF — суда еритін тұз; тұрақты фторидті комплекс түзілмейді."],
    "Cl|Ag": [null, "Ag⁺ + Cl⁻ → AgCl↓", "Ақ AgCl тұнбасы түзіледі. Тек концентрлі Cl⁻ ерітіндісінде [AgCl₂]⁻ комплексі пайда болады."],
    "NH3|Cu": ["[Cu(NH₃)₄]²⁺", "Cu²⁺ + 4NH₃ → [Cu(NH₃)₄]²⁺", "Ашық көк аммиакат: координациялық сан 4."],
    "H2O|Cu": ["[Cu(H₂O)₆]²⁺", "Cu²⁺ + 6H₂O → [Cu(H₂O)₆]²⁺", "Аквакомплекс: мыс тұздары ерітіндісінің көгілдір түсі осыдан."],
    "OH|Cu": [null, "Cu²⁺ + 2OH⁻ → Cu(OH)₂↓", "Комплекс емес, көк Cu(OH)₂ тұнбасы түзіледі."],
    "F|Cu": [null, "", "Тұрақты фторидті комплекс түзілмейді."],
    "Cl|Cu": ["[CuCl₄]²⁻", "Cu²⁺ + 4Cl⁻ → [CuCl₄]²⁻", "Концентрлі тұз қышқылында сары-жасыл хлоридті комплекс түзіледі."]
  };
  function lewisG(sp, side, cx, cy, isA) {
    /* side: донорда орынбасарлар сол жақта, белсенді жұп оңда; акцепторда керісінше */
    var g = "", n = sp.sub.length, R = 34, ang = [];
    var base = side < 0 ? (n === 2 ? [180, 270] : [180, 120, 240, 90, 270]) : [0, 60, 300, 90, 270];
    if (sp.c === "C") base = side < 0 ? [180, 90, 270, 0] : [0, 90, 270, 180];
    for (var i = 0; i < n; i++) ang.push(base[i]);
    ang.forEach(function (a) { var r = a * Math.PI / 180, x = cx + R * Math.cos(r), y = cy - R * Math.sin(r), x0 = cx + 14 * Math.cos(r), y0 = cy - 14 * Math.sin(r), x1 = cx + (R - 11) * Math.cos(r), y1 = cy - (R - 11) * Math.sin(r);
      g += '<line class="ls-b" x1="' + x0.toFixed(1) + '" y1="' + y0.toFixed(1) + '" x2="' + x1.toFixed(1) + '" y2="' + y1.toFixed(1) + '"/><text class="ls-s" x="' + x.toFixed(1) + '" y="' + (y + 5).toFixed(1) + '">' + sp.sub[ang.indexOf(a)] + '</text>'; });
    /* бөлінбеген жұптар (донорда; белсенді жұп бөлек салынады) */
    if (!isA && sp.lp) { var free = [90, 270, 180, 0, 60, 300, 120, 240].map(function (a) { return side < 0 ? a : (180 - a + 360) % 360; }).filter(function (a) { return ang.indexOf(a) < 0 && a !== (side < 0 ? 0 : 180); }).slice(0, sp.lp - 1);
      free.forEach(function (a) { var r = a * Math.PI / 180, px = -Math.sin(r) * 5, py = -Math.cos(r) * 5, x = cx + 21 * Math.cos(r), y = cy - 21 * Math.sin(r); g += '<circle class="ls-e" cx="' + (x + px).toFixed(1) + '" cy="' + (y + py).toFixed(1) + '" r="3"/><circle class="ls-e" cx="' + (x - px).toFixed(1) + '" cy="' + (y - py).toFixed(1) + '" r="3"/>'; }); }
    g += '<text class="ls-c" x="' + cx + '" y="' + (cy + 7) + '">' + sp.c + '</text>';
    if (sp.q) g += '<text class="ls-q" x="' + (cx + 16) + '" y="' + (cy - 14) + '">' + sp.q + '</text>';
    return g;
  }
  VIZ.lewsim = function (el) {
    var dk = "NH3", ak = "BF3", dx = 0, done = false, W = 360, CY = 92;
    el.innerHTML = '<section class="tool ls"><h3>Симулятор: донорды акцепторға жақындат</h3><p class="intro">Донор мен акцепторды таңдаңыз. Донорды оңға сүйреңіз немесе «Жақындату» батырмасын басыңыз.</p>' +
      '<div class="ls-pk"><div><small>Донор (Льюис негізі)</small><div class="ls-row" data-r="d">' + Object.keys(DN).map(function (k) { return '<button type="button" data-d="' + k + '">' + DN[k].n + '</button>'; }).join("") + '</div></div>' +
      '<div><small>Акцептор (Льюис қышқылы)</small><div class="ls-row" data-r="a">' + Object.keys(AC).map(function (k) { return '<button type="button" data-a="' + k + '">' + AC[k].n + '</button>'; }).join("") + '</div></div></div>' +
      '<svg class="ls-svg" viewBox="0 0 ' + W + ' 175" role="img" aria-label="Донор мен акцептор"></svg>' +
      '<div class="ls-out" aria-live="polite"></div><div class="tt-btns"><button type="button" class="btn pri ls-go">Жақындату →</button><button type="button" class="btn ls-rs">↺ Қайта бастау</button></div></section>';
    var sv = el.querySelector(".ls-svg"), out = el.querySelector(".ls-out"), go = el.querySelector(".ls-go");
    function ok() { return DN[dk].lp > 0 && !AC[ak].full; }
    function draw() {
      var D = DN[dk], A = AC[ak], dcx = 80 + dx, acx = 270, x = "";
      x += '<text class="ls-lb" x="80" y="18">ДОНОР</text><text class="ls-lb" x="270" y="18">АКЦЕПТОР</text>';
      if (done && ok()) x += '<line class="ls-new" x1="' + (dcx + 14) + '" y1="' + CY + '" x2="' + (acx - 14) + '" y2="' + CY + '"/>';
      x += '<g class="ls-dn" tabindex="0" role="button" aria-label="Донорды сүйреу">' + lewisG(D, -1, dcx, CY, false);
      if (D.lp) { var px = done && ok() ? acx - 22 : dcx + 22; x += '<g class="ls-pair' + (done && ok() ? " in" : "") + '"><circle cx="' + px + '" cy="' + (CY - 5) + '" r="3.6"/><circle cx="' + px + '" cy="' + (CY + 5) + '" r="3.6"/></g>'; }
      x += '<rect class="ls-hit" x="' + (dcx - 55) + '" y="' + (CY - 55) + '" width="110" height="110" fill="transparent"/></g>';
      x += lewisG(A, 1, acx, CY, true);
      if (!A.full) x += '<rect class="ls-orb' + (done && ok() ? " full" : "") + '" x="' + (acx - 30) + '" y="' + (CY - 12) + '" width="16" height="24" rx="4"/>';
      x += '<text class="ls-nm" x="' + dcx + '" y="160">' + D.n + '</text><text class="ls-nm" x="270" y="160">' + A.n + '</text>';
      sv.innerHTML = x;
      [].forEach.call(el.querySelectorAll("[data-d]"), function (b) { b.setAttribute("aria-pressed", String(b.getAttribute("data-d") === dk)); });
      [].forEach.call(el.querySelectorAll("[data-a]"), function (b) { b.setAttribute("aria-pressed", String(b.getAttribute("data-a") === ak)); });
      go.disabled = done;
      bindDrag();
    }
    function info() {
      var D = DN[dk], A = AC[ak];
      return '<p class="ls-hint">' + D.n + ': бөлінбеген жұп — <b>' + D.lp + '</b>. ' + A.n + ': ' + (A.full ? '<b>бос орбиталь жоқ</b> (октет толық)' : '<b>' + A.orb + '</b>' + (A.e0 != null ? ', айналасында ' + A.e0 + ' электрон' : '')) + '.</p>';
    }
    function finish() {
      done = true; dx = 120; var D = DN[dk], A = AC[ak], k = dk + "|" + ak, r = RX[k], h;
      if (!D.lp) h = '<p class="ls-no">✕ Байланыс түзілмейді: CH₄ молекуласында <b>бөлінбеген электрон жұбы жоқ</b>, ол донор бола алмайды. Барлық сегіз электрон C–H байланыстарында.</p>';
      else if (A.full) h = '<p class="ls-no">✕ Байланыс түзілмейді: CH₄-те <b>бос орбиталь жоқ</b>, көміртектің октеті толық. Акцепторға бос орбиталь керек.</p>';
      else if (r && r[0]) h = '<p class="ls-yes">✓ Донорлы-акцепторлы байланыс түзілді: <b>' + r[0] + '</b></p><div class="rx-eq">' + r[1] + '</div><p>' + r[2] + (A.e1 && r[2].indexOf('электрон') < 0 ? ' Акцептордың айналасындағы электрон саны: ' + A.e0 + ' → ' + A.e1 + '.' : '') + '</p>';
      else h = '<p class="ls-no">○ Жұп пен бос орбиталь бар, бірақ тұрақты донорлы-акцепторлы өнім түзілмейді.</p>' + (r && r[1] ? '<div class="rx-eq">' + r[1] + '</div>' : '') + '<p>' + (r ? r[2] : "") + '</p>';
      out.innerHTML = h; draw();
      if (!ok()) { sv.classList.remove("shake"); void sv.getBoundingClientRect(); sv.classList.add("shake"); setTimeout(function () { dx = 0; draw(); }, 650); }
      try { if (window.sfx) sfx(ok() && r && r[0] ? "ding" : "thud"); } catch (e) {}
    }
    function reset() { done = false; dx = 0; out.innerHTML = info(); draw(); }
    function bindDrag() {
      var g = sv.querySelector(".ls-dn"); if (!g || done) return;
      g.onkeydown = function (e) { if (e.key === "Enter" || e.key === " " || e.key === "ArrowRight") { e.preventDefault(); finish(); } };
      g.onpointerdown = function (e) {
        e.preventDefault(); var pt = sv.createSVGPoint(), m = sv.getScreenCTM().inverse(); pt.x = e.clientX; var x0 = pt.matrixTransform(m).x - dx;
        try { g.setPointerCapture(e.pointerId); } catch (er) {}
        g.onpointermove = function (ev) { pt.x = ev.clientX; pt.y = ev.clientY; var xx = pt.matrixTransform(sv.getScreenCTM().inverse()).x; dx = Math.max(0, Math.min(120, xx - x0)); var gg = sv.querySelector(".ls-dn"); if (gg) gg.setAttribute("transform", "translate(" + dx + " 0)"); };
        g.onpointerup = function () { g.onpointermove = null; if (dx > 70) finish(); else { dx = 0; draw(); } };
      };
    }
    el.querySelector(".ls-pk").addEventListener("click", function (e) { var b = e.target.closest("[data-d],[data-a]"); if (!b) return; if (b.hasAttribute("data-d")) dk = b.getAttribute("data-d"); else ak = b.getAttribute("data-a"); reset(); });
    go.onclick = finish; el.querySelector(".ls-rs").onclick = reset;
    reset();
  };
  var css2 = '.ls-pk{display:grid;gap:8px;margin:4px 0 8px}.ls-pk small{display:block;font-size:12px;font-weight:600;color:var(--ink3,#6b7b85);margin-bottom:4px}.ls-row{display:flex;flex-wrap:wrap;gap:6px}' +
    '.ls-row button{min-height:38px;min-width:48px;padding:0 12px;border:1px solid var(--line,#dfe4e7);border-radius:999px;background:var(--surface,#fff);color:inherit;font:inherit;font-size:14px;font-weight:600;cursor:pointer}.ls-row [aria-pressed=true]{background:var(--pa,#0f766e);color:#fff;border-color:transparent}' +
    '.ls-svg{display:block;width:100%;max-width:560px;margin:0 auto;height:auto;touch-action:none;user-select:none}.ls-dn{cursor:grab}.ls-dn:focus-visible{outline:none}.ls-dn:focus-visible .ls-c{fill:var(--pa,#0f766e)}' +
    '.ls-lb{font:700 10px system-ui;letter-spacing:.08em;fill:var(--ink3,#7a8790);text-anchor:middle}.ls-c{font:700 20px system-ui;text-anchor:middle;fill:var(--ink,#1a2a33)}.ls-s{font:600 15px system-ui;text-anchor:middle;fill:var(--ink2,#4b5b64)}.ls-q{font:700 12px system-ui;fill:var(--ink,#1a2a33)}' +
    '.ls-b{stroke:var(--ink2,#4b5b64);stroke-width:2;stroke-linecap:round}.ls-e{fill:var(--ink2,#4b5b64)}.ls-pair circle{fill:#d9480f}.ls-pair{transition:all .6s cubic-bezier(.2,.8,.2,1)}' +
    '.ls-orb{fill:none;stroke:hsl(35 45% 50%);stroke-width:1.6;stroke-dasharray:4 3}.ls-orb.full{stroke:var(--pa,#0f766e);stroke-dasharray:none}.ls-new{stroke:var(--pa,#0f766e);stroke-width:3;stroke-linecap:round}' +
    '.ls-nm{font:700 14px system-ui;text-anchor:middle;fill:var(--ink,#1a2a33)}.ls-out{min-height:4.4em;margin:8px 0;line-height:1.55}.ls-yes{color:var(--pa,#0f766e);font-weight:600;margin:0 0 6px}.ls-no{color:#b4441c;font-weight:600;margin:0 0 6px}:root[data-theme=dark] .ls-no{color:#ff9a76}.ls-hint{color:var(--ink2,#4b5b64);margin:0}' +
    '.ls-svg.shake{animation:lsk .45s}@keyframes lsk{20%{transform:translateX(-6px)}40%{transform:translateX(6px)}60%{transform:translateX(-4px)}80%{transform:translateX(3px)}}@media (prefers-reduced-motion:reduce){.ls-pair{transition:none}.ls-svg.shake{animation:none}}@media (min-width:700px){.ls-pk{grid-template-columns:1fr 1fr}}';
  var stl2 = document.createElement("style"); stl2.textContent = css2; document.head.appendChild(stl2);

  /* V227: «Симуляциялар» бөліміне де қосу: #sim/lewis */
  var TH = "data:image/svg+xml;utf8," + encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 180"><rect width="320" height="180" fill="#0c1622"/><circle cx="105" cy="90" r="34" fill="#16324a" stroke="#5f8fb8" stroke-width="2"/><text x="105" y="101" font-family="system-ui,sans-serif" font-size="30" font-weight="700" fill="#e8f1f8" text-anchor="middle">N</text><circle cx="152" cy="82" r="5" fill="#ff7a3d"/><circle cx="152" cy="98" r="5" fill="#ff7a3d"/><path d="M160 70 Q190 40 214 72" fill="none" stroke="#3fc1a5" stroke-width="3" stroke-dasharray="6 5"/><path d="M208 64 L216 75 L203 74 Z" fill="#3fc1a5"/><rect x="200" y="76" width="18" height="28" rx="4" fill="none" stroke="#d9a35a" stroke-width="2" stroke-dasharray="5 4"/><circle cx="250" cy="90" r="30" fill="#3a2c18" stroke="#c39350" stroke-width="2"/><text x="250" y="101" font-family="system-ui,sans-serif" font-size="28" font-weight="700" fill="#f6ead8" text-anchor="middle">B</text></svg>');
  /* V229: қосымша симуляциялар тізілімі. Басқа модульдер window.CHB_SIMX-ке {id, grp, t, short, d, img, lead, viz:[...], lesson:[href, text]} қосады. */
  var SX = window.CHB_SIMX = window.CHB_SIMX || [];
  SX.unshift({ id: "lewis", grp: "Химиялық байланыс", t: "Донор-акцептор байланысы", short: "Донор-акцептор", d: "Электрон жұбын бос орбитальға бер: NH₄⁺, H₃O⁺, BF₃, комплекстер.", img: TH, lead: "Электрон жұбы донордан акцептордың бос орбиталіне қалай өтеді? Өзіңіз жұптап көріңіз, сосын мысалдарды қадаммен қараңыз.", viz: ["lewsim", "lewis"], lesson: ["#gen/" + ID, "Толық сабақ: «Донорлы-акцепторлы байланыс және Льюис теориясы» →"] });
  if (window.PAGES && PAGES.sim && !PAGES.sim.lew) {
    var so = PAGES.sim;
    PAGES.sim = function (main, sub) {
      var X = null; SX.forEach(function (x) { if (x.id === sub) X = x; });
      if (X) {
        so.call(this, main);
        try {
          var mh = main.querySelector(".mh");
          [].forEach.call([].slice.call(main.children), function (c) { if (!c.matches(".backbar,.mh,.x-tabs2")) c.remove(); });
          if (mh) { var h1 = mh.querySelector("h1"); if (h1) h1.textContent = X.t; var ld = mh.querySelector(".lead"); if (ld) ld.textContent = X.lead; var cr = mh.querySelector(".crumb"); if (cr) cr.innerHTML = '<a href="#sim">Симуляциялар</a>'; }
          var bb = main.querySelector(".backbtn"); if (bb) bb.setAttribute("href", "#sim");
          var w = document.createElement("div"); w.className = "lw-simpg"; w.innerHTML = X.viz.map(function (v) { return '<div class="viz" data-viz="' + v + '"></div>'; }).join("") + '<p class="lw-more">' + (X.lesson ? '<a class="btn" href="' + X.lesson[0] + '">' + X.lesson[1] + '</a> ' : '') + '<a class="btn" href="#sim">← Барлық симуляциялар</a></p>';
          main.appendChild(w); [].forEach.call(w.querySelectorAll(".viz"), function (v) { var f = VIZ[v.getAttribute("data-viz")]; if (f) f(v); });
          try { document.title = X.t + " · chembilim"; } catch (e) {}
        } catch (e) {}
        return;
      }
      var r = so.apply(this, arguments);
      try {
        if (!sub) {
          var grs = main.querySelectorAll(".x3g-grid"), last = grs[grs.length - 1], made = {};
          SX.forEach(function (x) {
            if (!last || main.querySelector('a[href="#sim/' + x.id + '"]')) return;
            var gr = made[x.grp];
            if (!gr) [].forEach.call(main.querySelectorAll("h2,h3"), function (h) { if (!gr && h.textContent.trim() === x.grp && h.nextElementSibling && h.nextElementSibling.classList.contains("x3g-grid")) gr = made[x.grp] = h.nextElementSibling; });
            if (!gr) { var hh = last.previousElementSibling, h2 = document.createElement(hh && /^H\d$/.test(hh.tagName) ? hh.tagName : "h2"); if (hh) h2.className = hh.className; h2.textContent = x.grp; gr = document.createElement("div"); gr.className = last.className; last.parentNode.insertBefore(h2, last.nextSibling); h2.parentNode.insertBefore(gr, h2.nextSibling); last = gr; made[x.grp] = gr; }
            gr.insertAdjacentHTML("beforeend", '<a class="x3g-c" href="#sim/' + x.id + '"><span class="x3g-im sm-gim" style="background:#0c1622 url(\'' + x.img + '\') center/cover"><i>' + x.short + '</i></span><b>' + x.t + '</b><small>' + x.d + '</small></a>');
          });
        }
        var tb = main.querySelector(".sm-tabs"); if (tb) SX.forEach(function (x) { if (!tb.querySelector('a[href="#sim/' + x.id + '"]')) tb.insertAdjacentHTML("beforeend", '<a class="tab" role="tab" aria-selected="false" href="#sim/' + x.id + '">' + x.short + '</a>'); });
      } catch (e) {}
      return r;
    };
    PAGES.sim.lew = 1;
    var st3 = document.createElement("style"); st3.textContent = ".lw-simpg{display:grid;gap:16px;margin-top:12px}.lw-more{margin:4px 0 0}"; document.head.appendChild(st3);
    if (/^#sim/.test(location.hash)) { try { if (typeof window.chbRR === "function") chbRR(); } catch (e) {} }
  }

  function bH(x) { return { t: "h", x: x }; } function bP(x) { return { t: "p", x: x }; } function bUL(x) { return { t: "ul", x: x }; } function bEQ(x, c) { return { t: "eq", x: x, c: c }; }
  function bTBL(h, r) { return { t: "tbl", h: h, r: r }; } function bLIFE(x) { return { t: "life", x: x }; } function bERR(x) { return { t: "err", x: x }; } function bNOTE(x) { return { t: "note", x: x }; }
  /* ---------- сабақ ---------- */
  var L = {
    id: ID, t: "Донорлы-акцепторлы байланыс және Льюис теориясы",
    lead: "Коваленттік байланыс екі жолмен түзіледі: әр атом бір электроннан береді (**алмасу механизмі**) немесе бір бөлшек дайын **электрон жұбын** береді, ал екіншісі оған **бос орбиталь** ұсынады (**донорлы-акцепторлы механизм**).",
    key: ["Бөлінбеген электрон жұбы", "Бос орбиталь", "Донор", "Акцептор", "Льюис қышқылы мен негізі"],
    body: [
      bH("Коваленттік байланыстың екі механизмі"),
      bUL(["**Алмасу механизмі**: әр атом бір жұптаспаған электрон береді, олар ортақ жұпқа айналады: H· + ·H → H:H.", "**Донорлы-акцепторлы механизм**: бір бөлшек (**донор**) өзінің **бөлінбеген электрон жұбын** береді, екіншісі (**акцептор**) оны **бос орбиталіне** қабылдайды."]),
      bP("Екі жағдайда да нәтиже бірдей — екі атомға ортақ электрон жұбы. Механизм тек байланыстың **қалай түзілгенін** көрсетеді. Мысалы, NH₄⁺ ионындағы төрт N–H байланысының біреуі донорлы-акцепторлы жолмен түзілген, бірақ түзілгеннен кейін төртеуі де бірдей."),
      { t: "viz", id: "lewis" },
      { t: "viz", id: "lewsim" },
      bH("Донор мен акцептор"),
      bTBL(["", "Донор", "Акцептор"], [["Не қажет", "бөлінбеген электрон жұбы", "бос орбиталь"], ["Не істейді", "электрон жұбын береді", "электрон жұбын қабылдайды"], ["Мысалдар", "NH₃, H₂O, OH⁻, F⁻, Cl⁻, CN⁻", "H⁺, BF₃, AlCl₃, Cu²⁺, Fe³⁺, Ag⁺"], ["Льюис бойынша", "негіз", "қышқыл"]]),
      bH("Негізгі мысалдар"),
      bEQ("NH₃ + H⁺ → NH₄⁺", "Азоттың бөлінбеген жұбы протонның бос 1s-орбиталіне өтеді"),
      bEQ("H₂O + H⁺ → H₃O⁺", "Гидроксоний ионы: қышқыл ерітінділерде H⁺ осы түрде болады"),
      bEQ("NH₃ + BF₃ → H₃N→BF₃", "Бордың айналасында 6 электрон, бір орбиталі бос — ол акцептор"),
      bEQ("Cu²⁺ + 4NH₃ → [Cu(NH₃)₄]²⁺", "Аммиак — лиганд (донор), мыс ионы — комплекс түзуші (акцептор)"),
      bP("Жазуда донорлы-акцепторлы байланысты кейде донордан акцепторға бағытталған көрсеткімен белгілейді: H₃N→BF₃."),
      bH("Льюис теориясы: қышқыл мен негіз"),
      bP("1923 жылы Гилберт Льюис қышқыл мен негізді электрон жұбы арқылы анықтады. **Льюис қышқылы** — электрон жұбын қабылдайтын бөлшек (акцептор), **Льюис негізі** — электрон жұбын беретін бөлшек (донор). Сонда донорлы-акцепторлы байланыстың кез келген түзілуі — Льюис бойынша қышқыл-негіздік реакция."),
      bUL(["Бұл анықтама Бренстед–Лоури теориясынан кеңірек: протон H⁺ — Льюис қышқылының бір түрі ғана, ал протоны жоқ BF₃, AlCl₃, металл катиондары да қышқыл бола алады.", "Барлық Бренстед негіздері (NH₃, OH⁻) — Льюис негіздері де: протонды қабылдау үшін олар электрон жұбын береді.", "Органикалық химияда AlCl₃ пен FeBr₃ Льюис қышқылы ретінде катализатор болады (бензолды бромдау, алкилдеу)."]),
      bLIFE("Гемоглобиндегі Fe²⁺ ионы оттек молекуласын донорлы-акцепторлы байланыспен ұстайды. Иіс газы CO да Fe²⁺-пен осындай, бірақ әлдеқайда берік байланыс түзеді. Сондықтан ол оттекті ығыстырып, улы әсер етеді."),
      bERR("NH₄⁺ ионындағы бір N–H байланысын «ерекше» немесе «әлсіз» деп ойлау. Түзілгеннен кейін төрт байланыстың ұзындығы мен энергиясы бірдей."),
      bNOTE("Қорытынды: донорға **бөлінбеген электрон жұбы**, акцепторға **бос орбиталь** керек. Осы екеуі кездескенде донорлы-акцепторлы байланыс түзіледі.")
    ],
    check: [
      ["NH₄⁺ ионында донорлы-акцепторлы механизммен түзілген байланыс саны:", "1", "4", "0", "2", "Үш N–H байланысы аммиакта бұрыннан бар, төртіншісі протонға жұп беру арқылы түзіледі. Түзілген соң төртеуі бірдей."],
      ["Донор бола алатын бөлшек:", "NH₃", "H⁺", "BF₃", "Cu²⁺", "NH₃ молекуласындағы азотта бөлінбеген электрон жұбы бар."],
      ["BF₃ акцептор болатын себебі:", "Бор атомында бос орбиталь бар", "Фтордың электртерістілігі жоғары", "Молекуласы полюсті", "Борда бөлінбеген жұп бар", "Бор үш байланыс түзеді, айналасында 6 электрон, бір p-орбиталі бос."],
      ["Льюис бойынша қышқыл — бұл:", "Электрон жұбын қабылдаушы", "Протон беруші", "OH⁻ беруші", "Электрон жұбын беруші", "Льюис қышқылды электрон жұбының акцепторы деп анықтады."],
      ["[Cu(NH₃)₄]²⁺ комплексіндегі акцептор:", "Cu²⁺", "NH₃", "Азот атомы", "Сутек атомы", "Металл ионы бос орбитальдарын ұсынады, NH₃ — донор-лиганд."]
    ],
    more: "elements"
  };
  var A = CRS.gen.L, ix = -1;
  for (var i = 0; i < A.length; i++) if (A[i].id === "l18") ix = i;
  if (!A.some(function (l) { return l.id === ID; })) { if (ix >= 0) A.splice(ix + 1, 0, L); else A.push(L); }
  try { if (window.LX) { LX[ID] = LX[ID] || {}; if (!LX[ID].game) LX[ID].game = { type: "sort", t: "Донор ме, акцептор ма?", cats: ["Донор (Льюис негізі)", "Акцептор (Льюис қышқылы)"], items: [["NH₃", 0], ["H₂O", 0], ["OH⁻", 0], ["Cl⁻", 0], ["CN⁻", 0], ["H⁺", 1], ["BF₃", 1], ["AlCl₃", 1], ["Cu²⁺", 1], ["Ag⁺", 1]] }; } } catch (e) {}
  if (/^#gen(\/|$)/.test(location.hash) || location.hash === "" || location.hash === "#home") { try { if (typeof window.chbRR === "function") chbRR(); } catch (e) {} }
})(0);
/* LEW-END */