/* WHY-BEGIN */
/* chembilim · V268: «Тұрмыс химиясы» → «Неге?» — алты тірі көрініс (cine.js). Схемалар масштабсыз. */
(function boot(n) {
  if (window.CHB_WHY) return;
  if (!window.CHB_CINE || typeof PAGES === "undefined" || !PAGES.everyday || !/flame|fw/.test(PAGES.everyday.toString())) { if ((n || 0) < 400) setTimeout(function () { boot((n || 0) + 1); }, 50); return; }
  window.CHB_WHY = 1;
  var K = CHB_CINE, C = K.C, seg = K.seg, mix = K.mix, cl = K.cl, sm = K.sm, txt = K.txt, tag = K.tag, ball = K.ball, TAU = Math.PI * 2;
  function W(a) { return "rgba(" + C.wt + "," + a + ")"; }
  function R(i, k) { var x = Math.sin(i * 127.1 + (k || 0) * 311.7) * 43758.5; return x - Math.floor(x); }
  function bub(c, x, y, r) { c.beginPath(); c.arc(x, y, r, 0, TAU); c.fillStyle = "rgba(255,255,255,.35)"; c.fill(); c.strokeStyle = "rgba(255,255,255,.9)"; c.lineWidth = 1.6; c.stroke(); }
  function rgb(a, b, k) { return "rgb(" + a.map(function (v, i) { return Math.round(mix(v, b[i], k)); }).join(",") + ")"; }
  function curve(c, p) { c.beginPath(); p.forEach(function (q, i) { if (!i) c.moveTo(q[0], q[1]); else if (q.length > 2) c.quadraticCurveTo(q[0], q[1], q[2], q[3]); else c.lineTo(q[0], q[1]); }); }
  /* бас пен құйрық: (x,y) — бас ортасы, a — құйрық бағыты */
  function soap(c, x, y, a, k, t) { k = k || 1; c.strokeStyle = "#d9822b"; c.lineWidth = 4.5 * k; c.lineCap = "round"; c.beginPath(); for (var i = 0; i < 8; i++) { var d = (8 + i * 5.4) * k, o = Math.sin(i * 1.9 + t * 3) * 3 * k, px = x + Math.cos(a) * d - Math.sin(a) * o, py = y + Math.sin(a) * d + Math.cos(a) * o; c[i ? "lineTo" : "moveTo"](px, py); } c.stroke(); c.lineCap = "butt"; ball(c, "bl", x, y, 9.5 * k); }

  var L = [
    { id: "soap", h: "Сабын майды қалай кетіреді?", aria: "Сабын молекулаларының құйрығы майға кіріп, май тамшысын матадан ажыратады",
      ps: [["Екі шеті екі түрлі", "Сабын молекуласының басы суды, ал ұзын құйрығы майды «жақсы көреді»."], ["Құйрықтар майға кіреді", "Бастары су жақта қалады. Осылай май тамшысы жан-жағынан қоршалады."], ["Май матадан ажырайды", "Қоршалған тамшы (мицелла) суда жүзіп, шайған сумен бірге кетеді."]],
      eq: "C₁₇H₃₅COONa — кәдімгі сабынның негізгі бөлігі", tip: "Бұл — химиялық реакция емес: май өзгермейді, тек суға оралып кетеді.",
      draw: function (c, S) {
        var t = S.t % 16, cx = S.W / 2, i, N = 24, b = seg(t, 3.2, 6.4), u = seg(t, 7.4, 9.6), out = seg(t, 11.4, 14.6), fy = 400, dx = cx + out * (S.W * .5 + 130), dy = mix(fy - 6, 214, u) + Math.sin(S.t * 1.4) * 5 * u, r = 56;
        c.fillStyle = W(.2); c.fillRect(0, -S.H, S.W, S.H + fy);
        c.fillStyle = C.gl; c.globalAlpha = .4; c.fillRect(0, fy, S.W, S.H); c.globalAlpha = 1; c.strokeStyle = C.sf; c.lineWidth = 7; for (i = 0; i < S.W / 26 + 1; i++) { c.beginPath(); c.moveTo(i * 26, fy + 10); c.quadraticCurveTo(i * 26 + 13, fy + (i % 2 ? 34 : 18), i * 26 + 26, fy + 10); c.moveTo(i * 26, fy + 38); c.quadraticCurveTo(i * 26 + 13, fy + (i % 2 ? 46 : 62), i * 26 + 26, fy + 38); c.stroke(); }
        c.save(); if (u < .02) { c.beginPath(); c.rect(0, -S.H, S.W, S.H + fy + 8); c.clip(); }
        var g = c.createRadialGradient(dx - 18, dy - 22, 6, dx, dy, r); g.addColorStop(0, "#ffe08a"); g.addColorStop(.7, "#dca52c"); g.addColorStop(1, "#a87312"); c.fillStyle = g; c.beginPath(); c.ellipse(dx, dy, mix(r * 1.35, r, u), mix(r * .9, r, u), 0, 0, TAU); c.fill(); c.restore();
        for (i = 0; i < N; i++) { var a0 = Math.PI + (i + .5) / N * Math.PI, a1 = Math.PI * .5 + (i + .5) / N * TAU, a = mix(a0, a1, u), rx = mix(r * 1.35, r, u) + 12, ry = mix(r * .9, r, u) + 12, tx = dx + Math.cos(a) * rx, ty = dy + Math.sin(a) * ry, fx = R(i) * S.W, yy = 40 + R(i, 2) * 270 + Math.sin(S.t + i) * 12, kk = sm(cl(b * 1.7 - R(i, 5) * .7)); if (i % 3 === 0 && t < 3.4) yy = Math.max(yy, 190); var px = mix(fx, tx, kk), py = mix(yy, ty, kk), ad = R(i, 3) * TAU + S.t * .3, ta = Math.atan2(dy - py, dx - px); ad = ad + Math.atan2(Math.sin(ta - ad), Math.cos(ta - ad)) * kk; soap(c, px, py, ad, 1, S.t + i); }
        var m = 1 - seg(t, 2.6, 3.4); if (m > .01) { c.globalAlpha = m; c.fillStyle = C.sf; K.rr(c, cx - 170, 64, 340, 112, 8); c.fill(); soap(c, cx - 90, 104, 0, 3.1, 0); txt(c, "суды сүйеді", cx - 92, 160, 16, C.ink, "center"); txt(c, "майды сүйеді", cx + 62, 160, 16, C.hot); c.globalAlpha = 1; }
        if (t > 3.2 && t < 7) tag(c, "май", dx, dy - 12, 20); if (u > .9 && out < .05) tag(c, "мицелла", dx, dy + 8, 20); if (out > .8) tag(c, "мата таза", cx, fy - 30, 20, C.pa);
        S.say(t < 3.2 ? 0 : t < 7.4 ? 1 : 2);
      } },
    { id: "dough", h: "Қамыр неге көтеріледі?", aria: "Ашытқы қантты ыдыратып, көмірқышқыл газының көпіршіктері қамырды көтереді",
      ps: [["Ашытқы қантпен қоректенеді", "Ол — тірі саңырауқұлақ. Қантты этанол мен көмірқышқыл газына ыдыратады."], ["Газ қамалып қалады", "Қамырдың созылғыш торы көпіршіктерді жібермейді, қамыр қампиып өседі."], ["Пеште қатады", "Ыстықтан көпіршіктер ұлғаяды, этанол ұшып кетеді, қамыр қатып, нан болады."]],
      eq: "C₆H₁₂O₆ → 2C₂H₅OH + 2CO₂↑", tip: "Сондықтан нанның ішінде тесік-тесік қуыстар қалады.",
      draw: function (c, S) {
        var t = S.t % 17, cx = S.W / 2, g = seg(t, 2.5, 9.5), ov = seg(t, 10.6, 13.6), i, by = 440, w = 150, top = mix(370, 262, g) - ov * 14;
        if (ov > 0) { var q = c.createRadialGradient(cx, 480, 20, cx, 400, 330); q.addColorStop(0, "rgba(240,120,40," + .42 * ov + ")"); q.addColorStop(1, "rgba(240,120,40,0)"); c.fillStyle = q; c.fillRect(0, -S.H, S.W, S.H * 3); }
        c.beginPath(); c.moveTo(cx - w + 22, by - 8); c.quadraticCurveTo(cx - w - 8, 390, cx - w + 4, mix(392, 350, g)); c.bezierCurveTo(cx - w + 10, top - 6, cx - 70, top, cx, top); c.bezierCurveTo(cx + 70, top, cx + w - 10, top - 6, cx + w - 4, mix(392, 350, g)); c.quadraticCurveTo(cx + w + 8, 390, cx + w - 22, by - 8); c.closePath(); var f = c.createLinearGradient(0, top, 0, by); f.addColorStop(0, rgb([250, 240, 215], [196, 120, 48], ov)); f.addColorStop(.35, rgb([244, 229, 196], [226, 168, 92], ov)); f.addColorStop(1, rgb([232, 212, 172], [214, 150, 76], ov)); c.fillStyle = f; c.fill();
        c.save(); c.clip(); for (i = 0; i < 46; i++) { var gr = sm(cl(g * 1.5 - R(i) * .6)), x = cx + (R(i, 1) - .5) * 270, y = mix(by - 18 - R(i, 2) * 40, by - 22 - R(i, 2) * (by - top - 46), g), rr = (4 + R(i, 3) * 11) * gr * (1 + ov * .25); if (rr > 1) { c.beginPath(); c.ellipse(x, y, rr, rr * .86, 0, 0, TAU); c.fillStyle = rgb([255, 251, 238], [250, 226, 178], ov); c.fill(); c.strokeStyle = "rgba(150,110,50,.4)"; c.lineWidth = 1.5; c.stroke(); } } c.restore();
        c.strokeStyle = C.gl; c.lineWidth = 6; curve(c, [[cx - w - 18, 372], [cx - w - 6, by + 6, cx - 84, by + 8], [cx + 84, by + 8], [cx + w + 6, by + 6, cx + w + 18, 372]]); c.stroke();
        /* лупа */ var lx = cx, ly = 124, lr = 106, al = 1 - ov; if (al > .01) { c.globalAlpha = al; c.strokeStyle = C.gl; c.lineWidth = 2; c.beginPath(); c.moveTo(lx - 60, ly + 87); c.lineTo(cx - 12, top + 34); c.moveTo(lx + 60, ly + 87); c.lineTo(cx + 12, top + 34); c.stroke(); c.save(); c.beginPath(); c.arc(lx, ly, lr, 0, TAU); c.fillStyle = C.sf; c.fill(); c.clip();
          c.fillStyle = "#d8c28c"; c.strokeStyle = "#9b7c35"; c.lineWidth = 3; c.beginPath(); c.ellipse(lx, ly, 44, 33, .2, 0, TAU); c.fill(); c.stroke(); c.beginPath(); c.arc(lx + 46, ly - 22, 15, 0, TAU); c.fill(); c.stroke(); c.fillStyle = "#a98a43"; c.beginPath(); c.arc(lx - 10, ly + 3, 11, 0, TAU); c.fill();
          for (i = 0; i < 4; i++) { var e = (S.t * .3 + i / 4) % 1, hx = lx - 116 + e * 92, hy = ly - 46 + i * 30; c.globalAlpha = al * (1 - seg(e, .75, 1)); c.fillStyle = "#f5f0e4"; c.strokeStyle = C.hot; c.lineWidth = 3; c.beginPath(); for (var j = 0; j < 6; j++)c[j ? "lineTo" : "moveTo"](hx + Math.cos(j * TAU / 6) * 11, hy + Math.sin(j * TAU / 6) * 11); c.closePath(); c.fill(); c.stroke(); }
          for (i = 0; i < 5; i++) { e = (S.t * .33 + i / 5) % 1; c.globalAlpha = al * seg(e, 0, .2); K.co2(c, lx + 42 + e * 76, ly + 40 - i * 20 + Math.sin(S.t * 2 + i) * 5, 7.5, i + S.t * .6); } c.restore(); c.globalAlpha = al; c.strokeStyle = C.gl; c.lineWidth = 6; c.beginPath(); c.arc(lx, ly, lr, 0, TAU); c.stroke(); tag(c, "қант", lx - 112, ly - 74, 18); tag(c, "CO₂", lx + 112, ly + 84, 18, C.hot); txt(c, "ашытқы", lx, ly + 62, 17); c.globalAlpha = 1; }
        S.say(t < 4 ? 0 : t < 10.4 ? 1 : 2);
      } },
    { id: "rust", h: "Темір неге тоттанады?", aria: "Су тамшысының астында темір еріп, электрондар жиекке жүреді, жиекте тот түзіледі",
      ps: [["Тамшының ортасында темір ериді", "Темір атомы екі электронын тастап, ионға айналады: Fe → Fe²⁺ + 2e⁻."], ["Электрондар металл бойымен жүреді", "Олар оттек көп жерге, тамшының жиегіне қарай ағады."], ["Жиекте оттек электронды алады", "O₂ + 2H₂O + 4e⁻ → 4OH⁻. Бұл — тамшының ішіндегі кішкентай гальвани элементі."], ["Тот түзіледі", "Fe²⁺ мен OH⁻ кездесіп, оттекпен әрі қарай тотығады. Тот кеуек, темірді қорғамайды."]],
      eq: "4Fe + 3O₂ + 2nH₂O → 2(Fe₂O₃·nH₂O)", tip: "Бояу, май немесе мырыш қабаты оттек пен суды темірге жеткізбейді.",
      draw: function (c, S) {
        var t = S.t % 18, cx = S.W / 2, fy = 330, w = Math.min(S.W * .42, 250), h = 170, i, e, st = t < 4 ? 0 : t < 8 ? 1 : t < 12 ? 2 : 3, rs = seg(t, 9, 16);
        var g = c.createLinearGradient(0, fy, 0, 480); g.addColorStop(0, "#c3ccd3"); g.addColorStop(1, "#7f8b95"); c.fillStyle = g; c.fillRect(0, fy, S.W, S.H);
        c.beginPath(); c.moveTo(cx - w, fy); c.bezierCurveTo(cx - w * .95, fy - h * .75, cx - w * .5, fy - h, cx, fy - h); c.bezierCurveTo(cx + w * .5, fy - h, cx + w * .95, fy - h * .75, cx + w, fy); c.closePath(); c.fillStyle = W(.34); c.fill(); c.strokeStyle = W(.9); c.lineWidth = 3; c.stroke();
        c.fillStyle = C.st; c.beginPath(); c.ellipse(cx, fy, 64, 10 + 16 * cl(S.t / 12), 0, 0, Math.PI); c.fill();
        for (i = 0; i < 64; i++) { var o = sm(cl(rs * 2 - R(i) * 1.1)), s = i % 2 ? 1 : -1; if (o > 0) { c.fillStyle = i % 3 ? "#a5481a" : "#d9813f"; c.beginPath(); c.arc(cx + s * (w - 8 - R(i, 1) * 74), fy - 3 - R(i, 2) * 26 * (1 - R(i, 1) * .6), (4 + R(i, 3) * 8) * o, 0, TAU); c.fill(); } }
        if (st >= 0) for (i = 0; i < 4; i++) { e = (S.t * .2 + i / 4) % 1; var sd = i % 2 ? 1 : -1; c.globalAlpha = Math.min(1, e * 6, (1 - e) * 5); var fx = cx + sd * (14 + e * (w - 80)), yy = fy - 14 - Math.sin(e * Math.PI) * 88; ball(c, "Fe", fx, yy, 16); txt(c, "Fe²⁺", fx, yy + 5, 12.5, "#2a1406", "center", 700); } c.globalAlpha = 1;
        if (st >= 1) for (i = 0; i < 8; i++) { e = (S.t * .32 + i / 8) % 1; sd = i % 2 ? 1 : -1; c.globalAlpha = Math.min(1, e * 6, (1 - e) * 6); fx = cx + sd * (30 + e * (w - 52)); yy = fy + 40 + Math.sin(e * Math.PI) * 26; c.fillStyle = "#1b5fa8"; c.beginPath(); c.arc(fx, yy, 12, 0, TAU); c.fill(); txt(c, "e⁻", fx, yy + 5, 14, "#fff", "center", 700); } c.globalAlpha = 1;
        if (st >= 2) for (i = 0; i < 4; i++) { e = (S.t * .28 + i / 4) % 1; sd = i % 2 ? 1 : -1; c.globalAlpha = Math.min(1, e * 5, (1 - e) * 5); K.two(c, "O", cx + sd * mix(w + 6, w - 34, e) * (S.W < 480 ? .97 : 1), mix(fy - 190, fy - 34, e), 11, .5); } c.globalAlpha = 1;
        txt(c, "су тамшысы", cx, fy - h - 16, 18, C.ink2); txt(c, "темір", cx, 458, 20, "#26313a"); if (st >= 2) { tag(c, "O₂", cx - w + 14, fy - 200, 18, C.hot); tag(c, "O₂", cx + w - 14, fy - 200, 18, C.hot); } if (st === 3) tag(c, "тот", cx + w - 44, fy - 48, 19, C.hot);
        S.say(st);
      } },
    { id: "scale", h: "Шәйнекте қақ қайдан шығады?", still: 6, aria: "Кермек суды қайнатқанда шәйнек түбіне кальций карбонаты шөгеді, сірке оны ерітеді",
      ps: [["Қыздырамыз", "Кермек суда көзге көрінбейтін кальций мен гидрокарбонат иондары бар."], ["Қақ тұрады", "Қайнағанда гидрокарбонат ыдырайды. Ерімейтін CaCO₃ түбіне шөгеді, CO₂ ұшып кетеді."], ["Сірке құямыз", "Қышқыл карбонатпен әрекеттеседі: қақ көпіршіп ериді, шәйнек тазарады."]],
      ctl: '<div class="cn-ctl"><button type="button" data-w="0">Қайта қайнату</button><button type="button" data-w="1">Сірке құю</button></div>',
      eq: "Ca(HCO₃)₂ → CaCO₃↓ + CO₂↑ + H₂O<br>CaCO₃ + 2CH₃COOH → (CH₃COO)₂Ca + CO₂↑ + H₂O", tip: "Тазалаған соң шәйнекті сумен жақсылап шайып, суын төгіңіз.",
      init: function (S, sec) { sec.querySelectorAll("[data-w]").forEach(function (b) { b.onclick = function () { S.t = b.dataset.w === "1" ? 10.2 : 0; S.go(); }; }); },
      draw: function (c, S) {
        var t = S.t % 18, cx = S.W / 2, i, e, w = 138, y0 = 132, y1 = 392, boil = seg(t, 1.5, 4) * (1 - seg(t, 9.6, 10.4)), grow = seg(t, 3, 9.2), ac = seg(t, 10.6, 16.2), q = grow * (1 - ac), pour = t > 10 && t < 12.6;
        curve(c, [[cx - w + 14, y0], [cx - w - 18, y1 - 20, cx - w + 22, y1], [cx + w - 22, y1], [cx + w + 18, y1 - 20, cx + w - 14, y0]]); c.closePath(); c.save(); c.clip(); c.fillStyle = W(.32); c.fillRect(0, y0 + 44, S.W, 400); c.fillStyle = "rgba(225,190,90," + .16 * ac + ")"; c.fillRect(0, y0 + 44, S.W, 400);
        for (i = 0; i < 60; i++) { var h = q * (14 + R(i) * 15); if (h > .5) { c.fillStyle = i % 2 ? "#f4f1e8" : "#dcd6c6"; c.beginPath(); c.ellipse(cx - w + i * (2 * w) / 59, y1 - h * .35, 11, h, 0, 0, TAU); c.fill(); } }
        for (i = 0; i < 26; i++) { e = (S.t * (.35 + R(i) * .3) + R(i, 1)) % 1; var a = i < 13 ? boil : Math.sin(Math.PI * cl((t - 10.8) / 5.6)); if (a > .05) { c.globalAlpha = a; bub(c, cx + (R(i, 2) - .5) * 2 * (w - 20) + Math.sin(S.t * 4 + i) * 4, mix(y1 - 14, y0 + 50, e), (4 + R(i, 3) * 7) * (.6 + e * .6)); } } c.globalAlpha = 1;
        for (i = 0; i < 8; i++) { var dn = sm(cl(grow * 1.6 - R(i, 4) * .6)), x = cx + (R(i, 5) - .5) * 190 + Math.sin(S.t * .9 + i) * 14, y = mix(y0 + 80 + R(i, 6) * 110 + Math.cos(S.t * .8 + i) * 10, y1 - 10, dn); c.globalAlpha = Math.max(1 - seg(dn, .85, 1), ac > .5 ? (ac - .5) * 2 : 0); if (ac > .5) y = y0 + 80 + R(i, 6) * 130; ball(c, "Ca", x, y, 15); txt(c, "Ca²⁺", x, y + 4.5, 12, "#06281d", "center", 700); } c.globalAlpha = 1; c.restore();
        c.strokeStyle = C.gl; c.lineWidth = 8; curve(c, [[cx - w + 14, y0], [cx - w - 18, y1 - 20, cx - w + 22, y1 + 3], [cx + w - 22, y1 + 3], [cx + w + 18, y1 - 20, cx + w - 14, y0]]); c.stroke(); c.beginPath(); c.moveTo(cx + w - 6, 210); c.quadraticCurveTo(cx + w + 34, 200, cx + w + 42, 150); c.moveTo(cx - w - 2, 180); c.bezierCurveTo(cx - w - 56, 180, cx - w - 56, 320, cx - w - 8, 320); c.stroke();
        if (boil > .05) { c.globalAlpha = boil; for (i = -2; i < 3; i++) K.flame(c, cx + i * 44, 448, 38, S.t); for (i = 0; i < 3; i++) { e = (S.t * .35 + i / 3) % 1; c.globalAlpha = boil * Math.sin(e * Math.PI) * .7; c.strokeStyle = C.gl; c.lineWidth = 5; c.lineCap = "round"; c.beginPath(); c.moveTo(cx - 50 + i * 50, y0 - 6 - e * 50); c.quadraticCurveTo(cx - 34 + i * 50, y0 - 24 - e * 50, cx - 50 + i * 50, y0 - 40 - e * 50); c.stroke(); c.lineCap = "butt"; } c.globalAlpha = 1; }
        if (pour) { c.globalAlpha = Math.min(1, (t - 10) * 3, (12.6 - t) * 3); c.save(); c.translate(cx - 60, 52); c.rotate(.95); c.fillStyle = "#c9a13a"; K.rr(c, -56, -19, 74, 38, 8); c.fill(); c.fillRect(16, -9, 26, 18); c.fillStyle = "#8a5a1c"; c.fillRect(38, -10, 8, 20); c.restore(); c.strokeStyle = "rgba(225,180,70,.85)"; c.lineWidth = 7; c.beginPath(); c.moveTo(cx - 34, 92); c.quadraticCurveTo(cx - 24, 120, cx - 24, y0 + 48); c.stroke(); c.globalAlpha = 1; }
        if (q > .6) tag(c, "қақ: CaCO₃", cx, y1 - 42, 18, C.hot); if (ac > .95) tag(c, "таза", cx, y1 - 30, 19, C.pa); if (t < 2.4) txt(c, "кермек су", cx, y0 - 26, 18, C.ink2);
        S.say(t < 3.6 ? 0 : t < 10 ? 1 : 2);
      } },
    { id: "apple", h: "Кесілген алма неге қараяды?", still: 11, aria: "Екі жарты алма: біреуі ауада қараяды, лимон шырыны тамызылғаны ашық қалады",
      ps: [["Кестік", "Пышақ жасушаларды жарады. Ішіндегі фенолдар ферментпен және ауадағы оттекпен кездеседі."], ["Сол жағы қарайды", "Фермент фенолдардың тотығуын жылдамдатады, қоңыр пигмент түзіледі."], ["Оң жағы ашық күйінде", "Лимонның қышқылы ферментті баяулатады, ал C витамині оттекпен бірінші өзі әрекеттеседі."]],
      eq: "фенолдар + O₂ → хинондар → қоңыр пигмент", tip: "Фермент — полифенолоксидаза. Қараған алманы жеуге болады, бірақ дәмі өзгереді.",
      draw: function (c, S) {
        var t = S.t % 16, b = seg(t, 4, 13), d = Math.min(S.W * .25, 175), r = Math.min(88, d - 6), y = 262, cut = seg(t, .3, 1.3), drop = t > 1.6 && t < 4;
        [-1, 1].forEach(function (s) {
          var x = S.W / 2 + s * d, k = s < 0 ? b : b * .07, sh = function (q) { c.beginPath(); c.moveTo(x, y - r * .74 * q); c.bezierCurveTo(x + r * .35 * q, y - r * 1.12 * q, x + r * 1.12 * q, y - r * .8 * q, x + r * q, y); c.bezierCurveTo(x + r * .92 * q, y + r * .78 * q, x + r * .4 * q, y + r * 1.08 * q, x, y + r * .88 * q); c.bezierCurveTo(x - r * .4 * q, y + r * 1.08 * q, x - r * .92 * q, y + r * .78 * q, x - r * q, y); c.bezierCurveTo(x - r * 1.12 * q, y - r * .8 * q, x - r * .35 * q, y - r * 1.12 * q, x, y - r * .74 * q); };
          sh(1); c.fillStyle = "#b8322b"; c.fill(); sh(.92); var g = c.createRadialGradient(x, y, 8, x, y, r); g.addColorStop(0, rgb([255, 249, 224], [166, 110, 54], k)); g.addColorStop(.75, rgb([252, 240, 200], [190, 136, 74], k)); g.addColorStop(1, rgb([240, 232, 178], [150, 96, 44], k)); c.fillStyle = g; c.globalAlpha = cut; c.fill(); c.globalAlpha = 1;
          if (cut > .4) { c.save(); sh(.9); c.clip(); for (var i = 0; i < 40; i++) { var o = sm(cl(k * 1.8 - R(i, s + 2))); if (o > 0) { c.globalAlpha = o * .35; c.fillStyle = "#7a4a1e"; c.beginPath(); c.arc(x + (R(i, 7) - .5) * r * 1.8, y + (R(i, 8) - .5) * r * 1.8, 5 + R(i, 9) * 12, 0, TAU); c.fill(); } } c.globalAlpha = 1; c.restore(); c.strokeStyle = "rgba(150,120,60,.55)"; c.lineWidth = 3; c.beginPath(); c.ellipse(x, y + 4, r * .24, r * .36, 0, 0, TAU); c.stroke(); c.fillStyle = "#5a3214"; [-1, 1].forEach(function (z) { c.beginPath(); c.ellipse(x + z * r * .1, y + 4, 5, 11, z * .25, 0, TAU); c.fill(); }); }
          c.strokeStyle = "#6b4420"; c.lineWidth = 6; c.beginPath(); c.moveTo(x, y - r * .72); c.quadraticCurveTo(x + 4, y - r * 1.05, x + 14, y - r * 1.22); c.stroke();
          for (i = 0; i < 4; i++) { var e = (S.t * .25 + i / 4 + (s > 0 ? .12 : 0)) % 1; c.globalAlpha = Math.min(1, e * 5, (1 - e) * 5) * (t > 3.4 ? 1 : 0); K.two(c, "O", x + (i - 1.5) * r * .42, mix(y - r - 74, s < 0 ? y - r * .5 : y - r * .84, e), 8.5, i); } c.globalAlpha = 1;
          txt(c, s < 0 ? "ештеңе жақпадық" : "лимон тамыздық", x, y + r + 50, S.W < 460 ? 16 : 19, C.ink);
        });
        var lx = S.W / 2 + d; if (drop) { c.globalAlpha = Math.min(1, (t - 1.6) * 4, (4 - t) * 4); c.fillStyle = "#f2d23c"; c.strokeStyle = "#c9a51a"; c.lineWidth = 3; c.beginPath(); c.ellipse(lx, 96, 42, 30, .3, 0, TAU); c.fill(); c.stroke(); for (var j = 0; j < 4; j++) { e = (S.t * .9 + j / 4) % 1; c.fillStyle = "rgba(240,205,60,.95)"; c.beginPath(); c.arc(lx - 12 + j * 8, mix(124, y - r * .5, e * e), 6, 0, TAU); c.fill(); } c.globalAlpha = 1; }
        if (cut < 1) { c.strokeStyle = C.gl; c.lineWidth = 6; c.beginPath(); c.moveTo(0, y - 10); c.lineTo(S.W * cut, y - 10); c.stroke(); }
        txt(c, "ауадағы O₂", 16, 40, 18, C.hot, "left"); S.say(t < 4 ? 0 : t < 9 ? 1 : 2);
      } },
    { id: "ice", h: "Тұз мұзды суықта қалай ерітеді?", still: 9, aria: "Бірдей температурада тұз себілген мұз ериді, тұзсыз мұз қатты күйінде қалады",
      ps: [["Өте суық", "−21 °C-тан төменде тұз да көмектеспейді: екі мұз да қатты."], ["Тұзды мұз еріп жатыр", "Na⁺ мен Cl⁻ иондары су молекулаларының қайтадан мұз торына жиналуына кедергі жасайды. Қату температурасы төмендейді."], ["0 °C-тан жоғары", "Енді тұзсыз мұз да ериді."]],
      ctl: '<div class="cn-ctl"><label>Ауа температурасын өзіңіз өзгертіңіз<input type="range" min="-25" max="5" step="0.5" value="-25" aria-label="Ауа температурасы"></label></div>',
      tip: "Мұз бен ас тұзының қоспасы шамамен −21 °C-қа дейін сұйық бола алады. Одан да суықта жолға басқа тұздар себіледі.",
      init: function (S, sec) { var r = S.rg = sec.querySelector("input"); r.oninput = function () { S.hand = 1; S.T = +r.value; S.go(); }; },
      draw: function (c, S) {
        var u = (S.t % 20) / 20, T = S.hand ? S.T : -25 + 30 * (u < .8 ? u / .8 : 1 - (u - .8) / .2), d = Math.min(S.W * .25, 170), y1 = 384, bw = Math.min(150, d * 1.72); if (!S.hand && S.rg) S.rg.value = T;
        S.m = S.m || [0, 0]; var go = [T > 0 ? 1 : 0, T > -21 ? cl(.25 + (T + 21) / 14) : 0]; for (var j = 0; j < 2; j++)S.m[j] = S.re || K.calm() ? go[j] : S.m[j] + (go[j] - S.m[j]) * .02;
        txt(c, (T < 0 ? "−" : "") + Math.abs(Math.round(T)) + " °C", 20, 46, 32, C.ink, "left", 700);
        [-1, 1].forEach(function (s, q) {
          var x = S.W / 2 + s * d, m = S.m[q], h = 150 * (1 - m * .94), i; c.fillStyle = W(.4); var lv = m * 62; c.fillRect(x - bw / 2 - 6, y1 - lv, bw + 12, lv);
          if (h > 12) { var g = c.createLinearGradient(x - bw / 2, y1 - h, x + bw / 2, y1); g.addColorStop(0, "#f7fcff"); g.addColorStop(.5, "#c3e1f1"); g.addColorStop(1, "#93c1da"); c.fillStyle = g; K.rr(c, x - bw / 2 + 12 + m * 16, y1 - h - 3, bw - 24 - m * 32, h, 12); c.fill(); c.strokeStyle = "rgba(255,255,255,.9)"; c.lineWidth = 3; c.beginPath(); c.moveTo(x - bw * .22, y1 - h * .8); c.lineTo(x - bw * .05, y1 - h * .45); c.moveTo(x + bw * .18, y1 - h * .7); c.lineTo(x + bw * .06, y1 - h * .25); c.stroke(); }
          if (s > 0) for (i = 0; i < 12; i++) { var k = i % 2 ? "Na" : "Cl", fx = x + (R(i) - .5) * (bw - 36), top = y1 - h - 10, fy = m > .25 ? y1 - 10 - R(i, 2) * Math.max(6, lv - 18) : top - R(i, 2) * 6; S.p = S.p || []; S.p[i] = S.p[i] == null ? fy : S.p[i] + (fy - S.p[i]) * .05; ball(c, k, fx + (m > .25 ? Math.sin(S.t * 1.3 + i) * 7 : 0), S.p[i], k === "Na" ? 8 : 11); }
          c.strokeStyle = C.gl; c.lineWidth = 6; c.beginPath(); c.moveTo(x - bw / 2 - 10, y1 - 88); c.lineTo(x - bw / 2 - 10, y1 + 3); c.lineTo(x + bw / 2 + 10, y1 + 3); c.lineTo(x + bw / 2 + 10, y1 - 88); c.stroke(); txt(c, s < 0 ? "тұзсыз" : "тұз септік", x, y1 + 38, 20); txt(c, m < .06 ? "қатты" : go[q] < m - .04 ? "қайта қатып жатыр" : m > .9 ? "еріді" : "еріп жатыр", x, y1 + 66, 18, m < .06 ? C.ink2 : C.hot);
        });
        S.say(T < -21 ? 0 : T <= 0 ? 1 : 2);
      } }];

  var old = PAGES.everyday;
  PAGES.everyday = function (m, a) {
    var id = /^why(-|$)/.test(a || "") ? (a || "").slice(4) : "", first = !a || /^why/.test(a);
    old.call(this, m, /^why/.test(a || "") ? "" : a);
    var tb = m.querySelector(".ev-tabs"); if (!tb || tb.querySelector('[data-ev="why"]')) return;
    tb.insertAdjacentHTML("afterbegin", '<button type="button" role="tab" data-ev="why" aria-selected="false">Неге?</button>');
    var h = document.createElement("div"); h.setAttribute("data-evp", "why"); h.hidden = true; h.className = "why"; tb.parentNode.insertBefore(h, tb.nextSibling); var made = 0;
    function show() { m.querySelectorAll("[data-evp]").forEach(function (e) { e.hidden = e !== h; }); m.querySelectorAll("[data-ev]").forEach(function (b) { var t = b.getAttribute("data-ev") === "why"; b.classList.toggle("on", t); b.setAttribute("aria-selected", t); }); if (!made) { made = 1; h.innerHTML = '<div class="why-n" role="navigation" aria-label="Сұрақтар">' + L.map(function (f) { return '<button type="button" data-go="' + f.id + '">' + f.h + "</button>"; }).join("") + "</div>"; K.frames(h, L); h.querySelector(".why-n").onclick = function (e) { var b = e.target.closest("[data-go]"); if (b) document.getElementById("cn-" + b.dataset.go).scrollIntoView({ block: "start", behavior: K.calm() ? "auto" : "smooth" }); }; } }
    tb.querySelector('[data-ev="why"]').addEventListener("click", function (e) { e.stopPropagation(); show(); });
    if (first) { show(); if (id) setTimeout(function () { var f = document.getElementById("cn-" + id); if (f) f.scrollIntoView({ block: "start" }); }, 60); }
  };
  var s = document.createElement("style"); s.textContent = ".why[hidden]{display:none!important}.why-n{display:flex;flex-wrap:wrap;gap:8px;margin:0 0 22px}.why-n button{min-height:44px;padding:0 14px;border:1px solid var(--line);border-radius:8px;background:var(--surface);color:var(--ink);font:600 15px var(--f-read,inherit);cursor:pointer}@media(max-width:700px){.why-n{flex-wrap:nowrap;overflow-x:auto;margin:0 -16px 16px;padding:0 16px;scrollbar-width:none}.why-n button{flex:none}}"; document.head.appendChild(s);
  window.CHB_WHYL = L; if (/^#everyday/.test(location.hash) && window.chbRR) window.chbRR();
})(0);
/* WHY-END */