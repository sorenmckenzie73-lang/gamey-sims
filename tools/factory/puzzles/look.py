# quick look at many games side by side: look.py level slug...
import sys;sys.path.insert(0,'/home/claude/kit/game-studio/core');lv=sys.argv[1];sl=sys.argv[2:];sys.argv=['x','--site','/home/claude/site']
from web import *;import subprocess
with sync_playwright() as p:
    b=chrome(p);out=[]
    for s in sl:
        for n,(w,h) in {'d':(1200,640),'p':(390,780)}.items():
            g=b.new_context(viewport={'width':w,'height':h},has_touch=n=='p',is_mobile=n=='p').new_page();g.on('pageerror',lambda e:print(s,'ERR',str(e)[:200]));g.on('console',lambda m:m.type=='error' and 'ERR_' not in m.text and 'workers' not in m.text and print(s,m.text[:200]));g.goto(U+s+'.html');g.wait_for_function('!!window.game',timeout=60000);g.wait_for_timeout(300)
            if n=='d':g.screenshot(path=f'/tmp/lk_{s}m.png');out.append(f'/tmp/lk_{s}m.png')
            g.evaluate("([l])=>{window.kitSkip=1;game.K.start(l)}",[int(lv)]);g.evaluate("game.robot={s:.97,seed:3};game.tick(%d);game.robot=null"%(80));g.wait_for_timeout(400);g.screenshot(path=f'/tmp/lk_{s}{n}.png');out.append(f'/tmp/lk_{s}{n}.png');g.close()
    b.close()
subprocess.run(['montage',*out,'-tile','6x','-geometry','x400+3+3','-quality','88','/tmp/look.jpg'])
