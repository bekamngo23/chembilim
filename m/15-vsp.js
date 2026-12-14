/* VSP-BEGIN */
/* chembilim · 3D «Молекула пішіндері» — ЭЖТТ (электрон жұптарының тебілу теориясы) симуляторы (V229).
   Байланыс пен бөлінбеген жұп санын өзгерт → 3D пішін, AXₙEₘ, атауы, бұрыш. Бұрыштар — анықтамалық мәндер. */
(function boot(n) {
  if (window.CHB_VSEPR) return;
  if (!window.VIZ || !window.PAGES || !PAGES.sim) { if ((n || 0) < 400) setTimeout(function () { boot((n || 0) + 1); }, 50); return; }
  window.CHB_VSEPR = 1;
  var EGEO = { 2: "сызықтық", 3: "жазық үшбұрыш", 4: "тетраэдр", 5: "үшбұрышты бипирамида", 6: "октаэдр" };
  var HYB = { 2: "sp", 3: "sp²", 4: "sp³", 5: "sp³d", 6: "sp³d²" };
  /* [молекулалық пішін, бұрыш, мысал] */
  var SH = {
    "2,0": ["сызықтық", "180°", "CO₂, BeCl₂"],
    "3,0": ["жазық үшбұрыш", "120°", "BF₃, SO₃"],
    "2,1": ["бұрыштық", "≈ 119° (120°-тан сәл кіші)", "SO₂, O₃"],
    "4,0": ["тетраэдр", "109,5°", "CH₄, CCl₄, NH₄⁺"],
    "3,1": ["үшбұрышты пирамида", "≈ 107°", "NH₃, H₃O⁺"],
    "2,2": ["бұрыштық", "≈ 104,5°", "H₂O, H₂S (92°)"],
    "5,0": ["үшбұрышты бипирамида", "90° және 120°", "PCl₅"],
    "4,1": ["әткеншек тәрізді", "≈ 102° және ≈ 173°", "SF₄"],
    "3,2": ["Т тәрізді", "≈ 87,5°", "ClF₃"],
    "2,3": ["сызықтық", "180°", "XeF₂, I₃⁻"],
    "6,0": ["октаэдр", "90°", "SF₆"],
    "5,1": ["квадрат пирамида", "≈ 85°", "BrF₅"],
    "4,2": ["жазық квадрат", "90°", "XeF₄"]
  };
  var PR = [
    ["CO₂", "C", "O", 2, 0], ["BF₃", "B", "F", 3, 0], ["SO₂", "S", "O", 2, 1], ["CH₄", "C", "H", 4, 0], ["NH₃", "N", "H", 3, 1], ["H₂O", "O", "H", 2, 2],
    ["PCl₅", "P", "Cl", 5, 0], ["SF₄", "S", "F", 4, 1], ["ClF₃", "Cl", "F", 3, 2], ["XeF₂", "Xe", "F", 2, 3], ["SF₆", "S", "F", 6, 0], ["BrF₅", "Br", "F", 5, 1], ["XeF₄", "Xe", "F", 4, 2]
  ];
  var COL = { H: 0xf2f4f5, C: 0x3b4650, N: 0x2f6fd6, O: 0xe0453a, F: 0x7fd36b, Cl: 0x3fae54, B: 0xf0a585, P: 0xf08c2a, S: 0xe6c23a, Xe: 0x3aa7b5, Br: 0x9b3a2a, X: 0xdfe6ea, A: 0x8a96a3 };
  /* идеал бағыттар; алдымен бөлінбеген жұптар алатын орындар */
  var t3 = Math.sqrt(3) / 2, tz = 0.9428;
  var DIR = {
    2: [[1, 0, 0], [-1, 0, 0]],
    3: [[0, 1, 0], [-t3, -0.5, 0], [t3, -0.5, 0]],
    4: [[0, 1, 0], [tz, -1 / 3, 0], [-tz / 2, -1 / 3, tz * t3], [-tz / 2, -1 / 3, -tz * t3]],
    5: [[1, 0, 0], [-0.5, 0, t3], [-0.5, 0, -t3], [0, 1, 0], [0, -1, 0]],
    6: [[0, 1, 0], [0, -1, 0], [1, 0, 0], [-1, 0, 0], [0, 0, 1], [0, 0, -1]]
  };
  function layout(b, e) {
    var sn = b + e, d = DIR[sn].map(function (v) { return v.slice(); }), dom = [];
    for (var i = 0; i < sn; i++) dom.push({ lp: i < e, v: d[i] });
    /* тебілу: E–E > E–X > X–X; аздап «босаңсыту» (тек көрнекілік үшін) */
    if (e > 0 && b > 0) for (var it = 0; it < 160; it++) {
      var F = dom.map(function () { return [0, 0, 0]; });
      for (var p = 0; p < sn; p++) for (var q = 0; q < sn; q++) { if (p === q) continue; var a = dom[p].v, c = dom[q].v, dx = a[0] - c[0], dy = a[1] - c[1], dz = a[2] - c[2], r2 = dx * dx + dy * dy + dz * dz + 1e-6, w = (dom[p].lp ? 1 : 0) + (dom[q].lp ? 1 : 0); w = w === 2 ? 1.6 : w === 1 ? 1.3 : 1; var f = w / (r2 * Math.sqrt(r2)); F[p][0] += dx * f; F[p][1] += dy * f; F[p][2] += dz * f; }
      for (p = 0; p < sn; p++) { var v = dom[p].v, k = dom[p].lp ? 0.004 : 0.012; v[0] += F[p][0] * k; v[1] += F[p][1] * k; v[2] += F[p][2] * k; var L = Math.hypot(v[0], v[1], v[2]); v[0] /= L; v[1] /= L; v[2] /= L; }
    }
    return dom;
  }
  function sub(n) { return n > 1 ? "₀₁₂₃₄₅₆₇₈₉"[n] : ""; }
  VIZ.vsepr = function (el) {
    var st = { b: 4, e: 0, c: "C", x: "H", name: "CH₄" }, auto = !window.REDUCED, rx = -0.25, ry = 0.6, drag = null;
    el.innerHTML = '<section class="tool vs"><h3>Молекула пішіндері (ЭЖТТ)</h3><p class="intro">Орталық атомның айналасындағы электрон жұптары бір-бірінен барынша алыс орналасады. Байланыс пен бөлінбеген жұп санын өзгертіп, пішінді бақылаңыз. 3D модельді саусақпен айналдырыңыз.</p>' +
      '<div class="vs-pr" role="group" aria-label="Мысалдар">' + PR.map(function (p, i) { return '<button type="button" data-p="' + i + '">' + p[0] + '</button>'; }).join("") + '</div>' +
      '<div class="vs-g"><div class="vs-c"></div><div class="vs-side"><div class="vs-ct"><span>Байланыс (X)</span><button type="button" data-k="b" data-d="-1" aria-label="Байланысты азайту">−</button><b class="vs-nb"></b><button type="button" data-k="b" data-d="1" aria-label="Байланысты көбейту">+</button></div>' +
      '<div class="vs-ct"><span>Бөлінбеген жұп (E)</span><button type="button" data-k="e" data-d="-1" aria-label="Жұпты азайту">−</button><b class="vs-ne"></b><button type="button" data-k="e" data-d="1" aria-label="Жұпты көбейту">+</button></div><div class="vs-info" aria-live="polite"></div></div></div></section>';
    var box = el.querySelector(".vs-c"), info = el.querySelector(".vs-info"), R = null, S, C, G;
    try { R = new THREE.WebGLRenderer({ antialias: true, alpha: true }); } catch (er) { R = null; }
    if (R) {
      S = new THREE.Scene(); C = new THREE.PerspectiveCamera(36, 1, 0.1, 50); C.position.set(0, 0, 7.2);
      S.add(new THREE.HemisphereLight(0xffffff, 0x556677, 0.95)); var dl = new THREE.DirectionalLight(0xffffff, 0.85); dl.position.set(3, 5, 6); S.add(dl);
      G = new THREE.Group(); S.add(G); box.appendChild(R.domElement); R.setPixelRatio(Math.min(2, window.devicePixelRatio || 1));
      var size = function () { var w = box.clientWidth || 320, h = Math.round(Math.min(380, Math.max(260, w * 0.75))); R.setSize(w, h); C.aspect = w / h; C.updateProjectionMatrix(); };
      size(); addEventListener("resize", size);
      var cv = R.domElement; cv.style.touchAction = "none"; cv.setAttribute("aria-label", "3D молекула моделі");
      cv.addEventListener("pointerdown", function (ev) { drag = [ev.clientX, ev.clientY]; auto = false; try { cv.setPointerCapture(ev.pointerId); } catch (x) {} });
      cv.addEventListener("pointermove", function (ev) { if (!drag) return; ry += 0.01 * (ev.clientX - drag[0]); rx += 0.01 * (ev.clientY - drag[1]); drag = [ev.clientX, ev.clientY]; });
      cv.addEventListener("pointerup", function () { drag = null; });
      (function loop() { if (!document.body.contains(el)) { R.dispose(); removeEventListener("resize", size); return; } requestAnimationFrame(loop); if (auto) ry += 0.006; G.rotation.set(rx, ry, 0); R.render(S, C); })();
    } else box.innerHTML = '<p class="tnote">3D көрсету бұл құрылғыда қолжетімсіз.</p>';
    function M(col, op) { return new THREE.MeshStandardMaterial({ color: col, roughness: 0.38, metalness: 0.04, transparent: op < 1, opacity: op, depthWrite: op >= 1 }); }
    function build() {
      if (!R) return; while (G.children.length) { var o = G.children.pop(); if (o.geometry) o.geometry.dispose(); }
      var dom = layout(st.b, st.e), BL = 1.75;
      var ca = new THREE.Mesh(new THREE.SphereGeometry(0.5, 32, 22), M(COL[st.c] || COL.A, 1)); G.add(ca);
      var stick = M(0xb6bec6, 1), up = new THREE.Vector3(0, 1, 0);
      dom.forEach(function (d) {
        var v = new THREE.Vector3(d.v[0], d.v[1], d.v[2]);
        if (d.lp) {
          var lobe = new THREE.Mesh(new THREE.SphereGeometry(0.42, 24, 16), M(0x7cb8ff, 0.42)); lobe.scale.set(0.85, 1.7, 0.85); lobe.position.copy(v.clone().multiplyScalar(0.95)); lobe.quaternion.setFromUnitVectors(up, v); G.add(lobe);
          [-1, 1].forEach(function (s) { var e = new THREE.Mesh(new THREE.SphereGeometry(0.075, 12, 8), M(0x1e63d6, 1)); var side = new THREE.Vector3(1, 0, 0).applyQuaternion(lobe.quaternion).multiplyScalar(0.13 * s); e.position.copy(v.clone().multiplyScalar(1.05)).add(side); G.add(e); });
        } else {
          var at = new THREE.Mesh(new THREE.SphereGeometry(st.x === "H" ? 0.3 : 0.4, 28, 20), M(COL[st.x] || COL.X, 1)); at.position.copy(v.clone().multiplyScalar(BL)); G.add(at);
          var cy = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.08, BL, 14), stick); cy.position.copy(v.clone().multiplyScalar(BL / 2)); cy.quaternion.setFromUnitVectors(up, v); G.add(cy);
        }
      });
    }
    function render() {
      var sn = st.b + st.e, k = st.b + "," + st.e, sh = SH[k], name = st.b === 1 ? ["сызықтық (екі атомды)", "—", "HF, HCl"] : sh;
      el.querySelector(".vs-nb").textContent = st.b; el.querySelector(".vs-ne").textContent = st.e;
      [].forEach.call(el.querySelectorAll("[data-k]"), function (b) { var kk = b.getAttribute("data-k"), dd = +b.getAttribute("data-d"), nb = st.b + (kk === "b" ? dd : 0), ne = st.e + (kk === "e" ? dd : 0); b.disabled = nb < 1 || ne < 0 || nb + ne > 6 || nb + ne < 2 || (nb === 1 && ne > 3); });
      [].forEach.call(el.querySelectorAll("[data-p]"), function (b) { b.setAttribute("aria-pressed", String(PR[+b.getAttribute("data-p")][0] === st.name)); });
      info.innerHTML = '<div class="vs-ax">AX' + sub(st.b) + (st.e ? 'E' + sub(st.e) : '') + '</div>' +
        '<dl><dt>Электрон жұптары</dt><dd>' + sn + ' (' + st.b + ' байланыс + ' + st.e + ' бөлінбеген)</dd>' +
        '<dt>Электрондық пішін</dt><dd>' + EGEO[sn] + ' · ' + HYB[sn] + '</dd>' +
        '<dt>Молекула пішіні</dt><dd><b>' + (name ? name[0] : "—") + '</b></dd>' +
        '<dt>Байланыс бұрышы</dt><dd>' + (name ? name[1] : "—") + '</dd>' +
        '<dt>Мысалдар</dt><dd>' + (name ? name[2] : "—") + '</dd></dl>' +
        (st.e ? '<p class="vs-n">Бөлінбеген жұп байланыс жұбынан көбірек орын алады, сондықтан байланыстарды бір-біріне жақындатып, бұрышты кішірейтеді.</p>' : '<p class="vs-n">Бөлінбеген жұп жоқ: молекула пішіні электрондық пішінмен бірдей.</p>') +
        (st.e && sn >= 5 ? '<p class="vs-n">' + (sn === 5 ? 'Бипирамидада бөлінбеген жұптар экваторлық орындарға (120°) барады — онда көрші аз.' : 'Октаэдрде екі жұп бір-біріне қарама-қарсы орналасады.') + '</p>' : '');
      build();
    }
    el.addEventListener("click", function (ev) {
      var p = ev.target.closest("[data-p]"); if (p) { var q = PR[+p.getAttribute("data-p")]; st = { b: q[3], e: q[4], c: q[1], x: q[2], name: q[0] }; render(); return; }
      var k = ev.target.closest("[data-k]"); if (k && !k.disabled) { st[k.getAttribute("data-k")] += +k.getAttribute("data-d"); st.name = ""; st.c = "A"; st.x = "X"; render(); }
    });
    render();
  };
  var css = '.vs-pr{display:flex;flex-wrap:wrap;gap:6px;margin:4px 0 10px}.vs-pr button{min-height:38px;padding:0 11px;border:1px solid var(--line,#dfe4e7);border-radius:999px;background:var(--surface,#fff);color:inherit;font:inherit;font-size:14px;font-weight:600;cursor:pointer}.vs-pr [aria-pressed=true]{background:var(--pa,#0f766e);color:#fff;border-color:transparent}' +
    '.vs-g{display:grid;gap:14px}@media (min-width:760px){.vs-g{grid-template-columns:1.25fr 1fr;align-items:start}}.vs-c{border-radius:12px;background:var(--surface2,rgba(127,127,127,.08));overflow:hidden;min-height:240px}.vs-c canvas{display:block;width:100%!important;cursor:grab}' +
    '.vs-ct{display:flex;align-items:center;gap:8px;margin-bottom:8px}.vs-ct span{flex:1;font-weight:600}.vs-ct button{width:44px;height:44px;border-radius:12px;border:1px solid var(--line,#dfe4e7);background:var(--surface,#fff);color:inherit;font:700 20px system-ui;cursor:pointer}.vs-ct button:disabled{opacity:.35;cursor:not-allowed}.vs-ct b{min-width:1.6em;text-align:center;font-size:18px}' +
    '.vs-ax{font:700 22px system-ui;margin:6px 0 8px;color:var(--pa,#0f766e)}.vs-info dl{display:grid;grid-template-columns:auto 1fr;gap:4px 12px;margin:0}.vs-info dt{color:var(--ink3,#6b7b85);font-size:13.5px}.vs-info dd{margin:0}.vs-n{font-size:14px;color:var(--ink2,#4b5b64);margin:8px 0 0}';
  var stl = document.createElement("style"); stl.textContent = css; document.head.appendChild(stl);
  var TH = "data:image/svg+xml;utf8," + encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 180"><rect width="320" height="180" fill="#0c1622"/><g stroke="#9fb0bf" stroke-width="5" stroke-linecap="round"><line x1="160" y1="96" x2="160" y2="30"/><line x1="160" y1="96" x2="100" y2="128"/><line x1="160" y1="96" x2="222" y2="124"/></g><ellipse cx="176" cy="118" rx="16" ry="30" transform="rotate(-25 176 118)" fill="#7cb8ff" opacity=".35"/><circle cx="160" cy="96" r="22" fill="#2f6fd6"/><circle cx="160" cy="30" r="13" fill="#eef2f4"/><circle cx="100" cy="128" r="13" fill="#eef2f4"/><circle cx="222" cy="124" r="13" fill="#eef2f4"/></svg>');
  if (typeof chbW3 === "function") chbW3("vsepr"); /* three.js келгенше бетті тежемейді (V245) */
  (window.CHB_SIMX = window.CHB_SIMX || []).push({ id: "vsepr", grp: "Химиялық байланыс", t: "Молекула пішіндері (3D)", short: "Молекула пішіні", d: "ЭЖТТ: байланыс пен бөлінбеген жұп санына қарай молекула қандай пішінге ие болады?", img: TH, lead: "Электрон жұптарының тебілу теориясы: жұптар бір-бірінен барынша алыс тұрады. Санын өзгертіп, 3D пішінді айналдырып қараңыз.", viz: ["vsepr"], lesson: ["#gen/l15", "Толық сабақ: «Гибридтену және молекула пішіні» →"] });
  try { if (window.LX && LX.l15) { var ad = LX.l15.add || (LX.l15.add = []); if (!ad.some(function (b) { return b && b.id === "vsepr"; })) ad.push({ t: "viz", id: "vsepr" }); } } catch (e) {}
  if (/^#sim/.test(location.hash)) { try { if (typeof window.chbRR === "function") chbRR(); } catch (e) {} }
})(0);
/* VSP-END */