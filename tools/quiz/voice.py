import sys,json,os,re,time; sys.path.insert(0,'/home/claude/voice'); from voltvoice import *
Q='/home/claude/quiz/'; M=0xffffffff
def b36(n):
    s=''
    while 1:
        n,r=divmod(n,36); s='0123456789abcdefghijklmnopqrstuvwxyz'[r]+s
        if not n: return s
def ident(t):
    t=re.sub(r'\s+',' ',t).strip(); a,b=0x811c9dc5,5381
    for c in 'volt|'+t: n=ord(c); a=((a^n)*16777619)&M; b=(b*33+n)&M
    return b36(a)+b36(b%1296).rjust(2,'0')
def rows(f): return [l.rstrip('\n').split('|') for l in open(Q+'data/'+f) if l.strip() and l[0]!='#']
J=[(t,m) for g in json.load(open(Q+'data/lines.json')).values() for t,m in g.values()]
J+=[(r[2],'ask') for r in rows('bank1.txt')+rows('bank2.txt')+rows('bank3.txt')]
J+=[(r[1],'host') for r in rows('board.txt')]
J+=[(r[1],'host') for r in rows('truth.txt')]
J+=[(r[0],'ask') for r in rows('near.txt')]
J+=[(r[5],'host') for r in rows('places.txt')]
J+=[(c,'tease') for r in rows('whatami.txt') for c in r[2:7]]
# everything a player has to answer gets read, so these go first
K=[(r[0],'ask') for r in rows('quick.txt')]
K+=[(x,'ask') for x in json.load(open(Q+'data/say.json'))]
K+=[(r[2],'host') for r in rows('lands.txt')]
seen=set();N=[]
for k in range(max(len(J),len(K))):
    for L_ in (K,J):
        if k<len(L_) and L_[k][0] not in seen: seen.add(L_[k][0]); N.append(L_[k])
J=N
if __name__=='__main__':
    L=Q+'voice/log.json'; R=json.load(open(L)) if os.path.exists(L) else {}; print(len(J),'lines',flush=True); t0=time.time()
    for k,(t,m) in enumerate(J):
        i=ident(t); o=Q+'voice/'+i+'.mp3'
        if os.path.exists(o): continue
        try: a,s,h=say(t,mood=m); mp3(a,o+'.t.mp3','64k'); os.replace(o+'.t.mp3',o); R[t]=[round(s,3),h,i]
        except Exception as e: R[t]=[0,'ERR '+repr(e),i]
        if k%5==0: json.dump(R,open(L,'w'),ensure_ascii=False); print(k,round(time.time()-t0),flush=True)
    json.dump(R,open(L,'w'),ensure_ascii=False); print('ALL DONE',flush=True)
