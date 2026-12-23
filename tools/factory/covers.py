"""covers.py [slug...]  draws covers/<slug>.jpg for factory games from the real 3D game. No slug: all that are missing."""
import threading,http.server,sys,base64,json,os,io
from PIL import Image
from playwright.sync_api import sync_playwright
S=__import__('os').path.abspath(__import__('os').path.join(__import__('os').path.dirname(__import__('os').path.abspath(__file__)),'..','..'))
class Q(http.server.SimpleHTTPRequestHandler):
  def __init__(s,*a,**k):super().__init__(*a,directory=S,**k)
  def log_message(s,*a):pass
sv=http.server.ThreadingHTTPServer(('127.0.0.1',0),Q);threading.Thread(target=sv.serve_forever,daemon=True).start()
sl=sys.argv[1:] or [f[:-5] for f in sorted(os.listdir(S+'/g')) if not os.path.exists(f'{S}/covers/{f[:-5]}.jpg')]
JS='''([slug,o])=>{const z=zipUp,V=z.V;z.stop();const C=z.CFG;V.r.setPixelRatio(1);V.r.setSize(1280,720,false);V.cam.aspect=1280/720;V.cam.fov=52;V.cam.updateProjectionMatrix();const R=V.w.route,t=o.t??4,k=o.k??Math.round(R.length*.42),r=R[k],P=[0,0,0,0,0];
 const H=['zip','pogo','tonk'];let s=0;for(const c of slug)s=(s*5+c.charCodeAt(0))%997;if(!C.hero&&!C.forms)V.hero(o.hero||H[s%3]);V.w.pose(r,t,-1,P);const a=r.a,fx=-Math.sin(a),fz=Math.cos(a),ux=Math.cos(a),uz=Math.sin(a),top=P[1]+r.rest,up=o.up??1.5;V.world(t,{});
 const fm=C.forms?(o.fm??3):0;const b={x:P[0]-fx*.3,y:top+.45+up,z:P[2]-fz*.3,vx:fx*5,vy:2.4,vz:fz*5,on:null,svx:0,svz:0,fm};for(let i=0;i<14;i++)V.setBall(b,.05);if(V.ball.stick){V.ball.ph=1.2;for(let i=0;i<20;i++)V.ball.pose(1.2,true,3,8);}
 V.ball.face.rotation.y=Math.atan2(-fx*.75+ux*.62,-fz*.75+uz*.62);if(C.rise){V.pool.position.y=top-4.2;}const D=o.d??1;V.cam.position.set(P[0]-fx*5*D+ux*4.2*D,top+3*D,P[2]-fz*5*D+uz*4.2*D);V.cam.lookAt(P[0]+fx*2-ux*(o.shift??.6),top+(o.look??.9),P[2]+fz*2-uz*(o.shift??.6));V.reach=75;V.mark.visible=V.bestRing.visible=false;V.spark(b.x-fx*.6,b.y-.5,b.z-fz*.6,0,1,[]);if(C.wind)for(let i=0;i<3;i++)V.streaks(b.x,b.y,b.z,.05,6,a);
 for(let i=0;i<2;i++)V.draw(top,P[0],P[2],.01,r.m);return z.V.r.domElement.toDataURL('image/jpeg',.93).split(',')[1]}'''
O=json.load(open('covers.json')) if os.path.exists('covers.json') else {}
with sync_playwright() as p:
  b=p.chromium.launch(args=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader'])
  for s in sl:
    g=b.new_page(viewport={'width':640,'height':360});er=[];g.on('pageerror',lambda e:er.append(str(e)[:200]));g.add_init_script('window.zipKeep=1');g.goto(f'http://127.0.0.1:{sv.server_port}/{s}.html')
    try:g.wait_for_function('window.zipUp',timeout=60000)
    except Exception:print('FAIL',s,er,g.inner_text('#load'));g.close();continue
    im=Image.open(io.BytesIO(base64.b64decode(g.evaluate(JS,[s,O.get(s,{})]))));im.resize((800,450),Image.LANCZOS).save(f'{S}/covers/{s}.jpg',quality=84);print('cover',s,er);g.close()
  b.close()
