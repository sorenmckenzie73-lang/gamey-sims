// How people look at the front of a machine, and what they press. Nothing's scripted: every part gets a score, and they try the best one.
// Big and bright only count against everything else, so making it all big makes none of it big.
// A machine is a list of parts: {id,k:kind,at:0..8 (three by three, top left first),z:size 1..3,c:colour 0..2 (0 blends in),f:1 if it's flat,w:0 fancy word or 1 plain word}
export const WHO={
 fenn:{n:'Fenn',f:'fox',t:'is in a hurry, and never reads anything.',read:0,pat:2},
 bram:{n:'Bram',f:'bear',t:'can’t read small writing.',read:1,small:1,pat:3},
 olwen:{n:'Olwen',f:'owl',t:'reads everything first.',read:1.5,pat:3},
 mabel:{n:'Mabel',f:'mouse',t:'can’t reach the top row.',read:1,short:1,pat:3},
 nell:{n:'Nell',f:'cat',t:'can’t tell most colours apart.',read:1,cb:1,pat:3},
 col:{n:'Col',f:'frog',t:'looks at the words now and then.',read:.5,pat:3},
 ivy:{n:'Ivy',f:'rabbit',t:'came last year, and remembers where things were.',read:1,habit:1,pat:3},
 dot:{n:'Dot',f:'pig',t:'is just like most people.',read:.8,pat:3}};
for(const[a,b,n]of[['ivy2','ivy','Ivor'],['ivy3','ivy','Isla'],['mabel2','mabel','Milo'],['nell2','nell','Ned']])WHO[a]={...WHO[b],n};
const R=a=>a/3|0,C=a=>a%3;
export const readable=(p,q)=>q.w!==undefined&&q.k!=='pic'&&!(p.small&&q.z<2);
// what this part's worth to this person, when they're after the part called `want`
export function score(P,p,q,want,last,old){const n=P.length,mz=P.reduce((a,x)=>a+x.z,0)/n,mc=P.reduce((a,x)=>a+x.c,0)/n,w=P.find(x=>x.id===want);let s=(q.z-mz)*1.1+(q.c-mc)*(p.cb?.15:1.15)+(q.f?-1.1:.7)-R(q.at)*.16-C(q.at)*.07;
 if(last>=0)s-=(Math.abs(R(q.at)-R(last))+Math.abs(C(q.at)-C(last)))*.28;if(w&&w.k==='slot')s+=q.k==='slot'?1.5:-.4;else if(q.k==='slot')s-=1.6;
 if(readable(p,q)&&q.w)s+=q.id===want?2.3*p.read:-1.3*p.read;if(p.habit&&old&&old[want]===q.at)s+=3.4;return s;}
// one person has a go. Gives every try in order: {id,ok,why}. why: later (right thing, wrong time), reach, wrong
export function go(M,p){const{P,steps,old}=M,out=[];let last=-1,bad=0;for(const want of steps){const no=new Set();for(;;){let b=null,bs=-99;for(const q of P){if(no.has(q.id)||out.some(o=>o.ok&&o.id===q.id))continue;const v=score(P,p,q,want,last,old);if(v>bs+1e-9){bs=v;b=q;}}if(!b)return{ok:0,out,bad};const reach=!(p.short&&R(b.at)===0);if(b.id===want&&reach){out.push({id:b.id,ok:1,want});last=b.at;break;}bad++;no.add(b.id);last=b.at;out.push({id:b.id,ok:0,want,why:!reach?'reach':steps.includes(b.id)?'later':'wrong'});if(bad>=p.pat)return{ok:0,out,bad};}}return{ok:1,out,bad};}
export const all=(M,who)=>{const r=who.map(w=>go(M,WHO[w]));return{r,ok:r.filter(x=>x.ok).length,bad:r.reduce((a,x)=>a+x.bad,0)};};
// ---- changes ----
export const cp=P=>P.map(q=>({...q}));
export function edits(P,T,steps){const o=[];for(const q of P){if(T.includes('z')){if(q.z<3)o.push(['z',q.id,1]);if(q.z>1)o.push(['z',q.id,-1]);}if(T.includes('c')&&q.k!=='pic')for(let c=0;c<3;c++)if(c!==q.c&&Math.abs(c-q.c)===1)o.push(['c',q.id,c-q.c]);if(T.includes('f')&&q.k==='btn')o.push(['f',q.id]);if(T.includes('w')&&q.w!==undefined)o.push(['w',q.id]);if(T.includes('x')&&!steps.includes(q.id))o.push(['x',q.id]);if(T.includes('m'))for(let a=0;a<9;a++)if(a!==q.at){const r=P.find(x=>x.at===a);if(!r||r.id>q.id)o.push(['m',q.id,a]);}}return o;}
export function apply(P,e){const N=cp(P),q=N.find(x=>x.id===e[1]);if(e[0]==='z')q.z+=e[2];else if(e[0]==='c')q.c+=e[2];else if(e[0]==='f')q.f^=1;else if(e[0]==='w')q.w^=1;else if(e[0]==='x')return N.filter(x=>x!==q);else{const r=N.find(x=>x.at===e[2]);if(r)r.at=q.at;q.at=e[2];}return N;}
// how many changes there are between how it was and how it is now, so putting something back gives you the change back
export function diff(A,B){let n=0;const pos={},to={};for(const a of A){const b=B.find(x=>x.id===a.id);if(!b){n++;continue;}n+=Math.abs(a.z-b.z)+Math.abs(a.c-b.c)+(a.f!==b.f)+(a.w!==b.w);pos[a.at]=b.at;}const seen=new Set();for(const s in pos){if(seen.has(+s)||pos[s]===+s)continue;let c=+s,k=0;while(c in pos&&!seen.has(c)){seen.add(c);c=pos[c];k++;}n+=c===+s?k-1:k;}return n;}
// fewest changes that get everybody through, and the calmest way of doing it in that many
export function solve(M,who,T,max=3,cap=250000){const b0=all(M,who);if(b0.ok===who.length)return{n:0,bad:b0.bad,path:[]};let Q=[[M.P,[]]],seen=new Set([JSON.stringify(M.P)]),cnt=0;for(let d=1;d<=max;d++){const N=[];let best=null;for(const[P,h]of Q)for(const e of edits(P,T,M.steps)){const X=apply(P,e),k=JSON.stringify(X);if(seen.has(k))continue;seen.add(k);if(++cnt>cap)return best;const r=all({...M,P:X},who);if(r.ok===who.length){if(!best||r.bad<best.bad)best={n:d,bad:r.bad,path:[...h,e]};}else if(d<max)N.push([X,[...h,e]]);}if(best)return best;Q=N;}return null;}
export const rng=n=>{let a=(n*2654435761)>>>0||1;return()=>{a=(a+0x6D2B79F5)>>>0;let t=a;t=Math.imul(t^t>>>15,t|1);t^=t+Math.imul(t^t>>>7,t|61);return((t^t>>>14)>>>0)/4294967296;};};
