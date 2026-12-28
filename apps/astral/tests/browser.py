"""Run from apps/astral with Python, Playwright and Chromium."""
from functools import partial
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from os import getenv
from shutil import which
from threading import Thread
from urllib.parse import urlsplit

from playwright.sync_api import sync_playwright


class Static(SimpleHTTPRequestHandler):
    def log_message(self, *args):
        pass


def exercise(browser, url, width, height):
    page = browser.new_page(viewport=dict(width=width, height=height))
    errors, requests = [], []
    page.on("pageerror", lambda exc: errors.append(str(exc)))
    page.on("request", lambda req: requests.append((req.method, req.url)))
    page.set_default_timeout(6000)
    find = page.locator

    def layout():
        assert not errors, errors
        assert page.evaluate("document.documentElement.scrollWidth <= innerWidth"), page.url
        assert "undefined" not in find("#main").inner_text()

    def animated(selector):
        canvas = find(selector)
        canvas.scroll_into_view_if_needed()
        initial = canvas.evaluate("c => c.toDataURL()")
        page.wait_for_timeout(450)
        assert initial != canvas.evaluate("c => c.toDataURL()"), selector

    page.goto(url)
    animated("#solar-system")
    find("#solar-toggle").click()
    layout()
    find('#nav a[href="#natal"]').click()
    find("#birth-date").fill("12/03/1992")
    find("#birth-time").fill("1230")
    find("#city").fill("Gijón, España")
    find("#en").click()
    assert find("#birth-date").input_value() == "03/12/1992"
    assert find("#birth-time").input_value() == "12:30"
    assert find("html").get_attribute("lang") == "en"
    find("#es").click()
    find(".form-submit").click()
    animated("#wheel")
    find("#motion-end").click()
    signs = find(".common-signs").inner_text()
    assert all(s in signs for s in ["Piscis", "Géminis", "Cáncer"]), signs
    assert find(".method-grid button").count() == 4
    layout()
    find("#read-placidus").click()
    find("#print").wait_for()
    page.go_back()
    find("#read-combined").click()
    find(".blend-summary").wait_for()
    layout()
    page.evaluate("window.print = () => window.printRequested = true")
    find("#print").click()
    assert page.evaluate("window.printRequested")
    assert len(page.pdf(format="A4")) > 10000
    page.reload()
    assert find("#birth-date").input_value() == ""
    assert not page.context.cookies()
    assert page.evaluate("!localStorage.length && !sessionStorage.length")
    for key, prefix, fields in [
        ("numbers", "num", ["num-date"]),
        ("match", "match", ["match-a", "match-b"]),
        ("horoscopes", "horo", ["horo-date"]),
    ]:
        find(f'#nav a[href="#{key}"]').click()
        for field, date in zip(fields, ["12/03/1992", "16/09/1990"]):
            find("#" + field).fill(date)
        find(".form-submit").click()
        result = find(f"#{prefix}-result .result-body")
        result.wait_for()
        layout()
        if key == "horoscopes":
            results = set()
            for tab in find("[data-system]").all():
                tab.click()
                results.add(result.inner_text())
            assert len(results) == 5
    find("#account-link").click()
    find('#main a[href="#moment"]').first.click()
    find("#topic-7").click()
    layout()
    find("#about").click()
    page.wait_for_url("**/#about")
    layout()
    assert all(method == "GET" and dest.startswith(url) and not urlsplit(dest).query
               for method, dest in requests), requests
    page.close()
    print(f"OK Chromium {width}x{height}")


handler = partial(Static, directory=getenv("ASTRAL_PUBLIC_DIR", "public"))
with ThreadingHTTPServer(("127.0.0.1", 0), handler) as server, sync_playwright() as pw:
    Thread(target=server.serve_forever, daemon=True).start()
    browser = pw.chromium.launch(executable_path=which("chromium"))
    for size in [(1440, 900), (390, 844), (320, 568)]:
        exercise(browser, f"http://127.0.0.1:{server.server_port}/", *size)
    browser.close()
    server.shutdown()
