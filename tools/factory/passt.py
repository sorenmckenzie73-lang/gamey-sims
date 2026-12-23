import json,re
s=open('e2e.py').read().split("PLAY=")[0];exec(s.replace("sl=sys.argv[1:]","sl=['x']"))
A=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--autoplay-policy=no-user-gesture-required']
LIC='''{"success":true,"uses":0,"purchase":{"email":"a@b.c","refunded":false}}'''
OV="()=>{const d=[...document.querySelectorAll('body>div')].find(x=>x.style.length===0&&!x.id&&!x.className&&x.getBoundingClientRect().height===0||x.matches(':not([id]):not([class])')&&x.shadowRoot!==undefined);return GSPass.held}"
with sync_playwright() as p:
  b=p.chromium.launch(args=A)
  def ctx(vp,slug,sec=52,touch=False):
    c=b.new_context(viewport=vp,has_touch=touch,is_mobile=touch,device_scale_factor=1);c.route('https://api.gumroad.com/**',lambda r:r.fulfill(status=200,content_type='application/json',headers={'access-control-allow-origin':'*'},body=LIC if 'GOODKEY' in (r.request.post_data or '') else '{"success":false}'))
    g=c.new_page();g.er=[];g.on('pageerror',lambda e:g.er.append(str(e)[:200]));g.add_init_script(f"window.zipKeep=1;if(!sessionStorage.x){{sessionStorage.x=1;localStorage.setItem('gs-min-{slug}','{sec}')}}");return c,g
  # new engine: play, freeze, bad key, reload, carry on, good key, resumes on the same spot
  c,g=ctx({'width':1000,'height':562},'windy-rooftops');g.goto(U+'windy-rooftops.html');g.wait_for_function('window.zipUp');g.click('#gob');g.evaluate('zipUp.auto=new zipUp.Bot(zipUp.V.w,1)');g.wait_for_timeout(2500);g.screenshot(path='/tmp/p1.png')
  g.wait_for_function('GSPass.held',timeout=180000,polling=100);g.wait_for_timeout(400);a=g.evaluate('[zipUp.b.x,zipUp.b.y,zipUp.b.z,zipUp.b.on?1:0,zipUp.b.vy]');g.wait_for_timeout(1500);a2=g.evaluate('[zipUp.b.x,zipUp.b.y,zipUp.b.z]');print('frozen',a,'still',a[:3]==a2);g.screenshot(path='/tmp/p2.png')
  g.keyboard.press('Space');print('keys blocked',g.evaluate('zipUp.b.jump'))
  g.keyboard.type('');g.mouse.click(400,470)
  def key(k):
    # shadow is closed: drive it with the keyboard from the focused button
    g.evaluate("0")
  g.reload();g.wait_for_function('window.zipUp');g.wait_for_timeout(300);print('menu',g.inner_text('#cont'),'|',g.inner_text('#gob'),'|',g.inner_text('#own'));g.screenshot(path='/tmp/p3.png')
  g.click('#cont');s=g.evaluate('[zipUp.b.x,zipUp.b.y,zipUp.b.z]');print('resumed at same place',max(abs(x-y) for x,y in zip(s,a[:3]))<1.5,s,a[:3]);g.wait_for_function('GSPass.held',timeout=180000,polling=100);g.wait_for_timeout(300)
  # tab to the key box
  g.keyboard.press('Tab');g.keyboard.type('WRONGKEY-1234');g.keyboard.press('Enter');g.wait_for_timeout(500);g.screenshot(path='/tmp/p4.png');print('still locked',g.evaluate('GSPass.held'))
  for _ in range(20):g.keyboard.press('Backspace')
  a=g.evaluate('[zipUp.b.x,zipUp.b.y,zipUp.b.z]');g.keyboard.type('GOODKEY-1234-1234');g.keyboard.press('Enter');g.wait_for_function('!GSPass.held',timeout=5000,polling=100);s=g.evaluate('[zipUp.b.x,zipUp.b.y,zipUp.b.z]');print('unlocked, moved by',round(sum((x-y)**2 for x,y in zip(s,a))**.5,2),'own',g.evaluate('GSPass.own'));g.wait_for_timeout(700);print('mode',g.evaluate('zipUp.mode'),g.er);g.screenshot(path='/tmp/p5.png')
  g.goto(U+'moon-hop.html');g.wait_for_function('window.zipUp');g.wait_for_timeout(300);print('other game open too:',g.evaluate('GSPass.own'));c.close()
  c,g=ctx({'width':390,'height':844},'evolve-island',56,True);g.goto(U+'evolve-island.html');g.wait_for_function('window.zipUp');g.wait_for_timeout(500);g.screenshot(path='/tmp/m1.png');g.tap('#gob');g.evaluate('zipUp.auto=new zipUp.Bot(zipUp.V.w,1)');g.wait_for_timeout(2000);g.screenshot(path='/tmp/m2.png');g.wait_for_function('GSPass.held',timeout=180000,polling=100);g.wait_for_timeout(300);g.screenshot(path='/tmp/m3.png');print('phone',g.er);c.close()
  b.close()
