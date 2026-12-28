#!/usr/bin/env python3
"""Records what Volt, the Goose and the animals say. python3 voice/record.py SITE LINES.json [LINES.json ...]
LINES.json is {"game": ["volt|Good evening!", "goose|Honk."]} from voice/lines.mjs or harvest.py. Needs the owner's animate-anything kit (Kokoro, Apache-2.0) in /root/aa.
Only lines without a recording are made. The site ends up with snd/voice/ID.mp3 and snd/voice/index.json {id: length in hundredths of a second}."""
import sys,json,os,re,subprocess,time
sys.path.insert(0,'/root/aa/kit'); import sound,numpy as np
S=sys.argv[1].rstrip('/')+'/snd/voice/'; os.makedirs(S,exist_ok=True); M=0xffffffff
def b36(n):
    s=''
    while 1:
        n,r=divmod(n,36); s='0123456789abcdefghijklmnopqrstuvwxyz'[r]+s
        if not n: return s
def clean(t): return re.sub(r'\s+',' ',re.sub(r'<[^>]*>',' ',t).replace('&amp;','and')).strip()
def vid(w,t):
    a,b=0x811c9dc5,5381
    for c in w+'|'+clean(t): n=ord(c); a=((a^n)*16777619)&M; b=(b*33+n)&M
    return b36(a)+b36(b%1296).rjust(2,'0')
FIX=[(r'T\. rex','T rex'),(r'\bDC\b','D C'),(r'°C','degrees Celsius'),(r'[“”]',''),(r'…','.'),(r'\bTRUE\b','True'),(r'\bFALSE\b','False'),(r'(\d)\s*km\b',r'\1 kilometres'),(r'(\d)\s*kg\b',r'\1 kilos')]
FX={'volt':"rubberband=pitch=0.955:formant=preserved,highpass=f=70,equalizer=f=140:t=q:w=1:g=2,equalizer=f=400:t=q:w=1:g=-2,equalizer=f=2500:t=q:w=1.2:g=2,deesser=i=0.4,acompressor=threshold=0.08:ratio=3:attack=8:release=120:makeup=2",
 'goose':"rubberband=pitch=1.42:tempo=1.06,highpass=f=220,equalizer=f=1300:t=q:w=1.3:g=7,equalizer=f=350:t=q:w=1:g=-4,acompressor=threshold=0.08:ratio=3:attack=6:release=100:makeup=2",
 'critter':"rubberband=pitch=1.24,highpass=f=140,equalizer=f=2200:t=q:w=1:g=3,acompressor=threshold=0.08:ratio=3:attack=8:release=100:makeup=2"}
def make(w,t,out):
    k,tok,v=sound.engine(); x=clean(t)
    for a,b in FIX: x=re.sub(a,b,x)
    au=[]
    for q in [q.strip() for q in re.split(r'(?<=[.!?])\s+',x) if q.strip()]:
        a,sr=k.create(tok.phonemize(q,'en-us'),voice=v,speed=1.04 if w=='volt' else 1.1,lang='en-us',is_phonemes=True); a=np.asarray(a).reshape(-1); nz=np.where(np.abs(a)>.008)[0]
        if not len(nz): continue
        au+=[a[max(0,nz[0]-200):nz[-1]+1200],np.zeros(int(sr*.16),a.dtype)]
    a=np.concatenate(au[:-1]).astype(np.float32); a/=np.abs(a).max()/.8
    r=subprocess.run(['ffmpeg','-v','error','-f','f32le','-ar',str(sr),'-ac','1','-i','-','-af',FX[w],'-f','f32le','-ar','24000','-ac','1','-'],input=a.tobytes(),capture_output=True,check=True).stdout
    a=np.nan_to_num(np.frombuffer(r,np.float32).copy(),nan=0,posinf=0,neginf=0)
    if w=='goose': n=np.arange(len(a)); a=np.interp(n+13*np.sin(n*2*np.pi*6.5/24000),n,a).astype(np.float32)      # a wobble, because he's a goose
    loud=np.sqrt(np.mean(a[np.abs(a)>.02]**2)+1e-9); a*=.16/loud; a=np.tanh(a*1.1)/1.1; a[:120]*=np.linspace(0,1,120); a[-480:]*=np.linspace(1,0,480)
    subprocess.run(['ffmpeg','-v','error','-y','-f','f32le','-ar','24000','-ac','1','-i','-','-c:a','libmp3lame','-b:a','40k','-map_metadata','-1','-write_xing','0',out],input=a.astype(np.float32).tobytes(),check=True); return round(len(a)/240)
if __name__=='__main__':
    IX=json.load(open(S+'index.json')) if os.path.exists(S+'index.json') else {}; todo={}
    for f in sys.argv[2:]:
        for g,L in json.load(open(f)).items():
            for l in L:
                w,t=l.split('|',1)
                if w not in FX or not clean(t) or 'undefined' in t: continue
                i=vid(w,t)
                if i in todo and todo[i]!=(w,clean(t)): sys.exit(f'two lines share {i}: {t}')
                todo[i]=(w,clean(t))
    T=[(i,*x) for i,x in todo.items() if i not in IX or not os.path.exists(f'{S}{i}.mp3')]; print(len(todo),'lines,',len(T),'to record',flush=True); t0=time.time()
    save=lambda:json.dump(dict(sorted(IX.items())),open(S+'index.json','w'),separators=(',',':'))
    for n,(i,w,t) in enumerate(T):
        try: IX[i]=make(w,t,f'{S}{i}.mp3')
        except Exception as e: print('SKIP',t,str(e)[:90],flush=True)
        if n%25==24: save(); print(n+1,round(time.time()-t0),'s',flush=True)
    save(); print('DONE',len(IX))
