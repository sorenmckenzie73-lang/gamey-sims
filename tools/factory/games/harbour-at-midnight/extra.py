# opens, shuts, mends, paints, fetches; every night can be done and none wins itself; saves come back exactly; broken saves refused; fits four screens
def extra(g,_J,fail,note):
    J=lambda q:g.evaluate('()=>{'+q+'}')
    check=lambda n,ok,x='':ok or fail.append(f'{n} {x}')
    J("game.K.guide=null")
    J("GSPass.stop();window.kitNoAsk=1;hbr.to(0)")
    check('one hut open at the start',J("return hbr.S.huts.filter(h=>h.st==='open').length")==1)
    J("game.tick(5);hbr.hut(1);game.tick(10)");check('opening costs three',J("return hbr.S.coins")<=14 and J("return hbr.S.huts[1].st")=='warm')
    J("hbr.hut(1);for(let i=0;i<130;i++)game.tick(3)");check('open after five seconds',J("return hbr.S.huts[1].st")=='open')
    J("hbr.hut(1)");check('shuts',J("return hbr.S.huts[1].st")=='shut')
    J("hbr.hut(0)");check('not the last one',J("return hbr.S.huts[0].st")=='open')
    a=J("const z=JSON.parse(JSON.stringify(game.cfg.state()));window._k=[hbr.S.t,hbr.S.coins,hbr.S.done,hbr.S.lost,hbr.S.wait.length,hbr.S.huts.map(h=>h.st+h.q.length)].join();window._z=z;return _k")
    J("hbr.to(5)");ok=J("return game.cfg.load(_z)");b=J("return [hbr.S.t,hbr.S.coins,hbr.S.done,hbr.S.lost,hbr.S.wait.length,hbr.S.huts.map(h=>h.st+h.q.length)].join()")
    check('a saved night comes back exactly',ok and a==b,(a,b))
    check('bad saves refused',J("const z=()=>JSON.parse(JSON.stringify(_z));const t=[null,{},{...z(),i:99},{...z(),i:-1},{...z(),k:-4},{...z(),k:1e9},{...z(),log:[[1,'nope',0]]},{...z(),log:[[5,'hut',0],[2,'hut',0]]},{...z(),log:[[1,'hut',44]]},{...z(),log:'x'},{...z(),log:[[1,'shelf','gold']]}];return t.every(x=>game.cfg.load(x)===false)"))
    # every night: a sensible player gets through, a player who does nothing doesn't
    r=J("const o=[];for(let i=0;i<hbr.NT.length;i++){hbr.to(i);hbr.auto(.5);const w=hbr.good(hbr.S);o.push([i,w,hbr.S.lost]);}return o.filter(x=>!x[1])");check('all 28 nights can be done',not r,r)
    r=J("const o=[];for(let i=0;i<hbr.NT.length;i++){hbr.to(i);while(!hbr.S.over)game.tick(3);if(hbr.S.lost<=3&&hbr.painted(hbr.S))o.push(i);}return o");check('no night wins itself',not r,r)
    # the special tools
    J("hbr.to(16);hbr.shelf('milk')");check('fetching',J("return hbr.S.stock?.g")=='milk')
    J("hbr.shelf('coal')");check('one at a time',J("return hbr.S.stock?.g")=='milk')
    J("for(let i=0;i<70;i++)game.tick(3)");check('on the shelf',J("return hbr.S.shelf.join()")=='milk' and g.locator('.vqg.on').count()==1)
    J("hbr.to(20);document.querySelector('#tray [data-c=slow]').click()");check('barge lane',J("return !!hbr.S.slow") and g.locator('#tray [data-c=slow].go').count()==1)
    J("hbr.to(24);document.querySelector('#tray [data-c=pm]').click();hbr.hut(1)");check('painting',J("return hbr.S.huts[1].st")=='paint')
    J("document.querySelector('#tray [data-c=pm]').click()");check('stops painting',J("return hbr.s.pm")==0)
    J("hbr.to(1);document.querySelector('#tray [data-c=fast]').click()");check('quicker',J("return hbr.s.fast")==1)
    # losing
    J("hbr.to(3);for(let i=0;i<4000&&game.mode==='play';i++)game.tick(3)");g.wait_for_timeout(900);check('losing ends the night',J("return game.mode")=='end' or not J("return document.querySelector('#card').hidden"),J("return game.mode"))
    J("hbr.ever();hbr.auto(.5,300)");check('till dawn runs',J("return hbr.S.t")>=300 or J("return hbr.S.over"))
    J("hbr.day1()");check('tonight has a night',J("return hbr.S.all.length")>10)
    # a big press on every hut
    for w,h in((320,568),(390,844),(844,390),(1280,720)):
        g.set_viewport_size(dict(width=w,height=h));g.wait_for_timeout(350);J("hbr.to(27);document.querySelector('#card').hidden=true");g.wait_for_timeout(900)
        q=J("const T=[...document.querySelectorAll('#tray button')].map(b=>{const r=b.getBoundingClientRect();return b.scrollWidth<=b.clientWidth+1&&r.height>=41&&r.left>=0&&r.right<=innerWidth+.5&&r.bottom<=innerHeight+.5||b.textContent+[b.scrollWidth,b.clientWidth,r.height,r.bottom]});const H=[...document.querySelectorAll('#vqh button')].map(b=>{const r=b.getBoundingClientRect();return r.width>=36&&r.height>=100&&r.left>=-2&&r.right<=innerWidth+2||[r.left,r.width,r.height].map(Math.round).join()});return [T.filter(x=>x!==true),H.filter(x=>x!==true)]")
        check(f'fits {w}x{h}',not q[0] and not q[1],q)
        n=J("return hbr.S.huts.findIndex(h=>h.st==='shut')");bb=g.locator(f'#vqh [data-h="{n}"]').bounding_box();g.mouse.click(bb['x']+bb['width']/2,bb['y']+bb['height']*.6);g.wait_for_timeout(200);check(f'a tap opens it {w}',J(f"return hbr.S.huts[{n}].st")=='warm')
    for q in('hbr.book()','hbr.real()'):
        J(q);g.wait_for_timeout(200);check(q,not J("return document.querySelector('#card').hidden"))
