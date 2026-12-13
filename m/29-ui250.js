/* UI250-BEGIN */
/* chembilim · V250: беттердің ортақ реті — қысқа бетбасы, бір үлгідегі қойындылар, «Сұрақ қою» мәзірдің ішінде (Кристалл стилі) */
(function () {
  if (window.CHB_UI250) return; window.CHB_UI250 = 1;
  var R = ':root[data-sty="ref"] ', M = R + "#main", st = document.createElement("style");
  st.id = "ui250-css";
  st.textContent = [
    /* бетбасы: «Артқа» белгішесі мен тақырып бір қатарда */
    M + ">.backbar{float:left;display:block;margin:0 12px 0 0!important}",
    M + ">.backbar .homebtn{display:none!important}",
    M + ">.backbar .backbtn{display:inline-flex;align-items:center;justify-content:center;width:44px;height:44px;min-height:44px;padding:0!important;font-size:0!important;border-radius:10px}",
    M + ">.backbar .backbtn>*{font-size:20px;line-height:1}",
    M + ">.backbar+*:not(.bk-run){display:flow-root}",
    M + ">.backbar~*:not(.backbar+*){clear:both}",
    M + ">.mh{min-height:44px;margin:0 0 14px!important;padding:0!important;border:0!important}",
    M + ">.mh .crumb:not(:has(a)){display:none}",
    M + ">.mh .crumb{margin:0!important}",
    M + ">.mh h1{margin:0!important;min-height:44px;display:flex;align-items:center;flex-wrap:wrap}",
    M + ">.mh .crumb:has(a)+h1{min-height:0}",
    M + ">.mh .lead:not(.rd-lead){font-size:15px!important;margin:0!important}",
    M + " .lead:empty," + M + " .g10-lead:empty{display:none!important}",
    /* 1-деңгейлі қойындылар: барлық бетте асты сызылған бір үлгі */
    M + " :is(.x-tabs2,.tabs:not(.labt)){display:flex!important;flex-wrap:nowrap!important;gap:4px!important;overflow-x:auto;scrollbar-width:none;margin:0 0 16px!important;padding:0!important;border:0!important;border-bottom:1px solid var(--line)!important;border-radius:0!important;background:none!important;box-shadow:none!important}",
    M + " .x-tabs2.prh-hide{display:none!important}",
    M + " :is(.x-tabs2 a,.x-tabs2 button,.tabs:not(.labt)>.tab){flex:none;display:inline-flex;align-items:center;min-height:44px!important;padding:0 14px!important;border:0!important;border-bottom:2px solid transparent!important;border-radius:0!important;background:none!important;color:var(--ink2)!important;font-size:15px!important;font-weight:600!important;box-shadow:none!important;text-decoration:none!important;white-space:nowrap}",
    M + " :is(.x-tabs2 a,.x-tabs2 button,.tabs:not(.labt)>.tab):hover{color:var(--ink)!important}",
    M + " :is(.x-tabs2 a,.x-tabs2 button,.tabs:not(.labt)>.tab):is(.on,[aria-current],[aria-selected=true]){color:var(--pa)!important;border-bottom-color:var(--pa)!important}",
    /* режим ауыстырғыш: бір үлгідегі сегмент */
    M + " :is(.sec-tabs,.pr-sub){display:inline-flex!important;gap:4px!important;margin:0 0 14px!important;padding:4px!important;border:0!important;border-radius:12px!important;background:var(--note,var(--bench))!important;max-width:100%}",
    M + " :is(.sec-tabs,.pr-sub)>*{min-height:40px!important;padding:6px 16px!important;border:0!important;border-radius:9px!important;background:none!important;color:var(--ink2)!important;box-shadow:none!important;display:flex;align-items:center;min-width:0!important;width:auto!important;flex:0 1 auto!important}",
    M + " .sec-tabs>* small{display:none!important}",
    M + " :is(.sec-tabs,.pr-sub)>*:is(.on,[aria-current],[aria-selected=true]){background:var(--surface)!important;color:var(--ink)!important;box-shadow:0 1px 3px rgba(0,0,0,.14)!important}",
    /* зертхана: екі қатар қойынды бір қатарда */
    "@media(min-width:1100px){" + M + " #lbt.tabs.labt{display:flex!important;align-items:center;gap:20px!important;margin:0 0 12px!important}" + M + " #lbt .labgs{flex:none;margin:0!important}" + M + " #lbt .labg{flex:1;min-width:0;border-bottom:0!important}}",
    /* «Сұрақ қою»: мазмұнның үстінде тұрмайды */
    R + ".ai-fab{display:none!important}",
    R + "#aiTop{order:2;flex:none}",
    R + "#aiTop svg{flex:none;width:20px;height:20px}",
    "@media(min-width:1100px){" + R + "#aiTop{display:flex;align-items:center;justify-content:flex-start;gap:12px;width:100%;min-height:40px;height:auto;padding:0 12px 0 15px!important;border:0!important;border-radius:6px!important;background:none!important;color:var(--ink2);font-size:15px;font-weight:500;white-space:nowrap}" + R + "#aiTop:hover{background:var(--note)!important;color:var(--ink)!important}:root[data-sty=\"ref\"].sb-off:not(.sb-peek) #aiTop .btx{opacity:0}}",
    "@media(max-width:1099px){" + R + "#aiTop{display:inline-flex;align-items:center;justify-content:center;width:44px;height:44px;min-height:44px;padding:0!important}" + R + "#aiTop .btx{display:none}}",
    ":root:not([data-sty=\"ref\"]) #aiTop{display:none}",
    "@media(max-width:600px){" + M + ">.mh h1{font-size:22px!important}" + M + ">.mh .lead:not(.rd-lead){font-size:14.5px!important}}"
  ].join("\n");
  document.head.appendChild(st);
  function ai() {
    var s = document.getElementById("srchBtn"); if (!s || document.getElementById("aiTop")) return;
    var b = document.createElement("button"); b.type = "button"; b.className = "btn"; b.id = "aiTop"; b.setAttribute("aria-label", "Сұрақ қою"); b.setAttribute("aria-haspopup", "dialog");
    b.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 5h16v11H9l-5 4z"/><path d="M9.8 9.2a2.2 2.2 0 1 1 3.2 2c-.7.4-1 .8-1 1.3M12 14v.01"/></svg><span class="btx">Сұрақ қою</span>';
    b.onclick = function (e) { e.stopPropagation(); var f = document.querySelector(".ai-fab"); if (f) f.click(); };
    s.parentNode.insertBefore(b, s.nextSibling);
  }
  ai(); var n = 0, t = setInterval(function () { ai(); if (++n > 40) clearInterval(t); }, 500);
})();
/* UI250-END */