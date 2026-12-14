/* ELSM-BEGIN */
/* chembilim · Элемент үлгілері (V251): заттың нақты түсі, бұдыры және күйіне жақын 3D үлгілер + жеңіл элемент терезесі.
   Пішіндер — көпшілікке белгілі сыртқы түрі бойынша есептеліп жасалған модель (фото емес). Көзге көрінер мөлшерде
   алынбаған элементтерге (Fr, At, Z ≥ 100) үлгі ойдан шығарылмайды — ядросы ғана көрсетіледі. */
(function () {
  if (window.CHB_ELS) return; window.CHB_ELS = 1;
  var T, RN;
  function h1(n) { var x = Math.sin(n * 127.1 + 11.7) * 43758.5453; return x - Math.floor(x); }
  function rng(s) { var k = s * 97.13 + 1; return function () { k += 1.618; return h1(k); }; }
  function C(c) { var x = new T.Color(c); if (!(T.ColorManagement && T.ColorManagement.enabled)) x.convertSRGBToLinear(); return x; }
  function fb(x, y, z, o) { return window.r3f(x, y, z, o || 4); }

  /* ---------- материал: 3D шудан шығатын бұдыр, кристалл дәндері, тот/оксид дақтары, жаңа кесілген бет ---------- */
  var NOISE = "float e_h(vec3 p){p=fract(p*.3183099+.1);p*=17.;return fract(p.x*p.y*p.z*(p.x+p.y+p.z));}" +
    "float e_n(vec3 x){vec3 i=floor(x),f=fract(x);f=f*f*(3.-2.*f);return mix(mix(mix(e_h(i),e_h(i+vec3(1,0,0)),f.x),mix(e_h(i+vec3(0,1,0)),e_h(i+vec3(1,1,0)),f.x),f.y),mix(mix(e_h(i+vec3(0,0,1)),e_h(i+vec3(1,0,1)),f.x),mix(e_h(i+vec3(0,1,1)),e_h(i+vec3(1,1,1)),f.x),f.y),f.z);}" +
    "float e_f(vec3 p){float a=.5,s=0.;for(int i=0;i<4;i++){s+=a*e_n(p);p=p*2.03+7.1;a*=.5;}return s;}" +
    "vec4 e_v(vec3 x){vec3 p=floor(x),f=fract(x);float d=9.,d2=9.;vec3 id=vec3(0.);for(int k=-1;k<=1;k++)for(int j=-1;j<=1;j++)for(int i=-1;i<=1;i++){vec3 b=vec3(float(i),float(j),float(k)),q=p+b;vec3 o=vec3(e_h(q),e_h(q+31.7),e_h(q+71.3));float r=length(b+o-f);if(r<d){d2=d;d=r;id=o;}else if(r<d2)d2=r;}return vec4(id,d2-d);}";
  function M(col, metal, rough, o) {
    o = o || {};
    var p = { color: C(col), metalness: metal, roughness: rough };
    ["iridescence", "iridescenceIOR", "transmission", "thickness", "ior", "clearcoat", "clearcoatRoughness", "transparent", "opacity", "side", "envMapIntensity", "dispersion", "flatShading", "depthWrite", "sheen"].forEach(function (k) { if (o[k] != null) p[k] = o[k]; });
    if (o.iridescenceThicknessRange) { p.iridescenceThicknessMinimum = o.iridescenceThicknessRange[0]; p.iridescenceThicknessMaximum = o.iridescenceThicknessRange[1]; }
    if (o.att) { p.attenuationColor = C(o.att); p.attenuationDistance = o.attD || 1; }
    if (o.em) { p.emissive = C(o.em); p.emissiveIntensity = o.emI || 1; }
    var m = new T.MeshPhysicalMaterial(p);
    if (!(o.b || o.g || o.sp || o.fr)) return m;
    var u = { eB: { value: new T.Vector4(o.b || 0, o.bs || 4, o.g || 0, o.gs || 3) }, eS: { value: new T.Vector4(o.sp ? o.sp[1] : 0, o.sp ? o.sp[2] : 1, o.sp ? o.sp[3] : 0, o.rv || 0) }, eC: { value: C(o.sp ? o.sp[0] : "#000") }, eF: { value: o.fr ? new T.Vector4(o.fr[0], o.fr[1], o.fr[2], o.fr[3]) : new T.Vector4(0, 0, 0, 99) }, eK: { value: C(o.fr ? o.fr[4] : "#fff") } };
    m.onBeforeCompile = function (s) {
      for (var k in u) s.uniforms[k] = u[k];
      s.vertexShader = s.vertexShader.replace("#include <common>", "#include <common>\nvarying vec3 eP;").replace("#include <begin_vertex>", "#include <begin_vertex>\neP=position;\n#ifdef USE_INSTANCING\neP+=instanceMatrix[3].xyz*3.7;\n#endif");
      s.fragmentShader = s.fragmentShader.replace("#include <common>", "#include <common>\nvarying vec3 eP;uniform vec4 eB,eS,eF;uniform vec3 eC,eK;float eFr=0.,eSp=0.,eGe=0.;vec3 eCe=vec3(.5);" + NOISE)
        .replace("#include <color_fragment>", "#include <color_fragment>\neFr=smoothstep(-.02,.02,dot(eP,eF.xyz)-eF.w);if(eS.x>0.){eSp=smoothstep(1.-eS.x-.12,1.-eS.x+.12,e_f(eP*eS.y)*1.25)*(1.-eFr);diffuseColor.rgb=mix(diffuseColor.rgb,eC,eSp);}if(eB.z>0.){vec4 v=e_v(eP*eB.w);eCe=v.xyz;eGe=v.w;diffuseColor.rgb*=.86+.22*v.x;}diffuseColor.rgb=mix(diffuseColor.rgb,eK,eFr);")
        .replace("#include <roughnessmap_fragment>", "#include <roughnessmap_fragment>\nroughnessFactor=clamp(roughnessFactor+eS.w*(e_f(eP*eB.y*.7+3.)-.45)+eSp*.35+(eCe.y-.5)*eB.z*.25,.02,1.);roughnessFactor=mix(roughnessFactor,.2,eFr);")
        .replace("#include <metalnessmap_fragment>", "#include <metalnessmap_fragment>\nmetalnessFactor=mix(metalnessFactor,eS.z,eSp);metalnessFactor=mix(metalnessFactor,1.,eFr);")
        .replace("#include <normal_fragment_maps>", "#include <normal_fragment_maps>\nif(eB.x>0.){float hh=e_f(eP*eB.y)*eB.x*(1.-.85*eFr);vec3 q=-vViewPosition,sx=dFdx(q),sy=dFdy(q),r1=cross(sy,normal),r2=cross(normal,sx);float dt=dot(sx,r1)*faceDirection;vec3 gr=sign(dt)*(dFdx(hh)*r1+dFdy(hh)*r2);normal=normalize(abs(dt)*normal-gr);}if(eB.z>0.)normal=normalize(normal+(eCe-.5)*eB.z*(1.-eFr));");
    };
    m.customProgramCacheKey = function () { return "elsm3"; };
    return m;
  }
  function add(g, geo, mat, p, r, s) { var m = new T.Mesh(geo, mat); if (p) m.position.set(p[0], p[1], p[2]); if (r) m.rotation.set(r[0], r[1], r[2]); if (s) typeof s === "number" ? m.scale.setScalar(s) : m.scale.set(s[0], s[1], s[2]); g.add(m); return m; }
  function tick(m, f) { m.userData.tick = f; return m; }

  /* ---------- геометрия ---------- */
  function each(g, f) { var p = g.attributes.position; for (var i = 0; i < p.count; i++) { var v = f(p.getX(i), p.getY(i), p.getZ(i)); p.setXYZ(i, v[0], v[1], v[2]); } return g; }
  /* сынған кесек: шарды кездейсоқ жазықтықтармен қию */
  function cut(r, seed, n, o) {
    o = o || {}; var R = rng(seed), pl = [], i; for (i = 0; i < n; i++) { var z = R() * 2 - 1, a = R() * 6.283, q = Math.sqrt(1 - z * z); pl.push([q * Math.cos(a), z, q * Math.sin(a), (o.d || .62) + R() * (o.dv || .28)]); }
    if (o.fr) pl.push(o.fr); var sc = o.s || [1, 1, 1], nz = o.n == null ? .05 : o.n;
    var g = new T.SphereGeometry(1, o.seg || 140, o.seg ? Math.round(o.seg * .7) : 100);
    each(g, function (x, y, z) { var k = 1 + nz * 2 * (fb(x * 2 + seed, y * 2, z * 2 - seed, 4) - .5); x *= k; y *= k; z *= k; for (var i = 0; i < pl.length; i++) { var p = pl[i], d = x * p[0] + y * p[1] + z * p[2] - p[3]; if (d > 0) { x -= p[0] * d; y -= p[1] * d; z -= p[2] * d; } } return [x * r * sc[0], y * r * sc[1], z * r * sc[2]]; });
    return window.r3smooth(g);
  }
  /* балқып қатқан / табиғи кесек */
  function nug(r, seed, amp, f, s) { s = s || [1, 1, 1]; var g = new T.SphereGeometry(1, 150, 110); each(g, function (x, y, z) { var k = 1 + amp * 2 * (fb(x * f + seed, y * f, z * f + seed * 2, 5) - .5); return [x * k * r * s[0], y * k * r * s[1], z * k * r * s[2]]; }); return window.r3smooth(g); }
  /* жиегі жұмырланған құйма */
  function rbox(w, h, d, r, tp, nz, seed) {
    var g = new T.BoxGeometry(w, h, d, 40, 18, 24); each(g, function (x, y, z) {
      var hx = w / 2 - r, hy = h / 2 - r, hz = d / 2 - r, cx = Math.max(-hx, Math.min(hx, x)), cy = Math.max(-hy, Math.min(hy, y)), cz = Math.max(-hz, Math.min(hz, z)), dx = x - cx, dy = y - cy, dz = z - cz, l = Math.hypot(dx, dy, dz) || 1; if (dx || dy || dz) { x = cx + dx / l * r; y = cy + dy / l * r; z = cz + dz / l * r; }
      var k = 1 - (tp || 0) * (y / h + .5), n = (nz || 0) * (fb(x * 3 + (seed || 0), y * 3, z * 3, 3) - .5); return [x * k + n, y + n, z * k + n];
    }); return window.r3smooth(g);
  }
  function lathe(p, s) { return new T.LatheGeometry(p.map(function (a) { return new T.Vector2(a[0], a[1]); }), s || 64); }
  function inst(g, geo, mat, n, f) { var im = new T.InstancedMesh(geo, mat, n), o = new T.Object3D(); for (var i = 0; i < n; i++) { o.position.set(0, 0, 0); o.rotation.set(0, 0, 0); o.scale.set(1, 1, 1); f(o, i); o.updateMatrix(); im.setMatrixAt(i, o.matrix); } g.add(im); return im; }
  var GT; function glowTex() { var c = document.createElement("canvas"); c.width = c.height = 64; var x = c.getContext("2d"), a = x.createRadialGradient(32, 32, 0, 32, 32, 32); a.addColorStop(0, "rgba(255,255,255,1)"); a.addColorStop(.4, "rgba(255,255,255,.35)"); a.addColorStop(1, "rgba(255,255,255,0)"); x.fillStyle = a; x.fillRect(0, 0, 64, 64); return new T.CanvasTexture(c); }
  function glow(g, col, s, op, p) { var m = new T.Sprite(new T.SpriteMaterial({ map: glowTex(), color: C(col), transparent: true, opacity: op, depthWrite: false, blending: T.AdditiveBlending })); m.scale.set(s[0] || s, s[1] || s, 1); if (p) m.position.set(p[0], p[1], p[2]); m.userData.ns = 1; if (p && p[3]) m.material.rotation = p[3]; g.add(m); return m; }
  /* шыны: жиегі анық, ортасы мөлдір (френель) — ішіндегі газ, бу, жарық көрінеді */
  function glass() {
    var m = new T.MeshPhysicalMaterial({ color: C(RN.dark ? "#cfe0ea" : "#b9cbd4"), roughness: .03, metalness: 0, transparent: true, opacity: 1, envMapIntensity: 1.5, side: T.DoubleSide, depthWrite: false });
    m.onBeforeCompile = function (s) { s.fragmentShader = s.fragmentShader.replace("#include <opaque_fragment>", "float eFn=pow(1.-abs(dot(normalize(normal),normalize(vViewPosition))),2.2);float eLm=max(outgoingLight.r,max(outgoingLight.g,outgoingLight.b));diffuseColor.a=clamp(.05+.62*eFn+smoothstep(.95,2.2,eLm)*.5,0.,.9);\n#include <opaque_fragment>"); };
    m.customProgramCacheKey = function () { return "elsg1"; }; m.userData.gl = 1; return m;
  }

  /* дәнекерленген шыны ампула; ішінің түбі y=-1 */
  function vial(g, r, hgt) { r = r || .62; hgt = hgt || 1.5; var b = -1.06, t = b + hgt, gl = glass(); var m = add(g, lathe([[0, b], [r * .72, b], [r * .93, b + .05], [r, b + .16], [r, t - .12], [r * .9, t + .06], [r * .55, t + .24], [.1, t + .38], [.075, t + .5], [.07, t + .8], [.045, t + .88], [0, t + .9]]), gl); m.userData.glass = 1; return m; }
  function gasFill(g, r, hgt, col, op, top) { var b = -1.0, geo = lathe([[0, b], [r * .7, b], [r * .88, b + .06], [r * .93, b + .16], [r * .93, b + hgt - .14], [r * .8, b + hgt + .04], [r * .4, b + hgt + .2], [0, b + hgt + .28]], 48), p = geo.attributes.position, c = [], k = C(col); for (var i = 0; i < p.count; i++) { var y = (p.getY(i) - b) / hgt; c.push(k.r, k.g, k.b, 1 - (top == null ? .25 : top) * Math.max(0, Math.min(1, y))); } geo.setAttribute("color", new T.Float32BufferAttribute(c, 4)); var m = add(g, geo, new T.MeshBasicMaterial({ vertexColors: true, transparent: true, opacity: op, depthWrite: false, side: T.DoubleSide })); m.renderOrder = 2; m.userData.ns = 1; return m; }

  var F = {};
  /* Спектр (Гейслер) түтігі: ортасы тар, жарығы сонда күшті */
  F.tube = function (g, col, core) { RN.dark = 1;
    var pr = [[0, -1.5], [.16, -1.48], [.27, -1.36], [.28, -.95], [.2, -.72], [.09, -.6], [.085, .6], [.2, .72], [.28, .95], [.27, 1.36], [.16, 1.48], [0, 1.5]], G = new T.Group(); g.add(G);
    add(G, lathe(pr, 48), glass({ t: .03 }));
    function em(op, c) { return new T.MeshBasicMaterial({ color: C(c), transparent: true, opacity: op, blending: T.AdditiveBlending, depthWrite: false }); }
    var a = em(.95, core || "#ffffff"), b = em(.38, col), c1 = add(G, new T.CylinderGeometry(.045, .045, 1.5, 20), a), hal = add(G, new T.CylinderGeometry(.075, .075, 1.35, 20), em(.8, col));
    add(G, lathe(pr.map(function (q) { return [q[0] * .82, q[1] * .92]; }), 40), b);
    var s = [glow(G, col, [1.5, 3.4], .42), glow(G, col, [.6, 2.2], .5)]; s.forEach(function (q) { q.userData.ax = 1; });
    [-1, 1].forEach(function (k) { add(G, new T.CylinderGeometry(.11, .11, .3, 24, 1, true), M("#b9bcc0", 1, .35, { side: T.DoubleSide }), [0, 1.12 * k, 0]); add(G, new T.CylinderGeometry(.2, .2, .24, 32), M("#c7a45c", 1, .3), [0, 1.56 * k, 0]); add(G, new T.CylinderGeometry(.05, .05, .2, 16), M("#c7a45c", 1, .3), [0, 1.76 * k, 0]); });
    G.rotation.z = 1.02; G.position.y = .1; G.scale.setScalar(.95); RN.dark = 1;
    tick(c1, function (t) { var f = .9 + .07 * Math.sin(t * 31) * Math.sin(t * 11) + .04 * Math.sin(t * 5); a.opacity = .95 * f; b.opacity = .38 * f; s[0].material.opacity = .42 * f; });
  };
  /* Газ толтырылған ампула */
  F.gas = function (g, col, op, top) { vial(g, .72, 1.75); gasFill(g, .72, 1.75, col, op, top); };
  /* Сұйытылған газ: шыны Дьюар стақаны, бетінен бу */
  F.cryo = function (g, liq) {
    add(g, lathe([[0, -1.06], [.78, -1.06], [.86, -.98], [.86, .78], [.8, .84], [.73, .78], [.73, -.9], [.66, -.97], [0, -.97]]), glass({ t: .05 }));
    var l = add(g, lathe([[0, -.95], [.62, -.95], [.715, -.86], [.715, .28], [.69, .25], [0, .24]], 64), M(liq, 0, .03, { transparent: true, opacity: liq === "#9cc8f5" ? .62 : .34, depthWrite: false }));
    var bb = [], bm = M("#ffffff", 0, .05, { transparent: true, opacity: .35 }), i; for (i = 0; i < 26; i++) bb.push(add(g, new T.SphereGeometry(.018 + .02 * h1(i), 12, 8), bm));
    var fog = []; for (i = 0; i < 14; i++) { var f = new T.Sprite(new T.SpriteMaterial({ map: glowTex(), color: 0xffffff, transparent: true, opacity: 0, depthWrite: false })); f.userData.ns = 1; g.add(f); fog.push(f); }
    tick(l, function (t) {
      bb.forEach(function (b, i) { var k = (t * (.35 + .3 * h1(i + 5)) + h1(i + 9)) % 1, a = h1(i) * 6.283, r = .6 * Math.sqrt(h1(i + 3)); b.position.set(Math.cos(a) * r + .02 * Math.sin(t * 6 + i), -.9 + k * 1.12, Math.sin(a) * r); });
      fog.forEach(function (f, i) { var k = (t * .13 + i / 14) % 1, a = i * 2.4; if (k < .45) { var q = k / .45; f.position.set(Math.cos(a) * .4 * q, .35 + .5 * q, Math.sin(a) * .4 * q); } else { var w = (k - .45) / .55; f.position.set(Math.cos(a) * (.5 + .62 * Math.min(1, w * 2)), .85 - 1.5 * w * w, Math.sin(a) * (.5 + .62 * Math.min(1, w * 2))); } var s = .5 + k * .7; f.scale.set(s, s * .75, 1); f.material.opacity = .3 * Math.sin(Math.PI * k); });
    });
  };
  /* Май (керосин) астындағы жұмсақ сілтілік металл: бір беті жаңа кесілген */
  F.oil = function (g, crust, fresh, n, s, fl, spot) {
    var jar = add(g, lathe([[0, -1.06], [.92, -1.06], [1, -.98], [1, .5], [.9, .64], [.9, .78], [.84, .78], [.84, .6], [.94, .46], [.94, -.94], [.88, -1], [0, -1]]), glass({ t: .06 })); jar.userData.glass = 1;
    add(g, new T.CylinderGeometry(.97, .97, .3, 64), M("#1f2225", 0, .5, { b: .02, bs: 10 }), [0, .88, 0]); add(g, new T.TorusGeometry(.97, .02, 8, 64), M("#2b2f33", 0, .4), [0, .74, 0], [1.571, 0, 0]);
    var ol = add(g, new T.CylinderGeometry(.925, .9, 1.26, 64), new T.MeshPhysicalMaterial({ color: C("#f3e6b0"), transparent: true, opacity: .2, roughness: .02, metalness: 0, depthWrite: false }), [0, -.36, 0]); ol.renderOrder = 3; ol.userData.ns = 1;
    for (var i = 0; i < n; i++) { var a = i * 2.35 + .5, r = n > 1 ? .4 : 0, w = s * (.85 + .3 * h1(i + s * 9)), fr = [.0, i % 2 ? .5 : .25, 1]; var L = Math.hypot(fr[0], fr[1], fr[2]); fr = [fr[0] / L, fr[1] / L, fr[2] / L]; var gg = new T.Group(); var m = M(crust, .55, .6, { b: .05, bs: 5, sp: [spot || "#cfcabf", .32, 3, 0], fr: [fr[0], fr[1], fr[2], w * .5 - .012, fresh] }); gg.add(new T.Mesh(cut(w, i + 5, 7, { d: .6, dv: .25, s: [1.2, .85, 1], fr: [fr[0] * 1, fr[1], fr[2], .5] }), m)); gg.position.set(Math.cos(a) * r, fl ? .12 - h1(i) * .06 : -.98 + w * .62 + (i > 2 ? w * .9 : 0), Math.sin(a) * r * .8); gg.rotation.y = (i - 1) * .55; g.add(gg); }
  };
  /* Ампуладағы металл */
  F.amp = function (g, col, m, r, kind, o) {
    vial(g, .6, 1.45); o = o || {}; if (kind === "liq") { add(g, lathe([[0, -1], [.42, -1], [.54, -.93], [.565, -.82], [.565, -.5], [.5, -.46], [0, -.44]], 56), M(col, m, r, o)); for (var j = 0; j < 5; j++) add(g, new T.SphereGeometry(.03 + .03 * h1(j), 16, 12), M(col, m, r), [Math.cos(j * 1.9) * .555, -.2 + j * .14, Math.sin(j * 1.9) * .555], 0, [1, 1.3, .4]); return; }
    if (kind === "speck") { add(g, cut(.17, 4, 8, { seg: 40 }), M(col, m, r, o), [.02, -.87, .05]); return; }
    if (kind === "foil") { add(g, rbox(.62, .035, .5, .015, 0, .05, 3), M(col, m, r, o), [0, -.82, 0], [.5, .3, .12]); return; }
    var n = kind || 2; for (var i = 0; i < n; i++) add(g, cut(i ? .24 : .36, i + 11, 9, { seg: 90, s: [1, .85, 1] }), M(col, m, r, o), [i ? (i % 2 ? .24 : -.26) : -.08, i ? -.8 + (i > 2 ? .3 : 0) : -.72, i ? .2 : -.1], [0, i * 1.7, 0]);
  };
  /* Кесектер */
  F.chunk = function (g, col, m, r, seed, o, n) { o = o || {}; n = n || 3; var P0 = [[-.15, -.28, -.1, .82], [.95, -.72, .45, .36], [-.95, -.78, .55, .3], [.35, -.86, .95, .22], [1.2, -.9, -.2, .18]]; for (var i = 0; i < n; i++) { var p = P0[i]; add(g, cut(p[3], seed + i * 7, o.np || 11, { d: o.d, dv: o.dv, n: o.n, s: o.s || [1.15, .88, 1], seg: i ? 80 : 160 }), M(col, m, r, o), [p[0], -1.06 + p[3] * .8, p[2]], [0, seed + i * 2, 0]); } };
  /* Доғада балқытылған «түйме» (асыл және баяу балқитын металдар) */
  F.button = function (g, col, r, seed, o) { o = o || {}; var b = new T.SphereGeometry(1, 150, 100); each(b, function (x, y, z) { var k = 1 + .05 * (fb(x * 2 + seed, y * 2, z * 2, 4) - .5) * 2; y = y < 0 ? y * .34 : y * .62; return [x * k * .95, y * k, z * k * .9]; }); window.r3smooth(b); add(g, b, M(col, 1, r, { g: o.g == null ? .28 : o.g, gs: o.gs || 3.4, b: .012, bs: 9, rv: .12 }), [-.25, -.73, -.1]); [[.95, .24, .5], [1.12, .16, -.15], [.6, .14, .95]].forEach(function (q, i) { add(g, nug(q[1], seed + i, .06, 1.5, [1, .86, 1]), M(col, 1, r, { g: .22, gs: 6 }), [q[0], -1.06 + q[1] * .84, q[2]]); }); };
  /* Түйіршіктер үйіндісі */
  F.gran = function (g, col, m, r, seed, o, kind) {
    o = o || {}; var R = rng(seed), mat = M(col, m, r, o), gs = []; for (var k = 0; k < 4; k++) gs.push(kind === "rock" ? cut(1, seed + k, 10, { seg: 44 }) : kind === "drop" ? each(nug(1, seed + k, .08, 1.2, [1, 1, 1]), function (x, y, z) { return [x * .8, y > 0 ? y * 1.5 : y * .8, z * .8]; }) : nug(1, seed + k, .07, 1.6, [1, .85, 1]));
    if (kind === "drop") gs.forEach(function (q) { q.computeVertexNormals(); }); var put = [], n = 0; for (var i = 0; i < 900 && n < 46; i++) { var a = R() * 6.283, d = Math.sqrt(R()) * 1.18, s = .15 + .085 * R(), x = Math.cos(a) * d, z = Math.sin(a) * d * .85, y = -1.06 + s * .85; put.forEach(function (q) { var e = Math.hypot(x - q[0], z - q[2]), w = (s + q[3]) * .86; if (e < w) y = Math.max(y, q[1] + Math.sqrt(w * w - e * e) * .85); }); if (y > -.3 - d * .45) continue; put.push([x, y, z, s]); n++; }
    for (k = 0; k < 4; k++) { var L = put.filter(function (q, j) { return j % 4 === k; }); if (L.length) inst(g, gs[k], mat, L.length, function (ob, j) { var q = L[j]; ob.position.set(q[0], q[1], q[2]); ob.rotation.set(kind === "drop" ? 1.5 + h1(j) * .5 : h1(j) * 6, h1(j + k) * 6, h1(j + 7) * 3); ob.scale.setScalar(q[3]); }); }
  };
  /* Иодидті (ван Аркель) өзек: сыртын ірі кристалдар қаптаған */
  F.bar = function (g, col, seed, o) {
    o = o || {}; var G = new T.Group(), R = rng(seed), cr = each(new T.OctahedronGeometry(1, 0), function (x, y, z) { return [x, y * 1.15, z]; }); cr.computeVertexNormals(); add(G, new T.CylinderGeometry(.3, .3, 2.5, 48), M(col, 1, .38, { g: .5, gs: 5 }));
    inst(G, cr, M(col, 1, .2, { flatShading: true, g: .12, gs: 2 }), 560, function (ob) { var a = R() * 6.283, y = (R() - .5) * 2.46, s = .06 + .085 * R() * R() + .02; ob.position.set(Math.cos(a) * .31, y, Math.sin(a) * .31); ob.rotation.set(R() * 3, a, R() * 3); ob.scale.set(s, s * (1 + .5 * R()), s); });
    add(G, new T.CylinderGeometry(.06, .06, 2.7, 20), M(col, 1, .3)); G.rotation.set(.1, .3, 1.35); G.position.y = -.56; g.add(G);
  };
  /* Буынан тұнған дендрит кристалдар */
  F.dend = function (g, col, seed, o) {
    o = o || {}; var R = rng(seed), mat = M(col, 1, o.r || .24, { g: .25, gs: 5, rv: .1, sp: o.sp }), im; add(g, nug(.66, seed, .16, 1.8, [1.35, .42, 1.05]), M(col, 1, .34, { g: .6, gs: 6, b: .03, bs: 8, sp: o.sp }), [0, -.86, 0]);
    var geo = new T.BoxGeometry(.085, 1, .05, 1, 4, 1); each(geo, function (x, y, z) { var k = 1 - .72 * (y + .5); return [x * k, y + .5, z * k]; }); geo.computeVertexNormals(); var up = new T.Vector3(0, 1, 0);
    var st = []; for (var i = 0; i < 46; i++) { var a = R() * 6.283, d = Math.sqrt(R()) * .72, v = new T.Vector3(Math.cos(a) * d * 1.1 + (R() - .5) * .5, .62 + R() * .5, Math.sin(a) * d + (R() - .5) * .5).normalize(); st.push({ p: new T.Vector3(Math.cos(a) * d * 1.05, -.78 + .1 * (1 - d), Math.sin(a) * d * .85), v: v, l: .38 + R() * .62 }); }
    im = []; st.forEach(function (s) { im.push([s.p, s.v, s.l, 1]); for (var k = 1; k < 7; k++) { var t = k / 7.5, sd = new T.Vector3(R() - .5, R() * .3, R() - .5).normalize(); [-1, 1].forEach(function (q) { var dv = s.v.clone().multiplyScalar(.62).addScaledVector(sd, q * .85).normalize(); im.push([s.p.clone().addScaledVector(s.v, s.l * t), dv, s.l * .34 * (1 - t), .6]); }); } });
    inst(g, geo, mat, im.length, function (ob, i) { var q = im[i]; ob.position.copy(q[0]); ob.quaternion.setFromUnitVectors(up, q[1]); ob.scale.set(q[3], Math.max(.02, q[2]), q[3]); });
  };
  /* Электролиттік қабыршақтар */
  F.flake = function (g, col, m, r, seed, o) { var R = rng(seed); for (var i = 0; i < 15; i++) { var w = .34 + .3 * R(), q = cut(w, seed + i, 12, { seg: 70, d: .55, dv: .4, s: [1.3, .13, 1], n: .12 }); each(q, function (x, y, z) { return [x, y + .16 * x * x, z]; }); q.computeVertexNormals(); var a = i * 2.4, d = i ? .25 + .75 * Math.sqrt(i / 15) : 0; add(g, q, M(col, m, r, o), [Math.cos(a) * d, -.98 + .5 * (1 - d) + R() * .1, Math.sin(a) * d * .8], [(R() - .5) * .7, R() * 6, (R() - .5) * .7]); } };
  /* Құйма */
  F.ingot = function (g, col, r, o, w, two) { o = o || {}; w = w || 2; var m = M(col, 1, r, { b: o.b == null ? .02 : o.b, bs: o.bs || 7, g: o.g || 0, gs: o.gs || 4, rv: o.rv == null ? .16 : o.rv, sp: o.sp }); add(g, rbox(w, .56, w * .46, .09, .16, .03, 2), m, [0, -.78, 0], [0, .42, 0]); if (two) add(g, rbox(w * .82, .46, w * .4, .08, .16, .03, 9), m, [.04, -.27, .02], [0, -.22, 0]); };
  /* Сым бумасы */
  F.wire = function (g, col, r) { var m = M(col, 1, r, { b: .004, bs: 14, rv: .1 }), G = new T.Group(); for (var i = 0; i < 30; i++) { var a = h1(i) * 6.283, d = .15 * Math.sqrt(h1(i + 40)); add(G, new T.TorusGeometry(.86 + Math.cos(a) * d, .024, 10, 110), m, [0, 0, Math.sin(a) * d], [(h1(i + 3) - .5) * .06, (h1(i + 4) - .5) * .06, 0]); } [0, 2.1, 4.2].forEach(function (a) { add(G, new T.TorusGeometry(.19, .026, 10, 40), m, [Math.cos(a) * .86, Math.sin(a) * .86, 0], [1.571, a, 0]); }); G.rotation.set(-1.22, 0, 0); G.position.y = -.68; g.add(G); };

  /* ---------- жеке пішіндер ---------- */
  F.Au = function (g) { var m = M("#ffc94a", 1, .24, { b: .05, bs: 5, rv: .25 }); add(g, nug(.86, 3, .3, 1.5, [1.2, .74, .92]), m, [-.12, -.44, 0], [0, .4, 0]); add(g, nug(.26, 8, .26, 1.7, [1.2, .8, 1]), m, [1.02, -.86, .5]); add(g, nug(.15, 5, .25, 1.7), m, [.62, -.95, .95]); };
  F.Cu = function (g) { F.wire(g, "#f0946a", .2); };
  F.Ag = function (g) { F.dend(g, "#f4f3ef", 5, { r: .16 }); };
  F.Pt = function (g) { var m = M("#dcdad5", 1, .26, { b: .04, bs: 6, rv: .2 }); add(g, nug(.78, 13, .24, 1.4, [1.2, .68, .95]), m, [-.15, -.52, 0]); add(g, nug(.24, 4, .22, 1.6, [1.1, .8, 1]), m, [.98, -.87, .45]); add(g, nug(.15, 6, .22, 1.6), m, [.6, -.94, .92]); };
  F.Al = function (g) { F.ingot(g, "#e4e7ea", .3, { b: .025, bs: 9, rv: .22 }, 2.1, true); };
  F.Fe = function (g) { add(g, cut(.86, 21, 12, { s: [1.2, .82, 1], n: .1 }), M("#8e9194", 1, .42, { b: .07, bs: 6, g: .25, gs: 8, sp: ["#5e3018", .32, 2.2, .1], rv: .2 }), [-.15, -.4, 0], [0, .9, 0]); add(g, cut(.3, 9, 10, { seg: 80 }), M("#9a9da0", 1, .36, { b: .05, bs: 7, g: .3, gs: 7, rv: .2 }), [1.02, -.82, .5]); add(g, cut(.17, 31, 9, { seg: 60 }), M("#9a9da0", 1, .36, { b: .05, bs: 7, g: .3, gs: 7 }), [.6, -.93, .95]); };
  F.Hg = function (g) {
    function dr(r, x, z, f) { var q = new T.SphereGeometry(r, 72, 48); each(q, function (a, y, c) { return [a, (y > 0 ? y * f : y * f * .82), c]; }); q.computeVertexNormals(); return add(g, q, M("#d9dde1", 1, .015), [x, -1.06 + r * f * .8, z]); }
    dr(.92, -.15, -.1, .42); [[.26, 1.0, .35, .7], [.17, .72, .85, .82], [.12, 1.28, -.1, .88], [.1, -.35, 1.05, .9], [.2, -1.22, .55, .78], [.07, .4, 1.1, .94], [.06, 1.05, .85, .95]].forEach(function (q) { dr.apply(null, q); });
  };
  F.Ga = function (g) { var m = M("#d5dade", 1, .06, { rv: .05 }); add(g, cut(.62, 3, 9, { n: .03, s: [1.15, .9, 1], d: .68, dv: .22 }), M("#cfd5db", 1, .14, { b: .012, bs: 4 }), [-.2, -.5, -.1]); var q = new T.SphereGeometry(1, 96, 48); each(q, function (x, y, z) { var k = 1 + .16 * (fb(x * 1.4, 1, z * 1.4, 3) - .5) * 2; return [x * 1.1 * k, y * .11, z * .85 * k]; }); q.computeVertexNormals(); add(g, q, m, [.15, -.98, .1]); [[.12, 1.45, .35], [.08, 1.25, .75]].forEach(function (d) { add(g, new T.SphereGeometry(d[0], 32, 24), m, [d[1], -1.06 + d[0] * .7, d[2]], 0, [1, .7, 1]); }); };
  F.Br = function (g) { vial(g, .72, 1.6); add(g, lathe([[0, -.99], [.5, -.99], [.63, -.93], [.675, -.8], [.675, -.42], [.64, -.45], [0, -.46]], 64), M("#5a0f05", 0, .04, { clearcoat: 1, em: "#2a0500", emI: .35 })); gasFill(g, .72, 1.6, "#c2480e", .5, .55); };
  F.I = function (g) {
    var R = rng(4), s = new T.Shape(); s.moveTo(-.5, 0); s.lineTo(-.12, .3); s.lineTo(.5, .12); s.lineTo(.3, -.28); s.lineTo(-.2, -.3); var geo = new T.ExtrudeGeometry(s, { depth: .05, bevelEnabled: true, bevelSize: .015, bevelThickness: .012, bevelSegments: 1 });
    add(g, lathe([[0, -1.02], [.9, -1.0], [1.28, -.84], [1.3, -.8], [1.26, -.79], [.88, -.95], [0, -.97]], 72), glass());
    inst(g, geo, M("#3b2a4d", .62, .2, { flatShading: true, rv: .1, b: .006, bs: 9 }), 190, function (ob) { var a = R() * 6.283, d = Math.sqrt(R()) * .92, sc = .16 + .24 * R(); ob.position.set(Math.cos(a) * d, -.9 + (1 - d / .95) * .42 * R() + .05 * R(), Math.sin(a) * d); ob.rotation.set(-1.571 + (R() - .5) * 1.5, (R() - .5) * 1.5, R() * 6.283); ob.scale.set(sc, sc, sc); });
    var v = []; for (var i = 0; i < 9; i++) { var f = new T.Sprite(new T.SpriteMaterial({ map: glowTex(), color: C("#8a3fb0"), transparent: true, opacity: 0, depthWrite: false })); f.userData.ns = 1; g.add(f); v.push(f); } tick(v[0], function (t) { v.forEach(function (f, i) { var k = (t * .09 + i / 9) % 1; f.position.set(Math.sin(i * 5 + t * .4) * .4, -.7 + 1.2 * k, Math.cos(i * 3) * .35); f.scale.set(.9 + k, .8 + k, 1); f.material.opacity = .17 * Math.sin(Math.PI * k); }); });
  };
  F.S = function (g) {
    var R = rng(7), o = each(new T.OctahedronGeometry(1, 0), function (x, y, z) { return [x * .62, y * 1.18, z * .5]; }); o.computeVertexNormals(); add(g, cut(.8, 5, 11, { s: [1.35, .45, 1], n: .12 }), M("#d9c43c", 0, .6, { b: .08, bs: 6 }), [0, -.84, 0]);
    var m = M("#f2d51c", 0, .16, { flatShading: true, clearcoat: .6, clearcoatRoughness: .1, b: .01, bs: 5, att: "#f2c800", attD: .8, ior: 1.95 }); [[-.1, -.22, -.05, .62, .1], [.55, -.42, .2, .42, -.5], [-.66, -.45, .18, .4, .55], [.2, -.55, .55, .34, -.2], [-.3, -.6, .62, .27, .5], [.95, -.68, -.1, .28, -.9], [-1, -.72, -.15, .24, .9], [.4, -.35, -.4, .4, -.4]].forEach(function (q, i) { add(g, o, m, [q[0], q[1], q[2]], [(R() - .5) * .5, R() * 3, q[4]], q[3]); });
  };
  F.P = function (g) { add(g, lathe([[0, -1.02], [.9, -1.0], [1.28, -.84], [1.3, -.8], [1.26, -.79], [.88, -.95], [0, -.97]], 72), glass()); var q = new T.ConeGeometry(1.02, .72, 140, 60); each(q, function (x, y, z) { var r = Math.hypot(x, z), yy = .66 * Math.exp(-r * r * 1.9) - .36 + .05 * (fb(x * 3, 2, z * 3, 4) - .5); return y < -.355 ? [x, y, z] : [x, yy, z]; }); window.r3smooth(q); add(g, q, M("#7d1512", 0, .95, { b: .06, bs: 24, rv: .1 }), [0, -.6, 0]); };
  F.C = function (g) {
    add(g, cut(.8, 17, 12, { s: [1.25, .72, 1], n: .09 }), M("#3a3d41", .55, .42, { b: .05, bs: 9, g: .5, gs: 6, rv: .22 }), [-.3, -.5, -.1], [0, .6, 0]); add(g, cut(.26, 4, 9, { seg: 70 }), M("#3a3d41", .55, .42, { b: .05, bs: 9, g: .5, gs: 7 }), [-1.05, -.86, .75]);
    /* қырланған алмас */
    var d = lathe([[0, -.6], [.5, -.06], [.5, 0], [.3, .2], [0, .2]], 8); d = d.toNonIndexed(); d.computeVertexNormals(); add(g, d, M("#e9f1f8", .92, .02, { flatShading: true, envMapIntensity: 1.5, iridescence: .5, iridescenceIOR: 1.6, iridescenceThicknessRange: [300, 420] }), [.92, -.66, .62], [.35, .3, 2.15], .78);
  };
  F.Si = function (g) { F.chunk(g, "#7f8894", .88, .2, 15, { b: .02, bs: 5, g: .42, gs: 2.6, rv: .12, n: .08, d: .56, dv: .36, np: 13 }, 4); };
  F.Bi = function (g) {
    var ms = ["#d9bd74", "#cf8fa6", "#9a8cc9", "#7fa9cf", "#86bdb0"].map(function (c) { return M(c, 1, .2); }), bx = new T.BoxGeometry(1, 1, 1);
    function hop(p, r, sc, n) { var G = new T.Group(); for (var k = 0; k < n; k++) { var s = .16 + k * .105, y = k * .1, th = .112, m = ms[(k + n) % 5]; [[0, s, 2 * s + th, th], [0, -s, 2 * s + th, th], [s, 0, th, 2 * s + th], [-s, 0, th, 2 * s + th]].forEach(function (q) { add(G, bx, m, [q[0], y, q[1]], 0, [q[2], .1, q[3]]); }); } add(G, bx, ms[1], [0, -.02, 0], 0, [.34, .06, .34]); G.position.set(p[0], p[1], p[2]); G.rotation.set(r[0], r[1], r[2]); G.scale.setScalar(sc); g.add(G); }
    hop([-.15, -.98, -.15], [.12, .5, -.1], .82, 9); hop([.82, -.92, .35], [.2, .2, -.6], .5, 8); hop([-.95, -.95, .45], [.4, 1, .5], .46, 8); hop([.1, -.98, .95], [.75, .3, .1], .4, 7);
  };
  F.Mg = function (g) { var m = M("#dfe1e2", 1, .3, { side: T.DoubleSide, b: .006, bs: 16, rv: .18 }), N = 1300, hh = .4, pos = [], idx = [], i; for (i = 0; i <= N; i++) { var t = i / N, a = t * 6.283 * 11, r = .2 + .8 * t + .012 * Math.sin(a * 3.1), x = r * Math.cos(a), z = r * Math.sin(a), y = .03 * Math.sin(t * 21); if (t > .965) { var q = (t - .965) / .035; x += q * .7; z += q * .1; } for (var j = 0; j < 5; j++) pos.push(x, y + (j / 4 - .5) * hh, z); if (i < N) for (j = 0; j < 4; j++) { var k = i * 5 + j; idx.push(k, k + 1, k + 5, k + 1, k + 6, k + 5); } } var q2 = new T.BufferGeometry(); q2.setAttribute("position", new T.Float32BufferAttribute(pos, 3)); q2.setIndex(idx); q2.computeVertexNormals(); add(g, q2, m, [-.1, -.84, 0]); };
  F.Nb = function (g) { var G = g; [["#9aa0a6", null], ["#b79a5a", 1], ["#7d6aa0", 1], ["#5b86ad", 1], ["#7fae9c", 1]].forEach(function (c, i) { add(G, rbox(1.5, .05, .5, .02, 0, .004, i), M(c[0], 1, .26, { b: .006, bs: 12, rv: .08 }), [-.05, -1 + i * .085, 0], [0, -.75 + i * .36, 0]); }); };
  F.W = function (g) { var m = M("#9a9fa3", 1, .3, { b: .012, bs: 10, rv: .18 }); [[-.15, -.9, .25, .16, 2.3, .25], [.1, -.9, -.2, .16, 2.1, .5], [0, -.62, .02, .16, 2.2, .3]].forEach(function (q) { add(g, new T.CylinderGeometry(q[3], q[3], q[4], 48), m, [q[0], q[1], q[2]], [0, q[5], 1.571]); }); add(g, cut(.24, 5, 10, { seg: 80 }), M("#8f9499", 1, .28, { g: .5, gs: 5 }), [.95, -.87, .85]); };
  F.Pb = function (g) { add(g, cut(.82, 9, 8, { s: [1.2, .8, 1], n: .07, fr: [.28, .35, .894, .42] }), M("#63686d", .85, .6, { b: .035, bs: 5, rv: .15, sp: ["#8b9094", .4, 3, .4], fr: [.24, .42, .874, .36, "#aab3bd"] }), [-.1, -.42, 0], [0, .1, 0]); add(g, nug(.22, 5, .12, 1.5, [1.1, .8, 1]), M("#6b7075", .9, .5, { b: .03, bs: 6 }), [1.0, -.88, .5]); };
  F.Se = function (g) { F.gran(g, "#5a5d62", .75, .22, 5, { b: .012, bs: 9, rv: .12 }, "ball"); };
  F.Ni = function (g) { var R = rng(12), m = M("#cfcabd", 1, .26, { b: .012, bs: 10, rv: .16 }), big = nug(.72, 3, .07, 2, [1.1, .8, 1]); add(g, big, m, [-.1, -.5, 0]); inst(g, nug(1, 2, .06, 1.4, [1, 1, 1]), m, 120, function (ob) { var u = R() * 1.7 - .7, a = R() * 6.283, q = Math.sqrt(1 - u * u), s = .07 + .13 * R(); ob.position.set(-.1 + Math.cos(a) * q * .77, -.5 + u * .56, Math.sin(a) * q * .7); ob.scale.setScalar(s); }); add(g, nug(.2, 8, .08, 2), m, [1.0, -.88, .5]); };
  F.U = function (g) { add(g, rbox(1.9, .5, .95, .12, .06, .05, 4), M("#3d3a36", .7, .5, { b: .03, bs: 6, rv: .2, sp: ["#5c4a2e", .4, 2, .4] }), [0, -.8, 0], [0, .4, 0]); add(g, cut(.26, 5, 9, { seg: 80 }), M("#77797a", 1, .34, { b: .03, bs: 6, g: .2, gs: 6 }), [1.05, -.84, .7]); };
  /* ядро: көзге көрінер үлгісі жоқ элементтер */
  F.nuc = function (g, z, a) { var n = Math.min(210, Math.round(a * .75)), R = rng(z), np = Math.round(n * z / a), G = new T.Group(), gm = new T.SphereGeometry(.155, 28, 20), ps = [], i, k; for (i = 0; i < n; i++) { var u = 1 - 2 * (i + .5) / n, th = 2.399963 * i, q = Math.sqrt(1 - u * u), r = .9 * Math.cbrt((i * .618034) % 1 + .004); ps.push([q * Math.cos(th) * r, u * r, q * Math.sin(th) * r]); } for (k = 0; k < 2; k++) { var L = ps.filter(function (p, i) { return (((i * 13) % n) < np) === !k; }); inst(G, gm, M(k ? "#8d99a6" : "#d8574a", 0, .42, { clearcoat: .4 }), L.length, function (o, i) { o.position.set(L[i][0], L[i][1], L[i][2]); }); } g.add(G); tick(G, function (t) { G.position.y = .03 * Math.sin(t * 1.4); }); };

  var gr = function (c, sp) { return { b: .03, bs: 6, g: .55, gs: 4.5, rv: .15, sp: sp }; }, ox = function (c, a) { return [c, a, 2.6, .05]; };
  var L = {
    H: ["tube", "#ff4f9e", "#ffd3ea"], He: ["tube", "#ff9a6b", "#fff0dc"], Ne: ["tube", "#ff3a0c", "#ffb08a"], Ar: ["tube", "#9a5cff", "#e6d6ff"], Kr: ["tube", "#b9c4ff", "#ffffff"], Xe: ["tube", "#5b8cff", "#dfe9ff"], Rn: ["amp", "#ffffff", 0, 1, "none"],
    N: ["cryo", "#f3f9fc"], O: ["cryo", "#9cc8f5"], F: ["gas", "#e9ea8a", .3, .2], Cl: ["gas", "#b9cf2e", .42, .3],
    Li: ["oil", "#8b8984", "#e6e7e9", 4, .33, 1, "#5d5b58"], Na: ["oil", "#b4b0a6", "#f1f1f2", 3, .42], K: ["oil", "#86848e", "#e9e9f1", 3, .42, 0, "#b9b5c4"],
    Rb: ["amp", "#d6d6da", 1, .24, "liq", { b: .03, bs: 6, g: .35, gs: 5, rv: .1 }], Cs: ["amp", "#e6cd86", 1, .22, "liq", { b: .025, bs: 6, g: .35, gs: 5, rv: .1 }], Sr: ["oil", "#a8a08a", "#ece7d6", 3, .4, 0, "#d8cfae"], Ba: ["amp", "#b3b3ab", .9, .42, 3, gr(0, ox("#8f8f86", .3))], Ca: ["gran", "#a9a79f", .75, .5, 4, { b: .06, bs: 5, g: .4, gs: 3, sp: ["#dedbd0", .4, 2, 0] }, "rock"], Ra: ["amp", "#cfd3d2", .9, .35, "foil", { em: "#4fb0ff", emI: .12 }],
    Be: ["chunk", "#9ea3a7", 1, .34, 5, gr()], B: ["chunk", "#1d1b1b", .3, .32, 4, { b: .03, bs: 6, g: .3, gs: 4, rv: .2 }, 5], Ge: ["chunk", "#a3a5a6", 1, .14, 6, { b: .01, bs: 3, n: .06, d: .5, dv: .4, rv: .06 }, 4], As: ["chunk", "#72767b", .85, .36, 9, { b: .05, bs: 7, g: .8, gs: 6, rv: .2 }, 4], Sb: ["chunk", "#cfd4d9", 1, .2, 10, { g: .95, gs: 3.4, b: .02, bs: 8, rv: .1 }, 4], Te: ["chunk", "#c4c6c4", 1, .2, 12, { g: .8, gs: 5, b: .03, bs: 9, rv: .12 }, 4],
    Mn: ["flake", "#a49c98", .95, .34, 13, { b: .03, bs: 8, g: .4, gs: 6, rv: .2, sp: ["#6b5148", .36, 2.5, .6] }], Cr: ["chunk", "#d5dade", 1, .12, 3, { g: 1.1, gs: 5, b: .02, bs: 9, rv: .08 }, 5], Co: ["flake", "#a3a9b3", 1, .26, 7, { b: .04, bs: 9, g: .3, gs: 6, rv: .16 }],
    Ti: ["bar", "#bcbfc2", 3], V: ["bar", "#b9bec4", 8], Zr: ["bar", "#cdcfcf", 5], Hf: ["bar", "#c2c5c6", 11], Sc: ["dend", "#d9d7cf", 8, { sp: ["#c9b98f", .25, 2, .7] }], Y: ["dend", "#d2d4d2", 3],
    Zn: ["chunk", "#b4bfca", 1, .26, 13, { g: .85, gs: 3, b: .02, bs: 8, rv: .15 }, 5], Mo: ["chunk", "#b4b7b8", 1, .24, 16, gr(), 3], Cd: ["ingot", "#c9ced3", .28, { g: .35, gs: 3 }, 1.8], In: ["ingot", "#d9dbdd", .34, { b: .03, bs: 4, rv: .12 }, 1.7], Sn: ["gran", "#d9dbdc", 1, .2, 7, { g: .25, gs: 3, b: .01, bs: 8, rv: .12 }, "drop"],
    Ru: ["button", "#c6c8c9", .24, 5], Rh: ["button", "#e6e4e2", .14, 8, { g: .2 }], Pd: ["button", "#dcdad6", .2, 3], Re: ["button", "#bcbfc1", .26, 9], Os: ["chunk", "#a7b6c9", 1, .16, 14, { g: .9, gs: 5, b: .015, bs: 8, rv: .1 }, 5], Ir: ["button", "#e6e7e6", .12, 10, { g: .22 }], Ta: ["ingot", "#969ba1", .34, { b: .012, bs: 10 }, 1.9], Tl: ["amp", "#b3b5b6", .95, .4, 3, gr(0, ox("#77797b", .3))],
    La: ["amp", "#c9c8c0", .95, .36, 3, gr(0, ox("#8f9088", .28))], Ce: ["chunk", "#9c9a92", .9, .42, 5, gr(0, ox("#7d735c", .36)), 3], Pr: ["chunk", "#a5a596", .9, .42, 7, gr(0, ox("#6e7a58", .36)), 3], Nd: ["chunk", "#b0aea6", .95, .36, 11, gr(0, ox("#7c7683", .3)), 3], Sm: ["dend", "#d2cfc4", 9], Eu: ["amp", "#b9ad86", .85, .46, 4, gr(0, ox("#d9c98a", .4))], Gd: ["chunk", "#c4c6c3", 1, .28, 23, gr(), 3],
    Tb: ["dend", "#cbcdc9", 12], Dy: ["dend", "#d0d1cd", 19], Ho: ["chunk", "#c9cac5", 1, .26, 27, gr(), 3], Er: ["chunk", "#cfd0cc", 1, .22, 31, gr(), 4], Tm: ["dend", "#cfd1ce", 18], Yb: ["dend", "#dcdbd2", 21], Lu: ["chunk", "#cbccc8", 1, .25, 35, gr(), 3],
    Th: ["amp", "#6f7172", .9, .44, 2, gr(0, ox("#4a4b4b", .35))], Pa: ["amp", "#b9bcbd", 1, .3, "speck"], Np: ["amp", "#9ea2a3", 1, .34, "speck"], Pu: ["amp", "#8d8a80", .9, .42, 2, gr(0, ox("#6d6a3c", .4))], Ac: ["amp", "#d8dcdc", 1, .3, "speck", { em: "#58a8ff", emI: .9 }], Po: ["amp", "#c3c6c8", 1, .3, "foil"], Tc: ["amp", "#b2b5b7", 1, .28, "foil"], Pm: ["amp", "#c3c5c1", 1, .3, "speck"],
    Am: ["amp", "#d5d7d6", 1, .28, "speck"], Cm: ["amp", "#d0d2d2", 1, .28, "speck", { em: "#b07cff", emI: .5 }], Bk: ["amp", "#cdd0d1", 1, .3, "speck"], Cf: ["amp", "#cdd0d1", 1, .3, "speck"], Es: ["amp", "#cdd0d1", 1, .3, "speck", { em: "#6fb6ff", emI: .9 }]
  };
  function build(el) { var g = new T.Group(), s = el.s, d = L[s]; if (F[s] && !d) F[s](g); else if (d) { if (d[4] === "none") vial(g, .62, 1.5); else F[d[0]].apply(null, [g].concat(d.slice(1))); } else F.nuc(g, el.z, Math.round(el.m)); return g; }

  /* ---------- студия ---------- */
  function studio(r, dark) {
    var s = new T.Scene(), g = new T.SphereGeometry(40, 32, 20), p = g.attributes.position, c = []; for (var i = 0; i < p.count; i++) { var y = p.getY(i) / 40; var v = y > 0 ? .34 + .3 * y : .34 + .42 * -y; if (dark) v *= .3; c.push(v, v * 1.01, v * 1.03); }
    g.setAttribute("color", new T.Float32BufferAttribute(c, 3)); s.add(new T.Mesh(g, new T.MeshBasicMaterial({ vertexColors: true, side: T.BackSide })));
    function bx(w, h, x, y, z, k, tint) { var m = new T.Mesh(new T.PlaneGeometry(w, h), new T.MeshBasicMaterial({ color: new T.Color(tint || 0xffffff).multiplyScalar(k), side: T.DoubleSide })); m.position.set(x, y, z); m.lookAt(0, 0, 0); s.add(m); }
    var q = dark ? .55 : 1; bx(26, 18, -14, 22, 12, 6.5 * q); bx(8, 26, 26, 8, 6, 4.5 * q, 0xf2f7ff); bx(7, 24, -27, 5, 4, 2.6 * q); bx(20, 8, 4, 9, -28, 3.2 * q, 0xfff6ea); bx(10, 34, 16, 2, 26, .02); bx(12, 30, -14, 0, 27, .03); bx(30, 5, 0, -3, 30, .05);
    var pm = new T.PMREMGenerator(r), t = pm.fromScene(s, .012).texture; pm.dispose(); s.traverse(function (m) { if (m.geometry) { m.geometry.dispose(); m.material.dispose(); } }); return t;
  }
  function backdrop(dark) { var c = document.createElement("canvas"); c.width = 16; c.height = 256; var x = c.getContext("2d"), g = x.createLinearGradient(0, 0, 0, 256); (dark ? [[0, "#22282e"], [.62, "#2c333a"], [1, "#171b1f"]] : [[0, "#dfe4e8"], [.55, "#eef1f3"], [1, "#cfd6db"]]).forEach(function (q) { g.addColorStop(q[0], q[1]); }); x.fillStyle = g; x.fillRect(0, 0, 16, 256); var t = new T.CanvasTexture(c); t.colorSpace = T.SRGBColorSpace; return t; }

  function view(A, el) {
    var st = { auto: true, ry: .35, rx: .16, vy: 0, drag: false, dist: 6, run: true, raf: 0, w: 0, h: 0 }, api = { st: st, stop: function () { st.run = false; cancelAnimationFrame(st.raf); if (st.kill) st.kill(); }, toggle: function () { return st.auto = !st.auto; }, reset: function () { st.ry = .35; st.rx = .16; st.vy = 0; st.dist = 6; } };
    function go() {
      if (!st.run) return; T = window.THREE; RN = { lite: (navigator.deviceMemory && navigator.deviceMemory <= 3) || !!(window.L3NX && L3NX.lite), dark: 0 };
      var r = new T.WebGLRenderer({ canvas: A, antialias: true, alpha: false }); r.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2)); r.outputColorSpace = T.SRGBColorSpace; r.shadowMap.enabled = true; r.shadowMap.type = T.PCFSoftShadowMap; r.toneMapping = T.NeutralToneMapping || T.ACESFilmicToneMapping; r.toneMappingExposure = 1;
      var s = new T.Scene(), cam = new T.PerspectiveCamera(30, 1, .1, 60), o = build(el), dt = document.documentElement.getAttribute("data-theme"), dark = !!RN.dark || dt === "dark" || (dt !== "light" && window.matchMedia && matchMedia("(prefers-color-scheme:dark)").matches);
      s.environment = studio(r, dark); s.background = backdrop(dark);
      var k = new T.DirectionalLight(0xffffff, dark ? 1.1 : 1.5); k.position.set(-3, 5.5, 3.5); k.castShadow = true; k.shadow.mapSize.set(1024, 1024); var sc = k.shadow.camera; sc.left = sc.bottom = -2.6; sc.right = sc.top = 2.6; sc.near = 1; sc.far = 13; k.shadow.bias = -6e-4; k.shadow.normalBias = .02; k.shadow.radius = 6; s.add(k);
      var G = new T.Group(); G.add(o); s.add(G); var nuc = !L[el.s] && !F[el.s];
      o.traverse(function (m) { if (m.isMesh) { var gl = m.material.userData.gl || m.material.transmission > .5 || (m.material.transparent && m.material.opacity < .6) || m.material.isMeshBasicMaterial; m.castShadow = !gl && !m.userData.ns; m.receiveShadow = !gl; if (m.material.userData.gl) m.renderOrder = 4; } });
      var fl = nuc || F.tube === F[(L[el.s] || [])[0]] ? -1.35 : -1.07;
      var sh = new T.Mesh(new T.PlaneGeometry(16, 16), new T.ShadowMaterial({ opacity: dark ? .5 : .3 })); sh.rotation.x = -Math.PI / 2; sh.position.y = fl; sh.receiveShadow = true; s.add(sh);
      var ct = document.createElement("canvas"); ct.width = ct.height = 128; var cx = ct.getContext("2d"), cg = cx.createRadialGradient(64, 64, 8, 64, 64, 62); cg.addColorStop(0, "rgba(10,16,22," + (dark ? .55 : .34) + ")"); cg.addColorStop(.55, "rgba(10,16,22,.13)"); cg.addColorStop(1, "rgba(10,16,22,0)"); cx.fillStyle = cg; cx.fillRect(0, 0, 128, 128);
      var bb = new T.Box3().setFromObject(o), w = Math.min(4.2, 2 * Math.max(bb.max.x, -bb.min.x, bb.max.z * .9, -bb.min.z * .9)), cs = new T.Mesh(new T.PlaneGeometry(w * 1.5, w * 1.35), new T.MeshBasicMaterial({ map: new T.CanvasTexture(ct), transparent: true, depthWrite: false })); cs.rotation.x = -Math.PI / 2; cs.position.y = fl + .003; s.add(cs);
      var cy = Math.max(-.62, Math.min(0, (Math.max(bb.min.y, -1.1) + Math.min(bb.max.y, 1.7)) / 2)), ht = Math.min(bb.max.y, 1.7) - Math.max(bb.min.y, -1.1), zf = Math.max(.74, Math.min(1.3, Math.max(ht / 2.5, w / 2.75))), tk = [], ax = []; o.traverse(function (m) { if (m.userData.ax) ax.push(m); if (m.userData.tick) tk.push(m.userData.tick); });
      function size() { var W = A.clientWidth || 300, H = A.clientHeight || 300; if (W === st.w && H === st.h) return; st.w = W; st.h = H; r.setSize(W, H, false); cam.aspect = W / H; cam.updateProjectionMatrix(); }
      st.kill = function () { try { s.traverse(function (m) { if (m.geometry) m.geometry.dispose(); if (m.material) { if (m.material.map) m.material.map.dispose(); m.material.dispose(); } if (m.isInstancedMesh) m.dispose(); }); s.environment.dispose(); s.background.dispose(); r.dispose(); r.forceContextLoss(); } catch (e) {} };
      var lt = performance.now(), red = window.REDUCED || (window.matchMedia && matchMedia("(prefers-reduced-motion:reduce)").matches);
      (function loop() {
        if (!st.run) return; if (!A.isConnected) { api.stop(); return; } st.raf = requestAnimationFrame(loop); if (document.hidden) return;
        size(); var n = performance.now(), d = Math.min(.05, (n - lt) / 1000); lt = n; if (!st.drag) { if (Math.abs(st.vy) > .002) { st.ry += st.vy; st.vy *= .93; } else if (st.auto && !red) { if (RN.dark) st.ry += Math.cos(n / 2600) * d * .24; else st.ry += d * .28; } }
        G.rotation.y = st.ry; var t = n / 1000; tk.forEach(function (f) { f(t); }); var D = st.dist * zf * (cam.aspect < 1 ? 1.12 : 1); cam.position.set(0, cy + Math.sin(st.rx) * D, Math.cos(st.rx) * D); cam.lookAt(0, cy, 0); ax.forEach(function (q) { var v = new T.Vector3(0, 1, 0).transformDirection(q.parent.matrixWorld).transformDirection(cam.matrixWorldInverse); q.material.rotation = Math.atan2(-v.x, v.y); }); r.render(s, cam);
      })();
      A.setAttribute("data-ready", "1");
    }
    var P = {}, pd = 0, lx, ly;
    A.addEventListener("pointerdown", function (e) { P[e.pointerId] = [e.clientX, e.clientY]; st.drag = true; lx = e.clientX; ly = e.clientY; st.vy = 0; try { A.setPointerCapture(e.pointerId); } catch (x) {} });
    A.addEventListener("pointermove", function (e) { if (!P[e.pointerId]) return; P[e.pointerId] = [e.clientX, e.clientY]; var k = Object.keys(P); if (k.length > 1) { var a = P[k[0]], b = P[k[1]], q = Math.hypot(a[0] - b[0], a[1] - b[1]); if (pd) st.dist = Math.max(3, Math.min(8.5, st.dist * pd / q)); pd = q; return; } var dx = e.clientX - lx, dy = e.clientY - ly; lx = e.clientX; ly = e.clientY; st.ry += dx * .011; st.vy = dx * .011; st.rx = Math.max(.02, Math.min(1.2, st.rx + dy * .008)); });
    function up(e) { delete P[e.pointerId]; pd = 0; if (!Object.keys(P).length) st.drag = false; } A.addEventListener("pointerup", up); A.addEventListener("pointercancel", up);
    A.addEventListener("wheel", function (e) { e.preventDefault(); st.dist = Math.max(3, Math.min(8.5, st.dist + e.deltaY * .004)); }, { passive: false });
    A.addEventListener("keydown", function (e) { var k = { ArrowLeft: -.2, ArrowRight: .2 }[e.key]; if (k) { st.ry += k; e.preventDefault(); } else if (e.key === "ArrowUp") st.rx = Math.min(1.2, st.rx + .12); else if (e.key === "ArrowDown") st.rx = Math.max(.02, st.rx - .12); });
    if (window.CHB3 && !CHB3.ready()) { CHB3.on(go); if (CHB3.need) CHB3.need(); } else go();
    return api;
  }
  window.CHB_ELV = view;

  /* ---------- элемент терезесі ---------- */
  var FORM = { tube: "Үлгі — разряд түтігіндегі газ.", cryo: "Үлгі — сұйытылған газ.", oil: "Ауада тез тотығатындықтан май астында сақталады.", bar: "Үлгі — иодидті әдіспен өсірілген кристалды өзек.", dend: "Үлгі — металл буынан тұнған кристалдар.", button: "Үлгі — балқытып қатырылған кесек.", ingot: "Үлгі — құйма.", flake: "Үлгі — электролиз арқылы тұндырылған қабыршақтар.", amp: "Ауадан қорғау үшін ампулада сақталады.", Cu: "Үлгі — мыс сым.", Mg: "Үлгі — магний таспасы.", W: "Үлгі — вольфрам өзектері.", Nb: "Үлгі — оксид қабаты әртүрлі реңк беретін пластиналар.", C: "Үлгіде — графит пен алмас.", Au: "Үлгі — табиғи алтын кесегі.", Pt: "Үлгі — табиғи платина кесегі.", Ag: "Үлгі — күміс кристалдары.", Fe: "Бетіндегі қоңыр дақ — тот.", Hg: "Бөлме температурасында сұйық болатын жалғыз металл.", Ni: "Үлгі — карбонилді әдіспен алынған никель.", Al: "Үлгі — құйма.", U: "Беті ауада қараяды." };
  var CAP = { H: "Түссіз, ең жеңіл газ.", He: "Түссіз, ауадан жеңіл газ.", N: "Түссіз газ; −196 °C-та сұйылады.", O: "Түссіз газ; −183 °C-та сұйылады, сұйық күйі ақшыл көк." };
  function capOf(el, h) { var d = L[el.s], f = FORM[el.s] || (d && FORM[d[0]]) || "", c = CAP[el.s] || h || ""; if (el.s === "Rn") return c; if (d && (d[4] === "speck")) f = "Өте аз мөлшерде ғана алынған, радиоактивті."; return (c + " " + f).trim() || (window.esc ? esc(el.n) : el.n) + " үлгісі."; }
  function redo(html, el, v) {
    var d = document.createElement("div"); d.innerHTML = html; var q = function (s) { return d.querySelector(s); }, sec = q(".eli"), elv = q(".elv"), elt = q(".elt"); if (!sec || !elv || !elt) return html;
    sec.classList.add("eln"); var H = window.esc || String;
    /* сол жақ: тек үлгі, астында көрініс таңдауы мен бір сөйлем */
    each2(elv.querySelectorAll(".p3c,.tnote"), function (x) { x.remove(); });
    var po = elv.querySelector(".poster"); if (po) { var cv = po.querySelector("canvas"); po.className = "eln-v"; po.innerHTML = ""; po.appendChild(cv); }
    var a3 = elv.querySelector(".a3d"); if (a3) a3.className = "a3d eln-v dk";
    var sm = q(".eb-sample p"), noV = !L[el.s] && !F[el.s], cap = document.createElement("p"); cap.className = "eln-c";
    cap.innerHTML = v === "poster" || !v ? (noV ? "Көзге көрінер мөлшерде алынбаған, сондықтан ядросы көрсетілген." : capOf(el, sm && sm.innerHTML)) + " <small>3D модель, фото емес.</small>" : v === "atom3" || v === "atom" ? "Атомның оқу моделі: нақты масштаб емес." : "";
    var pl = elv.querySelector(".pills"); if (pl) { each2(pl.querySelectorAll("[data-v]"), function (b) { var k = b.getAttribute("data-v"); if (k === "blob") b.remove(); else if (k === "poster") b.textContent = "Үлгі"; else if (k === "atom") b.textContent = "Қабаттар"; }); pl.className = "eln-s"; elv.insertBefore(pl, elv.firstChild); } elv.appendChild(cap);
    /* оң жақ */
    each2(d.querySelectorAll(".eb-amp,.eb-sample"), function (x) { x.remove(); });
    var h3 = elt.querySelector("h3"); if (h3) h3.innerHTML = '<span class="eln-z">' + el.z + "</span>" + H(el.n) + ' <b>' + el.s + "</b>"; var eh = q(".elh"); if (eh) eh.remove();
    var x = elt.querySelector(".elx"), g = elt.querySelector(".ghs"), o = elt.querySelector(".orb"), gp = elt.querySelector(".eb-grp"), f = elt.querySelector(".elf"), r = elt.querySelector(".erel"), ps = elt.querySelector(".psrc");
    function det(t, n, op) { n = n.filter(Boolean); if (!n.length) return; var e = document.createElement("details"); e.className = "eln-d"; if (op) e.open = true; e.innerHTML = "<summary>" + t + "</summary>"; n.forEach(function (c) { e.appendChild(c); }); elt.appendChild(e); }
    var sg = g && g.querySelector(".ghs-sig"), sgt = sg ? ' <i class="' + (sg.classList.contains("dg") ? "dg" : "wn") + '">' + sg.textContent + "</i>" : "";
    det("Электрондық құрылымы", [o]); det("Қауіпсіздік" + sgt, [g]); det("Толығырақ", [gp, f, r, ps]);
    return d.innerHTML;
  }
  function each2(l, f) { [].forEach.call(l, f); }
  function hook() {
    if (typeof window.elInfoH !== "function" || typeof window.real3D !== "function" || typeof window.r3f !== "function") return false;
    var o = window.elInfoH; if (o.__eln) return true;
    window.real3D = view;
    window.elInfoH = function (el, v) { var h = o.apply(this, arguments); try { return redo(h, el, v); } catch (e) { return h; } }; window.elInfoH.__eln = 1; page();
    if (/^#elements/.test(location.hash) && window.chbRR) window.chbRR(); return true;
  }
  /* ---------- кесте беті: іздеу + бір «Баптау» батырмасы, кесте бірден көрінеді ---------- */
  function tidy(m) {
    if (!/^#elements/.test(location.hash) || !m || m.querySelector(".eltb")) return; var tl = m.querySelector(".el-tools"), br = m.querySelector(".n25-bar"), pt = m.querySelector(".ptw"); if (!tl || !br || !pt) return;
    var q = br.querySelector(".n25-s"), fd = br.querySelector(".n25-f"), inf = br.querySelector(".n25-info"), bar = document.createElement("div"), pn = document.createElement("div"), b = document.createElement("button"), old = m.querySelector(".n24-elt");
    bar.className = "eltb"; pn.className = "eltb-p"; pn.id = "eltbP"; pn.hidden = true; b.type = "button"; b.className = "eltb-b"; b.setAttribute("aria-expanded", "false"); b.setAttribute("aria-controls", "eltbP");
    b.innerHTML = '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><path d="M4 7h9M17 7h3M4 17h3M11 17h9"/><circle cx="15" cy="7" r="2"/><circle cx="9" cy="17" r="2"/></svg><span>Баптау</span>';
    b.onclick = function () { pn.hidden = !pn.hidden; b.setAttribute("aria-expanded", String(!pn.hidden)); };
    bar.appendChild(q); bar.appendChild(b); var z = m.querySelector(".v-ptb"); if (z) bar.appendChild(z); (old || tl).parentNode.insertBefore(bar, old || tl); bar.parentNode.insertBefore(pn, bar.nextSibling);
    var fl = tl.querySelector(".el-flt"), fb = fl && fl.querySelector(".el-fb"); pn.appendChild(tl); if (fb) { tl.appendChild(fb); fl.remove(); } if (fd) pn.appendChild(fd); if (inf) pt.parentNode.insertBefore(inf, pt); if (old) old.remove(); var f2 = br.querySelector(".n25-fd"); if (f2) f2.remove(); br.remove();
    /* викторина сұрағы мен байланыс нәтижесі кестенің үстінде тұрады; режим таңдалса баптау жабылады */
    var ph = m.querySelector(".el-pi-home"), pi = m.querySelector("#pi"); if (ph) pt.parentNode.insertBefore(ph, pt); if (pi && pi.parentNode === pt.parentNode) pt.parentNode.insertBefore(pi, pt);
    pn.addEventListener("click", function (e) { var g = e.target.closest(".el-tg"); if (g && e.target.closest("button") && [].indexOf.call(tl.querySelectorAll(".el-tg"), g) < 2) { pn.hidden = true; b.setAttribute("aria-expanded", "false"); } });
    /* түс белгілері кестенің бос ортасында (кең экранда) */
    var lg = m.querySelector("#lg"); if (lg && matchMedia("(min-width:1100px)").matches) pt.appendChild(lg);
    function mark() { var on = !!pn.querySelector(".pills .pill.on:not(:first-child),.n25-f button.on") || (m.querySelector("#trsel") || {}).value; b.classList.toggle("act", !!on); } pn.addEventListener("click", function () { setTimeout(mark, 30); }); pn.addEventListener("change", mark); mark();
  }
  /* бетті басқа модульдер кейін қайта салуы мүмкін — сондықтан #main өзгерген сайын тексереміз */
  function page() { var m = document.getElementById("main"), q = 0; if (!m || m.__elp) return; m.__elp = 1; function run() { q = 0; try { tidy(m); } catch (e) { if (window.console) console.error(e); } } new MutationObserver(function () { if (!q) q = requestAnimationFrame(run); }).observe(m, { childList: true, subtree: true }); run(); }
  var n = 0; (function w() { if (!hook() && ++n < 400) setTimeout(w, 50); })();
  var css = ".ptw:has(.pt-short){overflow-x:auto;max-width:100%}.ptw:has(.pt-short) .ptl-gh{display:none!important}#main #pln:not(:empty){margin-bottom:12px}#main>#pi:not(:empty){margin:0 0 14px}@media(max-width:700px){.ps-hint{display:none!important}.pt-short .ps-h:first-child{font-size:12px!important}}" +
    ".eln .elg{display:grid!important;grid-template-columns:minmax(0,1.05fr) minmax(0,1fr)!important;gap:24px!important;padding:16px!important;align-items:start}.eln{border:0!important;background:none!important}.eln .elv{position:sticky;top:0;order:0!important;margin:0!important}.eln-v{position:relative;width:100%;aspect-ratio:1/1;max-height:62vh;border-radius:14px;overflow:hidden;background:#e6eaed;margin:0!important}.eln-v canvas.p3d{position:absolute!important;inset:0!important;width:100%!important;height:100%!important;max-width:none!important;display:block;touch-action:pan-y;cursor:grab;transform:none!important}.eln-v.dk{background:#1a2026}.eln .elph{margin:0}.eln .elph img{width:100%;max-height:62vh;object-fit:cover;border-radius:14px;display:block}.eln .elph figcaption{display:none}" +
    ".eln-s{display:flex!important;gap:4px!important;margin:0 0 10px!important;padding:4px!important;border-radius:12px;background:var(--note,var(--bench));width:max-content;max-width:100%;border:0!important}.eln-s .pill{min-height:36px!important;padding:0 14px!important;border:0!important;border-radius:9px!important;background:none!important;color:var(--ink2)!important;font-size:14px!important;font-weight:600;box-shadow:none!important}.eln-s .pill.on{background:var(--surface)!important;color:var(--ink)!important;box-shadow:0 1px 3px rgba(0,0,0,.14)!important}" +
    ".eln-c{margin:10px 2px 0;font-size:14.5px;line-height:1.5;color:var(--ink)}.eln-c small{color:var(--ink2);font-size:12.5px}.eln .elt{order:1!important;margin:0!important}.eln .elt h3{display:flex;align-items:baseline;gap:10px;margin:0 0 4px!important;font-size:26px!important;line-height:1.2}.eln .elt h3 b{margin-left:auto;font-size:30px;color:var(--pa)}.eln-z{font-size:15px;font-weight:600;color:var(--ink2)}" +
    ".eln .out{border:0!important;background:none!important;padding:0!important;margin:10px 0 0!important}.eln .out>div{padding:8px 0!important;min-height:0!important;border-bottom:1px solid var(--line)!important}.eln .out>div b{font-size:15px!important}.eln .out>div span{font-size:14px!important}" +
    ".eln .elx{display:block!important;margin:14px 0 0!important}.eln .elx-i{border:0!important;background:none!important;padding:0!important;margin:0 0 12px!important;box-shadow:none!important}.eln .elx-i>b{text-transform:none!important;letter-spacing:0!important;font-size:13px!important;color:var(--ink2)!important;font-weight:600}.eln .elx-i p{margin:2px 0 0!important;font-size:15px;line-height:1.5}" +
    ".eln-d{border-top:1px solid var(--line)}.eln-d>summary{display:flex;align-items:center;gap:8px;min-height:48px;cursor:pointer;font-size:15px;font-weight:600;color:var(--ink);list-style:none}.eln-d>summary::-webkit-details-marker{display:none}.eln-d>summary::after{content:'';margin-left:auto;width:8px;height:8px;border-right:2px solid var(--ink2);border-bottom:2px solid var(--ink2);transform:rotate(45deg)}.eln-d[open]>summary::after{transform:rotate(-135deg)}.eln-d>summary i{font-style:normal;font-size:12px;padding:2px 8px;border-radius:99px}.eln-d i.dg{background:var(--bad-soft,#fde8e6);color:var(--bad,#b3261e)}.eln-d i.wn{background:#fdf0cf;color:#7a5a00}.eln-d>*:not(summary){margin:0 0 12px!important;border:0!important;padding:0!important;background:none!important}.eln-d .orb>b:first-child,.eln-d .ghs>b,.eln-d .ghs>.ghs-sig{display:none}" +
    "@media(max-width:760px){.eln .elg{display:block!important;padding:0 0 12px!important}.eln .elv{position:static;margin:0 0 16px!important}.eln-v{aspect-ratio:1/.86;max-height:46vh}.eln .elt h3{font-size:24px!important}}";
  css += ".eltb{display:flex;align-items:center;gap:8px;margin:14px 0 12px}.eltb .n25-s{flex:1 1 auto;max-width:420px;position:relative;margin:0}.eltb .n25-q{width:100%;max-width:none;margin:0}.eltb .n25-res:not(:empty){position:absolute;z-index:30;left:0;right:0;top:50px;padding:8px;border:1px solid var(--line);border-radius:12px;background:var(--surface);box-shadow:0 8px 24px rgba(0,0,0,.12)}.eltb-b,.eltb .v-ptb{display:inline-flex;align-items:center;gap:8px;min-height:44px;margin:0!important;padding:0 14px;border:1px solid var(--line2,var(--line));border-radius:12px;background:var(--surface);color:var(--ink);font:600 15px var(--f-read,inherit);cursor:pointer;white-space:nowrap;flex:none}.eltb-b[aria-expanded=true]{border-color:var(--pa);color:var(--pa)}.eltb-b.act span::after{content:'';display:inline-block;width:8px;height:8px;margin-left:8px;border-radius:50%;background:var(--pa);vertical-align:middle}" +
    ".eltb-p{margin:0 0 14px;padding:16px;border:1px solid var(--line);border-radius:14px;background:var(--surface)}.eltb-p[hidden]{display:none}.eltb-p .el-tools{display:grid!important;grid-template-columns:repeat(auto-fit,minmax(260px,1fr));gap:14px 24px!important;margin:0 0 14px!important;padding:0!important;border:0!important;background:none!important}.eltb-p .el-tg{display:block!important}.eltb-p .el-tg>span,.eltb-p .el-tg>label{display:block;margin:0 0 6px;text-transform:none!important;letter-spacing:0!important;font-size:13.5px!important;font-weight:600;color:var(--ink2)}.eltb-p .el-fb{position:static!important;grid-column:1/-1;width:auto!important;max-width:none!important;padding:0!important;margin:0!important;border:0!important;box-shadow:none!important;background:none!important}.eltb-p #trsel{width:100%}.eltb-p .pills{flex-wrap:wrap;gap:6px!important;padding:0!important;border:0!important;border-radius:0!important;background:none!important}.eltb-p .n25-f{border-top:1px solid var(--line);padding:14px 0 0!important}" +
    "#main #pi:has(>.tnotice:only-child){display:none}#main .ptw:not(.tr-mode)::before{content:none!important;display:none!important}@media(max-width:700px){:root:root:root:root #main .eltb .v-ptb.btn{font-size:0!important;gap:0!important}.eltb .v-ptb::before{content:'';width:22px;height:22px;background:currentColor;-webkit-mask:url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%23000' stroke-width='1.8' stroke-linecap='round'%3E%3Ccircle cx='10.5' cy='10.5' r='6.5'/%3E%3Cpath d='M15.5 15.5 20 20M10.5 8v5M8 10.5h5'/%3E%3C/svg%3E\") center/22px no-repeat;mask:url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%23000' stroke-width='1.8' stroke-linecap='round'%3E%3Ccircle cx='10.5' cy='10.5' r='6.5'/%3E%3Cpath d='M15.5 15.5 20 20M10.5 8v5M8 10.5h5'/%3E%3C/svg%3E\") center/22px no-repeat}.eltb .n25-s{flex:1 1 0;min-width:0}.eltb .v-ptb{font-size:0!important;padding:0 12px!important;gap:0!important;width:46px!important;justify-content:center}.eltb .v-ptb>*:not(svg){font-size:0!important;width:0;overflow:hidden}.eltb .v-ptb svg{margin:0!important;width:20px;height:20px;flex:none}.eltb-b{padding:0 12px}}" +
    "@media(min-width:1100px){#main .ptw{position:relative}#main .ptw>#lg{position:absolute;z-index:2;top:22px;left:calc(100%/18*2 + 14px);width:calc(100%/18*10 - 28px);display:grid!important;grid-template-columns:repeat(3,minmax(0,1fr));gap:2px 8px;margin:0!important;padding:0!important}#main .ptw>#lg .lgc{min-height:30px!important;height:auto;padding:3px 8px!important;border:0!important;background:none!important;font-size:13px!important;text-align:left;justify-content:flex-start;white-space:normal;line-height:1.25}#main .ptw>#lg .lgc:hover{background:var(--note,var(--bench))!important}#main .ptw.tr-mode>#lg,#main .ptw:has(.pt-short)>#lg{display:none!important}}";
  var s = document.createElement("style"); s.id = "els-css"; s.textContent = css; document.head.appendChild(s);
})();
/* ELSM-END */