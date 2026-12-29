# plays every yard with the real rules, as fast as the machine can. python3 nrbot.py URL
import sys,json
from playwright.sync_api import sync_playwright
JS="""async n=>{const G=nr,I=G.I;await G.go(n);const W=G.W;let t=0,back=0,stuck=0,lx=0,lz=0,path=null,re=0;const real=I.poll;let X=0,Y=0;I.poll=()=>{I.anal=true;I.x=X;I.y=Y;};const t0=performance.now();let worst=0;while(t<240&&(!W.over||W.over<100)&&G.mode==='play'){const y=W.you;if((re-=1)<0){re=12;const g=W.left?W.parcels.filter(p=>!p.got).sort((a,b)=>Math.hypot(a.x-y.x,a.z-y.z)-Math.hypot(b.x-y.x,b.z-y.z))[0]:W.gate;path=G.N.route(y.x,y.z,g.x,g.z)||[[g.x,g.z]];path.push([g.x,g.z]);if(Math.hypot(y.x-lx,y.z-lz)<.12)stuck++;else stuck=0;lx=y.x;lz=y.z;if(stuck>3){back=55;stuck=0;}}
let p=path.find(q=>Math.hypot(q[0]-y.x,q[1]-y.z)>.75)||path[path.length-1],dx=p[0]-y.x,dz=p[1]-y.z;if(back>0){back--;dx=-Math.cos(y.c.a+.5);dz=-Math.sin(y.c.a+.5);}const l=Math.hypot(dx,dz)||1;dx/=l;dz/=l;const sx=dx-dz,sy=(dx+dz),m=Math.hypot(sx,sy)||1;X=sx/m;Y=sy/m/1.5;const q=1/Math.max(.67,Math.hypot(X,Y));X*=q;Y*=q;const a=performance.now();G.step(1/60);worst=Math.max(worst,performance.now()-a);t+=1/60;}
I.poll=real;return{n:n+1,won:!!W.won,time:+W.t.toFixed(0),hearts:W.hearts,parcels:W.want,left:W.left,people:W.folk.length,crates:W.crates.length,score:W.score,ms:+((performance.now()-t0)/(t*60)).toFixed(2),worst:+worst.toFixed(0),bad:W.crates.filter(c=>!isFinite(c.x)||c.y<-.5).length}}"""
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox','--mute-audio','--disable-gpu','--disable-software-rasterizer']);g=b.new_page(viewport={'width':900,'height':600});er=[];g.on('pageerror',lambda e:er.append(str(e)[:200]));g.goto(sys.argv[1]);g.wait_for_function('window.nr')
    for n in range(24):print(json.dumps(g.evaluate(JS,n)),flush=True)
    print('errors',er[:3]);b.close()
