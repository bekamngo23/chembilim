/* chembilim · 3D зертхана (V207+): локациялар — толық жабық бөлмелер.
   Үстел (кесте, тартпалар, сөре) бұрынғы l3buildRoom-нан алынады; қабырға/еден/төбе осында салынады.
   Қабырғалар тек ішке қарайды (бір жақты) — камера қай жақтан қараса да бос шет көрінбейді. */
(function boot(n) {
  if (window.LAB3D) return;
  if (typeof window.l3buildRoom !== "function" || !window.THREE) { if ((n || 0) < 400) setTimeout(function () { boot((n || 0) + 1); }, 50); return; }
  window.LAB3D = 1;
  var T = window.THREE, ORIG = window.l3buildRoom;
  var FL = -3.2, CE = 5.4, XW = 9.5, ZB = -2.0, ZF = 40;
  function C(h) { var c = new T.Color(h); try { if (typeof window.l3c === "function") return window.l3c(h); } catch (e) {} if (c.convertSRGBToLinear) c.convertSRGBToLinear(); return c; }
  function tex(w, h, fn, rx, ry) { var cv = document.createElement("canvas"); cv.width = w; cv.height = h; var g = cv.getContext("2d"); fn(g, w, h); var t = new T.CanvasTexture(cv); if ("colorSpace" in t) t.colorSpace = T.SRGBColorSpace || "srgb"; else t.encoding = T.sRGBEncoding; t.anisotropy = 8; if (rx) { t.wrapS = t.wrapT = T.RepeatWrapping; t.repeat.set(rx, ry || rx); } return t; }
  function rn(i) { var x = Math.sin(i * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); }
  function noise(g, w, h, a, n) { for (var i = 0; i < (n || 4000); i++) { g.fillStyle = "rgba(0,0,0," + (Math.random() * a).toFixed(3) + ")"; g.fillRect(Math.random() * w, Math.random() * h, 1 + Math.random() * 2, 1 + Math.random() * 2); } }
  function M(o) { var m = new T.MeshStandardMaterial(o); if (o.color != null && typeof o.color === "number") m.color = C(o.color); if (o.emissive != null && typeof o.emissive === "number") m.emissive = C(o.emissive); return m; }
  function box(w, h, d, m, x, y, z, g) { var o = new T.Mesh(new T.BoxGeometry(w, h, d), m); o.position.set(x, y, z); o.castShadow = o.receiveShadow = true; g.add(o); return o; }
  function plane(w, h, m, x, y, z, ry, rx, g) { var o = new T.Mesh(new T.PlaneGeometry(w, h), m); o.position.set(x, y, z); o.rotation.set(rx || 0, ry || 0, 0); o.receiveShadow = true; g.add(o); return o; }
  function roomShell(g, s) {
    /* еден, төбе, 4 қабырға — бәрі ішке қарайды */
    var fl = plane(XW * 2, ZF - ZB, s.floor, 0, FL, (ZB + ZF) / 2, 0, -Math.PI / 2, g); fl.userData.floor = 1;
    plane(XW * 2, ZF - ZB, s.ceil, 0, CE, (ZB + ZF) / 2, 0, Math.PI / 2, g);
    plane(XW * 2, CE - FL, s.back, 0, (CE + FL) / 2, ZB - .02, 0, 0, g);
    plane(ZF - ZB, CE - FL, s.left, -XW, (CE + FL) / 2, (ZB + ZF) / 2, Math.PI / 2, 0, g);
    plane(ZF - ZB, CE - FL, s.right, XW, (CE + FL) / 2, (ZB + ZF) / 2, -Math.PI / 2, 0, g);
    plane(XW * 2, CE - FL, s.back, 0, (CE + FL) / 2, ZF, Math.PI, 0, g);
    /* плинтус */
    var sk = M({ color: s.skirt || 0x8a9399, roughness: .6 });
    box(XW * 2, .16, .04, sk, 0, FL + .08, ZB + .01, g); box(.04, .16, ZF - ZB, sk, -XW + .02, FL + .08, (ZB + ZF) / 2, g); box(.04, .16, ZF - ZB, sk, XW - .02, FL + .08, (ZB + ZF) / 2, g);
  }
  /* --- ортақ заттар --- */
  function windowOn(g, x, z, w, h, y, side, frame, sky) {
    var gr = new T.Group(); gr.position.set(x, y, z); gr.rotation.y = side * Math.PI / 2; g.add(gr);
    var fm = M({ color: frame, roughness: .5, metalness: .3 });
    plane(w, h, new T.MeshBasicMaterial({ map: tex(256, 256, function (c, W, H) { var gg = c.createLinearGradient(0, 0, 0, H); gg.addColorStop(0, sky[0]); gg.addColorStop(.7, sky[1]); gg.addColorStop(1, sky[2]); c.fillStyle = gg; c.fillRect(0, 0, W, H); c.fillStyle = "rgba(255,255,255,.5)"; for (var i = 0; i < 5; i++) { c.beginPath(); c.ellipse(rn(i) * W, 30 + rn(i + 9) * 70, 40 + rn(i + 3) * 40, 10 + rn(i + 4) * 8, 0, 0, 6.3); c.fill(); } c.fillStyle = sky[3] || "rgba(60,90,70,.6)"; for (var k = 0; k < W; k += 6) { var hh = 20 + Math.sin(k * .05) * 8 + rn(k) * 12; c.fillRect(k, H - hh, 6, hh); } }) }), 0, 0, .01, 0, 0, gr);
    box(w + .16, .08, .12, fm, 0, h / 2 + .04, .04, gr); box(w + .16, .12, .2, fm, 0, -h / 2 - .06, .08, gr); box(.08, h, .12, fm, -w / 2 - .04, 0, .04, gr); box(.08, h, .12, fm, w / 2 + .04, 0, .04, gr); box(.05, h, .08, fm, 0, 0, .04, gr); box(w, .05, .08, fm, 0, h * .18, .04, gr);
    return gr;
  }
  function periodicPoster(w, h, dark) {
    var t = tex(1024, 600, function (c, W, H) {
      c.fillStyle = dark ? "#121a24" : "#fbfbf8"; c.fillRect(0, 0, W, H);
      c.fillStyle = dark ? "#e8f0f8" : "#1c2a36"; c.font = "700 34px system-ui,sans-serif"; c.textAlign = "center"; c.fillText("Химиялық элементтердің периодтық жүйесі", W / 2, 46);
      var cols = { s: "#f28b82", p: "#fbbc04", d: "#8ab4f8", f: "#c58af9", n: "#81c995" }, cw = (W - 40) / 18, ch = (H - 120) / 9;
      var rows = [[1, 18], [1, 2, 13, 14, 15, 16, 17, 18], [1, 2, 13, 14, 15, 16, 17, 18]], z = 1;
      function cell(r, col, blk) { var x = 20 + (col - 1) * cw, y = 70 + r * ch; c.fillStyle = cols[blk]; c.globalAlpha = .85; c.fillRect(x + 1.5, y + 1.5, cw - 3, ch - 3); c.globalAlpha = 1; c.fillStyle = "#14202a"; c.font = "600 " + Math.round(ch * .32) + "px system-ui"; c.fillText(String(z), x + cw / 2, y + ch * .45); z++; }
      for (var r = 0; r < 7; r++) { var cs = r === 0 ? [1, 18] : r < 3 ? [1, 2, 13, 14, 15, 16, 17, 18] : null; if (cs) cs.forEach(function (cc) { cell(r, cc, cc <= 2 ? "s" : "p"); }); else { for (var k = 1; k <= 18; k++) { if (r >= 5 && k === 3) { cell(r, k, "f"); z += 14; continue; } cell(r, k, k <= 2 ? "s" : k <= 12 ? "d" : "p"); } } }
      for (var rr = 0; rr < 2; rr++) for (var k2 = 0; k2 < 14; k2++) { var x2 = 20 + (k2 + 3) * cw, y2 = 70 + (7.3 + rr) * ch; c.fillStyle = cols.f; c.globalAlpha = .7; c.fillRect(x2 + 1.5, y2 + 1.5, cw - 3, ch - 3); c.globalAlpha = 1; }
    });
    return new T.MeshStandardMaterial({ map: t, roughness: .7 });
  }
  function clock(g, x, y, z, ry) { var gr = new T.Group(); gr.position.set(x, y, z); gr.rotation.y = ry || 0; g.add(gr); var face = new T.Mesh(new T.CylinderGeometry(.42, .42, .06, 40), M({ color: 0xffffff, roughness: .3 })); face.rotation.x = Math.PI / 2; gr.add(face); var rim = new T.Mesh(new T.TorusGeometry(.43, .04, 10, 40), M({ color: 0x2b3036, metalness: .6, roughness: .4 })); gr.add(rim); var hm = M({ color: 0x111111 }); var h1 = box(.03, .26, .02, hm, 0, .1, .05, gr); var h2 = box(.02, .36, .02, hm, 0, .15, .06, gr); h1.geometry.translate(0, .03, 0); for (var i = 0; i < 12; i++) { var tk = box(.02, .06, .01, hm, Math.sin(i * Math.PI / 6) * .36, Math.cos(i * Math.PI / 6) * .36, .04, gr); tk.rotation.z = -i * Math.PI / 6; } var d = new Date(); h2.rotation.z = -d.getMinutes() / 60 * 6.283; h1.rotation.z = -(d.getHours() % 12 + d.getMinutes() / 60) / 12 * 6.283; return gr; }
  function fumeHood(g, x, z, ry, body) {
    var gr = new T.Group(); gr.position.set(x, FL, z); gr.rotation.y = ry; g.add(gr);
    var bm = M({ color: body, roughness: .45, metalness: .2 }), dk = M({ color: 0x2a3036, roughness: .6 });
    box(2.6, 2.9, .9, bm, 0, 1.45, 0, gr); box(2.6, 1.6, .9, bm, 0, 4.3, -.05, gr);
    box(2.3, 1.55, .7, M({ color: 0xdfe6ea, roughness: .7, emissive: 0x2a3a44, emissiveIntensity: .35 }), 0, 3.75, .05, gr);
    var sash = new T.Mesh(new T.PlaneGeometry(2.3, 1.1), new T.MeshStandardMaterial({ color: C(0xcfe6f0), transparent: true, opacity: .22, roughness: .05, metalness: .1, depthWrite: false })); sash.position.set(0, 4.05, .46); gr.add(sash);
    box(2.35, .06, .08, dk, 0, 3.48, .46, gr); box(2.35, .05, .06, M({ color: 0xffffff, emissive: 0xffffff, emissiveIntensity: .8 }), 0, 4.5, .42, gr);
    for (var i = 0; i < 2; i++) box(1.1, .04, .04, dk, -.6 + i * 1.2, 2.3, .46, gr);
    var sign = plane(.8, .2, new T.MeshBasicMaterial({ map: tex(256, 64, function (c, W, H) { c.fillStyle = "#0f5132"; c.fillRect(0, 0, W, H); c.fillStyle = "#fff"; c.font = "700 30px system-ui"; c.textAlign = "center"; c.textBaseline = "middle"; c.fillText("Сорғыш шкаф", W / 2, H / 2); }) }), 0, 5.2, .46, 0, 0, gr);
    return gr;
  }
  function sink(g, x, z, ry) {
    var gr = new T.Group(); gr.position.set(x, FL, z); gr.rotation.y = ry; g.add(gr);
    var cab = M({ color: 0xe9edf0, roughness: .5 }), st = M({ color: 0xc8cdd2, metalness: .9, roughness: .25 });
    box(2.0, 2.9, .9, cab, 0, 1.45, 0, gr); box(2.1, .1, .95, M({ color: 0x2d3136, roughness: .35 }), 0, 2.95, 0, gr);
    box(.9, .05, .6, st, 0, 2.99, 0, gr); var b = new T.Mesh(new T.CylinderGeometry(.035, .035, .6, 12), st); b.position.set(0, 3.28, -.3); gr.add(b); var sp = new T.Mesh(new T.TorusGeometry(.18, .035, 8, 20, Math.PI), st); sp.position.set(0, 3.58, -.12); sp.rotation.y = Math.PI / 2; gr.add(sp);
    return gr;
  }
  function shelfWithBottles(g, x, y, z, ry, n, w) {
    var gr = new T.Group(); gr.position.set(x, y, z); gr.rotation.y = ry; g.add(gr);
    box(w, .05, .4, M({ color: 0xd9d2c4, roughness: .7 }), 0, 0, 0, gr);
    var cols = [0x7a4a1c, 0xe8f2f6, 0x7a4a1c, 0xdfeaf0, 0x2c5a3a, 0xe8f2f6, 0x7a4a1c];
    for (var i = 0; i < n; i++) {
      var amber = i % 2 === 0, h = .32 + (i % 3) * .06, bt = new T.Mesh(new T.CylinderGeometry(.08, .09, h, 14), new T.MeshStandardMaterial({ color: C(cols[i % cols.length]), roughness: .15, metalness: 0, transparent: !amber, opacity: amber ? 1 : .55 }));
      bt.position.set(-w / 2 + .2 + i * (w - .4) / Math.max(1, n - 1), h / 2 + .03, 0); gr.add(bt); var cp = new T.Mesh(new T.CylinderGeometry(.05, .05, .06, 10), M({ color: i % 3 ? 0x1d1d1f : 0xb3261e })); cp.position.set(bt.position.x, h + .06, 0); gr.add(cp);
    }
    return gr;
  }
  function ceilingLights(g, s) {
    for (var z = 0; z < 22; z += 4.5) for (var x = -5; x <= 5; x += 5) {
      var p = box(1.6, .05, .5, s.lamp, x, CE - .03, z, g); p.castShadow = false;
    }
  }

  /* ===== Локациялар ===== */
  var LOC = {
    modern: { n: "Заманауи зертхана", bg: 0xeef2f4, hemi: [0xffffff, 0x9aa6ad, .55], key: [0xfffaf2, 1.0], build: function (g) {
      var wallT = tex(512, 512, function (c, W, H) { c.fillStyle = "#eef1f2"; c.fillRect(0, 0, W, H); noise(c, W, H, .025, 6000); }, 4, 2);
      var floorT = tex(512, 512, function (c, W, H) { c.fillStyle = "#c3cacd"; c.fillRect(0, 0, W, H); noise(c, W, H, .04, 9000); c.strokeStyle = "rgba(0,0,0,.08)"; c.lineWidth = 2; for (var i = 0; i <= W; i += 128) { c.beginPath(); c.moveTo(i, 0); c.lineTo(i, H); c.stroke(); c.beginPath(); c.moveTo(0, i); c.lineTo(W, i); c.stroke(); } }, 10, 21);
      var ceilT = tex(256, 256, function (c, W, H) { c.fillStyle = "#f6f7f7"; c.fillRect(0, 0, W, H); c.strokeStyle = "rgba(0,0,0,.08)"; c.lineWidth = 3; c.strokeRect(0, 0, W, H); noise(c, W, H, .02, 1500); }, 16, 34);
      var s = { floor: M({ map: floorT, color: 0xffffff, roughness: .28, metalness: .05 }), ceil: M({ map: ceilT, color: 0xffffff, roughness: .9 }), back: M({ map: wallT, color: 0xffffff, roughness: .85 }), left: M({ map: wallT, color: 0xffffff, roughness: .85 }), right: M({ map: wallT, color: 0xffffff, roughness: .85 }), skirt: 0x9aa3a9, lamp: M({ color: 0xffffff, emissive: 0xffffff, emissiveIntensity: 1 }) };
      roomShell(g, s); ceilingLights(g, s);
      /* сол қабырға: үлкен терезелер */
      for (var z = 1.2; z < 14; z += 3.4) windowOn(g, -XW + .03, z, 2.6, 3.2, 1.6, 1, 0x9aa3a9, ["#9cc8ee", "#d8ecfb", "#eef6fb", "rgba(110,140,120,.55)"]);
      /* оң қабырға: сорғыш шкафтар мен раковина */
      fumeHood(g, XW - .5, 2.2, -Math.PI / 2, 0xf1f3f4); fumeHood(g, XW - .5, 5.2, -Math.PI / 2, 0xf1f3f4); sink(g, XW - .5, 8.0, -Math.PI / 2);
      /* артқы қабырға: плакат, сағат, сөрелер */
      plane(3.4, 2.0, periodicPoster(3.4, 2.0), -5.8, 2.1, ZB + .01, 0, 0, g); clock(g, 4.6, 3.6, ZB + .05, 0);
      shelfWithBottles(g, 5.6, 1.4, ZB + .25, 0, 7, 2.8); shelfWithBottles(g, 5.6, 2.3, ZB + .25, 0, 6, 2.8);
      /* жақын бүйір үстелдер */
      [-6.8, 6.6].forEach(function (x) { box(2.4, .1, 1.2, M({ color: 0x2f3439, roughness: .3 }), x, -.05, -.9, g); box(2.3, 2.95, 1.1, M({ color: 0xe9edf0, roughness: .5 }), x, -1.62, -.9, g); });
      var sg = plane(.9, .4, new T.MeshBasicMaterial({ map: tex(256, 112, function (c, W, H) { c.fillStyle = "#0f7a43"; c.fillRect(0, 0, W, H); c.fillStyle = "#fff"; c.font = "700 30px system-ui"; c.textAlign = "center"; c.textBaseline = "middle"; c.fillText("Көзді жуу", W / 2, 38); c.font = "600 22px system-ui"; c.fillText("Авариялық душ →", W / 2, 80); }) }), XW - .02, 2.6, 10.3, -Math.PI / 2, 0, g);
    } },
    school: { n: "Мектеп кабинеті", bg: 0xf3e9d8, hemi: [0xfff2dc, 0x8a6a4a, .6], key: [0xffeccc, 1.0], build: function (g) {
      var wallT = tex(512, 512, function (c, W, H) { c.fillStyle = "#e9e3cf"; c.fillRect(0, 0, W, H); noise(c, W, H, .03, 6000); }, 4, 2);
      var panT = tex(512, 256, function (c, W, H) { c.fillStyle = "#6f9c86"; c.fillRect(0, 0, W, H); noise(c, W, H, .05, 5000); }, 6, 1);
      var parq = tex(512, 512, function (c, W, H) { for (var y = 0; y < H; y += 32) for (var x = 0; x < W; x += 128) { var o = (y / 32) % 2 ? 64 : 0, v = 120 + rn(x + y * 7) * 40; c.fillStyle = "rgb(" + (v + 40 | 0) + "," + (v | 0) + "," + (v * .62 | 0) + ")"; c.fillRect(x - o, y, 127, 31); c.fillRect(x - o + W, y, 127, 31); } noise(c, W, H, .06, 7000); }, 8, 16);
      var ceilT = tex(256, 256, function (c, W, H) { c.fillStyle = "#f4f1ea"; c.fillRect(0, 0, W, H); noise(c, W, H, .02, 1200); }, 8, 16);
      var s = { floor: M({ map: parq, color: 0xffffff, roughness: .55 }), ceil: M({ map: ceilT, color: 0xffffff, roughness: .9 }), back: M({ map: wallT, color: 0xffffff, roughness: .9 }), left: M({ map: wallT, color: 0xffffff, roughness: .9 }), right: M({ map: wallT, color: 0xffffff, roughness: .9 }), skirt: 0x6b4a2c, lamp: M({ color: 0xfff6e6, emissive: 0xfff3dc, emissiveIntensity: 1 }) };
      roomShell(g, s);
      /* жасыл панель қабырғаның төменгі жағында */
      [[0, ZB + .01, 0], [-XW + .01, 10, Math.PI / 2], [XW - .01, 10, -Math.PI / 2]].forEach(function (q) { plane(q[2] ? 24 : XW * 2, 1.6, M({ map: panT, color: 0xffffff, roughness: .6 }), q[2] ? q[0] : 0, FL + .8, q[2] ? q[1] : q[1], q[2], 0, g); });
      /* ұзын люминесцент шамдар */
      for (var z = .5; z < 20; z += 4) [-4, 0, 4].forEach(function (x) { var l = box(.35, .08, 2.4, s.lamp, x, CE - .1, z, g); l.castShadow = false; });
      /* оң қабырға: жасыл тақта мен бор жазуы */
      var board = plane(5.2, 2.2, M({ map: tex(1024, 440, function (c, W, H) { c.fillStyle = "#24493a"; c.fillRect(0, 0, W, H); noise(c, W, H, .08, 9000); c.fillStyle = "rgba(255,255,255,.85)"; c.font = "48px 'Comic Sans MS', 'Segoe Print', cursive"; c.fillText("2H₂ + O₂ → 2H₂O", 60, 110); c.fillText("NaOH + HCl → NaCl + H₂O", 60, 200); c.fillText("pH = −lg[H⁺]", 60, 290); c.font = "36px 'Comic Sans MS', cursive"; c.fillText("Тақырып: Иондық реакциялар", 520, 390); }), roughness: .85 }), XW - .02, 1.9, 5.2, -Math.PI / 2, 0, g);
      box(.12, 2.4, 5.4, M({ color: 0x7a5534, roughness: .7 }), XW - .06, 1.9, 5.2, g).scale.set(1, 1, 1); board.position.x = XW - .13; box(.18, .06, 5.2, M({ color: 0x7a5534 }), XW - .15, .76, 5.2, g);
      /* сол қабырға: терезелер мен перде */
      for (var z2 = 1.6; z2 < 16; z2 += 4.2) { windowOn(g, -XW + .03, z2, 2.4, 2.8, 1.8, 1, 0xf4f4f0, ["#8fc2ea", "#cfe6f7", "#eef6fb", "rgba(80,120,80,.6)"]); [-1.45, 1.45].forEach(function (dz) { box(.06, 3.4, .5, M({ color: 0xc98b5b, roughness: .9 }), -XW + .12, 2.0, z2 + dz, g); }); box(.4, .6, 2.6, M({ color: 0xeeeeea, roughness: .4 }), -XW + .25, -.6, z2, g); }
      /* артқы қабырға: периодтық кесте, сағат, қауіпсіздік ережесі */
      plane(3.6, 2.1, periodicPoster(3.6, 2.1), -5.8, 2.2, ZB + .01, 0, 0, g); clock(g, 4.6, 3.8, ZB + .05, 0);
      plane(1.6, 2.0, M({ map: tex(320, 400, function (c, W, H) { c.fillStyle = "#fffdf6"; c.fillRect(0, 0, W, H); c.fillStyle = "#b3261e"; c.fillRect(0, 0, W, 64); c.fillStyle = "#fff"; c.font = "700 30px system-ui"; c.textAlign = "center"; c.fillText("Қауіпсіздік", W / 2, 44); c.fillStyle = "#222"; c.textAlign = "left"; c.font = "22px system-ui"; ["1. Халат пен көзілдірік", "2. Иіскемей, татпа", "3. Қышқылды суға құй", "4. Жалынды қараусыз", "   қалдырма", "5. Қолыңды жу"].forEach(function (l, i) { c.fillText(l, 20, 110 + i * 46); }); }), roughness: .8 }), 5.4, 2.0, ZB + .01, 0, 0, g);
      /* оқушы парталары (бүйірде) */
      for (var r = 0; r < 3; r++) [-6.6, 6.4].forEach(function (x) { var z3 = 2.5 + r * 3.2; box(2.2, .08, 1.0, M({ color: 0xc89a66, roughness: .6 }), x, -1.0, z3, g); [-1, 1].forEach(function (sx) { box(.06, 2.2, .06, M({ color: 0x3f6f8f, metalness: .5 }), x + sx * 1.0, -2.1, z3 - .4, g); box(.06, 2.2, .06, M({ color: 0x3f6f8f, metalness: .5 }), x + sx * 1.0, -2.1, z3 + .4, g); }); });
      /* радиатор */
      box(1.6, .8, .12, M({ color: 0xf2f2ee, roughness: .4 }), -XW + .1, -2.4, 8, g);
    } },
    research: { n: "Ғылыми орталық", bg: 0x0e141b, hemi: [0xbfd8ff, 0x1a2230, .45], key: [0xe8f0ff, .85], build: function (g) {
      var wallT = tex(512, 512, function (c, W, H) { c.fillStyle = "#26303b"; c.fillRect(0, 0, W, H); c.strokeStyle = "rgba(255,255,255,.05)"; c.lineWidth = 2; for (var i = 0; i <= W; i += 128) { c.beginPath(); c.moveTo(i, 0); c.lineTo(i, H); c.stroke(); } noise(c, W, H, .05, 4000); }, 6, 2);
      var floorT = tex(512, 512, function (c, W, H) { c.fillStyle = "#1a2028"; c.fillRect(0, 0, W, H); noise(c, W, H, .08, 9000); c.strokeStyle = "rgba(120,170,255,.06)"; c.lineWidth = 2; for (var i = 0; i <= W; i += 256) { c.beginPath(); c.moveTo(i, 0); c.lineTo(i, H); c.stroke(); c.beginPath(); c.moveTo(0, i); c.lineTo(W, i); c.stroke(); } }, 8, 17);
      var s = { floor: M({ map: floorT, color: 0xffffff, roughness: .18, metalness: .3 }), ceil: M({ color: 0x151b22, roughness: .9 }), back: M({ map: wallT, color: 0xffffff, roughness: .7 }), left: M({ map: wallT, color: 0xffffff, roughness: .7 }), right: M({ map: wallT, color: 0xffffff, roughness: .7 }), skirt: 0x3a7bd5, lamp: M({ color: 0xffffff, emissive: 0xdfeaff, emissiveIntensity: 1.2 }) };
      roomShell(g, s);
      /* көк жарық жолақтар */
      var neon = M({ color: 0x3a8bff, emissive: 0x3a8bff, emissiveIntensity: 2 });
      box(XW * 2, .04, .04, neon, 0, CE - .4, ZB + .03, g); box(.04, .04, ZF - ZB, neon, -XW + .03, CE - .4, (ZB + ZF) / 2, g); box(.04, .04, ZF - ZB, neon, XW - .03, CE - .4, (ZB + ZF) / 2, g); box(.04, .04, ZF - ZB, neon, -XW + .03, FL + .3, (ZB + ZF) / 2, g); box(.04, .04, ZF - ZB, neon, XW - .03, FL + .3, (ZB + ZF) / 2, g);
      for (var z = 0; z < 22; z += 4) { var l = box(6, .05, .12, s.lamp, 0, CE - .03, z, g); l.castShadow = false; }
      /* сол жақ: шыны бөлме қабырғасы (күңгірт) */
      var frost = new T.MeshStandardMaterial({ color: C(0x9fc4e8), transparent: true, opacity: .18, roughness: .2, metalness: .1, depthWrite: false });
      for (var z2 = 0; z2 < 14; z2 += 2.2) { plane(2.1, 4.2, frost, -XW + 1.2, 1.0, z2 + 1, Math.PI / 2, 0, g); box(.06, 4.4, .06, M({ color: 0x8a96a3, metalness: .8, roughness: .3 }), -XW + 1.2, 1.0, z2, g); }
      /* оң жақ: аспаптар тірегі — экрандары жанып тұр */
      function rack(z3) { var gr = new T.Group(); gr.position.set(XW - .6, FL, z3); g.add(gr); box(.9, 4.2, 1.4, M({ color: 0x1b2129, metalness: .4, roughness: .5 }), 0, 2.1, 0, gr); for (var i = 0; i < 5; i++) { box(.05, .5, 1.2, M({ color: 0x0b0f14 }), -.46, .8 + i * .75, 0, gr); var sc = plane(1.0, .34, new T.MeshBasicMaterial({ map: tex(256, 88, function (c, W, H) { c.fillStyle = "#04101c"; c.fillRect(0, 0, W, H); c.strokeStyle = ["#39e28a", "#3aa0ff", "#ffcf4a"][i % 3]; c.lineWidth = 3; c.beginPath(); for (var x = 0; x < W; x += 4) { var y = H / 2 + Math.sin(x * .05 + i) * 18 * Math.exp(-((x - W / 2) * (x - W / 2)) / (2000 + i * 900)) + Math.sin(x * .3) * 2; x ? c.lineTo(x, y) : c.moveTo(x, y); } c.stroke(); }) }), -.49, .8 + i * .75, 0, -Math.PI / 2, 0, gr); } return gr; }
      rack(1.2); rack(3.0); rack(4.8);
      /* артқы қабырға: плакат (қараңғы), бокс-қолғап */
      plane(3.4, 2.0, periodicPoster(3.4, 2.0, true), -5.8, 2.2, ZB + .01, 0, 0, g);
      var gb = new T.Group(); gb.position.set(6.4, 0, -.9); g.add(gb); box(2.4, 2.95, 1.2, M({ color: 0x2a3340, metalness: .5, roughness: .4 }), 0, -1.6, 0, gb); var gl = new T.Mesh(new T.BoxGeometry(2.2, 1.3, 1.0), new T.MeshStandardMaterial({ color: C(0xbfe0ff), transparent: true, opacity: .2, roughness: .05, depthWrite: false })); gl.position.set(0, .7, 0); gb.add(gl); [-0.5, .5].forEach(function (x) { var p = new T.Mesh(new T.TorusGeometry(.16, .04, 8, 20), M({ color: 0x111111 })); p.position.set(x, .6, .51); gb.add(p); });
      box(2.4, .1, 1.2, M({ color: 0x20262e, roughness: .3, metalness: .4 }), -6.8, -.05, -.9, g); box(2.3, 2.95, 1.1, M({ color: 0x2a3340, metalness: .4, roughness: .5 }), -6.8, -1.62, -.9, g);
      clock(g, 2.0, 3.9, ZB + .05, 0);
    } }
  };
  var ORDER = ["modern", "school", "research"];
  window.L3LOC = { list: ORDER.map(function (k) { return [k, LOC[k].n]; }), cur: null, set: null };
  function curLoc() { var k = null; try { k = localStorage.getItem("l3loc"); } catch (e) {} return LOC[k] ? k : "modern"; }

  window.l3buildRoom = function (sc) {
    ORIG(sc);
    var rm = sc.userData.room || {};
    /* ескі қабырға/еден алынады, орнына локация */
    ["wall", "side", "side2", "floor", "base"].forEach(function (k) { if (rm[k]) { rm[k].visible = false; } });
    if (rm.floor) rm.floor.position.y = -50;
    var holder = new T.Group(); holder.name = "l3loc"; sc.add(holder);
    function apply(k) {
      while (holder.children.length) { var o = holder.children.pop(); o.traverse(function (x) { if (x.geometry) x.geometry.dispose(); if (x.material) { (Array.isArray(x.material) ? x.material : [x.material]).forEach(function (m) { if (m.map) m.map.dispose(); m.dispose(); }); } }); }
      var L = LOC[k]; L.build(holder);
      sc.background = C(L.bg); sc.fog = new T.Fog(C(L.bg), 26, 60);
      sc.traverse(function (o) { if (o.isHemisphereLight) { o.color = C(L.hemi[0]); o.groundColor = C(L.hemi[1]); o.intensity = L.hemi[2]; } else if (o.isDirectionalLight && o.castShadow) { o.color = C(L.key[0]); o.intensity = L.key[1]; } });
      if (rm.tiles && rm.tiles.material) { rm.tiles.material.color = C(k === "research" ? 0x9aa8b8 : k === "school" ? 0xf2efe6 : 0xffffff); }
      window.L3LOC.cur = k; try { localStorage.setItem("l3loc", k); } catch (e) {}
      var sel = document.querySelectorAll(".l3loc button"); [].forEach.call(sel, function (b) { b.setAttribute("aria-pressed", b.getAttribute("data-loc") === k ? "true" : "false"); });
    }
    window.L3LOC.set = apply;
    apply(curLoc());
    setTimeout(ui, 0);
  };
  /* локация таңдау батырмалары (канвастың үстінде, жоғарғы сол жақта) */
  function ui() {
    var cv = document.querySelector("#lbp canvas"); if (!cv) return; var host = cv.parentNode; if (host.querySelector(".l3loc")) return;
    if (getComputedStyle(host).position === "static") host.style.position = "relative";
    var d = document.createElement("div"); d.className = "l3loc"; d.setAttribute("role", "group"); d.setAttribute("aria-label", "Локация");
    d.innerHTML = ORDER.map(function (k) { return '<button type="button" data-loc="' + k + '" aria-pressed="' + (k === window.L3LOC.cur) + '">' + LOC[k].n + '</button>'; }).join("");
    d.onclick = function (e) { var b = e.target.closest("[data-loc]"); if (b && window.L3LOC.set) window.L3LOC.set(b.getAttribute("data-loc")); };
    host.appendChild(d);
  }
  /* бет бұрын (ескі бөлмемен) салынып қойған болса — қайта саламыз */
  setTimeout(function () { if (window.L3LOC.cur == null && document.querySelector("#lbp canvas") && /^#labs?(\/bench)?$|^#labs\/bench/.test(location.hash || "") && typeof window.chbRR === "function") window.chbRR(); }, 0);
  try { var st = document.createElement("style"); st.textContent = '.l3loc{position:absolute;right:10px;bottom:10px;z-index:4;display:flex;flex-wrap:wrap;gap:2px;padding:3px;border-radius:12px;background:rgba(12,18,24,.55);backdrop-filter:blur(8px);-webkit-backdrop-filter:blur(8px)}.l3loc button{min-height:32px;padding:4px 10px;border:0;border-radius:9px;background:transparent;color:#fff;font:inherit;font-size:12.5px;font-weight:600;cursor:pointer;opacity:.85}.l3loc button[aria-pressed="true"]{background:#ffd54a;color:#1a1400;opacity:1}.l3loc button:focus-visible{outline:2px solid #7fe0ff}'; document.head.appendChild(st); } catch (e) {}
})(0);
