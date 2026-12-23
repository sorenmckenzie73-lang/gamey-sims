# menu, pause/how screens of every game, three sizes
import sys
s=open('/home/claude/fac/passt.py').read();i=s.index("  # new engine");exec(s[:i]+'''
  for slug in sys.argv[2:]:
    for nm,vp in (('d',(1366,633)),('p',(390,844)),('l',(844,390))):
      if nm not in sys.argv[1]:continue
      c=b.new_context(viewport={'width':vp[0],'height':vp[1]},has_touch=nm!='d',is_mobile=nm!='d');g=c.new_page();g.on('pageerror',lambda e:print(slug,str(e)[:200]));g.goto(U+slug+'.html');g.wait_for_selector('#menu:not([hidden])',timeout=90000);g.wait_for_timeout(900);g.screenshot(path=f'/tmp/u_{slug}_{nm}0.png');g.evaluate("(document.querySelector('#menu [data-a=how]')).click()");g.wait_for_timeout(350);g.screenshot(path=f'/tmp/u_{slug}_{nm}1.png')
      g.evaluate("document.querySelector('#how').hidden=true;document.querySelector('#menu').hidden=true;document.querySelector('#pause').hidden=false;const c=document.querySelector('#ctl');c&&(c.hidden=false)");g.wait_for_timeout(200);g.screenshot(path=f'/tmp/u_{slug}_{nm}2.png');c.close()
  b.close()
''')
