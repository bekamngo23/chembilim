/* ND-BEGIN */
/* chembilim · V324: жаңа дизайн, тек компьютерге (ені 1000 px-тен бастап). Телефон беттері өзгермейді.
   1) бөлімдер — суретті тор; 2) лекциялар — тізім мен үлкен мұқаба; 3) сабақ — қадамдар: сол жақта көрнекілік, оң жақта қысқа мәтін;
   4) қойындыларда жылжымалы белгі; 5) дыбыс (сайттың ортақ баптауы P.snd). */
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
    var g = $(".cs-grid:not(.nd-mos)", M); if (!g || !$('a[href="#gen"]', g)) return; g.classList.add("nd-mos");
    each(g.children, function (a, i) { var k = (a.getAttribute("href") || "").slice(1), m = el("img", "nd-pic"); m.src = "img/nd_" + k + ".webp"; m.alt = ""; m.decoding = "async"; a.insertBefore(m, a.firstChild); a.style.setProperty("--i", i); });
  }

  /* ---------- 2. лекциялар ---------- */
  var lcur = "";
  function lect(M) {
    var ol = $("ol.lc-cards", M); if (!ol || $(".nd-lec", M)) return; var A = [].slice.call(M.querySelectorAll(".lc-card")); if (A.length < 3) return;
    var W = el("div", "nd-lec", '<div class="nd-pv"><div class="nd-im"></div><div class="nd-pd"><p></p><a class="nd-go">Бастау ' + IN + '</a></div></div><div class="nd-ls"><i class="nd-mk" aria-hidden="true"></i></div>'), ls = $(".nd-ls", W), im = $(".nd-im", W), go = $(".nd-go", W), cur = -1, R = [], x = 0;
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
    var i0 = 0; R.forEach(function (r, i) { if (r.id === lcur) i0 = i; }); sel(i0, 1);
    var T = $(".lc-top", M); if (T && T.nextElementSibling) {
      var box = el("div", "nd-wk"), b = el("button", "nd-more", "Апталық курс: 15 апта"); b.type = "button"; b.setAttribute("aria-expanded", "false"); while (T.nextElementSibling) box.appendChild(T.nextElementSibling); box.hidden = true;
      b.onclick = function () { box.hidden = !box.hidden; b.setAttribute("aria-expanded", !box.hidden); if (!box.hidden) { dispatchEvent(new Event("resize")); b.scrollIntoView({ behavior: calm() ? "auto" : "smooth", block: "start" }); } }; T.parentNode.appendChild(b); T.parentNode.appendChild(box);
    }
  }

  /* ---------- бөлім беті: сол жақта сала суреті, оң жақта сабақтар ---------- */
  function sect(M) {
    var L = M.querySelectorAll(":scope>.gl-list"), k = location.hash.slice(1); if (!L.length || !/^(gen|ac|org|inorg|phys|bio|tech|eco)$/.test(k)) return;
    var W = el("div", "nd-lec nd-sec", '<div class="nd-pv"><div class="nd-im"><img src="img/nd_' + k + '.webp" alt=""><small class="nd-ai">Сурет: ЖИ</small><div class="nd-cap"><b></b><p></p></div></div></div><div class="nd-ls"><i class="nd-mk" aria-hidden="true"></i></div>'), ls = $(".nd-ls", W), cb = $(".nd-cap b", W), cp = $(".nd-cap p", W), pg = $(":scope>.gl-prog", M);
    M.insertBefore(W, pg || L[0]); if (pg) $(".nd-pv", W).appendChild(pg);
    while (W.nextElementSibling && W.nextElementSibling.matches(".part-h,.gl-list")) ls.appendChild(W.nextElementSibling);
    var A = ls.querySelectorAll(".gl-li"); function pos(a) { var m = $(":scope>.nd-mk", ls), y = a.getBoundingClientRect().top - ls.getBoundingClientRect().top; m.style.setProperty("--w", ls.offsetWidth + "px"); m.style.setProperty("--h", a.offsetHeight + "px"); m.style.transform = "translate(0," + y + "px)"; } W.pos = function () { var a = $(".gl-li.on", ls); if (a) pos(a); };
    function on(a) { if (a.classList.contains("on")) return; each(A, function (x) { x.classList.toggle("on", x === a); }); pos(a); cb.textContent = $("b", a).textContent; var s = $("small", a); cp.textContent = s ? s.textContent.replace(/ · ойын$/, "").replace(/ · /g, ", ") : ""; if (!calm() && cb.animate) [cb, cp].forEach(function (q) { q.animate([{ opacity: 0, transform: "translateY(12px)" }, { opacity: 1, transform: "none" }], { duration: 320, easing: "ease-out" }); }); }
    each(A, function (a) { a.addEventListener("mouseenter", function () { on(a); }); a.addEventListener("focus", function () { on(a); }); }); if (A[0]) { on(A[0]); setTimeout(W.pos, 60); }
  }

  /* ---------- 3. сабақ ---------- */
  var CHOL = '<svg class="nd-ch" viewBox="105.93336486816406 115.93199920654297 620.8666381835938 332.0679931640625" aria-label="Холестеролдың құрылымдық формуласы"><g class="p1"><path class="rg" style="--i:0" d="M250.0 298.0L295.0 324.0L295.0 376.0L250.0 402.0L205.0 376.0L205.0 324.0Z"></path><text class="c" x="250" y="356" text-anchor="middle">A</text><path class="rg" style="--i:1" d="M340.1 298.0L385.1 324.0L385.1 376.0L340.1 402.0L295.0 376.0L295.0 324.0Z"></path><text class="c" x="340.0666419935815" y="356" text-anchor="middle">B</text><path class="rg" style="--i:2" d="M385.1 220.0L430.1 246.0L430.1 298.0L385.1 324.0L340.1 298.0L340.1 246.0Z"></path><text class="c" x="385.09996299037243" y="278" text-anchor="middle">C</text><path class="rg" style="--i:3" d="M430.1 246.0L430.1 298.0L479.6 314.1L510.2 272.0L479.6 229.9Z"></path><text class="c" x="465.91968398716324" y="278" text-anchor="middle">D</text><path d="M305.3 372.7L337.8 391.4M295.0333209967908,324l0 -52M430.1332839871632,246l0 -52"></path></g><g class="p0"><path d="M205.0 376.0L159.9 402.0"></path><circle cx="147.93335800641836" cy="410" r="28" fill="#FF7A59" stroke="none"></circle><text class="h" x="147.93335800641836" y="417" text-anchor="middle" style="fill:#2A0D05">HO</text></g><g class="p2"><path d="M479.6 229.9L487.6 177.9L532.6 203.9L577.7 177.9L622.7 203.9L667.7 177.9L712.8 203.9M667.7185679743266,177.932L667.7185679743266,125.93199999999999M487.5852839871632,177.932L442.55196299037243,151.932"></path></g></svg>';
  var PIC = { b_lip: [["fat", "Сурет: ЖИ"], ["soap", "Сурет: ЖИ"], ["lipo", 'Фосфатидилхолин липосомалары. Фото: <a href="https://commons.wikimedia.org/wiki/File:Phosphatidylcholine_liposomes_at_phase-contrast_microscopy.jpg" target="_blank" rel="noopener">ArkhipovSergey, CC BY-SA 4.0</a>'], [null, 'Холестерол: төрт сақина, OH тобы, көмірсутек құйрығы', CHOL]] };
  var VIS = ".viz,.tool,.tw-wrap,.tw,.acd-ex,.acd-pr,.acd-flow,.nf11-h,.nd-ph", EXT = ".note,.lx-box,.hin,.ex,.eco-src,.sbs-link", MAX = 75;
  function wc(e) { return (e.textContent.match(/\S+/g) || []).length; }
  function name(e) { if (e.matches(".nd-ph")) return $(".nd-ch", e) ? "Құрылымы" : "Сурет"; if (e.matches(".tw-wrap,.tw")) return "Кесте"; if (e.matches(".acd-ex")) return "Есеп"; if (e.matches(".acd-pr")) return "Жаттығу"; if (e.matches(".tool")) return "Тапсырма"; if (e.matches(".eq")) return "Теңдеу"; return "Көрініс"; }
  function fold(t, L) { var d = el("details", "nd-d"), s = el("summary", "", t); d.appendChild(s); var b = el("div"); L.forEach(function (x) { b.appendChild(x); }); d.appendChild(b); d.addEventListener("toggle", function () { if (d.open) dispatchEvent(new Event("resize")); }); return d; }
  function lab(e) { if (e.matches(".hin")) return "Тарихтан"; if (e.matches(".eco-src")) return "Дереккөз"; if (e.matches(".err")) return "Жиі кездесетін қате"; if (e.matches(".life")) return "Өмірде"; if (e.matches(".sbs-link")) return "Байланысты бет"; var b = $("b,strong,summary", e), t = b && b.textContent.replace(/[:.\s]+$/, "").trim(); return t && t.length < 46 ? t : "Есте сақтаңыз"; }
  function split(t, pic, hd, ld) {
    var K = [].filter.call(t.children, function (c) { return !c.classList.contains("nd-g"); }); if (!K.length) return;
    var g = $(":scope>.nd-g", t); if (g) { /* кеш келген бөлік */ var o = $(".nd-t", g); K.forEach(function (e) { if (e.matches(VIS)) addV(g, e); else o.appendChild(e.matches(EXT) && !e.matches("details") ? fold(lab(e), [e]) : e); }); return; }
    g = el("div", "nd-g"); var tx = el("div", "nd-t"), v = [], ex = [], rest = [], n = 0, held = [], base = 0; if (hd) { tx.appendChild(el("h2", "nd-hd", hd)); base++; } if (ld) { tx.appendChild(el("p", "nd-ld", ld)); base++; n = wc(tx.lastChild); }
    if (!pic && ld && k0(K)) pic = [k0.s, "Сурет: ЖИ"];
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
  function k0(K) { var q = location.hash.slice(1).split("/")[0]; k0.s = { acbook: "ac", acprep: "ac" }[q] || q; return !K.some(function (e) { return e.matches(VIS + ",.eq"); }) && /^(gen|ac|org|inorg|phys|bio|tech|eco)$/.test(k0.s); }
  function addV(g, e) {
    e = [].concat(e); var v = $(":scope>.nd-v", g); if (!v) { v = el("div", "nd-v"); g.insertBefore(v, g.firstChild); g.classList.add("nd-2"); }
    var p = el("div", "nd-p"); e.forEach(function (x) { p.appendChild(x); }); p.nm = name(e[e.length - 1]); v.appendChild(p); var Q = [].slice.call(v.querySelectorAll(":scope>.nd-p")); if (Q.length < 2) return;
    var s = $(":scope>.nd-seg", v); if (s) s.remove(); s = el("div", "nd-seg"); s.setAttribute("role", "group"); s.setAttribute("aria-label", "Көрініс"); var ct = {}, no = {}; Q.forEach(function (x) { ct[x.nm] = (ct[x.nm] || 0) + 1; });
    Q.forEach(function (x, i) {
      no[x.nm] = (no[x.nm] || 0) + 1; var b = el("button", i ? "" : "on", x.nm + (ct[x.nm] > 1 ? " " + no[x.nm] : "")); b.type = "button"; b.setAttribute("data-b", "next"); b.setAttribute("aria-pressed", !i); x.hidden = !!i;
      b.onclick = function () { if (b.classList.contains("on")) return; each(s.querySelectorAll("button"), function (y) { y.classList.toggle("on", y === b); y.setAttribute("aria-pressed", y === b); }); Q.forEach(function (y) { y.hidden = y !== x; }); x.classList.remove("nd-in"); x.offsetWidth; x.classList.add("nd-in"); mark(s, "", b); play("slide"); dispatchEvent(new Event("resize")); }; s.appendChild(b);
    }); v.insertBefore(s, v.firstChild);
  }
  var key = "", cur = 0, goTo = null, late = null;
  function lesson(M) {
    var th = $(".acc-on", M); if (!th) { H.classList.remove("nd-les"); goTo = null; return; }
    var id = location.hash.slice(1), pics = PIC[id.split("/")[1]] || [];
    each(th.querySelectorAll(":scope>.acc"), function (a, i) { each(a.querySelectorAll(".acc-b"), function (b) { b.hidden = false; }); each(a.querySelectorAll(".acc-v"), function (v) { var t = $(".acc-t", v.parentNode), b = $(".acc-vb", v) || v; while (b.firstElementChild) t.appendChild(b.firstElementChild); v.remove(); }); var L = a.querySelectorAll(".acc-t"); var hd = $(".acc-hd", a), ld = $(".mh .lead", M); each(L, function (t, j) { split(t, j ? null : pics[i], j || !hd ? "" : hd.innerHTML, i || j || !ld ? "" : ld.innerHTML); }); if (hd && $(".nd-hd", a)) hd.classList.add("nd-x"); });
    if ($(".nd-st", M)) { if (late) late(); return; } H.classList.add("nd-les");
    if (key !== id) { key = id; cur = 0; } try { cur = +sessionStorage.getItem("nd:" + id) || 0; } catch (e) {}
    var S = [].filter.call(th.querySelectorAll(":scope>.acc"), function (a) { return $(".acc-t", a) && $(".acc-t", a).children.length; }).map(function (a) { return { e: [a], n: ($(".acc-hd,.acc-h", a) || a).textContent.replace(/^[^\p{L}\d«(]+/u, "").trim() }; });
    var qz = $("#lx-qz", M), sf = $(".n23-self", M); if (qz || sf) { if (qz) qz.classList.add("acc-shown"); S.push({ e: [qz, sf, $(".tp-strip", M)].filter(Boolean), n: "Тест" }); }
    if (S.length < 2) { H.classList.remove("nd-les"); return; }
    var h = $(".mh", M), sec = id.split("/")[0], bk = el("a", "nd-bk", IB); bk.href = "#" + ({ acbook: "ac", acprep: "ac" }[sec] || sec); bk.setAttribute("aria-label", "Бөлімге қайту"); h.insertBefore(bk, h.firstChild);
    var st = el("nav", "nd-st"); st.setAttribute("aria-label", "Сабақ қадамдары"); S.forEach(function (s, i) { var b = el("button", "", "<i>" + (i + 1) + "</i><span>" + s.n.replace(/</g, "&lt;") + "</span>"); b.type = "button"; b.title = s.n; b.setAttribute("data-b", "next"); b.onclick = function () { if (i !== cur) show(i); }; st.appendChild(b); });
    var an = $(".lc-sw", M) || h; an.parentNode.insertBefore(st, an.nextSibling);
    var ft = el("div", "nd-ft", '<button type="button" class="nd-b" data-b="prev">' + IB + 'Алдыңғы</button><span></span><button type="button" class="nd-b pri" data-b="next"></button>'), le = sf || qz || S[S.length - 1].e[0]; (le.parentNode === th ? th : le).insertAdjacentElement("afterend", ft);
    var pr = ft.children[0], nx = ft.children[2], np = $(".gl-pager a:last-child", M); pr.onclick = function () { show(cur - 1); };
    nx.onclick = function () { if (cur < S.length - 1) show(cur + 1); else if (np && np.href) { play("drop"); location.hash = np.getAttribute("href"); } };
    function show(i, q) {
      var back = i < cur; cur = Math.max(0, Math.min(S.length - 1, i)); if (cur === i) try { sessionStorage.setItem("nd:" + id, cur); } catch (e) {}
      S.forEach(function (s, j) { var on = j === cur; s.e.forEach(function (e) { e.classList.toggle("nd-cur", on); e.classList.remove("nd-r", "nd-l"); if (on && !q) { e.offsetWidth; e.classList.add(back ? "nd-l" : "nd-r"); } }); var b = st.children[j]; b.classList.toggle("on", on); b.classList.toggle("dn", j < cur); if (on) b.setAttribute("aria-current", "step"); else b.removeAttribute("aria-current"); });
      M.classList.toggle("nd-first", !cur); pr.disabled = !cur; var end = cur === S.length - 1; H.classList.toggle("nd-end", end); nx.innerHTML = (end ? "Келесі сабақ " : "Келесі ") + IN; nx.style.visibility = end && !(np && /→|Келесі/.test(np.textContent)) ? "hidden" : "";
      each(M.querySelectorAll(".nd-cur .nd-v>.nd-seg"), function (s) { mark(s, ""); }); if (!q) { play("slide"); scrollTo(0, 0); } dispatchEvent(new Event("resize"));
    }
    st.classList.toggle('nd-num', S.length > 5 || [].some.call(st.querySelectorAll('span'), function (x) { return x.scrollWidth > x.clientWidth + 1; })); late = function () { var t = S[S.length - 1]; if (t.n !== "Тест") return; each(M.querySelectorAll("#lx-qz,.n23-self,.tp-strip"), function (e) { if (t.e.indexOf(e) < 0) { t.e.push(e); e.classList.toggle("nd-cur", cur === S.length - 1); if (e.nextElementSibling !== ft && e.matches(".n23-self")) ft.parentNode.insertBefore(ft, e.nextSibling); } }); };
    goTo = function (e) { S.forEach(function (s, j) { if (j !== cur && s.e.some(function (x) { return x.contains(e); })) show(j, 1); }); }; show(cur, 1);
  }
  /* жасырын қадамдағы элементке өту (іздеу, сілтеме) */
  var si = Element.prototype.scrollIntoView; Element.prototype.scrollIntoView = function () { if (goTo && MQ.matches && this.closest && this.closest("#main")) goTo(this); return si.apply(this, arguments); };

  /* ---------- іске қосу ---------- */
  var busy = 0, M0;
  function run() { if (busy || !MQ.matches) return; var M = document.getElementById("main"); if (!M) return; busy = 1; try { if (window.chbAcc && $(".prose:not([data-acc])", M)) chbAcc(); chem(M); lect(M); sect(M); lesson(M); tabs(M); } catch (e) { console.error(e); } if (ob) ob.takeRecords(); busy = 0; }
  var ob = new MutationObserver(run);
  function boot() { H.classList.toggle("nd", MQ.matches); var M = document.getElementById("main"); if (M && M !== M0) { M0 = M; ob.disconnect(); ob.observe(M, { childList: true, subtree: true }); } run(); }
  boot(); document.addEventListener("DOMContentLoaded", boot); addEventListener("load", boot); addEventListener("hashchange", function () { setTimeout(boot, 0); });
  addEventListener("resize", function () { clearTimeout(boot.t); boot.t = setTimeout(function () { var M = document.getElementById("main"); if (M && MQ.matches) { tabs(M); var l = $(".nd-ls", M), w = $(".nd-sec", M); if (w) w.pos(); else if (l) mark(l, "", $("button.on", l)); each(M.querySelectorAll(".nd-cur .nd-v>.nd-seg"), function (s) { mark(s, ""); }); } }, 80); });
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
.nd-b,.nd-go,.nd-more{display:inline-flex;align-items:center;justify-content:center;gap:10px;min-height:48px;padding:0 22px;border:0;border-radius:12px;background:var(--nd-t);color:var(--ink);font:600 16px/1.2 var(--f-read);text-decoration:none;cursor:pointer;transition:transform .12s,background-color .2s,filter .2s}.nd-b:hover,.nd-more:hover{background:var(--nd-t2)}.nd-b:active,.nd-go:active{transform:scale(.97)}.nd-b:disabled{opacity:.35;cursor:default}
#main#main#main .nd-b.pri,#main#main#main a.nd-go{background:var(--pa);color:var(--nd-on)}#main#main#main :is(.nd-b.pri,a.nd-go):hover{filter:brightness(1.1)}:is(.nd-b,.nd-go,.nd-bk) svg{width:21px;height:21px;fill:none;stroke:currentColor;stroke-width:2;stroke-linecap:round;stroke-linejoin:round}
:is(.nd-b,.nd-go,.nd-more,.nd-bk,.nd-seg>*,.nd-ls button,.nd-st button):focus-visible{outline:3px solid var(--pa);outline-offset:3px}
@keyframes nd-up{from{opacity:0;transform:translateY(24px)}}@keyframes nd-r{from{opacity:0;transform:translateX(60px)}}@keyframes nd-l{from{opacity:0;transform:translateX(-60px)}}
/* бөлімдер */
html.nd:is([data-rt=chem],[data-rt=lec],[data-rt=ac],.nd-les) #main#main#main{max-width:1360px!important;width:100%;padding-top:16px;padding-bottom:0}
html.nd[data-rt=chem] #main#main#main>:is(.backbar,.mh .crumb),html.nd[data-rt=chem] #main#main#main .mh :is(.crumb,.lead),html.nd[data-rt=chem] #main#main#main>.backbar,html.nd[data-rt=lec] #main#main#main .mh :is(.crumb,.lead),html.nd[data-rt=ac] #main#main#main:has(.nd-lec) .mh :is(.crumb,.lead){display:none!important}
html.nd:is([data-rt=chem],[data-rt=lec],[data-rt=ac]) #main#main#main .mh{margin:0 0 14px!important;padding:0!important;border:0!important}html.nd[data-rt=chem] #main#main#main .mh{float:left!important;margin:0!important}html.nd[data-rt=chem] #main#main#main .nd-seg.nf-sec{float:right!important;margin:0 0 16px!important}
html.nd[data-rt=chem] #main#main#main .mh h1{margin:4px 0 0!important;font-size:32px!important}
#main#main#main .cs-grid.nd-mos{clear:both;display:grid;grid-template-columns:repeat(4,minmax(0,1fr));grid-auto-rows:clamp(200px,calc((100vh - 150px)/2),330px);gap:12px;margin:0 0 34px}
#main#main#main .nd-mos .cs-c.cs-c{position:relative;display:block;overflow:hidden;min-height:0;padding:0;border:0;border-radius:16px;background:#1b2530;color:#fff;box-shadow:none;transform:none;animation:nd-up .7s calc(var(--i)*50ms) var(--nd-e) backwards}
.nd-mos .nd-pic{position:absolute;inset:0;width:100%;height:100%;max-width:none;object-fit:cover;border-radius:0;transition:transform .9s var(--nd-e)}#main#main#main .nd-mos .cs-c.cs-c:after{content:"";display:block;position:absolute;inset:30% 0 0;width:auto;height:auto;background:linear-gradient(#0000,#000c);opacity:1}
#main#main#main .nd-mos :is(.cs-i,.cs-go,em.soon){display:none}#main#main#main .nd-mos .cs-c>:is(b,p,.cs-m){position:absolute;z-index:1;left:20px;right:16px;margin:0;color:#fff;transition:transform .45s var(--nd-e),opacity .3s}
#main#main#main .nd-mos .cs-c>b{bottom:42px;font-size:21px;line-height:1.2}#main#main#main .nd-mos .cs-c>.cs-m{bottom:16px;display:block;padding:0;border:0}#main#main#main .nd-mos .cs-mm em{font:400 15px/1.3 var(--f-read);color:#E2E8F0;background:none;padding:0;border:0;margin-right:12px}
#main#main#main .nd-mos .cs-c>p{bottom:16px;font-size:15px;line-height:1.35;opacity:0;transform:translateY(12px);display:-webkit-box;-webkit-line-clamp:3;-webkit-box-orient:vertical;overflow:hidden}
#main#main#main .nd-mos .cs-c:is(:hover,:focus-visible) .nd-pic{transform:scale(1.07)}#main#main#main .nd-mos .cs-c:is(:hover,:focus-visible)>b{transform:translateY(-46px)}#main#main#main .nd-mos .cs-c:is(:hover,:focus-visible)>p{opacity:1;transform:none}#main#main#main .nd-mos .cs-c:is(:hover,:focus-visible)>.cs-m{opacity:0}#main#main#main .nd-mos .cs-c:is(:hover,:focus-visible):after{background:linear-gradient(#0000,#000d 45%)}
/* лекциялар */
.nd-lec{display:grid;grid-template-columns:minmax(0,1.25fr) minmax(0,1fr);gap:34px;align-items:start}.nd-pv{position:sticky;top:20px}.nd-im{position:relative;aspect-ratio:1280/715;border-radius:16px;overflow:hidden;background:var(--nd-t)}.nd-im img{position:absolute;inset:0;width:100%;height:100%;max-width:none;object-fit:cover}.nd-pd{display:flex;align-items:center;gap:18px;margin-top:16px}.nd-pd p{flex:1;margin:0;color:var(--ink2);font-size:17px}
.nd-ls{position:relative}.nd-ls .nd-mk{background:var(--nd-t2);border-radius:12px}#main#main#main .nd-ls button{position:relative;z-index:1;width:100%;display:grid;grid-template-columns:44px 1fr;align-items:center;min-height:46px;padding:7px 14px 7px 4px;border:0;background:none;color:var(--ink2);font:400 17px/1.3 var(--f-read);text-align:left;cursor:pointer;transition:color .2s}#main#main#main .nd-ls button b{color:var(--pa);text-align:center;font-variant-numeric:tabular-nums}#main#main#main .nd-ls button:is(:hover,.on){color:var(--ink)}#main#main#main .nd-ls button.on{font-weight:600}.nd-ls h3{margin:0;padding:18px 0 6px 14px;font-size:16px}.nd-more{margin:34px 0 20px}.lc-top{margin:0!important;padding:0!important;border:0!important;background:none!important}
/* бөлім беті */
html.nd #main#main#main:has(>.nd-sec) .mh :is(.lead,.crumb){display:none!important}html.nd #main#main#main:has(>.nd-sec){max-width:1360px!important;padding-top:16px}html.nd #main#main#main:has(>.nd-sec) .mh{margin:0 0 12px;padding:0;border:0}
.nd-sec .nd-im{aspect-ratio:auto;height:clamp(320px,calc(100vh - 200px),600px)}.nd-ai{position:absolute;right:10px;top:10px;padding:3px 9px;border-radius:6px;background:#0008;color:#fff;font-size:12.5px}.nd-cap{position:absolute;inset:auto 0 0;padding:70px 26px 22px;background:linear-gradient(#0000,#000c 60%);color:#fff}#main#main#main .nd-cap b{display:block;font-size:24px;line-height:1.2;color:#fff}#main#main#main .nd-cap p{margin:8px 0 0;font-size:16px;line-height:1.4;color:#E2E8F0;min-height:2.8em}
#main#main#main .nd-sec .gl-prog{margin:12px 0 0}#main#main#main .nd-sec .gl-list{display:block;margin:0;padding:0;border:0;background:none;position:static}#main#main#main .nd-sec .gl-list li{margin:0;padding:0;border:0;background:none;position:static}#main#main#main .nd-sec .gl-li{position:relative;z-index:1;display:grid;grid-template-columns:44px 1fr auto;align-items:center;min-height:46px;padding:7px 14px 7px 4px;margin:0;border:0!important;border-radius:12px;background:none!important;box-shadow:none!important;color:var(--ink2);transform:none!important;transition:color .2s}
#main#main#main .nd-sec .gl-li small{display:none!important}#main#main#main .nd-sec .gl-li b{font:400 17px/1.3 var(--f-read)!important;color:inherit}#main#main#main .nd-sec .gl-li .gl-n{width:auto;height:auto;margin:0;border:0!important;background:none!important;color:var(--pa)!important;font-weight:700;text-align:center;display:block}#main#main#main .nd-sec .gl-li.on{color:var(--ink)}#main#main#main .nd-sec .part-h{margin:0;padding:16px 0 6px 14px;border:0}#main#main#main .nd-sec .part-h h2{margin:0;font-size:16px!important}#main#main#main .nd-sec .part-h:first-of-type{padding-top:4px}
/* сабақ */
html.nd-les #main#main#main :is(.tw-hint){display:none}html.nd-les #main#main#main>.tp-strip:not(.nd-cur){display:none!important}#main#main#main .nd-num button:not(.on) span{display:none}#main#main#main .nd-num button.on{flex-grow:6}#main#main#main .nd-num button:not(.on){justify-content:center}
html.nd-les #main#main#main>:is(.backbar,.bk-run,.lx-nav,.n23-goal,.gl-links,.gl-pager,.gl-key){display:none!important}html.nd.nd-les:not(.nd-end) .chb-copy{display:none!important}html.nd-les #lx-qz :has(>.opt){display:grid!important;grid-template-columns:1fr 1fr;gap:10px}html.nd-les #lx-qz :has(>.opt)>:not(.opt){grid-column:1/-1}html.nd-les #lx-qz .opt{margin:0;align-items:center}html.nd-les #main#main#main .mh :is(.crumb,.gl-key,.lead,[class^=n24-]){display:none!important}
html.nd-les #main#main#main .mh{display:grid!important;grid-template-columns:48px minmax(0,1fr);column-gap:16px;align-items:center;margin:0 0 14px;padding:0;border:0;max-width:none}html.nd-les #main#main#main .mh h1{grid-column:2;margin:0;line-height:1.2}html.nd-les #main#main#main .mh>:not(.nd-bk,h1){grid-column:1/-1}
.nd-bk{display:grid;place-items:center;width:48px;height:48px;border-radius:12px;background:var(--nd-t);color:var(--ink)}.nd-bk:hover{background:var(--nd-t2)}
.nd-st{position:sticky;top:0;z-index:20;display:flex;gap:6px;padding:4px 0 8px;background:var(--bench);margin:0 0 12px}
#main#main#main .nd-st button{position:relative;flex:1 1 0;min-width:44px;min-height:46px;display:flex;align-items:center;gap:8px;padding:0 2px 8px;border:0;border-radius:0;background:none;color:var(--ink2);font:600 16px/1.2 var(--f-read);text-align:left;cursor:pointer;overflow:hidden;transition:flex-grow .5s var(--nd-e),color .25s}#main#main#main .nd-st button:after{content:"";position:absolute;left:0;right:0;bottom:0;height:4px;border-radius:2px;background:var(--nd-t2);transition:background-color .35s}#main#main#main .nd-st button.dn:after{background:color-mix(in srgb,var(--pa) 55%,var(--bench))}#main#main#main .nd-st button.on:after{background:var(--pa)}#main#main#main .nd-st button.on{color:var(--ink)}#main#main#main .nd-st button i{all:unset;flex:none;color:inherit;font-weight:600}#main#main#main .nd-st button span{white-space:nowrap;overflow:hidden;text-overflow:ellipsis;font-weight:400}#main#main#main .nd-st button:hover{color:var(--ink)}#main#main#main .nd-st button.on{flex-grow:2.6}#main#main#main .nd-st button.on span{font-weight:600}
html.nd-les #main#main#main .acc-on{max-width:none;margin:0;padding:0;border:0;background:none}html.nd-les #main#main#main .acc-on>:not(.nd-cur),html.nd-les #main#main#main>:is(.acc-qz,.n23-self):not(.nd-cur){display:none!important}html.nd-les #main#main#main .acc.nd-cur{max-width:none;margin:0;padding:0;border:0;background:none;box-shadow:none;min-height:calc(100vh - 236px)}html.nd-les #main#main#main .acc-qz.nd-cur{max-width:none;margin:0 0 14px;border:0;border-radius:16px;background:var(--nd-t);padding:22px 24px}html.nd-les .chb-fb{display:none}html.nd-les #main#main#main~*{margin-top:0}html.nd-les #main#main#main .nd-cur.nd-r{animation:nd-r .5s var(--nd-e)}html.nd-les #main#main#main .nd-cur.nd-l{animation:nd-l .5s var(--nd-e)}
html.nd-les #main#main#main :is(.nd-hd,.acc-hd){margin:0 0 14px;font-size:27px;line-height:1.22;text-wrap:balance;border:0;padding:0}html.nd-les #main#main#main .nd-solo .nd-t{display:block;order:-1}html.nd-les #main#main#main .nd-solo.nd-2{gap:4px}html.nd-les #main#main#main .acc-b,html.nd-les #main#main#main .acc-t{max-width:none;padding:0;margin:0}
.nd-g.nd-2{display:grid;grid-template-columns:minmax(0,1.3fr) minmax(0,1fr);gap:36px;align-items:start}.nd-g:not(.nd-2) .nd-t{max-width:760px}.nd-solo.nd-2{grid-template-columns:minmax(0,900px)}.nd-v{min-width:0}.nd-p[hidden]{display:none!important}.nd-p.nd-in{animation:nd-up .45s var(--nd-e)}
#main#main#main .nd-p>*{margin-top:0;margin-bottom:0;max-width:none}#main#main#main .nd-p>:is(h3,h4){margin-bottom:10px}#main#main#main .nd-p :is(.scn,.tw,.viz){border-radius:16px}#main#main#main .nd-p :is(.viz,.scn){border:0;margin:0;padding:0;max-width:none;background:var(--nd-t)}#main#main#main .nd-p>.viz:has(>.scn){background:none}#main#main#main .nd-p :is(.scn-h,.scn-w,.scn-b){border:0}#main#main#main .nd-p .tw{border:0;background:var(--nd-t)}#main#main#main .nd-p>:is(.tool,.acd-ex,.acd-pr){border:0;border-radius:16px;background:var(--nd-t);padding:20px 22px}
.nd-ph{position:relative;margin:0;border-radius:16px;overflow:hidden}.nd-ph img{display:block;width:100%;height:clamp(300px,calc(100vh - 312px),560px);object-fit:cover;max-width:none}.nd-ph figcaption{position:absolute;right:10px;bottom:10px;padding:3px 9px;border-radius:6px;background:#000a;color:#fff;font-size:12.5px}.nd-ph a{color:inherit}.nd-ph:has(.nd-ch){background:var(--nd-t)}.nd-ch{display:block;width:100%;height:clamp(300px,calc(100vh - 262px),560px);padding:34px 40px 48px;box-sizing:border-box}.nd-ch path{fill:none;stroke:var(--ink);stroke-width:5;stroke-linecap:round;stroke-linejoin:round}.nd-ch .rg{fill:color-mix(in srgb,var(--pa) 30%,transparent);stroke:var(--pa);stroke-dasharray:340;animation:nd-dr 1s calc(var(--i)*.2s) var(--nd-e) backwards}.nd-ch .p2 path{stroke:#D99A1E}.nd-ch text{font:600 19px var(--f-read);fill:var(--ink)}@keyframes nd-dr{from{stroke-dashoffset:340}}
.nd-eq{display:grid;align-content:center;gap:18px;min-height:clamp(260px,calc(100vh - 330px),420px);padding:28px;border-radius:16px;background:var(--nd-t)}#main#main#main .nd-eq .eq{border:0;background:none;margin:0;padding:0;font-size:24px;line-height:1.5}
html.nd-les #main#main#main .nd-t>:is(p,ul,ol){font-size:18px;line-height:1.6;margin:0 0 14px;max-width:none}html.nd-les #main#main#main .nd-t>.rd-def{border:0!important;background:none!important;padding:0!important;box-shadow:none!important}html.nd-les #main#main#main .nd-t>.eq{border:0;border-radius:12px;background:var(--nd-t)}
#main#main#main .nd-t>details{margin:0 0 8px;padding:0;border:0;border-radius:12px;background:var(--nd-t)}#main#main#main .nd-t>details>summary{min-height:46px;display:flex;align-items:center;padding:8px 16px;font:600 16px/1.3 var(--f-read);cursor:pointer;color:var(--ink);list-style:none;border:0;background:none}#main#main#main .nd-t>details>summary::-webkit-details-marker{display:none}#main#main#main .nd-t>details>summary:before{display:none}#main#main#main .nd-t>details>summary:after{content:"";margin-left:auto;width:9px;height:9px;border:solid currentColor;border-width:0 2px 2px 0;transform:rotate(45deg);transition:transform .25s;flex:none}#main#main#main .nd-t>details[open]>summary:after{transform:rotate(-135deg)}#main#main#main .nd-d>div{padding:2px 16px 16px;font-size:17px;line-height:1.55}#main#main#main .nd-d>div>*{margin:0 0 10px;border:0;padding:0;background:none}#main#main#main .nd-d>div>.eq{padding:8px 0}
.nd-ft{position:sticky;bottom:0;z-index:20;display:flex;align-items:center;gap:12px;margin:14px 0 0;padding:10px 0 14px;background:var(--bench)}.nd-ft span{flex:1}
@media(prefers-reduced-motion:reduce){.nd *{animation-duration:.01s!important;animation-delay:0s!important}.nd-mk{transition:none!important}}
` + "}"; document.head.appendChild(st);
})();
/* ND-END */