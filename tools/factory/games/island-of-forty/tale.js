// The rules of An Island of Forty. No drawing in here, so a robot can play it.
// Forty people, in a few lots. You've got a pile of something, and you say how many each lot gets.
// They don't all think the same thing's fair, and none of them is wrong. You want more than half of them to say yes.
// Then the spinner picks one of the forty, and that's who you are. If you'd be going without, it doesn't count.
const{floor,min,max}=Math;
export const PEOPLE=40,HALF=21,TOP=6;
// what they think is fair. j is the lot they're talking about, k a number. x: how many each lot gets, s: how many are left over, bad: it's a job nobody wants
export const VIEW={
 same:{ok:(x,i)=>x.every(v=>v<=x[i]),bad:(x,i)=>x.every(v=>v>=x[i])},           // nobody's better off than us
 flat:{ok:x=>x.every(v=>v===x[0]),bad:x=>x.every(v=>v===x[0])},                 // everybody gets the same
 more:{ok:(x,i,v)=>x[i]>x[v.j],bad:(x,i,v)=>x[i]<x[v.j]},                       // better off than that lot: they did the work
 give:{ok:(x,i,v)=>x[v.j]>=v.k,bad:(x,i,v)=>x[v.j]<=v.k},                       // as long as that lot are all right
 want:{ok:(x,i,v)=>x[i]>=v.k,bad:(x,i,v)=>x[i]<=v.k},                           // this many for us
 cap:{ok:(x,i,v)=>x.every(q=>q<=v.k),bad:(x,i,v)=>x.every(q=>q<=v.k)},          // nobody needs more than this
 save:{ok:(x,i,v,s)=>s>=v.k},                                                    // put some by
 not:{ok:(x,i,v)=>x[i]<=x[v.j],bad:(x,i,v)=>x[i]>=x[v.j]},                      // it'd look greedy
 top:{ok:(x,i)=>x.every((v,j)=>j===i||v<x[i]),bad:(x,i)=>x.every((v,j)=>j===i||v>x[i])}, // the Goose
 easy:{ok:()=>true,bad:()=>true}};
export const CH=['Share it out','Who did the work?','Who needs it?','Put some by','Somebody’s got to','And then there’s the Goose','Forty opinions'];
// n lots, v the sort of thing they think, max answers that work, r how many votes you can call, tw: j a job nobody wants, g the Goose has turned up with his mates
const L=(name,n,v,lo,hi,r=2,tw='')=>({name,n,v,lo,hi,r,tw});
export const LV=[
 L('Coconuts',2,'want same easy',2,14),L('Fish for tea',3,'want same easy',2,16),L('Six blankets short',3,'want same flat easy',2,12),L('Mangoes',3,'want same flat cap',2,10),
 L('We picked them',3,'more want same',2,9),L('We were asleep',3,'more want not same',2,8),L('Up at five',4,'more want same not',2,12),L('It’s our boat',4,'more want cap not',2,10),
 L('The little ones',3,'give want same',2,9),L('His bad leg',4,'give more want',2,12),L('After you',4,'give not want same',2,10),L('She won’t ask',4,'give not more cap',2,8),
 L('There’s a storm coming',3,'save want same',2,9),L('It’s only a bit of wind',4,'save more give want',2,11),L('Tins',4,'save give cap want',2,9),L('It’s here',5,'save more give want same',2,14),
 L('The toilet',3,'want same give',2,10,2,'j'),L('Washing up',4,'more want give',2,12,2,'j'),L('Bins',4,'flat more want not',2,10,2,'j'),L('Who’s on nights?',5,'more give want cap',2,14,2,'j'),
 L('He’s brought friends',3,'want same',1,10,2,'g'),L('He wants the most',4,'more want give',1,11,2,'g'),L('He’s made a sign',4,'give save cap want',1,9,2,'g'),L('Honk for yes',5,'more give want not',1,12,2,'g'),
 L('A proper row',5,'more give save want same',1,8),L('Bins, again',5,'more give want cap flat',1,8,2,'j'),L('He’s standing for mayor',5,'more give save cap want',1,7,2,'g'),L('All forty',6,'more give save want not cap',1,9,2,'')];
LV.slice(0,3).forEach(d=>d.lite=1);
const rng=s=>()=>{s=(s+0x6d2b79f5)|0;let t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296;};
export const used=(S,x)=>x.reduce((a,v,i)=>a+v*S.G[i].n,0),spare=(S,x=S.x)=>S.N-used(S,x);
// is this lot all right? enough to live on (or, for a job, not more than they can manage)
export const fine=(S,x,i)=>S.job?x[i]<=S.G[i].m:x[i]>=S.G[i].m;
export const yes=(S,x,i)=>fine(S,x,i)&&!!(S.job?VIEW[S.G[i].v.t].bad:VIEW[S.G[i].v.t].ok)(x,i,S.G[i].v,spare(S,x));
export const count=(S,x)=>x.reduce((a,_,i)=>a+(yes(S,x,i)?S.G[i].n:0),0),allFine=(S,x)=>x.every((_,i)=>fine(S,x,i));
// can you even call the vote? you can't give out more than there is, and a job's got to get done
export const can=(S,x)=>S.job?used(S,x)>=S.N:used(S,x)<=S.N;
function every(S,f,cap=TOP){const n=S.G.length,x=Array(n).fill(0),c=n>5?4:n>4?5:cap;for(;;){f(x);let i=0;while(i<n&&x[i]===c)x[i++]=0;if(i===n)return;x[i]++;}}
function make(D,R){const pick=a=>a[floor(R()*a.length)],n=D.n,job=D.tw.includes('j'),G=[];
 // how many in each lot: forty altogether, all different
 let sz;do{sz=Array.from({length:n},()=>2+floor(R()*(n<4?20:n<5?14:12)));sz[n-1]=PEOPLE-sz.slice(0,-1).reduce((a,b)=>a+b,0);}while(sz[n-1]<3||sz[n-1]>(n<3?26:19)||new Set(sz).size<n);
 const goose=D.tw.includes('g')?sz.indexOf([...sz].sort((a,b)=>a-b)[min(1,n-1)]):-1,V=D.v.split(' ');
 for(let i=0;i<n;i++){const m=job?2+floor(R()*3):D.lite?1+floor(R()*2):floor(R()*3)+(R()<.6?1:0),o=[...Array(n).keys()].filter(j=>j!==i);let t=i===goose?'top':pick(V),v={t};if(t==='more'||t==='give'||t==='not')v.j=pick(o.filter(j=>j!==goose).length?o.filter(j=>j!==goose):o);if(t==='give')v.k=job?floor(R()*2):2+floor(R()*3);if(t==='want')v.k=job?max(0,m-1-floor(R()*2)):m+1+floor(R()*2);if(t==='cap')v.k=2+floor(R()*3);if(t==='save')v.k=4+floor(R()*8);G.push({n:sz[i],m:job?m:min(4,m),v,goose:i===goose});}
 const ts=G.map(g=>g.v.t);if(new Set(ts).size<min(n,3)-(n<3?1:0)&&n>2)return null;if(!V.slice(0,1).every(t=>ts.includes(t)))return null;if(job&&ts.includes('save'))return null;if(ts.filter(t=>t==='save').length>1||ts.filter(t=>t==='easy').length>1)return null;
 const need=G.reduce((a,g)=>a+g.n*g.m,0),N=job?floor(need*(.5+R()*.3)):need+floor(R()*(n<4?40:34))+4;return{G,N,job};}
export function answers(S,lim=1e9){const o=[];every(S,x=>{if(o.length<lim&&can(S,x)&&allFine(S,x)&&count(S,x)>=HALF)o.push([...x]);});return o;}
export const fresh=s=>({...s,x:s.G.map(()=>0),log:[],n:0,end:''});
export function deal(def,seed){for(let k=0;k<6000;k++){const R=rng(seed*7919+k*104729+31),M=make(def,R);if(!M)continue;const S={...M,def};
  // the two things anybody tries first mustn't do it: the same for everybody, and just enough for everybody
  const low=S.G.map(g=>g.m);if(k<4000){let bad=0;for(let q=0;q<=TOP;q++){const x=S.G.map(()=>q);if(can(S,x)&&allFine(S,x)&&count(S,x)>=HALF)bad=1;}if(can(S,low)&&count(S,low)>=HALF)bad=1;if(bad)continue;}
  const A=answers(S);if(A.length<def.lo||A.length>def.hi)continue;S.most=max(...A.map(x=>count(S,x)));S.max=def.r;return fresh(S);}throw new Error('no deal '+def.name+' '+seed);}
export function set(S,i,v){if(S.end||i<0||i>=S.G.length||!Number.isInteger(v)||v<0||v>TOP)return 0;const x=[...S.x];x[i]=v;if(!S.job&&used(S,x)>S.N)return 0;S.x=x;return 1;}
// call the vote. 'lost': not enough hands, have another go. 'right' or 'wrong': it's gone through, and the spinner decides who you are
export function vote(S,who){if(S.end||S.n>=S.max||!can(S,S.x))return null;S.n++;const a={x:[...S.x],yes:count(S,S.x)};S.log.push(a);if(a.yes<HALF){a.k='lost';if(S.n>=S.max)S.end='wrong';return a;}
 // which of the forty are you?
 let q=who%PEOPLE,i=0;while(q>=S.G[i].n)q-=S.G[i++].n;a.who=who%PEOPLE;a.lot=i;a.k=S.end=fine(S,S.x,i)?'right':'wrong';return a;}
export const solve=(S,r=0)=>{const A=answers(S);return A[floor(r*A.length)%A.length];};
// somebody who makes sure nobody goes without and hopes for the best
export function daft(S0,R){const S={...S0,x:[...S0.x],log:[]};while(!S.end){const x=S.G.map(g=>S.job?floor(R()*(g.m+1)):g.m);for(let k=0;k<30;k++){const i=floor(R()*x.length);if(S.job){if(can(S,x))break;x[i]++;}else{x[i]++;if(!can(S,x)||x[i]>TOP)x[i]--;}}S.x=x;if(!vote(S,floor(R()*40)))break;}return S.end==='right';}
