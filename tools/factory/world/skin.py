# paints the pixel menu frames for the three worlds into site/img/ui/px<game>-*.webp. One art pixel = 6 picture pixels.
from PIL import Image,ImageDraw
import os
O='/home/claude/site/img/ui/';K='#17121c'
def new(w,h):
    im=Image.new('RGBA',(w,h));return im,ImageDraw.Draw(im)
def save(im,n):im.resize((im.width*6,im.height*6),0).save(O+n+'.webp',lossless=True)
def mix(a,b,t):
    A=[int(a[i:i+2],16) for i in(1,3,5)];B=[int(b[i:i+2],16) for i in(1,3,5)];return tuple(int(x+(y-x)*t) for x,y in zip(A,B))+(255,)
def slab(w,h,c,rivet=0,drip=None):
    im,d=new(w,h);hi=mix(c,'#ffffff',.38);lo=mix(c,'#000000',.32);lo2=mix(c,'#000000',.5)
    for x0,y0,x1,y1 in((2,0,w-3,h-1),(1,1,w-2,h-2),(0,2,w-1,h-3)):d.rectangle((x0,y0,x1,y1),fill=K)
    d.rectangle((2,2,w-3,h-3),fill=lo2);d.rectangle((2,2,w-3,h-6),fill=c);d.rectangle((3,2,w-4,2),fill=hi);d.rectangle((2,3,2,h-7),fill=hi);d.rectangle((w-3,3,w-3,h-7),fill=lo);d.rectangle((2,h-7,w-3,h-7),fill=lo)
    for x in range(4,10):
        for y in range(5,h-8):
            if (x*7+y*13)%11==0:d.point((x,y),fill=lo);d.point((w-1-x,y+(x%2)),fill=hi if (x+y)%3 else lo)
    if rivet:
        for x in(5,w-7):d.rectangle((x,h//2-3,x+1,h//2-2),fill=K);d.point((x,h//2-3),fill=hi)
    if drip:
        for i,x in enumerate(list(range(2,10))+list(range(w-10,w-2))):d.line((x,1,x,1+[2,3,2,1,2,4,2,1][i%8]),fill=drip)
        d.line((3,1,w-4,1),fill=drip)
    return im
def panel(kind):
    w,h=120,110;im,d=new(w,h)
    if kind=='dino':   # hide stretched on a frame of bones
        d.rectangle((6,6,w-7,h-7),fill=K);d.rectangle((8,8,w-9,h-9),fill='#6b4630');d.rectangle((10,10,w-11,h-11),fill='#7d5438')
        for x,y in((13,14),(15,18),(12,19),(17,13),(14,15)):
            for X in(x,w-1-x):
                for Y in(y,h-1-y):d.rectangle((X,Y,X+1,Y),fill='#6b4630')
        B,H,L='#efe2c0','#fff8e2','#bfa980'
        for y in(2,h-10):d.rectangle((8,y,w-9,y+7),fill=K);d.rectangle((8,y+1,w-9,y+6),fill=B);d.rectangle((8,y+1,w-9,y+1),fill=H);d.rectangle((8,y+5,w-9,y+6),fill=L)
        for x in(2,w-10):d.rectangle((x,8,x+7,h-9),fill=K);d.rectangle((x+1,8,x+6,h-9),fill=B);d.rectangle((x+1,8,x+1,h-9),fill=H);d.rectangle((x+5,8,x+6,h-9),fill=L)
        for cx in(8,w-9):
            for cy in(8,h-9):
                s=-1 if cx<60 else 1;t=-1 if cy<55 else 1
                for a,b in((s*4,0),(0,t*4),(0,0)):d.ellipse((cx+a-5,cy+b-5,cx+a+5,cy+b+5),fill=K)
                for a,b in((s*4,0),(0,t*4),(0,0)):d.ellipse((cx+a-4,cy+b-4,cx+a+4,cy+b+4),fill=B)
                d.point((cx-2,cy-2),fill=H);d.rectangle((cx-3,cy-3,cx-2,cy-3),fill=H)
                # vine lashing
                for i in range(-3,4):d.point((cx+i,cy-i*s*t),fill='#3f7a3a');d.point((cx+i,cy-i*s*t+1),fill='#2b5a2c')
        for x,y in((19,4),(20,5),(21,4),(w-24,h-6),(w-23,h-7),(w-22,h-6)):d.point((x,y),fill='#4f9a45')
    if kind=='ocean':  # ship planks, rope round the edge, sea things growing on it
        d.rectangle((3,3,w-4,h-4),fill=K);d.rectangle((5,5,w-6,h-6),fill='#2f5f73');d.rectangle((9,9,w-10,h-10),fill='#264f63')
        def rope(x,y,i):
            q=i%5;d.rectangle((x-1,y-1,x+1,y+1),fill=['#e8cf94','#e8cf94','#c9a765','#8a6a38','#d9bb7c'][q])
        for i,x in enumerate(range(6,w-5)):
            for y in(5,h-6):rope(x,y,i+(y>9)*2)
        for i,y in enumerate(range(6,h-5)):
            for x in(5,w-6):rope(x,y,i+(x>9)*2)
        def star(cx,cy,c,l):
            pts=[(0,-5),(0,-4),(0,-3),(-1,-2),(0,-2),(1,-2),(-5,-1),(-4,-1),(-3,-1),(-2,-1),(-1,-1),(0,-1),(1,-1),(2,-1),(3,-1),(4,-1),(5,-1),(-3,0),(-2,0),(-1,0),(0,0),(1,0),(2,0),(3,0),(-2,1),(-1,1),(0,1),(1,1),(2,1),(-3,2),(-2,2),(-1,2),(1,2),(2,2),(3,2),(-3,3),(-4,4),(3,3),(4,4)]
            for a,b in pts:d.rectangle((cx+a-1,cy+b-1,cx+a+1,cy+b+1),fill=K)
            for a,b in pts:d.point((cx+a,cy+b),fill=c)
            for a,b in((0,-3),(-2,-1),(2,-1),(0,1)):d.point((cx+a,cy+b),fill=l)
        star(9,10,'#ff8a5a','#ffd0a0');star(w-10,h-11,'#ffb84a','#fff0b0')
        for cx,cy,f in((w-9,9,1),(9,h-9,-1)):
            for a,l in((-6,7),(-3,11),(0,9),(3,12),(6,6)):
                y0,y1=(cy-6,cy-6+l) if f>0 else (cy+6-l,cy+6)
                d.rectangle((cx+a-1,y0-1,cx+a+2,y1+1),fill=K)
            for a,l in((-6,7),(-3,11),(0,9),(3,12),(6,6)):
                y0,y1=(cy-6,cy-6+l) if f>0 else (cy+6-l,cy+6)
                d.rectangle((cx+a,y0,cx+a+1,y1),fill='#f0609a');d.line((cx+a,y0,cx+a,y1),fill='#ff9ac4')
    if kind=='town':   # brick wall with street lamps bolted on
        d.rectangle((1,3,w-2,h-1),fill=K);d.rectangle((0,1,w-1,8),fill=K);d.rectangle((1,2,w-2,7),fill='#d9cdb8');d.rectangle((1,2,w-2,3),fill='#f6eddc');d.rectangle((1,6,w-2,7),fill='#a89a86')
        d.rectangle((3,9,w-4,h-3),fill='#e0d2bd');cs=['#b5533c','#a34632','#c4634a']
        for r,y in enumerate(range(9,h-3,4)):
            for x0 in(3,w-17):
                for k in range(-1,3):
                    x=x0+k*7+(r%2)*3;a=max(x,x0);b=min(x+5,x0+13)
                    if b>=a:d.rectangle((a,y,b,min(y+2,h-4)),fill=cs[(r*3+k)%3])
        d.rectangle((14,12,w-15,h-8),fill=K);d.rectangle((15,13,w-16,h-9),fill='#2d4a5c');d.rectangle((17,15,w-18,h-11),fill='#355a70');d.rectangle((3,h-6,w-4,h-3),fill='#8f8378')
        for x in(3,w-13):
            d.rectangle((x+2,12,x+7,22),fill=K);d.rectangle((x+3,14,x+6,20),fill='#ffd86a');d.rectangle((x+4,15,x+5,17),fill='#fffbe0');d.rectangle((x+1,11,x+8,12),fill=K)
    save(im,'px'+kind+'-panel')
P={'dino':dict(btn='#5f8a4a',go='#e8622c',gold='#e8a92a',small='#7f8c79',plate='#4f8f4a',amber='#e8a92a',paper='#f3e4bf'),
   'ocean':dict(btn='#2f8fa8',go='#ff7a5a',gold='#f0b43a',small='#3f7f98',plate='#ef6a8a',amber='#f0b43a',paper='#e6f1e4'),
   'town':dict(btn='#3f74b0',go='#3fa85a',gold='#e8a92a',small='#5f7488',plate='#c8443c',amber='#e8a92a',paper='#f6ecd8')}
for k,p in P.items():
    panel(k)
    for n in('btn','go','gold','small','amber'):save(slab(70,22,p[n],k=='town',{'dino':'#86c25a','ocean':None,'town':None}[k] if n in('btn','go') else None),f'px{k}-{n}')
    save(slab(93,28,p['plate'],1),f'px{k}-plate')
    im,d=new(73,73);d.rectangle((1,0,71,72),fill=K);d.rectangle((0,1,72,71),fill=K);d.rectangle((2,2,70,70),fill=p['paper']);d.rectangle((2,67,70,70),fill=mix(p['paper'],'#6a4a2a',.3))
    for x,y in((2,2),(70,2),(2,66),(70,66)):d.point((x,y),fill=mix(p['paper'],'#6a4a2a',.45))
    save(im,f'px{k}-paper')
