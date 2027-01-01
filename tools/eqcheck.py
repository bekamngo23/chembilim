#!/usr/bin/env python3
"""fill1/fill2 модульдеріндегі теңдеулердің атомы мен зарядын тексереді. Қысқартуы бар (АТФ, n…) теңдеулер «қолмен» деп шығады."""
import re, sys, pathlib
sub = str.maketrans('₀₁₂₃₄₅₆₇₈₉', '0123456789'); sp = str.maketrans('⁰¹²³⁴⁵⁶⁷⁸⁹⁺⁻', '0123456789+-')
def form(f, m, C):
    f = re.sub(r'[↑↓–=\s]', '', f.strip()); ch = 0
    q = re.search(r'[⁰¹²³⁴⁵⁶⁷⁸⁹]*[⁺⁻]$', f)
    if q: s = q[0].translate(sp); ch = int(s[:-1] or 1) * (1 if s[-1] == '+' else -1); f = f[:q.start()]
    c = re.match(r'(\d+|½)?(.*)', f); k = .5 if c[1] == '½' else float(c[1] or 1); C['q'] = C.get('q', 0) + m * k * ch
    if c[2] == 'e': return
    def par(s, mm):
        i = 0
        while i < len(s):
            if s[i] in '([':
                d, j = 1, i + 1
                while d: d += (s[j] in '([') - (s[j] in ')]'); j += 1
                n = re.match(r'\d*', s[j:])[0]; par(s[i + 1:j - 1], mm * int(n or 1)); i = j + len(n)
            else:
                x = re.match(r'([A-Z][a-z]?)(\d*)', s[i:])
                if not x: raise ValueError(s)
                C[x[1]] = C.get(x[1], 0) + mm * int(x[2] or 1); i += x.end()
    for part in c[2].translate(sub).split('·'):
        h = re.match(r'(\d*)(.*)', part); par(h[2], m * k * int(h[1] or 1))
n = bad = 0
for fn in sys.argv[1:] or ['vendor/fill2.js']:
    for s in re.findall(r'\["([^"]*(?:→|⇌)[^"]*)",', pathlib.Path(fn).read_text()):
        L, R = re.split('→|⇌', s, maxsplit=1); C = {}
        try:
            [form(x, 1, C) for x in L.split(' + ')]; [form(x, -1, C) for x in R.split(' + ')]
        except Exception: print('қолмен:', s); continue
        n += 1; d = {a: v for a, v in C.items() if abs(v) > 1e-9}
        if d: bad += 1; print('ҚАТЕ', s, d)
print('тексерілді', n, 'қате', bad); sys.exit(bool(bad))
