/* CUT2D-BEGIN */
/* chembilim · 2D қима: «Домна пеші» (V292). Сызба толығымен кодпен (SVG) салынады.
   Үш қабат: Бөліктері · Температура · Реакциялар. Бөлікті не тізімдегі атауын басса — түсіндірме шығады.
   Деректер vendor/x3-domna.js мәтінімен бірдей. Беті: #explore/domna, 3D сахнаның астында. */
(function boot(n) {
  if (window.CHB_CUT2D) return;
  if (typeof PAGES === "undefined" || typeof PAGES.explore !== "function") { if ((n || 0) < 400) setTimeout(function () { boot((n || 0) + 1); }, 50); return; }
  window.CHB_CUT2D = 1;

  /* [кілт, нөмір, атауы, қысқаша, түсіндірме, [жол, мән]…] */
  var P = [
    ["load", 1, "Тиеу аппараты", "бункер және айналмалы науа", "Шихтаны пешке салады. Айналмалы науа кен мен коксты шеңбер бойымен қабат-қабат төгеді. Пеш тұйық, сондықтан газ сыртқа шықпайды.", [["Салынатыны", "темір кені, кокс, әктас"]]],
    ["gas", 2, "Газ шығатын құбыр", "колошник газы", "Пештің басынан шыққан газ осы құбырлармен шаң ұстағышқа, одан газ тазартуға барады. Құрамында жанатын CO бар, сондықтан ауа жылытқышта отын болады.", [["Құрамы", "CO, CO₂, N₂, су буы"]]],
    ["neck", 3, "Мойын", "колошник", "Пештің жоғарғы бөлігі. Шихта осы жерден түседі, газ осы жерден шығады.", [["Температура", "≈200 °C"]]],
    ["shaft", 4, "Шахта", "пештің ең ұзын бөлігі", "Төмен қарай кеңейетін конус. Шихта баяу төмен түседі, ыстық газ оған қарсы көтеріледі. Темір оксидтері осында сатылап тотықсызданады.", [["Жоғарғы бөлігі", "200–700 °C: 3Fe₂O₃ + CO → 2Fe₃O₄ + CO₂"], ["Ортасы", "≈850 °C: Fe₃O₄ + CO → 3FeO + CO₂"], ["Төменгі бөлігі", "1200 °C-қа дейін: FeO + CO → Fe + CO₂"]]],
    ["belly", 5, "Қазан", "распар", "Пештің ең кең жері. Мұнда шихта жұмсарып, балқи бастайды. Темір көміртекті сіңіреді, сондықтан таза темірден төмен температурада балқиды.", [["Реакция", "3Fe + C → Fe₃C"], ["Балқу температурасы", "таза темір 1536 °C, көміртекпен ≈1200 °C"]]],
    ["bosh", 6, "Кемершік", "заплечик", "Төмен қарай тарылатын бөлік. Балқыған шихтаның көлемі азаяды, сондықтан пеш те тарылады. Қатты күйінде тек кокс қалады, шойын мен шлак оның арасымен тамшылайды.", [["Қатты зат", "кокс"], ["Сұйық зат", "шойын мен шлак тамшылары"]]],
    ["hearth", 7, "Көрік", "горн", "Сұйық шойын мен шлак жиналатын бөлік. Шлактың тығыздығы шойыннан әлдеқайда аз, сондықтан ол үстінде қалқиды.", [["Температура", "≈1500 °C"], ["Шойын", "Fe + ≈4,5 % C, 2,5 % Si, 1,5 % Mn"], ["Шлак", "CaO + SiO₂ → CaSiO₃"]]],
    ["bottom", 8, "Пештабан", "лещадь", "Көріктің түбі. Отқа төзімді қалың кірпіштен қаланады, сұйық шойынды ұстап тұрады.", []],
    ["base", 9, "Іргетас", "бетон", "Пештің бүкіл салмағын көтеріп, жерге таратады.", []],
    ["wall", 10, "Қабырға", "болат қабық және отқа төзімді кірпіш", "Сырты болат қабық, іші отқа төзімді кірпіш. Арасындағы салқындатқыш плиталардан су ағып, қабықты қызып кетуден қорғайды.", []],
    ["bustle", 11, "Сақиналы ауа құбыры", "ыстық ауа", "Ауа жылытқыштан келген ыстық ауаны пештің айналасындағы фурмаларға таратады.", [["Ауа", "≈1200 °C"]]],
    ["tuy", 12, "Фурма", "ауа үрлейтін түтік", "Ыстық ауа пешке осы түтіктермен үрленеді. Фурма алдында кокс жанып, жылу мен CO түзіледі.", [["Температура", "2000 °C-қа дейін"], ["1-реакция", "C + O₂ → CO₂"], ["2-реакция", "CO₂ + C ⇌ 2CO"]]],
    ["slagh", 13, "Шлак шығатын тесік", "шлак леткасы", "Шойынның үстіндегі шлак деңгейінде орналасады. Қазіргі ірі пештерде шлак көбіне шойынмен бірге шығып, науада бөлінеді.", [["Қолданылуы", "цемент, жол құрылысы"]]],
    ["ironh", 14, "Шойын шығатын тесік", "летка", "Көріктің төменгі жағында. Бұрғыланып ашылады, шойын науамен ағып, миксер-вагонға құйылады. Кейін балшық массамен бітеледі.", []],
    ["col", 15, "Тірек баған", "", "Пештің жоғарғы бөлігі мен алаңдарының салмағын іргетасқа түсіреді.", []]
  ], IX = {}; P.forEach(function (p) { IX[p[0]] = p; });

  var CX = 290, TH = 26, PR = [[118, 64], [164, 64], [430, 112], [482, 112], [562, 86], [676, 86]], Y0 = 118, Y1 = 676;
  function w(y) { for (var i = 0; i < PR.length - 1; i++) if (y <= PR[i + 1][0]) { var a = PR[i], b = PR[i + 1]; return a[1] + (b[1] - a[1]) * (y - a[0]) / (b[0] - a[0]); } return 86; }
  function poly(y0, y1, d) { var Y = [y0]; PR.forEach(function (p) { if (p[0] > y0 && p[0] < y1) Y.push(p[0]); }); Y.push(y1); return Y.map(function (y, i) { return (i ? "L" : "M") + (CX - w(y) - d) + " " + y; }).join("") + Y.reverse().map(function (y) { return "L" + (CX + w(y) + d) + " " + y; }).join("") + "Z"; }
  function rnd(i) { var v = Math.sin(i * 127.1 + 3.7) * 43758.5453; return v - Math.floor(v); }

  function svg() {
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
    s += '<g class="d2tl d2tT">' + [["≈200 °C", 153], ["200–700 °C", 235], ["≈850 °C", 325], ["1200 °C-қа дейін", 412], ["балқу ≈1200 °C", 463], ["2000 °C-қа дейін", 588], ["≈1500 °C", 652]].map(function (q) { return '<text x="290" y="' + q[1] + '">' + q[0] + "</text>"; }).join("") + "</g>";
    s += '<g class="d2tl d2tR">' + [["3Fe₂O₃ + CO →", 218], ["2Fe₃O₄ + CO₂", 240], ["Fe₃O₄ + CO →", 306], ["3FeO + CO₂", 328], ["FeO + CO →", 390], ["Fe + CO₂", 412], ["3Fe + C → Fe₃C", 463], ["CO₂ + C ⇌ 2CO", 530], ["C + O₂ → CO₂", 588], ["CaO + SiO₂ → CaSiO₃", 634]].map(function (q) { return '<text x="290" y="' + q[1] + '">' + q[0] + "</text>"; }).join("") + "</g>";
    /* нөмірлер */
    var N = { load: [CX, 14], gas: [118, 40], neck: [150, 150, CX - 56, 146], shaft: [92, 300, CX - 80, 300], belly: [92, 440, CX - 104, 456], bosh: [40, 470, CX - 92, 530], hearth: [40, 592, CX - 80, 612], bottom: [70, 716, CX - 104, 722], base: [70, 802, 104, 802], wall: [92, 372, CX - 114, 372], bustle: [84, 520], tuy: [40, 552, CX - 160, 578], slagh: [56, 652], ironh: [516, 698], col: [482, 744, CX + 168, 730] };
    for (k in N) { var q = N[k]; s += '<g class="d2p d2n" data-k="' + k + '">' + (q.length > 2 ? '<path d="M' + q[0] + " " + q[1] + "L" + q[2] + " " + q[3] + '"/><circle class="d2dt" cx="' + q[2] + '" cy="' + q[3] + '" r="3.5"/>' : "") + '<circle cx="' + q[0] + '" cy="' + q[1] + '" r="14"/><text x="' + q[0] + '" y="' + (q[1] + 6) + '">' + IX[k][1] + "</text></g>"; }
    return '<svg viewBox="18 -4 574 838" role="img" aria-label="Домна пешінің қимасы: мойын, шахта, қазан, кемершік, көрік, пештабан, іргетас">' + s + "</svg>";
  }

  var CSS = ".d2c{margin:26px 0 10px;scroll-margin-top:76px}.d2i{scroll-margin:80px 0}.d2c h2{font-size:1.35rem;margin:0 0 4px}.d2c>p{margin:0 0 12px;color:var(--ink2)}.d2g{display:grid;grid-template-columns:minmax(0,1.05fr) minmax(0,1fr);gap:22px;align-items:start}.d2f{border:1px solid var(--line);border-radius:12px;background:var(--surface);padding:10px}.d2f svg{display:block;width:100%;max-height:820px;height:auto}" +
    ".d2t{display:flex;gap:6px;margin:0 0 12px;flex-wrap:wrap}.d2t button,.d2l button{font:inherit;color:var(--ink);background:var(--surface);border:1px solid var(--line);border-radius:8px;cursor:pointer;min-height:44px;padding:8px 14px}.d2t button[aria-pressed=true]{background:var(--ink);color:var(--surface);border-color:var(--ink)}.d2c button:focus-visible{outline:2px solid var(--pa,#0F766E);outline-offset:2px}" +
    ".d2i{border:1px solid var(--line);border-radius:12px;background:var(--surface);padding:16px 18px;min-height:228px}.d2i h3{margin:0;font-size:1.25rem}.d2i small{color:var(--ink2);font-size:.95rem}.d2i p{margin:8px 0 0;line-height:1.55}.d2i dl{margin:12px 0 0;display:grid;gap:8px}.d2i dl div{border-top:1px solid var(--line);padding-top:8px}.d2i dt{color:var(--ink2);font-size:.9rem}.d2i dd{margin:2px 0 0;font-weight:600}" +
    ".d2l{list-style:none;margin:12px 0 0;padding:0;display:grid;grid-template-columns:1fr 1fr;gap:6px}.d2l button{width:100%;text-align:left;display:flex;gap:10px;align-items:center;padding:6px 10px;line-height:1.25}.d2l i{font-style:normal;font-weight:700;flex:0 0 26px;height:26px;border-radius:50%;display:grid;place-items:center;border:1.5px solid currentColor;font-size:.82rem}.d2l button[aria-pressed=true]{border-color:var(--ink);box-shadow:inset 0 0 0 1px var(--ink)}" +
    ".d2c svg text{font-family:var(--f-read,inherit)}.d2o{stroke:#2b3238;stroke-width:1.6}.d2p{cursor:pointer}.d2z path{fill:#fff;fill-opacity:0}.d2z:hover path{fill-opacity:.12}.d2zl{stroke:#fff;stroke-width:1.5;stroke-dasharray:6 5;opacity:.75}.d2nm text,.d2tl text{font-size:21px;font-weight:700;text-anchor:middle;fill:#fff;paint-order:stroke;stroke:#1c1512;stroke-width:5px;stroke-linejoin:round;pointer-events:none}.d2tl text{font-size:17px}.d2in{font-size:15px;font-weight:700;text-anchor:middle;fill:#2a1206;pointer-events:none}" +
    ".d2n path{stroke:var(--ink);stroke-width:1.6;fill:none}.d2n circle{fill:var(--surface);stroke:var(--ink);stroke-width:1.8}.d2n .d2dt{fill:var(--ink)}.d2n text{font-size:16px;font-weight:700;text-anchor:middle;fill:var(--ink)}.d2dm path{stroke:var(--ink2);stroke-width:1.4;fill:none}.d2dm text{font-size:17px;fill:var(--ink2);text-anchor:middle}" +
    ".d2c .on.d2z path{fill:#ffe27a;fill-opacity:.34;stroke:#ffe27a;stroke-width:3}.d2c .on:not(.d2z):not(.d2n) .d2o{stroke:#e0a100;stroke-width:4}.d2c .on.d2n circle:not(.d2dt){fill:var(--ink)}.d2c .on.d2n text{fill:var(--surface)}" +
    ".d2heat,.d2tl{display:none}.d2c[data-v=t] .d2heat{display:block;opacity:.88}.d2c[data-v=t] .d2tT,.d2c[data-v=r] .d2tR{display:block}.d2c[data-v=t] .d2nm,.d2c[data-v=r] .d2nm,.d2c[data-v=t] .d2in,.d2c[data-v=r] .d2in{display:none}" +
    "@media (prefers-reduced-motion:no-preference){.d2ch{animation:d2ch 9s linear infinite}.d2dr{animation:d2dr 2.4s linear infinite}.d2fl{animation:d2fl .9s ease-in-out infinite alternate}.d2ga{animation:d2ga 2.2s ease-out infinite}.d2ar{animation:d2ar 1.6s ease-in-out infinite}}html.look-calm .d2c *{animation:none!important}@keyframes d2ch{to{transform:translateY(68px)}}@keyframes d2dr{from{transform:translateY(-10px);opacity:1}to{transform:translateY(116px);opacity:.7}}@keyframes d2fl{from{opacity:.72}to{opacity:1}}@keyframes d2ga{from{transform:none;opacity:0}40%{opacity:1}to{transform:translate(var(--dx),-46px);opacity:0}}@keyframes d2ar{50%{transform:translateX(-8px)}}" +
    "@media (max-width:820px){.d2g{grid-template-columns:minmax(0,1fr);gap:12px}.d2f{padding:4px}.d2i{min-height:0;padding:14px}.d2l button{font-size:.92rem;padding:6px 8px;gap:8px}.d2side{display:flex;flex-direction:column}}";

  function mount(t) {
    var x = t.querySelector(".x3"); if (!x || t.querySelector(".d2c")) return;
    if (!document.getElementById("d2css")) { var st = document.createElement("style"); st.id = "d2css"; st.textContent = CSS; document.head.appendChild(st); }
    var el = document.createElement("section"); el.className = "d2c"; el.id = "d2c"; el.setAttribute("data-v", "p"); el.setAttribute("aria-label", "Домна пешінің 2D қимасы");
    el.innerHTML = "<h2>Домна пешінің қимасы</h2><p>Сызбадағы бөлікті не тізімдегі атауын басыңыз.</p><div class=\"d2t\" role=\"group\" aria-label=\"Сызбада не көрсетілсін\">" + [["p", "Бөліктері"], ["t", "Температура"], ["r", "Реакциялар"]].map(function (v) { return '<button type="button" data-v="' + v[0] + '" aria-pressed="' + (v[0] === "p") + '">' + v[1] + "</button>"; }).join("") +
      '</div><div class="d2g"><div class="d2f">' + svg() + '</div><div class="d2side"><div class="d2i" aria-live="polite"></div><ol class="d2l">' + P.map(function (p) { return '<li><button type="button" data-k="' + p[0] + '"><i>' + p[1] + "</i>" + p[2] + "</button></li>"; }).join("") + "</ol></div></div>";
    function pick(k) {
      var p = IX[k]; if (!p) return;
      el.querySelector(".d2i").innerHTML = "<h3>" + p[2] + "</h3>" + (p[3] ? "<small>" + p[3] + "</small>" : "") + "<p>" + p[4] + "</p>" + (p[5].length ? "<dl>" + p[5].map(function (r) { return "<div><dt>" + r[0] + "</dt><dd>" + r[1] + "</dd></div>"; }).join("") + "</dl>" : "");
      [].forEach.call(el.querySelectorAll(".d2p"), function (g) { g.classList.toggle("on", g.getAttribute("data-k") === k); });
      [].forEach.call(el.querySelectorAll(".d2l button"), function (b) { b.setAttribute("aria-pressed", String(b.getAttribute("data-k") === k)); });
    }
    el.addEventListener("click", function (e) {
      var v = e.target.closest("[data-v]"), k = e.target.closest("[data-k]");
      if (v && v !== el) { el.setAttribute("data-v", v.getAttribute("data-v")); [].forEach.call(el.querySelectorAll(".d2t button"), function (b) { b.setAttribute("aria-pressed", String(b === v)); }); return; }
      if (k) { pick(k.getAttribute("data-k")); if (k.closest(".d2l") && innerWidth <= 820) el.querySelector(".d2i").scrollIntoView({ block: "nearest" }); }
    });
    pick("shaft"); x.parentNode.insertBefore(el, x.nextSibling);
    /* 3D терезесінен қимаға өтетін батырма */
    var m = x.querySelector(".x3-modes2"); if (m && !m.querySelector(".d2go")) { var b = document.createElement("button"); b.type = "button"; b.className = "d2go"; b.textContent = "2D қима"; b.title = "Пештің жазық қимасы: әр бөлігі мен түсіндірмесі"; b.onclick = function () { if (document.fullscreenElement) document.exitFullscreen(); el.scrollIntoView({ block: "start", behavior: matchMedia("(prefers-reduced-motion:reduce)").matches ? "auto" : "smooth" }); }; m.appendChild(b); }
  }
  var prev = PAGES.explore;
  PAGES.explore = function (t, a) { var r = prev.apply(this, arguments); if (a === "domna" || a === "domna_in") { try { mount(t); } catch (e) {} } return r; };
  if (/^#explore\/domna/.test(location.hash) && document.querySelector(".x3")) { try { mount(document.querySelector(".x3").closest(".main") || document.querySelector(".x3").parentNode); } catch (e) {} }
})(0);
/* CUT2D-END */