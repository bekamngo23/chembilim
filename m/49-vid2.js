/* VID2-BEGIN */
/* chembilim · V277: бейне-сабақтардың жаңа монтажы («ChemBilim Camera» стилі, сайт ішіндегі canvas).
   Диктор дауысы (vo2/*.mp3), сөйлем уақыттары, субтитр мен дыбыс эффектілері өзгермейді — тек сурет.
   Бүкіл бейне — бір үлкен әлем; камера оның ішінде жүреді (жақындау, алыстау, жылжу). v.cam(ctx, u) — u секундтағы кадр.
   Бірінші үлгі: «Атом дегеніміз не?» (atom). */
(function boot(n) {
  if (window.CHB_VID2) return;
  var NF = window.NF;
  if (!NF || !NF.VID || !NF.compose || !NF.VID.some(function (v) { return v.id === "atom" && v.voice; })) { if ((n || 0) < 400) setTimeout(function () { boot((n || 0) + 1); }, 60); return; }
  window.CHB_VID2 = 1;
  var W = 640, H = 360, FONT = "'Open Sans','Noto Sans',system-ui,sans-serif";

  /* ---------- көмекшілер ---------- */
  function cl(x, a, b) { return Math.max(a, Math.min(b, x)); }
  function sm(a, b, x) { var t = cl((x - a) / (b - a), 0, 1); return t * t * (3 - 2 * t); }
  function eio(t) { return t < .5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2; }
  function back(t) { t = cl(t, 0, 1); var c = 1.70158; return 1 + (c + 1) * Math.pow(t - 1, 3) + c * Math.pow(t - 1, 2); }
  function hex(h) { return [parseInt(h.substr(1, 2), 16), parseInt(h.substr(3, 2), 16), parseInt(h.substr(5, 2), 16)]; }
  function mix(a, b, t) { var A = hex(a), B = hex(b); return "rgb(" + A.map(function (v, i) { return Math.round(v + (B[i] - v) * t); }).join(",") + ")"; }
  function rnd(k) { var t = 43758.5453 * Math.sin(12.9898 * k + 78.233); return t - Math.floor(t); }
  function ball(c, x, y, r, col, hi) {
    var g = c.createRadialGradient(x - r * .35, y - r * .4, r * .1, x, y, r);
    g.addColorStop(0, hi || "#ffffff"); g.addColorStop(.35, col); g.addColorStop(1, mix(col.charAt(0) === "#" ? col : "#888888", "#000000", .35));
    c.fillStyle = g; c.beginPath(); c.arc(x, y, r, 0, 7); c.fill();
  }
  function rr(c, x, y, w, h, r) { c.beginPath(); c.moveTo(x + r, y); c.arcTo(x + w, y, x + w, y + h, r); c.arcTo(x + w, y + h, x, y + h, r); c.arcTo(x, y + h, x, y, r); c.arcTo(x, y, x + w, y, r); c.closePath(); }
  function pill(c, x, y, t, o) {
    o = o || {}; var s = o.size || 15, a = o.a == null ? 1 : o.a; if (a <= 0) return;
    c.save(); c.globalAlpha *= a; c.font = "700 " + s + "px " + FONT; var w = c.measureText(t).width + s * 1.3, h = s * 1.9;
    var k = o.pop == null ? 1 : back(o.pop); c.translate(x, y); c.scale(k, k);
    rr(c, -w / 2, -h / 2, w, h, h / 2); c.fillStyle = o.bg || "#ffffff"; c.fill();
    if (o.line) { c.strokeStyle = o.line; c.lineWidth = s * .12; c.stroke(); }
    c.fillStyle = o.fg || "#0A1330"; c.textAlign = "center"; c.textBaseline = "middle"; c.fillText(t, 0, s * .05); c.restore();
  }
  function lead(c, x1, y1, x2, y2, col, a, w) { if (a <= 0) return; c.save(); c.globalAlpha *= a; c.strokeStyle = col; c.lineWidth = w || 1.5; c.setLineDash([4, 4]); c.beginPath(); c.moveTo(x1, y1); c.lineTo(x2, y2); c.stroke(); c.restore(); }
  function tile(c, x, y, w, h, z, sym, nm, o) {
    o = o || {}; c.save(); c.translate(x, y);
    rr(c, -w / 2, -h / 2, w, h, w * .1); c.fillStyle = o.bg || "#ffffff"; c.fill(); c.strokeStyle = o.line || "#0040EC"; c.lineWidth = w * .03; c.stroke();
    c.fillStyle = "#0A1330"; c.textAlign = "center"; c.textBaseline = "middle";
    c.font = "800 " + (w * .2) + "px " + FONT; c.textAlign = "left"; c.fillStyle = o.zc || "#0040EC"; c.fillText(z, -w / 2 + w * .1, -h / 2 + h * .16);
    c.textAlign = "center"; c.fillStyle = "#0A1330"; c.font = "800 " + (w * .42) + "px " + FONT; c.fillText(sym, 0, h * .02);
    if (nm) { c.font = "600 " + (w * .14) + "px " + FONT; c.fillStyle = "#43575f"; c.fillText(nm, 0, h * .34); }
    c.restore();
  }
  /* ядро: n нуклон, спиральмен жиналады */
  function nucleus(c, np, nn, R, o) {
    o = o || {}; var N = np + nn, P = [], i;
    for (i = 0; i < N; i++) { var r = R * .62 * Math.sqrt((i + .5) / N), a = i * 2.39996; P.push([r * Math.cos(a), r * Math.sin(a)]); }
    var order = []; for (i = 0; i < N; i++) order.push(i);
    order.sort(function (a, b) { return P[a][1] - P[b][1]; });
    var pi = 0, kind = []; for (i = 0; i < N; i++) kind.push(i % 2 === 0 ? (pi++ < np ? "p" : "n") : "n");
    var cp = kind.filter(function (k) { return k === "p"; }).length; for (i = 0; i < N && cp < np; i++) if (kind[i] === "n") { kind[i] = "p"; cp++; }
    order.forEach(function (i) {
      if (o.skip && o.skip(i, kind[i])) return;
      var off = o.off ? o.off(i, kind[i]) : null, x = P[i][0] + (off ? off[0] : 0), y = P[i][1] + (off ? off[1] : 0), rr2 = R * .3;
      var glow = o.glow ? o.glow(i, kind[i]) : 0;
      if (glow > 0) { c.save(); c.globalAlpha *= glow; var g = c.createRadialGradient(x, y, 0, x, y, rr2 * 2.2); g.addColorStop(0, "rgba(255,210,120,.95)"); g.addColorStop(1, "rgba(255,210,120,0)"); c.fillStyle = g; c.beginPath(); c.arc(x, y, rr2 * 2.2, 0, 7); c.fill(); c.restore(); }
      ball(c, x, y, rr2, kind[i] === "p" ? "#e5484d" : "#9aa7b4");
      if (o.signs && kind[i] === "p") { c.strokeStyle = "rgba(255,255,255,.9)"; c.lineWidth = rr2 * .16; c.beginPath(); c.moveTo(x - rr2 * .4, y); c.lineTo(x + rr2 * .4, y); c.moveTo(x, y - rr2 * .4); c.lineTo(x, y + rr2 * .4); c.stroke(); }
    });
    return { P: P, kind: kind };
  }

  /* ---------- «Атом дегеніміз не?» әлемі ---------- */
  function atomWorld(v) {
    var T = (NF.TB2 && NF.TB2.atom) || [0, 6.13, 14.13, 16.75, 20.8, 27.41, 31.02, 33.19, 38.03, 42.26, 54.79, 60.19];
    var S0 = { x: 0, y: 0, s: 1, w: [-9, 6.0] }, S1 = { x: -170, y: 45, s: .03, w: [2.8, 7.6] };
    var S2 = { x: -170, y: 45, s: .03 * .04, w: [4.8, 33.7], lo: [.1, .25] }, S3 = { x: -170, y: 45, s: S2.s * .08, w: [13.6, 38.8], lo: [.12, .3] };
    var S4 = { x: -170 + 640 * S3.s, y: 45, s: S3.s, w: [32.6, 43.4] }, S5 = { x: S4.x, y: 45, s: S4.s * 3.5, w: [42.3, 999] };
    function K(t, st, x, y, z) { return { t: t, x: st.x + x * st.s, y: st.y + y * st.s, z: z / st.s }; }
    var CAM = [K(0, S0, 0, 0, .92), K(2.6, S0, -60, 15, 1.05), K(3.2, S0, -150, 35, 1.5), K(4.5, S1, 0, 0, 1), K(5.4, S1, 0, 0, 1.15), K(6.7, S2, 0, 0, 1),
      K(13.9, S2, 0, 0, 1.18), K(15.3, S3, 0, 0, 1), K(20.6, S3, 0, 0, .95), K(21.8, S2, 90, 0, .85), K(27.2, S2, 90, 0, .9), K(28.5, S3, 0, 0, 1), K(31, S3, 0, 0, 1.05),
      K(31.9, S3, 130, 0, .85), K(33.1, S3, 130, 0, .88), K(33.65, S3, 400, 0, .62), K(34.3, S4, 0, 0, .95), K(38, S4, 0, 0, 1), K(39, S4, 150, 28, 1.3), K(42.2, S4, 150, 28, 1.35),
      K(43.6, S5, 0, -40, 1), K(54.6, S5, 0, -20, .95), K(55.4, S5, 0, 0, .92), K(61, S5, 0, 0, .86)];
    function cam(u) {
      if (u <= CAM[0].t) return CAM[0];
      for (var i = 0; i < CAM.length - 1; i++) {
        var a = CAM[i], b = CAM[i + 1]; if (u > b.t) continue;
        var e = eio((u - a.t) / (b.t - a.t)), z = Math.exp(Math.log(a.z) + (Math.log(b.z) - Math.log(a.z)) * e), w;
        if (Math.abs(Math.log(b.z / a.z)) < .4) { w = e; z = z * (1 - .06 * Math.sin(Math.PI * e) * (Math.abs(b.x - a.x) * a.z > 200 ? 1 : 0)); } else w = (1 / z - 1 / a.z) / (1 / b.z - 1 / a.z);
        return { x: a.x + (b.x - a.x) * w, y: a.y + (b.y - a.y) * w, z: z };
      }
      return CAM[CAM.length - 1];
    }
    /* --- S0: күнделікті әлем --- */
    S0.d = function (c, u) {
      c.strokeStyle = "#9fb0c8"; c.lineWidth = 3; c.beginPath(); c.moveTo(-310, 112); c.lineTo(310, 112); c.stroke();
      var g = back(sm(.25, .8, u)); if (g > 0) {
        c.save(); c.translate(-170, 110); c.scale(g, g); c.translate(0, -110);
        c.fillStyle = "rgba(80,160,255,.32)"; c.beginPath(); c.moveTo(-44, -10); c.lineTo(44, -10); c.lineTo(38, 108); c.lineTo(-38, 108); c.closePath(); c.fill();
        c.strokeStyle = "#5b6f8c"; c.lineWidth = 3; c.beginPath(); c.moveTo(-48, -52); c.lineTo(-38, 108); c.lineTo(38, 108); c.lineTo(48, -52); c.stroke();
        c.strokeStyle = "rgba(255,255,255,.8)"; c.lineWidth = 4; c.beginPath(); c.moveTo(-34, 0); c.lineTo(-29, 90); c.stroke(); c.restore();
        pill(c, -170, -78, "су", { pop: sm(.4, .9, u), bg: "#0040EC", fg: "#fff" });
      }
      var a = back(sm(1.5, 2.05, u)); if (a > 0) {
        c.save(); c.translate(0, -30); c.scale(a, a); c.fillStyle = "#e3ebf7"; c.strokeStyle = "#b9c8de"; c.lineWidth = 2;
        [[-40, 8, 30], [-8, -12, 38], [30, 4, 30], [0, 18, 30]].forEach(function (q) { c.beginPath(); c.arc(q[0], q[1], q[2], 0, 7); c.fill(); });
        for (var i = 0; i < 9; i++) { var x = -60 + 120 * rnd(i) + 8 * Math.sin(u * 2 + i), y = -30 + 60 * rnd(i + 9) + 6 * Math.cos(u * 1.7 + i); c.fillStyle = "#7d93b5"; c.beginPath(); c.arc(x, y, 3, 0, 7); c.fill(); }
        c.restore(); pill(c, 0, -100, "ауа", { pop: sm(1.7, 2.2, u), bg: "#0040EC", fg: "#fff" });
      }
      var p = back(sm(2.6, 3.15, u)); if (p > 0) {
        c.save(); c.translate(170, 110); c.scale(p, p); c.translate(0, -110); c.fillStyle = "#8193b6";
        c.beginPath(); c.arc(0, -62, 17, 0, 7); c.fill(); rr(c, -24, -40, 48, 82, 16); c.fill(); rr(c, -20, 38, 16, 72, 7); c.fill(); rr(c, 4, 38, 16, 72, 7); c.fill();
        rr(c, -38, -36, 13, 66, 6); c.fill(); rr(c, 25, -36, 13, 66, 6); c.fill(); c.restore();
        pill(c, 170, -92, "дене", { pop: sm(2.8, 3.3, u), bg: "#0040EC", fg: "#fff" });
      }
    };
    /* --- S1: судың молекулалары --- */
    var MOL = []; for (var i = 0; i < 70; i++) { var x = -380 + 760 * rnd(i * 3 + 1), y = -240 + 480 * rnd(i * 3 + 2); if (Math.abs(x) < 46 && Math.abs(y) < 40) continue; MOL.push([x, y, 6.28 * rnd(i * 3 + 3)]); }
    function h2o(c, x, y, a, al) {
      c.save(); c.globalAlpha *= al; c.translate(x, y); c.rotate(a);
      ball(c, -15.8, 12.3, 8.5, "#e9eef6"); ball(c, 15.8, 12.3, 8.5, "#e9eef6"); ball(c, 0, 0, 14, "#e5484d"); c.restore();
    }
    S1.d = function (c, u, C) {
      MOL.forEach(function (m, k) { h2o(c, m[0] + 5 * Math.sin(u * 1.3 + k), m[1] + 5 * Math.cos(u * 1.1 + k * 2), m[2] + .3 * Math.sin(u + k), 1); });
      var inA = 1 - sm(.1, .25, S2.s * C.z); h2o(c, 0, 0, 0, 1); if (inA < 1) { c.save(); c.globalAlpha *= 1 - inA; c.fillStyle = "#0A1330"; c.beginPath(); c.arc(0, 0, 15, 0, 7); c.fill(); c.restore(); }
      pill(c, 0, -118, "H₂O молекулалары", { pop: sm(3.9, 4.4, u), a: 1 - sm(5.1, 5.5, u) });
      pill(c, 46, -32, "оттек атомы", { pop: sm(4.7, 5.1, u), a: 1 - sm(5.7, 6.0, u), size: 11, bg: "#e5484d", fg: "#fff" });
    };
    /* --- S2: атом --- */
    S2.d = function (c, u, C) {
      var g = c.createRadialGradient(0, 0, 0, 0, 0, 175); g.addColorStop(0, "rgba(90,150,255,.28)"); g.addColorStop(1, "rgba(90,150,255,0)"); c.fillStyle = g; c.beginPath(); c.arc(0, 0, 175, 0, 7); c.fill();
      c.strokeStyle = "rgba(150,185,255,.45)"; c.lineWidth = 1.5; [62, 128].forEach(function (r) { c.beginPath(); c.arc(0, 0, r, 0, 7); c.stroke(); });
      var nA = 1 - sm(.12, .3, S3.s * C.z); if (nA > 0) { c.save(); c.globalAlpha *= nA; nucleus(c, 8, 8, 13); c.restore(); }
      var hl = sm(21.4, 22.0, u) * (1 - sm(27.0, 27.4, u)), E = [];
      for (var k = 0; k < 2; k++) { var a = u * 1.5 + k * Math.PI; E.push([62 * Math.cos(a), 62 * Math.sin(a)]); }
      for (k = 0; k < 6; k++) { a = -u * .8 + k * Math.PI / 3; E.push([128 * Math.cos(a), 128 * Math.sin(a)]); }
      E.forEach(function (e, k) { var big = k === 2 ? hl : 0; if (big) { var gg = c.createRadialGradient(e[0], e[1], 0, e[0], e[1], 26); gg.addColorStop(0, "rgba(120,170,255," + .7 * big + ")"); gg.addColorStop(1, "rgba(120,170,255,0)"); c.fillStyle = gg; c.beginPath(); c.arc(e[0], e[1], 26, 0, 7); c.fill(); } ball(c, e[0], e[1], 6 + 3 * big, "#4f8cff"); });
      if (hl > 0) pill(c, E[2][0], E[2][1] - 26, "e⁻  (−)", { a: hl, size: 12, bg: "#4f8cff", fg: "#fff" });
      var a1 = sm(6.6, 7.0, u) * (1 - sm(13.6, 14.0, u)), a2 = sm(9.3, 9.7, u) * (1 - sm(13.6, 14.0, u));
      lead(c, -120, -112, -10, -10, "#ffd27a", a1); pill(c, -130, -120, "ядро", { pop: sm(6.6, 7.1, u), a: a1, bg: "#ffd27a" });
      lead(c, 150, -128, 92, -90, "#9cc0ff", a2); pill(c, 160, -136, "электрондар", { pop: sm(9.3, 9.8, u), a: a2, bg: "#4f8cff", fg: "#fff" });
      /* таразы */
      var b = sm(22.2, 22.8, u) * (1 - sm(27.0, 27.4, u)); if (b > 0) {
        c.save(); c.globalAlpha *= b; c.translate(290, 20); var tilt = -.32 * sm(22.8, 23.8, u);
        c.strokeStyle = "#c9d6ee"; c.lineWidth = 4; c.beginPath(); c.moveTo(0, -60); c.lineTo(0, 70); c.moveTo(-40, 70); c.lineTo(40, 70); c.stroke();
        c.save(); c.translate(0, -60); c.rotate(-tilt); c.beginPath(); c.moveTo(-90, 0); c.lineTo(90, 0); c.stroke(); c.restore();
        [[-1, "#e5484d", 16, "p⁺"], [1, "#4f8cff", 3.5, "e⁻"]].forEach(function (q) {
          var px = q[0] * 90 * Math.cos(tilt), py = -60 + q[0] * 90 * Math.sin(-tilt) * -1;
          c.strokeStyle = "#c9d6ee"; c.lineWidth = 2; c.beginPath(); c.moveTo(px, py); c.lineTo(px - 24, py + 40); c.moveTo(px, py); c.lineTo(px + 24, py + 40); c.stroke();
          c.beginPath(); c.moveTo(px - 30, py + 40); c.lineTo(px + 30, py + 40); c.lineWidth = 4; c.stroke();
          ball(c, px, py + 40 - q[2] - 2, q[2], q[1]); c.fillStyle = "#fff"; c.font = "700 13px " + FONT; c.textAlign = "center"; c.fillText(q[3], px, py + 64);
        });
        c.restore();
        pill(c, 290, -92, "≈ 1836 есе жеңіл", { pop: sm(24.4, 24.9, u), a: b, bg: "#4f8cff", fg: "#fff" });
      }
    };
    /* --- S3: ядро --- */
    S3.d = function (c, u) {
      var pOut = sm(17.0, 18.0, u) * (1 - sm(21.0, 21.8, u)), nOut = sm(18.9, 19.9, u) * (1 - sm(21.0, 21.8, u));
      var cnt = 0, info = nucleus(c, 8, 8, 120, {
        signs: true,
        off: function (i, k) { if (i === 0) return [-230 * pOut, 0]; if (i === 1) return [230 * nOut, 0]; return null; },
        glow: function (i, k) { if (k !== "p") return 0; var idx = protonIdx[i]; var t0 = 28.6 + idx * .27; return sm(t0, t0 + .12, u) * (1 - sm(t0 + .5, t0 + .9, u)); }
      });
      pill(c, -230, 62, "протон  (+)", { pop: sm(17.4, 17.9, u), a: pOut, bg: "#e5484d", fg: "#fff" });
      pill(c, 230, 62, "нейтрон  (0)", { pop: sm(19.3, 19.8, u), a: nOut, bg: "#9aa7b4", fg: "#fff" });
      for (var k = 0; k < 8; k++) if (u > 28.6 + k * .27) cnt = k + 1;
      var ca = sm(28.3, 28.6, u) * (1 - sm(37.6, 38.2, u));
      pill(c, 0, -132, "протон саны: " + cnt, { a: ca, size: 18, bg: "#ffd27a" });
      var ta = sm(31.05, 31.5, u); if (ta > 0) {
        lead(c, 100, 0, 182, 0, "#ffd27a", ta, 2);
        c.save(); var k2 = back(ta); c.translate(260, 0); c.scale(k2, k2); tile(c, 0, 0, 120, 140, "8", "O", "оттек", { line: "#ffd27a", zc: "#e5484d" }); c.restore();
        var st = sm(31.4, 31.9, u); if (st > 0 && st < 1) { c.save(); c.strokeStyle = "rgba(255,210,122," + (1 - st) + ")"; c.lineWidth = 4; c.beginPath(); c.arc(223, -48, 18 + 40 * st, 0, 7); c.stroke(); c.restore(); }
        pill(c, 260, -100, "атом нөмірі  Z = 8", { pop: sm(31.5, 32.0, u), bg: "#ffd27a" });
      }
    };
    var protonIdx = {}; (function () { var info = { kind: [] }, N = 16, pi = 0, kind = [], i; for (i = 0; i < N; i++) kind.push(i % 2 === 0 ? (pi++ < 8 ? "p" : "n") : "n"); var j = 0; for (i = 0; i < N; i++) if (kind[i] === "p") protonIdx[i] = j++; })();
    /* --- S4: H, He, Li → Be --- */
    S4.d = function (c, u) {
      var D = [[-210, 1, 0, "1", "H", "сутек", 33.4], [0, 2, 2, "2", "He", "гелий", 34.9], [210, 3, 4, "3", "Li", "литий", 36.3]];
      D.forEach(function (q, k) {
        var a = back(sm(q[6], q[6] + .5, u)); if (a <= 0) return;
        var be = k === 2 && u > 39.6, np = be ? 4 : q[1], nn = be ? 5 : q[2];
        c.save(); c.translate(q[0], -40); c.scale(a, a); nucleus(c, np, nn, 26 + 8 * Math.sqrt(np + nn), { signs: true }); c.restore();
        var flip = k === 2 ? sm(40.0, 40.5, u) : 0, sx = Math.abs(Math.cos(flip * Math.PI)) || .02, two = flip > .5;
        c.save(); c.translate(q[0], 92); c.scale(a * sx, a); tile(c, 0, 0, 84, 96, two ? "4" : q[3], two ? "Be" : q[4], two ? "бериллий" : q[5]); c.restore();
        pill(c, q[0], -128, (two ? 4 : q[1]) + " протон", { pop: sm(q[6] + .2, q[6] + .6, u), size: 13, bg: "#e5484d", fg: "#fff" });
      });
      var f = sm(38.5, 39.6, u), fa = sm(38.3, 38.5, u) * (1 - sm(39.55, 39.7, u)); if (fa > 0) { var y = -260 + 220 * f; ball(c, 210, y, 12, "#e5484d"); pill(c, 262, y, "+1 протон", { size: 12, a: fa, bg: "#e5484d", fg: "#fff" }); }
      var z = sm(39.6, 39.7, u) * (1 - sm(39.9, 40.3, u)); if (z > 0) { c.save(); c.strokeStyle = "rgba(255,210,122," + z + ")"; c.lineWidth = 4; c.beginPath(); c.arc(210, -40, 50 + 40 * (1 - z), 0, 7); c.stroke(); c.restore(); }
    };
    /* --- S5: периодтық кесте --- */
    var R = [["H", 1, 1], ["He", 2, 18]], rows = [["Li", "Be", 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, "B", "C", "N", "O", "F", "Ne"], ["Na", "Mg", 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, "Al", "Si", "P", "S", "Cl", "Ar"],
      "K Ca Sc Ti V Cr Mn Fe Co Ni Cu Zn Ga Ge As Se Br Kr".split(" "), "Rb Sr Y Zr Nb Mo Tc Ru Rh Pd Ag Cd In Sn Sb Te I Xe".split(" "),
      "Cs Ba La Hf Ta W Re Os Ir Pt Au Hg Tl Pb Bi Po At Rn".split(" "), "Fr Ra Ac Rf Db Sg Bh Hs Mt Ds Rg Cn Nh Fl Mc Lv Ts Og".split(" ")];
    var CELLS = [[1, 1, "H", 1], [1, 18, "He", 2]], z0 = [3, 11, 19, 37], zz;
    rows.forEach(function (r, i) { var p = i + 2; if (p <= 3) { zz = z0[i]; r.forEach(function (s, g) { if (s) CELLS.push([p, g + 1, s, zz++]); }); } else if (p <= 5) { zz = z0[i]; r.forEach(function (s, g) { CELLS.push([p, g + 1, s, zz++]); }); } else { var Z = p === 6 ? [55, 56, 57] : [87, 88, 89], st = p === 6 ? 72 : 104; r.forEach(function (s, g) { CELLS.push([p, g + 1, s, g < 3 ? Z[g] : st + g - 3]); }); } });
    function cellXY(p, g) { return [-297 + (g - 1) * 33 + 15.5, -133 + (p - 1) * 38 + 18]; }
    function colr(g, p) { return g === 18 ? "#e2dcf2" : g <= 2 && !(p === 1 && g === 1) ? "#f6d6d0" : g >= 13 ? "#d5ecd9" : p === 1 ? "#d5ecd9" : "#d6e4f5"; }
    var HT = [.15, .3, .45, .6, .75, .9].map(function (f) { return T[9] + (T[10] - T[9]) * f; });
    S5.d = function (c, u) {
      CELLS.forEach(function (q) {
        var xy = cellXY(q[0], q[1]), h = q[3] <= 6 ? sm(HT[q[3] - 1], HT[q[3] - 1] + .35, u) : 0, pop = q[3] <= 6 ? 1 + .25 * Math.sin(Math.PI * sm(HT[q[3] - 1], HT[q[3] - 1] + .5, u)) : 1;
        c.save(); c.translate(xy[0], xy[1]); c.scale(pop, pop); rr(c, -15.5, -18, 31, 36, 3); c.fillStyle = h ? mix(colr(q[1], q[0]), "#ffd27a", h) : colr(q[1], q[0]); c.fill();
        c.strokeStyle = h ? "#0040EC" : "rgba(10,19,48,.12)"; c.lineWidth = h ? 2 : .8; c.stroke();
        c.fillStyle = "#0A1330"; c.textAlign = "center"; c.textBaseline = "middle"; c.font = "800 12px " + FONT; c.fillText(q[2], 0, 2);
        c.font = "600 6.5px " + FONT; c.textAlign = "left"; c.fillStyle = h ? "#0040EC" : "#43575f"; c.fillText(q[3], -13, -11); c.restore();
      });
      pill(c, 0, -170, "реттік нөмір = протон саны", { pop: sm(43.6, 44.1, u), a: 1 - sm(54.8, 55.2, u), size: 14, bg: "#0040EC", fg: "#fff" });
      var fe = cellXY(4, 8), la = sm(55.1, 55.6, u); if (la > 0) {
        var lx = fe[0] + 70, ly = fe[1] - 82; lead(c, fe[0] + 10, fe[1] - 10, lx - 38, ly + 38, "#0040EC", la, 2);
        c.save(); c.translate(lx, ly); var k = back(la); c.scale(k, k);
        c.fillStyle = "#ffffff"; c.beginPath(); c.arc(0, 0, 56, 0, 7); c.fill(); c.strokeStyle = "#0040EC"; c.lineWidth = 5; c.stroke();
        c.save(); c.beginPath(); c.arc(0, 0, 52, 0, 7); c.clip(); tile(c, 0, 0, 70, 80, "26", "Fe", "темір", { line: "#d6e4f5" }); c.restore();
        c.strokeStyle = "#0040EC"; c.lineWidth = 9; c.lineCap = "round"; c.beginPath(); c.moveTo(-40, 40); c.lineTo(-66, 66); c.stroke(); c.restore();
        var pa = sm(57.3, 57.8, u), pulse = 1 + .08 * Math.sin(Math.PI * sm(59.3, 59.9, u));
        c.save(); c.translate(lx, ly - 80); c.scale(pulse, pulse); pill(c, 0, 0, "26 протон", { pop: pa, size: 16, bg: "#e5484d", fg: "#fff" }); c.restore();
      }
    };
    var ST = [S0, S1, S2, S3, S4, S5];
    return function (c, u) {
      var C = cam(u), toN = sm(3.4, 4.3, u) * (1 - sm(42.4, 43.4, u)), bg = mix("#F3F6FB", "#0A1330", toN);
      c.fillStyle = bg; c.fillRect(0, 0, W, H);
      /* әлем торы: камера қозғалысын сездіреді */
      var g = Math.pow(10, Math.ceil(Math.log(36 / C.z) / Math.LN10)), gs = g * C.z;
      [[g, .5], [g * 10, 1]].forEach(function (q) {
        var sp = q[0] * C.z, al = (q[1] === 1 ? .12 : .07) * sm(10, 40, sp); if (al <= 0) return;
        c.strokeStyle = toN > .5 ? "rgba(140,170,255," + al + ")" : "rgba(0,64,236," + al * .8 + ")"; c.lineWidth = 1; c.beginPath();
        var x0 = W / 2 - ((C.x % q[0]) + q[0]) % q[0] * C.z, y0 = H / 2 - ((C.y % q[0]) + q[0]) % q[0] * C.z;
        for (var x = x0 - Math.ceil(x0 / sp) * sp; x < W; x += sp) { c.moveTo(x, 0); c.lineTo(x, H); }
        for (var y = y0 - Math.ceil(y0 / sp) * sp; y < H; y += sp) { c.moveTo(0, y); c.lineTo(W, y); }
        c.stroke();
      });
      ST.forEach(function (st) {
        var ss = st.s * C.z, lo = st.lo || [.02, .08], ta = sm(st.w[0], st.w[0] + .5, u) * (1 - sm(st.w[1] - .5, st.w[1], u)), a = ta * sm(lo[0], lo[1], ss) * (1 - sm(5, 12, ss));
        if (a < .01) return;
        c.save(); c.globalAlpha = a; c.translate(W / 2 + (st.x - C.x) * C.z, H / 2 + (st.y - C.y) * C.z); c.scale(ss, ss); st.d(c, u, C); c.restore();
      });
      /* атауы — алғашқы 3 секунд */
      if (u < 3.2) {
        var M = sm(0, .5, u) * (1 - sm(2.5, 3.2, u)); if (M > 0) { c.save(); c.globalAlpha = M; c.font = "800 22px " + FONT; var w = c.measureText(v.n).width + 40;
          c.fillStyle = "#0040EC"; c.fillRect(24, H - 92, w, 6); c.fillStyle = "rgba(255,255,255,.92)"; c.fillRect(24, H - 86, w, 52); c.fillStyle = "#0A1330"; c.textBaseline = "middle"; c.textAlign = "left"; c.fillText(v.n, 44, H - 60); c.restore(); }
      }
      var tot = v.sc.reduce(function (s, q) { return s + q.d; }, 0); c.fillStyle = "#0040EC"; c.fillRect(0, H - 4, W * cl(u / tot, 0, 1), 4);
    };
  }

  var WORLDS = { atom: atomWorld };
  NF.VID.forEach(function (v) {
    var mk = WORLDS[v.id]; if (!mk || !v.voice) return;
    v.cam = mk(v); var st = 0;
    v.sc.forEach(function (s) { var a = st; s.f = function (c, p, o, u) { v.cam(c, a + p * s.d); }; st += s.d; });
  });
  var prev = NF.compose;
  NF.compose = function (c, v, n, o, u) { if (v && v.cam) { try { v.cam(c, u); } catch (e) { console.warn("vid2", e); } return; } return prev.apply(this, arguments); };
})(0);
/* VID2-END */