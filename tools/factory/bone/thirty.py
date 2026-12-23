# 30 robot generals, each with an own device, skill, raid and one thing that goes wrong. Run: python3 bone/thirty.py [first] [last]
import sys,json,time,random
s=open('/home/claude/fac/passt.py').read();i=s.index("  # new engine");exec(s[:i]+'''
  P=[('Ava, first raid ever',.1,(390,844),1,'',0),('Ben, casual',.4,(1366,768),0,'',1),('Cy, good',.8,(1920,1080),0,'',2),('Dee, plays all 24 with only the gold she earns',1,(1280,720),0,'all',0),('Eli, never lands anyone',-1,(414,896),1,'',0),('Fay, only ever knights',.5,(820,1180),1,'knights',3),
  ('Gus, mashes every key',.5,(1280,800),0,'mash',1),('Hana, three fingers',.5,(360,740),1,'fingers',0),('Ian, taps cards and grass',.5,(390,844),1,'tap',7),('Jo, gamepad',.6,(1280,720),0,'pad',4),('Kai, phone dies',.8,(390,844),1,'die',6),('Lea, closes the tab as a barrel falls',.6,(1280,720),0,'crashquit',7),
  ('Mo, sideways phone',.95,(844,390),1,'',11),('Nia, private mode',.5,(1280,720),0,'nostore',3),('Oz, storage is full',.6,(390,844),1,'full',2),('Pia, damaged save',.7,(1280,720),0,'corrupt',9),('Quin, garbage save',.6,(1280,720),0,'garbage',0),('Rae, 3D picture lost',.7,(390,844),1,'gl',8),
  ('Sam, pauses constantly',.6,(1024,768),1,'pause',5),('Tia, turns the phone',.6,(390,844),1,'turn',12),('Uma, tiny old phone',.5,(320,568),1,'',13),('Vic, ultrawide',.9,(2560,1080),0,'',19),('Wes, zooms and drags with a mouse',.6,(1280,720),0,'mouse',4),('Xia, less motion',.7,(1280,720),0,'calm',14),
  ('Yan, fifty people at once',1,(1280,720),0,'crowd',23),('Zoe, two tabs',.6,(1280,720),0,'tabs',10),('Abe, builds everything',.8,(1280,720),0,'shop',18),('Bea, the Bone King',1,(390,844),1,'',23),('Cal, no sound, bad add-on',.5,(1280,720),0,'noaudio',16),('Dot, slow internet',.6,(390,844),1,'slow',21)]
  A,Z=(int(sys.argv[1]) if len(sys.argv)>1 else 1),(int(sys.argv[2]) if len(sys.argv)>2 else 30);bad=0
  for n,(who,sk,vp,to,q,job) in enumerate(P,1):
    if n<A or n>Z:continue
    t0=time.time();er=[];notes=[];fail=[];c=b.new_context(viewport={'width':vp[0],'height':vp[1]},has_touch=bool(to),is_mobile=bool(to),reduced_motion='reduce' if q=='calm' else 'no-preference')
    def page():
      g=c.new_page();g.on('pageerror',lambda e:er.append(str(e)[:200]));g.on('console',lambda m:m.type=='error' and 'workers.dev' not in m.text and 'ERR_' not in m.text and er.append(m.text[:260]));return g
    c.add_init_script("window.boneSkip=1")
    if q=='nostore':c.add_init_script("for(const k of['getItem','setItem','removeItem'])Storage.prototype[k]=()=>{throw new DOMException('no','SecurityError')}")
    if q=='full':c.add_init_script("const o=Storage.prototype.setItem;Storage.prototype.setItem=function(k,v){if(window.__full)throw new DOMException('full','QuotaExceededError');return o.call(this,k,v)}")
    if q=='noaudio':c.add_init_script("delete window.AudioContext;delete window.webkitAudioContext;")
    if q=='pad':c.add_init_script("window.__p={connected:true,axes:[0,0,0,0],buttons:Array.from({length:16},()=>({pressed:false,value:0}))};navigator.getGamepads=()=>[window.__p]")
    g=page()
    if q=='slow':g.route('**/*',lambda r:(time.sleep(.25),r.continue_()))
    if q=='garbage':g.goto(U+'help.html');g.evaluate("()=>{const k='gs-bone-to-pick-';localStorage.setItem(k+'meta0','{\\"at\\":1e15,\\"c\\":5,\\"t\\":\\"{}\\"}');localStorage.setItem(k+'spot0','[[[');localStorage.setItem(k+'known','{\\"a');localStorage.setItem(k+'stars','\\"x\\"');localStorage.setItem(k+'q','null')}")
    def boot(g):
      g.goto(U+'bone-to-pick.html');g.wait_for_function('!!window.bone',timeout=90000);g.evaluate("()=>{const r=bone.V.r,o=r.render.bind(r);let k=0;r.render=(a,b)=>{if(k++%60===0)o(a,b)};GSPass.game({slug:'t',name:'t',live:()=>false})}")
    boot(g);J=g.evaluate
    HUD="""()=>{const o=[],V=q=>{const e=document.querySelector(q);if(!e)return 0;const s=getComputedStyle(e);if(s.visibility==='hidden'||s.display==='none')return 0;const r=e.getBoundingClientRect();return r.width?r:0};const L=['.tm','.tl','#pct','#brd','#deck'];for(const q of L){const r=V(q);if(r&&(r.left<-2||r.right>innerWidth+2||r.top<-2||r.bottom>innerHeight+2))o.push(q+' off screen')}for(let i=0;i<L.length;i++)for(let j=i+1;j<L.length;j++){const x=V(L[i]),y=V(L[j]);if(x&&y&&x.left<y.right-4&&y.left<x.right-4&&x.top<y.bottom-4&&y.top<x.bottom-4)o.push(L[i]+' covers '+L[j])}return o}"""
    RUN="""([sk,secs,seed])=>{const a=bone,m=window.__m??={r:{r:seed}};let bad='',n=0;const T=a.w.t;while(a.mode==='raid'&&a.w.t-T<secs&&n++<secs*40+500){a.bot=sk<0?null:{s:sk,m,seed};a.tick(1/30);const w=a.w;if(!isFinite(w.t+w.br+w.gold+w.pct)||w.u.some(c=>!isFinite(c.x+c.z+c.hp+c.f)))bad='broken numbers';if(w.u.some(c=>Math.hypot(c.x,c.z)>13.6))bad='someone walked into the sea';if(w.u.length>170)bad='too many people';if(w.br<-.01||w.br>12.01)bad='bread wrong';}a.bot=null;return bad}"""
    def play(secs):
      while secs>0 and J("bone.mode")=='raid':
        r=J(RUN,[sk,min(20,secs),n*13]);secs-=20
        if r and r not in fail:fail.append(r)
        for x in J(HUD):
          if x not in fail:fail.append(x)
    J("([j])=>{const M=bone.M,H=bone.S.HOUSE,l=Math.floor(j*.36);for(let i=0;i<j;i++)M.st[i]=1;for(const k in H)M.vil[k]=Math.min(H[k].max,j>(H[k].need||0)?l:0);bone.go(j)}",[job]);play(4)
    if q=='knights':J("bone.S.CARDS;0")
    if q=='mash':
      random.seed(4)
      for k in range(160):g.keyboard.press(random.choice(['Space','KeyW','KeyA','KeyS','KeyD','KeyP','Escape','KeyM','Digit1','Digit2','Digit7','Enter','Tab','ArrowLeft','ArrowUp']))
      J("bone.pause(false);0");notes.append('160 keys')
      if J("bone.mode")=='menu':J("bone.go(1);0")
    if q=='fingers':
      k=c.new_cdp_session(g);random.seed(5)
      for r in range(40):
        for ty in('touchStart','touchMove'):k.send('Input.dispatchTouchEvent',{'type':ty,'touchPoints':[{'x':random.randint(5,350),'y':random.randint(200,730),'id':d} for d in range(3)]})
        k.send('Input.dispatchTouchEvent',{'type':'touchEnd','touchPoints':[]})
      g.wait_for_timeout(200);z=J("[bone.cam.k,bone.cam.x,bone.cam.z]");notes.append('120 touches, zoom '+str(round(z[0],2)))
      if not(.79<=z[0]<=2.41 and abs(z[1])<9.1 and abs(z[2])<9.1):fail.append('camera got lost')
      J("bone.cam.k=1;bone.cam.x=bone.cam.z=0;bone.pause(false);0")
      if J("bone.mode")!='raid':J("bone.go(0);0")
    if q=='tap':
      J("bone.w.br=12;0");a=J("bone.w.dep");g.touchscreen.tap(195,610);g.wait_for_timeout(120);d1=J("bone.w.dep")
      g.tap('#deck button:nth-child(2)');g.wait_for_timeout(100);sel=J("document.querySelector('#deck [aria-pressed=true]').dataset.c");J("bone.w.br=12;0");g.touchscreen.tap(150,620);g.wait_for_timeout(120);d2=J("bone.w.dep")
      bx=g.locator('#deck button:nth-child(1)').bounding_box();k=c.new_cdp_session(g);x,y=bx['x']+20,bx['y']+30;J("bone.w.br=12;0")
      k.send('Input.dispatchTouchEvent',{'type':'touchStart','touchPoints':[{'x':x,'y':y}]})
      for s_ in range(1,9):k.send('Input.dispatchTouchEvent',{'type':'touchMove','touchPoints':[{'x':x+(230-x)*s_/8,'y':y+(600-y)*s_/8}]})
      k.send('Input.dispatchTouchEvent',{'type':'touchEnd','touchPoints':[]});g.wait_for_timeout(120);d3=J("bone.w.dep");notes.append(f'tap landed {d1-a}, second card {sel} landed {d2-d1}, dragged card landed {d3-d2}')
      if (d1-a,d2-d1,d3-d2)!=(1,1,1) or sel!='rogue':fail.append('tapping is wrong')
    if q=='mouse':
      g.mouse.move(640,545);J("bone.w.br=12;0");a=J("bone.w.dep");g.mouse.down();g.wait_for_timeout(800);g.mouse.up();h=J("bone.w.dep")-a;g.mouse.wheel(0,-300);g.wait_for_timeout(80);kz=J("bone.cam.k");g.mouse.down(button='right');g.mouse.move(500,400,steps=4);g.mouse.up(button='right');cx=J("bone.cam.x");g.keyboard.press('Digit3');g.keyboard.press('Space');sel=J("document.querySelector('#deck [aria-pressed=true]').dataset.c");notes.append(f'held the button: {h} landings, zoom {kz:.2f}, moved {cx:.1f}, key 3 is {sel}')
      if h<2 or kz<=1 or cx<=0 or sel!='barb':fail.append('mouse or keys wrong')
    if q=='pad':
      J("bone.w.br=12;window.__p.axes[1]=.6;0");g.wait_for_timeout(300);J("window.__p.axes[1]=0;0");a=J("bone.w.dep");J("window.__p.buttons[0].pressed=true;0");g.wait_for_timeout(120);J("window.__p.buttons[0].pressed=false;window.__p.buttons[5].pressed=true;0");g.wait_for_timeout(120);J("window.__p.buttons[5].pressed=false;0");d=J("bone.w.dep")-a;sel=J("document.querySelector('#deck [aria-pressed=true]').dataset.c");notes.append(f'pad landed {d}, next card {sel}')
      if d!=1 or sel!='rogue':fail.append('gamepad wrong')
    if q=='full':J("window.__full=true;0")
    if q=='pause':
      for k in range(15):J("bone.act('pause');0");g.wait_for_timeout(30);J("bone.act('resume');0")
    if q=='turn':
      for k in range(4):g.set_viewport_size({'width':844,'height':390} if k%2==0 else {'width':390,'height':844});g.wait_for_timeout(150);play(5)
    if q=='noaudio':J("setTimeout(()=>{throw new Error('ADDON')},0);0");g.wait_for_timeout(60);er=[e for e in er if 'ADDON' not in e]
    if q=='crowd':
      J("()=>{const w=bone.w;for(let i=0;i<60;i++){w.br=12;const a=Math.PI*(.1+.8*(i%30)/30);bone.S.play(w,['knight','rogue','barb','mage'][i%4],Math.cos(a)*11.3,Math.sin(a)*11.3)}}");g.wait_for_timeout(300);notes.append(f"{J('bone.w.u.length')} people on the island");ms=J("()=>{const t=performance.now();for(let i=0;i<150;i++)bone.S.step(bone.w);return(performance.now()-t)/150}");notes.append(f'{ms:.2f} ms a step')
      if ms>7:fail.append('slow with a crowd')
    if q in('die','crashquit','corrupt','tabs'):
      play(9)
      if q=='crashquit':J("bone.w.br=12;bone.pick('barrel');bone.place(0,0);0")
      J("bone.keep();0");a=J("[bone.w.t,bone.w.raid,bone.w.u.length,bone.w.pct]")
      if q=='corrupt':
        play(2);J("bone.keep();0");J("""()=>{const k='gs-bone-to-pick-',a=JSON.parse(localStorage[k+'spot0']||'null')||{at:0},b=JSON.parse(localStorage[k+'spot1']||'null')||{at:0},w=a.at>b.at?'spot0':'spot1';localStorage[k+w]=localStorage[k+w].slice(0,700);Storage.prototype.setItem=()=>{}}""")
      if q=='die':g.close(run_before_unload=False)
      else:g.close()
      g=page();boot(g);J=g.evaluate
      if not g.is_visible('#cont'):fail.append('progress lost')
      else:
        g.click('#cont');z=J("[bone.w.t,bone.w.raid,bone.w.u.length,bone.w.pct]");notes.append(f'came back {abs(a[0]-z[0]):.1f} s from where they stopped, {z[2]} people')
        if abs(a[0]-z[0])>6 or a[1]!=z[1]:fail.append('came back to the wrong place')
      play(10)
    if q=='tabs':h=page();boot(h);h.evaluate("bone.go(0)");h.wait_for_timeout(500);h.close();play(10)
    if q=='gl':
      play(5);J("GSPass.game({slug:'t',name:'t',live:()=>true,status:()=>1,onHold:()=>bone.keep()});bone.V.r.getContext().getExtension('WEBGL_lose_context').loseContext();0");g.wait_for_timeout(2600);h=J("GSPass.held");notes.append('restart offered: '+str(h));h or fail.append('no restart offered');er=[e for e in er if 'ontext' not in e];g.keyboard.press('Enter');g.wait_for_timeout(1500);g.wait_for_function('!!window.bone',timeout=60000);J("GSPass.game({slug:'t',name:'t',live:()=>false})")
      if not g.is_visible('#cont'):fail.append('progress lost')
      else:g.click('#cont')
    if q=='all':
      J("bone.act('quit');bone.M.st={};bone.M.vil={};bone.M.gold=0;0");tries=[];won=0
      BUY="""()=>{const M=bone.M,S=bone.S,H=S.HOUSE;for(let z=0;z<60;z++){const L=Object.keys(H).filter(k=>(M.vil[k]||0)<H[k].max&&Object.keys(M.st).length>=(H[k].need||0)).sort((a,b)=>S.hcost(a,M.vil[a]||0)-S.hcost(b,M.vil[b]||0));if(!L[0]||S.hcost(L[0],M.vil[L[0]]||0)>M.gold)break;M.gold-=S.hcost(L[0],M.vil[L[0]]||0);M.vil[L[0]]=(M.vil[L[0]]||0)+1;}}"""
      for j in range(24):
        for tr in range(8):
          J("([j])=>{bone.go(j)}",[j]);play(200);J(BUY)
          if J("bone.M.st[%d]||0"%j):won+=1;break
        tries.append(tr+1)
        if not J("bone.M.st[%d]||0"%j):break
      notes.append(f'won {won} of 24, tries {tries}, {J("Object.values(bone.M.st).reduce((a,b)=>a+b,0)")} stars, village {J("Object.values(bone.M.vil).reduce((a,b)=>a+b,0)")} of 53')
      if won<24:fail.append('a raid could not be won')
    for k in range(20):
      if J("bone.mode")!='raid':break
      play(20)
    g.wait_for_timeout(1900)
    if J("bone.mode")!='end':fail.append('raid never ended: '+J("bone.mode"))
    else:
      z=J("()=>{const e=document.querySelector('#end').getBoundingClientRect(),w=bone.w;return[!document.querySelector('#end').hidden,e.left>=0&&e.right<=innerWidth+1&&e.bottom<=innerHeight+1,w.done,w.stars,w.t,w.lost,w.kill,w.pct]}")
      if not z[0] or not z[1]:fail.append('end screen wrong')
      notes.append(f"raid {job+1}: {z[2]}, {z[3]} stars, {z[7]*100:.0f}% in {z[4]:.0f} s, lost {z[5]}, beat {z[6]}")
      if q=='shop':
        J("bone.M.gold=1e6;bone.act('menu');0")
        for k in range(8):
          g.locator('#tags button').nth(k).dispatch_event('click')
          for r in range(9):
            if g.is_disabled('#bb'):break
            g.click('#bb')
          g.click('#bld .x')
        a=J("JSON.stringify([bone.M.gold,bone.M.vil,bone.M.st])");g.reload();g.wait_for_function('!!window.bone',timeout=60000);tot=J('Object.values(bone.M.vil).reduce((a,b)=>a+b,0)');mx=J('Object.values(bone.S.HOUSE).reduce((a,b)=>a+b.max,0)');notes.append(f'{tot} of {mx} levels built')
        if J("JSON.stringify([bone.M.gold,bone.M.vil,bone.M.st])")!=a or tot!=mx:fail.append('building was not kept')
        g.click('#mp');g.wait_for_timeout(200);g.click('[data-r="3"]')
      elif q not in('nostore','full'):
        a=J("JSON.stringify([bone.M.gold,bone.M.st])");g.reload();g.wait_for_function('!!window.bone',timeout=60000)
        if J("JSON.stringify([bone.M.gold,bone.M.st])")!=a:fail.append('gold or stars were not kept')
        if g.is_visible('#cont'):fail.append('offers to carry on a finished raid')
        g.click('#gob')
        if J('Object.keys(bone.M.st).length')>=24:g.wait_for_timeout(200);g.click('[data-r="3"]')
      else:g.click('#ag')
      if J("bone.mode")!='raid':fail.append('could not raid again')
    if er:fail+=['ERROR '+e for e in dict.fromkeys(er)]
    bad+=bool(fail);print(f"{n:2} {'FAIL' if fail else 'ok  '} {who} | {'; '.join(notes)} | {'; '.join(fail)} [{time.time()-t0:.0f}s]",flush=True);c.close()
  print('failed',bad);b.close()
''')
