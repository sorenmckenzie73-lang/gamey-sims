# does it really make you breathe the way the studies did? measured from the presses, not from the plan. Then: a stretch on your own, a real held key, both questions, old saves.
def extra(g,J,fail,note):
    J("for(const k of['dn','n','pets','pearls','own','log','long'])delete game.K.meta[k];0")
    for mine in(3.6,4.5,7):
        r=J("""m=>{game.K.meta.len=0;game.K.meta.dn=0;game.K.start(0);const I=game.K.input,P=[];let h=false,t=0;while(game.mode==='play'&&t<900){const s=tide.s,w=s.ph==='find'?(t%m)<m*.4:tide.follow();I.held.a=w;if(w&&!h)P.push(t);h=w;game.tick(1);t+=1/60;}I.held.a=false;const d=P.slice(1).map((v,i)=>v-P[i]),e=d.slice(-8),b=d.slice(0,3);let j=0;for(let i=5;i<d.length;i++)j=Math.max(j,d[i]-d[i-1]);return{first:60/(b.reduce((a,c)=>a+c)/3),last:60/(e.reduce((a,c)=>a+c)/8),mins:t/60,jump:j,below7:d.reduce((a,c)=>a+(c>60/7?c:0),0)/60}}""",mine)
        note.append(f"came in at {r['first']:.1f}, left at {r['last']:.1f} breaths a minute, {r['below7']:.1f} min of {r['mins']:.1f} at under 7, biggest step {r['jump']:.2f} s")
        (5<=r['last']<=6.6) or fail.append('does not slow the player to 5 to 6.6');r['below7']>=3 or fail.append('too little time at the slow pace');r['jump']<.8 or fail.append('slows down too suddenly');r['mins']>=5 or fail.append('shorter than 5 minutes')
    J("game.K.start(0)");n=0
    while J("game.mode")=='play' and n<80:J("game.tick(300)");n+=1
    J("game.mode")=='end' or fail.append('just watching never ends');note.append('just watching works too')
    # the deep: three minutes with no pearls, breathing every 9 seconds. It should say 6.7, and be kept
    r=J("""()=>{game.K.meta.dn=35;game.K.start(0);const I=game.K.input;let t=0,solo=0;while(game.mode==='play'&&t<900){const s=tide.s,b=tide.P&&tide.P.L.filter(q=>q.t<=s.t).at(-1),o=b&&b.k==='o'&&s.ph==='go';if(o)solo+=1/60;I.held.a=s.ph==='find'?(t%4.5)<1.8:s.wait>0?s.wait<5:o?(t%9)<3.6:tide.follow();game.tick(1);t+=1/60;}I.held.a=false;return{solo,own:game.K.meta.own,dn:game.K.meta.dn,txt:document.querySelector('#endh').textContent}}""")
    r['solo']>165 or fail.append(f"too little time alone {r['solo']}");r['own'] and abs(r['own'][-1][0]-6.7)<.35 or fail.append(f"pace on your own is wrong {r['own']}");r['dn']==36 or fail.append('last dive not counted');g.wait_for_timeout(900);'whale' in g.inner_text('#endh') or fail.append('no ending');note.append(f"{r['solo']:.0f} s alone, measured {r['own'][-1][0]} a minute, the whale wakes")
    J("game.K.start(0)");J("tide.s.l")==36 or fail.append('nothing after the ending')
    # a real key, really held
    J("game.K.meta.dn=0;game.K.start(0)");a=J("tide.s.lv");g.keyboard.down('Space');J("a=>new Promise(r=>{const e=Date.now()+9000,f=()=>tide.s.lv>a+.12||Date.now()>e?r():setTimeout(f,60);f()})",a);b=J("tide.s.lv");g.keyboard.up('Space');g.wait_for_timeout(1500);c=J("tide.s.lv");(b>a+.1 and c<b) or fail.append(f'holding Space does nothing {a} {b} {c}');x=g.locator('#c').bounding_box();g.mouse.move(x['x']+x['width']/2,x['y']+x['height']*.6);g.mouse.down();g.wait_for_timeout(700);d=J("tide.s.lv");g.mouse.up();d>c or fail.append('holding the mouse does nothing');note.append('Space and mouse both rise and sink')
    # the question before and after: answered, kept once, shown honestly
    n0=J("game.K.meta.n");J("window.kitNoAsk=0;game.K.start(0)");g.locator('#tn').fill('7');g.locator('#card .btn').first.click()
    for _ in range(80):
        J("game.tick(300)")
        if J("game.K.cardOpen()"):break
    g.locator('#tn').fill('4');g.locator('#card .btn').first.click();g.wait_for_timeout(900);t=g.inner_text('#endp');J("window.kitNoAsk=1;0")
    ('7 out of 10 before and 4 now' in t and J("game.K.meta.n")==n0+1) or fail.append('before and after is wrong: '+t);note.append('before and after kept once')
    # a game saved in the old version still opens
    J("game.cfg.load({ph:'go',t:40,lv:.5,p0:5,at:[],hits:3,all:9,pearl:80,idle:0,free:false,times:[],min:5,before:null})") or fail.append('old save refused');J("game.K.start(0)")
