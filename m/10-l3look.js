/* L3LOOK-BEGIN */
/* chembilim · 3D зертхана: заттардың шынайы түрі (V219).
   1) Спирт шамының жалыны — шейдер: көк түбі, сары ұшы, тербеліс; жалын сынағында элемент түсіне боялады.
   2) Шыны мен сұйық — Френель эффектісі: шеттері жарқырайды, су мөлдір, түсті ерітінді қанық.
   3) Әр элемент өз пішінінде: Fe — шеге мен үгінді, Cu/Ag — сым, Mg — таспа, Na/K — керосин астында,
      Li — вазелинде, S — сары ұнтақ, I₂ — қара-күлгін қабыршақ, C — көмір, Zn/Sn/Al — түйіршік, Ni/Pb — дәндер.
      Ыдысқа салынған бөлшек те сол пішінде болады. */
(function boot(n) {
  if (window.CHB_L3LOOK) return;
  /* V231: three.js әлі жүктелмесе күтеміз (window.THREE-ге жүгіну оны синхронды жүктейді); жүктелген сәтте бірден іске қосыламыз */
  if (window.CHB3 && !window.CHB3.ready()) { window.CHB3.on(function () { boot(n); }); return; }
  if (!window.THREE || typeof window.l3mkJar !== "function" || typeof window.l3mkBurner !== "function" || typeof window.l3mkVessel !== "function" || typeof window.l3mats !== "function" || !window.L3SOL) { if ((n || 0) < 600) setTimeout(function () { boot((n || 0) + 1); }, 50); return; }
  window.CHB_L3LOOK = 1;
  var T = THREE;

  /* ---------- көмекшілер ---------- */
  function V2(a) { return a.map(function (p) { return new T.Vector2(Math.max(0, p[0]), p[1]); }); }
  function lathe(p, s) { return new T.LatheGeometry(V2(p), s || 32); }
  function hsh(x, y, z, s) { var t = Math.sin(Math.round(x * 997) * 12.9898 + Math.round(y * 997) * 78.233 + Math.round(z * 997) * 37.719 + s * 4.1) * 43758.5453; return t - Math.floor(t); }
  function rnd(seed) { var s = (seed * 9301 + 49297) % 233280 || 1; return function () { s = (s * 9301 + 49297) % 233280; return s / 233280; }; }
  /* бұдырлы түйіршік: позиция бойынша хэш, сондықтан қырлар ажырамайды */
  function rock(r, det, amp, seed, sy, sx) {
    var g = new T.IcosahedronGeometry(r, det), p = g.attributes.position, v = new T.Vector3();
    for (var i = 0; i < p.count; i++) { v.fromBufferAttribute(p, i); var k = 1 + amp * (hsh(v.x, v.y, v.z, seed) - .5) * 2; v.multiplyScalar(k); v.y *= sy || 1; v.x *= sx || 1; p.setXYZ(i, v.x, v.y, v.z); }
    g.computeVertexNormals(); return g;
  }
  function chunk(w, h, d, seed) { var g = new T.BoxGeometry(w, h, d, 3, 3, 3), p = g.attributes.position, v = new T.Vector3(); for (var i = 0; i < p.count; i++) { v.fromBufferAttribute(p, i); var k = 1 + .12 * (hsh(v.x, v.y, v.z, seed) - .5); v.multiplyScalar(k); p.setXYZ(i, v.x, v.y, v.z); } g.computeVertexNormals(); return g; }
  function nailGeo(L) { var r = L * .05, h = L * .12; return lathe([[0, -L / 2], [r * .15, -L / 2 + L * .015], [r, -L / 2 + L * .13], [r, L / 2 - L * .05], [h, L / 2 - L * .045], [h, L / 2], [0, L / 2]], 14); }
  function coilGeo(R, turns, len, wr) { var pts = [], N = Math.round(turns * 28); for (var i = 0; i <= N; i++) { var a = i / 28 * 2 * Math.PI; pts.push(new T.Vector3(R * Math.cos(a), len * i / N - len / 2, R * Math.sin(a))); } return new T.TubeGeometry(new T.CatmullRomCurve3(pts), N * 2, wr, 6, false); }
  function ribbonGeo(r0, r1, turns, h) { var pos = [], idx = [], N = Math.round(turns * 48); for (var i = 0; i <= N; i++) { var t = i / N, a = t * turns * 2 * Math.PI, r = r0 + (r1 - r0) * t, x = r * Math.cos(a), z = r * Math.sin(a); pos.push(x, -h / 2, z, x, h / 2, z); if (i < N) { var k = i * 2; idx.push(k, k + 1, k + 2, k + 1, k + 3, k + 2); } } var g = new T.BufferGeometry(); g.setAttribute("position", new T.Float32BufferAttribute(pos, 3)); g.setIndex(idx); g.computeVertexNormals(); return g; }
  function heapGeo(r, h, seed) { var g = lathe([[r, 0], [r * .82, h * .25], [r * .55, h * .62], [r * .25, h * .9], [0, h]], 40), p = g.attributes.position, v = new T.Vector3(); for (var i = 0; i < p.count; i++) { v.fromBufferAttribute(p, i); if (v.y > .002) { var k = 1 + .18 * (hsh(v.x * 3, v.y * 3, v.z * 3, seed) - .5); v.x *= k; v.z *= k; v.y *= 1 + .1 * (hsh(v.z, v.x, v.y, seed + 1) - .5); } p.setXYZ(i, v.x, v.y, v.z); } g.computeVertexNormals(); return g; }
  function mat(c, m, r, o) { var x = new T.MeshStandardMaterial({ color: new T.Color(c), metalness: m, roughness: r, envMapIntensity: 1.1 }); if (o) for (var k in o) x[k] = o[k]; return x; }
  function add(g, geo, m, x, y, z, rx, ry, rz) { var o = new T.Mesh(geo, m); o.position.set(x || 0, y || 0, z || 0); o.rotation.set(rx || 0, ry || 0, rz || 0); o.castShadow = true; g.add(o); return o; }

  /* ---------- 1) шыны және сұйық: Френель ---------- */
  function fresnel(m, amt, cap) {
    if (!m || m.userData.fres) return; m.userData.fres = 1;
    m.onBeforeCompile = function (sh) {
      sh.fragmentShader = sh.fragmentShader.replace("#include <dithering_fragment>", "#include <dithering_fragment>\n{ float ndv = abs(dot(normalize(vViewPosition), normal)); float fr = pow(1.0 - ndv, 2.4); gl_FragColor.rgb = mix(gl_FragColor.rgb, vec3(0.93, 0.97, 1.0), fr * " + amt.toFixed(2) + "); gl_FragColor.a = clamp(gl_FragColor.a + fr * " + amt.toFixed(2) + ", 0.0, " + cap.toFixed(2) + "); }");
    };
    m.needsUpdate = true;
  }
  function liquid(m) {
    if (!m || m.userData.liq) return; m.userData.liq = 1;
    m.onBeforeCompile = function (sh) {
      sh.fragmentShader = sh.fragmentShader.replace("#include <dithering_fragment>", "#include <dithering_fragment>\n{ float ndv = abs(dot(normalize(vViewPosition), normal)); float fr = pow(1.0 - ndv, 2.6); vec3 upv = normalize((viewMatrix * vec4(0.0, 1.0, 0.0, 0.0)).xyz); float top = smoothstep(0.7, 0.95, dot(normal, upv));" +
        " vec3 lc = gl_FragColor.rgb; float sat = max(lc.r, max(lc.g, lc.b)) - min(lc.r, min(lc.g, lc.b)); float deep = clamp(sat * 3.0, 0.0, 1.0);" +
        " gl_FragColor.rgb = lc * mix(1.0, 0.6, (1.0 - top) * ndv * deep) * mix(1.0, 0.82, top * deep);" +
        " gl_FragColor.a = clamp(opacity * 0.8 + fr * 0.32 + top * 0.05, 0.0, 0.96); gl_FragColor.rgb = mix(gl_FragColor.rgb, gl_FragColor.rgb * 0.7 + vec3(0.3), top * 0.1 * (1.0 - deep)) + fr * 0.05; }");
    };
    m.needsUpdate = true;
  }
  var M0 = l3mats(); fresnel(M0.glass, .55, .9); M0.glass.opacity = .1; if (M0.glassOl) M0.glassOl.opacity = .07;

  /* ---------- 2) жалын ---------- */
  var VS = "varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }";
  var NOISE = "float h1(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);} float n2(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.0-2.0*f);return mix(mix(h1(i),h1(i+vec2(1.0,0.0)),f.x),mix(h1(i+vec2(0.0,1.0)),h1(i+vec2(1.0,1.0)),f.x),f.y);} float fbm(vec2 p){return n2(p)*0.55+n2(p*2.1+3.1)*0.3+n2(p*4.3+7.7)*0.15;}";
  var FS = "uniform float uT; uniform vec3 uCol; varying vec2 vUv;" + NOISE +
    "void main(){ vec2 uv=vUv; float y=uv.y; float t=uT;" +
    " float sway=(fbm(vec2(y*2.0-t*1.4, t*0.8))-0.5)*0.5*y*y;" +
    " float x=(uv.x-0.5)*2.0-sway;" +
    " float wob=fbm(vec2(uv.x*4.0, y*5.0-t*4.5))-0.5;" +
    " float w=0.6*pow(clamp(y/0.2,0.0,1.0),0.55)*pow(1.0-clamp((y-0.2)/0.8,0.0,1.0),0.9)*(1.0+wob*0.3);" +
    " float d=abs(x)/max(w,0.001);" +
    " float body=1.0-smoothstep(0.5,1.0,d);" +
    " float blue=1.0-smoothstep(0.06,0.36,y);" +
    " float inner=(1.0-smoothstep(0.0,0.55,d))*(1.0-smoothstep(0.04,0.4,y));" +
    " vec3 cs=pow(uCol, vec3(1.0/2.2));" +
    " vec3 c=mix(cs, vec3(1.0,0.96,0.82), 0.3*(1.0-smoothstep(0.25,0.75,y)));" +
    " c=mix(c, vec3(0.28,0.48,1.0), blue*0.85);" +
    " float edge=smoothstep(0.3,0.55,d)*(1.0-smoothstep(0.55,0.85,d))*blue;" +
    " c+=vec3(0.2,0.35,1.0)*edge*0.9;" +
    " float a=body*(0.95-0.6*inner);" +
    " a*=smoothstep(0.0,0.05,y)*(1.0-smoothstep(0.78,1.0,y+wob*0.12));" +
    " a*=0.72+0.55*fbm(vec2(uv.x*6.0, y*8.0-t*6.5));" +
    " gl_FragColor=vec4(c*a*1.2, a); }";
  var FSH = "uniform float uT; uniform vec3 uCol; varying vec2 vUv;" +
    "void main(){ vec2 p=(vUv-vec2(0.5,0.42))*vec2(2.0,1.6); float r=length(p); float a=pow(max(0.0,1.0-r),2.2)*(0.22+0.05*sin(uT*9.0)+0.03*sin(uT*23.0)); vec3 cs=pow(uCol, vec3(1.0/2.2)); gl_FragColor=vec4(cs*a, a); }";
  function shaderMat(fs, col) {
    var u = { uT: { value: 0 }, uCol: { value: new T.Color(col).convertSRGBToLinear() } };
    var m = new T.ShaderMaterial({ uniforms: u, vertexShader: VS, fragmentShader: fs, transparent: true, depthWrite: false, blending: T.AdditiveBlending, side: T.DoubleSide });
    m.color = u.uCol.value; m.userData.lin = 1; return m;
  }
  var _v = new T.Vector3(), _q = new T.Quaternion(), _e = new T.Euler();
  function billboard(mesh) {
    mesh.onBeforeRender = function (r, s, cam) {
      if (mesh.parent) { mesh.parent.getWorldQuaternion(_q); _e.setFromQuaternion(_q, "YXZ"); } else _e.set(0, 0, 0);
      mesh.getWorldPosition(_v); mesh.rotation.y = Math.atan2(cam.position.x - _v.x, cam.position.z - _v.z) - _e.y; mesh.updateMatrixWorld();
      mesh.material.uniforms.uT.value = performance.now() / 1000;
    };
  }
  var gauzeTex = null;
  function gauze() {
    if (gauzeTex) return gauzeTex; var cv = document.createElement("canvas"); cv.width = cv.height = 256; var c = cv.getContext("2d");
    c.clearRect(0, 0, 256, 256); c.strokeStyle = "rgba(120,124,128,1)"; c.lineWidth = 2; for (var i = 0; i <= 256; i += 9) { c.beginPath(); c.moveTo(i, 0); c.lineTo(i, 256); c.stroke(); c.beginPath(); c.moveTo(0, i); c.lineTo(256, i); c.stroke(); }
    var g = c.createRadialGradient(128, 128, 10, 128, 128, 62); g.addColorStop(0, "#d6d0c4"); g.addColorStop(.85, "#c9c2b4"); g.addColorStop(1, "rgba(201,194,180,0)"); c.fillStyle = g; c.beginPath(); c.arc(128, 128, 62, 0, 7); c.fill();
    gauzeTex = new T.CanvasTexture(cv); return gauzeTex;
  }
  window.l3mkBurner = function () {
    var A = l3mats(), g = new T.Group();
    var body = add(g, lathe([[0, 0], [.2, 0], [.235, .035], [.25, .1], [.24, .17], [.18, .26], [.1, .31], [.078, .32], [.078, .35], [0, .35]], 36), A.glass); body.renderOrder = 3; body.castShadow = false;
    var alcM = new T.MeshStandardMaterial({ color: 0xe7f1f6, transparent: true, opacity: .32, roughness: .08, metalness: 0, depthWrite: false }); liquid(alcM);
    var alc = add(g, lathe([[0, .012], [.212, .012], [.232, .08], [.235, .15], [0, .15]], 32), alcM); alc.renderOrder = 2; alc.castShadow = false;
    add(g, new T.CylinderGeometry(.088, .094, .055, 28), A.steel, 0, .37);
    add(g, new T.CylinderGeometry(.045, .075, .035, 24), A.steel, 0, .415);
    add(g, new T.CylinderGeometry(.019, .021, .06, 12), mat("#f1ece0", 0, 1), 0, .46);
    add(g, new T.SphereGeometry(.02, 12, 8, 0, Math.PI * 2, 0, Math.PI / 2), mat("#2a2420", 0, 1), 0, .489);
    for (var k = 0; k < 3; k++) { var a = 2.0944 * k + .5, leg = add(g, new T.CylinderGeometry(.014, .014, .8, 8), A.steelD, .33 * Math.cos(a), .4, .33 * Math.sin(a)); leg.rotation.set(.04 * Math.sin(a), 0, -.04 * Math.cos(a)); }
    var ring = add(g, new T.TorusGeometry(.34, .016, 8, 40), A.steelD, 0, .775); ring.rotation.x = Math.PI / 2;
    var gz = add(g, new T.CircleGeometry(.36, 40), new T.MeshStandardMaterial({ map: gauze(), transparent: true, alphaTest: .35, side: T.DoubleSide, metalness: .3, roughness: .8 }), 0, .79); gz.rotation.x = -Math.PI / 2; gz.castShadow = false;
    var fm = shaderMat(FS, 0xffb547), fl = add(g, new T.PlaneGeometry(.17, .3).translate(0, .15, 0), fm, 0, .488); fl.castShadow = false; fl.visible = false; fl.userData.noPick = 1; fl.renderOrder = 6; billboard(fl);
    var hm = shaderMat(FSH, 0xffb547), ha = add(g, new T.PlaneGeometry(.5, .56).translate(0, .24, 0), hm, 0, .44); ha.castShadow = false; ha.visible = false; ha.userData.noPick = 1; ha.renderOrder = 5; billboard(ha);
    var lt = new T.PointLight(0xffa040, 0, 2.6); lt.position.y = .62; g.add(lt);
    /* жалын сынағы: банканың орнына нихром сым ілмегі */
    var loop = new T.Group(), wireM = mat("#b9b4ab", .9, .35), dir = new T.Vector3(.62, .3, .5).normalize(), L = .5;
    var wire = new T.Mesh(new T.CylinderGeometry(.004, .004, L, 6), wireM); wire.position.copy(dir.clone().multiplyScalar(L / 2)); wire.quaternion.setFromUnitVectors(new T.Vector3(0, 1, 0), dir); loop.add(wire);
    var hd = new T.Mesh(new T.CylinderGeometry(.018, .02, .34, 12), mat("#7a4a2a", 0, .7)); hd.position.copy(dir.clone().multiplyScalar(L + .16)); hd.quaternion.copy(wire.quaternion); loop.add(hd);
    var ring2 = new T.Mesh(new T.TorusGeometry(.026, .004, 6, 20), wireM); ring2.rotation.y = Math.atan2(dir.x, dir.z); loop.add(ring2);
    var beadM = mat("#cccccc", .2, .6), bead = new T.Mesh(new T.SphereGeometry(.02, 12, 10), beadM); bead.scale.set(1, .7, 1); loop.add(bead);
    loop.position.set(0, .6, 0); loop.visible = false; g.add(loop);
    var hidden = null, prb = new T.Mesh(new T.BoxGeometry(.01, .01, .01), new T.MeshBasicMaterial({ colorWrite: false, depthWrite: false, transparent: true, opacity: 0 })); prb.frustumCulled = false; prb.userData.noPick = 1; g.add(prb);
    prb.onBeforeRender = function () {
      var A = window.L3APP, act = null; if (!A || !A.S) return;
      var me = A.S.items.filter(function (i) { return i.g === g; })[0]; if (!me) return;
      A.S.items.forEach(function (i) { if (i.kind === "sol" && i.busy && i.sol) { var dx = i.g.position.x - g.position.x, dz = i.g.position.z - g.position.z; if (dx * dx + dz * dz < 1.2 && i.g.position.y > g.position.y + .25) act = i; } });
      function show(it, v) { it.g.children.forEach(function (c) { c.visible = v; }); }
      if (act) { if (hidden !== act) { if (hidden) show(hidden, true); hidden = act; var so = (L3SOL || []).filter(function (x) { return x.s === act.sol.s; })[0]; if (so) beadM.color.copy(l3c(so.col)); } show(act, false); loop.visible = true; }
      else { if (hidden) { show(hidden, true); hidden = null; } loop.visible = (me.fT || 0) > .05 && !!me.fcol; }
      if (loop.visible) loop.position.y = .6 + Math.sin(performance.now() / 333) * .004;
    };
    /* жалын сынағы түсін гало да қайталайды */
    var oc = fm.color; hm.uniforms.uCol.value = oc;
    return { g: g, flame: fl, core: ha, fm: fm, fm2: hm, light: lt, top: .8, r: .5 };
  };

  /* ---------- 3) банкалар: әр элемент өз түрінде ---------- */
  var MET = {
    Fe: ["#6c7075", .85, .5], Cu: ["#c47a4a", .95, .28], Ag: ["#e4e7ea", .98, .18], Mg: ["#c9ccd1", .9, .3], Al: ["#d9dde1", .92, .22], Zn: ["#9aa6b4", .85, .42],
    Sn: ["#c9ced2", .9, .3], Ni: ["#b4b2a8", .92, .3], Pb: ["#6d737a", .7, .62], Ca: ["#d8d6cf", .3, .78], Li: ["#b4b3ad", .35, .7], Na: ["#c4c1b8", .3, .72], K: ["#a9a6b3", .35, .7],
    S: ["#e9d23c", 0, .95], I: ["#2c2236", .55, .22], C: ["#1e1e21", .05, .92]
  };
  function emat(s, flat) { var p = MET[s] || ["#9aa", .5, .5]; var m = mat(p[0], p[1], p[2]); if (flat) m.flatShading = true; return m; }
  function contents(s, g) {
    var R = rnd(s.charCodeAt(0) * 7 + (s.charCodeAt(1) || 3)), i, m;
    function scatter(n, mk, y0, rad) { for (i = 0; i < n; i++) { var a = R() * 6.283, d = Math.sqrt(R()) * (rad || .19); mk(Math.cos(a) * d, (y0 || .05) + R() * .05, Math.sin(a) * d, i); } }
    if (s === "Fe") {
      m = emat("Fe"); var fil = new T.InstancedMesh(new T.BoxGeometry(.016, .005, .005), m, 420), q = new T.Object3D();
      for (i = 0; i < 420; i++) { var a = R() * 6.283, d = Math.sqrt(R()) * .2, hh = .11 * (1 - d / .22); q.position.set(Math.cos(a) * d, .045 + R() * Math.max(.01, hh), Math.sin(a) * d); q.rotation.set(R() * 6, R() * 6, R() * 6); q.scale.setScalar(.6 + R() * .9); q.updateMatrix(); fil.setMatrixAt(i, q.matrix); }
      fil.castShadow = true; g.add(fil);
      var nm = mat("#7d8186", .9, .35); [[.06, .17, -.05, .5], [-.07, .15, .04, -.6], [.0, .2, .08, 1.4]].forEach(function (p) { add(g, nailGeo(.26), nm, p[0], p[1], p[2], Math.PI / 2 - .25, p[3], .1); });
    } else if (s === "Cu" || s === "Ag") {
      m = emat(s); add(g, coilGeo(.13, 7, .26, .011), m, 0, .19, 0, 0, 0, 0);
      var tm = emat(s); for (i = 0; i < 6; i++) add(g, coilGeo(.02 + R() * .01, 2 + R() * 2, .05, .004), tm, (R() - .5) * .3, .07, (R() - .5) * .3, R() * 3, R() * 3, R() * 3);
    } else if (s === "Mg") {
      m = emat("Mg"); m.side = T.DoubleSide; add(g, ribbonGeo(.04, .17, 5, .12), m, 0, .11, 0);
      for (i = 0; i < 4; i++) add(g, ribbonGeo(.02, .035, .7, .03), m, (R() - .5) * .3, .07, (R() - .5) * .3, R() * 3, R() * 3, 0);
    } else if (s === "Na" || s === "K" || s === "Li") {
      var oil = new T.MeshStandardMaterial({ color: s === "Li" ? 0xeee8da : 0xf1e5b4, transparent: true, opacity: s === "Li" ? .62 : .3, roughness: .06, depthWrite: false }); liquid(oil);
      var o = add(g, lathe([[0, .045], [.255, .045], [.255, .4], [0, .4]], 36), oil); o.renderOrder = 2; o.castShadow = false;
      m = emat(s); var cut = mat("#e8e9eb", .95, .12);
      for (i = 0; i < (s === "Li" ? 7 : 4); i++) { var w = s === "Li" ? .06 : .1 + R() * .04, cb = add(g, chunk(w, w * .8, w * 1.1, i + 2), m, (R() - .5) * .28, .045 + w * .4 + (i > 3 ? .05 : 0), (R() - .5) * .28, 0, R() * 3, 0); if (i === 0) { var f = add(g, new T.PlaneGeometry(w * .8, w * .6), cut, 0, 0, w * .56); cb.add(f); } }
    } else if (s === "S") {
      m = emat("S"); add(g, heapGeo(.22, .17, 3), m, 0, .04, 0);
      scatter(10, function (x, y, z) { add(g, rock(.025, 0, .4, 5, .7), m, x, .05, z, R() * 3, R() * 3, 0); });
    } else if (s === "I") {
      m = emat("I", true); scatter(34, function (x, y, z, k) { add(g, rock(.03 + R() * .025, 0, .35, k + 9, .22, 1.4), m, x, .05 + (k % 3) * .018, z, R() * .5, R() * 6, R() * .5); }, .05, .2);
      var vap = new T.Mesh(new T.CylinderGeometry(.24, .24, .4, 28, 1, true), new T.MeshBasicMaterial({ color: 0x9a5bd0, transparent: true, opacity: .13, depthWrite: false, side: T.DoubleSide })); vap.position.y = .27; vap.renderOrder = 2; g.add(vap);
    } else if (s === "C") {
      m = emat("C", true); scatter(9, function (x, y, z, k) { add(g, rock(.06 + R() * .03, 0, .45, k + 1, .8), m, x * .9, .09 + (k > 5 ? .06 : 0), z * .9, R() * 3, R() * 3, 0); });
    } else if (s === "Ni" || s === "Pb") {
      m = emat(s); var pg = new T.SphereGeometry(.03, 14, 10); pg.scale(1, .75, 1);
      scatter(s === "Pb" ? 26 : 40, function (x, y, z, k) { add(g, pg, m, x, .05 + (k % 4) * .03, z, R(), R(), 0); }, .05, .2);
      if (s === "Pb") add(g, chunk(.2, .03, .14, 4), m, .02, .2, .0, .2, .4, .1);
    } else {
      /* Zn, Sn, Al, Ca — түйіршіктер */
      var flat = s !== "Ca"; m = emat(s, flat);
      scatter(s === "Al" ? 22 : 30, function (x, y, z, k) { var gg = s === "Al" ? rock(.045, 1, .55, k + 4, .45) : rock(.032 + R() * .014, 1, .3, k + 4, .8); add(g, gg, m, x, .05 + (k % 4) * .028, z, R() * 3, R() * 3, R() * 3); }, .05, .2);
    }
  }
  window.l3mkJar = function (A) {
    var t = l3mats(), g = new T.Group();
    var jar = add(g, lathe([[0, 0], [.27, 0], [.285, .03], [.285, .5], [.26, .55], [.235, .57], [.235, .62], [.225, .62], [.225, .575], [.25, .545], [.272, .5], [.272, .04], [0, .04]], 40), t.glass); jar.renderOrder = 3; jar.castShadow = false;
    var lid = add(g, new T.CylinderGeometry(.25, .25, .085, 36), mat("#22262b", .1, .45), 0, .655);
    for (var k = 0; k < 24; k++) { var a = k / 24 * 6.283; add(g, new T.BoxGeometry(.012, .07, .012), mat("#2c3036", .1, .5), Math.cos(a) * .252, .655, Math.sin(a) * .252, 0, -a, 0); }
    contents(A.s, g);
    var lab = new T.Mesh(new T.PlaneGeometry(.3, .15), new T.MeshStandardMaterial({ map: l3label("I" === A.s ? "I₂" : A.s, A.n.length < 12 ? A.n : "қатты", "#2b2b2e" === A.col ? "#555" : A.col, .3, .15), roughness: .7 }));
    var R = .287, ang = .58; [0, Math.PI].forEach(function (b) { var L = lab.clone(); L.position.set(Math.sin(b) * R, .45, Math.cos(b) * R); L.rotation.y = b; g.add(L); });
    return { g: g, mouth: [0, .7], r: .31 };
  };

  /* ---------- 4) ыдысқа салынған бөлшек: сол элементтің пішіні ---------- */
  var BYCOL = null;
  function keyOf(c) { return c.getHexString(); }
  function bycol() { if (BYCOL) return BYCOL; BYCOL = {}; L3SOL.forEach(function (x) { var k = keyOf(l3c(x.col)); if (!BYCOL[k]) BYCOL[k] = x.s; }); return BYCOL; }
  function piece(mesh, rad) {
    var mt = mesh.material; if (!mt || !mt.color || mesh.userData.look) return; var s = bycol()[keyOf(mt.color)]; if (!s) return; mesh.userData.look = 1;
    var p = MET[s], L, R = Math.random, old = mesh.geometry;
    if (p) { mt.color.copy(l3c(p[0])); mt.metalness = p[1]; mt.roughness = p[2]; }
    var y0 = mesh.position.y - .05;
    if (s === "Fe") { L = Math.min(.2, rad * 1.5); mesh.geometry = nailGeo(L); mesh.rotation.set(0, R() * 6.28, Math.PI / 2); mesh.position.set(mesh.position.x * .3, y0 + L * .06, mesh.position.z * .3); }
    else if (s === "Cu" || s === "Ag") { mesh.geometry = coilGeo(.028, 3, .07, .006); mesh.rotation.set(0, R() * 6, Math.PI / 2); mesh.position.y = y0 + .035; }
    else if (s === "Mg") { mesh.geometry = ribbonGeo(.03, .045, .75, .035); mt.side = T.DoubleSide; mesh.rotation.set(Math.PI / 2, 0, R() * 6); mesh.position.y = y0 + .03; }
    else if (s === "Na" || s === "K" || s === "Li") { var w = s === "Li" ? .05 : .065; mesh.geometry = chunk(w, w * .8, w, 7); mesh.rotation.set(0, R() * 6, 0); mesh.position.y = y0 + w * .4; }
    else if (s === "S") { mesh.geometry = rock(.045, 1, .45, 3, .55); mt.flatShading = false; mesh.position.y = y0 + .025; }
    else if (s === "I") { mesh.geometry = rock(.04, 0, .35, 9, .22, 1.4); mt.flatShading = true; mesh.rotation.set(0, R() * 6, 0); mesh.position.y = y0 + .012; }
    else if (s === "C") { mesh.geometry = rock(.05, 0, .45, 1, .8); mt.flatShading = true; mesh.position.y = y0 + .04; }
    else if (s === "Ni" || s === "Pb") { var sg = new T.SphereGeometry(.032, 14, 10); sg.scale(1, .75, 1); mesh.geometry = sg; mesh.position.y = y0 + .025; }
    else if (s === "Al") { mesh.geometry = rock(.045, 1, .55, 4, .45); mt.flatShading = true; mesh.position.y = y0 + .02; }
    else { mesh.geometry = rock(.036, 1, .3, 4, .8); mt.flatShading = s !== "Ca"; mesh.position.y = y0 + .03; }
    mt.needsUpdate = true; mesh.castShadow = true; if (old && old !== mesh.geometry) old.dispose();
  }
  window.L3PIECE = piece;
  var oV = window.l3mkVessel;
  window.l3mkVessel = function (t) {
    var r = oV.apply(this, arguments);
    try {
      liquid(r.liqM);
      var rad = (r.P && r.P.rad) || .3, sol = r.sol, ad = sol.add;
      sol.add = function (o) { var res = ad.apply(sol, arguments); try { if (o && o.isMesh) piece(o, rad); } catch (e) {} return res; };
    } catch (e) {}
    return r;
  };
  var oB = window.l3mkBottle;
  if (typeof oB === "function") window.l3mkBottle = function () { var r = oB.apply(this, arguments); try { r.g.children.forEach(function (c) { if (c.isMesh && c.material && c.material.transparent && c.material !== l3mats().glass && c.renderOrder === 4) { var m = c.material, x = m.color, mx = Math.max(x.r, x.g, x.b), mn = Math.min(x.r, x.g, x.b); if (mx - mn < .2) { m.opacity = .26; m.emissiveIntensity = .03; } else { m.emissiveIntensity = .08; } m.roughness = .08; liquid(m); } }); } catch (e) {} return r; };
  /* бет бұрын салынса — жаңа пішіндермен қайта ашу */
  setTimeout(function () { if (/^#labs\b/.test(location.hash || "") && document.querySelector("#lbp canvas") && typeof window.chbRR === "function") window.chbRR(); }, 0);
})(0);
/* L3LOOK-END */