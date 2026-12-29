# reads out the lines in /tmp/dl.json in the channel's original voice, each one listened back to; saves voicefilm/ID.mp3
import sys,json,os,time;sys.path.insert(0,'/home/claude/classic');sys.path.insert(0,'/home/claude/quiz');from cv import say,heard;from voice import ident,Q
J=json.load(open((sys.argv[3] if len(sys.argv)>3 else '/tmp/dl.json')));S=json.load(open('/tmp/shard.json')) if 0 else None;k0,n0=int(sys.argv[1]),int(sys.argv[2])
L=sorted(J.items(),key=lambda x:(x[1][1]!='ask'));L=[t for t,_ in L][::-1 if k0 else 1];R={};t0=time.time();done=0
for k,t in enumerate(L):
    o=Q+'voicefilm/'+ident(t)+'.mp3'
    if os.path.exists(o): continue
    c=t.replace('’',"'").replace('…','.').replace('*','');best=None
    try:
        for p in(1.05,1.0,.95,1.1):
            b=say(c,o+'.t.mp3',pace=p,rate='56k');s,h=heard(c,b)
            if best is None or s>best[0]: best=(s,h);os.replace(o+'.t.mp3',o)
            else: os.remove(o+'.t.mp3')
            if s>=.86 or(len(c)<14 and s>=.7): break
        if best[0]<.8: R[t]=[round(best[0],2),best[1]]
    except Exception as e: R[t]=[0,repr(e)[:90]]
    done+=1
    if done%20==0: print(k,len(L),round(time.time()-t0),len(R),flush=True);json.dump(R,open(f'/tmp/dv{k0}.json','w'),ensure_ascii=False,indent=0)
json.dump(R,open(f'/tmp/dv{k0}.json','w'),ensure_ascii=False,indent=0);print('VOICES DONE',done,len(R),flush=True)
