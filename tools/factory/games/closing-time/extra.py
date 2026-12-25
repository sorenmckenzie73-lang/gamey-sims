# typed by hand: notes kept, vague ones nudged, the list waits for morning, nothing typed leaves the device
def extra(g,J,fail,note):
    sent=[];g.on('request',lambda r:sent.append((r.url+' '+(r.post_data or ''))));J("window.kitNoAsk=0;game.K.meta.list=[];game.K.start(0)");g.wait_for_timeout(150)
    g.focus('#wt');g.keyboard.press('Escape');J("game.mode")=='pause' or fail.append('Esc in the writing box does not pause');J("game.K.act('resume')")
    def w(t):g.fill('#wt',t);g.keyboard.press('Enter');g.wait_for_timeout(80)
    w('Post the zebra parcel before work');J("inn.s.ask")==-1 or fail.append('nagged about a clear note');w('Bins');J("inn.s.ask")==1 or fail.append('no nudge for a vague note');w('Take the zebra ones out tonight')
    L=J("inn.s.L.map(q=>q.t)");L==['Post the zebra parcel before work','Bins: Take the zebra ones out tonight'] or fail.append('notes are wrong '+str(L));g.click('[data-c=lock]');J("game.tick(300)");g.wait_for_timeout(600);J("game.mode")=='end' or fail.append('did not lock up');t=g.inner_text('#endp');'screen away' in t or fail.append('does not send you to bed')
    J("game.K.meta.night-=1;0");J("game.K.start(0)");g.wait_for_timeout(100);J("inn.s.ph")=='am' or fail.append('no list in the morning');g.locator('.bk input').first.check();g.click('[data-c=out]');g.wait_for_timeout(700);'1 of 2' in g.inner_text('#endp') or fail.append('morning count wrong')
    any('zebra' in s.lower() for s in sent) and fail.append('what was typed left the device');note.append(f'written by hand, nudged once, list there in the morning, {len(sent)} requests seen and none carried the words');J("window.kitNoAsk=1;game.K.start(0)")
