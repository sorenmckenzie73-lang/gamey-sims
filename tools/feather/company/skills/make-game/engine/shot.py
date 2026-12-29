import sys
from playwright.sync_api import sync_playwright
# url out w h js...  (each js then a wait and a picture)
u,o,w,h=sys.argv[1],sys.argv[2],int(sys.argv[3]),int(sys.argv[4]);touch=w<950
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox','--mute-audio','--disable-gpu','--disable-software-rasterizer']);c=b.new_context(viewport={'width':w,'height':h},has_touch=touch,is_mobile=touch,device_scale_factor=1);g=c.new_page();er=[];g.on('pageerror',lambda e:er.append(str(e)[:300]))
    g.goto(u);g.wait_for_function("window.town||window.fp||window.nr",timeout=30000);g.wait_for_timeout(1200)
    for i,j in enumerate(sys.argv[5:]):
        t=1800
        if '@' in j[:6]:t,j=j.split('@',1);t=int(t)
        r=g.evaluate(j);g.wait_for_timeout(t);g.screenshot(path=f'{o}{i}.png');print(i,r)
    print('ERR',er[:4]);b.close()
