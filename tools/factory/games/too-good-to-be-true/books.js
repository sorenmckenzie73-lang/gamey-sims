// The books. Five numbers for every tent, and what goes in has to be what comes out.
// 0 new people put in, 1 sold | 2 paid out, 3 owner kept, 4 left in the tin.   put in + sold = paid out + kept + left
//   earns it:         what it sells covers everything it pays out and everything the owner keeps
//   passes it along:  it pays out more than it sells, so the rest is the new people's money
//   keeps it:         the owner takes more than it sells
export const EARN=0,PASS=1,KEEP=2,SGN=[1,1,-1,-1,-1];
export const rng=s=>{let a=(s*2654435761)>>>0;return()=>{a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296;};};
export const type=v=>v[2]+v[3]<=v[1]?EARN:v[2]>v[1]&&v[3]<=v[1]?PASS:v[3]>v[1]&&v[2]<=v[1]?KEEP:-1;
export const adds=v=>v[0]+v[1]===v[2]+v[3]+v[4];
// what's left once you've seen some of them (null = still behind the curtain). the last one always gives itself away
export function fill(k){const v=k.slice(),h=[0,1,2,3,4].filter(i=>v[i]==null);if(h.length===1){let s=0;for(let i=0;i<5;i++)if(i!==h[0])s+=SGN[i]*v[i];v[h[0]]=-s*SGN[h[0]];}return v;}
const MM=new Map();
// every kind of tent it could still be. a hidden number could be anything from nothing up
export function could(k){const key=k.join();if(MM.has(key))return MM.get(key);const v=k.slice(),h=[0,1,2,3,4].filter(i=>v[i]==null),T=new Set(),N=h.length>3?22:30;if(!h.length){T.add(type(v));}else{const last=h.includes(0)?0:h.includes(4)?4:h[h.length-1],fr=h.filter(i=>i!==last),go=j=>{if(T.size===3)return;if(j===fr.length){let s=0;for(let i=0;i<5;i++)if(i!==last)s+=SGN[i]*v[i];const x=-s*SGN[last];if(x<0)return;v[last]=x;const t=type(v);if(t>=0)T.add(t);return;}for(let x=0;x<=N;x++){v[fr[j]]=x;go(j+1);}};go(0);}const r=[...T].sort();if(MM.size>4e4)MM.clear();MM.set(key,r);return r;}
// a tent with its numbers up on a board. honest ones put up the truth. crooks tell one fib
export function stories(b,seen){const o=[];if(adds(b)){if(seen.every((s,i)=>s==null||s===b[i]))o.push({j:-1,t:type(b)});return o.filter(q=>q.t===EARN);}for(let j=0;j<5;j++){const v=b.slice();let s=0;for(let i=0;i<5;i++)if(i!==j)s+=SGN[i]*v[i];v[j]=-s*SGN[j];if(v[j]<0)continue;const t=type(v);if(t!==PASS&&t!==KEEP)continue;if(seen.some((x,i)=>x!=null&&x!==v[i]))continue;o.push({j,t,v});}return o;}
export const open=(t,k)=>t.b?[...new Set(stories(t.b,k).map(q=>q.t))]:could(k);
const I=(R,a,b)=>a+Math.floor(R()*(b-a+1));
export function books(R,t,big=12){for(let n=0;n<400;n++){let v;if(t===EARN){const S=I(R,4,big),O=I(R,1,S-1),P=I(R,0,S-O),i=I(R,0,8);v=[i,S,O,P,i+S-O-P];}else if(t===PASS){const S=I(R,0,6),O=S+I(R,1,7),P=I(R,0,Math.min(S,3)),B=I(R,0,3);v=[O+P+B-S,S,O,P,B];}else{const S=I(R,0,6),P=S+I(R,1,7),O=I(R,0,Math.min(S,3)),B=I(R,0,3);v=[O+P+B-S,S,O,P,B];}if(v.every(x=>x>=0&&x<=16)&&type(v)===t)return v;}return null;}
// which curtain a careful person would pull next
export function look(t,k){if(t.b){const S=stories(t.b,k);let b=-1,bs=1e9;for(let j=0;j<5;j++){if(k[j]!=null)continue;const g={};for(const q of S)(g[q.v[j]]??=[]).push(q.t);const w=Object.values(g).reduce((a,x)=>a+(new Set(x).size>1?x.length:0),0);if(w<bs){bs=w;b=j;}}return b;}const v=k,H=[0,1,2,3,4].filter(i=>v[i]==null);let b=H[0],bs=-1;const val=j=>{let s=0;for(let x=0;x<=12;x+=1){const u=v.slice();u[j]=x;const c=could(fill(u)).length;s+=c===1?1:c===2?.35:c?0:0;}return s;};for(const j of[1,2,3,4,0])if(H.includes(j)){const q=val(j);if(q>bs+.01){bs=q;b=j;}}return b;}
export function careful(t){const k=t.k.slice();let n=0;while(open(t,t.b?k:fill(k)).length>1&&n<5){const j=look(t,k);k[j]=t.v[j];n++;}return n;}
export function setup(d,seed){for(let n=0;n<200;n++){const R=rng(seed*97+n*7919+d.n*31),T=[];const ks=[];for(let i=0;i<d.n;i++)ks.push(i===0?EARN:i===1?(d.q||R()<.5?PASS:KEEP):I(R,0,2));for(let i=ks.length-1;i>0;i--){const j=I(R,0,i);[ks[i],ks[j]]=[ks[j],ks[i]];}let ok=true;for(let i=0;i<d.n&&ok;i++){const bd=d.bd&&(d.bd>=1||R()<d.bd);let t=null;for(let q=0;q<60&&!t;q++){const v=books(R,ks[i],d.big||12);if(!v)continue;if(bd){const b=v.slice();if(ks[i]!==EARN){const j=I(R,0,4),x=j===1?I(R,1,9):-I(R,1,8);b[j]=Math.max(0,b[j]+(j===0?-x*0+I(R,1,5)*(R()<.5?1:-1):x));if(b[j]===v[j])continue;}t={v,b,ty:ks[i],k:[null,null,null,null,null]};const c=open(t,t.k).length;if(ks[i]!==EARN&&c<2)t=null;}else{const h=d.hide,k=v.slice(),o=[0,1,2,3,4];for(let z=4;z>0;z--){const j=I(R,0,z);[o[z],o[j]]=[o[j],o[z]];}for(let z=0;z<h;z++)k[o[z]]=null;t={v,ty:ks[i],k};const c=could(fill(k)).length;if(h>1&&c<2&&R()<.85)t=null;}}if(!t)ok=false;else T.push(t);}if(!ok)continue;if(T.some((a,i)=>T.some((b,j)=>j>i&&a.v.join()===b.v.join())))continue;const par=T.reduce((a,t)=>a+careful(t),0);if(d.hide>1&&par<Math.min(2,d.n-1))continue;return{T,par,looks:par+d.slack};}return null;}
// everybody who joins has to be paid by new people. which week aren't there enough left?
export const lasts=(town,k)=>{let w=1,need=1,left=town;while(need<=left){left-=need;need*=k;w++;}return w;};
const D=(name,g,n,hide,slack,x={})=>({name,g,n,hide,slack,...x}),Q=(town,k)=>({town,k});
export const TOWN=['The church fete','The market','Up on the board','The big fair'];
export const LV=[D('Money for nothing',0,2,0,0),D('One curtain',0,2,1,1),D('It has to add up',0,3,1,1),D('Two curtains',0,2,2,2),D('Raffle day',0,3,2,3),D('Trust me',0,3,2,2),D('Bring a friend',0,3,2,2,{q:Q(60,2)}),
 D('Saturday market',1,3,3,3),D('Double by Friday',1,3,3,2),D('Everybody’s in',1,3,3,2),D('Four in a row',1,4,3,3),D('Nice hat',1,4,3,2),D('Hardly any light',1,3,4,2),D('Bring three friends',1,4,3,2,{q:Q(500,3)}),
 D('Somebody’s fibbing',2,2,0,3,{bd:1}),D('Do the sum',2,3,0,3,{bd:1}),D('Chalk dust',2,3,0,2,{bd:1}),D('Four boards',2,4,0,3,{bd:1}),D('Rubbed out',2,4,0,2,{bd:1}),D('A very neat board',2,4,0,1,{bd:1}),D('The whole town',2,4,0,2,{bd:1,q:Q(1000,2)}),
 D('Boards and curtains',3,4,3,3,{bd:.5}),D('The night fair',3,4,3,2,{bd:.5}),D('Five tents',3,5,3,3,{bd:.4}),D('Nobody’s asking',3,5,3,2,{bd:.5}),D('No light at all',3,4,4,2,{bd:.3}),D('Last night',3,5,3,1,{bd:.5}),D('Too good to be true',3,5,4,2,{bd:.4,q:Q(8000,4)})].map((l,i)=>({...l,i}));
