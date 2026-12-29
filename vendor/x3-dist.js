/* chembilim · 3D түсіндірме: «Мұнай фракциялары» (V190, нөлден жаңа)
   Атмосфералық айдау қондырғысы (АТ): резервуар → сорғы → жылу алмастырғыш → электродегидратор → құбырлы пеш →
   ректификациялық колонна (тарелкалар, қалпақшалар, перетоктар) → ауамен салқындатқыш → флегма сыйымдылығы →
   бүйір стриппинг-колонналар → өнім резервуарлары. Мазут → вакуумдық айдауға.
   Дереккөздер: Penn State FSC 432 «Atmospheric and Vacuum Distillation Units»; J. Jechura, Colorado School of Mines,
   «Crude Units» (CBEN409); ҚР Энергетика министрлігі (зауыттар қуаты).
   Режимдер қозғалтқыштікі: Сырты · Ішкі · Сызба · Рентген · Химизм — өзгертілмейді. */
/* X3PROC — «Процесс» түріндегі 3D сахналардың ортақ шаблоны (V194):
   1) ашылғанда «Сырты» режимінде еркін қарау; камераны сахна тек «Ақпарат алу» басылғанда ғана басқарады;
      оған дейін режим ауысса да камера қозғалмайды;
   2) жылжыту: оң батырма / Shift + тарту, телефонда екі саусақ; дөңгелек — меңзерге қарай; екі рет басу — сол жерге ұшу; Q/E — биіктік;
   3) «Сызбалық ақпарат» батырмасы: әр бөліктің не екенін көрсететін сызықты жазулар (бір-бірінің үстіне шықпайды). */
(function () {
  if (window.X3PROC) return;
  window.X3PROC = function (ctx, S) {
    S = ctx.innerS || S; var F = S.free; if (!F) return null; var INN = !!S.inner;
    var T = ctx.T, C = ctx.R.domElement, host = null, tries = 0;
    function findHost() { return (ctx.box && ctx.box.closest && ctx.box.closest(".x3")) || (C.closest && C.closest(".x3")); }
    function cs() { return ctx.cs; }
    function clampTg(v) { v.x = Math.max(F.bx[0], Math.min(F.bx[1], v.x)); v.z = Math.max(F.bz[0], Math.min(F.bz[1], v.z)); v.y = Math.max(F.by[0], Math.min(F.by[1], v.y)); return v; }
    function overview() {
      var c = cs(); if (!c) return; var bw = ctx.box && ctx.box.clientWidth, bh = ctx.box && ctx.box.clientHeight, D = F.d * (bw && bh && bw / bh < 1.3 ? 1.45 : 1);
      c.goal = null; c.az = F.az; c.el = F.el; c.d = D; c.tg.fromArray(F.tg);
    }
    var sch = null, schOn = false, schEls = [], schSvg = null;
    function init() {
      host = findHost(); if (!host) { if (tries++ < 50) setTimeout(init, 20); return; }
      host.classList.add("x3-proc"); if (!INN) host.classList.add("x3-free");
      var bar = host.querySelector(".x3-bar");
      var go = document.createElement("button"); go.type = "button"; go.className = "x3-go";
      go.innerHTML = "<span>Ақпарат алу</span><small>" + S.steps.length + " кезең · әр бөлікте не болатыны</small>";
      if (bar && !INN) bar.appendChild(go);
      /* екі көрініс: «Технологиялық» (бүкіл қондырғы) · «Негізгі аппарат» (ішінде не болады) */
      var base = INN ? S.base : ctx.key, ik = base + "_in", XD = window.X3D, qb = host.querySelector(".x3-q");
      if (XD && XD[ik] && qb) {
        var vw = document.createElement("div"); vw.className = "x3-vw"; vw.setAttribute("role", "group"); vw.setAttribute("aria-label", "Көрініс");
        [[base, "Технологиялық", "Бүкіл қондырғы: шикізаттан өнімге дейін"], [ik, XD[ik].short || "Негізгі ақпарат", "Негізгі ақпарат: процестің қысқаша түсіндірмесі"]].forEach(function (o) {
          var b = document.createElement("button"); b.type = "button"; b.textContent = o[1]; b.title = o[2]; var on = o[0] === (INN ? ik : base); b.setAttribute("aria-pressed", on ? "true" : "false");
          b.onclick = function () { if (on) return; try { sessionStorage.setItem("x3sw", "1"); } catch (e) {} location.hash = "#explore/" + o[0]; };
          vw.appendChild(b);
        });
        qb.appendChild(vw); qb.classList.add("x3-qv");
        try { var pk = document.querySelector('.x3-pick a[href="#explore/' + base + '"]'); if (pk && INN) { pk.classList.add("on"); pk.setAttribute("aria-current", "page"); } } catch (e) {}
      }
      try { if (sessionStorage.getItem("x3sw")) { sessionStorage.removeItem("x3sw"); setTimeout(function () { var r = host.getBoundingClientRect(); window.scrollTo(0, Math.max(0, r.top + (window.pageYOffset || 0) - 72)); }, 30); } } catch (e) {}
      go.onclick = function () { host.classList.remove("x3-free"); if (ctx.mode) ctx.mode("real"); if (ctx.go) ctx.go(0); };
      var tools = host.querySelector(".x3-tools");
      var back = document.createElement("button"); back.type = "button"; back.className = "x3-b x3-txb x3-freeb"; back.innerHTML = '<span class="x3-ic" aria-hidden="true"><svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3v18M3 12h18M12 3l-3 3M12 3l3 3M12 21l-3-3M12 21l3-3M3 12l3-3M3 12l3 3M21 12l-3-3M21 12l-3 3"/></svg></span><span class="x3-bt">Еркін қарау</span>'; back.setAttribute("aria-label", "Еркін қарау"); back.title = "Кезеңдерді жасырып, қондырғыны өзің еркін қара";
      back.onclick = function () { host.classList.add("x3-free"); };
      var sb = document.createElement("button"); sb.type = "button"; sb.className = "x3-b x3-txb x3-schb"; sb.innerHTML = '<span class="x3-ic" aria-hidden="true"><svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="5" cy="18" r="2.2"/><path d="M6.8 16.4 12 9.5h9"/><path d="M14 5.5h7"/></svg></span><span class="x3-bt">Сызбалық ақпарат</span>'; sb.setAttribute("aria-label", "Сызбалық ақпарат"); sb.setAttribute("aria-pressed", "false"); sb.title = "Әр бөліктің не екенін көрсететін жазулар";
      sb.onclick = function () { schOn = !schOn; sb.setAttribute("aria-pressed", schOn); host.classList.toggle("x3-schon", schOn); if (sch) sch.hidden = !schOn; };
      if (tools) { if (!INN) tools.insertBefore(back, tools.firstChild); tools.insertBefore(sb, tools.firstChild); }
      var hint = host.querySelector(".x3-hint"); if (hint) hint.innerHTML = "Тартып айналдыр · <b>оң батырма / Shift + тарту — жылжыту</b> · дөңгелек — меңзерге қарай жақындау · <b>екі рет басу — сол жерге ұшу</b>";
      /* сызбалық жазулар қабаты */
      if (S.tags && S.tags.length && ctx.box) {
        sch = document.createElement("div"); sch.className = "x3-sch"; sch.hidden = true; sch.setAttribute("aria-hidden", "true");
        schSvg = document.createElementNS("http://www.w3.org/2000/svg", "svg"); sch.appendChild(schSvg);
        S.tags.forEach(function (q) { var d = document.createElement("div"); d.className = "x3-sc"; d.style.setProperty("--c", q.c || "#ffd54a"); d.innerHTML = "<b>" + q.t + "</b>" + (q.u ? "<small>" + q.u + "</small>" : ""); sch.appendChild(d); schEls.push({ q: q, el: d, v: new T.Vector3().fromArray(q.p) }); });
        ctx.box.appendChild(sch);
      }
      if (!INN) setTimeout(overview, 0);
      host.addEventListener("keydown", function (e) { if (e.target.closest && e.target.closest("input,select,textarea")) return; var k = (e.key || "").toLowerCase(), d = 40; if (k === "w" || k === "ц") panBy(0, d); else if (k === "s" || k === "ы") panBy(0, -d); else if (k === "a" || k === "ф") panBy(d, 0); else if (k === "d" || k === "в") panBy(-d, 0); else if (k === "e" || k === "у") { var c = cs(); if (c) { c.goal = null; c.tg.y += .4; clampTg(c.tg); } } else if (k === "q" || k === "й") { var c2 = cs(); if (c2) { c2.goal = null; c2.tg.y -= .4; clampTg(c2.tg); } } });
    }
    init();
    /* жылжыту */
    var pan = null, pts = {}, mid = null;
    function panBy(dx, dy) {
      var c = cs(); if (!c) return; c.goal = null;
      var cam = ctx.cam, r = new T.Vector3().setFromMatrixColumn(cam.matrixWorld, 0); r.y = 0; r.normalize();
      var f = new T.Vector3(); cam.getWorldDirection(f); f.y = 0; if (f.lengthSq() < 1e-6) f.set(0, 0, -1); f.normalize();
      var k = c.d * .0016; c.tg.addScaledVector(r, -dx * k).addScaledVector(f, dy * k); clampTg(c.tg);
    }
    C.addEventListener("contextmenu", function (e) { e.preventDefault(); });
    C.addEventListener("pointerdown", function (e) {
      pts[e.pointerId] = [e.clientX, e.clientY];
      if (e.pointerType === "mouse" && (e.button === 2 || e.shiftKey)) { pan = [e.clientX, e.clientY]; try { C.setPointerCapture(e.pointerId); } catch (x) {} e.stopImmediatePropagation(); }
      var k = Object.keys(pts); mid = k.length === 2 ? [(pts[k[0]][0] + pts[k[1]][0]) / 2, (pts[k[0]][1] + pts[k[1]][1]) / 2] : null;
    });
    C.addEventListener("pointermove", function (e) {
      if (pan) { panBy(e.clientX - pan[0], e.clientY - pan[1]); pan = [e.clientX, e.clientY]; e.stopImmediatePropagation(); return; }
      if (!pts[e.pointerId]) return; pts[e.pointerId] = [e.clientX, e.clientY];
      var k = Object.keys(pts); if (k.length === 2) { var m = [(pts[k[0]][0] + pts[k[1]][0]) / 2, (pts[k[0]][1] + pts[k[1]][1]) / 2]; if (mid) panBy(m[0] - mid[0], m[1] - mid[1]); mid = m; }
    });
    function up(e) { delete pts[e.pointerId]; mid = null; if (pan) { pan = null; e.stopImmediatePropagation(); } }
    C.addEventListener("pointerup", up); C.addEventListener("pointercancel", up);
    var rc = new T.Raycaster(), v2 = new T.Vector2();
    function hitAt(x, y) {
      var b = C.getBoundingClientRect(); v2.set((x - b.left) / b.width * 2 - 1, -((y - b.top) / b.height) * 2 + 1); rc.setFromCamera(v2, ctx.cam);
      var hs = rc.intersectObjects(ctx.scene.children, true);
      for (var i = 0; i < hs.length; i++) { var o = hs[i].object; if (o.isMesh && o.visible && !o.userData.keep && !(o.material && o.material.transparent && o.material.opacity < .3)) return hs[i].point; }
      var g = new T.Vector3(); return rc.ray.intersectPlane(new T.Plane(new T.Vector3(0, 1, 0), 0), g) ? g : null;
    }
    function flyTo(p, d) { var c = cs(); if (!c || !p) return; var tg = clampTg(p.clone()); c.goal = { az: c.az, el: c.el, d: Math.max(ctx.S0dmin || 2, d), tg: tg, a0: c.az, e0: c.el, d0: c.d, t0: c.tg.clone(), k: 0, dur: 1.1 }; }
    C.addEventListener("dblclick", function (e) { flyTo(hitAt(e.clientX, e.clientY), Math.min(cs() ? cs().d : 10, 7)); });
    var lastTap = 0; C.addEventListener("pointerup", function (e) { if (e.pointerType !== "touch") return; var n = Date.now(); if (n - lastTap < 320) flyTo(hitAt(e.clientX, e.clientY), Math.min(cs() ? cs().d : 10, 7)); lastTap = n; });
    C.addEventListener("wheel", function (e) { var c = cs(); if (!c || e.deltaY >= 0) return; var p = hitAt(e.clientX, e.clientY); if (!p) return; c.tg.lerp(p, Math.min(.25, -e.deltaY * .0012)); clampTg(c.tg); }, { passive: true });
    /* сызбалық жазуларды орналастыру: анкер нүкте → сызық → жазу; бір-бірінің үстіне шықпайды */
    var fr = 0, pv = new T.Vector3();
    function layout() {
      if (!sch || !schOn) return; var w = ctx.box.clientWidth, h = ctx.box.clientHeight; if (!w || !h) return;
      var items = [];
      schEls.forEach(function (o) { pv.copy(o.v).project(ctx.cam); var x = (pv.x + 1) / 2 * w, y = (1 - pv.y) / 2 * h, vis = pv.z < 1 && pv.z > -1 && x > 8 && x < w - 8 && y > 8 && y < h - 8; o.x = x; o.y = y; o.vis = vis; if (vis) items.push(o); else o.el.style.opacity = 0; });
      items.sort(function (a, b) { return a.y - b.y; });
      var RR = [], lines = "", nar = w < 560;
      items.forEach(function (o) {
        var ew = o.el.offsetWidth, eh = o.el.offsetHeight, left = o.x < w / 2, dx = (nar ? 26 : 46) * (left ? -1 : 1);
        var bx = left ? o.x + dx - ew : o.x + dx, by = o.y - eh - (nar ? 10 : 18), ok = false;
        for (var k = 0; k < 14; k++) {
          bx = Math.max(4, Math.min(w - ew - (nar ? 58 : 70), bx)); by = Math.max(4, Math.min(h - eh - 4, by));
          var hit = null; for (var i = 0; i < RR.length; i++) { var R = RR[i]; if (bx < R[0] + R[2] + 4 && bx + ew + 4 > R[0] && by < R[1] + R[3] + 4 && by + eh + 4 > R[1]) { hit = R; break; } }
          if (!hit) { ok = true; break; }
          if (k % 2 === 0) by = hit[1] + hit[3] + 6; else by = hit[1] - eh - 6;
          if (k > 5) bx = left ? hit[0] - ew - 8 : hit[0] + hit[2] + 8;
        }
        if (!ok) { o.el.style.opacity = 0; return; }
        RR.push([bx, by, ew, eh]); o.el.style.opacity = 1; o.el.style.transform = "translate(" + bx.toFixed(1) + "px," + by.toFixed(1) + "px)";
        var ex = bx + ew / 2 < o.x ? bx + ew : bx, ey = Math.max(by + 6, Math.min(by + eh - 6, o.y));
        lines += '<line x1="' + o.x.toFixed(1) + '" y1="' + o.y.toFixed(1) + '" x2="' + ex.toFixed(1) + '" y2="' + ey.toFixed(1) + '"/><circle cx="' + o.x.toFixed(1) + '" cy="' + o.y.toFixed(1) + '" r="3.5"/>';
      });
      schSvg.setAttribute("viewBox", "0 0 " + w + " " + h); schSvg.innerHTML = lines;
    }
    return { update: function () { if (schOn && (fr++ & 1) === 0) layout(); } };
  };
})();
/* X3K — «Процесс» сахналарына ортақ құрылыс жинағы (V195): материалдар, құбыр (ағынымен), жұмысшы, айналатындар,
   түтін, кезең белгілері (белдеу/шеңбер), ағынды ерекшелеу, режимдер бойынша көріну, Рентген температура тегтері. */
(function () {
  /* түтін/бу: жұмсақ спрайттар — ұлғайып, жоғары көтеріліп, біртіндеп сейіледі */
  window.X3SMOKE = function (ctx, x, y, z, opt) {
    opt = opt || {}; var T = ctx.T, N = Math.min(opt.n || 22, 36), g = new T.Group(), D = [];
    if (!window.X3SMOKE.tex || window.X3SMOKE.T !== T) {
      var c = document.createElement("canvas"); c.width = c.height = 128; var q = c.getContext("2d");
      for (var j = 0; j < 12; j++) { var cx = 64 + Math.sin(j * 2.3) * 16, cy = 64 + Math.cos(j * 1.7) * 16, r = 22 + (j * 13) % 22, gr = q.createRadialGradient(cx, cy, 0, cx, cy, r); gr.addColorStop(0, "rgba(255,255,255,.32)"); gr.addColorStop(1, "rgba(255,255,255,0)"); q.fillStyle = gr; q.fillRect(0, 0, 128, 128); }
      var t0 = new T.CanvasTexture(c); t0.encoding = T.sRGBEncoding; window.X3SMOKE.tex = t0; window.X3SMOKE.T = T;
    }
    var col = new T.Color(opt.col || 0xc9c9c9), sz = opt.size || 1, op = opt.op != null ? opt.op : .5;
    for (var i = 0; i < N; i++) { var m = new T.SpriteMaterial({ map: window.X3SMOKE.tex, color: col, transparent: true, depthWrite: false, opacity: 0 }); m.rotation = i * 1.3; var sp = new T.Sprite(m); sp.userData.keep = 1; sp.raycast = function () {}; g.add(sp); D.push({ sp: sp, k: i / N, x: Math.sin(i * 12.9898 + x) * .5, z: Math.cos(i * 78.233 + z) * .5, r: (i % 2 ? 1 : -1) * (.1 + (i % 5) * .04) }); }
    g.userData.keep = 1; g.renderOrder = 3; ctx.scene.add(g);
    var spread = opt.spread != null ? opt.spread : 1.6, drift = opt.drift != null ? opt.drift : 1.2, h = opt.h || 4, v = opt.v || .07;
    function update(dt) { if (!g.visible) return; dt = Math.min(dt || 0, .1); for (var i = 0; i < N; i++) { var d = D[i]; d.k += dt * v; if (d.k > 1) d.k -= 1; var k = d.k, e = Math.sqrt(k);
      d.sp.position.set(x + d.x * (.15 + e * spread) + k * drift, y + k * h, z + d.z * (.15 + e * spread));
      var sc = sz * (.35 + 2.2 * e); d.sp.scale.set(sc, sc, 1); d.sp.material.rotation += dt * d.r;
      d.sp.material.opacity = op * (k < .1 ? k / .1 : Math.pow(1 - (k - .1) / .9, 1.3)); } }
    update(0); return { obj: g, update: update };
  };
  /* «Негізгі аппарат» көрінісі: сол модель, бірақ камера мен кезеңдер негізгі аппараттың ішіне арналған */
  window.X3INNER = function (key, o) {
    var X = window.X3D, B = X && X[key]; if (!B || X[key + "_in"]) return;
    var D = {}; for (var k in B) D[k] = B[k];
    D.inner = 1; D.base = key; D.q = o.q; D.short = "Негізгі ақпарат"; D.mode0 = "real"; D.v2 = 1;
    /* кезеңдер: мәтіні алдыңғы нұсқадан; камера/белгі жаңа модельдегі сәйкес кезеңнен (ref) не өзінікі */
    D.steps = o.steps.map(function (st) { var c = { t: st.t, d: st.d }, r = st.ref != null ? B.steps[st.ref] : null; ["cam", "tg", "hl", "band", "fl"].forEach(function (f) { if (st[f] != null) c[f] = st[f]; else if (r && r[f] != null) c[f] = r[f]; }); return c; });
    D.labels = o.labels; D.tags = B.tags;
    D.free = {}; for (var f in B.free) D.free[f] = B.free[f];
    D.build = function (ctx) { ctx.innerS = D; return B.build(ctx); };
    X[key + "_in"] = D;
    /* бет «_in» кілтімен тікелей ашылса — модель анықталған соң қайта саламыз */
    setTimeout(function () { var c = window.X3CUR; if (/^#explore\/\w+_in\b/.test(location.hash) && location.hash.split("/")[1].split(/[?#]/)[0] === key + "_in" && (!c || c.key !== key + "_in") && typeof window.chbRR === "function") window.chbRR(); }, 0);
  };
  if (window.X3K) return;
  window.X3K = function (ctx, S, o) {
    S = ctx.innerS || S; o = o || {}; var T = ctx.T, s = ctx.scene, H = window.X3H, M = H.M, rep2 = H.rep2, rnd = H.rnd, cl = H.cl, K = { T: T, s: s, H: H, M: M, rep2: rep2, rnd: rnd, cl: cl };
    /* V292: жарық, аспан, жер, алыс көрініс — ортақ сапа қабатынан (x3-pro.js) */
    var Q = window.X3PRO, ST = K.st = Q.stage(ctx, o); K.Q = Q;
    K.P0 = Math.PI * .25; K.PL = Math.PI * 1.5;
    K.m = {
      steel: M({ color: 0x7d858d, metalness: .75, roughness: .42 }), dark: M({ color: 0x3e444a, metalness: .7, roughness: .5 }),
      conc: M({ color: 0xa7a39b, map: rep2(H.texConcrete(), 1, 1), roughness: .95, metalness: 0 }), yel: M({ color: 0xe5ad28, metalness: .3, roughness: .5 }),
      blue: M({ color: 0x4d6e8f, metalness: .5, roughness: .5 }), grate: M({ color: 0x5c6167, metalness: .6, roughness: .55, side: T.DoubleSide }),
      white: M({ color: 0xe8eaec, metalness: .2, roughness: .45 }), brick: M({ color: 0xffffff, map: rep2(H.texBrick(), 2, 2), roughness: .9 }),
      clad: M({ color: 0xd2d6da, map: rep2(H.texBrushed("clad-k", "#c4c9ce", "rgba(255,255,255,.22)"), 8, 4), metalness: .8, roughness: .32 }),
      shell: M({ color: 0x5b6168, map: rep2(H.texSteel(), 4, 4), metalness: .65, roughness: .5 }),
      glass: M({ color: 0xbfe3ff, metalness: .1, roughness: .05, transparent: true, opacity: .35 })
    };
    K.info = function (ob, t, d) { ob.traverse(function (x) { x.userData.info = [t, d]; }); return ob; };
    K.shadow = function (ob) { ob.traverse(function (x) { if (x.isMesh) { x.castShadow = true; x.receiveShadow = true; } }); return ob; };
    K.box = function (w, h, d, m, x, y, z, g) { var ob = new T.Mesh(new T.BoxGeometry(w, h, d), m); ob.position.set(x || 0, y || 0, z || 0); if (g) g.add(ob); return ob; };
    K.cyl = function (rt, rb, h, m, x, y, z, seg, g) { var ob = new T.Mesh(new T.CylinderGeometry(rt, rb, h, seg || 32), m); ob.position.set(x || 0, y || 0, z || 0); if (g) g.add(ob); return ob; };
    K.grp = function (x, y, z, parent) { var g = new T.Group(); g.position.set(x || 0, y || 0, z || 0); (parent || s).add(g); return g; };
    var LINES = [], PIPES = []; K.LINES = LINES;
    function mkPath(P, rr) {
      var path = new T.CurvePath();
      for (var i = 0; i < P.length - 1; i++) {
        var a = P[i], b = P[i + 1], dab = b.clone().sub(a), L = dab.length(); dab.normalize();
        var s0 = i === 0 ? a : a.clone().addScaledVector(dab, Math.min(rr, L / 2)), e0 = i === P.length - 2 ? b : b.clone().addScaledVector(dab, -Math.min(rr, L / 2));
        path.add(new T.LineCurve3(s0, e0));
        if (i < P.length - 2) { var c = P[i + 2], dbc = c.clone().sub(b); var Lb = dbc.length(); dbc.normalize(); path.add(new T.QuadraticBezierCurve3(e0, b, b.clone().addScaledVector(dbc, Math.min(rr, Lb / 2)))); }
      }
      return path;
    }
    K.pipe = function (ptsA, r, m, stream, g, speed) {
      var P = ptsA.map(function (p) { return new T.Vector3(p[0], p[1], p[2] || 0); }), rr = Math.min(.6, r * 3.5), path = mkPath(P, rr);
      var mesh = new T.Mesh(new T.TubeGeometry(path, Math.max(24, P.length * 18), r, 12, false), m || K.m.steel); mesh.castShadow = true; (g || s).add(mesh); if (!g || g === s) PIPES.push({ c: path, r: r });
      [0, 1].forEach(function (k) { var f = new T.Mesh(new T.CylinderGeometry(r * 1.4, r * 1.4, r * .45, 20), K.m.steel); f.position.copy(path.getPointAt(k)); f.quaternion.setFromUnitVectors(new T.Vector3(0, 1, 0), path.getTangentAt(k)); (g || s).add(f); });
      if (stream) { var pw = path; if (g && g !== s) { g.updateMatrixWorld(true); pw = mkPath(P.map(function (v) { return g.localToWorld(v.clone()); }), rr); } LINES.push({ c: pw, s: stream, L: pw.getLength(), v: speed || 1 }); }
      return mesh;
    };
    /* жұмысшы: fn(t) → [x,y,z]; suit: түсі; heat: жылу шағылыстыратын киім */
    var workers = [];
    K.worker = function (fn, suit, opt) {
      opt = opt || {}; var heat = opt.heat, g = new T.Group(), body = M({ color: heat ? 0xc8ccd0 : (suit || 0xe86a1c), roughness: heat ? .3 : .7, metalness: heat ? .6 : 0 }), skin = M({ color: 0xc98f6a, roughness: .8 }), helm = M({ color: opt.helm || 0xf2f2f2, roughness: .4 });
      var torso = new T.Mesh(new T.CapsuleGeometry(.11, .26, 4, 10), body); torso.position.y = .66; g.add(torso);
      if (!heat) { var refl = M({ color: 0xd9e05a, emissive: 0x606010, emissiveIntensity: .4, roughness: .5 }); var st = new T.Mesh(new T.CylinderGeometry(.115, .115, .04, 12), refl); st.position.y = .62; g.add(st); }
      var hd = new T.Mesh(new T.SphereGeometry(.085, 14, 10), heat ? M({ color: 0x2a3a4a, metalness: .8, roughness: .2 }) : skin); hd.position.y = .95; g.add(hd);
      var hm = new T.Mesh(new T.SphereGeometry(.098, 14, 8, 0, Math.PI * 2, 0, Math.PI / 2), helm); hm.position.y = .97; g.add(hm);
      var legs = [], arms = [];
      [-.055, .055].forEach(function (z) { var lp = new T.Group(); lp.position.set(0, .45, z); var lg = new T.Mesh(new T.CapsuleGeometry(.045, .3, 4, 8), heat ? body : M({ color: 0x2f3e5a, roughness: .8 })); lg.position.y = -.2; lp.add(lg); g.add(lp); legs.push(lp); var ap = new T.Group(); ap.position.set(0, .8, z * 2.4); var am = new T.Mesh(new T.CapsuleGeometry(.035, .24, 4, 8), body); am.position.y = -.16; ap.add(am); g.add(ap); arms.push(ap); });
      if (opt.tool) { var tl = new T.Mesh(new T.CylinderGeometry(.015, .015, 1.2, 6), K.m.steel); tl.rotation.z = Math.PI / 2 - .25; tl.position.set(.5, .62, 0); g.add(tl); }
      K.info(g, opt.title || "Оператор", opt.text || "Қондырғыны тәулік бойы бақылайды: температура, қысым, деңгейді тексереді. Каска мен арнайы киім міндетті.");
      g.traverse(function (x) { if (x.isMesh) x.castShadow = true; }); s.add(g); workers.push({ g: g, f: fn, legs: legs, arms: arms, t: workers.length * 3.3 }); return g;
    };
    var spinners = []; K.spin = function (ob, axis, sp) { spinners.push([ob, axis, sp]); };
    var frames = []; K.frame = function (fn) { frames.push(fn); };
    /* балқыма, су, жарқыл, ұшқын */
    K.melt = function (q) { var m = Q.melt(q || {}); frames.push(m.userData.tick); return m; };
    K.water = function (c, op, rx, ry, sp) { var m = Q.water(c, op, rx, ry, sp); frames.push(m.userData.tick); return m; };
    K.glow = function (p, size, col, op, g) { var q = Q.glow(ctx, p, size, col, op); (g || s).add(q); VIS.push([[q], "ext real"]); frames.push(function (dt, t) { q.material.opacity = op * (.88 + .12 * Math.sin(t * 7 + p[0])); }); return q; };
    K.sparks = function (q) { var k = Q.sparks(q); s.add(k.obj); frames.push(k.update); VIS.push([[k.obj], "ext real"]); return k.obj; };
    K.lamp = function (p, col, I, d) { var l = new T.PointLight(col, I, d, 1.5); l.position.fromArray(p); s.add(l); frames.push(function (dt, t) { l.intensity = I * (1 + .12 * Math.sin(t * 6) + .07 * Math.sin(t * 17)); }); return l; };
    var VIS = []; K.vis = function (obs, modes) { VIS.push([[].concat(obs), modes]); };
    K.smoke = function (x, y, z, opt) { var o = ST.smoke(x, y, z, opt); s.add(o.obj); frames.push(o.update); VIS.push([[o.obj], "ext real"]); return o.obj; };
    K.xtag = function (text, pos, col) { var c = document.createElement("canvas"); c.width = 256; c.height = 64; var x = c.getContext("2d"); x.fillStyle = "rgba(10,14,20,.75)"; if (x.roundRect) { x.beginPath(); x.roundRect(4, 8, 248, 48, 24); x.fill(); } else x.fillRect(4, 8, 248, 48); x.fillStyle = col || "#ffd60a"; x.font = "700 30px system-ui,sans-serif"; x.textAlign = "center"; x.textBaseline = "middle"; x.fillText(text, 128, 33); var t = new T.CanvasTexture(c); t.encoding = T.sRGBEncoding; var sp = new T.Sprite(new T.SpriteMaterial({ map: t, transparent: true, depthTest: false })); sp.scale.set(2.2, .55, 1); sp.position.fromArray(pos); sp.userData.keep = 1; sp.renderOrder = 6; sp.visible = false; s.add(sp); VIS.push([[sp], "xray"]); return sp; };
    K.heatTex = function (stops) { var cv = document.createElement("canvas"); cv.width = 4; cv.height = 256; var g = cv.getContext("2d"), gr = g.createLinearGradient(0, 0, 0, 256); stops.forEach(function (q) { gr.addColorStop(q[0], q[1]); }); g.fillStyle = gr; g.fillRect(0, 0, 4, 256); var t = new T.CanvasTexture(cv); t.encoding = T.sRGBEncoding; return t; };

    /* кенді-термиялық (доғалы) электр пеші: үш электрод, кесінді, шихта кесектері, шлак пен балқыма, доға жарығы */
    K.eaf = function (x, z, o2) {
      o2 = o2 || {}; var R = o2.r || 2.3, Hh = o2.h || 2.4, g = K.grp(x, 0, z), cut = [], full = [];
      var shellM = M({ color: 0x5b6168, map: rep2(H.texSteel(), 4, 2), metalness: .65, roughness: .5 });
      K.cyl(R + .3, R + .4, .5, K.m.conc, 0, .25, 0, 48, g);
      var sh = new T.Mesh(new T.CylinderGeometry(R, R, Hh, 56, 1, true, K.P0, K.PL), shellM); sh.position.y = .5 + Hh / 2; g.add(sh); cut.push(sh);
      var shF = K.cyl(R, R, Hh, shellM, 0, .5 + Hh / 2, 0, 56, g); full.push(shF);
      var lin = new T.Mesh(new T.CylinderGeometry(R - .3, R - .3, Hh - .1, 56, 1, true, K.P0, K.PL), M({ color: 0xffffff, map: rep2(H.texBrick(), 8, 2), roughness: .9, side: T.DoubleSide })); lin.position.y = .55 + Hh / 2; lin.userData.thin = 1; g.add(lin); cut.push(lin);
      var bot = new T.Mesh(new T.CylinderGeometry(R - .3, R - .3, .35, 56, 1, false, K.P0, K.PL), M({ color: 0x2a2a2c, roughness: .8, map: rep2(H.texConcrete(), 2, 2) })); bot.position.y = .68; g.add(bot); cut.push(bot);
      var metM = M({ color: o2.metalC || 0xd0d6dc, emissive: o2.metalE || 0xff6a10, emissiveIntensity: 1.1, metalness: .6, roughness: .3 });
      var MLT = [Q.melt({ dir: [.04, 0, .03], scale: 1.8, crust: .3, power: 1.2 }), Q.melt({ dir: [-.05, 0, .03], scale: 2.4, crust: .5, power: 1.3 })]; K.frame(function (dt) { MLT[0].userData.tick(dt); MLT[1].userData.tick(dt); });
      var metal = new T.Mesh(new T.CylinderGeometry(R - .32, R - .32, .35, 56, 1, false, K.P0, K.PL), MLT[0]); metal.position.y = 1.03; g.add(metal); cut.push(metal);
      var slagM = M({ color: 0xffb050, emissive: 0xff7010, emissiveIntensity: 1.3, roughness: .5 });
      var slag = new T.Mesh(new T.CylinderGeometry(R - .32, R - .32, .4, 56, 1, false, K.P0, K.PL), MLT[1]); slag.position.y = 1.4; g.add(slag); cut.push(slag);
      /* шихта кесектері: кесінді беттері мен үстіңгі конус */
      var lg = new T.DodecahedronGeometry(.09, 0), lm = M({ color: 0xffffff, roughness: .9 }), LP = [], cols = (o2.charge || [[0x9a8a70, .6], [0x2a2826, .3], [0xe8e4dc, .1]]).map(function (c) { return [new T.Color(c[0]).convertSRGBToLinear(), c[1]]; });
      function pick(r0) { var a = 0; for (var i = 0; i < cols.length; i++) { a += cols[i][1]; if (r0 <= a) return cols[i][0]; } return cols[0][0]; }
      var ii = 0;
      [K.P0 + .04, K.P0 + K.PL - .04].forEach(function (ang, side) { for (var y = 1.65; y < .5 + Hh + .2; y += .17) for (var rr = .1; rr < R - .38; rr += .17) { var dip = Math.max(0, .9 - rr) * .9; if (y > .5 + Hh + .2 - dip) continue; LP.push([rr * Math.sin(ang + (side ? -1 : 1) * .03 / Math.max(.3, rr)), y + (rnd(ii) - .5) * .05, rr * Math.cos(ang + (side ? -1 : 1) * .03 / Math.max(.3, rr)), rnd(ii + 7)]); ii++; } });
      for (var t2 = 0; t2 < 260; t2++) { var ff = Math.sqrt(rnd(t2 * 3.3)) * (R - .4), aa = K.P0 + .08 + rnd(t2 * 1.7) * (K.PL - .16), yy = .5 + Hh + .18 - Math.max(0, .9 - ff) * .9; LP.push([ff * Math.sin(aa), yy, ff * Math.cos(aa), rnd(t2 + 99)]); }
      var lumps = new T.InstancedMesh(lg, lm, LP.length), m4 = new T.Matrix4(), q4 = new T.Quaternion(), e4 = new T.Euler(), v4 = new T.Vector3(), s4 = new T.Vector3();
      LP.forEach(function (p, i) { e4.set(p[3] * 6, p[3] * 4, 0); q4.setFromEuler(e4); var sc = .8 + p[3] * .6; s4.set(sc, sc, sc); m4.compose(v4.set(p[0], p[1], p[2]), q4, s4); lumps.setMatrixAt(i, m4); lumps.setColorAt(i, pick(p[3])); });
      lumps.userData.keep = 1; g.add(lumps); cut.push(lumps);
      /* жабық күмбез + газ шығатын құбыр */
      var roofM = M({ color: 0x6a7076, metalness: .6, roughness: .5 });
      var roof = new T.Mesh(new T.CylinderGeometry(R * .55, R, .7, 56, 1, true), roofM); roof.position.y = .5 + Hh + .35; g.add(roof); full.push(roof);
      var roofC = new T.Mesh(new T.CylinderGeometry(R * .55, R, .7, 56, 1, true, K.P0, K.PL), roofM); roofC.position.y = .5 + Hh + .35; g.add(roofC); cut.push(roofC);
      /* электродтар */
      var elM = M({ color: 0x3a3a3c, roughness: .7, metalness: .3, map: rep2(H.texConcrete(), 1, 3) }), els = [], arcs = [];
      for (var e = 0; e < 3; e++) {
        var a = e / 3 * Math.PI * 2 + Math.PI / 2, ex = .85 * Math.sin(a), ez = .85 * Math.cos(a), eg = K.grp(ex, 0, ez, g);
        var el = K.cyl(.32, .32, 4.6, elM, 0, 2.0 + 2.3, 0, 24, eg); el.position.y = 1.75 + 2.3; els.push(eg);
        K.cyl(.42, .42, .4, M({ color: 0xc87533, metalness: .9, roughness: .3 }), 0, 4.6, 0, 20, eg);
        K.cyl(.36, .36, .7, K.m.steel, 0, 5.6, 0, 20, eg);
        var arc = H.glowSprite(ctx, 0xfff0c0, 1.6, .9); arc.position.y = 1.7; eg.add(arc); arc.userData.keep = 1; arcs.push(arc);
        var bus = K.pipe([[ex, 4.6, ez], [ex * 2.2, 5.2, ez * 2.2], [ex * 3.6 + (o2.tx || 0), 4.8, ez * 3.6]], .07, M({ color: 0xc87533, metalness: .9, roughness: .3 }), null, g);
        K.info(el, "Электрод", "Диаметрі үлкен көміртек электрод. Оның ұшынан шихта мен балқыма арқылы күшті ток өтіп, жылу бөледі. Электрод жанып қысқарады — сондықтан біртіндеп төмен жылжытылады.");
      }
      var lt = new T.PointLight(0xffa040, 3.5, 6, 1); lt.position.set(0, 1.9, .6); g.add(lt); cut.push(lt);
      K.vis(arcs, "real xray bp");
      K.frame(function (dt, t) { arcs.forEach(function (a2, i) { var q = .75 + .25 * Math.sin(t * 17 + i * 2.1) + .15 * Math.sin(t * 41 + i); a2.scale.set(1.6 * q, 1.6 * q, 1); a2.material.opacity = .6 + .3 * q; }); els.forEach(function (eg, i) { eg.position.y = .06 * Math.sin(t * .3 + i * 2); }); lt.intensity = 3 + .8 * Math.sin(t * 9); });
      /* шихта құбырлары (бункерден) */
      for (var c = 0; c < 6; c++) { var ca = c / 6 * Math.PI * 2 + .3, cx = 1.6 * Math.sin(ca), cz = 1.6 * Math.cos(ca); K.pipe([[cx, .5 + Hh + .6, cz], [cx * 1.3, 7.2, cz * 1.3]], .09, K.m.steel, "feed", g, .5); }
      K.cyl(2.6, 2.6, .2, K.m.grate, 0, 6.6, 0, 40, g);
      [[-2.4, -2.4], [2.4, -2.4], [-2.4, 2.4], [2.4, 2.4]].forEach(function (q) { K.box(.25, 7.2, .25, K.m.blue, q[0], 3.6, q[1], g); });
      var bins = K.grp(0, 0, 0, g); [[-1.4, -1.4], [1.4, -1.4], [-1.4, 1.4], [1.4, 1.4]].forEach(function (q) { K.cyl(.7, .25, 1.0, K.m.white, q[0], 7.6, q[1], 4, bins).rotation.y = Math.PI / 4; });
      K.shadow(g);
      K.info(shF, o2.name || "Кенді-термиялық электр пеші", o2.text || "Шихта (кен, кокс, кварцит) үш электрод арқылы өтетін токпен қыздырылады.");
      K.info(metal, o2.metalName || "Балқыма", o2.metalText || "");
      K.info(slag, "Шлак", o2.slagText || "Кальций силикаты (CaSiO₃) — жеңіл, металдың үстінде.");
      K.info(lumps, "Шихта", o2.chargeText || "Пешке тиелген шикізат кесектері. Электродтардың айналасында балқып, кратер түзеді.");
      return { g: g, cut: cut, full: full, metal: metal, slag: slag, els: els, R: R, H: Hh };
    };
    K.cutPair = function (cutObs, fullObs) { VIS.push([[].concat(cutObs), "real bp xray chem"]); VIS.push([[].concat(fullObs), "ext"]); };
    /* ағындар */
    var SCOL = o.scol || {}, PER = o.per || 22, flow = null, fc = null, cc = new T.Color();
    function setFlowEmph(list) { if (!flow) return; for (var li = 0; li < LINES.length; li++) { var on = !list || !list.length || list.indexOf(LINES[li].s) >= 0; cc.setHex(SCOL[LINES[li].s] || 0xffffff); if (!on) cc.multiplyScalar(.28); for (var pk = 0; pk < PER; pk++) { var j = (li * PER + pk) * 3; fc[j] = cc.r; fc[j + 1] = cc.g; fc[j + 2] = cc.b; } } flow.geometry.attributes.color.needsUpdate = true; }
    K.done = function (hooks) {
      hooks = hooks || {};
      /* V292: қозғалатын бөлшектерді анықтап (екі сәтті салыстыру), қалғанын болт, тігіс, сатымен жабдықтау */
      var MV = new Set(), M0 = new Map(), XO = new Set(), NX = new Set(); frames.forEach(function (f) { try { f(.001, 0); } catch (e) {} }); s.updateMatrixWorld(true); s.traverse(function (x) { if (x.isMesh) M0.set(x, x.matrixWorld.clone()); });
      frames.forEach(function (f) { try { f(.4, 3.7); } catch (e) {} }); spinners.forEach(function (q) { q[0].traverse(function (x) { MV.add(x); }); }); s.updateMatrixWorld(true); s.traverse(function (x) { var m = M0.get(x); if (m && !m.equals(x.matrixWorld)) MV.add(x); });
      workers.forEach(function (w) { w.g.traverse(function (x) { MV.add(x); }); }); VIS.forEach(function (q) { var e = q[1].split(" "); q[0].forEach(function (ob) { if (ob) ob.traverse(function (x) { if (e.indexOf("ext") < 0) NX.add(x); else if (e.indexOf("real") < 0) XO.add(x); }); }); });
      Q.dress(ctx, ST, { pipes: PIPES, skip: function (x) { return MV.has(x) || NX.has(x); }, extOnly: function (x) { return XO.has(x); }, noLadder: o.noLadder });
      if (LINES.length) { flow = H.pts(LINES.length * PER, o.flowSize || .18, ctx.glow); flow.userData.keep = 1; flow.material.depthTest = false; flow.renderOrder = 4; s.add(flow); fc = flow.geometry.attributes.color.array; setFlowEmph(null); VIS.push([[flow], "real bp xray"]); }
      VIS.push([workers.map(function (w) { return w.g; }), "ext real"]);
      /* кезең белгілері */
      var HLs = [];
      (S.steps || []).forEach(function (st) {
        var g = new T.Group(); g.visible = false; g.userData.keep = 1; s.add(g); var mats = [];
        (st.band || []).forEach(function (b) { /* [y0, y1, түс, x, z, радиус] */
          var bc = new T.Color(b[2]); bc.offsetHSL(0, .3, -.08); var x = b[3] || 0, z = b[4] || 0, r = b[5] || 1;
          var m = new T.MeshBasicMaterial({ color: bc, transparent: true, opacity: .3, side: T.DoubleSide, depthWrite: false });
          var c = new T.Mesh(new T.CylinderGeometry(r * .9, r * .9, b[1] - b[0], 64, 1, true, K.P0, K.PL), m); c.position.set(x, (b[0] + b[1]) / 2, z); c.userData.keep = 1; c.renderOrder = 3; g.add(c); mats.push([m, .2, .45]);
          [b[0], b[1]].forEach(function (yy) { var e = new T.Mesh(new T.TorusGeometry(r + .08, .05, 8, 64), new T.MeshBasicMaterial({ color: bc, transparent: true, opacity: .95, depthWrite: false })); e.rotation.x = Math.PI / 2; e.position.set(x, yy, z); e.userData.keep = 1; g.add(e); mats.push([e.material, .65, 1]); });
        });
        (st.hl || []).forEach(function (h) { var m = new T.MeshBasicMaterial({ color: 0xffd54a, transparent: true, opacity: .4, depthWrite: false, blending: T.AdditiveBlending, side: T.DoubleSide }); var r = new T.Mesh(new T.RingGeometry(h[2] * .92, h[2], 64), m); r.rotation.x = -Math.PI / 2; r.position.set(h[0], (h[3] || 0) + .05, h[1]); r.userData.keep = 1; g.add(r); mats.push([m, .25, .6]); });
        HLs.push({ g: g, m: mats, fl: st.fl || null });
      });
      var cur = -2, mode = "real";
      function freeOn() { var h = ctx.R.domElement.closest && ctx.R.domElement.closest(".x3"); return h && h.classList.contains("x3-free"); }
      ctx.v2 = 1; ctx.S0dmin = S.dmin; var PROC = window.X3PROC ? window.X3PROC(ctx, S) : null;
      var v3 = new T.Vector3();
      return {
        onMode: function (m) { mode = m; VIS.forEach(function (q) { var on = q[1].split(" ").indexOf(m) >= 0; q[0].forEach(function (ob) { if (ob) ob.visible = on; }); }); ST.mode(m); if (hooks.onMode) hooks.onMode(m); },
        update: function (dt, t, step) {
          if (PROC) PROC.update(mode);
          var st2 = freeOn() ? -1 : (step == null ? ctx.step : step);
          if (st2 !== cur) { cur = st2; HLs.forEach(function (h, i) { h.g.visible = i === st2; }); setFlowEmph(st2 >= 0 && HLs[st2] ? HLs[st2].fl : null); }
          if (cur >= 0 && HLs[cur]) { var pz = .5 + .5 * Math.sin(t * 2.4); HLs[cur].m.forEach(function (q) { q[0].opacity = q[1] + (q[2] - q[1]) * pz; }); }
          ST.tune.tick();
          spinners.forEach(function (q) { q[0].rotation[q[1]] += dt * q[2]; });
          if (flow && flow.visible) { var fp = flow.geometry.attributes.position.array; for (var l = 0; l < LINES.length; l++) { var Ln = LINES[l]; for (var pk = 0; pk < PER; pk++) { var u = ((((pk / PER) + t * .9 * Ln.v / Ln.L) % 1) + 1) % 1; Ln.c.getPointAt(u, v3); var jj = (l * PER + pk) * 3; fp[jj] = v3.x; fp[jj + 1] = v3.y; fp[jj + 2] = v3.z; } } flow.geometry.attributes.position.needsUpdate = true; }
          workers.forEach(function (w) { w.t += dt; var p = w.f(w.t), p2 = w.f(w.t + .05), dx = p2[0] - p[0], dz = p2[2] - p[2], mv = Math.hypot(dx, dz) > 1e-4; w.g.position.set(p[0], p[1], p[2]); if (mv) w.g.rotation.y = Math.atan2(dx, dz) - Math.PI / 2; else if (p[3] != null) w.g.rotation.y = p[3]; var sw = mv ? Math.sin(w.t * 7) * .55 : (p[4] ? Math.sin(w.t * 3) * .4 : 0); w.legs[0].rotation.z = mv ? sw : 0; w.legs[1].rotation.z = mv ? -sw : 0; w.arms[0].rotation.z = -sw * .7; w.arms[1].rotation.z = sw * .7; });
          frames.forEach(function (fn) { fn(dt, t, mode, cur); });
        }
      };
    };
    return K;
  };
})();

(function () {
  var X = window.X3D, H = window.X3H; if (!X || !H || !window.THREE) return;
  var old = X.dist || {};
  /* Фракциялар. ҚТ — қайнау температурасы (фракция шекаралары зауытқа қарай ±20 °C өзгереді) */
  var F = {
    gas: { n: "Газ", u: "C₁–C₄", c: 0xbfe0ff },
    ln: { n: "Жеңіл бензин", u: "C₅–C₆ · ҚТ 30–100 °C", c: 0xffe680 },
    hn: { n: "Ауыр бензин", u: "C₇–C₁₀ · ҚТ 100–180 °C", c: 0xffc94a },
    ke: { n: "Керосин", u: "C₁₀–C₁₄ · ҚТ 180–250 °C", c: 0xffa040 },
    di: { n: "Дизель отыны", u: "C₁₄–C₂₀ · ҚТ 250–350 °C", c: 0xe0782a },
    re: { n: "Мазут", u: "C₂₀-дан ауыр · ҚТ >350 °C", c: 0x7a4a26 },
    crude: { c: 0xb07a35 }, hot: { c: 0xff7a30 }, steam: { c: 0xeaf6ff }, water: { c: 0x4aa8ff }
  };
  /* Колоннадағы деңгейлер: 30 тарелка, жоғарыдан санағанда керосин ≈12-ден, дизель ≈18-ден, шикізат ≈27-ге (OU мысалы) */
  var Y = { top: 10.9, hn: 8.2, ke: 6.4, di: 4.8, flash: 2.3, bot: .9 };
  var R0 = 1.3, P0 = Math.PI * .25, PL = Math.PI * 1.5;
  function fr(lead, rows) { return lead + '<span class="x3-fr">' + rows.map(function (r) { return "<i>" + r[0] + "</i><b>" + r[1] + "</b>"; }).join("") + "</span>"; }
  var YLD = "жеңіл мұнайда, көлемі бойынша";

  X.dist = {
    q: "Мұнай фракциялары", theme: "warm", bg: ["#3b3029", "#0b0908"], fov: 34, exposure: 1.0, dmin: 1.6, dmax: 60,
    mode0: "ext", free: { az: .2, el: .13, d: 35, tg: [0, 5.2, 0], bx: [-18, 18], bz: [-9, 8], by: [0, 13] },
    tags: [
      { p: [0, Y.top - .35, .2], t: "Колонна басы · 120–130 °C", u: "газ пен жеңіл бензин буы шығады", c: "#8fc8ff", r: 15 },
      { p: [0, Y.hn, .2], t: "Ауыр бензин · ҚТ 100–180 °C", u: "C₇–C₁₀ · бүйірден алынады", c: "#ffc94a", r: 15 },
      { p: [0, Y.ke, .2], t: "Керосин · 190–200 °C", u: "≈12-тарелка · C₁₀–C₁₄ · ҚТ 180–250 °C", c: "#ffa040", r: 15 },
      { p: [0, Y.di, .2], t: "Дизель · 280–300 °C", u: "≈18-тарелка · C₁₄–C₂₀ · ҚТ 250–350 °C", c: "#e0782a", r: 15 },
      { p: [0, Y.flash, .2], t: "Шикізат кіреді · 340–370 °C", u: "≈27-тарелка · бу ↑ сұйық ↓", c: "#ff6a3a", r: 15 },
      { p: [0, 1.05, .2], t: "Мазут · 340–350 °C", u: "C₂₀-дан ауыр · ҚТ > 350 °C · су буы беріледі", c: "#b07040", r: 15 },
      { p: [-13.4, 3.4, -.4], t: "Шикі мұнай", u: "C₁ … C₅₀₊ көмірсутектер қоспасы", c: "#b07a35", r: 16 },
      { p: [-10.6, 2.6, -.2], t: "Жылу алмастырғыш", u: "мұнай 120–150 °C-қа дейін қызады", c: "#5b9bd5", r: 14 },
      { p: [-7.9, 2.5, -.2], t: "Электродегидратор", u: "4–10 % су + электр өрісі → тұз кетеді", c: "#4aa8ff", r: 14 },
      { p: [-5.2, 4.9, -.2], t: "Құбырлы пеш · 340–370 °C", u: "мұнайдың бір бөлігі буға айналады", c: "#ff7a30", r: 15 },
      { p: [4.9, 8.9, -.4], t: "Ауамен салқындатқыш", u: "бу 120–130 °C → сұйық ≈40–45 °C", c: "#8fc8ff", r: 14 },
      { p: [5.2, 5.4, 1.6], t: "Флегма сыйымдылығы", u: "газ ↑ · жеңіл бензин · су ↓", c: "#ffe680", r: 13 },
      { p: [3.9, 6.8, .9], t: "Керосин стриппері", u: "су буы жеңіл бөлігін айдайды", c: "#ffa040", r: 12, w: 1.9 },
      { p: [3.9, 4.0, .9], t: "Дизель стриппері", u: "тазарған дизель төменнен шығады", c: "#e0782a", r: 12, w: 1.9 },
      { p: [8.6, 3.9, -4], t: "Газ · C₁–C₄", u: "сұйытылған пропан-бутан", c: "#bfe0ff", r: 15 },
      { p: [12.9, 3.3, -4], t: "Бензин · Керосин · Дизель", u: "дайын өнім резервуарлары", c: "#ffc94a", r: 16 },
      { p: [-9.4, 1.6, 4.5], t: "Мазут → вакуумдық айдау", u: "майлау майлары, газойль, битум", c: "#b07040", r: 14 }
    ],
    kz: '<p>Қазақстанда үш ірі мұнай өңдеу зауыты бар: <b>Атырау</b> (1945 жылдан), <b>Павлодар</b> (1978) және <b>Шымкент</b> (1985). Үшеуі бірге жылына шамамен <b>18 млн тонна</b> мұнай өңдейді. Жаңарту жоспары бойынша Шымкент зауытының қуаты 6-дан 12 млн тоннаға, Павлодардікі 9 млн тоннаға, Атыраудікі 6,7 млн тоннаға дейін артады (ҚР Энергетика министрлігі).</p><p>Шикі мұнай <b>Теңіз, Қашаған, Қарашығанақ</b> кен орындарынан келеді. Әр зауыттың басты қондырғысы — осы атмосфералық айдау (АТ): мұнай алдымен осында фракцияларға бөлінеді.</p>',
    micro: old.micro,
    steps: [
      { t: "Шикі мұнай", d: "Мұнай — жүздеген <b>көмірсутектің</b> қоспасы: метаннан (C₁) бастап 50-ден астам көміртегі бар молекулаларға дейін. Олардың қайнау температурасы әртүрлі — айдау осыған негізделген. Мұнай резервуардан <b>сорғымен</b> қондырғыға беріледі.", cam: [-.5, .3, 14], tg: [-12, 1.4, 0], hl: [[-13.4, -.4, 2.3], [-11.9, 1.3, .9]], fl: ["crude"] },
      { t: "Жылу алмастырғыштар", d: "Суық мұнай қаптама ішіндегі жіңішке құбырлардан өтіп, колоннадан шыққан <b>ыстық өнімдердің жылуын</b> алады да, <b>120–150 °C</b>-қа дейін қызады. Пешке жұмсалатын отын осылай үнемделеді.", cam: [-.35, .25, 10], tg: [-10.4, 1.2, 0], hl: [[-10.6, -.2, 1.8]], fl: ["crude"] },
      { t: "Электродегидратор: тұзсыздандыру", d: "Мұнайға <b>4–10 % су</b> қосып, 100–150 °C-та күшті <b>электр өрісінен</b> өткізеді. Тұз еріген ұсақ су тамшылары бірігіп, ауырлап, түбіне шөгеді (көк қабат). Тұз қалса, құбырлар мен колонна тот басып, тесіледі.", cam: [-.2, .22, 9], tg: [-7.9, 1.3, 0], hl: [[-7.9, -.2, 1.9]], fl: ["crude"] },
      { t: "Құбырлы пеш: 340–370 °C", d: "Мұнай пештің ішіндегі иілген құбырлардан өтіп, жалынмен <b>340–370 °C</b>-қа дейін қызады. Бұдан ыстық қыздырмайды: ауыр молекулалар ыдырап (крекинг), құбырда кокс түзіледі. Мұнайдың едәуір бөлігі буға айналады.", cam: [-.25, .2, 12], tg: [-4.6, 2.6, 0], hl: [[-5.2, -.2, 1.9]], fl: ["hot"] },
      { t: "Колонна: булану аймағы және тарелкалар", d: "Бу мен сұйық қоспасы колоннаға төменнен, <b>27-тарелка</b> тұсынан кіреді (барлығы ≈30 тарелка). Бу жоғары көтеріліп, әр тарелкадағы сұйық арқылы <b>қалпақшалардан</b> көпіршіп өтеді, сұйық <b>перетоктармен</b> төмен ағады. Түбінде ≈340–350 °C, басында 120–130 °C: әр зат өз қайнау температурасына сай биіктікте сұйыққа айналады. Түбіне <b>су буы</b> беріледі — ол жеңіл заттарды жоғары айдайды.", cam: [.4, .14, 21], tg: [0, 6.2, 0], band: [[1.4, 3.1, 0xff7a30]], fl: ["hot", "steam"] },
      { t: "Газ", d: fr("Ең жеңіл молекулалар ешбір тарелкада сұйылмай, колоннаның басынан буымен шығады. Салқындатқыштан кейін флегма сыйымдылығында сұйылмаған бөлігі — газ.", [["Шығатын жері", "колонна басы → салқындатқыш → флегма сыйымдылығының жоғарғы жағы"], ["Температура", "колонна басында 120–130 °C, сыйымдылықта ≈40–45 °C"], ["Қайнау аралығы", "0 °C-тан төмен (қалыпты жағдайда газ)"], ["Көміртек саны", "C₁–C₄: метан, этан, пропан, бутан"], ["Қолданылуы", "пропан-бутан баллондары, мұнай химиясына шикізат, зауыт пештеріне отын"], ["Шығымы", "≈4 % — " + YLD]]), cam: [.7, .24, 19], tg: [4, 6.5, -.5], band: [[9.6, 11.3, F.gas.c]], hl: [[4.9, -.4, 1.9], [8.6, -4, 1.5]], fl: ["vap", "cond", "gas"] },
      { t: "Жеңіл бензин", d: fr("Салқындатқышта сұйылған бу флегма сыйымдылығында бензин мен суға бөлінеді. Бензиннің бір бөлігі <b>флегма</b> ретінде колонна басына қайта құйылады: ол көтерілген буды суытып, бөлінуді дәлдейді.", [["Шығатын жері", "флегма сыйымдылығы (сары қабат); су төмендегі «етікке» жиналады"], ["Температура", "≈40–45 °C (салқындатқыштан кейін)"], ["Қайнау аралығы", "30–100 °C"], ["Көміртек саны", "C₅–C₆"], ["Қолданылуы", "автобензин құрамы (изомерлеуден кейін), мұнай химиясына шикізат"], ["Шығымы", "жеңіл + ауыр бензин бірге ≈40 % — " + YLD + "; ауыр мұнайда ≈17 %"]]), cam: [.55, .22, 14], tg: [4.5, 4, 1], hl: [[5.2, 1.6, 1.6]], fl: ["cond", "ln", "reflux"] },
      { t: "Ауыр бензин", d: fr("Колоннаның жоғарғы бөлігінен, бүйірдегі келте құбырмен алынады.", [["Шығатын жері", "колоннаның жоғарғы бөлігі, бүйірден"], ["Температура", "колонна басы (120–130 °C) мен керосин тарелкасы (190–200 °C) аралығы"], ["Қайнау аралығы", "100–180 °C"], ["Көміртек саны", "C₇–C₁₀"], ["Қолданылуы", "каталитикалық риформинг → жоғары октанды бензин; бензол, толуол, ксилол"], ["Шығымы", "жеңіл бензинмен бірге ≈40 %"]]), cam: [.45, .12, 12], tg: [1, 8, 0], band: [[Y.hn - .4, Y.hn + .4, F.hn.c]], fl: ["hn"] },
      { t: "Керосин", d: fr("Колоннаның ортасынан алынып, бірден <b>стриппинг-колоннаға</b> түседі.", [["Шығатын жері", "≈12-тарелка (жоғарыдан санағанда)"], ["Температура", "190–200 °C"], ["Қайнау аралығы", "180–250 °C"], ["Көміртек саны", "C₁₀–C₁₄"], ["Қолданылуы", "реактивті ұшақ отыны, тұрмыстық керосин, еріткіш"], ["Шығымы", "≈12 % — " + YLD]]), cam: [.5, .12, 12], tg: [1.6, 5.6, 0], band: [[Y.ke - .4, Y.ke + .4, F.ke.c]], hl: [[2.9, .9, .9]], fl: ["ke"] },
      { t: "Дизель отыны", d: fr("Керосиннен төменірек, ыстығырақ тарелкадан алынады, ол да стриппинг-колоннадан өтеді.", [["Шығатын жері", "≈18-тарелка (жоғарыдан санағанда)"], ["Температура", "280–300 °C"], ["Қайнау аралығы", "250–350 °C"], ["Көміртек саны", "C₁₄–C₂₀"], ["Қолданылуы", "дизель отыны (күкірттен тазартқаннан кейін), жылыту отыны"], ["Шығымы", "≈23 % — " + YLD + "; ауыр мұнайда ≈28 %"]]), cam: [.5, .1, 12], tg: [1.6, 4, 0], band: [[Y.di - .4, Y.di + .4, F.di.c]], hl: [[2.9, .9, .9]], fl: ["di"] },
      { t: "Стриппинг: су буымен тазарту", d: "Бүйірден алынған керосин мен дизельде жеңіл заттар әлі бар: олар отынның <b>тұтану температурасын</b> төмендетеді. Сондықтан өнімді шағын <b>стриппинг-колоннада</b> астынан су буымен үрлейді. Бу жеңіл бөлігін алып, негізгі колоннаға қайтады, тазарған өнім төменнен шығады.", cam: [.75, .15, 10], tg: [2.9, 4, .9], hl: [[2.9, .9, 1.1]], fl: ["steam", "ke", "di"] },
      { t: "Мазут", d: fr("350 °C-қа дейін буланбаған ауыр бөлік колоннаның түбіне жиналады. Оны атмосфералық қысымда әрі қарай қыздыруға болмайды — ыдырайды.", [["Шығатын жері", "колоннаның түбі"], ["Температура", "340–350 °C"], ["Қайнау аралығы", "350 °C-тан жоғары"], ["Көміртек саны", "C₂₀-дан ауыр"], ["Қолданылуы", "вакуумдық айдау → вакуумдық газойль (крекинг шикізаты), майлау майлары, гудрон → битум; қазандық және кеме отыны"], ["Шығымы", "≈21 % — " + YLD + "; ауыр мұнайда ≈45 %"]]), cam: [.1, .25, 14], tg: [-1, 1.5, 1.5], band: [[.9, 2.0, 0xa0602a]], fl: ["re"] },
      { t: "Өнімдер", d: "Дайын фракциялар резервуарларға жиналады: газ — шарға, бензин, керосин және дизель — өз резервуарларына. Мазут вакуумдық айдауға кетеді. Шығымдар (жеңіл мұнай, көлемі бойынша): газ ≈4 %, бензин ≈40 %, керосин ≈12 %, дизель ≈23 %, мазут ≈21 % (Engineering ToolBox, орташа мәндер).", cam: [.08, .3, 34], tg: [2.2, 2.6, -1.5], hl: [[8.6, -4, 1.5], [11, -4, 1.1], [12.9, -4, 1.1], [14.8, -4, 1.1]] }
    ],
    labels: [
      { p: [-13.4, 2.7, -.4], t: "Шикі мұнай", u: "резервуар", o: [-40, -40], s: [0, 0] },
      { p: [-11.9, .6, 1.3], t: "Сорғы", u: "мұнайды айдайды", o: [40, 40], s: [0, 0] },
      { p: [-10.6, 1.7, -.2], t: "Жылу алмастырғыш", u: "мұнай 120–150 °C-қа дейін қызады", o: [-40, -50], s: [1, 1] },
      { p: [-7.9, 1.7, -.2], t: "Электродегидратор", u: "4–10 % су қосылады", o: [30, -60], s: [2, 2] },
      { p: [-7.9, .95, .2], t: "Тұзды су", u: "түбіне шөгеді", o: [-70, 40], s: [2, 2] },
      { p: [-5.2, 3.7, -.2], t: "Құбырлы пеш", u: "шығысында 340–370 °C", o: [-60, -40], s: [3, 3] },
      { p: [-5.2, .9, -.2], t: "Жанарғылар", u: "газ не мазут жағылады", o: [-80, 40], s: [3, 3] },
      { p: [-2.4, 2.4, -.2], t: "Буланған мұнай", u: "→ колоннаға", o: [20, 50], s: [3, 3] },
      { p: [0, Y.top - .3, 0], t: "Колонна басы", u: "120–130 °C", o: [-90, -10], s: [4, 4] },
      { p: [0, 6.2, 0], t: "≈30 тарелка", u: "бу ↑ · сұйық ↓", o: [-90, 10], s: [4, 4] },
      { p: [-.6, Y.flash, 0], t: "27-тарелка тұсы", u: "шикізат кіреді", o: [-100, 20], s: [4, 4] },
      { p: [-1.0, 1.5, .4], t: "Су буы", u: "түбіне беріледі", o: [-80, 50], s: [4, 11] },
      { p: [0, Y.top + .8, 0], t: "Бу 120–130 °C", u: "колоннаның басынан", o: [70, 10], s: [5, 5] },
      { p: [4.9, 7.8, -.4], t: "Ауамен салқындатқыш", u: "бу сұйылады", o: [50, -40], s: [5, 5] },
      { p: [5.2, 4.75, 1.6], t: "Газ шығады", u: "сыйымдылықтың жоғарғы жағы", o: [60, -40], s: [5, 5] },
      { p: [8.6, 3.2, -4], t: "Газ сақтағыш", u: "сұйытылған пропан-бутан", o: [40, -40], s: [5, 5] },
      { p: [5.2, 4.2, 1.6], t: F.ln.n, u: "≈40–45 °C", o: [70, -20], s: [6, 6] },
      { p: [5.8, 3.6, 1.6], t: "Су", u: "«етікке» жиналады", o: [70, 40], s: [6, 6] },
      { p: [2.0, 7.0, 1.1], t: "Флегма", u: "→ колонна басына", o: [-90, -30], s: [6, 6] },
      { p: [R0, Y.hn, .3], t: F.hn.n, u: "ҚТ 100–180 °C", o: [80, -30], s: [7, 7] },
      { p: [R0, Y.ke, .3], t: F.ke.n, u: "≈12-тарелка · 190–200 °C", o: [80, -30], s: [8, 8] },
      { p: [2.9, 5.1, .9], t: "Стриппинг-колонна", u: "керосин тазарады", o: [70, 30], s: [8, 8] },
      { p: [R0, Y.di, .3], t: F.di.n, u: "≈18-тарелка · 280–300 °C", o: [80, -30], s: [9, 9] },
      { p: [2.9, 2.25, .9], t: "Стриппинг-колонна", u: "дизель тазарады", o: [70, 30], s: [9, 9] },
      { p: [2.9, 5.1, .9], t: "Керосин стрипперi", u: "астынан су буы", o: [70, -30], s: [10, 10] },
      { p: [2.9, 2.25, .9], t: "Дизель стрипперi", u: "астынан су буы", o: [70, 30], s: [10, 10] },
      { p: [1.6, 7.1, .5], t: "Бу → колоннаға", u: "жеңіл бөлігімен", o: [-90, -30], s: [10, 10] },
      { p: [0, 1.2, R0 - .1], t: F.re.n, u: "түбі 340–350 °C", o: [60, 30], s: [11, 11] },
      { p: [-9.4, .9, 4.5], t: "Вакуумдық айдауға", u: "майлар, битум", o: [-30, -50], s: [11, 12] },
      { p: [8.6, 3.2, -4], t: "Газ", u: "шар тәрізді сақтағыш", o: [-90, -20], s: [12, 12] },
      { p: [12.9, 2.6, -4], t: "Өнім резервуарлары", u: "бензин · керосин · дизель", o: [-10, -90], s: [12, 12] }
    ],
    build: function (ctx) {
      var T = ctx.T, s = ctx.scene, M = H.M, rep2 = H.rep2, rnd = H.rnd, cl = H.cl;
      var Q = window.X3PRO, ST = Q.stage(ctx, { mood: "night", shadow: [-20, 20, 17, -10], pad: [38, 19, 0, 0] });

      /* ---- материалдар ---- */
      var clad = M({ color: 0xd2d6da, map: rep2(H.texBrushed("clad-d", "#c4c9ce", "rgba(255,255,255,.22)"), 10, 6), metalness: .8, roughness: .32 });
      var cladIn = M({ color: 0x6b6f73, metalness: .55, roughness: .55, side: T.BackSide });
      var steel = M({ color: 0x7d858d, metalness: .75, roughness: .42 }), dark = M({ color: 0x3e444a, metalness: .7, roughness: .5 });
      var paintG = M({ color: 0x5f7f6a, metalness: .35, roughness: .5 }), paintB = M({ color: 0x5b7a99, metalness: .35, roughness: .5 }), white = M({ color: 0xe8eaec, metalness: .2, roughness: .45 });
      var yel = M({ color: 0xe5ad28, metalness: .3, roughness: .5 }), conc = M({ color: 0xa7a39b, map: rep2(H.texConcrete(), 1, 1), roughness: .95, metalness: 0 });
      var grate = M({ color: 0x55595e, metalness: .65, roughness: .55 }), brick = M({ color: 0xffffff, map: rep2(H.texBrick(), 2, 2), roughness: .9 });
      var tubeHot = M({ color: 0x6a2a18, emissive: 0x5a1606, emissiveIntensity: .9, metalness: .6, roughness: .45 });
      function info(o, t, d) { o.traverse(function (x) { x.userData.info = [t, d]; }); return o; }
      function shadow(o) { o.traverse(function (x) { if (x.isMesh) { x.castShadow = true; x.receiveShadow = true; } }); return o; }
      function box(w, h, d, m, x, y, z) { var o = new T.Mesh(new T.BoxGeometry(w, h, d), m); o.position.set(x, y, z); return o; }
      function cyl(rt, rb, h, m, x, y, z, seg) { var o = new T.Mesh(new T.CylinderGeometry(rt, rb, h, seg || 32), m); o.position.set(x, y, z); return o; }
      function flange(r, m) { return new T.Mesh(new T.CylinderGeometry(r * 1.45, r * 1.45, r * .55, 24), m || steel); }

      /* ---- құбыр: түзу сызықтар, бұрыштары дөңгеленген; ағын бөлшектеріне қисық береді ---- */
      var LINES = [];
      function pipe(ptsA, r, m, stream, g) {
        var P = ptsA.map(function (p) { return new T.Vector3(p[0], p[1], p[2] || 0); }), path = new T.CurvePath(), rr = Math.min(.5, r * 4);
        for (var i = 0; i < P.length - 1; i++) {
          var a = P[i], b = P[i + 1], dab = b.clone().sub(a), L = dab.length(); dab.normalize();
          var s0 = i === 0 ? a : a.clone().addScaledVector(dab, Math.min(rr, L / 2)), e0 = i === P.length - 2 ? b : b.clone().addScaledVector(dab, -Math.min(rr, L / 2));
          path.add(new T.LineCurve3(s0, e0));
          if (i < P.length - 2) { var c = P[i + 2], dbc = c.clone().sub(b); var Lb = dbc.length(); dbc.normalize(); path.add(new T.QuadraticBezierCurve3(e0, b, b.clone().addScaledVector(dbc, Math.min(rr, Lb / 2)))); }
        }
        var mesh = new T.Mesh(new T.TubeGeometry(path, Math.max(24, P.length * 18), r, 12, false), m || steel); mesh.castShadow = true; (g || s).add(mesh);
        /* фланецтер: ұштарында */
        [0, 1].forEach(function (k) { var f = flange(r); var t0 = path.getPointAt(k), tg = path.getTangentAt(k); f.position.copy(t0); f.quaternion.setFromUnitVectors(new T.Vector3(0, 1, 0), tg); (g || s).add(f); });
        if (stream) LINES.push({ c: path, s: stream, L: path.getLength() });
        return mesh;
      }

      /* ================= 1. Шикі мұнай резервуары ================= */
      var tank = new T.Group(); s.add(tank); tank.position.set(-13.4, 0, -.4);
      tank.add(cyl(1.75, 1.75, .25, conc, 0, .12, 0, 48));
      var shell = cyl(1.6, 1.6, 2.3, M({ color: 0xdfe2e4, map: rep2(H.texBrushed("tank-w", "#dcdfe2", "rgba(255,255,255,.3)"), 6, 2), metalness: .35, roughness: .5 }), 0, 1.4, 0, 48); tank.add(shell);
      for (var ri = 0; ri < 4; ri++) tank.add(cyl(1.615, 1.615, .03, steel, 0, .5 + ri * .55, 0, 48));
      var roof = new T.Mesh(new T.SphereGeometry(1.75, 48, 10, 0, Math.PI * 2, 0, .38), white); roof.position.y = 1.0; tank.add(roof);
      /* бұрама баспалдақ */
      var stepM = M({ color: 0x9aa0a6, metalness: .6, roughness: .5 }); for (var si = 0; si < 22; si++) { var a = si / 22 * Math.PI * .9 + .4, st = box(.34, .035, .16, stepM, 1.8 * Math.cos(a), .35 + si * .11, 1.8 * Math.sin(a)); st.rotation.y = -a; tank.add(st); if (si % 3 === 0) tank.add(cyl(.012, .012, .5, yel, 1.97 * Math.cos(a), .6 + si * .11, 1.97 * Math.sin(a), 6)); }
      var hr = []; for (var hi = 0; hi <= 22; hi++) { var ah = hi / 22 * Math.PI * .9 + .4; hr.push(new T.Vector3(1.97 * Math.cos(ah), .85 + hi * .11, 1.97 * Math.sin(ah))); } tank.add(new T.Mesh(new T.TubeGeometry(new T.CatmullRomCurve3(hr), 60, .018, 6), yel));
      info(shadow(tank), "Шикі мұнай резервуары", "Кен орнынан құбыр арқылы келген мұнай осында жиналады. Ішінде мұнай буы жиналмауы үшін төбесі қалқымалы не күмбез тәрізді болады.");

      /* ================= 2. Сорғы (айналатын муфта) ================= */
      var spinners = [];
      function pump(x, z, col) {
        var g = new T.Group(); g.position.set(x, 0, z);
        g.add(box(1.3, .18, .55, conc, 0, .09, 0));
        g.add(box(1.1, .08, .45, dark, 0, .22, 0));
        var motor = cyl(.2, .2, .55, M({ color: col || 0x3f6fa8, metalness: .4, roughness: .45 }), -.25, .48, 0); motor.rotation.z = Math.PI / 2; g.add(motor);
        for (var k = 0; k < 8; k++) { var fin = box(.5, .02, .44, motor.material, -.25, .48, 0); fin.rotation.x = k * Math.PI / 8; g.add(fin); }
        var cas = new T.Mesh(new T.TorusGeometry(.17, .1, 12, 24), M({ color: 0xb33a2e, metalness: .4, roughness: .45 })); cas.position.set(.33, .46, 0); cas.rotation.y = Math.PI / 2; g.add(cas);
        var hub = cyl(.08, .08, .12, steel, .08, .48, 0); hub.rotation.z = Math.PI / 2; g.add(hub);
        var coup = new T.Group(); coup.position.set(.08, .48, 0); g.add(coup);
        [0, 1, 2].forEach(function (k) { var b2 = box(.13, .025, .2, yel, 0, 0, 0); b2.rotation.x = k * Math.PI / 3; coup.add(b2); });
        spinners.push([coup, "x", 18]); s.add(shadow(g));
        return info(g, "Сорғы", "Электр қозғалтқышы ортадан тепкіш сорғыны айналдырады. Сорғы мұнайды қысыммен келесі аппаратқа айдайды.");
      }
      pump(-11.9, 1.3); pump(4.2, 2.2, 0x4f7a5c); pump(.9, -1.7, 0x6a5a8a);

      /* ================= 3. Жылу алмастырғыштар (қаптама-құбырлы) ================= */
      var hx = new T.Group(); hx.position.set(-10.6, 0, -.2); s.add(hx);
      [.75, 1.65].forEach(function (yy, k) {
        var sh = cyl(.32, .32, 2.2, paintB, 0, yy, 0); sh.rotation.z = Math.PI / 2; hx.add(sh);
        var hd = cyl(.36, .36, .35, steel, -1.25, yy, 0); hd.rotation.z = Math.PI / 2; hx.add(hd);
        [-1.07, -1.43, 1.12].forEach(function (xx) { var f = flange(.3, steel); f.scale.set(1, .4, 1); f.position.set(xx, yy, 0); f.rotation.z = Math.PI / 2; hx.add(f); });
        var dome = new T.Mesh(new T.SphereGeometry(.32, 20, 10, 0, Math.PI * 2, 0, Math.PI / 2), paintB); dome.rotation.z = -Math.PI / 2; dome.position.set(1.1, yy, 0); hx.add(dome);
        [-.6, .6].forEach(function (xx) { var n = cyl(.07, .07, .3, steel, xx, yy + .38, 0); hx.add(n); });
      });
      [-.7, .7].forEach(function (xx) { hx.add(box(.12, 2, .5, dark, xx, 1, 0)); });
      info(shadow(hx), "Жылу алмастырғыштар", "Қаптаманың ішінде жүздеген жіңішке құбыр бар. Құбырдағы суық мұнай қаптамадағы ыстық өнімдердің жылуын алады — пешке жұмсалатын отын үнемделеді.");

      /* ================= 4. Электродегидратор (кесінді: электродтар, су қабаты) ================= */
      var ds = new T.Group(); ds.position.set(-7.9, 1.25, -.2); s.add(ds);
      var dsh = new T.Mesh(new T.CylinderGeometry(.62, .62, 2.6, 40, 1, true, P0, PL), M({ color: 0xc9ccd0, metalness: .5, roughness: .4, side: T.DoubleSide })); dsh.rotation.z = Math.PI / 2; ds.add(dsh);
      [-1.3, 1.3].forEach(function (xx) { var cap = new T.Mesh(new T.SphereGeometry(.62, 32, 12, 0, Math.PI * 2, 0, Math.PI / 2), dsh.material); cap.rotation.z = xx < 0 ? Math.PI / 2 : -Math.PI / 2; cap.position.x = xx; ds.add(cap); });
      var water = box(2.5, .32, .9, M({ color: 0x2f7fc4, transparent: true, opacity: .75, roughness: .1 }), 0, -.35, 0); water.userData.thin = 1; ds.add(water);
      var oil = box(2.5, .5, .9, M({ color: 0x7a4a1c, transparent: true, opacity: .55, roughness: .15 }), 0, .06, 0); oil.userData.thin = 1; ds.add(oil);
      for (var ei = 0; ei < 3; ei++) { var el = box(2.2, .025, .8, M({ color: 0xd9a441, emissive: 0x6a4a10, emissiveIntensity: .6, metalness: .8, roughness: .3 }), 0, .02 + ei * .14, 0); el.userData.thin = 1; ds.add(el); }
      [-.9, .9].forEach(function (xx) { ds.add(box(.16, .7, 1.0, conc, xx, -.85, 0)); });
      var tr = cyl(.12, .12, .45, M({ color: 0x8a8f2a, metalness: .3, roughness: .6 }), 0, .78, 0); ds.add(tr);
      info(shadow(ds), "Электродегидратор", "Мұнайға 5–10 % су қосып, 120–150 °C-та электр өрісіне өткізеді. Тұз еріген ұсақ су тамшылары бірігіп, ауырлап, түбіне (көк қабат) шөгеді. Тұзсызданған мұнай жоғарыдан шығады.");

      /* ================= 5. Құбырлы пеш (радиант + конвекция + мұржа) ================= */
      var fu = new T.Group(); fu.position.set(-5.2, 0, -.2); s.add(fu);
      var casing = M({ color: 0xb7b9ba, map: rep2(H.texSteel(), 2, 2), metalness: .5, roughness: .55 });
      [-1.05, 1.05].forEach(function (xx) { fu.add(box(.12, 3.0, 2.0, casing, xx, 1.75, 0)); });
      fu.add(box(2.22, .12, 2.0, casing, 0, 3.3, 0)); fu.add(box(2.22, .25, 2.0, conc, 0, .2, 0));
      var back = box(2.1, 3.0, .12, casing, 0, 1.75, -.95); fu.add(back);
      var front = box(2.1, 3.0, .12, casing, 0, 1.75, .95); front.userData.frontWall = 1; fu.add(front);
      var lin = box(1.9, 2.8, .1, brick, 0, 1.75, -.85); lin.userData.thin = 1; fu.add(lin);
      /* радиант құбырлары — иілген серпантин (қызған, қызыл) */
      var serp = []; for (var k2 = 0; k2 < 7; k2++) { var x0 = -.75 + k2 * .25; serp.push([x0, .55, -.7]); serp.push([x0, 2.9, -.7]); }
      var serpPts = []; for (var k3 = 0; k3 < 7; k3++) { var xa = -.75 + k3 * .25; if (k3 % 2 === 0) { serpPts.push([xa, .55, -.7], [xa, 2.9, -.7]); } else { serpPts.push([xa, 2.9, -.7], [xa, .55, -.7]); } }
      pipe(serpPts, .055, tubeHot, null, fu);
      /* конвекция бөлігі және мұржа */
      fu.add(box(1.5, .9, 1.4, casing, 0, 3.8, 0));
      for (var cb = 0; cb < 5; cb++) { var ct = cyl(.04, .04, 1.3, steel, 0, 3.55 + (cb % 2) * .18, -.45 + cb * .22); ct.rotation.z = Math.PI / 2; ct.userData.thin = 1; fu.add(ct); }
      fu.add(cyl(.42, .5, .5, casing, 0, 4.5, 0)); var stack = cyl(.3, .34, 3.6, M({ color: 0x6d7278, metalness: .6, roughness: .5 }), 0, 6.5, 0); fu.add(stack);
      [5.6, 7.4].forEach(function (yy) { fu.add(cyl(.36, .36, .08, steel, 0, yy, 0)); });
      var redL = new T.Mesh(new T.SphereGeometry(.06, 10, 8), M({ color: 0xff2222, emissive: 0xff0000, emissiveIntensity: 2 })); redL.position.set(0, 8.35, 0); fu.add(redL);
      /* жанарғылар: түбіндегі жалын */
      var flames = [], fmat = new T.MeshBasicMaterial({ color: 0xff8a2a, transparent: true, opacity: .8, blending: T.AdditiveBlending, depthWrite: false });
      for (var bi = 0; bi < 3; bi++) { var bx = -.6 + bi * .6; fu.add(cyl(.09, .11, .14, dark, bx, .38, 0)); var fl2 = new T.Mesh(new T.ConeGeometry(.12, .9, 16, 1, true), fmat.clone()); fl2.position.set(bx, .9, 0); fl2.userData.keep = 1; fu.add(fl2); flames.push(fl2); var gl = H.glowSprite(ctx, 0xff7a2a, 1.4, .7); gl.position.set(bx, 1.0, 0); fu.add(gl); flames.push(gl); }
      var fLight = new T.PointLight(0xff7a30, 6, 5, 1); fLight.position.set(0, 1.3, .2); fu.add(fLight);
      info(shadow(fu), "Құбырлы пеш", "Түбіндегі жанарғылардың жалыны пеш қабырғасындағы иілген құбырларды (радиант бөлік) қыздырады. Жоғарыдағы конвекция бөлігінде түтін газының жылуы да пайдаланылады. Мұнай құбыр ішінде 330–370 °C-қа дейін қызады.");
      /* мұржа түтіні */
      var SMK = ST.smoke(-5.2, 8.4, -.2, { n: 26, op: .5, h: 5.5, size: 1.1, col: 0xa8a6a2 }), smoke = SMK.obj;

      /* ================= 6. Ректификациялық колонна (қалыңдығы бар кесінді) ================= */
      var col = new T.Group(); s.add(col);
      var HC = Y.top - .6;  /* цилиндр биіктігі */
      col.add(cyl(R0 + .25, R0 + .35, .6, conc, 0, .3, 0, 48));
      var skirt = new T.Mesh(new T.CylinderGeometry(R0, R0, .7, 48, 1, true), dark); skirt.position.y = .95; col.add(skirt);
      var outer = new T.Mesh(new T.CylinderGeometry(R0, R0, HC, 72, 1, true, P0, PL), clad); outer.position.y = 1.3 + HC / 2; col.add(outer);
      var head = new T.Mesh(new T.SphereGeometry(R0, 48, 16, P0, PL, 0, Math.PI / 2), clad); head.position.y = 1.3 + HC; col.add(head);
      /* сырты: оқшаулағыш белдеулері */
      var bandsCut = [], bandsFull = [];
      for (var bj = 0; bj < 9; bj++) {
        var band = new T.Mesh(new T.TorusGeometry(R0 + .012, .018, 6, 72, PL), steel); band.rotation.x = Math.PI / 2; band.rotation.z = -P0 - PL + Math.PI / 2; band.position.y = 1.8 + bj * 1.05; col.add(band); bandsCut.push(band);
        var bandF = new T.Mesh(new T.TorusGeometry(R0 + .012, .018, 6, 72), steel); bandF.rotation.x = Math.PI / 2; bandF.position.y = band.position.y; bandF.visible = false; col.add(bandF); bandsFull.push(bandF);
      }
      info(outer, "Ректификациялық колонна", "Биіктігі 40–50 м, диаметрі 4–8 м болат колонна. Сырты жылуды сақтау үшін оқшаулағышпен және алюминий қабықпен қапталған. Ішінде 30-ға жуық тарелка бар.");
      /* тарелкалар, қалпақшалар, перетоктар */
      var NT = 30, trayY = [], trayM = M({ color: 0x8b939b, metalness: .75, roughness: .4 }), liqM = M({ color: 0xc58a2e, transparent: true, opacity: .55, roughness: .1, metalness: .1 });
      var capGeo = new T.CylinderGeometry(.075, .075, .07, 12), capTop = new T.CylinderGeometry(.095, .095, .02, 12), caps = [];
      for (var ti = 0; ti < NT; ti++) {
        var ty = 1.55 + ti * ((Y.top - 1.6 - 1.55) / (NT - 1)); trayY.push(ty);
        var plate = new T.Mesh(new T.CylinderGeometry(R0 - .1, R0 - .1, .05, 56, 1, false, P0, PL), trayM); plate.position.y = ty; col.add(plate);
        var lq = new T.Mesh(new T.CylinderGeometry(R0 - .12, R0 - .12, .05, 56, 1, false, P0, PL), liqM); lq.position.y = ty + .05; lq.userData.thin = 1; col.add(lq);
        var side = ti % 2 ? 1 : -1, dcx = side * (R0 - .45);
        var dc = box(.05, (Y.top - 1.6 - 1.55) / (NT - 1) - .02, R0 * 1.2, trayM, dcx, ty - .19, 0); dc.userData.thin = 1; col.add(dc);
        var weir = box(.05, .1, R0 * 1.3, trayM, -dcx * .55, ty + .06, 0); weir.userData.thin = 1; col.add(weir);
        for (var ci = 0; ci < 9; ci++) { var cx = -side * .1 + (ci % 3 - 1) * .32 - side * .2, cz = (Math.floor(ci / 3) - 1) * .36; var ang2 = Math.atan2(cx, cz); if (ang2 < 0) ang2 += Math.PI * 2; if (ang2 < P0 - .05) continue; caps.push([cx, ty, cz]); }
        info(plate, "Тарелка", "Тесікті болат табақ. Әр тесіктің үстінде қалпақша бар: бу қалпақшаның астынан шығып, табақтағы сұйық арқылы көпіршіп өтеді. Сұйық бір жақтағы шекпе (порог) арқылы перетокқа ағып, төменгі тарелкаға түседі.");
      }
      var capsI = new T.InstancedMesh(capGeo, steel, caps.length), capsT = new T.InstancedMesh(capTop, dark, caps.length), m4 = new T.Matrix4();
      caps.forEach(function (c, i) { m4.makeTranslation(c[0], c[1] + .06, c[2]); capsI.setMatrixAt(i, m4); m4.makeTranslation(c[0], c[1] + .105, c[2]); capsT.setMatrixAt(i, m4); });
      capsI.userData.thin = 1; capsT.userData.thin = 1; col.add(capsI); col.add(capsT);
      info(capsI, "Қалпақша", "Бу қалпақшаның тістері арасынан шығып, сұйыққа енеді: бу мен сұйық жанасып, жылу мен затпен алмасады. Жеңіл заттар буда жоғары кетеді, ауырлары сұйықта қалады.");
      /* алаңдар (қалың тор табақ), қоршау, баспалдақ, жарық шамдары */
      var lamps = [];
      [3.3, 5.6, 7.7, 9.9].forEach(function (y2, pi) {
        /* айналма алаң: тор табақ (қалыңдығы бар), шеті, тірегіштер, екі қатар қоршау */
        var pl = new T.Mesh(new T.RingGeometry(R0 + .03, R0 + .8, 64, 1), M({ color: 0x5c6167, metalness: .6, roughness: .55, side: T.DoubleSide })); pl.rotation.x = -Math.PI / 2; pl.position.y = y2; col.add(pl);
        var pl2 = pl.clone(); pl2.position.y = y2 - .07; col.add(pl2);
        var edge = new T.Mesh(new T.CylinderGeometry(R0 + .8, R0 + .8, .08, 64, 1, true), M({ color: 0xd9a226, metalness: .3, roughness: .5, side: T.DoubleSide })); edge.position.y = y2 - .035; col.add(edge);
        for (var a3 = 0; a3 < 16; a3++) {
          var aa = a3 / 16 * Math.PI * 2, px = (R0 + .77) * Math.cos(aa), pz = (R0 + .77) * Math.sin(aa); col.add(cyl(.02, .02, .62, yel, px, y2 + .31, pz, 6));
          if (a3 % 4 === 0) { var br = box(.05, .5, .05, dark, (R0 + .5) * Math.cos(aa), y2 - .3, (R0 + .5) * Math.sin(aa)); br.rotation.y = -aa; br.rotation.z = .9; col.add(br); }
        }
        [.62, .33].forEach(function (hh) { var rail = new T.Mesh(new T.TorusGeometry(R0 + .77, hh > .5 ? .024 : .016, 6, 64), yel); rail.rotation.x = -Math.PI / 2; rail.position.y = y2 + hh; col.add(rail); });
        var lamp = new T.Mesh(new T.SphereGeometry(.05, 10, 8), M({ color: 0xffd38a, emissive: 0xffb050, emissiveIntensity: 2.5 })); lamp.position.set((R0 + .7) * Math.cos(-P0), y2 + .7, (R0 + .7) * Math.sin(-P0)); col.add(lamp); var lg = H.glowSprite(ctx, 0xffb050, .9, .6); lg.position.copy(lamp.position); col.add(lg); lamps.push(lg);
      });
      /* баспалдақ: екі тірек, басқыштар, қорғаныш қоршау (көлденең доғалар + тік жолақтар) */
      var lad = new T.Group(); [-.2, .2].forEach(function (z) { lad.add(cyl(.025, .025, 10.6, yel, 0, 5.6, z, 6)); }); for (var yy2 = .6; yy2 < 10.8; yy2 += .3) { var rg = cyl(.016, .016, .4, yel, 0, yy2, 0, 6); rg.rotation.x = Math.PI / 2; lad.add(rg); }
      var cageP = [[0, -.2], [-.12, -.31], [-.3, -.36], [-.47, -.24], [-.52, 0], [-.47, .24], [-.3, .36], [-.12, .31], [0, .2]].map(function (q) { return new T.Vector3(q[0], 0, q[1]); });
      var cageGeo = new T.TubeGeometry(new T.CatmullRomCurve3(cageP), 24, .016, 5, false);
      for (var hy = 2.4; hy < 10.8; hy += .7) { var hoop = new T.Mesh(cageGeo, yel); hoop.position.y = hy; lad.add(hoop); }
      [[-.3, -.36], [-.52, 0], [-.3, .36], [-.47, -.24], [-.47, .24]].forEach(function (q) { lad.add(box(.03, 8.4, .012, yel, q[0], 6.6, q[1])); });
      lad.position.set(-R0 - .85, 0, 0); col.add(lad);
      var beacon = new T.Mesh(new T.SphereGeometry(.07, 10, 8), M({ color: 0xff2222, emissive: 0xff0000, emissiveIntensity: 2 })); beacon.position.set(0, Y.top + .85, 0); col.add(beacon);
      shadow(col);

      /* ================= 7. Бүйір стриппинг-колонналар ================= */
      var spr = new T.Group(); spr.position.set(2.9, 0, .9); s.add(spr);
      [[3.9, 6.3, F.ke], [1.0, 3.5, F.di]].forEach(function (seg) {
        var h2 = seg[1] - seg[0]; var c2 = new T.Mesh(new T.CylinderGeometry(.36, .36, h2, 32, 1, true, P0, PL), clad); c2.position.y = seg[0] + h2 / 2; spr.add(c2);
        [seg[0], seg[1]].forEach(function (yy) { var hd2 = new T.Mesh(new T.SphereGeometry(.36, 24, 8, P0, PL, yy === seg[0] ? Math.PI / 2 : 0, Math.PI / 2), clad); hd2.position.y = yy; spr.add(hd2); });
        for (var t2 = 0; t2 < 5; t2++) { var p2 = new T.Mesh(new T.CylinderGeometry(.29, .29, .03, 24, 1, false, P0, PL), trayM); p2.position.y = seg[0] + .35 + t2 * (h2 - .7) / 4; p2.userData.thin = 1; spr.add(p2); }
        info(c2, "Стриппинг-колонна: " + seg[2].n.toLowerCase(), "Бүйірден алынған өнімді астынан су буымен үрлейді. Бу ішіндегі жеңіл қоспаларды (тұтанғыш бөлігін) алып, негізгі колоннаға қайтады. Тазарған өнім төменнен шығады.");
      });
      spr.add(box(.9, .2, .9, conc, 0, .1, 0)); [[-.3, -.3], [.3, -.3], [-.3, .3], [.3, .3]].forEach(function (q) { spr.add(cyl(.04, .04, 1, dark, q[0], .5, q[1], 8)); });
      shadow(spr);

      /* ================= 8. Ауамен салқындатқыш (желдеткіштері айналады) және эстакада ================= */
      var ac = new T.Group(); ac.position.set(4.9, 0, -.4); s.add(ac);
      [[-1.3, -.8], [1.3, -.8], [-1.3, .8], [1.3, .8]].forEach(function (q) { ac.add(box(.16, 7.6, .16, M({ color: 0x4d6e8f, metalness: .5, roughness: .5 }), q[0], 3.8, q[1])); });
      [3.0, 5.8].forEach(function (yy) { ac.add(box(2.8, .14, .14, M({ color: 0x4d6e8f, metalness: .5, roughness: .5 }), 0, yy, -.8)); ac.add(box(2.8, .14, .14, M({ color: 0x4d6e8f, metalness: .5, roughness: .5 }), 0, yy, .8)); });
      var bundle = box(2.8, .3, 1.8, M({ color: 0xa9b0b6, map: rep2(H.texBrushed("fin", "#9ea6ad", "rgba(255,255,255,.35)"), 1, 12), metalness: .7, roughness: .35 }), 0, 7.75, 0); ac.add(bundle);
      ac.add(box(2.9, .16, .14, steel, 0, 7.98, -.9)); ac.add(box(2.9, .16, .14, steel, 0, 7.98, .9));
      [-.7, .7].forEach(function (xx) {
        var ring = new T.Mesh(new T.CylinderGeometry(.62, .62, .32, 40, 1, true), M({ color: 0x5e6670, metalness: .6, roughness: .45, side: T.DoubleSide })); ring.position.set(xx, 7.35, 0); ac.add(ring);
        var fan = new T.Group(); fan.position.set(xx, 7.32, 0); ac.add(fan); fan.add(cyl(.08, .08, .12, dark, 0, 0, 0, 12));
        for (var bl = 0; bl < 4; bl++) { var b3 = box(.56, .018, .13, M({ color: 0x2c3136, metalness: .6, roughness: .4 }), .3, 0, 0); var pivot = new T.Group(); pivot.rotation.y = bl * Math.PI / 2; b3.rotation.x = .3; pivot.add(b3); fan.add(pivot); }
        spinners.push([fan, "y", 9]);
        var mot = cyl(.13, .13, .3, M({ color: 0x3f6fa8, metalness: .4, roughness: .45 }), xx, 6.95, 0); ac.add(mot);
      });
      ac.add(box(2.8, .06, 1.8, grate, 0, 6.6, 0));
      info(shadow(ac), "Ауамен салқындатқыш", "Колоннаның басынан шыққан ыстық бу қанатты құбырлар шоғыры арқылы өтеді. Астындағы үлкен желдеткіштер ауаны үрлеп, буды суытады: бу сұйыққа айналады.");

      /* ================= 9. Флегма сыйымдылығы (газ / бензин / су) ================= */
      var rd = new T.Group(); rd.position.set(5.2, 4.3, 1.6); s.add(rd);
      var rds = new T.Mesh(new T.CylinderGeometry(.55, .55, 2.2, 40, 1, true, P0, PL), M({ color: 0xd4d7da, metalness: .45, roughness: .45, side: T.DoubleSide })); rds.rotation.z = Math.PI / 2; rd.add(rds);
      [-1.1, 1.1].forEach(function (xx) { var cp = new T.Mesh(new T.SphereGeometry(.55, 28, 10, 0, Math.PI * 2, 0, Math.PI / 2), rds.material); cp.rotation.z = xx < 0 ? Math.PI / 2 : -Math.PI / 2; cp.position.x = xx; rd.add(cp); });
      var nap = box(2.1, .38, .85, M({ color: 0xffd35a, transparent: true, opacity: .55, roughness: .1 }), 0, -.12, 0); nap.userData.thin = 1; rd.add(nap);
      var boot = cyl(.18, .18, .55, rds.material, .6, -.75, 0); rd.add(boot); var bw = cyl(.15, .15, .4, M({ color: 0x2f7fc4, transparent: true, opacity: .8 }), .6, -.78, 0); bw.userData.thin = 1; rd.add(bw);
      [-.7, .7].forEach(function (xx) { rd.add(box(.16, 1.6, .8, conc, xx, -1.6, 0)); });
      info(shadow(rd), "Флегма сыйымдылығы", "Салқындаған қоспа үш қабатқа бөлінеді: жоғарыда газ (C₁–C₄), ортада жеңіл бензин, ал төмендегі «етікте» ауыр су жиналады. Бензиннің бір бөлігі флегма болып колоннаға қайтарылады.");

      /* ================= 10. Өнім резервуарлары және газ шары ================= */
      var prod = new T.Group(); s.add(prod);
      var sph = new T.Mesh(new T.SphereGeometry(1.15, 40, 24), M({ color: 0xeef0f2, metalness: .3, roughness: .4 })); sph.position.set(8.6, 2.0, -4); prod.add(sph);
      for (var lg2 = 0; lg2 < 6; lg2++) { var a4 = lg2 / 6 * Math.PI * 2; prod.add(cyl(.06, .06, 2, dark, 8.6 + 1.05 * Math.cos(a4), 1, -4 + 1.05 * Math.sin(a4), 8)); }
      info(sph, "Газ сақтағыш шар", "Сұйытылған пропан-бутан қысыммен сақталады — шар пішіні қысымды біркелкі көтереді. Одан тұрмыстық газ баллондары толтырылады.");
      [[11.0, F.ln, "Бензин"], [12.9, F.ke, "Керосин"], [14.8, F.di, "Дизель"]].forEach(function (tk) {
        var g2 = new T.Group(); g2.position.set(tk[0], 0, -4); prod.add(g2);
        g2.add(cyl(.95, .95, .2, conc, 0, .1, 0, 40));
        g2.add(cyl(.85, .85, 2.2, M({ color: 0xe3e5e7, map: rep2(H.texBrushed("tank-w2", "#dfe2e5", "rgba(255,255,255,.3)"), 4, 2), metalness: .35, roughness: .5 }), 0, 1.3, 0, 40));
        g2.add(cyl(.86, .86, .22, M({ color: tk[1].c, metalness: .2, roughness: .5 }), 0, 2.1, 0, 40));
        var rf = new T.Mesh(new T.SphereGeometry(.92, 32, 8, 0, Math.PI * 2, 0, .4), white); rf.position.y = 2.05; g2.add(rf);
        info(g2, tk[2] + " резервуары", tk[2] === "Бензин" ? "Бензин автокөлік отыны және мұнай химиясына шикізат болады." : tk[2] === "Керосин" ? "Керосиннен реактивті ұшақ отыны жасалады." : "Дизель отыны жүк көліктеріне, тракторларға, тепловоздарға жұмсалады.");
      });
      shadow(prod);

      /* ================= 11. Эстакада (құбыр тіреуі) ================= */
      var rack = new T.Group(); s.add(rack);
      for (var rx = -9; rx <= 14; rx += 2.3) { rack.add(box(.14, 3.1, .14, M({ color: 0x4d6e8f, metalness: .5, roughness: .5 }), rx, 1.55, -2.3)); rack.add(cyl(.35, .4, .2, conc, rx, .1, -2.3, 12)); rack.add(box(.14, .14, 1.1, M({ color: 0x4d6e8f, metalness: .5, roughness: .5 }), rx, 3.05, -2.3)); }
      rack.add(box(23.4, .12, .12, M({ color: 0x4d6e8f, metalness: .5, roughness: .5 }), 2.5, 3.05, -2.75)); rack.add(box(23.4, .12, .12, M({ color: 0x4d6e8f, metalness: .5, roughness: .5 }), 2.5, 3.05, -1.85));
      shadow(rack);

      /* ================= 12. Құбырлар (ағын бағытымен) ================= */
      var pCrude = M({ color: 0x4a3a2a, metalness: .5, roughness: .5 }), pHot = M({ color: 0x5c4a3c, metalness: .5, roughness: .5 }), pVap = clad, pProd = M({ color: 0x8f969c, metalness: .7, roughness: .35 }), pStm = M({ color: 0xc9cdd1, metalness: .4, roughness: .5 });
      pipe([[-11.8, .5, -.4], [-12.6, .5, -.4]], .09, pCrude, "crude");
      pipe([[-11.4, .46, 1.3], [-11.4, .46, -.2], [-11.4, .75, -.2], [-11.85, .75, -.2]], .08, pCrude, "crude");
      pipe([[-9.35, 1.65, -.2], [-8.6, 1.65, -.2], [-8.6, 1.95, -.2], [-8.3, 1.95, -.2]], .08, pCrude, "crude");
      pipe([[-7.5, 1.95, -.2], [-6.8, 1.95, -.2], [-6.8, 3.0, -.2], [-6.25, 3.0, -.2]], .08, pCrude, "crude");
      pipe([[-4.15, 2.6, -.2], [-3.0, 2.6, -.2], [-3.0, Y.flash, -.2], [-R0 - .05, Y.flash, -.2]], .14, pHot, "hot");
      /* жоғарғы бу → салқындатқыш → флегма сыйымдылығы → флегма қайтару */
      pipe([[0, Y.top + .8, 0], [0, 12.2, 0], [3.6, 12.2, 0], [3.6, 8.0, -.4]], .16, pVap, "vap");
      pipe([[6.2, 7.6, -.4], [6.6, 7.6, -.4], [6.6, 4.3, 1.6], [6.45, 4.3, 1.6]], .1, pProd, "cond");
      pipe([[4.4, 3.85, 1.6], [4.4, 2.6, 1.6], [4.4, 2.6, 2.2], [4.55, .5, 2.2]], .07, pProd, "ln");
      pipe([[3.75, .46, 2.2], [2.0, .46, 2.2], [2.0, Y.top - .3, 1.1], [R0 * .8, Y.top - .3, .5]], .07, pProd, "reflux");
      pipe([[5.2, 4.85, 1.6], [5.2, 5.6, 1.6], [7.6, 5.6, -2.3], [8.6, 3.2, -4]], .06, pProd, "gas");
      pipe([[5.8, 3.6, 1.6], [5.8, 3.05, -2.3], [11.0, 3.05, -2.3], [11.0, 2.4, -4]], .07, pProd, "ln");
      /* бүйір өнімдер */
      pipe([[R0, Y.hn, .2], [2.0, Y.hn, .2], [2.0, 3.05, -1.9], [11.0, 3.05, -1.9]], .06, pProd, "hn");
      pipe([[R0, Y.ke, .3], [2.6, Y.ke, .7], [2.9, 6.3, .9]], .07, pProd, "ke");
      pipe([[R0, Y.di, .3], [2.4, Y.di, .7], [2.9, 3.5, .9]], .07, pProd, "di");
      pipe([[2.9, 3.9, .9], [2.9, 3.7, 1.6], [12.9, 3.05, -2.0], [12.9, 2.4, -4]], .06, pProd, "ke");
      pipe([[2.9, 1.0, .9], [2.9, .5, 1.5], [14.8, .5, 1.5], [14.8, .5, -4], [14.8, 1.0, -4]], .06, pProd, "di");
      /* бүйір стрипперлерден колоннаға қайтатын бу */
      pipe([[2.9, 6.35, .9], [2.9, 7.1, .9], [R0 * .7, 7.1, .4]], .05, pStm, "steam");
      pipe([[2.9, 3.55, .9], [2.55, 5.4, .9], [R0 * .7, 5.4, .4]], .05, pStm, "steam");
      /* су буы колонна түбіне */
      pipe([[-3.2, .5, 1.2], [-1.4, .5, 1.2], [-1.4, 1.5, .6], [-R0 * .8, 1.5, .4]], .05, pStm, "steam");
      /* мазут → вакуумдық айдауға (шетке кетеді) */
      pipe([[0, 1.0, R0 - .1], [0, .45, 2.2], [-3.0, .45, 4.5], [-9.0, .45, 4.5]], .1, M({ color: 0x2c2520, metalness: .5, roughness: .6 }), "re");
      var vacSign = new T.Mesh(new T.BoxGeometry(.9, .45, .04), M({ color: 0x2b5d8a, roughness: .5 })); vacSign.position.set(-9.4, .9, 4.5); s.add(vacSign); s.add(cyl(.025, .025, .7, dark, -9.4, .35, 4.5, 6));
      info(vacSign, "Вакуумдық айдауға", "Мазутты атмосфералық қысымда қыздыруды жалғастыруға болмайды — ыдырайды. Сондықтан оны вакуумдық колоннада төмен қысымда айдап, майлау майлары мен битум алады.");

      /* ================= 13. Жұмысшылар (каска, жүріс анимациясы) ================= */
      var workers = [];
      function worker(pathFn, speed, suit) {
        var g = new T.Group(), body = M({ color: suit || 0xe86a1c, roughness: .7 }), skin = M({ color: 0xc98f6a, roughness: .8 }), helm = M({ color: 0xf2f2f2, roughness: .4 }), refl = M({ color: 0xd9e05a, emissive: 0x606010, emissiveIntensity: .4, roughness: .5 });
        var torso = new T.Mesh(new T.CapsuleGeometry(.11, .26, 4, 10), body); torso.position.y = .66; g.add(torso);
        var stripe = cyl(.115, .115, .04, refl, 0, .62, 0, 12); g.add(stripe);
        var hd = new T.Mesh(new T.SphereGeometry(.085, 14, 10), skin); hd.position.y = .95; g.add(hd);
        var hm = new T.Mesh(new T.SphereGeometry(.098, 14, 8, 0, Math.PI * 2, 0, Math.PI / 2), helm); hm.position.y = .97; g.add(hm); var brim = cyl(.12, .12, .015, helm, .02, .97, 0, 14); g.add(brim);
        var legs = [], arms = [];
        [-.055, .055].forEach(function (z) { var lp = new T.Group(); lp.position.set(0, .45, z); var lgm = new T.Mesh(new T.CapsuleGeometry(.045, .3, 4, 8), M({ color: 0x2f3e5a, roughness: .8 })); lgm.position.y = -.2; lp.add(lgm); g.add(lp); legs.push(lp); var ap = new T.Group(); ap.position.set(0, .8, z * 2.4); var am = new T.Mesh(new T.CapsuleGeometry(.035, .24, 4, 8), body); am.position.y = -.16; ap.add(am); g.add(ap); arms.push(ap); });
        info(g, "Оператор", "Қондырғыны тәулік бойы операторлар бақылайды: температура, қысым және деңгей өлшеуіштерін тексереді, сынама алады. Каска, арнайы киім және газ анализаторы — міндетті.");
        g.traverse(function (x) { if (x.isMesh) x.castShadow = true; }); s.add(g);
        workers.push({ g: g, f: pathFn, v: speed, legs: legs, arms: arms, t: rnd(workers.length * 7) * 10 });
      }
      /* колонна алаңында (5,3 м) доғамен жүреді */
      worker(function (t) { var a = -(P0 + .2) - (.5 + .5 * Math.sin(t * .35)) * PL * .45 + Math.PI / 2; return [(R0 + .42) * Math.cos(a), 5.6, (R0 + .42) * Math.sin(a), a]; }, 1);
      /* жерде: сорғы мен дегидратор арасында */
      worker(function (t) { var u = .5 + .5 * Math.sin(t * .28); return [-11.2 + u * 4.2, 0, 2.2, Math.cos(t * .28) > 0 ? 0 : Math.PI]; }, 1, 0x2f6db5);
      /* флегма сыйымдылығы жанында */
      worker(function (t) { var u = .5 + .5 * Math.sin(t * .22); return [3.6 + u * 3.0, 0, 3.4, Math.cos(t * .22) > 0 ? 0 : Math.PI]; }, 1);

      /* ================= 14. Ағын бөлшектері (тек құбыр мен аппарат ішінде) ================= */
      var SCOL = { crude: F.crude.c, hot: F.hot.c, vap: 0xffb070, cond: 0xffd070, ln: F.ln.c, reflux: F.ln.c, gas: F.gas.c, hn: F.hn.c, ke: F.ke.c, di: F.di.c, re: 0xa0602a, steam: F.steam.c };
      var PER = 26, NF = LINES.length * PER, flow = H.pts(NF, .17, ctx.glow); flow.userData.keep = 1; flow.material.depthTest = false; flow.renderOrder = 4; s.add(flow);
      var fc = flow.geometry.attributes.color.array, cc = new T.Color(); for (var li = 0; li < LINES.length; li++) for (var pk = 0; pk < PER; pk++) { cc.setHex(SCOL[LINES[li].s] || 0xffffff); var j = (li * PER + pk) * 3; fc[j] = cc.r; fc[j + 1] = cc.g; fc[j + 2] = cc.b; }
      flow.geometry.attributes.color.needsUpdate = true;
      /* колонна ішінде: бу (жоғары) және сұйық (перетокпен төмен) */
      var VN = 520, vap = H.pts(VN, .11, ctx.glow); vap.userData.keep = 1; s.add(vap); var VD = []; for (var vi = 0; vi < VN; vi++) VD.push({ k: rnd(vi * 1.7), a: P0 + rnd(vi + 3) * PL, r: .2 + Math.sqrt(rnd(vi + 5)) * (R0 - .4), d: rnd(vi + 11) < .32 });
      var vc = vap.geometry.attributes.color.array;
      /* Рентген: температура градиенті (тек колонна ішінде) */
      var gcv = document.createElement("canvas"); gcv.width = 4; gcv.height = 256; var gx = gcv.getContext("2d"), gg = gx.createLinearGradient(0, 0, 0, 256); gg.addColorStop(0, "#3d7bff"); gg.addColorStop(.35, "#7ee0b8"); gg.addColorStop(.65, "#ffd60a"); gg.addColorStop(1, "#ff3b30"); gx.fillStyle = gg; gx.fillRect(0, 0, 4, 256);
      var gtx = new T.CanvasTexture(gcv); gtx.encoding = T.sRGBEncoding;
      var heat = new T.Mesh(new T.CylinderGeometry(R0 - .15, R0 - .15, HC - .2, 48, 1, true), new T.MeshBasicMaterial({ map: gtx, transparent: true, opacity: .42, side: T.DoubleSide, depthWrite: false })); heat.position.y = 1.3 + HC / 2; heat.userData.keep = 1; heat.visible = false; s.add(heat);
      function tag(text, y, col2) { var c = document.createElement("canvas"); c.width = 256; c.height = 64; var x = c.getContext("2d"); x.fillStyle = "rgba(10,14,20,.72)"; x.beginPath(); if (x.roundRect) x.roundRect(4, 8, 248, 48, 24); else x.rect(4, 8, 248, 48); x.fill(); x.fillStyle = col2; x.font = "700 30px system-ui,sans-serif"; x.textAlign = "center"; x.textBaseline = "middle"; x.fillText(text, 128, 33); var t = new T.CanvasTexture(c); t.encoding = T.sRGBEncoding; var sp = new T.Sprite(new T.SpriteMaterial({ map: t, transparent: true, depthTest: false })); sp.scale.set(2.2, .55, 1); sp.position.set(R0 + 1.5, y, .6); sp.userData.keep = 1; sp.renderOrder = 6; sp.visible = false; s.add(sp); return sp; }
      var xtags = [tag("120–130 °C", Y.top - .2, "#9fc4ff"), tag("190–200 °C", Y.ke, "#ffe27a"), tag("280–300 °C", Y.di, "#ffb070"), tag("340–350 °C", Y.flash - .9, "#ff7a6a")];

      /* ---- кезең белгісі: колоннадағы фракция белдеуі және жабдық астындағы жұмсақ шеңбер ---- */
      var STEPS = (ctx.innerS || X.dist).steps, HLs = [];
      STEPS.forEach(function (st, si) {
        var g = new T.Group(); g.visible = false; g.userData.keep = 1; s.add(g); var mats = [];
        (st.band || []).forEach(function (b) {
          /* ішкі көлем (кесіндіден көрінеді) + сыртқы жиектер */
          var bc = new T.Color(b[2]); bc.offsetHSL(0, .35, -.12); var m = new T.MeshBasicMaterial({ color: bc, transparent: true, opacity: .4, side: T.DoubleSide, depthWrite: false });
          var c = new T.Mesh(new T.CylinderGeometry(R0 - .14, R0 - .14, b[1] - b[0], 72, 1, true, P0, PL), m); c.position.y = (b[0] + b[1]) / 2; c.userData.keep = 1; c.renderOrder = 3; g.add(c); mats.push([m, .3, .55]);
          [b[0], b[1]].forEach(function (yy) { var e = new T.Mesh(new T.TorusGeometry(R0 + .07, .045, 8, 72), new T.MeshBasicMaterial({ color: bc, transparent: true, opacity: .95, depthWrite: false })); e.rotation.x = Math.PI / 2; e.position.y = yy; e.userData.keep = 1; g.add(e); mats.push([e.material, .7, 1]); var e2 = new T.Mesh(new T.TorusGeometry(R0 - .14, .03, 6, 72, PL), e.material); e2.rotation.x = Math.PI / 2; e2.rotation.z = -P0 - PL + Math.PI / 2; e2.position.y = yy; e2.userData.keep = 1; g.add(e2); });
        });
        (st.hl || []).forEach(function (h) {
          var m = new T.MeshBasicMaterial({ color: 0xffd54a, transparent: true, opacity: .4, depthWrite: false, blending: T.AdditiveBlending, side: T.DoubleSide });
          var r = new T.Mesh(new T.RingGeometry(h[2] * .92, h[2], 64), m); r.rotation.x = -Math.PI / 2; r.position.set(h[0], .04, h[1]); r.userData.keep = 1; g.add(r); mats.push([m, .25, .6]);
        });
        HLs.push({ g: g, m: mats, fl: st.fl || null });
      });
      var curStep = -1, flowDim = null;
      function setFlowEmph(list) {
        for (var li = 0; li < LINES.length; li++) { var on = !list || list.indexOf(LINES[li].s) >= 0; cc.setHex(SCOL[LINES[li].s] || 0xffffff); if (!on) cc.multiplyScalar(.28); for (var pk = 0; pk < PER; pk++) { var j = (li * PER + pk) * 3; fc[j] = cc.r; fc[j + 1] = cc.g; fc[j + 2] = cc.b; } }
        flow.geometry.attributes.color.needsUpdate = true;
      }
      var mode = "real";
      function freeOn() { var h = ctx.R.domElement.closest && ctx.R.domElement.closest(".x3"); return h && h.classList.contains("x3-free"); }
      ctx.v2 = 1; ctx.S0dmin = X.dist.dmin; var WK = new Set(); workers.forEach(function (w) { w.g.traverse(function (x) { WK.add(x); }); }); Q.dress(ctx, ST, { skip: function (x) { return WK.has(x) || x === front; }, noLadder: 1 }); var PROC = window.X3PROC ? window.X3PROC(ctx, X.dist) : null;
      return {
        onMode: function (m) {
          mode = m; front.visible = m === "ext"; lin.visible = m !== "ext";
          bandsCut.forEach(function (b) { b.visible = m !== "ext"; }); bandsFull.forEach(function (b) { b.visible = m === "ext"; });
          heat.visible = m === "xray"; xtags.forEach(function (t) { t.visible = m === "xray"; });
          flow.visible = m !== "ext" && m !== "chem"; vap.visible = m === "real" || m === "xray" || m === "bp";
          workers.forEach(function (w) { w.g.visible = m === "ext" || m === "real"; });
          smoke.visible = m === "ext" || m === "real"; ST.mode(m);
        },
        update: function (dt, t, step) {
          if (PROC) PROC.update(mode); ST.tune.tick();
          /* кезең белгісі (еркін қарау кезінде жоқ) */
          var st2 = freeOn() ? -1 : (step == null ? ctx.step : step);
          if (st2 !== curStep) { curStep = st2; HLs.forEach(function (h, i) { h.g.visible = i === st2; }); var fl3 = st2 >= 0 && HLs[st2] ? HLs[st2].fl : null; setFlowEmph(fl3); }
          if (curStep >= 0 && HLs[curStep]) { var pz = .5 + .5 * Math.sin(t * 2.4); HLs[curStep].m.forEach(function (q) { q[0].opacity = q[1] + (q[2] - q[1]) * pz; }); }
          /* айналатындар */
          spinners.forEach(function (sp2) { sp2[0].rotation[sp2[1]] += dt * sp2[2]; });
          /* жалын жыбыры */
          for (var i = 0; i < flames.length; i++) { var f2 = flames[i]; var q = .85 + .25 * Math.sin(t * 13 + i * 2.1) + .1 * Math.sin(t * 31 + i); if (f2.isSprite) f2.material.opacity = .45 + .25 * q; else { f2.scale.set(1, q, 1); f2.position.y = .9 * q + .05; } }
          fLight.intensity = 5 + 1.6 * Math.sin(t * 17) + .8 * Math.sin(t * 7.3);
          var bl2 = (Math.sin(t * 3) > .6); beacon.material.emissiveIntensity = bl2 ? 3 : .2; redL.material.emissiveIntensity = bl2 ? .2 : 3;
          /* түтін */
          SMK.update(dt);
          /* жұмысшылар */
          workers.forEach(function (w) { w.t += dt * w.v; var p = w.f(w.t), p2 = w.f(w.t + .05), dx = p2[0] - p[0], dz = p2[2] - p[2], mv = Math.hypot(dx, dz) > 1e-4; w.g.position.set(p[0], p[1], p[2]); if (mv) w.g.rotation.y = Math.atan2(dx, dz) - Math.PI / 2; var sw = mv ? Math.sin(w.t * 7) * .55 : 0; w.legs[0].rotation.z = sw; w.legs[1].rotation.z = -sw; w.arms[0].rotation.z = -sw * .7; w.arms[1].rotation.z = sw * .7; });
          /* құбыр ағыны */
          if (flow.visible) { var fp = flow.geometry.attributes.position.array, v3 = new T.Vector3(); for (var li2 = 0; li2 < LINES.length; li2++) { var Ln = LINES[li2], sp4 = (Ln.s === "vap" || Ln.s === "hot" || Ln.s === "gas" || Ln.s === "steam") ? .16 : .09; for (var pk2 = 0; pk2 < PER; pk2++) { var u = ((pk2 / PER) + t * sp4 * 6 / Ln.L) % 1; Ln.c.getPointAt(u, v3); var jj = (li2 * PER + pk2) * 3; fp[jj] = v3.x; fp[jj + 1] = v3.y; fp[jj + 2] = v3.z; } } flow.geometry.attributes.position.needsUpdate = true; }
          /* колонна іші: бу көтеріледі, сұйық перетокпен түседі; түсі деңгейге қарай (ыстық төменде) */
          if (vap.visible) { var vp = vap.geometry.attributes.position.array; for (var vi2 = 0; vi2 < VN; vi2++) { var e = VD[vi2]; if (e.d) { e.k -= dt * .07; if (e.k < 0) e.k += 1; } else { e.k += dt * .06; if (e.k > 1) e.k -= 1; } var yv = Y.flash + e.k * (Y.top - Y.flash - .3); var ti2 = Math.min(NT - 1, Math.max(0, Math.round((yv - 1.55) / ((Y.top - 1.6 - 1.55) / (NT - 1))))); var side2 = ti2 % 2 ? 1 : -1; var xv, zv; if (e.d) { xv = side2 * (R0 - .3); zv = (e.r - R0 / 2) * .8; } else { xv = e.r * Math.sin(e.a + Math.sin(t + vi2) * .05); zv = e.r * Math.cos(e.a); } vp[vi2 * 3] = xv; vp[vi2 * 3 + 1] = yv; vp[vi2 * 3 + 2] = zv; var hot = 1 - cl((yv - Y.flash) / (Y.top - Y.flash), 0, 1); cc.setHex(e.d ? 0xd98a2e : 0xffc890).lerp(new T.Color(0xff6a3a), hot * .6); vc[vi2 * 3] = cc.r; vc[vi2 * 3 + 1] = cc.g; vc[vi2 * 3 + 2] = cc.b; } vap.geometry.attributes.position.needsUpdate = true; vap.geometry.attributes.color.needsUpdate = true; }
          /* шамдар жыбыры */
          lamps.forEach(function (lp, i) { lp.material.opacity = .5 + .08 * Math.sin(t * 2 + i); });
        }
      };
    }
  };
  /* Таңдау тізіміндегі атауы */
  try { (window.X3LIST || []).forEach(function (l) { if (l[0] === "dist") { l[1] = "Мұнай фракциялары"; l[2] = "Атмосфералық айдау: пеш, колонна, стриппинг, өнімдер"; } }); } catch (e) {}
  X.dist.v2 = 1;
  /* «Негізгі ақпарат»: сайттың алдыңғы нұсқасындағы (V188) мәтін мен жазулар, жаңа модельде */
  if (window.X3INNER) window.X3INNER("dist", {"q": "Мұнайдан бензин қалай алынады?", "steps": [{"t": "Ректификациялық колонна", "d": "Мұнай — жүздеген көмірсутектің қоспасы. Оны <b>қайнау температурасына</b> қарай бөлшектерге (фракцияларға) бөледі. Колоннаның биіктігі 50 м-ге дейін жетеді.", "cam": [0.4, 0.18, 24], "tg": [0, 6, 0]}, {"t": "Пеш: 400 °C", "d": "Шикі мұнай пеште 350–400 °C-қа дейін қыздырылып, буға айналады және колоннаның төменгі жағына беріледі.", "ref": 3}, {"t": "Бу жоғары көтеріледі", "d": "Колоннада жоғары қарай <b>салқындай береді</b>. Әр тарелкада өз қайнау температурасына жеткен заттар конденсацияланады.", "cam": [0.45, 0.14, 16], "tg": [0, 6, 0], "band": [[1.4, 3.1, 16742960]]}, {"t": "Жеңіл фракциялар — жоғарыда", "d": "Ұсақ молекулалар (газ, бензин) ең жоғарыға дейін көтеріледі, себебі олардың қайнау температурасы төмен.", "cam": [0.5, 0.14, 11], "tg": [0.5, 9, 0], "band": [[7.8, 11.3, 16764762]]}, {"t": "Ауыр фракциялар — төменде", "d": "Ірі молекулалар (дизель, мазут) тез конденсацияланып, төменгі тарелкалардан алынады. Мазуттан майлау майлары мен битум алынады.", "cam": [0.5, 0.12, 11], "tg": [0.5, 3.2, 0], "band": [[0.9, 5.2, 14054970]]}, {"t": "Крекинг: ұзын молекулаларды бөлшектеу", "d": "Ауыр фракциялар артық қалады, ал бензинге сұраныс көп. Сондықтан ұзын молекулаларды 450–500 °C-та катализатормен (цеолит) <b>қысқаларға бөледі</b>: C₁₀H₂₂ → C₈H₁₈ (бензин) + C₂H₄ (этилен). Этиленнен полиэтилен жасалады.", "ref": 11}], "labels": [{"p": [0, 10.9, 0.3], "t": "Газ", "u": "C₁–C₄, <40 °C · отын, газ баллоны", "o": [60, 0], "s": [0, 3]}, {"p": [1.3, 8.2, 0.3], "t": "Бензин", "u": "C₅–C₁₀, 40–200 °C · автокөлік отыны", "o": [60, 0], "s": [0, 3]}, {"p": [1.3, 6.4, 0.3], "t": "Керосин", "u": "C₁₀–C₁₆, 180–250 °C · ұшақ отыны", "o": [60, 0], "s": [0, 2]}, {"p": [1.3, 4.8, 0.3], "t": "Дизель отыны", "u": "C₁₄–C₂₀, 250–350 °C · жүк көлігі, пойыз", "o": [60, 0], "s": [0, 4]}, {"p": [0, 1.2, 1.2], "t": "Мазут", "u": "C₂₀+, >350 °C · кеме отыны, битум, майлар", "o": [60, 0], "s": [0, 4]}, {"p": [-5.2, 3.7, -0.2], "t": "Пеш", "u": "мұнай → бу, 400 °C", "o": [-60, 30], "s": [0, 1]}, {"p": [-0.6, 2.3, 0], "t": "Бу кіреді", "u": "", "o": [-90, -20], "s": [1, 2]}]});
  /* бет бұрын (ескі сахнамен) салынып қойған болса — қайта саламыз */
  setTimeout(function () { var c = window.X3CUR; if (c && c.key === "dist" && !c.v2 && c.box && c.box.isConnected && typeof window.chbRR === "function") window.chbRR(); }, 0);
})();
