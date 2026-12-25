# does it hold a real thing for 25 hours and ask again, like the study, and do the sellers' tricks get called out? played by hand
def extra(g,J,fail,note):
    sent=[];g.on('request',lambda r:sent.append(r.url+' '+(r.post_data or '')));J("window.kitNoAsk=0;game.K.meta.hold=[];game.K.meta.hist=[];game.K.meta.kept=0;game.K.meta.asked=0;game.K.meta.day=0;game.K.start(0)");g.wait_for_timeout(100)
    g.click('[data-c=yes]');g.fill('#wt','zebra lamp');g.fill('#wp','40');g.click('.bs .btn.go');g.wait_for_timeout(80);g.locator('#tn').fill('8');g.locator('#card .btn').first.click();g.wait_for_timeout(80);g.fill('#wt','the desk lamp, last night');g.click('.bs .btn.go');g.wait_for_timeout(80);J("game.K.meta.hold.length")==1 or fail.append('real thing not kept')
    J("dra.s.ph")=='ready' or fail.append('does not go on to the fair')
    # a day by hand: buy everything must not give 3 stars
    g.click('[data-c=go]');g.wait_for_timeout(60);n=0
    while J("dra.s.ph")=='fair' and n<40:
        n+=1
        if J("!dra.D.over&&dra.D.can()"):g.click('[data-c=buy]')
        elif J("!dra.D.over"):g.click('[data-c=leave]')
        J("game.tick(70)");g.wait_for_timeout(30)
    g.wait_for_timeout(1100);J("game.mode")=='end' or fail.append('the day never ends');(J("game.K.meta.best[0]||0")<3) or fail.append('buying everything wins');note.append('buying everything does not win')
    # 24 hours: must not ask. 25 hours: must
    J("game.K.meta.asked=Date.now();game.K.meta.hold[0].a=Date.now()-24*36e5;game.K.start(0)");g.wait_for_timeout(80);J("game.K.cardOpen()") and fail.append('asks before 25 hours');J("game.K.meta.hold[0].a=Date.now()-25.1*36e5;game.K.start(0)");g.wait_for_timeout(80);t=g.inner_text('#cardb') if J("game.K.cardOpen()") else '';'zebra lamp' in t or fail.append('never asks again: '+t)
    if t:
        g.locator('#tn').fill('3');g.locator('#card .btn').first.click();g.wait_for_timeout(80);t=g.inner_text('#cardb');('8 to 3' in t and 'desk lamp' in t) or fail.append('does not show the change: '+t);g.locator('#card .btn').first.click();J("game.K.meta.kept")==40 or fail.append('not counted');note.append('real thing held 25 hours, asked again, 8 down to 3, 40 kept')
    # the keys
    g.click('[data-c=go]');a=J("dra.D.at");g.keyboard.press('ArrowLeft');J("game.tick(40)");J("dra.D.at")==a+1 or fail.append('left key does not leave');g.keyboard.press('ArrowDown');J("game.tick(40)");J("dra.D.held.length")==1 or fail.append('down key does not hold')
    any('zebra' in q for q in sent) and fail.append('what was typed left the device');J("window.kitNoAsk=1;game.K.start(0)")
