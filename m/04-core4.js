/* ===== V181: «Сайт туралы» (#about) және «Дизайн үлгісі» (#style) беттері ===== */
(function(){if(typeof PAGES==="undefined")return;
var FORM="https://docs.google.com/forms/d/e/1FAIpQLScVq45pWZ3y6Bqnei0GzQh9sJPkVVzdJ4TQHjbfVKMyrE5fEQ/viewform";
function head(c,t,l){return typeof pageHead==="function"?pageHead(c,t,l):"<h1>"+t+"</h1>";}
PAGES.about=function(main){main.className="main wide";
 main.innerHTML=head("Сайт туралы","Сайт туралы","chembilim — химияны қазақ тілінде түсінікті етіп оқытуға арналған ашық оқу құралы.")+
 '<div class="ab-wrap">'+
 ''+
 '<section class="ab-sec"><h2>Сайт неге жасалды</h2>'+
 '<p>Қазақ тілінде химияны көрнекі түрде, қадаммен түсіндіретін материал аз. Сондықтан мұнда әр ұғым мәтінмен ғана емес, көзбен көрінетін дәлелмен көрсетіледі: атом радиусы кестеде шеңбер болып өседі, титрлеу кезінде индикатор түсі өзгереді, реакция 3D-де қадаммен жүреді.</p>'+
 '<p>Мектеп оқушысы химияның негізін, ал университет студенті силлабус бойынша құрылған сабақтарды табады. Сайт интернетсіз де ашылады, сондықтан оны сыныптағы интерактивті тақтада да қолдануға болады.</p></section>'+
 '<section class="ab-sec"><h2>Оқыту қағидалары</h2><ul class="ab-list">'+
 '<li><b>Көрнекі дәлел</b><span>Әр ұғымның жанында сурет, сызба, 3D модель немесе тәжірибе бар.</span></li>'+
 '<li><b>Белсенді қайталау</b><span>«Бүгінгі қайталау» ұмытыла бастаған тақырыптарды бірінші сұрайды.</span></li>'+
 '<li><b>Шешу жолы</b><span>Есептеу құралдары жауапты ғана емес, есептің шешу жолын қадаммен көрсетеді.</span></li>'+
 '<li><b>Қатемен жұмыс</b><span>Зертханалық қателерді талдау арқылы сыни ойлау дамиды.</span></li>'+
 '</ul></section>'+
 '<section class="ab-sec"><h2>Не бар</h2><ul class="ab-list">'+
 '<li><b><a href="#chem">Химия бөлімдері</a></b><span>Жалпы, бейорганикалық, органикалық және аналитикалық химия.</span></li>'+
 '<li><b><a href="#ac">Аналитикалық химия</a></b><span>Университет силлабусы бойынша 15 апталық курс.</span></li>'+
 '<li><b><a href="#elements">Химиялық элементтер кестесі</a></b><span>118 элемент, қасиеттер мен заңдылықтар.</span></li>'+
 '<li><b><a href="#labs">Зертхана</a></b><span>Виртуалды тәжірибелер мен құралдар.</span></li>'+
 '<li><b><a href="#videos">Бейне-сабақтар</a></b><span>Қазақстан өнеркәсібі мен химия процестері туралы қысқа бейнелер.</span></li>'+
 '</ul></section>'+
 '<section class="ab-sec"><h2>Мәтін, сурет және лицензиялар</h2><p>Сабақтардың мәтіні мен сызбалары сайт үшін арнайы жазылып, қайта салынды. Оқулықтар тек жанама дереккөз ретінде пайдаланылды. Белгішелер — <a href="https://lucide.dev" target="_blank" rel="noopener">Lucide</a> жиыны (ISC лицензиясы). 3D: <a href="https://threejs.org" target="_blank" rel="noopener">three.js</a> (MIT), <a href="https://github.com/pmndrs/postprocessing" target="_blank" rel="noopener">postprocessing</a> (Zlib), <a href="https://github.com/cheminfo/openchemlib-js" target="_blank" rel="noopener">OpenChemLib</a> (BSD-3), <a href="https://rapier.rs" target="_blank" rel="noopener">Rapier</a> (Apache 2.0), <a href="https://github.com/Alchemist0823/three.quarks" target="_blank" rel="noopener">three.quarks</a> (MIT), <a href="https://github.com/N8python/n8ao" target="_blank" rel="noopener">N8AO</a> (ISC); молекула деректері — <a href="https://pubchem.ncbi.nlm.nih.gov" target="_blank" rel="noopener">PubChem</a> және RDKit.</p></section>'+
 '<section class="ab-sec"><h2>Пікір қалдыру</h2><p>Қате тапсаңыз немесе ұсынысыңыз болса, қысқа сауалнамаға жазыңыз. Әр пікір сайтты жақсартуға көмектеседі.</p><p><a class="btn pri" href="'+FORM+'" target="_blank" rel="noopener">Пікір қалдыру</a> <a class="btn" href="#style">Дизайн үлгісі</a></p></section>'+
 '</div>';};
PAGES.style=function(main){main.className="main wide";
 var C=[["--pa","Негізгі түс"],["--ink","Мәтін"],["--ink2","Қосымша мәтін"],["--ink3","Әлсіз мәтін"],["--surface","Бет"],["--bench","Фон"],["--line","Сызық"],["--ok","Дұрыс"],["--bad","Қате"]];
 var cs=getComputedStyle(document.documentElement);
 var sw=C.map(function(c){var v=cs.getPropertyValue(c[0]).trim();return '<div class="sg-sw"><i style="background:var('+c[0]+')"></i><span>'+c[1]+'<br><code>'+c[0]+' '+v+'</code></span></div>';}).join("");
 var ic=["🔥","💧","⚡","📌","🔬","⛽","🏅","⚙","⚗","☢","⚛","🌿","📷","📖","🗺","🏭","🎓","💡"].map(function(e){return "<div>"+e+"</div>";}).join("");
 main.innerHTML=head("Сайт туралы","Дизайн үлгісі","Сайттағы барлық түс, әріп, батырма мен карточка осы үлгіге сәйкес болуы керек. Бет таңдалған стильге қарай өзгереді.")+
 '<h2>Түстер</h2><div class="sg-row">'+sw+'</div>'+
 '<h2>Әріптер</h2><div class="sg-box sg-type"><h1>Тақырып 1 — бет атауы</h1><h2>Тақырып 2 — бөлім</h2><h3>Тақырып 3 — бөлімше</h3><p>Негізгі мәтін: ерітіндінің концентрациясы — еріген заттың мөлшерінің ерітінді көлеміне қатынасы.</p><p><small>Кішкене мәтін: түсініктеме, дереккөз.</small></p></div>'+
 '<h2>Батырмалар · 44 px</h2><div class="sg-box"><div class="sg-row"><button class="btn pri" type="button">Негізгі әрекет</button><button class="btn" type="button">Қосымша әрекет</button><button class="btn" type="button" disabled>Белсенді емес</button></div></div>'+
 '<h2>Чиптер · 36 px</h2><div class="sg-box"><div class="pills sg-row"><button class="pill on" type="button" aria-pressed="true">Барлығы</button><button class="pill" type="button" aria-pressed="false">Металдар</button><button class="pill" type="button" aria-pressed="false">Бейметалдар</button></div></div>'+
 '<h2>Қойындылар</h2><div class="sg-box"><div class="tabs"><a class="tab on" href="#style" aria-current="page">Ақпарат</a><a class="tab" href="#style">Көрнекі</a><a class="tab" href="#style">Тест</a></div></div>'+
 '<h2>Карточкалар</h2><div class="sg-box"><div class="cs-grid"><a class="cs-c on" href="#chem"><b>Жалпы химия</b><p>Атом, моль, химиялық байланыс.</p></a><a class="cs-c on" href="#ac"><b>Аналитикалық химия</b><p>Концентрация, титрлеу, индикаторлар.</p></a></div></div>'+
 '<h2>Ескерту блоктары</h2><div class="sg-box"><div class="note"><span class="bk-nh">💡 Есте сақта</span>1 моль кез келген затта 6,022·10²³ бөлшек бар.</div><div class="note warnb" style="margin-top:12px"><b>Абайла:</b> қышқылды суға құяды, керісінше емес.</div></div>'+
 '<h2>Өрістер · 44 px</h2><div class="sg-box"><div class="sg-row"><input type="text" placeholder="Формула, мысалы H₂SO₄" aria-label="Үлгі өріс"><select aria-label="Үлгі таңдау"><option>Молярлық масса</option><option>Концентрация</option></select></div></div>'+
 '<h2>Белгішелер</h2><div class="sg-box"><div class="sg-ic">'+ic+'</div></div>';};
var h=(location.hash||"").replace(/^#/,"").split("/")[0];if((h==="about"||h==="style")&&typeof route==="function"){try{route(location.hash.slice(1));}catch(e){}}
})();
