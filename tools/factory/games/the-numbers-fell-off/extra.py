# click a house, drag the clock, next thing, notes, leave, take back, swap, wrong, right, saves, junk saves, keys, numbers, twins, the last night, odd things, just watching
def extra(g,J,fail,note):
    tick=lambda n:J("n=>{game.tick(n)}",n);ck=lambda q:(g.wait_for_timeout(460 if 'leave' in q else 0),g.locator(q).first.click(),g.wait_for_timeout(40));T="document.querySelector('#tray').innerText";S="nf.s"
    look=lambda:J("(()=>{for(let i=0;i<12;i++)game.cfg.draw(null,.1,{mode:'play',shake:0,hard:1})})()")
    def tap(h):
        look();r=J("h=>nf.rect(h)",h);b=g.locator('#c').bounding_box();g.mouse.click(b['x']+(r[0]+r[2])/2,b['y']+(r[1]+r[3])/2);g.wait_for_timeout(40);tick(2)
    shut=lambda:J("document.querySelector('#card').hidden=true")
    J("game.K.meta.stars={};game.K.meta.od={};game.K.meta.who={};game.K.meta.sd={};game.K.menu();game.K.start(0)");tick(3);'curtains' in g.inner_text('#card') or fail.append('no story');shut();tick(3)
    t=J(S+".t");tick(60);J(S+".t")>t+2 or fail.append('time does not go');tap(1);J(S+".foc")==1 or fail.append(f'tap does not go in {J(S+".foc")}')
    b=g.locator('.nfb').bounding_box();X=lambda t:b['x']+14+(b['width']-28)*t/300;y=b['y']+30;g.mouse.move(X(10),y);g.mouse.down();g.mouse.move(X(120),y+25,steps=4);g.mouse.move(X(40),y-20,steps=4);g.mouse.up();g.wait_for_timeout(40);abs(J(S+".t")-40)<8 or fail.append(f'clock does not drag {J(S+".t")}')
    tick(60);'trumpet' in J(T) or fail.append('not written down: '+J(T)[:200]);ck('[data-c=next]');tick(120);J(S+".t")>99 or fail.append(f'next thing {J(S+".t")}');tick(40);'Cooks' in J(T) or fail.append('second note')
    ck('[data-c=leave]');J(S+".put[0]")==1 or fail.append('not left');J(S+".sel")==1 or fail.append('next parcel not picked');ck('[data-p="0"]');ck('[data-c=leave]');J(S+".put[0]")==-1 or fail.append('not taken back');g.wait_for_timeout(460);g.keyboard.press('Enter');g.wait_for_timeout(30);tick(3);J(S+".put[0]")==1 or fail.append('enter does not leave it')
    g.keyboard.press('ArrowRight');g.wait_for_timeout(30);tick(3);J(S+".foc")==2 or fail.append('arrow');ck('[data-p="1"]');ck('[data-c=leave]');z=J("game.cfg.state()");J("z=>game.cfg.load(z)",z) or fail.append('cannot come back');J(S+".put")==[1,2] or fail.append('post lost')
    [J("z=>game.cfg.load(z)",q) and fail.append(f'took a broken save {i}') for i,q in enumerate([None,{},{'i':99},dict(z,t=None),dict(z,put=[1,1]),dict(z,put=[1]),dict(z,seen=None),dict(z,sel=9),dict(z,foc=99),dict(z,put=[None,2]),dict(z,seen=[1,2,3,4,5,6,7])])];J("z=>game.cfg.load(z)",z);tick(3)
    ck('[data-c=knock]');tick(260);J(S+".tries")==1 or fail.append('wrong not counted');J(S+".ok")==[1,0] or fail.append('right one not kept');'came back' in J(T) or fail.append('nothing said: '+J(T)[-90:]);tap(0);ck('[data-c=leave]');ck('[data-c=knock]');tick(420);g.wait_for_timeout(1300);J("game.mode")=='end' or fail.append('no end');J("game.K.meta.stars[0]")==2 or fail.append(f'stars {J("game.K.meta.stars[0]")}');'something odd' in g.inner_text('#end') or fail.append('no odd hint');note.append('clicked, dragged the clock, noted, wrong, right')
    J("game.K.start(1)");tick(3);'Not here' in (J("nf.go(0)") or J(T)) or fail.append('can leave post at a known house');J("nf.go(-1)");ck('[data-c=clue]');'row' in J(T) or fail.append('no clue');ck('[data-c=clue]');J(S+".foc")==4 or fail.append('second clue')
    J("game.K.start(0);nf.setT(130)");shut();look();c=J("(()=>{const p=nf.odd().position;return nf.scr(p.x,p.y+.3,p.z)})()");q=g.locator('#c').bounding_box();g.mouse.click(q['x']+c[0],q['y']+c[1]);g.wait_for_timeout(40);tick(2);J(S+".fo")==1 and J("game.K.meta.od[0]")==1 or fail.append('fox not spotted');'fox' in J(T) or fail.append('no fox words')
    N=J("nf.EV.length")
    for i in range(N):
        J("i=>{game.K.start(i);document.querySelector('#card').hidden=true;game.kitR={s:1,seed:i+1}}",i)
        for _ in range(60):
            J("game.cfg.robot(game.kitR)");tick(8)
            if J(S+".ph")=='done':break
        J(S+".ph")=='done' or fail.append(f'night {i} cannot be finished')
    g.wait_for_timeout(1300);'number 4' in g.inner_text('#end') or fail.append('no ending');J("Object.keys(game.K.meta.who).length")==29 or fail.append(f'people {J("Object.keys(game.K.meta.who).length")}');note.append(f'all {N} nights')
    J("game.K.meta.day=0;game.K.meta.nd=0;game.K.menu()");g.wait_for_timeout(60);g.click('text=A new street');g.wait_for_timeout(80);tick(5);J(S+".mk&&"+S+".mk.day")==1 or fail.append('no street for today');z=J("game.cfg.state()");J("z=>game.cfg.load(z)",z) or fail.append('new street not kept')
    for i in range(6):
        J("i=>{game.kitR={s:1,seed:i+3}}",i)
        for _ in range(60):
            J("game.cfg.robot(game.kitR)");tick(8)
            if J(S+".ph")=='done':break
        J(S+".ph")=='done' or fail.append('a new street cannot be finished');J("game.K.meta.nd")==i+1 or fail.append(f'streets {J("game.K.meta.nd")}');g.click('#card >> text=Another street');g.wait_for_timeout(60);tick(4);J(S+".ph")=='play' and not J("!!"+S+".mk.day") or fail.append('no other street')
    note.append('today and five more streets');J("game.K.meta.stars[0]=1;game.K.menu()");g.wait_for_timeout(80);g.click('text=People you know');g.wait_for_timeout(500);g.locator('#card .nfg img').count()==29 or fail.append('faces');shut();g.click('#menu >> text=Odd things');g.wait_for_timeout(80);'A fox' in g.inner_text('#card') or fail.append('odd list');shut();g.click('text=Streets with no numbers');g.wait_for_timeout(80);'Japan' in g.inner_text('#card') or fail.append('facts');shut()
    g.click('#menu >> text=Just watch');g.wait_for_timeout(100);tick(60);'Nothing to deliver' in J(T) or fail.append('no watching');w=J(S+".e.st");ck('[data-c=mv]');J(S+".e.st")!=w or fail.append('other street');tap(2);J(S+".foc")==2 or fail.append('watch close');J("game.K.start(0)");shut()
