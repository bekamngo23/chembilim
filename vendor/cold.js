/* COLD — V245: сирек керек функциялар m/cold.js-те (split.py + tools/coldsplit.py).
   app.js-тегі өкіл CHB_C(n) арқылы шын функцияны алады; файл әлі келмесе — синхронды жүктейді. */
(function () {
  var F = null;
  window.CHB_CSET = function (a) { if (!F) F = a; };
  window.CHB_C = function (n) {
    if (!F) {
      var x = new XMLHttpRequest();
      x.open("GET", "__SRC__", false); x.send();
      if (x.status && x.status >= 400) throw new Error("m/cold.js: " + x.status);
      (0, eval)(x.responseText);
    }
    return F[n];
  };
})();
