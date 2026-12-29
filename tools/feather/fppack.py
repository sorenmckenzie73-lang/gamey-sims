import sys,json
from dev import *
O='webfp/w';os.makedirs(O,exist_ok=True)
x,_=develop('fp/tex.exr');Image.fromarray(tone(x,1.0)).save(O+'/tex.webp',quality=88)
if os.path.exists('fp/spr.exr'):
    m=json.load(open('fp/spr.json'));c=OpenEXR.File('fp/spr.exr',separate_channels=True).channels();A=next(v.pixels for q,v in c.items() if q.endswith('Combined.A'));x,_=develop('fp/spr.exr');A=np.clip(A,0,1);col=tone(x/np.maximum(A,.05)[...,None],1.05);a=(A>.5)
    Image.fromarray(np.dstack([col,(a*255).astype(np.uint8)])).save(O+'/spr.webp',quality=88,exact=False);json.dump(m,open(O+'/spr.json','w'),separators=(',',':'));print(A.shape,m['names'])
