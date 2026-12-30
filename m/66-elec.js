/* ELEC-BEGIN */
/* chembilim · V296: «Электрохимия» жинағы (физикалық химия): f11 жартылай реакция, f12 Нернст теңдеуі, f13 коррозия, f14 ток көздері.
   Бар сабақтармен бірге (f5 гальваникалық элемент, f6 электролиз) 6 сабақтық тізбек.
   VIZ.ec_t1…ec_t5 — үш деңгейлі тапсырма: көрініс (макро) → бөлшек (микро) → теңдеу (символ). VIZ.ec_h, ec_n, ec_c, ec_b — интерактивтер.
   E° мәндері: CRC Handbook, 25 °C, екі таңбаға дейін дөңгелектелген (сайттағы кернеу қатарымен бірдей). Суреттер — схема. */
(function boot(n) {
  if (window.CHB_ELECTRO) return;
  if (typeof CRS === "undefined" || !CRS.phys || !CRS.phys.L || typeof VIZ === "undefined" || !window.CHB_PHASE || !CRS.phys.L.some(function (l) { return l.id === "f10"; })) { if ((n || 0) < 400) setTimeout(function () { boot((n || 0) + 1); }, 50); return; }
  window.CHB_ELECTRO = 1;
  function c(v, d) { return v.toFixed(d).replace(".", ",").replace(/^-/, "−"); }
  function calm() { return window.REDUCED || (window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches); }
  function lg(x) { return Math.log(x) / Math.LN10; }
  function shuf(a) { a = a.slice(); for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)), t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
  function vis(el) { var r = el.getBoundingClientRect(); return r.bottom > 0 && r.top < innerHeight; }

  /* ================= Суреттер ================= */
  var MET = { Zn: "#aab6bf", Cu: "#c8764a", Fe: "#7d8790", Ag: "#d6dde2", C: "#4a525a", Pb: "#66707c", Al: "#c3ccd4", Mg: "#d3d9dd" };
  function ar(x1, y1, x2, y2, k) { var a = Math.atan2(y2 - y1, x2 - x1), h = 7; function p(d) { return (x2 - h * Math.cos(a + d)).toFixed(1) + " " + (y2 - h * Math.sin(a + d)).toFixed(1); } return '<path class="ec-ar ' + (k || "") + '" d="M' + x1 + " " + y1 + "L" + x2 + " " + y2 + "M" + p(.5) + "L" + x2 + " " + y2 + "L" + p(-.5) + '"/>'; }
  function ion(x, y, t, k, r) { return '<circle class="ec-i ' + (/⁻/.test(t) ? "n" : k || "") + '" cx="' + x + '" cy="' + y + '" r="' + (r || 15) + '"/><text class="ec-it" x="' + x + '" y="' + (y + 4) + '">' + t + "</text>"; }
  function el(x, y) { return '<circle class="ec-e" cx="' + x + '" cy="' + y + '" r="8"/><text class="ec-et" x="' + x + '" y="' + (y + 4) + '">e⁻</text>'; }
  /* микро: сол жақта металл торы, оң жақта ерітінді. o: m металл, a [ион, бағыт out/in], e up/down/sol, g газ, w судың қосымша жазуы */
  function mic(o) {
    if (typeof o === "string") return o;
    var s = '<rect class="ec-w" x="78" y="0" width="142" height="140"/><rect x="0" y="0" width="78" height="140" fill="' + (MET[o.m] || "#8a949c") + '"/>', i, j;
    for (i = 0; i < 3; i++) for (j = 0; j < 5; j++) if (!(o.a && o.a[1] === "out" && i === 2 && j === 1)) s += '<circle class="ec-at" cx="' + (14 + i * 25) + '" cy="' + (14 + j * 28) + '" r="11"/>';
    s += '<text class="ec-mt" x="39" y="134">' + (o.n || o.m) + "</text>";
    if (o.a) s += o.a[1] === "out" ? ar(84, 42, 128, 42, "h") + ion(150, 42, o.a[0], "p", 18) : ion(170, 42, o.a[0], "p", 18) + ar(148, 42, 88, 42, "h");
    if (o.g) s += '<circle class="ec-g" cx="104" cy="92" r="15"/><text class="ec-it" x="104" y="96">' + o.g + "</text>" + ar(104, 74, 104, 58, "") + (o.r ? ion(172, 98, o.r, o.rk || "n", 19) + ar(150, 98, 123, 96, "") : "");
    if (o.e === "up") s += el(39, 70) + ar(39, 58, 39, 14, "e"); if (o.e === "down") s += el(39, 26) + ar(39, 38, 39, 84, "e"); if (o.e === "sol") s += el(112, 116) + ar(124, 116, 196, 116, "e");
    return '<svg viewBox="0 0 220 140" aria-hidden="true">' + s + "</svg>";
  }
  /* макро: стақан. o: s ерітінді түсі, m металл, d қабат түсі, b көпіршік */
  function mac(o) {
    if (typeof o === "string") return o;
    var s = '<path class="ec-gl" d="M40 18V118Q40 126 48 126H152Q160 126 160 118V18"/><rect x="42" y="46" width="116" height="78" rx="6" fill="' + (o.s || "#dbe9ef") + '" opacity=".8"/>';
    if (o.m) s += '<rect x="86" y="8" width="28" height="104" rx="3" fill="' + MET[o.m] + '"/>'; if (o.d) s += '<path d="M83 48q-5 8 0 16q-6 9 0 18q-5 10 1 20q-3 8 4 12h24q7-4 4-12q6-10 1-20q6-9 0-18q5-8 0-16z" fill="' + o.d + '" opacity=".95"/>';
    if (o.b) for (var i = 0; i < 9; i++) s += '<circle class="ec-bb" cx="' + (78 + i * 37 % 46) + '" cy="' + (52 + i * 23 % 58) + '" r="' + (2.5 + i % 3) + '"/>';
    return '<svg viewBox="0 0 200 134" aria-hidden="true">' + s + "</svg>";
  }

  /* ================= Үш деңгейлі тапсырма ================= */
  var Z = "Zn → Zn²⁺ + 2e⁻", Q = "Cu²⁺ + 2e⁻ → Cu";
  /* әр жазба: [көрініс мәтіні, макро сурет, [дұрыс микро, қате, қате], [дұрыс теңдеу, қате, қате], түсіндірме] */
  var TRI = {
    ec_t1: ["Жартылай реакциялар", [
      ["Мырыш пластинасын көк CuSO₄ ерітіндісіне салдық. Пластина қызыл-қоңыр қабатпен қапталды. Осы қабат қалай пайда болды?", { s: "#7fb7e6", m: "Zn", d: "#a8552f" }, [{ m: "Zn", a: ["Cu²⁺", "in"], e: "down" }, { m: "Zn", a: ["Cu²⁺", "out"], e: "up" }, { m: "Zn", a: ["SO₄²⁻", "in"], e: "sol" }], [Q, "Cu → Cu²⁺ + 2e⁻", "SO₄²⁻ → SO₂ + O₂ + 2e⁻"], "Ерітіндідегі Cu²⁺ ионы металл бетіндегі электрондарды қабылдап, мыс атомына айналады. Бұл — тотықсыздану."],
      ["Сол ыдыстағы мырыш пластинасы уақыт өте жұқарды. Оның атомдарына не болды?", { s: "#cfe3ef", m: "Zn", d: "#a8552f" }, [{ m: "Zn", a: ["Zn²⁺", "out"], e: "down" }, { m: "Zn", a: ["Zn²⁺", "in"], e: "down" }, { m: "Zn", a: ["Zn²⁺", "out"], e: "sol" }], [Z, "Zn²⁺ + 2e⁻ → Zn", "Zn + 2e⁻ → Zn²⁺"], "Мырыш атомы екі электронын металда қалдырып, ион болып ерітіндіге шығады. Электрон ерітіндіде жүзбейді, металл арқылы қозғалады."],
      ["Мырышты сұйытылған HCl-ға салдық, бетінен түссіз газ көпіршіктері бөлінді. Бұл қандай газ?", { m: "Zn", b: 1 }, [{ m: "Zn", g: "H₂", r: "H⁺", rk: "p", e: "down" }, { m: "Zn", g: "Cl₂", r: "Cl⁻", e: "up" }, { m: "Zn", g: "O₂", r: "H₂O", e: "up" }], ["2H⁺ + 2e⁻ → H₂", "2Cl⁻ → Cl₂ + 2e⁻", "2H₂O → O₂ + 4H⁺ + 4e⁻"], "H⁺ иондары мырыштан қалған электрондарды қабылдап, сутек молекуласын түзеді."],
      ["Күміс сымды CuSO₄ ерітіндісіне салдық. Ештеңе өзгермеді. Неге?", { s: "#7fb7e6", m: "Ag" }, [{ m: "Ag" }, { m: "Ag", a: ["Cu²⁺", "in"], e: "down" }, { m: "Ag", a: ["Ag⁺", "out"], e: "down" }], ["E° = 0,34 − 0,80 < 0: реакция өздігінен жүрмейді", "Cu²⁺ + 2Ag → Cu + 2Ag⁺", "Ag⁺ + e⁻ → Ag"], "Күмістің потенциалы (+0,80 В) мыстікінен (+0,34 В) жоғары. Ол электронын Cu²⁺-ге бермейді."]]],
    ec_t2: ["Гальваникалық элемент", [
      ["Даниэль–Якоби элементінде анод пластинасының массасы азаяды. Анодта не жүреді?", { m: "Zn" }, [{ m: "Zn", a: ["Zn²⁺", "out"], e: "up" }, { m: "Zn", a: ["Zn²⁺", "in"], e: "down" }, { m: "Zn", a: ["Zn²⁺", "out"], e: "sol" }], [Z, "Zn²⁺ + 2e⁻ → Zn", Q], "Мырыш тотығады: ион ерітіндіге шығады, электрон сым арқылы кетеді."],
      ["Мыс пластинасы ауырлады, ал ерітіндінің көк түсі әлсіреді. Катодта не жүреді?", { s: "#a9cfec", m: "Cu", d: "#d08457" }, [{ m: "Cu", a: ["Cu²⁺", "in"], e: "down" }, { m: "Cu", a: ["Cu²⁺", "out"], e: "up" }, { m: "Cu", a: ["Zn²⁺", "in"], e: "down" }], [Q, "Cu → Cu²⁺ + 2e⁻", "Zn²⁺ + 2e⁻ → Zn"], "Электрон сыммен келеді, Cu²⁺ оны қабылдап, пластинаға қонады. Көк түсті беретін Cu²⁺ азаяды."],
      ["Тұз көпірін алып тастағанда вольтметр бірден нөлге түсті. Анод жағында не болады?", { m: "Zn" }, [{ m: "Zn", a: ["Zn²⁺", "out"], n: "Zn · артық +" }, { m: "Zn", a: ["Zn²⁺", "out"], e: "sol", n: "Zn" }, { m: "Zn", a: ["Cu²⁺", "in"], e: "down" }], ["Анод жағында оң, катод жағында теріс заряд жиналып, ток тоқтайды", "Электрондар тұз көпірі арқылы жүре алмай қалады", "Мырыш таусылып қалады"], "Тұз көпірімен электрон емес, иондар жүреді. Олар екі ерітіндінің зарядын теңестіреді."]]],
    ec_t3: ["Электролиз", [
      ["CuCl₂ ерітіндісін графит электродтармен электролиздегенде катод қызыл-қоңыр болды. Неге?", { s: "#8fd0c6", m: "C", d: "#c8764a" }, [{ m: "C", a: ["Cu²⁺", "in"], e: "down" }, { m: "C", a: ["Cu²⁺", "out"], e: "up" }, { m: "C", g: "Cl₂", r: "Cl⁻", e: "up" }], [Q, "Cu → Cu²⁺ + 2e⁻", "2Cl⁻ → Cl₂ + 2e⁻"], "Ток көзі катодқа электрон береді, Cu²⁺ оны қабылдап, мыс болып қонады."],
      ["Сол электролизде анодтан сарғыш-жасыл, өткір иісті газ шықты.", { s: "#8fd0c6", m: "C", b: 1 }, [{ m: "C", g: "Cl₂", r: "Cl⁻", e: "up" }, { m: "C", g: "Cl₂", r: "Cl⁻", e: "down" }, { m: "C", g: "H₂", r: "H⁺", rk: "p", e: "down" }], ["2Cl⁻ → Cl₂ + 2e⁻", "Cl₂ + 2e⁻ → 2Cl⁻", "2H⁺ + 2e⁻ → H₂"], "Хлорид-ион электронын анодқа береді: тотығу. Электрон анодтан ток көзіне қарай кетеді."],
      ["NaCl ерітіндісінде катодтан түссіз газ шықты, маңына тамызған фенолфталеин қызарды.", { m: "C", b: 1, s: "#f0b9d3" }, [{ m: "C", g: "H₂", r: "H₂O", e: "down" }, { m: "C", a: ["Na⁺", "in"], e: "down" }, { m: "C", g: "O₂", r: "H₂O", e: "up" }], ["2H₂O + 2e⁻ → H₂ + 2OH⁻", "Na⁺ + e⁻ → Na", "2H₂O → O₂ + 4H⁺ + 4e⁻"], "Натрий ионы суда тотықсызданбайды, су молекуласы тотықсызданады. Түзілген OH⁻ индикаторды қызартады."],
      ["Мысты тазартуда таза емес мыс анод ериді, ал таза мыс катодта жиналады. Анодта не жүреді?", { s: "#7fb7e6", m: "Cu" }, [{ m: "Cu", a: ["Cu²⁺", "out"], e: "up" }, { m: "Cu", a: ["Cu²⁺", "in"], e: "down" }, { m: "Cu", g: "O₂", r: "H₂O", e: "up" }], ["Cu → Cu²⁺ + 2e⁻", Q, "2H₂O → O₂ + 4H⁺ + 4e⁻"], "Еритін анодта судан бұрын мыстың өзі тотығады."]]],
    ec_t4: ["Коррозия", [
      ["Темір шеге дымқыл ауада тоттанды. Темір беті алдымен қалай бүлінеді?", { m: "Fe", d: "#a65a2c" }, [{ m: "Fe", a: ["Fe²⁺", "out"], e: "up" }, { m: "Fe", a: ["Fe³⁺", "in"], e: "down" }, { m: "Fe", a: ["Fe²⁺", "out"], e: "sol" }], ["Fe → Fe²⁺ + 2e⁻", "Fe³⁺ + 3e⁻ → Fe", "Fe + 2e⁻ → Fe²⁺"], "Темірдің бір бөлігі анод болады: Fe²⁺ су қабатына өтеді, электрон металл ішімен басқа жерге кетеді."],
      ["Су тамшысының шетінде, ауаға жақын жерде электрондарды не қабылдайды?", { m: "Fe" }, [{ m: "Fe", g: "OH⁻", r: "O₂", e: "down" }, { m: "Fe", g: "O₂", r: "OH⁻", e: "up" }, { m: "Fe", a: ["Fe²⁺", "in"], e: "down" }], ["O₂ + 2H₂O + 4e⁻ → 4OH⁻", "4OH⁻ → O₂ + 2H₂O + 4e⁻", "Fe²⁺ + 2e⁻ → Fe"], "Ауадан еріген оттек катодтық жерде тотықсызданады."],
      ["Мырышталған темір сызылды, бірақ тоттанбады. Неге?", { m: "Zn" }, [{ m: "Zn", a: ["Zn²⁺", "out"], e: "up" }, { m: "Fe", a: ["Fe²⁺", "out"], e: "up" }, { m: "Zn", a: ["Zn²⁺", "in"], e: "down" }], [Z, "Fe → Fe²⁺ + 2e⁻", "Zn²⁺ + Fe → Zn + Fe²⁺"], "Мырыштың потенциалы төмен (−0,76 < −0,44 В), сондықтан анод болып мырыш ериді, темір қорғалады."]]],
    ec_t5: ["Ток көздері", [
      ["Телефон жұмыс істеп тұр (разряд). Графит электродында не болады?", { m: "C" }, [{ m: "C", n: "графит", a: ["Li⁺", "out"], e: "up" }, { m: "C", n: "графит", a: ["Li⁺", "in"], e: "down" }, { m: "C", n: "графит", a: ["Li⁺", "out"], e: "sol" }], ["LiC₆ → C₆ + Li⁺ + e⁻", "C₆ + Li⁺ + e⁻ → LiC₆", "Li⁺ + e⁻ → Li"], "Литий графиттен ион болып шығады, электрон сыртқы тізбекпен телефон арқылы өтеді."],
      ["Телефонды зарядтап жатырмыз. Графитте енді не жүреді?", { m: "C" }, [{ m: "C", n: "графит", a: ["Li⁺", "in"], e: "down" }, { m: "C", n: "графит", a: ["Li⁺", "out"], e: "up" }, { m: "C", n: "графит", a: ["Co³⁺", "in"], e: "down" }], ["C₆ + Li⁺ + e⁻ → LiC₆", "LiC₆ → C₆ + Li⁺ + e⁻", "2H₂O + 2e⁻ → H₂ + 2OH⁻"], "Зарядтағыш электронды кері айдайды, литий графитке қайта кіреді."],
      ["Сутекті отын элементінен ток алынып, тек су бөлінді. Сутек жағында не жүреді?", { m: "C", b: 1 }, [{ m: "C", n: "электрод", a: ["H⁺", "out"], e: "up" }, { m: "C", n: "электрод", a: ["H⁺", "in"], e: "down" }, { m: "C", n: "электрод", g: "O₂", r: "H₂O", e: "up" }], ["H₂ → 2H⁺ + 2e⁻", "2H⁺ + 2e⁻ → H₂", "O₂ + 4H⁺ + 4e⁻ → 2H₂O"], "Сутек тотығады: электрон сыммен, H⁺ мембрана арқылы оттек жағына барады, сонда су түзіледі."]]]
  };
  function tri(key) {
    return function (box) {
      var D = TRI[key], L = D[1], i = 0, st = 0, sc = [0, 0], miss = 0, cur;
      box.innerHTML = '<section class="ec"><h4>Үш деңгей: ' + D[0].toLowerCase() + '</h4><p class="ec-sub">Көрініс → бөлшек → теңдеу. Алдымен бөлшектер суретін, содан кейін теңдеуді таңдаңыз.</p><div class="ec-tri"></div></section>';
      var host = box.querySelector(".ec-tri");
      function opt(a, kind) { return shuf(a.map(function (x, k) { return { x: x, ok: k === 0 }; })).map(function (o, k) { return '<button type="button" class="ec-op ' + kind + '" data-ok="' + (o.ok ? 1 : 0) + '" aria-label="' + (kind === "mi" ? (k + 1) + "-сурет" : "") + '">' + (kind === "mi" ? "<span>" + (k + 1) + "</span>" + mic(o.x) : o.x) + "</button>"; }).join("").replace(/ aria-label=""/g, ""); }
      function draw() {
        if (i >= L.length) {
          host.innerHTML = '<div class="ec-end"><p><b>Нәтиже (бірінші жауап бойынша)</b></p><p>Бөлшек деңгейі: ' + sc[0] + " / " + L.length + "</p><p>Теңдеу деңгейі: " + sc[1] + " / " + L.length + "</p><p>" + (sc[0] < sc[1] ? "Теңдеуді білесіз, енді бөлшектердің қалай қозғалатынын көбірек елестетіңіз." : sc[1] < sc[0] ? "Бөлшектерді жақсы елестетесіз, енді жартылай реакцияны жазып үйреніңіз." : sc[0] === L.length ? "Үш деңгейді де байланыстырдыңыз." : "Екі деңгейді де тағы бір қайталап шығыңыз.") + '</p><button type="button" class="btn" data-re>Қайта бастау</button></div>'; return;
        }
        cur = L[i]; st = 0; miss = 0;
        host.innerHTML = '<p class="ec-no">' + (i + 1) + " / " + L.length + '</p><div class="ec-ma">' + mac(cur[1]) + "<p><small>Көрініс</small>" + cur[0] + '</p></div><div class="ec-s1"><p class="ec-l"><small>Бөлшек</small> Қай сурет дұрыс?</p><div class="ec-g3">' + opt(cur[2], "mi") + '</div></div><div class="ec-s2" hidden><p class="ec-l"><small>Теңдеу</small> Осы суретке сәйкесі қайсысы?</p><div class="ec-g1">' + opt(cur[3], "eq") + '</div></div><div class="ec-fb" aria-live="polite"></div>';
      }
      box.addEventListener("click", function (e) {
        var b = e.target.closest("button"); if (!b) return; if (b.hasAttribute("data-re")) { i = 0; sc = [0, 0]; draw(); return; } if (b.hasAttribute("data-nx")) { i++; draw(); host.scrollIntoView({ block: "nearest" }); return; }
        if (!b.classList.contains("ec-op") || b.disabled) return; var eq = b.classList.contains("eq"), fb = host.querySelector(".ec-fb"); if (eq !== (st === 1)) return;
        if (b.getAttribute("data-ok") === "1") {
          if (!miss) sc[eq ? 1 : 0]++; miss = 0; b.classList.add("ok"); [].forEach.call(b.parentNode.children, function (x) { x.disabled = true; }); st++;
          if (!eq) { host.querySelector(".ec-s2").hidden = false; fb.innerHTML = "<p>Дұрыс. Енді теңдеуін таңдаңыз.</p>"; } else fb.innerHTML = "<p><b>Дұрыс.</b> " + cur[4] + '</p><button type="button" class="btn" data-nx>' + (i < L.length - 1 ? "Келесі" : "Нәтиже") + "</button>";
        } else { miss++; b.classList.add("no"); b.disabled = true; fb.innerHTML = "<p>" + (eq ? D[3] || "Бұл емес. Қай жақта электрон тұрғанына және зат түзіле ме, жоғала ма, соған қараңыз." : D[2] || "Бұл емес. Ион қай бағытта қозғалады және электрон қай жолмен жүреді?") + "</p>"; }
      });
      draw();
    };
  }
  Object.keys(TRI).forEach(function (k) { VIZ[k] = tri(k); });
  window.CHB_TRI = { add: function (k, d) { TRI[k] = d; VIZ[k] = tri(k); }, mac: mac, all: TRI };

  /* ================= Электрондарды теңестіру ================= */
  var HF = [
    { t: "Al мен Cu²⁺", o: "Al → Al³⁺ + 3e⁻", r: "Cu²⁺ + 2e⁻ → Cu", eo: 3, er: 2, s: "2Al + 3Cu²⁺ → 2Al³⁺ + 3Cu", E: [-1.66, .34] },
    { t: "Zn мен Ag⁺", o: "Zn → Zn²⁺ + 2e⁻", r: "Ag⁺ + e⁻ → Ag", eo: 2, er: 1, s: "Zn + 2Ag⁺ → Zn²⁺ + 2Ag", E: [-.76, .80] },
    { t: "Fe²⁺ мен MnO₄⁻", o: "Fe²⁺ → Fe³⁺ + e⁻", r: "MnO₄⁻ + 8H⁺ + 5e⁻ → Mn²⁺ + 4H₂O", eo: 1, er: 5, s: "5Fe²⁺ + MnO₄⁻ + 8H⁺ → 5Fe³⁺ + Mn²⁺ + 4H₂O", E: [.77, 1.51] },
    { t: "Fe мен O₂", o: "Fe → Fe²⁺ + 2e⁻", r: "O₂ + 2H₂O + 4e⁻ → 4OH⁻", eo: 2, er: 4, s: "2Fe + O₂ + 2H₂O → 2Fe²⁺ + 4OH⁻", E: [-.44, .40] }
  ];
  VIZ.ec_h = function (box) {
    var k = 0, a = 1, b = 1;
    box.innerHTML = '<section class="ec"><h4>Электрон санын теңестір</h4><div class="ec-seg" role="group" aria-label="Реакция">' + HF.map(function (h, i) { return '<button type="button" data-k="' + i + '">' + h.t + "</button>"; }).join("") + '</div><div class="ec-hf"></div><div class="ec-fb" aria-live="polite"></div></section>';
    var h = box.querySelector(".ec-hf"), f = box.querySelector(".ec-fb");
    function dots(n) { var s = ""; for (var i = 0; i < n; i++) s += "<i></i>"; return '<span class="ec-dt">' + s + "</span>"; }
    function row(l, eq, m, w, e) { return '<div class="ec-hr"><small>' + l + '</small><div class="ec-st"><button type="button" class="btn" data-m="' + w + ',-1" aria-label="Азайту">−</button><b>×' + m + '</b><button type="button" class="btn" data-m="' + w + ',1" aria-label="Көбейту">+</button></div><span class="ec-eq">' + eq + "</span>" + dots(m * e) + '<span class="ec-ne">' + m * e + " e⁻</span></div>"; }
    function show() {
      var H = HF[k], x = a * H.eo, y = b * H.er, E = H.E[1] - H.E[0]; [].forEach.call(box.querySelectorAll("[data-k]"), function (q, i) { q.setAttribute("aria-pressed", String(i === k)); });
      h.innerHTML = row("Тотығу: береді", H.o, a, "a", H.eo) + row("Тотықсыздану: алады", H.r, b, "b", H.er);
      function gcd(p, q) { return q ? gcd(q, p % q) : p; }
      f.innerHTML = x !== y ? "<p>Берілген " + x + " e⁻, алынған " + y + " e⁻. Сандары тең болуы керек.</p>" : gcd(a, b) > 1 ? "<p>Электрондар тең, бірақ көбейткіштерді қысқартуға болады.</p>" : "<p><b>Тең: " + x + " e⁻.</b> Қосқанда электрондар жойылады:</p><p class=\"ec-big\">" + H.s + "</p><p>E° = " + c(H.E[1], 2) + " − (" + c(H.E[0], 2) + ") = <b>" + c(E, 2) + " В</b>. E° мәні көбейткішке көбейтілмейді.</p>";
    }
    box.addEventListener("click", function (e) { var q = e.target.closest("button"); if (!q) return; if (q.hasAttribute("data-k")) { k = +q.getAttribute("data-k"); a = b = 1; show(); } else if (q.hasAttribute("data-m")) { var m = q.getAttribute("data-m"), z = m.split(","); if (z[0] === "a") a = Math.max(1, Math.min(6, a + +z[1])); else b = Math.max(1, Math.min(6, b + +z[1])); show(); var g = box.querySelector('[data-m="' + m + '"]'); if (g) g.focus({ preventScroll: true }); } });
    show();
  };

  /* ================= Нернст ================= */
  var PR = [["Zn–Cu", -.76, .34, 2, 2, 2, "Zn²⁺", "Cu²⁺"], ["Fe–Cu", -.44, .34, 2, 2, 2, "Fe²⁺", "Cu²⁺"], ["Zn–Ag", -.76, .80, 2, 1, 2, "Zn²⁺", "Ag⁺"], ["Cu–Cu", .34, .34, 2, 2, 2, "Cu²⁺ (анод)", "Cu²⁺ (катод)"]];
  /* zA, zC — ион заряды; z — берілетін электрон саны */
  function nern(p, ca, cc, t) { var T = t + 273.15, k = 8.314462 * T * Math.LN10 / 96485.332, Qr = p[4] === 1 ? ca / (cc * cc) : ca / cc; return { E: p[2] - p[1] - k / p[5] * lg(Qr), Q: Qr, k: k }; }
  window.CHB_NERNST = nern;
  VIZ.ec_n = function (box) {
    var k = 0, a = 0, b = 0, t = 25, W = 400, H = 250, X0 = 54, X1 = 388, Y0 = 14, Y1 = 206;
    box.innerHTML = '<section class="ec"><h4>Концентрация кернеуді қалай өзгертеді?</h4><div class="ec-seg" role="group" aria-label="Элемент">' + PR.map(function (p, i) { return '<button type="button" data-k="' + i + '">' + p[0] + "</button>"; }).join("") + '</div><div class="ec-two"><svg class="ec-gr" viewBox="0 0 ' + W + " " + H + '" role="img" aria-label="ЭҚК-нің lg Q-ға тәуелділігі"></svg><div><p class="ec-V"></p><label class="ec-rg"><span class="ec-la"></span><input type="range" data-r="a" min="-6" max="0.3" step="0.05"></label><label class="ec-rg"><span class="ec-lc"></span><input type="range" data-r="b" min="-6" max="0.3" step="0.05"></label><label class="ec-rg"><span class="ec-lt"></span><input type="range" data-r="t" min="0" max="90" step="1"></label></div></div><div class="ec-fb" aria-live="polite"></div></section>';
    var $ = function (q) { return box.querySelector(q); };
    function cf(v) { var x = Math.pow(10, v); return x >= .1 ? c(x, 2) : x >= .001 ? c(x, 4).replace(/0+$/, "") : c(x * Math.pow(10, -Math.floor(v)), 1) + "·10" + String(Math.floor(v)).replace("-", "⁻").replace(/\d/g, function (d) { return "⁰¹²³⁴⁵⁶⁷⁸⁹"[d]; }); }
    function show() {
      var p = PR[k], r = nern(p, Math.pow(10, a), Math.pow(10, b), t), E0 = p[2] - p[1], lq = lg(r.Q), lo = -8, hi = 12, e1 = E0 + .3, e0 = E0 - .42;
      function sx(v) { return X0 + (v - lo) / (hi - lo) * (X1 - X0); } function sy(v) { return Y1 - (v - e0) / (e1 - e0) * (Y1 - Y0); }
      [].forEach.call(box.querySelectorAll("[data-k]"), function (q, i) { q.setAttribute("aria-pressed", String(i === k)); });
      $('[data-r="a"]').value = a; $('[data-r="b"]').value = b; $('[data-r="t"]').value = t;
      $(".ec-la").innerHTML = "c(" + p[6] + ") = <b>" + cf(a) + " М</b>"; $(".ec-lc").innerHTML = "c(" + p[7] + ") = <b>" + cf(b) + " М</b>"; $(".ec-lt").innerHTML = "Температура = <b>" + t + " °C</b>";
      $(".ec-V").innerHTML = "<small>ЭҚК</small>" + c(r.E, 3) + " В"; var s = "", v, st = .2;
      for (v = Math.ceil(e0 / st) * st; v <= e1; v += st) s += '<path class="ec-gd" d="M' + X0 + " " + sy(v).toFixed(1) + "H" + X1 + '"/><text class="ec-tx e" x="' + (X0 - 6) + '" y="' + (sy(v) + 4).toFixed(1) + '">' + c(Math.abs(v) < 1e-9 ? 0 : v, 1) + "</text>";
      [-8, -4, 0, 4, 8, 12].forEach(function (x) { s += '<path class="ec-gd" d="M' + sx(x) + " " + Y0 + "V" + Y1 + '"/><text class="ec-tx" x="' + sx(x) + '" y="' + (Y1 + 17) + '">' + String(x).replace("-", "−") + "</text>"; });
      s += '<text class="ec-tx" x="' + (X0 + X1) / 2 + '" y="' + (Y1 + 36) + '">lg Q</text><text class="ec-tx s" x="' + (X0 + 6) + '" y="' + (Y0 + 12) + '">ЭҚК, В</text><path class="ec-ln" d="M' + sx(lo) + " " + sy(E0 - r.k / p[5] * lo).toFixed(1) + "L" + sx(hi) + " " + sy(E0 - r.k / p[5] * hi).toFixed(1) + '"/><circle class="ec-dot" cx="' + sx(Math.max(lo, Math.min(hi, lq))).toFixed(1) + '" cy="' + sy(E0 - r.k / p[5] * Math.max(lo, Math.min(hi, lq))).toFixed(1) + '" r="7"/>';
      $(".ec-gr").innerHTML = s;
      $(".ec-fb").innerHTML = "<p>" + (p[4] === 1 ? "Q = c(Zn²⁺) / c(Ag⁺)²" : "Q = c(анод ионы) / c(катод ионы)") + "; lg Q = " + c(lq, 2) + ". " + (Math.abs(lq) < .005 ? "Q = 1 болғанда ЭҚК стандартты мәнге тең: " + c(E0, 2) + " В." : lq > 0 ? "Катод ионы аз, сондықтан ЭҚК стандартты мәннен төмен." : "Катод ионы көп, сондықтан ЭҚК стандартты мәннен жоғары.") + (r.E < -.0005 ? " <b>Таңба теріс:</b> ток кері бағытта жүреді, анод пен катод орын ауыстырады." : "") + "</p>" + (t !== 25 ? "<p>Мұнда E° 25 °C-тағы мәнге тең деп алынды; температура тек RT/zF көбейткішін өзгертеді.</p>" : "");
    }
    box.addEventListener("input", function (e) { var q = e.target.getAttribute("data-r"); if (q === "a") a = +e.target.value; if (q === "b") b = +e.target.value; if (q === "t") t = +e.target.value; if (Math.abs(a) < .026) a = 0; if (Math.abs(b) < .026) b = 0; show(); });
    box.addEventListener("click", function (e) { var q = e.target.closest("[data-k]"); if (q) { k = +q.getAttribute("data-k"); show(); } }); show();
  };

  /* ================= Коррозия ================= */
  var CV = { n: ["Қаптамасыз", null], zn: ["Мырыш қаптама", -.76, "Zn", "Zn²⁺"], sn: ["Қалайы қаптама", -.14, "Sn", "Sn²⁺"], pt: ["Бояу", null] };
  VIZ.ec_c = function (box) {
    var cv = "n", sc = true, wt = 1, t = 0, raf = 0, rust = 0;
    box.innerHTML = '<section class="ec"><h4>Темір қашан тоттанады?</h4><div class="ec-seg" role="group" aria-label="Қаптама">' + Object.keys(CV).map(function (k) { return '<button type="button" data-c="' + k + '">' + CV[k][0] + "</button>"; }).join("") + '</div><div class="ec-seg" role="group" aria-label="Орта"><button type="button" data-w="0">Құрғақ ауа</button><button type="button" data-w="1">Су тамшысы</button><button type="button" data-w="2">Тұзды су</button></div><label class="ec-ck"><input type="checkbox" checked> Қаптама сызылған</label><svg class="ec-cs" viewBox="0 0 440 230" role="img"></svg><div class="ec-fb" aria-live="polite"></div></section>';
    var svg = box.querySelector(".ec-cs"), fb = box.querySelector(".ec-fb");
    function st() { var coat = cv !== "n", open = !coat || sc, act = wt > 0 && open, an = cv === "zn" ? "zn" : "fe"; return { coat: coat, open: open, act: act, an: an }; }
    function show() {
      var S = st(), s = '<rect class="ec-air" width="440" height="230"/>', x, i, col = { zn: "#b9c5cd", sn: "#e2e4df", pt: "#3f7fa8" }[cv];
      if (wt) s += '<path class="ec-dr" d="M92 130Q104 52 220 50Q336 52 348 130Z"/>';
      s += '<rect y="130" width="440" height="100" fill="#7d8790"/><text class="ec-fe" x="24" y="212">Fe</text>';
      if (S.coat) s += sc ? '<rect y="118" width="196" height="12" fill="' + col + '"/><rect x="244" y="118" width="196" height="12" fill="' + col + '"/>' : '<rect y="118" width="440" height="12" fill="' + col + '"/>';
      s += '<g class="ec-rs"></g><g class="ec-mv"></g>';
      if (S.act) s += S.an === "fe" ? '<text class="ec-lb" x="220" y="' + (S.coat ? 176 : 180) + '">анод: Fe → Fe²⁺ + 2e⁻</text>' : '<text class="ec-lb" x="308" y="160">анод: Zn → Zn²⁺ + 2e⁻</text><text class="ec-lb" x="220" y="200">Fe — катод, ерімейді</text>';
      if (S.act) s += '<text class="ec-ls" x="220" y="76">O₂ + 2H₂O + 4e⁻ → 4OH⁻</text>';
      svg.innerHTML = s; rust = 0;
      svg.setAttribute("aria-label", "Темір беті, " + CV[cv][0].toLowerCase());
      [].forEach.call(box.querySelectorAll("[data-c]"), function (b) { b.setAttribute("aria-pressed", String(b.getAttribute("data-c") === cv)); }); [].forEach.call(box.querySelectorAll("[data-w]"), function (b) { b.setAttribute("aria-pressed", String(+b.getAttribute("data-w") === wt)); });
      box.querySelector(".ec-ck").hidden = cv === "n";
      fb.innerHTML = "<p>" + (!wt ? "<b>Тоттанбайды.</b> Су жоқ болғандықтан, иондар қозғалатын орта жоқ." : !S.open ? "<b>Тоттанбайды.</b> Бүтін қаптама су мен оттекті темірге жеткізбейді." : cv === "zn" ? "<b>Темір қорғалған.</b> E°(Zn) = −0,76 В, E°(Fe) = −0,44 В: мырыш анод болып, темірдің орнына ериді." : cv === "sn" ? "<b>Темір жылдам тоттанады.</b> E°(Sn) = −0,14 В, E°(Fe) = −0,44 В: темір анодқа айналады, қалайы катод болады. Сызылған қаңылтыр қаптамасыз темірден тезірек бүлінеді." : cv === "pt" ? "<b>Сызылған жерден тоттанады.</b> Бояу тек тосқауыл, электрохимиялық қорғаныс бермейді." : "<b>Тоттанады.</b> Тамшының ортасында оттек аз, сондықтан темір сол жерде ериді; оттек шетінде тотықсызданады.") + (wt === 2 && S.act ? " Тұзды судың өткізгіштігі жоғары, процесс жылдамырақ." : "") + "</p>";
      tick(0, true);
    }
    function tick(now, once) {
      if (!once && !box.isConnected) { raf = 0; return; } if (!once) raf = requestAnimationFrame(tick); if (!once && !vis(svg)) return;
      var S = st(), g = svg.querySelector(".ec-mv"), r = svg.querySelector(".ec-rs"), s = "", i, f, sp = wt === 2 ? 1.7 : 1; t += calm() ? 0 : .006 * sp; if (!S.act) { g.innerHTML = r.innerHTML = ""; return; }
      rust = Math.min(1, rust + (calm() ? 1 : .0022 * sp * (cv === "sn" ? 1.6 : 1)));
      if (S.an === "fe") {
        for (i = 0; i < 3; i++) { f = (t + i / 3) % 1; s += '<g opacity="' + (1 - f).toFixed(2) + '">' + ion(220 + (i - 1) * 14 * (1 + f * 2), (122 - 34 * f).toFixed(1), "Fe²⁺", "p", 13) + "</g>"; }
        for (i = 0; i < 4; i++) { f = (t * 1.4 + i / 4) % 1; var d = i % 2 ? 1 : -1; s += el((220 + d * (12 + 96 * f)).toFixed(1), 146); }
        var R = ""; for (i = 0; i < 26; i++) { var d2 = i % 2 ? 1 : -1, q = (i * 37 % 26) / 26; if (q > rust) continue; R += '<ellipse cx="' + (220 + d2 * (S.coat ? 4 + i * .7 : 34 + i * 2.2)).toFixed(1) + '" cy="' + (128 - i % 4 * 2) + '" rx="' + (5 + i % 3 * 2) + '" ry="' + (3 + i % 2) + '" fill="' + ["#a65a2c", "#8c4420", "#c0733a"][i % 3] + '"/>'; } r.innerHTML = R;
      } else {
        for (i = 0; i < 4; i++) { f = (t + i / 4) % 1; var d3 = i % 2 ? 1 : -1; s += '<g opacity="' + (1 - f).toFixed(2) + '">' + ion(220 + d3 * (36 + 18 * f), (110 - 34 * f).toFixed(1), "Zn²⁺", "p", 13) + "</g>" + el((220 + d3 * (60 - 52 * f)).toFixed(1), 142); } r.innerHTML = "";
      }
      g.innerHTML = s;
    }
    box.addEventListener("click", function (e) { var b = e.target.closest("button"); if (!b) return; if (b.hasAttribute("data-c")) cv = b.getAttribute("data-c"); if (b.hasAttribute("data-w")) wt = +b.getAttribute("data-w"); show(); });
    box.querySelector("input").onchange = function () { sc = this.checked; show(); }; show(); if (!calm()) raf = requestAnimationFrame(tick);
  };

  /* ================= Литий-ион аккумулятор ================= */
  VIZ.ec_b = function (box) {
    var x = .8, dir = -1, t = 0, on = true, raf = 0, last = 0, N = 12;
    box.innerHTML = '<section class="ec"><h4>Литий-ион аккумулятордың іші</h4><div class="ec-seg" role="group" aria-label="Режим"><button type="button" data-d="-1">Разряд: телефон жұмыс істейді</button><button type="button" data-d="1">Зарядтау</button></div><svg class="ec-cs" viewBox="0 0 440 250" role="img" aria-label="Литий-ион аккумулятор схемасы"></svg><label class="ec-rg"><span class="ec-lx"></span><input type="range" min="0" max="100" step="1" aria-label="Заряд деңгейі"></label><div class="ec-fb" aria-live="polite"></div></section>';
    var svg = box.querySelector("svg"), rg = box.querySelector("input"), i, s = '<rect class="ec-w" x="20" y="70" width="400" height="160" rx="10"/><path class="ec-sp" d="M220 70V230"/>';
    for (i = 0; i < 5; i++) s += '<path class="ec-gf" d="M30 ' + (88 + i * 31) + 'H130"/><path class="ec-co" d="M310 ' + (88 + i * 31) + 'H410"/>';
    s += '<path class="ec-wr" d="M80 70V34H180M260 34H360V70"/><rect class="ec-ld" x="180" y="14" width="80" height="40" rx="8"/><text class="ec-lt2" x="220" y="39"></text><text class="ec-tx" x="80" y="246">графит (−)</text><text class="ec-tx" x="360" y="246">LiCoO₂ (+)</text><text class="ec-tx" x="220" y="246">сепаратор</text><g class="ec-mv"></g>'; svg.innerHTML = s;
    var g = svg.querySelector(".ec-mv");
    function slot(j, side) { return [side ? 324 + j % 3 * 36 : 44 + j % 3 * 36, 103 + Math.floor(j / 3) * 31]; }
    function text() {
      [].forEach.call(box.querySelectorAll("[data-d]"), function (b) { b.setAttribute("aria-pressed", String(+b.getAttribute("data-d") === dir)); }); svg.querySelector(".ec-lt2").textContent = dir < 0 ? "телефон" : "зарядтағыш";
      box.querySelector(".ec-lx").innerHTML = "Заряд деңгейі: <b>" + Math.round(x * 100) + " %</b>"; rg.value = x * 100;
      var h = dir < 0 ? (x <= .001 ? "<p>Заряд таусылды: литий LiCoO₂ жағына өтті. Зарядтауды қосыңыз.</p>" : "<p><b>Графит — анод:</b> LiC₆ → C₆ + Li⁺ + e⁻. <b>Кобальт оксиді — катод:</b> CoO₂ + Li⁺ + e⁻ → LiCoO₂. Ион электролитпен, электрон сыммен жүреді.</p>") : x >= .999 ? "<p>Толық зарядталды: литий графит қабаттарының арасында.</p>" : "<p><b>Зарядтау — электролиз:</b> сыртқы ток реакцияны кері жүргізеді, литий графитке қайтады.</p>", f = box.querySelector(".ec-fb"); if (f._h !== h) f.innerHTML = f._h = h;
    }
    function draw() {
      var nL = Math.floor(x * N + 1e-6), fr = x * N - nL, s = "", j, p; for (j = 0; j < N; j++) { if (j < nL) { p = slot(j, 0); s += ion(p[0], p[1], "Li", "li", 11); } if (j < N - nL - (fr > .001 ? 1 : 0)) { p = slot(j, 1); s += ion(p[0], p[1], "Li", "li", 11); } }
      if (fr > .001) { var A = slot(Math.min(N - 1, nL), 0), B = slot(Math.max(0, N - nL - 1), 1); s += ion((B[0] + (A[0] - B[0]) * fr).toFixed(1), (B[1] + (A[1] - B[1]) * fr).toFixed(1), "Li⁺", "p", 12); }
      if (x > .001 && dir < 0 || x < .999 && dir > 0) for (j = 0; j < 4; j++) { var f = (t + j / 4) % 1, q = dir < 0 ? f : 1 - f, L = q * 352, X, Y; if (L < 36) { X = 80; Y = 70 - L; } else if (L < 316) { X = 80 + L - 36; Y = 34; } else { X = 360; Y = 34 + L - 316; } if (X < 174 || X > 266) s += el(X.toFixed(1), Y.toFixed(1)); }
      g.innerHTML = s;
    }
    function tick(now) { if (!box.isConnected) return; raf = requestAnimationFrame(tick); var dt = Math.min(.05, (now - last) / 1000); last = now; if (!vis(svg) || document.hidden) return; t += dt * .35; if (on) { var y = Math.max(0, Math.min(1, x + dir * dt * .05)); if (y !== x) { x = y; text(); } } draw(); }
    box.addEventListener("click", function (e) { var b = e.target.closest("[data-d]"); if (!b) return; dir = +b.getAttribute("data-d"); if (dir < 0 && x < .02) x = 1; if (dir > 0 && x > .98) x = 0; on = true; text(); draw(); });
    rg.oninput = function () { x = +rg.value / 100; on = false; text(); draw(); }; text(); draw(); if (!calm()) raf = requestAnimationFrame(tick);
  };

  function lk(a) { return function (box) { box.innerHTML = '<p class="ec-3d"><a class="btn" href="#explore/' + a[0] + '">3D: ' + a[1] + "</a></p>"; }; }
  VIZ.ec_l1 = lk(["cell", "гальваникалық элемент"]); VIZ.ec_l2 = lk(["elz", "электролиз"]);

  /* ================= Стиль ================= */
  var DK = "--ec-w:#1b3240;--ec-p:#d9774a;--ec-n:#4f8fd0;--ec-e:#3c74c9;--ec-g:#2a4351;--ec-air:#16232c;--ec-ok:#1f4a39;--ec-no:#4d2a2a", css = document.createElement("style");
  css.textContent = ".ec{--ec-w:#dcebf2;--ec-p:#f0b48f;--ec-n:#a9cdf0;--ec-e:#2f66c4;--ec-g:#f4fafc;--ec-air:#f1f6f9;--ec-ok:#dff1e8;--ec-no:#f8e1df;margin:8px 0 28px}:root[data-theme=dark] .ec{" + DK + "}@media (prefers-color-scheme:dark){:root:not([data-theme=light]) .ec{" + DK + "}}" +
    ".ec-3d{margin:4px 0 20px}.ec h4{margin:0 0 6px}.ec-sub{margin:0 0 12px;color:var(--ink2,#526170);font-size:15px}.ec svg{display:block;width:100%;height:auto}.ec-ma{display:grid;grid-template-columns:150px 1fr;gap:16px;align-items:center;margin-bottom:12px}.ec-ma p{margin:0}.ec small{display:block;font-size:13px;font-weight:600;color:var(--pa,#0f766e)}.ec-l{margin:14px 0 8px}.ec-no{margin:0 0 6px;font-size:14px;color:var(--ink2,#526170)}" +
    ".ec-g3{display:grid;grid-template-columns:repeat(3,1fr);gap:12px}.ec-g1{display:grid;gap:8px}.ec-op{position:relative;padding:4px;border:1.5px solid var(--line2,#c5ced4);border-radius:8px;background:var(--surface,#fff);color:inherit;font:inherit;cursor:pointer;overflow:hidden}.ec-op.eq{padding:10px 14px;min-height:46px;text-align:left}.ec-op:hover:not(:disabled){border-color:var(--pa,#0f766e)}.ec-op:focus-visible{outline:2px solid var(--pa,#0f766e);outline-offset:2px}.ec-op span{position:absolute;right:8px;top:6px;z-index:1;min-width:22px;text-align:center;font-size:13px;font-weight:600;background:var(--surface,#fff);border-radius:11px;line-height:22px}.ec-op.ok{border-color:#2f8a5b;background:var(--ec-ok)}.ec-op.no{border-color:#c0564d;background:var(--ec-no);opacity:.75}.ec-op:disabled{cursor:default}" +
    ".ec-fb{margin-top:12px;min-height:28px}.ec-fb p{margin:0 0 8px}.ec-big{font-size:1.12em;font-weight:600}.ec-seg{display:flex;flex-wrap:wrap;gap:8px;margin:0 0 12px}.ec-seg button{min-height:44px;padding:8px 14px;border:1px solid var(--line2,#c5ced4);border-radius:8px;background:var(--surface,#fff);color:inherit;font:inherit;font-size:15px;cursor:pointer}.ec-seg button[aria-pressed=true]{background:var(--pa,#0f766e);border-color:var(--pa,#0f766e);color:var(--on-pa,#fff)}" +
    ".ec-w{fill:var(--ec-w)}.ec-at{fill:#fff;fill-opacity:.32;stroke:#000;stroke-opacity:.18}.ec-mt{font-size:13px;font-weight:700;text-anchor:middle;fill:#fff;paint-order:stroke;stroke:#2b343b;stroke-width:3px}.ec-i{fill:var(--ec-n);stroke:var(--ink,#17252d);stroke-opacity:.35}.ec-i.p{fill:var(--ec-p)}.ec-i.li{fill:#b9a3e0}.ec-it{font-size:12px;font-weight:600;text-anchor:middle;fill:#17252d}.ec-g{fill:var(--ec-g);stroke:var(--ink2,#526170)}:root[data-theme=dark] .ec-g+.ec-it{fill:#eef4f7}@media (prefers-color-scheme:dark){:root:not([data-theme=light]) .ec-g+.ec-it{fill:#eef4f7}}.ec-e{fill:var(--ec-e)}.ec-et{font-size:9.5px;font-weight:700;text-anchor:middle;fill:#fff}.ec-ar{fill:none;stroke:var(--ink,#17252d);stroke-width:2.2;stroke-linecap:round;stroke-linejoin:round}.ec-ar.e{stroke:var(--ec-e);stroke-width:2.6}.ec-gl{fill:none;stroke:var(--ink2,#526170);stroke-width:2.5;stroke-linecap:round}.ec-bb{fill:#fff;fill-opacity:.8;stroke:#7a8c97}" +
    ".ec-hr{display:grid;grid-template-columns:auto 1fr auto;gap:6px 14px;align-items:center;padding:10px 0;border-top:1px solid var(--line,#dce2e8)}.ec-hr small{grid-column:1/-1}.ec-st{display:flex;align-items:center;gap:8px}.ec-st .btn{min-width:44px;min-height:44px;padding:0;justify-content:center}.ec-st b{min-width:30px;text-align:center}.ec-dt{grid-column:1/3;display:flex;flex-wrap:wrap;gap:5px}.ec-dt i{width:13px;height:13px;border-radius:50%;background:var(--ec-e)}.ec-ne{font-weight:600}.ec-eq{overflow-wrap:anywhere}" +
    ".ec-two{display:grid;grid-template-columns:minmax(0,1.25fr) minmax(0,1fr);gap:20px;align-items:center}.ec-V{margin:0 0 10px;font-size:30px;font-weight:700}.ec-rg{display:block;margin:0 0 10px}.ec-rg input[type=range]{display:block;width:100%;height:40px!important;margin:0!important;border:0!important;background:linear-gradient(var(--line2,#c5ced4),var(--line2,#c5ced4)) center/100% 6px no-repeat!important}.ec-gd{stroke:var(--line,#dce2e8);fill:none}.ec-tx{font-size:13px;fill:var(--ink2,#526170);text-anchor:middle}.ec-tx.e{text-anchor:end}.ec-tx.s{text-anchor:start}.ec-ln{stroke:var(--pa,#0f766e);stroke-width:2.6;fill:none}.ec-dot{fill:var(--pa,#0f766e);stroke:var(--surface,#fff);stroke-width:2}" +
    ".ec-ck{display:flex;align-items:center;gap:8px;min-height:44px}.ec-ck[hidden]{display:none}.ec-ck input{width:20px;height:20px;accent-color:var(--pa,#0f766e)}.ec-cs{max-width:640px;margin:0 auto;border-radius:8px}.ec-air{fill:var(--ec-air)}.ec-dr{fill:var(--ec-n);fill-opacity:.55;stroke:var(--ec-e);stroke-opacity:.5}.ec-fe{font-size:20px;font-weight:700;fill:#fff}.ec-lb{font-size:15px;font-weight:600;text-anchor:middle;fill:#fff;paint-order:stroke;stroke:#3c464e;stroke-width:4px}.ec-ls{font-size:13.5px;font-weight:600;text-anchor:middle;fill:var(--ink,#17252d)}" +
    ".ec-sp{stroke:var(--ink2,#526170);stroke-width:3;stroke-dasharray:6 6}.ec-gf{stroke:#4a525a;stroke-width:6;stroke-linecap:round}:root[data-theme=dark] .ec-gf{stroke:#8b979f}@media (prefers-color-scheme:dark){:root:not([data-theme=light]) .ec-gf{stroke:#8b979f}}.ec-co{stroke:#3f6fb0;stroke-width:6;stroke-linecap:round}.ec-wr{fill:none;stroke:var(--ink,#17252d);stroke-width:3}.ec-ld{fill:var(--surface,#fff);stroke:var(--ink,#17252d);stroke-width:2}.ec-lt2{font-size:13px;font-weight:600;text-anchor:middle;fill:var(--ink,#17252d)}" +
    "@media (max-width:640px){.ec-two{grid-template-columns:1fr}.ec-ma{grid-template-columns:104px 1fr;gap:12px}.ec-g3{grid-template-columns:1fr;max-width:300px;margin:0 auto}}";
  document.head.appendChild(css);

  /* ================= Сабақтар ================= */
  function H(x) { return { t: "h", x: x }; } function P(x) { return { t: "p", x: x }; } function UL(x) { return { t: "ul", x: x }; } function EQ(x, y) { return { t: "eq", x: x, c: y }; } function TBL(h, r) { return { t: "tbl", h: h, r: r }; } function V(id) { return { t: "viz", id: id }; }
  var N11 = { id: "f11", t: "Жартылай реакция және электрод потенциалы",
    lead: "Тотығу мен тотықсыздану әрқашан қатар жүреді: бірі электрон береді, екіншісі алады. Оларды бөлек жазсақ, **жартылай реакциялар** шығады. Электрохимияның бәрі осыдан басталады.",
    key: ["Жартылай реакция", "Тотығу", "Тотықсыздану", "Электрод потенциалы", "Стандартты сутек электроды"],
    body: [
      H("Электрон екі жолмен өтеді"),
      P("Мырышты CuSO₄ ерітіндісіне салсақ, электрон мырыштан Cu²⁺ ионына **тікелей** өтеді, энергия жылу болып шашырайды. Мырыш пен мысты екі ыдысқа бөліп, сыммен қоссақ, сол электрон **сым арқылы** жүреді. Реакция бірдей, бірақ екінші жағдайда ток аламыз."),
      EQ("Zn + Cu²⁺ → Zn²⁺ + Cu", "Екі жағдайда да жалпы теңдеу осы"),
      H("Жартылай реакцияны жазу"),
      UL(["**Тотығу:** электрон оң жақта тұрады. Zn → Zn²⁺ + 2e⁻.", "**Тотықсыздану:** электрон сол жақта тұрады. Cu²⁺ + 2e⁻ → Cu.", "Екі жағында да атом саны мен **заряд** тең болуы керек.", "Қышқыл ортада оттекті H₂O-мен, сутекті H⁺-мен теңестіреді."]),
      { t: "ex", x: "Мысал: MnO₄⁻ → Mn²⁺ (қышқыл орта) жартылай реакциясын құрыңыз.", b: "Оттек: оң жаққа 4H₂O. Сутек: сол жаққа 8H⁺. Заряд: сол жақта −1 + 8 = +7, оң жақта +2, демек сол жаққа 5e⁻ қосамыз. **MnO₄⁻ + 8H⁺ + 5e⁻ → Mn²⁺ + 4H₂O**." },
      V("ec_h"),
      H("Электрод потенциалы"),
      P("Металл мен оның ион ерітіндісі **электрод** құрайды. Жеке электродтың потенциалын өлшеу мүмкін емес, тек екеуінің **айырмасын** өлшейді. Сондықтан бәрін **стандартты сутек электродымен** салыстырады: оның потенциалы 0 В деп алынған (25 °C, H⁺ 1 моль/л, H₂ қысымы 1 бар)."),
      TBL(["Электрод", "Жартылай реакция", "E°, В"], [["Mg²⁺/Mg", "Mg²⁺ + 2e⁻ → Mg", "−2,37"], ["Al³⁺/Al", "Al³⁺ + 3e⁻ → Al", "−1,66"], ["Zn²⁺/Zn", "Zn²⁺ + 2e⁻ → Zn", "−0,76"], ["Fe²⁺/Fe", "Fe²⁺ + 2e⁻ → Fe", "−0,44"], ["Sn²⁺/Sn", "Sn²⁺ + 2e⁻ → Sn", "−0,14"], ["2H⁺/H₂", "2H⁺ + 2e⁻ → H₂", "0,00"], ["Cu²⁺/Cu", "Cu²⁺ + 2e⁻ → Cu", "+0,34"], ["Ag⁺/Ag", "Ag⁺ + e⁻ → Ag", "+0,80"]]),
      P("E° неғұрлым **төмен** болса, металл электронын соғұрлым оңай береді. E° неғұрлым **жоғары** болса, ион электронды соғұрлым оңай алады."),
      H("Реакция өздігінен жүре ме?"),
      EQ("E° = E°(тотықсызданатын) − E°(тотығатын);   ΔG° = −z·F·E°", "E° > 0 болса, ΔG° < 0: реакция стандартты жағдайда өздігінен жүреді"),
      { t: "ex", x: "Мысал: Cu + 2Ag⁺ → Cu²⁺ + 2Ag реакциясы жүре ме?", b: "E° = 0,80 − 0,34 = **+0,46 В**. ΔG° = −2 · 96 485 · 0,46 ≈ −88 800 Дж = **−88,8 кДж**. Жүреді." },
      V("ec_t1"),
      { t: "err", x: "Электрон санын теңестіргенде E° мәнін де көбейту. Потенциал зат мөлшеріне тәуелді емес: 2Ag⁺ + 2e⁻ → 2Ag үшін де E° = +0,80 В. Ал ΔG° көбейеді, өйткені z өзгереді." },
      { t: "note", x: "E° мәндері: CRC Handbook of Chemistry and Physics, 25 °C, екі таңбаға дейін дөңгелектелген. Келесі сабақ: гальваникалық элемент." }
    ],
    check: [
      ["Қай жазба тотығуды көрсетеді?", "Fe²⁺ → Fe³⁺ + e⁻", "Fe³⁺ + e⁻ → Fe²⁺", "Cu²⁺ + 2e⁻ → Cu", "2H⁺ + 2e⁻ → H₂", "Тотығуда электрон беріледі, ол оң жақта тұрады."],
      ["Al мен Ag⁺ реакциясында 1 Al атомына неше Ag⁺ керек?", "3", "1", "2", "6", "Al 3 электрон береді, әр Ag⁺ бір электрон алады."],
      ["Стандартты сутек электродының потенциалы неге 0 В?", "Салыстыру үшін шартты түрде солай алынған", "Сутекте электрон жоқ", "Ол ток өткізбейді", "Сутек реакцияға түспейді", "Жеке электродтың потенциалын өлшеуге болмайды, сондықтан есептеу басы керек."],
      ["Fe + Sn²⁺ → Fe²⁺ + Sn реакциясының E° мәні:", "+0,30 В", "−0,30 В", "−0,58 В", "+0,58 В", "−0,14 − (−0,44) = +0,30 В, реакция өздігінен жүреді."],
      ["Жартылай реакцияны 2-ге көбейтсек, E°:", "Өзгермейді", "2 есе артады", "2 есе азаяды", "Таңбасы ауысады", "Потенциал бөлшек санына тәуелді емес."]
    ] };
  var N12 = { id: "f12", t: "Нернст теңдеуі: концентрация және кернеу",
    lead: "Кестедегі E° мәндері тек 1 моль/л ерітінділерге арналған. Батарейка жұмыс істеген сайын концентрация өзгереді, кернеу де түседі. Осы байланысты **Нернст теңдеуі** сипаттайды.",
    key: ["Нернст теңдеуі", "Реакция бөліндісі Q", "Концентрациялық элемент", "pH-электрод", "Тепе-теңдік"],
    body: [
      H("Теңдеу"),
      EQ("E = E° − (R·T / z·F)·ln Q", "Q — реакция бөліндісі, z — берілетін электрон саны"),
      EQ("25 °C:  E = E° − (0,0592 / z)·lg Q", "0,0592 В = 2,303·R·T/F, T = 298 К"),
      P("Zn + Cu²⁺ → Zn²⁺ + Cu реакциясы үшін Q = c(Zn²⁺) / c(Cu²⁺). Қатты металдар Q-ға кірмейді. Q = 1 болса, lg Q = 0, сондықтан E = E°."),
      { t: "ex", x: "Мысал: c(Zn²⁺) = 1,0 М, c(Cu²⁺) = 0,0010 М. Даниэль–Якоби элементінің ЭҚК-сі қандай?", b: "Q = 1,0 / 0,0010 = 1000, lg Q = 3. E = 1,10 − (0,0592 / 2) · 3 = 1,10 − 0,089 = **1,01 В**." },
      V("ec_n"),
      P("Концентрация 1000 есе өзгергенде кернеу бар болғаны 0,09 В-қа түсті. Тәуелділік **логарифмдік**, сондықтан батарейканың кернеуі ұзақ уақыт дерлік тұрақты болып, соңында ғана тез төмендейді."),
      H("Батарейка қашан таусылады?"),
      P("Реакция жүрген сайын Q артады, E азаяды. **E = 0** болғанда жүйе тепе-теңдікке жетеді, ток тоқтайды. Бұл кезде Q = K:"),
      EQ("lg K = z·E° / 0,0592", "Zn–Cu үшін lg K = 2 · 1,10 / 0,0592 ≈ 37: реакция іс жүзінде соңына дейін жүреді"),
      H("Концентрациялық элемент"),
      P("Екі электрод бірдей металдан, ал ерітінділердің концентрациясы әртүрлі болсын. E° = 0, бірақ ток бәрібір пайда болады: жүйе концентрацияларды теңестіруге тырысады. **Сұйық ерітіндідегі электрод — анод**, қоюындағы — катод."),
      { t: "ex", x: "Мысал: Cu | Cu²⁺ (0,010 М) || Cu²⁺ (1,0 М) | Cu элементінің ЭҚК-сі?", b: "E = 0 − (0,0592 / 2) · lg(0,010 / 1,0) = 0,0296 · 2 = **0,059 В**." },
      H("Қайда қолданылады?"),
      UL(["**pH-метр.** Шыны электродтың потенциалы 25 °C-та pH бірлігіне шамамен 59 мВ өзгереді.", "**Ион-селективті электродтар** суда F⁻, NO₃⁻, K⁺ мөлшерін өлшейді.", "**Жүйке жасушасы.** K⁺ жасуша ішінде шамамен 140, сыртында 4 ммоль/л. Нернст теңдеуі 37 °C-та мембрана үшін −95 мВ береді."]),
      V("ec_t2"),
      { t: "err", x: "Q-ды төңкеріп жазу. Алымында — **түзілетін** ион (анод жағы), бөлімінде — **жұмсалатын** ион (катод жағы). Катод ионы азайса, кернеу міндетті түрде төмендейді: жауапты осымен тексеріңіз." },
      { t: "note", x: "Сұйық ерітінділерде белсенділіктің орнына концентрация алынды; қою ерітінділерде бұл жуықтау қателік береді." }
    ],
    check: [
      ["Q = 1 болғанда элементтің ЭҚК-сі:", "E°-қа тең", "Нөлге тең", "Шексіз", "0,0592 В", "lg 1 = 0, екінші мүше жойылады."],
      ["Zn–Cu элементінде Cu²⁺ концентрациясын азайтсақ, ЭҚК:", "Төмендейді", "Артады", "Өзгермейді", "Бірден нөл болады", "Q артады, E = E° − (0,0592/z)·lg Q азаяды."],
      ["Ag | Ag⁺ (0,010 М) || Ag⁺ (1,0 М) | Ag элементінің ЭҚК-сі (25 °C):", "0,118 В", "0,059 В", "0,80 В", "0 В", "z = 1: 0,0592 · 2 = 0,118 В."],
      ["Батарейка толық таусылғанда:", "E = 0 және Q = K", "E° = 0", "Q = 1", "K = 0", "Жүйе тепе-теңдікке жетті."],
      ["pH 3 бірлікке өзгерсе, шыны электродтың потенциалы 25 °C-та шамамен қаншаға өзгереді?", "178 мВ", "59 мВ", "3 мВ", "592 мВ", "59,2 · 3 ≈ 178 мВ."]
    ] };
  var N13 = { id: "f13", t: "Коррозия және металды қорғау",
    lead: "Тоттанған шеге — кішкентай гальваникалық элемент. Темірдің бір жері анод, екінші жері катод болады, ал су тамшысы электролит қызметін атқарады.",
    key: ["Коррозия", "Анодтық бөлік", "Катодтық бөлік", "Мырыштау", "Протекторлық қорғау", "Катодтық қорғау"],
    body: [
      H("Тот қалай түзіледі?"),
      UL(["**Анодтық бөлік:** Fe → Fe²⁺ + 2e⁻. Темір ериді.", "Электрон **металл ішімен** ауаға жақын жерге жетеді.", "**Катодтық бөлік:** O₂ + 2H₂O + 4e⁻ → 4OH⁻. Оттек тотықсызданады.", "Fe²⁺ пен OH⁻ кездесіп, Fe(OH)₂ түзеді, оны оттек әрі қарай тотықтырады."]),
      EQ("4Fe(OH)₂ + O₂ + 2H₂O → 4Fe(OH)₃", "Кепкенде тот түзіледі, құрамы шамамен Fe₂O₃·nH₂O"),
      P("Тот кеуекті, темірге нашар жабысады, сондықтан астындағы металл бүліне береді. Ал алюминий мен хром бетінде **тығыз оксид қабаты** түзіліп, металды қорғайды."),
      H("Не жылдамдатады?"),
      UL(["**Су мен оттек.** Екеуінің бірі болмаса, темір тоттанбайды дерлік.", "**Еріген тұз.** Электролиттің өткізгіштігін арттырады: теңіз жағасында, қыста тұз сепкен жолда көлік тез тоттанады.", "**Қышқыл орта.** H⁺ да электрон қабылдайды: 2H⁺ + 2e⁻ → H₂.", "**Белсенділігі төмен металмен жанасу.** Мыс құбырға жалғанған темір анодқа айналады."]),
      V("ec_c"),
      H("Қорғау тәсілдері"),
      TBL(["Тәсіл", "Қалай жұмыс істейді", "Мысал"], [["Тосқауыл", "Су мен оттекті жібермейді", "Бояу, май, эмаль"], ["Мырыштау", "Мырыш анод болып, өзі ериді", "Шатыр қаңылтыры, шелек"], ["Қалайылау", "Тек тосқауыл; сызылса, темір тезірек бүлінеді", "Консерві қалбыры"], ["Протектор", "Mg не Zn кесегі темірдің орнына ериді", "Кеме корпусы, су жылытқыш"], ["Катодтық қорғау", "Сыртқы ток көзі темірге электрон береді", "Жерасты құбыры"], ["Легирлеу", "Хром тығыз оксид қабатын түзеді", "Тот баспайтын болат (Cr кемінде 10,5 %)"]]),
      { t: "ex", x: "Мысал: темір құбырды қорғау үшін протектор ретінде Mg, Cu, Sn металдарының қайсысы жарайды?", b: "Потенциалы темірден (−0,44 В) **төмен** болуы керек: Mg (−2,37 В) жарайды. Cu (+0,34) мен Sn (−0,14) темірдің өзін анодқа айналдырады." },
      { t: "ex", x: "Мысал: 1,0 кг темір толық тоттанса (Fe₂O₃ деп алайық), неше грамм оттек сіңеді?", b: "4Fe + 3O₂ → 2Fe₂O₃. n(Fe) = 1000 / 55,85 = 17,9 моль. n(O₂) = 17,9 · 3/4 = 13,4 моль. m = 13,4 · 32,0 ≈ **430 г**." },
      V("ec_t4"),
      { t: "life", x: "Мұнай-газ құбырлары мен теңіздегі платформаларды екі тәсілмен қатар қорғайды: қаптама тосқауыл болады, ал қаптама зақымданған жерді катодтық қорғау немесе протектор сақтайды." },
      { t: "err", x: "«Қаптама болса болды, металы маңызды емес» деп ойлау. Қаптама сызылғанша солай, сызылғаннан кейін бәрін **потенциалдар** шешеді." }
    ],
    check: [
      ["Тоттануда темір қандай қызмет атқарады?", "Анод, тотығады", "Катод, тотықсызданады", "Электролит", "Катализатор", "Fe → Fe²⁺ + 2e⁻."],
      ["Сызылған жерде темірді қай қаптама қорғай береді?", "Мырыш", "Қалайы", "Мыс", "Бояу", "Мырыштың потенциалы темірден төмен."],
      ["Бейтарап суда катодтық бөлікте не тотықсызданады?", "Оттек", "Темір", "Мырыш", "Натрий", "O₂ + 2H₂O + 4e⁻ → 4OH⁻."],
      ["Теңіз суы коррозияны неге жылдамдатады?", "Өткізгіштігі жоғары электролит", "Ол темірді ерітетін қышқыл", "Оттекті жояды", "Температурасы төмен", "Иондар зарядты жақсы тасиды."],
      ["Катодтық қорғауда құбыр ток көзінің қай полюсіне жалғанады?", "Теріс полюсіне", "Оң полюсіне", "Жалғанбайды", "Екеуіне де", "Құбырға электрон беріледі, сондықтан темір тотықпайды."]
    ] };
  var N14 = { id: "f14", t: "Ток көздері: батарейка, аккумулятор, отын элементі",
    lead: "Барлық ток көзінің негізі бір: тотығу мен тотықсыздану екі бөлек жерде жүреді, электрон сыртқы тізбекпен өтеді. Айырмасы — қандай заттар қолданылатынында және реакцияны кері жүргізуге болатынында.",
    key: ["Бірінші реттік элемент", "Аккумулятор", "Литий-ион", "Отын элементі", "Сыйымдылық"],
    body: [
      H("Үш топ"),
      TBL(["Түрі", "Ерекшелігі", "Мысал"], [["Бірінші реттік элемент", "Реакция қайтымсыз, бір рет қолданылады", "Сілтілі батарейка"], ["Аккумулятор", "Сыртқы токпен реакцияны кері жүргізеді", "Қорғасын, литий-ион"], ["Отын элементі", "Реагент сырттан үздіксіз беріледі", "Сутек–оттек"]]),
      H("Сілтілі батарейка (1,5 В)"),
      EQ("Zn + 2MnO₂ + H₂O → ZnO + 2MnO(OH)", "Анод — мырыш ұнтағы, катод — MnO₂, электролит — KOH"),
      H("Қорғасын аккумулятор (бір ұяшығы 2 В)"),
      EQ("Pb + PbO₂ + 2H₂SO₄ ⇌ 2PbSO₄ + 2H₂O", "Оңға — разряд, солға — зарядтау"),
      P("Разряд кезінде күкірт қышқылы жұмсалады, ерітіндінің **тығыздығы төмендейді**. Сондықтан ареометрмен заряд деңгейін білуге болады. Көліктегі 12 В аккумуляторда осындай алты ұяшық тізбектей жалғанған."),
      H("Литий-ион аккумулятор (шамамен 3,7 В)"),
      P("Мұнда металл ерімейді де, тұнбайды да. Li⁺ иондары екі қабатты материалдың арасында **ары-бері көшеді**: зарядталғанда графитке, разрядта кобальт оксидіне кіреді."),
      V("ec_b"),
      H("Отын элементі (теориялық 1,23 В)"),
      UL(["Анод: 2H₂ → 4H⁺ + 4e⁻.", "Катод: O₂ + 4H⁺ + 4e⁻ → 2H₂O.", "Жалпы: 2H₂ + O₂ → 2H₂O. Сутек жанбайды, бірақ сол реакцияның энергиясы бірден токқа айналады."]),
      H("Сыйымдылықты есептеу"),
      EQ("Q = I·t;   n(e⁻) = Q / F;   W = U·Q", "1 А·сағ = 3600 Кл, F = 96 485 Кл/моль"),
      { t: "ex", x: "Мысал: 4000 мА·сағ аккумулятор толық разрядталғанда неше грамм литий ионы көшеді? Энергиясы қанша (U = 3,7 В)?", b: "Q = 4,0 · 3600 = 14 400 Кл. n(e⁻) = 14 400 / 96 485 = 0,149 моль. m(Li) = 0,149 · 6,94 ≈ **1,04 г**. W = 3,7 · 4,0 = **14,8 Вт·сағ**." },
      TBL(["Анод", "z", "M, г/моль", "Теориялық сыйымдылық, мА·сағ/г"], [["Li", "1", "6,94", "3862"], ["Al", "3", "26,98", "2980"], ["Zn", "2", "65,38", "820"], ["Pb", "2", "207,2", "259"]]),
      P("Литий жеңіл болғандықтан, 1 грамынан ең көп заряд береді. Сондықтан жеңіл техникада литий қолданылады."),
      V("ec_t5"),
      { t: "err", x: "Аккумуляторды зарядтағанда «анод» пен «катод» атаулары ауысатынын ұмыту. Анод — **тотығу жүретін** электрод: разрядта графит, зарядтауда кобальт оксиді." },
      { t: "life", x: "Батарейка мен аккумуляторды қоқысқа тастамайды: құрамындағы Pb, Cd, Hg, Co топырақ пен суға өтуі мүмкін. Арнайы қабылдау орнына тапсырады. Ісінген литий аккумуляторын тесуге, зарядтауға болмайды." }
    ],
    check: [
      ["Қайсысын қайта зарядтауға болады?", "Қорғасын аккумулятор", "Сілтілі батарейка", "Тұзды батарейка", "Барлығын", "Реакциясы сыртқы ток әсерінен кері жүреді."],
      ["Қорғасын аккумулятор разрядталғанда H₂SO₄ концентрациясы:", "Азаяды", "Артады", "Өзгермейді", "Нөлден басталып өседі", "Қышқыл PbSO₄ түзуге жұмсалады, су бөлінеді."],
      ["Литий-ион аккумуляторда разряд кезінде Li⁺ қайда барады?", "Графиттен кобальт оксидіне", "Кобальт оксидінен графитке", "Сым бойымен телефонға", "Ешқайда бармайды", "Ион электролитпен, электрон сыммен жүреді."],
      ["Сутекті отын элементінің өнімі:", "Су", "CO₂", "H₂O₂", "Озон", "2H₂ + O₂ → 2H₂O."],
      ["2,0 А·сағ заряд неше моль электронға сәйкес келеді?", "0,075", "0,0207", "2,0", "7200", "2,0 · 3600 / 96 485 = 0,0746 моль."]
    ] };
  var PL = CRS.phys.L; function put(l, after) { if (PL.some(function (q) { return q.id === l.id; })) return; var a = -1; PL.forEach(function (q, i) { if (q.id === after) a = i; }); PL.splice(a + 1, 0, l); }
  put(N11, "f4"); put(N12, "f5"); put(N13, "f6"); put(N14, "f13");
  /* бар екі сабаққа үш деңгейлі тапсырма */
  PL.forEach(function (l) { if (l.id === "f5" && !l._ec) { l._ec = 1; l.body.splice(l.body.length - 1, 0, V("ec_t2")); l.body.splice(5, 0, V("ec_l1")); } if (l.id === "f6" && !l._ec) { l._ec = 1; l.body.splice(l.body.length - 1, 0, V("ec_t3")); l.body.splice(6, 0, V("ec_l2")); } });
  N12.body = N12.body.filter(function (b) { return b.id !== "ec_t2"; });
  try { if (window.LX) {
    function gm(id, g) { LX[id] = LX[id] || {}; if (!LX[id].game) LX[id].game = g; }
    gm("f11", { type: "sort", t: "Тотығу ма, тотықсыздану ма?", cats: ["Тотығу", "Тотықсыздану"], items: [["Zn → Zn²⁺", 0], ["Cu²⁺ → Cu", 1], ["Fe²⁺ → Fe³⁺", 0], ["Cl₂ → 2Cl⁻", 1], ["2H⁺ → H₂", 1], ["2I⁻ → I₂", 0], ["MnO₄⁻ → Mn²⁺", 1], ["Al → Al³⁺", 0]] });
    gm("f12", { type: "sort", t: "Zn–Cu элементінің ЭҚК-сі не болады?", cats: ["Артады", "Төмендейді", "Өзгермейді"], items: [["Cu²⁺ концентрациясын арттыру", 0], ["Zn²⁺ концентрациясын арттыру", 1], ["Мырыш пластинасын үлкейту", 2], ["Cu²⁺-ні тұнбаға түсіру", 1], ["Zn²⁺ ерітіндісін сұйылту", 0], ["Екі ионды да 2 есе сұйылту", 2]] });
    gm("f13", { type: "sort", t: "Сызылған жерде темірге не болады?", cats: ["Қорғалады", "Тоттанады"], items: [["Мырышталған шелек", 0], ["Қалайыланған қалбыр", 1], ["Боялған темір", 1], ["Магний протекторы бар құбыр", 0], ["Мыс жалатылған болат", 1], ["Токтың теріс полюсіне жалғанған құбыр", 0]] });
    gm("f14", { type: "sort", t: "Қай топқа жатады?", cats: ["Бір рет қолданылады", "Қайта зарядталады", "Отын элементі"], items: [["Сілтілі батарейка", 0], ["Телефон аккумуляторы", 1], ["Көлік аккумуляторы", 1], ["Сутек–оттек элементі", 2], ["Сағаттың түйме батарейкасы (Zn–Ag₂O)", 0]] });
  } } catch (e) {}

  /* ================= Симуляциялар тізілімі ================= */
  function img(s) { return "data:image/svg+xml," + encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 180"><rect width="320" height="180" fill="#0c1622"/>' + s + "</svg>"); }
  var SX = window.CHB_SIMX = window.CHB_SIMX || [], GR = "Электрохимия";
  SX.push({ id: "nernst", grp: GR, t: "Нернст теңдеуі: концентрация және кернеу", short: "Нернст теңдеуі", d: "Концентрацияны өзгертіп, элемент кернеуін бақылаңыз.", img: img('<path d="M60 30V145H280" fill="none" stroke="#6f8797" stroke-width="3"/><path d="M66 50L276 128" stroke="#5ec4b0" stroke-width="5"/><circle cx="168" cy="88" r="10" fill="#f0b48f"/>'), lead: "Ион концентрациясы ЭҚК-ні қалай өзгертеді? Төрт элементті салыстырыңыз.", viz: ["ec_n", "ec_h"], lesson: ["#phys/f12", "Толық сабақ: «Нернст теңдеуі» →"] });
  SX.push({ id: "korr", grp: GR, t: "Коррозия және қаптамалар", short: "Коррозия", d: "Темірді мырышпен, қалайымен не бояумен қаптап, сызып көріңіз.", img: img('<rect y="110" width="320" height="70" fill="#7d8790"/><path d="M70 110Q84 44 160 42Q236 44 250 110Z" fill="#3c74c9" opacity=".7"/><ellipse cx="126" cy="108" rx="18" ry="7" fill="#a65a2c"/><ellipse cx="196" cy="108" rx="18" ry="7" fill="#c0733a"/>'), lead: "Темір қашан тоттанады? Қаптама мен ортаны таңдаңыз.", viz: ["ec_c", "ec_t4"], lesson: ["#phys/f13", "Толық сабақ: «Коррозия және металды қорғау» →"] });
  SX.push({ id: "liion", grp: GR, t: "Литий-ион аккумулятордың іші", short: "Литий-ион", d: "Телефонды зарядта және разрядта: Li⁺ пен электрон қайда жүреді?", img: img('<path d="M50 50H130M50 85H130M50 120H130" stroke="#8b979f" stroke-width="9" stroke-linecap="round"/><path d="M190 50H270M190 85H270M190 120H270" stroke="#3f6fb0" stroke-width="9" stroke-linecap="round"/><circle cx="90" cy="68" r="10" fill="#b9a3e0"/><circle cx="160" cy="85" r="11" fill="#f0b48f"/><circle cx="230" cy="102" r="10" fill="#b9a3e0"/>'), lead: "Зарядтау мен разряд кезінде литий ионы екі электродтың арасында көшеді.", viz: ["ec_b", "ec_t5"], lesson: ["#phys/f14", "Толық сабақ: «Ток көздері» →"] });
  if (/^#(phys|sim|chem)\b/.test(location.hash || "")) { try { if (typeof window.chbRR === "function") window.chbRR(); } catch (e) {} }
})(0);

/* ---------- Есептер: Нернст теңдеуі, сыйымдылық ---------- */
(function boot(n) {
  if (window.CHB_T5E) return; if (!window.CHB_T4 || !window.CHB_T3_LIB || !window.CHB_T2_LIB || !window.CHB_T2_GEN) { if ((n || 0) < 400) setTimeout(function () { boot((n || 0) + 1); }, 50); return; } window.CHB_T5E = 1;
  var L = window.CHB_T2_LIB, P = window.CHB_T3_LIB, N = L.N, D = L.D, c = L.c, pick = L.pick, lg = L.lg, G = window.CHB_T2_GEN, FD = 96485;
  function Q(t, q, ans, unit, o) { return P.T({ t: t, q: q, ans: ans, unit: unit, mode: o.mode || "rel", tol: o.tol || .02, given: o.g, find: o.f, idea: o.i, steps: o.s.map(function (a) { return { h: a[0], f: a[1] || "", s: a[2] || "", r: a[3] || "", w: a[4] || "" }; }), check: o.k, mist: o.m, hints: o.h, traps: (o.x || []).map(function (a) { return { v: a[0], why: a[1] }; }) }); }
  var C2 = [["Zn", -.76], ["Fe", -.44], ["Cu", .34]], CC = [.001, .002, .005, .01, .02, .05, .1, .2, .5];
  function sg(x) { return (x < 0 ? "−" : "+") + D(Math.abs(x), 2); }
  function ne1() {
    var m = pick(C2), k = pick(CC), x = m[1] + .0592 / 2 * lg(k);
    return Q("p_ne", m[0] + "²⁺ концентрациясы " + c(k) + " М болғанда " + m[0] + "²⁺/" + m[0] + " электродының потенциалы қандай (25 °C)? E° = " + sg(m[1]) + " В.", x, "В", { mode: "abs", tol: .004, g: [["E°", sg(m[1]) + " В"], ["c(" + m[0] + "²⁺)", c(k) + " М"], ["z", "2"]], f: "E", i: "Металл электродының потенциалы ерітіндідегі өз ионының концентрациясына логарифмдік тәуелді.",
      s: [["Теңдеу", "E = E° + (0,0592/z)·lg c"], ["Логарифм", "lg " + c(k), "", D(lg(k), 2)], ["Есептеу", "", c(m[1]) + " + 0,0296·(" + D(lg(k), 2) + ")", D(x, 3) + " В"]], k: "c < 1 М, сондықтан E стандартты мәннен төмен ✓.", m: ["lg орнына c-ны көбейту.", "z = 2 екенін ескермеу.", "Таңбаны қате алу."], h: ["lg c мәнін табыңыз.", "0,0592/2 = 0,0296.", "lg c = " + D(lg(k), 2) + "."], x: [[m[1] + .0592 * lg(k), "z = 2 ескерілмеген: 0,0592-ні 2-ге бөлу керек."], [m[1] - .0296 * lg(k), "Таңба қате: сұйылтқанда потенциал төмендейді."]] });
  }
  function ne2() {
    var a = pick([["Zn", -.76, "Cu", .34], ["Fe", -.44, "Cu", .34], ["Zn", -.76, "Fe", -.44]]), ca = pick([1, .5, .2]), cc = pick([.0005, .001, .002, .005]), E0 = a[3] - a[1], q = ca / cc, x = E0 - .0296 * lg(q);
    return Q("p_ne", a[0] + " | " + a[0] + "²⁺ (" + c(ca) + " М) || " + a[2] + "²⁺ (" + c(cc) + " М) | " + a[2] + " элементінің ЭҚК-сін табыңыз (25 °C). E°(" + a[0] + ") = " + sg(a[1]) + " В, E°(" + a[2] + ") = " + sg(a[3]) + " В.", x, "В", { mode: "abs", tol: .004, g: [["E°(анод)", sg(a[1]) + " В"], ["E°(катод)", sg(a[3]) + " В"], ["c", c(ca) + " М; " + c(cc) + " М"]], f: "E", i: "Алдымен E°-ты, содан кейін Q-ды табамыз. Q алымында анод жағында түзілетін ион тұрады.",
      s: [["Стандартты ЭҚК", "E° = E°(катод) − E°(анод)", "", D(E0, 2) + " В"], ["Реакция бөліндісі", "Q = c(" + a[0] + "²⁺)/c(" + a[2] + "²⁺)", c(ca) + "/" + c(cc), N(q)], ["Нернст", "E = E° − (0,0592/2)·lg Q", D(E0, 2) + " − 0,0296·" + D(lg(q), 2), D(x, 3) + " В"]], k: "Катод ионы аз, E < E° ✓.", m: ["Q-ды төңкеріп алу.", "E°(анод) таңбасын ескермеу.", "0,0592-ні z-ке бөлмеу."], h: ["E° = " + D(E0, 2) + " В.", "Q = c(анод)/c(катод).", "lg Q = " + D(lg(q), 2) + "."], x: [[E0 + .0296 * lg(q), "Q төңкеріліп алынған: алымында анод ионы тұрады."], [E0 - .0592 * lg(q), "0,0592-ні z = 2-ге бөлу керек."], [E0, "Концентрациялар ескерілмеген."]] });
  }
  function ne3() {
    var cc = pick([.1, .5, 1]), dl = pick([.03, .04, .05, .06, .07, .08]), x = cc * Math.pow(10, -dl / .0296);
    return Q("p_ne", "Cu | Cu²⁺ (x М) || Cu²⁺ (" + c(cc) + " М) | Cu концентрациялық элементінің ЭҚК-сі 25 °C-та " + c(dl) + " В. Анод жағындағы x концентрациясын табыңыз.", x, "М", { tol: .04, g: [["E", c(dl) + " В"], ["c(катод)", c(cc) + " М"], ["z", "2"]], f: "x", i: "Екі электрод бірдей, сондықтан E° = 0. Кернеу тек концентрация айырмасынан пайда болады.",
      s: [["Нернст", "E = (0,0592/2)·lg(c(катод)/x)"], ["Логарифм", "lg(c/x) = E/0,0296", c(dl) + "/0,0296", D(dl / .0296, 3)], ["Қатынас", "c/x = 10^{" + D(dl / .0296, 3) + "}", "", N(cc / x)], ["Жауап", "x = " + c(cc) + "/" + N(cc / x), "", N(x) + " М"]], k: "Анод жағы сұйығырақ: x < " + c(cc) + " М ✓.", m: ["E° = 0 екенін ұмыту.", "Анод жағын қоюырақ деп алу.", "10 дәрежесінің орнына e дәрежесін алу."], h: ["E° = 0.", "lg(c/x) = E/0,0296.", "lg(c/x) = " + D(dl / .0296, 3) + "."], x: [[cc * Math.pow(10, -dl / .0592), "z = 2 ескерілмеген."], [cc * Math.pow(10, dl / .0296), "Анод сұйық ерітіндіде болады, қатынас төңкерілген."]] });
  }
  G.p_ne = [ne1, ne2, ne3];
  var AN = [["Zn", 2, 65.38], ["Li", 1, 6.94], ["Pb", 2, 207.2], ["Al", 3, 26.98], ["Mg", 2, 24.305]];
  function ba1() {
    var q = pick([500, 1000, 2000, 3000, 4000, 5000]), x = q / 1000 * 3600 / FD;
    return Q("p_ba", "Сыйымдылығы " + q + " мА·сағ аккумулятор толық разрядталғанда неше моль электрон өтеді?", x, "моль", { g: [["Q", q + " мА·сағ"], ["F", "96485 Кл/моль"]], f: "n(e⁻)", i: "Сыйымдылық — заряд. Оны кулонға айналдырып, Фарадей тұрақтысына бөлеміз.", s: [["Ампер-сағат", "", q + "/1000", c(q / 1000) + " А·сағ"], ["Кулон", "·3600 с", "", N(q * 3.6) + " Кл"], ["Электрон", "n = Q/F", N(q * 3.6) + "/96485", N(x) + " моль"]], k: "1 моль электрон ≈ 26,8 А·сағ ✓.", m: ["мА-ді А-ге айналдырмау.", "Сағатты секундқа айналдырмау.", "F-ке көбейту."], h: ["1 А·сағ = 3600 Кл.", "n = Q/F.", "Q = " + N(q * 3.6) + " Кл."], x: [[x * 1000, "мА А-ге айналдырылмаған."], [x / 3600, "Сағат секундқа айналдырылмаған."]] });
  }
  function ba2() {
    var a = pick(AN), q = pick([1, 2, 2.5, 4, 5, 10]), x = q * 3600 / FD / a[1] * a[2];
    return Q("p_ba", c(q) + " А·сағ заряд алу үшін анодта неше грамм " + a[0] + " тотығуы керек?", x, "г", { g: [["Q", c(q) + " А·сағ"], ["z", String(a[1])], ["M(" + a[0] + ")", c(a[2]) + " г/моль"]], f: "m(" + a[0] + ")", i: "Бір атом " + a[1] + " электрон береді, сондықтан металл мөлшері электрон мөлшерінен " + a[1] + " есе аз.", s: [["Заряд", "Q·3600", "", N(q * 3600) + " Кл"], ["Электрон", "n(e⁻) = Q/F", "", N(q * 3600 / FD) + " моль"], ["Металл", "n = n(e⁻)/" + a[1], "", N(q * 3600 / FD / a[1]) + " моль"], ["Масса", "m = n·M", "", N(x) + " г"]], k: "Іс жүзінде анод массасы бұдан артық алынады ✓.", m: ["z-ке бөлмеу.", "Сағатты секундқа айналдырмау.", "M орнына атом нөмірін алу."], h: ["Q = " + N(q * 3600) + " Кл.", "n(e⁻) = Q/F.", "z = " + a[1] + "."], x: [[x * a[1] * (a[1] > 1 ? 1 : 2), "Металл беретін электрон саны (z) дұрыс ескерілмеген."]] });
  }
  function ba3() {
    var h = pick([10, 20, 50, 100]), u = pick([.65, .7, .75]), n_ = h / 2.016, x = n_ * 2 * FD * u / 3.6e6;
    return Q("p_ba", h + " г сутек жұмсайтын отын элементі " + c(u) + " В кернеуде жұмыс істейді. Неше кВт·сағ электр энергиясын береді?", x, "кВт·сағ", { g: [["m(H₂)", h + " г"], ["U", c(u) + " В"], ["M(H₂)", "2,016 г/моль"]], f: "W", i: "Бір H₂ молекуласы 2 электрон береді. Энергия — заряд пен кернеудің көбейтіндісі.", s: [["Сутек", "n = m/M", h + "/2,016", N(n_) + " моль"], ["Заряд", "Q = 2·n·F", "", N(2 * n_ * FD) + " Кл"], ["Энергия", "W = U·Q", "", N(2 * n_ * FD * u) + " Дж"], ["Бірлігі", "÷ 3,6·10^{6}", "", N(x) + " кВт·сағ"]], k: "1 кг сутекке шамамен " + N(x / h * 1000) + " кВт·сағ ✓.", m: ["2 электронды ескермеу.", "Дж пен кВт·сағ-ты шатастыру.", "M(H) = 1 алу."], h: ["n(H₂) = " + N(n_) + " моль.", "Q = 2·n·F.", "1 кВт·сағ = 3,6·10^{6} Дж."], x: [[x / 2, "Бір H₂ 2 электрон береді."], [x * 2, "Сутектің молярлық массасы 2,016 г/моль."]] });
  }
  G.p_ba = [ba1, ba2, ba3];
  var NM = { p_ne: "Нернст теңдеуі", p_ba: "Ток көздері" }; for (var k in NM) { P.NM[k] = NM[k]; try { if (window.TKN) TKN[k] = NM[k]; } catch (e) {} }
})(0);
/* ELEC-END */