# picks four of the crew for each of the 20 rounds of Which One Are You?, one for each sort of answer
import random
R=random.Random(5);B=dict(b='pirate knight racer fire space gym karate boxer viking cowboy ski pilot rock super'.split(),c='judge science wizard magic detective doctor teach photo king queen news build'.split(),k='chef baker garden florist farmer nurse post bubble sweets party'.split(),s='dj clown sing surf jester ninja sleep skate punk tennis'.split())
A=[l.strip().split('|') for l in open('data/crew3.txt') if l.strip()];out=[]
P={k:[a for a in A if a[1] in 'ap' and (a[3] if a[1]=='a' else a[2]) in v] for k,v in B.items()}
for k in P: R.shuffle(P[k]);print(k,len(P[k]))
used=set()
for i in range(100):
    # everybody turns up before anybody comes back, and never in the same company
    if i:
        for k in P:
            if i%len(P[k])==0: R.shuffle(P[k])
    t='|'.join(P[k][i%len(P[k])][0] for k in 'bcks')
    assert t not in used;used.add(t);out.append(t)
open('data/who.txt','w').write('\n'.join(out)+'\n')
