# shared by the test tools: a browser and a tiny local server
import os,sys,glob,threading,functools,http.server,socketserver
from playwright.sync_api import sync_playwright
R=os.path.dirname(os.path.dirname(os.path.abspath(__file__)))+'/'
def arg(n,d=None):return sys.argv[sys.argv.index(n)+1] if n in sys.argv else d
SITE=arg('--site');ROOT=os.path.expanduser(SITE) if SITE else R+'out'
class H(http.server.SimpleHTTPRequestHandler):
    def log_message(self,*a):pass
class S(socketserver.ThreadingMixIn,http.server.HTTPServer):
    daemon_threads=True
    def handle_error(self,*a):pass
srv=S(('127.0.0.1',0),functools.partial(H,directory=ROOT));threading.Thread(target=srv.serve_forever,daemon=True).start();U=f'http://127.0.0.1:{srv.server_port}/'
def chrome(p):
    exe=next((e for e in ['/usr/bin/google-chrome','/usr/bin/chromium','/usr/bin/chromium-browser']+sorted(glob.glob('/opt/pw-browsers/chromium*/chrome-linux*/chrome')) if os.path.exists(e)),None);k=dict(args=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--no-sandbox','--autoplay-policy=no-user-gesture-required'])
    try:return p.chromium.launch(**k)
    except Exception:return p.chromium.launch(executable_path=exe,**k)
