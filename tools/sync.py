"""vendor/*.js модульдерін src/index.full.html ішіне кірістіреді (және бар болса, бір файлдық артефакт нұсқасына).
Іске қосу (репозиторий түбірінен):  python3 tools/sync.py && python3 split.py
Сосын sw.js ішіндегі const V="chembilim-YYYYMMDDHHMM" мәнін жаңартып, split.py-ді қайта іске қосыңыз."""
import os
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
ART = os.environ.get('CHB_ARTIFACT', '/home/claude/web/analitikalyk_himiya.html')
PAGES = [ROOT + '/src/index.full.html'] + ([ART] if os.path.exists(ART) else [])
import re
# x3-dist.js (X3PROC + dist) and further scene files; each block is identified by its head comment and its "X.<key>.v2 = 1;" line
FILES = [
  (ROOT + '/vendor/x3-dist.js', ['/* X3PROC', '/* chembilim · 3D түсіндірме: «Мұнай фракциялары»'], 'X.dist.v2 = 1;'),
  (ROOT + '/vendor/x3-pro.js', ['/* chembilim · 3D сапа қабаты'], 'window.X3PRO = P;'),
  (ROOT + '/vendor/x3-domna.js', ['/* chembilim · 3D түсіндірме: «Домна пеші»'], 'X.domna.v2 = 1;'),
  (ROOT + '/vendor/x3-al.js', ['/* chembilim · 3D түсіндірме: «Алюминий электролизі»'], 'X.al.v2 = 1;'),
  (ROOT + '/vendor/x3-cu.js', ['/* chembilim · 3D түсіндірме: «Мыс өндірісі»'], 'X.cu.v2 = 1;'),
  (ROOT + '/vendor/x3-uran.js', ['/* chembilim · 3D түсіндірме: «Уранды жерасты шаймалау»'], 'X.uran.v2 = 1;'),
  (ROOT + '/vendor/x3-haber.js', ['/* chembilim · 3D түсіндірме: «Аммиак синтезі»'], 'X.haber.v2 = 1;'),
  (ROOT + '/vendor/x3-sulf.js', ['/* chembilim · 3D түсіндірме: «Күкірт қышқылы»'], 'X.sulf.v2 = 1;'),
  (ROOT + '/vendor/x3-phos.js', ['/* chembilim · 3D түсіндірме: «Сары фосфор»'], 'X.phos.v2 = 1;'),
  (ROOT + '/vendor/x3-ferro.js', ['/* chembilim · 3D түсіндірме: «Феррохром»'], 'X.ferro.v2 = 1;'),
  (ROOT + '/vendor/x3-zinc.js', ['/* chembilim · 3D түсіндірме: «Мырыш электролизі»'], 'X.zinc.v2 = 1;'),
  (ROOT + '/vendor/x3-kariz.js', ['/* chembilim · 3D түсіндірме: «Кәріз суын тазарту»'], 'X.kariz.v2 = 1;'),
  (ROOT + '/vendor/x3-basic.js', ['/* chembilim · негізгі 3D көріністердің сапа қабаты'], 'window.X3BASIC = 1;'),
  (ROOT + '/vendor/x3-elz.js', ['/* chembilim · 3D түсіндірме: «Электролиз» (V296)'], 'window.X3ELZ = 1;'),
]
for p in PAGES:
    s = open(p).read()
    prev_end = None
    for f, heads, endm in FILES:
        d = open(f).read().replace('</script', '<\\/script').strip()
        if '__D__' in s and f.endswith('x3-dist.js'):
            s = s.replace('__D__', d); i = s.index(endm); prev_end = s.index('})();', i) + 5; continue
        if endm in s:
            a = min([s.find(h) for h in heads if s.find(h) >= 0])
            m = s.index(endm, a); b = s.index('})();', m) + 5
            s = s[:a] + d + s[b:]; prev_end = a + len(d)
        else:
            assert prev_end is not None, (p, f)
            s = s[:prev_end] + '\n' + d + s[prev_end:]; prev_end = prev_end + 1 + len(d)
        assert s.count(endm) == 1, (p, endm)
    open(p, 'w').write(s); print('ok', p)
# lab2d.js / lab3d.js: бөлек <script> бет соңында
for fn,tag in [('lab2d.js','LAB2D'),('lab3d.js','LAB3D'),('lab3dlook.js','L3LOOK'),('lab3dfx.js','L3NX'),('lab3dkit.js','L3KIT'),('lab3dorg.js','L3ORG'),('lab3dpro.js','L3PRO'),('labui.js','L3UI'),('lab3dmech.js','L3MECH'),('labkit.js','LABKIT'),('ui250.js','UI250'),('chemcalc.js','CCALC'),('practice.js','PRAC'),('tasks2.js','T2'),('tasks3.js','T3'),('tasks4.js','T4'),('lewis.js','LEW'),('vsepr.js','VSP'),('sims2.js','SIM2'),('games.js','G10'),('ptlook.js','PTL'),('elsample.js','ELSM'),('histin.js','HIN'),('hubs.js','HUBS'),('refui.js','REFU'),('shpora.js','SHPU'),('refrx.js','RFRX'),('scenes.js','SCNS'),('scenes2.js','SCN2'),('scenes3.js','SCN3'),('scenes4.js','SCN4'),('scenes5.js','SCN5'),('scenes6.js','SCN6'),('scenes7.js','SCN7'),('cine.js','CINE'),('why.js','WHY'),('sims3.js','SIM3'),('flow.js','FLOW'),('bio2.js','BIO2'),('mech.js','MECH'),('phase.js','PHASE'),('bio3.js','BIO3'),('mech2.js','MECH2'),('phase2.js','PHASE2'),('plant.js','PLANT'),('draw.js','DRAW'),('tbook.js','TBOOK'),('gen3.js','GEN3'),('vid2.js','VID2'),('vid3d.js','VID3D'),('eco.js','ECO'),('eco3d.js','ECO3D'),('eco3d2.js','ECO3D2'),('eco_m2.js','ECOM2'),('eco3d3.js','ECO3D3'),('eco_m3.js','ECOM3'),('eco3d4.js','ECO3D4'),('eco_m4.js','ECOM4'),('eco3d5.js','ECO3D5'),('eco_m5.js','ECOM5'),('eco3d6.js','ECO3D6'),('eco_m6.js','ECOM6'),('electro.js','ELEC'),('phys3.js','PHY3'),('bio4.js','BIO4'),('deep1.js','DEEP1'),('deep2.js','DEEP2'),('deep3.js','DEEP3'),('fill1.js','FILL1'),('fill2.js','FILL2'),('tri2.js','TRI2'),('labwork.js','LABW'),('tools.js','TOOLS'),('click.js','CLICK'),('lect_st.js','LECTST'),('lect3d.js','LECT3D'),('lect.js','LECT'),('lect_titr.js','LECTT'),('lect_galv.js','LECTG'),('lect_ts.js','LECTS'),('lect_hero.js','LECTH'),('lect_fp.js','LECTFP'),('lect_fw.js','LECTFW'),('lect_n1.js','LECTN1'),('lect_n2.js','LECTN2'),('lect_n3.js','LECTN3'),('lect_n4.js','LECTN4'),('lect_n5.js','LECTN5'),('lect_n6.js','LECTN6'),('lect_n7.js','LECTN7'),('lect_n8.js','LECTN8'),('lect_n9.js','LECTN9'),('lect_n10.js','LECTN10'),('lect_n11.js','LECTN11'),('lect_n12.js','LECTN12'),('lect_n13.js','LECTN13'),('lect_n14.js','LECTN14'),('lect_n15.js','LECTN15'),('lect_x8.js','LECTX8'),('lect_sf.js','LECTSF'),('cut2d.js','CUT2D'),('cut2d_p.js','CUT2DP'),('pics2.js','PICS2'),('solub.js','SOLB'),('elprop.js','ELPR'),('elpv.js','ELPV'),('elview.js','ELVW'),('refx.js','RFX'),('refdesk.js','RFDK'),('calcdesk.js','CDK'),('g2d.js','G2D'),('ldesk.js','LDESK'),('lapp.js','LAPP'),('nd.js','ND')]:
    L=open(ROOT + '/vendor/'+fn).read().replace('</script','<\\/script').strip()
    for p in PAGES:
        s=open(p).read(); A='/* '+tag+'-BEGIN */'; B='/* '+tag+'-END */'
        if A in s:
            a=s.index(A); b=s.index(B)+len(B); s=s[:a]+A+'\n'+L+'\n'+B+s[b:]
        else:
            i=s.rfind('</body>'); i=len(s) if i<0 else i; s=s[:i]+'<script>'+A+'\n'+L+'\n'+B+'</script>'+s[i:]
        open(p,'w').write(s); print(tag,'ok',p)
