#!/usr/bin/env python3
"""30 robot players for any game made with kit.js.   python3 core/test30.py light-work [first last] [--site DIR]
Each one has a device, a skill and something that goes wrong. The game must supply robot(r) (r.s = skill 0 to 1).
Checks nobody can skip: no page errors, every level can be won by a good robot, nothing off screen, a round always ends,
progress survives a dead phone and a damaged save, touch, mouse, keys and gamepad reach the game, and playing again works.
A game can add its own checks in games/<name>/extra.py: def extra(g, J, fail, note)."""
import sys,time,random,json,importlib.util
from web import *
sl=sys.argv[1];nums=[int(a) for a in sys.argv[2:4] if a.isdigit()];A,Z=(nums+[1,30])[:2] if len(nums)==2 else (1,30)
ex=None
for d in(R+f'games/{sl}/extra.py',):
    if os.path.exists(d):sp=importlib.util.spec_from_file_location('extra',d);ex=importlib.util.module_from_spec(sp);sp.loader.exec_module(ex)
P=[('Ava, first game ever',.3,(390,844),1,'new'),('Ben, casual',.5,(1366,768),0,''),('Cy, big screen',.8,(1920,1080),0,''),('Dee, wins everything',1,(1280,720),0,'all'),('Eli, never touches it',-1,(414,896),1,''),('Fay, tablet',.6,(820,1180),1,''),('Gus, mashes every key',.5,(1280,800),0,'mash'),('Hana, three fingers',.5,(360,740),1,'fingers'),('Ian, keyboard',.6,(1280,720),0,'keys'),('Jo, gamepad',.6,(1280,720),0,'pad'),
('Kai, phone dies',.7,(390,844),1,'die'),('Lea, closes the tab',.7,(1280,720),0,'quit'),('Mo, sideways phone',.8,(844,390),1,''),('Nia, private mode',.6,(1280,720),0,'nostore'),('Oz, storage is full',.6,(390,844),1,'full'),('Pia, damaged save',.7,(1280,720),0,'corrupt'),('Quin, garbage save',.6,(1280,720),0,'garbage'),('Rae, tiny old phone',.6,(320,568),1,''),('Sam, pauses all the time',.6,(1024,768),1,'pause'),('Tia, turns the phone',.6,(390,844),1,'turn'),
('Uma, starts over and over',.6,(1280,720),0,'restart'),('Vic, ultrawide',.8,(2560,1080),0,''),('Wes, wild mouse',.6,(1280,720),0,'mouse'),('Xia, less motion',.7,(1280,720),0,'calm'),('Yan, every menu',.6,(390,844),1,'menus'),('Zoe, two tabs',.7,(1280,720),0,'tabs'),('Abe, last level',.95,(1366,768),0,'last'),('Bea, perfect',1,(390,844),1,''),('Cal, no sound',.6,(1280,720),0,'noaudio'),('Dot, slow internet',.6,(390,844),1,'slow')]
FIT="""()=>{const o=[],v=e=>{if(!e||!e.offsetParent)return 0;const r=e.getBoundingClientRect();return r.width>1&&r.height>1?r:0};for(const e of document.querySelectorAll('#hud .chip,#hud .tl button,#tray>*,.tb button,.stick')){const r=v(e);if(r&&(r.left<-3||r.right>innerWidth+3||r.top<-3||r.bottom>innerHeight+3))o.push((e.id||e.className||e.textContent)+' off screen')}const L=[...document.querySelectorAll('#hud .chip,#hud .tl button,#tray>*,.tb button,.stick')].map(e=>[e,v(e)]).filter(q=>q[1]);for(let i=0;i<L.length;i++)for(let j=i+1;j<L.length;j++){const a=L[i][1],b=L[j][1];if(a.left<b.right-5&&b.left<a.right-5&&a.top<b.bottom-7&&b.top<a.bottom-7)o.push((L[i][0].textContent||L[i][0].className).slice(0,20)+' covers '+(L[j][0].textContent||L[j][0].className).slice(0,20))}for(const e of document.querySelectorAll('#tray button,#tray input,#tray label')){const r=v(e);if(r&&(r.left<-3||r.right>innerWidth+3||r.width<18&&e.id==='wt'))o.push((e.id||e.textContent).slice(0,20)+' in the tray is off screen')}const p=[...document.querySelectorAll('.pop:not([hidden])')].pop();if(p){const r=p.getBoundingClientRect();if(r.left<-2||r.right>innerWidth+2||r.top<-14||r.bottom>innerHeight+14||p.scrollWidth>p.clientWidth+3)o.push('#'+p.id+' does not fit')}return o}"""
bad=0
with sync_playwright() as pw:
    b=chrome(pw)
    for n,(who,sk,vp,to,q) in enumerate(P,1):
        if n<A or n>Z:continue
        t0=time.time();er=[];note=[];fail=[];c=b.new_context(viewport={'width':vp[0],'height':vp[1]},has_touch=bool(to),is_mobile=bool(to),reduced_motion='reduce' if q=='calm' else 'no-preference')
        def page():
            g=c.new_page();g.on('pageerror',lambda e:er.append(str(e)[:220]));g.on('console',lambda m:m.type=='error' and 'workers.dev' not in m.text and 'ERR_' not in m.text and 'favicon' not in m.text and er.append(m.text[:220]));return g
        c.add_init_script('window.kitSlow=1')
        if os.environ.get('SOFT'):c.add_init_script('window.gsSoft=1;window.gsN=1')
        if q!='new':c.add_init_script("window.kitSkip=1;window.kitNoAsk=1")
        if q=='nostore':c.add_init_script("for(const k of['getItem','setItem','removeItem'])Storage.prototype[k]=()=>{throw new DOMException('no','SecurityError')}")
        if q=='full':c.add_init_script("const o=Storage.prototype.setItem;Storage.prototype.setItem=function(k,v){if(window.__full)throw new DOMException('full','QuotaExceededError');return o.call(this,k,v)}")
        if q=='noaudio':c.add_init_script("delete window.AudioContext;delete window.webkitAudioContext;")
        if q=='pad':c.add_init_script("window.__p={connected:true,axes:[0,0,0,0],buttons:Array.from({length:16},()=>({pressed:false,value:0}))};navigator.getGamepads=()=>[window.__p]")
        g=page()
        if q=='slow':g.route('**/*',lambda r:(time.sleep(.3),r.continue_()))
        def boot(g):
            g.goto(U+sl+'.html');g.wait_for_function('!!window.game',timeout=90000)
            if SITE:g.evaluate("GSPass.stop()")
        if q=='garbage':
            boot(g);g.evaluate("""()=>{const k='gs-'+game.cfg.slug+'-',sum=s=>{let h=7;for(let i=0;i<s.length;i++)h=Math.imul(h,31)+s.charCodeAt(i)|0;return h},w=(n,v,at)=>{const t=JSON.stringify(v);localStorage.setItem(k+n,JSON.stringify({at,c:sum(t),t}))};window.onpagehide=null;localStorage.setItem(k+'meta0','{{{');w('meta1',{stars:[1,2],done:7},3);w('spot0',{l:999,s:{a:'x'}},5);localStorage.setItem(k+'spot1','null')}""")
        boot(g);J=g.evaluate;LV=J("game.cfg.levels?game.cfg.levels.length:0")
        def fit():
            for x in J(FIT):
                if x not in fail:fail.append(x)
        fit();CLOSE="document.querySelector('#card').hidden=true"
        if J("document.querySelector('#cont').hidden") is False and q=='garbage':g.click('#cont');note.append('carry on from garbage')
        elif q=='new':
            g.click('#gob');note.append('how to play first: '+str(g.is_visible('#how')));g.is_visible('#how') or fail.append('no how to play for a new player');fit();g.click('#howgo')
        elif q=='last' and LV:J("([l])=>game.K.start(l)",[LV-1])
        else:g.click('#gob')
        g.wait_for_timeout(250);J("game.mode")=='play' or fail.append('did not start: '+J("game.mode"))
        if J("game.K.cardOpen()"):fit();note.append('card: '+g.inner_text('#card h2'));g.locator('#card .col button').first.click();g.wait_for_timeout(100);J("game.K.cardOpen()") and (fit(),g.locator('#card .col button').last.click());g.wait_for_timeout(100);J("game.K.cardOpen()") and fail.append('card would not close')
        fit()
        def bot(s,secs,more=0):
            J("([s,k])=>{game.robot={s,seed:k}}",[s,n+more]);i=0
            while i<secs and J("game.mode")=='play':
                J("game.tick(300)");J("game.K.cardOpen()") and J(CLOSE);g.wait_for_timeout(12);i+=5
            J("game.robot=null");
        SN="JSON.stringify(game.cfg.state?.()??null)"
        if q=='mash':
            random.seed(4)
            for _ in range(220):g.keyboard.press(random.choice(['Space','a','d','w','s','q','e','p','Escape','m','Enter','Tab','ArrowLeft','ArrowRight','ArrowUp','ArrowDown','1','2']))
            note.append('220 keys')
            if not J("!!window.game"):boot(g)
        if q=='fingers':
            k=c.new_cdp_session(g);random.seed(5)
            for _ in range(40):
                for ty in('touchStart','touchMove'):k.send('Input.dispatchTouchEvent',{'type':ty,'touchPoints':[{'x':random.randint(5,350),'y':random.randint(120,650),'id':d} for d in range(3)]})
                k.send('Input.dispatchTouchEvent',{'type':'touchEnd','touchPoints':[]})
            g.wait_for_timeout(150);J("game.K.input.p.down") and fail.append('a finger is stuck down');note.append('120 touches')
        if q=='mouse':
            random.seed(6)
            for _ in range(30):g.mouse.move(random.randint(0,1279),random.randint(60,650));g.mouse.down();g.mouse.move(random.randint(0,1279),random.randint(0,719),steps=3);g.mouse.wheel(0,random.choice([-200,200]));g.mouse.up()
            J("game.K.input.p.down") and fail.append('mouse is stuck down');note.append('30 wild drags')
        if q in('keys','pad'):
            a=J(SN);cam=J("JSON.stringify(game.K.input)")
            if q=='keys':
                J("document.activeElement?.blur()");g.keyboard.down('ArrowRight');g.wait_for_timeout(60);x=J("game.K.input.x");g.wait_for_timeout(340);g.keyboard.up('ArrowRight');J("game.K.cardOpen()") and J(CLOSE);g.keyboard.down('d');g.wait_for_timeout(60);x2=J("game.K.input.x");g.keyboard.up('d');g.wait_for_timeout(300);J("game.K.cardOpen()") and J(CLOSE);r=J("game.K.input.x");g.keyboard.press('Escape');pz=J("game.mode");g.keyboard.press('Escape');pr=J("game.mode")
            else:
                J("__p.axes[0]=.9;0");g.wait_for_timeout(400);x=x2=J("game.K.input.x");J("__p.axes[0]=0;0");g.wait_for_timeout(80);r=J("game.K.input.x");pz=pr=''
                for want in('pause','play'):
                    J("__p.buttons[9].pressed=true;0");g.wait_for_timeout(120);J("__p.buttons[9].pressed=false;0");g.wait_for_timeout(120);pz,pr=(J("game.mode"),pr) if want=='pause' else (pz,J("game.mode"))
            note.append(f"steer {x:.1f}, let go {r:.1f}, pause {pz}, back {pr}, game changed {J(SN)!=a}");(x<.5 or x2<.5 or abs(r)>.01 or pz!='pause' or pr!='play') and fail.append('controls wrong');J(SN)==a and not J("!!game.cfg.touch?.stick") and note.append('note: moving right changed nothing here')
        if q=='pause':
            for _ in range(12):
                J("game.K.pause()");g.wait_for_timeout(20);J("game.K.act('resume')")
            fit()
        if q=='turn':
            for k in range(4):g.set_viewport_size({'width':844,'height':390} if k%2==0 else {'width':390,'height':844});g.wait_for_timeout(200);fit();bot(sk,5)
        if q=='restart':
            for _ in range(8):bot(sk,5);J("game.K.start(game.K.level)")
        if q=='menus':
            J("game.K.menu()")
            for s in g.locator('#menu .lnk').all():
                if not s.is_visible():continue
                t=s.inner_text().replace('\n',' ');s.click();g.wait_for_timeout(150);fit()
                if J("game.mode")=='play':J("game.K.menu()")
                else:J("game.K.menu()")
                note.append(t.split(',')[0])
            J("game.K.start(0)")
        if q=='full':J("window.__full=true;0")
        if q in('die','quit','corrupt'):
            bot(.35,6);J("game.mode")=='play' or J("game.K.start(game.K.level)");bot(.2,3)
            if J("game.mode")!='play':J("game.K.start(game.K.level)")
            J("game.K.pause()");a=J("JSON.stringify(game.spot)");lv=J("game.K.level")
            if q=='corrupt':J("()=>{game.K.keep();const k='gs-'+game.cfg.slug+'-spot',f=i=>{try{return JSON.parse(localStorage[k+i])||{at:0}}catch{return{at:0}}},w=f(0).at>f(1).at?0:1;localStorage[k+w]=localStorage[k+w].slice(0,40);Storage.prototype.setItem=()=>{}}")
            g.close(run_before_unload=q=='quit');g=page();boot(g);J=g.evaluate
            if a=='null':fail.append('the game saves nothing')
            elif not g.is_visible('#cont'):fail.append('progress lost')
            else:
                z=J("JSON.stringify(game.spot)");note.append(g.inner_text('#cont').replace('\n',' '));z==a or q!='die' or fail.append('came back to another spot');g.click('#cont');g.wait_for_timeout(200);J("game.mode")=='play' or fail.append('carry on does nothing');J("game.K.level")==lv or fail.append('wrong level')
        if q=='tabs':
            g2=page();boot(g2);bot(sk,5);g2.evaluate("()=>{const c=document.querySelector('#cont');(c.hidden?document.querySelector('#gob'):c).click()}");g2.wait_for_timeout(200);g2.evaluate("game.K.keep()");J("game.K.keep()");g2.close()
        if ex and hasattr(ex,'extra') and n in(2,13):ex.extra(g,J,fail,note)
        if q=='all' and LV:
            w=[]
            for l in range(LV):
                ok=0
                for tr in range(6):
                    J("([l])=>game.K.start(l)",[l]);bot(1,400,tr*7)
                    if J("([l])=>(game.K.meta.stars[l]||0)>0",[l]):ok=1;break
                w.append(tr+1 if ok else 0)
            note.append(f"won {sum(1 for x in w if x)} of {LV}, goes {w}, stars {J('Object.values(game.K.meta.stars).reduce((a,b)=>a+b,0)')}");all(w) or fail.append('levels nobody can win: '+str([i+1 for i,x in enumerate(w) if not x]))
        # play it out
        if sk>=0:
            if J("game.mode")!='play':J("game.K.start(%d)"%(max(0,LV-1) if q=='last' else 0))
            bot(max(sk,.5),900)
            if J("game.mode")!='end':fail.append('the round never ends')
            else:
                g.wait_for_timeout(2300);g.is_visible('#end') or fail.append('no end screen');fit();note.append('end: '+g.inner_text('#endh'))
                if q not in('nostore','full'):
                    a=J("JSON.stringify([game.K.meta.stars,game.K.meta.done])");g.reload();g.wait_for_function('!!window.game');SITE and J("GSPass.stop()");J("JSON.stringify([game.K.meta.stars,game.K.meta.done])")==a or fail.append('stars were not kept');g.is_visible('#cont') and fail.append('offers to carry on a finished round');g.click('#gob')
                else:g.click('#ag')
                g.wait_for_timeout(100);J("game.mode")=='play' or fail.append('could not play again')
        else:
            J("game.tick(1800)");J("game.mode") in('play','end') or fail.append('broke while idle')
        if er:fail+=['ERROR '+e for e in dict.fromkeys(er)]
        bad+=bool(fail);print(f"{n:2} {'FAIL' if fail else 'ok  '} {who} | {'; '.join(note)} | {'; '.join(fail)} [{time.time()-t0:.0f}s]",flush=True);c.close()
    print('failed',bad);b.close()
sys.exit(1 if bad else 0)
