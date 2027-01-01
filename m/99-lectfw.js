/* LECTFW-BEGIN */
/* chembilim · V320: лекция беттерінің кең торы (CHB_FW). Бет ені терезеге қарай 1600–2240 бірлік аралығында кеңейеді, сондықтан шеттері бос қалмайды.
   Әр бетте: ғылыми тұжырым-тақырып, логотип пен сайт атауы, төменде дереккөз бен сайт сілтемесі. */
(function boot(n) {
  if (window.CHB_FW) return;
  if (!window.CHB_LECT || !window.CHB_FP || !window.CHB_TS) { if ((n || 0) < 600) setTimeout(function () { boot((n || 0) + 1); }, 50); return; }
  var F = CHB_FP, URL = "https://bekamngo23.github.io/chembilim/", NM = "bekamngo23.github.io/chembilim";
  function brand() { return '<a class="xw-l" href="' + URL + '" target="_blank" rel="noopener" aria-label="ChemBilim сайты"><img src="' + CHB_LOGO + '" alt=""><b>ChemBilim</b></a>'; }
  /* page({k, t, h: тақырып, c: түс, g: тордың CSS-і, b(): мазмұны, src: дереккөз, le: лекция аты, run(r,x) → {set, draw}}) */
  function page(o) {
    var run = o.run;
    o.D = function () { return (o.bgi ? '<img class="xw-b" src="' + o.bgi + '" alt="" style="' + (o.bgs || "") + '">' + (o.sh ? '<i class="xw-s" style="background:' + o.sh + '"></i>' : "") : "") + '<div class="xw-i"><header><div>' + (o.nh ? "" : F.H1(o.h || o.t, o.z || 46)) + (o.kk ? '<p class="xw-k">' + o.kk + "</p>" : "") + "</div>" + brand() + '</header><div class="xw-m" style="' + (o.g || "") + '">' + o.b() + "</div><footer><span>" + (o.le || "") + "</span><span>" + (o.src || "") + '</span><a href="' + URL + '" target="_blank" rel="noopener">' + NM + "</a></footer></div>"; };
    /* free: торсыз бет, b() абсолют орналасады, логотип пен дереккөз қалады */
    if (o.free) o.D = function () { return o.b() + brand().replace('class="xw-l"', 'class="xw-l xw-fl"') + '<div class="xw-ff"><span>' + (o.src || "") + '</span><a href="' + URL + '" target="_blank" rel="noopener">' + NM + "</a></div>"; };
    o.c = "xw " + (o.c || "");
    o.run = function (r, x) {
      var q = run ? run(r, x) || {} : {}, ro, st = q.stop; if (q.draw) { q.draw(); if (window.ResizeObserver && !x.pdf) { ro = new ResizeObserver(function () { q.draw(); }); ro.observe(r.querySelector(".xw-m") || r); } }
      q.stop = function () { if (ro) ro.disconnect(); if (st) st(); }; return q;
    };
    return F.page(o);
  }
  /* график: элементтің нақты өлшемімен салынады. o: {x:[a,b], y:[c,d], xt, yt, xl, yl, fx, fy, d(X, Y, box) → svg} */
  function plot(el, o) {
    var w = el.clientWidth || 900, h = el.clientHeight || 480, l = o.l == null ? 70 : o.l, r = o.r || 26, t = o.tp || 34, b = o.bt || 66, s = "", c = CHB_TS.c;
    function X(v) { return l + (v - o.x[0]) / (o.x[1] - o.x[0]) * (w - l - r); } function Y(v) { return h - b - (v - o.y[0]) / (o.y[1] - o.y[0]) * (h - b - t); }
    (o.yt || []).forEach(function (v) { s += '<path d="M' + l + " " + Y(v) + "H" + (w - r) + '" class="xg"/><text x="' + (l - 12) + '" y="' + (Y(v) + 7) + '" text-anchor="end" font-size="20">' + (o.fy ? o.fy(v) : c(v, v % 1 ? 1 : 0)) + "</text>"; });
    (o.xt || []).forEach(function (v) { s += '<path d="M' + X(v) + " " + (h - b) + 'v8" class="xa"/><text x="' + X(v) + '" y="' + (h - b + 31) + '" text-anchor="middle" font-size="20">' + (o.fx ? o.fx(v) : c(v, v % 1 ? 1 : 0)) + "</text>"; });
    s += '<path d="M' + l + " " + t + "V" + (h - b) + "H" + (w - r) + '" class="xa"/><text x="' + (w - r) + '" y="' + (h - 8) + '" text-anchor="end" font-size="20">' + (o.xl || "") + '</text><text x="' + (l + 10) + '" y="' + (t - 12) + '" font-size="20">' + (o.yl || "") + "</text>";
    el.innerHTML = '<svg width="' + w + '" height="' + h + '" viewBox="0 0 ' + w + " " + h + '">' + s + o.d(X, Y, { l: l, r: w - r, t: t, b: h - b }) + "</svg>";
  }
  function line(f, a, b, X, Y, n) { var s = "", i, x; n = n || 160; for (i = 0; i <= n; i++) { x = a + (b - a) * i / n; s += (i ? "L" : "M") + X(x).toFixed(1) + " " + Y(f(x)).toFixed(1); } return s; }
  function rng(ref, a, b, s, v, l) { return '<input type="range" data-r="' + ref + '" min="' + a + '" max="' + b + '" step="' + s + '" value="' + v + '" aria-label="' + l + '">'; }
  /* бұрынғы 1600×900 беттердегі логотиптің бос орны (1 – жоғарғы оң бұрыш); tools ішінде емес, қолмен тексерілген */
  var LG = {w1:[1,[14,798],[1478,798],1,[1478,798],1,1,[738,8],[1478,798],1,1,1,1,1,1],w2:[[1478,798],1,[8,660],[1478,798],1,[14,14],[14,14],[1478,798],1,[1478,798],[1478,798],[738,798],[1478,798],[1480,62],[1478,798],[738,8],[14,14],1,1,1,1],w3:[[14,14],1,1,1,1,1,1,1,1,1,1,1,1,1,1],w4:[1,1,1,[1478,798],[1478,798],1,[1478,798],1,[14,14],1,1,1,1,1],w5:[[1478,798],[1478,798],1,[1478,798],[14,798],1,1,[14,14],1,1,1,[738,798],1],w6:[1,1,[738,798],1,[14,14],1,1,1,1,1,1,1,1,1,1],w7:[1,1,1,1,1,1,1,1,1,1,[600,600],1,[1478,798],1],w9:[1,[1478,798],1,1,1,1,1,1,1,1,1,1,1,1,1],w10:[1,1,1,1,[1478,798],1,[1478,798],1,1,1,1,1,1],w11:[1,1,1,1,1,1,1,[1478,798],1,1,1,1,1,1],w12:[1,1,1,1,1,1,1,1,1,1,1,[1480,660],1,1],w13:[1,1,1,1,[1478,798],1,[8,192],1,1,1,1,1,1,1,1],w14:[1,1,1,1,1,1,1,1,1,1,1,1,1],w15:[1,1,1,1,1,1,1,[1478,798],1,1,1,1,[1478,798],1,1]};
  window.CHB_LG = function (id, i) { var p = LG[id] && LG[id][i]; if (!p) return ""; if (p === 1) p = [1478, 14]; return brand().replace('class="xw-l"', 'class="a xw-l" style="left:' + p[0] + "px;top:" + p[1] + 'px"'); };
  /* кенеп: stage(el, still, f(g, w, h, t, dt)) — бүкіл бетке, бірлігі беттің бірлігі; still болса бір кадр */
  function stage(el, still, f) {
    var g = el.getContext("2d"), last = 0;
    function fr(t) { var w = el.clientWidth || 1600, h = el.clientHeight || 900, q = 1.5; if (el.width !== Math.round(w * q)) { el.width = Math.round(w * q); el.height = Math.round(h * q); } g.setTransform(q, 0, 0, q, 0, 0); g.clearRect(0, 0, w, h); f(g, w, h, t, Math.min(.05, t - last)); last = t; }
    if (still) { fr(0); return { stop: function () {}, draw: function () { fr(0); } }; }
    return { stop: F.loop(fr), draw: function () {} };
  }
  window.CHB_FW = { stage: stage, page: page, plot: plot, line: line, rng: rng, brand: brand };

  var st = document.createElement("style"); st.id = "lectfw-css"; st.textContent = `
.fp-w.xw{container-type:inline-size;overflow:clip;width:100%;height:900px;font-size:25px}#chb-lc .lc-stage .fp-w.xw{overflow:visible}.fp-w.xw.wh{background:#fff;--p:#fff}
.xw-i{position:absolute;inset:0;padding:30px 56px 16px;display:flex;flex-direction:column}.xw-i header{display:flex;justify-content:space-between;align-items:flex-start;gap:40px;min-height:98px;flex:none}.xw-i footer span:nth-child(2){white-space:nowrap}.xw-i header>div{flex:1;min-width:0;padding-top:4px}.fp p+p.xw-k{font-size:25px;line-height:1.3;margin-top:6px;color:var(--ink2)}.xw:is(.nt,.bl2,.dk) .xw-k{color:#DCE8FF!important}
.fp a.xw-l{flex:none;display:flex;flex-direction:column;align-items:center;gap:3px;color:#0D2350;border-radius:18px}.xw-l img{width:62px;height:62px;object-fit:contain}.fp .xw-l b{font-size:19px;line-height:1.1}.xw:is(.nt,.bl2,.dk) a.xw-l{background:#fff;padding:7px 12px 9px;margin:-6px -8px 0 0}.xw:is(.nt,.bl2,.dk) .xw-l img{width:52px;height:52px}
.fp a.a.xw-l{position:absolute;z-index:4;width:108px;box-sizing:border-box;background:#ffffffeb;padding:6px 4px 7px}.a.xw-l img{width:50px;height:50px}.fp .a.xw-l b{font-size:17px}
.xw-m{flex:1;margin-top:14px;min-height:0;display:grid;gap:26px}.xw-m>*{min-width:0;min-height:0}
.xw-i footer{flex:none;height:42px;display:flex;gap:28px;align-items:flex-end;font-size:17px;color:var(--ink2)}.xw-i footer span:nth-child(2){flex:1;text-align:center}.fp .xw-i footer a:hover{text-decoration:underline}.xw:is(.nt,.bl2,.dk) footer{color:#DCE8FF}
.fp img.xw-b{position:absolute;left:0;top:0;width:100%;height:900px;object-fit:cover}.xw-s{position:absolute;inset:0}
.xw.dk{color:#fff;background:#0B1838}
.xc{background:#fff;color:var(--ink);border-radius:22px;padding:22px 28px}.xw.wh .xc{background:#EAF2FF}.fp li.xc{background:#fff}.fp .xw.wh li.xc{background:#EAF2FF}.xc.b{background:#2A6BDB!important;color:#fff}.xc.n{background:#0F2A66!important;color:#fff}.xc.s{background:#CFE1FD!important}:where(#chb-lc,#lc-print,.lc-s) .xv{display:flex;flex-direction:column;gap:20px}.xf{display:flex;flex-direction:column}.xj{justify-content:space-between}.xe{justify-content:center}
.fp .xn{font-weight:700;font-size:64px;line-height:1.08;letter-spacing:-.01em;white-space:nowrap}.fp .xm{font-weight:700;font-size:34px;line-height:1.3;white-space:nowrap}.fp .xq{font-size:21px;color:var(--ink2)}:is(.xc.b,.xc.n) .xq,.xw:is(.nt,.bl2,.dk) .xq{color:#DCE8FF}.xw:is(.nt,.bl2,.dk) .xc:not(.b,.n) .xq{color:var(--ink2)}
.fp .xt{width:100%;height:100%;border-collapse:separate;border-spacing:0;margin:0;background:#fff;color:var(--ink);border-radius:22px;overflow:hidden;display:table}.fp .xt :is(th,td),.fp .xt :is(th,td) *{font-family:"CB Golos",var(--f-read);font-size:25px!important;line-height:1.25!important}.fp .xt td{font-weight:600}.fp .xt :is(th,td){padding:10px 22px;text-align:left;border:0;border-bottom:2px solid #DCE8FB;background:none;color:inherit;vertical-align:middle}.fp .xt th{background:#CFE1FD;font-weight:700}.fp .xt tr:last-child td{border-bottom:0}.fp .xt :is(td,th):first-child{font-weight:700}.fp .xw.wh .xt{background:#EAF2FF}
.xp{position:relative}.xp svg{display:block;position:absolute;inset:0}.xp .xg{stroke:currentColor;stroke-opacity:.14;stroke-width:2}.xp .xa{stroke:currentColor;stroke-width:3;fill:none}
.fp .xb{padding:14px 24px;border-radius:16px;background:#fff;color:#0D2350;font-weight:700;text-align:center;transition:.25s}.fp .xb:hover{background:#D5E4FD}.fp .xb[aria-pressed=true]{background:#2A6BDB;color:#fff}.xc .xb:not([aria-pressed=true]),.wh .xb:not([aria-pressed=true]){background:#DCE9FE}.xr{display:flex;gap:14px;flex-wrap:wrap}
html body .fp .xw input[type=range]{width:100%;display:block;margin:26px 0 18px!important}.fp .xw:is(.nt,.bl2,.dk) input[type=range]::-webkit-slider-runnable-track{background:#8FB8FF!important}.fp .xw:is(.nt,.bl2,.dk) input[type=range]::-moz-range-track{background:#8FB8FF}
.fp .xo{list-style:none;counter-reset:x;display:flex;flex-direction:column;justify-content:space-between}.fp .xo>li{counter-increment:x;display:flex;gap:18px;align-items:baseline}.fp .xo>li::before{content:counter(x);font-weight:700;color:#2A6BDB;font-size:30px;min-width:24px}
.fp a.xw-fl{position:absolute;right:48px;top:26px;z-index:5;background:#ffffffeb;padding:8px 13px 9px}.xw-fl img{width:54px;height:54px}.xw-ff{position:absolute;left:56px;right:56px;bottom:14px;display:flex;justify-content:space-between;font-size:17px;color:var(--ink2);z-index:4}.xw:is(.nt,.bl2,.dk) .xw-ff{color:#DCE8FF}.fp canvas.xs{position:absolute;left:0;top:0;width:100%;height:900px}
.fp .xz{width:100%;height:100%;object-fit:contain}
`;
  document.head.appendChild(st);
})();
/* LECTFW-END */