import sys
from playwright.sync_api import sync_playwright
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox','--mute-audio','--disable-gpu','--disable-software-rasterizer']);g=b.new_page(viewport={'width':1280,'height':720});er=[];g.on('pageerror',lambda e:er.append(str(e)[:300]))
    g.goto(sys.argv[1]);g.wait_for_function("window.town");g.evaluate("window.__h={n:0,m:0,far:0};setInterval(()=>{const A=town.cars.filter(c=>c.ai);__h.n+=A.length;__h.m+=A.filter(c=>c.v>.3).length;for(const c of A)if(!town.road(c.x/2|0,c.y/2|0))__h.far++},500)")
    for i in range(6):g.wait_for_timeout(10000);print(g.evaluate("[(__h.m/__h.n).toFixed(2),__h.far,Math.max(...town.cars.filter(c=>c.ai).map(c=>c.stuck)).toFixed(1),town.folk.filter(p=>town.W.solid(p.x,p.y)).length,town.F.fps,town.F.slow]"),flush=True);g.evaluate("__h.n=__h.m=__h.far=0")
    g.screenshot(path='/tmp/s.png');print(er[:3]);b.close()
