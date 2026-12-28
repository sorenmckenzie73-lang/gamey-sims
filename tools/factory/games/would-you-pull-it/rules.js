// WOULD YOU PULL IT? What people do, and why. Everybody watching has one rule they always stick to. Work out what it is from what they do.
// None of these is the right one. The game never says so and never keeps score of what YOU pick, only of whether you can see what somebody else would do.
export const LIVES=3;
export const rng=s=>()=>{s=(s+0x6d2b79f5)|0;let t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296;};
// a side: {n how many, w what, t tag}. tags: p you promised them, y it's yours, l it's the only one they've got, h they got it last time
// each rule says 1 (pull), -1 (leave it) or 0 (doesn't care)
const tag=k=>(a,b)=>(a.t===k)-(b.t===k);
export const RULE={count:{t:'Hit as few things as you can',f:(a,b)=>Math.sign(a.n-b.n)},hands:{t:'Never be the one who hits something',f:(a,b)=>b.n?-1:1},prom:{t:'Always keep a promise',f:tag('p')},mine:{t:'Look after your own things',f:tag('y')},weak:{t:'Protect whoever’s only got one',f:tag('l')},turn:{t:'Nobody gets it twice in a row',f:tag('h')},
 always:{t:'It’s a lever. Pull it',f:()=>1}};
export const ALONE=['count','hands','prom','mine','weak','turn','always'],TAGR=['prom','mine','weak','turn'],TOF={prom:'p',mine:'y',weak:'l',turn:'h'};
// a rule can be one thing, or one thing first and then counting
export const MIX=TAGR.map(r=>r+'+count');for(const m of MIX){const r=m.split('+')[0];RULE[m]={t:RULE[r].t+'. If not, hit as few as you can',f:(a,b)=>RULE[r].f(a,b)||RULE.count.f(a,b)};}
export const does=(r,d)=>RULE[r].f(d.a,d.b)>0;// if they don't care, they leave it
// what might be on the line. [picture, one, lots]
export const STUFF=[['basket','picnic','picnics'],['birthday-cake','birthday cake','birthday cakes'],['tent','tent','tents'],['bicycle','bike','bikes'],['piano','',''],['teddy-bear','teddy','teddies'],['guitar','guitar','guitars'],['socks','pair of clean socks','pairs of clean socks'],['kite','kite','kites'],['pie','pie','pies'],['sunflower','sunflower','sunflowers'],['bathtub','bath','baths'],['chair','chair','chairs'],['crown','crown','crowns'],['umbrella','umbrella','umbrellas'],['top-hat','top hat','top hats'],['scarf','scarf','scarves'],['bed','bed','beds'],['pumpkin','',''],['trophy','trophy','trophies'],['sandwich','sandwich','sandwiches'],['drum','drum','drums'],['balloon','balloon','balloons'],['snail','snail','snails']].filter(s=>s[1]);
export const SAY={p:n=>n>1?'You promised to look after these':'You promised to look after this',y:n=>n>1?'These are yours':'This one’s yours',l:()=>'It’s the only thing they’ve got',h:()=>'They got it last time'},NUM=['Nothing','One','Two','Three','Four','Five','Six','Seven'];
export const name=s=>s.n?`${NUM[s.n]} ${STUFF[s.w][s.n>1?2:1]}`:'Nothing at all';
const L=(name,g,k,pool,ev,n)=>({name,g,k,pool,ev,n}),C=['count','hands'],P=[...C,'prom'],M=[...P,'mine'],W=[...M,'weak'],H=[...W,'turn'],A=[...H,'always'];
export const TOWN=['Custard Lane','The seafront','Market Street','The old town','Up the hill','The night tram','The end of the line'];
// how many are watching, which rules they might have, how many you get to see first, how many trams
export const LV=[
 L('The brakes have gone',0,1,C,1,4),L('Two of them',0,2,[...C,'always'],2,5),L('He just likes the lever',0,1,[...C,'always'],1,5),L('Mind the picnic',0,2,[...C,'always'],2,6),
 L('You did promise',1,1,P,2,5),L('Low tide',1,2,P,2,6),L('A promise is a promise',1,2,[...P,'always'],2,6),L('Sand in the wheels',1,2,[...P,'always'],2,7),
 L('That one’s yours',2,1,M,2,6),L('Everybody’s got a bike',2,2,M,2,6),L('Fish on Fridays',2,2,[...M,'always'],2,7),L('Whose hat is this?',2,3,M,3,7),
 L('The only one she’s got',3,1,W,2,6),L('Cobbles',3,2,W,3,7),L('Six pies and a teddy',3,2,W,3,7),L('Nobody’s looking',3,3,W,3,8),
 L('Not him again',4,1,H,3,7),L('Taking turns',4,2,H,3,7),L('It’s all downhill',4,2,A,3,8),L('Three opinions',4,3,H,3,8),
 L('One thing first',5,1,[...C,...MIX],3,7),L('Last tram home',5,2,[...C,'prom','prom+count','mine','mine+count'],3,8),L('In the dark',5,2,[...C,...TAGR,...MIX],4,8),L('Who’s that at the back?',5,3,[...C,'weak','weak+count','turn','turn+count'],4,8),
 L('All change',6,2,[...A,...MIX],4,8),L('The whole council',6,3,[...H,'prom+count'],4,9),L('It’s never simple',6,3,[...C,...TAGR,...MIX],4,9),L('Would you pull it?',6,3,[...A,...MIX],4,10)];
// the things the rules in a level could care about
const tagsOf=pool=>[...new Set(pool.flatMap(r=>r.split('+')).filter(r=>TOF[r]).map(r=>TOF[r]))];
const mk=(R,tags,used,empty)=>{const side=(n,t)=>{let w,z=0;do w=Math.floor(R()*STUFF.length);while(used.includes(w)&&z++<40);used.push(w);while(used.length>6)used.shift();return{n,w,t:n?t:''};};let na=1+Math.floor(R()*5),nb=empty&&R()<.22?0:1+Math.floor(R()*5);let ta='',tb='';if(tags.length&&R()<.8){const t=()=>tags[Math.floor(R()*tags.length)];const q=R();if(q<.45)ta=t();else if(q<.75)tb=t();else{ta=t();tb=t();if(ta===tb)tb='';}}if(ta==='l')na=1;if(tb==='l'&&nb)nb=1;if(!nb)tb='';return{a:side(na,ta),b:side(nb,tb)};};
export const key=d=>[d.a.n,d.a.t,d.b.n,d.b.t].join();
// which rules still fit what somebody's done
export const fits=(pool,see)=>pool.filter(r=>see.every(([d,v])=>does(r,d)===v));
// lay out a whole line: who's watching, and a tram for every round. you're only ever asked what you could have worked out
export function plan(def,seed){for(let z=0;z<400;z++){const R=rng(seed*7919+z*104729+11),pool=def.pool,tags=tagsOf(pool),r=[];const bag=[...pool];while(r.length<def.k){const i=Math.floor(R()*bag.length);r.push(bag.splice(i,1)[0]);}
  if(def.g===0&&def.k===1&&def.pool.length===2&&z<20)r[0]='count';
  const D=[],K=new Set(),used=[];let left=r.map(()=>pool.slice()),bad=0;
  for(let q=0;q<def.n;q++){let best=null,bs=-1;for(let c=0;c<70;c++){const u=used.slice(),d=mk(R,tags,u,1);if(K.has(key(d)))continue;let s=R()*.6;if(q<def.ev){// show the tram that tells you most
     for(let i=0;i<r.length;i++){const v=does(r[i],d);s+=(left[i].length-left[i].filter(p=>does(p,d)===v).length)*2;}}
    else{let ok=true;for(let i=0;i<r.length;i++){const v=does(r[i],d);if(!left[i].every(p=>does(p,d)===v)){ok=false;break;}if(v!==does('count',d))s+=1.2;}if(!ok)continue;if(D.slice(-2).every(o=>does(r[0],o)===does(r[0],d)))s-=1.5;}
    if(s>bs){bs=s;best=[d,u];}}
   if(!best){bad=1;break;}const[d,u]=best;used.splice(0,99,...u);K.add(key(d));D.push(d);r.forEach((x,i)=>{const v=does(x,d);left[i]=left[i].filter(p=>does(p,d)===v);});}
  if(bad||left.some(l=>l.length!==1))continue;// after the ones you're shown there's only one rule left that fits
  // both answers have to come up, or it's not much of a question
  const Q=D.slice(def.ev),y=r.map(x=>Q.filter(d=>does(x,d)).length);if(r.some((x,i)=>x!=='always'&&(y[i]===0&&!(def.n-def.ev<3)||y[i]===Q.length)))continue;
  return{r,D,z};}return null;}
export const okPlan=p=>p&&p.D.length;
// four things it might be, one of them right
export const quiz=(def,r,seed,i)=>{const R=rng(seed*31+i*7+3),o=def.pool.filter(p=>p!==r);while(o.length>3)o.splice(Math.floor(R()*o.length),1);o.push(r);for(let k=o.length-1;k>0;k--){const j=Math.floor(R()*(k+1));[o[k],o[j]]=[o[j],o[k]];}return o;};
// which of these you've been going by yourself. says nothing about what kind of person you are
export function yours(log){const T=log.length;if(T<8)return null;const s=ALONE.filter(r=>r!=='always').map(r=>{const L=log.filter(q=>RULE[r].f(q.d.a,q.d.b)!==0);return{r,n:L.filter(q=>does(r,q.d)===!!q.v).length,of:L.length};}).filter(q=>q.of>=4).sort((a,b)=>b.n/b.of-a.n/a.of||b.of-a.of);if(!s.length)return null;const b=s[0],odd=log.filter(q=>RULE[b.r].f(q.d.a,q.d.b)!==0&&does(b.r,q.d)!==!!q.v);return{...b,odd:odd[odd.length-1]||null,T};}
