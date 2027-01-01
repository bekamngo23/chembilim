/* ELPV-BEGIN */
/* chembilim · Элемент қасиеттерінің көрінісі (V340, компьютерге): түс картасы, 3D бағандар, график.
   Дерек: электртерістілік — Полинг (ELS.en); атом радиусы — Клементи т. б., 1967 (TR_RAD); иондану энергиясы — TR_IE; қалғаны — PubChem (CHB_ELP.D). */
(function () {
  if (window.CHB_PV) return;
  var MQ = matchMedia("(min-width:1000px)"), S = { id: "", v: "map", a: -.34 };
  function q(s, r) { return (r || document).querySelector(s); } function all(s, r) { return [].slice.call((r || document).querySelectorAll(s)); }
  function nm(x, d) { return String((+x).toFixed(d)).replace(".", ",").replace("-", "−"); }
  function D(e, i) { return window.CHB_ELP && e.z < 104 ? CHB_ELP.D[e.z - 1][i] : 0; }
  function old(id) { return function (e) { var t = TRENDS.filter(function (x) { return x.id === id; })[0], v = trCellV(t, e); return v == null ? null : v; }; }
  // id, толық аты, қысқа аты, мәні, бірлігі, таңбасы, түс шкаласы, графигі бар ма
  var L = [
    ["en", "Электртерістілік", function (e) { return e.en || null; }, "", 2, ["#fff3c4", "#ffcf5c", "#fb923c", "#dc3b3b", "#8e1b45"], 1],
    ["ie", "Иондану энергиясы", function (e) { return TR_IE[e.s] || null; }, "кДж/моль", 0, ["#e4ecff", "#a9c4ff", "#6e8ff5", "#6a4fd6", "#4a1d96"], 1],
    ["rad", "Атом радиусы", function (e) { return TR_RAD[e.s] || null; }, "пм", 0, ["#defbf1", "#8ee6cd", "#35c2ab", "#128a93", "#0d4f70"], 1],
    ["aff", "Электрон ынтықтығы", function (e) { return D(e, 4) || null; }, "эВ", 2, ["#fdeaf5", "#f9b3d6", "#ee6fae", "#c22f86", "#74155c"], 1],
    ["mp", "Балқу температурасы", function (e) { return D(e, 0) ? D(e, 0) - 273.15 : null; }, "°C", 0, ["#cfe8ff", "#8fd0c9", "#ffd75e", "#f7873a", "#b91c1c"], 1],
    ["den", "Тығыздық", function (e) { return D(e, 2) || null; }, "г/см³", 1, ["#eef4e2", "#c3dd8c", "#86ba3f", "#4a8a35", "#1d4f2c"], 1],
    ["met", "Металдық қасиет", old("met"), "", 0, ["#edf2f7", "#b9d2ee", "#7aa9e0", "#3f78c4", "#1d4484"], 0],
    ["non", "Бейметалдық қасиет", old("non"), "", 0, ["#f3f6ea", "#cfe7a4", "#8fce63", "#3ea35a", "#11663f"], 0],
    ["val", "Сыртқы электрондар", function (e) { var v = old("val")(e); return v == null ? null : Math.round(v * 8); }, "", 0, ["#fff1d6", "#ffd182", "#fdaa46", "#e8742a", "#a63d14"], 0],
    ["shell", "Электрон қабаттары", function (e) { return e.p; }, "", 0, ["#e0f4ff", "#a0dcfb", "#56b8ec", "#2384c6", "#134e87"], 0],
    ["ox", "Оксид сипаты", old("ox"), "", 0, ["#4f8ff0", "#7cc4d8", "#8fd67c", "#f6b04d", "#e2483d"], 0]
  ].map(function (x) { return { id: x[0], n: x[1], v: x[2], u: x[3], d: x[4], c: x[5], g: x[6] }; });
  var SH = { aff: "Ынтықтық", met: "Металдық", non: "Бейметалдық", val: "Сыртқы электрон", shell: "Қабаттар", ox: "Оксидтер" };
  var TX = {
    val: ["Негізгі топшаларда топ нөміріне сай: 1-топта 1, 2-топта 2, 13-топта 3, 17-топта 7, 18-топта 8 (гелийде 2).", "Негізгі топшаларда саны бірдей, сондықтан қасиеттері ұқсас. d-элементтерде бұл ереже әрдайым орындала бермейді.", "Na, K, Li — бәрінде 1 сыртқы электрон: бәрі сумен қарқынды әрекеттеседі."],
    aff: ["Галогендерде ең жоғары: бір электрон қосылса, сыртқы қабат толады.", "Фтордікі хлордан аз: атомы өте кіші, электрондары бірін-бірі күштірек тебеді.", "Бос ұяшық — элемент тұрақты анион түзбейді немесе дерек жоқ."],
    mp: ["Период ортасына қарай артады, соңында күрт төмендейді: металдық не коваленттік тор молекулалық торға ауысады.", "Сілтілік металдарда төмен қарай кемиді, галогендерде артады.", "Көміртек пен мышьяк қалыпты қысымда балқымай, бірден буланады. Олардың балқу температурасы жоғары қысымда өлшенген."],
    den: ["Период ортасындағы металдарда ең жоғары: атомдары ауыр әрі тығыз орналасқан.", "Көп топта төмен қарай артады. Калийдікі натрийден аз, бұл — ерекшелік.", "Газдардың тығыздығы 0 °C шамасында өлшенген, сондықтан мәні нөлге жақын."]
  };
  function md(s) { return String(s || "").replace(/\*\*([^*]+)\*\*/g, "<b>$1</b>"); }
  function info(p) { var t = TRENDS.filter(function (x) { return x.id === p.id; })[0]; var x = TX[p.id] || [md(t.pw), md(t.gw), md(t.ex)]; return { p: t && t.p, g: t && t.g, pw: x[0], gw: x[1], ex: x[2] }; }
  function rgb(h) { return [1, 3, 5].map(function (i) { return parseInt(h.substr(i, 2), 16); }); }
  function col(p, t) { t = Math.max(0, Math.min(1, t)) * 4; var i = Math.min(3, Math.floor(t)), a = rgb(p.c[i]), b = rgb(p.c[i + 1]), f = t - i; return a.map(function (x, k) { return Math.round(x + (b[k] - x) * f); }); }
  function css(c, k) { return "rgb(" + c.map(function (x) { return Math.round(x * (k || 1)); }).join(",") + ")"; }
  function ink(c) { var l = c.map(function (x) { x /= 255; return x <= .03928 ? x / 12.92 : Math.pow((x + .055) / 1.055, 2.4); }), y = .2126 * l[0] + .7152 * l[1] + .0722 * l[2]; return (y + .05) / .061 > 1.05 / (y + .05) ? "#111a24" : "#fff"; }
  function data(p) { var V = ELS.map(p.v), F = V.filter(function (x) { return x != null; }), a = Math.min.apply(0, F), b = Math.max.apply(0, F); return { V: V, a: a, b: b, T: V.map(function (x) { return x == null ? null : b > a ? (x - a) / (b - a) : 0; }), hi: V.indexOf(b), lo: V.indexOf(a) }; }
  function pos(e) { var z = e.z; return z > 56 && z < 72 ? [z - 54, 9] : z > 88 && z < 104 ? [z - 86, 10] : [e.g, e.p]; }
  function qual(p) { return /^(met|non|ox)$/.test(p.id); }
  var OX = ["негіздік", "амфотерлі", "қышқылдық"];
  function say(p, d, i) { var v = d.V[i], t = d.T[i]; if (v == null) return "дерек жоқ"; if (p.id === "ox") return OX[t < .4 ? 0 : t < .62 ? 1 : 2]; if (qual(p)) return t > .75 ? "өте күшті" : t > .5 ? "күшті" : t > .25 ? "әлсіз" : "өте әлсіз"; return (p.id === "den" && v < .02 ? nm(v * 1000, 2) + " г/л" : nm(v, p.id === "den" ? 2 : p.d) + (p.u ? " " + p.u : "")); }
  function short(p, d, i) { var v = d.V[i]; if (v == null || qual(p)) return ""; if (p.id === "den") return v < .02 ? "газ" : nm(v, 1); return nm(v, p.d); }

  function box() { return q("#main>.pv"); }
  function open(id) {
    var M = q("#main"), w = q("#main>.ptw"); if (!M || !w || !MQ.matches) return; var p = L.filter(function (x) { return x.id === id; })[0]; if (!p) return; S.id = id; if (!p.g && S.v === "line") S.v = "map";
    var b = box(); if (!b) { b = document.createElement("section"); b.className = "pv"; b.setAttribute("aria-label", "Элемент қасиеттері"); b.innerHTML = '<div class="pv-n" role="group" aria-label="Қасиет">' + L.map(function (x) { return '<button type="button" data-id="' + x.id + '" aria-label="' + x.n + '">' + (SH[x.id] || x.n) + "</button>"; }).join("") + '</div><div class="pv-b"><div class="pv-p"></div></div>'; w.parentNode.insertBefore(b, w); wire(b); }
    draw(b, p);
    all("#trsec [data-trp]").forEach(function (x) { var o = x.getAttribute("data-trp") === id; x.classList.toggle("on", o); x.setAttribute("aria-pressed", o); });
    var r = q("#trb"); if (r) r.innerHTML = TRENDS.some(function (t) { return t.id === id; }) ? trendsH(id) : "";
  }
  function close() { var b = box(); if (!b) return; b.remove(); S.id = ""; cancelAnimationFrame(G.r); all("#trsec [data-trp].on").forEach(function (x) { x.classList.remove("on"); x.setAttribute("aria-pressed", false); }); }
  function cur() { return L.filter(function (x) { return x.id === S.id; })[0]; }

  function draw(b, p) {
    var d = data(p), I = info(p), V = [["map", "Кесте"], ["bar", "3D баған"]].concat(p.g ? [["line", "График"]] : []); b.__d = d;
    all(".pv-n button", b).forEach(function (x) { var o = x.getAttribute("data-id") === p.id; x.classList.toggle("on", o); x.setAttribute("aria-pressed", o); });
    b.setAttribute("data-v", S.v); b.setAttribute("data-id", p.id);
    function way(k) { return k > 0 ? "артады" : k < 0 ? "кемиді" : "өзгермейді"; }
    var ends = p.id === "ox" ? ["негіздік", "қышқылдық"] : qual(p) ? ["әлсіз", "күшті"] : [short(p, d, d.lo), short(p, d, d.hi) + (p.u ? " " + p.u : "")];
    q(".pv-p", b).innerHTML = '<div class="pv-h"><h2>' + p.n + '</h2><div class="pv-v" role="group" aria-label="Көрініс">' + V.map(function (x) { return '<button type="button" data-w="' + x[0] + '"' + (x[0] === S.v ? ' class="on" aria-pressed="true"' : ' aria-pressed="false"') + ">" + x[1] + "</button>"; }).join("") + '</div><button type="button" class="pv-x" data-x aria-label="Қасиет көрінісін жабу">✕</button></div>' +
      '<div class="pv-s"><span>' + ends[0] + '</span><i style="background:linear-gradient(90deg,' + p.c.join(",") + ')"></i><span>' + ends[1] + '</span></div><div class="pv-e"><p><b>→ Период бойымен' + (I.p == null ? "" : " " + way(I.p)) + ".</b> " + I.pw + "</p><p><b>↓ Топ бойымен" + (I.g == null ? "" : " " + way(I.g)) + ".</b> " + I.gw + '</p><p class="pv-o">' + I.ex + '</p></div><p class="pv-r" aria-live="off"></p>';
    read(b, -1); all(".pv-t,.pv-3,.pv-g", b).forEach(function (x) { if (!x.classList.contains({ map: "pv-t", bar: "pv-3", line: "pv-g" }[S.v])) x.remove(); });
    // мәтін кестенің бос ортасына сыймаса, қаріп сәл кішірейеді
    var P = q(".pv-p", b), E = q(".pv-e", P), R = q(".pv-r", P), z = 12.5; R.style.fontSize = ""; all("p", E).forEach(function (x) { x.style.fontSize = ""; });
    if (S.v === "map") { while (z > 10.5 && R.getBoundingClientRect().bottom > P.getBoundingClientRect().bottom + .5) { z -= .5; all("p", E).forEach(function (x) { x.style.fontSize = z + "px"; }); } for (z = 13; z > 10 && R.scrollWidth > R.clientWidth; z -= .5) R.style.fontSize = z + "px"; }
    (S.v === "map" ? map : S.v === "bar" ? bars : line)(b, p, d, I);
  }
  function read(b, i) {
    var p = cur(), d = b.__d, r = q(".pv-r", b); if (!r) return; function el(j) { return "<b>" + ELS[j].n + " " + ELS[j].s + "</b> — " + say(p, d, j); }
    r.innerHTML = i >= 0 ? el(i) : p.id === "shell" || p.id === "val" ? "Меңзерді элементке апарсаңыз, мәні осы жерден көрінеді." : qual(p) ? (p.id === "ox" ? "Меңзерді элементке апарыңыз." : "Ең күшті: <b>" + ELS[d.hi].n + " " + ELS[d.hi].s + "</b>") : "<span>Ең жоғары: " + el(d.hi) + "</span><span>Ең төмен: " + el(d.lo) + "</span>";
  }

  /* ---------- 1. түс картасы ---------- */
  function map(b, p, d, I) {
    var t = q(".pv-t", b); if (!t) {
      t = document.createElement("div"); t.className = "pv-t"; t.innerHTML = ELS.map(function (e) { var c = pos(e); return '<button type="button" class="pv-c" data-i="' + (e.z - 1) + '" style="grid-area:' + (c[1] + 1 + (c[1] > 8 ? 0 : 0)) + "/" + (c[0] + 1) + '" aria-label="' + e.n + '"><u></u><b>' + e.s + "</b><small></small></button>"; }).join("") + '<div class="pv-ah"></div><div class="pv-av"></div>'; q(".pv-b", b).appendChild(t); t.offsetWidth;
    }
    all(".pv-c", t).forEach(function (c, i) {
      var x = d.T[i], k = x == null ? null : col(p, x); c.classList.toggle("no", x == null); c.classList.toggle("hi", i === d.hi && p.g); c.classList.toggle("lo", i === d.lo && p.g); c.style.setProperty("--d", (pos(ELS[i])[0] * 12) + "ms"); c.style.background = k && p.id !== "rad" ? css(k) : ""; c.style.color = k && p.id !== "rad" ? ink(k) : ""; c.lastChild.textContent = p.id === "val" && d.V[i] ? new Array(d.V[i] + 1).join("•") : short(p, d, i);
      c.firstChild.style.cssText = p.id === "rad" && k ? "background:" + css(k) + ";--r:" + (d.V[i] / d.b).toFixed(3) : "";
    });
    function ar(s, k, n) { var a = q(s, t); a.className = s.slice(1) + (k == null || !k ? " z" : k < 0 ? " r" : ""); a.innerHTML = k == null ? "" : "<span>" + n + (k > 0 ? " артады →" : k ? " кемиді →" : " бірдей") + "</span>"; }
    ar(".pv-ah", I.p, "Период бойымен"); ar(".pv-av", I.g, "Топ бойымен");
  }

  /* ---------- 2. 3D бағандар (canvas) ---------- */
  var G = { r: 0, h: null };
  function bars(b, p, d) {
    var w = q(".pv-3", b); if (!w) { w = document.createElement("div"); w.className = "pv-3"; w.innerHTML = '<canvas aria-label="Кестедегі элементтердің 3D бағандары"></canvas><div><button type="button" data-t="-1" aria-label="Солға бұру">↺</button><button type="button" data-t="1" aria-label="Оңға бұру">↻</button></div>'; q(".pv-b", b).appendChild(w); G.h = null; spin(w, b); }
    var from = G.h || d.T.map(function () { return 0; }), to = d.T.map(function (x) { return x == null ? 0 : .05 + x * .95; }), t0 = performance.now(), still = document.documentElement.classList.contains("look-calm") || matchMedia("(prefers-reduced-motion:reduce)").matches; cancelAnimationFrame(G.r);
    (function f(t) { var k = still ? 1 : Math.min(1, Math.max(0, (t - t0) / 700)), e = 1 - Math.pow(1 - k, 3); G.h = from.map(function (x, i) { return x + (to[i] - x) * e; }); if (!w.isConnected) return; paint3(w, p, d, -1); if (k < 1) G.r = requestAnimationFrame(f); })(t0);
  }
  function paint3(w, p, d, on) {
    var c = q("canvas", w), W = w.clientWidth, H = w.clientHeight, r = Math.min(2, devicePixelRatio || 1); if (!W || !H) return; if (c.width !== W * r || c.height !== H * r) { c.width = W * r; c.height = H * r; }
    var x = c.getContext("2d"), a = S.a, ca = Math.cos(a), sa = Math.sin(a), sp = .76, cp = .65, hm = 4.6, st = getComputedStyle(document.documentElement), mute = st.getPropertyValue("--ink2").trim() || "#777", surf = document.documentElement.getAttribute("data-theme") === "dark" ? [44, 48, 54] : [225, 230, 236];
    var as = Math.abs(sa), k = Math.min(W / (18.6 * ca + 10.4 * as), H / ((10.6 * ca + 18.4 * as) * sp + hm * cp * .72)), cx = W / 2, cy = H / 2 + hm * cp * .36 * k;
    x.setTransform(r, 0, 0, r, 0, 0); x.clearRect(0, 0, W, H); x.textAlign = "center"; x.textBaseline = "middle"; x.lineJoin = "round";
    function pr(u, v, z) { return [cx + (u * ca - v * sa) * k, cy + (u * sa + v * ca) * sp * k - z * cp * k]; }
    var B = ELS.map(function (e, i) { var o = pos(e), u = o[0] - 9.5, v = (o[1] > 8 ? o[1] - .55 : o[1]) - 4.95; return { i: i, u: u, v: v, k: u * sa + v * ca }; }).sort(function (m, n) { return m.k - n.k; });
    G.f = [];
    function poly(P, f) { x.beginPath(); P.forEach(function (o, j) { x[j ? "lineTo" : "moveTo"](o[0], o[1]); }); x.closePath(); x.fillStyle = f; x.fill(); }
    B.forEach(function (o) {
      var h = Math.max(.04, G.h[o.i] * hm), no = d.T[o.i] == null, cc = no ? surf : col(p, d.T[o.i]), s = .44, u = o.u, v = o.v, T = [pr(u - s, v - s, h), pr(u + s, v - s, h), pr(u + s, v + s, h), pr(u - s, v + s, h)], b0 = [pr(u - s, v - s, 0), pr(u + s, v - s, 0), pr(u + s, v + s, 0), pr(u - s, v + s, 0)], F = [T[3], T[2], b0[2], b0[3]], R = sa > 0 ? [T[1], T[2], b0[2], b0[1]] : [T[0], T[3], b0[3], b0[0]];
      poly(R, css(cc, .62)); poly(F, css(cc, .8)); poly(T, css(cc)); x.strokeStyle = o.i === on ? st.getPropertyValue("--ink").trim() || "#000" : "rgba(0,0,0,.16)"; x.lineWidth = o.i === on ? 2.5 : .8; x.stroke(); G.f.push([o.i, T], [o.i, F], [o.i, R]);
      var m = pr(u, v, h); x.fillStyle = no ? mute : ink(cc); x.font = "700 " + Math.max(9, k * .4).toFixed(1) + "px system-ui,sans-serif"; x.fillText(ELS[o.i].s, m[0], m[1]);
    });
  }
  function hit(P, X, Y) { var n = 0; for (var i = 0, j = P.length - 1; i < P.length; j = i++) { var a = P[i], b = P[j]; if (a[1] > Y !== b[1] > Y && X < (b[0] - a[0]) * (Y - a[1]) / (b[1] - a[1]) + a[0]) n = !n; } return n; }
  function spin(w, b) {
    var c = q("canvas", w), dn = null, mv = 0, last = -1; function at(e) { var R = c.getBoundingClientRect(), X = e.clientX - R.left, Y = e.clientY - R.top; for (var j = (G.f || []).length - 1; j >= 0; j--) if (hit(G.f[j][1], X, Y)) return G.f[j][0]; return -1; }
    function turn(a) { S.a = Math.max(-.95, Math.min(.95, a)); paint3(w, cur(), b.__d, last); }
    c.onpointerdown = function (e) { dn = [e.clientX, S.a]; mv = 0; c.setPointerCapture(e.pointerId); }; c.onpointerup = function (e) { var i = at(e); dn = null; if (mv < 5 && i >= 0) card(i); }; c.onpointercancel = function () { dn = null; };
    c.onpointermove = function (e) { if (dn) { mv = Math.max(mv, Math.abs(e.clientX - dn[0])); turn(dn[1] - (e.clientX - dn[0]) / 420); return; } var i = at(e); if (i !== last) { last = i; paint3(w, cur(), b.__d, i); read(b, i); c.style.cursor = i >= 0 ? "pointer" : "grab"; } }; c.onpointerleave = function () { if (last >= 0) { last = -1; paint3(w, cur(), b.__d, -1); read(b, -1); } };
    all("[data-t]", w).forEach(function (t) { t.onclick = function () { turn(S.a + .22 * t.getAttribute("data-t")); }; });
  }

  /* ---------- 3. график: қасиеттің атомдық нөмірге тәуелділігі ---------- */
  function line(b, p, d) {
    var g = q(".pv-g", b); if (!g) { g = document.createElement("div"); g.className = "pv-g"; q(".pv-b", b).appendChild(g); } var W = g.clientWidth, H = g.clientHeight, l = 50, r = 12, t = 26, m = 34, n = 0; d.V.forEach(function (x, i) { if (x != null) n = i + 1; }); n = Math.max(n, 20);
    var lo = Math.min(0, d.a), st = [.5, 1, 2, 5, 10, 25, 50, 100, 250, 500, 1000, 2000].filter(function (s) { return (d.b - lo) / s <= 7; })[0], hi = Math.ceil(d.b * 1.04 / st) * st; lo = Math.floor(lo / st) * st; function X(z) { return l + (z - 1) / (n - 1) * (W - l - r); } function Y(v) { return t + (hi - v) / (hi - lo) * (H - t - m); }
    var PB = [1, 3, 11, 19, 37, 55, 87, 119], h = ""; for (var i = 0; i < 7 && PB[i] <= n; i++) { var x0 = i ? X(PB[i] - .5) : l, x1 = Math.min(W - r, X(Math.min(n, PB[i + 1] - .5))); h += '<rect x="' + x0.toFixed(1) + '" y="' + t + '" width="' + Math.max(0, x1 - x0).toFixed(1) + '" height="' + (H - t - m) + '" class="' + (i % 2 ? "o" : "") + '"/><text class="p" x="' + ((x0 + x1) / 2).toFixed(1) + '" y="' + (t - 9) + '">' + (x1 - x0 > 90 ? i + 1 + "-период" : i + 1) + "</text>"; }
    for (var v = lo; v <= hi + st / 9; v += st) h += '<path class="k" d="M' + l + " " + Y(v).toFixed(1) + "H" + (W - r) + '"/><text class="y" x="' + (l - 7) + '" y="' + (Y(v) + 4).toFixed(1) + '">' + nm(v, st < 1 ? 1 : 0) + "</text>";
    for (v = 10; v <= n; v += 10) h += '<text class="p" x="' + X(v).toFixed(1) + '" y="' + (H - 18) + '">' + v + "</text>"; h += '<text class="p" x="' + (l + W - r) / 2 + '" y="' + (H - 3) + '">Атомдық нөмірі</text>';
    var s = "", pen = 0; d.V.forEach(function (y, j) { if (y == null) { pen = 0; return; } s += (pen ? "L" : "M") + X(j + 1).toFixed(1) + " " + Y(y).toFixed(1); pen = 1; }); h += '<path class="c" pathLength="1" d="' + s + '" style="stroke:' + p.c[3] + '"/>';
    var mk = {}; for (i = 0; i < 7; i++) { var A = -1, Z = -1; for (var j2 = PB[i] - 1; j2 < Math.min(n, PB[i + 1] - 1); j2++) { if (d.V[j2] == null) continue; if (A < 0 || d.V[j2] > d.V[A]) A = j2; if (Z < 0 || d.V[j2] < d.V[Z]) Z = j2; } if (A >= 0) { mk[A] = 1; if (Z !== A) mk[Z] = mk[Z] || -1; } }
    d.V.forEach(function (y, j) { if (y == null) return; h += '<circle cx="' + X(j + 1).toFixed(1) + '" cy="' + Y(y).toFixed(1) + '" r="' + (mk[j] ? 4.5 : 3) + '" style="fill:' + css(col(p, .25 + d.T[j] * .75)) + '"/>'; if (mk[j]) h += '<text class="e" x="' + X(j + 1).toFixed(1) + '" y="' + (Y(y) + (mk[j] > 0 ? -9 : 17)).toFixed(1) + '">' + ELS[j].s + "</text>"; });
    g.innerHTML = '<svg width="' + W + '" height="' + H + '" role="img" aria-label="' + p.n + ' пен атомдық нөмір арасындағы тәуелділік">' + h + '<g class="q"><path/><circle r="6.5"/></g></svg>'; var u = q(".q", g), at = -1;
    g.onpointermove = function (e) { var z = Math.round((e.clientX - g.getBoundingClientRect().left - l) / (W - l - r) * (n - 1)), i = Math.max(0, Math.min(n - 1, z)); if (d.V[i] == null) return; at = i; u.style.opacity = 1; u.firstChild.setAttribute("d", "M" + X(i + 1) + " " + t + "V" + (H - m)); u.lastChild.setAttribute("cx", X(i + 1)); u.lastChild.setAttribute("cy", Y(d.V[i])); read(b, i); }; g.onpointerleave = function () { u.style.opacity = 0; at = -1; read(b, -1); }; g.onclick = function () { if (at >= 0) card(at); };
  }

  function card(i) { var b = q('#pt .el[data-z="' + (i + 1) + '"]'); if (b) b.click(); }
  function wire(b) {
    b.addEventListener("click", function (e) { var t = e.target.closest("button"); if (!t) return; if (t.hasAttribute("data-x")) { close(); return; } var i = t.getAttribute("data-id"), w = t.getAttribute("data-w"), n = t.getAttribute("data-i"); if (i) { open(i); try { sfx("tick"); } catch (x) { } } else if (w) { S.v = w; draw(b, cur()); var k = q('[data-w="' + w + '"]', b); if (k) k.focus({ preventScroll: true }); } else if (n) card(+n); });
    function h(e) { var c = e.target.closest(".pv-c"); if (c) read(b, +c.getAttribute("data-i")); } b.addEventListener("mouseover", h); b.addEventListener("focusin", h); b.addEventListener("mouseout", function (e) { if (e.target.closest(".pv-c") && !(e.relatedTarget && e.relatedTarget.closest && e.relatedTarget.closest(".pv-c"))) read(b, -1); });
  }
  // бұрынғы «Кесте заңдылықтары» батырмалары мен #elements/tr:… сілтемелері де осы көріністі ашады
  document.addEventListener("click", function (e) { var t = e.target.closest && e.target.closest("#trsec [data-trp]"); if (!t || !MQ.matches) return; e.stopPropagation(); open(t.getAttribute("data-trp")); var b = box(); if (b) scrollTo({ top: 0, behavior: document.documentElement.classList.contains("look-calm") ? "auto" : "smooth" }); }, true);
  var rz = 0; addEventListener("resize", function () { clearTimeout(rz); rz = setTimeout(function () { var b = box(); if (!b) return; if (!MQ.matches) close(); else if (S.v !== "map") draw(b, cur()); }, 120); });

  var st = document.createElement("style"); st.textContent = "#main:has(>.pv)>.ptw{display:none!important}.pv{container-type:inline-size;--ph:clamp(44px,calc((100vh - 200px)/9),80px);color:var(--ink);font:400 14px/1.4 var(--f-read);animation:ndFd .35s ease-out}.pv button{font-family:inherit;cursor:pointer;min-height:0}" +
    ".pv-n{display:flex;gap:3px;margin:0 0 8px;}.pv .pv-n button{flex:1 1 auto;height:32px;padding:0 3px;border:0;border-radius:8px;background:color-mix(in srgb,var(--ink) 7%,var(--surface));color:var(--ink);font-size:clamp(10px,1.12cqw,14px);font-weight:600;letter-spacing:-.15px;white-space:nowrap;transition:background .25s,color .25s}.pv .pv-n button.on{background:var(--pa);color:var(--nd-on,var(--surface))}" +
    ".pv-b{position:relative}.pv-t{display:grid;grid-template-columns:20px repeat(18,minmax(0,1fr));grid-template-rows:20px repeat(7,var(--ph)) 6px repeat(2,var(--ph));gap:3px}.pv .pv-c{position:relative;display:grid;align-content:center;justify-items:center;min-width:0;padding:0;border:0;border-radius:6px;color:var(--ink);background:none;transition:background-color .45s ease var(--d),color .3s ease var(--d);isolation:isolate}.pv-c b{font-size:clamp(16px,2.5vh,22px);line-height:1.15;font-weight:700}.pv-c small{font-size:12px;line-height:1.2;font-weight:500;white-space:nowrap;color:inherit}.pv .pv-c.no{box-shadow:inset 0 0 0 1px var(--line);color:var(--ink2)}.pv .pv-c:is(:hover,:focus-visible){outline:2.5px solid var(--ink);outline-offset:-1px;z-index:2}.pv .pv-c.hi{box-shadow:0 0 0 2px var(--surface),0 0 0 4.5px var(--ink);z-index:1}" +
    ".pv-c u{display:none}.pv[data-id=rad] .pv-c{background:color-mix(in srgb,var(--ink) 4%,var(--surface))}.pv[data-id=rad] .pv-c u{display:block;position:absolute;z-index:-1;left:50%;top:50%;width:calc(min(var(--ph),5cqw)*var(--r,0));height:calc(min(var(--ph),5cqw)*var(--r,0));transform:translate(-50%,-50%);border-radius:50%;opacity:.62;transition:width .5s,height .5s}.pv[data-id=val] .pv-c small{font-size:13px;letter-spacing:-.6px;line-height:.9}" +
    ".pv-ah,.pv-av{display:flex;align-items:center;justify-content:center;font-size:12.5px;font-weight:600;color:var(--ink);background:linear-gradient(90deg,color-mix(in srgb,var(--pa) 12%,transparent),color-mix(in srgb,var(--pa) 55%,var(--surface)))}.pv-ah{grid-area:1/2/2/20;clip-path:polygon(0 0,calc(100% - 12px) 0,100% 50%,calc(100% - 12px) 100%,0 100%)}.pv-ah.r{background:linear-gradient(270deg,color-mix(in srgb,var(--pa) 12%,transparent),color-mix(in srgb,var(--pa) 55%,var(--surface)))}.pv-av{grid-area:2/1/9/2;background:linear-gradient(180deg,color-mix(in srgb,var(--pa) 12%,transparent),color-mix(in srgb,var(--pa) 55%,var(--surface)));clip-path:polygon(0 0,100% 0,100% calc(100% - 12px),50% 100%,0 calc(100% - 12px))}.pv-av span{writing-mode:vertical-rl}.pv-av.r{background:linear-gradient(0deg,color-mix(in srgb,var(--pa) 12%,transparent),color-mix(in srgb,var(--pa) 55%,var(--surface)))}.pv-ah.z,.pv-av.z{background:none;clip-path:none;color:var(--ink2);font-weight:400}" +
    ".pv-p{min-width:0}.pv[data-v=map] .pv-p{position:absolute;z-index:2;left:calc(20px + (100% - 20px)/18*2 + 10px);width:calc((100% - 20px)/18*10 - 16px);top:26px;height:calc(var(--ph)*3);display:flex;flex-direction:column;justify-content:space-between;gap:3px}.pv-h{display:flex;align-items:center;gap:10px}.pv .pv-h h2{margin:0!important;padding:0!important;border:0!important;font:700 19px/1.2 var(--f-read)!important;letter-spacing:-.2px!important;color:var(--ink);flex:1;min-width:0}.pv-v{display:flex;padding:2px;border-radius:8px;background:color-mix(in srgb,var(--ink) 9%,var(--surface))}.pv .pv-v button{height:26px;padding:0 10px;border:0;border-radius:6px;background:none;color:var(--ink);font-size:13px;font-weight:600}.pv .pv-v button.on{background:var(--pa);color:var(--nd-on,var(--surface))}.pv .pv-x{width:30px;height:30px;padding:0;border:0;border-radius:8px;background:color-mix(in srgb,var(--ink) 9%,var(--surface));color:var(--ink);font-size:13px}" +
    ".pv-s{display:flex;align-items:center;gap:8px;font-size:12.5px;font-weight:600;white-space:nowrap}.pv-s i{flex:1;height:10px;border-radius:5px}.pv-e{display:grid;grid-template-columns:1fr 1fr;gap:4px 16px}.pv .pv-e p{margin:0;font-size:12.5px;line-height:1.35}.pv .pv-r{display:flex;gap:16px;margin:0;font-size:13.5px;line-height:1.3;white-space:nowrap}.pv .pv-r:not(:has(span)){display:block}.pv[data-v=map] .pv-o{display:none}" +
    ".pv:not([data-v=map]) .pv-b{display:grid;grid-template-columns:292px minmax(0,1fr);gap:20px;height:calc(var(--ph)*9 + 56px);min-height:430px}.pv:not([data-v=map]) .pv-p{display:flex;flex-direction:column;gap:14px;padding:4px 0}.pv:not([data-v=map]) .pv-h{flex-wrap:wrap}.pv:not([data-v=map]) .pv-h h2{flex:1 0 100%;font-size:23px!important}.pv:not([data-v=map]) .pv-x{margin-left:auto}.pv:not([data-v=map]) .pv-e{grid-template-columns:1fr;gap:10px}.pv:not([data-v=map]) .pv-e p{font-size:14.5px;line-height:1.45}.pv:not([data-v=map]) .pv-r{flex-direction:column;gap:3px;font-size:15px;white-space:normal;min-height:42px}" +
    ".pv-3{position:relative;min-width:0}.pv-3 canvas{position:absolute;inset:0;width:100%;height:100%;cursor:grab;touch-action:pan-y}.pv-3 div{position:absolute;right:0;top:0;display:flex;gap:4px}.pv .pv-3 button{width:34px;height:34px;border:0;border-radius:9px;background:color-mix(in srgb,var(--ink) 9%,var(--surface));color:var(--ink);font-size:17px;padding:0}" +
    ".pv-g{min-width:0;height:100%;cursor:crosshair}.pv-g svg{display:block}.pv-g rect{fill:color-mix(in srgb,var(--ink) 3%,var(--surface))}.pv-g rect.o{fill:color-mix(in srgb,var(--ink) 9%,var(--surface))}.pv-g text{font:500 12.5px var(--f-read);fill:var(--ink2)}.pv-g .p,.pv-g .e{text-anchor:middle}.pv-g .y{text-anchor:end}.pv-g .e{font-weight:700;font-size:13px;fill:var(--ink)}.pv-g .k{stroke:var(--line);stroke-width:1}.pv-g .c{fill:none;stroke-width:2;stroke-linejoin:round;stroke-dasharray:1;animation:pvl 1.2s ease-out}.pv-g .q{opacity:0;pointer-events:none}.pv-g .q path{stroke:var(--ink);stroke-width:1;stroke-dasharray:3 3}.pv-g .q circle{fill:none;stroke:var(--ink);stroke-width:2}@keyframes pvl{from{stroke-dashoffset:1}to{stroke-dashoffset:0}}@media(max-width:1299px){.pv{--ph:clamp(44px,calc((100vh - 238px)/9),80px)}.pv-n{flex-wrap:wrap}.pv .pv-n button{font-size:12.5px;padding:0 9px}.pv .pv-e p{font-size:11.5px;line-height:1.28}.pv .pv-h h2{font-size:17px!important}.pv .pv-r{font-size:12.5px}}@media(prefers-reduced-motion:reduce){.pv,.pv *{animation:none!important;transition:none!important}}.look-calm :is(.pv,.pv *){animation:none!important;transition:none!important}"; document.head.appendChild(st);
  function run() { if (!MQ.matches || !/^#elements/.test(location.hash)) return; var P = q("#pt.tr-on"), s = q("#trsel"); if (P && s && s.value) { var id = s.value; setTrend(q("#main"), "", false); open(id); } }
  var n = 0; (function w(i) { var M = document.getElementById("main"); if (!M || typeof TR_RAD === "undefined" || typeof TRENDS === "undefined") { if (i < 400) setTimeout(function () { w(i + 1); }, 50); return; } new MutationObserver(function () { if (!n) n = requestAnimationFrame(function () { n = 0; run(); }); }).observe(M, { childList: true, subtree: true }); run(); })(0);
  window.CHB_PV = { open: open, close: close, list: L.map(function (p) { return [p.id, p.n]; }) };
})();
/* ELPV-END */