/* chembilim · негізгі 3D көріністердің сапа қабаты (V295): гальваникалық элемент, титрлеу, хроматография, ыдыстар,
   спектрофотометр, NaCl, молекула пішіні, SN2, орбитальдар. Мәтін, қадам, қозғалыс есебі бұрынғыдай қалады;
   мұнда тек жарық, шыны, сұйық, үстел, атом беті және орбитальдың көлемді бұлты қосылады. */
(function () {
  var X = window.X3D, H = window.X3H, P = window.X3PRO, T = window.THREE; if (!X || !H || !P || !T || window.X3BASIC) return;
  var low = P.low, PI = Math.PI;
  function C(h) { return new T.Color(h).convertSRGBToLinear(); }
  function own(m) { m.__lin = 1; m.__gr = 1; return m; }
  function std(o) { o.color = C(o.color == null ? 0xffffff : o.color); return own(new T.MeshStandardMaterial(o)); }
  function cvt(k, w, h, fn, srgb) { var t = H.cvTex(k, w, h, fn); t.colorSpace = srgb ? T.SRGBColorSpace : T.NoColorSpace; t.wrapS = t.wrapT = T.RepeatWrapping; t.anisotropy = 8; return t; }
  function lathe(p, n, a) { return new T.LatheGeometry(p.map(function (q) { return new T.Vector2(q[0], q[1]); }), n || 72, 0, a || 2 * PI); }

  /* ---------- бөлме шағылысуы ---------- */
  function env(R, o) {
    o = o || {}; var s = new T.Scene(), D = [];
    function m(h, i, side) { var x = new T.MeshBasicMaterial({ color: C(h).multiplyScalar(i), side: side || T.DoubleSide }); D.push(x); return x; }
    function pl(w, h, x, y, z, mt) { var g = new T.PlaneGeometry(w, h), q = new T.Mesh(g, mt); D.push(g); q.position.set(x, y, z); q.lookAt(0, 0, 0); s.add(q); }
    var bg = new T.BoxGeometry(26, 14, 26), W = o.wall || 0x6d7a86, k = o.k || 1; D.push(bg);
    var b = new T.Mesh(bg, [m(W, .3 * k, T.BackSide), m(W, .34 * k, T.BackSide), m(0xdfe6ea, .5 * k, T.BackSide), m(o.floor || 0x39424b, .3 * k, T.BackSide), m(W, .3 * k, T.BackSide), m(W, .24 * k, T.BackSide)]); b.position.y = 2; s.add(b);
    [-7, -1, 5].forEach(function (z) { pl(3.6, 6, -12, 3, z, m(0xe6f0fa, 9 * k)); });
    pl(8, 3, 3, 8.6, 2, m(0xfff4e6, 7 * k)); pl(8, 3, -4, 8.6, -5, m(0xfff4e6, 6 * k));
    pl(1.2, 9, 11, 3, 8, m(0xffffff, 8 * k)); pl(5, 3, 8, 4, -11, m(0xcfe0f2, 2.4 * k));
    var pm = new T.PMREMGenerator(R), r = pm.fromScene(s, .015).texture; pm.dispose(); D.forEach(function (x) { x.dispose(); }); return r;
  }

  /* ---------- материалдар ---------- */
  function glass(m, k) {
    if (!m || m.__pro) return m; m.__pro = 1; own(m); m.color.copy(C(0xeaf4f6)); m.roughness = .05; m.metalness = 0; m.opacity = 1; m.transparent = true; m.depthWrite = false; m.envMapIntensity = 1.9; if (m.clearcoat != null) m.clearcoat = 0;
    m.onBeforeCompile = function (sh) {
      sh.fragmentShader = sh.fragmentShader.replace("#include <opaque_fragment>",
        "{ float ndv=abs(dot(normalize(vViewPosition),normal)); float body=(1.-exp(-.05/max(.16,ndv)))*" + (k || 1).toFixed(2) + "; float rim=smoothstep(.5,.98,1.-ndv); rim*=rim; float bk=gl_FrontFacing?1.:.5;\n" +
        " vec3 sp=(reflectedLight.directSpecular+reflectedLight.indirectSpecular)*bk; float s=max(sp.r,max(sp.g,sp.b)); vec3 tint=mix(vec3(.6,.72,.76),vec3(.42,.56,.62),rim)*(.35+.65*clamp(dot(reflectedLight.indirectDiffuse,vec3(.5)),0.,1.));\n" +
        " float a0=clamp(body+rim*.55*bk,0.,.75); float a=clamp(a0+(1.-a0)*min(s*.9,.92),0.,.96); gl_FragColor=vec4((tint*a0+sp)/max(a,.002),a); }");
    };
    m.customProgramCacheKey = function () { return "x3b-gl" + (k || 1); }; m.needsUpdate = true; return m;
  }
  /* сұйық: opacity мен color бұрынғы кодпен өзгере береді, сырты ғана басқа */
  function liq(m) {
    if (!m || m.__pro) return m; m.__pro = 1; m.roughness = .06; m.metalness = 0; m.transparent = true; m.depthWrite = false; m.envMapIntensity = 1.2; m.side = T.FrontSide; if (m.clearcoat != null) m.clearcoat = 0;
    m.onBeforeCompile = function (sh) {
      sh.fragmentShader = sh.fragmentShader.replace("#include <opaque_fragment>",
        "{ float ndv=abs(dot(normalize(vViewPosition),normal)); vec3 dc=diffuseColor.rgb; float hi=max(dc.r,max(dc.g,dc.b)), lo=min(dc.r,min(dc.g,dc.b)), sat=clamp((hi-lo)*1.7,0.,1.); vec3 deep=dc*mix(dc,vec3(1.),.35);\n" +
        " float foc=pow(max(0.,dot(normal,normalize(vec3(.6,-.45,.5)))),5.); float lit=.45+.55*clamp(dot(reflectedLight.directDiffuse+reflectedLight.indirectDiffuse,vec3(.8)),0.,1.);\n" +
        " vec3 b=(mix(deep*.55,dc,smoothstep(.02,.9,ndv))+dc*foc*.6)*lit*mix(1.,1.12,sat); vec3 sp=reflectedLight.directSpecular+reflectedLight.indirectSpecular; float s=clamp(max(sp.r,max(sp.g,sp.b)),0.,1.);\n" +
        " float a0=clamp(opacity*mix(.5,1.,sat)+(1.-sat)*.38*pow(1.-ndv,1.6),0.,.96); float a=a0+(1.-a0)*s*.8; gl_FragColor=vec4((b*a0+sp*.9)/max(a,.002),a); }");
    };
    m.customProgramCacheKey = function () { return "x3b-lq"; }; m.needsUpdate = true; return m;
  }
  /* атом: тығыз, жылтыр шар, шетінде жұмсақ жарық жиек */
  function atom(m) {
    if (!m || m.__at) return m; m.__at = 1; m.roughness = .32; m.metalness = 0; m.envMapIntensity = .75;
    m.onBeforeCompile = function (sh) {
      sh.fragmentShader = sh.fragmentShader.replace("#include <opaque_fragment>",
        "{ float f=pow(1.-abs(dot(normalize(vViewPosition),normal)),2.6); float up=.5+.5*dot(normal,normalize(vec3(-.3,.9,.2))); outgoingLight+=diffuseColor.rgb*f*(.25+.75*up)*.85+vec3(.5,.62,.8)*f*up*.18; outgoingLight*=mix(.74,1.,up); }\n#include <opaque_fragment>");
    };
    m.customProgramCacheKey = function () { return "x3b-at"; }; m.needsUpdate = true; return m;
  }

  /* ---------- үстел беті: ортасы жарық, шеті фонға сіңеді ---------- */
  function fadeA() { return cvt("x3b_fade", 256, 256, function (g, w, h) { var q = g.createRadialGradient(w / 2, h / 2, w * .1, w / 2, h / 2, w * .5); q.addColorStop(0, "#fff"); q.addColorStop(.45, "#d8d8d8"); q.addColorStop(.75, "#5a5a5a"); q.addColorStop(1, "#000"); g.fillStyle = q; g.fillRect(0, 0, w, h); }); }
  function grain() { return P.nrm("x3b_grain", 256, 256, function (g, w, h, R) { var I = g.createImageData(w, h), d = I.data; for (var i = 0; i < d.length; i += 4) { d[i] = d[i + 1] = d[i + 2] = 128 + (R() - .5) * 60; d[i + 3] = 255; } g.putImageData(I, 0, 0); }, .7); }
  function rgh() { return cvt("x3b_rgh", 512, 512, function (g, w, h, R) { g.fillStyle = "rgb(0,170,0)"; g.fillRect(0, 0, w, h); for (var i = 0; i < 60; i++) { var x = R() * w, y = R() * h, r = 40 + R() * 90, q = g.createRadialGradient(x, y, 0, x, y, r), v = i % 2 ? 205 : 120; q.addColorStop(0, "rgba(0," + v + ",0,.16)"); q.addColorStop(1, "rgba(0," + v + ",0,0)"); g.fillStyle = q; g.fillRect(0, 0, w, h); } }); }
  function desk(U, o) {
    o = o || {}; var g = new T.CircleGeometry(o.r || 17, 72), n = grain(), m = std({ color: o.color || 0x7f8b95, roughness: .62, metalness: 0, transparent: true, alphaMap: fadeA(), envMapIntensity: .55, roughnessMap: rgh() });
    m.normalMap = n.clone(); m.normalMap.wrapS = m.normalMap.wrapT = T.RepeatWrapping; m.normalMap.repeat.set(26, 26); m.normalMap.needsUpdate = true; m.normalScale = new T.Vector2(.35, .35);
    var d = new T.Mesh(g, m); d.rotation.x = -PI / 2; d.position.set(o.x || 0, o.y || 0, o.z || 0); d.receiveShadow = true; d.userData.floor = 1; d.userData.thin = 1; d.renderOrder = -5; if (o.info) d.userData.info = o.info; U.scene.add(d); return d;
  }
  function blobT() { return cvt("x3b_blob", 128, 128, function (g, w, h) { var q = g.createRadialGradient(64, 64, 6, 64, 64, 63); q.addColorStop(0, "rgba(0,0,0,1)"); q.addColorStop(.55, "rgba(0,0,0,.5)"); q.addColorStop(1, "rgba(0,0,0,0)"); g.fillStyle = q; g.fillRect(0, 0, w, h); }, 1); }
  function sh(U, x, z, w, d, op, y) { var o = new T.Mesh(new T.PlaneGeometry(w, d), own(new T.MeshBasicMaterial({ map: blobT(), color: 0, transparent: true, opacity: op || .5, depthWrite: false }))); o.rotation.x = -PI / 2; o.position.set(x, y || .006, z); o.renderOrder = -4; o.userData.keep = 1; o.userData.shade = 1; U.scene.add(o); return o; }
  function causT() { return cvt("x3b_caus", 256, 256, function (g, w, h) { var I = g.createImageData(w, h), d = I.data; for (var y = 0; y < h; y++) for (var x = 0; x < w; x++) { var u = x / 127.5 - 1, v = y / 127.5 - 1, r = Math.sqrt(u * u + v * v), a = Math.atan2(v, u), rim = Math.exp(-Math.pow((r - .7 - .03 * Math.sin(a * 3)) / .07, 2)) * (.4 + .6 * Math.pow(Math.max(0, Math.cos(a - .8)), 2)), core = Math.exp(-Math.pow((u - .25) / .3, 2) - Math.pow((v - .2) / .26, 2)), k = (Math.max(0, 1 - r) * .4 + rim * .22 + core * .95) * (r < 1 ? Math.min(1, (1 - r) * 6) : 0), i = (y * w + x) * 4, z = Math.min(255, k * 235); d[i] = d[i + 1] = d[i + 2] = z; d[i + 3] = 255; } g.putImageData(I, 0, 0); }); }
  function caus(U, x, z, w, d, col, op) { var o = new T.Mesh(new T.PlaneGeometry(w, d), own(new T.MeshBasicMaterial({ map: causT(), color: C(col), transparent: true, opacity: op, blending: T.AdditiveBlending, depthWrite: false }))); o.rotation.x = -PI / 2; o.position.set(x, .012, z); o.renderOrder = -3; o.userData.keep = 1; o.userData.shade = 1; U.scene.add(o); return o; }

  /* ---------- ортақ дайындық ---------- */
  function light(U, o) {
    o = o || {}; var S = U.scene, key = null; S.environment = env(U.R, o); S.environmentIntensity = o.env || .75;
    S.traverse(function (l) { if (l.isHemisphereLight) { l.intensity = o.hemi == null ? .3 : o.hemi; l.color = C(0xeaf2fb); l.groundColor = C(0x4a525c); l.__lin = 1; } else if (l.isDirectionalLight) { if (!key) { key = l; l.intensity = o.key || 1.9; l.color = C(0xfff3e2); l.position.fromArray(o.kp || [-7, 12, 5]); } else { l.intensity = o.rim || .9; l.color = C(0xcfe0ff); l.position.set(7, 6, -8); } } });
    if (key) { key.castShadow = true; key.shadow.mapSize.set(low ? 1024 : 2048, low ? 1024 : 2048); var c = key.shadow.camera, r = o.sr || 8; c.left = -r; c.right = r; c.top = r; c.bottom = -r; c.near = 1; c.far = 40; c.updateProjectionMatrix(); key.shadow.bias = -4e-4; key.shadow.normalBias = .03; key.shadow.radius = 5; if (key.shadow.map) { key.shadow.map.dispose(); key.shadow.map = null; } }
    return key;
  }
  function drop(o) { if (o && o.parent) o.parent.remove(o); }
  function meshes(S) { var a = []; S.traverse(function (o) { if (o.isMesh) a.push(o); }); return a; }
  function info(o) { var i = o.userData.info; return i && i[0] || ""; }
  function by(L, s) { return L.filter(function (o) { return info(o).indexOf(s) === 0; })[0]; }
  function isBox(o, w, h, d) { var p = o.geometry.parameters || {}; return o.geometry.type === "BoxGeometry" && Math.abs(p.width - w) < .01 && Math.abs(p.height - h) < .01 && (d == null || Math.abs(p.depth - d) < .01); }
  function clearOld(U) { meshes(U.scene).forEach(function (o) { if (o.userData.floor || /^Зертхана үстелі/.test(info(o)) || isBox(o, 9, .25) || isBox(o, 10, .25)) drop(o); }); }
  function metal(o, c, r) { return std({ color: c || 0xaab2ba, metalness: .62, roughness: r || .28, envMapIntensity: 1.35 }); }
  /* жиегі жұмырланған қорап */
  function rbox(w, h, d, r) { r = Math.min(r || .04, w / 2.1, h / 2.1); var s = new T.Shape(), a = w / 2 - r, b = h / 2 - r; s.absarc(a, b, r, 0, PI / 2); s.absarc(-a, b, r, PI / 2, PI); s.absarc(-a, -b, r, PI, 1.5 * PI); s.absarc(a, -b, r, 1.5 * PI, 2 * PI); var e = Math.min(r * .6, d / 4), g = new T.ExtrudeGeometry(s, { depth: d - 2 * e, bevelEnabled: true, bevelSize: e, bevelThickness: e, bevelSegments: 3, curveSegments: 8 }); g.translate(0, 0, -d / 2 + e); s = g.attributes.position; return g; }
  /* шүмегі бар стақан */
  function beaker(R, h) {
    var p = [[0, .05], [R * .86, .05], [R * .95, .09], [R * .985, .2], [R, h * .5], [R, h * .92], [R * 1.02, h * .97], [R * 1.07, h], [R * 1.085, h + .02], [R * 1.05, h + .035], [R * .97, h * .96], [R * .955, h * .9], [R * .95, .24], [R * .9, .13], [R * .8, .1], [0, .1]], g = lathe(p, 96), a = g.attributes.position;
    for (var i = 0; i < a.count; i++) { var x = a.getX(i), y = a.getY(i), z = a.getZ(i), an = Math.atan2(z, x), k = Math.exp(-Math.pow((an + 0) / .2, 2)) * Math.max(0, (y - h * .84) / (h * .19)); if (k > 0) { a.setX(i, x + .2 * k * k * R); a.setY(i, y - .03 * k); } }
    g.computeVertexNormals(); return g;
  }
  function liquid(R, y0, y1) { return lathe([[0, y0], [R * .82, y0], [R * .94, y0 + .05], [R, y0 + .16], [R, y1 + .035], [R * .975, y1 + .012], [R * .93, y1], [0, y1]], 72); }
  var CM = new T.Matrix4();

  window.X3B = { C: C, own: own, std: std, env: env, glass: glass, liq: liq, atom: atom, desk: desk, sh: sh, caus: caus, light: light, metal: metal, rbox: rbox, beaker: beaker, liquid: liquid, low: low };
  var UP = {};
  /* ========== Гальваникалық элемент ========== */
  UP.cell = function (U, r) {
    var S = U.scene, L = meshes(S); clearOld(U); light(U, { wall: 0x6d7a86 }); desk(U, { r: 13, info: ["Зертхана үстелі", "Тәжірибе 25 °C-та, 1 моль/л ерітінділермен жүргізілсе, вольтметр дәл 1,10 В көрсетеді."] });
    var gm = glass(own(new T.MeshPhysicalMaterial({ side: T.DoubleSide }))), sc = [];
    [-2.4, 2.4].forEach(function (x, i) {
      var G = L.filter(function (o) { return o.parent && o.parent !== S && Math.abs(o.parent.position.x - x) < .01 && o.parent.children.length >= 5; })[0]; if (!G) return; G = G.parent;
      G.children.slice().forEach(function (o) { var p = o.geometry.parameters || {}; if (o.userData.info) { o.geometry = liquid(1.135, -.94, 1.02); o.renderOrder = 1; liq(o.material); if (!i) o.material.color.set(0xb9d6e2); } else if (o.material.map) { sc.push(o); o.renderOrder = 4; } else G.remove(o); });
      var b = new T.Mesh(beaker(1.25, 2.8), gm); b.renderOrder = 3; b.rotation.y = i ? 0 : PI; b.userData.info = ["Стақан", "Екі жартылай элемент бөлек стақанда тұрады, сондықтан Cu²⁺ иондары мырышқа тікелей жете алмайды."]; G.add(b);
      sh(U, x, 0, 3.6, 3.6, .62); caus(U, x + .95, .75, 2.6, 2.4, i ? 0x4f9ae0 : 0xdfeef6, i ? .24 : .1);
    });
    /* электродтар: жиегі жұмыр, беті бедерлі */
    [["Мырыш", 0x9da7b0], ["Мыс", 0xc8764a]].forEach(function (q, i) { var o = by(L, q[0]); if (!o) return; o.geometry = rbox(.7, 3.3, .12, .05); o.receiveShadow = true; var m = o.material; m.normalMap = P.paintN().clone(); m.normalMap.needsUpdate = true; m.normalMap.repeat.set(1.4, 1); m.normalMap.wrapS = m.normalMap.wrapT = T.RepeatWrapping; m.normalScale = new T.Vector2(.3, .3); own(m); m.map = null; m.color = C(i ? 0xc57048 : 0xb2bac2); m.metalness = i ? .72 : .6; m.roughness = i ? .34 : .44; m.envMapIntensity = 1.3; m.needsUpdate = true; });
    /* тотығу мен тұну белгілері: мырыштағы ойықтар, мыстағы жаңа кристалдар */
    var cr = new T.InstancedMesh(new T.IcosahedronGeometry(1, 0), std({ color: 0xd07a48, metalness: .8, roughness: .42 }), 260), pit = new T.InstancedMesh(new T.SphereGeometry(1, 8, 6), std({ color: 0x4e565e, metalness: .4, roughness: .8 }), 150), O = new T.Object3D(), i;
    for (i = 0; i < 260; i++) { var e = H.rnd, f = i % 2 ? 1 : -1; O.position.set(2.4 + .68 * (e(i) - .5), .18 + 1.85 * e(i + 300), f * .062); O.rotation.set(6 * e(i + 5), 6 * e(i + 6), 0); O.scale.setScalar(.012 + .026 * e(i + 9)); O.updateMatrix(); cr.setMatrixAt(i, O.matrix); }
    for (i = 0; i < 150; i++) { O.position.set(-2.4 + .64 * (H.rnd(i + 20) - .5), .18 + 1.85 * H.rnd(i + 320), (i % 2 ? 1 : -1) * .06); O.rotation.set(0, 0, 0); O.scale.set(.012 + .02 * H.rnd(i + 2), .012 + .03 * H.rnd(i + 3), .006); O.updateMatrix(); pit.setMatrixAt(i, O.matrix); }
    cr.userData.info = ["Тұнған мыс", "Cu²⁺ иондары электрон қабылдап, катод бетіне мыс болып қонады: масса артады."]; pit.userData.info = ["Еріген жерлер", "Мырыш атомдары ион болып ерітіндіге кеткен орындар: масса кемиді."]; S.add(cr, pit);
    var br = by(L, "Тұз көпірі"); if (br) { glass(br.material, 1.3); br.renderOrder = 3; var cv = br.geometry.parameters.path, gel = new T.Mesh(new T.TubeGeometry(cv, 90, .155, 16, false), liq(own(new T.MeshPhysicalMaterial({ color: C(0xdfe7e2), opacity: .5, transparent: true })))); gel.renderOrder = 2; S.add(gel); [0, 1].forEach(function (k) { var p = cv.getPointAt(k), c = new T.Mesh(new T.CylinderGeometry(.165, .165, .16, 20), std({ color: 0xf3efe4, roughness: .95 })); c.position.copy(p).add(new T.Vector3(0, .06, 0)); c.userData.info = ["Мақта тығын", "Көпірдегі ерітіндінің ағып кетпеуі үшін; иондар ол арқылы өте алады."]; S.add(c); }); }
    var wr = by(L, "Сым"); if (wr) { wr.castShadow = true; wr.material.roughness = .5; wr.material.envMapIntensity = .8; }
    var vm = by(L, "Вольтметр"); if (vm) { vm.geometry = rbox(1.5, 1, .45, .12); vm.material.roughness = .5; vm.material.metalness = 0; }
    var cu = by(L, "CuSO₄"), up = r.update; r.update = function (a, t, s) { /* сызба/рентген режимінде ортақ материалдың мөлдірлігі бұзылмасын */ var gh = cu && cu.userData.m0 && cu.material !== cu.userData.m0 ? cu.material : null, o0 = gh && gh.opacity; up(a, t, s); if (gh) gh.opacity = o0; sc.forEach(function (o) { o.visible = true; }); };
    return r;
  };

  /* ========== Титрлеу ========== */
  UP.titr = function (U, r) {
    var S = U.scene, L = meshes(S); clearOld(U); light(U, {}); desk(U, { r: 14, info: ["Зертхана үстелі", "Титрлеуді тегіс, жарық жерде жүргіземіз."] });
    var bu = by(L, "Бюретка"), fl = by(L, "Конус колба"), hc = by(L, "HCl"), na = by(L, "NaOH"), pl = by(L, "Ақ тақта"), base = by(L, "Штатив табаны"), rod = by(L, "Штатив"), gm = glass(own(new T.MeshPhysicalMaterial({ side: T.DoubleSide })));
    rod = L.filter(function (o) { return info(o) === "Штатив"; })[0]; var st = metal(0, 0xb4bcc4, .24); if (rod) rod.material = st; if (base) { base.geometry = rbox(2.2, .18, 1.4, .07); base.material = std({ color: 0x2f363d, roughness: .5, metalness: .35 }); base.receiveShadow = true; }
    L.forEach(function (o) { if (isBox(o, 2.6, .12) || o.geometry.type === "TorusGeometry") o.material = st; if (o.geometry.type === "CylinderGeometry" && Math.abs(o.position.y - 4.45) < .01) drop(o); });
    if (bu) { bu.geometry = lathe([[.045, -2.75], [.03, -3.1], [.05, -3.1], [.075, -2.75], [.09, -2.45], [.165, -2.2], [.185, -2.05], [.185, 2.2], [.2, 2.24], [.18, 2.26], [.15, 2.2], [.15, -2.05], [.13, -2.17], [.06, -2.42], [.045, -2.75]], 48); bu.material = gm; bu.renderOrder = 3; }
    if (na) { liq(na.material); na.material.color.set(0xb4d3e0); na.renderOrder = 1; }
    if (fl) { fl.geometry = lathe([[0, 0], [1.02, 0], [1.13, .04], [1.17, .14], [1.13, .32], [.47, 1.72], [.39, 1.98], [.39, 2.46], [.46, 2.52], [.47, 2.57], [.42, 2.59], [.35, 2.5], [.345, 1.98], [.42, 1.7], [1.08, .3], [1.11, .15], [1.07, .09], [.98, .06], [0, .06]], 96); fl.material = gm; fl.renderOrder = 3; }
    if (hc) { hc.geometry = lathe([[0, .055], [.98, .055], [1.06, .09], [1.095, .16], [1.06, .3], [.715, 1.04], [.69, 1.06], [.655, 1.045], [0, 1.04]], 72); hc.renderOrder = 1; liq(hc.material); }
    if (pl) { pl.geometry = rbox(2.4, .06, 2.4, .02); pl.material.roughness = .32; pl.material.envMapIntensity = .5; }
    var cl = [8.4, 6.2].map(function (y) { var g = new T.Group(), h = std({ color: 0x3a434c, roughness: .55, metalness: .3 }), a = new T.Mesh(rbox(.34, .34, .34, .06), h), k = new T.Mesh(new T.CylinderGeometry(.09, .09, .3, 20), st); a.position.set(-2.6, y, -.4); k.rotation.x = PI / 2; k.position.set(-2.6, y, -.12); g.add(a, k); if (y < 8) { var b = new T.Mesh(new T.BoxGeometry(2.4, .1, .1), st), t = new T.Mesh(new T.TorusGeometry(.215, .045, 12, 32), std({ color: 0x37505a, roughness: .8 })); b.position.set(-1.4, y, -.22); t.position.set(0, y, 0); t.rotation.x = PI / 2; g.add(b, t); } g.userData.info = ["Муфта мен қысқыш", "Бюретканы штативке тік бекітеді."]; g.traverse(function (o) { o.castShadow = true; }); S.add(g); return g; });
    sh(U, 0, 0, 4.2, 4.2, .5); sh(U, -2.6, -.4, 3.4, 2.6, .65); var cs = caus(U, .95, .8, 2.6, 2.4, 0xffc4dc, .0); cs.position.y = .066;
    var up = r.update, mx = new T.Mesh(new T.SphereGeometry(1, 24, 16), own(new T.MeshBasicMaterial({ map: U.glow, color: C(0xff5fa6), transparent: true, opacity: 0, depthWrite: false }))); drop(mx);
    r.update = function (a, t, s) { up(a, t, s); if (fl) { var q = s >= 3 ? .05 : 0; fl.position.x = q * Math.sin(5 * t); fl.position.z = q * Math.cos(5 * t); hc.position.x = fl.position.x; hc.position.z = fl.position.z; hc.rotation.x = q * .7 * Math.sin(5 * t); hc.rotation.z = q * .7 * Math.cos(5 * t); } cs.material.opacity += ((s === 4 ? .34 : .06) - cs.material.opacity) * Math.min(1, a * 2); };
    return r;
  };

  /* ========== Хроматография ========== */
  if (X.chrom) X.chrom.noPorts = 1;
  UP.chrom = function (U, r) {
    var S = U.scene, L = meshes(S); clearOld(U); light(U, { wall: 0x6f8076 }); desk(U, { r: 14, color: 0x848f8a }); var gm = glass(own(new T.MeshPhysicalMaterial({ side: T.DoubleSide }))), st = metal(0, 0xb4bcc4, .24);
    var col = by(L, "Хроматографиялық бағана"), sil = by(L, "Силикагель"), el = by(L, "Элюент"), gp = col && col.material;
    L.forEach(function (o) { var p = o.geometry.parameters || {}; if (o.material === gp && o !== col) { if (o.geometry.type === "SphereGeometry" || p.height === .6) drop(o); else { o.material = gm; o.renderOrder = 3; if (p.height === 1.5) o.geometry = lathe([[0, -.75], [.1, -.73], [.17, -.64], [.19, -.55], [.19, .72], [.215, .75], [.2, .77], [.17, .73], [.165, -.54], [.14, -.64], [0, -.7]], 32); } } else if (isBox(o, 2, .18)) { o.geometry = rbox(2, .18, 1.4, .07); o.material = std({ color: 0x2f363d, roughness: .5, metalness: .35 }); } else if (p.radiusTop === .07 || isBox(o, 1.5, .12)) { o.material = st; o.castShadow = true; } else if (isBox(o, 3.4, .5)) { o.castShadow = true; o.material.roughness = .5; } });
    if (col) { col.geometry = lathe([[.05, -4.45], [.03, -4.75], [.055, -4.75], [.085, -4.4], [.1, -3.95], [.42, -3.4], [.455, -3.2], [.455, 3.2], [.5, 3.32], [.74, 3.62], [.8, 3.95], [.74, 4.3], [.5, 4.6], [.46, 4.72], [.5, 4.8], [.46, 4.82], [.42, 4.72], [.46, 4.58], [.7, 4.27], [.76, 3.95], [.7, 3.65], [.46, 3.35], [.415, 3.2], [.415, -3.2], [.38, -3.38], [.06, -3.95], [.05, -4.45]], 72); col.material = gm; col.renderOrder = 3; }
    if (sil) { var N = P.nrm("x3b_sil", 256, 256, function (g, w, h, R) { g.fillStyle = "#777"; g.fillRect(0, 0, w, h); for (var i = 0; i < 5200; i++) { var v = 90 + 150 * R() | 0; g.fillStyle = "rgb(" + v + "," + v + "," + v + ")"; g.beginPath(); g.arc(R() * w, R() * h, 1 + 2 * R(), 0, 7); g.fill(); } }, 2.2).clone(); N.wrapS = N.wrapT = T.RepeatWrapping; N.repeat.set(3, 7); N.needsUpdate = true; sil.material.normalMap = N; sil.material.normalScale = new T.Vector2(.7, .7); sil.material.envMapIntensity = .5; sil.geometry = new T.CylinderGeometry(.388, .388, 5.6, 48); var wool = new T.Mesh(new T.CylinderGeometry(.4, .12, .42, 32), std({ color: 0xf6f3ea, roughness: 1 })); wool.position.set(0, 2.33, 0); wool.userData.info = ["Мақта қабаты", "Силикагельдің төгіліп кетуіне жол бермейді, сұйықты өткізеді."]; S.add(wool); var sand = new T.Mesh(new T.CylinderGeometry(.392, .392, .16, 40), std({ color: 0xcdb58a, roughness: 1 })); sand.position.set(0, 8.2, 0); sand.userData.info = ["Құм қабаты", "Үстінен еріткіш құйғанда сорбент беті бұзылмауы үшін."]; S.add(sand); }
    if (el) { el.geometry = new T.CylinderGeometry(.41, .41, .9, 40); liq(el.material); el.renderOrder = 1; }
    L.forEach(function (o) { if (info(o).indexOf("Фракция") === 0) { liq(o.material); o.renderOrder = 1; } });
    var pt = by(L, "Жұқа қабатты"); if (pt) { var q = new T.Mesh(new T.BoxGeometry(1.42, 2.82, .03), std({ color: 0xeef0ea, roughness: .7 })); q.position.copy(pt.position); q.rotation.copy(pt.rotation); q.translateZ(-.02); q.castShadow = true; S.add(q); }
    var J = L.filter(function (o) { return isBox(o, 1.8, 3.4); })[0]; if (J) { J.material = gm; J.renderOrder = 3; J.position.y = 1.72; var ev = new T.Mesh(new T.BoxGeometry(1.7, .26, .9), liq(own(new T.MeshPhysicalMaterial({ color: C(0xd6e8df), opacity: .5, transparent: true })))); ev.position.set(-3, .2, .2); ev.rotation.y = .35; ev.renderOrder = 1; ev.userData.info = ["Еріткіш", "Пластинаның төменгі шеті ғана батады, старт сызығы сұйықтан жоғары тұрады."]; S.add(ev); }
    sh(U, -.9, -.6, 3.2, 2.6, .6); sh(U, 1.4, 0, 4.6, 2, .6); sh(U, -3, .2, 2.9, 2.1, .5);
    return r;
  };

  /* ========== Ыдыстар ========== */
  if (X.glass) X.glass.labels.forEach(function (l) { if (l.t === "Мениск түбі") l.o = [-90, -50]; });
  UP.glass = function (U, r) {
    var S = U.scene, seen = new Set(), up = r.update, n = 0, water = null; clearOld(U); light(U, { sr: 12, wall: 0x857c70 }); desk(U, { r: 21, x: 1.6, color: 0x9a948a, info: ["Зертхана үстелі", "Химиялық төзімді жабыны бар."] });
    [[-2.6, -1.18, 3.5], [-4.88, .32, 2.5], [-.17, .32, 3.4], [2.08, .32, 2], [3.83, .82, 1.8], [5.33, 2.07, 1.4], [8.8, 0, 2.2]].forEach(function (q) { sh(U, q[0], q[1], q[2], q[2], .5); });
    var RC = new T.Raycaster(); function inner(o, y) { var b = new T.Box3().setFromObject(o), c = b.getCenter(new T.Vector3()), m = 9; for (var i = 0; i < 6; i++) { var an = 1 + i * 1.047; RC.set(new T.Vector3(c.x, y, c.z), new T.Vector3(Math.cos(an), 0, Math.sin(an))); var h = RC.intersectObject(o, false)[0]; if (h) m = Math.min(m, h.distance); } return { r: m, x: c.x, z: c.z }; }
    function scan() {
      S.updateMatrixWorld(true);
      S.traverse(function (o) {
        if (!o.isMesh || seen.has(o)) return; var nm = (o.parent && o.parent.name || "") + "|" + o.name; if (!/lab_|pCylinder/.test(nm)) return; seen.add(o); var m = o.material;
        if (/lab_/.test(nm)) { m.metalness = 0; m.roughness = .06; m.envMapIntensity = 1.5; m.side = T.DoubleSide; m.depthWrite = false; o.renderOrder = 3; o.castShadow = false;
          m.onBeforeCompile = function (sh) { sh.fragmentShader = sh.fragmentShader.replace("#include <opaque_fragment>", "{ float ndv=abs(dot(normalize(vViewPosition),normal)); float ink=smoothstep(.55,.8,diffuseColor.a); float rim=pow(1.-ndv,2.4); vec3 sp=reflectedLight.directSpecular+reflectedLight.indirectSpecular; float s=max(sp.r,max(sp.g,sp.b)); float a0=mix(.03+rim*.5,diffuseColor.a,ink); float a=clamp(a0+(1.-a0)*min(s*.8,.9),0.,.98); vec3 c=mix(vec3(.5,.6,.64),outgoingLight,ink); gl_FragColor=vec4((c*a0+sp*(1.-ink))/max(a,.002),a); }"); }; m.customProgramCacheKey = function () { return "x3b-lab"; }; m.needsUpdate = true;
          var y = /cylinder_a/.test(nm) ? 3.3 : /cylinder_b/.test(nm) ? 2.4 : /cylinder_c/.test(nm) ? 1.5 : /beaker_a/.test(nm) ? 1.3 : 0;
          if (y) { var q = inner(o, y), R = q.r * .985, y0 = /beaker/.test(nm) ? .14 : .32, mn = /beaker/.test(nm) ? .05 : R * .32, pr = [[0, y0], [R * .9, y0], [R, y0 + .08], [R, y + mn]], k; for (k = 1; k <= 10; k++) { var u = 1 - k / 10; pr.push([R * u, y + mn * Math.pow(u, 3)]); } if (q.r < 3 && q.r > .05) { var w = new T.Mesh(lathe(pr, 64), liq(own(new T.MeshPhysicalMaterial({ color: C(/cylinder_a/.test(nm) ? 0x5aa9dc : 0xb7d9ea), opacity: /cylinder_a/.test(nm) ? .62 : .5, transparent: true })))); w.position.set(q.x, 0, q.z); w.renderOrder = 1; w.userData.info = ["Су", "Беті ойыс: шыны қабырғасына жұғып, шетінде сәл көтеріледі."]; w.userData.m0 = w.material; S.add(w); } }
        } else if (m.transparent) { m.roughness = .35; m.envMapIntensity = .8; o.renderOrder = 2; } else m.roughness = .5;
      });
    }
    r.update = function (a, t, s) { up(a, t, s); if (n++ % 20 === 0 && n < 900) scan(); };
    return r;
  };

  /* ========== Спектрофотометр ========== */
  UP.spectro = function (U, r) {
    var S = U.scene, L = meshes(S), up = r.update, seen = new Set(), n = 0; clearOld(U); light(U, { sr: 7, key: 1.5, env: .6 }); desk(U, { r: 14, info: ["Үстел", "Құрал дірілсіз, тік күн түспейтін жерде тұруы керек."] }); sh(U, 0, .1, 7.6, 6.4, .75);
    L.forEach(function (o) { if (o.geometry.type === "BoxGeometry") { if (isBox(o, .26, .62)) { glass(o.material, 1.4); o.renderOrder = 3; } else if (isBox(o, .22, .42)) { liq(o.material); o.renderOrder = 1; } } });
    function scan() { S.traverse(function (o) { if (!o.isMesh || seen.has(o) || !/^Object_/.test(o.name)) return; seen.add(o); var m = o.material; if (m.metalness > .9 && m.color.r < .2) { m.roughness = .5; m.metalness = .55; } if (!m.transparent && !m.map && m.metalness < .5 && m.color.r > .08) { m.normalMap = grain().clone(); m.normalMap.wrapS = m.normalMap.wrapT = T.RepeatWrapping; m.normalMap.repeat.set(9, 9); m.normalMap.needsUpdate = true; m.normalScale = new T.Vector2(.18, .18); m.roughness = .52; m.metalness = 0; m.envMapIntensity = .8; m.needsUpdate = true; } o.castShadow = o.receiveShadow = !m.transparent; }); }
    r.update = function (a, t, s) { up(a, t, s); if (n++ % 20 === 0 && n < 900) scan(); };
    return r;
  };

  /* ========== Атомдар ========== */
  function balls(S) { S.traverse(function (o) { if (!o.isMesh || o.userData.floor) return; var g = o.geometry.type, m = o.material; if (Array.isArray(m) || !m || !m.isMeshStandardMaterial) return; if (g === "SphereGeometry") { if (m.transparent && !m.__cloud && m.opacity < .6 && m.emissive && m.emissive.r + m.emissive.b > .02) cloud(m); else if (!m.__cloud) atom(m); o.castShadow = !m.__cloud; o.receiveShadow = !m.__cloud; } else if (g === "CylinderGeometry") { m.roughness = .42; m.metalness = .1; m.envMapIntensity = .7; o.castShadow = true; } }); }
  function cloud(m) { m.__cloud = 1; m.onBeforeCompile = function (sh) { sh.fragmentShader = sh.fragmentShader.replace("#include <opaque_fragment>", "{ float ndv=abs(dot(normalize(vViewPosition),normal)); float f=pow(1.-ndv,1.6); gl_FragColor=vec4(diffuseColor.rgb*(.75+.9*f)+vec3(.12)*f, mix(.2,.72,f)*opacity*1.9); }"); }; m.customProgramCacheKey = function () { return "x3b-cl"; }; m.needsUpdate = true; }
  UP.nacl = function (U, r) {
    var S = U.scene; light(U, { wall: 0x6b6390, env: .7, key: 2.1, kp: [-6, 11, 7] }); S.traverse(function (o) { if (o.isInstancedMesh) { o.geometry = new T.SphereGeometry(o.geometry.parameters.radius, low ? 24 : 40, low ? 14 : 24); o.receiveShadow = true; } }); balls(S);
    S.traverse(function (o) { if (o.isMesh && o.material.isShadowMaterial) o.material.opacity = .5; }); return r;
  };
  UP.vsepr = function (U, r) {
    var S = U.scene, up = r.update, last = -1; light(U, { wall: 0x5c6c94, env: .8, key: 2.1, kp: [-5, 8, 7] }); r.update = function (a, t, s) { up(a, t, s); if (s !== last) { last = s; balls(S); var an = /\(([^)]*°)\)/.exec(X.vsepr.steps[s].t), tx = an ? an[1] : ""; S.traverse(function (o) { if (o.isSprite && o.material.map && o.material.map.image && o.material.map.image.width === 256) { o.scale.set(1.5, .56, 1); o.material.depthTest = false; o.renderOrder = 20; var g = o.material.map.image.getContext("2d"); g.clearRect(0, 0, 256, 96); g.fillStyle = "rgba(12,18,30,.86)"; g.beginPath(); g.roundRect ? g.roundRect(8, 8, 240, 80, 22) : g.rect(8, 8, 240, 80); g.fill(); g.fillStyle = "#ffd97a"; g.font = "600 44px sans-serif"; g.textAlign = "center"; g.fillText(tx, 128, 63); o.material.map.needsUpdate = true; } }); } }; return r;
  };
  if (X.sn2) { X.sn2.steps[4].cam = [.4, .25, 14.5]; X.sn2.steps[4].tg = [1.6, 0, 0]; X.sn2.labels.forEach(function (l) { if (l.t === "Br") l.s = [0, 1, 2]; }); X.sn2.labels.push({ p: [3.6, 0, 0], t: "Br", u: "кетуші топ", o: [60, -40], s: [3] }, { p: [5.5, 0, 0], t: "Br⁻", u: "бромид-ион", o: [50, -50], s: [4] }); }
  UP.sn2 = function (U, r) {
    var S = U.scene, up = r.update, L = meshes(S); light(U, { wall: 0x7b6488, env: .8, key: 2.1, kp: [-5, 8, 7] }); balls(S);
    var c = by(L, "Көміртек"), b = by(L, "Бром"), o = by(L, "Оттек"), lob = function (h) { var m = new T.MeshStandardMaterial({ color: C(h), transparent: true, opacity: .4, depthWrite: false, emissive: C(h), emissiveIntensity: .3 }); own(m); cloud(m); var q = new T.Mesh(new T.SphereGeometry(1, 32, 22), m); q.userData.keep = 0; S.add(q); return q; };
    /* бөлінбеген жұп (оттек) және көміртек–бром байланысының артқы бос қалақшасы: шабуыл дәл соған бағытталады */
    var lp = lob(0x7db4ff), bk = lob(0xffb86a); lp.userData.info = ["Оттектің бөлінбеген жұбы", "Нуклеофил жаңа байланысты осы электрон жұбымен түзеді."]; bk.userData.info = ["σ* орбиталінің артқы қалақшасы", "C–Br байланысының бос (босаңдататын) орбиталі. Электрон жұбы осында келеді, сондықтан шабуыл бромға қарама-қарсы жақтан өтеді."];
    r.update = function (a, t, s) { up(a, t, s); if (!c || !o || !b) return; var d = Math.abs(o.position.x - c.position.x), k = Math.max(0, Math.min(1, (d - 1.5) / .8)); lp.position.set(o.position.x + .52, 0, 0); lp.scale.set(.55, .3, .3); bk.position.set(-.72, 0, 0); bk.scale.set(.55, .36, .36); lp.material.opacity = .42 * k; bk.material.opacity = .36 * k * (b.position.x < 2.4 ? 1 : 0); lp.visible = lp.material.opacity > .02; bk.visible = bk.material.opacity > .02; };
    return r;
  };

  /* ========== Орбитальдар: |ψ|² көлемді бұлты ========== */
  UP.orb = function (U, r) {
    var S = U.scene, up = r.update, on = r.onStep, pts = null, order = [0, 1, 2, 6, 3, 4, 5], LL = [5, 14, 13, 13, 24, 22, 22], ids = [0, 1, 2, 3, 4, 5, 6];
    S.traverse(function (o) { if (o.isPoints) pts = o; });
    function psi(i, x, y, z, e) { var q = Math.exp; return i === 0 ? q(-e) : i === 1 ? (2 - e) * q(-e / 2) : i === 2 ? z * q(-e / 2) : i === 3 ? 0 : i === 4 ? z * (e - 6) * q(-e / 3) : i === 5 ? (3 * z * z - e * e) * q(-e / 3) : x * y * q(-e / 3); }
    var mxs = ids.map(function (i) { var L = LL[i], m = 0; for (var a = 0; a < 26; a++) for (var b = 0; b < 26; b++) for (var c = 0; c < 26; c++) { var x = (a / 25 * 2 - 1) * L, y = (b / 25 * 2 - 1) * L, z = (c / 25 * 2 - 1) * L, e = Math.sqrt(x * x + y * y + z * z), v = i === 3 ? Math.abs(z) * Math.exp(-e / 2) : psi(i, x, y, z, e); m = Math.max(m, v * v); } return m; });
    var u = { uA: { value: 0 }, uB: { value: 0 }, uM: { value: 1 }, uLa: { value: 5 }, uLb: { value: 5 }, uXa: { value: 1 }, uXb: { value: 1 }, uC: { value: new T.Vector3() }, uR: { value: 0 }, uO: { value: 1 }, uN: { value: low ? 34 : 60 } }, R = 4.6, N = low ? 34 : 60;
    var m = own(new T.ShaderMaterial({ uniforms: u, transparent: true, depthWrite: false, side: T.BackSide, vertexShader: "varying vec3 vP; void main(){ vP=(modelMatrix*vec4(position,1.)).xyz; gl_Position=projectionMatrix*viewMatrix*vec4(vP,1.); }",
      fragmentShader: "uniform float uN,uM,uLa,uLb,uXa,uXb,uR,uO; uniform int uA,uB; varying vec3 vP;\n" +
        "vec4 cl(int i,vec3 s,float L,float mx){ vec3 q=vec3(s.x,s.z,s.y)*L/4.2; float e=length(q), v=0.; vec3 P=vec3(.10,.38,1.), M=vec3(1.,.36,.10);\n" +
        " if(i==3){ vec3 w=q*q*exp(-e)/mx; float d=w.x+w.y+w.z; return vec4((w.x*vec3(.10,.38,1.)+w.y*vec3(1.,.20,.12)+w.z*vec3(.12,.75,.30))/max(d,1e-5),d); }\n" +
        " if(i==0) v=exp(-e); else if(i==1) v=(2.-e)*exp(-e*.5); else if(i==2) v=q.z*exp(-e*.5); else if(i==4) v=q.z*(e-6.)*exp(-e/3.); else if(i==5) v=(3.*q.z*q.z-e*e)*exp(-e/3.); else v=q.x*q.y*exp(-e/3.); return vec4(v>0.?P:M,v*v/mx); }\n" +
        "vec4 den(vec3 s){ vec4 b=cl(uB,s,uLb,uXb); if(uM<.999){ vec4 a=cl(uA,s,uLa,uXa); float d=mix(a.a,b.a,uM); b=vec4(mix(a.rgb*a.a,b.rgb*b.a,uM)/max(d,1e-5),d); } b.a=smoothstep(.035,.62,pow(clamp(b.a,0.,1.),.8)); return b; }\n" +
        "void main(){ vec3 ro=cameraPosition, rd=normalize(vP-ro); float b=dot(ro,rd), c=dot(ro,ro)-" + (R * R).toFixed(2) + ", h=b*b-c; if(h<0.) discard; h=sqrt(h); float t0=max(0.,-b-h), t1=-b+h; const int N=" + N + "; float dt=(t1-t0)/uN, j=fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715)))); vec3 acc=vec3(0.); float tr=1.; float cr=cos(-uR), sr=sin(-uR); vec3 Ld=normalize(vec3(-.5,.8,.35));\n" +
        " for(int i=0;i<N;i++){ if(float(i)>=uN) break; vec3 p=ro+rd*(t0+dt*(float(i)+j)); p=vec3(cr*p.x+sr*p.z,p.y,-sr*p.x+cr*p.z); vec4 d=den(p); if(d.a>.012){ float s=clamp((d.a-den(p+vec3(cr*Ld.x+sr*Ld.z,Ld.y,-sr*Ld.x+cr*Ld.z)*.28).a)*2.4+.62,.25,1.35); float a=1.-exp(-d.a*dt*2.1); acc+=tr*a*(d.rgb*s+vec3(.35,.4,.5)*pow(d.a,3.)*.5); tr*=1.-a; if(tr<.03) break; } }\n" +
        " float al=(1.-tr); gl_FragColor=vec4(acc/max(al,.001)*1.15,al*uO); \n#include <tonemapping_fragment>\n#include <colorspace_fragment>\n }" }));
    var v = new T.Mesh(new T.SphereGeometry(R, 32, 20), m); v.renderOrder = 2; v.userData.keep = 1; v.userData.noPick = 1; v.raycast = function () {}; S.add(v);
    if (pts) { pts.renderOrder = 3; }
    var fc = 0, ft = 0, lv = 0; r.onStep = function (i) { if (on) on(i); u.uA.value = u.uB.value; u.uLa.value = u.uLb.value; u.uXa.value = u.uXb.value; u.uB.value = ids[[0, 1, 2, 3, 4, 5, 6][i]]; u.uLb.value = LL[u.uB.value]; u.uXb.value = mxs[u.uB.value]; u.uM.value = 0; };
    r.update = function (a, t, s) { up(a, t, s); u.uM.value = Math.min(1, u.uM.value + a / 1.1); if (pts) { pts.material.size = .045; pts.material.opacity = .55; pts.material.transparent = true; u.uR.value = pts.rotation.y; }
      /* әлсіз құрылғы: алдымен қадам саны азаяды, болмаса бұлт өшіп, бұрынғы нүктелер қалады */
      if (!document.hidden && a > 0 && a < .5) { ft += a; if (++fc >= 45) { if (ft / fc > .034 && lv < 2) { lv++; if (lv === 1) u.uN.value *= .5; else v.visible = false; } fc = ft = 0; } } if (lv === 2 && pts) { pts.material.size = .1; pts.material.opacity = 1; } };
    return r;
  };

  Object.keys(UP).forEach(function (k) {
    var d = X[k]; if (!d || !d.build) return; var b = d.build;
    d.build = function (U) { var r = b.call(this, U); try { return UP[k](U, r) || r; } catch (e) { console.warn("x3basic " + k, e); return r; } };
  });
  window.X3BASIC = 1;
})();
