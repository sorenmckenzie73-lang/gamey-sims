# the 3D pieces the 2D games use: the crew, a spinning coin, plus and cube, filmed once as see-through strips. needs src/_sprites.js bundled and served on 8178
import asyncio,base64,io,json,os,sys,numpy as np;from PIL import Image
from playwright.async_api import async_playwright
O='/home/claude/quiz/toys/';os.makedirs(O,exist_ok=True);Z=300
JOB=[('plus','spin',16),('coin','spin',16),('cube','spin',20)]+[(k,m,n) for k in 'trotter hoot croak rusty inky bleep lanolin digby'.split() for m,n in(('idle',12),('cheer',12))]
async def go():
  async with async_playwright() as p:
    b=await p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']);g=await b.new_page(viewport={'width':Z*2,'height':Z*2});g.on('pageerror',lambda e:print('ERR',str(e)[:300]))
    await g.goto('http://localhost:8178/index.html');await g.wait_for_function('window.OK',timeout=30000);I={}
    for k,m,n in JOB:
      F=[]
      for i in range(n):
        a=[]
        for c in(0,0xffffff):
            if i==0: await g.evaluate('a=>shot(...a)',[k,m,i,n,c])
            a.append(np.asarray(Image.open(io.BytesIO(base64.b64decode((await g.evaluate('a=>shot(...a)',[k,m,i,n,c])).split(',')[1]))).convert('RGB')).astype(np.float32))
        d=(a[1]-a[0]).mean(2);al=np.clip(1-d/max(1,d.max()),0,1);rgb=np.where(al[...,None]>.02,a[0]/np.maximum(al[...,None],.02),0).clip(0,255);F.append(Image.fromarray(np.dstack([rgb,al*255]).astype(np.uint8),'RGBA').resize((Z,Z),Image.LANCZOS))
      cols=4;rows=-(-n//cols);S=Image.new('RGBA',(cols*Z,rows*Z))
      for i,f in enumerate(F): S.paste(f,(i%cols*Z,i//cols*Z))
      nm=k if m=='spin' else k+'-'+m;S.save(O+nm+'.webp',quality=86);I[nm]=n;print(nm,os.path.getsize(O+nm+'.webp'),flush=True)
    json.dump(I,open(O+'toys.json','w'));await b.close()
asyncio.run(go())
