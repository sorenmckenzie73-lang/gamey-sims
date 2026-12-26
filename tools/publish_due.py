"""Puts blog posts on the site when their day comes. Runs every morning from .github/workflows/blog.yml, or by hand: python3 -I tools/publish_due.py
Each waiting post is a folder tools/blog-queue/DATE-slug/out, made by the blog-writer plugin. To cancel one, delete its folder. To move one, rename the date."""
import datetime,os,shutil,subprocess,sys
R=os.path.dirname(os.path.dirname(os.path.abspath(__file__)));Q=os.path.join(R,'tools','blog-queue')
today=sys.argv[1] if len(sys.argv)>1 else (datetime.datetime.now(datetime.timezone.utc)-datetime.timedelta(hours=5)).date().isoformat()  # Jamaica
due=[d for d in sorted(os.listdir(Q)) if d[:10]<=today and os.path.isdir(os.path.join(Q,d,'out'))] if os.path.isdir(Q) else []
for d in due:
    subprocess.run([sys.executable,'-I',os.path.join(R,'tools','add_to_site.py'),R,os.path.join(Q,d)],check=True);shutil.rmtree(os.path.join(Q,d));print('published',d)
if due:subprocess.run(['node',os.path.join(R,'tools','build.mjs')],check=True)
else:print('nothing due on',today)
