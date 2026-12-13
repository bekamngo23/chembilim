"""V245: app.js-тегі сирек керек жоғарғы деңгейлі функцияларды табу (Python Playwright).
Басты бет пен жиі ашылатын беттерде БІР де шақырылмаған функциялардың аттары tools/cold.txt-ке жазылады;
split.py солардың денесін m/cold.js-ке шығарады (tools/coldsplit.py). Тізім ескірсе де сайт бұзылмайды:
табылмаған ат жай өткізіледі, тізімде жоқ функция app.js-те қалады.
Іске қосу:  CHB_NOCOLD=1 python3 split.py && python3 tools/coldscan.py && python3 split.py"""
import os, sys, threading, http.server, functools
from playwright.sync_api import sync_playwright
R = os.path.dirname(os.path.dirname(os.path.abspath(__file__))); sys.path.insert(0, R + '/tools')
import coldsplit
class H(http.server.SimpleHTTPRequestHandler):
    def log_message(s, *a): pass
http.server.ThreadingHTTPServer.handle_error = lambda *a: None
srv = http.server.ThreadingHTTPServer(('127.0.0.1', 0), functools.partial(H, directory=R))
threading.Thread(target=srv.serve_forever, daemon=True).start()
U = 'http://127.0.0.1:%d/' % srv.server_port
HOT = ['', 'gen/l1', 'org/o1', 'inorg', 'phys/f10', 'chem', 'bio', 'tech', 'ac', 'acbook', 'acprep']
js = open(R + '/app.js').read(); assert 'CHB_CSET' not in js, 'алдымен CHB_NOCOLD=1 python3 split.py'
fs = coldsplit.functions(js); keys = [f['key'] for f in fs]
# Барлық функцияны уақытша сыртқа шығарып, қайсысы шынымен шақырылатынын CHB_C арқылы жазып аламыз
idx = []; app, cold = coldsplit.split(js, keys, idx)
run = open(R + '/vendor/cold.js').read().replace('__SRC__', 'm/cold.js').replace('return F[n];', '(window.__C = window.__C || {})[n] = 1; return F[n];')
assert '__C' in run
app = '"use strict";' + run + app; hot = set()
with sync_playwright() as p:
    b = p.chromium.launch()
    for w, mob in ((390, True), (1280, False)):
        for r in HOT:
            c = b.new_context(viewport={'width': w, 'height': 844}, is_mobile=mob, has_touch=mob, service_workers='block'); pg = c.new_page(); pg.on('pageerror', lambda e: print('!', str(e)[:300]))
            pg.route('**/app.js*', lambda q: q.fulfill(body=app, content_type='text/javascript; charset=utf-8'))
            pg.route('**/m/cold.js*', lambda q: q.fulfill(body=cold, content_type='text/javascript; charset=utf-8'))
            pg.goto(U + ('#' + r if r else ''), wait_until='load'); pg.wait_for_timeout(3000)
            hot |= set(int(k) for k in pg.evaluate('Object.keys(window.__C||{})')); c.close()
    b.close()
assert len(hot) > 10, len(hot)
names = [k for n, k in enumerate(idx) if n not in hot]
open(R + '/tools/cold.txt', 'w').write('\n'.join(names) + '\n')
print('сирек функциялар:', len(names))
