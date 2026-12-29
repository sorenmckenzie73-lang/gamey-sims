# a painted picture -> clean and graded like film. python3 film.py in.exr out.jpg STAGE  (10 adds glow)
import sys,OpenEXR,numpy as np;import dev
from PIL import Image
from scipy.ndimage import gaussian_filter as gf
def go(f,o,st):
    c=OpenEXR.File(f,separate_channels=True).channels();P=lambda n,k:np.stack([next(v.pixels for q,v in c.items() if q.endswith(n+'.'+x)) for x in k],-1)
    dev.load=lambda f:(P('Combined','RGB').copy(),P('DiffCol','RGB').copy(),P('Normal','XYZ').copy(),None);x,_=dev.develop(f)
    if st>=8:x=x*1.35
    if st>=10:  # glow: only what's brighter than white spills over, near and far
        h=x.shape[0];b=np.clip(x-1.0,0,14);g=sum(k*np.stack([gf(b[...,i],h*s) for i in range(3)],-1) for s,k in((.004,.30),(.014,.20),(.045,.13)));x=x+g
    if st>=5:x=x*.92;x=(x*(2.51*x+.03))/(x*(2.43*x+.59)+.14);l=(x*[.3,.6,.1]).sum(-1,keepdims=True);x=l+(x-l)*1.12
    x=np.clip(x,0,1);x=np.where(x<.0031308,x*12.92,1.055*np.maximum(x,1e-6)**(1/2.4)-.055)
    if st>=10:
        h,w=x.shape[:2];y,X=np.mgrid[-1:1:h*1j,-1:1:w*1j];x=x*(1-.20*(X**2+y**2)[...,None]**1.3/1.6)
    Image.fromarray((x*255+.5).clip(0,255).astype(np.uint8)).save(o,quality=93)
if __name__=='__main__':go(sys.argv[1],sys.argv[2],int(sys.argv[3]))
