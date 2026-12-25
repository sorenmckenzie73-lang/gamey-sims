# really played: guess, steer with the mouse and the keys, hold to go faster, buy, take the lift, run flat, come back half way, win
def extra(g,J,fail,note):
    ck=lambda q:(g.click(q),g.wait_for_timeout(30))
    J("window.kitNoAsk=1;for(const k of ['up','co','fd','lift','mx','rec','dv','bet','won','bt','br','gems','fin','dn'])delete game.K.meta[k];game.K.menu();game.K.start(0)");g.wait_for_timeout(200);J("mole.s.ph")=='guess' or fail.append('no guess first')
    ck('[data-g="0"]');J("mole.s.ph")=='shop' and J("game.K.meta.bet.a")==0 or fail.append('guess not kept');(b_:=g.evaluate('innerHeight'))<481 or '2 metres' in g.inner_text('#tray') or fail.append('guess not shown');g.locator('[data-u=bat]').is_disabled() or fail.append('can buy with nothing')
    ck('[data-c=dig]');J("mole.s.ph")=='dig' or fail.append('dig button');b=g.locator('#c').bounding_box()
    for s in(1,-1):
        X,Y=J(f"mole.scr({2.4*s},-mole.s.D.y,0)");g.mouse.move(b['x']+X+3,b['y']+b['height']*.6);g.mouse.move(b['x']+X,b['y']+b['height']*.6);J("mole.s.D.inv=9");
        if J("game.K.input.touch"):g.mouse.down();g.mouse.move(b['x']+X,b['y']+b['height']*.6)
        J("game.tick(50)");x=J("mole.s.D.x");abs(x-2.4*s)<.7 or fail.append(f'mouse steer {x} not {2.4*s}');g.mouse.up()
    g.keyboard.down('ArrowRight');J("game.tick(50)");g.keyboard.up('ArrowRight');J("mole.s.D.x")>1 or fail.append('keys do not steer')
    y=J("mole.s.D.y");J("game.tick(30)");a=J("mole.s.D.y")-y;g.keyboard.down('Space');J("game.tick(2)");y=J("mole.s.D.y");J("mole.s.D.slow=0;game.tick(30)");c=J("mole.s.D.y")-y;g.keyboard.up('Space');c>a*1.3 or fail.append(f'no faster {a} {c}');note.append('steered by mouse and keys')
    # the worm: touch it and the guess pays
    J("mole.s.D.y=mole.FY[0]-1;mole.s.D.x=1.5*(-1);mole.s.D.inv=9;mole.s.D.pw=1");J("game.tick(20)");J("mole.s.D.found.includes(0)") or fail.append('worm not found');z=J("game.cfg.state()");J("z=>game.cfg.load(z)",z) or fail.append('cannot come back mid dig');J("mole.s.D.found.length")==1 or fail.append('find lost on coming back')
    J("mole.s.D.pw=.0001;game.tick(130)");g.wait_for_timeout(900);J("game.mode")=='end' or fail.append('running flat does not end it');t=g.inner_text('#end');'earthworm' in t and 'Right' in t or fail.append('end card: '+t[:80]);J("game.K.meta.fd.length")==1 or fail.append('not in the log');J("game.K.meta.co")>=45 or fail.append('not paid');note.append('worm found, guess paid')
    J("Object.assign(game.K.meta,{co:1000,mx:3});game.K.start(0);mole.guess(0);mole.tray()");ck('[data-u=dr]');J("game.K.meta.up.dr")==1 and J("game.K.meta.co")==960 or fail.append('buying');ck('[data-c=lift]');J("game.K.meta.lift")==1 and J("mole.s.from")==1 or fail.append('lift');ck('[data-f="-1"]');J("mole.s.from")==0 or fail.append('start higher');ck('[data-f="1"]');ck('[data-c=dig]');J("mole.s.D.y")>=110 or fail.append('lift does not go down');note.append('bought, took the lift')
    J("mole.s.D.hp=1;mole.s.D.inv=0;game.robot=null");n=0
    while J("mole.s.ph")=='dig' and n<40:J("game.K.input.held.left=game.K.input.held.right=false;mole.s.D.pw=1;game.tick(60)");n+=1
    J("mole.s.D.over") in('broken','flat') or fail.append('never ends')
    J("game.tick(200)");g.wait_for_timeout(500);J("mole.rich({lift:8,mx:8});mole.to(8,85);mole.s.D.hp=99;game.robot={s:1,seed:4};game.tick(900);game.robot=null");g.wait_for_timeout(900);J("game.K.meta.won")==1 or fail.append('no ending');'sandwich' in g.inner_text('#end') or fail.append('ending text');note.append('reached the middle')
    J("game.K.start(0)");J("['guess','shop'].includes(mole.s.ph)") or fail.append('nothing after the ending');J("game.K.menu()");g.wait_for_timeout(60);g.click('text=What’s down there');g.wait_for_timeout(150);g.locator('#card [data-w]').first.click();g.wait_for_timeout(80);g.locator('#card .kbg').count()==1 or fail.append('no fact card');J("document.querySelector('#card').hidden=true")
