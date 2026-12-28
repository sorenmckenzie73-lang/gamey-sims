# collects the lines the games put together themselves, for voice.py
import asyncio,sys,json; sys.path.insert(0,'/tmp'); from qt import page; from playwright.async_api import async_playwright
async def go():
  async with async_playwright() as p:
    b=await p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']); o=[]
    for s in('near-enough','name-the-lot','on-the-line'):
      g=await page(b,s,900,700); o+=await g.evaluate('GSQ.G.speaks()'); print(s,len(o),g.er)
    json.dump(o,open('/home/claude/quiz/data/say.json','w'),ensure_ascii=False,indent=0); print([x for x in o if len(x)<4][:20], o[::45])
    await b.close()
asyncio.run(go())
