// The week. Who can do what, who's been shown what, and how much of your day is left.
//  * a job somebody knows costs you nothing. doing it yourself costs you one hour. showing somebody costs two, and then they know it for good.
//  * people do two jobs a day. show them the thing they've been wanting to learn and it's three from tomorrow. keep giving them the thing they can't stand and tomorrow it's one less.
export const CAP=2,HRS=4,rng=s=>{let a=(s*2654435761)>>>0;return()=>{a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296;};};
const I=(R,a,b)=>a+Math.floor(R()*(b-a+1));
// week: J[day] = list of job kinds. P: {k: what they know (bits), w: wants to learn, h: can't stand, off: day off or -1}
export function make(d,seed){const R=rng(seed*131+d.i*977),P=[],K=d.k,cnt=Array(K).fill(0);for(let i=0;i<d.n;i++){let m=0,g=0;while(g<(d.kn||1)){const x=I(R,0,K-1);if(!(m>>x&1)){m|=1<<x;g++;}}P.push({k:m,w:-1,h:-1,off:-1});}
 if(d.w)for(const p of P){const o=[...Array(K).keys()].filter(x=>!(p.k>>x&1));p.w=o[I(R,0,o.length-1)];}if(d.h)for(const p of P){const o=[...Array(K).keys()].filter(x=>p.k>>x&1);if(o.length)p.h=o[I(R,0,o.length-1)];}if(d.off){const o=[...Array(d.n).keys()];for(let q=0;q<d.off;q++){const i=o.splice(I(R,0,o.length-1),1)[0];P[i].off=I(R,1,d.d-1);}}
 const J=[];for(let t=0;t<d.d;t++){const n=Math.round(d.a+(d.b-d.a)*t/(d.d-1)),L=[];for(let j=0;j<n;j++)L.push(I(R,0,K-1));J.push(L.sort((a,b)=>a-b));}return{K,P,J,H:d.H||HRS};}
export const cap=(q,p,t)=>p.off===t?0:CAP+(q.up?1:0)-(q.down?1:0);
export const first=W=>W.P.map(p=>({k:p.k,up:0,down:0}));
// what a day's plan comes to. A[j] = who does job j (index), n = you, -1 = nobody
export function tally(W,S,t,A){const n=W.P.length,L=W.J[t],load=Array(n).fill(0),nw=S.map(q=>q.k),teach=[];let hrs=0,left=0,over=0;L.forEach((x,j)=>{const w=A[j];if(w<0||w==null){left++;return;}if(w===n){hrs++;return;}load[w]++;if(!(nw[w]>>x&1)){nw[w]|=1<<x;hrs+=2;teach.push([w,x]);}});for(let i=0;i<n;i++)if(load[i]>cap(S[i],W.P[i],t))over++;return{hrs,left,load,teach,ok:hrs<=W.H&&!over};}
export function after(W,S,t,A){const r=tally(W,S,t,A);return S.map((q,i)=>{const p=W.P[i],k=q.k|r.teach.filter(x=>x[0]===i).reduce((a,x)=>a|1<<x[1],0);return{k,up:q.up||p.w>=0&&k>>p.w&1?1:0,down:p.h>=0&&W.J[t].some((x,j)=>x===p.h&&A[j]===i)?1:0};});}
// a careful look ahead. know = what you've been told about each person, or everything
export function plan(W,S0,t0,o={}){const n=W.P.length,D=W.J.length,B=o.beam||260,kn=o.known||W.P.map(()=>1);const w=i=>kn[i]?W.P[i].w:-1,h=i=>kn[i]?W.P[i].h:-1;let Q=[{S:S0,left:0,used:0,last:0,A:null}];
 for(let t=t0;t<D;t++){const L=W.J[t],fut=Array(W.K).fill(0);for(let u=t+1;u<D;u++)for(const x of W.J[u])fut[x]+=u===D-1?1.6:1;let st=Q.map(q=>({q,load:Array(n).fill(0),nk:q.S.map(z=>z.k),hr:0,left:q.left,dn:0,A:[]}));
  L.forEach((x,j)=>{const M=new Map(),add=z=>{const key=z.nk.join()+'|'+z.load.join()+'|'+z.hr+'|'+z.left+'|'+z.dn+'|'+z.q.S.map(a=>a.up).join('');const e=M.get(key);if(!e||z.v>e.v)M.set(key,z);};for(const z of st){const pv=L[j-1]===x&&j?z.A[j-1]:-9;for(let i=0;i<=n;i++){if(i<n){if(z.load[i]>=cap(z.q.S[i],W.P[i],t))continue;const kw=z.nk[i]>>x&1;if(z.hr+(kw?0:2)>W.H)continue;const y={q:z.q,load:z.load.slice(),nk:z.nk.slice(),hr:z.hr+(kw?0:2),left:z.left,dn:z.dn|(h(i)===x?1<<i:0),A:[...z.A,i]};y.load[i]++;y.nk[i]|=1<<x;add(y);}else if(z.hr+1<=W.H)add({...z,hr:z.hr+1,A:[...z.A,n]});}add({...z,left:z.left+1,A:[...z.A,-1]});}
   st=[...M.values()];if(st.length>B*3){for(const z of st)z.v=val(z);st.sort((a,b)=>b.v-a.v);st.length=B*3;}});
  function val(z){let v=-z.left*40-z.hr*.15-(z.q.used||0)*.05;for(let x=0;x<W.K;x++)if(fut[x]){let c=0;for(let i=0;i<n;i++)if(z.nk[i]>>x&1)c+=1;v+=Math.min(c,1)*fut[x]*3+Math.min(Math.max(0,c-1),2)*fut[x]*1;}for(let i=0;i<n;i++){if(w(i)>=0&&z.nk[i]>>w(i)&1)v+=5*(D-1-t);if(z.dn>>i&1)v-=3;}return v;}
  const M=new Map();for(const z of st){const S=z.q.S.map((q,i)=>({k:z.nk[i],up:q.up||w(i)>=0&&z.nk[i]>>w(i)&1?1:0,down:z.dn>>i&1})),y={S,left:z.left,used:(z.q.used||0)+z.hr,last:z.hr,A:z.q.A||z.A,v:val(z)};const key=S.map(q=>q.k+'.'+q.up+q.down).join()+'|'+y.left;const e=M.get(key);if(!e||y.v>e.v)M.set(key,y);}Q=[...M.values()].sort((a,b)=>t===D-1?a.left-b.left||a.last-b.last||a.used-b.used:b.v-a.v).slice(0,B);}
 return Q[0];}
// somebody who does it all themselves and never shows anybody
export function alone(W){const n=W.P.length;let S=first(W),left=0;for(let t=0;t<W.J.length;t++){const A=[],ld=Array(n).fill(0);let hr=0;for(const x of W.J[t]){let b=-1;for(let i=0;i<n;i++)if(S[i].k>>x&1&&ld[i]<cap(S[i],W.P[i],t)&&(b<0||ld[i]<ld[b]))b=i;if(b>=0){ld[b]++;A.push(b);}else if(hr<W.H){hr++;A.push(n);}else{A.push(-1);left++;}}S=after(W,S,t,A);}return left;}
export const spare=d=>d.g>1?2:1;
const D=(name,g,n,k,d,a,b,x={})=>({name,g,n,k,d,a,b,...x}),w={w:1},wh={w:1,h:1},h3={H:3},o1={w:1,h:1,off:1},o2={w:1,h:1,off:2};
export const TOWN=['The bakery','The flower shop','The mending shop','The big shop'];
export const LV=[D('First day',0,2,2,2,3,4),D('Show somebody',0,2,3,3,4,4,h3),D('Bread and cakes',0,2,3,4,4,4,h3),D('The phone won’t stop',0,2,4,4,4,4,h3),D('Three of them',0,3,4,3,5,6,h3),D('Busy week',0,3,4,4,5,6,h3),D('Friday’s the big one',0,3,5,5,4,6,h3),
 D('Have a word',1,2,3,3,4,5,{...w,...h3}),D('What do you want to learn?',1,2,4,4,4,5,w),D('Three jobs a day',1,3,4,4,5,7,w),D('New starters',1,3,4,4,5,8,w),D('A wedding',1,3,5,5,5,8,w),D('Mother’s Day',1,3,5,5,5,9,w),D('Nobody’s asked them',1,3,5,5,6,9,w),
 D('She hates the phones',2,3,4,4,5,7,wh),D('Not again',2,3,4,4,6,8,wh),D('Long faces',2,3,5,5,5,8,wh),D('Swap round',2,3,5,5,6,8,wh),D('Four of them',2,4,5,4,7,9,wh),D('Half the town’s broken',2,4,5,5,7,10,wh),D('Everybody’s Friday',2,4,5,5,7,10,wh),
 D('Day off',3,3,4,4,5,6,o1),D('Only Keith knows',3,3,5,5,5,7,o1),D('Two off',3,4,5,5,6,9,o2),D('The sale',3,4,6,5,6,9,o1),D('Stocktake',3,4,6,5,6,9,o2),D('Christmas week',3,4,6,5,6,10,o1),D('They don’t need you',3,4,6,5,6,10,o2)].map((l,i)=>({...l,i}));
