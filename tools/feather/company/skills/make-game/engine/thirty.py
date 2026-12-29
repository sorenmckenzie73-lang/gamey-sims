# 30 robot players on the real site page, each with a different device, habit and bit of bad luck. python3 thirty.py URL SLUG
import sys,random,json
from concurrent.futures import ThreadPoolExecutor
from playwright.sync_api import sync_playwright
U,G=sys.argv[1],sys.argv[2];DEV=[('phone',390,844,1),('phone sideways',844,390,1),('tablet',820,1180,1),('computer',1366,768,0),('big computer',1920,1080,0)]
LUCK=['nothing','storage off','damaged save','storage full','screen turned','keys mashed','tab hidden','closed and back','slow machine','free minute ends']
def play(n):
    d,w,h,t=DEV[n%5];luck=LUCK[n%10] if n<20 else LUCK[(n*7+3)%10];R=random.Random(n);bad=[]
    with sync_playwright() as p:
        b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox','--mute-audio','--disable-gpu','--disable-software-rasterizer']);c=b.new_context(viewport={'width':w,'height':h},has_touch=bool(t),is_mobile=bool(t));g=c.new_page();g.on('pageerror',lambda e:bad.append('error '+str(e)[:120]))
        if luck=='storage off':g.add_init_script("Object.defineProperty(window,'localStorage',{get(){throw new Error('off')}})")
        if luck=='storage full':g.add_init_script("Storage.prototype.setItem=function(){throw new DOMException('full','QuotaExceededError')}")
        if luck=='damaged save':g.add_init_script(f"if(!sessionStorage.x){{sessionStorage.x=1;localStorage.setItem('gs-{G}','{{\"cash\":\"lots\",\"got\":5,\"lv\":\"x\"')}}")
        if luck=='free minute ends':g.add_init_script(f"if(!sessionStorage.y){{sessionStorage.y=1;localStorage.setItem('gs-min-{G}','55')}}")
        if luck=='slow machine':c.new_cdp_session(g).send('Emulation.setCPUThrottlingRate',{'rate':5})
        try:
            g.goto(U);g.wait_for_function('window.town||window.fp',timeout=60000);g.wait_for_timeout(1200)
            A='(window.town||window.fp)'
            def go():
                g.evaluate("[...document.querySelectorAll('#menu button.go')][0]?.click()");g.wait_for_timeout(500)
            go()
            if g.evaluate(A+'.mode')!='play':bad.append('did not start: '+str(g.evaluate(A+'.mode')))
            keys=['ArrowUp','ArrowLeft','ArrowRight','ArrowDown','KeyE','Space','KeyW'];p0=g.evaluate(f'[{A}.P.x,{A}.P.y]')
            for i in range(9):
                if t and luck!='keys mashed':
                    x,y=w*.25,h*.7;s=c.new_cdp_session(g);s.send('Input.dispatchTouchEvent',{'type':'touchStart','touchPoints':[{'x':x,'y':y}]});a=R.random()*6.28
                    import math
                    for k in range(1,6):s.send('Input.dispatchTouchEvent',{'type':'touchMove','touchPoints':[{'x':x+math.cos(a)*k*9,'y':y+math.sin(a)*k*9}]});g.wait_for_timeout(120)
                    s.send('Input.dispatchTouchEvent',{'type':'touchEnd','touchPoints':[]})
                    q=g.query_selector('.fx-use,.fx-throw,.fx-fire')
                    if q and q.is_visible():q.dispatch_event('pointerdown');g.wait_for_timeout(60);q.dispatch_event('pointerup')
                else:
                    k=R.choice(keys);g.keyboard.down(k);g.wait_for_timeout(600);g.keyboard.up(k)
                    if luck=='keys mashed':
                        for k in R.sample(keys+['Escape','KeyM','KeyR','KeyH'],6):g.keyboard.press(k)
                if i==4 and luck=='screen turned':g.set_viewport_size({'width':h,'height':w})
                if i==4 and luck=='tab hidden':g.evaluate("Object.defineProperty(document,'hidden',{value:true,configurable:true});document.dispatchEvent(new Event('visibilitychange'))");g.wait_for_timeout(400);g.evaluate("Object.defineProperty(document,'hidden',{value:false,configurable:true});document.dispatchEvent(new Event('visibilitychange'))");go()
            p1=g.evaluate(f'[{A}.P.x,{A}.P.y]')
            if luck!='keys mashed' and abs(p0[0]-p1[0])+abs(p0[1]-p1[1])<.02:bad.append('did not move')
            if not all(isinstance(v,(int,float)) and v==v for v in p1):bad.append('broken numbers')
            o=g.evaluate("[document.documentElement.scrollWidth>innerWidth+1,...[...document.querySelectorAll('#hud>*,.fx-b')].filter(e=>e.offsetParent!==null||getComputedStyle(e).position==='fixed'&&getComputedStyle(e).display!=='none').filter(e=>{const r=e.getBoundingClientRect();return r.width&&(r.left<-1||r.right>innerWidth+1||r.top<-1||r.bottom>innerHeight+1)}).map(e=>e.id||e.className)]")
            if o[0] or len(o)>1:bad.append('off the screen '+str(o))
            if luck=='free minute ends':
                g.wait_for_timeout(16000)
                for _ in range(10):
                    if g.evaluate('GSPass.held'):break
                    if g.evaluate(A+'.mode')!='play':go()
                    g.wait_for_timeout(1500)
                if not g.evaluate('GSPass.held'):bad.append('free minute never ended, '+str(g.evaluate(A+'.mode')))
                elif g.evaluate(A+'.mode')=='play':bad.append('still playing behind the pass box')
            if luck in('nothing','closed and back','damaged save') :
                g.evaluate(f"(()=>{{const k='gs-{G}',s=JSON.parse(localStorage.getItem(k)||'{{}}');s.{'cash=123' if G=='sunny-side' else 'lv=7'};localStorage.setItem(k,JSON.stringify(s))}})()") if False else None
                a=g.evaluate(f"localStorage.getItem('gs-{G}')");g.reload();g.wait_for_function('window.town||window.fp',timeout=60000);g.wait_for_timeout(900);z=g.evaluate(f"localStorage.getItem('gs-{G}')")
                if not a or not z:bad.append('nothing saved')
                go()
                if g.evaluate(A+'.mode')!='play':bad.append('would not start again')
            if n in(0,1,2,3):g.screenshot(path=f'/tmp/30_{G}_{n}.png')
        except Exception as e:bad.append('stopped '+str(e)[:160])
        b.close()
    return n,d,luck,bad
f=0
with ThreadPoolExecutor(2) as ex:
    for n,d,l,b in ex.map(play,range(30)):
        if b:f+=1;print(n,d,'|',l,'|',b,flush=True)
print(G,'passed',30-f,'failed',f)
