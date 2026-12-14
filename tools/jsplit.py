"""V232: split.py үшін шағын JS лексері (Node жоқ ортада). Minimal JS lexer: splits a script into top-level statements (by ; at depth 0
and closing } of top-level function declarations). Handles strings, templates,
comments and regex literals (heuristic based on previous significant token)."""
import re, sys, json

KW_BEFORE_REGEX = {'return', 'typeof', 'case', 'do', 'else', 'in', 'new', 'delete', 'void', 'throw', 'instanceof', 'of', 'yield', 'await'}
IDCH = re.compile(r'[A-Za-z0-9_$\u0080-￿]')

def statements(s):
    n = len(s); i = 0; depth = 0; stmts = []; st = 0
    prev = ''  # previous significant token: 'id', 'num', ')' ']' '}' or punct char or keyword
    tstack = []  # template literal brace tracking: depth at which ${ opened
    first_word = None
    def skip_ws(j):
        while j < n:
            if s[j] in ' \t\r\n': j += 1
            elif s.startswith('/*', j): j = s.index('*/', j) + 2   # V261: функциядан кейінгі түсініктеме келесі функцияны жабыстырмасын
            elif s.startswith('//', j): j = s.find('\n', j) if s.find('\n', j) >= 0 else n
            else: break
        return j
    while i < n:
        c = s[i]
        if c in ' \t\r\n': i += 1; continue
        if c == '/' and i + 1 < n and s[i+1] == '/':
            j = s.find('\n', i); i = n if j < 0 else j; continue
        if c == '/' and i + 1 < n and s[i+1] == '*':
            j = s.find('*/', i + 2); i = n if j < 0 else j + 2; continue
        if st is not None and first_word is None and depth == 0:
            m = re.match(r'[A-Za-z_$][\w$]*', s[i:i+20]); first_word = m.group(0) if m else '?'
        if c in '"\'':
            j = i + 1
            while s[j] != c:
                if s[j] == '\\': j += 1
                j += 1
            i = j + 1; prev = 'str'; continue
        if c == '`' or (c == '}' and tstack and tstack[-1] == depth):
            if c == '}': tstack.pop()
            j = i + 1
            while True:
                if s[j] == '\\': j += 2; continue
                if s[j] == '`': j += 1; break
                if s[j] == '$' and s[j+1] == '{':
                    tstack.append(depth); j += 2; break
                j += 1
            i = j; prev = 'str'; continue
        if c == '/':
            if prev in ('id', 'num', 'str', ')', ']', '}', 'regex'):
                i += 1; prev = '/'; continue
            # regex literal
            j = i + 1; cls = False
            while True:
                ch = s[j]
                if ch == '\\': j += 2; continue
                if ch == '[': cls = True
                elif ch == ']': cls = False
                elif ch == '/' and not cls: break
                elif ch == '\n': raise ValueError('regex newline at %d' % i)
                j += 1
            j += 1
            while j < n and IDCH.match(s[j]): j += 1
            i = j; prev = 'regex'; continue
        if IDCH.match(c):
            m = re.match(r'[A-Za-z0-9_$\u0080-￿.]+', s[i:i+200]) if c.isdigit() else re.match(r'[A-Za-z0-9_$\u0080-￿]+', s[i:i+200])
            w = m.group(0); i += len(w)
            prev = 'num' if c.isdigit() else (w if w in KW_BEFORE_REGEX else 'id')
            continue
        if c in '([{':
            depth += 1; prev = c; i += 1; continue
        if c in ')]}':
            depth -= 1; i += 1
            prev = c
            if c == '}' and depth == 0:
                # a } at depth 0 directly followed by an identifier or ! starts a new statement
                k = skip_ws(i)
                if k < n and (IDCH.match(s[k]) or s[k] == '!'):
                    w = re.match(r'[A-Za-z_$][\w$]*', s[k:k+20])
                    if not (w and w.group(0) in ('else', 'catch', 'finally', 'while')):
                        stmts.append((st, i)); st = k; first_word = None; prev = ';'
            continue
        if c == ';' and depth == 0:
            i += 1; stmts.append((st, i)); st = skip_ws(i); first_word = None; prev = ';'; continue
        prev = c; i += 1
    if st < n and s[st:].strip(): stmts.append((st, n))
    assert depth == 0, depth
    return stmts

def commasplit(src, a, b):
    """Split src[a:b] (one expression statement) on depth-0 commas."""
    sub = src[a:b]; out = []; n = len(sub); i = 0; depth = 0; prev = ''; tstack = []; st0 = 0
    while i < n:
        c = sub[i]
        if c in ' \t\r\n': i += 1; continue
        if c == '/' and sub[i+1:i+2] == '/': j = sub.find('\n', i); i = n if j < 0 else j; continue
        if c == '/' and sub[i+1:i+2] == '*': j = sub.find('*/', i + 2); i = j + 2; continue
        if c in '"\'':
            j = i + 1
            while sub[j] != c:
                if sub[j] == '\\': j += 1
                j += 1
            i = j + 1; prev = 'str'; continue
        if c == '`' or (c == '}' and tstack and tstack[-1] == depth):
            if c == '}': tstack.pop()
            j = i + 1
            while True:
                if sub[j] == '\\': j += 2; continue
                if sub[j] == '`': j += 1; break
                if sub[j] == '$' and sub[j+1] == '{': tstack.append(depth); j += 2; break
                j += 1
            i = j; prev = 'str'; continue
        if c == '/':
            if prev in ('id', 'num', 'str', ')', ']', '}', 'regex'): i += 1; prev = '/'; continue
            j = i + 1; cls = False
            while True:
                ch = sub[j]
                if ch == '\\': j += 2; continue
                if ch == '[': cls = True
                elif ch == ']': cls = False
                elif ch == '/' and not cls: break
                j += 1
            j += 1
            while j < n and IDCH.match(sub[j]): j += 1
            i = j; prev = 'regex'; continue
        if IDCH.match(c):
            m = re.match(r'[A-Za-z0-9_$\u0080-￿.]+', sub[i:i+200]) if c.isdigit() else re.match(r'[A-Za-z0-9_$\u0080-￿]+', sub[i:i+200])
            w = m.group(0); i += len(w); prev = 'num' if c.isdigit() else (w if w in KW_BEFORE_REGEX else 'id'); continue
        if c in '([{': depth += 1; prev = c; i += 1; continue
        if c in ')]}': depth -= 1; prev = c; i += 1; continue
        if c == ',' and depth == 0: out.append((a + st0, a + i)); st0 = i + 1
        prev = c; i += 1
    out.append((a + st0, b)); return out

def pieces(src):
    res = []
    for k, (a, b) in enumerate(statements(src)):
        if b - a > 50000 and src[a] in '!(' or (b - a > 50000 and re.match(r'[A-Za-z_$][\w$.]*=', src[a:a+60]) and ',function(){' in src[a:a+300000]):
            for p in commasplit(src, a, b): res.append((k,) + p)
        else:
            res.append((k, a, b))
    return res
