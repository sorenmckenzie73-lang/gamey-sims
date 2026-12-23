import http.server,threading,functools,json,base64,glob
from playwright.sync_api import sync_playwright
class H(http.server.SimpleHTTPRequestHandler):
    def __init__(s,*a,**k):super().__init__(*a,directory='/tmp/pk',**k)
    def log_message(s,*a):pass
s=http.server.ThreadingHTTPServer(('127.0.0.1',8767),H);threading.Thread(target=s.serve_forever,daemon=True).start()
ST=json.load(open('/tmp/pk/list.json'))
with sync_playwright() as p:
    b=p.chromium.launch(args=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']);g=b.new_page();g.on('console',lambda m:'404' in m.text or print(m.text[:160]));g.goto('http://127.0.0.1:8767/bake.html');g.wait_for_function('!!window.bakeAll');j=json.loads(g.evaluate('s=>bakeAll(s)',ST));n=g.evaluate('BIN.length');d=b''.join(base64.b64decode(g.evaluate('([a,b])=>part(a,b)',[i,min(n,i+3000000)])) for i in range(0,n,3000000))
    open('/home/claude/fac/plot/plot.bin','wb').write(d);import os;os.makedirs('/home/claude/fac/plot/tex',exist_ok=True)
    for k,v in j.pop('tex').items():open(f'/home/claude/fac/plot/tex/{k}.png','wb').write(base64.b64decode(v.split(',')[1]))
    json.dump(j,open('/home/claude/fac/plot/plot.json','w'),separators=(',',':'));print(len(d)//1024,'KB',{k:(v['n'],v['rows'],v['clips']) for k,v in j['kinds'].items()});print(len(j['st']),'static');b.close()
