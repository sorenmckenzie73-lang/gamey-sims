s=open('/home/claude/fac/passt.py').read();i=s.index("  # new engine");exec(s[:i]+'''
  c=b.new_context(viewport={'width':1280,'height':720},accept_downloads=True);g=c.new_page();er=[];g.on('pageerror',lambda e:er.append(str(e)[:300]));g.add_init_script("window.coinSkip=1");g.goto(U+'pocket-money.html');g.wait_for_function('!!window.coin',timeout=60000)
  g.add_style_tag(content='body>:not(main){display:none!important}#num,#menu,#hud,#hints,#say{display:none!important}');g.evaluate("coin.go(13);0");g.wait_for_timeout(500)
  g.evaluate("""()=>{const S=coin.S,w=coin.w,o={r:11};coin.V.r.setPixelRatio(1);coin.V.r.setSize(1280,720,false);coin.V.r.shadowMap.enabled=true;coin.hide();w.b=0;w.d=S.rack(S.BOARD[0]);w.who=0;w.x=1.1;S.shoot(w,-.27,-1,.95);for(let i=0;i<112;i++)S.phys(w);w.ev.length=0;coin.w=w;}""")
  g.evaluate("coin.shot([2.6,7.4,10.4],[0,.5,-1.6],38)");g.wait_for_timeout(300);g.screenshot(path='/tmp/cc.png');b.close()
''')
