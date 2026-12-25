# does it do what the studies did: sort the worry, make a plan or set a time, and bring it back at that time? played by hand
def extra(g,J,fail,note):
    sent=[];g.on('request',lambda r:sent.append(r.url+' '+(r.post_data or '')));J("window.kitNoAsk=0;game.K.meta.box=[];game.K.meta.fl=0;game.K.start(0)");g.wait_for_timeout(100)
    def w(t):g.fill('#wt',t);g.click('.bs .btn.go');g.wait_for_timeout(90)
    g.click('[data-c=worry]');w('zebra bill');J("lan.s.ph")=='can' or fail.append('does not ask if you can act');g.click('[data-c=no]');g.wait_for_timeout(60);g.click('[data-w="1"]');g.wait_for_timeout(60);d=J("lan.box()[0].d-Date.now()");3.4e6<d<3.7e6 or fail.append(f'wrong worry time {d}');note.append('worry kept for its time')
    g.click('[data-c=fly]');J("game.tick(1500)");J("lan.f.bumps")>0 or fail.append('flies itself without steering')
    b=g.locator('canvas').first.bounding_box();y0=J("lan.f.y");g.mouse.move(b['x']+b['width']*.8,b['y']+b['height']*.2);g.mouse.down();J("game.tick(70)");x=J("lan.f.x");g.mouse.up();x>1 or fail.append(f'pointer does not steer: {x}')
    J("game.robot={s:1,seed:3}");n=0
    while J("lan.s.ph")=='fly' and n<400:J("game.tick(300)");n+=1
    J("game.robot=null");g.wait_for_timeout(1500);J("game.K.meta.fl")==1 or fail.append('flight not counted');t=g.inner_text('#endp');'until' in t or fail.append('end does not say it can wait: '+t)
    J("(()=>{const n=Date.now;window.__n=n;Date.now=()=>n()+4e6;game.K.start(0)})()");g.wait_for_timeout(200);t=g.inner_text('#cardb') if J("game.K.cardOpen()") else '';('worry time' in t and 'zebra' in t) or fail.append('worry time never comes: '+t)
    if t:
        g.click('.bx [data-p]');g.fill('.pf input','ring them at ten');g.click('.pf button');g.wait_for_timeout(100);J("lan.box()[0].s")=='ring them at ten' or fail.append('plan not saved');g.click('.bx [data-b]');J("lan.box().length")==0 or fail.append('cannot let it go');g.locator('#card .col .btn').first.click();note.append('worry time comes round, plan made, let go')
    J("Date.now=window.__n;game.K.start(0)");g.wait_for_timeout(60);g.click('[data-c=worry]');w('I want to die');t=g.inner_text('#cardb') if J("game.K.cardOpen()") else '';'findahelpline' in t or fail.append('says nothing about real help');J("lan.box().length")==0 or fail.append('kept words it should not');note.append('points to real help when it is serious')
    J("game.K.cardOpen()") and g.locator('#card .col .btn').first.click()
    any('zebra' in q or 'want to die' in q for q in sent) and fail.append('what was typed left the device');J("window.kitNoAsk=1;game.K.start(0)")
