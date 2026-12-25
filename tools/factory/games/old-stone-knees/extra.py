# real clicks on the map, the rules, the real seconds, sitting down, no penalty for skipping, the bell, and before-and-after numbers
def extra(g,J,fail,note):
    J("window.kitNoAsk=1;Object.assign(game.K.meta,{dn:0,best:{},did:{},saw:{},tired:[],sec:0,br:0,sit:0});game.K.menu();game.K.start(0)");g.wait_for_timeout(500)
    J("osk.s.ph")=='ready' or fail.append('not ready');g.click('[data-b="3"]');g.wait_for_timeout(1500);J("osk.s.ph")=='plan' or fail.append('no plan')
    q=J("osk.rate(osk.M).r");g.locator('[data-c=walk]').is_disabled() or fail.append('can go before the flag')
    n=J("osk.M.S")
    for k,i in enumerate(q):
        n=J(f"(()=>{{const e=osk.M.E[{i}];return e.a==={n}?e.b:e.a}})()");x,y=J(f"osk.scr({n})");b=g.locator('#c').bounding_box();g.mouse.click(b['x']+x,b['y']+y);g.wait_for_timeout(120);J("osk.s.r.length")==k+1 or fail.append(f'click on stone {n} did nothing')
    # the same move twice running is refused on every map
    J("(()=>{for(let l=0;l<36;l++){const M=osk.map(l);for(let i=0;i<M.E.length;i++)if(!osk.no(M,[],i))for(let j=0;j<M.E.length;j++)if(j!==i&&M.E[i].m===M.E[j].m&&!osk.no(M,[i],j))return 1}return 0})()")==0 or fail.append('same move twice allowed')
    g.click('[data-c=back]');J("osk.s.r.length")==len(q)-1 or fail.append('step back broken');J(f"osk.step1({q[-1]})");g.click('[data-c=walk]');g.wait_for_timeout(60);J("osk.s.ph")=='intro' or fail.append('moves do not start');note.append('route clicked on the map')
    # every move lasts as long as it says, on the game clock
    did=0;t=0;ph=''
    for _ in range(40000):
        p=J("(()=>{const a=osk.s.ph,i=osk.s.i;let n=0;while(game.mode==='play'&&osk.s.ph===a&&osk.s.i===i&&n<3000){game.tick(1);n++}return [a,i,n]})()")
        if p[0]=='do':t+=p[2];did+=1
        if J("osk.s.ph")=='saw':g.wait_for_timeout(40);g.click('[data-w=tree]')
        if J("osk.s.ph")=='after' or J("game.mode")!='play':break
    w=J("osk.M?osk.rate(osk.M).r.reduce((a,i)=>a+({rise:16,reach:16,look:20,march:14,twist:16,shake:12,toes:15,roll:15})[osk.M.E[i].m],0):0");did==len(q) or fail.append(f'did {did} of {len(q)} moves');abs(t*J("game.K.DT||1/60")-w)<w*.5 or note.append(f'clock {t} ticks for {w}s')
    g.wait_for_timeout(60);g.click('[data-a="1"]');g.wait_for_timeout(1000);J("game.mode")=='end' or fail.append('no end');J("JSON.stringify(game.K.meta.tired)")=='[[3,1]]' or fail.append('before and after not kept');J("game.K.meta.saw.tree")>=1 or fail.append('what you saw is lost');J("game.K.meta.dn")==1 or fail.append('break not counted');note.append(f'{did} moves done with him, then "less tired" kept')
    # sitting down, and skipping everything still counts
    J("game.K.start(0);osk.A.plan();osk.rate(osk.M).r.forEach(i=>osk.step1(i));osk.tray()");g.click('[data-c=walk]');g.click('[data-c=sit]');J("game.K.meta.sit")==1 or fail.append('sitting down does not work');s0=J("game.K.meta.sec");k=0
    while J("game.mode")=='play' and k<60:
        k+=1
        if J("osk.s.ph") in('intro','do'):g.click('[data-c=skip]')
        elif J("osk.s.ph")=='after':g.click('[data-c=fin]')
        else:J("for(let i=0;i<30;i++)game.tick(1)")
    g.wait_for_timeout(1000);J("game.K.meta.dn")==2 or fail.append('skipping is punished');J("game.K.meta.sec")==s0 or fail.append('skipped moves counted as done');note.append('sit and skip cost nothing');J("game.K.meta.sit=0")
    # the bell
    J("game.K.menu()");g.wait_for_timeout(80);g.click('text=Ring me later');g.wait_for_timeout(80);g.click('text=In 30 minutes');J("osk.alarm>Date.now()+29*6e4") or fail.append('bell not set');J("osk.alarm=Date.now()-1;0");g.wait_for_timeout(1300);J("game.K.cardOpen()") and 'Time to get up' in g.inner_text('#card') or fail.append('bell does not ring');g.click('text=Not now');note.append('bell rings')
    J("osk.seed(36);game.K.start(0)");J("osk.M.l")==36 or fail.append('nothing after the ending');J("game.K.start(0)")
