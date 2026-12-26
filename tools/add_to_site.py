"""Adds a finished post to the website's source. It does not publish: run the site's build, look, then commit and push only with the owner's yes.
python3 -I add_to_site.py SITE_FOLDER POST_FOLDER      (POST_FOLDER after blogtool.py has made its out/)
python3 -I add_to_site.py SITE_FOLDER --remove SLUG"""
import html,json,os,shutil,sys
from datetime import date
S,P=sys.argv[1:3];B=os.path.join(S,'img','blog');os.makedirs(B,exist_ok=True);LP=os.path.join(B,'posts.json');L=json.load(open(LP,encoding='utf8')) if os.path.exists(LP) else [];pg=os.path.join(S,'tools','pages')
e=lambda t:html.escape(t.replace("'",'’'),quote=True)
if P=='--remove':
    s=sys.argv[3];L=[x for x in L if x['slug']!=s]
    for f in(os.path.join(pg,f'blog-{s}.html'),os.path.join(S,f'blog-{s}.html')):
        if os.path.exists(f):os.remove(f)
    for f in os.listdir(B):
        if f.startswith(s+'-') and not any(x['cover'].endswith(f) for x in L):os.remove(os.path.join(B,f))
else:
    O=os.path.join(P,'out');x=json.load(open(os.path.join(O,'post.json'),encoding='utf8'));shutil.copy(os.path.join(O,f"blog-{x['slug']}.html"),pg)
    for f in os.listdir(os.path.join(O,'img')):shutil.copy(os.path.join(O,'img',f),B)
    L=[x]+[y for y in L if y['slug']!=x['slug']]
L.sort(key=lambda x:x['date'],reverse=True);json.dump(L,open(LP,'w',encoding='utf8'),ensure_ascii=False,indent=1)
def nice(d):d=date.fromisoformat(d);return f'{d.day} {d:%B %Y}'
cards=''.join(f'<a class="card" href="blog-{x["slug"]}.html"><img src="{x["cover"]}" alt="" width="640" height="360" loading="lazy"><b>{e(x["title"])}</b><span>{e(x["desc"])}</span></a>' for x in L)
f=os.path.join(pg,'blog.html')
if L:open(f,'w',encoding='utf8').write('The Gamey Sims blog: puzzles, odd science and how the games work\nThe old puzzles, real science and mind tricks underneath our browser games, with sources you can check.\n<section class="sec head"><div class="in"><h1>What’s underneath the games</h1><p>Old puzzles, odd science, and the studies we read before building something.</p></div></section>\n<section class="sec" style="padding-top:0"><div class="in"><div class="cards" style="grid-template-columns:repeat(auto-fill,minmax(min(100%,330px),1fr))">'+cards+'</div></div></section>\n')
elif os.path.exists(f):os.remove(f)
U=json.load(open(os.path.join(S,'catalog.json'),encoding='utf8'))['site']['url']
from email.utils import format_datetime
from datetime import datetime,timezone
rss=lambda d:format_datetime(datetime.fromisoformat(d).replace(hour=12,tzinfo=timezone.utc))
open(os.path.join(S,'blog-feed.xml'),'w',encoding='utf8').write('<?xml version="1.0" encoding="UTF-8"?>\n<rss version="2.0"><channel><title>Gamey Sims blog</title><link>'+U+'blog.html</link><description>What is underneath the games</description>'+''.join(f'<item><title>{e(x["title"])}</title><link>{U}blog-{x["slug"]}.html</link><guid>{U}blog-{x["slug"]}.html</guid><pubDate>{rss(x["date"])}</pubDate><description>{e(x["desc"])}</description><enclosure url="{U}{x["cover"]}" type="image/png" length="{os.path.getsize(os.path.join(S,x["cover"]))}"/></item>' for x in L)+'</channel></rss>\n')
f=os.path.join(S,'tools','layout.html');t=open(f,encoding='utf8').read();a='<li><a href="about.html">About</a></li>'
if L and 'href="blog.html"' not in t:
    if a not in t:print('The footer has changed: add a link to blog.html by hand')
    else:open(f,'w',encoding='utf8').write(t.replace(a,'<li><a href="blog.html">Blog</a></li>'+a,1))
print(len(L),'on the blog. Now: node tools/build.mjs, look at the pages, then ask before pushing')
