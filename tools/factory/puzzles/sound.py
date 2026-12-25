# soft music and a tap on every move, made from scratch so there is nothing to license: sound.py silent.mp4 out.mp4 first gap count seed
import sys,numpy as np,subprocess,wave
a,o=sys.argv[1:3];t0,gap=map(float,sys.argv[3:5]);n=int(sys.argv[5]);sd=int(sys.argv[6]);R=44100
D=float(subprocess.check_output(['ffprobe','-v','error','-show_entries','format=duration','-of','csv=p=0',a]));N=int(D*R);L=np.zeros(N+R*3,np.float32);r=np.random.default_rng(sd)
def note(t,f,d,v,k=0):
    m=int(d*R);x=np.arange(m)/R;e=np.exp(-x*(3.2/d))*np.minimum(1,x*200);s=np.sin(2*np.pi*f*x)+.32*np.sin(4*np.pi*f*x)*np.exp(-x*9)+.12*np.sin(6*np.pi*f*x)*np.exp(-x*16);i=int(t*R);L[i:i+m]+=(s*e*v).astype(np.float32) if i+m<len(L) else 0
key=196*2**(r.integers(0,5)/12);ch=[[0,4,7,11],[9,12,16,19],[5,9,12,16],[7,11,14,17]];b=60/104
for q in range(int(D/b/2)+1):
    c=ch[q//4%4]
    if q%4==0:note(q*b*2,key*2**(c[0]/12)/2,2.4,.16)
    for j in range(2):note(q*b*2+j*b,key*2*2**(c[(q+j*2)%4]/12),.9,.055)
for i in range(n):
    t=t0+i*gap
    if t<D-3:note(t,key*2*2**([0,2,4,7,9,12,14,16][i%8]/12),.35,.2)
for i,k in enumerate([0,4,7,12,16]):note(D-2.6+i*.09,key*2*2**(k/12),1.1,.16)
L=np.tanh(L[:N]*1.3);L[-R//3:]*=np.linspace(1,0,R//3);w=wave.open('/tmp/s.wav','wb');w.setnchannels(1);w.setsampwidth(2);w.setframerate(R);w.writeframes((L*30000).astype(np.int16).tobytes());w.close()
subprocess.run(['ffmpeg','-v','error','-y','-i',a,'-i','/tmp/s.wav','-c:v','copy','-af','loudnorm=I=-16:TP=-1.5','-c:a','aac','-b:a','160k','-movflags','+faststart','-shortest',o],check=True)
