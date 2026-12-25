# screenshots at chosen moments: cap.py slug level ticks[,ticks..] out.jpg
import sys;sl,lv,tk,out=sys.argv[1:5];sys.argv=['x','--site','/home/claude/site'];sys.path.insert(0,'/home/claude/kit/game-studio/core')
from web import *;import subprocess
with sync_playwright() as p:
    b=chrome(p);o=[]
    for n,(w,h) in enumerate([(1280,680),(390,800),(844,390)]):
        g=b.new_context(viewport={'width':w,'height':h},has_touch=n>0,is_mobile=n>0).new_page();g.on('pageerror',lambda e:print('ERR',str(e)[:200]));g.goto(U+sl+'.html');g.wait_for_function('!!window.game');g.evaluate("([l])=>{window.kitSkip=1;game.K.start(l)}",[int(lv)])
        for i,t in enumerate(tk.split(',')):g.evaluate(f"game.robot={{s:1,seed:3}};game.tick({t});game.robot=null");g.wait_for_timeout(130);f=f'/tmp/cp{n}{i}.png';g.screenshot(path=f);o.append(f)
    b.close();k=len(tk.split(','))
    for n,W in enumerate((620,310,620)):subprocess.run(['montage',*o[n*k:n*k+k],'-tile',f'{min(k,3 if n!=1 else 6)}x','-geometry',f'{W}x+3+3',f'/tmp/cq{n}.png'])
    subprocess.run(['convert','/tmp/cq0.png','/tmp/cq1.png','/tmp/cq2.png','-append','-quality','87',out])
