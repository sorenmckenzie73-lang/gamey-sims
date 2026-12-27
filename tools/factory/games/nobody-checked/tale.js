// The rules of Nobody Checked. No drawing in here, so a robot can play it.
// Something happened. One person saw it (sometimes two). Everybody else heard it off somebody, and it got a bit bigger each time.
// You've only got a few questions before the paper goes out. Find whoever saw it.
const{floor,min,max}=Math;
export const NUM=[2,3,5,8,12,20,40,100],WORD={2:'Two',3:'Three',5:'Five',8:'Eight',12:'Twelve',20:'Twenty',40:'Forty',100:'A hundred'};
export const THING=[['goat','goats'],['penguin','penguins'],['llama','llamas'],['chicken','chickens'],['trumpet','trumpets'],['pie','pies'],['teapot','teapots'],['top-hat','top hats'],['flamingo','flamingos'],['hamster','hamsters'],['frog','frogs'],['octopus','octopuses'],['peacock','peacocks'],['banana','bananas'],['camel','camels'],['snail','snails']];
export const PLACE=[['books','the library'],['bus','the bus'],['tooth','the dentist’s'],['bathtub','the swimming pool'],['bread','the bakery'],['scissors','the barber’s'],['sailboat','the harbour'],['bell','the school'],['tractor','Low Farm'],['ferris-wheel','the fair'],['hammer','the hardware shop'],['tent','the campsite'],['musical-keyboard','the music shop'],['cookie','the café']];
export const CH=['One of them saw it','It gets bigger','Two’s better than one','He wasn’t even there','Round and round','The Goose said so','Front page'];
// n people, r who really saw it, m how often a word gets swapped, s questions to spare, tw: f somebody fibs, l two of them go round in a circle, g the Goose made one up
const L=(name,n,r,m,s,tw='')=>({name,n,r,m,s,tw});
export const LV=[
 L('Slow news day',4,1,0,2),L('Down at the shops',5,1,0,2),L('Somebody’s cousin',6,1,0,1),L('Before the weekend',7,1,0,1),
 L('It was only three',6,1,.15,1),L('Now it’s forty',7,1,.2,1),L('That’s not what I said',8,1,.3,1),L('Nobody’s wrong, exactly',9,1,.35,1),
 L('Ask again',6,2,.1,1),L('Two of them saw it',7,2,.2,1),L('Same story, twice',8,2,.25,1),L('Get another one',9,2,.3,1),
 L('I was at the dentist’s',6,1,.2,1,'f'),L('He likes a story',7,1,.25,1,'f'),L('Were you, though?',8,1,.3,1,'f'),L('Two and a fib',9,2,.25,1,'f'),
 L('He told me, she told him',7,1,.2,1,'l'),L('Who started it?',8,1,.25,1,'l'),L('Round again',9,1,.3,1,'l'),L('Still going round',10,2,.25,1,'l'),
 L('A reliable goose',7,1,.2,1,'g'),L('He says it’s true',8,1,.25,1,'g'),L('It’s on every wall',9,1,.3,1,'g'),L('Don’t quote him',10,2,.25,1,'g'),
 L('Hold the front page',9,2,.3,1,'fg'),L('Late edition',10,1,.35,1,'fl'),L('Everybody’s talking',11,2,.3,1,'lg'),L('Stop the press',11,2,.35,1,'flg')];
LV.forEach((d,i)=>{d.b=i<4?.75:i<12?.66:.58;d.w=d.r+[0,1,1,2,1,2,2,2,1,1,2,2,1,2,2,2,1,2,2,2,1,2,2,2,2,3,3,3][i];});
const rng=s=>()=>{s=(s+0x6d2b79f5)|0;let t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296;};
export const same=(a,b)=>a.k===b.k&&a.t===b.t&&a.p===b.p,say=v=>`${WORD[NUM[v.k]]} ${THING[v.t][1]} at ${PLACE[v.p][1]}`;
function make(D,R){const P=[],pick=a=>a[floor(R()*a.length)],three=(n)=>{const o=[];while(o.length<3){const q=floor(R()*n);if(!o.includes(q))o.push(q);}return o;};const TT=three(THING.length),PP=three(PLACE.length),T={k:floor(R()*2),t:TT[0],p:PP[0]};
 const away=()=>{let q;do q=floor(R()*PLACE.length);while(PP.includes(q));return q;};
 const kid=(i,big=D.b||.75)=>{const v={...P[i].v};if(R()<big)v.k=min(NUM.length-1,v.k+1);if(R()<D.m){if(R()<.5)v.t=pick(TT.filter(q=>q!==v.t));else v.p=pick(PP.filter(q=>q!==v.p));}if(same(v,P[i].v)&&v.k<NUM.length-1&&R()<.6)v.k++;return{v,from:i,at:away(),d:P[i].d+1,g:P[i].g};};
 for(let r=0;r<D.r;r++)P.push({v:{...T},from:-1,at:T.p,d:0,g:r,saw:1});
 const side=[];if(D.tw.includes('g')){P.push({v:{k:1+floor(R()*2),t:pick(TT.slice(1)),p:pick(PP.slice(1))},from:-1,at:away(),d:0,g:8,made:1});side.push(P.length-1);}
 if(D.tw.includes('l')){const a=P.length,v={k:1+floor(R()*2),t:pick(TT),p:pick(PP.slice(1))};P.push({v,from:a+1,at:away(),d:1,g:9},{v:{...v,k:v.k+(R()<.5?1:0)},from:a,at:away(),d:1,g:9});side.push(a,a+1);}
 const main=P.map((_,i)=>i).filter(i=>P[i].saw),wide=i=>P.filter(q=>q.from===i).length;let sd=0;while(P.length<D.n){const off=side.length&&(sd<1||R()<.3)&&P.length<D.n;let c;if(off){c=pick(P.map((_,i)=>i).filter(i=>P[i].g>=8));sd++;}else{const o=P.map((_,i)=>i).filter(i=>P[i].g<8&&P[i].d<4&&wide(i)<2);const lone=main.filter(i=>!wide(i));c=lone.length?lone[0]:R()<.6?o.reduce((a,b)=>P[b].d>P[a].d||P[b].d===P[a].d&&R()<.5?b:a,o[0]):pick(o);}P.push(kid(c));}
 if(D.tw.includes('f')){const o=P.map((_,i)=>i).filter(i=>P[i].g<8&&!P[i].saw&&P[i].d<=2);if(!o.length)return null;P[pick(o)].fib=1;}
 // shuffle, so where they stand says nothing
 const o=P.map((_,i)=>i);for(let i=o.length-1;i>0;i--){const j=floor(R()*(i+1));[o[i],o[j]]=[o[j],o[i]];}const at=[];o.forEach((q,i)=>at[q]=i);const N=o.map(q=>({...P[q],from:P[q].from<0?-1:at[P[q].from]}));return{P:N,T};}
export const fresh=s=>({...s,asked:s.P.map(()=>0),log:[],q:[],n:0,end:''});
// what they say when you ask. Somebody who's fibbing owns up the second time.
export function ask(S,i){const p=S.P[i];if(S.end||S.n>=S.max||S.q.includes(i))return null;const c=S.asked[i];const l=S.log.filter(a=>a.i===i).pop();if(c&&(l.k!=='saw'||c>1))return null;S.asked[i]++;S.n++;const a=p.fib&&!c?{k:'saw',at:p.at}:p.saw?{k:'saw',at:p.at}:p.made?{k:'made'}:{k:'from',j:p.from,own:!!p.fib};a.i=i;if(c)a.again=1;S.log.push(a);return a;}
export const last=(S,i)=>S.log.filter(a=>a.i===i).pop(),more=(S,i)=>!S.q.includes(i)&&(!S.asked[i]||S.asked[i]===1&&last(S,i).k==='saw');
export function quote(S,i){if(S.end||S.q.includes(i))return 0;S.q.push(i);if(S.q.length>=S.def.r)S.end=S.q.every(j=>S.P[j].saw)?'right':'wrong';return 1;}
// a sensible reporter: start with the smallest number, follow it back, and check they were there
export function solve(S0,slack=99){const S={...S0,asked:[...S0.asked],log:[...S0.log],q:[...S0.q]};S.max=slack;const out=[],bad=new Set();const from=i=>{for(const a of S.log)if(a.i===i&&a.k==='from')return a.j;return-1;};
 const dead=()=>{let ch=1;while(ch){ch=0;S.P.forEach((_,i)=>{const j=from(i);if(j>=0&&bad.has(j)&&!bad.has(i)){bad.add(i);ch=1;}});}for(let i=0;i<S.P.length;i++){const see=[];let j=i;while(j>=0&&!see.includes(j)){see.push(j);j=from(j);}if(j>=0)see.forEach(q=>bad.add(q));}};
 for(const a of S.log)if(a.k==='made')bad.add(a.i);
 while(S.q.length<S.def.r&&out.length<40){dead();const said=S.log.filter(a=>a.k==='saw'&&a.at===S.P[a.i].v.p&&!S.q.includes(a.i));if(said.length){quote(S,said[0].i);out.push(['q',said[0].i]);continue;}
  // carry on with somebody we've been sent to
  let next=-1;for(const a of [...S.log].reverse())if(a.k==='from'&&!S.asked[a.j]&&!bad.has(a.j)){next=a.j;break;}
  if(next<0)for(const a of S.log)if(a.k==='saw'&&a.at!==S.P[a.i].v.p&&S.asked[a.i]===1){next=a.i;break;}
  if(next<0){const o=S.P.map((_,i)=>i).filter(i=>!S.asked[i]);if(!o.length)break;const known=S.log.find(a=>a.k==='saw'&&S.q.includes(a.i)),f=(g)=>S.P.filter(p=>g(p)).length,sc=i=>{const v=S.P[i].v;return known&&same(v,S.P[known.i].v)?-9:v.k-.12*f(p=>p.v.t===v.t)-.12*f(p=>p.v.p===v.p);};next=o.reduce((a,b)=>sc(b)<sc(a)-1e-9?b:a,o[0]);}
  const a=ask(S,next);if(!a)break;out.push(['a',next]);if(a.k==='made')bad.add(next);}
 S.used=S.n-S0.n;S.path=out;return S;}
// somebody who starts anywhere and believes whoever says they saw it
export function daft(S0,R){const S={...S0,asked:[...S0.asked],log:[...S0.log],q:[...S0.q]};let i=floor(R()*S.P.length),g=0;while(!S.end&&g++<60){if(S.n>=S.max||S.asked.every((c,j)=>c||S.q.includes(j))){const o=S.P.map((_,j)=>j).filter(j=>!S.q.includes(j));quote(S,o[floor(R()*o.length)]);continue;}const a=ask(S,i),el=()=>{const o=S.P.map((_,j)=>j).filter(j=>!S.asked[j]&&!S.q.includes(j));return o.length?o[floor(R()*o.length)]:0;};if(!a){i=el();continue;}if(a.k==='saw'){quote(S,i);i=el();}else i=a.k==='from'&&!S.asked[a.j]?a.j:el();}return S.end==='right';}
export function deal(def,seed){for(let k=0;k<4000;k++){const R=rng(seed*7919+k*104729+17),M=make(def,R);if(!M)continue;const S=fresh({...M,def});const T=solve(S);if(T.end!=='right')continue;if(T.used<def.w||T.used>def.n-1)continue;
  // two people telling exactly the same story as the one who saw it would make it a coin toss
  if(S.P.some(p=>!p.saw&&same(p.v,S.T)&&p.g>=8))continue;S.max=T.used+def.s;S.used0=T.used;return S;}throw new Error('no deal '+def.name+' '+seed);}
