/* ND-BEGIN */
/* chembilim · V328: дизайн, тек компьютерге (ені 1000 px-тен бастап). Телефон беттері өзгермейді.
   1) бөлімдер — әр саланың өз нысаны бар тор; 2) бөлім беті — әр сабақ суреті бар карточка; 3) лекциялар — сол жақта тізім, оң жақта мұқаба;
   4) сабақ — сол жақта мазмұны, негізгі бағанда мәтін мен көрнекілік (бір уақытта бір бөлім ашық); 5) қойындыларда жылжымалы белгі; 6) дыбыс (P.snd); 7) басты бет — home(). */
(function () {
  if (window.CHB_ND) return;
  var MQ = matchMedia("(min-width:1000px)"), RM = matchMedia("(prefers-reduced-motion:reduce)"), H = document.documentElement;
  var each = function (l, f) { [].forEach.call(l, f); }, $ = function (s, r) { return (r || document).querySelector(s); };
  function el(t, c, h) { var e = document.createElement(t); if (c) e.className = c; if (h != null) e.innerHTML = h; return e; }
  function calm() { return RM.matches || H.classList.contains("look-calm"); }
  var IB = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M19 12H5M11 6l-6 6 6 6"/></svg>', IN = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg>';

  /* ---------- дыбыс ---------- */
  var C, B = {}, V = { slide: .16, drop: .35, ok: .4, no: .4 };
  function play(n) {
    if (typeof P !== "undefined" && P.snd === 0) return;
    try {
      if (!C) { var X = window.AudioContext || window.webkitAudioContext; if (!X) return; C = new X(); }
      if (C.state === "suspended") C.resume();
      var go = function () { var s = C.createBufferSource(), g = C.createGain(); s.buffer = B[n]; g.gain.value = V[n]; s.connect(g); g.connect(C.destination); s.start(); };
      if (B[n]) return go();
      fetch("img/nd_" + n + ".m4a").then(function (r) { return r.arrayBuffer(); }).then(function (b) { return C.decodeAudioData(b); }).then(function (b) { B[n] = b; go(); }).catch(function () {});
    } catch (e) {}
  }
  if (typeof window.snd === "function") { var s0 = window.snd; window.snd = function (k) { return MQ.matches && (k === "ok" || k === "no") ? play(k) : s0.apply(this, arguments); }; }

  if (typeof window.sfx === "function") { var s1 = window.sfx; window.sfx = function (k) { return MQ.matches && (k === "ok" || k === "no") ? play(k) : s1.apply(this, arguments); }; }

  /* ---------- жылжымалы белгісі бар қойынды ---------- */
  var last = {};
  function mark(box, key, on) {
    var m = $(":scope>.nd-mk", box); if (!m) { m = el("i", "nd-mk"); m.setAttribute("aria-hidden", "true"); box.insertBefore(m, box.firstChild); }
    on = on || $(":scope>.on,:scope>[aria-pressed=true]", box); if (!on || !on.offsetWidth) { m.style.opacity = 0; return; }
    var n = [on.offsetLeft, on.offsetTop, on.offsetWidth, on.offsetHeight], o = last[key]; m.style.opacity = 1;
    function put(a) { m.style.transform = "translate(" + a[0] + "px," + a[1] + "px)"; m.style.setProperty("--w", a[2] + "px"); m.style.setProperty("--h", a[3] + "px"); }
    if (!m.dataset.r) { m.dataset.r = 1; m.style.transition = "none"; put(o && Date.now() - o.t < 1500 ? o : n); m.offsetWidth; m.style.transition = ""; }
    put(n); n.t = Date.now(); if (key) last[key] = n;
  }
  function tabs(M) { each(M.querySelectorAll(".x-tabs2,.sec-tabs,.lc-sw"), function (n, i) { if (!n.offsetWidth) return; n.classList.add("nd-seg"); mark(n, n.classList[0] + i); }); }
  document.addEventListener("click", function (e) { var a = e.target.closest && e.target.closest(".nd-seg>a"); if (a && !a.classList.contains("on")) { each(a.parentNode.children, function (x) { x.classList.toggle("nd-was", x.classList.contains("on") && x !== a); }); each(last ? Object.keys(last) : [], function (k) { last[k].t = Date.now(); }); } }, true);

  /* ---------- 1. бөлімдер ---------- */
  function chem(M) {
    var g = $(".cs-grid:not(.nd-sub)", M); if (!g || !$('a[href="#gen"]', g)) return; g.classList.add("nd-sub");
    each(g.children, function (a, i) { var k = (a.getAttribute("href") || "").slice(1), m = el("img", "nd-pic"); m.src = "img/nd3_" + k + ".webp"; m.alt = ""; m.decoding = "async"; a.insertBefore(m, a.firstChild); a.style.setProperty("--i", i); });
  }

  /* ---------- 2. лекциялар ---------- */
  var lcur = "";
  function lect(M) {
    var ol = $("ol.lc-cards", M); if (!ol || $(".nd-lec", M)) return; var A = [].slice.call(M.querySelectorAll(".lc-card")); if (A.length < 3) return;
    var W = el("div", "nd-lec", '<div class="nd-ls"><i class="nd-mk" aria-hidden="true"></i></div><div class="nd-pv"><div class="nd-im"></div><div class="nd-pd"><p></p><a class="nd-go">Бастау ' + IN + '</a></div></div>'), ls = $(".nd-ls", W), im = $(".nd-im", W), go = $(".nd-go", W), cur = -1, R = [], x = 0;
    A.forEach(function (a, i) {
      var id = a.getAttribute("href").split("/")[1], em = $("em", a), n = em && /^\d+-лекция$/.test(em.textContent) ? parseInt(em.textContent, 10) : 0;
      if (!n && !x) { x = 1; ls.appendChild(el("h3", "", "Қосымша лекциялар")); }
      var b = el("button", "", "<b>" + (n || "+") + "</b><span>" + $("b", a).innerHTML + "</span>"); b.type = "button"; b.setAttribute("data-b", "next");
      R.push({ b: b, id: id, i: $("span", a).textContent.split(" · ").slice(0, 2).join(", ") }); b.onclick = function () { if (cur === i) { play("drop"); location.hash = "lec/" + id; } else sel(i); }; ls.appendChild(b);
    });
    function sel(i, q) {
      var up = i < cur, r = R[i]; cur = i; lcur = r.id; R.forEach(function (y, j) { y.b.classList.toggle("on", i === j); y.b.setAttribute("aria-pressed", i === j); }); mark(ls, "", r.b);
      $("p", W).textContent = r.i; go.href = "#lec/" + r.id; var n = el("img"); n.src = "img/ndl_" + r.id + ".webp"; n.alt = ""; n.onerror = function () { n.remove(); }; im.appendChild(n);
      if (q) return; play("slide"); if (!calm() && n.animate) n.animate([{ transform: "translateY(" + (up ? -100 : 100) + "%)" }, { transform: "none" }], { duration: 480, easing: "cubic-bezier(.22,.8,.25,1)" });
      clearTimeout(im.t); im.t = setTimeout(function () { while (im.children.length > 1) im.firstChild.remove(); }, 540);
    }
    go.setAttribute("data-b", "next"); go.addEventListener("click", function () { play("drop"); });
    ol.parentNode.insertBefore(W, ol); each(M.querySelectorAll(".lc-cards,.lc-xh,.lc-top>h2"), function (e) { e.hidden = true; e.classList.add("nd-x"); });
    var i0 = 0; R.forEach(function (r, i) { if (r.id === lcur) i0 = i; }); sel(i0, 1); setTimeout(function () { if (R[cur].b.isConnected) mark(ls, "", R[cur].b); }, 90);
    var T = $(".lc-top", M); if (T && T.nextElementSibling) {
      var box = el("div", "nd-wk"), b = el("button", "nd-more", "Апталық курс: 15 апта"); b.type = "button"; b.setAttribute("aria-expanded", "false"); while (T.nextElementSibling) box.appendChild(T.nextElementSibling); box.hidden = true;
      b.onclick = function () { box.hidden = !box.hidden; b.setAttribute("aria-expanded", !box.hidden); if (!box.hidden) { dispatchEvent(new Event("resize")); b.scrollIntoView({ behavior: calm() ? "auto" : "smooth", block: "start" }); } }; T.parentNode.appendChild(b); T.parentNode.appendChild(box);
    }
  }

  function pic(id) { var m = el("img", "nd-lp"); m.src = "img/nl_" + id + ".webp"; m.alt = ""; m.width = m.height = 88; m.decoding = "async"; m.onerror = function () { m.style.visibility = "hidden"; }; return m; }

  /* ---------- бөлім беті: сабақ карточкалары, әрқайсысында тақырыптың өз суреті ---------- */
  function sect(M) {
    var L = M.querySelectorAll(":scope>.gl-list"), k = location.hash.slice(1); if (!L.length || !/^(gen|ac|org|inorg|phys|bio|tech|eco)$/.test(k)) return;
    var W = el("div", "nd-sec"), G; M.insertBefore(W, L[0].previousElementSibling && L[0].previousElementSibling.matches(".part-h") ? L[0].previousElementSibling : L[0]);
    while (W.nextElementSibling && W.nextElementSibling.matches(".part-h,.gl-list")) { var e = W.nextElementSibling; if (!G || e.matches(".part-h")) { G = el("div", "nd-gr"); W.appendChild(G); } G.appendChild(e); }
    if (W.children.length < 2) W.classList.add("nd-one");
    each(W.querySelectorAll(".gl-li"), function (a, i) { var m = pic((a.getAttribute("href") || "").split("/")[1]); a.insertBefore(m, a.firstChild); a.style.setProperty("--i", Math.min(i, 11)); });
    var im = el("img", "nd-hp"); im.src = "img/nd3_" + k + ".webp"; im.alt = ""; M.insertBefore(im, M.firstChild);
  }


  /* ---------- 3. сабақ ---------- */
  var CHOL = '<svg class="nd-ch" viewBox="105.93336486816406 115.93199920654297 620.8666381835938 332.0679931640625" aria-label="Холестеролдың құрылымдық формуласы"><g class="p1"><path class="rg" style="--i:0" d="M250.0 298.0L295.0 324.0L295.0 376.0L250.0 402.0L205.0 376.0L205.0 324.0Z"></path><text class="c" x="250" y="356" text-anchor="middle">A</text><path class="rg" style="--i:1" d="M340.1 298.0L385.1 324.0L385.1 376.0L340.1 402.0L295.0 376.0L295.0 324.0Z"></path><text class="c" x="340.0666419935815" y="356" text-anchor="middle">B</text><path class="rg" style="--i:2" d="M385.1 220.0L430.1 246.0L430.1 298.0L385.1 324.0L340.1 298.0L340.1 246.0Z"></path><text class="c" x="385.09996299037243" y="278" text-anchor="middle">C</text><path class="rg" style="--i:3" d="M430.1 246.0L430.1 298.0L479.6 314.1L510.2 272.0L479.6 229.9Z"></path><text class="c" x="465.91968398716324" y="278" text-anchor="middle">D</text><path d="M305.3 372.7L337.8 391.4M295.0333209967908,324l0 -52M430.1332839871632,246l0 -52"></path></g><g class="p0"><path d="M205.0 376.0L159.9 402.0"></path><circle cx="147.93335800641836" cy="410" r="28" fill="#FF7A59" stroke="none"></circle><text class="h" x="147.93335800641836" y="417" text-anchor="middle" style="fill:#2A0D05">HO</text></g><g class="p2"><path d="M479.6 229.9L487.6 177.9L532.6 203.9L577.7 177.9L622.7 203.9L667.7 177.9L712.8 203.9M667.7185679743266,177.932L667.7185679743266,125.93199999999999M487.5852839871632,177.932L442.55196299037243,151.932"></path></g></svg>';
  var PIC = { b_lip: [["fat", "Сурет: ЖИ"], ["soap", "Сурет: ЖИ"], ["lipo", 'Фосфатидилхолин липосомалары. Фото: <a href="https://commons.wikimedia.org/wiki/File:Phosphatidylcholine_liposomes_at_phase-contrast_microscopy.jpg" target="_blank" rel="noopener">ArkhipovSergey, CC BY-SA 4.0</a>'], [null, 'Холестерол: төрт сақина, OH тобы, көмірсутек құйрығы', CHOL]] };
  var VIS = ".viz,.tool,.tw-wrap,.tw,.acd-ex,.acd-pr,.acd-flow,.nf11-h,.nd-ph", EXT = ".note,.lx-box,.hin,.ex,.eco-src,.sbs-link", MAX = 95;
  function wc(e) { return (e.textContent.match(/\S+/g) || []).length; }
  function name(e) { if (e.matches(".nd-ph")) return $(".nd-ch", e) ? "Құрылымы" : "Сурет"; if (e.matches(".tw-wrap,.tw")) return "Кесте"; if (e.matches(".acd-ex")) return "Есеп"; if (e.matches(".acd-pr")) return "Жаттығу"; if (e.matches(".tool")) return "Тапсырма"; if (e.matches(".eq")) return "Теңдеу"; return "Көрініс"; }
  function fold(t, L) { var d = el("details", "nd-d"), s = el("summary", "", t); d.appendChild(s); var b = el("div"); L.forEach(function (x) { b.appendChild(x); }); d.appendChild(b); d.addEventListener("toggle", function () { if (d.open) dispatchEvent(new Event("resize")); }); return d; }
  function lab(e) { if (e.matches(".hin")) return "Тарихтан"; if (e.matches(".eco-src")) return "Дереккөз"; if (e.matches(".err")) return "Жиі кездесетін қате"; if (e.matches(".life")) return "Өмірде"; if (e.matches(".sbs-link")) return "Байланысты бет"; var b = $("b,strong,summary", e), t = b && b.textContent.replace(/[:.\s]+$/, "").trim(); return t && t.length < 46 ? t : "Есте сақтаңыз"; }
  function split(t, pic, hd, ld) {
    var K = [].filter.call(t.children, function (c) { return !c.classList.contains("nd-g"); }); if (!K.length) return;
    var g = $(":scope>.nd-g", t); if (g) { /* кеш келген бөлік */ var o = $(".nd-t", g); K.forEach(function (e) { if (e.matches(VIS)) addV(g, e); else o.appendChild(e.matches(EXT) && !e.matches("details") ? fold(lab(e), [e]) : e); }); return; }
    g = el("div", "nd-g"); var tx = el("div", "nd-t"), v = [], ex = [], rest = [], n = 0, held = [], base = 0; if (hd) { tx.appendChild(el("h2", "nd-hd", hd)); base++; } if (ld) { tx.appendChild(el("p", "nd-ld", ld)); base++; n = wc(tx.lastChild); }
    if (pic) { var f = el("figure", "nd-ph", (pic[2] || '<img src="img/nd_' + pic[0] + '.webp" alt="">') + '<figcaption>' + pic[1] + "</figcaption>"); v.push([f]); }
    K.forEach(function (e) {
      if (/^H[3-6]$/.test(e.tagName)) { held.push(e); return; }
      if (e.matches(VIS)) { v.push(held.concat(e)); held = []; return; }
      if (e.matches("details")) { ex.push(e); return; }
      if (e.matches(EXT)) { ex.push(fold(lab(e), [e])); return; }
      var w = wc(e), G = held.concat(e); held = []; if (rest.length || n && n + w > MAX) { rest = rest.concat(G); return; } G.forEach(function (q) { tx.appendChild(q); }); n += w;
    });
    held.forEach(function (q) { rest.push(q); });
    if (!v.length) { var q = [].slice.call(tx.querySelectorAll(":scope>.eq")); if (q.length && tx.children.length - base > q.length) { var bx = el("div", "nd-eq"); q.forEach(function (x) { bx.appendChild(x); }); v.push([bx]); } }
    if (tx.children.length === base && !ld && rest.length) tx.appendChild(rest.shift());
    if (rest.length) tx.appendChild(fold("Толығырақ", rest)); ex.forEach(function (d) { d.classList.add("nd-d"); tx.appendChild(d); });
    g.appendChild(tx); t.appendChild(g); v.forEach(function (x) { addV(g, x); }); if (tx.children.length === base && !ld) g.classList.add("nd-solo");
  }
  function addV(g, e) {
    e = [].concat(e); var v = $(":scope>.nd-v", g); if (!v) { v = el("div", "nd-v"); g.insertBefore(v, g.firstChild); g.classList.add("nd-2"); }
    var p = el("div", "nd-p"); e.forEach(function (x) { p.appendChild(x); }); p.nm = name(e[e.length - 1]); v.appendChild(p); var Q = [].slice.call(v.querySelectorAll(":scope>.nd-p")); if (Q.length < 2) return;
    var s = $(":scope>.nd-seg", v); if (s) s.remove(); s = el("div", "nd-seg"); s.setAttribute("role", "group"); s.setAttribute("aria-label", "Көрініс"); var ct = {}, no = {}; Q.forEach(function (x) { ct[x.nm] = (ct[x.nm] || 0) + 1; });
    Q.forEach(function (x, i) {
      no[x.nm] = (no[x.nm] || 0) + 1; var b = el("button", i ? "" : "on", x.nm + (ct[x.nm] > 1 ? " " + no[x.nm] : "")); b.type = "button"; b.setAttribute("data-b", "next"); b.setAttribute("aria-pressed", !i); x.hidden = !!i;
      b.onclick = function () { if (b.classList.contains("on")) return; each(s.querySelectorAll("button"), function (y) { y.classList.toggle("on", y === b); y.setAttribute("aria-pressed", y === b); }); Q.forEach(function (y) { y.hidden = y !== x; }); x.classList.remove("nd-in"); x.offsetWidth; x.classList.add("nd-in"); mark(s, "", b); play("slide"); dispatchEvent(new Event("resize")); }; s.appendChild(b);
    }); v.insertBefore(s, v.firstChild);
  }
  var late = null, goTo = null;
  function lesson(M) {
    var th = $(".acc-on", M); if (!th) { H.classList.remove("nd-les"); goTo = late = null; return; }
    var id = location.hash.slice(1), pics = PIC[id.split("/")[1]] || [];
    each(th.querySelectorAll(":scope>.acc"), function (a, i) { each(a.querySelectorAll(".acc-b"), function (b) { b.hidden = false; }); each(a.querySelectorAll(".acc-v"), function (v) { var t = $(".acc-t", v.parentNode), b = $(".acc-vb", v) || v; while (b.firstElementChild) t.appendChild(b.firstElementChild); v.remove(); }); var L = a.querySelectorAll(".acc-t"); var hd = $(".acc-hd", a), ld = $(".mh .lead", M); each(L, function (t, j) { split(t, j ? null : pics[i], j || !hd ? "" : hd.innerHTML, i || j || !ld ? "" : ld.innerHTML); }); if (hd && $(".nd-hd", a)) hd.classList.add("nd-x"); });
    var tp = $(":scope>.tp-strip", M), pg = $(":scope>.gl-pager", M); if (tp && pg && tp.nextElementSibling !== pg) M.insertBefore(tp, pg);
    if ($(".nd-toc", M)) { if (late) late(); return; } H.classList.add("nd-les");
    var S = [].filter.call(th.querySelectorAll(":scope>.acc"), function (a) { return $(".acc-t", a) && $(".acc-t", a).children.length; }).map(function (a) { return { e: a, n: ($(".acc-hd,.acc-h", a) || a).textContent.replace(/^[^\p{L}\d«(]+/u, "").trim() }; });
    var h = $(".mh", M), sec = id.split("/")[0], bk = el("a", "nd-bk", IB); bk.href = "#" + ({ acbook: "ac", acprep: "ac" }[sec] || sec); bk.setAttribute("aria-label", "Бөлімге қайту"); h.insertBefore(bk, h.firstChild); h.appendChild(pic(id.split("/")[1]));
    var toc = el("nav", "nd-toc", '<i class="nd-mk" aria-hidden="true"></i>'), cur = 0, ft = el("div", "nd-ft", '<button type="button" class="nd-b"></button><button type="button" class="nd-b nd-nx"></button>'), F = ft.children; toc.setAttribute("aria-label", "Сабақ мазмұны"); if ($(".lc-sw", M)) toc.classList.add("nd-r3");
    try { cur = +sessionStorage.getItem("nd:" + id) || 0; } catch (e) {}
    function add(s) { var b = el("button", "", s.n.replace(/</g, "&lt;")); b.type = "button"; b.setAttribute("data-b", "next"); b.onclick = function () { var i = S.indexOf(s); if (cur !== i) show(i); }; s.b = b; var t = S[S.indexOf(s) + 1]; toc.insertBefore(b, t ? t.b : null); }
    function foot() {
      var n = S.length - 1, q = S[cur - 1], x = S[cur + 1]; F[0].hidden = !q; F[1].hidden = !x; ft.hidden = n < 1; if (q) F[0].innerHTML = IB + "<span>Алдыңғы</span>"; if (x) { F[1].innerHTML = "<span></span>" + IN; F[1].firstChild.textContent = "Келесі: " + x.n; }
      for (var e = th.nextElementSibling; e; e = e.nextElementSibling) if (e !== ft) e.classList.toggle("nd-off", !!x); var tp = $(":scope>.tp-strip", M) || $(":scope>.gl-pager", M); if (tp && ft.nextElementSibling !== tp) M.insertBefore(ft, tp);
    }
    function show(i, q) {
      var up = i < cur; cur = Math.max(0, Math.min(S.length - 1, i)); if (!q) try { sessionStorage.setItem("nd:" + id, cur); } catch (e) {}
      S.forEach(function (s, j) { var on = j === cur; s.e.classList.toggle("nd-off", !on); s.e.classList.remove("nd-r", "nd-l"); if (on && !q) { s.e.offsetWidth; s.e.classList.add(up ? "nd-l" : "nd-r"); } s.b.classList.toggle("on", on); if (on) s.b.setAttribute("aria-current", "true"); else s.b.removeAttribute("aria-current"); });
      foot(); mark(toc, "", S[cur].b); each(M.querySelectorAll(".nd-v>.nd-seg"), function (s) { mark(s, ""); }); if (!q) { play("slide"); scrollTo(0, 0); } dispatchEvent(new Event("resize"));
    }
    F[0].onclick = function () { show(cur - 1); }; F[1].onclick = function () { show(cur + 1); }; each(F, function (b) { b.setAttribute("data-b", "next"); });
    late = function () { var hi = $(":scope>.hin", th); if (hi && !S.some(function (s) { return s.e === hi; })) { var l = S.length, z = l && S[l - 1].t ? l - 1 : l, y = { e: hi, n: "Қалай ашылды" }; S.splice(z, 0, y); add(y); hi.classList.add("nd-off"); if (ft.isConnected) { if (cur >= z) cur++; show(cur, 1); } } var q = $("#lx-qz", M) || $(".n23-self", M); if (!q || S.some(function (s) { return s.t; })) { if (ft.isConnected) foot(); return; } if (q.id) q.classList.add("acc-shown"); var s = { e: q, n: "Тест", t: 1 }, w = 0; try { w = +sessionStorage.getItem("nd:" + id) || 0; } catch (e) {} S.push(s); add(s); s.e.classList.add("nd-off"); if (ft.isConnected) { if (w === S.length - 1) show(w, 1); else foot(); } };
    S.forEach(add); h.parentNode.insertBefore(toc, h.nextSibling); M.appendChild(ft); late(); if (S.length < 2) toc.hidden = true; show(cur, 1); setTimeout(function () { if (toc.isConnected) mark(toc, "", S[cur].b); }, 80);
    goTo = function (e) { S.forEach(function (s, j) { if (j !== cur && s.e.contains(e)) show(j, 1); }); };
  }
  var si = Element.prototype.scrollIntoView; Element.prototype.scrollIntoView = function () { if (goTo && MQ.matches && this.closest && this.closest("#main")) goTo(this); return si.apply(this, arguments); };


  /* ---------- басты бет (V327): бірінші экран → бөлімдер → құралдар → апта ---------- */
  var FL = [["gen", "Жалпы химия"], ["ac", "Аналитикалық химия", "acbook"], ["org", "Органикалық химия"], ["inorg", "Бейорганикалық химия"], ["phys", "Физикалық химия"], ["bio", "Биохимия"], ["tech", "Химиялық технология"], ["eco", "Химиялық экология"]];
  var TL = [["elements", "el", "Химиялық элементтер кестесі", "118 элементтің қасиеті мен құрылысы"], ["labs", "lab", "Виртуалды зертхана", "Тәжірибені экранда өзіңіз жасаңыз"], ["calc", "calc", "Есептеу"], ["train", "test", "Тесттер"], ["play", "play", "Ойындар"], ["review", "rep", "Бүгінгі қайталау"]];
  function home(M) {
    var old = $(":scope>.n24-hero", M), sr = $("#hs", M); if (!old || $(":scope>.nd-home", M)) return;
    var cn = function (f) { var c = window.CRS && CRS[f[2] || f[0]], L = c && c.L || []; return [L.filter(function (l) { return typeof crsDone === "function" && crsDone(l.id); }).length, L.length]; }, N, D, T, sum = function () { N = FL.map(cn); D = T = 0; N.forEach(function (n) { D += n[0]; T += n[1]; }); }; sum();
    var pri = $(".n24-b.pri", old), h = pri && pri.getAttribute("href") || "#gen/l1", lid = h.split("/")[1] || "l1", sec = h.slice(1).split("/")[0], fi = 0, nm = pri && $("small", pri) ? $("small", pri).textContent : ""; FL.forEach(function (f, i) { if (f[0] === sec || f[2] === sec || sec === "acprep" && f[0] === "ac") fi = i; });
    var neu = !(pri && /жалғастыру/i.test(pri.textContent)); if (neu) { var g1 = window.CRS && CRS.gen && CRS.gen.L[0]; if (h === "#gen/l1" && g1 && g1.t) nm = g1.t.replace(/<[^>]+>/g, ""); }
    function cards() { return FL.map(function (f, i) { var n = N[i]; return '<a href="#' + f[0] + '"><img src="img/nd3_' + f[0] + '.webp" alt="" decoding="async"><span><b>' + f[1] + '</b><small>' + (n[0] ? n[0] + " / " + n[1] : n[1]) + ' сабақ</small></span>' + (n[0] ? '<i style="--p:' + n[0] / n[1] + '"></i>' : "") + '</a>'; }).join(""); }
    var W = el("div", "nd-home"), A = '<section class="nh-top"><div class="nh-l"><h1>Химияны қазақша түсініп үйрен.</h1><div class="nh-s"></div><a class="nh-c" href="' + h + '"><span class="nh-ci"></span><span class="nh-ct"><small>' + (neu ? "Осы сабақтан бастаңыз" : "Осы жерден жалғастырыңыз") + '</small><b></b><em>' + FL[fi][1] + '</em></span><span class="nh-go">' + (neu ? "Бастау" : "Жалғастыру") + IN + '</span></a></div><div class="nh-sc" aria-hidden="true">' +
      '<i class="nh-o o1"><img src="img/nh_flask.webp" alt=""></i>' + [0, 1, 2, 3, 4].map(function (i) { return '<u style="--i:' + i + '"></u>'; }).join("") + '<i class="nh-o o2"><img src="img/nh_water.webp" alt=""></i><i class="nh-o o3"><img src="img/nh_crystal.webp" alt=""></i><i class="nh-o o4"><img src="img/nh_dna.webp" alt=""></i></div></section>' +
      '<h2>Бөлімдер</h2><nav class="nh-f" aria-label="Химия бөлімдері">' + cards()+ '</nav>' +
      '<h2>Құралдар</h2><nav class="nh-t" aria-label="Құралдар">' + TL.map(function (t) { return '<a href="#' + t[0] + '"' + (t[3] ? ' class="big"' : "") + '><span><b>' + t[2] + '</b>' + (t[3] ? "<small>" + t[3] + "</small>" : "") + '</span><img src="img/nh_' + t[1] + '.webp" alt="" loading="lazy" decoding="async"></a>'; }).join("") + '</nav>';
    var now = Date.now(), wd = 0, di = ["Дс", "Сс", "Ср", "Бс", "Жм", "Сб", "Жс"], days = "", cnt = 0; try { wd = (new Date(pDay() + "T00:00:00Z").getUTCDay() + 6) % 7; for (var i = 0; i < 7; i++) { var on = i <= wd && (P.days || {})[pDay(now - (wd - i) * 864e5)] > 0; cnt += on ? 1 : 0; days += '<li class="' + (on ? "on" : "") + (i === wd ? " now" : "") + '"><i></i>' + di[i] + "</li>"; } } catch (e) {}
    W.innerHTML = A + '<section class="nh-w"><div><b>Осы апта</b><small>' + (cnt ? cnt + " күн оқыдыңыз" : "Бүгін бір сабақтан бастаңыз") + '</small></div><ol>' + days + '</ol><a href="#progress"><b>' + D + " / " + T + '</b><small>сабақ меңгерілді</small></a></section>';
    $(".nh-ct b", W).textContent = nm; var ci = pic(lid); ci.onerror = function () { ci.onerror = null; ci.src = "img/nd3_" + FL[fi][0] + ".webp"; }; $(".nh-ci", W).appendChild(ci);
    M.insertBefore(W, M.firstChild); if (sr) $(".nh-s", W).appendChild(sr);
    /* қосымша сабақтар кеш жүктеледі — санын жаңарту */
    var tr = 0, iv = setInterval(function () { if (!W.isConnected || ++tr > 20) return clearInterval(iv); var o = T; sum(); if (o !== T) { $(".nh-f", W).innerHTML = cards(); $(".nh-w>a b", W).textContent = D + " / " + T; } }, 600);
    var tp = $(".nh-top", W), sc = $(".nh-sc", W), rq = 0; tp.addEventListener("pointermove", function (e) { if (rq || calm()) return; rq = requestAnimationFrame(function () { rq = 0; var r = tp.getBoundingClientRect(); sc.style.setProperty("--x", ((e.clientX - r.left) / r.width - .5).toFixed(3)); sc.style.setProperty("--y", ((e.clientY - r.top) / r.height - .5).toFixed(3)); }); });
    tp.addEventListener("pointerleave", function () { sc.style.setProperty("--x", 0); sc.style.setProperty("--y", 0); });
    W.setAttribute("data-b", "next"); W.addEventListener("click", function (e) { if (e.target.closest("a")) play("drop"); });
  }

  /* ---------- іске қосу ---------- */
  var busy = 0, M0;
  function run() { if (busy || !MQ.matches) return; var M = document.getElementById("main"); if (!M) return; busy = 1; try { if (window.chbAcc && $(".prose:not([data-acc])", M)) chbAcc(); home(M); chem(M); lect(M); sect(M); lesson(M); tabs(M); } catch (e) { console.error(e); } if (ob) ob.takeRecords(); busy = 0; }
  var ob = new MutationObserver(run);
  function boot() { H.classList.toggle("nd", MQ.matches); var M = document.getElementById("main"); if (M && M !== M0) { M0 = M; ob.disconnect(); ob.observe(M, { childList: true, subtree: true }); } run(); }
  boot(); document.addEventListener("DOMContentLoaded", boot); addEventListener("load", boot); addEventListener("hashchange", function () { setTimeout(boot, 0); });
  addEventListener("resize", function () { clearTimeout(boot.t); boot.t = setTimeout(function () { var M = document.getElementById("main"); if (M && MQ.matches) { tabs(M); var l = $(".nd-ls", M), c = $(".nd-toc", M); if (c) mark(c, "", $("button.on", c)); if (l) mark(l, "", $("button.on", l)); each(M.querySelectorAll(".nd-v>.nd-seg"), function (s) { mark(s, ""); }); } }, 80); });
  var ch = function () { boot(); if (window.chbRR) chbRR(); }; MQ.addEventListener ? MQ.addEventListener("change", ch) : MQ.addListener(ch);
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(function () { dispatchEvent(new Event("resize")); });
  window.CHB_ND = { play: play };

  var st = document.createElement("style"); st.id = "nd-css"; st.textContent = "@media(min-width:1000px){" + `
:root{--nd-e:cubic-bezier(.22,.8,.25,1);--nd-t:color-mix(in srgb,var(--pa) 11%,var(--bench));--nd-t2:color-mix(in srgb,var(--pa) 20%,var(--bench));--nd-on:#fff}:root[data-theme=dark]{--nd-on:#0B1524}
@media(prefers-color-scheme:dark){:root:not([data-theme=light]){--nd-on:#0B1524}}
.nd .nd-x{display:none!important}.nd #shell{overflow-x:clip}#main#main#main .nd-seg>.nd-mk{background:var(--pa)!important;width:var(--w)!important;height:var(--h)!important;padding:0!important;margin:0!important;border:0!important;min-width:0!important;min-height:0!important}.nd-mk{position:absolute;left:0;top:0;width:var(--w)!important;height:var(--h)!important;max-width:none!important;border-radius:9px;background:var(--pa);transition:transform .42s var(--nd-e),width .42s var(--nd-e),height .42s var(--nd-e);pointer-events:none}
#main#main#main .nd-seg.nd-seg.nd-seg{position:relative!important;display:inline-flex!important;flex-wrap:wrap!important;gap:0!important;padding:4px!important;border:0!important;border-radius:12px!important;background:var(--nd-t)!important;margin:0 0 12px!important;width:auto!important;max-width:100%!important}
#main#main#main .nd-seg.nd-seg.nd-seg>:is(a,button){position:relative!important;z-index:1!important;display:inline-flex!important;align-items:center!important;min-height:42px!important;padding:0 18px!important;margin:0!important;border:0!important;border-radius:9px!important;background:none!important;box-shadow:none!important;color:var(--ink2)!important;font:600 16px/1.2 var(--f-read)!important;text-decoration:none!important;white-space:nowrap!important;cursor:pointer!important;transition:color .25s!important}
#main#main#main .nd-seg.nd-seg.nd-seg>:is(a,button):hover{color:var(--ink)!important}#main#main#main .nd-seg.nd-seg.nd-seg>.on{color:var(--nd-on)!important}#main#main#main .nd-seg.nd-seg.nd-seg>*:after{display:none!important}#main#main#main .nd-seg.sec-tabs b{font:inherit!important}#main#main#main .nd-seg.sec-tabs>a{flex-direction:row!important;align-items:center!important}#main#main#main .nd-seg:is(.sec-tabs,.x-tabs2){vertical-align:top}#main#main#main .x-tabs2+.sec-tabs.nd-seg.nd-seg.nd-seg{margin-left:12px!important}#main#main#main .nd-v .ph-dl dd{min-width:0;overflow-wrap:anywhere}#main#main#main .nd-v .ab-cond{flex-wrap:wrap;min-width:0}#main#main#main .nd-v .ab-cond>*{min-width:0;max-width:100%}#main#main#main .nd-v .ab-cond{grid-template-columns:repeat(auto-fit,minmax(130px,1fr))}#main#main#main .nd-seg.sec-tabs small{display:none!important}
.nd-b,.nd-go,.nd-more{display:inline-flex;align-items:center;justify-content:center;gap:10px;min-height:48px;padding:0 22px;border:0;border-radius:12px;background:var(--nd-t);color:var(--ink);font:600 16px/1.2 var(--f-read);text-decoration:none;cursor:pointer;transition:transform .12s,background-color .2s,filter .2s}.nd-more:hover{background:var(--nd-t2)}.nd-go:active{transform:scale(.97)}
#main#main#main a.nd-go{background:var(--pa);color:var(--nd-on)}#main#main#main a.nd-go:hover{filter:brightness(1.1)}:is(.nd-go,.nd-bk,.nd-b) svg{flex:none}:is(.nd-go,.nd-bk,.nd-b) svg{width:21px;height:21px;fill:none;stroke:currentColor;stroke-width:2;stroke-linecap:round;stroke-linejoin:round}
:is(.nd-go,.nd-b,.nd-more,.nd-bk,.nd-seg>*,.nd-ls button,.nd-toc button,.nd-sec .gl-li,.nd-sub .cs-c):focus-visible{outline:3px solid var(--pa);outline-offset:3px}
@keyframes nd-up{from{opacity:0;transform:translateY(18px)}}
/* ортақ: тақырып сол жақта, қойындылар оның астында */
html.nd:is([data-rt=chem],[data-rt=lec],[data-rt=ac],.nd-les) #main#main#main,html.nd #main#main#main:has(>.nd-sec){max-width:1200px!important;width:100%;padding-top:20px;position:relative}
html.nd:is([data-rt=chem],[data-rt=lec]) #main#main#main .mh :is(.crumb,.lead),html.nd[data-rt=chem] #main#main#main>.backbar,html.nd #main#main#main:has(:is(.nd-lec,.nd-sec)) .mh :is(.crumb,.lead){display:none!important}
html.nd:is([data-rt=chem],[data-rt=lec],[data-rt=ac]) #main#main#main .mh,html.nd #main#main#main:has(>.nd-sec) .mh{margin:0 0 14px!important;padding:0!important;border:0!important}
html.nd[data-rt=chem] #main#main#main .mh h1{margin:0!important;font-size:32px!important}
html.nd[data-rt=chem] #main#main#main .nd-seg.nf-sec.nf-sec{display:flex!important;width:max-content!important;margin:0 0 18px!important}
/* басты бет */
html.nd[data-sty=ref][data-theme=light]{--bench:#fff}
html.nd #main#main#main:has(>.nd-home){max-width:1200px!important;width:100%;padding-top:20px}html.nd #main#main#main:has(>.nd-home)>:not(.nd-home,.ob-home,.psl2){display:none!important}
.nd-home h2{margin:34px 0 14px!important;padding:0!important;border:0!important;font:700 24px/1.25 var(--f-read)!important;color:var(--ink)}.nd-home a{color:var(--ink);text-decoration:none}#main#main#main .nd-home img{max-width:none;margin:0;border-radius:0;opacity:1!important;filter:none!important}
.nh-top{position:relative;display:grid;grid-template-columns:minmax(0,1.12fr) minmax(0,1fr);height:clamp(430px,calc(100vh - 176px),560px);border-radius:24px;background:var(--nd-t)}.nh-l{display:flex;flex-direction:column;justify-content:center;gap:26px;padding:34px 0 34px 44px;min-width:0;position:relative;z-index:3}
#main#main#main .nh-l h1{margin:0!important;font:700 clamp(36px,3.7vw,50px)/1.12 var(--f-read)!important;letter-spacing:-.02em;color:var(--ink);text-wrap:balance;max-width:none}
#main#main#main .nh-s #hs{position:relative;margin:0;padding:0;border:0;background:none;max-width:none}#main#main#main .nh-s .psi{width:100%;box-sizing:border-box;height:56px;border:0;border-radius:14px;background-color:var(--surface);color:var(--ink);font:400 18px/1.3 var(--f-read);box-shadow:none}#main#main#main .nh-s .psi:focus{outline:3px solid var(--pa);outline-offset:2px}#main#main#main .nh-s :is(.n24-flt,.psk){display:none!important}#main#main#main .nh-s .psl:not(:has(.pr)){margin:10px 2px 0;padding:0;border:0;background:none;font-size:15px}#main#main#main .nh-s .psl:has(.pr){position:absolute;left:0;right:0;top:64px;z-index:20;max-height:min(330px,46vh);overflow:auto;margin:0;border:0;border-radius:14px;background:var(--surface);box-shadow:0 14px 40px #0005}
.nh-c{display:grid;grid-template-columns:76px minmax(0,1fr) auto;gap:16px;align-items:center;padding:12px 14px 12px 12px;border-radius:16px;background:var(--nd-t2);transition:background-color .2s}.nh-c .nd-lp{display:block;width:76px;height:76px;object-fit:contain}.nh-ct{display:grid;gap:2px;min-width:0}.nh-ct :is(small,em){font:400 15px/1.35 var(--f-read);color:var(--ink2)}.nh-ct b{font:600 18px/1.3 var(--f-read);display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden}
.nh-go{display:inline-flex;align-items:center;gap:8px;min-height:48px;padding:0 20px;border-radius:12px;background:var(--pa);color:var(--nd-on);font:600 16px/1.2 var(--f-read);transition:filter .2s,transform .12s}.nh-go svg{width:20px;height:20px;fill:none;stroke:currentColor;stroke-width:2;stroke-linecap:round;stroke-linejoin:round}.nh-c:hover .nh-go{filter:brightness(1.1)}.nh-c:active .nh-go{transform:scale(.97)}
.nh-sc{position:relative;--x:0;--y:0;min-width:0}.nh-o{position:absolute;transform:translate(calc(var(--x)*var(--d)*1px),calc(var(--y)*var(--d)*1px));transition:transform .5s var(--nd-e);will-change:transform}.nh-o img{display:block;width:100%;height:auto;animation:nh-fl 7s calc(var(--k)*-1.7s) ease-in-out infinite alternate}@keyframes nh-fl{from{transform:translateY(-7px) rotate(-2.5deg)}to{transform:translateY(7px) rotate(2.5deg)}}
.o1{--d:-10;--k:0;left:31%;bottom:7%;height:60%;aspect-ratio:438/577;z-index:2}.o1 img{animation:none;height:100%}.o2{--d:34;--k:1;width:27%;left:15%;top:14%}.o3{--d:22;--k:2;width:25%;right:6%;bottom:12%;z-index:1}.o4{--d:46;--k:3;width:26%;right:6%;top:7%}
.nh-sc u{position:absolute;left:calc(44% + var(--i)*3%);bottom:64%;width:calc(8px + var(--i)*2px);height:calc(8px + var(--i)*2px);border-radius:50%;background:color-mix(in srgb,var(--pa) 60%,transparent);opacity:0;animation:nh-bb 5s calc(var(--i)*1s) ease-out infinite}@keyframes nh-bb{0%{opacity:0;transform:translateY(20px) scale(.5)}20%{opacity:.9}100%{opacity:0;transform:translate(calc((var(--i) - 2)*14px),-130px)}}
.nh-f{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:12px}.nh-f a{position:relative;display:grid;grid-template-columns:72px minmax(0,1fr);gap:14px;align-items:center;min-height:104px;padding:14px 16px;border-radius:16px;background:var(--nd-t);overflow:hidden;transition:background-color .2s}.nh-f img{width:72px;height:72px;object-fit:contain;transition:transform .45s var(--nd-e)}.nh-f span{display:grid;gap:4px;min-width:0}.nh-f b{font:600 17px/1.25 var(--f-read)}:is(.nh-f,.nh-t,.nh-w) small{font:400 15px/1.4 var(--f-read);color:var(--ink2)}.nh-f i{position:absolute;left:0;bottom:0;height:4px;width:calc(var(--p)*100%);background:var(--pa)}
:is(.nh-f,.nh-t) a:hover{background:var(--nd-t2)}:is(.nh-f,.nh-t) a:hover img{transform:scale(1.07)}.nd-home :is(a,button):focus-visible{outline:3px solid var(--pa);outline-offset:3px}
.nh-t{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:12px}.nh-t a{display:flex;flex-direction:column;justify-content:space-between;gap:12px;min-height:200px;padding:18px 20px;border-radius:16px;background:var(--nd-t);overflow:hidden;transition:background-color .2s}.nh-t b{font:600 17px/1.3 var(--f-read)}.nh-t img{align-self:flex-end;height:118px;width:auto;transition:transform .45s var(--nd-e)}.nh-t .big{grid-column:span 2;flex-direction:row;align-items:center;min-height:210px;padding:20px 26px}.nh-t .big span{display:grid;gap:6px}.nh-t .big b{font-size:22px}.nh-t .big img{align-self:center;height:178px}
.nh-w{display:grid;grid-template-columns:1fr auto 1fr;gap:30px;align-items:center;margin:12px 0 0;padding:18px 26px;border-radius:16px;background:var(--nd-t)}.nh-w>*{display:grid;gap:2px}.nh-w b{font:600 18px/1.3 var(--f-read)}#main#main#main .nh-w ol{display:flex;gap:16px;margin:0;padding:0;list-style:none}#main#main#main .nh-w li{display:grid;justify-items:center;gap:6px;margin:0;padding:0;font:400 14px/1.2 var(--f-read);color:var(--ink2)}.nh-w li:before{display:none!important}.nh-w li i{width:30px;height:30px;border-radius:50%;background:var(--nd-t2);display:grid;place-items:center}#main#main#main .nh-w li.now{color:var(--ink);font-weight:600}.nh-w li.now i{box-shadow:0 0 0 2px var(--pa)}.nh-w li.on i{background:var(--pa)}.nh-w li.on i:after{content:"";width:11px;height:6px;border:solid var(--nd-on);border-width:0 0 2.5px 2.5px;transform:translateY(-2px) rotate(-45deg)}.nh-w>a{justify-items:end;text-align:right;border-radius:8px}
html.nd #main#main#main:has(>.nd-home)>.ob-home{margin:12px 0 0!important;border:0!important;border-radius:16px!important;background:var(--nd-t)!important;box-shadow:none!important;padding:18px 26px!important}html.nd #main#main#main:has(>.nd-home)>.ob-home .ob-hh{align-items:center;margin:0 0 14px}html.nd #main#main#main:has(>.nd-home)>.ob-home h2{margin:0;font-size:18px!important}html.nd #main#main#main:has(>.nd-home)>.ob-home :is(.ob-hh small,.ob-hic,.pl-s,.pl-c p,.ob-rt){display:none!important}html.nd #main#main#main:has(>.nd-home)>.ob-home .pl-grid{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:12px;margin:0}html.nd #main#main#main:has(>.nd-home)>.ob-home .pl-c{display:flex!important;flex-direction:row!important;align-items:center!important;justify-content:flex-start;text-align:left;min-height:52px;margin:0;padding:10px 16px;border:0!important;border-radius:12px;background:var(--nd-t2)!important;box-shadow:none;transform:none;transition:filter .2s}html.nd #main#main#main:has(>.nd-home)>.ob-home .pl-c b{margin:0;font:600 16px/1.3 var(--f-read)}html.nd #main#main#main:has(>.nd-home)>.ob-home .pl-c:hover{filter:brightness(1.08)}html.nd #main#main#main:has(>.nd-home)>.ob-home :is(.chip,.btn){min-height:42px;border:0!important;border-radius:12px;background:var(--nd-t2)!important;color:var(--ink)!important;box-shadow:none}html.nd #main#main#main:has(>.nd-home)>.psl2{margin:22px 0 10px}html.nd[data-rt=home] .chb-fb{border:0!important;border-radius:16px!important;background:var(--nd-t)!important;box-shadow:none!important}html.nd[data-rt=home] .chb-fb :is(a,button){border-radius:12px!important;gap:8px}
@media(max-width:1239px){.nh-l{padding-left:30px;gap:20px}.nh-c{grid-template-columns:60px minmax(0,1fr)}.nh-c .nd-lp{width:60px;height:60px}.nh-go{grid-column:1/-1;justify-content:center}.nh-f a{grid-template-columns:56px minmax(0,1fr);padding:12px;gap:10px}.nh-f img{width:56px;height:56px}.nh-f b{font-size:16px}.nh-t .big{padding:18px 20px}.nh-t .big img{height:130px}.nh-t .big b{font-size:19px}}
html.look-calm .nh-sc *{animation:none!important}
/* бөлімдер */
#main#main#main .cs-grid.nd-sub{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));grid-auto-rows:clamp(218px,calc((100vh - 176px)/2),300px);gap:14px;margin:0 0 34px}
#main#main#main .nd-sub .cs-c.cs-c{position:relative;display:flex;flex-direction:column;align-items:flex-start;gap:0;min-height:0;padding:16px 18px 12px;border:0!important;border-radius:16px;background:var(--nd-t);color:var(--ink);box-shadow:none;transform:none;overflow:hidden;transition:background-color .25s;animation:nd-up .5s calc(var(--i)*35ms) var(--nd-e) backwards}
#main#main#main .nd-sub .cs-c.cs-c:hover{background:var(--nd-t2)}#main#main#main .nd-sub .cs-c.cs-c:after{display:none}
#main#main#main .nd-sub .nd-pic{flex:none;height:calc(100% - 78px);filter:none!important;opacity:1!important;width:100%;max-width:none;object-fit:contain;margin:0 0 10px;border-radius:0;transition:transform .5s var(--nd-e)}#main#main#main .nd-sub .cs-c:is(:hover,:focus-visible) .nd-pic{transform:scale(1.06)}
#main#main#main .nd-sub :is(.cs-i,.cs-go,em.soon,.cs-c>p){display:none}#main#main#main .nd-sub .cs-c>b{margin:0;font-size:19px;line-height:1.25;color:var(--ink)}#main#main#main .nd-sub .cs-c>.cs-m{margin:3px 0 0;padding:0;border:0;display:block}#main#main#main .nd-sub .cs-mm em{font:400 15px/1.3 var(--f-read);color:var(--ink2);background:none;padding:0;border:0;margin-right:12px}
/* лекциялар */
.nd-lec{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1.05fr);gap:40px;align-items:start}.nd-pv{position:sticky;top:20px}.nd-im{position:relative;aspect-ratio:1280/715;border-radius:16px;overflow:hidden;background:var(--nd-t)}.nd-im img{position:absolute;inset:0;width:100%;height:100%;max-width:none;object-fit:cover}.nd-pd{display:flex;align-items:center;gap:18px;margin-top:16px}.nd-pd p{flex:1;margin:0;color:var(--ink2);font-size:17px}
.nd-ls{position:relative}:is(.nd-ls,.nd-toc) .nd-mk{background:var(--nd-t2);border-radius:12px}#main#main#main .nd-ls button{position:relative;z-index:1;width:100%;display:grid;grid-template-columns:44px 1fr;align-items:center;min-height:46px;padding:7px 14px 7px 4px;border:0;background:none;color:var(--ink2);font:400 17px/1.3 var(--f-read);text-align:left;cursor:pointer;transition:color .2s}#main#main#main .nd-ls button b{color:var(--pa);text-align:center;font-variant-numeric:tabular-nums}#main#main#main .nd-ls button:is(:hover,.on){color:var(--ink)}#main#main#main .nd-ls button.on{font-weight:600}.nd-ls h3{margin:0;padding:18px 0 6px 14px;font-size:16px}.nd-more{margin:34px 0 20px}.lc-top{margin:0!important;padding:0!important;border:0!important;background:none!important}
/* бөлім беті */
#main#main#main>.nd-hp{position:absolute;right:28px;top:10px;width:96px;height:96px;max-width:none;object-fit:contain;opacity:1!important;filter:none!important;margin:0;animation:nd-up .5s var(--nd-e);pointer-events:none}html.nd #main#main#main:has(>.nd-sec) .gl-prog{max-width:520px;margin:4px 0 18px}html.nd #main#main#main:has(>.nd-sec) .mh{max-width:calc(100% - 180px)}
.nd-sec{margin:0 0 34px}.nd-gr{margin:0 0 22px}#main#main#main>.nd-hp~.nd-sec .nd-lp{opacity:1!important;filter:none!important}
#main#main#main .nd-sec .gl-list{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));grid-auto-rows:1fr;gap:12px;margin:0;padding:0;border:0;background:none}#main#main#main .nd-sec .gl-list li{display:flex;margin:0;padding:0;border:0;background:none;min-width:0}
#main#main#main .nd-sec .gl-li.gl-li{position:relative;display:grid;grid-template-columns:88px minmax(0,1fr);column-gap:16px;align-items:center;width:100%;height:auto;min-height:120px;padding:14px 44px 14px 14px;margin:0;border:0!important;border-radius:16px;background:var(--nd-t)!important;box-shadow:none!important;color:var(--ink);transform:none!important;transition:background-color .2s;animation:nd-up .45s calc(var(--i)*30ms) var(--nd-e) backwards}#main#main#main .nd-sec .gl-li.gl-li:hover{background:var(--nd-t2)!important}#main#main#main .nd-sec .gl-li.gl-li:after{display:none}
#main#main#main .nd-sec .nd-lp{display:block;width:88px;height:88px;max-width:none;object-fit:contain;margin:0;border-radius:0;transition:transform .45s var(--nd-e)}#main#main#main .nd-sec .gl-li:is(:hover,:focus-visible) .nd-lp{transform:scale(1.08) rotate(-3deg)}
#main#main#main .nd-sec .gl-tx{min-width:0;display:block}#main#main#main .nd-sec .gl-li b{display:block;font:600 17px/1.3 var(--f-read)!important;color:var(--ink);text-wrap:balance}#main#main#main .nd-sec .gl-li small{display:none!important}
#main#main#main .nd-sec .gl-li .gl-n{position:absolute;right:14px;top:12px;width:auto;min-width:0;height:auto;margin:0;border:0!important;background:none!important;color:var(--ink2)!important;font:600 15px/1.3 var(--f-read);display:block}#main#main#main .nd-sec .gl-li.done .gl-n{display:grid;place-items:center;width:24px;height:24px;border-radius:50%;background:var(--ok)!important;color:var(--nd-on)!important;font-size:14px}
#main#main#main .nd-sec .part-h{margin:0 0 10px;padding:0;border:0}#main#main#main .nd-sec .part-h h2{margin:0;font-size:19px!important;color:var(--ink)}
@media(max-width:1239px){#main#main#main .nd-sec .gl-list{grid-template-columns:repeat(2,minmax(0,1fr))}}
/* сабақ: сол жақта мазмұны, негізгі бағанда мәтін */
html.nd-les #main#main#main{display:grid;grid-template-columns:220px minmax(0,780px);column-gap:44px;align-content:start}html.nd-les #main#main#main>*{grid-column:2;min-width:0}html.nd-les #main#main#main>.mh{grid-column:1/-1;grid-row:1}html.nd-les #main#main#main>.lc-sw{grid-column:1/-1;grid-row:2;justify-self:start}
html.nd-les #main#main#main>.nd-toc{grid-column:1;grid-row:2/span 300;position:sticky;top:20px;align-self:start;max-height:calc(100vh - 40px);overflow:auto;margin:0}html.nd-les #main#main#main>.nd-toc.nd-r3{grid-row:3/span 300}html.nd-les #main#main#main>.nd-toc[hidden]{display:none}
#main#main#main .nd-toc button{position:relative;z-index:1;display:block;width:100%;min-height:42px;padding:9px 14px;border:0;border-radius:12px;background:none;color:var(--ink2);font:400 16px/1.35 var(--f-read);text-align:left;cursor:pointer;transition:color .2s}#main#main#main .nd-toc button:is(:hover,.on){color:var(--ink)}#main#main#main .nd-toc button.on{font-weight:600}
html.nd-les #main#main#main :is(.tw-hint){display:none}html.nd-les #main#main#main>:is(.backbar,.bk-run,.lx-nav,.n23-goal,.gl-links,.gl-key){display:none!important}html.nd-les #main#main#main .mh :is(.crumb,.gl-key,.lead,[class^=n24-]){display:none!important}
html.nd-les #lx-qz :has(>.opt){display:grid!important;grid-template-columns:1fr 1fr;gap:10px}html.nd-les #lx-qz :has(>.opt)>:not(.opt){grid-column:1/-1}html.nd-les #lx-qz .opt{margin:0;align-items:center}
html.nd-les #main#main#main .mh{display:grid!important;grid-template-columns:48px minmax(0,1fr) 88px;column-gap:16px;align-items:center;margin:0 0 20px;padding:0;border:0;max-width:none}html.nd-les #main#main#main .mh h1{grid-column:2;margin:0;line-height:1.2}html.nd-les #main#main#main .mh>:not(.nd-bk,h1,.nd-lp){grid-column:1/-1}html.nd-les #main#main#main .mh>.nd-lp{grid-column:3;grid-row:1;width:88px;height:88px;max-width:none;object-fit:contain;margin:-10px 0;opacity:1!important;filter:none!important;animation:nd-up .5s var(--nd-e)}
.nd-bk{display:grid;place-items:center;width:48px;height:48px;border-radius:12px;background:var(--nd-t);color:var(--ink)}.nd-bk:hover{background:var(--nd-t2)}
html.nd-les #main#main#main .acc-on{max-width:none;margin:0;padding:0;border:0;background:none}html.nd-les #main#main#main .acc{max-width:none;margin:0 0 20px;padding:0;border:0;background:none;box-shadow:none;scroll-margin-top:20px;min-height:calc(100vh - 210px)}html.nd-les #main#main#main .nd-off.nd-off.nd-off{display:none!important}html.nd-les #main#main#main .nd-r{animation:nd-r .45s var(--nd-e)}html.nd-les #main#main#main .nd-l{animation:nd-l .45s var(--nd-e)}@keyframes nd-r{from{opacity:0;transform:translateX(44px)}}@keyframes nd-l{from{opacity:0;transform:translateX(-44px)}}html.nd-les #main#main#main:has(>.nd-r3) :is(.acc,.acc-on>.hin){min-height:calc(100vh - 272px)}.nd-ft{display:flex;gap:14px;margin:0 0 30px}.nd-ft[hidden],.nd-ft>[hidden]{display:none!important}.nd-ft .nd-nx{margin-left:auto;min-width:0;background:var(--pa);color:var(--nd-on)}.nd-ft .nd-b:hover{background:var(--nd-t2)}.nd-ft .nd-nx:hover{background:var(--pa);filter:brightness(1.1)}.nd-ft .nd-b:active{transform:scale(.97)}html.nd-les #main#main#main :is(.acc-qz,.n23-self){max-width:none;margin:0 0 20px;border:0;border-radius:16px;background:var(--nd-t);padding:22px 24px;scroll-margin-top:20px}html.nd-les :is(.chb-fb,.acc-tests){display:none!important}html.nd-les #main#main#main #lx-qz{order:-1}html.nd-les #main#main#main .acc-on>.hin{margin:0 0 20px;min-height:calc(100vh - 210px);scroll-margin-top:20px}html.nd-les #main#main#main .acc-on>.hin>:first-child{margin-top:0}
html.nd-les #main#main#main :is(.nd-hd,.acc-hd){margin:0;font-size:27px;line-height:1.25;text-wrap:balance;border:0;padding:0}html.nd-les #main#main#main :is(.acc-b,.acc-t){max-width:none;padding:0;margin:0}
/* бір баған: мәтін → көрнекілік → қосымша */
.nd-g{display:flex;flex-direction:column;gap:14px}.nd-t{display:contents}.nd-v{order:1;min-width:0;margin:6px 0}.nd-t>details{order:2}.nd-p[hidden]{display:none!important}.nd-p.nd-in{animation:nd-up .4s var(--nd-e)}
#main#main#main .nd-p>*{margin-top:0;margin-bottom:0;max-width:none}#main#main#main .nd-p>:is(h3,h4){margin-bottom:10px}#main#main#main .nd-p :is(.scn,.tw,.viz){border-radius:16px}#main#main#main .nd-p :is(.viz,.scn){border:0;margin:0;padding:0;max-width:none;background:var(--nd-t)}#main#main#main .nd-p>.viz:has(>.scn){background:none}#main#main#main .nd-p :is(.scn-h,.scn-w,.scn-b){border:0}#main#main#main .nd-p .tw{border:0;background:var(--nd-t)}#main#main#main .nd-p>:is(.tool,.acd-ex,.acd-pr){border:0;border-radius:16px;background:var(--nd-t);padding:20px 22px}
.nd-ph{position:relative;margin:0;border-radius:16px;overflow:hidden}.nd-ph img{display:block;width:100%;height:auto;aspect-ratio:2/1;object-fit:cover;max-width:none}.nd-ph figcaption{position:absolute;right:10px;bottom:10px;padding:3px 9px;border-radius:6px;background:#000a;color:#fff;font-size:12.5px}.nd-ph a{color:inherit}.nd-ph:has(.nd-ch){background:var(--nd-t)}.nd-ch{display:block;width:100%;height:400px;padding:30px 40px 46px;box-sizing:border-box}.nd-ch path{fill:none;stroke:var(--ink);stroke-width:5;stroke-linecap:round;stroke-linejoin:round}.nd-ch .rg{fill:color-mix(in srgb,var(--pa) 30%,transparent);stroke:var(--pa);stroke-dasharray:340;animation:nd-dr 1s calc(var(--i)*.2s) var(--nd-e) backwards}.nd-ch .p2 path{stroke:#D99A1E}.nd-ch text{font:600 19px var(--f-read);fill:var(--ink)}@keyframes nd-dr{from{stroke-dashoffset:340}}
.nd-eq{display:grid;align-content:center;gap:16px;padding:26px 28px;border-radius:16px;background:var(--nd-t)}#main#main#main .nd-eq .eq{border:0;background:none;margin:0;padding:0;font-size:22px;line-height:1.5}
html.nd-les #main#main#main .nd-t>:is(p,ul,ol){font-size:18px;line-height:1.65;margin:0;max-width:none}html.nd-les #main#main#main .nd-t>.rd-def{border:0!important;background:none!important;padding:0!important;box-shadow:none!important}html.nd-les #main#main#main .nd-t>.eq{border:0;border-radius:12px;background:var(--nd-t);margin:0}
#main#main#main .nd-t>details{margin:0;padding:0;border:0;border-radius:12px;background:var(--nd-t)}#main#main#main .nd-t>details+details{margin-top:-6px}#main#main#main .nd-t>details>summary{min-height:46px;display:flex;align-items:center;padding:8px 16px;font:600 16px/1.3 var(--f-read);cursor:pointer;color:var(--ink);list-style:none;border:0;background:none}#main#main#main .nd-t>details>summary::-webkit-details-marker{display:none}#main#main#main .nd-t>details>summary:before{display:none}#main#main#main .nd-t>details>summary:after{content:"";margin-left:auto;width:9px;height:9px;border:solid currentColor;border-width:0 2px 2px 0;transform:rotate(45deg);transition:transform .25s;flex:none}#main#main#main .nd-t>details[open]>summary:after{transform:rotate(-135deg)}#main#main#main .nd-d>div{padding:2px 16px 16px;font-size:17px;line-height:1.6}#main#main#main .nd-d>div>*{margin:0 0 10px;border:0;padding:0;background:none}#main#main#main .nd-d>div>.eq{padding:8px 0}
html.nd-les #main#main#main>.gl-pager{display:flex!important;justify-content:space-between;gap:14px;margin:10px 0 30px;padding:0;border:0}html.nd-les #main#main#main>.gl-pager a{max-width:48%;min-height:48px;border:0;border-radius:12px;padding:10px 20px;font:600 16px/1.3 var(--f-read);white-space:normal;background:var(--nd-t);color:var(--ink);box-shadow:none}html.nd-les #main#main#main>.gl-pager a.pri{margin-left:auto;background:var(--pa);color:var(--nd-on)}
html.nd-les #main#main#main :is(.acc-qz,.n23-self)>p{margin-bottom:14px}
html.nd-les #main#main#main>.tp-strip{border:0!important;border-radius:16px;background:var(--nd-t)!important;margin:0 0 20px}
@media(max-width:1199px){html.nd-les #main#main#main{grid-template-columns:184px minmax(0,780px);column-gap:30px}#main#main#main .nd-toc button{font-size:15px;padding:8px 12px}}
@media(prefers-reduced-motion:reduce){.nd *{animation-duration:.01s!important;animation-delay:0s!important}.nd-mk{transition:none!important}}
` + "}"; document.head.appendChild(st);
})();
/* ND-END */