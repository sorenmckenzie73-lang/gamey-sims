"""Makes a 1000 by 1500 Pinterest pin. Needs Pillow.
python3 pin.py PICTURE OUT.png --title "Draw this house in one line" [--line "It only works from two corners"] [--ground "#1b0f3f"] [--button "Try it"]"""
import os,sys
from PIL import Image,ImageDraw,ImageFont
a=sys.argv[1:];o=lambda k,d='':a[a.index(k)+1] if k in a else d
if len(a)<2 or not o('--title'):print(__doc__);sys.exit(1)
AS=os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','assets');W,H=1000,1500;im=Image.new('RGB',(W,H),o('--ground','#1b0f3f'));d=ImageDraw.Draw(im);F=lambda n,s:ImageFont.truetype(os.path.join(AS,n+'.ttf'),s)
fix=lambda t:t.replace("'",'’')
def wrap(t,f,w):
    L=['']
    for x in t.split():
        if d.textlength((L[-1]+' '+x).strip(),font=f)<=w:L[-1]=(L[-1]+' '+x).strip()
        else:L.append(x)
    return L
s=128;T=fix(o('--title'))
while len(wrap(T,F('londrina',s),860))>4 or max(d.textlength(x,font=F('londrina',s)) for x in T.split())>860:s-=6
y=84
for x in wrap(T,F('londrina',s),860):d.text((70,y),x,font=F('londrina',s),fill='#ffd23f');y+=int(s*1.04)
y+=22
for x in wrap(fix(o('--line')),F('rubik',42),860) if o('--line') else []:d.text((70,y),x,font=F('rubik',42),fill='#fff');y+=56
y+=34;box=(860,1500-190-y);p=Image.open(a[0]).convert('RGB');r=box[0]/p.width
if p.height*r>box[1]:r=box[1]/p.height
p=p.resize((round(p.width*r),round(p.height*r)),Image.LANCZOS);m=Image.new('L',p.size,0);ImageDraw.Draw(m).rounded_rectangle((0,0,p.width-1,p.height-1),30,fill=255);im.paste(p,((W-p.width)//2,y+(box[1]-p.height)//2),m)
f=F('rubik',40);b=fix(o('--button','Read how'));w=d.textlength(b,font=f)+76;d.rounded_rectangle((70,1366,70+w,1446),24,fill='#5dff7a');d.text((108,1406),b,font=f,fill='#1a0f38',anchor='lm');d.text((930,1406),'Gamey Sims',font=F('londrina',52),fill='#fff',anchor='rm');im.save(a[1]);print(a[1])
