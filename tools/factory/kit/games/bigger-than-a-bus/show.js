// The rules. No pictures in here, so it can be played ten thousand times in a test.
// There's a line of things. A new one comes out, and everybody says where it goes. Right: the points in your hand go up. Wrong: they're gone, and you sit out till the next line.
// After each one you say, in secret, whether you'll bank what you've got or stay for one more.
import{SETS,KEYS,get,clear}from'./things.js';
const{min,max,abs,floor,round,log}=Math;
export const rng=s=>{let a=Math.imul(s|0,2654435761)>>>0;return()=>{a=a+0x6d2b79f5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296;};};
const shuf=(r,a)=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=floor(r()*(i+1));[a[i],a[j]]=[a[j],a[i]];}return a;};
export const STEP=[20,30,40,60,80,120,160],FULL=100;
// who's who. k: how much they know. g: how greedy they are
export const WHO={goose:{name:'The Goose',k:.52,g:.68},owl:{name:'Olive',k:.8,g:.3},rabbit:{name:'Dash',k:.54,g:.62},bear:{name:'Bruno',k:.62,g:.5},mouse:{name:'Pip',k:.68,g:.12}};
const d=(name,sets,n,x,opp,up=0)=>({name,sets,n,x,opp,up});
// name, which lines, how many things to a line, how far apart (bigger is easier), who's against you, how much better they are than usual
export const SH=[
 d('Mind the gap',['tall','fast'],4,2.4,['goose']),d('Up the stairs',['tall','heavy','many'],5,2.2,['goose']),d('Feet and wings',['fast','life','heavy'],5,2,['goose']),d('End of the week',['tall','fast','long'],5,2,['goose','rabbit']),
 d('How old are you?',['life','when','many'],5,2,['goose','mouse']),d('Yesterday',['when','tall','when'],5,2,['goose']),d('Before tea',['many','hot','life'],5,1.9,['goose','bear']),d('Long time no see',['when','long','life'],6,1.8,['goose','owl']),
 d('Hot and bothered',['hot','fast','heavy'],5,1.8,['goose','rabbit']),d('Weigh it up',['heavy','many','tall'],6,1.7,['goose','bear']),d('Tape measure',['long','tall','many'],6,1.7,['goose','mouse']),d('In a hurry',['fast','when','hot'],6,1.6,['goose','rabbit']),
 d('Three’s a crowd',['tall','many','when'],6,1.6,['goose','rabbit','bear']),d('Count to ten',['many','heavy','many'],6,1.5,['goose','owl']),d('Fire and ice',['hot','life','hot'],6,1.5,['goose','bear']),d('The long way round',['long','fast','tall'],6,1.5,['goose','mouse','rabbit']),
 d('Who was first?',['when','life','when'],6,1.4,['goose','owl'],.03),d('Heavier than it looks',['heavy','tall','long'],6,1.4,['goose','bear'],.03),d('Quick, quick, slow',['fast','many','fast'],7,1.3,['goose','rabbit','owl'],.04),d('Close shave',['tall','hot','when'],7,1.2,['goose','mouse'],.04),
 d('Nearly the same',['heavy','life','many'],7,1.2,['goose','bear','mouse'],.05),d('No two alike',['long','when','fast'],7,1.2,['goose','owl','rabbit'],.05),d('Photo finish',['hot','tall','many','life'],7,1.2,['goose','owl','bear'],.06),d('Bigger than anything',['tall','heavy','when','long'],7,1.2,['goose','owl','mouse'],.08)];
export const CH=['On the pavement','Round the town','Up a ladder','Out to sea','Into the sky','Past the Moon'],CHN=['Things you’ve seen. They’re a long way apart.','Now there’s time in it as well.','Some of these are hot. Mind your fingers.','Three of them against you, some nights.','They’re getting closer together.','The smallest gaps there are.'];
// a line: what's in it, in the order it comes out. The first one's already standing there
export function deal(k,seed,n,x,o={}){const r=rng(seed*31+KEYS.indexOf(k)*977+5),q=SETS[k];let best=null;for(let go=0;go<40;go++){const a=get(k,q.start[go%2===0?0:1]),L=[a],P=shuf(r,q.L.filter(t=>t!==a));if(o.seen)P.sort((a,b)=>(o.seen[k+a.id]||0)-(o.seen[k+b.id]||0)||0);for(const t of P)if(L.length<=n&&L.every(z=>clear(k,z,t,x)))L.push(t);if(!best||L.length>best.length)best=L;if(L.length>n)break;}
 // not all from the same end: the second one out shouldn't always go on the right
 return best.slice(0,n+1).map(t=>t.id);}
export const spot=(k,line,id)=>{const v=get(k,id).v;let i=0;while(i<line.length&&get(k,line[i]).v<v)i++;return i;};
export const fresh=(def,seed,o={})=>({def,seed,o,r:0,ph:'open',t:0,ev:[],line:[],queue:[],cur:null,step:0,ok:0,all:0,full:0,D:o.D||{},P:[...(def.solo?[]:[{id:'you',score:0,pot:0,in:1,hint:1}]),...def.opp.map(w=>({id:typeof w==='string'?w:w.id,...(typeof w==='string'?{}:w),score:0,pot:0,in:1}))].map(p=>({on:0,...p}))});
const D0={open:3,line:2.6,ask:18,lock:.9,show:5.5,choose:12,tell:1.9,sum:4,over:0},go=(S,ph)=>{S.ph=ph;S.t=0;S.ev.push({k:ph});};
export const me=S=>S.def.solo?null:S.P[0],mult=S=>S.def.lives?1:S.r===S.def.sets.length-1?2:1,nx=S=>S.def.sets?S.def.sets[S.r]:KEYS[floor(rng(S.seed*7+S.r*13)()*KEYS.length)];
const x0=S=>S.def.ramp?max(1.2,2.4-S.r*.14):S.def.x,n0=S=>S.def.ramp?6:S.def.n;
export function begin(S){S.k=nx(S);const q=S.def.fix?.[S.r]||deal(S.k,S.seed*17+S.r*101,n0(S),x0(S),S.o);S.line=[q[0]];S.queue=q.slice(1);S.cur=null;S.step=0;for(const p of S.P){p.in=1;p.pot=0;p.on=0;p.bk=null;p.res=null;}go(S,'line');}
const R=(S,k)=>rng(S.seed*7919+S.r*131+S.step*37+k);
function plan(S){const r=R(S,3),id=S.cur,a=spot(S.k,S.line,id),n=S.line.length;S.ans=a;for(const p of S.P){p.on=0;p.ans=null;p.res=null;p.hid=null;if(p.id==='you')continue;const w=WHO[p.sp||p.id]||WHO.goose,k=min(.96,(p.skill??w.k)+(S.def.up||0)),u=r(),v=r(),t=r(),pr=k+(1-k)/(n+1)*.7;p.v=u<pr?a:(()=>{const b=a+(v<.5?-1:1);return b<0?1:b>n?n-1:b;})();const f=S.def.said?.[S.r]?.[S.step]?.[p.id];if(f!==undefined)p.v=f?a:(a>0?a-1:a+1);p.at=2.2+t*7.5*(p.sp==='rabbit'||p.id==='rabbit'?.5:p.id==='owl'?1.25:1);p.k=k;}}
export function nextThing(S){if(!S.queue.length)return finish(S);S.cur=S.queue.shift();plan(S);go(S,'ask');}
export function place(S,i){const p=me(S);if(!p||S.ph!=='ask'||p.on||!p.in||!(i>=0&&i<=S.line.length)||p.hid?.includes(i))return;p.on=1;p.ans=i;S.ev.push({k:'in',p:0});}
// once a show: rule out half the gaps
export function hint(S){const p=me(S);if(!p||S.ph!=='ask'||p.on||!p.in||!p.hint||S.line.length<2)return;p.hint=0;const W=[...Array(S.line.length+1).keys()].filter(i=>i!==S.ans),r=R(S,9);p.hid=shuf(r,W).slice(0,Math.ceil(W.length/2));S.ev.push({k:'hint'});}
function mark(S){const w=STEP[min(STEP.length-1,S.step)]*mult(S);S.win=w;for(const p of S.P){if(!p.in){p.res=null;continue;}p.res=p.on&&p.ans===S.ans?1:0;if(p.id==='you'){S.all++;S.ok+=p.res;}if(p.res)p.pot+=w;else{p.lost=p.pot;p.pot=0;p.in=0;}}S.line.splice(S.ans,0,S.cur);S.step++;}
function finish(S){for(const p of S.P)if(p.in){p.pot+=FULL*mult(S);p.score+=p.pot;p.got=p.pot;p.pot=0;p.in=0;if(p.id==='you')S.full++;}go(S,'sum');}
export function choose(S,bank){const p=me(S);if(!p||S.ph!=='choose'||!p.in||p.bk!==null)return;p.bk=bank?1:0;S.ev.push({k:'in',p:0});}
function think(S){const r=R(S,5),n=S.line.length;for(const p of S.P){p.bk=null;if(!p.in||p.id==='you')continue;const w=WHO[p.sp||p.id]||WHO.goose,pr=p.k+(1-p.k)/(n+1)*.7,nxt=STEP[min(STEP.length-1,S.step)]*mult(S)+(S.queue.length===1?FULL*mult(S):0),ev=pr*(p.pot+nxt)-p.pot,g=(p.greed??w.g);p.bk2=ev+(g-.5)*130+(r()-.5)*50>0?0:1;p.at=.8+r()*2.4;}}
export const ranks=S=>[...S.P].sort((a,b)=>b.score-a.score),won=S=>{const y=me(S);return!!y&&S.P.every(p=>p===y||p.score<y.score);};
const inn=S=>S.P.filter(p=>p.in);
export function next(S){if(S.ph==='show'){const L=S.def.lives;if(L&&S.all-S.ok>=L)return go(S,'over');if(L&&!inn(S).length){S.r++;return begin(S);}if(!inn(S).length)return go(S,'sum');if(!S.queue.length)return L?(S.full++,S.r++,begin(S)):finish(S);if(L)return nextThing(S);think(S);go(S,'choose');}
 else if(S.ph==='sum'){S.r++;if(!S.def.lives&&S.r>=S.def.sets.length)go(S,'over');else begin(S);}}
function tell(S){for(const p of S.P)if(p.in){if(p.bk===null)p.bk=0;if(p.bk){p.score+=p.pot;p.got=p.pot;p.pot=0;p.in=0;}}go(S,'tell');}
export function step(S,dt){S.t+=dt;if(S.D.hold?.(S))return;const L=k=>S.D[k]??D0[k],y=me(S),fast=y&&!y.in&&!S.def.solo;switch(S.ph){
 case'open':if(S.t>L('open'))begin(S);break;
 case'line':if(S.t>L('line'))nextThing(S);break;
 case'ask':for(let i=0;i<S.P.length;i++){const p=S.P[i];if(p.id!=='you'&&p.in&&!p.on&&S.t>=p.at*(fast?.3:1)){p.on=1;p.ans=p.v;S.ev.push({k:'in',p:i});}}if(S.t>=L('ask')||inn(S).every(p=>p.on)&&S.t>.6)go(S,'lock');break;
 case'lock':if(S.t>L('lock')){mark(S);go(S,'show');}break;
 case'show':if(S.t>(fast?3:L('show')+get(S.k,S.cur).y.length*.03))next(S);break;
 case'choose':for(let i=0;i<S.P.length;i++){const p=S.P[i];if(p.id!=='you'&&p.in&&p.bk===null&&S.t>=p.at*(fast?.4:1)){p.bk=p.bk2;S.ev.push({k:'in',p:i});}}if(S.t>=L('choose')||inn(S).every(p=>p.bk!==null)&&S.t>.5)tell(S);break;
 case'tell':if(S.t>L('tell')){if(inn(S).length)nextThing(S);else go(S,'sum');}break;
 case'sum':if(S.t>L('sum'))next(S);break;}}
// a pretend player. s 0 to 1
export function bot(S,m,s){const p=me(S);if(!p)return;const r=rng(S.seed*3+S.r*71+S.step*7+(m.seed||0)*911+5);if(S.ph==='ask'&&p.in&&!p.on&&S.t>1+4*(1-s)){const n=S.line.length+1,a=r(),b=r();place(S,a<.25+.75*s?S.ans:floor(b*n));if(!p.on)place(S,S.ans);}
 else if(S.ph==='choose'&&p.in&&p.bk===null&&S.t>1){const pr=.25+.75*s+(.75-.75*s)/(S.line.length+1);choose(S,pr*(p.pot+STEP[min(6,S.step)]*mult(S))<p.pot);}else if((S.ph==='show'||S.ph==='sum')&&S.t>1.5)next(S);}
export function sim(def,seed,s=1,o={}){const S=fresh(def,seed,o);let n=0;while(S.ph!=='over'&&n++<90000){if(s>=0)bot(S,{seed},s);step(S,.05);S.ev.length=0;}S.steps=n;return S;}
