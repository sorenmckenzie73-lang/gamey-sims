cp /home/claude/fac/ui/skin-old.css /home/claude/site/css/; cd /home/claude/site && node tools/build.mjs >/dev/null
cat > /tmp/old.py <<'P'
s=open('/home/claude/fac/passt.py').read();i=s.index("  # new engine");exec(s[:i]+"""
  T={'ballista-bastion':['#bHow','#bShop','#bCamp'],'sky-courier':['#bHow','#bHangar','#bFly'],'marble-run':['#bHelp','#bLevels','#bPlay'],'gravity-slingshot':['#bHelp','#bLevels','#bPlay']}
  for sl,B in T.items():
   for nm,vp in (('d',(1366,633)),('l',(844,390)),('p',(390,844))):
    c=b.new_context(viewport={'width':vp[0],'height':vp[1]},has_touch=nm!='d',is_mobile=nm!='d')
    for k,x in enumerate([None]+(B if nm!='p' else [])):
      g=c.new_page();g.on('pageerror',lambda e:print(sl,str(e)[:200]));g.goto(U+sl+'.html');g.wait_for_timeout(1300);g.evaluate("document.querySelectorAll('#modal:not(.hidden) button').forEach(e=>/got it|ok|close|back/i.test(e.textContent)&&e.click())");g.wait_for_timeout(200)
      if x:g.evaluate("([x])=>document.querySelector(x).click()",[x]);g.wait_for_timeout(700)
      g.screenshot(path=f'/tmp/o_{sl}_{nm}{k}.png');g.close()
  b.close()
""")
P
cd /home/claude/fac; python3 /tmp/old.py 2>&1 | grep -v "proxy\|allowed\|Allowed"; cd /tmp
montage $(for s in ballista-bastion sky-courier marble-run gravity-slingshot; do echo o_${s}_d{0,1,2,3}.png; done) -tile 4x -geometry 680x+3+3 od.jpg
montage $(for s in ballista-bastion sky-courier marble-run gravity-slingshot; do echo o_${s}_l{0,1,2,3}.png; done) -tile 4x -geometry 560x+3+3 ol.jpg
