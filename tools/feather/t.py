import sys,time
from playwright.sync_api import sync_playwright
import re
URL=sys.argv[1];OUT=sys.argv[2];NOGPU=['--no-sandbox','--mute-audio','--disable-gpu','--disable-software-rasterizer','--autoplay-policy=no-user-gesture-required']
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=NOGPU);g=b.new_page(viewport={'width':1366,'height':768});er=[]
    g.on('pageerror',lambda e:er.append(str(e)[:300]));g.on('response',lambda r:r.status>399 and er.append(r.url))
    t=time.time();g.goto(URL+'?perf');
    try: g.wait_for_function("window.town",timeout=25000)
    except Exception: print("ERR",er);raise SystemExit
    print('ready',round(time.time()-t,2));g.wait_for_timeout(1500);g.screenshot(path=OUT+'1.png')
    print(g.evaluate("[town.cars.length,town.folk.length,town.boards.map(b=>b.j.id+'@'+b.n),town.drops.length]"))
    g.keyboard.down('d');g.wait_for_timeout(1500);g.keyboard.up('d');g.wait_for_timeout(200)
    g.evaluate("(()=>{const T=town,c=T.cars.find(c=>c.parked&&!c.lock);T.P.x=c.x;T.P.y=c.y;T.getIn(c)})()");g.keyboard.down('w');g.wait_for_timeout(2500);g.keyboard.down('a');g.wait_for_timeout(800);g.keyboard.up('a');g.screenshot(path=OUT+'2.png');g.keyboard.up('w')
    print(g.evaluate("[town.F.fps,town.F.ms,town.F.q,town.P.x,town.P.y,town.P.v,town.cars.filter(c=>c.ai&&c.v<.1).length]"))
    g.evaluate("town.start(town.boards.find(b=>b.j.id=='pizza').j)");g.wait_for_timeout(2500);g.screenshot(path=OUT+'3.png')
    # finish the job by teleport
    for i in range(6):
        g.evaluate("town.job&&(town.P.car.x=town.job.L[town.job.i].x,town.P.car.y=town.job.L[town.job.i].y,town.P.car.vx=town.P.car.vy=0)");g.wait_for_timeout(350)
    g.wait_for_timeout(500);g.screenshot(path=OUT+'4.png');print(g.evaluate("[town.job,town.sv]"))
    g.keyboard.press('Escape');g.wait_for_timeout(500);g.click('[data-a=shop]');g.wait_for_timeout(300);g.screenshot(path=OUT+'5.png');print('ERR',er[:6]);b.close()
