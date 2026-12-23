import sys
s=open('/home/claude/fac/passt.py').read();i=s.index("  # new engine");exec(s[:i]+'''
  FF="""([t,s])=>{const S=plot.S,w=S.newFarm(3),m={};while(w.t<t*60){const a=S.think(w,s,m);w.ev.length=0;S.step(w,a[0],a[1]);}plot.w=w;plot.keep();return[w.t,w.g,w.coins|0,w.h.length]}"""
  for nm,vp,to in (('d',(1280,720),False),('p',(390,844),True)):
    c=b.new_context(viewport={'width':vp[0],'height':vp[1]},has_touch=to,is_mobile=to);g=c.new_page();er=[];g.on('pageerror',lambda e:er.append(str(e)[:400]));g.on('console',lambda m:m.type=='error' and 'workers.dev' not in m.text and 'ERR_' not in m.text and er.append(m.text[:500]));g.add_init_script("window.plotSkip=1");g.goto(U+'plot-twist.html')
    try:g.wait_for_function('!!window.plot',timeout=60000)
    except Exception:print(er);raise
    g.wait_for_timeout(1500);g.screenshot(path=f'/tmp/q_{nm}_m.png');g.evaluate("plot.go();0")
    for n,t in enumerate((.12,2,9,30)):
      r=g.evaluate(FF,[t,.8]);g.evaluate("plot.bot={s:1,seed:3};0");g.wait_for_timeout(4500);g.screenshot(path=f'/tmp/q_{nm}_{n}.png');print(nm,r,flush=True)
    print(er,g.evaluate("[plot.mode,plot.q,plot.V.r.info.render.calls,plot.V.r.info.render.triangles]"),flush=True);c.close()
  b.close()
''')
