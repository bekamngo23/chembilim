/* LDESK-BEGIN */
/* chembilim · LDESK (V344): «Зертхана» беттері.
   Бір қатар қойынды; «Үйрену» мен «Тапсырмалар» Практика бөліміне көшті (ескі #labs/… сілтемелері жұмыс істейді).
   Реакциялар, титрлеу, жалын сынағы, белгісіз қоспа, қоспаны бөлу — бір экрандық беттер, суреттейтін — G2D. */
(function boot(n) {
  if (window.LDESK) return;
  if (!window.G2D || !window.PAGES || !PAGES.labs || typeof LABT === "undefined" || typeof MYSI === "undefined" || typeof LTASKS === "undefined" || !window.NF || !NF.tabs) { if ((n || 0) < 400) setTimeout(function () { boot((n || 0) + 1); }, 50); return; }
  var G = G2D, L = window.LDESK = {}, $ = function (s, r) { return (r || document).querySelector(s); }, all = function (s, r) { return [].slice.call((r || document).querySelectorAll(s)); }, rnd = Math.random;
  function nm(k, d) { var t = LABT.filter(function (q) { return q[0] === k; })[0]; return t ? t[1] : d; }
  var LAB = [["bench", "3D үстел"], ["free", "Реакциялар"], ["titr", "Титрлеу"], ["flame", "Жалын сынағы"], ["app", "Аппараттар"], ["works", "Зертханалық жұмыс"]];
  function learn() { return ["mol", "mol3d", "rxn", "why", "safety"].filter(function (k) { return k !== "mol3d" || NF.tabs.mol3d; }).map(function (k) { return [k, { mol: "Молекула құрастыру", mol3d: "3D молекулалар", rxn: "Реакция анимациясы", why: "Түс себебі", safety: "Қауіпсіздік" }[k]]; }); }
  var TSK = [["tasks", "Реакция тапсырмалары"], ["mystery", "Белгісіз қоспа"], ["sep", "Қоспаны бөлу"], ["report", "Есеп жазу"]];
  L.groups = function () { return { lab: LAB, learn: learn(), tasks: TSK }; };
  function has(a, k) { return a.some(function (q) { return q[0] === k; }); }

  PAGES.labs = function (A, t) {
    /* ескі атаулар: бөлек модульдер LABT-ке қосқан қойындылар да ашылады */
    var LR = learn(), g = has(TSK, t) ? "tasks" : has(LR, t) ? "learn" : "lab", T = g === "lab" ? LAB : g === "learn" ? LR : TSK;
    if (t === "mol3d" && !NF.tabs.mol3d) return PAGES.labs(A, "mol");
    if (!has(T, t)) { if (t && (NF.tabs[t] || has(LABT, t))) { g = "learn"; T = LR = LR.concat([[t, nm(t, t)]]); } else t = "bench"; }
    var H1 = { lab: "Виртуалды зертхана", learn: "Зертханада үйрену", tasks: "Зертханалық тапсырмалар" }[g];
    A.className = "main wide part-a ld-pg";
    A.innerHTML = '<div class="mh ld-mh">' + (g === "lab" ? "" : '<p class="crumb"><a href="#practice">Практика</a></p>') + "<h1>" + H1 + '</h1></div><nav class="x-tabs2 ld-tabs" aria-label="' + H1 + '">' + T.map(function (q) { return '<a href="#labs' + (q[0] === "bench" ? "" : "/" + q[0]) + '"' + (q[0] === t ? ' class="on" aria-current="page"' : "") + ">" + q[1] + "</a>"; }).join("") + '</nav><div id="lbp" class="lbp" data-emb="1"></div>';
    var e = $("#lbp", A); EMB = 1; L.busy = 0;
    try { t === "bench" ? lab3dPage(e) : VIEW[t] ? VIEW[t](e, t) : t === "report" ? reportLab(e) : t === "safety" ? xSafety(e) : NF.tabs[t] ? NF.tabs[t](e) : PAGES.lab(e, t); } finally { EMB = 0; }
    var h = "#labs" + (t === "bench" ? "" : "/" + t); try { if (location.hash !== h) history.replaceState(null, "", h); curKey = h.slice(1); } catch (x) {}
    nav(g !== "lab"); setTimeout(function () { nav(g !== "lab"); if (g !== "lab") all(".backbtn,.nd-bk", A).forEach(function (b) { if (b.tagName === "A") { b.setAttribute("href", "#practice"); b.onclick = null; } b.setAttribute("aria-label", "Практикаға қайту"); }); }, 60);
    var on = $(".ld-tabs .on", A); if (on && on.parentNode.scrollWidth > on.parentNode.clientWidth) on.parentNode.scrollLeft = on.offsetLeft - 40;
  };
  /* көшкен беттерде мәзірде «Практика» белгіленеді */
  function nav(pr) { if (!pr) return; all('header a[href="#labs"],aside a[href="#labs"],nav a[href="#labs"],.side a[href="#labs"]').forEach(function (a) { if (a.closest("#main")) return; var b = $('a[href="#practice"]', a.parentNode) || $('a[href="#practice"]', a.parentNode.parentNode); if (!b) return; if (a.classList.contains("on")) { a.classList.remove("on"); b.classList.add("on"); } if (a.hasAttribute("aria-current")) { a.removeAttribute("aria-current"); b.setAttribute("aria-current", "page"); } }); }

  /* кеш жүктелген модуль бетті қайта салғанда, басталған жұмыс жоғалмайды */
  document.addEventListener("pointerdown", function (e) { if (e.target.closest && e.target.closest("#lbp")) L.busy = 1; }, true);
  var rr0 = window.chbRR; if (typeof rr0 === "function") window.chbRR = function () { if (L.busy && /^#labs/.test(location.hash) && document.getElementById("lbp")) return; return rr0.apply(this, arguments); };

  /* ================= ортақ бөлшектер ================= */
  function shell(A, left, label) { A.innerHTML = '<div class="ld"><section class="ld-p">' + left + '</section><section class="ld-s" aria-label="' + label + '"></section></div>'; return { p: $(".ld-p", A), s: $(".ld-s", A) }; }
  function chip(k, v, lab, c, on, x) { return '<button type="button" class="ld-c' + (on ? " on" : "") + '" data-' + k + '="' + v + '"' + (on != null ? ' aria-pressed="' + !!on + '"' : "") + (x || "") + ">" + (c ? '<i style="--c:' + c + '"></i>' : "") + "<span>" + lab + "</span></button>"; }
  function seg(k, items, on) { return '<div class="ld-seg" role="group">' + items.map(function (q) { return '<button type="button" data-' + k + '="' + q[0] + '" aria-pressed="' + (q[0] === on) + '">' + q[1] + "</button>"; }).join("") + "</div>"; }
  function more(items) { return '<details class="ld-m"><summary aria-label="Қосымша" title="Қосымша"><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="5" cy="12" r="1.8"/><circle cx="12" cy="12" r="1.8"/><circle cx="19" cy="12" r="1.8"/></svg></summary><div>' + items + "</div></details>"; }
  document.addEventListener("click", function (e) { all("details.ld-m[open]").forEach(function (d) { if (!d.contains(e.target) || e.target.closest("[data-close]")) d.open = false; }); });
  function pts(n) { if (!P.tk) P.tk = { pts: 0, ok: 0, all: 0, streak: 0, best: 0, t: {} }; P.tk.pts += n; }
  function shuffle(a) { a = a.slice(); for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(rnd() * (i + 1)), x = a[i]; a[i] = a[j]; a[j] = x; } return a; }
  L.shell = shell; L.chip = chip; L.seg = seg; L.more = more; L.$ = $; L.all = all;

  /* ыдыс күйі: мәндер жұмсақ ауысады, тұнба шөгеді, көпіршік шығады */
  function VS(id) { return { id: id, lv: 0, tl: 0, c: G.WATER, tc: G.WATER, a: .34, p: 0, tp: 0, pc: [255, 255, 255], tu: 0, gas: 0, hot: 0, bub: [], st: [], amp: 0, vo: 0, tv: 0 }; }
  function vset(v, o) { if (o.lv != null) v.tl = o.lv; if (o.col) v.tc = G.hex(o.col); if (o.ppt !== undefined) { if (o.ppt) { var c = G.hex(o.ppt), nw = v.tp < .5 || Math.abs(c[0] - v.pc[0]) + Math.abs(c[1] - v.pc[1]) + Math.abs(c[2] - v.pc[2]) > 30; v.tp = o.ph || 24; v.pc = c; if (nw) v.tu = 1; } else { if (v.tp > 1) v.tu = .6; v.tp = 0; } } if (o.gas != null) v.gas = o.gas; if (o.hot != null) v.hot = o.hot; if (o.now) { v.lv = v.tl; v.c = v.tc; v.p = v.tp; v.tu = 0; } }
  function vstep(v, dt) {
    var k = 1 - Math.exp(-dt * 3.2); v.lv += (v.tl - v.lv) * k; v.c = G.mix(v.c, v.tc, 1 - Math.exp(-dt * 2.6)); v.vo += (v.tv - v.vo) * k; var ta = G.colourless(v.c) ? .34 : .88; v.a += (ta - v.a) * k;
    v.p += (v.tp - v.p) * (1 - Math.exp(-dt * (v.tp > v.p ? .75 : 1.8))); v.tu = Math.max(0, v.tu - dt * (v.tp ? .3 : .8)); v.amp *= Math.exp(-dt * 2.4);
    var r = Math.max(4, G.rAt(v.id, Math.max(4, v.lv * .5)) - 4), nb = (v.gas ? 42 : 0) + (v.hot ? 12 : 0); if (v.lv > 6 && rnd() < dt * nb) v.bub.push([(rnd() * 2 - 1) * r * .8, 4 + rnd() * 6, .8 + rnd() * (v.gas ? 2.6 : 1.6), rnd() * 6]);
    v.bub = v.bub.filter(function (b) { b[1] += dt * (26 + b[2] * 18); b[2] += dt * .5; if (b[1] > v.lv - 1) { v.amp = Math.min(1, v.amp + .05); return false; } return true; });
    if ((v.hot || v.gas) && v.lv > 6 && rnd() < dt * 7) v.st.push([(rnd() - .5) * 12, 0, 6 + rnd() * 5]); v.st = v.st.filter(function (s) { s[1] += dt; return s[1] < 2.4; });
  }
  function vdraw(g, S, v, x, y, s, o) {
    o = o || {}; G.vessel(g, S, { id: v.id, x: x, y: y, s: s, rot: o.rot, lv: v.lv, col: v.c, a: v.a, vo: v.vo, amp: v.amp * 1.6, tilt: o.tilt, noScale: o.noScale, noShadow: o.noShadow, ppt: v.p > .4 ? { h: v.p, col: v.pc } : null, turb: v.tu > .01 ? { k: v.tu, col: v.pc } : null, inside: function (c, lv, r) {
      if (v.tu > .03) for (var i = 0; i < 26; i++) { var f = (G.rn(i) + S.t * (.06 + .05 * G.rn(i + 5))) % 1; c.fillStyle = G.rgba(v.pc, .8 * v.tu); c.beginPath(); c.arc((G.rn(i + 31) * 2 - 1) * r * .85 + Math.sin(S.t + i) * 2, -lv * (1 - f), 1 + G.rn(i + 8) * 1.8, 0, 7); c.fill(); }
      v.bub.forEach(function (b) { G.bubble(c, b[0] + Math.sin(S.t * 5 + b[3]) * 1.3, -b[1], b[2]); }); } });
    var h = G.DEF[v.id].h * s; v.st.forEach(function (q) { var f = q[1] / 2.4; G.puff(g, x + q[0] * s + Math.sin(q[1] * 3 + q[2]) * 6, y - h - f * 80, (q[2] + f * 22) * s, .2 * (1 - f) * Math.min(1, q[1] * 4), S.dk); });
  }
  L.VS = VS; L.vset = vset; L.vstep = vstep; L.vdraw = vdraw;

  /* ================= 1. Реакциялар және реакция тапсырмалары ================= */
  var SPC = [["OH", "OH⁻", "#cdd7f4", "NaOH"], ["NH3", "NH₃", "#cdd7f4", "NH₃"], ["H", "H⁺", "#f4cdcd", "HNO₃"], ["SCN", "SCN⁻", "#d8ecd0", "KSCN"], ["FCN", "[Fe(CN)₆]⁴⁻", "#e9dd9a", "K₄[Fe(CN)₆]"], ["DMG", "ДМГ", "#e6e0ee", "ДМГ"]];
  function plain(s) { var d = document.createElement("i"); d.innerHTML = fmt(s); all("sub", d).forEach(function (x) { x.textContent = x.textContent.replace(/\d/g, function (q) { return "₀₁₂₃₄₅₆₇₈₉"[q]; }); }); return d.textContent; }
  function free(A, mode) {
    if (!P.lab) P.lab = { tasks: {} }; var task = mode === "tasks" ? 0 : -1, s = newTube(), tab = "c", amt = 1, busy = 0, v = VS("tube"), q = [], po = null, last = null;
    if (task === 0) { for (var i = 0; i < LTASKS.length; i++) if (!P.lab.tasks[LTASKS[i].id]) { task = i; break; } }
    var U = shell(A, (task >= 0 ? '<div class="ld-task"></div>' : "") + '<div class="ld-row">' + seg("tb", [["c", "Ерітінділер"], ["r", "Реактивтер"]], tab) + '</div><div class="ld-cs"></div><div class="ld-amt"></div><div class="ld-out" aria-live="polite"></div><div class="ld-row ld-end"><button type="button" class="btn" data-hot>Қыздыру</button><button type="button" class="btn" data-clr>Тазалау</button>' + more(seg("vs", [["tube", "Сынауық"], ["beaker", "Стақан"], ["flask", "Колба"]], "tube") + '<details class="ld-log"><summary>Реакциялар журналы</summary><ol></ol></details>') + "</div>", "Реакция ыдысы");
    var SZ = { tube: [1.5, 62], beaker: [1.42, 78], flask: [1.42, 74] };
    G.stage(U.s, 620, 600, function (g, S, dt) {
      var X = 320, B = 545, z = SZ[v.id], base = B - 158, hh = G.DEF[v.id].h * z[0], top = base - hh; G.scene(g, S, 500); vstep(v, dt); S.hk = (S.hk || 0) + ((s.hot ? 1 : 0) - (S.hk || 0)) * Math.min(1, dt * 4);
      if (v.id === "tube") { G.stand(g, S, X - 150, B + 6, 440, 1); } else G.tripod(g, S, X, B, 156, v.id === "beaker" ? 190 : 186);
      G.bunsen(g, S, X, B, .82, S.hk, null, { h: 78, w: 30 }); vdraw(g, S, v, X, base, z[0], { noShadow: 1 }); if (v.id === "tube") G.clampArm(g, X - 150, X - 20, base - hh * .74);
      if (!po && q.length) { po = q.shift(); po.t = 0; }
      if (po) { po.t += dt; var k = po.t, a = G.ss(0, .35, k) * (1 - G.ss(1.15, 1.5, k)), lift = (1 - a) * 90, mx = X + (v.id === "tube" ? 10 : 24), my = top - 26, rot = -2.05 * G.ss(.2, .45, k) * (1 - G.ss(1, 1.3, k)); g.save(); g.globalAlpha = Math.min(1, a * 1.6);
        if (k > .42 && k < 1.08) { var sy = base - Math.max(6, v.lv) * z[0]; g.strokeStyle = G.rgba(G.mix(G.hex(po.c), [0, 0, 0], .06), G.colourless(G.hex(po.c)) ? .55 : .95); g.lineWidth = 5 * Math.sin(Math.PI * (k - .42) / .66) + 1; g.beginPath(); g.moveTo(mx, my); g.quadraticCurveTo(mx - 6, my + 12, mx - 7, my + 40); g.lineTo(mx - 7, sy); g.stroke(); g.strokeStyle = "rgba(255,255,255,.55)"; g.lineWidth = 1.2; g.beginPath(); g.moveTo(mx - 8, my + 40); g.lineTo(mx - 8, sy); g.stroke(); v.amp = Math.min(1.6, v.amp + dt * 5); }
        G.bottle(g, S, mx + lift * .5, my - lift * .2, rot, po.c, po.n, 1); g.restore();
        if (!po.d && k > .62) { po.d = 1; po.f(); sync(); } if (k > 1.5) po = null; }
    }, { label: "Реакция ыдысы: анимация" });
    function chips() {
      $(".ld-cs", U.p).innerHTML = tab === "c" ? LCATS.map(function (c) { return chip("c", c[0], fmt(scat(c[0]).lab), c[1] || "#dfeef4", s.cats.indexOf(c[0]) >= 0); }).join("") : LANS.map(function (a) { return chip("a", a[0], fmt(san(a[0]).lab), "#e8e2c4", s.ans.indexOf(a[0]) >= 0); }).join("") + SPC.map(function (a) { return chip("s", a[0], a[1], a[2], a[0] === "OH" ? s.OHs > 0 : a[0] === "NH3" ? s.NH3s > 0 : a[0] === "H" ? s.Hs > 0 : !!s.sp[a[0]]); }).join("");
      $(".ld-amt", U.p).innerHTML = tab === "r" ? '<span>Негіз бен қышқыл:</span>' + seg("am", [["1", "аз"], ["3", "артық"]], String(amt)) : "";
      all("[data-tb]", U.p).forEach(function (b) { b.setAttribute("aria-pressed", b.dataset.tb === tab); });
    }
    function pour(col, name, f) { s.n++; q.push({ c: col, n: name, f: f }); chips(); snd("click"); }
    function sync() {
      var E = evalTube(s); E.has = function (k) { return E.ppt.some(function (p) { return p.key === k; }); };
      vset(v, { lv: s.n ? Math.min(G.DEF[v.id].h * .78, SZ[v.id][1] * (.55 + .11 * s.n)) : 0, col: E.liq || "#d6ecf6", ppt: E.ppt.length ? E.ppt[0].col : null, ph: (v.id === "tube" ? 20 : 12) + 7 * E.ppt.length, gas: E.gas.length ? 1 : 0, hot: s.hot && s.n ? 1 : 0 });
      var cur = {}, nw = null; Object.keys(E.rx).forEach(function (k) { cur[k] = 1; if (!s.cur[k]) { s.log.push([E.rx[k].eq, E.rx[k].text]); nw = E.rx[k]; } }); s.cur = cur; if (nw) last = nw;
      $(".ld-out", U.p).innerHTML = last ? "<b>" + fmt(last.eq) + "</b><p>" + fmt(last.text) + "</p>" : "<p>" + (s.n ? s.cats.length ? "Көрінетін өзгеріс жоқ. Реактив қосып көріңіз." : "Енді ерітінді таңдаңыз." : "Ерітіндіні таңдаңыз, сосын реактив қосыңыз.") + "</p>";
      $(".ld-log ol", U.p).innerHTML = s.log.length ? s.log.slice().reverse().map(function (l) { return "<li><b>" + fmt(l[0]) + "</b><br>" + fmt(l[1]) + "</li>"; }).join("") : "<li>Әзірге реакция жоқ.</li>";
      var h = $("[data-hot]", U.p); h.textContent = s.hot ? "Салқындату" : "Қыздыру"; h.setAttribute("aria-pressed", s.hot); chips();
      if (task >= 0) { var T = LTASKS[task]; if (!P.lab.tasks[T.id] && T.ok(E, s)) { P.lab.tasks[T.id] = true; save(); snd("ok"); done = 1; } head(); }
    }
    var done = 0;
    function head() { var T = LTASKS[task], n = Object.keys(P.lab.tasks).length; $(".ld-task", U.p).innerHTML = '<div class="ld-tn"><button type="button" data-go="-1" aria-label="Алдыңғы тапсырма">‹</button><span>' + (task + 1) + " / " + LTASKS.length + '</span><button type="button" data-go="1" aria-label="Келесі тапсырма">›</button><em>Орындалғаны: ' + n + "</em></div><h2>" + fmt(T.t) + "</h2>" + (done ? '<p class="ld-ok">Орындалды. Келесі тапсырмаға өтіңіз.</p>' : P.lab.tasks[T.id] ? '<p class="ld-dn">Бұл тапсырма бұрын орындалған.</p>' : "<details><summary>Кеңес</summary><p>" + fmt(T.h) + "</p></details>"); }
    function clear() { var id = s.vessel; s = newTube(); s.vessel = id; q = []; po = null; last = null; v.bub = []; v.tu = 0; v.tp = v.p = 0; sync(); }
    U.p.addEventListener("click", function (e) {
      var b = e.target.closest("button"); if (!b) return; var d = b.dataset, k;
      if (d.tb) { tab = d.tb; chips(); } else if (d.am) { amt = +d.am; chips(); }
      else if (d.c) { k = d.c; if (s.cats.indexOf(k) < 0) { var c0 = LCATS.filter(function (x) { return x[0] === k; })[0]; pour(c0[1] || "#dfeef4", plain(scat(k).lab), function () { if (s.cats.indexOf(k) < 0) s.cats.push(k); }); tab = s.cats.length || q.length ? "r" : "c"; chips(); } }
      else if (d.a) { k = d.a; if (s.ans.indexOf(k) < 0) pour("#eef3f2", plain(san(k).lab), function () { if (s.ans.indexOf(k) < 0) s.ans.push(k); }); }
      else if (d.s) { k = d.s; var sp = SPC.filter(function (x) { return x[0] === k; })[0], m = amt; pour(k === "FCN" ? "#e9dd9a" : "#eaf2f6", sp[1].length > 8 ? "K₄[Fe]" : sp[1], function () { k === "OH" ? s.OHs += m : k === "NH3" ? s.NH3s += m : k === "H" ? s.Hs += m : s.sp[k] = 1; }); }
      else if ("hot" in d) { var a = evalTube(s); if (s.hot) { s.hot = false; if (a.flags.pbiHot && evalTube(s).ppt.some(function (p) { return p.key === "Pb|I"; })) s.cycled = true; } else s.hot = true; snd("click"); sync(); }
      else if ("clr" in d) clear();
      else if (d.vs) { s.vessel = d.vs; v.id = d.vs; v.bub = []; all("[data-vs]", U.p).forEach(function (x) { x.setAttribute("aria-pressed", x === b); }); v.lv = 0; sync(); }
      else if (d.go) { task = (task + +d.go + LTASKS.length) % LTASKS.length; done = 0; tab = "c"; clear(); }
    });
    chips(); sync();
  }

  /* ================= 2. Титрлеу ================= */
  var TM = [["acid", "Қышқыл–негіз титрлеуі"], ["edta", "Су кермектігі (ЭДТА)"], ["perm", "Перманганатометрия"], ["buf", "Буфер және pKa"]], VMX = 50;
  function weakPH(A, V) { var K = Math.pow(10, -A.pKa), na = A.Ca * A.Vs / 1e3, nb = A.Ct * V / 1e3, v = (A.Vs + V) / 1e3, x; if (nb < 1e-12) { x = (-K + Math.sqrt(K * K + 4 * K * A.Ca)) / 2; return -Math.log10(x); } if (Math.abs(nb - na) < 1e-10) return 7 + .5 * A.pKa + .5 * Math.log10(na / v); return nb < na ? A.pKa + Math.log10(nb / (na - nb)) : 14 + Math.log10((nb - na) / v); }
  function titr(A) {
    var m = "acid", T, ind = 1, sys = "s", flow = 0, drops = [], v = VS("flask"), vb = 0, done = 0, msg = "", hist = [];
    function make() {
      done = 0; vb = 0; msg = ""; hist = []; drops = []; v.bub = []; var x;
      if (m === "acid") { x = Math.round(1e4 * (.05 + .1 * rnd())) / 1e4; T = { ti: "NaOH", ct: "0,1000 М", Vs: 25, Ve: x * 25 / .1, ans: x, u: "моль/л", d: 4, ask: "Қышқыл концентрациясы, моль/л", f: "c(қышқыл) = c(NaOH) · V(NaOH) / V(қышқыл)", tx: "Колбада 25,00 мл қышқыл мен индикатор бар. Түс өзгергенде тоқтаңыз.", bc: "#dcebf2" }; }
      else if (m === "edta") { x = Math.round(100 * (1 + 7 * rnd())) / 100; T = { ti: "ЭДТА", ct: "0,0100 М", Vs: 50, Ve: 50 * x / 10, ans: x, u: "ммоль/л", d: 2, ask: "Ca²⁺ пен Mg²⁺ қосындысы, ммоль/л", f: "c = c(ЭДТА) · V(ЭДТА) / V(су) · 1000", tx: "50,0 мл су, аммиакты буфер (pH 10), эриохром қара Т. Шарап-қызылдан таза көкке дейін.", bc: "#e4eef2" }; }
      else if (m === "perm") { x = Math.round(1e4 * (.02 + .06 * rnd())) / 1e4; T = { ti: "KMnO₄", ct: "0,0200 М", Vs: 20, Ve: 20 * x / .1, ans: x, u: "моль/л", d: 4, ask: "Fe²⁺ концентрациясы, моль/л", f: "c(Fe²⁺) = 5 · c(KMnO₄) · V(KMnO₄) / V(үлгі)", tx: "20,0 мл FeSO₄ және артық H₂SO₄. Тұрақты ашық қызғылт түс пайда болғанда тоқтаңыз.", bc: "#8a2d86" }; }
      else { var w = WACIDS[Math.floor(rnd() * WACIDS.length)]; T = { ti: "NaOH", ct: "0,100 М", Vs: 25, Ca: .1, Ct: .1, pKa: w[1], Ve: 25, ans: w[1], u: "", d: 2, ask: "Қышқылдың pKa мәні", f: "V = Vэкв / 2 нүктесінде pH = pKa", tx: "25,0 мл 0,100 М " + w[0] + ". Қисықтың тегіс бөлігі — буфер аймағы.", bc: "#dcebf2" }; }
      vset(v, { lv: 42 + T.Vs * .3, col: col(0), ppt: null, now: 1 });
    }
    function ph(V) { return m === "acid" ? titrPH(sys, T.ans, 25, .1, V) : m === "buf" ? weakPH(T, V) : null; }
    function col(V) { var i = V - T.Ve, x; if (m === "edta") return i < -1 ? "#b0284a" : i < -.25 ? G.mix(G.hex("#b0284a"), G.hex("#7a3a8c"), (i + 1) / .75) : i < .05 ? G.mix(G.hex("#7a3a8c"), G.hex("#3a62c6"), (i + .25) / .3) : G.hex("#3a62c6"); if (m === "perm") return i < -.6 ? G.hex("#f1eecf") : i < -.05 ? G.mix(G.hex("#f1eecf"), G.hex("#e8c4d8"), (i + .6) / .55) : i < .1 ? G.hex("#eab6d4") : G.mix(G.hex("#eab6d4"), G.hex("#b03a8c"), Math.min(1, (i - .1) / 1.2)); x = TIND[m === "buf" ? 3 : ind]; var c0 = x[0] === "pp" ? "#e9f3f6" : x[4]; return G.mix(G.hex(c0), G.hex(x[5]), G.clamp((ph(V) - x[2]) / (x[3] - x[2]), 0, 1)); }
    A.innerHTML = ""; var U = shell(A, '<label class="ld-sel"><span>Әдіс</span><select data-m>' + TM.map(function (q) { return '<option value="' + q[0] + '">' + q[1] + "</option>"; }).join("") + '</select></label><div class="ld-tb"></div>', "Титрлеу қондырғысы");
    function add(d) { if (done || vb >= VMX) return; var n = Math.min(VMX, Math.round((vb + d) * 1000) / 1000); vb = n; vset(v, { lv: 42 + (T.Vs + vb) * .3, col: col(vb) }); v.tv = .32; clearTimeout(add.t); add.t = setTimeout(function () { v.tv = 0; }, 900); read(); }
    function read() { var a = $("[data-v]", U.p), p = ph(vb); if (a) a.textContent = fix(vb, 2); a = $("[data-ph]", U.p); if (a && p != null) a.textContent = fix(p, 2); }
    function ui() {
      $(".ld-tb", U.p).innerHTML = '<p class="ld-tx">' + T.tx + "</p>" + (m === "acid" ? '<div class="ld-row">' + seg("sy", [["s", "HCl"], ["w", "CH₃COOH"]], sys) + '<label class="ld-sel in"><span>Индикатор</span><select data-in>' + TIND.map(function (t, i) { return '<option value="' + i + '"' + (i === ind ? " selected" : "") + ">" + t[1] + "</option>"; }).join("") + "</select></label></div>" : "") +
        '<div class="ld-num"><div><b data-v>0,00</b><span>V(' + T.ti + "), мл</span></div>" + (ph(0) != null ? "<div><b data-ph></b><span>pH</span></div>" : "") + "</div>" + (done ? "" : '<div class="ld-row ld-dr"><button type="button" class="btn pri" data-hold>Ұстап тұрып ағызу</button><button type="button" class="btn" data-d="1">1 мл</button><button type="button" class="btn" data-d="0.05">Тамшы</button></div><p class="ld-f">' + T.f + '</p><form class="ld-ans"><label><span>' + T.ask + '</span><input type="text" inputmode="decimal" autocomplete="off"></label><button class="btn">Тексеру</button></form>') + '<div class="ld-fb" aria-live="polite">' + msg + "</div>" + '<button type="button" class="ld-lk" data-new>Жаңа үлгі алу</button>'; read();
      var h = $("[data-hold]", U.p); if (h) { h.onpointerdown = function (e) { flow = 1; try { h.setPointerCapture(e.pointerId); } catch (x) {} }; h.onpointerup = h.onpointercancel = h.onblur = function () { flow = 0; }; h.onkeydown = function (e) { if (e.key === " " || e.key === "Enter") { e.preventDefault(); flow = 1; } }; h.onkeyup = function () { flow = 0; }; }
      var f = $(".ld-ans", U.p); if (f) f.onsubmit = function (e) { e.preventDefault(); check(parseNum($("input", f).value)); };
    }
    function check(x) {
      if (isNaN(x)) { msg = '<p class="no">Сан енгізіңіз.</p>'; $(".ld-fb", U.p).innerHTML = msg; return; } if (vb < 1) { $(".ld-fb", U.p).innerHTML = '<p class="no">Алдымен титрлеңіз.</p>'; return; }
      var near = Math.abs(vb - T.Ve) <= .3, ok = m === "buf" ? Math.abs(x - T.ans) <= .12 : m === "acid" ? Math.abs(x - T.ans) / T.ans <= .03 : near && Math.abs(x - T.ans) / T.ans <= .03; done = 1; if (!P.ti) P.ti = { n: 0, ok: 0 }; P.ti.n++; if (ok) { P.ti.ok++; pts(25); } save(); snd(ok ? "ok" : "no");
      msg = '<p class="' + (ok ? "ok" : "no") + '"><b>' + (ok ? "Дұрыс." : "Дәл шықпады.") + "</b> Нақты мән: " + fix(T.ans, T.d) + " " + T.u + ". " + (m === "buf" ? "Жартылай нүкте V = 12,50 мл." : "Эквиваленттік нүкте V = " + fix(T.Ve, 2) + " мл, сіз " + fix(vb, 2) + " мл қостыңыз" + (near ? "." : vb > T.Ve ? ": артық құйылды." : ": жетпеді.")) + "</p>"; ui();
    }
    U.p.addEventListener("click", function (e) { var b = e.target.closest("button"); if (!b) return; if (b.dataset.d) { add(+b.dataset.d); burst(+b.dataset.d); snd("click"); } else if (b.dataset.sy) { sys = b.dataset.sy; ind = sys === "s" ? 1 : 3; make(); ui(); } else if ("new" in b.dataset) { make(); ui(); } });
    U.p.addEventListener("change", function (e) { var d = e.target.dataset; if ("m" in d) { m = e.target.value; make(); ui(); } else if ("in" in d) { ind = +e.target.value; vset(v, { col: col(vb) }); } });
    function burst(d) { var n = d > .5 ? 7 : 1; for (var i = 0; i < n; i++) drops.push(-i * .07); }
    G.stage(U.s, 884, 600, function (g, S, dt) {
      var X = 300, B = 556, yb = 376, sb = .98, hB = 330 * sb; G.scene(g, S, 512); vstep(v, dt);
      if (flow && !done) { add(dt * 1.9); S.fl = (S.fl || 0) + dt; if (S.fl > .07) { S.fl = 0; drops.push(0); } }
      G.rr(g, X - 92, B - 3, 184, 8, 2); g.fillStyle = "#fff"; g.fill(); g.strokeStyle = "rgba(60,90,105,.3)"; g.lineWidth = 1; g.stroke();
      G.stand(g, S, X - 118, B + 4, 520, 1); var Yv = function (V) { return hB * (.955 - .84 * V / VMX); }, lvl = Yv(vb) / sb;
      G.vessel(g, S, { id: "bur", x: X, y: yb, s: sb, lv: lvl, col: T.bc, a: m === "perm" ? .95 : .6, noShadow: 1 }); g.strokeStyle = S.dk ? "rgba(235,245,250,.75)" : "rgba(40,66,80,.7)"; for (var i = 0; i <= 50; i++) { var yy = yb - Yv(i), w = i % 10 === 0 ? 11 : i % 5 === 0 ? 8 : 5; g.lineWidth = i % 10 ? .6 : 1; g.beginPath(); g.moveTo(X - 8, yy); g.lineTo(X - 8 + w, yy); g.stroke(); if (i % 10 === 0) G.txt(g, String(i), X + 20, yy, 10, S.dk ? "#dbe6ec" : "#3c5562", "center"); }
      G.clampArm(g, X - 118, X, yb - 150); G.clampArm(g, X - 118, X, yb - 268);
      /* кран */
      g.save(); g.translate(X, yb - 17); g.fillStyle = "#e9eef1"; g.strokeStyle = "#5c7480"; g.lineWidth = 1; G.rr(g, -9, -6, 18, 12, 3); g.fill(); g.stroke(); S.tap = (S.tap || 0) + ((flow || drops.length ? 1 : 0) - (S.tap || 0)) * Math.min(1, dt * 12); g.rotate(S.tap * Math.PI / 2); g.fillStyle = "#2f6db3"; G.rr(g, -17, -3.5, 34, 7, 3.5); g.fill(); g.restore();
      vdraw(g, S, v, X + (v.vo > .03 ? Math.sin(S.t * 13) * 2.4 * v.vo * 3 : 0), B - 4, 1.02, {});
      var sy = B - 4 - v.lv * 1.02; drops = drops.filter(function (d, k) { drops[k] += dt; var q = drops[k]; if (q < 0) return true; var y = yb + 4 + q * 90 + q * q * 620; if (y > sy) { v.amp = Math.min(1.1, v.amp + .35); S.tint = 1; return false; } G.drop(g, X, y, 3.6, T.bc); return true; });
      /* мениск үлкейткіші */
      var ly = yb - Yv(vb), LX = 96, LY = G.clamp(ly, 92, 420); g.save(); g.strokeStyle = S.dk ? "rgba(255,255,255,.35)" : "rgba(60,90,105,.4)"; g.lineWidth = 1; g.setLineDash([4, 4]); g.beginPath(); g.moveTo(LX + 60, LY); g.lineTo(X - 12, ly); g.stroke(); g.setLineDash([]); g.beginPath(); g.arc(LX, LY, 60, 0, 7); g.fillStyle = S.dk ? "#232b33" : "#fff"; g.fill(); g.clip(); g.fillStyle = G.rgba(G.hex(T.bc), m === "perm" ? .95 : .75); g.beginPath(); g.moveTo(LX - 34, LY - 9); g.quadraticCurveTo(LX, LY + 9, LX + 34, LY - 9); g.lineTo(LX + 34, LY + 70); g.lineTo(LX - 34, LY + 70); g.closePath(); g.fill(); g.strokeStyle = S.dk ? "#dfeaf0" : "#3c5562"; g.lineWidth = 1.4; g.beginPath(); g.moveTo(LX - 34, LY - 70); g.lineTo(LX - 34, LY + 70); g.moveTo(LX + 34, LY - 70); g.lineTo(LX + 34, LY + 70); g.stroke(); for (i = -8; i <= 8; i++) { var V0 = Math.round(vb * 10) / 10 + i / 10, yk = LY + (V0 - vb) * 84; if (V0 < -.001) continue; var b1 = Math.round(V0 * 10) % 10 === 0, b5 = Math.round(V0 * 10) % 5 === 0; g.lineWidth = b1 ? 1.6 : .9; g.beginPath(); g.moveTo(LX - 34, yk); g.lineTo(LX - 34 + (b1 ? 30 : b5 ? 21 : 13), yk); g.stroke(); if (b1) G.txt(g, String(Math.round(V0)), LX + 14, yk, 14, S.dk ? "#fff" : "#17212b", "center", 700); } g.restore(); g.strokeStyle = S.dk ? "#8fa3af" : "#5c7480"; g.lineWidth = 2.5; g.beginPath(); g.arc(LX, LY, 60, 0, 7); g.stroke();
      chart(g, S);
    }, { label: "Бюретка, колба және титрлеу қисығы" });
    function chart(g, S) {
      var x0 = 508, x1 = 850, y0 = 70, y1 = 356, ink = S.dk ? "#dfe8ee" : "#26353f", ln = S.dk ? "rgba(255,255,255,.14)" : "rgba(40,70,85,.14)", X = function (V) { return x0 + V / VMX * (x1 - x0); }, Y = function (p) { return y1 - p / 14 * (y1 - y0); }, i;
      g.fillStyle = S.dk ? "rgba(20,26,32,.72)" : "rgba(255,255,255,.86)"; G.rr(g, x0 - 46, y0 - 42, x1 - x0 + 66, 454, 14); g.fill();
      if (m === "acid" || m === "buf") {
        for (i = 0; i <= 14; i += 2) { g.strokeStyle = ln; g.lineWidth = 1; g.beginPath(); g.moveTo(x0, Y(i)); g.lineTo(x1, Y(i)); g.stroke(); G.txt(g, String(i), x0 - 12, Y(i), 12, ink, "right", 500); } G.txt(g, "pH", x0 - 12, y0 - 22, 13, ink, "right", 700);
        if (m === "acid") { var t = TIND[ind]; g.fillStyle = G.rgba(G.hex(t[5]), .2); g.fillRect(x0, Y(t[3]), x1 - x0, Y(t[2]) - Y(t[3])); G.txt(g, t[1], x1 - 6, (Y(t[2]) + Y(t[3])) / 2, 11.5, ink, "right", 600); } else if (vb > 2) { g.fillStyle = "rgba(47,109,179,.13)"; g.fillRect(x0, Y(T.pKa + 1), x1 - x0, Y(T.pKa - 1) - Y(T.pKa + 1)); G.txt(g, "буфер аймағы", x1 - 6, Y(T.pKa), 11.5, ink, "right", 600); }
        function line(a, b, c, w, ds) { g.strokeStyle = c; g.lineWidth = w; g.setLineDash(ds || []); g.beginPath(); for (var V = a, k = 0; V <= b + 1e-6; V += .1, k++) g[k ? "lineTo" : "moveTo"](X(V), Y(ph(V))); g.stroke(); g.setLineDash([]); }
        if (done) { line(0, VMX, S.dk ? "#7d919d" : "#9fb0ba", 1.6, [5, 4]); g.strokeStyle = "#c0564a"; g.lineWidth = 1.4; g.beginPath(); g.moveTo(X(T.Ve), y0); g.lineTo(X(T.Ve), y1); g.stroke(); }
        line(0, vb, "#2f6db3", 3); g.fillStyle = "#2f6db3"; g.beginPath(); g.arc(X(vb), Y(ph(vb)), 6, 0, 7); g.fill(); g.strokeStyle = "#fff"; g.lineWidth = 2; g.stroke();
      } else { G.txt(g, "Ерітінді түсі", x0 - 26, y0 - 18, 15, ink, "left", 700); var R = 92, cx = (x0 + x1) / 2 - 12, cy = 210, c = v.c; g.beginPath(); g.arc(cx, cy, R, 0, 7); var q = g.createRadialGradient(cx - 30, cy - 34, 8, cx, cy, R); q.addColorStop(0, G.rgba(G.mix(c, [255, 255, 255], .45), 1)); q.addColorStop(1, G.rgba(c, 1)); g.fillStyle = q; g.fill(); g.strokeStyle = ln; g.lineWidth = 2; g.stroke(); }
      /* түс жолағы: қосылған көлем бойынша */
      var sy = 404; G.txt(g, "Түс өзгерісі", x0 - 26, sy - 20, 13, ink, "left", 600); for (i = 0; i < 120; i++) { var V = i / 120 * VMX; if (V > vb + .01 && !done) break; g.fillStyle = G.rgba(G.hex(col(V)), 1); g.fillRect(X(V), sy, (x1 - x0) / 120 + .6, 24); } g.strokeStyle = S.dk ? "rgba(255,255,255,.35)" : "rgba(40,70,85,.35)"; g.lineWidth = 1; g.strokeRect(x0, sy, x1 - x0, 24); for (i = 0; i <= VMX; i += 10) G.txt(g, String(i), X(i), sy + 39, 12, ink, "center", 500); G.txt(g, "V(" + T.ti + "), мл", x1, sy + 60, 12.5, ink, "right", 600);
    }
    make(); ui();
  }

  /* ================= 3. Жалын сынағы ================= */
  function wl(n) { var r = 0, g = 0, b = 0; if (n < 440) { r = (440 - n) / 60; b = 1; } else if (n < 490) { g = (n - 440) / 50; b = 1; } else if (n < 510) { g = 1; b = (510 - n) / 20; } else if (n < 580) { r = (n - 510) / 70; g = 1; } else if (n < 645) { r = 1; g = (645 - n) / 65; } else r = 1; var k = n < 420 ? .35 + .65 * (n - 380) / 40 : n > 700 ? Math.max(.35, 1 - (n - 700) / 110) : 1; return [r * 255 * k, g * 255 * k, b * 255 * k]; }
  L.wl = wl;
  function flame(A) {
    var FL = [["Li", "Литий", "#e0243c", [671], "қызыл (кармин)"], ["Na", "Натрий", "#ffb81a", [589], "сары"], ["K", "Калий", "#b57ddc", [766, 770], "күлгін"], ["Ca", "Кальций", "#e8602a", [622], "кірпіш-қызыл"], ["Sr", "Стронций", "#d3162c", [[606, 708]], "қызыл"], ["Ba", "Барий", "#a8d23b", [[514, 524]], "сарғыш-жасыл"], ["Cu", "Мыс", "#2fc9a0", [[510, 530]], "жасыл-көгілдір"]];
    var cur = null, cob = 0, hid = null, said = null, k = 0, c = G.hex("#4aa3ff"), wire = 0;
    var U = shell(A, '<p class="ld-tx">Тұз ілінген нихром сымды жалынға енгізіңіз. Қозған атом төменгі деңгейге қайтқанда өз түсіндегі жарық шығарады.</p><div class="ld-cs f7"></div><label class="ld-tg"><input type="checkbox" data-cob><span>Кобальт әйнегі арқылы қарау</span></label><div class="ld-out" aria-live="polite"></div><div class="ld-row ld-end"><button type="button" class="btn" data-hid>Белгісіз тұз</button><button type="button" class="btn" data-off>Сымды шығару</button></div>', "Жалын және спектр");
    function F(s) { return FL.filter(function (q) { return q[0] === s; })[0]; }
    function ui() {
      $(".ld-cs", U.p).innerHTML = FL.map(function (q) { return chip("f", q[0], q[0], hid ? null : q[2], hid ? said === q[0] : cur === q[0]); }).join("") + (hid ? "" : chip("f", "mix", "K + Na", "linear-gradient(90deg,#b57ddc 50%,#ffb81a 50%)", cur === "mix"));
      var o = $(".ld-out", U.p), q = F(cur); if (hid && !said) o.innerHTML = "<b>Сымда белгісіз тұз.</b><p>Жалын түсі мен спектр сызығына қарап, металды таңдаңыз.</p>"; else if (hid) o.innerHTML = '<b class="' + (said === hid ? "ok" : "no") + '">' + (said === hid ? "Дұрыс: " : "Дұрысы: ") + F(hid)[1].toLowerCase() + "</b><p>" + F(hid)[4] + ", " + lam(F(hid)) + "</p>";
      else if (cur === "mix") o.innerHTML = "<b>Калий мен натрий қоспасы</b><p>" + (cob ? "Кобальт әйнегі сары жарықты ұстап қалды, калийдің күлгін түсі көрінді." : "Натрийдің сары түсі калийді жауып тұр. Кобальт әйнегін қосып көріңіз.") + "</p>"; else if (q) o.innerHTML = "<b>" + q[1] + ": " + q[4] + "</b><p>" + lam(q) + (q[0] === "Na" && cob ? ". Кобальт әйнегі сары жарықты ұстап қалады." : q[0] === "K" && !cob ? ". Кобальт әйнегі арқылы айқынырақ көрінеді." : "") + "</p>"; else o.innerHTML = "<b>Таза жалын</b><p>Газ толық жанғанда жалын көгілдір болады.</p>";
      $("[data-hid]", U.p).textContent = hid ? "Келесі белгісіз тұз" : "Белгісіз тұз"; $("[data-off]", U.p).textContent = hid ? "Еркін режим" : "Сымды шығару";
    }
    function lam(q) { return "Негізгі сызық " + (Array.isArray(q[3][0]) ? q[3][0].join("–") : q[3].join(" және ")) + " нм"; }
    U.p.addEventListener("click", function (e) { var b = e.target.closest("button"); if (!b) return; var d = b.dataset; if (d.f) { if (hid) { if (said) return; said = d.f; snd(said === hid ? "ok" : "no"); if (said === hid) { pts(10); save(); } } else { cur = d.f; k = 0; snd("whoosh"); } } else if ("hid" in d) { var o = hid; do hid = FL[Math.floor(rnd() * 7)][0]; while (hid === o); cur = hid; said = null; k = 0; } else if ("off" in d) { hid = said = cur = null; } ui(); });
    $("[data-cob]", U.p).onchange = function () { cob = this.checked ? 1 : 0; ui(); };
    G.stage(U.s, 900, 600, function (g, S, dt) {
      G.scene(g, S, 520); var X = 262, on = cur ? 1 : 0; wire += (on - wire) * Math.min(1, dt * 4); k += ((wire > .8 && on ? 1 : 0) - k) * Math.min(1, dt * 2.5); S.cb = (S.cb || 0) + (cob - (S.cb || 0)) * Math.min(1, dt * 5);
      var tg = !cur ? "#4aa3ff" : cur === "mix" ? cob ? "#b57ddc" : "#ffb81a" : cur === "Na" && cob ? "#33405f" : F(cur)[2]; c = G.mix(c, G.hex(k > .15 ? tg : "#4aa3ff"), Math.min(1, dt * 5));
      var lg = g.createRadialGradient(X, 300, 10, X, 300, 420); lg.addColorStop(0, G.rgba(c, .2 * (.3 + k))); lg.addColorStop(1, G.rgba(c, 0)); g.fillStyle = lg; g.fillRect(S.x0, S.y0, S.x1 - S.x0, S.y1 - S.y0);
      G.bunsen(g, S, X, 566, 1.75, 1, k > .12 ? G.rgba(c, 1) : null, { w: 48, h: 200 });
      /* сым: шыны ұстағыш, ілмек, тұз түйірі */
      var wx = X + 14 + (1 - wire) * 210, wy = 566 - 94 * 1.75 - 112; if (wire > .02) { g.save(); g.globalAlpha = Math.min(1, wire * 2); g.strokeStyle = k > .3 ? G.rgba(G.mix([170, 180, 188], [255, 150, 70], k), 1) : "#b9c4cb"; g.lineWidth = 2.4; g.beginPath(); g.arc(wx, wy, 7, .3, 6.2); g.stroke(); g.beginPath(); g.moveTo(wx + 7, wy); g.lineTo(wx + 92, wy + 3); g.stroke(); g.fillStyle = "rgba(190,220,235,.55)"; g.strokeStyle = "rgba(225,240,248,.8)"; g.lineWidth = 1; G.rr(g, wx + 88, wy - 3, 130, 11, 5); g.fill(); g.stroke(); g.fillStyle = k > .4 ? "#fff" : "#f2f4f5"; for (var i = 0; i < 6; i++) { g.beginPath(); g.arc(wx + Math.cos(i) * 4, wy + Math.sin(i * 2) * 4, 2.2, 0, 7); g.fill(); } if (k > .3) for (i = 0; i < 14; i++) { var f = (G.rn(i) + S.t * .7) % 1; g.fillStyle = G.rgba(G.mix(c, [255, 255, 255], .4), (1 - f) * .9 * k); g.beginPath(); g.arc(X + (G.rn(i + 4) - .5) * 26 * (1 - f) + Math.sin(S.t * 4 + i) * 3, wy - f * 120, 1.5, 0, 7); g.fill(); } g.restore(); }
      if (S.cb > .02) { g.save(); g.globalAlpha = S.cb; var q = g.createLinearGradient(X - 120, 0, X + 120, 0); q.addColorStop(0, "rgba(28,62,190,.42)"); q.addColorStop(.3, "rgba(70,105,230,.26)"); q.addColorStop(1, "rgba(20,46,160,.46)"); G.rr(g, X - 122, 120 - (1 - S.cb) * 60, 190, 300, 10); g.fillStyle = q; g.fill(); g.strokeStyle = "rgba(170,195,255,.8)"; g.lineWidth = 2; g.stroke(); g.fillStyle = "rgba(255,255,255,.13)"; g.beginPath(); g.moveTo(X - 100, 420); g.lineTo(X - 60, 420); g.lineTo(X + 30, 122); g.lineTo(X - 10, 122); g.fill(); g.restore(); }
      /* спектр */
      var x0 = 520, x1 = 866, y0 = 150, h = 92, x = function (n) { return x0 + (n - 400) / 400 * (x1 - x0); }; G.txt(g, "Спектр", x0, y0 - 26, 17, "#e8eef3", "left", 700); g.fillStyle = "#05080c"; G.rr(g, x0, y0, x1 - x0, h, 6); g.fill(); g.save(); g.clip(); for (var n = 400; n < 780; n += 3) { g.fillStyle = G.rgba(wl(n), .16); g.fillRect(x(n), y0, 4, h); } if (k > .05) { var Ls = cur === "mix" ? F("K")[3].concat(cob ? [] : F("Na")[3]) : cur === "Na" && cob ? [] : cur ? F(cur)[3] : []; Ls.forEach(function (r) { var a = Array.isArray(r) ? r[0] : r - 1.2, b = Array.isArray(r) ? r[1] : r + 1.2, cc = wl(Array.isArray(r) ? (a + b) / 2 : r); g.shadowColor = G.rgba(cc, 1); g.shadowBlur = 18; if (Array.isArray(r)) { q = g.createLinearGradient(x(a), 0, x(b), 0); q.addColorStop(0, G.rgba(wl(a), k)); q.addColorStop(1, G.rgba(wl(b), k)); g.fillStyle = q; } else g.fillStyle = G.rgba(G.mix(cc, [255, 255, 255], .25), k); g.fillRect(x(a), y0, Math.max(2.6, x(b) - x(a)), h); }); } g.restore(); g.strokeStyle = "rgba(255,255,255,.3)"; g.lineWidth = 1; G.rr(g, x0, y0, x1 - x0, h, 6); g.stroke(); for (n = 400; n <= 800; n += 100) { g.fillStyle = "rgba(255,255,255,.5)"; g.fillRect(x(n) - .5, y0 + h, 1, 6); G.txt(g, String(n), x(n), y0 + h + 17, 12.5, "#c9d5dd", "center", 500); } G.txt(g, "толқын ұзындығы, нм", x1, y0 + h + 40, 12.5, "#a9b8c2", "right", 500);
    }, { label: "Газ оттығы, сым және спектр", dark: 1 });
    ui();
  }

  /* ================= 4. Белгісіз қоспа: штативтегі он сынауық — он реактив ================= */
  function mystery(A) {
    var ion, tb, used, done, po, ob;
    var U = shell(A, '<h2>Сынауықтарда қандай катион бар?</h2><p class="ld-tx">Он сынауықта бір ғана ерітінді. Сынауықты бассаңыз, оған астындағы реактив тамады. Реактив аз болса, ұпай көп.</p><div class="ld-out" aria-live="polite"></div><div class="ld-an"></div>', "Штативтегі сынауықтар"), lb = document.createElement("div"); lb.className = "ld-rk";
    function start() { ion = MYSI[Math.floor(rnd() * MYSI.length)]; used = []; done = 0; po = null; ob = null; tb = MYSR.map(function () { var v = VS("tube"); vset(v, { lv: 84, col: ion[2], now: 1 }); return v; }); ui(); }
    function ui() {
      $(".ld-out", U.p).innerHTML = ob ? "<b>" + fmt(ob[0]) + "</b><p>" + fmt(ob[1]) + "</p>" : "<b>Ерітінді " + ion[3] + "</b><p>Реактивті таңдаңыз.</p>";
      $(".ld-an", U.p).innerHTML = done ? '<div class="ld-fb"><p class="' + (done > 0 ? "ok" : "no") + '"><b>' + (done > 0 ? "Дұрыс, +" + done + " ұпай." : "Қате.") + "</b> Сынауықта " + ion[1] + " болды. Реактив саны: " + used.length + '.</p></div><div class="ld-row"><button type="button" class="btn pri" data-new>Жаңа қоспа</button>' + (used.length ? '<a class="btn" href="#labs/report">Есеп жазу</a>' : "") + "</div>" : '<p class="ld-lb">Жауабыңыз</p><div class="ld-cs a5">' + MYSI.map(function (q) { return chip("g", q[0], q[1]); }).join("") + "</div>";
      lb.innerHTML = MYSR.map(function (r, i) { return '<button type="button" data-r="' + i + '"' + (used.indexOf(i) >= 0 ? ' class="u" aria-pressed="true"' : "") + (done ? " disabled" : "") + ">" + fmt(r.n).replace(" (", "<br>(").replace(" + ", " +<br>") + "</button>"; }).join("");
    }
    function test(i) { if (done || used.indexOf(i) >= 0 || po) { if (used.indexOf(i) >= 0) { ob = [MYSR[i].n, (MYSR[i].o[ion[0]] || NOCH)[0]]; ui(); } return; } used.push(i); po = { i: i, t: 0 }; snd("click"); ui(); }
    function apply(i) { var r = MYSR[i], o = r.o[ion[0]] || NOCH; ob = [r.n, o[0]]; vset(tb[i], { lv: 100, col: o[2] || ion[2], ppt: o[1] || null, ph: 26, gas: o[3] || 0, hot: r.id === "heat" ? 1 : 0 }); P.mylog = used.map(function (k) { return MYSR[k].n + ": " + (MYSR[k].o[ion[0]] || NOCH)[0]; }); ui(); }
    A.addEventListener("click", function (e) { var b = e.target.closest("button"); if (!b) return; if (b.dataset.r) test(+b.dataset.r); else if ("new" in b.dataset) start(); else if (b.dataset.g) { var ok = b.dataset.g === ion[0], p = ok ? Math.max(10, 40 - 5 * Math.max(0, used.length - 3)) : 0; if (!used.length) { ob = ["Алдымен тәжірибе жасаңыз", "Кемінде бір реактив қосыңыз."]; ui(); return; } done = ok ? p : -1; if (!P.my) P.my = { n: 0, ok: 0, pts: 0 }; P.my.n++; if (ok) { P.my.ok++; P.my.pts += p; pts(p); } save(); snd(ok ? "ok" : "no"); ui(); } });
    var N = 10, W = 640, HH = 610, xs = function (i) { return 76 + i % 5 * 122; }, yb = function (i) { return i < 5 ? 226 : 530; };
    var ST = G.stage(U.s, W, HH, function (g, S, dt) {
      G.scene(g, S, 150); [0, 1].forEach(function (rw) { var B = yb(rw * 5) + 14, R = G.rack(g, S, 16, W - 16, B, 128); R.back(); tb.forEach(function (v, i) { if ((i < 5 ? 0 : 1) !== rw) return; vstep(v, dt); var q = po && po.i === i ? Math.sin(Math.PI * G.clamp((po.t - 1.05) / .7, 0, 1)) : 0; vdraw(g, S, v, xs(i), yb(i) - q * 10, 1.08, { noShadow: 1, rot: q * Math.sin(S.t * 26) * .06 }); }); R.front(); });
      if (po) { po.t += dt; var k = po.t, a = G.ss(0, .3, k) * (1 - G.ss(1, 1.3, k)), x = xs(po.i), y = yb(po.i) - 176 * 1.08 - 12 - (1 - a) * 50; g.save(); g.globalAlpha = Math.min(1, a * 1.5); G.pipette(g, S, x, y, "#dfe9ee", 1 - G.ss(.3, 1, k) * .7); g.restore(); if (k > .3 && k < 1) for (var j = 0; j < 3; j++) { var f = (k * 2.4 + j / 3) % 1; G.drop(g, x, y + 8 + f * f * 120, 3.2, "#dfe9ee"); } if (!po.d && k > .8) { po.d = 1; apply(po.i); } if (k > 1.9) po = null; }
    }, { label: "Штативтегі он сынауық" });
    U.s.appendChild(lb); ST.cv.addEventListener("click", function (e) { var q = ST.at(e), i = Math.round((q[0] - 76) / 122); if (i < 0 || i > 4) return; if (q[1] > 290) i += 5; if (i < N) test(i); });
    /* жазулар сынауықтың дәл астында тұрады */
    function place() { if (!lb.isConnected) return; var k = Math.min(U.s.clientWidth / W, U.s.clientHeight / HH), y0 = U.s.clientHeight - HH * k; lb.style.left = (U.s.clientWidth - W * k) / 2 + 15 * k + "px"; lb.style.width = (W - 30) * k + "px"; lb.style.top = y0 + 246 * k + "px"; lb.style.height = 356 * k + "px"; lb.style.fontSize = Math.max(10, Math.min(16, 14.5 * k)) + "px"; lb.style.gridTemplateRows = 46 * k + "px " + 46 * k + "px"; } if (window.ResizeObserver) new ResizeObserver(place).observe(U.s); place(); start(); place();
  }

  /* ================= 5. Қоспаны бөлу ================= */
  var IO = {
    ag: { n: "Ag⁺", g: 2, p: "#f3f3ee", cf: "Артық NH₃ қосқанда тұнба толық еріді, HNO₃ қосқанда қайта түсті." }, pb: { n: "Pb²⁺", g: 2, p: "#f6f6f1", cf: "Тұнба ыстық суда еріді. KI қосқанда сары тұнба түсті." },
    ba: { n: "Ba²⁺", g: 3, p: "#f7f7f4", cf: "Тұнба жалынды сарғыш-жасыл түске бояды." }, ca: { n: "Ca²⁺", g: 3, p: "#f1f1ec", cf: "Тұнба жалынды кірпіш-қызыл түске бояды." },
    al: { n: "Al³⁺", g: 4, cf: "Ализарин мен NH₃ қосқанда қызғылт-қызыл «лак» түзілді." }, zn: { n: "Zn²⁺", g: 4, cf: "Сірке қышқылымен қышқылдап, K₄[Fe(CN)₆] қосқанда ақ тұнба түсті." },
    fe: { n: "Fe³⁺", g: 5, c: "#d9a24a", p: "#93461f", cf: "Тұнбаны HCl-да ерітіп, KSCN қосқанда ерітінді қан-қызыл болды." }, mg: { n: "Mg²⁺", g: 5, p: "#efefea", cf: "Тұнбаны HCl-да ерітіп, Na₂HPO₄ + NH₃ қосқанда ақ кристалды тұнба түсті." }, mn: { n: "Mn²⁺", g: 5, c: "#f2d9df", p: "#3b2a22", cf: "Тұнбаны HNO₃-те ерітіп, NaBiO₃ қосқанда ерітінді күлгін болды." },
    cu: { n: "Cu²⁺", g: 6, c: "#78b0de", p: "#3f78c8", am: "#1f4fb4", cf: "Артық NH₃ қосқанда қою көк ерітінді түзілді." }, ni: { n: "Ni²⁺", g: 6, c: "#8fce8a", p: "#7fbf6c", am: "#8a7ad8", cf: "Артық NH₃ қосқанда көкшіл-күлгін ерітінді түзілді." }
  }, GR = { 2: ["ag", "pb"], 3: ["ba", "ca"], 4: ["al", "zn"], 5: ["fe", "mg", "mn"], 6: ["cu", "ni"] }, RO = { 2: "II", 3: "III", 4: "IV", 5: "V", 6: "VI" };
  var RG = [["nh3", "Артық NH₃"], ["hcl", "2 М HCl"], ["kscn", "KSCN"], ["naoh", "Артық NaOH + H₂O₂"], ["h2so4", "H₂SO₄ + спирт"]], ORD = ["hcl", "h2so4", "naoh", "nh3"];
  var WHY = { hcl: "HCl тек II топты хлорид түрінде тұндырады.", h2so4: "H₂SO₄ III топты сульфат түрінде тұндырады, спирт CaSO₄ ерігіштігін азайтады.", naoh: "Артық NaOH-та амфотерлі IV топ ерітіндіде қалады, V мен VI топ гидроксид болып тұнады.", nh3: "VI топ аммиакат түзіп ериді, V топ тұнбада қалады." }, NO = { hcl: "Әзірге ерте. Алдымен ең «тар» топтық реагент керек: ол тек II топты бөледі.", h2so4: "II топ бөлінді. NaOH не NH₃ қоссаңыз, көп ион бірден тұнып, топтар араласып кетеді.", naoh: "Енді амфотерлі иондарды қалғандарынан айыру керек.", nh3: "Тұнбадағы гидроксидтерді аммиакат түзетін және түзбейтін иондарға бөліңіз." };
  function sep(A) {
    var ions, st, out, work, po, busy, err, msg, fin;
    var U = shell(A, '<h2>Қоспадағы иондарды топтарға бөліңіз</h2><div class="ld-cs r2"></div><div class="ld-out" aria-live="polite"></div><div class="ld-an"></div>', "Сынауықтар");
    function start() { var gs = shuffle([2, 3, 4]).slice(0, 1 + Math.floor(rnd() * 2)).concat(shuffle([5, 6]).slice(0, 1 + Math.floor(rnd() * 2))).sort(); ions = gs.map(function (g) { return GR[g][Math.floor(rnd() * GR[g].length)]; }); st = 0; out = []; po = null; busy = 0; err = 0; fin = 0; msg = "Қоспада " + ions.length + " катион бар. Бірінші реактивті таңдаңыз."; work = VS("cone"); vset(work, { lv: 96, col: cmix(ions), now: 1 }); ui(); }
    function cmix(L) { var c = [214, 236, 246], n = 0; L.forEach(function (i) { if (IO[i].c) { var h = G.hex(IO[i].c); c = n ? G.mix(c, h, .5) : h; n++; } }); return G.rgba(c, 1); }
    function ing(g) { return ions.filter(function (i) { return IO[i].g === g; })[0]; }
    function ui() {
      $(".ld-cs", U.p).innerHTML = RG.map(function (r) { return chip("rg", r[0], r[1], null, null, fin || busy ? " disabled" : ""); }).join(""); $(".ld-out", U.p).innerHTML = "<p>" + msg + "</p>";
      var w = out.filter(function (o) { return !o.ok; })[0], h = ""; if (w && !busy) h = '<p class="ld-lb">' + RO[w.g] + ' топты анықтау</p><p class="ld-tx">' + IO[w.i].cf + '</p><div class="ld-cs r3">' + GR[w.g].map(function (i) { return chip("id", i, IO[i].n, null, null, w.bad && w.bad.indexOf(i) >= 0 ? " disabled" : ""); }).join("") + "</div>"; else if (fin) h = '<div class="ld-fb"><p class="ok"><b>Қоспа толық бөлінді.</b> Құрамы: ' + ions.map(function (i) { return IO[i].n; }).join(", ") + ". Қате қадам: " + err + ".</p></div>"; $(".ld-an", U.p).innerHTML = h + (fin ? '<div class="ld-row"><button type="button" class="btn pri" data-new>Жаңа қоспа</button></div>' : "");
    }
    function end() { if (!fin && out.every(function (o) { return o.ok; }) && !rest().length) { fin = 1; var p = Math.max(10, 40 - 5 * err); pts(p); save(); snd("ok"); } }
    function rest() { return ions.filter(function (i) { return !out.some(function (o) { return o.i === i; }); }); }
    function use(r) {
      if (busy || fin) return; if (out.some(function (o) { return !o.ok; })) { msg = "Алдымен бөлінген топтың ионын анықтаңыз."; ui(); return; } var need = ORD[st]; if (r !== need) { err++; snd("no"); msg = r === "kscn" ? "KSCN — Fe³⁺ ионын анықтайтын реактив, топтық реактив емес. " + NO[need] : NO[need]; ui(); return; }
      busy = 1; st++; po = { t: 0, r: r }; snd("click"); msg = WHY[r]; ui();
    }
    function split(r) { /* реактив қосылған соң не тұнады */
      var i = r === "hcl" ? ing(2) : r === "h2so4" ? ing(3) : null, d = [ing(5), ing(6)].filter(Boolean);
      if (r === "hcl" || r === "h2so4") { vset(work, { lv: 104, ppt: i ? IO[i].p : null, ph: 30 }); return i ? { mv: "ppt", i: i } : null; }
      if (r === "naoh") { if (!d.length) { vset(work, { lv: 108, col: "#dcebf2" }); return { mv: "all", i: ing(4) }; } var pc = d.length > 1 ? G.mix(G.hex(IO[d[0]].p), G.hex(IO[d[1]].p), .45) : G.hex(IO[d[0]].p); vset(work, { lv: 108, col: "#dcebf2", ppt: G.rgba(pc, 1), ph: 40 }); return ing(4) ? { mv: "sol", i: ing(4) } : null; }
      var a = ing(5), b = ing(6); vset(work, { lv: 108, col: b ? IO[b].am : "#dcebf2", ppt: a ? IO[a].p : null, ph: 32 }); return { mv: "end", i: a, j: b };
    }
    function move(x) { /* центрифугадан кейін бөлек сынауыққа */
      function put(i, o) { var v = VS("cone"); vset(v, { lv: o.lv || 40, col: o.col || "#dcebf2", ppt: o.ppt || null, ph: o.ph || 32, now: 1 }); out.push({ g: IO[i].g, i: i, v: v, t: 0 }); }
      if (!x) msg += " Бұл қоспада " + (po.r === "naoh" ? "IV топ ионы жоқ, тұнба келесі қадамға қалды." : "ондай ион жоқ, тұнба түспеді."); else if (x.mv === "ppt") { put(x.i, { ppt: IO[x.i].p }); vset(work, { ppt: null, lv: 92, col: cmix(rest()) }); work.p = 0; work.tu = 0; msg += " Тұнба центрифугадан кейін бөлініп алынды."; }
      else if (x.mv === "sol") { put(x.i, { lv: 92 }); vset(work, { lv: 46 }); msg += " Ерітінді бөлек сынауыққа құйылды."; } else if (x.mv === "all") { if (x.i) put(x.i, { lv: 96 }); vset(work, { lv: 0 }); msg += " Тұнба түспеді, V және VI топ жоқ."; }
      else { if (x.i) put(x.i, { ppt: IO[x.i].p }); if (x.j) put(x.j, { lv: 92, col: IO[x.j].am }); vset(work, { lv: 0, ppt: null }); work.p = 0; }
    }
    U.p.addEventListener("click", function (e) { var b = e.target.closest("button"); if (!b) return; var d = b.dataset; if (d.rg) use(d.rg); else if ("new" in d) start(); else if (d.id) { var w = out.filter(function (o) { return !o.ok; })[0]; if (!w) return; if (d.id === w.i) { w.ok = 1; snd("ok"); msg = RO[w.g] + " топта " + IO[w.i].n + " бар."; end(); if (!fin) msg += " Келесі реактивті таңдаңыз."; } else { err++; snd("no"); (w.bad = w.bad || []).push(d.id); msg = "Растау реакциясы " + IO[d.id].n + " ионына сәйкес келмейді."; } ui(); } });
    G.stage(U.s, 700, 660, function (g, S, dt) {
      var B = 300, B2 = 584, WX = 350, ink = S.dk ? "#dfe8ee" : "#26353f", sx = function (q) { return 90 + (q - 2) * 130; }; G.scene(g, S, 262); var R = G.rack(g, S, 20, 680, B2, 128), spin = 0; R.back(); vstep(work, dt);
      if (po) { po.t += dt; var k = po.t; if (!po.a && k > .9) { po.a = 1; po.x = split(po.r); } if (!po.b && k > 4.4) { po.b = 1; move(po.x); } if (k > 5.2) { po = null; busy = 0; end(); ui(); } spin = po ? G.ss(2.4, 2.9, k) * (1 - G.ss(4, 4.4, k)) : 0; }
      out.forEach(function (o, i) { o.t += dt; vstep(o.v, dt); var f = G.ss(0, 1, o.t), x = WX + (sx(o.g) - WX) * f, y = B - 12 + (B2 - B) * f - Math.sin(Math.PI * f) * 40; vdraw(g, S, o.v, x, y, 1.3, { noShadow: 1 }); });
      R.front(); [2, 3, 4, 5, 6].forEach(function (q) { var o = out.filter(function (z) { return z.g === q; })[0], x = sx(q); G.txt(g, RO[q] + " топ", x, B2 + 26, 15, ink, "center", 600); if (o) G.txt(g, o.ok ? IO[o.i].n : "?", x, B2 + 52, 20, o.ok ? "#2f6db3" : ink, "center", 700); });
      /* жұмыс сынауығы: тіреуіш немесе центрифуга */
      if (spin < .02) { G.shadow(g, WX, B + 2, 60, .3); vdraw(g, S, work, WX, B - 12, 1.3, { noShadow: 1 }); g.fillStyle = G.metal(g, WX, 112, "#70808b", "#dfe6ea"); G.rr(g, WX - 56, B - 34, 112, 34, 7); g.fill(); g.fillStyle = "rgba(255,255,255,.6)"; g.fillRect(WX - 52, B - 33, 104, 1.5); G.txt(g, po && po.r === "naoh" || st > 2 && !po ? "Тұнба" : "Қоспа", WX + 72, B - 16, 15, ink, "left", 600); }
      else { var a = S.t * 26 * spin; g.save(); G.shadow(g, WX, B + 4, 104, .35); g.fillStyle = G.metal(g, WX, 200, "#8c9aa4", "#eef2f4"); G.rr(g, WX - 100, B - 120, 200, 120, 22); g.fill(); g.fillStyle = "#1d2a33"; G.rr(g, WX - 30, B - 42, 60, 22, 4); g.fill(); G.txt(g, "центрифуга", WX + 116, B - 16, 15, ink, "left", 600); G.txt(g, "●", WX - 18, B - 31, 9, "#7df0a0"); g.translate(WX, B - 122); g.scale(1, .3); g.fillStyle = "#33424d"; g.beginPath(); g.arc(0, 0, 86, 0, 7); g.fill(); g.fillStyle = "#51636f"; g.beginPath(); g.arc(0, 0, 26, 0, 7); g.fill(); for (var j = 0; j < 6; j++) { var b = a + j * Math.PI / 3; g.globalAlpha = .9; g.fillStyle = j % 3 === 0 ? G.rgba(work.c, 1) : "#aebac2"; g.beginPath(); g.arc(Math.cos(b) * 56, Math.sin(b) * 56, 13, 0, 7); g.fill(); g.globalAlpha = .25; g.lineWidth = 22; g.strokeStyle = "#cfd9df"; g.beginPath(); g.arc(0, 0, 56, b - .5 * spin, b); g.stroke(); } g.restore(); }
      if (po && po.t < 1.5) { k = po.t; var al = G.ss(0, .3, k) * (1 - G.ss(1.1, 1.4, k)), py = B - 12 - 150 * 1.3 - 10 - (1 - al) * 40; g.save(); g.globalAlpha = al; G.pipette(g, S, WX, py, "#dfe9ee", 1 - G.ss(.3, 1, k) * .7); g.restore(); if (k > .35 && k < 1.1) for (j = 0; j < 3; j++) { var f2 = (k * 2.4 + j / 3) % 1; G.drop(g, WX, py + 8 + f2 * f2 * 130, 3.6, "#dfe9ee"); } }
    }, { label: "Қоспаны топтарға бөлу" });
    start();
  }

  var VIEW = L.view = { free: free, tasks: free, titr: titr, flame: flame, mystery: mystery, sep: sep };

  /* ================= стиль ================= */
  var M = "#main#main#main ", css = document.createElement("style"); css.id = "ld-css"; css.textContent =
    M + ".ld-mh{margin:0 0 8px!important;padding:0!important}" + M + ".ld-mh h1{margin:0!important}" + M + ".ld-tabs{margin:0 0 12px!important}@media(min-width:1000px) and (max-height:820px){html[data-sty=ref] #main#main .ld-p{gap:8px;padding-top:12px;padding-bottom:10px}html[data-sty=ref] #main#main .ld-p :is(p,label,span){font-size:13.5px;line-height:1.4}}@media(min-width:1000px) and (max-width:1279px){#main#main#main .ld-tabs a{padding-left:10px!important;padding-right:10px!important;font-size:14px!important}}" +
    ".ld{display:grid;grid-template-columns:minmax(0,1fr);gap:14px}.ld-s{position:relative;height:clamp(300px,52vh,460px);border-radius:16px;overflow:hidden;background:var(--note,#eef2f4);order:-1}.ld-s canvas.g2c{position:absolute;inset:0;width:100%;height:100%;display:block}" +
    ".ld-p{display:flex;flex-direction:column;gap:12px;min-width:0;color:var(--ink);font-size:15.5px;line-height:1.5}" + M + ".ld-p :is(h2,p){margin:0;padding:0;border:0}" + M + ".ld-p h2{font-size:20px;line-height:1.3;font-weight:650}.ld-tx{color:var(--ink2)}.ld-lb{font-weight:600}" +
    "@media(min-width:1000px){" + M + ".ld-mh .crumb{display:none!important}" + M.trim() + ".ld-pg{padding-bottom:12px!important}.ld{grid-template-columns:minmax(300px,360px) minmax(0,1fr);gap:18px;height:clamp(440px,calc(100vh - 172px),780px)}.ld-s{order:0;height:100%}.ld-p{overflow:auto;scrollbar-width:thin;padding:16px;border-radius:16px;background:var(--surface);border:1px solid var(--line)}}" +
    ".ld-row{display:flex;flex-wrap:wrap;gap:8px;align-items:center}.ld-end{margin-top:auto}" + M + ".ld-p .btn{min-height:42px;margin:0;justify-content:center;text-decoration:none;display:inline-flex;align-items:center}" + M + ".ld-end>.btn,.ld-dr>.btn{flex:1 1 40%}" + M + ".ld-dr>.pri{flex-basis:100%}" +
    ".ld-cs{display:grid;grid-template-columns:repeat(auto-fill,minmax(74px,1fr));gap:6px}.ld-cs.f7{grid-template-columns:repeat(4,minmax(0,1fr))}.ld-cs.a5{grid-template-columns:repeat(5,minmax(0,1fr))}.ld-cs.r2{grid-template-columns:repeat(2,minmax(0,1fr))}.ld-cs.r3{grid-template-columns:repeat(3,minmax(0,1fr))}" +
    ".ld-c{display:flex;align-items:center;justify-content:center;gap:6px;min-width:0;min-height:40px;padding:4px 6px;border:1px solid var(--line);border-radius:10px;background:var(--surface);color:var(--ink);font:600 14px/1.2 var(--f-read,inherit);cursor:pointer;transition:border-color .15s,background .15s}.ld-c:hover{border-color:var(--pa)}.ld-c.on{border-color:var(--pa);background:color-mix(in srgb,var(--pa) 12%,var(--surface))}.ld-c:disabled{opacity:.45;cursor:default}.ld-c[data-s=FCN]{grid-column:span 2}.ld-c i{flex:none;width:12px;height:12px;border-radius:50%;background:var(--c);box-shadow:inset 0 0 0 1px rgba(20,40,55,.28)}" +
    ".ld-seg{display:inline-flex;padding:3px;border-radius:11px;background:var(--note,var(--bench))}.ld-seg button{min-height:34px;padding:0 13px;border:0;border-radius:8px;background:none;color:var(--ink2);font:600 14px/1 var(--f-read,inherit);cursor:pointer}.ld-seg button[aria-pressed=true]{background:var(--surface);color:var(--ink);box-shadow:0 1px 3px rgba(0,0,0,.14)}.ld-p>.ld-row>.ld-seg:only-child{display:flex;flex:1}.ld-p>.ld-row>.ld-seg:only-child button{flex:1}" +
    ".ld-amt{display:flex;align-items:center;gap:10px;color:var(--ink2);font-size:14.5px}.ld-amt:empty{display:none}.ld-out{min-height:78px;padding:12px 14px;border-radius:12px;background:var(--note,var(--bench))}.ld-out b{display:block;font-size:16px;line-height:1.4;overflow-wrap:anywhere}.ld-out p{color:var(--ink2)}.ld-out b.ok,.ld-fb .ok b,.ld-ok{color:var(--ok,#1b7a4b)}.ld-out b.no,.ld-fb .no b,.ld-fb p.no:not(:has(b)){color:var(--bad,#b3261e)}" +
    ".ld-m{position:relative;margin-left:auto}.ld-m>summary{display:grid;place-items:center;width:42px;height:42px;border:1px solid var(--line);border-radius:10px;cursor:pointer;list-style:none}.ld-m>summary::-webkit-details-marker{display:none}.ld-m svg{width:20px;height:20px;fill:currentColor}.ld-m>div{position:absolute;right:0;bottom:calc(100% + 8px);z-index:20;width:min(320px,80vw);max-height:340px;overflow:auto;padding:12px;border-radius:14px;background:var(--surface);border:1px solid var(--line);box-shadow:0 12px 36px rgba(0,0,0,.18);display:grid;gap:10px}.ld-log summary{min-height:36px;cursor:pointer;font-weight:600}.ld-log ol{margin:0;padding-left:20px;font-size:14px}.ld-log li{margin:0 0 8px}" +
    ".ld-task{display:grid;gap:8px;padding-bottom:12px;border-bottom:1px solid var(--line)}.ld-task summary{cursor:pointer;color:var(--pa);font-weight:600}.ld-dn{color:var(--ink2);font-size:14px}.ld-tn{display:flex;align-items:center;gap:8px;font-variant-numeric:tabular-nums;font-weight:600}.ld-tn button{width:36px;height:36px;border:1px solid var(--line);border-radius:10px;background:var(--surface);color:var(--ink);font-size:20px;line-height:1;cursor:pointer}.ld-tn em{margin-left:auto;font-style:normal;font-weight:500;font-size:14px;color:var(--ink2)}" +
    ".ld-sel{display:grid;gap:4px}.ld-sel span,.ld-ans span{font-size:13.5px;color:var(--ink2)}.ld-sel select,.ld-ans input{width:100%;min-height:42px;padding:0 10px;border:1px solid var(--line2,var(--line));border-radius:10px;background:var(--surface);color:var(--ink);font:500 15px var(--f-read,inherit)}.ld-sel.in{flex:1}.ld-row:has(.ld-sel.in){align-items:end}.ld-tb{display:flex;flex-direction:column;gap:12px;flex:1}.ld-num{display:flex;gap:26px}.ld-num b{display:block;font-size:30px;line-height:1.1;font-variant-numeric:tabular-nums;font-weight:650}.ld-num span{font-size:13.5px;color:var(--ink2)}.ld-dr .btn{touch-action:none;user-select:none}.ld-f{font-size:14px;color:var(--ink2)}.ld-ans{display:flex;gap:8px;align-items:end}.ld-ans label{flex:1;display:grid;gap:4px}.ld-lk{align-self:start;min-height:36px;padding:0;border:0;background:none;color:var(--pa);font:600 14.5px var(--f-read,inherit);cursor:pointer}.ld-tg{display:flex;align-items:center;gap:10px;min-height:40px;cursor:pointer}.ld-tg input{width:20px;height:20px;accent-color:var(--pa)}" +
    ".ld-rk{position:absolute;display:grid;grid-template-columns:repeat(5,minmax(0,1fr));align-content:space-between;pointer-events:none}.ld-rk button{pointer-events:auto;min-height:0;padding:0 2px;margin:0 4px;border:1px solid var(--line);border-radius:9px;background:var(--surface);color:var(--ink);font:600 1em/1.15 var(--f-read,inherit);cursor:pointer}.ld-rk button:hover:not(:disabled){border-color:var(--pa)}.ld-rk .u{color:var(--pa)}.ld-an{display:flex;flex-direction:column;gap:10px}" +
    ".ld :focus-visible{outline:2px solid var(--pa);outline-offset:2px}"; document.head.appendChild(css);
  if (/^#labs/.test(location.hash) && typeof chbRR === "function") chbRR();
})();
/* LDESK-END */