"""learn/… мәтіндік беттері, sitemap.xml, robots.txt (JavaScript-сіз оқылады, іздеу жүйелері үшін).
Бұрынғы gen_static.js-тің Python нұсқасы. Іске қосу: python3 split.py && python3 tools/learn.py
Мәтін құрастырылған сайттың өзінен алынады, сондықтан модульдердегі сабақтар да кіреді."""
import functools, http.server, os, re, sys, threading
from playwright.sync_api import sync_playwright
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
BASE = 'https://bekamngo23.github.io/chembilim/'
EV = r"""()=>{
  const strip=h=>h.replace(/<div class="viz"[^>]*><\/div>/g,'').replace(/<(button|svg|canvas)[\s\S]*?<\/\1>/g,'').replace(/<span class="acd-cnt">[^<]*<\/span>/g,'').replace(/\son\w+="[^"]*"/g,'');
  const ids=["gen","inorg","org","acbook","phys","bio","tech","eco"];const C=[];
  ids.forEach(id=>{const c=CRS[id];if(!c||!c.L)return;
   C.push({id,n:c.n,L:c.L.map((l,i)=>{const X=(typeof LX!=="undefined"&&LX[l.id])||{};
    const body=l.body.concat(X.add||[]).filter(x=>x.t!=="viz"&&x.t!=="ecofig");let h="";
    body.forEach(x=>{try{h+=lxBlock(x);}catch(e){}});
    const qs=(l.check||[]).concat(X.q||[]).map(q=>({q:rich(q[0]),a:rich(q[1]),e:rich(q[5]||"")}));
    return {id:l.id,n:i+1,t:fmt(l.t),tt:String(l.t).replace(/[\^_{}*]/g,""),lead:rich(l.lead||""),h:strip(h),qs};})});});
  const ION=[];(CAT_ORDER||[]).forEach(k=>{const x=CAT[k];if(x)ION.push({f:fmt(x.f),n:x.n,k:"Катион",rx:x.rx.map(r=>[fmt(r[0]),fmt(r[1]),r[4]?fmt(r[4]):""])});});
  (ANI_ORDER||[]).forEach(k=>{const x=ANI[k];if(x)ION.push({f:fmt(x.f),n:x.n,k:"Анион",rx:x.rx.map(r=>[fmt(r[0]),fmt(r[1]),r[4]?fmt(r[4]):""])});});
  const G=(typeof GLOSS!=="undefined"?GLOSS:[]).map(g=>[fmt(g[0]),rich(g[1])]);
  return {C,ION,G};
 }"""
CSS = """:root{color-scheme:light dark;--bg:#f6f8f9;--ink:#17252d;--ink2:#56656d;--line:#dce3e7;--card:#fff;--acc:#1b6a9c}
@media (prefers-color-scheme:dark){:root{--bg:#0f1a20;--ink:#e6eef2;--ink2:#a5b4bc;--line:#2a3a43;--card:#16242c;--acc:#6fb7e6}}
*{box-sizing:border-box}body{margin:0;background:var(--bg);color:var(--ink);font:17px/1.65 "Open Sans",system-ui,sans-serif}
main{max-width:760px;margin:0 auto;padding:24px 16px 64px}a{color:var(--acc)}h1{font-size:30px;line-height:1.25;margin:8px 0 10px}h2{font-size:22px;margin:28px 0 8px}h3{font-size:18px}
.crumb{font-size:14px;color:var(--ink2)}.lead{font-size:18px;color:var(--ink2)}.open{display:inline-block;margin:10px 0 18px;padding:10px 16px;border:1px solid var(--line);border-radius:12px;background:var(--card);text-decoration:none;font-weight:600}
.eq,.note,.lx-box,.rd-def,details,.acd-flow{border:1px solid var(--line);border-radius:12px;padding:10px 14px;margin:12px 0;background:var(--card)}.eq small{display:block}table{display:block;overflow-x:auto;border-collapse:collapse;width:100%;font-size:15px;margin:12px 0}td,th{border:1px solid var(--line);padding:6px 8px;text-align:left;vertical-align:top}
.q{border-top:1px solid var(--line);padding:10px 0}.q small{color:var(--ink2)}nav.pg{display:flex;justify-content:space-between;gap:12px;margin-top:32px;font-size:15px}ul.ls{padding-left:20px}footer{color:var(--ink2);font-size:13px;margin-top:40px}"""

class H(http.server.SimpleHTTPRequestHandler):
    def log_message(self, *a): pass

def grab():
    srv = http.server.ThreadingHTTPServer(('127.0.0.1', 0), functools.partial(H, directory=ROOT))
    threading.Thread(target=srv.serve_forever, daemon=True).start()
    with sync_playwright() as p:
        b = p.chromium.launch(); pg = b.new_context(service_workers='block').new_page()
        pg.add_init_script("try{localStorage.setItem('chb_role','student')}catch(e){}")
        pg.goto('http://127.0.0.1:%d/index.html' % srv.server_address[1])
        pg.wait_for_function('typeof CRS!=="undefined"&&typeof route==="function"', timeout=60000); n = -1
        while True:  # модульдер сабақ қосып біткенше
            pg.wait_for_timeout(2500); m = pg.evaluate('JSON.stringify(Object.keys(CRS).map(k=>(CRS[k].L||[]).map(l=>[l.id,JSON.stringify(l.body||0).length]))).length')
            if m == n: break
            n = m
        D = pg.evaluate(EV); b.close()
    srv.shutdown(); return D

def main():
    D = grab(); old = {}
    sm = os.path.join(ROOT, 'sitemap.xml')
    if os.path.exists(sm): old = dict(re.findall(r'<loc>(.*?)</loc><lastmod>(.*?)</lastmod>', open(sm).read()))
    txt = lambda h: re.sub(r'\s+', ' ', re.sub(r'<[^>]+>', '', h)).strip()
    new = {}
    def page(title, desc, canon, body, depth):
        up = '../' * depth
        new[canon] = ('<!doctype html><html lang="kk"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>%s — chembilim</title><meta name="description" content="%s"><link rel="canonical" href="%s"><link rel="icon" href="%sicon-192.png"><style>%s</style></head><body><main>%s<footer>© chembilim · Uazkhanov Beksultan · <a href="%slearn/index.html">Барлық сабақтар</a> · <a href="%s">Интерактив сайт</a></footer></main></body></html>'
            % (title, desc.replace('"', '&quot;')[:160], BASE + canon, up, CSS, body, up, up or './'))
    idx = '<p class="crumb">chembilim · мәтіндік нұсқа</p><h1>Химия сабақтары</h1><p class="lead">Қазақ тіліндегі интерактивті химия платформасының мәтіндік нұсқасы. Әр сабақтың толық интерактив түрі (3D, анимация, тест) негізгі сайтта ашылады.</p><a class="open" href="../">Интерактив сайтты ашу →</a><p><a href="reactions.html">Сапалық реакциялар анықтамалығы</a> · <a href="glossary.html">Химиялық терминдер сөздігі</a></p>'
    for c in D['C']:
        idx += '<h2>%s</h2><ol class="ls">' % c['n']; L = c['L']
        for i, l in enumerate(L):
            pv = L[i-1] if i else None; nx = L[i+1] if i+1 < len(L) else None
            idx += '<li><a href="%s/%s.html">%s</a></li>' % (c['id'], l['id'], l['t'])
            qs = ''
            if l['qs']: qs = '<h2>Біліміңді тексер</h2>' + ''.join('<div class="q"><b>%d. %s</b><br>Жауабы: %s%s</div>' % (k+1, q['q'], q['a'], '<br><small>%s</small>' % q['e'] if q['e'] else '') for k, q in enumerate(l['qs']))
            body = ('<p class="crumb"><a href="../index.html">Сабақтар</a> · %s · %d-%s</p><h1>%s</h1><p class="lead">%s</p><a class="open" href="../../#%s/%s">Интерактив нұсқасын ашу (3D, анимация, тест) →</a>%s%s<nav class="pg">%s%s</nav>'
                % (c['n'], l['n'], 'тарау' if c['id'] == 'acbook' else 'сабақ', l['t'], l['lead'], c['id'], l['id'], l['h'], qs,
                   '<a href="%s.html">← %s</a>' % (pv['id'], pv['t']) if pv else '<span></span>', '<a href="%s.html">%s →</a>' % (nx['id'], nx['t']) if nx else ''))
            page(l['tt'] + ' · ' + c['n'], txt(l['lead']) or l['tt'], 'learn/%s/%s.html' % (c['id'], l['id']), body, 2)
        idx += '</ol>'
    page('Химия сабақтары', 'Қазақ тіліндегі химия сабақтары: жалпы, бейорганикалық, органикалық, аналитикалық, физикалық химия, биохимия, химиялық технология, химиялық экология.', 'learn/index.html', idx, 1)
    rx = '<p class="crumb"><a href="index.html">Сабақтар</a> · Анықтамалық</p><h1>Сапалық реакциялар</h1><p class="lead">Катиондар мен аниондарды анықтайтын реакциялар: реактив, байқалатын белгі және иондық теңдеу.</p><a class="open" href="../#ref/qcat">Интерактив кестені ашу →</a>' + ''.join('<h2>%s — %s <small>(%s)</small></h2><table><tr><th>Реактив</th><th>Белгі</th><th>Теңдеу</th></tr>%s</table>' % (x['f'], x['n'], x['k'], ''.join('<tr><td>%s</td><td>%s</td><td>%s</td></tr>' % tuple(r) for r in x['rx'])) for x in D['ION'])
    page('Сапалық реакциялар', 'Катиондар мен аниондарға сапалық реакциялар: реактив, белгі, иондық теңдеу.', 'learn/reactions.html', rx, 1)
    gl = '<p class="crumb"><a href="index.html">Сабақтар</a> · Сөздік</p><h1>Химиялық терминдер сөздігі</h1><a class="open" href="../#glossary">Интерактив сөздікті ашу →</a><dl>' + ''.join('<dt><b>%s</b></dt><dd>%s</dd>' % tuple(g) for g in D['G']) + '</dl>'
    page('Химиялық терминдер сөздігі', 'Аналитикалық және жалпы химия терминдерінің қазақша анықтамалары.', 'learn/glossary.html', gl, 1)
    if len(new) < 80 or not D['ION'] or not D['G']: sys.exit('learn: күткеннен аз бет (%d), ештеңе жазылмады' % len(new))
    import datetime; day = datetime.date.today().isoformat(); ch = 0; rows = [('', day)]
    for dp, _, fs in os.walk(os.path.join(ROOT, 'learn')):
        for f in fs:
            q = os.path.relpath(os.path.join(dp, f), ROOT)
            if q.endswith('.html') and q not in new: os.remove(os.path.join(ROOT, q)); print('алынды:', q)
    for k, v in new.items():
        q = os.path.join(ROOT, k); os.makedirs(os.path.dirname(q), exist_ok=True)
        same = os.path.exists(q) and open(q, encoding='utf-8').read() == v
        if not same: open(q, 'w', encoding='utf-8').write(v); ch += 1
        rows.append((k, old.get(BASE + k, day) if same else day))
    open(sm, 'w').write('<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' + '\n'.join('<url><loc>%s</loc><lastmod>%s</lastmod></url>' % (BASE + u, d) for u, d in rows) + '\n</urlset>\n')
    open(os.path.join(ROOT, 'robots.txt'), 'w').write('User-agent: *\nAllow: /\nSitemap: ' + BASE + 'sitemap.xml\n')
    print('learn: %d бет, өзгергені %d' % (len(new), ch))
main()
