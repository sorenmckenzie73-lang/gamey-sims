# does it get the player to do what the studies did, and then really start? played by hand
def extra(g,J,fail,note):
    sent=[];g.on('request',lambda r:sent.append(r.url+' '+(r.post_data or '')));J("window.kitNoAsk=0;game.K.meta.hard=[];game.K.meta.plan=null;game.K.start(0)");g.locator('#tn').fill('8');g.locator('#card .btn').first.click();g.wait_for_timeout(120)
    def w(t):g.fill('#wt',t);g.click('.bs .wf .btn.go');g.wait_for_timeout(90)
    w('zebra essay');g.click('[data-v=scary]');g.wait_for_timeout(80);g.click('[data-v=Proud]');g.wait_for_timeout(80);w('finish the zebra essay');J("boss.s.q")==3 or fail.append('took the whole job as a first step');w('open the file and write the title');g.click('[data-v="A short walk"]');g.wait_for_timeout(90)
    s=J("({p:boss.s.ph,f:boss.s.first,g:boss.s.good,t:boss.s.treat,e:boss.s.feel})");(s['p'],s['g'],s['e'],s['t'])==('ready','Proud','scary','A short walk') or fail.append('the plan is wrong '+str(s));note.append('asked all 5 things the study asked, sent the whole job back for a smaller step')
    g.click('[data-c=go]');J("game.tick(600)");a=J("boss.s.t")
    # the player goes to another tab to do the task: the clock must keep going
    J("()=>{let h=true;Object.defineProperty(document,'hidden',{configurable:true,get:()=>h});const n=Date.now;window.__n=n;document.dispatchEvent(new Event('visibilitychange'));const t=n();Date.now=()=>n()+90000;h=false;document.dispatchEvent(new Event('visibilitychange'));Date.now=n;delete document.hidden}")
    b=J("boss.s.t");(88<b-a<93 and J("game.mode")=='play') or fail.append(f'time away was not counted: {b-a:.0f} s, {J("game.mode")}');J("game.tick(1500)");J("boss.s.ph")=='check' or fail.append('does not ask after 2 minutes: '+J("boss.s.ph"));note.append(f'2 minutes counted, {b-a:.0f} s of it in another tab')
    J("game.K.meta.n||0")==0 or note.append('played before');n0=J("game.K.meta.n||0");g.click('[data-c=no]');g.wait_for_timeout(80);(J("boss.s.ph")=='plan' and J("game.K.meta.n||0")==n0) or fail.append('counts a start that did not happen');w('open the file');J("boss.s.ph")
    if J("boss.s.ph")=='plan':g.click('[data-v="A short walk"]');g.wait_for_timeout(80)
    g.click('[data-c=go]');J("game.tick(7300)");g.click('[data-c=yes]');J("game.tick(200)");g.wait_for_timeout(100);g.locator('#tn').fill('3');g.locator('#card .btn').first.click();g.wait_for_timeout(120);J("boss.s.ph")=='gate' or fail.append('no fight after a real start');tk=J("game.K.meta.tok");tk>=1 or fail.append('no fight earned')
    # the fight by hand: standing still must cost hearts and never win, then the real keys must work
    lv0=J("game.K.meta.lv||0");g.click('[data-c=fight]');J("game.tick(900)");(J("boss.d.hurt")>0 and J("boss.d.hp")==J("boss.d.max")) or fail.append('standing still is not punished, or wins');n=0
    while J("boss.s.ph")=='duel' and n<9000:
        k=J("(()=>{const d=boss.d;for(let i=0;i<40;i++){for(const q of d.shots)if(q.out&&!q.done&&!q.kk){const w={low:'ArrowUp',drop:'ArrowUp',high:'ArrowDown',rise:'ArrowDown',gold:' '}[q.k];if(w&&d.t>=q.at-(w===' '?.1:.22)){q.kk=1;return w;}}game.tick(1);if(boss.s.ph!=='duel')return 0;}return 0;})()");n+=1
        if k:g.keyboard.press('Space' if k==' ' else k)
    J("boss.s.ph")!='duel' or fail.append('the fight never ends with real keys');J("game.tick(160)");g.wait_for_timeout(900);J("game.K.meta.lv")==lv0+1 or fail.append('no way forward after a win');J("game.K.meta.tok")==tk-1 or fail.append('fight not used up');note.append(f'fight won with real keys, {J("boss.d.hurt")} hits taken')
    t=g.inner_text('#endp');('8 out of 10' in t and '3' in t and 'short walk' in t) or fail.append('ending is wrong: '+t);J("game.K.meta.n")==n0+1 or fail.append('start not counted once');note.append('"not yet" makes the step smaller, before and after kept')
    J("window.__h=[];window.GSHit=(...a)=>__h.push(a);0");g.click('#hlp [data-h=yes]');h=J('__h');h==[['unlock','two-minute-boss-helped-yes']] or fail.append('help answer wrong '+str(h));note.append('help answer counted once, no words sent')
    J("window.kitNoAsk=1;game.K.start(0);for(let i=0;i<200;i++)game.tick(1)");J("game.robot={s:.7,seed:2};game.tick(130);game.robot=null");g.wait_for_timeout(100)
    if J("boss.s.ph")=='ready':g.click('[data-c=later]');g.fill('#wt','finish lunch');g.click('.bs .btn.go');g.wait_for_timeout(500);J("game.K.meta.plan.when")=='finish lunch' or fail.append('plan not saved');note.append('"when I" plan saved')
    any('zebra' in x.lower() for x in sent) and fail.append('what was typed left the device');J("window.kitNoAsk=1;game.K.start(0)")
    # the "did this help?" question: one anonymous count, nothing else
