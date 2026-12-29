/* chembilim · 3D сапа қабаты (V291): «Процесс» сахналарына ортақ құралдар, сыртқы файлсыз, бәрі кодпен салынады.
   nrm — биіктік суретінен бедер картасы (normal map); plate/ground — болат табақ пен жер беті; bucket — қайталанатын
   бөлшектер (болт, баспалдақ, таяныш) бір draw call-мен; smoke — жарықтандырылған көлемді түтін; sparks — созылған ұшқын;
   melt — ағып жатқан балқыма; sky — кешкі аспан; tune — телефонға бейімдеу. */
(function () {
  var H = window.X3H; if (!H || !window.THREE) return;
  var T = window.THREE, P = {};
  P.low = window.innerWidth < 700 || (navigator.deviceMemory || 8) <= 4;
  function lin(h) { return new T.Color(h).convertSRGBToLinear(); }
  function wrap(t) { t.wrapS = t.wrapT = T.RepeatWrapping; t.anisotropy = 8; return t; }
  var CN = {};
  /* ---------- шу ---------- */
  function h2(x, y, s) { var v = Math.sin(x * 127.1 + y * 311.7 + s * 74.7) * 43758.5453; return v - Math.floor(v); }
  function vn(x, y, per, s) { var xi = Math.floor(x), yi = Math.floor(y), a = x - xi, b = y - yi; a = a * a * (3 - 2 * a); b = b * b * (3 - 2 * b); function g(i, j) { return h2(((xi + i) % per + per) % per, ((yi + j) % per + per) % per, s); } return (g(0, 0) * (1 - a) + g(1, 0) * a) * (1 - b) + (g(0, 1) * (1 - a) + g(1, 1) * a) * b; }
  function fbm(u, v, per, oct, s) { var r = 0, a = .5, n = 0; for (var i = 0; i < oct; i++) { r += a * vn(u * per, v * per, per, s + i); n += a; a *= .5; per *= 2; } return r / n; }
  P.fbm = fbm;
  /* ---------- бедер картасы ---------- */
  P.nrm = function (name, w, h, draw, k) {
    if (CN[name]) return CN[name];
    var c = document.createElement("canvas"); c.width = w; c.height = h; var g = c.getContext("2d", { willReadFrequently: true }), r = 7;
    draw(g, w, h, function () { r = 16807 * r % 2147483647; return r / 2147483647; });
    var I = g.getImageData(0, 0, w, h), d = I.data, A = new Float32Array(w * h), i, x, y; k = (k || 2) / 255;
    for (i = 0; i < A.length; i++) A[i] = d[i * 4];
    for (y = 0; y < h; y++) for (x = 0; x < w; x++) {
      var dx = (A[y * w + (x + 1) % w] - A[y * w + (x + w - 1) % w]) * k, dy = (A[((y + 1) % h) * w + x] - A[((y + h - 1) % h) * w + x]) * k, L = Math.sqrt(dx * dx + dy * dy + 1); i = (y * w + x) * 4;
      d[i] = 127.5 - 127.5 * dx / L; d[i + 1] = 127.5 + 127.5 * dy / L; d[i + 2] = 127.5 + 127.5 / L; d[i + 3] = 255;
    }
    g.putImageData(I, 0, 0); return CN[name] = wrap(new T.CanvasTexture(c));
  };
  function noise(g, w, h, per, amp, base, s) { var I = g.getImageData(0, 0, w, h), d = I.data; for (var y = 0; y < h; y++) for (var x = 0; x < w; x++) { var v = base + (fbm(x / w, y / h, per, 4, s) - .5) * amp, i = (y * w + x) * 4; d[i] = d[i + 1] = d[i + 2] = v; d[i + 3] = 255; } g.putImageData(I, 0, 0); }
  function bump(g, x, y, r) { var q = g.createRadialGradient(x, y, 0, x, y, r); q.addColorStop(0, "rgba(255,255,255,.95)"); q.addColorStop(.6, "rgba(235,235,235,.8)"); q.addColorStop(1, "rgba(128,128,128,0)"); g.fillStyle = q; g.fillRect(x - r, y - r, 2 * r, 2 * r); }
  /* дәнекерленген болат табақтар: 2×2 табақ, тігіс, тойтарма, тот іздері */
  P.plateMap = function () { return H.cvTex("pro_plate", 512, 512, function (g, w, h, R) {
    g.fillStyle = "#c9c5c0"; g.fillRect(0, 0, w, h); var i, j;
    for (i = 0; i < 2; i++) for (j = 0; j < 2; j++) { var v = 178 + 46 * R() | 0; g.fillStyle = "rgb(" + v + "," + (v - 5) + "," + (v - 12) + ")"; g.fillRect(i * 256, j * 256, 256, 256); }
    for (i = 0; i < 70; i++) { var x = R() * w, y = R() * h, r = 10 + 46 * R(), q = g.createRadialGradient(x, y, 1, x, y, r); q.addColorStop(0, R() < .3 ? "rgba(122,66,36,.2)" : "rgba(46,48,52,.22)"); q.addColorStop(1, "rgba(0,0,0,0)"); g.fillStyle = q; g.fillRect(x - r, y - r, 2 * r, 2 * r); }
    for (i = 0; i < 90; i++) { x = R() * w; y = (R() < .5 ? 0 : 256) + 4; r = 20 + 110 * R(); q = g.createLinearGradient(0, y, 0, y + r); q.addColorStop(0, "rgba(92,52,30," + (.08 + .22 * R()).toFixed(2) + ")"); q.addColorStop(1, "rgba(96,46,22,0)"); g.fillStyle = q; g.fillRect(x, y, 1 + 4 * R(), r); }
    g.fillStyle = "rgba(40,30,26,.7)"; [0, 256].forEach(function (p) { g.fillRect(p, 0, 3, h); g.fillRect(0, p, w, 3); });
    H.speck(g, w, h, R, .12, 6000);
  }); };
  P.plateN = function () { return P.nrm("plate", 512, 512, function (g, w, h) {
    noise(g, w, h, 6, 46, 128, 3); g.fillStyle = "rgba(70,70,70,.85)"; [0, 256].forEach(function (p) { g.fillRect(p, 0, 4, h); g.fillRect(0, p, w, 4); });
    [0, 256].forEach(function (p) { for (var i = 16; i < 512; i += 32) { bump(g, p + 15, i, 7); bump(g, i, p + 15, 7); } });
  }, 3.2); };
  P.brickN = function () { return P.nrm("brick", 512, 512, function (g, w, h, R) {
    g.fillStyle = "#404040"; g.fillRect(0, 0, w, h);
    for (var y = 0; y < h; y += 32) { var o = y / 32 % 2 ? 48 : 0; for (var x = -96; x < w + 96; x += 96) { var v = 165 + 60 * R() | 0; g.fillStyle = "rgb(" + v + "," + v + "," + v + ")"; g.fillRect(x + o + 3, y + 3, 90, 26); } }
    H.speck(g, w, h, R, .25, 9000);
  }, 2.4); };
  P.roughN = function () { return P.nrm("rough", 256, 256, function (g, w, h, R) { noise(g, w, h, 8, 150, 128, 11); H.speck(g, w, h, R, .3, 5000); }, 2.2); };
  /* торлы төсем (мөлдір саңылаулы) */
  P.grateA = function () { return H.cvTex("pro_grate", 128, 128, function (g, w, h) { g.fillStyle = "#000"; g.fillRect(0, 0, w, h); g.fillStyle = "#fff"; for (var i = 0; i < 128; i += 16) g.fillRect(i, 0, 6, h); for (i = 0; i < 128; i += 64) g.fillRect(0, i, w, 7); }); };
  /* жер: асфальт-бетон, жарықтар, дымқыл дақтар (roughness) */
  P.ground = function (rep, col) {
    var n = P.low ? 512 : 1024;
    var map = H.cvTex("pro_gnd" + n, n, n, function (g, w, h, R) {
      var I = g.getImageData(0, 0, w, h), d = I.data; for (var y = 0; y < h; y++) for (var x = 0; x < w; x++) { var a = fbm(x / w, y / h, 4, 5, 21), b = fbm(x / w, y / h, 3, 3, 40), v = 104 + 110 * (a - .5) - 60 * Math.max(0, b - .52), i = (y * w + x) * 4; d[i] = v + 6; d[i + 1] = v; d[i + 2] = v - 7; d[i + 3] = 255; } g.putImageData(I, 0, 0);
      g.strokeStyle = "rgba(18,15,13,.5)"; for (var c = 0; c < 9; c++) { var px = R() * w, py = R() * h, an = R() * 6.28; g.lineWidth = .8 + R() * 1.3; g.beginPath(); g.moveTo(px, py); for (var s = 0; s < 22; s++) { an += (R() - .5) * .9; px += Math.cos(an) * w * .014; py += Math.sin(an) * w * .014; g.lineTo(px, py); } g.stroke(); }
      H.speck(g, w, h, R, .2, 14000);
    });
    var rgh = H.cvTex("pro_gndr", 256, 256, function (g, w, h) { var I = g.getImageData(0, 0, w, h), d = I.data; for (var y = 0; y < h; y++) for (var x = 0; x < w; x++) { var b = fbm(x / w, y / h, 3, 3, 40), v = 245 - 62 * Math.max(0, Math.min(1, (b - .6) / .16)), i = (y * w + x) * 4; d[i] = d[i + 1] = d[i + 2] = v; d[i + 3] = 255; } g.putImageData(I, 0, 0); });
    var o = { color: col || 0xffffff, map: H.rep2(map, rep, rep), roughnessMap: H.rep2(rgh, rep, rep), roughness: 1, metalness: 0 };
    if (!P.low) { o.normalMap = H.rep2(P.roughN(), rep * 3, rep * 3); o.normalScale = new T.Vector2(.55, .55); }
    return H.M(o);
  };
  /* ---------- қайталанатын бөлшектер ---------- */
  P.bucket = function (geo, mat) {
    var L = [], q = new T.Quaternion(), up = new T.Vector3(0, 1, 0), m = new T.Matrix4();
    var B = {
      at: function (p, dir, s) { q.setFromUnitVectors(up, dir ? dir.clone().normalize() : up); L.push(m.compose(p, q, s || new T.Vector3(1, 1, 1)).clone()); return B; },
      beam: function (a, b, w, d) { var v = new T.Vector3(b[0] - a[0], b[1] - a[1], b[2] - a[2]), n = v.length(); return B.at(new T.Vector3((a[0] + b[0]) / 2, (a[1] + b[1]) / 2, (a[2] + b[2]) / 2), v, new T.Vector3(w, n, d || w)); },
      put: function (mx) { L.push(mx.clone()); return B; },
      done: function (parent, sh) { var o = new T.InstancedMesh(geo, mat, Math.max(1, L.length)); L.forEach(function (x, i) { o.setMatrixAt(i, x); }); o.count = L.length; o.castShadow = sh !== false; o.receiveShadow = true; parent.add(o); return o; }
    }; return B;
  };
  /* ---------- көлемді түтін ---------- */
  var PUFF = null;
  function puff() {
    if (PUFF) return PUFF; var n = 128, W = n * 2, d = new Uint8Array(W * W * 4), A = new Float32Array(W * W), x, y, i;
    for (y = 0; y < W; y++) for (x = 0; x < W; x++) {
      var cx = x / n | 0, cy = y / n | 0, u = (x % n) / n, v = (y % n) / n, dx = u * 2 - 1, dy = v * 2 - 1, r = Math.sqrt(dx * dx + dy * dy), s = 50 + cx * 7 + cy * 19;
      var f = fbm(u, v, 4, 5, s), e = 1 - r * 1.02 + (f - .5) * 1.15; e = Math.max(0, Math.min(1, e * 1.7)); if (r > .97) e = 0; A[y * W + x] = e * e * (3 - 2 * e) * (.55 + .75 * f) * Math.min(1, (1 - r) * 5);
    }
    for (y = 0; y < W; y++) for (x = 0; x < W; x++) {
      i = y * W + x; var c = A[i], gx = (A[y * W + Math.min(W - 1, x + 2)] - A[y * W + Math.max(0, x - 2)]) * 3.2, gy = (A[Math.min(W - 1, y + 2) * W + x] - A[Math.max(0, y - 2) * W + x]) * 3.2;
      var ux = (x % n) / n * 2 - 1, uy = (y % n) / n * 2 - 1, nx = ux * .55 - gx, ny = uy * .55 - gy, l = Math.sqrt(nx * nx + ny * ny + .6);
      d[i * 4] = 127.5 + 127.5 * nx / l; d[i * 4 + 1] = 127.5 + 127.5 * ny / l; d[i * 4 + 2] = 255; d[i * 4 + 3] = Math.max(0, Math.min(255, c * 255));
    }
    PUFF = new T.DataTexture(d, W, W, T.RGBAFormat); PUFF.magFilter = T.LinearFilter; PUFF.minFilter = T.LinearFilter; PUFF.needsUpdate = true; return PUFF;
  }
  function quads(n) { var g = new T.InstancedBufferGeometry(); g.setAttribute("position", new T.BufferAttribute(new Float32Array([-1, -1, 0, 1, -1, 0, 1, 1, 0, -1, 1, 0]), 3)); g.setIndex([0, 1, 2, 0, 2, 3]); var s = new Float32Array(n * 4); for (var i = 0; i < n; i++) { s[i * 4] = i / n; for (var j = 1; j < 4; j++) s[i * 4 + j] = H.rnd(i * 4.7 + j * 13.1); } g.setAttribute("sd", new T.InstancedBufferAttribute(s, 4)); g.instanceCount = n; return g; }
  P.smoke = function (o) {
    var n = Math.round((o.n || 60) * (P.low ? .55 : 1)), S = (P.low ? 1.18 : 1);
    var U = { t: { value: 0 }, tx: { value: puff() }, org: { value: new T.Vector3().fromArray(o.p) }, wind: { value: new T.Vector3().fromArray(o.wind || [2, 0, 0]) }, hg: { value: o.h || 6 }, s0: { value: (o.s0 || .5) * S }, s1: { value: (o.s1 || 2) * S }, sp: { value: o.speed || .1 }, spr: { value: o.spread == null ? .8 : o.spread }, op: { value: o.op || .5 }, ld: { value: (o.sun || new T.Vector3(-1, 1, 1)).clone().normalize() }, cl: { value: lin(o.lit || 0xf4d9bd) }, cs: { value: lin(o.dark || 0x4a4652) }, gl: { value: lin(o.glow || 0) }, gk: { value: o.glow ? 1 : 0 } };
    var m = new T.ShaderMaterial({ uniforms: U, transparent: true, depthWrite: false, vertexShader:
      "attribute vec4 sd;uniform float t,hg,s0,s1,sp,spr;uniform vec3 org,wind;varying vec2 vu;varying float vk,va;varying vec2 cell;varying vec3 vl;uniform vec3 ld;void main(){float k=fract(sd.x+t*sp);vk=k;vec3 p=org+vec3(0.,hg*(1.-pow(1.-k,1.6)),0.)+wind*k*k;float w=t*.35+sd.y*6.28;p+=spr*k*vec3(sd.y-.5+.35*sin(w+k*5.),(sd.z-.5)*.7,sd.w-.5+.35*cos(w*.8+k*4.));float s=mix(s0,s1,sqrt(k))*(.75+.5*sd.z);va=sd.w*6.28+k*(sd.y-.5)*3.;float c=cos(va),q=sin(va);vec2 e=mat2(c,q,-q,c)*position.xy;vec4 mv=viewMatrix*vec4(p,1.);mv.xy+=e*s;gl_Position=projectionMatrix*mv;vu=position.xy*.5+.5;cell=vec2(step(.5,sd.y),step(.5,sd.z));vl=(viewMatrix*vec4(ld,0.)).xyz;}",
      fragmentShader:
      "uniform sampler2D tx;uniform vec3 cl,cs,gl;uniform float op,gk;varying vec2 vu,cell;varying float vk,va;varying vec3 vl;void main(){vec4 q=texture2D(tx,(clamp(vu,.01,.99)+cell)*.5);if(q.a<.01)discard;vec2 n=q.xy*2.-1.;float c=cos(va),s=sin(va);n=mat2(c,s,-s,c)*n;vec3 N=vec3(n,sqrt(max(0.,1.-dot(n,n))));float d=clamp(dot(N,vl)*.5+.5,0.,1.);vec3 col=mix(cs,cl,d*d*1.1);col+=gl*gk*pow(1.-vk,3.)*(1.-N.y*.5);float a=q.a*op*smoothstep(0.,.08,vk)*pow(1.-vk,1.3);gl_FragColor=vec4(col,a);\n#include <tonemapping_fragment>\n#include <colorspace_fragment>\n}" });
    var o3 = new T.Mesh(quads(n), m); o3.frustumCulled = false; o3.userData.keep = 1; o3.renderOrder = 5; o3.raycast = function () {};
    return { obj: o3, update: function (dt) { U.t.value += dt; } };
  };
  /* ---------- ұшқын: жылдамдық бағытымен созылады ---------- */
  P.sparks = function (o) {
    var U = { t: { value: 0 }, org: { value: new T.Vector3().fromArray(o.p) }, v: { value: new T.Vector3().fromArray(o.v || [1, 2.4, 0]) }, spr: { value: o.spread || 2 }, life: { value: o.life || 1.1 }, w: { value: o.w || .012 } };
    var m = new T.ShaderMaterial({ uniforms: U, transparent: true, depthWrite: false, blending: T.AdditiveBlending, vertexShader:
      "attribute vec4 sd;uniform float t,spr,life,w;uniform vec3 org,v;varying float k;varying vec2 vu;void main(){float L=life*(.45+.75*sd.w);float T=mod(t+sd.x*37.+sd.y*5.,L);k=T/L;float a=sd.y*6.28;vec3 vel=v*(.5+.8*sd.z)+spr*vec3(cos(a)*sd.w,(sd.z-.35)*.7,sin(a)*sd.w);vec3 p=org+vel*T+vec3(0.,-2.6*T*T,0.);vec3 dv=vel+vec3(0.,-5.2*T,0.);vec4 mv=viewMatrix*vec4(p,1.);vec2 d=(viewMatrix*vec4(dv,0.)).xy;float l=max(length(d),.001);d/=l;mv.xy+=d*position.x*(w*2.+l*.028)+vec2(-d.y,d.x)*position.y*w*(1.2-k);gl_Position=projectionMatrix*mv;vu=position.xy;}",
      fragmentShader: "varying float k;varying vec2 vu;void main(){float a=(1.-abs(vu.y))*(1.-vu.x*vu.x)*(1.-k*k);vec3 c=mix(vec3(1.,.86,.5),vec3(1.,.22,.03),k)*2.2;gl_FragColor=vec4(c,a);\n#include <colorspace_fragment>\n}" });
    var o3 = new T.Mesh(quads(Math.round((o.n || 90) * (P.low ? .6 : 1))), m); o3.frustumCulled = false; o3.userData.keep = 1; o3.renderOrder = 6; o3.raycast = function () {};
    return { obj: o3, update: function (dt) { U.t.value += dt; } };
  };
  /* ---------- балқыма: қабыршақтанып ағады. dir — жергілікті ось бойымен жылдамдық ---------- */
  P.melt = function (o) {
    var U = { t: { value: 0 }, dir: { value: new T.Vector3().fromArray(o.dir || [1, 0, 0]) }, sc: { value: o.scale || 3 }, crust: { value: o.crust == null ? .5 : o.crust }, pw: { value: o.power || 1.6 } };
    var m = new T.ShaderMaterial({ uniforms: U, vertexShader: "varying vec3 p;void main(){p=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}", fragmentShader:
      "uniform float t,sc,crust,pw;uniform vec3 dir;varying vec3 p;float h(vec3 q){return fract(sin(dot(q,vec3(127.1,311.7,74.7)))*43758.5453);}float n(vec3 q){vec3 i=floor(q),f=fract(q);f=f*f*(3.-2.*f);return mix(mix(mix(h(i),h(i+vec3(1,0,0)),f.x),mix(h(i+vec3(0,1,0)),h(i+vec3(1,1,0)),f.x),f.y),mix(mix(h(i+vec3(0,0,1)),h(i+vec3(1,0,1)),f.x),mix(h(i+vec3(0,1,1)),h(i+vec3(1,1,1)),f.x),f.y),f.z);}void main(){vec3 q=(p-dir*t)*sc;float a=n(q)*.6+n(q*2.3+4.)*.3+n(q*5.1)*.1;float k=smoothstep(crust-.22,crust+.2,a);vec3 c=mix(vec3(.16,.02,.005),vec3(1.,.2,.02),smoothstep(0.,.45,k));c=mix(c,vec3(1.,.62,.16),smoothstep(.4,1.,k));gl_FragColor=vec4(c*pw,1.);\n#include <tonemapping_fragment>\n#include <colorspace_fragment>\n}" });
    m.__lin = 1; m.userData.tick = function (dt) { U.t.value += dt; }; return m;
  };
  /* жарқыл дағы (bloom орнына) */
  P.glow = function (ctx, p, size, col, op) { var s = new T.Sprite(new T.SpriteMaterial({ map: ctx.glow, color: lin(col), transparent: true, opacity: op == null ? .6 : op, depthWrite: false, blending: T.AdditiveBlending, fog: false })); s.material.__lin = 1; s.position.fromArray(p); s.scale.setScalar(size); s.userData.keep = 1; s.renderOrder = 6; s.raycast = function () {}; return s; };
  /* ---------- кешкі аспан ---------- */
  P.sky = function (o) {
    o = o || {}; var W = P.low ? 1024 : 2048, Hh = W / 4, st = o.stops || [[0, "#0b1020"], [.4, "#1e2942"], [.66, "#4a4358"], [.84, "#8f5f55"], [.95, "#c98652"], [1, "#d99a62"]];
    var tx = H.cvTex("pro_sky" + (o.name || "") + W, W, Hh, function (g, w, h) {
      var q = g.createLinearGradient(0, 0, 0, h); st.forEach(function (s) { q.addColorStop(s[0], s[1]); }); g.fillStyle = q; g.fillRect(0, 0, w, h);
      var sx = w * (o.sunU == null ? .5 : o.sunU), r = g.createRadialGradient(sx, h * .93, 4, sx, h * .93, h * .95); r.addColorStop(0, "rgba(255,214,150,.9)"); r.addColorStop(.12, "rgba(255,170,95,.5)"); r.addColorStop(1, "rgba(255,170,90,0)"); g.fillStyle = r; g.fillRect(0, 0, w, h);
      var cw = 512, ch = 128, c = document.createElement("canvas"); c.width = cw; c.height = ch; var x = c.getContext("2d"), I = x.createImageData(cw, ch), d = I.data;
      for (var b = 0; b < ch; b++) for (var a = 0; a < cw; a++) { var v = b / ch, f = fbm(a / cw, v * v * 2.2 + .1, 6, 5, 77), e = fbm((a + 5) / cw, v * v * 2.2 + .13, 6, 5, 77), k = Math.max(0, Math.min(1, (f - .47) * 4)) * Math.min(1, v * 3) * Math.min(1, (1 - v) * 5), l = Math.max(0, Math.min(1, .5 + (f - e) * 7)), i = (b * cw + a) * 4; d[i] = 44 + 180 * l * (.2 + .8 * v); d[i + 1] = 44 + 100 * l * (.2 + .8 * v); d[i + 2] = 66 + 34 * l; d[i + 3] = 190 * k; }
      x.putImageData(I, 0, 0); g.drawImage(c, 0, 0, w, h);
    });
    var m = new T.Mesh(new T.SphereGeometry(o.r || 190, 48, 16, 0, Math.PI * 2, 0, Math.PI * .5), new T.MeshBasicMaterial({ map: tx, side: T.BackSide, fog: false, depthWrite: false })); m.userData.keep = 1; m.renderOrder = -10; m.raycast = function () {}; m.position.y = -4; return m;
  };
  /* сайттың «Ескі кітап», «Түнгі» т.б. стильдері өз фонын қолданады */
  P.skyOK = function () { return ["jr", "ins", "dl", "lab"].indexOf(document.documentElement.getAttribute("data-sty") || "") < 0; };
  /* ---------- телефон: қозғалмайтын көлеңке және бейімделетін айқындық ---------- */
  P.tune = function (ctx) {
    var R = ctx.R, n = 0, sum = 0, last = 0, pr0 = R.getPixelRatio(), q = 1;
    if (P.low) { R.shadowMap.enabled = true; R.shadowMap.type = T.PCFShadowMap; }
    R.shadowMap.autoUpdate = false; R.shadowMap.needsUpdate = true; var fr = 0;
    return { dirty: function () { R.shadowMap.needsUpdate = true; }, tick: function () {
      if (!P.low && ++fr % 3 === 0) R.shadowMap.needsUpdate = true;
      var now = performance.now(), d = now - last; last = now; if (d > 400) { n = sum = 0; return; } sum += d;
      if (++n >= 45) { var a = sum / n; n = sum = 0; if (a > 36 && q > .55) { q -= .15; R.setPixelRatio(pr0 * q); } }
    } };
  };
  P.lin = lin;
  window.X3PRO = P;
})();
