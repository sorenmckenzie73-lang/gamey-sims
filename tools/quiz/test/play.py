# python3 play.py SLUG [n]   robots play: every kind of player on every level
import sys,json,asyncio,random,time
sys.path.insert(0,'/tmp/q6'); import qt; qt.SLOW=5; from qt import page; from playwright.async_api import async_playwright
DB=open('db.json').read(); BOT=open('robot.js').read(); SIZES=[(1280,800,0),(390,844,1),(844,390,1),(768,1024,1),(360,640,1),(1920,1080,0)]
async def lists(g):
    return await g.evaluate("()=>null")
async def one(b,slug,i,skill,size,opts=''):
    w,h,t=size; g=await page(b,slug,w,h,touch=bool(t)); t0=time.time()
    try:
        await g.evaluate(f"()=>{{GSQ.D.taught={0 if 'teach' in opts else 1};GSQ.D.hush={0 if 'voice' in opts else 1};GSQ.V.mute(!!GSQ.D.hush);GSQ.start({i});}}")
        L=json.dumps(LISTS)
        inj=f"()=>{{window.DB={DB};window.R0={{skill:{skill},lists:{L},fast:{0 if 'voice' in opts else 1}}};{BOT}}}"
        await g.evaluate(inj); n=0
        while time.time()-t0<LIM:
            await g.wait_for_timeout(250); n+=1
            if await g.evaluate('window.R&&R.done!=null'): break
            if 'reload' in opts and n in(2,5,9): 
                await g.evaluate('GSQ.live()&&GSQ.run.keep()'); await g.reload(); await g.wait_for_function('window.GSQ',timeout=9000)
                r=await g.evaluate('GSQ.D.run&&GSQ.D.run.i'); 
                await g.evaluate(f"GSQ.V.mute(true);GSQ.start({i})"); await g.evaluate(inj)
        r=await g.evaluate('({done:R.done,bad:R.bad,acts:R.acts,unk:Object.keys(R.unknown).slice(0,5),txt:document.querySelector(".q-box h2")?.innerText+" / "+document.querySelector(".q-big")?.innerText,stage:document.querySelector(".q-stage").innerText.slice(0,200),s:JSON.stringify(GSQ.run&&GSQ.run.s).slice(0,300)})')
        r['er']=g.er; r['secs']=round(time.time()-t0)
        if r['done'] is None: await g.screenshot(path=f'/tmp/stuck-{slug}-{i}.png')
        else: r.pop('stage'); r.pop('s')
        return r
    finally: await g.context.close()
async def run(slug,N):
    async with async_playwright() as p:
        b=await p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox','--autoplay-policy=no-user-gesture-required','--mute-audio','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist'])
        g=await page(b,slug,800,600); nl=await g.evaluate('GSQ.G.levels.length'); await g.context.close()
        jobs=[]
        for k in range(N):
            i=round(k*(nl-1)/max(1,N-1)); sk=[.97,.7,.35,.9,0,.8][k%6]; o=['','reload','','teach','',''][k%6]; jobs.append((i,sk,SIZES[k%6],o))
        sem=asyncio.Semaphore(4); out=[]
        async def go(j):
            async with sem:
                try: r=await one(b,slug,*j)
                except Exception as e: r={'done':None,'bad':[str(e)[:300]],'er':[],'unk':[]}
                ok=r['done'] is not None and not r['bad'] and not r['er'] and not r['unk']; out.append((ok,r.get('done')))
                print('ok ' if ok else 'BAD',slug,j[0],j[1],j[2][:2],j[3],json.dumps({k:v for k,v in r.items() if v not in([],None)} ,ensure_ascii=False)[:900] if not ok else f"{r['done']} stars {r['secs']}s {r['txt'][:90]!r}",flush=True)
        await asyncio.gather(*[go(j) for j in jobs]); await b.close(); print('==',slug,sum(o[0] for o in out),'of',len(out),'clean')
LIM=230
LISTS=json.load(open('lists.json'))
if __name__=='__main__':
    for s in sys.argv[1].split(','): asyncio.run(run(s,int(sys.argv[2]) if len(sys.argv)>2 else 6))
