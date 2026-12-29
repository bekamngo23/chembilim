/* CUT2D-BEGIN */
/* chembilim · 2D қима (V293): «Процесс» сахналарының жазық қимасы, кодпен (SVG) салынады.
   Бүкіл бөлім бір экранға сыяды: компьютерде атаулар сызбаның екі жағында, түсіндірме оң жақта;
   телефонда сызбада нөмірлер, түсіндірме астында. Домна осы файлда, қалған 10 процесс — vendor/cut2d_p.js.
   Мәтін мен сандар vendor/x3-*.js деректерімен бірдей.
   Жазба: CHB_D2[кілт] = { t, w, h, m (атауға орын), fs, draw(), P: [кілт, атауы, қысқаша, түсіндірме, [[жол, мән]…], [x, y], "L"|"R"], M: [[аты, [[x, y, мәтін]…]]…] } */
(function boot(n) {
  if (window.CHB_CUT2D) return;
  if (typeof PAGES === "undefined" || typeof PAGES.explore !== "function") { if ((n || 0) < 400) setTimeout(function () { boot((n || 0) + 1); }, 50); return; }
  window.CHB_CUT2D = 1;
  var D2 = window.CHB_D2 = window.CHB_D2 || {};

  var CX = 290, TH = 26, PR = [[118, 64], [164, 64], [430, 112], [482, 112], [562, 86], [676, 86]], Y0 = 118, Y1 = 676;
  function w(y) { for (var i = 0; i < PR.length - 1; i++) if (y <= PR[i + 1][0]) { var a = PR[i], b = PR[i + 1]; return a[1] + (b[1] - a[1]) * (y - a[0]) / (b[0] - a[0]); } return 86; }
  function poly(y0, y1, d) { var Y = [y0]; PR.forEach(function (p) { if (p[0] > y0 && p[0] < y1) Y.push(p[0]); }); Y.push(y1); return Y.map(function (y, i) { return (i ? "L" : "M") + (CX - w(y) - d) + " " + y; }).join("") + Y.reverse().map(function (y) { return "L" + (CX + w(y) + d) + " " + y; }).join("") + "Z"; }
  function rnd(i) { var v = Math.sin(i * 127.1 + 3.7) * 43758.5453; return v - Math.floor(v); }

  function domna() {
    var s = "", i, y, k;
    s += '<defs><clipPath id="d2in"><path d="' + poly(Y0, 562, -1) + '"/></clipPath>' +
      '<pattern id="d2br" width="16" height="12" patternUnits="userSpaceOnUse"><rect width="16" height="12" fill="#b9694a"/><path d="M0 0H16M0 6H16M4 0V6M12 6V12" stroke="#8a4630" stroke-width="1"/></pattern>' +
      '<pattern id="d2cn" width="22" height="22" patternUnits="userSpaceOnUse"><rect width="22" height="22" fill="#b4b0a6"/><circle cx="5" cy="6" r="2" fill="#97938a"/><circle cx="15" cy="14" r="2.6" fill="#a29e94"/><circle cx="17" cy="4" r="1.2" fill="#8d8980"/></pattern>' +
      '<linearGradient id="d2ht" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#7fa3b8"/><stop offset=".25" stop-color="#b98b6a"/><stop offset=".55" stop-color="#d9773c"/><stop offset=".8" stop-color="#f0a63a"/><stop offset="1" stop-color="#ffe08a"/></linearGradient></defs>';
    function g(k2, inner) { return '<g class="d2p" data-k="' + k2 + '">' + inner + "</g>"; }
    /* іргетас, пештабан, бағандар */
    s += g("base", '<path d="M96 778H484V826H96Z" fill="url(#d2cn)" class="d2o"/>');
    s += g("col", [-168, 168].map(function (x) { return '<path d="M' + (CX + x - 8) + " 470H" + (CX + x + 8) + "V778H" + (CX + x - 8) + 'Z" fill="#6f8496" class="d2o"/><path d="M' + (CX + x - 16) + " 770H" + (CX + x + 16) + "V778H" + (CX + x - 16) + 'Z" fill="#566a7a"/>'; }).join("") + '<path d="M' + (CX - 176) + " 462H" + (CX - w(462) - TH - 6) + "V472H" + (CX - 176) + "ZM" + (CX + 176) + " 462H" + (CX + w(462) + TH + 6) + "V472H" + (CX + 176) + 'Z" fill="#6f8496" class="d2o"/>');
    s += g("bottom", '<path d="M' + (CX - 112) + " 676H" + (CX + 112) + "V778H" + (CX - 112) + 'Z" fill="url(#d2br)" class="d2o"/>');
    /* қабырға: болат қабық, салқындатқыш, кірпіш */
    var cool = ""; for (y = 186; y < 540; y += 24) [-1, 1].forEach(function (q) { cool += '<rect x="' + (CX + q * (w(y + 7) + TH - 5) - 3) + '" y="' + y + '" width="6" height="15" rx="2" fill="#5f9ac2"/>'; });
    s += g("wall", '<path fill-rule="evenodd" d="' + poly(Y0, Y1, TH + 5) + poly(Y0, Y1, 0) + '" fill="#5d666e" class="d2o"/><path fill-rule="evenodd" d="' + poly(Y0, Y1, TH) + poly(Y0, Y1, 0) + '" fill="url(#d2br)"/>' + cool);
    /* ішкі аймақтар */
    var ch = "", R = 34; /* шихта: кен мен кокс қабаттары, баяу төмен жылжиды */
    for (i = -2; i < 13; i++) { y = 150 + i * R; ch += '<path d="M150 ' + (y - 14) + "L290 " + (y + 10) + "L430 " + (y - 14) + "V" + (y + 3) + "L290 " + (y + 27) + "L150 " + (y + 3) + 'Z" fill="' + (i & 1 ? "#3b3a3c" : "#a5603f") + '"/>'; }
    var ck = ""; for (i = 0; i < 150; i++) { y = 470 + rnd(i) * 150; k = w(Math.min(y, 676)) - 6; ck += '<circle cx="' + (CX + (rnd(i + 200) * 2 - 1) * k).toFixed(1) + '" cy="' + y.toFixed(1) + '" r="' + (5 + rnd(i + 400) * 4).toFixed(1) + '" fill="' + (rnd(i + 70) < .5 ? "#3a3839" : "#524c4a") + '"/>'; }
    var dr = ""; for (i = 0; i < 16; i++) dr += '<circle class="d2dr" style="animation-delay:-' + (rnd(i + 9) * 2.4).toFixed(2) + 's" cx="' + (CX - 68 + rnd(i + 31) * 136).toFixed(0) + '" cy="500" r="3" fill="#ffb53d"/>';
    s += '<g clip-path="url(#d2in)"><rect x="150" y="110" width="280" height="460" fill="#57402f"/><g class="d2ch">' + ch + "</g></g>";
    s += '<path d="' + poly(462, Y1, -1) + '" fill="#6b3a22"/>' + ck;
    /* балқу аймағы */
    s += '<path d="M182 474L250 452L290 404L330 452L398 474L390 494L326 474L290 432L254 474L190 494Z" fill="#ff9b3a" opacity=".82"/>' + dr;
    /* фурма жалыны */
    [-1, 1].forEach(function (q) { s += '<path class="d2fl" d="M' + (CX + q * 86) + " 574Q" + (CX + q * 50) + " 552 " + (CX + q * 26) + " 582Q" + (CX + q * 52) + " 606 " + (CX + q * 86) + ' 594Z" fill="#fff0b0"/><path class="d2fl" d="M' + (CX + q * 86) + " 578Q" + (CX + q * 60) + " 566 " + (CX + q * 44) + " 583Q" + (CX + q * 62) + " 598 " + (CX + q * 86) + ' 590Z" fill="#ffffff"/>'; });
    /* шлак пен шойын */
    s += '<rect x="' + (CX - 86) + '" y="618" width="172" height="22" fill="#c08a3e"/><rect x="' + (CX - 86) + '" y="640" width="172" height="36" fill="#ff7a1f"/><path class="d2wv" d="M' + (CX - 86) + " 640q21 -5 43 0t43 0t43 0t43 0" + '" fill="none" stroke="#ffd27a" stroke-width="3"/>';
    s += '<text class="d2in" x="290" y="634">шлак</text><text class="d2in" x="290" y="664">шойын</text>';
    /* аймақтарды басуға арналған мөлдір пішіндер */
    s += '<g class="d2heat"><path d="' + poly(Y0, Y1, 0) + '" fill="url(#d2ht)"/></g>';
    [["neck", 118, 164], ["shaft", 164, 430], ["belly", 430, 482], ["bosh", 482, 562], ["hearth", 562, 676]].forEach(function (z) { s += '<g class="d2p d2z" data-k="' + z[0] + '"><path d="' + poly(z[1], z[2], 0) + '"/></g>'; });
    [164, 430, 482, 562].forEach(function (yy) { s += '<path d="M' + (CX - w(yy)) + " " + yy + "H" + (CX + w(yy)) + '" class="d2zl"/>'; });
    /* тиеу аппараты, газ құбырлары */
    s += g("gas", [-1, 1].map(function (q) { return '<path d="M' + (CX + q * 62) + " 118L" + (CX + q * 122) + " 34L" + (CX + q * 150) + " 52L" + (CX + q * 92) + ' 126Z" fill="#8a949c" class="d2o"/><path class="d2ga" style="--dx:' + q * 34 + 'px" d="M' + (CX + q * 92) + " 96l" + q * 18 + " -25m0 0l" + -q * 11 + " 4m" + q * 11 + " -4l" + q + ' 12" stroke="#e8f0f4" stroke-width="4" fill="none" stroke-linecap="round"/>'; }).join(""));
    s += g("load", '<path d="M' + (CX - 95) + " 118H" + (CX + 95) + "L" + (CX + 40) + " 84H" + (CX - 40) + 'Z" fill="#76818a" class="d2o"/><path d="M' + (CX - 46) + " 28H" + (CX + 46) + "L" + (CX + 14) + " 84H" + (CX - 14) + 'Z" fill="#a9b2b8" class="d2o"/><path d="M' + (CX - 36) + " 34H" + (CX + 36) + "L" + (CX + 22) + " 58H" + (CX - 22) + 'Z" fill="#6b4a38"/><path d="M' + (CX - 9) + " 84H" + (CX + 9) + "L" + (CX + 40) + " 132L" + (CX + 26) + ' 138Z" fill="#c3cad0" class="d2o"/>');
    /* ауа құбыры мен фурмалар */
    s += g("bustle", [-1, 1].map(function (q) { var x = CX + q * 206; return '<circle cx="' + x + '" cy="520" r="25" fill="#8c7468" class="d2o"/><circle cx="' + x + '" cy="520" r="17" fill="#ffb27a"/>'; }).join("") + '<path d="M' + (CX + 231) + ' 508H556V532H' + (CX + 231) + 'Z" fill="#ffb27a" class="d2o"/><path class="d2ar" d="M546 520h-30m0 0l9 -7m-9 7l9 7" stroke="#8a2f10" stroke-width="4" fill="none" stroke-linecap="round"/>');
    s += g("tuy", [-1, 1].map(function (q) { return '<path d="M' + (CX + q * 192) + " 538Q" + (CX + q * 170) + " 584 " + (CX + q * 132) + " 584H" + (CX + q * 84) + '" stroke="#5a4a42" stroke-width="17" fill="none"/><path d="M' + (CX + q * 192) + " 538Q" + (CX + q * 170) + " 584 " + (CX + q * 132) + " 584H" + (CX + q * 84) + '" stroke="#ffb27a" stroke-width="9" fill="none"/>'; }).join(""));
    /* леткалар мен науалар */
    s += g("slagh", '<path d="M' + (CX - 84) + " 625H" + (CX - 122) + "L" + (CX - 206) + " 646V658L" + (CX - 122) + " 636H" + (CX - 84) + 'Z" fill="#d6a04e" class="d2o"/>');
    s += g("ironh", '<path d="M' + (CX + 84) + " 660H" + (CX + 122) + "L" + (CX + 212) + " 684V698L" + (CX + 122) + " 672H" + (CX + 84) + 'Z" fill="#ff7a1f" class="d2o"/>');
    /* биіктік өлшемдері */
    s += '<g class="d2dm"><path d="M540 28V666M532 28h16M532 666h16M' + (CX + 100) + " 28H548M" + (CX + 214) + ' 666H548"/><text transform="translate(533 300) rotate(-90)">Толық биіктік</text><path d="M574 146V666M566 146h16M566 666h16M' + (CX + 100) + ' 146H582"/><text transform="translate(567 330) rotate(-90)">Пайдалы биіктік</text></g>';
    /* аймақ атаулары */
    s += '<g class="d2nm">' + [["Мойын", 153], ["Шахта", 300], ["Қазан", 463], ["Кемершік", 530], ["Көрік", 606], ["Пештабан", 734], ["Іргетас", 809]].map(function (q) { return '<text x="290" y="' + q[1] + '">' + q[0] + "</text>"; }).join("") + "</g>";
    return s;
  }
  D2.domna = { t: "Домна пеші", w: 560, x0: 24, h: 834, y0: -4, m: 206, fs: 25, tall: 1, full: 1, draw: domna, first: "shaft", P: [
    ["load", "Тиеу аппараты", "бункер және айналмалы науа", "Шихтаны пешке салады. Айналмалы науа кен мен коксты шеңбер бойымен қабат-қабат төгеді. Пеш тұйық, сондықтан газ сыртқа шықпайды.", [["Салынатыны", "темір кені, кокс, әктас"]], [290, 48], "R"],
    ["gas", "Газ шығатын құбыр", "колошник газы", "Пештің басынан шыққан газ осы құбырлармен шаң ұстағышқа, одан газ тазартуға барады. Құрамында жанатын CO бар, сондықтан ауа жылытқышта отын болады.", [["Құрамы", "CO, CO₂, N₂, су буы"]], [186, 74], "L"],
    ["neck", "Мойын", "колошник", "Пештің жоғарғы бөлігі. Шихта осы жерден түседі, газ осы жерден шығады.", [["Температура", "≈200 °C"]], [234, 146], "L"],
    ["shaft", "Шахта", "пештің ең ұзын бөлігі", "Төмен қарай кеңейетін конус. Шихта баяу төмен түседі, ыстық газ оған қарсы көтеріледі. Темір оксидтері осында сатылап тотықсызданады.", [["Жоғарғы бөлігі, 200–700 °C", "3Fe₂O₃ + CO → 2Fe₃O₄ + CO₂"], ["Ортасы, ≈850 °C", "Fe₃O₄ + CO → 3FeO + CO₂"], ["Төменгі бөлігі, 1200 °C-қа дейін", "FeO + CO → Fe + CO₂"]], [212, 290], "L"],
    ["belly", "Қазан", "распар", "Пештің ең кең жері. Мұнда шихта жұмсарып, балқи бастайды. Темір көміртекті сіңіреді, сондықтан таза темірден төмен температурада балқиды.", [["Реакция", "3Fe + C → Fe₃C"], ["Балқуы", "таза темір 1536 °C, көміртекпен ≈1200 °C"]], [190, 452], "L"],
    ["bosh", "Кемершік", "заплечик", "Төмен қарай тарылатын бөлік. Қатты күйінде тек кокс қалады, шойын мен шлак оның арасымен тамшылайды.", [["Қатты зат", "кокс"], ["Сұйық зат", "шойын мен шлак тамшылары"]], [202, 526], "L"],
    ["hearth", "Көрік", "горн", "Сұйық шойын мен шлак жиналатын бөлік. Шлактың тығыздығы шойыннан әлдеқайда аз, сондықтан ол үстінде қалқиды.", [["Температура", "≈1500 °C"], ["Шойын", "Fe + ≈4,5 % C, 2,5 % Si, 1,5 % Mn"], ["Шлак", "CaO + SiO₂ → CaSiO₃"]], [214, 656], "L"],
    ["bottom", "Пештабан", "лещадь", "Көріктің түбі. Отқа төзімді қалың кірпіштен қаланады, сұйық шойынды ұстап тұрады.", [], [360, 740], "R"],
    ["base", "Іргетас", "бетон", "Пештің бүкіл салмағын көтеріп, жерге таратады.", [], [420, 804], "R"],
    ["wall", "Қабырға", "болат қабық және отқа төзімді кірпіш", "Сырты болат қабық, іші отқа төзімді кірпіш. Арасындағы салқындатқыш плиталардан су ағып, қабықты қызып кетуден қорғайды.", [], [396, 330], "R"],
    ["bustle", "Сақиналы ауа құбыры", "ыстық ауа", "Ауа жылытқыштан келген ыстық ауаны пештің айналасындағы фурмаларға таратады.", [["Ауа", "≈1200 °C"]], [496, 520], "R"],
    ["tuy", "Фурма", "ауа үрлейтін түтік", "Ыстық ауа пешке осы түтіктермен үрленеді. Фурма алдында кокс жанып, жылу мен CO түзіледі.", [["Температура", "2000 °C-қа дейін"], ["1-реакция", "C + O₂ → CO₂"], ["2-реакция", "CO₂ + C ⇌ 2CO"]], [130, 582], "L"],
    ["slagh", "Шлак шығатын тесік", "шлак леткасы", "Шойынның үстіндегі шлак деңгейінде орналасады. Қазіргі ірі пештерде шлак көбіне шойынмен бірге шығып, науада бөлінеді.", [["Қолданылуы", "цемент, жол құрылысы"]], [112, 645], "L"],
    ["ironh", "Шойын шығатын тесік", "летка", "Көріктің төменгі жағында. Бұрғыланып ашылады, шойын науамен ағып, миксер-вагонға құйылады. Кейін балшық массамен бітеледі.", [], [478, 684], "R"],
    ["col", "Тірек баған", "", "Пештің жоғарғы бөлігі мен алаңдарының салмағын іргетасқа түсіреді.", [], [122, 744], "L"]
  ], M: [["Температура", [[290, 153, "≈200 °C"], [290, 235, "200–700 °C"], [290, 325, "≈850 °C"], [290, 412, "1200 °C-қа дейін"], [290, 463, "балқу ≈1200 °C"], [290, 588, "2000 °C-қа дейін"], [290, 656, "≈1500 °C"]], "t"],
    ["Реакциялар", [[290, 218, "3Fe₂O₃ + CO →"], [290, 242, "2Fe₃O₄ + CO₂"], [290, 306, "Fe₃O₄ + CO →"], [290, 330, "3FeO + CO₂"], [290, 390, "FeO + CO →"], [290, 414, "Fe + CO₂"], [290, 463, "3Fe + C → Fe₃C"], [290, 530, "CO₂ + C ⇌ 2CO"], [290, 588, "C + O₂ → CO₂"], [290, 634, "CaO + SiO₂ → CaSiO₃"]]]] };

  /* ---------------- ортақ анықтамалар ---------------- */
  var DEFS = '<defs><pattern id="d2pb" width="24" height="16" patternUnits="userSpaceOnUse"><rect width="24" height="16" fill="#b9694a"/><path d="M0 0H24M0 8H24M6 0V8M18 8V16" stroke="#8a4630" stroke-width="1.3"/></pattern>' +
    '<pattern id="d2pc" width="22" height="22" patternUnits="userSpaceOnUse"><rect width="22" height="22" fill="#b4b0a6"/><circle cx="5" cy="6" r="2" fill="#97938a"/><circle cx="15" cy="14" r="2.6" fill="#a29e94"/></pattern>' +
    '<pattern id="d2pg" width="12" height="12" patternUnits="userSpaceOnUse"><rect width="12" height="12" fill="#7a5a44"/><circle cx="3" cy="3" r="2.6" fill="#a88468"/><circle cx="9" cy="9" r="2.6" fill="#97745a"/></pattern>' +
    '<pattern id="d2ps" width="18" height="18" patternUnits="userSpaceOnUse"><rect width="18" height="18" fill="#d8b981"/><circle cx="4" cy="5" r="1.6" fill="#b5935c"/><circle cx="13" cy="12" r="2" fill="#c3a26a"/></pattern>' +
    '<pattern id="d2pl" width="22" height="12" patternUnits="userSpaceOnUse"><rect width="22" height="12" fill="#8a7466"/><path d="M0 6H9M12 11H21" stroke="#6b574b" stroke-width="1.6"/></pattern></defs>';

  /* атауларды сызбаның екі жағына бір-біріне тимейтіндей орналастыру */
  function wrap(s) { if (s.length <= 14 || s.indexOf(" ") < 0) return s.length > 15 && s.indexOf("-") > 0 ? [s.slice(0, s.indexOf("-") + 1), s.slice(s.indexOf("-") + 1)] : [s]; var w = s.split(" "), a = "", b = ""; w.forEach(function (x) { if (!a || !b && (a + " " + x).trim().length <= Math.max(14, s.length / 2 + 1)) a = (a + " " + x).trim(); else b = (b + " " + x).trim(); }); return b ? [a, b] : [a]; }
  function callouts(D) {
    var x0 = D.x0 || 0, y0 = D.y0 || 0, fs = D.fs || 19, out = "";
    ["L", "R"].forEach(function (side) {
      var it = []; D.P.forEach(function (p, i) { if (p[6] === side) { var l = wrap(p[1]); it.push({ p: p, i: i, l: l, h: l.length * fs * 1.12 + fs * .62 }); } });
      it.sort(function (a, b) { return a.p[5][1] - b.p[5][1]; });
      var y = y0 + 6, lim = y0 + D.h - 6; it.forEach(function (q) { q.y = Math.max(y, q.p[5][1] - q.h / 2); y = q.y + q.h; });
      for (var k = it.length - 1, bot = lim; k >= 0; k--) { it[k].y = Math.min(it[k].y, bot - it[k].h); bot = it[k].y; }
      it.forEach(function (q) {
        var L = side === "L", tx = L ? x0 - 22 : x0 + D.w + 22, cy = q.y + q.h / 2, ax = q.p[5][0], ay = q.p[5][1];
        out += '<g class="d2p d2k" data-k="' + q.p[0] + '"><path class="d2ld" d="M' + (L ? tx + 7 : tx - 7) + " " + cy + "H" + (L ? tx + 18 : tx - 18) + "L" + ax + " " + ay + '"/><circle class="d2dt" cx="' + ax + '" cy="' + ay + '" r="' + fs * .22 + '"/>' +
          '<rect class="d2hit" x="' + (L ? x0 - D.m : tx - 6) + '" y="' + q.y + '" width="' + (D.m - 16) + '" height="' + q.h + '"/>' +
          q.l.map(function (t, j) { return '<text style="font-size:' + fs + 'px" text-anchor="' + (L ? "end" : "start") + '" x="' + tx + '" y="' + (cy + fs * .35 + (j - (q.l.length - 1) / 2) * fs * 1.12) + '">' + t + "</text>"; }).join("") + "</g>";
      });
    });
    return out;
  }
  function numbers(D) { var r = D.tall ? 21 : 17; return D.P.map(function (p, i) { return '<g class="d2p d2n" data-k="' + p[0] + '"><circle cx="' + p[5][0] + '" cy="' + p[5][1] + '" r="' + r + '"/><text style="font-size:' + r * 1.16 + 'px" x="' + p[5][0] + '" y="' + (p[5][1] + r * .41) + '">' + (i + 1) + "</text></g>"; }).join(""); }
  function layers(D) { return (D.M || []).map(function (m, i) { return '<g class="d2tl d2v' + (i + 1) + '">' + m[1].map(function (q) { return '<text' + (q[3] ? ' style="font-size:' + q[3] + 'px"' : "") + ' x="' + q[0] + '" y="' + q[1] + '">' + q[2] + "</text>"; }).join("") + "</g>"; }).join(""); }

  var CSS = ".d2c{--d2h:calc(100dvh - 28px);height:var(--d2h);min-height:470px;max-height:900px;margin:22px 0;display:flex;flex-direction:column;gap:10px;scroll-margin-top:14px}.d2hd{display:flex;align-items:center;gap:8px 18px;flex-wrap:wrap}.d2hd h2{font-size:1.3rem;margin:0;margin-right:auto}" +
    ".d2t{display:flex;gap:6px}.d2c button{font:inherit;color:var(--ink);background:var(--surface);border:1px solid var(--line);border-radius:8px;cursor:pointer;min-height:44px;padding:6px 14px}.d2t button[aria-pressed=true]{background:var(--ink);color:var(--surface);border-color:var(--ink)}.d2c button:focus-visible,.d2k:focus-visible .d2hit{outline:2px solid var(--pa,#0F766E);outline-offset:2px}" +
    ".d2g{flex:1 1 0;min-height:0;display:grid;grid-template-columns:minmax(0,1fr) minmax(250px,300px);gap:12px}.d2f,.d2i{border:1px solid var(--line);border-radius:12px;background:var(--surface);min-height:0}.d2f{padding:4px;overflow:hidden}.d2f svg{display:block;width:100%;height:100%}" +
    ".d2i{display:flex;flex-direction:column}.d2tx{flex:1 1 0;min-height:0;overflow:auto;padding:14px 16px}.d2tx h3{margin:0;font-size:1.2rem;line-height:1.25}.d2tx small{color:var(--ink2);font-size:.92rem}.d2tx p{margin:8px 0 0;line-height:1.5}.d2tx dl{margin:10px 0 0}.d2tx dl div{border-top:1px solid var(--line);padding:7px 0}.d2tx dt{color:var(--ink2);font-size:.88rem}.d2tx dd{margin:1px 0 0;font-weight:600;line-height:1.35}" +
    ".d2nv{display:flex;align-items:center;justify-content:space-between;gap:8px;padding:8px;border-top:1px solid var(--line)}.d2nv button{min-width:48px;font-size:1.15rem;line-height:1}.d2nv span{color:var(--ink2);font-variant-numeric:tabular-nums}" +
    ".d2c svg text{font-family:var(--f-read,inherit)}.d2o{stroke:#2b3238;stroke-width:1.8;stroke-linejoin:round}.d2p{cursor:pointer;outline:none}.d2z path{fill:#fff;fill-opacity:0}.d2zl{stroke:#fff;stroke-width:1.5;stroke-dasharray:6 5;opacity:.75}.d2nm text,.d2tl text,.d2lb{font-weight:700;text-anchor:middle;fill:#fff;paint-order:stroke;stroke:#1c1512;stroke-width:5px;stroke-linejoin:round;pointer-events:none}.d2nm text{font-size:22px}.d2tl text{font-size:19px}.d2lb{font-size:16px;stroke-width:4px}.d2in{font-size:15px;font-weight:700;text-anchor:middle;fill:#2a1206;pointer-events:none}" +
    ".d2k text{fill:var(--ink);font-weight:600}.d2ld{stroke:var(--ink2);stroke-width:1.5;fill:none}.d2dt{fill:var(--ink);stroke:var(--surface);stroke-width:1.5}.d2hit{fill:transparent}.d2k:hover text{text-decoration:underline}.d2n circle{fill:var(--surface);stroke:var(--ink);stroke-width:2}.d2n text{font-weight:700;text-anchor:middle;fill:var(--ink)}.d2n{display:none}.d2dm path{stroke:var(--ink2);stroke-width:1.4;fill:none}.d2dm text{font-size:17px;fill:var(--ink2);text-anchor:middle}" +
    ".d2c .on.d2z path{fill:#ffe27a;fill-opacity:.3;stroke:#ffe27a;stroke-width:3}.d2c .on:not(.d2z):not(.d2n):not(.d2k) .d2o{stroke:#e8a800;stroke-width:4.5}.d2c .on.d2n circle{fill:var(--ink)}.d2c .on.d2n text{fill:var(--surface)}.d2c .on.d2k text{font-weight:800}.d2c .on.d2k .d2ld{stroke:var(--ink);stroke-width:2.8}.d2c .on.d2k .d2hit{fill:#e8a800;fill-opacity:.2}" +
    ".d2heat,.d2tl{display:none}.d2c.d2hot .d2heat{display:block;opacity:.88}.d2c[data-v='1'] .d2v1,.d2c[data-v='2'] .d2v2{display:block}.d2c:not([data-v='0']) .d2nm,.d2c:not([data-v='0']) .d2in,.d2c:not([data-v='0']) .d2lb{display:none!important}" +
    "@media (prefers-reduced-motion:no-preference){.d2ch{animation:d2ch 9s linear infinite}.d2dr{animation:d2dr 2.4s linear infinite}.d2fl{animation:d2fl .9s ease-in-out infinite alternate}.d2ga{animation:d2ga 2.2s ease-out infinite}.d2ar{animation:d2ar 1.6s ease-in-out infinite}.d2w{animation:d2w 1.1s linear infinite}.d2bu{animation:d2bu 2.6s linear infinite}}html.look-calm .d2c *{animation:none!important}@keyframes d2ch{to{transform:translateY(68px)}}@keyframes d2dr{from{transform:translateY(-10px);opacity:1}to{transform:translateY(116px);opacity:.7}}@keyframes d2fl{from{opacity:.7}to{opacity:1}}@keyframes d2ga{from{transform:none;opacity:0}40%{opacity:1}to{transform:translate(var(--dx),-46px);opacity:0}}@keyframes d2ar{50%{transform:translateX(-8px)}}@keyframes d2w{to{stroke-dashoffset:-24}}@keyframes d2bu{from{transform:none;opacity:0}20%{opacity:1}to{transform:translateY(var(--up,-60px));opacity:0}}" +
    "@media (min-width:821px){.d2no{display:none}.d2c:not([data-v='0']):not(.d2full) .d2art{opacity:.62}}@media (max-width:1099px){.d2c{--d2h:calc(100dvh - 132px);scroll-margin-top:112px}}" +
    "@media (max-width:820px){.d2c{--d2h:calc(100dvh - 156px);scroll-margin-top:72px;gap:8px;margin:14px 0}.d2c .d2tl{display:none!important}.d2hd h2{font-size:1.08rem;flex:1 0 100%}.d2t{flex:1}.d2t button{flex:1;padding:4px 6px;font-size:.94rem;min-height:40px}.d2g{display:flex;flex-direction:column;gap:8px}.d2f{flex:0 1 auto;padding:4px;max-height:54%;aspect-ratio:var(--ar);align-self:center;max-width:100%}.d2tall .d2f{flex:0 0 52%;max-height:none;aspect-ratio:auto;width:100%}.d2i{flex:1 1 0}.d2n{display:block}.d2k{display:none}.d2tx{padding:10px 12px}.d2tx h3{font-size:1.08rem}.d2tx small{font-size:.86rem}.d2tx p{margin-top:4px;font-size:.96rem;line-height:1.42}.d2tx dl{margin-top:6px}.d2tx dl div{padding:5px 0;display:flex;gap:10px;font-size:.92rem}.d2tx dt{flex:0 0 34%}.d2i{position:relative}.d2nv{position:absolute;top:0;right:0;border:0;padding:6px}.d2lst .d2nv{display:none}.d2nv span{font-size:.86rem}.d2nv button{min-height:40px;min-width:42px;padding:4px 8px}.d2tx h3{padding-right:142px}.d2tx small{display:block;padding-right:142px}}" +
    "@media (max-width:820px) and (max-height:760px){.d2c{min-height:400px}.d2f{max-height:46%}.d2tall .d2f{flex-basis:44%}.d2tx{padding:8px 12px}.d2tx p{font-size:.91rem;line-height:1.35}.d2tx dl div{padding:3px 0;font-size:.88rem}}" +
    "@media (min-width:601px) and (max-width:820px){.d2c{--d2h:calc(100dvh - 132px);scroll-margin-top:112px}.d2f,.d2tall .d2f{flex:0 0 56%;max-height:none;aspect-ratio:auto;width:100%}}";

  function mount(t, key) {
    var D = D2[key], x = t.querySelector(".x3"); if (!D || !x || t.querySelector(".d2c")) return;
    if (!document.getElementById("d2css")) { var st = document.createElement("style"); st.id = "d2css"; st.textContent = CSS; document.head.appendChild(st); }
    var el = document.createElement("section"), x0 = D.x0 || 0, y0 = D.y0 || 0, IX = {}, cur = 0; D.P.forEach(function (p, i) { IX[p[0]] = i; });
    el.className = "d2c" + (D.tall ? " d2tall" : "") + (D.full ? " d2full" : ""); el.id = "d2c"; el.setAttribute("data-v", "0"); el.setAttribute("aria-label", D.t + ": 2D қима"); el.style.setProperty("--ar", D.w + "/" + D.h);
    el.innerHTML = '<div class="d2hd"><h2>' + D.t + ': 2D қима</h2><div class="d2t" role="group" aria-label="Сызбада не көрсетілсін">' + ["Бөліктері"].concat((D.M || []).map(function (m) { return m[0]; })).map(function (v, i) { return '<button type="button" data-v="' + i + '" aria-pressed="' + !i + '">' + v + "</button>"; }).join("") + "</div></div>" +
      '<div class="d2g"><div class="d2f"><svg role="group" aria-label="' + D.t + ' қимасының сызбасы">' + DEFS + '<g class="d2art">' + D.draw() + "</g>" + callouts(D) + numbers(D) + layers(D) + '</svg></div><div class="d2i"><div class="d2tx" aria-live="polite" tabindex="0"></div><div class="d2nv"><button type="button" data-d="-1" aria-label="Алдыңғы бөлік">‹</button><span></span><button type="button" data-d="1" aria-label="Келесі бөлік">›</button></div></div></div>';
    var svg = el.querySelector("svg"), tx = el.querySelector(".d2tx"), mq = matchMedia("(max-width:820px)");
    /* жиек ені — ең ұзын атауға қарай (таңдалғанда қалыңдайды, сондықтан қор бар) */
    function vb() {
      if (mq.matches) { svg.setAttribute("viewBox", [x0, y0, D.w, D.h].join(" ")); return; }
      var l = 60, q = 60; [].forEach.call(svg.querySelectorAll(".d2k text"), function (t) { var n = t.getComputedTextLength() * 1.07 + 34; if (t.getAttribute("text-anchor") === "end") l = Math.max(l, n); else q = Math.max(q, n); });
      svg.setAttribute("viewBox", [x0 - l, y0, D.w + l + q, D.h].join(" "));
      [].forEach.call(svg.querySelectorAll(".d2k"), function (g) { var h = g.querySelector(".d2hit"), L = g.querySelector("text").getAttribute("text-anchor") === "end"; h.setAttribute("x", L ? x0 - l + 2 : x0 + D.w + 16); h.setAttribute("width", (L ? l : q) - 18); });
    }
    [].forEach.call(svg.querySelectorAll(".d2k"), function (g) { g.setAttribute("role", "button"); g.setAttribute("tabindex", "0"); });
    function pick(i) {
      cur = (i + D.P.length) % D.P.length; var p = D.P[cur]; el.classList.remove("d2lst");
      tx.innerHTML = "<h3>" + p[1] + "</h3>" + (p[2] ? "<small>" + p[2] + "</small>" : "") + "<p>" + p[3] + "</p>" + (p[4].length ? "<dl>" + p[4].map(function (r) { return "<div><dt>" + r[0] + "</dt><dd>" + r[1] + "</dd></div>"; }).join("") + "</dl>" : ""); tx.scrollTop = 0;
      el.querySelector(".d2nv span").textContent = (cur + 1) + " / " + D.P.length;
      [].forEach.call(el.querySelectorAll(".d2p"), function (g) { var on = g.getAttribute("data-k") === p[0]; g.classList.toggle("on", on); if (g.classList.contains("d2k")) g.setAttribute("aria-pressed", String(on)); });
    }
    /* «Температура» не «Реакциялар» қосылғанда панельде сол деректердің нөмірленген тізімі тұрады */
    function list(name) {
      var re = name === "Реакциялар" ? /[→⇌]/ : name === "Фракциялар" ? /[CС]₅|[CС]₁|[CС]₇|[CС]₂/ : /°C| бар$/, h = "";
      D.P.forEach(function (p, i) { p[4].forEach(function (q) { var v = re.test(q[1]) ? q[1] : re.test(q[0]) ? q[0] : ""; if (v) h += "<div><dt><span class=\"d2no\">" + (i + 1) + ". </span>" + p[1] + "</dt><dd>" + v + "</dd></div>"; }); });
      el.classList.add("d2lst"); tx.innerHTML = "<h3>" + name + "</h3><dl>" + h + "</dl>"; tx.scrollTop = 0; el.querySelector(".d2nv span").textContent = D.P.length + " бөлік";
      [].forEach.call(el.querySelectorAll(".d2p"), function (g) { g.classList.remove("on"); if (g.classList.contains("d2k")) g.setAttribute("aria-pressed", "false"); });
    }
    el.addEventListener("click", function (e) {
      var v = e.target.closest("button[data-v]"), d = e.target.closest("button[data-d]"), k = e.target.closest("[data-k]");
      if (v) { var q = +v.getAttribute("data-v"); el.setAttribute("data-v", q); el.classList.toggle("d2hot", !!(q && D.M[q - 1][2] === "t" && D.full)); [].forEach.call(el.querySelectorAll(".d2t button"), function (b) { b.setAttribute("aria-pressed", String(b === v)); }); if (q) list(D.M[q - 1][0]); else pick(cur); }
      else if (d) pick(cur + +d.getAttribute("data-d")); else if (k) pick(IX[k.getAttribute("data-k")]);
    });
    el.addEventListener("keydown", function (e) { var k = e.target.closest && e.target.closest(".d2k"); if (k && (e.key === "Enter" || e.key === " ")) { e.preventDefault(); pick(IX[k.getAttribute("data-k")]); } });
    pick(D.first ? IX[D.first] : 0); x.parentNode.insertBefore(el, x.nextSibling);
    vb(); if (mq.addEventListener) mq.addEventListener("change", vb); if (document.fonts && document.fonts.ready) document.fonts.ready.then(vb); setTimeout(vb, 1200);
    /* 3D терезесінен қимаға өтетін батырма */
    function go() { if (document.fullscreenElement) document.exitFullscreen(); el.scrollIntoView({ block: "start", behavior: matchMedia("(prefers-reduced-motion:reduce)").matches ? "auto" : "smooth" }); }
    var m = x.querySelector(".x3-modes2"); if (m && !m.querySelector(".d2go")) { var b = document.createElement("button"); b.type = "button"; b.className = "d2go"; b.textContent = "2D қима"; b.title = "Жазық қима: әр бөлігі мен түсіндірмесі"; b.onclick = go; m.appendChild(b); }
  }
  var prev = PAGES.explore;
  PAGES.explore = function (t, a) { var r = prev.apply(this, arguments); if (a) { try { mount(t, String(a).replace(/_in$/, "")); } catch (e) {} } return r; };
  window.CHB_D2MOUNT = function () { var h = /^#explore\/(\w+?)(_in)?(?:[?#/].*)?$/.exec(location.hash), x = document.querySelector(".x3"); if (h && x) { try { mount(x.closest(".main") || x.parentNode, h[1]); } catch (e) {} } };
  window.CHB_D2MOUNT();
})(0);
/* CUT2D-END */