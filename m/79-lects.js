/* LECTS-BEGIN */
/* chembilim · V312: «Титрлеу» стиліндегі ортақ лекция қаңқасы (window.CHB_TS). Сахна: екі колба, бюретка, тұнба, газ, бөлшек линзасы, график, таразы, төменде мазмұн-қисық.
   Дайын слайд түрлері: cover, plan, people, cards, map, lens, graph, pick, steps, formula, raw, practice, quiz, end. Апталар vendor/lect_a*.js ішінде тек дерек береді. */
(function boot(n) {
  if (window.CHB_TS) return;
  if (!window.CHB_LECT || !window.CHB_L_TITR) { if ((n || 0) < 600) setTimeout(function () { boot((n || 0) + 1); }, 50); return; }
  var BL = "#0B3BE8", OR = "#FF8A2B", CY = "#38CFF5", PK = "#D3156F", IN = "#0B1B4A", MU = "#4D5C86", TAU = Math.PI * 2, CLEAR = ["#BFD0F2", .3];
  var P = { bur: "img/6d8b05951420f4.webp", flask: "img/6f1afcc45f2817.webp", vin: "img/77b602fc1fcdd4.webp", water: "img/02bcc230bd6497.webp", pill: "img/c43cf09944d957.webp", milk: "img/bb0bb033115601.webp", vol: "img/28175a87b89fe0.webp", pip: "img/fa59db19c2f18a.webp", kettle: "img/746ae1d71803f8.webp", soap: "img/006fdacc24ee9b.webp", egg: "img/91230f05c9fe95.webp", tooth: "img/610b44a0276739.webp", nail: "img/dba7e7e2688d48.webp", bleach: "img/01d573a42e2ba9.webp", sample: "img/fb447ffee80ea4.webp", lemon: "img/85fbbffc4ce1ae.webp", paper: "img/0bf1539baedcb3.webp", salt: "img/bf8d3dc8d37fdb.webp", food: "img/0444e5d7630a7e.webp", spec: "img/7659e5e4f14ef8.webp", blood: "img/afe7ca0ff79d38.webp" };
  /* портреттер: Wikimedia Commons, 560 × 650, қиылған, сұр реңк */
  var WHO = { arr: "img/fa0d600ab0347b.webp", ber: "img/35355038628617.webp", berg: "img/1e9864d5604f70.webp", boy: "img/be354b13b21c35.webp", bro: "img/32866277313adb.webp", bun: "img/5a770713b70885.webp", chu: "img/c9c49f2c978410.webp", deb: "img/30c481ede33ea7.webp", fre: "img/581dc2951f4bf4.webp", gay: "img/1e6aef5b8ec9d3.webp", gul: "img/8b51799b6d8de6.webp", huc: "img/8401db38a1d5cd.webp", kir: "img/12dcc54cc5252a.webp", lav: "img/932a517716d6f6.webp", low: "img/3166cfb194d3d8.webp", men: "img/52e462bb20b6ea.webp", ner: "img/ea01cf360d6da7.webp", ost: "img/3cd92ded0dacbc.webp", syn: "img/a944e6c67fbcbd.webp", tsv: "img/e934aa2f018267.webp", waa: "img/32cc174a21057f.webp", wer: "img/9e738399d4e033.webp" };
  function c(x, d) { return Number(x).toFixed(d).replace(".", ",").replace(/^-/, "−"); }
  function lg(x) { return Math.log(x) / Math.LN10; }
  function cl(x, a, b) { return Math.min(b == null ? 1 : b, Math.max(a || 0, x)); }
  function q(r, s) { return r.querySelector(s); }
  function each(l, f) { Array.prototype.forEach.call(l, f); }
  function mix(a, b, t) { t = cl(t); function h(s, i) { return parseInt(s.slice(i, i + 2), 16); } return "#" + [1, 3, 5].map(function (i) { return ("0" + Math.round(h(a, i) + (h(b, i) - h(a, i)) * t).toString(16)).slice(-2); }).join(""); }
  function sup(n) { if (n % 1) return "<sup>" + String(n).replace("-", "−").replace(".", ",") + "</sup>"; return String(n).replace("-", "−").split("").map(function (k) { return { "−": "⁻" }[k] || "⁰¹²³⁴⁵⁶⁷⁸⁹"[+k]; }).join(""); }
  function ex(x, d) { var e = Math.floor(lg(x) + 1e-9), m = x / Math.pow(10, e), t = c(m, d == null ? 1 : d); if (t === "10,0" || t === "10") { t = d === 0 ? "1" : "1,0"; e++; } return (t === "1" || t === "1,0" ? "" : t + "·") + "10" + sup(e); }
  /* әмбебап индикатор түсі */
  function uni(p, a) { var S = [[0, "#D8322B"], [3, "#F0702C"], [5, "#F2B632"], [7, "#4FA84A"], [9, "#2F86A8"], [11, "#3A55C0"], [14, "#5B2E9B"]], i = 0; p = cl(p, 0, 14); while (i < 5 && p > S[i + 1][0]) i++; return [mix(S[i][1], S[i + 1][1], (p - S[i][0]) / (S[i + 1][0] - S[i][0])), a || .6]; }
  /* мұқабаға: бір тамшыдан кейін a түсі b түсіне өтеді; pp — тұнба [түс, мөлшер] */
  function turn(a, b, pl, pp) { return function (s, M) { M.plume = pl; M.vs = .9; M.liq = [function (V) { return [mix(a[0], b[0], V), a[1] + (b[1] - a[1]) * V]; }, M.liq[1]]; if (pp) M.ppt = [function (V) { return [pp[0], pp[2] ? pp[1] * (1 - V) : pp[1] * V]; }, null]; if (s) { if (M.still) M.Vt = 1; else { M.drip = 99; M.ondrop = function () { M.Vt = 1; }; } } else M.V = M.Vt = 0; }; }
  function fr(a, b) { return '<span class="ts-f"><i>' + a + "</i><i>" + b + "</i></span>"; }
  /* бүтін қалатын жерлер: сан мен бірлік, сызықша арқылы жалғанған сөз */
  function nb(h) { return h.replace(/>([^<]+)</g, function (_, t) { return ">" + t.replace(/(\d) (?=(?:М|мл|г|мкг|мг|л|В|нм|%|ммоль|моль|мин|°C)(?![а-яәіңғүұқөһ]))/g, "$1\u00a0").replace(/ — /g, "\u00a0— ").replace(/([^\s<>]*[A-Za-z0-9⁰-₟⁺⁻₀-₉)\]]-[а-яәіңғүұқөһ]+[.,?!»]?)/g, '<span class="ts-nw">$1</span>') + "<"; }); }

  /* ================= сахна ================= */
  function Scene(D) {
    return function (el, o) {
      var RM = matchMedia("(prefers-reduced-motion:reduce)").matches, still = o.still, port = false, W = 1600, H = 900, L = 0, S = 0, raf = 0, dead = false, lt = 0, sig = "", force = true, NN = o.sl.length, KN = D.kinds || {}, LK = still ? 1 : 2;
      function vh() { return '<div class="tp-w"><img class="tp-bu" src="' + P.bur + '" alt=""><canvas class="tp-dc" width="400" height="800"></canvas><span class="lx-fl tp-fl"><i></i><i class="ts-pp"></i><canvas class="tp-pl" width="571" height="900"></canvas><img src="' + P.flask + '" alt=""></span></div>'; }
      el.innerHTML = '<div class="tp-bl"></div><svg class="tp-sb"></svg>' + vh() + vh() + '<svg class="tp-sv" role="img" aria-label="Тәжірибе көрінісі және мазмұны"></svg><canvas class="tp-ln"></canvas>';
      var BLU = q(el, ".tp-bl"), SB = q(el, ".tp-sb"), SV = q(el, ".tp-sv"), LN = q(el, ".tp-ln"), lc = LN.getContext("2d"), T = {}, Q = null, I = [], M = {};
      var VS = [0, 1].map(function (i) { var w = el.querySelectorAll(".tp-w")[i]; return { w: w, bu: q(w, ".tp-bu"), fl: q(w, ".tp-fl"), l: q(w, ".tp-fl>i"), p: q(w, ".ts-pp"), dc: q(w, ".tp-dc").getContext("2d"), pc: q(w, ".tp-pl").getContext("2d"), dr: [], pl: [], nd: 0, a: 0, dirty: 0 }; });
      function reset() { M.V = M.Vt = 0; M.vs = 200; M.liq = [CLEAR, CLEAR]; M.ppt = [null, null]; M.gas = [0, 0]; M.plume = ["224,36,132", "224,36,132"]; M.nm = ["", ""]; M.val = ["", ""]; M.drip = 0; M.g = null; M.bal = null; M.svg = null; M.n = null; M.tint = null; M.ondrop = null; M.hk = null; M.hs = {}; M.ht = 0; M.ha = 0; M.hg = 0; M.hf = 0; M.hya = M.hyt = 0; M.hpi = M.hpt = 0; M.hsel = null; M.hv = null; M.hdk = 0; M.still = still || RM; VS.forEach(function (v) { v.dr = []; v.pl = []; v.a = 0; }); }
      function size(pt, w, h) { port = pt; W = w; H = h; [SB, SV].forEach(function (s) { s.setAttribute("viewBox", "0 0 " + w + " " + h); s.setAttribute("width", w); s.setAttribute("height", h); }); LN.width = w * LK; LN.height = Math.max(1, h * LK); LN.style.width = w + "px"; LN.style.height = h + "px"; force = true; }
      function goal() { var d = { bw: port ? 0 : 500, bh: L ? 0 : 744, x0: port ? 380 : 1050, y0: 706, s0: .9, o0: 0, b0: 0, d0: 0, x1: port ? 560 : 1300, y1: 706, s1: .9, o1: 0, b1: 0, d1: 0, lx: port ? 480 : 985, ly: port ? 300 : 400, lr: 0, gx: port ? 90 : 594, gy: 84, gw: port ? 620 : 502, gh: port ? 430 : 712, go: 0, bl: 0, px: port ? 380 : 850, py: 96, ba: 0, mn: port || o.sl[L].ns ? 0 : 1 }; Object.assign(d, o.sl[L].sc ? o.sl[L].sc(S, port) : {}); if (M.bal) d.ba = M.bal.a || 0; T = d; }
      function snap() { Q = Object.assign({}, T); M.V = M.Vt; VS.forEach(function (v, i) { v.a = M.ppt[i] ? M.ppt[i][1] : 0; }); }
      function go(l, s, quick) { var f = l !== L || quick || !Q; L = l; S = s; if (f) { reset(); if (I.length && !o.sl[l].keep) I = []; } if (o.sl[L].model) o.sl[L].model.call(o.sl[L], S, M, f, port); goal(); if (f && Q) { M.V = M.Vt; } if (!Q || quick || RM) snap(); force = true; }
      function drop(i, cb) { if (RM || still) { if (cb) cb(); return; } VS[i || 0].dr.push({ t: 0, cb: cb }); }
      M.touch = function () { force = true; goal(); };
      function wet(v, i, dt) {
        var dc = v.dc, pc = v.pc, on = v.dr.length || v.pl.length || M.gas[i]; if (!on && !v.dirty) return; v.dirty = on; dc.clearRect(0, 0, 400, 800);
        v.dr = v.dr.filter(function (d) {
          d.t += dt; var g = cl(d.t / .4), f = Math.max(0, d.t - .4), y = 92 + f * f * 2300, r = 11 * g, s = 1 + Math.min(.35, f * 1.2);
          if (y > 592) { for (var k = 0; k < 16; k++) v.pl.push({ x: 285 + (Math.random() - .5) * 26, y: 528, vx: (Math.random() - .5) * 46, vy: 70 + Math.random() * 110, r: 9 + Math.random() * 12, t: 0, l: 1.1 + Math.random() * .9, c: M.plume.pop ? M.plume[i] : M.plume }); v.pl.push({ ring: 1, t: 0, l: .9, c: M.plume.pop ? M.plume[i] : M.plume }); if (d.cb) d.cb(); return false; }
          dc.save(); dc.translate(200, y + r); dc.scale(1 / s, s); var h = dc.createRadialGradient(-r * .3, -r * .3, 1, 0, 0, r + 1); h.addColorStop(0, "#fff"); h.addColorStop(.6, "#CFDCFB"); h.addColorStop(1, "#4F6FC8"); dc.fillStyle = h; dc.beginPath(); dc.moveTo(0, -r * 1.7); dc.quadraticCurveTo(r, -r * .4, r, r * .1); dc.arc(0, r * .1, r, 0, Math.PI); dc.quadraticCurveTo(-r, -r * .4, 0, -r * 1.7); dc.fill(); dc.restore(); return true;
        });
        if (M.gas[i] && !still && Math.random() < dt * 34 * M.gas[i]) v.pl.push({ gas: 1, x: 90 + Math.random() * 390, y: 820, r: 4 + Math.random() * 7, t: 0, l: 9, vy: -(110 + Math.random() * 120) });
        if (M.gas[i] && still && !v.g0) { v.g0 = 1; for (var z = 0; z < 34; z++) v.pl.push({ gas: 1, x: 110 + Math.random() * 350, y: 550 + Math.random() * 260, r: 4 + Math.random() * 7, t: 0, l: 9, vy: 0 }); }
        pc.clearRect(0, 0, 571, 900); v.pl = v.pl.filter(function (a) {
          a.t += dt; var k = a.t / a.l; if (k >= 1) return false;
          if (a.gas) { a.y += a.vy * dt; if (a.y < 534) return false; pc.beginPath(); pc.arc(a.x + Math.sin(a.t * 6 + a.r) * 5, a.y, a.r, 0, TAU); pc.fillStyle = "rgba(255,255,255,.55)"; pc.fill(); pc.strokeStyle = "rgba(70,100,180,.75)"; pc.lineWidth = 2; pc.stroke(); return true; }
          if (a.ring) { pc.strokeStyle = "rgba(" + a.c + "," + .6 * (1 - k) + ")"; pc.lineWidth = 3; pc.beginPath(); pc.ellipse(285, 527, 20 + k * 120, 3 + k * 15, 0, 0, TAU); pc.stroke(); return true; }
          a.vx *= 1 - 1.1 * dt; a.vy *= 1 - 1.5 * dt; a.x += (a.vx + Math.sin(a.t * 5 + a.r) * 16) * dt; a.y += a.vy * dt; var r = a.r + k * 46, g = pc.createRadialGradient(a.x, a.y, 0, a.x, a.y, r), al = .5 * (1 - k) * (1 - k); g.addColorStop(0, "rgba(" + a.c + "," + al + ")"); g.addColorStop(1, "rgba(" + a.c + ",0)"); pc.fillStyle = g; pc.beginPath(); pc.arc(a.x, a.y, r, 0, TAU); pc.fill(); return true;
        });
      }
      /* линза: M.n = {түр: сан}; D.rx = [{i: ұшып келетін, on: немен, to: не болады}] */
      function mk(k, x, y) { var a = Math.random() * TAU, r = Math.sqrt(Math.random()) * 205, v = 20 + Math.random() * 20, b = Math.random() * TAU, z = { k: k, x: x == null ? Math.cos(a) * r : x, y: y == null ? Math.sin(a) * r : y, vx: Math.cos(b) * v, vy: Math.sin(b) * v, g: 0 }; I.push(z); return z; }
      function sync(first) {
        if (!M.n) return; var N = M.n, RX = D.rx || [], cur = function (k) { var s = 0; I.forEach(function (a) { if (a.to) { return; } if ((a.hit ? a.hit.to : a.k) === k) s++; }); return s; };
        if (!I.length || first) for (var k0 in N) while (cur(k0) < N[k0]) mk(k0);
        RX.forEach(function (r) { while (cur(r.on) > (N[r.on] || 0) && cur(r.to) < (N[r.to] || 0)) { var h = I.filter(function (a) { return a.k === r.on && !a.hit && !a.to; })[0]; if (!h) break; if (still || !r.i) { h.k = r.to; h.g = 1; } else { h.hit = r; var u = mk(r.i, (Math.random() - .5) * 120, -250); u.to = h; } } });
        var ks = {}; I.forEach(function (a) { ks[a.k] = 1; if (a.hit) ks[a.hit.to] = 1; }); for (k0 in N) ks[k0] = 1;
        for (var k in ks) { while (cur(k) < (N[k] || 0)) mk(k, still ? null : (Math.random() - .5) * 150, still ? null : -238); while (cur(k) > (N[k] || 0)) { var h = I.filter(function (a) { return !a.to && (a.hit ? a.hit.to : a.k) === k; }).pop(); I = I.filter(function (a) { return a !== h && a.to !== h; }); } }
      }
      function phys(dt) {
        I.forEach(function (a) {
          var K = KN[a.k];
          if (a.to) { var x = a.to.x - a.x, y = a.to.y - a.y, d = Math.hypot(x, y) || 1; a.x += x / d * Math.min(d, 330 * dt); a.y += y / d * Math.min(d, 330 * dt); if (d < 26) { a.to.k = a.to.hit.to; a.to.g = 1; a.to.hit = 0; a.dead = 1; } }
          else { if (K[4] === "s") { a.vy += 260 * dt; a.vx *= 1 - 2 * dt; } if (D.force) D.force(a, I, M, dt); a.x += a.vx * dt; a.y += a.vy * dt; var sp = Math.hypot(a.vx, a.vy); if (sp > 90 && K[4] !== "s") { a.vx *= 1 - 2 * dt; a.vy *= 1 - 2 * dt; } var e = Math.hypot(a.x, a.y), m = 256 - K[3]; if (e > m) { var nx = a.x / e, ny = a.y / e, u = a.vx * nx + a.vy * ny; if (u > 0) { var w = K[4] === "s" ? 1 : 2; a.vx -= w * u * nx; a.vy -= w * u * ny; } a.x = nx * Math.min(e, m + 3); a.y = ny * Math.min(e, m + 3); } }
          a.g = Math.max(0, a.g - dt * 1.3);
        }); I = I.filter(function (a) { return !a.dead; });
        for (var i = 0; i < I.length; i++) for (var j = i + 1; j < I.length; j++) { var a = I[i], b = I[j]; if (a.to || b.to) continue; var x = b.x - a.x, y = b.y - a.y, d = Math.hypot(x, y) || 1, sl = KN[a.k][4] === "s" && KN[b.k][4] === "s", m = KN[a.k][3] + KN[b.k][3] + (sl ? 0 : D.gap == null ? 22 : D.gap); if (d < m) { var w = (m - d) * Math.min(.5, (sl ? 14 : d < m - 19 ? 9 : 2.4) * dt), fa = KN[a.k][4] === "f" ? 0 : 1, fb = KN[b.k][4] === "f" ? 0 : 1; a.x -= x / d * w * fa * (2 - fb); a.y -= y / d * w * fa * (2 - fb); b.x += x / d * w * fb * (2 - fa); b.y += y / d * w * fb * (2 - fa); } }
      }
      function lens(dt) {
        lc.setTransform(LK, 0, 0, LK, 0, 0); if (LN._on || Q.lr > 2 || M.hk) lc.clearRect(0, 0, W, H); var R = Q.lr; LN._on = R > 2; if (R < 2) return;
        var ax = Q.x0, ay = Q.y0 - 105 * Q.s0, k = R / 262, r0 = 15 * cl(k * 1.2), DD = Math.hypot(Q.lx - ax, Q.ly - ay), an = Math.atan2(Q.ly - ay, Q.lx - ax);
        if (DD > R && Q.o0 > .4) { var be = Math.acos(cl((R - r0) / DD, -1, 1)) + Math.PI, e = function (s) { return [[ax + Math.cos(an + s * be) * r0, ay + Math.sin(an + s * be) * r0], [Q.lx + Math.cos(an + s * be) * R, Q.ly + Math.sin(an + s * be) * R]]; }, a = e(1), b = e(-1); lc.fillStyle = "rgba(11,59,232,.09)"; lc.beginPath(); lc.moveTo(a[0][0], a[0][1]); lc.lineTo(a[1][0], a[1][1]); lc.lineTo(b[1][0], b[1][1]); lc.lineTo(b[0][0], b[0][1]); lc.fill(); lc.strokeStyle = "#7F97EE"; lc.lineWidth = 1.6; [a, b].forEach(function (z) { lc.beginPath(); lc.moveTo(z[0][0], z[0][1]); lc.lineTo(z[1][0], z[1][1]); lc.stroke(); }); lc.beginPath(); lc.arc(ax, ay, r0, 0, TAU); lc.fillStyle = "rgba(255,255,255,.5)"; lc.fill(); lc.strokeStyle = BL; lc.lineWidth = 3; lc.stroke(); }
        lc.save(); lc.beginPath(); lc.arc(Q.lx, Q.ly, R, 0, TAU); lc.clip(); var g = lc.createRadialGradient(Q.lx - 70 * k, Q.ly - 90 * k, 20 * k, Q.lx, Q.ly, R); g.addColorStop(0, "#1E3FC4"); g.addColorStop(1, "#081A72"); lc.fillStyle = g; lc.fillRect(Q.lx - R, Q.ly - R, 2 * R, 2 * R); if (M.tint) { lc.fillStyle = M.tint; lc.fillRect(Q.lx - R, Q.ly - R, 2 * R, 2 * R); } lc.translate(Q.lx, Q.ly); lc.scale(k, k);
        sync(); if (still) for (var i = 0; i < 160; i++) phys(.05); else phys(dt); if (D.under) D.under(lc, I, M); lc.textAlign = "center"; lc.textBaseline = "middle";
        I.slice().sort(function (a, b) { return KN[a.k][3] - KN[b.k][3]; }).forEach(function (a) { var z = KN[a.k]; if (a.g) { lc.beginPath(); lc.arc(a.x, a.y, z[3] + (1 - a.g) * 34, 0, TAU); lc.strokeStyle = "rgba(255,255,255," + a.g * .8 + ")"; lc.lineWidth = 3; lc.stroke(); } lc.beginPath(); lc.arc(a.x, a.y, z[3], 0, TAU); lc.fillStyle = z[1]; lc.fill(); lc.fillStyle = z[2]; lc.font = "700 " + Math.min(z[3] * .74, z[3] * 2.9 / Math.max(3, z[0].length)) + 'px "CB Golos",sans-serif'; lc.fillText(z[0], a.x, a.y + 1); }); lc.restore();
        lc.beginPath(); lc.arc(Q.lx, Q.ly, R, 0, TAU); lc.strokeStyle = BL; lc.lineWidth = 6; lc.stroke();
      }
      function tx(x, y, t, s, f, a, w) { return '<text x="' + x + '" y="' + y + '" font-size="' + s + '" font-weight="' + (w || 600) + '" text-anchor="' + (a || "start") + '" style="fill:' + f + '">' + t + "</text>"; }
      function under() {
        var h = ""; [0, 1].forEach(function (i) { var o = Q["d" + i] * Q["o" + i]; if (o < .02) return; var s = Q["s" + i], x = Q["x" + i], y = Q["y" + i] - 262 * s, r = 232 * s; h += '<g opacity="' + o + '"><circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="#D9E3FF"/><circle cx="' + x + '" cy="' + y + '" r="' + (r + 26 * s) + '" fill="none" stroke="#C3D2FF" stroke-width="2"/></g>'; });
        if (Q.go > .02) h += '<rect x="' + (Q.gx - 62) + '" y="' + (Q.gy - 52) + '" width="' + (Q.gw + 96) + '" height="' + (Q.gh + 124) + '" rx="22" fill="#fff" stroke="#D3DEFA" stroke-width="1.5" opacity="' + Q.go + '"/>';
        if (Q.bl > .02 && M.bal) bal: {
          var B = M.bal, x = Q.px, y = Q.py, a = Q.ba * Math.PI / 180, R = port ? 180 : 205, l = [x - R * Math.cos(a), y - R * Math.sin(a)], r = [x + R * Math.cos(a), y + R * Math.sin(a)], fh = B.h || 598;
          var wt = function (p, n, t, col, tc) { var s = "", i, m = Math.min(n, 18); for (i = 0; i < m; i++) { var row = Math.floor(i / 4), cc = Math.min(4, m - row * 4); s += '<g transform="translate(' + (p[0] + (i % 4 - (cc - 1) / 2) * 50) + "," + (p[1] + 346 - row * 46) + ')"><circle r="23" fill="' + col + '" stroke="#fff" stroke-width="2"/>' + tx(0, 6, t, t.length > 2 ? 14 : 17, tc, "middle", 700) + "</g>"; } return s; };
          var pan = function (c, t) { return '<path d="M' + c[0] + " " + c[1] + "V" + (c[1] + 20) + "M" + (c[0] - 112) + " " + (c[1] + 374) + "V" + (c[1] + 160) + "Q" + (c[0] - 112) + " " + (c[1] + 66) + " " + c[0] + " " + (c[1] + 20) + "Q" + (c[0] + 112) + " " + (c[1] + 66) + " " + (c[0] + 112) + " " + (c[1] + 160) + "V" + (c[1] + 374) + '" fill="none" stroke="#7F97EE" stroke-width="5"/><path d="M' + (c[0] - 130) + " " + (c[1] + 372) + "H" + (c[0] + 130) + "Q" + (c[0] + 114) + " " + (c[1] + 422) + " " + c[0] + " " + (c[1] + 422) + "Q" + (c[0] - 114) + " " + (c[1] + 422) + " " + (c[0] - 130) + " " + (c[1] + 372) + 'Z" fill="' + BL + '"/>' + tx(c[0], c[1] + 405, t, 23, "#fff", "middle", 700); };
          h += '<g opacity="' + Q.bl + '"><path d="M' + (x - 9) + " " + y + "H" + (x + 9) + "L" + (x + 17) + " " + (y + fh - 38) + "H" + (x - 17) + 'Z" fill="#0A2BB0"/><path d="M' + (x - 150) + " " + (y + fh) + "Q" + (x - 140) + " " + (y + fh - 48) + " " + x + " " + (y + fh - 48) + "Q" + (x + 140) + " " + (y + fh - 48) + " " + (x + 150) + " " + (y + fh) + 'Z" fill="#0A2BB0"/><path d="M' + l + "L" + r + '" stroke="#0A2BB0" stroke-width="18" stroke-linecap="round"/>' + wt(l, B.l[0], B.l[1], B.l[2], B.l[3]) + wt(r, B.r[0], B.r[1], B.r[2], B.r[3]) + pan(l, B.l[4]) + pan(r, B.r[4]) + '<circle cx="' + x + '" cy="' + y + '" r="20" fill="' + CY + '"/></g>';
        }
        return h;
      }
      function graph() {
        var G = M.g; if (!G) return ""; var y0 = G.y0 || 0, y1 = G.y1 == null ? 14 : G.y1, X = function (v) { return Q.gx + (v - G.a) / (G.b - G.a) * Q.gw; }, Y = function (p) { return Q.gy + Q.gh - (cl(p, y0 - .02 * (y1 - y0), y1 + .02 * (y1 - y0)) - y0) / (y1 - y0) * Q.gh; }, h = '<g opacity="' + Q.go + '">', v, yd = G.yd || 0, xd = G.xd || 0;
        (G.band || []).forEach(function (b) { if (b.v) h += '<rect x="' + X(b.lo) + '" y="' + Q.gy + '" width="' + (X(b.hi) - X(b.lo)) + '" height="' + Q.gh + '" fill="' + (b.c || "#CFDCFF") + '" opacity=".5"/>' + (b.n ? tx((X(b.lo) + X(b.hi)) / 2, Q.gy + (b.ty || 26), b.n, 18, IN, "middle", 700) : ""); else h += '<rect x="' + Q.gx + '" width="' + Q.gw + '" y="' + Y(b.hi) + '" height="' + (Y(b.lo) - Y(b.hi)) + '" fill="' + (b.c || "#CFDCFF") + '" opacity=".55"/>' + (b.n ? tx(Q.gx + Q.gw - 12, (Y(b.hi) + Y(b.lo)) / 2 + 7, b.n, 19, IN, "end", 700) : ""); });
        for (v = y0; v <= y1 + 1e-9; v += G.ys || 2) h += '<path d="M' + Q.gx + " " + Y(v) + "h" + Q.gw + '" stroke="' + (v > y0 ? "#DEE6FA" : "#8C9CC8") + '" stroke-width="' + (v > y0 ? 1.3 : 2) + '"/>' + tx(Q.gx - 10, Y(v) + 6, G.yf ? G.yf(v) : c(v, yd), 18, MU, "end");
        for (v = G.a; v <= G.b + 1e-9; v += G.xs) h += tx(X(v), Q.gy + Q.gh + 27, G.xf ? G.xf(v) : c(v, xd), 18, MU, "middle");
        h += tx(Q.gx - 42, Q.gy - 22, G.yl || "pH", 19, BL, "start", 700) + tx(Q.gx + Q.gw, Q.gy + Q.gh + 54, G.xl, 18, MU, "end");
        G.cs.forEach(function (k) { var pa = function (a, b) { var d = "", i, N = k.N || 160, x; for (i = 0; i <= N; i++) { x = a + (b - a) * i / N; d += (i ? "L" : "M") + X(x).toFixed(1) + " " + Y(k.f(x)).toFixed(1); } return d; }, a = k.a == null ? G.a : k.a, b = k.b == null ? G.b : k.b; if (k.tr) { h += '<path d="' + pa(a, b) + '" fill="none" stroke="#A9BBF3" stroke-width="4"/>'; if (M.V > a + 1e-6) h += '<path d="' + pa(a, Math.min(b, M.V)) + '" fill="none" stroke="' + k.c + '" stroke-width="5" stroke-linecap="round"/>'; } else h += '<path d="' + pa(a, b) + '" fill="none" stroke="' + k.c + '" stroke-width="' + (k.w || 5) + '" stroke-linecap="round" stroke-linejoin="round"' + (k.da ? ' stroke-dasharray="3 11"' : "") + (k.op ? ' opacity="' + k.op + '"' : "") + "/>"; });
        G.cs.forEach(function (k) { if (k.dot) h += '<circle cx="' + X(M.V) + '" cy="' + Y(k.f(M.V)) + '" r="11" fill="' + k.c + '" stroke="#fff" stroke-width="4"/>'; if (k.t) h += tx(X(k.at) + (k.dx || 0), Y(k.f(k.at)) + (k.dy || -14), k.t, 20, k.ct || k.c, k.an || "middle", 700); });
        (G.mk || []).forEach(function (m) { h += (m[5] ? '<path d="M' + X(m[0]) + " " + Q.gy + "V" + (Q.gy + Q.gh) + '" stroke="' + m[2] + '" stroke-width="2.500" stroke-dasharray="6 7"/>' : "") + '<circle cx="' + X(m[0]) + '" cy="' + Y(m[1]) + '" r="10" fill="' + m[2] + '" stroke="#fff" stroke-width="4"/>' + (m[3] ? tx(X(m[0]) + (m[4] === "end" ? -18 : 18), Y(m[1]) + 7, m[3], 19, IN, m[4] || "start", 700) : ""); });
        return h + "</g>";
      }
      function over() {
        var h = "", m = Q.mn, i; if (Q.go > .02) h += graph();
        if (m > .02) {
          var X = function (i) { return 60 + i / (NN - 1) * 1480; }, Y = function (u) { return 858 - cl(D.mc ? D.mc(u) : u) * 66; }, pa = function (a, b) { var d = "", k; for (k = 0; k <= 120; k++) { var u = a + (b - a) * k / 120; d += (k ? "L" : "M") + X(u * (NN - 1)).toFixed(1) + " " + Y(u).toFixed(1); } return d; }, u0 = L / (NN - 1);
          h += '<g opacity="' + m + '"><path d="' + pa(0, 1) + '" fill="none" stroke="#A9BBF3" stroke-width="3.500"/>' + (L ? '<path d="' + pa(0, u0) + '" fill="none" stroke="' + BL + '" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>' : "");
          for (i = 0; i < NN; i++) { var on = i === L, x = X(i), y = Y(i / (NN - 1)), dn = i % 2 === 1 && y < 850; h += '<g data-g="' + i + '"><circle cx="' + x + '" cy="' + y + '" r="34" fill="transparent"/><circle cx="' + x + '" cy="' + y + '" r="' + (on ? 13 : 8) + '" fill="' + (i <= L ? BL : "#fff") + '" stroke="' + (on ? CY : i < L ? "#fff" : "#8FA5EC") + '" stroke-width="' + (on ? 5 : 3) + '"/>' + tx(i === 0 ? x - 10 : i === NN - 1 ? x + 14 : x, dn ? y + 36 : y - 21, o.sl[i].nm || "", 18, on ? BL : MU, i === 0 ? "start" : i === NN - 1 ? "end" : "middle", on ? 700 : 600) + "</g>"; }
          h += "</g>";
        }
        [0, 1].forEach(function (i) { var o = Q["o" + i], a = M.nm[i], b = M.val[i]; if (typeof b === "function") b = b(M.V); if (o < .05 || !a && !b) return; var s = cl(Q["s" + i] * 1.02, .62, 1.15), w = Math.max(128, String(a).length * 11.5 + 34, String(b).length * 19 + 34), hh = a && b ? 84 : 50; h += '<g opacity="' + o + '" transform="translate(' + Q["x" + i] + "," + (Q["y" + i] - 72 * Q["s" + i]) + ") scale(" + s + ')"><rect x="' + -w / 2 + '" y="' + -hh / 2 + '" width="' + w + '" height="' + hh + '" rx="18" fill="#fff" opacity=".94"/>' + (a ? tx(0, b ? -12 : 7, a, b ? 19 : 22, b ? MU : IN, "middle", 700) : "") + (b ? tx(0, a ? 26 : 11, b, 33, BL, "middle", 700) : "") + "</g>"; });
        if (M.svg) h += M.svg(Q, tx, port);
        if (M.hk && K.H[M.hk].drag) { var hb = M.hb(port); h += '<rect data-r="1" x="' + hb[0] + '" y="' + hb[1] + '" width="' + hb[2] + '" height="' + hb[3] + '" fill="transparent"/>'; }
        return h;
      }
      function draw(dt) {
        BLU.style.cssText = "width:" + Q.bw + "px;height:" + Q.bh + "px";
        VS.forEach(function (v, i) {
          var s = Q["s" + i], op = Q["o" + i]; v.w.style.visibility = op < .01 ? "hidden" : ""; if (op < .01) return;
          v.w.style.transform = "translate(" + (Q["x" + i] - 921 * s) + "px," + (Q["y" + i] - 655 * s) + "px) scale(" + s + ")"; v.w.style.opacity = op; v.bu.style.opacity = Q["b" + i];
          var t = M.liq[i]; if (typeof t === "function") t = t(M.V); if (v.a > .004 && t[1] < .35) t = ["#7F9BEA", t[1] + .5 * v.a]; var k = t.join(); if (v.k !== k) { v.k = k; v.l.style.background = t[0]; v.l.style.opacity = t[1]; }
          var p = M.ppt[i]; if (typeof p === "function") p = p(M.V); var ta = p ? p[1] : 0; v.a += (ta - v.a) * (still ? 1 : 1 - Math.exp(-dt * 2.2)); if (Math.abs(ta - v.a) < .004) v.a = ta; if (p) v.pc0 = p[0]; k = v.a.toFixed(3) + v.pc0; if (v.kp !== k) { v.kp = k; var z = 5 + v.a * 23; v.p.style.background = v.a > .004 ? "linear-gradient(to top," + v.pc0 + " " + z + "%," + v.pc0 + "a6 " + (z + 2) + "%," + v.pc0 + "16 60%)" : "none"; }
          wet(v, i, dt);
        });
        var g = JSON.stringify(Q) + M.V + L; if (g !== sig || force) { sig = g; force = false; SB.innerHTML = under(); SV.innerHTML = over(); }
        lens(dt); if (M.hk) { LN._on = true; lc.setTransform(LK, 0, 0, LK, 0, 0); K.HD(lc, M, dt, port, still, RM); }
      }
      function frame(now) {
        if (dead) return; raf = requestAnimationFrame(frame); var dt = Math.min(.05, (now - lt) / 1000 || 0), e = 1 - Math.exp(-dt * 4); lt = now;
        for (var k in T) Q[k] = Math.abs(T[k] - Q[k]) < .001 ? T[k] : Q[k] + (T[k] - Q[k]) * e;
        var d = M.Vt - M.V; M.V = Math.abs(d) < 1e-6 ? M.Vt : M.V + (d < 0 ? -1 : 1) * Math.min(Math.abs(d), M.vs * dt);
        if (M.drip && !RM) VS.forEach(function (v, i) { if (Q["b" + i] > .5 && Q["o" + i] > .5) { v.nd -= dt; if (v.nd <= 0) { drop(i, M.ondrop && (function () { M.ondrop(i); })); v.nd = M.drip; } } });
        if (api.tick) api.tick(M, dt); draw(dt);
      }
      SV.addEventListener("pointerdown", function (e) { var g = e.target.closest("[data-g]"); if (g && o.go) { e.preventDefault(); o.go(+g.getAttribute("data-g")); } if (e.target.closest("[data-r]")) { var px = e.clientX, py = e.clientY, mv = function (v) { M.hyt += (v.clientX - px) * .011; M.hpt = cl(M.hpt - (v.clientY - py) * .008, -1.1, 1.1); px = v.clientX; py = v.clientY; }, up = function () { removeEventListener("pointermove", mv); removeEventListener("pointerup", up); removeEventListener("pointercancel", up); }; addEventListener("pointermove", mv); addEventListener("pointerup", up); addEventListener("pointercancel", up); } });
      if (D.pre) D.pre(); reset(); var api = { M: M, size: size, go: go, drop: drop, redraw: function () { force = true; goal(); }, tick: null, start: function () { if (!raf) raf = requestAnimationFrame(frame); }, once: function () { snap(); draw(0); }, stop: function () { dead = true; cancelAnimationFrame(raf); } };
      return api;
    };
  }

  /* ================= слайд бөлшектері ================= */
  function key(t, h, s, k) { return '<div class="tp-key ' + (k || "") + '"' + (s ? ' data-s="' + s + '"' : "") + "><b>" + t + "</b><p>" + h + "</p></div>"; }
  function keys(a) { return (a || []).map(function (k) { return key(k[0], k[1], k[2]); }).join(""); }
  function fl(col, o, p) { return '<span class="lx-fl" aria-hidden="true"><i style="background:' + col + ";opacity:" + o + '"></i>' + (p ? '<i style="background:linear-gradient(to top,' + p + " 17%," + p + '55 21%,transparent 60%)"></i>' : "") + '<img src="' + P.flask + '" alt=""></span>'; }
  function press(r, sel, b) { each(r.querySelectorAll(sel), function (x) { x.setAttribute("aria-pressed", String(x === b)); }); }
  function nx(a, i) { return i; }
  function im(k, a) { return '<img src="' + (P[k] || k) + '" alt="' + (a || "") + '">'; }
  function rng(o, bt) { return '<div class="cd tp-rg np">' + (bt ? '<button type="button" class="pr" data-play="1">Ойнату</button>' : o.l ? "<b>" + o.l + "</b>" : "") + '<input type="range" min="' + o.min + '" max="' + o.max + '" step="' + o.step + '" value="' + o.v + '" style="--p:' + (o.v - o.min) / (o.max - o.min) * 100 + '%" aria-label="' + (o.l || "Мәні") + '"><output>' + o.f(o.v) + "</output></div>"; }
  function rngOn(r, o, f) { var e = q(r, ".tp-rg input"); function put(v) { e.style.setProperty("--p", (v - o.min) / (o.max - o.min) * 100 + "%"); q(r, ".tp-rg output").innerHTML = o.f(v); } e.addEventListener("input", function () { put(+e.value); f(+e.value); }); return { e: e, put: function (v) { e.value = v; put(v); } }; }
  var OUT = ["Түсіндім", "Жартылай", "Қайта түсіндіріңіз"];

  var K = window.CHB_TS = {
    WHO: WHO, uni: uni, turn: turn, BL: BL, OR: OR, CY: CY, PK: PK, IN: IN, MU: MU, CLEAR: CLEAR, P: P, c: c, lg: lg, cl: cl, q: q, each: each, mix: mix, fr: fr, ex: ex, sup: sup, key: key, fl: fl, press: press, im: im, rng: rng, rngOn: rngOn, nb: nb,
    /* мұқаба: o = {chips, after, watch, fs, liq, plume, ppt, two:[аттары], model} */
    cover: function (t, s, o) {
      return { _k: "cover", nm: "Басы", t: t, s: s, c: "cov " + (o.fs || ""), min: o.min || 3, n: 1, ph: 640, note: o.note || [],
        sc: function (st, p) { return o.two ? p ? { o0: 1, b0: 1, d0: 1, x0: 200, y0: 600, s0: .78, o1: 1, b1: 1, d1: 1, x1: 560, y1: 600, s1: .78 } : { bw: 720, o0: 1, b0: 1, d0: 1, x0: 940, y0: 716, s0: 1.04, o1: 1, b1: 1, d1: 1, x1: 1364, y1: 716, s1: 1.04 } : p ? { o0: 1, b0: 1, d0: 1, x0: 380, y0: 610, s0: .95 } : { bw: 720, o0: 1, b0: 1, d0: 1, x0: 1160, y0: 716, s0: 1.22 }; },
        model: function (st, M, f) { M.liq = [o.liq || CLEAR, o.liq2 || o.liq || CLEAR]; M.plume = [o.plume || "224,36,132", o.plume2 || o.plume || "224,36,132"]; if (o.two) M.nm = o.two; if (st) M.drip = 2.2; if (st && o.ppt) M.ppt = [o.ppt, null]; if (st && o.gas) M.gas = [1, 0]; if (o.model) o.model(st, M, f); },
        p: function () { return '<ul class="tp-ch">' + o.chips.map(function (x) { return "<li>" + x + "</li>"; }).join("") + '</ul><div class="tp-2">' + key("Сабақтан кейін", o.after) + key("Байқаңыз", o.watch, 1) + "</div>"; }, html: function () { return ""; } };
    },
    plan: function (Q, end, note) {
      return { _k: "plan", nm: "Жоспар", t: "Бүгін не өтеміз?", s: "Сұрақты басса, сол бөлім ашылады.", min: 2, note: note || ["Сұрақтарды оқып, қайсысының жауабын қазір білетінін сұраңыз.", "Сабақ соңында осы слайдқа оралып, әр сұраққа бір сөйлеммен жауап бергізіңіз."],
        p: function () { return key("Басты сұрақ", end); },
        html: function () { return '<div class="ts-pl">' + Q.map(function (x, i) { return '<button type="button" data-go="' + x[1] + '"><i class="no">' + (i + 1) + "</i><b>" + x[0] + '</b><span class="pl">' + x[2] + " мин</span></button>"; }).join("") + "</div>"; },
        init: function (r, x) { r.addEventListener("click", function (e) { var b = e.target.closest("[data-go]"); if (b) x.go(+b.getAttribute("data-go") - 1); }); } };
    },
    /* A = [[фото, аты, елі мен жылдары, не істеді, белгі, белгі мәтіні]] */
    people: function (t, s, A, ks, src, note, min) {
      return { nm: "Ғалымдар", t: t, s: s, min: min || 4, note: note, p: function () { return '<p class="tp-sm ts-src">Фото: ' + src + "</p>" + keys(ks); },
        html: function () { return '<div class="gr tp-wr ts-pe' + (A.length === 2 ? " two" : "") + '" style="grid-template-columns:repeat(' + (A.length === 2 ? 1 : A.length) + ',1fr)">' + A.map(function (a) { return '<div class="cd"><div class="ph">' + (a[0].charAt(0) === "<" ? a[0] : im(a[0], a[1])) + "</div><h3>" + a[1] + '</h3><p class="mut">' + a[2] + "</p><p>" + a[3] + '</p><span class="pl"><small>' + a[4] + "</small>" + a[5] + "</span></div>"; }).join("") + "</div>"; } };
    },
    /* A = [[сурет, тақырып, мәтін, белгі]] */
    cards: function (nm, t, s, A, ks, note, min) { return { nm: nm, t: t, s: s, min: min || 4, note: note, p: function () { return keys(ks); }, html: function () { return '<div class="gr g22">' + A.map(function (a) { return '<div class="cd tp-pc"><div class="ph">' + im(a[0], a[1]) + "</div><div><h3>" + a[1] + "</h3><p>" + a[2] + '</p><span class="pl">' + a[3] + "</span></div></div>"; }).join("") + "</div>"; } }; },
    /* сахна ортада, оң жақта адыммен ашылатын үш карта; o.model міндетті */
    map: function (nm, t, s, A, ks, o) { return Object.assign({ nm: nm, t: t, s: s, min: 4, ph: 640, p: function () { return keys(ks); }, sc: function (st, p) { return p ? { o0: 1, x0: 150, y0: 600, s0: .62, lx: 500, ly: 280, lr: 240 } : { o0: 1, x0: 640, y0: 700, s0: .56, lx: 906, ly: 330, lr: 244 }; }, html: function () { return '<ol class="co tp-map">' + A.map(function (a, i) { return '<li class="cd" data-s="' + (i + 1) + '"><span class="mut">' + a[0] + "</span><b>" + a[1] + "</b>" + (a[2] ? "<span>" + a[2] + "</span>" : "") + "</li>"; }).join("") + "</ol>"; } }, o); },
    /* бөлшек линзасы + жүгірткі: o = {eq, lg:[[түр,мәтін]], r:жүгірткі, n(v), ct(v):[[сан,атау]], ms(v):[тақырып,мәтін], g(v)?, liq(v)?, ppt(v)?, vs} */
    lens: function (nm, t, s, o) {
      function low(v) { return o.ct(v).map(function (a, i) { return '<div class="cd' + (i === 3 ? " bl" : "") + '"><b>' + a[0] + "</b><span>" + a[1] + "</span></div>"; }).join(""); }
      return { nm: nm, t: t, s: s, ns: 1, min: o.min || 6, ph: o.g ? 1010 : 640, note: o.note, sst: 0,
        sc: function (st, p) { return p ? { o0: 1, b0: o.bu === 0 ? 0 : 1, x0: 130, y0: 560, s0: .56, lx: 505, ly: 290, lr: o.hero ? 0 : 235, go: o.g ? 1 : 0, gx: 96, gy: 680, gw: 600, gh: 240 } : o.g ? { o0: 1, b0: o.bu === 0 ? 0 : 1, x0: 624, y0: 640, s0: .62, lx: 958, ly: 338, lr: 278, go: 1, gx: 1330, gy: 84, gw: 200, gh: 440 } : { o0: 1, b0: o.bu === 0 ? 0 : 1, x0: 720, y0: 640, s0: .8, lx: 1212, ly: 334, lr: o.hero ? 0 : 290 }; },
        model: function (st, M, f) { if (!f) return; M.V = M.Vt = o.r.v; this.ap(M, o.r.v); },
        ap: function (M, v) { if (o.hero) { K.hero(M, o.hero, "live", function (p) { return p ? [270, 20, 470, 540] : [900, 30, 660, 610]; }, 0, 1); M.hv = o.hv(v); } else M.n = o.n(v); if (o.g) M.g = o.g(v); if (o.liq) M.liq = [o.liq(v), CLEAR]; if (o.ppt) M.ppt = [o.ppt(v), null]; if (o.gas) M.gas = [o.gas(v), 0]; if (o.tint) M.tint = o.tint(v); if (o.x) o.x(v, M); if (o.plume) M.plume = [o.plume, o.plume]; },
        smodel: function (M) { var v = o.sv == null ? o.r.v : o.sv; M.V = M.Vt = v; this.ap(M, v); },
        p: function () { var m = o.ms(o.r.v); return '<div class="tp-eq">' + o.eq + '</div><ul class="tp-lg">' + o.lg.map(function (a) { var k = o.K[a[0]]; return '<li><i style="background:' + k[1] + ";color:" + k[2] + '">' + k[0] + "</i>" + a[1] + "</li>"; }).join("") + '</ul><div class="tp-key"><b class="tp-n1">' + m[0] + '</b><p class="tp-n2">' + m[1] + "</p></div>"; },
        html: function () { return '<div class="tp-low"><div class="tp-4" style="grid-template-columns:repeat(' + o.ct(o.r.v).length + ',1fr)">' + low(o.r.v) + "</div>" + rng(o.r, 1) + "</div>"; },
        put: function (r, v) { q(r, ".tp-4").innerHTML = nb(low(v)); var m = o.ms(v); q(r, ".tp-n1").innerHTML = m[0]; q(r, ".tp-n2").innerHTML = nb("<span>" + m[1] + "</span>"); },
        init: function (r, x) { var M = x.sc.M, me = this, b = q(r, "[data-play]"), on = 0, last = null, R = rngOn(r, o.r, function (v) { on = 0; b.textContent = "Ойнату"; M.V = M.Vt = v; }); b.onclick = function () { on = on ? 0 : 1; b.textContent = on ? "Тоқтату" : "Ойнату"; if (on) { if (M.V > o.r.max - o.r.step) M.V = o.r.min; M.Vt = o.r.max; M.vs = (o.r.max - o.r.min) / (o.dur || 10); if (o.bu !== 0) M.drip = .5; } else { M.Vt = M.V; M.drip = 0; } }; x.sc.tick = function () { var v = Math.round(M.V / o.r.step) * o.r.step; if (on && M.V >= o.r.max) { on = 0; M.drip = 0; b.textContent = "Ойнату"; } if (v !== last) { last = v; if (on) R.put(v); me.put(r, v); me.ap(M, v); M.touch(); } }; return function () { x.sc.tick = null; M.drip = 0; }; },
        still: function (r) { var v = o.sv == null ? o.r.v : o.sv; q(r, ".tp-rg input").setAttribute("value", v); q(r, ".tp-rg input").style.setProperty("--p", (v - o.r.min) / (o.r.max - o.r.min) * 100 + "%"); q(r, ".tp-rg output").innerHTML = o.r.f(v); this.put(r, v); } };
    },
    /* график + жүгірткі: o = {g(v), r, out(v) → html (оң жақ карта), ks, note, seg:[аттары]} */
    graph: function (nm, t, s, o) {
      var k0 = 0; return { nm: nm, t: t, s: s, ns: 1, min: o.min || 5, ph: 620, note: o.note,
        sc: function (st, p) { return p ? { go: 1, gx: 96, gy: 80, gw: 610, gh: 430 } : { go: 1, gx: 600, gy: 84, gw: 496, gh: 590 }; },
        model: function (st, M, f) { if (!f) return; k0 = 0; M.V = M.Vt = o.r.v; M.g = o.g(o.r.v, 0); },
        p: function () { return keys(o.ks) + (o.seg ? '<div class="tp-seg np">' + o.seg.map(function (x, i) { return '<button type="button" data-k="' + i + '" aria-pressed="' + !i + '">' + x + "</button>"; }).join("") + "</div>" : ""); },
        html: function () { return '<div class="tp-ind ts-out" aria-live="polite">' + o.out(o.r.v, 0) + '</div><div class="ts-rg">' + rng(o.r) + "</div>"; },
        init: function (r, x) { var M = x.sc.M, v = o.r.v; function put() { M.V = M.Vt = v; M.g = o.g(v, k0); q(r, ".ts-out").innerHTML = nb(o.out(v, k0)); M.touch(); } rngOn(r, o.r, function (z) { v = z; put(); }); r.addEventListener("click", function (e) { var b = e.target.closest("[data-k]"); if (b) { k0 = +b.getAttribute("data-k"); press(r, "[data-k]", b); put(); } }); } };
    },
    /* таңдау: A = [{n, s, c (белгі түсі), liq, ppt, gas, h, p, eq, val}], ортада үлкен колба, оң жақта тізім мен нәтиже */
    pick: function (nm, t, s, A, ks, o) {
      o = o || {}; function res(a) { return '<b class="vd ' + (a.v ? "v" + a.v : "v0") + '">' + a.h + "</b>" + (a.eq ? '<p class="ts-eq">' + a.eq + "</p>" : "") + "<p>" + a.p + "</p>"; }
      return { nm: nm, t: t, s: s, ns: 1, min: o.min || 6, ph: 560, note: o.note,
        sc: function (st, p) { return o.hero ? {} : p ? { o0: 1, d0: 1, x0: 380, y0: 545, s0: .86, b0: 0 } : { o0: 1, d0: 1, x0: 826, y0: 800, s0: 1.2, b0: 1 }; },
        set: function (M, i) { var a = A[i]; if (o.hero) { K.hero(M, o.hero, "live", function (p) { return p ? [90, 10, 580, 540] : [540, 60, 530, 780]; }, !M.hk || o.hero === "proton", 1); if (o.hero === "proton") M.hs = {}; M.hsel = i; return; } M.liq = [a.liq || CLEAR, CLEAR]; M.ppt = [a.ppt || null, null]; M.gas = [a.gas || 0, 0]; M.nm = [a.nm || "", ""]; M.val = [a.val || "", ""]; },
        model: function (st, M, f) { if (f) this.set(M, o.i || 0); },
        p: function () { return keys(ks); },
        html: function () { return '<div class="tp-ind ts-pk' + (o.hero ? " hr" : "") + '"><div class="tp-il">' + A.map(function (a, i) { return '<button type="button" data-i="' + i + '" aria-pressed="' + (i === (o.i || 0)) + '"><i style="background:' + (a.c || BL) + '"></i><span>' + a.n + "</span><small>" + (a.s || "") + "</small></button>"; }).join("") + '</div><div class="cd ts-re" aria-live="polite"><div>' + res(A[o.i || 0]) + "</div></div></div>"; },
        init: function (r, x) { var me = this, M = x.sc.M; r.addEventListener("click", function (e) { var b = e.target.closest("[data-i]"); if (!b) return; var i = +b.getAttribute("data-i"); press(r, "[data-i]", b); q(r, ".ts-re").innerHTML = nb("<div>" + res(A[i]) + "</div>"); if (o.hero) return me.set(M, i); x.sc.drop(0, function () { if (r.isConnected && b.getAttribute("aria-pressed") === "true") { me.set(M, i); M.touch(); } }); }); } };
    },
    /* адымдар: dl = [[сан, түсінік]], R = [[белгі, мәтін]], o = {img, em, foot:[тақырып,мәтін], ks} */
    steps: function (nm, t, s, dl, R, o) {
      o = o || {}; return { nm: nm, t: t, s: s, min: o.min || 5, note: o.note,
        p: function () { return (dl ? '<dl class="tp-dl">' + dl.map(function (a) { return "<dt>" + a[0] + "</dt><dd>" + a[1] + "</dd>"; }).join("") + "</dl>" : "") + keys(o.ks); },
        html: function () { var l = '<ol class="co">' + R.map(function (a, i) { return '<li class="cd stp" data-s="' + (i + 1) + '"><i>' + (i + 1) + '</i><div class="' + (a[2] ? "ts-2" : "") + '"><div><span class="mut">' + a[0] + '</span><p class="ts-fo">' + a[1] + "</p></div>" + (a[2] ? '<p class="mut">' + a[2] + "</p>" : "") + "</div></li>"; }).join("") + "</ol>"; return o.img || o.pic ? '<div class="tp-vi"><div class="cd tp-vp' + (o.cov ? " ts-cv" : "") + '"><div class="ph">' + (o.pic || im(o.img, "")) + "</div>" + (o.foot ? '<div class="tp-ok y" data-s="' + R.length + '"><b>' + o.foot[0] + "</b><span>" + o.foot[1] + "</span></div>" : "") + "</div>" + l + "</div>" : '<div class="tp-vi ts-w">' + l + "</div>"; } };
    },
    /* формула сурет арқылы: top — html/svg, F = [[белгі, html, түр]] */
    formula: function (nm, t, s, top, F, ks, o) { return Object.assign({ nm: nm, t: t, s: s, min: 5, p: function () { return keys(ks); }, html: function () { return '<div class="tp-fo"><div class="cd tp-ar">' + top + '</div><ol class="tp-f3">' + F.map(function (a, i) { return '<li class="cd ' + ["", "nv", "bl"][i] + '" data-s="' + (i + 1) + '"><span class="mut">' + a[0] + "</span>" + a[1] + "</li>"; }).join("") + "</ol></div>"; } }, o); },
    /* бөлімдер: G = [{n, h, it:[[тақырып, мәтін, белгі, түс]]}] — сол жақта батырмалар, оң жақта карталар */
    tabs: function (nm, t, s, G, ks, o) {
      o = o || {}; function g(a) { return a.it.map(function (x) { return '<div class="cd ts-tc">' + (x[3] ? '<i class="sw" style="background:' + x[3] + '"></i>' : "") + "<div><h3>" + x[0] + "</h3><p>" + x[1] + "</p>" + (x[2] ? '<span class="pl">' + x[2] + "</span>" : "") + "</div></div>"; }).join(""); }
      return { nm: nm, t: t, s: s, min: o.min || 5, note: o.note, p: function () { return '<div class="ts-tl np' + (G.length > 4 ? " c2" : "") + '">' + G.map(function (a, i) { return '<button type="button" data-t="' + i + '" aria-pressed="' + !i + '">' + a.n + "</button>"; }).join("") + "</div>" + '<div class="tp-key"><b class="ts-h1">' + G[0].h[0] + '</b><p class="ts-h2">' + G[0].h[1] + "</p></div>" + keys(ks); }, html: function () { return '<div class="gr g22 ts-tg" aria-live="polite">' + g(G[0]) + "</div>"; },
        init: function (r) { r.addEventListener("click", function (e) { var b = e.target.closest("[data-t]"); if (!b) return; var a = G[+b.getAttribute("data-t")]; press(r, "[data-t]", b); q(r, ".ts-tg").innerHTML = nb("<!---->" + g(a)); q(r, ".ts-h1").innerHTML = a.h[0]; q(r, ".ts-h2").innerHTML = nb("<span>" + a.h[1] + "</span>"); }); } };
    },
    /* формула карталары 2 × 2: A = [[белгі, формула, мысал]] */
    fcards: function (nm, t, s, A, ks, o) { return Object.assign({ nm: nm, t: t, s: s, min: 5, p: function () { return keys(ks); }, html: function () { return '<ol class="gr g22 ts-fc">' + A.map(function (a, i) { return '<li class="cd ' + (a[3] || "") + '" data-s="' + (i + 1) + '"><span class="mut">' + a[0] + "</span><b>" + a[1] + "</b><p>" + a[2] + "</p></li>"; }).join("") + "</ol>"; } }, o); },
    /* қатар тұрған бағандар: A = [[тақырып, [жолдар], түр]] */
    vs: function (nm, t, s, A, ks, o) { return Object.assign({ nm: nm, t: t, s: s, min: 4, p: function () { return keys(ks); }, html: function () { return '<div class="gr ts-vs" style="grid-template-columns:repeat(' + A.length + ',1fr)">' + A.map(function (a, i) { return '<div class="cd ' + (a[2] || "") + '" data-s="' + (i + 1) + '"><h3>' + a[0] + "</h3><ul>" + a[1].map(function (x) { return "<li>" + x + "</li>"; }).join("") + "</ul></div>"; }).join("") + "</div>"; } }, o); },
    raw: function (nm, t, s, o) { return Object.assign({ nm: nm, t: t, s: s, min: 5, p: function () { return keys(o.ks); } }, o); },
    /* A = [[белгі, есеп, шешуі, жауабы]] */
    practice: function (A, ks, note) { return { nm: "Жаттығу", t: "Өз бетінше шығарыңыз", s: "Шешуін ашпай тұрып, дәптерге есептеңіз.", min: 6, note: note || ["Әр есепке екі минут беріп, шешуін тақтада студент түсіндірсін.", "Содан кейін «Шешуі» батырмасын басыңыз."], p: function () { return keys(ks || [["Уақыт", "Бір есепке екі минут."]]); }, html: function () { return '<ol class="co tp-ex">' + A.map(function (a, i) { return '<li class="cd"><i class="no">' + (i + 1) + "</i><div><p>" + a[1] + '</p><span class="pl">' + a[0] + '</span></div><div class="an"><button type="button" class="np" aria-expanded="false">Шешуі</button><div class="lt-a" hidden><span>' + a[2] + "</span><b>" + a[3] + "</b></div></div></li>"; }).join("") + "</ol>"; }, init: ans, still: ansS }; },
    quiz: function (A, note) { return { nm: "Сұрақтар", t: "Өзіңізді тексеріңіз", s: "Алдымен ойланыңыз, содан кейін жауабын ашыңыз.", min: 4, note: note || ["Әр сұраққа 30–40 секунд беріңіз, алдымен қол көтертіп дауыс алыңыз.", "Содан кейін ғана «Жауабы» батырмасын басыңыз."], p: function () { return key("Тәртібі", "Жауабыңызды көршіңізге түсіндіріп көріңіз. Түсіндіре алсаңыз, тақырыпты меңгердіңіз."); }, html: function () { return '<ol class="gr g22 tp-q">' + A.map(function (a, i) { return '<li class="cd"><i class="no">' + (i + 1) + "</i><p>" + a[0] + '</p><button type="button" class="np" aria-expanded="false">Жауабы</button><div class="lt-a" hidden>' + a[1] + "</div></li>"; }).join("") + "</ol>"; }, init: ans, still: ansS }; },
    end: function (A, o) {
      return { _k: "end", nm: "Қорытынды", t: "Есте не қалуы керек", s: "Төрт ойды өз сөзіңізбен қайталап көріңіз.", min: 3, ph: 520, note: ["Төрт ойды қайталап шығыңыз.", "Қол көтертіп, санын белгілеңіз. «Қайта түсіндіріңіз» көп болса, келесі сабақты осы жерден бастаңыз."].concat(o.src ? ["Дереккөздер: " + o.src] : []),
        sc: function (s, p) { return p ? { o0: 1, b0: 1, d0: 1, x0: 380, y0: 505, s0: .82 } : { o0: 1, b0: 1, d0: 1, x0: 748, y0: 716, s0: 1.06 }; }, model: function (s, M) { M.liq = [o.liq || CLEAR, CLEAR]; M.ppt = [o.ppt || null, null]; M.gas = [o.gas || 0, 0]; },
        p: function () { return '<p class="tp-vq">Бүгінгі сабақ қалай болды?</p><div class="lt-fb">' + OUT.map(function (x) { return '<button type="button" data-o="1"><i></i><span>' + x + "</span><b>0</b></button>"; }).join("") + '</div><div class="tp-row np"><a class="lb" href="#' + o.pg + '">Тақырыпты оқу</a></div>'; },
        html: function () { return '<ol class="co tp-end">' + A.map(function (a, i) { return '<li class="cd stp"><i>' + (i + 1) + "</i><div><h3>" + a[0] + "</h3><p>" + a[1] + "</p></div></li>"; }).join("") + "</ol>"; },
        init: function (r) { r.addEventListener("click", function (e) { var b = e.target.closest("[data-o]"); if (!b) return; var k = q(b, "b"), A = r.querySelectorAll("[data-o]"), n = 0; k.textContent = +k.textContent + 1; each(A, function (x) { n += +q(x, "b").textContent; }); each(A, function (x) { q(x, "i").style.width = +q(x, "b").textContent / n * 100 + "%"; }); }); } };
    },
    /* d = {wk, t, sl, mc(u), kinds, rx, force} */
    add: function (d) { var id = "w" + d.wk; if (d.hero) K.dress(d); d.sl.forEach(function (s) { s.t = nb(">" + s.t + "<").slice(1, -1); s.s = nb(">" + s.s + "<").slice(1, -1); ["p", "html"].forEach(function (k) { var f = s[k]; s[k] = function () { return f ? nb(f.call(s)) : ""; }; }); }); CHB_LECT.add({ id: id, t: d.t, page: id, back: "#" + id, sl: d.sl, scene: Scene(d) }); }
  };
  function ans(r, x) { r.addEventListener("click", function (e) { var b = e.target.closest("[aria-expanded]"); if (!b) return; b.nextElementSibling.hidden = false; b.setAttribute("aria-expanded", "true"); x.fit(); }); }
  function ansS(r) { each(r.querySelectorAll(".lt-a"), function (a) { a.hidden = false; a.previousElementSibling.setAttribute("aria-expanded", "true"); }); }

  var st = document.createElement("style"); st.id = "lects-css"; st.textContent = `
.ts-nw{white-space:nowrap}.ts-f{display:inline-flex;flex-direction:column;text-align:center;vertical-align:middle;line-height:1.2;margin:0 .18em;white-space:nowrap}.ts-f i{font-style:normal;padding:.08em .3em}.ts-f i+i{border-top:.09em solid currentColor}
.tp-fl>i{transition:background-color .7s,opacity .7s}.tp-fl>.ts-pp{opacity:.96}
:root body .lc-s.lc-s.cov.f2 h2{font-size:84px!important;line-height:1.02!important}:root body .lc-s.lc-s.cov.f3 h2{font-size:64px!important;line-height:1.08!important}
.ts-pl{display:grid;grid-template-columns:1fr 1fr;grid-auto-rows:minmax(0,1fr);gap:18px;height:100%}.lc-s .ts-pl button{display:grid;grid-template-columns:50px 1fr;grid-template-rows:1fr auto;gap:10px 20px;align-items:center;justify-items:start;text-align:left;padding:26px 28px;border-radius:22px;border-width:1.5px}.ts-pl b{font-size:32px;line-height:1.22}.ts-pl .pl{grid-column:2;font-size:20px;padding:5px 16px}
.lc-s .ts-pe .cd{row-gap:6px}.ts-pe .ph{overflow:hidden}.lc-s .ts-pe .ph img{width:100%;height:100%;object-fit:cover;object-position:50% 18%}.lc-s .ts-pe .pl{min-height:0}.lc-s .ts-src{font-size:17px!important;line-height:1.35!important;margin:20px 0 0!important}.lc-s .ts-src+.tp-key{margin-top:auto!important}
.lc-s .tp-map b{font-size:29px}.tp-map li>span:last-child:not(.mut){font-size:22px;line-height:1.35}
.ts-out{bottom:104px!important}.ts-out>.cd{flex:1;display:flex;flex-direction:column;justify-content:center;gap:8px;min-height:0}.ts-out>.cd>b:not(.mut){font-size:42px;line-height:1.1;color:var(--pa);font-variant-numeric:tabular-nums}.ts-out>.nv>b.ts-w1,.ts-out>.nv>b{color:#fff!important}.ts-out p{font-size:24px;line-height:1.36}.ts-rg{position:absolute;left:0;right:0;bottom:0}.ts-rg .tp-rg>b{white-space:nowrap}.ts-rg output{width:auto;min-width:124px;white-space:nowrap}
.ts-pk{width:470px!important}.ts-re{flex:1;min-height:0;display:flex;align-items:center}.ts-re p{font-size:28px;line-height:1.38}.lc-s .ts-re .vd{font-size:31px}.ts-re .ts-eq{font:700 28px/1.4 var(--gf);margin:10px 0 14px;color:var(--pa)}.lc-s .ts-pk .tp-il button{min-height:56px}.ts-pk .tp-il small{text-align:right;white-space:nowrap}
.ts-w{grid-template-columns:1fr!important}.ts-fo{font-size:31px!important;line-height:1.3!important}.tp-vi:not(.ts-w) .ts-fo{font-size:28px!important}.ts-2{display:grid;grid-template-columns:1.25fr 1fr;gap:30px;align-items:center}.ts-2>.mut{font-size:23px;line-height:1.35;padding-left:26px;border-left:1.5px solid var(--line)}
.lc-s .tp-f3 b{white-space:normal;line-height:1.25}.tp-f3 .xl{white-space:nowrap!important}.tp-ar svg{display:block}
.tp-lg i{overflow:hidden}.tp-vp .lx-fl{width:210px}.lc-s .ts-cv{padding:0;overflow:hidden}.lc-s .ts-cv .ph{min-height:0;overflow:hidden}.lc-s .ts-cv .ph img{width:100%;height:100%;max-height:none;object-fit:cover}.ts-cv .tp-ok{margin:16px}.lc-s .tp-vp .ph .lx-fl img{max-width:none;max-height:none}
.lc-s sub,.lc-s sup{line-height:0}
.lc-s .ts-pe.two .cd{display:grid!important;grid-row:auto!important;grid-template-columns:270px 1fr;grid-template-rows:1fr auto auto auto auto 1fr;gap:7px 34px;padding:18px}.ts-pe.two .ph{grid-row:1/-1;height:100%;min-height:0}.lc-s .ts-pe.two h3{grid-row:2;font-size:36px}.ts-pe.two .mut{grid-row:3}.lc-s .ts-pe.two p{font-size:27px;line-height:1.36}.ts-pe.two .mut+p{grid-row:4}.lc-s .ts-pe.two .pl{grid-row:5;justify-self:start;margin-top:8px}
.lc-s .ts-pe.two{grid-template-rows:repeat(2,minmax(0,1fr))!important;grid-auto-flow:row}.lc-s .ts-pe.two .ph img{position:absolute;inset:0}.lc-s .ts-pe.two .ph{position:relative}.lc-s .ts-tg:not(:has(>:nth-child(3))){grid-template:1fr 1fr/1fr}
.lc-s .tp-4:has(b>i) .cd{gap:10px;padding:10px 14px}.lc-s .tp-4:has(b>i) .cd>span{font-size:21px}
.lc-s :is(.tp-4,.ts-out)>.cd{animation:none!important}.lc-s .tp-rg output{width:auto;min-width:124px;white-space:nowrap}
.ts-tb{display:grid;gap:12px;height:100%;grid-auto-rows:minmax(0,1fr)}
.ts-tl{display:grid;gap:9px;margin-top:20px}.ts-tl.c2{grid-template-columns:1fr 1fr}.lc-s .ts-tl button{min-height:56px;font-size:23px;text-align:left;justify-items:start;padding:6px 20px}.lc-s .ts-tl button[aria-pressed=true]{background:var(--pa);color:#fff;border-color:var(--pa)}.lc-s .ts-tl+.tp-key{margin-top:18px}
.ts-tg{height:100%}.ts-tc{display:flex;gap:22px;align-items:center;padding:24px 28px}.ts-tc .sw{flex:none;width:78px;height:78px;border-radius:50%;border:4px solid #fff;box-shadow:0 0 0 2px #C3D2FF}.lc-s .ts-tc h3{font-size:37px;line-height:1.2}.lc-s .ts-tc p{font-size:27px;line-height:1.35;margin:10px 0 18px}.lc-s .ts-tc .pl{font-size:23px;padding:7px 18px}
.ts-fc{height:100%}.ts-fc .cd{display:flex;flex-direction:column;justify-content:center;gap:14px;padding:24px 30px}.ts-fc b{font-size:33px;line-height:1.3}.ts-fc p{font-size:24px;line-height:1.36}
.ts-vs{height:100%}.ts-vs .cd{padding:28px 26px;display:flex;flex-direction:column;gap:20px}.lc-s .ts-vs h3{font-size:31px;line-height:1.2}.ts-vs ul{flex:1;display:flex;flex-direction:column;justify-content:space-evenly;gap:12px;margin:0;padding:0;list-style:none}.ts-vs li{flex:1;font-size:25px;line-height:1.35;padding-top:14px;border-top:1.5px solid var(--line)}.ts-vs .nv li{border-color:rgba(255,255,255,.25)}
.ts-in{font:700 62px/1 var(--gf);color:var(--pa)}
.port .ts-tl{grid-template-columns:1fr 1fr}.port :is(.ts-tg,.ts-fc,.ts-vs){height:auto;grid-template-columns:1fr!important}
.port .tp-fo div[style*="nowrap"]{font-size:36px!important}.port .lc-s .tp-4:has(b) .cd{flex-direction:column;align-items:flex-start;justify-content:center;gap:4px;padding:12px 16px}.port .lc-s .ts-pe .ph{overflow:hidden;position:relative}.port .lc-s .ts-pe .ph img{position:absolute;inset:0}.port .lc-s .tp-4:has(b>i) .cd i{font-size:28px!important}.port .ts-pl{grid-template-columns:1fr;height:auto}.port .ts-pe{grid-template-columns:1fr!important}.port .lc-s.lc-s .ts-pe .cd{display:grid!important;grid-row:auto!important;grid-template-columns:250px 1fr;grid-template-rows:auto auto auto auto 1fr;gap:4px 24px;padding:18px}.port .lc-s.lc-s .ts-pe .ph{grid-row:1/-1;height:310px}.port .lc-s.lc-s .ts-pe :is(h3,p,.pl){grid-column:2;grid-row:auto}.port .lc-s.lc-s .ts-pe .pl{align-self:end}.port .ts-pe.two{grid-template-rows:none}.port .ts-pe :is(p,.pl){margin-top:8px}.port .ts-pk{width:auto!important}.port .ts-rg{position:static;margin-top:18px}.port .ts-out>.cd{padding:26px}.port .ts-2{grid-template-columns:1fr;gap:10px}.port .ts-2>.mut{padding:0;border:0}.port .tp-ind{flex-direction:column}.port .lc-s .ts-src{font-size:20px!important}:root body .port .lc-s.lc-s.cov:is(.f2,.f3) h2{font-size:66px!important}
`; document.head.appendChild(st);
})();
/* LECTS-END */