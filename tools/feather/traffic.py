# is the traffic flowing? python3 traffic.py URL seconds: speed, share of time stopped, longest wait, and anyone stuck over 10 seconds and why
import sys,json
from playwright.sync_api import sync_playwright
u,secs=sys.argv[1],int(sys.argv[2]);pl=sys.argv[3] if len(sys.argv)>3 else 'walk'
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox','--mute-audio','--disable-gpu','--disable-software-rasterizer']);g=b.new_page(viewport={'width':1366,'height':768});g.add_init_script("Object.defineProperty(navigator,'hardwareConcurrency',{get:()=>8})")
    er=[];g.on('pageerror',lambda e:er.append(str(e)[:150]));g.goto(u);g.wait_for_function("window.town");g.wait_for_timeout(1500)
    if pl!='walk':g.evaluate(pl)
    g.evaluate("""()=>{const T=town;window.J={n:0,v:0,stop:0,wait:{},max:0,q:0,over10:0,ep:[]};let l=performance.now();setInterval(()=>{const C=T.cars.filter(c=>c.ai);J.n++;let s=0;const dt=(performance.now()-l)/1e3;l=performance.now();for(const c of C){J.v+=c.v/C.length;if(c.v<.1){s++;c._w=(c._w||0)+dt;if(c._w>10&&!c._f){c._f=1;J.over10++;J.ep.push([c.k,+c.x.toFixed(1),+c.y.toFixed(1),c.dbg])}J.max=Math.max(J.max,c._w)}else{c._w=0;c._f=0}}J.stop+=s/C.length;J.q=Math.max(J.q,s)},200)}""")
    for i in range(secs//20):
        g.wait_for_timeout(20000)
        if i%2==0:g.screenshot(path=f'/tmp/tr{i}.png')
    r=g.evaluate("({cars:town.cars.filter(c=>c.ai).length,all:town.cars.length,avgv:+(J.v/J.n).toFixed(2),stopped:+(J.stop/J.n).toFixed(2),longest:+J.max.toFixed(1),over10:J.over10,most:J.q,ep:J.ep.slice(0,16)})");print(json.dumps(r));print('ERRORS',len(er),er[:1]) if er else None;b.close()
