/* X3LAZY — 3D түсіндірмелерді керек кезде жүктеу.
   V231: «Процесс» сахналары (vendor/x3-*.js) m/x3.js-ке шықты.
   V232: 3D қозғалтқышы мен ескі сахна деректері де (app.js ішіндегі X3D бөліктері) m/x3.js-ке көшті.
   split.py бұл файлды екіге бөледі: PRELUDE — app.js басына ("use strict" кейін), TAIL — app.js соңына.
   __SRC__ орнына m/x3.js?v=… қойылады.
   Көшірілген әр бөліктің орнында app.js-те CHB_X3SLOT(n) қалады: ол PAGES.explore орауыштарының
   ретін сақтайды — кейін жүктелген бөлік дәл сол орынға қосылады. X3D/X3MOLS/X3ELC бастапқыда
   прокси: оларды ерте сақтап алған код (мысалы, тақырып жолағы) жүктелгеннен кейін нағыз деректі көреді. */
/*--PRELUDE--*/
(function () {
  var SRC = "__SRC__", st = 0, waiting = [], PREV = {}, FN = {}, OUTER = null, PX = {};
  function proxy(name) {
    var tgt = {}, real = null, h = {};
    ["get", "set", "has", "ownKeys", "getOwnPropertyDescriptor", "defineProperty", "deleteProperty"].forEach(function (k) {
      h[k] = function () { var a = [].slice.call(arguments); a[0] = real || tgt; return Reflect[k].apply(null, a); };
    });
    PX[name] = function (r) { real = r; };
    return new Proxy(tgt, h);
  }
  function flush(ok) { var f = waiting; waiting = []; f.forEach(function (c) { try { c(ok); } catch (e) {} }); }
  function load(cb) {
    if (cb) waiting.push(cb);
    if (st === 2) { flush(true); return; }
    if (st === 1) return;
    st = 1;
    var s = document.createElement("script"); s.src = SRC; s.async = true;
    s.onload = function () { if (st !== 2) { st = 0; s.remove(); flush(false); } };
    s.onerror = function () { st = 0; s.remove(); flush(false); };
    document.head.appendChild(s);
  }
  function onExplore() { return /^#explore(\/|$)/.test(location.hash); }
  function stub(A) {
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
  }
  /* app.js ішінде: көшірілген бөліктің орны */
  window.CHB_X3SLOT = function (n) {
    if (n === 0) { window.X3D = proxy("X3D"); window.X3MOLS = proxy("X3MOLS"); window.X3ELC = proxy("X3ELC"); }
    if (typeof PAGES === "undefined") return;
    PREV[n] = PAGES.explore;
    PAGES.explore = function () {
      var f = FN[n] || (n === 0 ? stub : PREV[n]);
      return typeof f === "function" ? f.apply(this, arguments) : undefined;
    };
  };
  /* m/x3.js ішінде: бөлікті өз орнында іске қосу */
  window.CHB_X3 = {
    begin: function () { if (typeof PAGES !== "undefined") OUTER = PAGES.explore; },
    pre: function (n) { if (typeof PAGES !== "undefined") PAGES.explore = n === 0 ? undefined : PREV[n]; },
    post: function (n) { if (typeof PAGES !== "undefined") FN[n] = PAGES.explore; },
    end: function () {
      ["X3D", "X3MOLS", "X3ELC"].forEach(function (k) { if (PX[k] && window[k]) PX[k](window[k]); });
      if (typeof PAGES !== "undefined" && OUTER) PAGES.explore = OUTER;
    },
    done: function () {
      st = 2;
      /* сабақ/симуляция бетіндегі тақырып жолағы 3D сілтемелерсіз салынып қойса — өз орнында жаңартамыз
         (954-бөліктің MutationObserver-і #main өзгергенде жолақты қайта қосады; бет қайта салынбайды) */
      try {
        var M = document.getElementById("main");
        if (M && !onExplore() && M.querySelector(".tp-strip")) {
          [].forEach.call(M.querySelectorAll(".tp-strip"), function (e) { e.remove(); });
          var c = document.createComment(""); M.appendChild(c); c.remove();
        }
      } catch (e) {}
      flush(true);
    }
  };
  window.CHB_X3LOAD = load;
  window.CHB_X3READY = function () { return st === 2; };
})();
/*--TAIL--*/
(function () {
  var load = window.CHB_X3LOAD, ready = window.CHB_X3READY;
  if (!load) return;
  function rr(re) { return function (ok) { if (ok && re.test(location.hash) && typeof window.chbRR === "function") window.chbRR(); }; }
  if (typeof PAGES !== "undefined") {
    /* Қазақстан өнеркәсібі картасы 3D деректерін қолданады */
    if (typeof PAGES.kzind === "function") {
      var kz = PAGES.kzind;
      PAGES.kzind = function () { if (!ready()) load(rr(/^#kzind/)); return kz.apply(this, arguments); };
    }
    /* «Фотометрия» мен «Менискті оқу» симуляциялары m/x3.js ішінде анықталады */
    if (typeof PAGES.sim === "function") {
      var sm = PAGES.sim;
      PAGES.sim = function (A, t) { if (!ready() && /^(photo|menisk)$/.test(t || "")) load(rr(/^#sim\/(photo|menisk)/)); return sm.apply(this, arguments); };
    }
  }
  /* Фонда алдын ала жүктеу: three.js өзі жүктелгеннен кейін ғана (window.THREE-ге жүгінбейміз — ол синхронды жүктеуді бастайды) */
  function threeReady() { return !!(window.CHB3 && window.CHB3.ready()); }
  var n = 0;
  function idle() { if (ready()) return; if (threeReady()) load(); else if (++n < 40) setTimeout(idle, 1500); }
  if (document.readyState === "complete") setTimeout(idle, 4000); else addEventListener("load", function () { setTimeout(idle, 4000); });
})();
