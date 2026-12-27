// The rules. There's a parade going past and nobody can see over the wall. Drop things in a heap for each of them to stand on.
// The longer you wait, the less it swings. But it never stops, and the parade won't wait. A heap only has to be good enough for whoever's standing on it.
const{min,max,abs,floor,round,sin,exp,ceil}=Math;
export const rng=s=>{let a=Math.imul(s|0,2654435761)>>>0;return()=>{a=a+0x6d2b79f5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296;};};
export const PH=.62; // how thick every bit is
// s: size  kg: how heavy  l: how wonky a heap they'll put up with (1 is about to go)  eye: how high they see from
export const WHO={
 mouse:{n:'Mouse',s:.5,kg:.35,l:.96,pic:'mouse',c:0xb8b0c8},frog:{n:'Frog',s:.62,kg:.5,l:.92,pic:'frog',c:0x4ac05a},duck:{n:'Duck',s:.7,kg:.6,l:.9,pic:'duck',c:0xffd23a},owl:{n:'Owl',s:.76,kg:.7,l:.86,pic:'owl',c:0x9a6a4a},
 rabbit:{n:'Rabbit',s:.78,kg:.8,l:.84,pic:'rabbit',c:0xf4e8f0},cat:{n:'Cat',s:.82,kg:.9,l:.8,pic:'cat',c:0xff9a4a},fox:{n:'Fox',s:1,kg:1.3,l:.72,pic:'fox',c:0xff7a2a},pig:{n:'Pig',s:1.04,kg:1.8,l:.62,pic:'pig',c:0xff9ab8},
 lion:{n:'Lion',s:1.1,kg:2.2,l:.55,pic:'lion',c:0xf0b040},bear:{n:'Bear',s:1.16,kg:2.6,l:.5,pic:'bear',c:0x9a5a34},elephant:{n:'Elephant',s:1.36,kg:4,l:.4,pic:'elephant',c:0x8aa0d0}};
export const EYE=2.2,need=(k,wall)=>max(2,ceil((wall-WHO[k].s*EYE)/PH));
export const BIT=[{n:'crate',w:.8,m:1},{n:'tyre',w:.86,m:1},{n:'books',w:.74,m:1.1},{n:'drum',w:.7,m:.8},{n:'cake',w:.78,m:.9},{n:'case',w:.95,m:.8},{n:'telly',w:.84,m:1.2},{n:'cushion',w:.9,m:.5}];
// q: who's here  tp: seconds for each bit  wall: how high  need: how many have to see  x: ! the one you're putting off  w wind  p you get better as you go  g the Goose is watching  s slippery
const K={m:'mouse',f:'frog',d:'duck',o:'owl',r:'rabbit',c:'cat',x:'fox',p:'pig',l:'lion',b:'bear',e:'elephant'};
const d=(name,q,tp,wall,tw='',nd)=>{const w=[...q].map(c=>K[c]);return{name,w,tp,wall,tw,need:nd||max(2,w.length-(w.length>4?1:0)-(w.length>6?1:0))};};
export const LV=[
 d('Just drop it','xcx',6,3.4),d('It’s only a crate','crxd',5.4,3.4),d('That’ll do','mxcf',5,3.6),d('Wonky’s fine','fmrcx',4.6,3.6),
 d('How good’s it got to be?','mpc',5,3.6),d('Mind the bear','bmcx',4.6,3.6),d('A mouse won’t mind','mepf',4.4,3.6),d('Everybody’s here','lmxbf',4.2,3.8),
 d('The one you’re putting off','cxd',5,3.6,'!'),d('It’s getting bigger','mbcr',4.6,3.6,'!'),d('Start with that one','pfxmo',4.3,3.8,'!'),d('It was only two crates','ebmxc',4.2,3.8,'!'),
 d('Bit breezy','cxr',4.8,3.6,'w'),d('It won’t keep still','mfxcd',4.4,3.6,'w'),d('Drop it anyway','pmxro',4.2,3.8,'w'),d('Force nine','bxmcfd',4,3.8,'w'),
 d('Your first ever heap','xcrdf',4.6,3.6,'p'),d('The tenth one’s better','mcxfpr',4.2,3.8,'p'),d('A bit of practice','lcmxodf',3.9,3.8,'p'),d('Look at you go','emxbcrd',3.8,3.8,'p'),
 d('The Goose has some thoughts','xcmr',4.6,3.6,'g'),d('Straighter, he says','pmxfo',4.2,3.8,'g'),d('He’d start again','blmcx',4,3.8,'g'),d('Don’t ask the Goose','exmdrf',3.8,3.8,'g'),
 d('A higher wall','mxcpf',3.9,4.4,'!'),d('Ice blocks','xrmbcd',3.9,3.8,'s'),d('Wind and goose','lmxcfpd',3.7,3.8,'wg'),d('The last parade','ebmxlcfr',3.5,4.1,'!p')];
LV.forEach((l,i)=>{l.tp=round(l.tp*(.68-.2*i/27)*20)/20;l.a=1.45+.02*i;});
export const CH=['Just drop it','Good enough','Putting it off','Never perfect','Do lots','The Goose’s advice','The big parade'],CHN=['Nobody can see over the wall. Drop things in a heap for them to stand on. The first bit can’t go wrong, so just drop it.','A mouse’ll stand on anything. A bear won’t. It only has to be as good as whoever’s standing on it.','See the one with the cloud? The longer you leave it, the bigger it gets. Drop one thing on it, however badly, and it goes back to how big it really was.','It’s windy. It’s never going to hold still, so there’s no use waiting till it does.','Everything swings a lot today. But every heap you finish, good or bad, your hands get steadier.','If you take too long, the Goose’ll tell you to start again, and give the rope a shove.','All of it, and the biggest parade of the year.'];
const go=(S,ph)=>{S.ph=ph;S.t=0;S.ev.push({k:ph});};
export const base=(S,i)=>need(S.def.w[i],S.def.wall);
export function fresh(def,seed,o={}){const n=def.w.length,S={def,seed,o,ph:'open',t:0,ev:[],up:Array(n).fill(0),done:0,falls:0,miss:0,score:0,cl:0,T:0,cur:0,heap:Array.from({length:n},()=>[]),nd:[],drops:0,dread:-1,dt:0,kept:0,bit:null,fall:null,win:0,best:0,again:0};S.nd=def.w.map((_,i)=>base(S,i));if(def.tw.includes('!')){const h=def.w.map((k,i)=>[WHO[k].kg,i]).sort((a,b)=>b[0]-a[0]);S.dread=h[0][1];S.cur=S.dread===0?1:0;}S.T=round(S.nd.reduce((a,b)=>a+b,0)*def.tp+n*1.2+(o.more||0));S.left=S.T;return S;}
export const amp=S=>S.def.tw.includes('p')?2.35*Math.pow(.84,S.done):S.def.a||1.6;
// where the thing on the rope is
export const swing=(S,t=S.bit?.t||0)=>{const b=S.bit;return b?(S.heap[S.cur][0]?.x||0)+(.24+(amp(S)-.24)*exp(-(t-b.k0)/2.7))*sin(2.7*t+b.f)+(S.def.tw.includes('w')?.34*sin(1.9*t+b.f*2)+.2*sin(3.1*t):0):0;};
export const top=(S,i)=>{const h=S.heap[i];return h.length?h[h.length-1]:null;};
// how wonky it'd be with somebody of this weight standing on it: how far over the edge the middle of everything above each bit is. 1 and it goes
export function wonk(H,kg){if(H.length<2&&!kg)return 0;let w=0;const X=H[H.length-1]?.x??0;let m=kg,mx=kg*X;for(let i=H.length-1;i>0;i--){m+=H[i].m;mx+=H[i].m*H[i].x;w=max(w,abs(mx/m-H[i-1].x)/(min(H[i-1].w,H[i].w+.25)));}return w;}
export const wonky=(S,i)=>wonk(S.heap[i],WHO[S.def.w[i]].kg),limit=(S,i)=>WHO[S.def.w[i]].l;
const next=S=>{const r=rng(S.seed*331+S.drops*17+S.cur*7+S.again);r();const b=S.def.tw.includes('s')&&r()<.45?{n:'ice',w:.86,m:1}:BIT[floor(r()*BIT.length)];S.bit={...b,t:0,k0:0,f:r()*6.28,g:0};S.ev.push({k:'bit'});};
export function pick(S,i){if(S.ph!=='go'||S.up[i]||i===S.cur||S.fall)return false;S.cur=i;next(S);S.ev.push({k:'pick',i});return true;}
export function drop(S){if(S.ph!=='go'||S.fall||S.test||!S.bit||S.bit.t<.18)return false;const x=swing(S),v=(swing(S,S.bit.t+.02)-x)/.02;S.fall={b:S.bit,x,v,t:0};S.bit=null;S.drops++;S.ev.push({k:'drop',x});return true;}
export const scrap=S=>{if(S.ph!=='go'||S.fall||S.test||!S.heap[S.cur].length)return false;S.heap[S.cur]=[];S.again++;S.ev.push({k:'scrap',i:S.cur});next(S);return true;};
function land(S){const i=S.cur,H=S.heap[i],f=S.fall,t=top(S,i);S.fall=null;let x=f.x;if(f.b.n==='ice'||t?.n==='ice')x+=f.v*.1;if(i===S.dread&&!H.length){const b=base(S,i);if(S.nd[i]>b)S.ev.push({k:'shrink',i,n:S.nd[i]-b});S.nd[i]=b;S.dread=-2-i;}
 if(t&&abs(x-t.x)>=t.w*.97+f.b.w*.12){S.miss++;S.ev.push({k:'miss',i,x,b:f.b});next(S);return;}
 H.push({n:f.b.n,w:f.b.w,m:f.b.m,x:round(x*1000)/1000});S.ev.push({k:'land',i,x,n:H.length});
 if(wonk(H,0)>1){S.falls++;S.heap[i]=[];S.ev.push({k:'crash',i,H,who:0});next(S);return;}
 if(H.length>=S.nd[i]){S.test={i,t:0};S.ev.push({k:'climb',i});}else next(S);}
function tested(S){const i=S.test.i,w=wonky(S,i),l=limit(S,i);S.test=null;if(w>l){const H=S.heap[i];S.falls++;S.heap[i]=[];S.ev.push({k:'crash',i,H,who:1});next(S);return;}
 S.up[i]=1;S.done++;S.best=max(S.best,w/l);const g=80+round(S.left/S.T*40)+(w/l>.75?20:0);S.gain=g;S.score+=g;S.ev.push({k:'up',i,w:w/l,g});if(S.up.every(u=>u))return go(S,'show');let b=-1,bd=99;S.up.forEach((u,j)=>{if(!u&&j!==S.dread&&abs(j-i)<bd){bd=abs(j-i);b=j;}});S.cur=b<0?S.up.indexOf(0):b;next(S);}
export function step(S,dt,hold){S.t+=dt;if(S.ph==='open'){if(S.t>1.5){go(S,'go');next(S);}return;}if(S.ph==='show'){if(S.t>5.2){S.win=S.done>=S.def.need?1:0;go(S,'over');}return;}if(S.ph!=='go')return;
 if(!hold)S.left-=dt;if(S.bit){S.bit.t+=dt;if(S.def.tw.includes('g')&&S.bit.t-S.bit.k0>3.4&&!hold){S.bit.k0=S.bit.t;S.bit.g++;S.ev.push({k:'nudge'});}}
 if(S.fall){S.fall.t+=dt;if(S.fall.t>.34)land(S);}if(S.test){S.test.t+=dt;if(S.test.t>1.05)tested(S);}
 if(S.dread>=0&&!hold){S.dt+=dt;if(S.dt>11&&S.nd[S.dread]<base(S,S.dread)+4&&S.cur!==S.dread){S.dt=0;S.nd[S.dread]++;S.ev.push({k:'grow',i:S.dread});}}
 if(S.left<=0&&S.ph==='go'){S.left=0;S.bit=S.fall=S.test=null;go(S,'show');}}
export const won=S=>S.win===1;
// somebody playing it. s 0 to 1: how good their eye is, and whether they start the horrible one first
export function bot(S,m,s){if(S.ph!=='go'||S.fall||S.test||!S.bit)return;const q=S.bit;if(S.dread>=0&&s>.45&&S.cur!==S.dread&&!S.heap[S.cur].length)return void pick(S,S.dread);
 if(q.pl===undefined){const r=rng(S.seed*7+S.drops*31+(m.seed||0)*911+S.again);r();q.pl=(r()+r()+r()-1.5)*(1-s)*.95;q.w8=.25+(1-s)*r()*1.6;}
 const H=S.heap[S.cur],t=top(S,S.cur);if(q.t<q.w8)return;if(!t)return void drop(S);const X=H.reduce((a,b)=>a+b.x,0)/H.length,aim=t.x*.55+X*.25+H[0].x*.2+q.pl;const x=swing(S);if(abs(x-aim)<.09||q.t>4.5&&abs(x-aim)<.3||q.t>7)drop(S);}
export function sim(def,seed,s=1,o={}){const S=fresh(def,seed,o);let n=0;while(S.ph!=='over'&&n++<40000){bot(S,{seed},s);step(S,1/30);if(o.log)for(const e of S.ev)o.log(S,e);S.ev.length=0;}S.steps=n;return S;}
