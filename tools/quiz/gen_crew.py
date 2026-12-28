# portraits of the crew for the Characters page. needs src/_crewtest.js bundled and served on 8177
import asyncio,base64,io;from PIL import Image
from playwright.async_api import async_playwright
O='/home/claude/calm/site/img/crew/'
import numpy as np
async def cut(g,n):
    a=[]
    for c in(0,0xffffff):
        d=await g.evaluate('([n,c])=>{shot(n,{bg:c});return shot(n,{bg:c})}',[n,c]);a.append(np.asarray(Image.open(io.BytesIO(base64.b64decode(d.split(',')[1]))).convert('RGB')).astype(float))
    al=1-(a[1]-a[0]).mean(2)/max(1,(a[1]-a[0]).max());al=np.clip(al,0,1);rgb=np.where(al[...,None]>.02,a[0]/np.maximum(al[...,None],.02),0).clip(0,255)
    return Image.fromarray(np.dstack([rgb,al*255]).astype('uint8'),'RGBA').resize((640,600),Image.LANCZOS)
async def go():
  async with async_playwright() as p:
    b=await p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']);g=await b.new_page(viewport={'width':640,'height':600},device_scale_factor=2)
    await g.goto('http://localhost:8177/index.html?one=1');await g.wait_for_function('!!window.shot');N=await g.evaluate('N');ims=[]
    for n in N:
      im=await cut(g,n);im.save(O+n+'.webp',quality=88);ims.append(im)
    S=Image.new('RGB',(5*400,4*375),'#f2c14e')
    for i,im in enumerate(ims): q=im.resize((400,375));S.paste(q,(i%5*400,i//5*375),q)
    S.save('/tmp/crew.jpg');await b.close()
asyncio.run(go())
