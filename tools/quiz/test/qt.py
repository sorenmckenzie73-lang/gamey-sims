import asyncio,sys
from playwright.async_api import async_playwright
STUB="window.GSPass={blocked:false,own:true,held:false,game(o){window.__g=o;return Promise.resolve(true)}};"
async def page(b,slug,w,h,real=False,touch=False):
    c=await b.new_context(viewport=dict(width=w,height=h),has_touch=touch,is_mobile=touch); g=await c.new_page(); await g.add_init_script('window.qSlow=%s' % (globals().get('SLOW',0) or 0)); g.er=[]; g.on('pageerror',lambda e:g.er.append(str(e)[:300])); g.on('console',lambda m:g.er.append(m.text[:300]) if m.type=='error' and 'ERR_' not in m.text and '403' not in m.text else None)
    g.on('response',lambda r:g.er.append(f'{r.status} {r.url}') if r.status>=400 and '8155' in r.url and 'favicon' not in r.url else None)
    if not real: await g.route('**/js/pass.js*',lambda r:r.fulfill(body=STUB,content_type='text/javascript'))
    await g.goto(f'http://localhost:8155/{slug}.html'); await g.wait_for_function('window.GSQ',timeout=9000); await g.wait_for_timeout(500); return g
async def main(slug,todo):
  async with async_playwright() as p:
    b=await p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox','--autoplay-policy=no-user-gesture-required','--mute-audio'])
    for n,w,h,t in(('d',1280,800,0),('m',390,844,1),('l',844,390,1)):
      g=await page(b,slug,w,h,touch=bool(t)); await g.screenshot(path=f'/tmp/{slug}-{n}0.png'); await todo(g,n); await g.screenshot(path=f'/tmp/{slug}-{n}1.png'); print(n,g.er,await g.evaluate('[document.documentElement.scrollWidth,innerWidth]'))
    await b.close()
