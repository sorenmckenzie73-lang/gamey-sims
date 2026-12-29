# The facing sheet: every vehicle drawn heading DOWN the screen, with its name. Look at it before anything ships. python3 face.py web/w/cars out.png
import json,sys
from PIL import Image,ImageDraw
j=json.load(open(sys.argv[1]+'.json'));im=Image.open(sys.argv[1]+'.webp').convert('RGBA');n=len(j['names']);b=Image.new('RGBA',(5*260,-(-n//5)*230),(120,150,120,255));d=ImageDraw.Draw(b)
for i,k in enumerate(j['names']):
    s=j['at'][i*32+4];t=im.crop((s[0],s[1],s[0]+s[2],s[1]+s[3]));z=min(220/t.width,180/t.height);b.alpha_composite(t.resize((int(t.width*z),int(t.height*z))),(i%5*260+15,i//5*230+30));d.text((i%5*260+15,i//5*230+8),k+': front should be at the bottom',fill='white')
b.convert('RGB').save(sys.argv[2])
