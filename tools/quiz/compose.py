# Every game's own tune, played on real recorded instruments (FluidR3 GM, MIT licence). Two layers a game: the calm one plays all the time, the lively one comes in on a question.
# python3 compose.py [slug...]  ->  music/SLUG.mp3 and music/SLUG-hot.mp3, plus music/len.json
import json,sys,random,subprocess,os,numpy as np,mido,zlib
SF='/usr/share/sounds/sf2/FluidR3_GM.sf2';T=json.load(open('/tmp/tunes.json'));TPB=480
MAJ=[0,2,4,5,7,9,11];MIN=[0,2,3,5,7,8,10]
# style: bass, chords, pad, lead (first half), lead (second half), counter, drums, swing, chord rhythm (16ths), bass rhythm (16ths: r root, f fifth, o octave, a walk up)
ST={'house':[dict(bass=33,ch=4,pad=48,l1=11,l2=73,ct=45,cr='..x...x...x...x.',br='r..r..o.r..r..f.',sw=0),dict(bass=33,ch=2,pad=50,l1=12,l2=65,ct=46,cr='x..x..x...x.x...',br='r...r.o.r...f.o.',sw=0),dict(bass=38,ch=5,pad=89,l1=9,l2=80,ct=13,cr='..x..x....x..x..',br='r.o.r.o.r.o.f.o.',sw=0)],
'funk':[dict(bass=33,ch=7,pad=16,l1=65,l2=61,ct=28,cr='x..x..x...x..x..',br='r..r..o...r.f.a.',sw=0),dict(bass=36,ch=4,pad=18,l1=66,l2=56,ct=7,cr='..x..x..x..x....',br='r.r...o..r..f...',sw=0),dict(bass=33,ch=27,pad=16,l1=61,l2=11,ct=28,cr='....x..x....x..x',br='r..o..r...f.r.o.',sw=0)],
'swing':[dict(bass=32,ch=0,pad=49,l1=71,l2=56,ct=11,cr='..x...x...x.....',br='r...a...f...a...',sw=1),dict(bass=32,ch=26,pad=48,l1=0,l2=65,ct=12,cr='x.....x...x...x.',br='r...f...o...a...',sw=1),dict(bass=32,ch=4,pad=49,l1=11,l2=59,ct=45,cr='....x.......x...',br='r...a...f...r...',sw=1)],
'march':[dict(bass=58,ch=60,pad=48,l1=72,l2=56,ct=61,cr='....x.......x.x.',br='r.......f.......',sw=0)],
'latin':[dict(bass=32,ch=24,pad=48,l1=12,l2=73,ct=114,cr='x..x..x.x..x..x.',br='r.....f.r.....o.',sw=0)],
'surf':[dict(bass=34,ch=27,pad=18,l1=27,l2=66,ct=26,cr='..x...x...x...x.',br='r.r.o.o.r.r.f.f.',sw=0)],
'half':[dict(bass=33,ch=4,pad=89,l1=108,l2=11,ct=46,cr='x.......x.....x.',br='r.....r...f.....',sw=0)],
'spy':[dict(bass=32,ch=11,pad=49,l1=26,l2=59,ct=61,cr='....x.......x..x',br='r.r.a.a.r.r.f.f.',sw=0)]}
DR={'house':('x...x...x...x...','....x.......x...','x.x.x.x.x.x.x.x.'),'funk':('x..x..x...x..x..','....x..x....x...','x.x.x.xxx.x.x.xx'),'march':('x.......x.......','x..xx.x.x..xx.xx','................'),'latin':('x..x....x..x....','................','x.xxx.xxx.xxx.xx'),'surf':('x.x...x.x.x...x.','....x..x....x.x.','x.x.x.x.x.x.x.x.'),'swing':('x.......x.......','....x.......x...','x...x.x.x...x.x.'),'half':('x.....x...x.....','........x.......','x.x.x.x.x.x.x.x.'),'spy':('x.......x.......','....x.......x..x','x...x.x.x...x.x.')}
OLD={'top-floor':('swing',1,[0,5,3,4],0),'goose-on-the-loose':('surf',0,[0,4,3,4],0),'near-enough':('latin',0,[0,3,4,0],0),'on-the-line':('swing',2,[0,3,0,4],0),'six-down':('funk',0,[0,3,1,4],0),'odd-socks':('house',0,[0,5,1,4],0),'wish-you-were-here':('latin',0,[0,2,3,4],0),'name-the-lot':('spy',0,[0,5,3,4],1),'pull-the-other-one':('swing',0,[0,3,4,0],1),'what-am-i':('half',0,[0,5,2,4],1)}
B2=[[3,4,0,5],[5,3,0,4],[3,0,1,4],[5,2,3,4]]
def make(slug):
    P=T[slug];R=random.Random(zlib.crc32(slug.encode()));kit=P.get('kit');mi=P.get('min',0)
    if P['old']: kit,k,ch,mi=OLD[slug];S=ST[kit][k%len(ST[kit])]
    else: ch=P['ch'][:4];S=ST[kit][zlib.crc32(slug.encode())%len(ST[kit])]
    sc=MIN if mi else MAJ;root=round(69+12*np.log2(P['root']/440));root=48+(root-48)%12
    pit=lambda deg:12*(deg//7)+sc[deg%7]
    A=list(ch);B=R.choice(B2) if not mi else R.choice([[3,4,0,0],[5,6,0,0],[3,0,4,0]]);form=[A,A[:3]+[4],B,A[:2]+[3,4]];bars=[c for f in form for c in f]     # 16 bars
    s16=TPB//4;SW=int(s16*.62) if S['sw'] else 0
    at=lambda bar,st:bar*16*s16+st*s16+(SW if st%4==2 and S['sw'] else 0)
    calm,hot=[],[]   # (tick, channel, note, vel, len)
    def tri(c): return [c,c+2,c+4]
    # chords: voice-led, kept in the middle
    prev=None
    for b,c in enumerate(bars):
        best=None
        for inv in range(3):
            for o in(0,7):
                v=sorted(root+12+pit(d+o) for d in [tri(c)[(k+inv)%3]+(7 if k+inv>2 else 0) for k in range(3)])
                cost=(sum(abs(x-y) for x,y in zip(v,prev)) if prev else 0)+abs(np.mean(v)-64)*.7
                if best is None or cost<best[0]: best=(cost,v)
        prev=best[1]
        for n in prev: calm.append((at(b,0),2,n-0,40,16*s16-20))
        for st,x in enumerate(S['cr']):
            if x=='x':
                ln=2.6 if S['ch'] in(0,4,2,5,11,24,26) else 1.2
                for k,n in enumerate(prev): calm.append((at(b,st)+k*4,1,n,R.randint(50,62)+(8 if st%8==0 else 0),int(ln*s16)))
        for st,x in enumerate(S['br']):
            if x=='.': continue
            nx=bars[(b+1)%16];d={'r':c,'f':c+4,'o':c+7,'a':(c+2 if st<8 else nx-1 if nx>c else nx+1)}[x];n=root-12+pit(d);n=n-12 if n>52 else n;n=n+12 if n<28 else n
            calm.append((at(b,st),0,n,86 if st==0 else R.randint(70,80),int((3.4 if S['sw'] else 1.8)*s16)))
    # the melody: a two-bar idea, answered, taken higher, brought home
    if P['old'] or not P.get('lead'):
        rh=R.choice([[0,3,4,6,8,11],[0,2,4,7,8],[0,2,3,4,6,10,12],[0,4,6,8,10,12],[2,4,6,8,12]]);L=[None]*32;w=R.choice([4,2,7])
        for i,p in enumerate([x for x in rh]+[16+x for x in R.choice([rh,[0,2,4],[0,4,6,8]])]):
            w=max(-1,min(8,w+R.choice([-2,-1,-1,1,1,2,0])));L[p]=w
    else: L=P['lead'];L=(L+L)[:32]
    ev=[(i,x) for i,x in enumerate(L) if x is not None]
    def near(deg,c):  # strong beats land on the chord
        return min((c+k+7*o for k in(0,2,4) for o in(-1,0,1,2)),key=lambda d:(abs(d-deg),d))
    lead=[]
    for ph in range(4):
        up={0:0,1:0,2:1,3:0}[ph];CH=[4,3][0] if ph<2 else 4
        for j,(i,x) in enumerate(ev):
            b=ph*4+i//8;st=(i%8)*2;c=bars[b];d=x+up
            if ph==1 and i>=24: d=x+R.choice([0,1])
            if ph==3 and i>=24: d=[4,2,1,0][min(3,(i-24)//2)]
            if st%8==0 or (j+1<len(ev) and ev[j+1][0]-i>2): d=near(d,c)
            ln=(ev[j+1][0] if j+1<len(ev) else 32)-i;lead.append([b,st,d,min(ln*2,7),ph])
    if ph==3:
        last=lead[-1];last[2]=near(0,bars[15])
    for b,st,d,ln,ph in lead:
        n=root+12+pit(d);prog=3 if ph!=2 else 4
        while n>84:n-=12
        while n<57:n+=12
        calm.append((at(b,st)+R.randint(-4,6),prog,n,R.randint(78,88)+(6 if st%8==0 else 0),int(ln*s16*.92)))
        if ph in(1,3): hot.append((at(b,st)+R.randint(-3,5),3,n+(12 if n<72 else -12),62,int(ln*s16*.7)))   # doubled an octave away when it's lively
    # a little riff underneath
    rf=R.choice(['x.x..x.xx.x..x..','..x.x...x.x.x...','x..x..x.x..x..x.','x.xx..x.x.xx..x.'])
    for b,c in enumerate(bars):
        for st,x in enumerate(rf):
            if x=='x': hot.append((at(b,st),1,root+12+pit(tri(c)[(st*5+b)%3]+(7 if st%8==4 else 0)),R.randint(46,58),int(1.1*s16)))
    for b,c in enumerate(bars):   # a soft held layer lifts the middle part
        if 8<=b<12:
            for d in tri(c): hot.append((at(b,0),2,root+12+pit(d),44,16*s16-10))
    K,SN,HH=DR[kit];br=kit in('swing','spy')
    for b in range(16):
        fill=b%8==7;half=b%4==3
        for st in range(16):
            v=lambda a:R.randint(a-5,a+5);t=at(b,st)
            if K[st]=='x': hot.append((t,9,36,v(100 if st%8==0 else 86),60));
            if K[st]=='x' and st%8==0: calm.append((t,9,36,v(62),60))
            if SN[st]=='x' and not(fill and st>=12): hot.append((t,9,38 if not br else 40,v(94 if st%8==4 else 58),60))
            if HH[st]=='x': (hot).append((t,9,(51 if br else 46 if half and st==14 else 42),v(66 if st%4==0 else 50),40))
            if st%4==2 and kit!='latin': calm.append((t,9,70,v(44),30))
            if kit=='latin' and 'x..x..x...x.x...'[st]=='x': hot.append((t,9,75,v(64),30))
            if kit in('latin','funk') and '..x.x..x..x.x.x.'[st]=='x': hot.append((t,9,[64,63,62][st%3],v(66),40))
            if kit in('house','surf') and st in(4,12): hot.append((t,9,39 if kit=='house' else 54,v(58),40))
            if fill and st>=12: hot.append((t,9,[50,48,45,43][st-12],v(88),60))
        if b%8==0: hot.append((at(b,0),9,49,84,400))
    prog=[S['bass'],S['ch'],S['pad'],S['l1'],S['l2']];hp=[0,S['ct'],S['pad'],S['l1'] if S['l1'] not in(65,66) else 11]
    n16=16*16*s16;out={}
    for nm,evs,pr in(('',calm,prog),('-hot',hot,hp)):
        m=mido.MidiFile(ticks_per_beat=TPB);tr=mido.MidiTrack();m.tracks.append(tr);tr.append(mido.MetaMessage('set_tempo',tempo=mido.bpm2tempo(P['bpm'])))
        E=[]
        vol={0:104,1:78,2:52,3:104,4:98,9:104} if not nm else {1:70,2:56,3:70,9:112}
        pan={0:64,1:44,2:80,3:70,4:60,9:64} if not nm else {1:92,2:50,3:36,9:64}
        for c,p in enumerate(pr): E.append((0,0,mido.Message('program_change',channel=c,program=p)))
        for c in vol: E+=[(0,1,mido.Message('control_change',channel=c,control=7,value=vol[c])),(0,1,mido.Message('control_change',channel=c,control=10,value=pan[c])),(0,1,mido.Message('control_change',channel=c,control=91,value=44 if c!=0 else 12)),(0,1,mido.Message('control_change',channel=c,control=93,value=10 if c==1 else 0))]
        for rep in range(3):
            for t,c,n,v,l in evs:
                t0=max(0,t+rep*n16);E.append((t0,3,mido.Message('note_on',channel=c,note=int(n),velocity=int(max(1,min(127,v))))));E.append((t0+max(20,int(l)),2,mido.Message('note_off',channel=c,note=int(n))))
        E.sort(key=lambda e:(e[0],e[1]));t=0
        for a,_,msg in E: tr.append(msg.copy(time=a-t));t=a
        mid=f'/tmp/m_{slug}{nm}.mid';m.save(mid);wav=mid[:-4]+'.wav'
        subprocess.run(['fluidsynth','-ni','-q','-g','.55','-r','48000','-F',wav,SF,mid],check=True,capture_output=True)
        a=np.frombuffer(subprocess.run(['ffmpeg','-v','error','-i',wav,'-f','f32le','-ac','2','-ar','48000','-'],capture_output=True).stdout,np.float32).reshape(-1,2).copy();os.remove(wav);out[nm]=a
    ln=16*4*60/P['bpm'];pre=.5;i0=int(round((ln-pre)*48000));i1=int(round((2*ln+.5)*48000))
    import pyloudnorm as pl
    out={k:(np.pad(a,((0,max(0,i1-len(a))),(0,0)))[:i1]) for k,a in out.items()}
    M=pl.Meter(48000);out['-hot']=out['-hot']*10**((M.integrated_loudness(out[''][i0:i1])-1.5-M.integrated_loudness(out['-hot'][i0:i1]))/20);g=10**((-17-M.integrated_loudness((out['']+out['-hot'])[i0:i1]))/20)
    N=int(round(ln*48000));P0=int(pre*48000);X=int(.07*48000);b0=i0+P0;f=np.linspace(0,1,X)[:,None]
    for nm,a in out.items():
        L=a[b0:b0+N].copy();L[-X:]=L[-X:]*np.cos(f*np.pi/2)+a[b0-X:b0]*np.sin(f*np.pi/2)      # the end melts into the bar before the start, so it goes round with no join
        a=np.concatenate([L[-P0:],L,L[:P0]])*g
        subprocess.run(['ffmpeg','-y','-v','error','-f','f32le','-ar','48000','-ac','2','-i','-','-af','alimiter=limit=.89:level=0','-c:a','libmp3lame','-b:a','72k','-joint_stereo','1','-ar','44100',f'music/{slug}{nm}.mp3'],input=a.astype(np.float32).tobytes(),check=True)
    c=out[''][i0:i1]*g;h=out['-hot'][i0:i1]*g
    return dict(len=ln,pre=pre,bpm=P['bpm'],kit=kit,inst=prog,peak=float(np.abs(c+h).max().round(2)),calm=round(float(1)*M.integrated_loudness(c),1),hot=round(M.integrated_loudness(h),1))
if __name__=='__main__':
    J=json.load(open('music/len.json')) if os.path.exists('music/len.json') else {}
    for s in(sys.argv[1:] or sorted(T)): J[s]=make(s);print(s,J[s],flush=True)
    json.dump(J,open('music/len.json','w'))
