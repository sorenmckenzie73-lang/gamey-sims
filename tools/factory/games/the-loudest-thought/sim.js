// The little theatre. One light, a bear who's trying to get on with something, and thoughts that walk on and shout.
// Whatever the light's on gets louder. Whatever it isn't on fades and goes. Shove one off and it often comes back, louder, in a hat.
import{N,U,KN,F}from'./lines.js';
const{min,max,abs,hypot,sin,cos,floor,PI,exp}=Math,cl=(v,a=0,b=1)=>min(b,max(a,v));
export const R=1.12,XM=3.1,YA=-1.5,YB=1.55,PAT=8,DT=.05,KD=2.6;
export const rng=s=>{let a=Math.imul(s|0,2654435761)>>>0;return()=>{a=a+0x6d2b79f5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296;};};
const pick=(a,r,used)=>{let i=floor(r()*a.length),n=0;while(used.has(a[i])&&n++<a.length)i=(i+1)%a.length;used.add(a[i]);return a[i];};
// a show: what comes on, and how far through
export function show(l){const r=rng(l.seed*7919+3),ev=[],used=new Set(),kn=[];for(let i=0;i<(l.kn||0);i++)kn.push(pick(KN,r,used));
 const n=l.n||0,u=l.u||0,f=l.f||0,k=kn.length*2,all=[];for(let i=0;i<n;i++)all.push('n');for(let i=0;i<f;i++)all.push('f');for(let i=0;i<k;i++)all.push('k');for(let i=all.length-1;i>0;i--){const j=floor(r()*(i+1));[all[i],all[j]]=[all[j],all[i]];}
 // the useful ones never come first, and never right at the end
 for(let i=0;i<u;i++)all.splice(1+floor((i+.35+.5*r())*(all.length-1)/u),0,'u');let q=0,z=0;all.forEach((t,i)=>{const at=.05+.84*i/max(1,all.length-1||1);let w,job;if(t==='u')[w,job]=pick(U,r,used);else if(t==='k'){const e=kn[q++%kn.length];w=e[1].find(x=>!used.has(x));used.add(w);}else if(t==='n')w=N[((l.o??l.seed)+z++)*11%N.length];else w=pick(F,r,used);ev.push({at:all.length===1?.12:at,t,w,job,v:t==='u'?.75:t==='k'?.95+.3*r():(l.v||1.5)+(r()-.5)*.5,sd:r()<.5?-1:1,b:r()<(l.back??.8)?1:0});});
 return{l,ev,kn:kn.map(e=>e[0])};}
export function fresh(l,sh=show(l)){const S={t:0,pr:0,on:0,off:0,L:[-2.5,.1],g:[-2.5,.1],q:[-2.5,.1],D:[0,0],pat:PAT,T:[],i:0,id:1,jobs:[],miss:0,shv:0,pg:(l.u||0)+(l.u?1:0),back:[],hl:0,hn:l.f?3:0,who:0,wt:4.5,ev:[],over:0};S.sh=sh;S.l=l;return S;}
// who the light ought to be on, and where they are
export const spot=S=>{const l=S.l;if(l.two)return S.who?[1.35,.35]:[-1.35,.35];if(l.walk)return[(l.wa||1.5)*sin(S.pr*PI*l.walk*2),.35+.2*(l.wa||1.5)*sin(S.pr*PI*l.walk*3)];return[0,.35];};
export const lit=(S,x,y)=>cl(1.55-hypot(S.L[0]-x,(S.L[1]-y)*1.1)/R*1.02);
function enter(S,e,more=0){const r=rng(S.id*131+S.sh.l.seed*17+floor(S.pr*97)),b=S.l.two?[0,.35]:spot(S);let x=0,y=0,bd=-9;for(let i=0;i<30;i++){const a=r()*PI*2,d=1.95+.75*r(),X=cl(b[0]+cos(a)*d*1.25,-XM+.3,XM-.3),Y=cl(b[1]+sin(a)*d,YA,YB),bs=S.l.two?[[-1.35,.35],[1.35,.35]]:[b];let m=9;for(const q of S.T)m=min(m,hypot(q.gx-X,q.gy-Y));for(const q of bs)m=min(m,hypot(q[0]-X,q[1]-Y)*.86);if(Y>b[1]-.1&&abs(X-b[0])<1.9||Y<b[1]&&abs(X-b[0])<1.35)m-=1.2;if(m>bd){bd=m;x=X;y=Y;}}
 const o={id:S.id++,t:e.t,w:e.w,job:e.job||'',v:min(3.2,e.v+more),x:e.sd*5,y:min(y,.6),gx:x,gy:y,a:0,st:'in',h:e.h||0,b:e.b,sd:e.sd,m:0};S.T.push(o);S.ev.push({k:'in',o});return o;}
const off=(S,o,why)=>{o.st='off';o.a=0;S.ev.push({k:'off',o,why});};
export function act(S,a,id){if(S.over)return false;const o=S.T.find(o=>o.id===id&&o.st!=='off');if(a==='shove'){if(!o)return false;S.shv++;off(S,o,'shove');if(o.t==='u'||o.b)S.back.push([S.t+(o.t==='u'?4:5+S.shv%3),{t:o.t,w:o.w,job:o.job,v:o.t==='u'?o.v:min(3.1,max(1.2,o.v)+.7),sd:-o.sd,h:min(5,o.h+1),b:o.h>1?0:o.b}]);return true;}
 if(a==='note'){if(!o||S.pg<1)return false;if(lit(S,o.x,o.y)<.45){S.ev.push({k:'dark',o});return false;}S.pg--;if(o.t==='u')S.jobs.push(o.job);S.ev.push({k:'note',o});off(S,o,'note');return true;}
 if(a==='house'){if(S.hn<1||S.hl>0)return false;S.hn--;S.hl=2.6;let n=0;for(const q of S.T)if(q.t==='f'&&q.st!=='off'){off(S,q,'look');n++;}S.ev.push({k:'house',n});return true;}return false;}
export const pull=(S,o)=>{const d=hypot(o.x-S.L[0],o.y-S.L[1]),w=.62+.38*sin(S.t*(2.1+o.id%3*.35)+o.id*2);return o.st==='off'||o.t==='u'?0:S.l.pull*o.v*w*d/(.35+d)/(1+(d/2.4)**2);};
export function step(S,dt=DT){if(S.over)return;S.t+=dt;const b=spot(S);if(S.hl>0){S.hl-=dt;return;}
 // the light goes where you send it, but the loud ones lean on it
 let px=0,py=0;for(const o of S.T){const p=pull(S,o);if(p){const d=hypot(o.x-S.L[0],o.y-S.L[1])||1;px+=(o.x-S.L[0])/d*p;py+=(o.y-S.L[1])/d*p;}}const k=1-exp(-14*dt),k2=1-exp(-KD*dt);for(let i=0;i<2;i++){S.q[i]+=(S.g[i]-S.q[i])*k;S.D[i]+=((i?py:px)/KD-S.D[i])*k2;}S.L[0]=cl(S.q[0]+S.D[0],-XM-.4,XM+.4);S.L[1]=cl(S.q[1]+S.D[1],YA-.4,YB+.4);
 const f=lit(S,...b);S.f=f;if(f>.35){S.pr+=dt*f/S.l.need;S.on+=dt;S.pat=min(PAT,S.pat+dt*.6);}else if(S.on>0){S.off+=dt;S.pat-=dt;}
 for(const o of S.T){o.a+=dt;if(o.st==='in'){const d=hypot(o.gx-o.x,o.gy-o.y),v=2.6*dt;if(d<=v){o.x=o.gx;o.y=o.gy;o.st='on';o.a=0;}else{o.x+=(o.gx-o.x)/d*v;o.y+=(o.gy-o.y)/d*v;}}else if(o.st==='on'){const q=lit(S,o.x,o.y);if(o.t==='u'){if(o.a>(o.m?14:11)&&q<.3){S.miss++;off(S,o,'miss');}}else{o.v+=q>.4?dt*.55*q:-dt*.17;o.v=min(3.2,o.v);if(o.v<.5)off(S,o,'fade');}}else{o.x+=(o.x<0?-1:1)*dt*(o.a>.1?4.5:1);}}
 S.T=S.T.filter(o=>o.st!=='off'||abs(o.x)<5.2);const live=S.T.filter(o=>o.st!=='off').length;
 for(let i=0;i<S.back.length;i++)if(S.t>=S.back[i][0]&&live<4&&S.pr<.94){const[,e]=S.back.splice(i,1)[0];enter(S,e);break;}
 if(S.i<S.sh.ev.length&&S.pr>=S.sh.ev[S.i].at&&live<(S.l.mx||3)&&(!S.lt||S.t-S.lt>1.6)){S.lt=S.t;enter(S,S.sh.ev[S.i++]);}
 if(S.l.two){S.wt-=dt;if(S.wt<=0&&S.pr<.93){S.who^=1;S.wt=3.6+((S.id*37+floor(S.t))%5)*.6;S.ev.push({k:'turn'});}}
 if(S.pr>=1){S.pr=1;for(const o of S.T)if(o.t==='u'&&o.st!=='off')S.miss++;for(const[,e]of S.back)if(e.t==='u')S.miss++;S.over=1;S.ev.push({k:'end'});}else if(S.pat<=0){S.pat=0;S.over=2;S.ev.push({k:'curtain'});}}
export const steady=S=>S.on/max(.01,S.on+S.off);
// a player: x is how good they are, 0 to 1
export function bot(S,m,x=1,A=act){m.r??=rng(floor(x*977)+S.l.seed*31+(m.seed||0)*101);const r=m.r;m.w=(m.w||0)-DT;if(m.w>0)return;m.w=.1+.25*(1-x);let to=spot(S);const live=S.T.filter(o=>o.st!=='off'),u=live.find(o=>o.t==='u'&&o.st==='on');if(u&&S.pg>0&&r()<.35+x){to=[u.x,u.y];if(lit(S,u.x,u.y)>.5){A(S,'note',u.id);to=spot(S);}}
 if(live.filter(o=>o.t==='f').length>(x>.7?0:1)&&S.hn&&r()<x)A(S,'house',0);if(x<.6&&live.length&&r()<.06)A(S,'shove',live[floor(r()*live.length)].id);
 const px=S.D[0],py=S.D[1],e=(1-x)*1.5;S.g=[to[0]-px*x+(r()-.5)*e,to[1]-py*x+(r()-.5)*e];}
export function sim(l,x=1,seed=0,cap=6000){const S=fresh(l),m={seed};let n=0;while(!S.over&&n++<cap){bot(S,m,x);step(S);S.ev=[];}return S;}
