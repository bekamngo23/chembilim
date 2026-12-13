/* L3ORG-BEGIN */
/* 3D зертхана: органикалық сапалық реакциялар (L3ORG): реактивтер, evalTube ережелері, күміс айна */
(function () {
  "use strict";
  function boot() {
    if (!window.L3EXP || !window.L3ACTS || !window.L3NX || !window.L3KIT || typeof window.l3def !== "function" || typeof window.evalTube !== "function") { if ((boot.n = (boot.n || 0) + 1) < 400) setTimeout(boot, 60); return; }
    if (window.L3ORG) return; window.L3ORG = 1; init();
  }
  function init() {
    function d(id, n, s, col, ion, why, haz) { l3def(id, { n: n, s: s, col: col, g: "org", t: "sp", ion: ion, why: why, haz: haz ? 1 : 0 }); }
    d("o_glu", "Глюкоза ерітіндісі", "C₆H₁₂O₆", "#eef2f4", "glu", "Альдегидоспирт: көп атомды спирттің де, альдегидтің де реакцияларын береді.");
    d("o_gly", "Глицерин", "C₃H₈O₃", "#eef2f4", "gly", "Көп атомды спирт: Cu(OH)₂ тұнбасын ерітіп, қою көк түсті комплекс береді.");
    d("o_prot", "Ақуыз ерітіндісі", "ақуыз", "#f1eee0", "prot", "Сілтілік ортада Cu²⁺ иондарымен күлгін түс береді (биурет реакциясы), қыздырғанда ұйиды.");
    d("o_star", "Крахмал клейстері", "(C₆H₁₀O₅)ₙ", "#eef0ee", "star", "Йодпен қою көк түс береді; қыздырғанда түсі жоғалып, суытқанда қайта пайда болады.");
    d("o_i2", "Йод ерітіндісі", "I₂ / KI", "#b5621c", "i2", "Крахмалдың сапалық реактиві.");
    d("o_tol", "Толленс реактиві", "[Ag(NH₃)₂]OH", "#eef2f4", "tol", "Альдегидтерді анықтайды: күміс айна береді. Тек қолданар алдында дайындалады: сақтағанда жарылғыш қосылыс түзуі мүмкін.", 1);
    d("o_br2", "Бром суы", "Br₂ (сулы)", "#d9862a", "br2", "Еселі байланысты және фенолды анықтайды. Улы: тартпа шкафта жұмыс істеңіз.", 1);
    d("o_hex", "Гексен-1", "C₆H₁₂", "#eef2f4", "hex", "Еселі байланысы бар көмірсутек: бром суын түссіздендіреді. Суда ерімейді, сондықтан қоспаны шайқау керек.", 1);
    d("o_phen", "Фенол ерітіндісі", "C₆H₅OH", "#f2ebe6", "phen", "FeCl₃-пен күлгін түс, бром суымен ақ тұнба береді. Теріні күйдіреді.", 1);

    /* Толленс реактиві сілтілі (аммиакты) */
    var A0 = window.l3add; if (typeof A0 === "function") window.l3add = function (V, r) { var o = A0.apply(this, arguments); if (o && o.ok && r && r.ion === "tol") V.T.NH3s += 1; return o; };
    var E0 = window.evalTube;
    window.evalTube = function (T) {
      var ev = E0.apply(this, arguments), s = T.sp; if (!s || !(s.glu || s.gly || s.prot || s.star || s.i2 || s.tol || s.br2 || s.hex || s.phen)) return ev;
      var al = T.OHs + .6 * T.NH3s, base = al > T.Hs, strong = T.OHs > T.Hs, cu = T.cats.indexOf("Cu") >= 0, ag = T.cats.indexOf("Ag") >= 0, fe = T.cats.indexOf("Fe3") >= 0, I = T.ans.indexOf("I") >= 0;
      var OB = { biuret: "Ерітінді күлгін түске боялды.", gluc: "Көк тұнба еріп, қою көк ерітінді түзілді.", glyc: "Көк тұнба еріп, қою көк ерітінді түзілді.", mir: "Ыдыс қабырғасы жылтыр күміс қабатпен қапталды.", i2oh: "Йодтың түсі жоғалды.", hex: "Бром суының түсі жоғалды.", broh: "Бром суының түсі жоғалды.", bri: "Ерітінді қоңыр түске боялды.", phfe: "Ерітінді күлгін түске боялды.", tbp: "Бром суының түсі жоғалып, ақ тұнба түсті." };
      ev.obs = []; function rx(k, e, t) { ev.rx["org:" + k] = { eq: e, text: t }; if (OB[k]) ev.obs.push(OB[k]); }
      function drop(k) { ev.ppt = ev.ppt.filter(function (p) { return p.key !== k; }); if (!T.seen || !T.seen[k]) delete ev.rx["ppt:" + k]; }
      function add(k, col, name, f, nx) { ev.ppt.push({ key: k, col: col, name: name, f: f, nx: nx }); }
      /* Cu(OH)₂ негізіндегі реакциялар */
      if (cu && strong) {
        if (s.prot) { drop("Cu|OH"); ev.liq = "#7d3fae"; rx("biuret", "", "биурет реакциясы: сілтілік ортада Cu²⁺ ақуыздың пептидтік байланыстарымен күлгін комплекс түзеді"); }
        else if (s.glu) {
          drop("Cu|OH"); if (T.hot) s._cu = 1;
          if (s._cu) { add("Cu|Cu2O", "#b5401f", "мыс(I) оксиді (кірпіш қызыл)", "Cu_2O", "fine"); ev.liq = null; rx("cu2o", "C_6H_{12}O_6 + 2Cu(OH)_2 → C_6H_{12}O_7 + Cu_2O↓ + 2H_2O", "альдегид тобы Cu²⁺ ионын тотықсыздандырды: кірпіш қызыл Cu₂O тұнбасы түзілді"); }
          else { ev.liq = "#2346bd"; rx("gluc", "", "глюкоза көп атомды спирт ретінде Cu(OH)₂ тұнбасын ерітіп, қою көк комплекс берді. Енді қыздырыңыз"); }
        }
        else if (s.gly) { drop("Cu|OH"); ev.liq = "#1f3fb0"; rx("glyc", "Cu(OH)_2 + 2C_3H_8O_3 → Cu(C_3H_7O_3)_2 + 2H_2O", "глицерин Cu(OH)₂ тұнбасын ерітті: қою көк мыс(II) глицераты"); }
      }
      /* күміс айна */
      var tol = s.tol && al >= T.Hs && T.ans.indexOf("Cl") < 0 || ag && T.NH3s >= 1 && base && T.ans.indexOf("Cl") < 0;
      if (tol && s.glu && T.hot) T._mir = 1;
      if (T._mir) { ev.flags.mir = 1; if (!ev.ppt.length) ev.liq = "#d3d6d6"; rx("mir", "C_6H_{12}O_6 + 2[Ag(NH_3)_2]OH → C_6H_{11}O_7NH_4 + 2Ag↓ + 3NH_3 + H_2O", "күміс айна реакциясы: альдегид тобы күмісті тотықсыздандырып, ол ыдыс қабырғасына қонды"); }
      /* йод пен крахмал */
      if (s.i2) {
        if (strong) { ev.liq = ev.liq || null; rx("i2oh", "I_2 + 2OH^{-} → I^{-} + IO^{-} + H_2O", "сілтіде йод әрекеттесіп кетеді, түс жоғалады"); }
        else if (s.star) { if (T.hot) { ev.liq = "#e8d9a2"; T.sp._ih = 1; } else ev.liq = "#1a2260"; ev.obs.push(T.hot ? "Қыздырғанда көк түс жоғалды." : "Ерітінді қою көк түске боялды."); rx("star", "", "йод молекулалары крахмал (амилоза) шиыршығының ішіне еніп, қою көк қосылыс береді"); if (T.hot) rx("starh", "", "қыздырғанда йод шиыршықтан шығып, көк түс жоғалады; суытқанда қайта пайда болады"); }
        else ev.liq = ev.liq || "#b5621c";
      }
      /* бром суы */
      if (s.br2) {
        if (s.phen && !strong) { add("C|TBP", "#f6f4ec", "2,4,6-трибромфенол (ақ)", "C_6H_2Br_3OH", "curd"); rx("tbp", "C_6H_5OH + 3Br_2 → C_6H_2Br_3OH↓ + 3HBr", "фенол бром суын түссіздендіріп, ақ тұнба береді"); }
        else if (s.hex) rx("hex", "C_6H_{12} + Br_2 → C_6H_{12}Br_2", "еселі байланысқа бром қосылды: қызғылт сары түс жоғалды (1,2-дибромгексан)");
        else if (strong) rx("broh", "Br_2 + 2OH^{-} → Br^{-} + BrO^{-} + H_2O", "сілтіде бром әрекеттесіп, түс жоғалады");
        else if (I) { ev.liq = "#8a4510"; rx("bri", "Br_2 + 2I^{-} → I_2 + 2Br^{-}", "бром йодты ығыстырып шығарды: ерітінді қоңыр түсті болды"); }
        else ev.liq = ev.liq || "#d9862a";
      }
      /* фенол */
      if (s.phen && fe && !base) { ev.liq = "#5a2a8c"; rx("phfe", "6C_6H_5OH + Fe^{3+} → [Fe(C_6H_5O)_6]^{3-} + 6H^{+}", "фенолдың сапалық реакциясы: күлгін комплекс"); }
      /* ақуыздың ұюы */
      if (s.prot && !(cu && strong)) { if (T.hot) s._den = 1; if (s._den) { add("N|prot", "#f3f1e8", "ұйыған ақуыз", "ақуыз", "curd"); rx("den", "", "ақуыз қыздырғанда денатурацияланып, ұйыды. Бұл өзгеріс қайтымсыз"); } }
      return ev;
    };

    /* ================= күміс айна: ыдыс қабырғасындағы қабат ================= */
    L3NX.org = function (it, s, dt) {
      var V = it.V; if (!s.mr) { if (!V.T || !V.T._mir || it.vis.dv < .3) return; s.mr = { V: V, f: 0, m: null }; }
      var r = s.mr, T = window.THREE, P = it.vm.P; if (r.V !== V || (V.vol <= 0 && !V.T._mir && V.added && !V.added.length)) { if (r.m) { r.m.parent.remove(r.m); r.m.geometry.dispose(); r.m.material.dispose(); } s.mr = null; return; }
      if (!r.m) { var H = L3NX.h, a = [], i, y1 = Math.min(P.top - .05, s.lv + .015), y0 = P.yb + .004, n = 22; a.push([0, y0]); for (i = 0; i <= n; i++) { var y = y0 + (y1 - y0) * i / n; a.push([Math.max(.004, l3rat(P.p, y) - .0025), y]); } r.m = new T.Mesh(l3lathe(a, 40), H.std(new T.MeshStandardMaterial({ color: H.C("#e6e9ea"), metalness: .85, roughness: .1, envMapIntensity: 1.5, transparent: true, opacity: 0, side: T.DoubleSide }))); r.m.renderOrder = 3; r.m.userData.noPick = 1; r.m.castShadow = false;
        r.m.material.onBeforeCompile = function (sh) { sh.uniforms.uF = r.u = { value: 0 }; sh.vertexShader = sh.vertexShader.replace("#include <common>", "#include <common>\nvarying vec3 vMp;").replace("#include <begin_vertex>", "#include <begin_vertex>\nvMp=position;"); sh.fragmentShader = sh.fragmentShader.replace("#include <common>", "#include <common>\nuniform float uF; varying vec3 vMp; float mh(vec3 p){return fract(sin(dot(floor(p),vec3(12.98,78.23,37.71)))*43758.5);} float mn(vec3 x){vec3 i=floor(x),f=fract(x);f=f*f*(3.-2.*f);return mix(mix(mix(mh(i),mh(i+vec3(1,0,0)),f.x),mix(mh(i+vec3(0,1,0)),mh(i+vec3(1,1,0)),f.x),f.y),mix(mix(mh(i+vec3(0,0,1)),mh(i+vec3(1,0,1)),f.x),mix(mh(i+vec3(0,1,1)),mh(i+vec3(1,1,1)),f.x),f.y),f.z);}").replace("#include <color_fragment>", "#include <color_fragment>\n{ float n=mn(vMp*16.)*.65+mn(vMp*41.)*.35; float g=smoothstep(n*.8,n*.8+.28,uF*1.12); diffuseColor.a=g*.97; diffuseColor.rgb*=mix(.42,1.,smoothstep(.25,.9,uF)); }").replace("#include <opaque_fragment>", "{ float b=.16+.5*pow(abs(sin(normal.x*2.5+.55)),7.)+.3*pow(abs(cos(normal.x*4.1-.4)),14.); outgoingLight+=vec3(.86,.89,.9)*b*(.75+.25*normal.y)*smoothstep(.3,.95,uF); }\n#include <opaque_fragment>"); };
        r.m.material.customProgramCacheKey = function () { return "l3org-mir"; }; it.vm.bub.parent.add(r.m); }
      if (r.f < 1) { r.f = Math.min(1, r.f + dt / 7); } if (r.u) r.u.value = r.f;
    };

    /* ================= тәжірибелер ================= */
    function has(k) { return function (S) { return l3any(S, function (V, v) { return v.ev.rx["org:" + k]; }); }; }
    function sp(k) { return function (S) { return l3any(S, function (V) { return V.T.sp[k]; }); }; }
    L3EXP.push(
      { id: "mirror", t: "Күміс айна реакциясы", items: [["v", "tube"], ["t", "burner"], ["r", "o_tol"], ["r", "o_glu"]], why: "Глюкозаның альдегид тобы күміс(I) аммиакатын металл күміске дейін тотықсыздандырады. Күміс таза шыны қабырғасына жұқа жылтыр қабат болып қонады.", steps: [["Сынауыққа Толленс реактивін құйыңыз", sp("tol")], ["Глюкоза ерітіндісін қосыңыз", sp("glu")], ["Қыздырыңыз: шам жағып, сынауықты үстіне қойыңыз", has("mir")]] },
      { id: "fehl", t: "Глюкоза және Cu(OH)₂: екі түрлі реакция", items: [["v", "tube"], ["t", "burner"], ["r", "c_Cu"], ["r", "NaOH"], ["r", "o_glu"]], why: "Суықта глюкоза көп атомды спирт сияқты Cu(OH)₂-ні ерітіп, қою көк ерітінді береді. Қыздырғанда альдегид тобы Cu²⁺-ні Cu⁺-ге дейін тотықсыздандырып, кірпіш қызыл Cu₂O түзіледі.", steps: [["Cu²⁺ ерітіндісіне NaOH қосып, көк тұнба алыңыз", function (S) { return l3any(S, function (V, v) { return V.T.cats.indexOf("Cu") >= 0 && V.T.OHs > 0; }); }], ["Глюкоза қосыңыз: тұнба ериді", function (S) { return has("gluc")(S) || has("cu2o")(S); }], ["Қыздырыңыз: кірпіш қызыл тұнба", has("cu2o")]] },
      { id: "starch", t: "Крахмал мен йод", items: [["v", "tube"], ["t", "burner"], ["r", "o_star"], ["r", "o_i2"]], why: "Йод амилоза шиыршығының ішіне еніп, көк түсті қосылыс береді. Қыздырғанда шиыршық бұзылып, түс жоғалады, суытқанда қайтып келеді.", steps: [["Крахмал клейстерін құйыңыз", sp("star")], ["Йод ерітіндісін тамшылатыңыз: көк түс", has("star")], ["Қыздырып, түстің жоғалғанын көріңіз", sp("_ih")], ["Суытыңыз: көк түс қайта пайда болады", function (S) { return l3any(S, function (V) { return V.T.sp._ih && !V.T.hot; }); }]] },
      { id: "phenol", t: "Фенолды екі реактивпен анықтау", items: [["v", "tube"], ["v", "tube"], ["r", "o_phen"], ["r", "c_Fe3"], ["r", "o_br2"]], why: "Фенол Fe³⁺ иондарымен күлгін комплекс береді, ал бром суымен ақ түсті 2,4,6-трибромфенол тұнбасын түзеді.", steps: [["Бірінші сынауықта фенол мен Fe³⁺ ерітіндісін араластырыңыз: күлгін түс", has("phfe")], ["Екінші сынауықта фенолға бром суын қосыңыз: ақ тұнба", has("tbp")]] },
      { id: "biuret", t: "Ақуыз: биурет реакциясы және ұю", items: [["v", "tube"], ["v", "tube"], ["t", "burner"], ["r", "o_prot"], ["r", "NaOH"], ["r", "c_Cu"]], why: "Пептидтік байланыстар сілтілік ортада Cu²⁺-мен күлгін комплекс береді. Қыздырғанда ақуыздың кеңістіктік құрылымы бұзылып, ол ұйиды.", steps: [["Бірінші сынауықта ақуызға NaOH пен Cu²⁺ қосыңыз: күлгін түс", has("biuret")], ["Екінші сынауықта ақуызды қыздырыңыз: ақ ұйынды", has("den")]] },
      { id: "alkene", t: "Бром суы: еселі байланысты анықтау", items: [["v", "tube"], ["r", "o_br2"], ["r", "o_hex"]], why: "Бром еселі байланысқа қосылады (электрофилді қосылу), сондықтан бром суының түсі жоғалады. Қаныққан көмірсутек бұл жағдайда түссіздендірмейді.", steps: [["Сынауыққа бром суын құйыңыз", sp("br2")], ["Гексен-1 қосыңыз: түс жоғалады", has("hex")]] }
    );
    L3ACTS.mirror = [[{ p: "o_tol" }], [{ p: "o_glu" }], [{ lit: 1 }, { heat: 1 }]];
    L3ACTS.fehl = [[{ p: "c_Cu" }, { p: "NaOH" }], [{ p: "o_glu" }], [{ lit: 1 }, { heat: 1 }]];
    L3ACTS.starch = [[{ p: "o_star" }], [{ d: "o_i2", n: 1 }], [{ lit: 1 }, { heat: 1 }], [{ cool: 1 }]];
    L3ACTS.alkene = [[{ p: "o_br2" }], [{ p: "o_hex" }]];
    try { var A = window.L3APP; if (A && A.refresh) A.refresh(); } catch (e) {}
  }
  boot();
})();
/* L3ORG-END */