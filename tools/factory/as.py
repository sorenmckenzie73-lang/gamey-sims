s=open('passt.py').read();i=s.index("  # new engine");exec(s[:i]+'''
  g=b.new_page();er=[];g.on('pageerror',lambda e:er.append(str(e)));g.goto(U+'characters.html');g.click('text=Play as Tonk');g.wait_for_timeout(600);print(g.url,g.evaluate("document.querySelector('input[name=hero]:checked').value"),er)
  g.goto(U+'games.html');g.click('.chips button:has-text("Fighting")');g.wait_for_timeout(200);print('fighting:',g.evaluate("[...document.querySelectorAll('.card')].filter(e=>!e.hidden).length"));g.goto(U+'help.html');print(g.inner_text('tbody tr:first-child'));b.close()
''')
