# render -> clean, coloured picture + position pass
import OpenEXR,numpy as np,subprocess,sys,os,glob
from PIL import Image
def pfm(f,a):
    with open(f,'wb') as h:h.write(b'PF\n%d %d\n-1.0\n'%(a.shape[1],a.shape[0]));h.write(a[::-1].astype('<f4').tobytes())
def rpfm(f):
    with open(f,'rb') as h:h.readline();w,H=map(int,h.readline().split());h.readline();return np.frombuffer(h.read(),'<f4').reshape(H,w,3)[::-1]
def load(f):
    c=OpenEXR.File(f,separate_channels=True).channels();P=lambda n,k:np.stack([next(v.pixels for q,v in c.items() if q.endswith(n+'.'+x)) for x in k],-1)
    return P('Combined','RGB'),P('DiffCol','RGB'),P('Normal','XYZ'),P('Position','XYZ')
def develop(f):
    col,alb,nor,pos=load(f)
    if 'day' in f or 'night' in f:  # holes in a model come out pure black: fill them from right next door
        from scipy.ndimage import distance_transform_edt as edt,binary_dilation as dil
        b=dil(col.sum(-1)<2e-4,iterations=2)
        if b.any():
            i=edt(b,return_distances=False,return_indices=True)
            for q in(col,alb,nor):q[:]=q[i[0],i[1]]
    O=glob.glob(os.path.dirname(os.path.abspath(__file__))+'/tools/oidn*')[0];t=f[:-4]
    for n,a in(('c',col),('a',np.clip(alb,0,1)),('n',nor)):pfm(f'{t}_{n}.pfm',a)
    subprocess.run([O+'/bin/oidnDenoise','--hdr',t+'_c.pfm','--alb',t+'_a.pfm','--nrm',t+'_n.pfm','-o',t+'_o.pfm'],env=dict(os.environ,LD_LIBRARY_PATH=O+'/lib'),stdout=subprocess.DEVNULL,check=True)
    x=np.clip(rpfm(t+'_o.pfm'),0,None)
    for n in'cano':os.remove(f'{t}_{n}.pfm')
    return x,pos
def tone(x,exp=1.0,sat=1.12):
    x=x*exp;x=x*(1+x/6.)/(1+x*.62)*1.28;l=(x*[.3,.6,.1]).sum(-1,keepdims=True);x=np.clip(l+(x-l)*sat,0,1)
    return (np.where(x<.0031308,x*12.92,1.055*x**(1/2.4)-.055)*255+.5).clip(0,255).astype(np.uint8)
if __name__=='__main__':
    x,p=develop(sys.argv[1]);Image.fromarray(tone(x)).save(sys.argv[2],quality=92)
