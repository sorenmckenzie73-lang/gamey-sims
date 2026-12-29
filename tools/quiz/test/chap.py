# plays whole rounds of the chapters, quietly, and checks they end properly:  python3 chap.py slug,slug
import sys,time;sys.path.insert(0,'/tmp/q6');from qt import *
S=sys.argv[1].split(',')
BOT="""(p)=>{clearInterval(window.bt);window.bt=setInterval(()=>{if(!GSQ.live())return;GSQ.hurry(0);const go=document.querySelector('.sh-go'),q=[...document.querySelectorAll('.q-stage [data-o]:not(:disabled)')].filter(b=>b.offsetParent);if(go)return go.click();const R=GSQ.run?.s?.R,r=R?.[GSQ.run.s.n];if(!q.length||!r)return;let k=r.right;if(!(k>=0)||Math.random()>p)k=Math.floor(Math.random()*q.length);q[Math.min(k,q.length-1)]?.click();},90)}"""
async def main():
  async with async_playwright() as p:
    b=await p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox','--mute-audio'])
    for s in S:
        g=await page(b,s,760,560);await g.evaluate("GSQ.D.taught=1;GSQ.D.hush=1");C=await g.evaluate("[...new Set(GSQ.G.levels.map((l,i)=>l.at??0))]")
        for j,i in enumerate(C):
            sk=[.95,.9,.4,.8,.95][j%5];await g.evaluate(f"GSQ.D.run=null;GSQ.start({i+3})");await g.evaluate(BOT,sk);t0=time.time()
            try: await g.wait_for_function("GSQ.hold.menu&&document.querySelector('.q-box')",timeout=70000)
            except Exception: print('STUCK',s,i,await g.evaluate("[GSQ.run?.s?.n,GSQ.run?.s?.R?.length,GSQ.run?.s?.R?.[GSQ.run.s.n]?.k]"));continue
            print(s,i+3,await g.evaluate("[GSQ.G.levels[%d].mode||'',document.querySelector('.q-box h2').innerText,document.querySelector('.q-big')?.innerText,+document.querySelector('.q-box').dataset.end].join(' | ')"%(i+3)),round(time.time()-t0),'s',g.er[:2],flush=True)
        await g.context.close()
    await b.close()
asyncio.run(main())
