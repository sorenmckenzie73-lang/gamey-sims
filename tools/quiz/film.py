# python3 film.py SLUG tall|wide N OUT.mp4 [json]   makes a finished video from any of the games with no talking
import sys,json,asyncio,subprocess,base64,time; sys.path.insert(0,'/tmp'); from qt import *
S,SH,N,OUT=sys.argv[1:5];O=dict(shape=SH,n=int(N),secs=5,mix='all',facts=0,seed=int(time.time()));O.update(json.loads(sys.argv[5]) if len(sys.argv)>5 else {})
async def go():
  async with async_playwright() as p:
    b=await p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox','--mute-audio','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']);g=await page(b,S,900,700)
    T=await g.evaluate("""async o=>{const k=await GSQ.kit(),F=await k.script(GSQ.G,o);window.F=F;window.K=k;await document.fonts.ready;GSQ.filming=1;GSQ.hold.film=1;window.qSlow=0;window.BK=k.backdrop(GSQ,F);window.CV=document.createElement('canvas');CV.width=F.W;CV.height=F.H;window.CX=CV.getContext('2d');let v0=performance.now();window.VT=0;performance.now=()=>VT*1e3;return F.T;}""",O)
    print('%.1fs'%T,flush=True);a=await g.evaluate("""async()=>{const b=await K.mixdown(F),n=b.length,o=new Int16Array(n*2);for(let c=0;c<2;c++){const d=b.getChannelData(c);for(let i=0;i<n;i++)o[i*2+c]=Math.max(-1,Math.min(1,d[i]))*32767;}const u=new Uint8Array(o.buffer);let s='';for(let i=0;i<u.length;i+=32768)s+=String.fromCharCode.apply(null,u.subarray(i,i+32768));return btoa(s);}""")
    open(OUT+'.pcm','wb').write(base64.b64decode(a));ff=subprocess.Popen(['ffmpeg','-v','error','-y','-f','image2pipe','-framerate','30','-c:v','mjpeg','-i','-','-f','s16le','-ar','48000','-ac','2','-i',OUT+'.pcm','-af','loudnorm=I=-14:TP=-1.5:LRA=11,aresample=48000','-c:v','libx264','-preset','veryfast','-crf','18','-pix_fmt','yuv420p','-c:a','aac','-b:a','192k','-shortest','-movflags','+faststart',OUT],stdin=subprocess.PIPE);n=int(T*30);t0=time.time()
    for i in range(0,n,6):
      r=await g.evaluate("""([i,m])=>{const o=[];for(let j=i;j<m;j++){const t=j/30;VT=t;const s=F.at(Math.min(t,F.T-.01));if(j%3===0||!window.LB)window.LB=BK.draw(t,.1,s);K.frameAt(F,CX,t,LB);o.push(CV.toDataURL('image/jpeg',.92).slice(23));}return o;}""",[i,min(n,i+6)])
      for f in r: ff.stdin.write(base64.b64decode(f))
      if i%300==0: print(i,n,round(time.time()-t0),g.er[:2],flush=True)
    ff.stdin.close();ff.wait();await b.close();print('DONE',OUT)
asyncio.run(go())
