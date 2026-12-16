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

  /* ---------- «Реакция қалай жүреді?» әлемі (V278 сынақ: қосымша қозғалыс + мәтіннің сөзбе-сөз шығуы) ---------- */
  function sayCard(c, txt, t0, t1, u) {
    var a = sm(t0, t0 + .25, u) * (1 - sm(t1 - .3, t1, u)); if (a <= 0) return;
    var ws = txt.split(" "), fs = 16; c.save(); c.globalAlpha = a; c.font = "700 " + fs + "px " + FONT;
    var sp = c.measureText(" ").width, tw = 0; ws.forEach(function (w) { tw += c.measureText(w.replace(/\*/g, "")).width + sp; }); tw -= sp;
    var x = 24 - 24 * (1 - sm(t0, t0 + .35, u)), y = 22, h = 40;
    rr(c, x, y, tw + 34, h, 8); c.fillStyle = "rgba(255,255,255,.95)"; c.fill(); c.fillStyle = "#0040EC"; c.fillRect(x, y + 6, 4, h - 12);
    var cx = x + 18; c.textBaseline = "middle"; c.textAlign = "left";
    ws.forEach(function (w, k) {
      var tk = t0 + .15 + k * .11, wa = sm(tk, tk + .2, u), hi = w.charAt(0) === "*", s = w.replace(/\*/g, ""), ww = c.measureText(s).width;
      if (wa > 0) { c.save(); c.beginPath(); c.rect(cx - 1, y + 4, ww + 2, h - 8); c.clip(); c.globalAlpha = a * wa; c.fillStyle = hi ? "#0040EC" : "#0A1330"; c.fillText(s, cx, y + h / 2 + 1 + 14 * (1 - back(wa))); c.restore(); }
      cx += ww + sp;
    });
    c.restore();
  }
  function rxnWorld(v) {
    var S0 = { x: 0, y: 0, s: 1, w: [-9, 999] }, S1 = { x: -150, y: 20, s: .2, w: [-9, 999] }, S2 = { x: -150 + 720 * .2, y: 20, s: .2, w: [37.4, 50.8] };
    function K(t, st, x, y, z) { return { t: t, x: st.x + x * st.s, y: st.y + y * st.s, z: z / st.s }; }
    var CAM = [K(0, S0, -150, 10, 1.45), K(4.4, S0, -150, 10, 1.3), K(5.6, S0, 20, 0, 1.0), K(8.0, S0, 20, 0, 1.04), K(8.9, S0, 0, -20, 1.0), K(11.7, S0, 0, -20, 1.03),
      K(13.3, S1, 0, 0, 1.0), K(18.9, S1, 0, 0, 1.12), K(19.45, S1, 0, 0, 1.28), K(22.4, S1, 0, 0, 1.0), K(28.2, S1, 0, 0, 1.06), K(31.5, S1, 0, 0, 1.1), K(32.4, S1, 30, 0, .92),
      K(37.7, S1, 30, 0, .95), K(38.8, S2, 0, 0, 1.0), K(46.3, S2, 0, 0, 1.03), K(47.3, S2, 0, 330, 1.0), K(50.2, S2, 0, 330, 1.05), K(51.8, S0, 40, -10, 1.0), K(53.5, S0, 40, -10, .96)];
    function cam(u) {
      var C = CAM[CAM.length - 1];
      if (u <= CAM[0].t) C = CAM[0]; else for (var i = 0; i < CAM.length - 1; i++) {
        var a = CAM[i], b = CAM[i + 1]; if (u > b.t) continue;
        var e = eio((u - a.t) / (b.t - a.t)), z = Math.exp(Math.log(a.z) + (Math.log(b.z) - Math.log(a.z)) * e), w;
        if (Math.abs(Math.log(b.z / a.z)) < .4) { w = e; z = z * (1 - .06 * Math.sin(Math.PI * e) * (Math.abs(b.x - a.x) * a.z > 200 ? 1 : 0)); } else w = (1 / z - 1 / a.z) / (1 / b.z - 1 / a.z);
        C = { x: a.x + (b.x - a.x) * w, y: a.y + (b.y - a.y) * w, z: z }; break;
      }
      var sh = u > 19.45 && u < 20.6 ? 6 * Math.exp(-(u - 19.45) * 5) : 0;
      return sh ? { x: C.x + Math.sin(u * 97) * sh / C.z, y: C.y + Math.cos(u * 83) * sh / C.z, z: C.z } : C;
    }
    var HC = "#e9eef6", OC = "#e5484d", HR = 12, OR = 18;
    function atomB(c, x, y, o, k) { ball(c, x, y, (o ? OR : HR) * (k || 1), o ? OC : HC); }
    function bnd(c, a, b, al, w) { if (al <= 0) return; c.save(); c.globalAlpha *= al; c.strokeStyle = "#cfd8e6"; c.lineCap = "round"; c.lineWidth = w || 7; c.beginPath(); c.moveTo(a[0], a[1]); c.lineTo(b[0], b[1]); c.stroke(); c.restore(); }
    function lerp2(a, b, t) { return [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t]; }
    /* S1 атомдары: H1 H2 H3 H4 O1 O2 */
    function pre(u) { return [[-190 + 18 * Math.sin(u * .9), -95 + 14 * Math.cos(u * 1.1), u * .7], [-190 + 16 * Math.cos(u * .8), 100 + 12 * Math.sin(u * 1.2), 1 - u * .6], [175 + 14 * Math.sin(u * .7 + 1), 5 + 16 * Math.cos(u * .9), u * .5]]; }
    var MT = [[-46, -27], [-46, 31], [38, 2]];
    function molP(u) {
      var p = pre(u), e = eio(cl((u - 12.8) / 6.6, 0, 1)), out = [];
      var M = p.map(function (q, i) { var m = lerp2(q, MT[i], e); return [m[0], m[1], q[2]]; });
      [[0, 17], [1, 17], [2, 22]].forEach(function (q, i) { var m = M[q[0]], d = q[1], ca = Math.cos(m[2]) * d, sa = Math.sin(m[2]) * d; out.push([m[0] - ca, m[1] - sa], [m[0] + ca, m[1] + sa]); });
      return [out[0], out[1], out[2], out[3], out[4], out[5]];
    }
    var P19 = null, F = [[-165, -55], [-85, -110], [-150, 105], [-70, 140], [95, -80], [95, 92]];
    var WA = [[-126, -3], [-54, -3], 0, 0, [-90, -30], 0], WB = [0, 0, [54, 67], [126, 67], 0, [90, 40]];
    var TG = [WA[0], WA[1], WB[2], WB[3], WA[4], WB[5]], TS = [23.3, 23.3, 24.1, 24.1, 23.3, 24.1];
    function pos(u) {
      if (u < 19.45) return molP(u);
      P19 = P19 || molP(19.45);
      return P19.map(function (p, i) {
        var f = [F[i][0] + 5 * Math.sin(u * 1.7 + i), F[i][1] + 5 * Math.cos(u * 1.3 + i * 2)], q = lerp2(p, f, back(cl((u - 19.45) / 1.1, 0, 1)));
        var t = cl((u - TS[i]) / 1.3, 0, 1); if (t > 0) q = lerp2(q, TG[i], back(t));
        if (u > 25.4) { var j = u > 31.8 && u < 38.2 ? 2.6 * sm(31.8, 32.4, u) : .8; q = [q[0] + j * Math.sin(u * 37 + i * 1.7), q[1] + j * Math.cos(u * 41 + i)]; }
        return q;
      });
    }
    function bonds(u) { var hh = 1 - sm(19.42, 19.62, u), a = sm(24.4, 24.8, u), b = sm(25.2, 25.6, u); return [[0, 1, hh], [2, 3, hh], [4, 5, hh, 1], [4, 0, a], [4, 1, a], [5, 2, b], [5, 3, b]]; }
    function drawAtoms(c, P, B, al) {
      c.save(); c.globalAlpha *= al; B.forEach(function (q) { bnd(c, P[q[0]], P[q[1]], q[2], q[3] ? 9 : 7); if (q[3] && q[2] > 0) { c.save(); c.globalAlpha *= q[2]; c.strokeStyle = "#0A1330"; c.lineWidth = 2; var m = lerp2(P[q[0]], P[q[1]], .5); c.beginPath(); c.moveTo(P[q[0]][0], P[q[0]][1] - 3); c.lineTo(P[q[1]][0], P[q[1]][1] - 3); c.stroke(); c.restore(); } });
      P.forEach(function (p, i) { atomB(c, p[0], p[1], i >= 4); }); c.restore();
    }
    S1.d = function (c, u, C) {
      var ss = S1.s * C.z; c.save(); if (ss < .9) { c.beginPath(); c.arc(0, 0, 380, 0, 7); c.clip(); }
      /* жылу */
      var hz = sm(31.8, 32.6, u) * (1 - sm(37.6, 38.3, u));
      if (hz > 0) {
        [[-90, -10], [90, 50]].forEach(function (q, k) { var r = 120 + 14 * Math.sin(u * 6 + k), g = c.createRadialGradient(q[0], q[1], 0, q[0], q[1], r); g.addColorStop(0, "rgba(255,150,60," + .55 * hz + ")"); g.addColorStop(1, "rgba(255,120,40,0)"); c.fillStyle = g; c.beginPath(); c.arc(q[0], q[1], r, 0, 7); c.fill(); });
        c.save(); c.strokeStyle = "rgba(255,190,120," + .45 * hz + ")"; c.lineWidth = 2;
        for (var k = 0; k < 8; k++) { var ph = ((u * .45 + k * .125) % 1), x0 = -210 + k * 60; c.globalAlpha = hz * Math.sin(Math.PI * ph); c.beginPath(); for (var yy = 0; yy <= 70; yy += 5) { var Y = 170 - ph * 340 - yy; c.lineTo(x0 + 7 * Math.sin(yy * .12 + u * 5), Y); } c.stroke(); }
        c.restore();
        c.save(); c.globalAlpha *= hz; c.translate(285, 0); rr(c, -10, -95, 20, 170, 10); c.fillStyle = "rgba(255,255,255,.14)"; c.fill(); c.strokeStyle = "#c9d6ee"; c.lineWidth = 2; c.stroke();
        var hgt = 30 + 120 * sm(32.2, 35.5, u); c.fillStyle = "#ff6a3d"; rr(c, -5, 70 - hgt, 10, hgt, 5); c.fill(); ball(c, 0, 84, 16, "#ff6a3d"); c.restore();
        pill(c, 285, -120, "жылу", { pop: sm(32.4, 32.9, u), a: hz, bg: "#ff6a3d", fg: "#fff" });
      }
      /* іздер */
      var tr = (u > 13 && u < 19.45) || (u > 19.45 && u < 20.6) || (u > 23.3 && u < 25.5);
      if (tr) for (var g = 3; g >= 1; g--) { var Pg = pos(u - .07 * g); c.save(); c.globalAlpha *= .12 / g * 2; Pg.forEach(function (p, i) { c.fillStyle = i >= 4 ? OC : HC; c.beginPath(); c.arc(p[0], p[1], (i >= 4 ? OR : HR) * .9, 0, 7); c.fill(); }); c.restore(); }
      var P = pos(u), B = bonds(u); drawAtoms(c, P, B, 1);
      /* соқтығысу */
      if (u > 19.4 && u < 20.6) {
        var t = (u - 19.4) / 1.2, g2 = c.createRadialGradient(0, 0, 0, 0, 0, 160); g2.addColorStop(0, "rgba(255,255,255," + .9 * (1 - t) + ")"); g2.addColorStop(1, "rgba(255,255,255,0)"); c.fillStyle = g2; c.beginPath(); c.arc(0, 0, 160, 0, 7); c.fill();
        c.strokeStyle = "rgba(255,210,122," + (1 - t) + ")"; c.lineWidth = 4 * (1 - t) + 1; c.beginPath(); c.arc(0, 0, 30 + 330 * eio(t), 0, 7); c.stroke();
        P19 && [[0, 1], [2, 3], [4, 5]].forEach(function (q) { var m = lerp2(P19[q[0]], P19[q[1]], .5); c.strokeStyle = "rgba(255,210,122," + (1 - t) + ")"; c.lineWidth = 2; for (var k = 0; k < 6; k++) { var an = k * 1.047 + .3, r1 = 8 + 40 * t, r2 = 18 + 60 * t; c.beginPath(); c.moveTo(m[0] + r1 * Math.cos(an), m[1] + r1 * Math.sin(an)); c.lineTo(m[0] + r2 * Math.cos(an), m[1] + r2 * Math.sin(an)); c.stroke(); } });
      }
      /* жаңа байланыс ұшқындары */
      [[4, 0, 24.4], [4, 1, 24.5], [5, 2, 25.2], [5, 3, 25.3]].forEach(function (q) {
        var t = (u - q[2]) / .7; if (t <= 0 || t >= 1) return; var m = lerp2(P[q[0]], P[q[1]], .5);
        c.save(); c.globalAlpha *= 1 - t; c.fillStyle = "#ffd27a"; for (var k = 0; k < 5; k++) { var an = k * 1.256 + q[2], r = 6 + 34 * eio(t); c.beginPath(); c.arc(m[0] + r * Math.cos(an), m[1] + r * Math.sin(an), 3 * (1 - t) + 1, 0, 7); c.fill(); } c.restore();
      });
      /* белгілер */
      var la = sm(13.4, 13.9, u) * (1 - sm(18.6, 19.2, u));
      if (la > 0) { var m1 = lerp2(P[0], P[1], .5), m2 = lerp2(P[2], P[3], .5), m3 = lerp2(P[4], P[5], .5); pill(c, m1[0], m1[1] - 34, "H₂", { a: la, size: 13 }); pill(c, m2[0], m2[1] + 34, "H₂", { a: la, size: 13 }); pill(c, m3[0], m3[1] - 40, "O₂", { a: la, size: 13, bg: OC, fg: "#fff" }); }
      var wa = sm(28.4, 28.9, u) * (1 - sm(31.4, 31.9, u)); if (wa > 0) { pill(c, -90, -78, "H₂O", { pop: sm(28.4, 28.9, u), a: wa, bg: "#4f8cff", fg: "#fff" }); pill(c, 90, 112, "H₂O", { pop: sm(28.6, 29.1, u), a: wa, bg: "#4f8cff", fg: "#fff" }); }
      var fa = sm(34.6, 35.1, u) * (1 - sm(37.6, 38.1, u)); if (fa > 0) pill(c, 0, 150, "өнімі — тек су", { pop: sm(34.6, 35.1, u), a: fa, size: 14 });
      c.restore();
    };
    /* S2: санау тақтасы */
    var L = [[-247, -35, 0], [-213, -35, 0], [-247, 40, 0], [-213, 40, 0], [-142, 2, 1], [-98, 2, 1]], RG = [[94, -8, 0], [166, -8, 0], [174, 67, 0], [246, 67, 0], [130, -35, 1], [210, 40, 1]];
    var LT = [41.0, 41.3, 41.6, 41.9, 42.4, 42.7], RT = [44.6, 44.85, 45.1, 45.35, 45.7, 45.95];
    function group(c, A, Bd, ticks, u, k) {
      Bd.forEach(function (q) { bnd(c, [A[q[0]][0] * k, A[q[0]][1] * k], [A[q[1]][0] * k, A[q[1]][1] * k], 1, 7 * k); });
      A.forEach(function (p, i) {
        var t = ticks ? (u - ticks[i]) / .5 : -1; atomB(c, p[0] * k, p[1] * k, p[2], k * (t > 0 && t < 1 ? 1 + .3 * Math.sin(Math.PI * t) : 1));
        if (ticks && u > ticks[i]) { c.strokeStyle = "#ffd27a"; c.lineWidth = 2.5; c.beginPath(); c.arc(p[0], p[1], (p[2] ? OR : HR) + 5, 0, 7); c.stroke(); }
      });
    }
    var LB = [[0, 1], [2, 3], [4, 5]], RB = [[4, 0], [4, 1], [5, 2], [5, 3]];
    S2.d = function (c, u) {
      var a0 = sm(37.8, 38.6, u);
      c.save(); c.globalAlpha *= a0;
      pill(c, -175, -88, "басында", { pop: sm(38.4, 38.9, u), size: 14 }); pill(c, 170, -88, "соңында", { pop: sm(38.6, 39.1, u), size: 14 });
      group(c, L, LB, LT, u, 1); group(c, RG, RB, RT, u, 1);
      c.fillStyle = "#c9d6ee"; c.font = "800 34px " + FONT; c.textAlign = "center"; c.textBaseline = "middle"; c.fillText("→", 0, 10);
      c.font = "700 18px " + FONT; c.fillText("+", -176, 4);
      function cnt(tk, a, b) { var n = 0; for (var i = a; i < b; i++) if (u > tk[i]) n++; return n; }
      [[-175, LT], [170, RT]].forEach(function (q) { var h = cnt(q[1], 0, 4), o = cnt(q[1], 4, 6); pill(c, q[0] - 42, 125, "H: " + h, { pop: sm(q[1][0] - .3, q[1][0], u), size: 16 }); pill(c, q[0] + 42, 125, "O: " + o, { pop: sm(q[1][0] - .3, q[1][0], u), size: 16, bg: OC, fg: "#fff" }); });
      var eq = sm(46.0, 46.4, u); if (eq > 0) { var gl = 1 + .15 * Math.sin(Math.PI * sm(46.0, 46.7, u)); c.save(); c.translate(0, 125); c.scale(gl, gl); c.globalAlpha *= eq; c.fillStyle = "#ffd27a"; c.font = "800 30px " + FONT; c.fillText("=", 0, 2); c.restore(); }
      /* таразы */
      var ba = sm(46.8, 47.4, u); if (ba > 0) {
        c.save(); c.globalAlpha *= ba; c.translate(0, 290); var an = u > 47.2 ? .14 * Math.sin((u - 47.2) * 4.2) * Math.exp(-(u - 47.2) * 1.3) : .14;
        c.strokeStyle = "#c9d6ee"; c.lineWidth = 5; c.lineCap = "round"; c.beginPath(); c.moveTo(0, -70); c.lineTo(0, 110); c.moveTo(-60, 110); c.lineTo(60, 110); c.stroke();
        var ca = Math.cos(an), sa = Math.sin(an);
        c.beginPath(); c.moveTo(-200 * ca, -70 - 200 * sa); c.lineTo(200 * ca, -70 + 200 * sa); c.stroke();
        [[-1, L, LB], [1, RG, RB]].forEach(function (q) {
          var px = q[0] * 200 * ca, py = -70 + q[0] * 200 * sa; c.lineWidth = 2; c.beginPath(); c.moveTo(px, py); c.lineTo(px - 70, py + 90); c.moveTo(px, py); c.lineTo(px + 70, py + 90); c.stroke();
          c.lineWidth = 5; c.beginPath(); c.moveTo(px - 85, py + 90); c.lineTo(px + 85, py + 90); c.stroke();
          var cxm = q[0] < 0 ? -172 : 170; c.save(); c.translate(px - cxm * .45, py + 62); group(c, q[1], q[2], null, u, .45); c.restore();
        });
        c.restore();
        pill(c, 0, 450, "m(бастапқы) = m(соңғы)", { pop: sm(48.2, 48.7, u), a: ba, size: 15, bg: "#ffd27a" });
      }
      c.restore();
    };
    /* S0: тығыз жабық колба таразы үстінде */
    var BL = [[[-34, -20, 0], [0, -20, 0], [-34, 26, 0], [0, 26, 0], [44, -6, 1], [44, 34, 1]], [[-40, -14, 0], [20, -14, 0], [-10, 44, 0], [50, 44, 0], [-10, -34, 1], [20, 22, 1]]];
    S0.d = function (c, u, C) {
      var lt = 1 - sm(.35, .8, S1.s * C.z);
      c.save(); c.translate(-150, 20);
      c.fillStyle = "rgba(120,170,255," + .16 * lt + ")"; c.beginPath(); c.arc(0, 0, 76, 0, 7); c.fill();
      c.strokeStyle = "#5b6f8c"; c.lineWidth = 3; c.beginPath(); c.arc(0, 0, 76, -1.33, 4.47); c.lineTo(-18, -120); c.moveTo(18, -74); c.lineTo(18, -120); c.stroke();
      rr(c, -24, -136, 48, 20, 5); c.fillStyle = "#8a6d5a"; c.fill();
      c.fillStyle = "#c9d3e2"; rr(c, -95, 80, 190, 8, 3); c.fill(); rr(c, -100, 88, 200, 42, 8); c.fillStyle = "#dfe6f0"; c.fill(); c.strokeStyle = "#b9c8de"; c.lineWidth = 2; c.stroke();
      rr(c, -42, 96, 84, 26, 5); c.fillStyle = "#0A1330"; c.fill(); c.fillStyle = "#6ff0b0"; c.font = "700 16px " + FONT; c.textAlign = "center"; c.textBaseline = "middle"; c.fillText("m", 0, 110);
      c.restore();
      /* атомдар қайта жиналады */
      var ba = sm(.4, .9, u) * (1 - sm(8.2, 8.8, u)); if (ba > 0) {
        c.save(); c.translate(150, 10); c.globalAlpha *= ba; var mt = sm(5.6, 7.2, u);
        var P = BL[0].map(function (p, i) { var q = lerp2(p, BL[1][i], back(cl((u - 5.6 - i * .12) / 1.2, 0, 1))); return [q[0], q[1] - 30 * Math.sin(Math.PI * cl((u - 5.6 - i * .12) / 1.2, 0, 1)), p[2]]; });
        var b1 = 1 - sm(5.5, 5.7, u), b2 = sm(6.9, 7.3, u);
        [[0, 1, b1], [2, 3, b1], [4, 5, b1], [4, 0, b2], [4, 1, b2], [5, 2, b2], [5, 3, b2]].forEach(function (q) { bnd(c, P[q[0]], P[q[1]], q[2], 6); });
        P.forEach(function (p, i) { var pp = back(sm(.5 + i * .22, .9 + i * .22, u)); if (pp > 0) atomB(c, p[0], p[1], p[2], .85 * pp); });
        c.restore();
        pill(c, 150, -78, "6 атом", { pop: sm(1.9, 2.4, u), a: ba, size: 14 });
        var keep = sm(3.0, 3.5, u); if (keep > 0) pill(c, 150, 100, "+0  −0", { pop: keep, a: ba * (1 - sm(5.2, 5.6, u)), size: 14, bg: "#0040EC", fg: "#fff" });
      }
      /* теңдеу бөлік-бөлік */
      var ea = sm(8.5, 8.9, u) * (1 - sm(12.2, 12.8, u)); if (ea > 0) {
        var E = [["2H₂", -30, "сутек"], ["+", 35], ["O₂", 90, "оттек"], ["→", 155], ["2H₂O", 240, "су"]];
        E.forEach(function (q, k) {
          var t0 = 8.7 + k * .42, pp = back(sm(t0, t0 + .4, u)); if (pp <= 0) return;
          c.save(); c.globalAlpha *= ea; c.translate(q[1], -96 + 16 * (1 - pp)); c.scale(pp, pp);
          c.fillStyle = q[2] ? "#0A1330" : "#0040EC"; c.font = "800 " + (q[2] ? 32 : 28) + "px " + FONT; c.textAlign = "center"; c.textBaseline = "middle"; c.fillText(q[0], 0, 0);
          if (q[2]) { c.font = "600 12px " + FONT; c.fillStyle = "#43575f"; c.fillText(q[2], 0, 26); } c.restore();
        });
      }
    };
    var ST = [S0, S1, S2];
    var SAY = [["Атом *жоғалмайды* та, *пайда* *болмайды* да", .5, 5.1], ["Атомдар тек *қайта* *жиналады*", 5.4, 8.3], ["Молекулалар *жақындайды*", 13.0, 18.2],
      ["Ескі байланыстар *үзіледі*", 19.5, 22.9], ["Жаңа байланыстар *түзіледі*", 23.3, 28.2], ["Жаңа зат — *су*", 28.5, 31.5], ["*Жылу* бөлінеді, сутек — таза отын", 32.0, 38.0],
      ["Атомдарды *санайық*", 38.4, 46.5], ["Атом саны өзгермейді → *масса* *өзгермейді*", 46.8, 50.3]];
    return function (c, u) {
      var C = cam(u), toN = sm(.35, .8, S1.s * C.z) * (1 - sm(50.2, 51.2, u)), hot = sm(31.8, 32.6, u) * (1 - sm(37.6, 38.4, u));
      c.fillStyle = mix(mix("#F3F6FB", "#0A1330", toN).replace(/rgb\((\d+),(\d+),(\d+)\)/, function (m, r, g, b) { return "#" + [r, g, b].map(function (x) { return ("0" + (+x).toString(16)).slice(-2); }).join(""); }), "#2a1410", hot); c.fillRect(0, 0, W, H);
      [[1, .5], [10, 1]].forEach(function (q) {
        var g = Math.pow(10, Math.ceil(Math.log(36 / C.z) / Math.LN10)) * q[0], sp = g * C.z, al = (q[1] === 1 ? .12 : .07) * sm(10, 40, sp); if (al <= 0) return;
        c.strokeStyle = toN > .5 ? "rgba(140,170,255," + al + ")" : "rgba(0,64,236," + al * .8 + ")"; c.lineWidth = 1; c.beginPath();
        var x0 = W / 2 - ((C.x % g) + g) % g * C.z, y0 = H / 2 - ((C.y % g) + g) % g * C.z;
        for (var x = x0 - Math.ceil(x0 / sp) * sp; x < W; x += sp) { c.moveTo(x, 0); c.lineTo(x, H); }
        for (var y = y0 - Math.ceil(y0 / sp) * sp; y < H; y += sp) { c.moveTo(0, y); c.lineTo(W, y); }
        c.stroke();
      });
      ST.forEach(function (st) {
        var ss = st.s * C.z, ta = sm(st.w[0], st.w[0] + .5, u) * (1 - sm(st.w[1] - .5, st.w[1], u)), a = ta * sm(st === S0 ? .02 : .05, st === S0 ? .08 : .12, ss) * (st === S0 ? 1 - sm(1.6, 3, ss) : 1);
        if (a < .01) return;
        c.save(); c.globalAlpha = a; c.translate(W / 2 + (st.x - C.x) * C.z, H / 2 + (st.y - C.y) * C.z); c.scale(ss, ss); st.d(c, u, C); c.restore();
      });
      /* соқтығысу жарқылы */
      if (u > 19.42 && u < 19.8) { c.fillStyle = "rgba(255,255,255," + .35 * (1 - (u - 19.42) / .38) + ")"; c.fillRect(0, 0, W, H); }
      SAY.forEach(function (q) { sayCard(c, q[0], q[1], q[2], u); });
      /* соңғы мөр */
      var st = sm(50.5, 50.95, u); if (st > 0) {
        c.save(); c.translate(W / 2, 64); var k = back(st) * (1 + .5 * (1 - st)); c.scale(k, k); c.globalAlpha = st;
        c.font = "800 26px " + FONT; var tw = c.measureText("Масса сақталу заңы").width + 48; rr(c, -tw / 2, -28, tw, 56, 10); c.fillStyle = "#ffffff"; c.fill(); c.strokeStyle = "#0040EC"; c.lineWidth = 3; c.stroke();
        c.fillStyle = "#0040EC"; c.textAlign = "center"; c.textBaseline = "middle"; c.fillText("Масса сақталу заңы", 0, 1); c.restore();
        var rg = (u - 50.5) / .8; if (rg > 0 && rg < 1) { c.strokeStyle = "rgba(0,64,236," + (1 - rg) + ")"; c.lineWidth = 3; c.beginPath(); c.arc(W / 2, 64, 120 + 160 * rg, 0, 7); c.stroke(); }
      }
      if (u < 3.2) { var M = sm(0, .5, u) * (1 - sm(2.5, 3.2, u)); if (M > 0) { c.save(); c.globalAlpha = M; c.font = "800 22px " + FONT; var w = c.measureText(v.n).width + 40;
        c.fillStyle = "#0040EC"; c.fillRect(24, H - 92, w, 6); c.fillStyle = "rgba(255,255,255,.92)"; c.fillRect(24, H - 86, w, 52); c.fillStyle = "#0A1330"; c.textBaseline = "middle"; c.textAlign = "left"; c.fillText(v.n, 44, H - 60); c.restore(); } }
      var tot = v.sc.reduce(function (s, q) { return s + q.d; }, 0); c.fillStyle = "#0040EC"; c.fillRect(0, H - 4, W * cl(u / tot, 0, 1), 4);
    };
  }

  /* ---------- «Қышқыл, сілті және pH» (V279 сынақ: мәтін заттың өзінен шыққан нұсқармен шығады) ---------- */
  var CM = null;
  function callout(c, ax, ay, bx, by, txt, t0, t1, u, o) {
    o = o || {}; if (u < t0 || !CM) return; var a = 1 - sm(t1 - .3, t1, u); if (a <= 0) return;
    var M = c.getTransform(), I = CM.inverse(), P = I.transformPoint(M.transformPoint(new DOMPoint(ax, ay))), Q = I.transformPoint(M.transformPoint(new DOMPoint(bx, by)));
    if (P.x < -10 || P.x > W + 10 || P.y < -10 || P.y > H + 10) return;
    c.save(); c.setTransform(CM); c.globalAlpha *= a;
    var col = o.col || "#ffd27a", fs = o.size || 15; c.font = "700 " + fs + "px " + FONT;
    var tw = c.measureText(txt).width, wf = tw + 24, h = fs * 2.2, dx = Q.x - P.x, dy = Q.y - P.y, L = Math.hypot(dx, dy) || 1, LL = o.len || 56; dx = dx / L * LL; dy = dy / L * LL;
    var dir = dx >= 0 ? 1 : -1, ex = P.x + dx;
    if (dir > 0 && ex + 6 + wf > W - 12) ex = W - 18 - wf; else if (dir < 0 && ex - 6 - wf < 12) ex = 18 + wf;
    var ey = cl(P.y + dy, h / 2 + 10, H - h / 2 - 16), ax2 = P.x, ay2 = P.y;
    var p1 = eio(cl((u - t0) / .4, 0, 1)), pu = .5 + .5 * Math.sin(u * 6);
    c.strokeStyle = col; c.fillStyle = col; c.lineWidth = 2; c.beginPath(); c.arc(ax2, ay2, 5 + 5 * pu * p1, 0, 7); c.stroke(); c.beginPath(); c.arc(ax2, ay2, 3, 0, 7); c.fill();
    var tx = ax2 + (ex - ax2) * p1, ty = ay2 + (ey - ay2) * p1; c.lineWidth = 2.2; c.lineCap = "round"; c.beginPath(); c.moveTo(ax2, ay2); c.lineTo(tx, ty); c.stroke();
    var an = Math.atan2(ey - ay2, ex - ax2); c.beginPath(); c.moveTo(tx + 3 * Math.cos(an), ty + 3 * Math.sin(an)); c.lineTo(tx - 10 * Math.cos(an - .45), ty - 10 * Math.sin(an - .45)); c.lineTo(tx - 10 * Math.cos(an + .45), ty - 10 * Math.sin(an + .45)); c.closePath(); c.fill();
    var p2 = sm(t0 + .35, t0 + .6, u); if (p2 > 0) {
      var w = wf * eio(p2), x = dir > 0 ? ex + 6 : ex - 6 - w, x0 = dir > 0 ? ex + 6 : ex - 6 - wf;
      if (o.shadow) { c.shadowColor = "rgba(60,40,20,.25)"; c.shadowOffsetY = 3; c.shadowBlur = 6; } rr(c, x, ey - h / 2, w, h, o.rad == null ? 7 : o.rad); c.fillStyle = o.fill || "#ffffff"; c.fill(); c.shadowColor = "transparent"; c.strokeStyle = col; c.lineWidth = o.bw == null ? 2 : o.bw; if (c.lineWidth) c.stroke(); if (o.tape) { c.fillStyle = "rgba(242,209,107,.75)"; c.fillRect(x + w / 2 - 18, ey - h / 2 - 7, 36, 12); }
      var p3 = cl((u - t0 - .5) / (.025 * txt.length + .15), 0, 1); c.save(); c.beginPath(); c.rect(Math.max(x, x0), ey - h / 2, 12 + tw * p3, h); c.clip();
      c.fillStyle = o.tc || "#0A1330"; c.textAlign = "left"; c.textBaseline = "middle"; c.fillText(txt, x0 + 12, ey + 1); c.restore();
    }
    c.restore();
  }
  function acidWorld(v) {
    var S0 = { x: 0, y: 0, s: 1, w: [-9, 999] }, S1 = { x: -170, y: 0, s: .05, w: [2.6, 10.4] }, S2 = { x: 170, y: 10, s: .05, w: [11.0, 15.6] }, S5 = { x: 760, y: 352, s: .05, w: [38.6, 44.6] };
    function K(t, st, x, y, z) { return { t: t, x: st.x + x * st.s, y: st.y + y * st.s, z: z / st.s }; }
    var CAM = [K(0, S0, -170, 0, 1.3), K(2.3, S0, -170, 0, 1.5), K(3.8, S1, 0, 0, 1), K(8.6, S1, 0, 0, 1.08), K(9.9, S0, 0, 0, 1.0), K(10.4, S0, 0, 0, 1.0), K(11.4, S0, 170, 10, 1.6),
      K(12.8, S2, 0, 0, 1), K(14.0, S2, 0, 0, 1.06), K(15.2, S0, 170, 10, 1.5), K(16.4, S0, 170, 10, 1.45), K(17.6, S0, 0, 290, 1.0), K(31.4, S0, 0, 290, 1.03), K(32.2, S0, 0, 270, 1.0),
      K(34.7, S0, 0, 270, 1.02), K(35.8, S0, 760, 290, 1.0), K(38.4, S0, 760, 300, 1.05), K(39.7, S5, 0, 0, 1), K(43.0, S5, 0, 0, 1.08), K(44.4, S0, 760, 290, 1.0), K(51, S0, 760, 290, .96)];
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
    var UI = ["#d7263d", "#e4422c", "#ef6a2d", "#f4902f", "#f9b233", "#f6d63b", "#d9e03c", "#8cc63f", "#3fae49", "#1f9d8a", "#1c8fc4", "#2463b5", "#3a3c9e", "#4b2c8a", "#5a1f78"];
    function hion(c, x, y, k) { k = k || 1; var g = c.createRadialGradient(x, y, 0, x, y, 22 * k); g.addColorStop(0, "rgba(255,210,122,.45)"); g.addColorStop(1, "rgba(255,210,122,0)"); c.fillStyle = g; c.beginPath(); c.arc(x, y, 22 * k, 0, 7); c.fill(); ball(c, x, y, 10 * k, "#f2f4f8"); c.fillStyle = "#e5484d"; c.font = "800 " + 13 * k + "px " + FONT; c.textAlign = "center"; c.textBaseline = "middle"; c.fillText("+", x, y + 1); }
    function ohion(c, x, y, an, k) { k = k || 1; var hx = x + 22 * k * Math.cos(an), hy = y + 22 * k * Math.sin(an); ball(c, hx, hy, 9 * k, "#e9eef6"); ball(c, x, y, 15 * k, "#e5484d"); c.fillStyle = "#fff"; c.font = "800 " + 15 * k + "px " + FONT; c.textAlign = "center"; c.textBaseline = "middle"; c.fillText("−", x, y + 1); }
    function water(c, x, y, an, al) { c.save(); c.globalAlpha *= al; c.translate(x, y); c.rotate(an); ball(c, -15, 11, 8, "#e9eef6"); ball(c, 15, 11, 8, "#e9eef6"); ball(c, 0, 0, 12, "#e5484d"); c.restore(); }
    function wpos(i, u, sp) { var bx = -300 + 600 * rnd(i * 7 + 1), by = -165 + 330 * rnd(i * 7 + 2), f1 = .3 + .5 * rnd(i * 7 + 3), f2 = .3 + .5 * rnd(i * 7 + 4); return [bx + 60 * sp * Math.sin(u * f1 + i), by + 40 * sp * Math.cos(u * f2 + 2 * i)]; }
    function bg(c, u, n) { for (var i = 0; i < n; i++) { var p = wpos(i + 50, u, .4); water(c, p[0], p[1], u * .3 + i, .25); } }
    S1.d = function (c, u) {
      bg(c, u, 16);
      for (var i = 0; i < 16; i++) { var p = wpos(i, u, 1.6); if (i === 5 && u > 6.2) for (var g = 1; g < 5; g++) { var q = wpos(i, u - .09 * g, 1.6); c.save(); c.globalAlpha *= .14; c.fillStyle = "#ffd27a"; c.beginPath(); c.arc(q[0], q[1], 10, 0, 7); c.fill(); c.restore(); } hion(c, p[0], p[1]); }
      var a0 = wpos(0, u, 1.6), a5 = wpos(5, u, 1.6);
      callout(c, a0[0], a0[1] - 12, a0[0] + 50, a0[1] - 60, "H⁺ — сутек ионы", 4.0, 6.5, u);
      callout(c, a5[0] + 12, a5[1], a5[0] + 70, a5[1] + 45, "еркін қозғалады", 6.5, 9.0, u);
    };
    S2.d = function (c, u) {
      bg(c, u, 16);
      for (var i = 0; i < 13; i++) { var p = wpos(i + 20, u, 1.3); ohion(c, p[0], p[1], u * .8 + i); }
      if (S2.k == null) { var bd = 1e9; for (var j = 0; j < 13; j++) { var q = wpos(j + 20, 13.2, 1.3), d = Math.hypot(q[0] + 60, q[1] - 30); if (d < bd) { bd = d; S2.k = j + 20; } } } var a = wpos(S2.k, u, 1.3); callout(c, a[0], a[1] - 16, a[0] + 50, a[1] - 64, "OH⁻ — гидроксид ионы", 12.9, 14.4, u);
    };
    var MP = [[-150, -80], [-40, -100], [80, -70], [-120, 60], [10, 80], [140, 50]];
    S5.d = function (c, u) {
      bg(c, u, 10);
      MP.forEach(function (m, k) {
        var tk = 39.4 + k * .55, e = eio(cl((u - (tk - 1.3)) / 1.3, 0, 1)), sH = [-300 + 30 * k, -150 + 60 * k], sO = [300 - 25 * k, 160 - 60 * k];
        if (u < tk) { var w1 = wpos(k + 70, u, .8), w2 = wpos(k + 80, u, .8); hion(c, sH[0] + (m[0] - 20 - sH[0]) * e + (1 - e) * (w1[0] * .2), sH[1] + (m[1] - sH[1]) * e); ohion(c, sO[0] + (m[0] + 14 - sO[0]) * e, sO[1] + (m[1] - sO[1]) * e + (1 - e) * w2[1] * .2, 0); }
        else { var t = (u - tk) / .6; water(c, m[0], m[1], .2 * Math.sin(u + k), 1);
          if (t < 1) { c.save(); c.globalAlpha *= 1 - t; c.strokeStyle = "#ffd27a"; c.lineWidth = 3; c.beginPath(); c.arc(m[0], m[1], 14 + 40 * t, 0, 7); c.stroke(); c.restore(); } }
      });
      callout(c, MP[0][0] + 10, MP[0][1] - 14, MP[0][0] + 60, MP[0][1] - 62, "H⁺ + OH⁻ → H₂O", 40.0, 43.3, u);
    };
    function beaker(c, x, y, rot, lev, col, al) {
      c.save(); c.translate(x, y); c.rotate(rot); c.globalAlpha *= al == null ? 1 : al;
      if (lev > 0) { var top = 55 - 110 * lev, xw = 38 + 7 * (55 - top) / 110; c.fillStyle = col; c.globalAlpha *= .75; c.beginPath(); c.moveTo(-xw, top); c.lineTo(xw, top); c.lineTo(38, 55); c.lineTo(-38, 55); c.closePath(); c.fill(); c.globalAlpha /= .75; }
      c.strokeStyle = "#5b6f8c"; c.lineWidth = 3; c.lineJoin = "round"; c.beginPath(); c.moveTo(-45, -58); c.lineTo(-38, 55); c.lineTo(38, 55); c.lineTo(45, -58); c.stroke(); c.restore();
    }
    S0.d = function (c, u) {
      /* лимон */
      c.save(); c.translate(-170, 0); var lp = back(sm(.1, .7, u)); c.scale(lp, lp);
      c.fillStyle = "#f5c518"; c.beginPath(); c.arc(0, 0, 80, 0, 7); c.fill(); c.fillStyle = "#fff6bf"; c.beginPath(); c.arc(0, 0, 70, 0, 7); c.fill();
      for (var k = 0; k < 9; k++) { var a = k * 6.283 / 9; c.fillStyle = "#ffe066"; c.beginPath(); c.moveTo(6 * Math.cos(a + .35), 6 * Math.sin(a + .35)); c.arc(0, 0, 64, a + .08, a + .62); c.closePath(); c.fill(); }
      c.restore();
      callout(c, -150, -40, -70, -95, "лимон — қышқыл", .8, 3.0, u, { col: "#0040EC" });
      /* сабын */
      var sl = u > 14.6 ? 50 * Math.sin(Math.PI * sm(14.6, 16.2, u)) : 0;
      c.save(); c.translate(170 + sl, 10); var spp = back(sm(9.6, 10.2, u)); c.scale(spp, spp);
      rr(c, -70, -38, 140, 76, 22); c.fillStyle = "#9fd3f5"; c.fill(); rr(c, -58, -28, 116, 56, 16); c.fillStyle = "#bfe4fb"; c.fill();
      for (k = 0; k < 9; k++) { var bx = -60 + 120 * rnd(k + 3), by = -40 - 26 * rnd(k + 9) - 10 * Math.sin(u * 2 + k), r = 6 + 9 * rnd(k + 5); c.strokeStyle = "rgba(90,150,210,.7)"; c.lineWidth = 2; c.beginPath(); c.arc(bx, by, r, 0, 7); c.stroke(); }
      if (sl) { c.strokeStyle = "rgba(90,150,210," + .6 * Math.sin(Math.PI * sm(14.6, 16.2, u)) + ")"; c.lineWidth = 2; for (k = 0; k < 3; k++) { c.beginPath(); c.moveTo(-90 - 20 * k, -15 + 15 * k); c.lineTo(-130 - 20 * k, -15 + 15 * k); c.stroke(); } }
      c.restore();
      c.strokeStyle = "#b9c8de"; c.lineWidth = 3; c.beginPath(); c.moveTo(60, 50); c.lineTo(300, 50); c.stroke();
      callout(c, 150, -20, 90, -80, "сабын — сілті", 10.7, 13.5, u, { col: "#0040EC" });
      callout(c, 200 + sl, 40, 240, 92, "сілті — тайғақ", 14.9, 17.2, u, { col: "#0040EC" });
      /* pH шкаласы */
      var cw = 36, x0 = -7.5 * cw;
      for (k = 0; k < 15; k++) {
        var pp = back(sm(17.9 + k * .1, 18.3 + k * .1, u)); if (pp <= 0) continue; var cx = x0 + k * cw + cw / 2;
        var hl = k <= 6 ? sm(25.6, 26.2, u) * (1 - sm(27.6, 28, u)) : k === 7 ? sm(27.9, 28.4, u) * (1 - sm(29.6, 30, u)) : sm(29.9, 30.4, u) * (1 - sm(31.5, 32, u));
        c.save(); c.translate(cx, 300 - 10 * hl); c.scale(pp, pp); rr(c, -cw / 2 + 1, -26, cw - 2, 52, 5); c.fillStyle = UI[k]; c.fill();
        c.fillStyle = k >= 4 && k <= 8 ? "#0A1330" : "#ffffff"; c.font = "800 16px " + FONT; c.textAlign = "center"; c.textBaseline = "middle"; c.fillText(k, 0, 1); c.restore();
      }
      callout(c, x0, 280, x0 + 40, 220, "pH шкаласы", 19.0, 22.4, u, { col: "#0040EC" });
      callout(c, x0 + cw / 2, 328, x0 + 60, 380, "0", 22.7, 25.0, u, { col: "#0040EC", size: 17 });
      callout(c, -x0 - cw / 2, 328, -x0 - 60, 380, "14", 23.4, 25.0, u, { col: "#0040EC", size: 17 });
      function brace(a, b, t0, t1, txt, col) { var p = sm(t0, t0 + .4, u) * (1 - sm(t1 - .3, t1, u)); if (p <= 0) return; var xa = x0 + a * cw + 3, xb = x0 + (b + 1) * cw - 3, m = (xa + xb) / 2;
        c.save(); c.globalAlpha *= p; c.strokeStyle = col; c.lineWidth = 3; c.beginPath(); c.moveTo(xa, 340); c.lineTo(xa, 350); c.lineTo(m - (m - xa) * (1 - eio(p)), 350); c.moveTo(xb, 340); c.lineTo(xb, 350); c.lineTo(m + (xb - m) * (1 - eio(p)), 350); c.stroke(); c.restore();
        callout(c, m, 352, m + (m < -10 ? -5 : 5), 400, txt, t0 + .3, t1, u, { col: col, len: m > -10 && m < 40 ? 92 : 50 }); }
      brace(0, 6, 25.5, 31.5, "қышқыл  (pH < 7)", "#d7263d"); brace(7, 7, 27.8, 31.5, "бейтарап", "#3fae49"); brace(8, 14, 29.8, 31.5, "сілті  (pH > 7)", "#3a3c9e");
      /* индикатор қағазы */
      var ip = sm(31.9, 32.4, u) * (1 - sm(34.6, 35.2, u)); if (ip > 0) {
        var px = x0 + cw * (2.5 + 8 * sm(33.3, 34.2, u)), dip = 30 * Math.sin(Math.PI * sm(32.3, 33.0, u)) + 30 * Math.sin(Math.PI * sm(34.0, 34.6, u));
        var pc = u < 32.7 ? "#f3ead2" : u < 34.3 ? mix("#f3ead2", UI[2], sm(32.6, 32.9, u)) : mix(UI[2], UI[10], sm(34.2, 34.5, u));
        c.save(); c.globalAlpha *= ip; c.translate(px, 200 + dip); rr(c, -12, -50, 24, 100, 4); c.fillStyle = "#f3ead2"; c.fill(); rr(c, -12, 10, 24, 40, 4); c.fillStyle = pc; c.fill(); c.strokeStyle = "#b9c8de"; c.lineWidth = 1.5; rr(c, -12, -50, 24, 100, 4); c.stroke(); c.restore();
        callout(c, px + 12, 170 + dip, px + 70, 140, "индикатор қағазы", 32.1, 35.0, u, { col: "#0040EC" });
      }
      /* бейтараптану */
      var nb = sm(35.0, 35.6, u); if (nb > 0) {
        var acidC = UI[1], baseC = UI[12];
        var tl = sm(35.6, 36.1, u) * (1 - sm(37.0, 37.5, u)), tr2 = sm(36.8, 37.3, u) * (1 - sm(38.0, 38.5, u));
        var lev = .45 * sm(35.9, 37.2, u) + .25 * sm(37.0, 38.3, u), mc = u < 43.5 ? mix(acidC, baseC, sm(37.0, 38.3, u) * .55) : mix(mix(acidC, baseC, .55).replace(/rgb\((\d+),(\d+),(\d+)\)/, function (m, r, g, b) { return "#" + [r, g, b].map(function (x) { return ("0" + (+x).toString(16)).slice(-2); }).join(""); }), UI[7], sm(43.5, 44.8, u));
        var L0 = [600 + 85 * tl, 300 - 75 * tl], R0 = [920 - 85 * tr2, 300 - 75 * tr2];
        c.save(); c.globalAlpha *= nb;
        if (tl > .6) { var lx = L0[0] + 45 * Math.cos(1.1 * tl) + 58 * Math.sin(1.1 * tl), ly = L0[1] + 45 * Math.sin(1.1 * tl) - 58 * Math.cos(1.1 * tl); c.strokeStyle = acidC; c.lineWidth = 7; c.lineCap = "round"; c.beginPath(); c.moveTo(lx, ly); c.quadraticCurveTo(lx + 20, ly + 10, 752, 390 - 110 * lev); c.stroke(); }
        if (tr2 > .6) { var rx = R0[0] - 45 * Math.cos(1.1 * tr2) - 58 * Math.sin(1.1 * tr2), ry = R0[1] + 45 * Math.sin(1.1 * tr2) - 58 * Math.cos(1.1 * tr2); c.strokeStyle = baseC; c.lineWidth = 7; c.lineCap = "round"; c.beginPath(); c.moveTo(rx, ry); c.quadraticCurveTo(rx - 20, ry + 10, 768, 390 - 110 * lev); c.stroke(); }
        beaker(c, L0[0], L0[1], 1.1 * tl, .6 - .45 * sm(35.9, 37.2, u), acidC); beaker(c, R0[0], R0[1], -1.1 * tr2, .5 - .25 * sm(37.0, 38.3, u), baseC); beaker(c, 760, 335, 0, lev, mc);
        c.restore();
        callout(c, L0[0] - 30, L0[1] - 20, L0[0] - 80, L0[1] - 70, "қышқыл", 35.4, 38.4, u, { col: "#d7263d" }); callout(c, R0[0] + 30, R0[1] - 20, R0[0] + 80, R0[1] - 70, "сілті", 35.7, 38.4, u, { col: "#3a3c9e" });
        callout(c, 790, 350, 850, 300, "pH ≈ 7 — бейтарап", 44.6, 47.7, u, { col: "#3fae49" });
      }
    };
    var ST = [S0, S1, S2, S5];
    return function (c, u) {
      CM = c.getTransform(); var C = cam(u), toN = 0; [S1, S2, S5].forEach(function (s) { var ta = sm(s.w[0], s.w[0] + .5, u) * (1 - sm(s.w[1] - .5, s.w[1], u)); toN = Math.max(toN, ta * sm(.15, .45, s.s * C.z)); });
      c.fillStyle = mix("#F3F6FB", "#0A1330", toN); c.fillRect(0, 0, W, H);
      [[1, .5], [10, 1]].forEach(function (q) {
        var g = Math.pow(10, Math.ceil(Math.log(36 / C.z) / Math.LN10)) * q[0], sp = g * C.z, al = (q[1] === 1 ? .12 : .07) * sm(10, 40, sp); if (al <= 0) return;
        c.strokeStyle = toN > .5 ? "rgba(140,170,255," + al + ")" : "rgba(0,64,236," + al * .8 + ")"; c.lineWidth = 1; c.beginPath();
        var x0 = W / 2 - ((C.x % g) + g) % g * C.z, y0 = H / 2 - ((C.y % g) + g) % g * C.z;
        for (var x = x0 - Math.ceil(x0 / sp) * sp; x < W; x += sp) { c.moveTo(x, 0); c.lineTo(x, H); }
        for (var y = y0 - Math.ceil(y0 / sp) * sp; y < H; y += sp) { c.moveTo(0, y); c.lineTo(W, y); }
        c.stroke();
      });
      ST.forEach(function (st) {
        var ss = st.s * C.z, ta = sm(st.w[0], st.w[0] + .5, u) * (1 - sm(st.w[1] - .5, st.w[1], u)), a = ta * (st === S0 ? 1 - sm(2.5, 7, ss) : sm(.1, .3, ss));
        if (a < .01) return;
        c.save(); c.globalAlpha = a; c.translate(W / 2 + (st.x - C.x) * C.z, H / 2 + (st.y - C.y) * C.z); c.scale(ss, ss); st.d(c, u, C); c.restore();
      });
      var st = sm(48.0, 48.45, u); if (st > 0) {
        c.save(); c.translate(W / 2, 64); var k = back(st) * (1 + .5 * (1 - st)); c.scale(k, k); c.globalAlpha = st;
        c.font = "800 26px " + FONT; var tw = c.measureText("Бейтараптану").width + 48; rr(c, -tw / 2, -28, tw, 56, 10); c.fillStyle = "#ffffff"; c.fill(); c.strokeStyle = "#0040EC"; c.lineWidth = 3; c.stroke();
        c.fillStyle = "#0040EC"; c.textAlign = "center"; c.textBaseline = "middle"; c.fillText("Бейтараптану", 0, 1); c.restore();
        var rg = (u - 48.0) / .8; if (rg > 0 && rg < 1) { c.strokeStyle = "rgba(0,64,236," + (1 - rg) + ")"; c.lineWidth = 3; c.beginPath(); c.arc(W / 2, 64, 100 + 160 * rg, 0, 7); c.stroke(); }
      }
      if (u < 3.2) { var M = sm(0, .5, u) * (1 - sm(2.5, 3.2, u)); if (M > 0) { c.save(); c.globalAlpha = M; c.font = "800 22px " + FONT; var w = c.measureText(v.n).width + 40;
        c.fillStyle = "#0040EC"; c.fillRect(24, H - 92, w, 6); c.fillStyle = "rgba(255,255,255,.92)"; c.fillRect(24, H - 86, w, 52); c.fillStyle = "#0A1330"; c.textBaseline = "middle"; c.textAlign = "left"; c.fillText(v.n, 44, H - 60); c.restore(); } }
      var tot = v.sc.reduce(function (s, q) { return s + q.d; }, 0); c.fillStyle = "#0040EC"; c.fillRect(0, H - 4, W * cl(u / tot, 0, 1), 4);
    };
  }

  /* ================= V280: ортақ сахна қозғалтқышы + жаңа стильдер ================= */
  function camOf(CAM) {
    return function (u) {
      if (u <= CAM[0].t) return CAM[0];
      for (var i = 0; i < CAM.length - 1; i++) {
        var a = CAM[i], b = CAM[i + 1]; if (u > b.t) continue;
        var e = eio((u - a.t) / (b.t - a.t)), z = Math.exp(Math.log(a.z) + (Math.log(b.z) - Math.log(a.z)) * e), w;
        if (Math.abs(Math.log(b.z / a.z)) < .4) { w = e; z = z * (1 - .06 * Math.sin(Math.PI * e) * (Math.abs(b.x - a.x) * a.z > 200 ? 1 : 0)); } else w = (1 / z - 1 / a.z) / (1 / b.z - 1 / a.z);
        return { x: a.x + (b.x - a.x) * w, y: a.y + (b.y - a.y) * w, z: z };
      }
      return CAM[CAM.length - 1];
    };
  }
  function K2(t, st, x, y, z) { return { t: t, x: st.x + x * st.s, y: st.y + y * st.s, z: z / st.s }; }
  function gridW(c, C, col, k) {
    [[1, .5], [10, 1]].forEach(function (q) {
      var g = Math.pow(10, Math.ceil(Math.log(36 / C.z) / Math.LN10)) * q[0], sp = g * C.z, al = (q[1] === 1 ? .12 : .07) * sm(10, 40, sp) * (k == null ? 1 : k); if (al <= 0) return;
      c.strokeStyle = col.replace("A", al); c.lineWidth = 1; c.beginPath();
      var x0 = W / 2 - ((C.x % g) + g) % g * C.z, y0 = H / 2 - ((C.y % g) + g) % g * C.z;
      for (var x = x0 - Math.ceil(x0 / sp) * sp; x < W; x += sp) { c.moveTo(x, 0); c.lineTo(x, H); }
      for (var y = y0 - Math.ceil(y0 / sp) * sp; y < H; y += sp) { c.moveTo(0, y); c.lineTo(W, y); }
      c.stroke();
    });
  }
  function hexOf(s) { var m = /rgb\((\d+),(\d+),(\d+)\)/.exec(s); return m ? "#" + [m[1], m[2], m[3]].map(function (x) { return ("0" + (+x).toString(16)).slice(-2); }).join("") : s; }
  function titleCard(c, u, v, skin) {
    if (u >= 3.2) return; var M = sm(0, .5, u) * (1 - sm(2.5, 3.2, u)); if (M <= 0) return;
    c.save(); c.globalAlpha = M; c.font = "800 22px " + FONT; var w = c.measureText(v.n).width + 40;
    if (skin === "chalk") { c.fillStyle = "#f4f1e6"; c.textBaseline = "middle"; c.textAlign = "left"; c.beginPath(); c.rect(24, H - 86, w * sm(0, .9, u), 52); c.clip(); c.fillText(v.n, 30, H - 60); c.strokeStyle = "#f2d16b"; c.lineWidth = 3; c.beginPath(); c.moveTo(30, H - 42); c.lineTo(30 + (w - 40), H - 44); c.stroke(); }
    else if (skin === "paper") { c.translate(24 + w / 2, H - 60); c.rotate(-.02); c.shadowColor = "rgba(60,40,20,.22)"; c.shadowOffsetY = 4; c.shadowBlur = 8; c.fillStyle = "#fffdf6"; c.fillRect(-w / 2, -26, w, 52); c.shadowColor = "transparent"; c.fillStyle = "rgba(242,209,107,.7)"; c.fillRect(-30, -34, 60, 14); c.fillStyle = "#3b2f25"; c.textAlign = "center"; c.textBaseline = "middle"; c.fillText(v.n, 0, 2); }
    else if (skin === "xray") { c.fillStyle = "rgba(6,20,32,.85)"; c.fillRect(24, H - 86, w, 52); c.strokeStyle = "#5ef2ff"; c.lineWidth = 1.5; c.strokeRect(24, H - 86, w, 52); c.fillStyle = "#bff9ff"; c.textBaseline = "middle"; c.textAlign = "left"; c.fillText(v.n, 44, H - 60); }
    else { c.fillStyle = "#0040EC"; c.fillRect(24, H - 92, w, 6); c.fillStyle = "rgba(255,255,255,.92)"; c.fillRect(24, H - 86, w, 52); c.fillStyle = "#0A1330"; c.textBaseline = "middle"; c.textAlign = "left"; c.fillText(v.n, 44, H - 60); }
    c.restore();
  }
  function stampCard(c, u, txt, t0, skin) {
    var st = sm(t0, t0 + .45, u); if (st <= 0) return;
    c.save(); c.translate(W / 2, 62); var k = back(st) * (1 + .5 * (1 - st)); c.scale(k, k); c.globalAlpha = st; c.font = "800 26px " + FONT; var tw = c.measureText(txt).width + 48;
    if (skin === "chalk") { c.fillStyle = "#f2d16b"; c.textAlign = "center"; c.textBaseline = "middle"; c.fillText(txt, 0, 1); c.strokeStyle = "#f2d16b"; c.lineWidth = 3; c.beginPath(); c.ellipse(0, 0, tw / 2 + 6, 34, 0, 0, 6.3 * sm(t0, t0 + .8, u)); c.stroke(); }
    else if (skin === "paper") { c.rotate(-.03); c.shadowColor = "rgba(60,40,20,.25)"; c.shadowOffsetY = 5; c.shadowBlur = 10; c.fillStyle = "#fffdf6"; c.fillRect(-tw / 2, -28, tw, 56); c.shadowColor = "transparent"; c.fillStyle = "rgba(242,209,107,.75)"; c.fillRect(-34, -36, 68, 15); c.fillStyle = "#c2452d"; c.textAlign = "center"; c.textBaseline = "middle"; c.fillText(txt, 0, 2); }
    else if (skin === "xray") { rr(c, -tw / 2, -28, tw, 56, 6); c.fillStyle = "rgba(6,20,32,.9)"; c.fill(); c.strokeStyle = "#5ef2ff"; c.lineWidth = 2; c.stroke(); c.fillStyle = "#bff9ff"; c.textAlign = "center"; c.textBaseline = "middle"; c.fillText(txt, 0, 1); }
    else { rr(c, -tw / 2, -28, tw, 56, 10); c.fillStyle = "#ffffff"; c.fill(); c.strokeStyle = "#0040EC"; c.lineWidth = 3; c.stroke(); c.fillStyle = "#0040EC"; c.textAlign = "center"; c.textBaseline = "middle"; c.fillText(txt, 0, 1); }
    c.restore();
    if (skin !== "chalk") { var rg = (u - t0) / .8; if (rg > 0 && rg < 1) { c.strokeStyle = skin === "xray" ? "rgba(94,242,255," + (1 - rg) + ")" : "rgba(0,64,236," + (1 - rg) + ")"; c.lineWidth = 3; c.beginPath(); c.arc(W / 2, 62, 100 + 160 * rg, 0, 7); c.stroke(); } }
  }
  function progress(c, u, v, col) { var tot = v.sc.reduce(function (s, q) { return s + q.d; }, 0); c.fillStyle = col || "#0040EC"; c.fillRect(0, H - 4, W * cl(u / tot, 0, 1), 4); }
  /* ST: [{x,y,s,w:[t0,t1],root,d}] */
  function runWorld(v, ST, cam, o) {
    return function (c, u) {
      CM = c.getTransform(); var C = cam(u);
      c.fillStyle = o.bg(u, C); c.fillRect(0, 0, W, H);
      if (o.under) o.under(c, u, C);
      if (o.grid) gridW(c, C, o.grid(u, C));
      ST.forEach(function (st) {
        var ss = st.s * C.z, ta = sm(st.w[0], st.w[0] + .5, u) * (1 - sm(st.w[1] - .5, st.w[1], u)), a = ta * (st.root ? 1 - sm(2.5, 7, ss) : sm(.1, .3, ss));
        if (a < .01) return;
        c.save(); c.globalAlpha = a; c.translate(W / 2 + (st.x - C.x) * C.z, H / 2 + (st.y - C.y) * C.z); c.scale(ss, ss); st.d(c, u, C, ss); c.restore();
      });
      if (o.over) o.over(c, u, C);
      if (o.stamp) stampCard(c, u, o.stamp[0], o.stamp[1], o.skin);
      titleCard(c, u, v, o.skin); progress(c, u, v, o.pcol);
    };
  }
  function dropShape(c, x, y, r, col) { c.fillStyle = col; c.beginPath(); c.moveTo(x, y - r * 1.6); c.quadraticCurveTo(x + r, y - r * .2, x, y + r); c.quadraticCurveTo(x - r, y - r * .2, x, y - r * 1.6); c.fill(); }

  /* ---------- Титрлеу — «Зертхана + лупа» ---------- */
  function titrWorld(v) {
    var S0 = { x: 0, y: 0, s: 1, w: [-9, 999], root: 1 };
    var CAM = [{ t: 0, x: -40, y: 50, z: 1.5 }, { t: 2.8, x: -40, y: 50, z: 1.45 }, { t: 4.3, x: 20, y: -110, z: .82 }, { t: 14.3, x: 30, y: -100, z: .85 },
      { t: 15.6, x: 70, y: -40, z: .95 }, { t: 35.6, x: 70, y: -40, z: .97 }, { t: 37.8, x: 40, y: -60, z: .9 }, { t: 39.0, x: -40, y: -200, z: 1.9 }, { t: 42.2, x: -40, y: -195, z: 2.0 },
      { t: 43.6, x: 40, y: -40, z: .9 }, { t: 51, x: 40, y: -40, z: .88 }];
    var cam = camOf(CAM), TD = 15.0, TE = 30.0, TS = 35.9;
    function vol(u) { return u < TD ? 0 : u < TE ? 25 * (u - TD) / (TE - TD) : 25 + .35 * (Math.min(u, TS) - TE); }
    function pH(V) { var h; if (V < 25) { h = (2.5 - .1 * V) / (25 + V); return -Math.log(h) / Math.LN10; } if (V === 25) return 7; h = (.1 * V - 2.5) / (25 + V); return 14 + Math.log(h) / Math.LN10; }
    var BX = -40, BT = -320, BB = -70, FL = { x: -40, top: -8, nb: 22, base: 118, hw: 64 };
    function liqTop() { return 72; }
    var pinkT = TE + .25;
    function flaskCol(u) { var k = sm(TE, TE + .6, u), fl = u > 26 && u < TE ? .35 * Math.max(0, 1 - ((u - 26) % 1.0) / .7) * sm(26, 29, u) : 0; return mix("#e8f1fb", "#d6337a", Math.max(k * .85, fl)); }
    S0.d = function (c, u) {
      /* үстел */
      c.fillStyle = "#d8c7a8"; c.fillRect(-900, 118, 1800, 40); c.fillStyle = "#c4b190"; c.fillRect(-900, 158, 1800, 300);
      /* штатив */
      var bs = sm(3.0, 3.8, u); c.fillStyle = "#4b5563"; c.fillRect(-170, 104, 120, 14); c.fillRect(-150, -360 + 300 * (1 - bs), 8, 470);
      c.fillRect(-150, -150 + 300 * (1 - bs), 104, 7);
      /* бюретка */
      c.save(); c.translate(0, -300 * (1 - back(bs)));
      var V = vol(u), lev = BT + 30 + (BB - 40 - BT - 30) * (V / 50);
      rr(c, BX - 9, BT, 18, BB - BT, 4); c.fillStyle = "rgba(220,235,250,.6)"; c.fill();
      c.fillStyle = "rgba(120,160,230,.55)"; c.fillRect(BX - 7, lev, 14, BB - lev - 2);
      c.strokeStyle = "#5b6f8c"; c.lineWidth = 2; rr(c, BX - 9, BT, 18, BB - BT, 4); c.stroke();
      for (var k = 0; k < 16; k++) { var y = BT + 30 + k * ((BB - 40 - BT - 30) / 15); c.beginPath(); c.moveTo(BX - 9, y); c.lineTo(BX - (k % 5 ? 3 : -1), y); c.stroke(); }
      var open = sm(TD - .4, TD, u) * (1 - sm(TS, TS + .3, u)); c.fillStyle = "#334155"; c.save(); c.translate(BX, BB + 6); c.rotate(open * Math.PI / 2); c.fillRect(-16, -3, 32, 6); c.restore();
      c.fillStyle = "#5b6f8c"; c.beginPath(); c.moveTo(BX - 4, BB + 10); c.lineTo(BX + 4, BB + 10); c.lineTo(BX + 1.5, BB + 30); c.lineTo(BX - 1.5, BB + 30); c.fill();
      /* тамшылар */
      if (u > TD && u < TS + .6) { for (var d = 0; d < 3; d++) { var ph = ((u - TD) * 2 + d / 3) % 1, tstart = u - ph * .5; if (tstart < TD || tstart > TS) continue; var dy = BB + 34 + (liqTop() - BB - 34) * ph * ph; if (dy < 70) dropShape(c, BX, dy, 3.5, "rgba(120,160,230,.9)"); } }
      c.restore();
      /* колба */
      var lt = liqTop(), fx = FL.x;
      function fpath() { c.beginPath(); c.moveTo(fx - 13, FL.top); c.lineTo(fx - 13, FL.nb); c.lineTo(fx - FL.hw, FL.base - 6); c.quadraticCurveTo(fx - FL.hw, FL.base, fx - FL.hw + 8, FL.base); c.lineTo(fx + FL.hw - 8, FL.base); c.quadraticCurveTo(fx + FL.hw, FL.base, fx + FL.hw, FL.base - 6); c.lineTo(fx + 13, FL.nb); c.lineTo(fx + 13, FL.top); }
      c.save(); fpath(); c.closePath(); c.clip(); c.fillStyle = flaskCol(u); c.fillRect(fx - 80, lt + 3 * Math.sin(u * 3), 160, 60);
      if (u > TD && u < TS) { var rp = ((u - TD) * 2) % 1; c.strokeStyle = "rgba(255,255,255," + (1 - rp) * .8 + ")"; c.lineWidth = 1.5; c.beginPath(); c.ellipse(fx, lt + 2, 6 + 30 * rp, 2 + 4 * rp, 0, 0, 7); c.stroke(); }
      c.restore();
      c.strokeStyle = "#5b6f8c"; c.lineWidth = 3; c.lineJoin = "round"; fpath(); c.stroke();
      /* тамызғыш (индикатор) */
      var dp = sm(11.0, 11.6, u) * (1 - sm(13.6, 14.2, u)); if (dp > 0) {
        c.save(); c.globalAlpha *= dp; c.translate(fx + 34, -70 + 20 * (1 - dp)); c.rotate(-.25); rr(c, -5, -60, 10, 52, 4); c.fillStyle = "rgba(220,235,250,.8)"; c.fill(); c.strokeStyle = "#5b6f8c"; c.lineWidth = 1.5; c.stroke(); rr(c, -8, -80, 16, 22, 7); c.fillStyle = "#e5484d"; c.fill(); c.restore();
        for (k = 0; k < 3; k++) { var t0 = 11.8 + k * .55, q = cl((u - t0) / .4, 0, 1); if (q > 0 && q < 1) dropShape(c, fx + 26, -18 + 85 * q * q, 3, "rgba(230,230,240,.95)"); }
      }
      /* график (планшет) */
      var ga = sm(17.6, 18.2, u) * (1 - sm(37.6, 38.2, u)); if (ga > 0) {
        c.save(); c.globalAlpha *= ga; c.translate(215, 75); c.rotate(-.04);
        rr(c, -90, -80, 180, 150, 8); c.fillStyle = "#fffdf6"; c.fill(); c.strokeStyle = "#cbd5e1"; c.lineWidth = 1.5; c.stroke(); c.fillStyle = "#94a3b8"; rr(c, -24, -88, 48, 14, 4); c.fill();
        var gx = function (V) { return -70 + V / 40 * 145; }, gy = function (p) { return 55 - p / 14 * 115; };
        c.strokeStyle = "#475569"; c.lineWidth = 1.5; c.beginPath(); c.moveTo(-70, -62); c.lineTo(-70, 55); c.lineTo(78, 55); c.stroke();
        c.setLineDash([3, 3]); c.beginPath(); c.moveTo(-70, gy(7)); c.lineTo(78, gy(7)); c.stroke(); c.setLineDash([]);
        c.fillStyle = "#475569"; c.font = "700 10px " + FONT; c.textAlign = "right"; c.textBaseline = "middle"; c.fillText("7", -74, gy(7)); c.fillText("pH", -74, -62); c.textAlign = "center"; c.fillText("V(NaOH)", 40, 66);
        var Vn = vol(u); c.strokeStyle = "#0040EC"; c.lineWidth = 2.2; c.beginPath(); for (var VV = 0; VV <= Vn; VV += .25) { var pv = pH(Math.abs(VV - 25) < .01 ? 25 : VV); VV === 0 ? c.moveTo(gx(VV), gy(pv)) : c.lineTo(gx(VV), gy(pv)); } c.stroke();
        if (Vn > 0) { var pv2 = pH(Vn); ball(c, gx(Vn), gy(pv2), 4, "#e5484d"); }
        c.restore();
      }
      /* тексеру: мәндер */
      callout(c, fx, 95, fx - 70, 40, "концентрациясы ?", .7, 3.0, u, { col: "#0040EC" });
      callout(c, BX + 9, BT + 60, BX + 70, BT + 20, "титрлеу", 3.5, 5.6, u, { col: "#0040EC" });
      callout(c, BX - 9, BT + 110, BX - 70, BT + 80, "NaOH: c белгілі", 6.0, 14.3, u, { col: "#0040EC" });
      callout(c, fx - 40, 100, fx - 110, 80, "HCl: c = ?", 8.6, 14.3, u, { col: "#e5484d" });
      callout(c, fx + 26, -40, fx - 60, -40, "индикатор", 11.6, 14.3, u, { col: "#d6337a" });
      callout(c, 215 - 70 + 25 / 40 * 145, 75 + 55 - 7 / 14 * 115, 120, -20, "эквиваленттік нүкте", 25.0, 28.6, u, { col: "#0040EC" });
      callout(c, fx - 40, 100, fx - 110, 80, "таңқурай түсі", 30.4, 35.6, u, { col: "#d6337a" });
      callout(c, BX + 16, BB + 6, BX + 90, BB - 10, "тоқта!", 36.0, 38.0, u, { col: "#e5484d", size: 18 });
      var lv = BT + 30 + (BB - 40 - BT - 30) * (vol(u) / 50); callout(c, BX - 9, lv, BX - 70, lv - 30, "жұмсалған көлем V", 39.0, 42.4, u, { col: "#0040EC" });
    };
    /* лупа (экранда): бөлшектер */
    var LX = W - 108, LY = 100, LR = 82;
    function lens(c, u, C) {
      var la = sm(8.2, 8.9, u) * (1 - sm(37.6, 38.3, u)); if (la <= 0) return;
      var fxs = W / 2 + (-40 - C.x) * C.z, fys = H / 2 + (95 - C.y) * C.z;
      c.save(); c.globalAlpha = la;
      c.strokeStyle = "rgba(15,30,60,.35)"; c.lineWidth = 1.5; c.setLineDash([5, 4]); c.beginPath(); c.moveTo(fxs, fys); c.lineTo(LX - LR * .8, LY + LR * .6); c.stroke(); c.setLineDash([]);
      c.strokeStyle = "rgba(15,30,60,.45)"; c.lineWidth = 2; c.beginPath(); c.arc(fxs, fys, 20 * C.z, 0, 7); c.stroke();
      var R = LR * back(sm(8.2, 8.9, u));
      c.save(); c.beginPath(); c.arc(LX, LY, R, 0, 7); c.clip(); c.fillStyle = "#0A1330"; c.fillRect(LX - R, LY - R, 2 * R, 2 * R);
      var frac = cl(vol(u) / 25, 0, 1), nH = 10 - Math.floor(frac * 10 + 1e-6), nW = 10 - nH, exOH = u > TE ? Math.min(3, Math.floor((u - TE) * 1.2) + 1) : 0;
      function wp(i, sp) { return [LX + (R - 16) * .8 * Math.sin(u * (.4 + .3 * rnd(i)) + i * 2.1), LY + (R - 16) * .8 * Math.cos(u * (.35 + .3 * rnd(i + 9)) + i * 1.3)]; }
      for (var i = 0; i < nW; i++) { var p = wp(i + 30); c.save(); c.translate(p[0], p[1]); c.rotate(u + i); ball(c, -9, 7, 5, "#e9eef6"); ball(c, 9, 7, 5, "#e9eef6"); ball(c, 0, 0, 7.5, "#e5484d"); c.restore(); }
      for (i = 0; i < nH; i++) { p = wp(i); ball(c, p[0], p[1], 6.5, "#f2f4f8"); c.fillStyle = "#e5484d"; c.font = "800 9px " + FONT; c.textAlign = "center"; c.textBaseline = "middle"; c.fillText("+", p[0], p[1] + .5); }
      for (i = 0; i < exOH; i++) { p = wp(i + 60); ball(c, p[0] + 12, p[1], 5, "#e9eef6"); ball(c, p[0], p[1], 8, "#e5484d"); c.fillStyle = "#fff"; c.font = "800 10px " + FONT; c.fillText("−", p[0], p[1] + .5); }
      if (u > 11.8) for (i = 0; i < 3; i++) { p = wp(i + 90); var pk = sm(TE, TE + .6, u); c.strokeStyle = pk ? mix("#cbd5e1", "#ff4fa3", pk) : "#cbd5e1"; c.fillStyle = pk ? "rgba(255,79,163," + .5 * pk + ")" : "transparent"; c.lineWidth = 2; c.beginPath(); c.moveTo(p[0], p[1] - 8); c.lineTo(p[0] + 7, p[1] + 5); c.lineTo(p[0] - 7, p[1] + 5); c.closePath(); c.fill(); c.stroke(); }
      if (u > TD && u < TE) { var fl = ((u - TD) * 2) % 1; if (fl < .4) { c.strokeStyle = "rgba(255,210,122," + (1 - fl / .4) + ")"; c.lineWidth = 2; c.beginPath(); c.arc(LX + 20 * Math.sin(u * 7), LY + 15 * Math.cos(u * 5), 8 + 22 * fl, 0, 7); c.stroke(); } }
      c.restore();
      c.strokeStyle = "#334155"; c.lineWidth = 7; c.beginPath(); c.arc(LX, LY, R, 0, 7); c.stroke(); c.strokeStyle = "#94a3b8"; c.lineWidth = 2; c.beginPath(); c.arc(LX, LY, R - 4, 0, 7); c.stroke();
      c.strokeStyle = "#334155"; c.lineWidth = 12; c.lineCap = "round"; c.beginPath(); c.moveTo(LX - R * .72, LY + R * .72); c.lineTo(LX - R * 1.02, LY + R * 1.02); c.stroke();
      var key = [["H⁺", u < TE + 1, "#f2f4f8"], ["H₂O", u > TD + .5, "#e5484d"], ["OH⁻", u > TE, "#e5484d"]].filter(function (q) { return q[1]; });
      key.forEach(function (q, k) { pill(c, LX - (key.length - 1) * 21 + k * 42, LY + R - 16, q[0], { size: 10 }); });
      c.restore();
    }
    function formula(c, u) {
      var a = sm(42.8, 43.3, u); if (a <= 0) return;
      c.save(); c.globalAlpha = a; var y = H - 70, x = W / 2;
      rr(c, 40, y - 38, W - 80, 76, 10); c.fillStyle = "rgba(255,255,255,.96)"; c.fill(); c.fillStyle = "#0040EC"; c.fillRect(40, y - 30, 4, 60);
      var parts = [["c(HCl)", "#e5484d", 99], ["·", null], ["V(HCl)", "#3fae49", 45.6], ["=", null], ["c(NaOH)", "#3fae49", 43.6], ["·", null], ["V(NaOH)", "#3fae49", 44.6]];
      c.font = "800 20px " + FONT; var tw = 0; parts.forEach(function (p) { tw += c.measureText(p[0]).width + 10; }); var cx = x - tw / 2;
      parts.forEach(function (p, k) { var pp = back(sm(43.0 + k * .12, 43.4 + k * .12, u)), w = c.measureText(p[0]).width; c.save(); c.translate(cx + w / 2, y - 10); c.scale(pp, pp); c.fillStyle = "#0A1330"; c.textAlign = "center"; c.textBaseline = "middle"; c.fillText(p[0], 0, 0); c.restore();
        if (p[1] && u > p[2]) { var ul = sm(p[2], p[2] + .35, u); c.strokeStyle = p[1]; c.lineWidth = 3; c.beginPath(); c.moveTo(cx, y + 4); c.lineTo(cx + w * ul, y + 4); c.stroke(); }
        cx += w + 10; });
      var r = sm(47.0, 47.6, u); if (r > 0) { c.globalAlpha = a * r; c.font = "700 15px " + FONT; c.fillStyle = "#e5484d"; c.textAlign = "center"; c.fillText("c(HCl) = c(NaOH) · V(NaOH) / V(HCl)", x, y + 22); }
      c.restore();
    }
    return runWorld(v, [S0], cam, { bg: function () { return "#eef2f6"; }, over: function (c, u, C) { lens(c, u, C); formula(c, u); } });
  }
  /* ---------- Периодтық кесте — «Бор тақта» ---------- */
  var CHK = "#f4f1e6", CY = "#f2d16b", CP = "#f19aa8", CB = "#8ec5f2", CG = "#9fe0a0", CV = "#c9b3f2";
  function chalkPath(c, pts, p, col, w) {
    if (p <= 0) return; var L = 0, i, seg = []; for (i = 1; i < pts.length; i++) { var d = Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]); seg.push(d); L += d; }
    var rem = L * cl(p, 0, 1); c.save(); c.strokeStyle = col || CHK; c.lineWidth = w || 2.4; c.lineCap = "round"; c.lineJoin = "round"; c.globalAlpha *= .92; c.beginPath(); c.moveTo(pts[0][0], pts[0][1]);
    for (i = 1; i < pts.length && rem > 0; i++) { var f = Math.min(1, rem / seg[i - 1]); c.lineTo(pts[i - 1][0] + (pts[i][0] - pts[i - 1][0]) * f, pts[i - 1][1] + (pts[i][1] - pts[i - 1][1]) * f); rem -= seg[i - 1]; }
    c.stroke(); c.globalAlpha *= .35; c.lineWidth = (w || 2.4) * 2.2; c.stroke(); c.restore();
  }
  function chalkText(c, t, x, y, p, sz, col, al, wt) {
    if (p <= 0) return; c.save(); c.font = (wt || 700) + " " + sz + "px " + FONT; var w = c.measureText(t).width, x0 = al === "center" ? x - w / 2 : al === "right" ? x - w : x;
    c.beginPath(); c.rect(x0 - 2, y - sz, (w + 4) * cl(p, 0, 1), sz * 2); c.clip(); c.fillStyle = col || CHK; c.globalAlpha *= .93; c.textAlign = "left"; c.textBaseline = "middle"; c.fillText(t, x0, y); c.restore();
  }
  function chalkCall(c, ax, ay, bx, by, t, t0, t1, u, col, sz) {
    var a = 1 - sm(t1 - .3, t1, u); if (u < t0 || a <= 0) return; c.save(); c.globalAlpha *= a;
    var p = sm(t0, t0 + .45, u), an = Math.atan2(by - ay, bx - ax), ex = ax + (bx - ax) * p, ey = ay + (by - ay) * p;
    chalkPath(c, [[ax, ay], [ex, ey]], 1, col || CY, 2.4);
    if (p > .95) chalkPath(c, [[bx - 11 * Math.cos(an - .5), by - 11 * Math.sin(an - .5)], [bx, by], [bx - 11 * Math.cos(an + .5), by - 11 * Math.sin(an + .5)]], 1, col || CY, 2.4);
    var dir = bx >= ax ? 1 : -1; chalkText(c, t, bx + dir * 8, by, cl((u - t0 - .4) / (.03 * t.length + .2), 0, 1), sz || 17, col || CY, dir > 0 ? "left" : "right");
    c.restore();
  }
  function tableWorld(v) {
    var S0 = { x: 0, y: 0, s: 1, w: [-9, 999], root: 1 }, T = (NF.TB2 && NF.TB2.table) || [0, 6.8, 11.98, 14.19, 18.48, 24.19, 27.48, 31.65, 36.14, 38.51, 44.17, 51.29, 59.31, 64.84];
    var CS = 34, X0 = -306, Y0 = -150, CELLS = [];
    var SY = ["H", "He", "Li", "Be", "B", "C", "N", "O", "F", "Ne", "Na", "Mg", "Al", "Si", "P", "S", "Cl", "Ar", "K", "Ca", "Sc", "Ti", "V", "Cr", "Mn", "Fe", "Co", "Ni", "Cu", "Zn", "Ga", "Ge", "As", "Se", "Br", "Kr", "Rb", "Sr", "Y", "Zr", "Nb", "Mo", "Tc", "Ru", "Rh", "Pd", "Ag", "Cd", "In", "Sn", "Sb", "Te", "I", "Xe", "Cs", "Ba", "La", "Hf", "Ta", "W", "Re", "Os", "Ir", "Pt", "Au", "Hg", "Tl", "Pb", "Bi", "Po", "At", "Rn", "Fr", "Ra", "Ac", "Rf", "Db", "Sg", "Bh", "Hs", "Mt", "Ds", "Rg", "Cn", "Nh", "Fl", "Mc", "Lv", "Ts", "Og"];
    var POS = [[1, 1], [1, 18]]; [2, 3].forEach(function (p) { [1, 2, 13, 14, 15, 16, 17, 18].forEach(function (g) { POS.push([p, g]); }); }); [4, 5, 6, 7].forEach(function (p) { for (var g = 1; g <= 18; g++) POS.push([p, g]); });
    POS.forEach(function (q, i) { CELLS.push({ p: q[0], g: q[1], s: SY[i], x: X0 + (q[1] - 1) * CS, y: Y0 + (q[0] - 1) * CS, k: i }); });
    var NM = { H: 1, He: 1, C: 1, N: 1, O: 1, F: 1, Ne: 1, P: 1, S: 1, Cl: 1, Ar: 1, Se: 1, Br: 1, Kr: 1, I: 1, Xe: 1, Rn: 1, Og: 1 }, MD = { B: 1, Si: 1, Ge: 1, As: 1, Sb: 1, Te: 1, At: 1, Ts: 1 };
    function blockCol(cl2) { return cl2.g <= 2 && cl2.s !== "H" ? CP : cl2.g >= 13 || cl2.s === "H" ? CY : CB; }
    function cellXY(sym) { var q = CELLS.filter(function (c2) { return c2.s === sym; })[0]; return [q.x + CS / 2, q.y + CS / 2]; }
    var NA = cellXY("Na");
    var CAM = [{ t: 0, x: 0, y: -30, z: .92 }, { t: 6.6, x: 0, y: -30, z: 1.0 }, { t: 11.6, x: 0, y: -40, z: 1.08 }, { t: 12.9, x: NA[0], y: NA[1], z: 2.6 }, { t: 14.1, x: NA[0] + 10, y: NA[1], z: 2.7 },
      { t: 15.0, x: 600, y: -40, z: 1.08 }, { t: 23.9, x: 600, y: -40, z: 1.12 }, { t: 25.1, x: 0, y: -30, z: .95 }, { t: 27.3, x: 0, y: -30, z: .97 }, { t: 28.4, x: 560, y: 300, z: 1.05 },
      { t: 31.4, x: 560, y: 300, z: 1.05 }, { t: 32.4, x: 700, y: 300, z: 1.6 }, { t: 35.9, x: 700, y: 300, z: 1.62 }, { t: 37.0, x: 0, y: -30, z: .95 }, { t: 38.4, x: 0, y: -30, z: .97 },
      { t: 39.6, x: 0, y: 300, z: 1.0 }, { t: 43.9, x: 0, y: 300, z: 1.0 }, { t: 45.0, x: 250, y: 300, z: 1.05 }, { t: 50.9, x: 250, y: 300, z: 1.05 }, { t: 52.2, x: 0, y: -20, z: .95 }, { t: 66, x: 0, y: -10, z: .9 }];
    function atom(c, x, y, shells, p, hiOuter, sc) {
      sc = sc || 1;
      shells.forEach(function (n, k) {
        var r = (22 + k * 18) * sc, q = cl(p * 1.4 - k * .25, 0, 1), pts = []; for (var a = 0; a <= 64; a++) pts.push([x + r * Math.cos(a / 64 * 6.283), y + r * Math.sin(a / 64 * 6.283)]); chalkPath(c, pts, q, CHK, 1.6);
        if (q >= 1) for (var e = 0; e < n; e++) { var an = e / n * 6.283 - 1.57, ex = x + r * Math.cos(an), ey = y + r * Math.sin(an), out = hiOuter && k === shells.length - 1; c.fillStyle = out ? CY : CHK; c.beginPath(); c.arc(ex, ey, 3.2 * sc, 0, 7); c.fill(); if (out) chalkPath(c, (function () { var pp = []; for (var b = 0; b <= 20; b++) pp.push([ex + 8 * sc * Math.cos(b / 20 * 6.283), ey + 8 * sc * Math.sin(b / 20 * 6.283)]); return pp; })(), 1, CY, 1.6); }
      });
    }
    S0.d = function (c, u) {
      /* тақта дақтары */
      c.save(); for (var i = 0; i < 70; i++) { c.fillStyle = "rgba(255,255,255," + (.02 + .03 * rnd(i + 400)) + ")"; c.beginPath(); c.ellipse(-700 + 1700 * rnd(i + 300), -400 + 900 * rnd(i + 330), 30 + 90 * rnd(i + 360), 10 + 30 * rnd(i + 380), rnd(i) * 3, 0, 7); c.fill(); } c.restore();
      /* кесте */
      CELLS.forEach(function (q) {
        var t0 = .4 + q.k * .045, p = sm(t0, t0 + .35, u); if (p <= 0) return;
        var tint = sm(7.2 + q.g * .12, 7.6 + q.g * .12, u) * (1 - sm(24.0, 24.6, u)), reg = sm(51.6, 52.4, u), noble = q.g === 18;
        if (tint > 0) { c.fillStyle = blockCol(q); c.globalAlpha = .22 * tint; c.fillRect(q.x + 2, q.y + 2, CS - 4, CS - 4); c.globalAlpha = 1; }
        if (reg > 0 && !MD[q.s]) { var col = noble ? (sm(55.6, 56.2, u) ? CV : null) : NM[q.s] ? (sm(53.8, 54.4, u) ? CG : null) : CP, rp = noble ? sm(55.6, 56.2, u) : NM[q.s] ? sm(53.8, 54.4, u) : reg; if (col) { c.save(); c.globalAlpha = .3 * rp; c.strokeStyle = col; c.lineWidth = 1.4; c.beginPath(); c.rect(q.x + 2, q.y + 2, CS - 4, CS - 4); c.clip(); for (var h = -CS; h < CS; h += 6) { c.moveTo(q.x + h, q.y + CS); c.lineTo(q.x + h + CS, q.y); } c.stroke(); c.restore(); } }
        chalkPath(c, [[q.x + 1, q.y + 1], [q.x + CS - 1, q.y + 1], [q.x + CS - 1, q.y + CS - 1], [q.x + 1, q.y + CS - 1], [q.x + 1, q.y + 1]], p, CHK, 1.3);
        chalkText(c, q.s, q.x + CS / 2, q.y + CS / 2 + 1, sm(t0 + .2, t0 + .5, u), 12, CHK, "center");
      });
      var nh = sm(12.2, 12.7, u) * (1 - sm(14.4, 15.0, u)); if (nh > 0) { c.save(); c.globalAlpha = nh; c.strokeStyle = CY; c.lineWidth = 3; c.strokeRect(NA[0] - CS / 2 + 1, NA[1] - CS / 2 + 1, CS - 2, CS - 2); c.restore(); }
      chalkText(c, "? ? ?", X0 + 7.5 * CS, Y0 + 1.5 * CS, sm(3.2, 4.2, u) * (1 - sm(6.6, 7.2, u)) > 0 ? sm(3.2, 4.2, u) : 0, 30, CY, "left");
      /* шпаргалка */
      var sp = sm(8.0, 8.6, u) * (1 - sm(11.6, 12.0, u)); if (sp > 0) { c.save(); c.globalAlpha = sp; var gx0 = X0 + 4 * CS, gx1 = X0 + 11 * CS, gy0 = Y0 + .4 * CS, gy1 = Y0 + 2.6 * CS; chalkPath(c, [[gx0, gy0], [gx1 - 18, gy0], [gx1, gy0 + 18], [gx1, gy1], [gx0, gy1], [gx0, gy0]], sm(8.0, 9.0, u), CY, 2); chalkText(c, "шпаргалка", (gx0 + gx1) / 2, (gy0 + gy1) / 2, sm(9.0, 10.0, u), 22, CY, "center"); c.restore(); }
      /* бір шаршы */
      var NX = 560, NY = -40, tp = sm(14.6, 15.6, u) * (1 - sm(24.0, 24.6, u)); if (tp > 0) {
        c.save(); c.globalAlpha = tp; chalkPath(c, [[NX - 85, NY - 100], [NX + 85, NY - 100], [NX + 85, NY + 100], [NX - 85, NY + 100], [NX - 85, NY - 100]], sm(14.6, 15.6, u), CHK, 2.6);
        chalkText(c, "11", NX - 70, NY - 74, sm(15.6, 16.2, u), 28, CY); chalkText(c, "Na", NX, NY, sm(18.6, 19.3, u), 64, CHK, "center"); chalkText(c, "22,99", NX, NY + 70, sm(21.0, 21.8, u), 24, CB, "center");
        chalkPath(c, [[NA[0] + 17, NA[1]], [NX - 92, NY]], sm(14.2, 14.8, u), "rgba(244,241,230,.5)", 1.5);
        c.restore();
        chalkCall(c, NX - 58, NY - 90, NX + 95, NY - 125, "атом нөмірі = протон саны", 16.3, 24.0, u, CY, 15);
        chalkCall(c, NX + 48, NY - 30, NX + 105, NY - 70, "таңба", 19.4, 24.0, u, CHK, 16);
        chalkCall(c, NX + 40, NY + 72, NX + 105, NY + 110, "атомдық масса", 21.9, 24.0, u, CB, 15);
      }
      /* период */
      var pr = sm(24.6, 25.6, u) * (1 - sm(36.0, 36.6, u)); if (pr > 0) { [1, 2, 3].forEach(function (r, k) { var y = Y0 + (r - 1) * CS + CS / 2; c.save(); c.globalAlpha = pr; chalkPath(c, [[X0 - 8, y], [X0 + 18 * CS + 8, y]], sm(24.8 + k * .3, 25.6 + k * .3, u), CY, 2); chalkText(c, r + "", X0 - 12, y, sm(25 + k * .3, 25.4 + k * .3, u), 18, CY, "center"); c.restore(); }); chalkCall(c, X0 + 12 * CS, Y0 + CS * 1.5, X0 + 9 * CS, Y0 + CS * 1.5, "период", 25.4, 27.4, u, CY, 22); }
      /* қабаттар */
      var sh = sm(28.0, 28.6, u) * (1 - sm(36.0, 36.6, u)); if (sh > 0) {
        c.save(); c.globalAlpha = sh; [["H", [1], 1, 420], ["Li", [2, 1], 2, 560], ["Na", [2, 8, 1], 3, 700]].forEach(function (q, k) { var p = sm(28.4 + k * .9, 29.6 + k * .9, u), sc = k === 2 ? 1 : .9; atom(c, q[3], 300, q[1], p, false, sc); chalkText(c, q[0], q[3], 300 + 1, sm(28.4 + k * .9, 28.8 + k * .9, u), 14, CP, "center"); chalkText(c, q[2] + "-период", q[3], 382, sm(28.8 + k * .9, 29.4 + k * .9, u), 14, CHK, "center"); chalkText(c, q[2] + " қабат", q[3], 404, sm(29.0 + k * .9, 29.8 + k * .9, u), 13, CY, "center"); }); c.restore();
        chalkCall(c, 700 + 58, 300 - 10, 790, 230, "2, 8, 1", 33.0, 36.0, u, CY, 20);
      }
      /* топ */
      var gp = sm(36.4, 37.2, u) * (1 - sm(51.0, 51.6, u)); if (gp > 0) { c.save(); c.globalAlpha = gp; var gx = X0 + CS / 2; chalkPath(c, [[gx, Y0 + CS - 6], [gx, Y0 + 7 * CS + 6]], sm(36.4, 37.4, u), CY, 2.4); c.restore(); chalkCall(c, gx, Y0 + 7 * CS + 6, gx + 40, Y0 + 7 * CS + 34, "топ", 37.0, 38.6, u, CY, 20);
        [["Li", [2, 1], -200], ["Na", [2, 8, 1], 0], ["K", [2, 8, 8, 1], 220]].forEach(function (q, k) { var p = sm(39.0 + k * .7, 40.2 + k * .7, u); c.save(); c.globalAlpha = gp; atom(c, q[2], 300, q[1], p, u > 41.5, .8); chalkText(c, q[0], q[2], 301, sm(39 + k * .7, 39.4 + k * .7, u), 14, CP, "center"); c.restore(); });
        chalkCall(c, 220, 300 - 61, 120, 215, "сыртында 1 электрон", 41.8, 44.0, u, CY, 15);
        var bw = sm(44.4, 45.0, u); if (bw > 0) { c.save(); c.globalAlpha = gp * bw; chalkPath(c, [[400, 250], [410, 370], [500, 370], [510, 250]], sm(44.4, 45.2, u), CHK, 2.2); chalkPath(c, [[406, 300], [504, 300]], sm(45.0, 45.6, u), CB, 1.6);
          for (var b = 0; b < 8; b++) { var ph = ((u * .8 + b / 8) % 1); if (u > 45.6) { c.strokeStyle = CHK; c.lineWidth = 1.4; c.beginPath(); c.arc(440 + 30 * rnd(b + 70), 300 - ph * 50, 3 + 2 * rnd(b), 0, 7); c.stroke(); } }
          c.fillStyle = "#cfcac0"; c.fillRect(440, 294, 26, 10); chalkText(c, "2Na + 2H₂O → 2NaOH + H₂↑", 455, 400, sm(46.0, 47.4, u), 14, CY, "center"); c.restore(); }
        chalkCall(c, 400, 280, 340, 190, "жұмсақ, белсенді металдар", 47.6, 51.0, u, CP, 15);
      }
      /* аймақтар */
      if (u > 51.6) { var ra = 1; chalkCall(c, X0 + 4 * CS, Y0 + 4.5 * CS, X0 + 5.5 * CS, Y0 + 2.4 * CS, "металдар", 52.2, 64.9, u, CP, 18); chalkCall(c, X0 + 14.5 * CS, Y0 + 2.5 * CS, X0 + 11.2 * CS, Y0 + .8 * CS, "бейметалдар", 54.0, 64.9, u, CG, 18); chalkCall(c, X0 + 17.5 * CS, Y0 + .5 * CS, X0 + 15 * CS, Y0 - .9 * CS, "инертті газдар", 55.8, 64.9, u, CV, 18); }
      chalkText(c, "орны  →  қасиеті", 0, Y0 + 7 * CS + 64, sm(59.6, 60.8, u), 26, CY, "center"); chalkPath(c, [[-110, Y0 + 7 * CS + 84], [110, Y0 + 7 * CS + 82]], sm(60.8, 61.4, u), CY, 3);
    };
    return runWorld(v, [S0], camOf(CAM), { bg: function () { return "#22352d"; }, skin: "chalk", pcol: CY, under: function (c) { var g = c.createRadialGradient(W / 2, H / 2, 60, W / 2, H / 2, 420); g.addColorStop(0, "rgba(255,255,255,.04)"); g.addColorStop(1, "rgba(0,0,0,.25)"); c.fillStyle = g; c.fillRect(0, 0, W, H); } });
  }
  /* ---------- Нан — «Кинетик мәтін» (мәтін + қимылдайтын белгі) ---------- */
  var KP = "#FBE3DC", KB = "#1C5BD6", KC = "#F26B4F", KL = "#9DBCF6";
  function kSyl(w) { var m = w.toLowerCase().match(/[аәеиоөұүыіэюяуё]/g); return Math.pow(Math.max(1, m ? m.length : 1), .8); }
  function kWords(txt, t0, t1) { var ws = txt.split(/\s+/).filter(Boolean), sum = 0, out = [], acc = 0; ws.forEach(function (w) { sum += kSyl(w); }); ws.forEach(function (w) { out.push([w.toLowerCase().replace(/[^a-zа-яәғқңөұүһі0-9₀-₉]/g, ""), t0 + (t1 - t0) * acc / sum]); acc += kSyl(w); }); return out; }
  function kChars(c, s, x, y, ex) { for (var i = 0; i < s.length; i++) { var ch = s.charAt(i); c.fillText(ch, x, y); x += c.measureText(ch).width + ex; } }
  function handLoop(c, x, y, w, h, p, col) { if (p <= 0) return; c.save(); c.strokeStyle = col; c.lineWidth = 2.2; c.lineCap = "round"; c.beginPath(); var n = 60, end = Math.floor(n * 1.15 * p); for (var i = 0; i <= end; i++) { var a = -2.2 + i / n * 6.6, rr2 = 1 + .06 * Math.sin(i * .3); var px = x + w / 2 + (w / 2 + 8) * rr2 * Math.cos(a), py = y + (h / 2 + 5) * rr2 * Math.sin(a) + i * .05; i ? c.lineTo(px, py) : c.moveTo(px, py); } c.stroke(); c.restore(); }
  function wave(c, x, y, w, p, col) { if (p <= 0) return; c.save(); c.strokeStyle = col; c.lineWidth = 2; c.lineCap = "round"; c.beginPath(); for (var i = 0; i <= w * p; i += 2) { var py = y + 2.5 * Math.sin(i * .45); i ? c.lineTo(x + i, py) : c.moveTo(x + i, py); } c.stroke(); c.restore(); }
  function kFace(c, x, y, s, mood, u, col) {
    c.save(); c.translate(x, y); c.scale(s, s); c.strokeStyle = col; c.fillStyle = col; c.lineWidth = 2.2 / s * s; c.lineCap = "round"; c.lineJoin = "round";
    var bl = (u * .55 + x * .01) % 1 < .05;
    [-1, 1].forEach(function (k) { c.beginPath(); if (mood === "sleep" || bl || (mood === "wink" && k > 0)) { c.moveTo(k * 12 - 4, -6); c.lineTo(k * 12 + 4, -6); } else c.arc(k * 12, -6, 3.6, 0, 7); c.stroke(); if (mood === "firm") { c.beginPath(); c.moveTo(k * 12 - 5, -15 + (k > 0 ? 2 : 0)); c.lineTo(k * 12 + 5, -15 + (k > 0 ? 0 : 2)); c.stroke(); } });
    c.beginPath(); c.moveTo(0, -4); c.lineTo(0, 4); c.lineTo(-3, 4); c.stroke();
    c.beginPath(); if (mood === "smile" || mood === "wink") c.arc(0, 8, 9, .2, Math.PI - .2); else if (mood === "frown") c.arc(0, 22, 9, Math.PI + .3, -.3); else if (mood === "o") { var oo = 3 + 3 * Math.abs(Math.sin(u * 9)); c.ellipse(0, 14, oo * .8, oo, 0, 0, 7); } else { c.moveTo(-7, 13); c.lineTo(7, 13); } c.stroke();
    if (mood === "sleep") { c.font = "700 12px " + FONT; for (var z = 0; z < 2; z++) { var q = (u * .5 + z * .5) % 1; c.globalAlpha = 1 - q; c.fillText("z", 22 + 14 * q, -18 - 24 * q); } }
    c.restore();
  }
  function hexK(c, x, y, r, col, fill) { c.beginPath(); for (var i = 0; i <= 6; i++) { var an = i * 1.047 + .5; i ? c.lineTo(x + r * Math.cos(an), y + r * Math.sin(an)) : c.moveTo(x + r * Math.cos(an), y + r * Math.sin(an)); } if (fill) { c.fillStyle = fill; c.fill(); } c.strokeStyle = col; c.lineWidth = 2; c.stroke(); }
  function zig(c, x, y, a, col) { c.save(); c.translate(x, y); c.rotate(a); c.strokeStyle = col; c.lineWidth = 2; c.lineCap = "round"; c.beginPath(); c.moveTo(-10, 3); c.lineTo(-3, -3); c.lineTo(3, 3); c.lineTo(10, -3); c.stroke(); c.fillStyle = KC; c.beginPath(); c.arc(10, -3, 3, 0, 7); c.fill(); c.restore(); }
  function breadWorld(v) {
    var T = (NF.TB2 || {}).bread, N = v.sc.length;
    var BEATS = [
      [["Нанның ішіндегі", "кішкентай @тесіктер", "— байқадың ба?"]],
      [["Әрқайсысы —", "#газ_көпіршігі"]],
      [["!Кім", "!жасады?"]],
      [["Кішкентай тірі", "ағзалар —", "@ашытқылар"]],
      [["Ашытқы —", "көзге көрінбейтін", "#саңырауқұлақ"]],
      [["Ұндағы @қантпен", "қоректене", "бастайды"]],
      [["қант →", "#CO₂ + спирт", "%C₆H₁₂O₆ → 2C₂H₅OH + 2CO₂"]],
      [["!#АШУ"], 1],
      [["Көпіршіктер", "созылғыш @торда", "ұсталады —", "қамыр #көтеріледі"]],
      [["Сондықтан", "#жылы жерде", "біраз ~уақыт ұстаймыз"]],
      [["Пеште:", "көпіршіктер #ұлғаяды,", "спирт @ұшып_кетеді"]],
      [["Ақуыздар #қатайып,", "нанның ~пішінін", "бекітеді"]],
      [["Қоңыр қыртыс —", "~химиялық_реакция:", "#қант + #ақуыз"]],
      [["Әр нан бөлкесі —", "@шағын_зертхана", "жемісі"]]];
    var KEY = { "тесіктер": "тесіктерді", "газ_көпіршігі": "газ", "кім": "кім", "ашытқылар": "ашытқылар", "қантпен": "қантпен", "қант": "қантты", "co₂": "көмірқышқыл", "спирт": "спирт", "ашу": "ашу", "торда": "торында", "ұсталады": "тұтылып", "көпіршіктер": "көпіршіктері", "қатайып": "қатайып", "бөлкесі": "бөлкесі", "ұшып_кетеді": "ұшып", "шағын_зертхана": "шағын" };
    var LAY = BEATS.map(function (b, i) {
      var t0 = T[i] + .1, t1 = T[i + 1] - .25, wt = kWords(v.sc[i].c, t0, t1), last = t0 - .12, lines = [];
      b[0].forEach(function (ln) {
        var toks = []; if (ln.charAt(0) === "%") { last += .3; toks.push({ s: ln.slice(1), f: 1, t: t0 + 1.9 }); lines.push(toks); return; }
        ln.split(" ").forEach(function (raw) {
          var m = raw.match(/^([!#@~]*)(.*)$/), fl = m[1], s = m[2], key = (KEY[s.toLowerCase()] || s.toLowerCase().split("_")[0]).replace(/[^a-zа-яәғқңөұүһі0-9₀-₉]/g, ""), tt = null;
          if (key.length > 1) for (var k = 0; k < wt.length; k++) if (wt[k][0].indexOf(key.slice(0, Math.min(5, key.length))) === 0 && wt[k][1] > last - .05) { tt = wt[k][1]; break; }
          if (tt == null) tt = last + .14; last = tt;
          toks.push({ s: s.replace(/_/g, " "), big: fl.indexOf("!") >= 0, box: fl.indexOf("#") >= 0, loop: fl.indexOf("@") >= 0, wav: fl.indexOf("~") >= 0, t: tt });
        }); lines.push(toks);
      });
      return { lines: lines, center: !!b[1], t0: T[i], t1: T[i + 1] };
    });
    var BG = [[0, KP], [7.7, KB], [24.16, KC], [26.53, KP], [35.61, KB], [43.51, KP]];
    function bgAt(u) { var i = 0; while (i < BG.length - 1 && u >= BG[i + 1][0]) i++; return i; }
    function env(a, b, u) { return back(sm(a, a + .5, u)) * (1 - eio(sm(b - .3, b, u))); }
    var PX = 478, PY = 172;
    function picto(c, u, ln, fl, dark) {
      var s;
      /* 1: тілім */
      if ((s = env(0, T[2], u)) > 0) { c.save(); c.translate(PX, PY); c.scale(s, s); c.translate(-PX, -PY);
        var k = .42; c.beginPath(); c.moveTo(PX - 160 * k, PY + 120 * k); c.lineTo(PX - 168 * k, PY - 30 * k); c.bezierCurveTo(PX - 190 * k, PY - 120 * k, PX - 80 * k, PY - 140 * k, PX, PY - 135 * k); c.bezierCurveTo(PX + 80 * k, PY - 140 * k, PX + 190 * k, PY - 120 * k, PX + 168 * k, PY - 30 * k); c.lineTo(PX + 160 * k, PY + 120 * k); c.closePath(); c.fillStyle = fl; c.fill(); c.strokeStyle = ln; c.lineWidth = 2.5; c.stroke();
        var HO = [[-40, 25, 9], [38, 30, 11], [-15, 40, 6], [20, -10, 7], [-45, -5, 6], [52, 0, 5]];
        HO.forEach(function (h, i) { var p = back(sm(.8 + i * .5, 1.2 + i * .5, u)); if (p <= 0) return; c.fillStyle = KP; c.strokeStyle = ln; c.lineWidth = 2; c.beginPath(); c.ellipse(PX + h[0], PY + h[1], h[2] * p, h[2] * .7 * p, 0, 0, 7); c.fill(); c.stroke();
          if (u > T[1] + .3 + i * .25) { var q = ((u - T[1] - .3 - i * .25) * .45) % 1, bx = PX + h[0] + 6 * Math.sin(u * 3 + i), by = PY + h[1] - 140 * q; c.save(); c.globalAlpha = 1 - q; c.strokeStyle = KC; c.beginPath(); c.arc(bx, by, h[2] * (1 + q), 0, 7); c.stroke(); if (i === 1) { c.fillStyle = KC; c.font = "700 10px " + FONT; c.textAlign = "center"; c.fillText("CO₂", bx, by + 3); } c.restore(); } });
        kFace(c, PX, PY - 20, 1, u > T[1] ? "o" : "smile", u, ln); c.restore(); }
      /* 2: лупа */
      if ((s = env(T[2], T[3], u)) > 0) { var a = Math.sin(u * 2.4) * .5; c.save(); c.translate(PX, PY); c.scale(s, s); c.translate(60 * Math.sin(u * 1.6), 20 * Math.cos(u * 2.1)); c.strokeStyle = ln; c.lineWidth = 4; c.beginPath(); c.arc(0, 0, 48, 0, 7); c.fillStyle = "rgba(255,255,255,.12)"; c.fill(); c.stroke(); c.lineWidth = 9; c.lineCap = "round"; c.beginPath(); c.moveTo(34, 34); c.lineTo(70, 70); c.stroke();
        c.fillStyle = KC; c.font = "800 54px " + FONT; c.textAlign = "center"; c.textBaseline = "middle"; c.rotate(a * .3); c.fillText("?", 0, 2); c.restore(); }
      /* 3: ашытқы */
      if ((s = env(T[3], T[7], u)) > 0) { c.save(); c.translate(PX, PY); c.scale(s, s); var sq = 1 + .04 * Math.sin(u * 4);
        var bd = sm(T[4] + .8, T[4] + 2.4, u); if (bd > 0) { c.fillStyle = fl; c.strokeStyle = ln; c.lineWidth = 2.5; c.beginPath(); c.ellipse(50 + 8 * bd, -36 - 6 * bd, 22 * bd, 17 * bd, .5, 0, 7); c.fill(); c.stroke(); if (bd > .9) kFace(c, 56, -40, .5, "smile", u + 3, ln); }
        c.fillStyle = fl; c.strokeStyle = ln; c.lineWidth = 2.5; c.beginPath(); c.ellipse(0, 0, 62 * sq, 48 / sq, 0, 0, 7); c.fill(); c.stroke();
        var eating = u > T[5] + .5 && u < T[6]; kFace(c, 0, 0, 1.15, eating ? "o" : u > T[6] ? "smile" : "flat", u, ln);
        if (u > T[5]) for (var h = 0; h < 5; h++) { var t0 = T[5] + .6 + h * .55, e = cl((u - t0) / .8, 0, 1); if (e <= 0 || e >= 1) continue; var sx = 170 - 10 * h, sy = -90 + 40 * h; hexK(c, sx + (0 - sx) * eio(e), sy + (16 - sy) * eio(e), 10 * (1 - .7 * e), KC, dark ? KB : KP); }
        if (u > T[6] + .4) for (var m = 0; m < 9; m++) { var q = ((u - T[6] - .4) * .35 + m / 9) % 1, an = m * .7 - 1.8, rx = 70 + 110 * q, bx = rx * Math.cos(an), by = rx * .8 * Math.sin(an); c.save(); c.globalAlpha = Math.sin(Math.PI * q); if (m % 3 === 2) zig(c, bx, by, u + m, ln); else { c.strokeStyle = ln; c.lineWidth = 2; c.beginPath(); c.arc(bx, by, 6 + 5 * q, 0, 7); c.stroke(); } c.restore(); }
        c.restore(); }
      /* 4: қамыр */
      if ((s = env(T[8], T[10], u)) > 0) { c.save(); c.translate(PX, PY + 20); c.scale(s, s);
        var hh = 38 + 50 * sm(T[8] + 2.6, T[9] - .2, u);
        c.save(); c.beginPath(); c.ellipse(0, 30, 85, hh, 0, Math.PI, 0); c.closePath(); c.fillStyle = fl; c.fill(); c.clip();
        var mp = sm(T[8] + .6, T[8] + 2.4, u); c.strokeStyle = ln; c.globalAlpha = .45; c.lineWidth = 1.4; c.beginPath(); for (var g = -80; g <= 80; g += 22) { c.moveTo(g, 30); c.quadraticCurveTo(g + 10, 30 - 60 * mp, g + 5 * mp, 30 - 120 * mp); } for (var gy = 20; gy > -100; gy -= 22) { c.moveTo(-90, gy); c.lineTo(-90 + 180 * mp, gy + 6); } c.stroke(); c.globalAlpha = 1;
        for (var b = 0; b < 7; b++) { c.strokeStyle = ln; c.lineWidth = 1.8; c.beginPath(); c.arc(-55 + b * 18, 18 - (b % 3) * 18 * hh / 60, (4 + 2 * (b % 3)) * (.6 + .6 * hh / 88), 0, 7); c.stroke(); } c.restore();
        c.beginPath(); c.ellipse(0, 30, 85, hh, 0, Math.PI, 0); c.strokeStyle = ln; c.lineWidth = 2.5; c.stroke();
        c.fillStyle = dark ? KB : KP; c.beginPath(); c.moveTo(-100, 30); c.lineTo(100, 30); c.quadraticCurveTo(95, 95, 0, 95); c.quadraticCurveTo(-95, 95, -100, 30); c.fill(); c.stroke();
        kFace(c, 0, 30 - hh * .5, 1, u > T[9] ? "sleep" : "smile", u, ln);
        var th = sm(T[9], T[9] + .5, u); if (th > 0) { c.save(); c.globalAlpha = th; c.translate(120, -40); rr(c, -7, -50, 14, 90, 7); c.strokeStyle = ln; c.lineWidth = 2.2; c.stroke(); c.fillStyle = KC; var lv = 30 + 50 * sm(T[9] + .3, T[9] + 2, u); rr(c, -3, 36 - lv, 6, lv, 3); c.fill(); c.beginPath(); c.arc(0, 42, 10, 0, 7); c.fill();
          c.translate(-240, -10); c.beginPath(); c.arc(0, 0, 20, 0, 7); c.stroke(); c.beginPath(); c.moveTo(0, 0); c.lineTo(14 * Math.cos(u * 6), 14 * Math.sin(u * 6)); c.moveTo(0, 0); c.lineTo(9 * Math.cos(u * .5), 9 * Math.sin(u * .5)); c.stroke(); c.restore(); }
        c.restore(); }
      /* 5: пеш */
      if ((s = env(T[10], T[12], u)) > 0) { c.save(); c.translate(PX, PY); c.scale(s, s); c.strokeStyle = ln; c.lineWidth = 2.5; rr(c, -95, -85, 190, 170, 14); c.stroke(); rr(c, -75, -50, 150, 115, 8); c.fillStyle = "rgba(255,190,140,.35)"; c.fill(); c.stroke();
        for (var d = 0; d < 3; d++) { c.beginPath(); c.arc(-60 + d * 22, -68, 5, 0, 7); c.stroke(); }
        var lr = 34 + 10 * sm(T[10] + .5, T[10] + 3, u); c.save(); c.beginPath(); c.ellipse(0, 50, 60, lr, 0, Math.PI, 0); c.closePath(); c.fillStyle = fl; c.fill(); c.clip(); for (var bq = 0; bq < 6; bq++) { c.strokeStyle = ln; c.lineWidth = 1.6; c.beginPath(); c.arc(-40 + bq * 16, 38 - (bq % 2) * 14, (3 + 2 * (bq % 3)) * (1 + sm(T[10] + .5, T[10] + 3, u)), 0, 7); c.stroke(); }
        var fm = sm(T[11] + .2, T[11] + 1.6, u); if (fm > 0) { c.globalAlpha = .7; c.lineWidth = 1 + 2.5 * fm; c.beginPath(); for (var g2 = -50; g2 <= 50; g2 += 20) { c.moveTo(g2, 50); c.lineTo(g2 + 8, 50 - lr); } c.stroke(); c.globalAlpha = 1; } c.restore();
        c.beginPath(); c.ellipse(0, 50, 60, lr, 0, Math.PI, 0); c.lineWidth = 2.5 + 2 * fm; c.stroke(); kFace(c, 0, 50 - lr * .5, .7, u > T[11] ? "firm" : "o", u, ln);
        if (u > T[10] + 2) for (var z2 = 0; z2 < 4; z2++) { var q2 = ((u - T[10] - 2) * .45 + z2 / 4) % 1; c.save(); c.globalAlpha = Math.sin(Math.PI * q2); zig(c, -40 + z2 * 26, -90 - 70 * q2, u + z2, ln); c.restore(); }
        c.restore(); }
      /* 6: қыртыс */
      if ((s = env(T[12], T[13], u)) > 0) { c.save(); c.translate(PX, PY + 30); c.scale(s, s); var br = sm(T[12] + 1, T[12] + 4, u);
        c.beginPath(); c.ellipse(0, 40, 105, 80, 0, Math.PI, 0); c.closePath(); c.fillStyle = mix("#F7E2BC", "#EDBB74", br); c.fill(); c.strokeStyle = mix("#E2A65A", "#A8461F", br); c.lineWidth = 3 + 9 * br; c.stroke(); kFace(c, 0, 0, 1, "smile", u, ln);
        var mg = sm(T[12] + 2.6, T[12] + 3.6, u); hexK(c, -110 + 70 * mg, -70 + 30 * mg, 12, KC, KP); for (var pq = 0; pq < 4; pq++) { c.fillStyle = ln; c.beginPath(); c.arc(95 - 75 * mg + pq * 12, -70 + 30 * mg + (pq % 2) * 6, 4.5, 0, 7); c.fill(); }
        if (mg > .95) { var sp = sm(T[12] + 3.6, T[12] + 4.2, u); c.strokeStyle = KC; c.lineWidth = 2; for (var r3 = 0; r3 < 8; r3++) { var an3 = r3 * .785; c.beginPath(); c.moveTo(-20 + 14 * Math.cos(an3) * sp, -40 + 14 * Math.sin(an3) * sp); c.lineTo(-20 + 26 * Math.cos(an3) * sp, -40 + 26 * Math.sin(an3) * sp); c.stroke(); } }
        c.restore(); }
      /* 7: соңы */
      if ((s = env(T[13], 999, u)) > 0) { c.save(); c.translate(PX - 25, PY); c.scale(s, s); var k2 = .4; c.beginPath(); c.moveTo(-160 * k2, 120 * k2); c.lineTo(-168 * k2, -30 * k2); c.bezierCurveTo(-190 * k2, -120 * k2, -80 * k2, -140 * k2, 0, -135 * k2); c.bezierCurveTo(80 * k2, -140 * k2, 190 * k2, -120 * k2, 168 * k2, -30 * k2); c.lineTo(160 * k2, 120 * k2); c.closePath(); c.fillStyle = fl; c.fill(); c.strokeStyle = ln; c.lineWidth = 2.5; c.stroke();
        kFace(c, 0, -10, 1, u > T[13] + 3 ? "wink" : "smile", u, ln);
        c.translate(105, 20); c.beginPath(); c.moveTo(-8, -40); c.lineTo(-8, -15); c.lineTo(-28, 25); c.quadraticCurveTo(-30, 32, -22, 32); c.lineTo(22, 32); c.quadraticCurveTo(30, 32, 28, 25); c.lineTo(8, -15); c.lineTo(8, -40); c.stroke(); c.fillStyle = KC; c.beginPath(); c.moveTo(-18, 12); c.lineTo(18, 12); c.lineTo(27, 28); c.lineTo(-27, 28); c.fill();
        for (var bb = 0; bb < 3; bb++) { var q3 = ((u * .6 + bb / 3) % 1); c.globalAlpha = 1 - q3; c.beginPath(); c.arc(-4 + bb * 4, -45 - 30 * q3, 3 + 2 * bb, 0, 7); c.stroke(); } c.restore(); }
    }
    function text(c, u, dark) {
      var col = dark ? "#FFFFFF" : KB, hc = KC;
      LAY.forEach(function (L, i) {
        if (u < L.t0 - .1 || u > L.t1 + .05) return; var ex = sm(L.t1 - .35, L.t1 - .02, u);
        var big = L.lines.some(function (l) { return l.some(function (k) { return k.big; }); }), fs = big ? 58 : 27, lh = big ? 64 : 35;
        var y0 = 172 - (L.lines.length - 1) * lh / 2;
        L.lines.forEach(function (toks, li) {
          var y = y0 + li * lh, x = L.center ? null : 40, sp, tw = 0;
          toks.forEach(function (k) { c.font = (k.f ? "700 17px " : "700 " + fs + "px ") + FONT; k.w = c.measureText(k.s).width; tw += k.w; }); c.font = "700 " + fs + "px " + FONT; sp = c.measureText(" ").width; tw += sp * (toks.length - 1);
          if (L.center) x = W / 2 - tw / 2;
          toks.forEach(function (k, ki) {
            var p = sm(k.t, k.t + .5, u), a = sm(k.t, k.t + .15, u) * (1 - ex), dy = -14 * eio(sm(L.t1 - .35 + ki * .03, L.t1, u)); if (a <= 0) { x += k.w + sp; return; }
            c.save(); c.globalAlpha = a; c.textBaseline = "middle"; c.textAlign = "left"; var hp = sm(k.t + .3, k.t + .65, u), fs2 = k.f ? 17 : fs;
            if (k.box) { c.fillStyle = dark && hc === KC && L.center ? KB : hc; if (L.center) c.fillStyle = KB; c.fillRect(x - 4, y + dy - fs2 * .62, (k.w + 8) * hp, fs2 * 1.24); }
            var pop = 1 + .12 * Math.sin(Math.PI * hp) * (k.box || k.loop ? 1 : 0);
            c.save(); c.translate(x, y + dy); c.scale(pop, pop); c.font = "700 " + fs2 + "px " + FONT; c.fillStyle = k.box && hp > .5 && L.center ? "#FFFFFF" : k.f ? (dark ? "#FFFFFF" : KB) : col;
            if (k.f) { var n = Math.floor(k.s.length * sm(k.t, k.t + 1.1, u)); c.fillText(k.s.slice(0, n), 0, 0); } else kChars(c, k.s, 0, 0, 9 * (1 - eio(p))); c.restore();
            if (k.loop) handLoop(c, x, y + dy, k.w, fs2, hp, hc);
            if (k.wav) wave(c, x, y + dy + fs2 * .62, k.w, hp, hc);
            c.restore(); x += k.w + sp;
          });
        });
      });
    }
    var BUBS = []; for (var i = 0; i < 26; i++) BUBS.push([rnd(i + 400) * W, 6 + 14 * rnd(i + 430), .3 + .5 * rnd(i + 460)]);
    return function (c, u) {
      CM = c.getTransform(); var bi = bgAt(u), cur = BG[bi][1], prv = bi ? BG[bi - 1][1] : cur, wp = bi ? sm(BG[bi][0], BG[bi][0] + .35, u) : 1;
      c.fillStyle = prv; c.fillRect(0, 0, W, H); if (wp > 0) { c.save(); c.beginPath(); c.arc(PX, PY, 760 * eio(wp), 0, 7); c.fillStyle = cur; c.fill(); c.restore(); }
      var dark = cur !== KP, ln = dark ? "#EAF1FF" : KB, fl = dark ? "#8FB4F5" : KL;
      c.save(); c.globalAlpha = .06; c.fillStyle = dark ? "#fff" : KB; for (var g = 0; g < 160; g++) { c.fillRect(rnd(g + 900) * W, rnd(g + 950) * H, 1.2, 1.2); } c.restore();
      if (cur === KC) BUBS.forEach(function (b, j) { var q = ((u - 24.16) * b[2] + j / 26) % 1; c.strokeStyle = "rgba(255,255,255," + .5 * Math.sin(Math.PI * q) + ")"; c.lineWidth = 2; c.beginPath(); c.arc(b[0] + 10 * Math.sin(u * 2 + j), H + 20 - (H + 60) * q, b[1], 0, 7); c.stroke(); });
      c.save(); c.translate(PX, PY); c.scale(1.2, 1.2); c.translate(-PX, -PY); picto(c, u, ln, fl, dark); c.restore(); text(c, u, dark); progress(c, u, v, cur === KC ? "#fff" : KC);
    };
  }
  /* ---------- Ауа — «Қағаз қиындылар» ---------- */
  function po(ex) { var o = { col: "#8a6d5a", fill: "#fffdf6", tc: "#3b2f25", shadow: 1, tape: 1, bw: 0, rad: 2 }; for (var k in ex || {}) o[k] = ex[k]; return o; }
  function airWorld(v) {
    var S0 = { x: 0, y: 0, s: 1, w: [-9, 999], root: 1 };
    var CAM = [{ t: 0, x: 0, y: 0, z: 1.0 }, { t: 6.3, x: 0, y: 0, z: 1.08 }, { t: 7.6, x: 700, y: 0, z: 1.0 }, { t: 11.0, x: 700, y: 0, z: 1.05 }, { t: 12.3, x: 1460, y: 0, z: 1.0 },
      { t: 15.9, x: 1460, y: 0, z: 1.0 }, { t: 16.9, x: 1640, y: -50, z: 1.5 }, { t: 19.6, x: 1640, y: -50, z: 1.5 }, { t: 20.4, x: 1460, y: 0, z: 1.0 }, { t: 23.6, x: 1460, y: 0, z: 1.0 },
      { t: 24.6, x: 1720, y: 30, z: 1.35 }, { t: 29.6, x: 1720, y: 30, z: 1.35 }, { t: 30.4, x: 1460, y: 0, z: 1.0 }, { t: 33.9, x: 1460, y: 0, z: 1.0 }, { t: 35.0, x: 1509, y: 99, z: 3.2 },
      { t: 38.8, x: 1509, y: 99, z: 3.3 }, { t: 40.2, x: 2150, y: 0, z: 1.0 }, { t: 42.3, x: 2150, y: 0, z: 1.0 }, { t: 43.2, x: 2250, y: -40, z: 1.2 }, { t: 46.1, x: 2250, y: -40, z: 1.2 },
      { t: 47.3, x: 2900, y: 0, z: 1.0 }, { t: 57, x: 2900, y: 0, z: .96 }];
    function wob(u, k) { var q = Math.floor(u * 8) / 8; return .025 * Math.sin(q * 5.3 + k * 1.7); }
    function paper(c, u, k, x, y, draw, col, sc) {
      c.save(); c.translate(x, y); c.rotate(wob(u, k)); if (sc != null) c.scale(sc, sc);
      c.shadowColor = "rgba(70,45,20,.25)"; c.shadowOffsetX = 2; c.shadowOffsetY = 4; c.shadowBlur = 6; c.fillStyle = col; draw(c); c.fill();
      c.shadowColor = "transparent"; c.strokeStyle = "rgba(255,255,255,.45)"; c.lineWidth = 1.2; c.stroke(); c.restore();
    }
    function circ(r) { return function (c) { c.beginPath(); c.arc(0, 0, r, 0, 7); }; }
    function rect(w, h, r) { return function (c) { rr(c, -w / 2, -h / 2, w, h, r || 4); }; }
    function cloud(s) { return function (c) { c.beginPath(); [[-30, 6, 22], [0, -6, 28], [30, 6, 22], [0, 12, 24]].forEach(function (q) { c.moveTo(q[0] * s + q[2] * s, q[1] * s); c.arc(q[0] * s, q[1] * s, q[2] * s, 0, 7); }); }; }
    function mol(c, u, k, x, y, n, col, r, an) { for (var i = 0; i < n; i++) { var dx = (i - (n - 1) / 2) * r * 1.5; paper(c, u, k + i, x + dx * Math.cos(an), y + dx * Math.sin(an), circ(r), col); } }
    function person(c, u, k, x, y, sc) { paper(c, u, k, x, y - 70 * sc, circ(18 * sc), "#f2c9a0"); paper(c, u, k + 1, x, y - 18 * sc, rect(46 * sc, 64 * sc, 18 * sc), "#7fb3e6"); paper(c, u, k + 2, x, y + 34 * sc, rect(36 * sc, 40 * sc, 8 * sc), "#4b5563"); }
    function tree(c, u, k, x, y, s) { paper(c, u, k, x, y + 30 * s, rect(18 * s, 80 * s, 4), "#a0764e"); paper(c, u, k + 1, x - 28 * s, y - 20 * s, circ(36 * s), "#7cc47f"); paper(c, u, k + 2, x + 26 * s, y - 24 * s, circ(38 * s), "#69b56d"); paper(c, u, k + 3, x, y - 56 * s, circ(40 * s), "#8bd08e"); }
    var CN = "#7fb3e6", CO = "#f08a7e", CA = "#b9a2e8", CC = "#8d8f94";
    var GX = 1300, GY = -110, GS = 22;
    S0.d = function (c, u) {
      /* жер */
      paper(c, u, 1, 1450, 260, function (c2) { c2.beginPath(); c2.moveTo(-1900, -140); for (var x = -1900; x <= 1900; x += 100) c2.quadraticCurveTo(x + 50, -170 - 20 * Math.sin(x), x + 100, -140); c2.lineTo(1900, 200); c2.lineTo(-1900, 200); c2.closePath(); }, "#b7dba0");
      /* A: тыныс */
      paper(c, u, 3, -220, -110, circ(34), "#ffd76b");
      tree(c, u, 5, -230, 40, .9); person(c, u, 10, -40, 70, 1.1);
      for (var b = 0; b < 3; b++) { var ph = ((u * .45 + b / 3) % 1); c.save(); c.globalAlpha *= Math.sin(Math.PI * ph); paper(c, u, 20 + b, -10 + 160 * ph, -10 - 15 * ph, cloud(.35 + .5 * ph), "#ffffff"); c.restore(); }
      /* B: қоспа ыдысы */
      paper(c, u, 30, 700, 10, rect(300, 220, 26), "#eef6fb");
      var MX = [["N", 16, CN], ["O", 4, CO], ["A", 1, CA]], idx = 0;
      MX.forEach(function (m) { for (var i = 0; i < m[1]; i++, idx++) { var x = 700 + 120 * Math.sin(u * (.5 + .4 * rnd(idx)) + idx * 2.3), y = 10 + 80 * Math.cos(u * (.45 + .4 * rnd(idx + 9)) + idx * 1.7); mol(c, u, 40 + idx, x, y, m[0] === "A" ? 1 : 2, m[2], 8, u * .7 + idx); } });
      /* C: 100 шаршы */
      for (var k = 0; k < 100; k++) { var gx = GX + (k % 10) * GS + GS / 2, gy = GY + Math.floor(k / 10) * GS + GS / 2, t0 = k < 78 ? 11.6 + k * .042 : k < 99 ? 20.2 + (k - 78) * .1 : 30.4, col = k < 78 ? CN : k < 99 ? CO : CA, p = back(sm(t0, t0 + .3, u));
        if (u > 11.2) { c.fillStyle = "rgba(255,255,255,.55)"; c.fillRect(gx - GS / 2 + 1, gy - GS / 2 + 1, GS - 2, GS - 2); } if (p > 0) paper(c, u, 100 + k, gx, gy, rect(GS - 3, GS - 3, 2), col, p); }
      if (u > 34.4) { c.fillStyle = CC; c.fillRect(GX + 9 * GS + GS / 2 + (GS - 3) / 2 - (GS - 3) * .04, GY + 9 * GS + 2, (GS - 3) * .04 + .3, GS - 3); }
      /* N₂ */
      var na = sm(16.2, 16.8, u) * (1 - sm(20.0, 20.6, u)); if (na > 0) { c.save(); c.globalAlpha *= na; mol(c, u, 300, 1630, -60, 2, CN, 16, 0); c.strokeStyle = "#3b5f8a"; c.lineWidth = 2; for (var l = -1; l <= 1; l++) { c.beginPath(); c.moveTo(1622, -60 + l * 5); c.lineTo(1638, -60 + l * 5); c.stroke(); }
        paper(c, u, 310, 1690, -70, rect(24, 20, 4), "#f2c94c"); c.strokeStyle = "#8a6d5a"; c.lineWidth = 3; c.beginPath(); c.arc(1690, -80, 8, 3.14, 0); c.stroke(); c.restore(); }
      /* O₂: тыныс + шам */
      var oa = sm(24.0, 24.6, u) * (1 - sm(29.8, 30.4, u)); if (oa > 0) { c.save(); c.globalAlpha *= oa; person(c, u, 320, 1680, 80, .8);
        for (var a2 = 0; a2 < 3; a2++) { var p2 = ((u * .5 + a2 / 3) % 1); mol(c, u, 330 + a2, 1760 - 70 * p2, 0 + 10 * a2 - 10, 2, CO, 6, 0); }
        paper(c, u, 340, 1800, 70, rect(16, 50, 3), "#fffdf6"); var fl = 1 + .12 * Math.sin(u * 13); paper(c, u, 341, 1800, 34, function (c2) { c2.beginPath(); c2.moveTo(0, -22 * fl); c2.quadraticCurveTo(12, 0, 0, 10); c2.quadraticCurveTo(-12, 0, 0, -22 * fl); }, "#ffb347"); c.restore(); }
      /* D: ағаш + бұлт */
      tree(c, u, 400, 2080, 40, 1.2);
      if (u > 39.4 && u < 43) for (var m2 = 0; m2 < 4; m2++) { var p3 = ((u - 39.4) * .5 + m2 / 4) % 1; c.save(); c.globalAlpha *= Math.sin(Math.PI * p3); mol(c, u, 410 + m2, 2230 - 140 * p3, -60 + 30 * m2, 3, CC, 5, 0); c.restore(); }
      paper(c, u, 420, 2270, -100, cloud(1.4), "#ffffff");
      var va = sm(42.8, 43.4, u); if (va > 0) for (var d = 0; d < 10; d++) { var n2 = 6 + 4 * Math.sin(u * 1.5); if (d > n2) continue; var dy = ((u * .6 + d / 10) % 1); c.save(); c.globalAlpha *= va * Math.sin(Math.PI * dy); paper(c, u, 430 + d, 2200 + d * 15, -60 + 110 * dy, circ(6), "#9fd3f5"); c.restore(); }
      /* E: зауыт + көлік */
      var clean = sm(50.8, 52.0, u);
      paper(c, u, 500, 2820, 50, rect(140, 100, 4), "#c9c3ba"); paper(c, u, 501, 2860, -30, rect(26, 110, 3), "#b5aea4"); paper(c, u, 502, 2800, 20, rect(26, 26, 3), "#9fd3f5");
      paper(c, u, 510, 3010, 92, rect(110, 34, 12), "#e86a5a"); paper(c, u, 511, 3010, 68, rect(60, 26, 8), "#f08a7e"); paper(c, u, 512, 2980, 110, circ(12), "#4b5563"); paper(c, u, 513, 3040, 110, circ(12), "#4b5563");
      if (u > 46.4) for (var sm2 = 0; sm2 < 6; sm2++) { var p4 = ((u * .35 + sm2 / 6) % 1); c.save(); c.globalAlpha *= (1 - clean) * Math.sin(Math.PI * p4) * sm(46.4, 47.2, u); paper(c, u, 520 + sm2, 2860 + 60 * p4, -95 - 120 * p4, cloud(.5 + .5 * p4), "#7d7f86"); paper(c, u, 530 + sm2, 2945 - 50 * p4, 100 - 40 * p4, cloud(.25 + .3 * p4), "#9a9ca3"); c.restore(); }
      if (clean > 0) { tree(c, u, 540, 2730, 40, .9 * back(clean)); tree(c, u, 550, 3110, 40, .8 * back(sm(51.2, 52.2, u))); person(c, u, 560, 2930, 70, .9 * back(sm(51.6, 52.4, u)));
        var hp = back(sm(52.2, 52.8, u)) * (1 + .08 * Math.sin(u * 6)); paper(c, u, 570, 2930, -50, function (c2) { c2.beginPath(); c2.moveTo(0, 14); c2.bezierCurveTo(-30, -6, -14, -30, 0, -14); c2.bezierCurveTo(14, -30, 30, -6, 0, 14); }, "#f08a7e", hp * 1.4); }
      /* жапсырмалар */
      callout(c, 60, -30, 120, -90, "ауа", 1.0, 6.4, u, po({ size: 18 }));
      callout(c, 820, -80, 880, -130, "бір газ емес — газдар қоспасы", 7.8, 11.2, u, po());
      callout(c, GX + 30, GY + 60, GX - 30, GY - 20, "азот ≈ 78 %", 13.0, 34.6, u, po({ col: "#3b5f8a" }));
      callout(c, 1645, -45, 1690, -5, "тұрақты, оңай әрекеттеспейді", 17.0, 19.6, u, po({ col: "#3b5f8a", size: 13 }));
      callout(c, GX + 40, GY + 200, GX - 30, GY + 230, "оттек ≈ 21 %", 21.2, 34.6, u, po({ col: "#c2452d" }));
      callout(c, 1700, 0, 1660, -60, "тыныс аламыз", 25.4, 29.6, u, po({ col: "#c2452d", size: 13 }));
      callout(c, 1800, 20, 1840, -40, "от жанады", 27.2, 29.6, u, po({ col: "#c2452d", size: 13 }));
      callout(c, GX + 9 * GS + 11, GY + 9 * GS + 11, GX + 260, GY + 190, "аргон т.б. ≈ 1 %", 30.8, 34.6, u, po({ col: "#7a5fc0" }));
      callout(c, GX + 9 * GS + 20, GY + 9 * GS + 6, GX + 9 * GS + 34, GY + 9 * GS - 12, "CO₂ ≈ 0,04 %", 35.4, 38.9, u, po({ col: "#4b5563", size: 15 }));
      callout(c, 2110, -40, 2000, -110, "өсімдікке азық", 40.4, 43.0, u, po({ col: "#3f7d43" }));
      callout(c, 2250, -20, 2330, 30, "су буы — ауа райына қарай", 43.6, 46.2, u, po({ col: "#3b82b0", size: 14 }));
      callout(c, 2880, -150, 2800, -170, "зиянды газдар", 47.6, 50.8, u, po({ col: "#6b7280" }));
    };
    return runWorld(v, [S0], camOf(CAM), { bg: function () { return "#e6f1f8"; }, skin: "paper", pcol: "#c2452d", stamp: ["Таза ауа — денсаулық", 52.8],
      under: function (c, u, C) { for (var i = 0; i < 7; i++) { var x = ((i * 260 - C.x * .3 * C.z) % 1820 + 1820) % 1820 - 200, y = 40 + 40 * rnd(i + 3); c.save(); c.translate(x, y); c.globalAlpha = .7; c.shadowColor = "rgba(70,45,20,.15)"; c.shadowOffsetY = 3; c.shadowBlur = 5; c.fillStyle = "#ffffff"; cloud(.8 + .4 * rnd(i))(c); c.fill(); c.restore(); } } });
  }
  /* ---------- Тұнба және Еру — «ChemBilim Camera» ---------- */
  function darkBg(inner) { return function (u, C) { var t = 0; inner.forEach(function (s) { var ta = sm(s.w[0], s.w[0] + .5, u) * (1 - sm(s.w[1] - .5, s.w[1], u)); t = Math.max(t, ta * sm(.15, .45, s.s * C.z)); }); return mix("#F3F6FB", "#0A1330", t); }; }
  function darkGrid(inner) { var f = darkBg(inner); return function (u, C) { return f(u, C) === "rgb(243,246,251)" ? "rgba(0,64,236,A)" : (hex(hexOf(f(u, C)))[0] < 120 ? "rgba(140,170,255,A)" : "rgba(0,64,236,A)"); }; }
  function glass(c, x, y, w, h, lev, col, al) {
    c.save(); c.translate(x, y); if (lev > 0) { c.fillStyle = col; c.globalAlpha *= al == null ? .5 : al; c.beginPath(); c.moveTo(-w / 2 + 3, h / 2 - h * lev); c.lineTo(w / 2 - 3, h / 2 - h * lev); c.lineTo(w / 2 - 6, h / 2); c.lineTo(-w / 2 + 6, h / 2); c.closePath(); c.fill(); c.globalAlpha /= al == null ? .5 : al; }
    c.strokeStyle = "#5b6f8c"; c.lineWidth = 3; c.lineJoin = "round"; c.beginPath(); c.moveTo(-w / 2, -h / 2); c.lineTo(-w / 2 + 6, h / 2); c.lineTo(w / 2 - 6, h / 2); c.lineTo(w / 2, -h / 2); c.stroke(); c.restore();
  }
  function ion(c, x, y, r, col, lab, lc) { ball(c, x, y, r, col); c.fillStyle = lc || "#fff"; c.font = "800 " + Math.round(r * .8) + "px " + FONT; c.textAlign = "center"; c.textBaseline = "middle"; c.fillText(lab, x, y + 1); }
  function pptWorld(v) {
    var S0 = { x: 0, y: 0, s: 1, w: [-9, 999], root: 1 }, S1 = { x: 0, y: 30, s: .05, w: [3.0, 32.0] };
    var CAM = [K2(0, S0, 0, 0, 1.3), K2(2.6, S0, 0, 10, 1.4), K2(4.2, S1, 0, 0, 1), K2(7.2, S1, 0, 0, 1.06), K2(8.6, S0, 0, 0, 1.15), K2(10.6, S0, 0, -20, 1.0),
      K2(14.8, S0, 0, -20, 1.05), K2(16.3, S1, 0, 0, 1), K2(24.8, S1, 0, 0, 1.1), K2(25.8, S1, 0, 60, .9), K2(28.6, S1, 0, 80, .9), K2(30.4, S0, 0, 0, 1.2), K2(34.4, S0, 0, 0, 1.25), K2(35.6, S0, 170, 0, 1.15), K2(40, S0, 170, 0, 1.12)];
    var NAG = 12;
    function agP(i, u) { return [-280 + 560 * rnd(i + 1) + 40 * Math.sin(u * (.5 + .3 * rnd(i + 5)) + i), -150 + 300 * rnd(i + 2) + 30 * Math.cos(u * (.4 + .3 * rnd(i + 7)) + i)]; }
    function pairT(i) { return 17.2 + i * .32; }
    function grainOf(i) { return i % 3; }
    var GR = [[-150, -20], [20, 30], [170, -40]];
    function pos(i, u) {
      var p = agP(i, u), t = pairT(i); if (u < t - 1.4) return { ag: p, cl: null };
      var e = eio(cl((u - (t - 1.4)) / 1.4, 0, 1)), clS = [p[0] + (i % 2 ? 260 : -260), -260], meet = p, cl2 = [clS[0] + (meet[0] + 22 - clS[0]) * e, clS[1] + (meet[1] - clS[1]) * e];
      if (u < t) return { ag: p, cl: cl2 };
      var g = GR[grainOf(i)], k = Math.floor(i / 3), slot = [g[0] + (k % 2) * 26 - 13, g[1] + Math.floor(k / 2) * 26 - 26], f = eio(cl((u - 21.0 - grainOf(i) * .4) / 1.6, 0, 1)), fall = 210 * sm(25.4 + grainOf(i) * .5, 29.5 + grainOf(i) * .5, u);
      var a = [p[0] + (slot[0] - p[0]) * f, p[1] + (slot[1] - p[1]) * f + fall]; return { ag: a, cl: [a[0] + 22 - 9 * f, a[1] + 13 * f], lock: f };
    }
    S1.d = function (c, u) {
      for (var w = 0; w < 18; w++) { var q = [-300 + 600 * rnd(w + 90) + 30 * Math.sin(u * .5 + w), -170 + 340 * rnd(w + 91) + 30 * Math.cos(u * .4 + w)]; c.save(); c.globalAlpha *= .22; c.translate(q[0], q[1]); c.rotate(u * .3 + w); ball(c, -10, 8, 6, "#e9eef6"); ball(c, 10, 8, 6, "#e9eef6"); ball(c, 0, 0, 9, "#e5484d"); c.restore(); }
      for (var i = 0; i < NAG; i++) { var P = pos(i, u); if (P.lock > .9) { c.save(); c.globalAlpha *= .5 * sm(23, 24, u); c.fillStyle = "#ffffff"; c.beginPath(); c.arc(P.ag[0] + 10, P.ag[1] + 6, 26, 0, 7); c.fill(); c.restore(); } }
      for (i = 0; i < NAG; i++) { var P2 = pos(i, u); ion(c, P2.ag[0], P2.ag[1], 13, "#b8c0cc", "Ag⁺", "#1f2937"); if (P2.cl) ion(c, P2.cl[0], P2.cl[1], 15, "#3fae49", "Cl⁻"); var t = pairT(i); if (u > t && u < t + .5) { c.strokeStyle = "rgba(255,210,122," + (1 - (u - t) / .5) + ")"; c.lineWidth = 3; c.beginPath(); c.arc(P2.ag[0] + 11, P2.ag[1], 14 + 30 * (u - t) / .5, 0, 7); c.stroke(); } }
      var a0 = pos(0, u).ag; callout(c, a0[0], a0[1] - 13, a0[0] + 50, a0[1] - 60, "Ag⁺ — күміс ионы", 4.6, 7.2, u);
      var a1 = pos(1, u); if (a1.cl) callout(c, a1.cl[0], a1.cl[1] - 15, a1.cl[0] + 60, a1.cl[1] - 60, "Ag⁺ + Cl⁻", 17.6, 20.6, u);
      var g = GR[0]; callout(c, g[0], g[1], g[0] - 30, g[1] - 80, "AgCl — суда ерімейді", 21.6, 25.0, u);
      callout(c, GR[1][0], GR[1][1] + 210 * sm(25.9, 29.9, u), GR[1][0] + 60, GR[1][1] + 210 * sm(25.9, 29.9, u) - 70, "ауыр → түбіне түседі", 26.0, 30.6, u);
    };
    S0.d = function (c, u) {
      var cloud2 = sm(29.0, 31.6, u), sed = sm(28.0, 33.0, u);
      glass(c, 0, 30, 150, 170, .72, mix("#dbeafe", "#f3f3ee", cloud2), .45 + .45 * cloud2);
      if (sed > 0) { c.fillStyle = "rgba(245,245,240," + .95 * sed + ")"; c.beginPath(); c.ellipse(0, 112, 64, 8 + 6 * sed, 0, 0, 7); c.fill(); }
      if (cloud2 > 0) for (var k = 0; k < 40; k++) { c.fillStyle = "rgba(255,255,255," + .7 * cloud2 + ")"; c.beginPath(); c.arc(-60 + 120 * rnd(k + 5), -20 + 120 * rnd(k + 9), 2 + 3 * rnd(k), 0, 7); c.fill(); }
      var dp = sm(10.8, 11.4, u) * (1 - sm(15.0, 15.6, u)); if (dp > 0) { c.save(); c.globalAlpha *= dp; c.translate(20, -60 + 30 * (1 - dp)); rr(c, -6, -70, 12, 64, 4); c.fillStyle = "rgba(220,245,225,.9)"; c.fill(); c.strokeStyle = "#5b6f8c"; c.lineWidth = 1.5; c.stroke(); rr(c, -9, -92, 18, 24, 8); c.fillStyle = "#3fae49"; c.fill(); c.restore();
        for (var d = 0; d < 4; d++) { var t0 = 12.0 + d * .7, q = cl((u - t0) / .5, 0, 1); if (q > 0 && q < 1) dropShape(c, 20, -60 + 120 * q * q, 4, "rgba(63,174,73,.85)"); } }
      var ey = sm(8.4, 9.0, u) * (1 - sm(10.6, 11.0, u)); if (ey > 0) { c.save(); c.globalAlpha *= ey; c.translate(-150, -40); c.strokeStyle = "#0A1330"; c.lineWidth = 3; c.beginPath(); c.ellipse(0, 0, 30, 16, 0, 0, 7); c.stroke(); c.beginPath(); c.arc(0, 0, 8, 0, 7); c.fill(); c.strokeStyle = "#e5484d"; c.lineWidth = 4; c.beginPath(); c.moveTo(-34, 22); c.lineTo(34, -22); c.stroke(); c.restore(); }
      /* сынама */
      var tb = sm(34.8, 35.6, u); if (tb > 0) { c.save(); c.globalAlpha *= tb; c.translate(170, 30); rr(c, -16, -80, 32, 150, 14); c.fillStyle = mix("#dbeafe", "#f5f5f0", sm(36.6, 37.6, u)); c.fill(); c.strokeStyle = "#5b6f8c"; c.lineWidth = 2.5; c.stroke(); c.restore();
        var ok = back(sm(37.6, 38.1, u)); if (ok > 0) { c.save(); c.translate(240, -40); c.scale(ok, ok); c.fillStyle = "#3fae49"; c.beginPath(); c.arc(0, 0, 22, 0, 7); c.fill(); c.strokeStyle = "#fff"; c.lineWidth = 5; c.lineCap = "round"; c.beginPath(); c.moveTo(-10, 0); c.lineTo(-2, 8); c.lineTo(11, -8); c.stroke(); c.restore(); } }
      callout(c, -60, 40, -130, -20, "мөлдір ерітінді", .8, 3.4, u, { col: "#0040EC" });
      callout(c, -150, -20, -150, 60, "иондар көзге көрінбейді", 9.0, 10.8, u, { col: "#e5484d" });
      callout(c, 26, -110, 90, -140, "Cl⁻ иондары бар ерітінді", 11.6, 15.2, u, { col: "#3fae49" });
      callout(c, -50, 90, -130, 120, "ақ ірімшік тәрізді тұнба", 31.6, 34.6, u, { col: "#0040EC" });
      callout(c, 170, 90, 250, 120, "судағы Cl⁻ анықталды", 38.0, 40.0, u, { col: "#3fae49" });
    };
    var ST = [S0, S1]; return runWorld(v, ST, camOf(CAM), { bg: darkBg([S1]), grid: darkGrid([S1]), stamp: ["Ag⁺ + Cl⁻ → AgCl↓", 34.9] });
  }
  function dissolveWorld(v) {
    var S0 = { x: 0, y: 0, s: 1, w: [-9, 999], root: 1 }, S1 = { x: -150, y: 40, s: .05, w: [5.0, 37.0] }, S2 = { x: 220, y: 40, s: .05, w: [43.4, 999] };
    var CAM = [K2(0, S0, -150, 10, 1.4), K2(4.8, S0, -150, 20, 1.6), K2(6.4, S1, 0, 0, 1), K2(10.8, S1, 0, 0, 1.08), K2(13.4, S1, 0, 0, 1.0), K2(19.0, S1, -40, 0, 1.15), K2(24.4, S1, 0, 0, 1.0),
      K2(29.6, S1, 0, 0, .85), K2(35.4, S1, 0, 0, .9), K2(36.8, S0, -150, 20, 1.5), K2(38.2, S0, -150, 20, 1.45), K2(39.4, S0, 130, 10, 1.0), K2(43.4, S0, 150, 20, 1.2), K2(44.9, S2, 0, 0, 1), K2(51.2, S2, 0, 0, 1.05)];
    var LAT = []; for (var a = 0; a < 5; a++) for (var b = 0; b < 4; b++) LAT.push([-230 + a * 30, -45 + b * 30, a * 4 + b]);
    function pluck(k) { return 14.2 + (19 - k) * .25; }
    function sugarHex(c, x, y, r, al) { c.save(); c.globalAlpha *= al == null ? 1 : al; c.fillStyle = "#ffe9a8"; c.strokeStyle = "#e0b84a"; c.lineWidth = 2; c.beginPath(); for (var i = 0; i <= 6; i++) { var an = i * 1.047 + .5; i ? c.lineTo(x + r * Math.cos(an), y + r * Math.sin(an)) : c.moveTo(x + r * Math.cos(an), y + r * Math.sin(an)); } c.fill(); c.stroke(); c.restore(); }
    function h2o(c, x, y, an, al, s) { s = s || 1; c.save(); c.globalAlpha *= al == null ? 1 : al; c.translate(x, y); c.rotate(an); ball(c, -10 * s, 8 * s, 6 * s, "#e9eef6"); ball(c, 10 * s, 8 * s, 6 * s, "#e9eef6"); ball(c, 0, 0, 9 * s, "#e5484d"); c.restore(); }
    function speed(u) { return 1 + 1.6 * sm(30.0, 31.0, u); }
    var TT = 0, TL = 0; function ph(u) { if (u < TL) { TT = 0; TL = 0; } var du = u - TL; TT += du * speed(u); TL = u; return TT; }
    S1.d = function (c, u) {
      var T = ph(u);
      for (var w = 0; w < 26; w++) { var p = [-300 + 600 * rnd(w + 5) + 50 * Math.sin(T * .9 * (.5 + rnd(w)) + w), -165 + 330 * rnd(w + 6) + 40 * Math.cos(T * .8 * (.5 + rnd(w + 2)) + w)]; h2o(c, p[0], p[1], T + w, .9); }
      LAT.forEach(function (q) {
        var k = q[2], t0 = pluck(k), e = cl((u - t0) / 2.5, 0, 1); if (u < t0) { sugarHex(c, q[0], q[1], 13); return; }
        var tx = -260 + 560 * rnd(k + 40) + 30 * Math.sin(T * .5 + k), ty = -150 + 300 * rnd(k + 41) + 25 * Math.cos(T * .45 + k), x = q[0] + (tx - q[0]) * eio(e), y = q[1] + (ty - q[1]) * eio(e);
        var sh = sm(t0 + .6, t0 + 1.4, u) * (u > 19.0 ? 1 : .6); for (var j = 0; j < 5; j++) { var an = j * 1.256 + T * .6; h2o(c, x + 26 * Math.cos(an), y + 26 * Math.sin(an), an + 1.57 + 3.14, sh * .9, .7); }
        sugarHex(c, x, y, 13);
      });
      var hot = sm(30.0, 30.8, u) * (1 - sm(35.4, 36.0, u)); if (hot > 0) { c.save(); c.globalAlpha *= hot; c.translate(280, 0); rr(c, -9, -80, 18, 150, 9); c.fillStyle = "rgba(255,255,255,.14)"; c.fill(); c.strokeStyle = "#c9d6ee"; c.lineWidth = 2; c.stroke(); var hh = 40 + 90 * sm(30.2, 31.6, u); c.fillStyle = "#ff6a3d"; rr(c, -4, 60 - hh, 8, hh, 4); c.fill(); ball(c, 0, 72, 14, "#ff6a3d"); c.restore(); }
      var f = LAT[19]; callout(c, -230, -45, -170, -110, "қант кристалы", 6.6, 10.6, u);
      callout(c, 20, 0, 90, -70, "су молекулалары қозғалыста", 11.2, 13.6, u);
      var q0 = LAT[19], t0 = pluck(19), e0 = cl((u - t0) / 2.5, 0, 1), x0 = q0[0] + (-260 + 560 * rnd(59) - q0[0]) * eio(e0), y0 = q0[1] + (-150 + 300 * rnd(60) - q0[1]) * eio(e0);
      callout(c, -110, 0, -60, 90, "бір-бірлеп жұлып алады", 14.6, 19.0, u);
      callout(c, x0, y0 - 14, x0 + 50, y0 - 70, "су қоршап алады", 19.6, 24.6, u);
      callout(c, 0, 120, 60, 150, "біркелкі таралады", 25.2, 29.6, u);
      callout(c, 280, -80, 220, -140, "ыстық су → тезірек", 30.6, 35.6, u, { col: "#ff6a3d" });
    };
    S2.d = function (c, u) {
      for (var w = 0; w < 18; w++) { var p = [-80 + 380 * rnd(w + 120) + 25 * Math.sin(u * .7 + w), -150 + 300 * rnd(w + 121) + 25 * Math.cos(u * .6 + w)]; h2o(c, p[0], p[1], u + w, 1); if (u > 46.5 && w < 6) { c.fillStyle = "#ffd27a"; c.font = "700 11px " + FONT; c.textAlign = "center"; c.fillText("δ−", p[0], p[1] - 14); c.fillText("δ+", p[0] + 14, p[1] + 20); } }
      c.save(); c.fillStyle = "rgba(255,214,102,.18)"; rr(c, -310, -170, 200, 340, 20); c.fill(); c.restore();
      for (var o = 0; o < 6; o++) { var y = -130 + o * 50, x = -260 + 10 * Math.sin(u + o); c.strokeStyle = "#f2c94c"; c.lineWidth = 5; c.lineCap = "round"; c.beginPath(); c.moveTo(x - 30, y); for (var j = 0; j < 6; j++) c.lineTo(x - 30 + j * 14, y + (j % 2 ? 7 : -7)); c.stroke(); }
      callout(c, -200, -100, -140, -150, "май — полюссіз", 45.4, 51.2, u, { col: "#f2c94c" });
      callout(c, 150, -60, 190, -130, "су — полюсті (δ+ / δ−)", 46.8, 51.2, u);
      callout(c, -110, 100, -10, 150, "ұқсас ұқсасты ерітеді", 48.4, 51.2, u, { col: "#3fae49" });
    };
    S0.d = function (c, u) {
      var cube = 1 - sm(2.2, 5.6, u), st = u < 6 ? Math.sin(u * 5) : u > 36.8 && u < 39.2 ? Math.sin(u * 7) : 0;
      glass(c, -150, 40, 130, 150, .7, "#d9a25a", .45);
      if (cube > 0) { var cy = -60 + 150 * sm(.4, 1.6, u); c.fillStyle = "#ffffff"; c.strokeStyle = "#cbd5e1"; c.lineWidth = 2; var sz = 34 * Math.sqrt(cube); rr(c, -150 - sz / 2, Math.min(cy, 100) - sz / 2, sz, sz, 3); c.fill(); c.stroke(); }
      if (st) { c.save(); c.translate(-150 + 30 * st, 0); c.rotate(.25 * st); c.fillStyle = "#94a3b8"; rr(c, -4, -120, 8, 200, 4); c.fill(); c.restore(); if (u > 36.8) { c.strokeStyle = "rgba(255,255,255,.7)"; c.lineWidth = 2; for (var r2 = 0; r2 < 3; r2++) { c.beginPath(); c.ellipse(-150, 60, 20 + r2 * 14, 6 + r2 * 3, 0, u * 6 + r2, u * 6 + r2 + 2); c.stroke(); } } }
      glass(c, 220, 40, 130, 150, .7, "#bfdbfe", .4); c.fillStyle = "#d4b483"; c.beginPath(); c.ellipse(220, 108, 56, 9, 0, 0, 7); c.fill(); for (var g = 0; g < 18; g++) { c.fillStyle = "#b8925a"; c.beginPath(); c.arc(175 + 90 * rnd(g + 7), 104 + 8 * rnd(g + 8), 2.2, 0, 7); c.fill(); }
      c.fillStyle = "rgba(242,201,76,.75)"; c.fillRect(160, -66 + 40, 120, 12);
      callout(c, -150, 60, -80, 120, "қант еріп кетті ме?", 3.2, 5.6, u, { col: "#0040EC" });
      callout(c, -170, -10, -110, -110, "араластыру → тезірек", 37.0, 39.4, u, { col: "#0040EC" });
      callout(c, 200, 106, 130, 140, "құм ерімейді", 41.6, 44.8, u, { col: "#b8925a" });
      callout(c, 200, -20, 130, -80, "май ерімейді", 42.2, 44.8, u, { col: "#d9a20b" });
    };
    return runWorld(v, [S0, S1, S2], camOf(CAM), { bg: darkBg([S1, S2]), grid: darkGrid([S1, S2]) });
  }
  var WORLDS = { atom: atomWorld, rxn: rxnWorld, acid: acidWorld, titr: titrWorld, table: tableWorld, bread: breadWorld, air: airWorld, ppt: pptWorld, dissolve: dissolveWorld };
  NF.VID.forEach(function (v) {
    var mk = WORLDS[v.id]; if (!mk || !v.voice) return;
    v.cam = mk(v); var st = 0;
    v.sc.forEach(function (s) { var a = st; s.f = function (c, p, o, u) { v.cam(c, a + p * s.d); }; st += s.d; });
  });
  var prev = NF.compose;
  NF.compose = function (c, v, n, o, u) { if (v && v.cam) { try { v.cam(c, u); } catch (e) { console.warn("vid2", e); } return; } return prev.apply(this, arguments); };
})(0);
/* VID2-END */