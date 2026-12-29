# The glitch hunter. Watches everything that moves, every picture, and names what's wrong. python3 glitch.py URL seconds [javascript to run first] ; the game must offer window.probe() and window.solidAt(x,y)
import sys,json
from playwright.sync_api import sync_playwright
JS=r"""(secs)=>new Promise(done=>{const R={watched:0,pictures:0,backwards:{},jump:{},snap:{},shake:{},wall:{},overlap:{},frozen:{},bad:{},slow:0,ex:{}},L=new Map(),t0=performance.now();let last=t0;
const hit=(k,o,m)=>{R[k][o.kind]=(R[k][o.kind]||0)+1;(R.ex[k]=R.ex[k]||[]).length<4&&R.ex[k].push(m);};
(function f(now){now=performance.now();const dt=now-last;last=now;if(dt>34)R.slow++;R.pictures++;const A=probe(),seen=new Set();
for(const o of A){seen.add(o.id);if(!isFinite(o.x+o.y+o.a)){hit('bad',o,[o.id]);continue;}const q=L.get(o.id);if(q){R.watched++;const dx=o.x-q.x,dy=o.y-q.y,d=Math.hypot(dx,dy),n=Math.max(1,dt/16.7);let s=Math.abs(o.a-q.a)%(2*Math.PI);if(s>Math.PI)s=2*Math.PI-s;
if(d>.006*n&&!o.you&&!o.pushed){const m=(dx*Math.cos(o.a)+dy*Math.sin(o.a))/d;q.b=m<-.2?(q.b||0)+1:0;if(q.b===4)hit('backwards',o,[o.id,+m.toFixed(2)]);}
if(d>.35*n&&d<9)hit('jump',o,[o.id,+d.toFixed(2)]);if(s>.7*n&&!o.you&&!o.pushed&&o.kind!=='person')hit('snap',o,[o.id,+s.toFixed(2)]);
if(d>.004&&q.d>.004){const u=(dx*q.dx+dy*q.dy)/(d*q.d);q.k=u<-.3?(q.k||0)+1:Math.max(0,(q.k||0)-.05);if(q.k>6){hit('shake',o,[o.id]);q.k=0;}}
if(d<.0005&&o.ai&&!o.pushed){q.st=(q.st||0)+dt;if(q.st>25000&&!q.fz){q.fz=1;hit('frozen',o,[o.id,+o.x.toFixed(1),+o.y.toFixed(1)]);}}else if(d>.002)q.st=0;
q.x=o.x;q.y=o.y;q.a=o.a;q.dx=dx;q.dy=dy;q.d=d;}else L.set(o.id,{x:o.x,y:o.y,a:o.a,d:0});
const e=L.get(o.id);if(solidAt(o.x,o.y)){e.w=(e.w||0)+1;if(e.w===10)hit('wall',o,[o.id,+o.x.toFixed(1),+o.y.toFixed(1)]);}else e.w=0;}
const C=A.filter(o=>o.len);for(let i=0;i<C.length;i++)for(let j=i+1;j<C.length;j++){const a=C[i],b=C[j];if(Math.abs(a.x-b.x)<1.5&&Math.abs(a.y-b.y)<1.5){let m=9;for(const p of[-.35,0,.35])for(const q of[-.35,0,.35])m=Math.min(m,Math.hypot(a.x+Math.cos(a.a)*a.len*p-b.x-Math.cos(b.a)*b.len*q,a.y+Math.sin(a.a)*a.len*p-b.y-Math.sin(b.a)*b.len*q));const e=L.get(a.id),k='o'+b.id;if(m<.24){e[k]=(e[k]||0)+1;if(e[k]===12)hit('overlap',a,[a.id,b.id,+m.toFixed(2)]);}else e[k]=0;}}
for(const k of L.keys())if(!seen.has(k))L.delete(k);performance.now()-t0<secs*1000?requestAnimationFrame(f):done(R);})();})"""
def hunt(url,secs=60,first=None,w=1280,h=720):
    with sync_playwright() as p:
        b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox','--mute-audio','--disable-gpu','--disable-software-rasterizer']);g=b.new_page(viewport={'width':w,'height':h});er=[];g.on('pageerror',lambda e:er.append(str(e)[:200]));g.goto(url);g.wait_for_function('window.probe',timeout=40000);g.wait_for_timeout(1500)
        if first:g.evaluate(first)
        r=g.evaluate(JS,secs);r['errors']=er[:5];b.close();return r
if __name__=='__main__':
    r=hunt(sys.argv[1],float(sys.argv[2]),sys.argv[3] if len(sys.argv)>3 else None);bad=0
    for k in('backwards','jump','snap','shake','wall','overlap','frozen','bad'):
        n=sum(r[k].values());bad+=n;print(f"{k:10}{n:5}  {r[k] or ''} {json.dumps(r['ex'].get(k,''))[:230] if n else ''}")
    print('slow pictures',r['slow'],'of',r['pictures'],'| looks taken',r['watched'],'| errors',r['errors']);print('GLITCHES',bad)
