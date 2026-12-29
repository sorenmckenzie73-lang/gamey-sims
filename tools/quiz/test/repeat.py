# deals every round of a game, one after the other, the way a player would get them, and counts questions that came back too soon
import sys;sys.path.insert(0,'/tmp/q6');from qt import *
S=sys.argv[1].split(',') if sys.argv[1]!='all' else open('/tmp/all45.txt').read().split();N=int(sys.argv[2]) if len(sys.argv)>2 else 40
JS="""async(N)=>{const seq=[],bad=[];GSQ.D.taught=1;GSQ.D.hush=1;for(let i=0;i<Math.min(N,GSQ.G.levels.length);i++){GSQ.D.run=null;GSQ.start(i);let R=null;for(let k=0;k<80&&!(R=GSQ.run?.s?.R);k++)await new Promise(y=>setTimeout(y,15));if(!R)return{none:1};if(R.length!==(GSQ.G.levels[i].N||GSQ.G.per||8))bad.push(i+':'+R.length);const ids=R.map(r=>String(r.vq||'')+'|'+r.q+'|'+(r.o?.[r.right]?.t||r.o?.[r.right]?.p||r.ans||r.n||'')+'|'+(r.id||''));if(new Set(ids).size<ids.length)bad.push(i+' twice in one round '+ids.filter((x,j)=>ids.indexOf(x)<j)[0]);seq.push(...ids);}
 const last=new Map(),gap=[];seq.forEach((x,i)=>{if(last.has(x))gap.push(i-last.get(x));last.set(x,i);});gap.sort((a,b)=>a-b);return{asked:seq.length,different:last.size,first:seq.findIndex((x,i)=>seq.indexOf(x)<i),closest:gap[0],bad:bad.slice(0,3)};}"""
async def main():
  async with async_playwright() as p:
    b=await p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox','--mute-audio'])
    for s in S:
        try:
            g=await page(b,s,700,500);print(s,await g.evaluate(JS,N),g.er[:1],flush=True);await g.context.close()
        except Exception as e: print(s,'FAIL',str(e)[:200],flush=True)
    await b.close()
asyncio.run(main())
