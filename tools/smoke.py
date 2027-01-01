"""chembilim — автоматты түтін (smoke) тесті (Python Playwright).

Орнату (бір рет):
    python3 -m pip install --user playwright
    python3 -m playwright install chromium

Іске қосу (репозиторий түбірінен, split.py-дан кейін):
    python3 tools/smoke.py               # барлық тексеріс
    python3 tools/smoke.py --quick       # тек 390 px, ашық тема, офлайнсыз
    python3 tools/smoke.py --base https://bekamngo23.github.io/chembilim/   # тірі сайтты тексеру

Не тексереді:
  * әр бет 390 және 1280 px, ашық/қараңғы тема (prefers-color-scheme) бойынша ашылады;
  * консоль қателері мен ұсталмаған JS қателері;
  * көлденең шығу (бет терезеден кең болмауы керек);
  * бет бос емес (#main ішінде мәтін бар), 3D түсіндірме «жүктелуде» күйінде қалмайды;
  * офлайн: service worker орнатылып, желі өшкенде басты бет пен бірнеше бөлім ашылады
    (SW тек https немесе localhost-та тіркеледі, сондықтан localhost қолданылады).
Нәтиже: қате болса — exit code 1.
"""
import argparse, functools, http.server, os, socket, sys, threading, time

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))

# (маршрут, сипаттама). Бос маршрут — басты бет.
ROUTES = [
    ("", "басты бет"),
    ("elements/solub", "ерігіштік кестесі"),
    ("ref/solub", "анықтамалықтағы ерігіштік кестесі"),
    ("ref/qcmp", "иондарды салыстыру"),
    ("gen", "жалпы химия"),
    ("gen/l7", "сабақ ішіндегі 3D орбитальдар (three.js кейін келеді)"),
    ("org/o1", "сабақ ішіндегі 3D молекула"),
    ("org", "органика"),
    ("org/o_sn", "органика: SN1/SN2 механизмі"),
    ("org/o_elim", "органика: элиминирлеу және қосылу"),
    ("phys/f8", "физхимия: фазалық тепе-теңдік"),
    ("phys/f9", "физхимия: Рауль заңы және айдау"),
    ("phys/f10", "физхимия: коллигативтік қасиеттер"),
    ("phys/f11", "физхимия: жартылай реакция"),
    ("phys/f12", "физхимия: Нернст теңдеуі"),
    ("phys/f13", "физхимия: коррозия"),
    ("phys/f14", "физхимия: ток көздері"),
    ("phys/f15", "физхимия: кинетика"),
    ("phys/f16", "физхимия: тепе-теңдік константасы"),
    ("phys/f17", "физхимия: коллоидтар"),
    ("bio/b_sig", "биохимия: сигнал"),
    ("bio/b_nit", "биохимия: азот алмасуы"),
    ("bio/b_gene", "биохимия: ПТР, электрофорез"),
    ("explore/elz", "3D: электролиз"),
    ("explore/cell", "3D: гальваникалық элемент"),
    ("tech/t3", "сабақ + тақырып жолағы"),
    ("lec", "лекциялар тізімі"),
    ("lec/titr", "лекция: титрлеу, 1-слайд (3D)"),
    ("lec/titr/8", "лекция: тірі титрлеу (3D)"),
    ("lec/titr/10", "лекция: индикатор таңдау"),
    ("lec/w1/9", "1-лекция: түс шкаласы"),
    ("lec/w2/6", "2-лекция: әдістер картасы"),
    ("lec/w2/8", "2-лекция: титрлеу қисығы"),
    ("lec/w2/18", "2-лекция: құрал таңдау"),
    ("lec/w3/6", "3-лекция: сарқырама"),
    ("lec/w4/7", "4-лекция: сұйылту қатары"),
    ("eco", "химиялық экология"),
    ("eco/ec1", "экология: биосфера (3D)"),
    ("eco/ec2", "экология: ластағыштардың таралуы (3D)"),
    ("eco/ec3", "экология: элементтер айналымы (3D)"),
    ("eco/ec4", "экология: гидросфера (3D)"),
    ("eco/ec5", "экология: эвтрофтану (3D)"),
    ("eco/ec6", "экология: ақаба су тазалау (3D)"),
    ("eco/ec7", "экология: топырақ (3D)"),
    ("eco/ec8", "экология: қышқыл жауын (3D)"),
    ("eco/ec9", "экология: озон (3D)"),
    ("eco/ec10", "экология: климат (3D)"),
    ("eco/ec11", "экология: ауыр металдар (3D)"),
    ("eco/ec12", "экология: радиоактивті заттар (3D)"),
    ("eco/ec13", "экология: мұнай, ББЗ (3D)"),
    ("eco/ec14", "экология: қалдықтар (3D)"),
    ("eco/ec15", "экология: жаңа ластағыштар (3D)"),
    ("eco/ec16", "экология: жасыл химия (3D)"),
    ("eco/ec17", "экология: газ тазалау (3D)"),
    ("eco/ec18", "экология: экоэнергетика (3D)"),
    ("eco/ec19", "экология: сапа критерийлері (3D)"),
    ("eco/ec20", "экология: мониторинг, Арал (3D)"),
    ("eco/ec21", "экология: қалпына келтіру (3D)"),
    ("bio/b_kin", "биохимия + интерактив"),
    ("practice", "практика"),
    ("sim", "симуляциялар"),
    ("sim/sn", "симуляция: SN1/SN2"),
    ("bio/b_prot", "биохимия: аминқышқылын титрлеу"),
    ("bio/b_nuc", "биохимия: ДНҚ және мутациялар"),
    ("sim/phase", "симуляция: фазалық диаграмма"),
    ("sim/raoult", "симуляция: Рауль заңы және айдау"),
    ("sim/aatit", "симуляция: аминқышқылын титрлеу"),
    ("sim/dna", "симуляция: ДНҚ мутациялары"),
    ("sim/elim", "симуляция: E1/E2/қосылу"),
    ("sim/draw", "симуляция: изомерлерді салу"),
    ("sim/colig", "симуляция: коллигативтік қасиеттер"),
    ("sim/ammonia", "симуляция: аммиак цехы"),
    ("sim/photo", "фотометрия (m/x3.js)"),
    ("labs", "зертханалар"),
    ("labs/works", "зертханалық жұмыс"),
    ("sim/levels", "үш деңгей тренажері"),
    ("elements", "периодтық кесте"),
    ("elements/26", "элемент карточкасы"),
    ("explore", "3D түсіндірмелер"),
    ("explore/haber", "3D: Габер процесі"),
    ("explore/sulf", "3D: күкірт қышқылы"),
    ("kzind", "ҚР өнеркәсібі картасы"),
    ("everyday", "тұрмыс химиясы: Неге?"),
    ("sim/catal", "симуляция: катализатор беті"),
    ("sim/salt", "симуляция: тұз және тұнба"),
    ("sim/buffer", "симуляция: буфер"),
    ("tables", "кестелер"),
    ("calc", "калькулятор"),
    ("about", "сайт туралы"),
    ("home", "басты бет (құралдар)"),
    ("ac/syl", "лекция карточкалары"),
]
OFFLINE_ROUTES = ["", "gen", "elements/26", "explore/haber"]

# Сыртқы ресурстардың (аналитика, шрифт т.б.) желі қателері тест нәтижесіне әсер етпейді
IGNORE = ("favicon", "net::ERR_INTERNET_DISCONNECTED", "Failed to load resource")


def free_port():
    s = socket.socket(); s.bind(("127.0.0.1", 0)); p = s.getsockname()[1]; s.close(); return p


def serve():
    class Q(http.server.SimpleHTTPRequestHandler):
        def log_message(self, *a): pass
    port = free_port()
    srv = http.server.ThreadingHTTPServer(("127.0.0.1", port), functools.partial(Q, directory=ROOT))
    threading.Thread(target=srv.serve_forever, daemon=True).start()
    return srv, "http://localhost:%d/" % port


JS_CHECK = r"""() => {
  const W = window.innerWidth, de = document.documentElement;
  const over = Math.max(de.scrollWidth, document.body.scrollWidth) - W;
  let wide = [];
  if (over > 1) {
    for (const e of document.querySelectorAll('body *')) {
      const r = e.getBoundingClientRect();
      if (r.width && r.right > W + 1) {
        let p = e.parentElement, clipped = false;
        while (p && p !== document.body) {
          const o = getComputedStyle(p).overflowX;
          if (o !== 'visible') { clipped = true; break; }
          p = p.parentElement;
        }
        if (!clipped) wide.push((e.tagName.toLowerCase() + (e.id ? '#' + e.id : '') +
          (typeof e.className === 'string' && e.className ? '.' + e.className.trim().split(/\s+/)[0] : '')) +
          ' →' + Math.round(r.right - W) + 'px');
      }
      if (wide.length >= 4) break;
    }
  }
  const M = (document.querySelector('#chb-lc .lc-stage')||document.getElementById('main'));
  return { over, wide, text: M ? M.innerText.trim().length : 0,
           junk: M ? (M.innerText.match(/undefined|\[object |\bNaN\b/g) || []).slice(0, 3) : [],
           waiting: !!document.querySelector('.x3-wait') };
}"""


def wait_route(page, route):
    page.evaluate("h => { location.hash = h; }", route)
    page.wait_for_timeout(350)
    # 3D түсіндірме жүктелгенше күтеміз (m/x3.js)
    for _ in range(40):
        if not page.evaluate("() => !!document.querySelector('.x3-wait')"): break
        page.wait_for_timeout(250)
    page.wait_for_timeout(250)


def run_matrix(pw, base, widths, schemes, routes, fails):
    br = pw.chromium.launch()
    for w in widths:
        for sc in schemes:
            ctx = br.new_context(viewport={"width": w, "height": 860 if w > 600 else 780},
                                 color_scheme=sc, device_scale_factor=1,
                                 is_mobile=w < 600, has_touch=w < 600)
            page = ctx.new_page()
            errs = []
            page.on("console", lambda m: m.type == "error" and errs.append(m.text))
            page.on("pageerror", lambda e: errs.append("JS: %s" % e))
            page.goto(base, wait_until="load")
            page.wait_for_timeout(800)
            tag = "%4dpx %-5s" % (w, sc)
            for route, name in routes:
                errs.clear()
                t0 = time.time()
                wait_route(page, route)
                r = page.evaluate(JS_CHECK)
                bad = [e for e in errs if not any(i in e for i in IGNORE)]
                prob = []
                if bad: prob.append("консоль: " + " | ".join(x[:160] for x in bad[:3]))
                if r["over"] > 1: prob.append("көлденең шығу %dpx %s" % (r["over"], ", ".join(r["wide"])))
                if r["text"] < 40: prob.append("бет бос (%d таңба)" % r["text"])
                if r["junk"]: prob.append("мәтінде код қалдығы: " + ", ".join(r["junk"]))
                if r["waiting"]: prob.append("3D «жүктелуде» күйінде қалды")
                st = "OK " if not prob else "ҚАТЕ"
                print("%s %s #%-14s %-24s %4dms %s" % (tag, st, route, name, (time.time() - t0) * 1000,
                                                     "; ".join(prob)))
                if prob: fails.append("%s #%s: %s" % (tag, route, "; ".join(prob)))
            ctx.close()
    br.close()


def run_offline(pw, base, fails):
    if not base.startswith("http://localhost") and not base.startswith("https://"):
        print("офлайн: өткізілді (SW тек localhost/https-та)"); return
    br = pw.chromium.launch()
    ctx = br.new_context(viewport={"width": 390, "height": 780})
    page = ctx.new_page()
    errs = []
    page.on("pageerror", lambda e: errs.append("JS: %s" % e))
    page.goto(base, wait_until="load")
    ok = page.evaluate("""async () => {
      if (!('serviceWorker' in navigator)) return 'no-sw';
      const reg = await navigator.serviceWorker.ready;
      for (let i = 0; i < 100 && !navigator.serviceWorker.controller; i++) await new Promise(r => setTimeout(r, 100));
      return reg.active ? reg.active.state : 'none';
    }""")
    print("офлайн: SW күйі =", ok)
    # SW орнатылғанда CORE кэштеледі; 3D бетін бір рет желімен ашамыз (three.js runtime кэшке түседі)
    for r in OFFLINE_ROUTES: wait_route(page, r)
    page.wait_for_timeout(3500)
    ctx.set_offline(True)
    try:
        page.reload(wait_until="load")
        page.wait_for_timeout(800)
        for r in OFFLINE_ROUTES:
            errs.clear()
            wait_route(page, r)
            res = page.evaluate(JS_CHECK)
            prob = []
            if res["text"] < 40: prob.append("бет бос")
            if res["waiting"]: prob.append("3D жүктелмеді")
            if errs: prob.append(" | ".join(e[:160] for e in errs[:2]))
            print("офлайн %s #%-14s %s" % ("OK " if not prob else "ҚАТЕ", r, "; ".join(prob)))
            if prob: fails.append("офлайн #%s: %s" % (r, "; ".join(prob)))
    finally:
        ctx.set_offline(False)
    br.close()


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--base", help="тексерілетін сайт (әдепкі: репозиторийді localhost-та ашу)")
    ap.add_argument("--quick", action="store_true", help="тек 390 px, ашық тема, офлайнсыз")
    ap.add_argument("--only", help="маршрут(тар), үтірмен: explore/haber,labs")
    a = ap.parse_args()
    try:
        from playwright.sync_api import sync_playwright
    except ImportError:
        sys.exit("Playwright жоқ: python3 -m pip install --user playwright && python3 -m playwright install chromium")
    srv = None
    base = a.base
    if not base:
        srv, base = serve()
    routes = ROUTES
    if a.only:
        want = a.only.split(",")
        routes = [(r, n) for r, n in ROUTES if r in want] + [(r, r) for r in want if r not in dict(ROUTES)]
    widths, schemes = ([390], ["light"]) if a.quick else ([390, 1280], ["light", "dark"])
    fails = []
    t0 = time.time()
    with sync_playwright() as pw:
        run_matrix(pw, base, widths, schemes, routes, fails)
        if not a.quick and not a.only: run_offline(pw, base, fails)
    if srv: srv.shutdown()
    print("\n%d тексеріс, %d қате, %.0f с" % (len(widths) * len(schemes) * len(routes), len(fails), time.time() - t0))
    for f in fails: print("  ✗", f)
    sys.exit(1 if fails else 0)


if __name__ == "__main__":
    main()
