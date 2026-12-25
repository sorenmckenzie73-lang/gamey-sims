# played by really clicking ovens and colours; timing judged by the game's own clock; a forgotten tray smokes; guess buttons; a real job survives a reload
def extra(g,J,fail,note):
    J("window.kitNoAsk=1;Object.assign(game.K.meta,{dn:0,best:{},tr:{},log:[],gl:[],rl:[],real:null,trays:0});game.K.menu();game.K.start(0)");g.wait_for_timeout(200);g.click('[data-c=go]');g.wait_for_timeout(900);b=g.locator('#c').bounding_box()
    def ov(i):X,Y=J(f"oven.scr({i})");g.mouse.click(b['x']+X,b['y']+Y);g.wait_for_timeout(30)
    n=J("oven.need(0)");ov(0);J("oven.s.ov[0].on") or fail.append('oven click does nothing');J(f"game.tick({int(n*60)-10})")
    ov(0);J("oven.s.ov[0].on") and fail.append('second click does not take it out');J("oven.s.ov[0].last.g")==3 or fail.append('right time not spot on '+str(J("oven.s.ov[0].last")));'Spot on' in g.inner_text('#tray') or fail.append('does not say so')
    g.locator('#tray .ob').first.click();J("oven.s.ov[0].on") or fail.append('button does nothing');J("game.tick(1500)");(J("oven.s.ov[0].on") or not J("oven.s.ov[0].last.sm")) and fail.append('forgotten tray never comes out');'Smoke' in g.inner_text('#tray') or fail.append('smoke not said')
    while J("oven.s.ph")=='run':
        n=J("oven.need(0)");g.keyboard.press('1');g.wait_for_timeout(50);J(f"game.tick({int(n*60)-6})");g.keyboard.press('1');g.wait_for_timeout(50)
        if len(note)>40:break
        note.append('.')
    note[:]=[x for x in note if x!='.'];J("game.tick(200)");g.wait_for_timeout(900);J("game.mode")=='end' or fail.append('morning does not end');J("game.K.meta.dn")==1 or fail.append('not passed');note.append('baked with mouse, button and keys')
    # cakes
    J("oven.seed(36);oven.to(14)");a=J("oven.s.g");g.click('[data-g="5"]');g.wait_for_timeout(30);J("oven.s.g")==a+5 or fail.append('guess + broken');g.click('[data-c=go]');g.wait_for_timeout(100)
    c=J("oven.L.C[0]");w=[i for i in range(4) if i!=c[0]][0];g.click(f'#tray [data-l="{w}"]');J("oven.s.lay.length")==0 and J("oven.s.miss")==1 or fail.append('wrong layer kept')
    for k in c:g.click(f'#tray [data-l="{k}"]')
    J("oven.s.pts")==1 or fail.append('cake with a slip should pay 1');J("game.tick(60)");g.wait_for_timeout(30);J("oven.s.ck")==1 or fail.append('no next cake')
    for k in J("oven.L.C[1]"):g.keyboard.press('qwer'[k]);g.wait_for_timeout(40)
    J("oven.s.pts")==3 or fail.append('clean cake should pay 2 '+str(J("oven.s.pts")));note.append('cakes by click and keys')
    # the panel never gives the time away while something bakes, and tags curl up later on
    J("oven.to(26);oven.open();oven.tapOven(0);oven.tray()");t=g.inner_text('#tray .ob');J("game.tick(120);oven.tray()");t==g.inner_text('#tray .ob') or fail.append('panel leaks time');'sec' in t and fail.append('tag still showing')
    # a real job
    J("game.K.menu()");g.wait_for_timeout(50);g.click('text=Time a real job');g.wait_for_timeout(80);g.click('text=Washing up');g.wait_for_timeout(50);g.click('#card [data-m="1"]');g.wait_for_timeout(50);g.click('text=Start now');g.wait_for_timeout(100);J("game.K.meta.real.g")==12 and J("game.K.meta.real.j")==1 or fail.append('real job '+str(J("game.K.meta.real")))
    J("game.K.meta.real.at-=20*60000");g.click('text=I’ve finished');g.wait_for_timeout(120);'took 20' in g.inner_text('#card') or fail.append('real job time wrong: '+g.inner_text('#card'));J("document.querySelector('#card').hidden=true");g.click('text=getting closer');g.wait_for_timeout(60);'trays' in g.inner_text('#card').lower() or fail.append('no numbers');J("document.querySelector('#card').hidden=true");note.append('real job timed')
    J("oven.seed(36);game.K.start(0)");J("oven.s.l")==36 or fail.append('nothing after the ending')
    # leave with a tray in, come back, and it's waiting to go in again with the rest kept
    J("oven.to(14);oven.open();oven.layer(oven.L.C[0][0]);oven.tapOven(0);game.tick(90)");z=J("game.cfg.state()");J("z=>game.cfg.load(z)",z) or fail.append('cannot come back');J("oven.s.ov[0].on") and fail.append('tray still baking');J("oven.s.lay.length")==1 or fail.append('cake lost');J("oven.tapOven(0)");J("oven.s.ov[0].on") or fail.append('cannot put it back in')
