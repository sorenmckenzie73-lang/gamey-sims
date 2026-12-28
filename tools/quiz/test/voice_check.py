# plays each game with Volt talking, in real time, and logs every line that's cut short, any two at once, and any question that has a recording and wasn't read
import asyncio,sys,json; sys.path.insert(0,'/tmp'); import qt; qt.SLOW=3; from qt import page; from playwright.async_api import async_playwright
DB=open('db.json').read(); BOT=open('robot.js').read(); L=open('lists.json').read()
SPY="""(()=>{const A=window.AU={log:[],cut:[],two:0,on:0};const p=HTMLMediaElement.prototype,pl=p.play,pa=p.pause;p.play=function(){const me=this;for(const o of(A.all??=[]))if(o!==me&&!o.ended&&!o.paused)A.two++;A.all.push(me);me.__t=performance.now();A.log.push(this.src.split('/').pop().slice(0,-4));this.addEventListener('ended',()=>{if(!me.__d){me.__d=1;}},{once:true});return pl.call(this)};p.pause=function(){if(!this.__d&&this.__t){this.__d=1;if(!this.ended&&!(this.currentTime>=this.duration-.12))A.cut.push([this.src.split('/').pop(),+this.currentTime.toFixed(2),+(this.duration||0).toFixed(2)]);}return pa.call(this)};})()"""
WATCH="""setInterval(()=>{const q=document.querySelector('.q-stage .q-q,.wy-p.in p,.wa-c .new,.nl-w h2,.ol-i.new b');if(!q||q.closest('[hidden]'))return;const t=q.textContent.trim();(window.QS??=new Set()).add(t)},120)"""
async def one(b,s,i,every):
    g=await page(b,s,1280,800); await g.evaluate(SPY); await g.evaluate(f"()=>{{GSQ.D.taught=1;GSQ.start({i})}}"); await g.evaluate(WATCH); await g.evaluate(f"()=>{{window.DB={DB};window.R0={{skill:.8,lists:{L},fast:0,every:{every}}};{BOT}}}")
    for k in range(150):
        await g.wait_for_timeout(1000)
        if await g.evaluate('R.done!=null'): break
    r=await g.evaluate("""()=>{const v=new Set(GSQ.G.voiced),st=t=>t.replace(/’/g,"'"),miss=[];let n=0,no=0;for(const t of window.QS||[]){const id=[t,st(t)].map(x=>Volt.id(x)).find(x=>v.has(x));if(!id){no++;continue;}n++;if(!AU.log.includes(id))miss.push(t);}return{done:R.done,cut:AU.cut,two:AU.two,shown:n,unrecorded:no,notread:miss,lines:AU.log.length}}"""); r['er']=g.er
    print(s,every,json.dumps(r,ensure_ascii=False)[:700],flush=True); await g.context.close()
async def go():
  async with async_playwright() as p:
    b=await p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox','--autoplay-policy=no-user-gesture-required','--mute-audio','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist'])
    sem=asyncio.Semaphore(3)
    async def j(s,i,e):
        async with sem:
            try: await one(b,s,i,e)
            except Exception as x: print(s,'ERR',str(x)[:200])
    await asyncio.gather(*[j(s,2,e) for s in(sys.argv[1].split(',')) for e in map(int,(sys.argv[2] if len(sys.argv)>2 else '900,2500').split(','))]); await b.close()
asyncio.run(go())
