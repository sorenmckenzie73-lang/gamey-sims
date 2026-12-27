// The rules. No pictures in here, so it can be played ten thousand times in a test.
// Prizes go by. Then everybody bids: "I can remember five." "Six." Until somebody says "Go on then", and whoever said the most has to prove it.
// Get them all: ten points each. Get one wrong, and everybody else gets the points.
import{P,ALL,GROUP}from'./prizes.js';
const{min,max,floor,round,ceil}=Math;
export const rng=s=>{let a=Math.imul(s|0,2654435761)>>>0;return()=>{a=a+0x6d2b79f5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296;};};
const shuf=(r,a)=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=floor(r()*(i+1));[a[i],a[j]]=[a[j],a[i]];}return a;};
export const PAY=10,COL=[{n:'Blue',c:0x2f9bff},{n:'Red',c:0xff4a5a},{n:'Yellow',c:0xffc928},{n:'Green',c:0x35c95a},{n:'Purple',c:0xa45cff}];
// four things to remember about what goes by
export const KIND={belt:{name:'What was on it?',ask:'Remember as many as you can',say:n=>`${n} thing${n>1?'s':''} off the belt`},order:{name:'In the right order',ask:'Remember them from the first one on',say:n=>`the first ${n}, in order`},stand:{name:'What colour was it on?',ask:'Remember which colour stand each one’s on',say:n=>`${n} colour${n>1?'s':''}`},doors:{name:'Behind the doors',ask:'Remember where everything is',say:n=>`${n} door${n>1?'s':''}`}};
// who's who. m: how good their memory is. g: how much they show off
export const WHO={goose:{name:'The Goose',m:.42,g:2.2},owl:{name:'Olive',m:.64,g:.1},rabbit:{name:'Dash',m:.45,g:1.3},bear:{name:'Bruno',m:.52,g:.6},mouse:{name:'Pip',m:.55,g:-.8}};
const d=(name,kinds,n,pace,opp,up=0,like=0)=>({name,kinds:kinds.split('').map(k=>({b:'belt',o:'order',s:'stand',d:'doors'}[k])),n,pace,opp,up,like});
// name, what sort of rounds, how many go by, seconds between them, who's against you, how much better they are, and how much the wrong ones look like the right ones
export const SH=[
 d('Say a number','bb',6,1.7,['goose']),d('First things first','bob',6,1.7,['goose']),d('Shut that door','bdo',6,1.6,['goose']),d('All the colours','sbd',6,1.6,['goose']),
 d('Big talk','bob',7,1.6,['goose','rabbit']),d('Queue here','obo',7,1.5,['goose']),d('Knock knock','dbd',8,1.5,['goose','bear']),d('Matching socks','sos',7,1.5,['goose','bear']),
 d('Bring a trolley','bdb',9,1.5,['goose','rabbit']),d('Loud and clear','sbo',8,1.4,['goose','owl']),d('Wrong door','dsd',9,1.4,['goose','bear']),d('Sounds familiar','bob',9,1.4,['goose','mouse'],0,.5),
 d('Everybody’s talking','bsob',9,1.4,['goose','rabbit','bear'],0,.4),d('Second helpings','odb',9,1.3,['goose','owl'],0,.5),d('Traffic lights','sbs',9,1.3,['goose','rabbit'],.02,.5),d('Twelve doors','ddb',12,1.3,['goose','mouse','bear'],.02,.5),
 d('That’s what I said','bob',11,1.3,['goose','owl'],.03,.7),d('No peeping','dod',12,1.2,['goose','bear'],.03,.7),d('Paint job','sbs',11,1.2,['goose','mouse','rabbit'],.04,.7),d('One long queue','obo',11,1.2,['goose','owl'],.04,.7),
 d('You and whose army?','bdob',12,1.1,['goose','rabbit','bear'],.05,.9),d('Blink','sbd',12,1,['goose','mouse','owl'],.05,.9),d('Put up or hush up','osbd',13,1,['goose','bear','owl'],.06,1),d('Everything must go','bsdob',14,1,['goose','owl','rabbit'],.08,1)];
export const CH=['The front window','Up the escalator','Kitchens and carpets','The food hall','The top floor','After closing time'],CHN=['Things go by. Say how many you can remember, and mean it.','They’re getting noisy up here.','There’s more on the belt now. Some of it’s nearly the same.','Three of them against you, some nights.','They’re better at this than they look.','The most there is, as quick as it goes.'];
const R=(S,k)=>rng(S.seed*7919+S.r*131+k);
export const fresh=(def,seed,o={})=>({def,seed,o,r:0,ph:'open',t:0,ev:[],D:o.D||{},all:0,ok:0,cal:0,best:0,P:[{id:'you',score:0},...def.opp.map(w=>({id:w,score:0}))].map(p=>({bid:0,...p}))});
export const me=S=>S.P[0],rounds=S=>S.def.lives?Infinity:S.def.kinds.length,mult=S=>!S.def.lives&&S.r===S.def.kinds.length-1?2:1,least=S=>S.def.lives?min(12,2+floor(S.r/2)):1;
const D0={open:3,call:2.6,shut:1.1,dare:2,res:4.6,sum:4,over:0},go=(S,ph)=>{S.ph=ph;S.t=0;S.ev.push({k:ph});};
// what goes by, and what's on the wall afterwards
export function deal(S){const r=R(S,1),L=S.def.lives,n=S.n=L?min(14,5+S.r):S.def.n,kd=S.kind=L?['belt','order','doors','stand'][(S.seed+S.r)%4]:S.def.kinds[S.r],like=L?min(1,S.r*.1):S.def.like;S.pace=L?max(1,1.6-S.r*.05):S.def.pace;
 S.L=shuf(r,ALL).slice(0,n);S.col=S.L.map(()=>floor(r()*COL.length));for(let i=2;i<n;i++)if(S.col[i]===S.col[i-1]&&S.col[i]===S.col[i-2])S.col[i]=(S.col[i]+1)%COL.length;
 if(kd==='belt'){const rest=shuf(r,ALL.filter(i=>!S.L.includes(i))),gs=new Set(S.L.map(i=>P[i].g)),k=max(4,round(n*.7)),near=rest.filter(i=>gs.has(P[i].g)),far=rest.filter(i=>!gs.has(P[i].g)),a=round(k*like),x=[...near.slice(0,a),...far,...near.slice(a)].slice(0,k);S.wall=shuf(r,[...S.L,...x]);S.seq=null;}
 else if(kd==='order'){S.wall=shuf(r,S.L);S.seq=S.L;}
 else{S.wall=kd==='doors'?S.L.slice():COL.map((c,i)=>i);S.seq=shuf(r,S.L);}}
// is that the right one to press, for the j-th answer?
export const right=(S,i,j=S.got.length)=>S.kind==='belt'?S.L.includes(S.wall[i])&&!S.got.includes(i):S.kind==='order'?S.wall[i]===S.seq[j]:S.kind==='doors'?S.wall[i]===S.seq[j]:i===S.col[S.L.indexOf(S.seq[j])];
export function begin(S){deal(S);S.top=-1;S.by=-1;S.got=[];S.miss=null;S.res=null;S.done=0;S.caller=-1;for(const p of S.P){p.bid=0;p.won=0;}
 S.P.forEach((p,i)=>{if(p.id==='you')return;const w=WHO[p.id],r=R(S,20+i),m=min(.95,w.m+(S.def.up||0));let kn=0,first=0,run=1;for(let j=0;j<S.n;j++){const e=j<2||j>S.n-3?.1:0,h=S.kind==='order'?1.08-j*.09:S.n>9?.92:1,u=r()<min(.97,m*h+e);kn+=u;if(run&&u)first++;else run=0;}p.kn=max(1,S.kind==='order'?first:kn);p.lim=max(1,min(S.n,round(p.kn+w.g*(.6+.8*r())*(p.kn>S.n*.7?.6:1)+(r()-.5))));p.think=1+r()*1.6;});
 S.turn=S.r%S.P.length;if(S.def.lives)S.turn=0;go(S,'call');}
export const beltLen=S=>S.kind==='doors'?2+S.n*(S.pace*.62):S.n*S.pace+S.pace*2.2;
const cur=S=>S.P[S.turn];
export const canCall=S=>S.top>0,lo=S=>S.top>0?S.top+1:least(S);
// somebody says a number, or "Go on then" (0)
export function bid(S,i,n){if(S.ph!=='bid'||S.turn!==i)return false;if(!n){if(!canCall(S))return false;S.caller=i;if(i===0)S.cal++;S.ev.push({k:'called',p:i});go(S,'dare');return true;}
 if(!(n>=lo(S)&&n<=S.n))return false;S.top=n;S.by=i;S.P[i].bid=n;S.ev.push({k:'bidded',p:i,n});if(S.def.lives){S.caller=-1;go(S,'dare');return true;}S.turn=(i+1)%S.P.length;S.t=0;return true;}
export function press(S,i){if(S.ph!=='prove'||S.by!==0&&!S.auto||!(i>=0&&i<S.wall.length)||S.res!==null)return;if((S.kind==='belt'||S.kind==='order')&&S.got.includes(i)||S.kind==='doors'&&S.got.includes(i))return;const ok=right(S,i);if(ok){S.got.push(i);S.pt=0;S.ev.push({k:'hit',i});if(S.got.length>=S.top)end(S,1);}else{S.miss=i;S.ev.push({k:'miss',i});end(S,0);}}
export const answer=S=>S.wall.findIndex((_,i)=>right(S,i));
function end(S,ok){S.res=ok;const m=mult(S),w=S.top*PAY*m,p=S.P[S.by];S.win=w;if(ok){p.score+=w;p.won=w;}else if(S.P.length>1)for(const q of S.P)if(q!==p){q.score+=w;q.won=w;}if(S.by===0){S.all++;S.ok+=ok;if(ok)S.best=max(S.best,S.top);}S.wt=0;S.done=1;}
const proveT=S=>10+S.top*6;export const left=S=>max(0,proveT(S)-S.t);
export const ranks=S=>[...S.P].sort((a,b)=>b.score-a.score),won=S=>S.P.every(p=>p===S.P[0]||p.score<S.P[0].score);
export function next(S){if(S.ph==='res'){if(S.def.lives&&S.all-S.ok>=S.def.lives)return go(S,'over');go(S,S.def.lives?'gap':'sum');if(S.def.lives){S.r++;begin(S);}}else if(S.ph==='sum'){S.r++;if(S.r>=rounds(S))go(S,'over');else begin(S);}}
export function step(S,dt){S.t+=dt;if(S.D.hold?.(S))return;const L=k=>S.D[k]??D0[k];switch(S.ph){
 case'open':if(S.t>L('open'))begin(S);break;
 case'call':if(S.t>L('call'))go(S,'belt');break;
 case'belt':if(S.t>beltLen(S))go(S,'shut');break;
 case'shut':if(S.t>L('shut'))go(S,'bid');break;
 case'bid':{const p=cur(S);if(p.id==='you'){if(S.t>20)bid(S,0,canCall(S)?0:lo(S));break;}if(S.t<p.think)break;const r=rng(S.seed*31+S.r*7+S.top*13+S.turn)(),a=lo(S);if(a>S.n||canCall(S)&&a>p.lim)bid(S,S.turn,0);else{const room=p.lim-a,j=S.top>0?(r<.3&&room>1?1:0):floor(max(0,p.lim*(p.id==='goose'?.55:.45)-a+1)*(.6+.4*r));bid(S,S.turn,min(S.n,a+max(0,j)));}break;}
 case'dare':if(S.t>L('dare')){S.got=[];S.pt=0;S.done=0;go(S,'prove');}break;
 case'prove':S.pt+=dt;if(S.done){S.wt+=dt;if(S.wt>1)go(S,'res');break;}
  if(S.by!==0){// they press them one at a time, and slow down when they're not sure
   const p=S.P[S.by],k=S.got.length,sure=k<p.kn,w=(sure?.75:1.7)*(p.id==='owl'?1.15:p.id==='rabbit'?.8:1);if(S.pt<w)break;S.auto=1;if(sure)press(S,answer(S));else{const r=rng(S.seed*17+S.r*5+k*11)(),L2=S.wall.map((_,i)=>i).filter(i=>!S.got.includes(i)||S.kind==='stand');press(S,L2[floor(r*L2.length)]);}S.auto=0;}
  else if(S.t>proveT(S)){S.ev.push({k:'late'});end(S,0);}break;
 case'res':if(S.t>L('res')+(S.by===0?0:-1))next(S);break;
 case'sum':if(S.t>L('sum'))next(S);break;}}
// a pretend player. s 0 to 1: how much they remember, and how sensible they are about it
export function bot(S,m,s){const r=rng(S.seed*3+S.r*71+(m.seed||0)*911+5);if(S.ph==='bid'&&S.turn===0&&S.t>1){if(S.bk!==S.r){S.bk=S.r;let c=0,run=1,f=0;for(let j=0;j<S.n;j++){const u=r()<.3+.7*s;c+=u;if(run&&u)f++;else run=0;}S.yk=max(1,S.kind==='order'?f:c);}const a=lo(S),lim=S.yk;if(S.def.lives)bid(S,0,max(a,min(S.n,lim)));else if(a<=lim&&a<=S.n)bid(S,0,s>=.99?S.n:canCall(S)?a:max(a,min(S.n,round(lim*.6))));else if(!bid(S,0,0))bid(S,0,a);}
 else if(S.ph==='prove'&&S.by===0&&!S.done&&S.pt>.4){if(S.got.length<(S.yk??1))press(S,answer(S));else press(S,floor(r()*S.wall.length+S.got.length)%S.wall.length);}
 else if((S.ph==='res'||S.ph==='sum')&&S.t>1)next(S);}
export function sim(def,seed,s=1,o={}){const S=fresh(def,seed,o);let n=0;while(S.ph!=='over'&&n++<200000){if(s>=0)bot(S,{seed},s);step(S,.05);if(o.log)for(const e of S.ev)o.log(S,e);S.ev.length=0;}S.steps=n;return S;}
