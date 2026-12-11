"""V237: әдепкі «Кристалл» стилі үшін жеңіл app.css жасау (толық CSS — app-all.css).
Бір уақытта бір ғана стиль (data-sty) және бір ғана тері (data-sk) белсенді, ал браузер қалған стильдердің
ережелерін де әр элементке тексереді — басты беттің стиль есебін ауырлатады.
Әр нұсқа = app.css, одан осы күйде ЕШҚАШАН сәйкес келмейтін селекторлар ғана алынып тасталған
(жоғарғы деңгейдегі [data-sty="X"], [data-sty], :not([data-sty]), [data-sk…]). Ереже реті өзгермейді —
белсенді стиль үшін каскад бұрынғымен бірдей. Жақша ішіндегі (:is(...), :not(...)) шарттарға тиіспейміз."""
import re

def _skip_str(c, j):
    q = c[j]; j += 1
    while c[j] != q: j += 2 if c[j] == '\\' else 1
    return j + 1

def parse(c, i=0):
    """[(kind, prelude, children, start, end)] — kind: rule | block | at | at;"""
    items = []; n = len(c); ws = re.compile(r'\s+|/\*.*?\*/', re.S)
    while i < n:
        m = ws.match(c, i)
        if m and m.end() > i: i = m.end(); continue
        if c[i] == '}': return items, i + 1
        st = j = i
        while j < n and c[j] not in '{;}':
            if c[j] in '"\'': j = _skip_str(c, j); continue
            if c.startswith('/*', j): j = c.index('*/', j) + 2; continue
            j += 1
        pre = c[i:j]
        if j < n and c[j] == ';': items.append(('at;', pre, None, st, j + 1)); i = j + 1; continue
        if j >= n or c[j] == '}': i = j; continue
        if re.match(r'\s*@(media|supports|layer|container|document)\b', pre):
            ch, k = parse(c, j + 1); items.append(('block', pre, ch, st, k)); i = k; continue
        k = j + 1; d = 1
        while d:
            if c[k] in '"\'': k = _skip_str(c, k); continue
            if c.startswith('/*', k): k = c.index('*/', k) + 2; continue
            if c[k] == '{': d += 1
            elif c[k] == '}': d -= 1
            k += 1
        items.append(('at' if pre.lstrip().startswith('@') else 'rule', pre, None, st, k)); i = k
    return items, i

def split_sel(s):
    out, d, cur, i = [], 0, '', 0
    while i < len(s):
        ch = s[i]
        if ch in '"\'':
            j = _skip_str(s, i); cur += s[i:j]; i = j; continue
        if ch in '([': d += 1
        elif ch in ')]': d -= 1
        if ch == ',' and d == 0: out.append(cur); cur = ''
        else: cur += ch
        i += 1
    out.append(cur); return out

def _top(sel):
    """Жақша ішін алып тастаған селектор, бірақ жоғарғы деңгейдегі :not(...) аргументтерін бөлек қайтарады."""
    top, nots, d, i, buf = '', [], 0, 0, ''
    while i < len(sel):
        if d == 0 and sel.startswith(':not(', i):
            j = i + 5; dd = 1
            while dd:
                if sel[j] == '(': dd += 1
                elif sel[j] == ')': dd -= 1
                j += 1
            nots.append(sel[i + 5:j - 1].strip()); i = j; continue
        ch = sel[i]
        if ch == '(': d += 1
        elif ch == ')': d -= 1
        elif d == 0: top += ch
        i += 1
    return top, nots

def never(sel, sty, sk):
    """Осы күйде (sty/sk = мән немесе None) селектор ешқашан сәйкес келмей ме?"""
    top, nots = _top(sel)
    for attr, val in (('data-sty', sty), ('data-sk', sk)):
        for m in re.finditer(r'\[\s*' + attr + r'\s*(?:=\s*"([^"]*)"\s*)?\]', top):
            want = m.group(1)
            if val is None: return True
            if want is not None and want != val: return True
        for a in nots:
            m = re.fullmatch(r'\[\s*' + attr + r'\s*(?:=\s*"([^"]*)"\s*)?\]', a)
            if m and val is not None and (m.group(1) is None or m.group(1) == val): return True
    return False

def variant(css, sty, sk):
    items, _ = parse(css); edits = []
    def walk(its):
        for kind, pre, ch, st, en in its:
            if kind == 'block':
                walk(ch); continue
            if kind != 'rule': continue
            sels = split_sel(pre)
            live = [s for s in sels if not never(s, sty, sk)]
            if not live: edits.append((st, en, ''))
            elif len(live) < len(sels): edits.append((st, st + len(pre), ','.join(x.strip() for x in live)))
    walk(items)
    out = css
    for a, b, r in sorted(edits, reverse=True): out = out[:a] + r + out[b:]
    return out
