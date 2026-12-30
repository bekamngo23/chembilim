"""V299: app.js-тегі бірден шақырылатын жабық бөліктердің (`!function(){…}()`) ішіндегі сирек керек функцияларды m/nest.js-ке шығару.
Функция денесі мәтін болып сақталады, алғаш шақырылғанда өз орнында eval арқылы құрылады — сондықтан жабық айнымалыларды бұрынғыдай көреді.
app.js-те қысқа өкіл қалады: function ат(){return(CHB_F[n]||(CHB_F[n]=eval(CHB_E(n)))).apply(this,arguments)}.
Кілт — функция мәтінінің хэші: код өзгерсе, ол app.js-те қала береді (сайт бұзылмайды).
Тізімді жаңарту: CHB_NONEST=1 CHB_NOCOLD=1 python3 split.py && python3 tools/nestsplit.py && python3 split.py"""
import re, json, hashlib, os, sys, bisect
R = os.path.dirname(os.path.dirname(os.path.abspath(__file__))); STORE = R + '/tools/nest.txt'; MIN = 450
KW = {'return', 'typeof', 'case', 'do', 'else', 'in', 'new', 'delete', 'void', 'throw', 'instanceof', 'of', 'yield', 'await'}
ID = re.compile(r'[A-Za-z0-9_$\u0080-\uffff]+'); NUM = re.compile(r'[A-Za-z0-9_$.\u0080-\uffff]+')
def functions(s):
    """[(ат, function сөзінің орны, соңы)] — дәл бір рет орындалатын сыртқы бөліктің тікелей ішіндегі функциялар"""
    n = len(s); i = 0; prev = ''; st = []; ts = []; fn = None; last = ''; tops = []; inner = []
    # st элементі: (түрі, басы, function орны, аты, алдындағы таңба, цикл ма)
    while i < n:
        c = s[i]
        if c in ' \t\r\n': i += 1; continue
        if s.startswith('//', i): j = s.find('\n', i); i = n if j < 0 else j; continue
        if s.startswith('/*', i): i = s.index('*/', i + 2) + 2; continue
        if c in '"\'':
            j = i + 1
            while s[j] != c: j += 2 if s[j] == '\\' else 1
            i = j + 1; prev = 'str'; continue
        if c == '`' or (c == '}' and ts and ts[-1] == len(st)):
            if c == '}': ts.pop()
            j = i + 1
            while True:
                if s[j] == '\\': j += 2; continue
                if s[j] == '`': j += 1; break
                if s.startswith('${', j): ts.append(len(st)); j += 2; break
                j += 1
            i = j; prev = 'str'; continue
        if c == '/':
            if prev in ('id', 'num', 'str', ')', ']', '}', 'regex'): i += 1; prev = '/'; continue
            j = i + 1; cl = False
            while s[j] != '/' or cl:
                if s[j] == '\\': j += 2; continue
                if s[j] == '[': cl = True
                elif s[j] == ']': cl = False
                j += 1
            j += 1
            while j < n and s[j].isalpha(): j += 1
            i = j; prev = 'regex'; continue
        m = (NUM if c.isdigit() else ID).match(s, i)
        if m:
            w = m.group(); i = m.end()
            if w == 'function' and prev != '.':
                q = re.compile(r'\s*(\*?)\s*([A-Za-z_$][\w$]*)?\s*\(').match(s, i); fn = (m.start(), q.group(2) or '', prev, bool(q.group(1)))
            last = w; prev = 'num' if c.isdigit() else w if w in KW else 'id'; continue
        if s.startswith('=>', i): fn = (i, '=>', prev, False); prev = '=>'; i += 2; continue
        if c in '([{':
            t = c; f = None; loop = False
            if c == '(' : loop = last in ('for', 'while') and prev == 'id'
            if c == '{':
                if fn and prev in (')', '=>'): t = 'F'; f = fn; fn = None
                elif prev == ')': loop = closed_loop
                elif last == 'do' and prev == 'do': loop = True
            st.append((t, i, f, loop)); prev = c; i += 1; continue
        if c in ')]}':
            t = st.pop(); i += 1; prev = c
            if c == ')': closed_loop = t[3]
            if t[0] == 'F':
                d = [x for x in st if x[0] == 'F']
                if len(d) == 0 and t[2][1] == '' and s[i:i + 1] == '(' and len(st) <= 1: tops.append((t[2][0], i))
                elif len(d) == 1 and t[2][1] != '=>' and not t[2][3] and not any(x[3] for x in st[st.index(d[0]):]) and i - t[2][0] >= MIN and s[i:i + 1] != '(' and s[i:i + 6] not in ('.call(', '.apply'): inner.append((t[2][1], t[2][0], i, d[0][2][0]))
            continue
        prev = c; i += 1
    T = set(a for a, b in tops); out = []
    for name, a, b, top in inner:
        if top not in T: continue
        t = s[a:b]
        if name and re.search(r'\bnew ' + re.escape(name) + r'\b|\b' + re.escape(name) + r'\.(prototype|length|toString)\b', s[top:top + 400000]): continue
        if 'arguments.callee' in t or 'new.target' in t: continue
        before = s[max(0, a - 40):a]
        if not name and re.search(r'\bnew\s*\(?$', before): continue
        out.append((name, a, b))
    return out
def h(t): return hashlib.sha1(t.encode()).hexdigest()[:12]
def split(js, keep=None):
    if keep is None:
        if not os.path.exists(STORE): return js, ''
        keep = set(open(STORE).read().split())
    reps = []; body = []; got = {}
    for name, a, b in functions(js):
        t = js[a:b]
        if h(t) not in keep: continue
        n = len(body); par = t.index('('); body.append('(function' + t[par:] + ')')
        reps.append((a, b, 'function' + (' ' + name if name else '') + '(){return(CHB_F[%d]||(CHB_F[%d]=eval(CHB_E(%d)))).apply(this,arguments)}' % (n, n, n)))
    for a, b, r in sorted(reps, reverse=True): js = js[:a] + r + js[b:]
    return js, 'CHB_ESET([\n' + ',\n'.join(json.dumps(x, ensure_ascii=False).replace('\u2028', '\\u2028').replace('\u2029', '\\u2029') for x in body) + '\n]);\n' if body else ''
if __name__ == '__main__':
    import threading, http.server, functools
    from playwright.sync_api import sync_playwright
    class H(http.server.SimpleHTTPRequestHandler):
        def log_message(s, *a): pass
    http.server.ThreadingHTTPServer.handle_error = lambda *a: None
    srv = http.server.ThreadingHTTPServer(('127.0.0.1', 0), functools.partial(H, directory=R)); threading.Thread(target=srv.serve_forever, daemon=True).start(); U = 'http://127.0.0.1:%d/' % srv.server_port
    HOT = ['', 'gen/l1', 'org/o1', 'phys/f10', 'chem', 'bio/b_prot', 'acbook/a4', 'elements', 'practice', 'labs', 'phys/f12', 'inorg/i3', 'eco/ec2', 'sim/nernst', 'explore']
    js = open(R + '/app.js').read(); assert 'CHB_ESET' not in js and 'CHB_CSET' not in js, 'алдымен CHB_NONEST=1 CHB_NOCOLD=1 python3 split.py'
    fs = functions(js); print('үміткер', len(fs), sum(b - a for _, a, b in fs) // 1024, 'мың таңба'); US = '"use strict";'; t = js
    for n, (name, a, b) in reversed(list(enumerate(fs))): k = t.index('{', t.index(')', a)); t = t[:k + 1] + 'window.__N[%d]=1;' % n + t[k + 1:]
    t = US + 'window.__N={};' + t; hot = set()
    from concurrent.futures import ThreadPoolExecutor
    def one(q0):
        w, RT = q0; got = set()
        with sync_playwright() as p:
            b = p.chromium.launch()
            for r in RT:
                c = b.new_context(viewport={'width': w, 'height': 844}, is_mobile=w < 700, has_touch=w < 700, service_workers='block'); pg = c.new_page(); pg.on('pageerror', lambda e: print('!', str(e)[:200]))
                pg.route('**/app.js*', lambda q: q.fulfill(body=t, content_type='text/javascript; charset=utf-8')); pg.goto(U + ('#' + r if r else ''), wait_until='load'); pg.wait_for_timeout(2500); got |= set(int(x) for x in pg.evaluate('Object.keys(__N)')); c.close()
            b.close()
        return got
    with ThreadPoolExecutor(4) as ex:
        for g in ex.map(one, [(390, HOT[::2]), (390, HOT[1::2]), (1280, HOT[::2]), (1280, HOT[1::2])]): hot |= g
    cold = [h(js[a:b]) for n, (_, a, b) in enumerate(fs) if n not in hot]; open(STORE, 'w').write('\n'.join(cold) + '\n')
    print('жиі', len(hot), '| сирек', len(cold), sum(b - a for n, (_, a, b) in enumerate(fs) if n not in hot) // 1024, 'мың таңба')
