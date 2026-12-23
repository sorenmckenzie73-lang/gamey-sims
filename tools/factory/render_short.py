"""Make a video of any factory game without a screen. Usage:
python3 render_short.py SITE_FOLDER OUT.mp4 '{"game":"soda-rising","kind":"crowd","from":18,"seed":22,"count":60,"max":30,"hook":"60 marbles. 1 tower.","ending":"Can you beat {h} m?","wide":false}' [--still SECONDS,SECONDS]
kind: robot or crowd. from: 0 garden, 18 snacks, 38 living room, 57 traffic, 76 space. Same seed gives the same video."""
import threading,http.server,sys,base64,json,subprocess,os
from playwright.sync_api import sync_playwright
site,out,opt=sys.argv[1],sys.argv[2],json.loads(sys.argv[3]);stills=[float(x) for x in sys.argv[5].split(',')] if len(sys.argv)>5 else None;FPS=30
class Q(http.server.SimpleHTTPRequestHandler):
  def __init__(s,*a,**k):super().__init__(*a,directory=site,**k)
  def log_message(s,*a):pass
sv=http.server.ThreadingHTTPServer(('127.0.0.1',0),Q);threading.Thread(target=sv.serve_forever,daemon=True).start()
with sync_playwright() as p:
  b=p.chromium.launch(args=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']);g=b.new_page();g.on('pageerror',lambda e:print('ERR',e));g.add_init_script('window.zipKeep=1');g.goto(f'http://127.0.0.1:{sv.server_port}/'+opt.get('game','zip-up')+'.html');g.wait_for_function('window.zipUp',timeout=90000)
  g.evaluate('''o=>{const z=zipUp;z.stop();z.V.bestRing.visible=z.V.mark.visible=false;z.V.lookBack=.95;if(o.hero)z.V.hero(o.hero);z.film.begin(Object.assign({wt:4,ending:'Can you beat {h} m?'},o));window.D=z.film.v.draw.bind(z.film.v);window.O=z.film.overlay.bind(z.film);window.skip=v=>{z.film.v.draw=v?()=>{}:D;z.film.overlay=v?()=>{}:O;}}''',opt)
  if stills:
    t=0
    for i,s in enumerate(stills):
      n=max(1,int((s-t)*FPS));g.evaluate('n=>{skip(true);for(let i=0;i<n-1;i++)zipUp.film.step(1/30);skip(false);zipUp.film.step(1/30)}',n);t+=n/FPS;open(f'{out}_{i}.jpg','wb').write(base64.b64decode(g.evaluate("zipUp.film.cv.toDataURL('image/jpeg',.88).split(',')[1]")))
  else:
    tmp=out+'.silent.mp4';ff=subprocess.Popen(['ffmpeg','-v','error','-y','-f','image2pipe','-framerate',str(FPS),'-c:v','mjpeg','-i','-','-c:v','libx264','-preset','veryfast','-crf','19','-pix_fmt','yuv420p',tmp],stdin=subprocess.PIPE);n=0
    while True:
      r=g.evaluate("()=>{const more=zipUp.film.step(1/30);return [more,zipUp.film.cv.toDataURL('image/jpeg',.9).split(',')[1]]}");ff.stdin.write(base64.b64decode(r[1]));n+=1
      if n%150==0:print(n,'frames',flush=True)
      if not r[0]:break
    ff.stdin.close();ff.wait();dur=n/FPS
    w=g.evaluate('''async d=>{const z=zipUp,c=new OfflineAudioContext(2,Math.ceil(d*44100),44100),S=new z.snd.constructor('engine/snd/');S.on=true;await S.start(c);S.beat=0;S.next=0;for(let t=0;t<d;t+=.5)S.music(z.film.peak/z.CFG.len*99,t,Math.min(d,t+.5));let last={};for(const e of z.film.ev){if(e[0]!=='fall'&&last[e[0]]>e[1]-.06)continue;last[e[0]]=e[1];const[t,k,v,m]=e;S.ev(k,v,m,t);}if(z.film.end>=0)S.ev('boom',1,'',z.film.end);const b=await c.startRendering(),L=b.getChannelData(0),R=b.getChannelData(1),o=new Int16Array(L.length*2);for(let i=0;i<L.length;i++){o[i*2]=Math.max(-1,Math.min(1,L[i]))*32767;o[i*2+1]=Math.max(-1,Math.min(1,R[i]))*32767;}let s='',u=new Uint8Array(o.buffer);for(let i=0;i<u.length;i+=32768)s+=String.fromCharCode.apply(null,u.subarray(i,i+32768));return btoa(s);}''',dur)
    open(out+'.pcm','wb').write(base64.b64decode(w));subprocess.run(['ffmpeg','-v','error','-y','-i',tmp,'-f','s16le','-ar','44100','-ac','2','-i',out+'.pcm','-c:v','copy','-af','loudnorm=I=-15:TP=-1.5','-c:a','aac','-b:a','160k','-movflags','+faststart','-shortest',out],check=True);os.remove(tmp);os.remove(out+'.pcm');print('done',out,round(dur,1),'s')
  b.close()
