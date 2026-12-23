#!/usr/bin/env python3
"""Look at a game before anyone else does.  python3 core/shots.py light-work [--level 4] [--site DIR]
Writes /tmp/shots_<slug>.jpg: menu, how to play, play, robot playing, pause and end, on a computer, a phone and a sideways phone."""
import sys,subprocess
from web import *
sl=sys.argv[1];lv=arg('--level','0')
with sync_playwright() as p:
    b=chrome(p);out=[]
    for n,(w,h) in {'d':(1366,633),'p':(390,844),'l':(844,390)}.items():
        g=b.new_context(viewport={'width':w,'height':h},has_touch=n!='d',is_mobile=n!='d').new_page();g.on('pageerror',lambda e:print('PAGE ERROR',str(e)[:300]));g.goto(U+sl+'.html');g.wait_for_function('!!window.game',timeout=60000);g.wait_for_timeout(600);k=0
        def P():
            global k;f=f'/tmp/sh_{sl}_{n}{k}.png';g.screenshot(path=f);out.append(f);k+=1
        P();g.evaluate("game.K.act('how')");g.wait_for_timeout(150);P();g.evaluate("game.K.menu()");g.evaluate("([l])=>{window.kitSkip=1;game.K.start(l)}",[int(lv)]);g.wait_for_timeout(900);P()
        if g.evaluate("game.K.cardOpen()"):g.evaluate("document.querySelector('#card').hidden=true")
        g.wait_for_timeout(300);P();g.evaluate("game.robot={s:.9,seed:3};game.tick(200)");g.wait_for_timeout(300);P();g.evaluate("game.robot=null;if(game.mode!=='play'){game.K.menu();game.K.start(+'%s');document.querySelector('#card').hidden=true}game.K.pause()"%lv);g.wait_for_timeout(200);P();g.evaluate("game.K.act('resume');game.robot={s:1,seed:3};for(let i=0;i<120&&game.mode==='play';i++)game.tick(120)");g.wait_for_timeout(1900);P();g.close()
    b.close()
D,Q,L=out[:7],out[7:14],out[14:]
subprocess.run(['montage',*D,'-tile','3x','-geometry','620x+3+3','/tmp/_a.png']);subprocess.run(['montage',*Q,'-tile','7x','-geometry','266x+3+3','/tmp/_b.png']);subprocess.run(['montage',*L,'-tile','4x','-geometry','464x+3+3','/tmp/_c.png']);subprocess.run(['convert','/tmp/_a.png','/tmp/_b.png','/tmp/_c.png','-append','-quality','88',f'/tmp/shots_{sl}.jpg']);print(f'/tmp/shots_{sl}.jpg')
