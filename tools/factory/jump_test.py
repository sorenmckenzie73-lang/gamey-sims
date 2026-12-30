exec(open('/tmp/nwb.py').read())
JS='''()=>new Promise(R=>{const z=zipUp,K=(t,c)=>dispatchEvent(new KeyboardEvent(t,{code:c,bubbles:true}));let n=0,j=0,dn=0,t0=performance.now(),land=0,mx=0,prev=null,jit=0;K('keydown','KeyW');
let fr=0;const f=()=>{fr++;const b=z.b,w=z.V.w;mx=Math.max(mx,b.lk);if(b.on)land++;else land=0;const o=w.route[b.lk],q=w.route[Math.min(b.lk+1,w.route.length-1)];
if(b.on&&land>4&&!dn&&(w.tower&&b.y<1||1)){const dx=q.x-b.x,dz=q.z-b.z,al=(b.x-o.x)*-Math.sin(o.a)+(b.z-o.z)*Math.cos(o.a);if(al>o.L*.18||z.CFG.auto||w.tower&&b.y<1&&Math.hypot(w.route[0].x-b.x,w.route[0].z-b.z)<5){K('keydown','Space');dn=1;j++;setTimeout(()=>{K('keyup','Space');dn=0},180)}}
if(performance.now()-t0<38000&&z.mode==='play')requestAnimationFrame(f);else R([b.lk,!!b.on,o.n,JSON.stringify(o.o),'al',((b.x-o.x)*-Math.sin(o.a)+(b.z-o.z)*Math.cos(o.a)).toFixed(2),'L',o.L.toFixed(1),'ac',((b.x-o.x)*Math.cos(o.a)+(b.z-o.z)*Math.sin(o.a)).toFixed(2),'v',b.vx.toFixed(1),b.vz.toFixed(1),'ix',b.ix.toFixed(2),b.iz.toFixed(2),'a',o.a.toFixed(2),'fps',(fr/38).toFixed(0),z.mode,'reached',mx,'of',w.route.length,'jumps',j,'falls',z.falls])};f();})'''
import sys
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--no-sandbox','--mute-audio'])
    for s in sys.argv[1].split():
        c=b.new_context(viewport={'width':480,'height':270});c.route('**/*',lambda r:r.abort());c.route(B+'**',h);g=c.new_page();er=[];g.on('pageerror',lambda e:er.append(str(e)[:160]));g.add_init_script("localStorage.setItem('gs-"+s+"-saw','1')")
        g.goto(B+s+'.html');g.wait_for_selector('#menu:not([hidden])',timeout=90000);g.evaluate("document.querySelector('#gob').click()");g.wait_for_timeout(700);print(s,g.evaluate(JS),er,flush=True);c.close()
