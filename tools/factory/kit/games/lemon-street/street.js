// LEMON STREET: who walks past, what they want, and why they didn't buy it.
// Everybody's simple. They stop if the sign's for them, buy if it's what they fancy, and only if they've got the money. If they don't, they'll tell you exactly why, if you ask.
const{floor,min,max}=Math;
export const rng=s=>()=>{s=(s+0x6d2b79f5)|0;let t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296;};
// what you can sell. c is what one costs you to make
export const DRINK=[{k:'lemonade',i:'bubble-tea',t:'Lemonade',c:1},{k:'ice',i:'soft-ice-cream',t:'Lemon ice',c:2},{k:'hot',i:'teapot',t:'Hot lemon',c:1},{k:'cake',i:'birthday-cake',t:'Lemon cake',c:3},{k:'soup',i:'spaghetti',t:'Lemon noodles',c:2},{k:'plain',i:'lemon',t:'Just a lemon',c:1}];
export const SIGN=[{k:'cold',t:'ICE COLD',say:'It says cold. I’m boiling'},{k:'cheap',t:'CHEAP AS CHIPS',say:'I like a bargain'},{k:'posh',t:'REAL LEMONS',say:'I like to know what’s in it'},{k:'fun',t:'IT GOES FIZZ',say:'It goes fizz! It goes FIZZ!'},{k:'home',t:'LIKE GRAN’S',say:'My gran made that'}];
export const SPOT=[{k:'school',t:'By the school',r:2},{k:'park',t:'In the park',r:1},{k:'bus',t:'At the bus stop',r:3},{k:'beach',t:'On the beach',r:4}];
// the kinds of people. where they'll be, how many, what gets their attention, what they'll have, and the most they'll pay
export const FOLK=[{k:'kids',n:'Children',sp:['mouse','rabbit','duck']},{k:'run',n:'Runners',sp:['fox','lion']},{k:'work',n:'Office people',sp:['owl','bear']},{k:'gran',n:'Grans and grandads',sp:['elephant','pig']},{k:'cold',n:'Dog walkers',sp:['cat','frog']}];
export const MAXP=8,MAXM=30;
// a street: who's about today and every day
export function street(def,seed){const R=rng(seed*7919+def.i*131+7),pick=a=>a[floor(R()*a.length)],sh=a=>{const b=a.slice();for(let i=b.length-1;i>0;i--){const j=floor(R()*(i+1));[b[i],b[j]]=[b[j],b[i]];}return b;};
 const D=def.d,G=def.s,P=def.p,F=sh(FOLK.map((_,i)=>i)).slice(0,def.f),used={};const out=F.map((f,q)=>{const like=sh(D).slice(0,def.fussy?1:min(2,D.length-1)),sign=sh(G).slice(0,def.fussy||G.length<3?1:2),at=P.map(()=>0);let left=q===0?10+floor(R()*5):5+floor(R()*5);const main=pick(P.map((_,i)=>i));at[main]=left;if(P.length>1&&R()<.6){const o=pick(P.map((_,i)=>i).filter(i=>i!==main));at[o]=floor(left*.35);}const top=max(...like.map(d=>DRINK[d].c))+1+floor(R()*4);return{f,like,sign,at,top:min(MAXP,top)};});return{F:out,D,G,P};}
// one day. o={d,s,p,price,made}. who came past, what each of them did, and why
export function day(St,o,seed){const R=rng(seed*613+17),L=[];St.F.forEach((g,gi)=>{for(let i=0;i<g.at[o.p];i++)L.push({g:gi,sp:FOLK[g.f].sp[floor(R()*FOLK[g.f].sp.length)]});});for(let i=L.length-1;i>0;i--){const j=floor(R()*(i+1));[L[i],L[j]]=[L[j],L[i]];}
 let left=o.made,sold=0;for(const w of L){const g=St.F[w.g];w.why=!g.sign.includes(o.s)?'sign':!g.like.includes(o.d)?'drink':o.price>g.top?'price':left<=0?'none':'';if(!w.why){left--;sold++;}}const take=sold*o.price,cost=o.made*DRINK[o.d].c,rent=SPOT[St.P[o.p]].r;return{L,sold,left,take,cost,rent,net:take-cost-rent};}
// the best day there is on this street, if you knew everything
export function best(St){let b=null;for(let p=0;p<St.P.length;p++)for(const d of St.D)for(const s of St.G)for(let price=1;price<=MAXP;price++){let n=0;for(const g of St.F)if(g.sign.includes(s)&&g.like.includes(d)&&price<=g.top)n+=g.at[p];n=min(n,MAXM);const net=n*(price-DRINK[d].c)-SPOT[St.P[p]].r;if(!b||net>b.net)b={d,s,p,price,made:n,net};}return b;}
const L=(name,g,f,d,s,p,days,asks,k,o={})=>({name,g,f,d,s,p,days,asks,k,...o});
export const TOWN=['Lemon Street','School gates','The park','Bus station','The seafront','Market day','The high street'];
// f how many kinds of people, d drinks, s signs, p places, days, how many you can ask a day, k how much of the best you need
export const LV=[
 L('One table, one jug',0,1,[0,2],[0,1],[1],4,3,.45),L('Nobody stopped',0,1,[0,1],[0,1,3],[1],5,3,.45),L('Too dear',0,2,[0,2],[1,2],[1],5,3,.5),L('Half a jug left',0,2,[0,1,2],[0,1],[1],5,3,.5),
 L('Home time',1,1,[0,1,3],[1,3],[0,1],5,3,.5),L('They all want fizz',1,2,[0,1,2],[0,3,4],[0,1],6,3,.5),L('Mr Bear’s day off',1,2,[0,1,3],[1,3,4],[0,1],6,3,.52),L('Wet playtime',1,2,[0,2,3],[1,2,3],[0,1],6,3,.54),
 L('Dogs welcome',2,2,[0,1,2],[0,2,4],[0,1],6,3,.54),L('Fun run',2,2,[0,1,2,3],[0,1,3],[1,2],6,3,.54),L('Somebody’s birthday',2,3,[0,1,3],[1,3,4],[0,1],6,3,.55),L('Ducks can’t pay',2,3,[0,1,2,3],[0,2,3],[0,1],7,3,.55),
 L('The 7.42',3,2,[0,2,3],[1,2,4],[1,2],6,3,.55),L('Coats and umbrellas',3,3,[0,2,3,4],[1,2,4],[0,2],7,3,.55),L('The rent’s gone up',3,3,[0,1,2,3],[0,1,2],[0,1,2],7,3,.55),L('Everybody’s late',3,3,[0,2,3,4],[1,2,3,4],[0,1,2],7,3,.55),
 L('Sand in the sugar',4,3,[0,1,2,3],[0,1,2,3],[1,3],7,3,.55),L('Heatwave',4,3,[0,1,3,5],[0,1,2,3],[0,1,3],7,3,.55),L('Donkeys drink free',4,3,[0,1,2,3],[0,2,3,4],[1,2,3],8,3,.56),L('The tide’s in',4,4,[0,1,2,3],[0,1,2,3],[1,2,3],8,3,.56),
 L('One of everything',5,3,[0,1,2,3,4],[0,1,2,3],[0,1,2],7,2,.55),L('Fussy lot',5,3,[0,1,2,3],[0,1,2,3],[0,1,2],8,3,.55,{fussy:1}),L('The other stall',5,4,[0,1,2,3,4],[0,1,2,3,4],[0,1,2],8,3,.55),L('Market forces',5,4,[0,1,2,3,4,5],[0,1,2,3],[0,1,2,3],8,3,.55),
 L('A proper shop',6,4,[0,1,2,3,4],[0,1,2,3,4],[0,1,2,3],8,3,.56),L('The Goose has invested',6,4,[0,1,2,3,4,5],[0,1,2,3,4],[0,1,2,3],8,2,.55),L('Very fussy lot',6,4,[0,1,2,3,4],[0,1,2,3,4],[0,1,2,3],9,3,.55,{fussy:1}),L('Lemon Limited',6,5,[0,1,2,3,4,5],[0,1,2,3,4],[0,1,2,3],9,3,.56)].map((l,i)=>({...l,i}));
export const PURSE=20,FLOOR=8;// Gran won't let you go below eight
export function setup(def,seed){for(let z=0;z<60;z++){const St=street(def,seed+z*1009),b=best(St);if(b.net<8)continue;// something has to be worth finding: the first thing you'd try shouldn't be it
  const t=first(St);if(t.net>b.net*.75&&z<50)continue;const goal=PURSE+Math.round(b.net*def.k*(def.days-1)/5)*5;return{St,best:b,goal};}return null;}
// what most people would open with
export const busy=St=>{const n=St.P.map((_,p)=>St.F.reduce((a,g)=>a+g.at[p],0));return n.indexOf(max(...n));};
export const first=St=>{const o={d:St.D[0],s:St.G[0],p:busy(St),price:2,made:10};return{...o,...day(St,o,1)};};
export const why=(St,w,o)=>{const g=St.F[w.g];return{why:w.why,like:g.like,sign:g.sign,top:g.top};};
