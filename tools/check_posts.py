"""Finds blog posts, live or waiting, that point at games or pages no longer on the site, or mention our prices. python3 -I tools/check_posts.py   (exit 1 if any)"""
import glob,json,os,re,sys
R=os.path.dirname(os.path.dirname(os.path.abspath(__file__)));C=json.load(open(os.path.join(R,'catalog.json'),encoding='utf8'));OURS={C['site']['pass_price'],C['pack']['price']}|{x['price'] for x in C['labs']};n=0
F=glob.glob(os.path.join(R,'blog-*.html'))+glob.glob(os.path.join(R,'tools','blog-queue','*','out','blog-*.html'))
for f in sorted(F):
    t=open(f,encoding='utf8').read();B=[]
    for h in sorted(set(re.findall(r'href="([\w-]+\.html)',t))):
        p=os.path.join(R,h)
        if not os.path.exists(p) or 'http-equiv="refresh"' in open(p,encoding='utf8').read(3000):B.append('gone: '+h)
    B+=[f'mentions a price: {m} (the owner wants none in posts)' for m in sorted(set(re.findall(r'\$\d+(?:\.\d\d)?',t))&OURS)]
    print('FIX' if B else 'ok ',os.path.relpath(f,R),'; '.join(B));n+=bool(B)
sys.exit(n>0)
