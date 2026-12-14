/* SIM3-BEGIN */
/* chembilim · V271: үш үлкен өзі қозғалатын симуляция (cine.js): катализатор беті · тұздың еруі мен тұнба · буфер.
   Көріністер масштабсыз схема. Есептелетін мәндер: pH (Гендерсон–Хассельбальх, pKa₂(H₃PO₄) = 7,21), NaCl ерігіштігі 36 г/100 г су. */
(function boot(n) {
  if (window.CHB_SIMS3) return;
  if (!window.CHB_CINE || typeof VIZ === "undefined" || typeof PAGES === "undefined" || !PAGES.sim) { if ((n || 0) < 400) setTimeout(function () { boot((n || 0) + 1); }, 50); return; }
  window.CHB_SIMS3 = 1;
  var K = CHB_CINE, C = K.C, seg = K.seg, mix = K.mix, cl = K.cl, sm = K.sm, txt = K.txt, tag = K.tag, ball = K.ball, TAU = Math.PI * 2;
  function W(a) { return "rgba(" + C.wt + "," + a + ")"; }
  function R(i, k) { var x = Math.sin(i * 127.1 + (k || 0) * 311.7) * 43758.5; return x - Math.floor(x); }
  function cm(x, d) { return x.toFixed(d).replace(".", ",").replace("-", "−"); }
  function ion(c, k, t, x, y, r) { ball(c, k, x, y, r); if (t) txt(c, t, x, y + r * .32, Math.max(13, r * .86), /^(Cl|S|Ag|Ca|A)$/.test(k) && k !== "A" ? "#10202b" : "#fff", "center", 700); }
  function pressed(b, on) { b.classList.toggle("on", on); b.setAttribute("aria-pressed", on); }
  function all(el, q) { return [].slice.call(el.querySelectorAll(q)); }

  /* ================= 1. Катализатор беті: CO + O₂ ================= */
  function pairM(c, g) { var a = g.a, r = 10, u = Math.cos(a) * 8, v = Math.sin(a) * 8; if (g.k === "CO2") K.co2(c, g.x, g.y, 9, a); else { ball(c, g.k === "CO" ? "C" : "O", g.x - u, g.y - v, r); if (g.k === "CO") ring(c, g.x - u, g.y - v, r); ball(c, "O", g.x + u, g.y + v, r); } }
  function ring(c, x, y, r) { c.strokeStyle = "rgba(255,255,255,.4)"; c.lineWidth = 1.2; c.beginPath(); c.arc(x, y, r - .6, 0, TAU); c.stroke(); }
  var surf = {
    id: "surf", h: "Платина бетінде не болады?", aria: "CO мен O₂ молекулалары платина бетіне қонып, CO₂ болып ұшып кетеді", still: 4,
    ps: [["Қону", "CO мен O₂ молекулалары платина бетіне жабысады (адсорбция)."], ["Үзілу", "O₂ бетте екі оттек атомына ажырайды. Газ күйінде бұл өте қиын болар еді."], ["Қосылу", "Көрші тұрған CO мен O қосылып, CO₂ түзеді."], ["Босату", "CO₂ ұшып кетеді, орын босайды. Платина жұмсалмайды, сондықтан қайта-қайта істейді."]],
    ctl: '<div class="cn-ctl"><button type="button" data-p="1" class="on" aria-pressed="true">Платина</button><button type="button" data-p="0" aria-pressed="false">Әйнек</button><label>Температура: <b data-o="t">350 °C</b><input type="range" min="100" max="500" step="10" value="350" data-r="t" aria-label="Температура, °C"></label><label>Уланған орындар (қорғасын): <b data-o="u">0 %</b><input type="range" min="0" max="100" step="10" value="0" data-r="u" aria-label="Қорғасынмен уланған орындар үлесі, %"></label></div>',
    eq: "2CO + O₂ → 2CO₂ (Pt, t°)", tip: "Автокөліктің түтін бейтараптандырғышы осылай істейді. Суық кезде бетті CO басып қалады да, реакция баяу жүреді.",
    init: function (S, el) {
      S.T = 350; S.u = 0; S.pt = 1; S.reset = function () { S.g = []; S.s = []; S.n = 0; S.h = []; S.ns = 0; }; S.reset();
      all(el, "[data-p]").forEach(function (b) { b.onclick = function () { S.pt = +b.getAttribute("data-p"); all(el, "[data-p]").forEach(function (q) { pressed(q, q === b); }); S.reset(); S.go(); }; });
      all(el, "[data-r]").forEach(function (r) { r.oninput = function () { var t = r.getAttribute("data-r") === "t"; S[t ? "T" : "u"] = +r.value; el.querySelector('[data-o="' + (t ? "t" : "u") + '"]').textContent = r.value + (t ? " °C" : " %"); S.h = []; S.h0 = S.t; if (!t) S.pz = 1; S.re = 1; }; });
    },
    draw: function (c, S, dt) {
      var sp = 38, ns = Math.floor((S.W - 10) / sp), x0 = (S.W - (ns - 1) * sp) / 2, Y = 392, f = cl((S.T - 100) / 400), i, j, g, s = S.s, v = 45 + 175 * f;
      if (S.ns !== ns) { S.ns = ns; S.s = s = []; for (i = 0; i < ns; i++) s.push(null); S.pz = 1; }
      if (S.pz) { S.pz = 0; var ord = []; for (i = 0; i < ns; i++) ord.push(i); ord.sort(function (a, b) { return R(a, 9) - R(b, 9); }); var m = Math.round(ns * S.u / 100); ord.forEach(function (q, z) { if (z < m) s[q] = { k: "P", x: x0 + q * sp }; else if (s[q] && s[q].k === "P") s[q] = null; }); }
      function spawn(k) { S.g.push({ k: k, x: 20 + Math.random() * (S.W - 40), y: S.boot ? -20 - Math.random() * 60 : Math.random() * 300, vx: (Math.random() - .5) * 1.6, vy: .4 + Math.random() * .8, a: Math.random() * 6 }); }
      var nc = 0, no = 0; S.g.forEach(function (q) { if (q.k === "CO") nc++; if (q.k === "O2") no++; }); while (nc < 9) { spawn("CO"); nc++; } while (no < 7) { spawn("O2"); no++; } S.boot = 1;
      if (dt) {
        for (j = S.g.length - 1; j >= 0; j--) {
          g = S.g[j]; g.x += g.vx * v * dt; g.y += g.vy * v * dt; g.a += dt * 1.3;
          if (g.k === "CO2") { if (g.y < -40) S.g.splice(j, 1); continue; }
          if (g.x < 14) g.vx = Math.abs(g.vx); if (g.x > S.W - 14) g.vx = -Math.abs(g.vx); if (g.y < 14 && g.vy < 0) g.vy = -g.vy;
          if (g.y > Y - 36 && g.vy > 0) {
            i = Math.max(0, Math.min(ns - 1, Math.round((g.x - x0) / sp)));
            if (S.pt && g.k === "CO" && !s[i] && Math.random() < .8) { s[i] = { k: "CO", x: g.x, y: g.y }; S.g.splice(j, 1); }
            else if (S.pt && g.k === "O2" && Math.random() < .9) { var q = i + 1 < ns && !s[i + 1] ? i + 1 : i > 0 && !s[i - 1] ? i - 1 : -1; if (!s[i] && q >= 0) { s[i] = { k: "O", x: g.x, y: g.y }; s[q] = { k: "O", x: g.x, y: g.y }; S.g.splice(j, 1); } else g.vy = -g.vy; }
            else g.vy = -Math.abs(g.vy);
          }
        }
        for (i = 0; i < ns; i++) {
          var a = s[i]; if (!a || a.k === "P") continue; var d = Math.random() < .5 ? 1 : -1, b = s[i + d];
          if (a.k === "CO" && b && b.k === "O" && Math.random() < dt * (.02 + 8 * f * f)) { s[i] = s[i + d] = null; S.n++; S.h.push(S.t); S.g.push({ k: "CO2", x: (a.x + b.x) / 2, y: Y - 34, vx: (Math.random() - .5) * .5, vy: -1.1, a: 0 }); S.fl = { x: (a.x + b.x) / 2, t: S.t }; continue; }
          if (a.k === "CO" && Math.random() < dt * (.01 + .35 * f * f)) { s[i] = null; S.g.push({ k: "CO", x: a.x, y: Y - 40, vx: (Math.random() - .5), vy: -.8, a: 1.57 }); continue; }
          if (i + d >= 0 && i + d < ns && !b && Math.random() < dt * (.2 + 2.4 * f)) { s[i + d] = a; s[i] = null; }
        }
        for (i = 0; i < ns; i++) if (s[i] && s[i].k !== "P") { s[i].x += (x0 + i * sp - s[i].x) * Math.min(1, dt * 9); s[i].y += (Y - 27 - s[i].y) * Math.min(1, dt * 9); }
      }
      while (S.h.length && S.h[0] < S.t - 10) S.h.shift();
      if (S.pt) { for (j = 0; j < 4; j++) for (i = -1; i <= ns; i++) ball(c, "Pt", x0 + i * sp + (j % 2 ? sp / 2 : 0), Y + j * 32, 20); }
      else { c.fillStyle = W(.35); c.fillRect(0, Y - 18, S.W, S.H); c.strokeStyle = C.gl; c.lineWidth = 4; c.beginPath(); c.moveTo(0, Y - 18); c.lineTo(S.W, Y - 18); c.stroke(); }
      if (S.fl && S.t - S.fl.t < .5) { c.globalAlpha = 1 - (S.t - S.fl.t) * 2; c.strokeStyle = C.hot; c.lineWidth = 4; c.beginPath(); c.arc(S.fl.x, Y - 30, 16 + (S.t - S.fl.t) * 60, 0, TAU); c.stroke(); c.globalAlpha = 1; }
      for (i = 0; i < ns; i++) { g = s[i]; if (!g) continue; if (g.k === "P") ion(c, "C", "Pb", g.x, Y - 30, 16); else if (g.k === "O") ball(c, "O", g.x, g.y, 12); else { ball(c, "O", g.x, g.y - 15, 10); ball(c, "C", g.x, g.y, 11); ring(c, g.x, g.y, 11); } }
      S.g.forEach(function (q) { pairM(c, q); }); c.globalAlpha = .9; c.fillStyle = C.sf; K.rr(c, S.W - 282, 60, 196, 58, 8); c.fill();
      c.globalAlpha = 1; tag(c, "CO₂: " + S.n, 74, 34, 22, C.pa); if (S.t - (S.h0 || 0) > 10) txt(c, "соңғы 10 с: " + S.h.length, 74, 64, 17, C.ink2);
      tag(c, S.pt ? "платина" : "әйнек — реакция жүрмейді", S.W / 2, 462, 18, S.pt ? C.ink : C.hot);
      var lg = [["CO", "CO"], ["O2", "O₂"], ["CO2", "CO₂"]]; lg.forEach(function (q, z) { pairM(c, { k: q[0], x: S.W - 250 + z * 62 + (z === 2 ? 12 : 0), y: 78, a: 0 }); txt(c, q[1], S.W - 250 + z * 62 + (z === 2 ? 12 : 0), 110, 16, C.ink); });
      S.say(S.pt ? Math.floor(S.t / 4.5) % 4 : 1);
    }
  };
  var hill = {
    id: "hill", h: "Катализатор тауды аласартпайды, басқа жол ашады", aria: "Катализаторсыз реакция биік энергия тауынан өте алмайды, катализатормен екі аласа белестен өтеді", still: 11,
    ps: [["Биік тау", "Реакция басталуы үшін молекулаларға белсендіру энергиясы керек. Көбі жартысынан қайта домалайды."], ["Аласа екі белес", "Катализатор бетінде реакция бірнеше қадаммен жүреді. Әр қадамның белесі аласа, сондықтан көп молекула өтеді."], ["Басы мен соңы өзгермейді", "Бөлінетін жылу екі жолда бірдей. Катализатор тек жылдамдықты өзгертеді, тепе-теңдікті ығыстырмайды."]],
    eq: "2CO + O₂ → 2CO₂, ΔH = −566 кДж", tip: "Белестердің биіктігі шартты түрде салынған.",
    draw: function (c, S) {
      var t = S.t % 18, x0 = 40, x1 = S.W - 16, i;
      function X(u) { return mix(x0, x1, u); }
      function E1(u) { return mix(268, 372, sm((u - .15) / .7)) - 218 * Math.exp(-Math.pow((u - .47) / .12, 2)); }
      function E2(u) { return mix(268, 372, sm((u - .15) / .7)) - 84 * Math.exp(-Math.pow((u - .33) / .075, 2)) - 92 * Math.exp(-Math.pow((u - .57) / .075, 2)); }
      var k = seg(t, 6, 8);
      function path(E, fill, st, w) { c.beginPath(); for (i = 0; i <= 80; i++) c[i ? "lineTo" : "moveTo"](X(i / 80), E(i / 80)); if (fill) { c.lineTo(x1, 480); c.lineTo(x0, 480); c.closePath(); c.fillStyle = fill; c.fill(); } if (st) { c.beginPath(); for (i = 0; i <= 80; i++) c[i ? "lineTo" : "moveTo"](X(i / 80), E(i / 80)); c.strokeStyle = st; c.lineWidth = w; c.stroke(); } }
      c.globalAlpha = mix(1, .35, k); path(E1, W(.3), C.hot, 5); c.globalAlpha = 1; if (k > 0) { c.globalAlpha = k; path(E2, W(.45), C.pa, 5); c.globalAlpha = 1; }
      c.strokeStyle = C.ink2; c.lineWidth = 2; c.beginPath(); c.moveTo(22, 466); c.lineTo(22, 30); c.stroke(); K.arrow(c, 22, 60, 22, 24, C.ink2, 2.5); c.save(); c.translate(16, 250); c.rotate(-Math.PI / 2); txt(c, "энергия", 0, 0, 16, C.ink2); c.restore();
      for (i = 0; i < 6; i++) {
        if (k < .5) { var e = (S.t * .34 + i / 6) % 1, top = .30 + R(i + Math.floor(S.t * .34 + i / 6) * 7) * .13, u = e < .5 ? mix(.02, top, sm(e * 2)) : mix(top, .02, sm(e * 2 - 1)); grp(X(u), E1(u) - 15, 1 - k * 2, 0); }
        else { e = (S.t * .2 + i / 6) % 1; u = mix(.02, .98, e); grp(X(u), E2(u) - 15, (k - .5) * 2 * seg(e, 0, .06) * (1 - seg(e, .95, 1)), u > .57); }
      }
      function grp(x, y, a, pr) { c.globalAlpha = a; if (pr) K.co2(c, x, y, 9, 0); else { ball(c, "C", x - 14, y, 9); ring(c, x - 14, y, 9); ball(c, "O", x - 2, y - 2, 9); ball(c, "O", x + 14, y, 9); } c.globalAlpha = 1; }
      if (k < .5) tag(c, "катализаторсыз", X(.47), 36, 19, C.hot); else { tag(c, "катализатормен", X(.57), E2(.57) - 52, 19, C.pa); c.globalAlpha = .7; tag(c, "катализаторсыз", X(.47), 36, 17, C.hot); c.globalAlpha = 1; }
      txt(c, "CO + O₂", X(.1), 300, 18, C.ink); txt(c, "CO₂", X(.92), 404, 18, C.ink);
      if (t > 12.5) { c.setLineDash([7, 6]); c.strokeStyle = C.ink2; c.lineWidth = 2; c.beginPath(); c.moveTo(X(.02), 268); c.lineTo(X(.96), 268); c.stroke(); c.setLineDash([]); K.arrow(c, X(.9), 270, X(.9), 360, C.hot, 4); tag(c, "жылу", X(.9), 322, 18, C.hot); }
      S.say(t < 6 ? 0 : t < 12.5 ? 1 : 2);
    }
  };

  /* ================= 2. Тұз: еру, тұнба, қанығу ================= */
  var diss = {
    id: "diss", h: "Ас тұзы суда қалай ериді?", aria: "Су молекулалары тұз кристалынан натрий және хлорид иондарын жұлып алып, қоршайды", still: 9,
    ps: [["Су кристалға шабуылдайды", "Су молекуласының оттек жағы теріс, сутек жағы оң. Олар кристалдың қарама-қарсы зарядты иондарына тартылады."], ["Иондар жұлынады", "Na⁺ ионын су оттек жағымен, Cl⁻ ионын сутек жағымен қоршайды (гидратация)."], ["Иондар бос қозғалады", "Кристалдан жеке-жеке иондар қалады. Сондықтан тұзды су ток өткізеді."]],
    eq: "NaCl → Na⁺ + Cl⁻", tip: "Бұл — физика-химиялық процесс: суды буландырсаңыз, тұз қайта кристалданады.",
    draw: function (c, S) {
      var t = S.t % 22, nx = 6, ny = 4, N = nx * ny, sp = 33, cx = S.W / 2, i, j, P = [], fade = 1 - seg(t, 20.8, 22);
      c.fillStyle = W(.22); c.fillRect(0, -S.H, S.W, S.H * 3); c.fillStyle = C.gl; c.globalAlpha = .5; c.fillRect(0, 462, S.W, S.H); c.globalAlpha = fade;
      for (i = 0; i < N; i++) {
        var ix = i % nx, iy = Math.floor(i / nx), lx = cx + (ix - 2.5) * sp, ly = 444 - (ny - 1 - iy) * sp, od = iy * 1.5 + (2.5 - Math.abs(ix - 2.5)) + R(i, 4) * .6, t0 = 2.6 + od * 1.75, k = seg(t, t0, t0 + 2.6);
        var q = (i * 7 + 3) % N, gx = (q % 6 + .5) / 6 * S.W, gy = 44 + Math.floor(q / 6) * 92, fx = gx + Math.sin(S.t * .5 + i) * 12, fy = gy + Math.cos(S.t * .6 + i * 2) * 10 + (q % 2) * 18;
        var na = (ix + iy) % 2 === 0; P.push({ x: mix(lx, fx, k), y: mix(ly, fy, k) - Math.sin(k * Math.PI) * 16, na: na, t0: t0, k: k });
      }
      for (i = 0; i < N * 3; i++) {
        var p = P[Math.floor(i / 3)], j3 = i % 3, kk = seg(t, p.t0 - 1.5 + j3 * .2, p.t0 + .2 + j3 * .2), wx = R(i, 1) * S.W + Math.sin(S.t * .7 + i) * 16, wy = 16 + R(i, 2) * 310 + Math.cos(S.t * .6 + i * 1.7) * 14, an = -Math.PI / 2 + (j3 - 1) * mix(1.1, TAU / 3, p.k) + S.t * .5 * p.k, rd = (p.na ? 12 : 17) + 9;
        var ax = p.x + Math.cos(an) * rd, ay = p.y + Math.sin(an) * rd, x = mix(wx, ax, kk), y = mix(wy, ay, kk), fr = R(i, 3) * TAU + S.t * .5, to = p.na ? an : an + Math.PI, aa = fr + Math.atan2(Math.sin(to - fr), Math.cos(to - fr)) * kk;
        c.globalAlpha = fade * mix(.6, 1, kk); wat(c, x, y, 6.6, aa);
      }
      c.globalAlpha = fade; P.forEach(function (p) { ion(c, p.na ? "Na" : "Cl", p.na ? "+" : "−", p.x, p.y, p.na ? 12 : 17); });
      if (t < 3) { c.globalAlpha = 1 - seg(t, 2.4, 3); c.fillStyle = C.sf; K.rr(c, cx - 150, 60, 300, 116, 8); c.fill(); wat(c, cx, 112, 25, Math.PI / 2 * 3); txt(c, "δ−", cx, 88, 20, C.hot, "center", 700); txt(c, "δ+  сутек", cx + 76, 152, 18, C.ink); txt(c, "оттек", cx - 66, 112, 18, C.ink); }
      c.globalAlpha = 1; if (t > 16 && t < 20.8) tag(c, "кристалл толық еріді", cx, 440, 20, C.pa);
      var ly2 = 440; if (t < 12) { ion(c, "Na", "+", 24, ly2, 12); txt(c, "Na⁺", 42, ly2 + 6, 17, C.ink, "left"); ion(c, "Cl", "−", S.W - 64, ly2, 15); txt(c, "Cl⁻", S.W - 44, ly2 + 6, 17, C.ink, "left"); }
      S.say(t < 3.6 ? 0 : t < 15 ? 1 : 2);
    }
  };
  /* су: a — оттек жағынан сыртқы бағыт (сутектер a бағытында) */
  function wat(c, x, y, r, a) { for (var i = -1; i < 2; i += 2) { var b = a + i * .912; ball(c, "H", x + Math.cos(b) * r * 1.05, y + Math.sin(b) * r * 1.05, r * .68); } ball(c, "O", x, y, r); }
  var MX = {
    a: { n: "AgNO₃ + NaCl", l: "AgNO₃", r: "NaCl", L: [["Ag", "Ag⁺", 8, 15], ["N", "NO₃⁻", 8, 18]], R: [["Na", "Na⁺", 8, 14], ["Cl", "Cl⁻", 8, 17]], p: ["Ag", "Cl"], col: "ақ тұнба AgCl", eq: "AgNO₃ + NaCl → AgCl↓ + NaNO₃<br>Ag⁺ + Cl⁻ → AgCl↓", d: "Na⁺ пен NO₃⁻" },
    b: { n: "BaCl₂ + Na₂SO₄", l: "BaCl₂", r: "Na₂SO₄", L: [["Fe", "Ba²⁺", 6, 18], ["Cl", "Cl⁻", 12, 16]], R: [["Na", "Na⁺", 12, 14], ["S", "SO₄²⁻", 6, 20]], p: ["Fe", "S"], col: "ақ тұнба BaSO₄", eq: "BaCl₂ + Na₂SO₄ → BaSO₄↓ + 2NaCl<br>Ba²⁺ + SO₄²⁻ → BaSO₄↓", d: "Na⁺ пен Cl⁻" },
    c: { n: "KNO₃ + NaCl", l: "KNO₃", r: "NaCl", L: [["A", "K⁺", 8, 17], ["N", "NO₃⁻", 8, 18]], R: [["Na", "Na⁺", 8, 14], ["Cl", "Cl⁻", 8, 17]], p: null, col: "", eq: "KNO₃ + NaCl — реакция жүрмейді:<br>барлық иондар ерітіндіде қалады", d: "" }
  };
  var prec = {
    id: "prec", h: "Тұнба қайдан пайда болады?", aria: "Екі ерітінді араласқанда бір-біріне тартылған иондар қосылып, тұнба болып шөгеді", still: 14,
    ps: [["Екі мөлдір ерітінді", "Әрқайсысында иондар бос қозғалып жүр."], ["Иондар кездеседі", "Күшті тартылатын екі ион жолықса, су оларды қайта ажырата алмайды: ерімейтін зат түзіледі."], ["Тұнба шөгеді", "Қалған иондар ерітіндіде қалады. Олар — бақылаушы иондар, қысқа теңдеуге жазылмайды."]],
    ctl: '<div class="cn-ctl">' + Object.keys(MX).map(function (k, i) { return '<button type="button" data-m="' + k + '" aria-pressed="' + !i + '"' + (i ? "" : ' class="on"') + ">" + MX[k].n + "</button>"; }).join("") + "</div>",
    eq: MX.a.eq, tip: "Қай тұз ерімейтінін <a href=\"#ref/solub\">ерігіштік кестесінен</a> көруге болады.",
    init: function (S, el) {
      S.m = MX.a; S.P = null; all(el, "[data-m]").forEach(function (b) { b.onclick = function () { S.m = MX[b.getAttribute("data-m")]; all(el, "[data-m]").forEach(function (q) { pressed(q, q === b); }); el.querySelector(".cn-eq").innerHTML = S.m.eq; S.P = null; S.go(); }; });
    },
    size: function (S) { S.P = null; },
    draw: function (c, S, dt) {
      var M = S.m, i, x0 = 18, x1 = S.W - 18, mid = S.W / 2, top = 66, bot = 462;
      if (!S.P) { S.P = []; S.t0 = S.t; S.np = 0; [[M.L, 0], [M.R, 1]].forEach(function (h) { h[0].forEach(function (q) { for (i = 0; i < q[2]; i++) { var a = Math.random() * TAU; S.P.push({ k: q[0], n: q[1], r: q[3], h: h[1], x: mix(h[1] ? mid + 22 : x0 + 22, h[1] ? x1 - 22 : mid - 22, Math.random()), y: mix(top + 24, bot - 24, Math.random()), vx: Math.cos(a) * 46, vy: Math.sin(a) * 46 }); } }); }); if (!S.play) for (i = 0; i < 700; i++) step(.03, 5); }
      var t = S.t - S.t0, open = seg(t, 3, 4.2); if (dt) { step(dt, t); if (t > (M.p ? 26 : 16)) S.P = null; } if (!S.P) return;
      function step(d, tt) {
        var P = S.P, go = tt > 3.6, A = M.p && P.filter(function (q) { return q.k === M.p[0] && !q.z; }), B = M.p && P.filter(function (q) { return q.k === M.p[1] && !q.z; });
        P.forEach(function (q) {
          if (q.z) { q.x += (q.tx - q.x) * Math.min(1, d * 1.3); q.y += (q.ty - q.y) * Math.min(1, d * 1.1); return; }
          q.vx += (Math.random() - .5) * 260 * d; q.vy += (Math.random() - .5) * 260 * d; var s = Math.sqrt(q.vx * q.vx + q.vy * q.vy) || 1, w = 52; q.vx *= w / s; q.vy *= w / s; q.x += q.vx * d; q.y += q.vy * d;
          var a = go ? x0 : q.h ? mid + 4 : x0, b = go ? x1 : q.h ? x1 : mid - 4; if (q.x < a + q.r) { q.x = a + q.r; q.vx = Math.abs(q.vx); } if (q.x > b - q.r) { q.x = b - q.r; q.vx = -Math.abs(q.vx); } if (q.y < top + q.r) { q.y = top + q.r; q.vy = Math.abs(q.vy); } var fl = bot - q.r - (S.np > 2 ? 44 : 0); if (q.y > fl) { q.y = fl; q.vy = -Math.abs(q.vy); }
        });
        if (go && M.p) A.forEach(function (a) { var best = null, bd = 1e9; B.forEach(function (b) { if (b.z) return; var dd = Math.hypot(a.x - b.x, a.y - b.y); if (dd < bd) { bd = dd; best = b; } }); if (!best) return; if (bd < a.r + best.r) { var m = S.np++, per = Math.max(3, Math.floor((x1 - x0 - 30) / (2 * (a.r + best.r) + 6))), row = Math.floor(m / per), col = m % per, ww = 2 * (a.r + best.r) + 6, off = [0, -1, 1, -2, 2, -3, 3, -4, 4][col] || 0, bx = mid + off * ww + (row % 2 ? ww / 2 : 0), by = bot - 20 - row * 33; a.z = best.z = 1; a.tx = bx - a.r; best.tx = bx + best.r - 2; a.ty = best.ty = by; a.tb = best.tb = tt; } else if (bd < 600) { var kx = (best.x - a.x) / bd * 34 * d, ky = (best.y - a.y) / bd * 34 * d; a.x += kx; a.y += ky; best.x -= kx; best.y -= ky; } });
      }
      c.fillStyle = W(.28); c.fillRect(x0, top, x1 - x0, bot - top); c.strokeStyle = C.gl; c.lineWidth = 6; c.beginPath(); c.moveTo(x0, 30); c.lineTo(x0, bot); c.lineTo(x1, bot); c.lineTo(x1, 30); c.stroke();
      if (open < 1) { c.globalAlpha = 1 - open; c.fillStyle = C.gl; c.fillRect(mid - 4, 34 - open * 120, 8, bot - 34); c.globalAlpha = 1; }
      S.P.forEach(function (q) { ion(c, q.k, "", q.x, q.y, q.r); txt(c, q.n, q.x, q.y + 5, q.r > 17 ? 13 : 14, /^(N|Na|Fe|A)$/.test(q.k) ? "#fff" : "#10202b", "center", 700); });
      c.globalAlpha = 1 - open; if (open < 1) { tag(c, M.l, (x0 + mid) / 2, 54, 20); tag(c, M.r, (x1 + mid) / 2, 54, 20); } c.globalAlpha = 1;
      var done = M.p && S.np >= M.L[0][2]; if (done) tag(c, M.col, mid, 40, 20, C.pa); else if (!M.p && t > 6) tag(c, "тұнба жоқ", mid, 40, 20, C.hot);
      S.say(t < 3.6 ? 0 : done || (!M.p && t > 9) ? 2 : 1);
    }
  };
  var satu = {
    id: "satu", h: "Тұзды шексіз еріте беруге бола ма?", aria: "Су қаныққаннан кейін артық тұз түпте кристалл күйінде қалады", still: 3,
    ps: [["Қанықпаған ерітінді", "Суда бос орын бар, салған тұздың бәрі ериді."], ["Қаныққан ерітінді", "25 °C-та 100 г суда шамамен 36 г NaCl ериді. Одан артығы түпте қалады. Еру тоқтамайды: қанша ион ерісе, сонша ион кристалға қайтады."]],
    ctl: '<div class="cn-ctl"><label>100 г суға салынған тұз: <b data-o="m">24 г</b><input type="range" min="0" max="60" step="2" value="24" data-r="m" aria-label="100 г суға салынған тұз, г"></label></div>',
    eq: "NaCl(қ) ⇌ Na⁺ + Cl⁻",
    init: function (S, el) { S.m = 24; S.q = []; el.querySelector("[data-r]").oninput = function () { S.m = +this.value; el.querySelector("[data-o]").textContent = this.value + " г"; S.re = 1; }; },
    draw: function (c, S, dt) {
      var N = 30, n = Math.round(S.m / 2), sat = 18, i, cx = S.W / 2, sp = 25;
      c.fillStyle = W(.26); c.fillRect(18, 56, S.W - 36, 406); c.strokeStyle = C.gl; c.lineWidth = 6; c.beginPath(); c.moveTo(18, 24); c.lineTo(18, 462); c.lineTo(S.W - 18, 462); c.lineTo(S.W - 18, 24); c.stroke();
      for (i = 0; i < N * 2; i++) {
        var pr = Math.floor(i / 2), na = i % 2, vis = pr < n, sol = pr < sat, q = S.q[i] || (S.q[i] = { x: cx, y: -30, a: 0 }), tx, ty;
        if (sol) { tx = 46 + (i * .7549 + .13) % 1 * (S.W - 92) + Math.sin(S.t * .8 + i) * 16; ty = 92 + (i * .5698 + .31) % 1 * 236 + Math.cos(S.t * .7 + i * 1.3) * 14; }
        else { var m = i - sat * 2, per = 8, row = Math.floor(m / per), cnt = Math.min(per, Math.max(1, (n - sat) * 2 - row * per)); tx = cx + (m % per - (per - 1) / 2) * sp; ty = 444 - row * sp; }
        if (!dt) { q.x = tx; q.y = vis ? ty : -30; q.a = vis ? 1 : 0; } else { var v = Math.min(1, dt * 2.6); if (vis && q.a < .02) { q.x = cx + (R(i, 5) - .5) * 80; q.y = 10; } q.a += ((vis ? 1 : 0) - q.a) * Math.min(1, dt * 5); q.x += (tx - q.x) * v; q.y += (ty - q.y) * v; }
        if (q.a > .03) { var nn = !sol && Math.floor(m / 8) % 2 ? !na : na; c.globalAlpha = q.a; ion(c, nn ? "Na" : "Cl", nn ? "+" : "−", q.x, q.y, nn ? 11 : 14); }
      }
      c.globalAlpha = 1; var over = n > sat; if (over) { var row1 = Math.ceil((n - sat) * 2 / 8), yy = 444 - row1 * sp; for (i = 0; i < 2; i++) { var e = (S.t * .35 + i * .5) % 1; c.globalAlpha = Math.sin(e * Math.PI); ion(c, i ? "Cl" : "Na", i ? "−" : "+", cx - 60 + i * 6 - e * 20, yy + 6 - e * 78, i ? 14 : 11); ion(c, i ? "Cl" : "Na", i ? "−" : "+", cx + 60 - i * 6 + (1 - e) * 20, yy - 72 + e * 78, i ? 14 : 11); } c.globalAlpha = 1; K.arrow(c, cx - 116, yy - 6, cx - 116, yy - 66, C.pa, 4); K.arrow(c, cx + 116, yy - 66, cx + 116, yy - 6, C.hot, 4); txt(c, "еру", cx - 126, yy - 30, 17, C.pa, "right"); txt(c, "кристалдану", cx + 126, yy - 30, 17, C.hot, S.W > 470 ? "left" : "center"); }
      tag(c, "еріген: " + Math.min(S.m, 36) + " г" + (over ? " · түпте: " + (S.m - 36) + " г" : ""), cx, 42, 20, over ? C.hot : C.pa); S.say(over || n === sat ? 1 : 0);
    }
  };

  /* ================= 3. Буфер ================= */
  var IND = [[2, 214, 52, 52], [4, 233, 120, 48], [5.5, 240, 190, 60], [7, 96, 176, 88], [8.5, 46, 150, 140], [10, 52, 112, 190], [12, 110, 70, 170]];
  function phc(p, a) { p = cl(p, 2, 12); for (var i = 1; i < IND.length - 1 && p > IND[i][0]; i++); var u = IND[i - 1], v = IND[i], k = (p - u[0]) / (v[0] - u[0]); return "rgba(" + [1, 2, 3].map(function (j) { return Math.round(mix(u[j], v[j], k)); }).join(",") + "," + a + ")"; }
  function phw(n, v) { if (!n) return 7; var x = .1 * Math.abs(n) / (100 + v); return n > 0 ? -Math.log10(x) : 14 + Math.log10(x); }
  function phb(n) { return 7.21 + Math.log10((10 - .1 * n) / (10 + .1 * n)); }
  var two2 = {
    id: "two", h: "Бірдей тамшы, екі түрлі нәтиже", aria: "Таза су мен буферлік ерітіндіге бірдей қышқыл қосқанда судың pH-ы күрт түседі, буфердікі өзгермейді дерлік", still: 6,
    ps: [["Таза су қорғансыз", "0,1 мл ғана 1 М HCl 100 мл судың pH-ын 7-ден 3-ке түсіреді."], ["Буфер ұстап тұрады", "Оң жақта фосфат буфері бар. Дәл сондай тамшыдан оның pH-ы жүздік үлеске ғана өзгереді."]],
    ctl: '<div class="cn-ctl"><button type="button" data-d="1">+0,1 мл HCl</button><button type="button" data-d="10">+1 мл HCl</button><button type="button" data-d="-1">+0,1 мл NaOH</button><button type="button" data-d="-10">+1 мл NaOH</button><button type="button" data-d="0">Қайта бастау</button></div>',
    tip: "Есеп: 100 мл су және 100 мл 0,1 М NaH₂PO₄ + 0,1 М Na₂HPO₄; қышқыл мен сілті 1 М; pK<sub>a2</sub> = 7,21. Түстер — әмбебап индикатордың шартты түсі.",
    init: function (S, el) {
      S.n = 0; S.v = 0; S.au = 1; S.dr = []; S.nx = 1.6; S.k1 = 7; S.k2 = 7.21;
      S.add = function (d) { if (Math.abs(S.n + d) > 95 || S.v > 400) return; S.dr.push({ t: S.t, d: d }); };
      all(el, "[data-d]").forEach(function (b) { b.onclick = function () { var d = +b.getAttribute("data-d"); S.au = 0; if (!d) { S.n = S.v = 0; S.dr = []; S.k1 = 7; S.k2 = 7.21; S.re = 1; } else { S.add(d); S.go(); } }; });
      if (!S.play) { S.n = 6; S.v = 6; S.k1 = phw(6, 6); S.k2 = phb(6); }
    },
    draw: function (c, S, dt) {
      var h = S.W / 2, i;
      if (S.au && S.t > S.nx) { S.st = ((S.st || 0) + 1) % 16; S.nx = S.t + (S.st === 0 || S.st === 8 ? 2.4 : 1.5); if (S.st === 7 || S.st === 15) { S.nx = S.t + 1.6; S.n = S.v = 0; } else S.add(S.st < 7 ? 1 : -1); }
      S.dr = S.dr.filter(function (q) { if (S.t - q.t > .62) { S.n += q.d; S.v += Math.abs(q.d); S.sp = S.t; return false; } return true; });
      var p1 = phw(S.n, S.v), p2 = phb(S.n), e = dt ? Math.min(1, dt * 4) : 1; S.k1 += (p1 - S.k1) * e; S.k2 += (p2 - S.k2) * e;
      [[h * .5, S.k1, p1, "таза су"], [h * 1.5, S.k2, p2, "буфер"]].forEach(function (q, j) {
        var x = q[0], w = Math.min(92, h * .43), y0 = 150, y1 = 348, yl = 196;
        c.fillStyle = phc(q[1], .62); c.beginPath(); c.moveTo(x - w, yl); c.lineTo(x + w, yl); c.lineTo(x + w, y1 - 10); c.quadraticCurveTo(x + w, y1, x + w - 10, y1); c.lineTo(x - w + 10, y1); c.quadraticCurveTo(x - w, y1, x - w, y1 - 10); c.closePath(); c.fill();
        c.strokeStyle = C.gl; c.lineWidth = 6; c.beginPath(); c.moveTo(x - w - 6, y0 - 4); c.lineTo(x - w, y0 + 4); c.lineTo(x - w, y1 - 10); c.quadraticCurveTo(x - w, y1, x - w + 10, y1); c.lineTo(x + w - 10, y1); c.quadraticCurveTo(x + w, y1, x + w, y1 - 10); c.lineTo(x + w, y0 + 4); c.lineTo(x + w + 6, y0 - 4); c.stroke();
        c.fillStyle = C.gl; K.rr(c, x - 9, 20, 18, 62, 5); c.fill(); c.beginPath(); c.moveTo(x - 5, 80); c.lineTo(x + 5, 80); c.lineTo(x + 2, 104); c.lineTo(x - 2, 104); c.fill();
        S.dr.forEach(function (d) { var u = (S.t - d.t) / .62, r = Math.abs(d.d) > 1 ? 11 : 6; c.fillStyle = d.d > 0 ? "#d4432f" : "#4a62d8"; c.beginPath(); c.arc(x, 108 + u * u * 84, r, 0, TAU); c.fill(); });
        if (S.sp && S.t - S.sp < .7) { c.globalAlpha = 1 - (S.t - S.sp) / .7; c.strokeStyle = C.sf; c.lineWidth = 3; c.beginPath(); c.ellipse(x, yl, 10 + (S.t - S.sp) * 90, 4 + (S.t - S.sp) * 12, 0, 0, TAU); c.stroke(); c.globalAlpha = 1; }
        tag(c, "pH " + cm(q[2], 2), x, 284, 30, Math.abs(q[2] - (j ? 7.21 : 7)) > .5 ? C.hot : C.pa); txt(c, q[3], x, 382, 20, C.ink);
        var bx = x - w, bw = 2 * w; for (i = 0; i < 24; i++) { c.fillStyle = phc(1 + i / 23 * 12, .85); c.fillRect(bx + i * bw / 24, 408, bw / 24 + .6, 14); } var px = bx + cl((q[1] - 1) / 12) * bw; c.fillStyle = C.ink; c.beginPath(); c.moveTo(px, 404); c.lineTo(px - 8, 390); c.lineTo(px + 8, 390); c.fill(); txt(c, "1", bx, 440, 15, C.ink2, "left"); txt(c, "7", x, 440, 15, C.ink2); txt(c, "13", bx + bw, 440, 15, C.ink2, "right");
      });
      txt(c, S.n ? (S.n > 0 ? "артық HCl: " : "артық NaOH: ") + cm(Math.abs(S.n) / 10, 1) + " мл" : "әзірге ештеңе қосылған жоқ", h, 468, 17, C.ink2);
      S.say(Math.floor(S.t / 5) % 2);
    }
  };
  var part = {
    id: "part", h: "Буфер H⁺ ионын қайда жібереді?", aria: "Қосылған сутек иондарын гидрофосфат иондары ұстап алады, олар таусылғанда pH күрт өзгереді", still: 5,
    ps: [["Екі түрлі ион қатар тұр", "HPO₄²⁻ сутек ионын қосып алады, ал H₂PO₄⁻ оны береді."], ["Қосылған ион бос қалмайды", "Қышқылдың H⁺ ионын HPO₄²⁻ ұстайды. Сілтінің OH⁻ ионын H₂PO₄⁻ суға айналдырады."], ["Сыйымдылық шектеулі", "Бір ион түрі таусылса, буфер енді қорғай алмайды, pH күрт өзгереді."]],
    ctl: '<div class="cn-ctl"><button type="button" data-q="1" class="on" aria-pressed="true">Қышқыл қосу</button><button type="button" data-q="-1" aria-pressed="false">Сілті қосу</button></div>',
    eq: "HPO₄²⁻ + H⁺ → H₂PO₄⁻<br>H₂PO₄⁻ + OH⁻ → HPO₄²⁻ + H₂O", tip: "Қан плазмасында осы жұмысты негізінен HCO₃⁻ пен CO₂ жұбы атқарады.",
    init: function (S, el) { S.q = 1; S.P = null; all(el, "[data-q]").forEach(function (b) { b.onclick = function () { S.q = +b.getAttribute("data-q"); all(el, "[data-q]").forEach(function (z) { pressed(z, z === b); }); S.P = null; S.go(); }; }); },
    size: function (S) { S.P = null; },
    draw: function (c, S, dt) {
      var i, n = 14, T = 1.5;
      if (!S.P) { S.P = []; S.t0 = S.t; S.f = []; S.w = []; S.nx = 2; for (i = 0; i < n; i++) { var nc = S.W < 480 ? 5 : 7; S.P.push({ a: i % 2, gx: ((i % nc) + .5) / nc, gy: Math.floor(i / nc), i: i, b: 0 }); } if (!S.play) S.P.forEach(function (p, j) { if (j < 5) p.a = 1; }); }
      var t = S.t - S.t0; c.fillStyle = W(.24); c.fillRect(0, 70, S.W, S.H); c.strokeStyle = W(.7); c.lineWidth = 3; c.beginPath(); c.moveTo(0, 70); c.lineTo(S.W, 70); c.stroke();
      S.P.forEach(function (p) { p.x = 8 + p.gx * (S.W - 16) + Math.sin(S.t * .8 + p.i * 2) * 5; p.y = (S.W < 480 ? 150 + p.gy * 108 : 190 + p.gy * 128) + (p.i % 3) * 14 + Math.cos(S.t * .7 + p.i) * 9; });
      if (dt) {
        if (t > S.nx) { S.nx = t + T; S.f.push({ x: 30 + Math.random() * (S.W - 60), y: 10, vx: 0, vy: 60 }); if (t > 2 + T * 12) { S.P = null; return; } }
        for (i = S.f.length - 1; i >= 0; i--) { var f = S.f[i], bst = null, bd = 1e9; S.P.forEach(function (p) { if (p.a === (S.q > 0 ? 0 : 1)) { var d = Math.hypot(p.x - f.x, p.y - f.y); if (d < bd) { bd = d; bst = p; } } }); if (bst) { f.x += (bst.x - f.x) / bd * 150 * dt; f.y += (bst.y - f.y) / bd * 150 * dt; if (bd < 26) { bst.a = S.q > 0 ? 1 : 0; bst.b = S.t; if (S.q < 0) S.w.push({ x: f.x, y: f.y, t: S.t }); S.f.splice(i, 1); } } else { if (f.y < 120 + R(i, 7) * 300) f.y += 80 * dt; f.x = cl(f.x + Math.sin(S.t * 2 + i * 2) * 30 * dt, 20, S.W - 20); } }
        S.w = S.w.filter(function (w) { w.y -= 50 * dt; return S.t - w.t < 2.2; });
      }
      var A = 0; S.P.forEach(function (p) { if (!p.a) A++; var k = S.t - p.b; if (p.b && k < .6) { c.globalAlpha = 1 - k / .6; c.strokeStyle = C.hot; c.lineWidth = 4; c.beginPath(); c.arc(p.x, p.y, 28 + k * 40, 0, TAU); c.stroke(); c.globalAlpha = 1; } ball(c, p.a ? "A" : "bl", p.x, p.y, 25); if (p.a) ball(c, "H", p.x + 21, p.y - 17, 10); txt(c, p.a ? "H₂PO₄⁻" : "HPO₄²⁻", p.x, p.y + 44, 15, C.ink, "center", 700); });
      S.w.forEach(function (w) { c.globalAlpha = 1 - (S.t - w.t) / 2.2; K.water(c, w.x, w.y, 11, 0); txt(c, "H₂O", w.x + 34, w.y + 6, 16, C.pa); c.globalAlpha = 1; });
      S.f.forEach(function (f) { if (S.q > 0) ion(c, "H", "", f.x, f.y, 13); else { ball(c, "O", f.x, f.y, 14); ball(c, "H", f.x + 14, f.y - 8, 9); } txt(c, S.q > 0 ? "H⁺" : "OH⁻", f.x + 26, f.y + 6, 17, C.hot, "left", 700); });
      var H = n - A, out = S.q > 0 ? !A : !H, ttl = out ? "буфер таусылды: pH күрт " + (S.q > 0 ? "төмендейді" : "көтеріледі") : "HPO₄²⁻ : H₂PO₄⁻ = " + A + " : " + H + (A && H ? " · pH " + cm(7.21 + Math.log10(A / H), 2) : "");
      tag(c, ttl, S.W / 2, 36, 18, out ? C.hot : C.pa); S.say(t < 2.4 ? 0 : out ? 2 : 1);
    }
  };

  VIZ.s3_cat = function (el) { K.frames(el, [surf, hill]); }; VIZ.s3_salt = function (el) { K.frames(el, [diss, prec, satu]); }; VIZ.s3_buf = function (el) { K.frames(el, [two2, part]); };
  function img(b) { return "data:image/svg+xml," + encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 180"><rect width="320" height="180" fill="#0c1622"/>' + b + "</svg>"); }
  function ci(x, y, r, f) { return '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="' + f + '"/>'; }
  function row(y, n, x0, d, r, f) { var s = ""; for (var i = 0; i < n; i++) s += ci(x0 + i * d, y, r, f); return s; }
  var SX = window.CHB_SIMX = window.CHB_SIMX || [], add = [
    { id: "catal", grp: "Реакция жылдамдығы", t: "Катализатор бетіндегі реакция", short: "Катализатор", d: "CO мен O₂ платина бетінде қалай қосылады: температура, катализатордың улануы, белсендіру энергиясы.", img: img(row(156, 9, 8, 38, 19, "#a9b3bb") + ci(84, 118, 12, "#454e57") + ci(84, 100, 11, "#d4432f") + ci(122, 120, 13, "#d4432f") + ci(216, 60, 11, "#d4432f") + ci(234, 60, 12, "#454e57") + ci(252, 60, 11, "#d4432f") + '<path d="M150 104C176 100 190 90 200 76" fill="none" stroke="#ffb37a" stroke-width="4"/>'), lead: "Катализатор реакцияны қалай жылдамдатады? Температураны өзгертіп, платинаны қорғасынмен «улап» көріңіз.", viz: ["s3_cat"], lesson: ["#phys/f4", "Толық сабақ: «Реакция жылдамдығы және катализ» →"] },
    { id: "salt", grp: "Ерітінділер", t: "Тұздың еруі және тұнбаға түсуі", short: "Тұз және тұнба", d: "Су кристалды қалай бұзады, тұнба қайдан пайда болады, қаныққан ерітінді деген не.", img: img([0, 1, 2].map(function (j) { var s = ""; for (var i = 0; i < 6; i++) s += ci(85 + i * 30, 152 - j * 30, (i + j) % 2 ? 11 : 16, (i + j) % 2 ? "#8f63d6" : "#57b04a"); return s; }).join("") + ci(62, 44, 12, "#8f63d6") + ci(62, 22, 7, "#d4432f") + ci(42, 54, 7, "#d4432f") + ci(82, 54, 7, "#d4432f") + ci(250, 46, 16, "#57b04a") + ci(250, 20, 7, "#d4432f") + ci(226, 58, 7, "#d4432f") + ci(274, 58, 7, "#d4432f")), lead: "Тұзды суға салғанда не болады? Ал екі мөлдір ерітіндіден тұнба қайдан шығады? Иондардың қозғалысын бақылаңыз.", viz: ["s3_salt"], lesson: ["#gen/l11", "Толық сабақ: «Электролиттік диссоциация және pH» →"] },
    { id: "buffer", grp: "Ерітінділер", t: "Буферлік ерітінді: pH неге аз өзгереді?", short: "Буфер", d: "Су мен буферге бірдей қышқыл тамызып, pH-ты салыстырыңыз. H⁺ иондары қайда кететінін көріңіз.", img: img('<path d="M44 40V150H134V40M186 40V150H276V40" fill="none" stroke="#8fa5b3" stroke-width="6"/><rect x="48" y="74" width="82" height="72" fill="#d4432f" opacity=".75"/><rect x="190" y="74" width="82" height="72" fill="#60b058" opacity=".75"/><g font-family="system-ui" font-weight="700" font-size="24" fill="#fff" text-anchor="middle"><text x="89" y="120">pH 3</text><text x="231" y="120">pH 7,2</text></g>' + ci(89, 24, 7, "#d4432f") + ci(231, 24, 7, "#d4432f")), lead: "Қышқыл тамызғанда таза судың pH-ы күрт түседі, ал буфердікі дерлік өзгермейді. Неге?", viz: ["s3_buf"], lesson: ["#gen/l11", "Толық сабақ: «Электролиттік диссоциация және pH» →"] }];
  add.forEach(function (x) { SX.push(x); });
  if (/^#sim/.test(location.hash)) { try { if (typeof window.chbRR === "function") chbRR(); } catch (e) {} }
})();
/* SIM3-END */