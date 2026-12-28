# every word in every video, tall and wide: big enough, clear enough, and nowhere near the parts YouTube and TikTok cover up
import sys; sys.path.insert(0,'/tmp'); from qt import *
S='hurry-up zoomed-in whose-shadow odd-duck flag-day put-it-together gone-missing this-or-that name-that-tune how-many'.split()
JS="""async([shape,n,seed])=>{const k=await GSQ.kit(),F=await k.script(GSQ.G,{shape,n,secs:4,mix:'all',facts:seed%2,seed,seen:[]}),c=document.createElement('canvas');c.width=F.W;c.height=F.H;const x=c.getContext('2d'),bad=[],mn={};let N=0;for(const s of F.SG){for(const f of [.55,.92]){const t=s.t0+s.d*f;window.qText=[];k.frameAt(F,x,t,null);for(const z of window.qText){N++;const m=z.m,X=z.box[0]*m[0]+m[1],Y=z.box[1]*m[0]+m[2],w=z.box[2]*m[0],h=z.box[3]*m[0];mn[z.kind]=Math.min(mn[z.kind]||1e9,z.s*m[0]);if(z.lo&&z.s<z.lo*.97)bad.push('small '+z.kind+' '+z.s.toFixed(0)+'<'+z.lo.toFixed(0)+' '+z.t);if(z.con<4.4)bad.push('faint '+z.kind+' '+z.con.toFixed(1)+' '+z.t);const e=shape==='tall'?[30,F.H*.075,F.W-30,F.H*.8]:[40,30,F.W-40,F.H-25];if(X<e[0]||Y<e[1]||X+w>e[2]||Y+h>e[3])bad.push('edge '+z.kind+' '+[X,Y,X+w,Y+h].map(Math.round)+' '+z.t);if(shape==='tall'&&Y>F.H*.45&&X+w>F.W*.89)bad.push('under the buttons '+z.t);}}}window.qText=null;return{bad:[...new Set(bad)],N,mn,T:F.T,dup:F.R.length-new Set(F.R.map(r=>JSON.stringify([r.q,r.p,r.f,r.a,r.b,r.g,r.tune,r.it,(r.o||[]).map(o=>o.t).sort()]))).size};}"""
async def go():
  async with async_playwright() as p:
    b=await p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox','--mute-audio','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist'])
    for s in (sys.argv[1].split(',') if len(sys.argv)>1 else S):
      g=await page(b,s,900,700)
      for sh,n,seed in(('tall',5,1),('tall',10,2),('tall',10,5),('wide',20,3),('wide',30 if s=='name-that-tune' else 50,4)):
        r=await g.evaluate(JS,[sh,n,seed]); print(s,sh,n,'words',r['N'],'bad',len(r['bad']),r['bad'][:5],'repeats',r['dup'],{k:round(v) for k,v in r['mn'].items()},g.er[:2],flush=True)
      await g.context.close()
    await b.close()
asyncio.run(go())
