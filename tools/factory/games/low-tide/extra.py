# does playing it really make you breathe the way the studies did? measured from the presses, not from the plan
def extra(g,J,fail,note):
    for mine in(3.6,4.5,7):
        r=J("""m=>{game.K.meta.len=0;game.K.start(0);const I=game.K.input,P=[];let h=false,t=0;while(game.mode==='play'&&t<900){const s=tide.s,w=s.ph==='find'?(t%m)<m*.4:tide.follow();I.held.a=w;if(w&&!h)P.push(t);h=w;game.tick(1);t+=1/60;}I.held.a=false;const d=P.slice(1).map((v,i)=>v-P[i]),e=d.slice(-8),b=d.slice(0,3);let j=0;for(let i=5;i<d.length;i++)j=Math.max(j,d[i]-d[i-1]);return{first:60/(b.reduce((a,c)=>a+c)/3),last:60/(e.reduce((a,c)=>a+c)/8),mins:t/60,jump:j,below7:d.reduce((a,c)=>a+(c>60/7?c:0),0)/60}}""",mine)
        note.append(f"came in at {r['first']:.1f}, left at {r['last']:.1f} breaths a minute, {r['below7']:.1f} min of {r['mins']:.1f} at under 7, biggest step {r['jump']:.2f} s")
        (5<=r['last']<=6.6) or fail.append('does not slow the player to 5 to 6.6');r['below7']>=3 or fail.append('too little time at the slow pace');r['jump']<.8 or fail.append('slows down too suddenly');r['mins']>=5 or fail.append('shorter than 5 minutes')
    J("game.K.start(0)");n=0
    while J("game.mode")=='play' and n<80:J("game.tick(300)");n+=1
    J("game.mode")=='end' or fail.append('just watching never ends');note.append('just watching works too');J("game.K.start(0)")

    # the question before and after: answered, kept once, shown honestly
    n0=J("game.K.meta.n");J("window.kitNoAsk=0;game.K.start(0)");g.locator('#tn').fill('7');g.locator('#card .btn').first.click()
    for _ in range(80):
        J("game.tick(300)")
        if J("game.K.cardOpen()"):break
    g.locator('#tn').fill('4');g.locator('#card .btn').first.click();g.wait_for_timeout(900);t=g.inner_text('#endp');J("window.kitNoAsk=1;0")
    ('7 out of 10 before and 4 now' in t and J("game.K.meta.n")==n0+1) or fail.append('before and after is wrong: '+t);note.append('before and after kept once');J("game.K.start(0)")
