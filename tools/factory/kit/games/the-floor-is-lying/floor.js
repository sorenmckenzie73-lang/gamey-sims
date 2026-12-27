// The rules. Everybody stands on a stage in two halves (or thirds). There's a question. Run to the answer you believe. When the clock stops, the wrong floor opens.
// No pictures in here, so it can be played ten thousand times in a test. x goes across, z comes towards you.
import{make,rng,shuf,KINDS}from'./ask.js';
const{min,max,abs,floor,round,hypot,sin,cos,PI}=Math;
export const WD=15,DP=7.6,RAD=.5;
const d=(name,n,R,T,kinds,x,crowd,hearts,tw='')=>({name,n,R,T,kinds:kinds.split(' '),x,crowd,hearts,tw});
const E='tall heavy fast many know',A='tall heavy fast life when long hot many cap know';
// name, how many floors, how many questions, seconds, what about, how close (small is hard), how many in the crowd, hearts, and what's odd about it
// s: the floors swap places  k: lights out  i: slippery  e: the edge crumbles  c: the crowd's nearly always wrong
export const LV=[
 d('Two floors',[2],6,11,E,3,9,3),d('Follow nobody',[2],7,10,E,2.4,10,3),d('Older than you think',[2],7,10,'when life know tall',2.2,11,3),d('The crowd’s sure',[2],8,9,A,2,12,3,'c'),
 d('Three floors',[3],6,12,E,2.6,10,3),d('One in three',[3],7,11,A,2.2,11,3),d('Capital letters',[2,3],7,11,'cap',2,11,3),d('In the middle',[3],8,10,A,2,12,3,'c'),
 d('Now they move',[2],7,11,A,2,11,3,'s'),d('Swapsies',[2,3],7,11,E,1.9,12,3,'s'),d('Don’t settle',[3],8,11,A,1.8,12,3,'s'),d('Left is right',[2,3],8,10,A,1.7,13,2,'sc'),
 d('Lights out',[2],7,11,A,1.8,12,3,'k'),d('Where’s the floor?',[3],7,12,A,1.8,12,3,'k'),d('Listen to the feet',[2,3],8,11,A,1.6,13,3,'kc'),d('Bump in the dark',[3],8,11,A,1.6,13,2,'ks'),
 d('Somebody waxed it',[2],7,11,A,1.7,12,3,'i'),d('Long way to stop',[3],7,12,A,1.7,12,3,'i'),d('Skating',[2,3],8,11,A,1.5,13,3,'is'),d('Black ice',[2],8,11,A,1.5,13,2,'ik'),
 d('It’s getting smaller',[2],7,12,A,1.6,11,3,'e'),d('Mind the edge',[3],7,12,A,1.5,12,3,'e'),d('Crumbs',[2,3],8,12,A,1.4,12,3,'es'),d('Slippery slope',[2],8,12,A,1.4,12,2,'ei'),
 d('Everything moves',[2,3],8,11,A,1.4,13,3,'sc'),d('All in the dark',[3],8,11,A,1.3,13,2,'kis'),d('The smallest stage',[2,3],9,11,A,1.3,14,2,'esi'),d('The last one standing',[2,3],10,10,A,1.25,14,2,'?')];
LV.forEach((l,i)=>l.kn=l.lives?.7:[.72,.78,.82,.84,.85,.86,.88][i>>2]);
export const CH=['Two floors','Three floors','They swap places','Lights out','Somebody waxed it','It’s getting smaller','Everything at once'],CHN=['Run to the one that’s right. The other one opens.','Three answers now, and only one of them stays up.','They start in one place and finish in another. Watch the signs.','You’ve got a torch. The signs still glow, a bit.','You’ll slide. Set off early, and stop earlier.','The edge falls off while you’re thinking.','You’ve seen all of it before. Not all at the same time.'];
export const need=D=>D.R*2;
const R=(S,k)=>rng(S.seed*7919+S.q*131+k),L0=S=>!!S.def.lives;
const go=(S,ph)=>{S.ph=ph;S.t=0;S.ev.push({k:ph});};
export const pw=S=>S.W/S.n,floorAt=(S,x)=>max(0,min(S.n-1,floor((x+S.W/2)/pw(S))));
// whereabouts panel i's middle is
export const mid=(S,i)=>-S.W/2+pw(S)*(i+.5);
export const fresh=(def,seed,o={})=>{const S={def,seed,o,q:0,ph:'open',t:0,ev:[],hearts:def.hearts||def.lives,falls:0,coins:0,ok:0,n:2,W:WD,D:DP,w0:WD,d0:DP,used:new Set(),A:[],C:[],ord:[0,1,2]};const r=rng(seed*3+1),n=def.crowd;S.A=[{id:0,you:1,x:0,z:1.6,vx:0,vz:0,on:1,y:0,b:0},...Array.from({length:n},(_,i)=>({id:i+1,goose:i===0,sp:floor(r()*8),x:(r()-.5)*12,z:(r()-.5)*5.5,vx:0,vz:0,on:1,y:0,b:0,kn:i===0?.55:(def.kn||.74)+r()*(.98-(def.kn||.74)),fl:r()}))];return S;};
// a tall phone gets a squarer stage. Everybody's moved along to fit
export function shape(S,tall){const w=tall?10:WD,d=tall?9.6:DP;if(S.w0===w)return;const a=w/S.w0,b=d/S.d0;S.w0=w;S.d0=d;S.W*=a;S.D*=b;for(const p of[...S.A,...S.C]){p.x*=a;p.z*=b;if(p.tx!==undefined){p.tx*=a;p.tz*=b;}}}
export const alive=S=>S.A.filter(a=>a.on&&!a.you).length;
export function begin(S){const r=R(S,1),D=S.def,e=L0(S);S.tw=e?['','','','c','s','','k','i','e','s','ks','is','ek','es','ik'][min(14,S.q)]||(S.q>14?['ks','is','ei','es','ki','sc'][floor(r()*6)]:''):D.tw==='?'?['','c','s','k','i','e','ks','is','es','kis'][S.q%10]:D.tw;S.n=e?2+(r()<min(.6,S.q*.06)?1:0):D.n[floor(r()*D.n.length)];const x=e?max(1.25,2.8-S.q*.1):D.x;const K=shuf(r,e?KINDS:D.kinds);let q=null;for(let i=0;i<30&&!q;i++)q=make(S.seed*101+S.q*37+i*7919,K[i%K.length],S.n,x,S.used);S.Q=q;S.T=e?max(7.5,11-S.q*.12):D.T;
 S.W=S.w0;S.D=S.d0;S.ord=[...Array(S.n).keys()];S.sw=S.tw.includes('s')?S.T*(.36+r()*.14):0;S.sd=0;S.open=-1;S.edge=0;S.C=[];const p=S.A[0];p.on=1;
 // coins, on any floor, to get you moving about
 for(let i=0;i<4;i++)S.C.push({x:(r()-.5)*(S.w0-3),z:(r()-.5)*(S.d0-2.4),t:1+r()*S.T*.6,g:0});
 for(const a of S.A){if(a.you||!a.on)continue;const u=r(),c=S.tw.includes('c');const kn=(c?.3:a.kn);a.think=u<kn?q.a:(()=>{const w=[...Array(S.n).keys()].filter(i=>i!==q.a);return w[floor(r()*w.length)];})();a.at=S.T*(.1+r()*.5);a.dith=r()<.3?S.T*(.55+r()*.2):0;a.want=null;a.tx=a.x;a.tz=a.z;a.wob=r()*9;if(a.goose){a.at=S.T*.12;a.dith=0;a.fib=r()<.35;}}
 go(S,'ask');}
const lab=(S,i)=>S.ord.indexOf(i);// which place answer i is in just now
const FR=S=>S.tw.includes('i')?1.1:9,AC=S=>S.tw.includes('i')?9:62;
// move everybody. want: which way you're pushing, -1 to 1
function move(S,dt,mx,mz){const m=hypot(mx,mz)||1,q=m>1?1/m:1;for(const a of S.A){if(!a.on||a.fall)continue;let ax=0,az=0,sp=6.4;if(a.you){ax=mx*q;az=mz*q;if(a.b>0)sp=11;}else{const dx=a.tx-a.x,dz=a.tz-a.z,l=hypot(dx,dz);sp=5;if(l>.22){const k=min(1,l/1.2);ax=dx/l*k;az=dz/l*k;}}
  const f=FR(S),c=AC(S)*(sp/6.4)*(a.you?1:.95);a.vx+=ax*c*dt;a.vz+=az*c*dt;const g=Math.exp(-f*dt*(a.b>0?.35:1));a.vx*=g;a.vz*=g;const v=hypot(a.vx,a.vz);if(v>sp){a.vx*=sp/v;a.vz*=sp/v;}a.x+=a.vx*dt;a.z+=a.vz*dt;a.b=max(0,a.b-dt);a.cd=max(0,(a.cd||0)-dt);}
 // no walking through each other
 for(let i=0;i<S.A.length;i++){const a=S.A[i];if(!a.on||a.fall)continue;for(let j=i+1;j<S.A.length;j++){const b=S.A[j];if(!b.on||b.fall)continue;let dx=b.x-a.x,dz=b.z-a.z,l=hypot(dx,dz);const w=RAD*2*1.02;if(l<w){if(l<.001){dx=.01;dz=.01*(j%2?1:-1);l=.014;}const k=(w-l)/2/l,ay=a.you?.55:1,by=b.you?.55:1;a.x-=dx*k*ay*(b.b>0?3:1);a.z-=dz*k*ay*(b.b>0?3:1);b.x+=dx*k*by*(a.b>0?3:1);b.z+=dz*k*by*(a.b>0?3:1);if(a.b>0&&!b.hitT){b.vx+=dx/l*9;b.vz+=dz/l*9;b.hitT=.3;S.ev.push({k:'bump'});}}}}
 for(const a of S.A){if(a.hitT)a.hitT=max(0,a.hitT-dt);if(!a.on||a.fall)continue;const X=S.W/2-RAD*.7,Z=S.D/2-RAD*.7;if(S.tw.includes('e')&&S.ph==='ask'&&(abs(a.x)>S.W/2+.12||abs(a.z)>S.D/2+.12)&&S.edge>0){drop(S,a,1);continue;}if(!(S.tw.includes('e')&&S.edge>0&&a.you)){a.x=max(-X,min(X,a.x));a.z=max(-Z,min(Z,a.z));}else{const X2=S.w0/2+.6,Z2=S.d0/2+.6;a.x=max(-X2,min(X2,a.x));a.z=max(-Z2,min(Z2,a.z));}}}
function drop(S,a,edge=0){a.fall=.001;a.vy=0;S.ev.push({k:'fall',a,edge});}
export const barge=S=>{const p=S.A[0];if(p.on&&!p.fall&&!(p.cd>0)&&S.ph==='ask'){p.b=.26;p.cd=1.1;const v=hypot(p.vx,p.vz);if(v>.5){p.vx*=11/v;p.vz*=11/v;}S.ev.push({k:'barge'});}};
function judge(S){const r=lab(S,S.Q.a);S.right=r;S.open=1;let n=0;S.crowd0=alive(S);for(const a of S.A)if(a.on&&!a.fall&&floorAt(S,a.x)!==r){drop(S,a);n++;}S.gone=n;const p=S.A[0];S.safe=!p.fall;if(S.safe)S.ok++;}
export function next(S){if(S.ph!=='show')return;S.q++;if(S.hearts<=0)return go(S,'over');if(!L0(S)&&(S.q>=S.def.R||(alive(S)===0&&!S.tw.includes('c'))))return go(S,'over');if(S.tw.includes('c')||(L0(S)&&alive(S)<3)){if(S.A.some(a=>!a.on&&!a.you)){const r=R(S,77);for(const a of S.A)if(!a.on&&!a.you){a.on=1;a.fall=0;a.y=0;a.x=(r()-.5)*S.w0*.8;a.z=(r()-.5)*S.d0*.65;a.vx=a.vz=0;}S.ev.push({k:'more'});}}begin(S);}
export function step(S,dt,mx=0,mz=0){S.t+=dt;for(const a of S.A)if(a.fall){a.fall+=dt;a.vy-=26*dt;a.y+=a.vy*dt;if(a.y<-5&&a.on){a.on=0;S.ev.push({k:'splash',a});if(a.you){S.hearts--;S.falls++;S.ev.push({k:'ouch'});}}}
 const p=S.A[0];switch(S.ph){
 case'open':if(S.t>1.8)begin(S);break;
 case'ask':{const u=S.t;if(S.sw&&!S.sd&&u>S.sw){S.sd=1;const o=S.ord.slice();S.ord=S.n===2?[o[1],o[0]]:(S.q%2?[o[1],o[2],o[0]]:[o[2],o[0],o[1]]);S.swT=u;S.ev.push({k:'swap'});for(const a of S.A)if(!a.you&&a.on&&a.want!==null)a.at=u+.3+(a.fl*1.7);}
  if(S.tw.includes('e')){S.edge=min(1,u/S.T*1.05);S.W=S.w0*(1-.3*S.edge);S.D=S.d0*(1-.24*S.edge);}
  const cnt=Array(S.n).fill(0);for(const a of S.A)if(a.on&&!a.fall)cnt[floorAt(S,a.x)]++;const big=cnt.indexOf(max(...cnt));
  for(const a of S.A){if(a.you||!a.on||a.fall)continue;if(a.want===null){if(u>a.at){a.want=a.think;pick(S,a);if(a.goose)S.ev.push({k:'goose',i:a.think,fib:a.fib});}else if(((u*2+a.wob)|0)!==a.w0){a.w0=(u*2+a.wob)|0;const r=rng(a.id*77+a.w0*13+S.q);if(r()<.4){a.tx=a.x+(r()-.5)*3;a.tz=a.z+(r()-.5)*2;}}}
   else if(S.sd&&a.sq!==S.q&&u>a.at){a.sq=S.q;pick(S,a);}else if(a.dith&&u>a.dith){a.dith=0;if(a.fl<.55){a.want=S.ord[big];pick(S,a);}}
   const X=S.W/2-.8,Z=S.D/2-.7;a.tx=max(-X,min(X,a.tx));a.tz=max(-Z,min(Z,a.tz));}
  move(S,dt,mx,mz);for(const c of S.C)if(!c.g&&u>c.t&&p.on&&!p.fall&&hypot(p.x-c.x,p.z-c.z)<.95){c.g=1;S.coins++;S.ev.push({k:'coin',c});}
  if(u>=S.T){S.C=[];go(S,'hush');}else if(!p.on&&p.fall>1.4){S.C=[];S.t=S.T;go(S,'hush');}break;}
 case'hush':if(S.t<.35)move(S,dt,mx*.3,mz*.3);else for(const a of S.A){a.vx=a.vz=0;}if(S.t>.95){judge(S);go(S,'show');}break;
 case'show':if(S.t>1.5&&S.t-dt<=1.5&&!S.def.lives&&alive(S)===0&&p.on)S.ev.push({k:'alone'});if(S.t>(S.safe?4:5))next(S);break;}}
function pick(S,a){const i=S.ord.indexOf(a.want),r=rng(a.id*31+S.q*17+(S.sd||0)*5+7);a.tx=mid(S,i)+(r()-.5)*pw(S)*.72;a.tz=(r()-.5)*(S.D-1.6);}
export const won=S=>S.hearts>0;
// a pretend player. s 0 to 1
export function bot(S,m,s){const r=rng(S.seed*3+S.q*71+(m.seed||0)*911+5),p=S.A[0];if(S.ph==='show'&&S.t>1.2&&S.t<9)return next(S),[0,0];if(S.ph!=='ask'||!p.on||p.fall)return[0,0];const kn=r()<.3+.7*s,w=kn?S.Q.a:floor(r()*S.n);if(S.t<.5+(1-s)*2.5)return[0,0];const i=S.ord.indexOf(w);let tx=mid(S,i),tz=0;if(S.t<S.T*.55&&s>.3){const c=S.C.find(c=>!c.g&&S.t>c.t&&abs(c.x)<S.W/2-.6&&abs(c.z)<S.D/2-.5);if(c){tx=c.x;tz=c.z;}}const sl=S.tw.includes('i')?.55:.06,dx=tx-p.x-p.vx*sl,dz=tz-p.z-p.vz*sl,l=hypot(dx,dz);return l<.25?[0,0]:[dx/max(1,l),dz/max(1,l)];}
export function sim(def,seed,s=1,o={}){const S=fresh(def,seed,o);if(o.tall)shape(S,1);let n=0;while(S.ph!=='over'&&n++<60000){const v=s>=0?bot(S,{seed},s):[0,0];step(S,1/30,v[0],v[1]);if(o.log)for(const e of S.ev)o.log(S,e);S.ev.length=0;}S.steps=n;return S;}
