/* TBOOK-BEGIN */
/* chembilim · V273: «Оқулық беті» — жалпы химияның 1–9 сабақтары мектеп оқулығы түрінде.
   Әр § : сурет + қасында түсіндірме; суретті оқушы өзі басқарады (қадам, таңдау, жылжытқыш).
   Сұрақтар сабақ ішінде жоқ: соңындағы «Өзіңді тексер →» бұрынғы тест, ойын және тапсырмаларды бөлек ашады.
   crsLesson-ді орайды (gen/l1…l9), басқа сабақтарға тимейді. */
(function boot(n) {
  if (window.CHB_TBK) return;
  if (typeof CRS === "undefined" || !CRS.gen || !CRS.gen.L || typeof crsLesson !== "function" || typeof LX === "undefined" || typeof VIZ === "undefined") { if ((n || 0) < 400) setTimeout(function () { boot((n || 0) + 1); }, 50); return; }
  window.CHB_TBK = 1;
  var RM = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var FONT = "system-ui,sans-serif";
  try { FONT = getComputedStyle(document.body).fontFamily || FONT; } catch (e) {}

  /* ---------- түстер мен сурет құралдары ---------- */
  var TH = {};
  function lum(c) {
    var m;
    if (c && c[0] === "#") { var h = c.slice(1); if (h.length === 3) h = h.replace(/./g, "$&$&"); var v = parseInt(h.slice(0, 6), 16); m = [v >> 16, v >> 8 & 255, v & 255]; }
    else m = (c || "").match(/\d+(\.\d+)?/g);
    if (!m) return 1; return (.299 * m[0] + .587 * m[1] + .114 * m[2]) / 255;
  }
  function theme() {
    var cs = getComputedStyle(document.documentElement);
    function g(k, d) { return (cs.getPropertyValue(k) || "").trim() || d; }
    TH.ink = g("--ink", "#17212b"); TH.ink2 = g("--ink2", "#526170"); TH.line = g("--line", "#dce2e8");
    TH.surf = g("--surface", "#ffffff"); TH.pa = g("--pa", "#0f766e"); TH.dark = lum(TH.surf) < .45;
    TH.glass = TH.dark ? "rgba(200,220,230,.55)" : "rgba(90,110,125,.6)";
    TH.liq = TH.dark ? "rgba(120,170,210,.22)" : "rgba(150,195,230,.32)";
    TH.box = TH.dark ? "rgba(255,255,255,.04)" : "rgba(40,80,110,.04)";
    TH.red = TH.dark ? "#ff7b6b" : "#c0392b"; TH.blue = TH.dark ? "#7fb6ff" : "#2f6f9f";
  }
  theme();
  function shade(h, k) { var c = parseInt(h.slice(1), 16), r = c >> 16, g = c >> 8 & 255, b = c & 255; function f(v) { return Math.max(0, Math.min(255, Math.round(k > 0 ? v + (255 - v) * k : v * (1 + k)))); } return "rgb(" + f(r) + "," + f(g) + "," + f(b) + ")"; }
  function mix(a, b, t) { var A = parseInt(a.slice(1), 16), B = parseInt(b.slice(1), 16); function c(s) { return Math.round(((A >> s) & 255) * (1 - t) + ((B >> s) & 255) * t); } return "rgb(" + c(16) + "," + c(8) + "," + c(0) + ")"; }
  function ease(t) { t = t < 0 ? 0 : t > 1 ? 1 : t; return t * t * (3 - 2 * t); }
  function lerp(a, b, t) { return a + (b - a) * t; }
  function R(i) { var s = Math.sin(i * 127.1 + 311.7) * 43758.5453; return s - Math.floor(s); }
  function T(x, s, X, Y, o) { o = o || {}; x.font = (o.w || "500") + " " + (o.s || 14) + "px " + FONT; x.fillStyle = o.c || TH.ink; x.textAlign = o.a || "center"; x.textBaseline = o.b || "middle"; x.fillText(s, X, Y); }
  function TW(x, s, size, w) { x.font = (w || "500") + " " + (size || 14) + "px " + FONT; return x.measureText(s).width; }
  function rr(x, X, Y, w, h, r) { x.beginPath(); x.moveTo(X + r, Y); x.arcTo(X + w, Y, X + w, Y + h, r); x.arcTo(X + w, Y + h, X, Y + h, r); x.arcTo(X, Y + h, X, Y, r); x.arcTo(X, Y, X + w, Y, r); x.closePath(); }
  var EC = { H: "#eef1f3", C: "#4a4f55", O: "#d8382c", N: "#3b6fd1", Cl: "#3fae4a", Na: "#8e6bd1", Fe: "#8a9097", Cu: "#c4733f", S: "#e2c13b", Ca: "#6f9e5a", Al: "#b8c0c8", K: "#7d5bc4", Mn: "#9b59b6", Zn: "#9aa4ad", Ba: "#56a08f", P: "#e08a2c", Mg: "#9fb56e" };
  function atom(x, X, Y, r, col, lab, a) {
    x.globalAlpha = a == null ? 1 : a;
    x.fillStyle = col; x.strokeStyle = shade(col, -.45); x.lineWidth = Math.max(1.2, r / 9);
    x.beginPath(); x.arc(X, Y, r, 0, 7); x.fill(); x.stroke();
    x.fillStyle = "rgba(255,255,255,.5)"; x.beginPath(); x.ellipse(X - r * .38, Y - r * .4, r * .22, r * .14, -.6, 0, 7); x.fill();
    if (lab) T(x, lab, X, Y + 1, { s: Math.max(9, Math.round(r * (lab.length > 2 ? .62 : .8))), w: "600", c: lum(col) > .6 ? "#1d2a33" : "#fff" });
    x.globalAlpha = 1;
  }
  function el(x, e, X, Y, r, a) { atom(x, X, Y, r, EC[e] || "#999999", e, a); }
  function bond(x, a, b, c, d, k) { x.strokeStyle = TH.dark ? "#9aa6b0" : "#7b8790"; x.lineWidth = 4; var dx = c - a, dy = d - b, L = Math.hypot(dx, dy) || 1, nx = -dy / L * 4, ny = dx / L * 4; if (k === 2) { x.beginPath(); x.moveTo(a + nx, b + ny); x.lineTo(c + nx, d + ny); x.moveTo(a - nx, b - ny); x.lineTo(c - nx, d - ny); x.stroke(); } else { x.beginPath(); x.moveTo(a, b); x.lineTo(c, d); x.stroke(); } }
  function arrow(x, a, b, c, d, col, w) { col = col || TH.ink2; x.strokeStyle = col; x.fillStyle = col; x.lineWidth = w || 2; x.beginPath(); x.moveTo(a, b); x.lineTo(c, d); x.stroke(); var t = Math.atan2(d - b, c - a); x.beginPath(); x.moveTo(c, d); x.lineTo(c - 10 * Math.cos(t - .4), d - 10 * Math.sin(t - .4)); x.lineTo(c - 10 * Math.cos(t + .4), d - 10 * Math.sin(t + .4)); x.closePath(); x.fill(); }
  function water(x, X, Y, a, s, al) { s = s || 1; var d = 15 * s, h = 52.25 * Math.PI / 180; atom(x, X + Math.cos(a - h) * d, Y + Math.sin(a - h) * d, 6.5 * s, EC.H, "", al); atom(x, X + Math.cos(a + h) * d, Y + Math.sin(a + h) * d, 6.5 * s, EC.H, "", al); atom(x, X, Y, 11 * s, EC.O, "", al); }
  function beaker(x, X, Y, w, h, lv, liq, front) {
    var top = Y + h * (1 - lv);
    if (!front) { if (lv > 0) { x.fillStyle = liq || TH.liq; x.beginPath(); x.moveTo(X + 3, top + 4); x.quadraticCurveTo(X + w / 2, top + 8, X + w - 3, top + 4); x.lineTo(X + w - 3, Y + h - 8); x.quadraticCurveTo(X + w - 3, Y + h - 3, X + w - 8, Y + h - 3); x.lineTo(X + 8, Y + h - 3); x.quadraticCurveTo(X + 3, Y + h - 3, X + 3, Y + h - 8); x.closePath(); x.fill(); } return; }
    x.strokeStyle = TH.glass; x.lineWidth = 2.2; x.beginPath(); x.moveTo(X - 5, Y - 3); x.quadraticCurveTo(X, Y - 2, X, Y + 6); x.lineTo(X, Y + h - 10); x.quadraticCurveTo(X, Y + h, X + 10, Y + h); x.lineTo(X + w - 10, Y + h); x.quadraticCurveTo(X + w, Y + h, X + w, Y + h - 10); x.lineTo(X + w, Y + 6); x.quadraticCurveTo(X + w, Y - 2, X + w + 5, Y - 3); x.stroke();
    x.fillStyle = "rgba(255,255,255," + (TH.dark ? .07 : .35) + ")"; x.fillRect(X + 6, Y + 8, 5, h - 26);
  }
  function flame(x, X, Y, s, t) { var f = 1 + .08 * Math.sin(t * 17) + .05 * Math.sin(t * 29); x.fillStyle = "#f39c34"; x.beginPath(); x.moveTo(X - 9 * s, Y); x.quadraticCurveTo(X - 10 * s, Y - 14 * s * f, X, Y - 26 * s * f); x.quadraticCurveTo(X + 10 * s, Y - 14 * s * f, X + 9 * s, Y); x.closePath(); x.fill(); x.fillStyle = "#ffd166"; x.beginPath(); x.moveTo(X - 4 * s, Y); x.quadraticCurveTo(X - 5 * s, Y - 8 * s, X, Y - 15 * s * f); x.quadraticCurveTo(X + 5 * s, Y - 8 * s, X + 4 * s, Y); x.closePath(); x.fill(); }
  function frame(x, X, Y, w, h) { x.fillStyle = TH.box; x.strokeStyle = TH.line; x.lineWidth = 1; rr(x, X, Y, w, h, 8); x.fill(); x.stroke(); }
  function tag(x, s, X, Y, on) { var w = TW(x, s, 13, "600") + 18; x.fillStyle = on ? TH.pa : "transparent"; x.strokeStyle = on ? TH.pa : TH.line; x.lineWidth = 1; rr(x, X - w / 2, Y - 12, w, 24, 12); x.fill(); x.stroke(); T(x, s, X, Y + 1, { s: 13, w: "600", c: on ? "#fff" : TH.ink2 }); }
  var SUP = { "0": "⁰", "1": "¹", "2": "²", "3": "³", "4": "⁴", "5": "⁵", "6": "⁶", "7": "⁷", "8": "⁸", "9": "⁹", "-": "⁻" };
  function sci(v) { if (!v) return "0"; var e = Math.floor(Math.log10(v)), m = v / Math.pow(10, e); m = Math.round(m * 1000) / 1000; return String(m).replace(".", ",") + "·10" + String(e).split("").map(function (c) { return SUP[c]; }).join(""); }
  function num(v, d) { var s = (Math.round(v * Math.pow(10, d || 0)) / Math.pow(10, d || 0)).toFixed(d || 0); return s.replace(".", ","); }

  /* ---------- сурет қозғалтқышы ---------- */
  var FIGS = [], running = false, last = 0;
  function loop(now) {
    var dt = Math.min((now - last) / 1000, .05); last = now;
    FIGS = FIGS.filter(function (S) { return S.c.isConnected; });
    var any = FIGS.some(function (S) { return S.vis; });
    if (any) theme();
    FIGS.forEach(function (S) { if (S.vis) S.frame(dt); });
    if (FIGS.length) requestAnimationFrame(loop); else running = false;
  }
  function start() { if (!running) { running = true; last = performance.now(); requestAnimationFrame(loop); } }
  function ctlH(F) {
    var c = F.ctl || { t: "none" };
    if (c.t === "steps") return '<div class="tbk-ctl"><button type="button" data-a="prev" aria-label="Алдыңғы қадам">◀</button><button type="button" data-a="play" class="tbk-pl">Ойнату</button><button type="button" data-a="next" aria-label="Келесі қадам">▶</button><span class="tbk-dots">' + c.caps.map(function () { return "<i></i>"; }).join("") + "</span></div>";
    if (c.t === "opts") return '<div class="tbk-ctl" role="group" aria-label="' + (c.lab || "Таңдау") + '">' + (c.lab ? '<span class="tbk-lb">' + c.lab + ":</span>" : "") + c.o.map(function (o, i) { return '<button type="button" data-o="' + i + '" aria-pressed="false">' + o + "</button>"; }).join("") + "</div>";
    if (c.t === "range") return '<label class="tbk-ctl tbk-rg"><span class="tbk-lb">' + c.lab + '</span><input type="range" min="' + c.min + '" max="' + c.max + '" step="' + c.step + '" value="' + c.val + '"><output></output></label>';
    if (c.t === "custom") return '<div class="tbk-ctl tbk-cu"></div>';
    return "";
  }
  function figH(F, no) {
    return '<figure class="tbk-fig" data-f="' + F.k + '"><canvas role="img" aria-label="' + (F.alt || F.cap).replace(/"/g, "") + '"></canvas>' + ctlH(F) + (F.info || (F.ctl && F.ctl.t === "steps") ? '<p class="tbk-info" aria-live="polite"></p>' : "") + "<figcaption><b>" + no + "-сурет.</b> " + F.cap + "</figcaption></figure>";
  }
  function initFig(F, fig) {
    var c = fig.querySelector("canvas"), x = c.getContext("2d"), C = F.ctl || { t: "none" };
    var S = { c: c, W: 440, H: F.h, t: 0, ts: RM ? 99 : 0, sel: C.def || 0, step: 0, p: [], play: false, tk: 0, val: C.val, vis: true, d: {} };
    if (C.t === "steps") for (var i = 0; i < C.caps.length; i++) S.p.push(i === 0 ? 1 : 0);
    var info = fig.querySelector(".tbk-info");
    function fit() { var w = c.clientWidth || 440, d = Math.min(2, window.devicePixelRatio || 1), k = w / S.W; c.width = Math.round(w * d); c.height = Math.round(S.H * k * d); c.style.height = Math.round(S.H * k) + "px"; S.k = k * d; }
    fit();
    if (window.ResizeObserver) new ResizeObserver(fit).observe(c); else window.addEventListener("resize", fit);
    if (window.IntersectionObserver) { S.vis = false; new IntersectionObserver(function (e) { S.vis = e[0].isIntersecting; }).observe(c); }
    S.upd = function () {
      if (C.t === "steps") { info.innerHTML = '<b class="tbk-st">' + (S.step + 1) + "-қадам.</b> " + C.caps[S.step]; [].forEach.call(fig.querySelectorAll(".tbk-dots i"), function (e, i) { e.classList.toggle("on", i === S.step); }); fig.querySelector(".tbk-pl").textContent = S.play ? "Тоқтату" : (S.step === C.caps.length - 1 ? "Қайта ойнату" : "Ойнату"); }
      else if (info && F.info) info.innerHTML = F.info(S);
      [].forEach.call(fig.querySelectorAll("[data-o]"), function (b) { var on = +b.getAttribute("data-o") === S.sel; b.classList.toggle("on", on); b.setAttribute("aria-pressed", on); });
      var o = fig.querySelector("output"); if (o && C.fmt) o.textContent = C.fmt(S.val);
    };
    S.go = function (k) { S.step = Math.max(0, Math.min(C.caps.length - 1, k)); S.tk = 0; S.ts = RM ? 99 : 0; S.upd(); };
    S.set = function (i) { S.sel = i; S.ts = RM ? 99 : 0; if (F.onSel) F.onSel(S); S.upd(); };
    S.frame = function (dt) {
      if (!RM) { S.t += dt; S.ts += dt; }
      if (C.t === "steps") {
        if (S.play) { S.tk += dt; if (S.tk > 2.6) { S.tk = 0; if (S.step < C.caps.length - 1) S.go(S.step + 1); else { S.play = false; S.upd(); } } }
        for (var q = 0; q < S.p.length; q++) S.p[q] = RM ? (S.step >= q ? 1 : 0) : S.p[q] + ((S.step >= q ? 1 : 0) - S.p[q]) * Math.min(1, dt * 4);
      }
      x.setTransform(S.k, 0, 0, S.k, 0, 0); x.clearRect(0, 0, S.W, S.H);
      try { F.draw(x, S, dt); } catch (e) { if (!S.err) { S.err = 1; console.warn("tbook", F.k, e); } }
    };
    fig.addEventListener("click", function (e) {
      var b = e.target.closest && e.target.closest("button"); if (!b || !fig.contains(b)) return;
      if (b.hasAttribute("data-o")) { S.set(+b.getAttribute("data-o")); return; }
      var a = b.getAttribute("data-a");
      if (a === "prev") { S.play = false; S.go(S.step - 1); }
      if (a === "next") { S.play = false; S.go(S.step + 1); }
      if (a === "play") { if (S.play) S.play = false; else { if (S.step === C.caps.length - 1) S.go(0); S.play = true; S.tk = 1; } S.upd(); }
    });
    var rg = fig.querySelector("input[type=range]");
    if (rg) rg.addEventListener("input", function () { S.val = +rg.value; S.upd(); });
    if (C.t === "custom") C.bind(S, fig.querySelector(".tbk-cu"));
    if (F.init) F.init(S);
    S.upd(); FIGS.push(S); start();
  }

  /* ================= СУРЕТТЕР ================= */
  var FG = {};

  /* ---- 1-сабақ ---- */
  function shapeOf(x, k, X, Y, col, a) {
    x.globalAlpha = a; var ol = col[0] === "#" ? shade(col, -.4) : TH.glass; x.lineWidth = 1.6; x.strokeStyle = ol; x.fillStyle = col;
    if (k === "шеге") { rr(x, X - 15, Y - 112, 30, 8, 2); x.fill(); x.stroke(); x.beginPath(); x.moveTo(X - 4, Y - 104); x.lineTo(X + 4, Y - 104); x.lineTo(X + 4, Y - 22); x.lineTo(X, Y); x.lineTo(X - 4, Y - 22); x.closePath(); x.fill(); x.stroke(); }
    if (k === "қасық") { x.beginPath(); x.ellipse(X, Y - 92, 16, 22, 0, 0, 7); x.fill(); x.stroke(); rr(x, X - 4, Y - 72, 8, 72, 4); x.fill(); x.stroke(); }
    if (k === "құбыр") { rr(x, X - 46, Y - 52, 92, 30, 4); x.fill(); x.stroke(); x.beginPath(); x.ellipse(X + 46, Y - 37, 6, 15, 0, 0, 7); x.fillStyle = shade(col[0] === "#" ? col : "#9ab", -.3); x.fill(); x.stroke(); }
    if (k === "сым") { x.lineWidth = 3.5; x.strokeStyle = col; for (var i = 0; i < 6; i++) { x.beginPath(); x.ellipse(X - 30 + i * 12, Y - 50, 8, 26, 0, 0, 7); x.stroke(); } x.beginPath(); x.moveTo(X + 30, Y - 50); x.lineTo(X + 46, Y - 12); x.stroke(); }
    if (k === "монета") { x.beginPath(); x.ellipse(X, Y - 46, 32, 32, 0, 0, 7); x.fill(); x.stroke(); x.beginPath(); x.ellipse(X, Y - 46, 23, 23, 0, 0, 7); x.stroke(); T(x, "1", X, Y - 45, { s: 20, w: "700", c: shade(col, -.45) }); }
    if (k === "стақан") { x.beginPath(); x.moveTo(X - 28, Y - 100); x.lineTo(X - 22, Y); x.lineTo(X + 22, Y); x.lineTo(X + 28, Y - 100); x.fill(); x.stroke(); }
    if (k === "колба") { x.beginPath(); x.moveTo(X - 9, Y - 112); x.lineTo(X - 9, Y - 70); x.lineTo(X - 38, Y - 6); x.quadraticCurveTo(X - 40, Y, X - 32, Y); x.lineTo(X + 32, Y); x.quadraticCurveTo(X + 40, Y, X + 38, Y - 6); x.lineTo(X + 9, Y - 70); x.lineTo(X + 9, Y - 112); x.fill(); x.stroke(); }
    if (k === "бөтелке") { x.beginPath(); x.moveTo(X - 7, Y - 118); x.lineTo(X - 7, Y - 96); x.quadraticCurveTo(X - 24, Y - 86, X - 24, Y - 70); x.lineTo(X - 24, Y); x.lineTo(X + 24, Y); x.lineTo(X + 24, Y - 70); x.quadraticCurveTo(X + 24, Y - 86, X + 7, Y - 96); x.lineTo(X + 7, Y - 118); x.closePath(); x.fill(); x.stroke(); }
    if (k === "банка") { rr(x, X - 26, Y - 86, 52, 86, 6); x.fill(); x.stroke(); x.beginPath(); x.ellipse(X, Y - 86, 26, 6, 0, 0, 7); x.fill(); x.stroke(); }
    x.globalAlpha = 1;
  }
  FG.l1a = { k: "l1a", h: 220, cap: "Бір заттан жасалған әртүрлі денелер.", ctl: { t: "opts", lab: "Зат", o: ["Темір", "Мыс", "Шыны", "Алюминий"] },
    draw: function (x, S) {
      var L = [["шеге", "қасық", "құбыр"], ["сым", "монета", "құбыр"], ["стақан", "колба", "бөтелке"], ["қасық", "сым", "банка"]][S.sel];
      var col = ["#8d949b", "#c97a45", TH.dark ? "rgba(160,200,225,.35)" : "rgba(170,210,230,.55)", "#c3cad1"][S.sel];
      L.forEach(function (k, i) { var a = ease(S.ts * 3 - i * .25); shapeOf(x, k, 80 + i * 140, 168 + (1 - a) * 10, col, a); T(x, k, 80 + i * 140, 196, { s: 15, c: TH.ink2 }); });
    },
    info: function (S) { var z = ["темір", "мыс", "шыны", "алюминий"][S.sel]; return "Үш дене де бір заттан — <b>" + z + "</b> жасалған. Пішіні мен көлемі әртүрлі, ал заты бірдей."; } };

  function P1(S, kind) { // бөлшектер: басы мен соңы
    var d = S.d[kind]; if (d) return d;
    var X0 = 205, Y0 = 36, w = 225, h = 170, P = [];
    if (kind === 0 || kind === 1) for (var i = 0; i < 9; i++) {
      var liq = [X0 + 28 + R(i) * 168, Y0 + h - 78 + R(i + 20) * 56, R(i + 40) * 6];
      var a = kind === 0 ? [X0 + w / 2 + (i % 3 - 1) * 36, Y0 + h - 70 + (Math.floor(i / 3) - 1) * 30, -1.57] : liq;
      var b = kind === 0 ? liq : [X0 + 26 + R(i + 60) * 172, Y0 + 22 + R(i + 80) * (h - 44), R(i + 90) * 6];
      P.push({ e: "w", a: a, b: b });
    }
    if (kind === 2) { var cl = [[X0 + 68, Y0 + 92], [X0 + 158, Y0 + 92]], fo = [[-13, 0], [13, 0]], oo = [[0, -21], [-26, 17], [26, 17]];
      for (var f = 0; f < 4; f++) P.push({ e: "Fe", r: 13, a: [X0 + 48 + f * 43, Y0 + h - 28], b: [cl[f >> 1][0] + fo[f & 1][0], cl[f >> 1][1] + fo[f & 1][1]] });
      for (var o = 0; o < 6; o++) { var pc = [X0 + 52 + (o >> 1) * 62, Y0 + 44 + R(o >> 1) * 26]; P.push({ e: "O", r: 9, a: [pc[0] + (o & 1 ? 9 : -9), pc[1]], b: [cl[o < 3 ? 0 : 1][0] + oo[o % 3][0], cl[o < 3 ? 0 : 1][1] + oo[o % 3][1]] }); } }
    if (kind === 3) for (var j = 0; j < 3; j++) { var cy = Y0 + 40 + j * 46;
      P.push({ e: "C", r: 12, a: [X0 + 58 + j * 56, Y0 + h - 30], b: [X0 + w / 2, cy] });
      P.push({ e: "O", r: 10, a: [X0 + 48 + j * 62, Y0 + 52 + R(j + 5) * 20], b: [X0 + w / 2 - 23, cy] });
      P.push({ e: "O", r: 10, a: [X0 + 66 + j * 62, Y0 + 52 + R(j + 5) * 20], b: [X0 + w / 2 + 23, cy] }); }
    S.d[kind] = P; return P;
  }
  FG.l1b = { k: "l1b", h: 250, cap: "Сол жақта — көзге көрінетін өзгеріс, оң жақта — бөлшектер деңгейінде не болатыны.", ctl: { t: "opts", o: ["Мұздың еруі", "Судың қайнауы", "Темірдің тот басуы", "Көмірдің жануы"] },
    draw: function (x, S) {
      var pr = ease(S.ts / 2.6), k = S.sel, X0 = 205, Y0 = 36, w = 225, h = 170;
      if (k === 0) { x.fillStyle = TH.dark ? "#3a4650" : "#dfe5ea"; x.beginPath(); x.ellipse(95, 186, 78, 12, 0, 0, 7); x.fill(); x.fillStyle = TH.liq; x.beginPath(); x.ellipse(95, 184, 18 + 52 * pr, 4 + 6 * pr, 0, 0, 7); x.fill(); var s = 64 * (1 - .72 * pr); x.fillStyle = "rgba(205,232,246,.92)"; x.strokeStyle = "#8fb8cc"; x.lineWidth = 1.5; rr(x, 95 - s / 2, 182 - s, s, s, 6); x.fill(); x.stroke(); }
      if (k === 1) { beaker(x, 52, 82, 86, 96, .62, TH.liq, false); for (var b = 0; b < Math.round(14 * pr); b++) { var by = 172 - ((S.t * 46 + b * 23) % 58); x.strokeStyle = "rgba(255,255,255,.85)"; x.lineWidth = 1; x.beginPath(); x.arc(64 + R(b) * 62, by, 2 + R(b + 3) * 3, 0, 7); x.stroke(); } beaker(x, 52, 82, 86, 96, .62, "", true); x.strokeStyle = TH.dark ? "rgba(220,230,240," + (.5 * pr) + ")" : "rgba(120,140,155," + (.45 * pr) + ")"; x.lineWidth = 2; for (var q = 0; q < 3; q++) { x.beginPath(); for (var yy = 0; yy < 40; yy += 4) { var xx = 78 + q * 16 + Math.sin(yy / 6 + S.t * 3 + q) * 4; if (!yy) x.moveTo(xx, 74 - yy); else x.lineTo(xx, 74 - yy); } x.stroke(); } x.fillStyle = TH.dark ? "#55606a" : "#6b7780"; x.fillRect(80, 196, 30, 10); flame(x, 95, 196, 1, S.t); }
      if (k === 2) { var nc = mix("#8d949b", "#9a4f2a", pr * .85); x.fillStyle = nc; x.strokeStyle = shade("#6d6f72", -.2); x.lineWidth = 1.5; rr(x, 30, 128, 10, 34, 2); x.fill(); x.stroke(); x.beginPath(); x.moveTo(40, 139); x.lineTo(140, 139); x.lineTo(162, 145); x.lineTo(140, 151); x.lineTo(40, 151); x.closePath(); x.fill(); x.stroke(); x.fillStyle = "rgba(150,70,30," + (.8 * pr) + ")"; for (var r = 0; r < 12; r++) { x.beginPath(); x.arc(48 + R(r) * 92, 141 + R(r + 9) * 9, 1.5 + R(r + 4) * 2.5, 0, 7); x.fill(); } T(x, "ылғалды ауа", 95, 104, { s: 13, c: TH.ink2 }); }
      if (k === 3) { var sz = 1 - .3 * pr; x.fillStyle = TH.dark ? "#2b2d30" : "#3a3c40"; x.beginPath(); x.moveTo(95 - 40 * sz, 190); x.lineTo(95 - 30 * sz, 190 - 26 * sz); x.lineTo(95 + 6 * sz, 190 - 34 * sz); x.lineTo(95 + 38 * sz, 190 - 20 * sz); x.lineTo(95 + 42 * sz, 190); x.closePath(); x.fill(); flame(x, 95, 190 - 26 * sz, 1.6, S.t); x.globalAlpha = pr; arrow(x, 140, 140, 140, 92, TH.ink2); T(x, "CO₂", 160, 112, { s: 14, w: "600", c: TH.ink2 }); x.globalAlpha = 1; }
      frame(x, X0, Y0, w, h);
      var chem = k >= 2; T(x, chem ? "Жаңа зат түзіледі" : "Жаңа зат түзілмейді", X0 + w / 2, 20, { s: 14, w: "700", c: chem ? TH.pa : TH.ink2 });
      P1(S, k).forEach(function (p, i) {
        var X = lerp(p.a[0], p.b[0], pr), Y = lerp(p.a[1], p.b[1], pr);
        if (p.e === "w") { var j = (k === 0 ? pr : 1) * (k === 1 ? 2.5 : 1); X += Math.sin(S.t * 2 + i) * j; Y += Math.cos(S.t * 2.3 + i) * j; water(x, X, Y, lerp(p.a[2], p.b[2], pr), .9); }
        else el(x, p.e, X, Y, p.r);
      });
      T(x, ["H₂O (қатты) → H₂O (сұйық)", "H₂O (сұйық) → H₂O (бу)", "4Fe + 3O₂ → 2Fe₂O₃", "C + O₂ → CO₂"][k], X0 + w / 2, Y0 + h + 22, { s: 15, w: "600" });
      T(x, ["", "", "(ылғал қатысады)", ""][k], 95, 222, { s: 12, c: TH.ink2 });
    },
    info: function (S) { return ["Мұз ерігенде су молекулалары өзгермейді, тек олардың орналасуы өзгереді. Бұл — <b>физикалық</b> құбылыс.", "Су қайнағанда молекулалар бір-бірінен алыстап, буға айналады. H₂O молекуласы сол күйінде қалады — <b>физикалық</b> құбылыс.", "Темір ылғалды ауадағы оттекпен әрекеттесіп, жаңа зат — темір оксидін (тот) түзеді. Бұл — <b>химиялық</b> құбылыс; ол баяу жүреді.", "Көмір жанғанда көміртек оттекпен қосылып, жаңа зат — көмірқышқыл газын CO₂ түзеді, жылу мен жарық бөлінеді. Бұл — <b>химиялық</b> құбылыс."][S.sel]; } };

  FG.l1c = { k: "l1c", h: 240, cap: "Қоспаны бөлу әдістері.", ctl: { t: "opts", o: ["Сүзу", "Буландыру", "Магнитпен", "Тұндыру"] },
    draw: function (x, S) {
      var t = S.ts, pr = ease(t / 3.2), k = S.sel;
      if (k === 0) { var cx = 170;
        beaker(x, cx - 60, 150, 120, 78, .08 + .45 * pr, TH.liq, false); beaker(x, cx - 60, 150, 120, 78, 0, "", true);
        x.fillStyle = TH.dark ? "rgba(240,240,230,.18)" : "rgba(255,255,255,.9)"; x.strokeStyle = TH.line; x.beginPath(); x.moveTo(cx - 52, 34); x.lineTo(cx, 112); x.lineTo(cx + 52, 34); x.closePath(); x.fill(); x.stroke();
        var lv = 46 + 50 * pr; x.save(); x.beginPath(); x.moveTo(cx - 52, 34); x.lineTo(cx, 112); x.lineTo(cx + 52, 34); x.closePath(); x.clip(); x.fillStyle = "rgba(150,115,70," + (.55 * (1 - pr) + .1) + ")"; x.fillRect(cx - 60, lv, 120, 120); x.fillStyle = "#b08a55"; x.fillRect(cx - 60, 112 - 12 * pr, 120, 20); x.restore();
        x.strokeStyle = TH.glass; x.lineWidth = 2.2; x.beginPath(); x.moveTo(cx - 62, 28); x.lineTo(cx - 6, 112); x.lineTo(cx - 6, 150); x.moveTo(cx + 62, 28); x.lineTo(cx + 6, 112); x.lineTo(cx + 6, 150); x.stroke();
        if (pr < .98) for (var d = 0; d < 3; d++) { var dy = (t * 70 + d * 22) % 60; x.fillStyle = "rgba(150,195,230,.95)"; x.beginPath(); x.ellipse(cx, 152 + dy, 2.5, 3.5, 0, 0, 7); x.fill(); }
        T(x, "лай су", 300, 60, { s: 14, a: "left", c: TH.ink2 }); arrow(x, 296, 60, cx + 30, 62, TH.line, 1.2);
        T(x, "құм сүзгіде қалады", 300, 108, { s: 14, a: "left", c: TH.ink2 }); arrow(x, 296, 108, cx + 10, 104, TH.line, 1.2);
        T(x, "мөлдір су", 300, 200, { s: 14, a: "left", c: TH.ink2 }); arrow(x, 296, 200, cx + 50, 205, TH.line, 1.2); }
      if (k === 1) { var cx1 = 170, lv1 = 1 - pr;
        x.strokeStyle = TH.dark ? "#7d8a94" : "#6b7780"; x.lineWidth = 3; x.beginPath(); x.moveTo(cx1 - 60, 138); x.lineTo(cx1 - 70, 214); x.moveTo(cx1 + 60, 138); x.lineTo(cx1 + 70, 214); x.moveTo(cx1 - 70, 138); x.lineTo(cx1 + 70, 138); x.stroke();
        flame(x, cx1, 214, 1.4, S.t);
        x.fillStyle = TH.dark ? "#cfd6dc" : "#f2f4f6"; x.strokeStyle = TH.glass; x.lineWidth = 2; x.beginPath(); x.moveTo(cx1 - 78, 100); x.quadraticCurveTo(cx1, 160, cx1 + 78, 100); x.closePath(); x.fill(); x.stroke();
        if (lv1 > .02) { x.save(); x.beginPath(); x.moveTo(cx1 - 78, 100); x.quadraticCurveTo(cx1, 160, cx1 + 78, 100); x.closePath(); x.clip(); x.fillStyle = "rgba(120,175,215,.55)"; x.fillRect(cx1 - 80, 130 - 28 * lv1, 160, 40); x.restore(); }
        x.fillStyle = TH.dark ? "#f4f6f8" : "#ffffff"; x.strokeStyle = "#9aa5ae"; x.lineWidth = 1; for (var c2 = 0; c2 < Math.round(16 * pr); c2++) { var px = cx1 - 46 + R(c2) * 92, py = 118 + R(c2 + 7) * 8 + Math.abs(px - cx1) * -.12; x.fillRect(px, py, 5, 5); x.strokeRect(px, py, 5, 5); }
        x.strokeStyle = "rgba(140,160,175," + (.5 * (1 - pr) + .1) + ")"; x.lineWidth = 2; for (var q = 0; q < 3; q++) { x.beginPath(); for (var yy = 0; yy < 40; yy += 4) { var xx = cx1 - 20 + q * 20 + Math.sin(yy / 6 + S.t * 3 + q) * 4; if (!yy) x.moveTo(xx, 92 - yy); else x.lineTo(xx, 92 - yy); } x.stroke(); }
        T(x, pr < .5 ? "тұзды су" : "тұз кристалдары", 300, 120, { s: 14, a: "left", c: TH.ink2 }); T(x, "су буға айналады", 300, 70, { s: 14, a: "left", c: TH.ink2 }); }
      if (k === 2) { var mx = 400 - 360 * Math.min(1, t / 3.4), my = 62;
        x.fillStyle = TH.dark ? "#3a4650" : "#e3e8ec"; rr(x, 30, 196, 380, 14, 4); x.fill();
        for (var i = 0; i < 44; i++) { var fe = i % 2 === 0, px2 = 40 + R(i) * 360, py2 = 186 + R(i + 50) * 9;
          if (fe) { var tc = (400 - px2) / 360 * 3.4, rise = ease((t - tc) / .5); if (t > tc && mx <= px2 + 2) { px2 = lerp(px2, mx + (R(i + 3) - .5) * 40, rise); py2 = lerp(py2, my + 34 + R(i + 9) * 8, rise); } atom(x, px2, py2, 4.2, "#6d747b"); }
          else atom(x, px2, py2, 4.2, "#e8c53a"); }
        x.lineWidth = 14; x.strokeStyle = "#c0392b"; x.beginPath(); x.arc(mx, my - 4, 22, Math.PI, 0); x.stroke(); x.fillStyle = "#c0392b"; x.fillRect(mx - 29, my - 4, 14, 30); x.fillRect(mx + 15, my - 4, 14, 30); x.fillStyle = "#cfd6dc"; x.fillRect(mx - 29, my + 22, 14, 8); x.fillRect(mx + 15, my + 22, 14, 8);
        T(x, "темір үгіндісі (сұр)", 30, 228, { s: 13, a: "left", c: TH.ink2 }); T(x, "күкірт ұнтағы (сары)", 410, 228, { s: 13, a: "right", c: TH.ink2 }); }
      if (k === 3) { var bx = 130, by = 36, bw = 150, bh = 180;
        beaker(x, bx, by, bw, bh, .86, TH.liq, false);
        x.fillStyle = "rgba(150,110,60," + (.42 * (1 - pr)) + ")"; x.fillRect(bx + 3, by + bh * .14 + 6, bw - 6, bh * .86 - 10);
        for (var j = 0; j < 46; j++) { var y0 = by + 40 + R(j) * 120, yb = by + bh - 8 - R(j + 30) * 10, sp = 1.5 + R(j + 60) * 2.2, yy2 = lerp(y0, yb, ease(t / sp)); atom(x, bx + 10 + R(j + 90) * (bw - 20), yy2, 3.2, "#a77b46"); }
        beaker(x, bx, by, bw, bh, 0, "", true);
        T(x, "саз тұнбаға түседі", 300, 200, { s: 14, a: "left", c: TH.ink2 }); T(x, pr > .7 ? "мөлдір су" : "лай су", 300, 90, { s: 14, a: "left", c: TH.ink2 }); }
    },
    info: function (S) { return ["<b>Сүзу:</b> ерімейтін қатты зат (құм) сүзгі қағазда қалады, ал су одан өтеді.", "<b>Буландыру:</b> су буға айналып кетеді, суда еріген тұз ыдыста кристалдар күйінде қалады.", "<b>Магнитпен бөлу:</b> магнит темір үгіндісін тартады, күкірт ұнтағы орнында қалады.", "<b>Тұндыру:</b> ауыр ерімейтін бөлшектер (саз) уақыт өте келе түбіне шөгеді."][S.sel]; } };

  /* ---- 2-сабақ ---- */
  var MOL = {
    "H₂": [["H", -24, 0], ["H", 24, 0], [[0, 1, 1]]], "O₂": [["O", -26, 0], ["O", 26, 0], [[0, 1, 2]]],
    "H₂O": [["O", 0, -10], ["H", -30, 26], ["H", 30, 26], [[0, 1, 1], [0, 2, 1]]],
    "CO₂": [["O", -56, 0], ["C", 0, 0], ["O", 56, 0], [[0, 1, 2], [1, 2, 2]]],
    "NH₃": [["H", 0, 30], ["N", 0, -8], ["H", -42, 22], ["H", 42, 22], [[1, 0, 1], [1, 2, 1], [1, 3, 1]]],
    "CH₄": [["H", -38, -36], ["H", 38, -36], ["H", -38, 36], ["H", 38, 36], ["C", 0, 0], [[4, 0, 1], [4, 1, 1], [4, 2, 1], [4, 3, 1]]],
    "N₂": [["N", -24, 0], ["N", 24, 0], [[0, 1, 2]]], "HCl": [["H", -30, 0], ["Cl", 22, 0], [[0, 1, 1]]]
  };
  var RAD = { H: 15, O: 22, C: 21, N: 21, Cl: 26 };
  function drawMol(x, f, X, Y, s, a) { var m = MOL[f], at = m.slice(0, -1), bo = m[m.length - 1]; x.globalAlpha = a == null ? 1 : a; bo.forEach(function (b) { bond(x, X + at[b[0]][1] * s, Y + at[b[0]][2] * s, X + at[b[1]][1] * s, Y + at[b[1]][2] * s, b[2]); }); x.globalAlpha = 1; at.forEach(function (q) { el(x, q[0], X + q[1] * s, Y + q[2] * s, RAD[q[0]] * s, a); }); }
  var NAMEK = { H: "сутек", O: "оттек", C: "көміртек", N: "азот", Cl: "хлор", Na: "натрий", Fe: "темір", S: "күкірт", Ca: "кальций", Al: "алюминий", Cu: "мыс", K: "калий", Mn: "марганец", Zn: "мырыш" };
  FG.l2a = { k: "l2a", h: 210, cap: "Молекуланың шар моделі: әр шар — бір атом.", ctl: { t: "opts", o: ["H₂", "O₂", "H₂O", "CO₂", "NH₃", "CH₄"] },
    draw: function (x, S) {
      var f = FG.l2a.ctl.o[S.sel], a = ease(S.ts * 2.5), m = MOL[f].slice(0, -1), cnt = {};
      drawMol(x, f, 130, 105, .9 + .25 * a, a);
      m.forEach(function (q) { cnt[q[0]] = (cnt[q[0]] || 0) + 1; });
      T(x, f, 300, 46, { s: 26, w: "700" });
      Object.keys(cnt).forEach(function (e, i) { atom(x, 262, 92 + i * 34, 9, EC[e]); T(x, cnt[e] + " атом " + NAMEK[e], 280, 93 + i * 34, { s: 15, a: "left" }); });
      T(x, "барлығы " + m.length + " атом", 262, 92 + Object.keys(cnt).length * 34 + 4, { s: 14, a: "left", c: TH.ink2 });
    },
    info: function (S) { var f = FG.l2a.ctl.o[S.sel], one = ["H₂", "O₂"].indexOf(f) >= 0; return f + " молекуласы " + (one ? "бір элементтің атомдарынан тұрады: бұл — <b>жай зат</b>." : "бірнеше элементтің атомдарынан тұрады: бұл — <b>күрделі зат</b>."); } };

  var SUBS = [["O₂", "O"], ["Fe", "Fe"], ["N₂", "N"], ["H₂O", "H,O"], ["NaCl", "Na,Cl"], ["CO₂", "C,O"]];
  FG.l2b = { k: "l2b", h: 220, cap: "Заттың бөлшектері және құрамындағы элементтер.", ctl: { t: "opts", lab: "Зат", o: SUBS.map(function (s) { return s[0]; }) },
    draw: function (x, S) {
      var s = SUBS[S.sel], f = s[0], els = s[1].split(","), a = ease(S.ts * 2.5), X0 = 20, Y0 = 16, w = 250, h = 188;
      frame(x, X0, Y0, w, h); x.save(); rr(x, X0, Y0, w, h, 8); x.clip();
      if (f === "Fe") for (var i = 0; i < 18; i++) el(x, "Fe", X0 + 32 + (i % 6) * 38 + (Math.floor(i / 6) % 2) * 19, Y0 + 52 + Math.floor(i / 6) * 34, 16, a);
      else if (f === "NaCl") for (var j = 0; j < 24; j++) { var r = Math.floor(j / 6), c = j % 6, na = (r + c) % 2 === 0; el(x, na ? "Na" : "Cl", X0 + 30 + c * 38, Y0 + 38 + r * 38, na ? 11 : 17, a); }
      else for (var k = 0; k < 6; k++) { var px = X0 + 50 + (k % 3) * 75 + R(k + S.sel) * 14, py = Y0 + 55 + Math.floor(k / 3) * 80 + R(k + 7) * 16; drawMol(x, f, px + Math.sin(S.t + k) * 3, py + Math.cos(S.t * 1.2 + k) * 3, .55, a); }
      x.restore();
      tag(x, els.length === 1 ? "Жай зат" : "Күрделі зат", 352, 50, true);
      T(x, "Элементтер:", 300, 96, { s: 14, a: "left", c: TH.ink2 });
      els.forEach(function (e, i) { atom(x, 308, 126 + i * 30, 9, EC[e]); T(x, e + " — " + NAMEK[e], 324, 127 + i * 30, { s: 15, a: "left" }); });
    },
    info: function (S) { var s = SUBS[S.sel], n = s[1].split(",").length; return s[0] + ": " + (n === 1 ? "бір элементтен тұрады — <b>жай зат</b>." : n + " элементтен тұрады — <b>күрделі зат</b> (қосылыс)."); } };

  var AR = { H: 1, C: 12, N: 14, O: 16, Na: 23, S: 32, Cl: 35.5, Ca: 40 };
  var MRS = [["H₂O", ["H", "H", "O"]], ["CO₂", ["C", "O", "O"]], ["NaCl", ["Na", "Cl"]], ["H₂SO₄", ["H", "H", "S", "O", "O", "O", "O"]], ["CaCO₃", ["Ca", "C", "O", "O", "O"]]];
  function mrText(L) { var c = {}, ord = []; L.forEach(function (e) { if (!c[e]) { c[e] = 0; ord.push(e); } c[e]++; }); return ord.map(function (e) { return (c[e] > 1 ? c[e] + "·" : "") + num(AR[e], AR[e] % 1 ? 1 : 0); }).join(" + "); }
  FG.l2c = { k: "l2c", h: 200, cap: "Молекуланың салыстырмалы массасы — атомдар массаларының қосындысы. Әр бөліктің ұзындығы Aᵣ-ге пропорционал.", ctl: { t: "opts", o: MRS.map(function (m) { return m[0]; }) },
    draw: function (x, S) {
      var m = MRS[S.sel], X = 30, sc = 3.8, y = 70, sum = 0;
      x.strokeStyle = TH.line; x.lineWidth = 1; for (var g = 0; g <= 100; g += 20) { var gx = X + g * sc; x.beginPath(); x.moveTo(gx, y + 40); x.lineTo(gx, y + 46); x.stroke(); T(x, String(g), gx, y + 58, { s: 12, c: TH.ink2 }); }
      x.beginPath(); x.moveTo(X, y + 40); x.lineTo(X + 100 * sc, y + 40); x.stroke();
      m[1].forEach(function (e, i) { var a = ease(S.ts * 3 - i * .3), w = AR[e] * sc; if (a > 0) { x.globalAlpha = a; x.fillStyle = EC[e]; x.strokeStyle = shade(EC[e], -.4); x.lineWidth = 1.2; rr(x, X + sum * sc + 1, y - 22 + (1 - a) * -20, Math.max(2, w - 2), 44, 4); x.fill(); x.stroke(); if (w > 18) T(x, e, X + sum * sc + w / 2, y + (1 - a) * -20, { s: w > 30 ? 15 : 11, w: "600", c: lum(EC[e]) > .6 ? "#1d2a33" : "#fff" }); x.globalAlpha = 1; } sum += AR[e]; });
      T(x, "Mᵣ(" + m[0] + ") = " + mrText(m[1]) + " = " + num(sum, sum % 1 ? 1 : 0), 220, 160, { s: 17, w: "600" });
    } };

  /* ---- 3-сабақ ---- */
  var FORM = { "H₂O": [["H", 2], ["O", 1]], "CO₂": [["C", 1], ["O", 2]], "H₂SO₄": [["H", 2], ["S", 1], ["O", 4]] };
  function miniH2SO4(x, X, Y, s, a) { var O = [[0, -22], [0, 22], [-22, 0], [22, 0]]; O.forEach(function (o) { bond(x, X, Y, X + o[0] * s, Y + o[1] * s); }); bond(x, X - 22 * s, Y, X - 40 * s, Y - 12 * s); bond(x, X + 22 * s, Y, X + 40 * s, Y + 12 * s); el(x, "S", X, Y, 13 * s, a); O.forEach(function (o) { el(x, "O", X + o[0] * s, Y + o[1] * s, 10 * s, a); }); el(x, "H", X - 40 * s, Y - 12 * s, 7 * s, a); el(x, "H", X + 40 * s, Y + 12 * s, 7 * s, a); }
  FG.l3a = { k: "l3a", h: 230, cap: "Коэффициент — молекулалар саны, индекс — бір молекуладағы атомдар саны.", ctl: { t: "custom",
      bind: function (S, el2) { S.f = "H₂O"; S.n = 3;
        el2.innerHTML = '<span class="tbk-lb">Формула:</span>' + Object.keys(FORM).map(function (f) { return '<button type="button" data-ff="' + f + '">' + f + "</button>"; }).join("") + '<span class="tbk-lb" style="margin-left:6px">Коэффициент:</span><button type="button" data-n="-1" aria-label="Азайту">−</button><b class="tbk-nv"></b><button type="button" data-n="1" aria-label="Көбейту">+</button>';
        function u() { [].forEach.call(el2.querySelectorAll("[data-ff]"), function (b) { var on = b.getAttribute("data-ff") === S.f; b.classList.toggle("on", on); b.setAttribute("aria-pressed", on); }); el2.querySelector(".tbk-nv").textContent = S.n; S.ts = RM ? 99 : 0; S.upd(); }
        el2.addEventListener("click", function (e) { var b = e.target.closest("button"); if (!b) return; if (b.hasAttribute("data-ff")) S.f = b.getAttribute("data-ff"); if (b.hasAttribute("data-n")) S.n = Math.max(1, Math.min(4, S.n + +b.getAttribute("data-n"))); u(); });
        setTimeout(u, 0); } },
    draw: function (x, S) {
      var f = S.f || "H₂O", n = S.n || 1, cf = FORM[f];
      var s1 = (n > 1 ? String(n) : ""), w1 = TW(x, s1, 34, "700"), w2 = TW(x, f, 34, "700"), X = 220 - (w1 + w2) / 2;
      T(x, s1, X, 38, { s: 34, w: "700", c: TH.pa, a: "left" }); T(x, f, X + w1, 38, { s: 34, w: "700", a: "left" });
      if (n > 1) T(x, "коэффициент", X + w1 / 2, 70, { s: 12, c: TH.pa });
      var gap = 400 / n;
      for (var i = 0; i < n; i++) { var a = ease(S.ts * 3 - i * .2), cx = 20 + gap * (i + .5); if (f === "H₂SO₄") miniH2SO4(x, cx, 128, n > 3 ? .85 : 1, a); else drawMol(x, f, cx, 128, n > 3 ? .62 : .75, a); }
      var y = 196; cf.forEach(function (q, j) { var cx = 220 + (j - (cf.length - 1) / 2) * 130; atom(x, cx - 52, y, 8, EC[q[0]]); T(x, q[0] + ": " + n + " · " + q[1] + " = " + n * q[1], cx - 38, y + 1, { s: 16, w: "600", a: "left" }); });
    },
    info: function (S) { var f = S.f || "H₂O", n = S.n || 1; return "<b>" + (n > 1 ? n : "") + f + "</b> — " + n + " молекула " + f + "; әр атомның жалпы саны = коэффициент × индекс."; } };

  var VAL = { "HCl": [[["H", 120, 110, "I"], ["Cl", 220, 110, "I"]], [[0, 1, 1]]], "H₂O": [[["H", 130, 150, "I"], ["O", 220, 90, "II"], ["H", 310, 150, "I"]], [[1, 0, 1], [1, 2, 1]]], "NH₃": [[["H", 130, 150, "I"], ["N", 220, 90, "III"], ["H", 310, 150, "I"], ["H", 220, 176, "I"]], [[1, 0, 1], [1, 2, 1], [1, 3, 1]]], "CH₄": [[["H", 220, 34, "I"], ["H", 120, 110, "I"], ["C", 220, 110, "IV"], ["H", 320, 110, "I"], ["H", 220, 186, "I"]], [[2, 0, 1], [2, 1, 1], [2, 3, 1], [2, 4, 1]]], "CO₂": [[["O", 110, 110, "II"], ["C", 220, 110, "IV"], ["O", 330, 110, "II"]], [[1, 0, 2], [1, 2, 2]]] };
  FG.l3b = { k: "l3b", h: 210, cap: "Құрылымдық формула: әр сызықша — бір байланыс. Атомнан шығатын сызықшалар саны — оның валенттілігі.", ctl: { t: "opts", o: Object.keys(VAL) },
    draw: function (x, S) {
      var f = Object.keys(VAL)[S.sel], v = VAL[f], a = ease(S.ts * 2.5);
      x.strokeStyle = TH.ink; x.lineWidth = 3; v[1].forEach(function (b) { var A = v[0][b[0]], B = v[0][b[1]], dx = B[1] - A[1], dy = B[2] - A[2], L = Math.hypot(dx, dy), ux = dx / L, uy = dy / L, sx = A[1] + ux * 22, sy = A[2] + uy * 22, ex = lerp(sx, B[1] - ux * 22, a), ey = lerp(sy, B[2] - uy * 22, a); if (b[2] === 2) { x.beginPath(); x.moveTo(sx - uy * 5, sy + ux * 5); x.lineTo(ex - uy * 5, ey + ux * 5); x.moveTo(sx + uy * 5, sy - ux * 5); x.lineTo(ex + uy * 5, ey - ux * 5); x.stroke(); } else { x.beginPath(); x.moveTo(sx, sy); x.lineTo(ex, ey); x.stroke(); } });
      v[0].forEach(function (q) { T(x, q[0], q[1], q[2], { s: 30, w: "700" }); T(x, q[3], q[1] + (q[0].length > 1 ? 24 : 18), q[2] - 22, { s: 14, w: "700", c: TH.pa }); });
    },
    info: function (S) { var f = Object.keys(VAL)[S.sel], v = VAL[f][0], seen = {}; return f + ": " + v.filter(function (q) { if (seen[q[0]]) return false; seen[q[0]] = 1; return true; }).map(function (q) { return q[0] + " — " + q[3]; }).join(", ") + "."; } };

  FG.l3c = { k: "l3c", h: 210, cap: "Алюминий оксидінің формуласын валенттілік бойынша құру.", ctl: { t: "steps", caps: ["Элементтердің таңбасын жазып, үстіне валенттілігін қоямыз: Al — III, O — II.", "Валенттіліктердің ең кіші ортақ еселігін табамыз: ЕКОЕ(3; 2) = 6.", "Еселікті әр валенттілікке бөлеміз: 6 : 3 = 2 (Al), 6 : 2 = 3 (O). Бұл — индекстер.", "Формула: Al₂O₃. Тексереміз: 2 · III = 6 және 3 · II = 6 — тең."] },
    draw: function (x, S) {
      var p = S.p, X1 = 150, X2 = 290, Y = 84;
      T(x, "Al", X1, Y, { s: 40, w: "700" }); T(x, "O", X2, Y, { s: 40, w: "700" });
      T(x, "III", X1, Y - 40, { s: 16, w: "700", c: TH.pa }); T(x, "II", X2, Y - 40, { s: 16, w: "700", c: TH.pa });
      if (p[1] > .01) { x.globalAlpha = p[1]; x.strokeStyle = TH.pa; x.lineWidth = 1.5; rr(x, 160, 118, 120, 34, 17); x.stroke(); T(x, "ЕКОЕ = 6", 220, 136, { s: 17, w: "700", c: TH.pa }); x.globalAlpha = 1; }
      if (p[2] > .01) { x.globalAlpha = p[2]; T(x, "6 : 3 = 2", X1, 176, { s: 16 }); T(x, "6 : 2 = 3", X2, 176, { s: 16 }); T(x, "2", X1 + 26, Y + 14, { s: 20, w: "700", c: TH.pa }); T(x, "3", X2 + 20, Y + 14, { s: 20, w: "700", c: TH.pa }); x.globalAlpha = 1; }
      if (p[3] > .01) { x.globalAlpha = p[3]; x.fillStyle = TH.surf; x.fillRect(0, 108, 440, 100); T(x, "Al₂O₃", 220, 140, { s: 36, w: "700" }); T(x, "2 · III = 6 = 3 · II  ✓", 220, 186, { s: 16, c: TH.pa, w: "600" }); x.globalAlpha = 1; }
    } };

  /* ---- 4-сабақ ---- */
  var NA = 6.02e23;
  var MS = [["Су", "H₂O", 18], ["Темір", "Fe", 56], ["Ас тұзы", "NaCl", 58.5]];
  function heap(x, X, Y, w, h, col, seed) { x.fillStyle = col; x.strokeStyle = shade(col, -.35); x.lineWidth = 1.2; x.beginPath(); x.moveTo(X - w / 2, Y); x.quadraticCurveTo(X - w * .3, Y - h * .9, X, Y - h); x.quadraticCurveTo(X + w * .3, Y - h * .9, X + w / 2, Y); x.closePath(); x.fill(); x.stroke(); x.fillStyle = shade(col, .35); for (var i = 0; i < 10; i++) { var px = X + (R(i + seed) - .5) * w * .6, py = Y - R(i + seed + 9) * h * .7; x.fillRect(px, py, 2.5, 2.5); } }
  FG.l4a = { k: "l4a", h: 220, cap: "Зат мөлшері өскенде масса да, бөлшектер саны да сонша есе өседі.", ctl: { t: "custom",
      bind: function (S, el2) { S.m = 0; S.n = 2;
        el2.innerHTML = MS.map(function (m, i) { return '<button type="button" data-mm="' + i + '">' + m[0] + "</button>"; }).join("") + '<label class="tbk-rg"><span class="tbk-lb">n =</span><input type="range" min="0.5" max="3" step="0.5" value="2" aria-label="Зат мөлшері, моль"><output></output></label>';
        var rg = el2.querySelector("input");
        function u() { [].forEach.call(el2.querySelectorAll("[data-mm]"), function (b) { var on = +b.getAttribute("data-mm") === S.m; b.classList.toggle("on", on); b.setAttribute("aria-pressed", on); }); el2.querySelector("output").textContent = num(S.n, 1) + " моль"; S.upd(); }
        el2.addEventListener("click", function (e) { var b = e.target.closest("[data-mm]"); if (b) { S.m = +b.getAttribute("data-mm"); u(); } });
        rg.addEventListener("input", function () { S.n = +rg.value; u(); }); setTimeout(u, 0); } },
    draw: function (x, S) {
      var m = MS[S.m || 0], n = S.n || 2, k = n / 3;
      S.sh = S.sh == null ? k : S.sh + (k - S.sh) * .15; var q = S.sh;
      if (S.m === 0) { beaker(x, 40, 60, 120, 140, .12 + .7 * q, TH.liq, false); beaker(x, 40, 60, 120, 140, 0, "", true); }
      else { x.fillStyle = TH.dark ? "#3a4650" : "#dfe5ea"; x.beginPath(); x.ellipse(100, 196, 80, 12, 0, 0, 7); x.fill(); heap(x, 100, 192, 60 + 90 * q, 22 + 90 * q, S.m === 1 ? "#7d848b" : "#eef1f3", S.m * 20); }
      var L = [["n = " + num(n, 1) + " моль", TH.ink, "700"], ["M(" + m[1] + ") = " + num(m[2], m[2] % 1 ? 1 : 0) + " г/моль", TH.ink2, "500"], ["m = n · M = " + num(n * m[2], (n * m[2]) % 1 ? 2 : 0) + " г", TH.pa, "700"], ["N = n · Nₐ = " + sci(n * NA), TH.pa, "700"]];
      L.forEach(function (l, i) { T(x, l[0], 210, 56 + i * 36, { s: 17, a: "left", c: l[1], w: l[2] }); });
    },
    info: function (S) { var m = MS[S.m || 0]; return "1 моль " + m[0].toLowerCase() + " — " + num(m[2], m[2] % 1 ? 1 : 0) + " г, онда 6,02·10²³ бөлшек бар."; } };

  var MM = [["H₂O", 18, "liq"], ["Fe", 56, "#7d848b"], ["NaCl", 58.5, "#eef1f3"], ["S", 32, "#e2c13b"], ["C₁₂H₂₂O₁₁", 342, "#f6f1e6"]];
  FG.l4b = { k: "l4b", h: 220, cap: "Әр заттың 1 молі таразыда. Бөлшектер саны бірдей — 6,02·10²³, ал массасы әртүрлі.", ctl: { t: "opts", lab: "1 моль", o: MM.map(function (m) { return m[0]; }) },
    draw: function (x, S) {
      var m = MM[S.sel], a = ease(S.ts * 3);
      x.strokeStyle = TH.dark ? "#8a96a0" : "#5e6a74"; x.fillStyle = x.strokeStyle; x.lineWidth = 4;
      x.beginPath(); x.moveTo(220, 72); x.lineTo(220, 196); x.stroke(); rr(x, 180, 196, 80, 10, 3); x.fill();
      x.beginPath(); x.moveTo(90, 72); x.lineTo(350, 72); x.stroke(); x.beginPath(); x.arc(220, 72, 6, 0, 7); x.fill();
      x.lineWidth = 1.5; [110, 330].forEach(function (px) { x.beginPath(); x.moveTo(px, 72); x.lineTo(px - 46, 150); x.moveTo(px, 72); x.lineTo(px + 46, 150); x.stroke(); x.beginPath(); x.moveTo(px - 54, 150); x.quadraticCurveTo(px, 166, px + 54, 150); x.stroke(); });
      x.globalAlpha = a;
      if (m[2] === "liq") { beaker(x, 88, 96, 44, 52, .7, TH.liq, false); beaker(x, 88, 96, 44, 52, 0, "", true); } else heap(x, 110, 152, 58 + Math.min(40, m[1] / 6), 28 + Math.min(26, m[1] / 10), m[2], S.sel * 7);
      var wt = num(m[1], m[1] % 1 ? 1 : 0) + " г"; x.fillStyle = TH.dark ? "#9aa6b0" : "#6b7780"; rr(x, 300, 116, 60, 36, 6); x.fill(); T(x, wt, 330, 135, { s: 15, w: "700", c: "#fff" });
      x.globalAlpha = 1;
      T(x, "1 моль " + m[0], 110, 186, { s: 15, w: "600" }); T(x, "M = " + wt.replace(" г", "") + " г/моль", 330, 186, { s: 15, w: "600", c: TH.pa });
      T(x, "6,02·10²³ бөлшек", 110, 40, { s: 14, c: TH.ink2 });
    } };

  var TRI = [["n", "m", "M", "n = m : M"], ["m", "n", "M", "m = n · M"], ["M", "m", "n", "M = m : n"], ["N", "n", "Nₐ", "N = n · Nₐ"]];
  FG.l4c = { k: "l4c", h: 200, cap: "Есте сақтау үшбұрышы: табылатын шаманы жапсаңыз, қалған екеуі формуланы көрсетеді.", ctl: { t: "opts", lab: "Табу", o: TRI.map(function (t) { return t[3]; }) },
    draw: function (x, S) {
      var nTri = S.sel === 3, top = nTri ? "N" : "m", bl = "n", br = nTri ? "Nₐ" : "M", find = TRI[S.sel][0], cx = 150, a = ease(S.ts * 3);
      x.strokeStyle = TH.ink; x.lineWidth = 2; x.beginPath(); x.moveTo(cx, 20); x.lineTo(cx + 110, 180); x.lineTo(cx - 110, 180); x.closePath(); x.stroke();
      x.beginPath(); x.moveTo(cx - 70, 118); x.lineTo(cx + 70, 118); x.moveTo(cx, 118); x.lineTo(cx, 180); x.stroke();
      [[top, cx, 82], [bl, cx - 44, 152], [br, cx + 44, 152]].forEach(function (q) { var hid = q[0] === find; if (hid) { x.fillStyle = TH.pa; x.globalAlpha = .18 + .7 * a; x.beginPath(); x.arc(q[1], q[2], 24, 0, 7); x.fill(); x.globalAlpha = 1; } T(x, q[0], q[1], q[2], { s: 24, w: "700", c: hid ? "#fff" : TH.ink }); });
      T(x, TRI[S.sel][3], 340, 92, { s: 22, w: "700", c: TH.pa });
      T(x, nTri ? "Nₐ = 6,02·10²³ моль⁻¹" : "M — г/моль, m — г", 340, 130, { s: 13, c: TH.ink2 });
    } };

  var GAS = [["H₂", 2, "H₂"], ["N₂", 28, "N₂"], ["O₂", 32, "O₂"], ["CO₂", 44, "CO₂"]];
  FG.l4d = { k: "l4d", h: 220, cap: "Қалыпты жағдайда (0 °C, 101,3 кПа) кез келген газдың 1 молі 22,4 л көлем алады.", ctl: { t: "opts", lab: "1 моль газ", o: GAS.map(function (g) { return g[0]; }) },
    draw: function (x, S) {
      var g = GAS[S.sel];
      x.fillStyle = TH.dark ? "rgba(127,182,255,.12)" : "rgba(47,111,159,.08)"; x.strokeStyle = TH.blue; x.lineWidth = 2; x.beginPath(); x.ellipse(130, 95, 78, 82, 0, 0, 7); x.fill(); x.stroke();
      x.beginPath(); x.moveTo(124, 177); x.lineTo(130, 186); x.lineTo(136, 177); x.stroke(); x.beginPath(); x.moveTo(130, 186); x.quadraticCurveTo(120, 200, 132, 214); x.stroke();
      for (var i = 0; i < 7; i++) { var px = 130 + Math.cos(i * 2.4 + S.t * .6) * 44 * R(i + 1), py = 95 + Math.sin(i * 1.9 + S.t * .5) * 50 * R(i + 4); drawMol(x, g[2], px, py, .45); }
      T(x, "V = 22,4 л", 320, 70, { s: 20, w: "700" }); T(x, "m = " + g[1] + " г", 320, 110, { s: 20, w: "700", c: TH.pa }); T(x, "M(" + g[0] + ") = " + g[1] + " г/моль", 320, 148, { s: 14, c: TH.ink2 });
    } };

  /* ---- 5-сабақ ---- */
  function balance(x, cx, by, tilt) { var L = 130, dy = Math.sin(tilt) * L, HH = 150; x.strokeStyle = TH.dark ? "#8a96a0" : "#5e6a74"; x.fillStyle = x.strokeStyle; x.lineWidth = 4; x.beginPath(); x.moveTo(cx, by); x.lineTo(cx, by + 170); x.stroke(); rr(x, cx - 40, by + 170, 80, 10, 3); x.fill(); x.beginPath(); x.moveTo(cx - L, by + dy); x.lineTo(cx + L, by - dy); x.stroke(); x.beginPath(); x.arc(cx, by, 6, 0, 7); x.fill(); x.lineWidth = 1.5; [[cx - L + 20, by + dy * .85], [cx + L - 20, by - dy * .85]].forEach(function (p) { x.beginPath(); x.moveTo(p[0], p[1]); x.lineTo(p[0] - 44, p[1] + HH); x.moveTo(p[0], p[1]); x.lineTo(p[0] + 44, p[1] + HH); x.stroke(); x.beginPath(); x.moveTo(p[0] - 52, p[1] + HH); x.quadraticCurveTo(p[0], p[1] + HH + 14, p[0] + 52, p[1] + HH); x.stroke(); }); return [[cx - L + 20, by + dy * .85 + HH + 4], [cx + L - 20, by - dy * .85 + HH + 4]]; }
  FG.l5a = { k: "l5a", h: 270, cap: "Тығыз жабылған колбадағы реакция таразыда.", ctl: { t: "steps", caps: ["Колбада BaCl₂ ерітіндісі, ішкі пробиркада — Na₂SO₄ ерітіндісі. Колба тығынмен жабылған, таразы теңестірілген.", "Колбаны еңкейтеміз: ерітінділер араласып, ақ тұнба — BaSO₄ түзіледі.", "Реакциядан кейін де таразы теңдікте тұр: заттардың жалпы массасы өзгерген жоқ."] },
    draw: function (x, S) {
      var p = S.p, pans = balance(x, 220, 52, 0), fx = pans[0][0], fy = pans[0][1], tl = Math.sin(Math.min(1, p[1]) * Math.PI) * .5 * (S.step === 1 ? 1 : 0);
      x.save(); x.translate(fx, fy - 2); x.rotate(-tl);
      x.fillStyle = TH.liq; x.beginPath(); x.moveTo(-30, -6); x.lineTo(30, -6); x.lineTo(30, -30); x.lineTo(-30, -30); x.fill();
      if (p[1] > .05) { x.fillStyle = "rgba(255,255,255," + (.55 * Math.min(1, p[1])) + ")"; x.fillRect(-30, -30, 60, 24); x.fillStyle = TH.dark ? "#e8ecef" : "#ffffff"; x.strokeStyle = "#b8c2ca"; for (var i = 0; i < Math.round(12 * p[1]); i++) { x.beginPath(); x.arc(-24 + R(i) * 48, -9 - R(i + 4) * 4, 2.2, 0, 7); x.fill(); x.stroke(); } }
      x.strokeStyle = TH.glass; x.lineWidth = 2; x.beginPath(); x.moveTo(-8, -88); x.lineTo(-8, -58); x.lineTo(-34, -10); x.quadraticCurveTo(-36, -2, -28, -2); x.lineTo(28, -2); x.quadraticCurveTo(36, -2, 34, -10); x.lineTo(8, -58); x.lineTo(8, -88); x.stroke();
      x.fillStyle = "#8b5a3c"; rr(x, -10, -98, 20, 12, 3); x.fill();
      x.strokeStyle = TH.glass; x.lineWidth = 1.5; rr(x, 2, -56, 10, 40, 4); x.stroke(); if (p[1] < .5) { x.fillStyle = TH.liq; x.fillRect(3, -40, 8, 22); }
      x.restore();
      x.fillStyle = TH.dark ? "#9aa6b0" : "#6b7780"; rr(x, pans[1][0] - 26, pans[1][1] - 36, 52, 32, 5); x.fill(); T(x, "гир", pans[1][0], pans[1][1] - 20, { s: 13, w: "600", c: "#fff" });
      T(x, "BaCl₂ + Na₂SO₄ → BaSO₄↓ + 2NaCl", 220, 22, { s: 15, w: "600", c: p[1] > .5 ? TH.ink : TH.ink2 });
      if (p[2] > .05) { x.globalAlpha = p[2]; T(x, "m (дейін) = m (кейін)", 220, 256, { s: 15, w: "700", c: TH.pa }); x.globalAlpha = 1; }
    } };

  var EQS = [
    { o: "H₂ + O₂ → H₂O", L: [["H₂", { H: 2 }], ["O₂", { O: 2 }]], Rr: [["H₂O", { H: 2, O: 1 }]] },
    { o: "Al + O₂ → Al₂O₃", L: [["Al", { Al: 1 }], ["O₂", { O: 2 }]], Rr: [["Al₂O₃", { Al: 2, O: 3 }]] },
    { o: "CH₄ + O₂ → CO₂ + H₂O", L: [["CH₄", { C: 1, H: 4 }], ["O₂", { O: 2 }]], Rr: [["CO₂", { C: 1, O: 2 }], ["H₂O", { H: 2, O: 1 }]] },
    { o: "Fe + Cl₂ → FeCl₃", L: [["Fe", { Fe: 1 }], ["Cl₂", { Cl: 2 }]], Rr: [["FeCl₃", { Fe: 1, Cl: 3 }]] }];
  function gcd(a, b) { return b ? gcd(b, a % b) : a; }
  function eqState(S) { var E = EQS[S.e || 0], sp = E.L.concat(E.Rr), cnt = {}, ord = []; sp.forEach(function (s, i) { Object.keys(s[1]).forEach(function (k) { if (!cnt[k]) { cnt[k] = [0, 0]; ord.push(k); } cnt[k][i < E.L.length ? 0 : 1] += s[1][k] * S.co[i]; }); }); var ok = ord.every(function (k) { return cnt[k][0] === cnt[k][1]; }), g = S.co.reduce(gcd); return { E: E, sp: sp, cnt: cnt, ord: ord, ok: ok, min: g === 1 }; }
  FG.l5b = { k: "l5b", h: 230, cap: "Коэффициенттерді «−» және «+» батырмаларымен өзгертіңіз: екі жақтағы әр элемент атомдарының саны тең болуы керек.", ctl: { t: "custom",
      bind: function (S, el2) { S.e = 0;
        function build() { var E = EQS[S.e]; S.co = E.L.concat(E.Rr).map(function () { return 1; });
          el2.innerHTML = '<div class="tbk-eqs">' + EQS.map(function (q, i) { return '<button type="button" data-ee="' + i + '"' + (i === S.e ? ' class="on" aria-pressed="true"' : ' aria-pressed="false"') + ">" + q.o + "</button>"; }).join("") + '</div><div class="tbk-cos">' + E.L.concat(E.Rr).map(function (s, i) { return '<span class="tbk-co"><button type="button" data-c="' + i + '" data-d="-1" aria-label="' + s[0] + ' азайту">−</button><b>' + s[0] + '</b><button type="button" data-c="' + i + '" data-d="1" aria-label="' + s[0] + ' көбейту">+</button></span>'; }).join("") + "</div>"; S.upd(); }
        el2.addEventListener("click", function (e) { var b = e.target.closest("button"); if (!b) return; if (b.hasAttribute("data-ee")) { S.e = +b.getAttribute("data-ee"); build(); return; } var i = +b.getAttribute("data-c"); S.co[i] = Math.max(1, Math.min(9, S.co[i] + +b.getAttribute("data-d"))); S.upd(); });
        setTimeout(build, 0); } },
    draw: function (x, S) {
      if (!S.co) return; var st = eqState(S), E = st.E, parts = [];
      st.sp.forEach(function (s, i) { if (i === E.L.length) parts.push(["→", 0]); else if (i) parts.push(["+", 0]); parts.push([(S.co[i] > 1 ? S.co[i] : "") + "", 1], [s[0], 2]); });
      var w = 0; parts.forEach(function (q) { w += TW(x, q[0], 24, "700") + (q[1] === 0 ? 16 : q[1] === 1 ? 1 : 0); }); var X = 220 - w / 2;
      parts.forEach(function (q) { var pad = q[1] === 0 ? 8 : 0; X += pad; T(x, q[0], X, 32, { s: 24, w: "700", a: "left", c: q[1] === 1 ? TH.pa : TH.ink }); X += TW(x, q[0], 24, "700") + pad + (q[1] === 1 ? 1 : 0); });
      var dl = 0, dr = 0; st.ord.forEach(function (k) { dl += st.cnt[k][0]; dr += st.cnt[k][1]; });
      S.tl = S.tl == null ? 0 : S.tl + (Math.max(-.18, Math.min(.18, (dr - dl) * .03)) - S.tl) * .12;
      var cx = 220, by = 86, Lb = 150, dy = Math.sin(S.tl) * Lb;
      x.strokeStyle = TH.dark ? "#8a96a0" : "#5e6a74"; x.lineWidth = 4; x.beginPath(); x.moveTo(cx - Lb, by + dy); x.lineTo(cx + Lb, by - dy); x.stroke(); x.beginPath(); x.moveTo(cx, by); x.lineTo(cx - 12, by + 22); x.lineTo(cx + 12, by + 22); x.closePath(); x.fillStyle = x.strokeStyle; x.fill();
      st.ord.forEach(function (k, j) { var y = by + 50 + j * 30, eq = st.cnt[k][0] === st.cnt[k][1];
        T(x, String(st.cnt[k][0]), cx - 110, y + dy * .4, { s: 17, w: "700" }); T(x, String(st.cnt[k][1]), cx + 110, y - dy * .4, { s: 17, w: "700" });
        atom(x, cx - 18, y, 9, EC[k] || "#999999"); T(x, k, cx + 8, y + 1, { s: 15, w: "600", a: "left" }); T(x, eq ? "✓" : "≠", cx + 48, y + 1, { s: 16, w: "700", c: eq ? TH.pa : TH.red }); });
      T(x, "сол жақ", cx - 110, by + 30, { s: 12, c: TH.ink2 }); T(x, "оң жақ", cx + 110, by + 30, { s: 12, c: TH.ink2 });
    },
    info: function (S) { if (!S.co) return ""; var st = eqState(S); return st.ok ? (st.min ? "<b>Теңестірілді ✓</b> Әр элемент атомдарының саны екі жақта бірдей." : "Атомдар саны тең, бірақ коэффициенттерді ортақ бөлгішке қысқартуға болады.") : "Әзірге тең емес: «≠» белгісі тұрған элементтердің атомдарын теңестіріңіз."; } };

  var RT = [
    { eq: "C + O₂ → CO₂", d: "Қосылу: екі не бірнеше заттан бір күрделі зат түзіледі.", tk: [["C", -110, 0, 12, 0], ["O", -40, 0, -12, 0], ["O", -10, 0, 36, 0]] },
    { eq: "CaCO₃ → CaO + CO₂ (t°)", d: "Айырылу: бір күрделі заттан бірнеше жаңа зат түзіледі.", tk: [["Ca", -36, 0, -110, 0], ["O", -36, 30, -80, 0], ["C", 6, 0, 70, 0], ["O", 6, -30, 40, 0], ["O", 36, 0, 100, 0]] },
    { eq: "Zn + CuSO₄ → ZnSO₄ + Cu", d: "Орынбасу: жай заттың атомдары күрделі заттағы бір элементтің атомдарын ығыстырады.", tk: [["Zn", -120, 0, -10, 0], ["Cu", -10, 0, 120, 0], ["SO₄", 34, 0, 34, 0]] },
    { eq: "NaOH + HCl → NaCl + H₂O", d: "Алмасу: екі күрделі зат өз құрамдас бөліктерімен алмасады.", tk: [["Na", -120, 0, -120, 0], ["OH", -84, 0, 84, 0], ["H", 50, 0, 50, 0], ["Cl", 84, 0, -84, 0]] }];
  var TKC = { SO4: "#e2c13b", "SO₄": "#e2c13b", OH: "#e46a5e" };
  FG.l5c = { k: "l5c", h: 190, cap: "Реакцияның төрт түрі: атомдар қалай қайта топтасады.", ctl: { t: "opts", o: ["Қосылу", "Айырылу", "Орынбасу", "Алмасу"] },
    draw: function (x, S) {
      var r = RT[S.sel], pr = ease((S.ts - .4) / 1.6), cx = 220, cy = 86;
      r.tk.forEach(function (t) { var X = cx + lerp(t[1], t[3], pr), Y = cy + lerp(t[2], t[4], pr) - Math.sin(pr * Math.PI) * (S.sel === 3 && t[0] !== "Na" && t[0] !== "H" ? (t[0] === "OH" ? 34 : -34) : 0); var rad = t[0].length > 1 ? 19 : (t[0] === "H" ? 12 : 16); atom(x, X, Y, rad, EC[t[0]] || TKC[t[0]] || "#999999", t[0]); });
      T(x, r.eq, cx, 160, { s: 18, w: "700" });
      T(x, pr < .5 ? "реакцияға дейін" : "реакциядан кейін", cx, 22, { s: 13, c: TH.ink2 });
    },
    info: function (S) { return RT[S.sel].d; } };

  FG.l5d = { k: "l5d", h: 210, cap: "Энергетикалық диаграмма: бастапқы заттар мен өнімдердің энергиясы.", ctl: { t: "opts", o: ["Жылу бөлінеді", "Жылу сіңіріледі"] },
    draw: function (x, S) {
      var ex = S.sel === 0, a = ease(S.ts * 1.5), y1 = ex ? 70 : 150, y2 = ex ? 150 : 70, X0 = 40, X1 = 330;
      x.strokeStyle = TH.ink2; x.lineWidth = 1.2; arrow(x, X0, 190, X0, 20, TH.ink2, 1.2); T(x, "энергия", X0 + 8, 24, { s: 12, a: "left", c: TH.ink2 });
      x.strokeStyle = TH.ink; x.lineWidth = 3; x.beginPath(); x.moveTo(60, y1); x.lineTo(150, y1); var e = Math.min(1, a * 1.4); for (var i = 0; i <= 40 * e; i++) { var t = i / 40, X = lerp(150, 260, t), Y = lerp(y1, y2, ease(t)) - Math.sin(t * Math.PI) * 34; x.lineTo(X, Y); } if (e >= 1) x.lineTo(X1, y2); x.stroke();
      T(x, "бастапқы заттар", 105, y1 - 14, { s: 13, c: TH.ink2 }); if (e >= 1) T(x, "өнімдер", 290, y2 - 14, { s: 13, c: TH.ink2 });
      if (a > .8) { arrow(x, 300, y1, 300, y2, ex ? TH.red : TH.blue); T(x, ex ? "+Q" : "−Q", 320, (y1 + y2) / 2, { s: 18, w: "700", a: "left", c: ex ? TH.red : TH.blue }); }
      T(x, ex ? "CH₄ + 2O₂ → CO₂ + 2H₂O + Q" : "CaCO₃ → CaO + CO₂ − Q", 220, 200, { s: 15, w: "600" });
    },
    info: function (S) { return S.sel === 0 ? "<b>Экзотермиялық</b> реакция: өнімдердің энергиясы аз, айырмасы жылу түрінде бөлінеді (жану)." : "<b>Эндотермиялық</b> реакция: өнімдердің энергиясы көп, реакция үшін жылу беру керек (әктасты қыздыру)."; } };

  /* ---- 6-сабақ ---- */
  var CLS = [["Металдар", 58, 168, "Жылтыр, электр мен жылуды жақсы өткізеді: Na, Fe, Cu, Al."], ["Бейметалдар", 170, 168, "Көбі электрді нашар өткізеді: O₂, N₂, S, Cl₂."], ["Оксидтер", 286, 150, "Екі элементтен тұрады, біреуі — тотығу дәрежесі −2 оттек: CaO, CO₂, SO₃."], ["Негіздер", 386, 150, "Металл атомы мен гидроксид топтарынан (OH) тұрады: NaOH, Ca(OH)₂, Cu(OH)₂."], ["Қышқылдар", 286, 196, "Сутек атомдары мен қышқыл қалдығынан тұрады: HCl, H₂SO₄, HNO₃."], ["Тұздар", 386, 196, "Металл атомы мен қышқыл қалдығынан тұрады: NaCl, CaCO₃, CuSO₄."]];
  function box(x, s, X, Y, on, w) { w = Math.max(w || 84, TW(x, s, 13, "600") + 18); x.fillStyle = on ? TH.pa : TH.surf; x.strokeStyle = on ? TH.pa : TH.line; x.lineWidth = 1.3; rr(x, X - w / 2, Y - 15, w, 30, 6); x.fill(); x.stroke(); T(x, s, X, Y + 1, { s: 13, w: "600", c: on ? "#fff" : TH.ink }); }
  FG.l6a = { k: "l6a", h: 225, cap: "Бейорганикалық заттардың жіктелуі. Класты таңдаңыз.", ctl: { t: "opts", o: CLS.map(function (c) { return c[0]; }) },
    draw: function (x, S) {
      x.strokeStyle = TH.line; x.lineWidth = 1.5; x.beginPath(); x.moveTo(220, 34); x.lineTo(115, 96); x.moveTo(220, 34); x.lineTo(336, 96); x.moveTo(115, 96); x.lineTo(58, 168); x.moveTo(115, 96); x.lineTo(170, 168); [[286, 150], [386, 150], [286, 196], [386, 196]].forEach(function (q) { x.moveTo(336, 96); x.lineTo(q[0], q[1]); }); x.stroke();
      box(x, "Бейорганикалық заттар", 220, 30, false, 190); box(x, "Жай заттар", 115, 96, S.sel < 2, 110); box(x, "Күрделі заттар", 336, 96, S.sel >= 2, 120);
      CLS.forEach(function (c, i) { box(x, c[0], c[1], c[2], S.sel === i, 90); });
    },
    info: function (S) { return "<b>" + CLS[S.sel][0] + ".</b> " + CLS[S.sel][3]; } };

  var OXW = [["CaO", "CaO + H₂O → Ca(OH)₂", 1, "негіздік оксид → негіз (сілті)", "s"], ["Na₂O", "Na₂O + H₂O → 2NaOH", 1, "негіздік оксид → сілті", "s"], ["SO₃", "SO₃ + H₂O → H₂SO₄", 0, "қышқылдық оксид → қышқыл", "l"], ["CO₂", "CO₂ + H₂O ⇄ H₂CO₃", 0, "қышқылдық оксид → әлсіз қышқыл", "g"], ["P₂O₅", "P₂O₅ + 3H₂O → 2H₃PO₄", 0, "қышқылдық оксид → қышқыл", "s"]];
  FG.l6b = { k: "l6b", h: 220, cap: "Оксидті лакмусы бар суға саламыз. Лакмус бейтарап суда — күлгін.", ctl: { t: "opts", lab: "Оксид", o: OXW.map(function (o) { return o[0]; }) },
    draw: function (x, S) {
      var o = OXW[S.sel], t = S.ts, pr = ease((t - .8) / 1.4), col = mix("#7d4fa6", o[2] ? "#3d5fc4" : (S.sel === 3 ? "#c9506a" : "#d23a3a"), pr);
      beaker(x, 70, 70, 140, 130, .7, col, false);
      if (o[4] === "g") { for (var b = 0; b < 10; b++) { var yy = 196 - ((t * 50 + b * 16) % 90); if (t < 2.4) { x.strokeStyle = "rgba(255,255,255,.85)"; x.lineWidth = 1; x.beginPath(); x.arc(110 + R(b) * 60, yy, 2.5, 0, 7); x.stroke(); } } x.strokeStyle = TH.glass; x.lineWidth = 2; x.beginPath(); x.moveTo(140, 20); x.lineTo(140, 190); x.stroke(); }
      else for (var i = 0; i < 12; i++) { var py = lerp(30 + R(i) * 20, 150 + R(i + 3) * 40, Math.min(1, t / .8)); if (t < 1.6) atom(x, 110 + R(i + 5) * 60, py, 3.5, o[4] === "l" ? "#dfe6ea" : "#f2f2f2"); }
      beaker(x, 70, 70, 140, 130, 0, "", true);
      T(x, o[1], 330, 90, { s: 16, w: "700" }); T(x, o[3], 330, 120, { s: 13, c: TH.ink2 });
      if (pr > .9) T(x, "лакмус: " + (o[2] ? "көк" : "қызыл"), 330, 156, { s: 15, w: "600", c: o[2] ? TH.blue : TH.red });
    } };

  FG.l6c = { k: "l6c", h: 230, cap: "Колбада 10 мл 0,1 М NaOH және фенолфталеин. Бюреткадан 0,1 М HCl қосамыз.", ctl: { t: "range", lab: "HCl көлемі:", min: 0, max: 20, step: 1, val: 0, fmt: function (v) { return v + " мл"; } },
    init: function (S) { S.v = 0; },
    draw: function (x, S) {
      function pH(V) { var nb = 1 - .1 * V, vt = 10 + V; if (Math.abs(nb) < 1e-9) return 7; return nb > 0 ? 14 + Math.log10(nb / vt) : -Math.log10(-nb / vt); }
      S.v = S.v + (S.val - S.v) * .2; var V = S.v, p = pH(V), pink = Math.max(0, Math.min(1, (p - 8.2) / 1.8));
      x.strokeStyle = TH.glass; x.lineWidth = 2; rr(x, 92, 6, 16, 100, 3); x.stroke(); x.fillStyle = TH.liq; var lv = 1 - V / 20; x.fillRect(94, 8 + 92 * (1 - lv), 12, 92 * lv); x.beginPath(); x.moveTo(100, 106); x.lineTo(100, 120); x.stroke();
      var fl = "rgba(216,27,116," + (.15 + .6 * pink) + ")"; if (pink < .02) fl = TH.liq;
      x.fillStyle = fl; x.beginPath(); x.moveTo(84, 160); x.lineTo(58, 206); x.lineTo(142, 206); x.lineTo(116, 160); x.closePath(); x.fill();
      x.strokeStyle = TH.glass; x.lineWidth = 2; x.beginPath(); x.moveTo(90, 124); x.lineTo(90, 150); x.lineTo(54, 212); x.lineTo(146, 212); x.lineTo(110, 150); x.lineTo(110, 124); x.stroke();
      var gx = 200, gy = 20, gw = 220, gh = 170; x.strokeStyle = TH.line; x.lineWidth = 1; x.strokeRect(gx, gy, gw, gh);
      [0, 7, 14].forEach(function (q) { var y = gy + gh - q / 14 * gh; T(x, String(q), gx - 8, y, { s: 11, c: TH.ink2, a: "right" }); });
      [0, 10, 20].forEach(function (q) { T(x, String(q), gx + q / 20 * gw, gy + gh + 12, { s: 11, c: TH.ink2 }); });
      T(x, "pH", gx + 4, gy + 10, { s: 11, a: "left", c: TH.ink2 }); T(x, "V(HCl), мл", gx + gw, gy + gh + 26, { s: 11, a: "right", c: TH.ink2 });
      x.strokeStyle = TH.pa; x.lineWidth = 2; x.beginPath(); for (var i = 0; i <= 200; i++) { var vv = i / 10, X = gx + vv / 20 * gw, Y = gy + gh - pH(vv) / 14 * gh; if (!i) x.moveTo(X, Y); else x.lineTo(X, Y); } x.stroke();
      var cxp = gx + V / 20 * gw, cyp = gy + gh - p / 14 * gh; x.fillStyle = TH.red; x.beginPath(); x.arc(cxp, cyp, 5, 0, 7); x.fill();
      T(x, "pH = " + num(p, 1), cxp + (V > 14 ? -10 : 10), cyp + (p > 11 ? 16 : -12), { s: 13, w: "700", a: V > 14 ? "right" : "left" });
    },
    info: function (S) { var V = S.val; return V < 10 ? "Сілті әлі артық: фенолфталеин таңқурай түсті. H⁺ + OH⁻ → H₂O" : V === 10 ? "<b>Бейтараптану нүктесі:</b> NaOH + HCl → NaCl + H₂O, pH = 7, ерітінді түссіз." : "Қышқыл артық: ерітінді түссіз, pH 7-ден төмен."; } };

  var CH = [["Ca", 46, 60], ["CaO", 140, 60], ["Ca(OH)₂", 250, 60], ["S", 40, 160], ["SO₂", 120, 160], ["SO₃", 200, 160], ["H₂SO₄", 290, 160], ["CaSO₄", 392, 110]];
  var CHA = [[0, 1, 0], [1, 2, 1], [3, 4, 2], [4, 5, 3], [5, 6, 4], [2, 7, 5], [6, 7, 5]];
  FG.l6d = { k: "l6d", h: 210, cap: "Генетикалық байланыс: металдан тұзға дейін және бейметалдан тұзға дейін.", ctl: { t: "steps", caps: ["2Ca + O₂ → 2CaO — металдан негіздік оксид түзіледі.", "CaO + H₂O → Ca(OH)₂ — негіздік оксидтен негіз (сілті).", "S + O₂ → SO₂ — бейметалдан қышқылдық оксид түзіледі.", "2SO₂ + O₂ ⇄ 2SO₃ (катализатор қатысады).", "SO₃ + H₂O → H₂SO₄ — қышқылдық оксидтен қышқыл.", "Ca(OH)₂ + H₂SO₄ → CaSO₄ + 2H₂O — негіз бен қышқылдан тұз түзіледі."] },
    draw: function (x, S) {
      CHA.forEach(function (a) { var A = CH[a[0]], B = CH[a[1]], on = S.p[a[2]], wa = Math.max(40, TW(x, A[0], 15, "700") + 18) / 2, wb = Math.max(40, TW(x, B[0], 15, "700") + 18) / 2, dx = B[1] - A[1], dy = B[2] - A[2], L = Math.hypot(dx, dy), ux = dx / L, uy = dy / L, sx = A[1] + ux * (Math.abs(ux) > .7 ? wa : 20), sy = A[2] + uy * 18, ex = B[1] - ux * (Math.abs(ux) > .7 ? wb : 20) - (Math.abs(ux) > .7 ? 0 : ux * 30), ey = B[2] - uy * 18; arrow(x, sx, sy, lerp(sx, ex, Math.max(.3, on)), lerp(sy, ey, Math.max(.3, on)), on > .5 ? TH.pa : TH.line, on > .5 ? 2.2 : 1.4); });
      CH.forEach(function (c, i) { var lit = i === 0 || i === 3 || CHA.some(function (a) { return a[1] === i && S.p[a[2]] > .5; }), w = Math.max(40, TW(x, c[0], 15, "700") + 18); x.fillStyle = lit ? TH.surf : TH.box; x.strokeStyle = lit ? TH.pa : TH.line; x.lineWidth = 1.5; rr(x, c[1] - w / 2, c[2] - 17, w, 34, 7); x.fill(); x.stroke(); T(x, c[0], c[1], c[2] + 1, { s: 15, w: "700", c: lit ? TH.ink : TH.ink2 }); });
      T(x, "металл → негіздік оксид → негіз", 150, 24, { s: 12, c: TH.ink2 }); T(x, "бейметалл → қышқылдық оксид → қышқыл", 170, 198, { s: 12, c: TH.ink2 });
    } };

  /* ---- 7-сабақ ---- */
  var AT = [["H", "Сутек", 1, 1], ["He", "Гелий", 2, 4], ["Li", "Литий", 3, 7], ["C", "Көміртек", 6, 12], ["N", "Азот", 7, 14], ["O", "Оттек", 8, 16], ["Na", "Натрий", 11, 23], ["Cl", "Хлор", 17, 35]];
  function shells(Z) { return Z <= 2 ? [Z] : Z <= 10 ? [2, Z - 2] : Z <= 18 ? [2, 8, Z - 10] : [2, 8, 8, Z - 18]; }
  function nucleus(x, X, Y, p, nn, sc) { var tot = p + nn, r = 5.2 * sc; var L = []; for (var j = 0; j < tot; j++) L.push(j); var pc = 0, nc = 0; L.forEach(function (j) { var a = j * 2.399, d = r * 1.05 * Math.sqrt(j), wantP = (pc / Math.max(1, p)) <= (nc / Math.max(1, nn)); var isP = nc >= nn ? true : pc >= p ? false : wantP; if (isP) pc++; else nc++; atom(x, X + Math.cos(a) * d, Y + Math.sin(a) * d, r, isP ? "#d9534f" : "#9aa4ad"); }); }
  function bohr(x, X, Y, Z, A, t, rs, hl) { var sh = shells(Z); sh.forEach(function (n, k) { var R0 = rs[k]; x.strokeStyle = TH.line; x.lineWidth = 1.2; x.setLineDash([4, 4]); x.beginPath(); x.arc(X, Y, R0, 0, 7); x.stroke(); x.setLineDash([]); for (var i = 0; i < n; i++) { var a = i / n * 6.283 + t * (.6 - k * .12); atom(x, X + Math.cos(a) * R0, Y + Math.sin(a) * R0, 4.5, hl && k === sh.length - 1 ? (TH.dark ? "#7fd1c7" : "#0f766e") : "#3b7dd8"); } }); nucleus(x, X, Y, Z, A - Z, A <= 4 ? 1.9 : A <= 16 ? 1.3 : .95); }
  FG.l7a = { k: "l7a", h: 260, cap: "Атомның құрылысы (масштабсыз): ортада ядро, айналасында электрон қабаттары. Қызыл — протон, сұр — нейтрон, көк — электрон.", ctl: { t: "opts", o: AT.map(function (a) { return a[0]; }) },
    draw: function (x, S) {
      var a = AT[S.sel], Z = a[2], A = a[3]; bohr(x, 140, 130, Z, A, S.t, [52, 82, 112]);
      T(x, a[1] + " (" + a[0] + ")", 280, 40, { s: 18, w: "700", a: "left" });
      [["Z = " + Z, TH.ink], ["p⁺ = " + Z, "#d9534f"], ["n⁰ = A − Z = " + A + " − " + Z + " = " + (A - Z), TH.ink2], ["e⁻ = " + Z, "#3b7dd8"], ["қабаттар: " + shells(Z).join(", "), TH.ink]].forEach(function (l, i) { T(x, l[0], 280, 82 + i * 32, { s: 15, w: "600", a: "left", c: l[1] }); });
    } };
  var ISO = [["¹H", 1, 0, "протий"], ["²H", 1, 1, "дейтерий"], ["³H", 1, 2, "тритий, радиоактивті"], ["¹²C", 6, 6, "көміртек-12"], ["¹³C", 6, 7, "көміртек-13"], ["¹⁴C", 6, 8, "көміртек-14, радиоактивті"]];
  FG.l7b = { k: "l7b", h: 170, cap: "Изотоптардың ядросы: протон саны бірдей, нейтрон саны әртүрлі.", ctl: { t: "opts", lab: "Изотоп", o: ISO.map(function (i) { return i[0]; }) },
    draw: function (x, S) { var i = ISO[S.sel]; nucleus(x, 110, 85, i[1], i[2], i[1] === 1 ? 3 : 1.9); T(x, i[0], 260, 40, { s: 24, w: "700", a: "left" }); T(x, i[3], 260, 72, { s: 14, a: "left", c: TH.ink2 }); T(x, "p⁺ = " + i[1] + ",  n⁰ = " + i[2], 260, 108, { s: 16, w: "600", a: "left" }); T(x, "A = " + (i[1] + i[2]), 260, 138, { s: 16, w: "600", a: "left", c: TH.pa }); } };
  var EL20 = "H Сутек|He Гелий|Li Литий|Be Бериллий|B Бор|C Көміртек|N Азот|O Оттек|F Фтор|Ne Неон|Na Натрий|Mg Магний|Al Алюминий|Si Кремний|P Фосфор|S Күкірт|Cl Хлор|Ar Аргон|K Калий|Ca Кальций".split("|").map(function (s) { return s.split(" "); });
  function conf(Z) { var o = [["1s", 2], ["2s", 2], ["2p", 6], ["3s", 2], ["3p", 6], ["4s", 2]], r = [], z = Z; o.forEach(function (q) { if (z > 0) { var k = Math.min(z, q[1]); r.push(q[0] + String(k).split("").map(function (c) { return SUP[c]; }).join("")); z -= k; } }); return r.join(" "); }
  FG.l7c = { k: "l7c", h: 240, cap: "Электрондардың қабаттарда орналасуы. Сыртқы қабаттың электрондары жасыл түспен белгіленген.", ctl: { t: "range", lab: "Реттік нөмір Z:", min: 1, max: 20, step: 1, val: 11, fmt: function (v) { return v + " · " + EL20[v - 1][0]; } },
    draw: function (x, S) { var Z = S.val, e = EL20[Z - 1], sh = shells(Z); bohr(x, 128, 120, Z, 0, S.t * .5, [36, 60, 84, 108], true); x.fillStyle = TH.surf; x.beginPath(); x.arc(128, 120, 20, 0, 7); x.fill(); T(x, e[0], 128, 121, { s: 18, w: "700" });
      T(x, e[1], 262, 46, { s: 18, w: "700", a: "left" }); T(x, "Z = " + Z + ", " + Z + " электрон", 262, 80, { s: 15, a: "left" }); T(x, "қабаттар: " + sh.join(", "), 262, 110, { s: 15, a: "left" }); T(x, conf(Z), 262, 146, { s: 15, w: "600", a: "left", c: TH.pa }); T(x, "сыртқы қабатта: " + sh[sh.length - 1], 262, 180, { s: 15, a: "left" }); T(x, "период: " + sh.length, 262, 208, { s: 15, a: "left", c: TH.ink2 }); } };
  var EN = [["Li", .98], ["Be", 1.57], ["B", 2.04], ["C", 2.55], ["N", 3.04], ["O", 3.44], ["F", 3.98], ["Na", .93], ["Mg", 1.31], ["Al", 1.61], ["Si", 1.9], ["P", 2.19], ["S", 2.58], ["Cl", 3.16]];
  FG.l7d = { k: "l7d", h: 250, cap: "2- және 3-периодтағы элементтер. Электртерістік — Полинг шкаласы бойынша.", ctl: { t: "opts", o: ["Электртерістік", "Сыртқы электрондар"] },
    draw: function (x, S) { var a = ease(S.ts * 2); for (var r = 0; r < 2; r++) { var y0 = 100 + r * 100; T(x, (r + 2) + "-период", 8, y0 - 30, { s: 12, a: "left", c: TH.ink2 }); for (var i = 0; i < 7; i++) { var e = EN[r * 7 + i], X = 70 + i * 52, v = S.sel === 0 ? e[1] / 4 : (i + 1) / 7, h = 62 * v * a; x.fillStyle = mix("#9ec5e8", "#1b6a9c", v); rr(x, X - 15, y0 - h, 30, h, 3); x.fill(); T(x, e[0], X, y0 + 12, { s: 14, w: "600" }); T(x, S.sel === 0 ? num(e[1], 2) : String(i + 1), X, y0 - h - 10, { s: 11, c: TH.ink2 }); } } T(x, "солдан оңға", 50, 238, { s: 12, a: "left", c: TH.pa }); arrow(x, 130, 238, 400, 238, TH.pa, 1.5); },
    info: function (S) { return S.sel === 0 ? "Период бойымен солдан оңға қарай электртерістік <b>артады</b>: бейметалдық қасиет күшейеді." : "Негізгі топша элементтерінде сыртқы қабаттағы электрондар саны топ нөміріне тең."; } };

  /* ---- 8-сабақ ---- */
  var BD = [["H₂", "H", "H", 2.2, 2.2], ["Cl₂", "Cl", "Cl", 3.16, 3.16], ["HCl", "H", "Cl", 2.2, 3.16], ["H₂O (O–H)", "H", "O", 2.2, 3.44], ["NaCl", "Na", "Cl", .93, 3.16]];
  FG.l8a = { k: "l8a", h: 210, cap: "Ортақ электрон жұбы (екі нүкте) электртерістігі үлкен атомға қарай ығысады.", ctl: { t: "opts", o: BD.map(function (b) { return b[0]; }) },
    init: function (S) { S.sp = .5; },
    draw: function (x, S) {
      var b = BD[S.sel], d = b[4] - b[3], ion = d > 1.7, tgt = ion ? 1 : .5 + Math.min(.32, d * .26); S.sp = S.sp + (tgt - S.sp) * .08;
      var A = [120, 96], B = [320, 96], rA = b[1] === "H" ? 26 : b[1] === "Na" ? 30 : 34, rB = b[2] === "H" ? 26 : 34;
      x.fillStyle = TH.dark ? "rgba(127,182,255,.14)" : "rgba(47,111,159,.09)"; x.beginPath(); x.ellipse(lerp(A[0], B[0], S.sp), 96, 70, 40, 0, 0, 7); x.fill();
      el(x, b[1], A[0], A[1], rA); el(x, b[2], B[0], B[1], rB);
      var ex = lerp(A[0] + rA + 6, B[0] - rB - 6, ion ? 1 : (S.sp - .5) / .32 * .5 + .5); if (ion) ex = B[0] + 12; ex = lerp(A[0] + rA + 6, ex, 1);
      var pX = ion ? B[0] + 4 : lerp(A[0], B[0], S.sp); x.fillStyle = TH.dark ? "#ffd166" : "#1d2a33"; [-5, 5].forEach(function (o) { x.beginPath(); x.arc(pX, 96 - (ion ? rB + 10 : 0) + o * (ion ? 0 : 1), 4, 0, 7); x.fill(); if (ion) { x.beginPath(); x.arc(pX + o, 96 - rB - 10, 4, 0, 7); x.fill(); } });
      if (d > 0 && !ion) { T(x, "δ+", A[0], 46, { s: 16, w: "700", c: TH.blue }); T(x, "δ−", B[0], 46, { s: 16, w: "700", c: TH.red }); }
      if (ion) { T(x, "+", A[0] + rA, 62, { s: 20, w: "700", c: TH.blue }); T(x, "−", B[0] + rB, 62, { s: 20, w: "700", c: TH.red }); }
      T(x, "ЭТ = " + num(b[3], 2), A[0], 150, { s: 14, c: TH.ink2 }); T(x, "ЭТ = " + num(b[4], 2), B[0], 150, { s: 14, c: TH.ink2 });
      T(x, "ΔЭТ = " + num(d, 2), 220, 150, { s: 14, w: "600" });
      T(x, d === 0 ? "ковалентті полюссіз байланыс" : ion ? "иондық байланыс" : "ковалентті полюсті байланыс", 220, 186, { s: 17, w: "700", c: TH.pa });
    } };
  function shellAtom(x, X, Y, sh, col, sc) { sh.forEach(function (n, k) { var r = (14 + k * 13) * sc; x.strokeStyle = TH.line; x.lineWidth = 1; x.beginPath(); x.arc(X, Y, r, 0, 7); x.stroke(); for (var i = 0; i < n; i++) { var a = i / n * 6.283 - 1.57; atom(x, X + Math.cos(a) * r, Y + Math.sin(a) * r, 3.4, k === sh.length - 1 ? "#3b7dd8" : "#8fa9c8"); } }); atom(x, X, Y, 8 * sc, col); }
  FG.l8b = { k: "l8b", h: 220, cap: "Натрий мен хлордан иондық байланыстың түзілуі (сызба, масштабсыз).", ctl: { t: "steps", caps: ["Натрий атомы (2, 8, 1) және хлор атомы (2, 8, 7). Сыртқы қабаттарын көріңіз.", "Натрий сыртқы жалғыз электронын хлорға береді.", "Na⁺ (2, 8) және Cl⁻ (2, 8, 8) иондары түзілді: екеуінің де сыртқы қабаты толық.", "Қарама-қарсы зарядты иондар тартылып, кристалдық тор түзеді: NaCl."] },
    draw: function (x, S) {
      var p = S.p;
      if (p[3] < .5) {
        var na = p[2] > .5 ? [2, 8] : [2, 8, 1], cl = p[2] > .5 ? [2, 8, 8] : [2, 8, 7];
        shellAtom(x, 120, 100, na, EC.Na, 1); shellAtom(x, 320, 100, cl, EC.Cl, 1);
        if (p[1] > .02 && p[2] < .5) { var t = Math.min(1, p[1]), ex = lerp(120 + 40, 320 - 40, t), ey = 100 - Math.sin(t * Math.PI) * 50; atom(x, ex, ey, 4.5, "#e8a02a"); }
        T(x, p[2] > .5 ? "Na⁺" : "Na", 120, 176, { s: 18, w: "700" }); T(x, p[2] > .5 ? "Cl⁻" : "Cl", 320, 176, { s: 18, w: "700" });
        if (p[2] > .5) { x.strokeStyle = TH.ink2; x.lineWidth = 1.5; [[120, 52], [320, 52]].forEach(function (q, i) { var r = i ? 52 : 38; x.beginPath(); x.moveTo(q[0] - r + 6, 100 - r); x.lineTo(q[0] - r, 100 - r); x.lineTo(q[0] - r, 100 + r); x.lineTo(q[0] - r + 6, 100 + r); x.moveTo(q[0] + r - 6, 100 - r); x.lineTo(q[0] + r, 100 - r); x.lineTo(q[0] + r, 100 + r); x.lineTo(q[0] + r - 6, 100 + r); x.stroke(); }); }
      } else { x.globalAlpha = Math.min(1, (p[3] - .5) * 2); for (var i = 0; i < 24; i++) { var r2 = Math.floor(i / 6), c = i % 6, n2 = (r2 + c) % 2 === 0; el(x, n2 ? "Na" : "Cl", 100 + c * 48, 40 + r2 * 44, n2 ? 13 : 19); T(x, n2 ? "+" : "−", 100 + c * 48 + (n2 ? 15 : 21), 40 + r2 * 44 - 14, { s: 12, w: "700", c: n2 ? TH.blue : TH.red }); } x.globalAlpha = 1; T(x, "NaCl кристалы", 220, 212, { s: 15, w: "700" }); }
    } };
  FG.l8c = { k: "l8c", h: 200, cap: "Металдағы оң иондар және олардың арасында еркін қозғалатын электрондар.", ctl: { t: "opts", o: ["Кернеу жоқ", "Кернеу бар"] },
    init: function (S) { S.ee = []; for (var i = 0; i < 34; i++) S.ee.push([40 + R(i) * 360, 30 + R(i + 40) * 140, R(i + 80) * 6.28]); },
    draw: function (x, S, dt) {
      for (var r = 0; r < 4; r++) for (var c = 0; c < 8; c++) { var X = 62 + c * 45, Y = 44 + r * 38; atom(x, X, Y, 13, "#b8c0c8"); T(x, "+", X, Y + 1, { s: 14, w: "700", c: "#33414c" }); }
      var v = S.sel === 1;
      S.ee.forEach(function (e, i) { e[2] += (R(i + Math.floor(S.t * 2)) - .5) * .6; var sp = 40; e[0] += (Math.cos(e[2]) * sp + (v ? 70 : 0)) * dt; e[1] += Math.sin(e[2]) * sp * dt; if (e[1] < 24 || e[1] > 172) e[2] = -e[2]; e[1] = Math.max(24, Math.min(172, e[1])); if (e[0] > 412) e[0] = 28; if (e[0] < 28) e[0] = 412; atom(x, e[0], e[1], 3.6, "#3b7dd8"); });
      if (v) { T(x, "−", 14, 100, { s: 22, w: "700", c: TH.blue }); T(x, "+", 426, 100, { s: 22, w: "700", c: TH.red }); arrow(x, 170, 190, 270, 190, TH.pa); T(x, "электрондар ағыны", 280, 190, { s: 12, a: "left", c: TH.pa }); }
    },
    info: function (S) { return S.sel ? "Кернеу берілгенде электрондар бір бағытта ағады: металл электр тогын өткізеді." : "Электрондар барлық иондарға ортақ, ретсіз қозғалады («электрон газы»)."; } };
  FG.l8d = { k: "l8d", h: 220, cap: "Су молекулалары арасындағы сутектік байланыстар (үзік сызық).", ctl: { t: "opts", o: ["Сұйық су", "Мұз"] },
    init: function (S) { S.w = []; for (var i = 0; i < 12; i++) S.w.push({ x: 50 + R(i) * 340, y: 40 + R(i + 20) * 140, a: R(i + 40) * 6.28, vx: (R(i + 7) - .5) * 30, vy: (R(i + 9) - .5) * 30 }); },
    draw: function (x, S, dt) {
      var ice = S.sel === 1, L = [];
      S.w.forEach(function (w, i) { var gx = 70 + (i % 4) * 100 + (Math.floor(i / 4) % 2) * 50, gy = 46 + Math.floor(i / 4) * 64, ga = (i % 2 ? .6 : 3.8) + (Math.floor(i / 4) % 2 ? 1.2 : 0); if (ice) { w.x += (gx - w.x) * Math.min(1, dt * 3); w.y += (gy - w.y) * Math.min(1, dt * 3); w.a += (ga - w.a) * Math.min(1, dt * 3); } else { w.x += w.vx * dt; w.y += w.vy * dt; w.a += dt * .4 * (i % 2 ? 1 : -1); if (w.x < 34 || w.x > 406) w.vx = -w.vx; if (w.y < 30 || w.y > 190) w.vy = -w.vy; }
        var h = 52.25 * Math.PI / 180; L.push({ o: [w.x, w.y], h: [[w.x + Math.cos(w.a - h) * 15, w.y + Math.sin(w.a - h) * 15], [w.x + Math.cos(w.a + h) * 15, w.y + Math.sin(w.a + h) * 15]] }); });
      x.setLineDash([4, 4]); x.strokeStyle = TH.pa; x.lineWidth = 1.5;
      L.forEach(function (m, i) { L.forEach(function (n2, j) { if (i === j) return; m.h.forEach(function (hh) { var d = Math.hypot(hh[0] - n2.o[0], hh[1] - n2.o[1]); if (d < (ice ? 70 : 52)) { x.globalAlpha = Math.max(.2, 1 - d / 70); x.beginPath(); x.moveTo(hh[0], hh[1]); x.lineTo(n2.o[0], n2.o[1]); x.stroke(); } }); }); }); x.setLineDash([]); x.globalAlpha = 1;
      S.w.forEach(function (w) { water(x, w.x, w.y, w.a, 1); });
    },
    info: function (S) { return S.sel ? "Мұзда молекулалар тұрақты торда орналасады; сутектік байланыстар оларды ұстап тұрады." : "Сұйық суда сутектік байланыстар үнемі үзіліп, қайта түзіліп тұрады."; } };

  /* ---- 9-сабақ ---- */
  var OX = [["H₂O", [["H", 2, 1], ["O", 1, -2]]], ["H₂SO₄", [["H", 2, 1], ["S", 1, 6], ["O", 4, -2]]], ["KMnO₄", [["K", 1, 1], ["Mn", 1, 7], ["O", 4, -2]]], ["NH₃", [["N", 1, -3], ["H", 3, 1]]], ["Fe₂O₃", [["Fe", 2, 3], ["O", 3, -2]]], ["H₂O₂", [["H", 2, 1], ["O", 2, -1]]]];
  var SUB = { "1": "", "2": "₂", "3": "₃", "4": "₄" };
  function sgn(v) { return (v > 0 ? "+" : v < 0 ? "−" : "") + Math.abs(v); }
  FG.l9a = { k: "l9a", h: 190, cap: "Әр элементтің тотығу дәрежесі (үстінде) және олардың қосындысы.", ctl: { t: "opts", o: OX.map(function (o) { return o[0]; }) },
    draw: function (x, S) {
      var o = OX[S.sel][1], w = 0; o.forEach(function (q) { w += TW(x, q[0] + SUB[q[1]], 40, "700") + 2; }); var X = 220 - w / 2;
      o.forEach(function (q, i) { var a = ease(S.ts * 3 - i * .35), s2 = q[0] + SUB[q[1]], w1 = TW(x, q[0], 40, "700"); T(x, s2, X, 92, { s: 40, w: "700", a: "left" }); x.globalAlpha = a; T(x, sgn(q[2]), X + w1 / 2, 46, { s: 18, w: "700", c: q[2] > 0 ? TH.red : TH.blue }); x.globalAlpha = 1; X += TW(x, s2, 40, "700") + 2; });
      var a2 = ease(S.ts * 3 - o.length * .35 - .2); x.globalAlpha = a2; T(x, o.map(function (q) { return (q[1] > 1 ? q[1] + "·" : "") + "(" + sgn(q[2]) + ")"; }).join(" + ") + " = 0  ✓", 220, 156, { s: 17, w: "600", c: TH.pa }); x.globalAlpha = 1;
    } };
  FG.l9b = { k: "l9b", h: 250, cap: "Мырыш пластинасы мыс(II) сульфаты ерітіндісінде. Оң жақта — пластина бетінің үлкейтілген сызбасы.", ctl: { t: "steps", caps: ["Пластинада мырыш атомдары Zn⁰, ерітіндіде көк түсті мыс иондары Cu²⁺.", "Мырыш атомы 2 электрон береді де, Zn²⁺ ионы болып ерітіндіге өтеді: Zn⁰ − 2e⁻ → Zn²⁺ (тотығу).", "Cu²⁺ ионы осы 2 электронды қосып алып, мыс атомы болып пластинаға қонады: Cu²⁺ + 2e⁻ → Cu⁰ (тотықсыздану).", "Уақыт өте пластина қызыл-қоңыр мыспен қапталады, ерітіндінің көк түсі бәсеңдейді."] },
    draw: function (x, S) {
      var p = S.p, blue = "rgba(60,130,220," + (.38 - .25 * p[3]) + ")";
      beaker(x, 20, 70, 120, 160, .8, blue, false); x.fillStyle = mix("#9aa4ad", "#b4643a", p[3] * .8); rr(x, 66, 40, 18, 170, 3); x.fill(); beaker(x, 20, 70, 120, 160, 0, "", true);
      x.strokeStyle = TH.line; x.lineWidth = 1; x.beginPath(); x.moveTo(84, 140); x.lineTo(180, 24); x.moveTo(84, 160); x.lineTo(180, 236); x.stroke(); frame(x, 180, 20, 250, 220);
      x.fillStyle = TH.dark ? "#4b5560" : "#cfd5da"; x.fillRect(181, 21, 56, 218);
      for (var i = 0; i < 5; i++) el(x, "Zn", 208, 46 + i * 44, 17, i === 2 ? 1 - Math.min(1, p[1]) : 1);
      var zt = Math.min(1, p[1]); if (zt > .02) { atom(x, lerp(208, 300, zt), 134 - zt * 40, 17, EC.Zn, "Zn²⁺"); }
      if (p[1] > .02 && p[2] < .98) { var et = p[2] > .02 ? p[2] : 0, e0 = [236, 134], e1 = [330, 170]; [0, 1].forEach(function (k) { var X = lerp(e0[0], e1[0] - 14, et), Y = lerp(e0[1] + k * 12, e1[1] + k * 8, et); atom(x, X, Y, 4.5, "#e8a02a"); }); T(x, "2e⁻", 250, 160, { s: 13, w: "700", c: "#c98300" }); }
      var ct = Math.min(1, p[2]); if (ct < .99) atom(x, lerp(360, 250, ct), lerp(180, 180, ct), 16, "#3b7dd8", "Cu²⁺"); if (ct > .5) el(x, "Cu", 250, 180, 16);
      [[390, 60], [400, 210], [340, 100]].forEach(function (q, i) { atom(x, q[0] + Math.sin(S.t + i) * 3, q[1] + Math.cos(S.t * 1.3 + i) * 3, 15, "#3b7dd8", "Cu²⁺"); });
      if (p[3] > .3) for (var j = 0; j < 4; j++) el(x, "Cu", 252, 40 + j * 52, 14, p[3]);
    } };
  FG.l9c = { k: "l9c", h: 230, cap: "Алюминийдің жануы: электрондық баланс әдісімен теңестіру.", ctl: { t: "steps", caps: ["Тотығу дәрежелерін қоямыз: Al⁰ → Al⁺³, O₂⁰ → O⁻². Екі элементтің де дәрежесі өзгерді.", "Электрондық теңдеулер: алюминий 3 электрон береді, бір O₂ молекуласы 4 электрон қосып алады.", "Берілген және алынған электрон саны тең болуы керек: ЕКОЕ(3; 4) = 12. Көбейткіштер: Al — 4, O₂ — 3.", "Коэффициенттерді қоямыз: 4Al + 3O₂ → 2Al₂O₃. Al — тотықсыздандырғыш, O₂ — тотықтырғыш."] },
    draw: function (x, S) {
      var p = S.p;
      T(x, "Al + O₂ → Al₂O₃", 220, 30, { s: 22, w: "700" }); T(x, "0", 162, 10, { s: 12, w: "700", c: TH.ink2 }); T(x, "0", 210, 10, { s: 12, w: "700", c: TH.ink2 }); T(x, "+3", 263, 10, { s: 12, w: "700", c: TH.red }); T(x, "−2", 300, 10, { s: 12, w: "700", c: TH.blue });
      if (p[1] > .02) { x.globalAlpha = p[1]; T(x, "Al⁰ − 3e⁻ → Al⁺³", 60, 86, { s: 18, w: "600", a: "left" }); T(x, "O₂⁰ + 4e⁻ → 2O⁻²", 60, 126, { s: 18, w: "600", a: "left" }); T(x, "тотығу", 296, 86, { s: 12, a: "left", c: TH.ink2 }); T(x, "тотықсыздану", 296, 126, { s: 12, a: "left", c: TH.ink2 }); x.globalAlpha = 1; }
      if (p[2] > .02) { x.globalAlpha = p[2]; x.strokeStyle = TH.line; x.lineWidth = 1.5; x.beginPath(); x.moveTo(250, 70); x.lineTo(250, 142); x.stroke(); T(x, "12", 266, 106, { s: 18, w: "700", a: "left", c: TH.pa }); T(x, "× 4", 432, 86, { s: 16, w: "700", a: "right", c: TH.pa }); T(x, "× 3", 432, 126, { s: 16, w: "700", a: "right", c: TH.pa }); x.globalAlpha = 1; }
      if (p[3] > .02) { x.globalAlpha = p[3]; T(x, "4Al + 3O₂ → 2Al₂O₃", 220, 186, { s: 24, w: "700", c: TH.pa }); T(x, "12 e⁻ беріледі = 12 e⁻ алынады", 220, 216, { s: 13, c: TH.ink2 }); x.globalAlpha = 1; }
    } };

  /* ================= МӘТІН ================= */
  function tbl(no, cap, head, rows) { return '<p class="tbk-tc"><b>' + no + "-кесте.</b> " + cap + '</p><div class="tw"><table class="dt"><thead><tr>' + head.map(function (h) { return "<th>" + h + "</th>"; }).join("") + "</tr></thead><tbody>" + rows.map(function (r) { return "<tr>" + r.map(function (c) { return "<td>" + c + "</td>"; }).join("") + "</tr>"; }).join("") + "</tbody></table></div>"; }
  function bx(k, t, s) { return '<div class="tbk-box ' + k + '"><b>' + t + "</b>" + s + "</div>"; }
  var B = {};
  function ex(tt, giv, fnd, steps, ans) { return '<div class="tbk-ex"><div class="tbk-exh">Есеп шығару үлгісі</div><p class="tbk-ext">' + tt + '</p><p><span class="tbk-k">Берілгені:</span> ' + giv + '<br><span class="tbk-k">Табу керек:</span> ' + fnd + '</p><ol>' + steps.map(function (s) { return "<li><b>" + s[0] + ".</b> " + s[1] + "</li>"; }).join("") + '</ol><p class="tbk-ans"><span class="tbk-k">Жауабы:</span> ' + ans + "</p></div>"; }
  B.l1 = [
    { h: "Зат және дене", tx: "<p>Химия заттарды зерттейді, сондықтан алдымен зат пен дененің айырмасын білу керек. <b>Дене</b> — пішіні мен көлемі бар кез келген нәрсе: стақан, шеге, сым, қасық. <b>Зат</b> — дене неден жасалғаны: шыны, темір, мыс, алюминий.</p><p>Бір заттан әртүрлі дене жасауға болады: темірден шеге де, қасық та, сым да жасалады. Керісінше, бір дене әртүрлі заттан жасалуы мүмкін: қасық темірден, алюминийден немесе ағаштан болады.</p><p>Химия денелерді емес, <b>заттарды</b> зерттейді: олардың құрамын, құрылысын, қасиеттерін және бір-біріне айналуын.</p>" },
    { h: "Заттың қасиеттері", tx: "<p>Затты басқа заттан ажырату үшін оның қасиеттерін қарастырамыз. Негізгі қасиеттер:</p><ul><li><b>агрегаттық күйі</b>: қатты, сұйық немесе газ;</li><li><b>түсі, иісі, дәмі</b>;</li><li><b>балқу және қайнау температурасы</b>, тығыздығы, суда ерігіштігі;</li><li><b>электр өткізгіштігі</b> және жылу өткізгіштігі.</li></ul><p>Әр таза заттың қасиеттері тұрақты. Мысалы, таза су қалыпты қысымда 0 °C-та қатады және 100 °C-та қайнайды.</p>", after: tbl(1, "Үш заттың кейбір қасиеттері (қалыпты қысымда)", ["Қасиеті", "Су", "Темір", "Ас тұзы"], [["Күйі (20 °C)", "сұйық", "қатты", "қатты"], ["Түсі", "түссіз", "сұр, жылтыр", "ақ"], ["Балқу температурасы", "0 °C", "1538 °C", "801 °C"], ["Суда ерігіштігі", "—", "ерімейді", "жақсы ериді"], ["Электр өткізгіштігі", "өте нашар", "жақсы", "қатты күйде өткізбейді"]]) + bx("warn", "Есте сақтаңыз", "Зертханада заттың дәмін татуға болмайды. Иісін тікелей иіскемейді: ыдыстың үстінен қолмен желпіп сезеді.") },
    { h: "Физикалық және химиялық құбылыстар", f3: "ice", fcap: "Мұзды қыздыру: мұз → су → бу. Жүгірткіні жылжытып, «Бөлшектер деңгейі» батырмасымен молекулаларды қараңыз.", tx: "<p>Заттарда болатын кез келген өзгеріс <b>құбылыс</b> деп аталады. Құбылыстар екі түрге бөлінеді.</p><p><b>Физикалық құбылыста</b> жаңа зат түзілмейді: тек заттың күйі, пішіні немесе бөлшектерінің орналасуы өзгереді. Мұздың еруі, судың қайнауы, қанттың суда еруі, шыныны сындыру — физикалық құбылыстар.</p><p>1-суретте мұз қыздырылады. Мұз ериді, су қайнап буға айналады, бірақ үш күйде де зат біреу — су (H₂O). Бөлшектер деңгейінде молекулалардың орналасуы мен қозғалысы ғана өзгереді, молекуланың өзі өзгермейді.</p><p><b>Химиялық құбылыста</b> (химиялық реакцияда) бір заттан басқа, жаңа зат түзіледі: атомдар қайта топтасып, жаңа молекулалар құрайды. Темірдің тот басуы, қағаздың жануы, сүттің ашуы — химиялық құбылыстар.</p><p>Химиялық реакцияны сыртқы белгілерінен байқауға болады (2-кесте).</p>", after: tbl(2, "Химиялық реакцияның белгілері", ["Белгісі", "Мысал"], [["Түстің өзгеруі", "темірдің тот басуы, қанттың күйіп қараюы"], ["Газ бөлінуі", "ас содасына сірке суын қосу"], ["Тұнба түзілуі", "әк суына көмірқышқыл газын жіберу"], ["Жылу мен жарық бөлінуі", "көмірдің, ағаштың жануы"], ["Иістің пайда болуы", "тағамның бұзылуы"]]) + bx("def", "Негізгі өлшем", "Химиялық құбылыста <b>жаңа зат түзіледі</b>. Түстің өзгеруі, газ, жылу — тек сыртқы белгілер; олар физикалық құбылыста да болуы мүмкін. Мысалы, су қайнағанда да көпіршік шығады, бірақ жаңа зат түзілмейді.") + tbl(3, "Физикалық және химиялық құбылыстарды салыстыру", ["Құбылыс", "Түрі", "Неге?"], [["мұздың еруі", "физикалық", "тек күйі өзгерді"], ["темірдің тот басуы", "химиялық", "жаңа зат — Fe₂O₃·nH₂O"], ["қанттың суда еруі", "физикалық", "қант сақталады, буландырса қайта шығады"], ["сүттің ашуы", "химиялық", "сүт қышқылы түзіледі, дәм өзгереді"], ["шыныны сындыру", "физикалық", "пішін ғана өзгерді"], ["отынның жануы", "химиялық", "CO₂ мен H₂O түзіледі, жылу мен жарық бөлінеді"]]) + ex("Шам жанғанда қандай құбылыстар жүреді?", "шам балауызы ериді; сұйық балауыз білікпен көтеріліп буланады; бу жанып, CO₂ мен су түзіледі; төменге аққан балауыз қатады.", "әр құбылыстың түрі.", [["Сұрақ қоямыз", "Әр жағдайда: жаңа зат түзілді ме?"], ["Еру, булану, қату", "Балауыз балауыз күйінде қалды, тек күйі өзгерді: үшеуі де физикалық"], ["Жану", "Балауыз бен оттектен CO₂ мен H₂O түзілді, жарық пен жылу бөлінді: химиялық"]], "еру, булану, қату — физикалық; жану — химиялық.") },
    { h: "Таза заттар және қоспалар", tx: "<p><b>Таза зат</b> бір ғана заттан тұрады және оның қасиеттері тұрақты: дистилденген су, ас тұзы, қант. <b>Қоспа</b> бірнеше заттан тұрады: теңіз суы, ауа, топырақ, сүт.</p><p>Қоспаның құрамындағы заттар өз қасиеттерін сақтайды. Сондықтан қоспаны заттардың қасиеттеріндегі айырмашылықты пайдаланып бөледі (4-кесте).</p>", after: tbl(4, "Қоспаларды бөлу әдістері", ["Әдіс", "Немен бөледі", "Мысал"], [["Сүзу", "ерімейтін қатты затты сұйықтан", "құм мен су"], ["Тұндыру", "ауыр бөлшектерді сұйықтан (тұнғаннан кейін сұйықты абайлап құяды)", "лайлы су"], ["Буландыру", "суда еріген затты судан", "тұзды судан тұз алу"], ["Айдау (дистилляция)", "сұйықты буға айналдырып, буын қайта суытады", "дистилденген су алу"], ["Магнитпен", "магнитке тартылатын затты", "темір ұнтағы мен күкірт"]]) + bx("life", "Өмірде", "Тамақ пісіру, нанның ашуы, жапырақтың сарғаюы, оттың жануы — химиялық құбылыстар. Қардың еруі, судың булануы, тұздың суда еруі — физикалық құбылыстар. Шайды сүзгенде, суды тұндырғанда біз қоспаны бөлеміз.") + bx("def", "Қорытынды", "Химия заттарды және олардың өзгерістерін зерттейді. Жаңа зат түзілсе — химиялық құбылыс, түзілмесе — физикалық құбылыс. Қоспаны заттардың қасиеттеріндегі айырмашылыққа қарап бөледі. Келесі сабақта заттардың неден құралатынын — атом мен молекуланы қарастырамыз.") }];
  B.l1.v2 = 1;
  B.l2 = [
    { h: "Атом және молекула", vz: "mol:H2O,CO2,CH4,NH3", fcap: "Молекулалардың 3D моделі. Айналдырып қараңыз, батырмалармен ауыстырыңыз.", tx: "<p>Заттар өте ұсақ бөлшектерден тұрады. Солардың екі негізгі түрін ажыратайық.</p><p><b>Атом</b> — химиялық жолмен бөлінбейтін ең кіші бөлшек. <b>Молекула</b> — заттың химиялық қасиеттерін сақтайтын ең кіші бөлшек; ол атомдардан құралады.</p><p>Мысалы, су молекуласы H₂O үш атомнан тұрады: екі сутек атомы және бір оттек атомы. Көмірқышқыл газының молекуласы CO₂ — бір көміртек және екі оттек атомы, метан CH₄ — бір көміртек және төрт сутек атомы (1-сурет).</p><p>Барлық зат молекуладан тұрмайды: металдар атомдардан, ал ас тұзы NaCl иондардан құралады.</p>", after: bx("def", "Атом және ион", "Бейтарап атомда электрон саны протон санына (реттік нөмір Z) тең, сондықтан атомның жалпы заряды нөлге тең. Ион түзілгенде ғана электрон саны өзгереді: Na атомында 11 p⁺ және 11 e⁻; бір электрон бергенде 11 p⁺ және 10 e⁻ қалады — Na⁺ ионы түзіледі.") },
    { h: "Химиялық элемент", tx: "<p>Атомдар бір-бірінен ерекшеленеді, сондықтан оларды түрлерге бөлеміз. <b>Химиялық элемент</b> — ядро заряды бірдей атомдардың түрі. Қазір <b>118 элемент</b> белгілі.</p><p>Әр элементтің халықаралық <b>химиялық таңбасы</b> бар. Ол элементтің латынша атауының бас әрпінен, кейде тағы бір әрпінен тұрады: Fe — ferrum (темір), Cu — cuprum (мыс).</p>", after: tbl(1, "Кейбір элементтердің таңбалары", ["Таңбасы", "Атауы", "Оқылуы"], [["H", "сутек", "аш"], ["O", "оттек", "о"], ["C", "көміртек", "цэ"], ["N", "азот", "эн"], ["S", "күкірт", "эс"], ["Na", "натрий", "натрий"], ["Fe", "темір", "феррум"], ["Cu", "мыс", "купрум"]]) + bx("life", "Өмірде", "Химиялық элементтер ағзада да, жер қыртысында да бар: адам ағзасының 65 %-ы оттек, 18 %-ы көміртек, 10 %-ы сутек. Жер қыртысында ең көп элемент — оттек, одан кейін кремний мен алюминий.") },
    { h: "Жай және күрделі заттар", tx: "<p>Заттар құрамындағы элемент санына қарай екі топқа бөлінеді:</p><ul><li><b>жай зат</b> бір элементтің атомдарынан тұрады: O₂, H₂, N₂, Fe, Cu;</li><li><b>күрделі зат</b> (қосылыс) бірнеше элементтің атомдарынан тұрады: H₂O, NaCl, CO₂, H₂SO₄.</li></ul><p>«Элемент» пен «жай зат» ұғымдарын шатастырмаңыз. «Оттек — тыныс алуға қажет газ» деген сөйлемде жай зат O₂ туралы айтылады. Ал «судың құрамында оттек бар» дегенде оттек элементі туралы айтылады. Бір элемент бірнеше жай зат түзуі мүмкін: оттек O₂ және озон O₃.</p>", after: tbl(2, "Негізгі ұғымдарды салыстыру", ["Ұғым", "Анықтама", "Мысал"], [["Атом", "химиялық тұрғыдан бөлінбейтін ең кіші бөлшек", "O, Fe"], ["Молекула", "заттың қасиетін сақтайтын ең кіші бөлшек", "H₂O, O₂"], ["Химиялық элемент", "ядро заряды бірдей атомдардың түрі", "оттек — O"], ["Жай зат", "бір элементтен тұрады", "O₂, O₃, Fe"], ["Күрделі зат", "бірнеше элементтен тұрады", "H₂O, NaCl"]]) },
    { h: "Салыстырмалы атомдық және молекулалық масса", tx: "<p>Атомның массасы өте кіші, сондықтан есептеуде <b>салыстырмалы атомдық масса Aᵣ</b> қолданылады. Ол атом массасының көміртек-12 атомы массасының 1/12 бөлігінен неше есе ауыр екенін көрсетеді. Aᵣ — өлшем бірлігі жоқ шама, мәні периодтық кестеде жазылған (3-кесте).</p><p><b>Салыстырмалы молекулалық масса Mᵣ</b> — молекуладағы барлық атомдардың Aᵣ қосындысы. Әр элементтің Aᵣ мәнін формуладағы атом санына көбейтеміз:</p><div class='tbk-eq'>Mᵣ(H₂O) = 2 · Aᵣ(H) + Aᵣ(O) = 2 · 1 + 16 = 18</div><p>Тағы бір мысал: Mᵣ(H₂SO₄) = 2 · 1 + 32 + 4 · 16 = 98.</p>", after: tbl(3, "Кейбір элементтердің салыстырмалы атомдық массасы (дөңгелектелген)", ["Элемент", "H", "C", "N", "O", "Na", "S", "Cl", "Ca"], [["Aᵣ", "1", "12", "14", "16", "23", "32", "35,5", "40"]]) + ex("Ca(OH)₂-дегі кальцийдің массалық үлесін табыңыз.", "Aᵣ(Ca) = 40, Aᵣ(O) = 16, Aᵣ(H) = 1.", "Mᵣ және ω(Ca).", [["Атомдарды санаймыз", "Жақша сыртындағы 2 саны екеуіне де қатысты: 1 Ca, 2 O, 2 H"], ["Салыстырмалы молекулалық масса", "Mᵣ = 40 + 2 · 16 + 2 · 1 = 74"], ["Массалық үлес", "ω(Ca) = 40 : 74 ≈ 0,54, яғни 54 %"]], "Mᵣ = 74, ω(Ca) ≈ 54 %.") + bx("def", "Қорытынды", "Атомдар химиялық элементтерді құрайды, ал элементтерден жай және күрделі заттар түзіледі. Атомдардың массасын Aᵣ арқылы салыстырамыз, молекуланың массасы — Mᵣ. Келесі сабақта заттардың құрамын формуламен жазуды үйренеміз.") }];
  B.l2.v2 = 1;
  B.l3 = [
    { h: "Химиялық формуланы оқу", tx: "<p><b>Химиялық формула</b> заттың құрамын химиялық таңбалармен көрсетеді. H₂SO₄ формуласында: H — сутек, S — күкірт, O — оттек.</p><p>Таңбаның оң жағындағы төменгі кіші сан — <b>индекс</b>: ол бір молекуладағы осы элемент атомдарының санын көрсетеді. H₂SO₄ молекуласында 2 сутек, 1 күкірт және 4 оттек атомы бар (1 саны жазылмайды).</p><p>Формуланың алдындағы үлкен сан — <b>коэффициент</b>: ол молекулалар санын көрсетеді. 3H₂O — үш су молекуласы; оларда барлығы 3 · 2 = 6 сутек атомы және 3 оттек атомы бар.</p><p>Жақшадағы топтың индексі жақша ішіндегі барлық атомға қатысты: Ca(OH)₂-де 1 кальций, 2 оттек және 2 сутек атомы бар.</p>", after: tbl(1, "Формулаларды оқу", ["Жазу", "Мағынасы", "Атомдар саны"], [["H₂O", "бір су молекуласы", "2 H, 1 O"], ["3H₂O", "үш су молекуласы", "6 H, 3 O"], ["H₂SO₄", "бір күкірт қышқылының молекуласы", "2 H, 1 S, 4 O"], ["Ca(OH)₂", "кальций гидроксиді", "1 Ca, 2 O, 2 H"], ["2CO₂", "екі көмірқышқыл газының молекуласы", "2 C, 4 O"]]) },
    { h: "Валенттілік", vz: "mol:H2O,NH3,CH4,HCl", fcap: "HCl, H₂O, NH₃, CH₄ молекулалары. Әр атомның қанша байланыс түзетінін санаңыз.", tx: "<p>Формуланы дұрыс жазу үшін атомдардың бір-бірімен қосылу қабілетін білу керек. <b>Валенттілік</b> — бір атомның басқа атомдармен түзетін байланыстарының саны. Оны рим цифрымен белгілейді.</p><p>Сутектің валенттілігі әрқашан <b>I</b>, оттектікі әдетте <b>II</b>. Осыларға қарап басқа элементтердің валенттілігін табамыз: HCl-да хлор I, H₂O-да оттек II, NH₃-те азот III, CH₄-те көміртек IV (2-сурет).</p><p>Кейбір элементтердің валенттілігі тұрақты, ал басқаларыныкі айнымалы: темір II немесе III, күкірт II, IV немесе VI болуы мүмкін (2-кесте).</p>", after: tbl(2, "Кейбір элементтердің валенттілігі", ["Валенттілік", "Элементтер"], [["I", "H, Na, K, Ag, Cl (сутекпен және металдармен)"], ["II", "O, Mg, Ca, Ba, Zn"], ["III", "Al, B"], ["IV", "Si"], ["айнымалы", "Fe (II, III), Cu (I, II), C (II, IV), S (II, IV, VI)"]]) },
    { h: "Валенттілік бойынша формула құру", tx: "<p>Екі элементтен тұратын заттың формуласын валенттілік бойынша құруға болады. Ереже: <b>бір элементтің барлық атомдарының валенттілік бірліктерінің қосындысы екінші элементтікіне тең</b>.</p><p>Алюминий оксидінің формуласын құрайық:</p><ol><li>Элементтердің таңбасын жазып, валенттілігін қоямыз: Al(III) және O(II).</li><li>Валенттіліктердің ең кіші ортақ еселігін (ЕКОЕ) табамыз: 3 және 2 → 6.</li><li>ЕКОЕ-ні әр валенттілікке бөлеміз: 6 : 3 = 2 (Al), 6 : 2 = 3 (O).</li><li>Формула: <b>Al₂O₃</b>.</li></ol><p>Тексеру: 2 · III = 6 және 3 · II = 6. Валенттілік бірліктері тең болса, формула дұрыс.</p><p>Керісінше, формула бойынша элементтің валенттілігін табуға да болады.</p>", after: ex("Фосфор(V) оксидінің формуласын құрыңыз және SO₃-тегі күкірттің валенттілігін табыңыз.", "фосфор (V) мен оттек (II); SO₃ қосылысы.", "фосфор оксидінің формуласы; күкірттің валенттілігі.", [["P(V) және O(II)", "Ең кіші ортақ еселік: 5 және 2 → 10"], ["Индекстер", "10 : 5 = 2 (P), 10 : 2 = 5 (O): P₂O₅"], ["SO₃: керісінше", "Үш оттектің валенттілік бірлігі: 3 · II = 6"], ["Күкірт", "Күкірт атомы біреу, барлық 6 бірлік соған тиесілі: S(VI)"]], "P₂O₅; күкірт VI валентті.") + bx("warn", "Есте сақтаңыз", "Формуладағы индекстерді өз бетімен өзгертуге болмайды: H₂O — су, ал H₂O₂ — сутек асқын тотығы, мүлде басқа зат.") + bx("def", "Қорытынды", "Формула заттың құрамын көрсетеді: индекс — атом саны, коэффициент — молекула саны. Валенттілік формуланы дұрыс құрастыруға мүмкіндік береді. Келесі сабақта формула бойынша зат мөлшерін — мольді — есептеуді үйренеміз.") }];
  B.l3.v2 = 1;
  B.l4 = [
    { h: "Зат мөлшері — моль", f: "l4a", tx: "<p>Химиялық реакцияда атомдар мен молекулалар белгілі бір санмен әрекеттеседі. Бірақ олар өте ұсақ, сондықтан бөлшектерді «бума-бума» етіп санайды. Осындай бір бума — <b>моль</b>.</p><p><b>1 моль</b> затта 6,02·10²³ бөлшек (атом, молекула немесе ион) болады. Бұл сан — <b>Авогадро тұрақтысы</b>: Nₐ = 6,02·10²³ моль⁻¹.</p><p>Зат мөлшері n артқанда, бөлшектер саны да, массасы да сонша есе артады <span class='tbk-ref'>(1-сурет)</span>.</p>" },
    { h: "Молярлық масса", f: "l4b", tx: "<p><b>Молярлық масса M</b> — заттың 1 молінің массасы, г/моль. Сан мәні жағынан ол салыстырмалы молекулалық (немесе атомдық) массаға тең: Mᵣ(H₂O) = 18, сондықтан M(H₂O) = 18 г/моль.</p><p>Әртүрлі заттардың 1 молінде бөлшектер саны бірдей, бірақ массасы әртүрлі <span class='tbk-ref'>(2-сурет)</span>: бөлшектердің өзі әртүрлі ауыр.</p>" },
    { h: "Есептеу формулалары", f: "l4c", viz: "molcalc", tx: "<p>Зат мөлшерін масса және бөлшектер саны арқылы табамыз:</p><div class='tbk-eq'>n = m : M &nbsp;&nbsp; n = N : Nₐ</div><p>Формулаларды есте сақтау үшін үшбұрыш сызбасын қолданыңыз <span class='tbk-ref'>(3-сурет)</span>.</p>", after: bx("def", "Мысал", "36 г судағы зат мөлшері: n = 36 : 18 = 2 моль. Молекулалар саны: N = 2 · 6,02·10²³ = 1,204·10²⁴.") },
    { h: "Газдың молярлық көлемі", f: "l4d", tx: "<p>Бірдей жағдайда кез келген газдың 1 молі бірдей көлем алады. <b>Қалыпты жағдайда</b> (0 °C, 101,3 кПа) бұл көлем 22,4 л — <b>молярлық көлем</b> Vₘ.</p><div class='tbk-eq'>n = V : Vₘ</div><p>Көлемі бірдей болғанмен, газдардың массасы әртүрлі <span class='tbk-ref'>(4-сурет)</span>: 1 моль сутек — 2 г, 1 моль көмірқышқыл газы — 44 г.</p>" }];
  B.l5 = [
    { h: "Масса сақталу заңы", f: "l5a", tx: "<p>Химиялық реакцияда атомдар жоғалмайды және жаңадан пайда болмайды, тек қайта топтасады. Сондықтан <b>реакцияға түскен заттардың массасы түзілген заттардың массасына тең</b>. Бұл — масса сақталу заңы (М. В. Ломоносов, А. Лавуазье).</p><p>Заңды тығыз жабылған колбадағы тәжірибемен тексеруге болады <span class='tbk-ref'>(1-сурет)</span>.</p>" },
    { h: "Химиялық теңдеу және оны теңестіру", f: "l5b", tx: "<p><b>Химиялық теңдеу</b> реакцияны формулалармен көрсетеді: сол жақта — бастапқы заттар, оң жақта — өнімдер.</p><p>Масса сақталу заңы бойынша әр элемент атомдарының саны екі жақта бірдей болуы керек. Ол үшін формулалардың алдына <b>коэффициенттер</b> қоямыз, ал индекстерді өзгертпейміз.</p><p>2-суретте коэффициенттерді өзіңіз таңдап, теңдеуді теңестіріп көріңіз.</p>" },
    { h: "Реакция түрлері", f: "l5c", tx: "<p>Заттардың саны мен құрамының өзгеруіне қарай реакцияның төрт түрін ажыратамыз <span class='tbk-ref'>(3-сурет)</span>:</p><ul><li><b>қосылу</b>: A + B → AB;</li><li><b>айырылу</b>: AB → A + B;</li><li><b>орынбасу</b>: A + BC → AC + B;</li><li><b>алмасу</b>: AB + CD → AD + CB.</li></ul>" },
    { h: "Реакцияның жылу эффектісі", f: "l5d", tx: "<p>Реакция кезінде жылу бөлінуі немесе сіңірілуі мүмкін. Жылу бөлінетін реакциялар — <b>экзотермиялық</b> (барлық жану реакциялары). Жылу сіңірілетін реакциялар — <b>эндотермиялық</b> (әктасты қыздырып айыру).</p><p>Жылу мөлшері теңдеуде +Q немесе −Q деп жазылады <span class='tbk-ref'>(4-сурет)</span>.</p>" }];
  B.l6 = [
    { h: "Заттардың жіктелуі", f: "l6a", tx: "<p>Бейорганикалық заттар алдымен <b>жай</b> және <b>күрделі</b> болып бөлінеді. Жай заттар — металдар мен бейметалдар.</p><p>Күрделі заттардың төрт негізгі класы бар: <b>оксидтер, негіздер, қышқылдар, тұздар</b> <span class='tbk-ref'>(1-сурет)</span>. Класты заттың құрамына қарап анықтаймыз.</p>", after: tbl(1, "Күрделі заттардың кластары", ["Класс", "Құрамы", "Мысалдар"], [["Оксидтер", "элемент + оттек (−2)", "CaO, CO₂, Fe₂O₃"], ["Негіздер", "металл + OH топтары", "NaOH, Ca(OH)₂, Fe(OH)₃"], ["Қышқылдар", "сутек + қышқыл қалдығы", "HCl, H₂SO₄, H₃PO₄"], ["Тұздар", "металл + қышқыл қалдығы", "NaCl, CaCO₃, CuSO₄"]]) },
    { h: "Оксидтер", f: "l6b", tx: "<p><b>Оксид</b> — екі элементтен тұратын, біреуі оттек болатын күрделі зат.</p><p>Металдардың оксидтерінің көбі <b>негіздік</b>: сумен әрекеттесіп, негіз түзеді (CaO, Na₂O). Бейметалдардың оксидтері — <b>қышқылдық</b>: сумен қышқыл түзеді (SO₃, CO₂, P₂O₅).</p><p>Түзілген ерітіндінің ортасын лакмуспен анықтаймыз: сілтіде ол көгереді, қышқылда қызарады <span class='tbk-ref'>(2-сурет)</span>.</p>" },
    { h: "Негіздер, қышқылдар және бейтараптану", f: "l6c", tx: "<p><b>Негіз</b> — металл атомы мен гидроксид топтарынан тұратын зат. Суда еритін негіздер — <b>сілтілер</b> (NaOH, KOH, Ca(OH)₂). <b>Қышқыл</b> — сутек атомдары мен қышқыл қалдығынан тұратын зат.</p><p>Қышқыл мен негіз әрекеттескенде тұз бен су түзіледі. Бұл — <b>бейтараптану</b> реакциясы:</p><div class='tbk-eq'>NaOH + HCl → NaCl + H₂O</div><p>3-суретте қышқылды біртіндеп қосып, фенолфталеиннің түсі мен pH-тың өзгеруін бақылаңыз.</p>" },
    { h: "Кластар арасындағы генетикалық байланыс", f: "l6d", tx: "<p>Бір класс заттарынан екінші класс заттарын алуға болады. Металдан оксид, оксидтен негіз алынады. Бейметалдан қышқылдық оксид, одан қышқыл алынады. Негіз бен қышқыл әрекеттесіп, тұз түзеді <span class='tbk-ref'>(4-сурет)</span>.</p><p>Мұндай тізбек кластардың <b>генетикалық байланысы</b> деп аталады.</p>", after: bx("def", "Қорытынды", "Металл → негіздік оксид → негіз; бейметалл → қышқылдық оксид → қышқыл; негіз + қышқыл → тұз + су.") }];
  B.l7 = [
    { h: "Атомның құрамы", f: "l7a", tx: "<p>Атом оң зарядты <b>ядродан</b> және оның айналасындағы <b>электрондардан</b> тұрады. Ядро протондар мен нейтрондардан құралған.</p><ul><li><b>Протон p⁺</b> — заряды +1; саны элементтің реттік нөміріне Z тең.</li><li><b>Нейтрон n⁰</b> — заряды жоқ; саны N = A − Z (A — массалық сан).</li><li><b>Электрон e⁻</b> — заряды −1; бейтарап атомда саны протон санына тең.</li></ul>", after: tbl(1, "Атомды құрайтын бөлшектер", ["Бөлшек", "Заряды", "Массасы (м.а.б.)", "Орны"], [["протон p⁺", "+1", "≈ 1", "ядро"], ["нейтрон n⁰", "0", "≈ 1", "ядро"], ["электрон e⁻", "−1", "≈ 1/1840", "электрон қабаттары"]]) },
    { h: "Изотоптар", f: "l7b", tx: "<p>Бір элементтің атомдарында протон саны әрқашан бірдей, ал нейтрон саны әртүрлі болуы мүмкін. Протон саны бірдей, нейтрон саны әртүрлі атомдар <b>изотоптар</b> деп аталады <span class='tbk-ref'>(2-сурет)</span>.</p><p>Изотоптардың химиялық қасиеттері бірдей, өйткені оларды электрондар анықтайды. Кестедегі Aᵣ — элемент изотоптары массаларының табиғаттағы үлесін ескергендегі орташа мәні; сондықтан Aᵣ(Cl) = 35,5.</p>" },
    { h: "Электрон қабаттары", f: "l7c", viz: "orb3d", tx: "<p>Электрондар ядроның айналасында <b>энергетикалық деңгейлерде</b> (қабаттарда) орналасады. n-деңгейде ең көбі 2n² электрон болады: бірінші деңгейде — 2, екіншіде — 8.</p><p>Әр деңгей деңгейшелерге бөлінеді: s, p, d. Электрондардың орналасуын <b>электрондық формула</b> көрсетеді, мысалы натрий: 1s² 2s² 2p⁶ 3s¹ <span class='tbk-ref'>(3-сурет)</span>.</p><p>Сыртқы қабаттағы электрондар — <b>валенттік электрондар</b>; элементтің химиялық қасиеті соларға байланысты.</p>" },
    { h: "Периодтық заң", f: "l7d", tx: "<p>Д. И. Менделеев 1869 жылы периодтық заңды ашты. Қазіргі тұжырымы: <b>элементтердің қасиеттері атом ядросының зарядына периодты тәуелді</b>.</p><p>Кестедегі көлденең қатар — <b>период</b>: оның нөмірі электрон қабаттарының санына тең. Тік баған — <b>топ</b>: негізгі топшада оның нөмірі сыртқы электрондар санына тең.</p><p>Период бойымен солдан оңға қарай металдық қасиет әлсірейді, бейметалдық қасиет күшейеді. Топ бойымен жоғарыдан төмен металдық қасиет күшейеді <span class='tbk-ref'>(4-сурет)</span>.</p>" }];
  B.l8 = [
    { h: "Электртерістік және ковалентті байланыс", f: "l8a", viz: "mol", tx: "<p><b>Электртерістік (ЭТ)</b> — атомның ортақ электрон жұбын өзіне тарту қабілеті. Ең электртеріс элемент — фтор.</p><p>Бірдей атомдар арасында ортақ жұп ортада тұрады: бұл <b>ковалентті полюссіз</b> байланыс (H₂, Cl₂). Әртүрлі бейметалдар арасында жұп электртерістігі үлкен атомға ығысады: <b>ковалентті полюсті</b> байланыс (HCl, H₂O) <span class='tbk-ref'>(1-сурет)</span>.</p><p>Электртерістіктер айырмасы өте үлкен болса (шамамен 1,7-ден артық), электрон толық ауысып, иондар түзіледі.</p>" },
    { h: "Иондық байланыс", f: "l8b", tx: "<p>Типтік металл мен типтік бейметалл әрекеттескенде металл атомы электрондарын береді де, оң ионға (катионға) айналады. Бейметалл атомы электрондарды қосып алып, теріс ионға (анионға) айналады.</p><p>Қарама-қарсы зарядты иондардың тартылуы — <b>иондық байланыс</b> <span class='tbk-ref'>(2-сурет)</span>. Иондық заттар кристалдық тор түзеді, балқу температурасы жоғары болады.</p>" },
    { h: "Металдық байланыс", f: "l8c", tx: "<p>Металда атомдар сыртқы электрондарын оңай береді. Оң иондардың арасында барлығына ортақ, еркін қозғалатын электрондар болады. Бұл — <b>металдық байланыс</b>.</p><p>Еркін электрондар болғандықтан металдар электр тогын және жылуды жақсы өткізеді <span class='tbk-ref'>(3-сурет)</span>.</p>" },
    { h: "Сутектік байланыс", f: "l8d", viz: "dissoc", tx: "<p>Бір молекуладағы сутек атомы (F, O немесе N атомымен байланысқан) көрші молекуланың электртеріс атомына тартылады. Бұл әлсіз тартылыс — <b>сутектік байланыс</b>.</p><p>Сутектік байланыс судың қайнау температурасын жоғарылатады, ал мұзда молекулаларды бос кеңістігі бар торға орналастырады <span class='tbk-ref'>(4-сурет)</span>. Сондықтан мұз судан жеңіл.</p>", after: tbl(1, "Химиялық байланыстың түрлері", ["Түрі", "Қандай атомдар арасында", "Мысалдар"], [["Ковалентті полюссіз", "бірдей бейметалдар", "H₂, O₂, Cl₂"], ["Ковалентті полюсті", "әртүрлі бейметалдар", "HCl, H₂O, NH₃"], ["Иондық", "металл + бейметалл", "NaCl, CaO, KF"], ["Металдық", "металл атомдары", "Na, Fe, Cu"]]) }];
  B.l9 = [
    { h: "Тотығу дәрежесі", f: "l9a", tx: "<p><b>Тотығу дәрежесі</b> — барлық байланыс иондық деп есептегендегі атомның шартты заряды.</p><ul><li>Жай заттарда тотығу дәрежесі 0: H₂, O₂, Fe.</li><li>Сутек көбіне +1, оттек көбіне −2 (H₂O₂-де −1).</li><li>Молекуладағы тотығу дәрежелерінің қосындысы 0-ге тең.</li></ul><p>Осы ережелермен белгісіз дәрежені табамыз. Мысалы, H₂SO₄-те: 2·(+1) + x + 4·(−2) = 0, бұдан x = +6 <span class='tbk-ref'>(1-сурет)</span>.</p>" },
    { h: "Тотығу және тотықсыздану", f: "l9b", tx: "<p>Кейбір реакцияларда электрондар бір атомнан екіншісіне ауысады. Электрон беру — <b>тотығу</b>, электрон қосып алу — <b>тотықсыздану</b>. Екеуі әрқашан бірге жүреді.</p><p>Электрон беретін зат — <b>тотықсыздандырғыш</b> (өзі тотығады), электрон қосып алатын зат — <b>тотықтырғыш</b> (өзі тотықсызданады).</p><p>Мырыш мыс(II) сульфаты ерітіндісінен мысты ығыстырады <span class='tbk-ref'>(2-сурет)</span>:</p><div class='tbk-eq'>Zn + CuSO₄ → ZnSO₄ + Cu</div>" },
    { h: "Электрондық баланс", f: "l9c", tx: "<p>Тотығу-тотықсыздану реакцияларын <b>электрондық баланс</b> әдісімен теңестіреміз: тотықсыздандырғыш берген электрондар саны тотықтырғыш қосып алған электрондар санына тең болуы керек.</p><ol><li>Тотығу дәрежесі өзгерген элементтерді табамыз.</li><li>Электрондық теңдеулерді жазамыз.</li><li>Берілген және алынған электрондардың ЕКОЕ-сін тауып, көбейткіштерді аламыз.</li><li>Көбейткіштерді коэффициент ретінде теңдеуге қоямыз.</li></ol><p>Мысал — 3-суретте.</p>", after: bx("def", "Есте сақтаңыз", "Тотықсыздандырғыш электрон береді — тотығады. Тотықтырғыш электрон алады — тотықсызданады.") }];

  /* ================= БЕТТІ ҚҰРУ ================= */
  function vizBlock(a, name) { var L = ((LX[a.id] && LX[a.id].add) || []).concat(a.body || []); for (var i = 0; i < L.length; i++) { var b = L[i]; if (b && b.t === "viz" && b.id && b.id.split(":")[0] === name) return b.id; } return null; }
  var VZCAP = { mol: "Молекулалардың 3D моделі: айналдырып қараңыз, батырмалармен ауыстырыңыз.", orb3d: "Атом орбитальдарының пішіні (3D).", molcalc: "Есептегіш: заттың формуласы мен массасын енгізіп, зат мөлшерін табыңыз.", dissoc: "Иондық зат суда: NaCl кристалынан иондардың бөлінуі." };
  function render(A, t, a, prev) {
    var L = t.L, i = L.indexOf(a), sp = L[i - 1], nx = L[i + 1], S = B[a.id], fno = 0, figs = [];
    var h = '<div class="mh"><p class="crumb"><a href="#chem">Химия бөлімдері</a> · <a href="#' + t.id + '">' + t.sh + "</a> · " + (i + 1) + "-сабақ</p><h1>" + fmt(a.t) + '</h1><p class="lead">' + rich(a.lead) + "</p></div>";
    try { h += genKeyH(a); } catch (e) {}
    h += '<nav class="tbk-map" aria-label="Сабақ тараулары">' + S.map(function (s, k) { return '<button type="button" data-go="' + k + '">§ ' + (k + 1) + " · " + s.h + "</button>"; }).join("") + "</nav>";
    S.forEach(function (s, k) {
      h += '<section class="tbk-sec" data-s="' + k + '"><div class="tbk-n">§ ' + (k + 1) + "</div><h2>" + s.h + "</h2>";
      if (S.v2) { var fg = ""; if (s.f3 || s.vz) { fno++; fg = '<figure class="tbk-fl">' + (s.f3 ? '<div class="tbk-3d" data-k="' + s.f3 + '"></div>' : '<div class="viz" data-viz="' + s.vz.split(":")[0] + '" data-p="' + esc(s.vz.split(":").slice(1).join(":")) + '"></div>') + "<figcaption><b>" + fno + "-сурет.</b> " + s.fcap + "</figcaption></figure>"; } h += '<div class="tbk-flow">' + fg + s.tx + (s.after || "") + "</div></section>"; return; }
      if (s.f) { fno++; figs.push(FG[s.f]); h += '<div class="tbk-row' + (k % 2 ? " rev" : "") + '">' + figH(FG[s.f], fno) + '<div class="tbk-txt">' + s.tx + "</div></div>"; }
      else h += '<div class="tbk-txt tbk-wide">' + s.tx + "</div>";
      if (s.viz) { var id = vizBlock(a, s.viz); if (id && VIZ[s.viz]) { fno++; var p = id.split(":"); h += '<figure class="tbk-vz"><div class="viz" data-viz="' + p[0] + '"' + (p[1] ? ' data-p="' + esc(p.slice(1).join(":")) + '"' : "") + "></div><figcaption><b>" + fno + "-сурет.</b> " + (VZCAP[p[0]] || "") + "</figcaption></figure>"; } }
      if (s.after) h += s.after;
      h += "</section>";
    });
    h += '<section class="tbk-end"><p>Сабақ осымен бітті. Енді білгеніңізді тексеріп көріңіз: тест, ойын және өз бетіңізше орындайтын тапсырмалар.</p><button type="button" class="btn pri tbk-go">Өзіңді тексер →</button></section>';
    h += '<div class="gl-links">' + (a.game ? '<a class="btn" href="#' + a.game + '">Тәжірибеде көру →</a>' : "") + (a.more ? '<a class="btn" href="#' + a.more + '">Толығырақ →</a>' : "") + "</div>";
    h += '<nav class="gl-pager" aria-label="Сабақтар">' + (sp ? '<a class="btn" href="#' + t.id + "/" + sp.id + '">← ' + fmt(sp.t) + "</a>" : "<span></span>") + (nx ? '<a class="btn pri" href="#' + t.id + "/" + nx.id + '">' + fmt(nx.t) + " →</a>" : '<a class="btn pri" href="#' + t.id + '">Сабақтар тізіміне</a>') + "</nav>";
    A.classList.remove("tbk-test", "tbk-v3"); A.classList.add("tbk-on"); A.innerHTML = h;
    [].forEach.call(A.querySelectorAll(".tbk-fig"), function (fig, k) { initFig(figs[k], fig); });
    [].forEach.call(A.querySelectorAll(".tbk-3d"), function (d) { if (window.CHB_TB3D) CHB_TB3D.mount(d, d.getAttribute("data-k")); });
    if (S.v2) A.classList.add("tbk-v2"); else A.classList.remove("tbk-v2");
    each(A.querySelectorAll(".viz"), function (el2) { var f = VIZ[el2.getAttribute("data-viz")]; if (f) try { f(el2, el2.getAttribute("data-p") || undefined); } catch (e) {} });
    var map = A.querySelector(".tbk-map"); map.addEventListener("click", function (e) { var b = e.target.closest("[data-go]"); if (!b) return; var sec = A.querySelector('.tbk-sec[data-s="' + b.getAttribute("data-go") + '"]'); if (sec) sec.scrollIntoView({ behavior: RM ? "auto" : "smooth", block: "start" }); });
    A.querySelector(".tbk-go").addEventListener("click", function () { testView(A, t, a, prev); });
  }
  function testView(A, t, a, prev) {
    A.classList.remove("tbk-on", "tbk-v2"); A.classList.add("tbk-test");
    prev(A, t, a);
    var mh = A.querySelector(".mh"), bar = document.createElement("div"); bar.className = "tbk-tbar";
    bar.innerHTML = '<button type="button" class="btn">← Сабаққа оралу</button><h2>Өзіңді тексер: ' + fmt(a.t) + "</h2>";
    if (mh) mh.parentNode.insertBefore(bar, mh); else A.insertBefore(bar, A.firstChild);
    bar.querySelector("button").addEventListener("click", function () { crsLesson(A, t, a); window.scrollTo(0, 0); });
    function show() { [].forEach.call(A.querySelectorAll(".acc-qz"), function (q) { q.classList.add("acc-shown"); }); [].forEach.call(A.querySelectorAll(".acc-b"), function (b) { if (b.closest(".tbk-keep")) b.hidden = false; }); }
    show(); setTimeout(show, 300);
    window.scrollTo(0, 0);
  }

  /* ===== V3: тақырып блоктары (§ жоқ), университет деңгейі ===== */
  var LBL = { def: "Анықтама", law: "Заң", ex: "Мысалдар", rule: "Ереже", warn: "Назар аударыңыз", deep: "Тереңірек", calc: "Есеп шығару үлгісі", frm: "Формула", sum: "Қорытынды", life: "Өмірде", hist: "Тарихы", cmp: "Салыстыру" };
  function D(k, x, o) { o = o || {}; return { k: k, x: x, l: o.l, w: o.w, f3: o.f3, vz: o.vz, cap: o.cap }; }
  function TB(cap, head, rows) { return D("tbl", '<div class="tw"><table class="dt"><thead><tr>' + head.map(function (h) { return "<th>" + h + "</th>"; }).join("") + "</tr></thead><tbody>" + rows.map(function (r) { return "<tr>" + r.map(function (c) { return "<td>" + c + "</td>"; }).join("") + "</tr>"; }).join("") + "</tbody></table></div>", { l: cap, w: 1 }); }
  function CALC(q, giv, steps, ans, w) { return D("calc", '<p class="tbk-q">' + q + "</p>" + (giv ? '<p><span class="tbk-k">Берілгені:</span> ' + giv + "</p>" : "") + "<ol>" + steps.map(function (s) { return "<li>" + s + "</li>"; }).join("") + '</ol><p class="tbk-ans"><span class="tbk-k">Жауабы:</span> ' + ans + "</p>", { w: w }); }
  var V3 = {};
  V3.l1 = [
    { h: "Химия пәні", b: [
      D("def", "<p><b>Химия</b> — заттардың құрамын, құрылысын, қасиеттерін, олардың бір-біріне айналуын және осы айналуларға ілесетін энергия өзгерістерін зерттейтін ғылым.</p>"),
      D("def", "<p><b>Зат</b> — тыныштық массасы бар бөлшектерден (атомдардан, молекулалардан, иондардан) тұратын материя түрі. <b>Дене</b> — заттан тұратын, пішіні мен көлемі бар нысан: шеге, сым, стақан.</p><p>Бір заттан әртүрлі дене жасалады (темірден — шеге, сым), бір дене әртүрлі заттан жасалады (қасық — болат, алюминий, ағаш).</p>", { l: "Зат және дене" }),
      D("ex", "<ul><li><b>бейорганикалық</b> — барлық элементтер мен олардың қосылыстары (көміртек қосылыстарының көбінен басқа);</li><li><b>органикалық</b> — көміртек қосылыстары;</li><li><b>аналитикалық</b> — заттың құрамын анықтау әдістері;</li><li><b>физикалық</b> — реакциялардың энергетикасы, жылдамдығы, тепе-теңдігі;</li><li><b>биохимия</b> — тірі ағзадағы заттар мен процестер.</li></ul>", { l: "Химияның негізгі салалары" }),
      D("deep", "<p>Химияда құбылыс үш деңгейде сипатталады:</p><ul><li><b>макродеңгей</b> — көзге көрінетін қасиеттер (түс, күй, иіс);</li><li><b>микродеңгей</b> — атомдар, молекулалар, иондар және олардың қозғалысы;</li><li><b>символдық деңгей</b> — формулалар, теңдеулер, графиктер.</li></ul><p>Затты түсіну үшін осы үш деңгейді бір-бірімен байланыстыру керек.</p>", { l: "Сипаттаудың үш деңгейі" })] },
    { h: "Заттың қасиеттері", b: [
      D("def", "<p><b>Физикалық қасиеттер</b> зат басқа затқа айналмай-ақ өлшенеді: агрегаттық күйі, түсі, тығыздығы, балқу және қайнау температурасы, ерігіштігі, электр және жылу өткізгіштігі.</p><p><b>Химиялық қасиеттер</b> зат басқа затқа айналғанда ғана көрінеді: жануы, қышқылмен әрекеттесуі, коррозияға ұшырауы.</p>", { l: "Физикалық және химиялық қасиеттер" }),
      D("def", "<p><b>Экстенсивті</b> қасиеттер зат мөлшеріне тәуелді: масса, көлем, жылу сыйымдылығы.</p><p><b>Интенсивті</b> қасиеттер зат мөлшеріне тәуелсіз: тығыздық, балқу температурасы, меншікті жылу сыйымдылығы. Затты интенсивті қасиеттері арқылы анықтайды: 1 г және 1 кг темір 1538 °C-та балқиды.</p>", { l: "Экстенсивті және интенсивті қасиеттер" }),
      TB("1-кесте. Төрт заттың физикалық қасиеттері (101,3 кПа)", ["Зат", "Күйі, 20 °C", "Тығыздығы, г/см³", "t балқу, °C", "t қайнау, °C", "Суда ерігіштігі"], [["Су H₂O", "сұйық", "1,00", "0", "100", "—"], ["Этанол C₂H₅OH", "сұйық", "0,789", "−114", "78,4", "кез келген қатынаста араласады"], ["Ас тұзы NaCl", "қатты", "2,17", "801", "1465", "жақсы ериді"], ["Темір Fe", "қатты", "7,87", "1538", "2862", "ерімейді"]]),
      D("frm", "<div class='tbk-eq'>ρ = m / V</div><p>ρ — тығыздық (г/см³), m — масса (г), V — көлем (см³). 1 см³ = 1 мл.</p>", { l: "Тығыздық" }),
      CALC("Қыры 2 см темір кубының массасы қандай?", "a = 2 см, ρ(Fe) = 7,87 г/см³.", ["V = a³ = 2³ = 8 см³.", "m = ρ · V = 7,87 · 8 = 63,0 г."], "63 г."),
      D("warn", "<p>Зертханада заттың дәмін татуға болмайды. Иісін тікелей иіскемейді: ыдыстың үстінен қолмен желпіп сезеді. Қыздырғанда пробирканың аузын өзіне де, басқаға да бағыттамайды.</p>", { l: "Қауіпсіздік" })] },
    { h: "Агрегаттық күйлер және фазалық ауысулар", b: [
      D("fig", "", { f3: "ice", cap: "Мұзды қыздыру: мұз → су → бу. Жүгірткіні жылжытыңыз, «Бөлшектер деңгейі» батырмасымен молекулаларды қараңыз." }),
      D("def", "<ul><li><b>Қатты күй</b>: бөлшектер тұрақты орындарда (кристалдық торда) тербеледі; пішіні мен көлемі тұрақты.</li><li><b>Сұйық күй</b>: бөлшектер жақын, бірақ бір-бірінің үстімен сырғиды; көлемі тұрақты, пішіні ыдыстікі.</li><li><b>Газ күйі</b>: бөлшектер бір-бірінен алыс, ретсіз жылдам қозғалады; ыдысты толық толтырады, оңай сығылады.</li></ul>", { l: "Үш күй: бөлшектер деңгейі" }),
      D("deep", "<p>Фазалық ауысу кезінде температура тұрақты болады: берілген жылу бөлшектер арасындағы тартылысты жеңуге жұмсалады (1-суреттегі 0 °C пен 100 °C «сатылары»).</p><p>Су үшін: балқу жылуы 6,01 кДж/моль, 100 °C-тағы булану жылуы 40,7 кДж/моль. Булану жылуы шамамен 7 есе үлкен: сұйықта молекулалар әлі бір-біріне тартылып тұр, ал газға өткенде оларды толық ажырату керек.</p>", { l: "Неге температура тұрақты?" }),
      D("deep", "<p>Сұйық оның қаныққан бу қысымы сыртқы қысымға теңескенде қайнайды. Сондықтан қайнау температурасы қысымға тәуелді: 3000 м биіктікте (≈70 кПа) су шамамен 90 °C-та қайнайды, ал қысымды қазанда (≈200 кПа) — шамамен 120 °C-та.</p>", { l: "Қайнау және қысым" }),
      TB("2-кесте. Фазалық ауысулар", ["Ауысу", "Бағыты", "Мысал"], [["Балқу", "қатты → сұйық", "мұздың еруі"], ["Кристалдану (қату)", "сұйық → қатты", "судың мұзға айналуы"], ["Булану, қайнау", "сұйық → газ", "судың қайнауы"], ["Конденсация", "газ → сұйық", "шық, терезедегі тамшылар"], ["Сублимация", "қатты → газ", "«құрғақ мұз» (қатты CO₂), йод"], ["Десублимация", "газ → қатты", "қырау"]]),
      CALC("0 °C-тағы 36 г мұзды ерітуге қанша жылу керек?", "m = 36 г, M(H₂O) = 18 г/моль, ΔH<sub>балқу</sub> = 6,01 кДж/моль.", ["n = m / M = 36 / 18 = 2 моль.", "Q = n · ΔH = 2 · 6,01 = 12,0 кДж."], "12,0 кДж.")] },
    { h: "Физикалық және химиялық құбылыстар", b: [
      D("def", "<p><b>Физикалық құбылыста</b> жаңа зат түзілмейді: заттың күйі, пішіні немесе бөлшектерінің орналасуы ғана өзгереді. Мысалдар: балқу, қайнау, еру, сыну, магниттелу.</p>", { l: "Физикалық құбылыс" }),
      D("def", "<p><b>Химиялық құбылыста</b> (реакцияда) жаңа зат түзіледі: бастапқы заттардағы химиялық байланыстар үзіліп, атомдар қайта топтасып, жаңа байланыстар түзіледі. Атом ядролары өзгермейді — бұл химиялық реакцияның ядролық реакциядан айырмашылығы.</p>", { l: "Химиялық құбылыс" }),
      TB("3-кесте. Химиялық реакцияның сыртқы белгілері", ["Белгісі", "Мысал", "Теңдеуі"], [["Түстің өзгеруі", "мыс бетінің қараюы", "2Cu + O₂ → 2CuO"], ["Газ бөлінуі", "ас содасы + сірке қышқылы", "NaHCO₃ + CH₃COOH → CH₃COONa + H₂O + CO₂↑"], ["Тұнба түзілуі", "әк суына CO₂ жіберу", "Ca(OH)₂ + CO₂ → CaCO₃↓ + H₂O"], ["Жылу мен жарық бөлінуі", "көмірдің жануы", "C + O₂ → CO₂"], ["Иістің пайда болуы", "тағамның шіруі", "—"]]),
      D("warn", "<p>Сыртқы белгі — дәлел емес. Су қайнағанда көпіршік шығады, NH₄NO₃ суда ерігенде ерітінді суиды, бірақ жаңа зат түзілмейді. Негізгі өлшем біреу: <b>жаңа зат түзілді ме?</b></p>", { l: "Белгі мен дәлел" }),
      D("deep", "<p>Құбылыстар энергиясы бойынша да ерекшеленеді. Химиялық реакцияның жылу эффектісі әдетте жүздеген кДж/моль: C + O₂ → CO₂ реакциясында ΔH = −393,5 кДж/моль. Фазалық ауысулардың жылуы әлдеқайда аз: мұздың балқуы 6,01 кДж/моль. Себебі реакцияда молекула ішіндегі берік байланыстар үзіледі.</p>", { l: "Энергия тұрғысынан" }),
      TB("4-кесте. Құбылыстарды салыстыру", ["Құбылыс", "Түрі", "Себебі"], [["мұздың еруі", "физикалық", "H₂O күйі ғана өзгерді"], ["темірдің тот басуы", "химиялық", "жаңа зат — Fe₂O₃·nH₂O"], ["қанттың суда еруі", "физикалық", "буландырса, қант қайта бөлінеді"], ["сүттің ашуы", "химиялық", "сүт қышқылы түзіледі"], ["шыныны сындыру", "физикалық", "пішін ғана өзгерді"], ["отынның жануы", "химиялық", "CO₂ және H₂O түзіледі"]]),
      CALC("Шам жанғанда қандай құбылыстар жүреді?", "балауыз ериді; сұйық балауыз білікпен көтеріліп буланады; бу жанады; аққан балауыз қатады.", ["Әр жағдайда сұрақ: жаңа зат түзілді ме?", "Еру, булану, қату — балауыз өзгермеді, күйі ғана өзгерді: физикалық.", "Жану — балауыз бен оттектен CO₂ мен H₂O түзілді, жарық пен жылу бөлінді: химиялық."], "еру, булану, қату — физикалық; жану — химиялық.", 1)] },
    { h: "Таза заттар және қоспалар", b: [
      D("def", "<p><b>Таза зат</b> бір ғана заттан тұрады, құрамы мен қасиеттері тұрақты: дистилденген су, NaCl, сахароза. <b>Қоспа</b> бірнеше заттан тұрады, әр құрамдас бөлік өз қасиетін сақтайды.</p><p>Таза зат бір температурада балқиды; қоспа температура аралығында балқиды. Бұл — тазалықты тексерудің қарапайым әдісі.</p>", { l: "Таза зат және қоспа" }),
      D("def", "<p><b>Гомогенді</b> қоспада құрамдас бөліктер арасында шекара жоқ, микроскоппен де көрінбейді: ерітінділер, ауа, қорытпалар.</p><p><b>Гетерогенді</b> қоспада бөліктер ажыратылады: құм мен су, топырақ, гранит.</p>", { l: "Қоспа түрлері" }),
      TB("5-кесте. Қоспаларды бөлу әдістері", ["Әдіс", "Қандай айырмашылыққа негізделген", "Мысал"], [["Сүзу", "бөлшек өлшемі", "құм мен су"], ["Тұндыру, центрифугалау", "тығыздық", "лайлы су, қан плазмасы"], ["Буландыру, кристалдау", "ұшқыштық, ерігіштік", "тұзды судан тұз алу"], ["Айдау (дистилляция)", "қайнау температурасы", "дистилденген су, мұнайды айдау"], ["Экстракция", "әр еріткіштегі ерігіштік", "йодты судан бөліп алу"], ["Хроматография", "адсорбциялану қабілеті", "өсімдік пигменттерін бөлу"], ["Магнитпен", "магниттік қасиет", "темір ұнтағы мен күкірт"]]),
      D("deep", "<p>Құрғақ ауаның құрамы (көлемдік үлес): N₂ — 78,08 %, O₂ — 20,95 %, Ar — 0,93 %, CO₂ — шамамен 0,04 %. Ауаны сұйылтып, кейін біртіндеп қыздырып айдау арқылы өнеркәсіпте азот, оттек және аргон алынады.</p>", { l: "Ауа — гомогенді қоспа" }),
      D("sum", "<p>Химия заттарды, олардың қасиеттері мен айналуларын зерттейді. Жаңа зат түзілсе — химиялық құбылыс, түзілмесе — физикалық құбылыс. Фазалық ауысуда температура тұрақты. Қоспа заттардың физикалық қасиеттеріндегі айырмашылыққа қарап бөлінеді.</p>", { w: 1 })] }];
  V3.l2 = [
    { h: "Атом, молекула, ион", b: [
      D("fig", "", { vz: "mol:H2O,CO2,CH4,NH3", cap: "Молекулалардың шар-таяқша моделі. Айналдырып қараңыз, батырмалармен ауыстырыңыз." }),
      D("def", "<p><b>Атом</b> — оң зарядты ядродан және электрондардан тұратын, химиялық жолмен бөлінбейтін бейтарап бөлшек.</p><p><b>Молекула</b> — заттың химиялық қасиеттерін сақтайтын, ковалентті байланыспен біріккен атомдар тобы: H₂O, O₂, CH₄.</p><p><b>Ион</b> — электрон беріп немесе қосып алып, заряд алған атом не атомдар тобы: Na⁺, Cl⁻, SO₄²⁻.</p>", { l: "Негізгі бөлшектер" }),
      D("def", "<p>Бейтарап атомда электрон саны протон санына (реттік нөмір Z) тең. Na атомында 11 p⁺ және 11 e⁻ бар. Бір электрон бергенде 11 p⁺ және 10 e⁻ қалады — Na⁺ ионы түзіледі.</p>", { l: "Атом және ион" }),
      D("deep", "<p>Атом диаметрі шамамен 10⁻¹⁰ м (0,1 нм), ядро диаметрі шамамен 10⁻¹⁵ м: ядро атомнан 100 000 есе кіші, бірақ атом массасының 99,9 %-дан астамы сонда.</p>", { l: "Масштаб" }),
      D("def", "<p>Барлық зат молекуладан тұрмайды:</p><ul><li><b>молекулалық</b> құрылыс — H₂O, CO₂, I₂, қант (балқу температурасы төмен);</li><li><b>иондық</b> құрылыс — NaCl, CaO (иондық тор);</li><li><b>атомдық</b> құрылыс — алмаз, кварц SiO₂ (атомдық тор);</li><li><b>металдық</b> құрылыс — Fe, Cu, Al.</li></ul><p>Молекулалық емес заттардың формуласы <b>формулалық бірлікті</b> көрсетеді: NaCl — Na⁺ мен Cl⁻ иондарының 1 : 1 қатынасы.</p>", { l: "Заттың құрылыс түрлері", w: 1 }),
      D("hist", "<p>Дж. Дальтон (1808) атомдық теорияны ұсынды: заттар атомдардан тұрады; бір элементтің атомдары бірдей; реакцияда атомдар жойылмайды және жаңадан пайда болмайды, тек қайта топтасады. Кейін изотоптар ашылып, «бір элементтің атомдары бірдей» қағидасы нақтыланды: олардың ядро заряды бірдей, ал массасы әртүрлі болуы мүмкін.</p>", { w: 1 })] },
    { h: "Химиялық элемент және изотоптар", b: [
      D("def", "<p><b>Химиялық элемент</b> — ядро заряды (протон саны Z) бірдей атомдардың түрі. Қазір 118 элемент белгілі. Әр элементтің таңбасы латынша атауынан алынады: Fe — ferrum, Cu — cuprum, Ag — argentum.</p>", { l: "Элемент" }),
      D("def", "<p><b>Изотоптар</b> — протон саны бірдей, нейтрон саны әртүрлі атомдар. Белгіленуі: <sup>A</sup><sub>Z</sub>X, мұндағы A — массалық сан (p + n).</p><p>Сутек изотоптары: ¹H (протий), ²H (дейтерий, D), ³H (тритий, T). Көміртек: ¹²C, ¹³C, ¹⁴C. Изотоптардың химиялық қасиеттері бірдей, себебі оларды электрон қабаты анықтайды.</p>", { l: "Изотоптар" }),
      TB("1-кесте. Кейбір элементтердің таңбалары", ["Таңба", "Атауы", "Латынша", "Z"], [["H", "сутек", "hydrogenium", "1"], ["C", "көміртек", "carboneum", "6"], ["N", "азот", "nitrogenium", "7"], ["O", "оттек", "oxygenium", "8"], ["Na", "натрий", "natrium", "11"], ["S", "күкірт", "sulfur", "16"], ["Fe", "темір", "ferrum", "26"], ["Cu", "мыс", "cuprum", "29"], ["Ag", "күміс", "argentum", "47"], ["Au", "алтын", "aurum", "79"]]),
      D("life", "<p>Адам ағзасы массасының 65 %-ы оттек, 18 %-ы көміртек, 10 %-ы сутек. Жер қыртысында ең көп элемент — оттек, одан кейін кремний мен алюминий. ¹⁴C изотопының ыдырауы бойынша археологиялық табылыстардың жасын анықтайды.</p>")] },
    { h: "Жай және күрделі заттар. Аллотропия", b: [
      D("def", "<p><b>Жай зат</b> бір элементтің атомдарынан тұрады: O₂, N₂, Fe, S. <b>Күрделі зат</b> (қосылыс) екі немесе одан көп элементтің атомдарынан тұрады: H₂O, NaCl, H₂SO₄.</p>", { l: "Жай және күрделі заттар" }),
      D("warn", "<p>«Элемент» мен «жай зат» әртүрлі ұғым. «Оттек — тыныс алуға қажет газ» — жай зат O₂ туралы. «Судың құрамында оттек бар» — оттек элементі туралы: суда O₂ молекуласы жоқ.</p>", { l: "Шатастырмаңыз" }),
      D("def", "<p><b>Аллотропия</b> — бір элементтің бірнеше жай зат түзу құбылысы. Аллотропиялық түрөзгерістер молекуласының құрамымен (O₂ және O₃) немесе кристалдық торымен (алмаз және графит) ерекшеленеді.</p><p>Мысалдар: оттек O₂ және озон O₃; көміртек — алмаз, графит, фуллерен C₆₀, графен; фосфор — ақ, қызыл; күкірт — ромбылық, моноклиндік.</p>", { l: "Аллотропия" }),
      TB("2-кесте. Көміртектің екі аллотропиялық түрөзгерісі", ["Қасиеті", "Алмаз", "Графит"], [["Құрылысы", "әр C атомы 4 атоммен байланысқан, кеңістіктік тор", "қабатты: әр C атомы қабатта 3 атоммен байланысқан"], ["Тығыздығы", "3,51 г/см³", "2,26 г/см³"], ["Қаттылығы", "ең қатты табиғи зат", "жұмсақ, қабаттары сырғиды"], ["Электр өткізгіштігі", "өткізбейді", "өткізеді"]]),
      TB("3-кесте. Негізгі ұғымдарды салыстыру", ["Ұғым", "Анықтама", "Мысал"], [["Атом", "химиялық жолмен бөлінбейтін бөлшек", "O, Fe"], ["Молекула", "заттың химиялық қасиетін сақтайтын бөлшек", "H₂O, O₂"], ["Элемент", "ядро заряды бірдей атомдардың түрі", "оттек — O"], ["Жай зат", "бір элементтен тұрады", "O₂, O₃, Fe"], ["Күрделі зат", "бірнеше элементтен тұрады", "H₂O, NaCl"]])] },
    { h: "Атомдық және молекулалық масса", b: [
      D("def", "<p><b>Атомдық масса бірлігі</b> (м.а.б., u) — ¹²C атомы массасының 1/12 бөлігі:</p><div class='tbk-eq'>1 u = 1,6605 · 10⁻²⁷ кг</div><p><b>Салыстырмалы атомдық масса A<sub>r</sub></b> атом массасының 1 u-дан неше есе үлкен екенін көрсетеді. Өлшем бірлігі жоқ.</p>", { l: "Атомдық масса бірлігі" }),
      D("frm", "<p>Кестедегі A<sub>r</sub> — табиғи изотоптардың үлесін ескергендегі орташа мән:</p><div class='tbk-eq'>A<sub>r</sub> = A₁·ω₁ + A₂·ω₂ + …</div><p>ω — изотоптың табиғаттағы үлесі. Сондықтан A<sub>r</sub>(Cl) = 35,45 бүтін сан емес.</p>", { l: "Орташа атомдық масса" }),
      CALC("Хлордың орташа атомдық массасын есептеңіз.", "³⁵Cl — 75,8 %, ³⁷Cl — 24,2 % (массалық сандармен есептейміз).", ["A<sub>r</sub> = 35 · 0,758 + 37 · 0,242.", "A<sub>r</sub> = 26,53 + 8,95 = 35,48."], "≈ 35,5 (дәл изотоп массаларымен — 35,45)."),
      D("frm", "<div class='tbk-eq'>M<sub>r</sub> = Σ n<sub>i</sub> · A<sub>r,i</sub></div><div class='tbk-eq'>ω(Э) = n · A<sub>r</sub>(Э) / M<sub>r</sub> · 100 %</div><p>M<sub>r</sub> — салыстырмалы молекулалық масса, n — формуладағы атом саны, ω(Э) — элементтің массалық үлесі.</p>", { l: "Молекулалық масса және массалық үлес" }),
      TB("4-кесте. Кейбір элементтердің салыстырмалы атомдық массасы (дөңгелектелген)", ["H", "C", "N", "O", "Na", "Mg", "Al", "S", "Cl", "K", "Ca", "Fe", "Cu"], [["1", "12", "14", "16", "23", "24", "27", "32", "35,5", "39", "40", "56", "64"]]),
      CALC("H₂SO₄-тегі элементтердің массалық үлестерін табыңыз.", "A<sub>r</sub>(H) = 1, A<sub>r</sub>(S) = 32, A<sub>r</sub>(O) = 16.", ["M<sub>r</sub> = 2 · 1 + 32 + 4 · 16 = 98.", "ω(H) = 2 / 98 = 2,04 %; ω(S) = 32 / 98 = 32,65 %.", "ω(O) = 64 / 98 = 65,31 %. Тексеру: 2,04 + 32,65 + 65,31 = 100 %."], "H — 2,04 %, S — 32,65 %, O — 65,31 %."),
      CALC("Ca(OH)₂-дегі кальцийдің массалық үлесі қандай?", "A<sub>r</sub>(Ca) = 40, A<sub>r</sub>(O) = 16, A<sub>r</sub>(H) = 1.", ["Жақша сыртындағы 2 саны O мен H-қа қатысты: 1 Ca, 2 O, 2 H.", "M<sub>r</sub> = 40 + 2 · 16 + 2 · 1 = 74.", "ω(Ca) = 40 / 74 = 0,541 = 54,1 %."], "54,1 %."),
      D("sum", "<p>Атом — ядро мен электрондардан тұратын бейтарап бөлшек; ядро заряды бірдей атомдар бір элементті құрайды. Бір элементтен бірнеше жай зат (аллотропия), бірнеше элементтен күрделі зат түзіледі. A<sub>r</sub> — изотоптардың орташа массасы, M<sub>r</sub> — формуладағы A<sub>r</sub> қосындысы.</p>", { w: 1 })] }];
  V3.l3 = [
    { h: "Химиялық формуланың түрлері", b: [
      D("def", "<p><b>Молекулалық формула</b> молекуладағы атомдардың нақты санын көрсетеді: C₆H₁₂O₆, H₂O₂.</p><p><b>Эмпирикалық (қарапайым) формула</b> атомдардың ең кіші бүтін сан қатынасын көрсетеді: глюкоза C₆H₁₂O₆ → CH₂O.</p><p><b>Құрылымдық формула</b> атомдардың қалай байланысқанын көрсетеді: H–O–O–H.</p>", { l: "Формула түрлері" }),
      D("def", "<p><b>Индекс</b> — таңбаның оң жағындағы төменгі сан: бір молекуладағы (формулалық бірліктегі) атом саны.</p><p><b>Коэффициент</b> — формула алдындағы сан: молекулалар саны. 3H₂O — үш молекула, онда 6 H және 3 O.</p><p>Жақшаның индексі жақшадағы барлық атомға қатысты: Ca(OH)₂ — 1 Ca, 2 O, 2 H. Кристаллогидратта нүктеден кейінгі су молекулалары да есептеледі: CuSO₄·5H₂O — 1 Cu, 1 S, 9 O, 10 H.</p>", { l: "Индекс және коэффициент" }),
      TB("1-кесте. Бір заттың әртүрлі формулалары", ["Зат", "Молекулалық", "Эмпирикалық", "Құрылымдық"], [["Су", "H₂O", "H₂O", "H–O–H"], ["Сутек асқын тотығы", "H₂O₂", "HO", "H–O–O–H"], ["Этилен", "C₂H₄", "CH₂", "H₂C=CH₂"], ["Бензол", "C₆H₆", "CH", "алты мүшелі сақина"], ["Глюкоза", "C₆H₁₂O₆", "CH₂O", "тізбек немесе сақина"]])] },
    { h: "Құрам тұрақтылық заңы", b: [
      D("law", "<p><b>Құрам тұрақтылық заңы</b> (Ж. Пруст, 1799): молекулалық құрылысты таза қосылыстың құрамы оның алыну әдісіне тәуелсіз, тұрақты болады.</p><p>Су қалай алынса да, ондағы сутек пен оттектің массалық қатынасы 2 · 1 : 16 = 1 : 8.</p>"),
      D("law", "<p><b>Еселік қатынастар заңы</b> (Дж. Дальтон, 1803): екі элемент бірнеше қосылыс түзсе, бір элементтің бірдей массасына келетін екінші элементтің массалары кіші бүтін сандар қатынасында болады.</p><p>CO және CO₂: 12 г көміртекке 16 г және 32 г оттек келеді, қатынасы 1 : 2.</p>"),
      D("deep", "<p>Құрамы тұрақты қосылыстарды <b>дальтонидтер</b>, ал құрамы белгілі шекте өзгеретін қосылыстарды <b>бертоллидтер</b> дейді. Бертоллидтер — көбіне кристалдық тордағы ақауы бар оксидтер мен сульфидтер: темір(II) оксидінің нақты құрамы шамамен Fe₀,₉₅O. Құрам тұрақтылық заңы молекулалық заттарға толық орындалады.</p>", { l: "Заңның шегі", w: 1 })] },
    { h: "Валенттілік", b: [
      D("fig", "", { vz: "mol:HCl,H2O,NH3,CH4", cap: "HCl, H₂O, NH₃, CH₄. Әр атомның қанша байланыс түзетінін санаңыз: Cl — 1, O — 2, N — 3, C — 4." }),
      D("def", "<p><b>Валенттілік</b> — атомның басқа атомдармен түзетін химиялық байланыстарының (ортақ электрон жұптарының) саны. Рим цифрымен белгіленеді, таңбасы болмайды.</p><p>Сутек әрқашан I валентті, оттек көбіне II. Осыларға қарап басқа элементтердің валенттілігін табамыз: HCl — Cl(I), H₂O — O(II), NH₃ — N(III), CH₄ — C(IV).</p>", { l: "Валенттілік" }),
      D("deep", "<p>Валенттілік пен тотығу дәрежесін шатастырмаңыз. Валенттілік — байланыс саны, таңбасы жоқ. Тотығу дәрежесі — атомның шартты заряды, таңбасы бар.</p><ul><li>H₂O₂: оттек II валентті, тотығу дәрежесі −1;</li><li>N₂: азот III валентті, тотығу дәрежесі 0;</li><li>CH₄: көміртек IV валентті, тотығу дәрежесі −4.</li></ul>", { l: "Валенттілік және тотығу дәрежесі" }),
      D("deep", "<p>Айнымалы валенттіліктің себебі — электрондардың қозған күйге өтуі. Негізгі күйдегі күкіртте екі жұпталмаған электрон бар (II). Электрондар бос 3d-орбитальдарға ауысқанда жұпталмаған электрондар саны 4-ке немесе 6-ға жетеді: SO₂-де S(IV), SO₃ пен H₂SO₄-те S(VI). Оттекте d-орбиталь жоқ, сондықтан ол көбіне II валентті.</p>", { l: "Неге валенттілік өзгереді?" }),
      TB("2-кесте. Элементтердің валенттілігі", ["Валенттілік", "Тұрақты", "Айнымалы (жиі кездесетін мәндері)"], [["I", "H, Li, Na, K, Ag, F", "Cl (I, III, V, VII), Cu (I, II)"], ["II", "O, Be, Mg, Ca, Ba, Zn", "Fe (II, III), C (II, IV), S (II, IV, VI)"], ["III", "B, Al", "N (I, II, III, IV), P (III, V), Cr (II, III, VI)"], ["IV", "Si", "Mn (II, IV, VI, VII), Pb (II, IV)"]])] },
    { h: "Формула құру және формула бойынша есептеу", b: [
      D("rule", "<ol><li>Таңбаларды жазып, үстіне валенттілігін қоямыз: Al(III), O(II).</li><li>Валенттіліктердің ең кіші ортақ еселігін (ЕКОЕ) табамыз: 3 және 2 → 6.</li><li>ЕКОЕ-ні әр валенттілікке бөліп, индекс аламыз: 6 : 3 = 2, 6 : 2 = 3.</li><li>Формула: <b>Al₂O₃</b>. Тексеру: 2 · III = 3 · II = 6.</li></ol>", { l: "Валенттілік бойынша формула құру" }),
      CALC("Фосфор(V) оксидінің формуласын құрыңыз; SO₃-тегі күкірттің валенттілігін табыңыз.", "P(V), O(II); SO₃.", ["ЕКОЕ(5; 2) = 10. Индекстер: 10 : 5 = 2 (P), 10 : 2 = 5 (O) → P₂O₅.", "SO₃: оттектің валенттілік бірлігі 3 · II = 6.", "Күкірт атомы біреу, сондықтан S(VI)."], "P₂O₅; S(VI)."),
      D("rule", "<ol><li>Әр элементтің массалық үлесін (немесе 100 г заттағы массасын) A<sub>r</sub>-ге бөлеміз — атомдардың мольдік қатынасы шығады.</li><li>Барлық санды ең кішісіне бөлеміз.</li><li>Бүтін санға келтіреміз (қажет болса 2, 3-ке көбейтеміз) — эмпирикалық формула.</li><li>M белгілі болса: M / M(эмпирикалық) = k, молекулалық формула = (эмпирикалық)ₖ.</li></ol>", { l: "Құрамы бойынша формула табу" }),
      CALC("Заттың құрамы: C — 40,0 %, H — 6,7 %, O — 53,3 %; M = 180 г/моль. Формуласын табыңыз.", "", ["C : H : O = 40,0/12 : 6,7/1 : 53,3/16 = 3,33 : 6,7 : 3,33.", "Ең кішісіне бөлеміз: 1 : 2 : 1 → эмпирикалық формула CH₂O, M(CH₂O) = 30 г/моль.", "k = 180 / 30 = 6 → (CH₂O)₆ = C₆H₁₂O₆."], "C₆H₁₂O₆ (глюкоза)."),
      D("warn", "<p>Формуладағы индексті өз бетімен өзгертуге болмайды: H₂O — су, H₂O₂ — сутек асқын тотығы, мүлде басқа зат. Теңдеуді теңестіргенде тек коэффициент қойылады.</p>"),
      D("sum", "<p>Формула заттың сапалық және сандық құрамын көрсетеді: индекс — атом саны, коэффициент — молекула саны. Молекулалық заттардың құрамы тұрақты (Пруст заңы). Валенттілік — байланыс саны; ол бойынша бинарлы қосылыстың формуласын құрамыз, ал массалық үлестер бойынша эмпирикалық және молекулалық формуланы табамыз.</p>", { w: 1 })] }];
  function render3(A, t, a, prev) {
    var L = t.L, i = L.indexOf(a), sp = L[i - 1], nx = L[i + 1], S = V3[a.id], fno = 0;
    var h = '<div class="mh"><p class="crumb"><a href="#chem">Химия бөлімдері</a> · <a href="#' + t.id + '">' + t.sh + "</a> · " + (i + 1) + "-сабақ</p><h1>" + fmt(a.t) + '</h1><p class="lead">' + rich(a.lead) + "</p></div>";
    try { h += genKeyH(a); } catch (e) {}
    h += '<nav class="tbk-map" aria-label="Сабақ тақырыптары">' + S.map(function (s, k) { return '<button type="button" data-go="' + k + '">' + s.h + "</button>"; }).join("") + "</nav>";
    S.forEach(function (s, k) {
      var run = [], c = 0; function flush() { if (c % 2 && run.length) run[run.length - 1]._w = 1; run = []; c = 0; }
      s.b.forEach(function (b) { if (b.w) { flush(); return; } if (b.k === "fig") { c += 3; return; } run.push(b); c++; }); flush();
      h += '<section class="tbk-sec tbk-s3" data-s="' + k + '"><h2>' + s.h + '</h2><div class="tbk-g">';
      s.b.forEach(function (b) {
        if (b.k === "fig") { fno++; var p = (b.vz || "").split(":"); h += '<figure class="tbk-b fig">' + (b.f3 ? '<div class="tbk-3d" data-k="' + b.f3 + '"></div>' : '<div class="viz" data-viz="' + p[0] + '" data-p="' + esc(p.slice(1).join(":")) + '"></div>') + "<figcaption><b>" + fno + "-сурет.</b> " + b.cap + "</figcaption></figure>"; return; }
        h += '<div class="tbk-b k-' + b.k + (b.w || b._w ? " w" : "") + '"><div class="tbk-bl">' + (b.l || LBL[b.k] || "") + "</div>" + b.x + "</div>";
      });
      h += "</div></section>";
    });
    h += '<section class="tbk-end"><p>Сабақ осымен бітті. Енді білгеніңізді тексеріп көріңіз: тест, ойын және өз бетіңізше орындайтын тапсырмалар.</p><button type="button" class="btn pri tbk-go">Өзіңді тексер →</button></section>';
    h += '<div class="gl-links">' + (a.game ? '<a class="btn" href="#' + a.game + '">Тәжірибеде көру →</a>' : "") + (a.more ? '<a class="btn" href="#' + a.more + '">Толығырақ →</a>' : "") + "</div>";
    h += '<nav class="gl-pager" aria-label="Сабақтар">' + (sp ? '<a class="btn" href="#' + t.id + "/" + sp.id + '">← ' + fmt(sp.t) + "</a>" : "<span></span>") + (nx ? '<a class="btn pri" href="#' + t.id + "/" + nx.id + '">' + fmt(nx.t) + " →</a>" : '<a class="btn pri" href="#' + t.id + '">Сабақтар тізіміне</a>') + "</nav>";
    A.classList.remove("tbk-test", "tbk-v2"); A.classList.add("tbk-on", "tbk-v3"); A.innerHTML = h;
    [].forEach.call(A.querySelectorAll(".tbk-3d"), function (d) { (function go(n) { if (!d.isConnected) return; if (window.CHB_TB3D) CHB_TB3D.mount(d, d.getAttribute("data-k")); else if (n < 200) setTimeout(function () { go(n + 1); }, 100); })(0); });
    each(A.querySelectorAll(".viz"), function (el2) { var f = VIZ[el2.getAttribute("data-viz")]; if (f) try { f(el2, el2.getAttribute("data-p") || undefined); } catch (e) {} });
    A.querySelector(".tbk-map").addEventListener("click", function (e) { var b = e.target.closest("[data-go]"); if (!b) return; var sec = A.querySelector('.tbk-sec[data-s="' + b.getAttribute("data-go") + '"]'); if (sec) sec.scrollIntoView({ behavior: RM ? "auto" : "smooth", block: "start" }); });
    A.querySelector(".tbk-go").addEventListener("click", function () { A.classList.remove("tbk-v3"); testView(A, t, a, prev); });
  }

  var st = document.createElement("style");
  st.textContent = ".tbk-map{position:sticky;top:var(--tbk-top,0);z-index:5;display:flex;gap:8px;overflow-x:auto;padding:10px 0;margin:8px 0 0;background:var(--bench);border-bottom:1px solid var(--line);scrollbar-width:none}.tbk-map::-webkit-scrollbar{display:none}.tbk-map button{flex:0 0 auto;min-height:40px;padding:0 14px;border-radius:999px;border:1px solid var(--line);background:var(--surface);color:var(--ink2);font:500 14px var(--f-read,inherit);cursor:pointer}.tbk-map button:hover{color:var(--pa);border-color:var(--pa)}"
    + ".tbk-sec{margin:36px 0 0;padding-top:10px;border-top:1px solid var(--line);scroll-margin-top:70px}.tbk-n{font:600 14px var(--f-read,inherit);color:var(--pa);margin-bottom:2px}.tbk-sec>h2{margin:0 0 16px;font-size:24px;line-height:1.3}"
    + ".tbk-row{display:grid;grid-template-columns:minmax(0,430px) minmax(0,1fr);gap:32px;align-items:start}.tbk-row.rev{grid-template-columns:minmax(0,1fr) minmax(0,430px)}.tbk-row.rev .tbk-fig{order:2}"
    + ".tbk-fig,.tbk-vz{margin:0;border:1px solid var(--line);border-radius:8px;background:var(--surface);overflow:hidden}.tbk-fig canvas{display:block;width:100%}.tbk-vz{margin:20px 0 0;max-width:720px}.tbk-vz .viz{margin:0}"
    + ".tbk-fig figcaption,.tbk-vz figcaption{font-size:14px;line-height:1.5;color:var(--ink2);padding:10px 14px;border-top:1px solid var(--line)}.tbk-fig figcaption b,.tbk-vz figcaption b{color:var(--ink)}"
    + ".tbk-ctl{display:flex;flex-wrap:wrap;align-items:center;gap:8px;padding:10px 12px;border-top:1px solid var(--line)}.tbk-ctl button{min-height:40px;min-width:40px;padding:0 12px;border-radius:8px;border:1px solid var(--line);background:var(--surface);color:var(--ink);font:500 14px var(--f-read,inherit);cursor:pointer}.tbk-ctl button:hover{border-color:var(--pa)}.tbk-ctl button.on{border-color:var(--pa);color:var(--pa);font-weight:600;background:var(--pa-soft)}.tbk-ctl button:focus-visible{outline:2px solid var(--pa);outline-offset:2px}"
    + ".tbk-lb{font-size:14px;color:var(--ink2)}.tbk-dots{display:flex;gap:6px;margin-left:auto}.tbk-dots i{width:9px;height:9px;border-radius:50%;background:var(--line)}.tbk-dots i.on{background:var(--pa)}.tbk-rg{display:flex;align-items:center;gap:10px;flex:1 1 240px}.tbk-rg input{flex:1;min-width:120px;accent-color:var(--pa)}.tbk-rg output{font-weight:600;min-width:64px}.tbk-nv{min-width:20px;text-align:center}"
    + ".tbk-eqs,.tbk-cos{display:flex;flex-wrap:wrap;gap:8px;width:100%}.tbk-co{display:inline-flex;align-items:center;gap:6px;padding:2px 6px;border:1px solid var(--line);border-radius:8px}.tbk-co b{min-width:44px;text-align:center}"
    + ".tbk-info{margin:0;padding:10px 14px;border-top:1px solid var(--line);font-size:15px;line-height:1.5;min-height:46px}.tbk-st{color:var(--pa)}"
    + ".tbk-txt p{margin:0 0 12px}.tbk-txt ul,.tbk-txt ol{margin:0 0 12px;padding-left:22px}.tbk-txt li{margin-bottom:6px}.tbk-wide{max-width:760px}.tbk-ref{color:var(--pa);white-space:nowrap}"
    + ".tbk-eq{margin:4px 0 14px;padding:10px 14px;border-radius:8px;background:var(--pa-soft);font-weight:600;font-size:18px}"
    + ".tbk-box{margin:20px 0 0;padding:14px 18px;border:1px solid var(--line);border-left:4px solid var(--pa);border-radius:0 8px 8px 0;background:var(--surface);max-width:860px}.tbk-box>b:first-child{display:block;font-size:13px;text-transform:uppercase;letter-spacing:.04em;margin-bottom:4px;color:var(--pa)}.tbk-box.warn{border-left-color:#c98300}.tbk-box.warn>b:first-child{color:#a86d00}"
    + ".tbk-tc{margin:22px 0 6px;font-size:14px;color:var(--ink2)}.tbk-tc b{color:var(--ink)}.tbk-sec .tw{max-width:860px}"
    + ".tbk-end{margin:44px 0 18px;padding:22px;border:1px solid var(--line);border-radius:8px;background:var(--surface);text-align:center}.tbk-end p{margin:0 0 14px;color:var(--ink2)}"
    + ".tbk-tbar{display:flex;flex-wrap:wrap;align-items:center;gap:14px;margin:6px 0 10px}.tbk-tbar h2{margin:0;font-size:20px}"
    + ".tbk-test .gl-prose>section.acc:not(:has(#lx-gm)),.tbk-test .gl-prose>:not(section):not(.acc-tests):not(.gl-chk):not(:has(#lx-gm)),.tbk-test .lx-nav,.tbk-test .n23-goal,.tbk-test .tp-strip,.tbk-test .gl-key,.tbk-test .acc-tests,.tbk-test .mh>:not(.crumb){display:none!important}.tbk-test .acc-qz{display:block!important}"
    + ".tbk-v2 .tbk-sec{margin:26px 0 0;padding-top:6px}.tbk-v2 .tbk-sec>h2{font-size:22px;margin-bottom:10px}.tbk-flow{display:flow-root}.tbk-flow p{margin:0 0 11px}.tbk-flow ul,.tbk-flow ol{margin:0 0 11px;padding-left:22px}.tbk-flow li{margin-bottom:4px}"
    + ".tbk-fl{float:right;width:min(380px,42%);margin:4px 0 14px 24px;border:1px solid var(--line);border-radius:8px;background:var(--surface);overflow:hidden}.tbk-fl figcaption{font-size:13.5px;line-height:1.45;color:var(--ink2);padding:8px 12px;border-top:1px solid var(--line)}.tbk-fl figcaption b{color:var(--ink)}.tbk-fl .viz{margin:0;border:0;border-radius:0}.tbk-fl .molv{margin:0;border:0;padding:10px 12px 4px;box-shadow:none}.tbk-fl .molv>h3,.tbk-fl .molv>.intro{display:none}.tbk-fl .orb3-w{display:block}.tbk-fl .orb3-c{width:100%;max-width:none}.tbk-fl .orb3-t{padding:8px 2px 4px;font-size:14px}"
    + ".tbk-flow .tw,.tbk-flow .tbk-box,.tbk-flow .tbk-ex,.tbk-flow .tbk-eq{overflow:hidden}.tbk-flow .tw{overflow:auto}.tbk-v2 .tbk-tc{margin:16px 0 6px}.tbk-v2 .tbk-box{margin:14px 0 0;max-width:none}.tbk-v2 .tbk-sec .tw{max-width:none}.tbk-box.life{border-left-color:#5b8f3a}.tbk-box.life>b:first-child{color:#4c7a30}"
    + ".tbk-ex{margin:14px 0 0;border:1px solid var(--line);border-radius:8px;background:var(--surface);padding:12px 16px}.tbk-exh{font:600 13px var(--f-read,inherit);text-transform:uppercase;letter-spacing:.04em;color:var(--pa);margin-bottom:4px}.tbk-ext{font-weight:600;margin:0 0 6px}.tbk-ex p{margin:0 0 6px}.tbk-ex ol{margin:0 0 6px;padding-left:22px}.tbk-ex li{margin-bottom:3px}.tbk-k{color:var(--ink2)}.tbk-ans{padding-top:6px;border-top:1px dashed var(--line)}"
    + "@media(max-width:760px){.tbk-fl{float:none;width:100%;max-width:460px;margin:4px auto 14px}}"
    + ".tbk-s3{margin:28px 0 0;padding-top:14px}.tbk-s3>h2{font-size:22px;margin:0 0 12px}"
    + ".tbk-g{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:12px}"
    + ".tbk-b{min-width:0;background:var(--surface);border:1px solid var(--line);border-left:3px solid var(--bc,var(--line));border-radius:8px;padding:12px 16px;font-size:15.5px;line-height:1.55}.tbk-b.w{grid-column:1/-1}"
    + ".tbk-b p{margin:0 0 8px;max-width:none}.tbk-b li{max-width:none}.tbk-b p:last-child,.tbk-b ul:last-child,.tbk-b ol:last-child{margin-bottom:0}.tbk-b ul,.tbk-b ol{margin:0 0 8px;padding-left:20px}.tbk-b li{margin-bottom:4px}.tbk-b .tw{margin:0;max-width:none}.tbk-b table{font-size:14.5px}.tbk-b .tbk-eq{margin:6px 0 8px;font-size:17px}"
    + ".tbk-bl{font:700 12px var(--f-read,inherit);text-transform:uppercase;letter-spacing:.05em;color:var(--bc,var(--ink2));margin-bottom:6px}"
    + ".k-def,.k-frm,.k-sum,.k-rule{--bc:var(--pa)}.k-law{--bc:#3d6fb6}.k-deep{--bc:#7a5ea8}.k-warn{--bc:#b07800}.k-calc{--bc:#2f7d4f}.k-life{--bc:#5b8f3a}.k-hist{--bc:#8a6d3b}.k-tbl{--bc:var(--line);padding:10px 12px}.k-tbl .tbk-bl{text-transform:none;letter-spacing:0;font-size:14px;color:var(--ink)}"
    + ".tbk-q{font-weight:600}.tbk-k{color:var(--ink2)}.tbk-ans{padding-top:6px;border-top:1px dashed var(--line)}"
    + ".tbk-b.fig{grid-row:span 3;margin:0;padding:0;overflow:hidden;border-left-width:1px}.tbk-b.fig figcaption{font-size:13.5px;line-height:1.45;color:var(--ink2);padding:8px 12px;border-top:1px solid var(--line)}.tbk-b.fig figcaption b{color:var(--ink)}.tbk-b.fig .viz{margin:0;border:0;border-radius:0}.tbk-b.fig .molv{margin:0;border:0;padding:10px 12px 4px;box-shadow:none}.tbk-b.fig .molv>h3,.tbk-b.fig .molv>.intro{display:none}.tbk-b.fig .orb3-w{display:block}.tbk-b.fig .orb3-c{width:100%;max-width:none}.tbk-b.fig .orb3-t{padding:8px 2px 4px;font-size:14px}"
    + "@media(max-width:760px){.tbk-g{grid-template-columns:minmax(0,1fr)}.tbk-b.fig{grid-row:auto}.tbk-b{padding:12px 14px}}"
    + "@media(max-width:860px){.tbk-row,.tbk-row.rev{grid-template-columns:minmax(0,1fr);gap:14px}.tbk-row.rev .tbk-fig{order:0}.tbk-fig{max-width:460px;width:100%;margin:0 auto}.tbk-sec>h2{font-size:21px}}"
    + "@media(prefers-reduced-motion:reduce){.tbk-map button{transition:none}}";
  document.head.appendChild(st);

  var prevL = crsLesson;
  crsLesson = function (A, t, a) {
    if (t && t.id === "gen" && a && V3[a.id]) { try { render3(A, t, a, prevL); return; } catch (e) { console.warn("tbook3", e); A.classList.remove("tbk-on", "tbk-v3"); } }
    if (t && t.id === "gen" && a && B[a.id]) { try { render(A, t, a, prevL); return; } catch (e) { console.warn("tbook", e); A.classList.remove("tbk-on"); } }
    if (A && A.classList) A.classList.remove("tbk-on", "tbk-test", "tbk-v2", "tbk-v3");
    prevL(A, t, a);
  };
  window.CHB_TBK_FG = FG;
  if (/^#gen\/l[1-9](?!\d)/.test(location.hash) && window.chbRR) window.chbRR();
})(0);
/* TBOOK-END */