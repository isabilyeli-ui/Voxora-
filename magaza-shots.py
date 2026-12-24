# Mağaza ekran görüntüleri: www/ klasörünü açar, www/store/*.png yazar
import functools, http.server, os, socketserver, threading
from playwright.sync_api import sync_playwright
class Q(http.server.SimpleHTTPRequestHandler):
    def log_message(self, *a): pass
socketserver.ThreadingTCPServer.allow_reuse_address = True
s = socketserver.ThreadingTCPServer(('127.0.0.1', 8766), functools.partial(Q, directory='www'))
threading.Thread(target=s.serve_forever, daemon=True).start()
os.makedirs('www/store', exist_ok=True)
def shot(pg, n, ms=6000):
    pg.wait_for_timeout(ms); pg.screenshot(path='www/store/%s.png' % n)
def tik(pg, sel):
    try: pg.locator(sel).first.click(timeout=4000)
    except Exception as e: print('yok:', sel)
with sync_playwright() as p:
    b = p.chromium.launch(args=['--autoplay-policy=no-user-gesture-required'])
    pg = b.new_page(viewport={'width': 1920, 'height': 1080}, locale='tr-TR', timezone_id='Europe/Istanbul')
    pg.add_init_script('window.VX_STORE=1')
    pg.goto('http://127.0.0.1:8766/index.html?tv=1', wait_until='domcontentloaded')
    pg.wait_for_timeout(8000); tik(pg, 'text=Şimdilik geç')
    shot(pg, 's1', 3000)
    tik(pg, '#xWel [data-b=h]'); shot(pg, 's2', 8000)
    tik(pg, '.x-rail .ri[data-i="3"]'); shot(pg, 's3', 8000)
    pg.close(); pg = b.new_page(viewport={'width': 1920, 'height': 1080}, locale='tr-TR', timezone_id='Europe/Istanbul'); pg.add_init_script('window.VX_STORE=1')
    pg.goto('http://127.0.0.1:8766/index.html?tv=1', wait_until='domcontentloaded')
    pg.wait_for_timeout(8000); tik(pg, 'text=Şimdilik geç'); pg.wait_for_timeout(2000); tik(pg, '#xWel [data-b=h]'); pg.wait_for_timeout(5000); tik(pg, '.x-rail .ri[data-i="5"]'); shot(pg, 's4', 8000)
s.shutdown()
