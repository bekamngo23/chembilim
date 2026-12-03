/* X3LAZY (V231) — «Процесс» 3D сахналарын (vendor/x3-*.js) керек кезде жүктеу.
   split.py сахналарды app.js-тен m/x3.js файлына шығарады да, осы кодты app.js соңына қосады:
   __X3LIST__ орнына сахналардың X3LIST атауларын, __SRC__ орнына m/x3.js?v=… жолын қояды.
   Бұрын сахналар бастапқыда window.THREE-ге жүгініп, three.js-ті (825 КБ) синхронды XHR-мен жүктететін еді;
   енді three.js тек 3D бет ашылғанда не бет толық жүктелген соң фонда жүктеледі. */
(function () {
  __X3LIST__
  var SRC = "__SRC__", st = 0, waiting = [];
  function flush(ok) { var f = waiting; waiting = []; f.forEach(function (c) { try { c(ok); } catch (e) {} }); }
  function load(cb) {
    if (cb) waiting.push(cb);
    if (st === 2) { flush(true); return; }
    if (st === 1) return;
    st = 1;
    var s = document.createElement("script"); s.src = SRC; s.async = true;
    s.onload = function () { st = 2; flush(true); };
    s.onerror = function () { st = 0; s.remove(); flush(false); };
    document.head.appendChild(s);
  }
  window.CHB_X3LOAD = load;
  if (typeof PAGES === "undefined" || typeof PAGES.explore !== "function") return;
  var orig = PAGES.explore;
  function onExplore() { return /^#explore(\/|$)/.test(location.hash); }
  PAGES.explore = function (A) {
    if (st === 2) return orig.apply(this, arguments);
    A.className = "main wide part-a";
    var head = typeof pageHead === "function" ? pageHead("Бөлімдер", "Бөлшектеп көр: 3D түсіндірмелер", "") : "";
    A.innerHTML = head + '<p class="x3-wait" role="status" style="padding:48px 0;text-align:center;opacity:.7">3D түсіндірме жүктелуде…</p>';
    load(function (ok) {
      if (!onExplore()) return;
      if (ok) { if (typeof window.chbRR === "function") window.chbRR(); return; }
      var w = A.querySelector(".x3-wait"); if (!w) return;
      w.setAttribute("role", "alert");
      w.innerHTML = '3D түсіндірме жүктелмеді. Интернетті тексеріп, қайталаңыз. <button type="button" class="btn">Қайталау</button>';
      w.querySelector("button").onclick = function () { if (typeof window.chbRR === "function") window.chbRR(); };
    });
  };
  /* Фонда алдын ала жүктеу: three.js өзі жүктелгеннен кейін ғана (window.THREE-ге жүгінбейміз — ол синхронды жүктеуді бастайды) */
  function threeReady() { return !!(window.CHB3 && window.CHB3.ready()); }
  var n = 0;
  function idle() { if (st) return; if (threeReady()) load(); else if (++n < 40) setTimeout(idle, 1500); }
  if (document.readyState === "complete") setTimeout(idle, 4000); else addEventListener("load", function () { setTimeout(idle, 4000); });
})();
