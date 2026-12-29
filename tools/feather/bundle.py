# lots of little tiles -> a few packs (fewer trips to the server). python3 bundle.py web dist title "search words"
import json,os,shutil,sys
S,D=sys.argv[1:3];shutil.rmtree(D,ignore_errors=True);shutil.copytree(S,D,symlinks=False);w=D+'/w/';W=json.load(open(w+'world.json'));P={};packs={}
nx=max(int(k.split('_')[0]) for k in W['ch'])//4+1
for k in sorted(W['ch'],key=lambda k:[int(v) for v in k.split('_')][::-1]):
    i,j=map(int,k.split('_'));r=j//4*nx+i//4
    for f,g in((f'd{k}.webp','d'),(f'i{k}.png','d'),(f'n{k}.webp','n')):
        if not os.path.exists(w+f):continue
        n=f'{g}{r}';b=packs.setdefault(n,bytearray(b'FEATHER PACK 1\n\0'));d=open(w+f,'rb').read();P[f]=[n,len(b),len(d)];b+=d;os.remove(w+f)
for n,b in packs.items():open(w+n+'.bin','wb').write(b)
W['pack']=P;json.dump(W,open(w+'world.json','w'),separators=(',',':'));print({n:len(b)//1024 for n,b in packs.items()})
