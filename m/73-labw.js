/* LABW-BEGIN */
/* chembilim · V303: «Зертханалық жұмыс» — толық орындалатын үш жұмыс: сірке суын титрлеу, судың кермектігі (ЭДТА), NiSO₄·7H₂O алу.
   Әр қадамда шешімді оқушы қабылдайды; қате таңдаса, салдары түсіндіріледі. Өлшеу нәтижелері әр іске қосқанда кездейсоқ (модельдік деректер),
   есеп оқушының өз өлшемімен тексеріледі. Молярлық массалар: NiCO₃ 118,70; NiSO₄·7H₂O 280,85; CH₃COOH 60,05 г/моль. */
(function boot(n) {
  if (window.CHB_LABWORK) return;
  if (!window.CHB_TRI2) { if ((n || 0) < 400) setTimeout(function () { boot((n || 0) + 1); }, 50); return; }
  window.CHB_LABWORK = 1;
  function c(v, d) { return v.toFixed(d).replace(".", ","); }
  function rnd(a, b) { return a + (b - a) * Math.random(); }
  function num(s) { s = String(s).trim().replace(/\s/g, "").replace(",", "."); return s === "" ? NaN : +s; }

  /* ---------- суреттер ---------- */
  function burette(o) {
    var f = Math.max(0, Math.min(1, 1 - o.v / 25)), y = 22 + (1 - f) * 128;
    return '<svg viewBox="0 0 320 300" role="img" aria-label="Бюретка мен колба, жұмсалған көлем ' + c(o.v, 2) + ' мл"><path class="lw-m" d="M52 286H150M74 286V14M74 40H150M74 128H150"/><rect class="lw-g" x="150" y="16" width="20" height="146" rx="3"/><rect x="152" y="' + y.toFixed(1) + '" width="16" height="' + (160 - y).toFixed(1) + '" fill="' + (o.bc || "#c9e2ee") + '"/>' + [0, 5, 10, 15, 20, 25].map(function (k) { return '<path class="lw-t" d="M170 ' + (22 + k / 25 * 128) + 'h7"/><text class="ec-tx s" x="181" y="' + (26 + k / 25 * 128) + '">' + k + "</text>"; }).join("") + '<rect x="146" y="162" width="28" height="7" rx="3" fill="#2f8a7e"/><path class="lw-g" d="M156 169V184L160 192L164 184V169Z"/>' + (o.drop ? '<circle class="lw-dr" cx="160" cy="200" r="3.5" fill="#9cc7da"/>' : "") +
      '<path d="M134 248L112 274Q108 284 120 284H200Q212 284 208 274L186 248Z" fill="' + o.col + '" class="lw-l"/><path class="lw-g" d="M148 206V224L110 272Q104 286 120 286H200Q216 286 210 272L172 224V206M144 206H176"/></svg>';
  }
  function beaker(o) {
    var s = '<svg viewBox="0 0 320 260" role="img" aria-label="' + (o.l || "Стакан") + '">';
    if (o.flame) s += '<path d="M160 214Q178 232 172 246Q166 254 160 254Q154 254 148 246Q142 232 160 214Z" fill="#f08a3c"/><path class="lw-m" d="M96 212H224M108 212V256M212 212V256"/>';
    if (o.k === "fun") s += '<path class="lw-g" d="M100 24L156 92V130H164V92L220 24Z"/><path d="M112 30L160 88L208 30Z" fill="#f4f1e6" stroke="#b9b29a"/>' + (o.ppt ? '<path d="M140 64L160 88L180 64Z" fill="' + o.ppt + '"/>' : "") + '<path class="lw-g" d="M112 140V240Q112 250 122 250H198Q208 250 208 240V140"/><rect x="114" y="184" width="92" height="64" rx="6" fill="' + o.col + '"/>';
    else if (o.k === "dish") s += '<path class="lw-g" d="M70 170Q80 214 160 214Q240 214 250 170Z"/><path d="M' + (o.lv ? "82 184Q96 210 160 210Q224 210 238 184Z" : "96 196Q112 211 160 211Q208 211 224 196Z") + '" fill="' + o.col + '"/>';
    else if (o.k === "cr") { s += '<path class="lw-g" d="M70 170Q80 214 160 214Q240 214 250 170Z"/>'; for (var i = 0; i < (o.n || 26); i++) { var x = 98 + i * 37 % 124, y = 200 - i * 23 % 24, w = 7 + i % 4 * 3; s += '<path d="M' + x + " " + y + "l" + w + " -5l5 4l-" + w + ' 6Z" fill="' + ["#3fae7e", "#2f9068", "#5fc497"][i % 3] + '" stroke="#1f6b4c" stroke-width=".8"/>'; } }
    else { s += '<rect x="92" y="' + (212 - (o.h || 80)) + '" width="136" height="' + (o.h || 80) + '" rx="6" fill="' + o.col + '"/><path class="lw-g" d="M86 80H90V202Q90 214 102 214H218Q230 214 230 202V80H234"/>'; if (o.ppt) s += '<path d="M94 204Q120 192 160 198Q204 190 226 204V206Q226 212 218 212H102Q94 212 94 206Z" fill="' + o.ppt + '"/>'; if (o.gas) for (var j = 0; j < 14; j++) s += '<circle class="ec-bb lw-b" style="animation-delay:' + (j * .17) + 's" cx="' + (108 + j * 41 % 106) + '" cy="' + (196 - j * 29 % 60) + '" r="' + (3 + j % 3) + '"/>'; }
    return s + "</svg>";
  }

  /* ---------- жұмыстар ---------- */
  function vinegar() {
    var c0 = rnd(.95, 1.55), V = c0 / 10 * 10 / .1; /* мл NaOH: 10 мл сұйытылған (10 есе) үлгіге */
    return { id: "vin", t: "Сірке суының концентрациясын анықтау", time: "≈ 10 мин",
      aim: "Дүкеннен алынған ас сіркесіндегі CH₃COOH массалық үлесін қышқыл-негіздік титрлеумен анықтау.",
      safe: "Көзілдірік пен қолғап киіңіз. 0,1 М NaOH теріге тисе, бірден сумен шайыңыз.",
      steps: [
        { h: "Сұйылту", q: "Ас сіркесі тікелей титрлеуге тым қою. 10,00 мл сірке суын өлшеп, 100,0 мл-ге дейін сұйылту керек. Қай ыдыстар жүйесін аласыз?", pic: beaker({ col: "#f3ead2", h: 60 }), o: [["Пипетка және өлшеуіш колба", 1, "Дұрыс. Пипетка мен өлшеуіш колба дәл көлемге арналған."], ["Мензурка және стакан", 0, "Стакандағы белгілердің қателігі ≈ 5 %. Бүкіл нәтиже сонша дәлсіз болады."], ["Мензурка және конус колба", 0, "Конус колба көлем өлшеуге арналмаған, белгісі жуық."]] },
        { h: "Колбаны шаю", q: "Титрленетін конус колбаны жұмыс алдында немен шаясыз?", pic: beaker({ col: "#e4eef2", h: 24 }), o: [["Дистилденген сумен", 1, "Дұрыс. Колбада қалған су қышқылдың моль санын өзгертпейді."], ["Анықталатын сірке ерітіндісімен", 0, "Қабырғасында қалған қышқыл аликвотаға қосылып, нәтижені арттырады."], ["NaOH ерітіндісімен", 0, "Қалған сілті қышқылдың бір бөлігін бейтараптап, нәтижені кемітеді."]] },
        { h: "Индикатор", q: "10,00 мл сұйытылған сіркені колбаға құйдыңыз. Әлсіз қышқылды күшті негізбен титрлегенде эквиваленттік нүкте pH ≈ 8,5-те болады. Индикатор?", pic: beaker({ col: "#edf3f5", h: 36 }), o: [["Фенолфталеин (8,2–10)", 1, "Дұрыс. Түс ауысу аралығы эквиваленттік нүктені қамтиды."], ["Метилоранж (3,1–4,4)", 0, "Ол түсін тым ерте, қышқылдың бір бөлігі ғана бейтараптанғанда өзгертеді."], ["Индикатор керек емес", 0, "Барлық ерітінді түссіз: соңғы нүктені көзбен көре алмайсыз."]] },
        { titr: 1, h: "Титрлеу", V: V, sd: .05, q: "0,1000 М NaOH қосыңыз. Ерітінді 30 секунд бойы әлсіз қызғылт болып тұрса, тоқтаңыз. Екі нәтиже 0,10 мл-ден аспай сәйкес келуі керек.", c0: "#eef3f5", c1: "#f6bfd6", c2: "#d6327f", bc: "#c9e2ee" },
        { calc: 1, h: "Есептеу: концентрация", q: function (D) { return "Орташа көлем " + c(D.V, 2) + " мл. Сұйытылған ерітіндідегі c(CH₃COOH) неше моль/л?"; }, a: function (D) { return .1 * D.V / 10; }, u: "моль/л", d: 4, hint: "CH₃COOH + NaOH → CH₃COONa + H₂O, қатынас 1 : 1. c = c(NaOH)·V(NaOH) / V(аликвота)." },
        { calc: 1, h: "Есептеу: массалық үлес", q: function (D) { return "Бастапқы сірке 10 есе қою: c = " + c(D.V / 10, 3) + " моль/л. Тығыздығы 1,01 г/мл болса, ω(CH₃COOH) неше пайыз?"; }, a: function (D) { return D.V / 10 * 60.05 / 10.1; }, u: "%", d: 2, hint: "1 л ерітіндідегі қышқыл массасы c·M, ерітінді массасы 1010 г. ω = c·60,05 / 1010 · 100 %." }
      ],
      res: function (D) { var w = D.V / 10 * 60.05 / 10.1; return "ω(CH₃COOH) = " + c(w, 2) + " %. " + (w > 7.4 ? "Затбелгідегі 9 %-дық сірке үшін бұл " + (w > 8.6 ? "сәйкес" : "төмен") + " нәтиже." : "Бұл 6 %-дық ас сіркесіне жақын."); } };
  }
  function hardness() {
    var H = rnd(3.2, 9.4), V = H / 2 * .1 / .05; /* мл ЭДТА: 100 мл су, 0,0500 М */
    return { id: "hard", t: "Судың жалпы кермектігін анықтау", time: "≈ 8 мин",
      aim: "Ауыз судағы Ca²⁺ пен Mg²⁺ иондарының жалпы мөлшерін ЭДТА-мен титрлеп табу.",
      safe: "Аммиакты буфердің иісі өткір: желдетілетін жерде жұмыс істеңіз.",
      steps: [
        { h: "Сынама алу", q: "Крандағы суды қалай аласыз?", pic: beaker({ col: "#d7e9f1", h: 90 }), o: [["Суды 2–3 минут ағызып, содан кейін ыдысты сол сумен шайып аламын", 1, "Дұрыс. Құбырда тұрып қалған су ағып кетеді, ыдыс сынама суымен шайылады."], ["Кранды ашқан бойда бірінші порциясын аламын", 0, "Түнде құбырда тұрған суда темір мен мыс көп болуы мүмкін, ол орташа құрамды көрсетпейді."], ["Қайнатып, суытып аламын", 0, "Қайнатқанда гидрокарбонат ыдырап, CaCO₃ тұнбаға түседі: кермектік төмен шығады."]] },
        { h: "Орта", q: "100,0 мл су өлшедіңіз. ЭДТА Ca²⁺ пен Mg²⁺-ні берік байланыстыруы үшін қандай орта керек?", pic: beaker({ col: "#d7e9f1", h: 80 }), o: [["pH ≈ 10, аммиакты буфер", 1, "Дұрыс. pH төмен болса, Mg-ЭДТА кешені әлсіз; тым жоғары болса, Mg(OH)₂ тұнбаға түседі."], ["pH ≈ 4, ацетатты буфер", 0, "Қышқыл ортада H⁺ ЭДТА-ны протондайды, кешен толық түзілмейді."], ["pH ≈ 13, NaOH", 0, "Mg(OH)₂ тұнбаға түседі, тек Ca²⁺ титрленеді. Мұны кальцийді бөлек анықтауда қолданады."]] },
        { h: "Индикатор", q: "Эриохром қара Т қостыңыз. Титрлеуге дейін ерітіндінің түсі қандай болуы керек?", pic: beaker({ col: "#b5476a", h: 84 }), o: [["Шарап-қызыл: индикатор Mg²⁺-мен байланысқан", 1, "Дұрыс. ЭДТА Mg²⁺-ні тартып алғанда бос индикатор көк түске ауысады."], ["Көк: индикатор бос", 0, "Көк түс Ca²⁺ пен Mg²⁺ қалмағанда ғана пайда болады, бұл — титрлеудің соңы."], ["Түссіз", 0, "Индикатордың екі күйі де түсті."]] },
        { titr: 1, h: "Титрлеу", V: V, sd: .03, q: "0,0500 М ЭДТА қосыңыз. Қызылдан таза көкке ауысқанда тоқтаңыз. Күлгін реңк қалса, әлі ерте.", c0: "#b5476a", c1: "#6f4f9e", c2: "#3a62b5", bc: "#dfe9ee", edta: 1 },
        { calc: 1, h: "Есептеу: иондар мөлшері", q: function (D) { return "Орташа көлем " + c(D.V, 2) + " мл. 1 л суда Ca²⁺ пен Mg²⁺ барлығы неше ммоль?"; }, a: function (D) { return .05 * D.V / .1; }, u: "ммоль/л", d: 2, hint: "ЭДТА екі ионмен де 1 : 1 қатынаста әрекеттеседі. n = c·V (ммоль), содан кейін 0,1000 л-ге бөліңіз." },
        { calc: 1, h: "Есептеу: кермектік", q: function (D) { return "Кермектікті ммоль-экв/л бірлігінде табыңыз (ион заряды 2+)."; }, a: function (D) { return D.V; }, u: "ммоль-экв/л", d: 2, hint: "1 ммоль екі зарядты ион = 2 ммоль-экв." }
      ],
      res: function (D) { return "Жалпы кермектік " + c(D.V, 2) + " ммоль-экв/л: " + (D.V < 4 ? "жұмсақтау су." : D.V < 8 ? "орташа кермек су." : "кермек су, сабын нашар көпіршиді, қақ көп тұрады."); } };
  }
  function nickel() {
    var y = rnd(.62, .86), m = y * .05 * 280.85;
    return { id: "ni", t: "Никель сульфатының кристаллогидратын алу", time: "≈ 8 мин",
      aim: "NiCO₃ пен күкірт қышқылынан NiSO₄·7H₂O кристалдарын алып, шығымын есептеу.",
      safe: "Никель тұздары аллергия тудырады әрі канцероген: қолғап киіңіз, шаңын жұтпаңыз, қалдығын арнайы ыдысқа құйыңыз.",
      steps: [
        { h: "Мөлшерін таңдау", q: "0,0500 моль NiCO₃ (5,94 г) алдық. Таза тұз алу үшін қай зат артық болуы керек?", pic: beaker({ col: "#e3ecef", h: 60, ppt: "#a9cf9f" }), o: [["NiCO₃: ол ерімейді, артығын сүзіп бөлеміз", 1, "Дұрыс. Қышқыл толық жұмсалады, ерімеген карбонат сүзгіде қалады."], ["H₂SO₄: реакция тез жүреді", 0, "Артық қышқыл ерітіндіде қалып, буландырғанда қоюланады, кристалдарды ластайды."], ["Екеуі де дәл тең болуы керек", 0, "Іс жүзінде дәл теңестіру қиын: қышқыл сәл артық болса, оны бөліп алу мүмкін емес."]] },
        { h: "Араластыру", q: "Реагенттерді қалай қосасыз?", pic: beaker({ col: "#9ed3b4", h: 84, ppt: "#a9cf9f", gas: 1 }), o: [["Қышқылға карбонатты аздап қосып, араластырамын", 1, "Дұрыс. NiCO₃ + H₂SO₄ → NiSO₄ + CO₂↑ + H₂O. Газ бірқалыпты бөлінеді."], ["Барлық карбонатты бірден саламын", 0, "CO₂ бірден бөлініп, ерітінді көбіктеніп, ыдыстан асып төгіледі."], ["Қоспаны жабық колбада қыздырамын", 0, "CO₂ шыға алмай, қысым өседі: колба жарылуы мүмкін."]] },
        { h: "Реакцияның соңы", q: "Реакцияның аяқталғанын қалай білесіз?", pic: beaker({ col: "#7cc79f", h: 84, ppt: "#a9cf9f" }), o: [["Жаңа порция карбонат қосқанда көпіршік шықпайды", 1, "Дұрыс. Қышқыл таусылды, аздаған карбонат ерімей қалды."], ["Ерітінді жасыл болғанда", 0, "Ерітінді реакцияның басынан-ақ жасыл болады, бұл соңын білдірмейді."], ["5 минут өткенде", 0, "Уақыт температура мен бөлшек өлшеміне байланысты, белгі бола алмайды."]] },
        { h: "Бөлу", q: "Ерітіндіні артық NiCO₃-тен қалай бөлесіз?", pic: beaker({ k: "fun", col: "#7cc79f", ppt: "#a9cf9f" }), o: [["Сүземін, сүзіндіні аламын", 1, "Дұрыс. Керекті тұз ерітіндіде, яғни сүзіндіде."], ["Сүземін, сүзгідегі тұнбаны аламын", 0, "Сүзгіде реакцияласпаған NiCO₃ қалды, керекті тұз ерітіндімен өтіп кетті."], ["Буландырып, қалдығын аламын", 0, "Сонда NiCO₃ пен NiSO₄ бірге қалады."]] },
        { h: "Буландыру", q: "Ерітіндіні қашанға дейін буландырасыз?", pic: beaker({ k: "dish", col: "#55b187", lv: 1, flame: 1 }), o: [["Бетінде алғашқы кристалдар көрінгенше", 1, "Дұрыс. Ерітінді ыстықта қанықты, суығанда артығы кристалданады."], ["Толық құрғағанша", 0, "Кристалл суы кетіп, сары NiSO₄ ұнтағы қалады, құрғақ тұз шашырайды."], ["1–2 минут қана", 0, "Ерітінді қанықпайды, суытқанда кристалл түспейді не өте аз түседі."]] },
        { h: "Суыту", q: "Ірі, таза кристалл керек. Қалай суытасыз?", pic: beaker({ k: "cr", n: 14 }), o: [["Бөлме температурасында баяу, қозғамай", 1, "Дұрыс. Аз кристалл өзегі түзіліп, ірі болып өседі."], ["Мұзды суда тез, араластырып", 0, "Көп ұсақ кристалл бірден түседі, арасында аналық ерітінді қамалып, тазалығы төмендейді."], ["Қайнатуды жалғастырамын", 0, "Ыстық ерітіндіде тұз еріп тұрады, кристалл түспейді."]] },
        { h: "Жуу мен кептіру", q: "Кристалдарды сүзіп алдық. Ары қарай?", pic: beaker({ k: "cr", n: 30 }), o: [["Аз мөлшер мұздай сумен жуып, сүзгі қағаз арасында кептіремін", 1, "Дұрыс. Суық суда тұз аз ериді, кристалл суы сақталады."], ["Ыстық сумен мол жуамын", 0, "Кристалдардың көбі еріп кетеді, шығым күрт азаяды."], ["Кептіргіш шкафта 150 °C-та кептіремін", 0, "Кристалл суын жоғалтады: өнім NiSO₄·7H₂O болмай қалады."]] },
        { calc: 1, h: "Есептеу: теориялық масса", q: function () { return "H₂SO₄ мөлшері 0,0500 моль болды (шектеуші реагент). NiSO₄·7H₂O теориялық массасы неше грамм? M = 280,85 г/моль."; }, a: function () { return .05 * 280.85; }, u: "г", d: 2, hint: "1 моль H₂SO₄-тен 1 моль NiSO₄·7H₂O шығады. m = n·M." },
        { calc: 1, h: "Есептеу: шығым", q: function (D) { return "Таразы " + c(D.m, 2) + " г көрсетті. Шығымы неше пайыз?"; }, a: function (D) { return D.m / (.05 * 280.85) * 100; }, u: "%", d: 1, hint: "η = m(іс жүзінде) / m(теориялық) · 100 %." }
      ], d0: { m: m },
      res: function (D) { return "Алынғаны " + c(D.m, 2) + " г, шығымы " + c(D.m / 14.0425 * 100, 1) + " %. Шығынның басты себебі: тұздың бір бөлігі аналық ерітіндіде және жуған суда қалады."; } };
  }
  var WK = [vinegar, hardness, nickel];

  /* ---------- қозғалтқыш ---------- */
  function run(host, mk, back) {
    var W = mk(), i = 0, D = W.d0 || {}, err = [], log = [], T = null, tried, raf;
    function head() { return '<div class="lw-h"><button type="button" class="btn" data-b>← Жұмыстар</button><b>' + W.t + '</b></div><div class="lw-pg" aria-hidden="true"><i style="width:' + Math.round(i / W.steps.length * 100) + '%"></i></div>'; }
    function draw() {
      if (i >= W.steps.length) return fin(); var s = W.steps[i]; tried = 0; if (s.titr) return titr(s);
      if (s.calc) { host.innerHTML = head() + '<h4>' + (i + 1) + ". " + s.h + '</h4><p class="lw-q">' + s.q(D) + '</p><form class="lw-f"><label>Жауап, ' + s.u + '<input type="text" inputmode="decimal" autocomplete="off"></label><button type="submit" class="btn pri">Тексеру</button></form><div class="ec-fb" aria-live="polite"></div>'; return; }
      host.innerHTML = head() + '<div class="lw-2"><div class="lw-p">' + s.pic + '</div><div><h4>' + (i + 1) + ". " + s.h + '</h4><p class="lw-q">' + s.q + '</p><div class="ec-g1">' + s.o.map(function (o, k) { return [Math.random(), k]; }).sort(function (a, b) { return a[0] - b[0]; }).map(function (q) { return '<button type="button" class="ec-op eq" data-o="' + q[1] + '">' + s.o[q[1]][0] + "</button>"; }).join("") + '</div><div class="ec-fb" aria-live="polite"></div></div></div>';
    }
    function next(label) { return '<button type="button" class="btn pri" data-n>' + (label || "Келесі қадам") + "</button>"; }
    /* титрлеу */
    function titr(s) {
      if (!T || T.s !== s) T = { s: s, R: [], v: 0, eq: s.V + rnd(-s.sd, s.sd), over: 0 };
      host.innerHTML = head() + '<div class="lw-2"><div class="lw-p"></div><div><h4>' + (i + 1) + ". " + s.h + '</h4><p class="lw-q">' + s.q + '</p><p class="ec-V"></p><div class="ec-seg"><button type="button" data-v="1">+1 мл</button><button type="button" data-v="0.1">+0,1 мл</button><button type="button" data-v="0.05">1 тамшы</button><button type="button" class="lw-s" data-stop>Тоқтату, жазу</button></div><div class="lw-tb"></div><div class="ec-fb" aria-live="polite"></div></div></div>'; upd();
    }
    function col() { var s = T.s, d = T.v - T.eq; if (s.edta) return d < -.25 ? s.c0 : d < 0 ? s.c1 : s.c2; return d < 0 ? s.c0 : d < .12 ? s.c1 : s.c2; }
    function upd(drop) {
      host.querySelector(".lw-p").innerHTML = burette({ v: T.v, col: col(), bc: T.s.bc, drop: drop }); host.querySelector(".ec-V").innerHTML = "<small>Жұмсалған көлем</small>" + c(T.v, 2) + " мл";
      host.querySelector(".lw-tb").innerHTML = T.R.length ? '<table class="lw-t1"><tr><th>Өлшеу</th><th>V, мл</th></tr>' + T.R.map(function (r, k) { return "<tr><td>" + (k + 1) + "</td><td>" + c(r, 2) + "</td></tr>"; }).join("") + "</table>" : "";
    }
    function stop() {
      var d = T.v - T.eq, fb = host.querySelector(".ec-fb"), s = T.s;
      if (d < 0) { err.push("Титрлеу ерте тоқтатылды"); fb.innerHTML = "<p>Әлі ерте: түс тұрақты өзгерген жоқ. Тамшылап жалғастырыңыз.</p>"; return; }
      if (d > .16) { err.push("Титрант артық құйылды (" + c(T.v, 2) + " мл)"); log.push("Жарамсыз өлшеу: " + c(T.v, 2) + " мл"); T.v = 0; T.eq = s.V + rnd(-s.sd, s.sd); upd(); fb.innerHTML = "<p><b>Асып кетті.</b> " + (s.edta ? "Түс өзгергеннен кейін де ЭДТА құйылды." : "Ерітінді қою таңқурай түсті болды.") + " Бұл өлшеу есепке кірмейді, жаңа аликвота алыңыз. Соңғы 1 мл-ді тамшылап қосыңыз.</p>"; return; }
      T.R.push(T.v); var ok = null, a, b; for (a = 0; a < T.R.length; a++) for (b = a + 1; b < T.R.length; b++) if (Math.abs(T.R[a] - T.R[b]) <= .1001) ok = [T.R[a], T.R[b]];
      if (ok) { D.V = (ok[0] + ok[1]) / 2; D.R = T.R.slice(); upd(); [].forEach.call(host.querySelectorAll("[data-v],[data-stop]"), function (q) { q.disabled = true; }); fb.innerHTML = "<p><b>Екі нәтиже сәйкес.</b> Орташасы " + c(D.V, 2) + " мл.</p>" + next(); return; }
      T.v = 0; T.eq = s.V + rnd(-s.sd, s.sd); upd(); fb.innerHTML = "<p>Жазылды. " + (T.R.length === 1 ? "Бір өлшеуге сенуге болмайды: тағы бір рет титрлеңіз." : "Айырма 0,10 мл-ден үлкен, тағы бір өлшеу керек.") + "</p>";
    }
    function fin() {
      var hx = '<h4>Жұмыс аяқталды</h4><dl class="lw-dl"><dt>Мақсаты</dt><dd>' + W.aim + "</dd>" + (D.R ? "<dt>Өлшеулер</dt><dd>" + D.R.map(function (r) { return c(r, 2) + " мл"; }).join("; ") + "; есепке алынған орташасы " + c(D.V, 2) + " мл</dd>" : "") + "<dt>Есептеулер</dt><dd>" + log.filter(function (l) { return !/^Жарамсыз/.test(l); }).join("<br>") + "</dd><dt>Қорытынды</dt><dd><b>" + W.res(D) + "</b></dd><dt>Қателер</dt><dd>" + (err.length ? err.filter(function (e, k) { return err.indexOf(e) === k; }).map(function (e, k) { return (k + 1) + ") " + e; }).join("; ") : "Қатесіз орындалды") + "</dd></dl>";
      host.innerHTML = head() + '<div class="lw-r">' + hx + '</div><div class="ec-seg"><button type="button" data-pr>Есепті басып шығару</button><button type="button" data-re>Жаңа деректермен қайталау</button></div>'; host._r = hx;
    }
    function onclick(e) {
      var b = e.target.closest("button"); if (!b || !host.contains(b)) return; var s = W.steps[i];
      if (b.hasAttribute("data-b")) { off(); back(); } else if (b.hasAttribute("data-n")) { i++; draw(); host.scrollIntoView({ block: "nearest" }); }
      else if (b.hasAttribute("data-re")) { off(); run(host, mk, back); }
      else if (b.hasAttribute("data-pr")) { var w = window.open("", "_blank"); if (!w) return; w.document.write('<!doctype html><html lang="kk"><head><meta charset="utf-8"><title>' + W.t + '</title><style>body{font:16px/1.5 system-ui,sans-serif;max-width:720px;margin:32px auto;padding:0 20px;color:#111}dt{font-weight:700;margin-top:14px}dd{margin:2px 0 0}h1{font-size:22px}.f{margin-top:24px}</style></head><body><h1>Зертханалық жұмыс: ' + W.t + "</h1>" + host._r.replace(/<h4>.*?<\/h4>/, "") + '<p class="f">Аты-жөні: ______________________ Күні: ______________</p><p>chembilim · модельдік деректер</p></body></html>'); w.document.close(); w.focus(); setTimeout(function () { w.print(); }, 250); }
      else if (b.hasAttribute("data-v")) { T.v = Math.min(25, Math.round((T.v + +b.getAttribute("data-v")) * 100) / 100); upd(1); }
      else if (b.hasAttribute("data-stop")) stop();
      else if (b.hasAttribute("data-o")) { var o = s.o[+b.getAttribute("data-o")], f = host.querySelector(".ec-fb"); if (o[1]) { b.classList.add("ok"); [].forEach.call(host.querySelectorAll("[data-o]"), function (q) { q.disabled = true; }); f.innerHTML = "<p>" + o[2] + "</p>" + next(); } else { b.classList.add("no"); b.disabled = true; err.push(s.h + ": " + (/^[А-ЯӘІҢҒҮҰҚӨҺ][а-яәіңғүұқөһ]/.test(o[0]) ? o[0].charAt(0).toLowerCase() + o[0].slice(1) : o[0])); f.innerHTML = "<p><b>Олай болмайды.</b> " + o[2] + "</p>"; } }
    }
    function onsub(e) {
      if (!e.target.classList.contains("lw-f")) return; e.preventDefault(); var s = W.steps[i], v = num(e.target.querySelector("input").value), a = s.a(D), f = host.querySelector(".ec-fb"); if (isNaN(v)) { f.innerHTML = "<p>Санмен жазыңыз, мысалы 0,125.</p>"; return; }
      if (Math.abs(v - a) <= Math.abs(a) * .015 + 1e-9) { e.target.querySelector("input").disabled = true; e.target.querySelector("button").disabled = true; log.push(s.h.replace("Есептеу: ", "") + " = " + c(a, s.d) + " " + s.u); f.innerHTML = "<p><b>Дұрыс:</b> " + c(a, s.d) + " " + s.u + ".</p>" + next(i === W.steps.length - 1 ? "Есепті көру" : ""); }
      else { tried++; if (tried === 1) err.push(s.h + ": қате жауап"); var r = v / a; f.innerHTML = "<p>" + (Math.abs(r - 1000) < 20 || Math.abs(r - .001) < .00002 ? "Бірлікті тексеріңіз: мл мен л шатасты." : Math.abs(r - 2) < .03 || Math.abs(r - .5) < .008 ? "Мольдік қатынасты немесе зарядты тексеріңіз: жауап дәл 2 есе өзгеше." : Math.abs(r - 10) < .2 || Math.abs(r - .1) < .002 ? "Сұйылту еселігін не үтірдің орнын тексеріңіз: 10 есе айырма бар." : "Дұрыс емес.") + "</p><p>" + s.hint + "</p>" + (tried > 2 ? "<p>Дұрыс жауабы: " + c(a, s.d) + " " + s.u + ". Шешуін қайталап шығып, енгізіңіз.</p>" : ""); }
    }
    function off() { host.removeEventListener("click", onclick); host.removeEventListener("submit", onsub); }
    host.addEventListener("click", onclick); host.addEventListener("submit", onsub);
    host.innerHTML = head() + '<p class="lw-q"><b>Мақсаты.</b> ' + W.aim + '</p><p class="lw-w"><b>Қауіпсіздік.</b> ' + W.safe + '</p><button type="button" class="btn pri" data-st>Жұмысты бастау</button>'; host.querySelector("[data-st]").onclick = draw;
  }
  VIZ.lw_all = function (el) {
    el.innerHTML = '<section class="ec lw"><div class="lw-host"></div></section>'; var h = el.querySelector(".lw-host");
    function list() { h.innerHTML = '<p class="ec-sub">Әр қадамда шешімді өзіңіз қабылдайсыз. Соңында өлшеулеріңіз бен қателеріңіз бар есеп шығады. Деректер әр жолы жаңа.</p><div class="lw-ls">' + WK.map(function (f, k) { var w = f(); return '<button type="button" class="lw-c" data-w="' + k + '"><b>' + w.t + "</b><span>" + w.aim + "</span><small>" + w.steps.length + " қадам · " + w.time + "</small></button>"; }).join("") + "</div>"; [].forEach.call(h.querySelectorAll("[data-w]"), function (b) { b.onclick = function () { run(h, WK[+b.getAttribute("data-w")], list); }; }); }
    list();
  };
  var css = document.createElement("style"); css.textContent = ".lw-ls{display:grid;grid-template-columns:repeat(auto-fit,minmax(250px,1fr));gap:16px}.lw-c{display:grid;gap:8px;align-content:start;text-align:left;padding:18px;border:1px solid var(--line2,#c5ced4);border-radius:8px;background:var(--surface,#fff);color:inherit;font:inherit;cursor:pointer}.lw-c:hover{border-color:var(--pa,#0f766e)}.lw-c:focus-visible{outline:2px solid var(--pa,#0f766e);outline-offset:2px}.lw-c b{font-size:18px}.lw-c span{font-size:15.5px;line-height:1.45}.lw-c small{color:var(--ink2,#526170)!important}" +
    ".lw-h{display:flex;flex-wrap:wrap;align-items:center;gap:12px;margin-bottom:10px}.lw-pg{height:5px;border-radius:3px;background:var(--line,#dce2e8);margin-bottom:18px;overflow:hidden}.lw-pg i{display:block;height:100%;background:var(--pa,#0f766e);transition:width .25s}.lw-2{display:grid;grid-template-columns:minmax(0,300px) minmax(0,1fr);gap:24px;align-items:start}.lw-p{border:1px solid var(--line,#dce2e8);border-radius:8px;padding:8px;background:var(--surface,#fff)}.lw-q{margin:0 0 14px}.lw-w{padding:12px 14px;border:1px solid #d9a441;border-radius:8px}" +
    ".lw-g{fill:none;stroke:var(--ink2,#526170);stroke-width:2.4;stroke-linejoin:round;stroke-linecap:round}.lw-m{fill:none;stroke:#7a858d;stroke-width:5;stroke-linecap:round}.lw-t{stroke:var(--ink2,#526170);stroke-width:1.4}.lw-l{transition:fill .35s}@media (prefers-reduced-motion:no-preference){.lw-dr{animation:lwd .5s ease-in forwards}.lw-b{animation:lwb 1.6s linear infinite}}@keyframes lwd{to{transform:translateY(46px);opacity:0}}@keyframes lwb{to{transform:translateY(-34px);opacity:0}}" +
    ".lw-f{display:flex;flex-wrap:wrap;gap:12px;align-items:end}.lw-f input{display:block;width:170px;min-height:46px;margin-top:4px;padding:8px 12px;border:1px solid var(--line2,#c5ced4);border-radius:8px;background:var(--surface,#fff);color:inherit;font:inherit}.lw-t1{border-collapse:collapse;margin:4px 0 8px}.lw-t1 td,.lw-t1 th{border:1px solid var(--line2,#c5ced4);padding:5px 14px;text-align:left}.lw-dl dt{font-weight:700;margin-top:12px}.lw-dl dd{margin:2px 0 0}.lw-s{border-color:var(--pa,#0f766e)!important;font-weight:600!important}@media (max-width:640px){.lw-2{grid-template-columns:1fr;gap:14px}.lw-p{max-width:240px;margin:0 auto;width:100%}}"; document.head.appendChild(css);
  try { var NF = window.NF = window.NF || { tabs: {} }; NF.tabs = NF.tabs || {}; NF.tabs.works = function (el) { el.innerHTML = '<div class="lw-tab"></div>'; VIZ.lw_all(el.firstChild); }; } catch (e) {}
  (window.CHB_SIMX = window.CHB_SIMX || []).push({ id: "works", grp: "Талдау және тренажерлар", t: "Зертханалық жұмыс: титрлеу, кермектік, NiSO₄", short: "Зертханалық жұмыс", d: "Үш жұмысты басынан есебіне дейін өзіңіз орындаңыз.", img: "data:image/svg+xml," + encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 180"><rect width="320" height="180" fill="#0c1622"/><rect x="152" y="14" width="16" height="76" rx="3" fill="#9cc7da"/><path d="M148 104V116L112 154Q106 166 120 166H200Q214 166 208 154L172 116V104" fill="#d6327f" stroke="#e8eef3" stroke-width="4"/></svg>'), lead: "Ыдысты, индикаторды, жағдайды өзіңіз таңдап, өлшеп, есептеңіз.", viz: ["lw_all"] });
  if (/^#(sim|labs)\b/.test(location.hash || "")) { try { if (typeof window.chbRR === "function") window.chbRR(); } catch (e) {} }
})(0);
/* LABW-END */