# does it teach the method the studies tested: a route, one odd picture a place, a gap, then recall? and does a real list work? played by hand
def extra(g,J,fail,note):
    sent=[];g.on('request',lambda r:sent.append(r.url+' '+(r.post_data or '')));J("window.kitNoAsk=0;Object.assign(game.K.meta,{chk:[],skipc:0,nt:0,last:null,best:{},tr:{}});game.K.start(0)");g.wait_for_timeout(120)
    t=g.inner_text('#cardb') if J("game.K.cardOpen()") else '';'Ten words' in t or fail.append('no before check offered: '+t);g.locator('#card .btn').first.click();g.wait_for_timeout(80);J("gho.s.ph")=='flash' or fail.append('check does not start');J("game.tick(1400)")
    if J("gho.s.ph")!='tap':fail.append('check stuck at '+J("gho.s.ph"))
    else:
        for w in J("gho.s.w.slice(0,3).concat(gho.s.w.slice(3).reverse())"):g.click(f'[data-tap="{w}"]');g.wait_for_timeout(25)
        g.wait_for_timeout(700);J("game.K.meta.chk[0][1]")==4 or fail.append('check scored wrong: '+str(J("game.K.meta.chk")));note.append('before check scored right')
    def night(right):
        J("game.K.start(0)");g.wait_for_timeout(80);g.click('[data-c=go]');n=J("gho.N.n")
        for i in range(n):
            g.locator('#tray [data-odd]').first.click();J("game.tick(80)");g.wait_for_timeout(20)
        J("gho.s.ph")=='sums' or fail.append('no gap before recall: '+J("gho.s.ph"))
        while J("gho.s.ph")=='sums':g.click('[data-sum="%d"]'%J("gho.N.sums[gho.s.q].v"));g.wait_for_timeout(20)
        J("document.querySelector('#tray').innerText.includes('What was at')") or fail.append('does not ask')
        for i in range(n):
            a=J("gho.W.answer");o=J("gho.N.opts[gho.W.at]");v=a if right else [q for q in o if q!=a][0];g.click(f'[data-pick="{v}"]');J("game.tick(110)");g.wait_for_timeout(20)
        g.wait_for_timeout(1000)
    night(False);J("game.K.meta.nt||0")==0 or fail.append('moves on with everything wrong');a=J("JSON.stringify(gho.N.list)");night(True);J("game.K.meta.nt")==1 or fail.append('perfect night not counted');a!=J("JSON.stringify(gho.N.list)") or fail.append('same list again after failing');note.append('all wrong stays, all right goes on, new list each try')
    # a day later
    J("game.K.meta.last.a=Date.now()-11*36e5;game.K.start(0)");g.wait_for_timeout(100);t=g.inner_text('#cardb') if J("game.K.cardOpen()") else '';'Last time' in t or fail.append('never checks a day later: '+t)
    if 'Last time' in t:
        g.locator('#card .btn').first.click();g.wait_for_timeout(60)
        while J("gho.s.ph")=='walk':g.click('[data-pick="%s"]'%J("gho.W.answer"));J("game.tick(110)");g.wait_for_timeout(20)
        g.wait_for_timeout(700);J("game.K.meta.next[0][0]")==4 or fail.append('day later not kept');note.append('asks for the same list a day later')
    # your own list
    J("game.K.menu()");g.click('text=Your own list');g.wait_for_timeout(80);g.locator('#card .btn').first.click();g.wait_for_timeout(80)
    for w in('zebra food','stamps','ring Nora'):g.fill('#wt',w);g.keyboard.press('Enter');g.wait_for_timeout(50)
    g.click('[data-c=walkown]');g.click('[data-c=go]')
    for i in range(3):g.locator('#tray [data-odd]').first.click();J("game.tick(80)");g.wait_for_timeout(20)
    while J("gho.s.ph")=='sums':g.click('[data-sum="%d"]'%J("gho.N.sums[gho.s.q].v"))
    'zebra food' in g.inner_text('#tray') or fail.append('own words not shown')
    while J("gho.s.ph")=='walk':g.click('[data-pick="%s"]'%J("gho.W.answer"));J("game.tick(110)");g.wait_for_timeout(20)
    g.wait_for_timeout(700);'got your list' in g.inner_text('#endh') or fail.append('own list does not finish');note.append('own list walked')
    any('zebra' in q for q in sent) and fail.append('what was typed left the device');J("window.kitNoAsk=1;game.K.start(0)")
