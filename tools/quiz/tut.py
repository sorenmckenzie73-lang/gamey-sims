# python3 tut.py SLUG...   films the how to play video for a game: the real game, played by a robot, with a hand, big words and (if it's a talking game) Volt
import sys,json,os,asyncio,subprocess,base64,time; sys.path.insert(0,'/tmp'); import qt
from playwright.async_api import async_playwright
H=json.load(open('howto.json'));T=json.load(open('games.json'));OUT='/home/claude/tut/';FPS=24;WIDE=os.environ.get('WIDE')=='1'
SIL='hurry-up zoomed-in whose-shadow odd-duck flag-day put-it-together gone-missing this-or-that name-that-tune how-many'.split()
KEYS={'default':('Tap the answer','Click it, or press 1 to 4','Stick to move, A to press'),'odd-duck':('Tap the odd one','Click it, or arrows and Enter','Stick to move, A to press'),'this-or-that':('Tap the winner','Click it, or press 1 or 2','Stick to move, A to press'),'six-down':('Tap the clue, then the buzzer','Click, or arrows and Enter','Stick to move, A to press'),'goose-on-the-loose':('Tap the answer','Click it, or press 1, 2 or 3','Stick to move, A to press'),'pull-the-other-one':('Tap true or rubbish','Click, or press 1, 2 or 3','Stick to move, A to press'),'on-the-line':('Tap the gap','Click it, or press 1 to 5','Stick to move, A to press'),'near-enough':('Slide, then tap the button','Left and right, then Enter','Stick to slide, A to press'),'wish-you-were-here':('Tap the map, drag to move it','Click it, or arrows and Enter',''),'name-the-lot':('Tap the box and type','Just type',''),'odd-socks':('Tap four words','Click, or arrows and Enter','Stick to move, A to press'),'what-am-i':('Tap your guess','Click it, or press 1 to 8','Stick to move, A to press')}
Z='''.tu,.tc{zoom:.8333}.q-app.q-app{inset:185px 18px 22px!important}.slim.q-app .q-front.q-front{margin-top:150px}.slim.q-app .q-title h1{font-size:46px}'''
ZW='''.q-app.q-app{inset:142px 26px 22px!important}.tu{top:16px;left:26px;right:26px;height:108px;gap:20px}.tu b{font-size:34px}.tu img{height:104px}.tc{gap:14px;padding:20px 60px}.tc>img{height:250px}.tc .r{width:760px;padding:12px 24px}.tc h1{font-size:46px}.tc h2{font-size:92px}.tc .r b{font-size:31px}'''
STARS={'default':('5 out of 8','7 out of 8','All 8'),'top-floor':('Get to floor 5','Get to floor 10','Get to the roof'),'six-down':('Come second','Win','Win with £2,500'),'goose-on-the-loose':('Get home','3 steps ahead','5 steps ahead'),'pull-the-other-one':('Stay in the shop','Be sure more often','Be sure, and be right'),'on-the-line':('Get it all up','One in the mud','Nothing in the mud'),'near-enough':('Win the pie','Win 6 in 10 slices','Win 8 in 10 slices'),'wish-you-were-here':('1,500 points','3,200 points','4,200 points'),'name-the-lot':('Name half','Name most of them','Name the lot'),'odd-socks':('Three mistakes','One mistake','No mistakes'),'what-am-i':('4 points','8 points','12 points')}
CSS="""body{background:linear-gradient(160deg,var(--rim),var(--rim2))!important}.q-app.q-app{inset:222px 22px 26px!important;border-radius:26px;box-shadow:0 0 0 7px #fff,0 0 0 11px #0003,0 20px 40px #0008}.tu{position:fixed;left:22px;right:22px;top:34px;height:160px;z-index:90;display:flex;align-items:center;gap:14px;background:#fffdf6;color:#1d1530;border-radius:24px;padding:14px 20px;box-shadow:0 8px 0 #00000045,0 14px 30px #0006}.tu b{font:900 29px/1.13 Rubik,sans-serif;text-wrap:balance}.tu em{flex:none;width:54px;height:54px;border-radius:50%;background:#d8285c;color:#fff;font:900 30px/54px Rubik,sans-serif;text-align:center}.tu img{flex:none;height:138px;margin:0 -8px -14px -6px;align-self:flex-end}
.tc{position:fixed;inset:0;z-index:100;display:grid;place-content:center;justify-items:center;gap:18px;padding:30px;background:#120c26d9;color:#fff;text-align:center}.tc h1{margin:0;font:900 40px/1.05 Rubik,sans-serif}.tc h2{margin:0;font:400 74px/1 var(--disp),Rubik;font-weight:var(--disp-w,400);color:var(--t1);text-shadow:0 3px 0 var(--t2),0 6px 0 var(--t3),0 12px 20px #000a;text-wrap:balance}.tc>img{height:300px}.tc .r{display:flex;align-items:center;gap:18px;width:470px;background:#fffdf6;color:#1d1530;border-radius:22px;padding:15px 20px;text-align:left;box-shadow:0 7px 0 #0006}.tc .r img{width:74px;height:74px}.tc .r b{display:block;font:900 29px/1.1 Rubik,sans-serif}.tc .r span{font:600 21px/1.2 Rubik,sans-serif;color:#4a4260}.tc p{margin:0;font:900 31px/1.2 Rubik,sans-serif}.tc .r i{font-style:normal;font-size:40px;color:#f0a010;letter-spacing:1px;width:128px;text-align:center}.tc .st{font-size:64px;color:#ffc21a;letter-spacing:6px}"""
def dur(f): return float(subprocess.run(['ffprobe','-v','error','-show_entries','format=duration','-of','csv=p=0',f],capture_output=True,text=True).stdout)
async def make(b,s):
    h=H[s];sil=s in SIL;t0=time.time();v=OUT+'v/'
    c=await b.new_context(viewport=dict(width=1280,height=720) if WIDE else dict(width=540,height=960) if sil else dict(width=450,height=800),device_scale_factor=1.5 if WIDE else 2 if sil else 2.4,has_touch=False);g=await c.new_page();g.er=[];g.on('pageerror',lambda e:g.er.append(str(e)[:200]))
    await g.add_init_script("window.qSlow=.12;window.qR=1.1;try{if(!sessionStorage.x){localStorage.clear();sessionStorage.x=1}}catch{}");await g.add_init_script(path='tut.js')
    await g.route('**/js/pass.js*',lambda r:r.fulfill(body=qt.STUB,content_type='text/javascript'));await g.goto(f'http://localhost:8155/{s}.html')
    for i in range(80):
        await g.evaluate('__step(50)')
        if await g.evaluate('!!window.GSQ'): break
        await asyncio.sleep(.15)
    DB=open('test/db.json').read();LI=open('test/lists.json').read();BOT=open('test/robot.js').read().replace("if(R.fast)GSQ.hurry(.5);","").replace("if(Math.random()<.35)G.any(S);","G.any(S);").replace("if($('.q-over'))return;","if($('.q-over')||window.__busy()||R.hold||(R.nx||0)>performance.now())return;if(!GSQ.G.silent)R.nx=performance.now()+R.gap;").replace("if((G.w=(G.w||0)+1)%4)return;const r=s.R[s.n];b[know()?r.right:Math.floor(Math.random()*b.length)].click();","if(R.qn!==s.n){R.qn=s.n;R.qt=performance.now();return;}if(performance.now()-R.qt<R.gap-1000)return;const r=s.R[s.n];b[R.skill?r.right:(r.right+1)%b.length].click();")
    await g.evaluate("([css,t])=>{document.head.append(Object.assign(document.createElement('style'),{textContent:css}));const a=document.createElement('div');a.className='tu';a.innerHTML='<b></b>';document.body.append(a);GSQ.D.taught=1;GSQ.D.hush=1;GSQ.V.mute(true);GSQ.size();dispatchEvent(new Event('resize'));document.dispatchEvent(new PointerEvent('pointerdown',{bubbles:true}));const cs=getComputedStyle(GSQ.app);for(const k of['--rim','--rim2','--t1','--t2','--t3','--disp-w'])document.documentElement.style.setProperty(k,cs.getPropertyValue(k));__film();}",[CSS+(ZW if WIDE else '' if sil else Z),0])
    for i in range(14): await g.evaluate('__step(60)');await asyncio.sleep(.12)
    f=OUT+s+('-w' if WIDE else '')+'.t.mp4';ff=subprocess.Popen(['ffmpeg','-v','error','-y','-f','image2pipe','-framerate',str(FPS),'-c:v','mjpeg','-i','-','-c:v','libx264','-preset','veryfast','-crf','19','-pix_fmt','yuv420p',f],stdin=subprocess.PIPE)
    N=0;say=[]
    async def roll(sec):
        nonlocal N
        for _ in range(round(sec*FPS)):
            if N%100==0: print(N,round(time.time()-t0),flush=True)
            await g.evaluate(f'__step({1000/FPS});__hand()');ff.stdin.write(await g.screenshot(type='jpeg',quality=90));N+=1
    async def cap(html): await g.evaluate("h=>{document.querySelector('.tu').innerHTML=h}",html)
    async def card(html): await g.evaluate("h=>{document.querySelector('.tc')?.remove();if(h){const d=document.createElement('div');d.className='tc';d.innerHTML=h;document.body.append(d);}}",html)
    def voice(k,extra=.35):
        d=dur(v+k+'.mp3');say.append((N/FPS+.15,v+k+'.mp3'));return d+extra+.15
    ti=T[s]['title'];mark0=await g.evaluate('__vt()')
    await cap('<img src="img/volt/point.webp"><b>'+T[s]['short'].replace("'",'’')+'</b>')
    await card(f'<img src="img/volt/wave.webp"><h1>How to play</h1><h2>{ti}</h2>');await roll(max(2.2,voice(s+'-0')));await card('')
    await roll(.5);await g.evaluate("__press(document.querySelector('.q-btns .play'),()=>0)");await cap('<em>1</em><b>Press Play.</b>');await roll(1.1)
    await g.evaluate(f"()=>{{GSQ.start({h['lv']});window.DB={DB};window.R0={{skill:1,lists:{LI},fast:0,every:100,gap:{h['every']},nx:performance.now()+{h['every']}}};{BOT}}}")
    for i,(tx,sec,mode) in enumerate(h['s']):
        await cap(f"<em>{i+2}</em><b>{tx}</b>");await g.evaluate("k=>{R.skill=k}",0 if mode=='wrong' else 1)
        if mode=='wrong' and sil: await g.evaluate("()=>{const r=GSQ.run?.s;}")
        await roll(max(sec,voice(f'{s}-{i+1}')))
    await g.evaluate('R.hold=1');p,pc,pad=KEYS.get(s,KEYS['default']);row=lambda im,a,b:f'<div class="r"><img src="img/big/{im}.webp"><div><b>{a}</b><span>{b}</span></div></div>' if a else ''
    await card('<h1>Controls</h1>'+row('mobile-phone',p,'Phone or tablet')+row('laptop',pc,'Computer')+row('joystick',pad,'Gamepad')+row('stopwatch','P, or the II button','Pause'));await roll(max(5,voice('c1n' if s=='name-the-lot' else 'c1')))
    await card('<h1>Getting your stars</h1>'+''.join(f'<div class="r"><i>{"★"*(i+1)}</i><b>{t}</b></div>' for i,t in enumerate(STARS.get(s,STARS['default']))));await roll(max(3.4,voice('st')))
    await card(f'<img src="img/volt/cheer.webp"><h1>Now you have a go</h1><h2>{ti}</h2><p>Free to try at Gamey Sims</p>');await roll(max(3,voice('e1')))
    ff.stdin.close();ff.wait();w=await g.evaluate('__wav()');open(OUT+s+('-w' if WIDE else '')+'.pcm','wb').write(base64.b64decode(w));await g.context.close()
    D=N/FPS;cmd=['ffmpeg','-v','error','-y','-i',f,'-ss',str(mark0/1000),'-t',str(D),'-f','s16le','-ar','44100','-ac','2','-i',OUT+s+('-w' if WIDE else '')+'.pcm']
    for _,a in say: cmd+=['-i',a]
    fc=f"[1:a]volume=0.42[g];"+''.join(f"[{i+2}:a]aresample=44100,adelay={int(a*1000)}|{int(a*1000)},volume=1.5[v{i}];" for i,(a,_) in enumerate(say))+'[g]'+''.join(f'[v{i}]' for i in range(len(say)))+(f"amix=inputs={len(say)+1}:normalize=0:duration=first," if say else '')+f"loudnorm=I=-15:TP=-1.5:LRA=11,aresample=48000,afade=t=out:st={D-.6}:d=0.6[a]"
    subprocess.run(cmd+['-filter_complex',fc,'-map','0:v','-map','[a]','-c:v','copy','-c:a','aac','-b:a','160k','-shortest','-movflags','+faststart',OUT+s+'-how-to-play'+('-wide' if WIDE else '')+'.mp4'],check=True)
    os.remove(f);os.remove(OUT+s+('-w' if WIDE else '')+'.pcm');print(s,'wide' if WIDE else 'tall','%.1fs'%D,'took %ds'%(time.time()-t0),g.er[:3],flush=True)
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox','--mute-audio','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist'])
        for s in sys.argv[1:]:
            try: await make(b,s)
            except Exception as e: print('BAD',s,str(e)[:500],flush=True)
        await b.close()
asyncio.run(main())
