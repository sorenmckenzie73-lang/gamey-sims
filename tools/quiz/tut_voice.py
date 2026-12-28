import sys,json,os; sys.path.insert(0,'/home/claude/voice'); from voltvoice import *
H=json.load(open('howto.json'));T=json.load(open('games.json'));O='/home/claude/tut/v/'
L=[('c1','On a phone or a tablet, just tap. On a computer, click, or use the keys.'),('st','And this is how you get your stars.'),('c1n','On a phone, tap the box and type. On a computer, just type.'),('e1','That’s all there is to it. Come and have a go. It’s free to try, at Gamey Sims.')]
for g in 'top-floor six-down goose-on-the-loose pull-the-other-one on-the-line near-enough wish-you-were-here name-the-lot odd-socks what-am-i hurry-up zoomed-in whose-shadow odd-duck flag-day put-it-together gone-missing this-or-that name-that-tune how-many'.split():
    L.append((g+'-0','Here’s how to play '+T[g]['title']+'.'));L+=[(f'{g}-{i+1}',s[0]) for i,s in enumerate(H[g]['s'])]
for k,t in L:
    o=O+k+'.mp3'
    if os.path.exists(o): continue
    a,s,h=say(t,mood='host'); mp3(a,o); print(k,round(s,2),round(len(a)/HZ,1),h if s<.9 else '',flush=True)
print('DONE')
