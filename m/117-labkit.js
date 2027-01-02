/* LABKIT-BEGIN */
/* chembilim · LABKIT (V345): зертхананың нақты дыбыстары (әрқайсысы 3 нұсқадан) және өлшеп құю құралы (мензурка, тамшуыр). */
(function boot(n) {
  if (window.LABKIT) return;
  if (!window.L3MECH || typeof window.sfx !== "function" || typeof window.l3add !== "function") { if ((n || 0) < 900) setTimeout(function () { boot((n || 0) + 1); }, 80); return; }
  var K = window.LABKIT = {}, rnd = Math.random;
  function lab() { return document.querySelector(".l3.nu"); }
  function here() { return !!lab() || !!document.querySelector(".ld"); }

  /* ================= дыбыс ================= */
  var N = { pour: 3, drop: 3, glass: 3, fizz: 3, burn: 3, swirl: 3, rod: 3, motor: 3, click: 3, plop: 3, wear: 3, boil: 3, cap: 3, air: 1 }, BUF = {}, LAST = {}, LP = {};
  /* бұрынғы аттар → жазылған дыбыстар; null — дыбыссыз */
  var MAP = { pour: "pour", drop: "drop", clink: "glass", plop: "plop", fizz: "fizz", sizzle: "fizz", whoosh: "burn", click: "click", off: "click", tick: "click", swirl: "swirl", rod: "rod", cap: "cap", trash: "glass", coat: "wear2", gog: "wear3", glo: "wear1", shimmer: null };
  function ctx() { return typeof sfxCtx === "function" ? sfxCtx() : null; }
  function load(f) { if (BUF[f]) return BUF[f]; return BUF[f] = fetch("img/snd/" + f + ".m4a").then(function (r) { if (!r.ok) throw 0; return r.arrayBuffer(); }).then(function (b) { var c = ctx() || new (window.OfflineAudioContext || window.webkitOfflineAudioContext)(1, 1, 44100); return new Promise(function (y, x) { c.decodeAudioData(b, y, x); }); }).then(function (b) { return BUF[f].b = b; }, function () { delete BUF[f]; return null; }); }
  function pick(k) { if (!N[k]) return k; if (N[k] === 1) return k + 1; var i; do i = 1 + Math.floor(rnd() * N[k]); while (i === LAST[k]); LAST[k] = i; return k + i; }
  function play(k, o) {
    o = o || {}; var c = ctx(); if (!c) return; var f = pick(k), t0 = Date.now(); load(f).then(function (b) {
      if (!b || Date.now() - t0 > 700) return; var s = c.createBufferSource(), g = c.createGain(), t = c.currentTime, d = o.dur ? Math.min(o.dur, b.duration) : b.duration; s.buffer = b; s.playbackRate.value = (o.rate || 1) * (.96 + rnd() * .08); g.gain.value = o.v || 1;
      if (o.dur && o.dur < b.duration) { g.gain.setValueAtTime(o.v || 1, t + d * .7); g.gain.linearRampToValueAtTime(0, t + d); } s.connect(g); g.connect(c.destination); s.start(t); s.stop(t + d / s.playbackRate.value + .05);
      if (o.dur && o.dur > b.duration + .25) setTimeout(function () { play(k, { dur: o.dur - b.duration + .1, v: o.v }); }, (b.duration - .1) * 1000);
    });
  }
  function loop(k, f, on, v) {
    var L = LP[k]; if (!on || P.snd === 0) { if (L) { delete LP[k]; if (L.g) try { var t = L.c.currentTime; L.g.gain.cancelScheduledValues(t); L.g.gain.setValueAtTime(L.g.gain.value, t); L.g.gain.linearRampToValueAtTime(0, t + .35); L.s.stop(t + .4); } catch (e) {} } return; }
    if (L) return; var c = ctx(); if (!c) return; L = LP[k] = { c: c }; load(f).then(function (b) { if (!b || LP[k] !== L) return; var s = c.createBufferSource(), g = c.createGain(); s.buffer = b; s.loop = true; g.gain.value = 0; g.gain.linearRampToValueAtTime(v || 1, c.currentTime + .5); s.connect(g); g.connect(c.destination); s.start(0, rnd() * b.duration); L.s = s; L.g = g; });
  }
  K.play = play; K.load = load; K.loops = LP; K.stat = BUF;
  var s0 = window.sfx, TH = {};
  window.sfx = function (k) {
    if (!here() || !(k in MAP)) return s0.apply(this, arguments); var m = MAP[k]; if (!m) return; var t = Date.now(); if (TH[m] && t - TH[m] < 90) return; TH[m] = t; if (m === "pour") return play(m, { dur: K.pourT || 0 });
    play(m);
  };
  var air0 = 0, warm = 0;
  setInterval(function () {
    var r = lab(), a = window.L3APP, S = a && a.S, on = !!(r && r.isConnected && S && S.run && !document.hidden), I = on ? S.items : [];
    if (on && !warm && !r.classList.contains("gated")) { warm = 1; var q = []; Object.keys(N).forEach(function (k) { for (var i = 1; i <= N[k]; i++) q.push(k + i); }); (function nx() { var f = q.shift(); if (f && P.snd !== 0) load(f).then(nx, nx); })(); }
    function any(f) { return I.some(f); }
    loop("centr", "motor1", any(function (i) { return i.id === "centr" && i.run; }), 1); loop("vortex", "motor2", any(function (i) { return i.id === "vortex" && i.run; }), .8);
    loop("shake", "motor3", any(function (i) { return i.id === "shaker" && i.run || i.id === "stirrer" && i.spin; }), .8); loop("boil", "boil2", any(function (i) { return i.V && i.V.vol > 0 && i.V.temp >= 94; }), .9);
    loop("air", "air1", on && !r.classList.contains("gated") && window.L3LOC && L3LOC.cur === "hood", .7);
  }, 250);

  /* ================= мөлшер: мензурка немесе тамшуыр ================= */
  var tool = "cyl", el = null, key = "", MAXC = 30, NS = 20; /* 1 мл ≈ 20 тамшы */
  function num(v) { return String(Math.round(v * 100) / 100).replace(".", ","); }
  function S() { return window.L3APP && L3APP.S; }
  function target() { var s = S(); if (!s) return null; if (s.sel && s.sel.V) return s.sel; var v = s.items.filter(function (i) { return i.V; }); return v.length === 1 ? v[0] : s.sel && s.sel.load && s.sel.load.V ? s.sel.load : null; }
  function dose() { var s = S(), t = target(); return s.dose != null ? s.dose : s.mode === "drop" ? 2 : t ? L3VES[t.V.type].pour : 10; }
  function set(v) { var s = S(), d = tool === "drop"; v = d ? Math.max(.05, Math.min(2, Math.round(v * NS) / NS)) : Math.max(1, Math.min(MAXC, Math.round(v))); s.dose = v; s.mode = d ? "drop" : "pour"; draw(); }
  K.set = function (t, v) { tool = t; set(v); };
  /* суреттер: 1 бірлік = 1 px, шкала y0 (бос) … y1 (толық) */
  var G = { cyl: { y0: 196, y1: 34, max: MAXC }, drop: { y0: 176, y1: 78, max: 2 } };
  function ticks(k) { var g = G[k], o = "", i, n = k === "cyl" ? 30 : 20; for (i = 0; i <= n; i++) { var y = g.y0 + (g.y1 - g.y0) * i / n, b = k === "cyl" ? i % 10 === 0 : i % 10 === 0, m = i % 5 === 0; if (!i) continue; o += '<path d="M' + (k === "cyl" ? 22 : 29) + " " + y.toFixed(1) + "h" + (b ? 15 : m ? 11 : 6) + '"/>'; if (b) o += '<text x="' + (k === "cyl" ? 41 : 52) + '" y="' + (y + 4).toFixed(1) + '">' + (k === "cyl" ? i : i / 10) + "</text>"; } return o; }
  function art(k) {
    return k === "cyl" ? '<svg viewBox="0 0 76 216" aria-hidden="true"><defs><clipPath id="ldc"><path d="M19 20h38v172a5 5 0 0 1-5 5H24a5 5 0 0 1-5-5z"/></clipPath></defs><g clip-path="url(#ldc)"><rect class="lq" x="19" width="38" y="100" height="100"/><path class="ms" d=""/></g><path class="gl" d="M12 12c4 1 7 4 7 9v171a5 5 0 0 0 5 5h28a5 5 0 0 0 5-5V16c0-3 2-4 4-4z"/><path class="ft" d="M16 204h44l6 8H10z"/><path class="gl" d="M30 197v7M46 197v7"/><g class="tk">' + ticks(k) + "</g></svg>"
      : '<svg viewBox="0 0 76 216" aria-hidden="true"><defs><clipPath id="ldd"><path d="M27 70h22v96c0 8-6 12-7 20l-1 12h-6l-1-12c-1-8-7-12-7-20z"/></clipPath></defs><path class="rb" d="M26 62h24v-6c0-4 4-8 4-20 0-16-6-26-16-26s-16 10-16 26c0 12 4 16 4 20z"/><path class="rb2" d="M23 62h30v8H23z"/><g clip-path="url(#ldd)"><rect class="lq" x="26" width="24" y="100" height="100"/></g><path class="gl" d="M27 70v96c0 8 6 12 7 20l1 12h6l1-12c1-8 7-12 7-20V70"/><path class="dp" d="M38 201c3 5 4 7 4 9a4 4 0 0 1-8 0c0-2 1-4 4-9z"/><g class="tk">' + ticks(k) + "</g></svg>";
  }
  function draw() {
    var s = S(); if (!el || !s) return; if (s.dose == null && s.mode === "pour") tool = "cyl"; else if (s.mode === "drop") tool = "drop"; var v = dose(), t = target(), g = G[tool], cap = t ? L3VES[t.V.type].cap : 0, bad = t && t.V.vol + v > cap + .01, r = s.items.filter(function (i) { return i.reg && i === s.sel; })[0] || K.last, c = r && r.reg ? L3NX.col(r.reg) : "#7db8dc", k = [tool, v, t && t.id, t && t.V.vol, bad, c].join("|"); if (k === key) return; key = k;
    if (el.dataset.t !== tool) { el.dataset.t = tool; el.querySelector(".ldz-a").innerHTML = art(tool); [].forEach.call(el.querySelectorAll("[data-t2]"), function (b) { b.setAttribute("aria-pressed", b.dataset.t2 === tool ? "true" : "false"); }); }
    var y = g.y0 + (g.y1 - g.y0) * Math.min(1, v / g.max), q = el.querySelector(".lq"), w = el.querySelector(".ms"); q.setAttribute("y", y); q.setAttribute("height", 210 - y); q.style.fill = c; if (w) w.setAttribute("d", "M19 " + (y - 3) + "q19 7 38 0v5h-38z"); if (w) w.style.fill = c;
    el.querySelector("b").textContent = num(v) + " мл"; el.querySelector("small").textContent = tool === "drop" ? "≈ " + Math.round(v * NS) + " тамшы" : bad ? "сыймайды" : t ? num(t.V.vol) + " → " + num(t.V.vol + v) + " мл" : "бір құюға"; el.classList.toggle("bad", !!bad);
    var a = el.querySelector(".ldz-a"); a.setAttribute("aria-valuenow", v); a.setAttribute("aria-valuemax", g.max); a.setAttribute("aria-valuetext", num(v) + " миллилитр");
  }
  function mount() {
    var st = document.querySelector(".l3.nu .l3-stage"); if (!st || st.querySelector(".ldz")) return; key = ""; tool = "cyl";
    el = document.createElement("div"); el.className = "ldz"; el.setAttribute("role", "group"); el.setAttribute("aria-label", "Құятын мөлшер");
    el.innerHTML = '<div class="ldz-h"><b></b><small></small></div><div class="ldz-a" role="slider" tabindex="0" aria-label="Мөлшер" aria-orientation="vertical" aria-valuemin="0"></div><div class="ldz-t"><button type="button" data-t2="cyl" title="Мензурка: 1–30 мл" aria-label="Мензурка"><svg viewBox="0 0 24 24"><path d="M7 3h10M8.5 3v15h7V3M6 21h12M8.5 9h3M8.5 13h3"/></svg></button><button type="button" data-t2="drop" title="Тамшуыр: 2 мл-ге дейін" aria-label="Тамшуыр"><svg viewBox="0 0 24 24"><path d="M12 3s6 7 6 11.5a6 6 0 0 1-12 0C6 10 12 3 12 3z"/></svg></button></div>';
    st.appendChild(el); var a = el.querySelector(".ldz-a"), dn = false;
    function at(e) { var r = a.querySelector("svg").getBoundingClientRect(), g = G[tool], y = (e.clientY - r.top) / r.height * 216; set((g.y0 - y) / (g.y0 - g.y1) * g.max); }
    a.addEventListener("pointerdown", function (e) { dn = true; try { a.setPointerCapture(e.pointerId); } catch (x) {} at(e); e.preventDefault(); a.focus({ preventScroll: true }); }); a.addEventListener("pointermove", function (e) { if (dn) at(e); }); ["pointerup", "pointercancel"].forEach(function (k) { a.addEventListener(k, function () { dn = false; }); });
    a.addEventListener("keydown", function (e) { var d = { ArrowUp: 1, ArrowRight: 1, ArrowDown: -1, ArrowLeft: -1, PageUp: 5, PageDown: -5 }[e.key]; if (!d) return; e.preventDefault(); e.stopPropagation(); set(dose() + d * (tool === "drop" ? .05 : 1)); });
    a.addEventListener("wheel", function (e) { e.preventDefault(); e.stopPropagation(); set(dose() + (e.deltaY < 0 ? 1 : -1) * (tool === "drop" ? .05 : 1)); }, { passive: false });
    el.addEventListener("click", function (e) { var b = e.target.closest("[data-t2]"); if (!b) return; tool = b.dataset.t2; set(tool === "drop" ? .5 : 10); sfx("click"); });
    draw();
  }
  setInterval(function () { var r = lab(); if (!r || !S()) return; if (!r.querySelector(".ldz")) mount(); else draw(); }, 140);

  /* құйылған мөлшер ыдыстың жанында бір сәт көрінеді */
  K.poured = function (t, e, reg) {
    K.last = { reg: reg }; var st = document.querySelector(".l3.nu .l3-stage"); if (!st || !window.L3APP || !L3APP.px) return; var p; try { p = L3APP.px(t, t.vm.P.top * .55); } catch (x) { return; }
    var r = st.getBoundingClientRect(), d = document.createElement("div"); d.className = "ldz-p"; d.innerHTML = "<b>+" + num(e) + " мл</b>" + (reg ? "<span>" + String(reg.s || reg.n).replace(/</g, "&lt;") + "</span>" : ""); d.style.left = Math.max(60, Math.min(r.width - 70, p[0] - r.left + 62)) + "px"; d.style.top = Math.max(40, p[1] - r.top) + "px"; st.appendChild(d); setTimeout(function () { d.classList.add("out"); }, 1900); setTimeout(function () { d.remove(); }, 2300);
  };

  var H = ":root #main .l3.nu ", css = document.createElement("style"); css.id = "ldz-css"; css.textContent = [
    [".ldz", "position:absolute;left:10px;bottom:10px;z-index:5;width:104px;padding:10px 8px 8px;border:1px solid var(--line);border-radius:14px;background:var(--surface);color:var(--ink);box-shadow:0 2px 12px rgba(0,0,0,.14);text-align:center;touch-action:none;user-select:none;-webkit-user-select:none"],
    [".ldz-h b", "display:block;font-size:18px;line-height:1.15;font-variant-numeric:tabular-nums"], [".ldz-h small", "display:block;font-size:12.5px;line-height:1.3;color:var(--ink2);font-variant-numeric:tabular-nums;white-space:nowrap"], [".ldz.bad small", "color:var(--bad,#c0392b);font-weight:650"],
    [".ldz-a", "margin:6px auto 4px;cursor:ns-resize;border-radius:10px;width:76px"], [".ldz-a:focus-visible", "outline:2px solid var(--pa);outline-offset:2px"], [".ldz-a svg", "display:block;width:100%;height:auto"],
    [".ldz .gl", "fill:none;stroke:var(--ink2);stroke-width:1.5;stroke-linejoin:round"], [".ldz .ft", "fill:var(--ink2);opacity:.45"], [".ldz .lq", "opacity:.78"], [".ldz .ms", "filter:brightness(.82);opacity:.8"], [".ldz .rb", "fill:#b5543f"], [".ldz .rb2", "fill:#8f3f2e"], [".ldz .dp", "fill:var(--pa)"], [".ldz .tk path", "stroke:var(--ink);stroke-width:1;opacity:.6;fill:none"], [".ldz .tk text", "font:600 10.5px/1 var(--f-read,inherit);fill:var(--ink)"],
    [".l3-fxt.none", "display:none!important"], [".l3-fxt", "margin-top:-64px;border-left:0;background:var(--surface);color:var(--ink);backdrop-filter:none;box-shadow:0 2px 12px rgba(0,0,0,.2)"], [".l3-fxt small", "color:var(--ink2)"], [".l3-fxt .fxe", "color:var(--ink);border-color:var(--line)"],
    [".ldz-t", "display:grid;grid-template-columns:1fr 1fr;gap:4px"], [".ldz-t button", "display:grid;place-items:center;min-height:34px;padding:0;border:0;border-radius:9px;background:none;color:var(--ink2);cursor:pointer"], [".ldz-t button:hover", "background:var(--note,var(--bench))"], [".ldz-t button[aria-pressed=true]", "background:color-mix(in srgb,var(--pa) 15%,var(--surface));color:var(--pa)"], [".ldz-t svg", "width:20px;height:20px;fill:none;stroke:currentColor;stroke-width:1.8;stroke-linecap:round;stroke-linejoin:round"],
    [".ldz-p", "position:absolute;z-index:6;transform:translate(-50%,-50%);display:grid;gap:1px;padding:6px 11px;border-radius:10px;background:var(--surface);color:var(--ink);box-shadow:0 2px 12px rgba(0,0,0,.2);font-size:13px;line-height:1.25;text-align:center;pointer-events:none;transition:opacity .35s"], [".ldz-p b", "font-size:15px"], [".ldz-p.out", "opacity:0"]
  ].map(function (r) { return H + r[0] + "{" + r[1] + "}"; }).join("") + ":root #main .l3.nu.gated .ldz{visibility:hidden}@media(min-width:900px){" + H + ".l3-seg{display:none!important}}@media(min-width:900px) and (max-height:700px){" + H + ".ldz-a{width:60px}" + H + ".ldz{width:96px;padding:8px 6px 6px}}@media(max-width:899px){" + H + ".ldz{display:none}}";
  document.head.appendChild(css);
})(0);
/* LABKIT-END */