# played by really clicking: build a plate, feed, copy an old one, take one off, call five, get one wrong, hint, lose, come back half way
def extra(g,J,fail,note):
    T="game.tick(130)";ck=lambda q:(g.click(q),g.wait_for_timeout(25))
    J("window.kitNoAsk=1;Object.assign(game.K.meta,{dn:0,best:{},tr:{},fed:0,no:0});game.K.menu();game.K.start(0)");g.wait_for_timeout(200);ck('[data-c=go]');g.wait_for_timeout(700)
    ck('[data-k=c1]');ck('[data-k=k1]');J("din.key(din.s.pl)")=='Fb+' or fail.append('wrong snack '+J("din.key(din.s.pl)"));ck('[data-k=sz]');ck('[data-k=k2]');ck('[data-k=k3]');J("din.s.pl.length")==3 or fail.append('three on a plate');g.locator('[data-k=k0]').is_disabled() or fail.append('can overfill')
    ck('[data-r="1"]');J("din.key(din.s.pl)")=='Fb+ Sb-' or fail.append('take off broken');b=g.locator('#c').bounding_box();X,Y=J("din.scr(-.53,1.75,1.55)");g.mouse.click(b['x']+X,b['y']+Y);g.wait_for_timeout(40);J("din.s.pl.length")==1 or fail.append('tapping a snack on the table does nothing')
    ck('[data-c=feed]');J(T);J("din.s.h.length")==2 and not J("din.s.h[1].y") or fail.append('blue sock should be spat out');g.locator('.pky .n [data-h]').count()==1 or fail.append('not on the spat out list')
    ck('.pky .y [data-h="0"]');J("din.key(din.s.pl)")=='Ar+ Ar+' or fail.append('copy broken');ck('[data-c=feed]');J("!din.s.an") or fail.append('same plate twice counted');ck('[data-r="1"]');g.keyboard.press('Space');g.wait_for_timeout(40);J(T);J("din.s.h[2].y") or fail.append('one red apple refused')
    ck('[data-c=know]');J("din.s.ph")=='exam' or fail.append('no exam')
    for i in range(5):y=J("din.Q.f(din.s.ex[din.s.ei])");ck(f'[data-y="{1 if y else 0}"]');J(T);g.wait_for_timeout(30)
    g.wait_for_timeout(1100);J("game.mode")=='end' or fail.append('no end');J("game.K.meta.best[0]")==3 or fail.append('should be 3 stars');'red' in g.inner_text('#end') or fail.append('secret not told');note.append('one secret by mouse')
    J("din.seed(36);din.to(18)");ck('[data-c=go]');sec=J("din.Q.t")
    for k in('k0','k1'):ck(f'[data-k={k}]');ck('[data-c=feed]');J(T);g.wait_for_timeout(30)
    for n in range(3):
        ck('[data-c=know]');z=J("game.cfg.state()");J("z=>game.cfg.load(z)",z) or fail.append('cannot come back in the exam');y=J("din.Q.f(din.s.ex[din.s.ei])");ck(f'[data-y="{0 if y else 1}"]');J(T);g.wait_for_timeout(40)
        if n==0:ck('[data-c=hint]');g.locator('.phn').count()==1 or fail.append('no hint')
    g.wait_for_timeout(1000);J("game.mode")=='end' or fail.append('three wrong does not end');sec in g.inner_text('#end') and fail.append('tells the secret after losing');'she' in g.inner_text('#end').lower() or fail.append('the Duchess is a she');note.append('hint, three wrong, secret kept')
    J("din.to(8);din.plate([{k:0,c:0,b:1}]);din.feed();game.tick(30)");z=J("game.cfg.state()");J("z=>game.cfg.load(z)",z) or fail.append('cannot come back mid bite');J("din.s.pl.length")==1 or fail.append('lost the plate');note.append('came back mid bite')
    # fed up to the limit you can still call it
    J("din.to(35);for(let i=0;i<14;i++){din.s.h.push({p:[{k:i%4,c:(i>>2)%4,b:i>7?1:0}],y:true})}din.tray()");g.locator('[data-c=know]').is_enabled() or fail.append('stuck when full');J("din.know()");all(J("din.s.ex.map(p=>din.Q.f(p))")) or fail.append('last one should eat everything')
    J("game.K.start(0)");J("din.s.l")==36 or fail.append('nothing after the ending')
