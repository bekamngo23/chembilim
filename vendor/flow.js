/* V260: сайтқа кіру жолы — сәлемдесу терезесі, сабақтың басы, зертхана мәзірі */
(function () {
  "use strict";
  var M = ":root:root #main ";
  var st = document.createElement("style");
  st.textContent =
    /* сабақ мақсаты: телефонда жиналып тұрады */
    ".n23-gd summary{font-weight:700;cursor:pointer;min-height:44px;display:flex;align-items:center;gap:8px;list-style:none}" +
    ".n23-gd summary::-webkit-details-marker{display:none}" +
    ".n23-gd summary::after{content:'';margin-left:auto;width:8px;height:8px;flex:none;border-right:2px solid var(--ink2);border-bottom:2px solid var(--ink2);transform:rotate(45deg)}" +
    ".n23-gd[open] summary::after{transform:rotate(225deg)}" +
    "@media(min-width:641px){.n23-gd summary{min-height:0;margin-bottom:4px;pointer-events:none}.n23-gd summary::after{display:none}}" +
    "@media(max-width:640px){" + M + ".n23-goal{padding:10px 14px 4px;margin:10px 0}" + M + ".n23-gd ul{padding-bottom:10px}" + M + ".gl-prose+.tp-strip{margin:20px 0}}" +
    "@media(max-width:640px){" + M + ".mh .lead{margin-top:8px!important}}" +
    /* «Тақырыптар» батырмасы мәтіннің шетін жаппайды */
    "@media(min-width:1100px){:root:root .rd-edge.t-edge{flex-direction:column!important;align-items:center!important;justify-content:center!important;width:32px!important;min-width:0!important;padding-left:0!important;padding-right:0!important}}" +
    ".tside{box-shadow:none}html.t-open .tside{box-shadow:8px 0 30px rgba(0,0,0,.25)}" +
    /* зертхана: ішкі мәзір сыртқысын қайталамайды */
    M + "#lbp[data-emb] #lt{display:none!important}" +
    M + "#lbp[data-emb]{padding-top:0!important;margin-top:0!important}" +
    "@media(min-width:1100px){" + M + "#lbt .labgs{width:auto!important;max-width:none!important}" + M + "#lbt .labgc{flex:none!important;padding:0 14px!important}}" +
    "@media(max-width:640px){" + M + "#lbt .labg{gap:0!important}" + M + "#lbt .labg .tab{padding:0 8px!important;font-size:14px!important}}";
  document.head.appendChild(st);

  addEventListener("hashchange", function () {
    var h = location.hash;
    if (h && h !== "#home" && document.querySelector(".ob-ov"))
      document.dispatchEvent(new KeyboardEvent("keydown", { key: "Escape" }));
  });

  /* зертхана: таңдалған қойынды көрініп тұрсын */
  function tab() {
    var t = document.querySelector("#lbt .labg .tab.on"), b = t && t.parentNode;
    if (b && b.scrollWidth > b.clientWidth) b.scrollLeft = Math.max(0, t.offsetLeft - b.offsetLeft - 24);
  }
  addEventListener("hashchange", function () { setTimeout(tab, 80); });
  addEventListener("load", function () { setTimeout(tab, 600); });
})();
