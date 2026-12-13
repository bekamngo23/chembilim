"""V245: жоғарғы деңгейлі `function ат(…){…}` және `ОБЪЕКТ.ат=function(…){…}` функцияларының денесін
бөлек m/cold.js файлына шығару. app.js-те қысқа өкіл қалады: CHB_C(n).apply(this,arguments).
Функция денесі жаһандық ауқымда тұрғандықтан, бөлек скриптте де сол айнымалыларды көреді."""
import re, jsplit
FN = re.compile(r'function ([A-Za-z_$][\w$]*)\(')
AS = re.compile(r'((?:[A-Za-z_$][\w$]*)(?:\.[A-Za-z_$][\w$]*|\["[^"]+"\])*)=function\(')
MIN = 400
def functions(js):
    """[{key, fn: 'function' сөзінің орны, end: жабылатын жақшадан кейін}]"""
    out = []; seen = {}
    for a, b in jsplit.statements(js):
        head = js[a:a + 40]
        if head.startswith(('!', '(', 'var ', 'let ', 'const ', 'if', 'try', 'for', '"')): continue
        parts = [(a, b)] if FN.match(js, a) else jsplit.commasplit(js, a, b)
        for x, y in parts:
            while x < y and js[x].isspace(): x += 1
            while y > x and js[y - 1] in '; \n\r\t': y -= 1
            m = FN.match(js, x); n = None if m else AS.match(js, x)
            if not m and not n: continue
            if js[y - 1] != '}': continue
            name = (m or n).group(1); fn = x if m else js.index('function(', n.start(1) + len(name))
            k = seen.get(name, 0); seen[name] = k + 1
            out.append({'key': '%s#%d' % (name, k), 'name': name, 'decl': bool(m), 'fn': fn, 'end': y})
    return out
def split(js, cold, idx=None):
    cold = set(cold); reps = []; body = []
    for f in functions(js):
        if f['key'] not in cold or f['end'] - f['fn'] < MIN: continue
        t = js[f['fn']:f['end']]; short = re.split(r'\.', f['name'])[-1]
        if re.search(r'\bnew ' + re.escape(short) + r'\b|\b' + re.escape(short) + r'\.(prototype|length|toString)\b', js): continue
        if 'arguments.callee' in t: continue
        # тек шын функция өрнегі: денесі соңғы } жақшасында дәл бітуі керек
        i = len(body); par = t.index('(')
        if idx is not None: idx.append(f['key'])
        body.append('function' + t[par:])
        stub = '(){return CHB_C(%d).apply(this,arguments)}' % i
        reps.append((f['fn'], f['end'], ('function ' + f['name'] if f['decl'] else 'function') + stub))
    for a, b, r in sorted(reps, reverse=True): js = js[:a] + r + js[b:]
    return js, '"use strict";CHB_CSET([\n' + ',\n'.join(body) + '\n]);\n'
