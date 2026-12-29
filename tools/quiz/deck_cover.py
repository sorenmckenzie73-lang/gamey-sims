# covers for the deck.js games, drawn by the game itself:  python3 deck_cover.py new|slug,slug OUTDIR
import sys,asyncio,base64,os;sys.path.insert(0,'/tmp/q6');from qt import *
GS=(open('/tmp/new.txt').read().split() if sys.argv[1]=='new' else sys.argv[1].split(','));O=sys.argv[2];os.makedirs(O,exist_ok=True)
JS="""async()=>{const G=GSQ.G,W=1280,H=720,cv=document.createElement('canvas');cv.width=W;cv.height=H;const c=cv.getContext('2d');await document.fonts.load('400 40px "Lilita One"');await document.fonts.load('900 40px Rubik');
 const t=G.logo.replace(/<i>/g,'*').replace(/<\\/i>/g,'*').split(' ');let on=0;const T=t.map(w=>{const a=w.startsWith('*'),b=w.replace(/[?!]$/,'').endsWith('*');if(a)on=1;const r=on?'*'+w.replace(/\\*/g,'')+'*':w.replace(/\\*/g,'');if(b)on=0;return r;}).join(' ');
 const SEED={'stuck-in-the-middle':9,'save-the-sandwich':3,'wheres-the-vowels':4};let q=(SEED[G.slug]||7)*7919;const rr=()=>{q=(q*1664525+1013904223)>>>0;return q/4294967296;},m={used:[],r:rr,int:(a,b)=>a+Math.floor(rr()*(b-a+1)),any:a=>a[Math.floor(rr()*a.length)],shuf:a=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=Math.floor(rr()*(i+1));[a[i],a[j]]=[a[j],a[i]];}return a;},fresh:a=>m.any(a)};
 const lv={'which-bucket':0,'word-salad':3,'wheres-the-vowels':6,'say-the-colour':4,'spot-the-swap':8,'flip-side':11,'capital-city':9}[G.slug]??5,R=G.rounds(m,G.levels[lv],G.per||8),want={'stuck-in-the-middle':r=>r.P.b==='FLOWER','what-comes-next':r=>r.shp,'finish-the-saying':r=>/chickens|bird in/.test(r.q),'which-bucket':r=>r.x.p,'up-or-down':r=>r.u!=='year','riddle-me':r=>/clap|clock|towel/i.test(r.q),'whats-a-snollygoster':r=>r.id==='Snollygoster','quick-sums':r=>/×/.test(r.id),'one-letter-out':r=>r.id==='BOAT'}[G.slug];
 let r=want&&R.find(want);for(let k=0;want&&!r&&k<400;k++)r=G.rounds(m,G.levels[k%12],G.per||8).find(want);r??=R[0];G.head=()=>T;const F={W,H,R:[r],SP:[],o:{}};const go=()=>{const d=G.per===4?40:14;G.frame(F,c,4.6,{k:'ask',i:0,t0:0,d});F.pl['0ask'].tag=null;};go();await new Promise(r=>setTimeout(r,2500));go();return cv.toDataURL('image/jpeg',.88);}"""
async def main():
  async with async_playwright() as p:
    b=await p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox','--mute-audio'])
    for s in GS:
      g=await page(b,s,1280,720);u=await g.evaluate(JS);open(f'{O}/{s}.jpg','wb').write(base64.b64decode(u.split(',')[1]));print(s,g.er[:2],flush=True);await g.context.close()
    await b.close()
asyncio.run(main())
