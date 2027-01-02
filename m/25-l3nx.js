/* L3NX-BEGIN */
/* V247. 3D зертхана: сұйық, құю, тұнба, көпіршік, жалын, бу.
   Химиялық есепті өзгертпейді — l3app-тың көрсету бөлігін ауыстырады (window.L3NX ілмектері). */
(function boot(n) {
  if (window.CHB3 && !window.CHB3.ready()) { window.CHB3.on(function () { boot(n); }); return; }
  if (!window.THREE || typeof window.l3mkVessel !== "function" || !window.L3VES || !window.L3PIECE || typeof window.l3prof !== "function") { if (n < 400) setTimeout(function () { boot(n + 1); }, 50); return; }
  if (window.L3NX) return;
  var T = window.THREE, PI = Math.PI, rnd = Math.random, GR = 9;
  function C(h) { return l3c(h); }
  function clamp(v, a, b) { return v < a ? a : v > b ? b : v; }
  function ss(a, b, x) { x = clamp((x - a) / (b - a), 0, 1); return x * x * (3 - 2 * x); }
  var WATER = "#b9dcee", KW = .75, KC = 2.6;
  var calm = !!(window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches);
  var weak = (navigator.hardwareConcurrency || 8) <= 4 || (navigator.deviceMemory || 8) <= 3;
  var NX = { lite: weak ? 1 : 0 };
  var now = 0;

  /* ================= 1. Сұйық материалы: қабат қалыңдығы, араласу бұлты, лайлану ================= */
  var HEAD = "uniform float uT,uMix,uUni,uS,uRm,uY0,uY1,uPy,uFq,uN,uTd,uKa,uKb,uKt; uniform vec3 uA,uB,uE,uPc,uTb; uniform vec4 uPl; uniform float uPr[9]; varying vec3 vLp; varying vec3 vRd; varying float vTop;\n" +
    "bool gSurf=false;\n" +
    "float hh3(vec3 p){p=fract(p*.3183099+.1);p*=17.;return fract(p.x*p.y*p.z*(p.x+p.y+p.z));}\n" +
    "float vn(vec3 x){vec3 i=floor(x),f=fract(x);f=f*f*(3.-2.*f);return mix(mix(mix(hh3(i),hh3(i+vec3(1,0,0)),f.x),mix(hh3(i+vec3(0,1,0)),hh3(i+vec3(1,1,0)),f.x),f.y),mix(mix(hh3(i+vec3(0,0,1)),hh3(i+vec3(1,0,1)),f.x),mix(hh3(i+vec3(0,1,1)),hh3(i+vec3(1,1,1)),f.x),f.y),f.z);}\n" +
    "float radAt(float y){float k=clamp((y-uY0)/max(.001,uY1-uY0),0.,1.)*8.;int i=int(min(k,7.));return mix(uPr[i],uPr[i+1],k-float(i));}\n" +
    "bool outL(vec3 p){\n#ifdef L3TILT\n if(dot(uPl.xyz,p)>uPl.w+.004) return true;\n#endif\n return p.y<uPy||p.y<uY0-.01||p.y>uY1+.03||length(p.xz)>radAt(p.y)*1.015+.002;}\n" +
    "float ign(vec2 p){return fract(52.9829189*fract(dot(p,vec2(.06711056,.00583715))));}\n";
  var MARCH = "\n{ vec3 p0=vLp; vec3 rd=normalize(vRd);\n" +
    "#ifdef L3TILT\n float s0=dot(uPl.xyz,p0)-uPl.w; if(gl_FrontFacing){ if(s0>0.) discard; } else { float dn=dot(uPl.xyz,rd); if(s0>0.||dn>=0.) discard; vec3 x=p0-rd*(s0/dn); if(x.y<uY0||x.y>uY1||length(x.xz)>radAt(x.y)) discard; p0=x; gSurf=true; }\n#endif\n" +
    " float ds=uRm*2.3/uN, j=ign(gl_FragCoord.xy), tr=1.; vec3 acc=vec3(0.); float wsum=0.;\n" +
    " for(int i=0;i<12;i++){ if(float(i)>=uN) break; float t0=ds*float(i), sg=ds; bool last=false; if(outL(p0+rd*(t0+ds))){ float lo=0., hi=ds; for(int q=0;q<5;q++){ float md=(lo+hi)*.5; if(outL(p0+rd*(t0+md))) hi=md; else lo=md; } sg=lo; last=true; } vec3 p=p0+rd*(t0+sg*j);\n" +
    "  float nz=0., f=uMix, d=0.;\n" +
    "#ifndef L3TILT\n if(uMix<.999||uTb.x>.001){ nz=vn(p*uFq+vec3(0.,uT*.35,uT*.12))*.65+vn(p*uFq*2.3-vec3(uT*.2,0.,0.))*.35; d=length((p-uE)*vec3(1.,.8,1.))/uS; if(uUni<.5) f=smoothstep(-.1,.16,uMix*2.1-d-(nz-.5)*1.1*(1.-uMix*.5)); }\n#endif\n" +
    "  vec3 c=mix(uA,uB,f); float k=mix(uKa,uKb,f);\n" +
    "  float kt=0.; if(uTb.x>.001){ kt=uKt*uTb.x*smoothstep(-.1,.2,uTb.y*2.1-d-(nz-.5)*1.1)*(1.-smoothstep(uTb.z-.06,uTb.z+.05,p.y+(nz-.5)*.05))*(.35+1.3*nz); }\n" +
    "  float kk=(k+kt)/(2.*uRm); float a=1.-exp(-kk*sg); vec3 cc=mix(c,uPc,kt/max(.0001,k+kt)); acc+=tr*a*cc; wsum+=tr*a; tr*=1.-a; if(last||tr<.02) break; }\n" +
    " float al=1.-tr; diffuseColor=vec4(wsum>.0001?acc/wsum:uB, al); }\n";
  var OUT = "\n{ vec3 sp=reflectedLight.directSpecular+reflectedLight.indirectSpecular; float s=clamp(max(sp.r,max(sp.g,sp.b)),0.,1.); float ndv=abs(dot(normalize(vViewPosition),normal)); float fr=pow(1.-ndv,3.);\n" +
    " float rim=gSurf?1.:vTop; s=clamp(s*(.5+.6*rim),0.,1.); float a0=diffuseColor.a; float ex=clamp(s+fr*.16*rim+.05*rim,0.,.9); float a=a0+(1.-a0)*ex;\n" +
    " vec3 lit=reflectedLight.directDiffuse*.75+reflectedLight.indirectDiffuse+diffuseColor.rgb*.26; vec3 dc=diffuseColor.rgb; float sat=clamp((max(dc.r,max(dc.g,dc.b))-min(dc.r,min(dc.g,dc.b)))*2.2,0.,1.)*(1.-clamp(uTb.x,0.,1.));\n" +
    /* V294: түсті ерітінді бояу емес, шыны сияқты: шеті қою, жарық қарсы бетіне жиналады */
    " float foc=pow(max(0.,dot(normal,normalize(vec3(.62,-.5,.45)))),4.); float hy=clamp((vLp.y-uY0)/max(.01,uY1-uY0),0.,1.); vec3 deep=dc*mix(dc,vec3(1.),.45);\n" +
    " vec3 thru=mix(deep*.5,dc*1.02,smoothstep(.05,.95,ndv))*(.72+.34*hy)+dc*foc*.85; thru=mix(thru,dc*.95+.04,rim); vec3 body=mix(lit,mix(lit,thru,.8),sat); gl_FragColor=vec4((body*a0+(sp*(.5+.6*rim)+vec3(.85,.93,.96)*(fr*.16+.05)*rim)*(1.-a0*.4))/max(a,.001), a); }\n";
  var WAVE = "uniform float uT,uAmp,uVo,uTR; uniform vec2 uSl; uniform vec4 uRp[4]; attribute float aT; varying vec3 vLp; varying vec3 vRd; varying float vTop;\n" +
    "float wH(vec2 p){ float r=length(p)/uTR; float h=dot(uSl,p)+uAmp*uTR*(sin(p.x*21./uTR*.4+uT*11.)*sin(p.y*17./uTR*.4-uT*9.)*.6+sin((p.x+p.y)*31./uTR*.4+uT*15.)*.4); h+=uVo*uTR*(.18-exp(-r*r*7.)*.75);\n" +
    " for(int i=0;i<4;i++){ vec4 q=uRp[i]; if(q.w>.0002){ float d=length(p-q.xy)/uTR; float fr=q.z*2.6; h+=q.w*uTR*sin((d-fr)*16.)*exp(-q.z*2.4)*(1.-smoothstep(fr-.1,fr+.12,d))*exp(-d*.8); } } return h; }\n";
  function std(m) { m.userData.lin = 1; return m; }
  function liqMat(tilt) {
    var u = { uT: { value: 0 }, uMix: { value: 1 }, uUni: { value: 0 }, uS: { value: .5 }, uRm: { value: .4 }, uY0: { value: 0 }, uY1: { value: 1 }, uPy: { value: -1 }, uFq: { value: 9 }, uN: { value: NX.lite ? 6 : 10 }, uTd: { value: 0 }, uKa: { value: KW }, uKb: { value: KW }, uKt: { value: 7 }, uA: { value: C(WATER) }, uB: { value: C(WATER) }, uE: { value: new T.Vector3() }, uPc: { value: new T.Color(1, 1, 1) }, uTb: { value: new T.Vector3(0, 0, 9) }, uPl: { value: new T.Vector4(0, 1, 0, 9) }, uPr: { value: [1, 1, 1, 1, 1, 1, 1, 1, 1] }, uAmp: { value: 0 }, uVo: { value: 0 }, uTR: { value: .4 }, uSl: { value: new T.Vector2() }, uRp: { value: [0, 1, 2, 3].map(function () { return new T.Vector4(0, 0, 0, 0); }) } };
    var m = std(new T.MeshStandardMaterial({ color: 0xffffff, roughness: .07, metalness: 0, transparent: true, depthWrite: false, envMapIntensity: .75, side: tilt ? T.DoubleSide : T.FrontSide }));
    if (tilt) m.defines = { STANDARD: "", L3TILT: "" };
    m.userData.u = u; m.userData.liq = 1;
    m.onBeforeCompile = function (sh) {
      Object.keys(u).forEach(function (k) { sh.uniforms[k] = u[k]; });
      sh.vertexShader = sh.vertexShader.replace("#include <common>", "#include <common>\n" + WAVE)
        .replace("#include <beginnormal_vertex>", "#include <beginnormal_vertex>\n#ifndef L3TILT\n if(aT>.9){ float e=.012; vec2 q=position.xz; float h0=wH(q); objectNormal=normalize(objectNormal*(objectNormal.y<0.?-1.:1.)+vec3(-(wH(q+vec2(e,0.))-h0)/e,0.,-(wH(q+vec2(0.,e))-h0)/e)); }\n#endif")
        .replace("#include <begin_vertex>", "#include <begin_vertex>\n#ifndef L3TILT\n if(aT>.2) transformed.y+=wH(position.xz);\n#endif\n vTop=aT>.9?1.:0.; vLp=transformed; vRd=transformed-(inverse(modelMatrix)*vec4(cameraPosition,1.)).xyz;");
      sh.fragmentShader = sh.fragmentShader.replace("#include <common>", "#include <common>\n" + HEAD)
        .replace("#include <color_fragment>", MARCH)
        .replace("#include <normal_fragment_begin>", "#include <normal_fragment_begin>\n#ifdef L3TILT\n if(gSurf) normal=normalize((viewMatrix*vec4(0.,1.,0.,0.)).xyz);\n#endif")
        .replace("#include <opaque_fragment>", OUT);
    };
    m.customProgramCacheKey = function () { return "l3nx-liq" + (tilt ? 1 : 0); };
    return m;
  }
  /* мөлдір ағын мен тамшы: жылтыры сақталады */
  function dropMat(col, k) {
    var m = std(new T.MeshStandardMaterial({ color: col, transparent: true, opacity: k, roughness: .05, metalness: 0, envMapIntensity: 1, depthWrite: false }));
    m.onBeforeCompile = function (sh) { sh.fragmentShader = sh.fragmentShader.replace("#include <opaque_fragment>", "{ vec3 sp=reflectedLight.directSpecular+reflectedLight.indirectSpecular; float s=clamp(max(sp.r,max(sp.g,sp.b)),0.,1.); float ndv=abs(dot(normalize(vViewPosition),normal)); float fr=pow(1.-ndv,2.); float a0=diffuseColor.a*(.55+.45*ndv); float a=a0+(1.-a0)*clamp(s*.8+fr*.4,0.,1.); gl_FragColor=vec4(((reflectedLight.directDiffuse*.7+reflectedLight.indirectDiffuse+diffuseColor.rgb*.25)*a0+sp+vec3(.75,.86,.9)*fr*.3)/max(a,.001),a); }"); };
    m.customProgramCacheKey = function () { return "l3nx-drop"; };
    return m;
  }
  function isWater(h) { if (!h) return true; var c = new T.Color(h), mx = Math.max(c.r, c.g, c.b), mn = Math.min(c.r, c.g, c.b); return mx > .78 && mx - mn < .2; }

  /* айналдыру профилінің ішкі көлемінен кездейсоқ нүктелер: еңкейген ыдыста сұйық деңгейін табу үшін */
  function samples(prof, y0, y1) {
    var out = [], R = 0, i; prof.forEach(function (p) { R = Math.max(R, p[0]); });
    for (i = 0; out.length < 260 && i < 9000; i++) { var y = y0 + (y1 - y0) * rnd(), x = (2 * rnd() - 1) * R, z = (2 * rnd() - 1) * R, r = l3rat(prof, y); if (x * x + z * z < r * r) out.push(x, y, z); if (out.length >= 780) break; }
    return out;
  }
  var _a = [];
  function tiltPlane(u, smp, frac, rz) {
    var c = Math.cos(rz), s = Math.sin(rz), n = smp.length / 3, i; _a.length = n;
    for (i = 0; i < n; i++) _a[i] = smp[3 * i] * s + smp[3 * i + 1] * c;   /* әлемдік биіктік */
    _a.sort(function (p, q) { return p - q; });
    var k = clamp(frac, 0, .999) * (n - 1), j = Math.floor(k), d = _a[j] + ((_a[j + 1] == null ? _a[j] : _a[j + 1]) - _a[j]) * (k - j);
    u.uPl.value.set(s, c, 0, d);
  }
  function setProf(u, prof, y0, y1) { for (var i = 0; i < 9; i++) u.uPr.value[i] = Math.max(.004, l3rat(prof, y0 + (y1 - y0) * i / 8) - .004); u.uY0.value = y0; u.uY1.value = y1; u.uRm.value = Math.max.apply(null, u.uPr.value); }
  function innerGeo(prof, y0, y1, seg) { var a = [[0, y0]], i, r; for (i = 0; i <= 22; i++) { var y = y0 + (y1 - y0) * i / 22; r = Math.max(.002, l3rat(prof, y) - .006); if (i === 0 && r < .01) continue; a.push([r, y]); } a.push([0, y1]); return l3lathe(a, seg || 32); }

  /* ================= 2. Ыдыс: материалдар, шкала, күй ================= */
  function scaleTex(id, P, cap, y0, y1, w) {
    var H = 1024, W = Math.round(H * w / (y1 - y0)), cv = document.createElement("canvas"); cv.width = W; cv.height = H; var g = cv.getContext("2d"), fine = id === "cyl", st = fine ? 1 : 5, big = fine ? 5 : id === "flask" ? 20 : 10, v, px = H / (y1 - y0), f = Math.round((fine ? .058 : .062) * px);
    g.strokeStyle = g.fillStyle = "#1d3a47"; g.font = "600 " + f + "px 'Noto Sans',Arial,sans-serif"; g.textBaseline = "middle";
    for (v = st; v <= cap + .01; v += st) { var y = l3level(id, v), py = (1 - (y - y0) / (y1 - y0)) * H; if (py < f * .5 || py > H - 4) continue; var b = v % big === 0; g.lineWidth = (b ? .0085 : .0055) * px; g.beginPath(); g.moveTo(4, py); g.lineTo(W * (b ? .3 : .19), py); g.stroke(); if (b) g.fillText(String(v) + (v === cap || v + big > cap ? " мл" : ""), W * .35, py); }
    var t = new T.CanvasTexture(cv); t.anisotropy = 4; return t;
  }
  function scaleMesh(id, P, cap) {
    var y0 = P.yb + .02, y1 = Math.min(P.top - .02, P.yt + .05), ph = id === "cyl" ? 1.5 : id === "flask" ? .95 : .9, off = id === "cyl" ? .1 : -.25, nx = 12, ny = 16, pos = [], uv = [], ix = [], i, j;
    for (j = 0; j <= ny; j++) for (i = 0; i <= nx; i++) { var y = y0 + (y1 - y0) * j / ny, a = off + ph * (i / nx - .5), r = l3rat(P.p, y) + P.ro + .004; pos.push(Math.sin(a) * r, y, Math.cos(a) * r); uv.push(i / nx, j / ny); }
    for (j = 0; j < ny; j++) for (i = 0; i < nx; i++) { var k = j * (nx + 1) + i; ix.push(k, k + 1, k + nx + 1, k + 1, k + nx + 2, k + nx + 1); }
    var g = new T.BufferGeometry(); g.setAttribute("position", new T.Float32BufferAttribute(pos, 3)); g.setAttribute("uv", new T.Float32BufferAttribute(uv, 2)); g.setIndex(ix);
    var m = new T.Mesh(g, std(new T.MeshBasicMaterial({ map: scaleTex(id, P, cap, y0, y1, ph * (P.rad + P.ro) * (id === "flask" ? .72 : 1)), transparent: true, opacity: .85, depthWrite: false }))); m.renderOrder = 7; m.userData.noPick = 1; return m;
  }
  var oV = window.l3mkVessel;
  window.l3mkVessel = function (id) {
    var r = oV.apply(this, arguments), P = r.P;
    try {
      var old = r.liqM, m = liqMat(false), tm = liqMat(true); r.liqM = m; r.liq.material = m; r.liq.frustumCulled = false; r.liq.castShadow = false; if (old && old.dispose) old.dispose();
      var tl = new T.Mesh(innerGeo(P.p, P.yb, P.top - .01), tm); tl.visible = false; tl.renderOrder = 4; tl.frustumCulled = false; tl.userData.noPick = 1; r.liq.parent.add(tl); setProf(tm.userData.u, P.p, P.yb, P.top - .01);
      r.nx = { tl: tl, smp: samples(P.p, P.yb, P.top - .01), vmax: P.tab[P.tab.length - 1][1] };
      if (id === "beaker" || id === "flask" || id === "cyl") { r.g.children.forEach(function (c) { if (c.isMesh && c.geometry && c.geometry.type === "PlaneGeometry") { c.geometry = new T.BufferGeometry(); c.visible = false; } }); r.g.add(scaleMesh(id, P, L3VES[id].cap)); }
    } catch (e) { console.error("L3NX vessel", e && e.stack); }
    return r;
  };
  /* бөтелке: сұйық деңгейі еңкейгенде де көлденең қалады */
  var BP = [[0, .04], [.19, .04], [.19, .5], [.14, .62], [.07, .72], [.07, .86]], BS = null;
  var oB = window.l3mkBottle;
  if (typeof oB === "function") window.l3mkBottle = function (reg) {
    var r = oB.apply(this, arguments);
    try {
      var lq = null; r.g.children.forEach(function (c) { if (c.isMesh && c.renderOrder === 4) lq = c; if (c.isMesh && c.geometry && c.geometry.type === "CylinderGeometry" && Math.abs(c.position.y - .9) < .01) { r.cap = c; c.name = "l3cap"; } });
      if (lq) { var m = liqMat(true), u = m.userData.u, w = isWater(reg.col); lq.geometry.dispose(); lq.geometry = innerGeo(BP, .04, .85, 26); lq.material = m; lq.name = "l3bl"; lq.castShadow = false; setProf(u, BP, .04, .85); u.uPl.value.set(0, 1, 0, .6); u.uA.value.copy(u.uB.value.copy(C(w && !/eef5d6|f3efd2|f6efc8|f3f1e4|f2efe6/.test(reg.col) ? WATER : reg.col))); u.uKa.value = u.uKb.value = w ? .35 : 2.8; r.g.userData.bl = { m: lq, u: u, frac: .8, rz: null }; }
    } catch (e) { console.error("L3NX bottle", e && e.stack); }
    return r;
  };

  function st(it) {
    if (it.nx) return it.nx; var vm = it.vm; [vm.liq, vm.nx && vm.nx.tl].forEach(function (m) { if (m) m.castShadow = m.receiveShadow = false; });
    it.nx = { sl: new T.Vector2(), sv: new T.Vector2(), pv: new T.Vector3(), pp: it.g.position.clone(), m: 1, dur: 1.8, key: null, e: null, tb: 0, sp: 0, clr: 9, lay: 0, sk: 0, h: 0, hs: -1, pk: null, pt: "fine", amp: 0, vo: 0, rp: 0, part: null, pn: 0, bub: [], im: null, acc: 0, cond: 0, steam: 0, lv: 0 };
    return it.nx;
  }
  /* беті: шынының қабырғасына көтерілген мениск + толқынға жеткілікті торлар */
  NX.liq = function (it, lev) {
    var vm = it.vm, P = vm.P, s = st(it), u = vm.liqM.userData.u; if (!u) return;
    if (it.vis.dv <= .02) { vm.liq.visible = false; it.vis.gl = lev; s.lv = P.yb; return; }
    var R = Math.max(.01, l3rat(P.p, lev) - .006), a = [[0, P.yb + .001]], i, y, p;
    for (i = 0; i < P.p.length; i++) { p = P.p[i]; if (p[0] > 0 && p[1] <= P.yb + .001) a.push([p[0] - .006, P.yb + .001]); else if (p[1] > P.yb && p[1] < lev - .004) a.push([Math.max(0, p[0] - .006), p[1]]); }
    var mh = Math.min(.02, R * .16), w = Math.min(.035, R * .3), wall; a.push([R, lev]); wall = a.length; a.push([R, lev + mh]);
    var nr = NX.lite ? 9 : 13; for (i = 1; i <= nr; i++) { var t = i / nr, rr = R * (1 - Math.pow(t, 1.25)); if (i < nr) a.push([rr, lev + mh * Math.exp(-(R - rr) / w)]); else a.push([0, lev]); }
    var seg = R < .2 ? 26 : 40, g = l3lathe(a, seg), cnt = a.length, at = new Float32Array(g.attributes.position.count);
    for (i = 0; i < at.length; i++) { var j = i % cnt; at[i] = j > wall ? 1 : j === wall ? .5 : 0; }
    g.setAttribute("aT", new T.BufferAttribute(at, 1)); vm.liq.geometry.dispose(); vm.liq.geometry = g; vm.liq.visible = true; it.vis.gl = lev; s.lv = lev; s.R = R;
    setProf(u, P.p, P.yb, Math.max(P.yb + .01, lev)); u.uTR.value = R; u.uS.value = Math.max(2 * u.uRm.value, lev - P.yb); u.uFq.value = 3.4 / u.uRm.value;
  };
  function ripple(it, x, z, a) { var s = st(it), q = it.vm.liqM.userData.u.uRp.value[s.rp = (s.rp + 1) % 4]; q.set(x, z, 0, a); }
  NX.ripple = ripple;

  /* ================= 3. Ағын ================= */
  var ST = [], DR = [], _p = new T.Vector3(), _v = new T.Vector3(), _n = new T.Vector3(), _b = new T.Vector3(), UP = new T.Vector3(0, 0, 1);
  var SPN = 110, SPR0 = null, SPD = [];
  function spray(sc, x, y, z, col, n, k) {
    if (NX.lite) n = Math.ceil(n / 2); for (var i = 0; i < n && SPD.length < SPN; i++) { var a = rnd() * 6.283, v = (.25 + rnd() * .7) * k; SPD.push({ x: x + Math.cos(a) * .02, y: y, z: z + Math.sin(a) * .02, vx: Math.cos(a) * v * .6, vy: (.7 + rnd() * 1.1) * k, vz: Math.sin(a) * v * .6, r: .004 + rnd() * .008, l: .5, y0: y }); }
    if (!SPR0 || SPR0.parent !== sc) { SPR0 = new T.InstancedMesh(new T.SphereGeometry(1, 8, 6), dropMat(C("#e4f0f5"), .5), SPN); SPR0.frustumCulled = false; SPR0.userData.noPick = 1; SPR0.renderOrder = 6; SPR0.count = 0; sc.add(SPR0); }
  }
  function tickSpray(dt) { if (!SPR0) return; var n = 0; SPD = SPD.filter(function (p) { p.l -= dt; p.vy -= GR * dt; p.x += p.vx * dt; p.y += p.vy * dt; p.z += p.vz * dt; if (p.l <= 0 || (p.vy < 0 && p.y < p.y0)) return false; O.position.set(p.x, p.y, p.z); O.rotation.set(0, 0, 0); O.scale.setScalar(p.r); O.updateMatrix(); SPR0.setMatrixAt(n++, O.matrix); return true; }); SPR0.count = n; SPR0.instanceMatrix.needsUpdate = true; }
  var NS = 26, NRR = 10;
  function streamMesh(sc, col, k) {
    var g = new T.BufferGeometry(), n = (NS + 1) * (NRR + 1), ix = [], i, j; g.setAttribute("position", new T.BufferAttribute(new Float32Array(n * 3), 3)); g.setAttribute("normal", new T.BufferAttribute(new Float32Array(n * 3), 3));
    for (i = 0; i < NS; i++) for (j = 0; j < NRR; j++) { var a = i * (NRR + 1) + j; ix.push(a, a + NRR + 1, a + 1, a + 1, a + NRR + 1, a + NRR + 2); }
    g.setIndex(ix); var m = new T.Mesh(g, dropMat(col, k)); m.frustumCulled = false; m.userData.noPick = 1; m.userData.fxDone = 1; m.renderOrder = 6; sc.add(m); return m;
  }
  function at(s, t, o) { return o.set(s.p.x + s.v.x * t, s.p.y + s.v.y * t - .5 * GR * t * t, s.p.z); }
  function landT(p, v, y) { var H = Math.max(.02, p.y - y), b = -v.y; return (-b + Math.sqrt(b * b + 2 * GR * H)) / GR; }
  function newDrop(sc, p, v, r, col, k, it) { var m = new T.Mesh(new T.SphereGeometry(1, 12, 9), dropMat(col, k)); m.position.copy(p); m.scale.setScalar(r); m.userData.noPick = 1; m.renderOrder = 6; sc.add(m); DR.push({ m: m, v: v.clone(), r: r, it: it, col: col, g: 0 }); }
  function tickStreams(dt, X) {
    ST = ST.filter(function (s) {
      s.t += dt; var it = s.it, sc = X.scene, y = surf(it); s.tl = landT(s.p, s.v, y);
      var th = Math.min(s.t, s.tl), tt = s.end != null ? Math.max(0, s.t - s.end) : 0;
      if (s.t >= s.tl && !s.hit) { s.hit = 1; s.onHit && s.onHit(); }
      if (s.t >= s.tl && tt < s.tl) { s.rk = (s.rk || 0) - dt; at(s, s.tl, _p); if (s.rk <= 0) { s.rk = .11; var lx = _p.x - it.g.position.x, lz = _p.z - it.g.position.z; ripple(it, lx, lz, .05); spray(sc, _p.x, _p.y + .01, _p.z, s.col, 2, .55); entrain(it, lx, lz); } st(it).amp = Math.max(st(it).amp, .012); }
      if (tt >= s.tl) { sc.remove(s.m); s.m.geometry.dispose(); s.m.material.dispose(); return false; }
      var pa = s.m.geometry.attributes.position, na = s.m.geometry.attributes.normal, i, j, k = 0, v0 = s.v.length();
      for (i = 0; i <= NS; i++) {
        var t = tt + (th - tt) * i / NS; at(s, t, _p); _v.set(s.v.x, s.v.y - GR * t, 0); var vl = _v.length(); _v.divideScalar(vl || 1); _n.set(-_v.y, _v.x, 0);
        var r = s.r * Math.sqrt(v0 / Math.max(v0, vl)) * (1 + .09 * Math.sin(t * 70 - s.t * 46) * ss(0, .25, t) + .05 * Math.sin(t * 131 - s.t * 60));
        if (tt > 0) r *= ss(0, .3, i / NS + .02) * (1 - .5 * tt / s.tl); r *= i === NS && s.t < s.tl ? .2 : 1; if (i === NS - 1 && s.t < s.tl) r *= .8;
        for (j = 0; j <= NRR; j++) { var a = j / NRR * 2 * PI, c = Math.cos(a), d = Math.sin(a); var nx = _n.x * c, ny = _n.y * c, nz = d; pa.setXYZ(k, _p.x + nx * r, _p.y + ny * r, _p.z + nz * r); na.setXYZ(k, nx, ny, nz); k++; }
      }
      pa.needsUpdate = na.needsUpdate = true; return true;
    });
    DR = DR.filter(function (d) {
      if (d.hang > 0) { d.hang -= dt; d.m.scale.set(d.r * (1 - d.hang * 2), d.r * (1.15 - d.hang), d.r * (1 - d.hang * 2)); return true; }
      d.v.y -= GR * dt; d.m.position.addScaledVector(d.v, dt); var q = Math.min(.35, Math.abs(d.v.y) * .07); d.m.scale.set(d.r * (1 - q * .4), d.r * (1 + q), d.r * (1 - q * .4)); var y = surf(d.it);
      if (d.m.position.y <= y) { var p = d.m.position; ripple(d.it, p.x - d.it.g.position.x, p.z - d.it.g.position.z, .075); st(d.it).amp = Math.max(st(d.it).amp, .006); spray(X.scene, p.x, y + .01, p.z, d.col, 5, .5); d.hit && d.hit(p); X.scene.remove(d.m); d.m.geometry.dispose(); d.m.material.dispose(); return false; }
      return true;
    });
  }
  function surf(it) { return it.g.position.y + (it.vis.dv > .02 ? l3level(it.id, it.vis.dv) : it.vm.P.yb); }
  function entrain(it, x, z) { var s = st(it); if (it.vis.dv < 1) return; for (var i = 0; i < 2; i++) addB(it, x + (rnd() - .5) * .04, s.lv - .03 - rnd() * .1, z + (rnd() - .5) * .04, .004 + rnd() * .007, 1); }

  /* еңкейту: ерін нүктесі орнында тұрып, ыдыс соның айналасында бұрылады */
  function place(g, lip, loc, rz) { if (lip.d < 0) { rz = -rz; loc = [-loc[0], loc[1]]; } var c = Math.cos(rz), s = Math.sin(rz); g.rotation.z = rz; g.position.set(lip.x - (loc[0] * c - loc[1] * s), lip.y - (loc[0] * s + loc[1] * c), lip.z); }
  function aim(src, dst, loc, vol, wide) { var d = (src.back || src.nxo || src.g.position).x < dst.g.position.x - .05 ? -1 : 1;
    var P = dst.vm.P, gp = dst.g.position, top = gp.y + P.top, R = Math.max(.07, l3rat(P.p, P.top)), y1 = gp.y + l3level(dst.id, Math.max(.5, vol)), lipY = top + (wide ? .2 : .13), v = new T.Vector3(-.3, -.12, 0);
    var tl = landT({ y: lipY }, v, y1), tt = landT({ y: lipY }, v, top), vx = Math.min(.36, .55 * R / Math.max(.05, tl - tt) + .02); v.x = -vx * d;
    var q = new T.Vector3(gp.x + d * (vx * tt + Math.min(R * .45, vx * (tl - tt))), lipY, gp.z); q.d = d; return { p: q, v: v, d: d };
  }
  function capOff(X, A, on) {
    var c = A.g.getObjectByName("l3cap"); if (!c || !c.visible) return; var cp = c.userData.c0 || (c.userData.c0 = c.position.clone()), back = A.back || A.nxo;
    if (on) { var s0 = c.position.clone(); X.tw(.3, function (k) { c.position.lerpVectors(s0, cp, k); c.rotation.z = 0; c.rotation.y = -k * 6; }); if (c.parent !== A.g) { X.scene.remove(c); A.g.add(c); c.position.set(cp.x, cp.y + .35, cp.z); s0.copy(c.position); } return; }
    X.tw(.22, function (k) { c.position.y = cp.y + .16 * k; c.rotation.y = k * 9; }, function () {
      var w = new T.Vector3(); c.getWorldPosition(w); A.g.remove(c); X.scene.add(c); c.position.copy(w); c.rotation.set(0, 0, 0); var to = new T.Vector3(back.x, .055, back.z);
      X.tw(.3, function (k) { c.position.lerpVectors(w, to, k); c.position.y += Math.sin(k * PI) * .12; c.rotation.z = PI * k; });
    });
  }
  function glide(X, A, to, rz, sec, lift, done) { var g = A.g, p0 = g.position.clone(), r0 = g.rotation.z; X.tw(sec, function (k) { g.position.lerpVectors(p0, to, k); g.position.y += Math.sin(k * PI) * lift; g.rotation.z = r0 + (rz - r0) * k; }, done); }
  function doseOf(S, V) { return S.dose != null ? S.dose : S.mode === "drop" ? 2 : L3VES[V.type].pour; }
  function canAdd(V, reg, e) { if (V.tit) return reg.t === "ind"; return V.vol + e <= L3VES[V.type].cap + .01; }
  NX.col = function (reg) { return reg.col === "#eef5d6" ? "#dfeee0" : reg.col; };

  NX.pour = function (X, A, t) {
    if (A.kind === "sol") return NX.solid(X, A, t);
    var S = X.S, V = t.V, drop = S.mode === "drop", reg = A.reg, home = A.back || { x: A.g.position.x, z: A.g.position.z };
    var e = doseOf(S, V), md = S.dose != null ? S.dose : S.mode; if (!canAdd(V, reg, e)) { X.rA(t, reg, l3add(V, reg, md)); if (A.back) X.placeFree(A); X.refresh(); return; }
    A.nxo = home; A.busy = t.busy = true; var glb = wash(A, t), loc = glb ? glb.tip : [-.075, .86], ang = glb ? .42 : drop ? 1.62 : 1.9, pt = Math.max(.35, Math.min(2.4, .35 + .08 * e));
    if (V.tit) e = .1;
    var am = aim(A, t, loc, V.vol, glb), p1 = new T.Vector3(), g = A.g, w = isWater(NX.col(reg)), col = C(w ? "#dfeef4" : NX.col(reg)), k = w ? .34 : .85;
    if (glb) { am.v.set(-.05 * am.d, -.7, 0); am.p.x = t.g.position.x + am.d * Math.min(.1, t.vm.P.rad * .3); am.p.z -= glb.z; } var dd = am.d;
    (function () { var q = g.position.clone(), r = g.rotation.z; place(g, am.p, loc, glb ? ang : .9); p1.copy(g.position); g.position.copy(q); g.rotation.z = r; })();
    if (!glb) { capOff(X, A, false); try { sfx("cap"); } catch (x) {} }
    var go = function () {
      var r0 = g.rotation.z * dd;
      X.tw(glb ? .12 : .34, function (q) { if (!glb) place(g, am.p, loc, r0 + (ang - r0) * q); }, function () {
        var done = false, apply = function (lx, lz) {
          if (done) return; done = true; var s = st(t); s.e = new T.Vector3(lx || 0, Math.max(t.vm.P.yb + .02, s.lv), lz || 0); s.dur = drop ? 2.6 : .85 + pt; t.rr = drop ? 2.2 : 1.9;
          var r = l3add(V, reg, md); X.rA(t, reg, r); X.refresh(); if (r.ok && window.LABKIT) LABKIT.poured(t, e, reg);
        };
        if (drop) {
          try { sfx("drop"); } catch (x) {}
          var n = S.dose != null ? Math.max(1, Math.min(12, Math.round(e * 20))) : 3, gp = n > 4 ? .15 : .3, i = 0; (function one() {
            var r = .021; newDrop(X.scene, am.p, new T.Vector3(am.v.x * .35, 0, 0), r, col, Math.min(.95, k + .1), t); var d = DR[DR.length - 1]; d.hang = .16; d.m.position.y -= .012; if (!i) d.hit = function (p) { apply(p.x - t.g.position.x, p.z - t.g.position.z); };
            if (i % 2) try { sfx("drop"); } catch (x) {} if (++i < n) X.tw(gp, function () {}, one); else X.tw(.55, function () {}, back);
          })();
        } else {
          if (window.LABKIT) LABKIT.pourT = pt + .15; try { sfx("pour"); } catch (x) {}
          var s = { it: t, p: glb ? am.p.clone().setZ(t.g.position.z) : am.p.clone(), v: am.v.clone(), r: glb ? .012 : V.type === "tube" ? .021 : .03, col: col, t: 0, end: null, m: null }; s.m = streamMesh(X.scene, col, k);
          s.onHit = function () { at(s, s.tl, _p); apply(_p.x - t.g.position.x, _p.z - t.g.position.z); }; ST.push(s);
          X.tw(pt, function () {}, function () { s.end = s.t; if (!s.hit) { s.onHit(); s.hit = 1; } X.tw(.12, function () {}, function () { if (!glb) newDrop(X.scene, am.p, new T.Vector3(am.v.x * .3, 0, 0), .017, col, k, t); }); back(); });
        }
      });
    };
    function back() {
      if (A.g.userData.bl) A.g.userData.bl.frac = Math.max(.35, A.g.userData.bl.frac - .005 * e);
      t.rr = 0; t.busy = false; X.refresh(); if (t.on && t.on.id === "titr" && t.V && t.V.tit && window.L3APP && L3APP.select) L3APP.select(t.on); /* келесі қадам — титрант ағызу */ var r1 = g.rotation.z * dd;
      X.tw(.26, function (q) { if (!glb) place(g, am.p, loc, r1 + (.7 - r1) * q); }, function () { glide(X, A, new T.Vector3(home.x, 0, home.z), 0, .5, .12, function () { if (!glb) capOff(X, A, true); A.busy = false; A.back = null; X.refresh(); }); });
    }
    glide(X, A, p1, (glb ? ang : .9) * dd, .6, .22, go);
  };
  function wash(A, dst) { /* жуғыш бөтелке (су): еңкейтпей, түтікшесінен ағады */
    if (A.reg.id !== "water") return null; var vis = null; A.g.children.forEach(function (c) { if (c.visible && !c.isMesh && c.children.length) vis = c; }); if (!vis) return null;
    if (!A.tip) { /* ұшы — қызыл конустың ең төменгі нүктелерінің ортасы (модельде оның ұсақ көшірмесі де бар, үлкенін аламыз) */
      var ex = 0, P = [], v = new T.Vector3(), inv = new T.Matrix4(), b = [-.4, .3, 0]; A.g.updateMatrixWorld(true); inv.copy(A.g.matrixWorld).invert();
      vis.traverse(function (m) { var c = m.isMesh && m.material.color; if (!c || c.r < .5 || c.g > .3 * c.r) return; var Q = [], p = m.geometry.attributes.position; for (var i = 0; i < p.count; i++) { v.fromBufferAttribute(p, i).applyMatrix4(m.matrixWorld).applyMatrix4(inv); Q.push([v.x, v.y, v.z]); } var h = Q.map(function (q) { return q[1]; }), e = Math.max.apply(null, h) - Math.min.apply(null, h); if (e > ex) { ex = e; P = Q; } });
      if (P.length) { var lo = Math.min.apply(null, P.map(function (q) { return q[1]; })), L = P.filter(function (q) { return q[1] < lo + .006; }); b = [0, 1, 2].map(function (i) { return L.reduce(function (a, q) { return a + q[i]; }, 0) / L.length; }); }
      A.tip = { raw: b, vis: vis, ry: vis.rotation.y };
    }
    var tp = A.tip, d = (A.back || A.g.position).x < dst.g.position.x - .05 ? -1 : 1, fl = tp.raw[0] * -d < 0; tp.vis.rotation.y = tp.ry + (fl ? PI : 0); tp.tip = [-Math.abs(tp.raw[0]), tp.raw[1]]; tp.z = fl ? -tp.raw[2] : tp.raw[2];
    return A.tip;
  }

  /* ыдыстан ыдысқа */
  NX.merge = function (X, A, t) {
    var a = A.V; if (a.vol <= 0) { X.toast("Бұл ыдыс бос, құятын ештеңе жоқ.", "warn"); X.placeFree(A); return; }
    if (t.V.vol + a.vol > L3VES[t.id].cap + .01) { X.err("Қабылдайтын ыдысқа сыймайды: " + L3VES[t.id].cap + " мл шегі бар."); X.placeFree(A); return; }
    A.busy = t.busy = true; var home = A.back || { x: A.g.position.x, z: A.g.position.z }, P = A.vm.P, loc = [-(l3rat(P.p, P.top) + P.ro * .5), P.top], g = A.g, am = aim(A, t, loc, t.V.vol + a.vol * .5, true), vw = A.view || l3view(a), w = !vw.col, col = C(vw.ppt && !vw.col ? vw.ppt : vw.col || "#dfeef4"), p1 = new T.Vector3();
    var f = l3prof(A.id).vt * a.vol / L3VES[A.id].cap / A.vm.nx.vmax, a0 = 1.0, a1 = clamp(2.0 - f * .5, 1.55, 2.0), sec = clamp(.8 + a.vol * .035, 1, 2.4), v0 = a.vol;
    (function () { var q = g.position.clone(), r = g.rotation.z; place(g, am.p, loc, a0); p1.copy(g.position); g.position.copy(q); g.rotation.z = r; })();
    glide(X, A, p1, a0 * am.d, .65, .15, function () {
      X.tw(.35, function (q) { place(g, am.p, loc, a0 + (a1 - a0) * q); }, function () {
        try { sfx("pour"); } catch (x) {}
        var s = { it: t, p: am.p.clone(), v: am.v.clone(), r: .034, col: col, t: 0, end: null, m: null }, done = false; s.m = streamMesh(X.scene, col, w ? .36 : .85); ST.push(s);
        function apply() {
          if (done) return; done = true; at(s, s.tl || .3, _p); var q = st(t); q.e = new T.Vector3(_p.x - t.g.position.x, Math.max(t.vm.P.yb + .02, q.lv), 0); q.dur = 2.2; t.rr = 1.4; var p0 = t.view || null; l3merge(a, t.V);
          A.V = l3newV(A.id); A.V.maxT = 22; A.V.temp = a.temp; A.drain = { v: v0, t: 0, d: sec * .85 }; A.vm.sol.children.slice().forEach(function (c) { A.vm.sol.remove(c); });
          var r = l3sync(t.V, []); r.newRx.forEach(function (e) { X.jr(e[1], e[0], "ok"); }); try { X.sA(t, p0, l3view(t.V), r.newRx, {}); } catch (e) {}
          X.jr("Ыдыстағы ерітінді басқа ыдысқа құйылды: екі ерітінді араласты.", "", "ok"); t.dirty = true; X.refresh();
        }
        s.onHit = apply;
        X.tw(sec, function (q) { place(g, am.p, loc, a1 + (2.05 - a1) * q); }, function () {
          if (!done) { s.hit = 1; apply(); } s.end = s.t; t.rr = 0; t.busy = false; newDrop(X.scene, am.p, new T.Vector3(-.08, 0, 0), .018, col, w ? .4 : .85, t);
          X.tw(.3, function (q) { place(g, am.p, loc, 2.05 - 1.25 * q); }, function () { glide(X, A, new T.Vector3(home.x, 0, home.z), 0, .55, .1, function () { A.busy = false; A.drain = null; A.dirty = true; X.placeFree(A, true); X.refresh(); }); });
        });
      });
    });
  };

  /* ================= 4. Қатты зат: қысқыш ================= */
  function tweezers() { var g = new T.Group(), m = l3mats().steel; [-1, 1].forEach(function (s) { var b = new T.Mesh(new T.BoxGeometry(.012, .62, .03), m); b.position.set(s * .025, .33, 0); b.rotation.z = -s * .055; b.name = "t" + s; g.add(b); }); var c = new T.Mesh(new T.BoxGeometry(.03, .05, .032), m); c.position.y = .645; g.add(c); g.rotation.z = -.35; g.traverse(function (o) { o.userData.noPick = 1; o.castShadow = true; }); return g; }
  NX.solid = function (X, A, t) {
    var V = t.V, sc = X.scene; if (V.solids.length >= 6) { X.err("Ыдыста қатты зат тым көп."); if (A.back) X.placeFree(A); return; }
    A.busy = t.busy = true; var home = A.back || { x: A.g.position.x, z: A.g.position.z }, lids = A.g.children.filter(function (c) { return c.isMesh && Math.abs(c.position.y - .655) < .004; });
    var start = function () {
      var p = t.g.position, jar = A.g.position, pc = new T.Mesh(new T.IcosahedronGeometry(.055, 0), std(new T.MeshStandardMaterial({ color: C(A.sol.col), metalness: .7, roughness: .45 }))); pc.userData.noPick = 1; try { L3PIECE(pc, Math.min(.3, t.vm.P.rad)); } catch (e) {} pc.position.set(0, -.01, 0); pc.castShadow = true;
      var tz = tweezers(), h = new T.Group(); h.add(tz); h.add(pc); sc.add(h); var a = new T.Vector3(jar.x, .45, jar.z), top = new T.Vector3(p.x, p.y + t.vm.P.top + .16, p.z), b = new T.Vector3(); h.position.copy(a);
      function lid(on) { lids.forEach(function (c) { c.userData.y0 = c.userData.y0 == null ? c.position.y : c.userData.y0; c.userData.x0 = c.userData.x0 == null ? c.position.x : c.userData.x0; }); X.tw(.22, function (k) { if (on) k = 1 - k; lids.forEach(function (c) { c.position.y = c.userData.y0 + .3 * Math.sin(k * PI / 2); c.position.x = c.userData.x0 + .34 * k; }); }); }
      lid(false);
      X.tw(.28, function (k) { h.position.y = 1.25 - .8 * k; }, function () {
        X.tw(.5, function (k) { b.lerpVectors(a, top, k); b.y += Math.sin(k * PI) * .35; h.position.copy(b); }, function () {
          sc.attach(pc); lid(true); var v = 0, y1 = p.y + (V.vol > 0 ? l3level(t.id, V.vol) : t.vm.P.yb) + .02, x0 = pc.position.x, y0 = pc.position.y;
          X.tw(.18, function (k) { tz.children[0].rotation.z = .055 + .06 * k; tz.children[1].rotation.z = -.055 - .06 * k; });
          X.tw(Math.sqrt(2 * (y0 - y1) / GR) * .95 + .02, function (k) { k = k < .5 ? Math.sqrt(k / 2) : 1 - Math.sqrt((1 - k) / 2); pc.position.y = y0 + (y1 - y0) * k * k; pc.rotation.x += .05; }, function () {
            sc.remove(pc); pc.geometry.dispose(); pc.material.dispose(); try { sfx("plop"); } catch (e) {}
            if (V.vol > 0) { ripple(t, 0, 0, .14); st(t).amp = .02; spray(sc, p.x, y1, p.z, C(t.view && t.view.col || WATER), 12, .9); }
            drop(y1 - p.y); X.tw(.35, function (k) { h.position.y = top.y + .5 * k; h.position.x = top.x + .4 * k; h.scale.setScalar(1 - k); }, function () { sc.remove(h); h.traverse(function (o) { o.geometry && o.geometry.dispose(); }); });
            t.busy = false; A.busy = false; if (A.back) { A.back = null; X.moveTo(A, home.x, 0, home.z, 0, .4, null); } X.refresh();
          });
        });
      });
    };
    function drop(ly) {
      var a = { sym: A.sol.s, done: false, col: A.sol.col }; V.solids.push(a); a.mesh = X.mk(t, A.sol); a.alk = A.sol.st === "alk"; var ye = a.mesh.position.y; a.ye = ye;
      if (V.vol > 0 && !a.alk && a.sym !== "S") { a.mesh.position.y = ly; a.sink = 1; X.tw(.45, function (k) { if (a.mesh) a.mesh.position.y = ly + (ye - ly) * k; }, function () { a.sink = 0; }); }
      var s = st(t); s.e = a.mesh.position.clone(); s.dur = a.alk ? 5 : 7; var r = l3solid(V, a.sym);
      if (r.done !== false) { a.done = true; V.added.push(A.sol.n + " салынды"); X.jr(A.sol.n + " ыдысқа салынды.", "", "ok"); X.lA(t, a, r); } else { V.added.push(A.sol.n + " салынды (құрғақ)"); r.msgs.forEach(function (m) { X.jr(m[1], m[0], ""); }); X.toast(r.msgs[0][1], "warn"); }
      t.dirty = true;
    }
    if (A.back) { A.g.position.y = 0; X.placeFree(A, true); } start();
  };
  /* орын басу: металл бетін жаңа металл біртіндеп жабады */
  NX.coat = function (it, a, dep) {
    var m = a.mesh, u = { uCo: { value: 0 }, uCc: { value: C(dep) } }; a.coat = u; m.material = m.material.clone(); m.material.userData.lin = 1;
    m.material.onBeforeCompile = function (sh) { sh.uniforms.uCo = u.uCo; sh.uniforms.uCc = u.uCc; sh.vertexShader = sh.vertexShader.replace("#include <common>", "#include <common>\nvarying vec3 vCp;").replace("#include <begin_vertex>", "#include <begin_vertex>\nvCp=position;"); sh.fragmentShader = sh.fragmentShader.replace("#include <common>", "#include <common>\nuniform float uCo; uniform vec3 uCc; varying vec3 vCp; float ch(vec3 p){p=fract(p*.3183+.1);p*=17.;return fract(p.x*p.y*p.z*(p.x+p.y+p.z));} float cn(vec3 x){vec3 i=floor(x),f=fract(x);f=f*f*(3.-2.*f);return mix(mix(mix(ch(i),ch(i+vec3(1,0,0)),f.x),mix(ch(i+vec3(0,1,0)),ch(i+vec3(1,1,0)),f.x),f.y),mix(mix(ch(i+vec3(0,0,1)),ch(i+vec3(1,0,1)),f.x),mix(ch(i+vec3(0,1,1)),ch(i+vec3(1,1,1)),f.x),f.y),f.z);} float cm(){return smoothstep(-.08,.08,uCo*1.25-cn(vCp*60.)*.7-cn(vCp*170.)*.4);}").replace("#include <color_fragment>", "#include <color_fragment>\n diffuseColor.rgb=mix(diffuseColor.rgb,uCc*(.75+.5*cn(vCp*220.)),cm());").replace("#include <roughnessmap_fragment>", "#include <roughnessmap_fragment>\n roughnessFactor=mix(roughnessFactor,.8,cm());").replace("#include <metalnessmap_fragment>", "#include <metalnessmap_fragment>\n metalnessFactor=mix(metalnessFactor,.35,cm());"); };
    m.material.customProgramCacheKey = function () { return "l3nx-coat"; }; m.material.needsUpdate = true;
    /* өсінділер: күміс — инелер, мыс — борпылдақ түйірлер */
    var ag = dep === (window.L3DEP && L3DEP.Ag || "#e2e6e9"), n = NX.lite ? 46 : 110, pos = m.geometry.attributes.position, g = ag ? new T.ConeGeometry(.0035, .05, 4).translate(0, .025, 0) : new T.IcosahedronGeometry(.0075, 0), im = new T.InstancedMesh(g, std(new T.MeshStandardMaterial({ color: C(dep), metalness: ag ? .9 : .45, roughness: ag ? .25 : .75, flatShading: true })), n), o = new T.Object3D(), nr = m.geometry.attributes.normal, v = new T.Vector3(), q = new T.Vector3();
    im.userData.noPick = 1; im.frustumCulled = false; a.grow = { im: im, p: [], k: 0, ag: ag }; for (var i = 0; i < n; i++) { var j = Math.floor(rnd() * pos.count); v.fromBufferAttribute(pos, j); q.fromBufferAttribute(nr, j).add(new T.Vector3(rnd() - .5, rnd() - .5, rnd() - .5)).normalize(); a.grow.p.push({ p: v.clone(), n: q.clone(), d: rnd() * .6, s: .5 + rnd() * 1 }); }
    im.count = 0; m.add(im); st(it).dur = 8;
  };

  /* ================= 5. Тұнба ================= */
  var PT = { curd: { f: 1.15, ts: 3.2, k: 4.5, fall: .16, sz: [.012, .026], bump: .03 }, gel: { f: 1.5, ts: 4.6, k: 3.6, fall: .09, sz: [.014, .03], bump: .022 }, fine: { f: .85, ts: 6.5, k: 9, fall: .05, sz: [.003, .006], bump: .006 }, flake: { f: .8, ts: 6, k: 1.6, fall: .075, sz: [.011, .02], bump: .012 } };
  function ptype(it) { var v = it.view, e = v && v.ev && v.ev.ppt[0], k = e ? e.key : ""; if (e && e.nx) return e.nx; if (/\|OH$/.test(k)) return "gel"; if (/^Pb\|I$/.test(k)) return it.V.maxT >= 70 ? "flake" : "fine"; if (/^Ag\|(Cl|Br|I|SCN)$|\|DMG$|^Cu\|FCN$/.test(k)) return "curd"; return "fine"; }
  NX.ppt = function (it, col) { var s = st(it); it.turb = .05; s.sp = 0; s.tb = 1; s.sk = 0; s.hold = 1.1; s.pc = col; s.re = 1; };
  function partGeo(t) { return t === "flake" ? new T.CylinderGeometry(1, 1, .08, 6) : t === "fine" ? new T.OctahedronGeometry(1, 0) : new T.IcosahedronGeometry(1, 1); }
  function mkPart(it, s) {
    if (s.part && s.part.t === s.pt) { s.part.im.material.color.copy(C(s.pc)); } else { if (s.part) killPart(s); var N = Math.round((s.pt === "fine" ? 170 : 120) * (NX.lite ? .5 : 1)), gl = s.pt === "gel", fl = s.pt === "flake", g = partGeo(s.pt); if (s.pt === "curd") { var pa = g.attributes.position; for (var i = 0; i < pa.count; i++) { var q = 1 + .35 * Math.sin(pa.getX(i) * 9) * Math.cos(pa.getY(i) * 7 + pa.getZ(i) * 5); pa.setXYZ(i, pa.getX(i) * q, pa.getY(i) * q, pa.getZ(i) * q); } }
      var im = new T.InstancedMesh(g, std(new T.MeshStandardMaterial({ color: C(s.pc), roughness: fl ? .18 : gl ? .4 : .9, metalness: fl ? .75 : 0, transparent: gl, opacity: gl ? .55 : 1, envMapIntensity: fl ? 1.8 : .6, flatShading: fl, emissive: C(s.pc), emissiveIntensity: fl ? .12 : .18 })), N); im.instanceMatrix.setUsage(T.DynamicDrawUsage); im.frustumCulled = false; im.userData.noPick = 1; im.renderOrder = 3; it.vm.bub.parent.add(im); s.part = { im: im, t: s.pt, p: [] }; }
    var R = it.vm.P.rad, sc = clamp(R / .3, .5, 1.1), z = PT[s.pt].sz; s.part.p = []; for (var k = 0; k < s.part.im.count; k++) { var e = s.e || _p.set(0, s.lv, 0), d = .4 + rnd() * .8; s.part.p.push({ x: e.x + (rnd() - .5) * R * .4, y: s.lv - .02 - rnd() * .1, z: e.z + (rnd() - .5) * R * .4, vx: (rnd() - .5) * R * 1.9 * d, vy: -rnd() * (s.lv - it.vm.P.yb) * 1.1 * d, vz: (rnd() - .5) * R * 1.9 * d, w: rnd() * 6.3, q: rnd() * 6.3, r: (z[0] + rnd() * (z[1] - z[0])) * sc, b: rnd() * .7, f: .6 + rnd() * .9 }); }
  }
  function killPart(s) { if (!s.part) return; var im = s.part.im; im.parent && im.parent.remove(im); im.geometry.dispose(); im.material.dispose(); s.part = null; }
  var O = new T.Object3D();
  function layer(it, s, h) {
    var vm = it.vm, P = vm.P, t = PT[s.pt]; if (h < .004) { vm.ppt.visible = false; s.hs = 0; return; }
    var y = Math.min(P.yb + h, s.lv - .008), a = [[0, P.yb + .002]], i, p, n0; for (i = 0; i < P.p.length; i++) { p = P.p[i]; if (p[0] > 0 && p[1] <= P.yb + .001) a.push([p[0] - .009, P.yb + .002]); else if (p[1] > P.yb && p[1] < y) a.push([Math.max(0, p[0] - .009), p[1]]); }
    var R = Math.max(.01, l3rat(P.p, y) - .009); a.push([R, y]); n0 = a.length; for (i = 1; i <= 8; i++) a.push([R * (1 - i / 8), y + Math.min(h * .3, .014) * Math.sin(i / 8 * PI / 2)]);
    var g = l3lathe(a, 34), pa = g.attributes.position, b = t.bump * clamp(R / .3, .45, 1) * clamp(h / .05, .2, 1), c = a.length; for (i = 0; i < pa.count; i++) { if (i % c < n0) continue; var x = pa.getX(i), z = pa.getZ(i), q = 1 / R; pa.setY(i, pa.getY(i) + b * (Math.sin(x * 9 * q + s.sd) * Math.sin(z * 8 * q + s.sd * 2) * .6 + Math.sin(x * 19 * q) * Math.sin(z * 17 * q + s.sd) * .4) * (1 - Math.pow(Math.hypot(x, z) * q, 6))); } g.computeVertexNormals();
    var na = g.attributes.normal, L = pa.count - c; for (i = 0; i < c; i++) { _n.set(na.getX(i) + na.getX(L + i), na.getY(i) + na.getY(L + i), na.getZ(i) + na.getZ(L + i)).normalize(); na.setXYZ(i, _n.x, _n.y, _n.z); na.setXYZ(L + i, _n.x, _n.y, _n.z); }
    vm.ppt.geometry.dispose(); vm.ppt.geometry = g; vm.ppt.visible = true; s.hs = h;
    var m = vm.pptM; m.roughness = s.pt === "flake" ? .3 : s.pt === "gel" ? .45 : .95; m.metalness = s.pt === "flake" ? .5 : 0; m.flatShading = s.pt === "flake"; m.envMapIntensity = s.pt === "flake" ? 1.6 : .5; m.transparent = s.pt === "gel"; m.opacity = s.pt === "gel" ? .93 : 1;
  }
  function tickPpt(it, s, dt) {
    var v = it.view, col = v && v.ppt || null, V = it.V, u = it.vm.liqM.userData.u, P = it.vm.P; s.sd = s.sd || rnd() * 9;
    if (col && col !== s.pk) { if (!s.re) NX.ppt(it, col); s.pk = col; }
    if (col && s.re) { s.re = 0; s.pt = ptype(it); s.pc = col; s.on = 1; u.uPc.value.copy(C(col)); u.uKt.value = PT[s.pt].k * (V.type === "tube" ? .8 : 1); if (s.lv - P.yb > .03) mkPart(it, s); if (!s.e) s.e = new T.Vector3(0, s.lv, 0); }
    if (!col) s.pk = null;
    var d = Math.max(.01, s.lv - P.yb), t = PT[s.pt];
    if (col) {
      s.sp = Math.min(1, s.sp + dt / 1.5);
      if (V.stir) { s.tb = Math.min(1, s.tb + dt * 1.5); s.sk = Math.max(0, s.sk - dt * 1.2); s.hold = .6; s.sp = 1; }
      else if (s.hold > 0) s.hold -= dt; else { s.sk = Math.min(1, s.sk + dt / t.ts); s.tb = 1 - ss(.55, 1, s.sk) * 1; }
    } else { s.tb = Math.max(0, s.tb - dt * .8); s.sk = Math.max(0, s.sk - dt * .9); }
    s.clr = s.sk <= 0 ? s.lv + .2 : s.lv + .06 - (d + .06) * ss(0, .95, s.sk);
    var hT = col || s.h > .004 ? Math.min(.42 * d, (.035 + .0042 * V.vol * (P.rad < .2 ? 2 : .8)) * t.f) : 0, h = hT * ss(.05, 1, s.sk); s.h = h;
    if (Math.abs(h - s.hs) > .0025 || (h < .004 && it.vm.ppt.visible)) layer(it, s, h);
    if (col) { it.vm.pptM.color.copy(C(col)); it.vm.pptM.emissive.copy(C(col)).multiplyScalar(.14); it.vm.pptM.emissiveIntensity = 1; }
    u.uTb.value.set(s.tb, s.sp, s.clr); u.uPy.value = h > .01 ? P.yb + h * .9 : -9;
    var pr = s.part; if (!pr) return; var im = pr.im, alive = 0, yL = P.yb + h, dam = Math.exp(-dt * 1.7), lay = s.pt === "flake" ? 1 : 0;
    if (!col) { pr.f = (pr.f == null ? 1 : pr.f) - dt; if (pr.f <= 0) { killPart(s); return; } } else pr.f = 1;
    pr.p.forEach(function (p, k) {
      if (V.stir && s.lv > 0) { p.dead = 0; var an = dt * 5; var cx = p.x * Math.cos(an) - p.z * Math.sin(an); p.z = p.x * Math.sin(an) + p.z * Math.cos(an); p.x = cx; p.vy = (rnd() - .48) * .5; if (p.y < yL + .03) p.vy = .4; }
      if (p.dead) { O.scale.setScalar(0); O.updateMatrix(); im.setMatrixAt(k, O.matrix); return; } alive++;
      p.vx *= dam; p.vz *= dam; p.vy = p.vy * dam - (1 - dam) * t.fall * p.f * 1.0; p.w += dt * (1 + p.f); p.x += (p.vx + Math.sin(p.w) * .02) * dt; p.z += (p.vz + Math.cos(p.w * .9) * .02) * dt; p.y += p.vy * dt;
      var y = clamp(p.y, P.yb + .01, s.lv - p.r), R = Math.max(.005, l3rat(P.p, y) - .012 - p.r), r = Math.hypot(p.x, p.z); if (r > R) { p.x *= R / r; p.z *= R / r; p.vx *= .5; p.vz *= .5; } p.y = y; if (y <= yL + p.r * .5 && s.sk > .02 && !V.stir) { if (s.pt === "fine" || (lay && h > .05 && rnd() < .02) || k % 3 === 0) p.dead = 1; else { p.y = yL - p.r * .15; p.vx = p.vz = 0; p.vy = 0; p.w -= dt * (1 + p.f); O.position.set(p.x, p.y, p.z); if (lay) O.rotation.set(.25 * Math.sin(p.q * 3), p.q, .25 * Math.cos(p.q * 5)); else O.rotation.set(p.q, p.w * .2, 0); O.scale.setScalar(p.r * pr.f); O.updateMatrix(); im.setMatrixAt(k, O.matrix); return; } }
      O.position.set(p.x, p.y, p.z); if (lay) O.rotation.set(p.w * .8, p.q, p.w * .5); else O.rotation.set(p.q, p.w * .2, 0); O.scale.setScalar(p.r * clamp((s.sp * 3 - p.b) * 1.5, 0, 1) * pr.f); O.updateMatrix(); im.setMatrixAt(k, O.matrix);
    });
    im.visible = alive > 0; im.instanceMatrix.needsUpdate = true;
  }

  /* ================= 6. Көпіршік ================= */
  var BM = null;
  function bubMat() { return BM || (BM = std(new T.ShaderMaterial({ transparent: true, depthWrite: false, vertexShader: "varying vec3 vN; varying vec3 vV; void main(){ vec4 m=modelViewMatrix*instanceMatrix*vec4(position,1.); vN=normalize(normalMatrix*mat3(instanceMatrix)*normal); vV=normalize(-m.xyz); gl_Position=projectionMatrix*m; }", fragmentShader: "varying vec3 vN; varying vec3 vV; void main(){ vec3 n=normalize(vN); float d=max(0.,dot(n,normalize(vV))); float r=pow(1.-d,2.2); float h=pow(max(0.,dot(n,normalize(vec3(-.45,.75,.5)))),28.); float h2=pow(max(0.,dot(n,normalize(vec3(.4,-.6,.55)))),10.); vec3 c=mix(vec3(.5,.62,.68),vec3(.97,1.,1.),h+r*.75+h2*.4); gl_FragColor=vec4(c, clamp(.1+r*.72+h+h2*.25,0.,1.)); }" }))); }
  var BN = 190;
  function addB(it, x, y, z, r, k) { var s = st(it), m = NX.lite ? 90 : BN; if (s.bub.length >= m) return; s.bub.push({ x: x, y: y, z: z, r: r, r0: r, v: 0, w: rnd() * 6.3, a: 0, f: 0, k: k || 0 }); }
  function bubIM(it, s) { if (s.im) return s.im; var g = NX.lite ? new T.IcosahedronGeometry(1, 1) : new T.SphereGeometry(1, 12, 9), im = new T.InstancedMesh(g, bubMat(), BN); im.instanceMatrix.setUsage(T.DynamicDrawUsage); im.frustumCulled = false; im.userData.noPick = 1; im.renderOrder = 5; im.count = 0; it.vm.bub.parent.add(im); s.im = im; return im; }
  function sites(a) { if (a.st) return a.st; var pos = a.mesh.geometry.attributes.position, i, o = []; for (i = 0; i < 12; i++) { var j = Math.floor(rnd() * pos.count); o.push({ p: new T.Vector3().fromBufferAttribute(pos, j), t: rnd() * .3, d: .07 + rnd() * .22 }); } return a.st = o; }
  function tickBub(it, s, dt) {
    var V = it.V, P = it.vm.P, lv = s.lv, deep = it.vis.dv > .5, sc = clamp(P.rad / .35, .55, 1.15), act = [];
    if (deep) {
      V.solids.forEach(function (a) { if (a.mesh && a.done && a.life > 0 && !a.gone && !a.sink) act.push(a); });
      if (V.gasT > 0 && act.length) act.forEach(function (a) { if (a.alk) return; a.mesh.updateMatrix(); var q = Math.max(.35, 1 - a.age / a.life); sites(a).forEach(function (e) { e.t -= dt * q; if (e.t <= 0) { e.t = e.d * (.8 + rnd() * .5); _p.copy(e.p).applyMatrix4(a.mesh.matrix); addB(it, _p.x, _p.y, _p.z, (.0035 + rnd() * .0045) * sc * 1.25); } }); });
      else if (V.gasT > 0) { s.acc += dt * 95 * clamp(V.gasT / 1.2, .2, 1) * (NX.lite ? .6 : 1); while (s.acc > 1) { s.acc--; var y = P.yb + .015 + rnd() * rnd() * (lv - P.yb) * .8, r = Math.sqrt(rnd()) * Math.max(.01, l3rat(P.p, y) - .03), a = rnd() * 6.28; addB(it, Math.cos(a) * r, y, Math.sin(a) * r, (.004 + rnd() * .008) * sc); } }
      var tp = V.temp, heated = it.on && it.on.id === "burner" && s.lit;
      if (heated && tp > 45 && tp < 93) { s.ac2 = (s.ac2 || 0) + dt * (4 + (tp - 45) * .35); while (s.ac2 > 1) { s.ac2--; var y2 = P.yb + .01 + rnd() * .05, r2 = Math.max(.01, l3rat(P.p, y2) - .02) * Math.sqrt(rnd()), a2 = rnd() * 6.28; addB(it, Math.cos(a2) * r2, y2, Math.sin(a2) * r2, (.002 + rnd() * .003) * sc, 2); } }
      if (tp >= 93 && heated) { s.ac2 = (s.ac2 || 0) + dt * (tp >= 98 ? 75 : 30) * (NX.lite ? .6 : 1); while (s.ac2 > 1) { s.ac2--; var big = rnd() < .45, a3 = (Math.floor(rnd() * 7) + rnd() * .25) * .9, r3 = Math.max(.01, l3rat(P.p, P.yb + .02) - .05) * (.25 + .65 * ((a3 * 7.3) % 1)); addB(it, Math.cos(a3) * r3, P.yb + .015, Math.sin(a3) * r3, (big ? .013 + rnd() * .014 : .005 + rnd() * .007) * sc, 3); } s.amp = Math.max(s.amp, tp >= 98 ? .05 : .025); }
      if (V.gasT > 0) s.amp = Math.max(s.amp, act.length ? .009 : .02);
    }
    if (!s.bub.length) { if (s.im) s.im.count = 0; return; } var im = bubIM(it, s), n = 0;
    s.bub = s.bub.filter(function (b) {
      b.a += dt; if (!deep) return false;
      if (b.f) { b.f -= dt; b.y = lv + .002; if (b.f <= 0) { if (b.r > .009 && rnd() < .5) ripple(it, b.x, b.z, .02 + b.r); return false; } }
      else {
        if (b.k === 2 && b.a < .5) { b.r = b.r0 * (.4 + b.a * 1.2); } else { var vt = (.28 + b.r * 26) * (b.k === 1 ? .6 : 1); b.v += (vt - b.v) * Math.min(1, dt * 9); b.y += b.v * dt; b.w += dt * 14; b.x += Math.sin(b.w) * b.r * .9 * dt * 8; b.z += Math.cos(b.w * 1.1) * b.r * .9 * dt * 8; b.r = Math.min(b.r0 * 1.9, b.r + b.r0 * dt * 1.5); }
        var R = Math.max(.004, l3rat(P.p, clamp(b.y, P.yb, lv)) - .008 - b.r), q = Math.hypot(b.x, b.z); if (q > R) { b.x *= R / q; b.z *= R / q; }
        if (b.y >= lv - b.r * .6) { if (b.k === 3) { ripple(it, b.x, b.z, .03); return false; } b.f = V.gasT > 0 && !act.length ? .25 + rnd() * .9 : .05 + rnd() * .25; b.x += (b.x / (q || 1)) * rnd() * .04; }
      }
      O.position.set(b.x, b.y, b.z); O.rotation.set(0, 0, 0); var fl = b.r > .014 ? .78 : 1; O.scale.set(b.r, b.r * fl, b.r); O.updateMatrix(); if (n < BN) im.setMatrixAt(n++, O.matrix); return true;
    });
    im.count = n; im.instanceMatrix.needsUpdate = true;
  }

  /* ================= 7. Бу, газ, шыныдағы тамшы ================= */
  var SMK = null, PUF = [];
  function smoke() { if (SMK) return SMK; var c = document.createElement("canvas"); c.width = c.height = 128; var g = c.getContext("2d"), i; for (i = 0; i < 26; i++) { var x = 64 + (rnd() - .5) * 56, y = 64 + (rnd() - .5) * 56, r = 14 + rnd() * 24, q = g.createRadialGradient(x, y, 0, x, y, r); q.addColorStop(0, "rgba(255,255,255,.16)"); q.addColorStop(1, "rgba(255,255,255,0)"); g.fillStyle = q; g.fillRect(0, 0, 128, 128); } g.globalCompositeOperation = "destination-in"; var m = g.createRadialGradient(64, 64, 10, 64, 64, 62); m.addColorStop(0, "rgba(0,0,0,1)"); m.addColorStop(1, "rgba(0,0,0,0)"); g.fillStyle = m; g.fillRect(0, 0, 128, 128); SMK = new T.CanvasTexture(c); return SMK; }
  function puff(sc, x, y, z, o) { if (PUF.length >= (NX.lite ? 18 : 40)) return; var m = new T.Sprite(std(new T.SpriteMaterial({ map: smoke(), color: o.col ? C(o.col) : 0xffffff, transparent: true, opacity: 0, depthWrite: false, rotation: rnd() * 6.3 }))); m.position.set(x, y, z); m.renderOrder = 8; m.userData.noPick = 1; sc.add(m); PUF.push({ m: m, t: 0, l: o.l || 2.2, s: o.s || .16, g: o.g || .3, v: o.v || .28, a: o.a || .3, w: (rnd() - .5) * .8, d: (rnd() - .5) * .06 }); }
  NX.puff = puff;
  function tickPuff(dt) { PUF = PUF.filter(function (p) { p.t += dt; var k = p.t / p.l, sc = p.m.parent; if (k >= 1 || !sc) { sc && sc.remove(p.m); p.m.material.dispose(); return false; } p.m.position.y += p.v * dt * (1 - k * .5); p.m.position.x += (p.d + Math.sin(p.t * 2 + p.w * 9) * .04) * dt; p.m.material.rotation += p.w * dt; var s = p.s + p.g * k; p.m.scale.set(s, s, 1); p.m.material.opacity = p.a * Math.sin(Math.min(1, k * 1.15 + .02) * PI); return true; }); }
  var GCOL = { "NO₂": "#8a3f10", "NO": "#a8632c" };
  function tickGas(it, s, dt, X) {
    var V = it.V, P = it.vm.P, g = it.g.position, tp = V.temp, vol = it.vis.dv > .5;
    if (vol && tp > 62) { s.ps = (s.ps || 0) + dt * (tp > 94 ? 7 : 1.6); if (s.ps > 1) { s.ps = 0; var R = Math.max(.04, l3rat(P.p, P.top) * .6); puff(X.scene, g.x + (rnd() - .5) * R, g.y + P.top - .04, g.z + (rnd() - .5) * R, { s: R * 1.1 + .05, g: .34, a: tp > 94 ? .34 : .15, l: 2.1 + rnd() }); } }
    var gc = V.gasT > 0 && GCOL[V.gn] ? GCOL[V.gn] : V.iod && tp > 60 ? "#7a3fb0" : V.br2 ? "#a8501c" : null, go = gc ? (V.gn === "NO" ? .25 : V.br2 ? .14 : .42) : 0; s.go = (s.go || 0) + (go - (s.go || 0)) * Math.min(1, dt * (go ? .9 : .35));
    if (gc) s.gc = gc;
    if (s.go > .01 || s.gm) {
      if (!s.gm) { var m = new T.Mesh(new T.BufferGeometry(), std(new T.MeshBasicMaterial({ transparent: true, opacity: 0, depthWrite: false, side: T.BackSide }))); m.renderOrder = 4; m.userData.noPick = 1; it.vm.bub.parent.add(m); s.gm = m; s.gl = -1; }
      if (Math.abs(s.gl - s.lv) > .01) { s.gl = s.lv; s.gm.geometry.dispose(); s.gm.geometry = innerGeo(P.p, Math.min(P.top - .04, Math.max(P.yb, s.lv)), P.top - .02, 24); }
      s.gm.material.color.copy(C(s.gc || "#8a3f10")); s.gm.material.opacity = s.go; s.gm.visible = s.go > .01;
      if (gc && s.go > .12 && !V.br2) { s.pg = (s.pg || 0) + dt * 5; if (s.pg > 1) { s.pg = 0; puff(X.scene, g.x + (rnd() - .5) * P.rad * .4, g.y + P.top, g.z, { col: s.gc, s: .12, g: .3, v: .13, a: .5, l: 2.4 }); } }
    }
    /* конденсат: қайнаған кезде шыны ішінде тамшылар */
    var ct = vol && tp > 80 ? 1 : 0; s.cond += (ct - s.cond) * Math.min(1, dt * (ct ? .25 : .06));
    if (s.cond > .03 && it.id !== "evap") {
      if (!s.cd) { var n = NX.lite ? 34 : 80, im = new T.InstancedMesh(new T.SphereGeometry(1, 8, 6), dropMat(C("#eef6fa"), .35), n); im.frustumCulled = false; im.userData.noPick = 1; im.renderOrder = 6; it.vm.bub.parent.add(im); s.cd = { im: im, p: [] }; for (var i = 0; i < n; i++) s.cd.p.push({ a: rnd() * 6.28, h: rnd(), r: .005 + rnd() * rnd() * .011, d: rnd() * .8, v: 0 }); }
      s.cd.p.forEach(function (p, k) { if (p.r > .011 && s.cond > .5 && rnd() < dt * .25) p.v = .05 + rnd() * .08; if (p.v) { p.h -= p.v * dt / Math.max(.1, P.top - s.lv); if (p.h < .02) { p.h = .6 + rnd() * .4; p.v = 0; } } var y = s.lv + .04 + p.h * (P.top - .06 - s.lv), r = l3rat(P.p, y) - .003; O.position.set(Math.cos(p.a) * r, y, Math.sin(p.a) * r); O.rotation.set(0, -p.a, 0); var q = p.r * clamp((s.cond - p.d) * 5, 0, 1) * clamp(P.rad / .3, .6, 1.1); O.scale.set(q * .4, q * (p.v ? 1.5 : 1.05), q); O.updateMatrix(); s.cd.im.setMatrixAt(k, O.matrix); });
      s.cd.im.visible = true; s.cd.im.instanceMatrix.needsUpdate = true;
    } else if (s.cd) s.cd.im.visible = false;
  }

  /* ================= 8. Сілтілік металл су бетінде ================= */
  function tickAlk(it, s, a, dt, X) {
    var m = a.mesh, P = it.vm.P, R = Math.max(.02, l3rat(P.p, s.lv) - .05), b = a.bl, t = a.age || 0, k = a.sym === "K", li = a.sym === "Li";
    if (!b) { var q = rnd() * 6.28; b = a.bl = { x: 0, z: 0, vx: Math.cos(q) * .2, vz: Math.sin(q) * .2, t: 0 }; }
    if (!li && t > .5 && !b.ball) { b.ball = 1; m.geometry.dispose(); m.geometry = new T.SphereGeometry(.042, 18, 14); m.material.roughness = .12; m.material.metalness = .95; m.material.color.copy(C("#e3e6e8")); m.rotation.set(0, 0, 0); }
    b.t -= dt; if (b.t <= 0) { b.t = .12 + rnd() * .3; var an = rnd() * 6.28, f = li ? .12 : k ? .8 : .5; b.vx += Math.cos(an) * f; b.vz += Math.sin(an) * f; } var dm = Math.exp(-dt * 1.6); b.vx *= dm; b.vz *= dm; b.x += b.vx * dt; b.z += b.vz * dt;
    var r = Math.hypot(b.x, b.z); if (r > R) { var nx = b.x / r, nz = b.z / r, d = b.vx * nx + b.vz * nz; b.x = nx * R; b.z = nz * R; if (d > 0) { b.vx -= 1.8 * d * nx; b.vz -= 1.8 * d * nz; } }
    var sc = Math.pow(Math.max(.001, 1 - t / a.life), .4); m.scale.setScalar(sc * (P.rad < .2 ? .65 : 1)); m.position.set(b.x, s.lv + .012 * sc + (b.ball ? Math.sin(now * 31) * .003 : 0), b.z);
    if (s.m < .97 && s.e) s.e.set(b.x, s.lv, b.z);
    b.r = (b.r || 0) - dt; if (b.r <= 0) { b.r = .14; ripple(it, b.x, b.z, .035); }
    for (var i = 0; i < (li ? 1 : 2); i++) if (rnd() < dt * 45) addB(it, b.x + (rnd() - .5) * .07, s.lv - .02 - rnd() * .02, b.z + (rnd() - .5) * .07, .003 + rnd() * .004);
    b.p = (b.p || 0) + dt * (li ? 2 : 6); if (b.p > 1) { b.p = 0; puff(X.scene, it.g.position.x + b.x, it.g.position.y + s.lv + .04, it.g.position.z + b.z, { s: .05, g: .2, a: .3, l: 1.1, v: .3 }); }
    if (!li && rnd() < dt * 14 ) spray(X.scene, it.g.position.x + b.x, it.g.position.y + s.lv + .01, it.g.position.z + b.z, C(WATER), 1, .5);
    if (k) { if (!b.fl) { b.fl = flame(.16, .24, "#b57ddc"); it.vm.bub.parent.add(b.fl); b.lt = new T.PointLight(C("#c08af0"), 0, 1.6); b.fl.add(b.lt); b.lt.position.y = .1; } b.fl.position.set(b.x, s.lv + .005, b.z); var fk = ss(0, .25, t) * ss(a.life, a.life - .7, t); b.fl.scale.set(fk, fk * (.85 + .25 * Math.sin(now * 23)), fk); b.lt.intensity = .8 * fk; b.fl.visible = fk > .02; }
  }
  function alkEnd(a) { if (a.bl && a.bl.fl) { var f = a.bl.fl; f.parent && f.parent.remove(f); f.geometry.dispose(); f.material.dispose(); a.bl.fl = null; } }

  /* ================= 9. Жалын ================= */
  var VS = "varying vec2 vUv; void main(){ vUv=uv; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }", NS2 = "float h1(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);} float n2(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h1(i),h1(i+vec2(1,0)),f.x),mix(h1(i+vec2(0,1)),h1(i+vec2(1,1)),f.x),f.y);} float fb(vec2 p){return n2(p)*.55+n2(p*2.1+3.1)*.3+n2(p*4.3+7.7)*.15;}";
  function shm(fs, col, uv0) { var u = { uT: { value: 0 }, uK: { value: 1 }, uCol: { value: C(col) }, uSeed: { value: rnd() * 40 } }, m = std(new T.ShaderMaterial({ uniforms: u, vertexShader: VS, fragmentShader: "uniform float uT,uK,uSeed; uniform vec3 uCol; varying vec2 vUv;" + NS2 + fs, transparent: true, depthWrite: false, blending: T.AdditiveBlending, side: T.DoubleSide })); return m; }
  var FLS = "void main(){ float y=vUv.y,t=uT+uSeed; float sw=(fb(vec2(y*2.-t*1.6,t*.7))-.5)*.55*y*y; float x=(vUv.x-.5)*2.-sw; float wb=fb(vec2(vUv.x*4.,y*5.-t*4.6))-.5; float w=.62*pow(clamp(y/.18,0.,1.),.55)*pow(1.-clamp((y-.18)/.82,0.,1.),.85)*(1.+wb*.35); float d=abs(x)/max(w,.001); float b=1.-smoothstep(.45,1.,d); float bl=1.-smoothstep(.05,.3,y); vec3 cs=pow(uCol,vec3(.4545)); vec3 c=mix(cs,vec3(1.,.97,.85),.45*(1.-smoothstep(.0,.6,d))*(1.-smoothstep(.2,.8,y))); c=mix(c,vec3(.25,.45,1.),bl*.8); float a=b*smoothstep(0.,.05,y)*(1.-smoothstep(.75,1.,y+wb*.12))*(.75+.5*fb(vec2(vUv.x*6.,y*8.-t*6.5)))*uK; gl_FragColor=vec4(c*a*1.15,a); }";
  var _e = new T.Euler(), _q = new T.Quaternion();
  function flame(w, h, col) { var m = new T.Mesh(new T.PlaneGeometry(w, h).translate(0, h / 2, 0), shm(FLS, col)); m.renderOrder = 7; m.userData.noPick = 1; m.castShadow = false; m.onBeforeRender = function (r, s, cam) { if (m.parent) { m.parent.getWorldQuaternion(_q); _e.setFromQuaternion(_q, "YXZ"); } else _e.set(0, 0, 0); m.getWorldPosition(_v); m.rotation.y = Math.atan2(cam.position.x - _v.x, cam.position.z - _v.z) - _e.y; m.updateMatrixWorld(); m.material.uniforms.uT.value = now; }; return m; }
  NX.flame = flame;
  /* торға тіреліп жайылған жалын және ыдыс түбін орап шығатын тілдер */
  var SPR = "void main(){ vec2 p=(vUv-.5)*2.; float r=length(p), an=atan(p.y,p.x), t=uT+uSeed; float n=fb(vec2(an*2.6+sin(an)*2.,r*3.2-t*3.4)); float m=fb(vec2(an*7.,r*6.-t*5.2)); float e=1.-smoothstep(.35,.98,r+(n-.5)*.75); float a=e*(.35+.9*m)*smoothstep(.0,.2,r+.06)*uK; vec3 c=mix(vec3(.3,.5,1.),pow(uCol,vec3(.4545)),smoothstep(.15,.6,r+(n-.5)*.4)); gl_FragColor=vec4(c*a*.95,a); }";
  var LICK = "void main(){ float an=vUv.x*6.2832,y=vUv.y,t=uT+uSeed; float n=fb(vec2(an*3.+sin(an*2.),y*2.-t*2.6)); float h=.35+.65*n; float a=(1.-smoothstep(h*.35,h,y))*(.4+.8*fb(vec2(an*8.,y*5.-t*5.)))*uK*.62; vec3 c=mix(pow(uCol,vec3(.4545)),vec3(1.,.9,.6),.3*(1.-y)); gl_FragColor=vec4(c*a,a); }";
  var GLOW = "void main(){ float r=length(vUv-.5)*2.; float a=pow(max(0.,1.-r),2.)*uK*(.9+.1*sin(uT*17.)+.06*sin(uT*41.)); gl_FragColor=vec4(pow(uCol,vec3(.4545))*a,a); }";
  var SHIM = "void main(){ float t=uT; float n=fb(vec2(vUv.x*7.+sin(vUv.y*6.-t*2.)*.4,vUv.y*4.-t*1.9)); float a=smoothstep(.5,.75,n)*.085*uK*sin(vUv.x*3.1416)*smoothstep(0.,.15,vUv.y)*(1.-vUv.y); gl_FragColor=vec4(vec3(1.,.97,.9)*a,a); }";
  function burner(it) {
    if (it.bx) return it.bx; var g = it.g, b = it.bx = {}; function ad(m, y, o) { m.position.y = y; m.renderOrder = o || 6; m.userData.noPick = 1; m.castShadow = false; m.visible = false; g.add(m); return m; }
    it.pt.flame.geometry.dispose(); it.pt.flame.geometry = new T.PlaneGeometry(.3, .37).translate(0, .185, 0); it.pt.flame.userData.h = .37;
    b.sp = ad(new T.Mesh(new T.CircleGeometry(.33, 40), shm(SPR, "#ffb547")), .782); b.sp.rotation.x = -PI / 2;
    b.li = ad(new T.Mesh(new T.CylinderGeometry(1, 1, .16, 40, 1, true), shm(LICK, "#ffa23a")), .87, 7);
    b.gl = ad(new T.Mesh(new T.CircleGeometry(1.25, 32), shm(GLOW, "#ff9a3c")), .009, 2); b.gl.rotation.x = -PI / 2;
    b.sh = ad(new T.Mesh(new T.PlaneGeometry(.75, 1.1), shm(SHIM, "#ffffff")), 1.4, 8); return b;
  }
  function tickBurner(it, S, dt, X) {
    var b = burner(it), on = S.burnerLit, k = b.k = clamp((b.k || 0) + (on ? dt * 2.2 : -dt * 4), 0, 1), v = it.load && it.load.vm ? it.load : null, fc = it.pt.fm.color; [b.sp, b.li, b.gl, b.sh].forEach(function (m) { m.visible = k > .01; m.material.uniforms.uT.value = now; });
    if (k <= .01) return; if (v) [it.pt.flame, it.pt.core].forEach(function (f, i) { if (!f) return; var y = f.position.y, h = i ? .2 : .37, mx = Math.max(.1, .772 - y); if (f.scale.y * h > mx) f.scale.y = mx / h * (.94 + .06 * Math.sin(now * 19)); });
    b.sp.material.uniforms.uK.value = k * (v ? .34 : .2); b.sp.material.uniforms.uCol.value.copy(fc); b.gl.material.uniforms.uCol.value.copy(fc); b.gl.material.uniforms.uK.value = .3 * k; it.pt.light.intensity = k * (.5 + .08 * Math.sin(now * 17) + .05 * Math.sin(now * 41)); it.pt.light.distance = 3.4;
    b.li.visible = !!v && k > .3; if (v) { var r = Math.min(.34, l3rat(v.vm.P.p, v.vm.P.yb + .05) + v.vm.P.ro + .012); b.li.scale.set(r, 1, r); b.li.material.uniforms.uK.value = k * .42; } b.sh.visible = !calm && k > .3 && !NX.lite; b.sh.position.y = v ? .8 + v.vm.P.top + .5 : 1.4; b.sh.rotation.y = Math.atan2(X.cam.position.x - it.g.position.x, X.cam.position.z - it.g.position.z); b.sh.material.uniforms.uK.value = k;
  }

  /* ================= 10. Негізгі цикл ================= */
  function tickVessel(it, dt, X) {
    var s = st(it), vm = it.vm, V = it.V, P = vm.P, u = vm.liqM.userData.u; if (!u) return; var v = it.view, i;
    if (it.drain) { it.drain.t += dt; it.vis.dv = it.drain.v * Math.max(0, 1 - it.drain.t / it.drain.d); if (it.vis.dv < .03) it.vis.dv = 0; }
    var lv = it.vis.dv > .02 ? l3level(it.id, it.vis.dv) : P.yb; s.lv = it.vis.dv > .02 ? lv : P.yb; s.lit = X.S.burnerLit; V.maxT = Math.max(V.maxT || 22, V.temp);
    /* түс: ескі → жаңа, құйылған нүктеден тарайды */
    var col = v && v.col || WATER, w = !v || !v.col || (isWater(v.col) && !V.iod), kc = w ? (v && v.col ? .8 : KW) : KC / (1 + .1 * Math.min(6, V.dil || 0)), key = col + "|" + kc.toFixed(2);
    if (key !== s.key) { if (s.key === null || it.vis.dv < .3 || V.vol <= 0) { u.uA.value.copy(C(col)); u.uKa.value = kc; s.m = 1; } else { var f = ss(0, 1, s.m); u.uA.value.lerp(u.uB.value, f); u.uKa.value += (u.uKb.value - u.uKa.value) * f; s.m = 0; } u.uB.value.copy(C(col)); u.uKb.value = kc; s.key = key; u.uUni.value = s.e ? 0 : 1; }
    if (s.m < 1) { s.m = Math.min(1, s.m + dt / (V.stir ? Math.min(.8, s.dur) : s.dur)); if (s.m >= 1) { s.e = null; s.dur = 1.8; } } if (s.e) u.uE.value.copy(s.e); u.uMix.value = s.m >= 1 ? 1 : s.m * (2 - s.m);
    u.uT.value = now; u.uN.value = NX.lite ? 6 : 10;
    /* шайқалу */
    var p = it.g.position, ax = (p.x - s.pp.x) / dt, az = (p.z - s.pp.z) / dt; s.pp.copy(p); if (!calm && dt > 0) { var dx = clamp(ax - s.pv.x, -2, 2), dz = clamp(az - s.pv.z, -2, 2); s.pv.x = ax; s.pv.z = az; var n = 3, h = dt / n; s.sv.x -= dx * 2.2; s.sv.y -= dz * 2.2; for (i = 0; i < n; i++) { s.sv.x += (-150 * s.sl.x - 3.2 * s.sv.x) * h; s.sv.y += (-150 * s.sl.y - 3.2 * s.sv.y) * h; s.sl.x = clamp(s.sl.x + s.sv.x * h, -.45, .45); s.sl.y = clamp(s.sl.y + s.sv.y * h, -.45, .45); } }
    var mx = Math.max(0, P.top - s.lv) / Math.max(.05, s.R || .3) * .8; u.uSl.value.set(clamp(s.sl.x, -mx, mx), clamp(s.sl.y, -mx, mx));
    s.amp *= Math.exp(-dt * 2.4); u.uAmp.value = calm ? 0 : s.amp; s.vo += ((V.stir && it.vis.dv > 2 ? .55 : 0) - s.vo) * Math.min(1, dt * 1.6); u.uVo.value = Math.min(s.vo, (s.lv - P.yb) / Math.max(.05, s.R || .3) * .8);
    for (i = 0; i < 4; i++) { var q = u.uRp.value[i]; if (q.w > 0) { q.z += dt; if (q.z > 2) q.w = 0; } }
    /* еңкейген ыдыс */
    var tl = vm.nx && vm.nx.tl; if (tl) { var rz = it.g.rotation.z, tlt = Math.abs(rz) > .03 && it.vis.dv > .05; tl.visible = tlt; if (tlt) { var U = tl.material.userData.u; tiltPlane(U, vm.nx.smp, l3prof(it.id).vt * it.vis.dv / L3VES[it.id].cap / vm.nx.vmax, rz); var ks = it.drain || s.m >= 1 ? 1 : s.m; U.uA.value.copy(u.uA.value).lerp(u.uB.value, ks); U.uB.value.copy(U.uA.value); if (!it.drain) it.kd = u.uKb.value; U.uKa.value = U.uKb.value = it.kd || u.uKb.value; if (it.drain && it.cd) { U.uA.value.copy(it.cd); U.uB.value.copy(it.cd); } else it.cd = U.uB.value.clone(); U.uT.value = now; U.uPy.value = -9; vm.liq.visible = false; } else if (it.vis.dv > .02) vm.liq.visible = true; }
    tickPpt(it, s, dt); tickBub(it, s, dt); tickGas(it, s, dt, X);
    V.solids.forEach(function (a) {
      if (a.alk && a.done && a.mesh) { if (!a.gone && it.vis.dv > .3) tickAlk(it, s, a, dt, X); else if (a.gone) alkEnd(a); }
      else if (a.mesh && a.done && a.life > 0 && !a.sink && a.ye != null) a.mesh.position.y = a.ye * (.5 + .5 * a.mesh.scale.y) + P.yb * .5 * (1 - a.mesh.scale.y);
      if (a.coat && a.coat.uCo.value < 1) { a.coat.uCo.value = Math.min(1, a.coat.uCo.value + dt / 8); var c = a.coat.uCo.value, G = a.grow; if (G) { G.p.forEach(function (e, k) { O.position.copy(e.p); O.quaternion.setFromUnitVectors(_b.set(0, 1, 0), e.n); O.scale.setScalar(Math.max(0, clamp((c - .15 - e.d) * 3, 0, 1) * e.s)); O.updateMatrix(); G.im.setMatrixAt(k, O.matrix); }); G.im.count = G.p.length; G.im.instanceMatrix.needsUpdate = true; } }
    });
    if (vm.glb && !vm.glb.userData.nx) { vm.glb.userData.nx = 1; vm.glb.traverse(function (o) { if (o.isMesh) { o.material = l3mats().glass; o.castShadow = false; } }); }
    if (NX.org) NX.org(it, s, dt, X);
  }
  /* алғашқы құюда кідіріс болмауы үшін шейдерлерді алдын ала құрастыру */
  function warm(X) {
    var g = new T.Group(), i = new T.Matrix4().makeScale(.001, .001, .001), sg = new T.SphereGeometry(.001, 4, 3), add = function (m) { m.frustumCulled = false; m.userData.noPick = 1; g.add(m); };
    function im(mt) { var q = new T.InstancedMesh(sg, mt, 1); q.setMatrixAt(0, i); add(q); }
    add(new T.Mesh(sg, dropMat(C(WATER), .3))); im(bubMat()); im(dropMat(C(WATER), .3)); im(std(new T.MeshStandardMaterial({ color: 0xffffff }))); im(std(new T.MeshStandardMaterial({ color: 0xffffff, transparent: true, opacity: .5 }))); im(std(new T.MeshStandardMaterial({ color: 0xffffff, flatShading: true })));
    var lg = l3lathe([[0, 0], [.001, 0], [.001, .001], [0, .001]], 6); lg.setAttribute("aT", new T.BufferAttribute(new Float32Array(lg.attributes.position.count), 1)); add(new T.Mesh(lg, liqMat(false))); add(new T.Mesh(lg.clone(), liqMat(true)));
    var sp = new T.Sprite(std(new T.SpriteMaterial({ map: smoke(), transparent: true, opacity: 0, depthWrite: false }))); sp.scale.setScalar(.001); g.add(sp); g.position.set(0, .4, 0); X.scene.add(g); X.tw(.4, function () {}, function () { X.scene.remove(g); });
  }
  var slow = 0, cnt = 0, fps = 0, wS = null;
  NX.tick = function (X, dt) {
    now += dt; if (dt <= 0) return; NX.X = X; var S = X.S; if (wS !== X.scene) { wS = X.scene; try { warm(X); } catch (e) {} }
    /* әлсіз құрылғы: кадр жиілігі төмендесе, жеңіл нұсқа */
    if (!document.hidden) { fps += dt; if (++cnt >= 100) { var a = fps / cnt; cnt = fps = 0; if (a > .03) { if (++slow === 1) NX.lite = 1; else if (slow === 2 && X.ren.getPixelRatio() > 1.1) { X.ren.setPixelRatio(1); S.w = 0; } } } }
    S.items.slice().forEach(function (it) {
      try {
        if (it.vm && it.V) tickVessel(it, dt, X);
        else if (it.id === "burner" && it.pt && it.pt.flame) tickBurner(it, S, dt, X);
        else if (it.kind === "reg") { var b = it.g.userData.bl; if (b) { b.m.castShadow = b.m.receiveShadow = false; var rz = it.g.rotation.z, f = b.frac; if (b.rz !== rz || b.f !== f) { if (Math.abs(rz) < .02) b.u.uPl.value.set(0, 1, 0, .1 + .625 * f); else { BS = BS || samples(BP, .04, .85); tiltPlane(b.u, BS, f * .86, rz); } b.rz = rz; b.f = f; } } }
      } catch (e) { if (!NX.er) { NX.er = 1; console.error("L3NX", e && e.stack); } }
    });
    try { tickStreams(dt, X); tickSpray(dt); tickPuff(dt); if (NX.kit) NX.kit(X, dt, now); } catch (e) { if (!NX.er2) { NX.er2 = 1; console.error("L3NX2", e && e.stack); } }
  };
  NX.reset = function () { ST = []; DR = []; PUF = []; SPD = []; SPR0 = null; };
  NX.h = { C: C, std: std, clamp: clamp, ss: ss, liqMat: liqMat, setProf: setProf, innerGeo: innerGeo, dropMat: dropMat, bubMat: bubMat, shm: shm, FLS: FLS, flame: flame, puff: puff };
  window.L3NX = NX;
  var oR = window.l3buildRoom; if (typeof oR === "function") window.l3buildRoom = function () { NX.reset(); return oR.apply(this, arguments); };
  setTimeout(function () { if (/^#labs\b/.test(location.hash || "") && document.querySelector("#lbp canvas") && typeof window.chbRR === "function") window.chbRR(); }, 0);
})(0);
/* L3NX-END */