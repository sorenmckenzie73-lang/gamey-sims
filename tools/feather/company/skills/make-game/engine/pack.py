# painted world -> small files the browser streams. python3 pack.py town web
import sys,json,os,io,base64,math
sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
from dev import *
D,O=sys.argv[1],sys.argv[2];only=sys.argv[3:] ;os.makedirs(O+'/w',exist_ok=True);M=json.load(open(D+'/meta.json'));C=512
def world():
    d,pos=develop(D+'/day.exr');im=tone(d,.93);H,W=im.shape[:2]
    ni=None
    if os.path.exists(D+'/night.exr'):n,_=develop(D+'/night.exr');ni=tone(n,1.75)
    x,y,z=pos[...,0],-pos[...,1],pos[...,2];up=z>.2;cx=np.clip(np.floor(x),0,199).astype(int);cy=np.clip(np.floor(y),0,199).astype(int);key=np.where(up,cy*200+cx+1,0)
    sea=im[2,2];ch={};pc=[]
    for j in range(math.ceil(H/C)):
        for i in range(math.ceil(W/C)):
            s=np.s_[j*C:(j+1)*C,i*C:(i+1)*C];t=im[s]
            if np.abs(t.astype(int)-sea).max()<9:continue
            def pad(a):
                b=np.zeros((C,C)+a.shape[2:],a.dtype);b[:]=sea if a.ndim==3 else 0;b[:a.shape[0],:a.shape[1]]=a;return b
            Image.fromarray(pad(t)).save(f'{O}/w/d{i}_{j}.webp',quality=86,method=6)
            if ni is not None:Image.fromarray(pad(ni[s])).save(f'{O}/w/n{i}_{j}.webp',quality=84,method=6)
            k=key[s];u=np.unique(k);u=u[u>0];lo=np.zeros(k.shape,np.uint8);L=[]
            for q in u:
                m=k==q
                if m.sum()<6 or len(L)>253:continue
                L.append(None);lo[m]=len(L);yy,xx=np.where(m);X,Y=x[s][m],y[s][m]
                L[-1]=[int(xx.min()),int(yy.min()),int(xx.max()-xx.min()+1),int(yy.max()-yy.min()+1),round(float(X.max()),2),round(float(Y.max()),2)]
            if L:Image.fromarray(pad(lo)).save(f'{O}/w/i{i}_{j}.png',optimize=True)
            ch[f'{i}_{j}']=L
    if ni is None:
        for f in glob.glob(O+'/w/d*.webp'):
            import shutil;shutil.copy(f,f.replace('/d','/n'))
    Image.fromarray(im).resize((W//8,H//8),Image.LANCZOS).save(O+'/w/map.webp',quality=82)
    sol=np.load(D+'/solid.npy');Image.fromarray(sol*100).save(O+'/w/solid.png',optimize=True)
    json.dump(dict(W=W,H=H,TOP=M['TOP'],PPU=M['PPU'],N=M['N'],C=C,sea=[int(v) for v in sea],seaN=[int(v) for v in (ni if ni is not None else im)[2,2]],grid=M['grid'],places=M['places'],lamps=M['lamps'],lights=M['lights'],ch=ch),open(O+'/w/world.json','w'),separators=(',',':'))
def sprites(kind):
    m=json.load(open(f'{D}/{kind}.json'));f=D+'/'+kind+'.exr';c=OpenEXR.File(f,separate_channels=True).channels();P=lambda n,k:np.stack([next(v.pixels for q,v in c.items() if q.endswith(n+'.'+x)) for x in k],-1)
    A=P('Combined','A')[...,0];x,_=develop(f);col=tone(x/np.maximum(A,.02)[...,None]);obj=P('DiffCol','RGB').sum(-1)>.001
    from PIL import ImageFilter
    sm=np.asarray(Image.fromarray((np.clip(A,0,1)*255).astype(np.uint8)).filter(ImageFilter.GaussianBlur(1.3)))/255.
    a=np.where(A>.93,1,np.where(obj,A,sm));a[a<.1]=0;sh=(~obj);a=np.where(sh,a*.74,a);col[sh]=(18,20,45)
    rgba=np.dstack([col,(a*255).astype(np.uint8)]);CW,CH=m['cw'],m['ch'];n=rgba.shape[0]//CH*m['cols'];cells=[]
    for k in range(n):
        r,q=divmod(k,m['cols']);t=rgba[r*CH:(r+1)*CH,q*CW:(q+1)*CW];sp=obj[r*CH:(r+1)*CH,q*CW:(q+1)*CW];ox=np.where(sp.any(0))[0]
        if len(ox):t=t.copy();t[:,:max(0,ox[0]-3),3]=0
        yy,xx=np.where(t[...,3]>8)
        if len(yy)==0:cells.append(None);continue
        x0,y0,x1,y1=xx.min(),yy.min(),xx.max()+1,yy.max()+1;cells.append((t[y0:y1,x0:x1],round(m['ax']*CW-x0,1),round(m['ay']*CH-y0,1)))
    od=sorted([k for k in range(n) if cells[k]],key=lambda k:-cells[k][0].shape[0]);AW=2048;x=y=rh=0;pos=[0]*n;pl=[]
    for k in od:
        h,w=cells[k][0].shape[:2]
        if x+w+1>AW:x=0;y+=rh+1;rh=0
        pl.append((k,x,y));pos[k]=[x,y,w,h,cells[k][1],cells[k][2]];x+=w+1;rh=max(rh,h)
    At=np.zeros((y+rh,AW,4),np.uint8)
    for k,x,y in pl:h,w=cells[k][0].shape[:2];At[y:y+h,x:x+w]=cells[k][0]
    Image.fromarray(At).save(f'{O}/w/{kind}.webp',quality=88,method=6);json.dump(dict(names=m['names'],fr=m['fr'],at=pos),open(f'{O}/w/{kind}.json','w'),separators=(',',':'));print(kind,At.shape,n)
for k in only or ['world','cars','people']:
    world() if k=='world' else sprites(k)
