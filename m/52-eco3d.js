/* ECO3D-BEGIN */
/* chembilim · V284: «Химиялық экология» бөлімінің 3D көріністері (window.CHB_ECO3D).
   Бір ландшафт макеті (құрлық, көл, түптік шөгінді, зауыт, егістік, орман) үш сабақта үш түрлі қолданылады:
   eco1 — биосфера қабаттары, eco2 — ластағыштың орта бөліктеріне бөлінуі, eco3 — C, N, S, P айналымы.
   three.js сурет экранға жақындағанда ғана жүктеледі (CHB3.need). Макет масштабсыз. */
(function () {
  "use strict";
  if (window.CHB_ECO3D) return;
  var RM = window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches, K = {};
  function mount(el, kind) {
    if (!K[kind] || el.getAttribute("data-on")) return; el.setAttribute("data-on", "1");
    el.innerHTML = '<div class="eco-st"><canvas aria-hidden="true"></canvas><div class="eco-wait">3D жүктелуде…</div><div class="eco-hint">↔ айналдыру</div></div><div class="eco-pn">' + K[kind].html + "</div>";
    var st = { set: null }; K[kind].ui(el, st);
    var on = false;
    function go() { if (on) return; on = true; if (window.CHB3 && !CHB3.ready()) { CHB3.on(function () { start(el, kind, st); }); if (CHB3.need) CHB3.need(); } else start(el, kind, st); }
    if ("IntersectionObserver" in window) { var io = new IntersectionObserver(function (e) { if (e[0].isIntersecting) { io.disconnect(); go(); } }, { rootMargin: "300px" }); io.observe(el); } else go();
  }
  function all(el, q) { return [].slice.call(el.querySelectorAll(q)); }
  function press(el, at, v) { all(el, "[" + at + "]").forEach(function (b) { b.setAttribute("aria-pressed", String(b.getAttribute(at) === String(v))); }); }
  function rnd(i, k) { var s = Math.sin(i * 127.1 + (k || 0) * 311.7 + 7.3) * 43758.5453; return s - Math.floor(s); }
  function sm(t) { t = Math.max(0, Math.min(1, t)); return t * t * (3 - 2 * t); }

  /* ---------- жер бедері ---------- */
  var X0 = -4, X1 = 4, Z0 = -2.5, Z1 = 2.5, YB = -2, WL = -.03;
  function dsh(x, z) { return x - (.55 + .28 * Math.sin(z * 1.3 + .5)); }
  function hgt(x, z) {
    var d = dsh(x, z);
    if (d > 0) return .04 - 1.2 * sm(d / 1.5) + .05 * Math.sin(x * 3 + z * 2) * sm(d);
    return .04 + .12 * sm(-d / .9) + .62 * Math.exp(-(Math.pow(x + 3.1, 2) / 1.1 + Math.pow(z + 1.9, 2) / .7)) + .02 * Math.sin(x * 4 + z * 3) * sm(-d);
  }
  function lay(x, z) { return .2 + .05 * Math.sin(x * 2.1); }

  function start(el, kind, stt) {
    var T = window.THREE; if (!T || !el.isConnected) return;
    var st = el.querySelector(".eco-st"), cv = st.querySelector("canvas"), w8 = st.querySelector(".eco-wait"), R;
    try { R = new T.WebGLRenderer({ canvas: cv, antialias: true, alpha: true, powerPreference: "high-performance" }); } catch (e) { w8.textContent = "Бұл құрылғыда 3D сурет ашылмады. Түсіндірме қасында берілген."; return; }
    w8.remove();
    R.setPixelRatio(Math.min(innerWidth < 760 ? 1.6 : 2, window.devicePixelRatio || 1)); R.outputColorSpace = T.SRGBColorSpace; R.toneMapping = T.NeutralToneMapping || T.ACESFilmicToneMapping; R.toneMappingExposure = 1.0;
    R.shadowMap.enabled = true; R.shadowMap.type = T.PCFSoftShadowMap; R.shadowMap.autoUpdate = false; R.shadowMap.needsUpdate = true;
    var W = base(T, R, st); if (!K[kind].own) world(T, W); var CM = K[kind].cam || {}; var api = K[kind].scene(T, W, stt), cam = new T.PerspectiveCamera(26, 1, .1, 80);
    var az = CM.az == null ? -.42 : CM.az, ev = CM.ev == null ? .36 : CM.ev, drag = null, vis = true, tgt = new T.Vector3().fromArray(CM.t || [0, -.1, 0]), ct = tgt.clone(), dist = CM.d || 18, cd = dist, last = 0;
    st.addEventListener("pointerdown", function (e) { drag = [e.clientX, e.clientY, az, ev]; try { st.setPointerCapture(e.pointerId); } catch (x) {} st.classList.add("drag"); });
    st.addEventListener("pointermove", function (e) { if (!drag) return; az = Math.max(-1.25, Math.min(1.1, drag[2] - (e.clientX - drag[0]) * .006)); ev = Math.max(.12, Math.min(.9, drag[3] + (e.clientY - drag[1]) * .004)); });
    function up() { drag = null; st.classList.remove("drag"); }
    st.addEventListener("pointerup", up); st.addEventListener("pointercancel", up);
    var FX = post(T, R);
    function size() { var w = st.clientWidth, h = st.clientHeight; if (!w || !h) return; R.setSize(w, h, false); if (FX) FX.size(); cam.aspect = w / h; cam.updateProjectionMatrix(); }
    var ro = "ResizeObserver" in window ? new ResizeObserver(size) : null; if (ro) ro.observe(st); size();
    if ("IntersectionObserver" in window) new IntersectionObserver(function (e) { vis = e[0].isIntersecting; }).observe(st);
    var v = new T.Vector3(), slow = 16, fr = 0, lv = 0; /* баяу құрылғыда сапа сатылап төмендейді */
    function frame(now) {
      if (!el.isConnected) { if (ro) ro.disconnect(); W.S.traverse(function (o) { if (o.geometry) o.geometry.dispose(); if (o.material) o.material.dispose(); }); if (FX) FX.free(); R.dispose(); try { R.forceContextLoss(); } catch (e) {} return; }
      requestAnimationFrame(frame);
      if (!vis || document.hidden) { last = now; return; }
      var raw = now - (last || now); if (raw > 0 && raw < 400) { slow = slow * .96 + raw * .04; if (++fr > 90 && slow > 34 && lv < 3) { lv++; fr = 0; slow = 16; if (lv === 1) R.setPixelRatio(Math.max(1, R.getPixelRatio() * .7)); else if (lv === 2) { if (FX) FX.free(); FX = null; } else { R.setPixelRatio(1); W.sun.castShadow = false; } size(); } }
      var dt = Math.min(.05, raw / 1000); last = now; if (RM) dt *= .3;
      var q = api.view ? api.view() : null, k = Math.min(1, dt * 3.5);
      ct.lerp(q && q.t ? v.set(q.t[0], q.t[1], q.t[2]) : tgt, k); cd += ((q && q.d || dist) * Math.max(1, (q && q.a || CM.asp || 1.2) / cam.aspect) - cd) * k;
      cam.position.set(ct.x + Math.sin(az) * Math.cos(ev) * cd, ct.y + Math.sin(ev) * cd, ct.z + Math.cos(az) * Math.cos(ev) * cd); cam.lookAt(ct);
      if (W.tick) W.tick(dt, now / 1000); W.fade(dt); api.tick(dt, now / 1000);
      W.time.value = now / 1000; if (W.dirty) { W.dirty = 0; R.shadowMap.needsUpdate = true; } if (FX) FX.draw(W.S, cam); else R.render(W.S, cam);
      W.labels.forEach(function (l) { l.el.classList.toggle("off", !l.on); if (!l.on) return; v.copy(l.v).project(cam); var hw = l.el.offsetWidth / 2 + 4, sw = st.clientWidth; l.el.style.left = Math.max(hw, Math.min(sw - hw, (v.x + 1) / 2 * sw)) + "px"; l.el.style.top = (1 - v.y) / 2 * st.clientHeight + "px"; });
    }
    requestAnimationFrame(frame);
  }

  /* ---------- ортақ сахна: жарық, материал, жазу ---------- */
  function base(T, R, st) {
    var S = new T.Scene(), W = { S: S, labels: [], sat: {}, time: { value: 0 }, small: innerWidth < 760 };
    function C(h) { return new T.Color(h).convertSRGBToLinear(); }
    W.C = C;
    (function () {
      /* жұмсақ студия аспаны: көкжиек ашық, төменде жылы шағылу, үстінде үлкен жарық */
      var cv = document.createElement("canvas"); cv.width = 16; cv.height = 128; var x = cv.getContext("2d"), g = x.createLinearGradient(0, 0, 0, 128); [[0, "#9cc3e6"], [.42, "#dfeaf2"], [.5, "#f4f1ea"], [.56, "#b9b09c"], [1, "#7d7768"]].forEach(function (q) { g.addColorStop(q[0], q[1]); }); x.fillStyle = g; x.fillRect(0, 0, 16, 128);
      var tx = new T.CanvasTexture(cv); tx.colorSpace = T.SRGBColorSpace; var e = new T.Scene(); e.add(new T.Mesh(new T.SphereGeometry(10, 32, 24), new T.MeshBasicMaterial({ map: tx, side: T.BackSide })));
      function box(w, h, x, y, z, k) { var m = new T.Mesh(new T.PlaneGeometry(w, h), new T.MeshBasicMaterial({ color: new T.Color(k, k * .97, k * .9), side: T.DoubleSide })); m.position.set(x, y, z); m.lookAt(0, 0, 0); e.add(m); }
      box(6, 5, -4, 7, 4, 5); box(3, 6, 8, 3, 1, 1.8); box(5, 2, 0, 3, -8, 1.6);
      var pm = new T.PMREMGenerator(R); S.environment = pm.fromScene(e, .02).texture; pm.dispose(); tx.dispose();
    })();
    if ("environmentIntensity" in S) S.environmentIntensity = .62;
    var sun = new T.DirectionalLight(C("#ffefd6"), 1.75); sun.position.set(-5, 9, 6); sun.castShadow = true; sun.shadow.mapSize.set(2048, 2048);
    var sc = sun.shadow.camera; sc.left = -6; sc.right = 6; sc.top = 6; sc.bottom = -6; sc.near = 1; sc.far = 24; sun.shadow.bias = -.0006; sun.shadow.normalBias = .02; sun.shadow.radius = 5; W.sun = sun; S.add(sun, new T.HemisphereLight(C("#dfeefa"), C("#8a7a5c"), .35));
    /* топ бойынша түсін сөндіру: gr — air | water | ground | life | tech */
    /* o.tex: { s: масштаб, a: түс құбылуы, b: бедер биіктігі, y: тік бағытта созу } — әлем координатындағы процедуралық фактура; o.wave — су толқыны */
    var TX = { ground: { s: 9, a: .2, b: .012 }, tech: { s: 26, a: .05, b: .0016 }, life: { s: 22, a: .16, b: .004 }, water: null, air: { s: 9, a: .02, b: .012 } };
    function M(gr, o, phys) {
      if (o.color) o.color = C(o.color); if (o.roughness == null) o.roughness = .8; var tx = o.tex === undefined ? TX[gr] : o.tex, wave = o.wave; delete o.tex; delete o.wave;
      var m = new T[phys ? "MeshPhysicalMaterial" : "MeshStandardMaterial"](o), u = W.sat[gr] || (W.sat[gr] = { v: { value: 1 }, to: 1 });
      m.onBeforeCompile = function (s) {
        s.uniforms.uSat = u.v; s.uniforms.uTm = W.time; var f = s.fragmentShader, v = s.vertexShader;
        if (tx || wave) {
          v = "varying vec3 vWq;\n" + v.replace("#include <project_vertex>", "#include <project_vertex>\nvec4 wq = vec4( transformed, 1. );\n#ifdef USE_INSTANCING\nwq = instanceMatrix * wq;\n#endif\nvWq = ( modelMatrix * wq ).xyz;"); s.vertexShader = v;
          f = NS + f; var bump = tx ? "( fb3( vWq * vec3( " + n(tx.s) + ", " + n(tx.s * (tx.y || 1)) + ", " + n(tx.s) + " ) ) - .5 ) * " + n(tx.b * 2) : "( vn( vec3( vWq.xz * 3.2 + vec2( uTm * .35, uTm * .22 ), uTm * .3 ) ) + .5 * vn( vec3( vWq.zx * 7.1 - vec2( uTm * .5, uTm * .3 ), uTm * .5 ) ) ) * " + n(wave);
          if (tx) f = f.replace("#include <color_fragment>", "#include <color_fragment>\nfloat nq = fb3( vWq * " + n(tx.s) + " + 7. ) - .5 + .6 * ( vn( vWq * " + n(tx.s * .17) + " ) - .5 );\ndiffuseColor.rgb *= 1. + nq * " + n(tx.a * 2) + ";");
          f = f.replace("#include <normal_fragment_maps>", "#include <normal_fragment_maps>\n{ float hq = " + bump + "; vec3 sx = dFdx( - vViewPosition ), sy = dFdy( - vViewPosition ), r1 = cross( sy, normal ), r2 = cross( normal, sx ); float dq = dot( sx, r1 ) * faceDirection; vec3 gq = sign( dq ) * ( dFdx( hq ) * r1 + dFdy( hq ) * r2 ); normal = normalize( abs( dq ) * normal - gq ); }");
        }
        s.fragmentShader = "uniform float uSat;\n" + f.replace("#include <opaque_fragment>", "outgoingLight = mix( vec3( dot( outgoingLight, vec3( .3, .59, .11 ) ) * .55 + .3 ), outgoingLight, uSat );\n#include <opaque_fragment>");
      };
      m.customProgramCacheKey = function () { return "eco" + JSON.stringify(tx || 0) + (wave || 0); };
      return m;
    }
    function n(x) { var q = String(+x.toFixed(6)); return /[.e]/.test(q) ? q : q + "."; }
    W.M = M;
    function add(g, m, x, y, z, par) { var o = new T.Mesh(g, m); o.position.set(x || 0, y || 0, z || 0); o.castShadow = o.receiveShadow = true; (par || S).add(o); return o; }
    W.add = add;
    props(T, W);
    W.label = function (t, x, y, z) { var d = document.createElement("div"); d.className = "eco-lb"; d.innerHTML = t; st.appendChild(d); var l = { el: d, v: new T.Vector3(x, y, z), on: true }; W.labels.push(l); return l; };
    W.focus = function (o) { for (var k in W.sat) W.sat[k].to = !o || o.indexOf(k) >= 0 ? 1 : 0; };
    W.fade = function (dt) { for (var k in W.sat) { var u = W.sat[k]; u.v.value += (u.to - u.v.value) * Math.min(1, dt * 5); } };
    return W;
  }

  var NS = "varying vec3 vWq;\nuniform float uTm;\nfloat hs( vec3 p ) { p = fract( p * .3183099 + .1 ); p *= 17.; return fract( p.x * p.y * p.z * ( p.x + p.y + p.z ) ); }\nfloat vn( vec3 x ) { vec3 i = floor( x ), f = fract( x ); f = f * f * ( 3. - 2. * f ); return mix( mix( mix( hs( i ), hs( i + vec3( 1, 0, 0 ) ), f.x ), mix( hs( i + vec3( 0, 1, 0 ) ), hs( i + vec3( 1, 1, 0 ) ), f.x ), f.y ), mix( mix( hs( i + vec3( 0, 0, 1 ) ), hs( i + vec3( 1, 0, 1 ) ), f.x ), mix( hs( i + vec3( 0, 1, 1 ) ), hs( i + vec3( 1, 1, 1 ) ), f.x ), f.y ), f.z ); }\nfloat fb3( vec3 p ) { return vn( p ) * .57 + vn( p * 2.1 + 3.1 ) * .28 + vn( p * 4.3 + 1.7 ) * .15; }\n";

  /* ---------- экрандық көлеңкелену (SSAO): қуыстар мен түйіскен жерлер күңгірттенеді ---------- */
  function post(T, R) {
    if (!R.capabilities.isWebGL2) return null; var sz = new T.Vector2(), qs = new T.Scene(), qc = new T.OrthographicCamera(-1, 1, 1, -1, 0, 1), qm = new T.Mesh(new T.PlaneGeometry(2, 2)), A, B, bad = 0; qm.frustumCulled = false; qs.add(qm);
    var vs = "varying vec2 vU; void main() { vU = uv; gl_Position = vec4( position.xy, 0., 1. ); }", low = innerWidth < 760;
    var ao = new T.ShaderMaterial({ depthTest: false, depthWrite: false, vertexShader: vs, uniforms: { tD: { value: null }, iP: { value: new T.Matrix4() }, P: { value: new T.Matrix4() }, px: { value: new T.Vector2() } }, fragmentShader: "varying vec2 vU; uniform highp sampler2D tD; uniform mat4 iP, P; uniform vec2 px;\nvec3 vp( vec2 u ) { vec4 q = iP * vec4( vec3( u, texture2D( tD, u ).r ) * 2. - 1., 1. ); return q.xyz / q.w; }\nvoid main() { float d = texture2D( tD, vU ).r; if ( d > .99999 ) { gl_FragColor = vec4( 1. ); return; } vec3 p = vp( vU ), l = p - vp( vU - vec2( px.x, 0. ) ), r = vp( vU + vec2( px.x, 0. ) ) - p, b = p - vp( vU - vec2( 0., px.y ) ), t = vp( vU + vec2( 0., px.y ) ) - p; vec3 nn = normalize( cross( abs( l.z ) < abs( r.z ) ? l : r, abs( b.z ) < abs( t.z ) ? b : t ) ); float g = fract( 52.9829189 * fract( dot( gl_FragCoord.xy, vec2( .06711056, .00583715 ) ) ) ) * 6.2832, o = 0.; const int N = " + (low ? 10 : 16) + "; for ( int i = 0; i < N; i ++ ) { float k = ( float( i ) + .5 ) / float( N ), a = g + float( i ) * 2.39996, R0 = .42 * k; vec2 u = vU + vec2( cos( a ), sin( a ) ) * R0 * vec2( P[0][0], P[1][1] ) * .5 / - p.z; vec3 v = vp( u ) - p; float q = dot( v, v ), e = max( 0., dot( v, nn ) - .012 ); o += e / ( sqrt( q ) + .02 ) * max( 0., 1. - q / .2 ); } gl_FragColor = vec4( vec3( clamp( 1. - o * 1.9 / float( N ), 0., 1. ) ), 1. ); }" });
    var fin = new T.ShaderMaterial({ depthTest: false, depthWrite: false, transparent: true, blending: T.NoBlending, vertexShader: vs, uniforms: { tC: { value: null }, tA: { value: null }, tD: { value: null }, px: { value: new T.Vector2() } }, fragmentShader: "varying vec2 vU; uniform sampler2D tC, tA; uniform highp sampler2D tD; uniform vec2 px;\nvoid main() { vec4 c = texture2D( tC, vU ); float a = 0., w = 0., d = texture2D( tD, vU ).r; for ( int x = -2; x < 2; x ++ ) for ( int y = -2; y < 2; y ++ ) { vec2 u = vU + ( vec2( x, y ) + .5 ) * px; float k = 1. / ( 1e-4 + abs( texture2D( tD, u ).r - d ) ); a += texture2D( tA, u ).r * k; w += k; } a = pow( a / w, 1.25 ); vec3 q = c.a > .001 ? c.rgb / c.a : c.rgb; gl_FragColor = vec4( q * mix( vec3( .16, .15, .2 ), vec3( 1. ), a ), 1. );\n#include <tonemapping_fragment>\n#include <colorspace_fragment>\ngl_FragColor = vec4( gl_FragColor.rgb * c.a, c.a ); }" });
    try { A = new T.WebGLRenderTarget(4, 4, { type: T.HalfFloatType, samples: 4 }); A.depthTexture = new T.DepthTexture(4, 4, T.UnsignedIntType); B = new T.WebGLRenderTarget(2, 2); } catch (e) { return null; }
    return {
      size: function () { R.getDrawingBufferSize(sz); A.setSize(sz.x, sz.y); var hx = Math.ceil(sz.x / 2), hy = Math.ceil(sz.y / 2); B.setSize(hx, hy); ao.uniforms.px.value.set(1 / sz.x, 1 / sz.y); fin.uniforms.px.value.set(1 / hx, 1 / hy); },
      draw: function (S, cam) {
        if (bad) { R.setRenderTarget(null); R.render(S, cam); return; }
        try { R.setRenderTarget(A); R.setClearColor(0, 0); R.clear(); R.render(S, cam); qm.material = ao; ao.uniforms.tD.value = A.depthTexture; ao.uniforms.P.value = cam.projectionMatrix; ao.uniforms.iP.value = cam.projectionMatrixInverse; R.setRenderTarget(B); R.render(qs, qc); qm.material = fin; fin.uniforms.tC.value = A.texture; fin.uniforms.tA.value = B.texture; fin.uniforms.tD.value = A.depthTexture; R.setRenderTarget(null); R.render(qs, qc); } catch (e) { bad = 1; }
      },
      free: function () { A.dispose(); B.dispose(); ao.dispose(); fin.dispose(); qm.geometry.dispose(); }
    };
  }

  /* ---------- ортақ модельдер: ағаш, шөп, жүгері/бидай, үй, жұмыр қорап ---------- */
  function props(T, W) {
    var add = W.add, M = W.M, C = W.C, S = W.S, m4 = new T.Matrix4(), qt = new T.Quaternion(), eu = new T.Euler(), v = new T.Vector3(), s3 = new T.Vector3(), tc = new T.Color();
    /* бірнеше геометрияны біріктіру; түс — [төбесі бойынша функция] */
    function merge(L) { var p = [], nn = [], c = []; L.forEach(function (q) { var g = q[0].index ? q[0].toNonIndexed() : q[0], a = g.attributes.position, b, i; if (!g.attributes.normal) g.computeVertexNormals(); b = g.attributes.normal; for (i = 0; i < a.count; i++) { p.push(a.getX(i), a.getY(i), a.getZ(i)); nn.push(b.getX(i), b.getY(i), b.getZ(i)); tc.copy(typeof q[1] === "function" ? q[1](a.getX(i), a.getY(i), a.getZ(i)) : q[1]); c.push(tc.r, tc.g, tc.b); } }); var o = new T.BufferGeometry(); o.setAttribute("position", new T.Float32BufferAttribute(p, 3)); o.setAttribute("normal", new T.Float32BufferAttribute(nn, 3)); o.setAttribute("color", new T.Float32BufferAttribute(c, 3)); return o; }
    W.merge = merge;
    function rough(g, k, f) { var a = g.attributes.position; for (var i = 0; i < a.count; i++) { v.fromBufferAttribute(a, i); var q = 1 + k * (Math.sin(v.x * f + 1.3) * Math.sin(v.y * f * 1.1 + 2.1) * Math.sin(v.z * f * .9 + .7) + .5 * Math.sin(v.x * f * 2.3 + v.y * f * 1.9) * Math.sin(v.z * f * 2.1)); a.setXYZ(i, v.x * q, v.y * q, v.z * q); } g.computeVertexNormals(); return g; }
    W.rough = rough;
    var PINE, OAK; function pine() {
      var L = [[new T.CylinderGeometry(.018, .04, .5, 8).translate(0, .22, 0), C("#6b4c33")]], a = C("#1f4a2c"), b = C("#5d9a4c"), k, i;
      for (k = 0; k < 8; k++) { var y = .16 + k * .108, r = .25 * Math.pow(1 - k / 8.6, .85) + .02, ns = 11 - (k >> 1), g = new T.BufferGeometry(), P = [];
        for (i = 0; i < ns; i++) { var t = (i + (k % 2) * .5 + (rnd(i, k) - .5) * .35) / ns * 6.283, d = Math.PI / ns * .98, q = r * (.82 + rnd(i, k + 20) * .36), h = .17, dr = -.05 - rnd(i, k + 40) * .03, c0 = [0, y + h, 0], c1 = [Math.cos(t - d) * q * .62, y + .03, Math.sin(t - d) * q * .62], c2 = [Math.cos(t) * q, y + dr, Math.sin(t) * q], c3 = [Math.cos(t + d) * q * .62, y + .03, Math.sin(t + d) * q * .62], u = [Math.cos(t) * q * .25, y - .01, Math.sin(t) * q * .25]; [c0, c2, c1, c0, c3, c2, c1, c2, u, u, c2, c3].forEach(function (z) { P.push(z[0], z[1], z[2]); }); }
        g.setAttribute("position", new T.Float32BufferAttribute(P, 3)); g.computeVertexNormals(); (function (y, r) { L.push([g, function (x, yy, z) { var e = Math.hypot(x, z) / r; return a.clone().lerp(b, Math.min(1, .15 + e * .75)); }]); })(y, r); }
      return merge(L);
    }
    function oak() { var L = [[new T.CylinderGeometry(.022, .05, .42, 8).translate(0, .2, 0), C("#75563a")]], a = C("#2f6a2f"), b = C("#7ba648"); [[0, .62, 0, .23], [.16, .5, .05, .17], [-.15, .52, -.06, .18], [.03, .5, -.17, .16], [-.04, .47, .16, .16], [.05, .78, .03, .16]].forEach(function (q) { L.push([rough(new T.IcosahedronGeometry(q[3], W.small ? 2 : 3), .16, 26).translate(q[0], q[1], q[2]), function (x, y, z) { return a.clone().lerp(b, Math.max(0, Math.min(1, (y - .4) * 1.9))); }]); }); return merge(L); }
    /* L: [x, y, z, масштаб, 1 — жапырақты] */
    W.trees = function (L) { [0, 1].forEach(function (k) { var q = L.filter(function (t) { return !!t[4] === !!k; }); if (!q.length) return; var g = k ? OAK || (OAK = oak()) : PINE || (PINE = pine()), I = new T.InstancedMesh(g, M("life", { vertexColors: true, roughness: .92, side: k ? T.FrontSide : T.DoubleSide, tex: { s: 40, a: .25, b: .006 } }), q.length); q.forEach(function (t, j) { eu.set((rnd(j, 91) - .5) * .06, rnd(j, 92) * 6.28, (rnd(j, 93) - .5) * .06); m4.compose(v.set(t[0], t[1] - .02, t[2]), qt.setFromEuler(eu), s3.set(t[3], t[3] * (.92 + rnd(j, 94) * .25), t[3])); I.setMatrixAt(j, m4); I.setColorAt(j, tc.setHSL(.1 + rnd(j, 95) * .1, .25, .5 + rnd(j, 96) * .14).multiplyScalar(1.95)); }); I.castShadow = I.receiveShadow = true; S.add(I); }); };
    /* шөп пен дақыл: f(i) → [x, y, z] не null */
    W.grass = function (nn, f, col, h, r) { var P = [], i, k; for (k = 0; k < 6; k++) { var a = k / 6 * 6.28 + rnd(k, 1), w = .009, x = Math.cos(a), z = Math.sin(a), b = r || .035, H = 1 - rnd(k, 2) * .35; P.push(x * b * .3 - z * w, 0, z * b * .3 + x * w, x * b * .3 + z * w, 0, z * b * .3 - x * w, x * b * 1.25, H, z * b * 1.25); } var g = new T.BufferGeometry(), nr = [], cc = [], c0 = C(col[0]), c1 = C(col[1]); g.setAttribute("position", new T.Float32BufferAttribute(P, 3)); for (i = 0; i < P.length / 3; i++) { nr.push(0, 1, 0); tc.copy(c0).lerp(c1, P[i * 3 + 1]); cc.push(tc.r, tc.g, tc.b); } g.setAttribute("normal", new T.Float32BufferAttribute(nr, 3)); g.setAttribute("color", new T.Float32BufferAttribute(cc, 3));
      if (W.small) nn = Math.round(nn * .55); var L = []; for (i = 0; i < nn; i++) { var q = f(i); if (q) L.push(q); } var I = new T.InstancedMesh(g, M("life", { vertexColors: true, roughness: .95, side: T.DoubleSide, tex: null }), L.length); L.forEach(function (q, j) { eu.set(0, rnd(j, 97) * 6.28, 0); m4.compose(v.set(q[0], q[1] - .005, q[2]), qt.setFromEuler(eu), s3.set(1, h * (.7 + rnd(j, 98) * .6), 1)); I.setMatrixAt(j, m4); }); I.receiveShadow = true; S.add(I); return I; };
    /* жиегі жұмыр қорап */
    W.rbox = function (w, h, d, r) { r = Math.min(r || .02, w / 2.1, h / 2.1, d / 2.1); var a = w / 2 - r, b = h / 2 - r, sh = new T.Shape(); sh.moveTo(-a, -b); sh.lineTo(a, -b); sh.lineTo(a, b); sh.lineTo(-a, b); var g = new T.ExtrudeGeometry(sh, { depth: d - 2 * r, bevelEnabled: true, bevelThickness: r, bevelSize: r, bevelSegments: 3 }); g.translate(0, 0, -d / 2 + r); return g; };
    W.tube = function (p, r, m, par) { return add(new T.TubeGeometry(new T.CatmullRomCurve3(p.map(function (q) { return new T.Vector3(q[0], q[1], q[2]); }), false, "catmullrom", .12), p.length * 14, r, 14), m, 0, 0, 0, par); };
    W.house = function (x, y, z, ry, roof, k) { var G = new T.Group(), wl = M("tech", { color: "#efe6d6", roughness: .85, tex: { s: 40, a: .08, b: .002 } }), rf = M("tech", { color: roof, roughness: .75, tex: { s: 30, y: 3, a: .25, b: .006 } }), wn = M("tech", { color: "#4f7690", roughness: .12, metalness: .3, tex: null }), wd = M("tech", { color: "#7a5236", roughness: .7 }), fr = M("tech", { color: "#ffffff", roughness: .6, tex: null }); G.position.set(x, y, z); G.rotation.y = ry; G.scale.setScalar(k || 1); S.add(G);
      add(W.rbox(.34, .2, .24, .006), wl, 0, .1, 0, G); add(W.rbox(.36, .03, .26, .005), M("tech", { color: "#8d8f92" }), 0, .012, 0, G); var gb = new T.Shape(); gb.moveTo(-.115, 0); gb.lineTo(.115, 0); gb.lineTo(0, .12); var gm = add(new T.ExtrudeGeometry(gb, { depth: .32, bevelEnabled: false }), wl, -.16, .195, 0, G); gm.rotation.y = Math.PI / 2;
      [-1, 1].forEach(function (q) { var p = add(W.rbox(.4, .018, .185, .004), rf, 0, .262, q * .073, G); p.rotation.x = q * .8; }); add(W.rbox(.045, .14, .045, .004), M("tech", { color: "#a3583f" }), .09, .33, -.05, G);
      [-.1, .1].forEach(function (q) { add(W.rbox(.062, .07, .01, .002), fr, q, .115, .12, G); add(new T.BoxGeometry(.05, .058, .012), wn, q, .115, .1215, G); }); add(W.rbox(.055, .115, .012, .003), wd, 0, .065, .12, G); [-.05, .05].forEach(function (q) { add(new T.BoxGeometry(.012, .055, .05), wn, .1705, .115, q, G); }); return G; };
    W.fishy = function (col, k) { var G = new T.Group(), a = C(col), b = C("#f3e9d6"), g = new T.SphereGeometry(.12, 28, 18), p = g.attributes.position, i; for (i = 0; i < p.count; i++) { var x = p.getX(i) / .12, q = x < 0 ? 1 - .55 * x * x : 1 - .1 * x * x; p.setXYZ(i, p.getX(i) * 1.6, p.getY(i) * .78 * q, p.getZ(i) * .42 * q); } g.computeVertexNormals(); var fm = M("life", { color: col, roughness: .4, side: T.DoubleSide, tex: { s: 60, a: .3, b: .002 } }); add(merge([[g, function (x, y) { return b.clone().lerp(a, Math.max(0, Math.min(1, y * 14 + .55))); }]]), M("life", { vertexColors: true, roughness: .32, tex: { s: 60, a: .2, b: .0015 } }), 0, 0, 0, G);
      function fin(pt, x, y) { var s = new T.Shape(); pt.forEach(function (q, i) { s[i ? "lineTo" : "moveTo"](q[0], q[1]); }); return add(new T.ShapeGeometry(s), fm, x, y, 0, G); } fin([[0, 0], [-.13, .085], [-.09, 0], [-.13, -.085]], -.17, 0); fin([[.07, 0], [-.02, .07], [-.08, .055], [-.07, 0]], 0, .075); fin([[.03, 0], [-.05, -.06], [-.05, 0]], .02, -.07); [-1, 1].forEach(function (z) { add(new T.SphereGeometry(.012, 10, 8), M("life", { color: "#14181c", roughness: .1, tex: null }), .13, .018, z * .034, G); }); G.scale.setScalar(k || 1); return G; };
  }

  /* ---------- ландшафт макеті ---------- */
  function world(T, W) {
    var S = W.S, C = W.C, M = W.M, add = W.add, m4 = new T.Matrix4(), qt = new T.Quaternion(), eu = new T.Euler(), p3 = new T.Vector3(), s3 = new T.Vector3();
    /* беті */
    var nx = 110, nz = 70, g = new T.PlaneGeometry(X1 - X0, Z1 - Z0, nx, nz); g.rotateX(-Math.PI / 2);
    var a = g.attributes.position, col = new Float32Array(a.count * 3), i, c1 = C("#6f9a50"), c2 = C("#86a85c"), sand = C("#dcc793"), bed = C("#7d705a"), c = new T.Color();
    for (i = 0; i < a.count; i++) { var x = a.getX(i), z = a.getZ(i), d = dsh(x, z); a.setY(i, hgt(x, z)); c.copy(c1).lerp(c2, .5 + .5 * Math.sin(x * 2.3 + z * 1.7) * Math.cos(z * 2.9)); if (d > -.35) c.lerp(sand, sm((d + .35) / .3)); if (d > .15) c.lerp(bed, sm((d - .15) / .7)); col.set([c.r, c.g, c.b], i * 3); }
    g.setAttribute("color", new T.BufferAttribute(col, 3)); g.computeVertexNormals(); add(g, M("ground", { vertexColors: true, roughness: .95 })).castShadow = false;
    /* кесік беттер: топырақ, аналық жыныс, тау жынысы; көл астында — шөгінді */
    var P = [], CC = [], soil = C("#5a4230"), sub = C("#a97d4d"), sed = C("#4b443c"), clay = C("#8d8069"), r1 = C("#8f949b"), r2 = C("#777d86");
    function quad(p, q) { P.push(p[0], p[1], p[2], q[0], q[1], q[2], p[3], p[4], p[5], p[3], p[4], p[5], q[0], q[1], q[2], q[3], q[4], q[5]); }
    function side(fx, n, fl) {
      for (var i = 0; i < n; i++) {
        var A = fx(i / n), B = fx((i + 1) / n);
        for (var L = 0; L < 5; L++) {
          var f = function (p) { var h = hgt(p[0], p[1]), t = lay(p[0], p[1]), y = [h, h - t, h - t - .38, (h - t - .38 + YB) / 2 - .12 + .05 * Math.sin(p[0] * 1.6 + p[1]), YB + .34 + .04 * Math.sin(p[0] * 2.2), YB]; return [y[L], y[L + 1]]; };
          var a1 = f(A), b1 = f(B), k = sm(dsh((A[0] + B[0]) / 2, (A[1] + B[1]) / 2) / .5), cc = L === 0 ? soil.clone().lerp(sed, k) : L === 1 ? sub.clone().lerp(clay, k) : L === 3 ? r2 : r1;
          if (fl) quad([A[0], a1[0], A[1], A[0], a1[1], A[1]], [B[0], b1[0], B[1], B[0], b1[1], B[1]]); else quad([B[0], b1[0], B[1], B[0], b1[1], B[1]], [A[0], a1[0], A[1], A[0], a1[1], A[1]]);
          for (var q = 0; q < 6; q++) CC.push(cc.r, cc.g, cc.b);
        }
      }
    }
    side(function (t) { return [X0 + (X1 - X0) * t, Z1]; }, 90, 0); side(function (t) { return [X0 + (X1 - X0) * t, Z0]; }, 40, 1); side(function (t) { return [X0, Z0 + (Z1 - Z0) * t]; }, 40, 0); side(function (t) { return [X1, Z0 + (Z1 - Z0) * t]; }, 40, 1);
    var sg = new T.BufferGeometry(); sg.setAttribute("position", new T.Float32BufferAttribute(P, 3)); sg.setAttribute("color", new T.Float32BufferAttribute(CC, 3)); sg.computeVertexNormals();
    add(sg, M("ground", { vertexColors: true, roughness: .92, side: T.DoubleSide })).castShadow = false;
    add(new T.BoxGeometry(X1 - X0, .02, Z1 - Z0), M("ground", { color: "#6c727b" }), 0, YB, 0);
    var stoneM = M("ground", { color: "#a3a8ae", flatShading: true }), stI = new T.InstancedMesh(new T.IcosahedronGeometry(.05, 0), stoneM, 46);
    for (i = 0; i < 46; i++) { var sx = X0 + .1 + rnd(i, 1) * 4.2, tt = hgt(sx, Z1); m4.compose(p3.set(sx, tt - .26 - rnd(i, 2) * .3, Z1), qt.setFromEuler(eu.set(rnd(i, 3) * 6, rnd(i, 4) * 6, 0)), s3.set(1.2 + rnd(i, 5), .7, .35)); stI.setMatrixAt(i, m4); } S.add(stI);
    /* су */
    var wm = M("water", { color: "#2f8fb8", roughness: .06, metalness: 0, transparent: true, opacity: .66, envMapIntensity: 1.6, wave: .05, depthWrite: false, side: T.DoubleSide }, 1);
    var wg = new T.PlaneGeometry(X1 - .2, Z1 - Z0, 60, 40); wg.rotateX(-Math.PI / 2); wg.translate((X1 + .2) / 2, WL, 0); var wt = add(wg, wm); wt.castShadow = false; wt.renderOrder = 4; var wp = wg.attributes.position, wy = wp.count;
    P = []; function wside(fx, n) { for (var i = 0; i < n; i++) { var A = fx(i / n), B = fx((i + 1) / n), ha = Math.min(WL, hgt(A[0], A[1])), hb = Math.min(WL, hgt(B[0], B[1])); if (ha < WL || hb < WL) quad([A[0], WL, A[1], A[0], ha, A[1]], [B[0], WL, B[1], B[0], hb, B[1]]); } }
    wside(function (t) { return [.2 + (X1 - .2) * t, Z1]; }, 60); wside(function (t) { return [X1, Z0 + (Z1 - Z0) * t]; }, 40);
    var ws = new T.BufferGeometry(); ws.setAttribute("position", new T.Float32BufferAttribute(P, 3)); ws.computeVertexNormals(); var wsm = add(ws, M("water", { color: "#2f86ad", roughness: .2, transparent: true, opacity: .42, depthWrite: false, side: T.DoubleSide })); wsm.castShadow = wsm.receiveShadow = false; wsm.renderOrder = 5;
    /* орман */
    var N = 0, tr = []; for (i = 0; i < 170 && tr.length < 34; i++) { var tx = X0 + .2 + rnd(i, 11) * 2.3, tz = Z0 + .2 + rnd(i, 12) * 2.5; if (tz > .1 - (tx + 4) * .25 || tr.some(function (q) { return Math.hypot(q[0] - tx, q[1] - tz) < .3; })) continue; tr.push([tx, tz, .75 + rnd(i, 13) * .5]); }
    [[-.2, 1.75], [.05, 1.45], [-1.85, 2.2], [-.05, -2.1], [.12, .75]].forEach(function (q) { tr.push([q[0], q[1], .62]); }); N = tr.length;
    W.trees(tr.map(function (q, j) { return [q[0], hgt(q[0], q[1]), q[1], q[2] * .98, j % 5 === 2]; }));
    W.grass(2600, function (i) { var x = X0 + .05 + rnd(i, 31) * 4.6, z = Z0 + .05 + rnd(i, 32) * 4.9; if (dsh(x, z) > -.3 || (x < -1.95 && z > .7) || Math.hypot(x + .8, (z + 1.05) * 1.3) < 1) return null; return [x, hgt(x, z), z]; }, ["#557f3a", "#93b563"], .075);
    /* егістік */
    var fm = M("life", { color: "#d9b64a", roughness: .95 }), fs = M("ground", { color: "#8a6440", roughness: 1 });
    for (i = 0; i < 9; i++) { var fx = -3.72 + i * .2, fg = new T.BoxGeometry(.13, .05, 1.4, 1, 1, 14), fa = fg.attributes.position; for (var j2 = 0; j2 < fa.count; j2++) fa.setY(j2, hgt(fx, 1.45 + fa.getZ(j2)) + (fa.getY(j2) > 0 ? .035 : -.02)); fg.computeVertexNormals(); add(fg, fs, fx, 0, 1.45); }
    W.grass(1500, function (i) { var x = -3.72 + (i % 9) * .2 + (rnd(i, 41) - .5) * .07, z = .78 + rnd(i, 42) * 1.34; return [x, hgt(x, z) + .03, z]; }, ["#8f9a3a", "#f0cf62"], .15, .022); void fm;
    /* зауыт */
    var F = new T.Group(); F.position.set(-.95, hgt(-.95, -1.05) - .02, -1.05); S.add(F);
    var wall = M("tech", { color: "#d8dde2", roughness: .6 }), dk = M("tech", { color: "#51606e", roughness: .5 }), red = M("tech", { color: "#c2473a", roughness: .55 }), win = M("tech", { color: "#7fa9c4", roughness: .15, metalness: .2 });
    add(W.rbox(1.25, .46, .7, .01), wall, 0, .23, 0, F); add(W.rbox(1.31, .05, .76, .008), dk, 0, .03, 0, F); add(W.rbox(.2, .22, .02, .006), dk, .36, .14, .355, F);
    for (i = 0; i < 9; i++) add(new T.BoxGeometry(.012, .36, .012), dk, -.6 + i * .15, .24, .354, F);
    [[.62, .34], [.72, .24]].forEach(function (q) { W.tube([[q[0] - .02, q[1], .1], [q[0] + .14, q[1], .1], [q[0] + .2, q[1] - .02, .1]], .018, dk, F); });
    for (i = 0; i < 3; i++) { var sh = new T.Shape(); sh.moveTo(0, 0); sh.lineTo(.41, 0); sh.lineTo(0, .22); var rf = new T.ExtrudeGeometry(sh, { depth: .7, bevelEnabled: false }); add(rf, dk, -.625 + i * .417, .46, -.35, F); add(W.rbox(.25, .13, .02, .005), dk, -.42 + i * .3, .33, .355, F); for (var w3 = 0; w3 < 3; w3++) add(new T.BoxGeometry(.068, .1, .024), win, -.496 + i * .3 + w3 * .076, .33, .357, F); }
    var ch = [[.38, -.62, 1.35], [.02, -.62, 1.1]].map(function (q) { add(new T.CylinderGeometry(.06, .085, q[2], 20), wall, q[0], q[2] / 2, q[1], F); [.0, .2].forEach(function (d) { add(new T.CylinderGeometry(.0665, .0695, .09, 20), red, q[0], q[2] - .06 - d, q[1], F); }); return new T.Vector3(F.position.x + q[0], F.position.y + q[2] + .05, F.position.z + q[1]); });
    [[.86, .1], [.86, -.28]].forEach(function (q) { add(new T.CylinderGeometry(.15, .15, .34, 24), wall, q[0], .17, q[1], F); add(new T.SphereGeometry(.15, 20, 8, 0, 6.3, 0, 1.4), dk, q[0], .31, q[1], F).scale.y = .4; });
    var pc = new T.CatmullRomCurve3([[-.35, .2, -.75], [-.1, .2, -.45], [.35, .12, -.35], [1.0, -.02, -.3]].map(function (p) { return new T.Vector3(p[0], p[1], p[2]); })); add(new T.TubeGeometry(pc, 24, .045, 10), dk);
    /* үйлер */
    [[-1.35, .75, "#b9563a"], [-.8, 1.12, "#4f6f92"], [-1.3, 1.62, "#9c6b41"], [-.62, .3, "#b9563a"]].forEach(function (q, k) { W.house(q[0], hgt(q[0], q[1]), q[1], .4 * k - .3, q[2], 1.02); });
    /* балықтар */
    W.fish = [];
    for (i = 0; i < 5; i++) { var G2 = W.fishy(["#d9772e", "#6f8796", "#c78a3a"][i % 3], .95); G2.userData = { cx: 2.75 + (rnd(i, 21) - .5) * .7, cz: (i - 2) * .85 + .25, r: .35 + rnd(i, 22) * .3, y: -.42 - rnd(i, 23) * .3, w: (.35 + rnd(i, 24) * .25) * (i % 2 ? 1 : -1), a: rnd(i, 25) * 6.28 }; S.add(G2); W.fish.push(G2); }
    /* бұлттар, түтін */
    var cm = M("air", { color: "#ffffff", roughness: 1, emissive: C("#dfe8f0"), emissiveIntensity: .28 }); W.clouds = [[-2.3, 2.45, -1.2, 1], [1.2, 2.75, -1.5, .85], [2.6, 2.3, .4, .8]].map(function (q) { var G3 = new T.Group(); [[0, 0, 0, .34], [.34, -.05, .05, .26], [-.35, -.06, 0, .25], [.12, .14, -.05, .26], [.6, -.1, 0, .16], [-.58, -.1, .04, .15], [.3, .1, .12, .2], [-.16, .12, .1, .22], [-.42, .02, -.1, .17]].forEach(function (s) { var o = add(W.rough(new T.SphereGeometry(s[3], 32, 22), .07, 11), cm, s[0], s[1], s[2], G3); o.castShadow = false; }); G3.scale.set(q[3], q[3] * .82, q[3]); G3.position.set(q[0], q[1], q[2]); G3.userData.x = q[0]; S.add(G3); return G3; });
    var sc2 = document.createElement("canvas"); sc2.width = sc2.height = 64; var x2 = sc2.getContext("2d"), gr = x2.createRadialGradient(32, 32, 2, 32, 32, 32); gr.addColorStop(0, "rgba(255,255,255,.8)"); gr.addColorStop(1, "rgba(255,255,255,0)"); x2.fillStyle = gr; x2.fillRect(0, 0, 64, 64); var stx = new T.CanvasTexture(sc2), sm2 = [];
    for (i = 0; i < 22; i++) { var sp = new T.Sprite(new T.SpriteMaterial({ map: stx, color: C("#9aa3ab"), transparent: true, depthWrite: false, opacity: 0 })); sp.userData = { t: i / 22, c: i % 2 }; sp.renderOrder = 6; S.add(sp); sm2.push(sp); }
    W.src = { stack: ch[0], pipe: new T.Vector3(1.05, -.06, -.3), field: new T.Vector3(-2.9, .3, 1.45) };
    W.tick = function (dt, t) {
      for (var i = 0; i < wy; i++) wp.setY(i, WL + .012 * Math.sin(wp.getX(i) * 5 + t * 1.6) * Math.cos(wp.getZ(i) * 4 + t * 1.1)); wp.needsUpdate = true;
      W.fish.forEach(function (f) { var u = f.userData; u.a += dt * u.w; f.position.set(u.cx + Math.cos(u.a) * u.r, u.y + Math.sin(t + u.cz) * .03, u.cz + Math.sin(u.a) * u.r * .6); f.rotation.y = -u.a - (u.w > 0 ? Math.PI / 2 : -Math.PI / 2); f.children[1].rotation.y = Math.sin(t * 8 + u.cx * 9) * .35; });
      W.clouds.forEach(function (c, k) { c.position.x = c.userData.x + Math.sin(t * .12 + k * 2) * .25; });
      sm2.forEach(function (s) { var u = s.userData; u.t += dt * .22; if (u.t > 1) u.t -= 1; var o = ch[u.c], q = .16 + u.t * .5; s.position.set(o.x + u.t * u.t * .9, o.y + u.t * .85, o.z); s.scale.set(q, q, 1); s.material.opacity = .55 * Math.sin(Math.PI * Math.min(1, u.t * 1.1)) * (1 - u.t * .4); });
    };
    return W;
  }

  /* ================= 1. Биосфера қабаттары ================= */
  var LY = [
    ["Барлығы", null, "<b>Биосфера</b> — тірі ағзалар таралған және олардың әрекетімен өзгеріп отыратын Жер қабығы. Оған атмосфераның төменгі бөлігі, бүкіл гидросфера және литосфераның жоғарғы бөлігі кіреді.", ["Макет масштабсыз", "қабаттар көрінуі үшін үлкейтілген"]],
    ["Атмосфера", ["air"], "Газ қабық. Ауа массасы мен су буының негізгі бөлігі ең төменгі қабатта — <b>тропосферада</b>. Ластағыш ауамен бірге бірнеше күнде мыңдаған километрге тарай алады.", ["N₂ 78 %, O₂ 21 %, Ar 0,9 %", "құрғақ ауаның көлемдік үлесі"]],
    ["Гидросфера", ["water"], "Мұхит, көл, өзен, мұздық және жерасты сулары. Су — ең маңызды еріткіш: тұздарды, газдарды және ластағыштарды ерітіп тасымалдайды.", ["≈ 96,5 %", "судың мұхиттар мен теңіздердегі үлесі"]],
    ["Литосфера", ["ground"], "Қатты қабық. Кесікте қоңыр топырақ қабаты, аналық жыныс және тау жынысы көрінеді; көл астында — түптік шөгінді. Ауыр металдар мен суда ерімейтін заттар көбіне осында жиналады.", ["O 46 %, Si 28 %, Al 8 %", "жер қыртысындағы массалық үлес"]],
    ["Тірі зат", ["life"], "Барлық тірі ағзалардың жиынтығы. Массасы басқа қабықтардан әлдеқайда аз, бірақ газ құрамын, топырақты және элементтердің айналымын дәл осы тірі зат ұстап тұр.", ["≈ 550 Гт көміртек", "оның ≈ 450 Гт-сы — өсімдіктер"]]
  ];
  K.eco1 = {
    html: '<div class="eco-bt" role="group" aria-label="Биосфера бөлігі">' + LY.map(function (l, i) { return '<button type="button" data-l="' + i + '">' + l[0] + "</button>"; }).join("") + '</div><div class="eco-tx" aria-live="polite"><p></p><div class="eco-fact"><b></b><small></small></div></div>',
    ui: function (el, st) { st.i = 0; function show() { var l = LY[st.i]; press(el, "data-l", st.i); el.querySelector(".eco-tx p").innerHTML = l[2]; el.querySelector(".eco-fact b").textContent = l[3][0]; el.querySelector(".eco-fact small").textContent = l[3][1]; if (st.set) st.set(); } all(el, "[data-l]").forEach(function (b) { b.onclick = function () { st.i = +b.getAttribute("data-l"); show(); }; }); show(); },
    scene: function (T, W, st) {
      var L = [["Атмосфера", -.3, 2.95, -.6, 1], ["Гидросфера", 2.7, .22, 1.2, 2], ["Топырақ", -2.6, -.12, 2.55, 3], ["Тау жынысы", -1.6, -1.35, 2.55, 3], ["Түптік шөгінді", 2.7, -1.33, 2.55, 3], ["Өсімдіктер", -3.1, 1.35, -1.3, 4], ["Балықтар", 2.8, -.5, 1.9, 4]].map(function (q) { var l = W.label(q[0], q[1], q[2], q[3]); l.g = q[4]; return l; });
      st.set = function () { W.focus(LY[st.i][1]); L.forEach(function (l) { l.on = !st.i ? l.g !== 4 && l.el.textContent !== "Тау жынысы" : l.g === st.i; }); }; st.set();
      var V = [null, { t: [0, .8, 0], d: 16 }, { t: [1.6, -.1, 0], d: 13.5 }, { t: [0, -.5, 0], d: 15 }, { t: [-.4, 0, 0], d: 15.5 }];
      return { view: function () { return V[st.i]; }, tick: function () {} };
    }
  };

  /* ================= 2. Ластағыштың бөлінуі ================= */
  /* K(ауа/су) = H/RT (25 °C); Kd = Koc·foc; балық: 0,05·Kow. Дереккөз: ATSDR toxicological profiles, 4-2 кестелер. */
  var RT = 8.206e-5 * 298.15;
  var SB = [
    { n: "Бензол", f: "C₆H₆", H: 5.5e-3, ow: 2.13, oc: 1.85, src: "stack", col: "#e0842a", x: "Ұшқыш, суда аз ериді. Генри тұрақтысы үлкен, сондықтан ауаға шығады: негізгі қауіп — тыныс алатын ауа." },
    { n: "Фенол", f: "C₆H₅OH", H: 3.0e-7, ow: 1.46, oc: 1.6, src: "pipe", col: "#a2459b", x: "OH тобы сумен сутектік байланыс түзеді, ұшқыштығы төмен. Сондықтан толықтай дерлік суда қалады: негізгі қауіп — су көздері." },
    { n: "ДДТ", f: "C₁₄H₉Cl₅", H: 8.3e-6, ow: 6.91, oc: 5.18, src: "field", col: "#cf3b3b", x: "Полюссіз, суда ерімейді дерлік. Топырақтың органикалық затына, шөгіндіге және май тініне сіңеді. Балықтағы мөлшері аз көрінгенімен, концентрациясы судағыдан жүз мыңдаған есе жоғары." }
  ];
  var CP = [["Ауа", "#7fb3d5"], ["Су", "#2f86ad"], ["Топырақ", "#7a5a3c"], ["Шөгінді", "#5b5348"], ["Балық", "#e08a3c"]];
  function part(s) { var oc = Math.pow(10, s.oc), v = [s.H / RT * 1e9, 5e6, oc * .02 * 7.5e7 / 1000, oc * .04 * 1.5e7 / 1000, .05 * Math.pow(10, s.ow) * 5], t = v.reduce(function (a, b) { return a + b; }, 0); return v.map(function (x) { return x / t; }); }
  function pc(x) { x *= 100; return x < .01 ? "< 0,01 %" : (x >= 99.95 ? "> 99,9" : x.toFixed(x < 1 ? 2 : 1).replace(".", ",")) + " %"; }
  window.CHB_ECOPART = { S: SB, part: part };
  K.eco2 = {
    html: '<div class="eco-bt" role="group" aria-label="Ластағыш зат">' + SB.map(function (s, i) { return '<button type="button" data-s="' + i + '">' + s.n + " <small>" + s.f + "</small></button>"; }).join("") + '</div><div class="eco-bars">' + CP.map(function (c, i) { return '<div><span>' + c[0] + '</span><i><u style="background:' + c[1] + '"></u></i><b></b></div>'; }).join("") + '</div><div class="eco-tx" aria-live="polite"><p></p></div><div class="eco-ft"><button type="button" data-re>↻ Қайта шығару</button></div>',
    ui: function (el, st) {
      st.i = 0; st.n = 0; function show() { var s = SB[st.i], f = part(s), r = all(el, ".eco-bars div"); press(el, "data-s", st.i); f.forEach(function (x, i) { r[i].querySelector("u").style.width = Math.max(x * 100, .4) + "%"; r[i].querySelector("b").textContent = pc(x); }); el.querySelector(".eco-tx p").innerHTML = s.x; st.n++; if (st.set) st.set(); }
      all(el, "[data-s]").forEach(function (b) { b.onclick = function () { st.i = +b.getAttribute("data-s"); show(); }; }); el.querySelector("[data-re]").onclick = show; show();
    },
    scene: function (T, W, st) {
      var N = 300, mt = new T.MeshStandardMaterial({ roughness: .35, emissiveIntensity: .35 }), I = new T.InstancedMesh(new T.SphereGeometry(.05, 14, 10), mt, N), P = [], m = new T.Matrix4(), v = new T.Vector3(); I.frustumCulled = false; I.renderOrder = 3; W.S.add(I);
      var LB = [W.label("", -.2, 3, 0), W.label("", 2.6, .25, .8), W.label("", -2.3, -.42, 2.6), W.label("", 2.8, -1.5, 2.6), W.label("", 2.9, -.55, 1.9)];
      function slot(k, i) {
        var a = rnd(i, 31 + st.n), b = rnd(i, 47 + st.n), c = rnd(i, 59 + st.n), x, z, h;
        if (k === 0) return [X0 + .2 + a * 7.6, 1.15 + b * 1.75, Z0 + .2 + c * 4.6];
        if (k === 1) { x = 1.5 + a * 2.4; z = Z0 + .15 + c * 4.6; h = hgt(x, z); return [x, h + .1 + b * Math.max(.05, WL - .1 - h), z]; }
        if (k === 2) { if (i % 4) { x = X0 + .1 + a * 4.1; return [x, hgt(x, Z1) - .03 - b * .15, Z1 + .02]; } z = Z0 + .2 + c * 4.6; x = X0 + .2 + a * 3.8; return [x, hgt(x, z) + .03, z]; }
        if (k === 3) { x = 1.4 + a * 2.5; if (i % 3) return [x, hgt(x, Z1) - .03 - b * .15, Z1 + .02]; z = Z0 + .2 + c * 4.6; return [x, hgt(x, z) + .03, z]; }
        return null;
      }
      st.set = function () {
        var s = SB[st.i], f = part(s), o = W.src[s.src], cnt = f.map(function (x) { return x > .001 ? Math.max(1, Math.round(x * N)) : 0; }), mx = cnt.indexOf(Math.max.apply(null, cnt)), sum = cnt.reduce(function (a, b) { return a + b; }, 0); cnt[mx] += N - sum;
        mt.color.copy(W.C(s.col)); mt.emissive.copy(W.C(s.col)); P = []; var i = 0;
        cnt.forEach(function (n, k) { for (var j = 0; j < n; j++, i++) P.push({ k: k, to: slot(k, i), f: i % 5, p: [o.x + (rnd(i, 3) - .5) * .12, o.y, o.z + (rnd(i, 4) - .5) * .12], d: rnd(i, 71) * 2.6, t: 0, w: rnd(i, 72) * 6.28, s: s.src }); });
        LB.forEach(function (l, k) { l.on = f[k] > .001; l.el.innerHTML = CP[k][0] + " <b>" + pc(f[k]) + "</b>"; });
      }; st.set();
      return { tick: function (dt, t) {
        P.forEach(function (q, i) {
          q.t += dt; var u = sm((q.t - q.d) / 2.2), g = q.to, fx; if (!g) { fx = W.fish[q.f].position; g = [fx.x, fx.y + .02, fx.z + .05]; }
          var mob = q.k < 2 ? .07 : 0, up = q.s === "field" ? .7 : q.s === "stack" ? .9 : .05, x = q.p[0] + (g[0] - q.p[0]) * u + Math.sin(t * .9 + q.w) * mob * u, y = q.p[1] + (g[1] - q.p[1]) * u + Math.sin(Math.PI * u) * up + Math.cos(t * 1.1 + q.w * 2) * mob * .6 * u, z = q.p[2] + (g[2] - q.p[2]) * u + Math.sin(t * .7 + q.w * 3) * mob * u;
          m.makeScale(1, 1, 1); if (q.t < q.d) m.makeScale(.001, .001, .001); m.setPosition(v.set(x, y, z)); I.setMatrixAt(i, m);
        }); I.instanceMatrix.needsUpdate = true;
      } };
    }
  };

  /* ================= 3. Биогеохимиялық айналым ================= */
  var A = { air: [.2, 2.5, .1], airL: [-2.2, 2.1, -.9], airR: [2.6, 2.05, -.4], for: [-3, 1, -1.1], fld: [-2.8, .33, 1.4], fac: [-.93, .85, -1], stk: [-.55, 1.6, -1.65], lake: [2.4, -.02, .3], deep: [2.6, -.7, 1.7], sed: [2.7, -1.27, 2.45], soil: [-2.2, .02, 2.53], hill: [-3.1, .85, -2], sub: [-1.2, -.05, 2.53] };
  /* [атауы, қайдан, қайда, иіні, адам әсері ме, теңдеу, мәтін] */
  var CY = [
    { n: "C", t: "Көміртек", c: "#3f474f", f: [
      ["Фотосинтез", "airL", "for", .1, 0, "6CO₂ + 6H₂O → C₆H₁₂O₆ + 6O₂", "Өсімдік CO₂-ні органикалық затқа айналдырады. Құрлық экожүйелерінің таза жұтуы — жылына 3,2 ± 0,9 Гт С."],
      ["Тыныс алу және ыдырау", "for", "air", .55, 0, "C₆H₁₂O₆ + 6O₂ → 6CO₂ + 6H₂O", "Тыныс алу мен микробтық ыдырау көміртекті ауаға қайтарады. Табиғи айналымда бұл ағын фотосинтезге жуық."],
      ["Қазба отынын жағу", "stk", "air", .35, 1, "C + O₂ → CO₂", "Миллиондаған жыл жиналған көміртек бірнеше ғасырда ауаға шығады: 2014–2023 жж. орта есеппен жылына 9,7 ± 0,5 Гт С."],
      ["Судың CO₂-ні жұтуы", "airR", "lake", .15, 0, "CO₂ + H₂O ⇌ H⁺ + HCO₃⁻", "Мұхит жылына 2,9 ± 0,4 Гт С жұтады. H⁺ көбейгендіктен мұхит суы біртіндеп қышқылданады."],
      ["Карбонаттың шөгуі", "lake", "sed", .1, 0, "Ca²⁺ + 2HCO₃⁻ → CaCO₃↓ + CO₂ + H₂O", "Қабыршақ пен қаңқа құрайтын CaCO₃ түпке шөгеді. Осылай көміртек миллиондаған жылға литосфераға өтеді."]] },
    { n: "N", t: "Азот", c: "#3b6fd1", f: [
      ["Биологиялық фиксация", "airL", "soil", .3, 0, "N₂ + 8H⁺ + 8e⁻ → 2NH₃ + H₂", "Нитрогеназа ферменті бар бактериялар N₂-нің үштік байланысын үзеді. Теңізде осылай жылына ≈ 140 Тг N байланысады."],
      ["Тыңайтқыш өндірісі", "fac", "fld", .7, 1, "N₂ + 3H₂ ⇌ 2NH₃", "Бүкіл антропогендік фиксация (тыңайтқыш, бұршақ дақылдары, жану) жылына ≈ 210 Тг N: табиғи фиксациямен (≈ 203 Тг N) шамалас."],
      ["Нитрификация", "fld", "sub", .35, 0, "NH₄⁺ + 2O₂ → NO₃⁻ + 2H⁺ + H₂O", "Топырақ бактериялары аммонийді нитратқа тотықтырады. NO₃⁻ теріс зарядты, топырақта ұсталмайды."],
      ["Нитраттың шайылуы", "fld", "lake", .5, 1, "NO₃⁻ (топырақ) → NO₃⁻ (су)", "Өзендер мен жерасты сулары арқылы мұхитқа жылына 40–70 Тг N түседі, су қоймалары эвтрофталады."],
      ["Денитрификация", "lake", "airR", .3, 0, "4NO₃⁻ + 5CH₂O + 4H⁺ → 2N₂ + 5CO₂ + 7H₂O", "Оттексіз ортада бактериялар нитратты N₂-ге дейін тотықсыздандырады. Аралық өнім N₂O — парниктік газ."]] },
    { n: "S", t: "Күкірт", c: "#d2a51c", f: [
      ["Отын жағу, кен балқыту", "stk", "air", .35, 1, "S + O₂ → SO₂;  2ZnS + 3O₂ → 2ZnO + 2SO₂", "Көмір мен сульфидті кендегі күкірт SO₂ түрінде шығады. Адам әрекеті — атмосферадағы SO₂-нің негізгі көзі."],
      ["Қышқыл жауын", "airL", "for", .1, 1, "2SO₂ + O₂ + 2H₂O → 2H₂SO₄", "Атмосферада SO₂ күкірт қышқылына дейін тотығып, жауынмен бірге топырақ пен орманға түседі."],
      ["Сульфаттың тотықсыздануы", "lake", "sed", .1, 0, "SO₄²⁻ + 2CH₂O + 2H⁺ → H₂S + 2CO₂ + 2H₂O", "Оттексіз шөгіндіде бактериялар сульфатты H₂S-ке айналдырады. Темір болса, қара FeS түзіледі: Fe²⁺ + H₂S → FeS↓ + 2H⁺."],
      ["Диметилсульфид бөлінуі", "lake", "airR", .3, 0, "(CH₃)₂S — ұшқыш қосылыс", "Теңіз фитопланктоны түзетін диметилсульфид — күкірттің мұхиттан ауаға өтетін негізгі табиғи жолы."]] },
    { n: "P", t: "Фосфор", c: "#d9662b", f: [
      ["Тау жынысының үгілуі", "hill", "soil", .45, 0, "Ca₅(PO₄)₃F + 6H⁺ → 5Ca²⁺ + 3H₂PO₄⁻ + F⁻", "Фосфордың бастапқы көзі — апатит минералдары. Үгілу өте баяу жүреді, сондықтан фосфор көбіне өсімді шектейді."],
      ["Фосфор тыңайтқышы", "fac", "fld", .7, 1, "Ca₃(PO₄)₂ + 2H₂SO₄ → Ca(H₂PO₄)₂ + 2CaSO₄", "Адам фосфатты кенді өндіріп, айналымды жеделдетті: топыраққа түсетін фосфор 1860-жылдардағы 3,8 Тг-дан 2010-жылдары 41 Тг-ға жетті (жылына)."],
      ["Егістіктен шайылу", "fld", "lake", .5, 1, "HPO₄²⁻, H₂PO₄⁻ және топырақ бөлшектері", "Фосфат топырақ бөлшектеріне сіңеді, сондықтан негізінен эрозиямен бірге шайылады. Көлде балдырлар жаппай көбейеді."],
      ["Шөгіндіге өту", "lake", "sed", .1, 0, "Fe³⁺ + PO₄³⁻ → FePO₄↓", "Фосфордың тұрақты газ түрі жоқ: ауаға қайтпайды, шөгіндіде қалады. Оттек таусылса, Fe³⁺ → Fe²⁺ болып, фосфат суға қайта шығады."]] }
  ];
  K.eco3 = {
    html: '<div class="eco-bt" role="group" aria-label="Элемент">' + CY.map(function (c, i) { return '<button type="button" data-c="' + i + '"><b>' + c.n + "</b> " + c.t + "</button>"; }).join("") + '</div><ol class="eco-fl"></ol><div class="eco-tx" aria-live="polite"><div class="eco-eq"></div><p></p></div><div class="eco-ft"><button type="button" data-n="-1" aria-label="Алдыңғы ағын">◀</button><button type="button" data-n="1" aria-label="Келесі ағын">▶</button><span class="eco-kd"><i class="h"></i>адам әсері <i></i>табиғи</span></div>',
    ui: function (el, st) {
      st.i = 0; st.k = 0;
      function show() { var c = CY[st.i], f = c.f[st.k]; press(el, "data-c", st.i); el.querySelector(".eco-fl").innerHTML = c.f.map(function (q, i) { return '<li><button type="button" data-k="' + i + '" class="' + (q[4] ? "h" : "") + '" aria-pressed="' + (i === st.k) + '"><i></i>' + q[0] + "</button></li>"; }).join(""); el.querySelector(".eco-eq").textContent = f[5]; el.querySelector(".eco-tx p").textContent = f[6]; if (st.set) st.set(); }
      el.addEventListener("click", function (e) { var b = e.target.closest("button"); if (!b) return; if (b.hasAttribute("data-c")) { st.i = +b.getAttribute("data-c"); st.k = 0; } else if (b.hasAttribute("data-k")) st.k = +b.getAttribute("data-k"); else if (b.hasAttribute("data-n")) { var n = CY[st.i].f.length; st.k = (st.k + +b.getAttribute("data-n") + n) % n; } else return; var fk = b.hasAttribute("data-k"); show(); if (fk) { var q = el.querySelector('[data-k="' + st.k + '"]'); if (q) q.focus(); } });
      show();
    },
    scene: function (T, W, st) {
      var G = null, FL = [], cur = -1, up = new T.Vector3(0, 1, 0), LB = W.label("", 0, 0, 0);
      function build() {
        if (G) { G.traverse(function (o) { if (o.geometry) o.geometry.dispose(); if (o.material) o.material.dispose(); }); W.S.remove(G); }
        G = new T.Group(); W.S.add(G); FL = CY[st.i].f.map(function (f) {
          var a = new T.Vector3().fromArray(A[f[1]]), b = new T.Vector3().fromArray(A[f[2]]), m = a.clone().add(b).multiplyScalar(.5); m.y += f[3]; m.z += .25; var c = new T.QuadraticBezierCurve3(a, m, b), col = W.C(f[4] ? "#c9402f" : "#2b8a5a");
          var mt = new T.MeshStandardMaterial({ color: col, emissive: col, emissiveIntensity: .25, roughness: .4, transparent: true, opacity: .25 });
          var tb = new T.Mesh(new T.TubeGeometry(c, 40, .034, 10), mt), cn = new T.Mesh(new T.ConeGeometry(.11, .24, 18), mt); cn.position.copy(b); cn.quaternion.setFromUnitVectors(up, c.getTangent(1)); tb.renderOrder = cn.renderOrder = 7;
          var bm = new T.MeshStandardMaterial({ color: W.C(CY[st.i].c), roughness: .3, transparent: true, opacity: 1 }), bl = []; for (var i = 0; i < 6; i++) { var o = new T.Mesh(new T.SphereGeometry(.085, 18, 12), bm); o.renderOrder = 8; G.add(o); bl.push(o); }
          G.add(tb, cn); return { c: c, m: mt, b: bl, bm: bm };
        });
      }
      st.set = function () { if (cur !== st.i) { cur = st.i; build(); } LB.el.innerHTML = "<b>" + CY[st.i].f[st.k][0] + "</b>"; LB.v.copy(FL[st.k].c.getPoint(.5)); LB.v.y += .26; }; st.set();
      return { tick: function (dt, t) { FL.forEach(function (f, i) { var on = i === st.k; f.m.opacity += ((on ? 1 : .2) - f.m.opacity) * Math.min(1, dt * 6); f.m.depthTest = !on; f.bm.depthTest = !on; f.b.forEach(function (o, j) { o.visible = on || j % 3 === 0; var u = (t * (on ? .28 : .14) + j / f.b.length) % 1; f.c.getPoint(u, o.position); var s = Math.min(1, Math.min(u, 1 - u) * 9) * (on ? 1 : .6); o.scale.setScalar(Math.max(.01, s)); }); }); } };
    }
  };

  window.CHB_ECO3D = { mount: mount, kinds: K, cycles: CY, u: { NS: NS, all: all, press: press, rnd: rnd, sm: sm } };
  all(document, ".eco-3d").forEach(function (e) { mount(e, e.getAttribute("data-k")); });
})();
/* ECO3D-END */