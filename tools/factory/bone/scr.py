s=open('/home/claude/fac/passt.py').read();i=s.index("  # new engine");exec(s[:i]+'''
  for nm,vp,to in (('d',{'width':1280,'height':720},False),('p',{'width':390,'height':844},True),('l',{'width':844,'height':390},True),('s',{'width':320,'height':568},True)):
    c=b.new_context(viewport=vp,has_touch=to,is_mobile=to);g=c.new_page();er=[];g.on('pageerror',lambda e:er.append(str(e)[:400]));g.add_init_script("window.boneSkip=1");g.goto(U+'bone-to-pick.html');g.wait_for_function('!!window.bone',timeout=90000)
    g.evaluate("()=>{const M=bone.M;for(let i=0;i<16;i++)M.st[i]=1+i%3;M.gold=940;for(const k in bone.S.HOUSE)M.vil[k]=4;bone.act('menu')}");g.wait_for_timeout(1500);g.screenshot(path=f'/tmp/z_{nm}0.png')
    g.locator('#tags button').nth(1).dispatch_event('click');g.wait_for_timeout(500);g.screenshot(path=f'/tmp/z_{nm}1.png');g.click('#bb');g.wait_for_timeout(300);g.click('#bld .x');g.click('#mp');g.wait_for_timeout(500);g.screenshot(path=f'/tmp/z_{nm}2.png');g.click('#map .x');g.click('text=How to play');g.wait_for_timeout(400);g.screenshot(path=f'/tmp/z_{nm}3.png');g.click('#howgo')
    g.evaluate("bone.go(7);bone.bot={s:1,seed:4};for(let i=0;i<900;i++)bone.tick(1/30);0");g.wait_for_timeout(1200);g.screenshot(path=f'/tmp/z_{nm}4.png');g.evaluate("for(let i=0;i<9000&&bone.mode==='raid';i++)bone.tick(1/30);0");g.wait_for_timeout(2300);g.screenshot(path=f'/tmp/z_{nm}5.png');print(nm,er,flush=True);c.close()
  b.close()
''')
