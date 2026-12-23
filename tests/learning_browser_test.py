from playwright.sync_api import sync_playwright
from pathlib import Path
import http.server,threading,functools
root=Path(__file__).resolve().parents[1]
server=http.server.ThreadingHTTPServer(('127.0.0.1',0),functools.partial(http.server.SimpleHTTPRequestHandler,directory=root))
threading.Thread(target=server.serve_forever,daemon=True).start()
with sync_playwright() as p:
 b=p.chromium.launch(headless=True,args=['--no-sandbox'])
 for width in (390,1280):
  page=b.new_page(viewport={'width':width,'height':850})
  errs=[]
  page.on('pageerror',lambda e:errs.append(str(e)))
  page.goto(f'http://127.0.0.1:{server.server_port}/learning.html')
  assert page.locator('.chapter').count()==5
  for course in ['gst','income-tax','complete-accounting']:
   page.locator(f'[data-course="{course}"]').click()
   for i in range(5):
    page.locator('.chapter').nth(i).click()
    assert page.locator('#lesson-title').inner_text()
    assert page.locator('#lesson-example').inner_text()
    page.locator('#quiz-options input').first.check()
    page.locator('#practice button').click()
    assert page.locator('#feedback').is_visible()
    page.locator('#complete').click()
   assert '5 / 5' in page.locator('#progress-text').inner_text()
   assert page.evaluate('document.documentElement.scrollWidth <= innerWidth')
  page.reload()
  assert '5 / 5' in page.locator('#progress-text').inner_text()
  assert not errs,errs
  page.screenshot(path=str(root/f'test-{width}.png'),full_page=True)
  page.close()
 b.close()
print('PASS: all 15 lessons, quiz responses, persistence, mobile and desktop layouts, no JS errors.')
