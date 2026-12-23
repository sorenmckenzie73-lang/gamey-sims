# 30 robot players over the three worlds. python3 world/thirty.py [first] [last]
import sys,time,random,json
s=open('/home/claude/fac/passt.py').read();i=s.index("  # new engine");exec(s[:i]+'''
  G=['dino-valley','deep-reef','tiny-town'];P=[('Ava, first game ever',(390,844),1,'new'),('Ben, casual',(1366,768),0,''),('Cy, big screen',(1920,1080),0,''),('Dee, never adds anything',(1280,720),0,'none'),('Eli, small phone',(320,568),1,''),('Fay, tablet',(820,1180),1,''),('Gus, mashes every key',(1280,800),0,'mash'),('Hana, three fingers',(360,740),1,'fingers'),('Ian, keyboard only',(1280,720),0,'keys'),('Jo, gamepad',(1280,720),0,'pad'),('Kai, phone dies',(390,844),1,'die'),('Lea, closes the tab',(1280,720),0,'quit'),('Mo, sideways phone',(844,390),1,''),('Nia, private mode',(1280,720),0,'nostore'),('Oz, storage is full',(390,844),1,'full'),('Pia, damaged save',(1280,720),0,'corrupt'),('Quin, garbage save',(1280,720),0,'garbage'),('Rae, fills the whole world',(390,844),1,'fill'),('Sam, opens every menu',(1024,768),1,'menus'),('Tia, turns the phone',(390,844),1,'turn'),('Uma, free build, all of it',(1280,720),0,'every'),('Vic, ultrawide',(2560,1080),0,''),('Wes, makes his own creature',(1280,720),0,'own'),('Xia, less motion',(1280,720),0,'calm'),('Yan, sends a link',(1280,720),0,'link'),('Zoe, bad link',(390,844),1,'badlink'),('Abe, only powers',(1280,720),0,'power'),('Bea, always fast',(390,844),1,'fast'),('Cal, no sound',(1280,720),0,'noaudio'),('Dot, slow internet',(390,844),1,'slow')]
  A,Z=(int(sys.argv[1]) if len(sys.argv)>1 else 1),(int(sys.argv[2]) if len(sys.argv)>2 else 30);bad=0
  HUD="""()=>{const o=[],V=q=>{const e=document.querySelector(q);if(!e||!e.offsetParent&&getComputedStyle(e).position!=='fixed')return 0;const r=e.getBoundingClientRect();return r.width?r:0};const L=['#menu','#year','#meters','#ctl','#gspill','#bar','#cards'];for(const q of L){const r=V(q);if(r&&(r.left<-6||r.right>innerWidth+6&&q!=='#cards'||r.top<-2||r.bottom>innerHeight+3))o.push(q+' off screen')}for(let i=0;i<L.length;i++)for(let j=i+1;j<L.length;j++){const x=V(L[i]),y=V(L[j]);if(x&&y&&x.left<y.right-5&&y.left<x.right-5&&x.top<y.bottom-9&&y.top<x.bottom-9)o.push(L[i]+' covers '+L[j])}return o}"""
  for n,(who,vp,to,q) in enumerate(P,1):
    if n<A or n>Z:continue
    sl=G[n%3];t0=time.time();er=[];notes=[];fail=[];c=b.new_context(viewport={'width':vp[0],'height':vp[1]},has_touch=bool(to),is_mobile=bool(to),reduced_motion='reduce' if q=='calm' else 'no-preference')
    def page():
      g=c.new_page();g.on('pageerror',lambda e:er.append(str(e)[:200]));g.on('console',lambda m:m.type=='error' and 'workers.dev' not in m.text and 'ERR_' not in m.text and er.append(m.text[:200]));return g
    if q=='nostore':c.add_init_script("for(const k of['getItem','setItem','removeItem'])Storage.prototype[k]=()=>{throw new DOMException('no','SecurityError')}")
    if q=='full':c.add_init_script("const o=Storage.prototype.setItem;Storage.prototype.setItem=function(k,v){if(window.__full)throw new DOMException('full','QuotaExceededError');return o.call(this,k,v)}")
    if q=='noaudio':c.add_init_script("delete window.AudioContext;delete window.webkitAudioContext;")
    if q=='pad':c.add_init_script("window.__p={connected:true,axes:[0,0,0,0],buttons:Array.from({length:16},()=>({pressed:false,value:0}))};navigator.getGamepads=()=>[window.__p]")
    g=page()
    if q=='slow':g.route('**/*',lambda r:(time.sleep(.3),r.continue_()))
    if q=='garbage':
      g.goto(U+'help.html');g.evaluate("""([s])=>{const k='gs-'+s+'-';localStorage.setItem(k+'run0','{"at":1e15,"c":5,"t":"{}"}');localStorage.setItem(k+'found0','[[[');localStorage.setItem(k+'mine0','7');const sum=s=>{let h=7;for(let i=0;i<s.length;i++)h=h*31+s.charCodeAt(i)|0;return h};const t='{"v":1,"seed":3,"tick":40,"script":[[2,"nothing",5],[3,"!",99]],"queue":7}';localStorage.setItem(k+'run1',JSON.stringify({at:1,c:sum(t),t}))}""",[sl])
    def boot(g,extra=''):
      g.goto(U+sl+'.html'+extra);g.wait_for_function('!!window.__game',timeout=90000);g.evaluate("GSPass.game({slug:'t',name:'t',live:()=>false})")
    boot(g);J=g.evaluate;L0="document.querySelector('%s')"
    if q!='new':J("0")
    if q=='garbage':notes.append('carry on offered: '+str(g.is_visible('#cont')));g.is_visible('#cont') and (g.click('#cont'),g.wait_for_timeout(300))
    if J("__game.demo"):g.click('#free' if q=='every' else '#play')
    g.wait_for_timeout(250)
    for x in J(HUD):fail.append(x)
    if J("__game.demo"):fail.append('did not start')
    def add(i=None):
      # like a person: tap a card, tap the ground
      L=g.locator('#cards .card:not(.lock):not(.new)');k=L.count()
      if not k:print('NO CARDS',who,J("[__game.demo,document.querySelector('#tabs').textContent,document.querySelector('#cards').children.length,document.querySelector('#tabs .on')?.textContent]"),flush=True);return
      L.nth((random.randrange(k) if i is None else i)%k).click();bx=g.locator('#cv').bounding_box();f=g.mouse.click if not to else g.touchscreen.tap;f(bx['x']+bx['width']*random.uniform(.15,.85),bx['y']+bx['height']*.55)
      g.wait_for_timeout(40)
    random.seed(n)
    if q in('','new','turn','calm','slow','noaudio','fast','die','quit','corrupt','nostore','full','menus'):
      z=J("__game.S.script.length")
      if q=='new':g.wait_for_timeout(200);notes.append('coach: '+g.inner_text('#coach'));g.is_visible('#coach') or fail.append('no first help')
      for k in range(3):add(k)
      if J("__game.S.script.length")-z<2:fail.append('tapping the ground adds nothing')
      if q=='new':g.wait_for_timeout(300);notes.append('then: '+g.inner_text('#coach'))
    if q=='mash':
      for k in range(200):g.keyboard.press(random.choice(['Space','KeyA','KeyD','KeyQ','KeyE','KeyF','Escape','KeyM','Enter','Tab','1','2','3','7','ArrowLeft','ArrowRight']))
      notes.append('200 keys')
      if not J('!!window.__game'):boot(g)
      J("document.querySelector('#sheet').classList.remove('on')")
      if J("__game.demo"):g.evaluate("__game.start(false)")
    if q=='fingers':
      k=c.new_cdp_session(g)
      for r in range(40):
        for ty in('touchStart','touchMove'):k.send('Input.dispatchTouchEvent',{'type':ty,'touchPoints':[{'x':random.randint(5,350),'y':random.randint(150,480),'id':d} for d in range(3)]})
        k.send('Input.dispatchTouchEvent',{'type':'touchEnd','touchPoints':[]})
      notes.append('120 touches');add(0)
    if q=='keys':
      a=J("__game.cam");g.keyboard.press('2');g.keyboard.press('Enter');g.keyboard.down('d');g.wait_for_timeout(500);g.keyboard.up('d');m=J("__game.cam")-a;g.keyboard.press('Enter');g.keyboard.press('e');g.keyboard.press('1');g.keyboard.press('Enter');z=J("__game.S.script.length");g.keyboard.press('Space');sp=J("__game.speed");g.keyboard.press('Space');g.keyboard.press('f');notes.append(f"added {z}, looked {m:.0f} to the right, space pauses {sp==0}, F is speed {J('__game.speed')}")
      if z!=3 or m<20 or sp!=0 or J('__game.speed')!=3:fail.append('keyboard wrong')
    if q=='pad':
      def B(i):J("([i])=>{__p.buttons[i].pressed=true}",[i]);g.wait_for_timeout(120);J("([i])=>{__p.buttons[i].pressed=false}",[i]);g.wait_for_timeout(120)
      B(15);B(0);J("__p.axes[0]=.9;0");g.wait_for_timeout(400);J("__p.axes[0]=0;0");m=J("__game.cam");B(15);B(0);B(5);B(15);B(0);z=J("__game.S.script.length");B(9);sp=J("__game.speed");B(9);notes.append(f"added {z}, looked {m:.0f}, start pauses {sp==0}")
      if z!=3 or m<20 or sp!=0:fail.append('gamepad wrong')
    if q=='fill':
      J("()=>{const G=__game,L=G.P.assets.filter(a=>a.kind!=='power'&&!a.hidden);G.start(true);for(let i=0;i<900;i++)G.S.place(L[i%L.length].id,Math.random()*1100-550)}");notes.append(f"{J('__game.S.ents.length')} things alive at once");t1=J("performance.now()");J("()=>new Promise(r=>{let n=0;const f=()=>++n>20?r():requestAnimationFrame(f);f()})");notes.append(f"{(J('performance.now()')-t1)/20:.0f} ms a frame here")
    if q=='every':
      J("()=>{const G=__game;for(const a of G.P.assets){if(a.hidden)continue;for(let i=0;i<2;i++)G.S.place(a.id,Math.random()*1000-500);G.tick(12)}}");g.wait_for_timeout(500);notes.append('every single thing used');J("__game.over") and J("__game.start(true)")
    if q=='power':J("()=>{const G=__game;for(const a of G.P.assets)if(a.kind==='power'){G.S.energy=100;G.S.place(a.id,0);G.tick(20)}}");g.wait_for_timeout(600)
    if q=='own':
      g.click('#tabs button:last-child');g.click('.card.new');g.fill('#mkname','Wes <b>beast');g.click('#sheet .btn:has-text("Add to my")');g.wait_for_timeout(150);bx=g.locator('#cv').bounding_box();g.mouse.click(bx['x']+500,bx['y']+200);z=J("__game.S.script.map(q=>q[1])");notes.append('made one: '+str(z));(z and z[0].startswith('my')) or fail.append('own creature not added')
    if q=='menus':
      g.click('#menu')
      for t in('Endings','Challenges','How to play','Challenge a friend'):
        g.locator('#sheet .btn',has_text=t).first.click();g.wait_for_timeout(120);r=J("(()=>{const r=document.querySelector('#sheet .box').getBoundingClientRect();return r.left>=-1&&r.right<=innerWidth+1&&r.top>=-2&&r.bottom<=innerHeight+2})()");r or fail.append(t+' does not fit');g.locator('#sheet .btn',has_text='Keep going').click();J("__game.speed")>0 or fail.append('stayed paused');g.click('#menu')
      g.locator('#sheet .btn',has_text='Keep going').click();notes.append('5 menus')
    if q=='turn':
      for k in range(4):g.set_viewport_size({'width':844,'height':390} if k%2==0 else {'width':390,'height':844});g.wait_for_timeout(250);fail+=J(HUD);add()
    if q=='full':J("window.__full=true;0")
    if q=='fast':g.click('#ctl [aria-label=Fast]');J("__game.speed")==3 or fail.append('fast button')
    if q in('die','quit','corrupt'):
      J("__game.tick(200)");add();J("__game.tick(150);__game.keep();0")
      if J("__game.over"):J("()=>{__game.start(false,5);__game.S.place(__game.P.assets[0].id,0);__game.tick(300);__game.keep()}")
      g.click('#ctl [aria-label=Pause]');J("__game.keep();0");H="JSON.stringify([__game.S.tick,__game.S.ents.map(e=>[e.id,+e.x.toFixed(3)]),__game.S.hist,Math.round(__game.S.energy)])";a=J(H)
      if q=='corrupt':J("""([s])=>{const k='gs-'+s+'-run',f=i=>JSON.parse(localStorage[k+i]||'null')||{at:0};__game.keep();const w=f(0).at>f(1).at?0:1;localStorage[k+w]=localStorage[k+w].slice(0,300);Storage.prototype.setItem=()=>{}}""",[sl])
      g.close(run_before_unload=q=='quit');g=page();boot(g);J=g.evaluate
      if not g.is_visible('#cont'):fail.append('progress lost')
      else:
        notes.append(g.inner_text('#cont'));J("(()=>{const o=__game;o.carryOn();o.speed=0;return 0})()");z=J(H);same=z==a;notes.append('same world to the last hair: '+str(same));same or fail.append('came back different');J("__game.speed=1;0")
    if q=='link':
      J("__game.start(false,77)");add(0);J("__game.tick(100)");add(1);J("__game.tick(100)");g.click('#menu');g.locator('#sheet .btn',has_text='Challenge a friend').click();u=g.input_value('#codeout');J("__game.S.free");J("document.querySelector('#sheet').classList.remove('on')");J("__game.tick(1200)");a=J("[__game.S.ended.id,JSON.stringify(__game.S.hist)]");c2=b.new_context();g2=c2.new_page();g2.goto(u);g2.wait_for_function('!!window.__game');g2.wait_for_timeout(200);w=g2.evaluate("__game.watch");g2.evaluate("__game.tick(1300)");z=g2.evaluate("[__game.S.ended.id,JSON.stringify(__game.S.hist)]");notes.append(f"link of {len(u)} letters, friend got the same ending: {z==a}");(w and z==a) or fail.append('link shows another world');c2.close()
    if q=='badlink':
      for h in('#w=zzz','#w=','#w='+'A'*3000):g.goto('about:blank');boot(g,h);J("__game.demo") or fail.append('bad link started something')
      g.click('#play')
    # play to the end
    if J("__game.demo"):fail.append('at the menu before the end')
    for k in range(40):
      if J("__game.over"):break
      if q not in('none','power') and k<8:J("()=>{const G=__game,L=G.P.assets.filter(a=>!a.hidden&&a.kind!=='power');for(let i=0;i<2;i++)G.S.place(L[Math.floor(Math.random()*L.length)].id,Math.random()*900-450)}")
      J("__game.tick(60)");g.wait_for_timeout(15)
    g.wait_for_timeout(1100)
    if not g.is_visible('#end .box'):fail.append('no ending')
    else:
      notes.append('ending: '+g.inner_text('#end h2'));r=J("(()=>{const r=document.querySelector('#end .box').getBoundingClientRect();return r.left>=-1&&r.right<=innerWidth+1&&r.top>=-2&&r.bottom<=innerHeight+2&&document.querySelector('#end .box').scrollWidth<=document.querySelector('#end .box').clientWidth+2})()");r or fail.append('ending does not fit')
      if q not in('nostore','full'):
        a=J("JSON.stringify([__game.found,__game.done])");g.reload();g.wait_for_function('!!window.__game');J("JSON.stringify([__game.found,__game.done])")==a or fail.append('endings not kept');g.is_visible('#cont') and fail.append('offers a finished world');g.click('#play')
      else:g.locator('#end .btn',has_text='Play again').click()
      J("__game.demo||__game.over") and fail.append('could not play again')
    if er:fail+=['ERROR '+e for e in dict.fromkeys(er)]
    fail=list(dict.fromkeys(fail));bad+=bool(fail);print(f"{n:2} {'FAIL' if fail else 'ok  '} {who} | {sl} | {'; '.join(notes)} | {'; '.join(fail)} [{time.time()-t0:.0f}s]",flush=True);c.close()
  print('failed',bad);b.close()
''')
