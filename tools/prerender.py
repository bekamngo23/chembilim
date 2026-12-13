"""V245: басты беттің дайын HTML көшірмесі (src/home-snap.html). Оны split.py index.html ішіне салады:
JS жүктелгенше пайдаланушы бос экранның орнына басты бетті көреді, кейін app.js оны шын бетпен ауыстырады.
Құрастырылған сайтқа сүйенеді; split.py соңында өзі шақырады (Python Playwright керек)."""
import os, re, threading, http.server, functools
from playwright.sync_api import sync_playwright
R = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
class H(http.server.SimpleHTTPRequestHandler):
    def log_message(s, *a): pass
http.server.ThreadingHTTPServer.handle_error = lambda *a: None
srv = http.server.ThreadingHTTPServer(('127.0.0.1', 0), functools.partial(H, directory=R))
threading.Thread(target=srv.serve_forever, daemon=True).start()
with sync_playwright() as p:
    b = p.chromium.launch(); pg = b.new_context(viewport={'width': 390, 'height': 844}, service_workers='block').new_page()
    pg.goto('http://127.0.0.1:%d/' % srv.server_port, wait_until='load')
    pg.wait_for_function('!document.querySelector(".chb-snap")&&document.querySelector("#main .n24-hero")'); pg.wait_for_timeout(1500)
    h = pg.evaluate('''() => { const r = document.getElementById("root").cloneNode(true);
      r.querySelectorAll("details.homed,script,style,canvas,.ob-ov").forEach(e => e.remove());   // күн сайын өзгеретін бөлік
      // стильдердің біразын модульдер кейін қосады: көшірмеге керек ережелерді бірге саламыз
      const R = document.getElementById("root"), out = [];
      const hit = sel => { try { return [...document.querySelectorAll(sel.replace(/::?(before|after|hover|active|focus(-visible|-within)?|placeholder|marker)/g, ""))].some(e => R.contains(e)); } catch (e) { return false; } };
      const pick = rs => [...rs].map(x => x.selectorText ? (hit(x.selectorText) ? x.cssText : "") : x.media && x.cssRules ? (t => t && "@media " + x.media.mediaText + "{" + t + "}")(pick(x.cssRules)) : "").join("");
      for (const sh of document.styleSheets) { if (sh.href || (sh.ownerNode.textContent || "").includes("chb-snap")) continue; out.push(pick(sh.cssRules)); }
      return "<style>" + out.join("") + "</style>" + r.innerHTML; }''')
    b.close()
assert 'id="main"' in h and 'n24-hero' in h and len(h) < 120000, len(h)
assert '</script' not in h
open(R + '/src/home-snap.html', 'w').write(h); print('home-snap', len(h) // 1024, 'KB')
