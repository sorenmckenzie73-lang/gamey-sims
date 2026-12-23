s=open('passt.py').read();i=s.index("  # new engine");exec(s[:i]+'''
  import glob,os
  D=[('phone',390,844,1,1),('sideways',844,390,1,1),('tablet',820,1180,1,1),('touch laptop',1280,720,1,0),('computer',1280,720,0,0)]
  only=sys.argv[1:]
  SL=[os.path.basename(f)[:-5] for f in sorted(glob.glob('games/*.json'))]
  def mk(w,h,touch,mob,slug):
    c=b.new_context(viewport={'width':w,'height':h},has_touch=bool(touch),is_mobile=bool(mob));g=c.new_page();g.er=[];g.on('pageerror',lambda e:g.er.append(str(e)[:200]));g.add_init_script("window.zipKeep=1");cd=c.new_cdp_session(g);T=lambda t,p:cd.send('Input.dispatchTouchEvent',{'type':t,'touchPoints':[{'x':x,'y':y,'id':n} for n,(x,y) in enumerate(p)]});return c,g,T
  bad=0
  for slug in SL+['ring-out']:
    if only and slug not in only:continue
    out=[]
    for name,w,h,to,mob in D:
      c,g,T=mk(w,h,to,mob,slug)
      if name=='touch laptop':g.add_init_script("const mm=matchMedia.bind(window);window.matchMedia=q=>q.includes('coarse')?{matches:false,addEventListener(){}}:mm(q)")
      try:
        if slug!='ring-out':
          g.goto(U+slug+'.html');g.wait_for_function('window.zipUp');P=lambda:g.evaluate('[zipUp.b.x,zipUp.b.y,zipUp.b.z]')
          if to:
            q=g.evaluate("(()=>{const r=document.querySelector('#gob').getBoundingClientRect();return[r.x+r.width/2,r.y+r.height/2]})()");g.touchscreen.tap(*q)
          else:g.click('#gob')
          g.wait_for_timeout(500);vis=g.evaluate("[...document.querySelectorAll('#stick,#jump')].map(e=>{const r=e.getBoundingClientRect();return r.width>40&&r.left>=0&&r.top>=0&&r.right<=innerWidth&&r.bottom<=innerHeight})")
          a=P();best=0;up=0;
          run=g.evaluate("document.body.className")
          if to:
            sx,sy=w*.2,h*.7;T('touchStart',[(sx,sy)]);T('touchMove',[(sx+50,sy-50)])
          else:g.keyboard.down('KeyW');g.keyboard.down('KeyD')
          for k in range(8):g.wait_for_timeout(60);p=P();best=max(best,abs(p[0]-a[0])+abs(p[2]-a[2]))
          if to:T('touchEnd',[])
          else:g.keyboard.up('KeyW');g.keyboard.up('KeyD')
          nj=g.evaluate("document.body.classList.contains('nojump')||!!document.querySelector('.nojump')");
          g.keyboard.press('KeyR') if not to else g.evaluate("dispatchEvent(new KeyboardEvent('keydown',{code:'KeyR'}))");g.wait_for_timeout(700);y=P()[1]
          if to:
            r=g.evaluate("(()=>{const r=document.querySelector('#jump').getBoundingClientRect();return[r.x+r.width/2,r.y+r.height/2,r.width]})()");pt=(r[0],r[1]) if r[2]>5 else (w*.75,h*.6);T('touchStart',[pt])
          else:g.keyboard.down('Space')
          for k in range(8):g.wait_for_timeout(50);up=max(up,P()[1]-y)
          if to:T('touchEnd',[])
          good=best>.15 and (up>.25 or nj) and not g.er;out.append(f"{name}: {'ok' if good else 'FAIL'} move {best:.1f} jump {'-' if nj else round(up,1)}"+(f' stick,jump {vis}' if to else ''))
        else:
          g.goto(U);
          (g.tap if to else g.click)('#startBtn' if g.query_selector('#startBtn') else 'text=Start the game');g.wait_for_selector('#stage canvas',timeout=20000);g.wait_for_timeout(5500)
          if to:
            if name=='touch laptop':T('touchStart',[(w/2,h/2)]);T('touchEnd',[]);g.wait_for_timeout(200)
            r=g.evaluate("(()=>{const r=document.querySelector('.ro-stick').getBoundingClientRect();return[r.x+r.width/2,r.y+r.height/2,r.width]})()");T('touchStart',[(r[0],r[1])]);T('touchMove',[(r[0]+40,r[1])]);g.wait_for_timeout(150);nub=g.evaluate("document.querySelector('.ro-stick').firstChild.style.transform");T('touchEnd',[]);good=r[2]>60 and 'px' in nub;out.append(f"{name}: {'ok' if good and not g.er else 'FAIL'} stick {nub}")
          else:good=not g.er;out.append(f"{name}: {'ok' if good else 'FAIL'}")
        if not good:bad+=1;print(g.er)
        if slug in('soda-rising','rush-hour','ring-out','stickman-sprint'):g.screenshot(path=f"/tmp/d_{slug[:4]}_{name[:3]}.png")
      except Exception as e:bad+=1;out.append(name+': ERROR '+str(e)[:150])
      c.close()
    print(slug,'|',' | '.join(out),flush=True)
  print('bad',bad);b.close()
'''.replace("import glob,os","import glob,os,sys"))
