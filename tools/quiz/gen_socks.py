# Makes the sock puzzles, and proves each one has only one answer: every list in the bank is checked, the "maybe" words too
import json,random,itertools,re
B={}
for l in open('/home/claude/old/tools/factory/kit/games/pack-it-in/bank.txt'):
    l=l.strip()
    if not l or l[0]=='#':continue
    p=l.split('|');B[p[0]]=(p[1],p[2].split(),set((p[3] if len(p)>3 else '').split()))
allw={w for v in B.values() for w in v[1]}|{w for v in B.values() for w in v[2]}
N=['ONE','TWO','THREE','FOUR','FIVE','SIX','SEVEN','EIGHT','NINE','TEN','ELEVEN','TWELVE']
B['number'][2].update(w for w in allw if any(n in w for n in N)); B['palin'][2].update(w for w in allw if w==w[::-1])
SKIP={'hit','baby','cards','box','suit','cricket','car','bed','jump','bread'}&set()
fit={w:{k for k,v in B.items() if w in v[1] or w in v[2]} for w in allw}
random.seed(41);out=[];usedg={k:0 for k in B};usedp=set();usedw={}
def unique(ws):
    ws=frozenset(ws);g={k:[w for w in ws if k in fit[w]] for k in B};g={k:v for k,v in g.items() if len(v)>=4};sols=set()
    o=sorted(ws,key=lambda w:sum(w in v for v in g.values()))
    def go(rem,acc,used):
        if len(sols)>1:return
        if not rem:sols.add(frozenset(acc));return
        w=next(x for x in o if x in rem)
        for k,v in g.items():
            if k in used or w not in v:continue
            r=[x for x in v if x in rem and x!=w]
            for c in itertools.combinations(r,3):
                s=frozenset((w,)+c);go(rem-s,acc|{s},used|{k})
                if len(sols)>1:return
    go(ws,frozenset(),frozenset());return len(sols)==1
ks=list(B)
for want in [1]*6+[3]*8+[5]*12+[7]*10:
    best=None
    for t in range(60000):
        G=random.sample(ks,4)
        if max(usedg[k] for k in G)>=4 or frozenset(G) in usedp:continue
        ws=[];ok=True
        for k in G:
            c=[w for w in B[k][1] if w not in ws and usedw.get(w,0)<3]
            if len(c)<4:ok=False;break
            # words that could fit another drawer are the tricky ones
            c.sort(key=lambda w:-len(fit[w]&(set(G)-{k}))*want/4+random.random()*2);ws+=c[:4]
        if not ok:continue
        tr=sum(len(fit[w]&set(G))>1 for w in ws);sc=-abs(tr-want)-sum(usedg[k] for k in G)*.25
        if (best is None or sc>best[0]) and unique(ws):best=(sc,G,ws,tr)
        if best and t>2500:break
    sc,G,ws,tr=best;usedp.add(frozenset(G))
    for k in G:usedg[k]+=1
    for w in ws:usedw[w]=usedw.get(w,0)+1
    o=sorted(range(4),key=lambda i:sum(len(fit[w]&set(G)) for w in ws[i*4:i*4+4]))
    out.append({'t':tr,'g':[[B[G[i]][0]]+ws[i*4:i*4+4] for i in o]})
json.dump(out,open('data/socks.json','w'),ensure_ascii=False)
for p in out[:4]+out[-5:]:print(p['t'],' // '.join(g[0]+': '+' '.join(g[1:]) for g in p['g']))
print(len(out),max(usedg.values()),[p['t'] for p in out])
