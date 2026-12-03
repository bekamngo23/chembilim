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
