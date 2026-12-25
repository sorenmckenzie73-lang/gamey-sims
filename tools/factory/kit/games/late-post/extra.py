# is it really typing? real key presses, slips noticed, missed keys brought back, speed measured right, and own words kept private
def extra(g,J,fail,note):
    sent=[];g.on('request',lambda r:sent.append(r.url+' '+(r.post_data or '')));J("window.kitNoAsk=0;Object.assign(game.K.meta,{rn:0,best:{},tr:{},err:{},chk:[],skip:0,own:''});game.K.start(0)");g.wait_for_timeout(100)
    def T(t,d=0):
        for c in t:
            g.keyboard.press('Space' if c==' ' else 'Shift+'+c if c.isupper() else c) if d==0 else g.keyboard.type(c)
    t=g.inner_text('#cardb') if J("game.K.cardOpen()") else '';'How fast' in t or fail.append('no before check offered');g.locator('#card .btn').first.click();g.wait_for_timeout(120);J("lat.s.ph")=='check' or fail.append('check does not start')
    # 50 words a minute, on the game's own clock
    n=J("lat.Y.text.length")
    for i in range(n):
        g.keyboard.type(J("lat.Y.c"));J("game.tick(14)")
        if J("!lat.Y||lat.Y.over"):break
    g.wait_for_timeout(1100);w=J("game.K.meta.chk[0]&&game.K.meta.chk[0][1]");w and 40<w<60 or fail.append(f'speed measured wrong: {w}');note.append(f'typed a real paragraph, measured {w} words a minute')
    J("game.K.start(0)");g.wait_for_timeout(80);J("game.K.cardOpen()") and g.locator('#card .btn').last.click();g.click('[data-c=go]');g.wait_for_timeout(100)
    c=J("lat.Y.c");g.keyboard.type('z');J("lat.Y.i")==0 or fail.append('wrong key goes through');J("lat.Y.err")==1 or fail.append('slip not counted');g.keyboard.type(c);J("lat.Y.i")==1 or fail.append('right key ignored');note.append('wrong key waits, right key goes')
    # p and m must type, not pause or mute; Esc must pause; typing goes on after a click away
    m0=J("game.K.meta.sound");g.keyboard.type('pm');(J("game.mode")=='play' and J("game.K.meta.sound")==m0) or fail.append('p or m does something else');g.keyboard.press('Escape');g.wait_for_timeout(60);J("game.mode")=='pause' or fail.append('Esc does not pause');g.locator('#pause .btn').first.click();g.wait_for_timeout(120);J("document.activeElement.blur()");i=J("lat.Y.i");g.keyboard.type(J("lat.Y.c"));J("lat.Y.i")==i+1 or fail.append('typing lost after clicking away')
    while not J("lat.Y.over"):g.keyboard.type(J("lat.Y.c"))
    g.wait_for_timeout(1100);J("game.K.meta.rn")==1 or fail.append('run not counted: '+str(J("lat.Y.acc()")));J("Object.keys(game.K.meta.err).length")>1 or fail.append('missed keys not kept')
    # mashing must not pass
    J("game.K.start(0)");g.wait_for_timeout(60);J("game.K.cardOpen()") and g.locator('#card .btn').last.click();g.click('[data-c=go]');J("for(let k=0;k<9000&&!lat.Y.over;k++)lat.type('dkfj '[k%5])");g.wait_for_timeout(1100);J("game.K.meta.rn")==1 or fail.append('mashing passes');note.append('mashing does not pass')
    J("game.K.menu()");g.click('text=Your own words');g.wait_for_timeout(100);g.fill('#wt','Zebra crossing, please – “now”.');g.click('.lp .btn.go');g.wait_for_timeout(80);J("lat.Y.text")=='Zebra crossing, please - "now".' or fail.append('own words wrong: '+J("lat.Y.text"));g.click('[data-c=go]');g.wait_for_timeout(80);g.keyboard.type('Zebra crossing, please - "now".');g.wait_for_timeout(1100);J("game.mode")=='end' or fail.append('own words do not finish');note.append('own words typed')
    any('zebra' in q.lower() for q in sent) and fail.append('what was typed left the device');J("window.kitNoAsk=1;game.K.start(0)")
