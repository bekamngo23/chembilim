/* L3PRO-BEGIN */
/* chembilim · 3D зертхананың сапа қабаты (V294): lab3d.js салған бөлме мен үстелдің үстіне қосылады, химияға тимейді.
   1) Жарық: бөлменің өзіне ұқсас қоршаған орта (терезе, төбе панельдері) — шыны мен металл соны шағылыстырады.
   2) Шыны: шеті қалың, ортасы мөлдір, жарық дағы өз күшінде көрінеді. 3) Сұйық арқылы өткен түсті жарық үстелге түседі.
   4) Үстел: эпоксид шайырдың ұсақ бедері; ағаш орындық, еденге түсетін көлеңке.
   5) Жылдамдық: бөлменің бірдей материалды бөліктері біріктіріледі, көлеңке әр кадрда есептелмейді. */
(function boot(n) {
  if (window.L3PRO) return;
  if (window.CHB3 && !window.CHB3.ready()) { window.CHB3.on(function () { boot(n); }); return; }
  if (!window.THREE || !window.L3LOC || !window.CHB_L3LOOK || !window.L3NX || typeof window.l3mats !== "function" || typeof window.r3env !== "function") { if ((n || 0) < 600) setTimeout(function () { boot((n || 0) + 1); }, 50); return; }
  var T = window.THREE, Q = window.L3PRO = { ren: null }, FL = -3.2, CE = 7.4, XW = 12, ZB = -11, ZF = 22;
  function C(h) { return new T.Color(h).convertSRGBToLinear(); }
  function std(m) { m.userData.lin = 1; return m; }
  function rn(i) { var v = Math.sin(i * 127.1 + 311.7) * 43758.5453; return v - Math.floor(v); }

  /* ---------- текстуралар ---------- */
  var TX = {};
  function tex(k, w, h, fn, rx, ry, data) { if (TX[k]) return TX[k]; var cv = document.createElement("canvas"); cv.width = w; cv.height = h; fn(cv.getContext("2d"), w, h); var t = new T.CanvasTexture(cv); t.wrapS = t.wrapT = T.RepeatWrapping; t.repeat.set(rx || 1, ry || 1); t.anisotropy = 8; t.colorSpace = data ? T.NoColorSpace : T.SRGBColorSpace; t.userData = { keep: 1 }; var d = t.dispose; t.dispose = function () {}; t.kill = d; return TX[k] = t; }
  function wood() { return tex("wood", 256, 256, function (g, w, h) { g.fillStyle = "#c79a66"; g.fillRect(0, 0, w, h); for (var i = 0; i < 150; i++) { var y = rn(i) * h, a = .05 + rn(i + 9) * .16; g.strokeStyle = (i % 3 ? "rgba(96,58,26," : "rgba(240,205,150,") + a.toFixed(2) + ")"; g.lineWidth = .6 + rn(i + 3) * 2; g.beginPath(); for (var x = 0; x <= w; x += 16) g.lineTo(x, y + Math.sin(x * .025 + i) * 3); g.stroke(); } g.strokeStyle = "rgba(70,40,18,.55)"; g.lineWidth = 2; [64, 128, 192].forEach(function (y) { g.beginPath(); g.moveTo(0, y); g.lineTo(w, y); g.stroke(); }); }); }
  function rough() { return tex("rough", 512, 512, function (g, w, h) { g.fillStyle = "rgb(0,150,0)"; g.fillRect(0, 0, w, h); for (var i = 0; i < 90; i++) { var x = rn(i) * w, y = rn(i + 50) * h, r = 30 + rn(i + 7) * 90, q = g.createRadialGradient(x, y, 0, x, y, r), v = i % 2 ? 190 : 110; q.addColorStop(0, "rgba(0," + v + ",0,.08)"); q.addColorStop(1, "rgba(0," + v + ",0,0)"); g.fillStyle = q; g.fillRect(0, 0, w, h); } for (i = 0; i < 60; i++) { g.strokeStyle = "rgba(0,215,0," + (.08 + rn(i) * .12).toFixed(2) + ")"; g.lineWidth = .7; var a = rn(i + 1) * w, b = rn(i + 2) * h; g.beginPath(); g.moveTo(a, b); g.lineTo(a + (rn(i + 3) - .5) * 160, b + (rn(i + 4) - .5) * 60); g.stroke(); } }, 2, 1, 1); }
  function grain() { return tex("grain", 256, 256, function (g, w, h) { var I = g.createImageData(w, h), d = I.data; for (var i = 0; i < d.length; i += 4) { d[i] = 128 + (Math.random() - .5) * 34; d[i + 1] = 128 + (Math.random() - .5) * 34; d[i + 2] = 255; d[i + 3] = 255; } g.putImageData(I, 0, 0); }, 14, 7, 1); }
  function blob() { return tex("blob", 256, 256, function (g, w, h) { var I = g.createImageData(w, h), d = I.data; for (var y = 0; y < h; y++) for (var x = 0; x < w; x++) { var a = Math.max(0, Math.abs(x / 127.5 - 1) - .55) / .45, b = Math.max(0, Math.abs(y / 127.5 - 1) - .55) / .45, v = Math.max(0, 1 - Math.sqrt(a * a + b * b)); d[(y * w + x) * 4 + 3] = 255 * v * v * (3 - 2 * v); } g.putImageData(I, 0, 0); }); }
  function edge() { return tex("edge", 8, 128, function (g, w, h) { var q = g.createLinearGradient(0, 0, 0, h); q.addColorStop(0, "rgba(0,0,0,0)"); q.addColorStop(.55, "rgba(0,0,0,.18)"); q.addColorStop(1, "rgba(0,0,0,.62)"); g.fillStyle = q; g.fillRect(0, 0, w, h); }); }
  function caus() { return tex("caus", 256, 256, function (g, w, h) { var I = g.createImageData(w, h), d = I.data; for (var y = 0; y < h; y++) for (var x = 0; x < w; x++) { var u = x / 127.5 - 1, v = y / 127.5 - 1, r = Math.sqrt(u * u + v * v), a = Math.atan2(v, u), rim = Math.exp(-Math.pow((r - .7 - .03 * Math.sin(a * 3)) / .07, 2)) * (.45 + .55 * Math.pow(Math.max(0, Math.cos(a + 1.05)), 2)), core = Math.exp(-Math.pow((u - .2) / .3, 2) - Math.pow((v + .3) / .24, 2)), k = Math.max(0, 1 - r) * .4 + rim * .75 + core * .95; k *= r < 1 ? Math.min(1, (1 - r) * 6) : 0; var i = (y * w + x) * 4, z = Math.min(255, k * 235); d[i] = d[i + 1] = d[i + 2] = z; d[i + 3] = 255; } g.putImageData(I, 0, 0); }, 1, 1, 1); }

  /* ---------- 1) қоршаған орта: терезелер сол жақта, төбеде панельдер ---------- */
  var LOOK = {
    lab: { sky: 0xdfeefb, lamp: 0xfff6ea, wall: 0x9aa8ad, floor: 0x3c4650, win: 13, env: .46, hemi: [0xeaf2fa, 0x4a5460, .3], key: [0xfff0da, 1.35], spot: [0xfff4e4, 14], exp: .9, bg: 0x6f7b83, fog: [26, 70] },
    hood: { sky: 0xdfeefb, lamp: 0xfff6ea, wall: 0x9aa8ad, floor: 0x3c4650, win: 11, env: .44, hemi: [0xeaf2fa, 0x4a5460, .34], key: [0xfff3e2, 1.15], spot: [0xfff8ee, 16], exp: .9, bg: 0x6f7b83, fog: [26, 70] },
    school: { sky: 0xe6f0f8, lamp: 0xffe9cc, wall: 0xa08e70, floor: 0x5a3c26, win: 11, env: .42, hemi: [0xfff0dc, 0x5b452f, .28], key: [0xffe4bd, 1.35], spot: [0xffe9cc, 13], exp: .9, bg: 0x7b6c56, fog: [26, 70] }
  };
  function env(k, sc) {
    if (window.L3APP && L3APP.X && L3APP.X.scene === sc) Q.ren = L3APP.X.ren;
    if (!Q.ren) return null; var L = LOOK[k], s = new T.Scene(), G = [], M = [];
    function m(h, i, side) { var x = new T.MeshBasicMaterial({ color: C(h).multiplyScalar(i), side: side || T.DoubleSide }); M.push(x); return x; }
    function p(w, h, x, y, z, mt) { var g = new T.PlaneGeometry(w, h), o = new T.Mesh(g, mt); G.push(g); o.position.set(x, y, z); o.lookAt(0, 0, 0); s.add(o); }
    var bx = new T.BoxGeometry(24, 11, 30), b = new T.Mesh(bx, [m(L.wall, .55, T.BackSide), m(L.wall, .5, T.BackSide), m(0xd8dcde, .7, T.BackSide), m(L.floor, .35, T.BackSide), m(L.wall, .5, T.BackSide), m(L.wall, .42, T.BackSide)]); G.push(bx); b.position.y = 1.6; s.add(b);
    [-8, -2.7, 2.7, 8].forEach(function (z) { p(3.2, 4.2, -11.4, 2.2, z, m(L.sky, L.win)); var g = new T.BoxGeometry(.3, 4.3, .16), o = new T.Mesh(g, m(0x8a8f92, .5)); G.push(g); o.position.set(-11, 2.2, z); s.add(o); });
    [-6, 0, 6].forEach(function (x) { [-8, -2.5, 3, 8.5].forEach(function (z) { p(1.9, 2.1, x, 6.7, z, m(L.lamp, 6.5)); }); });
    p(1.3, 8, -5.5, 3.5, 11, m(0xffffff, 11)); p(4, 3, 9, 4, 11, m(0xffffff, 3)); p(26, 9, 0, -3.6, 0, m(0x1b1f24, .6));
    var P = new T.PMREMGenerator(Q.ren), r = P.fromScene(s, .012); P.dispose(); G.forEach(function (x) { x.dispose(); }); M.forEach(function (x) { x.dispose(); }); return r.texture;
  }

  /* ---------- 2) шыны ---------- */
  function glass(m, k) {
    if (!m || m.userData.pro) return; m.userData.pro = 1; m.userData.fres = 1; std(m); k = k || 1;
    m.color.copy(C(0xe9f4f6)); m.roughness = .04; m.envMapIntensity = 2.6; m.opacity = 1; if (m.clearcoat != null) { m.clearcoat = 0; m.ior = 1.5; }
    m.onBeforeCompile = function (sh) {
      sh.fragmentShader = sh.fragmentShader.replace("#include <opaque_fragment>",
        "{ float ndv=abs(dot(normalize(vViewPosition),normal)); float th=1./max(.16,ndv); float body=(1.-exp(-th*.06))*" + k.toFixed(2) + "; float rim=smoothstep(.5,.97,1.-ndv); rim*=rim;\n" +
        " vec3 sp=reflectedLight.directSpecular+reflectedLight.indirectSpecular; float bk=gl_FrontFacing?1.:.5; sp*=bk; float s=max(sp.r,max(sp.g,sp.b));\n" +
        " vec3 tint=mix(vec3(.62,.74,.76),vec3(.36,.47,.5),rim)*(.35+.65*clamp(dot(reflectedLight.indirectDiffuse,vec3(.5)),0.,1.)); float a0=clamp(body+rim*.86*bk,0.,.9);\n" +
        " float a=clamp(a0+(1.-a0)*min(s*.9,.92),0.,.96); gl_FragColor=vec4((tint*a0+sp)/max(a,.002),a); }");
    };
    m.customProgramCacheKey = function () { return "l3pro-gl" + k; }; m.needsUpdate = true;
  }

  /* ---------- 3) бөлме мен үстел ---------- */
  function same(c, h) { return c && Math.abs(c.r - h.r) + Math.abs(c.g - h.g) + Math.abs(c.b - h.b) < .004; }
  function dress(H) {
    var seat = C(0xa59c8c), done = new Set();
    H.traverse(function (o) {
      if (!o.isMesh) return; (Array.isArray(o.material) ? o.material : [o.material]).forEach(function (m) {
        if (done.has(m)) return; done.add(m); std(m); if (!m.isMeshStandardMaterial) return;
        if (m.transparent && !m.map && m.opacity < .3) { glass(m, .7); return; }
        if (o.userData.top) { m.roughness = .6; m.roughnessMap = rough(); m.normalMap = grain(); m.normalScale = new T.Vector2(.22, .22); m.envMapIntensity = 1.1; m.color.setScalar(.55); }
        else if (same(m.color, seat)) { m.map = wood(); m.color.setScalar(.95); m.roughness = .5; m.envMapIntensity = .7; }
        else if (m.metalness > .7) m.envMapIntensity = 1.25;
        else if (m.emissiveIntensity > 1 && m.emissive && m.emissive.r > .5) m.envMapIntensity = .2;
        else m.envMapIntensity = .6;
      });
    });
  }
  function floorAO(H) {
    var g = new T.Group(); g.name = "ao"; g.userData.cz = new T.Vector3();
    function sh(x, z, w, d, op, y) { var o = new T.Mesh(new T.PlaneGeometry(w, d), std(new T.MeshBasicMaterial({ map: blob(), color: 0, transparent: true, opacity: op, depthWrite: false }))); o.rotation.x = -Math.PI / 2; o.position.set(x, y || FL + .012, z); o.renderOrder = 1; g.add(o); }
    function st(w, x, y, z, ry, op, up) { var o = new T.Mesh(new T.PlaneGeometry(w, 1.7), std(new T.MeshBasicMaterial({ map: edge(), transparent: true, opacity: op, depthWrite: false }))); o.position.set(x, y, z); o.rotation.set(0, ry, up ? Math.PI : 0); o.renderOrder = 1; g.add(o); }
    sh(.6, -.4, 15.5, 8.4, .8); if (window.L3LOC.cur === "lab") { sh(-1.5, -6.2, 11, 5, .7); sh(-6.7, ZB + .9, 12, 3.4, .7); }
    H.children.forEach(function (c) { if (c.isGroup && c !== g && c.children.length > 5 && c.children.length < 9 && Math.abs(c.position.y - FL) < .01) sh(c.position.x, c.position.z, 1.7, 1.7, .55, FL + .016); });
    [[24, 0, ZB + .04, 0], [33, -XW + .04, 5.5, Math.PI / 2], [33, XW - .04, 5.5, -Math.PI / 2]].forEach(function (q) { st(q[0], q[1], CE - .85, q[2], q[3], .5, 1); st(q[0], q[1], FL + .85, q[2], q[3], .55); });
    H.add(g);
  }
  /* бірдей материалды қозғалмайтын бөліктерді біріктіру: бір бөлмеде жүздеген бөлек салу бұйрығы болатын */
  function merge(H) {
    var B = {}, inv = new T.Matrix4(), box = new T.Box3(), c = new T.Vector3(); H.updateMatrixWorld(true); inv.copy(H.matrixWorld).invert();
    H.children.slice().forEach(function (o) {
      if (!(o.isMesh || o.isGroup) || o.name === "ao" || o.userData.keep) return; box.setFromObject(o).getCenter(c); var bench = o.name === "bench", sig = bench ? "B" : (c.x < -XW + 2.5 ? "l" : "") + (c.x > XW - 2.5 ? "r" : "") + (c.y > CE - 1.2 ? "c" : "") + (c.z > ZF - 2.5 ? "f" : ""), L = [];
      o.traverse(function (x) { if (x.isMesh && !x.isInstancedMesh && !Array.isArray(x.material) && !x.material.transparent && x.visible && x.geometry.attributes.uv && x.geometry.attributes.normal) L.push(x); });
      L.forEach(function (x) { var m = x.material, k = [sig, m.type, m.color.getHexString(), (m.roughness || 0).toFixed(2), (m.metalness || 0).toFixed(2), m.map ? m.map.uuid : "", m.emissive ? m.emissive.getHexString() + (m.emissiveIntensity || 0).toFixed(2) : "", m.emissiveMap ? m.emissiveMap.uuid : "", (m.envMapIntensity || 0).toFixed(2), m.side, m.normalMap ? 1 : 0, x.castShadow ? 1 : 0, x.receiveShadow ? 1 : 0].join("|"); (B[k] = B[k] || { sig: sig, m: m, c: c.clone(), L: [] }).L.push(x); });
    });
    var G = {};
    Object.keys(B).forEach(function (k) {
      var b = B[k]; if (b.L.length < 2) return; var nv = 0, ni = 0; b.L.forEach(function (x) { nv += x.geometry.attributes.position.count; ni += x.geometry.index ? x.geometry.index.count : x.geometry.attributes.position.count; });
      var P = new Float32Array(nv * 3), N = new Float32Array(nv * 3), U = new Float32Array(nv * 2), I = new Uint32Array(ni), a = 0, q = 0, M = new T.Matrix4(), NM = new T.Matrix3(), v = new T.Vector3();
      b.L.forEach(function (x) { var g = x.geometry, p = g.attributes.position, n = g.attributes.normal, u = g.attributes.uv, i; M.multiplyMatrices(inv, x.matrixWorld); NM.getNormalMatrix(M); for (i = 0; i < p.count; i++) { v.fromBufferAttribute(p, i).applyMatrix4(M).toArray(P, (a + i) * 3); v.fromBufferAttribute(n, i).applyMatrix3(NM).normalize().toArray(N, (a + i) * 3); U[(a + i) * 2] = u.getX(i); U[(a + i) * 2 + 1] = u.getY(i); } if (g.index) for (i = 0; i < g.index.count; i++) I[q++] = a + g.index.getX(i); else for (i = 0; i < p.count; i++) I[q++] = a + i; a += p.count; });
      var ge = new T.BufferGeometry(); ge.setAttribute("position", new T.BufferAttribute(P, 3)); ge.setAttribute("normal", new T.BufferAttribute(N, 3)); ge.setAttribute("uv", new T.BufferAttribute(U, 2)); ge.setIndex(new T.BufferAttribute(I, 1));
      var o = new T.Mesh(ge, b.m), r = b.L[0]; o.castShadow = r.castShadow; o.receiveShadow = r.receiveShadow; o.matrixAutoUpdate = false;
      if (!G[b.sig]) { G[b.sig] = new T.Group(); G[b.sig].name = b.sig === "B" ? "bench" : "pro"; G[b.sig].userData.cz = b.sig === "" || b.sig === "B" ? new T.Vector3() : b.c; } G[b.sig].add(o);
      b.L.forEach(function (x) { x.geometry.dispose(); if (x.material !== b.m) x.material.dispose(); x.parent.remove(x); });
    });
    Object.keys(G).forEach(function (k) { H.add(G[k]); });
    H.children.slice().forEach(function (o) { if (o.isGroup) { var any = false; o.traverse(function (x) { if (x.isMesh || x.isSprite || x.isLight) any = true; }); if (!any) H.remove(o); } });
  }

  function upgrade(sc) {
    var H = sc.getObjectByName("l3loc"), k = window.L3LOC.cur || "lab", L = LOOK[k] || LOOK.lab; if (!H || H.userData.pro === k + H.children.length) return;
    dress(H); try { floorAO(H); merge(H); } catch (e) { console.warn("l3pro", e); }
    H.userData.pro = k + H.children.length; if (Q.ren && Q.ren.userSoft) layers(sc);
    var e = null; try { e = env(k, sc); } catch (x) {} if (e) { if (sc.userData.proEnv) sc.userData.proEnv.dispose(); sc.environment = sc.userData.proEnv = e; }
    sc.environmentIntensity = L.env; sc.background = Q.bg = C(L.bg); sc.fog = new T.Fog(C(L.bg), L.fog[0], L.fog[1]); Q.exp = L.exp;
    H.traverse(function (o) { if (o.isSpotLight) { o.color = C(L.spot[0]); o.intensity = L.spot[1] / 9; o.angle = .72; o.penumbra = 1; } });
    sc.traverse(function (o) { if (o.isHemisphereLight) { o.color = C(L.hemi[0]); o.groundColor = C(L.hemi[1]); o.intensity = L.hemi[2]; } else if (o.isDirectionalLight && o.castShadow) { o.color = C(L.key[0]); o.intensity = L.key[1]; o.shadow.radius = 5; o.position.set(-4.6, 7, -3.4); } else if (o.isDirectionalLight) { o.color = C(0xf4f7fb); o.intensity = .62; o.position.set(3, 4.5, 7); } });
  }
  Q.upgrade = upgrade;

  /* ---------- V344: бөлме (артқы фон) бөлек қабатта салынып, бұлдыратылады: алдыңғы ыдыстар фонға сіңіп кетпейді ---------- */
  var FS = null;
  function layers(sc) {
    var H = sc.getObjectByName("l3loc"); if (!H) return;
    H.children.forEach(function (c) { if (c.name === "bench" || c.userData.keep) return; c.traverse(function (o) { if (o.isLight) o.layers.enable(1); else o.layers.set(1); }); });
    sc.traverse(function (o) { if (o.isLight) o.layers.enable(1); });
  }
  function soft(r, sc) {
    if (r.userSoft) return; r.userSoft = 1; var r0 = r.render, A, B, sz = new T.Vector2(), q = new T.Scene(), qc = new T.OrthographicCamera(-1, 1, 1, -1, 0, 1), m = new T.ShaderMaterial({ uniforms: { t: { value: null }, d: { value: new T.Vector2() }, k: { value: 1 } }, depthTest: false, depthWrite: false, toneMapped: false,
      vertexShader: "varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}", fragmentShader: "varying vec2 v;uniform sampler2D t;uniform vec2 d;uniform float k;void main(){vec3 c=min(texture2D(t,v).rgb,vec3(4.))*.196;c+=(min(texture2D(t,v+d*1.41).rgb,vec3(4.))+min(texture2D(t,v-d*1.41).rgb,vec3(4.)))*.297;c+=(min(texture2D(t,v+d*3.29).rgb,vec3(4.))+min(texture2D(t,v-d*3.29).rgb,vec3(4.)))*.105;float g=dot(c,vec3(.3,.59,.11));gl_FragColor=vec4(mix(c,vec3(g),.18*(1.-step(1.,k)))*k,1.);}" });
    var mesh = new T.Mesh(new T.PlaneGeometry(2, 2), m); mesh.frustumCulled = false; q.add(mesh);
    function pass(a, b, x, y, k) { m.uniforms.t.value = a.texture; m.uniforms.d.value.set(x / a.width, y / a.height); m.uniforms.k.value = k || 1; r.setRenderTarget(b); r0.call(r, q, qc); }
    r.render = function (s, cam) {
      if (s !== sc || Q.sharp || r.getRenderTarget()) return r0.call(r, s, cam);
      r.getDrawingBufferSize(sz); var w = Math.max(64, Math.round(sz.x / 2.6)), h = Math.max(64, Math.round(sz.y / 2.6));
      if (!A) { A = new T.WebGLRenderTarget(w, h, { type: T.HalfFloatType, samples: 4 }); B = new T.WebGLRenderTarget(w, h, { type: T.HalfFloatType, depthBuffer: false }); FS = [A, B]; } else if (A.width !== w || A.height !== h) { A.setSize(w, h); B.setSize(w, h); }
      var sm = r.shadowMap, nu = sm.needsUpdate, au = sm.autoUpdate, bg = s.background; sm.needsUpdate = sm.autoUpdate = false;
      try {
        cam.layers.set(1); r.setRenderTarget(A); r.clear(); r0.call(r, s, cam);
        var f = h / 300; pass(A, B, 1.1 * f, 0); pass(B, A, 0, 1.1 * f); pass(A, B, 1.9 * f, 0); pass(B, A, 0, 1.9 * f, .8);
      } finally { cam.layers.set(0); r.setRenderTarget(null); sm.needsUpdate = nu; sm.autoUpdate = au; }
      s.background = A.texture; r0.call(r, s, cam); if (s.background === A.texture) s.background = bg;
    };
    layers(sc);
  }

  /* ---------- 4) сұйық арқылы өткен жарық ---------- */
  var CG = null, wh = new T.Color(1, 1, 1);
  function causTick(A) {
    A.S.items.forEach(function (it) {
      if (!it.vm || !it.vis) return; var c = it.proC;
      if (!c) { CG = CG || new T.PlaneGeometry(1, 1); c = it.proC = new T.Mesh(CG.clone(), std(new T.MeshBasicMaterial({ map: caus(), color: 0xffffff, transparent: true, opacity: 0, blending: T.AdditiveBlending, depthWrite: false, fog: false }))); c.rotation.x = -Math.PI / 2; c.renderOrder = 2; c.userData.noPick = 1; it.g.add(c); }
      var on = it.vis.dv > .5 && Math.abs(it.g.position.y) < .02 && Math.abs(it.g.rotation.z) < .02 && !it.on; c.visible = on; if (!on) return;
      var P = it.vm.P, R = (P.rad || .3) + .02, h = Math.min(1.2, (it.vm.nx && it.nx ? it.nx.lv : .4)), w = R * 2.5; c.scale.set(w, w + h * .45, 1); c.position.set(R * .55 + h * .2, .009 - it.g.position.y, R * .62 + h * .2);
      var v = it.view, col = c.material.color.copy(it.vis.col), mx = Math.max(col.r, col.g, col.b, .02); col.multiplyScalar(1 / mx); var clear = !(v && v.col); if (clear) col.lerp(wh, .6);
      c.material.opacity = (clear ? .22 : 1) * Math.min(1, it.vis.dv / 8) * (v && v.ppt ? .45 : 1);
    });
  }

  /* ---------- 5) іске қосу ---------- */
  var env0 = window.r3env; window.r3env = function (r) { Q.ren = r; return env0(r); };
  var BG0 = l3c(15857909); /* «Зертхана» фонының бұрынғы түсі */
  function attach(sc) {
    if (sc.userData.proOn) return; sc.userData.proOn = 1; var set0 = window.L3LOC.set, fr = 0, last = "";
    window.L3LOC.set = function (k) { set0(k); try { upgrade(sc); } catch (e) { console.warn("l3pro", e); } fr = 0; };
    var p = new T.Mesh(new T.BoxGeometry(.001, .001, .001), new T.MeshBasicMaterial({ colorWrite: false, depthWrite: false })); p.frustumCulled = false; p.userData.noPick = 1; p.renderOrder = 99; sc.add(p);
    p.onBeforeRender = function (r) {
      if (!r.userSoft && !Q.sharp) soft(r, sc);
      var tp = sc.getObjectByName("hoodtop"), cm = window.L3APP && L3APP.X && L3APP.X.cam; if (tp && cm) tp.visible = cm.position.y < 9;
      if (Q.exp) r.toneMappingExposure = Q.exp; if (Q.bg && sc.background !== Q.bg && sc.background && sc.background.isColor && same(sc.background, BG0)) sc.background = Q.bg; var A = window.L3APP; if (!A || !A.S || A.X.scene !== sc) return;
      try { causTick(A); } catch (e) {}
      /* көлеңке: зат қозғалса әр екінші кадрда, тыныш тұрса сирек */
      var S = A.S, sg = S.items.length, mv = S.anims.length > 0; S.items.forEach(function (i) { sg += i.g.position.x * 3.1 + i.g.position.y * 7.7 + i.g.position.z * 1.3 + i.g.rotation.z; if (i.busy || i.spin) mv = true; }); sg = sg.toFixed(3); if (sg !== last) { mv = true; last = sg; }
      r.shadowMap.autoUpdate = false; if (++fr < 30 || fr % (mv ? 2 : 12) === 0) r.shadowMap.needsUpdate = true;
    };
  }
  var br0 = window.l3buildRoom; window.l3buildRoom = function (sc) { br0(sc); try { attach(sc); upgrade(sc); } catch (e) { console.warn("l3pro", e); } };
  var M0 = l3mats(); glass(M0.glass); if (M0.glassOl) { M0.glassOl.color.copy(C(0x1c2a30)); M0.glassOl.opacity = .06; std(M0.glassOl); }
  /* зертхана ашық тұрса (модуль кеш жүктелсе) — бірден қолданамыз */
  if (window.L3APP && L3APP.X && L3APP.S && L3APP.S.run) { Q.ren = L3APP.X.ren; try { attach(L3APP.X.scene); upgrade(L3APP.X.scene); } catch (e) { console.warn("l3pro", e); } }
})(0);
/* L3PRO-END */