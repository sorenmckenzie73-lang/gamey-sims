# how to play videos for the 2D games, drawn by the game: python3 howfilm.py tall|wide slug,slug OUTDIR
import sys,json,asyncio,subprocess,base64,time,os;sys.path.insert(0,'/tmp/q6');from qt import *
SH,GS,OUT=sys.argv[1],sys.argv[2].split(','),sys.argv[3];H=json.load(open('/tmp/how.json'));os.makedirs(OUT,exist_ok=True);FPS=24
MK="""async([h,tall,s])=>{const k=await GSQ.kit(),G=GSQ.G,F=await k.script(G,{shape:tall?'tall':'wide',n:h.how.length+1,secs:4,mix:'easy',facts:0,seed:s*31+11,voice:0});const {line,speak}=k;
 const t1=('This is how you play '+h.title+'.').replace('?.','?').replace('!.','!'),C='On a phone, tap. On a computer, click it, or press its number. A gamepad works too.',L=[...h.how.slice(0,-1),C,h.how.at(-1)];const SG=[],EV=[],SP=[];let t=0;const miss=[];const snd=k.snd;
 const seg=(q)=>{q.t0=t;SG.push(q);t+=q.d;},sv=async(at,x)=>{const b=await line(x);if(!b){miss.push(x);return 0;}EV.push({t:at,f:()=>speak(b)});SP.push({t:at,b,text:x});return b.duration;};
 let d=await sv(.3,t1);seg({k:'hook',text:'How to play *'+h.title.replace(/ /g,'* *')+'*',d:Math.max(2.4,d+.7)});
 for(let i=0;i<L.length;i++){const at=t+.15,d=await sv(at,L[i]);const r=F.R[i%F.R.length];r.min=0;seg({k:'ask',cap:L[i],i:i%F.R.length,d:Math.max(r.from?r.from+1:3.2,d+.9)});EV.push({t:at-.15,f:()=>snd.whoosh()});EV.push({t,f:()=>{snd.win();snd.shine();}});seg({k:'show',cap:L[i],i:i%F.R.length,d:1.25});}
 {const at=t+.35,a=await sv(at,'Now you have a go!'),b=await sv(at+a+.25,'You can play this one free, at Gamey Sims.');EV.push({t,f:()=>snd.cheer()});seg({k:'end',text:'Now *you* have a go!',d:a+b+1.5});}
 EV.sort((a,b)=>a.t-b.t);let li=0;F.SG=SG;F.EV=EV;F.SP=SP;F.T=t;F.at=x=>{if(x<(SG[li]?.t0||0))li=0;while(li<SG.length-1&&x>=SG[li].t0+SG[li].d)li++;return SG[li];};F.heat=()=>0;F.duck=()=>1;F.R=F.R.map(r=>r);window.F=F;window.K=k;await document.fonts.ready;window.CV=document.createElement('canvas');CV.width=tall?720:1280;CV.height=tall?1280:720;window.CX=CV.getContext('2d');window.BG=document.createElement('canvas');BG.width=F.W;BG.height=F.H;window.BX=BG.getContext('2d');window.CAP=(c,q)=>{if(!q.cap)return;const W=c.canvas.width,H=c.canvas.height,w=W*(tall?.94:.98),h=H*(tall?.195:.178),x=(W-w)/2,y=H*.008;c.setTransform(1,0,0,1,0,0);c.globalAlpha=1;c.fillStyle='#181230';c.beginPath();c.roundRect(x,y,w,h,h*.18);c.fill();c.fillStyle='#ffd21f';c.beginPath();c.roundRect(x+6,y+6,w-12,h-12,h*.14);c.fill();let s=h*.42,L;for(;;s*=.95){c.font=`900 ${s}px Rubik`;L=[''];for(const z of q.cap.split(' ')){const n=(L.at(-1)+' '+z).trim();if(c.measureText(n).width>w*.94&&L.at(-1))L.push(z);else L[L.length-1]=n;}if(L.length*s*1.14<h*.86&&Math.max(...L.map(l=>c.measureText(l).width))<=w*.94)break;}c.fillStyle='#181230';c.textAlign='center';c.textBaseline='middle';L.forEach((l,i)=>c.fillText(l,W/2,y+h/2+(i-(L.length-1)/2)*s*1.14+s*.04));};window.VT=0;performance.now=()=>VT*1e3;return{T:t,miss};}"""
async def one(b,s,n):
    t0=time.time();g=await page(b,s,900,700);r=await g.evaluate(MK,[H[s],SH=='tall',n]);T=r['T'];o=f'{OUT}/{s}'+('-wide' if SH=='wide' else '')+'.mp4'
    a=await g.evaluate("""async()=>{const b=await K.mixdown(F),n=b.length,o=new Int16Array(n*2);for(let c=0;c<2;c++){const d=b.getChannelData(c);for(let i=0;i<n;i++)o[i*2+c]=Math.max(-1,Math.min(1,d[i]))*32767;}const u=new Uint8Array(o.buffer);let s='';for(let i=0;i<u.length;i+=32768)s+=String.fromCharCode.apply(null,u.subarray(i,i+32768));return btoa(s);}""")
    open(o+'.pcm','wb').write(base64.b64decode(a));ff=subprocess.Popen(['ffmpeg','-v','error','-y','-f','image2pipe','-framerate',str(FPS),'-c:v','mjpeg','-i','-','-f','s16le','-ar','48000','-ac','2','-i',o+'.pcm','-af','loudnorm=I=-15:TP=-1.5:LRA=11,aresample=48000','-c:v','libx264','-preset','veryfast','-crf','25','-pix_fmt','yuv420p','-c:a','aac','-b:a','112k','-shortest','-movflags','+faststart',o+'.t.mp4'],stdin=subprocess.PIPE);n=int(T*FPS)
    for i in range(0,n,8):
      for f in await g.evaluate(f"""([i,m])=>{{const o=[];for(let j=i;j<m;j++){{const t=j/{FPS};VT=t;K.frameAt(F,BX,t,null);CX.drawImage(BG,0,0,CV.width,CV.height);CAP(CX,F.at(t));o.push(CV.toDataURL('image/jpeg',.9).slice(23));}}return o;}}""",[i,min(n,i+8)]): ff.stdin.write(base64.b64decode(f))
    ff.stdin.close();ff.wait();os.remove(o+'.pcm');os.replace(o+'.t.mp4',o);print(s,SH,'%.1fs'%T,os.path.getsize(o)//1024,'KB took',round(time.time()-t0),r['miss'],g.er[:2],flush=True);await g.context.close()
async def go():
  async with async_playwright() as p:
    b=await p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox','--mute-audio'])
    for n,s in enumerate(GS):
      try: await one(b,s,n+3)
      except Exception as e: print('BAD',s,str(e)[:400],flush=True)
    await b.close()
asyncio.run(go())
