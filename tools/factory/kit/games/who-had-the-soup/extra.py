# does it teach the picture trick, bring people back, and work on real people? played by hand
def extra(g,J,fail,note):
    sent=[];g.on('request',lambda r:sent.append(r.url+' '+(r.post_data or '')));J("window.kitNoAsk=0;Object.assign(game.K.meta,{sh:0,best:{},tr:{},seen:{},miss:{},ppl:[],me:''});game.K.start(0)");g.wait_for_timeout(100)
    def shift(good):
        J("game.K.start(0)");g.wait_for_timeout(80);g.click('[data-c=open]')
        while J("caf.s.ph")=='meet':
            f=J("caf.W[caf.S.nw[caf.s.at]].f");bad=[x for x in J("caf.s.fo") if x!=f][0];g.click(f'[data-feat={bad}]');J("caf.s.sub")!=1 or fail.append('wrong feature accepted');g.click(f'[data-feat={f}]');g.wait_for_timeout(30);'Picture' in g.inner_text('#tray') or fail.append('no picture link');g.click('[data-c=next]');g.wait_for_timeout(30)
        while J("caf.s.ph")=='order':
            t=g.inner_text('#tray');n=J("caf.W[caf.S.crowd[caf.s.at]].n");n in t and fail.append('gives the name away while ordering');g.click('[data-c=next]');g.wait_for_timeout(20)
        while J("caf.s.ph")=='gap':g.click('[data-sum="%d"]'%J("caf.s.sum.v"));g.wait_for_timeout(20)
        while J("caf.s.ph")=='serve':
            k=J("caf.Q.kind");a=J("caf.Q.answer");o=J("caf.Q.kind==='who'?caf.S.crowd.map((_,i)=>i):caf.Q.kind==='mod'?caf.S.mods[caf.Q.k]:caf.S.names[caf.Q.k]");v=a if good else [x for x in o if x!=a][0];g.click(f'[data-{dict(who="seat",mod="mod",name="name")[k]}="{v}"]');J("game.tick(160)");g.wait_for_timeout(20)
        g.wait_for_timeout(1000)
    shift(False);J("game.K.meta.sh||0")==0 or fail.append('moves on with everything wrong');sum(J("Object.values(game.K.meta.miss)"))>0 or fail.append('missed names not kept');shift(True);J("game.K.meta.sh")==1 or fail.append('good shift not counted');note.append('wrong names come back sooner, right ones move on')
    # tapping the customer itself
    J("caf.to(0,'serve');for(let i=0;i<30;i++)game.tick(1)");g.wait_for_timeout(1900);J("game.tick(3)")
    q=J("(()=>{const f=caf.folk[caf.Q.k],v=f.position.clone();v.y+=1.7;v.project(caf.V().cam);return[(v.x*.5+.5)*game.K.w,(.5-v.y*.5)*game.K.h]})()");b=g.locator('canvas').first.bounding_box();g.mouse.click(b['x']+q[0],b['y']+q[1]);g.wait_for_timeout(80);J("caf.Q.right")==1 or fail.append('tapping the customer does not serve them');note.append('served by tapping the face')
    # a real person, asked a day later
    J("game.K.menu()");g.click('text=Real people');g.wait_for_timeout(80);g.locator('#card .col .btn').first.click();g.wait_for_timeout(80)
    for w in('Zebedee Jones','big eyebrows','a zebra'):g.fill('#wt',w);g.keyboard.press('Enter');g.wait_for_timeout(60)
    J("game.K.meta.ppl.length")==1 or fail.append('real person not kept');g.wait_for_timeout(300);J("game.K.start(0)");g.wait_for_timeout(60);J("game.K.cardOpen()") and fail.append('asks straight away');J("game.K.meta.ppl[0].a=Date.now()-864e5;game.K.start(0)");g.wait_for_timeout(80);t=g.inner_text('#cardb') if J("game.K.cardOpen()") else '';'big eyebrows' in t or fail.append('never asks about them: '+t)
    if t:
        'Zebedee' in t and fail.append('gives the answer away');g.fill('#rn','zebedee');g.locator('#card .btn').first.click();g.wait_for_timeout(80);t=g.inner_text('#cardb');'Yes. Zebedee' in t or fail.append('right name not accepted: '+t);J("game.K.meta.ppl[0].k")==1 or fail.append('not moved on to 3 days');g.locator('#card .col .btn').first.click();note.append('real person asked a day later, then in 3 days')
    any('zebedee' in q.lower() for q in sent) and fail.append('what was typed left the device');J("window.kitNoAsk=1;game.K.start(0)")
