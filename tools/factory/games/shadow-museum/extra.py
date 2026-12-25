# built by really clicking squares, one floor at a time; wrong blocks shown; fakes and guards by clicks; every room can be finished; stuck players get help
def extra(g,J,fail,note):
    J("window.kitNoAsk=1;Object.assign(game.K.meta,{dn:0,best:{},tr:{},log:{},built:0});game.K.menu();game.K.start(0)");g.wait_for_timeout(200);g.click('[data-c=go]');g.wait_for_timeout(1600);b=g.locator('#c').bounding_box()
    def cell(x,z):X,Y=J(f"mus.scr({x},{z})");g.mouse.click(b['x']+X,b['y']+Y);g.wait_for_timeout(40)
    # a wrong square counts as wrong, clicking again takes it out
    w=J("(()=>{const z=mus.q;for(let x=0;x<z.N;x++)for(let k=0;k<z.N;k++)if(!z.F[0][x]||!z.S[0][k])return[x,k]})()")
    if w:cell(*w);J("mus.s.B.length")==1 or fail.append('click does not place');cell(*w);J("mus.s.B.length")==0 or fail.append('click again does not remove')
    y=0
    for a in sorted(J("mus.q.A"),key=lambda v:v[1]):
        while y<a[1]:g.click('[data-c=up]');g.wait_for_timeout(30);y+=1
        cell(a[0],a[2])
        if J("mus.s.ph")=='ask' and not J(f"mus.s.B.some(q=>q.join()==='{a[0]},{a[1]},{a[2]}')"):fail.append(f'square {a} went somewhere else')
    J("mus.s.ph")=='res' or fail.append('right statue not noticed');'fewer' in g.inner_text('#tray') or fail.append('fewest not praised');g.click('[data-c=next]');g.wait_for_timeout(1000);J("game.mode")=='end' and J("game.K.meta.best[0]")==3 or fail.append('perfect statue not 3 stars');note.append('built a statue by clicking squares and floors')
    # keyboard only
    J("game.K.start(0);mus.start1();mus.tray()");g.keyboard.press('ArrowRight');g.keyboard.press('ArrowDown');g.wait_for_timeout(80);g.keyboard.press('Space');g.wait_for_timeout(80);J("mus.s.B.join()")=='1,0,1' or fail.append('keys do not build: '+str(J("mus.s.B.join()")));g.keyboard.press('e');g.wait_for_timeout(80);J("mus.s.y")==1 or fail.append('E does not go up')
    # help finishes any statue, even a messy one, and costs a star
    J("mus.seed(36);mus.to(28);for(let i=0;i<5;i++)mus.tap(i,i)");k=0
    while J("mus.s.ph")=='ask' and k<60:g.click('[data-c=hint]');k+=1
    J("mus.s.ph")=='res' and J("mus.s.m.g")<3 or fail.append(f'help does not finish it {k}');note.append('help finishes a messy statue')
    # fakes and guards, one right, one wrong, by button and by clicking the thing itself
    for l,t in((10,'turn'),(22,'peek')):
        J(f"mus.to({l})");g.wait_for_timeout(1500);J("mus.q.t")==t or fail.append('wrong room');a=J("mus.q.ans");g.click(f'#tray [data-i="{a}"]');g.wait_for_timeout(60);J("mus.s.m.ok") or fail.append(t+' right marked wrong');g.click('[data-c=next]');g.wait_for_timeout(60);a=J("mus.q.ans");g.click(f'#tray [data-i="{(a+1)%4}"]');g.wait_for_timeout(60);J("mus.s.m.ok") and fail.append(t+' wrong marked right')
    note.append('fakes and photos judged right')
    J("mus.to(10)");J("for(let i=0;i<5;i++){mus.choose((mus.q.ans+1)%mus.q.O.length);mus.next()}");g.wait_for_timeout(900);J("game.K.meta.best[10]")==3 or fail.append('old stars lost');J("game.K.menu()");g.wait_for_timeout(50);g.click('text=getting sharper');g.wait_for_timeout(80);'right so far' in g.inner_text('#card') or fail.append('no numbers');J("document.querySelector('#card').hidden=true;mus.seed(36);game.K.start(0)");J("mus.s.l")==36 or fail.append('nothing after the ending')
