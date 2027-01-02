/* PRAC-BEGIN */
/* chembilim · «Практика» хабы (V212): бір кіріс — «Бүгінгі жаттығу», «Меңгеру картасы», үш топ.
   Ішкі «Есеп / Тест / Ойын» ауыстырғышы жасырылады (жол көрсеткіш «Практика» қалады), калькуляторлар «Анықтамалыққа» көшеді,
   тақырып чиптері бір қатарға сыймаса тасымалданады, тақырыпты хабтан тура таңдауға болады. Деректер — сайттың өз P (прогресс) объектісі. */
(function boot(n) {
  if (window.CHB_PRAC) return;
  if (!window.PAGES || !PAGES.practice || typeof window.P !== "object" || typeof window.pageHead !== "function") { if ((n || 0) < 400) setTimeout(function () { boot((n || 0) + 1); }, 50); return; }
  window.CHB_PRAC = 1;
  var TOP = [["ph", "pH"], ["buf", "Буфер"], ["hyd", "Гидролиз"], ["ksp", "Ерігіштік"], ["tit", "Титрлеу"], ["sol", "Ерітінділер"], ["ion", "Иондық күш"], ["red", "Редокс"], ["cpl", "Комплекс"], ["pho", "Фотометрия"], ["det", "Сезімталдық"], ["qual", "Сапалық талдау"]];
  function E(s) { return String(s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }
  var IC = {
    lab: '<path d="M9 3h6M10 3v6l-5 9a2 2 0 0 0 1.8 3h10.4a2 2 0 0 0 1.8-3l-5-9V3"/><path d="M7.5 14h9"/>', mol: '<circle cx="7" cy="8" r="3.5"/><circle cx="17.5" cy="7" r="2.5"/><circle cx="15" cy="17" r="3.5"/><path d="M10.4 7.8l4.6-.5M8.8 11l4 3.4"/>', step: '<path d="M4 18h5v-5h5V8h6"/><path d="M17 5l3 3-3 3"/>', test: '<rect x="4" y="3" width="16" height="18" rx="2"/><path d="M8 8h8M8 12h8M8 16h5"/>', card: '<rect x="3" y="6" width="14" height="12" rx="2"/><path d="M7 3h12a2 2 0 0 1 2 2v10"/>',
    exam: '<circle cx="12" cy="13" r="8"/><path d="M12 9v4l3 2M9 2h6"/>', nb: '<path d="M5 4h11l3 3v13H5z"/><path d="M9 11l2 2 4-4"/>', game: '<rect x="2" y="7" width="20" height="10" rx="5"/><path d="M7 10v4M5 12h4"/><circle cx="16" cy="11" r="1"/><circle cx="18" cy="13" r="1"/>',
    hist: '<circle cx="12" cy="8" r="4"/><path d="M4 21c1.5-4 4.5-6 8-6s6.5 2 8 6"/>', calc: '<rect x="5" y="2" width="14" height="20" rx="2"/><path d="M8 6h8M8 11h2M12 11h2M8 15h2M12 15h2M16 11v6"/>', fire: '<path d="M12 22c4 0 7-3 7-7 0-5-5-7-5-12-3 2-5 5-5 8-1-1-2-2-2-4-2 2-2 5-2 8 0 4 3 7 7 7z"/>'
  };
  function ic(k) { return '<svg viewBox="0 0 24 24" aria-hidden="true">' + IC[k] + '</svg>'; }
  function streak() { var d = (P && P.days) || {}, n = 0, now = Date.now(); for (var i = 0; i < 400; i++) { var k = typeof window.pDay === "function" ? pDay(now - i * 864e5) : new Date(now - i * 864e5).toISOString().slice(0, 10); if (d[k]) n++; else if (i > 0) break; } return n; }
  function mastery() { var t = (P.tk && P.tk.t) || {}; return TOP.map(function (q) { var r = t[q[0]] || { a: 0, c: 0 }; return { id: q[0], n: q[1], a: r.a || 0, c: r.c || 0, p: r.a ? Math.round((r.c || 0) / r.a * 100) : null }; }); }
  function lvl(m) { return m.p == null ? "nd" : m.a < 3 ? "ft" : m.p < 50 ? "lo" : m.p < 80 ? "md" : "hi"; }
  var LV = { nd: "басталмаған", ft: "аз есеп", lo: "әлсіз", md: "орташа", hi: "меңгерілді" };

  /* ===== Практика (V215): бір бет — бір әрекет. Сол жақта тақырып, оң жақта бірден жаттығу: Есеп · Тест · Ойын ===== */
  var PT = [
    ["w1", "Аналитикалық химияға кіріспе", null], ["w2", "Жалпы теориялық негіздер", "sol"], ["w3", "Катиондардың жіктелуі", "qual"], ["w4", "Сезімталдық пен таңдамалылық", "det"],
    ["w5", "Массалар әрекеттесу заңы, Kw", "ph"], ["w6", "Активтілік және иондық күш", "ion"], ["w7", "Қышқыл, негіз, тұз — pH", "ph"], ["w8", "Буферлі жүйелер", "buf"],
    ["w9", "Гидролиз және амфотерлік", "hyd"], ["w10", "Ерігіштік көбейтіндісі", "ksp"], ["w11", "Тұнбаның ерігіштігі: факторлар", "ksp"], ["w12", "Тотығу-тотықсыздану", "red"],
    ["w13", "Комплексті қосылыстар", "cpl"], ["w14", "Аниондардың анализі", "qual"], ["w15", "Хроматография", null], ["x_tit", "Титрлеу есептері", "tit"], ["x_pho", "Фотометрия есептері", "pho"]
  ];
  function modOf(id) { return (window.MODS || []).filter(function (m) { return m.id === id; })[0]; }
  function prS() { try { return JSON.parse(localStorage.getItem("chb_pr") || "{}"); } catch (e) { return {}; } }
  function prSave(o) { try { localStorage.setItem("chb_pr", JSON.stringify(o)); } catch (e) {} }
  function tStat(t) { var m = modOf(t[0]), q = m && P.q ? P.q[m.id] : null, tk = t[2] && P.tk && P.tk.t ? P.tk.t[t[2]] : null; var a = []; if (q != null && m && m.quiz) a.push("тест " + q + "/" + m.quiz.length); if (tk && tk.a) a.push("есеп " + Math.round((tk.c || 0) / tk.a * 100) + " %"); return a.join(" · "); }
  var CARDS = [["#practice/task", "step", "Есептер", "Тақырыпты таңдаңыз: үлгі шешім → өзіңіз шығар → тексеру"], ["#practice/test", "test", "Тесттер", "Әр сабақ бойынша тест, әр жауапқа түсіндірме"], ["#labs/tasks", "lab", "Зертханалық тапсырмалар", "Белгісіз қоспаны анықтау, иондарды бөлу, есеп жазу"], ["#labs/mol", "mol", "Зертханада үйрену", "Молекула құрастыру, реакция теңдеуі, қауіпсіздік"], ["#play", "game", "Ойындар", "Теңдеу, элементтер, иондар — ойнап қайтала"], ["#ccalc", "calc", "Химиялық калькулятор", "Тұрақтылар, молярлық масса, формула бойынша шешім"], ["#train/fc", "card", "Флеш-карталар", "Иондар, формулалар, терминдер"], ["#train/exam", "exam", "Емтихан", "10 аралас есеп, 20 минут"], ["#train/nb", "nb", "Қателер дәптері", "Қателескен есептерді қайталау"], ["#missions", "hist", "Тарихи миссиялар", "Ғалымның орнында мәселе шеш"]];
  PAGES.practice = function (main, tab) {
    if (tab === "task" || tab === "test") return runner(main, tab);
    main.className = "main wide part-a prx";
    var nb = (P.nb && P.nb.length) || 0;
    main.innerHTML = pageHead("Практика", "Практика", "Бөлімді таңдаңыз: есептер, тесттер, ойындар.") + '<div class="prx-cards">' + CARDS.map(function (c) { var d = c[3]; if (c[0] === "#train/nb" && nb) d = nb + " есеп қайталауды күтіп тұр"; return '<a class="prh-c prx-card" href="' + c[0] + '">' + ic(c[1]) + '<span><b>' + c[2] + '</b><small>' + d + '</small></span><em aria-hidden="true">→</em></a>'; }).join("") + '</div>';
  };
  /* V223: барлық сала тең — сала таңдағыш (Есептер · Тесттер) */
  var BR = [["gen", "Жалпы"], ["inorg", "Бейорганикалық"], ["org", "Органикалық"], ["ac", "Аналитикалық"], ["phys", "Физикалық"], ["bio", "Биохимия"], ["tech", "Хим. технология"], ["eco", "Экология"]];
  var TB = {
    gen: [["g_mol", "Зат мөлшері, моль, Авогадро саны", "g_mol"], ["g_gas", "Газ заңдары", "g_gas"], ["g_frac", "Массалық үлес, формула табу", "g_frac"], ["g_st", "Реакция теңдеуі бойынша есептер", "g_st"], ["g_sol", "Ерітінді концентрациясы", "sol"], ["g_iso", "Атом құрамы, изотоптар", "g_iso"], ["g_slb", "Ерігіштік, кристалдану", "g_slb"], ["g_mix", "Қоспалар құрамы", "g_mix"]],
    inorg: [["i_hyd", "Кристаллогидраттар", "i_hyd"], ["i_el", "Электролиз, Фарадей заңы", "i_el"], ["i_hy2", "Тұздар гидролизі", "hyd"], ["i_red", "Тотығу-тотықсыздану", "red"], ["i_cpl", "Комплексті қосылыстар", "cpl"], ["i_pl", "Металды тұзынан ығыстыру (пластинка)", "i_pl"], ["i_th", "Тұздар мен негіздердің термиялық ыдырауы", "i_th"], ["i_am", "Амфотерлі гидроксид", "i_am"], ["i_co", "CO₂ мен сілті: орта және қышқыл тұз", "i_co"]],
    org: [["o_co", "Жану өнімдері бойынша формула", "o_co"], ["o_ho", "Гомологтық қатарлар", "o_ho"], ["o_yi", "Өнім шығымы", "o_yi"], ["o_mx", "Көмірсутек қоспалары", "o_mx"], ["o_al", "Спирттердің натриймен реакциясы", "o_al"], ["o_ft", "Майлар: сабындану және йод саны", "o_ft"]],
    phys: [["p_he", "Термохимия, Гесс заңы", "p_he"], ["p_ki", "Реакция жылдамдығы", "p_ki"], ["p_eq", "Химиялық тепе-теңдік", "p_eq"], ["p_ion", "Иондық күш, активтілік", "ion"], ["p_cl", "Коллигативтік қасиеттер", "p_cl"], ["p_em", "Гальваникалық элемент, Нернст теңдеуі", "p_em"], ["p_dg", "Гиббс энергиясы", "p_dg"], ["p_ne", "Нернст теңдеуі", "p_ne"], ["p_ba", "Ток көздері: сыйымдылық, энергия", "p_ba"]],
    bio: [["b_mm", "Ферменттер кинетикасы", "b_mm"], ["b_dn", "Нуклеин қышқылдары", "b_dn"], ["b_pr", "Ақуыздар", "b_pr"], ["b_buf", "Буферлі жүйелер (қан, жасуша)", "buf"], ["b_at", "АТФ және энергия балансы", "b_at"], ["b_pi", "Аминқышқыл заряды, pI", "b_pi"], ["b_sf", "ДНҚ мен ақуыз спектрофотометриясы", "b_sf"]],
    tech: [["t_yi", "Металлургия: кеннен металл", "t_yi"], ["t_ac", "Өндірістің материалдық балансы", "t_ac"], ["t_wa", "Су кермектігі және жұмсарту", "t_wa"], ["t_al", "Алюминий электролизі", "t_al"], ["t_lm", "Әк өндірісі, жылу балансы", "t_lm"]],
    eco: [["ec_cv", "Концентрация: ppm және мг/м³", "ec_cv"], ["ec_mx", "Ағын суда араласу", "ec_mx"], ["ec_hl", "Ластағыштың ыдырауы", "ec_hl"], ["ec_kp", "Орта бөліктері арасында таралу", "ec_kp"], ["ec_kr", "Судың кермектігі", "ec_kr"], ["ec_ox", "Еріген оттек және ОБТ", "ec_ox"], ["ec_ww", "Ақаба суды тазалау", "ec_ww"], ["ec_so", "Топырақ: ион алмасу, әктеу", "ec_so"], ["ec_at", "Шығарынды және қышқыл жауын", "ec_at"], ["ec_cl", "Климат: CO₂-эквивалент, ΔF", "ec_cl"], ["ec_me", "Ауыр металдарды тұндыру", "ec_me"], ["ec_ra", "Радиоактивті ыдырау, қорғаныш", "ec_ra"], ["ec_wa", "Мұнай, қалдық, PFAS есептері", "ec_wa"], ["ec_ae", "Атом үнемділігі, E-фактор", "ec_ae"], ["ec_em", "Көлік және зауыт шығарындысы, төлем", "ec_em"], ["ec_en", "Жел, күн, сутек энергиясы", "ec_en"], ["ec_qa", "ШРК, қосынды әсер, шлейф", "ec_qa"], ["ec_lk", "Тұйық көл: су және тұз балансы", "ec_lk"], ["ec_rm", "Топырақ пен суды тазалау", "ec_rm"]]
  };
  function brOK(br) { return br === "ac" || (window.CRS && CRS[br] && CRS[br].L); }
  function items(br, mode) {
    if (mode === "task") return br === "ac" ? PT.filter(function (t) { return !!t[2]; }).map(function (t) { return { id: t[0], n: t[1], tp: t[2], no: /^w\d+$/.test(t[0]) ? t[0].slice(1) : "+" }; }) : (TB[br] || []).map(function (t, i) { return { id: t[0], n: t[1], tp: t[2], no: String(i + 1) }; });
    if (br === "ac") return PT.filter(function (t) { var m = modOf(t[0]); return !!(m && m.quiz); }).map(function (t) { var m = modOf(t[0]); return { id: t[0], n: t[1], quiz: m.quiz, qk: m.id, no: t[0].slice(1) }; });
    var L = (CRS[br].L || []).filter(function (l) { return l.check && l.check.length; }), all = [];
    var r = L.map(function (l, i) { all = all.concat(l.check); return { id: br + ":" + l.id, n: l.t, quiz: l.check, qk: br + ":" + l.id, no: String(i + 1) }; });
    if (all.length > 6) r.unshift({ id: br + ":mix", n: "Сала бойынша аралас тест", quiz: all, mix: 1, qk: br + ":mix", no: "∑" });
    return r;
  }
  function pickQ(a, n) { a = a.slice(); for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)), x = a[i]; a[i] = a[j]; a[j] = x; } return a.slice(0, n); }
  function runner(main, mode) {
    main.className = "main wide part-a prx";
    var S = prS(), key = mode === "task" ? "tt" : "tq", bk = mode === "task" ? "bt" : "bq";
    if (!S[bk] || !brOK(S[bk])) S[bk] = "gen"; S.lv = S.lv || 1;
    main.innerHTML = pageHead("Практика", mode === "task" ? "Есептер" : "Тесттер", mode === "task" ? "Саланы және тақырыпты таңдаңыз. Алдымен үлгі шешімді қара, сосын өзіңіз шығар — жауап бірден тексеріледі." : "Саланы және сабақты таңдаңыз: әр жауаптан кейін түсіндірме.") +
      '<div class="prx-br" role="tablist" aria-label="Химия салалары">' + BR.filter(function (b) { return brOK(b[0]); }).map(function (b) { return '<button type="button" role="tab" data-br="' + b[0] + '" aria-selected="' + (S[bk] === b[0]) + '">' + b[1] + '</button>'; }).join("") + '</div>' +
      '<div class="prx-g"><nav class="prx-tl" aria-label="Тақырыптар"><ol></ol></nav>' +
      '<section class="prx-w" aria-live="polite"><h2 class="prx-tt"></h2><div class="prx-sub"></div><div class="prx-box"></div></section></div>';
    try { var cr = main.querySelector(".mh .crumb"); if (cr) cr.innerHTML = '<a href="#practice">Практика</a>'; var bb = main.querySelector(".backbtn"); if (bb) bb.setAttribute("href", "#practice"); } catch (e) {}
    var tl = main.querySelector(".prx-tl"), ol = tl.querySelector("ol"), box = main.querySelector(".prx-box"), sub = main.querySelector(".prx-sub"), tt = main.querySelector(".prx-tt"), list = [];
    function build() {
      list = items(S[bk], mode);
      if (!S[key] || !list.some(function (t) { return t.id === S[key]; })) S[key] = list.length ? list[0].id : null;
      ol.innerHTML = list.map(function (t) { return '<li><button type="button" class="prx-t" data-t="' + E(t.id) + '"><span class="prx-n">' + t.no + '</span><span><b>' + E(t.n) + '</b><small></small></span></button></li>'; }).join("");
      [].forEach.call(main.querySelectorAll("[data-br]"), function (b) { b.setAttribute("aria-selected", String(b.getAttribute("data-br") === S[bk])); });
    }
    function cur() { return list.filter(function (q) { return q.id === S[key]; })[0]; }
    function stats() { [].forEach.call(tl.querySelectorAll("[data-t]"), function (b) { var t = list.filter(function (q) { return q.id === b.getAttribute("data-t"); })[0], txt = ""; if (!t) return; if (mode === "task") { var r = P.tk && P.tk.t && P.tk.t[t.tp]; txt = r && r.a ? r.a + " есеп · " + Math.round((r.c || 0) / r.a * 100) + " % дұрыс" : "басталмаған"; } else { var q = P.q ? P.q[t.qk] : null; txt = q != null ? "ең жақсы нәтиже: " + q + " %" : (t.mix ? Math.min(10, t.quiz.length) : t.quiz.length) + " сұрақ"; } b.querySelector("small").textContent = txt; b.setAttribute("aria-current", t.id === S[key] ? "true" : "false"); }); }
    function run() {
      var t = cur(); prSave(S); stats(); if (!t) { tt.textContent = ""; sub.innerHTML = ""; box.innerHTML = '<p class="prx-note">Бұл салада әзірге материал жоқ.</p>'; return; } tt.textContent = t.n;
      if (mode === "task") {
        sub.innerHTML = '<div class="prx-lv" role="group" aria-label="Деңгей">' + [[1, "Негізгі"], [2, "Орта"], [3, "Жоғары (ЖОО)"]].map(function (l) { return '<button type="button" data-lv="' + l[0] + '" aria-pressed="' + (S.lv === l[0]) + '">' + l[1] + '</button>'; }).join("") + '</div><button type="button" class="prx-ex">Үлгі шешімін көру</button>';
        newTask(t, false); sub.querySelector(".prx-ex").onclick = function () { newTask(t, true); };
        [].forEach.call(sub.querySelectorAll("[data-lv]"), function (b) { b.onclick = function () { S.lv = +b.getAttribute("data-lv"); prSave(S); run(); }; });
      } else {
        var qs = t.mix ? pickQ(t.quiz, 10) : t.quiz;
        sub.innerHTML = '<p class="prx-note">' + qs.length + ' сұрақ' + (t.mix ? ' · бүкіл саладан кездейсоқ' : '') + ' · әр жауаптан кейін түсіндірме</p>' + (t.mix ? '<button type="button" class="prx-ex prx-rm">Жаңа сұрақтар</button>' : '');
        var rm = sub.querySelector(".prx-rm"); if (rm) rm.onclick = run;
        quizView(box, qs, { get: function () { return (P.q || {})[t.qk] || 0; }, set: function (v) { if (!P.q) P.q = {}; P.q[t.qk] = v; try { save(); } catch (e) {} stats(); }, pass: true, cur: t.qk, shuffle: true });
      }
    }
    function newTask(t, example) {
      var task; try { task = makeTask(t.tp, S.lv); } catch (e) { box.innerHTML = '<p class="prx-note">Есеп құрастыру мүмкін болмады.</p>'; return; }
      runTask(box, task, { tag: ["", "Негізгі", "Орта", "Жоғары (ЖОО)"][S.lv], done: function (ok) { try { if (!P.tk) P.tk = { pts: 0, ok: 0, all: 0, streak: 0, best: 0, t: {} }; var k = P.tk; k.all++; if (ok) { k.ok++; k.streak++; k.pts += 10 * S.lv; k.best = Math.max(k.best, k.streak); } else k.streak = 0; var r = k.t[task.t] || (k.t[task.t] = { a: 0, c: 0 }); r.a++; if (ok) r.c++; if (window.noteMiss) noteMiss(task, ok); save(); } catch (e) {} stats(); addNext(); } });
      if (example) { var sh = box.querySelector("#rsh"); if (sh) sh.click(); var h = document.createElement("p"); h.className = "prx-note prx-exn"; h.textContent = "Бұл — үлгі: шешу жолын оқып шық, сосын ұқсас есепті өзің шығар."; box.insertBefore(h, box.firstChild); addNext(true); }
      function addNext(ex) { if (box.querySelector(".prx-next")) return; var b = document.createElement("button"); b.type = "button"; b.className = "btn pri prx-next"; b.textContent = ex ? "Енді өзім шығарамын →" : "Келесі есеп →"; b.onclick = function () { newTask(t, false); }; box.appendChild(b); }
    }
    tl.addEventListener("click", function (e) { var b = e.target.closest("[data-t]"); if (!b) return; S[key] = b.getAttribute("data-t"); run(); if (innerWidth < 760) main.querySelector(".prx-w").scrollIntoView({ behavior: "smooth", block: "start" }); });
    main.querySelector(".prx-br").addEventListener("click", function (e) { var b = e.target.closest("[data-br]"); if (!b) return; S[bk] = b.getAttribute("data-br"); S[key] = null; build(); run(); });
    build(); run();
  }
  /* V223: басты беттегі прогресс — тек аналитика емес, барлық сала (сабақтар саны) */
  function allProg() {
    var r = [], k, done = 0, tot = 0;
    [["gen", "Жалпы"], ["inorg", "Бейорганикалық"], ["org", "Органикалық"], ["phys", "Физикалық"], ["bio", "Биохимия"], ["tech", "Технология"], ["eco", "Экология"]].forEach(function (b) { var c = window.CRS && CRS[b[0]]; if (!c || !c.L) return; var d = c.L.filter(function (l) { return typeof crsDone === "function" && crsDone(l.id); }).length; r.push([b[0], b[1], d, c.L.length]); done += d; tot += c.L.length; });
    try { var ad = typeof doneCount === "function" ? doneCount() : 0, at = (window.MODS || []).length; if (at) { r.splice(3, 0, ["ac", "Аналитикалық", ad, at]); done += ad; tot += at; } } catch (e) {}
    return { r: r, d: done, t: tot };
  }
  if (typeof window.homeH === "function" && !window.homeH.v223) {
    var hh = window.homeH;
    window.homeH = function () {
      var A = hh.apply(this, arguments);
      try {
        var g = allProg(); if (!g.t) return A;
        var pc = Math.round(g.d / g.t * 100), s = 22, o = 2 * Math.PI * s;
        var ring = '<svg class="hm-ring" viewBox="0 0 56 56" role="img" aria-label="Барлық сала бойынша прогресс ' + pc + ' пайыз"><circle cx="28" cy="28" r="' + s + '" class="bg"/><circle cx="28" cy="28" r="' + s + '" class="fg" stroke-dasharray="' + (o * pc / 100).toFixed(1) + ' ' + o.toFixed(1) + '" transform="rotate(-90 28 28)"/><text x="28" y="33" text-anchor="middle">' + pc + '%</text></svg>';
        var info = '<div><small>Барлық сала бойынша</small><b>' + g.d + ' / ' + g.t + ' сабақ</b></div>';
        var bars = '<div class="hm-brs">' + g.r.map(function (b) { return '<a href="#' + b[0] + '" title="' + b[1] + ': ' + b[2] + ' / ' + b[3] + '"><span>' + b[1] + '</span><i><em style="width:' + Math.round(b[2] / b[3] * 100) + '%"></em></i></a>'; }).join("") + '</div>';
        A = A.replace(/(<aside class="hm-side">)<svg class="hm-ring"[\s\S]*?<\/svg><div><small>[^<]*<\/small><b>[^<]*<\/b><\/div>/, function (m, a) { return a + ring + info + bars; });
      } catch (e) {}
      return A;
    };
    window.homeH.v223 = 1;
    var hc = document.createElement("style"); hc.textContent = '.hm-brs{grid-column:1/-1;display:grid;grid-template-columns:repeat(auto-fill,minmax(120px,1fr));gap:4px 12px;margin:2px 0 4px}.hm-brs a{display:grid;gap:3px;color:inherit;text-decoration:none;font-size:12px}.hm-brs a span{color:var(--ink3,#6b7b85)}.hm-brs i{display:block;height:4px;border-radius:2px;background:var(--surface2,rgba(127,127,127,.15));overflow:hidden}.hm-brs em{display:block;height:100%;background:var(--pa,#0f766e)}.hm-brs a:hover span{color:var(--pa,#0f766e)}'; document.head.appendChild(hc);
    if (!location.hash || location.hash === "#" || location.hash === "#home") { try { if (typeof window.chbRR === "function") window.chbRR(); } catch (e) {} }
  }
  /* Химиялық калькулятор — Практика ішіндегі жеке бет */
  PAGES.ccalc = function (main) { main.className = "main wide part-a"; main.innerHTML = pageHead("Практика", "Химиялық калькулятор", "Сан мен тұрақтылармен есептеңіз, не формуланы таңдап, шешу жолы мен түсіндірмесін көріңіз.") + '<section class="cc" aria-label="Химиялық калькулятор"></section>'; try { var cr = main.querySelector(".mh .crumb"); if (cr) cr.innerHTML = '<a href="#practice">Практика</a>'; var bb = main.querySelector(".backbtn"); if (bb) bb.setAttribute("href", "#practice"); if (window.CHEMCALC) window.CHEMCALC(main.querySelector(".cc")); } catch (e) {} };
  /* ішкі беттер: «Есеп/Тест/Ойын» ауыстырғышы жасырылады; тақырып хабтан таңдалса — сол чип басылады; чиптер тасымалданады */
  ["calc", "steps", "train", "play"].forEach(function (k) {
    var f = PAGES[k]; if (!f) return;
    PAGES[k] = function (main) {
      var r = f.apply(this, arguments);
      try {
        var sec = main.querySelector(".x-tabs2.nf-sec"); if (sec) sec.classList.add("prh-hide");
        if (k === "train") {
          var tt = null; try { tt = sessionStorage.getItem("chb_tt"); sessionStorage.removeItem("chb_tt"); } catch (e) {}
          if (tt) setTimeout(function () { var b = main.querySelector('.pills [data-tt="' + tt + '"]'); if (b) b.click(); }, 30);
        }
      } catch (e) {}
      return r;
    };
  });
  /* Анықтамалық: калькуляторлар карточкасы басында */
  if (PAGES.ref) { var fr = PAGES.ref; PAGES.ref = function (main, tab) { var r = fr.apply(this, arguments); try { if (!tab && !main.querySelector(".prh-calc2")) { var a = document.createElement("a"); a.className = "prh-c prh-calc2"; a.href = "#calc"; a.innerHTML = ic("calc") + '<span><b>Калькуляторлар</b><small>Молярлық масса, концентрация, pH, сұйылту, ерігіштік — шешу жолымен</small></span><em aria-hidden="true">→</em>'; var hd = main.querySelector(".mh"); if (hd && hd.parentNode === main) hd.after(a); else main.insertBefore(a, main.firstChild); } } catch (e) {} return r; }; }
  /* калькулятор беті енді Анықтамалыққа жатады */
  if (PAGES.calc) { var fc = PAGES.calc; PAGES.calc = function (main) { var r = fc.apply(this, arguments); try { var cr = main.querySelector(".mh .crumb"); if (cr) cr.innerHTML = '<a href="#ref">Анықтамалық</a>'; var bb = main.querySelector(".backbtn"); if (bb) { bb.setAttribute("href", "#ref"); var sm = bb.querySelector("small"); if (sm) sm.textContent = "Анықтамалық"; } } catch (e) {} return r; }; }

  try {
    var css = '.prh-hide{display:none!important}.prx-br{display:flex;gap:6px;flex-wrap:wrap;margin:12px 0 0}.prx-br button{min-height:40px;padding:0 14px;border:1px solid var(--line,#dfe4e7);border-radius:999px;background:var(--surface,#fff);color:inherit;font:inherit;font-size:14px;font-weight:600;cursor:pointer}.prx-br button:hover{border-color:var(--pa,#0f766e)}.prx-br [aria-selected=true]{background:var(--pa,#0f766e);color:var(--on-pa,#fff);border-color:transparent}.prx-br button:focus-visible{outline:3px solid #7fe0ff;outline-offset:1px}@media (max-width:760px){.prx-br{flex-wrap:nowrap;overflow-x:auto;padding-bottom:4px;scrollbar-width:none}.prx-br button{flex:none}}.prx-cards{display:grid;grid-template-columns:repeat(auto-fill,minmax(260px,1fr));gap:10px;margin:14px 0}.prx-card{min-height:76px}.prx-tt{margin:0 0 4px}.prx-g{display:grid;grid-template-columns:minmax(220px,300px) minmax(0,1fr);gap:18px;align-items:start;margin-top:14px}.prx-tl{position:sticky;top:12px;max-height:calc(100vh - 24px);overflow:auto;border:1px solid var(--line,#dfe4e7);border-radius:16px;background:var(--surface,#fff);padding:6px}.prx-tl ol{list-style:none;margin:0;padding:0;display:grid;gap:2px}.prx-t{display:flex;gap:10px;align-items:flex-start;width:100%;padding:8px 10px;border:0;border-radius:10px;background:transparent;color:inherit;font:inherit;text-align:left;cursor:pointer}.prx-t:hover{background:var(--pa-soft,rgba(15,118,110,.08))}.prx-t[aria-current=true]{background:var(--pa,#0f766e);color:var(--on-pa,#fff)}.prx-t[aria-current=true] small{color:rgba(255,255,255,.8)}.prx-n{flex:none;width:24px;height:24px;border-radius:50%;display:grid;place-items:center;font-size:12px;font-weight:700;background:var(--surface2,rgba(127,127,127,.12))}.prx-t[aria-current=true] .prx-n{background:rgba(255,255,255,.2)}.prx-t b{display:block;font-size:14px;font-weight:600;line-height:1.3}.prx-t small{display:block;font-size:12px;color:var(--ink3,#6b7b85);margin-top:1px}.prx-w{min-width:0;border:1px solid var(--line,#dfe4e7);border-radius:16px;background:var(--surface,#fff);padding:16px}.prx-wh{display:flex;justify-content:space-between;align-items:center;gap:10px;flex-wrap:wrap}.prx-tt{margin:0;font-size:19px}.prx-modes{display:flex;gap:2px;padding:3px;border-radius:12px;background:var(--surface2,rgba(127,127,127,.12))}.prx-modes button{min-height:38px;padding:0 16px;border:0;border-radius:9px;background:transparent;color:inherit;font:inherit;font-weight:600;cursor:pointer}.prx-modes [aria-selected=true]{background:var(--pa,#0f766e);color:var(--on-pa,#fff)}.prx-sub{display:flex;gap:8px;align-items:center;flex-wrap:wrap;margin:12px 0}.prx-lv{display:flex;gap:4px}.prx-lv button,.prx-ex{min-height:34px;padding:0 12px;border:1px solid var(--line,#dfe4e7);border-radius:999px;background:var(--surface,#fff);color:inherit;font:inherit;font-size:13.5px;cursor:pointer}.prx-lv [aria-pressed=true]{background:var(--pa,#0f766e);color:var(--on-pa,#fff);border-color:transparent}.prx-ex{margin-left:auto;color:var(--pa,#0f766e);font-weight:600}.prx-note{margin:0;font-size:13.5px;color:var(--ink3,#6b7b85)}.prx-exn{margin-bottom:8px;color:var(--pa,#0f766e);font-weight:600}.prx-next{margin-top:12px}.prx-more{margin:18px 0 4px;font-size:13.5px;color:var(--ink3,#6b7b85);line-height:1.8}.prx-more a{color:var(--pa,#0f766e);font-weight:600}.prx-t:focus-visible,.prx-modes button:focus-visible,.prx-lv button:focus-visible,.prx-ex:focus-visible{outline:3px solid #7fe0ff;outline-offset:1px}@media (max-width:760px){.prx-g{grid-template-columns:1fr}.prx-tl{position:static;max-height:none;padding:6px;overflow-x:auto}.prx-tl ol{display:flex;gap:6px}.prx-t{width:auto;min-width:170px;border:1px solid var(--line,#dfe4e7)}.prx-w{padding:12px}.prx-ex{margin-left:0}}' +
      '.prh h2{font-size:18px;margin:0}.prh-today{margin:18px 0;padding:18px;border-radius:18px;background:linear-gradient(135deg,var(--pa,#0f766e),#155e75);color:#fff;display:grid;gap:14px}.prh-th{display:flex;justify-content:space-between;gap:12px;flex-wrap:wrap}.prh-today p{margin:4px 0 0;opacity:.85;font-size:14px}.prh-st{display:flex;gap:10px;align-items:center;flex-wrap:wrap}.prh-st>span{display:flex;align-items:center;gap:6px;padding:6px 12px;border-radius:999px;background:rgba(255,255,255,.14);font-size:13px}.prh-st svg{width:18px;height:18px;fill:none;stroke:#ffd54a;stroke-width:2}.prh-acts{list-style:none;margin:0;padding:0;display:grid;grid-template-columns:repeat(auto-fit,minmax(220px,1fr));gap:8px}.prh-a{display:flex;align-items:center;gap:10px;min-height:56px;padding:10px 12px;border-radius:12px;background:rgba(255,255,255,.12);color:#fff;text-decoration:none}.prh-a:hover{background:rgba(255,255,255,.2)}.prh-a svg{width:22px;height:22px;flex:none;fill:none;stroke:currentColor;stroke-width:2}.prh-a b{display:block;font-size:14.5px}.prh-a small{display:block;font-size:12.5px;opacity:.8}.prh-n{flex:none;width:24px;height:24px;border-radius:50%;display:grid;place-items:center;background:#ffd54a;color:#1a1400;font-weight:700;font-size:13px}.prh-go{justify-self:start;min-height:44px;display:inline-flex;align-items:center;padding:0 22px;border-radius:12px;background:#ffd54a;color:#1a1400;font-weight:700;text-decoration:none}' +
      '.prh-map{margin:22px 0}.prh-mh{display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;margin-bottom:10px}.prh-lg{display:flex;gap:10px;flex-wrap:wrap;font-size:12px;color:var(--ink3,#6b7b85);align-items:center}.prh-lg i{display:inline-block;width:10px;height:10px;border-radius:3px;margin-right:-6px}.prh-tiles{display:grid;grid-template-columns:repeat(auto-fill,minmax(120px,1fr));gap:8px}.prh-tile{display:grid;gap:2px;padding:10px 12px;border-radius:12px;border:1px solid var(--line,#dfe4e7);background:var(--surface,#fff);color:inherit;text-decoration:none;border-left-width:5px}.prh-tile b{font-size:14px}.prh-tile span{font-size:20px;font-weight:700}.prh-tile small{font-size:12px;color:var(--ink3,#6b7b85)}.prh-tile:hover{box-shadow:0 4px 14px rgba(0,0,0,.08)}.hi{--c:#1e9e5a}.md{--c:#e0a100}.lo{--c:#d4473b}.ft{--c:#7aa6c2}.nd{--c:#b9c2c8}.prh-tile{border-left-color:var(--c)}.prh-lg i{background:var(--c)}' +
      '.prh-gs3{display:grid;gap:18px;grid-template-columns:repeat(auto-fit,minmax(260px,1fr));margin:8px 0 18px}.prh-g h2{font-size:16px}.prh-gs{margin:2px 0 8px;font-size:13px;color:var(--ink3,#6b7b85)}.prh-cards{display:grid;gap:8px}.prh-c{display:flex;align-items:center;gap:12px;min-height:60px;padding:12px 14px;border-radius:14px;border:1px solid var(--line,#dfe4e7);background:var(--surface,#fff);color:inherit;text-decoration:none}.prh-c:hover{border-color:var(--pa,#0f766e);box-shadow:0 4px 14px rgba(0,0,0,.06)}.prh-c svg{width:26px;height:26px;flex:none;fill:none;stroke:var(--pa,#0f766e);stroke-width:1.8}.prh-c span{flex:1}.prh-c b{display:block;font-size:15px}.prh-c small{display:block;font-size:12.5px;color:var(--ink3,#6b7b85)}.prh-c em{font-style:normal;color:var(--pa,#0f766e);font-weight:700}.prh-calc{display:flex;gap:8px;align-items:center;font-size:13.5px;color:var(--ink2,#41505a)}.prh-calc svg{width:20px;height:20px;flex:none;fill:none;stroke:currentColor;stroke-width:1.8}.prh-calc2{margin:14px 0}.prh-cc{margin:14px 0 4px;border-color:var(--pa,#0f766e)}' +
      '.pills:has([data-tt]){flex-wrap:wrap!important;overflow:visible!important;-webkit-mask-image:none!important;mask-image:none!important}' +
      '@media (max-width:600px){.tkin{flex-wrap:wrap}.tkin>button{flex:1 1 100%}.prh-today{padding:14px}}' +
      '.prh-a:focus-visible,.prh-go:focus-visible,.prh-tile:focus-visible,.prh-c:focus-visible{outline:3px solid #7fe0ff;outline-offset:2px}';
    var s = document.createElement("style"); s.textContent = css; document.head.appendChild(s);
  } catch (e) {}
  /* бет бұрын салынып қойса — жаңасымен қайта салу */
  setTimeout(function () { if (/^#(practice|train|steps|play|calc|ref|ccalc)\b/.test(location.hash || "") && typeof window.chbRR === "function") window.chbRR(); }, 0);
})(0);
/* PRAC-END */