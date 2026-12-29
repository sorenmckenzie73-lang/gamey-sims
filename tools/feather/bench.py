import sys,time,json
from playwright.sync_api import sync_playwright
JS="""()=>new Promise(r=>{const t=[];let l=performance.now(),s=l;(function f(n){t.push(n-l);l=n;n-s<6000?requestAnimationFrame(f):r(t.slice(5))})(l)})"""
def run(url,w,h,thr,act=None,wait=5):
    with sync_playwright() as p:
        b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox','--mute-audio','--disable-gpu']+(['--disable-software-rasterizer'] if NOSW else ['--enable-unsafe-swiftshader']))
        g=b.new_page(viewport={'width':w,'height':h});g.goto(url);g.wait_for_timeout(wait*1000)
        c=g.context.new_cdp_session(g);c.send('Emulation.setCPUThrottlingRate',{'rate':thr})
        if act:
            try: act(g)
            except Exception as e: print('act',str(e)[:100])
        t=sorted(g.evaluate(JS));g.screenshot(path=f'/home/claude/wv/b_{url.split("/")[-1][:20]}.png');b.close()
        n=len(t);return dict(fps=round(1000*n/sum(t),1),median=round(t[n//2],1),p99=round(t[int(n*.99)],1),worst=round(t[-1],1))
NOSW=False
if __name__=='__main__':
    def play(g):
        g.evaluate("[...document.querySelectorAll('button')].filter(b=>b.offsetParent&&/play|start/i.test(b.innerText))[0]?.click()");g.wait_for_timeout(2500)
    for s in ['top-floor','goose-on-the-loose','fact-or-fib','odd-socks']:
        print(s,run(f'http://127.0.0.1:8155/{s}.html',1280,720,1,play),flush=True)
