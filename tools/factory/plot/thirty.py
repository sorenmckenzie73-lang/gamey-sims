# 30 robot farmers, each with an own device, skill and one thing that goes wrong. Run: python3 plot/thirty.py [first] [last]
import sys,json,time,random
s=open('/home/claude/fac/passt.py').read();i=s.index("  # new engine");exec(s[:i]+'''
  P=[('Ava, first farm ever',.1,(390,844),1,'',0),('Ben, casual',.4,(1366,768),0,'',6),('Cy, good',.8,(1920,1080),0,'',14),('Dee, builds the whole island',1,(1280,720),0,'all',0),('Eli, never moves',-1,(414,896),1,'',0),('Fay, only grows wheat',.5,(820,1180),1,'wheat',12),
  ('Gus, mashes every key',.5,(1280,800),0,'mash',3),('Hana, three fingers',.5,(360,740),1,'fingers',2),('Ian, walks with a thumb',.5,(390,844),1,'thumb',4),('Jo, gamepad',.6,(1280,720),0,'pad',8),('Kai, phone dies',.8,(390,844),1,'die',11),('Lea, closes the tab while paying',.6,(1280,720),0,'crashquit',5),
  ('Mo, sideways phone',.95,(844,390),1,'',22),('Nia, private mode',.5,(1280,720),0,'nostore',7),('Oz, storage is full',.6,(390,844),1,'full',9),('Pia, damaged save',.7,(1280,720),0,'corrupt',16),('Quin, garbage save',.6,(1280,720),0,'garbage',0),('Rae, 3D picture lost',.7,(390,844),1,'gl',13),
  ('Sam, pauses constantly',.6,(1024,768),1,'pause',10),('Tia, turns the phone',.6,(390,844),1,'turn',18),('Uma, tiny old phone',.5,(320,568),1,'',20),('Vic, ultrawide',.9,(2560,1080),0,'',30),('Wes, walks with the mouse',.6,(1280,720),0,'mouse',6),('Xia, less motion',.7,(1280,720),0,'calm',25),
  ('Yan, plays for three hours',.9,(1280,720),0,'long',0),('Zoe, two tabs',.6,(1280,720),0,'tabs',15),('Abe, buys every upgrade',.8,(1280,720),0,'shop',28),('Bea, walks into every corner',1,(390,844),1,'walls',35),('Cal, no sound, bad add-on',.5,(1280,720),0,'noaudio',17),('Dot, slow internet',.6,(390,844),1,'slow',24)]
  A,Z=(int(sys.argv[1]) if len(sys.argv)>1 else 1),(int(sys.argv[2]) if len(sys.argv)>2 else 30);bad=0
  for n,(who,sk,vp,to,q,mins) in enumerate(P,1):
    if n<A or n>Z:continue
    t0=time.time();er=[];notes=[];fail=[];c=b.new_context(viewport={'width':vp[0],'height':vp[1]},has_touch=bool(to),is_mobile=bool(to),reduced_motion='reduce' if q=='calm' else 'no-preference')
    def page():
      g=c.new_page();g.on('pageerror',lambda e:er.append(str(e)[:200]));g.on('console',lambda m:m.type=='error' and 'workers.dev' not in m.text and 'ERR_' not in m.text and er.append(m.text[:260]));return g
    c.add_init_script("window.plotSkip=1")
    if q=='nostore':c.add_init_script("for(const k of['getItem','setItem','removeItem'])Storage.prototype[k]=()=>{throw new DOMException('no','SecurityError')}")
    if q=='full':c.add_init_script("const o=Storage.prototype.setItem;Storage.prototype.setItem=function(k,v){if(window.__full)throw new DOMException('full','QuotaExceededError');return o.call(this,k,v)}")
    if q=='noaudio':c.add_init_script("delete window.AudioContext;delete window.webkitAudioContext;")
    if q=='pad':c.add_init_script("window.__p={connected:true,axes:[0,0,0,0],buttons:Array.from({length:16},()=>({pressed:false,value:0}))};navigator.getGamepads=()=>[window.__p]")
    g=page()
    if q=='slow':g.route('**/*',lambda r:(time.sleep(.25),r.continue_()))
    if q=='garbage':g.goto(U+'help.html');g.evaluate("()=>{const k='gs-plot-twist-';localStorage.setItem(k+'meta0','{\\"at\\":1e15,\\"c\\":5,\\"t\\":\\"{}\\"}');localStorage.setItem(k+'farm0','[[[');localStorage.setItem(k+'known','{\\"a');localStorage.setItem(k+'stars','\\"x\\"');localStorage.setItem(k+'q','null')}")
    def boot(g):
      g.goto(U+'plot-twist.html');g.wait_for_function('!!window.plot',timeout=90000);g.evaluate("()=>{const r=plot.V.r,o=r.render.bind(r);let k=0;r.render=(a,b)=>{if(k++%60===0)o(a,b)};GSPass.game({slug:'t',name:'t',live:()=>false})}")
    boot(g);J=g.evaluate
    HUD="""()=>{const o=[],V=q=>{const e=document.querySelector(q);if(!e||e.hidden)return 0;const s=getComputedStyle(e);if(s.visibility==='hidden'||s.display==='none')return 0;const r=e.getBoundingClientRect();return r.width?r:0};const L=['.tm','.tl','#goal','#shopb','#cropb'];for(const q of L){const r=V(q);if(r&&(r.left<-2||r.right>innerWidth+2||r.top<-2||r.bottom>innerHeight+2))o.push(q+' off screen')}for(let i=0;i<L.length;i++)for(let j=i+1;j<L.length;j++){const x=V(L[i]),y=V(L[j]);if(x&&y&&x.left<y.right-4&&y.left<x.right-4&&x.top<y.bottom-4&&y.top<x.bottom-4)o.push(L[i]+' covers '+L[j])}return o}"""
    RUN="""([sk,secs,seed])=>{const a=plot,S=a.S,m=window.__m??={r:{r:seed}};let bad='',n=0;const T=a.w.t;while((a.mode==='play'||a.mode==='end')&&a.w.t-T<secs&&n++<secs*40+500){if(a.mode==='end')a.act('stay');a.bot=sk<0?null:{s:sk,m,seed};a.tick(1/30);const w=a.w,i=S.at(w.p.x,w.p.z);if(!isFinite(w.p.x+w.p.z+w.coins+w.wood+w.stone))bad='broken numbers';if(i<0||!w.own[i])bad='walked off the island';if(w.coins<-.01||w.wood<-.01||w.stone<-.01)bad='spent more than they had';if(w.h.some(o=>{const i=S.at(o.x,o.z);return i<0||!w.own[i]}))bad='a skeleton fell in the sea';if(w.p.n>S.cap(w)+1||Object.values(w.p.bag).some(v=>v<=0))bad='basket wrong';}a.bot=null;return bad}"""
    def play(secs):
      while secs>0:
        r=J(RUN,[sk,min(60,secs),n*13]);secs-=60;g.wait_for_timeout(40)
        if r and r not in fail:fail.append(r)
        for x in J(HUD):
          if x not in fail:fail.append(x)
    J("([t,s,seed])=>{const S=plot.S,w=S.newFarm(seed),m={r:{r:seed}};while(w.t<t*60){const a=S.think(w,s,m);w.ev.length=0;S.step(w,a[0],a[1]);}plot.w=w;plot.go();0}",[mins,max(.3,sk),n]);play(45)
    if q=='mash':
      random.seed(4)
      for k in range(160):g.keyboard.press(random.choice(['Space','KeyW','KeyA','KeyS','KeyD','KeyP','Escape','KeyM','KeyE','Digit1','Digit2','Digit7','Enter','Tab','ArrowLeft','ArrowUp']))
      J("plot.pause(false);0");notes.append('160 keys')
      if J("plot.mode")=='shop':g.keyboard.press('Escape')
      if J("plot.mode")=='menu':J("plot.go();0")
      J("document.querySelectorAll('.pop').forEach(e=>e.hidden=true)")
    if q=='fingers':
      k=c.new_cdp_session(g);random.seed(5)
      for r in range(40):
        for ty in('touchStart','touchMove'):k.send('Input.dispatchTouchEvent',{'type':ty,'touchPoints':[{'x':random.randint(5,350),'y':random.randint(200,560),'id':d} for d in range(3)]})
        k.send('Input.dispatchTouchEvent',{'type':'touchEnd','touchPoints':[]})
      g.wait_for_timeout(200);z=J("plot.input()");notes.append('120 touches, still walking: '+str(bool(z['x'] or z['z'])))
      if z['x'] or z['z']:fail.append('kept walking after letting go')
    if q=='thumb':
      k=c.new_cdp_session(g);a=J("[plot.w.p.x,plot.w.p.z]");k.send('Input.dispatchTouchEvent',{'type':'touchStart','touchPoints':[{'x':190,'y':560}]});k.send('Input.dispatchTouchEvent',{'type':'touchMove','touchPoints':[{'x':190,'y':610}]});z=J("plot.input()");g.wait_for_timeout(500);k.send('Input.dispatchTouchEvent',{'type':'touchEnd','touchPoints':[]});o=J("plot.input()");d=J("[plot.w.p.x,plot.w.p.z]");notes.append(f"thumb down gives {z['z']:.1f}, moved {abs(d[0]-a[0])+abs(d[1]-a[1]):.1f}")
      if z['z']<.9 or o['z'] or abs(d[0]-a[0])+abs(d[1]-a[1])<.2:fail.append('thumb control wrong')
      if g.is_visible('#shopb'):
        g.tap('#shopb');g.wait_for_timeout(100);ok=g.is_visible('#shop');g.tap('#shop .x');g.wait_for_timeout(80);notes.append('upgrades opened: '+str(ok));ok or fail.append('upgrade button dead')
      J("plot.w.p.x=0;plot.w.p.z=5.3;plot.w.p.act='';0");g.wait_for_timeout(700)
      if g.is_visible('#cropb') and g.locator('#cropb button').count()>1:
        g.tap('#cropb button:nth-of-type(2)');g.wait_for_timeout(200);k2=J("plot.w.f[plot.S.at(plot.w.p.x,plot.w.p.z)].c");notes.append('field changed to '+k2);k2=='carrot' or fail.append('crop button wrong')
      else:fail.append('no crop button')
    if q=='mouse':
      J("plot.w.p.x=0;plot.w.p.z=2.2;0");g.wait_for_timeout(500);a=J("plot.w.p.z");g.mouse.move(640,560);g.mouse.down();g.wait_for_timeout(900);g.mouse.up();d=J("plot.w.p.z");o=J("plot.input()");g.keyboard.down('KeyD');z=J("plot.input()");g.keyboard.up('KeyD');notes.append(f'mouse walked {d-a:.1f}, key D gives {z["x"]}')
      if d-a<.5 or o['z'] or z['x']<.9:fail.append('mouse or keys wrong')
    if q=='pad':
      J("window.__p.axes[0]=.9;0");g.wait_for_timeout(200);z=J("plot.input()");J("window.__p.axes[0]=0;window.__p.buttons[3].pressed=true;0");g.wait_for_timeout(150);ok=g.is_visible('#shop');J("window.__p.buttons[3].pressed=false;window.__p.buttons[1].pressed=true;0");g.wait_for_timeout(150);J("window.__p.buttons[1].pressed=false;0");notes.append(f"stick {z['x']:.1f}, upgrades {ok}")
      if z['x']<.8 or not ok or g.is_visible('#shop'):fail.append('gamepad wrong')
    if q=='full':J("window.__full=true;0")
    if q=='pause':
      for k in range(15):J("plot.act('pause');0");g.wait_for_timeout(30);J("plot.act('resume');0")
    if q=='turn':
      for k in range(4):g.set_viewport_size({'width':844,'height':390} if k%2==0 else {'width':390,'height':844});g.wait_for_timeout(150);play(30)
    if q=='wheat':
      for k in range(8):J("for(const i in plot.w.f)plot.S.setCrop(plot.w,+i,'wheat');0");play(40)
    if q=='noaudio':J("setTimeout(()=>{throw new Error('ADDON')},0);0");g.wait_for_timeout(60);er=[e for e in er if 'ADDON' not in e]
    if q=='walls':
      r=J("""()=>{const S=plot.S,w=plot.w;let bad=0,st=0,seed=9;const rn=()=>(seed=(seed*16807)%2147483647)/2147483647;for(let k=0;k<400;k++){const a=rn()*6.28,x=w.p.x,z=w.p.z;for(let i=0;i<45;i++){S.step(w,Math.cos(a),Math.sin(a));w.ev.length=0;const q=S.at(w.p.x,w.p.z);if(q<0||!w.own[q])bad++;}if(Math.hypot(w.p.x-x,w.p.z-z)<.02)st++;}return[bad,st]}""");notes.append(f'400 random walks, {r[0]} off the land, stuck {r[1]} times');(r[0] or r[1]>60) and fail.append('walls wrong')
    if q in('die','crashquit','corrupt','tabs'):
      play(20)
      if q=='crashquit':J("()=>{const S=plot.S,Q=S.pads(plot.w)[0];plot.w.coins=9999;plot.w.p.x=Q.x;plot.w.p.z=Q.z;for(let i=0;i<14;i++)S.step(plot.w,0,0);plot.w.ev.length=0}")
      J("plot.keep();0");a=J("[plot.w.t,plot.w.c.land,plot.w.coins,plot.w.p.n]")
      if q=='corrupt':
        play(2);J("plot.keep();0");J("""()=>{const k='gs-plot-twist-',a=JSON.parse(localStorage[k+'farm0']||'null')||{at:0},b=JSON.parse(localStorage[k+'farm1']||'null')||{at:0},w=a.at>b.at?'farm0':'farm1';localStorage[k+w]=localStorage[k+w].slice(0,700);Storage.prototype.setItem=()=>{}}""")
      if q=='die':g.close(run_before_unload=False)
      else:g.close()
      g=page();boot(g);J=g.evaluate;z=J("[plot.w.t,plot.w.c.land,plot.w.coins,plot.w.p.n]");notes.append(f'came back {abs(a[0]-z[0]):.1f} s from where they stopped, {z[1]+2} lands')
      if abs(a[0]-z[0])>6 or abs(a[1]-z[1])>1:fail.append('came back to the wrong place')
      g.click('#gob');play(30)
    if q=='tabs':h=page();boot(h);h.evaluate("plot.go()");h.wait_for_timeout(500);h.close();play(10)
    if q=='gl':
      J("GSPass.game({slug:'t',name:'t',live:()=>true,status:()=>1,onHold:()=>plot.keep()});plot.V.r.getContext().getExtension('WEBGL_lose_context').loseContext();0");g.wait_for_timeout(2600);h=J("GSPass.held");notes.append('restart offered: '+str(h));h or fail.append('no restart offered');er=[e for e in er if 'ontext' not in e];g.keyboard.press('Enter');g.wait_for_timeout(1500);g.wait_for_function('!!window.plot',timeout=60000);J("GSPass.game({slug:'t',name:'t',live:()=>false})")
      if J("plot.w.t")<13*60:fail.append('progress lost')
      g.click('#gob')
    if q=='all':
      for k in range(80):
        play(60)
        if J("plot.w.done"):break
      notes.append(f"castle after {J('plot.w.done')/60:.0f} min");J("plot.w.done") or fail.append('castle never finished')
      g.wait_for_timeout(300);J("plot.w.b.castle.on=0;plot.w.b.castle.lv=3;plot.w.wood=plot.w.stone=999;plot.w.coins=1e5;{const l=plot.S.LAND[plot.w.b.castle.l];plot.w.p.x=l.x+1.4;plot.w.p.z=l.z+1.4;}for(let i=0;i<200&&plot.mode==='play';i++)plot.tick(1/30);0");g.wait_for_timeout(3200)
      ok=J("(()=>{const e=document.querySelector('#end').getBoundingClientRect();return !document.querySelector('#end').hidden&&e.top>=0&&e.bottom<=innerHeight+1})()");notes.append('ending shown: '+str(ok));ok or fail.append('ending wrong')
      if ok:g.click('[data-a=stay]')
    if q=='long':
      for k in range(90):play(120)
      sz=J("Object.keys(localStorage).reduce((a,k)=>a+localStorage[k].length,0)");notes.append(f"3 hours, save is {sz//1000} KB, {J('plot.w.coins|0')} coins, {J('plot.w.ev.length+plot.w.od.length+plot.w.cr.length')} loose things")
      if sz>400000:fail.append('save keeps growing')
    if q=='shop':
      J("plot.w.coins=1e7;0");g.keyboard.press('KeyE');g.wait_for_timeout(200)
      for k in range(60):
        e=g.query_selector('#ups button:not(:disabled)')
        if not e:break
        e.click()
      u=J("Object.values(plot.w.up).reduce((a,b)=>a+b,0)");notes.append(f'{u} of 35 upgrades');u==35 or fail.append('upgrades missing');g.keyboard.press('Escape');play(60)
    play(60);z=J("[plot.w.c.land+2,plot.w.g,plot.w.h.length,plot.w.coins|0,plot.mode]");notes.append(f'{z[0]} lands, goal {min(24,z[1]+1)}, {z[2]} skeletons')
    if q not in('nostore','full'):
      J("plot.keep();0");a=J("JSON.stringify([plot.w.coins,plot.w.own,plot.w.up])");J("plot.act('menu');0");a=J("JSON.stringify([plot.w.coins,plot.w.own,plot.w.up])");g.reload();g.wait_for_function('!!window.plot',timeout=60000)
      if J("JSON.stringify([plot.w.coins,plot.w.own,plot.w.up])")!=a:fail.append('farm was not kept')
      if q!='':J("0")
      g.click('#gob')
    if J("plot.mode")!='play':fail.append('could not carry on: '+J("plot.mode"))
    if er:fail+=['ERROR '+e for e in dict.fromkeys(er)]
    bad+=bool(fail);print(f"{n:2} {'FAIL' if fail else 'ok  '} {who} | {'; '.join(notes)} | {'; '.join(fail)} [{time.time()-t0:.0f}s]",flush=True);c.close()
  print('failed',bad);b.close()
''')
