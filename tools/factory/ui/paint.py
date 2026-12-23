import base64,io,os
from playwright.sync_api import sync_playwright
from PIL import Image
O='/home/claude/site/img/ui';os.makedirs(O,exist_ok=True)
with sync_playwright() as p:
    b=p.chromium.launch();g=b.new_page();g.on('pageerror',lambda e:print(e));g.set_content('<body></body>');g.add_script_tag(path='/home/claude/fac/ui/paint.js');d=g.evaluate('paintAll()');b.close()
t=0
for k,v in d.items():
    im=Image.open(io.BytesIO(base64.b64decode(v.split(',')[1])));f=f'{O}/{k}.webp';im.save(f,quality=84,method=6);t+=os.path.getsize(f)
print(len(d),t//1024,'KB')
M=['wood','farm','road','candy','chalk','stone','ice','night','box'];S=Image.new('RGB',(9*300,900),'#3a2a55')
for i,m in enumerate(M):
    y=6
    for n,w in(('panel',290),('plate',240),('go',200),('gold',200),('btn',200),('paper',200)):
        im=Image.open(f'{O}/{m}-{n}.webp').convert('RGBA');im=im.resize((w,int(im.height*w/im.width)));S.paste(im,(i*300+(300-w)//2,y),im);y+=im.height+5
S.save('/tmp/ui.png')
