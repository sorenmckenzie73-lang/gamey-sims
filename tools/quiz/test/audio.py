# listens to the games: nothing Volt says may be cut off, nothing may go missing, and the clock has to wait for him.  python3 audio.py slug,slug [seconds] [mode: fast|slow|net|pause]
import sys,json,time;sys.path.insert(0,'/tmp/q6');from qt import *
S=sys.argv[1].split(',') if sys.argv[1]!='all' else open('/tmp/all45.txt').read().split();T=int(sys.argv[2]) if len(sys.argv)>2 else 40;M=sys.argv[3] if len(sys.argv)>3 else 'fast'
TEN='goose-on-the-loose name-the-lot near-enough odd-socks on-the-line pull-the-other-one six-down top-floor what-am-i wish-you-were-here'.split()
BOT="""(slow)=>{window.bt=setInterval(()=>{const q=[...document.querySelectorAll('.q-stage [data-o]:not(:disabled)')].filter(b=>b.offsetParent),go=document.querySelector('.sh-go'),box=document.querySelector('.q-box');if(box&&GSQ.hold.menu){const b=box.querySelector('.q-btns .go')||box.querySelector('.q-btns button');window.ends=(window.ends||0)+1;b?.click();return;}if(go)return go.click();if(q.length&&Math.random()<(slow?.12:.6))q[Math.floor(Math.random()*q.length)].click();},150)}"""
async def one(b,s):
    c=await b.new_context(viewport=dict(width=1000,height=700));g=await c.new_page();g.er=[];g.on('pageerror',lambda e:g.er.append(str(e)[:200]))
    n=[0]
    async def flaky(r):
        n[0]+=1
        if n[0]%3==0: await r.abort()
        else: await asyncio.sleep(.5);await r.continue_()
    if M=='net': await g.route('**/snd/say/**',flaky)
    await g.route('**/js/pass.js*',lambda r:r.fulfill(body=STUB,content_type='text/javascript'));await g.goto(f'http://localhost:8156/{s}.html');await g.wait_for_function('window.GSQ',timeout=15000);await g.mouse.click(5,5)
    await g.evaluate("GSQ.D.taught=1;GSQ.start(1)")
    if s in TEN:
        BT=open('/home/claude/quiz/test/robot.js').read();DB=open('/home/claude/quiz/test/db.json').read();LI=open('/home/claude/quiz/test/lists.json').read();await g.evaluate(f"()=>{{window.DB={DB};window.R0={{skill:.6,lists:{LI},fast:0}};{BT}}}")
    else: await g.evaluate(BOT,M=='slow')
    t0=time.time();k=0
    while time.time()-t0<T:
        await g.wait_for_timeout(1000);k+=1
        if M=='pause' and k%4==0: await g.evaluate("GSQ.live()&&GSQ.pause()");await g.wait_for_timeout(900);await g.evaluate("GSQ.unpause()")
    r=await g.evaluate("({h:window.qHeard||[],c:window.qCut||[],m:[...(window.qMiss||[])],a:GSQ.S.ctx?.state,real:GSQ.G.song?.real?.(),ends:window.ends||0,mus:GSQ.S.mus?.gain.value})")
    short=[x for x in r['h'] if x[1]<x[2]-.12];print('ok ' if not short and not r['c'] and not r['m'] and not g.er and r['h'] and r['real'] else 'BAD',s,'said',len(r['h']),'cut',len(r['c']),'short',len(short),'missing',len(r['m']),r['m'][:3],'music',r['real'],r['a'],'rounds',r['ends'],g.er[:2],flush=True);await c.close()
async def main():
  async with async_playwright() as p:
    b=await p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox','--mute-audio','--autoplay-policy=no-user-gesture-required','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist'])
    for s in S:
        try: await one(b,s)
        except Exception as e: print('BAD',s,str(e)[:200],flush=True)
    await b.close()
asyncio.run(main())
