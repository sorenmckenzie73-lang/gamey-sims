// The questions, one kind to a cell. Every one's made from lists that were already checked for the other quizzes, and there's always exactly one right answer.
import{ALL as FT,say}from'../its-not-the-camel/facts.js';import{pieces,F}from'../flags-in-the-wash/flags.js';import{make as size}from'../the-floor-is-lying/ask.js';import{BANK}from'./bank.js';
export const rng=s=>{let a=Math.imul(s|0,2654435761)>>>0;return()=>{a=a+0x6d2b79f5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296;};};
export const shuf=(r,a)=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(r()*(i+1));[a[i],a[j]]=[a[j],a[i]];}return a;};
export const hash=t=>{let h=5381;for(const c of t)h=(Math.imul(h,33)^c.codePointAt(0))>>>0;return h%1000000007;};
// what's on the cells
export const TP={animals:'Animals',food:'Food',things:'Things',flags:'Flags',capitals:'Capitals',size:'The most',words:'Words',know:'Anything'};
export const TK=Object.keys(TP);
const CL={animals:'fyeb468osmtapwGxikjz'.split(''),food:'TUDMBPFRYGH'.split(''),things:'IWYSEBCKPTQL'.split('')};
// flags that are nearly the same are never offered together
const SAME=['ve co ec','nl lu py','id mc pl sg','td ro ad md','ie ci in ne','au nz fj tv','sn ml gn cm','si sk rs ru','no is dk','qa bh','hn sv ni gt ar','jo ps sd kw','eg iq sy ye','hu it bg','us lr my','no is'].map(s=>s.split(' '));
const cols=Object.fromEntries(FT.flags.map(f=>[f.flag,[...new Set(pieces(f.flag,3,2).map(p=>p.c))].sort().join('')]));
const near=(a,b)=>cols[a]===cols[b]||SAME.some(s=>s.includes(a)&&s.includes(b));
const W=BANK.map(([t,y,q])=>({t,y:y.split(' '),q:new Set(q?q.split(' '):[])})),WORDS=[...new Set(W.flatMap(w=>w.y))];
const SZ=['tall','heavy','fast','life','when','long','hot'];
function one(r,k,d){
 if(FT[k]&&CL[k]){const c=CL[k][Math.floor(r()*CL[k].length)],no=r()<.22+.1*d,P=FT[k],Y=[],N=[];for(const x of P){const v=x.is(c);if(v===undefined)continue;(v!==no?Y:N).push(x);}if(!Y.length||N.length<3)return null;const t=Y[Math.floor(r()*Y.length)],o=shuf(r,[t,...shuf(r,N).slice(0,3)]);return{q:`${say(k,c)[no?1:0]}. Which is it?`,o:o.map(x=>x.n),p:o.map(x=>x.pic),a:o.indexOf(t),why:`${say(k,c)[no?1:0]}. That’s not true of the other three.`};}
 if(k==='flags'){const P=FT.flags,big=P.filter(x=>x.c.t<=(d<1?2:4)),t=big[Math.floor(r()*big.length)],L=shuf(r,P).filter(x=>x!==t&&!near(x.flag,t.flag)&&(d<1?x.c.t<=2:1)),S=[...L.filter(x=>x.c.r===t.c.r).slice(0,d<1?1:3),...L.filter(x=>x.c.r!==t.c.r)].slice(0,3);if(S.length<3)return null;const o=shuf(r,[t,...S]);return{q:'Whose flag’s this?',f:t.flag,o:o.map(x=>x.n),a:o.indexOf(t),why:`It’s ${t.c.n}.`};}
 if(k==='capitals')return size(Math.floor(r()*1e9),'cap',4);
 if(k==='know'&&r()<.6){const P=FT.flags.filter(x=>x.c.t<=(d<1?2:3)),L=[...'eu af as na ca sa oc'.split(' ').map(x=>'@'+x),'n','u','s','B','H','b',...P.map(x=>'t'+x.flag)],c=L[Math.floor(r()*(r()<.5?13:L.length))],no=r()<.2&&c.length<2,Y=[],N=[];for(const x of P){const v=x.is(c);if(v===undefined)continue;(v!==no?Y:N).push(x);}if(!Y.length||N.length<3)return null;const t=Y[Math.floor(r()*Y.length)],o=shuf(r,[t,...shuf(r,N).slice(0,3)]);return{q:`${say('flags',c)[no?1:0]}. Which is it?`,o:o.map(x=>x.n),a:o.indexOf(t),why:`${t.n}. That’s not true of the other three.`};}
 if(k==='know')return size(Math.floor(r()*1e9),'know',4)||size(Math.floor(r()*1e9),'know',3);
 if(k==='size')return size(Math.floor(r()*1e9),SZ[Math.floor(r()*SZ.length)],4,d<1?1.8:1.4);
 if(k==='words'){const w=W[Math.floor(r()*W.length)],t=w.y[Math.floor(r()*w.y.length)],N=shuf(r,WORDS.filter(x=>!w.y.includes(x)&&!w.q.has(x))).slice(0,3),o=shuf(r,[t,...N]),cap=x=>x[0]+x.slice(1).toLowerCase();return{q:`Which one goes with “${w.t}”?`,o:o.map(cap),a:o.indexOf(t),why:`${cap(t)} does.`};}
}
// had: numbers of the ones they've already been asked
export function make(seed,k,d,had=[]){const r=rng(seed);let last=null;for(let i=0;i<80;i++){const q=one(r,k,d);if(!q||q.o.length<3||new Set(q.o).size!==q.o.length)continue;q.k=k;q.id=hash(q.q+(q.f||'')+[...q.o].sort()[0]+q.o[q.a]);last=q;if(!had.includes(q.id))return q;}return last;}
