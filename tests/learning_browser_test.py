from playwright.sync_api import sync_playwright
from pathlib import Path
import http.server, threading, functools

root = Path(__file__).resolve().parents[1]
server = http.server.ThreadingHTTPServer(('127.0.0.1', 0), functools.partial(http.server.SimpleHTTPRequestHandler, directory=root))
threading.Thread(target=server.serve_forever, daemon=True).start()
base = f'http://127.0.0.1:{server.server_port}'
courses = {'gst': 10, 'income-tax': 8, 'complete-accounting': 8}

with sync_playwright() as p:
    browser = p.chromium.launch(headless=True, args=['--no-sandbox'])
    for width in (390, 1280):
        page = browser.new_page(viewport={'width':width,'height':850})
        errs = []
        page.on('pageerror', lambda e: errs.append(str(e)))
        assert page.goto(base + '/accounting-courses.html').ok
        assert page.locator('h1').count() == 1
        assert 'Practical Accounting Course' in page.locator('h1').inner_text()
        assert page.locator('header img').evaluate('(img) => img.complete && img.naturalWidth > 0')
        assert page.evaluate('document.documentElement.scrollWidth <= innerWidth')
        page.get_by_role('link', name='Start free study notes', exact=True).click()
        assert page.url.endswith('/learning.html?course=complete-accounting#study-notes')
        assert page.locator('.chapter').count() == courses['complete-accounting']
        for course, count in courses.items():
            page.locator(f'[data-course="{course}"]').click()
            assert page.locator('.chapter').count() == count
            for i in range(count):
                page.locator('.chapter').nth(i).click()
                assert page.locator('#lesson-title').inner_text()
                assert page.locator('#lesson-example').inner_text()
                page.locator('#quiz-options input').first.check()
                page.locator('#practice button').click()
                assert page.locator('#feedback').is_visible()
                assert page.locator('#feedback').inner_text().strip()
                page.locator('#complete').click()
                assert page.locator('#complete').is_disabled()
            assert f'{count} / {count}' in page.locator('#progress-text').inner_text()
            assert page.evaluate('document.documentElement.scrollWidth <= innerWidth')
        page.reload()
        assert '8 / 8' in page.locator('#progress-text').inner_text()
        for course, count in courses.items():
            page.locator(f'[data-course="{course}"]').click()
            assert f'{count} / {count}' in page.locator('#progress-text').inner_text()
        assert not errs, errs
        page.screenshot(path=str(root / f'test-{width}.png'), full_page=True)
        page.close()
    browser.close()
print('PASS: accounting landing page, logo, mobile/desktop layout, all 26 lessons, quiz feedback, progress persistence and no JS errors.')
