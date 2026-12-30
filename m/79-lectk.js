/* LECTK-BEGIN */
/* chembilim · V309: ақшыл лекциялардың ортақ бөлшектері (window.CHB_LK): сандар, бөлшек, жүгірткі, стақан, график, өзін тексеру. */
(function () {
  var LK = window.CHB_LK = {};
  LK.c = function (x, d) { return Number(x).toFixed(d).replace(".", ",").replace(/^-/, "−"); };
  LK.lg = function (x) { return Math.log(x) / Math.LN10; };
  LK.q = function (r, s) { return r.querySelector(s); };
  LK.each = function (l, f) { Array.prototype.forEach.call(l, f); };
  LK.BL = "#3E74E6"; LK.BT = "#2C5FCF"; LK.OR = "#D9622B"; LK.OT = "#C9531D"; LK.MU = "#5F6F93"; LK.IN = "#1E2B4D";
  /* бөлшек: ca/cb — "A" (негіз түрі, көк) не "H" (қышқыл түрі, қызғылт сары) */
  LK.fr = function (a, b, ca, cb) { return '<span class="lk-f"><i' + (ca ? ' class="c' + ca + '"' : "") + ">" + a + "</i><i" + (cb ? ' class="c' + cb + '"' : "") + ">" + b + "</i></span>"; };
  LK.K = '<span class="lk-n">K<sub>a</sub></span>'; LK.PK = '<span class="lk-n">pK<sub>a</sub></span>';
  LK.sl = function (id, label, min, max, step, val, out) { return '<label class="cd lk-r"><span>' + label + '</span><input type="range" data-r="' + id + '" min="' + min + '" max="' + max + '" step="' + step + '" value="' + val + '" style="--p:' + (val - min) / (max - min) * 100 + '%"><b data-o="' + id + '">' + out + "</b></label>"; };
  LK.bind = function (root, id, f) { var e = LK.q(root, '[data-r="' + id + '"]'); e.addEventListener("input", function () { e.style.setProperty("--p", (e.value - e.min) / (e.max - e.min) * 100 + "%"); f(+e.value); }); return e; };
  LK.set = function (root, id, t) { LK.q(root, '[data-o="' + id + '"]').textContent = t; };
  LK.press = function (root, sel, cur) { LK.each(root.querySelectorAll(sel), function (b) { b.setAttribute("aria-pressed", String(b === cur)); }); };
  /* әмбебап индикатордың шартты түсі */
  LK.col = function (p) { var k = [[1, "#E2483D"], [3, "#F08A3C"], [4.8, "#F3BE45"], [7, "#6DBE7C"], [9.5, "#4C9FD8"], [13, "#6E5BC4"]], i; if (p <= 1) return k[0][1]; for (i = 1; i < k.length; i++) if (p <= k[i][0]) { var u = (p - k[i - 1][0]) / (k[i][0] - k[i - 1][0]), h = function (s) { return [1, 3, 5].map(function (j) { return parseInt(s.substr(j, 2), 16); }); }, a = h(k[i - 1][1]), b = h(k[i][1]); return "rgb(" + a.map(function (v, j) { return Math.round(v + (b[j] - v) * u); }).join(",") + ")"; } return k[5][1]; };
  LK.bk = function (n, name, ph) { return '<div class="lk-b" data-b="' + n + '"><b>pH ' + LK.c(ph, 2) + "</b><span>" + name + '</span><span class="lx-fl bk" style="--c:' + LK.col(ph) + ';--o:.5"><i data-m="img/2dc1dcff582526.webp"></i><img src="img/a7edac7b0b7d75.webp" alt=""></span></div>'; };
  LK.bkset = function (root, n, ph) { var e = LK.q(root, '[data-b="' + n + '"]'); LK.q(e, "b").textContent = "pH " + LK.c(ph, 2); LK.q(e, ".lx-fl").style.setProperty("--c", LK.col(ph)); };
  /* график: o = {W,H,x:[мин,макс,қадам],y:[…],xl,yd,xd, ln:[{f,c,t,at,dy}], pt:[[x,y,түс]], v:x, band:[a,b]} */
  LK.gr = function (o) {
    var L = 58, R = 18, T = 14, B = 52, W = o.W, H = o.H, X = function (x) { return L + (x - o.x[0]) / (o.x[1] - o.x[0]) * (W - L - R); }, Y = function (y) { return H - B - (y - o.y[0]) / (o.y[1] - o.y[0]) * (H - T - B); }, s = "", i, v;
    if (o.band) s += '<rect x="' + X(o.band[0]) + '" y="' + T + '" width="' + (X(o.band[1]) - X(o.band[0])) + '" height="' + (H - T - B) + '" fill="#E8F0FF"/>';
    for (i = 0; (v = o.y[0] + i * o.y[2]) <= o.y[1] + 1e-9; i++) s += '<path d="M' + L + " " + Y(v) + "H" + (W - R) + '" stroke="#E3EAF8" stroke-width="1.5"/><text x="' + (L - 12) + '" y="' + (Y(v) + 6) + '" text-anchor="end">' + LK.c(v, o.yd || 0) + "</text>";
    for (i = 0; (v = o.x[0] + i * o.x[2]) <= o.x[1] + 1e-9; i++) s += '<text x="' + X(v) + '" y="' + (H - B + 23) + '" text-anchor="middle">' + LK.c(v, o.xd || 0) + "</text>";
    s += '<text x="' + (W - R) + '" y="' + (H - 6) + '" text-anchor="end">' + o.xl + "</text>";
    o.ln.forEach(function (l) { var d = "", N = 240, k, x; for (k = 0; k <= N; k++) { x = o.x[0] + (o.x[1] - o.x[0]) * k / N; d += (k ? "L" : "M") + X(x).toFixed(1) + " " + Y(l.f(x)).toFixed(1); } s += '<path d="' + d + '" fill="none" stroke="' + l.c + '" stroke-width="4" stroke-linejoin="round"' + (l.da ? ' stroke-dasharray="7 7"' : "") + "/>"; if (l.t) s += '<text x="' + X(l.at) + '" y="' + (Y(l.f(l.at)) + (l.dy || -14)) + '" text-anchor="' + (l.an || "end") + '" style="fill:' + (l.ct || l.c) + '">' + l.t + "</text>"; });
    if (o.v != null) s += '<path d="M' + X(o.v) + " " + T + "V" + (H - B) + '" stroke="#9DB2DE" stroke-width="2" stroke-dasharray="5 6"/>';
    (o.pt || []).forEach(function (p) { s += '<circle cx="' + X(p[0]) + '" cy="' + Y(p[1]) + '" r="8" fill="#fff" stroke="' + p[2] + '" stroke-width="4"/>'; });
    return '<svg class="lk-g" viewBox="0 0 ' + W + " " + H + '" role="img" aria-label="' + (o.a || "График") + '">' + s + "</svg>";
  };
  /* «Бүгін не өтеміз?»: A = [{q: сұрақ, h: қысқа түсініктеме, i: слайд нөмірі (1-ден), m: минут}], O — сабақ соңындағы нәтижелер */
  LK.plan = function (A, O, end) { return '<div class="lk-p"><div class="lk-pl">' + A.map(function (x, k) { return '<button type="button" data-go="' + x.i + '"><i>' + (k + 1) + "</i><span><b>" + x.q + "</b><em>" + x.h + "</em></span><u>" + x.m + " мин</u></button>"; }).join("") + '</div><div class="co"><div class="cd lk-po"><p class="lb">Сабақ соңында сіз</p><ul>' + O.map(function (o) { return "<li>" + o + "</li>"; }).join("") + '</ul></div><div class="cd bl"><p class="lb">Басты сұрақ</p><p class="lk-pe">' + end + "</p></div></div></div>"; };
  LK.planOn = function (root, ctx) { root.addEventListener("click", function (e) { var b = e.target.closest("[data-go]"); if (b) ctx.go(+b.getAttribute("data-go") - 1); }); };
  /* өзін тексеру: Q = [{q, a:[…], r:дұрыс нөмір, w:түсіндірме}] */
  LK.quiz = function (Q) { return '<div class="lk-q">' + Q.map(function (x, i) { return '<div class="cd"><p class="lb">' + (i + 1) + '-сұрақ</p><p class="lk-t">' + x.q + '</p><div class="lk-a">' + x.a.map(function (a, j) { return '<button type="button" data-q="' + i + "-" + j + '">' + a + "</button>"; }).join("") + '</div><p class="lk-w" aria-live="polite">Жауабын таңдаңыз.</p></div>'; }).join("") + "</div>"; };
  LK.quizOn = function (root, Q) { root.addEventListener("click", function (e) { var b = e.target.closest("[data-q]"); if (!b) return; var k = b.getAttribute("data-q").split("-"), x = Q[+k[0]], ok = +k[1] === x.r, cd = b.closest(".cd"), w = LK.q(cd, ".lk-w"); if (ok) { LK.each(cd.querySelectorAll("button"), function (z) { z.disabled = z !== b; }); b.className = "lk-ok"; w.innerHTML = "<b>Дұрыс.</b> " + x.w; } else { b.className = "lk-no"; b.disabled = true; w.innerHTML = "<b>Қате.</b> Тағы бір рет ойланып көріңіз."; } }); };
  var st = document.createElement("style"); st.id = "lkit-css";
  st.textContent = `
.lk-g{display:block;width:100%;height:auto}.lt .lk-g text{font-size:17px;fill:#5F6F93}
.lk-b{text-align:center;width:300px}.lk-b>b{display:block;font-size:34px;line-height:1.1;font-variant-numeric:tabular-nums}.lk-b>span:not(.lx-fl){display:block;color:var(--ink2);font-size:18px;margin:4px 0 6px}
.lk-q{display:grid;grid-template-columns:repeat(3,1fr);gap:20px}.lk-q .cd{display:flex;flex-direction:column;padding:24px 28px}.lc-s .lk-t{font-size:24px;line-height:1.35;min-height:100px}.lk-a{display:grid;gap:14px;margin:14px 0 22px}.lc-s.lt .lk-a button{min-height:64px}.lc-s .lk-w{font-size:19px;line-height:1.4;color:var(--ink2);min-height:108px}.lk-w b{color:var(--ink)}
.lc-s .lk-a .lk-ok:disabled,.lc-s .lk-a .lk-ok{background:#E3F4E8;border-color:#5DAE77;color:#17502B;opacity:1}.lc-s .lk-a .lk-no:disabled{background:#FDECE4;border-color:#E9A384;color:#8A3512;opacity:1}
.lk-p{display:grid;grid-template-columns:1.5fr 1fr;gap:20px;height:100%}.lk-pl{display:grid;grid-auto-rows:minmax(0,1fr);gap:12px}.lc-s.lt .lk-pl button{display:grid;grid-template-columns:48px 1fr auto;gap:20px;align-items:center;text-align:left;padding:6px 26px 6px 22px;min-height:0;border-radius:20px;border-color:var(--line);font-weight:600}.lk-pl i{font:700 20px/48px var(--gf);width:48px;height:48px;border-radius:50%;background:var(--a2);color:#2C5FCF;text-align:center}.lk-pl b{display:block;font-size:25px;line-height:1.25}.lk-pl em{display:block;font-style:normal;font-size:18px;line-height:1.35;color:var(--ink2);margin-top:3px}.lk-pl u{text-decoration:none;font-size:18px;color:var(--ink2);white-space:nowrap}.lk-po{flex:1;display:flex;flex-direction:column;justify-content:center}.lc-s.lt .lk-po li{margin:12px 0!important;font-size:23px}.lc-s .lk-pe{font-size:26px;line-height:1.35}
.port .lk-p{grid-template-columns:minmax(0,1fr);height:auto}.port .lk-pl{grid-auto-rows:auto}.port .lc-s.lt .lk-pl button{padding:18px 20px}.port .lk-pl em,.port .lk-pl u{font-size:22px}.port .lk-q{grid-template-columns:1fr}.port .lc-s .lk-t,.port .lc-s .lk-w{min-height:0;font-size:26px}.port .lk-b{width:46%}.port .lk-b>span:not(.lx-fl){font-size:23px}
`;
  document.head.appendChild(st);
})();
/* LECTK-END */