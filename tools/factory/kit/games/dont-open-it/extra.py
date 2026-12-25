# played by really clicking: the box, the buttons, the list; wrong guesses; the torch by dragging; coming back half way; the quiz
def extra(g,J,fail,note):
    J("window.kitNoAsk=1;Object.assign(game.K.meta,{dn:0,best:{},tr:{},sn:[]});game.K.menu();game.K.start(0)");g.wait_for_timeout(200);g.click('[data-c=go]');g.wait_for_timeout(900);b=g.locator('#c').bounding_box()
    X,Y=J("box.scr(0,2.4,.9)");g.mouse.click(b['x']+X,b['y']+Y);g.wait_for_timeout(50);J("box.s.an&&box.s.an.t")=='tilt' or J("box.s.log[0]")=='tilt' or fail.append('clicking the box does nothing');J("game.tick(140)");g.wait_for_timeout(50)
    t=g.inner_text('#tray');any(w in t for w in('rolled','slid','flopped')) or fail.append('does not say what happened');g.locator('[data-t=tilt]').is_disabled() or fail.append('can tilt twice')
    A=J("box.L.A[0]");w=[i for i in J("box.L.C") if i!=A][0];g.click(f'#tray [data-i="{w}"]');g.click('#tray [data-c=rule]');w in J("box.s.x") or fail.append('cross out broken');g.click(f'#tray [data-i="{w}"]');g.click('#tray [data-c=rule]');w in J("box.s.x") and fail.append('put back broken')
    g.click(f'#tray [data-i="{w}"]');g.click('#tray [data-c=say]');J("box.s.miss")==1 or fail.append('wrong guess not counted');J("box.s.ph")=='run' or fail.append('one wrong guess ends it')
    g.click(f'#tray [data-i="{A}"]');g.click('#tray [data-c=say]');J("box.s.ph")=='open' or fail.append('right guess does not open');J("game.tick(240)");g.wait_for_timeout(1200);J("game.mode")=='end' or fail.append('no end');J("game.K.meta.dn")==1 or fail.append('not passed');J("game.K.meta.best[0]")==1 or fail.append('stars after a miss');len(J("game.K.meta.sn"))==1 or fail.append('not on the shelf');note.append('one parcel by mouse')
    # two wrong and it's gone, and the answer stays secret
    J("game.K.start(0)");n=J("ITEMS=box.ITEMS,box.ITEMS[box.L.A[0]].n")
    for i in [i for i in J("box.L.C") if i!=J("box.L.A[0]")][:2]:g.click(f'#tray [data-i="{i}"]');g.click('#tray [data-c=say]');g.wait_for_timeout(40)
    J("game.tick(160)");g.wait_for_timeout(900);J("game.mode")=='end' or fail.append('no end after two misses');n in g.inner_text('#end') and fail.append('tells you the answer after you lose');note.append('losing keeps the secret')
    # torch
    J("box.seed(36);box.to(20)");g.click('[data-t=lamp]');g.wait_for_timeout(30);X,Y=J("box.scr(.5,2.6,.98)");g.mouse.move(b['x']+X-30,b['y']+Y);g.mouse.down();g.mouse.move(b['x']+X,b['y']+Y);x=J("box.s.lamp.x");g.mouse.up();abs(x-.5)<.12 or fail.append('torch does not follow '+str(x));J("game.tick(420)");J("box.s.lamp")is None or fail.append('torch never runs out');note.append('torch dragged')
    # two in a box, and going away and coming back
    J("box.to(26)");A=J("box.L.A");g.keyboard.press('1');g.wait_for_timeout(40);J("game.tick(140)");z=J("game.cfg.state()");J("z=>game.cfg.load(z)",z) or fail.append('cannot come back');J("box.s.log[0]")=='tilt' or fail.append('lost a go')
    for a in A:g.click(f'#tray [data-i="{a}"]')
    g.click('#tray [data-c=say]');J("box.s.ph")=='open' or fail.append('right pair refused');J("game.tick(240)");g.wait_for_timeout(500);note.append('two in a box')
    J("game.K.menu()");g.wait_for_timeout(50);g.click('text=What do you remember');g.wait_for_timeout(80)
    for i in range(5):g.click('#card [data-q="0"]');g.wait_for_timeout(40);g.click('#card >> text=Next');g.wait_for_timeout(60)
    '5 out of 5' in g.inner_text('#card') or fail.append('quiz: '+g.inner_text('#card')[:60]);J("document.querySelector('#card').hidden=true");g.click('text=What you’ve found');g.wait_for_timeout(200);g.locator('#card [data-f]').first.click();g.wait_for_timeout(80);g.locator('#card .dbg').count()==1 or fail.append('no fact card');J("document.querySelector('#card').hidden=true");note.append('quiz and shelf')
    J("game.K.start(0)");J("box.s.l")==36 or fail.append('nothing after the ending')
