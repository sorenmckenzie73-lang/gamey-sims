// Grandad's Shed: the rules. Something's broken into bits, and every bit's got one place it goes.
const{sin,cos,PI,max,min,abs,floor,hypot,round,ceil}=Math;
export const rng=s=>{let a=(s*2654435761)>>>0;return()=>{a=(a+0x6d2b79f5)|0;let t=Math.imul(a^(a>>>15),1|a);t=(t+Math.imul(t^(t>>>7),61|t))^t;return((t^(t>>>14))>>>0)/4294967296;};};
// ---- outlines, all about 4 across, going round anticlockwise ----
const pol=(f,n=48)=>Array.from({length:n},(_,i)=>{const a=i/n*2*PI,r=f(a);return Array.isArray(r)?r:[cos(a)*r,sin(a)*r];}),ell=(a,b)=>pol(t=>[cos(t)*a,sin(t)*b]);
// a shape that's the same both sides: [height, half its width], from the bottom up
const pro=(P,k=4)=>{const R=[];for(let i=0;i<P.length-1;i++)for(let q=0;q<k;q++){const t=q/k,u=t*t*(3-2*t);R.push([P[i][0]+(P[i+1][0]-P[i][0])*t,P[i][1]+(P[i+1][1]-P[i][1])*u]);}R.push(P[P.length-1]);return[...R.map(([y,w])=>[w,y]),...R.slice().reverse().map(([y,w])=>[-w,y])];};
const rr=(w,h,r=.35)=>{const o=[];for(const[x,y,a]of[[w-r,h-r,0],[-w+r,h-r,PI/2],[-w+r,-h+r,PI],[w-r,-h+r,PI*1.5]])for(let i=0;i<=5;i++)o.push([x+cos(a+i/10*PI)*r,y+sin(a+i/10*PI)*r]);return o;};
export const SHAPE={plate:()=>ell(2,2),mug:()=>rr(1.45,1.6,.3),bowl:()=>pro([[-1.3,.8],[-1.05,.85],[-.2,1.75],[1.1,2.1]]),vase:()=>pro([[-2,.8],[-1.5,1.2],[-.4,1.55],[.8,.85],[1.4,.7],[2,1.05]]),clock:()=>pol(a=>1.9+.12*cos(a*12)),teapot:()=>ell(1.95,1.5),tile:()=>rr(1.8,1.8,.12),pig:()=>ell(2.05,1.45),heart:()=>pol(t=>[1.95*sin(t)**3*-1,(13*cos(t)-5*cos(2*t)-2*cos(3*t)-cos(4*t))/8+.2],60),boat:()=>[[-1.2,-1.1],[1.2,-1.1],[1.65,-.7],[2.1,.1],[1,.1],[.95,.7],[.4,1.7],[-.2,1.9],[-.75,.7],[-.8,.1],[-2.1,.1],[-1.65,-.7]],star:()=>pol(a=>1.72+.38*cos(5*(a-PI/2)),60),fish:()=>pol(a=>[cos(a)*2.05+(cos(a)<-.75?-.1:0),sin(a)*(1.2+.25*cos(a))],48),lamp:()=>pro([[-1.9,1.1],[-1.6,1],[-1,.75],[0,1.5],[.7,1.3],[1.9,.85]]),radio:()=>rr(2.1,1.35,.4),record:()=>ell(1.95,1.95),cup:()=>pro([[-2,1],[-1.6,.95],[-1.1,.6],[-.5,.95],[.4,1.55],[1.9,1.75]]),jug:()=>pro([[-1.8,1],[-1.2,1.4],[-.2,1.55],[.9,1.05],[1.9,1.25]]),house:()=>[[-1.55,-1.7],[1.55,-1.7],[1.55,.35],[1.9,.4],[0,1.95],[-1.9,.4],[-1.55,.35]],car:()=>[[-2.1,-.95],[2.1,-.95],[2.15,-.1],[1.6,.2],[1.05,1.15],[-.75,1.2],[-1.35,.25],[-2.05,.1]],moon:()=>pol(a=>1.95-.18*(cos(a)>.2?(cos(a)-.2):0)),bell:()=>pro([[-1.5,2],[-1.15,1.75],[-.2,1.3],[.9,1.05],[1.6,.6],[1.85,.25]]),mask:()=>pro([[-1.9,.45],[-1.3,1.05],[-.2,1.65],[.9,1.75],[1.7,1.2],[1.95,.6]]),egg:()=>pol(a=>[cos(a)*(1.55-.22*sin(a)),sin(a)*1.95]),apple:()=>pol(a=>1.75+.12*cos(2*a)-(abs(a-PI/2)<.4?.28*(1-abs(a-PI/2)/.4):0)),book:()=>rr(1.7,2,.12),frame:()=>rr(2.05,1.6,.1),owl:()=>pro([[-1.9,.9],[-1.2,1.45],[.2,1.5],[.9,1.25],[1.5,1.35],[1.95,1.0]]),sun:()=>pol(a=>1.8+.16*cos(10*a),80)};
// ---- breaking it ----
export const area=P=>{let a=0;for(let i=0;i<P.length;i++){const p=P[i],q=P[(i+1)%P.length];a+=p[0]*q[1]-q[0]*p[1];}return a/2;};
export const mid=P=>{let x=0,y=0,a=0;for(let i=0;i<P.length;i++){const p=P[i],q=P[(i+1)%P.length],c=p[0]*q[1]-q[0]*p[1];a+=c;x+=(p[0]+q[0])*c;y+=(p[1]+q[1])*c;}return[x/3/a,y/3/a];};
export const inside=(P,x,y)=>{let c=false;for(let i=0,j=P.length-1;i<P.length;j=i++)if((P[i][1]>y)!==(P[j][1]>y)&&x<(P[j][0]-P[i][0])*(y-P[i][1])/(P[j][1]-P[i][1])+P[i][0])c=!c;return c;};
// each corner remembers which bit's on the other side of the edge that starts there. -1's the outside
const clip=(P,a,b,j)=>{const mx=(a[0]+b[0])/2,my=(a[1]+b[1])/2,nx=b[0]-a[0],ny=b[1]-a[1],d=p=>(p[0]-mx)*nx+(p[1]-my)*ny,o=[];for(let i=0;i<P.length;i++){const p=P[i],q=P[(i+1)%P.length],dp=d(p),dq=d(q);if(dp<=0)o.push(p);if(dp<=0!==dq<=0){const t=dp/(dp-dq),x=[p[0]+(q[0]-p[0])*t,p[1]+(q[1]-p[1])*t,dp<=0?j:p[2]];o.push(x);}}return o;};
const jag=(a,b,i,j,sd)=>{if(i>j)return jag(b,a,j,i,sd).reverse();const L=hypot(b[0]-a[0],b[1]-a[1]),n=max(0,min(5,floor(L/.33))),nx=-(b[1]-a[1])/(L||1),ny=(b[0]-a[0])/(L||1),r=rng(sd*31+i*97+j*13),o=[];for(let k=1;k<=n;k++){const t=k/(n+1)+(r()-.5)*.35/(n+1),d=(r()-.5)*.2*min(1,L);o.push([a[0]+(b[0]-a[0])*t+nx*d,a[1]+(b[1]-a[1])*t+ny*d]);}return o;};
export function smash(kind,n,seed){const O=SHAPE[kind](),A=area(O),C=A<0?O.slice().reverse():O;let bx=2.3,best=null,bs=0;for(let z=0;z<160;z++){const r=rng(seed*7907+n*131+z*17+kind.length);r();let P=[],g=0;while(P.length<n&&g++<4000){const p=[(r()*2-1)*bx,(r()*2-1)*bx];if(inside(C,...p)&&P.every(q=>hypot(q[0]-p[0],q[1]-p[1])>1.5/Math.sqrt(n)))P.push(p);}if(P.length<n)continue;
  // even them up a bit
  for(let k=0;k<2;k++)P=P.map((p,i)=>{let c=C.map(q=>[q[0],q[1],-1]);P.forEach((q,j)=>{if(j!==i&&c.length)c=clip(c,p,q,j);});return c.length>2?mid(c):p;});
  const R=P.map((p,i)=>{let c=C.map(q=>[q[0],q[1],-1]);P.forEach((q,j)=>{if(j!==i&&c.length)c=clip(c,p,q,j);});return c.filter((q,k)=>{const w=c[(k+1)%c.length];return hypot(q[0]-w[0],q[1]-w[1])>1e-6;});});if(R.some(c=>c.length<3))continue;
  // no bit's in two halves, and none's a crumb
  if(R.some(c=>{const cr=c.filter(q=>q[2]>=0).length,run=c.filter((q,k)=>q[2]<0&&c[(k+c.length-1)%c.length][2]>=0).length;return run>1&&run>=cr||c.some((q,a)=>{let l=0;const N=c.length;for(let b=a+1;b<N;b++){const u=c[b-1],w=c[b];l+=hypot(u[0]-w[0],u[1]-w[1]);if(l>.7&&hypot(q[0]-w[0],q[1]-w[1])<.14){let m=0;for(let e=b;e<a+N;e++){const f=c[e%N],h=c[(e+1)%N];m+=hypot(f[0]-h[0],f[1]-h[1]);}if(m>.7)return true;}}return false;});}))continue;
  const AA=R.map(area),lo=min(...AA)/(abs(A)/n);if(abs(AA.reduce((a,b)=>a+b)-abs(A))>.02)continue;if(lo>bs){bs=lo;best={P,R};}if(lo>.62)break;}
 if(!best||bs<.3)throw new Error('would not break '+kind+' '+n);const{R}=best;
 return R.map((c,i)=>{const poly=[],nb={};c.forEach((p,k)=>{const q=c[(k+1)%c.length];poly.push([p[0],p[1]]);if(p[2]>=0){const l=hypot(p[0]-q[0],p[1]-q[1]);nb[p[2]]=(nb[p[2]]||0)+l;poly.push(...jag(p,q,i,p[2],seed));}});return{i,poly,c:mid(poly),nb:Object.keys(nb).map(Number).filter(j=>nb[j]>.18),cracks:c.map((p,k)=>p[2]>i?[[p[0],p[1]],...jag(p,c[(k+1)%c.length],i,p[2],seed),[c[(k+1)%c.length][0],c[(k+1)%c.length][1]],p[2]]:null).filter(Boolean)};});}
// ---- what's on the bench ----
// n: how many bits. tw: r they've been turned, w slow glue and one hand, x bits of something else in the box, m a bit's missing, p the pattern's worn off, g the Goose is about
const d=(k,n,tw='',o={})=>({k,n,tw,...o});
export const LV=[
 d('plate',4),d('mug',5),d('tile',6),d('bowl',7),
 d('heart',5,'r'),d('teapot',6,'r'),d('clock',7,'r'),d('boat',7,'r'),
 d('jug',6,'w'),d('egg',7,'w'),d('radio',8,'rw'),d('bell',8,'rw'),
 d('pig',6,'x'),d('fish',7,'x'),d('record',8,'rx'),d('car',8,'rx'),
 d('vase',7,'m'),d('apple',7,'rm'),d('lamp',8,'rm'),d('cup',9,'rm'),
 d('moon',6,'p'),d('star',7,'rp'),d('house',8,'rp'),d('mask',9,'rp'),
 d('owl',8,'rg'),d('frame',10,'rxg'),d('sun',10,'rwm'),d('book',12,'rwg')];
export const CH=['The bottom shelf','Which way up?','Wait for it','Two things in one box','There’s a bit missing','Nothing left to go on','The top shelf'],CHN=['Grandad’s shed’s full of broken things, and he won’t throw any of them away. Put them back together, and he’ll tell you why.','They’ve been jumbled up. Tap a bit to turn it round.','This glue’s slow, and you’ve only got one hand free. A bit won’t stick to something that’s still wet.','Something else got broken in the same box. Leave those bits out.','One bit’s gone for good. Find a bit off something else that fits. It won’t match, and that’s all right.','The paint’s worn off. All you’ve got is the shape.','These are the ones he’s kept till last. The Goose has found the shed.'];
export const KNOCKS=4;
const shuf=(a,r)=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=floor(r()*(i+1));[a[i],a[j]]=[a[j],a[i]];}return a;};
// a: what's on the bench. bits: everything in the tray. from 0 it's this thing, from 1 it's something else, 2 it's been cut from something else to fit
export function fresh(def,seed){const r=rng(seed*7+3);r();const H=smash(def.k,def.n,seed),tw=def.tw,has=c=>tw.includes(c);
 const foot=H.reduce((a,p)=>p.c[1]<H[a].c[1]?p.i:a,0),gone=has('m')?H.filter(p=>p.i!==foot).sort((a,b)=>b.nb.length-a.nb.length)[floor(r()*min(3,H.length-1))].i:-1,B=[];
 for(const p of H)if(p.i!==foot&&p.i!==gone)B.push({id:B.length,i:p.i,from:0,poly:p.poly,c:p.c});
 if(gone>=0){const p=H[gone];B.push({id:B.length,i:gone,from:2,poly:p.poly,c:p.c,k:1});const ok=smash('plate',def.n,seed+77).concat(smash('vase',def.n,seed+78)),A=area(p.poly);ok.sort((a,b)=>abs(area(a.poly)-A)-abs(area(b.poly)-A)).slice(0,2).forEach((q,z)=>B.push({id:B.length,i:-1,from:2,poly:q.poly,c:q.c,k:2+z}));}
 if(has('x')){const q=smash(def.k==='fish'?'pig':'plate',6,seed+99);shuf(q,r).slice(0,has('g')?2:3).forEach(p=>B.push({id:B.length,i:-1,from:1,poly:p.poly,c:p.c}));}
 for(const b of B)b.rot=has('r')?floor(r()*4):0;const ord=shuf(B.map(b=>b.id),r);
 return{def,seed,H,bits:B,ord,foot,on:H.map(p=>p.i===foot?1:0),wet:[],by:H.map(()=>-1),hands:has('w')?1:2,glue:has('w')?4.2:2.2,ph:'play',t:0,ev:[],knock:0,wrong:0,put:0,need:H.length-1,goose:has('g')?{t:9,b:-1,w:0}:null,win:0,score:0};}
export const HS=S=>S.H,setOn=(S,i)=>S.on[i]===1,used=(S,id)=>S.by.includes(id),left=S=>S.ord.filter(id=>!used(S,id)),can=(S,i)=>S.on[i]===0&&S.H[i].nb.some(j=>S.on[j]===1),holes=S=>S.H.filter(p=>S.on[p.i]===0).map(p=>p.i);
export function turn(S,id){if(S.ph!=='play'||used(S,id)||S.goose?.b===id)return false;const b=S.bits[id];b.rot=(b.rot+1)%4;S.ev.push({k:'turn',id});return true;}
// put a bit in a hole. It says why if it won't go
export function put(S,id,i){if(S.ph!=='play'||used(S,id)||S.on[i]!==0||S.goose?.b===id)return'no';const b=S.bits[id];
 if(!can(S,i)){const w=S.H[i].nb.some(j=>S.on[j]===2);S.ev.push({k:w?'wet':'air',id,i});return w?'wet':'air';}
 if(b.i!==i||b.rot){S.wrong++;S.knock++;S.ev.push({k:'wrong',id,i,r:b.i===i?1:0});if(S.knock>=KNOCKS){S.ph='show';S.t=0;S.win=0;S.ev.push({k:'stop'});}return'wrong';}
 if(S.wet.length>=S.hands){S.ev.push({k:'hands',id});return'hands';}
 S.on[i]=2;S.by[i]=id;S.wet.push({i,t:0});S.put++;S.score+=100;S.ev.push({k:'put',id,i});return'ok';}
export function shoo(S){const g=S.goose;if(!g||g.b<0||S.ph!=='play')return false;S.ev.push({k:'shoo',id:g.b});g.b=-1;g.t=14;S.score+=30;return true;}
export function step(S,dt){S.t+=dt;if(S.ph==='play'){for(const w of S.wet)w.t+=dt;for(const w of S.wet.filter(w=>w.t>=S.glue)){S.on[w.i]=1;S.ev.push({k:'set',i:w.i});}S.wet=S.wet.filter(w=>w.t<S.glue);
  const g=S.goose;if(g){if(g.b<0){g.t-=dt;if(g.t<=0){const L=left(S);if(L.length>1){g.b=L[floor(rng(S.seed+S.put*7+round(S.t))()*L.length)];g.w=0;S.ev.push({k:'goose',id:g.b});}else g.t=5;}}else{g.w+=dt;if(g.w>12){S.ev.push({k:'back',id:g.b});g.b=-1;g.t=16;}}}
  if(S.on.every(x=>x===1)){S.ph='show';S.t=0;S.win=1;S.score+=(KNOCKS-S.knock)*50;S.ev.push({k:'done'});}}
 else if(S.ph==='show'&&S.t>(S.win?5.5:3)){S.ph='over';S.ev.push({k:'over'});}}
export const won=S=>S.win===1,clean=S=>S.wrong===0,steady=S=>S.wrong<=1;
// somebody having a go. s 0 to 1
export function bot(S,m,s=1){if(S.ph!=='play')return;if(S.goose?.b>=0&&S.goose.w>1.2+(1-s)*4)return void shoo(S);m.t=(m.t||0)+1/30;if(m.t<.55+(1-s)*1.4)return;const L=left(S).filter(id=>S.goose?.b!==id);if(S.wet.length>=S.hands)return;const H=holes(S).filter(i=>can(S,i));if(!H.length||!L.length)return;const r=rng(S.seed*3+S.put*11+S.wrong*7+(m.seed||0)*5)();m.t=0;
 if(r<(1-s)*.5&&S.wrong+S.put*0<99){const id=L[floor(r*97)%L.length];return void put(S,id,H[floor(r*31)%H.length]);}
 for(const i of H){const id=L.find(q=>S.bits[q].i===i);if(id===undefined)continue;if(S.bits[id].rot)return void turn(S,id);return void put(S,id,i);}}
export function sim(def,seed,s=1){const S=fresh(def,seed),m={seed};let n=0;while(S.ph!=='over'&&n++<30000){bot(S,m,s);step(S,1/30);S.ev.length=0;}S.steps=n;return S;}
