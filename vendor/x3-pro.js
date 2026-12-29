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
      var sx = w * (o.sunU == null ? .5 : o.sunU), r = g.createRadialGradient(sx, h * .93, 4, sx, h * .93, h * .95); r.addColorStop(0, "rgba(255,214,150,.9)"); r.addColorStop(.12, "rgba(255,170,95,.5)"); r.addColorStop(1, "rgba(255,170,90,0)"); g.fillStyle = r; g.globalAlpha = o.sunK || 1; g.fillRect(0, 0, w, h); g.globalAlpha = 1; var tn = o.tint || [[44, 44, 66], [180, 100, 34]];
      var cw = 512, ch = 128, c = document.createElement("canvas"); c.width = cw; c.height = ch; var x = c.getContext("2d"), I = x.createImageData(cw, ch), d = I.data;
      for (var b = 0; b < ch; b++) for (var a = 0; a < cw; a++) { var v = b / ch, f = fbm(a / cw, v * v * 2.2 + .1, 6, 5, 77), e = fbm((a + 5) / cw, v * v * 2.2 + .13, 6, 5, 77), k = Math.max(0, Math.min(1, (f - .47) * 4)) * Math.min(1, v * 3) * Math.min(1, (1 - v) * 5), l = Math.max(0, Math.min(1, .5 + (f - e) * 7)), i = (b * cw + a) * 4; var lv = l * (.2 + .8 * v); d[i] = tn[0][0] + tn[1][0] * lv; d[i + 1] = tn[0][1] + tn[1][1] * lv; d[i + 2] = tn[0][2] + tn[1][2] * l; d[i + 3] = 190 * k; }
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
    return { on: true, dirty: function () { R.shadowMap.needsUpdate = this.on; }, tick: function () {
      if (this.on && !P.low && ++fr % 3 === 0) R.shadowMap.needsUpdate = true;
      var now = performance.now(), d = now - last; last = now; if (d > 400) { n = sum = 0; return; } sum += d;
      if (++n >= 45) { var a = sum / n; n = sum = 0; if (a > 36 && q > .55) { q -= .15; R.setPixelRatio(pr0 * q); } }
    } };
  };
  /* ================= V292: барлық «Процесс» сахнасына ортақ орта ================= */
  var MOOD = {
    dusk: { ex: .92, sun: [-15, 12, 15], sc: 0xffbd8a, si: 2.6, hs: 0x8fa6d0, hg: 0x33261f, hi: .5, rc: 0x86a6ff, ri: 1.2, fog: [0x59424a, 50, 150], env: [0x5a6a88, 0x2a211c, 0xffc890, 0xd8986a], ei: .55, far: 0x1d1a20, gnd: 0x66625f, lit: 0xf6d2ae, dark: 0x4d4654, stops: null, lamp: .55, ct: null },
    dawn: { ex: .95, sun: [-16, 11, 13], sc: 0xffd2b4, si: 3.3, hs: 0xa9bce0, hg: 0x3a3436, hi: .75, rc: 0x9fb8ff, ri: 1.0, fog: [0x8d8597, 50, 165], env: [0x7f92b8, 0x35302f, 0xffdcc0, 0xe0b0a0], ei: .7, far: 0x3b3a4c, gnd: 0x74727a, lit: 0xffe6d6, dark: 0x77778c, stops: [[0, "#20304f"], [.38, "#4c6590"], [.66, "#9a93b0"], [.85, "#d9a9a0"], [1, "#f0c8a4"]], lamp: .4, ct: [[92, 100, 130], [170, 130, 100]] },
    day: { ex: .84, sun: [-15, 14, 13], sc: 0xffeccd, si: 3.9, hs: 0xa9c8ee, hg: 0x5a5040, hi: .6, rc: 0xcfe0ff, ri: .7, fog: [0x9dbdd4, 70, 250], env: [0x9dbbd8, 0x5a5348, 0xffffff, 0xd8e2ea], ei: .5, far: 0x66788a, gnd: 0x8d8a84, lit: 0xffffff, dark: 0xa3aebb, stops: [[0, "#1f5a9c"], [.5, "#3f86c4"], [.78, "#76aedb"], [.94, "#aed0e6"], [1, "#d6e4ea"]], lamp: 0, ct: [[205, 214, 224], [50, 40, 30]], sunK: .35 },
    night: { ex: 1.02, sun: [-12, 17, 14], sc: 0xb8caff, si: 2.5, hs: 0x5f7cb0, hg: 0x2a2a34, hi: .7, rc: 0xffb070, ri: 1.1, fog: [0x26344f, 48, 150], env: [0x3d5480, 0x1c1c26, 0xcfdcff, 0xffb878], ei: .8, far: 0x10182a, gnd: 0x5a5f6c, lit: 0xb9c6de, dark: 0x3a4664, stops: [[0, "#070d1e"], [.42, "#13223f"], [.72, "#2a4166"], [.9, "#566a86"], [1, "#9a8378"]], lamp: .9, ct: [[40, 54, 84], [60, 60, 70]], sunK: .25 }
  };
  /* шөп: ашық-қою дақтар мен ұсақ сабақтар */
  P.grass = function (rep, col) {
    var t = H.cvTex("pro_grass", 512, 512, function (g, w, h, R) { var I = g.getImageData(0, 0, w, h), d = I.data; for (var y = 0; y < h; y++) for (var x = 0; x < w; x++) { var a = fbm(x / w, y / h, 4, 5, 61) - .5, i = (y * w + x) * 4; d[i] = 104 + 90 * a; d[i + 1] = 126 + 80 * a; d[i + 2] = 70 + 50 * a; d[i + 3] = 255; } g.putImageData(I, 0, 0); for (var k = 0; k < 9000; k++) { var px = R() * w, py = R() * h, c = R(); g.strokeStyle = c < .5 ? "rgba(58,82,38,.35)" : "rgba(168,178,104,.28)"; g.beginPath(); g.moveTo(px, py); g.lineTo(px + (R() - .5) * 4, py - 3 - R() * 5); g.stroke(); } });
    return H.M({ color: col, map: H.rep2(t, rep, rep), normalMap: P.low ? null : H.rep2(P.roughN(), rep * 2, rep * 2), roughness: 1, metalness: 0 });
  };
  /* су беті: екі бағытта жылжитын толқын */
  P.waveN = function () { return P.nrm("wave", 256, 256, function (g, w, h) { noise(g, w, h, 6, 210, 128, 31); }, 2.6); };
  P.water = function (col, op, rx, ry, sp) {
    var n = H.rep2(P.waveN(), rx || 2, ry || 2), m = H.M({ color: col, transparent: op < 1, opacity: op, roughness: .12, metalness: .15, normalMap: n, normalScale: new T.Vector2(.5, .5) });
    m.userData.tick = function (dt) { n.offset.x += dt * .02 * (sp || 1); n.offset.y += dt * .05 * (sp || 1); }; return m;
  };
  P.stage = function (ctx, o) {
    var S = ctx.scene, m = MOOD[o.mood || "dusk"], st = { mood: m, tune: P.tune(ctx) }, sunV = new T.Vector3().fromArray(m.sun);
    ctx.R.toneMappingExposure = m.ex; st.sunV = sunV;
    S.environment = H.envMap(ctx.R, m.env[0], m.env[1], [[-16, 6, 14, 16, 9, m.env[2]], [14, 9, 6, 10, 10, 0x9fb4d8], [0, 7, -18, 34, 7, m.env[3]], [0, 20, 0, 18, 18, m.env[0]]]);
    S.environmentIntensity = m.ei; S.fog = new T.Fog(m.fog[0], m.fog[1], m.fog[2]);
    S.add(new T.HemisphereLight(m.hs, m.hg, m.hi));
    var sun = new T.DirectionalLight(m.sc, m.si); sun.position.copy(sunV).multiplyScalar(1.3); sun.castShadow = true; sun.shadow.mapSize.setScalar(P.low ? 1024 : 2048);
    var B = o.shadow || [-20, 20, 20, -12], c = sun.shadow.camera; c.left = B[0] - 1; c.right = B[1] + 1; c.top = B[2] + 1; c.bottom = B[3]; c.far = 85; sun.shadow.bias = -.0004; sun.shadow.normalBias = .03; S.add(sun);
    var rim = new T.DirectionalLight(m.rc, m.ri); rim.position.set(12, 9, -14); S.add(rim);
    var fl = H.floor(ctx, 0x857f78, 0, true); fl.geometry.dispose(); fl.geometry = new T.CircleGeometry(170, 72); fl.material = o.far === "trees" ? P.grass(26, 0xb9bfa4) : P.ground(o.gndRep || 15, o.gnd || m.gnd); st.floor = fl;
    var sky = st.sky = P.sky({ name: o.mood || "dusk", stops: m.stops, sunU: .36, tint: m.ct, sunK: m.sunK }); S.add(sky);
    /* алыс көрініс */
    var far = st.far = new T.Group(); S.add(far); var fm = H.M({ color: m.far, roughness: 1 }), i, a, r, h, w, R = H.rnd, V = T.Vector3;
    if (o.far === "steppe" || o.far === "trees") {
      var HL = P.bucket(new T.SphereGeometry(1, 20, 10), H.M({ color: o.far === "trees" ? 0x55704a : 0x9a8450, roughness: 1 }));
      for (i = 0; i < 26; i++) { a = i / 26 * 6.2832 + R(i) * .2; r = 134 + R(i + 8) * 20; HL.at(new V(r * Math.sin(a), -2, r * Math.cos(a)), null, new V(30 + R(i + 2) * 22, 3 + R(i + 5) * 5, 20)); } HL.done(far, false);
      if (o.far === "trees") {
        var tk = P.bucket(new T.CylinderGeometry(.12, .2, 1, 6), H.M({ color: 0x5a4636, roughness: 1 })), lf = P.bucket(new T.IcosahedronGeometry(1, 1), H.M({ color: 0x4f7040, roughness: 1 }));
        for (i = 0; i < (P.low ? 60 : 130); i++) { a = R(i * 2.1) * 6.2832; r = 31 + R(i * 3.7) * 44; h = 2 + R(i + 4) * 2.2; var x = r * Math.sin(a), z = r * Math.cos(a); if (o.keepOut && o.keepOut(x, z)) continue; tk.at(new V(x, h / 2, z), null, new V(1, h, 1)); lf.at(new V(x, h + .9, z), null, new V(1.3 + R(i), 1.9 + R(i + 9), 1.3 + R(i + 1))); lf.at(new V(x + .7, h + .2, z + .4), null, new V(1, 1.2, 1)); }
        tk.done(far, false); lf.done(far, false);
      }
    } else {
      var A = P.bucket(new T.BoxGeometry(1, 1, 1), fm), C = P.bucket(new T.CylinderGeometry(.75, 1, 1, 14), fm), W = P.bucket(new T.BoxGeometry(1, 1, 1), new T.MeshBasicMaterial({ color: 0xffb866 })), D = P.bucket(new T.SphereGeometry(1, 16, 10), fm);
      for (i = 0; i < 46; i++) {
        a = i / 46 * 6.2832 + R(i) * .1; r = 84 + R(i + 40) * 34; w = 7 + R(i + 3) * 12; h = 3 + R(i + 9) * 7; var fx = r * Math.sin(a), fz = r * Math.cos(a);
        A.at(new V(fx, h / 2, fz), null, new V(w, h, 7 + R(i + 5) * 7)); if (i % 2) A.at(new V(fx + w * .2, h + .9, fz), null, new V(w * .35, 1.8, 4));
        if (i % 3 === 0) C.at(new V(fx * 1.06, 8 + R(i) * 5, fz * 1.06), null, new V(.8, 16 + R(i) * 10, .8)); if (i % 5 === 1) { C.at(new V(fx * .93, 2.2, fz * .93), null, new V(3.4, 4.4, 3.4)); D.at(new V(fx * .93 + 8, 2.4, fz * .93), null, new V(2.6, 2.6, 2.6)); }
        if (m.lamp) for (var q = 0; q < 5; q++) if (R(i * 5 + q) > .45) { var wr = r - 8.5; W.at(new V(wr * Math.sin(a + (q - 2) * .02), h * (.35 + .3 * R(q + i)), wr * Math.cos(a + (q - 2) * .02)), null, new V(.42, .28, .42)); }
      }
      [A, C, D].forEach(function (b) { b.done(far, false); }); if (m.lamp) W.done(far, false).userData.keep = 1;
    }
    /* бетон алаң және шам бағандары */
    st.lamps = [];
    if (o.pad) {
      var p = o.pad, pd = new T.Mesh(new T.PlaneGeometry(p[0], p[1]), H.M({ color: o.padC || (m.lamp ? 0xb6b1aa : 0xe2ddd4), map: H.rep2(H.texConcrete(), p[0] / 4, p[1] / 4), normalMap: H.rep2(P.roughN(), p[0] / 2, p[1] / 2), normalScale: new T.Vector2(.4, .4), roughness: .92 })); pd.rotation.x = -Math.PI / 2; pd.position.set(p[2] || 0, .012, p[3] || 0); pd.receiveShadow = true; pd.userData.floor = 1; far.add(pd);
      var ln = P.bucket(new T.BoxGeometry(1, 1, 1), H.M({ color: 0xc9a02c, roughness: .8 })), X0 = (p[2] || 0) - p[0] / 2 + .35, X1 = X0 + p[0] - .7, Z0 = (p[3] || 0) - p[1] / 2 + .35, Z1 = Z0 + p[1] - .7;
      [[X0, Z0, X1, Z0], [X0, Z1, X1, Z1], [X0, Z0, X0, Z1], [X1, Z0, X1, Z1]].forEach(function (e) { ln.beam([e[0], .016, e[1]], [e[2], .016, e[3]], .09, .012); }); ln.done(far, false);
      if (m.lamp) {
        var pole = P.bucket(new T.CylinderGeometry(.045, .075, 1, 8), H.M({ color: 0x4a5058, metalness: .6, roughness: .5 })), bulb = new T.MeshBasicMaterial({ color: 0xffe9c0 });
        [[X0, Z0], [(X0 + X1) / 2, Z0], [X1, Z0], [X0, Z1], [X1, Z1]].forEach(function (e) {
          pole.at(new V(e[0], 2.6, e[1]), null, new V(1, 5.2, 1)); var l = new T.Mesh(new T.SphereGeometry(.12, 10, 8), bulb); l.position.set(e[0], 5.25, e[1]); l.userData.keep = 1; far.add(l);
          var g = P.glow(ctx, [e[0], 5.25, e[1]], 2.2, 0xffc070, m.lamp); far.add(g);
          var pool = new T.Mesh(new T.PlaneGeometry(9, 9), new T.MeshBasicMaterial({ map: ctx.glow, color: lin(0xffa850), transparent: true, opacity: .5 * m.lamp, depthWrite: false, blending: T.AdditiveBlending, fog: false })); pool.material.__lin = 1; pool.rotation.x = -Math.PI / 2; pool.position.set(e[0], .03, e[1]); pool.userData.keep = 1; pool.raycast = function () {}; pool.renderOrder = 1; far.add(pool);
        }); pole.done(far);
      }
    }
    st.mode = function (md) { var on = md === "ext" || md === "real"; sky.visible = on && P.skyOK(); far.visible = on; if (st.det) { st.det.visible = on; st.detX.visible = md === "ext"; } st.tune.on = on; st.tune.dirty(); };
    st.smoke = function (x, y, z, q) {
      q = q || {}; var hh = q.h || 4, sz = q.size || 1; var L = P.smoke({ p: [x, y, z], n: Math.round((q.n || 20) * 2.6), h: hh * 1.05, wind: [hh * (q.drift == null ? 1.15 : q.drift * 1.6), hh * .1, -hh * .45 * (q.drift == null ? 1 : q.drift)], s0: sz * .42, s1: sz * (hh > 3 ? 2.5 : 1.7), speed: hh > 3 ? .085 : .16, spread: q.spread == null ? 1.6 : q.spread * 1.4, op: Math.min(.62, (q.op || .4) * 1.25), sun: sunV, lit: m.lit, dark: m.dark, glow: q.glow });
      return L;
    };
    return st;
  };
  /* бояу қабаты: әр табақта әлсіз кір, сызат; мөлдір емес түсті бұзбайды */
  P.paintMap = function () { return H.cvTex("pro_paint", 256, 256, function (g, w, h, R) {
    g.fillStyle = "#e6e5e3"; g.fillRect(0, 0, w, h); var i, x, y, r, q;
    for (i = 0; i < 26; i++) { x = R() * w; y = R() * h; r = 14 + 40 * R(); q = g.createRadialGradient(x, y, 1, x, y, r); q.addColorStop(0, "rgba(70,64,58,.13)"); q.addColorStop(1, "rgba(0,0,0,0)"); g.fillStyle = q; g.fillRect(x - r, y - r, 2 * r, 2 * r); }
    for (i = 0; i < 34; i++) { x = R() * w; y = R() * h * .6; r = 20 + 90 * R(); q = g.createLinearGradient(0, y, 0, y + r); q.addColorStop(0, "rgba(92,62,44," + (.05 + .13 * R()).toFixed(2) + ")"); q.addColorStop(1, "rgba(92,62,44,0)"); g.fillStyle = q; g.fillRect(x, y, 1 + 2 * R(), r); }
    H.speck(g, w, h, R, .07, 2500);
  }); };
  P.paintN = function () { return P.nrm("paint", 256, 256, function (g, w, h) { noise(g, w, h, 5, 34, 128, 5); }, 2.4); };
  /* салынып біткен сахнаны жетілдіру: материалға бедер, арқалыққа профиль, ыдысқа тігіс, болт, саты, таяныш */
  P.dress = function (ctx, st, o) {
    o = o || {}; var S = ctx.scene, done = new Set(), src = {}, V = T.Vector3;
    try { src.steel = H.texSteel().source; src.brick = H.texBrick().source; src.conc = H.texConcrete().source; } catch (e) {}
    function mat(m) {
      if (!m || !m.isMeshStandardMaterial || done.has(m) || m.transparent) return; done.add(m); if (m.normalMap) return;
      var s = m.map && m.map.source, r = m.map && m.map.repeat;
      if (s && s === src.steel) { m.map = H.rep2(P.plateMap(), Math.max(1, r.x * .8), Math.max(1, r.y * .8)); m.normalMap = H.rep2(P.plateN(), m.map.repeat.x, m.map.repeat.y); m.metalness = Math.min(m.metalness, .5); m.roughness = Math.max(m.roughness, .52); if (m.color.r + m.color.g + m.color.b < 1.35) m.color.multiplyScalar(1.12); }
      else if (s && s === src.brick) { m.normalMap = H.rep2(P.brickN(), r.x, r.y); }
      else if (s && s === src.conc) { m.normalMap = H.rep2(P.roughN(), r.x * 2, r.y * 2); m.normalScale = new T.Vector2(.45, .45); }
      else if (!m.map && m.metalness > .12 && !(m.emissiveIntensity > .5 && m.emissive && m.emissive.r + m.emissive.g + m.emissive.b > .2)) { m.map = P.paintMap(); m.normalMap = P.paintN(); m.normalScale = new T.Vector2(.35, .35); }
    }
    S.updateMatrixWorld(true);
    var stl = H.M({ color: 0x8c929a, metalness: .75, roughness: .4 }), yl = H.M({ color: 0xe0a828, metalness: .3, roughness: .5 }), U = new V(0, 1, 0);
    function set() { return { BOLT: P.bucket(new T.CylinderGeometry(1, 1, 1, 6), stl), RING: P.bucket(new T.CylinderGeometry(1, 1, 1, 40, 1, true), stl), FLG: P.bucket(new T.CylinderGeometry(1, 1, 1, 24), stl), RAIL: P.bucket(new T.BoxGeometry(1, 1, 1), yl) }; }
    var G = [set(), set()], skip = o.skip || function () { return false; }, xo = o.extOnly || function () { return false; }, list = [];
    S.traverse(function (x) { if (!x.isMesh) return; if (Array.isArray(x.material)) x.material.forEach(mat); else mat(x.material); if (x.isInstancedMesh || x.userData.keep || x.userData.floor || x.userData.thin || !x.material || x.material.transparent || !x.material.isMeshStandardMaterial) return; if (!P.low) x.castShadow = x.receiveShadow = true; else { x.receiveShadow = true; } list.push(x); });
    function inFar(x) { for (; x; x = x.parent) if (x === st.far) return true; return false; }
    function ring(B, c, dir, R0, n, d, L) { var u = Math.abs(dir.y) > .9 ? new V(1, 0, 0) : U, a = u.clone().cross(dir).normalize(), b = dir.clone().cross(a); for (var i = 0; i < n; i++) { var q = i / n * 6.2832; B.BOLT.at(c.clone().addScaledVector(a, Math.cos(q) * R0).addScaledVector(b, Math.sin(q) * R0), dir, new V(d, L, d)); } }
    function iGeo(w, h, L, ax) { var t = .2, a = w / 2, b = h / 2, tx = w * t / 2, ty = h * t, s = new T.Shape(); [[-a, -b], [a, -b], [a, -b + ty], [tx, -b + ty], [tx, b - ty], [a, b - ty], [a, b], [-a, b], [-a, b - ty], [-tx, b - ty], [-tx, -b + ty], [-a, -b + ty]].forEach(function (p, i) { s[i ? "lineTo" : "moveTo"](p[0], p[1]); }); var g = new T.ExtrudeGeometry(s, { depth: L, bevelEnabled: false }); g.translate(0, 0, -L / 2); if (ax === 0) g.rotateY(Math.PI / 2); if (ax === 1) g.rotateX(Math.PI / 2); return g; }
    list.forEach(function (x) {
      var g = x.geometry, p = g.parameters || {}, m = x.material; if (inFar(x)) return; var mv = skip(x);
      if (g.type === "BoxGeometry" && m.metalness > .15) {
        var d = [p.width, p.height, p.depth], ax = d.indexOf(Math.max.apply(0, d)), r = d.filter(function (_, i) { return i !== ax; }), lo = Math.min(r[0], r[1]), hi = Math.max(r[0], r[1]);
        if (lo >= .1 && hi <= .42 && hi / lo < 1.9 && d[ax] >= 2) {
          x.geometry = ax === 0 ? iGeo(p.depth, p.height, d[0], 0) : ax === 1 ? iGeo(p.width, p.depth, d[1], 1) : iGeo(p.width, p.height, d[2], 2);
          if (ax === 1 && !mv && !xo(x)) { var b = x.localToWorld(new V(0, -d[1] / 2, 0)); if (b.y < .7 && b.y > -.1) { var hs = hi * 1.25; G[0].FLG.at(b.clone().setY(b.y + .03), null, new V(hs, .06, hs)); [[-1, -1], [1, -1], [-1, 1], [1, 1]].forEach(function (q) { G[0].BOLT.at(new V(b.x + q[0] * hs * .62, b.y + .08, b.z + q[1] * hs * .62), null, new V(.03, .09, .03)); }); } }
        }
        return;
      }
      if (mv || g.type !== "CylinderGeometry" || p.thetaLength < 6.2 || p.openEnded || m.metalness < .12 || m.emissiveIntensity > .5 && m.emissive.r > .2 && !m.emissiveMap) return;
      var rt = p.radiusTop, rb = p.radiusBottom, h = p.height; if (Math.abs(rt - rb) > .12 * rb || rb < .3 || p.radialSegments < 16) return;
      var sc = new V().setFromMatrixScale(x.matrixWorld), dir = new V(0, 1, 0).transformDirection(x.matrixWorld), a = x.localToWorld(new V(0, -h / 2, 0)), t = x.localToWorld(new V(0, h / 2, 0)), k = G[xo(x) ? 1 : 0], n, i; h *= sc.y; rb *= sc.x; rt *= sc.x;
      if (h < 1.1) return;
      n = Math.max(1, Math.round(h / 1.25)); for (i = 1; i < n; i++) k.RING.at(a.clone().lerp(t, i / n), dir, new V(rb * 1.008 + .006, .045, rb * 1.008 + .006));
      if (Math.abs(dir.y) > .95) {
        if (a.y > t.y) { var z = a; a = t; t = z; }
        k.FLG.at(a.clone().setY(a.y + .04), null, new V(rb * 1.09, .08, rb * 1.09)); ring(k, a.clone().setY(a.y + .1), U, rb * 1.055, Math.max(12, Math.round(rb * 16)), .024, .07);
        if (h >= 2.3 && a.y < 1.8 && !o.noLadder) { var an = 1.02, R1 = rb + .13, ex = a.x + R1 * Math.sin(an), ez = a.z + R1 * Math.cos(an), tx = .13 * Math.cos(an), tz = -.13 * Math.sin(an); [-1, 1].forEach(function (s) { k.RAIL.beam([ex + s * tx, a.y, ez + s * tz], [ex + s * tx, t.y + .35, ez + s * tz], .028); }); for (var y = a.y + .22; y < t.y + .3; y += .24) k.RAIL.beam([ex - tx, y, ez - tz], [ex + tx, y, ez + tz], .02); }
        if (rb >= 1.05 && h <= 4.2) { var N = 28, rr = rb * .95; for (i = 0; i < N; i++) { var q0 = i / N * 6.2832, q1 = (i + 1) / N * 6.2832; [.3, .58].forEach(function (yy) { k.RAIL.beam([t.x + rr * Math.sin(q0), t.y + yy, t.z + rr * Math.cos(q0)], [t.x + rr * Math.sin(q1), t.y + yy, t.z + rr * Math.cos(q1)], .024); }); if (i % 2 === 0) k.RAIL.beam([t.x + rr * Math.sin(q0), t.y - .05, t.z + rr * Math.cos(q0)], [t.x + rr * Math.sin(q0), t.y + .58, t.z + rr * Math.cos(q0)], .024); } }
      } else [a, t].forEach(function (e, j) { var c = e.clone().addScaledVector(dir, j ? -.05 : .05); k.FLG.at(c, dir, new V(rb * 1.08, .08, rb * 1.08)); ring(k, c, dir, rb * 1.045, Math.max(10, Math.round(rb * 18)), .022, .15); });
    });
    (o.pipes || []).forEach(function (q) { var L = q.c.getLength(); if (q.r < .085) return; for (var d = 1.2; d < L - .7; d += 2.3) { var u = d / L, c = q.c.getPointAt(u), t = q.c.getTangentAt(u); G[0].FLG.at(c, t, new V(q.r * 1.45, q.r * .5, q.r * 1.45)); ring(G[0], c, t, q.r * 1.24, 8, Math.max(.012, q.r * .11), q.r * .85); } });
    st.det = new T.Group(); st.detX = new T.Group(); S.add(st.det); S.add(st.detX);
    [st.det, st.detX].forEach(function (g, i) { var k = G[i]; for (var n in k) k[n].done(g, n === "RAIL"); });
  };
  P.lin = lin;
  window.X3PRO = P;
})();
