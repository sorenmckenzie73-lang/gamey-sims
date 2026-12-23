from playwright.sync_api import sync_playwright
import urllib.request
U='http://127.0.0.1:8899/';A=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']
def tok(u):return urllib.request.urlopen('http://127.0.0.1:9912/?u='+u).read().decode()
with sync_playwright() as p:
  b=p.chromium.launch(args=A)
  def person(u,vp=(1100,700)):
    c=b.new_context(viewport={'width':vp[0],'height':vp[1]});c.route('https://accounts.google.com/gsi/client',lambda r:r.fulfill(content_type='text/javascript',body="window.google={accounts:{id:{initialize(o){this.o=o},renderButton(d){const x=document.createElement('button');x.textContent='Sign in with Google';x.id='gb';x.onclick=()=>this.o.callback({credential:%r});d.append(x)}}}}"%tok(u)))
    c.er=[];c.on('page',lambda g:g.on('pageerror',lambda e:c.er.append(str(e)[:200])));return c
  def signin(c):
    g=c.new_page();g.goto(U+'account.html');g.click('#gb');g.wait_for_selector('#in:not([hidden])');return g
  ann=person('ann');g=ann.new_page();g.add_init_script("window.zipKeep=1;if(!sessionStorage.x){sessionStorage.x=1;localStorage.setItem('gs-min-moon-hop','58')}");g.goto(U+'moon-hop.html');g.wait_for_function('window.zipUp');g.click('#gob');g.evaluate('zipUp.auto=new zipUp.Bot(zipUp.V.w,1)');g.wait_for_function('GSPass.held',timeout=200000,polling=200);g.wait_for_timeout(500);g.screenshot(path='/tmp/u1.png');print('free minute froze',g.evaluate('GSPass.held'))
  a=ann.new_page();a.goto(U+'account.html');a.wait_for_selector('#gb');a.screenshot(path='/tmp/u2.png');a.click('#gb');a.wait_for_selector('#in:not([hidden])');print('signed in |',a.inner_text('#st'));a.fill('#k','AAAA-1111-2222-3333');a.click('#kf button');a.wait_for_function("document.querySelector('#st').textContent.includes('is on')");a.screenshot(path='/tmp/u3.png',full_page=True)
  g.wait_for_function('!GSPass.held',timeout=20000,polling=200);print('the frozen game carried on by itself',g.evaluate('GSPass.own'),ann.er)
  bob=person('bob');x=signin(bob);x.fill('#k','AAAA-1111-2222-3333');x.click('#kf button');x.wait_for_function("document.querySelector('#msg').textContent.includes('another')");print('friend sees:',x.inner_text('#msg'));x.screenshot(path='/tmp/u4.png')
  ann2=person('ann',(390,844));y=signin(ann2);print('phone, no key needed:',y.inner_text('#st'));y.screenshot(path='/tmp/u5.png',full_page=True)
  z=ann2.new_page();z.goto(U+'marble-run.html');z.wait_for_timeout(1200);print('old game open too',z.evaluate('GSPass.own'));z.set_viewport_size({'width':844,'height':390});z.click('#bPlay');z.wait_for_timeout(2500);
  g.bring_to_front();g.evaluate("zipUp.mode==='play'||document.querySelector('[data-a=resume]')?.click()")
  try:g.wait_for_function('GSPass.held',timeout=400000,polling=500);g.wait_for_timeout(400);g.screenshot(path='/tmp/u6.png');print('laptop stopped while phone plays')
  except Exception as e:print('NOT STOPPED',g.evaluate('[zipUp.mode,GSPass.own,GSPass.held]'))
  boss=person('boss');o=signin(boss);o.goto(U+'stats.html');o.wait_for_selector('.bars');o.wait_for_timeout(300);o.screenshot(path='/tmp/u7.png',full_page=True);print('owner numbers',o.inner_text('#tl').replace('\n',' '))
  x.goto(U+'stats.html');x.wait_for_timeout(800);print('friend on stats page:',x.inner_text('#msg'));print('errors',ann.er,bob.er,ann2.er,boss.er)
  for u in('','help.html','privacy.html','terms.html','game-pass.html'):x.goto(U+u);assert '{{' not in x.content(),u
  x.goto(U+'privacy.html');x.screenshot(path='/tmp/u8.png',full_page=True);b.close()
