// The band. Every quiz without talking has a proper tune behind it: drums, bass, chords and a lead that build up as the clock runs down.
import{S}from'./core.js';
const KITS={house:{k:'x...x...x...x...',s:'....x.......x...',h:'..x...x...x...x.'},funk:{k:'x..x..x...x..x..',s:'....x..x....x...',h:'x.x.x.xxx.x.x.xx'},march:{k:'x.......x.......',s:'....x.xx....x.x.',h:'x...x...x...x...'},latin:{k:'x..x....x..x....',s:'...x..x....x..x.',h:'x.xxx.xxx.xxx.xx'},surf:{k:'x.x...x.x.x...x.',s:'....x..x....x...',h:'x.x.x.x.x.x.x.x.'},swing:{k:'x.......x.....x.',s:'....x.......x...',h:'x..xx..xx..xx..x'},half:{k:'x.....x...x.....',s:'........x.......',h:'x.x.x.x.x.x.x.x.'},spy:{k:'x.....x.x.......',s:'....x.......x..x',h:'x.xxx.xxx.xxx.xx'}};
const c=()=>S.ctx;
export function note(f,d,{t=0,v=.2,type='triangle',lp=0,a=.005,out=S.mus,bend=0,vib=0}={}){const x=c();if(!x||!S.on)return;const n=x.currentTime+t+S.at,o=x.createOscillator(),g=x.createGain();let e=o;o.type=type;o.frequency.setValueAtTime(f,n);if(bend)o.frequency.exponentialRampToValueAtTime(bend,n+d);if(vib){const l=x.createOscillator(),lg=x.createGain();l.frequency.value=5.4;lg.gain.setValueAtTime(0,n);lg.gain.linearRampToValueAtTime(f*vib,n+.35);l.connect(lg);lg.connect(o.frequency);l.start(n);l.stop(n+d+.1);}if(lp){const q=x.createBiquadFilter();q.type='lowpass';q.Q.value=2;q.frequency.setValueAtTime(lp,n);q.frequency.exponentialRampToValueAtTime(Math.max(120,lp*.3),n+d);o.connect(q);e=q;}g.gain.setValueAtTime(1e-4,n);g.gain.linearRampToValueAtTime(v,n+a);g.gain.exponentialRampToValueAtTime(1e-4,n+d);e.connect(g);g.connect(out);o.start(n);o.stop(n+d+.03);}
let NB=null;function noise(d,{t=0,v=.2,f=6000,type='highpass',q=.7,out=S.mus}={}){const x=c();if(!x||!S.on)return;if(!NB||NB.x!==x){const b=x.createBuffer(1,x.sampleRate,x.sampleRate),y=b.getChannelData(0);for(let i=0;i<y.length;i++)y[i]=Math.random()*2-1;NB={b,x};}const n=x.currentTime+t+S.at,s=x.createBufferSource(),h=x.createBiquadFilter(),g=x.createGain();s.buffer=NB.b;h.type=type;h.frequency.value=f;h.Q.value=q;g.gain.setValueAtTime(v,n);g.gain.exponentialRampToValueAtTime(1e-4,n+d);s.connect(h);h.connect(g);g.connect(out);s.start(n,Math.random()*.5,d+.05);}
const MAJ=[0,2,4,5,7,9,11],MIN=[0,2,3,5,7,8,10];
// P: {bpm, root, min, ch:[scale steps, one a bar], kit, bass:'x..x' 16 long, lead:[32 eighths in scale steps], tone}
export function band(P){const sc=P.min?MIN:MAJ,deg=k=>12*Math.floor(k/7)+sc[(k%7+7)%7],hz=s=>P.root*2**(s/12),K=KITS[P.kit||'house'],B=P.bass||'x..x..x.x..x..x.',st=60/P.bpm/4;let n=0,at=0;
 const o={band:play,st,heat:0,duck:1,
 step(n,t,heat){const i=n&15,bar=n>>4,k=P.ch[bar%P.ch.length],w=P.kit==='swing'&&n&1?st*.32:0;t+=w;
  if(K.k[i]==='x'){note(150,.16,{t,v:.8,type:'sine',bend:42});noise(.02,{t,v:.12,f:2500});}
  if(K.s[i]==='x'){noise(.13,{t,v:.32,f:1700,type:'bandpass',q:.6});note(210,.09,{t,v:.22,bend:140});}
  if(K.h[i]==='x'||heat>1)noise(heat>1&&i&1?.02:.035,{t,v:i%4===2?.16:.1,f:8500});
  if(heat>1&&i>=8)noise(.05,{t,v:.06+(i-8)*.022,f:2200,type:'bandpass'});
  if(B[i]!=='.'){const u={x:0,o:7,f:4,l:-3}[B[i]]??0,m=deg(k+u);note(hz(m-12),st*2.2,{t,v:.5,type:'sawtooth',lp:heat?620:420});note(hz(m-12),st*2.4,{t,v:.34,type:'sine'});}
  if(i%4===2||P.kit==='half'&&i%2===0&&i)for(const u of[0,2,4])note(hz(deg(k+u)),st*1.7,{t,v:.1,type:P.pad||'square',lp:heat?2400:1500});
  if(n%2===0){const L=P.lead,m=L[(n>>1)%L.length];if(m!=null&&(heat||bar%8>3||!P.shy)){note(hz(deg(m)+12),st*2.6,{t,v:heat?.2:.15,type:P.tone||'triangle',lp:P.tone==='square'||P.tone==='sawtooth'?2600:0});if(heat>1)note(hz(deg(m)+24),st*1.6,{t,v:.07,type:'triangle'});}}}};
 function play(on){const x=c();if(!x)return;S.mus.gain.setTargetAtTime(on&&S.on?.3*S.lvl*o.duck:0,x.currentTime,.09);if(!on||!S.on)return;if(at<x.currentTime)at=x.currentTime+.05;while(at<x.currentTime+.22){o.step(n,at-x.currentTime,o.heat);n++;at+=st;}}
 return o;}
// ---------- the noises a show makes
export const snd={
 whoosh(){noise(.28,{v:.3,f:900,type:'bandpass',q:1.2,out:S.fx});},
 pop(i=0){note(420+i*90,.09,{v:.32,type:'triangle',bend:820+i*90,out:S.fx});},
 tick(i){note(i%2?1250:1700,.045,{v:.34,type:'square',lp:5200,out:S.fx});noise(.012,{v:.2,f:5000,out:S.fx});},
 last(i){note(880,.12,{v:.4,type:'square',lp:3600,out:S.fx});note(440,.12,{v:.3,type:'triangle',out:S.fx});},
 stop(){note(196,.5,{v:.34,type:'sawtooth',lp:900,out:S.fx});note(98,.5,{v:.4,type:'triangle',out:S.fx});},
 win(){[0,4,7,12].forEach((k,i)=>{const f=523.25*2**(k/12);note(f,.5,{t:i*.055,v:.26,type:'triangle',out:S.fx});note(f*2,.4,{t:i*.055,v:.1,type:'square',lp:4200,out:S.fx});});noise(.5,{t:.16,v:.12,f:7000,out:S.fx});},
 lose(){note(233,.26,{v:.3,type:'sawtooth',lp:1300,bend:196,out:S.fx});note(174,.5,{t:.2,v:.32,type:'sawtooth',lp:1000,bend:110,out:S.fx});},
 hit(){note(110,.5,{v:.9,type:'sine',bend:36,out:S.fx});noise(.35,{v:.3,f:900,type:'bandpass',out:S.fx});[0,7,12].forEach(k=>note(261.6*2**(k/12),.6,{v:.16,type:'sawtooth',lp:2400,out:S.fx}));},
 rise(d=1){noise(d,{v:.14,f:2600,type:'bandpass',out:S.fx});note(180,d,{v:.14,type:'sawtooth',lp:1600,bend:760,out:S.fx});},
 shut(){note(90,.22,{v:.7,type:'sine',bend:44,out:S.fx});noise(.09,{v:.3,f:600,type:'bandpass',out:S.fx});},
 shine(){[12,16,19,24].forEach((k,i)=>note(523.25*2**(k/12),.35,{t:i*.05,v:.1,out:S.fx}));},
 cheer(){for(let i=0;i<14;i++)noise(.18,{t:i*.07,v:.07+.05*Math.sin(i),f:1200+i%5*300,type:'bandpass',q:.8,out:S.fx});snd.win();}};
