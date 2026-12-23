# contact sheet of the raw models, to learn their size and which way up they are
s=open('/home/claude/fac/passt.py').read();i=s.index("  # new engine");exec(s[:i]+'''
  c=b.new_context(viewport={'width':1200,'height':700});g=c.new_page();g.on('pageerror',lambda e:print(e));g.on('console',lambda m:m.type=='error' and print(m.text[:300]));g.goto(U+'lk.html');g.wait_for_function('!!window.ok',timeout=60000);g.wait_for_timeout(500);g.screenshot(path='/tmp/lk.png');b.close()
''')
