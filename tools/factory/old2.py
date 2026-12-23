s=open('passt.py').read();i=s.index("  # new engine");exec(s[:i]+'''
  def go(slug,w,h,to):
    c=b.new_context(viewport={'width':w,'height':h},has_touch=to,is_mobile=to);g=c.new_page();g.er=[];g.on('pageerror',lambda e:g.er.append(str(e)[:200]));cd=c.new_cdp_session(g);T=lambda t,p:cd.send('Input.dispatchTouchEvent',{'type':t,'touchPoints':[{'x':x,'y':y,'id':n} for n,(x,y) in enumerate(p)]});g.goto(U+slug+'.html');g.wait_for_timeout(1000);return c,g,T
  tx=lambda g,q:g.inner_text(q)
  for w,h in((844,390),(820,1180)):
    k=f'{w}x{h}'
    c,g,T=go('gravity-slingshot',w,h,True);g.screenshot(path=f'/tmp/z_gr_{w}_m.png');g.tap('#bPlay');g.wait_for_timeout(700);a=tx(g,'#aimBox');T('touchStart',[(w*.4,h*.5)]);T('touchMove',[(w*.3,h*.55)]);T('touchEnd',[]);g.wait_for_timeout(200);a2=tx(g,'#aimBox');g.tap('#aR');g.wait_for_timeout(150);a3=tx(g,'#aimBox');g.screenshot(path=f'/tmp/z_gr_{w}.png');g.tap('#launch',force=True);g.wait_for_timeout(900);print('gravity',k,'drag aims',a!=a2,'arrow button',a2!=a3,'launch',tx(g,'#launch'),tx(g,'#hRight'),g.er,flush=True);c.close()
    c,g,T=go('marble-run',w,h,True);g.screenshot(path=f'/tmp/z_ma_{w}_m.png');g.tap('#bPlay');g.wait_for_timeout(600);r=g.evaluate("(()=>{const r=document.querySelector('.pc').getBoundingClientRect();return[r.x+r.width/2,r.y+r.height/2]})()");n0=g.evaluate("document.querySelector('.pc').className");T('touchStart',[tuple(r)]);
    for f in(.3,.6,1):T('touchMove',[(r[0]+(w*.45-r[0])*f,r[1]+(h*.5-r[1])*f)]);g.wait_for_timeout(40)
    T('touchEnd',[]);g.wait_for_timeout(300);n1=g.evaluate("document.querySelector('.pc').className");g.screenshot(path=f'/tmp/z_ma_{w}.png');g.tap('#dropBtn',force=True);g.wait_for_timeout(800);print('marble',k,'piece placed',n0,'->',n1,'drop says',tx(g,'#dropBtn'),g.er,flush=True);c.close()
    c,g,T=go('sky-courier',w,h,True);g.tap('#bFly');g.wait_for_timeout(500);g.tap('#tOk',force=True);g.wait_for_timeout(300);r=g.evaluate("(()=>{const r=document.querySelector('#stick').getBoundingClientRect();return[r.x+r.width/2,r.y+r.height/2]})()");alt=lambda:tx(g,'#hud').split()[:8];a=alt();T('touchStart',[tuple(r)]);T('touchMove',[(r[0],r[1]-55)]);g.wait_for_timeout(1500);a2=alt();g.screenshot(path=f'/tmp/z_sk_{w}.png');T('touchEnd',[]);print('sky',k,a,'->',a2,g.er,flush=True);c.close()
    c,g,T=go('ballista-bastion',w,h,True);g.evaluate("document.querySelector('#modal button')?.click();BB.startBattle(BB.LEVELS[0],{})");g.wait_for_timeout(600);T('touchStart',[(w*.5,h*.45)]);T('touchMove',[(w*.42,h*.55)]);T('touchMove',[(w*.35,h*.62)]);g.wait_for_timeout(200);g.screenshot(path=f'/tmp/z_ba_{w}.png');T('touchEnd',[]);g.wait_for_timeout(300);print('ballista',k,'coach now:',tx(g,'body')[:260].replace(chr(10),' '),g.er,flush=True);c.close()
  # phone turned upright mid-game: everything waits
  for slug,st in(('sky-courier','#bFly'),('marble-run','#bPlay'),('gravity-slingshot','#bPlay')):
    c,g,T=go(slug,844,390,True);g.tap(st);g.wait_for_timeout(500)
    if slug[0]=='s':g.tap('#tOk',force=True)
    g.wait_for_timeout(1500);g.set_viewport_size({'width':390,'height':844});g.wait_for_timeout(400);l=g.evaluate('GSPass.left');h1=g.evaluate('GSPass.held');g.wait_for_timeout(2000);l2=g.evaluate('GSPass.left');g.set_viewport_size({'width':844,'height':390});g.wait_for_timeout(1200);print('turn',slug,'paused',h1,'clock lost',round(l-l2,2),'back on',not g.evaluate('GSPass.held'),'clock runs',g.evaluate('GSPass.left')<l2,g.er,flush=True);c.close()
  b.close()
''')
