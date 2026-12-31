"""V180: src/index.full.html (бір файл) → index.html + app.css + app.js.
Үлкен стиль мен негізгі скрипт бөлек файлға шығады: браузер оларды кэштейді,
қайта кіргенде тек шағын index.html жүктеледі, ал JS коды V8 кэшінен жылдам іске қосылады.
Өзгерісті әрқашан src/index.full.html-ге енгізіп, осы скриптті іске қосыңыз."""
import re,os
D=os.path.dirname(os.path.abspath(__file__))
s=open(D+'/src/index.full.html').read()
sw=open(D+'/sw.js').read();V=re.search(r'const V="([^"]+)"',sw).group(1);
# V245: әр файлдың ?v= белгісі — өз мазмұнының хэші. Жаңа нұсқада тек өзгерген файлдар қайта жүктеледі (sw.js ескі кэштен көшіреді).
import hashlib
def Q(t): return '?v='+hashlib.sha1(t.encode()).hexdigest()[:10]
css=None
for m in re.finditer(r'<style[^>]*>(.*?)</style>',s,re.S):
    if len(m.group(1))>20000:css=m;break
assert css
# V237: app.css — тек әдепкі «Кристалл» стиліне (басқа стильдердің ережелерінсіз, стиль есебі жеңілдейді),
# app-all.css — толық CSS (басқа стиль таңдағандарға). Қайсысын жүктеуді vendor/csspick.js шешеді.
import sys; sys.path.insert(0,D+'/tools'); import cssvar
open(D+'/app-all.css','w').write(css.group(1))
lite=cssvar.variant(css.group(1),'ref',None)
open(D+'/app.css','w').write(lite)
s=s[:css.start()]+s[css.end():]
# V188: стиль <head> ішінде болуы керек — әйтпесе бет алдымен стильсіз салынып, кейін «секіреді» (CLS)
pick=open(D+'/vendor/csspick.js').read().replace('__QA__',Q(css.group(1))).replace('__Q__',Q(lite))
qc=Q(lite)
# V261: сабақ сілтемесімен алғаш кіргенде learn/ мәтіні <head>-тен-ақ сұралады (vendor/snap.html көрсетеді)
import json
LRN={d:' '.join(sorted(f[:-5] for f in os.listdir(D+'/learn/'+d) if f.endswith('.html'))) for d in sorted(os.listdir(D+'/learn')) if os.path.isdir(D+'/learn/'+d)}
lp='<script>(function(){var L='+json.dumps(LRN,separators=(',',':'))+',c={};window.CHB_LPF=function(k){var a=k.split("/");if(a.length!==2||!L[a[0]]||(" "+L[a[0]]+" ").indexOf(" "+a[1]+" ")<0||!window.fetch)return null;return c[k]||(c[k]=fetch("learn/"+k+".html",{priority:"high"}).then(function(r){return r.ok?r.text():""}).catch(function(){return""}))};if(!(navigator.serviceWorker&&navigator.serviceWorker.controller))CHB_LPF(location.hash.slice(1));else window.CHB_LPF=null})()</script>'
late_js='<script>'+re.sub(r'\s*\n\s*','',open(D+'/vendor/late.js',encoding='utf-8').read().split('*/',1)[1])+'</script>'
h=s.index('</head>');s=s[:h]+lp+late_js+'<script>'+pick+'</script><noscript><link rel="stylesheet" href="app.css'+qc+'"></noscript>'+s[h:]
a=s.index('<script>"use strict";var EPH=window.EPH');b=s.index('</script>',a)+len('</script>')
js=s[a+len('<script>'):b-len('</script>')]
s=s[:a]+'<!--APPJS-->'+s[b:]
# V231: «Процесс» 3D сахналары (vendor/x3-*.js, sync.py оларды app.js соңына кірістіреді) m/x3.js файлына шығады
# және тек 3D бет ашылғанда жүктеледі (vendor/x3lazy.js). Сахналардың X3LIST атаулары app.js-те қалады.
X3M='/* chembilim · 3D түсіндірме: «Мұнай фракциялары»'
i3=js.index(X3M); assert js.count(X3M)==1 and js[i3-1]=='\n', 'x3 блогы табылмады'
x3=js[i3:]; js=js[:i3]
KEYS=['dist','domna','al','cu','uran','haber','sulf','phos','ferro','zinc','kariz']
for k in KEYS: assert x3.count('X.%s.v2 = 1;'%k)==1 and ('X.%s.v2 = 1;'%k) not in js, k
assert x3.rstrip().endswith('})();'), 'x3 блогының соңында басқа код бар'
# V232: 3D қозғалтқышы (window.X3D=…) және тек X3D-ге арналған бөліктер де m/x3.js-ке көшеді.
# tools/jsplit.py app.js-ті жоғарғы деңгейдегі бөліктерге бөледі; әр бөлік қолтаңбасымен (assert) табылады.
import sys; sys.path.insert(0,D+'/tools'); import jsplit
P=jsplit.pieces(js)
assert all(P[k][2]<=P[k+1][1] for k in range(len(P)-1)), 'jsplit: бөліктер қабаттасады'
X3RX=re.compile(r'!?function\(\)\{(var A=window\.X3D|if\(void 0!==PAGES&&window\.X3D)')
mv=[(a,b) for _,a,b in P if X3RX.match(js[a:b]) or 'window.X3D=t,window.X3LIST=r' in js[a:b]]
assert len(mv)==8, ('X3 бөліктерінің саны өзгерді', len(mv))
assert 'window.X3D=t,window.X3LIST=r' in js[mv[0][0]:mv[0][1]], 'бірінші X3 бөлігі қозғалтқыш емес'
assert any('window.SIM_PHOTO=' in js[a:b] for a,b in mv)
for a,b in mv: assert 'PAGES.explore' not in js[a:b] or js[a:b].count('PAGES.explore=')<=1
# 954-бөліктің X3 сегменті (journey/quiz, X3MOLS/X3ELC): app.js-те қалады (бастапқыда X3D бос — әсері жоқ),
# ал көшірмесі m/x3.js-те қозғалтқыштан кейін, бастапқы ретімен іске қосылады
SD='var t=window.X3D||{},a=window.X3MOLS,e=window.X3ELC;'
SE='Object.keys(s).forEach(function(A){t[A]&&t[A].journey&&!t[A].journey.quiz&&(t[A].journey.quiz=s[A])});'
assert js.count(SD)==1 and js.count(SE)==1
sa=js.index(SD); seg=js[sa+len(SD):js.index(SE,sa)+len(SE)]
items=[('p',n,a,b) for n,(a,b) in enumerate(mv)]+[('s',None,sa,sa)]
items.sort(key=lambda x:x[2])
def stmt(t):
    t=t.strip().rstrip(';').strip()
    return ('!'+t if t.startswith('function') else t)+';'
chunk='"use strict";\nCHB_X3.begin();\n'
for kind,n,a,b in items:
    if kind=='p': chunk+='CHB_X3.pre(%d);\n%s\nCHB_X3.post(%d);\n'%(n,stmt(js[a:b]),n)
    else: chunk+='!function(){var t=window.X3D||{},a=window.X3MOLS,e=window.X3ELC;'+seg+'}();\n'
chunk+='CHB_X3.end();\n'+x3+'\nCHB_X3.done();\n'
x3=chunk
for n,(a,b) in reversed(list(enumerate(mv))):
    t=js[a:b]; tail=';' if t.rstrip().endswith(';') else ''
    js=js[:a]+'CHB_X3SLOT(%d)'%n+tail+js[b:]
lazy=open(D+'/vendor/x3lazy.js').read().replace('__SRC__','m/x3.js'+Q(x3))
pre=lazy[lazy.index('/*--PRELUDE--*/'):lazy.index('/*--TAIL--*/')]; tail=lazy[lazy.index('/*--TAIL--*/'):]
US='"use strict";'; assert js.startswith(US)
js=US+'\n'+pre+js[len(US):].rstrip()+'\n'+tail
# V245: сирек керек жоғарғы деңгейлі функциялардың денесі m/cold.js-ке шығады (тізім: tools/cold.txt, жаңарту: tools/coldscan.py).
# m/cold.js "defer" болып жүктеледі; одан бұрын керек болса — vendor/cold.js оны синхронды жүктейді.
# V299: жабық бөліктердің ішіндегі сирек керек функциялар m/nest.js-ке шығады (tools/nestsplit.py; тізімі tools/nest.txt).
import nestsplit
nest=''
if not os.environ.get('CHB_NONEST'):
    js,nest=nestsplit.split(js)
    if nest: js=US+'\n'+open(D+'/vendor/nest.js').read().replace('__SRC__','m/nest.js'+Q(nest))+js[len(US):]
import coldsplit
cold=''
if not os.environ.get('CHB_NOCOLD'):
    js,cold=coldsplit.split(js,open(D+'/tools/cold.txt').read().split())
    js=US+'\n'+open(D+'/vendor/cold.js').read().replace('__SRC__','m/cold.js'+Q(cold))+js[len(US):]
open(D+'/app.js','w').write(js); q=Q(js)
s=s.replace('<!--APPJS-->','<script src="app.js'+q+'"></script><!--MODS-->')
# V228: app.js-тен кейінгі ірі кірістірілген модульдер (vendor/*.js) бөлек m/*.js файлдарына шығады:
# index.html әр кіргенде желіден алынады (SW network-first), ал модульдер кэштен оқылады. Орындалу реті сол күйі.
os.makedirs(D+'/m',exist_ok=True)
for f in os.listdir(D+'/m'):
    if f.endswith('.js'): os.remove(D+'/m/'+f)
open(D+'/m/x3.js','w').write(x3)
mods=[];start=s.index('<script src="app.js'+q+'"');i=start;n=0
while True:
    m=re.compile(r'<script>(.*?)</script>',re.S).search(s,i)
    if not m: break
    body=m.group(1)
    if len(body.encode())<4000: i=m.end(); continue
    tg=re.search(r'/\* ([A-Z0-9]+)-BEGIN',body); n+=1
    name='m/%02d-%s.js'%(n,(tg.group(1).lower() if tg else 'core%d'%n))
    body=body.replace('<\\/script','</script'); open(D+'/'+name,'w').write(body); qm=Q(body)
    rep='<script>CHB_M(%d)</script>'%len(mods)
    s=s[:m.start()]+rep+s[m.end():]; i=m.start()+len(rep); mods.append('"./'+name+qm+'"')
if cold:
    open(D+'/m/cold.js','w').write(cold); i=s.index('<script src="app.js'+q+'"')
    if nest: open(D+'/m/nest.js','w').write(nest); mods.append('"./m/nest.js'+Q(nest)+'"')
    mods.append('"./m/cold.js'+Q(cold)+'"')
# V245: m/*.js тегтерін app.js іске қосылған соң ғана жазамыз (document.write): әйтпесе браузер бәрін қатар жүктеп,
# app.js кешігеді. Реті мен DOMContentLoaded тәртібі сол күйі; файлдардың бәрі preload арқылы қатар келеді.
L=[x.strip('"')[2:] for x in mods]; js_=lambda x: '"'+x+'"'
# V272: басты бет (#home) ашылғанда қажет емес модульдер «load»-тан кейін, сол ретімен жүктеледі.
# Басқа бетке тікелей кіргенде бәрі бұрынғыдай бірден жүктеледі. Жүктеліп жатқанда бет ауыстырылса,
# <head>-тегі тыңдаушы маршрутты модульдер келгенше тоқтатып тұрады (CHB_LATE).
KEEP='core1 core2 core3 core4 prac ui250 hin hubs refu shpu rfrx nd'.split()
tags=[re.sub(r'^m/\d+-|\.js.*$','',x) for x in L]
assert all(k in tags for k in KEEP), 'KEEP: модуль табылмады'
late=[i for i,t in enumerate(tags) if t not in KEEP and not L[i].startswith(('m/cold.js','m/nest.js'))]
s=s.replace('<!--MODS-->','<script>(function(){var M=['+','.join(map(js_,L))+'],d=document,T=window.CHB_LATE,Z='+json.dumps(late,separators=(',',':'))+';window.CHB_M=function(n){if(T.on&&Z.indexOf(n)>=0)T.q.push(M[n]);else d.write(\'<script src="\'+M[n]+\'"><\\/script>\')};'
  +('var C=['+('M.pop(),' if nest else '')+'M.pop()];addEventListener("load",function(){setTimeout(function(){C.forEach(function(u){var x=d.createElement("script");x.src=u;d.head.appendChild(x)})},300)});' if cold else '')+
  'd.write(M.filter(function(u,n){return!T.on||Z.indexOf(n)<0}).map(function(u){return\'<link rel="preload" as="script" href="\'+u+\'">\'}).join(""));'
  '})()</script>')
# V245: басты беттің дайын көшірмесі (tools/prerender.py) — JS жүктелгенше көрінеді
def page(snap):
    t=s
    if snap:
        assert s.count('<div id="root"></div>')==1
        t=s.replace('<div id="root"></div>',open(D+'/vendor/snap.html').read().strip().replace('__SNAP__',snap))
    assert t.count('%CHBV%')==1; t=t.replace('%CHBV%',V)
    open(D+'/index.html','w').write(t); return t
SNAP=D+'/src/home-snap.html'
page(open(SNAP).read() if os.path.exists(SNAP) else '')
core=re.search(r'const CORE=\[([^\]]*)\]',sw)
items=[x for x in core.group(1).split(',') if 'app.css' not in x and 'app.js' not in x and './m/' not in x]
items+=['"./app.css'+qc+'"','"./app.js'+q+'"']+mods+['"./m/x3.js'+Q(x3)+'"']
sw=sw[:core.start(1)]+','.join(items)+sw[core.end(1):]
open(D+'/sw.js','w').write(sw)
import subprocess
if subprocess.call([sys.executable,D+'/tools/prerender.py'])!=0: print('ЕСКЕРТУ: prerender орындалмады — бұрынғы src/home-snap.html қалды')
if os.path.exists(SNAP): s=page(open(SNAP).read())
print('mods',len(mods),'+ x3',len(x3.encode())//1024,'KB;','index.html',len(s.encode())//1024,'KB; app.css',len(lite.encode())//1024,'KB (толығы',len(css.group(1).encode())//1024,'KB); app.js',os.path.getsize(D+'/app.js')//1024,'KB;',q)
