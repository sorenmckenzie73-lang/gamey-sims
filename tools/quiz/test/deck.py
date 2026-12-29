# plays the games on deck.js for real, on four screens: python3 test/deck.py games|new [rounds]; even rounds answer right, odd ones wrong
import sys,asyncio;sys.path.insert(0,'/tmp/q6');from qt import *
GS=(open('/tmp/new.txt').read().split() if sys.argv[1]=='new' else sys.argv[1].split(','));N=int(sys.argv[2]) if len(sys.argv)>2 else 1
JS="""good=>{const R=GSQ.run?.s,box=document.querySelector('.q-box');if(box?.dataset.end!==undefined)return{end:box.dataset.end,txt:box.innerText};const r=R?.R?.[R.n],B=[...document.querySelectorAll('[data-o]')];if(!r||!B.length||document.querySelector('.sh-go')){document.querySelector('.sh-go')?.click();return{w:1};}
 const free=B.map((b,i)=>b.disabled?-1:i).filter(i=>i>=0);if(!free.length)return{w:1};const rc=B.map(b=>{const q=b.getBoundingClientRect();return[q.x,q.y,q.width,q.height]});const bad=rc.filter(q=>q[2]<(r.k==='guess'||r.k==='spell'?32:40)||q[3]<32||q[0]<-1||q[1]<0||q[0]+q[2]>innerWidth+1||q[1]+q[3]>innerHeight+1).slice(0,1);
 let ov=0;for(let i=0;i<rc.length;i++)for(let j=0;j<i;j++){const a=rc[i],b=rc[j];if(a[0]+a[2]-b[0]>2&&b[0]+b[2]-a[0]>2&&a[1]+a[3]-b[1]>2&&b[1]+b[3]-a[1]>2)ov++;}
 const T=(window.qText||[]).filter(q=>q.s<11&&q.t).map(q=>[q.kind,Math.round(q.s),String(q.t).slice(0,30)]).slice(0,2);let k=-1;
 if(r.k==='pick')k=good?r.right:free.find(i=>i!==r.right);else if(r.k==='many')k=good?free.find(i=>r.good.includes(i)):free.find(i=>!r.good.includes(i));else if(r.k==='guess')k=free.find(i=>r.W.includes(r.o[i].t)===good);
 else if(r.k==='spell'){window.__g2=window.__g2?.r===r?window.__g2:{r,n:0};if(good){k=free.find(i=>r.tray[i]===r.need[window.__g2.n]);window.__g2.n++;}else k=free.find(i=>r.tray[i]!==r.need[0]);}
 else if(r.k==='pairs'){window.__g2=window.__g2?.r===r?window.__g2:{r,o:null};const g=window.__g2;if(good){if(g.o===null){k=free[0]; if(g.done?.has(k))k=free.find(i=>!g.done.has(i));g.o=k;}else{k=r.cards.findIndex((c,i)=>i!==g.o&&c.id===r.cards[g.o].id);(g.done??=new Set()).add(k).add(g.o);g.o=null;}}else return{n:R.n,k:r.k,bad,ov,T,w:1,slow:1};}
 return{n:R.n,k:r.k,i:k,from:r.from||0,bad,ov,T,id:r.id};}"""
async def one(b,s,n,w,h,t,lv,good):
    g=await page(b,s,w,h,touch=bool(t));P=f'/tmp/dk/{s}-{n}'
    if lv==0: await g.screenshot(path=P+'-home.png')
    await g.evaluate(f'GSQ.start({lv})');bad=[];T=0;seen=-1;sh=0
    while True:
        st=await g.evaluate(JS,good)
        if 'end' in st: break
        T+=1
        if T>1500: await g.screenshot(path=P+'-stuck.png');return s,n,lv,'STUCK',st,g.er[:3]
        if st.get('bad'): bad.append(st['bad'][0])
        if st.get('ov'): bad.append('overlap')
        bad+=st.get('T',[])
        if st.get('w'): await g.wait_for_timeout(250);continue
        if st['n']!=seen:
            seen=st['n']
            if sh==0: await g.wait_for_timeout(1000);await g.screenshot(path=P+f'-ask{lv}.png');sh=1
            if st['from']: await g.wait_for_timeout(int(st['from']*1000)+500)
        if st['i'] is None or st['i']<0: await g.wait_for_timeout(200);continue
        await g.evaluate('k=>document.querySelectorAll("[data-o]")[k]?.click()',st['i']);await g.wait_for_timeout(60)
        if sh==1 and st['k']=='pick': await g.wait_for_timeout(700);await g.screenshot(path=P+f'-show{lv}.png');sh=2
    await g.wait_for_timeout(250)
    if lv==0: await g.screenshot(path=P+'-end.png')
    sd=await g.evaluate('[document.documentElement.scrollWidth,innerWidth]')
    r=(s,n,lv,'stars',st['end'],st['txt'].split('\n')[0],'ok' if (st['end']=='3')==good and sd[0]<=sd[1] else 'WRONG',[x for i,x in enumerate(bad) if x not in bad[:i]][:3],g.er[:3]);await g.context.close();return r
async def main():
  import os;os.makedirs('/tmp/dk',exist_ok=True)
  async with async_playwright() as p:
    b=await p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox','--mute-audio'])
    for s in GS:
      for k in range(N):
        for j,(n,w,h,t) in enumerate((('pc',1280,800,0),('phone',390,760,1),('side',800,380,1),('tab',820,1100,1))):
          good=k%2==0 or s in('flip-side','which-one-are-you')
          try: print(*await one(b,s,n,w,h,t,(k*4+j)*5%20 if k else 0,good),flush=True)
          except Exception as e: print(s,n,'CRASH',str(e)[:300],flush=True)
    await b.close()
asyncio.run(main())
