# plays the 2D games for real, on three screens: python3 test/flat.py [games] [rounds]
import sys,asyncio;sys.path.insert(0,'/tmp/q6');from qt import *
GS=(sys.argv[1] if len(sys.argv)>1 else 'would-you-rather,guess-the-word').split(',');N=int(sys.argv[2]) if len(sys.argv)>2 else 1
async def one(b,s,n,w,h,t,lv,good):
    g=await page(b,s,w,h,touch=bool(t));P=f'/tmp/fl-{s}-{n}'
    if lv==0: await g.screenshot(path=P+'-home.png')
    await g.evaluate(f'GSQ.start({lv})');shots=0;bad=[];T=0
    while True:
        st=await g.evaluate("""()=>({end:document.querySelector('.q-box')?.dataset.end,txt:document.querySelector('.q-box')?.innerText,b:[...document.querySelectorAll('[data-o]')].map(x=>{const r=x.getBoundingClientRect();return[x.disabled,r.x,r.y,r.width,r.height,x.getAttribute('aria-label')]}),s:(()=>{const s=GSQ.run?.s;return s&&s.R?{n:s.n,k:s.R[s.n]?.k,need:s.R[s.n]?.need,right:s.R[s.n]?.right,g:s.R[s.n]?.guess}:null})(),q:(window.qText||[]).filter(q=>q.lo&&q.s<q.lo).length})""")
        if st['end'] is not None: break
        T+=1
        if T>900: return s,n,'STUCK',g.er[:3]
        L=[x for x in st['b'] if not x[0]]
        if not L or not st['s'] or st['s']['k'] is None: await g.wait_for_timeout(120);continue
        for x in L:
            if x[3]<40 or x[4]<40 or x[1]<-1 or x[2]<0 or x[1]+x[3]>w+1 or x[2]+x[4]>h+1: bad.append((n,[round(q) for q in x[1:5]]))
        i=st['s']['n']
        if i==0 and shots==0: await g.wait_for_timeout(900);await g.screenshot(path=P+'-ask.png');shots=1
        if st['s']['k']=='pick':
            k=st['s']['g'];await g.evaluate('k=>document.querySelectorAll("[data-o]")[k]?.click()',(1-k) if good else k)
        else:
            for c in (st['s']['need'] if good else ['#','#','#']):
                r=await g.evaluate("""c=>{const b=[...document.querySelectorAll('[data-o]')].filter(x=>!x.disabled),s=GSQ.run.s.R[GSQ.run.s.n];if(!s||!s.need)return;const q=c==='#'?b.find(x=>!s.need.includes(x.getAttribute('aria-label'))):b.find(x=>x.getAttribute('aria-label')===c);q?.click();return q?1:0}""",c)
                if i==0 and good and shots==1: await g.wait_for_timeout(200)
        if shots==1: await g.wait_for_timeout(700);await g.screenshot(path=P+'-show.png');shots=2
        await g.wait_for_timeout(650);await g.evaluate("document.querySelector('.sh-go')?.click()")
    r=(s,n,lv,'stars',st['end'],st['txt'].split('\n')[0],'ok' if (st['end']=='3')==good else 'WRONG STARS',bad[:2],g.er[:3]);await g.context.close();return r
async def main():
  async with async_playwright() as p:
    b=await p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox','--mute-audio'])
    for s in GS:
      for k in range(N):
        for j,(n,w,h,t) in enumerate((('pc',1280,800,0),('phone',390,760,1),('side',800,380,1),('tab',820,1100,1))): print(*await one(b,s,n,w,h,t,(k*4+j)*5%20 if k else 0,k%2==0),flush=True)
    await b.close()
asyncio.run(main())
