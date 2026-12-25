# Upright 1080x1920 clip of real play for TikTok, Shorts and Reels: promo.py slug out.mp4 [level] [seconds]
# The game's own clock is stepped one frame at a time, so the film is smooth however slow this computer is.
import sys,json,subprocess,base64,time
sl,out=sys.argv[1:3];lv=int(sys.argv[3]) if len(sys.argv)>3 else 2;SEC=float(sys.argv[4]) if len(sys.argv)>4 else 13;sys.argv=['x','--site','/home/claude/site'];sys.path.insert(0,'/home/claude/kit/game-studio/core')
from web import *
J=json.load(open(f'/home/claude/kit/game-studio/games/{sl}/game.json'));FPS=30
with sync_playwright() as p:
    b=chrome(p);g=b.new_context(viewport=dict(width=540,height=960),device_scale_factor=2,has_touch=True,is_mobile=True).new_page()
    g.add_init_script("window.__q=[];window.requestAnimationFrame=f=>(__q.push(f),__q.length);let N=1000;performance.now=()=>N;window.__step=ms=>{N+=ms;const q=__q;__q=[];q.forEach(f=>f(N))};window.kitSkip=1")
    g.goto(U+sl+'.html')
    for _ in range(400):
        if g.evaluate("window.__step(16);!!window.game"):break
        time.sleep(.05)
    g.evaluate("""([n,h,l])=>{GSPass.stop&&GSPass.stop();game.K.start(l);const s=document.createElement('style');s.textContent='#hud,.pill,#say,#coach,.pop{display:none!important}';document.head.append(s);document.querySelectorAll('body>*:not(#stage)').forEach(e=>{e.style&&(e.style.display='none')});const d=document.createElement('div');d.id='pr';d.style.cssText='position:fixed;left:0;right:0;top:78px;z-index:99;text-align:center;font-family:Poppins;padding:0 26px';d.innerHTML=`<div id="p1" style="font:800 46px/1.02 Poppins;letter-spacing:-.03em;color:#fff;text-shadow:0 3px 0 #0a0f2c,0 8px 20px #000c">${h}</div>`;document.body.append(d);const e=document.createElement('div');e.id='pe';e.style.cssText='position:fixed;inset:0;z-index:100;display:none;place-content:center;text-align:center;background:#060a22d9;font-family:Poppins;color:#fff';e.innerHTML=`<div style="font:800 76px/.95 Poppins;letter-spacing:-.04em;padding:0 20px 14px;background:linear-gradient(180deg,#fff 15%,var(--t1) 50%,var(--t2));-webkit-background-clip:text;color:transparent">${n}</div><div style="font:700 27px/1.3 Poppins;margin:14px 30px 34px">First minute free. Link in bio.</div><div style="display:flex;gap:12px;align-items:center;justify-content:center;font:800 32px Poppins"><img src="img/logo.svg" width="54">Gamey Sims</div>`;document.body.append(e);}""",[J['title'],J['hook'],lv])
    ff=subprocess.Popen(['ffmpeg','-v','error','-y','-f','image2pipe','-framerate',str(FPS),'-c:v','mjpeg','-i','-','-c:v','libx264','-preset','veryfast','-crf','19','-pix_fmt','yuv420p',out+'.tmp.mp4'],stdin=subprocess.PIPE);n=int(SEC*FPS);endAt=n-int(2.6*FPS)
    for i in range(n):
        g.evaluate("([i,end])=>{__step(1000/30);if(i<end)window.puz?.film?.(i/30);if(i===end){document.querySelector('#pe').style.display='grid';document.querySelector('#pr').style.display='none'}}",[i,endAt]);ff.stdin.write(g.screenshot(type='jpeg',quality=88))
    ff.stdin.close();ff.wait();b.close()
print('filmed',out)
