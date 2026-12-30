/* V299: m/nest.js-тегі сирек керек ішкі функциялардың мәтінін беру (tools/nestsplit.py). Файл келмесе — синхронды жүктеледі. */
(function () {
  var D = null; window.CHB_F = [];
  window.CHB_ESET = function (a) { if (!D) D = a; };
  window.CHB_E = function (n) {
    if (!D) { var x = new XMLHttpRequest(); x.open("GET", "__SRC__", false); x.send(); if (x.status && x.status >= 400) throw new Error("m/nest.js: " + x.status); (0, eval)(x.responseText); }
    var t = D[n]; D[n] = null; return t;
  };
})();
