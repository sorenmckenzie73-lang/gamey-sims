# does it really teach? real clicks and keys: a wrong answer brings the word back, words fade when due, saying one fixes it, gaps grow, own words stay private
def extra(g,J,fail,note):
    sent=[];g.on('request',lambda r:sent.append(r.url+' '+(r.post_data or '')));J("window.kitNoAsk=0;for(const k in lol.W())delete lol.W()[k];Object.assign(game.K.meta,{dn:0,best:{},tr:{},on:0,revs:0,long:0});game.K.start(0)");g.wait_for_timeout(200)
    def skip():J("lol.s.hold=.01;for(let i=0;i<4;i++)game.tick(16)");g.wait_for_timeout(15)
    def good():
        t=J("lol.q.t")
        if t=='meet':g.click('[data-c=next]');return
        if t=='spell':
            for c in J("lol.q.es"):g.keyboard.type(c)
        elif t=='build':
            for w in J("lol.q.es.split(' ')"):g.locator('#tray .lt:not([disabled])').filter(has_text=__import__('re').compile('^'+__import__('re').escape(w)+'$')).first.click()
        elif t=='own':g.fill('#wt',J("lol.W()[lol.q.id].es"));g.keyboard.press('Enter')
        else:
            i=J("(()=>{const z=lol.q;for(let i=0;i<z.opts.length;i++)if(lol.right(z,z.opts[i]))return i})()");g.locator('#tray .cps button').nth(i).click()
        g.wait_for_timeout(15);J("lol.s.ok") or fail.append(f'right answer marked wrong: {t} '+str(J("JSON.stringify(lol.q)")));skip()
    J("lol.s.ph")=='ready' or fail.append('not ready');g.click('[data-c=go]');g.wait_for_timeout(60);J("lol.q.t")=='meet' or fail.append('first thing is not a new word')
    while J("lol.q.t")=='meet':good()
    # one wrong answer on purpose, with a click on the wrong button
    n=J("lol.Q.Q.length");bad=J("lol.q.id");t=J("lol.q.t")
    i=J("(()=>{const z=lol.q;for(let i=0;i<z.opts.length;i++)if(!lol.right(z,z.opts[i]))return i})()");g.locator('#tray .cps button').nth(i).click();g.wait_for_timeout(30)
    J("lol.Q.Q.length")==n+1 or fail.append('missed word does not come back');'fb' in g.inner_html('#tray') or fail.append('right answer not shown after a miss');skip()
    k=0
    while J("game.mode")=='play' and k<70:good();k+=1
    g.wait_for_timeout(1000);J("game.mode")=='end' or fail.append('day does not end');J("game.K.meta.dn")==1 or fail.append('day not counted')
    J("lol.W()[%r].b"%bad)==0 or fail.append('missed word not due soon');ok=J("Object.keys(lol.W()).filter(k=>lol.W()[k].b>=1).length");ok>=4 or fail.append('known words not moved on');note.append(f'played day 1 by clicks and keys, {ok} words kept, the missed one comes back')
    J("game.K.menu()");g.wait_for_timeout(100);g.keyboard.press('Escape') if J("game.K.cardOpen()") else None
    # make them all due: the island fades, and bringing them back makes them solid with a longer gap
    J("game.K.cardOpen()&&(document.querySelector('#card').hidden=true);for(const k in lol.W()){lol.W()[k].due=Date.now()-1000;lol.W()[k].b=1}");b=J("JSON.stringify(Object.keys(lol.W()).length)");g.click('text=Your words');g.wait_for_timeout(80);'fading' in g.inner_text('#cardb') or fail.append('fading words not listed');g.locator('#card .btn').first.click();g.wait_for_timeout(120);J("!!lol.Q.rev") or fail.append('review does not start');g.click('[data-c=go]');k=0
    while J("game.mode")=='play' and k<40:good();k+=1
    g.wait_for_timeout(1000);J("Object.values(lol.W()).every(w=>w.due>Date.now()+2*864e5)") or fail.append('gap did not grow after bringing words back');note.append('faded words brought back, next gap is 3 days')
    # own word
    J("game.K.menu()");g.wait_for_timeout(80);g.click('text=Keep your own word');g.wait_for_timeout(100);g.fill('#wt','Quetzalito');g.fill('#wp','my bird');g.click('.wf .btn.go');g.wait_for_timeout(80);J("lol.W().x1.es")=='Quetzalito' or fail.append('own word not kept');J("lol.W().x1.due=1;0");J("window.kitNoAsk=1;game.K.start(0);0");J("game.K.menu()");g.wait_for_timeout(80);g.click('text=Your words');g.wait_for_timeout(80);g.locator('#card .btn').first.click();g.wait_for_timeout(120);g.click('[data-c=go]');g.wait_for_timeout(60);J("lol.q.t")=='own' or fail.append('own word never asked');g.wait_for_timeout(60);g.fill('#wt','quetzalito');g.keyboard.press('Enter');g.wait_for_timeout(40);J("lol.s.ok") or fail.append('own word marked wrong');note.append('own word asked back')
    J("window.sp=[];speechSynthesis.speak=u=>sp.push(u.text);lol.say('Quetzalito',true);sp.length")==0 or fail.append('own word sent to an online voice')
    any('quetzal' in q.lower() for q in sent) and fail.append('own word left the device');J("game.K.start(0)")
    # every kind of question, answered with real clicks
    J("lol.seed(36,0)");seen=[]
    for t,l in(('tap',4),('count',14),('act',19),('where',25),('spell',12),('build',33),('say',28)):
        if J(f"lol.to({l},q=>q.t==='{t}')")<0:
            if J(f"(()=>{{for(let l=0;l<36;l++)if(lol.to(l,q=>q.t==='{t}')>=0)return l;return -1}})()")<0:fail.append('no '+t);continue
        g.wait_for_timeout(60);good();seen.append(t)
    note.append('real clicks on '+', '.join(seen));J("game.K.start(0)")
