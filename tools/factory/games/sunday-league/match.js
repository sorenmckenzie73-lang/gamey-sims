// Sunday League: the rules. One pass, then everybody runs. Get somebody a clear shot.
// The pitch is 20 long and 12 wide. You kick towards x=20.
const{hypot,min,max,abs,floor,sin,cos,PI}=Math;export const LEN=20,WID=12,GOAL=[4,8];
export const rng=s=>{let a=(s*2654435761)>>>0;return()=>{a=(a+0x6d2b79f5)|0;let t=Math.imul(a^(a>>>15),1|a);t=(t+Math.imul(t^(t>>>7),61|t))^t;return((t^(t>>>14))>>>0)/4294967296;};};
export const near=(p,a,b)=>{const dx=b[0]-a[0],dy=b[1]-a[1],L=dx*dx+dy*dy||1,t=max(0,min(1,((p[0]-a[0])*dx+(p[1]-a[1])*dy)/L));return[hypot(p[0]-a[0]-dx*t,p[1]-a[1]-dy*t),t];};
// tw: p puddles, u puff (two goes each), l one long ball, k a keeper who moves, g the Goose
const d=(name,n,m,max,tw='')=>({name,n,m,max,tw});
export const LV=[d('Turn up',3,1,3),d('Two of them',3,2,3),d('Look up',4,2,3),d('It’s only a friendly',4,3,4),
 d('Bit wet out',4,2,4,'p'),d('Puddle by the goal',4,3,4,'p'),d('That’s a pond',5,3,4,'p'),d('Play on',5,4,5,'p'),
 d('Out of puff',4,2,4,'u'),d('Who’s got the oranges?',4,3,4,'u'),d('Stitch',5,3,5,'u'),d('Extra time',5,4,5,'u'),
 d('Hoof it',4,3,3,'l'),d('Over the top',4,4,4,'l'),d('Route one',5,4,4,'l'),d('Head it',5,5,5,'l'),
 d('Their goalie’s a dentist',4,3,4,'k'),d('She’s good, though',4,3,4,'k'),d('Penalty shout',5,4,5,'k'),d('Cup replay',5,4,5,'kp'),
 d('Goose on the pitch',4,2,4,'g'),d('He’s on their side',4,3,4,'g'),d('Off the Goose',5,4,5,'g'),d('Man of the match',5,4,5,'gp'),
 d('Semi-final',5,4,5,'ul'),d('It’s snowing',5,4,5,'kpg'),d('Last minute',5,5,5,'ulk'),d('The Cup',6,5,6,'lkpg')];
LV.forEach((L,i)=>L.hard=i<2?1:i<4?.7:max(.12,.55-i*.016));
export const CH=['Kick-off','It rained','Not as young as we were','Get rid of it','Between the sticks','Goose on the pitch','The Cup'];
export const CUT=.95,RUN=1.75,SHOT=8.6,SAVE=.95,POOL=1.25;
const cl=(v,a,b)=>max(a,min(b,v));
// one chance: where everybody is
export function deal(def,seed){const has=c=>def.tw.includes(c);for(let z=0;z<900;z++){const r=rng(seed*7919+z*131+def.n*7+def.m*3);r();const P=[],D=[],W=[];
  P.push({x:2+r()*2,y:3+r()*6});let g=0;while(P.length<def.n&&g++<200){const i=P.length,q={x:4+(i/def.n)*9+r()*3,y:1.2+r()*9.6};if(P.every(p=>hypot(p.x-q.x,p.y-q.y)>2.6))P.push(q);}if(P.length<def.n)continue;
  for(const[i,p]of P.entries()){const a=(r()-.5)*2.2,l=i?.7+r()*1.1:.4;p.vx=cos(a)*l;p.vy=sin(a)*l;}
  g=0;while(D.length<def.m&&g++<200){const i=D.length,q={x:6+(i/def.m)*9+r()*3,y:1.4+r()*9.2};if(P.every(p=>hypot(p.x-q.x,p.y-q.y)>1.7)&&D.every(p=>hypot(p.x-q.x,p.y-q.y)>1.8))D.push(q);}if(D.length<def.m)continue;
  if(has('p'))for(let i=0;i<2;i++){const q={x:5+r()*11,y:2+r()*8,r:1.15+r()*.5};if(P.every(p=>hypot(p.x-q.x,p.y-q.y)>q.r+.6))W.push(q);}
  const S={def,P,D,W,K:{y:6+(has('k')?(r()-.5)*2.4:0),v:has('k')?(r()<.5?-1:1)*1.1:0},G:has('g')?{x:8+r()*6,y:2.5+r()*7,vx:0,vy:(r()<.5?-1:1)*1.4}:null,ball:0,n:0,long:has('l')?1:0,use:P.map((_,i)=>i?0:1),end:''};
  const b=solve(S,def.max);if(b&&b.length>=min(3,def.max-1)&&b.length<=def.max&&!canShoot(S).ok&&lucky(S,z)<=(def.hard??.4)+z*.0004)return{...S,best:b,z};}
 throw new Error('no chance '+def.name);}
// how often you'd score if you just kept giving it to anybody who's free
export const lucky=(S0,z=0)=>{let w=0;const r=rng(z+77),N=36;for(let q=0;q<N;q++){const S=copy(S0);let n=0;while(!S.end&&n++<9){if(canShoot(S).ok){w++;break;}const a=pt(S.P[S.ball]),c=S.P.map((_,i)=>i).filter(i=>i!==S.ball&&!tired(S,i)&&line(S,a,pt(S.P[i])).ok);if(!c.length)break;pass(S,c[floor(r()*c.length)]);}}return w/N;};
export const copy=S=>({...S,P:S.P.map(p=>({...p})),D:S.D.map(p=>({...p})),K:{...S.K},G:S.G&&{...S.G},use:[...S.use]});
const pt=p=>[p.x,p.y];
// what happens if it goes from here to there. hoof: over one head
export function line(S,a,b,hoof=0){const L=hypot(b[0]-a[0],b[1]-a[1]);let hit=null,t0=2;const over=hoof?[]:null;for(const[i,q]of S.D.entries()){const[e,t]=near(pt(q),a,b);if(e<CUT&&t>.04){if(hoof&&t<.86&&t>.1){over.push(i);continue;}if(t<t0){t0=t;hit={k:'man',i,t,at:[a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t]};}}}
 if(!hoof)for(const[i,w]of S.W.entries()){const[e,t]=near(pt(w),a,b);if(e<w.r&&t>.02&&t<t0){t0=t;hit={k:'wet',i,t,at:[a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t]};}}
 if(S.G&&!hoof){const[e,t]=near(pt(S.G),a,b);if(e<.7&&t<t0&&t>.04){t0=t;hit={k:'goose',t,at:[a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t]};}}
 return{ok:!hit,hit,L};}
export const tired=(S,i)=>S.def.tw.includes('u')&&S.use[i]>=2;
// can they shoot, and at which bit of the goal
export function canShoot(S){const p=S.P[S.ball],a=pt(p);if(20-p.x>SHOT)return{ok:0,far:1};let best=null;for(let y=GOAL[0]+.35;y<=GOAL[1]-.35;y+=.3){const b=[LEN,y],l=line(S,a,b),k=near([LEN-.7,S.K.y],a,b)[0];if(l.ok&&k>SAVE&&(!best||k>best.k))best={y,k};}return best?{ok:1,y:best.y}:{ok:0,far:0};}
// everybody has a run
export function run(S){const b=S.P[S.ball];S.P.forEach((p,i)=>{if(i===S.ball)return;p.x+=p.vx;p.y+=p.vy;if(p.x>LEN-1.6||p.x<1.2)p.vx*=-1;if(p.y>WID-.9||p.y<.9)p.vy*=-1;p.x=cl(p.x,1.2,LEN-1.6);p.y=cl(p.y,.9,WID-.9);});
 S.D.forEach((q,i)=>{const L=hypot(b.x-q.x,b.y-q.y)||1,s=i===nearD(S)?RUN:RUN*.45,k=min(s,max(0,L-1.3))/L;q.x+=(b.x-q.x)*k;q.y+=(b.y-q.y)*k;});
 for(let i=0;i<S.D.length;i++)for(let j=0;j<i;j++){const a=S.D[i],c=S.D[j],L=hypot(a.x-c.x,a.y-c.y);if(L<1.3){const k=(1.3-L)/2/(L||1);a.x+=(a.x-c.x)*k;a.y+=(a.y-c.y)*k;c.x-=(a.x-c.x)*k;c.y-=(a.y-c.y)*k;}}
 if(S.K.v){S.K.y+=S.K.v;if(S.K.y>7.2||S.K.y<4.8)S.K.v*=-1;S.K.y=cl(S.K.y,4.6,7.4);}if(S.G){S.G.y+=S.G.vy;if(S.G.y>10.6||S.G.y<1.4){S.G.vy*=-1;S.G.y=cl(S.G.y,1.4,10.6);}}}
const nearD=S=>{const b=S.P[S.ball];let k=-1,d=99;S.D.forEach((q,i)=>{const L=hypot(b.x-q.x,b.y-q.y);if(L<d){d=L;k=i;}});return k;};
// a pass. It says how it went
export function pass(S,i,hoof=0){if(S.end||i===S.ball||tired(S,i)||hoof&&!S.long)return{ok:0,no:1};const l=line(S,pt(S.P[S.ball]),pt(S.P[i]),hoof);if(hoof)S.long--;S.n++;if(!l.ok){S.end=l.hit.k;return l;}S.ball=i;S.use[i]++;run(S);if(S.n>=S.def.max&&!canShoot(S).ok)S.end='slow';return l;}
export function shoot(S){const c=canShoot(S);if(c.ok)S.end='goal';return c;}
// every way through it, shortest first
export function solve(S0,mx=6){let F=[[copy(S0),[]]];for(let n=0;n<=mx;n++){const N=[];for(const[S,h]of F){if(canShoot(S).ok)return h.concat([['shot']]);if(n===mx)continue;for(let i=0;i<S.P.length;i++)for(const f of S.long?[0,1]:[0]){if(i===S.ball)continue;const Q=copy(S);const r=pass(Q,i,f);if(r.ok&&!Q.end)N.push([Q,h.concat([[i,f]])]);}}if(!N.length)return null;F=N.length>700?N.slice(0,700):N;}return null;}
