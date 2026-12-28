# the pictures for the quiz games that don't talk: Fluent emoji (MIT), drawn big from the vector files. python3 gen_pics.py FLUENT_REPO
import subprocess,os,glob,re,json,asyncio,base64,sys,io
from PIL import Image,ImageOps
import numpy as np
R=sys.argv[1];OUT='/home/claude/calm/site/img/big/';SV='/home/claude/calm/site/img/svg/';os.makedirs(OUT,exist_ok=True);os.makedirs(SV,exist_ok=True)
k=lambda n:re.sub(r'[^a-z0-9]+','-',n.lower()).strip('-')
P={};grp=''
for l in open('data/pics.txt'):
    l=l.strip()
    if l[0]=='#': grp=l[1:];continue
    for x in l.split('|'):
        a,_,b=x.partition('=');P[a]=[b or a,grp]
for f in('data/joins.txt','data/extra.txt'):
    if os.path.exists(f):
        for l in open(f):
            q=l.strip().split('|')
            for n in(q[1:3] if 'joins' in f else q):P.setdefault(n,[n,''])
subprocess.run(['git','-C',R,'sparse-checkout','set']+['assets/'+n for n in P],check=True)
from playwright.async_api import async_playwright
async def go():
    D={}
    async with async_playwright() as p:
        b=await p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox']);g=await b.new_page(viewport={'width':640,'height':640})
        for n,(lab,gr) in P.items():
            f=(glob.glob(f'{R}/assets/{n}/Color/*.svg') or glob.glob(f'{R}/assets/{n}/Default/Color/*.svg'))
            if not f: print('no svg',n);continue
            s=open(f[0]).read();o=OUT+k(n)+'.webp'
            if not os.path.exists(o):
                await g.set_content(f'<body style="margin:0;background:transparent"><img width=640 height=640 src="data:image/svg+xml;base64,{base64.b64encode(s.encode()).decode()}">');await g.wait_for_timeout(60)
                Image.open(io.BytesIO(await g.screenshot(omit_background=True))).save(o,quality=88)
            im=Image.open(o).convert('RGBA');A=np.asarray(im.resize((80,80))).astype(float);al=A[...,3]/255
            if gr: open(SV+k(n)+'.svg','w').write(s)
            fl=np.abs(A-A[:,::-1]).mean()
            # a spot worth zooming in on: solid, with something going on
            L=A[...,:3].mean(2)*al;gy,gx=np.gradient(L);e=np.hypot(gx,gy);best=[];w=11
            for y in range(w,80-w,3):
                for x in range(w,80-w,3):
                    c=al[y-w:y+w,x-w:x+w].mean()
                    if c>.93: best.append((e[y-w:y+w,x-w:x+w].mean(),x/80,y/80))
            best.sort(reverse=True);fo=[[round(q[1],2),round(q[2],2)] for q in best[:1]]
            ys,xs=np.where(al>.2);D[k(n)]=[lab,gr,round(fl,1),fo[0] if fo else None,[int(v) for v in(A[al>.5][:,:3].mean(0))],[round(xs.min()/80,2),round(ys.min()/80,2),round((xs.max()+1)/80,2),round((ys.max()+1)/80,2)]]
        await b.close()
    json.dump(D,open('data/pics.json','w'),separators=(',',':'));print(len(D))
asyncio.run(go())
