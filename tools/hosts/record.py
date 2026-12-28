import sys,os,re,subprocess,json,base64
sys.path.insert(0,'/root/aa/kit'); import sound,numpy as np
k,tok,v0=sound.engine()
NV=lambda n:np.fromfile('/home/claude/lib/node_modules/kokoro-js/voices/'+n+'.bin',dtype=np.float32).reshape(-1,1,256)
C="highpass=f=80,acompressor=threshold=0.08:ratio=3:attack=8:release=120:makeup=2"
sys.path.insert(0,'/home/claude/calm/gs/tools/factory/voice')
H=[('volt',None,1.04,'en-us',"rubberband=pitch=0.955:formant=preserved,highpass=f=70,equalizer=f=2500:t=q:w=1.2:g=2,"+C,"Good evening! I'm Volt. Get this one wrong and we both have to go home.","You said that very quickly. Are you sure, or are you just brave?"),
('goose',None,1.1,'en-us',"rubberband=pitch=1.42:tempo=1.06,highpass=f=220,equalizer=f=1300:t=q:w=1.3:g=7,"+C,"Honk. I'm the host today. Volt is locked in the cupboard.","Wrong! Give me your sandwich."),
('emma','bf_emma',1.0,'en-gb',C,"Good evening. I have read your last answer. I had to sit down.","Correct. I'm as surprised as you are."),
('george','bm_george',.96,'en-gb',"rubberband=pitch=0.93:formant=preserved,"+C,"Welcome to the castle. Nobody has ever left with the treasure. Or their shoes.","One of these doors is safe. I forget which."),
('fenrir','am_fenrir',1.18,'en-us',"equalizer=f=2200:t=q:w=1:g=3,"+C,"Oh my days, they've gone for the big one! They've actually gone for it!","He slips! He's down! He's eating the grass!"),
('onyx','am_onyx',.88,'en-us',"rubberband=pitch=0.84:formant=preserved,aecho=0.8:0.6:45:0.18,"+C,"You again. Sit down. The chair only bites once.","Tick. Tock. I love this part."),
('nicole','af_bella',1.06,'en-us',C,"Hi! Okay, so, tiny problem. The lions are out.","Yes! That's it! I told everyone you'd be good at this."),
('granny','bf_isabella',.88,'en-gb',"rubberband=pitch=1.1:formant=shifted,tremolo=f=6.5:d=0.18,"+C,"Come in, love, wipe your feet. The dragon's asleep on the good rug.","That's not right, sweetheart, but you said it so nicely."),
('robot','am_echo',.98,'en-us',"afftfilt=real='hypot(re,im)*sin(0)':imag='hypot(re,im)*cos(0)':win_size=512:overlap=0.75,"+C,"Hello, human. I have prepared fun. Please enjoy it for nine minutes.","Your answer was wrong. I have told your friends."),
('kid','af_heart',1.12,'en-us',"rubberband=pitch=1.26:formant=shifted,"+C,"I'm in charge now. I'm seven. Here are my rules.","You're not allowed to win yet. I haven't had my snack.")]
out={}
for n,vo,sp,lang,fx,*L in H:
    r=[]
    for t in L:
        au=[]
        for q in re.split(r'(?<=[.!?])\s+',t):
            a,sr=k.create(tok.phonemize(q,lang),voice=v0 if vo is None else NV(vo),speed=sp,lang=lang,is_phonemes=True); a=np.asarray(a).reshape(-1); nz=np.where(np.abs(a)>.008)[0]; au+=[a[max(0,nz[0]-200):nz[-1]+1200],np.zeros(int(sr*.18),a.dtype)]
        a=np.concatenate(au[:-1]).astype(np.float32); a/=np.abs(a).max()/.8
        p=subprocess.run(['ffmpeg','-v','error','-f','f32le','-ar',str(sr),'-ac','1','-i','-','-af',fx,'-f','f32le','-ar','24000','-ac','1','-'],input=a.tobytes(),capture_output=True); 
        if p.returncode: print(n,p.stderr[-200:]); continue
        a=np.nan_to_num(np.frombuffer(p.stdout,np.float32).copy()); 
        if n=='goose': i=np.arange(len(a)); a=np.interp(i+13*np.sin(i*2*np.pi*6.5/24000),i,a).astype(np.float32)
        a*=.16/np.sqrt(np.mean(a[np.abs(a)>.02]**2)+1e-9); a=np.tanh(a*1.1)/1.1
        a.astype(np.float32).tofile('/tmp/v.f32'); m=subprocess.run(['ffmpeg','-v','error','-f','f32le','-ar','24000','-ac','1','-i','/tmp/v.f32','-b:a','40k','-f','mp3','-'],capture_output=True).stdout; open(f'{n}{len(r)}.mp3','wb').write(m); r.append([t,base64.b64encode(m).decode(),round(len(a)/24000,1)])
    out[n]=r; print(n,[x[2] for x in r],flush=True)
json.dump(out,open('voices.json','w')); json.dump([[h[0],h[1],h[2],h[3],h[4]] for h in H],open('recipe.json','w'),indent=1)
