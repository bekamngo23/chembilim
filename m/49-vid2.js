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
      rr(c, x, ey - h / 2, w, h, 7); c.fillStyle = "#ffffff"; c.fill(); c.strokeStyle = col; c.lineWidth = 2; c.stroke();
      var p3 = cl((u - t0 - .5) / (.025 * txt.length + .15), 0, 1); c.save(); c.beginPath(); c.rect(Math.max(x, x0), ey - h / 2, 12 + tw * p3, h); c.clip();
      c.fillStyle = "#0A1330"; c.textAlign = "left"; c.textBaseline = "middle"; c.fillText(txt, x0 + 12, ey + 1); c.restore();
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

  var WORLDS = { atom: atomWorld, rxn: rxnWorld, acid: acidWorld };
  NF.VID.forEach(function (v) {
    var mk = WORLDS[v.id]; if (!mk || !v.voice) return;
    v.cam = mk(v); var st = 0;
    v.sc.forEach(function (s) { var a = st; s.f = function (c, p, o, u) { v.cam(c, a + p * s.d); }; st += s.d; });
  });
  var prev = NF.compose;
  NF.compose = function (c, v, n, o, u) { if (v && v.cam) { try { v.cam(c, u); } catch (e) { console.warn("vid2", e); } return; } return prev.apply(this, arguments); };
})(0);
/* VID2-END */