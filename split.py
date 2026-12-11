"""V180: src/index.full.html (бір файл) → index.html + app.css + app.js.
Үлкен стиль мен негізгі скрипт бөлек файлға шығады: браузер оларды кэштейді,
қайта кіргенде тек шағын index.html жүктеледі, ал JS коды V8 кэшінен жылдам іске қосылады.
Өзгерісті әрқашан src/index.full.html-ге енгізіп, осы скриптті іске қосыңыз."""
import re,os
D=os.path.dirname(os.path.abspath(__file__))
s=open(D+'/src/index.full.html').read()
sw=open(D+'/sw.js').read();V=re.search(r'const V="([^"]+)"',sw).group(1);q='?v='+V.split('-')[-1]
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
pick=open(D+'/vendor/csspick.js').read().replace('__Q__',q)
h=s.index('</head>');s=s[:h]+'<script>'+pick+'</script><noscript><link rel="stylesheet" href="app.css'+q+'"></noscript>'+s[h:]
a=s.index('<script>"use strict";var EPH=window.EPH');b=s.index('</script>',a)+len('</script>')
js=s[a+len('<script>'):b-len('</script>')]
s=s[:a]+'<script src="app.js'+q+'"></script>'+s[b:]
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
lazy=open(D+'/vendor/x3lazy.js').read().replace('__SRC__','m/x3.js'+q)
pre=lazy[lazy.index('/*--PRELUDE--*/'):lazy.index('/*--TAIL--*/')]; tail=lazy[lazy.index('/*--TAIL--*/'):]
US='"use strict";'; assert js.startswith(US)
js=US+'\n'+pre+js[len(US):].rstrip()+'\n'+tail
open(D+'/app.js','w').write(js)
# V228: app.js-тен кейінгі ірі кірістірілген модульдер (vendor/*.js) бөлек m/*.js файлдарына шығады:
# index.html әр кіргенде желіден алынады (SW network-first), ал модульдер кэштен оқылады. Орындалу реті сол күйі.
os.makedirs(D+'/m',exist_ok=True)
for f in os.listdir(D+'/m'):
    if f.endswith('.js'): os.remove(D+'/m/'+f)
open(D+'/m/x3.js','w').write(x3)
mods=[];start=s.index('<script src="app.js'+q+'"></script>');i=start;n=0
while True:
    m=re.compile(r'<script>(.*?)</script>',re.S).search(s,i)
    if not m: break
    body=m.group(1)
    if len(body.encode())<4000: i=m.end(); continue
    tg=re.search(r'/\* ([A-Z0-9]+)-BEGIN',body); n+=1
    name='m/%02d-%s.js'%(n,(tg.group(1).lower() if tg else 'core%d'%n))
    open(D+'/'+name,'w').write(body.replace('<\\/script','</script'))
    rep='<script src="'+name+q+'"></script>'
    s=s[:m.start()]+rep+s[m.end():]; i=m.start()+len(rep); mods.append('"./'+name+q+'"')
open(D+'/index.html','w').write(s)
core=re.search(r'const CORE=\[([^\]]*)\]',sw)
items=[x for x in core.group(1).split(',') if 'app.css' not in x and 'app.js' not in x and './m/' not in x]
items+=['"./app.css'+q+'"','"./app.js'+q+'"']+mods+['"./m/x3.js'+q+'"']
sw=sw[:core.start(1)]+','.join(items)+sw[core.end(1):]
open(D+'/sw.js','w').write(sw)
print('mods',len(mods),'+ x3',len(x3.encode())//1024,'KB;','index.html',len(s.encode())//1024,'KB; app.css',len(lite.encode())//1024,'KB (толығы',len(css.group(1).encode())//1024,'KB); app.js',os.path.getsize(D+'/app.js')//1024,'KB;',q)
