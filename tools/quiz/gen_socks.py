# Makes the sock puzzles, and proves each one has only one answer: every list in the bank is checked, the "maybe" words too
import json,random,itertools,re
B={}
for l in open('/home/claude/old/tools/factory/kit/games/pack-it-in/bank.txt'):
    l=l.strip()
    if not l or l[0]=='#':continue
    p=l.split('|');B[p[0]]=(p[1],p[2].split(),set((p[3] if len(p)>3 else '').split()))
for l in open('data/socks2.txt'):
    p=l.strip().split('|')
    if len(p)>2:B[p[0]]=(p[1],p[2].split(),set((p[3] if len(p)>3 else '').split()))
# words from the new lists that could be in an old one
MAY={'boy':'TEDDY BASIL HAMLET OTHELLO','girl':'ROSEMARY GINGER SAFFRON BRIE NEVADA','colour':'GINGER SAFFRON CINNAMON CHALK LINEN PAPRIKA CUSTARD TURMERIC DENIM TOFFEE FUDGE','drink':'GINGER RUMMY','veg':'GINGER GARLIC','fruit':'','tree':'CINNAMON NUTMEG BRANCH TRUNK TWIG','flower':'SAFFRON','country':'BARBADOS GRENADA ANTIGUA TRINIDAD GERMAN','shape':'','fish':'LOBSTER MUSSEL PRAWN OYSTER CRAB SPONGE'}
for k,v in MAY.items():
    if k in B:B[k][2].update(v.split())
    else:print('no list',k)
BY={v[0]:k for k,v in B.items()}
for lab,ws in {'Full of water, usually':'THAMES NILE AMAZON DANUBE RHINE GANGES KETTLE','You keep things in it':'CUPBOARD WARDROBE SAUCEPAN KETTLE TRUNK','Bakers sell it':'CHEESECAKE BROWNIE CRUMBLE','You put it on your dinner':'BASIL THYME PARSLEY OREGANO ROSEMARY CORIANDER CHEDDAR FETA MOZZARELLA CUSTARD PAPRIKA CUMIN GINGER TURMERIC SAFFRON','You’d find it on a bed':'LINEN TEDDY','Rooms in a house':'LIBRARY','Sports':'WHIST POKER','Hats':'TIARA','Insects':'','Parts of the body':'TRUNK COLON PALM','You can play a tune on it':'','It’s got teeth, sort of':'CROCODILE DRAGON JIGSAW','Boats':'','Things in a toolbox':'RULER JIGSAW','Gardeners use one':'TRACTOR TWIG','Parts of a car':'TRUNK','Weapons':'','Baby animals':'','Animals':''}.items():
    if lab in BY:B[BY[lab]][2].update(ws.split())
    else:print('no label',lab)
allw={w for v in B.values() for w in v[1]}|{w for v in B.values() for w in v[2]}
N=['ONE','TWO','THREE','FOUR','FIVE','SIX','SEVEN','EIGHT','NINE','TEN','ELEVEN','TWELVE']
B['number'][2].update(w for w in allw if any(n in w for n in N)); B['palin'][2].update(w for w in allw if w==w[::-1])
SKIP={'hit','baby','cards','box','suit','cricket','car','bed','jump','bread'}&set()
fit={w:{k for k,v in B.items() if w in v[1] or w in v[2]} for w in allw}
random.seed(43);out=json.load(open('data/socks.json'))[:36];usedg={k:0 for k in B};usedp=set();usedw={}
LB={v[0]:k for k,v in B.items()}
for s in out:
    G=[LB[g[0]] for g in s['g']];usedp.add(frozenset(G))
    for k in G:usedg[k]+=1
    for g in s['g']:
        for w in g[1:]:usedw[w]=usedw.get(w,0)+1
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
for want in [1]*10+[2]*14+[3]*16+[5]*14+[7]*10:
    best=None
    for t in range(40000):
        G=random.sample(ks,4)
        if max(usedg[k] for k in G)>=7 or frozenset(G) in usedp:continue
        ws=[];ok=True
        for k in G:
            c=[w for w in B[k][1] if w not in ws and usedw.get(w,0)<6]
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
