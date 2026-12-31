/* LECTFP-BEGIN */
/* chembilim · V315: «еркін бет» қаңқасы (window.CHB_FP). Ортақ рамка жоқ: әр бет 1600 × 900 өрісте өз нысанынан құралады.
   page({k, t, min, note, n, D(), H(), run(root, {port, still, go}) → {set(st, first), stop()}, prt, sst, c, bg}).
   D — кең экран, H — телефон. data-a="2" — 2-қадамнан бастап, data-o="1-3" — тек сол қадамдарда көрінеді; data-st — қадамға, data-k — бетке өтеді.
   Мәтіннің шығуы: up, dn, lt, rt, pop, wr, wl, wd, bl. */
(function () {
  if (window.CHB_FP) return;
  var RM = matchMedia("(prefers-reduced-motion:reduce)");
  var I = { bur: "img/6d8b05951420f4.webp", flask: "img/6f1afcc45f2817.webp", liq: "img/086afc6259d2e4.webp", bal: "img/6ce59521eee4d8.webp", prism: "img/a386f9793d572a.webp", volt: "img/414aa80a0fe379.webp", beaker: "img/f4596e5dee6b5a.webp", col: "img/8d651aed206a45.webp", nmr: "img/4dbbe1c913b17e.webp", titr: "img/c9eb6a5fe5f80a.webp", gas: "img/365afac79d6836.webp", drop: "img/f5033bac4d2a59.webp", hot: "img/c4aac90aeea72b.webp", filt: "img/4190e393664a1b.webp", wash: "img/3699fe03623703.webp", oven: "img/5e420673b0520d.webp", abal: "img/cdb55cac025d35.webp" };
  function each(l, f) { Array.prototype.forEach.call(l, f); }
  function A(x, y, w, h, c, at) { return '<div class="a ' + (c || "") + '" style="left:' + x + "px;top:" + y + "px;" + (w ? "width:" + w + "px" : "") + '" ' + (at || "") + ">" + h + "</div>"; }
  function IM(s, x, y, w, c, at) { return '<img class="a ' + (c || "") + '" src="' + (I[s] || s) + '" alt="" style="left:' + x + "px;top:" + y + "px;width:" + w + 'px" ' + (at || "") + ">"; }
  function H1(t, z) { return '<p class="h1" role="heading" aria-level="2"' + (z ? ' style="font-size:' + z + 'px"' : "") + ">" + t + "</p>"; }
  function FL(x, y, w, c, o, ref) { return '<span class="lx-fl a" data-r="' + (ref || "") + '" style="left:' + x + "px;top:" + y + "px;width:" + w + "px;--c:" + c + ";--o:" + o + '"><i></i><img src="' + I.flask + '" alt=""></span>'; }
  function SVG(vb, h, c, at) { return '<svg class="' + (c || "") + '" viewBox="' + vb + '" ' + (at || "") + ">" + h + "</svg>"; }
  function on(s, k) { var p = s.split("-"); return k >= +p[0] && k <= +(p[1] || p[0]); }
  function vis(r, k) { each(r.querySelectorAll("[data-a]"), function (e) { tg(e, k >= +e.getAttribute("data-a")); }); each(r.querySelectorAll("[data-o]"), function (e) { tg(e, on(e.getAttribute("data-o"), k)); }); each(r.querySelectorAll("[data-st]"), function (e) { if (e.tagName === "BUTTON") e.setAttribute("aria-pressed", +e.getAttribute("data-st") === k); }); }
  function tg(e, b) { e.classList.toggle("on", b); e.inert = !b; }
  function loop(f) { var id = 0, d = false, t0 = performance.now(), n = 0; (function L(t) { if (d) return; if (n++) f((t - t0) / 1000); id = requestAnimationFrame(L); })(); return function () { d = true; cancelAnimationFrame(id); }; }
  /* сан мен бірлік, «HCl-ді» секілді сөздер бөлінбейді */
  function nb(h) { return h.replace(/>([^<]+)(?=<)/g, function (_, t) { return ">" + t.replace(/(\d) (?=(?:М|мл|г|мкг|мг|нг|л|В|мВ|нм|мм|см|м|%|ммоль|моль|мин|тонна|°C)(?![а-яәіңғүұқөһ]))/g, "$1\u00a0").replace(/(\d\u00a0[а-яА-Яa-zA-Z%°/]+)-(?=[а-яәіңғүұқөһ])/g, "$1\u2060-\u2060").replace(/([AВc]) = (\d)/g, "$1\u00a0=\u00a0$2").replace(/ – /g, "\u00a0– ").replace(/([^\s<>]*[A-Za-z0-9⁰-₟⁺⁻₀-₉)\]]-[а-яәіңғүұқөһ]+[.,?!»]?)/g, '<span class="nw">$1</span>'); }); }
  function page(o) {
    return { k: o.k, t: o.t, min: o.min || 3, note: o.note || [], n: o.n || 0, free: 1, prt: o.prt, sst: o.sst, bg: o.bg,
      html: function (port) { return port ? '<div class="fp-p ' + (o.c || "") + '">' + nb(o.H()) + "</div>" : '<div class="fp-w ' + (o.c || "") + '">' + nb(o.D()) + "</div>"; },
      init: function (r, x) {
        var cur = 0, q = o.run ? o.run(r, { port: x.port, still: RM.matches, go: function (k) { go(k); } }) : null;
        function ap(k, first) { cur = k; vis(r, k); if (q && q.set) q.set(k, first); if (x.port) x.fit(); }
        function go(k) { if (x.port) ap(k); else x.to(k); }
        r.addEventListener("click", function (e) { var b = e.target.closest("[data-st],[data-k]"); if (!b || b.closest(".lc-t")) return; if (b.hasAttribute("data-k")) x.key(b.getAttribute("data-k")); else go(+b.getAttribute("data-st")); });
        if (x.port) ap(0, true); else x.onstep(ap); each(r.querySelectorAll("img"), function (m) { if (!m.complete) m.addEventListener("load", x.fit); });
        return function () { if (q && q.stop) q.stop(); };
      },
      still: function (r, k) { r.classList.add("fp-still"); vis(r, k); if (o.run) { var q = o.run(r, { still: true, pdf: true, go: function () {} }); if (q && q.set) q.set(k, true); if (q && q.stop) q.stop(); } } };
  }
  /* телефон: сурет пен мәтін кезектесіп, жоғарыдан төмен оқылады */
  function P(t, lead, L) { return '<div class="ph1">' + H1(t) + (lead ? "<p>" + lead + "</p>" : "") + "</div>" + L.map(function (b) { return typeof b === "string" ? b : '<div class="pb ' + (b.c || "") + '">' + (b.i ? '<img src="' + (I[b.i] || b.i) + '" alt="">' : "") + '<div><p class="h3">' + b.h + "</p>" + b.p + "</div></div>"; }).join(""); }
  function chips(L, c) { return '<div class="ch ' + (c || "") + '">' + L.map(function (x, i) { return '<button type="button" data-st="' + i + '">' + x + "</button>"; }).join("") + "</div>"; }
  window.CHB_FP = { page: page, A: A, IM: IM, H1: H1, FL: FL, SVG: SVG, P: P, chips: chips, loop: loop, each: each, I: I, R: function (r, k) { return r.querySelector('[data-r="' + k + '"]'); } };

  var st = document.createElement("style"); st.id = "lectfp-css"; st.textContent = `
.fp{--b:#2A6BDB;--d:#123E93;--p:#EAF2FF;--s:#CFE1FD;--ink:#0D2350;--ink2:#46598A;--o2:#C45408;--ln:#C3D6F5;position:relative;height:100%;min-height:inherit;color:var(--ink);font:600 24px/1.36 "CB Golos",var(--f-read);text-align:left;pointer-events:auto;overflow:hidden}
.fp-w{position:relative;width:1600px;height:900px;overflow:hidden;background:var(--p) url(img/1170bd4980bfff.svg) 0 0/600px}.fp-w.bl2,.fp-p.bl2{background:#2A6BDB url(img/1f82ae539af29c.svg) 0 0/600px;color:#fff}.fp-w.nt,.fp-p.nt{background:#0B1838;color:#fff}.fp-w.pp{background:#fff linear-gradient(#DCE8FB 1.5px,transparent 1.5px) 0 0/40px 40px;background-image:linear-gradient(#DCE8FB 1.5px,transparent 1.5px),linear-gradient(90deg,#DCE8FB 1.5px,transparent 1.5px);background-size:40px 40px}
.fp :is(p,li,span,b,i,em,u,a){margin:0;padding:0;font:inherit;line-height:inherit;color:inherit;max-width:none;text-decoration:none;letter-spacing:inherit;border:0}.fp :is(p,li,span,b,em,u,a){background:none}.fp :is(b,.b){font-weight:700}.fp em{color:var(--b);font-style:normal}.bl2 em,.nt em{color:#CFE3FF!important}.fp i{font-style:normal}
.fp img{display:block;max-width:none;max-height:none;border-radius:0;margin:0}.fp .a{position:absolute}.fp .w .m,.fp .nw{white-space:nowrap}
.fp p.h1{font:700 54px/1.08 "CB Golos",var(--f-read);letter-spacing:-.015em;text-wrap:balance}.fp p.h2{font:700 38px/1.14 "CB Golos",var(--f-read);text-wrap:balance}.fp p.h3{font:700 28px/1.18 "CB Golos",var(--f-read)}.fp p+p{margin-top:8px}.fp .g{color:var(--ink2)}.fp .fm{font-weight:700;color:var(--b);white-space:nowrap}.bl2 .g{color:#DCE9FF}.fp .fsr{font-size:16px;color:var(--ink2)}.bl2 .fsr,.nt .fsr{color:#CFE0FF}
.fp .sf{background:var(--p);box-shadow:0 0 16px 14px var(--p)}.bl2 .sf{background:#2A6BDB;box-shadow:0 0 16px 14px #2A6BDB}
.fp button{all:unset;box-sizing:border-box;cursor:pointer;font:inherit;color:inherit;-webkit-tap-highlight-color:transparent}.fp svg text{font-family:"CB Golos",var(--f-read);font-weight:700;fill:currentColor}
.fp .lx-fl{height:auto;margin:0}.fp .a.lx-fl{position:absolute}.fp .lx-fl>i{background:var(--c);transition:background-color .9s,opacity .9s}
.fp .ch{display:flex;gap:6px;flex-wrap:wrap}.fp .ch button{padding:9px 16px;border-radius:13px;font-size:20px;color:var(--ink2)}.fp .ch button:hover{background:var(--s)}.fp .ch button[aria-pressed=true]{background:var(--b);color:#fff}.nt .ch button{color:#CFE0FF}.nt .ch button:hover{background:#1C2F63}.nt .ch button[aria-pressed=true]{background:#fff;color:#0B1838}
.fp :is([data-a],[data-o]){opacity:0;pointer-events:none;transition:opacity .28s,transform .28s,clip-path .28s,filter .28s}.fp :is([data-a],[data-o]).on{opacity:1;pointer-events:auto;transform:none!important;filter:none!important;transition:opacity .5s var(--t,.15s),transform .75s var(--t,.15s) cubic-bezier(.2,.8,.2,1),clip-path .8s var(--t,.15s) cubic-bezier(.4,0,.2,1),filter .7s var(--t,.15s)}
.fp .up{transform:translateY(46px)}.fp .dn{transform:translateY(-46px)}.fp .lt{transform:translateX(-70px)}.fp .rt{transform:translateX(70px)}.fp .pop{transform:scale(.4)}.fp .bl{filter:blur(10px)}.fp .wr{clip-path:inset(-20px 100% -20px -20px)}.fp .wl{clip-path:inset(-20px -20px -20px 100%)}.fp .wd{clip-path:inset(-20px -20px 100% -20px)}.fp :is(.wr,.wl,.wd).on{clip-path:inset(-20px)}
.fp-still,.fp-still *,.fp-still *::before{transition:none!important;animation:none!important}
@media(prefers-reduced-motion:reduce){.fp *{transition:none!important;animation:none!important}}
@media(prefers-reduced-motion:no-preference){.fp.go{animation:fpin .5s cubic-bezier(.2,.7,.2,1)}.lc-old>.fp{animation:fpout .3s ease-in forwards!important}}@keyframes fpin{from{opacity:0;transform:scale(1.035)}}@keyframes fpout{to{opacity:0;transform:scale(.97)}}
#chb-lc .lc-stage .fp,#chb-lc .fp-w{overflow:visible}#chb-lc .fp-w::before{content:"";position:absolute;z-index:-1;left:-600px;right:-600px;top:-300px;bottom:-300px;background:inherit;background-position:0 300px}#chb-lc .fp-w{isolation:isolate}.lc-old .fp{pointer-events:none}.lc-th .fp,.lc-pg .fp{height:900px;contain:paint}#chb-lc .fp :is(button,a,input):focus-visible{outline:3px solid #F0812B;outline-offset:3px;border-radius:10px}
html body .fp input[type=range]{appearance:none;-webkit-appearance:none;background:none;height:48px;margin:0;padding:0;border:0;cursor:grab;touch-action:pan-y}html body .fp input[type=range]::-webkit-slider-runnable-track{height:7px;border-radius:4px;background:var(--b)}html body .fp input[type=range]::-webkit-slider-thumb{-webkit-appearance:none;box-sizing:border-box;width:42px!important;height:42px!important;border-radius:50%;margin-top:-18px;background:#fff!important;border:8px solid var(--b)!important}html body .fp input[type=range]::-moz-range-track{height:7px;border-radius:4px;background:var(--b)}html body .fp input[type=range]::-moz-range-thumb{width:28px;height:28px;border-radius:50%;background:#fff;border:8px solid var(--b)}
@keyframes fpd{to{stroke-dashoffset:-18}}.fp .dot{stroke:var(--b);stroke-width:5;fill:none;stroke-linecap:round;stroke-dasharray:1 17;animation:fpd 1.1s linear infinite}
/* телефон */
.port .fp{font-size:30px;height:auto}.fp-p{min-height:inherit;padding:36px 36px 70px;background:var(--p) url(img/1170bd4980bfff.svg) 0 0/600px;display:flex;flex-direction:column;gap:26px}.fp-p .ph1 p.h1{font-size:58px}.fp-p .ph1 p+p{margin-top:14px;color:var(--ink2)}.fp-p.bl2 .ph1 p+p,.fp-p.nt .ph1 p+p{color:#DCE9FF}
.fp-p .pb{display:flex;gap:26px;align-items:center;background:#fff;color:var(--ink);border-radius:30px;padding:26px 30px}.fp-p .pb>div{flex:1;min-width:0}.fp-p .pb>img{width:170px;max-height:250px;object-fit:contain}.fp-p .pb:nth-of-type(even)>img{order:2}.fp-p p.h3{font-size:36px;color:inherit}.fp-p .pb em{color:var(--b)!important}.fp-p .ch button{font-size:28px;padding:16px 22px;background:#fff;color:var(--ink)}.fp-p .ch button[aria-pressed=true]{background:var(--b);color:#fff}.fp-p.nt .ch button{background:#1C2F63;color:#fff}.fp-p.bl2 .ch button{background:#4A86F0;color:#fff}.fp-p:is(.nt,.bl2) .ch button[aria-pressed=true]{background:#fff;color:#0B1838}.fp-p .big{border-radius:30px;background:#fff;color:var(--ink);padding:26px 30px}.fp-p svg.gf{display:block;width:100%;height:auto}.fp-p .fsr{font-size:22px}.fp-p input[type=range]{width:100%;height:70px}
`;
  document.head.appendChild(st);
})();
/* LECTFP-END */