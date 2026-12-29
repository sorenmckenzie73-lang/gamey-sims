# Effekseer needs a graphics card. So it's played once here, and saved as a strip of pictures any browser can copy. python3 effects.py OUTDIR
# Put your own .efk or .efkefc files (made in the free Effekseer editor) in res/ and add them to LIST. Then our own: boom, smoke, splash, hit, dust, heal.
import sys,os,io,json,base64,functools,threading,http.server
import numpy as np
from PIL import Image
from playwright.sync_api import sync_playwright
HERE=os.path.dirname(os.path.abspath(__file__));O=sys.argv[1];os.makedirs(O,exist_ok=True)
LIST=[('beam','Laser01',[0,1.5,9],9,90),('zap','Laser02',[0,1.5,16],15,130),('ring','Simple_Ring_Shape1',[5,4,7],9.5,56),('trail','Simple_Track1',[5,4,8],17,80)]
PAGE="""<canvas id=c width=256 height=256></canvas><script src=effekseer.min.js></script><script>
let gl,ctx;const go=new Promise(r=>effekseer.initRuntime('effekseer.wasm',()=>{gl=c.getContext('webgl',{premultipliedAlpha:true,alpha:false,preserveDrawingBuffer:true});ctx=effekseer.createContext();ctx.init(gl);r()},()=>r('bad')));
const persp=(f,n,z)=>{const t=1/Math.tan(f/2);return new Float32Array([t,0,0,0,0,t,0,0,0,0,(z+n)/(n-z),-1,0,0,2*z*n/(n-z),0])};
const look=(e,k)=>{const s=(a,b)=>a.map((v,i)=>v-b[i]),N=a=>{const l=Math.hypot(...a);return a.map(v=>v/l)},X=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]],d=(a,b)=>a[0]*b[0]+a[1]*b[1]+a[2]*b[2];const z=N(s(e,k)),x=N(X([0,1,0],z)),y=X(z,x);return new Float32Array([x[0],y[0],z[0],0,x[1],y[1],z[1],0,x[2],y[2],z[2],0,-d(x,e),-d(y,e),-d(z,e),1])};
async function shoot(f,eye,span,n){await go;const t0=performance.now();const e=await new Promise((y,q)=>{setTimeout(()=>q('took too long to load'),15000);const h=ctx.loadEffect('res/'+f+'.efk',1,()=>y(h),(m,p)=>q(m+' '+p))});const L=Math.hypot(...eye),fov=2*Math.atan(span/2/L);ctx.setProjectionMatrix(persp(fov,.1,100));ctx.setCameraMatrix(look(eye,[0,0,0]));ctx.play(e,0,0,0);const out=[];for(let i=0;i<n;i++){ctx.update(1);if(i%2)continue;if(performance.now()-t0>45000)break;gl.clearColor(0,0,0,1);gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);ctx.draw();out.push(c.toDataURL('image/png'))}ctx.stopAll();return out}</script>"""
def strip(name,F,meta):
    A=[np.asarray(f.convert('RGBA')) for f in F];on=[i for i,a in enumerate(A) if a[...,3].max()>14]
    if not on:print(name,'empty');return
    A=A[on[0]:on[-1]+1];m=np.max([a[...,3] for a in A],0)>10;ys,xs=np.where(m);h=A[0].shape[0]//2;r=max(h-xs.min(),xs.max()-h+1,h-ys.min(),ys.max()-h+1);r=min(h,int(np.ceil(r/8)*8));A=[a[h-r:h+r,h-r:h+r] for a in A]
    k=min(1,160/(2*r));sz=max(16,int(2*r*k));cols=8;im=Image.new('RGBA',(cols*sz,-(-len(A)//cols)*sz))
    for i,a in enumerate(A):im.paste(Image.fromarray(a).resize((sz,sz),Image.LANCZOS),(i%cols*sz,i//cols*sz))
    im.save(f'{O}/{name}.webp',quality=82,method=6);M[name]=dict(n=len(A),s=sz,c=cols,fps=30,**meta);print(name,len(A),'pictures',sz,'px',os.path.getsize(f'{O}/{name}.webp')//1024,'KB')
M={}
class Q(http.server.SimpleHTTPRequestHandler):
    def log_message(s,*a):pass
    def do_GET(s):
        if s.path=='/':s.send_response(200);s.send_header('Content-Type','text/html');s.end_headers();s.wfile.write(PAGE.encode())
        else:super().do_GET()
sv=http.server.ThreadingHTTPServer(('127.0.0.1',0),functools.partial(Q,directory=HERE));threading.Thread(target=sv.serve_forever,daemon=True).start()
if not os.path.exists(HERE+'/effekseer.min.js'):LIST=[]
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox','--use-angle=swiftshader','--enable-unsafe-swiftshader']);g=b.new_page();g.on('console',lambda m:print('  ',m.text[:150]) if m.type=='error' else 0);g.goto(f'http://127.0.0.1:{sv.server_port}/')
    for n,f,eye,span,fr in LIST:
        g.goto(f'http://127.0.0.1:{sv.server_port}/')
        try:R=g.evaluate('a=>shoot(...a)',[f,eye,span,fr])
        except Exception as e:print(n,'failed',str(e)[:160]);continue
        F=[]
        for u in R:
            a=np.asarray(Image.open(io.BytesIO(base64.b64decode(u.split(',')[1]))).convert('RGB')).astype(np.float32);al=a.max(-1);F.append(Image.fromarray(np.dstack([a/np.maximum(al,1)[...,None]*255,al]).clip(0,255).astype(np.uint8),'RGBA'))
        strip(n,F,dict(by='Effekseer',add=1))
    b.close()
# ---- ours, painted from soft balls: position, size and colour worked out for each picture
N=192;yy,xx=np.mgrid[0:N,0:N].astype(np.float32)
def paint(n,balls):
    F=[]
    for f in range(n):
        C=np.zeros((N,N,3),np.float32);A=np.zeros((N,N),np.float32)
        for x,y,r,col,a,soft,add in balls(f/n):
            if r<=.3 or a<=.004:continue
            d=np.hypot(xx-N/2-x,yy-N/2-y)/r;k=np.clip((1-d)/soft,0,1);k=k*k*(3-2*k)*a;li=1+.45*np.clip(-(yy-N/2-y)/r*.6-(xx-N/2-x)/r*.5,-1,1)*(0 if add else 1);c=np.asarray(col,np.float32)*li[...,None]
            nA=k+A*(1-k);C=np.where(nA[...,None]>1e-4,(c*k[...,None]+C*(A*(1-k))[...,None])/np.maximum(nA,1e-4)[...,None],C);A=nA
        F.append(Image.fromarray(np.dstack([C.clip(0,255),A*255]).astype(np.uint8),'RGBA'))
    return F
R=np.random.default_rng(5);out=lambda t:1-(1-t)**3;mix=lambda a,b,t:tuple(p+(q-p)*min(1,max(0,t)) for p,q in zip(a,b))
P=[(i*2.39996,((i+.6)/26)**.5,R.uniform(.7,1.15),R.uniform(0,.1)) for i in range(26)]
def boom(t):
    L=[]
    for i,(a,d,s,w) in enumerate(P):  # smoke behind, then fire, then the bright middle
        u=max(0,(t-.06-w*.6)/(.94-w*.6));r=out(u)*58*d
        if u>0:L.append((np.cos(a)*r,np.sin(a)*r*.85-u*20,s*(9+17*out(u)),mix((120,96,92),(62,64,82),u*1.6),.92*(1-u)**1.1,.5,0))
    for i,(a,d,s,w) in enumerate(P):
        u=t/(.5+.18*d)
        if u<1:r=out(u)*46*d;L.append((np.cos(a)*r,np.sin(a)*r*.85-u*9,s*(11+13*out(u))*(1-u*.55),mix((255,214,84),(238,74,20),u*1.35),(1-u)**.6,.5,0))
    if t<.34:u=t/.34;L.append((0,-2,30*(1-u)**.4+6,(255,250,214),1-u*u,.55,0))
    for i in range(14):
        q=out(t)*(62+22*(i%3));A=i*.449+.2
        for k in range(4):L.append((np.cos(A)*(q-k*5*(1-t)),np.sin(A)*(q-k*5*(1-t))*.9+t*t*26,(3.6-k*.7)*(1-t),(255,226,120),(1-t)**.7,.5,0))
    return L
def smoke(t):return [(np.cos(a)*(6+13*t)*d+np.sin(a+t*3)*5,36-out(max(0,t-w))*84*(.45+.55*d),s*(7+19*t),mix((244,244,248),(176,180,194),t+.3*d),.8*(1-t)**1.1,.75,0) for a,d,s,w in P[:18] if t>=w]
def splash(t):return [(np.cos(a)*(20+48*d)*t*1.15,34-((60+110*d)*t-(110+110*d)*t*t)*1.05,s*(8.5-5.5*t),mix((240,253,255),(64,176,238),.25+.75*d),1-t**3,.45,0) for a,d,s,w in P]+[(np.cos(i*.392)*(14+56*out(t)),36+np.sin(i*.392)*(5+15*out(t)),5.5*(1-t)+1,(228,250,255),.9*(1-t),.6,0) for i in range(16)]
def hit(t):
    L=[]
    for i in range(8):
        A=i*.785+.2;ln=62 if i%2 else 44
        for k in range(14):q=ln*out(t)*(k/13);L.append((np.cos(A)*(q+6),np.sin(A)*(q+6),(7.5*(1-k/14)+1.2)*(1-t)**.7,mix((255,255,236),(255,186,40),k/13),(1-t)**.6,.5,0))
    return L+[(0,0,26*(1-t)**.8,(255,255,244),1-t,.6,0)]
def dust(t):return [(np.cos(a)*(12+46*out(t))*(.4+.6*d),18+np.sin(a)*(3+9*out(t))-15*t*d,s*(5.5+11*t),mix((240,224,192),(206,184,150),d),.75*(1-t)**1.2,.75,0) for i,(a,d,s,w) in enumerate(P[:18])]
def heal(t):
    L=[]
    for a,d,s,w in P[:20]:
        u=(t*1.25-d*.25)
        if 0<u<1:x,y,r=np.cos(a+u*3)*34*(.5+.5*d),44-u*92,s*4.6*np.sin(3.14*u)**.6;L+=[(x,y,r*2.4,(110,255,160),.28*np.sin(3.14*u),.95,1),(x,y,r,(230,255,214),np.sin(3.14*u),.5,1)]
    return L
for n,f,k in(('boom',boom,26),('smoke',smoke,24),('splash',splash,18),('hit',hit,10),('dust',dust,14),('heal',heal,24)):strip(n,paint(k,f),dict(by='Gamey Sims',add=1 if n=='heal' else 0))
json.dump(M,open(O+'/fx.json','w'),separators=(',',':'));S=Image.new('RGB',(8*150,len(M)*150),(60,80,110))
for j,(n,m) in enumerate(M.items()):
    im=Image.open(f'{O}/{n}.webp')
    for i in range(8):
        q=int(i*(m['n']-1)/7);t=im.crop((q%m['c']*m['s'],q//m['c']*m['s'],(q%m['c']+1)*m['s'],(q//m['c']+1)*m['s'])).resize((146,146));S.paste(t,(i*150,j*150),t)
S.save('/tmp/fxsheet.png')
