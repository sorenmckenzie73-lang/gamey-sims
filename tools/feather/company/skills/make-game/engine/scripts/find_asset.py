"""Search the asset index. python3 find_asset.py rocket [--kind sound] [--max 40]"""
import csv,gzip,sys,os,collections
a=[x.lower() for x in sys.argv[1:]];mx=40;kind=''
if '--max' in a:i=a.index('--max');mx=int(a[i+1]);del a[i:i+2]
if '--kind' in a:i=a.index('--kind');kind=a[i+1];del a[i:i+2]
n=collections.OrderedDict()
with gzip.open(os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','data','assets.csv.gz'),'rt',encoding='utf8') as f:
    for r in csv.DictReader(f):
        if kind and kind not in r['kind'].lower():continue
        if all(w in (r['name']+' '+r['pack']).lower().replace('-',' ').replace('_',' ') for w in a):n.setdefault((r['pack'],r['kind']),[]).append(r['name'])
t=sum(map(len,n.values()));print(t,'found in',len(n),'packs')
for (p,k),v in n.items():print(f'- {p} [{k}]: '+', '.join(v[:mx])+(f' ... +{len(v)-mx}' if len(v)>mx else ''))
