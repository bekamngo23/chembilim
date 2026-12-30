/* LECT-BEGIN */
/* chembilim · V306: «Лекция» — оқытушы сабақ өтетін слайдтар. Маршрут: #lec (тізім), #lec/<id>, #lec/<id>/<n>.
   Топтама: window.CHB_LECT.add({id, t, sub, back, sl:[{t, min, note, html(), init(root, ctx), still(root), pic}], scene}). V306: scene(el, {sl, go, still}) — барлық слайдтың артында тұратын бір үздіксіз сахна.
   Адымдар: data-s="1..n" бар элементтер «Келесі» басқанда бір-бірлеп шығады (орны бос тұрмай, орнын сақтап). */
(function boot(n) {
  if (window.CHB_LECT) return;
  if (typeof PAGES === "undefined" || typeof pageHead === "undefined" || !PAGES.ac || !window.CHB_LECT3D) { if ((n || 0) < 600) setTimeout(function () { boot((n || 0) + 1); }, 50); return; }
  var D = {}, ORDER = [], v = null;
  function E(s) { return String(s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }
  function I(p) { return '<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">' + p + "</svg>"; }
  var IC2 = { x: I('<path d="M6 6l12 12M18 6L6 18"/>'), prev: I('<path d="M15 5l-7 7 7 7"/>'), next: I('<path d="M9 5l7 7-7 7"/>'), pen: I('<path d="M4 20l1-4L16 5l3 3L8 19z"/>'), las: I('<circle cx="12" cy="12" r="3"/><path d="M12 3v3M12 18v3M3 12h3M18 12h3"/>'), all: I('<rect x="4" y="4" width="7" height="7" rx="1"/><rect x="13" y="4" width="7" height="7" rx="1"/><rect x="4" y="13" width="7" height="7" rx="1"/><rect x="13" y="13" width="7" height="7" rx="1"/>'), tool: I('<rect x="5" y="3" width="14" height="18" rx="2"/><path d="M8 7h8M8 12h.01M12 12h.01M16 12h.01M8 16h.01M12 16h.01M16 16h.01"/>'), note: I('<path d="M5 4h14v12l-4 4H5zM15 20v-4h4M8 9h8M8 13h5"/>'), full: I('<path d="M4 9V4h5M15 4h5v5M20 15v5h-5M9 20H4v-5"/>'), undo: I('<path d="M9 7L4 12l5 5M4 12h10a5 5 0 0 1 0 8h-2"/>'), er: I('<path d="M8 20h12M5 15l9-10 6 5-8 10H9z"/>'), del: I('<path d="M5 7h14M10 7V4h4v3M7 7l1 13h8l1-13"/>') };
  function mm(s) { return Math.floor(s / 60) + ":" + ("0" + Math.floor(s % 60)).slice(-2); }

  /* ================= көрсеткіш ================= */
  function open(d, at) {
    if (v) shut();
    var b = document.createElement("div"); b.id = "chb-lc"; b.setAttribute("role", "region"); b.setAttribute("aria-label", "Лекция: " + d.t);
    b.innerHTML = '<div class="lc-stage"><div class="lc-fit"><div class="lc-scn"></div><div class="lc-slide" aria-live="polite"></div><canvas class="lc-ink" aria-hidden="true"></canvas></div></div><div class="lc-laser" hidden></div><div class="lc-black" hidden></div>' +
      '<div class="lc-pens" role="toolbar" aria-label="Қалам" hidden></div><aside class="lc-note" aria-label="Оқытушыға жазба" hidden></aside><div class="lc-grid" role="dialog" aria-label="Барлық слайд" hidden></div>' +
      '<div class="lc-bar"><i class="lc-pr"></i><div class="lc-l">' + B("x", "Лекцияны жабу", "Жабу") + '</div><div class="lc-c">' + B("prev", "Артқа (←)") + '<span class="lc-n"></span>' + B("next", "Келесі (→)") + '</div><div class="lc-r">' + B("pen", "Қалам (P)", "Қалам", "wd") + B("las", "Көрсеткіш (L)", "Көрсеткіш", "wd") + B("all", "Барлық слайд (G)", "Барлығы") + B("tool", "Калькулятор мен кестелер (K)", "Құралдар") + B("note", "Оқытушыға жазба (N)", "Жазба") + B("full", "Толық экран (F)", "Толық экран", "wd") + "</div></div>";
    function B(k, a, t, c) { return '<button type="button" data-b="' + k + '" class="lc-b ' + (c || "") + '" aria-label="' + a + '" title="' + a + '">' + IC2[k] + (t ? "<span>" + t + "</span>" : "") + "</button>"; }
    b.classList.toggle("lt", !!d.lt); document.body.appendChild(b); document.documentElement.classList.add("lc-on");
    v = { d: d, b: b, i: 0, st: 0, max: 0, clean: null, ink: {}, mode: "", col: "#d92d20", W: 1600, H: 900, k: 1, t0: Date.now(), win: null, onkey: key, onsize: function () { fit(); drawInk(); } };
    b.querySelector(".lc-bar").onclick = function (e) { var k = e.target.closest("[data-b]"); if (k) act(k.getAttribute("data-b")); };
    pens(); inkOn(); swipe();
    document.addEventListener("keydown", key); addEventListener("resize", v.onsize); document.addEventListener("fullscreenchange", v.onsize);
    v.tick = setInterval(notes, 1000);
    if (d.scene) { v.sc = d.scene(b.querySelector(".lc-scn"), { sl: d.sl, go: function (i) { if (v) go(i); } }); v.sc.start(); }
    fit(); go(Math.max(0, Math.min(d.sl.length - 1, at || 0)), false);
  }
  function shut() {
    if (!v) return; var q = v; v = null; if (q.clean) q.clean(); if (q.sc) q.sc.stop(); clearInterval(q.tick); document.removeEventListener("keydown", q.onkey); removeEventListener("resize", q.onsize); document.removeEventListener("fullscreenchange", q.onsize);
    if (q.win && !q.win.closed) q.win.close(); if (document.fullscreenElement) document.exitFullscreen().catch(function () {}); if (window.CHB_TOOLS) CHB_TOOLS.close(); q.b.remove(); document.documentElement.classList.remove("lc-on");
  }
  function fit() {
    if (!v) return; var s = v.b.querySelector(".lc-stage"), w = s.clientWidth, h = s.clientHeight, port = w < 760 || w / h < 1.05, f = v.b.querySelector(".lc-fit"), sl = v.b.querySelector(".lc-slide");
    v.port = port; v.b.classList.toggle("port", port);
    if (port) { v.W = w < 760 ? 760 : 1000; v.k = w / v.W; v.H = Math.round(h / v.k); }
    else { v.H = 900; v.W = 1600; v.k = Math.min(w / v.W, h / v.H); }
    sl.style.width = v.W + "px"; sl.style.height = port ? "auto" : v.H + "px"; sl.style.minHeight = v.H + "px"; sl.style.transform = "scale(" + v.k + ")";
    f.style.width = v.W * v.k + "px"; f.style.height = (port ? Math.max(v.H, sl.offsetHeight) : v.H) * v.k + "px";  f.style.marginTop = port ? 0 : Math.max(0, (h - v.H * v.k) / 2) + "px";
    if (v.sc) place(v.sc, v.b.querySelector(".lc-scn"), sl, port, v.k);
  }
  /* сахна: кең экранда бүкіл слайд, телефонда .tp-sc орны */
  function place(sc, el, root, port, k) { var a = root.querySelector(".tp-sc"), w = 1600, h = 900, y = 0; if (port && a) { w = a.offsetWidth; h = a.offsetHeight; y = a.offsetTop; } var g = w + "|" + h + "|" + port; if (el._g !== g) { el._g = g; sc.size(port, w, h); sc.redraw(); } el.style.cssText = "position:absolute;left:0;top:0;transform-origin:0 0;width:" + w + "px;height:" + h + "px;transform:" + (k === 1 ? "" : "scale(" + k + ") ") + "translateY(" + y + "px)"; }
  /* V309: ақшыл түр (d.lt): тақырып жоғарыда, мазмұн картада, төменде апта жолағы мен дереккөз */
  function slideL(d, i) { var s = d.sl[i], w = "", k; for (k = 1; k <= 15; k++) w += '<u class="' + (k < d.wk ? "y" : k === d.wk ? "n" : "") + '"></u>'; return '<section class="lc-s lt ' + (d.scene ? d.side ? "sn lt-sd " : "sn " : "") + (s.c || "") + '"><div class="tp-p"><div class="tp-hd"><span class="lt-no">' + d.wk + '-апта</span><div><h2>' + s.t + '</h2><p class="tp-l">' + (s.s || "") + '</p></div></div></div>' + (d.scene ? '<div class="tp-sc" style="--ph:' + (s.ph || 0) + 'px"></div>' : "") + '<div class="tp-b">' + s.html() + '</div><div class="lt-ft">' + (d.scene ? "" : '<span class="lt-w" aria-hidden="true">' + w + "</span>") + "<span>" + d.wk + "-апта / 15</span><em>" + (s.src ? "Дереккөз: " + s.src : "") + "</em></div></section>"; }
  function slideH(d, i) { if (d.lt) return slideL(d, i); var s = d.sl[i]; return '<section class="lc-s ' + (s.c || "") + (s.ns ? " ns" : "") + '"><div class="tp-p"><div class="tp-hd"><div class="tp-k"><img alt="" src="' + CHB_LOGO + '"><b>ChemBilim</b><span>' + (i + 1) + " / " + d.sl.length + "</span></div><h2>" + s.t + '</h2><p class="tp-l">' + (s.s || "") + "</p></div>" + (s.p ? s.p() : "") + '</div><div class="tp-sc" style="--ph:' + (s.ph || 0) + 'px"></div><div class="tp-b">' + s.html() + "</div></section>"; }
  function go(i, end) {
    if (!v || i < 0 || i >= v.d.sl.length) return; if (v.clean) { v.clean(); v.clean = null; }
    var s = v.d.sl[i], R = v.b.querySelector(".lc-slide"); v.i = i; R.innerHTML = slideH(v.d, i); v.max = 0; each(R.querySelectorAll("[data-s]"), function (x) { v.max = Math.max(v.max, +x.getAttribute("data-s")); }); if (s.n) v.max = Math.max(v.max, s.n);
    v.st = end ? v.max : 0; v.b.querySelector(".lc-stage").scrollTop = 0; v.b.querySelector(".lc-n").innerHTML = "<b>" + (i + 1) + "</b> / " + v.d.sl.length;
    v.b.querySelector(".lc-pr").style.width = (i + 1) / v.d.sl.length * 100 + "%"; v.b.querySelector('[data-b="prev"]').disabled = i === 0;
    v.f = null; if (v.sc) { fit(); v.sc.go(i, v.st, v.fresh !== false); v.fresh = false; } if (s.init) v.clean = s.init(R.firstChild, { go: go, next: next, sc: v.sc, step: function () { return v ? v.st : 0; }, onstep: function (f) { v.f = f; }, fit: fit }) || null;
    each(R.querySelectorAll(".cd,.fx"), function (x, k) { x.style.setProperty("--i", k); }); R.firstChild.classList.add("go"); steps(true); fit(); drawInk(); notes(true);
    try { history.replaceState(null, "", "#lec/" + v.d.id + (i ? "/" + (i + 1) : "")); curKey = "lec/" + v.d.id + (i ? "/" + (i + 1) : ""); } catch (e) {}
  }
  function steps(first) {
    each(v.b.querySelectorAll(".lc-slide [data-s]"), function (x) { var on = +x.getAttribute("data-s") <= v.st; x.classList.toggle("in", on); if (on) x.removeAttribute("aria-hidden"); else x.setAttribute("aria-hidden", "true"); if ("inert" in x) x.inert = !on; if (on && !first && v.port && +x.getAttribute("data-s") === v.st) x.scrollIntoView({ block: "nearest", behavior: "smooth" }); });
    if (v.sc && !first) v.sc.go(v.i, v.st); if (v.f) v.f(v.st, first); v.b.querySelector('[data-b="next"]').disabled = v.i === v.d.sl.length - 1 && v.st >= v.max;
  }
  function next() { if (v.st < v.max) { v.st++; steps(); } else if (v.i < v.d.sl.length - 1) go(v.i + 1); }
  function prev() { if (v.st > 0) { v.st--; steps(); } else if (v.i > 0) go(v.i - 1, true); }
  function act(k) {
    if (k === "x") { var bk = v.d.back; shut(); location.hash = bk; }
    else if (k === "next") next(); else if (k === "prev") prev();
    else if (k === "pen" || k === "las") mode(v.mode === k ? "" : k);
    else if (k === "all") grid(); else if (k === "tool") { if (window.CHB_TOOLS) CHB_TOOLS.toggle(); }
    else if (k === "note") { var n = v.b.querySelector(".lc-note"); n.hidden = !n.hidden; press("note", !n.hidden); notes(true); fit(); }
    else if (k === "full") { if (document.fullscreenElement) document.exitFullscreen(); else if (document.documentElement.requestFullscreen) document.documentElement.requestFullscreen().catch(function () {}); }
  }
  function press(k, on) { v.b.querySelector('[data-b="' + k + '"]').setAttribute("aria-pressed", !!on); }
  function key(e) {
    if (!v || e.ctrlKey || e.metaKey || e.altKey) return; var t = e.target, tag = t && t.tagName, K = e.key; if ((/^(INPUT|TEXTAREA|SELECT)$/.test(tag) && !(t.type === "range" && /^Page/.test(K))) || (t && t.isContentEditable)) return;
    var g = v.b.querySelector(".lc-grid"), bl = v.b.querySelector(".lc-black");
    if (K === "Escape") { if (!g.hidden) { grid(); e.preventDefault(); } else if (!bl.hidden) bl.hidden = true; else if (v.mode) mode(""); return; }
    if (!g.hidden) return; if ((K === " " || K === "Enter") && t && t.closest && t.closest("button,a,[role=button]") && !t.closest(".lc-c")) return;
    var c = e.code, f = { ArrowRight: next, PageDown: next, ArrowDown: next, " ": next, Enter: next, ArrowLeft: prev, PageUp: prev, ArrowUp: prev, Backspace: prev, Home: function () { go(0); }, End: function () { go(v.d.sl.length - 1); }, ".": function () { bl.hidden = !bl.hidden; } }[K] || { KeyP: "pen", KeyL: "las", KeyG: "all", KeyK: "tool", KeyN: "note", KeyF: "full" }[c];
    if (c === "KeyB") f = function () { bl.hidden = !bl.hidden; }; if (!f) return; e.preventDefault(); if (typeof f === "string") act(f); else f();
  }
  function swipe() { var s = v.b.querySelector(".lc-stage"), p = null; s.addEventListener("touchstart", function (e) { p = e.touches.length === 1 && !v.mode && !e.target.closest("canvas,input,.lc-nosw") ? [e.touches[0].clientX, e.touches[0].clientY] : null; }, { passive: true }); s.addEventListener("touchend", function (e) { if (!p) return; var q = e.changedTouches[0], x = q.clientX - p[0], y = q.clientY - p[1]; p = null; if (Math.abs(x) > 60 && Math.abs(x) > Math.abs(y) * 2) x < 0 ? next() : prev(); }, { passive: true }); }

  /* ---- қалам, өшіргіш, лазер ---- */
  function mode(m) { v.mode = m; press("pen", m === "pen"); press("las", m === "las"); v.b.querySelector(".lc-pens").hidden = m !== "pen"; v.b.querySelector(".lc-ink").style.pointerEvents = m === "pen" ? "auto" : "none"; v.b.querySelector(".lc-laser").hidden = true; v.b.classList.toggle("lasing", m === "las"); }
  function pens() {
    var p = v.b.querySelector(".lc-pens"), cs = [["#d92d20", "Қызыл"], ["#1d5fd1", "Көк"], ["#15803d", "Жасыл"], ["#e0a100", "Сары"], ["ink", "Мәтін түсі"]];
    p.innerHTML = cs.map(function (c) { return '<button type="button" data-c="' + c[0] + '" aria-label="' + c[1] + '" title="' + c[1] + '"><i style="background:' + (c[0] === "ink" ? "#0B1B4A" : c[0]) + '"></i></button>'; }).join("") + '<button type="button" data-c="er" class="t">' + IC2.er + 'Өшіргіш</button><button type="button" data-c="un" class="t">' + IC2.undo + 'Қайтару</button><button type="button" data-c="del" class="t">' + IC2.del + "Бәрін өшіру</button>";
    function mark() { each(p.children, function (x) { x.setAttribute("aria-pressed", x.getAttribute("data-c") === v.col); }); }
    p.onclick = function (e) { var c = e.target.closest("[data-c]"); if (!c) return; c = c.getAttribute("data-c"); var k = v.ink[v.i] || []; if (c === "un") { k.pop(); drawInk(); } else if (c === "del") { v.ink[v.i] = []; drawInk(); } else { v.col = c; mark(); } }; mark();
  }
  function inkOn() {
    var c = v.b.querySelector(".lc-ink"), cur = null, down = false, L = v.b.querySelector(".lc-laser");
    function pt(e) { var r = c.getBoundingClientRect(); return [(e.clientX - r.left) / v.k, (e.clientY - r.top) / v.k]; }
    function er(q) { v.ink[v.i] = (v.ink[v.i] || []).filter(function (s) { return !s.p.some(function (a) { return Math.hypot(a[0] - q[0], a[1] - q[1]) < 20; }); }); drawInk(); }
    c.addEventListener("pointerdown", function (e) { if (v.mode !== "pen") return; e.preventDefault(); down = true; c.setPointerCapture(e.pointerId); var q = pt(e); if (v.col === "er") return er(q); cur = { c: v.col, p: [q] }; (v.ink[v.i] = v.ink[v.i] || []).push(cur); drawInk(); });
    c.addEventListener("pointermove", function (e) { if (!down) return; var q = pt(e); if (v.col === "er") return er(q); var a = cur.p[cur.p.length - 1]; if (Math.hypot(a[0] - q[0], a[1] - q[1]) > 2) { cur.p.push(q); drawInk(); } });
    ["pointerup", "pointercancel"].forEach(function (k) { c.addEventListener(k, function () { down = false; cur = null; }); });
    v.b.addEventListener("pointermove", function (e) { if (!v || v.mode !== "las") return; L.hidden = !!e.target.closest(".lc-bar"); L.style.transform = "translate(" + e.clientX + "px," + e.clientY + "px)"; });
  }
  function drawInk() {
    if (!v) return; var c = v.b.querySelector(".lc-ink"), f = v.b.querySelector(".lc-fit"), w = f.offsetWidth, h = f.offsetHeight, r = Math.min(2, devicePixelRatio || 1); if (c.width !== Math.round(w * r) || c.height !== Math.round(h * r)) { c.width = Math.round(w * r); c.height = Math.round(h * r); }
    var x = c.getContext("2d"); x.setTransform(1, 0, 0, 1, 0, 0); x.clearRect(0, 0, c.width, c.height); x.setTransform(r * v.k, 0, 0, r * v.k, 0, 0); x.lineCap = x.lineJoin = "round"; x.lineWidth = 5; var ink = "#0B1B4A";
    (v.ink[v.i] || []).forEach(function (s) { x.strokeStyle = s.c === "ink" ? ink : s.c; x.beginPath(); var p = s.p; x.moveTo(p[0][0], p[0][1]); if (p.length === 1) x.lineTo(p[0][0] + .1, p[0][1]); for (var i = 1; i < p.length - 1; i++) x.quadraticCurveTo(p[i][0], p[i][1], (p[i][0] + p[i + 1][0]) / 2, (p[i][1] + p[i + 1][1]) / 2); if (p.length > 1) x.lineTo(p[p.length - 1][0], p[p.length - 1][1]); x.stroke(); });
  }

  /* ---- оқытушы жазбасы (осы экранда немесе бөлек терезеде) ---- */
  function notes(force) {
    if (!v) return; var n = v.b.querySelector(".lc-note"), s = v.d.sl[v.i], el = (Date.now() - v.t0) / 1000, before = v.d.sl.slice(0, v.i + 1).reduce(function (a, q) { return a + q.min; }, 0), tot = v.d.sl.reduce(function (a, q) { return a + q.min; }, 0);
    var h = '<p class="lc-tm"><b class="lc-ck">' + mm(el) + "</b> / " + tot + " мин</p><p>Осы слайдқа <b>" + s.min + " мин</b>. Слайд соңына қарай жоспар: " + before + "-минут.</p><h3>Не айту керек</h3><ul>" + s.note.map(function (q) { return "<li>" + fmt(q) + "</li>"; }).join("") + "</ul>" + (v.d.sl[v.i + 1] ? "<p>Келесі слайд: <b>" + E(v.d.sl[v.i + 1].t) + "</b></p>" : "");
    if (!n.hidden) { if (force) { n.innerHTML = h + '<button type="button" class="lc-win">Бөлек терезеде ашу</button><p class="lc-sm">Бөлек терезені өз экраныңызда қалдырыңыз — студенттер жазбаны көрмейді.</p>'; n.querySelector(".lc-win").onclick = popup; } else n.querySelector(".lc-ck").textContent = mm(el); }
    if (v.win && !v.win.closed) { var w = v.win.document; if (force) w.getElementById("n").innerHTML = "<h1>" + (v.i + 1) + ". " + E(s.t) + "</h1>" + h; else { var k = w.querySelector(".lc-ck"); if (k) k.textContent = mm(el); } }
  }
  function popup() {
    var w = window.open("", "chbnote", "width=460,height=720"); if (!w) { toast2("Браузер бөлек терезені бұғаттады. Осы сайтқа рұқсат беріңіз."); return; }
    w.document.open(); w.document.write('<!DOCTYPE html><html lang="kk"><meta charset="utf-8"><title>Оқытушыға жазба</title><style>body{font:19px/1.5 system-ui;margin:22px;color:#17212B;background:#fff}h1{font-size:25px;margin:0 0 6px}h3{margin:14px 0 4px}li{margin:6px 0}.lc-tm{font-size:24px}button{font:600 19px system-ui;min-height:54px;flex:1;border:1px solid #cbd3da;border-radius:10px;background:#f7f8fa}div.b{display:flex;gap:10px;position:sticky;bottom:10px}</style><div id="n"></div><div class="b"><button id="p">← Артқа</button><button id="x">Келесі →</button></div></html>'); w.document.close();
    w.document.getElementById("p").onclick = function () { v && prev(); }; w.document.getElementById("x").onclick = function () { v && next(); }; w.document.addEventListener("keydown", function (e) { if (v && /^(ArrowRight|PageDown|ArrowLeft|PageUp)$/.test(e.key)) { e.preventDefault(); /Right|Down/.test(e.key) ? next() : prev(); } });
    v.win = w; v.b.querySelector(".lc-note").hidden = true; press("note", false); notes(true); fit();
  }
  function toast2(t) { var x = document.createElement("div"); x.className = "lc-toast"; x.setAttribute("role", "status"); x.textContent = t; v.b.appendChild(x); setTimeout(function () { x.remove(); }, 3500); }

  /* ---- барлық слайд, PDF ---- */
  function pics(d) { return Promise.all(d.sl.map(function (s) { if (!s.pic || s._pic) return 0; return new Promise(function (ok) { var h = document.createElement("div"); h.style.cssText = "position:fixed;left:-9999px;top:0;width:640px;height:720px"; document.body.appendChild(h); var tm = setTimeout(fin, 9000), a = CHB_LECT3D(h, Object.assign({ snap: true, onready: function (q) { a = q; try { if (s.picset) q.set(s.picset()); s._pic = q.snap(s.picw || 760, s.pich || 860); } catch (e) {} fin(); } }, s.pic)); function fin() { clearTimeout(tm); if (a) a.stop(); h.remove(); ok(); } }); })); }
  function still(root, s, d, i) { each(root.querySelectorAll("[data-s]"), function (x) { x.classList.add("in"); }); var p = root.querySelector(".lc-3d"); if (p) p.innerHTML = s._pic ? '<img alt="" src="' + s._pic + '">' : ""; if (s.still) s.still(root); if (d && d.scene && !root.querySelector(".lc-scn")) { var h = document.createElement("div"), sc; h.className = "lc-scn"; var sec = root.querySelector(".lc-s"); sec.parentNode.insertBefore(h, sec); sc = d.scene(h, { sl: d.sl, still: true }); place(sc, h, root, false, 1); if (s.smodel) { sc.go(i, 0, true); s.smodel(sc.M); } else sc.go(i, s.sst != null ? s.sst : (s.n || Math.max.apply(0, [0].concat([].map.call(root.querySelectorAll("[data-s]"), function (x) { return +x.getAttribute("data-s"); })))), true); if (s.n === 3 && s.c === "cov") sc.go(i, 2, true); sc.once(); sc.stop(); } each(root.querySelectorAll("button,a,input"), function (x) { x.tabIndex = -1; }); }
  function grid() {
    var g = v.b.querySelector(".lc-grid"); if (!g.hidden) { g.hidden = true; g.innerHTML = ""; press("all", false); v.b.querySelector('[data-b="all"]').focus(); return; }
    var d = v.d; g.hidden = false; press("all", true); g.innerHTML = '<div class="lc-gh"><h2>' + E(d.t) + '</h2><button type="button" class="lc-pdf">PDF сақтау</button><button type="button" class="lc-gx">Жабу</button></div><ol class="lc-gl">' + d.sl.map(function (s, i) { return '<li class="lc-gi"><div class="lc-t" role="button" tabindex="0" data-i="' + i + '"' + (i === v.i ? ' aria-current="true"' : "") + '><div class="lc-th"><div inert>' + slideH(d, i) + "</div></div><span>" + (i + 1) + ". " + E(s.t) + "</span></div></li>"; }).join("") + "</ol>";
    function dr() { each(g.querySelectorAll(".lc-t"), function (x) { var i = +x.getAttribute("data-i"); still(x, d.sl[i], d, i); var t = x.querySelector(".lc-th"); t.firstChild.style.transform = "scale(" + t.clientWidth / 1600 + ")"; }); }
    dr(); pics(d).then(function () { if (v && !g.hidden) dr(); });
    g.querySelector(".lc-gx").onclick = grid; g.querySelector(".lc-pdf").onclick = function () { pdf(d, this); }; var gl = g.querySelector(".lc-gl"); gl.onclick = function (e) { var x = e.target.closest(".lc-t"); if (x) { var i = +x.getAttribute("data-i"); grid(); go(i); } }; gl.onkeydown = function (e) { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); gl.onclick(e); } };
    (g.querySelector('.lc-t[aria-current]') || g).focus();
  }
  /* PDF: экрандағы слайдпен бірдей id-лер градиентті жоғалтады, сондықтан әр бетке өз id-і беріледі */
  function ids(x, i) { each(x.querySelectorAll("svg [id]"), function (e) { e.id += "_" + i; }); ["fill", "clip-path"].forEach(function (a) { each(x.querySelectorAll("svg [" + a + "^='url(#']"), function (e) { e.setAttribute(a, e.getAttribute(a).replace(")", "_" + i + ")")); }); }); }
  /* PDF көрсеткіштері CSS маскасын түсінбейді: колбадағы сұйықты дайын суретке айналдырамыз */
  function ld(u) { return new Promise(function (ok, no) { var im = new Image(); im.onload = function () { ok(im); }; im.onerror = no; im.src = u; }); }
  function ink(p) {
    return Promise.all([].map.call(p.querySelectorAll(".lx-fl>i"), function (e) {
      var c = getComputedStyle(e), u = /url\("?([^")]+)/.exec(c.webkitMaskImage || c.maskImage || ""), f = e.parentNode, ph = f.querySelector("img"); u = e.getAttribute("data-m") || (u && u[1]); if (!u) return 0;
      return Promise.all([ld(u), ld(ph.src)]).then(function (m) {
        var k = document.createElement("canvas"), g = k.getContext("2d"); k.width = m[0].naturalWidth; k.height = m[0].naturalHeight; g.drawImage(m[0], 0, 0); g.globalCompositeOperation = "source-in"; g.globalAlpha = +f.style.getPropertyValue("--o") || 1; g.fillStyle = f.style.getPropertyValue("--c"); g.fillRect(0, 0, k.width, k.height); g.globalAlpha = 1; g.globalCompositeOperation = "source-over"; g.drawImage(m[1], 0, 0, k.width, k.height);
        e.remove(); each(f.querySelectorAll("canvas"), function (x) { x.remove(); }); return new Promise(function (ok) { ph.onload = ph.onerror = ok; ph.src = k.toDataURL(); });
      }).catch(function () { e.remove(); });
    }).concat([].map.call(p.querySelectorAll("img"), function (m) { return ld(m.src).catch(function () {}); })));
  }
  function pdf(d, btn) {
    btn.disabled = true; btn.textContent = "Дайындалуда…";
    pics(d).then(function () {
      var p = document.createElement("div"); p.id = "lc-print"; p.innerHTML = d.sl.map(function (s, i) { return '<div class="lc-pg">' + slideH(d, i) + "</div>"; }).join(""); document.body.appendChild(p); each(p.children, function (x, i) { still(x, d.sl[i], d, i); ids(x, i); });
      var st = document.createElement("style"); st.textContent = "@page{size:1600px 900px;margin:0}@media print{html,body{background:#fff!important;height:auto!important;overflow:visible!important}body>*:not(#lc-print){display:none!important}#lc-print{display:block!important;position:static!important}}"; document.head.appendChild(st);
      function fin() { p.remove(); st.remove(); removeEventListener("afterprint", fin); btn.disabled = false; btn.textContent = "PDF сақтау"; } addEventListener("afterprint", fin); ink(p).then(function () { setTimeout(function () { window.print(); }, 60); });
    });
  }

  /* ================= беттер ================= */
  function card(d) { var m = d.sl.reduce(function (a, s) { return a + s.min; }, 0); return '<a class="lc-card" href="#lec/' + d.id + '"><b>' + E(d.t) + "</b><span>" + d.sl.length + " слайд · " + m + " минут · тірі тәжірибе, есеп, сұрақ</span></a>"; }
  PAGES.lec = function (m, id) {
    var d = D[id]; if (d) { var k = (location.hash.split("/")[2] | 0) - 1; m.innerHTML = pageHead("Лекция", E(d.t), "Слайдтар: " + d.sl.map(function (q) { return E(q.t); }).join(", ") + "."); open(d, k > 0 ? k : 0); return; }
    m.innerHTML = pageHead("Химия бөлімдері", "Лекция", "Оқытушы ашып, сабақ өтетін слайдтар: тірі тәжірибе, қисықтар, есептер, сұрақтар.") + '<div class="lc-cards">' + ORDER.map(function (q) { return card(D[q]); }).join("") + "</div>";
  };
  addEventListener("hashchange", function () { if (v && !/^#lec\/./.test(location.hash)) shut(); });
  function sw(a) { return '<nav class="lc-sw" aria-label="Тақырыптың екі түрі"><a href="#' + a.page + '" class="on" aria-current="page">Жалпы ақпарат</a><a href="#lec/' + a.id + '">Лекция</a></nav>'; }
  ["acbook", "phys"].forEach(function (pg) { var ab = PAGES[pg]; if (ab) PAGES[pg] = function (m, i) { ab(m, i); var d = ORDER.map(function (q) { return D[q]; }).filter(function (q) { return q.page === pg + "/" + i; })[0]; if (d) { var h = m.querySelector(".mh") || m.querySelector("h1"); if (h && !m.querySelector(".lc-sw")) h.insertAdjacentHTML("afterend", sw(d)); } }; });
  /* апта беттері (#w1…#w15) */
  if (typeof renderModule === "function") { var rm = renderModule; window.renderModule = function (m, i) { rm.apply(this, arguments); var id = m && m.id, d = ORDER.map(function (q) { return D[q]; }).filter(function (q) { return q.page === id; })[0], M = document.getElementById("main"); if (d && M && !M.querySelector(".lc-sw")) { var h = M.querySelector(".mh") || M.querySelector("h1"); if (h) h.insertAdjacentHTML("afterend", sw(d)); } }; }
  var ac = PAGES.ac; PAGES.ac = function (m, i) { ac(m, i); if (i === "syl") { var t = m.querySelector(".sec-tabs"); var O = ORDER.filter(function (q) { return /^(acbook|w\d)/.test(D[q].page); }); if (t && O.length) t.insertAdjacentHTML("afterend", '<section class="lc-top"><h2>Дайын лекциялар</h2><div class="lc-cards">' + O.map(function (q) { return card(D[q]); }).join("") + "</div></section>"); } };
  window.CHB_LECT = { add: function (d) { D[d.id] = d; ORDER.push(d.id); if ((/^#(lec|acbook|ac\/syl)/.test(location.hash) || location.hash === "#" + d.page) && window.chbRR) { if (/^#lec/.test(location.hash) && document.getElementById("main") && !v) route(location.hash.slice(1)); else chbRR(); } }, close: shut };

  var st = document.createElement("style"); st.id = "lect-css";
  st.textContent = `
html.lc-on,html.lc-on body{overflow:hidden!important}
#chb-lc{position:fixed;inset:0;z-index:100000;display:flex;flex-direction:column;--pa:#0B3BE8;background:var(--bench);color:var(--ink);font-family:var(--f-read)}
#chb-lc *,.lc-pg *{box-sizing:border-box}
#chb-lc [hidden]{display:none!important}
.lc-stage{flex:1;min-height:0;overflow:hidden;position:relative}.port .lc-stage{overflow-y:auto;overscroll-behavior:contain}
.lc-fit{position:relative;margin:0 auto}.lc-slide{pointer-events:none;transform-origin:0 0;position:absolute;left:0;top:0}.lc-ink{position:absolute;inset:0;width:100%;height:100%;pointer-events:none;touch-action:none;cursor:crosshair;z-index:5}
.lasing .lc-stage{cursor:none}.lc-laser{position:fixed;left:-13px;top:-13px;width:26px;height:26px;border-radius:50%;background:#ff2a1a;border:5px solid rgba(255,120,100,.6);background-clip:padding-box;pointer-events:none;z-index:30}
.lc-black{position:absolute;inset:0;background:#000;z-index:40}
.lc-bar{--surface:#081A72;--line:#2F47B4;--ink:#fff;--ink2:#C3D1F3;--pa:#38CFF5;color:#fff;position:relative;display:grid;grid-template-columns:1fr auto 1fr;align-items:center;gap:8px;padding:6px 14px calc(6px + env(safe-area-inset-bottom,0px));background:var(--surface);border-top:1px solid var(--line);z-index:20}
.lc-pr{position:absolute;left:0;top:-3px;height:3px;background:var(--pa);transition:width .25s}
.lc-l,.lc-c,.lc-r{display:flex;align-items:center;gap:4px}.lc-r{justify-content:flex-end}.lc-n{min-width:74px;text-align:center;font-size:17px;color:var(--ink2)}.lc-n b{color:var(--ink)}
.lc-b{display:inline-flex;align-items:center;gap:7px;min-width:44px;min-height:44px;justify-content:center;padding:0 10px;border:1px solid transparent;border-radius:9px;background:none;color:var(--ink);font:600 14px var(--f-read);cursor:pointer;white-space:nowrap}.lc-b svg{width:22px;height:22px;flex:none}.lc-b:hover{background:rgba(255,255,255,.14)}.lc-b[aria-pressed=true]{background:#fff;color:#081A72}.lc-b:disabled{opacity:.35;cursor:default}
.lc-c .lc-b{border-color:var(--line);width:62px}.lc-c .lc-b[data-b=next]{background:#fff;border-color:#fff;color:#0B3BE8}
#chb-lc :is(button,a,input,.lc-t):focus-visible{outline:3px solid var(--pa);outline-offset:2px}
.lc-pens{position:absolute;left:50%;transform:translateX(-50%);bottom:calc(66px + env(safe-area-inset-bottom,0px));display:flex;gap:4px;padding:6px;background:var(--surface);border:1px solid var(--line);border-radius:12px;box-shadow:0 8px 26px rgba(10,25,40,.18);z-index:21}
.lc-pens button{display:inline-flex;align-items:center;justify-content:center;gap:6px;min-width:44px;height:44px;border:0;border-radius:9px;background:none;color:var(--ink);font:600 14px var(--f-read);cursor:pointer;white-space:nowrap}.lc-pens .t{padding:0 10px}.lc-pens svg{width:20px;height:20px}.lc-pens i{width:24px;height:24px;border-radius:50%}.lc-pens [aria-pressed=true]{box-shadow:inset 0 0 0 2px var(--pa)}
.lc-note{position:absolute;right:12px;top:12px;bottom:74px;width:350px;max-width:calc(100vw - 24px);overflow:auto;padding:16px 18px;background:var(--surface);border:1px solid var(--line);border-radius:12px;box-shadow:0 12px 34px rgba(10,25,40,.2);z-index:22;font-size:16px;line-height:1.5}.lc-note p{margin:0 0 8px}.lc-note h3{margin:14px 0 4px;font-size:17px}.lc-note ul{margin:0 0 12px;padding-left:20px}.lc-note li{margin:6px 0}.lc-tm{font-size:19px}.lc-ck{color:var(--pa)}.lc-sm{font-size:14px;color:var(--ink2)}.lc-win{width:100%;min-height:46px;border:1px solid var(--line);border-radius:9px;background:none;color:inherit;font:600 15px var(--f-read);cursor:pointer;margin-bottom:8px}
@media(min-width:1100px){#chb-lc:has(.lc-note:not([hidden])):not(.port) .lc-stage{margin-right:374px}}
.lc-toast{position:absolute;left:50%;bottom:80px;transform:translateX(-50%);padding:12px 18px;border-radius:10px;background:var(--ink);color:var(--surface);z-index:50}
.lc-grid{position:absolute;inset:0;overflow:auto;background:var(--bench);z-index:35;padding:16px 22px 40px}.lc-gh{display:flex;gap:10px;align-items:center;position:sticky;top:-16px;margin:0 -22px 14px;padding:12px 22px;background:var(--bench);border-bottom:1px solid var(--line);z-index:2}.lc-gh h2{margin:0;flex:1;font-size:22px}.lc-gh button{min-height:44px;padding:0 16px;border:1px solid var(--line);border-radius:9px;background:var(--surface);color:inherit;font:600 15px var(--f-read);cursor:pointer}.lc-gh .lc-pdf{background:var(--pa);border-color:var(--pa);color:#fff}
.lc-gl{list-style:none;margin:0;padding:0;display:grid;grid-template-columns:repeat(auto-fill,minmax(260px,1fr));gap:16px}.lc-gi{margin:0}.lc-t{display:block;font:600 15px var(--f-read);text-align:left;cursor:pointer}.lc-t>span{display:block;padding:6px 2px}
.lc-th{position:relative;aspect-ratio:16/9;overflow:hidden;border:1px solid var(--line);border-radius:9px;background:var(--bench)}.lc-th>div{width:1600px;height:900px;transform-origin:0 0;position:absolute;left:0;top:0;pointer-events:none}.lc-th .lc-s{height:900px}[aria-current] .lc-th{outline:3px solid var(--pa)}
/* --- слайд: Golos Text (ParaType, SIL OFL) --- */
@font-face{font-family:'CB Golos';font-weight:600;font-display:swap;src:url(img/0203eb91f721ef.woff) format('woff')}@font-face{font-family:'CB Golos';font-weight:700;font-display:swap;src:url(img/dad9ebdd804284.woff) format('woff')}
#chb-lc .lc-stage,.lc-th,.lc-pg{background:#F1F5FF!important}
.lc-s{--ink:#0B1B4A;--ink2:#4D5C86;--line:#D3DEFA;--surface:#fff;--bench:#F1F5FF;--pa:#0B3BE8;--cy:#38CFF5;--nv:#081A72;--gf:"CB Golos",var(--f-read);position:relative;height:100%;min-height:inherit;color:var(--ink);font:600 24px/1.38 var(--gf);text-align:left;overflow:hidden;pointer-events:none}.lc-s>:is(.tp-p,.tp-b){pointer-events:auto}
.tp-sc{pointer-events:none}.tp-p{position:absolute;left:0;top:0;width:500px;height:744px;padding:38px 44px 36px 48px;display:flex;flex-direction:column;color:var(--ink)}.tp-hd{flex:none;color:#fff}.lc-s:not(.cov) .tp-hd{margin:-38px -44px 0 -48px;padding:34px 44px 24px 48px;background:#0B3BE8;border-radius:0 0 34px 0}.ns .tp-p{height:900px}.cov .tp-p{width:720px;padding-left:72px;color:#fff}
.tp-b{position:absolute;left:532px;right:36px;top:32px;height:704px}.ns .tp-b{height:836px;pointer-events:none!important}.ns .tp-b>*{pointer-events:auto}.cov .tp-b{display:none}
.tp-k{display:flex;align-items:center;gap:12px;font-size:22px;margin-bottom:34px;flex:none}.tp-k img{width:46px;height:46px;object-fit:contain;padding:5px;background:#fff;border-radius:12px}.tp-k span{margin-left:auto;color:#C9D6FF}
:root body .lc-s.lc-s.lc-s h2{font:700 45px/1.14 var(--gf)!important;margin:0 0 14px!important;padding:0!important;border:0!important;letter-spacing:-.005em!important;color:#fff!important;background:none!important}:root body .lc-s.lc-s.cov h2{font-size:118px!important;line-height:1!important;margin:52px 0 24px -5px!important}.lc-s.cov .tp-l{font-size:34px;max-width:560px}
:root body .lc-s.lc-s.lc-s h3{font:700 30px/1.18 var(--gf)!important;margin:0 0 8px!important;padding:0!important;border:0!important;letter-spacing:0!important;color:inherit!important}
.lc-s .tp-l{font-size:25px;line-height:1.38;color:#D5DFFF}.tp-key{margin-top:22px;padding:20px 24px;border-radius:20px;background:#fff;border:1.5px solid var(--line)}.tp-key>b{display:block;font-size:21px;line-height:1.25;color:var(--pa);margin-bottom:6px}.lc-s:not(.cov) .tp-key{margin-top:18px;padding:15px 22px}.lc-s:not(.cov) :is(.tp-hd,.tp-dl)+.tp-key{margin-top:auto}.lc-s:not(.cov) .tp-hd+.tp-key.big{margin-top:24px}.cov .tp-key{background:rgba(255,255,255,.13);border-color:transparent}.cov .tp-key>b{color:#8BE6FF}.tp-key.big p{color:var(--pa);font:700 84px/1 var(--gf);font-variant-numeric:tabular-nums}.lc-s .tp-hd+.tp-key,.lc-s .tp-dl+.tp-key,.lc-s .tp-ch+.tp-key{margin-top:auto}.lc-s .tp-hd+.tp-key.big{margin-top:26px}.tp-lg+.tp-key{margin-top:auto}.lc-s button.w{margin-top:18px;background:var(--pa);border-color:var(--pa);color:#fff;width:100%}
.lc-s p{margin:0;font-size:inherit;line-height:inherit;max-width:none;color:inherit}.lc-s :is(ul,ol){margin:0;padding:0;list-style:none}.lc-s li{margin:0;font:inherit;line-height:1.3}.lc-s b{font-weight:700}
.lc-s sub,.lc-s sup{line-height:0;font-size:.66em}.lc-s svg text{font-family:var(--gf);font-weight:700;fill:var(--ink)}
:where(.lc-s) .cd{background:#fff;border:1.500px solid var(--line);border-radius:22px;padding:22px 26px;min-width:0;position:relative}:where(.lc-s) .cd.nv{background:var(--nv);border-color:var(--nv);color:#fff}:where(.lc-s) .cd.bl{background:#DCE6FF;border-color:#BACBFF}
:where(.lc-s) .pl{display:inline-block;padding:7px 18px;border-radius:20px;font:700 22px/1.25 var(--gf);background:#E3EBFF;color:var(--pa)}
:where(.lc-s) .mut{color:var(--ink2)}:where(.lc-s) .nv .mut{color:#C3D1F3}
:where(.lc-s) .gr{display:grid;gap:18px}.g22{grid-template-columns:1fr 1fr;grid-template-rows:1fr 1fr;height:100%}.lc-s .co{margin:0}:where(.lc-s) .co{display:flex;flex-direction:column;gap:16px;min-width:0;min-height:0;height:100%}
.lc-s :is(button,.lb){font:700 24px/1.15 var(--gf);min-height:60px;padding:8px 24px;border:2px solid var(--line);border-radius:18px;background:#fff;color:var(--ink);cursor:pointer;text-align:center;text-decoration:none;display:inline-flex;align-items:center;justify-content:center;gap:12px;transition:background .15s,border-color .15s}.lc-s button:hover{border-color:var(--pa)}.lc-s button[aria-pressed=true]{background:var(--pa);border-color:var(--pa);color:#fff}.lc-s button.pr{background:var(--pa);border-color:var(--pa);color:#fff}.lc-s button:disabled{opacity:.38;cursor:default}
.lc-row{display:flex;flex-wrap:wrap;gap:14px;align-items:center}
.lc-s [data-s]{opacity:0;visibility:hidden;transform:translateY(16px)}.lc-s [data-s].in{opacity:1;visibility:visible;transform:none;transition:opacity .4s,transform .45s cubic-bezier(.2,.8,.2,1)}
/* әлі ашылмаған адымның орны бос қалмайды: жиегі мен нөмірі көрінеді */
.lc-s .stp{display:grid;grid-template-columns:54px 1fr;gap:22px;align-items:center;padding:14px 24px}:where(.lc-s) .stp>i{font:700 26px/54px var(--gf);width:54px;height:54px;border-radius:50%;background:var(--pa);color:#fff;text-align:center;font-style:normal}:where(.lc-s) .nv.stp>i{background:#fff;color:var(--nv)}
.lc-s .stp[data-s]:not(.in){opacity:1;visibility:visible;transform:none;background:transparent;border:2px dashed #B4C5F5;box-shadow:none}:where(.lc-s) .stp[data-s]:not(.in)>*{visibility:hidden}.lc-s .stp[data-s]:not(.in)>i{visibility:visible;background:#DCE6FF;color:#6479BC}
@keyframes lxin{from{opacity:0;transform:translateY(26px)}}@media(prefers-reduced-motion:no-preference){.go :is(.cd,.fx):not([data-s]){animation:lxin .55s calc(var(--i,0)*70ms) cubic-bezier(.2,.8,.2,1) backwards}}@media(prefers-reduced-motion:reduce){.lc-s [data-s].in{transition:none}}
.lc-3d{position:relative;overflow:hidden}.lc-3d canvas{position:absolute;inset:0;width:100%!important;height:100%!important}.lc-w8{position:absolute;inset:0;display:grid;place-items:center;font-size:26px}
.port .lc-s{height:auto;font-size:28px;display:flex;flex-direction:column}.port .tp-p{position:relative;width:auto!important;height:auto!important;padding:30px 36px 12px!important}.port .cov .tp-p{background:var(--pa);padding-bottom:36px!important}.port .lc-s:not(.cov) .tp-hd{margin:-30px -36px 0;padding:30px 36px 28px;border-radius:0 0 34px 34px}.port .tp-sc{height:var(--ph);flex:none}.port .tp-b{position:relative;left:0;right:0;top:0;height:auto!important;padding:28px 32px 60px}.port .g22{grid-template-columns:1fr;grid-template-rows:none;height:auto}.port .co{height:auto}.port .lc-s .tp-l{font-size:29px}:root body .port .lc-s.lc-s.cov h2{font-size:92px!important;margin-top:16px!important}
/* --- ақшыл түр --- */
#chb-lc.lt .lc-bar{--surface:#fff;--line:#DDE6F7;--ink:#1E2B4D;--ink2:#5F6F93;--pa:#3E74E6;color:#1E2B4D}#chb-lc.lt .lc-b:hover{background:#EEF4FF}#chb-lc.lt .lc-b[aria-pressed=true]{background:#DCE8FF;color:#1E2B4D}#chb-lc.lt .lc-c .lc-b[data-b=next]{background:#3E74E6;border-color:#3E74E6;color:#fff}#chb-lc.lt .lc-stage{background:#F7FAFF!important}
.lc-s.lt{--ink:#1E2B4D;--ink2:#5F6F93;--line:#DDE6F7;--bench:#F7FAFF;--pa:#3E74E6;--ac:#C9531D;--a2:#DCE8FF;--a3:#EEF4FF;background:#F7FAFF;font:600 21px/1.42 var(--gf)}
.lc-s.lt .tp-p{width:auto;right:0;height:auto;padding:36px 56px 0}.lc-s.lt:not(.cov) .tp-hd{margin:0;padding:0;background:none;border-radius:0;color:var(--ink);display:flex;gap:22px;align-items:flex-start}
.lt-no{font:700 19px/1 var(--gf);color:#2C5FCF;background:var(--a2);border-radius:12px;padding:13px 16px;white-space:nowrap}
:root body .lc-s.lc-s.lc-s.lt h2{font-size:38px!important;margin:0!important;color:var(--ink)!important}.lc-s.lt .tp-l{font-size:20px;color:var(--ink2);margin-top:5px}
.lc-s.lt .tp-b{left:56px;right:56px;top:140px;height:688px}.lt-ft{position:absolute;left:56px;right:56px;bottom:22px;display:flex;align-items:center;gap:14px;font-size:16px;line-height:1.2;color:var(--ink2)}.lt-w{display:flex;gap:6px}.lt-w u{width:26px;height:6px;border-radius:3px;background:var(--a2)}.lt-w .y{background:#8FB0F3}.lt-w .n{background:var(--pa);width:44px}.lt-ft>*{white-space:nowrap}.lt-ft em{margin-left:auto;font-style:normal;text-align:right}
.lt .cd{border-radius:20px;padding:20px 26px;border-color:var(--line)}.lt .lb{display:block;min-height:0;padding:0;border:0;background:none;cursor:auto;text-align:left;font:700 17px/1.25 var(--gf);color:#2C5FCF;margin-bottom:8px}.lt .ph{color:var(--ink2);font-size:19px;line-height:1.38}.lt .pn{background:linear-gradient(#EAF2FF,#F4F8FF);border-radius:24px;position:relative}
.lt .fo{font:600 27px/1.3 var(--gf);display:flex;align-items:center;gap:10px;flex-wrap:wrap;font-variant-numeric:tabular-nums}.lt .lk-f{display:inline-flex;flex-direction:column;text-align:center;line-height:1.25;vertical-align:middle}.lt .lk-f i{font-style:normal;padding:2px 8px}.lt .lk-f i+i{border-top:2px solid var(--ink)}.lt .cA{color:#2C5FCF}.lt .cH{color:var(--ac)}.lt .lk-n{white-space:nowrap}
.lc-s.lt button{font-size:20px;min-height:52px;padding:6px 20px;border-width:1.5px;border-radius:14px}.lt svg text{font-weight:600}
.lc-s.lt .lk-r{font-size:21px;font-weight:600;font-family:var(--gf);display:flex;align-items:center;gap:20px;white-space:nowrap}.lc-s.lt .lk-r input[type=range]{flex:1;width:auto;padding:0;border:0;min-width:0;-webkit-appearance:none;appearance:none;height:8px!important;border-radius:4px!important;margin:16px 0!important;background:linear-gradient(90deg,var(--pa) var(--p),#D5E1F8 var(--p))!important}.lc-s.lt .lk-r input[type=range]::-webkit-slider-thumb{-webkit-appearance:none;width:30px!important;height:30px!important;margin:0!important;border-radius:50%;background:#fff!important;border:5px solid var(--pa)!important;box-shadow:none!important;cursor:pointer}.lc-s.lt .lk-r input[type=range]::-moz-range-thumb{width:20px;height:20px;border-radius:50%;background:#fff;border:5px solid var(--pa)}.lc-s.lt .lk-r b{min-width:112px;text-align:right;font-variant-numeric:tabular-nums}
.lt .stp[data-s]:not(.in){border:1.5px dashed #C3D3F5}
/* sd: сол жақ баған — тақырып, сұрақ, түсіндірме; оң жағы — бір көрініс */.lc-s.lt.lt-sd .tp-p{width:500px;right:auto;padding:0}:root .lc-s.lt.lt-sd:not(.cov) .tp-hd{display:block;height:286px;padding:40px 36px 0 56px;background:#DFE9FF;border-radius:0 0 34px 0}.lc-s.lt.lt-sd .lt-no{display:inline-block;background:#fff;margin:0 0 20px}.lc-s.lt.lt-sd .tp-l{font-size:22px;color:#46587F;margin-top:12px}.lc-s.lt.lt-sd.sn .tp-b{left:0;right:0;top:0;height:740px}.sd-l{position:absolute;left:56px;width:414px;top:312px;bottom:0;display:flex;flex-direction:column;gap:16px}.sd-l>.bl:last-child{margin-top:auto}.sd-r{position:absolute;left:540px;right:56px;top:48px;bottom:0}.lc-s.lt.lt-sd .sd-l .cd{padding:20px 24px;font-size:22px;line-height:1.4}.port .lc-s.lt.lt-sd .tp-p{width:auto}:root .port .lc-s.lt.lt-sd:not(.cov) .tp-hd{display:block;height:auto;margin:-28px -32px 0;padding:28px 32px 26px}.port .lc-s.lt.lt-sd.sn .tp-b{height:auto}.port :is(.sd-l,.sd-r){position:relative;left:0;right:0;top:0;width:auto}.port .sd-r{margin-top:18px}.port .lc-s.lt.lt-sd .sd-l .cd,.port .lc-s.lt.lt-sd .tp-l{font-size:26px}
/* lt + сахна: төменгі 170 px — сахнаның pH шкаласы */.lc-s.lt.sn{background:none}.lc-s.lt.sn .tp-b{height:592px;pointer-events:none}.lc-s.lt.sn .tp-b :is(.cd,button,label,input){pointer-events:auto}.lc-s.lt.sn .lt-ft{bottom:12px;font-size:15px}.lc-pg:has(.sn),.lc-th:has(.sn){background:#F7FAFF!important}.port .lc-s.lt.sn .tp-b{height:auto}.port .lc-s.lt.sn .lt-ft{bottom:0;font-size:21px}
.lt .lx-fl.bk{aspect-ratio:544/654}.lt .lx-fl.bk>i{-webkit-mask:url(img/2dc1dcff582526.webp) 0 0/100% 100%;mask:url(img/2dc1dcff582526.webp) 0 0/100% 100%}
.port .lc-s.lt{font-size:26px}.port .lc-s.lt .tp-p{padding:28px 32px 4px!important}.port .lc-s.lt:not(.cov) .tp-hd{margin:0;padding:0;border-radius:0;flex-direction:column;gap:14px}.port .lc-s.lt .tp-l{font-size:25px}.port .lc-s.lt .tp-b{left:0;right:0;top:0;padding:20px 32px 24px}.port .lt-ft{position:relative;left:0;right:0;bottom:0;margin:0 32px 40px;flex-wrap:wrap;font-size:21px}.port .lt-ft em{white-space:normal;margin:0;text-align:left;width:100%}.port .lt .lb{font-size:23px}.port .lt .ph{font-size:24px}.port .lc-s.lt button{font-size:25px;min-height:72px}.port .lt .fo{font-size:30px}
/* --- сайт беттері --- */
.lc-sw{display:inline-flex;gap:3px;padding:3px;margin:10px 0 16px;border:1px solid var(--line);border-radius:11px;background:var(--surface)}.lc-sw a{display:flex;align-items:center;min-height:44px;padding:0 20px;border-radius:8px;font:600 16px var(--f-read);color:var(--ink2);text-decoration:none}.lc-sw a.on{background:var(--pa);color:#fff}.lc-sw a:not(.on):hover{color:var(--ink);background:color-mix(in srgb,var(--pa) 10%,transparent)}
.lc-top{margin:18px 0 26px}.lc-top h2{margin:0 0 10px;font-size:22px}.lc-cards{display:grid;grid-template-columns:repeat(auto-fill,minmax(270px,1fr));gap:12px}.lc-card{display:grid;gap:4px;padding:16px 18px;border:1px solid var(--line);border-radius:10px;background:var(--surface);color:var(--ink);text-decoration:none}.lc-card b{font-size:19px}.lc-card span{color:var(--ink2);font-size:15px}.lc-card:hover{border-color:var(--pa)}
#lc-print{display:none}.lc-pg{position:relative;width:1600px;height:900px;overflow:hidden;break-after:page;page-break-after:always;background:#fff;--bench:#fff;--surface:#fff;--ink:#17212B;--ink2:#526170;--line:#DCE2E8;--pa:#0F766E;color:#17212B;font-family:var(--f-read);-webkit-print-color-adjust:exact;print-color-adjust:exact}.lc-pg .lc-s{height:900px}.lc-pg .np{display:none!important}.lc-pg *{box-shadow:none!important}
@media(max-width:1380px){.lc-r .lc-b span,.lc-l .lc-b span{display:none}}
@media(max-width:759px){.lc-b.wd{display:none}.lc-bar{padding:6px 8px calc(6px + env(safe-area-inset-bottom,0px));gap:2px}.lc-b{padding:0 8px}.lc-c .lc-b{width:50px}.lc-n{min-width:54px;font-size:15px}.lc-r{gap:0}.lc-note{left:12px;right:12px;width:auto;top:auto;max-height:60vh}.lc-grid{padding:16px 12px 40px}.lc-gh{margin:0 -12px 12px;padding:10px 12px}.lc-gh h2{font-size:18px}.lc-gl{grid-template-columns:1fr 1fr;gap:10px}.lc-t>span{font-size:13px}}
`;
  document.head.appendChild(st);
})();
/* LECT-END */