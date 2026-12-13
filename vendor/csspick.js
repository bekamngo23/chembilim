/* CSSPICK — қай CSS-ті жүктеу керегін таңдау (V237).
   app.css — тек әдепкі «Кристалл» стиліне арналған жеңіл нұсқа (tools/cssvar.py: басқа стильдердің
   ережелері алынған, сондықтан браузер стиль есебіне аз уақыт жұмсайды). app-all.css — бұрынғы толық CSS.
   Сақталған стиль «Кристалл» болмаса — бірден app-all.css; пайдаланушы стильді ауыстырса — app-all.css-ке
   көшеміз (жаңасы жүктелгенше ескісі тұрады, сондықтан бет стильсіз қалмайды).
   split.py бұл файлды <head> ішіне кірістіреді, __Q__ орнына ?v=… қойылады. */
(function () {
  var Q = "__Q__", QA = "__QA__", d = document, r = d.documentElement, all = false;
  try { var s = localStorage.getItem("chb_sty"); all = !(s === null || s === "ref"); } catch (e) {}
  d.write('<link rel="stylesheet" id="chb-css" href="' + (all ? "app-all.css" + QA : "app.css" + Q) + '">');
  if (all || !window.MutationObserver) return;
  var mo = new MutationObserver(function () {
    if (r.getAttribute("data-sty") === "ref" && !r.hasAttribute("data-sk")) return;
    mo.disconnect();
    var old = d.getElementById("chb-css"), l = d.createElement("link");
    l.rel = "stylesheet"; l.href = "app-all.css" + QA;
    l.onload = function () { if (old) old.remove(); l.id = "chb-css"; };
    l.onerror = function () { l.remove(); };
    (old && old.parentNode ? old.parentNode : d.head).insertBefore(l, old ? old.nextSibling : null);
  });
  mo.observe(r, { attributes: true, attributeFilter: ["data-sty", "data-sk"] });
})();
