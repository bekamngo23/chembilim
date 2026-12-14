/* HIN-BEGIN */
/* chembilim · V252: химия тарихы бөлімдер мен сабақтардың ішінде. Мәтін — сайттың өз жылнамасы (HEV), қайта жазылмаған.
   Толық жылнама «Анықтамалық» ішінен ашылады. */
(function () {
  if (window.CHB_HIN) return; window.CHB_HIN = 1;
  /* оқиға атауы бойынша байланыс: нөмірге тәуелді емес */
  var F = {
    gen: ["Масса сақталу заңы", "Дальтонның атом теориясы", "Авогадро заңы", "Менделеевтің периодтық заңы", "Электронның ашылуы", "Бор моделі"],
    inorg: ["Фосфордың ашылуы", "Оттектің ашылуы", "Электролиз арқылы жаңа металдар", "Асыл газдардың ашылуы", "Аммиак синтезі", "Графен"],
    org: ["Мочевина синтезі", "Химиялық құрылыс теориясы", "Бензол сақинасы", "Нейлон — синтетикалық полимер", "Жасыл химияның 12 қағидасы"],
    ac: ["Сапалық талдау жүйесі", "Титрлеу әдістері", "Спектрлік талдау", "Хроматографияның ашылуы", "pH ұғымы", "Атомдық-абсорбциялық спектроскопия"],
    phys: ["Вольта бағанасы", "Электролиз заңдары", "Ле Шателье принципі", "Электролиттік диссоциация", "Радиоактивтіліктің ашылуы", "Қазақстандағы катализ мектебі"],
    bio: ["Парацельс: химия медицинада", "Пенициллин", "ДНҚ құрылымы"],
    tech: ["Мыстың балқытылуы", "Темір дәуірі", "Электролиз арқылы жаңа металдар", "Аммиак синтезі", "Нейлон — синтетикалық полимер", "Қарағанды университеті және Бөкетов"]
  };
  F.acbook = F.ac;
  var S = {
    "gen/l2": ["Дальтонның атом теориясы"], "gen/l3": ["Химиялық таңбалар"], "gen/l4": ["Авогадро заңы"], "gen/l5": ["Масса сақталу заңы"], "gen/l7": ["Менделеевтің периодтық заңы", "Атом ядросы"], "gen/l8": ["Ортақ электрон жұбы"], "gen/l11": ["Электролиттік диссоциация"], "gen/l12": ["Ле Шателье принципі"], "gen/l13": ["Нейтронның ашылуы"], "gen/l14": ["Бор моделі"], "gen/l15": ["Химиялық байланыстың табиғаты"], "gen/l17": ["Авогадро заңы"], "gen/l18": ["Протолиттік теория"], "gen/l19": ["Ортақ электрон жұбы"],
    "inorg/i6": ["Электролиз арқылы жаңа металдар"], "inorg/i9": ["Сутектің ашылуы"], "inorg/i10": ["Электролиз арқылы жаңа металдар"], "inorg/i12": ["Фуллерен", "Графен"], "inorg/i13": ["Фосфордың ашылуы"], "inorg/i14": ["Оттектің ашылуы"],
    "org/o1": ["Мочевина синтезі"], "org/o4": ["Бензол сақинасы"], "org/o8": ["Нейлон — синтетикалық полимер"], "org/o9": ["Химиялық құрылыс теориясы"], "org/o13": ["ДНҚ құрылымы"],
    "phys/f4": ["Қазақстандағы катализ мектебі"], "phys/f5": ["Вольта бағанасы"], "phys/f6": ["Электролиз заңдары"], "phys/f7": ["Радиоактивтіліктің ашылуы", "Полоний мен радий"],
    "bio/b_nuc": ["ДНҚ құрылымы"], "tech/t1": ["Жасыл химияның 12 қағидасы"], "tech/t2": ["Темір дәуірі"], "tech/t3": ["Аммиак синтезі"], "tech/t6": ["Нейлон — синтетикалық полимер"], "tech/t7": ["Электролиз арқылы жаңа металдар"],
    "acprep/p1": ["Авогадро заңы"], "acprep/p3": ["Электролиттік диссоциация"], "acprep/p4": ["Ле Шателье принципі"], "acprep/p5": ["pH ұғымы"],
    "acbook/a1": ["Аналитикалық химияның ғылыми негіздері"], "acbook/a4": ["Сапалық талдау жүйесі"], "acbook/a8": ["Титрлеу әдістері"], "acbook/a9": ["Полярография"], "acbook/a10": ["Спектрлік талдау"], "acbook/a12": ["Хроматографияның ашылуы"], "acbook/a13": ["Атомдық-абсорбциялық спектроскопия"]
  };
  function idx(n) { for (var i = 0; i < HEV.length; i++) if (HEV[i][5] === n) return i; return -1; }
  function short(t) { t = String(t || ""); var m = t.match(/^[\s\S]*?[.!?](?=\s+[А-ЯӘҒҚҢӨҰҮҺІA-Z«]|$)/); while (m && m[0].length < 45 && m[0].length < t.length) { var r = t.slice(m[0].length).match(/^[\s\S]*?[.!?](?=\s+[А-ЯӘҒҚҢӨҰҮҺІA-Z«]|$)/); if (!r) break; m = [m[0] + r[0]]; } return m ? m[0] : t; }
  function card(i, full) { var e = HEV[i]; return '<button type="button" class="hin-c" data-hin="' + i + '"><span class="hin-y">' + e[1] + '</span><span class="hin-t"><b>' + fmt(e[5]) + "</b>" + (e[7] ? "<small>" + esc(e[7]) + "</small>" : "") + (full ? "<span>" + rich(full === 2 ? e[6] : short(e[6])) + "</span>" : "") + "</span></button>"; }
  function list(a) { return a.map(idx).filter(function (i) { return i >= 0; }).sort(function (x, y) { return HEV[x][0] - HEV[y][0]; }); }
  function put(m) {
    var h = (location.hash || "").replace(/^#/, "").split("/"), k = h[0], l = h[1];
    if (m.querySelector(".hin") || typeof HEV === "undefined") return;
    var d = document.createElement("section");
    if (F[k] && !l) { var ls = m.querySelectorAll(".gl-list"), at = ls[ls.length - 1], a = list(F[k]); if (!at || !a.length) return; d.className = "hin hin-f"; d.innerHTML = '<div class="hin-h"><h2>Қалай ашылды</h2><a href="#history/list">Толық жылнама →</a></div><div class="hin-g">' + a.map(function (i) { return card(i, 1); }).join("") + "</div>"; var p = at; while (p.parentNode && p.parentNode !== m) p = p.parentNode; p.parentNode.insertBefore(d, p.nextSibling); }
    else if (S[(k === "ac" ? "acbook" : k) + "/" + l]) { var b = list(S[(k === "ac" ? "acbook" : k) + "/" + l]), th = m.querySelector("#lx-th"), fs = th && th.querySelector(":scope > .acc"); if (!b.length || !th) return; d.className = "hin hin-l"; d.innerHTML = '<p class="hin-k">Қалай ашылды</p>' + b.map(function (i) { return card(i, 2); }).join(""); if (fs && fs.nextSibling) th.insertBefore(d, fs.nextSibling); else th.appendChild(d); }
    else if (k === "chem" && !l) { var ev = m.querySelector('a.x-card[href="#everyday"]'); if (!ev) return; var c = ev.cloneNode(true), ic = c.querySelector(".x-ic"); c.classList.add("hin"); c.setAttribute("href", "#history"); c.style.setProperty("--i", 1); if (ic) ic.innerHTML = '<svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="8.5"/><path d="M12 7.5V12l3 2"/></svg>'; c.querySelector("b").textContent = "Химия тарихы"; c.querySelector("small").textContent = "Мыс балқытудан 118-элементке дейін: " + HEV.length + " оқиға, уақыт сызығы және ғалымдар."; ev.parentNode.appendChild(c); ev.parentNode.classList.add("hin-x"); var sc = ev.closest("section"), hh = sc && sc.querySelector("h2"); if (hh) hh.textContent = "Химия өмірде және тарихта"; }
  }
  /* мәзірде: тарих — «Химия бөлімдері» ішінде, «Тұрмыс химиясы» қасында */
  function nav() { var on = /^#history/.test(location.hash); [].forEach.call(document.querySelectorAll('[data-nav="chem"]'), function (a) { if (on) { a.classList.add("on"); a.setAttribute("aria-current", "page"); } }); }
  document.addEventListener("click", function (e) { var b = e.target.closest && e.target.closest("[data-hin]"); if (b && typeof hModal === "function") hModal(+b.getAttribute("data-hin")); });
  var n = 0; (function w() {
    var m = document.getElementById("main"); if (!m || typeof HEV === "undefined" || typeof rich !== "function") { if (++n < 400) setTimeout(w, 50); return; }
    var q = 0; function run() { q = 0; try { put(m); nav(); } catch (e) { if (window.console) console.error(e); } }
    new MutationObserver(function () { if (!q) q = requestAnimationFrame(run); }).observe(m, { childList: true, subtree: true }); window.addEventListener("hashchange", function () { setTimeout(nav, 60); }); run();
  })();
  var s = document.createElement("style"); s.textContent = '[data-nav="history"]{display:none!important}.hin-f{margin:36px 0 8px}.hin-h{display:flex;align-items:baseline;justify-content:space-between;gap:12px;margin:0 0 12px}.hin-h h2{margin:0!important;font-size:22px}.hin-h a{font-size:15px;font-weight:600;color:var(--pa);white-space:nowrap}.hin-g{display:grid;grid-template-columns:repeat(auto-fill,minmax(300px,1fr));gap:12px}.hin-c{display:flex;gap:14px;width:100%;padding:14px 16px;border:1px solid var(--line);border-radius:12px;background:var(--surface);color:var(--ink);font:inherit;text-align:left;cursor:pointer}.hin-c:hover{border-color:var(--pa)}.hin-y{flex:0 0 74px;font-size:15px;font-weight:700;line-height:1.4;color:var(--pa);font-variant-numeric:tabular-nums}.hin-t{min-width:0;display:block}.hin-t>b{display:block;font-size:15.5px;line-height:1.35}.hin-t small{display:block;margin-top:1px;font-size:13.5px;color:var(--ink2)}.hin-t>span{display:block;margin-top:6px;font-size:14.5px;line-height:1.5;color:var(--ink)}.hin-l{margin:20px 0!important}.hin-l .hin-c+.hin-c{margin-top:8px}.hin-k{margin:0 0 8px!important;font-size:14px;font-weight:600;color:var(--ink2)}#main .hin-x{display:grid!important;grid-template-columns:repeat(auto-fit,minmax(280px,1fr));gap:14px}#main .hin-x>*{margin:0!important;max-width:none!important;width:auto!important}@media(max-width:700px){.hin-f .hin-t>span{display:none}.hin-g{grid-template-columns:1fr}.hin-h h2{font-size:20px}.hin-c{padding:12px 14px;gap:10px}.hin-y{flex-basis:62px;font-size:14px}}'; document.head.appendChild(s);
})();
/* HIN-END */