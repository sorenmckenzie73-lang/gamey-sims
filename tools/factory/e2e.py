import threading,http.server,sys,os,json
from playwright.sync_api import sync_playwright
S=__import__('os').path.abspath(__import__('os').path.join(__import__('os').path.dirname(__import__('os').path.abspath(__file__)),'..','..'))
class Q(http.server.SimpleHTTPRequestHandler):
  def __init__(s,*a,**k):super().__init__(*a,directory=S,**k)
  def log_message(s,*a):pass
sv=http.server.ThreadingHTTPServer(('127.0.0.1',0),Q);threading.Thread(target=sv.serve_forever,daemon=True).start();U=f'http://127.0.0.1:{sv.server_port}/'
sl=sys.argv[1:] or sorted(f[:-5] for f in os.listdir(S+'/g'))
PLAY='''()=>{const z=zipUp;z.stop();document.querySelector('#gob').click();let r={ends:[],lose:0};for(let run=0;run<4;run++){window.PB=null;let g=0;const T0=performance.now();let lf=-1;for(let i=0;i<60*600;i++){z.step(1/60);const f=+document.querySelector('#fl').textContent;if(z.mode!=='play'){r.ends.push([z.mode,(i/60).toFixed(0)+'s',document.querySelector('#endh').textContent]);break;}lf=z.falls;if(z.b!==window.PB){window.PB=z.b;z.auto=new z.Bot(z.V.w,1);}if(performance.now()-T0>25000){r.ends.push(['slow',i]);break;}}r.falls=lf;r.best=z.best;if(z.mode==='end'&&document.querySelector('#endh').textContent==='You did it!')break;if(z.mode==='end')document.querySelector('[data-a=again]:not(#pause *)').click();}return r}'''
with sync_playwright() as p:
  b=p.chromium.launch(args=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader'])
  for s in sl:
    c=b.new_context(viewport={'width':900,'height':506});g=c.new_page();er=[];g.on('pageerror',lambda e:er.append(str(e)[:160]));g.on('console',lambda m:m.type=='error' and er.append(m.text[:160]));g.add_init_script('window.zipKeep=1');g.goto(U+s+'.html');g.wait_for_function('window.zipUp',timeout=60000)
    print(s,json.dumps(g.evaluate(PLAY)),er,flush=True);c.close()
  b.close()
