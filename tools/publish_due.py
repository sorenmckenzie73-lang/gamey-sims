"""Puts blog posts on the site when their day comes. Runs every morning from .github/workflows/blog.yml, or by hand: python3 -I tools/publish_due.py
Each waiting post is a folder tools/blog-queue/DATE-slug/out, made by the blog-writer plugin. To cancel one, delete its folder. To move one, rename the date. A post that links to a game no longer on the site is held back until its links are fixed."""
import datetime,os,re,shutil,subprocess,sys
R=os.path.dirname(os.path.dirname(os.path.abspath(__file__)));Q=os.path.join(R,'tools','blog-queue')
today=sys.argv[1] if len(sys.argv)>1 else (datetime.datetime.now(datetime.timezone.utc)-datetime.timedelta(hours=5)).date().isoformat()  # Jamaica
due=[d for d in sorted(os.listdir(Q)) if d[:10]<=today and os.path.isdir(os.path.join(Q,d,'out'))] if os.path.isdir(Q) else []
def gone(d):  # links in the post to games or pages that have been taken off the site
    O=os.path.join(Q,d,'out');t=''.join(open(os.path.join(O,f),encoding='utf8').read() for f in os.listdir(O) if f.startswith('blog-') and f.endswith('.html'));B=[]
    for h in sorted(set(re.findall(r'href="([\w-]+\.html)',t))):
        f=os.path.join(R,h)
        if not os.path.exists(f) or 'http-equiv="refresh"' in open(f,encoding='utf8').read(3000):B.append(h)
    return B
held={d:gone(d) for d in due};due=[d for d in due if not held[d]]
for d,b in held.items():
    if b:print('::warning::HELD, not published:',d,'links to pages that are gone:',', '.join(b))
for d in due:
    subprocess.run([sys.executable,'-I',os.path.join(R,'tools','add_to_site.py'),R,os.path.join(Q,d)],check=True);shutil.rmtree(os.path.join(Q,d));print('published',d)
if due:subprocess.run(['node',os.path.join(R,'tools','build.mjs')],check=True)
elif not held:print('nothing due on',today)
