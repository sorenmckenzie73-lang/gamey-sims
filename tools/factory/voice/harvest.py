# robots play every level of every talking game, very fast, and every spoken line is written down
import asyncio,sys,json,os
from playwright.async_api import async_playwright
OUT='/home/claude/calm/lines.json'
async def main():
    D=json.load(open(OUT)) if os.path.exists(OUT) else {}
    async with async_playwright() as p:
        b=await p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--no-sandbox','--mute-audio'])
        for g in sys.argv[2:]:
            c=await b.new_context(viewport=dict(width=390,height=700)); await c.add_init_script("window.voiceLog=[];window.kitSkip=1;window.kitNoAsk=1;"); pg=await c.new_page()
            try:
                await pg.goto(f'http://localhost:8124/{g}.html'); await pg.wait_for_function('()=>window.game&&game.K',timeout=60000); await pg.wait_for_timeout(1500)
                n=await pg.evaluate("game.cfg.levels?.length||game.cfg.levels?.()?.length||24")
                r=await asyncio.wait_for(pg.evaluate("""async([n,ms])=>{const t0=performance.now(),S=new Set();let runs=0;while(performance.now()-t0<ms){const l=runs%n;try{game.K.start(l);game.robot={s:.35+.6*((runs*7%10)/10),seed:runs+900};for(let k=0;k<60&&game.mode==='play';k++){game.tick(200);if(performance.now()-t0>ms)break;if(k%8==0)await new Promise(r=>setTimeout(r));const c=document.querySelector('#card');if(c&&!c.hidden)c.querySelector('button')?.click();}}catch(e){S.add('ERR|'+e);}for(const[w,t]of voiceLog)S.add(w+'|'+t);voiceLog.length=0;runs++;try{game.K.menu()}catch{}}return[runs,[...S]]}""",[n,int(sys.argv[1])*1000]),int(sys.argv[1])+90)
                D[g]=sorted(set(D.get(g,[]))|set(r[1])); print(g,'levels',n,'runs',r[0],'lines',len(D[g]),'chars',sum(map(len,D[g])),flush=True)
            except Exception as e: print(g,'FAIL',str(e)[:150],flush=True)
            json.dump(D,open(OUT,'w'),ensure_ascii=False,indent=0); await c.close()
asyncio.run(main())
