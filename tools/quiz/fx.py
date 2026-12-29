# The noises a quiz makes, played on real recorded instruments (FluidR3 GM, MIT). -> fx/NAME.mp3
import mido,subprocess,os,numpy as np
SF='/usr/share/sounds/sf2/FluidR3_GM.sf2'
# name: [(time s, program or 'd' for drums, note, velocity, length s)...], loudness peak
C=[72,76,79,84]
def arp(p,ns,dt,v,l,t=0): return [(t+i*dt,p,n,v,l) for i,n in enumerate(ns)]
F={
'tap':([(0,115,79,70,.1),(0,12,84,50,.12)],.35),
'pick':([(0,12,79,80,.15),(.05,12,86,86,.2)],.45),
'tick':([(0,115,88,90,.06)],.42),'tock':([(0,115,81,90,.06)],.42),
'last':([(0,47,45,96,.3),(0,115,88,100,.06),(0,14,81,60,.2)],.6),
'pop0':([(0,12,72,96,.15),(0,45,72,80,.1)],.5),'pop1':([(0,12,76,96,.15),(0,45,76,80,.1)],.5),'pop2':([(0,12,79,96,.15),(0,45,79,80,.1)],.5),'pop3':([(0,12,84,96,.15),(0,45,84,80,.1)],.5),
'win':(arp(9,[84,88,91,96],.055,96,.6)+[(.16,61,n,92,.45) for n in(67,72,76,79)]+[(.0,61,n,84,.12) for n in(60,64,67)]+[(.16,'d',49,70,.8)],.75),
'lose':([(0,59,63,92,.24),(.26,59,62,92,.24),(.52,59,61,92,.24),(.78,59,60,96,.62),(.78,58,36,84,.6)],.6),
'stop':([(0,47,38,104,.4),(0,58,36,96,.3),(0,'d',41,96,.3)],.7),
'shut':([(0,'d',35,120,.2),(0,'d',37,90,.1),(0,47,36,90,.2)],.7),
'hit':([(0,55,60,112,.7),(0,55,48,104,.7),(0,'d',49,104,1.4),(0,'d',36,120,.3),(0,47,36,110,.6)],.85),
'whoosh':([(0,119,60,100,.42)],.4),
'rise':([(i*.055,'d',38,30+i*5,.05) for i in range(16)]+[(0,119,60,90,.95)]+[(i*.11,48,60+k,60+i*5,.12) for i,k in enumerate([0,2,4,5,7,9,11,12])],.55),
'shine':(arp(9,[96,100,103,108],.05,78,.7)+arp(46,[84,88,91,96,100],.035,60,.5),.35),
'ring':(arp(14,[84,84,84],.17,86,.5)+arp(9,[96,96,96],.17,60,.4),.5),
'buzz':([(0,58,41,110,.32),(0,61,42,96,.32),(0,17,41,96,.32)],.6),
'cheer':([(0,126,62,96,2.6),(0,126,69,84,2.6),(0,'d',49,100,1.6),(0,'d',36,110,.3)]+[(i*.12,56,n,104,.13 if i<3 else .8) for i,n in enumerate([72,72,72,79])]+[(i*.12,61,n-12,100,.13 if i<3 else .8) for i,n in enumerate([72,72,72,79])]+[(.36,61,n,96,.8) for n in(64,67,72)]+arp(9,[84,88,91,96],.05,90,.6,.36),.8),
'drum':([(i*.045,'d',38,34+i*4,.05) for i in range(20)]+[(.92,'d',49,90,1),(.92,'d',36,110,.3)],.6),
'thud':([(0,'d',35,110,.2),(0,'d',41,90,.2)],.6),
'stamp':([(0,'d',36,110,.1),(0,115,60,100,.08),(0,'d',39,60,.08)],.6),
'page':([(0,121,72,70,.1),(0,'d',69,60,.1)],.3)}
for k in range(48,89,4): F['p%d'%k]=([(0,0,k,96,2.0)],.8)   # a piano, a note every four keys
os.makedirs('fx',exist_ok=True)
for name,(N,pk) in F.items():
    m=mido.MidiFile(ticks_per_beat=480);tr=mido.MidiTrack();m.tracks.append(tr);E=[];pr=[];tk=lambda s:int(s*960)
    for t,p,n,v,l in N:
        if p=='d': c=9
        else:
            if p not in pr: pr.append(p);k=len(pr)-1;k+=k>=9;E+=[(0,0,mido.Message('program_change',channel=k,program=p)),(0,1,mido.Message('control_change',channel=k,control=91,value=30))]
            c=pr.index(p);c+=c>=9
        E+=[(tk(t+.05),2,mido.Message('note_on',channel=c,note=n,velocity=min(127,v))),(tk(t+.05+l),1,mido.Message('note_off',channel=c,note=n))]
    E.sort(key=lambda e:(e[0],e[1]));t=0
    for a,_,g in E: tr.append(g.copy(time=a-t));t=a
    m.save('/tmp/fx.mid');subprocess.run(['fluidsynth','-ni','-q','-g','.5','-r','48000','-F','/tmp/fx.wav',SF,'/tmp/fx.mid'],check=True,capture_output=True)
    a=np.frombuffer(subprocess.run(['ffmpeg','-v','error','-i','/tmp/fx.wav','-f','f32le','-ac','1','-ar','48000','-'],capture_output=True).stdout,np.float32).copy()
    e=np.where(np.abs(a)>.004*np.abs(a).max())[0];a=a[max(0,e[0]-48):e[-1]+1];mx=int(48000*(3.4 if name=='cheer' else max(t+l for t,_,_,_,l in N)+.75));a=a[:mx];k=min(len(a),int(48000*.12));a[-k:]*=np.linspace(1,0,k)**2;a=a/np.abs(a).max()*pk
    subprocess.run(['ffmpeg','-y','-v','error','-f','f32le','-ar','48000','-ac','1','-i','-','-c:a','libmp3lame','-b:a','72k','fx/'+name+'.mp3'],input=a.astype(np.float32).tobytes(),check=True);print(name,round(len(a)/48000,2),round(float(np.sqrt((a**2).mean())),3))
