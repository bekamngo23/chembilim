/* DRAW-BEGIN */
/* chembilim · Органика: құрылымды өзің салу және изомер іздеу (V244). VIZ.iso_draw.
   Редактор өз кодымыз (кітапханасыз): граф, валенттілік, брутто-формула, M, класын тану, графтардың изоморфтығы. */
(function boot(n) {
  if (window.CHB_DRAW) return;
  if (typeof CRS === "undefined" || !CRS.org || typeof VIZ === "undefined" || !window.CHB_PHASE) { if ((n || 0) < 400) setTimeout(function () { boot((n || 0) + 1); }, 50); return; }
  var VAL = { C: 4, N: 3, O: 2, Cl: 1, Br: 1 }, MA = { C: 12.011, H: 1.008, N: 14.007, O: 15.999, Cl: 35.45, Br: 79.904 }, L = 58;
  var EN = { C: "көміртек", N: "азот", O: "оттек", Cl: "хлор", Br: "бром" };
  function sub(v) { return v > 1 ? String(v).replace(/\d/g, function (d) { return "₀₁₂₃₄₅₆₇₈₉"[d]; }) : ""; }
  /* Граф: {a:[элемент], b:[[i,j,рет]]}. Шағын SMILES оқығыш (C N O Cl Br = # ( ) 1-9) */
  function smi(s) { var g = { a: [], b: [] }, st = [], p = -1, o = 1, R = {}, m, re = /Cl|Br|[CNO]|[=#()]|\d/g; while ((m = re.exec(s))) { m = m[0]; if (m === "(") st.push(p); else if (m === ")") p = st.pop(); else if (m === "=") o = 2; else if (m === "#") o = 3; else if (/\d/.test(m)) { if (R[m] != null) { g.b.push([R[m], p, o]); delete R[m]; } else R[m] = p; o = 1; } else { g.a.push(m); if (p >= 0) g.b.push([p, g.a.length - 1, o]); p = g.a.length - 1; o = 1; } } return g; }
  function nb(g, i) { var r = []; g.b.forEach(function (b) { if (b[0] === i) r.push([b[1], b[2]]); else if (b[1] === i) r.push([b[0], b[2]]); }); return r; }
  function used(g, i) { return nb(g, i).reduce(function (s, x) { return s + x[1]; }, 0); }
  function hy(g, i) { return VAL[g.a[i]] - used(g, i); }
  function count(g) { var c = { C: 0, H: 0, N: 0, O: 0, Cl: 0, Br: 0 }; g.a.forEach(function (e, i) { c[e]++; c.H += hy(g, i); }); return c; }
  function brut(c) { return (c.C ? ["C", "H", "Br", "Cl", "N", "O"] : ["Br", "Cl", "H", "N", "O"]).map(function (e) { return c[e] ? e + sub(c[e]) : ""; }).join(""); }
  function parts(g) { var seen = {}, k = 0; g.a.forEach(function (_, i) { if (seen[i]) return; k++; var q = [i]; seen[i] = 1; while (q.length) nb(g, q.pop()).forEach(function (x) { if (!seen[x[0]]) { seen[x[0]] = 1; q.push(x[0]); } }); }); return k; }
  function keys(g) { var k = g.a.map(function (e, i) { return e + hy(g, i); }), r; for (r = 0; r < 4; r++) k = k.map(function (v, i) { return (v + "(" + nb(g, i).map(function (x) { return x[1] + k[x[0]]; }).sort().join(",") + ")"); }).map(function (v) { var h = 5381, i; for (i = 0; i < v.length; i++) h = (h * 33 ^ v.charCodeAt(i)) >>> 0; return h.toString(36); }); return k; }
  function same(g, h) {
    if (g.a.length !== h.a.length || g.b.length !== h.b.length) return false; var K = keys(g), Q = keys(h), n = g.a.length, m = [], us = {};
    if (K.slice().sort().join() !== Q.slice().sort().join()) return false;
    function bo(x, i, j) { var r = 0; x.b.forEach(function (b) { if ((b[0] === i && b[1] === j) || (b[1] === i && b[0] === j)) r = b[2]; }); return r; }
    return (function go(i) { if (i === n) return true; for (var j = 0; j < n; j++) { if (us[j] || K[i] !== Q[j]) continue; var ok = true, k; for (k = 0; k < i && ok; k++) ok = bo(g, i, k) === bo(h, j, m[k]); if (!ok) continue; us[j] = 1; m[i] = j; if (go(i + 1)) return true; us[j] = 0; } return false; })(0);
  }
  var SET = [
    ["C₄H₁₀", "2 алкан", [["CCCC", "бутан"], ["CC(C)C", "2-метилпропан"]]],
    ["C₅H₁₂", "3 алкан", [["CCCCC", "пентан"], ["CCC(C)C", "2-метилбутан"], ["CC(C)(C)C", "2,2-диметилпропан"]]],
    ["C₆H₁₄", "5 алкан", [["CCCCCC", "гексан"], ["CCCC(C)C", "2-метилпентан"], ["CCC(C)CC", "3-метилпентан"], ["CCC(C)(C)C", "2,2-диметилбутан"], ["CC(C)C(C)C", "2,3-диметилбутан"]]],
    ["C₄H₈", "алкендер мен циклдер", [["C=CCC", "бут-1-ен"], ["CC=CC", "бут-2-ен"], ["CC(C)=C", "2-метилпропен"], ["C1CCC1", "циклобутан"], ["CC1CC1", "метилциклопропан"]]],
    ["C₄H₉Br", "галогеналкандар", [["CCCCBr", "1-бромбутан"], ["CCC(C)Br", "2-бромбутан"], ["CC(C)CBr", "1-бром-2-метилпропан"], ["CC(C)(C)Br", "2-бром-2-метилпропан"]]],
    ["C₃H₈O", "спирттер мен эфир", [["CCCO", "пропан-1-ол"], ["CC(C)O", "пропан-2-ол"], ["CCOC", "метилэтил эфирі"]]],
    ["C₄H₁₀O", "спирттер мен эфирлер", [["CCCCO", "бутан-1-ол"], ["CCC(C)O", "бутан-2-ол"], ["CC(C)CO", "2-метилпропан-1-ол"], ["CC(C)(C)O", "2-метилпропан-2-ол"], ["CCOCC", "диэтил эфирі"], ["COCCC", "метилпропил эфирі"], ["COC(C)C", "метилизопропил эфирі"]]],
    ["C₃H₉N", "аминдер", [["CCCN", "пропан-1-амин"], ["CC(C)N", "пропан-2-амин"], ["CCNC", "метилэтиламин"], ["CN(C)C", "триметиламин"]]]
  ];
  SET.forEach(function (s) { s[2].forEach(function (x) { x[2] = smi(x[0]); }); });
  /* Класын тану */
  function cls(g) {
    var r = {}, ring = g.b.length - g.a.length + parts(g), ar = false;
    function cyc6(p) { var i = p[p.length - 1]; nb(g, i).forEach(function (x) { if (ar) return; if (p.length === 6 && x[0] === p[0]) { var o = p.map(function (v, k) { return nb(g, v).filter(function (y) { return y[0] === p[(k + 1) % 6]; })[0][1]; }).join(""); if (o === "121212" || o === "212121") ar = p.slice(); } else if (p.length < 6 && p.indexOf(x[0]) < 0 && g.a[x[0]] === "C") cyc6(p.concat(x[0])); }); }
    if (ring) g.a.forEach(function (e, i) { if (!ar && e === "C") cyc6([i]); });
    g.a.forEach(function (e, i) {
      var N = nb(g, i);
      if (e === "C") { var dO = N.some(function (x) { return g.a[x[0]] === "O" && x[1] === 2; }); if (dO) { var os = N.filter(function (x) { return g.a[x[0]] === "O" && x[1] === 1; }), nn = N.some(function (x) { return g.a[x[0]] === "N"; }); if (os.some(function (x) { return hy(g, x[0]) === 1; })) r["карбон қышқылы"] = 1; else if (os.length) r["күрделі эфир"] = 1; else if (nn) r["амид"] = 1; else if (N.length === 3 && N.every(function (x) { return g.a[x[0]] === "O" || g.a[x[0]] === "C"; })) r["кетон"] = 1; else if (hy(g, i) > 0) r["альдегид"] = 1; } }
      var co = N.some(function (x) { return g.a[x[0]] === "C" && nb(g, x[0]).some(function (y) { return g.a[y[0]] === "O" && y[1] === 2; }); }), toC = N.filter(function (x) { return g.a[x[0]] === "C"; }).length;
      if (e === "O" && N.length && N[0][1] === 1 && !co) { if (hy(g, i) === 1 && toC) r[ar && ar.indexOf(N[0][0]) >= 0 ? "фенол" : "спирт"] = 1; else if (N.length === 2 && toC === 2) r["жай эфир"] = 1; }
      if (e === "N" && toC && !co && N.every(function (x) { return x[1] === 1 && g.a[x[0]] === "C"; })) r[["", "біріншілік амин", "екіншілік амин", "үшіншілік амин"][N.length]] = 1;
      if ((e === "Cl" || e === "Br") && toC) r["галогентуынды"] = 1;
    });
    g.b.forEach(function (b) { if (g.a[b[0]] !== "C" || g.a[b[1]] !== "C") return; if (b[2] === 3) r["алкин (C≡C)"] = 1; if (b[2] === 2 && !(ar && ar.indexOf(b[0]) >= 0 && ar.indexOf(b[1]) >= 0)) r["алкен (C=C)"] = 1; });
    if (ar) r["арен (бензол сақинасы)"] = 1; var k = Object.keys(r);
    if (!k.length && g.a.length && g.a.every(function (e) { return e === "C"; })) k = [ring ? "циклоалкан" : "алкан"]; else if (ring > (ar ? 1 : 0)) k.push("циклді");
    return k;
  }
  window.CHB_DRAW = { smi: smi, same: same, count: count, brut: brut, cls: cls, SET: SET };

  VIZ.iso_draw = function (el) {
    var G = { a: [], b: [], xy: [] }, hist = [], el0 = "C", mode = "add", task = 0, found = {}, sel = -1, full = true, drag = null, vb = [-200, -140, 400, 280], note = "", foc = null;
    el.innerHTML = '<section class="tool ph dr"><h3>Құрылымын өзің сал</h3><p class="intro">Формуланы таңдап, барлық құрылымдық изомерін табыңыз. Сутектер өзі қосылады.</p><div class="ph-seg dr-t" role="group" aria-label="Тапсырма">' + SET.map(function (s, i) { return '<button type="button" data-t="' + i + '">' + s[0] + "</button>"; }).join("") + '<button type="button" data-t="-1">Еркін салу</button></div><p class="dr-q" aria-live="polite"></p>' +
      '<div class="ph-seg dr-e" role="group" aria-label="Элемент">' + Object.keys(VAL).map(function (e) { return '<button type="button" data-e="' + e + '" aria-label="' + EN[e] + '">' + e + "</button>"; }).join("") + '</div><div class="ph-seg dr-m" role="group" aria-label="Әрекет"><button type="button" data-m="add">Қосу</button><button type="button" data-m="link">Екі атомды байланыстыру</button><button type="button" data-m="set">Элементін ауыстыру</button><button type="button" data-m="del">Өшіру</button></div>' +
      '<div class="ph-two"><div><svg class="dr-s" role="group" aria-label="Сызу алаңы"></svg><p class="ph-cap dr-h"></p><div class="ph-bt"><button type="button" class="btn" data-x="undo">Қайтару</button><button type="button" class="btn" data-x="clr">Тазалау</button><button type="button" class="btn" data-x="view"></button></div></div><div class="ph-side"><dl class="ph-dl"></dl><button type="button" class="btn dr-c" data-x="chk">Тексеру</button><div class="ph-msg" aria-live="polite"></div><ul class="dr-l"></ul></div></div></section>';
    var $ = function (q) { return el.querySelector(q); }, svg = $(".dr-s"), msg = $(".ph-msg");
    function snap() { hist.push(JSON.stringify(G)); if (hist.length > 60) hist.shift(); }
    function say(k, h) { msg.className = "ph-msg " + k; msg.innerHTML = h ? "<p>" + h + "</p>" : ""; }
    function hint() { $(".dr-h").textContent = note || (!G.a.length ? "Алаңды түртіңіз: бірінші атом қойылады." : mode === "add" ? "Атомды түртсеңіз, оған жаңа атом қосылады. Бағытын өзіңіз таңдау үшін атомнан сүйреңіз. Байланысты түртсеңіз, оның реті өзгереді." : mode === "link" ? (sel < 0 ? "Бірінші атомды түртіңіз." : "Енді екінші атомды түртіңіз.") : mode === "set" ? "Атомды түртсеңіз, ол таңдалған элементке ауысады." : "Атомды не байланысты түртсеңіз, өшеді."); }
    function dir(i) {
      var N = nb(G, i), p = G.xy[i], as = N.map(function (x) { return Math.atan2(G.xy[x[0]][1] - p[1], G.xy[x[0]][0] - p[0]); }), best = -1e9, ba = -Math.PI / 6, k, a, s;
      if (!N.length) return ba;
      for (k = 0; k < 24; k++) { a = as[0] + k * Math.PI / 12; s = Math.min.apply(null, as.map(function (b) { var d = Math.abs(Math.atan2(Math.sin(a - b), Math.cos(a - b))); return N.length === 1 ? -Math.abs(d - 2 * Math.PI / 3) : d; })) * 100; var q = [p[0] + Math.cos(a) * L, p[1] + Math.sin(a) * L], md = 1e9, sd = 0; G.xy.forEach(function (o, j) { if (j === i) return; var d = Math.hypot(o[0] - q[0], o[1] - q[1]); md = Math.min(md, d); sd += d; }); if (md < 40) s -= 400; s += sd / G.xy.length * .05; if (s > best) { best = s; ba = a; } }
      return ba;
    }
    function free(i, w) { if (hy(G, i) >= (w || 1)) return true; note = G.a[i] + " атомының валенттілігі — " + VAL[G.a[i]] + ". Бұл атомда бос орын қалмады."; return false; }
    function grow(i, a) { if (!free(i)) return; snap(); var p = G.xy[i]; if (a == null) a = dir(i); G.a.push(el0); G.xy.push([p[0] + Math.cos(a) * L, p[1] + Math.sin(a) * L]); G.b.push([i, G.a.length - 1, 1]); }
    function link(i, j) { if (i === j) return; var b = G.b.filter(function (x) { return (x[0] === i && x[1] === j) || (x[1] === i && x[0] === j); })[0]; if (b) return order(G.b.indexOf(b)); if (!free(i) || !free(j)) return; snap(); G.b.push([i, j, 1]); }
    function order(k) { var b = G.b[k], up = b[2] < 3 && hy(G, b[0]) > 0 && hy(G, b[1]) > 0; if (!up && b[2] === 1) { note = "Бұл атомдарда ретін арттыруға бос валенттілік жоқ."; return; } snap(); b[2] = up ? b[2] + 1 : 1; }
    function del(i) { snap(); G.a.splice(i, 1); G.xy.splice(i, 1); G.b = G.b.filter(function (b) { return b[0] !== i && b[1] !== i; }).map(function (b) { return [b[0] - (b[0] > i), b[1] - (b[1] > i), b[2]]; }); }
    function tapA(i) {
      note = ""; if (mode === "add") grow(i); else if (mode === "del") { del(i); foc = null; }
      else if (mode === "set") { if (used(G, i) > VAL[el0]) note = el0 + " атомының валенттілігі — " + VAL[el0] + ", ал мұнда одан көп байланыс бар."; else { snap(); G.a[i] = el0; } }
      else if (sel < 0) sel = i; else { link(sel, i); sel = -1; }
      upd();
    }
    function tapB(k) { note = ""; if (mode === "del") { snap(); G.b.splice(k, 1); } else order(k); upd(); }
    function fit() { if (!G.a.length) { vb = [-200, -140, 400, 280]; return; } var x = G.xy.map(function (p) { return p[0]; }), y = G.xy.map(function (p) { return p[1]; }), a = Math.min.apply(null, x), b = Math.max.apply(null, x), c = Math.min.apply(null, y), d = Math.max.apply(null, y), k = Math.max(1, (b - a + 110) / 400, (d - c + 110) / 280); vb = [(a + b) / 2 - 200 * k, (c + d) / 2 - 140 * k, 400 * k, 280 * k]; }
    function draw(ex) {
      var s = "", lab = G.a.map(function (e, i) { return full || e !== "C" || !nb(G, i).length; });
      G.b.forEach(function (b, k) {
        var p = G.xy[b[0]], q = G.xy[b[1]], d = Math.hypot(q[0] - p[0], q[1] - p[1]) || 1, u = (q[0] - p[0]) / d, v = (q[1] - p[1]) / d, t1 = lab[b[0]] ? 13 : 0, t2 = lab[b[1]] ? 13 : 0;
        (b[2] === 1 ? [0] : b[2] === 2 ? [-3.2, 3.2] : [-5, 0, 5]).forEach(function (o) { s += '<path class="dr-b" d="M' + (p[0] + u * t1 - v * o).toFixed(1) + " " + (p[1] + v * t1 + u * o).toFixed(1) + "L" + (q[0] - u * t2 - v * o).toFixed(1) + " " + (q[1] - v * t2 + u * o).toFixed(1) + '"/>'; });
        s += '<path class="dr-hb" data-b="' + k + '" tabindex="0" role="button" aria-label="' + G.a[b[0]] + "–" + G.a[b[1]] + " байланысы, реті " + b[2] + '" d="M' + (p[0] + u * 20) + " " + (p[1] + v * 20) + "L" + (q[0] - u * 20) + " " + (q[1] - v * 20) + '"/>';
      });
      G.a.forEach(function (e, i) {
        var p = G.xy[i], h = hy(G, i), N = nb(G, i);
        if (lab[i]) {
          s += '<text class="dr-a dr-' + e + '" x="' + p[0].toFixed(1) + '" y="' + (p[1] + 6).toFixed(1) + '">' + e + "</text>";
          if (h) { var best = -1, bd = 0, D = [[0, 1], [Math.PI, 1], [-Math.PI / 2, 2], [Math.PI / 2, 2]], w = e.length > 1 ? 13 : 7; D.forEach(function (o, k) { var m = N.length ? Math.min.apply(null, N.map(function (x) { var a = Math.atan2(G.xy[x[0]][1] - p[1], G.xy[x[0]][0] - p[0]) - o[0]; return Math.abs(Math.atan2(Math.sin(a), Math.cos(a))); })) : 3; if (m - (k > 1 ? .7 : 0) > best + .01) { best = m - (k > 1 ? .7 : 0); bd = k; } });
            s += '<text class="dr-a dr-' + e + (bd === 0 ? " l" : bd === 1 ? " e" : "") + '" x="' + (p[0] + (bd === 0 ? w : bd === 1 ? -w : 0)).toFixed(1) + '" y="' + (p[1] + (bd === 2 ? -11 : bd === 3 ? 23 : 6)).toFixed(1) + '">H' + sub(h) + "</text>"; }
        }
        s += '<circle class="dr-ha' + (sel === i ? " on" : "") + '" data-a="' + i + '" tabindex="0" role="button" aria-label="' + (i + 1) + "-атом: " + e + (h ? "H" + sub(h) : "") + '" cx="' + p[0].toFixed(1) + '" cy="' + p[1].toFixed(1) + '" r="24"/>';
      });
      svg.setAttribute("viewBox", vb.join(" ")); svg.innerHTML = s + (ex || "");
    }
    function upd() {
      fit(); draw(); hint(); if (foc) { var f = svg.querySelector(foc); if (f) f.focus({ preventScroll: true }); }
      var c = count(G), M = 0, e, S = SET[task]; for (e in c) M += c[e] * MA[e]; var k = G.a.length ? cls(G) : [], one = parts(G) < 2;
      $(".ph-dl").innerHTML = "<dt>Брутто-формула</dt><dd>" + (G.a.length ? brut(c) : "—") + (S && G.a.length && one && brut(c) === brut(count(S[2][0][2])) ? " ✓" : "") + "</dd><dt>Молярлық масса</dt><dd>" + (G.a.length ? M.toFixed(2).replace(".", ",") + " г/моль" : "—") + "</dd><dt>Класы</dt><dd>" + (!one ? "бөліктер байланыспаған" : k.length ? k.join(", ") : "—") + "</dd>";
      [].forEach.call(el.querySelectorAll("[data-e]"), function (b) { b.setAttribute("aria-pressed", String(b.getAttribute("data-e") === el0)); });
      [].forEach.call(el.querySelectorAll("[data-m]"), function (b) { b.setAttribute("aria-pressed", String(b.getAttribute("data-m") === mode)); });
      [].forEach.call(el.querySelectorAll("[data-t]"), function (b) { b.setAttribute("aria-pressed", String(+b.getAttribute("data-t") === task)); });
      $('[data-x="view"]').textContent = full ? "Ирек түрінде көрсету" : "CHₙ топтарын көрсету"; $('[data-x="undo"]').disabled = !hist.length; $(".dr-c").style.display = S ? "" : "none";
      if (S) { var F = found[task] || [], q = "<b>" + S[0] + "</b>, " + S[1] + ". Табылды: <b>" + F.length + " / " + S[2].length + "</b>"; if ($(".dr-q")._h !== q) $(".dr-q").innerHTML = $(".dr-q")._h = q; $(".dr-l").innerHTML = F.map(function (i) { return "<li>" + S[2][i][1] + "</li>"; }).join(""); } else { $(".dr-q").innerHTML = $(".dr-q")._h = "Кез келген молекуланы салып, формуласын, молярлық массасын және класын көріңіз."; $(".dr-l").innerHTML = ""; }
    }
    function chk() {
      var S = SET[task], F = found[task] = found[task] || []; if (!G.a.length) return say("no", "Алдымен молекуланы салыңыз."); if (parts(G) > 1) return say("no", "Молекуланың бөліктері байланыспаған. Оларды байланыстырыңыз не артығын өшіріңіз.");
      var w = count(S[2][0][2]), c = count(G), df = []; ["C", "H", "N", "O", "Cl", "Br"].forEach(function (e) { if (c[e] !== w[e]) df.push(e + ": " + c[e] + ", керегі " + w[e]); });
      if (df.length) return say("no", "Құрамы сәйкес емес. " + df.join("; ") + "." + (c.H > w.H && c.C === w.C ? " Сутек артық болса, қос байланыс не цикл қажет." : ""));
      var i = -1; S[2].forEach(function (x, k) { if (same(G, x[2])) i = k; }); if (i < 0) return say("", "Құрамы дұрыс, бірақ бұл құрылым тізімде жоқ.");
      if (F.indexOf(i) >= 0) return say("no", "Бұл — " + S[2][i][1] + ", ол табылған. Сурет басқаша бұрылған, бірақ атомдардың байланысу реті бірдей."); F.push(i); upd();
      say("ok", "<b>Дұрыс: " + S[2][i][1] + ".</b> " + (F.length === S[2].length ? "Барлық құрылымдық изомері табылды." : "Тағы " + (S[2].length - F.length) + " изомер қалды. Келесісін салу үшін осыны өзгертіңіз не тазалаңыз."));
    }
    function pt(ev) { var r = svg.getScreenCTM().inverse(), p = svg.createSVGPoint(); p.x = ev.clientX; p.y = ev.clientY; return p.matrixTransform(r); }
    svg.addEventListener("pointerdown", function (ev) { var A = ev.target.getAttribute("data-a"), B = ev.target.getAttribute("data-b"); foc = null; drag = { a: A == null ? -1 : +A, b: B == null ? -1 : +B, x: ev.clientX, y: ev.clientY, mv: false }; if (A != null && mode === "add") { ev.preventDefault(); try { svg.setPointerCapture(ev.pointerId); } catch (e) {} } });
    svg.addEventListener("pointermove", function (ev) { if (!drag || drag.a < 0 || mode !== "add") return; if (!drag.mv && Math.hypot(ev.clientX - drag.x, ev.clientY - drag.y) < 12) return; drag.mv = true; var p = pt(ev), q = G.xy[drag.a], t = near(p, drag.a), a = ang(p, q), e = t >= 0 ? G.xy[t] : [q[0] + Math.cos(a) * L, q[1] + Math.sin(a) * L]; draw('<path class="dr-g" d="M' + q[0] + " " + q[1] + "L" + e[0] + " " + e[1] + '"/>'); });
    function ang(p, q) { return Math.round(Math.atan2(p.y - q[1], p.x - q[0]) / (Math.PI / 12)) * Math.PI / 12; }
    function near(p, no) { var b = -1, d = 24; G.xy.forEach(function (o, i) { if (i === no) return; var k = Math.hypot(o[0] - p.x, o[1] - p.y); if (k < d) { d = k; b = i; } }); return b; }
    svg.addEventListener("pointerup", function (ev) {
      var d = drag; drag = null; if (!d) return; var p = pt(ev);
      if (d.mv) { note = ""; var t = near(p, d.a); if (t >= 0) link(d.a, t); else if (Math.hypot(p.x - G.xy[d.a][0], p.y - G.xy[d.a][1]) > 20) grow(d.a, ang(p, G.xy[d.a])); upd(); return; }
      if (Math.hypot(ev.clientX - d.x, ev.clientY - d.y) > 12) return;
      if (d.a >= 0) tapA(d.a); else if (d.b >= 0) tapB(d.b); else if (!G.a.length) { snap(); G.a.push(el0); G.xy.push([0, 0]); note = ""; upd(); }
    });
    svg.addEventListener("pointercancel", function () { if (drag && drag.mv) draw(); drag = null; });
    svg.addEventListener("keydown", function (ev) { if (ev.key !== "Enter" && ev.key !== " ") return; var A = ev.target.getAttribute("data-a"), B = ev.target.getAttribute("data-b"); if (A == null && B == null) return; ev.preventDefault(); foc = A != null ? '[data-a="' + A + '"]' : '[data-b="' + B + '"]'; if (A != null) tapA(+A); else tapB(+B); });
    el.addEventListener("click", function (ev) {
      var b = ev.target.closest("button"), k; if (!b) return; note = ""; foc = null;
      if ((k = b.getAttribute("data-e"))) { el0 = k; if (mode === "del" || mode === "link") mode = "add"; } else if ((k = b.getAttribute("data-m"))) { mode = k; sel = -1; }
      else if ((k = b.getAttribute("data-t"))) { task = +k; say("", ""); if (G.a.length) { snap(); G = { a: [], b: [], xy: [] }; } sel = -1; mode = "add"; el0 = "C"; }
      else if ((k = b.getAttribute("data-x"))) { if (k === "chk") return chk(); if (k === "undo" && hist.length) G = JSON.parse(hist.pop()); if (k === "clr" && G.a.length) { snap(); G = { a: [], b: [], xy: [] }; mode = "add"; } if (k === "view") full = !full; sel = -1; say("", ""); }
      /* бос алаңда пернетақтамен бастау: элемент батырмасы бірінші атомды қояды */
      if (b.hasAttribute("data-e") && !G.a.length && ev.detail === 0) { snap(); G.a.push(el0); G.xy.push([0, 0]); }
      upd();
    });
    el._g = function () { return G; }; upd();
  };
  var DK = "--dr-o:#ff9b9b;--dr-n:#9dbcff;--dr-x:#7fd39b", stl = document.createElement("style");
  stl.textContent = ".dr{--dr-o:#b91c1c;--dr-n:#1d4ed8;--dr-x:#15803d}:root[data-theme=dark] .dr{" + DK + "}@media (prefers-color-scheme:dark){:root:not([data-theme=light]) .dr{" + DK + "}}" +
    ".dr .ph-seg{margin:8px 0}.dr-q{margin:10px 0 4px}.dr-e button{min-width:48px;font-weight:700;justify-content:center;text-align:center}.dr-s{display:block;width:100%;border:1px solid var(--line,#dfe4e7);border-radius:8px;background:var(--surface,#fff);touch-action:pan-y;user-select:none;-webkit-user-select:none}.dr-b{stroke:var(--ink,#1a2a33);stroke-width:2.2;stroke-linecap:round}.dr-a{font-size:17px;font-weight:600;fill:var(--ink,#1a2a33);text-anchor:middle;pointer-events:none}.dr-a.l{text-anchor:start}.dr-a.e{text-anchor:end}.dr-O{fill:var(--dr-o)}.dr-N{fill:var(--dr-n)}.dr-Cl,.dr-Br{fill:var(--dr-x)}" +
    ".dr-ha{fill:transparent;cursor:pointer;touch-action:none}.dr-hb{stroke:transparent;stroke-width:30;fill:none;cursor:pointer}.dr-ha.on{fill:var(--pa,#0f766e);fill-opacity:.2}@media (hover:hover){.dr-ha:hover{fill:var(--pa,#0f766e);fill-opacity:.14}.dr-hb:hover{stroke:var(--pa,#0f766e);stroke-opacity:.14}}.dr-ha:focus-visible{outline:none;stroke:var(--pa,#0f766e);stroke-width:2}.dr-hb:focus-visible{outline:none;stroke:var(--pa,#0f766e);stroke-opacity:.35}.dr-g{stroke:var(--pa,#0f766e);stroke-width:2.5;stroke-dasharray:5 4;fill:none;pointer-events:none}.dr .ph-msg:empty{display:none}.dr-l{margin:10px 0 0;padding-left:20px}.dr-c{margin:12px 0}.dr .ph-dl dd{text-align:right}";
  document.head.appendChild(stl);
  try { var A = window.LX && LX.o1 && LX.o1.add, at = -1; if (A) { A.forEach(function (b, i) { if (b && typeof b.x === "string" && b.x.indexOf("изомерия") >= 0) at = i; }); if (at >= 0) { if (A[at + 1] && A[at + 1].t === "viz") at++; A.splice(at + 1, 0, { t: "viz", id: "iso_draw" }); } } } catch (e) {}
  var IMG = "data:image/svg+xml," + encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 180"><rect width="320" height="180" fill="#0c1622"/><path d="M50 110l50-30 50 30 50-30 38 22M150 110v36" fill="none" stroke="#e8eef3" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/><circle cx="100" cy="80" r="14" fill="#2fb5a3" fill-opacity=".35" stroke="#2fb5a3" stroke-width="2"/><text x="262" y="118" fill="#ff9b9b" font-family="system-ui" font-size="28" font-weight="700" text-anchor="middle">OH</text></svg>');
  (window.CHB_SIMX = window.CHB_SIMX || []).push({ id: "draw", grp: "Органикалық молекулалар", t: "Құрылымын сал: изомерлерді тап", short: "Изомер салу", d: "Атомдарды қосып, берілген формуланың барлық құрылымдық изомерін құрастырыңыз.", img: IMG, lead: "Бір формулаға неше құрылым сәйкес келеді? Өзіңіз салып тексеріңіз.", viz: ["iso_draw"], lesson: ["#org/o1", "Толық сабақ: «Органикалық химия деген не?» →"] });
  if (/^#(org|sim|chem)\b/.test(location.hash || "")) { try { if (typeof window.chbRR === "function") window.chbRR(); } catch (e) {} }
})(0);
/* DRAW-END */