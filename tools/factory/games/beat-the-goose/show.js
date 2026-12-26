// The rules of the show. No pictures in here, so it can be played ten thousand times in a test, and the same show always comes out the same.
// A show's a list of rounds. Whoever's behind chooses what's next. Everybody answers at once, and nobody sees anybody else's until the end.
import{rng,teaser,TYPES}from'./rounds.js';import{KNOW,PACKS}from'./know.js';
const{min,max,abs,floor,round,sqrt,log,cos,PI}=Math;
export const NAMES={next:'What’s next?',grid:'Fill the gap',odd:'Odd one out',turn:'Turned round',cubes:'Count the cubes',machine:'The machine',tangle:'Follow the string',memory:'Did you see it?',dots:'How many dots?',clock:'Clocks',scales:'Scales',fold:'Paper and scissors',...PACKS};
export const HEAD=TYPES,KNO=Object.keys(PACKS),isK=k=>k in PACKS;
// who you're up against. k: how often they know a fact, h: how often they see through a puzzle, f: how quick (0 slow, 1 quick)
export const WHO={goose:{name:'The Goose',k:.5,h:.45,f:.75,c:0xff8a1f},owl:{name:'Olive',k:.75,h:.35,f:.3,c:0x8a5af0},rabbit:{name:'Dash',k:.35,h:.5,f:.95,c:0xff5a9a},bear:{name:'Bruno',k:.4,h:.65,f:.35,c:0x2ab86a},mouse:{name:'Pip',k:.5,h:.55,f:.6,c:0x2a9af0}};
export const CH=['The first week','Look harder','The Goose talks','A good memory','Company','The big night'];
export const INTRO=['Everybody gets the same question. You get points for being right, and a few more for being quick. The Goose is always quick. He isn’t always right.','These are all pictures. There’s nothing to know. You’ve only got to look.','The Goose has started telling people his answer. Sometimes he means it. When he’s fibbing he can’t look at you.','Things to look at, and then they’re gone.','He’s brought some friends. You’ve got to beat every one of them.','Everything there is, and none of it’s easy.'];
const E1=['next','odd','dots','space','animals','body','machine'],PX=['next','grid','odd','turn','cubes','tangle','fold'],KX=['space','animals','body','time','myths','places','food','maths','words','guess'],MX=['memory','dots','clock','tangle','scales','memory'];
const d=(name,n,lv,kinds,opp=['goose'],o={})=>({name,n,lv,kinds,opp,up:0,...o});
export const SH=[d('Hello, Goose',5,1,E1,['goose'],{up:-.15}),d('Space and spots',5,1,['space','dots','odd','next','guess','animals'],['goose'],{up:-.1}),d('Fur and feathers',6,1,['animals','machine','grid','body','next'],['goose'],{up:-.05}),d('The end of the week',6,1,[...E1,'myths','guess'],['goose']),
 d('Which way up?',6,1,PX),d('Scissors',6,2,['fold','turn','cubes','grid','next']),d('Knots',6,2,['tangle','cubes','odd','grid','turn']),d('Eyes like a hawk',7,2,PX),
 d('Take my word for it',6,1,KX,['goose'],{blf:.5}),d('I read it somewhere',6,2,KX,['goose'],{blf:.5}),d('Trust me',7,2,[...KX,'odd','next'],['goose'],{blf:.6}),d('Everybody knows that',7,2,KX,['goose'],{blf:.4,up:.05}),
 d('Now you see it',6,1,MX),d('Now you don’t',6,2,MX),d('What was that again?',7,2,[...MX,'space','animals','guess'],['goose'],{blf:.5}),d('It was blue',7,3,MX),
 d('Olive’s been reading',6,2,[...KX,'grid','next'],['goose','owl'],{blf:.5}),d('Dash can’t wait',6,2,[...KX,...MX,'odd'],['goose','rabbit'],{blf:.5}),d('Bruno’s good with his hands',7,2,[...PX,'machine','scales','food'],['goose','bear'],{blf:.5}),d('All of them',7,2,[...HEAD,...KX],['goose','owl','rabbit'],{blf:.5}),
 d('Dress rehearsal',7,2,[...HEAD,...KX],['goose','mouse'],{blf:.5}),d('Nerves',7,3,[...PX,...MX,'machine'],['goose','bear','rabbit'],{blf:.5}),d('Nearly',8,3,[...HEAD,...KX],['goose','owl','mouse'],{blf:.5}),d('The big night',8,3,[...HEAD,...KX],['goose','owl','bear'],{blf:.5,up:.05})];
SH.forEach((q,i)=>q.up+=.17*(i/23));
// one question, whatever kind it is, in the same shape. o.seen and o.miss: what you've had before, and what you got wrong
export function ask(kind,seed,lv=1,o={}){if(!isK(kind)){const t=teaser(kind,seed,lv);return{...t,kind,m:'pick',id:null};}
 const r=rng(seed*13+7),all=KNOW.filter(q=>q.p===kind&&!(o.used||[]).includes(q.q)),L=all.filter(q=>q.lv<=lv),P=L.length?L:all.length?all:KNOW.filter(q=>q.p===kind),back=P.filter(q=>o.miss?.[q.q]);let q;if(back.length&&r()<.6)q=back[floor(r()*back.length)];else{const n=min(...P.map(q=>o.seen?.[q.q]||0)),F=P.filter(q=>(o.seen?.[q.q]||0)===n);q=F[floor(r()*F.length)];}return know(q,r,kind,seed);}
export function know(q,r,kind,seed){const b={type:kind,kind,q:q.q,why:q.y,src:q.s,lv:q.lv,seed,id:q.q,again:0};if(q.n)return{...b,m:'num',a:q.r,lo:q.lo,hi:q.hi,st:q.st,sec:16};if(q.tf)return{...b,m:'pick',opts:[{t:'True'},{t:'False'}],a:q.r?0:1,sec:9};const O=[q.r,...q.w].map(t=>({t}));for(let i=O.length-1;i>0;i--){const j=floor(r()*(i+1));[O[i],O[j]]=[O[j],O[i]];}return{...b,m:'pick',opts:O,a:O.findIndex(x=>x.t===q.r),sec:10+(q.q.length>50?4:0)};}
export const near=(q,v)=>abs(v-q.a),snap=(q,v)=>min(q.hi,max(q.lo,q.lo+round((v-q.lo)/q.st)*q.st));
export const fresh=(def,seed,o={})=>{const S={def,seed,o,r:0,ph:'open',t:0,ev:[],used:[],tot:0,got:0,egg:0,n:def.n,cur:null,doors:null,picker:0,kind:null,wait:o.wait||null,D:o.D||{},P:[]};if(!def.solo)S.P.push({id:'you',score:0,dbl:1,fif:1,on:0});for(const w of def.opp)S.P.push({id:typeof w==='string'?w:w.id,...(typeof w==='string'?{}:w),score:0,on:0});return S;};
const D0={open:3,pick:14,said:2.6,read:0,lock:1.1,show:9,stake:16,over:0};
const go=(S,ph)=>{S.ph=ph;S.t=0;S.ev.push({k:ph});};
const me=S=>S.def.solo?null:S.P[0],R=(S,k)=>rng(S.seed*7919+S.r*131+k);
export const last=S=>S.r===S.n;// the golden egg, after the ordinary rounds
export function begin(S){const r=R(S,1);for(const p of S.P){p.on=0;p.ans=null;p.at=0;p.pts=0;p.ok=null;p.cut=null;p.st=0;p.say=null;}S.cur=null;const E=S.def.ep;if(E){const q=E[S.r];S.kind=q.kind;go(S,'said');return;}
 if(S.def.tv&&!last(S)){S.kind=S.def.tv[S.r].kind;S.doors=null;S.door=undefined;S.picker=-1;go(S,'said');return;}
 if(last(S)){const L=S.def.kinds.filter(k=>k!==S.kind&&k!=='guess');S.kind=L[floor(r()*L.length)];S.doors=null;const top=max(...S.P.map(p=>p.score));for(const p of S.P)if(p.id!=='you')p.st=p.score===top&&S.P.filter(q=>q.score===top).length===1?floor(p.score/20)*10:p.score;go(S,'stake');return;}
 const L=S.def.kinds.filter((k,i,a)=>k!==S.kind&&a.indexOf(k)===i),a=L[floor(r()*L.length)],M=L.filter(k=>k!==a&&isK(k)!==isK(a)),N=M.length?M:L.filter(k=>k!==a);S.doors=[a,N[floor(r()*N.length)]];
 const lo=min(...S.P.map(p=>p.score)),B=S.P.map((p,i)=>i).filter(i=>S.P[i].score===lo);S.picker=S.r===0?0:B.includes(S.picker)&&B.length>1?B.find(i=>i!==S.picker):B[0];go(S,'pick');}
export function pickDoor(S,i){if(S.ph!=='pick')return;S.kind=S.doors[i];S.door=i;go(S,'said');}
const gauss=r=>sqrt(-2*log(max(1e-6,r())))*cos(2*PI*r());
function plan(S){const q=S.cur,r=R(S,3);for(const p of S.P){if(p.id==='you')continue;const w={...(WHO[p.sp||p.id]||WHO.goose),...(p.skill!==undefined?{k:p.skill,h:p.skill}:{})},s=min(.95,max(.08,(isK(q.kind)?w.k:w.h)+(S.def.up||0)-(q.lv-1)*.06)),a=r(),b=r(),c=r();
  p.on=0;p.at=q.sec*min(.96,max(.12,.82-.62*w.f+.3*(b-.5)));let f=(S.def.ep||S.def.tv)?.[S.r]?.answers?.[p.id];if(typeof f==='string'){const W0=q.opts?.map((_,i)=>i).filter(i=>i!==q.a)||[],i=q.opts?.findIndex(o=>o.t===f);f=f==='right'?q.a:f==='wrong'?q.m==='num'?snap(q,q.a+(q.hi-q.lo)*(a<.5?-.2:.2)):W0[floor(a*W0.length)]:i>=0?i:undefined;}
  if(q.m==='num')p.v=f!==undefined?f:snap(q,q.a+gauss(r)*(q.hi-q.lo)*(.3-.24*s));else{const right=a<s+(1-s)/q.opts.length*.4,W=q.opts.map((_,i)=>i).filter(i=>i!==q.a);p.v=f!==undefined?f:right?q.a:W[floor(c*W.length)];}
  p.talk=null;if(p.id==='goose'&&q.m==='pick'&&q.opts[0].t&&(S.def.blf||p.blf)){const u=r()<(S.def.blf||p.blf),O=q.opts.map((_,i)=>i).filter(i=>i!==p.v);p.talk={fib:u&&O.length?1:0,v:u&&O.length?O[floor(r()*O.length)]:p.v,at:q.sec*.16};}}}
export function deal(S){const e=(S.def.ep||S.def.tv)?.[S.r];S.cur=e?e.cur||ask(e.kind,e.seed??S.seed+S.r*17,e.lv||(S.def.ramp?min(3,1+floor(S.r/6)):S.def.lv)||1,{used:S.used}):ask(S.kind,S.seed*101+S.r*17+(S.o.k||0),S.def.ramp?min(3,1+floor(S.r/6)):S.def.lv,{...S.o,used:S.used});if(S.cur.id)S.used.push(S.cur.id);if(e?.sec)S.cur.sec=e.sec;plan(S);go(S,'read');}
const L0=(S,k,x)=>S.D[k]??x;
export function answer(S,v){const p=me(S);if(!p||S.ph!=='ask'||p.on)return;if(S.cur.m==='pick'&&(!(v>=0&&v<S.cur.opts.length)||p.cut?.includes(v)))return;p.v=S.cur.m==='num'?snap(S.cur,v):v;p.on=1;p.ans=p.v;p.at=S.t;S.ev.push({k:'in',p:0});}
export function twice(S){const p=me(S);if(!p||!['pick','said'].includes(S.ph)||last(S))return;if(p.x2){p.x2=0;p.dbl=1;}else if(p.dbl){p.x2=1;p.dbl=0;}S.ev.push({k:'x2'});}
export function fifty(S){const p=me(S),q=S.cur;if(!p||S.ph!=='ask'||p.on||!p.fif||q.m!=='pick'||q.opts.length<4)return;p.fif=0;const W=q.opts.map((_,i)=>i).filter(i=>i!==q.a),r=R(S,9);W.splice(floor(r()*W.length),1);p.cut=q.opts.length>4?W.slice(0,q.opts.length-2):W;S.ev.push({k:'fif'});}
export function stake(S,v){const p=me(S);if(!p||S.ph!=='stake')return;p.st=min(p.score,max(0,round(v/10)*10));go(S,'said');}
function mark(S){const q=S.cur,E=last(S)&&!S.def.ep;const A=S.P.filter(p=>p.on);let best=1e18;if(q.m==='num')for(const p of A)best=min(best,near(q,p.ans));
 for(const p of S.P){const ok=p.on&&(q.m==='num'?near(q,p.ans)===best:p.ans===q.a);p.ok=ok?1:0;p.was=p.score;let v=0;if(E)v=ok?p.st:-p.st;else if(ok)v=100+(q.m==='num'?(near(q,p.ans)===0?50:0):round((1-p.at/q.sec)*10)*5);if(!E&&p.x2){v=ok?v*2:-100;}p.score=max(0,p.score+v);p.pts=p.score-p.was;p.x2w=p.x2;p.x2=0;}
 const y=me(S);if(y){S.tot++;S.got+=y.ok;if(E)S.egg=y.ok;}}
export const place=S=>[...S.P].sort((a,b)=>b.score-a.score),won=S=>{const y=me(S);return!!y&&S.P.every(p=>p===y||p.score<y.score);};
export function next(S){if(S.ph!=='show')return;S.r++;if(S.def.lives&&S.tot-S.got>=S.def.lives)return go(S,'over');if(S.r>S.n-(S.def.ep?1:0)||S.def.ep&&S.r>=S.def.ep.length)go(S,'over');else begin(S);}
export function step(S,dt){S.t+=dt;const q=S.cur,hold=S.D.hold?.(S);if(hold)return;switch(S.ph){
 case'open':if(S.t>L0(S,'open',D0.open))begin(S);break;
 case'pick':if(S.picker!==0||S.def.solo){if(S.t>L0(S,'other',2.4)){const p=S.P[S.picker],w=WHO[p.id]||WHO.goose,a=S.doors;pickDoor(S,(isK(a[0])?w.k:w.h)>=(isK(a[1])?w.k:w.h)?0:1);}}else if(S.t>D0.pick)pickDoor(S,0);break;
 case'said':if(S.t>L0(S,'said',D0.said))deal(S);break;
 case'stake':if(S.t>D0.stake)stake(S,0);break;
 case'read':if(S.t>L0(S,'read',.15))go(S,q.look?'look':'ask');break;
 case'look':if(S.t>q.lookSec)go(S,'ask');break;
 case'ask':for(let i=0;i<S.P.length;i++){const p=S.P[i];if(p.talk&&!p.told&&S.t>p.talk.at){p.told=1;S.ev.push({k:'talk',p:i,v:p.talk.v,fib:p.talk.fib});}if(p.id!=='you'&&!p.on&&S.t>=p.at){p.on=1;p.ans=p.v;S.ev.push({k:'in',p:i});}}if(S.t>=q.sec||S.P.every(p=>p.on)&&S.t>=(S.def.minAsk||0)){for(const p of S.P)p.told=0;go(S,'lock');}break;
 case'lock':if(S.t>L0(S,'lock',D0.lock)){mark(S);go(S,'show');}break;
 case'show':if(S.t>L0(S,'show',S.def.auto??D0.show+q.why.length*.045))next(S);break;}}
// a pretend player. s 0 to 1
export function bot(S,m,s){const p=me(S);if(!p)return;if(S.ph==='pick'&&S.picker===0&&S.t>.8)pickDoor(S,0);else if(S.ph==='stake'&&S.t>1)stake(S,s>.6?p.score:floor(p.score/20)*10);else if(S.ph==='show'&&S.t>1.5)next(S);else if(S.ph==='ask'&&!p.on){const r=rng(S.seed*3+S.r*7+(m.seed||0)*911+5),a=r();if(S.t>S.cur.sec*(.55-.35*s)){const q=S.cur;if(q.m==='num')answer(S,q.a+(r()-.5)*(q.hi-q.lo)*(1-s)*.8);else answer(S,a<.3+.7*s?q.a:floor(r()*q.opts.length));}}}
export function sim(def,seed,s=1,o={}){const S=fresh(def,seed,o);let n=0;while(S.ph!=='over'&&n++<60000){if(s>=0)bot(S,{},s);step(S,.05);S.ev.length=0;}S.steps=n;return S;}
