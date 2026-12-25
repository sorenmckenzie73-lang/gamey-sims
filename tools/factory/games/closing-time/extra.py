# typed by hand, rooms picked by hand, windows put out by hand. Notes kept, vague ones nudged, the list waits for morning, nothing typed leaves the device
def extra(g,J,fail,note):
    sent=[];g.on('request',lambda r:sent.append((r.url+' '+(r.post_data or ''))));J("window.kitNoAsk=0;Object.assign(game.K.meta,{list:[],dn:0,nights:0});game.K.menu();game.K.start(0)");g.wait_for_timeout(250)
    g.focus('#wt');g.keyboard.press('Escape');J("game.mode")=='pause' or fail.append('Esc in the writing box does not pause');J("game.K.act('resume')")
    def w(t):g.fill('#wt',t);g.keyboard.press('Enter');g.wait_for_timeout(80)
    w('Post the zebra parcel before work');J("inn.s.ask")==-1 or fail.append('nagged about a clear note');w('Bins');J("inn.s.ask")==1 or fail.append('no nudge for a vague note');w('Take the zebra ones out tonight')
    L=J("inn.s.L.map(q=>q.t)");L==['Post the zebra parcel before work','Bins: Take the zebra ones out tonight'] or fail.append('notes are wrong '+str(L));g.click('[data-c=open]');g.wait_for_timeout(1800);J("inn.s.ph")=='go' or fail.append('guests do not come in')
    b=g.locator('#c').bounding_box()
    def room(r):x,y=J(f"inn.scr({r})");g.mouse.click(b['x']+x,b['y']+y);g.wait_for_timeout(60)
    S=J("inn.M.S")
    # a wrong room frowns and doesn't count, then the right ones, by card and by room
    bad=J("(()=>{for(let g=0;g<inn.M.G.length;g++)for(let r=0;r<inn.M.R*inn.M.C;r++){const P=inn.M.G.map(()=>-1);P[g]=r;if(!inn.happy(inn.M,g,P))return[g,r]}})()")
    if bad:g.click(f'[data-g="{bad[0]}"]');room(bad[1]);g.locator(f'[data-g="{bad[0]}"].no').count()==1 or fail.append('wrong room not shown');J("inn.s.ph")=='go' or fail.append('wrong room accepted')
    for k,r in enumerate(S):
        if J(f"inn.s.P[{k}]")!=r and J("inn.s.ph")=='go':
            if J("inn.s.sel")>=0:J("inn.pick(inn.s.sel)")
            g.click(f'[data-g="{k}"]');room(r);J(f"inn.s.P[{k}]")==r or fail.append(f'could not put guest {k} in room {r}')
    J("inn.s.ph")=='lights' or fail.append('everyone settled but no lights out');g.wait_for_timeout(1500);n0=0
    for r in S:room(r);J("for(let i=0;i<110;i++)game.tick(1)")
    J("inn.s.ph") in('shut','end') or fail.append('windows do not go out');J("game.tick(300)");g.wait_for_timeout(900);J("game.mode")=='end' or fail.append('night does not end');t=g.inner_text('#endp');'screen away' in t or fail.append('does not send you to bed');'LAMP' in t or fail.append('no word for bed');J("game.K.meta.dn")==1 or fail.append('night not counted');note.append('wrote two notes, found the rooms by clicking, put every window out')
    # windows can't be rushed
    J("inn.to(8);inn.lights(0)");J("inn.room(inn.s.P[0]);inn.room(inn.s.P[1])");J("inn.s.off.filter(Boolean).length")==1 or fail.append('windows can be rushed')
    # keyboard only, and the inn does the lot if you're tired
    J("inn.to(20)");g.keyboard.press('ArrowRight');g.wait_for_timeout(60);J("inn.s.cur")==1 or fail.append('arrows do nothing');J("inn.pick(0)");g.keyboard.press('Space');g.wait_for_timeout(60);J("inn.s.P[0]")==1 or fail.append('Space does not place');k=0
    while J("inn.s.ph")=='go' and k<15:g.click('[data-c=help]');g.wait_for_timeout(30);k+=1
    J("inn.s.ph")=='lights' or fail.append('the inn cannot finish it for you');note.append('arrows and Space work, help finishes any night')
    # the morning
    J("game.K.meta.list=[{t:'Post the zebra parcel before work',d:false},{t:'Bins',d:false}];game.K.meta.night=inn.night()-1;game.K.start(0)");g.wait_for_timeout(100);J("inn.s.ph")=='am' or fail.append('no list in the morning');g.locator('.bk input').first.check();g.click('[data-c=out]');g.wait_for_timeout(800);'1 of 2' in g.inner_text('#endp') or fail.append('morning count wrong')
    J("inn.seed(36);game.K.start(0)");J("inn.s.l")==36 or fail.append('nothing after the ending')
    any('zebra' in s.lower() for s in sent) and fail.append('what was typed left the device');note.append(f'list there in the morning, {len(sent)} requests seen and none carried the words');J("window.kitNoAsk=1;game.K.start(0)")
