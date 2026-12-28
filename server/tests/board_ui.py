import json,sys
from playwright.sync_api import sync_playwright
U='http://127.0.0.1:8155/';API='https://gamey-sims.sorenmckenzie73.workers.dev';PASS='QWjiHzyuknJlSXA7fL9JjQ==';bad=[]
def ok(n,v,x=''):
  print('ok  ' if v else 'FAIL',n,'' if v else str(x)[:300]);
  if not v:bad.append(n)
with sync_playwright() as p:
  b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist'])
  def ctx(vp,acct=None,**k):
    c=b.new_context(viewport={'width':vp[0],'height':vp[1]},**k);c.er=[]
    def rt(r):
      try:
        f=r.fetch(url=r.request.url.replace(API,'http://127.0.0.1:8787'),headers={**r.request.headers,'origin':'http://127.0.0.1:8155'});r.fulfill(response=f)
      except Exception: r.abort()
    c.route(API+'/**',rt);c.route('https://accounts.google.com/**',lambda r:r.abort());c.add_init_script('window.gsBoardTest=1;')
    if acct:c.add_init_script("if(!localStorage.getItem('gs-acct'))localStorage.setItem('gs-acct',JSON.stringify({t:'%s',email:'a@x.y',owns:['%s'],c:Date.now()}))"%(acct,PASS))
    c.on('page',lambda g:(g.on('pageerror',lambda e:c.er.append(str(e)[:300]))));return c
  def shot(g,n,full=False):g.wait_for_timeout(500);g.screenshot(path=f'/home/claude/lb/{n}.png',full_page=full)
  c=ctx((1280,860));g=c.new_page();g.goto(U);g.wait_for_selector('#lbt5 li');ok('home top five',g.locator('#lbt5 .lbl li').count()==5);g.locator('#lbhm').scroll_into_view_if_needed();shot(g,'home')
  # play before joining
  q=c.new_page();q.goto(U+'odd-duck.html');q.wait_for_function('window.GSQ&&window.GSBoard');q.evaluate("()=>{const w=GSQ;w.start(0);}");q.wait_for_timeout(800);q.evaluate("GSQ.run.finish({title:'All found',stars:3,text:'Nice'})");q.wait_for_selector('.gsb');ok('strip asks you to join',"worth 30 points" in q.inner_text('.gsb'),q.inner_text('.gsb'));shot(q,'end1')
  q.click('.gsb a');q.wait_for_selector('#lkd[open]');shot(q,'pick');q.locator('.lkp button').nth(3).click();q.locator('.lkn button').nth(1).click();q.click('#lkgo');q.wait_for_selector('#lbme:not([hidden])');q.wait_for_function("document.querySelector('#lbm').textContent.includes('30')");ok('earlier round counted',True);q.wait_for_selector('.lbl .me');ok('you show on the board',q.locator('.lbl .me').count()==1);shot(q,'board',True)
  q.goto(U+'odd-duck.html');q.wait_for_function('window.GSQ&&window.GSBoard')
  q.evaluate("GSQ.start(1)");q.wait_for_timeout(700);q.evaluate("GSQ.run.finish({title:'All found',stars:3,text:'Nice'})");q.wait_for_selector('.gsb b');t=q.inner_text('.gsb');ok('points, place, who is above, new character','+30 points' in t and 'this week' in t and ('behind' in t or 'Level' in t) and 'New character' in t,t);shot(q,'end2')
  q.evaluate("GSQ.start(1)");q.wait_for_timeout(500);q.evaluate("GSQ.run.finish({title:'All found',stars:1,text:'Nice'})");q.wait_for_selector('.gsb b');ok('worse go: no points','done better' in q.inner_text('.gsb'),q.inner_text('.gsb'))
  q.evaluate("GSQ.home()");q.get_by_role('button',name='Past days').click();ok('past days: pass needed','Game Pass' in q.inner_text('.q-box'));shot(q,'past0')
  q.goto(U+'leaderboard.html?league='+open('/home/claude/lb/code').read());q.wait_for_function("document.querySelector('#lbm').textContent.includes('league')");q.wait_for_timeout(600);ok('joined by link',q.locator('.lbtm li').count()==1 and q.locator('.lbl li').count()==2);shot(q,'league')
  for k in('today','all','game','last','week'):q.click(f'#lbk [data-k={k}]');q.wait_for_timeout(300);ok('tab '+k,'didn' not in q.inner_text('#lbt') and len(q.inner_text('#lbt'))>5,q.inner_text('#lbt'))
  with q.expect_download() as d:q.click('#pst')
  d.value.save_as('/home/claude/lb/poster.png');ok('poster',True)
  # a member on a phone
  m=ctx((390,844),'T1',has_touch=True,is_mobile=True,device_scale_factor=2);h=m.new_page();h.goto(U+'leaderboard.html');h.wait_for_selector('#join:not([hidden])');h.locator('#join .go').tap();h.wait_for_selector('#lkd[open]');shot(h,'mpick');h.locator('#lkgo').tap();h.wait_for_selector('#lbme:not([hidden])');h.wait_for_timeout(500);shot(h,'mboard',True)
  h.goto(U+'hurry-up.html');h.wait_for_function('window.GSQ&&window.GSBoard&&GSPass.own',timeout=15000);h.evaluate('GSQ.start(-1,new Date().toISOString().slice(0,10))');h.wait_for_timeout(700);h.evaluate("GSQ.run.finish({title:'Done',stars:3,text:'Nice'})");h.wait_for_selector('.gsb b');t=h.inner_text('.gsb');ok('member daily is 60, club title',"+60" in t and 'Member' in t,t);shot(h,'mend')
  h.evaluate('GSQ.home()');h.get_by_role('button',name='Past days').tap();h.wait_for_selector('.q-days');shot(h,'mpast');h.get_by_role('button',name='Earlier').tap();h.locator('.q-days .q-cell').nth(4).tap();h.wait_for_timeout(900);ok('past day starts',h.evaluate("GSQ.run.daily")=='2026-11-05',h.evaluate("GSQ.run.daily"));h.evaluate("GSQ.run.finish({title:'Done',stars:2,text:'Nice'})");h.wait_for_timeout(700);ok('past day: stars kept, no board points',h.evaluate("GSQ.D.old['2026-11-05']")==2 and h.locator('.gsb').count()==0)
  h.goto(U+'leaderboard.html');h.wait_for_selector('#vote:not([hidden])');h.wait_for_function("!document.querySelector('#lbv button').disabled");h.locator('#lbv button').nth(1).tap();h.wait_for_selector('#lbv .on');ok('vote',True);h.locator('#chg').tap();h.locator('[data-bk="9"]').tap();h.locator('[data-ti="23"]').tap();shot(h,'mlook');h.locator('#lkgo').tap();h.wait_for_selector('.lbme .bg9, #lbme .bg9');ok('wears title and card','Member' in h.inner_text('#lbme'));h.locator('#win').scroll_into_view_if_needed();shot(h,'mwin')
  ok('no sideways scroll',h.evaluate('document.documentElement.scrollWidth')<=391,h.evaluate('document.documentElement.scrollWidth'))
  h.locator('#lbq').tap();h.locator('#lbq').tap();h.wait_for_selector('#join:not([hidden])');ok('taken off the board',True)
  # every game: a past day and today start with no errors
  for s in json.load(open('/home/claude/calm/site/games.json')):
    z=m.new_page();z.goto(U+s['slug']+'.html');z.wait_for_function('window.GSQ&&window.GSBoard',timeout=20000);z.evaluate("GSQ.D.taught=1;GSQ.start(-1,'2026-03-14')");z.wait_for_timeout(500);j='jammed' in z.inner_text('body')
    if j:ok('past day in '+s['slug'],False)
    z.close()
  ok('every game opens a past day',True);print('errors',c.er,m.er);b.close()
print('BAD',bad)
