// The rules. Things go round on the carousel. Some of them go together. Work out which, and pack them.
import{LABEL,PK}from'./packs.js';import{FIT}from'./fit.js';const{min,max,floor,ceil,round}=Math;
export const rng=s=>{let a=Math.imul(s|0,2654435761)>>>0;return()=>{a=a+0x6d2b79f5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296;};};
const shuf=(r,a)=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=floor(r()*(i+1));[a[i],a[j]]=[a[j],a[i]];}return a;};
export const ALL=PK.map((s,i)=>{const p=s.split('|'),h=p[0],x=p[p.length-1].startsWith('x:')?p.pop().slice(2).split(' '):[];return{i,g:+h[0],k:+h[1],e:+h[2],ov:+h[3],lots:p.slice(1).map(q=>{const[l,w]=q.split(':');return{l:+l,t:LABEL[+l],w:w.split(' ')};}),x};});
const d=(name,g,k,e,lo,hi,n,T,tw='')=>({name,g,k,e,lo,hi,n,T,tw,need:ceil(n*.67)});
// g: how many cases  k: how many in each  e: how many belong to nobody  lo hi: how many of them could go in two places
// l: the cases have labels on  f: the belt's quicker  t: some of it's in a tunnel  g: the Goose keeps unpacking
export const LV=[
 d('Three little cases',3,3,0,0,0,2,110,'l'),d('Labels on',3,4,0,0,0,3,120,'l'),d('Read the labels',4,4,0,0,1,3,140,'l'),d('It could go in either',4,4,0,2,3,3,150,'l'),
 d('No labels',3,3,0,0,0,3,120),d('Four of a kind',3,4,0,0,0,3,140),d('Somebody’s holiday',3,4,0,0,0,3,130),d('A proper load',4,4,0,0,1,3,180),
 d('It looks like it goes',3,4,0,1,3,3,150),d('Or does it?',3,4,0,1,3,4,140),d('Two places at once',4,4,0,2,3,3,190),d('Four big cases',4,4,0,0,1,4,170),
 d('Lost property',4,4,2,0,1,3,190),d('Nobody’s umbrella',4,4,2,0,2,3,185),d('Left behind',4,4,2,1,3,3,180),d('Two too many',4,4,2,2,3,4,180),
 d('Somebody’s sped it up',3,4,0,0,3,4,130,'f'),d('Through the tunnel',4,4,0,0,1,3,190,'t'),d('He keeps unpacking',3,4,0,0,3,4,160,'g'),d('Fast and dark',4,4,0,0,1,4,180,'ft'),
 d('Trickier than it looks',4,4,0,2,3,3,170),d('That goes with everything',4,4,0,4,9,3,200),d('Second thoughts',4,4,0,4,9,3,185),d('Everything’s double',4,4,0,4,9,4,180),
 d('Goose on the belt',4,4,0,1,3,4,190,'g'),d('Tunnel and lost property',4,4,2,0,3,4,200,'t'),d('Late for the plane',4,4,0,1,3,4,130,'f'),d('The last flight out',4,4,0,2,9,6,180,'?')];
LV.forEach((l,i)=>{l.T=round(l.T*(i<4?.85:.72)/5)*5;});
export const CH=['Labels on','Labels off','It could go in two','Lost property','Trouble with the belt','Tricky ones','Everybody’s bags'],CHN=['Everything on the belt belongs in a case. The labels tell you what’s going where.','No labels now. Work out what goes together, and fill a case with it.','Some of these look as if they’d go in two different cases. Only one way works for all of them.','There are two things on the belt that aren’t anybody’s. Leave them there.','It’s quicker, there’s a tunnel, and the Goose is helping.','Nearly everything could go somewhere else.','The last few flights of the night.'];
const PC=new Map();export const POOL=D=>PC.get(D.name)||(PC.set(D.name,ALL.filter(p=>p.g===D.g&&p.k===D.k&&p.e===D.e&&p.ov>=D.lo&&p.ov<=D.hi)),PC.get(D.name));
export const fresh=(def,seed,o={})=>({def,seed,o,i:0,ph:'open',t:0,ev:[],J:null,score:0,ok:0,lost:0,slips:0,had:[]});
const go=(S,ph)=>{S.ph=ph;S.t=0;S.ev.push({k:ph});};
export const LIFE=3;
export function deal(S){const D=S.def,r=rng(S.seed*7919+S.i*131+3),e=D.lives;let P=e?ALL.filter(p=>S.i<3?p.g===3&&p.ov===0:S.i<6?p.g===3||p.ov<2:true):POOL(D);const Q=P.filter(p=>!S.had.includes(p.i)&&!(S.o.done?.[p.i]));P=Q.length>(D.n||9)?Q:P.filter(p=>!S.had.includes(p.i));let p=P[floor(r()*P.length)]||ALL[0];if(S.force!=null&&ALL[S.force])p=ALL[S.force];S.force=null;const tw=D.tw==='?'?['','f','t','g','ft','g'][S.i%6]:e?['','','f','','t','g','','ft'][S.i%8]:D.tw;const I=[];p.lots.forEach((l,g)=>l.w.forEach(w=>I.push({w,g})));p.x.forEach(w=>I.push({w,g:-1}));const L=shuf(r,I);
 return{id:p.i,p,tw,k:p.k,g:p.g,I:L.map((x,i)=>({...x,i,c:-1,done:0,s:i})),n:L.length,cases:Array.from({length:p.g},(_,c)=>({c,full:0,lot:-1})),lab:tw.includes('l'),T:e?max(28,170-S.i*9):D.T,slip:0,hint:-1,hold:0,gt:7,seenBad:{}};}
export function begin(S){S.J=deal(S);S.had.push(S.J.id);S.res=null;S.gain=0;go(S,'job');}
export const inside=(J,c)=>J.I.filter(x=>x.c===c),room=(J,c)=>!J.cases[c].done&&inside(J,c).length<J.k;
// what the label on a case says, if it's got one
export const labelOf=(J,c)=>J.lab?J.p.lots[c].t:J.cases[c].done?J.p.lots[J.cases[c].lot].t:null;
const slotFree=J=>{for(let s=0;s<J.n;s++)if(!J.I.some(x=>x.c<0&&x.s===s))return s;return 0;};
export function take(S,i){const J=S.J,x=J.I[i];if(S.ph!=='job'||J.hold||!x||x.c<0||J.cases[x.c].done)return false;x.c=-1;x.s=slotFree(J);S.ev.push({k:'out',i});return true;}
export function put(S,i,c){const J=S.J,x=J.I[i];if(S.ph!=='job'||J.hold||!x||x.done||!J.cases[c]||x.c===c||!room(J,c))return false;x.c=c;x.at=S.t;x.sq=J.sq=(J.sq||0)+1;S.ev.push({k:'in',i,c});if(inside(J,c).length===J.k){J.hold=.55;J.chk=c;}return true;}
// how many of these the puzzle's labels would let go together
const best=(J,L)=>{let b=0,g=-1;J.p.lots.forEach((l,q)=>{const n=L.filter(x=>fits(J,x,q)).length;if(n>b){b=n;g=q;}});return[b,g];};
export const fits=(J,x,q)=>x.g===q||!!FIT[J.p.lots[q].l]?.includes(x.w);
function check(S,c){const J=S.J,L=inside(J,c),g=L[0].g,same=g>=0&&L.every(x=>x.g===g)&&(!J.lab||g===c);if(same){J.cases[c].done=1;J.cases[c].lot=g;for(const x of L)x.done=1;const k=J.cases.filter(q=>q.done).length;S.gain+=40;S.ev.push({k:'shut',c,g});const left=J.I.filter(x=>!x.done&&x.g>=0),u=[...new Set(left.map(x=>x.g))];
   if(!u.length)return win(S);if(u.length===1){J.auto=u[0];J.at=.5;}return;}
 const[b,q]=best(J,L),swap=b===J.k&&!J.lab;for(const x of L){x.c=-1;x.s=slotFree(J);}if(swap){S.ev.push({k:'nearly',c});return;}J.slip++;S.slips++;S.ev.push({k:'burst',c,b});if(J.slip>=LIFE)lose(S,'slips');}
function win(S){const J=S.J,u=max(0,1-S.t/J.T);S.gain+=round(60*u)-J.slip*15-(J.hint>=0?25:0);S.gain=max(20,S.gain);S.score+=S.gain;S.ok++;S.res=1;go(S,'done');}
function lose(S,w){S.lost++;S.res=0;S.why=w;go(S,'done');}
// ask what one of them is
export function hint(S){const J=S.J;if(S.ph!=='job'||J.hint>=0||J.lab||J.hold||J.auto!=null)return false;const D=J.cases.filter(c=>c.done).map(c=>c.lot),L=J.p.lots.map((_,i)=>i).filter(i=>!D.includes(i));const ov=i=>J.p.lots[i].w.filter(w=>J.p.lots.some((l,q)=>q!==i&&FIT[l.l]?.includes(w))).length;J.hint=L.sort((a,b)=>ov(a)-ov(b))[0];S.ev.push({k:'hint',g:J.hint});return true;}
export function next(S){if(S.ph!=='done')return;S.i++;if(S.def.lives?S.lost>=S.def.lives:S.i>=S.def.n)return go(S,'over');begin(S);}
export function step(S,dt,hold){if(!hold)S.t+=dt;const J=S.J;if(S.ph==='open'){if(S.t>1.7)begin(S);}else if(S.ph==='job'){
  if(J.auto!=null){J.at-=dt;if(J.at<=0){const x=J.I.find(x=>x.g===J.auto&&!x.done&&!x.mv),c=J.cases.findIndex(q=>!q.done);if(x){x.mv=1;x.c=c;x.at=S.t;x.sq=J.sq=(J.sq||0)+1;for(const y of inside(J,c))if(y.g!==J.auto){y.c=-1;y.s=slotFree(J);}S.ev.push({k:'in',i:x.i,c});J.at=.16;}else{for(const y of inside(J,c))y.done=1;J.cases[c].done=1;J.cases[c].lot=J.auto;S.ev.push({k:'shut',c,g:J.auto,auto:1});S.gain+=20;win(S);}}return;}
  if(J.hold){J.hold-=dt;if(J.hold<=0){J.hold=0;check(S,J.chk);}return;}
  if(J.tw.includes('g')&&!hold){J.gt-=dt;if(J.gt<=0){J.gt=8;const L=J.I.filter(x=>x.c>=0&&!x.done&&S.t-x.at>1.5);if(L.length){const x=L[floor(rng(S.seed+S.i*7+floor(S.t))()*L.length)];x.c=-1;x.s=slotFree(J);S.ev.push({k:'goose',i:x.i});}}}
  if(S.t>=J.T)lose(S,'time');}}
export const won=S=>S.ok>=S.def.need;
export function bot(S,m,s){if(S.ph==='done'&&S.t>1.5)return next(S);if(S.ph!=='job')return;const J=S.J;if(J.hold||J.auto!=null||S.t<(J.bt??2+(1-s)*4))return;const r=rng(S.seed*3+S.i*71+floor(S.t*20)*7+(m.seed||0)*911);r();J.bt=S.t+.6+(1-s)*1.7;
 // fill one case at a time
 if(J.plan==null||!room(J,J.pc)){const c=J.lab?J.cases.findIndex(q=>!q.done&&room(J,q.c)):J.cases.findIndex(q=>!q.done);const L=[...new Set(J.I.filter(x=>!x.done&&x.g>=0).map(x=>x.g))];J.plan=J.lab?c:L[floor(r()*L.length)];J.pc=c;J.wr=r()>.45+.6*s;}
 const inn=inside(J,J.pc);const wrong=inn.find(x=>x.g!==J.plan);if(wrong&&!J.wr)return take(S,wrong.i);const F=J.I.filter(x=>x.c<0&&!x.done),G=F.filter(x=>x.g===J.plan);let x=G[floor(r()*G.length)];if(J.wr&&inn.length===J.k-1){x=F.find(y=>y.g!==J.plan&&fits(J,y,J.plan))||F.find(y=>y.g!==J.plan)||x;J.wr=0;J.plan=J.lab?J.plan:null;}if(x)put(S,x.i,J.pc);}
export function sim(def,seed,s=1,o={}){const S=fresh(def,seed,o);let n=0;while(S.ph!=='over'&&n++<90000){if(s>=0)bot(S,{seed},s);step(S,.05);if(o.log)for(const e of S.ev)o.log(S,e);S.ev.length=0;}S.steps=n;return S;}
