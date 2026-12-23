# 30 robot players. Each gets a fresh browser: own device, skill, habits and one thing that goes wrong. Run: python3 swing/thirty.py [first] [last]
import sys,json,time,re
s=open('/home/claude/fac/passt.py').read();i=s.index("  # new engine");exec(s[:i]+'''
  P=[('Ava, first game ever',.05,(390,844),1,''),('Ben, casual',.3,(1366,768),0,''),('Cy, good',.7,(1920,1080),0,''),('Dee, expert',.97,(1280,720),0,'won'),('Eli, never moves',-1,(414,896),1,'still'),
  ('Fay, runs in circles',-2,(820,1180),1,'circle'),('Gus, mashes every key',.4,(1280,800),0,'mash'),('Hana, taps with 3 fingers',.4,(360,740),1,'fingers'),('Ian, mouse only',.5,(1440,900),0,'mouse'),('Jo, gamepad',.6,(1280,720),0,'pad'),
  ('Kai, phone dies mid-run',.6,(390,844),1,'die'),('Lea, quits on a card',.6,(1280,720),0,'cardquit'),('Mo, closes in the boss fight',.95,(844,390),1,'bossquit'),('Nia, private mode, no saving',.5,(1280,720),0,'nostore'),('Oz, storage is full',.5,(390,844),1,'full'),
  ('Pia, damaged save',.6,(1280,720),0,'corrupt'),('Quin, save from the future',.6,(1280,720),0,'garbage'),('Rae, 3D picture lost',.6,(390,844),1,'gl'),('Sam, pauses constantly',.5,(1024,768),1,'pause'),('Tia, turns the phone',.5,(390,844),1,'turn'),
  ('Uma, tiny old phone',.4,(320,568),1,''),('Vic, ultrawide',.8,(2560,1080),0,''),('Wes, left-handed, no shake',.5,(844,390),1,'left'),('Xia, less motion',.6,(1280,720),0,'calm'),('Yan, plays 12 minutes',.97,(1280,720),0,'endless'),
  ('Zoe, two tabs at once',.5,(1280,720),0,'tabs'),('Abe, spends all his coins',.8,(1280,720),0,'shop'),('Bea, daily run',.7,(390,844),1,'daily'),('Cal, no sound device, bad code from an add-on',.5,(1280,720),0,'noaudio'),('Dot, slow internet',.5,(390,844),1,'slow')]
  A,Z=(int(sys.argv[1]) if len(sys.argv)>1 else 1),(int(sys.argv[2]) if len(sys.argv)>2 else 30);bad=0;out=[]
  for n,(who,sk,vp,to,q) in enumerate(P,1):
    if n<A or n>Z:continue
    t0=time.time();er=[];notes=[];fail=[]
    c=b.new_context(viewport={'width':vp[0],'height':vp[1]},has_touch=bool(to),is_mobile=bool(to),reduced_motion='reduce' if q=='calm' else 'no-preference')
    def page():
      g=c.new_page();g.on('pageerror',lambda e:er.append(str(e)[:200]));g.on('console',lambda m:m.type=='error' and 'workers.dev' not in m.text and 'ERR_' not in m.text and er.append(m.text[:200]));return g
    c.add_init_script("window.swingSkip=1")
    if q=='nostore':c.add_init_script("for(const k of['getItem','setItem','removeItem'])Storage.prototype[k]=()=>{throw new DOMException('no','SecurityError')}")
    if q=='full':c.add_init_script("const o=Storage.prototype.setItem;Storage.prototype.setItem=function(k,v){if(window.__full)throw new DOMException('full','QuotaExceededError');return o.call(this,k,v)}")
    if q=='noaudio':c.add_init_script("delete window.AudioContext;delete window.webkitAudioContext;")
    if q=='pad':c.add_init_script("window.__p={connected:true,axes:[0,0,0,0],buttons:Array.from({length:16},()=>({pressed:false}))};navigator.getGamepads=()=>[window.__p]")
    g=page()
    if q=='slow':g.route('**/*',lambda r:(time.sleep(.25),r.continue_()))
    if q=='garbage':
      g.goto(U+'help.html');g.evaluate("""()=>{const k='gs-swing-thing-';localStorage.setItem(k+'meta0','{"at":1e15,"c":5,"t":"{}"}');localStorage.setItem(k+'spot0','[[[');localStorage.setItem(k+'ch','{"a":');localStorage.setItem(k+'stars','"x"');localStorage.setItem(k+'q','null')}""")
    def boot(g):
      g.goto(U+'swing-thing.html');g.wait_for_function('window.swing',timeout=90000);g.evaluate("""()=>{const r=swing.D.r,o=r.render.bind(r);window.__draws=0;window.__skip=0;r.render=(a,b)=>{if(window.__skip++%60===0){o(a,b);window.__draws++}};}""")
    boot(g);J=g.evaluate
    HUD="""()=>{const o=[],V=q=>{const e=document.querySelector(q);if(!e||e.hidden||getComputedStyle(e).visibility==='hidden'||getComputedStyle(e).display==='none')return 0;const r=e.getBoundingClientRect();return r.width?r:0};for(const q of['.ht','.tl','#stick','#jump','#pow','#cl','#xp','#gr']){const r=V(q);if(r&&(r.left<-2||r.right>innerWidth+2||r.top<-2||r.bottom>innerHeight+2))o.push(q+' off screen')}const p=[['.ht','.tl'],['#stick','#jump'],['.ht','#stick'],['#gr','#stick'],['#gr','#jump'],['#gr','#pow'],['#bs','.ht'],['#bs','.tl'],['.ht','#gr']];for(const[a,b]of p){const x=V(a),y=V(b);if(x&&y&&x.left<y.right-3&&y.left<x.right-3&&x.top<y.bottom-3&&y.top<x.bottom-3)o.push(a+' covers '+b)}return o}"""
    RUN="""([sk,secs,seed])=>{const a=swing;if(!a.w)return;const m=window.__m??={r:{s:seed}};let bad='';const T=a.w.t;let n=0;
      while(a.mode==='play'&&a.w.t-T<secs&&n++<secs*70+400){const w=a.w;if(w.cards){a.tick(1/60);a.pick(sk>=0?a.S.pickCard(w,sk,m.r):n%3);continue;}
        if(sk>=0)a.bot={s:sk,m,seed};else if(sk===-1)a.bot={s:0,m:{r:m.r,t:1e9,x:0,z:0}};else a.bot={s:0,m:{r:m.r,t:1e9,x:Math.cos(w.t*2),z:Math.sin(w.t*2),w:1}};
        a.tick(1/60);if(!isFinite(w.x+w.z+w.hp+w.ang+w.xp+w.coins)||w.e.some(e=>!isFinite(e.x+e.z+e.hp)))bad='broken numbers';if(w.e.length>190)bad='too much food';if(Math.hypot(w.x,w.z)>23)bad='left the table';}
      a.bot=null;return bad}"""
    def play(secs):
      left=secs
      while left>0 and J("swing.mode")=='play':
        r=J(RUN,[sk,min(20,left),n*13]);left-=20
        if r:fail.append(r)
        for x in J(HUD):
          if x not in fail:fail.append(x)
    J("GSPass.game({slug:'t',name:'t',live:()=>false})")
    click=lambda sel:g.click(sel,timeout=8000)
    if q=='daily':click('#dl2')
    elif q=='endless':J("swing.M.shop={hp:5,pow:5,run:3,life:1,start:2};0");click('#gob')
    else:click('#gob')
    J("swing.bot=null;0");play(25)
    if q=='mash':
      import random;random.seed(4)
      for k in range(160):g.keyboard.press(random.choice(['Space','KeyW','KeyA','KeyS','KeyD','KeyP','Escape','KeyM','KeyR','Digit1','Digit2','Digit3','Enter','Tab','ArrowLeft','ArrowUp','KeyF']))
      notes.append('160 keys');J("swing.pause(false);0")
      if J("swing.mode")=='menu':click('#gob')
    if q=='fingers':
      k=c.new_cdp_session(g);import random;random.seed(5)
      for r in range(40):
        k.send('Input.dispatchTouchEvent',{'type':'touchStart','touchPoints':[{'x':random.randint(5,350),'y':random.randint(230,730),'id':d} for d in range(3)]});k.send('Input.dispatchTouchEvent',{'type':'touchMove','touchPoints':[{'x':random.randint(5,350),'y':random.randint(230,730),'id':d} for d in range(3)]});k.send('Input.dispatchTouchEvent',{'type':'touchEnd','touchPoints':[]})
      notes.append('120 touches');g.wait_for_timeout(200)
      if J("swing.mode")=='pause':J("swing.pause(false);0")
    if q=='mouse':
      x0=J("swing.w.x");g.mouse.move(1300,450);g.mouse.down();g.wait_for_timeout(700);g.mouse.up();x1=J("swing.w.x");J("swing.w.cards&&swing.pick(0);0");notes.append(f'mouse moved him {x1-x0:.1f}')
      if x1-x0<.5 and J("swing.w.x")<20:fail.append('mouse did not move')
    if q=='pad':
      x0=J("swing.w.x");J("window.__p.axes[0]=-1;0");g.wait_for_timeout(700);J("window.__p.axes[0]=0;window.__p.buttons[0].pressed=true;0");g.wait_for_timeout(120);J("window.__p.buttons[0].pressed=false;0");notes.append(f"stick moved him {J('swing.w.x')-x0:.1f}, whips {J('swing.w.whips')}")
    if q=='full':J("window.__full=true;0")
    if q=='pause':
      for k in range(15):J("swing.act('pause');0");g.wait_for_timeout(30);J("swing.act('resume');0")
    if q=='turn':
      for k in range(4):g.set_viewport_size({'width':844,'height':390} if k%2==0 else {'width':390,'height':844});g.wait_for_timeout(150);play(8)
    if q=='left':J("document.querySelector('#cleft').click();document.querySelector('#cshake').click();0")
    if q=='calm':notes.append('no shake')
    if q=='noaudio':J("setTimeout(()=>{throw new Error('ADDON')},0);0");g.wait_for_timeout(60);er=[e for e in er if 'ADDON' not in e]
    play(60)
    def spot():return J("JSON.stringify([swing.w.t,swing.w.lv,swing.w.kills,swing.w.hp,swing.w.g,swing.w.f,swing.w.e.length,swing.w.coins])")
    if q in('die','corrupt','cardquit','bossquit','tabs'):
      if J("swing.mode")!='play':click('#ag') if J("!document.querySelector('#ag').hidden") else 0;play(30)
      if q=='bossquit':J("swing.w.t=299.5;swing.w.hp=400;0");play(3);notes.append('boss: '+str(J("!!swing.w.boss")))
      if q=='cardquit':J("swing.w.pick=1;swing.S.deal(swing.w);0");g.wait_for_timeout(300)
      J("swing.w.cards||(swing.w.hp=Math.max(swing.w.hp,50));swing.keep();0");0 if q=='cardquit' else play(3);J("swing.keep();0");a=spot()
      if q=='die':g.close(run_before_unload=False)
      if q=='corrupt':J("""()=>{const k='gs-swing-thing-',a=JSON.parse(localStorage[k+'spot0']||'null')||{at:0},b=JSON.parse(localStorage[k+'spot1']||'null')||{at:0};const w=a.at>b.at?'spot0':'spot1';localStorage[k+w]=localStorage[k+w].slice(0,900);window.swing.keep=0}""");J("Storage.prototype.setItem=()=>{};0")
      if q!='die':g.close()
      if q=='corrupt':pass
      g=page();boot(g);J=g.evaluate;J("GSPass.game({slug:'t',name:'t',live:()=>false})")
      if not g.is_visible('#cont'):fail.append('progress lost')
      else:
        g.click('#cont');b2=spot();A1,B1=json.loads(a),json.loads(b2);d=abs(A1[0]-B1[0]);notes.append(f'came back {d:.1f} s from where they stopped')
        if d>6 or A1[4]!=B1[4] and q!='corrupt':fail.append('came back to the wrong place')
        if q=='cardquit' and not g.is_visible('#cl button'):fail.append('the choice was gone')
        if q=='cardquit':g.click('#cl button')
      play(20)
    if q=='tabs':
      h=page();boot(h);h.evaluate("GSPass.game({slug:'t',name:'t',live:()=>false})");h.click('#gob');h.wait_for_timeout(500);h.close();play(20);notes.append('second tab opened and closed')
    if q=='gl':
      J("GSPass.game({slug:'t',name:'t',live:()=>true,status:()=>1,onHold:()=>swing.keep()});swing.D.r.getContext().getExtension('WEBGL_lose_context').loseContext();0");g.wait_for_timeout(2600);held=J("GSPass.held");notes.append('restart offered: '+str(held));
      if not held:fail.append('no restart offered')
      er=[e for e in er if 'Context Lost' not in e and 'context' not in e.lower()]
      g.keyboard.press('Enter');g.wait_for_timeout(1500);g.wait_for_function('window.swing',timeout=60000)
      if not g.is_visible('#cont'):fail.append('progress lost')
      else:g.click('#cont')
    if q in('won','endless','bossquit'):
      J("swing.w.hp=Math.max(swing.w.hp,80);0")
      for k in range(30):
        if J("swing.mode")!='play':break
        play(20)
      g.wait_for_timeout(900);notes.append(J("document.querySelector('#endh').textContent")or'still going')
      if q=='endless':
        for tr in range(3):
          if not J("document.querySelector('#bonus').hidden") and J("swing.mode")=='end':break
          J("document.querySelector('#ag').click();swing.w.hp=900;swing.w.st.mx=900;0")
          for k in range(24):
            if J("swing.mode")!='play':break
            J("swing.w.hp=900;0");play(20)
          g.wait_for_timeout(900)
        click('#bonus');J("swing.w.hp=9e5;swing.w.st.mx=9e5;0")
        for k in range(21):play(20);J("swing.w.hp=9e5;0")
        J("swing.w.hp=1;0");notes.append(f"{J('swing.w.t/60'):.1f} minutes, {J('swing.w.kills')} smashed, bosses {J('swing.w.endless')}")
    # everyone plays until they lose or win, then looks at the end screen and starts again
    for k in range(40):
      if J("swing.mode")!='play':break
      if k>12:J("swing.w.life=0;swing.w.hp=1;swing.w.inv=0;0")
      play(20)
    g.wait_for_timeout(900)
    if J("swing.mode")!='end':fail.append('run never ended: '+J("swing.mode"))
    else:
      z=J("""()=>{const e=document.querySelector('#end').getBoundingClientRect();return[!document.querySelector('#end').hidden,e.left>=0&&e.right<=innerWidth+1&&e.bottom<=innerHeight+1,swing.w.t,swing.w.kills,Math.floor(swing.M.coins),swing.w.done,swing.w.lv]}""")
      if not z[0] or not z[1]:fail.append('end screen wrong')
      notes.append(f"{int(z[2]//60)}:{int(z[2]%60):02d}, level {z[6]}, {z[3]} smashed, {z[4]} coins, {'won' if z[5]=='win' else 'lost'}")
      if q=='shop':
        J("swing.M.coins=99999;0");J("swing.act('menu');0");click('#shb')
        for k in range(40):
          e=g.query_selector('#shl button:not(:disabled)')
          if not e:break
          e.click()
        notes.append(f"bought {J('Object.values(swing.M.shop).reduce((a,b)=>a+b)')} upgrades");click('[data-a=shx]');[g.click(f'#hs button:nth-child({k})') for k in(2,3,4)];coins=J("swing.M.coins");g.reload();g.wait_for_function('window.swing',timeout=60000);J("GSPass.game({slug:'t',name:'t',live:()=>false})")
        if J("swing.M.coins")!=coins or J("swing.M.heroes.length")!=4:fail.append('shopping was not kept')
        click('#gob');play(20)
      elif q not in('nostore','full'):
        m=J("JSON.stringify([swing.M.coins,swing.M.runs,localStorage['gs-swing-thing-best']])");g.reload();g.wait_for_function('window.swing',timeout=60000)
        if J("JSON.stringify([swing.M.coins,swing.M.runs,localStorage['gs-swing-thing-best']])")!=m:fail.append('scores were not kept')
        J("GSPass.game({slug:'t',name:'t',live:()=>false})");click('#gob');play(5)
      else:g.click('#ag') if g.is_visible('#ag') else g.click('#nxt')
      if J("swing.mode")!='play':fail.append('could not play again')
    if er:fail+=['ERROR '+e for e in dict.fromkeys(er)]
    bad+=bool(fail);print(f"{n:2} {'FAIL' if fail else 'ok  '} {who} | {'; '.join(notes)} | {'; '.join(fail)} [{time.time()-t0:.0f}s]",flush=True);c.close()
  print('failed',bad);b.close()
''')
