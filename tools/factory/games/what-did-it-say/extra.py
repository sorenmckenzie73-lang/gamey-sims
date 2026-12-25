# wrong thing held out, right thing, dragging, typing, saves half way, junk saves, page of words, notebook guesses, the sky, the goodbye, your pond
def extra(g,J,fail,note):
    tick=lambda n:J("n=>{game.tick(n)}",n);ck=lambda q:(g.locator(q).first.click(),g.wait_for_timeout(40));T="document.querySelector('#tray').innerText";S="wd.s"
    look=lambda:J("(()=>{for(let i=0;i<9;i++)game.cfg.draw(null,.1,{mode:'play',shake:0,hard:1})})()")
    def at(i):
        look()
        x,y=J("i=>wd.scr(wd.W().obs[i],.4*wd.W().obs[i].q)",i);b=g.locator('#c').bounding_box();return x+b['x'],y+b['y']
    def tap(i):x,y=at(i);g.mouse.click(x,y);g.wait_for_timeout(30);tick(2)
    J("game.K.meta.stars={};game.K.meta.pn={};game.K.meta.ink={};game.K.meta.ev={};game.K.menu();game.K.start(0)");tick(90);J(S+".D.k")=='give' or fail.append('not a give')
    J("game.K.start(1)");tick(60);R=J("wd.L[1].o.findIndex((o,i)=>{wd.s.sel=[i];const z=o;wd.s.sel=[];return JSON.stringify(wd.hear(wd.T(wd.L[1].m),wd.s.o,[]).g)==='['+i+']'})");n=J(S+".o.length");w=(R+1)%n
    tap(w);J(S+".sel.length")==1 or fail.append('tap does not pick');ck('[data-c=give]');J(S+".tries")==1 or fail.append('wrong not counted');tick(70);'pushed that back' in J(T) or fail.append('nothing said: '+J(T)[:60]);J("wd.S(wd.s.talk)")!=J("wd.L[1].m") or fail.append('did not name it')
    z=J("game.cfg.state()");J("z=>game.cfg.load(z)",z) or fail.append('cannot come back');J(S+".tries")==1 or fail.append('tries lost');[J("z=>game.cfg.load(z)",q) and fail.append(f'took a broken save {i}') for i,q in enumerate([None,{},{'i':99},dict(z,sel=None),dict(z,tok='zz'),dict(z,qi=9),dict(z,d=4),dict(z,qi=None)])];J("z=>game.cfg.load(z)",z);tick(30)
    x,y=at(R);J("wd.scr(wd.W().mo,1.2)");look();m=J("wd.scr(wd.W().mo,1.2)");g.mouse.move(x,y);g.mouse.down();g.mouse.move((x+m[0])/2,(y+m[1])/2,steps=4);tick(6);g.mouse.move(m[0]+20,m[1]+15,steps=4);tick(6);g.mouse.up();tick(3);J(S+".won")==1 or fail.append('dragging it over does not give it');tick(150);g.wait_for_timeout(1200);J("game.mode")=='end' or fail.append('no end');J("game.K.meta.stars[1]")==2 or fail.append(f'stars {J("game.K.meta.stars[1]")}');note.append('wrong, named, dragged the right one')
    g.click('#nxt');tick(60);J(S+".i")==2 or fail.append('next');g.keyboard.press('ArrowRight');tick(2);J(S+".sel.length")==1 or fail.append('arrows do not pick');g.keyboard.press('Enter');tick(3);J(S+".won||"+S+".tries")==1 or fail.append('enter does not hold it out')
    P=J("wd.L.findIndex(l=>l.k==='page')");J("i=>game.K.start(i)",P);tick(20);ks=J(S+".D.s")
    for i,k in enumerate(ks):ck(f'#tray [data-p="{i}"]');ck(f'#tray [data-v="{J("k=>wd.WORD[k]",ks[(i+1)%len(ks)])}"]')
    ck('[data-c=check]');'None of them are right' in J(T) or fail.append('page: '+J(T)[-90:]);tick(60);z=J("game.cfg.state()");J("z=>game.cfg.load(z)",z) or fail.append('page not kept')
    for i,k in enumerate(ks):ck(f'#tray [data-p="{i}"]');ck(f'#tray [data-v="{J("k=>wd.WORD[k]",k)}"]')
    ck('[data-c=check]');J(S+".won")==1 or fail.append('right page not taken');J("Object.keys(game.K.meta.ink).length")==len(ks) or fail.append('no ink');note.append('wrote a page of words')
    q=J("wd.L.findIndex(l=>l.k==='say'&&l.act!=='come'&&l.act!=='eat')");J("i=>{game.K.start(i);wd.skipd()}",q);tick(20);A=J("wd.T(wd.SAY[wd.s.D.goal])")
    ck(f'#tray [data-t="{A[0]["w"]}"]');len(J(S+".tok"))==1 or fail.append('sign not put down');ck('#tray [data-x="0"]');len(J(S+".tok"))==0 or fail.append('sign not taken out')
    for t in A:
        i=J("w=>wd.s.D.tiles.indexOf(w)",t['w']);g.keyboard.press(str(i+1));g.wait_for_timeout(30);tick(2)
        if t.get('n'):g.keyboard.press('-');g.wait_for_timeout(30);tick(2)
    z=J("game.cfg.state()");J("z=>game.cfg.load(z)",z);J("wd.S(wd.s.tok)")==J("wd.SAY[wd.s.D.goal]") or fail.append('typed: '+J("wd.S(wd.s.tok)"));g.keyboard.press('Enter');g.wait_for_timeout(30);tick(3);J(S+".won")==1 or fail.append('saying it did not work');note.append('typed a sentence')
    J("game.K.start(12)");tick(30);ck('[data-c=nb]');g.wait_for_timeout(80);g.locator('#card [data-w]').first.click();g.wait_for_timeout(80);'What' in g.inner_text('#card') or '“' in g.inner_text('#card') or fail.append('no sign card');J("document.querySelector('#card').hidden=true");J("game.K.cardOpen()") and fail.append('card stuck')
    for i in range(J("wd.L.length")):
        J("i=>{game.K.start(i);game.kitR={s:1,seed:i+1}}",i)
        for _ in range(40):
            J("game.cfg.robot(game.kitR)");tick(6)
            if J(S+".ph")=='done':break
        J(S+".ph")=='done' or fail.append(f'level {i} cannot be finished')
    g.wait_for_timeout(1300);'shoulders' in g.inner_text('#end') or fail.append('no ending');J("Object.keys(game.K.meta.ink).length")>=22 or fail.append(f'ink {J("Object.keys(game.K.meta.ink).length")}');note.append('all 43, to the ending')
    J("game.K.meta.stars[42]=1;game.K.menu()");g.wait_for_timeout(80);g.click('#menu >> text=Your pond');g.wait_for_timeout(80);tick(30);J(S+".D.k")=='talk' or fail.append('no pond of your own')
    for m in ('ap','yu eat st','yu com her','-gud','ho','la in bx q','yu look me'):J("m=>{wd.s.tok=wd.T(m);wd.sayit()}",m);tick(120)
    J("game.K.menu()");g.wait_for_timeout(60);g.click('text=Do real languages do this?');g.wait_for_timeout(80);'wals.info' in g.inner_text('#card') or fail.append('sources');J("document.querySelector('#card').hidden=true;game.K.start(0)")
