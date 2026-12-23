# every game: press Record, play, stop, and look at what came out.  python3 recd.py [slug ...]
import sys,subprocess,json,glob,os,time
s=open('/home/claude/fac/passt.py').read();i=s.index("  # new engine");s=s[:i].replace("A=['--use-gl","A=['--use-fake-ui-for-media-stream','--use-fake-device-for-media-stream','--auto-accept-this-tab-capture','--use-gl")
exec(s+'''
  c0=json.load(open('/home/claude/site/catalog.json'));al=[os.path.basename(f)[:-5] for f in sorted(glob.glob('/home/claude/site/g/*.json'))]+[g['slug'] for g in c0['games']]+['ring-out'];want=sys.argv[1:] or al;bad=0
  for n,slug in enumerate(want):
    ph=n%3==1;vp={'width':390,'height':844} if ph else {'width':1000,'height':600};t0=time.time()
    if ph and slug in('ballista-bastion','sky-courier','marble-run','gravity-slingshot'):vp={'width':844,'height':390}
    c=b.new_context(viewport=vp,has_touch=ph,is_mobile=ph,accept_downloads=True,permissions=['camera','microphone']);g=c.new_page();er=[];g.on('pageerror',lambda e:er.append(str(e)[:200]));g.add_init_script("window.zipKeep=1;for(const k of['swing','bone','blob','drive'])window[k+'Skip']=1")
    fail=[]
    try:
      g.goto(U+('index' if slug=='ring-out' else slug)+'.html');g.wait_for_timeout(2500);B=g.locator('button[aria-label^="Record a video"]')
      for q in ('text=/^Play$/','button:has-text("Endless Siege")','.lvl:not([disabled])','.level','[data-level]','[data-lv]','#gob','#start','#go','#play','.go.start','button.go','text=/^(Play|Start|Go)/i','text=/^(Got it|Land|Drive|Go|Start|Begin|Play|LET.S.*)$/i'):
        if B.count() and B.first.is_visible():break
        e=g.locator(q)
        for k in range(min(3,e.count())):
          if e.nth(k).is_visible():
            try:e.nth(k).click(timeout=6000)
            except Exception:pass
            break
        g.wait_for_timeout(900)
      g.wait_for_timeout(600)
      if not(B.count() and B.first.is_visible()):g.screenshot(path=f'/tmp/rc_{slug}_n.png');raise Exception('no button')
      g.screenshot(path=f'/tmp/rc_{slug}_a.png');B.first.click();g.wait_for_timeout(400)
      hd=g.evaluate('GSPass.held');mode='tall' if n%2 else 'wide' if n%4 else 'tab'
      # the panel is closed off from the page, so it is worked with the keyboard: focus starts on Start
      hd or fail.append('not frozen');g.keyboard.press('Shift+Tab');g.keyboard.press('Space') if n%5==0 else None;g.keyboard.press('Shift+Tab');g.keyboard.press('Space') if n%5==0 else None
      g.keyboard.press('Shift+Tab');[g.keyboard.press('ArrowDown') for _ in range(0 if mode=='tab' else 1 if mode=='wide' and not ph else 1 if ph else 2)] if not(ph and mode=='wide') else None
      for _ in range(3):g.keyboard.press('Tab')
      g.keyboard.press('Enter');g.wait_for_timeout(1200);SB=g.locator('button[aria-label="Stop recording"]')
      if not SB.count():g.screenshot(path=f'/tmp/rc_{slug}_x.png');raise Exception('did not start')
      g.evaluate('GSPass.held') and fail.append('still frozen');g.wait_for_timeout(3500);g.screenshot(path=f'/tmp/rc_{slug}_b.png');SB.first.click();g.wait_for_timeout(1500);g.screenshot(path=f'/tmp/rc_{slug}_c.png')
      with g.expect_download(timeout=8000) as d:g.keyboard.press('Enter')
      f=f'/tmp/rc_{slug}.mp4';d.value.save_as(f);o=subprocess.run(['ffprobe','-v','error','-show_entries','stream=codec_type,width,height','-of','csv=p=0',f],capture_output=True,text=True).stdout.split()
      v=subprocess.run(['ffmpeg','-i',f,'-af','volumedetect','-f','null','-'],capture_output=True,text=True).stderr;vol=[l.split('mean_volume:')[1].strip() for l in v.splitlines() if 'mean_volume' in l]
      fr=v.split('frame=')[-1].split()[0];subprocess.run(['ffmpeg','-v','error','-y','-sseof','-1','-i',f,'-frames:v','1',f'/tmp/rc_{slug}_v.png']);print(f"{slug:18}",'phone' if ph else 'computer',mode,d.value.suggested_filename,o,'frames',fr,'sound',vol,end=' ')
      if len(o)<2:fail.append('no sound or picture')
    except Exception as e:fail.append(str(e)[:120]);print(f'{slug:18}',end=' ')
    if er:fail+=er
    bad+=bool(fail);print('FAIL' if fail else 'ok',fail,f'[{time.time()-t0:.0f}s]',flush=True);c.close()
  print('failed',bad);b.close()
''')
