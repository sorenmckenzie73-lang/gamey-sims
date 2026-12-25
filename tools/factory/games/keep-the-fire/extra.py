# does it really reward leaving the phone alone, and does leaving early get the pause the study used?
AWAY="""(ms)=>{let h=true;Object.defineProperty(document,'hidden',{configurable:true,get:()=>h});const n=Date.now;document.dispatchEvent(new Event('visibilitychange'));Date.now=()=>n()+ms;h=false;document.dispatchEvent(new Event('visibilitychange'));Date.now=n;delete document.hidden}"""
def extra(g,J,fail,note):
    J("game.K.meta.mins=0;game.K.meta.turned=0;game.K.meta.night=0;game.K.meta.bank=0;game.K.start(0)");g.click('[data-len="15"]');g.click('[data-do="Read"]');g.click('[data-c=light]');J("game.tick(300)");J("fire.s.ph")=='burn' or fail.append('fire not lit')
    J(AWAY,240000);J("fire.s.ph")=='back' or fail.append('does not ask after being away');g.wait_for_timeout(60);g.click('[data-c=asleep]');a=J("fire.s.t");240<a<250 or fail.append(f'time asleep not counted: {a}')
    J(AWAY,120000);g.wait_for_timeout(60);h=J("fire.s.heat");g.click('[data-c=scroll]');(J("fire.s.t")<a+6 and J("fire.s.heat")<h and J("fire.s.left")==1) or fail.append('scrolling was rewarded');note.append('4 min asleep counts, 2 min scrolling does not')
    J("game.tick(5)");g.click('[data-c=need]');J("fire.s.ph")=='breath' or fail.append('no pause before leaving');J("game.tick(480)");J("fire.s.ph")=='breath' or fail.append('pause is too short');J("game.tick(80)");J("fire.s.ph")=='choose' or fail.append('no way back');g.wait_for_timeout(60);g.click('[data-c=stay]');J("fire.s.turned")==1 or fail.append('turning back not noticed');note.append('9 s breath, then a choice to stay')
    n=0
    while J("fire.s.ph")!='stars' and n<300:J("game.tick(600)");n+=1
    J("fire.s.ph")=='stars' or fail.append('no stars after a kept fire');J("game.K.meta.bank")==1 or fail.append('wrong number of drawings')
    # draw it by hand, on the picture, with a wrong move first
    J("fire.snap()");g.wait_for_timeout(1700);J("game.tick(60)");J("window.__w=fire.solve(fire.G);0");w=J("__w")
    def at(k):return J("k=>{const G0=fire.spot(k);const c=game.K.w,h=game.K.h;for(let y=0;y<h;y+=6)for(let x=0;x<c;x+=6)if(fire.near({x,y})===k){let sx=0,sy=0,m=0;for(let b=y;b<Math.min(h,y+70);b+=6)for(let a=Math.max(0,x-70);a<Math.min(c,x+70);a+=6)if(fire.near({x:a,y:b})===k){sx+=a;sy+=b;m++;}return[sx/m,sy/m]}return null}",k)
    for k in w:
        q=at(k)
        if not q:fail.append('a star is off the picture');break
        g.mouse.click(*q);g.wait_for_timeout(60)
    J("fire.s.ph")=='tale' or fail.append('drawing by hand did not finish: '+str(J("fire.s.path")));J("game.K.meta.night")==1 or fail.append('night not counted');g.wait_for_timeout(200);'Wren' in g.inner_text('#tray') or fail.append('nobody turned up');note.append('stars joined by hand, first friend arrives');g.click('[data-c=fin]')
    g.wait_for_timeout(1600);t=g.inner_text('#endp');('15 minutes' in t and '1 slip' in t and 'turned back 1' in t) or fail.append('ending is wrong: '+t);J("game.K.start(0)")
