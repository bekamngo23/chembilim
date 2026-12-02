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
    step: '<path d="M4 18h5v-5h5V8h6"/><path d="M17 5l3 3-3 3"/>', test: '<rect x="4" y="3" width="16" height="18" rx="2"/><path d="M8 8h8M8 12h8M8 16h5"/>', card: '<rect x="3" y="6" width="14" height="12" rx="2"/><path d="M7 3h12a2 2 0 0 1 2 2v10"/>',
    exam: '<circle cx="12" cy="13" r="8"/><path d="M12 9v4l3 2M9 2h6"/>', nb: '<path d="M5 4h11l3 3v13H5z"/><path d="M9 11l2 2 4-4"/>', game: '<rect x="2" y="7" width="20" height="10" rx="5"/><path d="M7 10v4M5 12h4"/><circle cx="16" cy="11" r="1"/><circle cx="18" cy="13" r="1"/>',
    hist: '<circle cx="12" cy="8" r="4"/><path d="M4 21c1.5-4 4.5-6 8-6s6.5 2 8 6"/>', calc: '<rect x="5" y="2" width="14" height="20" rx="2"/><path d="M8 6h8M8 11h2M12 11h2M8 15h2M12 15h2M16 11v6"/>', fire: '<path d="M12 22c4 0 7-3 7-7 0-5-5-7-5-12-3 2-5 5-5 8-1-1-2-2-2-4-2 2-2 5-2 8 0 4 3 7 7 7z"/>'
  };
  function ic(k) { return '<svg viewBox="0 0 24 24" aria-hidden="true">' + IC[k] + '</svg>'; }
  function streak() { var d = (P && P.days) || {}, n = 0, now = Date.now(); for (var i = 0; i < 400; i++) { var k = typeof window.pDay === "function" ? pDay(now - i * 864e5) : new Date(now - i * 864e5).toISOString().slice(0, 10); if (d[k]) n++; else if (i > 0) break; } return n; }
  function mastery() { var t = (P.tk && P.tk.t) || {}; return TOP.map(function (q) { var r = t[q[0]] || { a: 0, c: 0 }; return { id: q[0], n: q[1], a: r.a || 0, c: r.c || 0, p: r.a ? Math.round((r.c || 0) / r.a * 100) : null }; }); }
  function lvl(m) { return m.p == null ? "nd" : m.a < 3 ? "ft" : m.p < 50 ? "lo" : m.p < 80 ? "md" : "hi"; }
  var LV = { nd: "басталмаған", ft: "аз есеп", lo: "әлсіз", md: "орташа", hi: "меңгерілді" };

  PAGES.practice = function (main) {
    main.className = "main wide part-a nf-land prh";
    var ms = mastery(), nb = (P.nb && P.nb.length) || 0, st = streak(), xp = P.xp || 0;
    var weak = ms.filter(function (m) { return m.a >= 3; }).sort(function (a, b) { return a.p - b.p; })[0] || ms.filter(function (m) { return !m.a; })[0] || ms[0];
    var acts = [
      nb ? { h: "#train/nb", i: "nb", t: "Қателерді қайтала", d: nb + " есеп қателер дәптерінде күтіп тұр" } : null,
      { h: "#train", tt: weak.id, i: "test", t: "Әлсіз тақырып: " + weak.n, d: weak.a ? "дәлдік " + weak.p + " % · " + weak.a + " есеп" : "әлі шығарылмаған — бастап көр" },
      { h: "#train/fc", i: "card", t: "Флеш-карталар", d: "10 картаны жаттап шық" }
    ].filter(Boolean);
    var h = pageHead("Практика", "Практика", "Білгеніңді бекіт: күн сайын аз-аздан қайталау ең тиімді.");
    h += '<a class="prh-c prh-cc" href="#ccalc">' + ic("calc") + '<span><b>Химиялық калькулятор</b><small>Тұрақтылар, молярлық масса және формула бойынша шешім — түсіндірмесімен</small></span><em aria-hidden="true">→</em></a>';
    h += '<section class="prh-today" aria-labelledby="prh-t"><div class="prh-th"><div><h2 id="prh-t">Бүгінгі жаттығу</h2><p>≈10 минут: қателер, әлсіз тақырып және карталар — бәрі бір жерде.</p></div><div class="prh-st"><span class="prh-fire">' + ic("fire") + '<b>' + st + '</b> күн қатарынан</span><span><b>' + xp + '</b> ұпай</span></div></div>' +
      '<ol class="prh-acts">' + acts.map(function (a, i) { return '<li><a href="' + a.h + '"' + (a.tt ? ' data-tt="' + a.tt + '"' : '') + ' class="prh-a"><span class="prh-n">' + (i + 1) + '</span>' + ic(a.i) + '<span><b>' + E(a.t) + '</b><small>' + E(a.d) + '</small></span></a></li>'; }).join("") + '</ol>' +
      '<a class="prh-go" href="' + acts[0].h + '"' + (acts[0].tt ? ' data-tt="' + acts[0].tt + '"' : '') + '>Бастау →</a></section>';
    h += '<section class="prh-map" aria-labelledby="prh-m"><div class="prh-mh"><h2 id="prh-m">Меңгеру картасы</h2><span class="prh-lg"><i class="hi"></i>меңгерілді <i class="md"></i>орташа <i class="lo"></i>әлсіз <i class="nd"></i>басталмаған</span></div><div class="prh-tiles">' +
      ms.map(function (m) { var L = lvl(m); return '<a class="prh-tile ' + L + '" href="#train" data-tt="' + m.id + '" title="' + E(m.n) + ': ' + LV[L] + '"><b>' + E(m.n) + '</b><span>' + (m.p == null ? "—" : m.p + " %") + '</span><small>' + (m.a ? m.a + " есеп" : "бастау") + '</small></a>'; }).join("") + '</div></section>';
    function grp(t, sub, cards) { return '<section class="prh-g"><h2>' + t + '</h2><p class="prh-gs">' + sub + '</p><div class="prh-cards">' + cards.map(function (c) { return '<a class="prh-c" href="' + c[0] + '">' + ic(c[1]) + '<span><b>' + c[2] + '</b><small>' + c[3] + '</small></span><em aria-hidden="true">→</em></a>'; }).join("") + '</div></section>'; }
    h += '<div class="prh-gs3">' +
      grp("Жаттығу", "Жаңа білімді бекіту", [["#steps", "step", "Қадамдап шығару", "Әр қадамның жауабы бірден тексеріледі"], ["#train", "test", "Тесттер және есептер", "Тақырып пен деңгей бойынша, түсіндірмесімен"], ["#train/fc", "card", "Флеш-карталар", "Иондар, формулалар, терминдер"]]) +
      grp("Өзіңді тексер", "Көмексіз, уақытпен", [["#train/exam", "exam", "Емтихан", "10 аралас есеп, 20 минут"], ["#train/nb", "nb", "Қателер дәптері", nb ? nb + " есеп қайталауды күтіп тұр" : "Қатеңді осында қайталайсың"]]) +
      grp("Ойнап үйрен", "Қайталаудың қызықты жолы", [["#play", "game", "Ойындар", "Теңдеу, элементтер, иондар"], ["#missions", "hist", "Тарихи миссиялар", "Ғалымның орнында мәселе шеш"]]) + '</div>';
    h += '<p class="prh-calc">' + ic("calc") + '<span>Калькуляторлар енді <a href="#ref">Анықтамалықта</a> — есептің жауабын тексеру үшін <a href="#calc">ашу</a>.</span></p>';
    main.innerHTML = h;
    [].forEach.call(main.querySelectorAll("[data-tt]"), function (a) { a.addEventListener("click", function () { try { sessionStorage.setItem("chb_tt", a.getAttribute("data-tt")); } catch (e) {} }); });
  };

  /* Химиялық калькулятор — Практика ішіндегі жеке бет */
  PAGES.ccalc = function (main) { main.className = "main wide part-a"; main.innerHTML = pageHead("Практика", "Химиялық калькулятор", "Сан мен тұрақтылармен есепте, не формуланы таңдап, шешу жолы мен түсіндірмесін көр.") + '<section class="cc" aria-label="Химиялық калькулятор"></section>'; try { var cr = main.querySelector(".mh .crumb"); if (cr) cr.innerHTML = '<a href="#practice">Практика</a>'; var bb = main.querySelector(".backbtn"); if (bb) bb.setAttribute("href", "#practice"); if (window.CHEMCALC) window.CHEMCALC(main.querySelector(".cc")); } catch (e) {} };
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
    var css = '.prh-hide{display:none!important}' +
      '.prh h2{font-size:18px;margin:0}.prh-today{margin:18px 0;padding:18px;border-radius:18px;background:linear-gradient(135deg,var(--acc,#0f766e),#155e75);color:#fff;display:grid;gap:14px}.prh-th{display:flex;justify-content:space-between;gap:12px;flex-wrap:wrap}.prh-today p{margin:4px 0 0;opacity:.85;font-size:14px}.prh-st{display:flex;gap:10px;align-items:center;flex-wrap:wrap}.prh-st>span{display:flex;align-items:center;gap:6px;padding:6px 12px;border-radius:999px;background:rgba(255,255,255,.14);font-size:13px}.prh-st svg{width:18px;height:18px;fill:none;stroke:#ffd54a;stroke-width:2}.prh-acts{list-style:none;margin:0;padding:0;display:grid;grid-template-columns:repeat(auto-fit,minmax(220px,1fr));gap:8px}.prh-a{display:flex;align-items:center;gap:10px;min-height:56px;padding:10px 12px;border-radius:12px;background:rgba(255,255,255,.12);color:#fff;text-decoration:none}.prh-a:hover{background:rgba(255,255,255,.2)}.prh-a svg{width:22px;height:22px;flex:none;fill:none;stroke:currentColor;stroke-width:2}.prh-a b{display:block;font-size:14.5px}.prh-a small{display:block;font-size:12.5px;opacity:.8}.prh-n{flex:none;width:24px;height:24px;border-radius:50%;display:grid;place-items:center;background:#ffd54a;color:#1a1400;font-weight:700;font-size:13px}.prh-go{justify-self:start;min-height:44px;display:inline-flex;align-items:center;padding:0 22px;border-radius:12px;background:#ffd54a;color:#1a1400;font-weight:700;text-decoration:none}' +
      '.prh-map{margin:22px 0}.prh-mh{display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;margin-bottom:10px}.prh-lg{display:flex;gap:10px;flex-wrap:wrap;font-size:12px;color:var(--ink3,#6b7b85);align-items:center}.prh-lg i{display:inline-block;width:10px;height:10px;border-radius:3px;margin-right:-6px}.prh-tiles{display:grid;grid-template-columns:repeat(auto-fill,minmax(120px,1fr));gap:8px}.prh-tile{display:grid;gap:2px;padding:10px 12px;border-radius:12px;border:1px solid var(--line,#dfe4e7);background:var(--surface,#fff);color:inherit;text-decoration:none;border-left-width:5px}.prh-tile b{font-size:14px}.prh-tile span{font-size:20px;font-weight:700}.prh-tile small{font-size:12px;color:var(--ink3,#6b7b85)}.prh-tile:hover{box-shadow:0 4px 14px rgba(0,0,0,.08)}.hi{--c:#1e9e5a}.md{--c:#e0a100}.lo{--c:#d4473b}.ft{--c:#7aa6c2}.nd{--c:#b9c2c8}.prh-tile{border-left-color:var(--c)}.prh-lg i{background:var(--c)}' +
      '.prh-gs3{display:grid;gap:18px;grid-template-columns:repeat(auto-fit,minmax(260px,1fr));margin:8px 0 18px}.prh-g h2{font-size:16px}.prh-gs{margin:2px 0 8px;font-size:13px;color:var(--ink3,#6b7b85)}.prh-cards{display:grid;gap:8px}.prh-c{display:flex;align-items:center;gap:12px;min-height:60px;padding:12px 14px;border-radius:14px;border:1px solid var(--line,#dfe4e7);background:var(--surface,#fff);color:inherit;text-decoration:none}.prh-c:hover{border-color:var(--acc,#0f766e);box-shadow:0 4px 14px rgba(0,0,0,.06)}.prh-c svg{width:26px;height:26px;flex:none;fill:none;stroke:var(--acc,#0f766e);stroke-width:1.8}.prh-c span{flex:1}.prh-c b{display:block;font-size:15px}.prh-c small{display:block;font-size:12.5px;color:var(--ink3,#6b7b85)}.prh-c em{font-style:normal;color:var(--acc,#0f766e);font-weight:700}.prh-calc{display:flex;gap:8px;align-items:center;font-size:13.5px;color:var(--ink2,#41505a)}.prh-calc svg{width:20px;height:20px;flex:none;fill:none;stroke:currentColor;stroke-width:1.8}.prh-calc2{margin:14px 0}.prh-cc{margin:14px 0 4px;border-color:var(--acc,#0f766e)}' +
      '.pills:has([data-tt]){flex-wrap:wrap!important;overflow:visible!important;-webkit-mask-image:none!important;mask-image:none!important}' +
      '@media (max-width:600px){.tkin{flex-wrap:wrap}.tkin>button{flex:1 1 100%}.prh-today{padding:14px}}' +
      '.prh-a:focus-visible,.prh-go:focus-visible,.prh-tile:focus-visible,.prh-c:focus-visible{outline:3px solid #7fe0ff;outline-offset:2px}';
    var s = document.createElement("style"); s.textContent = css; document.head.appendChild(s);
  } catch (e) {}
  /* бет бұрын салынып қойса — жаңасымен қайта салу */
  setTimeout(function () { if (/^#(practice|train|steps|play|calc|ref|ccalc)\b/.test(location.hash || "") && typeof window.chbRR === "function") window.chbRR(); }, 0);
})(0);
