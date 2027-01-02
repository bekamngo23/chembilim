/* G2D-BEGIN */
/* chembilim · G2D (V344): зертхананың 2D суреттеуші қозғалтқышы (canvas).
   Ыдыс айналу профилімен беріледі: қалың шыны, мениск, деңгейдің эллипсі, шкала, жарық жолағы, тұнба, көпіршік, жалын.
   Қолданатындар: ldesk.js (Реакциялар, Титрлеу, Жалын, Белгісіз қоспа, Қоспаны бөлу), lapp.js (Аппараттар). */
(function () {
  if (window.G2D) return;
  var PI = Math.PI, H = document.documentElement, calm = false; try { calm = matchMedia("(prefers-reduced-motion:reduce)").matches; } catch (e) {}
  function clamp(x, a, b) { return x < a ? a : x > b ? b : x; }
  function ss(a, b, x) { x = clamp((x - a) / (b - a), 0, 1); return x * x * (3 - 2 * x); }
  function hex(c) { if (Array.isArray(c)) return c; c = String(c || "#d6ecf6").trim(); if (c[0] !== "#") { var m = c.match(/rgba?\(\s*([\d.]+)[ ,]+([\d.]+)[ ,]+([\d.]+)/); return m ? [+m[1], +m[2], +m[3]] : [214, 236, 246]; } if (c.length === 4) c = "#" + c[1] + c[1] + c[2] + c[2] + c[3] + c[3]; var n = parseInt(c.slice(1, 7), 16); return [n >> 16 & 255, n >> 8 & 255, n & 255]; }
  function mix(a, b, k) { return [a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k, a[2] + (b[2] - a[2]) * k]; }
  function rgba(c, a) { return "rgba(" + (c[0] | 0) + "," + (c[1] | 0) + "," + (c[2] | 0) + "," + (+a).toFixed(3) + ")"; }
  function rn(i) { var x = Math.sin(i * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); }
  var W0 = [255, 255, 255], K0 = [0, 0, 0], WATER = [205, 230, 242];
  function colourless(c) { var a = Math.max(c[0], c[1], c[2]), b = Math.min(c[0], c[1], c[2]); return a > 195 && a - b < 46; }
  function dark() { return H.getAttribute("data-theme") === "dark"; }

  /* ---------- сахна: өлшемге сай canvas, көрінбесе тоқтайды ---------- */
  function stage(host, vw, vh, draw, o) {
    o = o || {}; var cv = document.createElement("canvas"); cv.className = "g2c"; cv.setAttribute("role", "img"); cv.setAttribute("aria-label", o.label || "Тәжірибе көрінісі"); host.appendChild(cv);
    var g = cv.getContext("2d"), S = { cv: cv, g: g, t: 0, vw: vw, vh: vh, run: true }, last = 0, raf = 0, err = 0;
    function size() { var w = host.clientWidth, h = host.clientHeight; if (!w || !h) return; var d = Math.min(2, window.devicePixelRatio || 1); if (cv.width !== Math.round(w * d) || cv.height !== Math.round(h * d)) { cv.width = Math.round(w * d); cv.height = Math.round(h * d); } S.k = Math.min(w / vw, h / vh); S.ox = (w - vw * S.k) / 2; S.oy = h - vh * S.k; if (o.mid) S.oy /= 2; S.w = w; S.h = h; S.d = d;
      S.x0 = -S.ox / S.k; S.x1 = vw + S.ox / S.k; S.y0 = -S.oy / S.k; S.y1 = S.y0 + h / S.k; }
    function frame(now) { raf = 0; if (!cv.isConnected) return; if (!document.hidden && S.run) { size(); var dt = last ? Math.min(.05, (now - last) / 1000) : .016; last = now; S.t += dt; S.dk = o.dark || dark(); if (S.k) { g.setTransform(S.d, 0, 0, S.d, 0, 0); g.clearRect(0, 0, S.w, S.h); g.setTransform(S.d * S.k, 0, 0, S.d * S.k, S.ox * S.d, S.oy * S.d); g.globalAlpha = 1; g.lineCap = g.lineJoin = "round"; try { draw(g, S, dt); } catch (e) { if (!err) { err = 1; console.error("G2D", e && e.stack); } } } } raf = requestAnimationFrame(frame); }
    S.at = function (e) { var r = cv.getBoundingClientRect(); return [(e.clientX - r.left - S.ox) / S.k, (e.clientY - r.top - S.oy) / S.k]; };
    raf = requestAnimationFrame(frame); return S;
  }

  /* ---------- фон: қабырға мен үстел ---------- */
  function scene(g, S, by, o) {
    o = o || {}; var x0 = S.x0 - 2, x1 = S.x1 + 2, y0 = S.y0 - 2, y1 = S.y1 + 2, w = x1 - x0, dk = S.dk, q = g.createLinearGradient(0, y0, 0, by);
    if (dk) { q.addColorStop(0, "#1a2027"); q.addColorStop(1, "#2a323b"); } else { q.addColorStop(0, "#e9eff3"); q.addColorStop(1, "#f8fafb"); } g.fillStyle = q; g.fillRect(x0, y0, w, by - y0 + 1);
    /* терезеден түскен жұмсақ жарық */
    q = g.createRadialGradient(x0 + w * .28, y0 + (by - y0) * .3, 10, x0 + w * .28, y0 + (by - y0) * .3, w * .55); q.addColorStop(0, dk ? "rgba(140,170,200,.13)" : "rgba(255,255,255,.95)"); q.addColorStop(1, "rgba(255,255,255,0)"); g.fillStyle = q; g.fillRect(x0, y0, w, by - y0);
    q = g.createLinearGradient(0, by, 0, y1); if (dk) { q.addColorStop(0, "#39424c"); q.addColorStop(.25, "#303840"); q.addColorStop(1, "#22282f"); } else { q.addColorStop(0, "#dde4e8"); q.addColorStop(.2, "#d3dbe0"); q.addColorStop(1, "#bfc9d0"); } g.fillStyle = q; g.fillRect(x0, by, w, y1 - by);
    g.fillStyle = dk ? "rgba(255,255,255,.07)" : "rgba(255,255,255,.9)"; g.fillRect(x0, by, w, 1.2); g.fillStyle = "rgba(20,35,45," + (dk ? .35 : .07) + ")"; g.fillRect(x0, by - 5, w, 5);
  }
  function shadow(g, x, y, rx, a) { g.save(); g.translate(x, y); g.scale(1, .17); var q = g.createRadialGradient(0, 0, rx * .2, 0, 0, rx * 1.35); q.addColorStop(0, "rgba(15,28,38," + (a == null ? .34 : a) + ")"); q.addColorStop(.6, "rgba(15,28,38," + (a == null ? .2 : a * .6) + ")"); q.addColorStop(1, "rgba(15,28,38,0)"); g.fillStyle = q; g.beginPath(); g.arc(0, 0, rx * 1.35, 0, 7); g.fill(); g.restore(); }

  /* ---------- ыдыс профильдері: [радиус, биіктік], түбінен жоғары ---------- */
  var DEF = {
    tube: { n: 20, h: 176, f: function (y) { return y < 20 ? Math.sqrt(Math.max(0, 400 - (20 - y) * (20 - y))) : 20; }, rim: 3.5, w: 2.2, round: 1 },
    cone: { n: 20, h: 150, f: function (y) { return y < 44 ? 3 + 17 * Math.pow(y / 44, .9) : 20; }, rim: 2.5, w: 2.2, round: 1 },
    beaker: { n: 58, h: 138, f: function (y) { return y < 9 ? 49 + Math.sqrt(Math.max(0, 81 - (9 - y) * (9 - y))) : y > 130 ? 58 + (y - 130) * .5 : 58; }, rim: 2, w: 2.6, sc: [20, 110, 5, 250], sp: 1 },
    flask: { n: 60, h: 158, f: function (y) { if (y < 12) return 50 + Math.sqrt(Math.max(0, 144 - (12 - y) * (12 - y))) * .9; var c = 61 - (y - 12) * .47, nk = 17; if (y < 96) return c; var k = ss(96, 118, y); return (c < nk ? nk : c) * (1 - k) + nk * k; }, rim: 4, w: 2.6, sc: [18, 78, 4, 250] },
    round: { n: 52, h: 168, f: function (y) { var R = 52, s = y < 104 ? Math.sqrt(Math.max(0, R * R - (R - y) * (R - y))) : 0; return y > 88 ? Math.max(s, 14) : s; }, rim: 3.5, w: 2.6, round: 1 },
    evap: { n: 62, h: 40, f: function (y) { return 62 * Math.pow(clamp(y / 40, 0, 1), .42); }, rim: 1, w: 3, round: 1 },
    cyl: { n: 20, h: 190, f: function (y) { return y < 4 ? 17 + y * .75 : 20; }, rim: 4, w: 2.2, sc: [20, 168, 10, 100], foot: 34 },
    bur: { n: 8.5, h: 330, f: function (y) { return y < 14 ? 2.4 + 6.1 * ss(0, 14, y) : 8.5; }, rim: 2, w: 1.5 }
  };
  var PR = {};
  function prof(id) {
    if (PR[id]) return PR[id]; var d = DEF[id], N = 88, P = [], v = [0], i; for (i = 0; i <= N; i++) { var y = d.h * (i < 30 ? Math.pow(i / 30, 1.6) * .18 : .18 + .82 * (i - 30) / (N - 30)); P.push([Math.max(0, d.f(y)), y]); }
    for (i = 1; i <= N; i++) { var a = Math.max(0, P[i - 1][0] - d.w), b = Math.max(0, P[i][0] - d.w); v.push(v[i - 1] + (a * a + a * b + b * b) / 3 * (P[i][1] - P[i - 1][1])); }
    return PR[id] = { d: d, P: P, v: v, h: d.h };
  }
  function rAt(id, y) { var p = prof(id).P, i; for (i = 1; i < p.length; i++) if (y <= p[i][1]) { var a = p[i - 1], b = p[i]; return a[0] + (b[0] - a[0]) * (y - a[1]) / ((b[1] - a[1]) || 1); } return p[p.length - 1][0]; }
  /* көлем үлесі (0…1, ернеуіне дейін) → деңгей биіктігі */
  function level(id, f) { var q = prof(id), t = clamp(f, 0, 1) * q.v[q.v.length - 1], i; for (i = 1; i < q.v.length; i++) if (t <= q.v[i]) { var k = (t - q.v[i - 1]) / ((q.v[i] - q.v[i - 1]) || 1); return q.P[i - 1][1] + (q.P[i][1] - q.P[i - 1][1]) * k; } return q.h; }
  function outline(g, P, off, y0, y1, open) { var i, a = []; for (i = 0; i < P.length; i++) { if (P[i][1] < y0 || P[i][1] > y1) continue; a.push([Math.max(0, P[i][0] - off), P[i][1] + (i === 0 ? off : 0)]); } g.beginPath(); for (i = a.length - 1; i >= 0; i--) g[i === a.length - 1 ? "moveTo" : "lineTo"](-a[i][0], -Math.max(a[i][1], off)); for (i = 0; i < a.length; i++) g.lineTo(a[i][0], -Math.max(a[i][1], off)); if (!open) g.closePath(); }

  /* ---------- ыдысты салу ----------
     o: id, x, y (түбі), s, rot, col, a (0…1 қоюлығы), lv (биіктік) не f (көлем үлесі), tilt, amp, vo (құйын 0…1),
        ppt {h, col}, turb {k, col}, inside(g, lv, r), noShadow, tag, glow */
  function vessel(g, S, o) {
    var q = prof(o.id), d = q.d, P = q.P, h = q.h, w = d.w, dk = S.dk, t = S.t, lv = o.lv != null ? o.lv : o.f > 0 ? level(o.id, o.f) : 0, per = o.per || .15, c = hex(o.col || WATER), cl = colourless(c), A = o.a != null ? o.a : cl ? .34 : .88, R0 = d.n, i;
    g.save(); g.translate(o.x, o.y); if (o.s) g.scale(o.s, o.s); if (o.rot) g.rotate(o.rot);
    if (!o.noShadow) { shadow(g, 0, 1, (d.round && o.id !== "evap" ? R0 * .8 : R0 * 1.02), dk ? .6 : .32); if (lv > 4 && !cl) { g.save(); g.translate(R0 * .7, 5); g.scale(1, .15); var cg = g.createRadialGradient(0, 0, 2, 0, 0, R0 * 1.5); cg.addColorStop(0, rgba(c, .5)); cg.addColorStop(1, rgba(c, 0)); g.fillStyle = cg; g.beginPath(); g.arc(0, 0, R0 * 1.5, 0, 7); g.fill(); g.restore(); } }
    if (d.foot) { g.fillStyle = dk ? "rgba(190,214,226,.28)" : "rgba(150,180,195,.35)"; g.strokeStyle = dk ? "rgba(215,232,240,.6)" : "rgba(70,98,112,.6)"; g.lineWidth = 1.1; g.beginPath(); g.ellipse(0, -2, d.foot, d.foot * .2, 0, 0, 7); g.fill(); g.stroke(); }
    /* шынының денесі */
    var e = dk ? [205, 226, 236] : [112, 146, 162], gr = g.createLinearGradient(-R0, 0, R0, 0); gr.addColorStop(0, rgba(e, .42)); gr.addColorStop(.1, rgba(e, .13)); gr.addColorStop(.35, rgba(W0, dk ? .05 : .34)); gr.addColorStop(.7, rgba(e, .04)); gr.addColorStop(.92, rgba(e, .15)); gr.addColorStop(1, rgba(e, .44));
    outline(g, P, 0, 0, h); g.fillStyle = gr; g.fill();
    var rt = P[P.length - 1][0]; g.strokeStyle = rgba(e, .6); g.lineWidth = 1; g.beginPath(); g.ellipse(0, -h, rt, rt * per, 0, PI, 2 * PI); g.stroke();
    /* сұйық */
    if (lv > .6) {
      var rl = Math.max(.5, rAt(o.id, lv) - w), tl = clamp(o.tilt || 0, -.6, .6), amp = calm ? 0 : o.amp || 0;
      g.save(); outline(g, P, w, 0, h); g.clip();
      g.beginPath(); g.moveTo(-R0 - 4, 4); g.lineTo(-R0 - 4, -lv + tl * (R0 + 4)); var n = 26; for (i = 0; i <= n; i++) { var x = -rl + 2 * rl * i / n, nx = x / rl, vx = (o.vo || 0) * Math.exp(-nx * nx * 7) * rl * .8; g.lineTo(x, -lv - tl * x + vx + Math.sqrt(Math.max(0, 1 - nx * nx)) * rl * per * .96 * (1 - (o.vo || 0) * .6) + (amp ? Math.sin(x * .16 + t * 11) * amp : 0) - Math.pow(Math.abs(nx), 9) * 1.6); } g.lineTo(R0 + 4, -lv - tl * (R0 + 4)); g.lineTo(R0 + 4, 4); g.closePath();
      var dp = mix(c, K0, cl ? .22 : .38), lt = mix(c, W0, cl ? .55 : .2), lg = g.createLinearGradient(-R0, 0, R0, 0); lg.addColorStop(0, rgba(dp, A)); lg.addColorStop(.16, rgba(mix(c, K0, .1), A)); lg.addColorStop(.4, rgba(c, A * .94)); lg.addColorStop(.66, rgba(lt, A * .86)); lg.addColorStop(.88, rgba(c, A)); lg.addColorStop(1, rgba(dp, A)); g.fillStyle = lg; g.fill();
      g.save(); g.clip(); lg = g.createLinearGradient(0, -lv, 0, 0); lg.addColorStop(0, "rgba(255,255,255,.1)"); lg.addColorStop(.5, "rgba(0,0,0,0)"); lg.addColorStop(1, "rgba(0,0,0,.16)"); g.fillStyle = lg; g.fillRect(-R0, -lv - 12, 2 * R0, lv + 16);
      if (o.turb && o.turb.k > .01) { var tc = hex(o.turb.col); lg = g.createLinearGradient(0, -lv, 0, 0); lg.addColorStop(0, rgba(tc, o.turb.k * .45)); lg.addColorStop(1, rgba(tc, o.turb.k * .92)); g.fillStyle = lg; g.fillRect(-R0, -lv - 14, 2 * R0, lv + 18); }
      if (o.inside) o.inside(g, lv, rl);
      if (o.ppt && o.ppt.h > .4) { var ph = Math.min(o.ppt.h, lv - 1), pc = hex(o.ppt.col), pr = Math.max(1, rAt(o.id, ph) - w); lg = g.createLinearGradient(-R0, 0, R0, 0); lg.addColorStop(0, rgba(mix(pc, K0, .34), 1)); lg.addColorStop(.3, rgba(pc, 1)); lg.addColorStop(.62, rgba(mix(pc, W0, .2), 1)); lg.addColorStop(1, rgba(mix(pc, K0, .32), 1)); g.fillStyle = lg; g.beginPath(); g.moveTo(-R0 - 2, 6); for (i = 0; i <= 30; i++) { var px = -pr + 2 * pr * i / 30; g.lineTo(px, -ph + Math.sin(i * 1.9) * .8 + Math.sin(i * .7 + 2) * .9); } g.lineTo(R0 + 2, 6); g.closePath(); g.fill(); g.fillStyle = rgba(mix(pc, W0, .32), .9); g.beginPath(); g.ellipse(0, -ph, pr, pr * per * .8, 0, 0, 7); g.fill(); for (i = 0; i < 16; i++) { g.fillStyle = rgba(mix(pc, i % 2 ? K0 : W0, .22), .5); g.beginPath(); g.arc((rn(i) - .5) * 1.6 * pr, -ph * rn(i + 9) * .9, .7 + rn(i + 4), 0, 7); g.fill(); } }
      g.restore();
      /* беті */
      g.save(); g.translate(0, -lv); g.transform(1, -tl, 0, 1, 0, 0); var sf = g.createLinearGradient(-rl, 0, rl, 0), sc = o.turb && o.turb.k > .3 ? mix(c, hex(o.turb.col), .7) : c; sf.addColorStop(0, rgba(mix(sc, K0, .12), Math.min(1, A + .1))); sf.addColorStop(.45, rgba(mix(sc, W0, .42), Math.min(1, A + .06))); sf.addColorStop(1, rgba(mix(sc, W0, .1), Math.min(1, A + .1))); g.fillStyle = sf; g.beginPath(); g.ellipse(0, 0, rl, rl * per, 0, 0, 7); g.fill();
      if (o.vo > .02) { var vg = g.createRadialGradient(0, 2, 0, 0, 2, rl * .75); vg.addColorStop(0, rgba(mix(sc, K0, .5), .85 * o.vo)); vg.addColorStop(1, rgba(sc, 0)); g.save(); g.scale(1, per * 1.15); g.fillStyle = vg; g.beginPath(); g.arc(0, 0, rl * .75, 0, 7); g.fill(); g.strokeStyle = "rgba(255,255,255,.5)"; g.lineWidth = 1.4; for (i = 0; i < 3; i++) { g.beginPath(); g.arc(0, 0, rl * (.25 + i * .22), t * 9 + i * 2, t * 9 + i * 2 + 2.3); g.stroke(); } g.restore(); }
      g.strokeStyle = "rgba(255,255,255,.75)"; g.lineWidth = .9; g.beginPath(); g.ellipse(0, 0, rl, rl * per, 0, .15, PI - .15); g.stroke(); g.strokeStyle = rgba(dp, .55); g.lineWidth = .9; g.beginPath(); g.ellipse(0, 1.3, rl, rl * per, 0, .05, PI - .05); g.stroke(); g.restore();
      g.restore();
    } else if (o.inside) { g.save(); outline(g, P, w, 0, h); g.clip(); o.inside(g, 0, rAt(o.id, 2)); g.restore(); }
    /* алдыңғы қабырға: сызық, жарық жолақтары */
    var ed = dk ? [222, 238, 246] : [62, 92, 108]; outline(g, P, 0, 0, h, 1); g.strokeStyle = rgba(ed, dk ? .8 : .72); g.lineWidth = 1.35; g.stroke(); outline(g, P, w, 0, h, 1); g.strokeStyle = dk ? "rgba(255,255,255,.2)" : "rgba(255,255,255,.75)"; g.lineWidth = .9; g.stroke();
    function streak(k0, k1, ya, yb, a) { g.beginPath(); for (i = 0; i <= 20; i++) { var y = ya + (yb - ya) * i / 20, r = Math.max(0, rAt(o.id, y) - w); g[i ? "lineTo" : "moveTo"](k0 * r, -y); } for (i = 20; i >= 0; i--) { y = ya + (yb - ya) * i / 20; r = Math.max(0, rAt(o.id, y) - w); g.lineTo(k1 * r, -y); } g.closePath(); var z = g.createLinearGradient(0, -ya, 0, -yb); z.addColorStop(0, rgba(W0, 0)); z.addColorStop(.25, rgba(W0, a)); z.addColorStop(.8, rgba(W0, a * .8)); z.addColorStop(1, rgba(W0, 0)); g.fillStyle = z; g.fill(); }
    if (o.id !== "evap") { streak(-.8, -.62, h * .05, h * .95, dk ? .34 : .72); streak(-.54, -.5, h * .1, h * .8, dk ? .16 : .4); streak(.84, .9, h * .1, h * .92, dk ? .24 : .5); }
    /* ернеу */
    var rr = rt + d.rim * .5; g.strokeStyle = rgba(ed, dk ? .85 : .7); g.lineWidth = 1.2; g.beginPath(); g.ellipse(0, -h, rr, rr * per, 0, 0, 7); g.stroke(); g.strokeStyle = dk ? "rgba(255,255,255,.5)" : "rgba(255,255,255,.95)"; g.lineWidth = 1.5; g.beginPath(); g.ellipse(0, -h + .9, rr - 1, rr * per, 0, .3, PI - .3); g.stroke();
    /* шкала */
    if (d.sc && !o.noScale) { var s0 = d.sc; g.strokeStyle = g.fillStyle = dk ? "rgba(235,245,250,.75)" : "rgba(40,66,80,.62)"; g.lineWidth = .8; g.font = "600 7px Inter,system-ui,sans-serif"; g.textAlign = "left"; g.textBaseline = "middle"; for (i = 0; i <= s0[2] * 2; i++) { var yy = s0[0] + (s0[1] - s0[0]) * i / (s0[2] * 2), r2 = rAt(o.id, yy) * .97, big = i % 2 === 0, a0 = .2, a1 = big ? .52 : .38; g.beginPath(); g.ellipse(0, -yy, r2, r2 * per * .7, 0, PI / 2 - a1, PI / 2 - a0 + .1); g.stroke(); if (big && i && R0 > 30) g.fillText(String(Math.round(s0[3] * i / (s0[2] * 2))), Math.sin(a1) * r2 + 2, -yy + r2 * per * .6); } }
    if (o.over) o.over(g, lv);
    g.restore();
  }

  /* ---------- жалын ---------- */
  function noise(x, y) { var xi = Math.floor(x), yi = Math.floor(y), fx = x - xi, fy = y - yi; fx = fx * fx * (3 - 2 * fx); fy = fy * fy * (3 - 2 * fy); function r(a, b) { return rn(a * 17.3 + b * 91.7); } return (r(xi, yi) * (1 - fx) + r(xi + 1, yi) * fx) * (1 - fy) + (r(xi, yi + 1) * (1 - fx) + r(xi + 1, yi + 1) * fx) * fy; }
  function flame(g, x, y, w, h, col, t, k, o) {
    if (k <= .01) return; o = o || {}; var c = hex(col || "#4aa3ff"), L = o.blue ? [[1, c, .5], [.74, mix(c, W0, .25), .55], [.46, [150, 205, 255], .8]] : [[1, c, .55], [.76, mix(c, W0, .22), .6], [.5, mix(c, W0, .6), .75]], i, j; h *= .85 + .15 * k;
    g.save(); g.globalCompositeOperation = o.add === false ? "source-over" : "lighter"; var gl = g.createRadialGradient(x, y - h * .5, 4, x, y - h * .5, h * .95); gl.addColorStop(0, rgba(c, .28 * k)); gl.addColorStop(1, rgba(c, 0)); g.fillStyle = gl; g.fillRect(x - h, y - h * 1.5, 2 * h, 2 * h);
    L.forEach(function (q, li) { var hh = h * q[0] * (1 + .05 * Math.sin(t * 13 + li)), ww = w * (.45 + .55 * q[0]), N = 26, lp = [], rp = []; for (i = 0; i <= N; i++) { var v = i / N, pr = Math.pow(Math.min(1, v / .16), .55) * Math.pow(1 - Math.max(0, (v - .16) / .84), .82), sw = (noise(v * 2.4 - t * 2.1 + li * 3, t * .8) - .5) * w * 1.1 * v * v, wb = 1 + (noise(v * 5 - t * 5, li * 7) - .5) * .32 * v; lp.push([x + sw - ww * .5 * pr * wb, y - hh * v]); rp.push([x + sw + ww * .5 * pr * (2 - wb), y - hh * v]); }
      g.beginPath(); g.moveTo(lp[0][0], lp[0][1]); for (i = 1; i <= N; i++) g.lineTo(lp[i][0], lp[i][1]); for (j = N; j >= 0; j--) g.lineTo(rp[j][0], rp[j][1]); g.closePath(); var z = g.createLinearGradient(0, y, 0, y - hh); z.addColorStop(0, rgba([70, 130, 255], q[2] * .55 * k)); z.addColorStop(.16, rgba(mix([90, 150, 255], q[1], .55), q[2] * k)); z.addColorStop(.55, rgba(q[1], q[2] * k)); z.addColorStop(1, rgba(q[1], 0)); g.fillStyle = z; g.filter = li ? "blur(" + (1.2 - li * .3).toFixed(1) + "px)" : "blur(2.4px)"; g.fill(); });
    g.filter = "none"; /* ішкі көк конус */ g.globalCompositeOperation = "source-over"; var ch = h * .3; g.beginPath(); g.moveTo(x - w * .17, y); g.quadraticCurveTo(x - w * .12, y - ch * .7, x, y - ch * (1 + .04 * Math.sin(t * 21))); g.quadraticCurveTo(x + w * .12, y - ch * .7, x + w * .17, y); g.closePath(); var z2 = g.createLinearGradient(0, y, 0, y - ch); z2.addColorStop(0, "rgba(60,110,230,.15)"); z2.addColorStop(1, "rgba(150,215,255,.85)"); g.fillStyle = z2; g.globalAlpha = k; g.fill(); g.strokeStyle = "rgba(190,232,255,.9)"; g.lineWidth = 1.1; g.stroke(); g.restore();
  }
  function metal(g, x, w, a, b) { var q = g.createLinearGradient(x - w / 2, 0, x + w / 2, 0); a = a || "#5e6a73"; b = b || "#c9d2d8"; q.addColorStop(0, a); q.addColorStop(.28, b); q.addColorStop(.42, "#f2f6f8"); q.addColorStop(.58, b); q.addColorStop(1, a); return q; }
  function rr(g, x, y, w, h, r) { g.beginPath(); if (g.roundRect) g.roundRect(x, y, w, h, r); else g.rect(x, y, w, h); }
  /* Бунзен оттығы: y — үстел беті, қайтарады — оттықтың ұшы */
  function bunsen(g, S, x, y, s, k, col, o) {
    o = o || {}; g.save(); g.translate(x, y); g.scale(s, s); shadow(g, 0, 1, 38, .35);
    g.strokeStyle = "#a8432f"; g.lineWidth = 7; g.beginPath(); g.moveTo(14, -18); g.bezierCurveTo(50, -18, 60, 4, 110, 2); g.stroke(); g.strokeStyle = "rgba(255,255,255,.22)"; g.lineWidth = 1.6; g.beginPath(); g.moveTo(16, -20); g.bezierCurveTo(50, -20, 60, 1, 110, -.5); g.stroke();
    g.fillStyle = metal(g, 0, 74, "#3c464e", "#8f9ba3"); g.beginPath(); g.moveTo(-36, 0); g.quadraticCurveTo(-36, -9, -12, -12); g.lineTo(12, -12); g.quadraticCurveTo(36, -9, 36, 0); g.ellipse(0, 0, 36, 5, 0, 0, PI); g.fill();
    g.fillStyle = metal(g, 0, 22, "#6d5a2c", "#d8b968"); rr(g, -11, -30, 22, 19, 2); g.fill(); g.fillStyle = metal(g, 0, 15, "#56616a", "#bcc6cc"); g.fillRect(-7.5, -92, 15, 62); g.fillStyle = metal(g, 0, 20, "#56616a", "#d5dce0"); rr(g, -10, -48, 20, 14, 2); g.fill(); g.fillStyle = "#1c2329"; g.beginPath(); g.ellipse(0, -41, 3.6, 4.4, 0, 0, 7); g.fill(); g.fillStyle = metal(g, 0, 18, "#56616a", "#d5dce0"); rr(g, -9, -95, 18, 5, 1.5); g.fill(); g.restore();
    if (k > .01) flame(g, x, y - 94 * s, (o.w || 34) * s, (o.h || 104) * s, col || "#4aa3ff", S.t, k, { blue: !col, add: S.dk });
    return y - 94 * s;
  }
  function tripod(g, S, x, y, h, w) { var c = metal(g, x, w, "#4b555d", "#9aa5ac"); g.strokeStyle = c; g.lineWidth = 4; g.beginPath(); g.moveTo(x - w / 2 + 6, y - h); g.lineTo(x - w / 2 - 4, y); g.moveTo(x + w / 2 - 6, y - h); g.lineTo(x + w / 2 + 4, y); g.stroke(); g.fillStyle = c; g.fillRect(x - w / 2, y - h - 2, w, 4); g.fillStyle = "#8b8f8f"; g.fillRect(x - w / 2 + 5, y - h - 4, w - 10, 2); }
  /* штатив: тік таяқ пен табан */
  function stand(g, S, x, y, h, dir) { g.save(); shadow(g, x + dir * 42, y + 2, 62, .28); var q = g.createLinearGradient(0, y - 10, 0, y); q.addColorStop(0, "#77838b"); q.addColorStop(1, "#3f4a52"); g.fillStyle = q; rr(g, Math.min(x - 14, x + dir * 104), y - 9, 118, 10, 3); g.fill(); g.fillStyle = metal(g, x, 7); g.fillRect(x - 3.5, y - h, 7, h - 8); g.beginPath(); g.arc(x, y - h, 3.5, PI, 0); g.fill(); g.restore(); }
  function clampArm(g, x0, x1, y) { g.fillStyle = "#4b565e"; rr(g, x0 - 8, y - 8, 16, 16, 3); g.fill(); g.fillStyle = "#98a4ab"; g.fillRect(Math.min(x0, x1), y - 2.6, Math.abs(x1 - x0), 5.2); g.fillStyle = "#39434a"; rr(g, x1 - 13, y - 6, 26, 12, 4); g.fill(); g.fillStyle = "#b9c3c9"; g.beginPath(); g.arc(x0, y, 3, 0, 7); g.fill(); }
  /* тамшы, көпіршік, бу */
  function drop(g, x, y, r, col, st) { var c = hex(col); g.fillStyle = rgba(mix(c, K0, .1), colourless(c) ? .62 : .95); g.beginPath(); g.moveTo(x, y - r * (1.6 + (st || 0))); g.quadraticCurveTo(x + r, y - r * .3, x + r * .9, y + r * .2); g.arc(x, y + r * .15, r * .92, 0, PI); g.quadraticCurveTo(x - r, y - r * .3, x, y - r * (1.6 + (st || 0))); g.fill(); g.fillStyle = "rgba(255,255,255,.8)"; g.beginPath(); g.ellipse(x - r * .3, y, r * .2, r * .34, 0, 0, 7); g.fill(); }
  function bubble(g, x, y, r) { g.fillStyle = "rgba(255,255,255,.2)"; g.strokeStyle = "rgba(255,255,255,.9)"; g.lineWidth = Math.max(.5, r * .2); g.beginPath(); g.arc(x, y, r, 0, 7); g.fill(); g.stroke(); g.fillStyle = "rgba(255,255,255,.9)"; g.beginPath(); g.arc(x - r * .35, y - r * .35, r * .22, 0, 7); g.fill(); }
  function puff(g, x, y, r, a, dk) { var q = g.createRadialGradient(x, y, 0, x, y, r), c = dk ? [230, 240, 248] : [150, 170, 182]; q.addColorStop(0, rgba(c, a)); q.addColorStop(1, rgba(c, 0)); g.fillStyle = q; g.beginPath(); g.arc(x, y, r, 0, 7); g.fill(); }
  /* реактив бөтелкесі (еңкейіп құяды) */
  function bottle(g, S, x, y, rot, col, lab, s) { var c = hex(col); g.save(); g.translate(x, y); g.rotate(rot || 0); g.scale(s || 1, s || 1); g.beginPath(); g.moveTo(-8, 0); g.lineTo(-8, 12); g.quadraticCurveTo(-24, 20, -24, 32); g.lineTo(-24, 82); g.quadraticCurveTo(-24, 90, -16, 90); g.lineTo(16, 90); g.quadraticCurveTo(24, 90, 24, 82); g.lineTo(24, 32); g.quadraticCurveTo(24, 20, 8, 12); g.lineTo(8, 0); g.closePath(); g.save(); g.clip(); var q = g.createLinearGradient(-24, 0, 24, 0); q.addColorStop(0, rgba(mix(c, K0, .3), .75)); q.addColorStop(.6, rgba(mix(c, W0, .25), .6)); q.addColorStop(1, rgba(mix(c, K0, .25), .75)); g.fillStyle = "rgba(235,244,248,.35)"; g.fillRect(-30, -4, 60, 100); g.rotate(-(rot || 0)); g.fillStyle = q; g.fillRect(-120, rot ? -30 : 34, 240, 190); g.restore(); g.strokeStyle = S.dk ? "rgba(222,238,246,.8)" : "rgba(62,92,108,.75)"; g.lineWidth = 1.5; g.stroke(); g.fillStyle = "rgba(255,255,255,.95)"; rr(g, -21, 42, 42, 28, 2); g.fill(); g.fillStyle = "#1b2b36"; g.font = "700 " + (lab && lab.length > 6 ? 7.5 : 10) + "px Inter,system-ui,sans-serif"; g.textAlign = "center"; g.textBaseline = "middle"; if (lab) g.fillText(lab, 0, 56.5); g.fillStyle = "rgba(255,255,255,.55)"; rr(g, -19, 26, 4, 54, 2); g.fill(); g.restore(); }
  function pipette(g, S, x, y, col, k) { var c = hex(col); g.save(); g.translate(x, y); g.beginPath(); g.moveTo(-1.6, 0); g.lineTo(-1.8, -26); g.quadraticCurveTo(-5.5, -32, -5.5, -40); g.lineTo(-5.5, -112); g.lineTo(5.5, -112); g.lineTo(5.5, -40); g.quadraticCurveTo(5.5, -32, 1.8, -26); g.lineTo(1.6, 0); g.closePath(); g.fillStyle = "rgba(235,245,250,.5)"; g.fill(); g.save(); g.clip(); var q = g.createLinearGradient(-6, 0, 6, 0); q.addColorStop(0, rgba(mix(c, K0, .25), .9)); q.addColorStop(.6, rgba(mix(c, W0, .3), .85)); q.addColorStop(1, rgba(mix(c, K0, .2), .9)); g.fillStyle = q; g.fillRect(-7, -32 - 52 * (k == null ? 1 : k), 14, 90); g.restore(); g.strokeStyle = S.dk ? "rgba(222,238,246,.8)" : "rgba(62,92,108,.75)"; g.lineWidth = 1.2; g.stroke(); q = g.createLinearGradient(-9, 0, 9, 0); q.addColorStop(0, "#7e2418"); q.addColorStop(.4, "#d8573f"); q.addColorStop(1, "#8b2a1c"); g.fillStyle = q; g.beginPath(); g.moveTo(-6.5, -108); g.lineTo(-7, -116); g.bezierCurveTo(-13, -126, -9, -148, 0, -148); g.bezierCurveTo(9, -148, 13, -126, 7, -116); g.lineTo(6.5, -108); g.closePath(); g.fill(); g.restore(); }
  function rack(g, S, x0, x1, y, h) { var dk = S.dk, q = g.createLinearGradient(0, y - h, 0, y); q.addColorStop(0, dk ? "#6d7c88" : "#c3d0d9"); q.addColorStop(1, dk ? "#4d5963" : "#93a7b4"); g.fillStyle = q; g.strokeStyle = dk ? "rgba(0,0,0,.4)" : "rgba(80,104,118,.35)"; g.lineWidth = 1; return { back: function () { rr(g, x0, y - h * .98, x1 - x0, 9, 3); g.fillStyle = q; g.fill(); g.stroke(); }, front: function () { shadow(g, (x0 + x1) / 2, y + 3, (x1 - x0) * .52, .18); [[y - h * .62, 11], [y - 9, 12]].forEach(function (b) { rr(g, x0 - 4, b[0], x1 - x0 + 8, b[1], 3); g.fillStyle = q; g.fill(); g.stroke(); g.fillStyle = "rgba(255,255,255," + (dk ? .12 : .55) + ")"; g.fillRect(x0 - 2, b[0] + 1, x1 - x0 + 4, 1.2); }); [x0 - 4, x1 - 6].forEach(function (x) { rr(g, x, y - h, 10, h + 3, 3); g.fillStyle = q; g.fill(); g.stroke(); }); } }; }
  function txt(g, s, x, y, px, col, al, wt) { g.font = (wt || 600) + " " + (px || 11) + "px Inter,'SF Pro Text',system-ui,sans-serif"; g.textAlign = al || "center"; g.textBaseline = "middle"; g.fillStyle = col; g.fillText(s, x, y); }
  /* DOM ішіндегі шағын сынауық: <canvas class="g2t" data-l data-p> */
  function tubeHTML(liq, ppt, w, h) { setTimeout(paintTubes, 0); return '<canvas class="g2t" width="' + w * 2 + '" height="' + h * 2 + '" style="width:' + w + "px;height:" + h + 'px" data-l="' + (liq || "") + '" data-p="' + (ppt || "") + '" aria-hidden="true"></canvas>'; }
  function paintTubes() { [].forEach.call(document.querySelectorAll("canvas.g2t:not([data-d])"), function (c) { c.setAttribute("data-d", 1); var g = c.getContext("2d"), s = c.height / 200; g.scale(s, s); vessel(g, { dk: dark(), t: 0 }, { id: "tube", x: c.width / s / 2, y: 190, lv: c.dataset.l ? 112 : 0, col: c.dataset.l || null, ppt: c.dataset.p ? { h: 30, col: c.dataset.p } : null, a: null }); }); }

  window.G2D = { stage: stage, scene: scene, vessel: vessel, level: level, rAt: rAt, prof: prof, DEF: DEF, flame: flame, bunsen: bunsen, tripod: tripod, stand: stand, clampArm: clampArm, drop: drop, bubble: bubble, puff: puff, bottle: bottle, pipette: pipette, rack: rack, shadow: shadow, metal: metal, rr: rr, txt: txt, tube: tubeHTML, hex: hex, mix: mix, rgba: rgba, clamp: clamp, ss: ss, rn: rn, noise: noise, colourless: colourless, calm: calm, W: W0, K: K0, WATER: WATER, dark: dark };
})();
/* G2D-END */