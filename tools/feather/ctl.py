# menus and controls: mouse, finger, keyboard. python3 ctl.py name=url=object ...
import sys
from playwright.sync_api import sync_playwright
G=[a.split('=',2) for a in sys.argv[1:]] or [('sunny','http://127.0.0.1:8162/','town'),('bone','http://127.0.0.1:8163/','fp'),('norefunds','http://127.0.0.1:8166/','nr')]
bad=0
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox','--mute-audio','--disable-gpu','--disable-software-rasterizer'])
    for n,u,o in G:
        for t,(w,h) in((0,(1366,768)),(1,(844,390)),(1,(390,844))):
            c=b.new_context(viewport={'width':w,'height':h},has_touch=bool(t),is_mobile=bool(t));g=c.new_page();er=[];g.on('pageerror',lambda e:er.append(str(e)[:120]));g.goto(u);g.wait_for_function(f'window.{o}',timeout=90000);g.wait_for_timeout(1500)
            m=lambda:g.evaluate(f'{o}.mode');R=[]
            def ck(name,want):
                global bad
                g.wait_for_timeout(380);v=m();ok=v==want;R.append(name if ok else f'!!{name}={v}');bad+=not ok
            if m()!='play':
                if t:g.tap('#menu .go')
                else:g.keyboard.press('Enter')
            g.wait_for_timeout(3500);ck('start','play')
            for i in range(5):
                (g.tap if t else g.click)('#pz');ck('button',"pause")
                if t:g.tap('#menu .go')
                else:(g.keyboard.press('Escape') if i%2 else g.keyboard.press('Enter'))
                ck('back','play')
            if not t:
                for k in('Escape','Escape','KeyP','KeyP'):g.keyboard.press(k);ck(k,'pause' if not k or m()=='pause' else m())
                if m()!='play':g.keyboard.press('Escape');g.wait_for_timeout(400)
                a=g.evaluate(f'[...Object.keys({o}.I.on)].filter(k=>{o}.I.on[k]).length');R.append('stuck keys '+str(a));bad+=a>0
            z=g.evaluate("""()=>[...document.querySelectorAll('#pz,.fx-b')].filter(e=>e.offsetWidth).map(e=>{const r=e.getBoundingClientRect(),q=document.elementFromPoint(r.x+r.width/2,r.y+r.height/2);return [e.id||e.className,Math.round(r.width),Math.round(r.height),e===q||e.contains(q),r.x>=0&&r.y>=0&&r.right<=innerWidth&&r.bottom<=innerHeight]})""")
            for q in z:
                if q[1]<44 or q[2]<44 or not q[3] or not q[4]:R.append('!!'+str(q));bad+=1
            R.append('buttons '+','.join(q[0].split('-')[-1] for q in z))
            g.screenshot(path=f'/tmp/ct_{n}_{w}.png');print(n,'touch' if t else 'pc',w,h,R,er,flush=True);bad+=len(er);c.close()
print('FAULTS',bad)
