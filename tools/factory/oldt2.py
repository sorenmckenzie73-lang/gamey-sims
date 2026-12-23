s=open('passt.py').read();i=s.index("  # new engine");exec(s[:i]+'''
  T=[('ballista-bastion',"window.closeModal&&0"),('sky-courier',''),('marble-run',''),('gravity-slingshot','')]
  for slug,_ in [q for q in T if q[0][0] in 'b']:
    for vp,to in(({'width':1000,'height':562},False),({'width':844,'height':390},True)):
      c,g=ctx(vp,slug,57,to);g.goto(U+slug+'.html');g.wait_for_timeout(1500);tag=slug[:2]+('m' if to else 'd')
      # click through whatever starts play: visible buttons by common words
      for _ in range(7):
        b0=g.evaluate("""()=>{const v=[...document.querySelectorAll('button,a,[data-m],[data-l]')].filter(e=>e.offsetParent&&e.getBoundingClientRect().width>5);const want=[/^got it|ok$|close|let.s|start!?$|begin/i,/^(play|fly|campaign|start|continue|new)/i,/^(launch|drop|fire)/i];const m=document.querySelector('#modal:not(.hidden)');const P=m?v.filter(e=>m.contains(e)):v;for(const w of want){const e=P.find(e=>w.test(e.textContent.trim()));if(e){e.click();return e.textContent.trim().slice(0,30)}}const l=P.find(e=>/^1\\\\b/.test(e.textContent.trim())||e.dataset.m==='0');if(l){l.click();return 'level '+l.textContent.trim().slice(0,20)}if(m&&P[0]){P[0].click();return 'modal '+P[0].textContent.trim().slice(0,20)}return ''}""");print('   ',tag,b0);(slug[0]=='b' and not b0) and g.evaluate("BB.mode!=='battle'&&BB.startBattle(BB.LEVELS[0],{})")
        g.wait_for_timeout(600)
        if g.evaluate('GSPass.left<56.9&&GSPass.left<2.9'):break
      g.mouse.move(vp['width']*.4,vp['height']*.5)
      try:g.wait_for_function('GSPass.held',timeout=45000,polling=200)
      except Exception:print('  no hold',tag,g.evaluate('GSPass.left'))
      g.wait_for_timeout(300);g.screenshot(path=f'/tmp/o_{tag}.png');h=g.evaluate('GSPass.held')
      if h:
        g.keyboard.press('Tab');g.wait_for_timeout(50);g.keyboard.press('Tab');g.keyboard.type('GOODKEY-1234-1234');g.keyboard.press('Enter');g.wait_for_timeout(1200);h2=g.evaluate('GSPass.held')
      print(slug,tag,'held',h,'opened',h and not h2,'own',g.evaluate('GSPass.own'),g.er,flush=True);c.close()
  b.close()
''')
