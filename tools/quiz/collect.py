# every line Volt can say in every game, found by dealing thousands of rounds:  python3 collect.py [slugs]  -> /tmp/col/SLUG.json
import sys,os,json;sys.path.insert(0,'/tmp/q6');from qt import *
GS=sys.argv[1:] or open('/tmp/all45.txt').read().split();os.makedirs('/tmp/col',exist_ok=True)
RUN="""()=>{const G=GSQ.G,out=new Set(Object.values(G.lines||{}).map(x=>x[0])),errs=[];const add=(...a)=>a.forEach(t=>t&&out.add(String(t)));if(G.speaks)G.speaks().forEach(t=>add(t));if(!G.rounds)return{out:[...out],errs};
 const mk=s=>{let q=s>>>0||1;const used=new Set(),r=()=>{q=(Math.imul(q,1664525)+1013904223)>>>0;return q/4294967296;},m={used,r,late:()=>-1,int:(a,b)=>a+Math.floor(r()*(b-a+1)),any:a=>a[Math.floor(r()*a.length)],shuf:a=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=Math.floor(r()*(i+1));[a[i],a[j]]=[a[j],a[i]];}return a;},fresh:(a,id=x=>x.id??x,n=1)=>{const f=a.filter(x=>!used.has(id(x))),L=m.shuf(f.length>=n?f:a).slice(0,n);for(const x of L)used.add(id(x));return n===1?L[0]:L;}};m.ripe=(P,f,id)=>{const A=P.filter(f);return m.fresh(A.length&&r()<.7?A:P,id);};return m;};
 const g={won(){},count(){},D:{n:{}}},LV=[...new Map(G.levels.map(L=>[JSON.stringify([L.lv,L.cast,L.k,L.kind]),L])).values()].slice(0,40),seen=new Set();let n=0;
 LV.forEach((L,i)=>{const m=mk(i*77+5);for(let k=0;k<Math.max(12,Math.ceil(700/LV.length));k++){let R;try{R=G.rounds(m,L,G.per||8);}catch(e){errs.push((L.name||'')+': '+e.message);break;}
  for(const r of R){n++;seen.add(String(r.id||r.q));if(r.pre)add(r.look);if(!r.tune||1)add(r.vq||r.q);
   if(G.react){for(const ok of[true,false]){const sels=r.any&&ok?r.o.map((_,i)=>i):[ok?r.right:-1];for(const s of sels){for(const sl of[0,2,9]){try{const[t]=G.react(r,{sel:s,ok,slip:sl,n:k%6,got:0},ok,g);add(t);}catch(e){errs.push('react '+e.message);}}}}if(r.va)add(r.va);}
   else if(r.k!=='cells')add(r.va||r.o[r.right].t+'.');
   if(r.o&&r.k!=='cells'&&r.o[r.right]?.t&&!r.any)out.add('~film~'+r.o[r.right].t+'.');
   if(r.k==='pick'||!r.k){const o=(r.o||[]).map(q=>q.t||q.p);if(!r.shp&&o.length&&new Set(o).size!==o.length)errs.push('same twice: '+o);if(r.o&&!(r.right>=0&&r.right<o.length))errs.push('right '+r.right+' '+r.q);if(o.some(x=>x==null||/undefined|NaN/.test(x)))errs.push('odd '+o+r.q);}
   if(/undefined|NaN/.test(JSON.stringify([r.q,r.h,r.miss])))errs.push('txt '+r.q+r.h+r.miss);}}});return{out:[...out],errs:[...new Set(errs)].slice(0,6),n,ids:seen.size};}"""
async def main():
  async with async_playwright() as p:
    b=await p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox','--mute-audio'])
    for s in GS:
      try:
        g=await page(b,s,900,600);r=await g.evaluate(RUN);L=[t for t in r['out'] if not t.startswith('~film~')];F=[t[6:] for t in r['out'] if t.startswith('~film~') and t[6:] not in L]
        json.dump({'say':L,'film':F},open(f'/tmp/col/{s}.json','w'),ensure_ascii=False);print(s,'say',len(L),'film',len(F),'dealt',r.get('n'),'different',r.get('ids'),r['errs'],g.er[:2],flush=True);await g.context.close()
      except Exception as e: print(s,'FAIL',str(e)[:250],flush=True)
    await b.close()
asyncio.run(main())
