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
    s.environment = H.envMap(ctx.R, o.envTop || 0xb9a48c, o.envBot || 0x1c1612, [[10, 14, 8, 14, 8, 0xfff1dc], [-12, 6, -6, 10, 6, 0x9fb4d8]]);
    s.fog = new T.Fog(o.fogC || 0x16110e, o.fog0 || 34, o.fog1 || 80);
    s.add(new T.HemisphereLight(o.sky || 0xffe2c4, o.gnd || 0x2a2018, o.hemi || .55));
    var sun = new T.DirectionalLight(o.sunC || 0xffd7a8, o.sunI || 1.9); sun.position.fromArray(o.sunP || [-12, 20, 14]); sun.castShadow = true; sun.shadow.mapSize.set(2048, 2048);
    var B = o.shadow || [-20, 20, 20, -8]; var sc = sun.shadow.camera; sc.left = B[0]; sc.right = B[1]; sc.top = B[2]; sc.bottom = B[3]; sc.far = 80; sun.shadow.bias = -.0005; s.add(sun);
    var rim = new T.DirectionalLight(0x8fb0ff, .6); rim.position.set(12, 8, -12); s.add(rim);
    var fl = H.floor(ctx, o.floorC || 0x857f78, 0, true); fl.geometry.dispose(); fl.geometry = new T.CircleGeometry(o.floorR || 52, 72);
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
    var LINES = []; K.LINES = LINES;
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
      var mesh = new T.Mesh(new T.TubeGeometry(path, Math.max(24, P.length * 18), r, 12, false), m || K.m.steel); mesh.castShadow = true; (g || s).add(mesh);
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
    var VIS = []; K.vis = function (obs, modes) { VIS.push([[].concat(obs), modes]); };
    K.smoke = function (x, y, z, opt) { var o = window.X3SMOKE(ctx, x, y, z, opt); frames.push(o.update); VIS.push([[o.obj], "ext real"]); return o.obj; };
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
      var metal = new T.Mesh(new T.CylinderGeometry(R - .32, R - .32, .35, 56, 1, false, K.P0, K.PL), metM); metal.position.y = 1.03; g.add(metal); cut.push(metal);
      var slagM = M({ color: 0xffb050, emissive: 0xff7010, emissiveIntensity: 1.3, roughness: .5 });
      var slag = new T.Mesh(new T.CylinderGeometry(R - .32, R - .32, .4, 56, 1, false, K.P0, K.PL), slagM); slag.position.y = 1.4; g.add(slag); cut.push(slag);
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
        onMode: function (m) { mode = m; VIS.forEach(function (q) { var on = q[1].split(" ").indexOf(m) >= 0; q[0].forEach(function (ob) { if (ob) ob.visible = on; }); }); if (hooks.onMode) hooks.onMode(m); },
        update: function (dt, t, step) {
          if (PROC) PROC.update(mode);
          var st2 = freeOn() ? -1 : (step == null ? ctx.step : step);
          if (st2 !== cur) { cur = st2; HLs.forEach(function (h, i) { h.g.visible = i === st2; }); setFlowEmph(st2 >= 0 && HLs[st2] ? HLs[st2].fl : null); }
          if (cur >= 0 && HLs[cur]) { var pz = .5 + .5 * Math.sin(t * 2.4); HLs[cur].m.forEach(function (q) { q[0].opacity = q[1] + (q[2] - q[1]) * pz; }); }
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
    mode0: "ext", free: { az: .15, el: .42, d: 38, tg: [0, 3, 0], bx: [-18, 18], bz: [-9, 8], by: [0, 13] },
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
      s.environment = H.envMap(ctx.R, 0xb9a48c, 0x1c1612, [[10, 12, 8, 14, 8, 0xfff1dc], [-12, 6, -6, 10, 6, 0x9fb4d8]]);
      s.fog = new T.Fog(0x1a1411, 30, 70);
      /* жарық: кешкі зауыт — жылы негізгі жарық + салқын жиек */
      s.add(new T.HemisphereLight(0xffe2c4, 0x2a2018, .55));
      var sun = new T.DirectionalLight(0xffd7a8, 2.0); sun.position.set(-10, 16, 12); sun.castShadow = true; sun.shadow.mapSize.set(2048, 2048);
      var sc = sun.shadow.camera; sc.left = -20; sc.right = 20; sc.top = 16; sc.bottom = -8; sc.far = 60; sun.shadow.bias = -.0005; s.add(sun);
      var rim = new T.DirectionalLight(0x8fb0ff, .7); rim.position.set(12, 6, -10); s.add(rim);
      var fl = H.floor(ctx, 0x8c8780, 0, true); fl.geometry.dispose(); fl.geometry = new T.CircleGeometry(48, 72);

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
      var SMK = window.X3SMOKE(ctx, -5.2, 8.4, -.2, { n: 26, op: .5, h: 5.5, size: 1.1, col: 0xa8a6a2 }), smoke = SMK.obj;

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
      ctx.v2 = 1; ctx.S0dmin = X.dist.dmin; var PROC = window.X3PROC ? window.X3PROC(ctx, X.dist) : null;
      return {
        onMode: function (m) {
          mode = m; front.visible = m === "ext"; lin.visible = m !== "ext";
          bandsCut.forEach(function (b) { b.visible = m !== "ext"; }); bandsFull.forEach(function (b) { b.visible = m === "ext"; });
          heat.visible = m === "xray"; xtags.forEach(function (t) { t.visible = m === "xray"; });
          flow.visible = m !== "ext" && m !== "chem"; vap.visible = m === "real" || m === "xray" || m === "bp";
          workers.forEach(function (w) { w.g.visible = m === "ext" || m === "real"; });
          smoke.visible = m === "ext" || m === "real";
        },
        update: function (dt, t, step) {
          if (PROC) PROC.update(mode);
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
/* chembilim · 3D түсіндірме: «Домна пеші» (V193, нөлден жаңа, «Процесс» шаблоны — X3PROC)
   Домна цехы: шихта конвейері → науасы айналатын колошник → домна (горн, заплечик, распар, шахта, колошник; кесінді:
   отқа төзімді кірпіш, қабат-қабат шихта, балқу аймағы, фурма алдындағы жалын, горнда шойын мен шлак) →
   фурмалар және сақиналы ауа құбыры ← 3 ауа жылытқыш (Каупер) → колошник газы: көтергіш құбырлар → шаң ұстағыш →
   шойын науасы → миксер-вагон; шлак → шлак ковшы. Жұмысшылар — шығару алаңында.
   Дереккөздер: Wikipedia «Blast furnace»; tec-science.com «Blast furnace process»; hypertextbook.com (schoolscience.co.uk);
   Қазақстанская правда «Всем домнам дали газ» (Qarmet, 3 домна). */
(function () {
  var X = window.X3D, H = window.X3H; if (!X || !H || !window.THREE) return;
  var old = X.domna || {};
  var P0 = Math.PI * .25, PL = Math.PI * 1.5;
  /* пеш профилі: [биіктік, ішкі радиус] — горн, заплечик, распар, шахта, колошник */
  var PRO = [[.6, 1.85], [2.6, 1.85], [3.0, 1.95], [4.3, 2.35], [5.0, 2.35], [10.6, 1.6], [11.4, 1.6], [12.1, .95]];
  function rAt(y) { for (var i = 0; i < PRO.length - 1; i++) if (y <= PRO[i + 1][0]) { var a = PRO[i], b = PRO[i + 1], k = (y - a[0]) / (b[0] - a[0]); return a[1] + (b[1] - a[1]) * Math.max(0, Math.min(1, k)); } return PRO[PRO.length - 1][1]; }
  var YT = 2.75; /* фурма деңгейі */
  function fr(lead, rows) { return lead + '<span class="x3-fr">' + rows.map(function (r) { return "<i>" + r[0] + "</i><b>" + r[1] + "</b>"; }).join("") + "</span>"; }
  var jr = old.journey ? JSON.parse(JSON.stringify(old.journey)) : null;
  if (jr) jr.path = [[3.3, YT, 0], [2.6, YT, 0], [1.9, YT + .1, 0], [1.1, 3.2, 0], [.4, 4.0, 0], [0, 5.2, 0], [0, 6.7, 0], [0, 8.2, 0], [.2, 9.7, 0], [.7, 11.4, 0], [1.4, 13.2, 0]];

  X.domna = {
    q: "Домна пеші", theme: "warm", bg: ["#3a2c24", "#090706"], fov: 34, exposure: 1.0, dmin: 1.6, dmax: 64,
    mode0: "ext", free: { az: -.35, el: .38, d: 42, tg: [-1, 5, 0], bx: [-16, 18], bz: [-10, 10], by: [0, 16] },
    kz: '<p>Қазақстандағы толық циклді металлургиялық комбинат — <b>Qarmet</b> (Теміртау, Қарағанды облысы). Онда <b>үш домна пеші</b> жұмыс істейді; соңғы жылдары олар табиғи газға көшірілді — бұл коксты үнемдейді (Қазақстанская правда).</p><p>Кокс Қарағанды көмірінен жасалады. Домнадан шыққан шойын оттекті конвертерлерде болатқа айналады.</p>',
    micro: old.micro, journey: jr,
    tags: [
      { p: [0, 11.0, .3], t: "Колошник · ≈200 °C", u: "шихта түседі, колошник газы шығады", c: "#8fc8ff", r: 16 },
      { p: [0, 9.4, .3], t: "3Fe₂O₃ + CO → 2Fe₃O₄ + CO₂", u: "шахтаның жоғарғы бөлігі · 200–700 °C", c: "#c0603a", r: 16 },
      { p: [0, 7.7, .3], t: "Fe₃O₄ + CO → 3FeO + CO₂", u: "шахта ортасы · ≈850 °C", c: "#d98a3a", r: 16 },
      { p: [0, 6.2, .3], t: "FeO + CO → Fe + CO₂", u: "шахтаның төменгі бөлігі · 1200 °C-қа дейін", c: "#e8b04a", r: 16 },
      { p: [0, 4.6, .3], t: "Балқу аймағы", u: "3Fe + C → Fe₃C · балқу t° ≈1200 °C-қа түседі", c: "#ffd060", r: 16 },
      { p: [0, YT + .1, .3], t: "Фурмалар · 2000 °C-қа дейін", u: "C + O₂ → CO₂ · CO₂ + C → 2CO", c: "#ff7a30", r: 16 },
      { p: [0, 1.75, .3], t: "Шлак · CaSiO₃", u: "CaO + SiO₂ → CaSiO₃ · шойынның үстінде", c: "#d9c060", r: 15 },
      { p: [0, 1.0, .3], t: "Шойын · ≈1500 °C", u: "Fe + ≈4,5 % C, 2,5 % Si, 1,5 % Mn", c: "#ffb040", r: 15 },
      { p: [-9, 10.2, 0], t: "Ауа жылытқыштар (Каупер)", u: "ауа 900–1300 °C-қа дейін қызады", c: "#ff9a50", r: 18 },
      { p: [0, 4.6, 3.6], t: "Сақиналы ауа құбыры", u: "ыстық ауа фурмаларға таралады", c: "#ff9a50", r: 14 },
      { p: [8.2, 4.4, -6], t: "Шаң ұстағыш", u: "колошник газы: CO, CO₂, N₂", c: "#9fb6c8", r: 15 },
      { p: [9.5, 7.5, 0], t: "Шихта конвейері", u: "кен · кокс · әктас кезекпен", c: "#c8a060", r: 16 },
      { p: [5.6, 2.6, 0], t: "Шойын науасы", u: "летка → скиммер → вагон", c: "#ffb040", r: 13 },
      { p: [8.6, 1.9, 2.2], t: "Миксер-вагон", u: "шойын болат цехына кетеді", c: "#ffb040", r: 14 },
      { p: [5.4, 1.5, -3.4], t: "Шлак ковшы", u: "шлак → цемент, жол құрылысы", c: "#d9c060", r: 13 }
    ],
    steps: [
      { t: "Шихта: кен, кокс, әктас", d: fr("Домнаға кезекпен үш материал салынады. Конвейер оларды колошникке жеткізеді.", [["Темір кені", "Fe₂O₃, Fe₃O₄ — агломерат пен окатыш түрінде"], ["Кокс", "C — отын әрі тотықсыздандырғыш; жанып, жылу мен CO береді"], ["Әктас", "CaCO₃ — флюс: бос жынысты (SiO₂) шлакқа айналдырады"]]), cam: [.55, .22, 22], tg: [7, 6, 0], hl: [[13.2, 0, 1.6]], fl: ["belt"] },
      { t: "Колошник: шихтаны тиеу", d: "Шихта бункерге түседі, одан <b>айналмалы науа</b> оны пештің ішіне шеңбер бойымен біркелкі төгеді: кен мен кокс <b>қабат-қабат</b> жатады. Пеш тұйық — колошник газы сыртқа шықпайды. Мұнда шамамен <b>200 °C</b>.", cam: [.35, .25, 11], tg: [0, 12, 0], band: [[10.4, 12.0, 0x8fc8ff]], fl: ["belt", "top"] },
      { t: "Ауа жылытқыштар (Каупер)", d: fr("Үш мұнара кезекпен жұмыс істейді: біреуі колошник газын жағып қызады, қалғандары салқын ауаны қыздырады. Ішінде — жылуды жинайтын саңылаулы кірпіш (насадка).", [["Ауа", "салқын ауа → 900–1300 °C (көбіне ≈1200 °C)"], ["Отын", "домнаның өз колошник газы (CO)"], ["Неге", "ыстық ауа кокс шығынын азайтады, фурма алдындағы температураны көтереді"]]), cam: [-.55, .2, 22], tg: [-8, 5, 0], hl: [[-9, -3.6, 1.5], [-9, 0, 1.5], [-9, 3.6, 1.5]], fl: ["cold", "hot"] },
      { t: "Фурмалар: кокс жанады", d: fr("Ыстық ауа <b>сақиналы құбырдан</b> 16 фурма арқылы пешке үрленеді. Фурма алдында кокс жанып, жылу мен тотықсыздандырғыш газ түзіледі.", [["Температура", "фурма алдында 2000 °C-қа дейін"], ["1-реакция", "C + O₂ → CO₂ (жылу бөлінеді)"], ["2-реакция", "CO₂ + C ⇌ 2CO (жылу сіңіріледі; 1000 °C-тан жоғары тепе-теңдік толық CO жағында)"], ["Нәтиже", "жоғары көтерілетін ыстық CO — басты тотықсыздандырғыш"]]), cam: [.3, .1, 10], tg: [0, 3, 0], band: [[2.4, 3.2, 0xff6a2a]], fl: ["hot", "gas"] },
      { t: "Fe₂O₃ → Fe₃O₄", d: fr("Шихта баяу төмен түседі, ыстық газ оған қарсы жоғары көтеріледі. Шахтаның жоғарғы бөлігінде тотықсыздану басталады.", [["Аймақ", "шахтаның жоғарғы бөлігі"], ["Температура", "200–700 °C"], ["Реакция", "3Fe₂O₃ + CO → 2Fe₃O₄ + CO₂"], ["Не болады", "гематит магнетитке айналады; шихта кебеді, қызады"]]), cam: [.35, .12, 13], tg: [0, 9.2, 0], band: [[8.6, 10.3, 0xc0603a]], fl: ["gas"] },
      { t: "Fe₃O₄ → FeO", d: fr("Шахтаның ортасында CO магнетиттен тағы оттек тартып алады.", [["Аймақ", "шахта ортасы"], ["Температура", "≈850 °C"], ["Реакция", "Fe₃O₄ + CO → 3FeO + CO₂"], ["Тағы", "әктас ыдырайды: CaCO₃ → CaO + CO₂"]]), cam: [.35, .12, 13], tg: [0, 7.6, 0], band: [[6.9, 8.5, 0xd98a3a]], fl: ["gas"] },
      { t: "FeO → Fe", d: fr("Төменгі бөлікте темір толық тотықсызданады. Мұнда кокстың өзі де (C) тотықсыздандырады.", [["Аймақ", "шахтаның төменгі бөлігі және распар"], ["Температура", "1200 °C-қа дейін"], ["Жанама", "FeO + CO → Fe + CO₂"], ["Тікелей", "FeO + C → Fe + CO (800 °C-тан жоғары, жылу сіңіреді)"]]), cam: [.35, .12, 13], tg: [0, 6, 0], band: [[5.2, 6.9, 0xe8b04a]], fl: ["gas"] },
      { t: "Көміртектену және балқу", d: fr("Таза темір 1536 °C-та балқиды. Бірақ ол коксқа тиіп, көміртекті сіңіреді — сондықтан әлдеқайда төмен температурада балқып, тамшылап горнға ағады.", [["Аймақ", "распар мен заплечик (балқу аймағы)"], ["Реакция", "3Fe + C → Fe₃C; 3Fe + 2CO → Fe₃C + CO₂"], ["Балқу t°", "таза темір 1536 °C → көміртекпен ≈1200 °C"], ["Шлак", "CaO + SiO₂ → CaSiO₃ — бос жыныс шлакқа өтеді"]]), cam: [.3, .1, 12], tg: [0, 4.2, 0], band: [[3.3, 5.1, 0xffd060]], fl: ["gas"] },
      { t: "Горн: шойын мен шлак", d: fr("Пештің түбінде сұйық шойын жиналады, жеңіл шлак оның үстінде қалқиды.", [["Температура", "≈1500 °C"], ["Шойын құрамы", "Fe + ≈4,5 % C, 2,5 % Si, 1,5 % Mn, 0,5 % P, 0,1 % S"], ["Шлак", "негізінен кальций силикаты (CaSiO₃)"], ["Неге шлак үстінде", "тығыздығы шойыннан әлдеқайда аз"]]), cam: [.3, .14, 10], tg: [0, 1.5, 0], band: [[.6, 2.1, 0xffb040]], fl: [] },
      { t: "Шойынды шығару", d: "Горнның қабырғасындағы <b>летка</b> тесігі бұрғыланып ашылады. Шойын мен шлак <b>науамен</b> ағады; <b>скиммер</b> қалқыған шлакты бөліп, басқа жаққа бұрады. Шойын <b>миксер-вагонға</b> құйылып, болат балқыту цехына жеткізіледі; шлак ковшқа түседі. Летканы кейін балшық массамен бітейді. Шығару алаңында жұмысшылар жылу шағылыстыратын арнайы киіммен жұмыс істейді.", cam: [.9, .2, 13], tg: [5.5, 1.6, 0], hl: [[5.5, 0, 2.2], [8.6, 2.2, 1.6], [5.4, -3.4, 1.0]], fl: ["iron", "slag"] },
      { t: "Колошник газы", d: fr("Пештің басынан шыққан газ тастап кетілмейді.", [["Құрамы", "CO, CO₂, N₂ және су буы"], ["Жолы", "көтергіш құбырлар → түсіргіш құбыр → шаң ұстағыш → газ тазарту"], ["Қолданылуы", "ауа жылытқыштарда отын ретінде жағылады"], ["Неге маңызды", "құрамында әлі жанатын CO бар — оны жағу жылуды үнемдейді"]]), cam: [.55, .3, 24], tg: [3.5, 9, -3], hl: [[8.2, -6, 1.6]], fl: ["top"] }
    ],
    labels: [
      { p: [9.5, 7.5, 0], t: "Конвейер", u: "шихта колошникке барады", o: [60, -30], s: [0] },
      { p: [13.2, 1.0, 0], t: "Кен · кокс · әктас", u: "кезекпен беріледі", o: [40, 40], s: [0] },
      { p: [0, 13.2, 0], t: "Бункер", u: "шихта жиналады", o: [-80, -30], s: [1] },
      { p: [0, 11.3, .4], t: "Айналмалы науа", u: "шихтаны шеңбер бойымен төгеді", o: [70, 20], s: [1] },
      { p: [.8, 14.6, 0], t: "Колошник газы", u: "≈200 °C, жоғары шығады", o: [80, -20], s: [1] },
      { p: [-9, 9.6, -3.6], t: "Ауа жылытқыш", u: "насадка қызады", o: [-60, -30], s: [2] },
      { p: [-9, 5, 3.6], t: "Насадка (кесінді)", u: "саңылаулы кірпіш", o: [60, 30], s: [2] },
      { p: [-5.5, 3.9, 0], t: "Ыстық ауа", u: "≈1200 °C → пешке", o: [-30, -50], s: [2] },
      { p: [-12.5, 2.2, 0], t: "Салқын ауа", u: "үрлеуіштен", o: [-40, 40], s: [2] },
      { p: [0, 3.9, 3.1], t: "Сақиналы құбыр", u: "ауаны 16 фурмаға таратады", o: [60, -40], s: [3] },
      { p: [1.6, YT, .5], t: "Жалын", u: "2000 °C-қа дейін", o: [-80, 30], s: [3] },
      { p: [0, 9.4, 0], t: "Fe₂O₃ → Fe₃O₄", u: "200–700 °C", o: [-90, -10], s: [4] },
      { p: [.9, 9.4, .6], t: "Шихта ↓ · газ ↑", u: "қарсы ағын", o: [80, 30], s: [4] },
      { p: [0, 7.7, 0], t: "Fe₃O₄ → FeO", u: "≈850 °C", o: [-90, -10], s: [5] },
      { p: [0, 6.1, 0], t: "FeO → Fe", u: "1200 °C-қа дейін", o: [-90, -10], s: [6] },
      { p: [0, 4.4, 0], t: "Балқу аймағы", u: "Fe + C → Fe₃C", o: [-90, -20], s: [7] },
      { p: [.6, 3.4, .6], t: "Тамшылар", u: "шойын мен шлак ағады", o: [80, 30], s: [7] },
      { p: [0, 1.75, .3], t: "Шлак", u: "CaSiO₃", o: [-90, -20], s: [8] },
      { p: [0, 1.0, .3], t: "Шойын ≈1500 °C", u: "C ≈ 4,5 %", o: [-90, 20], s: [8] },
      { p: [2.55, 1.0, 0], t: "Летка", u: "бұрғыланып ашылады", o: [-60, 40], s: [9] },
      { p: [5.0, 2.45, 0], t: "Скиммер", u: "шлакты бөледі", o: [20, -60], s: [9] },
      { p: [8.6, 1.8, 2.2], t: "Миксер-вагон", u: "шойын болат цехына", o: [60, 20], s: [9] },
      { p: [5.4, 1.3, -3.4], t: "Шлак ковшы", u: "", o: [50, -30], s: [9] },
      { p: [1.4, 14.3, 0], t: "Көтергіш құбырлар", u: "колошник газы", o: [-90, -30], s: [10] },
      { p: [8.2, 4.4, -6], t: "Шаң ұстағыш", u: "шаң түбіне түседі", o: [70, -20], s: [10] }
    ],
    build: function (ctx) {
      var T = ctx.T, s = ctx.scene, M = H.M, rep2 = H.rep2, rnd = H.rnd, cl = H.cl;
      s.environment = H.envMap(ctx.R, 0xb9a48c, 0x1c1612, [[10, 14, 8, 14, 8, 0xfff1dc], [-12, 6, -6, 10, 6, 0x9fb4d8]]);
      s.fog = new T.Fog(0x16110e, 34, 80);
      s.add(new T.HemisphereLight(0xffe2c4, 0x2a2018, .55));
      var sun = new T.DirectionalLight(0xffd7a8, 1.9); sun.position.set(-12, 20, 14); sun.castShadow = true; sun.shadow.mapSize.set(2048, 2048);
      var sc = sun.shadow.camera; sc.left = -20; sc.right = 20; sc.top = 20; sc.bottom = -8; sc.far = 70; sun.shadow.bias = -.0005; s.add(sun);
      var rim = new T.DirectionalLight(0x8fb0ff, .6); rim.position.set(12, 8, -12); s.add(rim);
      var fl = H.floor(ctx, 0x857f78, 0, true); fl.geometry.dispose(); fl.geometry = new T.CircleGeometry(52, 72);

      var steel = M({ color: 0x7d858d, metalness: .75, roughness: .42 }), dark = M({ color: 0x3e444a, metalness: .7, roughness: .5 });
      var shellM = M({ color: 0x5b6168, map: rep2(H.texSteel(), 6, 6), metalness: .65, roughness: .5 });
      var brick = M({ color: 0xffffff, map: rep2(H.texBrick(), 8, 10), roughness: .9, side: T.DoubleSide });
      var brickCap = M({ color: 0xd8c0a0, map: rep2(H.texBrick(), 2, 4), roughness: .95, side: T.DoubleSide });
      var conc = M({ color: 0xa7a39b, map: rep2(H.texConcrete(), 1, 1), roughness: .95, metalness: 0 });
      var yel = M({ color: 0xe5ad28, metalness: .3, roughness: .5 }), blue = M({ color: 0x4d6e8f, metalness: .5, roughness: .5 });
      var grate = M({ color: 0x5c6167, metalness: .6, roughness: .55, side: T.DoubleSide });
      var stoveM = M({ color: 0x8a8f94, map: rep2(H.texBrushed("stove", "#8d9297", "rgba(255,255,255,.18)"), 6, 4), metalness: .6, roughness: .45 });
      function info(o, t, d) { o.traverse(function (x) { x.userData.info = [t, d]; }); return o; }
      function shadow(o) { o.traverse(function (x) { if (x.isMesh) { x.castShadow = true; x.receiveShadow = true; } }); return o; }
      function box(w, h, d, m, x, y, z) { var o = new T.Mesh(new T.BoxGeometry(w, h, d), m); o.position.set(x, y, z); return o; }
      function cyl(rt, rb, h, m, x, y, z, seg) { var o = new T.Mesh(new T.CylinderGeometry(rt, rb, h, seg || 32), m); o.position.set(x, y, z); return o; }
      var LINES = [];
      function pipe(ptsA, r, m, stream, g) {
        var P = ptsA.map(function (p) { return new T.Vector3(p[0], p[1], p[2] || 0); }), path = new T.CurvePath(), rr = Math.min(.6, r * 3);
        for (var i = 0; i < P.length - 1; i++) {
          var a = P[i], b = P[i + 1], dab = b.clone().sub(a), L = dab.length(); dab.normalize();
          var s0 = i === 0 ? a : a.clone().addScaledVector(dab, Math.min(rr, L / 2)), e0 = i === P.length - 2 ? b : b.clone().addScaledVector(dab, -Math.min(rr, L / 2));
          path.add(new T.LineCurve3(s0, e0));
          if (i < P.length - 2) { var c = P[i + 2], dbc = c.clone().sub(b); var Lb = dbc.length(); dbc.normalize(); path.add(new T.QuadraticBezierCurve3(e0, b, b.clone().addScaledVector(dbc, Math.min(rr, Lb / 2)))); }
        }
        var mesh = new T.Mesh(new T.TubeGeometry(path, Math.max(24, P.length * 18), r, 14, false), m || steel); mesh.castShadow = true; (g || s).add(mesh);
        [0, 1].forEach(function (k) { var f = new T.Mesh(new T.CylinderGeometry(r * 1.35, r * 1.35, r * .4, 20), steel); f.position.copy(path.getPointAt(k)); f.quaternion.setFromUnitVectors(new T.Vector3(0, 1, 0), path.getTangentAt(k)); (g || s).add(f); });
        if (stream) LINES.push({ c: path, s: stream, L: path.getLength() });
        return mesh;
      }

      /* ================= 1. Домна пеші: іргетас, қабық, отқа төзімді қабат (кесінді) ================= */
      var bf = new T.Group(); s.add(bf);
      bf.add(cyl(3.4, 3.7, .6, conc, 0, .3, 0, 56));
      var TH = .42, outerPts = PRO.map(function (q) { return new T.Vector2(q[1] + TH, q[0]); }), innerPts = PRO.map(function (q) { return new T.Vector2(q[1], q[0]); });
      var shell = new T.Mesh(new T.LatheGeometry(outerPts, 72, P0, PL), shellM); bf.add(shell);
      var lining = new T.Mesh(new T.LatheGeometry(innerPts, 72, P0, PL), brick); lining.userData.thin = 1; shell.add(lining);
      /* кесінді беттері: қабырға қалыңдығы (кірпіш) */
      var capShape = new T.Shape(); capShape.moveTo(innerPts[0].x, innerPts[0].y); innerPts.forEach(function (v) { capShape.lineTo(v.x, v.y); }); for (var oi = outerPts.length - 1; oi >= 0; oi--) capShape.lineTo(outerPts[oi].x, outerPts[oi].y);
      [P0, P0 + PL].forEach(function (ang) { var cp = new T.Mesh(new T.ShapeGeometry(capShape), brickCap); cp.rotation.y = ang - Math.PI / 2; cp.userData.thin = 1; shell.add(cp); });
      /* сыртқы белдеулер (салқындату құбырлары) */
      var bandsCut = [], bandsFull = [];
      for (var bj = 0; bj < 11; bj++) { var yb = 1.2 + bj * .95, rb = rAt(yb) + TH + .03; var b1 = new T.Mesh(new T.TorusGeometry(rb, .045, 6, 72, PL), steel); b1.rotation.x = Math.PI / 2; b1.rotation.z = -P0 - PL + Math.PI / 2; b1.position.y = yb; bf.add(b1); bandsCut.push(b1); var b2 = new T.Mesh(new T.TorusGeometry(rb, .045, 6, 72), steel); b2.rotation.x = Math.PI / 2; b2.position.y = yb; b2.visible = false; bf.add(b2); bandsFull.push(b2); }
      info(shell, "Домна пеші", "Биіктігі 30 м-ге жуық болат мұнара. Ішкі жағы отқа төзімді кірпішпен қапталған, қабырғасы сумен салқындатылады. Пештің бөліктері (жоғарыдан): колошник, шахта, распар, заплечик, горн.");
      /* колошник қақпағы және бункер */
      var top = new T.Group(); s.add(top);
      top.add(cyl(1.0, 1.35, .6, shellM, 0, 12.4, 0, 40));
      var hop = cyl(1.1, .35, 1.3, stoveM, 0, 13.4, 0, 32); top.add(hop); top.add(cyl(1.15, 1.15, .5, stoveM, 0, 14.3, 0, 32));
      [[-1.1, -1.1], [1.1, -1.1], [-1.1, 1.1], [1.1, 1.1]].forEach(function (q) { top.add(box(.14, 3.2, .14, blue, q[0] * 1.4, 13.2, q[1] * 1.4)); });
      var tp = new T.Mesh(new T.RingGeometry(1.4, 2.4, 48), grate); tp.rotation.x = -Math.PI / 2; tp.position.y = 12.75; top.add(tp);
      var tpr = new T.Mesh(new T.TorusGeometry(2.35, .03, 6, 48), yel); tpr.rotation.x = Math.PI / 2; tpr.position.y = 13.35; top.add(tpr);
      for (var ti = 0; ti < 12; ti++) { var ta = ti / 12 * Math.PI * 2; top.add(cyl(.025, .025, .6, yel, 2.35 * Math.cos(ta), 13.05, 2.35 * Math.sin(ta), 6)); }
      info(shadow(top), "Колошник жабдығы", "Шихта бункерге жиналады, одан қақпақтар арқылы пешке түседі. Пеш тұйық болғандықтан колошник газы сыртқа шықпайды.");
      /* айналмалы науа (ішінде) */
      var chute = new T.Group(); chute.position.y = 11.7; s.add(chute);
      var ch = new T.Mesh(new T.CylinderGeometry(.18, .26, 1.3, 16, 1, true), M({ color: 0x8a6a40, metalness: .6, roughness: .5, side: T.DoubleSide })); ch.rotation.z = .75; ch.position.x = .45; ch.position.y = -.2; chute.add(ch);
      chute.add(cyl(.32, .32, .3, dark, 0, .25, 0, 20));
      chute.traverse(function (o) { o.userData.thin = 1; });

      /* ================= 2. Пеш ішіндегі шихта: нақты кесектер (агломерат, окатыш, кокс) — кесінді жазықтықтарда ================= */
      var Ytop = 10.4, Ycoh = 4.6, Ylow = 2.2, LH = (Ytop - Ycoh) / 8, VDOWN = .1;
      var lumpGeo = new T.DodecahedronGeometry(.1, 0), lumpM = M({ color: 0xffffff, roughness: .92, metalness: .05 });
      var LP = [], ii = 0, cA0 = new T.Color(), cHot = new T.Color(0xff8a30).convertSRGBToLinear(), cCokeHot = new T.Color(0xc8501a).convertSRGBToLinear();
      function addLump(y, f, side, dep, zone) { LP.push({ y: y, f: f, side: side, dep: dep, zone: zone, typ: zone === 1 ? 1 : (Math.floor((y - Ycoh + .35 * f) / LH) % 2 + 2) % 2, sc: .75 + rnd(ii * 3.7) * .7, rot: rnd(ii * 1.3) * 6.28, j: rnd(ii * 5.1), id: ii++ }); }
      [0, 1].forEach(function (side) { [.04, .19].forEach(function (dep) {
        for (var y = Ycoh + .05; y < Ytop; y += .19) for (var f = .06; f < .98; f += .2 / Math.max(.6, rAt(y))) addLump(y + (rnd(ii) - .5) * .08, Math.min(.96, f + (rnd(ii + 7) - .5) * .03), side, dep, 0);
        for (var y2 = Ylow; y2 < Ycoh; y2 += .2) for (var f2 = .06; f2 < .96; f2 += .21 / Math.max(.6, rAt(y2))) addLump(y2, f2, side, dep, 1);
      }); });
      /* шихта беті (колошникте) */
      for (var tq = 0; tq < 170; tq++) { var ff = Math.sqrt(rnd(tq * 9.7)), aa = P0 + .05 + rnd(tq * 4.4) * (PL - .1); LP.push({ top: 1, a: aa, f: ff, y: Ytop - .05 + .3 * ff, typ: tq % 3 ? 0 : 1, sc: .8 + rnd(tq) * .6, rot: tq, id: ii++ }); }
      var NLP = LP.length, lumps3 = new T.InstancedMesh(lumpGeo, lumpM, NLP); lumps3.userData.keep = 1; lumps3.castShadow = false; s.add(lumps3);
      for (var q0 = 0; q0 < NLP; q0++) lumps3.setColorAt(q0, cA0.setHex(0xffffff));
      info(lumps3, "Шихта кесектері", "Қызыл-қоңыр — агломерат пен окатыш (темір кені), қара — кокс. Олар қабат-қабат жатады, қабаттың шекарасы қабырғаға қарай көтеріңкі. Баяу төмен түседі: жолда қызып, тотықсызданып, төменде жұмсарып балқиды; кокс фурмаға дейін жетеді.");
      var mI = new T.Matrix4(), qI = new T.Quaternion(), eI = new T.Euler(), sI = new T.Vector3(), pI = new T.Vector3();
      function placeLumps(dt) {
        for (var i = 0; i < NLP; i++) {
          var L = LP[i], r, ang;
          if (L.top) { r = L.f * (rAt(L.y) - .1); ang = L.a; }
          else {
            L.y -= dt * (L.zone === 1 ? .035 : VDOWN);
            if (L.zone === 0 && L.y < Ycoh) L.y += Ytop - Ycoh; if (L.zone === 1 && L.y < Ylow) L.y += Ycoh - Ylow;
            r = L.f * (rAt(L.y) - .08); var dr = Math.max(.25, r); ang = L.side ? P0 + PL - L.dep / dr - .02 : P0 + L.dep / dr + .02;
          }
          pI.set(r * Math.sin(ang), L.y, r * Math.cos(ang)); eI.set(L.rot, L.rot * .7, 0); qI.setFromEuler(eI); var sc2 = .1 * L.sc / .1; sI.set(sc2 * (L.typ ? 1.2 : 1), sc2, sc2);
          mI.compose(pI, qI, sI); lumps3.setMatrixAt(i, mI);
          /* түсі: кен қабаты — қызыл-қоңыр, кокс — қара; төмендеген сайын қызады */
          if (L.typ) cA0.setRGB(.2 + L.j * .07, .19 + L.j * .06, .18 + L.j * .06); else cA0.setRGB(.46 + L.j * .12, .24 + L.j * .06, .17 + L.j * .04); cA0.convertSRGBToLinear();
          var heat = L.top ? 0 : Math.max(0, Math.min(1, (6.6 - L.y) / 2.0));
          if (!L.typ) cA0.lerp(cHot, heat * heat * .8); else cA0.lerp(cCokeHot, Math.max(0, Math.min(1, (3.6 - L.y) / 1.2)) * .7);
          lumps3.setColorAt(i, cA0);
        }
        lumps3.instanceMatrix.needsUpdate = true; lumps3.instanceColor.needsUpdate = true;
      }
      placeLumps(0);
      /* кесектердің артындағы жазықтықтар (шихтаның ішкі көлемі) */
      var backM = M({ color: 0x3a2a22, roughness: .95, map: rep2(H.texConcrete(), 2, 4), side: T.DoubleSide });
      var bShape = new T.Shape(); bShape.moveTo(0, Ylow); PRO.forEach(function (q) { if (q[0] >= Ylow && q[0] <= Ytop + .3) bShape.lineTo(q[1] - .06, q[0]); }); bShape.lineTo(rAt(Ytop + .3) - .06, Ytop + .3); bShape.lineTo(0, Ytop + .3);
      var backs = [];
      [P0 + .3, P0 + PL - .3].forEach(function (ang2) { var bp = new T.Mesh(new T.ShapeGeometry(bShape), backM); bp.rotation.y = ang2 - Math.PI / 2; bp.userData.thin = 1; s.add(bp); backs.push(bp); });
      var LAY = [];
      var coh = { visible: true }, dm = { visible: true };
      /* горн: шойын және шлак */
      var ironM = M({ color: 0xffb040, emissive: 0xff7010, emissiveIntensity: 1.4, roughness: .3, metalness: .2 });
      var slagM = M({ color: 0xd9a050, emissive: 0x8a4a10, emissiveIntensity: .8, roughness: .5 });
      var iron = new T.Mesh(new T.CylinderGeometry(1.82, 1.82, .8, 56, 1, false, P0, PL), ironM); iron.position.y = 1.0; s.add(iron);
      var slag = new T.Mesh(new T.CylinderGeometry(1.82, 1.82, .45, 56, 1, false, P0, PL), slagM); slag.position.y = 1.62; s.add(slag);
      info(iron, "Шойын", "Горнда жиналған сұйық шойын, ≈1500 °C. Құрамы: темір + ≈4,5 % көміртек, кремний, марганец, аздап фосфор мен күкірт.");
      info(slag, "Шлак", "Шойынның үстінде қалқиды. Негізінен кальций силикаты (CaSiO₃): кеннің бос жынысы мен әктастан түзіледі.");
      var hearthL = new T.PointLight(0xff8030, 5, 6, 1); hearthL.position.set(0, 1.9, .8); s.add(hearthL);
      var shaftL = new T.PointLight(0xffc890, 1.4, 10, 1); shaftL.position.set(0, 7.6, 1.6); s.add(shaftL); var shaftL2 = new T.PointLight(0xff9050, 1.6, 7, 1); shaftL2.position.set(0, 4.2, 1.4); s.add(shaftL2);

      /* ================= 3. Фурмалар, сақиналы құбыр, жалын ================= */
      var NTU = 16, tuy = new T.Group(); s.add(tuy); var raceways = [];
      var rwM = new T.MeshBasicMaterial({ color: 0xffd080, transparent: true, opacity: .85, blending: T.AdditiveBlending, depthWrite: false });
      var bustle = new T.Mesh(new T.TorusGeometry(3.25, .32, 14, 72), M({ color: 0x6a5a50, metalness: .5, roughness: .6 })); bustle.rotation.x = Math.PI / 2; bustle.position.y = 3.9; s.add(bustle);
      info(bustle, "Сақиналы ауа құбыры", "Ауа жылытқыштан келген ≈1200 °C ауа осы сақинамен пешті айналып, 16 фурмаға біркелкі таралады. Іші отқа төзімді кірпішпен қапталған.");
      for (var tu = 0; tu < NTU; tu++) {
        var ang = tu / NTU * Math.PI * 2 + .2, cx = Math.sin(ang), cz = Math.cos(ang);
        var inCut = !(ang % (Math.PI * 2) >= P0 - .02 && ang % (Math.PI * 2) <= P0 + PL + .02);
        var g = new T.Group(); tuy.add(g); g.userData.cut = inCut;
        var down = pipe([[3.25 * cx, 3.62, 3.25 * cz], [3.05 * cx, 3.0, 3.05 * cz], [2.55 * cx, YT, 2.55 * cz]], .1, steel, null, g);
        var noz = cyl(.11, .08, .55, M({ color: 0xb87333, metalness: .85, roughness: .3 }), 2.2 * cx, YT, 2.2 * cz, 14); noz.rotation.set(Math.PI / 2, 0, 0); noz.lookAt(0, YT, 0); noz.rotateX(Math.PI / 2); g.add(noz);
        var peep = cyl(.05, .05, .12, M({ color: 0xffd060, emissive: 0xffa020, emissiveIntensity: 2 }), 2.62 * cx, YT + .08, 2.62 * cz, 10); g.add(peep);
        if (!inCut) { var rw = new T.Mesh(new T.SphereGeometry(.38, 18, 12), rwM.clone()); rw.scale.set(1, .7, 1); rw.position.set(1.55 * cx, YT, 1.55 * cz); rw.userData.keep = 1; s.add(rw); raceways.push(rw); }
        info(g, "Фурма", "Сумен салқындатылатын мыс саптама. Ол арқылы ыстық ауа пешке үрленеді. Қасындағы кішкене терезеден жалынды бақылайды.");
      }
      shadow(tuy);
      /* ================= 4. Ауа жылытқыштар (Каупер): 3 мұнара, біреуі кесінді ================= */
      var stoves = new T.Group(); s.add(stoves); var stovePos = [[-9, -3.6], [-9, 0], [-9, 3.6]];
      stovePos.forEach(function (q, i) {
        var g = new T.Group(); g.position.set(q[0], 0, q[1]); stoves.add(g);
        g.add(cyl(1.5, 1.6, .5, conc, 0, .25, 0, 40));
        var cut = i === 2;
        var body = new T.Mesh(cut ? new T.CylinderGeometry(1.25, 1.25, 8.4, 48, 1, true, P0, PL) : new T.CylinderGeometry(1.25, 1.25, 8.4, 48), stoveM); body.position.y = 4.7; g.add(body);
        var dome = new T.Mesh(cut ? new T.SphereGeometry(1.25, 40, 14, P0, PL, 0, Math.PI / 2) : new T.SphereGeometry(1.25, 40, 14, 0, Math.PI * 2, 0, Math.PI / 2), stoveM); dome.position.y = 8.9; g.add(dome);
        for (var k = 0; k < 6; k++) { var rr2 = new T.Mesh(new T.TorusGeometry(1.27, .03, 6, 48, cut ? PL : Math.PI * 2), steel); rr2.rotation.x = Math.PI / 2; if (cut) rr2.rotation.z = -P0 - PL + Math.PI / 2; rr2.position.y = 1.5 + k * 1.4; g.add(rr2); }
        if (cut) {
          /* ішкі құрылыс: жану камерасы + насадка (саңылаулы кірпіш) */
          var chk = M({ color: 0xffffff, map: rep2(H.texBrick(), 3, 8), roughness: .9 });
          var nas = new T.Mesh(new T.CylinderGeometry(1.15, 1.15, 6.6, 40, 1, false, P0, PL), chk); nas.position.y = 4.6; nas.userData.thin = 1; g.add(nas);
          var holes = new T.InstancedMesh(new T.BoxGeometry(.07, 6.4, .07), M({ color: 0x1a1210 }), 60), mh = new T.Matrix4(), hi = 0;
          for (var hx = -1; hx <= 1.01; hx += .22) for (var hz = -1; hz <= 1.01; hz += .22) { if (hi >= 60) break; var ah = Math.atan2(hx, hz); if (ah < 0) ah += Math.PI * 2; if (Math.hypot(hx, hz) > 1.05 || ah < P0 + .05) continue; mh.makeTranslation(hx, 4.6, hz); holes.setMatrixAt(hi++, mh); }
          holes.count = hi; holes.userData.thin = 1; g.add(holes);
          var cc = new T.Mesh(new T.CylinderGeometry(.42, .42, 7.6, 24, 1, false, P0, PL), M({ color: 0x5a2a18, emissive: 0xff5010, emissiveIntensity: .9, roughness: .8 })); cc.position.set(-.55, 4.8, -.55); cc.userData.thin = 1; g.add(cc);
          info(nas, "Насадка", "Ауа жылытқыштың ішіндегі мыңдаған саңылаулы кірпіш. Алдымен ыстық жану газы оларды қыздырады, кейін салқын ауа сол саңылаулардан өтіп, ≈1200 °C-қа дейін қызады.");
        }
        info(body, "Ауа жылытқыш (Каупер)", "Кезекпен жұмыс істейді: біреуі колошник газын жағып қызады, екіншісі салқын ауаны қыздырады. Ыстық ауа 900–1300 °C-қа дейін жетеді.");
        var noz2 = cyl(.32, .32, .6, steel, 1.35, 2.2, 0, 16); noz2.rotation.z = Math.PI / 2; g.add(noz2);
      });
      shadow(stoves);
      var chim = cyl(.55, .75, 16, M({ color: 0x8b8580, map: rep2(H.texConcrete(), 1, 6), roughness: .9 }), -12.5, 8, 0, 32); s.add(shadow(chim));
      [6, 12].forEach(function (yy) { s.add(cyl(.62, .62, .2, M({ color: 0xc23a2e, roughness: .6 }), -12.5, yy, 0, 32)); });
      info(chim, "Мұржа", "Ауа жылытқыштардағы жану газы осы мұржамен шығады.");
      /* ыстық ауа магистралі және салқын ауа */
      var hotM = M({ color: 0x6a5a50, metalness: .5, roughness: .6 });
      pipe([[-7.6, 2.2, 3.6], [-7.0, 2.2, 3.6], [-7.0, 3.9, 3.6], [-7.0, 3.9, 0], [-3.57, 3.9, 0]], .32, hotM, "hot");
      pipe([[-7.6, 2.2, 0], [-7.0, 2.2, 0], [-7.0, 3.9, 0]], .25, hotM, "hot");
      pipe([[-7.6, 2.2, -3.6], [-7.0, 2.2, -3.6], [-7.0, 3.9, -3.6], [-7.0, 3.9, 0]], .25, hotM, "hot");
      pipe([[-14.5, 1.0, 1.6], [-11.2, 1.0, 1.6], [-11.2, 1.0, 3.6], [-10.2, 1.0, 3.6]], .2, M({ color: 0x5b7a99, metalness: .4, roughness: .5 }), "cold");
      var blower = box(1.6, 1.2, 1.2, M({ color: 0x3f6fa8, metalness: .4, roughness: .45 }), -15.2, .6, 1.6); s.add(shadow(blower)); info(blower, "Ауа үрлеуіш", "Қуатты компрессор салқын ауаны ауа жылытқыштарға айдайды.");
      var spinners = []; var fan = new T.Group(); fan.position.set(-14.35, .6, 1.6); s.add(fan); for (var fb = 0; fb < 3; fb++) { var bl = box(.04, .9, .12, dark, 0, 0, 0); var pv = new T.Group(); pv.rotation.x = fb * Math.PI * 2 / 3; bl.position.y = .3; pv.add(bl); fan.add(pv); } spinners.push([fan, "x", 6]);

      /* ================= 5. Колошник газы: көтергіштер → түсіргіш → шаң ұстағыш ================= */
      var gasM = M({ color: 0x7d7a76, metalness: .5, roughness: .55 });
      [[1, 0], [0, 1], [-1, 0], [0, -1]].forEach(function (q) { pipe([[q[0] * .8, 12.6, q[1] * .8], [q[0] * 1.2, 14.6, q[1] * 1.2], [q[0] * .6 + .0, 16.0, q[1] * .6]], .2, gasM, "top"); });
      pipe([[0, 16.0, 0], [2.5, 16.0, -1.5], [8.2, 8.0, -6], [8.2, 6.4, -6]], .32, gasM, "top");
      var dc = new T.Group(); dc.position.set(8.2, 0, -6); s.add(dc);
      dc.add(cyl(1.3, 1.3, 2.4, gasM, 0, 5.0, 0, 40)); dc.add(cyl(1.3, .3, 1.6, gasM, 0, 3.0, 0, 40)); dc.add(cyl(.3, .3, .6, dark, 0, 1.9, 0, 16));
      [[-1, -1], [1, -1], [-1, 1], [1, 1]].forEach(function (q) { dc.add(box(.16, 4.4, .16, blue, q[0] * .95, 2.2, q[1] * .95)); });
      info(shadow(dc), "Шаң ұстағыш", "Колошник газы мұнда кенет баяулап, бағытын өзгертеді: ауыр шаң түбіне түседі. Кейін газ скрубберде сумен жуылып, ауа жылытқыштарға отын болып барады.");
      pipe([[8.2, 4.0, -7.3], [8.2, 1.0, -8.5], [-9, 1.0, -8.5], [-9, 1.0, -4.9]], .22, gasM, "top");

      /* ================= 6. Шихта конвейері (таспа қозғалады) ================= */
      var belt = new T.Group(); s.add(belt);
      var A0 = new T.Vector3(13.2, .9, 0), A1 = new T.Vector3(1.1, 13.9, 0), dirB = A1.clone().sub(A0), LB = dirB.length(); dirB.normalize();
      var angB = Math.atan2(dirB.y, dirB.x);
      var gal = new T.Mesh(new T.BoxGeometry(LB, .45, 1.1), M({ color: 0x9a9fa5, map: rep2(H.texBrushed("gal", "#9aa0a6", "rgba(255,255,255,.2)"), 12, 1), metalness: .6, roughness: .45 }));
      gal.position.copy(A0.clone().add(A1).multiplyScalar(.5)).add(new T.Vector3(0, -.35, 0)); gal.rotation.z = angB; belt.add(gal);
      var beltS = new T.Mesh(new T.BoxGeometry(LB, .04, .8), M({ color: 0x1c1c1c, roughness: .9 })); beltS.position.copy(A0.clone().add(A1).multiplyScalar(.5)).add(new T.Vector3(0, -.1, 0)); beltS.rotation.z = angB; belt.add(beltS);
      [[.45], [-.45]].forEach(function (q) { var rl = box(LB, .05, .05, yel, 0, 0, 0); rl.position.copy(A0.clone().add(A1).multiplyScalar(.5)).add(new T.Vector3(0, .35, q[0])); rl.rotation.z = angB; belt.add(rl); });
      for (var ts = 0; ts < 6; ts++) { var u = .1 + ts * .16, pp = A0.clone().lerp(A1, u); var leg = box(.22, pp.y - .4, .22, blue, pp.x, (pp.y - .4) / 2, 0); belt.add(leg); var leg2 = box(1.3, .14, .14, blue, pp.x, pp.y - .45, 0); leg2.rotation.y = Math.PI / 2; belt.add(leg2); }
      var hopG = new T.Group(); hopG.position.set(13.2, 0, 0); belt.add(hopG); var hb = cyl(1.3, .5, 1.4, stoveM, 0, 1.8, 0, 4); hb.rotation.y = Math.PI / 4; hopG.add(hb); [[-1, -1], [1, -1], [-1, 1], [1, 1]].forEach(function (q) { hopG.add(box(.14, 2.4, .14, blue, q[0] * .8, 1.2, q[1] * .8)); });
      info(shadow(belt), "Шихта конвейері", "Кен, кокс және әктас кезекпен, белгілі салмақпен таспаға түсіп, колошниктің бункеріне жеткізіледі. Таспа тәулік бойы тоқтамайды.");
      /* таспадағы шихта кесектері */
      var NB = 70, lumps = new T.InstancedMesh(new T.DodecahedronGeometry(.13, 0), M({ color: 0xffffff, roughness: .9 }), NB), LU = [], mL = new T.Matrix4(), cL = new T.Color();
      for (var lu = 0; lu < NB; lu++) { var typ = Math.floor(lu / 7) % 3; LU.push({ u: lu / NB, t: typ, o: (rnd(lu) - .5) * .4 }); cL.setHex(typ === 0 ? 0x8a3a24 : typ === 1 ? 0x2a2725 : 0xd8d2c4); lumps.setColorAt(lu, cL); }
      lumps.castShadow = true; s.add(lumps); info(lumps, "Шихта", "Қызыл-қоңыр — темір кені (агломерат, окатыш), қара — кокс, ақшыл — әктас.");

      /* ================= 7. Шығару алаңы: летка, науа, скиммер, миксер-вагон, шлак ковшы ================= */
      var ch2 = new T.Group(); s.add(ch2);
      var plat = box(7.5, .25, 6, conc, 6.2, 2.0, 0); ch2.add(plat);
      [[3, -2.6], [9.6, -2.6], [3, 2.6], [9.6, 2.6], [6.3, -2.6], [6.3, 2.6]].forEach(function (q) { ch2.add(box(.4, 1.9, .4, conc, q[0], .95, q[1])); });
      var runnerM = M({ color: 0x3a2e28, roughness: .9 });
      ch2.add(box(3.2, .3, .7, runnerM, 3.9, 2.2, 0)); ch2.add(box(3.0, .3, .5, runnerM, 6.9, 2.2, .9)); ch2.add(box(2.0, .3, .5, runnerM, 5.6, 2.2, -1.4));
      var liq = new T.Mesh(new T.BoxGeometry(3.1, .06, .42), M({ color: 0xffc050, emissive: 0xff8010, emissiveIntensity: 1.8 })); liq.position.set(3.9, 2.36, 0); liq.userData.keep = 1; ch2.add(liq);
      var liq2 = new T.Mesh(new T.BoxGeometry(2.9, .06, .3), liq.material); liq2.position.set(6.9, 2.36, .9); liq2.userData.keep = 1; ch2.add(liq2);
      var liq3 = new T.Mesh(new T.BoxGeometry(1.9, .06, .3), M({ color: 0xe0b060, emissive: 0x9a5010, emissiveIntensity: 1.1 })); liq3.position.set(5.6, 2.36, -1.4); liq3.userData.keep = 1; ch2.add(liq3);
      var skim = box(.08, .5, .9, M({ color: 0x8a8278, roughness: .9 }), 5.0, 2.45, 0); ch2.add(skim);
      var tapStream = new T.Mesh(new T.CylinderGeometry(.09, .12, 1.6, 12), liq.material); tapStream.position.set(8.5, 1.4, 2.0); tapStream.userData.keep = 1; ch2.add(tapStream);
      /* летка: горн қабырғасынан науаға */
      var tapHole = pipe([[2.2, 1.0, 0], [2.6, 1.4, 0], [2.6, 2.3, 0]], .12, M({ color: 0xffb040, emissive: 0xff6a10, emissiveIntensity: 1.6 }), "iron", ch2);
      info(ch2, "Шығару алаңы", "Летка ашылғанда шойын мен шлак науамен ағады. Скиммер деп аталатын бөгет қалқыған шлакты ұстап, бүйір науаға бұрады.");
      /* миксер-вагон (торпеда) рельсте */
      var tor = new T.Group(); tor.position.set(8.6, 0, 2.2); s.add(tor);
      var tb = new T.Mesh(new T.CapsuleGeometry(.75, 2.4, 8, 24), M({ color: 0x5a5550, metalness: .5, roughness: .6 })); tb.rotation.z = Math.PI / 2; tb.position.y = 1.05; tor.add(tb);
      tor.add(cyl(.35, .35, .25, dark, 0, 1.85, 0, 20));
      [-1.3, 1.3].forEach(function (x) { tor.add(box(.8, .4, 1.2, dark, x, .3, 0)); [-.45, .45].forEach(function (z) { var wh = cyl(.22, .22, .1, steel, x, .22, z, 16); wh.rotation.x = Math.PI / 2; tor.add(wh); }); });
      info(shadow(tor), "Миксер-вагон", "Іші отқа төзімді кірпішпен қапталған «торпеда». Сұйық шойынды суытпай болат балқыту цехына жеткізеді.");
      var rails = new T.Group(); s.add(rails); [-.45, .45].forEach(function (z) { rails.add(box(26, .08, .08, steel, 8, .04, 2.2 + z)); }); for (var sl = -4.5; sl < 21; sl += .6) rails.add(box(.18, .05, 1.3, M({ color: 0x5a4632, roughness: .9 }), sl, .02, 2.2));
      var pot = new T.Group(); pot.position.set(5.4, 0, -3.4); s.add(pot); pot.add(cyl(.7, .45, 1.1, dark, 0, .85, 0, 24)); var potL = cyl(.62, .62, .06, liq3.material, 0, 1.35, 0, 24); potL.userData.keep = 1; pot.add(potL); [-.75, .75].forEach(function (x) { pot.add(box(.3, .3, 1.2, dark, x, .2, 0)); });
      info(shadow(pot), "Шлак ковшы", "Шлак ковшқа құйылып, шлак өңдеу орнына әкетіледі. Одан цемент, тыңайтқыш, жол төсемі жасалады.");
      var sparkN = 80, sparks = H.pts(sparkN, .09, ctx.glow, true); sparks.userData.keep = 1; s.add(sparks); var SP = []; for (var spi = 0; spi < sparkN; spi++) SP.push({ k: rnd(spi * 2.3), vx: rnd(spi + 1) - .5, vz: rnd(spi + 5) - .5, vy: .6 + rnd(spi + 9) }); var spc = sparks.geometry.attributes.color.array; for (var q2 = 0; q2 < sparkN; q2++) { spc[q2 * 3] = 1; spc[q2 * 3 + 1] = .75; spc[q2 * 3 + 2] = .3; }
      sparks.geometry.attributes.color.needsUpdate = true;

      /* ================= 8. Эстакада, баспалдақ ================= */
      var str = new T.Group(); s.add(str);
      [[-3.2, -3.2], [3.2, -3.2], [-3.2, 3.2], [3.2, 3.2]].forEach(function (q) { str.add(box(.3, 12.6, .3, blue, q[0], 6.3, q[1])); });
      [4.6, 8.4, 12.4].forEach(function (yy) { [-3.2, 3.2].forEach(function (z) { str.add(box(6.7, .18, .18, blue, 0, yy, z)); str.add(box(.18, .18, 6.7, blue, z, yy, 0)); }); });
      shadow(str);
      info(str, "Пеш каркасы", "Колошник жабдығы мен газ құбырларының салмағын көтеретін болат каркас.");

      /* ================= 9. Жұмысшылар ================= */
      var workers = [];
      function worker(pathFn, suit, helmC, lance) {
        var g = new T.Group(), body = M({ color: suit, roughness: suit === 0xc8ccd0 ? .3 : .7, metalness: suit === 0xc8ccd0 ? .6 : 0 }), skin = M({ color: 0xc98f6a, roughness: .8 }), helm = M({ color: helmC || 0xf2f2f2, roughness: .4 });
        var torso = new T.Mesh(new T.CapsuleGeometry(.11, .26, 4, 10), body); torso.position.y = .66; g.add(torso);
        var hd = new T.Mesh(new T.SphereGeometry(.085, 14, 10), suit === 0xc8ccd0 ? M({ color: 0x2a3a4a, metalness: .8, roughness: .2 }) : skin); hd.position.y = .95; g.add(hd);
        var hm = new T.Mesh(new T.SphereGeometry(.098, 14, 8, 0, Math.PI * 2, 0, Math.PI / 2), helm); hm.position.y = .97; g.add(hm);
        var legs = [], arms = [];
        [-.055, .055].forEach(function (z) { var lp = new T.Group(); lp.position.set(0, .45, z); var lgm = new T.Mesh(new T.CapsuleGeometry(.045, .3, 4, 8), body); lgm.position.y = -.2; lp.add(lgm); g.add(lp); legs.push(lp); var ap = new T.Group(); ap.position.set(0, .8, z * 2.4); var am = new T.Mesh(new T.CapsuleGeometry(.035, .24, 4, 8), body); am.position.y = -.16; ap.add(am); g.add(ap); arms.push(ap); });
        if (lance) { var ln = cyl(.015, .015, 1.4, steel, .6, .62, 0, 6); ln.rotation.z = Math.PI / 2 - .2; g.add(ln); }
        info(g, suit === 0xc8ccd0 ? "Горновой (шойын шығарушы)" : "Оператор", suit === 0xc8ccd0 ? "Летканы ашып-жабады, шойын ағынын бақылайды. Жылу шағылыстыратын алюминийленген киім, бет қалқаны мен каска — міндетті." : "Пештің жұмысын бақылайды: ауа шығынын, температураны, қысымды тексереді.");
        g.traverse(function (x) { if (x.isMesh) x.castShadow = true; }); s.add(g); workers.push({ g: g, f: pathFn, legs: legs, arms: arms, t: workers.length * 3.7 });
      }
      worker(function (t) { return [3.3 + .25 * Math.sin(t * .5), 2.13, -.9, 0]; }, 0xc8ccd0, 0xc8ccd0, true);
      worker(function (t) { var u = .5 + .5 * Math.sin(t * .3); return [4.2 + u * 4.2, 2.13, -2.1, 0]; }, 0xc8ccd0, 0xc8ccd0);
      worker(function (t) { var u = .5 + .5 * Math.sin(t * .22); return [-11.2, 0, -5.6 + u * 11, 0]; }, 0xe86a1c);
      worker(function (t) { var a = t * .18; return [2.0 * Math.cos(a), 12.88, 2.0 * Math.sin(a), 0]; }, 0x2f6db5);

      /* ================= 10. Ағындар: құбыр ішінде; пеш ішінде газ ↑, тамшылар ↓ ================= */
      var SCOL = { hot: 0xff8a40, cold: 0x9fd0ff, top: 0xb8c4cc, iron: 0xffc050, slag: 0xe0b060, belt: 0xffffff, gas: 0xffd080 };
      var PER = 24, flow = H.pts(LINES.length * PER, .2, ctx.glow); flow.userData.keep = 1; flow.material.depthTest = false; flow.renderOrder = 4; s.add(flow);
      var fc = flow.geometry.attributes.color.array, ccol = new T.Color();
      function setFlowEmph(list) { for (var li2 = 0; li2 < LINES.length; li2++) { var on = !list || !list.length || list.indexOf(LINES[li2].s) >= 0; ccol.setHex(SCOL[LINES[li2].s] || 0xffffff); if (!on) ccol.multiplyScalar(.28); for (var pk = 0; pk < PER; pk++) { var j = (li2 * PER + pk) * 3; fc[j] = ccol.r; fc[j + 1] = ccol.g; fc[j + 2] = ccol.b; } } flow.geometry.attributes.color.needsUpdate = true; }
      setFlowEmph(null);
      var GN = 420, gas = H.pts(GN, .12, ctx.glow, true); gas.userData.keep = 1; s.add(gas); var GD = []; for (var gi = 0; gi < GN; gi++) GD.push({ k: rnd(gi * 1.9), a: P0 + rnd(gi + 3) * PL, r: Math.sqrt(rnd(gi + 7)) });
      var gcA = gas.geometry.attributes.color.array, cA = new T.Color(), cB = new T.Color(0x6aa8ff);
      var DN = 120, drips = H.pts(DN, .1, ctx.glow, true); drips.userData.keep = 1; s.add(drips); var DD = []; for (var di = 0; di < DN; di++) DD.push({ k: rnd(di * 4.1), a: P0 + rnd(di + 2) * PL, r: .3 + rnd(di + 8) * 1.3 });
      var dcA = drips.geometry.attributes.color.array; for (var dq = 0; dq < DN; dq++) { var sl2 = dq % 4 === 0; dcA[dq * 3] = 1; dcA[dq * 3 + 1] = sl2 ? .85 : .62; dcA[dq * 3 + 2] = sl2 ? .45 : .2; } drips.geometry.attributes.color.needsUpdate = true;
      /* мұржа түтіні */
      var SMK = window.X3SMOKE(ctx, -12.5, 16.3, 0, { n: 26, op: .5, h: 6, size: 1.3, drift: 1.6, col: 0xa9a7a4 }), smoke = SMK.obj;
      /* Рентген: температура градиенті */
      var gcv = document.createElement("canvas"); gcv.width = 4; gcv.height = 256; var gx = gcv.getContext("2d"), gg = gx.createLinearGradient(0, 0, 0, 256);
      gg.addColorStop(0, "#3d7bff"); gg.addColorStop(.25, "#7ee0b8"); gg.addColorStop(.55, "#ffd60a"); gg.addColorStop(.8, "#ff3b30"); gg.addColorStop(.88, "#ffffff"); gg.addColorStop(1, "#ff7a30"); gx.fillStyle = gg; gx.fillRect(0, 0, 4, 256);
      var gtx = new T.CanvasTexture(gcv); gtx.encoding = T.sRGBEncoding;
      var heat = new T.Mesh(new T.LatheGeometry(PRO.map(function (q) { return new T.Vector2(q[1] - .1, q[0]); }), 64), new T.MeshBasicMaterial({ map: gtx, transparent: true, opacity: .32, side: T.DoubleSide, depthWrite: false }));
      heat.userData.keep = 1; heat.visible = false; s.add(heat);
      function tag(text, y, col2) { var c = document.createElement("canvas"); c.width = 256; c.height = 64; var x = c.getContext("2d"); x.fillStyle = "rgba(10,14,20,.75)"; if (x.roundRect) { x.beginPath(); x.roundRect(4, 8, 248, 48, 24); x.fill(); } else x.fillRect(4, 8, 248, 48); x.fillStyle = col2; x.font = "700 30px system-ui,sans-serif"; x.textAlign = "center"; x.textBaseline = "middle"; x.fillText(text, 128, 33); var t = new T.CanvasTexture(c); t.encoding = T.sRGBEncoding; var sp = new T.Sprite(new T.SpriteMaterial({ map: t, transparent: true, depthTest: false })); sp.scale.set(2.2, .55, 1); sp.position.set(rAt(y) + 1.4, y, .8); sp.userData.keep = 1; sp.renderOrder = 6; sp.visible = false; s.add(sp); return sp; }
      var xtags = [tag("≈200 °C", 11.0, "#9fc4ff"), tag("200–700 °C", 9.4, "#7ee0b8"), tag("≈850 °C", 7.7, "#ffe27a"), tag("≤1200 °C", 6.0, "#ffb070"), tag("≤2000 °C", YT, "#ff6a5a"), tag("≈1500 °C", 1.2, "#ffb070")];

      /* ---- кезең белгілері ---- */
      var STEPS = (ctx.innerS || X.domna).steps, HLs = [];
      STEPS.forEach(function (st) {
        var g = new T.Group(); g.visible = false; g.userData.keep = 1; s.add(g); var mats = [];
        (st.band || []).forEach(function (b) {
          var bc = new T.Color(b[2]); bc.offsetHSL(0, .3, -.08);
          var m = new T.MeshBasicMaterial({ color: bc, transparent: true, opacity: .35, side: T.DoubleSide, depthWrite: false });
          var y0 = b[0], y1 = b[1], pts2 = [new T.Vector2(rAt(y0) - .12, y0), new T.Vector2(rAt((y0 + y1) / 2) - .12, (y0 + y1) / 2), new T.Vector2(rAt(y1) - .12, y1)];
          var c = new T.Mesh(new T.LatheGeometry(pts2, 64, P0, PL), m); c.userData.keep = 1; c.renderOrder = 3; g.add(c); mats.push([m, .25, .5]);
          [y0, y1].forEach(function (yy) { var e = new T.Mesh(new T.TorusGeometry(rAt(yy) + TH + .08, .06, 8, 72), new T.MeshBasicMaterial({ color: bc, transparent: true, opacity: .95, depthWrite: false })); e.rotation.x = Math.PI / 2; e.position.y = yy; e.userData.keep = 1; g.add(e); mats.push([e.material, .65, 1]); });
        });
        (st.hl || []).forEach(function (h) { var m = new T.MeshBasicMaterial({ color: 0xffd54a, transparent: true, opacity: .4, depthWrite: false, blending: T.AdditiveBlending, side: T.DoubleSide }); var r = new T.Mesh(new T.RingGeometry(h[2] * .92, h[2], 64), m); r.rotation.x = -Math.PI / 2; r.position.set(h[0], .05, h[1]); r.userData.keep = 1; g.add(r); mats.push([m, .25, .6]); });
        HLs.push({ g: g, m: mats, fl: st.fl || null });
      });
      var curStep = -2, mode = "real";
      function freeOn() { var h = ctx.R.domElement.closest && ctx.R.domElement.closest(".x3"); return h && h.classList.contains("x3-free"); }
      ctx.v2 = 1; ctx.S0dmin = X.domna.dmin; var PROC = window.X3PROC ? window.X3PROC(ctx, X.domna) : null;
      var pv3 = new T.Vector3();
      return {
        onMode: function (m) {
          mode = m;
          bandsCut.forEach(function (b) { b.visible = m !== "ext"; }); bandsFull.forEach(function (b) { b.visible = m === "ext"; });
          tuy.children.forEach(function (g) { if (g.userData.cut) g.visible = m === "ext"; });
          heat.visible = m === "xray"; xtags.forEach(function (t) { t.visible = m === "xray"; });
          flow.visible = m !== "ext" && m !== "chem"; gas.visible = drips.visible = m === "real" || m === "xray" || m === "bp";
          raceways.forEach(function (r) { r.visible = m !== "ext"; });
          workers.forEach(function (w) { w.g.visible = m === "ext" || m === "real"; });
          smoke.visible = sparks.visible = m === "ext" || m === "real"; shaftL.visible = shaftL2.visible = m !== "ext";
          lumps3.visible = m !== "ext"; backs.forEach(function (b) { b.visible = m !== "ext"; }); iron.visible = slag.visible = chute.visible = m !== "ext";
        },
        update: function (dt, t, step) {
          if (PROC) PROC.update(mode);
          var st2 = freeOn() ? -1 : (step == null ? ctx.step : step);
          if (st2 !== curStep) { curStep = st2; HLs.forEach(function (h, i) { h.g.visible = i === st2; }); setFlowEmph(st2 >= 0 && HLs[st2] ? HLs[st2].fl : null); }
          if (curStep >= 0 && HLs[curStep]) { var pz = .5 + .5 * Math.sin(t * 2.4); HLs[curStep].m.forEach(function (q) { q[0].opacity = q[1] + (q[2] - q[1]) * pz; }); }
          spinners.forEach(function (sp2) { sp2[0].rotation[sp2[1]] += dt * sp2[2]; });
          chute.rotation.y += dt * .9;
          /* шихта кесектері баяу түседі */
          if (lumps3.visible) placeLumps(Math.min(dt, .1));
          /* фурма алдындағы жалын */
          for (var ri = 0; ri < raceways.length; ri++) { var q = .8 + .2 * Math.sin(t * 11 + ri * 1.7) + .1 * Math.sin(t * 27 + ri); raceways[ri].scale.set(q, .7 * q, q); raceways[ri].material.opacity = .6 + .3 * q - .2; }
          hearthL.intensity = 4.5 + .8 * Math.sin(t * 5);
          /* таспа */
          for (var lu2 = 0; lu2 < NB; lu2++) { var e = LU[lu2]; e.u = (e.u + dt * .035) % 1; pv3.copy(A0).lerp(A1, e.u); mL.makeRotationY(lu2); mL.setPosition(pv3.x, pv3.y + .02, e.o); lumps.setMatrixAt(lu2, mL); }
          lumps.instanceMatrix.needsUpdate = true;
          /* шойын ағыны (жылтылдайды) */
          var gl2 = 1.5 + .4 * Math.sin(t * 6); liq.material.emissiveIntensity = gl2; tapStream.scale.set(1 + .1 * Math.sin(t * 13), 1, 1 + .1 * Math.sin(t * 13));
          /* ұшқындар */
          var sp = sparks.geometry.attributes.position.array; for (var k = 0; k < sparkN; k++) { var d = SP[k]; d.k += dt * .9; if (d.k > 1) d.k -= 1; sp[k * 3] = 2.7 + d.vx * d.k * 1.6 + d.k * .9; sp[k * 3 + 1] = 2.3 + d.vy * d.k * 1.4 - d.k * d.k * 1.4; sp[k * 3 + 2] = d.vz * d.k * 1.6; } sparks.geometry.attributes.position.needsUpdate = true;
          /* газ ↑ (пеш ішінде, түсі температураға қарай) */
          if (gas.visible) { var gp = gas.geometry.attributes.position.array; for (var g2 = 0; g2 < GN; g2++) { var G = GD[g2]; G.k += dt * .08; if (G.k > 1) G.k -= 1; var yy = YT + G.k * (11.2 - YT), rr = rAt(yy) * .9 * G.r; gp[g2 * 3] = rr * Math.sin(G.a); gp[g2 * 3 + 1] = yy; gp[g2 * 3 + 2] = rr * Math.cos(G.a); cA.setHex(0xfff0c0).lerp(new T.Color(0xff7a30), cl(G.k * 2, 0, 1)).lerp(cB, cl(G.k * 1.4 - .4, 0, 1)); gcA[g2 * 3] = cA.r; gcA[g2 * 3 + 1] = cA.g; gcA[g2 * 3 + 2] = cA.b; } gas.geometry.attributes.position.needsUpdate = true; gas.geometry.attributes.color.needsUpdate = true;
            var dp = drips.geometry.attributes.position.array; for (var d2 = 0; d2 < DN; d2++) { var Dd = DD[d2]; Dd.k += dt * .35; if (Dd.k > 1) Dd.k -= 1; var y3 = 4.0 - Dd.k * 2.1; dp[d2 * 3] = Dd.r * Math.sin(Dd.a); dp[d2 * 3 + 1] = y3; dp[d2 * 3 + 2] = Dd.r * Math.cos(Dd.a); } drips.geometry.attributes.position.needsUpdate = true; }
          /* құбыр ағыны */
          if (flow.visible) { var fp = flow.geometry.attributes.position.array, v3 = new T.Vector3(); for (var l3 = 0; l3 < LINES.length; l3++) { var Ln = LINES[l3]; for (var pk2 = 0; pk2 < PER; pk2++) { var u2 = ((pk2 / PER) + t * .9 / Ln.L) % 1; Ln.c.getPointAt(u2, v3); var jj = (l3 * PER + pk2) * 3; fp[jj] = v3.x; fp[jj + 1] = v3.y; fp[jj + 2] = v3.z; } } flow.geometry.attributes.position.needsUpdate = true; }
          /* түтін */
          SMK.update(dt);
          /* жұмысшылар */
          workers.forEach(function (w) { w.t += dt; var p = w.f(w.t), p2 = w.f(w.t + .05), dx = p2[0] - p[0], dz = p2[2] - p[2], mv = Math.hypot(dx, dz) > 1e-4; w.g.position.set(p[0], p[1], p[2]); if (mv) w.g.rotation.y = Math.atan2(dx, dz) - Math.PI / 2; var sw = mv ? Math.sin(w.t * 7) * .55 : 0; w.legs[0].rotation.z = sw; w.legs[1].rotation.z = -sw; w.arms[0].rotation.z = -sw * .7; w.arms[1].rotation.z = sw * .7; });
        }
      };
    }
  };
  try { (window.X3LIST || []).forEach(function (l) { if (l[0] === "domna") { l[1] = "Домна пеші"; l[2] = "Кен, кокс, әктас → шойын мен шлак"; } }); } catch (e) {}
  X.domna.v2 = 1;
  /* «Негізгі ақпарат»: сайттың алдыңғы нұсқасындағы (V188) мәтін мен жазулар, жаңа модельде */
  if (window.X3INNER) window.X3INNER("domna", {"q": "Домна пешінде шойын қалай алынады?", "steps": [{"t": "Домна пеші — кесінді", "d": "Биіктігі 30 м-ге жететін мұнара. Жоғарыдан <b>шихта</b> түседі, төменнен <b>ыстық ауа</b> үрленеді. Екі ағын бір-біріне қарсы қозғалады.", "cam": [-0.35, 0.2, 26], "tg": [0, 6.5, 0]}, {"t": "Шихта: кен + кокс + әктас", "d": "Колошниктен кезекпен темір кені (Fe₂O₃), кокс (C) және әктас (CaCO₃) салынады. Қабаттар баяу төмен жылжиды.", "ref": 1}, {"t": "Фурмалар: 1900 °C", "d": "Фурмалардан 1200 °C ауа үрленеді. <b>1-кезең.</b> Кокс жанады: <b>C + O₂ → CO₂</b> (жылу бөлінеді). <b>2-кезең.</b> CO₂ ыстық кокспен әрекеттеседі: <b>CO₂ + C → 2CO</b>. Түзілген CO — басты тотықсыздандырғыш.", "ref": 3}, {"t": "Тотықсыздану аймағы", "d": "Көтерілген CO кенді біртіндеп тотықсыздандырады: <b>Fe₂O₃ → Fe₃O₄ → FeO → Fe</b>. <b>3-кезең:</b> <b>Fe₂O₃ + 3CO → 2Fe + 3CO₂</b> (қадаммен: FeO + CO → Fe + CO₂). Жоғарыда 200 °C, төменде 1000 °C-тан жоғары.", "cam": [0.35, 0.12, 15], "tg": [0, 7.6, 0], "band": [[5.2, 10.3, 14721088]]}, {"t": "Шлак және шойын", "d": "<b>4-кезең.</b> Әктас ыдырайды: <b>CaCO₃ → CaO + CO₂</b>. <b>5-кезең.</b> CaO бос жынысты байланыстырады: <b>CaO + SiO₂ → CaSiO₃</b> (шлак). Сұйық темір ауыр, ол төменге жиналады, шлак оның үстінде қалқиды. Шойын — темір мен көміртек қорытпасы (≈4 % C, аздап Si, Mn, P, S), летка арқылы шығарылады.", "cam": [0.5, 0.16, 12], "tg": [1.5, 1.5, 0], "band": [[0.6, 2.1, 16756800]]}], "labels": [{"p": [0, 11.3, 0.4], "t": "Колошник", "u": "шихта түседі", "o": [-70, -30], "s": [0, 1]}, {"p": [0, 12.2, 0.3], "t": "Fe₂O₃ · C · CaCO₃", "u": "кен, кокс, әктас", "o": [-90, 10], "s": [1]}, {"p": [0.8, 14.6, 0], "t": "Колошник газы", "u": "CO, CO₂, N₂ — жоғары шығады", "o": [70, -20], "s": [0, 1]}, {"p": [0.8, 2.85, 0.3], "t": "Фурма", "u": "ыстық ауа 1200 °C", "o": [60, -10], "s": [0, 2], "hot": 1}, {"p": [1.6, 2.75, 0.5], "t": "C + O₂ → CO₂", "u": "≈1900 °C", "o": [-130, 40], "s": [2], "hot": 1}, {"p": [-0.3, 3.6, 0.3], "t": "CO₂ + C → 2CO", "u": "CO түзіледі", "o": [-120, -60], "s": [2]}, {"p": [0, 9.4, 0], "t": "Fe₂O₃ → Fe₃O₄", "u": "≈400–500 °C", "o": [-80, 0], "s": [3]}, {"p": [0, 7.7, 0], "t": "Fe₃O₄ → FeO", "u": "≈600–700 °C", "o": [-80, 0], "s": [3]}, {"p": [0, 6.1, 0], "t": "FeO + CO → Fe + CO₂", "u": "≈800–1000 °C", "o": [-90, 0], "s": [3], "hot": 1}, {"p": [0, 1.75, 0.3], "t": "Шлак", "u": "CaSiO₃", "o": [-80, -10], "s": [0, 4]}, {"p": [0, 1, 0.3], "t": "Шойын", "u": "Fe–C қорытпасы (C ≈ 4 %, Si, Mn, P, S), 1500 °C", "o": [-80, 20], "s": [0, 4], "hot": 1}, {"p": [2.55, 1, 0], "t": "Летка", "u": "шойын шығару", "o": [60, 20], "s": [4]}]});
  setTimeout(function () { var c = window.X3CUR; if (c && c.key === "domna" && !c.v2 && c.box && c.box.isConnected && typeof window.chbRR === "function") window.chbRR(); }, 0);
})();
/* chembilim · 3D түсіндірме: «Алюминий электролизі» (V195, нөлден жаңа, X3K + X3PROC)
   Электролиз цехы: глинозем силосы → тығыз ағынды құбыр → ванналар қатары (6 ванна, біреуі кесінді) ← түзеткіш (тұрақты ток);
   ванна: болат қаптама, отқа төзімді қабат, көміртек катод, коллектор шиналары, сұйық алюминий, криолит балқымасы,
   қабық, 16 күйдірілген анод, анод арқалығы, нүктелік қоректендіргіштер, газ жинағыш; анод алмастырғыш кран; вакуум-ковш;
   газ тазарту (құрғақ скруббер). Дереккөздер: Wikipedia «Hall–Héroult process»; SMM / metal.com (Павлодар кластері). */
(function () {
  var X = window.X3D, H = window.X3H; if (!X || !H || !window.THREE || !window.X3K) return;
  var old = X.al || {};
  var MX = -1.8, CW = 2.6, CL = 5.2;           /* басты ванна: орталығы, ені (x), ұзындығы (z) */
  var Y = { sh0: .1, sh1: 1.5, cat0: .38, cat1: .7, al1: .95, bath1: 1.25, crust1: 1.38, an0: .99, an1: 1.45, beam: 2.75 };
  var CELLS = [-9, -5.4, -1.8, 1.8, 5.4, 9];
  function fr(lead, rows) { return lead + '<span class="x3-fr">' + rows.map(function (r) { return "<i>" + r[0] + "</i><b>" + r[1] + "</b>"; }).join("") + "</span>"; }
  var jr = old.journey ? JSON.parse(JSON.stringify(old.journey)) : null;
  if (jr) jr.path = [[MX, 2.9, -1.2], [MX, 2.1, -1.2], [MX, 1.42, -1.2], [MX, 1.18, -1.05], [MX + .25, 1.1, -.85], [MX + .45, 1.02, -.7], [MX + .55, .9, -.55], [MX + .6, .82, -.45]];

  X.al = {
    q: "Алюминий электролизі", theme: "warm", bg: ["#2f2a28", "#090807"], fov: 34, exposure: 1.0, dmin: 1.4, dmax: 60,
    mode0: "ext", free: { az: .35, el: .4, d: 34, tg: [0, 2, 0], bx: [-18, 18], bz: [-10, 10], by: [0, 8] },
    kz: '<p>Қазақстанда алюминий толық циклмен өндіріледі (ERG, Павлодар кластері). Боксит Қостанай және Павлодар облыстарында өндіріледі (жылына ≈5,5 млн т). <b>Павлодар глинозем зауыты</b> одан жылына ≈1,3 млн т глинозем (Al₂O₃) алады — Орталық Азиядағы жалғыз глинозем зауыты.</p><p><b>Қазақстан электролиз зауыты</b> (Павлодар) глиноземді осы әдіспен жылына ≈260 мың т алюминийге айналдырады (SMM). Электр көп жұмсалатындықтан зауыт Екібастұз көмірімен жұмыс істейтін электр станцияларына жақын.</p>',
    micro: old.micro, journey: jr,
    tags: [
      { p: [MX, Y.an1 - .1, -.4], t: "Анодтар (көміртек)", u: "2O²⁻ + C → CO₂ + 4e⁻ · жұмсалады", c: "#555", r: 0 },
      { p: [MX - .9, 1.1, -.05], t: "Криолит балқымасы · 940–980 °C", u: "Na₃AlF₆ + еріген Al₂O₃", c: "#ff8a30" },
      { p: [MX + .9, .83, -.05], t: "Сұйық алюминий", u: "Al³⁺ + 3e⁻ → Al · түбіне жиналады", c: "#c8d0d8" },
      { p: [MX - .6, .55, -.05], t: "Катод (көміртек блоктар)", u: "ток коллектор шиналарымен шығады", c: "#3a3a3a" },
      { p: [MX + .5, 1.33, -.05], t: "Қабық және глинозем қабаты", u: "жылуды сақтайды", c: "#e8e4dc" },
      { p: [MX, 2.55, -1.3], t: "Нүктелік қоректендіргіш", u: "қабықты тесіп, Al₂O₃ себеді", c: "#ffd54a" },
      { p: [MX, Y.beam, -2.2], t: "Анод арқалығы", u: "анодтарды ұстайды, ток береді", c: "#9aa0a6" },
      { p: [MX + 1.6, .45, -2.9], t: "Шина", u: "ваннадан ваннаға тұрақты ток", c: "#d89a5a" },
      { p: [-15.5, 2.2, 0], t: "Түзеткіш", u: "айнымалы → тұрақты ток · 100–300 кА", c: "#5ab0ff" },
      { p: [-14.5, 5.5, -6], t: "Глинозем силосы", u: "Al₂O₃ ұнтағы", c: "#e8e4dc" },
      { p: [14.5, 4.6, -6], t: "Газ тазарту (скруббер)", u: "фторидті глинозем ұстайды", c: "#9fb6c8" },
      { p: [0, 5.6, 0], t: "Анод алмастырғыш кран", u: "жаңа анод салады, қабықты бұзады", c: "#ffb040" },
      { p: [MX + 2.0, .9, 3.7], t: "Вакуум-ковш", u: "алюминийді сорып алады", c: "#c8d0d8" }
    ],
    steps: [
      { t: "Глинозем (Al₂O₃)", d: fr("Шикізат — ақ ұнтақ глинозем. Ол силостан құбырмен (сығылған ауамен) әр ваннаның бункерлеріне жеткізіледі.", [["Не", "Al₂O₃ — алюминий оксиді, бокситтен Байер әдісімен алынады"], ["Балқу t°", "2050 °C — тікелей балқыту тым қымбат"], ["Шешім", "балқыған криолитте ерітіп, 940–980 °C-та электролиздейді"]]), cam: [-.5, .25, 18], tg: [-10, 3, -3], hl: [[-14.5, -6, 2.0]], fl: ["alu"] },
      { t: "Түзеткіш: тұрақты ток", d: fr("Электролизге тек тұрақты ток жарайды. Түзеткіш станция айнымалы токты тұрақтыға айналдырады, ал ванналар бір-бірімен <b>тізбектей</b> жалғанады.", [["Ток күші", "100–300 кА (жүздеген мың ампер)"], ["Бір ваннаның кернеуі", "5 В-тан төмен"], ["Шина", "алюминий шиналар ваннадан ваннаға ток өткізеді"]]), cam: [-.4, .25, 20], tg: [-8, 1.5, 0], hl: [[-15.5, 0, 2.0]], fl: ["cur"] },
      { t: "Электролиз ваннасы: құрылысы", d: fr("Ванна — ішкі жағы көміртекпен қапталған болат «қорап».", [["Қаптама", "болат, сыртынан ауамен салқындайды"], ["Отқа төзімді қабат", "жылуды ұстайды"], ["Катод", "көміртек блоктар (кокс пен пек); 2–6 жылда ауыстырылады"], ["Коллектор шиналары", "болат, катодтан токты шығарады"]]), cam: [.05, .18, 8], tg: [MX, 1.0, 0], band: [[Y.sh0, Y.sh1, 0x9aa0a6, MX, -1.3, 1.6]], fl: ["cur"] },
      { t: "Криолит балқымасы", d: fr("Ваннада балқыған <b>криолит</b> бар — глинозем осында ериді.", [["Құрамы", "Na₃AlF₆ (криолит) + еріген Al₂O₃"], ["Температура", "940–980 °C"], ["Неге криолит", "таза криолит 1009 °C-та балқиды, глинозем оны одан да төмендетеді"], ["Тығыздығы", "2,1 г/мл-ден аз — алюминийден жеңіл, үстінде тұрады"]]), cam: [.05, .12, 6.5], tg: [MX, 1.1, 0], band: [[Y.al1, Y.bath1, 0xff8a30, MX, -1.3, 1.6]], fl: ["bub"] },
      { t: "Глинозем беру", d: fr("Глинозем ваннаға біркелкі, аз-аздан беріледі: алюминий шыққан сайын жаңасы қосылады.", [["Қоректендіргіш", "анод қатарларының ортасында, бірнеше нүктеде"], ["Қалай", "соққыш (плунжер) қабықты тесіп, мөлшерлегіш бір порция ұнтақ себеді"], ["Глинозем жетпесе", "«анод әсері»: кернеу күрт өседі, CF₄ газы бөлінеді"]]), cam: [.15, .35, 8], tg: [MX, 2.0, -1.2], hl: [[MX, -1.2, 1.0, 2.2]], fl: ["alu"] },
      { t: "Катодта: алюминий", d: fr("Ток әсерінен алюминий иондары түбіндегі катодқа барып, электрон алады.", [["Реакция", "Al³⁺ + 3e⁻ → Al"], ["Неге түбінде", "сұйық Al тығыздығы ≈2,3 г/мл — балқымадан ауыр"], ["Металл қабаты", "өзі де катод болып жұмыс істейді"]]), cam: [.1, .1, 6], tg: [MX, .85, 0], band: [[Y.cat1, Y.al1, 0xc8d0d8, MX, -1.3, 1.6]], fl: [] },
      { t: "Анодта: CO₂", d: fr("Оттек иондары анодқа барып, көміртекпен қосылады. Анод біртіндеп «жанып» таусылады.", [["Реакция", "2O²⁻ + C → CO₂ + 4e⁻"], ["Анодтар", "бір ваннада ≈24 күйдірілген анод, екі қатар"], ["Ауыстыру", "кран ескі анодты алып, жаңасын салады; әрқайсысын компьютер төмен түсіреді"]]), cam: [.1, .2, 7], tg: [MX, 1.6, -.5], band: [[Y.an0, Y.an1 + .2, 0x777777, MX, -1.3, 1.6]], fl: ["bub"] },
      { t: "Газды тазарту", d: fr("Ванна үстіндегі қақпақтар газды жинап, тазартуға жібереді.", [["Газ", "CO₂, аздап фторидтер (HF) және шаң"], ["Құрғақ скруббер", "фторидтерді глинозем сіңіреді, ол кейін ваннаға қайтады"], ["CO₂", "≈12,7 т CO₂ / 1 т алюминий (2012 жылғы бағалау)"]]), cam: [.45, .3, 20], tg: [8, 3.5, -3], hl: [[14.5, -6, 2.2]], fl: ["gas"] },
      { t: "Алюминийді сору", d: fr("Жиналған сұйық алюминийді <b>вакуум-ковш</b> сифон құбырымен сорып алады.", [["Жиілігі", "1–3 күнде бір рет"], ["Тазалығы", "99,5–99,8 % Al"], ["Әрі қарай", "құю цехында құймаға (чушкаға) не қорытпаға айналады"]]), cam: [.45, .2, 9], tg: [MX + 1.0, 1.2, 1.8], hl: [[MX + 2.0, 3.7, 1.1]], fl: ["al"] },
      { t: "Жалпы теңдеу және энергия", d: fr("Ваннада екі электрод реакциясы бірге жүреді.", [["Жалпы теңдеу", "2Al₂O₃ + 3C → 4Al + 3CO₂"], ["Электр шығыны", "≈15 кВт·сағ / 1 кг Al (теориялық минимум 6,23)"], ["Жұмыс тәртібі", "тәулік бойы тоқтамайды — балқыма қатып қалмауы керек"]]), cam: [.3, .32, 26], tg: [0, 2, 0], hl: [[MX, 0, 3.4]], fl: ["cur", "bub"] }
    ],
    labels: [
      { p: [-14.5, 5.5, -6], t: "Глинозем силосы", u: "Al₂O₃ ұнтағы", o: [60, -30], s: [0] },
      { p: [-9, 3.0, -2.0], t: "Ванна бункері", u: "глинозем жиналады", o: [60, -40], s: [0] },
      { p: [-15.5, 2.2, 0], t: "Түзеткіш", u: "тұрақты ток", o: [-40, -50], s: [1] },
      { p: [-7.2, .45, -2.9], t: "Шина", u: "ваннадан ваннаға", o: [40, 40], s: [1] },
      { p: [MX - 1.35, .8, -.05], t: "Болат қаптама", u: "", o: [-70, -10], s: [2] },
      { p: [MX - .9, .3, -.05], t: "Отқа төзімді қабат", u: "", o: [-70, 30], s: [2] },
      { p: [MX - .3, .55, -.05], t: "Катод", u: "көміртек блоктар", o: [-40, 60], s: [2] },
      { p: [MX + 1.1, .45, -.05], t: "Коллектор шинасы", u: "болат", o: [70, 30], s: [2] },
      { p: [MX - .5, 1.1, -.05], t: "Криолит балқымасы", u: "940–980 °C", o: [-90, -20], s: [3] },
      { p: [MX + .5, 1.33, -.05], t: "Қабық", u: "қатқан балқыма + глинозем", o: [70, -40], s: [3] },
      { p: [MX, 2.55, -1.3], t: "Қоректендіргіш", u: "плунжер қабықты тесіп, ұнтақ себеді", o: [70, -30], s: [4] },
      { p: [MX + .4, .83, -.05], t: "Al³⁺ + 3e⁻ → Al", u: "сұйық алюминий", o: [70, 20], s: [5] },
      { p: [MX - .3, 1.25, -.3], t: "2O²⁻ + C → CO₂ + 4e⁻", u: "анодтың астында", o: [-90, -30], s: [6] },
      { p: [MX + .3, 1.9, -.3], t: "Анод ұстағыш", u: "алюминий штанга", o: [80, -20], s: [6] },
      { p: [9, 3.6, -2.2], t: "Газ жинағыш", u: "CO₂, HF", o: [-40, -50], s: [7] },
      { p: [14.5, 4.6, -6], t: "Скруббер", u: "фторидті глинозем ұстайды", o: [40, -40], s: [7] },
      { p: [MX + 2.0, 1.2, 3.7], t: "Вакуум-ковш", u: "сифонмен сорады", o: [60, -30], s: [8] },
      { p: [MX + .9, .83, -.05], t: "Сұйық алюминий", u: "99,5–99,8 %", o: [70, 30], s: [8] }
    ],
    build: function (ctx) {
      var S = X.al, K = window.X3K(ctx, S, { scol: { alu: 0xf2efe6, cur: 0x6ad0ff, gas: 0xb8c4cc, bub: 0xd8e8ff, al: 0xe0e8f0 }, shadow: [-20, 20, 12, -10], sunP: [-10, 18, 16] });
      var T = K.T, s = K.s, M = K.M, rep2 = K.rep2, rnd = K.rnd, mt = K.m, P0 = K.P0, PL = K.PL;
      var alM = M({ color: 0xd0d6dc, metalness: .9, roughness: .25 }), busM = M({ color: 0xc8a070, metalness: .85, roughness: .3 });
      var carbon = M({ color: 0x2a2a2c, roughness: .8, metalness: .2, map: rep2(H.texConcrete(), 2, 2) });
      var anodeM = M({ color: 0x303032, roughness: .85, metalness: .15, map: rep2(H.texConcrete(), 1, 1) });
      var refr = M({ color: 0xc9b59a, map: rep2(H.texBrick(), 4, 1), roughness: .9 });
      var bathM = M({ color: 0xff9a40, emissive: 0xff5a10, emissiveIntensity: 1.1, roughness: .4 });
      var metalM = M({ color: 0xd8dee6, emissive: 0x6a5a50, emissiveIntensity: .35, metalness: .9, roughness: .15 });
      var crustM = M({ color: 0xe6e1d8, roughness: .95, map: rep2(H.texConcrete(), 2, 2) });
      var hoodM = M({ color: 0x9aa3ab, map: rep2(H.texBrushed("hood", "#9aa3ab", "rgba(255,255,255,.2)"), 2, 2), metalness: .6, roughness: .4 });

      /* ================= Цех: колонналар, кран жолы, еден ================= */
      var hall = K.grp(0, 0, 0);
      [-12.6, -10.8, -7.2, -3.6, 0, 3.6, 7.2, 10.8, 12.6].forEach(function (hx) { [-4.2, 4.2].forEach(function (z) { if (z > 0 && (hx === -3.6 || hx === 0)) return; K.box(.35, 6.4, .35, mt.blue, hx, 3.2, z, hall); K.box(.6, .25, .6, mt.conc, hx, .12, z, hall); }); });
      [-4.2, 4.2].forEach(function (z) { K.box(27, .3, .3, mt.blue, 0, 6.0, z, hall); K.box(27, .08, .12, mt.steel, 0, 6.2, z, hall); });
      K.box(27, .06, 8.6, M({ color: 0x6a6660, roughness: .9, map: rep2(H.texConcrete(), 8, 3) }), 0, .03, 0, hall);
      K.shadow(hall); K.info(hall, "Электролиз цехы", "Ұзындығы жүздеген метр болатын ғимаратта жүздеген ванна қатар тұрады. Бұл жерде тек бір бөлігі көрсетілген.");

      /* ================= Ванналар ================= */
      var cutObs = [], fullObs = [], feeders = [], anodesMain = [];
      function cell(cx, main) {
        var g = K.grp(cx, 0, 0);
        var hw = CW / 2, hl = CL / 2, th = .1;
        /* болат қаптама (басты ваннада алдыңғы жартысы ғана — ext режимінде) */
        function shellPart(z0, z1, par) {
          var L = z1 - z0, zc = (z0 + z1) / 2;
          K.box(CW, th, L, mt.shell, 0, Y.sh0 + th / 2, zc, par);
          [-hw + th / 2, hw - th / 2].forEach(function (x) { K.box(th, Y.sh1 - Y.sh0, L, mt.shell, x, (Y.sh0 + Y.sh1) / 2, zc, par); });
          /* қабырға қаттылық қабырғалары (cradles) */
          for (var zz = z0 + .3; zz < z1; zz += .6) [-hw - .06, hw + .06].forEach(function (x) { K.box(.12, Y.sh1 - Y.sh0 + .05, .1, mt.shell, x, (Y.sh0 + Y.sh1) / 2, zz, par); });
        }
        if (main) {
          var back = K.grp(0, 0, 0, g), front = K.grp(0, 0, 0, g);
          shellPart(-hl, 0, back); K.box(CW, Y.sh1 - Y.sh0, th, mt.shell, 0, (Y.sh0 + Y.sh1) / 2, -hl + th / 2, back);
          shellPart(0, hl, front); K.box(CW, Y.sh1 - Y.sh0, th, mt.shell, 0, (Y.sh0 + Y.sh1) / 2, hl - th / 2, front);
          K.box(CW - .02, 1.5, CL / 2, hoodM, 0, Y.sh1 + .75, hl / 2, front);
          fullObs.push(front);
          /* ішкі қабаттар (артқы жартысы, кесінді беті z=0) */
          var inW = CW - 2 * th;
          K.box(inW, Y.cat0 - Y.sh0 - th, hl - th, refr, 0, (Y.sh0 + th + Y.cat0) / 2, -hl / 2 + th / 2, back);
          [-1, 1].forEach(function (sx) { K.box(.12, Y.al1 - Y.cat0 + .1, hl - th, carbon, sx * (inW / 2 - .06), (Y.cat0 + Y.al1 + .1) / 2, -hl / 2 + th / 2, back); });
          for (var cb = 0; cb < 5; cb++) { var bz = -hl + th + .05 + cb * (hl - th - .1) / 5; K.box(inW - .24, Y.cat1 - Y.cat0, (hl - th - .1) / 5 - .03, carbon, 0, (Y.cat0 + Y.cat1) / 2, bz + (hl - th - .1) / 10, back); K.box(CW + .5, .09, .1, mt.steel, 0, Y.cat0 + .07, bz + (hl - th - .1) / 10, back); }
          var pool = K.box(inW - .24, Y.al1 - Y.cat1, hl - th, metalM, 0, (Y.cat1 + Y.al1) / 2, -hl / 2 + th / 2, back);
          var bath = K.box(inW - .24, Y.bath1 - Y.al1, hl - th, bathM, 0, (Y.al1 + Y.bath1) / 2, -hl / 2 + th / 2, back);
          var crust = K.box(inW - .24, Y.crust1 - Y.bath1, hl - th, crustM, 0, (Y.bath1 + Y.crust1) / 2, -hl / 2 + th / 2, back);
          K.info(pool, "Сұйық алюминий", "Түбінде жиналған сұйық алюминий (≈2,3 г/мл). Оның үстіндегі балқымадан ауыр. Мұнда катодтық реакция жүреді: Al³⁺ + 3e⁻ → Al.");
          K.info(bath, "Криолит балқымасы", "Балқыған криолит (Na₃AlF₆) + еріген глинозем, 940–980 °C. Анодтар осы балқымаға батырылған.");
          K.info(crust, "Қабық", "Балқыманың беті қатып, үстіне глинозем себілген қабық түзеді — жылуды сақтайды.");
          var glow = new T.PointLight(0xff7a30, 3, 4, 1); glow.position.set(0, 1.4, .5); g.add(glow);
          cutObs.push(glow);
        } else {
          shellPart(-hl, hl, g); [-hl + th / 2, hl - th / 2].forEach(function (z) { K.box(CW, Y.sh1 - Y.sh0, th, mt.shell, 0, (Y.sh0 + Y.sh1) / 2, z, g); });
          K.box(CW - .02, .12, CL - .02, crustM, 0, Y.sh1 - .1, 0, g);
          /* қақпақтар (газ жинағыш) */
          [-1, 1].forEach(function (sx) { var hd = K.box(CW / 2, .05, CL, hoodM, sx * CW / 4, Y.sh1 + .55, 0, g); hd.rotation.z = -sx * .55; });
        }
        /* анодтар: 2 қатар × 8 */
        var anodeG = K.grp(0, 0, 0, g);
        for (var ai = 0; ai < 8; ai++) [-1, 1].forEach(function (sx) {
          var az = -2.2 + ai * .63; if (main && az > -.1) return;
          var an = K.box(.95, Y.an1 - Y.an0, .55, anodeM, sx * .55, (Y.an0 + Y.an1) / 2, az, anodeG);
          var rod = K.box(.07, Y.beam - Y.an1, .07, alM, sx * .55, (Y.an1 + Y.beam) / 2, az, anodeG);
          [-.25, .25].forEach(function (dx) { K.cyl(.05, .05, .14, mt.steel, sx * .55 + dx, Y.an1 + .07, az, 10, anodeG); });
          K.box(.5, .05, .05, mt.steel, sx * .55, Y.an1 + .16, az, anodeG);
          if (main) anodesMain.push(an);
          K.info(an, "Күйдірілген анод", "Кокс пен пектен престеліп, пеште күйдірілген көміртек блок. Астыңғы беті балқымаға батып тұрады: 2O²⁻ + C → CO₂ + 4e⁻. Біртіндеп таусылады, сондықтан ауыстырылып отырады.");
        });
        /* анод арқалығы және қаңқа */
        [-1, 1].forEach(function (sx) { K.box(.16, .28, CL - .2, busM, sx * .2, Y.beam + .14, 0, g); });
        [-hl + .2, hl - .2].forEach(function (z) { K.box(.25, Y.beam + .9 - Y.sh1, .25, mt.blue, 0, (Y.sh1 + Y.beam + .9) / 2, z, g); });
        K.box(.25, .25, CL, mt.blue, 0, Y.beam + .9, 0, g);
        /* нүктелік қоректендіргіштер: бункер + плунжер */
        [-1.6, .2].forEach(function (fz) {
          if (main && fz > 0) fz = -.5;
          var hp = K.cyl(.26, .08, .55, M({ color: 0xc9ccd0, metalness: .5, roughness: .4 }), 0, Y.beam + .45, fz, 16, g);
          var pl = K.cyl(.035, .035, 1.2, mt.steel, 0, Y.bath1 + .9, fz, 8, g);
          var tub = K.cyl(.025, .025, .9, M({ color: 0xc9ccd0 }), .14, Y.bath1 + .9, fz, 8, g);
          feeders.push({ p: pl, y0: pl.position.y, x: cx, z: fz, t0: rnd(cx * 3 + fz) * 20, main: main });
          K.info(hp, "Нүктелік қоректендіргіш", "Бункерден мөлшерленген глинозем порциясы түседі. Алдымен плунжер қабықты тесіп, тесік ашады.");
        });
        /* шиналар (ұзын қабырғалар бойымен) */
        [-1, 1].forEach(function (sz) { K.box(3.6, .1, .35, busM, 1.8, .45, sz * (hl + .35), g); var rs = K.box(.3, Y.beam - .45, .12, busM, 1.6, (Y.beam + .45) / 2, sz * (hl + .35), g); });
        K.shadow(g);
        if (!main) K.info(g, "Электролиз ваннасы", "Барлық ванналар бір-бірімен тізбектей жалғанған: бір ваннаның катоды келесі ваннаның анодына шина арқылы қосылады.");
        return g;
      }
      CELLS.forEach(function (cx) { cell(cx, cx === MX); });

      /* ================= Ток: түзеткіш және шина ================= */
      var rect = K.grp(-15.5, 0, 0);
      K.box(2.2, 2.6, 3.2, M({ color: 0x5b7a99, metalness: .4, roughness: .5 }), 0, 1.3, 0, rect);
      for (var rf = 0; rf < 10; rf++) K.box(.04, 1.8, 2.6, mt.dark, -1.15 - rf * .0, 1.2, 0, rect).position.x = -1.15 - (rf % 2) * .06;
      K.box(.6, .6, .6, mt.yel, 0, 2.9, 0, rect);
      K.info(K.shadow(rect), "Түзеткіш станция", "Трансформатор мен түзеткіштер желідегі айнымалы токты тұрақты токқа айналдырады. Ток күші — 100–300 кА.");
      K.pipe([[-14.4, .45, 2.95], [-11, .45, 2.95], [-10.5, .45, 2.95]], .12, busM, "cur", null, 1.4);
      K.pipe([[-14.4, .45, -2.95], [-11, .45, -2.95], [-10.5, .45, -2.95]], .12, busM, "cur", null, 1.4);
      CELLS.forEach(function (cx, i) { if (i === CELLS.length - 1) return; [-1, 1].forEach(function (sz) { K.pipe([[cx + .3, .45, sz * 2.95], [cx + 3.3, .45, sz * 2.95]], .06, busM, "cur", null, 1.4); }); });

      /* ================= Глинозем: силос → құбыр → бункерлер ================= */
      var silo = K.grp(-14.5, 0, -6);
      K.cyl(1.4, 1.4, 5, M({ color: 0xd9dcdf, map: rep2(H.texBrushed("silo", "#d6d9dc", "rgba(255,255,255,.3)"), 4, 2), metalness: .4, roughness: .45 }), 0, 3.6, 0, 40, silo);
      K.cyl(1.4, .25, 1.3, M({ color: 0xd9dcdf, metalness: .4, roughness: .45 }), 0, .45, 0, 40, silo);
      [[-1, -1], [1, -1], [-1, 1], [1, 1]].forEach(function (q) { K.box(.15, 1.6, .15, mt.blue, q[0], .8, q[1], silo); });
      var dome = new T.Mesh(new T.SphereGeometry(1.4, 32, 10, 0, Math.PI * 2, 0, Math.PI / 2), mt.white); dome.position.y = 6.1; silo.add(dome);
      K.info(K.shadow(silo), "Глинозем силосы", "Павлодар глинозем зауытынан келген Al₂O₃ ұнтағы осында сақталады.");
      K.pipe([[-14.5, .5, -6], [-14.5, 6.6, -6], [-13, 6.6, -3.4], [10, 6.6, -3.4]], .09, M({ color: 0xc9ccd0, metalness: .5, roughness: .4 }), "alu");
      CELLS.forEach(function (cx) { K.pipe([[cx, 6.6, -3.4], [cx, 4.1, -1.6], [cx, Y.beam + .75, -1.6]], .05, M({ color: 0xc9ccd0, metalness: .5, roughness: .4 }), "alu", null, .7); });

      /* ================= Газ: жинағыш → магистраль → скруббер ================= */
      var gasM = M({ color: 0x8a8f94, metalness: .5, roughness: .5 });
      CELLS.forEach(function (cx) { if (cx === MX) return; K.pipe([[cx, Y.sh1 + 1.0, -1.2], [cx, 4.0, -2.2], [cx, 4.0, -3.0]], .14, gasM, "gas"); });
      K.pipe([[-11, 4.0, -3.0], [12, 4.0, -3.0], [14.5, 4.0, -6], [14.5, 3.0, -6]], .3, gasM, "gas");
      var scr = K.grp(14.5, 0, -6);
      K.cyl(1.2, 1.2, 3.6, gasM, 0, 2.6, 0, 32, scr); K.cyl(1.2, .4, 1, gasM, 0, .5, 0, 32, scr); K.cyl(.35, .4, 4, M({ color: 0x8b8580, roughness: .9 }), 1.8, 4.6, 0, 20, scr);
      K.info(K.shadow(scr), "Құрғақ скруббер", "Ванналардан жиналған газдағы фторидтер (HF) глинозем бетіне сіңеді. Сол глинозем кейін ваннаға қайта беріледі — фтор жоғалмайды.");
      K.smoke(16.3, 6.8, -6, { n: 22, op: .45, h: 4.5, size: 1, col: 0xbfbfbf });

      /* ================= Анод алмастырғыш кран ================= */
      var crane = K.grp(0, 0, 0);
      K.box(.45, .45, 8.8, M({ color: 0xe5ad28, metalness: .4, roughness: .45 }), 0, 6.45, 0, crane);
      var trol = K.grp(0, 6.0, 0, crane); K.box(1.0, .5, 1.0, mt.dark, 0, 0, 0, trol); K.box(.7, .6, .7, mt.glass, .7, -.35, 0, trol);
      var tele = K.box(.16, 2.0, .16, mt.steel, 0, -1.25, 0, trol); var grab = K.box(.5, .18, .3, mt.yel, 0, -2.3, 0, trol);
      K.info(K.shadow(crane), "Анод алмастырғыш кран", "Цехтың бойымен жүріп, қабықты бұзады, ескі анодты алып, жаңасын салады, глинозем себеді. Ішінде оператор отырады.");
      K.worker(function (t) { return [.7 + crane.position.x, 5.05, 0, Math.PI / 2]; }, 0x2f6db5, { title: "Кран операторы", text: "Анод алмастырғыш кранды басқарады." });
      var crT = 0;
      K.frame(function (dt, t) { crT += dt; var u = (Math.sin(crT * .07) * .5 + .5); crane.position.x = -9 + u * 18; var dip = Math.max(0, Math.sin(crT * .45)); tele.position.y = -1.25 - dip * .6; grab.position.y = -2.3 - dip * .6; });

      /* ================= Вакуум-ковш және тасымалдағыш ================= */
      var cru = K.grp(MX + 2.0, 0, 3.7);
      K.box(1.6, .35, 1.2, mt.dark, 0, .25, 0, cru);
      K.cyl(.55, .48, .9, M({ color: 0x5a5550, metalness: .5, roughness: .6 }), 0, .9, 0, 24, cru); K.cyl(.58, .58, .1, mt.steel, 0, 1.38, 0, 24, cru);
      var siph = K.pipe([[MX + 1.9, 1.4, 3.5], [MX + 1.6, 2.0, 2.6], [MX + .7, 2.0, 1.0], [MX + .5, .85, -.08]], .05, mt.steel, "al", null, .6);
      K.info(K.shadow(cru), "Вакуум-ковш", "Ковштың ішіндегі ауаны сорады — сұйық алюминий сифон құбырымен ковшқа көтеріледі. Әр ваннадан 1–3 күнде бір рет алынады.");
      K.worker(function (t) { return [MX + 3.1, 0, 3.2 + .2 * Math.sin(t * .4), -Math.PI / 2, 1]; }, 0, { heat: 1, title: "Электролизші", text: "Ваннаны бақылайды: температураны өлшейді, алюминийді сорады, қабықты тексереді. Жылу шағылыстыратын киім мен бет қалқаны киеді." });
      K.worker(function (t) { var u = .5 + .5 * Math.sin(t * .2); return [-11 + u * 22, 0, 3.7]; }, 0xe86a1c);
      var ingots = K.grp(6, 0, 6.2); for (var ig = 0; ig < 12; ig++) { var b = K.box(.6, .18, .25, alM, (ig % 3) * .65, .1 + Math.floor(ig / 6) * .2, (Math.floor(ig / 3) % 2) * .3, ingots); } K.info(ingots, "Алюминий құймалары", "Таза алюминий құю цехында чушкаға құйылады.");

      /* ================= Ванна ішіндегі CO₂ көпіршіктері ================= */
      var BN = 160, bub = H.pts(BN, .08, ctx.glow, true); bub.userData.keep = 1; s.add(bub); var BD = []; for (var bi = 0; bi < BN; bi++) BD.push({ k: rnd(bi * 2.3), x: (rnd(bi + 4) < .5 ? -1 : 1) * (.55 + (rnd(bi + 9) - .5) * .95), z: -2.4 + rnd(bi + 13) * 2.25 });
      var bc = bub.geometry.attributes.color.array; for (var q = 0; q < BN; q++) { bc[q * 3] = .85; bc[q * 3 + 1] = .9; bc[q * 3 + 2] = 1; } bub.geometry.attributes.color.needsUpdate = true;
      K.vis([bub], "real xray bp");
      K.frame(function (dt) { if (!bub.visible) return; var p = bub.geometry.attributes.position.array; for (var i = 0; i < BN; i++) { var d = BD[i]; d.k += dt * .55; if (d.k > 1) d.k -= 1; var edge = d.x > 0 ? 1 : -1; var xx = d.k < .5 ? d.x : edge * (.55 + .48 + (d.k - .5) * .1); p[i * 3] = MX + xx; p[i * 3 + 1] = Y.an0 - .01 + d.k * (Y.bath1 - Y.an0 + .05); p[i * 3 + 2] = d.z; } bub.geometry.attributes.position.needsUpdate = true; });
      /* қоректендіргіш плунжерлері + глинозем бұрқылы */
      var DUST = 50, dust = H.pts(DUST, .12, ctx.glow, false); dust.material.opacity = .5; dust.userData.keep = 1; s.add(dust); var DD = []; for (var di = 0; di < DUST; di++) DD.push({ a: rnd(di) * 6.28, r: rnd(di + 3) * .3, k: 1 });
      K.vis([dust], "real ext");
      K.frame(function (dt, t) {
        feeders.forEach(function (f) { var ph = ((t + f.t0) % 9) / 9, dn = ph < .06 ? ph / .06 : ph < .12 ? 1 - (ph - .06) / .06 : 0; f.p.position.y = f.y0 - dn * .45; });
        var fm = feeders.filter(function (f) { return f.main; })[0]; if (!fm || !dust.visible) return; var ph2 = ((t + fm.t0) % 9) / 9;
        var p = dust.geometry.attributes.position.array, c = dust.geometry.attributes.color.array; for (var i = 0; i < DUST; i++) { var d = DD[i]; var k = ph2 < .25 ? ph2 / .25 : 1; p[i * 3] = MX + Math.cos(d.a) * d.r * (.3 + k); p[i * 3 + 1] = Y.crust1 + .05 + k * .35 * (1 - d.r); p[i * 3 + 2] = fm.z + Math.sin(d.a) * d.r * (.3 + k); var g = ph2 < .25 ? .8 * (1 - k * .7) : 0; c[i * 3] = c[i * 3 + 1] = c[i * 3 + 2] = g; } dust.geometry.attributes.position.needsUpdate = true; dust.geometry.attributes.color.needsUpdate = true;
      });
      /* Рентген */
      var ht = K.heatTex([[0, "#ff3b30"], [.5, "#ffd60a"], [1, "#3d7bff"]]);
      var heat = new T.Mesh(new T.BoxGeometry(CW - .3, Y.crust1 - Y.cat0, CL / 2 - .2), new T.MeshBasicMaterial({ map: ht, transparent: true, opacity: .35, depthWrite: false })); heat.position.set(MX, (Y.cat0 + Y.crust1) / 2, -CL / 4); heat.userData.keep = 1; s.add(heat); K.vis([heat], "xray");
      K.xtag("940–980 °C", [MX + 2.4, 1.1, .3], "#ffb070");
      K.cutPair(cutObs, fullObs);
      return K.done();
    }
  };
  try { (window.X3LIST || []).forEach(function (l) { if (l[0] === "al") { l[1] = "Алюминий электролизі"; l[2] = "Глинозем + криолит → алюминий"; } }); } catch (e) {}
  X.al.v2 = 1;
  /* «Негізгі ақпарат»: сайттың алдыңғы нұсқасындағы (V188) мәтін мен жазулар, жаңа модельде */
  if (window.X3INNER) window.X3INNER("al", {"q": "Алюминий глиноземнен қалай алынады?", "steps": [{"t": "Электролиз ваннасы — кесінді", "d": "Болат қаптама ішіне көміртек (графит) блоктар төселген — бұл <b>катод</b>. Үстінен көміртек <b>анодтар</b> балқымаға батырылады. Ваннада ~950 °C балқыма бар.", "ref": 2}, {"t": "Глинозем криолитте ериді", "d": "Таза Al₂O₃ 2050 °C-та ғана балқиды. Оны балқыған <b>криолитте</b> (Na₃AlF₆) ерітсе, ~950–960 °C жеткілікті — энергия үнемделеді. Ерігенде Al³⁺ және O²⁻ иондары түзіледі.", "ref": 3}, {"t": "Катодта алюминий бөлінеді", "d": "<b>Al³⁺ + 3e⁻ → Al</b>. Сұйық алюминий балқымадан ауыр, сондықтан ваннаның түбіне жиналады. Оны вакуум-ожаумен анда-санда сорып алады.", "ref": 5}, {"t": "Анодта көміртек жанады", "d": "<b>2O²⁻ + C − 4e⁻ → CO₂↑</b>. Анод газға айналып біртіндеп жұмсалады, сондықтан анодтарды жүйелі түрде жаңасына ауыстырады.", "ref": 6}, {"t": "Жалпы теңдеу және энергия", "d": "<b>2Al₂O₃ + 3C → 4Al + 3CO₂</b>. Ваннадағы кернеу ~4–5 В, ал ток күші жүздеген мың ампер. 1 тонна алюминийге шамамен 13–15 МВт·сағ электр жұмсалады.", "cam": [0.3, 0.3, 12], "tg": [-1.8, 1.2, 0]}], "labels": [{"p": [-1.8, 1.35, -0.4], "t": "Анод", "u": "көміртек (C)", "o": [-80, -30], "s": [0, 3, 4]}, {"p": [-2.3, 1.1, -0.05], "t": "Криолит балқымасы", "u": "Na₃AlF₆ + Al₂O₃, 950 °C", "o": [80, -10], "s": [0, 1]}, {"p": [-0.9, 0.83, -0.05], "t": "Сұйық алюминий", "u": "Al³⁺ + 3e⁻ → Al", "o": [80, 30], "s": [0, 2, 4]}, {"p": [-2.1, 0.55, -0.05], "t": "Катод", "u": "көміртек табан", "o": [60, 40], "s": [0, 2]}, {"p": [-1.5, 1.9, -0.3], "t": "CO₂ газы", "u": "анодтан шығады", "o": [70, -30], "s": [3, 4]}, {"p": [-0.2, 0.45, -2.9], "t": "Шина", "u": "ток әкеледі", "o": [-70, -40], "s": [0, 4]}, {"p": [-1.8, 2.55, -1.3], "t": "Глинозем беру", "u": "Al₂O₃ ұнтағы", "o": [-70, 10], "s": [1]}]});
  setTimeout(function () { var c = window.X3CUR; if (c && c.key === "al" && !c.v2 && c.box && c.box.isConnected && typeof window.chbRR === "function") window.chbRR(); }, 0);
})();
/* chembilim · 3D түсіндірме: «Мыс өндірісі» (V196, нөлден жаңа, X3K + X3PROC)
   Кен қоймасы → шарлы диірмен → флотация машиналары (кесінді) → балқыту пеші (кесінді: штейн, шлак) →
   конвертер (айналады, кесінді) → анод пеші → құю дөңгелегі → электролиз цехы (бір ванна кесінді: анод, катод, электролит, шлам)
   + SO₂ → күкірт қышқылы цехы. Дереккөз: Wikipedia «Copper extraction». */
(function () {
  var X = window.X3D, H = window.X3H; if (!X || !H || !window.THREE || !window.X3K) return;
  var old = X.cu || {};
  function fr(lead, rows) { return lead + '<span class="x3-fr">' + rows.map(function (r) { return "<i>" + r[0] + "</i><b>" + r[1] + "</b>"; }).join("") + "</span>"; }
  var EX = 9.5; /* электролиз ваннасы (кесінді) x */
  var jr = old.journey ? JSON.parse(JSON.stringify(old.journey)) : null;
  if (jr) jr.path = [[-14, 1.2, 1], [-11.5, 1.6, .4], [-8.5, 1.5, 0], [-5.2, 1.4, 0], [-1.5, 2.4, 0], [2.2, 2.0, 0], [5.4, 1.4, .3], [EX - .4, .9, .6], [EX, .9, .6], [EX + .3, .9, .6]];

  X.cu = {
    q: "Мыс өндірісі", theme: "warm", bg: ["#2f2a26", "#090807"], fov: 34, exposure: 1.0, dmin: 1.4, dmax: 64,
    mode0: "ext", free: { az: .3, el: .42, d: 40, tg: [-1, 2, 0], bx: [-20, 20], bz: [-10, 10], by: [0, 10] },
    kz: old.kz, micro: old.micro, journey: jr,
    tags: [
      { p: [-16, 1.2, 1], t: "Мыс кені", u: "халькопирит CuFeS₂ · Cu < 1 %", c: "#b08a40" },
      { p: [-11.5, 2.1, 0], t: "Шарлы диірмен", u: "кен < 100 мкм ұнтаққа айналады", c: "#9aa0a6" },
      { p: [-7.6, 1.4, .2], t: "Флотация", u: "мыс минералы көпіршікке жабысады", c: "#c8d070" },
      { p: [-2.0, 2.8, 0], t: "Балқыту пеші", u: "штейн Cu₂S·FeS · шлак Fe₂SiO₄", c: "#ff8a30" },
      { p: [2.6, 1.9, 0], t: "Конвертер", u: "ауа үрленеді → қара мыс 98 %", c: "#ff7a30" },
      { p: [5.6, 1.6, -3], t: "Анод пеші", u: "отпен тазарту → ≈99 % Cu", c: "#e8a050" },
      { p: [5.6, .8, 2.6], t: "Құю дөңгелегі", u: "мыс анодтар құйылады", c: "#e8a050" },
      { p: [EX, .9, .4], t: "Электролиз ваннасы", u: "CuSO₄ + H₂SO₄ ерітіндісі", c: "#4ac0c8" },
      { p: [EX - .5, 1.3, .05], t: "Анод (қара мыс)", u: "Cu → Cu²⁺ + 2e⁻", c: "#c87533" },
      { p: [EX + .5, 1.3, .05], t: "Катод (таза мыс)", u: "Cu²⁺ + 2e⁻ → Cu · 99,99 %", c: "#e8b080" },
      { p: [EX, .25, .05], t: "Анодты шлам", u: "Ag, Au, Se, Te тұнады", c: "#8a8070" },
      { p: [0, 6.5, -6.5], t: "Күкірт қышқылы цехы", u: "SO₂ → H₂SO₄", c: "#ffe27a" }
    ],
    steps: [
      { t: "Мыс кені", d: fr("Негізгі минерал — <b>халькопирит</b>. Кенде мыс өте аз, сондықтан оны алдымен байытады.", [["Минерал", "CuFeS₂ (халькопирит)"], ["Кендегі мыс", "қазіргі кендерде орта есеппен 0,6 %-дан аз"], ["Қазақстанда", "Ақтоғай, Бозшакөл, Жезқазған кен орындары"]]), cam: [-.5, .3, 13], tg: [-14, 1.2, 0], hl: [[-16, 1, 2.2]], fl: ["ore"] },
      { t: "Ұнтақтау", d: fr("Кен ұсақталып, айналмалы <b>шарлы диірменде</b> сумен бірге ұнтақталады.", [["Мақсат", "мыс минералын бос жыныстан ажырату"], ["Бөлшек өлшемі", "100 мкм-ден ұсақ"], ["Диірмен", "ішінде болат шарлар — айналғанда кенді соғып ұнтақтайды"]]), cam: [-.35, .2, 10], tg: [-11.5, 1.6, 0], hl: [[-11.5, 0, 2.0]], fl: ["ore", "pulp"] },
      { t: "Флотация: байыту", d: fr("Ұнтақ су мен реагенттер қосылған машинаға түседі, астынан ауа үрленеді.", [["Қалай", "мыс минералы көпіршікке жабысып, бетке көтеріледі; бос жыныс түбінде қалады"], ["Концентрат", "халькопириттен 27–29 % Cu"], ["Қалдық", "бос жыныс қалдық қоймасына кетеді"]]), cam: [-.1, .25, 9], tg: [-7.6, 1.0, 0], hl: [[-7.6, 0, 2.6]], fl: ["pulp", "conc"] },
      { t: "Балқыту: штейн", d: fr("Құрғатылған концентрат флюспен (SiO₂) бірге пеште балқиды. Сұйық екі қабатқа бөлінеді.", [["Штейн", "Cu₂S·FeS қорытпасы, 30–70 % Cu — ауыр, төменде"], ["Шлак", "2FeO + SiO₂ → Fe₂SiO₄ — жеңіл, үстінде"], ["Температура", "штейн ≈1100 °C, шлак ≈1195 °C (шағылыстырғыш пеште)"], ["Газ", "SO₂ — күкірт қышқылына жіберіледі"]]), cam: [.15, .2, 10], tg: [-2, 1.6, 0], hl: [[-2, 0, 2.6]], fl: ["conc", "so2"] },
      { t: "Конвертер: қара мыс", d: fr("Сұйық штейн конвертерге құйылып, ол арқылы ауа үрленеді. Алдымен темір, сосын күкірт жанып кетеді.", [["1-реакция", "2FeS + 3O₂ → 2FeO + 2SO₂ (FeO шлакқа өтеді)"], ["2-реакция", "2Cu₂S + 3O₂ → 2Cu₂O + 2SO₂"], ["3-реакция", "Cu₂S + 2Cu₂O → 6Cu + SO₂"], ["Нәтиже", "«қара мыс» (блистер) — 98 % Cu"]]), cam: [.2, .2, 9], tg: [2.6, 1.5, 0], hl: [[2.6, 0, 2.2]], fl: ["so2"] },
      { t: "Анод пеші және құю", d: fr("Қара мыстың қалған оттегі мен күкірті отпен тазартылады, сосын құю дөңгелегінде анод пластиналарына құйылады.", [["Тазалығы", "≈99 % Cu"], ["Пішіні", "құлақшасы бар қалың пластина — анод"], ["Құю дөңгелегі", "айналады: әр қалыпқа кезекпен құйылып, суытылады"]]), cam: [.45, .25, 11], tg: [5.6, 1.2, 0], hl: [[5.6, -3, 1.6], [5.6, 2.6, 1.5]], fl: ["cu"] },
      { t: "Электролиз ваннасы", d: fr("Анодтар мен жұқа катодтар ваннаға кезекпен ілінеді, ерітінді үздіксіз айналады.", [["Электролит", "3–4 % CuSO₄ және 10–16 % H₂SO₄"], ["Кернеу", "0,2–0,4 В жеткілікті"], ["Ток тығыздығы", "420 А/м²-ге дейін"]]), cam: [.15, .25, 8], tg: [EX, 1, 0], band: [[.15, 1.6, 0x4ac0c8, EX, -.9, 1.2]], fl: ["el"] },
      { t: "Анод пен катод", d: fr("Ток өткенде мыс анодтан ериді де, катодқа таза күйде қонады.", [["Анодта", "Cu → Cu²⁺ + 2e⁻ (анод жұқарады)"], ["Катодта", "Cu²⁺ + 2e⁻ → Cu (катод қалыңдайды)"], ["Катод мысы", "99,99 % Cu — «А» маркасы; табақтың ауданы ≈1 м²"]]), cam: [.08, .12, 5.5], tg: [EX, 1.0, 0], band: [[.3, 1.6, 0xe8a060, EX, -.9, 1.2]], fl: ["el"] },
      { t: "Анодты шлам", d: fr("Мыстан белсенділігі төмен металдар ерімейді — ваннаның түбіне тұнады.", [["Құрамы", "күміс, алтын, селен, теллур"], ["Әрі қарай", "шламнан бағалы металдар бөлек алынады"], ["Ал Fe, Ni, Zn", "ерітіндіге өтіп, сонда қалады"]]), cam: [.08, .15, 5], tg: [EX, .4, 0], band: [[.12, .4, 0x8a8070, EX, -.9, 1.2]], fl: [] },
      { t: "SO₂ → күкірт қышқылы", d: fr("Балқыту мен конвертерден шыққан SO₂ ауаға жіберілмейді.", [["Жолы", "газ құбыры → тазарту → күкірт қышқылы цехы"], ["Өнім", "H₂SO₄ — уранды шаймалауға, тыңайтқыш өндірісіне"], ["Пайдасы", "ауа ластанбайды, күкірт пайдаға асады"]]), cam: [.1, .35, 22], tg: [0, 4, -4], hl: [[0, -6.5, 2.6]], fl: ["so2"] }
    ],
    labels: [
      { p: [-16, 1.2, 1], t: "Кен үйіндісі", u: "халькопирит CuFeS₂", o: [-40, -50], s: [0] },
      { p: [-13.8, 1.2, 1.5], t: "Конвейер", u: "", o: [40, 40], s: [0] },
      { p: [-11.5, 2.1, 0], t: "Шарлы диірмен", u: "айналады, ішінде болат шарлар", o: [-40, -50], s: [1] },
      { p: [-7.6, 1.4, .2], t: "Көбік", u: "мыс минералы жабысқан", o: [-60, -40], s: [2] },
      { p: [-7.6, .6, .2], t: "Пульпа", u: "кен + су + реагент", o: [60, 30], s: [2] },
      { p: [-7.2, .4, -.4], t: "Араластырғыш", u: "ауа үрлейді", o: [70, -10], s: [2] },
      { p: [-2, 1.35, .2], t: "Шлак", u: "Fe₂SiO₄", o: [-80, -20], s: [3] },
      { p: [-2, .8, .2], t: "Штейн", u: "Cu₂S·FeS · ≈1100 °C", o: [70, 30], s: [3] },
      { p: [2.6, 1.5, .1], t: "Балқыма", u: "ауа фурмадан үрленеді", o: [70, 20], s: [4] },
      { p: [2.6, 2.7, 0], t: "SO₂", u: "→ қышқыл цехы", o: [-60, -30], s: [4] },
      { p: [5.6, 1.6, -3], t: "Анод пеші", u: "≈99 % Cu", o: [-40, -40], s: [5] },
      { p: [5.6, .8, 2.6], t: "Құю дөңгелегі", u: "анод қалыптары", o: [60, 30], s: [5] },
      { p: [EX - .5, 1.3, .05], t: "Анод", u: "Cu → Cu²⁺ + 2e⁻", o: [-80, -30], s: [6, 7] },
      { p: [EX + .5, 1.3, .05], t: "Катод", u: "Cu²⁺ + 2e⁻ → Cu", o: [80, -30], s: [6, 7] },
      { p: [EX, .9, .05], t: "Электролит", u: "CuSO₄ + H₂SO₄", o: [70, 30], s: [6] },
      { p: [EX, .22, .05], t: "Шлам", u: "Ag, Au, Se, Te", o: [70, 20], s: [8] },
      { p: [0, 6.5, -6.5], t: "Күкірт қышқылы цехы", u: "SO₂ → H₂SO₄", o: [60, -30], s: [9] }
    ],
    build: function (ctx) {
      var S = X.cu, K = window.X3K(ctx, S, { scol: { ore: 0xc8a060, pulp: 0x9aa8a0, conc: 0xd8c070, so2: 0xf0f080, cu: 0xffa050, el: 0x6ad0e0 }, shadow: [-22, 22, 14, -12] });
      var T = K.T, s = K.s, M = K.M, rep2 = K.rep2, rnd = K.rnd, mt = K.m, P0 = K.P0, PL = K.PL;
      var cuM = M({ color: 0xc87533, metalness: .9, roughness: .3 }), cuBright = M({ color: 0xe8a070, metalness: .95, roughness: .18 });
      var oreM = M({ color: 0x7a6a50, roughness: .95, map: rep2(H.texConcrete(), 2, 2) });
      var hot = M({ color: 0xffa040, emissive: 0xff6010, emissiveIntensity: 1.3, roughness: .4 }), slagM = M({ color: 0x8a5a30, emissive: 0x5a2a08, emissiveIntensity: .7, roughness: .6 });
      var green = M({ color: 0x6f8f6a, metalness: .3, roughness: .5 });
      function partCyl(r, h, m, x, y, z, g, open) { var ob = new T.Mesh(new T.CylinderGeometry(r, r, h, 40, 1, !!open, P0, PL), m); ob.position.set(x, y, z); (g || s).add(ob); return ob; }
      var cutObs = [], fullObs = [];

      /* ===== 1. Кен үйіндісі және конвейер ===== */
      var pile = new T.Mesh(new T.ConeGeometry(2.2, 2.2, 24, 3), oreM); pile.position.set(-16, 1.1, 1); var pp = pile.geometry.attributes.position; for (var i = 0; i < pp.count; i++) { if (pp.getY(i) < 1.0) { pp.setX(i, pp.getX(i) * (1 + (rnd(i) - .5) * .25)); pp.setZ(i, pp.getZ(i) * (1 + (rnd(i + 3) - .5) * .25)); } } pile.geometry.computeVertexNormals(); s.add(K.shadow(pile));
      K.info(pile, "Мыс кені", "Кен карьерден жеткізіледі. Мыс минералы — халькопирит (CuFeS₂) — кеннің аз ғана бөлігі.");
      var belt = K.grp(0, 0, 0); var bA = new T.Vector3(-14.5, .5, 1.4), bB = new T.Vector3(-12.6, 2.2, .2), bl = bA.distanceTo(bB);
      var bm = K.box(bl, .1, .5, M({ color: 0x1c1c1c, roughness: .9 }), 0, 0, 0, belt); bm.position.copy(bA).lerp(bB, .5); bm.lookAt(bB); bm.rotateY(Math.PI / 2);
      K.shadow(belt);
      var NL = 26, lumps = new T.InstancedMesh(new T.DodecahedronGeometry(.09, 0), oreM, NL), LU = []; for (var l = 0; l < NL; l++) LU.push(l / NL); s.add(lumps); var mL = new T.Matrix4(), vL = new T.Vector3();
      K.frame(function (dt) { for (var l = 0; l < NL; l++) { LU[l] = (LU[l] + dt * .08) % 1; vL.copy(bA).lerp(bB, LU[l]); mL.makeRotationY(l); mL.setPosition(vL.x, vL.y + .1, vL.z); lumps.setMatrixAt(l, mL); } lumps.instanceMatrix.needsUpdate = true; });

      /* ===== 2. Шарлы диірмен (айналады) ===== */
      var mill = K.grp(-11.5, 0, 0);
      [-1.3, 1.3].forEach(function (x) { K.box(.7, 1.0, 1.6, mt.conc, x, .5, 0, mill); });
      var drum = K.grp(0, 1.6, 0, mill);
      var dr = K.cyl(1.0, 1.0, 2.4, M({ color: 0x5b7a99, metalness: .5, roughness: .45 }), 0, 0, 0, 32, drum); dr.rotation.z = Math.PI / 2;
      [-1.2, 1.2].forEach(function (x) { var e = K.cyl(.55, 1.0, .25, M({ color: 0x4a6a88, metalness: .5, roughness: .45 }), x + (x > 0 ? .12 : -.12), 0, 0, 32, drum); e.rotation.z = x > 0 ? -Math.PI / 2 : Math.PI / 2; });
      var gear = new T.Mesh(new T.TorusGeometry(1.08, .09, 8, 48), K.m.steel); gear.rotation.y = Math.PI / 2; gear.position.x = .6; drum.add(gear);
      for (var bo = 0; bo < 10; bo++) { var bb = K.box(2.2, .04, .06, K.m.dark, 0, 1.0 * Math.cos(bo * .628), 1.0 * Math.sin(bo * .628), drum); }
      K.spin(drum, "x", .9);
      K.box(.8, .7, .9, M({ color: 0x3f6fa8, metalness: .4, roughness: .45 }), 1.0, .45, 1.6, mill);
      K.info(K.shadow(mill), "Шарлы диірмен", "Айналатын үлкен барабан. Ішіндегі болат шарлар кенді сумен бірге 100 мкм-ден ұсақ ұнтаққа айналдырады.");
      K.pipe([[-10.2, 1.2, 0], [-9.4, 1.2, 0], [-9.0, 1.5, 0]], .12, K.m.steel, "pulp");

      /* ===== 3. Флотация машиналары (біреуі кесінді) ===== */
      var flot = K.grp(-7.6, 0, 0); var froths = [], imps = [];
      [-1.5, 0, 1.5].forEach(function (zz, i) {
        var cut = i === 1, tank;
        if (cut) { tank = partCyl(.7, 1.5, green, 0, .75, zz, flot, true); var fb = partCyl(.69, .05, green, 0, .03, zz, flot); }
        else { tank = K.cyl(.7, .7, 1.5, green, 0, .75, zz, 32, flot); }
        var pulp = cut ? partCyl(.66, 1.1, M({ color: 0x6a7068, roughness: .4, transparent: true, opacity: .85 }), 0, .58, zz, flot) : null; if (pulp) pulp.userData.thin = 1;
        var froth = cut ? partCyl(.66, .28, M({ color: 0xd8c880, roughness: .9, map: rep2(H.texConcrete(), 2, 1) }), 0, 1.27, zz, flot) : K.cyl(.66, .66, .06, M({ color: 0xd8c880, roughness: .9 }), 0, 1.47, zz, 24, flot); froths.push(froth);
        var sh = K.cyl(.04, .04, 1.5, K.m.steel, 0, 1.0, zz, 8, flot); var imp = K.grp(0, .2, zz, flot); for (var b = 0; b < 4; b++) { var bl2 = K.box(.4, .12, .04, K.m.dark, 0, 0, 0, imp); bl2.rotation.y = b * Math.PI / 4; } imps.push(imp); K.spin(imp, "y", 6);
        K.box(.5, .4, .5, M({ color: 0x3f6fa8, metalness: .4, roughness: .45 }), 0, 1.95, zz, flot);
        var lip = K.box(.2, .1, 1.1, green, .8, 1.35, zz, flot);
        if (cut) { cutObs.push(pulp, tank, fb); }
        K.info(tank, "Флотация машинасы", "Пульпаға (кен + су) реагент қосылып, астынан ауа үрленеді. Мыс минералы көпіршікке жабысып көтеріледі, көбік науаға ағып кетеді — бұл концентрат.");
      });
      var fullTank = K.cyl(.7, .7, 1.5, green, 0, .75, 0, 32, flot); fullObs.push(fullTank);
      K.shadow(flot);
      /* көпіршіктер (кесінді машинада) */
      var BN = 90, bub = H.pts(BN, .07, ctx.glow, true); bub.userData.keep = 1; s.add(bub); var BD = []; for (var q = 0; q < BN; q++) BD.push({ k: rnd(q * 2.1), a: P0 + rnd(q + 3) * PL, r: rnd(q + 7) * .6 }); var bc = bub.geometry.attributes.color.array; for (var q2 = 0; q2 < BN; q2++) { bc[q2 * 3] = .95; bc[q2 * 3 + 1] = .9; bc[q2 * 3 + 2] = .55; } bub.geometry.attributes.color.needsUpdate = true;
      K.vis([bub], "real xray bp");
      K.frame(function (dt) { if (!bub.visible) return; var p = bub.geometry.attributes.position.array; for (var i = 0; i < BN; i++) { var d = BD[i]; d.k += dt * .35; if (d.k > 1) d.k -= 1; p[i * 3] = -7.6 + d.r * Math.sin(d.a); p[i * 3 + 1] = .2 + d.k * 1.2; p[i * 3 + 2] = d.r * Math.cos(d.a); } bub.geometry.attributes.position.needsUpdate = true; });
      K.pipe([[-6.8, 1.35, 0], [-5.6, 1.35, 0], [-5.0, 2.6, 0], [-3.4, 2.6, 0]], .1, K.m.steel, "conc");

      /* ===== 4. Балқыту пеші (кесінді: штейн мен шлак) ===== */
      var sm = K.grp(-2, 0, 0);
      var shM = K.m.shell;
      var body = partCyl(1.6, 2.6, shM, 0, 1.3, 0, sm, true);
      var lin = partCyl(1.38, 2.5, M({ color: 0xffffff, map: rep2(H.texBrick(), 6, 3), roughness: .9, side: T.DoubleSide }), 0, 1.3, 0, sm, true); lin.userData.thin = 1;
      var matte = partCyl(1.36, .6, hot, 0, .55, 0, sm); var slag = partCyl(1.36, .45, slagM, 0, 1.08, 0, sm);
      var bot = partCyl(1.6, .1, shM, 0, .05, 0, sm); var roof = new T.Mesh(new T.SphereGeometry(1.6, 32, 10, P0, PL, 0, Math.PI / 2), shM); roof.position.y = 2.6; sm.add(roof);
      var full = K.cyl(1.6, 1.6, 2.6, shM, 0, 1.3, 0, 32, sm); var roofF = new T.Mesh(new T.SphereGeometry(1.6, 32, 10, 0, Math.PI * 2, 0, Math.PI / 2), shM); roofF.position.y = 2.6; sm.add(roofF); fullObs.push(full, roofF); cutObs.push(body, roof, lin, matte, slag, bot);
      K.cyl(.45, .45, 2.6, shM, 0, 4.6, 0, 20, sm);
      for (var bj = 0; bj < 5; bj++) { var bnd = new T.Mesh(new T.TorusGeometry(1.62, .04, 6, 48), K.m.steel); bnd.rotation.x = Math.PI / 2; bnd.position.y = .4 + bj * .5; sm.add(bnd); }
      K.info(matte, "Штейн", "Cu₂S·FeS сұйық қорытпасы, 30–70 % Cu, ≈1100 °C. Ауыр болғандықтан төменде жиналады.");
      K.info(slag, "Шлак", "Темір оксиді мен кремнезем қосылысы (Fe₂SiO₄). Жеңіл — штейннің үстінде қалқиды, бөлек ағызылады.");
      K.info(full, "Балқыту пеші", "Концентрат флюспен бірге балқиды: мыс штейнге, темірдің көбі шлакқа өтеді. Бөлінген SO₂ газы жинап алынады.");
      var smL = new T.PointLight(0xff7a30, 3, 4, 1); smL.position.set(0, 1.3, .6); sm.add(smL); cutObs.push(smL);
      K.shadow(sm);
      K.pipe([[-2, 5.9, 0], [-2, 6.8, -2], [-2, 6.8, -6.5], [-1, 6.0, -6.5]], .25, K.m.steel, "so2");
      /* штейн ковшы (кран) */
      var lad = K.grp(.2, 0, 1.6); K.cyl(.45, .35, .7, M({ color: 0x5a5550, metalness: .5, roughness: .6 }), 0, 1.6, 0, 20, lad); var lq = K.cyl(.42, .42, .05, hot, 0, 1.94, 0, 20, lad); lq.userData.keep = 1;
      K.box(.06, 1.4, .06, K.m.steel, -.45, 2.4, 0, lad); K.box(.06, 1.4, .06, K.m.steel, .45, 2.4, 0, lad); K.box(1.0, .08, .08, K.m.steel, 0, 3.1, 0, lad); K.box(.05, 3, .05, K.m.dark, 0, 4.6, 0, lad);
      K.info(lad, "Штейн ковшы", "Кран сұйық штейнді пештен конвертерге тасиды.");
      K.frame(function (dt, t) { var u = .5 + .5 * Math.sin(t * .25); lad.position.x = -.4 + u * 2.6; lad.position.y = Math.sin(t * .25) > .9 ? .2 : 0; });

      /* ===== 5. Конвертер (айналмалы, кесінді) ===== */
      var cv = K.grp(2.6, 1.5, 0);
      var cvb = K.grp(0, 0, 0, cv);
      var cvS = new T.Mesh(new T.CylinderGeometry(1.0, 1.0, 3.0, 40, 1, true, Math.PI * .4, Math.PI * 1.2), shM); cvS.rotation.z = Math.PI / 2; cvb.add(cvS);
      var cvF = K.cyl(1.0, 1.0, 3.0, shM, 0, 0, 0, 40, cvb); cvF.rotation.z = Math.PI / 2;
      var cvBath = new T.Mesh(new T.CylinderGeometry(.88, .88, 2.8, 40, 1, false, Math.PI * 1.5 - 1.15, 2.3), hot); cvBath.rotation.z = Math.PI / 2; cvb.add(cvBath);
      [-1.5, 1.5].forEach(function (x) { var e = K.cyl(1.0, 1.0, .1, shM, x, 0, 0, 40, cvb); e.rotation.z = Math.PI / 2; var r = new T.Mesh(new T.TorusGeometry(1.12, .1, 8, 40), K.m.steel); r.rotation.y = Math.PI / 2; r.position.x = x * .8; cvb.add(r); });
      var mouth = K.box(.6, .3, .6, shM, 0, .95, 0, cvb);
      for (var tu = 0; tu < 8; tu++) { var tp = K.cyl(.04, .04, .5, K.m.steel, -1.2 + tu * .34, -.3, 1.15, 8, cvb); tp.rotation.x = Math.PI / 2; }
      fullObs.push(cvF); cutObs.push(cvS, cvBath);
      [-1.6, 1.6].forEach(function (x) { K.box(.4, 1.3, 1.6, K.m.conc, x, -.85, 0, cv); });
      K.box(.6, .6, .6, M({ color: 0x3f6fa8 }), 2.0, -.6, 0, cv);
      K.info(K.shadow(cv), "Конвертер", "Көлденең жатқан айналмалы цилиндр. Бүйіріндегі фурмалар арқылы балқыған штейнге ауа үрленеді: темір мен күкірт тотығып шығады, қара мыс (98 % Cu) қалады.");
      K.frame(function (dt, t) { cvb.rotation.x = .18 * Math.sin(t * .2); });
      K.pipe([[2.6, 2.8, 0], [2.6, 4.2, 0], [2.6, 6.8, -3], [1.0, 6.8, -6.5]], .3, K.m.steel, "so2");
      var hood = K.box(1.4, .5, 1.2, K.m.steel, 2.6, 2.8, 0); s.add(hood);
      K.smoke(2.6, 3.1, 0, { n: 16, op: .4, h: 1.1, spread: .5, drift: .1, size: .45, col: 0xe6dfb8 });
      /* анод пешінің мұржасы */
      s.add(K.shadow(K.cyl(.14, .16, 1.6, K.m.steel, 6.6, 2.6, -3, 12))); K.smoke(6.6, 3.4, -3, { n: 14, op: .4, h: 2.2, size: .55, spread: .8, drift: .5, col: 0xb8b4ae });

      /* ===== 6. Анод пеші және құю дөңгелегі ===== */
      var af = K.grp(5.6, 1.2, -3); var afb = K.cyl(.9, .9, 2.6, shM, 0, 0, 0, 32, af); afb.rotation.z = Math.PI / 2; [-1, 1].forEach(function (x) { K.box(.4, .9, 1.4, K.m.conc, x * 1.0, -.75, 0, af); });
      K.info(K.shadow(af), "Анод пеші", "Қара мыстағы қалған күкірт пен оттек отпен тазартылады — ≈99 % Cu. Сосын құю дөңгелегіне құйылады.");
      K.pipe([[5.6, 1.2, -2.0], [5.6, 1.0, 1.4], [5.3, .95, 2.1]], .06, M({ color: 0xffa050, emissive: 0xff6010, emissiveIntensity: 1.2 }), "cu", null, .6);
      var wheel = K.grp(5.6, .55, 2.6); K.cyl(1.4, 1.4, .1, K.m.dark, 0, 0, 0, 48, wheel); var molds = K.grp(0, 0, 0, wheel);
      for (var mo = 0; mo < 12; mo++) { var a = mo / 12 * Math.PI * 2; var an = K.box(.42, .06, .32, mo < 8 ? cuM : M({ color: 0xffa050, emissive: 0xff6010, emissiveIntensity: 1.0 }), 1.05 * Math.cos(a), .08, 1.05 * Math.sin(a), molds); an.rotation.y = -a; }
      K.spin(molds, "y", .25); K.info(K.shadow(wheel), "Құю дөңгелегі", "Дөңгелек баяу айналады: әр қалыпқа сұйық мыс құйылып, суытылады — анод пластиналары дайын болады.");
      K.worker(function (t) { return [6.8, 0, 3.4 + .3 * Math.sin(t * .4), Math.PI, 1]; }, 0, { heat: 1, title: "Құюшы", text: "Мыстың құйылуын бақылайды. Жылу шағылыстыратын киім киеді." });

      /* ===== 7. Электролиз цехы: ванналар қатары (біреуі кесінді) ===== */
      var tank = K.grp(0, 0, 0); var elM = M({ color: 0x3aa8c0, transparent: true, opacity: .55, roughness: .1, metalness: .1 });
      var polyM = M({ color: 0x5a6670, roughness: .7, metalness: .1 }), ssM = M({ color: 0xc8ced4, metalness: .9, roughness: .2 });
      [EX - 2.4, EX, EX + 2.4].forEach(function (cx, ci) {
        [-1, 1].forEach(function (row) {
          var cz = row * 1.5, main = ci === 1 && row === 1, g = K.grp(cx, 0, cz, tank), L = 1.2, W = 2.0, hgt = 1.4;
          /* ванна қабырғалары */
          K.box(W, .08, L, polyM, 0, .04, 0, g);
          K.box(W, hgt, .08, polyM, 0, hgt / 2, -L / 2, g);
          [-W / 2, W / 2].forEach(function (x) { K.box(.08, hgt, L, polyM, x, hgt / 2, 0, g); });
          if (!main) { K.box(W, hgt, .08, polyM, 0, hgt / 2, L / 2, g); K.box(W - .1, .04, L - .1, elM, 0, hgt - .1, 0, g); }
          else { var front = K.box(W, hgt, .08, polyM, 0, hgt / 2, L / 2, g); fullObs.push(front); var el = K.box(W - .16, hgt - .2, L - .16, elM, 0, (hgt - .2) / 2 + .06, 0, g); el.userData.thin = 1; cutObs.push(el); K.info(el, "Электролит", "3–4 % CuSO₄ және 10–16 % H₂SO₄ ерітіндісі. Cu²⁺ иондары анодтан катодқа қарай қозғалады."); var sl = K.box(W - .2, .12, L - .2, M({ color: 0x5a5048, roughness: 1 }), 0, .12, 0, g); K.info(sl, "Анодты шлам", "Ерімейтін бағалы металдар (Ag, Au) мен Se, Te ваннаның түбіне тұнады."); }
          /* анод/катод кезектесіп */
          for (var e = 0; e < 7; e++) { var x = -.75 + e * .25, isA = e % 2 === 0; var pl = K.box(.04 + (isA ? .03 : 0), 1.0, L - .25, isA ? cuM : (main ? cuBright : ssM), x, .75, 0, g); K.box(.04, .05, L + .15, mt.steel, x, 1.43, 0, g); K.info(pl, isA ? "Анод" : "Катод", isA ? "Қара мыстан құйылған қалың пластина. Ериді: Cu → Cu²⁺ + 2e⁻." : "Жұқа табақ. Оған таза мыс қонады: Cu²⁺ + 2e⁻ → Cu (99,99 %)."); }
          K.box(W + .1, .06, .12, busM(), 0, 1.47, L / 2 + .05, g); K.box(W + .1, .06, .12, busM(), 0, 1.47, -L / 2 - .05, g);
        });
      });
      function busM() { return M({ color: 0xd08a50, metalness: .85, roughness: .3 }); }
      K.shadow(tank); K.info(tank, "Электролиз ваннасы", "Ванналарда анодтар мен катодтар кезектесіп ілулі тұрады. Кернеу 0,2–0,4 В, ток тығыздығы 420 А/м²-ге дейін.");
      K.pipe([[EX - 3.6, .3, 3.0], [EX + 3.6, .3, 3.0], [EX + 3.6, 1.6, 3.0]], .07, M({ color: 0x5a6670 }), "el", null, .5);
      /* Cu²⁺ иондары: анодтан катодқа (кесінді ваннада) */
      var IN = 120, ions = H.pts(IN, .07, ctx.glow, true); ions.userData.keep = 1; s.add(ions); var ID = []; for (var q3 = 0; q3 < IN; q3++) ID.push({ k: rnd(q3 * 1.9), e: Math.floor(rnd(q3 + 2) * 3), y: .35 + rnd(q3 + 5) * .85, z: (rnd(q3 + 8) - .5) * .9 });
      var ic = ions.geometry.attributes.color.array; for (var q4 = 0; q4 < IN; q4++) { ic[q4 * 3] = .3; ic[q4 * 3 + 1] = .75; ic[q4 * 3 + 2] = 1; } ions.geometry.attributes.color.needsUpdate = true;
      K.vis([ions], "real xray bp");
      K.frame(function (dt) { if (!ions.visible) return; var p = ions.geometry.attributes.position.array; for (var i = 0; i < IN; i++) { var d = ID[i]; d.k += dt * .25; if (d.k > 1) d.k -= 1; var x0 = -.75 + d.e * 2 * .25 + .04; p[i * 3] = EX + x0 + d.k * .21; p[i * 3 + 1] = d.y; p[i * 3 + 2] = 1.5 + d.z; } ions.geometry.attributes.position.needsUpdate = true; });
      /* катод көтергіш кран */
      var cr = K.grp(EX, 0, 0); K.box(8.4, .3, .3, mt.yel, 0, 4.2, -2.6, cr); K.box(8.4, .3, .3, mt.yel, 0, 4.2, 2.6, cr); var br = K.grp(0, 0, 0, cr); K.box(.35, .35, 5.6, mt.yel, 0, 4.4, 0, br); var hk = K.box(1.8, .1, .1, mt.steel, 0, 2.6, 0, br); var cbl = K.box(.03, 1.6, .03, mt.dark, 0, 3.5, 0, br);
      [-4.2, 4.2].forEach(function (x) { [-2.6, 2.6].forEach(function (z) { K.box(.25, 4.3, .25, mt.blue, x, 2.15, z, cr); }); });
      K.frame(function (dt, t) { br.position.x = 3.2 * Math.sin(t * .12); });
      K.info(K.shadow(cr), "Кран", "Катодтарды ваннадан шығарып, жаңа анодтарды салады.");
      K.worker(function (t) { var u = .5 + .5 * Math.sin(t * .2); return [EX - 3 + u * 6, 0, 3.6]; }, 0xe86a1c);
      K.worker(function (t) { return [-9.4, 0, 1.8 + .4 * Math.sin(t * .3)]; }, 0x2f6db5);

      /* ===== 8. Күкірт қышқылы цехы ===== */
      var ac = K.grp(0, 0, -6.5); K.cyl(1.0, 1.0, 6, M({ color: 0xc9b98a, metalness: .3, roughness: .5 }), 0, 3, 0, 32, ac); K.cyl(.8, .8, 4, M({ color: 0xc9b98a, metalness: .3, roughness: .5 }), 2.4, 2, 0, 32, ac); K.cyl(1.2, 1.2, 1.4, M({ color: 0x9aa0a6, metalness: .4, roughness: .5 }), -2.6, .7, 0, 32, ac);
      var cst = K.cyl(.28, .34, 8.4, K.m.steel, 3.9, 4.2, -1.2, 16, ac); K.info(cst, "Мұржа", "Күкірт қышқылы цехынан тазартылған газ шығады.");
      K.smoke(3.9, 8.5, -7.7, { n: 22, op: .4, h: 5, size: 1, col: 0xd6d6d6 });
      K.info(K.shadow(ac), "Күкірт қышқылы цехы", "SO₂ газы тазартылып, катализатормен SO₃-ке тотығады, сосын сіңіріліп H₂SO₄ алынады.");
      /* Рентген */
      var ht = K.heatTex([[0, "#ffffff"], [.4, "#ff3b30"], [1, "#ffb020"]]);
      var hb = new T.Mesh(new T.CylinderGeometry(1.3, 1.3, 1.1, 32, 1, false, P0, PL), new T.MeshBasicMaterial({ map: ht, transparent: true, opacity: .4, depthWrite: false })); hb.position.set(-2, .8, 0); hb.userData.keep = 1; s.add(hb); K.vis([hb], "xray");
      K.xtag("≈1100–1200 °C", [.2, 1.0, .8], "#ffb070"); K.xtag("электролит", [EX + 1.6, .9, 2.2], "#7ee0f0");
      K.cutPair(cutObs, fullObs);
      return K.done();
    }
  };
  try { (window.X3LIST || []).forEach(function (l) { if (l[0] === "cu") { l[1] = "Мыс өндірісі"; l[2] = "Кен → флотация → штейн → катод мыс"; } }); } catch (e) {}
  X.cu.v2 = 1;
  /* «Негізгі ақпарат»: сайттың алдыңғы нұсқасындағы (V188) мәтін мен жазулар, жаңа модельде */
  if (window.X3INNER) window.X3INNER("cu", {"q": "Мыс кеннен таза металға қалай айналады?", "steps": [{"t": "Кен және байыту", "d": "Негізгі минерал — халькопирит <b>CuFeS₂</b>. Кенде мыс аз (1 %-дан төмен), сондықтан оны ұнтақтап, <b>флотациямен</b> байытады: концентратта 20–30 % Cu болады.", "cam": [-0.3, 0.25, 16], "tg": [-10, 1.4, 0]}, {"t": "Балқыту: штейн", "d": "Концентратты флюспен балқытқанда темірдің көп бөлігі шлакқа өтеді, ал мыс <b>штейн</b>ге (Cu₂S мен FeS қорытпасы) жиналады.", "ref": 3}, {"t": "Конвертер: қара мыс", "d": "Сұйық штейн арқылы ауа үрленеді: <b>2Cu₂S + 3O₂ → 2Cu₂O + 2SO₂</b>, кейін <b>Cu₂S + 2Cu₂O → 6Cu + SO₂</b>. Нәтижесінде 98–99 % таза «қара мыс» шығады. SO₂ күкірт қышқылы цехына жіберіледі.", "ref": 4}, {"t": "Электролиттік тазарту", "d": "Қара мыстан құйылған <b>анодтар</b> мен таза мыстың жұқа <b>катодтары</b> CuSO₄ + H₂SO₄ ерітіндісіне кезекпен ілінеді. Анодта: <b>Cu → Cu²⁺ + 2e⁻</b>. Катодта: <b>Cu²⁺ + 2e⁻ → Cu</b>. Катодтағы мыс 99,99 % таза.", "ref": 6}, {"t": "Анодты шлам", "d": "Мыстан белсенділігі төмен қоспалар (<b>алтын, күміс</b>, селен, теллур) ерімей, ваннаның түбіне <b>шлам</b> болып тұнады. Одан бағалы металдар бөлек алынады.", "ref": 8}], "labels": [{"p": [-7.6, 1.4, 0.2], "t": "Концентрат", "u": "CuFeS₂, 20–30 % Cu", "o": [-60, -30], "s": [0, 1]}, {"p": [2.6, 1.9, 0], "t": "Конвертер", "u": "ауа үрленеді", "o": [-80, -30], "s": [1, 2]}, {"p": [2.6, 2.7, 0], "t": "SO₂", "u": "→ H₂SO₄ цехы", "o": [60, -20], "s": [2]}, {"p": [9, 1.3, 0.05], "t": "Анод", "u": "қара мыс, Cu → Cu²⁺", "o": [-80, -30], "s": [3]}, {"p": [10, 1.3, 0.05], "t": "Катод", "u": "таза мыс, Cu²⁺ → Cu", "o": [80, -30], "s": [3]}, {"p": [9.5, 0.9, 0.05], "t": "Электролит", "u": "CuSO₄ + H₂SO₄", "o": [80, 20], "s": [3]}, {"p": [9.5, 0.22, 0.05], "t": "Анодты шлам", "u": "Au, Ag, Se, Te", "o": [80, 30], "s": [4]}]});
  setTimeout(function () { var c = window.X3CUR; if (c && c.key === "cu" && !c.v2 && c.box && c.box.isConnected && typeof window.chbRR === "function") window.chbRR(); }, 0);
})();
/* chembilim · 3D түсіндірме: «Уранды жерасты шаймалау» (V197, нөлден жаңа, X3K + X3PROC)
   Жер қимасы: топырақ, саз, кенді құмтас (уран «бұрылыс фронты»), төменгі саз; кезектесетін айдау/сору ұңғыма қатарлары
   (батырмалы сорғылар), жер бетінде ұңғыма бастары, коллекторлар, жұмысшылар; өңдеу цехы: ион алмасу бағаналары (біреуі кесінді),
   десорбция, тұндыру, кептіру, бөшкелер; қышқыл резервуарлары. Тереңдік масштабы шартты (нақтысы 100–300 м).
   Дереккөздер: World Nuclear Association «In Situ Leach Mining of Uranium»; Wikipedia «In situ leach». */
(function () {
  var X = window.X3D, H = window.X3H; if (!X || !H || !window.THREE || !window.X3K) return;
  var old = X.uran || {};
  function fr(lead, rows) { return lead + '<span class="x3-fr">' + rows.map(function (r) { return "<i>" + r[0] + "</i><b>" + r[1] + "</b>"; }).join("") + "</span>"; }
  var ZF = 1.8;                               /* қима беті (z) */
  var L = { soil: [-.6, 0], up: [-2.6, -.6], clay1: [-3.4, -2.6], ore: [-4.8, -3.4], clay2: [-5.6, -4.8], base: [-6.4, -5.6] };
  var ROWS = [-9, -6, -3, 0, 3, 6];            /* қатарлар (x): жұп индекс — айдау, тақ — сору */
  var WZ = [1.45, -1.4, -4.2, -7.0];
  var jr = old.journey ? JSON.parse(JSON.stringify(old.journey)) : null;
  if (jr) jr.path = [[-3, 1.0, ZF + .05], [-3, .2, ZF + .05], [-3, -1.6, ZF + .05], [-3, -3.0, ZF + .05], [-2.6, -3.9, ZF + .08], [-1.9, -4.1, ZF + .08], [-1.3, -4.15, ZF + .08], [-.6, -4.0, ZF + .08], [0, -3.9, ZF + .05], [0, -2.2, ZF + .05], [0, -.4, ZF + .05], [0, .3, ZF - .1], [0, 1.0, ZF - .3], [3, 1.0, -8], [7, 1.0, -8], [10, 1.0, -6], [10, 2, -6]];

  X.uran = {
    q: "Уранды жерасты шаймалау", theme: "warm", bg: ["#2c2a26", "#0a0908"], fov: 34, exposure: 1.0, dmin: 1.4, dmax: 64,
    mode0: "ext", free: { az: .25, el: .32, d: 36, tg: [0, -1.5, -2], bx: [-18, 18], bz: [-12, 10], by: [-6, 8] },
    kz: (old.kz || "") + '<p>2022 жылы жерасты шаймалау әлемдегі уранның 56 %-ын берді (27 773 т U) — оның басым бөлігі Қазақстанда өндірілді (World Nuclear Association).</p>',
    micro: old.micro, journey: jr,
    tags: [
      { p: [-12.5, (L.clay1[0] + L.clay1[1]) / 2, ZF], t: "Жоғарғы саз", u: "су өткізбейді — ерітінді шықпайды", c: "#7a8a7a" },
      { p: [-12.5, (L.ore[0] + L.ore[1]) / 2, ZF], t: "Кенді құмтас", u: "кеуекті, уран осы қабатта", c: "#d8b060" },
      { p: [-12.5, (L.clay2[0] + L.clay2[1]) / 2, ZF], t: "Төменгі саз", u: "су өткізбейді", c: "#7a8a7a" },
      { p: [-1.5, -4.1, ZF], t: "Уран кені (бұрылыс фронты)", u: "UO₂, U₃O₈ құм түйіршіктерінің арасында", c: "#3a4a3a" },
      { p: [-3, .6, WZ[0]], t: "Айдау ұңғымасы", u: "H₂SO₄ ерітіндісі ↓ · pH 2,5–3,0", c: "#3d9bff" },
      { p: [0, .6, WZ[0]], t: "Сору ұңғымасы", u: "уранды ерітінді ↑ · батырмалы сорғы", c: "#ffb040" },
      { p: [0, -4.3, ZF], t: "Батырмалы сорғы", u: "ерітіндіні жер бетіне көтереді", c: "#ffb040" },
      { p: [12.2, 3.0, -5], t: "Ион алмасу бағаналары", u: "уран шайырға жабысады", c: "#c8d070" },
      { p: [15.2, 1.6, -2.4], t: "Тұндыру", u: "UO₂²⁺ + H₂O₂ → UO₄·2H₂O", c: "#ffe27a" },
      { p: [15.8, .6, 1.2], t: "Сары кек", u: "≈80 % U₃O₈ · бөшкелерде", c: "#f2d43a" },
      { p: [8.6, 1.4, 3.4], t: "Қышқыл резервуарлары", u: "H₂SO₄", c: "#9fb6c8" }
    ],
    steps: [
      { t: "Кен орны: жер қимасы", d: fr("Уран жер астында, суы бар <b>кеуекті құмтас</b> қабатында жатыр. Үстінен және астынан су өткізбейтін <b>саз</b> жауып тұр — ерітінді тек құмтастың ішінде жүреді.", [["Тереңдік", "Қазақстанда 100–300 м, кейбірі 800 м-ге дейін (модельде масштаб шартты)"], ["Кен", "уран минералдары құм түйіршіктерінің арасында, «бұрылыс фронты» түрінде"], ["Әдіс", "шахта қазылмайды — уран ерітіндімен алынады"]]), cam: [.05, .15, 20], tg: [-3, -3, ZF], fl: [] },
      { t: "Ұңғыма қатарлары", d: fr("Жер бетіне ұңғымалар <b>қатар-қатар</b> бұрғыланады: айдау қатары мен сору қатары кезектеседі.", [["Айдау ұңғымасы", "ерітіндіні жерге жібереді (көк қақпақ)"], ["Сору ұңғымасы", "ерітіндіні жоғары сорады (сары қақпақ, сорғы)"], ["Қатар аралығы", "50–60 м (Қазақстандағы кезектесетін қатарлар әдісі)"]]), cam: [.3, .55, 22], tg: [-1.5, 0, -2.5], hl: [[-3, -2.5, 1.4], [0, -2.5, 1.4]], fl: ["inj", "prod"] },
      { t: "Қышқылды ерітінді айдау", d: fr("Айдау ұңғымасы арқылы әлсіз <b>күкірт қышқылы</b> ерітіндісі кенді қабатқа жіберіледі. Ұңғыманың сүзгісі (тесікті бөлігі) тура құмтас тұсында.", [["Ерітінді", "H₂SO₄ сулы ерітіндісі, pH 2,5–3,0"], ["Шығыны", "Қазақстанда ≈40 кг қышқыл / 1 кг U"], ["Тотықтырғыш", "Қазақстан кеніштерінде әдетте қосылмайды"]]), cam: [.1, .1, 11], tg: [-3, -2.2, ZF], band: [[L.ore[0], L.ore[1], 0x3d9bff, -3, ZF - .2, .4]], fl: ["inj", "down"] },
      { t: "Жер астында: уран ериді", d: fr("Ерітінді құм түйіршіктерінің арасымен сору ұңғымасына қарай ағып, жолындағы уранды ерітеді.", [["Тотығу", "UO₂ + 2Fe³⁺ → UO₂²⁺ + 2Fe²⁺"], ["Еру", "UO₃ + H₂SO₄ → UO₂SO₄ + H₂O"], ["Ерітіндіде", "уранил сульфат кешені [UO₂(SO₄)₃]⁴⁻"], ["Түс", "модельде көк ерітінді уранмен байып, сары-жасылға ауысады"]]), cam: [.05, .08, 9], tg: [-1.5, -4.1, ZF], band: [[L.ore[0], L.ore[1], 0xc8d070, -1.5, ZF - .2, .5]], fl: ["ore"] },
      { t: "Сору: өнімді ерітінді", d: fr("Сору ұңғымасының түбіндегі <b>батырмалы сорғы</b> уранды ерітіндіні жер бетіне көтереді.", [["Ерітіндідегі уран", "0,1 %-дан аз"], ["Жолы", "ұңғыма басы → коллектор → құбыр → өңдеу цехы"], ["Алу дәрежесі", "қышқылмен шаймалауда 70–90 %"]]), cam: [.2, .15, 12], tg: [0, -1.5, ZF - 1], band: [[L.ore[0], L.ore[1], 0xffb040, 0, ZF - .2, .4]], fl: ["up", "prod"] },
      { t: "Ион алмасу", d: fr("Өнімді ерітінді <b>ион алмастырғыш шайыр</b> толтырылған бағаналардан өтеді.", [["Не болады", "уран кешені шайыр түйіршіктеріне жабысады"], ["Ерітінді", "урансыз ерітіндіге қышқыл қосылып, қайта айдалады"], ["Шарт", "хлорид 5–6 г/л-ден көп болса, бұл әдіс тиімсіз"]]), cam: [.3, .25, 12], tg: [12, 1.6, -4.5], hl: [[12.2, -5, 2.4]], fl: ["prod", "back"] },
      { t: "Десорбция (элюция)", d: fr("Уранға қаныққан шайырдан уран арнайы ерітіндімен шайылып алынады.", [["Қазақстанда", "нитрат ерітіндісімен шайылады"], ["Нәтиже", "уранға бай, көлемі аз ерітінді (элюат)"], ["Шайыр", "қайтадан бағанаға оралады"]]), cam: [.35, .25, 10], tg: [13.5, 1.4, -3.5], hl: [[13.8, -3.4, 1.2]], fl: ["el"] },
      { t: "Тұндыру", d: fr("Элюаттағы уран тұнбаға түсіріледі.", [["Реагент", "сутек асқын тотығы немесе аммиак"], ["Пероксидпен", "UO₂²⁺ + H₂O₂ + 2H₂O → UO₄·2H₂O↓ + 2H⁺"], ["Сүзу", "тұнба сүзгі-престе судан бөлінеді"]]), cam: [.4, .25, 9], tg: [15.2, 1.2, -2], hl: [[15.2, -2.4, 1.2]], fl: ["el"] },
      { t: "Кептіру: «сары кек»", d: fr("Тұнба кептіріліп, ұнтақ — «сары кек» алынады да, бөшкелерге құйылады.", [["Пероксидті өнім", "төмен температурада кептіріледі → ≈80 % U₃O₈"], ["Диуранаттар", "жоғары температурада қыздырылып → 100 % U₃O₈"], ["Әрі қарай", "конверсия және байыту зауыттарына — АЭС отыны"]]), cam: [.45, .2, 8], tg: [15.6, .8, .8], hl: [[15.8, 1.2, 1.4]], fl: [] },
      { t: "Тұйық цикл және қалпына келтіру", d: fr("Урансыз ерітінді қайта қышқылданып, айдау ұңғымаларына оралады — цикл тұйық.", [["Қалдық", "ағынның ≈0,5 %-ы бөлек ұңғымаларға айдалады"], ["Электр", "Қазақстанда ≈33 кВт·сағ / 1 кг U"], ["Жұмыс біткенде", "жерасты суы сорылып, тазартылып, қалпына келтіріледі"]]), cam: [.25, .4, 30], tg: [3, -1, -2], fl: ["back", "inj", "prod"] }
    ],
    labels: [
      { p: [-12.5, (L.clay1[0] + L.clay1[1]) / 2, ZF], t: "Саз", u: "су өткізбейді", o: [-60, -30], s: [0] },
      { p: [-12.5, (L.ore[0] + L.ore[1]) / 2, ZF], t: "Кенді құмтас", u: "100–300 м тереңдікте", o: [-60, 10], s: [0] },
      { p: [-1.5, -4.1, ZF], t: "Уран кені", u: "бұрылыс фронты", o: [60, 40], s: [0] },
      { p: [-3, .5, WZ[0]], t: "Айдау қатары", u: "", o: [-60, -40], s: [1] },
      { p: [0, .5, WZ[0]], t: "Сору қатары", u: "", o: [60, -40], s: [1] },
      { p: [-3, -2.0, ZF + .05], t: "H₂SO₄ ерітіндісі ↓", u: "pH 2,5–3,0", o: [-80, -20], s: [2] },
      { p: [-3, -4.1, ZF + .05], t: "Сүзгі", u: "ерітінді құмтасқа шығады", o: [-80, 30], s: [2] },
      { p: [-1.5, -4.0, ZF + .05], t: "UO₂²⁺ ериді", u: "көк → сары-жасыл", o: [40, -60], s: [3] },
      { p: [0, -4.4, ZF + .05], t: "Батырмалы сорғы", u: "", o: [70, 30], s: [4] },
      { p: [0, -1.5, ZF + .05], t: "Өнімді ерітінді ↑", u: "U < 0,1 %", o: [70, -20], s: [4] },
      { p: [12.2, 3.0, -5], t: "Ион алмасу бағаналары", u: "шайыр уранды ұстайды", o: [-60, -40], s: [5] },
      { p: [13.8, 1.9, -3.4], t: "Десорбция", u: "нитрат ерітіндісі", o: [60, -40], s: [6] },
      { p: [15.2, 1.6, -2.4], t: "Тұндыру ыдысы", u: "H₂O₂ қосылады", o: [60, -30], s: [7] },
      { p: [15.8, .6, 1.2], t: "Бөшкелер", u: "≈80 % U₃O₈", o: [60, -20], s: [8] }
    ],
    build: function (ctx) {
      var S = X.uran, K = window.X3K(ctx, S, { scol: { inj: 0x3d9bff, prod: 0xd8e04a, down: 0x3d9bff, up: 0xd8e04a, ore: 0x8ad0a0, back: 0x6ab0ff, el: 0xf2e04a }, shadow: [-20, 20, 12, -12], sunP: [-8, 20, 18], floorC: 0x6a6358 });
      var T = K.T, s = K.s, M = K.M, rep2 = K.rep2, rnd = K.rnd, mt = K.m, P0 = K.P0, PL = K.PL;
      /* еденді төмен түсіреміз — жер блогы диорама сияқты */
      s.children.forEach(function (o) { if (o.isMesh && o.geometry && o.geometry.type === "CircleGeometry") o.position.y = L.base[0] - .02; });
      /* ===== Жер қимасы ===== */
      var ground = K.grp(0, 0, 0); var X0 = -14, X1 = 18, Zb = -9;
      function layer(y, col, tex, rx, info) { var ob = K.box(X1 - X0, y[1] - y[0], ZF - Zb, M({ color: col, roughness: .97, map: rep2(tex, rx || 6, 1) }), (X0 + X1) / 2, (y[0] + y[1]) / 2, (ZF + Zb) / 2, ground); if (info) K.info(ob, info[0], info[1]); return ob; }
      var sand = H.texConcrete();
      layer(L.soil, 0x8a7458, sand, 8, ["Топырақ", "Жер беті — дала."]);
      layer(L.up, 0xb59a74, sand, 8, ["Жоғарғы қабаттар", "Құм мен саз қабаттары."]);
      layer(L.clay1, 0x6f7f72, sand, 10, ["Саз (су өткізбейтін қабат)", "Ерітіндіні жоғары өткізбейді — ол тек кенді құмтаста жүреді."]);
      var oreL = layer(L.ore, 0xd8b468, sand, 12, ["Кенді құмтас", "Кеуекті, суы бар құмтас. Уран минералдары құм түйіршіктерінің арасында."]);
      layer(L.clay2, 0x6f7f72, sand, 10, ["Саз (су өткізбейтін қабат)", "Ерітіндіні төмен өткізбейді."]);
      layer(L.base, 0x5a5048, sand, 6, ["Негізгі жыныс", ""]);
      var top = K.box(X1 - X0, .02, ZF - Zb, M({ color: 0xa8956c, roughness: 1, map: rep2(H.texConcrete(), 10, 4) }), (X0 + X1) / 2, .01, (ZF + Zb) / 2, ground);
      K.shadow(ground);
      /* уран кені: «бұрылыс фронты» — қима бетінде C-тәрізді қара-жасыл аймақ, + түйіршіктер */
      var rf = new T.Shape(); rf.moveTo(-7.5, L.ore[1] - .15); rf.bezierCurveTo(-2.5, L.ore[1] - .05, 1.0, -3.7, 2.2, -4.1); rf.bezierCurveTo(1.0, -4.5, -2.5, L.ore[0] + .05, -7.5, L.ore[0] + .15); rf.bezierCurveTo(-3.5, -4.35, -.5, -4.15, -.2, -4.1); rf.bezierCurveTo(-.5, -3.9, -3.5, -3.75, -7.5, L.ore[1] - .15);
      var oreBody = new T.Mesh(new T.ShapeGeometry(rf, 32), M({ color: 0x3e4e40, roughness: .9, map: rep2(H.texConcrete(), 4, 1), polygonOffset: true, polygonOffsetFactor: -2 })); oreBody.position.z = ZF + .006; s.add(oreBody);
      K.info(oreBody, "Уран кені («бұрылыс фронты»)", "Жерасты суы ағып, уранды бір шекарада жинаған — пішіні C әрпіне ұқсайды. Құрамында UO₂ (уранинит) және басқа уран минералдары бар.");
      var NG = 240, grains = new T.InstancedMesh(new T.DodecahedronGeometry(.045, 0), M({ color: 0x1e2a20, roughness: .6 }), NG), mG = new T.Matrix4(), gi = 0;
      for (var g = 0; g < 900 && gi < NG; g++) { var gx = -7.4 + rnd(g) * 9.4, gy = L.ore[0] + .1 + rnd(g + 5) * 1.2; var u = (gx + 7.5) / 9.7, mid = -4.1, half = .7 * (1 - Math.pow(u, 2.2)) + .05; if (Math.abs(gy - mid) > half) continue; mG.makeTranslation(gx, gy, ZF + .03); grains.setMatrixAt(gi++, mG); }
      grains.count = gi; s.add(grains); K.vis([grains], "real xray bp chem");

      /* ===== Ұңғымалар ===== */
      var injCap = M({ color: 0x2f7fd8, metalness: .4, roughness: .45 }), prodCap = M({ color: 0xe0a020, metalness: .4, roughness: .45 }), casing = M({ color: 0x9aa3ab, metalness: .5, roughness: .45 }), screen = M({ color: 0x5a6670, metalness: .5, roughness: .5, map: rep2(H.texSteel(), 1, 3) });
      var wellheads = [];
      ROWS.forEach(function (rx, ri) {
        var inj = ri % 2 === 0;
        WZ.forEach(function (wz, wi) {
          var g = K.grp(rx, 0, wz); var front = wi === 0;
          /* ұңғыма басы */
          K.cyl(.14, .14, .5, inj ? injCap : prodCap, 0, .25, 0, 16, g); K.cyl(.18, .18, .06, mt.steel, 0, .5, 0, 16, g);
          K.box(.5, .05, .5, mt.conc, 0, .03, 0, g);
          if (!inj) { K.box(.25, .2, .18, M({ color: 0x5a6670 }), .22, .35, 0, g); }
          wellheads.push(g);
          K.info(g, inj ? "Айдау ұңғымасы" : "Сору ұңғымасы", inj ? "Ол арқылы күкірт қышқылы ерітіндісі кенді құмтасқа жіберіледі." : "Түбіндегі батырмалы сорғы уранды ерітіндіні жер бетіне көтереді.");
          if (front) {
            /* қимадағы ұңғыма: құбыр + сүзгі + (сорғы) */
            var cs = K.cyl(.09, .09, -L.ore[1] + .1, casing, 0, (L.ore[1] - .1) / 2, ZF - wz, 12, g); cs.userData.thin = 1;
            var sc = K.cyl(.1, .1, L.ore[1] - L.ore[0] - .1, screen, 0, (L.ore[0] + L.ore[1]) / 2, ZF - wz, 12, g); sc.userData.thin = 1;
            K.info(sc, "Сүзгі (тесікті құбыр)", inj ? "Ерітінді осы тесіктерден құмтасқа шығады." : "Уранды ерітінді осы тесіктерден ұңғымаға кіреді.");
            if (!inj) { var pm = K.cyl(.08, .08, .5, M({ color: 0xe0a020, metalness: .5 }), 0, L.ore[0] + .45, ZF - wz, 12, g); K.info(pm, "Батырмалы сорғы", "Ұңғыманың түбіне түсірілген электр сорғы."); }
            K.cyl(.07, .07, .12, mt.dark, 0, L.ore[0] + .02, ZF - wz, 10, g);
          }
        });
        /* қатар коллекторы (z бойымен) */
        K.pipe([[rx + .3, .3, WZ[0]], [rx + .3, .3, -8.2]], .07, inj ? injCap : prodCap, inj ? "inj" : "prod", null, inj ? -1 : 1);
      });
      /* магистральдар: айдау ← цех, сору → цех */
      K.pipe([[-8.7, .45, -8.2], [9, .45, -8.2], [11.5, .45, -6.6]], .14, prodCap, "prod");
      K.pipe([[11, .7, -6.2], [9, .7, -8.6], [-8.7, .7, -8.6]], .12, injCap, "back");
      /* жер астындағы ағындар (қима бетінде) */
      var cpts = [];
      ROWS.forEach(function (rx, ri) { if (ri % 2) return; [-1, 1].forEach(function (d) { var px = rx + 3 * d; if (px < -9 || px > 6) return; cpts.push([rx, px]); }); });
      cpts.forEach(function (q) {
        var a = q[0], b = q[1], y = (L.ore[0] + L.ore[1]) / 2;
        K.pipe([[a, .2, ZF + .02], [a, y + .3, ZF + .02]], .001, mt.steel, "down", null, .8);
        K.pipe([[a + .1 * Math.sign(b - a), y, ZF + .04], [(a + b) / 2, y - .25, ZF + .04], [b - .1 * Math.sign(b - a), y, ZF + .04]], .001, mt.steel, "ore", null, .35);
      });
      ROWS.forEach(function (rx, ri) { if (ri % 2 === 0) return; K.pipe([[rx, L.ore[0] + .4, ZF + .02], [rx, .2, ZF + .02]], .001, mt.steel, "up", null, .9); });

      /* ===== Өңдеу цехы ===== */
      var plant = K.grp(0, 0, 0);
      [[10.4, -7.4], [16.6, -7.4], [10.4, -1.4], [16.6, -1.4]].forEach(function (q) { K.box(.25, 5, .25, mt.blue, q[0], 2.5, q[1], plant); });
      K.box(6.5, .2, 6.2, mt.blue, 13.5, 5, -4.4, plant);
      K.box(6.5, .1, 6.2, M({ color: 0x9aa3ab, metalness: .4, roughness: .5, transparent: true, opacity: .25 }), 13.5, 5.15, -4.4, plant);
      var ixCut = null, resinM = M({ color: 0xd8c070, roughness: .6, map: rep2(H.texConcrete(), 2, 3) });
      [11.2, 12.2, 13.2].forEach(function (cx, i) {
        [-5.8, -4.6].forEach(function (cz, j) {
          var cut = i === 1 && j === 1;
          var col = cut ? new T.Mesh(new T.CylinderGeometry(.42, .42, 3.4, 32, 1, true, P0, PL), mt.clad) : new T.Mesh(new T.CylinderGeometry(.42, .42, 3.4, 32), mt.clad);
          col.position.set(cx, 2.1, cz); plant.add(col);
          var dm = new T.Mesh(new T.SphereGeometry(.42, 24, 8, 0, Math.PI * 2, 0, Math.PI / 2), mt.clad); dm.position.set(cx, 3.8, cz); plant.add(dm);
          if (cut) { var rs = new T.Mesh(new T.CylinderGeometry(.38, .38, 2.4, 32, 1, false, P0, PL), resinM); rs.position.set(cx, 1.8, cz); rs.userData.thin = 1; plant.add(rs); ixCut = rs; K.info(rs, "Ион алмастырғыш шайыр", "Ұсақ пластик түйіршіктер. Ерітінді арасынан өткенде уран кешені оларға жабысып қалады."); }
          K.info(col, "Ион алмасу бағанасы", "Өнімді ерітінді шайыр толтырылған бағанадан өтеді — уран шайырға ұсталады.");
        });
      });
      var elu = K.cyl(.6, .6, 1.8, M({ color: 0xc9b98a, metalness: .3, roughness: .5 }), 13.8, .9, -3.4, 24, plant); K.info(elu, "Десорбция ыдысы", "Шайырдан уран нитрат ерітіндісімен шайылып алынады.");
      var prec = K.cyl(.7, .6, 1.4, M({ color: 0x8a9aa8, metalness: .4, roughness: .45 }), 15.2, .7, -2.4, 24, plant); var agit = K.grp(15.2, 1.6, -2.4, plant); K.cyl(.03, .03, 1.0, mt.steel, 0, -.4, 0, 8, agit); K.box(.5, .06, .1, mt.dark, 0, -.85, 0, agit); K.spin(agit, "y", 3); K.box(.3, .3, .3, M({ color: 0x3f6fa8 }), 15.2, 1.75, -2.4, plant);
      K.info(prec, "Тұндыру ыдысы", "Элюатқа сутек асқын тотығы (не аммиак) қосылып, уран тұнбаға түседі.");
      var press = K.box(1.6, .8, .6, M({ color: 0x5a6670, metalness: .4 }), 15.4, .45, -.9, plant); for (var pp = 0; pp < 8; pp++) K.box(.06, .7, .55, M({ color: 0xd8c070 }), 14.8 + pp * .16, .5, -.9, plant); K.info(press, "Сүзгі-пресс", "Тұнбаны судан бөледі.");
      var dryer = K.cyl(.45, .45, 1.6, M({ color: 0x9aa3ab, metalness: .5 }), 13.4, .9, .6, 24, plant); dryer.rotation.z = Math.PI / 2; K.cyl(.08, .08, 1.1, mt.steel, 13.9, 1.75, .6, 10, plant); K.smoke(13.9, 2.3, .6, { n: 12, op: .4, h: 1.8, size: .45, spread: .6, drift: .3, col: 0xf0f0f0 });
      K.info(dryer, "Кептіргіш", "Тұнба кептіріледі — сары ұнтақ («сары кек») шығады.");
      var drums = K.grp(15.4, 0, 1.4); for (var d = 0; d < 6; d++) { var dr = K.cyl(.22, .22, .55, M({ color: 0xf2c418, metalness: .3, roughness: .5 }), (d % 3) * .5, .28 + Math.floor(d / 3) * .58, 0, 20, drums); }
      K.info(drums, "«Сары кек» бөшкелері", "≈80 % U₃O₈ (пероксидті өнім). Конверсия мен байыту зауыттарына жіберіледі.");
      K.shadow(plant);
      K.pipe([[11.5, .45, -6.6], [11.5, 3.9, -6.6], [13.2, 3.9, -5.8]], .1, prodCap, "prod");
      K.pipe([[13.2, .4, -4.6], [13.8, .4, -3.8]], .06, mt.steel, "el", null, .5); K.pipe([[14.4, .9, -3.4], [15.2, .9, -2.9]], .06, mt.steel, "el", null, .5); K.pipe([[15.2, .3, -1.8], [15.3, .3, -1.2]], .06, mt.steel, "el", null, .5);
      /* қышқыл резервуарлары */
      var acid = K.grp(8.6, 0, 3.4); [-.8, .8].forEach(function (z) { var tk = K.cyl(.6, .6, 2.6, M({ color: 0xe2e5e8, metalness: .3, roughness: .45 }), 0, .9, z, 24, acid); tk.rotation.z = Math.PI / 2; }); K.box(3.2, .3, 3.0, mt.conc, 0, .15, 0, acid);
      K.info(K.shadow(acid), "Күкірт қышқылы резервуарлары", "Айдалатын ерітіндіге қышқыл осы жерден мөлшерленіп қосылады.");
      K.pipe([[8.6, 1.4, 2.4], [10.6, 1.4, -.5], [10.8, .7, -6.0]], .06, mt.steel, "back", null, .5);
      /* ===== Жұмысшылар (жер бетінде) ===== */
      K.worker(function (t) { var u = .5 + .5 * Math.sin(t * .18); return [-8 + u * 13, 0, -.1]; }, 0xe86a1c, { title: "Оператор", text: "Ұңғымаларды аралап, қысымды, ағынды және сорғылардың жұмысын тексереді." });
      K.worker(function (t) { var u = .5 + .5 * Math.sin(t * .15 + 2); return [-1.5, 0, -6 + u * 5.2]; }, 0x2f6db5, { title: "Геотехнолог", text: "Ерітіндінің құрамын (pH, уран мөлшері) бақылайды, сынама алады." });
      K.worker(function (t) { return [-4.5, 0, -3.0 + .3 * Math.sin(t * .5), 0, 1]; }, 0xe86a1c, { title: "Оператор", text: "Ұңғыма басындағы жапқышты реттеп тұр." });
      K.worker(function (t) { var u = .5 + .5 * Math.sin(t * .22); return [11 + u * 4.5, 0, -.2]; }, 0x5b7a99, { title: "Цех операторы", text: "Ион алмасу мен тұндыру процесін бақылайды." });
      var truck = K.grp(4.6, 0, -2.7); K.box(1.6, .7, .9, M({ color: 0xe8eaec, metalness: .3 }), 0, .55, 0, truck); K.box(.7, .55, .9, M({ color: 0x5b7a99 }), 1.1, .5, 0, truck); [-.5, .5, 1.2].forEach(function (x) { [-.45, .45].forEach(function (z) { var w = K.cyl(.2, .2, .12, mt.dark, x, .2, z, 16, truck); w.rotation.x = Math.PI / 2; }); });
      K.info(K.shadow(truck), "Қызмет көлігі", "Операторлар кенішті көлікпен аралайды — ұңғымалар бірнеше шақырымға созылады.");
      /* Рентген: кенді қабаттағы уран концентрациясы */
      var ht = K.heatTex([[0, "#3d7bff"], [.5, "#7ee0b8"], [1, "#ffd60a"]]);
      var hb = new T.Mesh(new T.PlaneGeometry(15, L.ore[1] - L.ore[0]), new T.MeshBasicMaterial({ map: ht, transparent: true, opacity: .4, depthWrite: false })); hb.rotation.z = Math.PI / 2; hb.scale.set((L.ore[1] - L.ore[0]) / 15, 15 / (L.ore[1] - L.ore[0]), 1); hb.position.set(-1.5, (L.ore[0] + L.ore[1]) / 2, ZF + .05); hb.userData.keep = 1; s.add(hb); K.vis([hb], "xray");
      K.xtag("айдау: көк", [-3, -2.5, ZF + .3], "#9fc4ff"); K.xtag("сору: сары-жасыл", [0, -2.5, ZF + .3], "#e0f070");
      return K.done();
    }
  };
  try { (window.X3LIST || []).forEach(function (l) { if (l[0] === "uran") { l[1] = "Уранды жерасты шаймалау"; l[2] = "Ұңғымалар, қышқыл ерітінді, ион алмасу"; } }); } catch (e) {}
  X.uran.v2 = 1;
  /* «Негізгі ақпарат»: сайттың алдыңғы нұсқасындағы (V188) мәтін мен жазулар, жаңа модельде */
  if (window.X3INNER) window.X3INNER("uran", {"q": "Уран жерасты ерітіндімен қалай өндіріледі?", "steps": [{"t": "Жердің астына қарайық", "d": "Модельдің алдыңғы қабырғасы <b>кесіп алынған</b> — жердің ішін көріп тұрсың («Сырты» режимінде — кеніш жоғарыдан қалай көрінеді). Уран жүздеген метр тереңдікте, <b>құмтас</b> қабатында (сары) жатыр. Үстінен және астынан <b>саз</b> (сұр) жауып тұр: ол суды өткізбейді, сондықтан ерітінді тек құмтастың ішінде ғана жүреді.", "ref": 0}, {"t": "Қышқыл жерге айдалады", "d": "<b>Көк</b> құбырлар — айдау ұңғымалары. Олар арқылы әлсіз <b>күкірт қышқылы</b> ерітіндісі (көк нүктелер) кенді қабатқа дейін төмен түседі де, ұңғыманың тесікті бөлігінен құмтасқа шығады.", "ref": 2}, {"t": "Уран ериді", "d": "Ерітінді құм түйіршіктерінің арасымен ағып, уран минералдарына (қара-жасыл түйіршіктер) тиеді. Тотықтырғыш уранды ерігіш күйге көшіреді: <b>UO₂ + 2Fe³⁺ → UO₂²⁺ + 2Fe²⁺</b>, сосын ол сульфатпен қосылады: <b>UO₂²⁺ + SO₄²⁻ → UO₂SO₄</b>. Нүктелердің түсі <b>көктен сары-жасылға</b> ауысады — ерітінді уранмен байыды. Толық көру үшін «🔬 Молекула деңгейінде» батырмасын бас.", "ref": 3}, {"t": "Ерітінді жоғары сорылады", "d": "Барлық ағын ортадағы <b>қызғылт сары</b> сорғы ұңғымасына жиналады. Сорғы уранды ерітіндіні (өнімді ерітінді) жер бетіне көтеріп, құбырмен цехқа жібереді. Ешқандай шахта қазылмайды, тау жынысы орнында қалады.", "ref": 4}, {"t": "Цехта уран бөлінеді", "d": "Цехта ерітінді <b>ион алмастырғыш шайыр</b> толтырылған бағаналардан өтеді: уран шайырға жабысып қалады. Кейін оны шайып алып, тұнбаға түсіреді және кептіріп, <b>U₃O₈</b> («сары кек») алады. Урансыз ерітіндіге қайта қышқыл қосып, айдау ұңғымаларына жібереді (көк ағын) — цикл тұйықталады.", "cam": [0.35, 0.25, 16], "tg": [13.5, 1.4, -2.5]}], "labels": [{"p": [-12.5, -3, 1.8], "t": "Саз", "u": "суды өткізбейді", "o": [-60, -20], "s": [0]}, {"p": [-12.5, -4.1, 1.8], "t": "Кенді құмтас", "u": "уран осында", "o": [-60, 10], "s": [0]}, {"p": [-3, 0.6, 1.45], "t": "Айдау ұңғымасы", "u": "H₂SO₄ ерітіндісі ↓", "o": [-80, -30], "s": [1]}, {"p": [-1.5, -4, 1.85], "t": "Уран ериді", "u": "көк → сары-жасыл", "o": [-40, 60], "s": [2]}, {"p": [0, 0.6, 1.45], "t": "Сорғы ұңғымасы", "u": "уранды ерітінді ↑", "o": [70, -30], "s": [3]}, {"p": [12.2, 3, -5], "t": "Өңдеу цехы", "u": "ион алмасу бағаналары", "o": [60, -30], "s": [4]}, {"p": [15.8, 0.6, 1.2], "t": "U₃O₈", "u": "«сары кек»", "o": [60, 20], "s": [4]}]});
  setTimeout(function () { var c = window.X3CUR; if (c && c.key === "uran" && !c.v2 && c.box && c.box.isConnected && typeof window.chbRR === "function") window.chbRR(); }, 0);
})();
/* chembilim · 3D түсіндірме: «Аммиак синтезі» (V198, нөлден жаңа, X3K + X3PROC)
   Габер–Бош зауыты: табиғи газ → күкірттен тазарту → түтікті риформинг пеші → екінші риформинг (ауа → N₂) → CO конверсиясы →
   CO₂ сіңіру колоннасы → метандау → компрессор → синтез колоннасы (кесінді: 3 катализатор қабаты, аралық жылу алмастырғыштар) →
   салқындату және бөлгіш (−20 °C, сұйық NH₃) → рециркуляция → сұйық аммиак резервуары.
   Дереккөз: Wikipedia «Haber process»; ΔH(NH₃) — түзілу энтальпиясынан (−45,9 кДж/моль × 2). */
(function () {
  var X = window.X3D, H = window.X3H; if (!X || !H || !window.THREE || !window.X3K) return;
  var old = X.haber || {};
  function fr(lead, rows) { return lead + '<span class="x3-fr">' + rows.map(function (r) { return "<i>" + r[0] + "</i><b>" + r[1] + "</b>"; }).join("") + "</span>"; }
  var CX = 6.5, CY0 = .6, CY1 = 8.6;   /* синтез колоннасы */
  var BEDS = [[6.6, 7.9], [4.4, 5.9], [1.6, 3.7]];
  var jr = old.journey ? JSON.parse(JSON.stringify(old.journey)) : null;
  if (jr) jr.path = [[-15, 1.2, 0], [-13, 1.2, 0], [-11, 2, 0], [-8.6, 3.2, 0], [-8.6, 1.6, .4], [-5.6, 2.8, 0], [-3.4, 3.2, 0], [-1.2, 4.6, 0], [1.6, 2.2, 0], [3.6, 2.2, 0], [CX, 8.4, 0], [CX, 7.2, 0], [CX, 6.2, 0], [CX, 5.2, 0], [CX, 4.0, 0], [CX, 2.8, 0], [CX, 1.4, 0], [8.8, 1.4, 0], [10.6, 3.2, 0], [12.4, 2.2, 0], [12.4, 1.2, 0], [14.6, .8, 2]];

  X.haber = {
    q: "Аммиак синтезі", theme: "warm", bg: ["#2a2c30", "#08090b"], fov: 34, exposure: 1.0, dmin: 1.4, dmax: 64,
    mode0: "ext", free: { az: .22, el: .38, d: 40, tg: [-1, 3, 0], bx: [-20, 20], bz: [-10, 10], by: [0, 12] },
    kz: old.kz, micro: old.micro, journey: jr,
    tags: [
      { p: [-15.5, 1.2, 0], t: "Табиғи газ", u: "CH₄ — сутек көзі", c: "#9fb6c8" },
      { p: [-12.5, 2.6, 0], t: "Күкірттен тазарту", u: "ZnO қабаты", c: "#c8d070" },
      { p: [-8.6, 3.6, 0], t: "Бірінші риформинг", u: "CH₄ + H₂O → CO + 3H₂", c: "#ff8a30" },
      { p: [-5.6, 4.2, 0], t: "Екінші риформинг", u: "ауа қосылады → N₂", c: "#ffb060" },
      { p: [-3.4, 3.4, 1.4], t: "CO конверсиясы", u: "CO + H₂O → CO₂ + H₂", c: "#9ad0a0" },
      { p: [-1.2, 6.6, 0], t: "CO₂ сіңіргіш", u: "амин ерітіндісі", c: "#9fc4ff" },
      { p: [1.4, 2.6, 2], t: "Метандау", u: "CO, CO₂ қалдығы → CH₄", c: "#c8c8c8" },
      { p: [3.4, 1.6, -.2], t: "Компрессор", u: "150–250 бар · N₂ : H₂ = 1 : 3", c: "#5ab0ff" },
      { p: [CX, 7.2, 0], t: "Синтез колоннасы", u: "N₂ + 3H₂ ⇌ 2NH₃ · Fe катализатор", c: "#ff7a30" },
      { p: [10.6, 2.6, 0], t: "Салқындатқыш", u: "газ суытылады", c: "#7ee0b8" },
      { p: [12.4, 2.4, 0], t: "Бөлгіш · −20 °C", u: "NH₃ сұйылады", c: "#c890ff" },
      { p: [15.5, 2.8, 2.5], t: "Сұйық аммиак", u: "резервуар", c: "#c890ff" }
    ],
    steps: [
      { t: "Табиғи газ: тазарту", d: fr("Сутектің негізгі көзі — табиғи газ (метан). Алдымен одан күкірт қосылыстары алынады.", [["Неге", "күкірт катализаторларды улайды"], ["Қалай", "гидросульфидтеу, сосын мырыш оксиді (ZnO) қабаты"], ["Әлемде", "аммиактың 72 %-ы табиғи газдан алынады (2012)"]]), cam: [-.4, .25, 14], tg: [-13, 1.8, 0], hl: [[-12.5, 0, 1.8]], fl: ["ng"] },
      { t: "Бірінші риформинг", d: fr("Метан су буымен бірге жүздеген түтікке толы пештен өтеді; түтіктердің ішінде никель катализаторы.", [["Реакция", "CH₄ + H₂O → CO + 3H₂"], ["Жылу", "ΔH = +206 кДж/моль — жылу сіңіреді, пеш жалынмен қыздырады"], ["Катализатор", "NiO–Al₂O₃"]]), cam: [-.15, .2, 11], tg: [-8.6, 2.6, 0], band: [[.6, 4.2, 0xff8a30, -8.6, 0, 2.0]], fl: ["ng", "syn"] },
      { t: "Екінші риформинг: азот кіреді", d: fr("Газға <b>ауа</b> қосылады: оттек қалған метанды жағады, ал азот газда қалады — синтезге керек N₂ осылай келеді.", [["Не болады", "қалған CH₄ жанып, температура көтеріледі"], ["Нәтиже", "N₂ + H₂ + CO + CO₂ қоспасы"], ["Ауа", "N₂ көзі — ауа"]]), cam: [.0, .2, 10], tg: [-5.6, 2.8, 0], hl: [[-5.6, 0, 1.4]], fl: ["air", "syn"] },
      { t: "CO конверсиясы", d: fr("CO су буымен әрекеттесіп, қосымша сутек береді.", [["Реакция", "CO + H₂O → CO₂ + H₂"], ["Пайдасы", "сутек көбейеді, CO азаяды"], ["Қысым", "риформинг, конверсия, CO₂ жою, метандау — ≈25–35 бар"]]), cam: [.1, .2, 10], tg: [-3.4, 2.4, 1], hl: [[-3.4, 1.4, 1.3]], fl: ["syn"] },
      { t: "CO₂ жою және метандау", d: fr("Енді газдағы CO₂ мен CO-ның қалдығы алынады — олар синтез катализаторын улайды.", [["CO₂", "амин (этаноламин) ерітіндісімен сіңіріледі"], ["Метандау", "қалған CO мен CO₂ катализатормен CH₄-ке айналады"], ["Нәтиже", "таза N₂ + 3H₂ қоспасы"]]), cam: [.15, .2, 12], tg: [0, 3.6, .8], hl: [[-1.2, 0, 1.4], [1.4, 2, 1.0]], fl: ["syn", "co2"] },
      { t: "Компрессор", d: fr("Синтез газы өте жоғары қысымға дейін сығылады.", [["Қысым", "көбіне 150–250 бар (әдіске қарай 60–350 бар)"], ["Қатынас", "N₂ : H₂ = 1 : 3"], ["Неге қысым", "реакцияда газ көлемі азаяды (4 → 2), қысым NH₃ шығымын арттырады"]]), cam: [.2, .2, 9], tg: [3.4, 1.4, 0], hl: [[3.4, 0, 1.6]], fl: ["syn", "rec"] },
      { t: "Синтез колоннасы", d: fr("Газ темір катализаторы бар колоннаға кіреді.", [["Реакция", "N₂ + 3H₂ ⇌ 2NH₃, ΔH ≈ −92 кДж (жылу бөлінеді)"], ["Температура", "450–550 °C (катализатор 400 °C-тан жоғары тиімді)"], ["Катализатор", "темір + промоторлар: K₂O, Al₂O₃, CaO, MgO"], ["Ымыра", "суықта тепе-теңдік NH₃ жағына ығысады, бірақ реакция баяу"]]), cam: [.15, .12, 13], tg: [CX, 4.6, 0], band: [[CY0, CY1, 0xff7a30, CX, 0, 1.25]], fl: ["syn", "hot"] },
      { t: "Катализатор қабаттары", d: fr("Колоннаның ішінде үш катализатор қабаты бар, араларында жылу алмастырғыш.", [["Неге бөлек", "реакция жылу шығарады — газды қабаттар арасында суытпаса, тепе-теңдік кері ығысады"], ["Бір өтуде", "газдың ≈15 %-ы ғана NH₃-ке айналады"], ["Шығатын газда", "≈20 % NH₃"]]), cam: [.1, .08, 9], tg: [CX, 4.6, 0], band: [[BEDS[1][0], BEDS[1][1], 0xffb040, CX, 0, 1.1]], fl: ["hot"] },
      { t: "Салқындату: аммиак сұйылады", d: fr("Ыстық газ жылу алмастырғыштарда суытылып, бөлгішке барады.", [["Бөлгіш", "−20 °C-та аммиак сұйыққа айналып, түбіне жиналады"], ["Қысым", "жоғары қысым астында сұйылу оңай"], ["Газда қалады", "N₂, H₂ және 2–5 % NH₃"]]), cam: [.3, .2, 10], tg: [11.4, 2.2, 0], hl: [[12.4, 0, 1.2], [10.6, 0, 1.4]], fl: ["hot", "nh3"] },
      { t: "Рециркуляция", d: fr("Әрекеттеспеген газ қайтадан колоннаға жіберіледі — цикл тұйық.", [["Жалпы конверсия", "рециркуляциямен 97–98 %"], ["Инерт газдар", "аргон жиналмас үшін аз мөлшері шығарылады"], ["Сорғы", "рецикл компрессоры газды қайта айдайды"]]), cam: [.25, .4, 20], tg: [6, 3, 0], fl: ["rec"] },
      { t: "Сұйық аммиак", d: fr("Сұйық NH₃ салқындатылған резервуарға жиналады.", [["Қолданылуы", "азот тыңайтқыштары: аммиак селитрасы, карбамид"], ["Ауқым", "әлемде жылына ≈230 млн т (2018)"], ["Энергия", "әлемдік энергияның 1–2 %-ы, табиғи газдың 3–5 %-ы"]]), cam: [.4, .25, 11], tg: [15.5, 2, 2.5], hl: [[15.5, 2.5, 2.2]], fl: ["nh3"] }
    ],
    labels: [
      { p: [-15.5, 1.2, 0], t: "Табиғи газ", u: "CH₄", o: [-40, -50], s: [0] },
      { p: [-12.5, 2.6, 0], t: "ZnO қабаты", u: "күкіртті ұстайды", o: [40, -50], s: [0] },
      { p: [-8.6, 2.2, .3], t: "Катализатор түтіктері", u: "ішінде никель катализаторы", o: [-80, -30], s: [1] },
      { p: [-8.6, .6, .5], t: "Жанарғылар", u: "жылу береді", o: [70, 40], s: [1] },
      { p: [-5.6, 3.6, 0], t: "Ауа кіреді", u: "N₂ + O₂", o: [60, -40], s: [2] },
      { p: [-3.4, 3.0, 1.4], t: "CO + H₂O → CO₂ + H₂", u: "", o: [60, -30], s: [3] },
      { p: [-1.2, 6.0, 0], t: "CO₂ сіңіргіш", u: "амин ерітіндісі", o: [-70, -30], s: [4] },
      { p: [1.4, 2.4, 2], t: "Метандау", u: "", o: [60, -30], s: [4] },
      { p: [3.4, 1.6, -.2], t: "Компрессор", u: "150–250 бар", o: [-60, -40], s: [5] },
      { p: [CX, CY1 - .2, .2], t: "Кіретін газ", u: "N₂ + 3H₂", o: [-90, -20], s: [6] },
      { p: [CX, 4.8, .4], t: "Fe катализатор", u: "450–550 °C", o: [-90, 10], s: [6] },
      { p: [CX, 4.0, .5], t: "Аралық жылу алмастырғыш", u: "газды суытады", o: [90, 20], s: [7] },
      { p: [CX, 5.2, .5], t: "2-қабат", u: "N₂ + 3H₂ ⇌ 2NH₃", o: [-90, -20], s: [7] },
      { p: [12.4, .8, .4], t: "Сұйық NH₃", u: "−20 °C", o: [60, 30], s: [8] },
      { p: [9.2, 6.2, -2.4], t: "Рецикл газы", u: "N₂ + H₂ → қайта", o: [60, -30], s: [9] },
      { p: [15.5, 2.8, 2.5], t: "Аммиак резервуары", u: "", o: [60, -30], s: [10] }
    ],
    build: function (ctx) {
      var S = X.haber, K = window.X3K(ctx, S, { scol: { ng: 0xb8c8d8, syn: 0x9fd0ff, air: 0xeaf6ff, co2: 0xb0b0b0, hot: 0xff9a50, nh3: 0xd6a0ff, rec: 0x6ab0ff }, shadow: [-22, 22, 14, -12], fogC: 0x101214 });
      var T = K.T, s = K.s, M = K.M, rep2 = K.rep2, rnd = K.rnd, mt = K.m, P0 = K.P0, PL = K.PL;
      var cutObs = [], fullObs = [];
      function vessel(x, y, z, r, h, m, cut, g) { var ob = new T.Mesh(cut ? new T.CylinderGeometry(r, r, h, 40, 1, true, P0, PL) : new T.CylinderGeometry(r, r, h, 40), m); ob.position.set(x, y + h / 2, z); (g || s).add(ob); [y, y + h].forEach(function (yy, i) { var d = new T.Mesh(cut ? new T.SphereGeometry(r, 32, 10, P0, PL, i ? 0 : Math.PI / 2, Math.PI / 2) : new T.SphereGeometry(r, 32, 10, 0, Math.PI * 2, i ? 0 : Math.PI / 2, Math.PI / 2), m); d.position.set(x, yy, z); d.scale.y = .55; (g || s).add(d); }); return ob; }
      function skirt(x, z, r, h) { K.cyl(r, r * 1.05, h, mt.dark, x, h / 2, z, 32); }
      function platform(x, z, r, y) { var p = new T.Mesh(new T.RingGeometry(r + .02, r + .6, 40), mt.grate); p.rotation.x = -Math.PI / 2; p.position.set(x, y, z); s.add(p); var rl = new T.Mesh(new T.TorusGeometry(r + .58, .02, 6, 40), mt.yel); rl.rotation.x = Math.PI / 2; rl.position.set(x, y + .5, z); s.add(rl); for (var i = 0; i < 10; i++) { var a = i / 10 * Math.PI * 2; K.cyl(.015, .015, .5, mt.yel, x + (r + .58) * Math.cos(a), y + .25, z + (r + .58) * Math.sin(a), 6); } }
      var vesM = M({ color: 0xd0d4d8, map: rep2(H.texBrushed("hv", "#cfd3d7", "rgba(255,255,255,.25)"), 4, 3), metalness: .7, roughness: .35 });
      var hotTube = M({ color: 0xa0401a, emissive: 0xff4a10, emissiveIntensity: 1.1, metalness: .6, roughness: .4 });

      /* ===== 1. Газ кірісі және күкірттен тазарту ===== */
      K.pipe([[-18, 1.2, 0], [-14, 1.2, 0], [-13.4, 1.2, 0]], .18, mt.steel, "ng");
      [-13, -12].forEach(function (x, i) { skirt(x, 0, .5, .4); var v = vessel(x, .4, 0, .5, 3.0, vesM); K.info(v, "Күкірттен тазарту", "Мырыш оксиді (ZnO) қабаты газдағы күкірт қосылыстарын ұстап қалады."); });
      K.pipe([[-12, 3.6, 0], [-12, 4.2, 0], [-10.6, 4.2, 0], [-10.6, 3.8, 0]], .14, mt.steel, "ng");

      /* ===== 2. Бірінші риформинг: түтікті пеш (алдыңғы қабырғасы кесінді) ===== */
      var rf = K.grp(-8.6, 0, 0); var rfM = M({ color: 0x9a9fa5, map: rep2(H.texSteel(), 2, 2), metalness: .5, roughness: .55 });
      K.box(3.6, .3, 2.6, mt.conc, 0, .15, 0, rf); K.box(3.6, 3.6, .12, rfM, 0, 2.1, -1.25, rf); [-1.75, 1.75].forEach(function (x) { K.box(.12, 3.6, 2.6, rfM, x, 2.1, 0, rf); }); K.box(3.6, .14, 2.6, rfM, 0, 3.95, 0, rf);
      var fw = K.box(3.6, 3.6, .12, rfM, 0, 2.1, 1.25, rf); fullObs.push(fw);
      var lin = K.box(3.3, 3.4, .1, M({ color: 0xffffff, map: rep2(H.texBrick(), 3, 3), roughness: .9 }), 0, 2.1, -1.15, rf); lin.userData.thin = 1;
      var tubes = []; for (var tr = 0; tr < 2; tr++) for (var tc = 0; tc < 9; tc++) { var tb = K.cyl(.06, .06, 3.4, hotTube, -1.4 + tc * .35, 2.1, -.35 + tr * .7, 10, rf); tubes.push(tb); }
      K.info(tubes[0], "Риформинг түтіктері", "Ішінде никель катализаторы бар қыздырылған түтіктер. Метан мен су буы осында сутекке айналады: CH₄ + H₂O → CO + 3H₂.");
      tubes.forEach(function (t) { K.info(t, "Риформинг түтіктері", "Ішінде никель катализаторы бар қыздырылған түтіктер: CH₄ + H₂O → CO + 3H₂ (ΔH = +206 кДж/моль)."); });
      var flames = []; var fmat = new T.MeshBasicMaterial({ color: 0x6aa8ff, transparent: true, opacity: .75, blending: T.AdditiveBlending, depthWrite: false });
      for (var fb = 0; fb < 8; fb++) { var f = new T.Mesh(new T.ConeGeometry(.08, .6, 10, 1, true), fmat.clone()); f.position.set(-1.4 + fb * .4, .6, 0); f.userData.keep = 1; rf.add(f); flames.push(f); }
      K.vis(flames, "real ext");
      K.frame(function (dt, t) { flames.forEach(function (f, i) { var q = .85 + .25 * Math.sin(t * 13 + i * 2); f.scale.set(1, q, 1); f.position.y = .55 + .25 * q; }); });
      var rfL = new T.PointLight(0xff7030, 3, 5, 1); rfL.position.set(0, 2, .3); rf.add(rfL);
      K.cyl(.35, .4, 4.5, M({ color: 0x8b8580, roughness: .9 }), 1.2, 6.2, -.8, 20, rf); K.smoke(-7.4, 8.6, -.8, { n: 24, op: .45, h: 5.5, size: 1.1, col: 0xc4c4c4 });
      K.info(K.shadow(rf), "Бірінші риформинг пеші", "Ұзын пеште жүздеген катализатор түтігі тұрады, сыртынан газ жанарғылары қыздырады.");
      K.pipe([[-8.6, 4.0, 0], [-8.6, 4.6, 0], [-5.6, 4.6, 0], [-5.6, 4.1, 0]], .16, mt.steel, "syn");

      /* ===== 3. Екінші риформинг (ауа кіреді) ===== */
      skirt(-5.6, 0, .6, .5); var sr = vessel(-5.6, .5, 0, .6, 3.4, M({ color: 0x9aa0a6, metalness: .6, roughness: .45 }));
      K.info(sr, "Екінші риформинг", "Ішкі жағы отқа төзімді. Ауа қосылып, қалған метан жанады; ауадағы азот синтезге керек N₂ береді.");
      K.pipe([[-5.6, 3.9, 2.8], [-5.6, 3.9, .7]], .1, M({ color: 0xc8d8e8 }), "air");
      var airC = K.grp(-5.6, 0, 3.4); K.box(1.0, 1.0, 1.0, M({ color: 0x3f6fa8, metalness: .4 }), 0, .5, 0, airC); K.pipe([[-5.6, 1.0, 3.4], [-5.6, 3.9, 3.4], [-5.6, 3.9, 2.8]], .1, M({ color: 0xc8d8e8 }), "air"); K.info(airC, "Ауа компрессоры", "Екінші риформингке ауа айдайды.");
      K.pipe([[-5.6, .5, .6], [-5.6, .3, 1.4], [-3.4, .3, 1.4]], .14, mt.steel, "syn");

      /* ===== 4. CO конверсиясы ===== */
      [[-3.8, 1.4], [-3.0, 1.4]].forEach(function (q, i) { skirt(q[0], q[1], .4, .4); var v = vessel(q[0], .4, q[1], .4, 2.2, vesM); K.info(v, i ? "Төмен температуралы конверсия" : "Жоғары температуралы конверсия", "CO + H₂O → CO₂ + H₂: CO азайып, сутек көбейеді."); });
      K.pipe([[-3.0, 2.8, 1.4], [-2.2, 2.8, .4], [-1.2, 1.2, 0]], .12, mt.steel, "syn");
      /* ===== 5. CO₂ сіңіргіш, регенератор, метандау ===== */
      skirt(-1.2, 0, .55, .6); var ab = vessel(-1.2, .6, 0, .55, 6.4, vesM); platform(-1.2, 0, .55, 3.6); platform(-1.2, 0, .55, 6.2);
      K.info(ab, "CO₂ сіңіргіш колонна", "Газ жоғары көтеріледі, амин ерітіндісі төмен ағады — CO₂ сіңіріледі.");
      skirt(-1.2, -2.6, .45, .5); var rg = vessel(-1.2, .5, -2.6, .45, 5.0, vesM); K.info(rg, "Регенератор", "Аминнен CO₂ қыздырып бөлінеді; амин қайта сіңіргішке оралады.");
      K.pipe([[-1.2, 7.2, -.1], [-1.2, 7.8, -1.3], [-1.2, 6.0, -2.5]], .07, M({ color: 0x9fc4ff }), "co2", null, .6);
      K.pipe([[-1.2, 6.0, -2.6], [-1.2, 7.2, -2.6], [-1.2, 8.4, -2.6]], .1, mt.steel, "co2", null, .8);
      skirt(1.4, 2, .4, .4); var mth = vessel(1.4, .4, 2, .4, 1.8, vesM); K.info(mth, "Метандау", "Қалған CO мен CO₂ катализатор бетінде сутекпен әрекеттесіп, зиянсыз CH₄-ке айналады.");
      K.pipe([[-1.2, 7.4, 0], [-.2, 7.4, 0], [1.4, 3.2, 1.6], [1.4, 2.8, 2]], .1, mt.steel, "syn"); K.pipe([[1.4, .4, 2.4], [2.6, .6, 1.4], [2.8, 1.3, .2]], .1, mt.steel, "syn");

      /* ===== 6. Компрессор (турбинамен) ===== */
      var cp = K.grp(3.4, 0, -.2); K.box(3.2, .5, 1.6, mt.conc, 0, .25, 0, cp);
      var cas = K.cyl(.55, .55, 1.6, M({ color: 0x5b7a99, metalness: .5, roughness: .45 }), 0, 1.15, 0, 32, cp); cas.rotation.z = Math.PI / 2;
      var tur = K.cyl(.45, .6, 1.0, M({ color: 0x7a8a9a, metalness: .6, roughness: .4 }), -1.3, 1.15, 0, 32, cp); tur.rotation.z = Math.PI / 2;
      var shaft = K.grp(.9, 1.15, 0, cp); var sh = K.cyl(.08, .08, .5, mt.steel, 0, 0, 0, 12, shaft); sh.rotation.z = Math.PI / 2; K.box(.06, .3, .06, mt.yel, 0, 0, .09, shaft); K.spin(shaft, "x", 20);
      K.info(K.shadow(cp), "Синтез газы компрессоры", "Бу турбинасы айналдыратын көпсатылы компрессор. Газды 150–250 барға дейін сығады.");
      K.pipe([[4.2, 1.15, 0], [4.8, 1.15, 0], [4.8, 9.4, 0], [CX, 9.4, 0], [CX, CY1 + .55, 0]], .14, mt.steel, "syn");

      /* ===== 7. Синтез колоннасы (кесінді: 3 катализатор қабаты) ===== */
      var sc = K.grp(0, 0, 0); var thick = M({ color: 0x8a9096, map: rep2(H.texSteel(), 2, 6), metalness: .7, roughness: .4 });
      K.cyl(1.25, 1.35, CY0, mt.dark, CX, CY0 / 2, 0, 40, sc);
      var shellC = new T.Mesh(new T.CylinderGeometry(1.1, 1.1, CY1 - CY0, 48, 1, true, P0, PL), thick); shellC.position.set(CX, (CY0 + CY1) / 2, 0); sc.add(shellC);
      var shellF = K.cyl(1.1, 1.1, CY1 - CY0, thick, CX, (CY0 + CY1) / 2, 0, 48, sc); fullObs.push(shellF); cutObs.push(shellC);
      var hdC = new T.Mesh(new T.SphereGeometry(1.1, 40, 12, 0, Math.PI * 2, 0, Math.PI / 2), thick); hdC.scale.y = .5; hdC.position.set(CX, CY1, 0); sc.add(hdC);
      for (var bj = 0; bj < 8; bj++) { var bnd = new T.Mesh(new T.TorusGeometry(1.12, .03, 6, 48, PL), mt.steel); bnd.rotation.x = Math.PI / 2; bnd.rotation.z = -P0 - PL + Math.PI / 2; bnd.position.set(CX, CY0 + .5 + bj * 1.0, 0); sc.add(bnd); cutObs.push(bnd); var bf2 = new T.Mesh(new T.TorusGeometry(1.12, .03, 6, 48), mt.steel); bf2.rotation.x = Math.PI / 2; bf2.position.set(CX, CY0 + .5 + bj * 1.0, 0); sc.add(bf2); fullObs.push(bf2); }
      var catM = M({ color: 0x8a7a68, roughness: .85, map: rep2(H.texConcrete(), 3, 2) });
      var beds = BEDS.map(function (b, i) {
        var ob = new T.Mesh(new T.CylinderGeometry(.92, .92, b[1] - b[0], 40, 1, false, P0, PL), catM); ob.position.set(CX, (b[0] + b[1]) / 2, 0); sc.add(ob);
        var ctr = new T.Mesh(new T.CylinderGeometry(.22, .22, b[1] - b[0] + .1, 20, 1, true), mt.steel); ctr.position.set(CX, (b[0] + b[1]) / 2, 0); sc.add(ctr); ctr.userData.thin = 1;
        K.info(ob, (i + 1) + "-катализатор қабаты", "Темір катализаторы түйіршіктері (K₂O, Al₂O₃, CaO промоторларымен). Газ қабаттан радиал бағытта өтеді: N₂ + 3H₂ ⇌ 2NH₃.");
        cutObs.push(ob, ctr); return ob;
      });
      [[5.9, 6.6], [3.7, 4.4]].forEach(function (q) { var hx = K.grp(CX, (q[0] + q[1]) / 2, 0, sc); for (var c = 0; c < 6; c++) { var tb2 = K.cyl(.025, .025, q[1] - q[0] - .05, M({ color: 0xc8a070, metalness: .8, roughness: .3 }), .35 * Math.cos(c), 0, .35 * Math.sin(c), 8, hx); } K.info(hx, "Аралық жылу алмастырғыш", "Қабаттан шыққан ыстық газды суытады — жылу бөлінетін реакцияның тепе-теңдігі NH₃ жағында сақталады."); cutObs.push(hx); });
      var scL = new T.PointLight(0xffa060, 3.0, 7, 1); scL.position.set(CX, 5, 1.2); s.add(scL); cutObs.push(scL);
      platform(CX, 0, 1.1, 3.0); platform(CX, 0, 1.1, 6.2);
      K.info(shellF, "Синтез колоннасы", "Қабырғасы өте қалың (жоғары қысым!) болат цилиндр. Ішінде темір катализаторының үш қабаты бар.");
      K.shadow(sc);
      /* колонна ішіндегі газ ағыны: жоғарыдан төмен, қабаттардан өтеді; түсі NH₃ көбейген сайын өзгереді */
      var GN = 160, gas = H.pts(GN, .08, ctx.glow, true); gas.userData.keep = 1; s.add(gas); var GD = []; for (var gi = 0; gi < GN; gi++) GD.push({ k: rnd(gi * 1.3), a: P0 + rnd(gi + 4) * PL, r: .25 + rnd(gi + 9) * .6 });
      var gc = gas.geometry.attributes.color.array, cA = new T.Color(), cS = new T.Color(0x9fd0ff), cN = new T.Color(0xd6a0ff);
      K.vis([gas], "real xray bp");
      K.frame(function (dt) { if (!gas.visible) return; var p = gas.geometry.attributes.position.array; for (var i = 0; i < GN; i++) { var d = GD[i]; d.k += dt * .07; if (d.k > 1) d.k -= 1; var y = CY1 - .2 - d.k * (CY1 - CY0 - .6); p[i * 3] = CX + d.r * Math.sin(d.a); p[i * 3 + 1] = y; p[i * 3 + 2] = d.r * Math.cos(d.a); cA.copy(cS).lerp(cN, d.k * .9); gc[i * 3] = cA.r; gc[i * 3 + 1] = cA.g; gc[i * 3 + 2] = cA.b; } gas.geometry.attributes.position.needsUpdate = true; gas.geometry.attributes.color.needsUpdate = true; });

      /* ===== 8. Салқындатқыш, бөлгіш ===== */
      K.pipe([[CX, CY0 + .2, 1.0], [CX, .4, 1.6], [9.0, .4, 1.6], [9.6, 2.4, 0]], .14, M({ color: 0x9a7a6a, metalness: .5 }), "hot");
      var cool = K.grp(10.6, 0, 0); var ch = K.cyl(.55, .55, 2.6, M({ color: 0x5b8a7a, metalness: .5, roughness: .45 }), 0, 2.2, 0, 32, cool); ch.rotation.z = Math.PI / 2; [-1, 1].forEach(function (x) { K.box(.2, 1.9, .9, mt.conc, x * .9, .95, 0, cool); });
      K.info(K.shadow(cool), "Салқындатқыш", "Ыстық газ сумен, кейін салқындатқыш агентпен суытылады.");
      K.pipe([[11.9, 2.2, 0], [12.4, 2.2, 0], [12.4, 1.9, 0]], .12, mt.steel, "hot");
      var sepG = K.grp(0, 0, 0); var sep = vessel(12.4, .2, 0, .55, 1.6, vesM, true, sepG); var sepF = vessel(12.4, .2, 0, .55, 1.6, vesM, false, sepG);
      var liq = new T.Mesh(new T.CylinderGeometry(.5, .5, .55, 32, 1, false, P0, PL), M({ color: 0xc8a8ff, transparent: true, opacity: .75, roughness: .1, emissive: 0x3a1a6a, emissiveIntensity: .4 })); liq.position.set(12.4, .5, 0); s.add(liq); liq.userData.thin = 1;
      K.info(liq, "Сұйық аммиак", "−20 °C-та сұйылған NH₃ бөлгіштің түбіне жиналады.");
      cutObs.push(sep, liq); fullObs.push(sepF);
      K.pipe([[12.4, .2, .5], [12.4, .2, 2.5], [14.6, .4, 2.5]], .08, M({ color: 0xa080c8 }), "nh3", null, .6);
      /* рециркуляция */
      K.pipe([[12.4, 2.0, -.2], [12.4, 6.2, -2.4], [4.8, 6.2, -2.4], [2.4, 1.15, -.7]], .12, mt.steel, "rec");
      /* ===== 9. Аммиак резервуары ===== */
      var st = K.grp(15.5, 0, 2.5); K.cyl(1.6, 1.6, 2.6, mt.white, 0, 1.4, 0, 40, st); var dm = new T.Mesh(new T.SphereGeometry(1.6, 40, 10, 0, Math.PI * 2, 0, Math.PI / 2), mt.white); dm.scale.y = .35; dm.position.y = 2.7; st.add(dm); K.box(4, .2, 4, mt.conc, 0, .1, 0, st);
      K.info(K.shadow(st), "Аммиак резервуары", "Сұйық аммиак салқындатылған қос қабырғалы резервуарда сақталады.");
      /* Эстакада және жұмысшылар */
      for (var rx = -14; rx <= 14; rx += 3.5) { K.box(.15, 4.2, .15, mt.blue, rx, 2.1, -4.2); K.box(.15, .15, 1.2, mt.blue, rx, 4.2, -4.2); }
      K.box(28.5, .12, .12, mt.blue, 0, 4.2, -4.6); K.box(28.5, .12, .12, mt.blue, 0, 4.2, -3.8);
      K.worker(function (t) { var a = t * .2; return [CX + 1.45 * Math.cos(a), 3.0, 1.45 * Math.sin(a)]; }, 0xe86a1c, { title: "Оператор", text: "Синтез колоннасының температурасы мен қысымын тексереді." });
      K.worker(function (t) { var u = .5 + .5 * Math.sin(t * .18); return [-12 + u * 20, 0, 3.6]; }, 0x2f6db5);
      K.worker(function (t) { return [3.4, 0, 1.4 + .3 * Math.sin(t * .4), Math.PI, 1]; }, 0xe86a1c, { title: "Машинист", text: "Компрессор мен турбинаның жұмысын бақылайды." });
      /* Рентген: колоннадағы температура */
      var ht = K.heatTex([[0, "#ffd60a"], [.35, "#ff3b30"], [.5, "#ffb020"], [.7, "#ff3b30"], [1, "#ff7a30"]]);
      var hb = new T.Mesh(new T.CylinderGeometry(1.0, 1.0, CY1 - CY0 - .4, 32, 1, true), new T.MeshBasicMaterial({ map: ht, transparent: true, opacity: .35, side: T.DoubleSide, depthWrite: false })); hb.position.set(CX, (CY0 + CY1) / 2, 0); hb.userData.keep = 1; s.add(hb); K.vis([hb], "xray");
      K.xtag("450–550 °C", [CX + 2.2, 5.2, .4], "#ffb070"); K.xtag("−20 °C", [12.4 + 1.6, 1.2, .4], "#9fc4ff");
      K.cutPair(cutObs, fullObs);
      return K.done();
    }
  };
  try { (window.X3LIST || []).forEach(function (l) { if (l[0] === "haber") { l[1] = "Аммиак синтезі"; l[2] = "Габер–Бош: N₂ + 3H₂ ⇌ 2NH₃"; } }); } catch (e) {}
  X.haber.v2 = 1;
  /* «Негізгі ақпарат»: сайттың алдыңғы нұсқасындағы (V188) мәтін мен жазулар, жаңа модельде */
  if (window.X3INNER) window.X3INNER("haber", {"q": "Аммиак ауадағы азоттан қалай алынады?", "steps": [{"t": "Шикізат: N₂ және H₂", "d": "Азот ауадан алынады. Сутек табиғи газдан алынады (бу риформингі): <b>CH₄ + H₂O → CO + 3H₂</b>. Газдар 1 : 3 көлемдік қатынаста араластырылады.", "cam": [-0.1, 0.3, 20], "tg": [-6, 2.5, 0]}, {"t": "Компрессор: жоғары қысым", "d": "Қоспа 150–300 атм-ға дейін сығылады. Реакцияда 4 моль газдан 2 моль газ түзіледі: <b>N₂ + 3H₂ ⇌ 2NH₃</b>. Сондықтан қысым артқанда тепе-теңдік <b>аммиак жағына</b> ығысады (Ле Шателье принципі).", "ref": 5}, {"t": "Реактор: катализатор", "d": "Реакция экзотермиялық (ΔH = −92 кДж/моль): төмен температура шығымға жақсы, бірақ реакция тым баяу жүреді. Сондықтан <b>400–450 °C</b> ымыралы температура мен <b>темір катализатор</b> қолданылады.", "ref": 6}, {"t": "Конденсатор: сұйық аммиак", "d": "Газ суытылғанда NH₃ сұйылады (қайнау температурасы −33 °C), ал N₂ мен H₂ газ күйінде қалады. Осылай аммиак бөлініп алынады.", "ref": 8}, {"t": "Қайта айналым", "d": "Бір өтуде қоспаның тек ~15 %-ы ғана аммиакқа айналады. Реакцияға түспеген N₂ мен H₂ қайтадан реакторға жіберіледі, сондықтан жалпы шығым 95 %-дан асады.", "ref": 9}], "labels": [{"p": [-8.6, 3.6, 0], "t": "N₂ + 3H₂", "u": "ауа + табиғи газ", "o": [-60, -30], "s": [0]}, {"p": [3.4, 1.6, -0.2], "t": "Компрессор", "u": "150–300 атм", "o": [-70, -30], "s": [1]}, {"p": [6.5, 7.2, 0], "t": "Реактор", "u": "400–450 °C", "o": [70, -30], "s": [2]}, {"p": [6.5, 4.8, 0.4], "t": "Темір катализатор", "u": "Fe (+ K₂O, Al₂O₃)", "o": [80, 10], "s": [2]}, {"p": [10.6, 2.6, 0], "t": "Конденсатор", "u": "суыту", "o": [70, -30], "s": [3]}, {"p": [12.4, 0.8, 0.4], "t": "Сұйық NH₃", "u": "−33 °C-та қайнайды", "o": [70, 20], "s": [3, 4]}, {"p": [9.2, 6.2, -2.4], "t": "Қайта айналым", "u": "N₂ + H₂ қайтадан", "o": [60, -20], "s": [4]}]});
  setTimeout(function () { var c = window.X3CUR; if (c && c.key === "haber" && !c.v2 && c.box && c.box.isConnected && typeof window.chbRR === "function") window.chbRR(); }, 0);
})();
/* chembilim · 3D түсіндірме: «Күкірт қышқылы» (V199, нөлден жаңа, X3K + X3PROC)
   Түйіспелі әдіс (қос түйісу — қос сіңіру): күкірт қоймасы → балқытқыш → ауа үрлеуіш → кептіру мұнарасы → күкірт пеші (жалын) →
   қазандық-утилизатор → түйіспелі аппарат (кесінді: 4 катализатор қабаты V₂O₅) + жылу алмастырғыштар →
   аралық сіңіргіш → соңғы сіңіргіш (кесінді: саптама) → мұржа; қышқыл айналым ыдыстары, сорғылар, өнім резервуарлары.
   Дереккөз: Wikipedia «Contact process». */
(function () {
  var X = window.X3D, H = window.X3H; if (!X || !H || !window.THREE || !window.X3K) return;
  var old = X.sulf || {};
  function fr(lead, rows) { return lead + '<span class="x3-fr">' + rows.map(function (r) { return "<i>" + r[0] + "</i><b>" + r[1] + "</b>"; }).join("") + "</span>"; }
  var CVX = 1.5, CV0 = .8, CV1 = 9.0, BEDS = [[7.4, 8.2], [5.5, 6.3], [3.6, 4.4], [1.7, 2.5]];
  var jr = old.journey ? JSON.parse(JSON.stringify(old.journey)) : null;
  if (jr) jr.path = [[-15, 1.0, 2], [-13.6, 1.2, 0], [-11.4, 1.4, 0], [-9.2, 1.4, 0], [-7.2, 1.4, 0], [-5.4, 2.6, 0], [-3.4, 9.6, 0], [CVX, 9.6, 0], [CVX, 7.8, 0], [CVX, 5.9, 0], [CVX, 4.0, 0], [CVX, 3.0, 1.4], [5.2, 3.0, 0], [5.2, 6.0, 0], [5.2, 8.6, 0], [7.4, 9.6, 0], [CVX, 2.1, 0], [CVX, 1.0, 0], [8.6, 1.0, 0], [8.6, 4, 0], [8.6, 6.4, 0], [10.4, 1.2, 2.6]];

  X.sulf = {
    q: "Күкірт қышқылы", theme: "warm", bg: ["#2b2c26", "#090a08"], fov: 34, exposure: 1.0, dmin: 1.4, dmax: 64,
    mode0: "ext", free: { az: .2, el: .38, d: 40, tg: [-2, 3, 0], bx: [-20, 18], bz: [-10, 10], by: [0, 12] },
    kz: old.kz, micro: old.micro, journey: jr,
    tags: [
      { p: [-15.5, 1.0, 2.2], t: "Күкірт", u: "S · сары кесек, 115 °C-та балқиды", c: "#f2d43a" },
      { p: [-13.6, 1.6, 0], t: "Балқытқыш", u: "сұйық күкірт пешке айдалады", c: "#f2b43a" },
      { p: [-9.2, 4.6, -3], t: "Кептіру мұнарасы", u: "ауа конц. H₂SO₄-пен кептіріледі", c: "#9fc4ff" },
      { p: [-9.2, 1.6, 0], t: "Күкірт пеші", u: "S + O₂ → SO₂", c: "#ff7a30" },
      { p: [-5.4, 2.0, 0], t: "Қазандық-утилизатор", u: "жылу → су буы", c: "#c8c8c8" },
      { p: [CVX, 8.0, 0], t: "Түйіспелі аппарат", u: "2SO₂ + O₂ ⇌ 2SO₃ · V₂O₅", c: "#e0a040" },
      { p: [5.2, 6.2, 0], t: "Аралық сіңіргіш", u: "SO₃ ұсталады → соңғы қабатқа", c: "#7ee0b8" },
      { p: [8.6, 5.0, 0], t: "Соңғы сіңіргіш", u: "SO₃ + H₂SO₄ → H₂S₂O₇", c: "#7ee0b8" },
      { p: [8.6, 12.0, -2.4], t: "Мұржа", u: "тазартылған газ", c: "#c8c8c8" },
      { p: [11.6, 2.4, 3], t: "Өнім", u: "күкірт қышқылы H₂SO₄", c: "#f2e8a0" }
    ],
    steps: [
      { t: "Шикізат: күкірт", d: fr("Түйіспелі әдістің шикізаты — элементті күкірт (не металл балқыту газдарындағы SO₂).", [["Күкірт", "сары кристалл зат, 115 °C-та балқиды"], ["Балқытқыш", "бумен қыздырылып, сұйық күкірт сорғымен пешке беріледі"], ["Тізбек", "S → SO₂ → SO₃ → H₂SO₄"]]), cam: [-.45, .25, 12], tg: [-14, 1.2, 1], hl: [[-15.5, 2.2, 1.8], [-13.6, 0, 1.2]], fl: ["s"] },
      { t: "Ауаны кептіру", d: fr("Жағуға керек ауа алдымен кептіріледі.", [["Қалай", "ауа мұнарада концентрлі H₂SO₄ ағынына қарсы өтеді — ылғал сіңеді"], ["Неге", "ылғал болса SO₃ қышқыл тұманын түзеді, жабдық тот басады"], ["Тазарту", "металл газдары қолданылса — шаң, жуу, кептіру, мышьякты жою"]]), cam: [-.3, .2, 12], tg: [-9.2, 3.4, -2.5], hl: [[-9.2, -3, 1.4]], fl: ["air"] },
      { t: "Күкірт пеші", d: fr("Сұйық күкірт ыстық пешке шашыратылып, кепкен ауада жанады.", [["Реакция", "S + O₂ → SO₂"], ["Жылу", "көп жылу бөлінеді — пеш іші отқа төзімді кірпішпен қапталған"], ["Шығатын газ", "SO₂ + қалған O₂ + N₂"]]), cam: [-.1, .18, 10], tg: [-9.2, 1.5, 0], band: [[.6, 2.4, 0xff7a30, -9.2, 0, 1.2]], fl: ["so2"] },
      { t: "Жылуды пайдалану", d: fr("Ыстық газ қазандық-утилизатордан өтіп суиды, ал оның жылуы су буын береді.", [["Бу", "турбинаға не зауыттың өз қажетіне"], ["Газ", "катализатор қабатына керек температураға дейін суиды"], ["Пайдасы", "зауыт энергияны өзі өндіреді"]]), cam: [.0, .2, 10], tg: [-5.4, 2.0, 0], hl: [[-5.4, 0, 1.6]], fl: ["so2"] },
      { t: "Түйіспелі аппарат", d: fr("Газ катализатор қабаттарынан өтіп, SO₂ SO₃-ке тотығады.", [["Реакция", "2SO₂ + O₂ ⇌ 2SO₃, ΔH = −197 кДж"], ["Катализатор", "V₂O₅ + сілтілі металл сульфаттары (промоторлар)"], ["Температура", "420–620 °C, көбіне ≈450 °C"], ["Қысым", "атмосфералыққа жақын (1–2 атм)"]]), cam: [.15, .12, 13], tg: [CVX, 5, 0], band: [[CV0, CV1, 0xe0a040, CVX, 0, 1.7]], fl: ["so2", "so3"] },
      { t: "Қабаттар және салқындату", d: fr("Аппараттың ішінде бірнеше катализатор қабаты бар (модельде 4).", [["Неге қабат-қабат", "реакция жылу бөледі — қабаттар арасында газ суытылмаса, тепе-теңдік SO₂ жағына ығысады"], ["Жылу алмастырғыштар", "шыққан ыстық газ кіретін газды қыздырады"], ["Төмен t°-та", "катализатор жұмысын тоқтатады, жоғарыда ыдырайды"]]), cam: [.08, .08, 9], tg: [CVX, 5.9, 0], band: [[BEDS[1][0], BEDS[1][1], 0xffb040, CVX, 0, 1.5]], fl: ["so3"] },
      { t: "Аралық сіңіру (қос түйісу)", d: fr("Үш қабаттан кейін газ аралық сіңіргішке барады: түзілген SO₃ ұсталады, ал қалған SO₂ соңғы қабатқа қайтады.", [["Пайдасы", "SO₃ алынғанда тепе-теңдік оңға ығысады"], ["Нәтиже", "SO₂ → SO₃ айналуы 99,8 %-ға дейін"], ["Экология", "мұржадан SO₂ өте аз шығады"]]), cam: [.3, .2, 14], tg: [3.6, 4.5, 0], hl: [[5.2, 0, 1.4]], fl: ["so3", "ret"] },
      { t: "Сіңіру: олеум және қышқыл", d: fr("SO₃ суға емес, концентрлі күкірт қышқылына сіңіріледі.", [["1-реакция", "H₂SO₄ + SO₃ → H₂S₂O₇ (олеум)"], ["2-реакция", "H₂S₂O₇ + H₂O → 2H₂SO₄"], ["Неге суға емес", "SO₃ сумен қатты қызып, сұйық емес — қышқыл тұманын түзеді"], ["Мұнарада", "керамикалық саптама — қышқыл төмен, газ жоғары"]]), cam: [.25, .12, 10], tg: [8.6, 4.5, 0], band: [[1.2, 7.4, 0x7ee0b8, 8.6, 0, 1.2]], fl: ["so3", "acid"] },
      { t: "Өнім: күкірт қышқылы", d: fr("Дайын қышқыл резервуарларға жиналады.", [["Мұржадан", "тазартылған газ (негізінен N₂, O₂)"], ["Қолданылуы", "тыңайтқыштар, уранды шаймалау, металлургия, аккумуляторлар"], ["Қазақстанда", "ең ірі тұтынушысы — уранды жерасты шаймалау"]]), cam: [.35, .22, 13], tg: [11, 2, 2], hl: [[11.6, 3, 2.0]], fl: ["acid"] }
    ],
    labels: [
      { p: [-15.5, 1.0, 2.2], t: "Күкірт қоймасы", u: "S", o: [-40, -40], s: [0] },
      { p: [-13.6, 1.6, 0], t: "Балқытқыш", u: "≈115 °C-тан жоғары", o: [50, -40], s: [0] },
      { p: [-9.2, 4.6, -3], t: "Кептіру мұнарасы", u: "конц. H₂SO₄", o: [-60, -30], s: [1] },
      { p: [-11.6, 1.0, -3], t: "Ауа үрлеуіш", u: "", o: [-40, 40], s: [1] },
      { p: [-9.6, 1.4, .4], t: "Жалын", u: "S + O₂ → SO₂", o: [-80, -30], s: [2] },
      { p: [-8.0, 1.4, .3], t: "Шашыратқыш", u: "сұйық күкірт", o: [70, 30], s: [2] },
      { p: [-5.4, 2.6, 0], t: "Бу барабаны", u: "", o: [-60, -40], s: [3] },
      { p: [CVX, 8.6, .3], t: "1-қабат", u: "V₂O₅", o: [-90, -10], s: [4] },
      { p: [CVX, 6.0, .3], t: "2-қабат", u: "газ суытылып кіреді", o: [-90, -10], s: [5] },
      { p: [CVX + 1.9, 6.6, 0], t: "Жылу алмастырғыш", u: "", o: [70, -20], s: [5] },
      { p: [5.2, 6.2, 0], t: "Аралық сіңіргіш", u: "SO₃ ұсталады", o: [60, -30], s: [6] },
      { p: [CVX, 2.1, .3], t: "4-қабат", u: "қалған SO₂ → SO₃", o: [-90, 10], s: [6] },
      { p: [8.6, 4.0, .3], t: "Саптама", u: "керамика", o: [70, 20], s: [7] },
      { p: [8.6, 7.0, .3], t: "Қышқыл шашыратқыш", u: "H₂SO₄ ↓", o: [-80, -20], s: [7] },
      { p: [11.6, 2.4, 3], t: "Қышқыл резервуарлары", u: "H₂SO₄", o: [60, -30], s: [8] }
    ],
    build: function (ctx) {
      var S = X.sulf, K = window.X3K(ctx, S, { scol: { s: 0xf2d43a, air: 0xeaf6ff, so2: 0xffd080, so3: 0xf0f0a0, ret: 0xc8e070, acid: 0xb8f0d0 }, shadow: [-22, 20, 14, -12] });
      var T = K.T, s = K.s, M = K.M, rep2 = K.rep2, rnd = K.rnd, mt = K.m, P0 = K.P0, PL = K.PL;
      var cutObs = [], fullObs = [];
      var vesM = M({ color: 0xc9cdd1, map: rep2(H.texBrushed("sv", "#c9cdd1", "rgba(255,255,255,.25)"), 4, 3), metalness: .6, roughness: .4 });
      var brickT = M({ color: 0xb8a890, map: rep2(H.texBrick(), 3, 6), roughness: .9 });
      function tower(x, z, r, h, m, cut, fill) {
        var g = K.grp(x, 0, z);
        var full = K.cyl(r, r, h, m, 0, h / 2, 0, 40, g); fullObs.push(full);
        var c = new T.Mesh(new T.CylinderGeometry(r, r, h, 40, 1, true, P0, PL), m); c.position.y = h / 2; g.add(c); cutObs.push(c);
        var dm = new T.Mesh(new T.SphereGeometry(r, 32, 10, 0, Math.PI * 2, 0, Math.PI / 2), m); dm.scale.y = .45; dm.position.y = h; g.add(dm);
        if (fill) fill(g); return g;
      }
      /* ===== 1. Күкірт: қойма, балқытқыш ===== */
      var pile = new T.Mesh(new T.ConeGeometry(1.9, 1.6, 24, 2), M({ color: 0xf2d43a, roughness: .9, map: rep2(H.texConcrete(), 2, 2) })); pile.position.set(-15.5, .8, 2.2); s.add(K.shadow(pile)); K.info(pile, "Күкірт", "Сары, морт, суда ерімейтін зат. 115 °C-та балқиды.");
      var mel = K.grp(-13.6, 0, 0); K.box(2.0, 1.0, 1.4, M({ color: 0x8a7a5a, metalness: .3, roughness: .7 }), 0, .5, 0, mel); var mlq = K.box(1.8, .05, 1.2, M({ color: 0xe0a020, emissive: 0x6a3a00, emissiveIntensity: .6, roughness: .2 }), 0, 1.0, 0, mel); mlq.userData.keep = 1;
      K.info(K.shadow(mel), "Күкірт балқытқыш", "Бу жылытқыш құбырлары күкіртті балқытады; сұйық күкірт сорғымен пешке беріледі.");
      K.worker(function (t) { return [-14.4, 0, 1.4 + .2 * Math.sin(t * .4), 0, 1]; }, 0xe86a1c, { title: "Оператор", text: "Күкірттің балқуын және берілуін бақылайды." });
      K.pipe([[-12.6, .6, 0], [-11.0, .6, 0], [-10.6, 1.4, 0]], .06, M({ color: 0xc8a040 }), "s", null, .5);
      /* ===== 2. Ауа үрлеуіш және кептіру мұнарасы ===== */
      var bl = K.grp(-11.6, 0, -3); K.box(1.0, .9, .9, M({ color: 0x3f6fa8, metalness: .4 }), 0, .45, 0, bl); var fan = K.grp(-.55, .5, 0, bl); for (var f = 0; f < 3; f++) { var bb = K.box(.03, .6, .1, mt.dark, 0, .25, 0, K.grp(0, 0, 0, fan)); bb.parent.rotation.x = f * 2.09; } K.spin(fan, "x", 8); K.info(bl, "Ауа үрлеуіш", "Ауаны кептіру мұнарасы арқылы пешке айдайды.");
      var dtw = tower(-9.2, -3, .7, 4.2, brickT, false); K.info(dtw, "Кептіру мұнарасы", "Ауа концентрлі күкірт қышқылының ағынына қарсы өтіп, ылғалынан айырылады.");
      K.pipe([[-11.1, .5, -3], [-9.9, .5, -3]], .12, mt.steel, "air"); K.pipe([[-9.2, 4.6, -3], [-9.2, 5.2, -2], [-10.4, 1.6, -.2]], .14, mt.steel, "air");
      /* ===== 3. Күкірт пеші (көлденең, кесінді) ===== */
      var bu = K.grp(-9.2, 1.5, 0);
      var buF = K.cyl(1.0, 1.0, 3.4, vesM, 0, 0, 0, 40, bu); buF.rotation.z = Math.PI / 2; fullObs.push(buF);
      var buC = new T.Mesh(new T.CylinderGeometry(1.0, 1.0, 3.4, 40, 1, true, Math.PI * .4, Math.PI * 1.2), vesM); buC.rotation.z = Math.PI / 2; bu.add(buC); cutObs.push(buC);
      var buL = new T.Mesh(new T.CylinderGeometry(.85, .85, 3.3, 40, 1, true, Math.PI * .4, Math.PI * 1.2), M({ color: 0xffffff, map: rep2(H.texBrick(), 6, 3), roughness: .9, side: T.DoubleSide })); buL.rotation.z = Math.PI / 2; buL.userData.thin = 1; bu.add(buL); cutObs.push(buL);
      [-1.7, 1.7].forEach(function (x) { var e = K.cyl(1.0, 1.0, .1, vesM, x, 0, 0, 40, bu); e.rotation.z = Math.PI / 2; });
      [-1.1, 1.1].forEach(function (x) { K.box(.4, 1.2, 1.4, mt.conc, x, -1.0, 0, bu); });
      var flame = new T.Mesh(new T.ConeGeometry(.45, 2.2, 20, 1, true), new T.MeshBasicMaterial({ color: 0x6a9aff, transparent: true, opacity: .55, blending: T.AdditiveBlending, depthWrite: false, side: T.DoubleSide })); flame.rotation.z = Math.PI / 2; flame.position.x = .2; flame.userData.keep = 1; bu.add(flame); var fgl = H.glowSprite(ctx, 0xff8a40, 2.2, .7); fgl.position.x = .3; bu.add(fgl);
      K.vis([flame, fgl], "real xray");
      var buLt = new T.PointLight(0xff7a30, 3, 4, 1); bu.add(buLt); cutObs.push(buLt);
      K.frame(function (dt, t) { var q = .9 + .15 * Math.sin(t * 11) + .05 * Math.sin(t * 27); flame.scale.set(q, 1, q); fgl.material.opacity = .5 + .2 * q; });
      K.info(K.shadow(bu), "Күкірт пеші", "Сұйық күкірт шашыратылып, кепкен ауада жанады: S + O₂ → SO₂. Ішкі қабырғасы отқа төзімді кірпіш.");
      /* ===== 4. Қазандық-утилизатор ===== */
      var wb = K.grp(-5.4, 0, 0); var wbs = K.cyl(.8, .8, 2.6, vesM, 0, 1.3, 0, 32, wb); wbs.rotation.z = Math.PI / 2; var drum = K.cyl(.4, .4, 2.2, M({ color: 0xb0b4b8, metalness: .5 }), 0, 2.8, 0, 24, wb); drum.rotation.z = Math.PI / 2;
      [-.9, .9].forEach(function (x) { K.box(.12, 1.4, .12, mt.dark, x, 2.1, 0, wb); K.box(.4, .6, 1.2, mt.conc, x, .3, 0, wb); });
      K.info(K.shadow(wb), "Қазандық-утилизатор", "Ыстық SO₂ газы құбырлар арасынан өтіп суиды, ал құбырлардағы су буға айналады.");
      K.smoke(-5.4, 3.3, 0, { n: 14, op: .4, h: 1.6, spread: .7, drift: .3, size: .5, col: 0xf2f2f2 });
      K.pipe([[-7.5, 1.5, 0], [-6.7, 1.5, 0]], .25, vesM, "so2");
      K.pipe([[-4.1, 1.3, 0], [-3.4, 1.3, 0], [-3.4, 9.6, 0], [CVX - .6, 9.6, 0], [CVX, CV1 + .2, 0]], .22, vesM, "so2");
      /* ===== 5. Түйіспелі аппарат (кесінді, 4 қабат) ===== */
      var cv = K.grp(CVX, 0, 0); var cvM = M({ color: 0x9a9fa5, map: rep2(H.texSteel(), 2, 6), metalness: .6, roughness: .45 });
      K.cyl(1.75, 1.85, CV0, mt.dark, 0, CV0 / 2, 0, 40, cv);
      var cvF = K.cyl(1.6, 1.6, CV1 - CV0, cvM, 0, (CV0 + CV1) / 2, 0, 48, cv); fullObs.push(cvF);
      var cvC = new T.Mesh(new T.CylinderGeometry(1.6, 1.6, CV1 - CV0, 48, 1, true, P0, PL), cvM); cvC.position.y = (CV0 + CV1) / 2; cv.add(cvC); cutObs.push(cvC);
      var cvD = new T.Mesh(new T.SphereGeometry(1.6, 40, 10, 0, Math.PI * 2, 0, Math.PI / 2), cvM); cvD.scale.y = .35; cvD.position.y = CV1; cv.add(cvD);
      var catM = M({ color: 0xb07030, roughness: .8, map: rep2(H.texConcrete(), 3, 1) }), plateM = M({ color: 0x6a6e72, metalness: .6, roughness: .5 });
      BEDS.forEach(function (b, i) {
        var bed = new T.Mesh(new T.CylinderGeometry(1.48, 1.48, b[1] - b[0], 48, 1, false, P0, PL), catM); bed.position.y = (b[0] + b[1]) / 2; cv.add(bed); cutObs.push(bed);
        var pl = new T.Mesh(new T.CylinderGeometry(1.5, 1.5, .06, 48, 1, false, P0, PL), plateM); pl.position.y = b[0] - .04; cv.add(pl); pl.userData.thin = 1; cutObs.push(pl);
        K.info(bed, (i + 1) + "-катализатор қабаты", "V₂O₅ катализаторының түйіршіктері (сілтілі металл сульфаттарымен). Газ қабаттан өткенде SO₂ тотығады: 2SO₂ + O₂ ⇌ 2SO₃.");
        if (i < 3) { var hx = K.grp(2.2, (b[0] + BEDS[i + 1][1]) / 2, 0, cv); var hs = K.cyl(.45, .45, 1.2, vesM, 0, 0, 0, 24, hx); K.info(hx, "Жылу алмастырғыш", "Қабаттан шыққан ыстық газды суытады: реакция жылу бөледі, ал SO₃ шығымы суықта жоғары."); K.pipe([[CVX + 1.6, b[0] - .1, 0], [CVX + 2.2, b[0] - .1, 0], [CVX + 2.2, b[0] - .4, 0]], .1, vesM, null); }
      });
      var cvL = new T.PointLight(0xffb060, 2.2, 7, 1); cvL.position.set(CVX, 5, 1.4); s.add(cvL); cutObs.push(cvL);
      for (var p = 0; p < 4; p++) { var ring = new T.Mesh(new T.RingGeometry(1.62, 2.2, 40), mt.grate); ring.rotation.x = -Math.PI / 2; ring.position.set(CVX, 2.9 + p * 1.9, 0); s.add(ring); var rail = new T.Mesh(new T.TorusGeometry(2.18, .02, 6, 40), mt.yel); rail.rotation.x = Math.PI / 2; rail.position.set(CVX, 3.4 + p * 1.9, 0); s.add(rail); }
      K.info(cvF, "Түйіспелі аппарат", "Ішінде V₂O₅ катализаторының бірнеше қабаты бар. SO₂ мен O₂ қабаттан қабатқа өтіп, SO₃-ке айналады.");
      K.shadow(cv);
      /* газ ағыны аппарат ішінде (төмен), түсі SO₂ → SO₃ */
      var GN = 150, gas = H.pts(GN, .08, ctx.glow, true); gas.userData.keep = 1; s.add(gas); var GD = []; for (var gi = 0; gi < GN; gi++) GD.push({ k: rnd(gi * 1.7), a: P0 + rnd(gi + 3) * PL, r: .2 + rnd(gi + 7) * 1.2 });
      var gc = gas.geometry.attributes.color.array, cA = new T.Color(), c1 = new T.Color(0xffd080), c2 = new T.Color(0xf0f0a0);
      K.vis([gas], "real xray bp");
      K.frame(function (dt) { if (!gas.visible) return; var pp = gas.geometry.attributes.position.array; for (var i = 0; i < GN; i++) { var d = GD[i]; d.k += dt * .06; if (d.k > 1) d.k -= 1; var y = CV1 - .2 - d.k * (CV1 - CV0 - .6); pp[i * 3] = CVX + d.r * Math.sin(d.a); pp[i * 3 + 1] = y; pp[i * 3 + 2] = d.r * Math.cos(d.a); cA.copy(c1).lerp(c2, d.k); gc[i * 3] = cA.r; gc[i * 3 + 1] = cA.g; gc[i * 3 + 2] = cA.b; } gas.geometry.attributes.position.needsUpdate = true; gas.geometry.attributes.color.needsUpdate = true; });
      /* ===== 6. Аралық және соңғы сіңіргіштер ===== */
      var packM = M({ color: 0xd8d0c4, roughness: .9, map: rep2(H.texConcrete(), 3, 4) });
      var iat = tower(5.2, 0, .8, 7.0, brickT, false); K.info(iat, "Аралық сіңіргіш", "Үш қабаттан кейінгі газдағы SO₃ осында ұсталады. Қалған SO₂ төртінші қабатқа қайтарылады.");
      var fat = tower(8.6, 0, 1.0, 7.6, brickT, true, function (g) { var pk = new T.Mesh(new T.CylinderGeometry(.92, .92, 3.6, 40, 1, false, P0, PL), packM); pk.position.y = 3.6; g.add(pk); pk.userData.thin = 1; cutObs.push(pk); K.info(pk, "Саптама", "Керамикалық сақиналар мен ершіктер — газ бен қышқылдың жанасу бетін арттырады."); var di = K.cyl(.85, .85, .08, mt.steel, 0, 6.6, 0, 32, g); di.userData.thin = 1; cutObs.push(di); });
      K.info(fat, "Соңғы сіңіргіш", "SO₃ концентрлі күкірт қышқылына сіңіріледі: H₂SO₄ + SO₃ → H₂S₂O₇, сосын су қосылып H₂SO₄ шығады.");
      /* тамшылар (соңғы сіңіргіш ішінде) */
      var DN = 120, drips = H.pts(DN, .06, ctx.glow, true); drips.userData.keep = 1; s.add(drips); var DD = []; for (var di2 = 0; di2 < DN; di2++) DD.push({ k: rnd(di2 * 2.9), a: P0 + rnd(di2 + 2) * PL, r: rnd(di2 + 6) * .85 }); var dc = drips.geometry.attributes.color.array; for (var q = 0; q < DN; q++) { dc[q * 3] = .7; dc[q * 3 + 1] = .95; dc[q * 3 + 2] = .85; } drips.geometry.attributes.color.needsUpdate = true;
      K.vis([drips], "real xray bp");
      K.frame(function (dt) { if (!drips.visible) return; var pp = drips.geometry.attributes.position.array; for (var i = 0; i < DN; i++) { var d = DD[i]; d.k += dt * .3; if (d.k > 1) d.k -= 1; pp[i * 3] = 8.6 + d.r * Math.sin(d.a); pp[i * 3 + 1] = 6.5 - d.k * 5.2; pp[i * 3 + 2] = d.r * Math.cos(d.a); } drips.geometry.attributes.position.needsUpdate = true; });
      K.pipe([[CVX + 1.4, 3.0, 1.0], [4.2, 3.0, 1.0], [5.2, 1.0, .9]], .2, vesM, "so3");
      K.pipe([[5.2, 7.4, 0], [5.2, 8.4, 0], [3.6, 8.4, -1.2], [CVX + 1.2, 2.6, -1.0]], .18, vesM, "ret");
      K.pipe([[CVX, CV0 + .2, 1.4], [CVX, .4, 2.0], [7.2, .4, 1.4], [8.6, 1.0, 1.0]], .2, vesM, "so3");
      K.pipe([[8.6, 8.0, 0], [8.6, 8.6, -2.4], [8.6, 9.4, -2.4]], .2, vesM, null);
      var stk = K.cyl(.5, .6, 6, M({ color: 0x8b8580, roughness: .9, map: rep2(H.texConcrete(), 1, 4) }), 8.6, 9, -2.4, 24); s.add(stk); K.info(stk, "Мұржа", "Тазартылған газ шығады — SO₂ өте аз.");
      K.smoke(8.6, 12.3, -2.4, { n: 20, op: .35, h: 4.5, size: 1, col: 0xdedede });
      /* ===== 7. Қышқыл айналымы және өнім ===== */
      [[6.9, 2.2], [10.3, 2.2]].forEach(function (q) { var tk = K.cyl(.6, .6, 1.0, M({ color: 0x7a8a9a, metalness: .4 }), q[0], .5, q[1], 24); s.add(tk); K.info(tk, "Қышқыл айналым ыдысы", "Сіңіргіштен аққан қышқыл осында жиналып, суытылып, қайта мұнараға айдалады; шамадан тыс бөлігі өнімге кетеді."); var pmp = K.box(.5, .4, .4, M({ color: 0x3f6fa8 }), q[0] + .9, .2, q[1], s); });
      K.pipe([[10.3, 1.0, 2.2], [10.3, 7.0, 1.2], [8.9, 7.0, .3]], .07, M({ color: 0x8ac8a8 }), "acid", null, .6);
      K.pipe([[8.6, .3, .9], [9.6, .3, 2.2]], .08, M({ color: 0x8ac8a8 }), "acid", null, .5);
      K.pipe([[10.9, .4, 2.2], [11.6, .4, 3.0]], .08, M({ color: 0x8ac8a8 }), "acid", null, .5);
      var prod = K.grp(11.6, 0, 3.0); [-1, 1].forEach(function (x) { K.cyl(.9, .9, 2.4, mt.white, x * 1.1, 1.3, 0, 32, prod); var dm = new T.Mesh(new T.SphereGeometry(.9, 24, 8, 0, Math.PI * 2, 0, .45), mt.white); dm.position.set(x * 1.1, 2.4, 0); prod.add(dm); }); K.box(4.4, .3, 2.4, mt.conc, 0, .15, 0, prod);
      K.info(K.shadow(prod), "Қышқыл резервуарлары", "Дайын күкірт қышқылы. Темір цистерналармен тұтынушыларға жіберіледі.");
      K.worker(function (t) { var a = t * .18; return [CVX + 1.9 * Math.cos(a), 4.8, 1.9 * Math.sin(a)]; }, 0xe86a1c, { title: "Оператор", text: "Катализатор қабаттарының температурасын тексереді." });
      K.worker(function (t) { var u = .5 + .5 * Math.sin(t * .2); return [-6 + u * 15, 0, 3.4]; }, 0x2f6db5);
      /* Рентген */
      var ht = K.heatTex([[0, "#ff7a30"], [.3, "#ffd60a"], [.55, "#ff9a30"], [.8, "#ffd60a"], [1, "#ffe27a"]]);
      var hb = new T.Mesh(new T.CylinderGeometry(1.45, 1.45, CV1 - CV0 - .4, 32, 1, true), new T.MeshBasicMaterial({ map: ht, transparent: true, opacity: .32, side: T.DoubleSide, depthWrite: false })); hb.position.set(CVX, (CV0 + CV1) / 2, 0); hb.userData.keep = 1; s.add(hb); K.vis([hb], "xray");
      K.xtag("420–620 °C", [CVX + 2.6, 6, .5], "#ffb070");
      K.cutPair(cutObs, fullObs);
      return K.done();
    }
  };
  try { (window.X3LIST || []).forEach(function (l) { if (l[0] === "sulf") { l[1] = "Күкірт қышқылы"; l[2] = "Түйіспелі әдіс: S → SO₂ → SO₃ → H₂SO₄"; } }); } catch (e) {}
  X.sulf.v2 = 1;
  /* «Негізгі ақпарат»: сайттың алдыңғы нұсқасындағы (V188) мәтін мен жазулар, жаңа модельде */
  if (window.X3INNER) window.X3INNER("sulf", {"q": "Күкірт қышқылы қалай өндіріледі?", "steps": [{"t": "Күкірт қышқылы зауыты", "d": "Күкірт қышқылы — әлемде ең көп өндірілетін химиялық өнімдердің бірі. Оны <b>түйіспелі (контактілі) әдіспен</b> алады: күкірт → SO₂ → SO₃ → H₂SO₄. Солдан оңға қарай: күкірт пеші, түйіспелі аппарат, абсорбер, сыйымдылық.", "cam": [0.2, 0.3, 30], "tg": [-2, 3, 0]}, {"t": "Күкіртті жағу", "d": "Балқытылған <b>күкірт</b> пешке шашыратылып, құрғақ ауамен жағылады: <b>S + O₂ → SO₂</b>. Пеште шамамен 1000 °C. Газ шаңнан тазартылып, салқындатылады.", "ref": 2}, {"t": "Түйіспелі аппарат", "d": "<b>2SO₂ + O₂ ⇌ 2SO₃</b> — қайтымды, экзотермиялық реакция. Катализатор — <b>ванадий(V) оксиді (V₂O₅)</b>, 420–450 °C. Газ бірнеше катализатор қабатынан өтеді, арасында салқындатылады: температура тым жоғары болса, тепе-теңдік кері жаққа ығысады (Ле Шателье қағидасы).", "ref": 4}, {"t": "Абсорбция: олеум", "d": "SO₃ суға тікелей сіңірілмейді: ол су буымен ұсақ қышқыл тұманын түзеді. Сондықтан оны абсорберде <b>концентрлі күкірт қышқылына</b> сіңіреді: <b>SO₃ + H₂SO₄ → H₂S₂O₇</b> (олеум). Қышқыл үстінен ағып, газ төменнен көтеріледі.", "ref": 7}, {"t": "Сұйылту және қолданылуы", "d": "Олеумды сумен сұйылтып, қажетті концентрациялы қышқыл алады: <b>H₂S₂O₇ + H₂O → 2H₂SO₄</b>. Күкірт қышқылы тыңайтқыш өндірісінде, металлургияда және уранды жерасты шаймалауда қолданылады.", "ref": 8}], "labels": [{"p": [-9.2, 1.6, 0], "t": "S + O₂ → SO₂", "u": "күкірт пеші, ~1000 °C", "o": [-80, -40], "s": [0, 1], "hot": 1}, {"p": [1.5, 8.6, 0.3], "t": "2SO₂ + O₂ → 2SO₃", "u": "V₂O₅, 420–450 °C (қайтымды)", "o": [-110, 10], "s": [0, 2], "hot": 1}, {"p": [1.5, 6, 0.3], "t": "Катализатор қабаттары", "u": "V₂O₅ түйіршіктері", "o": [-90, -20], "s": [2]}, {"p": [8.6, 4, 0.3], "t": "SO₃ + H₂SO₄ → H₂S₂O₇", "u": "абсорбер, олеум", "o": [80, -30], "s": [0, 3], "hot": 1}, {"p": [8.6, 12, -2.4], "t": "Тазартылған газ", "u": "N₂, аздаған O₂", "o": [70, -20], "s": [3]}, {"p": [11.6, 2.4, 3], "t": "H₂S₂O₇ + H₂O → 2H₂SO₄", "u": "сұйылту, дайын қышқыл", "o": [60, -40], "s": [0, 4], "hot": 1}]});
  setTimeout(function () { var c = window.X3CUR; if (c && c.key === "sulf" && !c.v2 && c.box && c.box.isConnected && typeof window.chbRR === "function") window.chbRR(); }, 0);
})();
/* chembilim · 3D түсіндірме: «Сары фосфор» (V200, нөлден жаңа, X3K + X3PROC)
   Электротермиялық әдіс: фосфорит, кварцит, кокс қоймалары → конвейер → бункерлер → жабық кенді-термиялық пеш (кесінді: шихта,
   шлак, феррофосфор, үш электрод, доға) → пеш газы (P₄ буы + CO) → электрсүзгі (шаң) → су шашыратқыш конденсаторлар →
   фосфор жинағыш (су астында) → резервуарлар; CO → алау/отын; шлак пен феррофосфорды шығару; трансформаторлар.
   Дереккөз: Wikipedia «Phosphorus» (өндіріс бөлімі). */
(function () {
  var X = window.X3D, H = window.X3H; if (!X || !H || !window.THREE || !window.X3K) return;
  var old = X.phos || {};
  function fr(lead, rows) { return lead + '<span class="x3-fr">' + rows.map(function (r) { return "<i>" + r[0] + "</i><b>" + r[1] + "</b>"; }).join("") + "</span>"; }
  var FX = -1.5;
  var jr = old.journey ? JSON.parse(JSON.stringify(old.journey)) : null;
  if (jr) jr.path = [[-12, 1.2, 3], [-9, 2.6, 2], [-6, 6.0, 1], [FX - 1, 7.6, .8], [FX - .4, 3.6, .6], [FX - .2, 2.2, .5], [FX, 1.6, .4], [FX + .2, 2.4, .4], [FX, 3.4, 0], [FX + 2.2, 4.6, 0], [3.6, 4.6, 0], [5.6, 6.2, 0], [5.6, 3.0, 0], [7.6, 1.6, 0], [9.6, 1.2, 0], [11.6, 1.2, 1.4], [12.6, .8, 2.6], [13.6, .8, 3.4], [14.6, .8, 3.4]];

  X.phos = {
    q: "Сары фосфор", theme: "warm", bg: ["#2b2a26", "#090908"], fov: 34, exposure: 1.0, dmin: 1.4, dmax: 64,
    mode0: "ext", free: { az: .22, el: .38, d: 38, tg: [0, 3, 0], bx: [-18, 18], bz: [-10, 10], by: [0, 12] },
    kz: old.kz, micro: old.micro, journey: jr,
    tags: [
      { p: [-13.5, 1.0, 3], t: "Фосфорит", u: "Ca₃(PO₄)₂ · Қаратау", c: "#b8a888" },
      { p: [-13.5, 1.0, -.5], t: "Кварцит", u: "SiO₂", c: "#e8e4dc" },
      { p: [-13.5, 1.0, -4], t: "Кокс", u: "C", c: "#555" },
      { p: [FX, 7.8, 0], t: "Бункерлер", u: "шихта мөлшерленеді", c: "#c8c8c8" },
      { p: [FX, 2.6, .4], t: "Кенді-термиялық пеш", u: "1200–1500 °C · электр доғасы", c: "#ff8a30" },
      { p: [FX, 1.4, .4], t: "Шлак", u: "CaSiO₃", c: "#ffb050" },
      { p: [FX, 1.0, .4], t: "Феррофосфор", u: "Fe₂P", c: "#c8ccd0" },
      { p: [FX - 4.6, 2.2, -2.6], t: "Трансформаторлар", u: "пешке ток береді", c: "#5ab0ff" },
      { p: [3.6, 3.2, 0], t: "Электрсүзгі", u: "шаңды ұстайды", c: "#9fb6c8" },
      { p: [5.6, 4.6, 0], t: "Конденсатор", u: "су шашыратылады → P₄ сұйылады", c: "#7ec8f0" },
      { p: [9.6, 1.2, 0], t: "Фосфор жинағыш", u: "P₄ су астында", c: "#f2e8a0" },
      { p: [8.6, 7.6, -3], t: "CO алауы", u: "CO жағылады / отын", c: "#ffb060" }
    ],
    steps: [
      { t: "Шикізат", d: fr("Пешке үш материал беріледі.", [["Фосфорит", "кальций фосфаты Ca₃(PO₄)₂ (фторапатит Ca₅(PO₄)₃F) — фосфор көзі"], ["Кварцит", "SiO₂ — кальцийді шлакқа байланыстырады"], ["Кокс", "C — тотықсыздандырғыш"]]), cam: [-.45, .25, 13], tg: [-12, 1.2, -.5], hl: [[-13.5, 3, 1.6], [-13.5, -.5, 1.6], [-13.5, -4, 1.6]], fl: ["feed"] },
      { t: "Пеш: электр доғасы", d: fr("Шихта жабық пештің ішінде үш электрод арқылы өтетін токпен қыздырылады.", [["Пеш түрі", "кенді-термиялық (батырылған доғалы) электр пеші"], ["Температура", "1200–1500 °C"], ["Энергия", "электр өте көп жұмсалады"]]), cam: [.15, .2, 12], tg: [FX, 3.2, 0], hl: [[FX, 0, 3.0]], fl: ["feed"] },
      { t: "Тотықсыздану реакциясы", d: fr("Кокс фосфаттан оттекті тартып алады, кремнезем кальцийді шлакқа айналдырады.", [["Реакция", "2Ca₃(PO₄)₂ + 6SiO₂ + 10C → 6CaSiO₃ + 10CO + P₄"], ["Апатиттен", "4Ca₅(PO₄)₃F + 18SiO₂ + 30C → 3P₄ + 30CO + 18CaSiO₃ + 2CaF₂"], ["Фосфор", "P₄ бу күйінде бөлінеді"]]), cam: [.08, .12, 8], tg: [FX, 1.9, 0], band: [[1.2, 3.0, 0xff8a30, FX, 0, 2.0]], fl: [] },
      { t: "Шлак және феррофосфор", d: fr("Пештің түбінде екі сұйық қабат жиналады, олар летка арқылы кезекпен шығарылады.", [["Шлак", "кальций силикаты CaSiO₃ — жоғарғы қабат"], ["Феррофосфор", "Fe₂P — кендегі темір қоспасынан, ауыр, төменгі қабат"], ["Фтор", "кейде бөлек алынады"]]), cam: [.2, .12, 9], tg: [FX + 1.5, 1.2, 1], hl: [[FX + 3.4, 1.2, 1.0], [FX + 3.4, -1.6, 1.0]], fl: ["slag"] },
      { t: "Пеш газы: P₄ + CO", d: fr("Пештен фосфор буы мен көміртек монооксиді шығады.", [["Құрамы", "P₄ буы, CO және шаң"], ["Электрсүзгі", "шаң электр өрісінде ұсталады — әйтпесе фосфор ластанады"]]), cam: [.2, .2, 12], tg: [2.4, 4, 0], hl: [[3.6, 0, 1.4]], fl: ["gas"] },
      { t: "Конденсация", d: fr("Газ су шашыратылатын мұнаралардан өтеді: фосфор буы суып, сұйыққа айналады.", [["Не болады", "P₄ сұйылып, сумен бірге жинағышқа ағады"], ["Неге су астында", "ақ фосфор ауада өздігінен тұтанады"], ["CO", "конденсацияланбайды — алауда жағылады не отын болады"]]), cam: [.3, .2, 12], tg: [6.6, 4, 0], hl: [[5.6, 0, 1.3], [7.4, 0, 1.3]], fl: ["gas", "water"] },
      { t: "Фосфор жинау", d: fr("Сұйық фосфор жинағыштың түбіне шөгеді, үстінде су қабаты тұрады.", [["Сақтау", "резервуарларда су астында"], ["Тасымалдау", "балқытылған күйде арнайы цистерналармен"], ["Қалдық", "құрамында фосфоры бар «шлам» — қауіпті, бөлек өңделеді"]]), cam: [.35, .2, 10], tg: [10.6, 1.4, 1.6], hl: [[9.6, 0, 1.2], [13.4, -3.4, 1.6]], fl: ["p4"] },
      { t: "Фосфордың қолданылуы", d: fr("Сары (ақ) фосфор — көптеген өнімнің бастапқы шикізаты.", [["Фосфор қышқылы", "P₄ жағылып → P₄O₁₀ → H₃PO₄"], ["Өнімдер", "тыңайтқыштар, жуғыш заттар, тағамдық фосфаттар, сіріңке"], ["Қазақстанда", "Тараздағы «Қазфосфат» зауыты электротермиялық әдіспен"]]), cam: [.15, .35, 30], tg: [0, 3, 0], fl: [] }
    ],
    labels: [
      { p: [-13.5, 1.0, 3], t: "Фосфорит", u: "Ca₃(PO₄)₂", o: [-40, -40], s: [0] },
      { p: [-13.5, 1.0, -.5], t: "Кварцит", u: "SiO₂", o: [-60, -10], s: [0] },
      { p: [-13.5, 1.0, -4], t: "Кокс", u: "C", o: [-40, 30], s: [0] },
      { p: [FX, 6.2, .8], t: "Электрод", u: "көміртек", o: [70, -30], s: [1] },
      { p: [FX, 1.75, .6], t: "Электр доғасы", u: "1200–1500 °C", o: [-90, -30], s: [1] },
      { p: [FX - .6, 2.6, .9], t: "Шихта", u: "фосфорит + кварцит + кокс", o: [-90, 10], s: [2] },
      { p: [FX + .6, 1.8, .9], t: "P₄ + CO бөлінеді", u: "", o: [80, -40], s: [2] },
      { p: [FX + 3.4, 1.0, 1.2], t: "Шлак леткасы", u: "CaSiO₃", o: [70, -20], s: [3] },
      { p: [FX + 3.4, .7, -1.6], t: "Феррофосфор", u: "Fe₂P", o: [70, 30], s: [3] },
      { p: [3.6, 3.2, 0], t: "Электрсүзгі", u: "шаң ұсталады", o: [-40, -50], s: [4] },
      { p: [5.6, 4.6, 0], t: "Су шашыратқыш", u: "P₄ буы суиды", o: [-60, -40], s: [5] },
      { p: [8.6, 7.6, -3], t: "CO алауы", u: "", o: [60, -30], s: [5] },
      { p: [9.6, .8, .4], t: "Сұйық P₄", u: "су қабатының астында", o: [60, 30], s: [6] },
      { p: [13.4, 1.6, -3.4], t: "Резервуарлар", u: "су астында сақтау", o: [60, -30], s: [6] }
    ],
    build: function (ctx) {
      var S = X.phos, K = window.X3K(ctx, S, { scol: { feed: 0xd8c8a8, slag: 0xffb050, gas: 0xf0e0a0, water: 0x7ec8f0, p4: 0xf2e8a0 }, shadow: [-20, 20, 14, -12] });
      var T = K.T, s = K.s, M = K.M, rep2 = K.rep2, rnd = K.rnd, mt = K.m, P0 = K.P0, PL = K.PL;
      var cutObs = [], fullObs = [];
      /* ===== Шикізат үйінділері және конвейер ===== */
      [[3, 0xb8a888, "Фосфорит", "Қаратау бассейнінің фосфориті — кальций фосфаты."], [-.5, 0xe8e4dc, "Кварцит", "Кремнезем (SiO₂) — шлак түзеді."], [-4, 0x2e2b29, "Кокс", "Тотықсыздандырғыш көміртек."]].forEach(function (q) {
        var pl = new T.Mesh(new T.ConeGeometry(1.5, 1.4, 20, 2), M({ color: q[1], roughness: .95, map: rep2(H.texConcrete(), 2, 2) })); pl.position.set(-13.5, .7, q[0]); s.add(K.shadow(pl)); K.info(pl, q[2], q[3]);
      });
      var A0 = new T.Vector3(-11.5, .5, 0), A1 = new T.Vector3(FX - 2.0, 7.8, 0), dB = A1.clone().sub(A0), LB = dB.length();
      var gal = K.box(LB, .4, 1.0, M({ color: 0x9a9fa5, metalness: .5, roughness: .5 }), 0, 0, 0); gal.position.copy(A0).lerp(A1, .5).add(new T.Vector3(0, -.3, 0)); gal.rotation.z = Math.atan2(dB.y, dB.x); s.add(gal);
      for (var lg = 0; lg < 4; lg++) { var pp = A0.clone().lerp(A1, .15 + lg * .22); K.box(.2, pp.y - .4, .2, mt.blue, pp.x, (pp.y - .4) / 2, 0); }
      K.info(K.shadow(gal), "Конвейер", "Мөлшерленген шихта пештің үстіндегі бункерлерге жеткізіледі.");
      var NB = 40, lumps = new T.InstancedMesh(new T.DodecahedronGeometry(.1, 0), M({ color: 0xffffff, roughness: .9 }), NB), LU = [], mL = new T.Matrix4(), vL = new T.Vector3(), cL = new T.Color();
      for (var l = 0; l < NB; l++) { LU.push(l / NB); cL.setHex([0xb8a888, 0xe8e4dc, 0x2e2b29][l % 3]); lumps.setColorAt(l, cL); } s.add(lumps);
      K.frame(function (dt) { for (var l = 0; l < NB; l++) { LU[l] = (LU[l] + dt * .03) % 1; vL.copy(A0).lerp(A1, LU[l]); mL.makeRotationY(l); mL.setPosition(vL.x, vL.y + .08, (l % 3 - 1) * .2); lumps.setMatrixAt(l, mL); } lumps.instanceMatrix.needsUpdate = true; });
      /* ===== Пеш ===== */
      var F = K.eaf(FX, 0, { charge: [[0xb8a888, .55], [0xe8e4dc, .2], [0x2e2b29, .25]], metalC: 0xb8bcc0, metalE: 0xff6a10, name: "Фосфор пеші", text: "Жабық кенді-термиялық пеш. Фосфорит, кварцит және кокс үш электрод арқылы өтетін токпен 1200–1500 °C-қа дейін қызады: P₄ буы мен CO бөлінеді.", metalName: "Феррофосфор", metalText: "Fe₂P — кендегі темір қоспасынан түзіледі, ауыр, пештің түбінде жиналады.", slagText: "Кальций силикаты (CaSiO₃) — фосфорсызданған шикізаттың қалдығы.", chargeText: "Фосфорит (сұр-қоңыр), кварцит (ақ) және кокс (қара) кесектері." });
      F.cut.forEach(function (o) { cutObs.push(o); }); F.full.forEach(function (o) { fullObs.push(o); });
      /* трансформаторлар */
      var tr = K.grp(FX - 4.6, 0, -2.6); [0, 1.4, 2.8].forEach(function (z) { var t1 = K.box(1.0, 1.4, 1.0, M({ color: 0x5b7a99, metalness: .4, roughness: .5 }), 0, .7, z, tr); for (var f = 0; f < 5; f++) K.box(.04, 1.0, .9, mt.dark, -.52, .7, z - .4 + f * .2, tr); K.cyl(.08, .08, .4, M({ color: 0xc8a070 }), 0, 1.6, z, 8, tr); });
      K.info(K.shadow(tr), "Пеш трансформаторлары", "Үш фазалы трансформаторлар электродтарға төмен кернеулі, бірақ өте үлкен ток береді.");
      /* шлак пен феррофосфор шығару */
      K.pipe([[FX + 2.3, 1.4, .9], [FX + 3.2, 1.2, 1.0], [FX + 3.4, .8, 1.0]], .07, M({ color: 0xffb050, emissive: 0xff7010, emissiveIntensity: 1.3 }), "slag", null, .5);
      var sp = K.grp(FX + 3.4, 0, 1.0); K.cyl(.55, .4, .8, mt.dark, 0, .4, 0, 20, sp); var sq = K.cyl(.5, .5, .05, M({ color: 0xffb050, emissive: 0xff7010, emissiveIntensity: 1.2 }), 0, .78, 0, 20, sp); sq.userData.keep = 1; K.info(K.shadow(sp), "Шлак ковшы", "Сұйық шлак летка арқылы ковшқа құйылады.");
      var fp = K.grp(FX + 3.4, 0, -1.6); K.cyl(.4, .3, .5, mt.dark, 0, .25, 0, 20, fp); K.info(fp, "Феррофосфор қалыбы", "Ауыр феррофосфор бөлек летка арқылы шығарылады.");
      K.worker(function (t) { return [FX + 4.4, 0, 1.6 + .2 * Math.sin(t * .4), Math.PI, 1]; }, 0, { heat: 1, title: "Пеш жұмысшысы", text: "Летканы ашып, шлак пен феррофосфордың шығуын бақылайды." });
      /* ===== Газ: пештен → электрсүзгі → конденсаторлар ===== */
      var gM = M({ color: 0x8a8f94, metalness: .5, roughness: .5 });
      K.pipe([[FX + 1.2, 3.4, -.6], [FX + 1.6, 4.6, -.6], [2.6, 4.6, 0], [3.0, 4.2, 0]], .22, gM, "gas");
      var esp = K.grp(3.6, 0, 0); K.box(1.4, 3.2, 1.6, M({ color: 0xa0a8b0, metalness: .5, roughness: .45 }), 0, 2.4, 0, esp); K.cyl(.6, .2, .8, M({ color: 0xa0a8b0 }), 0, .5, 0, 4, esp).rotation.y = Math.PI / 4; [[-.6, -.7], [.6, -.7], [-.6, .7], [.6, .7]].forEach(function (q) { K.box(.12, .9, .12, mt.blue, q[0], .45, q[1], esp); });
      K.info(K.shadow(esp), "Электрсүзгі", "Газдағы шаң электр өрісінде зарядталып, пластиналарға жабысады.");
      K.pipe([[4.3, 3.6, 0], [5.6, 3.6, 0], [5.6, 6.6, 0]], .2, gM, "gas");
      var cond = []; [[5.6, 0], [7.4, 0]].forEach(function (q, i) {
        var g = K.grp(q[0], 0, q[1]);
        var f1 = K.cyl(.55, .55, 5.6, M({ color: 0xb8c0c8, metalness: .5, roughness: .4 }), 0, 3.2, 0, 32, g); fullObs.push(f1);
        var c1 = new T.Mesh(new T.CylinderGeometry(.55, .55, 5.6, 32, 1, true, P0, PL), M({ color: 0xb8c0c8, metalness: .5, roughness: .4 })); c1.position.y = 3.2; g.add(c1); cutObs.push(c1);
        K.cyl(.55, .3, .5, M({ color: 0xb8c0c8 }), 0, .2, 0, 32, g);
        K.info(c1, "Конденсатор", "Ішінде су шашыратылады: фосфор буы суып, сұйық тамшыларға айналады да, сумен бірге төмен ағады.");
        cond.push(g);
      });
      K.pipe([[5.6, 6.2, -.4], [6.5, 6.8, -.4], [7.4, 6.2, -.4]], .16, gM, "gas");
      K.pipe([[7.4, 6.0, .3], [8.6, 7.2, -1.6], [8.6, 7.4, -3]], .14, gM, "gas");
      var flare = K.cyl(.15, .2, 7.2, mt.steel, 8.6, 3.6, -3, 12); s.add(flare); var fl = H.glowSprite(ctx, 0xffa040, 1.6, .9); fl.position.set(8.6, 7.6, -3); s.add(fl); K.vis([fl], "ext real");
      K.frame(function (dt, t) { var q = 1 + .2 * Math.sin(t * 9) + .1 * Math.sin(t * 23); fl.scale.set(1.4 * q, 1.8 * q, 1); });
      K.smoke(8.6, 8.3, -3, { n: 18, op: .35, h: 3.5, size: .8, col: 0xb0aca6 });
      K.info(flare, "CO алауы", "Конденсацияланбаған CO жағылады не отын ретінде пайдаланылады.");
      /* су шашырату тамшылары (конденсаторда) */
      var DN = 140, drp = H.pts(DN, .06, ctx.glow, true); drp.userData.keep = 1; s.add(drp); var DD = []; for (var di = 0; di < DN; di++) DD.push({ k: rnd(di * 2.3), c: di % 2, a: P0 + rnd(di + 4) * PL, r: rnd(di + 9) * .45 });
      var dc = drp.geometry.attributes.color.array; for (var q = 0; q < DN; q++) { var yel = q % 5 === 0; dc[q * 3] = yel ? 1 : .55; dc[q * 3 + 1] = yel ? .95 : .85; dc[q * 3 + 2] = yel ? .55 : 1; } drp.geometry.attributes.color.needsUpdate = true;
      K.vis([drp], "real xray bp");
      K.frame(function (dt) { if (!drp.visible) return; var pp2 = drp.geometry.attributes.position.array; for (var i = 0; i < DN; i++) { var d = DD[i]; d.k += dt * .35; if (d.k > 1) d.k -= 1; pp2[i * 3] = [5.6, 7.4][d.c] + d.r * Math.sin(d.a); pp2[i * 3 + 1] = 5.8 - d.k * 5.2; pp2[i * 3 + 2] = d.r * Math.cos(d.a); } drp.geometry.attributes.position.needsUpdate = true; });
      /* ===== Фосфор жинағыш және резервуарлар ===== */
      K.pipe([[5.6, .2, .5], [7.4, .2, .5], [9.0, .3, .5]], .1, M({ color: 0x6aa0c8 }), "water", null, .5);
      var sump = K.grp(9.6, 0, 0); var sb = K.box(2.0, 1.2, 1.6, M({ color: 0x8a9aa8, metalness: .4, roughness: .5 }), 0, .6, -.0, sump); fullObs.push(sb);
      var sbC = K.grp(0, 0, 0, sump); K.box(2.0, 1.2, .1, M({ color: 0x8a9aa8 }), 0, .6, -.75, sbC); [-1, 1].forEach(function (x) { K.box(.1, 1.2, 1.6, M({ color: 0x8a9aa8 }), x, .6, 0, sbC); }); K.box(2.0, .1, 1.6, M({ color: 0x8a9aa8 }), 0, .05, 0, sbC); cutObs.push(sbC);
      var p4 = K.box(1.8, .35, 1.4, M({ color: 0xf2e8a0, emissive: 0x5a5010, emissiveIntensity: .3, roughness: .2 }), 0, .28, 0, sbC); var wat = K.box(1.8, .6, 1.4, M({ color: 0x5aa8e0, transparent: true, opacity: .5, roughness: .05 }), 0, .78, 0, sbC);
      K.info(p4, "Сұйық сары фосфор", "Ауыр болғандықтан түбіне шөгеді. Ауада өздігінен тұтанатындықтан, үстін су қабаты жауып тұрады.");
      K.info(wat, "Су қабаты", "Фосфорды ауадан қорғайды.");
      K.shadow(sump);
      K.pipe([[10.6, .3, -.5], [12.0, .3, -2.0], [12.8, .5, -3.4]], .07, M({ color: 0xd8c880 }), "p4", null, .4);
      var tk = K.grp(13.4, 0, -3.4); [-.9, .9].forEach(function (x) { var c = K.cyl(.7, .7, 2.2, mt.white, x, .9, 0, 24, tk); c.rotation.z = Math.PI / 2; c.position.y = .8; }); K.box(4, .3, 2, mt.conc, 0, .15, 0, tk);
      K.info(K.shadow(tk), "Фосфор резервуарлары", "Сұйық фосфор су қабатының астында сақталады.");
      K.worker(function (t) { var u = .5 + .5 * Math.sin(t * .2); return [-10 + u * 20, 0, 4.2]; }, 0xe86a1c);
      K.worker(function (t) { var a = t * .2; return [FX + 2.8 * Math.cos(a), 6.7, 2.8 * Math.sin(a)]; }, 0x2f6db5, { title: "Оператор", text: "Бункерлерден шихтаның берілуін бақылайды." });
      /* Рентген */
      var ht = K.heatTex([[0, "#ffd60a"], [.5, "#ff3b30"], [1, "#ffffff"]]);
      var hb = new T.Mesh(new T.CylinderGeometry(1.9, 1.9, 2.0, 32, 1, true, P0, PL), new T.MeshBasicMaterial({ map: ht, transparent: true, opacity: .35, side: T.DoubleSide, depthWrite: false })); hb.position.set(FX, 2.0, 0); hb.userData.keep = 1; s.add(hb); K.vis([hb], "xray");
      K.xtag("1200–1500 °C", [FX + 3.2, 2.2, .8], "#ffb070");
      K.cutPair(cutObs, fullObs);
      return K.done();
    }
  };
  try { (window.X3LIST || []).forEach(function (l) { if (l[0] === "phos") { l[1] = "Сары фосфор"; l[2] = "Фосфорит + кварцит + кокс → P₄"; } }); } catch (e) {}
  X.phos.v2 = 1;
  /* «Негізгі ақпарат»: сайттың алдыңғы нұсқасындағы (V188) мәтін мен жазулар, жаңа модельде */
  if (window.X3INNER) window.X3INNER("phos", {"q": "Фосфор кеннен қалай алынады?", "steps": [{"t": "Фосфор зауыты", "d": "Сары (ақ) фосфор <b>электротермиялық әдіспен</b> алынады: фосфорит электр пешінде кокспен тотықсыздандырылады, фосфор буы сумен салқындатылып, сұйыққа айналады. Солдан оңға қарай: пеш, электрсүзгі, конденсатор, фосфор сыйымдылығы.", "cam": [0.2, 0.3, 28], "tg": [0, 3, 0]}, {"t": "Шихта", "d": "Қаратау фосфориті (негізгі минералы — фторапатит Ca₅(PO₄)₃F; теңдеуде қарапайым түрде <b>Ca₃(PO₄)₂</b>), <b>кварцит (SiO₂)</b> және <b>кокс (C)</b> араластырылып, пештің төбесіндегі бункерлерден беріледі.", "cam": [0.15, 0.25, 12], "tg": [-1.5, 6, 0]}, {"t": "Кенді-термиялық пеш", "d": "Үш көміртек электродынан өткен ток шихтаны <b>1400–1500 °C</b>-қа дейін қыздырады. Кокс фосфатты тотықсыздандырады: <b>Ca₃(PO₄)₂ + 3SiO₂ + 5C → 3CaSiO₃ + 2P + 5CO</b>. Фосфор буға айналып, CO газымен бірге жоғары шығады, ал кварц кальцийді шлакқа байлайды.", "ref": 2}, {"t": "Тазарту және конденсация", "d": "Газ электрсүзгіде шаңнан тазартылады, сосын конденсаторда оған <b>су шашыратылады</b>: фосфор буы салқындап, сұйық <b>сары фосфорға (P₄)</b> айналады. Ол су астында сақталады, себебі ауада өздігінен тұтанады.", "cam": [0.25, 0.2, 14], "tg": [5, 4, 0]}, {"t": "Шлак және фосфор қышқылы", "d": "Пештен <b>шлак (CaSiO₃)</b> және аздаған феррофосфор шығарылады. Сары фосфордан термиялық фосфор қышқылы алынады: <b>P₄ + 5O₂ → P₄O₁₀</b>, <b>P₄O₁₀ + 6H₂O → 4H₃PO₄</b>. Одан тыңайтқыштар, жуғыш заттар, тағам қоспалары жасалады.", "cam": [0.3, 0.2, 16], "tg": [5, 1.5, 0]}], "labels": [{"p": [-1.5, 1.8, 0.6], "t": "Ca₃(PO₄)₂ + 3SiO₂ + 5C → 3CaSiO₃ + 2P + 5CO", "u": "1400–1500 °C", "o": [-120, 30], "s": [0, 2], "hot": 1}, {"p": [-1.5, 6.2, 0.8], "t": "Электродтар", "u": "көміртек, электр тогы", "o": [-80, -30], "s": [0, 2]}, {"p": [-1.5, 7.8, 0], "t": "Шихта бункерлері", "u": "фосфорит, кварцит, кокс", "o": [-90, -20], "s": [1]}, {"p": [1.9, 1, 1.2], "t": "Шлак", "u": "CaSiO₃, ~1500 °C", "o": [60, 30], "s": [2, 4]}, {"p": [3.6, 3.2, 0], "t": "Электрсүзгі", "u": "шаңнан тазарту", "o": [-40, -50], "s": [0, 3]}, {"p": [5.6, 4.6, 0], "t": "Конденсатор", "u": "P буы + су → сұйық P₄", "o": [70, -30], "s": [0, 3]}, {"p": [9.6, 1.2, 0], "t": "Сары фосфор", "u": "P₄, су астында", "o": [60, 10], "s": [0, 3, 4], "hot": 1}, {"p": [13.4, 1.6, -3.4], "t": "P₄ + 5O₂ → P₄O₁₀", "u": "фосфор қышқылына", "o": [60, -30], "s": [4], "hot": 1}]});
  setTimeout(function () { var c = window.X3CUR; if (c && c.key === "phos" && !c.v2 && c.box && c.box.isConnected && typeof window.chbRR === "function") window.chbRR(); }, 0);
})();
/* chembilim · 3D түсіндірме: «Ферохром» (V201, нөлден жаңа, X3K + X3PROC)
   Ферроқорытпа цехы: хромит, кокс, кварцит қоймалары → бункерлер → кенді-термиялық пеш (кесінді) → летка → науа → шөміш →
   құю төсемі (қалыптар) → ұсақтағыш → сұрыпталған ферохром; газ тазарту (қапшықты сүзгі), трансформаторлар, кран, жұмысшылар.
   Дереккөз: Wikipedia «Ferrochrome». */
(function () {
  var X = window.X3D, H = window.X3H; if (!X || !H || !window.THREE || !window.X3K) return;
  var old = X.ferro || {};
  function fr(lead, rows) { return lead + '<span class="x3-fr">' + rows.map(function (r) { return "<i>" + r[0] + "</i><b>" + r[1] + "</b>"; }).join("") + "</span>"; }
  var FX = 0;
  var jr = old.journey ? JSON.parse(JSON.stringify(old.journey)) : null;
  if (jr) jr.path = [[FX - 1.2, 7.4, .9], [FX - .9, 4.0, .8], [FX - .6, 2.8, .7], [FX - .4, 2.0, .6], [FX - .2, 1.5, .5], [FX + .6, 1.1, .5], [FX + 2.4, 1.0, .6], [FX + 3.6, .9, .7], [FX + 5.2, .9, .7], [FX + 6.2, 1.2, .6]];

  X.ferro = {
    q: "Ферохром", theme: "warm", bg: ["#2c2a27", "#090807"], fov: 34, exposure: 1.0, dmin: 1.4, dmax: 64,
    mode0: "ext", free: { az: .25, el: .38, d: 34, tg: [1, 3, 0], bx: [-16, 18], bz: [-10, 10], by: [0, 12] },
    kz: old.kz, micro: old.micro, journey: jr,
    tags: [
      { p: [-11, 1.0, 2.8], t: "Хромит", u: "FeCr₂O₄ · Хромтау", c: "#3a3330" },
      { p: [-11, 1.0, -.6], t: "Кокс", u: "C · тотықсыздандырғыш", c: "#555" },
      { p: [-11, 1.0, -4], t: "Кварцит", u: "SiO₂ · шлак түзуші", c: "#e8e4dc" },
      { p: [FX, 2.4, .4], t: "Кенді-термиялық пеш", u: "үш электрод · доға ≈2800 °C", c: "#ff8a30" },
      { p: [FX, 1.0, .4], t: "Ферохром балқымасы", u: "Fe + Cr (50–70 % Cr)", c: "#c8ccd0" },
      { p: [FX + 3.6, 1.0, .7], t: "Шөміш", u: "металл мен шлак", c: "#ffb050" },
      { p: [FX + 7.2, .5, -1.6], t: "Құю төсемі", u: "қалыптарда суиды", c: "#c8ccd0" },
      { p: [FX + 11, 1.8, -1.6], t: "Ұсақтағыш", u: "кесек ферохром", c: "#9aa0a6" },
      { p: [FX - 5, 2.0, -2.6], t: "Трансформаторлар", u: "", c: "#5ab0ff" },
      { p: [FX + 4, 5.6, -5], t: "Газ тазарту", u: "қапшықты сүзгі · CO", c: "#9fb6c8" }
    ],
    steps: [
      { t: "Шикізат", d: fr("Ферохромның шикізаты — хром кені.", [["Хромит", "FeCr₂O₄ — хром мен темірдің оксиді"], ["Кокс, көмір", "тотықсыздандырғыш"], ["Кварцит", "SiO₂ — шлак түзуге көмектеседі"], ["Қазақстанда", "хромит Хромтау маңында өндіріледі"]]), cam: [-.45, .25, 12], tg: [-9.6, 1.2, -.6], hl: [[-11, 2.8, 1.6], [-11, -.6, 1.6], [-11, -4, 1.6]], fl: ["feed"] },
      { t: "Пеш және доға", d: fr("Шихта пешке беріліп, үш электрод арқылы өтетін токпен балқиды.", [["Электродтар", "үш көміртек электрод, үш фазалы ток"], ["Доға", "≈2800 °C"], ["Электр", "өте көп жұмсалады — өндірістің негізгі шығыны"]]), cam: [.15, .2, 12], tg: [FX, 3.2, 0], hl: [[FX, 0, 3.0]], fl: ["feed"] },
      { t: "Хромит тотықсызданады", d: fr("Көміртек хромиттегі оттекті тартып алады — темір мен хром бірге балқиды.", [["Реакция", "FeCr₂O₄ + 4C → Fe + 2Cr + 4CO"], ["Өнім", "ферохром — темір мен хром қорытпасы, 50–70 % Cr"], ["Газ", "CO бөлінеді"]]), cam: [.08, .12, 8], tg: [FX, 1.9, 0], band: [[1.2, 3.0, 0xff8a30, FX, 0, 2.0]], fl: [] },
      { t: "Металл және шлак", d: fr("Пештің түбінде ауыр ферохром, оның үстінде жеңіл шлак жиналады.", [["Шлак", "кеннің бос жынысы мен кварциттен"], ["Ферохром", "ауыр — төменде"], ["Шығару", "екеуі летка арқылы бірге шығады"]]), cam: [.1, .1, 7], tg: [FX, 1.3, 0], band: [[.85, 1.6, 0xffb050, FX, 0, 2.0]], fl: [] },
      { t: "Шығару", d: fr("Летка ашылып, металл мен шлак науамен шөмішке ағады.", [["Науа", "отқа төзімді"], ["Шөміш", "шлак жоғарғы жағынан төгіледі, металл қалады"], ["Жұмысшылар", "жылу шағылыстыратын киім мен бет қалқанын киеді"]]), cam: [.35, .15, 9], tg: [FX + 3, 1.2, .6], hl: [[FX + 3.6, .7, 1.2]], fl: ["metal"] },
      { t: "Құю және ұсақтау", d: fr("Ферохром құю төсеміне құйылып суиды, сосын ұсақталып, сұрыпталады.", [["Құю", "таяз қалыптарда суиды"], ["Ұсақтау", "кесектерге бөлінеді"], ["Сұрыптау", "өлшемі мен құрамы бойынша"]]), cam: [.45, .25, 12], tg: [FX + 8.6, 1, -1.6], hl: [[FX + 7.2, -1.6, 2.0], [FX + 11, -1.6, 1.4]], fl: ["metal"] },
      { t: "Газды тазарту", d: fr("Пештен шыққан газ (негізінен CO) шаңнан тазартылады.", [["Сүзгі", "қапшықты сүзгі шаңды ұстайды"], ["CO", "отын ретінде пайдаланылады не жағылады"], ["Экология", "шаң ауаға шықпауы керек"]]), cam: [.2, .3, 16], tg: [FX + 3, 4, -4], hl: [[FX + 4, -5, 1.6]], fl: ["gas"] },
      { t: "Қолданылуы", d: fr("Ферохром — тот баспайтын болаттың негізгі шикізаты.", [["Үлесі", "әлемдегі ферохромның 80 %-дан астамы тот баспайтын болатқа"], ["Тот баспайтын болат", "көбіне ≈18 % Cr"], ["Өндірушілер", "негізінен Оңтүстік Африка, Қазақстан, Үндістан"]]), cam: [.2, .35, 28], tg: [1, 3, 0], fl: [] }
    ],
    labels: [
      { p: [-11, 1.0, 2.8], t: "Хромит", u: "FeCr₂O₄", o: [-40, -40], s: [0] },
      { p: [-11, 1.0, -.6], t: "Кокс", u: "C", o: [-60, -10], s: [0] },
      { p: [-11, 1.0, -4], t: "Кварцит", u: "SiO₂", o: [-40, 30], s: [0] },
      { p: [FX, 6.2, .8], t: "Электрод", u: "", o: [70, -30], s: [1] },
      { p: [FX, 1.75, .6], t: "Доға", u: "≈2800 °C", o: [-90, -30], s: [1] },
      { p: [FX - .6, 2.6, .9], t: "Шихта", u: "хромит + кокс + кварцит", o: [-90, 10], s: [2] },
      { p: [FX + .6, 1.8, .9], t: "CO ↑", u: "", o: [80, -40], s: [2] },
      { p: [FX, 1.4, .6], t: "Шлак", u: "", o: [-90, -20], s: [3] },
      { p: [FX, 1.0, .6], t: "Ферохром", u: "50–70 % Cr", o: [80, 20], s: [3] },
      { p: [FX + 2.4, 1.0, .6], t: "Летка → науа", u: "", o: [-40, -50], s: [4] },
      { p: [FX + 3.6, 1.0, .7], t: "Шөміш", u: "", o: [60, -30], s: [4] },
      { p: [FX + 7.2, .5, -1.6], t: "Құю төсемі", u: "", o: [-60, -30], s: [5] },
      { p: [FX + 11, 1.8, -1.6], t: "Ұсақтағыш", u: "", o: [60, -30], s: [5] },
      { p: [FX + 4, 5.6, -5], t: "Қапшықты сүзгі", u: "шаң ұсталады", o: [60, -30], s: [6] }
    ],
    build: function (ctx) {
      var S = X.ferro, K = window.X3K(ctx, S, { scol: { feed: 0x6a5a50, metal: 0xffb050, gas: 0xc8c8c8 }, shadow: [-18, 18, 14, -12] });
      var T = K.T, s = K.s, M = K.M, rep2 = K.rep2, rnd = K.rnd, mt = K.m, P0 = K.P0, PL = K.PL;
      var cutObs = [], fullObs = [];
      [[2.8, 0x3a3330, "Хромит", "Хром кені (FeCr₂O₄) — қара, ауыр кесектер."], [-.6, 0x2e2b29, "Кокс", "Тотықсыздандырғыш."], [-4, 0xe8e4dc, "Кварцит", "SiO₂ — шлак түзуші."]].forEach(function (q) { var pl = new T.Mesh(new T.ConeGeometry(1.5, 1.4, 20, 2), M({ color: q[1], roughness: .95, map: rep2(H.texConcrete(), 2, 2) })); pl.position.set(-11, .7, q[0]); s.add(K.shadow(pl)); K.info(pl, q[2], q[3]); });
      var A0 = new T.Vector3(-9.2, .5, 0), A1 = new T.Vector3(FX - 2.0, 7.8, 0), dB = A1.clone().sub(A0), LB = dB.length();
      var gal = K.box(LB, .4, 1.0, M({ color: 0x9a9fa5, metalness: .5, roughness: .5 }), 0, 0, 0); gal.position.copy(A0).lerp(A1, .5).add(new T.Vector3(0, -.3, 0)); gal.rotation.z = Math.atan2(dB.y, dB.x); s.add(K.shadow(gal)); K.info(gal, "Конвейер", "Шихта бункерлерге жеткізіледі.");
      for (var lg = 0; lg < 3; lg++) { var pp = A0.clone().lerp(A1, .2 + lg * .27); K.box(.2, pp.y - .4, .2, mt.blue, pp.x, (pp.y - .4) / 2, 0); }
      var NB = 36, lumps = new T.InstancedMesh(new T.DodecahedronGeometry(.1, 0), M({ color: 0xffffff, roughness: .9 }), NB), LU = [], mL = new T.Matrix4(), vL = new T.Vector3(), cL = new T.Color();
      for (var l = 0; l < NB; l++) { LU.push(l / NB); cL.setHex([0x3a3330, 0x2e2b29, 0xe8e4dc][l % 3]); lumps.setColorAt(l, cL); } s.add(lumps);
      K.frame(function (dt) { for (var l = 0; l < NB; l++) { LU[l] = (LU[l] + dt * .03) % 1; vL.copy(A0).lerp(A1, LU[l]); mL.makeRotationY(l); mL.setPosition(vL.x, vL.y + .08, (l % 3 - 1) * .2); lumps.setMatrixAt(l, mL); } lumps.instanceMatrix.needsUpdate = true; });
      var F = K.eaf(FX, 0, { charge: [[0x3a3330, .55], [0x2e2b29, .3], [0xe8e4dc, .15]], metalC: 0xc8ccd0, metalE: 0xff6a10, name: "Ферроқорытпа пеші", text: "Кенді-термиялық электр пеші. Хромит, кокс және кварцит үш электрод арқылы өтетін токпен балқиды; доға ≈2800 °C.", metalName: "Ферохром балқымасы", metalText: "Темір мен хромның сұйық қорытпасы (50–70 % Cr). Ауыр — пештің түбінде.", slagText: "Кеннің бос жынысы мен кварциттен түзілген шлак.", chargeText: "Хромит (қара-қоңыр), кокс (қара), кварцит (ақ) кесектері." });
      F.cut.forEach(function (o) { cutObs.push(o); }); F.full.forEach(function (o) { fullObs.push(o); });
      var tr = K.grp(FX - 5, 0, -2.6); [0, 1.4, 2.8].forEach(function (z) { K.box(1.0, 1.4, 1.0, M({ color: 0x5b7a99, metalness: .4, roughness: .5 }), 0, .7, z, tr); for (var f = 0; f < 5; f++) K.box(.04, 1.0, .9, mt.dark, -.52, .7, z - .4 + f * .2, tr); });
      K.info(K.shadow(tr), "Пеш трансформаторлары", "Электродтарға үлкен ток береді.");
      /* летка → науа → шөміш */
      var launder = K.box(2.0, .2, .4, M({ color: 0x3a2e28, roughness: .9 }), FX + 2.9, 1.15, .6); s.add(launder); launder.rotation.z = -.15;
      var lq = K.box(1.9, .04, .25, M({ color: 0xffb050, emissive: 0xff7010, emissiveIntensity: 1.6 }), FX + 2.9, 1.27, .6); lq.rotation.z = -.15; lq.userData.keep = 1; s.add(lq);
      var ladle = K.grp(FX + 4.2, 0, .7); K.cyl(.75, .55, 1.1, M({ color: 0x5a5550, metalness: .5, roughness: .6 }), 0, .6, 0, 24, ladle); var lsurf = K.cyl(.7, .7, .05, M({ color: 0xffb050, emissive: 0xff7010, emissiveIntensity: 1.3 }), 0, 1.12, 0, 24, ladle); lsurf.userData.keep = 1;
      [-.8, .8].forEach(function (x) { K.box(.08, .4, .2, mt.steel, x, 1.0, 0, ladle); });
      K.info(K.shadow(ladle), "Шөміш", "Металл мен шлак летка арқылы шөмішке құйылады.");
      K.pipe([[FX + 2.2, 1.3, .6], [FX + 3.6, 1.1, .6], [FX + 4.2, 1.2, .7]], .001, mt.steel, "metal", null, .5);
      var sp = 60, spk = H.pts(sp, .08, ctx.glow, true); spk.userData.keep = 1; s.add(spk); var SPD = []; for (var i = 0; i < sp; i++) SPD.push({ k: rnd(i * 2.2), vx: rnd(i + 1) - .3, vz: rnd(i + 5) - .5, vy: .5 + rnd(i + 9) }); var sc2 = spk.geometry.attributes.color.array; for (var q = 0; q < sp; q++) { sc2[q * 3] = 1; sc2[q * 3 + 1] = .75; sc2[q * 3 + 2] = .3; } spk.geometry.attributes.color.needsUpdate = true;
      K.vis([spk], "ext real");
      K.frame(function (dt) { var pp2 = spk.geometry.attributes.position.array; for (var i = 0; i < sp; i++) { var d = SPD[i]; d.k += dt * .9; if (d.k > 1) d.k -= 1; pp2[i * 3] = FX + 4.2 + d.vx * d.k * 1.4; pp2[i * 3 + 1] = 1.2 + d.vy * d.k * 1.2 - d.k * d.k * 1.2; pp2[i * 3 + 2] = .7 + d.vz * d.k * 1.4; } spk.geometry.attributes.position.needsUpdate = true; });
      K.worker(function (t) { return [FX + 3.0, 0, 1.8 + .2 * Math.sin(t * .4), Math.PI, 1]; }, 0, { heat: 1, tool: 1, title: "Балқытушы", text: "Летканы ашып, металдың ағуын бақылайды. Жылу шағылыстыратын киім киеді." });
      /* құю төсемі және кран */
      var bed = K.grp(FX + 7.2, 0, -1.6); K.box(3.6, .2, 2.4, M({ color: 0x5a5048, roughness: 1 }), 0, .1, 0, bed);
      for (var mb = 0; mb < 6; mb++) { var mx = -1.2 + (mb % 3) * 1.2, mz = -.6 + Math.floor(mb / 3) * 1.2; K.box(1.0, .15, 1.0, mt.dark, mx, .27, mz, bed); var cast = K.box(.9, .08, .9, mb < 2 ? M({ color: 0xffb050, emissive: 0xff7010, emissiveIntensity: 1.0 }) : M({ color: 0x9aa0a6, metalness: .8, roughness: .35 }), mx, .36, mz, bed); }
      K.info(K.shadow(bed), "Құю төсемі", "Ферохром таяз қалыптарда суиды.");
      var cr = K.grp(FX + 6, 0, 0); [[-3, -3.6], [3, -3.6], [-3, 3.6], [3, 3.6]].forEach(function (q) { K.box(.25, 5.2, .25, mt.blue, q[0], 2.6, q[1], cr); }); [-3.6, 3.6].forEach(function (z) { K.box(6.3, .3, .3, mt.yel, 0, 5.2, z, cr); }); var brg = K.grp(0, 5.4, 0, cr); K.box(.35, .35, 7.4, mt.yel, 0, 0, 0, brg); var hook = K.grp(0, 0, 0, brg); K.box(.03, 2.6, .03, mt.dark, 0, -1.3, 0, hook); K.box(.4, .2, .2, mt.steel, 0, -2.6, 0, hook);
      K.frame(function (dt, t) { brg.position.x = 2.4 * Math.sin(t * .1); hook.position.z = 1.2 * Math.sin(t * .17); });
      K.info(K.shadow(cr), "Кран", "Шөмішті құю төсеміне тасиды, суыған ферохромды көтереді.");
      var crs = K.grp(FX + 11, 0, -1.6); K.box(1.6, 1.4, 1.4, M({ color: 0x6a7a5a, metalness: .4, roughness: .5 }), 0, .7, 0, crs); K.cyl(.7, .3, .8, M({ color: 0x6a7a5a }), 0, 1.8, 0, 4, crs).rotation.y = Math.PI / 4;
      var jaw = K.grp(0, 1.1, 0, crs); K.box(.1, .6, 1.0, mt.steel, -.2, 0, 0, jaw); K.frame(function (dt, t) { jaw.position.x = .12 * Math.sin(t * 3); });
      for (var pc = 0; pc < 14; pc++) K.box(.15 + rnd(pc) * .1, .1, .15, M({ color: 0x9aa0a6, metalness: .8, roughness: .35 }), FX + 12.4 + rnd(pc + 3) * .8, .06, -1.6 + (rnd(pc + 7) - .5) * 1.2);
      K.info(K.shadow(crs), "Ұсақтағыш", "Суыған ферохромды кесектерге бөледі.");
      /* газ тазарту */
      K.pipe([[FX + 1.2, 3.4, -.6], [FX + 1.6, 5.6, -2], [FX + 3, 5.6, -5]], .22, M({ color: 0x8a8f94, metalness: .5 }), "gas");
      var bag = K.grp(FX + 4, 0, -5); K.box(2.6, 3.2, 1.6, M({ color: 0xa0a8b0, metalness: .5, roughness: .45 }), 0, 3.0, 0, bag); for (var h = 0; h < 4; h++) K.cyl(.35, .1, .7, M({ color: 0xa0a8b0 }), -.95 + h * .63, 1.05, 0, 4, bag); [[-1.2, -.7], [1.2, -.7], [-1.2, .7], [1.2, .7]].forEach(function (q) { K.box(.12, 1.4, .12, mt.blue, q[0], .7, q[1], bag); });
      K.info(K.shadow(bag), "Қапшықты сүзгі", "Газ мата қапшықтардан өтеді — шаң ұсталады.");
      K.smoke(FX + 5.6, 5.0, -5, { n: 22, op: .45, h: 4, size: .95, col: 0xb4b0aa });
      K.worker(function (t) { var u = .5 + .5 * Math.sin(t * .2); return [-8 + u * 18, 0, 4.0]; }, 0xe86a1c);
      K.worker(function (t) { var a = t * .2; return [FX + 2.8 * Math.cos(a), 6.7, 2.8 * Math.sin(a)]; }, 0x2f6db5, { title: "Оператор", text: "Шихтаның берілуін және электродтардың орнын бақылайды." });
      var ht = K.heatTex([[0, "#ffd60a"], [.5, "#ff3b30"], [1, "#ffffff"]]);
      var hb = new T.Mesh(new T.CylinderGeometry(1.9, 1.9, 2.0, 32, 1, true, P0, PL), new T.MeshBasicMaterial({ map: ht, transparent: true, opacity: .35, side: T.DoubleSide, depthWrite: false })); hb.position.set(FX, 2.0, 0); hb.userData.keep = 1; s.add(hb); K.vis([hb], "xray");
      K.xtag("доға ≈2800 °C", [FX + 3.2, 2.2, .8], "#ffb070");
      K.cutPair(cutObs, fullObs);
      return K.done();
    }
  };
  try { (window.X3LIST || []).forEach(function (l) { if (l[0] === "ferro") { l[1] = "Ферохром"; l[2] = "Хромит + кокс → Fe–Cr қорытпасы"; } }); } catch (e) {}
  X.ferro.v2 = 1;
  /* «Негізгі ақпарат»: сайттың алдыңғы нұсқасындағы (V188) мәтін мен жазулар, жаңа модельде */
  if (window.X3INNER) window.X3INNER("ferro", {"q": "Ферохром қалай балқытылады?", "steps": [{"t": "Ферроқорытпа цехы", "d": "<b>Ферохром</b> — темір мен хромның қорытпасы. Ол хром кенінен (хромиттен) <b>кенді-термиялық электр пешінде</b> алынады. Ортада пеш, оңда шөміш пен құймалар.", "cam": [0.2, 0.3, 24], "tg": [1, 2.5, 0]}, {"t": "Шихта", "d": "Пешке <b>хромит концентраты (FeCr₂O₄)</b>, <b>кокс</b> (тотықсыздандырғыш) және <b>кварцит</b> (шлак түзуші) беріледі. Хромит Хромтау маңында өндіріледі.", "cam": [0.15, 0.4, 10], "tg": [0, 2.4, 0]}, {"t": "Электродтар мен доға", "d": "Пешке үш үлкен электрод батырылған. Олардан өткен күшті ток шихта мен балқыма арқылы жүріп, оны <b>1600 °C</b>-тан жоғары қыздырады.", "cam": [0.1, 0.18, 9], "tg": [0, 2, 0]}, {"t": "Тотықсыздану", "d": "Көміртек хромит құрамындағы оттекті тартып алады: <b>FeCr₂O₄ + 4C → Fe + 2Cr + 4CO</b>. Темір мен хром бірге балқып, <b>ферохром</b> түзіледі (жоғары көміртекті ферохромда хромның үлесі көбіне 60 %-дан жоғары).", "ref": 2}, {"t": "Шығару және қолданылуы", "d": "Балқыма мен шлак летка арқылы шөмішке шығарылады, құймаларға құйылып, ұсақталады. Ферохром <b>тот баспайтын болат</b> алуда қолданылады: мұндай болатта кемінде шамамен 10,5 % хром болады.", "cam": [0.4, 0.2, 14], "tg": [5, 1, -0.5]}], "labels": [{"p": [0, 1.8, 0.6], "t": "FeCr₂O₄ + 4C → Fe + 2Cr + 4CO", "u": "1600 °C-тан жоғары", "o": [-120, 30], "s": [0, 3], "hot": 1}, {"p": [0, 6.2, 0.8], "t": "Электродтар", "u": "үш фазалы ток", "o": [-80, -30], "s": [0, 2]}, {"p": [-0.6, 2.6, 0.9], "t": "Шихта", "u": "хромит, кокс, кварцит", "o": [-90, -10], "s": [1]}, {"p": [0.8, 3.2, 0.6], "t": "CO газы", "u": "тазартылып, отын ретінде", "o": [70, -30], "s": [3]}, {"p": [3.6, 1, 0.7], "t": "Шөміш", "u": "сұйық ферохром", "o": [60, -30], "s": [0, 4], "hot": 1}, {"p": [7.2, 0.5, -1.6], "t": "Құймалар", "u": "ұсақталып, сұрыпталады", "o": [60, 10], "s": [4]}]});
  setTimeout(function () { var c = window.X3CUR; if (c && c.key === "ferro" && !c.v2 && c.box && c.box.isConnected && typeof window.chbRR === "function") window.chbRR(); }, 0);
})();
/* chembilim · 3D түсіндірме: «Мырыш электролизі» (V202, нөлден жаңа, X3K + X3PROC)
   Күйдіру — шаймалау — электролиз: концентрат қоймасы → қайнау қабатты пеш (кесінді) → SO₂ → қышқыл цехы; огарок →
   шаймалау резервуарлары (араластырғыштар) → қойылтқыш (қырғыш) → тазарту (мырыш ұнтағы) → электролиз цехы (бір ванна кесінді:
   алюминий катодтар, анодтар, электролит, O₂ көпіршіктері) → катодтан сыдыру → индукциялық пеш → құймалар.
   Дереккөз: Wikipedia «Zinc smelting». */
(function () {
  var X = window.X3D, H = window.X3H; if (!X || !H || !window.THREE || !window.X3K) return;
  var old = X.zinc || {};
  function fr(lead, rows) { return lead + '<span class="x3-fr">' + rows.map(function (r) { return "<i>" + r[0] + "</i><b>" + r[1] + "</b>"; }).join("") + "</span>"; }
  var EX = 6.0;
  var jr = old.journey ? JSON.parse(JSON.stringify(old.journey)) : null;
  if (jr) jr.path = [[-15, 1.0, 2.6], [-13, 2, 0], [-11, 2.6, 0], [-11, 5.2, 0], [-9, 3.0, 0], [-7.4, 1.6, 0], [-5.6, 1.4, 0], [-4.4, 1.2, 0], [-3.2, 1.2, 0], [-1.6, 1.0, 0], [0, 1.2, 0], [1.4, 1.2, 0], [3.0, 1.0, 0], [EX - .5, .9, 1.4], [EX - .3, .9, 1.4], [EX, .9, 1.4], [EX + .2, .9, 1.4], [EX + 2.4, 1.0, 3.4], [12, 1.2, 2]];

  X.zinc = {
    q: "Мырыш электролизі", theme: "warm", bg: ["#2a2b2c", "#08090a"], fov: 34, exposure: 1.0, dmin: 1.4, dmax: 64,
    mode0: "ext", free: { az: .25, el: .4, d: 38, tg: [-1, 2, 0], bx: [-20, 18], bz: [-10, 10], by: [0, 12] },
    kz: old.kz, micro: old.micro, journey: jr,
    tags: [
      { p: [-15, 1.0, 2.6], t: "Мырыш концентраты", u: "ZnS (сфалерит)", c: "#8a8070" },
      { p: [-11, 3.0, 0], t: "Қайнау қабатты пеш", u: "≈1000 °C · 2ZnS + 3O₂ → 2ZnO + 2SO₂", c: "#ff8a30" },
      { p: [-11, 7.2, -3], t: "SO₂ → қышқыл цехы", u: "H₂SO₄", c: "#f0f080" },
      { p: [-6.5, 1.6, 0], t: "Шаймалау", u: "ZnO + H₂SO₄ → ZnSO₄ + H₂O", c: "#7ec8f0" },
      { p: [-3.0, .9, 0], t: "Қойылтқыш", u: "қатты қалдық шөгеді", c: "#9aa0a6" },
      { p: [0, 1.6, 0], t: "Тазарту", u: "Zn ұнтағы: Cu, Cd, Co, Ni алынады", c: "#c8c8c8" },
      { p: [EX, 1.0, .4], t: "Электролиз ваннасы", u: "ZnSO₄ + H₂SO₄ · 30–35 °C", c: "#7ec8f0" },
      { p: [EX - .5, 1.3, 1.5], t: "Алюминий катод", u: "Zn²⁺ + 2e⁻ → Zn", c: "#d0d6dc" },
      { p: [EX + .5, 1.3, 1.5], t: "Анод", u: "2H₂O → O₂ + 4H⁺ + 4e⁻", c: "#7a7a7a" },
      { p: [EX + 4.4, 1.2, 3.4], t: "Индукциялық пеш", u: "катод мырышы балқиды", c: "#ffb050" },
      { p: [EX + 7, .5, 3.4], t: "Мырыш құймалары", u: "", c: "#c8ccd0" }
    ],
    steps: [
      { t: "Концентрат", d: fr("Шикізат — байытылған мырыш кенінің концентраты.", [["Минерал", "сфалерит ZnS"], ["Қазақстанда", "Шығыс Қазақстанның полиметалл кендері"], ["Тізбек", "күйдіру → шаймалау → тазарту → электролиз"]]), cam: [-.45, .25, 12], tg: [-13, 1.5, 1], hl: [[-15, 2.6, 1.8]], fl: ["conc"] },
      { t: "Күйдіру", d: fr("Концентрат ыстық ауа үрленетін «қайнау қабатты» пеште күйдіріледі.", [["Реакция", "2ZnS + 3O₂ → 2ZnO + 2SO₂"], ["Температура", "қайнау қабатты пеште орташа ≈1000 °C"], ["Өнім", "огарок: ≈90 % мырыш ZnO-ға, ≈10 % мырыш ферритіне айналады"], ["SO₂", "күкірт қышқылы цехына"]]), cam: [-.1, .2, 11], tg: [-11, 2.6, 0], band: [[.8, 4.0, 0xff8a30, -11, 0, 1.6]], fl: ["so2", "air"] },
      { t: "Шаймалау", d: fr("Огарок күкірт қышқылы ерітіндісінде ерітіледі.", [["Реакция", "ZnO + H₂SO₄ → ZnSO₄ + H₂O"], ["Екі саты", "алдымен бейтарап, сосын күшті қышқыл — ферриттегі мырыш та ериді"], ["Темір", "гетит, ярозит не гематит түрінде бөлінеді"]]), cam: [.0, .25, 10], tg: [-6.5, 1.2, 0], hl: [[-7.4, 0, 1.0], [-5.6, 0, 1.0]], fl: ["sol"] },
      { t: "Қойылтқыш", d: fr("Ерітінді үлкен дөңгелек резервуарда тұндырылады.", [["Не болады", "ерімеген қалдық түбіне шөгеді, қырғыш ортаға жинайды"], ["Қалдық", "құрамында қорғасын мен күміс — бөлек сатылады"], ["Ерітінді", "мөлдір ZnSO₄ ерітіндісі әрі қарай"]]), cam: [.05, .35, 9], tg: [-3, .8, 0], hl: [[-3, 0, 2.0]], fl: ["sol"] },
      { t: "Ерітіндіні тазарту", d: fr("Ерітіндідегі басқа металдар мырыш ұнтағымен ығыстырылады (цементация).", [["Реакциялар", "Zn + Cu²⁺ → Zn²⁺ + Cu; Zn + Cd²⁺ → Zn²⁺ + Cd"], ["Тағы", "кобальт пен никель де алынады"], ["Неге", "қоспалар қалса, катодта мырыштың орнына сутек бөлінеді"], ["Шарт", "40–85 °C; қоспалар < 0,05 мг/л"]]), cam: [.1, .25, 9], tg: [0, 1.2, 0], hl: [[0, 0, 1.3]], fl: ["sol"] },
      { t: "Электролиз", d: fr("Таза ерітінді жүздеген ваннаға құйылады; ваннада алюминий катодтар мен анодтар кезектесіп тұр.", [["Электролит", "ZnSO₄ + H₂SO₄ (≈10 % қышқыл)"], ["Температура", "30–35 °C"], ["Ток тығыздығы", "270–325 А/м²"]]), cam: [.15, .25, 8], tg: [EX, 1, 1], band: [[.15, 1.6, 0x7ec8f0, EX, .6, 1.2]], fl: ["el"] },
      { t: "Катод пен анод", d: fr("Ток өткенде мырыш катодқа қонады, анодта оттек бөлінеді.", [["Катодта", "Zn²⁺ + 2e⁻ → Zn"], ["Анодта", "2H₂O → O₂↑ + 4H⁺ + 4e⁻"], ["Жалпы", "2ZnSO₄ + 2H₂O → 2Zn + O₂ + 2H₂SO₄"], ["Қышқыл", "қайта түзіліп, шаймалауға оралады"]]), cam: [.08, .12, 5.5], tg: [EX, 1.0, 1.5], band: [[.3, 1.6, 0xd0d6dc, EX, .6, 1.2]], fl: ["el"] },
      { t: "Сыдыру және балқыту", d: fr("Әр 24–48 сағатта катодтар шығарылып, мырыш табақтары сыдырылады.", [["Сыдыру", "мырыш алюминий табақтан механикалық түрде ажыратылады"], ["Балқыту", "индукциялық пеште, құймаларға құйылады"], ["Энергия", "≈3900 кВт·сағ / 1 т мырыш (оның ≈⅓-і электролиз)"]]), cam: [.35, .25, 11], tg: [EX + 4.6, 1.2, 3], hl: [[EX + 4.4, 3.4, 1.2], [EX + 7, 3.4, 1.4]], fl: ["zn"] }
    ],
    labels: [
      { p: [-15, 1.0, 2.6], t: "Концентрат", u: "ZnS", o: [-40, -40], s: [0] },
      { p: [-11, 2.0, .4], t: "Қайнау қабаты", u: "ауа астынан үрленеді", o: [-80, -20], s: [1] },
      { p: [-11, .9, .4], t: "Тор (ауа таратқыш)", u: "", o: [70, 30], s: [1] },
      { p: [-7.4, 1.6, 0], t: "Бейтарап шаймалау", u: "", o: [-60, -40], s: [2] },
      { p: [-5.6, 1.6, 0], t: "Қышқыл шаймалау", u: "", o: [60, -40], s: [2] },
      { p: [-3.0, .9, 0], t: "Қырғыш", u: "айналады", o: [60, -30], s: [3] },
      { p: [0, 1.6, 0], t: "Мырыш ұнтағы", u: "цементация", o: [60, -30], s: [4] },
      { p: [EX, .9, 1.5], t: "Электролит", u: "ZnSO₄ + H₂SO₄", o: [70, 30], s: [5] },
      { p: [EX - .5, 1.3, 1.5], t: "Катод (Al)", u: "Zn қонады", o: [-80, -30], s: [5, 6] },
      { p: [EX + .5, 1.3, 1.5], t: "Анод", u: "O₂ ↑", o: [80, -30], s: [5, 6] },
      { p: [EX + 2.6, 1.6, 3.4], t: "Сыдыру машинасы", u: "", o: [-60, -40], s: [7] },
      { p: [EX + 4.4, 1.2, 3.4], t: "Индукциялық пеш", u: "", o: [60, -30], s: [7] },
      { p: [EX + 7, .5, 3.4], t: "Құймалар", u: "", o: [60, 20], s: [7] }
    ],
    build: function (ctx) {
      var S = X.zinc, K = window.X3K(ctx, S, { scol: { conc: 0x9a9080, so2: 0xf0f080, air: 0xeaf6ff, sol: 0x7ec8f0, el: 0x6ad0e0, zn: 0xc8ccd0 }, shadow: [-20, 20, 14, -12] });
      var T = K.T, s = K.s, M = K.M, rep2 = K.rep2, rnd = K.rnd, mt = K.m, P0 = K.P0, PL = K.PL;
      var cutObs = [], fullObs = [];
      var vesM = M({ color: 0xc9cdd1, map: rep2(H.texBrushed("zv", "#c9cdd1", "rgba(255,255,255,.25)"), 4, 3), metalness: .6, roughness: .4 });
      var pile = new T.Mesh(new T.ConeGeometry(1.8, 1.5, 22, 2), M({ color: 0x8a8070, roughness: .95, map: rep2(H.texConcrete(), 2, 2) })); pile.position.set(-15, .75, 2.6); s.add(K.shadow(pile)); K.info(pile, "Мырыш концентраты", "Байытылған кен: негізінен сфалерит (ZnS).");
      K.pipe([[-13.8, .5, 2.0], [-12.6, 1.4, .6], [-12.3, 2.4, .3]], .12, mt.steel, "conc", null, .5);
      /* ===== Қайнау қабатты пеш (кесінді) ===== */
      var fb = K.grp(-11, 0, 0);
      K.cyl(1.7, 1.8, .4, mt.conc, 0, .2, 0, 40, fb);
      var shF = K.cyl(1.5, 1.5, 4.0, K.m.shell, 0, 2.4, 0, 40, fb); fullObs.push(shF);
      var shC = new T.Mesh(new T.CylinderGeometry(1.5, 1.5, 4.0, 40, 1, true, P0, PL), K.m.shell); shC.position.y = 2.4; fb.add(shC); cutObs.push(shC);
      var lin = new T.Mesh(new T.CylinderGeometry(1.3, 1.3, 3.9, 40, 1, true, P0, PL), M({ color: 0xffffff, map: rep2(H.texBrick(), 6, 4), roughness: .9, side: T.DoubleSide })); lin.position.y = 2.4; lin.userData.thin = 1; fb.add(lin); cutObs.push(lin);
      var grid = new T.Mesh(new T.CylinderGeometry(1.28, 1.28, .08, 40, 1, false, P0, PL), mt.steel); grid.position.y = .9; fb.add(grid); cutObs.push(grid);
      var bedM = M({ color: 0xff9a40, emissive: 0xff5a10, emissiveIntensity: 1.0, roughness: .8, map: rep2(H.texConcrete(), 2, 1) });
      var bed = new T.Mesh(new T.CylinderGeometry(1.27, 1.27, 1.0, 40, 1, false, P0, PL), bedM); bed.position.y = 1.45; fb.add(bed); cutObs.push(bed);
      K.info(bed, "Қайнау қабаты", "Астынан үрленген ауа ұнтақты «қайнатып» тұрады — әр түйіршік ауамен жақсы жанасады: 2ZnS + 3O₂ → 2ZnO + 2SO₂.");
      var dm = new T.Mesh(new T.SphereGeometry(1.5, 32, 10, 0, Math.PI * 2, 0, Math.PI / 2), K.m.shell); dm.scale.y = .4; dm.position.y = 4.4; fb.add(dm);
      var fbL = new T.PointLight(0xff7a30, 2.4, 4, 1); fbL.position.set(0, 1.8, .8); fb.add(fbL); cutObs.push(fbL);
      K.info(K.shadow(fb), "Қайнау қабатты пеш", "Мырыш концентраты ≈1000 °C-та күйдіріліп, мырыш оксидіне (огарокқа) айналады.");
      /* қайнаған бөлшектер */
      var PN = 160, prt = H.pts(PN, .07, ctx.glow, true); prt.userData.keep = 1; s.add(prt); var PD = []; for (var i = 0; i < PN; i++) PD.push({ k: rnd(i * 2.1), a: P0 + rnd(i + 3) * PL, r: rnd(i + 7) * 1.2, p: rnd(i + 11) * 6.28 });
      var pc = prt.geometry.attributes.color.array; for (var q = 0; q < PN; q++) { pc[q * 3] = 1; pc[q * 3 + 1] = .7; pc[q * 3 + 2] = .35; } prt.geometry.attributes.color.needsUpdate = true;
      K.vis([prt], "real xray bp");
      K.frame(function (dt, t) { if (!prt.visible) return; var pp = prt.geometry.attributes.position.array; for (var i = 0; i < PN; i++) { var d = PD[i]; pp[i * 3] = -11 + d.r * Math.sin(d.a); pp[i * 3 + 1] = 1.0 + .5 + .5 * Math.sin(t * 3 + d.p) * .8 + d.k * .3; pp[i * 3 + 2] = d.r * Math.cos(d.a); } prt.geometry.attributes.position.needsUpdate = true; });
      var bl = K.grp(-13.2, 0, -1.6); K.box(.9, .8, .8, M({ color: 0x3f6fa8, metalness: .4 }), 0, .4, 0, bl); K.info(bl, "Ауа үрлеуіш", "Пештің астына ауа айдайды.");
      K.pipe([[-12.8, .5, -1.4], [-11.6, .5, -1.1], [-11.2, .6, -.6]], .1, mt.steel, "air");
      K.pipe([[-11, 4.8, 0], [-11, 7.2, 0], [-11, 7.2, -3], [-11, 3.0, -3]], .25, mt.steel, "so2");
      var ap = K.grp(-11, 0, -3.6); K.cyl(.7, .7, 3.0, M({ color: 0xc9b98a, metalness: .3 }), 0, 1.5, 0, 24, ap); K.cyl(.5, .5, 2.4, M({ color: 0xc9b98a, metalness: .3 }), 1.4, 1.2, 0, 24, ap); var zst = K.cyl(.22, .26, 6.4, mt.steel, -1.4, 3.2, 0, 14, ap); K.info(zst, "Мұржа", "Күкірт қышқылы цехынан тазартылған газ шығады.");
      K.smoke(-12.4, 6.5, -3.6, { n: 22, op: .4, h: 4.5, size: .95, col: 0xd6d6d6 });
      K.info(K.shadow(ap), "Күкірт қышқылы цехы", "Күйдіруден шыққан SO₂ күкірт қышқылына айналады — ол шаймалауға жұмсалады.");
      K.pipe([[-9.5, 1.0, 0], [-8.4, 1.0, 0], [-7.8, 1.6, 0]], .1, mt.steel, "sol", null, .5);
      /* ===== Шаймалау резервуарлары ===== */
      var agits = [];
      [-7.4, -5.6].forEach(function (x, i) {
        var g = K.grp(x, 0, 0); var tk = K.cyl(.75, .75, 1.6, M({ color: 0x8a9aa8, metalness: .4, roughness: .45 }), 0, .8, 0, 32, g);
        var ag = K.grp(0, 1.8, 0, g); K.cyl(.03, .03, 1.4, mt.steel, 0, -.6, 0, 8, ag); K.box(.6, .06, .12, mt.dark, 0, -1.3, 0, ag); K.spin(ag, "y", 2.5); K.box(.4, .35, .4, M({ color: 0x3f6fa8 }), 0, 1.85, 0, g);
        K.info(K.shadow(g), i ? "Қышқыл шаймалау" : "Бейтарап шаймалау", "Огарок күкірт қышқылы ерітіндісінде араластырылады: ZnO + H₂SO₄ → ZnSO₄ + H₂O.");
      });
      K.pipe([[-6.7, 1.2, 0], [-6.3, 1.2, 0]], .08, mt.steel, "sol", null, .5); K.pipe([[-4.9, 1.0, 0], [-4.4, 1.0, 0], [-4.2, .9, 0]], .08, mt.steel, "sol", null, .5);
      /* ===== Қойылтқыш ===== */
      var th = K.grp(-3, 0, 0); var thw = K.cyl(1.6, 1.6, .9, mt.conc, 0, .45, 0, 48, th); var thl = K.cyl(1.52, 1.52, .04, M({ color: 0x5a8aa0, transparent: true, opacity: .8, roughness: .05 }), 0, .86, 0, 48, th); thl.userData.keep = 1;
      var rake = K.grp(0, .9, 0, th); K.box(3.0, .12, .12, mt.yel, 0, .15, 0, rake); K.cyl(.12, .12, .5, mt.steel, 0, .3, 0, 12, rake); K.spin(rake, "y", .15);
      K.info(K.shadow(th), "Қойылтқыш", "Ерітінді тынышталып, ерімеген қалдық түбіне шөгеді. Айналмалы қырғыш тұнбаны ортаға жинайды.");
      K.pipe([[-1.4, .7, 0], [-.6, .7, 0]], .08, mt.steel, "sol", null, .5);
      /* ===== Тазарту ===== */
      var pu = K.grp(0, 0, 0); K.cyl(.6, .6, 1.4, M({ color: 0x9aa0a6, metalness: .4 }), 0, .7, 0, 28, pu); var ag2 = K.grp(0, 1.6, 0, pu); K.cyl(.03, .03, 1.2, mt.steel, 0, -.5, 0, 8, ag2); K.box(.5, .06, .1, mt.dark, 0, -1.1, 0, ag2); K.spin(ag2, "y", 3);
      var dust = K.cyl(.25, .1, .5, M({ color: 0xc8ccd0, metalness: .6 }), .9, 1.6, 0, 16, pu); K.info(dust, "Мырыш ұнтағы бункері", "Ерітіндіге мырыш ұнтағы беріледі — ол мыс, кадмий, кобальт, никельді ығыстырады.");
      K.info(K.shadow(pu), "Тазарту ыдысы", "Цементация: Zn + Cu²⁺ → Zn²⁺ + Cu. Қоспалар 0,05 мг/л-ден аз болғанша тазартылады.");
      var press = K.box(1.4, .7, .5, M({ color: 0x5a6670, metalness: .4 }), 1.6, .4, -1.3); s.add(press); K.info(press, "Сүзгі-пресс", "Цементтелген металдар (Cu, Cd) сүзіліп алынады.");
      K.pipe([[.6, .5, 0], [2.6, .5, 0], [3.2, .4, 1.4], [EX - 3.6, .3, 3.0]], .08, mt.steel, "sol", null, .5);
      /* ===== Электролиз цехы ===== */
      var polyM = M({ color: 0x5a6670, roughness: .7, metalness: .1 }), alC = M({ color: 0xd0d6dc, metalness: .9, roughness: .2 }), znC = M({ color: 0xa8b0b8, metalness: .6, roughness: .45 }), anM = M({ color: 0x6a6a6e, metalness: .6, roughness: .5 }), elM = M({ color: 0x7ec8f0, transparent: true, opacity: .45, roughness: .05 });
      var tanks = K.grp(0, 0, 0);
      [EX - 2.4, EX, EX + 2.4].forEach(function (cx, ci) {
        [-1, 1].forEach(function (row) {
          var cz = .6 + row * .9, main = ci === 1 && row === 1, g = K.grp(cx, 0, cz, tanks), L = 1.0, W = 2.0, hgt = 1.4;
          K.box(W, .08, L, polyM, 0, .04, 0, g); K.box(W, hgt, .08, polyM, 0, hgt / 2, -L / 2, g); [-W / 2, W / 2].forEach(function (x) { K.box(.08, hgt, L, polyM, x, hgt / 2, 0, g); });
          if (!main) { K.box(W, hgt, .08, polyM, 0, hgt / 2, L / 2, g); K.box(W - .1, .04, L - .1, elM, 0, hgt - .1, 0, g); }
          else { var fr2 = K.box(W, hgt, .08, polyM, 0, hgt / 2, L / 2, g); fullObs.push(fr2); var el = K.box(W - .16, hgt - .2, L - .16, elM, 0, (hgt - .2) / 2 + .06, 0, g); el.userData.thin = 1; cutObs.push(el); K.info(el, "Электролит", "Тазартылған ZnSO₄ ерітіндісі мен күкірт қышқылы, 30–35 °C."); }
          for (var e = 0; e < 7; e++) { var x = -.75 + e * .25, isC = e % 2 === 1; var pl = K.box(isC ? .03 : .05, 1.0, L - .2, isC ? alC : anM, x, .75, 0, g); if (isC && main) { var zn = K.box(.05, .8, L - .26, znC, x, .65, 0, g); zn.userData.zn = 1; } K.box(.04, .05, L + .15, mt.steel, x, 1.43, 0, g); K.info(pl, isC ? "Алюминий катод" : "Анод", isC ? "Мырыш осы алюминий табаққа қонады: Zn²⁺ + 2e⁻ → Zn. 24–48 сағатта сыдырылады." : "Анодта су ыдырап, оттек бөлінеді: 2H₂O → O₂ + 4H⁺ + 4e⁻."); }
        });
      });
      K.shadow(tanks); K.info(tanks, "Электролиз ваннасы", "Цехта жүздеген ванна болады. Ток тығыздығы 270–325 А/м².");
      /* O₂ көпіршіктері — анодтарда (кесінді ваннада) */
      var BN = 120, bub = H.pts(BN, .06, ctx.glow, true); bub.userData.keep = 1; s.add(bub); var BD = []; for (var bi = 0; bi < BN; bi++) BD.push({ k: rnd(bi * 1.7), e: Math.floor(rnd(bi + 3) * 4), z: (rnd(bi + 6) - .5) * .75 });
      var bcA = bub.geometry.attributes.color.array; for (var q2 = 0; q2 < BN; q2++) { bcA[q2 * 3] = .9; bcA[q2 * 3 + 1] = .95; bcA[q2 * 3 + 2] = 1; } bub.geometry.attributes.color.needsUpdate = true;
      K.vis([bub], "real xray bp");
      K.frame(function (dt) { if (!bub.visible) return; var pp = bub.geometry.attributes.position.array; for (var i = 0; i < BN; i++) { var d = BD[i]; d.k += dt * .5; if (d.k > 1) d.k -= 1; pp[i * 3] = EX - .75 + d.e * .5 + .04; pp[i * 3 + 1] = .3 + d.k * 1.0; pp[i * 3 + 2] = 1.5 + d.z; } bub.geometry.attributes.position.needsUpdate = true; });
      var cr = K.grp(EX, 0, .6); [[-3.6, -2.2], [3.6, -2.2], [-3.6, 2.6], [3.6, 2.6]].forEach(function (q) { K.box(.22, 4.0, .22, mt.blue, q[0], 2.0, q[1], cr); }); [-2.2, 2.6].forEach(function (z) { K.box(7.4, .25, .25, mt.yel, 0, 4.0, z, cr); }); var brg = K.grp(0, 4.2, 0, cr); K.box(.3, .3, 5.0, mt.yel, 0, 0, .2, brg); K.box(1.8, .1, .1, mt.steel, 0, -1.6, .2, brg); K.box(.03, 1.6, .03, mt.dark, 0, -.8, .2, brg);
      K.frame(function (dt, t) { brg.position.x = 3 * Math.sin(t * .11); });
      K.info(K.shadow(cr), "Кран", "Катодтарды ваннадан шығарып, сыдыру машинасына апарады.");
      K.pipe([[EX + 3.6, .3, 1.5], [EX + 3.6, .3, -1.4], [EX - 3.6, .3, -1.4], [-6, .3, -1.4], [-5.6, .5, -.6]], .07, M({ color: 0x5a6670 }), "sol", null, .4);
      /* ===== Сыдыру, балқыту, құю ===== */
      var st = K.grp(EX + 2.6, 0, 3.4); K.box(1.0, 1.4, 1.2, M({ color: 0x6a7a8a, metalness: .5 }), 0, .7, 0, st); var arm = K.box(.06, .8, 1.0, alC, .6, 1.0, 0, st); K.frame(function (dt, t) { arm.position.y = 1.0 + .3 * Math.sin(t * 1.2); });
      K.info(K.shadow(st), "Сыдыру машинасы", "Мырыш табақтарын алюминий катодтан механикалық түрде ажыратады.");
      var ind = K.grp(EX + 4.4, 0, 3.4); K.cyl(.7, .7, 1.2, M({ color: 0x5a5550, metalness: .5 }), 0, .6, 0, 24, ind); var mlt = K.cyl(.6, .6, .05, M({ color: 0xd8dce0, emissive: 0x6a5a50, emissiveIntensity: .5, metalness: .8, roughness: .2 }), 0, 1.2, 0, 24, ind); mlt.userData.keep = 1;
      K.info(K.shadow(ind), "Индукциялық пеш", "Катод мырышы балқытылады (қорытпа үшін басқа металдар қосылуы мүмкін).");
      K.pipe([[EX + 4.4, 1.1, 3.9], [EX + 5.4, .6, 3.9], [EX + 5.8, .5, 3.4]], .05, M({ color: 0xd8dce0, metalness: .8 }), "zn", null, .4);
      var ing = K.grp(EX + 7, 0, 3.4); for (var ig = 0; ig < 16; ig++) K.box(.5, .14, .22, M({ color: 0xa8b0b8, metalness: .8, roughness: .35 }), (ig % 2) * .55, .08 + Math.floor(ig / 4) * .16, (Math.floor(ig / 2) % 2) * .26, ing);
      K.info(ing, "Мырыш құймалары", "Мырыш болатты мырыштауға (тоттан қорғау), жез бен қорытпаларға жұмсалады.");
      K.worker(function (t) { var u = .5 + .5 * Math.sin(t * .2); return [EX - 3 + u * 6, 0, -1.9]; }, 0xe86a1c, { title: "Электролизші", text: "Ванналардағы ток пен ерітіндінің температурасын бақылайды." });
      K.worker(function (t) { return [-9.4, 0, 1.8 + .3 * Math.sin(t * .4), 0, 1]; }, 0x2f6db5);
      K.worker(function (t) { return [EX + 3.4, 0, 4.4, Math.PI, 1]; }, 0, { heat: 1, title: "Балқытушы", text: "Мырыштың құйылуын бақылайды." });
      var ht = K.heatTex([[0, "#ff3b30"], [.5, "#ffd60a"], [1, "#ffffff"]]);
      var hb = new T.Mesh(new T.CylinderGeometry(1.25, 1.25, 1.0, 32, 1, true, P0, PL), new T.MeshBasicMaterial({ map: ht, transparent: true, opacity: .35, side: T.DoubleSide, depthWrite: false })); hb.position.set(-11, 1.45, 0); hb.userData.keep = 1; s.add(hb); K.vis([hb], "xray");
      K.xtag("≈1000 °C", [-9.0, 2.0, .6], "#ffb070"); K.xtag("30–35 °C", [EX + 1.8, 1.2, 2.0], "#7ee0f0");
      K.cutPair(cutObs, fullObs);
      return K.done();
    }
  };
  try { (window.X3LIST || []).forEach(function (l) { if (l[0] === "zinc") { l[1] = "Мырыш электролизі"; l[2] = "Күйдіру → шаймалау → тазарту → электролиз"; } }); } catch (e) {}
  X.zinc.v2 = 1;
  /* «Негізгі ақпарат»: сайттың алдыңғы нұсқасындағы (V188) мәтін мен жазулар, жаңа модельде */
  if (window.X3INNER) window.X3INNER("zinc", {"q": "Мырыш электролизбен қалай алынады?", "steps": [{"t": "Мырыш зауыты", "d": "Мырыш көбіне <b>гидрометаллургиялық әдіспен</b> алынады: концентрат күйдіріледі, күкірт қышқылында ерітіледі, ерітінді тазартылып, мырыш <b>электролизбен</b> бөлінеді. Солдан оңға: күйдіру пеші, шаймалау, тазарту, электролиз ванналары, балқыту.", "cam": [0.25, 0.35, 30], "tg": [-1, 2, 0]}, {"t": "Күйдіру", "d": "Мырыш концентраты (сфалерит, <b>ZnS</b>) қайнау қабатты пеште шамамен 950 °C-та күйдіріледі: <b>2ZnS + 3O₂ → 2ZnO + 2SO₂</b>. Бөлінген SO₂ күкірт қышқылы цехына жіберіледі.", "ref": 1}, {"t": "Шаймалау", "d": "Мырыш оксиді күкірт қышқылында ериді: <b>ZnO + H₂SO₄ → ZnSO₄ + H₂O</b>. Ерімеген қалдық тұндырылып, сүзіледі.", "ref": 2}, {"t": "Ерітіндіні тазарту", "d": "Ерітіндідегі мыс пен кадмий мырыш ұнтағымен тұндырылады (цементация): <b>Zn + Cu²⁺ → Zn²⁺ + Cu</b>. Бұл қоспалар қалса, электролиз кезінде мырыш катодқа нашар тұнады.", "ref": 4}, {"t": "Электролиз", "d": "Алюминий <b>катодта</b> мырыш тұнады: <b>Zn²⁺ + 2e⁻ → Zn</b>. Қорғасын <b>анодта</b> су тотығады: <b>2H₂O → O₂ + 4H⁺ + 4e⁻</b>. Түзілген күкірт қышқылы қайтадан шаймалауға жіберіледі.", "ref": 5}, {"t": "Балқыту", "d": "Бір-екі тәулікте катодқа жиналған мырыш парақтары сыпырылып алынады, балқытылып, құймаға құйылады (тазалығы 99,99 %-ға дейін). Мырыш көбіне болатты тоттан қорғау үшін (мырыштау) қолданылады.", "ref": 7}], "labels": [{"p": [-11, 3, 0], "t": "2ZnS + 3O₂ → 2ZnO + 2SO₂", "u": "қайнау қабатты пеш, ~950 °C", "o": [-110, -30], "s": [0, 1], "hot": 1}, {"p": [-6.5, 1.6, 0], "t": "ZnO + H₂SO₄ → ZnSO₄ + H₂O", "u": "шаймалау, ~60–80 °C", "o": [-60, -60], "s": [0, 2], "hot": 1}, {"p": [0, 1.6, 0], "t": "Zn + Cu²⁺ → Zn²⁺ + Cu", "u": "цементация", "o": [40, -70], "s": [0, 3], "hot": 1}, {"p": [5.5, 1.3, 1.5], "t": "Zn²⁺ + 2e⁻ → Zn", "u": "катод (Al), ~35–40 °C", "o": [60, -50], "s": [0, 4], "hot": 1}, {"p": [6.5, 1.3, 1.5], "t": "2H₂O → O₂ + 4H⁺ + 4e⁻", "u": "анод (Pb)", "o": [-100, -40], "s": [4], "hot": 1}, {"p": [13, 0.5, 3.4], "t": "Мырыш құймалары", "u": "99,99 % Zn", "o": [60, 10], "s": [0, 5]}]});
  setTimeout(function () { var c = window.X3CUR; if (c && c.key === "zinc" && !c.v2 && c.box && c.box.isConnected && typeof window.chbRR === "function") window.chbRR(); }, 0);
})();
/* chembilim · 3D түсіндірме: «Кәріз суын тазарту» (V203, нөлден жаңа, X3K + X3PROC)
   Тазарту станциясы: кәріз коллекторы → тор (тырма қозғалады) → құм ұстағыш → бастапқы тұндырғыш (айналмалы көпір-қырғыш) →
   аэротенк (кесінді: ауа таратқыштар, көпіршік, белсенді лай үлпектері) → қайталама тұндырғыш → қайтарылатын лай сорғысы →
   УК залалсыздандыру арнасы → өзен; лай → қойылтқыш → метантенк → биогаз ұстағыш, алау. Жұмысшылар.
   Дереккөз: Wikipedia «Activated sludge». */
(function () {
  var X = window.X3D, H = window.X3H; if (!X || !H || !window.THREE || !window.X3K) return;
  var old = X.kariz || {};
  function fr(lead, rows) { return lead + '<span class="x3-fr">' + rows.map(function (r) { return "<i>" + r[0] + "</i><b>" + r[1] + "</b>"; }).join("") + "</span>"; }
  var WY = .75; /* су деңгейі */
  var jr = old.journey ? JSON.parse(JSON.stringify(old.journey)) : null;
  if (jr) jr.path = [[-17, .7, 0], [-14.6, .7, 0], [-13.2, .7, 0], [-11.6, .7, 0], [-10, .7, 0], [-8.6, .7, 0], [-7, .7, 0], [-5.4, .7, 0], [-3.6, .7, 0], [-2.0, .7, .4], [-.6, .7, 0], [.8, .7, -.4], [2.2, .7, 0], [3.8, .7, 0], [5.6, .7, 0], [7.4, .7, 0], [9.0, .7, 0], [10.4, .7, 0], [11.6, .6, 0], [13.2, .55, 0], [14.6, .5, 0], [16, .45, 0]];

  X.kariz = {
    q: "Кәріз суын тазарту", theme: "warm", bg: ["#26302e", "#070909"], fov: 34, exposure: 1.0, dmin: 1.4, dmax: 64,
    mode0: "ext", free: { az: .2, el: .5, d: 40, tg: [0, 0, 0], bx: [-20, 20], bz: [-12, 10], by: [0, 8] },
    kz: old.kz, micro: old.micro, journey: jr,
    tags: [
      { p: [-16, .8, 0], t: "Кәріз суы", u: "органика, құм, N, P, микробтар", c: "#8a7a5a" },
      { p: [-13.2, 1.2, 0], t: "Тор", u: "ірі қоқыс ұсталады", c: "#9aa0a6" },
      { p: [-10.2, .9, 0], t: "Құм ұстағыш", u: "құм шөгеді", c: "#c8b080" },
      { p: [-6.2, .9, 0], t: "Бастапқы тұндырғыш", u: "лай шөгеді, май алынады", c: "#8a8a70" },
      { p: [0, .9, 0], t: "Аэротенк", u: "ауа + белсенді лай · O₂ ≈2 мг/л", c: "#7ec8a0" },
      { p: [6.4, .9, 0], t: "Қайталама тұндырғыш", u: "үлпектер шөгеді", c: "#7ec8f0" },
      { p: [10.6, 1.0, 0], t: "УК залалсыздандыру", u: "микробтар жойылады", c: "#b08aff" },
      { p: [15, .5, 0], t: "Өзенге", u: "тазартылған су", c: "#5ab0ff" },
      { p: [-4, 3.2, -6.4], t: "Метантенк", u: "лай шіриді → биогаз CH₄", c: "#c8a060" },
      { p: [0, 2.2, -6.4], t: "Газ ұстағыш", u: "биогаз", c: "#e0e0e0" }
    ],
    steps: [
      { t: "Кәріз суы келеді", d: fr("Үйлер мен кәсіпорындардан шыққан су коллектор құбырымен станцияға ағады.", [["Құрамы", "қоқыс, құм, органикалық заттар, азот пен фосфор қосылыстары, микробтар"], ["Мақсат", "суды өзенге зиянсыз күйде қайтару"], ["Тізбек", "механикалық → биологиялық → залалсыздандыру"]]), cam: [-.45, .3, 12], tg: [-14.5, .5, 0], hl: [[-16, 0, 1.4]], fl: ["raw"] },
      { t: "Тор: ірі қоқыс", d: fr("Су темір тордан өтеді: пластик, шүберек, қағаз сияқты ірі заттар ұсталады.", [["Тазалау", "қозғалмалы тырма торды үнемі тазалап тұрады"], ["Қоқыс", "контейнерге жиналып, полигонға әкетіледі"], ["Неге", "сорғылар мен құбырлар бітелмеуі керек"]]), cam: [-.2, .3, 8], tg: [-13.2, .8, 0], hl: [[-13.2, 0, 1.4]], fl: ["raw"] },
      { t: "Құм ұстағыш", d: fr("Ұзын арнада су баяулайды: ауыр құм мен ұсақ тастар түбіне шөгеді.", [["Шығару", "түбінен сорғымен алынады"], ["Неге", "құм сорғыларды тоздырады, резервуарларды толтырады"], ["Органика", "жеңіл — сумен әрі қарай кетеді"]]), cam: [-.1, .35, 9], tg: [-10.2, .5, 0], hl: [[-10.2, 0, 2.0]], fl: ["raw"] },
      { t: "Бастапқы тұндырғыш", d: fr("Үлкен дөңгелек резервуарда су баяу ағады.", [["Шөгеді", "ауыр органикалық бөлшектер — бастапқы лай"], ["Қырғыш", "айналмалы көпір лайды ортаға жинайды"], ["Май", "беттен сыпырылып алынады"]]), cam: [-.05, .45, 11], tg: [-6.2, .5, 0], hl: [[-6.2, 0, 3.0]], fl: ["raw", "sl"] },
      { t: "Аэротенк: бактериялар", d: fr("Ең маңызды кезең. Түбіндегі таратқыштардан ауа үрленеді, ал <b>белсенді лай</b> бактериялары еріген органиканы жейді.", [["Оттек", "суда ≈2 мг/л ұсталады"], ["Реакция (жеңілдетілген)", "органика + O₂ → CO₂ + H₂O + жаңа бактериялар"], ["Үлпектер", "бактериялар топтасып, үлпек (флок) түзеді"]]), cam: [.0, .3, 9], tg: [0, .5, 0], band: [[0, WY, 0x7ec8a0, 0, .8, 2.4]], fl: ["air", "mix"] },
      { t: "Азот пен фосфор", d: fr("Бактериялар азот пен фосфорды да судан алады.", [["Нитрификация (аэробты)", "NH₄⁺ + 2O₂ → NO₃⁻ + 2H⁺ + H₂O"], ["Денитрификация (оттексіз)", "нитрат азот газына (N₂) айналып, ауаға кетеді"], ["Фосфор", "арнайы бактериялар фосфатты жасушасына жинап, лаймен бірге шөгеді"], ["Лай жасы", "нитрификацияда ≈8–12 тәулік"]]), cam: [.1, .25, 8], tg: [1.2, .5, .6], band: [[0, WY, 0x9ad070, 1.2, .8, 2.0]], fl: ["mix"] },
      { t: "Қайталама тұндырғыш", d: fr("Бактерия үлпектері шөгеді, мөлдір су беттен ағып кетеді.", [["Қайтарылатын лай", "бір бөлігі аэротенкке қайтарылады — бактерия азаймасын"], ["Артық лай", "қойылтқышқа, сосын метантенкке"], ["Су", "енді мөлдір"]]), cam: [.1, .45, 11], tg: [6.4, .5, 0], hl: [[6.4, 0, 3.0]], fl: ["clean", "ras"] },
      { t: "Залалсыздандыру және өзенге", d: fr("Соңында ультракүлгін сәуле қалған микробтарды жояды.", [["УК шамдар", "су арнасына батырылған"], ["Өзенге", "тазартылған су өзенге не жинақтауышқа"], ["Қайта пайдалану", "су тапшы жерде — суаруға, өнеркәсіпке"]]), cam: [.25, .3, 10], tg: [12, .4, 0], hl: [[10.6, 0, 1.6]], fl: ["clean"] },
      { t: "Лай → биогаз", d: fr("Лай оттексіз метантенкте шіриді.", [["Өнім", "биогаз — негізінен метан CH₄"], ["Пайдасы", "станцияның өзіне жылу мен электр"], ["Қалдық", "сусыздандырылған лай — тыңайтқыш не көмуге"]]), cam: [.15, .3, 13], tg: [-2.5, 1.6, -6], hl: [[-4, -6.4, 2.0], [0, -6.4, 1.6]], fl: ["sl", "gas"] }
    ],
    labels: [
      { p: [-16, .8, 0], t: "Коллектор", u: "кәріз суы", o: [-40, -40], s: [0] },
      { p: [-13.2, 1.2, 0], t: "Тор", u: "", o: [-40, -40], s: [1] },
      { p: [-13.2, 1.6, .5], t: "Тырма", u: "торды тазалайды", o: [60, -40], s: [1] },
      { p: [-10.2, .3, 0], t: "Құм шөгеді", u: "", o: [60, 30], s: [2] },
      { p: [-6.2, 1.1, 0], t: "Көпір-қырғыш", u: "айналады", o: [60, -40], s: [3] },
      { p: [-6.2, .2, .4], t: "Бастапқы лай", u: "", o: [-70, 30], s: [3] },
      { p: [0, .2, 1.6], t: "Ауа таратқыштар", u: "көпіршік", o: [-80, 30], s: [4] },
      { p: [0, .5, 1.6], t: "Белсенді лай", u: "бактерия үлпектері", o: [80, -20], s: [4] },
      { p: [1.2, .5, 1.6], t: "NH₄⁺ → NO₃⁻", u: "нитрификация", o: [80, -20], s: [5] },
      { p: [6.4, 1.1, 0], t: "Көпір-қырғыш", u: "", o: [60, -40], s: [6] },
      { p: [4.2, .4, 3.2], t: "Қайтарылатын лай", u: "→ аэротенк", o: [-60, 30], s: [6] },
      { p: [10.6, .9, 0], t: "УК шамдар", u: "", o: [-40, -40], s: [7] },
      { p: [15, .5, 0], t: "Өзен", u: "", o: [40, -40], s: [7] },
      { p: [-4, 3.2, -6.4], t: "Метантенк", u: "оттексіз шіру", o: [-60, -30], s: [8] },
      { p: [3.2, 3.2, -6.4], t: "Алау", u: "артық биогаз", o: [60, -30], s: [8] }
    ],
    build: function (ctx) {
      var S = X.kariz, K = window.X3K(ctx, S, { scol: { raw: 0x9a8a60, sl: 0x7a6040, air: 0xeaf6ff, mix: 0x7ec8a0, clean: 0x6ab0ff, ras: 0x8a7040, gas: 0xf0e0a0 }, shadow: [-22, 22, 14, -14], floorC: 0x6f7a6c });
      var T = K.T, s = K.s, M = K.M, rep2 = K.rep2, rnd = K.rnd, mt = K.m, P0 = K.P0, PL = K.PL;
      var cutObs = [], fullObs = [], conc = mt.conc;
      function water(col, op) { return M({ color: col, transparent: true, opacity: op || .78, roughness: .08, metalness: .1 }); }
      var dirty = water(0x6a6040), mid = water(0x6a8a70), clean = water(0x5a8aa8, .7);
      /* ===== Коллектор, тор ===== */
      K.pipe([[-19, .6, 0], [-15.2, .6, 0]], .35, M({ color: 0x5a5a58, roughness: .8 }), "raw");
      var ch = K.grp(-13.2, 0, 0); K.box(3.4, .9, .2, conc, 0, .45, -.7, ch); K.box(3.4, .9, .2, conc, 0, .45, .7, ch); K.box(3.4, .1, 1.4, conc, 0, .05, 0, ch); K.box(3.2, .04, 1.2, dirty, 0, WY - .1, 0, ch);
      var scr = K.grp(0, 0, 0, ch); for (var b = 0; b < 12; b++) { var bar = K.box(.03, 1.3, .03, mt.steel, 0, .6, -.55 + b * .1, scr); bar.rotation.z = .5; }
      var rake = K.box(.1, .1, 1.2, mt.yel, -.2, .4, 0, ch); K.frame(function (dt, t) { var u = (t * .2) % 1; rake.position.set(-.3 + u * .7, .2 + u * 1.2, 0); });
      K.box(.8, .6, .8, M({ color: 0x4a7a5a, metalness: .3 }), 1.0, .3, 1.4, ch); K.info(K.shadow(ch), "Тор", "Ірі қоқысты ұстайды. Тырма торды жоғары қарай тазалап, қоқысты контейнерге төгеді.");
      /* ===== Құм ұстағыш ===== */
      var gc = K.grp(-10.2, 0, 0); K.box(3.6, .9, .2, conc, 0, .45, -.7, gc); K.box(3.6, .9, .2, conc, 0, .45, .7, gc); K.box(3.6, .1, 1.4, conc, 0, .05, 0, gc);
      var sand = K.box(3.4, .12, 1.2, M({ color: 0xc8b080, roughness: 1, map: rep2(H.texConcrete(), 3, 1) }), 0, .16, 0, gc); K.box(3.4, .04, 1.2, dirty, 0, WY - .1, 0, gc);
      K.info(K.shadow(gc), "Құм ұстағыш", "Су баяулағанда ауыр құм түбіне шөгеді.");
      K.pipe([[-8.4, .6, 0], [-7.8, .6, 0], [-7.2, .6, 0]], .2, conc, "raw");
      /* ===== Тұндырғыштар (дөңгелек, көпір-қырғыш) ===== */
      function clarifier(x, wm, name, txt) {
        var g = K.grp(x, 0, 0), R = 2.8;
        var wall = new T.Mesh(new T.CylinderGeometry(R, R, 1.0, 64, 1, true), conc); wall.position.y = .5; g.add(wall); var rim = new T.Mesh(new T.TorusGeometry(R, .08, 8, 64), conc); rim.rotation.x = Math.PI / 2; rim.position.y = 1.0; g.add(rim);
        K.cyl(R, R, .08, conc, 0, .04, 0, 48, g);
        var w = K.cyl(R - .05, R - .05, .04, wm, 0, WY, 0, 64, g); w.userData.keep = 1;
        var cone = new T.Mesh(new T.ConeGeometry(1.0, .4, 32, 1, true), M({ color: 0x5a4a30, roughness: 1, side: T.DoubleSide })); cone.rotation.x = Math.PI; cone.position.y = .25; g.add(cone);
        K.cyl(.35, .35, 1.2, conc, 0, .6, 0, 24, g);
        var br = K.grp(0, 1.15, 0, g); K.box(R * 2 - .2, .12, .5, mt.steel, R / 2 - .1, 0, 0, br); var rl = K.box(R - .1, .4, .04, mt.yel, R / 2, .25, .24, br); K.box(.06, .8, 1.2, mt.steel, R - .5, -.4, 0, br); K.spin(br, "y", .12);
        K.info(K.shadow(g), name, txt); return g;
      }
      clarifier(-6.2, dirty, "Бастапқы тұндырғыш", "Су баяу ағып, ауыр органикалық бөлшектер шөгеді. Айналмалы көпір лайды ортадағы шұңқырға жинайды, майды беттен сыпырады.");
      K.pipe([[-3.4, .6, 0], [-2.6, .6, 0]], .2, conc, "raw");
      /* ===== Аэротенк (кесінді) ===== */
      var ae = K.grp(0, 0, .8), AL = 5.0, AW = 3.0;
      K.box(AL, .1, AW, conc, 0, .05, 0, ae); K.box(AL, 1.0, .2, conc, 0, .5, -AW / 2, ae); [-AL / 2, AL / 2].forEach(function (x) { K.box(.2, 1.0, AW, conc, x, .5, 0, ae); });
      var aeF = K.box(AL, 1.0, .2, conc, 0, .5, AW / 2, ae); fullObs.push(aeF);
      K.box(.2, 1.0, AW, conc, 0, .5, 0, ae);
      var aw = K.box(AL - .3, WY - .1, AW - .3, mid, 0, (WY + .1) / 2, 0, ae); aw.userData.thin = 1; cutObs.push(aw); var awTop = K.box(AL - .3, .02, AW - .3, mid, 0, WY, 0, ae); fullObs.push(awTop);
      K.info(aw, "Белсенді лай қоспасы", "Су + бактериялар үлпектері. Ауа үнемі араластырып, оттек береді (≈2 мг/л).");
      var difM = M({ color: 0xd8dce0, roughness: .5 }); for (var dx = -2; dx <= 2; dx += .5) { K.box(.06, .06, AW - .5, mt.steel, dx, .15, 0, ae); for (var dz = -1.0; dz <= 1.01; dz += .5) K.cyl(.08, .08, .04, difM, dx, .2, dz, 12, ae); }
      K.info(ae, "Аэротенк", "Түбіндегі таратқыштардан ауа көпіршік болып шығады. Бактериялар еріген органиканы жейді, аммонийді нитратқа айналдырады.");
      K.shadow(ae);
      var blw = K.grp(-1.0, 0, -2.6); K.box(1.4, .9, .9, M({ color: 0x3f6fa8, metalness: .4 }), 0, .45, 0, blw); K.info(blw, "Ауа үрлеуіштер", "Аэротенкке ауа айдайды.");
      K.pipe([[-.3, .7, -2.6], [.0, 1.3, -2.6], [.0, 1.3, -.8], [0, .2, -.6]], .1, mt.steel, "air");
      /* көпіршіктер мен үлпектер */
      var BN = 260, bub = H.pts(BN, .06, ctx.glow, true); bub.userData.keep = 1; s.add(bub); var BD = []; for (var i = 0; i < BN; i++) BD.push({ k: rnd(i * 1.7), x: -2.1 + rnd(i + 3) * 4.2, z: .8 - 1.2 + rnd(i + 5) * 2.4 });
      var bc = bub.geometry.attributes.color.array; for (var q = 0; q < BN; q++) { bc[q * 3] = .85; bc[q * 3 + 1] = .95; bc[q * 3 + 2] = 1; } bub.geometry.attributes.color.needsUpdate = true;
      var FN = 140, flc = new T.InstancedMesh(new T.DodecahedronGeometry(.05, 0), M({ color: 0x6a5030, roughness: 1 }), FN), FD = [], mF = new T.Matrix4(); for (var f = 0; f < FN; f++) FD.push({ x: -2.1 + rnd(f * 2.9) * 4.2, y: .2 + rnd(f + 4) * .5, z: .8 - 1.2 + rnd(f + 8) * 2.4, p: rnd(f + 12) * 6.28 }); flc.userData.keep = 1; s.add(flc);
      K.vis([bub, flc], "real xray bp");
      K.frame(function (dt, t) {
        if (!bub.visible) return; var pp = bub.geometry.attributes.position.array; for (var i = 0; i < BN; i++) { var d = BD[i]; d.k += dt * .6; if (d.k > 1) d.k -= 1; pp[i * 3] = d.x + .03 * Math.sin(t * 6 + i); pp[i * 3 + 1] = .2 + d.k * (WY - .2); pp[i * 3 + 2] = d.z; } bub.geometry.attributes.position.needsUpdate = true;
        for (var j = 0; j < FN; j++) { var e = FD[j]; mF.makeTranslation(e.x + .15 * Math.sin(t * .6 + e.p), e.y + .08 * Math.sin(t * .9 + e.p), e.z + .15 * Math.cos(t * .5 + e.p)); flc.setMatrixAt(j, mF); } flc.instanceMatrix.needsUpdate = true;
      });
      K.pipe([[2.6, .6, .8], [3.6, .6, .4]], .2, conc, "mix");
      clarifier(6.4, clean, "Қайталама тұндырғыш", "Белсенді лай үлпектері шөгеді, мөлдір су шеттегі науаға ағады.");
      K.pipe([[6.4, .25, 2.0], [5.0, .25, 3.2], [2.6, .25, 3.2], [1.8, .4, 2.2]], .1, M({ color: 0x8a7040 }), "ras", null, .5);
      var rasP = K.box(.6, .5, .6, M({ color: 0x3f6fa8 }), 4.2, .25, 3.2); s.add(rasP); K.info(rasP, "Қайтарылатын лай сорғысы", "Шөккен лайдың бір бөлігін аэротенкке қайтарады.");
      K.pipe([[9.2, .6, 0], [9.6, .6, 0]], .18, conc, "clean");
      /* ===== УК арнасы ===== */
      var uv = K.grp(10.6, 0, 0); K.box(2.4, .9, .2, conc, 0, .45, -.6, uv); K.box(2.4, .9, .2, conc, 0, .45, .6, uv); K.box(2.4, .1, 1.2, conc, 0, .05, 0, uv); K.box(2.2, .04, 1.0, clean, 0, WY - .1, 0, uv);
      var lamps = []; for (var l = 0; l < 6; l++) { var lm = K.cyl(.035, .035, .9, M({ color: 0xd8c8ff, emissive: 0x8a5aff, emissiveIntensity: 2 }), -.8 + l * .32, .45, 0, 8, uv); lm.rotation.x = Math.PI / 2; lamps.push(lm); var gl = H.glowSprite(ctx, 0x9a6aff, .9, .45); gl.position.set(-.8 + l * .32, .45, 0); uv.add(gl); }
      K.info(K.shadow(uv), "УК залалсыздандыру", "Суға батырылған ультракүлгін шамдар қалған микробтардың ДНҚ-сын бұзады.");
      K.pipe([[11.8, .5, 0], [13.4, .45, 0], [14.2, .3, 0]], .2, conc, "clean");
      var river = new T.Mesh(new T.PlaneGeometry(4, 18), M({ color: 0x3a7aa8, transparent: true, opacity: .8, roughness: .05, metalness: .2 })); river.rotation.x = -Math.PI / 2; river.position.set(16.2, .06, 0); s.add(river); K.info(river, "Өзен", "Тазартылған су өзенге не жинақтауышқа жіберіледі.");
      /* ===== Лай желісі: метантенк, газ ұстағыш, алау ===== */
      K.pipe([[-6.2, .2, -2.8], [-6.2, .2, -5.0], [-4.8, .3, -5.6]], .1, M({ color: 0x7a6040 }), "sl", null, .4);
      var dg = K.grp(-4, 0, -6.4); var dgw = K.cyl(1.6, 1.6, 3.2, M({ color: 0xc8b890, roughness: .7, map: rep2(H.texConcrete(), 2, 2) }), 0, 1.6, 0, 40, dg); var dgd = new T.Mesh(new T.SphereGeometry(1.6, 32, 10, 0, Math.PI * 2, 0, Math.PI / 2), M({ color: 0xb0a080, roughness: .7 })); dgd.scale.y = .4; dgd.position.y = 3.2; dg.add(dgd);
      K.info(K.shadow(dg), "Метантенк", "Лай оттексіз, жылы ортада бактериялармен шіриді — биогаз (CH₄ + CO₂) бөлінеді.");
      K.pipe([[-4, 3.8, -6.4], [-4, 4.2, -6.4], [0, 4.2, -6.4], [0, 2.6, -6.4]], .08, mt.steel, "gas", null, .6);
      var gh = K.grp(0, 0, -6.4); var ghb = new T.Mesh(new T.SphereGeometry(1.3, 32, 16), M({ color: 0xe8e8e4, roughness: .6 })); ghb.position.y = 1.4; ghb.scale.y = .85; gh.add(ghb); K.info(K.shadow(gh), "Газ ұстағыш", "Биогаз жиналады; оны жылу мен электр алуға жағады.");
      K.pipe([[1.2, 1.4, -6.4], [3.2, 1.4, -6.4], [3.2, 3.2, -6.4]], .06, mt.steel, "gas", null, .5);
      var fl2 = H.glowSprite(ctx, 0xffa040, 1.2, .9); fl2.position.set(3.2, 3.5, -6.4); s.add(fl2); K.smoke(3.2, 4.1, -6.4, { n: 12, op: .28, h: 2.2, size: .5, spread: .7, drift: .4, col: 0xbdb8b0 }); K.vis([fl2], "ext real"); K.frame(function (dt, t) { var q = 1 + .2 * Math.sin(t * 9); fl2.scale.set(q, 1.4 * q, 1); });
      K.worker(function (t) { var u = .5 + .5 * Math.sin(t * .15); return [-14 + u * 24, 0, 3.4]; }, 0xe86a1c, { title: "Оператор", text: "Станцияны аралап, судың түсін, иісін, оттек мөлшерін тексереді." });
      K.worker(function (t) { return [1.8, 0, -1.2 + .2 * Math.sin(t * .4), 0, 1]; }, 0x2f6db5, { title: "Зертханашы", text: "Аэротенктен сынама алып, оттек пен лай мөлшерін өлшейді." });
      K.worker(function (t) { var a = t * .12; return [6.4 + 3.2 * Math.cos(a), 0, 3.2 * Math.sin(a)]; }, 0xe86a1c);
      /* Рентген: оттек мөлшері (аэротенкте) */
      var ht = K.heatTex([[0, "#3d7bff"], [1, "#7ee0b8"]]);
      var hb = new T.Mesh(new T.BoxGeometry(AL - .4, WY - .1, AW - .4), new T.MeshBasicMaterial({ map: ht, transparent: true, opacity: .35, depthWrite: false })); hb.position.set(0, (WY + .1) / 2, .8); hb.userData.keep = 1; s.add(hb); K.vis([hb], "xray");
      K.xtag("O₂ ≈ 2 мг/л", [0, 1.6, .8], "#7ee0b8");
      K.cutPair(cutObs, fullObs);
      return K.done();
    }
  };
  try { (window.X3LIST || []).forEach(function (l) { if (l[0] === "kariz") { l[1] = "Кәріз суын тазарту"; l[2] = "Тор, тұндырғыш, аэротенк, УК, биогаз"; } }); } catch (e) {}
  X.kariz.v2 = 1;
  /* «Негізгі ақпарат»: сайттың алдыңғы нұсқасындағы (V188) мәтін мен жазулар, жаңа модельде */
  if (window.X3INNER) window.X3INNER("kariz", {"q": "Кәріз суы қалай тазартылады?", "steps": [{"t": "Кәріз суы келеді", "d": "Үйлер мен зауыттардан шыққан су құбырлармен тазарту станциясына ағады. Онда қоқыс, құм, органикалық заттар (тамақ қалдығы, сабын), азот пен фосфор қосылыстары және микробтар бар.", "cam": [0.2, 0.5, 46], "tg": [0, 0, 0]}, {"t": "Тор: ірі қоқыс", "d": "Алдымен су <b>темір тордан</b> өтеді: пластик, шүберек, қағаз сияқты ірі заттар ұсталып, механикалық түрде алынады.", "ref": 1}, {"t": "Құм ұстағыш", "d": "Ұзын арнада су <b>баяулайды</b>: ауыр құм мен ұсақ тастар түбіне шөгеді. Олар сорғылармен түбінен шығарылады.", "ref": 2}, {"t": "Бастапқы тұндырғыш", "d": "Үлкен дөңгелек резервуарда су бірнеше сағат тұрады. Ауыр органикалық бөлшектер <b>лай</b> болып шөгеді, оны айналмалы қырғыш ортаға жинайды. Майлар беттен алынады.", "ref": 3}, {"t": "Аэротенк: бактериялар жұмыс істейді", "d": "Ең маңызды кезең. Суға <b>ауа үрленеді</b>, ал «белсенді лайдағы» бактериялар еріген органикалық заттарды оттекпен тотықтырып, CO₂ мен суға айналдырады. Аммоний (NH₄⁺) нитратқа (NO₃⁻) дейін тотығады.", "ref": 4}, {"t": "Қайталама тұндырғыш", "d": "Бактерия үлпектері шөгеді. Олардың бір бөлігі қайтадан аэротенкке қайтарылады, артығы лай ретінде шығарылады. Су енді мөлдір.", "ref": 6}, {"t": "Залалсыздандыру және өзенге", "d": "Соңында <b>ультракүлгін сәуле</b> (немесе хлор) қалған микробтарды жояды. Тазартылған су өзенге не жинақтауышқа жіберіледі, ал лайдан шірітуші резервуарда <b>биогаз (CH₄)</b> алынады.", "ref": 7}], "labels": [{"p": [-16, 0.8, 0], "t": "Кәріз құбыры", "u": "ластанған су", "o": [-40, -40], "s": [1]}, {"p": [-13.2, 1.2, 0], "t": "Тор", "u": "ірі қоқыс ұсталады", "o": [-60, -30], "s": [1]}, {"p": [-10.2, 0.3, 0], "t": "Құм ұстағыш", "u": "құм шөгеді", "o": [-30, -50], "s": [2]}, {"p": [-6.2, 0.9, 0], "t": "Бастапқы тұндырғыш", "u": "лай шөгеді", "o": [-40, -50], "s": [0, 3]}, {"p": [0, 0.9, 0], "t": "Аэротенк", "u": "ауа + бактериялар", "o": [40, -50], "s": [0, 4]}, {"p": [6.4, 0.9, 0], "t": "Қайталама тұндырғыш", "u": "үлпектер шөгеді", "o": [40, -50], "s": [0, 5]}, {"p": [10.6, 0.9, 0], "t": "УК сәуле", "u": "залалсыздандыру", "o": [40, -40], "s": [6]}, {"p": [-4, 3.2, -6.4], "t": "Лай шірітуші", "u": "биогаз CH₄", "o": [60, -30], "s": [6]}, {"p": [15, 0.5, 0], "t": "Өзен", "u": "таза су", "o": [40, 20], "s": [0, 6]}]});
  setTimeout(function () { var c = window.X3CUR; if (c && c.key === "kariz" && !c.v2 && c.box && c.box.isConnected && typeof window.chbRR === "function") window.chbRR(); }, 0);
})();
