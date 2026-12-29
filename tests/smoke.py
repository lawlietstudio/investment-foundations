"""Browser smoke test for the whole site.

Serves the repository over HTTP, then checks in Chromium that every page renders without
script errors, every module quiz can be answered, the glossary is complete, a mock exam can be
taken and submitted, and no page scrolls sideways on a 390 px phone in any language.

Usage:
  pip install playwright && python -m playwright install chromium
  python tests/smoke.py
Set CHROME_PATH to use an installed Chrome instead of Playwright's Chromium.
"""
import functools
import http.server
import os
import socketserver
import sys
import threading
from concurrent.futures import ProcessPoolExecutor

from playwright.sync_api import sync_playwright

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
problems, errors = [], []


def check(name, ok, detail=""):
    if not ok:
        problems.append(f"{name}: {str(detail)[:300]}")


class Quiet(http.server.SimpleHTTPRequestHandler):
    def log_message(self, *args):
        pass


def serve():
    handler = functools.partial(Quiet, directory=ROOT)
    httpd = socketserver.ThreadingTCPServer(("127.0.0.1", 0), handler)
    httpd.daemon_threads = True  # one idle browser connection must not block the rest
    threading.Thread(target=httpd.serve_forever, daemon=True).start()
    return httpd, f"http://127.0.0.1:{httpd.server_address[1]}/"


OVERFLOW_JS = """() => {
  const W = document.documentElement.clientWidth, bad = [];
  document.querySelectorAll('main *, header *').forEach((el) => {
    const r = el.getBoundingClientRect();
    if (r.width && r.right > W + 1 && !el.closest('.tw')) bad.push(el.tagName + '.' + el.className);
  });
  if (!(document.documentElement.scrollWidth > W || bad.length)) return '';
  if (bad.length) return bad.slice(0, 3).join(', ');
  // nothing outside a scrolling table sticks out: name the widest element anyway, to help find the cause
  let wide = null;
  document.querySelectorAll('body *').forEach((el) => { const r = el.getBoundingClientRect(); if (r.width && (!wide || r.right > wide[1])) wide = [el.tagName + '.' + el.className, Math.round(r.right)]; });
  return `page wider than screen (scrollWidth ${document.documentElement.scrollWidth}, width ${W}${wide ? `, widest ${wide[0]} to ${wide[1]}` : ''})`;
}"""

RENDER_JS = """() => {
  const m = document.querySelector('#main'), h1 = m.querySelector('h1');
  const empty = [...m.querySelectorAll('.w')].filter((w) => !w.children.length).length
    + [...m.querySelectorAll('.sorti > div:first-child')].filter((d) => !d.innerText.trim()).length;
  return { h1: h1 ? h1.innerText : '', empty, bad: /Widget error|undefined|NaN|Infinity/.test(m.innerText) };
}"""


def rest_checks(pg, go, info):
    go(pg, "#/no-such-page")
    check("unknown page", "找不到" in pg.inner_text("#main h1"))

    # tabs: each opens its programme, and the contents list shows only that programme
    for tab, first in (("IF", "c1"), ("CFA", "qm"), ("CSC", "cs1")):
        go(pg, "#/")
        pg.click(f".tabs a:has(.ts:text-is('{tab}'))")
        pg.wait_for_timeout(80)
        ids = pg.evaluate("[...document.querySelectorAll('#side .ch')].map((a) => a.getAttribute('href').slice(2))")
        progs = pg.evaluate("(ids) => [...new Set(ids.map((i) => IF_COURSES.find((c) => c.id === i).prog || 'if'))]", ids)
        check(f"tab {tab}", ids and ids[0] == first and len(progs) == 1, ids)
        check(f"tab {tab} highlighted", pg.inner_text(".tabs a[aria-current]").strip() != "", "none")

    # video playlist: lists every video, "next" and the end of a video move on, autoplay can be turned off
    go(pg, "#/videos", 200)
    vids = pg.evaluate("Object.keys(IF_VIDEOS)")
    now = lambda: pg.evaluate("[document.querySelector('.vscroll [aria-current]').dataset.vid, location.hash.split('/')[2], document.querySelector('#vv').src.split('/').pop().split('.')[0]]")
    order = pg.evaluate("[...document.querySelectorAll('[data-vid]')].map((a) => a.dataset.vid)")
    check("playlist lists every video", sorted(order) == sorted(vids), f"{len(order)} of {len(vids)}")
    check("playlist starts at the first video", now() == [order[0]] * 3, now())
    pg.click("[data-go='1']")
    check("playlist next", now() == [order[1]] * 3, now())
    ended = "document.querySelector('#vv').dispatchEvent(new Event('ended'))"
    pg.evaluate(ended)
    check("playlist autoplay", now() == [order[2]] * 3, now())
    check("playlist watched mark", pg.evaluate("[...document.querySelectorAll('.seen')].map((a) => a.dataset.vid)") == [order[1]], "wrong marks")
    pg.uncheck("#vauto")
    pg.evaluate(ended)
    check("playlist autoplay off", now() == [order[2]] * 3, now())
    go(pg, f"#/videos/{order[-1]}", 200)
    check("playlist link to one video", now() == [order[-1]] * 3 and pg.is_disabled("[data-go='1']"), now())
    # one level at a time; the last video of a level leads on to the next level
    lv = lambda v: v[:2] if v[:2] in ("l2", "l3") else "l1"
    shown = lambda: pg.evaluate("[...document.querySelectorAll('[data-vid]')].filter((a) => a.offsetParent).map((a) => a.dataset.vid)")
    pg.check("#vauto")
    levels = list(dict.fromkeys(map(lv, order)))
    for l in levels:
        mine = [v for v in order if lv(v) == l]
        go(pg, f"#/videos/{l}", 200)
        check(f"playlist {l}", shown() == mine and lv(now()[0]) == l, f"{len(shown())} shown, at {now()}")
        go(pg, f"#/videos/{mine[-1]}", 200)
        check(f"playlist {l} position", pg.inner_text("#vpos") == f"{len(mine)} / {len(mine)}", pg.inner_text("#vpos"))
        if l != levels[-1]:
            pg.evaluate(ended)
            check(f"playlist after {l}", now()[0] == order[order.index(mine[-1]) + 1] and shown()[0] == now()[0], now())

    # glossary
    go(pg, "#/glossary")
    check("glossary count", f"{info['terms']} / {info['terms']}" in pg.inner_text("#gn"), pg.inner_text("#gn"))

    # mock exam: 20 questions, all right
    go(pg, "#/exam", 80)
    pg.click("[data-x=size][data-v='20']")
    pg.click("[data-x=start]")
    pg.wait_for_selector("#xq .xo")
    right = pg.evaluate("""() => { const a = JSON.parse(localStorage.getItem('if-exam-cur-v1'));
      return a.ids.map((id) => { const [mid, t] = id.split('.'); const q = t[0] === 'q' ? IF.mods[mid].quiz[+t.slice(1)] : IF.exam[mid][+t.slice(1)]; return q[3]; }); }""")
    for k, j in enumerate(right):
        pg.click(f"#xq .xo[data-j='{j}']")
        pg.click("[data-x=next]")
    pg.click("[data-x=submit]")
    pg.wait_for_function("location.hash.startsWith('#/exam/r/')")
    pg.wait_for_timeout(80)
    check("mock exam result", "100%" in pg.inner_text(".xsum") and "20 / 20" in pg.inner_text(".xsum"), pg.inner_text(".xsum"))

    # CFA Level II: 20 questions are five whole item sets, each question under its case
    go(pg, "#/exam", 80)
    pg.click("[data-x=prog][data-v=l2]")
    pg.wait_for_selector("[data-x=size][data-v='20']")
    pg.click("[data-x=size][data-v='20']")
    pg.click("[data-x=start]")
    pg.wait_for_selector("#xq .xcase")
    sets = pg.evaluate("""() => { const ids = JSON.parse(localStorage.getItem('if-exam-cur-v1')).ids;
      return ids.map((id) => { const [mid, t] = id.split('.'); return IF.exam[mid][+t.slice(1)][6]; }); }""")
    check("Level II item sets", len(sets) == 20 and all(len(set(sets[k:k + 4])) == 1 for k in range(0, 20, 4)) and len(set(sets)) == 5, sets)
    for k in range(20):
        check(f"Level II case shown {k + 1}", pg.query_selector("#xq .xcase h3"), "no case")
        pg.click("[data-x=next]")
    pg.click("[data-x=submit]")
    pg.wait_for_function("location.hash.startsWith('#/exam/r/')")
    pg.wait_for_timeout(80)
    check("Level II review", len(pg.query_selector_all(".xr summary")) == 5, "cases missing from the review")

    # CFA Level III: written-answer practice shows the model answer and adds up the ticked points
    go(pg, "#/l3aa/m1/l3", 200)
    pg.fill(".essay textarea", "test")
    pg.click(".essay [data-show='0']")
    pg.check(".essay .pt input >> nth=0")
    check("written answer practice", "3" in pg.inner_text("[data-sum]") and pg.input_value(".essay textarea") == "test", pg.inner_text("[data-sum]"))

    # CSC: the Exam 2 button switches the scope, and a 25-question draw stays within chapters 13–27
    go(pg, "#/exam", 80)
    pg.click("[data-x=prog][data-v=csc]")
    pg.wait_for_selector("[data-x=vol][data-v='2']")
    pg.click("[data-x=vol][data-v='2']")
    pg.wait_for_timeout(80)
    check("CSC Exam 2 button", pg.get_attribute("[data-x=vol][data-v='2']", "aria-pressed") == "true", "Exam 2 not selected")
    pg.click("[data-x=size][data-v='25']")
    pg.click("[data-x=start]")
    pg.wait_for_selector("#xq .xo")
    chs = pg.evaluate("JSON.parse(localStorage.getItem('if-exam-cur-v1')).ids.map((id) => +id.split('.')[0].slice(2))")
    check("CSC Exam 2 draw", len(chs) == 25 and all(13 <= c <= 27 for c in chs), str(sorted(set(chs))))
    check("CSC four options", len(pg.query_selector_all("#xq .xo")) == 4, "not four options")


def quiz_checks(pg, go, quizzes):
    for r, answers in quizzes:
        go(pg, r)
        for i, a in enumerate(answers):
            pg.click(f".opt[data-q='{i}'][data-o='{a}']")
        n = len(answers)
        check(f"quiz {r}", f"{n} / {n}" in pg.inner_text("#qs"), pg.inner_text("#qs"))


def run(part):
    """One share of the checks, in its own process and browser: ("pages", i, n), ("phone", i, n) and
    ("quiz", i, n) take every n-th page or quiz, "rest" does the tabs, glossary and mock exams.
    Returns (problems, info)."""
    kind, i0, step = part
    problems.clear()
    errors.clear()
    httpd, url = serve()
    with sync_playwright() as p:
        exe = os.environ.get("CHROME_PATH")
        browser = p.chromium.launch(executable_path=exe, args=["--no-sandbox"]) if exe else p.chromium.launch()

        def page(width, height=900):
            pg = browser.new_page(viewport={"width": width, "height": height})
            pg.route("**/fonts.googleapis.com/**", lambda r: r.abort())
            pg.route("**/fonts.gstatic.com/**", lambda r: r.abort())
            pg.on("pageerror", lambda e: errors.append(f"{width}px: {e}"))
            pg.on("console", lambda m: errors.append(f"{width}px console: {m.text}")
                  if m.type == "error" and "net::ERR_FAILED" not in m.text else None)
            pg.goto(url, timeout=90000)  # the first load can be slow on a busy computer
            pg.wait_for_function("document.querySelector('#main h1') !== null")
            return pg

        def go(pg, route, wait=40):
            pg.evaluate("(r) => { location.hash = r; }", route)
            pg.wait_for_timeout(wait)

        pg = page(1280)
        pg.evaluate("IF.app.loadAll().then(() => 1)")  # module files load per programme
        info = pg.evaluate("""() => ({
          routes: IF_COURSES.flatMap((c) => ['#/' + c.id].concat(c.modules.filter((m) => m.file).flatMap((m) =>
            ['#/' + c.id + '/m' + m.n].concat(IF.mods[m.id].lessons.map((l) => '#/' + c.id + '/m' + m.n + '/' + l.id), ['#/' + c.id + '/m' + m.n + '/quiz'])))),
          quizzes: IF_COURSES.flatMap((c) => c.modules.filter((m) => m.file).map((m) => ['#/' + c.id + '/m' + m.n + '/quiz', IF.mods[m.id].quiz.map((q) => q[3])])),
          terms: Object.values(IF.mods).reduce((s, m) => s + m.terms.length, 0)
        })""")
        routes = ["#/", "#/if", "#/l1", "#/l2", "#/l3", "#/csc", "#/glossary", "#/about", "#/exam", "#/videos"] + info["routes"]

        # every page renders
        for r in routes[i0::step] if kind == "pages" else []:
            go(pg, r)
            res = pg.evaluate(RENDER_JS)
            check(f"render {r}", res["h1"] and "找不到" not in res["h1"] and not res["empty"] and not res["bad"], res)
        if kind == "rest":
            rest_checks(pg, go, info)
        if kind == "quiz":
            quiz_checks(pg, go, info["quizzes"][i0::step])
        pg.close()

        # phones: nothing scrolls sideways, in any language
        mp = page(390, 800)
        for r in routes[i0::step] if kind == "phone" else []:
            go(mp, r, 30)
            for lang in ("zh", "both", "en"):
                mp.click(f".lang button[data-lang='{lang}']")
                bad = mp.evaluate(OVERFLOW_JS)
                check(f"390px {r} {lang}", not bad, bad)
        mp.close()
        browser.close()
    httpd.shutdown()

    problems.extend("script error: " + e for e in errors)
    return list(problems), len(routes), len(info["quizzes"]), info["terms"]


def main():
    big = (os.cpu_count() or 2) >= 12  # shares sized so that they finish at about the same time
    share = {"phone": 7, "quiz": 3, "pages": 2} if big else {"phone": 2, "quiz": 1, "pages": 1}
    parts = [("rest", 0, 1)] + [(k, i, n) for k, n in share.items() for i in range(n)]
    with ProcessPoolExecutor(max_workers=min(len(parts), max(2, min(13, os.cpu_count() or 2)))) as pool:
        done = list(pool.map(run, parts))
    found = [p for d in done for p in d[0]]
    _, pages, quizzes, terms = done[0]
    if found:
        print("\n".join("✗ " + p for p in found[:60]))
        print(f"\n{len(found)} problem(s) on {pages} pages")
        sys.exit(1)
    print(f"✓ Smoke test passed: {pages} pages, {quizzes} quizzes, {terms} terms, mock exams, 390 px in 3 languages")


if __name__ == "__main__":
    main()
