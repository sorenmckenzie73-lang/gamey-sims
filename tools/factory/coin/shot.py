s=open('/home/claude/fac/passt.py').read();i=s.index("  # new engine");exec(s[:i]+'''
  for nm,vp,to in (('d',(1366,633),False),('p',(390,844),True),('l',(844,390),True)):
    c=b.new_context(viewport={'width':vp[0],'height':vp[1]},has_touch=to,is_mobile=to);g=c.new_page();er=[];g.on('pageerror',lambda e:er.append(str(e)[:400]));g.on('console',lambda m:m.type=='error' and 'workers.dev' not in m.text and 'ERR_' not in m.text and er.append(m.text[:500]));g.add_init_script("window.coinSkip=1");g.goto(U+'pocket-money.html')
    try:g.wait_for_function('!!window.coin',timeout=60000)
    except Exception:print(er);g.screenshot(path='/tmp/c_err.png');raise
    g.wait_for_timeout(1200);g.screenshot(path=f'/tmp/c_{nm}0.png');g.evaluate("coin.M.cash=300;coin.go(0);0");g.wait_for_timeout(3000);x,y=vp[0]*.5,vp[1]*.5;g.mouse.move(x,y);g.mouse.down();g.mouse.move(x-20,y+vp[1]*.2,steps=4);g.wait_for_timeout(500);g.screenshot(path=f'/tmp/c_{nm}1.png');g.mouse.up();g.wait_for_timeout(1300);g.screenshot(path=f'/tmp/c_{nm}2.png')
    g.evaluate("coin.go(12);coin.bot={s:.9,all:0};0");g.wait_for_timeout(6000);g.screenshot(path=f'/tmp/c_{nm}3.png');g.evaluate("coin.bot=null;coin.act('menu');coin.act('map')");g.wait_for_timeout(400);g.screenshot(path=f'/tmp/c_{nm}4.png');g.evaluate("coin.act('menu');coin.act('shop')");g.wait_for_timeout(400);g.screenshot(path=f'/tmp/c_{nm}5.png');g.evaluate("coin.act('menu');coin.act('tricks')");g.wait_for_timeout(400);g.screenshot(path=f'/tmp/c_{nm}6.png');g.evaluate("coin.trick(2)");g.wait_for_timeout(2600);g.screenshot(path=f'/tmp/c_{nm}7.png');print(nm,er,g.evaluate("[coin.q,coin.V.r.info.render.triangles,coin.V.r.info.render.calls]"),flush=True);c.close()
  b.close()
''')
