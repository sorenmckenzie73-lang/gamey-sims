s=open('/home/claude/fac/passt.py').read();i=s.index("  # new engine");exec(s[:i]+'''
  c=b.new_context(viewport={'width':1280,'height':720},accept_downloads=True);g=c.new_page();er=[];g.on('pageerror',lambda e:er.append(str(e)[:300]));g.add_init_script("window.boneSkip=1");g.goto(U+'bone-to-pick.html');g.wait_for_function('!!window.bone',timeout=60000)
  g.add_style_tag(content='body>:not(main){display:none!important}#num,#menu,#hud,#hints,#say,#tags{display:none!important}#c{width:1280px!important;height:720px!important}')
  g.evaluate("""()=>{const S=bone.S,w=S.newRaid({raid:8,vil:{barracks:8,archeryrange:8,lumbermill:8,church:8},seed:5}),A=Math.PI;for(let i=0;i<22;i++){w.br=12;const a=A*(.22+.56*((i*7)%22)/22);S.play(w,['knight','barb','rogue','mage','knight'][i%5],Math.cos(a)*(10.2-(i%3)*.8),Math.sin(a)*(10.2-(i%3)*.8));}for(let i=0;i<75;i++){w.ev.length=0;S.step(w);}bone.go(8);bone.w=w;bone.layout();window.requestAnimationFrame=()=>0;window.__w=w;bone.V.s.children.forEach(o=>{});}""")
  g.wait_for_timeout(200);g.evaluate("""()=>{const V=bone.V,o=V.r.render.bind(V.r);V.r.setPixelRatio(1);V.r.setSize(1280,720,false);V.r.shadowMap.enabled=true;}""");g.wait_for_timeout(200)
  g.evaluate("bone.shot([4.6,6.6,14.6],[.2,.9,-.2],38)");g.wait_for_timeout(300);g.screenshot(path='/tmp/bc.png');b.close()
''')
