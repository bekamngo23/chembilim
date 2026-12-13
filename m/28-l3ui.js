/* L3UI-BEGIN */
/* chembilim · 3D зертхананың көрінісі (V250): 3D терезе + қысқа панель. Құрылымы — index.full.html ішіндегі lab3dPage()/hA() */
(function () {
  if (window.L3UI) return; window.L3UI = 1;
  var G = ":root #main .l3.nu ", css = [
    [".l3-grid", "display:grid!important;gap:12px!important;grid-template-columns:minmax(0,1fr) 320px!important;grid-template-areas:'stage info'!important;--lh:clamp(440px,calc(100vh - 170px),820px);align-items:start"],
    [".l3-stage", "grid-area:stage;aspect-ratio:auto!important;height:var(--lh)!important;min-height:0!important"],
    [".l3-info", "grid-area:info;max-height:var(--lh);overflow:auto;overscroll-behavior:contain;scrollbar-width:thin;gap:10px!important;padding:1px"],
    [".l3-inv", "display:none!important"],
    [".l3-bar", "display:contents!important"],
    [".btn.l3-ppe", "position:absolute!important;left:10px;top:54px;z-index:5;min-height:36px!important;padding:4px 12px!important;border:0!important;border-radius:10px!important;background:rgba(255,255,255,.92)!important;color:#1b2730!important;font-size:13px!important;font-weight:600;box-shadow:0 2px 10px rgba(0,0,0,.15)!important;flex:none!important;width:auto!important;display:inline-flex;align-items:center"],
    [".btn.l3-ppe.on", "background:#0f766e!important;color:#fff!important"],
    [".btn.l3-ppe.hl", "box-shadow:0 0 0 3px #f2b632!important"],
    [".l3-seg", "position:absolute!important;left:10px;bottom:10px;z-index:5;display:flex!important;gap:2px!important;padding:3px!important;border:0!important;border-radius:11px!important;background:rgba(18,22,28,.72)!important;overflow:visible!important"],
    [".l3-seg button", "min-height:34px!important;padding:0 11px!important;border:0!important;border-radius:8px!important;background:transparent!important;color:#e8eef1!important;font-size:13px!important;font-weight:600!important"],
    [".l3-seg button.on", "background:#fff!important;color:#1b2730!important"],
    [".l3-br", "position:absolute!important;right:10px;top:10px;z-index:7;display:flex!important;flex-direction:column!important;gap:6px!important;width:auto!important;padding:0!important;border:0!important;background:none!important;backdrop-filter:none!important"],
    [".l3-br .btn.l3-ib", "display:inline-flex!important;align-items:center;justify-content:center;width:42px!important;min-width:42px!important;height:42px!important;min-height:42px!important;padding:0!important;border:0!important;border-radius:11px!important;background:rgba(255,255,255,.92)!important;color:#1b2730!important;box-shadow:0 2px 10px rgba(0,0,0,.15)!important;cursor:pointer"],
    [".l3-br .btn.l3-ib:hover", "background:#fff!important;color:#0f766e!important"],
    [".l3-br .btn.l3-mob", "display:none!important"],
    [".l3-set>summary", "margin:0"],
    [".l3-setp", "right:50px!important;left:auto!important;top:auto!important;bottom:0!important;min-width:210px"],
    [".l3-hint", "position:absolute!important;left:auto!important;right:10px!important;bottom:10px!important;margin:0!important;max-width:calc(100% - 270px);padding:8px 12px!important;border:0!important;border-radius:10px!important;background:rgba(255,255,255,.92)!important;color:#1b2730!important;font-size:13px!important"],
    [".l3-toast", "left:calc(50% + 46px)!important;right:auto!important;top:12px!important;width:max-content;max-width:min(440px,calc(100% - 340px));transform:translate(-50%,-8px)!important"],
    [".l3-toast.on", "transform:translate(-50%,0)!important"],
    [".l3-rx", "left:calc(50% + 46px)!important;right:auto!important;top:12px!important;bottom:auto!important;width:max-content;max-width:min(460px,calc(100% - 340px))!important;max-height:none!important;padding:10px 40px 10px 14px!important;border:0!important;border-radius:14px!important;background:var(--surface)!important;backdrop-filter:none!important;transform:translate(-50%,-10px)"],
    [".l3-rx.on", "transform:translate(-50%,0)"],
    [".rx-eq", "margin:0 0 6px!important;padding:0!important;background:none!important;font-size:16px!important"],
    [".rx-ch", "display:flex;flex-wrap:wrap;gap:6px;font-size:13px;color:var(--ink)"],
    [".rx-x", "right:4px!important;top:4px!important"],
    [".l3h", "bottom:60px!important"],
    [".l3-card", "padding:14px!important"],
    [".l3-card h3", "margin:0!important;font-size:16px!important;line-height:1.3"],
    [".l3-fill", "margin:8px 0 12px!important"],
    [".l3-say", "margin:8px 0 0;font-size:14.5px;line-height:1.5;color:var(--ink)"],
    [".l3-now", "display:grid;gap:8px;justify-items:start"],
    [".l3-now small", "font-size:12.5px;font-weight:700;color:var(--pa)"],
    [".l3-now p", "margin:0;font-size:16px;line-height:1.45;font-weight:600;color:var(--ink)"],
    [".l3-now .l3-demo", "width:100%;justify-content:center;min-height:44px!important;font-size:15px!important;background:var(--pa)!important;border-color:var(--pa)!important;color:var(--on-pa,#fff)!important"],
    [".l3-nx", "width:100%;justify-content:center;margin-top:10px"],
    [".l3-pred", "margin-top:14px;padding-top:12px;border-top:1px solid var(--line)"],
    [".l3-pred p", "margin:0 0 8px;font-size:13.5px;color:var(--ink2)"],
    [".l3-pred div", "display:flex;flex-wrap:wrap;gap:6px"],
    [".l3-pred button,.l3-ex button", "min-height:40px;padding:0 12px;border:1px solid var(--line2);border-radius:10px;background:var(--surface);color:var(--ink);font:inherit;font-size:13.5px;cursor:pointer"],
    [".l3-ex", "display:grid;gap:6px;margin-top:10px"],
    [".l3-ex button", "min-height:44px;padding:6px 12px;border:1px solid var(--line);border-radius:10px;background:var(--bench);color:var(--ink);font:inherit;font-size:14px;line-height:1.3;text-align:left;cursor:pointer"],
    [".l3-ex button:hover,.l3-pred button:hover", "border-color:var(--pa)"],
    [".l3-ex button:last-child", "background:none;border-color:transparent;color:var(--pa);font-weight:600"],
    [".l3-mine", "margin:10px 0 0;font-size:13.5px;color:var(--ink2)"],
    [".l3-done .l3-mine", "margin:4px 0 0"],
    [".l3-done", "margin:0!important;padding:12px!important;border-radius:10px"],
    [".l3-done p", "font-size:14.5px;line-height:1.5"],
    [".l3-tiles", "gap:0!important;border:1px solid var(--line);border-radius:10px;overflow:hidden"],
    [".l3-tiles>div", "border:0!important;border-radius:0!important;background:none!important;padding:8px 10px!important"],
    [".l3-tiles>div+div", "border-left:1px solid var(--line)!important"],
    [".l3-tiles small", "text-transform:none!important;letter-spacing:0!important;font-size:12px!important"],
    [".l3-tiles b", "display:flex;align-items:center;gap:6px;font-size:16px!important;color:var(--ink)"],
    [".l3-tiles b i", "width:10px;height:10px;border-radius:50%;flex:none"],
    [".l3-res", "margin-top:12px"],
    [".l3-res b", "font-size:16px;line-height:1.4"],
    [".l3-res p", "margin:4px 0 0;font-size:14.5px;line-height:1.5"],
    [".l3-d", "margin-top:12px;border-top:1px solid var(--line)"],
    [".l3-d>summary", "display:flex;align-items:center;justify-content:space-between;min-height:44px;font-size:14px;font-weight:600;color:var(--ink2);cursor:pointer;list-style:none"],
    [".l3-d>summary::-webkit-details-marker", "display:none"],
    [".l3-d>summary::after", "content:'';width:8px;height:8px;border-right:2px solid;border-bottom:2px solid;transform:rotate(45deg);margin:0 4px 4px 0;transition:transform .2s"],
    [".l3-d[open]>summary::after", "transform:rotate(-135deg);margin:4px 4px 0 0"],
    [".l3-jc", "padding:0 14px!important"],
    [".l3-jc .l3-d", "margin:0;border:0"],
    [".l3-jc .l3-d>div", "padding-bottom:12px"],
    [".l3-d .ghs", "margin:0;padding:0 0 8px;border:0"],
    [".l3-jr li.err", "color:var(--bad,#b3261e)"],
    [".l3-card .row", "margin-top:12px!important"],
    [".l3-card .row .btn", "flex:1 1 auto;justify-content:center;min-height:40px"]
  ].map(function (r) { return r[0].split(",").map(function (x) { return G + x; }).join(",") + "{" + r[1] + "}"; }).join("");
  var F = ":root #main .l3.nu.full ";
  css += F + "{padding:0!important}" + F + ".l3-grid{--lh:100vh;--lh:100dvh;gap:0!important;height:100%}" +
    F + ".l3-info{display:none!important;position:static!important;width:auto!important;height:var(--lh);padding:12px!important;border-radius:0!important;box-shadow:none!important;background:var(--bench)!important}" +
    ":root #main .l3.nu.full{grid-template-rows:minmax(0,1fr)!important}" +
    F + ".l3-br .btn.l3-mob{display:inline-flex!important}" +
    ":root #main .l3.nu.full.show-info .l3-grid{grid-template-columns:minmax(0,1fr) 340px!important}:root #main .l3.nu.full.show-info .l3-info{display:grid!important}" +
    ":root #main .l3.nu.full:not(.show-info) .l3-grid{grid-template-columns:minmax(0,1fr)!important;grid-template-areas:'stage'!important}" +
    ":root #main .l3.nu .l3-stage:has(.l3-rx:is(.w,.on)) .l3-fxl{display:none!important}" + ":root #main .l3.nu .l3lc-b{background:var(--surface)!important;color:var(--ink)!important}" + ":root #main .l3.nu .btn.l3-ppe.on{background:var(--pa)!important;color:var(--on-pa,#fff)!important}" +
    /* тәжірибе кезінде қадам панельде тұр — төмендегі жол қайталамайды */
    "@media(min-width:900px){:root #main .l3.nu.has-exp:not(.full) .l3-hint,:root #main .l3.nu.has-exp.full.show-info .l3-hint{display:none!important}}" +
    "@media(max-width:899px){" + G + ".l3-grid{grid-template-columns:minmax(0,1fr)!important;grid-template-areas:none!important;--lh:clamp(380px,62vh,600px)}" + G + ".l3-stage," + G + ".l3-info{grid-area:auto!important}" + G + ".l3-info{max-height:none;overflow:visible}" +
    G + ".l3-toast{left:50%!important;top:auto!important;bottom:128px!important;max-width:calc(100% - 24px)}" +
    G + ".l3-rx{left:50%!important;top:auto!important;bottom:126px!important;max-width:calc(100% - 20px)!important}" +
    ":root #main .l3.nu:not(.full) .l3-hint{position:static!important;max-width:none;background:var(--note,var(--bench))!important;color:var(--ink)!important}" +
    ":root #main .l3.nu.has-exp:not(.full) .l3-hint{display:none!important}" +
    ":root #main .l3.nu.full .l3-hint{display:none!important}" +
    ":root #main .l3.nu.full.show-info .l3-grid{grid-template-columns:minmax(0,1fr)!important}:root #main .l3.nu.full.show-info .l3-info{position:absolute!important;left:0!important;right:0!important;top:auto!important;bottom:0!important;width:auto!important;height:auto!important;max-height:52%!important;overflow:auto;z-index:9;border-radius:16px 16px 0 0!important;box-shadow:0 -8px 30px rgba(0,0,0,.35)!important}}";
  var st = document.createElement("style"); st.id = "l3ui-css"; st.textContent = css; document.head.appendChild(st);
})();
/* L3UI-END */