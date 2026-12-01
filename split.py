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
open(D+'/app.js','w').write(s[a+len('<script>'):b-len('</script>')])
s=s[:a]+'<script src="app.js'+q+'"></script>'+s[b:]
open(D+'/index.html','w').write(s)
core=re.search(r'const CORE=\[([^\]]*)\]',sw)
items=[x for x in core.group(1).split(',') if 'app.css' not in x and 'app.js' not in x]
items+=['"./app.css'+q+'"','"./app.js'+q+'"']
sw=sw[:core.start(1)]+','.join(items)+sw[core.end(1):]
open(D+'/sw.js','w').write(sw)
print('index.html',len(s.encode())//1024,'KB; app.css',len(css.group(1).encode())//1024,'KB; app.js',os.path.getsize(D+'/app.js')//1024,'KB;',q)
