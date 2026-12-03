/* G10-BEGIN */
/* chembilim · «Топ 10 ойын» (V217).
   Интернеттегі химия ойындарының механикасынан шабыт алынған, мазмұны мен дизайны — өзіміздікі:
   кесте пазлы, карта соғысы, жұп табу, молекула құрастыру, алхимия, pH реті, тұнба түсі (аркада),
   өнімді табу, айналу тізбегі, 60 секундтық символ сынағы. Түстер — сайттың режим токендері (--pa т.б.). */
(function boot(n) {
  if (window.CHB_G10) return;
  if (!window.PAGES || !PAGES.play || typeof window.pageHead !== "function" || typeof window.EL_RAW !== "string") { if ((n || 0) < 400) setTimeout(function () { boot((n || 0) + 1); }, 50); return; }
  window.CHB_G10 = 1;

  /* ---------- көмекшілер ---------- */
  function E(s) { return String(s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }
  function shuf(a) { a = a.slice(); for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)), t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
  function pick(a) { return a[Math.floor(Math.random() * a.length)]; }
  function alive(el) { return el && document.body.contains(el); }
  function bests() { try { return JSON.parse(localStorage.getItem("chb_g10") || "{}"); } catch (e) { return {}; } }
  function saveBest(id, v) { var b = bests(), nw = !(b[id] >= v); if (nw) { b[id] = v; try { localStorage.setItem("chb_g10", JSON.stringify(b)); } catch (e) {} } return nw; }
  var EL = window.EL_RAW.split("|").slice(0, 86).map(function (r) { var t = r.split(" "); return { z: +t[0], s: t[1], n: t[2], m: parseFloat(t[3]), en: parseFloat(t[4]) || null }; });
  function el(z) { return EL[z - 1]; }
  function posOf(z) { if (z === 1) return [1, 1]; if (z === 2) return [1, 18]; if (z <= 10) return [2, z <= 4 ? z - 2 : z + 8]; if (z <= 18) return [3, z <= 12 ? z - 10 : z]; if (z <= 36) return [4, z - 18]; return [5, z - 36]; }
  /* таймер: бет ауысса өзі тоқтайды */
  function timer(box, sec, tick, end) {
    var t0 = Date.now(), add = 0, id = setInterval(function () {
      if (!alive(box)) { clearInterval(id); return; }
      var left = Math.max(0, sec + add - (Date.now() - t0) / 1000); tick(left);
      if (left <= 0) { clearInterval(id); end(); }
    }, 100);
    return { stop: function () { clearInterval(id); }, bonus: function (s) { add += s; } };
  }
  function hud(items) { return '<div class="g10-hud">' + items.map(function (x) { return '<span class="g10-st"><small>' + x[0] + '</small><b id="' + x[1] + '">' + x[2] + "</b></span>"; }).join("") + "</div>"; }
  function flash(node, ok) { if (!node) return; node.classList.remove("g10-ok", "g10-bad"); void node.offsetWidth; node.classList.add(ok ? "g10-ok" : "g10-bad"); }
  function endScreen(box, g, score, note) {
    var nw = saveBest(g.id, score), b = bests()[g.id];
    box.innerHTML = '<div class="g10-end"><div class="g10-big">' + score + '</div><p class="g10-unit">ұпай</p><p><b>' + (nw && score > 0 ? "Жаңа рекорд!" : "Рекорд: " + b) + "</b></p>" + (note ? '<div class="g10-note">' + note + "</div>" : "") +
      '<div class="g10-acts"><button type="button" class="btn pri" id="g10again">Қайта ойнау</button><a class="btn" href="#play">Барлық ойындар</a></div></div>';
    box.querySelector("#g10again").onclick = function () { g.run(box); };
    box.querySelector("#g10again").focus();
  }

  /* ---------- 1. Кестеге орналастыр ---------- */
  function gTable(box) {
    var g = this, round = 0, score = 0, lives = 5, HID = [6, 9, 12];
    function play() {
      var hide = shuf(Array.from({ length: 36 }, function (_, i) { return i + 1; })).slice(0, HID[round]), filled = {}, active = null;
      function cell(z) { var p = posOf(z), e = el(z), h = hide.indexOf(z) >= 0 && !filled[z]; return '<button type="button" class="g10-pc' + (h ? " g10-hole" : "") + '" data-z="' + z + '" style="grid-row:' + p[0] + ";grid-column:" + p[1] + '"' + (h ? ' aria-label="Бос ұяшық: ' + p[0] + "-период, " + p[1] + '-топ"' : ' tabindex="-1" aria-hidden="true"') + ">" + (h ? "?" : e.s) + "</button>"; }
      box.innerHTML = hud([["Раунд", "g10r", round + 1 + " / 3"], ["Ұпай", "g10s", score], ["Өмір", "g10l", lives]]) +
        '<p class="g10-q" id="g10q">Бос ұяшықты таңда, сосын төменнен сәйкес элементті бас.</p><div class="g10-pt">' + Array.from({ length: 36 }, function (_, i) { return cell(i + 1); }).join("") + "</div>" +
        '<div class="g10-tray" id="g10tray">' + shuf(hide).map(function (z) { return '<button type="button" class="g10-chip" data-z="' + z + '"><b>' + el(z).s + "</b><small>" + E(el(z).n) + "</small></button>"; }).join("") + "</div>";
      var pt = box.querySelector(".g10-pt"), q = box.querySelector("#g10q");
      function setActive(z) { active = z; [].forEach.call(pt.querySelectorAll(".g10-hole"), function (b) { b.classList.toggle("g10-act", +b.dataset.z === z); }); var p = posOf(z); q.innerHTML = "Белгіленген ұяшық: <b>" + p[0] + "-период, " + p[1] + "-топ</b>. Қай элемент?"; }
      function nextHole() { var h = pt.querySelector(".g10-hole"); if (h) setActive(+h.dataset.z); else { active = null; } }
      nextHole();
      pt.onclick = function (e) { var b = e.target.closest(".g10-hole"); if (b) setActive(+b.dataset.z); };
      box.querySelector("#g10tray").onclick = function (e) {
        var c = e.target.closest(".g10-chip"); if (!c || active == null) return; var z = +c.dataset.z;
        if (z === active) {
          filled[z] = 1; score += 10; var h = pt.querySelector('[data-z="' + z + '"]'); h.classList.remove("g10-hole", "g10-act"); h.textContent = el(z).s; h.removeAttribute("aria-label"); flash(h, true); c.remove(); box.querySelector("#g10s").textContent = score;
          if (!pt.querySelector(".g10-hole")) { round++; if (round < 3) { q.innerHTML = "<b>Раунд аяқталды!</b> Келесісінде бос ұяшық көбірек."; setTimeout(play, 900); } else setTimeout(function () { endScreen(box, g, score + lives * 5, "Қалған әр өмір үшін +5 ұпай. Кеңес: период — жол, топ — баған; бір топтағы элементтердің қасиеттері ұқсас."); }, 700); }
          else nextHole();
        } else {
          lives--; flash(c, false); box.querySelector("#g10l").textContent = lives; var p = posOf(z); q.innerHTML = "<b>" + el(z).s + "</b> — " + p[0] + "-период, " + p[1] + "-топта тұрады. Басқасын көр.";
          if (lives <= 0) setTimeout(function () { endScreen(box, g, score, "Өмір таусылды. Кеңес: период нөмірі — электрон қабаттарының саны, A-топ нөмірі — сыртқы электрондар саны."); }, 800);
        }
      };
    }
    play();
  }

  /* ---------- 2. Элементтер соғысы ---------- */
  function gWar(box) {
    var g = this, score = 0, combo = 0, POOL = EL.filter(function (e) { return e.z <= 56 || [79, 80, 82].indexOf(e.z) >= 0; }).filter(function (e) { return e.z <= 86; });
    var MODES = [["z", "Атомдық нөмірі (Z) үлкені қайсы?", function (e) { return e.z; }, function (v) { return "Z = " + v; }],
      ["m", "Салыстырмалы атомдық массасы үлкені қайсы?", function (e) { return e.m; }, function (v) { return "Ar ≈ " + String(Math.round(v * 10) / 10).replace(".", ","); }],
      ["en", "Электртерістілігі жоғары қайсы?", function (e) { return e.en; }, function (v) { return "χ = " + String(v).replace(".", ","); }]];
    box.innerHTML = hud([["Уақыт", "g10t", "60"], ["Ұпай", "g10s", 0], ["Серия", "g10c", "×1"]]) + '<p class="g10-q" id="g10q"></p><div class="g10-war" id="g10w"></div><p class="g10-fb" id="g10fb" aria-live="polite"></p>';
    var lock = false, cur;
    function deal() {
      var md = pick(MODES), a, b, tries = 0;
      do { a = pick(POOL); b = pick(POOL); tries++; } while ((a === b || md[2](a) == null || md[2](b) == null || md[2](a) === md[2](b)) && tries < 50);
      cur = { md: md, c: [a, b] }; lock = false;
      box.querySelector("#g10q").textContent = md[1];
      box.querySelector("#g10w").innerHTML = cur.c.map(function (e, i) { return '<button type="button" class="g10-card" data-i="' + i + '"><span class="g10-cz">' + e.z + '</span><b>' + e.s + "</b><small>" + E(e.n) + '</small><em class="g10-cv"></em></button>'; }).join('<span class="g10-vs">VS</span>');
    }
    box.querySelector("#g10w").onclick = function (e) {
      var c = e.target.closest(".g10-card"); if (!c || lock) return; lock = true;
      var i = +c.dataset.i, md = cur.md, v = cur.c.map(md[2]), win = v[0] > v[1] ? 0 : 1, ok = i === win;
      [].forEach.call(box.querySelectorAll(".g10-card"), function (k, j) { k.querySelector(".g10-cv").textContent = md[3](v[j]); k.classList.add(j === win ? "g10-win" : "g10-lose"); });
      if (ok) { combo++; score += 10 * Math.min(combo, 5); } else combo = 0;
      box.querySelector("#g10s").textContent = score; box.querySelector("#g10c").textContent = "×" + Math.max(1, Math.min(combo, 5));
      box.querySelector("#g10fb").textContent = ok ? "Дұрыс!" : "Қате: " + cur.c[win].s + " үлкен.";
      setTimeout(function () { if (alive(box) && box.querySelector("#g10w")) deal(); }, ok ? 650 : 1300);
    };
    deal();
    timer(box, 60, function (l) { var t = box.querySelector("#g10t"); if (t) t.textContent = Math.ceil(l); }, function () { endScreen(box, g, score, "Есіңде болсын: период бойымен солдан оңға электртерістілік артады, топ бойымен жоғарыдан төмен кемиді."); });
  }

  /* ---------- 3. Жұбын тап ---------- */
  var PAIRS = [["NaCl", "Ас тұзы"], ["H₂O", "Су"], ["CO₂", "Көмірқышқыл газы"], ["CaCO₃", "Бор, әктас"], ["NaHCO₃", "Ас содасы"], ["CaO", "Сөндірілмеген әк"], ["Ca(OH)₂", "Сөндірілген әк"], ["H₂SO₄", "Күкірт қышқылы"],
    ["HCl", "Тұз қышқылы"], ["NH₃", "Аммиак"], ["CH₄", "Метан"], ["C₂H₅OH", "Этил спирті"], ["CuSO₄·5H₂O", "Мыс купоросы"], ["NaOH", "Күйдіргіш натр"], ["H₂O₂", "Сутек асқын тотығы"], ["HNO₃", "Азот қышқылы"], ["Na₂CO₃", "Кальцийленген сода"], ["CH₃COOH", "Сірке қышқылы"]];
  function gMemo(box) {
    var g = this, set = shuf(PAIRS).slice(0, 8), cards = shuf(set.map(function (p, i) { return { k: i, t: p[0], f: 1 }; }).concat(set.map(function (p, i) { return { k: i, t: p[1], f: 0 }; }))), open = [], found = 0, moves = 0, lock = false, t0 = Date.now();
    box.innerHTML = hud([["Жүріс", "g10m", 0], ["Табылды", "g10f", "0 / 8"]]) + '<p class="g10-q">Формула мен оның атауын жұптастыр. Екі картаны аш.</p><div class="g10-memo" id="g10mm">' +
      cards.map(function (c, i) { return '<button type="button" class="g10-mc" data-i="' + i + '" aria-label="Жабық карта"><span class="g10-mf"></span><span class="g10-mb' + (c.f ? " g10-fm" : "") + '">' + E(c.t) + "</span></button>"; }).join("") + "</div>";
    box.querySelector("#g10mm").onclick = function (e) {
      var b = e.target.closest(".g10-mc"); if (!b || lock || b.classList.contains("g10-open")) return;
      b.classList.add("g10-open"); b.setAttribute("aria-label", cards[+b.dataset.i].t); open.push(b);
      if (open.length < 2) return;
      moves++; box.querySelector("#g10m").textContent = moves;
      var a = cards[+open[0].dataset.i], c = cards[+open[1].dataset.i];
      if (a.k === c.k && a.f !== c.f) { open.forEach(function (x) { x.classList.add("g10-done"); x.disabled = true; }); open = []; found++; box.querySelector("#g10f").textContent = found + " / 8";
        if (found === 8) { var sec = Math.round((Date.now() - t0) / 1000), sc = Math.max(10, 200 - (moves - 8) * 8 - Math.max(0, sec - 40)); setTimeout(function () { endScreen(box, g, sc, moves + " жүріс, " + sec + " секунд. Ұпай жүріс пен уақыт азайған сайын көбейеді.<br>" + set.map(function (p) { return "<b>" + p[0] + "</b> — " + E(p[1]); }).join(" · ")); }, 600); } }
      else { lock = true; setTimeout(function () { open.forEach(function (x) { x.classList.remove("g10-open"); x.setAttribute("aria-label", "Жабық карта"); }); open = []; lock = false; }, 850); }
    };
  }

  /* ---------- 4. Молекула құрастыр ---------- */
  var MOL = [["Су", { H: 2, O: 1 }, "H₂O", "H–O–H, бұрыштық пішін"], ["Хлорсутек", { H: 1, Cl: 1 }, "HCl", "H–Cl"], ["Оттек", { O: 2 }, "O₂", "O=O, қос байланыс"], ["Азот", { N: 2 }, "N₂", "N≡N, үш байланыс"],
    ["Көмірқышқыл газы", { C: 1, O: 2 }, "CO₂", "O=C=O, сызықтық"], ["Аммиак", { N: 1, H: 3 }, "NH₃", "Үшбұрышты пирамида"], ["Метан", { C: 1, H: 4 }, "CH₄", "Тетраэдр"], ["Күкіртсутек", { H: 2, S: 1 }, "H₂S", "H–S–H, бұрыштық"],
    ["Күкірт(IV) оксиді", { S: 1, O: 2 }, "SO₂", "Бұрыштық"], ["Этан", { C: 2, H: 6 }, "C₂H₆", "H₃C–CH₃"], ["Этилен", { C: 2, H: 4 }, "C₂H₄", "H₂C=CH₂"], ["Сутек асқын тотығы", { H: 2, O: 2 }, "H₂O₂", "H–O–O–H"],
    ["Күкірт қышқылы", { H: 2, S: 1, O: 4 }, "H₂SO₄", "S атомына 4 оттек байланысқан"], ["Азот қышқылы", { H: 1, N: 1, O: 3 }, "HNO₃", "H–O–NO₂"], ["Этил спирті", { C: 2, H: 6, O: 1 }, "C₂H₅OH", "CH₃–CH₂–OH"], ["Сірке қышқылы", { C: 2, H: 4, O: 2 }, "CH₃COOH", "CH₃–COOH"]];
  var ATC = { H: "#f2f4f6", C: "#3a3d42", N: "#3b62d9", O: "#e0453a", S: "#e6c23a", Cl: "#4fb35a" };
  function gMol(box) {
    var g = this, i = 0, score = 0, tray = [], list = MOL.slice(0, 6).concat(shuf(MOL.slice(6))), tm;
    box.innerHTML = hud([["Уақыт", "g10t", "90"], ["Ұпай", "g10s", 0], ["Молекула", "g10n", "1"]]) + '<p class="g10-q" id="g10q"></p><div class="g10-tr" id="g10tr" aria-live="polite"></div><p class="g10-fb" id="g10fb"></p>' +
      '<div class="g10-atoms">' + Object.keys(ATC).map(function (a) { return '<button type="button" class="g10-at" data-a="' + a + '" style="--c:' + ATC[a] + '"><i>' + a + "</i></button>"; }).join("") + "</div>" +
      '<div class="g10-acts"><button type="button" class="btn" id="g10clr">Тазалау</button><button type="button" class="btn" id="g10skip">Өткізіп жіберу</button></div>';
    function show() { var m = list[i % list.length]; box.querySelector("#g10q").innerHTML = "Құрастыр: <b>" + m[0] + "</b>"; box.querySelector("#g10n").textContent = i + 1; tray = []; draw(); box.querySelector("#g10fb").textContent = ""; }
    function draw() { box.querySelector("#g10tr").innerHTML = tray.length ? tray.map(function (a, k) { return '<button type="button" class="g10-at g10-sm" data-k="' + k + '" style="--c:' + ATC[a] + '" aria-label="' + a + ' алып тастау"><i>' + a + "</i></button>"; }).join("") : '<span class="g10-ph">Атомдарды төменнен қос</span>'; }
    function check() {
      var m = list[i % list.length], need = m[1], have = {}; tray.forEach(function (a) { have[a] = (have[a] || 0) + 1; });
      var ok = Object.keys(need).every(function (a) { return have[a] === need[a]; }) && Object.keys(have).every(function (a) { return need[a] === have[a]; });
      var over = Object.keys(have).some(function (a) { return have[a] > (need[a] || 0); });
      if (ok) { score += 10 + Object.keys(need).reduce(function (s, a) { return s + need[a]; }, 0) * 2; box.querySelector("#g10s").textContent = score; box.querySelector("#g10fb").innerHTML = "✓ <b>" + m[2] + "</b> — " + E(m[3]); flash(box.querySelector("#g10tr"), true); tm.bonus(4); i++; setTimeout(function () { if (alive(box) && box.querySelector("#g10q")) show(); }, 1100); }
      else if (over) { box.querySelector("#g10fb").textContent = "Атом артық болып кетті — басып алып таста."; flash(box.querySelector("#g10tr"), false); }
    }
    box.querySelector(".g10-atoms").onclick = function (e) { var b = e.target.closest(".g10-at"); if (!b) return; tray.push(b.dataset.a); draw(); check(); };
    box.querySelector("#g10tr").onclick = function (e) { var b = e.target.closest("[data-k]"); if (!b) return; tray.splice(+b.dataset.k, 1); draw(); box.querySelector("#g10fb").textContent = ""; };
    box.querySelector("#g10clr").onclick = function () { tray = []; draw(); };
    box.querySelector("#g10skip").onclick = function () { var m = list[i % list.length]; box.querySelector("#g10fb").innerHTML = "Жауабы: <b>" + m[2] + "</b>"; i++; setTimeout(function () { if (alive(box) && box.querySelector("#g10q")) show(); }, 1200); };
    show();
    tm = timer(box, 90, function (l) { var t = box.querySelector("#g10t"); if (t) t.textContent = Math.ceil(l); }, function () { endScreen(box, g, score, "Дұрыс құрастырылған әр молекула уақытқа +4 секунд қосады. Атомы көп молекула көбірек ұпай береді."); });
  }

  /* ---------- 5. Алхимия ---------- */
  var BASE = ["H₂", "O₂", "N₂", "Cl₂", "C", "S", "Na", "Ca", "Fe", "Cu", "Al"];
  var REC = [["H₂", "O₂", ["H₂O"], "2H₂ + O₂ → 2H₂O"], ["Na", "Cl₂", ["NaCl"], "2Na + Cl₂ → 2NaCl"], ["H₂", "Cl₂", ["HCl"], "H₂ + Cl₂ → 2HCl"], ["C", "O₂", ["CO₂"], "C + O₂ → CO₂"], ["S", "O₂", ["SO₂"], "S + O₂ → SO₂"],
    ["Fe", "S", ["FeS"], "Fe + S → FeS (t°)"], ["Ca", "O₂", ["CaO"], "2Ca + O₂ → 2CaO"], ["N₂", "H₂", ["NH₃"], "N₂ + 3H₂ ⇌ 2NH₃ (kat., t°, p)"], ["Na", "H₂O", ["NaOH"], "2Na + 2H₂O → 2NaOH + H₂↑"], ["CaO", "H₂O", ["Ca(OH)₂"], "CaO + H₂O → Ca(OH)₂"],
    ["CO₂", "H₂O", ["H₂CO₃"], "CO₂ + H₂O ⇌ H₂CO₃"], ["SO₂", "H₂O", ["H₂SO₃"], "SO₂ + H₂O ⇌ H₂SO₃"], ["NH₃", "HCl", ["NH₄Cl"], "NH₃ + HCl → NH₄Cl"], ["NaOH", "HCl", ["NaCl", "H₂O"], "NaOH + HCl → NaCl + H₂O"],
    ["Ca(OH)₂", "CO₂", ["CaCO₃"], "Ca(OH)₂ + CO₂ → CaCO₃↓ + H₂O"], ["Cu", "O₂", ["CuO"], "2Cu + O₂ → 2CuO (t°)"], ["CuO", "HCl", ["CuCl₂"], "CuO + 2HCl → CuCl₂ + H₂O"], ["CuO", "H₂", ["Cu", "H₂O"], "CuO + H₂ → Cu + H₂O (t°)"],
    ["Fe", "HCl", ["FeCl₂"], "Fe + 2HCl → FeCl₂ + H₂↑"], ["Fe", "Cl₂", ["FeCl₃"], "2Fe + 3Cl₂ → 2FeCl₃"], ["FeCl₃", "NaOH", ["Fe(OH)₃"], "FeCl₃ + 3NaOH → Fe(OH)₃↓ + 3NaCl"], ["CuCl₂", "NaOH", ["Cu(OH)₂"], "CuCl₂ + 2NaOH → Cu(OH)₂↓ + 2NaCl"],
    ["SO₂", "O₂", ["SO₃"], "2SO₂ + O₂ ⇌ 2SO₃ (kat.)"], ["SO₃", "H₂O", ["H₂SO₄"], "SO₃ + H₂O → H₂SO₄"], ["H₂SO₄", "NaOH", ["Na₂SO₄"], "H₂SO₄ + 2NaOH → Na₂SO₄ + 2H₂O"], ["C", "H₂", ["CH₄"], "C + 2H₂ → CH₄ (t°, kat.)"],
    ["CH₄", "O₂", ["CO₂", "H₂O"], "CH₄ + 2O₂ → CO₂ + 2H₂O"], ["Ca", "H₂O", ["Ca(OH)₂"], "Ca + 2H₂O → Ca(OH)₂ + H₂↑"], ["NaOH", "CO₂", ["Na₂CO₃"], "2NaOH + CO₂ → Na₂CO₃ + H₂O"], ["N₂", "O₂", ["NO"], "N₂ + O₂ ⇌ 2NO (найзағай, t°)"],
    ["NO", "O₂", ["NO₂"], "2NO + O₂ → 2NO₂"], ["NO₂", "H₂O", ["HNO₃"], "3NO₂ + H₂O → 2HNO₃ + NO"], ["H₂", "S", ["H₂S"], "H₂ + S → H₂S (t°)"], ["CuO", "H₂SO₄", ["CuSO₄"], "CuO + H₂SO₄ → CuSO₄ + H₂O"],
    ["CaCO₃", "HCl", ["CaCl₂", "CO₂"], "CaCO₃ + 2HCl → CaCl₂ + H₂O + CO₂↑"], ["Al", "O₂", ["Al₂O₃"], "4Al + 3O₂ → 2Al₂O₃"], ["Al", "HCl", ["AlCl₃"], "2Al + 6HCl → 2AlCl₃ + 3H₂↑"], ["AlCl₃", "NaOH", ["Al(OH)₃"], "AlCl₃ + 3NaOH → Al(OH)₃↓ + 3NaCl"],
    ["Na₂CO₃", "HCl", ["NaCl", "CO₂"], "Na₂CO₃ + 2HCl → 2NaCl + H₂O + CO₂↑"], ["Fe", "CuSO₄", ["FeSO₄", "Cu"], "Fe + CuSO₄ → FeSO₄ + Cu"]];
  function gAlch(box) {
    var g = this, inv = BASE.slice(), sel = null, hints = 0, ALL = {}, log = [];
    REC.forEach(function (r) { r[2].forEach(function (p) { if (BASE.indexOf(p) < 0) ALL[p] = 1; }); });
    var total = Object.keys(ALL).length, done = {};
    function find(a, b) { return REC.filter(function (r) { return (r[0] === a && r[1] === b) || (r[0] === b && r[1] === a); })[0]; }
    function draw() {
      var n = Object.keys(done).length;
      box.innerHTML = hud([["Ашылды", "g10f", n + " / " + total], ["Кеңес", "g10h", hints]]) + '<p class="g10-q" id="g10q">' + (sel ? "<b>" + sel + "</b> таңдалды. Енді екінші затты бас." : "Екі затты кезекпен бас — олар әрекеттесе ме, көр. Жаңа заттар тізімге қосылады.") + "</p>" +
        '<div class="g10-inv" id="g10inv">' + inv.map(function (s) { return '<button type="button" class="g10-it' + (s === sel ? " g10-sel" : "") + (BASE.indexOf(s) < 0 ? " g10-new" : "") + '" data-s="' + E(s) + '">' + E(s) + "</button>"; }).join("") + "</div>" +
        '<p class="g10-fb" id="g10fb" aria-live="polite">' + (log[0] || "") + '</p><div class="g10-acts"><button type="button" class="btn" id="g10hint">Кеңес (−5 ұпай)</button><button type="button" class="btn" id="g10stop">Аяқтау</button></div>' +
        (log.length > 1 ? '<details class="g10-log"><summary>Ашылған реакциялар (' + (log.length) + ")</summary><ol>" + log.map(function (l) { return "<li>" + l + "</li>"; }).join("") + "</ol></details>" : "");
      box.querySelector("#g10inv").onclick = function (e) {
        var b = e.target.closest(".g10-it"); if (!b) return; var s = b.dataset.s;
        if (!sel) { sel = s; draw(); return; } if (sel === s) { sel = null; draw(); return; }
        var r = find(sel, s); sel = null;
        if (r) { var nw = r[2].filter(function (p) { return inv.indexOf(p) < 0; }); nw.forEach(function (p) { inv.push(p); done[p] = 1; }); log.unshift((nw.length ? "✓ Жаңа: <b>" + nw.join(", ") + "</b> · " : "Бұл заттар бұрыннан бар · ") + r[3]); draw(); if (Object.keys(done).length === total) setTimeout(fin, 700); }
        else { draw(); box.querySelector("#g10fb").textContent = "Бұл жұптан бұл ойында жаңа зат шықпайды. Басқасын көр."; }
      };
      box.querySelector("#g10hint").onclick = function () { var r = REC.filter(function (r) { return inv.indexOf(r[0]) >= 0 && inv.indexOf(r[1]) >= 0 && r[2].some(function (p) { return inv.indexOf(p) < 0; }); })[0]; if (!r) return; hints++; sel = null; draw(); box.querySelector("#g10fb").innerHTML = "Кеңес: <b>" + r[0] + "</b> мен <b>" + r[1] + "</b> қосып көр."; };
      box.querySelector("#g10stop").onclick = fin;
    }
    function fin() { var n = Object.keys(done).length; endScreen(box, g, Math.max(0, n * 10 - hints * 5), n + " / " + total + " зат ашылды." + (log.length ? '<ol class="g10-ol">' + log.slice().reverse().map(function (l) { return "<li>" + l.replace(/^[^·]*· /, "") + "</li>"; }).join("") + "</ol>" : "")); }
    draw();
  }

  /* ---------- 6. pH баспалдағы (мәндер 25 °C, Ka/Kb арқылы есептелген, жуықтап) ---------- */
  var PH = [["0,1 М HCl", 1.0], ["0,01 М HCl", 2.0], ["0,1 М CH₃COOH", 2.9], ["0,1 М NH₄Cl", 5.1], ["Таза су", 7.0], ["0,1 М NaCl", 7.0], ["0,1 М NaHCO₃", 8.3], ["0,1 М CH₃COONa", 8.9],
    ["0,001 М NaOH", 11.0], ["0,1 М NH₃", 11.1], ["0,1 М Na₂CO₃", 11.7], ["0,1 М NaOH", 13.0]];
  function gPH(box) {
    var g = this, round = 0, score = 0;
    function set5() { for (var t = 0; t < 200; t++) { var s = shuf(PH).slice(0, 5).sort(function (a, b) { return a[1] - b[1]; }), ok = true; for (var i = 1; i < 5; i++) if (s[i][1] - s[i - 1][1] < 0.6) ok = false; if (ok) return s; } return [PH[0], PH[2], PH[4], PH[7], PH[11]]; }
    function play() {
      var right = set5(), items = shuf(right), order = [];
      box.innerHTML = hud([["Раунд", "g10r", round + 1 + " / 5"], ["Ұпай", "g10s", score]]) + '<p class="g10-q">Ерітінділерді <b>ең қышқылдан ең сілтілікке</b> қарай кезекпен бас.</p>' +
        '<div class="g10-phbar"><span>қышқыл</span><i></i><span>сілтілік</span></div><ol class="g10-ord" id="g10ord"></ol><div class="g10-inv" id="g10inv">' + items.map(function (x, k) { return '<button type="button" class="g10-it" data-k="' + k + '">' + E(x[0]) + "</button>"; }).join("") + '</div><p class="g10-fb" id="g10fb" aria-live="polite"></p>';
      var ord = box.querySelector("#g10ord");
      function draw() { ord.innerHTML = order.map(function (k, j) { return '<li><button type="button" class="g10-it g10-sel" data-o="' + j + '">' + (j + 1) + ". " + E(items[k][0]) + "</button></li>"; }).join(""); [].forEach.call(box.querySelectorAll("#g10inv .g10-it"), function (b) { b.hidden = order.indexOf(+b.dataset.k) >= 0; }); }
      ord.onclick = function (e) { var b = e.target.closest("[data-o]"); if (!b || ord.dataset.done) return; order.splice(+b.dataset.o, 1); draw(); };
      box.querySelector("#g10inv").onclick = function (e) {
        var b = e.target.closest("[data-k]"); if (!b) return; order.push(+b.dataset.k); draw();
        if (order.length === 5) {
          ord.dataset.done = 1; var n = 0;
          order.forEach(function (k, j) { var ok = items[k] === right[j]; if (ok) n++; var li = ord.children[j].firstChild; li.classList.add(ok ? "g10-good" : "g10-wrong"); li.innerHTML += ' <small>pH ≈ ' + String(items[k][1].toFixed(1)).replace(".", ",") + "</small>"; });
          score += n * 4 + (n === 5 ? 10 : 0); box.querySelector("#g10s").textContent = score;
          box.querySelector("#g10fb").innerHTML = (n === 5 ? "Бәрі дұрыс! " : n + " / 5 дұрыс. Дұрыс реті: " + right.map(function (x) { return E(x[0]); }).join(" → ") + ". ") + '<button type="button" class="btn pri" id="g10nx">' + (round < 4 ? "Келесі раунд" : "Нәтиже") + "</button>";
          box.querySelector("#g10nx").onclick = function () { round++; if (round < 5) play(); else endScreen(box, g, score, "Мәндер 25 °C-та Ka/Kb арқылы жуықтап есептелген. Есте сақта: күшті қышқыл мен әлсіз негізден түзілген тұз (NH₄Cl) — қышқыл, әлсіз қышқыл мен күшті негізден түзілген тұз (CH₃COONa, Na₂CO₃) — сілтілік ортада."); };
          box.querySelector("#g10nx").focus();
        }
      };
    }
    play();
  }

  /* ---------- 7. Тұнба түсі (аркада) ---------- */
  var COL = [["w", "Ақ", "#f4f5f7"], ["y", "Сары", "#f2c419"], ["b", "Көк", "#2f7fd6"], ["g", "Жасыл", "#7dbb63"], ["br", "Қызыл-қоңыр", "#9a3b17"], ["r", "Қызыл", "#c62f2f"], ["k", "Қара", "#25272b"]];
  var PPT = [["AgCl", "w"], ["BaSO₄", "w"], ["CaC₂O₄", "w"], ["ZnS", "w"], ["PbSO₄", "w"], ["Mg(OH)₂", "w"], ["Al(OH)₃", "w"], ["CaCO₃", "w"], ["AgI", "y"], ["PbI₂", "y"], ["BaCrO₄", "y"], ["PbCrO₄", "y"], ["CdS", "y"], ["Ag₃PO₄", "y"],
    ["Cu(OH)₂", "b"], ["Fe₄[Fe(CN)₆]₃", "b"], ["Ni(OH)₂", "g"], ["Cr(OH)₃", "g"], ["Fe(OH)₃", "br"], ["Ag₂CrO₄", "r"], ["Ni(DMG)₂ (диметилглиоксимат)", "r"], ["CuS", "k"], ["PbS", "k"], ["Ag₂S", "k"], ["FeS", "k"]];
  function gPpt(box) {
    var g = this, score = 0, lives = 3, combo = 0, n = 0, cur, lock, tq, bag = [];
    box.innerHTML = hud([["Ұпай", "g10s", 0], ["Өмір", "g10l", "♥♥♥"], ["Серия", "g10c", "×1"]]) + '<div class="g10-drop"><div class="g10-tube" id="g10tube"><i id="g10liq"></i></div><div><p class="g10-q" id="g10q"></p><div class="g10-tq"><i id="g10tq"></i></div></div></div>' +
      '<div class="g10-cols" id="g10cols">' + COL.map(function (c) { return '<button type="button" class="g10-col" data-c="' + c[0] + '"><i style="background:' + c[2] + '"></i>' + c[1] + "</button>"; }).join("") + '</div><p class="g10-fb" id="g10fb" aria-live="polite"></p>';
    function next() {
      if (!bag.length) bag = shuf(PPT); cur = bag.pop(); n++; lock = false;
      box.querySelector("#g10q").innerHTML = "Тұнба: <b>" + E(cur[0]) + "</b>"; box.querySelector("#g10liq").style.background = ""; box.querySelector("#g10liq").className = "";
      var dur = Math.max(2.2, 6 - n * 0.15); if (tq) tq.stop(); var bar = box.querySelector("#g10tq");
      tq = timer(box, dur, function (l) { bar.style.transform = "scaleX(" + (l / dur) + ")"; }, function () { answer(null); });
    }
    function answer(c) {
      if (lock) return; lock = true; if (tq) tq.stop(); var ok = c === cur[1], cc = COL.filter(function (x) { return x[0] === cur[1]; })[0];
      var liq = box.querySelector("#g10liq"); liq.style.background = cc[2]; liq.className = "g10-fall";
      if (ok) { combo++; score += 10 * Math.min(combo, 5); } else { combo = 0; lives--; }
      box.querySelector("#g10s").textContent = score; box.querySelector("#g10l").textContent = "♥♥♥".slice(0, Math.max(0, lives)) || "—"; box.querySelector("#g10c").textContent = "×" + Math.max(1, Math.min(combo, 5));
      box.querySelector("#g10fb").innerHTML = ok ? "Дұрыс!" : (c ? "Қате. " : "Уақыт бітті. ") + "<b>" + E(cur[0]) + "</b> — " + cc[1].toLowerCase() + " тұнба.";
      flash(box.querySelector("#g10tube"), ok);
      setTimeout(function () { if (!alive(box) || !box.querySelector("#g10q")) return; if (lives <= 0) endScreen(box, g, score, "Түстерді анықтамалықтан қайтала: «Сапалық реакциялар» бөлімінде әр тұнбаның түсі мен теңдеуі бар."); else next(); }, ok ? 650 : 1500);
    }
    box.querySelector("#g10cols").onclick = function (e) { var b = e.target.closest(".g10-col"); if (b) answer(b.dataset.c); };
    next();
  }

  /* ---------- 8. Өнімін тап ---------- */
  var PROD = [["AgNO₃ + NaCl →", "AgCl↓ + NaNO₃", ["Ag + NaClNO₃", "AgNa + ClNO₃", "реакция жүрмейді"], "AgNO₃ + NaCl → AgCl↓ + NaNO₃"],
    ["BaCl₂ + H₂SO₄ →", "BaSO₄↓ + HCl", ["BaH₂ + Cl₂SO₄", "BaS + HClO₄", "реакция жүрмейді"], "BaCl₂ + H₂SO₄ → BaSO₄↓ + 2HCl"],
    ["Zn + HCl →", "ZnCl₂ + H₂↑", ["ZnH₂ + Cl₂↑", "ZnO + HCl", "реакция жүрмейді"], "Zn + 2HCl → ZnCl₂ + H₂↑"],
    ["Cu + HCl →", "реакция жүрмейді", ["CuCl₂ + H₂↑", "CuH + Cl₂", "CuO + H₂"], "Мыс кернеу қатарында сутектен кейін тұр, сұйылтылған HCl-ден сутекті ығыстырмайды."],
    ["CaCO₃ + HCl →", "CaCl₂ + H₂O + CO₂↑", ["CaCl₂ + H₂CO₃↓", "CaO + HCl + CO₂", "CaH₂ + CO₂Cl₂"], "CaCO₃ + 2HCl → CaCl₂ + H₂O + CO₂↑"],
    ["NaOH + HCl →", "NaCl + H₂O", ["NaH + HClO", "Na + H₂O + Cl₂", "реакция жүрмейді"], "NaOH + HCl → NaCl + H₂O"],
    ["CuSO₄ + NaOH →", "Cu(OH)₂↓ + Na₂SO₄", ["Cu + Na₂SO₄ + H₂O", "CuO + NaHSO₄", "реакция жүрмейді"], "CuSO₄ + 2NaOH → Cu(OH)₂↓ + Na₂SO₄"],
    ["FeCl₃ + NaOH →", "Fe(OH)₃↓ + NaCl", ["Fe(OH)₂↓ + NaCl", "Fe + NaCl + H₂O", "FeO + NaClO"], "FeCl₃ + 3NaOH → Fe(OH)₃↓ + 3NaCl"],
    ["Fe + CuSO₄ →", "FeSO₄ + Cu", ["Fe₂(SO₄)₃ + CuO", "FeCu + SO₄", "реакция жүрмейді"], "Fe + CuSO₄ → FeSO₄ + Cu"],
    ["Na + H₂O →", "NaOH + H₂↑", ["Na₂O + H₂↑", "NaH + O₂↑", "реакция жүрмейді"], "2Na + 2H₂O → 2NaOH + H₂↑"],
    ["CaO + H₂O →", "Ca(OH)₂", ["CaH₂ + O₂", "Ca + H₂O₂", "реакция жүрмейді"], "CaO + H₂O → Ca(OH)₂"],
    ["Na₂CO₃ + HCl →", "NaCl + H₂O + CO₂↑", ["NaH + CO₂ + Cl₂", "Na₂O + HCl + CO₂", "реакция жүрмейді"], "Na₂CO₃ + 2HCl → 2NaCl + H₂O + CO₂↑"],
    ["NH₄Cl + NaOH (t°) →", "NaCl + NH₃↑ + H₂O", ["NaNH₄ + HClO", "NH₄OH↓ + NaCl", "реакция жүрмейді"], "NH₄Cl + NaOH → NaCl + NH₃↑ + H₂O"],
    ["CH₄ + O₂ →", "CO₂ + H₂O", ["C + H₂O₂", "CH₄O₂", "реакция жүрмейді"], "CH₄ + 2O₂ → CO₂ + 2H₂O"],
    ["H₂O₂ (MnO₂) →", "H₂O + O₂↑", ["H₂ + O₂↑", "H₂↑ + O₃", "реакция жүрмейді"], "2H₂O₂ → 2H₂O + O₂↑ (MnO₂ — катализатор)"],
    ["CaCO₃ (t°) →", "CaO + CO₂↑", ["Ca + CO₃", "CaC + O₃", "реакция жүрмейді"], "CaCO₃ → CaO + CO₂↑ (t°)"],
    ["Pb(NO₃)₂ + KI →", "PbI₂↓ + KNO₃", ["Pb + KNO₃ + I₂", "PbK + I(NO₃)₂", "реакция жүрмейді"], "Pb(NO₃)₂ + 2KI → PbI₂↓ + 2KNO₃"],
    ["Mg + HCl →", "MgCl₂ + H₂↑", ["MgH₂ + Cl₂↑", "MgO + HCl", "реакция жүрмейді"], "Mg + 2HCl → MgCl₂ + H₂↑"],
    ["NaCl + KNO₃ →", "реакция жүрмейді", ["NaNO₃↓ + KCl", "Na + K + Cl₂", "NaK + NO₃Cl"], "Тұнба, газ не су түзілмейді — алмасу реакциясы аяғына дейін жүрмейді."],
    ["Ag + HCl →", "реакция жүрмейді", ["AgCl↓ + H₂↑", "AgH + Cl₂", "Ag₂O + HCl"], "Күміс кернеу қатарында сутектен кейін тұр."]];
  function gProd(box) {
    var g = this, score = 0, combo = 0, bag = [], lock, cur, wrong = [];
    box.innerHTML = hud([["Уақыт", "g10t", "60"], ["Ұпай", "g10s", 0], ["Серия", "g10c", "×1"]]) + '<p class="g10-eq" id="g10q"></p><div class="g10-opts" id="g10o"></div><p class="g10-fb" id="g10fb" aria-live="polite"></p>';
    function next() { if (!bag.length) bag = shuf(PROD); cur = bag.pop(); lock = false; box.querySelector("#g10q").textContent = cur[0] + " ?"; box.querySelector("#g10o").innerHTML = shuf([cur[1]].concat(cur[2])).map(function (o) { return '<button type="button" class="g10-op">' + E(o) + "</button>"; }).join(""); }
    box.querySelector("#g10o").onclick = function (e) {
      var b = e.target.closest(".g10-op"); if (!b || lock) return; lock = true; var ok = b.textContent === cur[1];
      [].forEach.call(box.querySelectorAll(".g10-op"), function (x) { if (x.textContent === cur[1]) x.classList.add("g10-good"); else if (x === b) x.classList.add("g10-wrong"); });
      if (ok) { combo++; score += 10 * Math.min(combo, 5); } else { combo = 0; wrong.push(cur[3]); }
      box.querySelector("#g10s").textContent = score; box.querySelector("#g10c").textContent = "×" + Math.max(1, Math.min(combo, 5)); box.querySelector("#g10fb").textContent = cur[3];
      setTimeout(function () { if (alive(box) && box.querySelector("#g10o")) next(); }, ok ? 1100 : 2200);
    };
    next();
    timer(box, 60, function (l) { var t = box.querySelector("#g10t"); if (t) t.textContent = Math.ceil(l); }, function () { endScreen(box, g, score, wrong.length ? "Қайталауға:<ul>" + wrong.map(function (w) { return "<li>" + E(w) + "</li>"; }).join("") + "</ul>" : "Қатесіз ойнадың!"); });
  }

  /* ---------- 9. Айналу тізбегі ---------- */
  var CH = [[["Ca", "CaO", "Ca(OH)₂", "CaCO₃", "CaCl₂"], [["O₂", "H₂O", "HCl", "NaOH"], ["H₂O", "O₂", "CO₂", "HCl"], ["CO₂", "O₂", "H₂", "HCl"], ["HCl", "H₂O", "NaOH", "O₂"]], ["2Ca + O₂ → 2CaO", "CaO + H₂O → Ca(OH)₂", "Ca(OH)₂ + CO₂ → CaCO₃↓ + H₂O", "CaCO₃ + 2HCl → CaCl₂ + H₂O + CO₂↑"]],
    [["S", "SO₂", "SO₃", "H₂SO₄", "BaSO₄"], [["O₂", "H₂", "H₂O", "HCl"], ["O₂ (kat.)", "H₂O", "NaOH", "HCl"], ["H₂O", "O₂", "H₂", "HCl"], ["BaCl₂", "NaCl", "HCl", "O₂"]], ["S + O₂ → SO₂", "2SO₂ + O₂ ⇌ 2SO₃", "SO₃ + H₂O → H₂SO₄", "H₂SO₄ + BaCl₂ → BaSO₄↓ + 2HCl"]],
    [["Cu", "CuO", "CuCl₂", "Cu(OH)₂", "CuO"], [["O₂ (t°)", "H₂O", "HCl", "H₂"], ["HCl", "H₂O", "NaOH", "O₂"], ["NaOH", "H₂O", "HCl", "O₂"], ["t° (қыздыру)", "HCl", "O₂", "H₂"]], ["2Cu + O₂ → 2CuO", "CuO + 2HCl → CuCl₂ + H₂O", "CuCl₂ + 2NaOH → Cu(OH)₂↓ + 2NaCl", "Cu(OH)₂ → CuO + H₂O (t°)"]],
    [["Fe", "FeCl₃", "Fe(OH)₃", "Fe₂O₃", "Fe"], [["Cl₂", "HCl", "O₂", "H₂O"], ["NaOH", "HCl", "O₂", "H₂"], ["t° (қыздыру)", "NaOH", "O₂", "H₂O"], ["CO (t°)", "O₂", "H₂O", "NaOH"]], ["2Fe + 3Cl₂ → 2FeCl₃", "FeCl₃ + 3NaOH → Fe(OH)₃↓ + 3NaCl", "2Fe(OH)₃ → Fe₂O₃ + 3H₂O (t°)", "Fe₂O₃ + 3CO → 2Fe + 3CO₂ (t°)"]],
    [["N₂", "NH₃", "NH₄Cl", "NH₃", "NO"], [["H₂ (kat., t°, p)", "O₂", "H₂O", "HCl"], ["HCl", "NaOH", "O₂", "H₂"], ["NaOH (t°)", "HCl", "O₂", "H₂"], ["O₂ (Pt)", "H₂O", "HCl", "H₂"]], ["N₂ + 3H₂ ⇌ 2NH₃", "NH₃ + HCl → NH₄Cl", "NH₄Cl + NaOH → NaCl + NH₃↑ + H₂O", "4NH₃ + 5O₂ → 4NO + 6H₂O (Pt)"]],
    [["C", "CO₂", "Na₂CO₃", "CO₂", "CaCO₃"], [["O₂", "H₂", "H₂O", "NaOH"], ["NaOH", "HCl", "O₂", "H₂"], ["HCl", "NaOH", "O₂", "H₂"], ["Ca(OH)₂", "HCl", "O₂", "NaOH"]], ["C + O₂ → CO₂", "CO₂ + 2NaOH → Na₂CO₃ + H₂O", "Na₂CO₃ + 2HCl → 2NaCl + H₂O + CO₂↑", "CO₂ + Ca(OH)₂ → CaCO₃↓ + H₂O"]],
    [["Na", "NaOH", "NaCl", "AgCl"], [["H₂O", "O₂", "HCl", "Cl₂"], ["HCl", "O₂", "H₂O", "H₂"], ["AgNO₃", "HCl", "NaOH", "O₂"]], ["2Na + 2H₂O → 2NaOH + H₂↑", "NaOH + HCl → NaCl + H₂O", "NaCl + AgNO₃ → AgCl↓ + NaNO₃"]],
    [["Al", "AlCl₃", "Al(OH)₃", "Al₂O₃"], [["HCl", "H₂O", "O₂", "H₂"], ["NaOH (аз мөлшер)", "HCl", "O₂", "H₂"], ["t° (қыздыру)", "HCl", "H₂", "O₂"]], ["2Al + 6HCl → 2AlCl₃ + 3H₂↑", "AlCl₃ + 3NaOH → Al(OH)₃↓ + 3NaCl", "2Al(OH)₃ → Al₂O₃ + 3H₂O (t°)"]],
    [["Zn", "ZnO", "ZnSO₄", "Zn(OH)₂"], [["O₂", "HCl", "NaCl", "H₂"], ["H₂SO₄", "H₂O", "O₂", "NaCl"], ["NaOH (аз мөлшер)", "HCl", "O₂", "H₂O"]], ["2Zn + O₂ → 2ZnO", "ZnO + H₂SO₄ → ZnSO₄ + H₂O", "ZnSO₄ + 2NaOH → Zn(OH)₂↓ + Na₂SO₄"]]];
  function gChain(box) {
    var g = this, list = shuf(CH).slice(0, 5), ci = 0, score = 0, mist = 0;
    function play() {
      var ch = list[ci], st = 0, tries = 0;
      function draw() {
        box.innerHTML = hud([["Тізбек", "g10r", ci + 1 + " / 5"], ["Ұпай", "g10s", score]]) + '<p class="g10-q">Әр көрсеткіге қажетті реагентті таңда.</p><div class="g10-chain">' +
          ch[0].map(function (s, k) { return (k ? '<span class="g10-arr' + (k - 1 < st ? " g10-pass" : k - 1 === st ? " g10-now" : "") + '"><small>' + (k - 1 < st ? E(ch[1][k - 1][0]) : k - 1 === st ? "?" : "") + "</small>→</span>" : "") + '<b class="g10-sub' + (k <= st ? " g10-got" : "") + '">' + E(s) + "</b>"; }).join("") + "</div>" +
          (st < ch[1].length ? '<p class="g10-q2"><b>' + E(ch[0][st]) + "</b> → <b>" + E(ch[0][st + 1]) + '</b> алу үшін не керек?</p><div class="g10-opts" id="g10o">' + shuf(ch[1][st]).map(function (o) { return '<button type="button" class="g10-op">' + E(o) + "</button>"; }).join("") + "</div>" : "") +
          '<p class="g10-fb" id="g10fb" aria-live="polite"></p>';
        var o = box.querySelector("#g10o"); if (!o) return;
        o.onclick = function (e) {
          var b = e.target.closest(".g10-op"); if (!b || b.disabled) return;
          if (b.textContent === ch[1][st][0]) { score += tries ? 4 : 10; tries = 0; st++; draw(); box.querySelector("#g10fb").textContent = "✓ " + ch[2][st - 1]; if (st === ch[1].length) done(); }
          else { tries++; mist++; b.disabled = true; b.classList.add("g10-wrong"); box.querySelector("#g10fb").textContent = "Бұл реагентпен " + ch[0][st + 1] + " түзілмейді. Тағы көр."; }
        };
      }
      function done() { var fb = box.querySelector("#g10fb"); fb.innerHTML = "Тізбек толық!<ol class=\"g10-ol\">" + ch[2].map(function (q) { return "<li>" + E(q) + "</li>"; }).join("") + '</ol><button type="button" class="btn pri" id="g10nx">' + (ci < 4 ? "Келесі тізбек" : "Нәтиже") + "</button>"; box.querySelector("#g10nx").onclick = function () { ci++; if (ci < 5) play(); else endScreen(box, g, score, "Қате таңдау: " + mist + ". Бірінші әрекетте дұрыс — 10 ұпай, кейін — 4 ұпай."); }; box.querySelector("#g10nx").focus(); }
      draw();
    }
    play();
  }

  /* ---------- 10. 60 секунд: символ ---------- */
  function gSym(box) {
    var g = this, score = 0, combo = 0, ok = 0, all = 0, lock, cur, POOL = EL.filter(function (e) { return e.z <= 56 || [78, 79, 80, 82].indexOf(e.z) >= 0; }), miss = {};
    box.innerHTML = hud([["Уақыт", "g10t", "60"], ["Ұпай", "g10s", 0], ["Серия", "g10c", "×1"]]) + '<p class="g10-q">Элементтің химиялық таңбасын тап.</p><div class="g10-name" id="g10q"></div><div class="g10-opts g10-o4" id="g10o"></div><p class="g10-fb" id="g10fb" aria-live="polite"></p>';
    function next() {
      cur = pick(POOL); lock = false;
      var near = POOL.filter(function (e) { return e !== cur && (e.s[0] === cur.s[0] || e.n[0] === cur.n[0]); }), opts = shuf(near).slice(0, 3);
      while (opts.length < 3) { var r = pick(POOL); if (r !== cur && opts.indexOf(r) < 0) opts.push(r); }
      box.querySelector("#g10q").textContent = cur.n; box.querySelector("#g10o").innerHTML = shuf(opts.concat([cur])).map(function (e) { return '<button type="button" class="g10-op g10-sy" data-z="' + e.z + '">' + e.s + "</button>"; }).join("");
    }
    box.querySelector("#g10o").onclick = function (e) {
      var b = e.target.closest(".g10-op"); if (!b || lock) return; lock = true; all++; var good = +b.dataset.z === cur.z;
      [].forEach.call(box.querySelectorAll(".g10-op"), function (x) { if (+x.dataset.z === cur.z) x.classList.add("g10-good"); else if (x === b) x.classList.add("g10-wrong"); });
      if (good) { ok++; combo++; score += 10 * Math.min(combo, 5); } else { combo = 0; miss[cur.s] = cur.n; }
      box.querySelector("#g10s").textContent = score; box.querySelector("#g10c").textContent = "×" + Math.max(1, Math.min(combo, 5));
      box.querySelector("#g10fb").textContent = good ? "" : cur.n + " — " + cur.s;
      setTimeout(function () { if (alive(box) && box.querySelector("#g10o")) next(); }, good ? 350 : 1100);
    };
    next();
    timer(box, 60, function (l) { var t = box.querySelector("#g10t"); if (t) t.textContent = Math.ceil(l); }, function () { var m = Object.keys(miss); endScreen(box, g, score, ok + " / " + all + " дұрыс." + (m.length ? "<br>Қайталауға: " + m.map(function (s) { return "<b>" + s + "</b> — " + E(miss[s]); }).join(", ") : "")); });
  }

  /* ---------- тізім ---------- */
  var G = [
    { id: "g-table", t: "Кестеге орналастыр", d: "Бос ұяшыққа элементті қой: период пен топты есте сақта.", ins: "Периодтық кесте пазлы", ic: '<rect x="3" y="4" width="5" height="5" rx="1"/><rect x="10" y="4" width="5" height="5" rx="1" stroke-dasharray="2 2"/><rect x="17" y="4" width="4" height="5" rx="1"/><rect x="3" y="11" width="5" height="5" rx="1"/><rect x="10" y="11" width="5" height="5" rx="1"/><rect x="17" y="11" width="4" height="5" rx="1" stroke-dasharray="2 2"/>', run: gTable },
    { id: "g-war", t: "Элементтер соғысы", d: "Екі карта: атомдық нөмірі, массасы не электртерістілігі қайсысында үлкен?", ins: "Карта ойыны", ic: '<rect x="3" y="5" width="8" height="12" rx="1.5" transform="rotate(-8 7 11)"/><rect x="13" y="5" width="8" height="12" rx="1.5" transform="rotate(8 17 11)"/>', run: gWar },
    { id: "g-memo", t: "Жұбын тап", d: "Формула мен тұрмыстағы атауын жұптастыр: NaHCO₃ — ас содасы.", ins: "Есте сақтау ойыны", ic: '<rect x="3" y="4" width="7" height="7" rx="1.5"/><rect x="14" y="4" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/><path d="M14 17.5h7"/>', run: gMemo },
    { id: "g-mol", t: "Молекула құрастыр", d: "Атауы берілген: атомдарды қосып, молекуланы жина. 90 секунд.", ins: "Молекула конструкторы", ic: '<circle cx="12" cy="12" r="3"/><circle cx="5" cy="6" r="2"/><circle cx="19" cy="6" r="2"/><circle cx="12" cy="20" r="2"/><path d="M7 7.5l3 2.5M17 7.5l-3 2.5M12 15v3"/>', run: gMol },
    { id: "g-alch", t: "Алхимия", d: "11 жай заттан бастап екі затты қосып, 40-қа жуық жаңа зат аш.", ins: "Қосып ашу ойыны", ic: '<path d="M9 3h6M10 3v6l-5 9a2 2 0 0 0 2 3h10a2 2 0 0 0 2-3l-5-9V3"/><path d="M7.5 15h9"/>', run: gAlch },
    { id: "g-ph", t: "pH баспалдағы", d: "Ерітінділерді қышқылдан сілтілікке қарай ретте.", ins: "Сұрыптау пазлы", ic: '<path d="M4 20h4v-4h4v-4h4V8h4"/><path d="M4 4v16"/>', run: gPH },
    { id: "g-ppt", t: "Тұнба түсі", d: "Тұнба формуласы шықты — түсін тез бас! Жылдамдық артып отырады.", ins: "Аркада", ic: '<path d="M9 3h6M10 3v15a2 2 0 0 0 4 0V3"/><path d="M10 13h4"/><path d="M4 8l2 2M20 8l-2 2"/>', run: gPpt },
    { id: "g-prod", t: "Өнімін тап", d: "Әрекеттесетін заттар берілген — өнімдерін таңда. 60 секунд.", ins: "Реакция викторинасы", ic: '<path d="M3 12h7M14 12h7M17 9l3 3-3 3"/><circle cx="12" cy="12" r="1.5"/>', run: gProd },
    { id: "g-chain", t: "Айналу тізбегі", d: "Ca → CaO → Ca(OH)₂ → …: әр қадамға реагентті таңда.", ins: "Синтез пазлы", ic: '<circle cx="4" cy="12" r="2"/><circle cx="12" cy="12" r="2"/><circle cx="20" cy="12" r="2"/><path d="M6 12h4M14 12h4"/>', run: gChain },
    { id: "g-sym", t: "60 секунд: символ", d: "Элемент атауы берілген — таңбасын тап. Серия ұпайды көбейтеді.", ins: "Жылдамдық сынағы", ic: '<circle cx="12" cy="13" r="8"/><path d="M12 9v4l3 2M9 2h6"/>', run: gSym }];
  var BY = {}; G.forEach(function (g) { BY[g.id] = g; });
  function icon(s) { return '<svg viewBox="0 0 24 24" aria-hidden="true">' + s + "</svg>"; }

  var fp = PAGES.play;
  PAGES.play = function (main, tab) {
    var g = BY[tab];
    if (g) {
      main.className = "main wide part-g";
      main.innerHTML = pageHead('<a href="#practice">Практика</a> · <a href="#play">Ойындар</a>', g.t, g.d) + '<div class="g10-box" id="g10box"></div>';
      try { g.run(main.querySelector("#g10box")); } catch (e) { main.querySelector("#g10box").textContent = "Ойынды ашу мүмкін болмады."; }
      return;
    }
    var r = fp.apply(this, arguments);
    if (!tab) try {
      var b = bests(), sec = document.createElement("section"); sec.className = "g10-top";
      sec.innerHTML = '<div class="part-h"><h2>Топ 10 ойын</h2></div><p class="g10-lead">Әлемдегі танымал химия ойындарының механикасы — қазақ тілінде, өз мазмұнымызбен.</p><div class="pl-grid g10-grid">' + G.map(function (g, k) {
        return '<a class="pl-c g10-c" href="#play/' + g.id + '"><span class="g10-ci">' + icon(g.ic) + '</span><span class="g10-no">' + (k + 1) + "</span><b>" + E(g.t) + "</b><p>" + E(g.d) + '</p><span class="pl-s">' + (b[g.id] != null ? "Рекорд: " + b[g.id] + " · " : "") + E(g.ins) + " →</span></a>";
      }).join("") + "</div>";
      var mh = main.querySelector(".mh"); if (mh && mh.nextSibling) main.insertBefore(sec, mh.nextSibling); else main.insertBefore(sec, main.firstChild);
      brGames(main, sec);
    } catch (e) {}
    return r;
  };
  /* V223: «Салалар бойынша ойындар» — әр саланың сабақ ойындары (сұрыптау, жұптастыру, ретке қою) бір жерде, барлық сала тең */
  var GBR = [["gen", "Жалпы"], ["inorg", "Бейорганикалық"], ["org", "Органикалық"], ["phys", "Физикалық"], ["bio", "Биохимия"], ["tech", "Хим. технология"], ["acbook", "Аналитикалық"]];
  var GTY = { sort: "Сұрыптау", match: "Жұптастыру", order: "Ретке қою" };
  /* физикалық химия, биохимия, технология сабақтарына ойындар (бұрын жоқ еді) */
  var EXG = {
    f1: { type: "sort", t: "Экзо ме, эндо ма?", cats: ["Экзотермиялық (жылу бөлінеді)", "Эндотермиялық (жылу сіңіріледі)"], items: [["Метанның жануы", 0], ["Әк сөндіру: CaO + H₂O", 0], ["Сутектің жануы", 0], ["Бейтараптану: HCl + NaOH", 0], ["Темірдің тот басуы", 0], ["Әктасты күйдіру: CaCO₃ → CaO + CO₂", 1], ["Судың электролизі", 1], ["Фотосинтез", 1], ["NH₄NO₃-тің суда еруі", 1]] },
    f2: { type: "order", t: "Гесс заңымен есептеу қадамдары", hint: "Қадамдарды **бірінші қадамнан** бастап ретімен басыңыз.", items: ["Теңдеуді теңестіру", "ΔfH° мәндерін кестеден жазу", "Коэффициенттерге көбейту", "Σ(өнім) − Σ(бастапқы)", "Таңбасы бойынша қорыту"] },
    f3: { type: "sort", t: "Энтропия артады ма, кемиді ме?", cats: ["ΔS > 0", "ΔS < 0"], items: [["Мұздың еруі", 0], ["Судың булануы", 0], ["CaCO₃ → CaO + CO₂↑", 0], ["NaCl-дың суда еруі", 0], ["2H₂ + O₂ → 2H₂O(с)", 1], ["N₂ + 3H₂ → 2NH₃", 1], ["Будың конденсациясы", 1], ["NH₃(г) + HCl(г) → NH₄Cl(қ)", 1]] },
    f4: { type: "sort", t: "Реакция жылдамдығы не болады?", cats: ["Артады", "Азаяды"], items: [["Температураны көтеру", 0], ["Катализатор қосу", 0], ["Әрекеттесуші зат концентрациясын арттыру", 0], ["Қатты затты ұнтақтау", 0], ["Газ қоспасының қысымын арттыру", 0], ["Ингибитор қосу", 1], ["Ерітіндіні сұйылту", 1], ["Салқындату", 1]] },
    f5: { type: "match", t: "Гальваникалық элемент: термин — мағынасы", pairs: [["Анод", "тотығу жүретін электрод"], ["Катод", "тотықсыздану жүретін электрод"], ["Тұзды көпір", "ерітінділерді жалғап, иондарды өткізеді"], ["ЭҚК", "электродтық потенциалдар айырмасы"], ["Сутектік электрод", "потенциалы 0 деп алынған эталон"], ["Даниэль элементі", "Zn | ZnSO₄ || CuSO₄ | Cu"]] },
    f6: { type: "match", t: "Электролиз өнімдері (инертті электрод)", pairs: [["NaCl ерітіндісі", "катодта H₂, анодта Cl₂"], ["CuSO₄ ерітіндісі", "катодта Cu, анодта O₂"], ["NaCl балқымасы", "катодта Na, анодта Cl₂"], ["Na₂SO₄ ерітіндісі", "катодта H₂, анодта O₂"], ["CuCl₂ ерітіндісі", "катодта Cu, анодта Cl₂"]] },
    f7: { type: "match", t: "Сәуле не бөлшек — табиғаты", pairs: [["α-сәуле", "гелий-4 ядросы"], ["β⁻-сәуле", "электрондар ағыны"], ["γ-сәуле", "электромагниттік толқын"], ["Нейтрон", "заряды жоқ нуклон"], ["Позитрон", "оң зарядты электрон"]] },
    b1: { type: "sort", t: "Тағамда не көп?", cats: ["Ақуыз", "Көмірсу", "Май"], items: [["Ет", 0], ["Жұмыртқа ағы", 0], ["Сүзбе", 0], ["Нан", 1], ["Күріш", 1], ["Қант", 1], ["Картоп", 1], ["Сары май", 2], ["Өсімдік майы", 2], ["Жаңғақ", 2]] },
    b2: { type: "match", t: "Элемент — ағзадағы рөлі", pairs: [["Fe", "гемоглобин: оттек тасымалы"], ["Ca", "сүйек пен тіс"], ["I", "қалқанша без гормондары"], ["K", "жасуша ішіндегі негізгі катион"], ["F", "тіс эмалін нығайтады"], ["Co", "B₁₂ витаминінің құрамы"]] },
    b3: { type: "sort", t: "Фермент, витамин әлде гормон?", cats: ["Фермент", "Витамин", "Гормон"], items: [["Амилаза", 0], ["Пепсин", 0], ["Каталаза", 0], ["Липаза", 0], ["Аскорбин қышқылы (C)", 1], ["Ретинол (A)", 1], ["Кальциферол (D)", 1], ["Инсулин", 2], ["Адреналин", 2], ["Тироксин", 2]] },
    b4: { type: "sort", t: "Ыдырау ма, синтез бе?", cats: ["Катаболизм (ыдырау)", "Анаболизм (синтез)"], items: [["Гликолиз", 0], ["Майлардың тотығуы", 0], ["Ақуыздың аминқышқылдарға ыдырауы", 0], ["Гликогеннің ыдырауы", 0], ["Ақуыз биосинтезі", 1], ["Гликоген синтезі", 1], ["ДНҚ репликациясы", 1], ["Фотосинтез", 1]] },
    b_blood: { type: "match", t: "Қан құрамы — қызметі", pairs: [["Эритроцит", "оттек тасымалдайды"], ["Лейкоцит", "инфекциядан қорғайды"], ["Тромбоцит", "қанның ұюы"], ["Плазма", "қанның сұйық бөлігі"], ["Гидрокарбонат буфері", "pH ≈ 7,4 ұстап тұрады"], ["Альбумин", "плазманың негізгі ақуызы"]] },
    t1: { type: "match", t: "Өндіріс принципі — мысалы", pairs: [["Қарсы ағын", "домна пешінде шихта төмен, газ жоғары"], ["Циркуляция", "әрекеттеспеген N₂ мен H₂ қайта жіберіледі"], ["Катализ", "SO₂ тотығуында V₂O₅"], ["Жылу алмасу", "реакция жылуы кіретін газды қыздырады"], ["Қайнаған қабат", "пиритті күйдіру пеші"]] },
    t2: { type: "order", t: "Кеннен болатқа дейін", hint: "Сатыларды **кеннен** бастап ретімен басыңыз.", items: ["Кенді байыту", "Агломерат пен кокс дайындау", "Домна пеші: шойын", "Оттекті конвертер: көміртекті азайту", "Болат құю"] },
    t3: { type: "match", t: "Тыңайтқыш — формуласы", pairs: [["Аммиак селитрасы", "NH₄NO₃"], ["Карбамид", "(NH₂)₂CO"], ["Аммоний сульфаты", "(NH₄)₂SO₄"], ["Қос суперфосфат", "Ca(H₂PO₄)₂"], ["Калий хлориді", "KCl"]] },
    t4: { type: "order", t: "Күкірт қышқылы өндірісі", hint: "Сатыларды **шикізаттан** бастап ретімен басыңыз.", items: ["Пиритті күйдіру → SO₂", "Газды тазарту", "SO₂ → SO₃ (V₂O₅)", "SO₃-ті H₂SO₄-ке сіңіру → олеум", "Олеумды сұйылту"] },
    t5: { type: "match", t: "Мұнай фракциясы — қолданылуы", pairs: [["Газ фракциясы", "тұрмыстық отын"], ["Бензин", "автомобиль отыны"], ["Керосин", "реактивті ұшақ отыны"], ["Дизель отыны", "дизель қозғалтқыштары"], ["Мазут", "қазандық отыны, майлау майлары"], ["Гудрон", "битум, жол асфальты"]] },
    t6: { type: "sort", t: "Полимер қалай алынады?", cats: ["Полимеризация", "Поликонденсация"], items: [["Полиэтилен", 0], ["Полипропилен", 0], ["Поливинилхлорид", 0], ["Полистирол", 0], ["Лавсан (ПЭТ)", 1], ["Фенолформальдегид шайыры", 1], ["Нейлон-6,6", 1]] },
    t7: { type: "match", t: "Өнеркәсіптегі электролиз", pairs: [["Алюминий", "Al₂O₃-тің криолиттегі балқымасы"], ["Хлор мен сілті", "NaCl ерітіндісі"], ["Мысты тазарту", "анод — тазаланбаған мыс"], ["Мырыш", "ZnSO₄ ерітіндісі"], ["Гальваника", "бұйымды металл қабатымен қаптау"]] },
    t8: { type: "sort", t: "Материал түрі", cats: ["Металдар", "Полимерлер", "Керамика, шыны", "Композиттер"], items: [["Болат", 0], ["Дюралюминий", 0], ["Жез", 0], ["Полиэтилен", 1], ["Резеңке", 1], ["Фарфор", 2], ["Кварц шынысы", 2], ["Кірпіш", 2], ["Темірбетон", 3], ["Көміртекті талшықты пластик", 3]] }
  };
  try { if (window.LX) for (var gk in EXG) { if (!LX[gk]) LX[gk] = {}; if (!LX[gk].game) LX[gk].game = EXG[gk]; } } catch (e) {}
  function gmOf(l) { var x = window.LX && LX[l.id]; return x && x.game && x.game.type ? x.game : (l.game && l.game.type ? l.game : (EXG[l.id] || null)); }
  function brGames(main, after) {
    if (!window.CRS || typeof window.gameRun !== "function") return;
    var brs = GBR.filter(function (b) { return CRS[b[0]] && (CRS[b[0]].L || []).some(gmOf); });
    if (!brs.length) return;
    var cur = brs[0][0]; try { var sv = localStorage.getItem("chb_gbr"); if (sv && brs.some(function (b) { return b[0] === sv; })) cur = sv; } catch (e) {}
    var sec = document.createElement("section"); sec.className = "g10-top gbr";
    sec.innerHTML = '<div class="part-h"><h2>Салалар бойынша ойындар</h2></div><p class="g10-lead">Әр саланың сабақтарындағы ойындар: сұрыптау, жұптастыру, ретке қою.</p><div class="prx-br gbr-br" role="tablist" aria-label="Химия салалары">' + brs.map(function (b) { return '<button type="button" role="tab" data-gb="' + b[0] + '">' + b[1] + '</button>'; }).join("") + '</div><div class="pl-grid gbr-grid"></div><div class="g10-box gbr-box" hidden><div class="gbr-h"><b></b><button type="button" class="btn gbr-x">Жабу</button></div><div class="gm-box"></div></div>';
    after.parentNode.insertBefore(sec, after.nextSibling);
    var grid = sec.querySelector(".gbr-grid"), box = sec.querySelector(".gbr-box");
    function draw() {
      [].forEach.call(sec.querySelectorAll("[data-gb]"), function (b) { b.setAttribute("aria-selected", String(b.getAttribute("data-gb") === cur)); });
      var c = CRS[cur];
      grid.innerHTML = (c.L || []).filter(gmOf).map(function (l) { var g = gmOf(l); return '<button type="button" class="pl-c g10-c gbr-c" data-l="' + E(l.id) + '"><b>' + E(g.t || "Ойын") + '</b><p>' + E(l.t) + '</p><span class="pl-s">' + (GTY[g.type] || "Ойын") + ' →</span></button>'; }).join("");
      box.hidden = true;
    }
    sec.addEventListener("click", function (e) {
      var b = e.target.closest("[data-gb]"); if (b) { cur = b.getAttribute("data-gb"); try { localStorage.setItem("chb_gbr", cur); } catch (x) {} draw(); return; }
      var x = e.target.closest(".gbr-x"); if (x) { box.hidden = true; return; }
      var g = e.target.closest("[data-l]"); if (!g) return;
      var l = (CRS[cur].L || []).filter(function (q) { return q.id === g.getAttribute("data-l"); })[0]; if (!l) return;
      var gg = gmOf(l); if (!gg) return; box.hidden = false; box.querySelector(".gbr-h b").textContent = (gg.t || "Ойын") + " · " + l.t;
      var ob = box.querySelector(".gm-box"), nb = document.createElement("div"); nb.className = "gm-box"; ob.parentNode.replaceChild(nb, ob); try { gameRun(nb, gg, cur); } catch (er) { box.querySelector(".gm-box").textContent = "Ойынды ашу мүмкін болмады."; }
      box.scrollIntoView({ behavior: "smooth", block: "start" });
    });
    draw();
  }
  G.forEach(function (g) { var f = g.run; g.run = function (box) { return f.call(g, box); }; });

  try {
    var css = '.gbr-br{margin:0 0 12px}.gbr-c{text-align:left;font:inherit;color:inherit;cursor:pointer}.gbr-h{display:flex;justify-content:space-between;align-items:center;gap:10px;margin-bottom:10px}.gbr-h b{font-size:15.5px}.g10-top{margin-bottom:8px}.g10-lead{margin:-2px 0 12px;font-size:14px;color:var(--ink3,#6b7b85)}.g10-c{position:relative}.g10-ci{width:40px;height:40px;border-radius:12px;display:grid;place-items:center;background:var(--pa-soft,rgba(15,118,110,.1));margin-bottom:4px}.g10-ci svg{width:24px;height:24px;fill:none;stroke:var(--pa,#0f766e);stroke-width:1.7;stroke-linecap:round;stroke-linejoin:round}.g10-no{position:absolute;top:14px;right:16px;font:700 13px/1 var(--f-serif,serif);color:var(--ink3,#6b7b85)}' +
      '.g10-box{max-width:820px;border:1px solid var(--line,#dfe4e7);border-radius:18px;background:var(--surface,#fff);padding:16px;margin-top:12px}.g10-hud{display:flex;gap:8px;flex-wrap:wrap;margin-bottom:10px}.g10-st{display:flex;flex-direction:column;min-width:78px;padding:6px 12px;border-radius:12px;background:var(--surface2,rgba(127,127,127,.1))}.g10-st small{font-size:11.5px;color:var(--ink3,#6b7b85)}.g10-st b{font-size:18px;font-variant-numeric:tabular-nums}' +
      '.g10-q{margin:6px 0 10px;font-size:15.5px}.g10-q2{margin:14px 0 8px}.g10-fb{min-height:22px;margin:10px 0 0;font-size:14.5px;color:var(--ink2,#41505a)}.g10-fb .btn{margin-left:8px}.g10-acts{display:flex;gap:8px;flex-wrap:wrap;margin-top:12px}' +
      '.g10-ok{animation:g10ok .45s}.g10-bad{animation:g10bad .4s}@keyframes g10ok{40%{transform:scale(1.08)}}@keyframes g10bad{20%,60%{transform:translateX(-5px)}40%,80%{transform:translateX(5px)}}' +
      '.g10-good{background:#e3f4ea!important;border-color:#1e9e5a!important;color:#14532d!important}.g10-wrong{background:#fbe6e4!important;border-color:#d4473b!important;color:#7f1d1d!important}' +
      '.g10-pt{display:grid;grid-template-columns:repeat(18,minmax(0,1fr));gap:3px}.g10-pc{aspect-ratio:1;min-width:0;padding:0;border:1px solid var(--line,#dfe4e7);border-radius:5px;background:var(--surface2,rgba(127,127,127,.08));color:var(--ink2,#41505a);font:600 clamp(8px,1.6vw,13px)/1 system-ui,sans-serif;pointer-events:none}.g10-hole{pointer-events:auto;cursor:pointer;background:var(--surface,#fff);border:1.5px dashed var(--pa,#0f766e);color:var(--pa,#0f766e)}.g10-act{background:var(--pa,#0f766e);color:var(--on-pa,#fff);border-style:solid;box-shadow:0 0 0 3px var(--pa-soft,rgba(15,118,110,.25))}' +
      '.g10-tray,.g10-inv{display:flex;flex-wrap:wrap;gap:8px;margin-top:14px}.g10-chip{display:flex;flex-direction:column;align-items:center;min-width:64px;min-height:56px;padding:6px 10px;border:1.5px solid var(--line,#dfe4e7);border-radius:12px;background:var(--surface,#fff);color:inherit;cursor:pointer}.g10-chip b{font-size:20px}.g10-chip small{font-size:11px;color:var(--ink3,#6b7b85)}' +
      '.g10-war{display:flex;align-items:center;justify-content:center;gap:12px}.g10-vs{font-weight:800;color:var(--ink3,#6b7b85)}.g10-card{position:relative;flex:1;max-width:220px;min-height:170px;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:4px;border:2px solid var(--line,#dfe4e7);border-radius:18px;background:var(--surface,#fff);color:inherit;cursor:pointer;transition:transform .15s}.g10-card:hover{transform:translateY(-3px);border-color:var(--pa,#0f766e)}.g10-card b{font-size:44px;line-height:1}.g10-cz{position:absolute;top:10px;left:12px;font-size:13px;color:var(--ink3,#6b7b85)}.g10-cv{font-style:normal;font-weight:700;min-height:20px;color:var(--pa,#0f766e)}.g10-win{border-color:var(--pa,#0f766e);box-shadow:0 0 0 3px var(--pa-soft,rgba(15,118,110,.2))}.g10-lose{opacity:.55}' +
      '.g10-memo{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:8px}.g10-mc{position:relative;min-height:84px;padding:0;border:0;background:none;cursor:pointer;perspective:600px}.g10-mf,.g10-mb{position:absolute;inset:0;display:grid;place-items:center;padding:6px;border-radius:12px;backface-visibility:hidden;transition:transform .35s;font-size:13.5px;line-height:1.25;text-align:center}.g10-mf{background:var(--pa,#0f766e);background-image:radial-gradient(circle at 30% 30%,rgba(255,255,255,.25) 0 3px,transparent 4px),radial-gradient(circle at 70% 65%,rgba(255,255,255,.2) 0 5px,transparent 6px)}.g10-mb{transform:rotateY(180deg);background:var(--surface,#fff);border:1.5px solid var(--line,#dfe4e7);color:var(--ink,#1a2a33)}.g10-fm{font-size:17px;font-weight:700}.g10-open .g10-mf{transform:rotateY(180deg)}.g10-open .g10-mb{transform:rotateY(360deg)}.g10-done .g10-mb{border-color:var(--pa,#0f766e);background:var(--pa-soft,rgba(15,118,110,.1))}' +
      '.g10-tr{min-height:64px;display:flex;flex-wrap:wrap;align-items:center;gap:6px;padding:10px;border:1.5px dashed var(--line,#dfe4e7);border-radius:14px}.g10-ph{color:var(--ink3,#6b7b85);font-size:14px}.g10-atoms{display:flex;flex-wrap:wrap;gap:10px;margin-top:12px}.g10-at{width:56px;height:56px;padding:0;border:0;border-radius:50%;background:radial-gradient(circle at 35% 30%,rgba(255,255,255,.75),transparent 45%),var(--c);box-shadow:inset 0 -4px 8px rgba(0,0,0,.25),0 2px 6px rgba(0,0,0,.15);cursor:pointer}.g10-at i{font:700 18px system-ui,sans-serif;font-style:normal;color:#fff;text-shadow:0 1px 2px rgba(0,0,0,.6)}.g10-sm{width:42px;height:42px}.g10-sm i{font-size:14px}' +
      '.g10-it{min-height:44px;padding:8px 14px;border:1.5px solid var(--line,#dfe4e7);border-radius:12px;background:var(--surface,#fff);color:inherit;font:inherit;font-size:15px;cursor:pointer}.g10-it:hover{border-color:var(--pa,#0f766e)}.g10-sel{background:var(--pa,#0f766e);color:var(--on-pa,#fff);border-color:transparent}.g10-new{border-color:var(--pa,#0f766e)}.g10-it[hidden]{display:none}.g10-log{margin-top:12px;font-size:14px}.g10-ol{margin:8px 0;padding-left:20px;font-size:14px;line-height:1.6;text-align:left}' +
      '.g10-phbar{display:flex;align-items:center;gap:8px;font-size:12.5px;color:var(--ink3,#6b7b85)}.g10-phbar i{flex:1;height:8px;border-radius:4px;background:linear-gradient(90deg,#d7263d,#f4801f,#f5cf1c,#4caf50,#1f7fc4,#5b3fc9)}.g10-ord{list-style:none;margin:12px 0 0;padding:0;display:flex;flex-wrap:wrap;gap:6px;min-height:46px}.g10-ord small{opacity:.8}' +
      '.g10-drop{display:flex;gap:16px;align-items:center}.g10-drop>div:last-child{flex:1}.g10-tube{width:46px;height:120px;flex:none;border:2.5px solid var(--ink3,#6b7b85);border-top:0;border-radius:0 0 23px 23px;position:relative;overflow:hidden;background:linear-gradient(180deg,transparent 30%,rgba(120,170,210,.18) 30%)}.g10-tube i{position:absolute;left:0;right:0;bottom:0;height:0}.g10-fall{height:34%!important;transition:height .5s ease-out;border-top:1px solid rgba(0,0,0,.15)}.g10-tq{height:6px;border-radius:3px;background:var(--surface2,rgba(127,127,127,.15));overflow:hidden}.g10-tq i{display:block;height:100%;background:var(--pa,#0f766e);transform-origin:left}' +
      '.g10-cols{display:grid;grid-template-columns:repeat(auto-fill,minmax(112px,1fr));gap:8px;margin-top:14px}.g10-col{display:flex;align-items:center;gap:8px;min-height:48px;padding:6px 10px;border:1.5px solid var(--line,#dfe4e7);border-radius:12px;background:var(--surface,#fff);color:inherit;font:inherit;font-size:14px;cursor:pointer}.g10-col i{width:22px;height:22px;flex:none;border-radius:50%;border:1px solid rgba(0,0,0,.2)}.g10-col:hover{border-color:var(--pa,#0f766e)}' +
      '.g10-eq{font:600 clamp(20px,4vw,28px)/1.3 var(--f-serif,serif);margin:8px 0 14px}.g10-opts{display:grid;grid-template-columns:repeat(auto-fit,minmax(220px,1fr));gap:8px}.g10-o4{grid-template-columns:repeat(4,minmax(0,1fr))}.g10-op{min-height:52px;padding:8px 12px;border:1.5px solid var(--line,#dfe4e7);border-radius:12px;background:var(--surface,#fff);color:inherit;font:inherit;font-size:16px;cursor:pointer;text-align:left}.g10-op:hover:not(:disabled){border-color:var(--pa,#0f766e)}.g10-sy{font-size:24px;font-weight:700;text-align:center}.g10-name{font:700 clamp(28px,6vw,44px)/1.2 var(--f-serif,serif);margin:4px 0 14px}' +
      '.g10-chain{display:flex;flex-wrap:wrap;align-items:center;gap:6px;padding:12px;border-radius:14px;background:var(--surface2,rgba(127,127,127,.08))}.g10-sub{padding:6px 10px;border-radius:10px;border:1.5px solid var(--line,#dfe4e7);background:var(--surface,#fff);font-size:16px}.g10-got{border-color:var(--pa,#0f766e)}.g10-arr{display:flex;flex-direction:column;align-items:center;font-size:20px;color:var(--ink3,#6b7b85);line-height:1}.g10-arr small{font-size:11.5px;min-height:14px;white-space:nowrap}.g10-now{color:var(--pa,#0f766e);font-weight:700}.g10-pass{color:var(--ink2,#41505a)}' +
      '.g10-end{text-align:center;padding:8px 0}.g10-end p{margin-left:auto!important;margin-right:auto!important}.g10-big{font:800 64px/1 var(--f-serif,serif);color:var(--pa,#0f766e)}.g10-unit{margin:2px 0 8px;color:var(--ink3,#6b7b85)}.g10-note{max-width:620px;margin:10px auto;font-size:14.5px;line-height:1.55;color:var(--ink2,#41505a)}.g10-note ul{text-align:left}.g10-end .g10-acts{justify-content:center}' +
      '.g10-box button:focus-visible,.g10-c:focus-visible{outline:3px solid #7fe0ff;outline-offset:2px}' +
      '@media (max-width:600px){.g10-box{padding:12px;border-radius:14px}.g10-pt{gap:2px}.g10-pc{border-radius:3px}.g10-memo{grid-template-columns:repeat(4,minmax(0,1fr));gap:6px}.g10-mc{min-height:76px}.g10-mf,.g10-mb{font-size:11.5px;padding:4px}.g10-fm{font-size:14px}.g10-card{min-height:140px}.g10-card b{font-size:36px}.g10-o4{grid-template-columns:repeat(2,minmax(0,1fr))}.g10-at{width:50px;height:50px}.g10-st{min-width:0;flex:1}}' +
      '@media (prefers-reduced-motion:reduce){.g10-ok,.g10-bad{animation:none}.g10-mf,.g10-mb,.g10-card,.g10-fall{transition:none}}';
    var s = document.createElement("style"); s.textContent = css; document.head.appendChild(s);
  } catch (e) {}
  setTimeout(function () { if (/^#play\b/.test(location.hash || "") && typeof window.chbRR === "function") window.chbRR(); }, 0);
})(0);
/* G10-END */