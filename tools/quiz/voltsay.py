# Volt in the channel's original voice, with nothing trimmed off: a soft start, and a proper tail after the last sound
import sys;sys.path.insert(0,'/home/claude/classic')
from cv import *
import warnings,pyloudnorm as pl
def ends(a,sr,thr=.0016):
    w=int(sr*.005);e=np.sqrt(np.convolve(a.astype(np.float64)**2,np.ones(w)/w,'same'));nz=np.where(e>thr*max(.2,np.abs(a).max()))[0]
    return (0,len(a)) if not len(nz) else (max(0,nz[0]-int(sr*.03)),min(len(a),nz[-1]+int(sr*.09)))
def say2(text,out,pace=1.05,rate='56k'):
    k,tok,v=snd.engine();parts=[q.strip() for q in re.split(r'(?<=[.!?…])\s+',text) if q.strip()];au=[]
    for q in parts:
        a,sr=k.create(vv.sounds(q)[0],voice=v,speed=.95*pace,lang='en-us',is_phonemes=True);a=np.asarray(a).reshape(-1);i,j=ends(a,sr);a=a[i:j].copy()
        n=int(sr*.06);a[-n:]*=np.linspace(1,0,n);m=int(sr*.008);a[:m]*=np.linspace(0,1,m);au+=[a,np.zeros(int(sr*.16),a.dtype)]
    a=np.concatenate([np.zeros(int(sr*.04),np.float32)]+au[:-1]+[np.zeros(int(sr*.4),np.float32)]);a=(a/np.abs(a).max()*.9).astype(np.float32);n=len(a)
    fx=snd.FX if n/sr>1.7 else snd.FX.replace('loudnorm=I=-16:TP=-1.5','volume=1')
    r=subprocess.run(['ffmpeg','-v','error','-f','f32le','-ar',str(sr),'-ac','1','-i','-','-af',fx,'-f','f32le','-ar','48000','-ac','1','-'],input=a.tobytes(),capture_output=True);b=np.frombuffer(r.stdout,np.float32).copy()
    if not len(b): raise RuntimeError(r.stderr[:200])
    with warnings.catch_warnings(): warnings.simplefilter('ignore'); L=pl.Meter(48000,block_size=.2).integrated_loudness(np.pad(b.astype(np.float64),(0,max(0,12000-len(b)))))
    b=np.clip(b*10**((-16-max(-50,L))/20),-.89,.89).astype(np.float32);i,j=ends(b,48000,.004);j=min(len(b),j+int(48000*.16));b=b[:j];n=int(48000*.05);b[-n:]*=np.linspace(1,0,n);vv.mp3(b,out,rate);return b
