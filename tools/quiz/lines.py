# every line Volt says in a game on deck.js, by dealing thousands of rounds:  python3 lines.py new|slug,slug -> /tmp/dl.json
import sys,asyncio,json;sys.path.insert(0,'/tmp/q6');from qt import *
GS=(open('/tmp/new.txt').read().split() if sys.argv[1]=='new' else sys.argv[1].split(','))
JS="""async()=>{const {G}=GSQ.G?GSQ:{G:null},{maker}=await import(location.origin+'/engine/'+[...document.querySelectorAll('script')].length+'x').catch(()=>({}));return !!G}"""
RUN="""()=>{const G=GSQ.G,out={},mk=s=>{let q=s>>>0||1;const r=()=>{q=(q*1664525+1013904223)>>>0;return q/4294967296;},m={used:[],r,int:(a,b)=>a+Math.floor(r()*(b-a+1)),any:a=>a[Math.floor(r()*a.length)],shuf:a=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=Math.floor(r()*(i+1));[a[i],a[j]]=[a[j],a[i]];}return a;},fresh:a=>{const u=m._u??=new Set(),f=a.filter(x=>!u.has(x.id??x.q??x.b??JSON.stringify(x))),x=m.any(f.length?f:a);u.add(x.id??x.q??x.b??JSON.stringify(x));return x;}};return m;};
 const errs=[];const g={won(){},count(){},D:{n:{}}};G.levels.forEach((L,i)=>{const m=mk(i*77+5);for(let k=0;k<45;k++){let R;try{R=G.rounds(m,L,G.per||8);}catch(e){errs.push(L.name+': '+e.message);break;}
  for(const r of R){out[r.vq||r.q]='ask';for(const ok of[true,false]){const sels=r.any&&ok?r.o.map((_,i)=>i):[ok?r.right:-1];for(const s of sels){try{const[t]=G.react(r,{sel:s,ok,slip:0,n:0},ok,g);out[t]??=ok?'win':'oops';}catch(e){errs.push('react '+e.message);}}}
   if(r.k==='pick'){const o=r.o.map(q=>q.t||q.p);if(!r.shp&&new Set(o).size!==o.length)errs.push('same twice: '+o);if(!(r.right>=0&&r.right<o.length))errs.push('right '+r.right+' '+r.q);if(o.some(x=>x==null||/undefined|NaN/.test(x)))errs.push('odd '+o);}
   if(r.k==='many'&&!(r.good.length&&r.good.length<r.o.length))errs.push('many');if(/undefined|NaN/.test(JSON.stringify([r.q,r.h,r.miss])))errs.push('txt '+r.q+r.h+r.miss);}}});return{out,errs:[...new Set(errs)].slice(0,8)};}"""
async def main():
  J={}
  async with async_playwright() as p:
    b=await p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox','--mute-audio'])
    for s in GS:
      g=await page(b,s,900,600);r=await g.evaluate(RUN);n=[t for t in r['out'] if t and t not in J];print(s,len(r['out']),'new',len(n),r['errs'],g.er[:2],flush=True)
      for t in n: J[t]=[s,r['out'][t]]
      await g.context.close()
    await b.close()
  json.dump(J,open('/tmp/dl.json','w'),ensure_ascii=False,indent=0);print(len(J),'lines')
asyncio.run(main())
