/* LECTH-BEGIN */
/* chembilim · V313: әр лекцияның өз басты нысаны (window.CHB_HERO). CHB_TS қаңқасының үстінен жұмыс істейді:
   H.<аты> = { w, h, sz(stage), drag, sp, d(g, o) } — кенепке сызатын тірі модель; o = {t, a (0..1 қадам), s (күй), sel, v, st (cover|plan|end|live), dark, W, H, ya, pi, dt, still}.
   dress(d) — мұқаба (left | top | full), жоспар (grid | orbit | stair | line | side) және қорытынды (list | wide) құрылымын тақырыпқа қарай қояды. */
(function boot(n) {
  if (window.CHB_HERO) return;
  if (!window.CHB_TS) { if ((n || 0) < 600) setTimeout(function () { boot((n || 0) + 1); }, 50); return; }
  var K = CHB_TS, BL = K.BL, OR = K.OR, CY = K.CY, IN = K.IN, MU = K.MU, cl = K.cl, mix = K.mix, c = K.c, TAU = Math.PI * 2, IM = {}, H = {};
  function rnd(i) { var x = Math.sin(i * 127.1 + 11.7) * 43758.5453; return x - Math.floor(x); }
  function ez(x) { x = cl(x); return x * x * (3 - 2 * x); }
  function rr(g, x, y, w, h, r) { g.beginPath(); g.roundRect(x, y, w, h, r); }
  /* мәтін: индекс пен заряд бөлек, кішірейтіп салынады */
  var SUP = "⁰¹²³⁴⁵⁶⁷⁸⁹", SUB = "₀₁₂₃₄₅₆₇₈₉", SM = { "⁺": "+", "⁻": "−" };
  function runs(g, t, s, w) { var R = [], x = 0; String(t).split("").forEach(function (h) { var k = 0, u = h; if (SUP.indexOf(h) >= 0) { k = 1; u = SUP.indexOf(h); } else if (SM[h]) { k = 1; u = SM[h]; } else if (SUB.indexOf(h) >= 0) { k = -1; u = SUB.indexOf(h); } var l = R[R.length - 1]; if (l && l.k === k) l.t += u; else R.push({ k: k, t: String(u) }); }); R.forEach(function (q) { g.font = (w || 700) + " " + (q.k ? s * .64 : s) + 'px "CB Golos",sans-serif'; q.x = x; x += g.measureText(q.t).width + (q.k ? s * .03 : 0); q.f = g.font; }); R.w = x; return R; }
  function tx(g, t, x, y, s, f, al, w) { var R = runs(g, t, s, w), x0 = al === "left" ? x : al === "right" ? x - R.w : x - R.w / 2; g.fillStyle = f; g.textAlign = "left"; g.textBaseline = "middle"; R.forEach(function (q) { g.font = q.f; g.fillText(q.t, x0 + q.x, y - q.k * s * (q.k > 0 ? .3 : .25)); }); }
  function pill(g, t, x, y, s, bg, fg, al) { var w = runs(g, t, s).w + s * 1.3, h = s * 1.8, x0 = al === "left" ? x : al === "right" ? x - w : x - w / 2; rr(g, x0, y - h / 2, w, h, h / 2); g.fillStyle = bg; g.fill(); tx(g, t, x0 + w / 2, y + 1, s, fg); return w; }
  function ball(g, x, y, r, col, t, tc, k) { var a = g.createRadialGradient(x - r * .36, y - r * .42, r * .08, x, y, r); a.addColorStop(0, mix(col, "#FFFFFF", .72)); a.addColorStop(.45, col); a.addColorStop(1, mix(col, "#16263A", .34)); g.beginPath(); g.arc(x, y, r, 0, TAU); g.fillStyle = a; g.fill(); if (t) tx(g, t, x, y + 1, Math.min(r * .78, r * 2.5 / Math.max(2.6, t.length)) * (k || 1), tc || "#fff"); }
  function rot(p, ya, pi) { var x = p[0] * Math.cos(ya) + p[2] * Math.sin(ya), z = -p[0] * Math.sin(ya) + p[2] * Math.cos(ya), y = p[1] * Math.cos(pi) - z * Math.sin(pi); return [x, y, p[1] * Math.sin(pi) + z * Math.cos(pi)]; }
  /* A = [[x, y, z, r, түс, мәтін, мәтін түсі, көрінуі]], B = [[i, j]] — тереңдігіне қарай салады */
  function scene(g, cx, cy, ya, pi, A, B, D) { var P = A.map(function (a) { var p = rot(a, ya, pi), k = D / (D - p[2]); return [cx + p[0] * k, cy + p[1] * k, p[2], a[3] * k, a]; }), L = P.map(function (p) { return [p[2], 0, p]; });
    (B || []).forEach(function (b) { var a1 = A[b[0]], a2 = A[b[1]], v = [0, 1, 2].map(function (i) { return a2[i] - a1[i]; }), ln = Math.hypot(v[0], v[1], v[2]) || 1, pt = function (a, z) { var w = rot([a[0] + v[0] * z, a[1] + v[1] * z, a[2] + v[2] * z], ya, pi), k = D / (D - w[2]); return [cx + w[0] * k, cy + w[1] * k, w[2]]; }, p = pt(a1, a1[3] * .86 / ln), q = pt(a2, -a2[3] * .86 / ln); L.push([(p[2] + q[2]) / 2, 1, p, q, b[2]]); }); L.sort(function (a, b) { return a[0] - b[0]; });
    L.forEach(function (l) { if (l[1]) { var p = l[2], q = l[3]; g.globalAlpha = l[4] == null ? 1 : l[4]; g.lineCap = "round"; g.beginPath(); g.moveTo(p[0], p[1]); g.lineTo(q[0], q[1]); g.lineWidth = 15; g.strokeStyle = "#8D9CAF"; g.stroke(); g.lineWidth = 6; g.strokeStyle = "#DDE4EE"; g.stroke(); g.globalAlpha = 1; } else { var o = l[2], a = o[4]; g.globalAlpha = a[7] == null ? 1 : a[7]; if (g.globalAlpha > .01) ball(g, o[0], o[1], o[3], a[4], a[5], a[6]); g.globalAlpha = 1; } }); return P; }
  function halo(g, x, y, r, dark) { g.beginPath(); g.arc(x, y, r, 0, TAU); g.fillStyle = dark ? "rgba(255,255,255,.07)" : "#E7EEF7"; g.fill(); g.beginPath(); g.arc(x, y, r + 22, 0, TAU); g.strokeStyle = dark ? "rgba(255,255,255,.2)" : "#D2DFF0"; g.lineWidth = 2; g.stroke(); }
  function img(k) { if (!IM[k]) { IM[k] = new Image(); IM[k].src = K.P[k]; } return IM[k]; }

  /* 1 · су тамшысы мен лупа */
  var ION = [["Fe³⁺", OR, .3, .22, "#2B1200"], ["Ca²⁺", "#7FA6F5", -.5, -.05], ["Cl⁻", "#35B46A", .05, -.42], ["HCO₃⁻", "#5E7DE0", -.2, .5], ["Mg²⁺", "#8E7BE0", .56, -.22], ["Na⁺", "#E3A91E", -.42, .3], ["NO₃⁻", "#2A9DB5", .05, .05], ["SO₄²⁻", "#C2548F", .5, .62], ["Ca²⁺", "#7FA6F5", -.08, -.86], ["Cl⁻", "#35B46A", -.68, .16], ["Na⁺", "#E3A91E", .1, .82]];
  H.drop = { sz: function (s) { return s === "cover" ? [800, 690] : [560, 690]; }, sp: .7, d: function (g, o) {
    var full = o.st === "end", R = 236, cx = o.st === "cover" ? 390 : 280, cy = 415, t = o.t, ty = cy - R * 1.62, a = ez(o.a);
    if (o.st === "cover") halo(g, 400, 350, 318);
    function pth() { g.beginPath(); g.moveTo(cx, ty); g.bezierCurveTo(cx + R * .16, cy - R * 1.12, cx + R, cy - R * .56, cx + R, cy + R * .06); g.arc(cx, cy + R * .06, R, 0, Math.PI); g.bezierCurveTo(cx - R, cy - R * .56, cx - R * .16, cy - R * 1.12, cx, ty); }
    var f = g.createLinearGradient(cx - R, ty, cx + R, cy + R); f.addColorStop(0, "#F1F8FF"); f.addColorStop(.5, "#B9D8FB"); f.addColorStop(1, "#6FA6EE"); pth(); g.fillStyle = f; g.fill(); g.strokeStyle = "#7B99C0"; g.lineWidth = 3; g.stroke();
    g.beginPath(); g.ellipse(cx - R * .55, cy - R * .12, 20, 78, .32, 0, TAU); g.fillStyle = "rgba(255,255,255,.75)"; g.fill();
    var P = ION.map(function (z, i) { return [cx + z[2] * R + Math.sin(t * .7 + i * 2) * 9, cy + z[3] * R * .9 + Math.cos(t * .6 + i) * 9]; });
    if (full) { ION.forEach(function (z, i) { ball(g, P[i][0], P[i][1], 37, z[1], z[0], z[4]); }); return; }
    P.forEach(function (p) { g.beginPath(); g.arc(p[0], p[1], 3.2, 0, TAU); g.fillStyle = "rgba(255,255,255,.95)"; g.fill(); });
    var lx = (1 - a) * (cx + Math.sin(t * .55) * 105) + a * (P[0][0] + 8), ly = (1 - a) * (cy - 20 + Math.cos(t * .4) * 95) + a * (P[0][1] - 4), r = 128, k = 2.1, dx = lx - cx > 0 || a > .5 ? 1 : 1;
    g.lineCap = "round"; g.beginPath(); g.moveTo(lx + dx * r * .74, ly + r * .74); g.lineTo(lx + dx * r * 1.42, ly + r * 1.42); g.lineWidth = 30; g.strokeStyle = "#325788"; g.stroke();
    g.save(); g.beginPath(); g.arc(lx, ly, r, 0, TAU); g.clip(); var b = g.createRadialGradient(lx - 40, ly - 50, 10, lx, ly, r); b.addColorStop(0, "#4E75A8"); b.addColorStop(1, "#264266"); g.fillStyle = b; g.fillRect(lx - r, ly - r, 2 * r, 2 * r); g.translate(lx, ly); g.scale(k, k); g.translate(-lx, -ly); ION.forEach(function (z, i) { ball(g, P[i][0], P[i][1], 21, z[1], z[0], z[4]); }); g.restore();
    g.beginPath(); g.arc(lx, ly, r, 0, TAU); g.lineWidth = 13; g.strokeStyle = BL; g.stroke(); g.lineWidth = 3; g.strokeStyle = "#AAC3E4"; g.stroke();
    if (a > .4) { g.globalAlpha = cl((a - .4) * 2.5); pill(g, "Аналит: Fe³⁺", lx, ly - r - 34, 27, OR, "#2B1200"); g.globalAlpha = 1; }
  } };

  /* 2 · бір үлгі, төрт сигнал */
  var HB = [["i1", "Масса", "г"], ["i2", "Көлем", "мл"], ["i3", "Жарық", "A"], ["i4", "Потенциал", "В"]], HP = {"i1": "img/6ce59521eee4d8.webp", "i2": "img/772ba9a25ad872.webp", "i3": "img/a386f9793d572a.webp", "i4": "img/414aa80a0fe379.webp", "i5": "img/d03fe6deb359d9.webp"};
  Object.assign(K.P, HP);
  function pic(g, k, x, y, m) { var q = img(k); if (!q.complete || !q.naturalWidth) return; var z = m / Math.max(q.naturalWidth, q.naturalHeight), w = q.naturalWidth * z, h = q.naturalHeight * z; g.drawImage(q, x - w / 2, y - h / 2, w, h); }
  H.hub = { sz: function (s) { return s === "cover" ? [810, 690] : s === "plan" ? [430, 760] : [520, 690]; }, sp: .5, pre: function () { ["i1", "i2", "i3", "i4", "i5"].forEach(img); }, d: function (g, o) {
    var W = o.W, HH = o.H, pl = o.st === "plan", r = pl ? 100 : 122, cx = W / 2, cy = HH / 2, X = W / 2 - r - 6, Y = HH / 2 - r - 6, B = pl ? 78 : 92; if (o.st === "cover") halo(g, cx, cy, 250);
    [[-1, -1], [1, -1], [-1, 1], [1, 1]].forEach(function (s, i) { var x = cx + s[0] * X, y = cy + s[1] * Y, on = o.st === "cover" ? ez(o.a * 4 - i) : 1; g.beginPath(); g.moveTo(cx, cy); g.lineTo(x, y); g.lineWidth = 4; g.strokeStyle = "#B7C9E0"; g.setLineDash([3, 12]); g.lineCap = "round"; g.stroke(); g.setLineDash([]); var k = (o.t * .45 + i * .25) % 1; if (!o.still) ball(g, cx + (x - cx) * k, cy + (y - cy) * k, 9, CY);
      g.save(); g.shadowColor = "rgba(40,60,95,.18)"; g.shadowBlur = 22; g.shadowOffsetY = 8; g.beginPath(); g.arc(x, y, r, 0, TAU); var f = g.createLinearGradient(x, y - r, x, y + r); f.addColorStop(0, "#FFFFFF"); f.addColorStop(1, "#E9F0F8"); g.fillStyle = f; g.fill(); g.restore(); if (on > .02) { g.globalAlpha = on; g.lineWidth = 4; g.strokeStyle = BL; g.stroke(); g.globalAlpha = 1; }
      pic(g, HB[i][0], x, y - r * .14 + (o.still ? 0 : Math.sin(o.t * 1.1 + i * 1.6) * 3), r * 1.46); tx(g, HB[i][1], x, y + r * .73, r * .2, IN); if (on > .02 && o.st === "cover") { g.globalAlpha = on; pill(g, "сигнал: " + HB[i][2], x, y + (s[1] < 0 ? r + 6 : -r - 2), 22, BL, "#fff"); g.globalAlpha = 1; } });
    g.save(); g.shadowColor = "rgba(40,60,95,.2)"; g.shadowBlur = 24; g.shadowOffsetY = 8; g.beginPath(); g.arc(cx, cy, B, 0, TAU); g.fillStyle = "#D7E5F4"; g.fill(); g.restore(); g.lineWidth = 4; g.strokeStyle = "#fff"; g.stroke(); pic(g, "i5", cx, cy - B * .14, B * 1.28); tx(g, "үлгі", cx, cy + B * .7, 24, IN);
  } };

  /* 3 · сұрыптау: әр ион өз сатысында қалады */
  var SV = [["HCl", "II", "Ag⁺", "#B8C2CE", "#203147"], ["H₂SO₄", "III", "Ba²⁺", "#7DBB4C", "#12310A"], ["артық NaOH", "IV", "Al³⁺", "#2FB6DE", "#06303F"], ["NaOH не NH₃", "V", "Fe³⁺", "#B4622E"], ["артық NH₃", "VI", "Cu²⁺", "#1E3FA8"], ["реагенті жоқ", "I", "Na⁺", "#F2B01E", "#3A2600"]];
  H.sieve = { sz: function (s) { return s === "cover" ? [760, 690] : [560, 690]; }, sp: .26, d: function (g, o) {
    var cv = o.st === "cover", W = o.W, a = o.a, x0 = 76, rh = 103, y0 = 112, N = cv ? 4 : 2, PX = 24, r = 27;
    rr(g, PX, 6, 104, y0 + rh * 5 + 74 - 6, 30); g.fillStyle = "#E5ECF6"; g.fill(); g.strokeStyle = "#A5BAD6"; g.lineWidth = 4; g.stroke();
    SV.forEach(function (s, i) { var y = y0 + i * rh; rr(g, 150, y, W - 156, 80, 20); g.fillStyle = "#fff"; g.fill(); g.strokeStyle = "#D2DFF0"; g.lineWidth = 2.5; g.stroke(); rr(g, 116, y + 22, 46, 36, 0); g.fillStyle = "#E5ECF6"; g.fill(); tx(g, s[1] + " топ", 180, y + 27, 23, BL, "left"); tx(g, s[0], 180, y + 56, 21, MU, "left", 600); });
    for (var i = 0; i < SV.length; i++) for (var k = 0; k < N; k++) { var s = SV[i], id = i * N + k, ord = (id * 7 + 3) % (SV.length * N), T = cl((a * 1.75 - ord / (SV.length * N) * .75) / 1), sy = 40 + (ord % 12) * 47 + Math.sin(o.t * 1.3 + id) * 5, sx = x0 + (rnd(id) - .5) * 44 + Math.cos(o.t + id) * 4, ty = y0 + i * rh + 40, tx0 = W - 46 - k * 62, d = ez(T / .55), e = ez((T - .5) / .5), x = sx + (x0 - sx) * d, y = sy + (ty - sy) * d; x += (tx0 - x) * e; ball(g, x, y, r, s[3], s[2], s[4]); }
  } };

  /* 4 · сұйылту қатары */
  H.rack = { sz: function (s, p) { return [p ? 860 : 1430, 372]; }, sp: .34, d: function (g, o) {
    var N = 6, W = o.W, st = W / N, nr = W < 1000, L = ["10⁻³", "10⁻⁴", "10⁻⁵", "10⁻⁶", "10⁻⁷", "10⁻⁸"], A = [.92, .6, .3, .11, 0, 0], i;
    for (i = 0; i < N; i++) { var x = st * (i + .5), on = i ? ez(o.a * N - i + .4) : 1, tw = nr ? 86 : 104, y = 6, h = 276, lv = 74;
      rr(g, x - tw / 2, y, tw, h, [10, 10, tw / 2, tw / 2]); g.save(); g.clip(); g.fillStyle = "#F7F9FC"; g.fillRect(x - tw / 2, y, tw, h); g.fillStyle = "#E4EAF3"; g.fillRect(x - tw / 2, y + lv, tw, h); g.globalAlpha = A[i] * on; g.fillStyle = "#B8101C"; g.fillRect(x - tw / 2, y + lv, tw, h); g.globalAlpha = 1; g.fillStyle = "rgba(255,255,255,.55)"; g.fillRect(x - tw / 2 + 14, y + 12, 12, h - 60); g.beginPath(); g.ellipse(x, y + lv, tw / 2, 9, 0, 0, TAU); g.fillStyle = "rgba(255,255,255,.45)"; g.fill();
      for (var k = 0; k < Math.max(1, 11 - i * 2); k++) if (on > .3) { g.beginPath(); g.arc(x + (rnd(i * 20 + k) - .5) * (tw - 32) + Math.sin(o.t + k) * 4, y + lv + 26 + rnd(i * 9 + k * 3) * 140 + Math.cos(o.t * .8 + k * 2) * 5, 5.5, 0, TAU); g.fillStyle = OR; g.fill(); } g.restore();
      rr(g, x - tw / 2, y, tw, h, [10, 10, tw / 2, tw / 2]); g.strokeStyle = "#A5BAD6"; g.lineWidth = 4; g.stroke(); rr(g, x - tw / 2 - 8, y - 4, tw + 16, 14, 7); g.fillStyle = "#D5E0EE"; g.fill(); g.strokeStyle = "#A5BAD6"; g.lineWidth = 2.5; g.stroke(); tx(g, L[i] + (nr ? "" : " г/мл"), x, 318, nr ? 34 : 27, IN);
      if (i < N - 1 && !nr) { var ax = x + st / 2; g.beginPath(); g.moveTo(ax - 32, 128); g.lineTo(ax + 30, 128); g.moveTo(ax + 18, 116); g.lineTo(ax + 30, 128); g.lineTo(ax + 18, 140); g.strokeStyle = BL; g.lineWidth = 4; g.lineCap = "round"; g.stroke(); tx(g, "× 10", ax, 102, 22, BL); } }
    var z = ez(o.a * 3 - 2); if (z > .01) { var lx = st * 4; g.globalAlpha = z; g.beginPath(); g.moveTo(lx, 150); g.lineTo(lx, 334); g.setLineDash([9, 8]); g.strokeStyle = "#C4420A"; g.lineWidth = 4; g.stroke(); g.setLineDash([]); g.globalAlpha = 1; g.globalAlpha = z; tx(g, "түс көрінеді", lx - 14, 356, 22, "#A63606", "right"); tx(g, "ион бар, түс жоқ", lx + 14, 356, 22, "#A63606", "left"); g.globalAlpha = 1; }
  } };

  /* 5 · екі жаққа өту: тепе-теңдік тоқтап тұрған жоқ */
  H.cham = { sz: function (s, p) { return [p ? 860 : 1430, 372]; }, sp: 9, d: function (g, o) {
    var s = o.s, W = o.W, HH = 300, y0 = 60, M = W / 2, i, N = 42, G = 58; if (!s.b) { s.b = []; for (i = 0; i < N; i++) s.b.push({ r: 0, x: 30 + rnd(i) * (M - G - 60), y: y0 + 30 + rnd(i + 50) * (HH - 60), vx: (rnd(i + 90) - .5) * 210, vy: (rnd(i + 130) - .5) * 210 }); s.f = [0, 0]; }
    function step(dt) { s.b.forEach(function (b, j) { if (b.go) { b.x += b.go * (Math.abs(b.x - M) > G + 40 ? 520 : 300) * dt; b.y += (b.ty - b.y) * Math.min(1, dt * 6); var e = b.go > 0 ? M + G + 26 : M - G - 26; if ((b.x - e) * b.go > 0) { b.x = e; b.r = b.go > 0 ? 1 : 0; b.vx = b.go * (70 + rnd(j) * 70); b.go = 0; } return; } b.x += b.vx * dt; b.y += b.vy * dt; var lo = b.r ? M + G + 24 : 24, hi = b.r ? W - 24 : M - G - 24; if (b.x < lo) { b.x = lo; b.vx = Math.abs(b.vx); } if (b.x > hi) { b.x = hi; b.vx = -Math.abs(b.vx); } if (b.y < y0 + 24) { b.y = y0 + 24; b.vy = Math.abs(b.vy); } if (b.y > y0 + HH - 24) { b.y = y0 + HH - 24; b.vy = -Math.abs(b.vy); }
      if (o.a > .5 && Math.random() < (b.r ? .2 : .4) * dt) { b.go = b.r ? -1 : 1; b.ty = y0 + HH / 2 + (b.r ? 1 : -1) * (24 + Math.random() * 50); } }); }
    if (o.still || o.st !== "cover") { if (!s.k) { s.k = 1; for (i = 0; i < 700; i++) step(.05); } } if (o.dt && !o.still) step(o.dt);
    [[0, M - G], [M + G, M - G]].forEach(function (z, k) { rr(g, z[0] + 2, y0, z[1] - 4, HH, 28); g.fillStyle = k ? "#FFF1E4" : "#EAF0F8"; g.fill(); g.strokeStyle = k ? "#F3B27C" : "#A5BAD6"; g.lineWidth = 4; g.stroke(); }); g.fillStyle = "#EEF2F7"; g.fillRect(M - G - 2, y0 + 54, 2 * G + 4, HH - 108);
    var ar = function (y, d, q) { g.beginPath(); g.moveTo(M - d * 42, y); g.lineTo(M + d * 42, y); g.moveTo(M + d * 28, y - 11); g.lineTo(M + d * 42, y); g.lineTo(M + d * 28, y + 11); g.strokeStyle = q; g.lineWidth = 6; g.lineCap = "round"; g.lineJoin = "round"; g.stroke(); }; ar(y0 + 34, 1, BL); ar(y0 + HH - 34, -1, "#C4600E");
    var n = [0, 0]; s.b.forEach(function (b) { n[b.r]++; ball(g, b.x, b.y, 20, b.r ? OR : BL, b.r ? "B" : "A", b.r ? "#2B1200" : "#fff"); }); tx(g, "A: " + n[0], 10, 28, 34, BL, "left"); tx(g, "B: " + n[1], W - 10, 28, 34, "#B5500A", "right"); tx(g, "A ⇌ B", M, 28, 34, IN);
  } };

  /* 6 · иондық атмосфера */
  var CI = [["Na⁺", 1], ["Ca²⁺", 2], ["Al³⁺", 3]];
  H.cloud = { w: 700, h: 700, drag: 1, sp: .5, d: function (g, o) {
    var z = o.sel == null ? 2 : CI[o.sel][1], A = [[0, 0, 0, 62, OR, CI[z - 1][0], "#2B1200"]], i, k = 1 - .34 * ez(o.a) - .05 * (z - 2), nn = 26 + z * 5, D = o.dark; var f = g.createRadialGradient(350, 350, 30, 350, 350, 330); f.addColorStop(0, D ? "rgba(108,190,214,.5)" : "rgba(56,150,245,.42)"); f.addColorStop(1, "rgba(56,160,245,0)"); g.fillStyle = f; g.fillRect(0, 0, 700, 700);
    for (i = 0; i < nn + 13; i++) { var an = i < nn, u = rnd(i + 3), th = rnd(i + 40) * TAU + o.t * (.1 + .16 * rnd(i + 7)) * (i % 2 ? 1 : -1), ph = Math.acos(2 * rnd(i + 80) - 1), R = (an ? 108 + 200 * Math.pow(u, 1.25) : 225 + 95 * u) * k + Math.sin(o.t * .9 + i) * 7; A.push([R * Math.sin(ph) * Math.cos(th), R * Math.cos(ph), R * Math.sin(ph) * Math.sin(th), an ? 21 : 18, an ? "#38B6F0" : "#E08A4A", an ? "−" : "+", an ? "#04243A" : "#fff"]); }
    [1, .64].forEach(function (q) { g.beginPath(); g.arc(350, 350, 318 * k * q, 0, TAU); g.setLineDash([4, 12]); g.lineWidth = 2.5; g.strokeStyle = D ? "rgba(255,255,255,.45)" : "#A5BAD6"; g.stroke(); g.setLineDash([]); }); A.forEach(function (a, i) { if (!i) return; var p = rot(a, o.ya + o.t * .12, o.pi); if (p[2] > 0) a[7] = .12 + .88 * ez((Math.hypot(p[0], p[1]) - 58) / 40); }); scene(g, 350, 350, o.ya + o.t * .12, o.pi, A, null, 1100);
  } };

  /* 7 · протон секіреді: [атомдар], соңғы H — беретін протон (+x жағында) */
  var EL = { H: ["#F1F4F8", 27, "#203147"], O: ["#D9333B", 46], N: ["#577CAC", 47], C: ["#4A5470", 45], Cl: ["#2FA55C", 58] };
  var DN = [{ n: ["HCl", "Cl⁻"], a: [["Cl", 0, 0, 0]], h: [96, 0, 0] }, { n: ["CH₃COOH", "CH₃COO⁻"], a: [["C", -128, 20, 0], ["C", -48, -22, 0], ["O", -46, -104, 0], ["O", 24, 28, 0], ["H", -190, -26, 24], ["H", -134, 76, 46], ["H", -140, 56, -58]], b: [[0, 1], [1, 2], [1, 3], [0, 4], [0, 5], [0, 6]], h: [98, 6, 0], at: 3 }, { n: ["NH₄⁺", "NH₃"], a: [["N", 0, 0, 0], ["H", -44, -80, 14], ["H", -52, 66, 30], ["H", -58, 8, -74]], b: [[0, 1], [0, 2], [0, 3]], h: [80, 0, 0] }, { n: ["HCO₃⁻", "CO₃²⁻"], a: [["C", -44, 0, 0], ["O", -86, -76, 0], ["O", -86, 76, 0], ["O", 34, 0, 0]], b: [[0, 1], [0, 2], [0, 3]], h: [112, 0, 0], at: 3 }, { n: ["H₂O", "OH⁻"], a: [["O", 0, 0, 0], ["H", -32, 72, 0]], b: [[0, 1]], h: [80, 0, 0] }];
  var AC = [{ n: ["H₂O", "H₃O⁺"], a: [["O", 0, 0, 0], ["H", 40, -62, 26], ["H", 40, 62, 26]], b: [[0, 1], [0, 2]], s: [-80, 0, 0] }, { n: ["NH₃", "NH₄⁺"], a: [["N", 0, 0, 0], ["H", 44, -80, 14], ["H", 52, 66, 30], ["H", 58, 8, -74]], b: [[0, 1], [0, 2], [0, 3]], s: [-80, 0, 0] }];
  H.proton = { sz: function (s, p) { return s === "cover" && !p ? [1430, 372] : [520, 690]; }, sp: .75, d: function (g, o) {
    var v = o.H > o.W, X = o.sel == null, D = DN[X ? 4 : o.sel], A = AC[X ? 1 : 0], k = v ? 1.02 : 1.18, C1 = v ? [o.W / 2, 165] : [420, 172], C2 = v ? [o.W / 2, 505] : [1010, 172], w = Math.sin(o.t * .7) * .3, s = o.s, p = ez(o.a);
    if (o.a > .99 && !o.still) { s.q = (s.q || 0) + o.dt; var u = s.q % 7; p = u < 2.6 ? 1 : u < 3.4 ? 1 - ez((u - 2.6) / .8) : u < 5.6 ? 0 : ez((u - 5.6) / .8); if (o.sel === 0) p = 1; }
    function T(q) { var r = rot([q[0] * k, q[1] * k, q[2] * k], 0, 0), y = r[1] * Math.cos(w) - r[2] * Math.sin(w), z = r[1] * Math.sin(w) + r[2] * Math.cos(w); return v ? [-y, r[0], z] : [r[0], y, z]; }
    function mol(m, C) { halo(g, C[0], C[1], v ? 150 : 158); var P = m.a.map(function (a) { var e = EL[a[0]], q = T([a[1], a[2], a[3]]); return [q[0], q[1], q[2], e[1] * k, e[0], a[0], e[2]]; }); scene(g, C[0], C[1], 0, 0, P, m.b, 1400); }
    var a = T(D.h), b = T(A.s), h1 = [C1[0] + a[0], C1[1] + a[1]], h2 = [C2[0] + b[0], C2[1] + b[1]]; var at = D.a[D.at || 0], q0 = T([at[1], at[2], at[3]]);
    function bond(x1, y1, x2, y2, al) { g.globalAlpha = al; g.lineCap = "round"; g.beginPath(); g.moveTo(x1, y1); g.lineTo(x2, y2); g.lineWidth = 15; g.strokeStyle = "#8D9CAF"; g.stroke(); g.lineWidth = 6; g.strokeStyle = "#DDE4EE"; g.stroke(); g.globalAlpha = 1; }
    halo(g, C1[0], C1[1], v ? 150 : 158); halo(g, C2[0], C2[1], v ? 150 : 158); if (p < .1) bond(C1[0] + q0[0], C1[1] + q0[1], h1[0], h1[1], 1 - p * 10); if (p > .9) bond(C2[0], C2[1], h2[0], h2[1], p * 10 - 9);
    var hh = halo; halo = function () {}; mol(D, C1); mol(A, C2); halo = hh;
    var bx = (h1[0] + h2[0]) / 2 + (v ? 120 : 0), by = (h1[1] + h2[1]) / 2 - (v ? 0 : 130); g.beginPath(); g.moveTo(h1[0], h1[1]); g.quadraticCurveTo(bx, by, h2[0], h2[1]); g.setLineDash([4, 12]); g.lineWidth = 4; g.strokeStyle = "#B2C6E0"; g.stroke(); g.setLineDash([]); var x = (1 - p) * (1 - p) * h1[0] + 2 * p * (1 - p) * bx + p * p * h2[0], y = (1 - p) * (1 - p) * h1[1] + 2 * p * (1 - p) * by + p * p * h2[1]; var gl = g.createRadialGradient(x, y, 8, x, y, 62); gl.addColorStop(0, "rgba(255,138,43,.6)"); gl.addColorStop(1, "rgba(255,138,43,0)"); g.fillStyle = gl; g.fillRect(x - 62, y - 62, 124, 124); ball(g, x, y, 31, OR, p > .06 && p < .94 ? "H⁺" : "H", "#2B1200");
    var n1 = D.n[p > .5 ? 1 : 0], n2 = A.n[p > .5 ? 1 : 0]; if (v) { tx(g, n1, 6, 26, 34, BL, "left"); tx(g, n2, 6, o.H - 24, 34, BL, "left"); } else { tx(g, n1, C1[0] - 200, 150, 46, BL, "right"); tx(g, p > .5 ? "қышқылдың жұбы" : "қышқыл: H⁺ береді", C1[0] - 200, 200, 24, MU, "right", 600); tx(g, n2, C2[0] + 200, 150, 46, BL, "left"); tx(g, p > .5 ? "негіздің жұбы" : "негіз: H⁺ алады", C2[0] + 200, 200, 24, MU, "left", 600); }
  } };

  /* 9 · бес тұз pH шкаласында */
  var ST = [["AlCl₃", 3], ["NH₄Cl", 5.1], ["NaCl", 7], ["CH₃COONa", 8.9], ["Na₂CO₃", 11.6]];
  H.scale = { sz: function (s, p) { return [p ? 860 : 1430, 372]; }, sp: .55, d: function (g, o) {
    var x0 = 60, w = o.W - 120, y = 272, X = function (p) { return x0 + p / 14 * w; }, i, f = g.createLinearGradient(x0, 0, x0 + w, 0), a = ez(o.a); for (i = 0; i <= 14; i++) f.addColorStop(i / 14, K.uni(i)[0]); rr(g, x0, y, w, 46, 23); g.fillStyle = f; g.fill(); for (i = 0; i <= 14; i++) tx(g, String(i), X(i), y + 74, 26, i === 7 ? BL : MU); tx(g, "қышқыл", x0, y - 24, 24, "#B23A22", "left"); tx(g, "сілтілі", x0 + w, y - 24, 24, "#4A2C9A", "right");
    ST.forEach(function (s, k) { var ord = [1, 3, 4, 2, 0][k], p = 7 + (s[1] - 7) * a, px = X(p), py = 24 + ord * 47, col = K.uni(p)[0]; g.beginPath(); g.moveTo(px, py + 20); g.lineTo(px, y + 4); g.lineWidth = 4; g.strokeStyle = mix(col, "#203147", .25); g.stroke(); ball(g, px, y + 23, 17, "#FFFFFF"); });
    ST.forEach(function (s, k) { var ord = [1, 3, 4, 2, 0][k], p = 7 + (s[1] - 7) * a; pill(g, s[0] + (a > .97 ? "  " + c(s[1], 1) : ""), X(p), 24 + ord * 47, 25, mix(K.uni(p)[0], "#203147", .34), "#fff"); });
  } };

  /* 10 · кристалл торы (AgCl, NaCl типті тор): иондар бір-бірден орнына отырады */
  var LT = (function () { var L = [], x, y, z; for (x = 0; x < 4; x++) for (y = 0; y < 4; y++) for (z = 0; z < 4; z++) L.push([x - 1.5, y - 1.5, z - 1.5, (x + y + z) % 2]); L.forEach(function (a, i) { a[4] = Math.hypot(a[0], a[1], a[2]) + rnd(i) * .3; }); return L.sort(function (a, b) { return a[4] - b[4]; }); })();
  H.latt = { w: 700, h: 700, drag: 1, sp: .3, d: function (g, o) {
    var n = o.v != null ? o.v : 8 + 56 * o.a, s = o.s, d = 82; if (s.n == null) s.n = n; s.n += (n - s.n) * (o.still ? 1 : 1 - Math.exp(-o.dt * 5)); if (!o.dark) halo(g, 350, 350, 310); else { var f = g.createRadialGradient(350, 350, 20, 350, 350, 340); f.addColorStop(0, "rgba(108,190,214,.36)"); f.addColorStop(1, "rgba(108,190,214,0)"); g.fillStyle = f; g.fillRect(0, 0, 700, 700); }
    var A = LT.map(function (a, i) { var e = ez(s.n - i), th = rnd(i + 5) * TAU + o.t * .25 * (i % 2 ? 1 : -1), ph = Math.acos(2 * rnd(i + 31) - 1), R = 285 + 30 * rnd(i + 9), out = [R * Math.sin(ph) * Math.cos(th), R * Math.cos(ph) * .94, R * Math.sin(ph) * Math.sin(th)], q = [0, 1, 2].map(function (j) { return out[j] * (1 - e) + a[j] * d * e; }), dim = i % 2 && e < .02 && o.st !== "live" ? 0 : 1, pp = rot([0, 0, 0], 0, 0); return [q[0], q[1], q[2], (a[3] ? 37 : 28) * (.62 + .38 * e), a[3] ? CY : "#E7EAEE", a[3] ? "Cl⁻" : "Ag⁺", "#203147", dim * (o.v != null && i > s.n + 14 ? 0 : 1)]; });
    scene(g, 350, 350, o.ya + .62 + o.t * .14, o.pi + .42, A, null, 1250);
  } };

  /* 11 · сіркедегі жұмыртқа */
  H.egg = { sz: function (s) { return s === "cover" ? [760, 700] : [560, 690]; }, sp: .5, pre: function () { img("egg"); }, d: function (g, o) {
    var W = o.W, im = img("egg"), k = o.st === "cover" ? .94 : .86, w = 531 * k, h = 620 * k, x = (W - w) / 2, y = 32, R = Math.min(W / 2 - 4, 344), cy = y + h / 2 + 6; g.save(); g.beginPath(); g.arc(W / 2, cy, Math.min(R, 312), 0, TAU); g.fillStyle = "#EBF1F8"; g.fill(); g.clip(); g.globalCompositeOperation = "multiply"; if (im.complete && im.naturalWidth) g.drawImage(im, x, y, w, h); g.restore();
    var N = Math.round(12 + 40 * o.a), i; for (i = 0; i < N; i++) { var T = (o.t * (.16 + .16 * rnd(i)) + rnd(i + 20)) % 1, an = .15 + rnd(i + 60) * (Math.PI - .3), sx = 248 + Math.cos(an) * 150, sy = 300 + Math.sin(an) * 148, px = sx + (sx < 248 ? -1 : 1) * T * 26 + Math.sin(o.t * 2 + i) * 4, py = sy - (sy - 252) * T; if (Math.hypot(px - 248, (py - 285) * .98) < 138 && py < 330) px += (px < 248 ? -1 : 1) * 30; px = cl(px, 40, 462); g.beginPath(); g.arc(x + px * k, y + py * k, 3 + 5 * rnd(i + 9) * (.5 + T), 0, TAU); g.fillStyle = "rgba(255,255,255,.85)"; g.fill(); g.lineWidth = 2; g.strokeStyle = "rgba(80,110,160,.7)"; g.stroke(); }
    var z = ez(o.a * 2 - 1); if (z > .01) { g.globalAlpha = z; pill(g, "CO₂ ↑", W / 2 + 6, y + 44, 30, BL, "#fff"); pill(g, "CaCO₃ + 2H⁺ → Ca²⁺ + CO₂↑ + H₂O", W / 2, y + h + 24, o.st === "cover" ? 27 : 25, "#fff", IN); g.globalAlpha = 1; }
  } };

  /* 12 · потенциал баспалдағы: электрон төмен түседі */
  var SE = [["Zn²⁺/Zn", -.76], ["H⁺/H₂", 0], ["Cu²⁺/Cu", .34], ["Fe³⁺/Fe²⁺", .77], ["MnO₄⁻/Mn²⁺", 1.51]];
  H.stair = { sz: function (s) { return s === "plan" ? [1068, 744] : s === "cover" ? [820, 690] : [600, 690]; }, sp: .3, d: function (g, o) {
    var W = o.W, n = 5, sw = W / n, Y = function (i) { return 150 + (SE[i][1] + .76) / 2.27 * 390; }, i, a = o.a, s = o.s, cv = o.st === "cover";
    if (o.st === "plan") { var U = o.still ? 2 : (o.t * .75) % 7, J = Math.min(5, Math.floor(U)), k0 = U >= 5 ? 0 : ez(U - J), X0 = function (i) { return 601 + 78 * i; }, Y0 = function (i) { return 32 + 119.3 * i - 27; }, xx = X0(J) + 78 * k0, y3 = Y0(J) + (J < 5 ? 119.3 : 0) * k0 - 170 * k0 * (1 - k0); g.globalAlpha = U > 6.6 ? (7 - U) * 2.5 : 1; ball(g, xx, y3, 27, CY, "e⁻", "#04243A"); g.globalAlpha = 1; return; }
    for (i = 0; i < n; i++) { var y = Y(i), f = g.createLinearGradient(0, y, 0, 690); f.addColorStop(0, mix("#83A8D8", "#325788", i / 4)); f.addColorStop(1, mix("#BED1EA", "#6387B5", i / 4)); rr(g, i * sw + 3, y, sw - 6, 690 - y, [14, 14, 0, 0]); g.fillStyle = f; g.fill(); g.fillStyle = "rgba(255,255,255,.35)"; rr(g, i * sw + 3, y, sw - 6, 9, [14, 14, 0, 0]); g.fill(); tx(g, SE[i][0], (i + .5) * sw, y + 42, cv ? 23 : 17, "#fff"); tx(g, (SE[i][1] > 0 ? "+" : "") + c(SE[i][1], SE[i][1] ? 2 : 0) + (cv ? " В" : ""), (i + .5) * sw, y + 78, cv ? 29 : 23, "#fff"); }
    if (a > .99 && !o.still) { s.q = (s.q || 0) + o.dt; } var u = a * 4; if (s.q) { u = s.q % 7.5; u = u < 2.2 ? 4 : cl((u - 2.8) * .95, 0, 4); } if (o.st === "end") u = 4; var j = Math.min(3, Math.floor(u)), k = u - j, x1 = (j + .5) * sw, x2 = x1 + sw, y1 = Y(j) - 32, y2 = Y(j + 1) - 32, e = k, x = x1 + (x2 - x1) * e, yy = y1 + (y2 - y1) * e - 4 * 62 * e * (1 - e) * 1.0; if (!(k > 0 && k < 1)) yy += -Math.abs(Math.sin(o.t * 2.4)) * 9;
    for (i = 1; i < 7; i++) { var uu = Math.max(0, u - i * .07), jj = Math.min(3, Math.floor(uu)), kk = uu - jj; if (uu < u && u % 1) { g.globalAlpha = .28 - i * .04; g.beginPath(); g.arc((jj + .5 + kk) * sw, Y(jj) - 32 + (Y(jj + 1) - Y(jj)) * kk - 248 * kk * (1 - kk), 26 - i * 2, 0, TAU); g.fillStyle = CY; g.fill(); } } g.globalAlpha = 1;
    var gl = g.createRadialGradient(x, yy, 10, x, yy, 80); gl.addColorStop(0, "rgba(108,190,214,.7)"); gl.addColorStop(1, "rgba(108,190,214,0)"); g.fillStyle = gl; g.fillRect(x - 80, yy - 80, 160, 160); ball(g, x, yy, 32, CY, "e⁻", "#04243A"); if (cv) { tx(g, "оңай береді", sw * .5, 38, 24, MU, "center", 600); tx(g, "күшті тартады", W - 6, Y(4) - 226, 24, MU, "right", 600); }
  } };

  /* 13 · [Cu(NH₃)₄]²⁺ */
  H.cplx = { w: 700, h: 700, drag: 1, sp: .28, d: function (g, o) {
    var n = o.v != null ? o.v : 4 * o.a, s = o.s; if (o.st === "end" || o.st === "plan") n = 4; if (s.n == null) s.n = n; s.n += (n - s.n) * (o.still ? 1 : 1 - Math.exp(-o.dt * 6)); var f = ez(s.n / 4), A = [[0, 0, 0, 70, mix("#7DB9EE", "#1E3FA8", f), "Cu²⁺", f < .4 ? "#203147" : "#fff"]], B = [], i, k; var gl = g.createRadialGradient(350, 350, 30, 350, 350, 340); gl.addColorStop(0, o.dark ? "rgba(120,170,255,.5)" : "rgba(90,140,205,.34)"); gl.addColorStop(1, "rgba(90,140,205,0)"); g.fillStyle = gl; g.fillRect(0, 0, 700, 700);
    for (i = 0; i < 4; i++) { var e = ez(s.n - i), an = i * Math.PI / 2 + .3 + (1 - e) * (.8 + Math.sin(o.t * .5 + i) * .3), r = 178 + (1 - e) * 92, x = Math.cos(an), z = Math.sin(an), yy = (1 - e) * (i % 2 ? 1 : -1) * 70, al = .35 + .65 * e, b = A.length; A.push([x * r, yy, z * r, 45, "#2F6BE8", "N", "#fff", al]); if (e > .05) B.push([0, b, e]); for (k = 0; k < 3; k++) { var q = k * TAU / 3 + o.t * .5 + i, u = 34, v = 48; A.push([x * (r + u) - z * Math.cos(q) * v, yy + Math.sin(q) * v, z * (r + u) + x * Math.cos(q) * v, 24, "#F4F8FC", "H", "#203147", al]); B.push([b, b + 1 + k, al]); } }
    scene(g, 350, 350, o.ya + o.t * .2, o.pi - .5, A, B, 1150);
  } };

  /* 14 · тамшылық тақта */
  var SW = [["Cl⁻", "AgNO₃", "#FFFFFF"], ["Br⁻", "AgNO₃", "#F3E3A8"], ["I⁻", "AgNO₃", "#F2C82E"], ["SO₄²⁻", "BaCl₂", "#FFFFFF"], ["CO₃²⁻", "HCl", null], ["S²⁻", "AgNO₃", "#17181E"]];
  H.spot = { sz: function (s) { return s === "cover" ? [810, 690] : [520, 730]; }, sp: .3, d: function (g, o) {
    var cv = o.st === "cover", nx = cv ? 3 : 2, ny = 6 / nx, W = o.W, HH = o.H, cw = (W - 30) / nx, ch = (HH - 24) / ny, R = cv ? 106 : 78, i, k; g.shadowColor = "rgba(11,27,74,.28)"; g.shadowBlur = 40; g.shadowOffsetY = 16; rr(g, 4, 2, W - 8, HH - 18, 40); var f = g.createLinearGradient(0, 0, W, HH); f.addColorStop(0, "#50729F"); f.addColorStop(1, "#304C70"); g.fillStyle = f; g.fill(); g.shadowColor = "transparent"; g.shadowBlur = 0; g.shadowOffsetY = 0;
    SW.forEach(function (s, i) { var x = 15 + cw * (i % nx + .5), y = 6 + ch * (Math.floor(i / nx) + .5) - (cv ? 34 : 30), e = cl(o.a * 7 - i), p = ez((e - .4) / .6), w = g.createRadialGradient(x - 20, y - 30, 10, x, y, R); w.addColorStop(0, "#5E83F0"); w.addColorStop(1, "#3D5D86"); g.beginPath(); g.arc(x, y, R, 0, TAU); g.fillStyle = w; g.fill(); g.lineWidth = 6; g.strokeStyle = "#A4BDDE"; g.stroke();
      g.save(); g.beginPath(); g.arc(x, y, R - 4, 0, TAU); g.clip(); if (s[2]) { g.globalAlpha = p; var q = g.createRadialGradient(x, y, 4, x, y, R * (.35 + .6 * p)); q.addColorStop(0, s[2]); q.addColorStop(.72, s[2]); q.addColorStop(1, s[2] + "00"); g.fillStyle = q; g.fillRect(x - R, y - R, 2 * R, 2 * R); for (k = 0; k < 46; k++) { var an = rnd(k + i * 50) * TAU, rr0 = Math.sqrt(rnd(k * 3 + i)) * R * .82 * p; g.beginPath(); g.arc(x + Math.cos(an) * rr0, y + Math.sin(an) * rr0, 3 + 4 * rnd(k), 0, TAU); g.fillStyle = mix(s[2], i === 5 ? "#5A6076" : "#7C8AB0", .22); g.fill(); } g.globalAlpha = 1; } else for (k = 0; k < 26 * p; k++) { var T = (o.t * (.5 + rnd(k)) + rnd(k + 9)) % 1, a2 = rnd(k + 70) * TAU, r2 = Math.sqrt(rnd(k + 33)) * R * .78; g.globalAlpha = 1 - T * T; g.beginPath(); g.arc(x + Math.cos(a2) * r2, y + Math.sin(a2) * r2, 4 + T * 12, 0, TAU); g.fillStyle = "rgba(255,255,255,.3)"; g.fill(); g.lineWidth = 2.5; g.strokeStyle = "#fff"; g.stroke(); } g.globalAlpha = 1; g.restore();
      if (e > 0 && e < .45) { var z = e / .45; ball(g, x, y, 34 - 18 * z, "#E5ECF6"); g.beginPath(); g.arc(x, y, 30 + 60 * z, 0, TAU); g.strokeStyle = "rgba(255,255,255," + (1 - z) + ")"; g.lineWidth = 3; g.stroke(); } tx(g, s[0], x, y + R + (cv ? 32 : 26), cv ? 34 : 30, "#fff"); tx(g, "+ " + s[1], x, y + R + (cv ? 64 : 53), cv ? 22 : 21, "#D3E0F0", "center", 600); });
  } };

  /* 15 · баған: жапырақ бояулары */
  var PG = [["каротин", "#F08A12", 1], ["хлорофилл a", "#1E8A5A", .62], ["хлорофилл b", "#8DB52E", .42], ["ксантофилл", "#E6C51E", .26]];
  H.col = { sz: function (s) { return s === "cover" ? [760, 690] : [470, 690]; }, sp: .24, d: function (g, o) {
    var cv = o.st === "cover", w = 150, x = cv ? 230 : 40, y = 96, h = 510, t = ez(o.a), i, j; if (cv) halo(g, 380, 345, 318); rr(g, x - 9, 6, w + 18, y + h + 8, 28); g.fillStyle = "#fff"; g.fill(); g.strokeStyle = "#A5BAD6"; g.lineWidth = 5; g.stroke(); g.fillStyle = "#DBE5F3"; g.fillRect(x, y - 58, w, 58); g.fillStyle = "#F1EEE4"; g.fillRect(x, y, w, h); for (i = 0; i < 24; i++) for (j = 0; j < 6; j++) { g.beginPath(); g.arc(x + 9 + (j + i % 2 * .5) * 25, y + 12 + i * 21, 3, 0, TAU); g.fillStyle = "#D8D2C0"; g.fill(); }
    PG.forEach(function (p) { var yy = y + 8 + p[2] * t * (h - 66), hh = 24 + 22 * t; rr(g, x, yy, w, hh, 10); g.globalAlpha = t < .03 ? .45 : .92; g.fillStyle = t < .03 ? "#3F7A2C" : p[1]; g.fill(); g.globalAlpha = cl(t * 4 - 1.4); tx(g, p[0], x + w + 28, yy + hh / 2, 27, IN, "left"); g.globalAlpha = 1; }); g.beginPath(); g.moveTo(x + w / 2 - 15, y + h + 14); g.lineTo(x + w / 2 + 15, y + h + 14); g.lineTo(x + w / 2 + 8, 666); g.lineTo(x + w / 2 - 8, 666); g.closePath(); g.fillStyle = "#fff"; g.fill(); g.strokeStyle = "#A5BAD6"; g.lineWidth = 5; g.stroke(); if (t > .02 && !o.still) { var k = (o.t * .9) % 1; ball(g, x + w / 2, 668 + k * k * 18, 6, "#7FB0F5"); }
  } };

  /* ---------- сахнаға қосу ---------- */
  K.HD = function (g, M, dt, port, still, RM) {
    var h = H[M.hk], b = M.hb(port), z = h.sz ? h.sz(M.hst, port) : [h.w, h.h], k = Math.min(b[2] / z[0], b[3] / z[1]); if (still || RM) { M.ha = M.hg; M.ht = 1.7; } else { M.ht += dt; M.ha += cl(M.hg - M.ha, -1.6 * dt, (h.sp || .5) * dt); M.hya += (M.hyt - M.hya) * (1 - Math.exp(-dt * 9)); M.hpi += (M.hpt - M.hpi) * (1 - Math.exp(-dt * 9)); }
    M.hf = Math.min(1, M.hf + (still ? 1 : dt * 3)); g.save(); g.globalAlpha = 1; g.translate(b[0] + (b[2] - z[0] * k) / 2, b[1] + (b[3] - z[1] * k) / 2); g.scale(k, k); h.d(g, { t: M.ht, dt: dt, a: M.ha, s: M.hs, sel: M.hsel, v: M.hv, st: M.hst, dark: M.hdk, W: z[0], H: z[1], ya: M.hya, pi: M.hpi, still: still || RM }); g.restore();
  };
  function on(M, k, st, b, f, a, dk) { M.hk = k; M.hst = st; M.hb = b; M.hdk = dk; M.hg = a; if (f) M.ha = st === "cover" ? 0 : a; }
  K.hero = on;
  var W14 = { rack: 1, cham: 1, scale: 1, proton: 1 };
  K.dress = function (d) {
    var k = d.hero, lay = d.lay || "left", pf = d.pf || "grid", wide = W14[k]; if (H[k].pre) (d.pre = H[k].pre);
    d.sl.forEach(function (s) {
      if (s._k === "cover") { s.c = s.c.replace("f3", d.fs || "f3") + (lay === "top" ? " cvt" : lay === "full" ? " cvf" : ""); s.ph = k === "proton" ? 640 : lay === "top" ? 400 : 640; s.pw = k;
        s.sc = function (st, p) { return p ? lay === "full" ? { bw: 760, bh: 640 } : {} : lay === "top" ? { bw: 1600, bh: 344 } : lay === "full" ? { bw: 1600 } : { bw: 720 }; };
        s.model = function (st, M, f) { on(M, k, "cover", function (p) { return p ? k === "proton" ? [40, 14, 680, 612] : lay === "top" ? [20, 40, 720, 330] : [40, 14, 680, 612] : lay === "top" ? [70, 372, 1460, 388] : lay === "full" ? [790, 26, 740, 700] : [752, 32, 816, 706]; }, f, st ? 1 : 0, lay === "full"); }; }
      if (s._k === "plan") { var h0 = s.html; s.html = function () { return h0().replace('class="ts-pl"', 'class="ts-pl pf-' + (pf === "sidel" ? "side pf-l" : pf) + '"'); }; if (pf !== "grid") s.model = function (st, M, f, p) { if (p) { M.hk = null; return; } on(M, k, "plan", function () { return pf === "orbit" ? [866, 60, 364, 650] : pf === "stair" ? [532, 0, 1068, 744] : pf === "line" ? [560, 40, 976, 268] : pf === "sidel" ? [540, 38, 400, 690] : [1140, 38, 424, 690]; }, f, 1); }; }
      if (s._k === "end") { s.sc = function () { return {}; }; if (wide && k !== "proton") { s.c = "ew"; s.ph = 350; } s.model = function (st, M, f) { on(M, k, "end", function (p) { return p ? wide && k !== "proton" ? [20, 20, 720, 310] : [40, 10, 680, 500] : wide && k !== "proton" ? [556, 48, 984, 270] : [548, 40, 432, 690]; }, f, 1); }; }
    });
  };
  window.CHB_HERO = H; K.H = H;
  var st = document.createElement("style"); st.id = "lecth-css"; st.textContent = `
.lc-s .tp-b:has(>.ts-pl),.lc-s .ts-pl{pointer-events:none}.lc-s .ts-pl button{pointer-events:auto}.lc-scn [data-r]{pointer-events:auto;cursor:grab;touch-action:pan-y}.lc-scn [data-r]:active{cursor:grabbing}
.lc-s.cvt .tp-p{width:1600px;height:344px;display:grid;grid-template-columns:minmax(0,1fr) 560px;grid-template-rows:auto 1fr;column-gap:50px;padding:30px 72px 28px}.lc-s.cvt .tp-hd{grid-column:1}.lc-s.cvt .tp-hd,.lc-s.cvt .tp-hd .tp-l{max-width:none}.lc-s.cvt .tp-ch{grid-column:1;align-self:end;margin:0!important}.lc-s.cvt .tp-2{grid-column:2;grid-row:1/3;align-self:end;margin:0!important}:root body .lc-s.lc-s.cov.cvt h2{margin:26px 0 12px -2px!important;font-size:50px!important}.lc-s.cvt .tp-k span{position:absolute;right:72px;top:38px}
.lc-s .pf-orbit{grid-template-columns:316px 1fr 316px;grid-template-rows:repeat(3,minmax(0,1fr));grid-auto-flow:column}.pf-orbit button:nth-child(n+4){grid-column:3}.lc-s .pf-orbit button{grid-template-columns:1fr auto;grid-template-rows:auto 1fr;padding:20px 22px;gap:8px}.lc-s .pf-orbit b{font-size:28px;grid-column:1/-1;grid-row:2;align-self:center}.pf-orbit .pl{grid-column:2;grid-row:1}
.lc-s .pf-stair{grid-template-columns:1fr;gap:12px}.lc-s :is(.pf-stair,.pf-side) button{grid-template-columns:46px 1fr auto;grid-template-rows:1fr;padding:10px 24px;gap:18px}.lc-s :is(.pf-stair,.pf-side) b{font-size:28px;line-height:1.18}:is(.pf-stair,.pf-side) .pl{grid-column:3;white-space:nowrap}.lc-s .pf-stair button{width:640px}.lc-s .pf-stair button:nth-child(1){margin-left:0}.lc-s .pf-stair button:nth-child(2){margin-left:78px}.lc-s .pf-stair button:nth-child(3){margin-left:156px}.lc-s .pf-stair button:nth-child(4){margin-left:234px}.lc-s .pf-stair button:nth-child(5){margin-left:312px}.lc-s .pf-stair button:nth-child(6){margin-left:390px}
.lc-s .pf-side{grid-template-columns:1fr;width:586px;gap:13px}.lc-s .pf-l{margin-left:auto}
.lc-s .pf-line{grid-template-columns:repeat(3,1fr);grid-auto-rows:minmax(0,1fr);padding-top:300px;gap:16px}.lc-s .pf-line button{padding:18px 22px;grid-template-columns:1fr auto;grid-template-rows:auto 1fr;gap:10px 14px}.lc-s .pf-line b{grid-column:1/-1;grid-row:2;font-size:27px;align-self:center}.pf-line .pl{grid-column:2;grid-row:1}
.lc-s.ew .tp-end{left:0;width:auto;top:322px;height:auto;display:grid;grid-template-columns:1fr 1fr;grid-auto-rows:minmax(0,1fr);gap:16px}.lc-s.ew .tp-end li{min-height:0}
.lc-s .ts-pk.hr .tp-il button{min-height:88px;font-size:28px}.lc-s .ts-pk.hr .tp-il small{font-size:23px}
.port .lc-s.cvt .tp-k span{position:static}:root body .port .lc-s.lc-s.cov.cvt h2{font-size:60px!important}.port .lc-s.cvt .tp-p{display:flex;height:auto}.port .lc-s.cvt .tp-2{align-self:auto;margin-top:22px!important}.port .lc-s.cvt .tp-ch{align-self:auto;margin-top:22px!important}.port .lc-s .ts-pl{width:auto;padding:0;grid-template-columns:1fr;grid-auto-flow:row;grid-template-rows:none}.port .lc-s .ts-pl button.ts-x,.port .lc-s .ts-pl button{width:auto;margin-left:0!important;grid-column:1;grid-template-columns:50px 1fr;grid-template-rows:auto auto;padding:22px 26px}.port .lc-s .ts-pl b{grid-column:2;grid-row:1;font-size:32px}.port .lc-s .ts-pl .pl{grid-column:2;grid-row:2;justify-self:start}.port .lc-s.ew .tp-end{grid-template-columns:1fr}
`; document.head.appendChild(st);
})();
/* LECTH-END */