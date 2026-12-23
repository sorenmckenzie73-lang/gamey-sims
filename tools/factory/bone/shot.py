s=open('/home/claude/fac/passt.py').read();i=s.index("  # new engine");exec(s[:i]+'''
  FF="""([r,t])=>{const S=bone.S,lv=Math.min(8,Math.floor(r*.36)+1),w=S.newRaid({raid:r,vil:{castle:3,barracks:lv,archeryrange:lv,lumbermill:lv,church:lv,tavern:3,blacksmith:3},seed:3}),m={r:{r:4}},C=S.CARDS.filter(c=>S.has(c,Math.max(r,7)));while(w.t<t&&!w.done){S.think(w,1,m,C);w.ev.length=0;S.step(w);}w.done='';bone.w=w;bone.layout();return[w.t,w.pct,w.u.length]}"""
  for nm,vp,to in (('d',{'width':1280,'height':720},False),('p',{'width':390,'height':844},True)):
    c=b.new_context(viewport=vp,has_touch=to,is_mobile=to);g=c.new_page();er=[];g.on('pageerror',lambda e:er.append(str(e)[:400]));g.on('console',lambda m:m.type=='error' and er.append(m.text[:500]));g.add_init_script("window.boneSkip=1;localStorage.setItem('gs-bone-to-pick-q','0')");g.goto(U+'bone-to-pick.html')
    try:g.wait_for_function('!!window.bone',timeout=90000)
    except Exception:print(er);g.screenshot(path='/tmp/s_err.png');raise
    g.wait_for_timeout(3000);g.screenshot(path=f'/tmp/k_{nm}_m.png')
    g.evaluate("for(let i=0;i<9;i++)bone.M.st[i]=2;bone.go(0);0")
    for n,a in enumerate([(2,22),(8,45),(14,60),(22,70)]):
      g.evaluate(FF,list(a));g.wait_for_timeout(2600);g.screenshot(path=f'/tmp/k_{nm}_{n}.png')
    print(nm,er,g.evaluate("[bone.mode,bone.q,bone.V.r.info.render.calls,bone.V.r.info.render.triangles]"),flush=True);c.close()
  b.close()
''')
