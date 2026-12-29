"""Finds blog posts, live or waiting, that point at games or pages no longer on the site, or give an old price. python3 -I tools/check_posts.py   (exit 1 if any)"""
import glob,json,os,re,sys
R=os.path.dirname(os.path.dirname(os.path.abspath(__file__)));price=json.load(open(os.path.join(R,'catalog.json'),encoding='utf8'))['site']['pass_price'];n=0
F=glob.glob(os.path.join(R,'blog-*.html'))+glob.glob(os.path.join(R,'tools','blog-queue','*','out','blog-*.html'))
for f in sorted(F):
    t=open(f,encoding='utf8').read();B=[]
    for h in sorted(set(re.findall(r'href="([\w-]+\.html)',t))):
        p=os.path.join(R,h)
        if not os.path.exists(p) or 'http-equiv="refresh"' in open(p,encoding='utf8').read(3000):B.append('gone: '+h)
    B+=[f'old price: {m}, now {price}' for m in set(re.findall(r'(\$\d+(?:\.\d\d)?) (?:a|per) month',t)) if m!=price]
    print('FIX' if B else 'ok ',os.path.relpath(f,R),'; '.join(B));n+=bool(B)
sys.exit(n>0)
