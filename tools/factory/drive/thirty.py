# 30 robot drivers, each with an own device, skill, car, job and one thing that goes wrong. Run: python3 drive/thirty.py [first] [last]
import sys,json,time
s=open('/home/claude/fac/passt.py').read();i=s.index("  # new engine");exec(s[:i]+'''
  P=[('Ava, first drive',.05,(390,844),1,'',0),('Ben, casual',.4,(1366,768),0,'',1),('Cy, good',.8,(1920,1080),0,'',2),('Dee, expert',1,(1280,720),0,'all',0),('Eli, never touches it',-1,(414,896),1,'',0),('Fay, holds left forever',-2,(820,1180),1,'',3),
  ('Gus, mashes every key',.5,(1280,800),0,'mash',1),('Hana, three fingers',.5,(360,740),1,'fingers',0),('Ian, uses the wheel',.5,(390,844),1,'wheel',0),('Jo, gamepad',.6,(1280,720),0,'pad',4),('Kai, phone dies',.8,(390,844),1,'die',6),('Lea, closes the tab mid-crash',.6,(1280,720),0,'crashquit',7),
  ('Mo, city police',.95,(844,390),1,'',11),('Nia, private mode',.5,(1280,720),0,'nostore',3),('Oz, storage is full',.6,(390,844),1,'full',2),('Pia, damaged save',.7,(1280,720),0,'corrupt',9),('Quin, garbage save',.6,(1280,720),0,'garbage',0),('Rae, 3D picture lost',.7,(390,844),1,'gl',8),
  ('Sam, pauses constantly',.6,(1024,768),1,'pause',5),('Tia, turns the phone',.6,(390,844),1,'turn',12),('Uma, tiny old phone',.5,(320,568),1,'',13),('Vic, ultrawide',.9,(2560,1080),0,'',19),('Wes, left-handed arrows, automatic',.6,(844,390),1,'left',4),('Xia, less motion',.7,(1280,720),0,'calm',14),
  ('Yan, free drive for 15 minutes',1,(1280,720),0,'free',-1),('Zoe, two tabs',.6,(1280,720),0,'tabs',10),('Abe, buys everything',.8,(1280,720),0,'shop',18),('Bea, last police chase',1,(390,844),1,'',23),('Cal, no sound, bad add-on',.5,(1280,720),0,'noaudio',16),('Dot, slow internet',.6,(390,844),1,'slow',21)]
  A,Z=(int(sys.argv[1]) if len(sys.argv)>1 else 1),(int(sys.argv[2]) if len(sys.argv)>2 else 30);bad=0
  for n,(who,sk,vp,to,q,job) in enumerate(P,1):
    if n<A or n>Z:continue
    t0=time.time();er=[];notes=[];fail=[];c=b.new_context(viewport={'width':vp[0],'height':vp[1]},has_touch=bool(to),is_mobile=bool(to),reduced_motion='reduce' if q=='calm' else 'no-preference')
    def page():
      g=c.new_page();g.on('pageerror',lambda e:er.append(str(e)[:200]));g.on('console',lambda m:m.type=='error' and 'workers.dev' not in m.text and 'ERR_' not in m.text and er.append(m.text[:260]));return g
    c.add_init_script("window.driveSkip=1")
    if q=='nostore':c.add_init_script("for(const k of['getItem','setItem','removeItem'])Storage.prototype[k]=()=>{throw new DOMException('no','SecurityError')}")
    if q=='full':c.add_init_script("const o=Storage.prototype.setItem;Storage.prototype.setItem=function(k,v){if(window.__full)throw new DOMException('full','QuotaExceededError');return o.call(this,k,v)}")
    if q=='noaudio':c.add_init_script("delete window.AudioContext;delete window.webkitAudioContext;")
    if q=='pad':c.add_init_script("window.__p={connected:true,axes:[0,0,0,0],buttons:Array.from({length:16},()=>({pressed:false,value:0}))};navigator.getGamepads=()=>[window.__p]")
    g=page()
    if q=='slow':g.route('**/*',lambda r:(time.sleep(.25),r.continue_()))
    if q=='garbage':g.goto(U+'help.html');g.evaluate("()=>{const k='gs-near-miss-';localStorage.setItem(k+'meta0','{\\"at\\":1e15,\\"c\\":5,\\"t\\":\\"{}\\"}');localStorage.setItem(k+'spot0','[[[');localStorage.setItem(k+'set','{\\"a');localStorage.setItem(k+'stars','\\"x\\"');localStorage.setItem(k+'q','null')}")
    def boot(g):
      g.goto(U+'near-miss.html');g.wait_for_function('window.drive',timeout=90000);g.evaluate("()=>{const r=drive.D.r,o=r.render.bind(r);let k=0;r.render=(a,b)=>{if(k++%60===0)o(a,b)};GSPass.game({slug:'t',name:'t',live:()=>false})}")
    boot(g);J=g.evaluate
    HUD="""()=>{const o=[],V=q=>{const e=document.querySelector(q);if(!e)return 0;const s=getComputedStyle(e);if(s.visibility==='hidden'||s.display==='none')return 0;const r=e.getBoundingClientRect();return r.width?r:0};const L=['.ht','.tl','#dash','#whl','#gas','#brk','#nos','#lf','#rt2'];for(const q of L){const r=V(q);if(r&&(r.left<-2||r.right>innerWidth+2||r.top<-2||r.bottom>innerHeight+2))o.push(q+' off screen')}for(let i=0;i<L.length;i++)for(let j=i+1;j<L.length;j++){const x=V(L[i]),y=V(L[j]);if(x&&y&&x.left<y.right-4&&y.left<x.right-4&&x.top<y.bottom-4&&y.top<x.bottom-4)o.push(L[i]+' covers '+L[j])}return o}"""
    RUN="""([sk,secs,seed])=>{const a=drive,m=window.__m??={r:{r:seed}};let bad='',n=0;a.cd=Math.min(a.cd,.01);const T=a.w.t;while(a.mode==='play'&&a.w.t-T<secs&&n++<secs*75+500){a.bot={s:Math.max(0,sk),m,seed};if(sk<0){a.bot=null;if(sk===-2&&!window.__h){window.__h=1;for(const c of['KeyA','KeyW'])document.body.dispatchEvent(new KeyboardEvent('keydown',{code:c,bubbles:true}));}}a.tick(1/60);const w=a.w;if(!isFinite(w.x+w.v+w.s+w.hp+w.nos+w.cash+w.yaw)||w.tr.some(c=>!isFinite(c.s+c.x+c.v)))bad='broken numbers';if(Math.abs(w.x)>7.76)bad='left the road';if(w.tr.length>60)bad='too much traffic';if(w.v<0||w.v>140)bad='impossible speed';}a.bot=null;return bad}"""
    def play(secs):
      while secs>0 and J("drive.mode")=='play':
        r=J(RUN,[sk,min(20,secs),n*13]);secs-=20
        if r and r not in fail:fail.append(r)
        for x in J(HUD):
          if x not in fail:fail.append(x)
    car=['sedan','taxi','suv','van','police'][n%5] if job>5 else 'sedan'
    J("([j,c])=>{const M=drive.M;for(let i=0;i<j;i++)M.st[i]=1;M.cars=[...new Set([...M.cars,c])];M.car=c;M.parts[c]={eng:j>5?2:0,grip:j>5?2:0,body:j>5?2:0,nos:1};drive.go(j,{place:3})}",[job,car]);play(12)
    if q=='mash':
      import random;random.seed(4)
      for k in range(160):g.keyboard.press(random.choice(['Space','KeyW','KeyA','KeyS','KeyD','KeyP','Escape','KeyM','KeyC','KeyH','Enter','Tab','ArrowLeft','ArrowUp']))
      J("drive.pause(false);0");notes.append('160 keys')
      if J("drive.mode")=='menu':J("drive.go(1);0")
    if q=='fingers':
      k=c.new_cdp_session(g);import random;random.seed(5)
      for r in range(40):
        for ty in('touchStart','touchMove'):k.send('Input.dispatchTouchEvent',{'type':ty,'touchPoints':[{'x':random.randint(5,350),'y':random.randint(400,730),'id':d} for d in range(3)]})
        k.send('Input.dispatchTouchEvent',{'type':'touchEnd','touchPoints':[]})
      g.wait_for_timeout(200);notes.append('120 touches, stuck pedals: '+str(J("(()=>{const i=drive.input();return i.g+i.b+Math.abs(i.s)+i.n})()")))
      if J("(()=>{const i=drive.input();return i.g+i.b+Math.abs(i.s)+i.n})()"):fail.append('a pedal stuck down')
    if q=='wheel':
      k=c.new_cdp_session(g);bx=lambda e:(lambda r:(r['x']+r['width']/2,r['y']+r['height']/2,r['width']/2))(g.locator(e).bounding_box());import math;x,y,R=bx('#whl');ga=bx('#gas');no=bx('#nos');pt=lambda a:{'x':x+math.sin(a)*R*.75,'y':y-math.cos(a)*R*.75,'id':0};k.send('Input.dispatchTouchEvent',{'type':'touchStart','touchPoints':[pt(0)]})
      for a in(.3,.6,.9,1.2):k.send('Input.dispatchTouchEvent',{'type':'touchMove','touchPoints':[pt(a)]})
      k.send('Input.dispatchTouchEvent',{'type':'touchStart','touchPoints':[pt(1.2),{'x':ga[0],'y':ga[1],'id':1}]});i1=J("drive.input()");k.send('Input.dispatchTouchEvent',{'type':'touchEnd','touchPoints':[]});i2=J("drive.input()");notes.append(f"wheel right {i1['s']:.2f} with pedal {i1['g']}, let go {i2['s']}")
      if i1['s']<.7 or not i1['g'] or i2['s'] or i2['g']:fail.append('wheel or pedal wrong')
      k.send('Input.dispatchTouchEvent',{'type':'touchStart','touchPoints':[{'x':no[0],'y':no[1],'id':0}]});
      if not J("drive.input().n"):fail.append('nitro button dead')
      k.send('Input.dispatchTouchEvent',{'type':'touchEnd','touchPoints':[]})
    if q=='pad':
      J("window.__p.axes[0]=.9;window.__p.buttons[7].value=1;window.__p.buttons[0].value=1;0");g.wait_for_timeout(500);i1=J("drive.input()");J("window.__p.axes[0]=0;window.__p.buttons[7].value=0;window.__p.buttons[0].value=0;0");g.wait_for_timeout(200);notes.append(str(i1))
      if i1['s']<.7 or i1['g']<.9 or not i1['n']:fail.append('gamepad wrong')
    if q=='full':J("window.__full=true;0")
    if q=='pause':
      for k in range(15):J("drive.act('pause');0");g.wait_for_timeout(30);J("drive.act('resume');0")
    if q=='turn':
      for k in range(4):g.set_viewport_size({'width':844,'height':390} if k%2==0 else {'width':390,'height':844});g.wait_for_timeout(150);play(5)
    if q=='left':J("for(const i of['cleft','cwheel','cauto','cshake'])document.getElementById(i).click();0");notes.append('settings changed')
    if q=='noaudio':J("setTimeout(()=>{throw new Error('ADDON')},0);0");g.wait_for_timeout(60);er=[e for e in er if 'ADDON' not in e]
    if q in('die','crashquit','corrupt','tabs'):
      play(4)
      if J("drive.mode")!='play':J("([j])=>drive.go(j)",[job]);play(9)
      J("drive.w.hp=drive.w.mh;drive.keep();0");play(1.5);J("drive.keep();0")
      if q=='crashquit':J("drive.w.wreck={t:.4,f:20,sp:3,up:3};drive.keep();0")
      a=J("[drive.w.s,drive.w.t,drive.w.job,drive.w.near]")
      if q=='die':g.close(run_before_unload=False)
      if q=='corrupt':J("""()=>{const k='gs-near-miss-',a=JSON.parse(localStorage[k+'spot0']||'null')||{at:0},b=JSON.parse(localStorage[k+'spot1']||'null')||{at:0},w=a.at>b.at?'spot0':'spot1';localStorage[k+w]=localStorage[k+w].slice(0,700);Storage.prototype.setItem=()=>{}}""")
      if q!='die':g.close()
      g=page();boot(g);J=g.evaluate
      if not g.is_visible('#cont'):fail.append('progress lost')
      else:
        g.click('#cont');z=J("[drive.w.s,drive.w.t,drive.w.job,drive.w.near]");notes.append(f'came back {abs(a[1]-z[1]):.1f} s from where they stopped')
        if abs(a[1]-z[1])>6 or a[2]!=z[2]:fail.append('came back to the wrong place')
      play(10)
    if q=='tabs':h=page();boot(h);h.evaluate("drive.go(0)");h.wait_for_timeout(500);h.close();play(10)
    if q=='gl':
      J("GSPass.game({slug:'t',name:'t',live:()=>true,status:()=>1,onHold:()=>drive.keep()});drive.w.hp=drive.w.mh;drive.D.r.getContext().getExtension('WEBGL_lose_context').loseContext();0");g.wait_for_timeout(2600);h=J("GSPass.held");notes.append('restart offered: '+str(h));h or fail.append('no restart offered');er=[e for e in er if 'ontext' not in e];g.keyboard.press('Enter');g.wait_for_timeout(1500);g.wait_for_function('window.drive',timeout=60000);J("GSPass.game({slug:'t',name:'t',live:()=>false})")
      if not g.is_visible('#cont'):fail.append('progress lost')
      else:g.click('#cont')
    if q=='free':
      for k in range(45):
        J("drive.w.hp=drive.w.mh;0");play(20)
      notes.append(f"{J('drive.w.s/1000'):.1f} km in {J('drive.w.t/60'):.1f} min, {J('drive.w.near')} near misses");J("drive.w.hp=1;0")
    if q=='all':
      won=0
      J("drive.M.cars=['sedan','police','race'];0")
      for j in range(24):
        for tr in range(5):
          J("([j])=>{const M=drive.M;M.car=j<6?'sedan':j<18?'police':'race';M.parts[M.car]={eng:3,grip:4,body:4,nos:3};for(const q of['#end','#menu'])document.querySelector(q).hidden=true;drive.go(j)}",[j]);play(230)
          if J("drive.w.done")=='win':won+=1;break
          else:
            if tr==4:notes.append('stuck on job '+str(j+1)+' '+J('drive.w.why'))
      notes.append(f'finished {won} of 24 jobs, {J("Object.values(drive.M.st).reduce((a,b)=>a+b,0)")} stars, ${J("Math.floor(drive.M.cash)")}')
      if won<24:fail.append('a job could not be finished')
    for k in range(20):
      if J("drive.mode")!='play':break
      if k>12:J("drive.w.hp=0;drive.w.wreck={t:1.8,f:20,sp:1,up:1};0")
      play(20)
    g.wait_for_timeout(900)
    if J("drive.mode")!='end':fail.append('drive never ended: '+J("drive.mode"))
    else:
      z=J("()=>{const e=document.querySelector('#end').getBoundingClientRect(),w=drive.w;return[!document.querySelector('#end').hidden,e.left>=0&&e.right<=innerWidth+1&&e.bottom<=innerHeight+1,w.done,w.why,w.t,w.crash,w.near]}")
      if not z[0] or not z[1]:fail.append('end screen wrong')
      notes.append(f"job {job+1}: {'done' if z[2]=='win' else 'not done, '+z[3]}, {z[4]:.0f} s, {z[5]} crashes, {z[6]} near misses")
      if q=='shop':
        J("drive.M.cash=1e6;drive.act('menu');0")
        for k in range(8):
          if g.is_visible('#buy'):g.click('#buy')
          for r in range(18):
            e=g.query_selector('#pts button:not(:disabled)')
            if not e:break
            e.click()
          g.click('#col button:nth-child(5)');g.click('[data-a=fwd]')
        a=J("JSON.stringify([drive.M.cash,drive.M.cars,drive.M.parts,drive.M.paint])");g.reload();g.wait_for_function('window.drive',timeout=60000);notes.append(f"{J('drive.M.cars.length')} cars, {J('Object.values(drive.M.parts).reduce((a,p)=>a+Object.values(p).reduce((x,y)=>x+y,0),0)')} parts")
        if J("JSON.stringify([drive.M.cash,drive.M.cars,drive.M.parts,drive.M.paint])")!=a or J('drive.M.cars.length')<8:fail.append('shopping was not kept')
        g.click('#jb');g.wait_for_timeout(200);g.click('[data-j="3"]')
      elif q not in('nostore','full'):
        a=J("JSON.stringify([drive.M.cash,drive.M.st])");g.reload();g.wait_for_function('window.drive',timeout=60000)
        if J("JSON.stringify([drive.M.cash,drive.M.st])")!=a:fail.append('money or stars were not kept')
        g.click('#gob')
        if J('Object.keys(drive.M.st).length')>=24:g.wait_for_timeout(200);g.click('[data-j="3"]')
      else:g.click('#ag')
      if J("drive.mode")!='play':fail.append('could not drive again')
    if er:fail+=['ERROR '+e for e in dict.fromkeys(er)]
    bad+=bool(fail);print(f"{n:2} {'FAIL' if fail else 'ok  '} {who} | {'; '.join(notes)} | {'; '.join(fail)} [{time.time()-t0:.0f}s]",flush=True);c.close()
  print('failed',bad);b.close()
''')
