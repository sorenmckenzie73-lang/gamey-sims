#!/usr/bin/env python3
"""python3 makelines.py SITE LINES.json   records every Volt line of a game into SITE/snd/voice (same names and index as tools/factory/core/voice.js expects). LINES.json: {"game":["volt|Good evening!",["volt|One seat to the left.","oops"]]}. Moods: host win oops tease tense calm; without one it is guessed from the words
Prints LISTEN for any line the checker isn't sure of. Never ship a game with one unheard."""
import sys,os,json; sys.path.insert(0,os.path.dirname(os.path.abspath(__file__))); from voltvoice import *
S=sys.argv[1].rstrip('/')+'/snd/voice/'; os.makedirs(S,exist_ok=True); X=S+'index.json'; IX=json.load(open(X)) if os.path.exists(X) else {}; M=0xffffffff
def b36(n):
    s=''
    while 1:
        n,r=divmod(n,36); s='0123456789abcdefghijklmnopqrstuvwxyz'[r]+s
        if not n: return s
clean=lambda t:re.sub(r'\s+',' ',re.sub(r'<[^>]*>',' ',t).replace('&amp;','and')).strip()
def vid(w,t):
    a,b=0x811c9dc5,5381
    for c in w+'|'+clean(t): n=ord(c); a=((a^n)*16777619)&M; b=(b*33+n)&M
    return b36(a)+b36(b%1296).rjust(2,'0')
bad=[]
for g,L in json.load(open(sys.argv[2])).items():
    for l in L:
        l,mood=l if isinstance(l,list) else (l,None); w,t=l.split('|',1); i=vid(w,t)
        if w!='volt' or not clean(t) or os.path.exists(S+i+'.mp3') and i in IX: continue
        a,s,h=say(clean(t),mood=mood); mp3(a,S+i+'.mp3'); IX[i]=round(len(a)/240)
        if s<.93: bad.append((t,h)); print('LISTEN',round(s,2),t,'| heard:',h,flush=True)
json.dump(dict(sorted(IX.items())),open(X,'w'),separators=(',',':')); print(len(IX),'lines ready,',len(bad),'to listen to')
