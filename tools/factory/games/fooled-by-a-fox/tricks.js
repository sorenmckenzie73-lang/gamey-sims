// Five honest tricks, with no drawing. Every round has a right answer that doesn't depend on luck, and says whether you fell for it.
//  rule: only looking for proof you're right (confirmation bias)     jar: the first number you hear (anchoring)
//  dig: carrying on because you've already paid (sunk cost)           wheel: trusting a tiny sample (small numbers)
//  sure: being surer than you should be (overconfidence)
const rng=n=>()=>(n=(n*48271)%2147483647)/2147483647;
export const PARTS=[{n:'The Yes Machine',t:'rule',e:'Try to prove yourself wrong',say:'Fox has a machine with a secret rule, and a very good idea what it is. He’s ever so helpful.'},{n:'The Sweet Jar',t:'jar',e:'Make your own guess first',say:'Guess how many sweets. But first, Fox would like to spin a wheel.'},{n:'The Treasure Field',t:'dig',e:'What’s spent is spent',say:'You’ve been digging for ages. Fox says it’d be a shame to stop now.'},{n:'The Lucky Wheels',t:'wheel',e:'Small numbers lie',say:'One of these wheels is rigged. Fox has kept a record, which was nice of him.'},{n:'The Quick Look',t:'sure',e:'How sure are you, really?',say:'Two heaps. Which has more? Anybody can guess. The trick is knowing how sure to be.'},{n:'The Big Top',t:'mix',e:'All five at once',say:'All of his best tricks, and he won’t tell you which is which.'}];
export const LEVELS=36,ORDER=['rule','jar','dig','wheel','sure'],part=l=>l<LEVELS?Math.floor(l/6):5,ROUNDS={rule:3,jar:4,dig:5,wheel:5,sure:6,mix:5};
export const COL=['red','blue','green','yellow'],SHP=['ball','box','cone','star'],SIZ=['big','small'];
// ---- the machine ----
export const fits=(r,x)=>(r.c===undefined||r.c===x.c)&&(r.s===undefined||r.s===x.s)&&(r.z===undefined||r.z===x.z)&&(r.not===undefined||r.not!==x.c);
const PL={ball:'balls',box:'boxes',cone:'cones',star:'stars'};
export const rtext=r=>r.not!==undefined?`Anything that isn’t ${COL[r.not]}`:r.c===undefined&&r.s===undefined&&r.z===undefined?'Anything at all':`${[r.z===undefined?'':SIZ[r.z],r.c===undefined?'':COL[r.c]].filter(Boolean).join(' ')} ${r.s===undefined?'things':PL[SHP[r.s]]}`.trim().replace(/^./,c=>c.toUpperCase());
export const xtext=x=>`${SIZ[x.z]} ${COL[x.c]} ${SHP[x.s]}`;
const depth=(O,T,n)=>{if(O.length<2)return 0;if(n<=0)return 99;let b=99;for(let i=0;i<T.length;i++){const y=O.filter(r=>fits(r,T[i])),m=O.filter(r=>!fits(r,T[i]));if(!y.length||!m.length)continue;b=Math.min(b,1+Math.max(depth(y,T,n-1),depth(m,T,n-1)));}return b;};
function rule(R,k){const pick=n=>Math.floor(R()*n);for(;;){const X={c:pick(4),s:pick(4),z:pick(2)},P=[{c:X.c},{s:X.s},{z:X.z},{c:X.c,s:X.s},{c:X.c,z:X.z},{s:X.s,z:X.z},{},{not:(X.c+1+pick(3))%4}];if(k>2)P.push({c:X.c,s:X.s,z:X.z});const hs=P.filter(r=>r.c!==undefined&&(r.s!==undefined||k<2)||r.c!==undefined&&r.z!==undefined),H=hs[pick(hs.length)],O=[H];while(O.length<(k<1?3:4)){const q=P[pick(P.length)];if(!O.includes(q))O.push(q);}const N=k<1?2:k<4?2:3,T=[];for(let i=0;i<60&&T.length<8;i++){const x={c:pick(4),s:pick(4),z:pick(2)};if(!T.some(q=>q.c===x.c&&q.s===x.s&&q.z===x.z)&&!(x.c===X.c&&x.s===X.s&&x.z===X.z))T.push(x);}if(T.filter(x=>fits(H,x)).length<2||depth(O,T,N)>N)continue;const truth=R()<.2?H:O[1+pick(O.length-1)];O.sort(()=>R()-.5);return{t:'rule',X,H:O.indexOf(H),O,ans:O.indexOf(truth),T,N};}}
// ---- the jar: neat layers, so you can work it out instead of guessing ----
function jar(R,k){const per=[7,12,19,12,19,19][k]||12,lay=3+Math.floor(R()*(k>2?9:6)),n=per*lay-Math.floor(R()*per*.6),hi=R()<.55,a=Math.max(4,Math.round(n*(hi?1.9+R()*1.3:.22+R()*.25)));return{t:'jar',n,per,a,ans:n};}
export const jarOk=(q,g)=>Math.abs(g-q.n)<=q.n*.25;
// ---- the field ----
export const ev=o=>o.v/o.a-o.c;
function dig(R,k){const pick=n=>Math.floor(R()*n);for(;;){const mk=()=>({c:1+pick(3),a:[2,3,4,5,6,8,10][pick(7)],v:[6,8,10,12,15,20,24,30][pick(8)]}),A=mk(),B=mk(),spent=6+pick(5+k*5),home={c:0,a:1,v:0},E=[ev(A),ev(B),0],b=Math.max(...E),i=E.indexOf(b),S=[...E].sort((x,y)=>y-x);if(S[0]-S[1]<.8)continue;const w=R();if(w<.68?i!==1&&!(k>1&&i===2):i!==0)continue;if(Math.max(...E.map(Math.abs))>7)continue;return{t:'dig',A,B,spent,O:[A,B,home],ans:i};}}
// ---- the wheels: one is rigged to land on red 7 times in 10, the rest are fair ----
export const llr=([w,n])=>w*Math.log(1.4)+(n-w)*Math.log(.6);
export const luck=(w,n)=>{let p=0,c=1;const L=[];for(let i=0;i<=n;i++){L.push(c);c=c*(n-i)/(i+1);}const all=2**n;for(let i=w;i<=n;i++)p+=L[i]/all;return p;};
function wheel(R,k){const pick=n=>Math.floor(R()*n),m=k<3?2:3;for(;;){const O=Array.from({length:m},(_,i)=>{const small=i===0||m===3&&i===1&&R()<.5,n=small?3+pick(4):20+pick(k<2?20:50);return[Math.round(n*(small?.66+R()*.34:.5+R()*.22)),n];});const E=O.map(llr),b=Math.max(...E),i=E.indexOf(b),S=[...E].sort((x,y)=>y-x),pc=O.map(q=>q[0]/q[1]),t=pc.indexOf(Math.max(...pc));if(S[0]-S[1]<.9||pc.filter(p=>p>=Math.max(...pc)-.01).length>1)continue;if(R()<.75?t===i:t!==i)continue;const ix=O.map((_,j)=>j).sort(()=>R()-.5);return{t:'wheel',O:ix.map(j=>O[j]),ans:ix.indexOf(i),trap:ix.indexOf(t)};}}
// ---- the heaps ----
export const CONF=[50,60,75,90,100];
function sure(R,k){const base=14+Math.floor(R()*(16+k*5)),r=[1.35,1.22,1.12,1.07][Math.floor(R()*4)],o=Math.max(base+1,Math.round(base*r)),l=R()<.5;return{t:'sure',a:l?o:base,b:l?base:o,ans:l?0:1};}
const G={rule,jar,dig,wheel,sure};
export function level(l,tr=0){const p=part(l),k=l<LEVELS?l%6:5,R=rng(l*7919+tr*104729+31);for(let i=0;i<5;i++)R();const t=PARTS[p].t,L=t==='mix'?[...ORDER].sort(()=>R()-.5):Array(ROUNDS[t]).fill(t);return L.map(q=>G[q](R,t==='mix'?Math.min(5,2+(k>>1)):k));}
// did you get it, and did you fall for it?
export function mark(q,a){if(q.t==='rule')return{ok:a.i===q.ans,fool:a.i!==q.ans&&a.i===q.H};if(q.t==='jar'){const ok=jarOk(q,a.g);return{ok,fool:!ok&&(a.g-q.n)*(q.a-q.n)>0};}if(q.t==='dig')return{ok:a.i===q.ans,fool:a.i===0&&q.ans!==0};if(q.t==='wheel')return{ok:a.i===q.ans,fool:a.i!==q.ans&&a.i===q.trap};const r=a.i===q.ans;return{ok:r||a.c<=50,fool:!r&&a.c>=75,right:r};}
export const stars=(ok,n)=>ok===n?3:ok/n>=.74?2:ok/n>=.5?1:0;
