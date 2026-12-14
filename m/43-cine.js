/* CINE-BEGIN */
/* chembilim · V268: «тірі кадр» — өзі қозғалатын үлкен көріністердің ортақ қозғалтқышы.
   CHB_CINE.frames(host, [{id, h, ps:[[тақырып, мәтін]], eq, tip, aria, ctl, draw(c,S,dt), init(S,el)}])
   Өлшем бірлігі: биіктігі кемінде 480, ені кемінде 400 (S.W, S.H); S.say(i) — i-мәтінді жарықтандыру. */
(function () {
  if (window.CHB_CINE) return;
  var C = {}, SP = {}, ID = 0, NAMES = { ink: "--ink", ink2: "--ink2", line: "--line", pa: "--pa", sf: "--surface", st: "--cn-st", gl: "--cn-gl", hot: "--cn-hot", wt: "--cn-wt", met: "--cn-met" };
  function cl(x, a, b) { return Math.max(a == null ? 0 : a, Math.min(b == null ? 1 : b, x)); }
  function sm(x) { x = cl(x); return x * x * (3 - 2 * x); }
  function seg(t, a, b) { return sm((t - a) / (b - a)); }
  function mix(a, b, k) { return a + (b - a) * k; }
  function calm() { return (window.matchMedia && matchMedia("(prefers-reduced-motion:reduce)").matches) || document.documentElement.classList.contains("look-calm"); }
  var PAL = { O: ["#ff9d8c", "#d4432f", "#7e1c10"], H: ["#ffffff", "#dfe7ee", "#8799a8"], C: ["#8b949c", "#454e57", "#171c21"], N: ["#a9b8ff", "#4a62d8", "#1d2c80"], Cl: ["#c4f0b4", "#57b04a", "#1f5f1b"], Na: ["#d9c2ff", "#8f63d6", "#472590"], Fe: ["#ffd2a6", "#d27a3a", "#71380f"], Ca: ["#c8f5e6", "#45b892", "#125f48"], Ag: ["#ffffff", "#bcc6ce", "#66727c"], S: ["#fff3a8", "#e0bd2e", "#7d6406"], Pt: ["#f5f7f8", "#a9b3bb", "#59646d"], bl: ["#b5dcff", "#3f8fd6", "#134a7d"], A: ["#bfe6de", "#2f9385", "#0c4a41"] };
  function sp(k) { if (SP[k]) return SP[k]; var v = document.createElement("canvas"); v.width = v.height = 128; var g = v.getContext("2d"), p = PAL[k], r = g.createRadialGradient(46, 40, 5, 64, 64, 63); r.addColorStop(0, p[0]); r.addColorStop(.5, p[1]); r.addColorStop(1, p[2]); g.fillStyle = r; g.beginPath(); g.arc(64, 64, 63, 0, 7); g.fill(); return SP[k] = v; }
  function ball(c, k, x, y, r) { if (r > .2) c.drawImage(sp(k), x - r, y - r, 2 * r, 2 * r); }
  function water(c, x, y, r, a) { for (var i = -1; i < 2; i += 2) { var b = a + Math.PI / 2 + i * .912; ball(c, "H", x + Math.cos(b) * r * 1.05, y + Math.sin(b) * r * 1.05, r * .66); } ball(c, "O", x, y, r); }
  function two(c, k, x, y, r, a) { var d = r * .72, u = Math.cos(a || 0) * d, v = Math.sin(a || 0) * d; ball(c, k, x - u, y - v, r); ball(c, k, x + u, y + v, r); }
  function co2(c, x, y, r, a) { var u = Math.cos(a || 0) * r * 1.35, v = Math.sin(a || 0) * r * 1.35; ball(c, "O", x - u, y - v, r); ball(c, "O", x + u, y + v, r); ball(c, "C", x, y, r * .95); }
  function txt(c, t, x, y, s, f, al, w) { c.fillStyle = f || C.ink; c.font = (w || 600) + " " + s + "px " + C.font; c.textAlign = al || "center"; c.fillText(t, x, y); }
  function tag(c, t, x, y, s, f) { c.font = "700 " + s + "px " + C.font; var w = c.measureText(t).width + s; c.fillStyle = C.sf; c.globalAlpha *= .92; rr(c, x - w / 2, y - s * 1.05, w, s * 1.55, 6); c.fill(); c.globalAlpha /= .92; txt(c, t, x, y, s, f, "center", 700); }
  function rr(c, x, y, w, h, r) { c.beginPath(); c.moveTo(x + r, y); c.arcTo(x + w, y, x + w, y + h, r); c.arcTo(x + w, y + h, x, y + h, r); c.arcTo(x, y + h, x, y, r); c.arcTo(x, y, x + w, y, r); c.closePath(); }
  function flame(c, x, y, h, t) { [[1, "rgba(233,120,40,.85)"], [.62, "rgba(255,196,74,.95)"], [.3, "rgba(255,244,205,1)"]].forEach(function (q, i) { var s = h * q[0] * (1 + .07 * Math.sin(t * 9 + i * 2 + x)), w = s * .3, dx = s * .06 * Math.sin(t * 6 + i + x); c.fillStyle = q[1]; c.beginPath(); c.moveTo(x - w, y - w * .7); c.quadraticCurveTo(x - w * .9, y - s * .5, x + dx, y - s); c.quadraticCurveTo(x + w * .9, y - s * .5, x + w, y - w * .7); c.quadraticCurveTo(x, y + w * .7, x - w, y - w * .7); c.fill(); }); }
  function arrow(c, x1, y1, x2, y2, f, w) { var a = Math.atan2(y2 - y1, x2 - x1), h = 10 + (w || 3) * 1.5; c.strokeStyle = c.fillStyle = f; c.lineWidth = w || 3; c.beginPath(); c.moveTo(x1, y1); c.lineTo(x2 - Math.cos(a) * h * .7, y2 - Math.sin(a) * h * .7); c.stroke(); c.beginPath(); c.moveTo(x2, y2); c.lineTo(x2 - Math.cos(a - .42) * h, y2 - Math.sin(a - .42) * h); c.lineTo(x2 - Math.cos(a + .42) * h, y2 - Math.sin(a + .42) * h); c.fill(); }
  function cols() { var s = getComputedStyle(document.documentElement); for (var k in NAMES) C[k] = s.getPropertyValue(NAMES[k]).trim(); }
  new MutationObserver(function () { cols(); LIVE.forEach(function (S) { S.re = 1; }); }).observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme", "data-sty", "data-accent"] });
  if (window.matchMedia) matchMedia("(prefers-color-scheme:dark)").addEventListener("change", function () { cols(); LIVE.forEach(function (S) { S.re = 1; }); });
  var LIVE = [];
  function stage(el, f, ps) {
    var v = document.createElement("canvas"), c = v.getContext("2d"), b = document.createElement("button"), S = { play: !calm(), t: 0, see: false, re: 1, el: el, cfg: f };
    if (calm()) S.t = f.still == null ? 8 : f.still;
    v.setAttribute("role", "img"); v.setAttribute("aria-label", f.aria || f.h); b.type = "button"; b.className = "cn-pp"; el.appendChild(v); el.appendChild(b);
    S.lab = function () { b.textContent = S.play ? "Тоқтату" : "Қосу"; }; S.lab(); b.onclick = function () { S.play = !S.play; S.lab(); S.re = 1; };
    S.go = function () { S.play = true; S.lab(); S.re = 1; };
    S.say = function (i) { if (S.i === i || !ps) return; S.i = i; ps.forEach(function (p, j) { p.classList.toggle("on", j === i); }); };
    function size() { var d = Math.min(2, window.devicePixelRatio || 1), w = el.clientWidth, h = el.clientHeight; if (!w || !h) return; v.width = w * d; v.height = h * d; S.k = Math.min(v.width / 400, v.height / 480); S.W = v.width / S.k; S.H = v.height / S.k; S.re = 1; if (f.size) f.size(S); }
    new ResizeObserver(size).observe(el); size(); C.font = getComputedStyle(el).fontFamily || "sans-serif"; cols();
    new IntersectionObserver(function (e) { S.see = e[e.length - 1].isIntersecting; }, { threshold: .12 }).observe(el);
    if (f.init) f.init(S, el.parentNode);
    LIVE.push(S); var last = 0, seen = 0;
    (function loop(n) {
      if (el.isConnected) seen = 1; else if (seen || n > 60000 + ID) { LIVE.splice(LIVE.indexOf(S), 1); return; }
      requestAnimationFrame(loop); var dt = Math.min(.04, (n - last) / 1000 || 0); last = n; if (!S.see || document.hidden || !S.W) return;
      if (S.play) S.t += dt; if (S.play || S.re) { S.re = 0; c.setTransform(S.k, 0, 0, S.k, 0, (v.height - 480 * S.k) / 2); c.clearRect(0, -S.H, S.W, S.H * 3); c.globalAlpha = 1; c.lineJoin = "round"; f.draw(c, S, S.play ? dt : 0); c.globalAlpha = 1; }
    })(0);
    return S;
  }
  function frames(host, L) {
    return L.map(function (f, i) {
      var s = document.createElement("section"); s.className = "cn-f" + (i % 2 ? " r" : ""); if (f.id) s.id = "cn-" + f.id;
      s.innerHTML = '<div class="cn-st"></div><div class="cn-say"><h2>' + f.h + "</h2>" + (f.ps || []).map(function (p, j) { return '<p class="cn-p' + (j ? "" : " on") + '"><b>' + p[0] + "</b>" + p[1] + "</p>"; }).join("") + (f.ctl || "") + (f.eq ? '<div class="cn-eq">' + f.eq + "</div>" : "") + (f.tip ? '<p class="cn-tip">' + f.tip + "</p>" : "") + "</div>";
      host.appendChild(s); return stage(s.firstChild, f, [].slice.call(s.querySelectorAll(".cn-p")));
    });
  }
  var st = document.createElement("style");
  st.textContent = ":root{--cn-st:#e8f0f3;--cn-gl:#8fa5b3;--cn-hot:#b4481c;--cn-wt:90,160,200;--cn-met:#a9b4bd}:root[data-theme=dark]{--cn-st:#1a252e;--cn-gl:#7d93a1;--cn-hot:#f2945f;--cn-wt:70,140,185;--cn-met:#6d7a85}@media(prefers-color-scheme:dark){:root:not([data-theme]){--cn-st:#1a252e;--cn-gl:#7d93a1;--cn-hot:#f2945f;--cn-wt:70,140,185;--cn-met:#6d7a85}}" +
    ".cn-f{display:grid;grid-template-columns:minmax(0,1.75fr) minmax(0,1fr);gap:32px;align-items:center;margin:0 0 48px;scroll-margin-top:70px}.cn-f.r{grid-template-columns:minmax(0,1fr) minmax(0,1.75fr)}.cn-f.r .cn-st{order:2}.cn-st{position:relative;height:min(74vh,540px);background:var(--cn-st);border-radius:8px;overflow:hidden}.cn-st canvas{width:100%;height:100%;display:block}" +
    ".cn-pp{position:absolute;right:10px;top:10px;min-width:44px;min-height:44px;padding:0 14px;border:1px solid var(--line);border-radius:8px;background:var(--surface);color:var(--ink);font:600 15px var(--f-read,inherit);cursor:pointer}#main .cn-say h2{font:700 24px/1.25 var(--f-read,inherit);margin:0 0 10px;text-wrap:balance}#main .cn-p{margin:0;padding:9px 0;color:var(--ink2);opacity:.62;transition:opacity .3s;font-size:17px;line-height:1.5}#main .cn-p.on{opacity:1;color:var(--ink)}.cn-p b{display:block;font-size:18px}" +
    ".cn-eq{margin:12px 0 0;padding:10px 0;border-top:1px solid var(--line);font-size:18px;font-weight:600;line-height:1.5;overflow-x:auto}#main .cn-tip{margin:6px 0 0;font-size:15px;color:var(--ink2)}.cn-ctl{margin:12px 0 0}.cn-ctl label{display:block;font-size:15px;color:var(--ink2);margin-top:8px}#main .cn-ctl input[type=range]{width:100%;height:44px!important;min-height:44px;-webkit-appearance:auto!important;appearance:auto!important;background:none!important;border:0!important;box-shadow:none!important;padding:0!important;accent-color:var(--pa)!important}.cn-ctl button{min-height:48px;padding:0 16px;margin:0 8px 8px 0;border:1px solid var(--line);border-radius:8px;background:var(--surface);color:var(--ink);font:600 16px var(--f-read,inherit);cursor:pointer}.cn-ctl button.on{border-color:var(--pa);color:var(--pa)}" +
    ".cn-pp:focus-visible,.cn-ctl :focus-visible{outline:2px solid var(--pa);outline-offset:2px}@media(max-width:1000px){.cn-f,.cn-f.r{grid-template-columns:minmax(0,1fr);gap:12px;margin-bottom:40px}.cn-f.r .cn-st{order:0}.cn-st{height:min(62vh,460px)}}@media(max-width:700px){.cn-st{height:min(56vh,430px);margin:0 -16px;border-radius:0}#main .cn-say h2{font-size:21px}#main .cn-p{padding:6px 0}}";
  document.head.appendChild(st);
  window.CHB_CINE = { C: C, cl: cl, sm: sm, seg: seg, mix: mix, calm: calm, ball: ball, water: water, two: two, co2: co2, txt: txt, tag: tag, rr: rr, flame: flame, arrow: arrow, stage: stage, frames: frames, live: LIVE };
})();
/* CINE-END */