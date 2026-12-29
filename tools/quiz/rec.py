# records every line in /tmp/rq/*.json (lists of lines) as say/ID.mp3, each one listened back to. Run it twice at once:  python3 rec.py 0 ; python3 rec.py 1
import sys,json,os,time,glob;sys.path.insert(0,'/home/claude/classic');sys.path.insert(0,'/home/claude/quiz')
from voltsay import say2,heard
from voice import ident
import voltsay;voltsay.snd.engine(1)
k0=sys.argv[1];O='/home/claude/quiz/say/';LOG=f'/home/claude/quiz/say/log{k0}.json';R=json.load(open(LOG)) if os.path.exists(LOG) else {};t0=time.time();n=0;idle=0
import re
def spoken(t): return re.sub(r'\s+',' ',t.replace('’',"'").replace('‘',"'").replace('“','"').replace('”','"').replace('…','.').replace('*','')).strip()
while True:
    todo=[]
    for f in sorted(glob.glob('/tmp/rq/*.json')):
        try: todo+=[t for t in json.load(open(f)) if not os.path.exists(O+ident(t)+'.mp3') and not os.path.exists('/home/claude/quiz/voicefilm/'+ident(t)+'.mp3')]
        except Exception: pass
    todo=list(dict.fromkeys(todo))
    if k0=='1': todo.reverse()
    if not todo:
        idle+=1
        if idle>2160: break
        time.sleep(10);continue
    idle=0
    for t in todo[:60]:
        i=ident(t);o=O+i+'.mp3'
        if os.path.exists(o): continue
        try: os.close(os.open(O+i+'.lock',os.O_CREAT|os.O_EXCL))
        except FileExistsError:
            if time.time()-os.path.getmtime(O+i+'.lock')<180: continue
        c=spoken(t);best=None
        try:
            for p in(1.05,1.0,.95,1.1):
                b=say2(c,O+i+'.t'+k0+'.mp3',pace=p);s,h=heard(c,b)
                if best is None or s>best[0]: best=(s,h);os.replace(O+i+'.t'+k0+'.mp3',o)
                else: os.remove(O+i+'.t'+k0+'.mp3')
                if s>=.86 or(len(c)<14 and s>=.6): break
            R[i]=[t,round(best[0],2),best[1] if best[0]<.86 else '']
        except Exception as e: R[i]=[t,0,repr(e)[:90]]
        try: os.remove(O+i+'.lock')
        except OSError: pass
        n+=1
        if n%20==0: print(n,round(time.time()-t0),'left',len(todo),'low',sum(v[1]<.8 for v in R.values()),flush=True);json.dump(R,open(LOG+'.t','w'),ensure_ascii=False);os.replace(LOG+'.t',LOG)
    json.dump(R,open(LOG+'.t','w'),ensure_ascii=False);os.replace(LOG+'.t',LOG)
