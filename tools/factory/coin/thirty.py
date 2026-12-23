# 30 robot players, each with an own device, skill and one thing that goes wrong. Run: python3 coin/thirty.py [first] [last]
import sys,json,time,random
s=open('/home/claude/fac/passt.py').read();i=s.index("  # new engine");exec(s[:i]+'''
  P=[('Ava, first game ever',.2,(390,844),1,'',0),('Ben, casual',.4,(1366,768),0,'',1),('Cy, good',.8,(1920,1080),0,'',4),('Dee, beats the whole tour',1,(1280,720),0,'all',0),('Eli, never flicks',-1,(414,896),1,'',0),('Fay, always full power',.5,(820,1180),1,'power',2),
  ('Gus, mashes every key',.5,(1280,800),0,'mash',1),('Hana, three fingers',.5,(360,740),1,'fingers',2),('Ian, plays with a thumb',.5,(390,844),1,'thumb',3),('Jo, gamepad',.6,(1280,720),0,'pad',5),('Kai, phone dies mid-flick',.8,(390,844),1,'die',6),('Lea, closes the tab',.6,(1280,720),0,'crashquit',7),
  ('Mo, sideways phone',.95,(844,390),1,'',11),('Nia, private mode',.5,(1280,720),0,'nostore',3),('Oz, storage is full',.6,(390,844),1,'full',2),('Pia, damaged save',.7,(1280,720),0,'corrupt',9),('Quin, garbage save',.6,(1280,720),0,'garbage',0),('Rae, 3D picture lost',.7,(390,844),1,'gl',8),
  ('Sam, pauses constantly',.6,(1024,768),1,'pause',10),('Tia, turns the phone',.6,(390,844),1,'turn',12),('Uma, tiny old phone',.5,(320,568),1,'',13),('Vic, ultrawide',.9,(2560,1080),0,'',19),('Wes, mouse and keys',.6,(1280,720),0,'mouse',14),('Xia, less motion',.7,(1280,720),0,'calm',15),
  ('Yan, every trick shot',1,(1280,720),0,'tricks',0),('Zoe and Zack, two players',.6,(1280,720),0,'two',0),('Abe, buys and tries every striker',.8,(1280,720),0,'shop',18),('Bea, The Banker',1,(390,844),1,'',23),('Cal, no sound, bad add-on',.5,(1280,720),0,'noaudio',16),('Dot, slow internet',.6,(390,844),1,'slow',21)]
  A,Z=(int(sys.argv[1]) if len(sys.argv)>1 else 1),(int(sys.argv[2]) if len(sys.argv)>2 else 30);bad=0
  for n,(who,sk,vp,to,q,job) in enumerate(P,1):
    if n<A or n>Z:continue
    t0=time.time();er=[];notes=[];fail=[];c=b.new_context(viewport={'width':vp[0],'height':vp[1]},has_touch=bool(to),is_mobile=bool(to),reduced_motion='reduce' if q=='calm' else 'no-preference')
    def page():
      g=c.new_page();g.on('pageerror',lambda e:er.append(str(e)[:200]));g.on('console',lambda m:m.type=='error' and 'workers.dev' not in m.text and 'ERR_' not in m.text and er.append(m.text[:260]));return g
    c.add_init_script("window.coinSkip=1")
    if q=='nostore':c.add_init_script("for(const k of['getItem','setItem','removeItem'])Storage.prototype[k]=()=>{throw new DOMException('no','SecurityError')}")
    if q=='full':c.add_init_script("const o=Storage.prototype.setItem;Storage.prototype.setItem=function(k,v){if(window.__full)throw new DOMException('full','QuotaExceededError');return o.call(this,k,v)}")
    if q=='noaudio':c.add_init_script("delete window.AudioContext;delete window.webkitAudioContext;")
    if q=='pad':c.add_init_script("window.__p={connected:true,axes:[0,0,0,0],buttons:Array.from({length:16},()=>({pressed:false,value:0}))};navigator.getGamepads=()=>[window.__p]")
    g=page()
    if q=='slow':g.route('**/*',lambda r:(time.sleep(.25),r.continue_()))
    if q=='garbage':g.goto(U+'help.html');g.evaluate("()=>{const k='gs-pocket-money-';localStorage.setItem(k+'meta0','{\\"at\\":1e15,\\"c\\":5,\\"t\\":\\"{}\\"}');localStorage.setItem(k+'spot0','[[[');localStorage.setItem(k+'known','{\\"a');localStorage.setItem(k+'stars','\\"x\\"');localStorage.setItem(k+'q','null')}")
    def boot(g):
      g.goto(U+'pocket-money.html');g.wait_for_function('!!window.coin',timeout=90000);g.evaluate("()=>{const r=coin.V.r,o=r.render.bind(r);let k=0;r.render=(a,b)=>{if(k++%60===0)o(a,b)};GSPass.game({slug:'t',name:'t',live:()=>false})}")
    boot(g);J=g.evaluate
    HUD="""()=>{const o=[],V=q=>{const e=document.querySelector(q);if(!e||e.hidden)return 0;const s=getComputedStyle(e);if(s.visibility==='hidden'||s.display==='none')return 0;const r=e.getBoundingClientRect();return r.width?r:0};const L=['.tl','#p0','#p1','#tk','#sl'];for(const q of L){const r=V(q);if(r&&(r.left<-6||r.right>innerWidth+6||r.top<-2||r.bottom>innerHeight+2))o.push(q+' off screen')}for(let i=0;i<L.length;i++)for(let j=i+1;j<L.length;j++){const x=V(L[i]),y=V(L[j]);if(x&&y&&x.left<y.right-4&&y.left<x.right-4&&x.top<y.bottom-4&&y.top<x.bottom-4)o.push(L[i]+' covers '+L[j])}return o}"""
    RUN="""([sk,secs,seed])=>{const a=coin,S=a.S;let bad='',n=0;while(a.mode==='play'&&n++<secs*30){a.bot=sk<0?null:{s:sk,seed};a.tick(1/30);const w=a.w;if(w.d.some(d=>!isFinite(d.x+d.z+d.vx+d.vz)||Math.abs(d.x)>5||Math.abs(d.z)>5))bad='a coin left the board';if(w.st&&(!isFinite(w.st.x+w.st.z)||Math.abs(w.st.x)>5||Math.abs(w.st.z)>5))bad='the striker left the board';if(!w.trick){if(S.left(w,0)>w.n0||S.left(w,1)>w.n0||w.d.filter(d=>d.k===3).length>1)bad='too many coins';if(!w.mv)for(let i=0;i<w.d.length;i++)for(let j=i+1;j<w.d.length;j++)if(Math.hypot(w.d[i].x-w.d[j].x,w.d[i].z-w.d[j].z)<.46)bad='coins inside each other';}}a.bot=null;return bad}"""
    def play(secs):
      while secs>0 and J("coin.mode")=='play':
        r=J(RUN,[sk,min(40,secs),n*13]);secs-=40;g.wait_for_timeout(30)
        if r and r not in fail:fail.append(r)
        for x in J(HUD):
          if x not in fail:fail.append(x)
    J("([j])=>{for(let i=0;i<j;i++)coin.M.st[i]=1;coin.go(j)}",[job]);g.wait_for_timeout(120);play(3)
    if q=='mash':
      random.seed(4)
      for k in range(160):g.keyboard.press(random.choice(['Space','KeyA','KeyD','KeyP','Escape','KeyM','Enter','Tab','ArrowLeft','ArrowRight']))
      J("coin.pause(false);0");notes.append('160 keys')
      if J("coin.mode")!='play':J("coin.go(1);0")
      J("document.querySelectorAll('.pop').forEach(e=>e.hidden=true)")
    if q=='fingers':
      k=c.new_cdp_session(g);random.seed(5)
      for r in range(40):
        for ty in('touchStart','touchMove'):k.send('Input.dispatchTouchEvent',{'type':ty,'touchPoints':[{'x':random.randint(5,350),'y':random.randint(200,700),'id':d} for d in range(3)]})
        k.send('Input.dispatchTouchEvent',{'type':'touchEnd','touchPoints':[]})
      g.wait_for_timeout(200);z=J("coin.aim");notes.append('120 touches, still aiming: '+str(bool(z)));z and J("coin.w.who===0&&!coin.w.mv") and fail.append('aim stuck')
    WAIT="()=>{for(let i=0;i<9000&&coin.mode==='play'&&(coin.w.mv||coin.w.who);i++)coin.tick(1/30);return coin.mode==='play'}"
    if q=='thumb':
      J(WAIT);k=c.new_cdp_session(g);T=lambda ty,x,y:k.send('Input.dispatchTouchEvent',{'type':ty,'touchPoints':[{'x':x,'y':y}] if ty!='touchEnd' else []})
      bx=g.locator('#sl').bounding_box();cy=bx['y']+bx['height']/2;T('touchStart',bx['x']+bx['width']/2,cy);T('touchMove',bx['x']+bx['width']*.8,cy);T('touchEnd',0,0);x=J("coin.w.x");a=J("coin.w.shots");T('touchStart',195,480);T('touchMove',195,560);p=J("coin.aim");T('touchMove',195,482);g.wait_for_timeout(80);p2=J("coin.aim");T('touchEnd',0,0);b0=J("coin.w.shots");T('touchStart',195,480);T('touchMove',200,580);T('touchEnd',0,0);g.wait_for_timeout(60);b1=J("coin.w.shots");notes.append(f"striker slid to {x:.1f}, pull aims up at {p['pw']:.2f}, cancel fired {b0-a}, let go fired {b1-b0}")
      if x<1 or p['z']>-.9 or p2 or b0!=a or b1-b0!=1:fail.append('thumb control wrong')
    if q=='mouse':
      J(WAIT);bx=g.locator('#sl').bounding_box();cy=bx['y']+bx['height']/2;g.mouse.move(bx['x']+bx['width']/2,cy);g.mouse.down();g.mouse.move(bx['x']+bx['width']*.2,cy,steps=3);g.mouse.up();x=J("coin.w.x");a=J("coin.w.shots");g.mouse.move(640,300);g.mouse.down();g.mouse.move(600,420,steps=4);p=J("coin.aim");g.mouse.up();g.wait_for_timeout(50);b0=J("coin.w.shots");ok=J(WAIT);g.keyboard.down('KeyD');g.wait_for_timeout(300);g.keyboard.up('KeyD');x2=J("coin.w.x");a2=J("coin.w.shots");g.keyboard.down('ArrowRight');g.wait_for_timeout(150);g.keyboard.up('ArrowRight');g.keyboard.down('Space');g.wait_for_timeout(500);g.keyboard.up('Space');g.wait_for_timeout(80);b2=J("coin.w.shots");notes.append(f"slid to {x:.1f}, mouse flicked {b0-a} to the right {p['x']>0}, D key moved to {x2:.1f}, Space flicked {b2-a2}")
      if x>-1 or b0-a!=1 or p['x']<=0 or (ok and (x2<=0 or b2-a2!=1)):fail.append('mouse or keys wrong')
    if q=='pad':
      J(WAIT);J("window.__p.axes[0]=.9;0");g.wait_for_timeout(350);J("window.__p.axes[0]=0;window.__p.axes[3]=.9;0");g.wait_for_timeout(250);x=J("coin.w.x");p=J("coin.aim");a=J("coin.w.shots");J("window.__p.buttons[0].pressed=true;0");g.wait_for_timeout(120);J("window.__p.buttons[0].pressed=false;window.__p.axes[3]=0;0");d=J("coin.w.shots")-a;notes.append(f"stick moved striker to {x:.1f}, flicked {d}")
      if x<.3 or not p or d!=1:fail.append('gamepad wrong')
    if q=='power':
      for k in range(14):J(WAIT);J("coin.mode==='play'&&coin.fire(Math.sin(%f),-Math.cos(%f),1)"%(k*.21-1.4,k*.21-1.4));
    if q=='full':J("window.__full=true;0")
    if q=='pause':
      for k in range(15):J("coin.act('pause');0");g.wait_for_timeout(30);J("coin.act('resume');0")
    if q=='turn':
      for k in range(4):g.set_viewport_size({'width':844,'height':390} if k%2==0 else {'width':390,'height':844});g.wait_for_timeout(150);play(12)
    if q=='noaudio':J("setTimeout(()=>{throw new Error('ADDON')},0);0");g.wait_for_timeout(60);er=[e for e in er if 'ADDON' not in e]
    if q in('die','crashquit','corrupt'):
      play(14)
      if J("coin.mode")!='play':J("coin.go(%d);0"%job)
      if q=='die':J(WAIT);J("coin.fire(.1,-1,.9);for(let i=0;i<9;i++)coin.tick(1/60);0")
      J("coin.keep();0");a=J("[coin.w.d.length,coin.w.shots,coin.w.rival,coin.w.mv]")
      if q=='corrupt':
        J("coin.keep();0");J("""()=>{const k='gs-pocket-money-',a=JSON.parse(localStorage[k+'spot0']||'null')||{at:0},b=JSON.parse(localStorage[k+'spot1']||'null')||{at:0},w=a.at>b.at?'spot0':'spot1';localStorage[k+w]=localStorage[k+w].slice(0,700);Storage.prototype.setItem=()=>{}}""")
      if q=='die':g.close(run_before_unload=False)
      else:g.close()
      g=page();boot(g);J=g.evaluate
      if not g.is_visible('#cont'):fail.append('progress lost')
      else:
        g.click('#cont');z=J("[coin.w.d.length,coin.w.shots,coin.w.rival,coin.w.mv]");notes.append(f"came back to flick {z[1]} of {a[1]}, {z[0]} coins on the board{', still rolling' if z[3] else ''}")
        if abs(a[1]-z[1])>1 or a[2]!=z[2] or abs(a[0]-z[0])>2:fail.append('came back to the wrong place')
    if q=='gl':
      J("GSPass.game({slug:'t',name:'t',live:()=>true,status:()=>1,onHold:()=>coin.keep()});coin.V.r.getContext().getExtension('WEBGL_lose_context').loseContext();0");g.wait_for_timeout(2600);h=J("GSPass.held");notes.append('restart offered: '+str(h));h or fail.append('no restart offered');er=[e for e in er if 'ontext' not in e];g.keyboard.press('Enter');g.wait_for_timeout(1500);g.wait_for_function('!!window.coin',timeout=60000);J("GSPass.game({slug:'t',name:'t',live:()=>false})")
      if not g.is_visible('#cont'):fail.append('progress lost')
      else:g.click('#cont')
    if q=='tricks':
      r=J("""()=>{const o=[];for(let i=0;i<coin.TRICK.length;i++){const a=coin.TRICK[i].a;coin.trick(i);coin.w.x=a[0];coin.fire(Math.sin(a[1]),-Math.cos(a[1]),a[2]);for(let k=0;k<1400&&coin.mode==='play';k++)coin.tick(1/60);o.push(coin.mode==='end'&&coin.w.ok?1:0)}return o}""");notes.append(f'{sum(r)} of {len(r)} trick shots work');sum(r)==len(r) or fail.append('tricks broken: '+str([i+1 for i,v in enumerate(r) if not v]))
      J("coin.trick(5);0");m=J("(()=>{for(let k=0;k<6;k++){coin.fire(.9,-.3,.2);for(let i=0;i<600&&(coin.w.mv||!coin.w.shots===0);i++)coin.tick(1/60);for(let i=0;i<60;i++)coin.tick(1/60);}return coin.mode})()");g.wait_for_timeout(400);notes.append('Show me offered: '+str(g.is_visible('#shw')));J("coin.go(0);0")
    if q=='two':
      J("coin.two(4);0");g.wait_for_timeout(200);J("coin.fire(.2,-1,.5);for(let i=0;i<900&&coin.w.mv;i++)coin.tick(1/60);0");g.wait_for_timeout(1500);wh=J("coin.w.who");g.mouse.move(640,300);g.mouse.down();g.mouse.move(640,420,steps=4);p=J("coin.aim");g.mouse.up();notes.append(f"player {wh+1} is up, pulling back aims {'away from them' if p and ((p['z']>0)==(wh==1)) else 'WRONG'}");(p and ((p['z']>0)==(wh==1))) or fail.append('second player aims backwards')
      J("""()=>{const S=coin.S,o={r:5};for(let k=0;k<400&&coin.mode==='play';k++){if(!coin.w.mv){const q=S.think(coin.w,.9,()=>S.rnd(o));S.place(coin.w,q.x);if(!coin.fire(q.ax,q.az,q.pw)){coin.setX(q.x);coin.fire(q.ax,q.az,q.pw);}}for(let i=0;i<900&&coin.w.mv;i++)coin.tick(1/60);}}""");notes.append('finished: '+str(J("coin.w.done")))
    if q=='shop':
      J("coin.M.cash=1e5;coin.act('menu');coin.act('shop');0")
      for k in range(8):g.locator('#shl button').nth(k).click()
      notes.append(f"{J('coin.M.own.length')} of 8 strikers");J("coin.M.own.length")==8 or fail.append('strikers missing')
      for k in J("coin.S.STRIKER.map(s=>s.k)"):J("([k])=>{coin.M.sk=k;coin.go(2)}",[k]);play(40)
    if q=='all':
      J("coin.M.st={};0");T=[]
      for j in range(24):
        for tr in range(9):
          J("([j])=>coin.go(j)",[j]);play(400)
          if J("coin.M.st[%d]||0"%j):break
        T.append(tr+1)
        if not J("coin.M.st[%d]||0"%j):break
      w=J("Object.keys(coin.M.st).length");notes.append(f"beat {w} of 24, goes {T}, {J('Object.values(coin.M.st).reduce((a,b)=>a+b,0)')} stars, {J('coin.M.cash')} coins");w==24 or fail.append('someone could not be beaten')
    for k in range(12):
      if J("coin.mode")!='play' or sk<0:break
      play(60)
    if sk>=0:
      g.wait_for_timeout(1100)
      if J("coin.mode")!='end':fail.append('match never ended: '+J("coin.mode"))
      else:
        z=J("()=>{const e=document.querySelector('#end').getBoundingClientRect(),w=coin.w;return[!document.querySelector('#end').hidden,e.left>=0&&e.right<=innerWidth+1&&e.top>=-1&&e.bottom<=innerHeight+1,w.done,w.shots,w.stars||0]}")
        if not z[0] or not z[1]:fail.append('end screen wrong')
        notes.append(f"{'won' if z[2]=='win' else 'lost'} in {z[3]} flicks, {z[4]} stars")
      if q not in('nostore','full'):
        a=J("JSON.stringify([coin.M.cash,coin.M.st,coin.M.own])");g.reload();g.wait_for_function('!!window.coin',timeout=60000)
        if J("JSON.stringify([coin.M.cash,coin.M.st,coin.M.own])")!=a:fail.append('money or stars were not kept')
        if g.is_visible('#cont'):fail.append('offers to carry on a finished match')
        g.click('#gob')
        if J('Object.keys(coin.M.st).length')>=24:g.wait_for_timeout(200);g.click('[data-r="3"]')
      else:g.click('#ag')
      if J("coin.mode")!='play':fail.append('could not play again')
    if er:fail+=['ERROR '+e for e in dict.fromkeys(er)]
    bad+=bool(fail);print(f"{n:2} {'FAIL' if fail else 'ok  '} {who} | {'; '.join(notes)} | {'; '.join(fail)} [{time.time()-t0:.0f}s]",flush=True);c.close()
  print('failed',bad);b.close()
''')
