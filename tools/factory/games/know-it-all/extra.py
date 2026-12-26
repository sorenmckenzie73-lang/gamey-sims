# taps words, rings Maureen, isn't sure, pins, turns the dial, takes books, the morning, all night long, tonight's five, the books and pages, saves and broken saves
def extra(g,J,fail,note):
    tick=lambda n:J("n=>{game.tick(n)}",n);ck=lambda q:(g.locator(q).first.click(force=True),g.wait_for_timeout(40));T="document.querySelector('#tray').innerText";S="kia.s";shut=lambda:J("document.querySelector('#card').hidden=true");no=lambda c,m:c or fail.append(m)
    J("game.K.meta.stars={};game.K.meta.kn={};game.K.meta.lie={};game.K.menu();game.K.start(0)");shut();tick(120);no(J(S+".ph")=='ask','no question')
    J("document.querySelector('.kxb').classList.contains('in')") or fail.append('words never come');no(not g.locator('#tray [data-c=look]').count(),'Maureen on night 1');ck('#tray [data-i="0"]');no(J(S+".ph")=='said' and J(S+".log.length")==1 and J(S+".log[0].v")==2,'honey is wrong?');tick(150);no(J(S+".n")==1,'next one never comes')
    ck('#tray [data-i="1"]') if J("document.querySelector('.kxb').classList.contains('in')") else (tick(90),ck('#tray [data-i="1"]'));z=J("game.cfg.state()");
    J("game.K.start(4)");shut();tick(120);ck('[data-c=look]');no('Maureen' in g.inner_text('#card'),'no Maureen');no(J(S+".look")==1,'call not counted');shut();no(g.locator('[data-c=look]').is_disabled(),'can ring twice about one thing')
    J("game.K.start(8)");shut();tick(120);ck('[data-c=dunno]');no(J(S+".log[0].d")==1 and J(S+".log[0].v")==2,f'not sure is worth {J(S+".log")}')
    J("kia.to(12,0)");no(J(S+".ph")=='chat','no chat');ck('[data-c=cn]');ck('[data-p="1"]');no(J(S+".pin")==1,'no pin');ck('[data-c=cn]');ck('[data-c=cn]');no(g.locator('.kxl u').count()==1,'tape too long');ck('[data-c=cn]');tick(90);no(J("kia.parts().L.some(o=>o.ok)"),'pinned and still lost')
    J("kia.to(12,0)");[ck('[data-c=cn]') for _ in range(4)];tick(90);no(not J("kia.parts().L.some(o=>o.ok)"),'knows what it should have forgotten')
    J("kia.to(16,1)");tick(90);n1=J("kia.words().map(o=>o.w).join()");ck('[data-d="2"]');n2=J("kia.words().map(o=>o.w).join()");ck('[data-d="0"]');n0=J("kia.words().map(o=>o.w).join()");no(len(n0)<=len(n1)<len(n2),f'dial {n0} | {n1} | {n2}')
    J("game.K.start(24)");shut();no(g.locator('[data-c=open]').is_disabled(),'opens with no books');ck('[data-b=sea]');ck('[data-b=cake]');ck('[data-b=sky]');no(J(S+".books").__len__()==2,'three books');ck('[data-c=open]');tick(90);no(J(S+".ph")=='ask','shutters stuck');z=J("game.cfg.state()");no(J("z=>game.cfg.load(z)",z),'cannot come back')
    [J("z=>game.cfg.load(z)",q) and fail.append(f'took a broken save {i}') for i,q in enumerate([None,{},{'i':99},dict(z,i=-1),dict(z,log=None),dict(z,books=['x']),dict(z,n=99),dict(z,ph='zz'),dict(z,look=9),dict(z,log=[{}]),dict(z,ph='dawn'),dict(z,i=3,ph='shelf')])]
    J("kia.to(4,0,'dawn')");tick(40);no('Made up' in J(T) or 'True' in J(T),'no stamp');k=0
    while J("game.mode")=='play' and k<9:tick(40);J("document.querySelector('#tray [data-c=next]')?.click()");k+=1
    g.wait_for_timeout(500);no(J("game.mode")=='end','night never ends');note.append('tapped, rang, unsure, pinned, dialled, read, woke up')
    J("game.K.menu();kia.allnight()");shut();n=0
    while J("game.mode")=='play' and n<90:
        tick(30);J("(()=>{const s=kia.s;if(s.ph==='chat')kia.chatNext();else if(s.ph==='ask'){s.tp=999;kia.panel();const L=kia.words();kia.say(L.find(o=>!o.ok)||L[0]);}else if(s.ph==='tell'){s.t=1;kia.next();}})()");n+=1
    no(J("game.mode")=='end' and J(S+".bad")==3,f'three wrong and still going {J(S+".bad")}');g.wait_for_timeout(500)
    J("game.K.menu();kia.nightly()");shut();a=J(S+".ids.join()");J("game.K.menu();kia.nightly()");shut();no(J(S+".ids.join()")==a and J(S+".ids.length")==5,'tonight changes');J("game.K.menu();kia.book()");g.wait_for_timeout(60);no('made up' in g.inner_text('#card'),'no book');shut();J("kia.babble()");g.wait_for_timeout(60);t=g.inner_text('.ram');no(len(t)>20,'does not ramble');ck('#cardb [data-b=dog]');no(g.inner_text('.ram')!=t,'same ramble');shut();J("kia.real()");shut()
    J("game.K.start(27)");shut();J("kia.s.books=['plot','dog'];kia.openUp()")
