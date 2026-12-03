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
open(D+'/app.css','w').write(css.group(1))
s=s[:css.start()]+s[css.end():]
# V188: стиль <head> ішінде болуы керек — әйтпесе бет алдымен стильсіз салынып, кейін «секіреді» (CLS)
h=s.index('</head>');s=s[:h]+'<link rel="stylesheet" href="app.css'+q+'">'+s[h:]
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
names=re.findall(r'try \{ \(window\.X3LIST \|\| \[\]\)\.forEach\(function \(l\) \{ if \(l\[0\] === "\w+"\) \{[^\n]*?\} \}\); \} catch \(e\) \{\}',x3)
assert len(names)==len(KEYS), len(names)
lazy=open(D+'/vendor/x3lazy.js').read().replace('__X3LIST__','\n  '.join(names)).replace('__SRC__','m/x3.js'+q)
js=js.rstrip()+'\n'+lazy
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
print('mods',len(mods),'+ x3',len(x3.encode())//1024,'KB;','index.html',len(s.encode())//1024,'KB; app.css',len(css.group(1).encode())//1024,'KB; app.js',os.path.getsize(D+'/app.js')//1024,'KB;',q)
