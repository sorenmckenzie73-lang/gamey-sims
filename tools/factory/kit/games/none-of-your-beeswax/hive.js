// The rules. A honeycomb with an edge each. You want a row of honey from the left side to the right. They want one from the top to the bottom.
// One of you always gets there: when a honeycomb's full, exactly one side has joined up. So it can't be a draw.
import{make,rng,shuf,TK}from'./ask.js';const{min,max,floor,round,abs}=Math;
export const BEE=[
 {n:'Dozer',w:'He’s only just got up.',c:0x8a5cf6,good:['food'],bad:['flags','capitals'],hat:'cap'},
 {n:'Mabel',w:'She runs the kitchen, and she’s got opinions.',c:0xff4f9a,good:['food','things'],bad:['size'],hat:'pin'},
 {n:'Flash Kev',w:'He says it’s real gold.',c:0x18b46a,good:['things'],bad:['words'],hat:'shades'},
 {n:'Auntie Mist',w:'You can never quite see what she’s up to.',c:0x18a8d8,good:['animals','words'],bad:['things'],hat:'scarf'},
 {n:'Big Keith',w:'He waxed all this himself.',c:0xe8402a,good:['size','things'],bad:['capitals'],hat:'hard'},
 {n:'Professor Drone',w:'He goes on a bit.',c:0x3a62f0,good:['know','capitals'],bad:['food'],hat:'board'},
 {n:'The Queen',w:'It’s her hive. She’d like it back.',c:0xc02ad8,good:['flags','capitals','animals','size'],bad:['things'],hat:'crown'}];
// c r: across and down   p: how often they're right   m: how well they choose   T: seconds   e: how hard   par: goes for the third star
// g gold cells  f foggy cells  w waxed shut  o the Goose is about  h hurry
const d=(name,c,r,p,m,T,e,tw,par)=>({name,c,r,p,m,T,e,tw,par});
export const LV=[
 d('Three across',3,4,.45,.1,24,0,'',4),d('Good morning, Dozer',4,4,.5,.2,24,0,'',5),d('Mind the gap',4,4,.55,.3,22,0,'',5),d('He’s awake now',4,5,.6,.45,22,0,'',5),
 d('Mabel’s kitchen',4,4,.55,.4,22,0,'',5),d('A bigger hive',5,5,.55,.4,22,0,'',6),d('Too many cooks',5,5,.6,.5,20,0,'',6),d('She’s got a spoon',5,4,.6,.45,20,0,'',6),
 d('Is that real gold?',4,5,.55,.5,20,0,'g',5),d('Go again',5,5,.58,.5,20,0,'g',7),d('All that glitters',5,5,.62,.6,20,1,'g',6),d('Kev’s got a system',5,5,.66,.7,20,1,'g',7),
 d('A bit foggy',4,4,.6,.6,20,1,'f',5),d('What’s in that one?',5,5,.6,.6,20,1,'f',6),d('Can’t see a thing',5,5,.64,.65,18,1,'f',6),d('Fog and gold',5,5,.66,.7,18,1,'fg',7),
 d('Waxed shut',4,4,.6,.6,20,1,'w',6),d('Two goes to get in',5,5,.6,.65,20,1,'w',7),d('Keith’s best work',5,5,.64,.7,18,1,'w',7),d('Wax and gold',5,5,.66,.75,18,1,'wg',8),
 d('Something’s eating it',5,5,.6,.6,20,1,'o',8),d('Shoo',5,5,.62,.7,20,1,'o',8),d('The long lecture',6,5,.64,.7,18,1,'o',9),d('Quick, before he explains it',5,5,.62,.75,11,1,'h',6),
 d('The throne room',5,5,.68,.8,18,1,'',7),d('She’s brought the fog',6,5,.66,.8,18,1,'fw',9),d('The Goose is her guest',5,5,.68,.85,18,1,'og',8),d('None of your beeswax',6,6,.7,.9,18,1,'fgwo',11)];
export const CH=['Dozer','Mabel’s kitchen','Flash Kev','Auntie Mist','Big Keith','Professor Drone','The Queen'],CHN=['Join the left side to the right with your honey. Dozer’s going from the top to the bottom.','Mabel’s good at food. Look at what she’s hopeless at, and block her with that.','Get a gold cell right and you go again. So does Kev.','You can’t see what’s in the foggy ones until you’ve picked them.','Some cells are waxed shut. One right answer cracks the wax. The next one gets the cell.','The Goose has got in. He tells you what he’s eating next. Pick that cell and get it right, and he’ll clear off.','It’s her hive, and she knows nearly everything.'];
export const near=(D,i)=>{const r=floor(i/D.c),c=i%D.c,o=r&1?[[0,-1],[0,1],[-1,0],[-1,1],[1,0],[1,1]]:[[0,-1],[0,1],[-1,-1],[-1,0],[1,-1],[1,0]],L=[];for(const[a,b]of o){const y=r+a,x=c+b;if(y>=0&&y<D.r&&x>=0&&x<D.c)L.push(y*D.c+x);}return L;};
const edge=(D,who,far)=>{const L=[];for(let i=0;i<D.c*D.r;i++){const r=floor(i/D.c),c=i%D.c;if(who===1?c===(far?D.c-1:0):r===(far?D.r-1:0))L.push(i);}return L;};
// how many more cells it'd take to get to each one from a side
export function reach(S,who,far){const D=S.def,N=D.c*D.r,d=Array(N).fill(99),cost=i=>S.own[i]===who?0:S.own[i]?99:1+(S.wax[i]?1:0),Q=[];for(const i of edge(D,who,far)){const k=cost(i);if(k<99){d[i]=k;Q.push(i);}}while(Q.length){Q.sort((a,b)=>d[a]-d[b]);const i=Q.shift();for(const j of near(D,i)){const k=cost(j);if(k<99&&d[i]+k<d[j]){d[j]=d[i]+k;Q.push(j);}}}return{d,cost};}
export const togo=(S,who)=>{const{d}=reach(S,who,0);return min(...edge(S.def,who,1).map(i=>d[i]));};
export function path(S,who){const A=reach(S,who,0),e=edge(S.def,who,1).filter(i=>A.d[i]===0);if(!e.length)return[];const seen=new Map([[e[0],-1]]),Q=[e[0]],st=new Set(edge(S.def,who,0));while(Q.length){const i=Q.shift();if(st.has(i)){const P=[];for(let k=i;k!==-1;k=seen.get(k))P.push(k);return P;}for(const j of near(S.def,i))if(S.own[j]===who&&!seen.has(j)){seen.set(j,i);Q.push(j);}}return[];}
const go=(S,ph)=>{S.ph=ph;S.t=0;S.ev.push({k:ph});};
export function fresh(def,seed,o={}){const N=def.c*def.r,r=rng(seed*7919+11),tp=[];let bag=[];for(let i=0;i<N;i++){if(!bag.length)bag=shuf(r,TK);const L=near(def,i).filter(j=>j<i).map(j=>tp[j]);let k=bag.findIndex(t=>!L.includes(t));if(k<0)k=0;tp.push(bag.splice(k,1)[0]);}
 const S={def,seed,o,ph:'open',t:0,ev:[],own:Array(N).fill(0),wax:Array(N).fill(0),gold:Array(N).fill(0),fog:Array(N).fill(0),tp,at:0,goes:0,miss:0,pin:0,score:0,had:[],g:-1,gw:1,q:null,c:-1,cut:-1,pk:-1,bee:o.bee??0,win:0};
 const all=shuf(r,tp.map((_,i)=>i)),k=N/25;let z=0;const put=(a,n)=>{for(let i=0;i<n;i++)S[a][all[z++%N]]=1;};if(def.tw.includes('g'))put('gold',round(4*k));if(def.tw.includes('w'))put('wax',round(6*k));if(def.tw.includes('f'))put('fog',round(13*k));return S;}
export const odds=(S,k)=>{const B=BEE[S.bee];return max(.12,min(.95,S.def.p+(B.good.includes(k)?.18:0)-(B.bad.includes(k)?.3:0)));};
// which cell's worth having: on their own shortest way through, and on the other one's
export function best(S,who,m,r){const A=[reach(S,who,0),reach(S,who,1)],Z=[reach(S,3-who,0),reach(S,3-who,1)];let b=-1,bs=1e9;S.own.forEach((v,i)=>{if(v)return;const k=1+(S.wax[i]?1:0),me=A[0].d[i]+A[1].d[i]-k,it=Z[0].d[i]+Z[1].d[i]-k;const s=me+it*.9-(S.gold[i]?.5:0)-(who===2?(odds(S,S.tp[i])-.5)*1.2:0)+(r()-.5)*(1-m)*7+r()*.05+abs(floor(i/S.def.c)-(S.def.r-1)/2)*.06;if(s<bs){bs=s;b=i;}});return b;}
const ask=(S,c)=>{S.c=c;S.q=make(S.seed*131+S.at*977+5,S.tp[c],S.def.e,S.had.slice(-60));S.had.push(S.q.id);S.at++;S.pk=S.cut=-1;S.fog[c]=0;};
export const canPick=(S,c)=>S.ph==='pick'&&c>=0&&c<S.own.length&&(!S.own[c]||c===S.g&&S.own[c]===1);
export function choose(S,c){if(!canPick(S,c))return false;ask(S,c);S.who=1;S.goes++;go(S,'ask');return true;}
export const left=S=>S.ph==='steal'?max(7,S.def.T*.5):S.def.T;
function got(S,who){const c=S.c;if(S.own[c]===1&&c===S.g){S.g=-1;S.gw=2;S.ev.push({k:'shoo',c});return'shoo';}if(S.wax[c]){S.wax[c]=0;S.ev.push({k:'crack',c,who});return'crack';}S.own[c]=who;S.ev.push({k:'take',c,who});return'take';}
export function answer(S,i){if(S.ph!=='ask'&&S.ph!=='steal'||i===S.cut&&i>=0||i>=S.q.o.length)return false;const st=S.ph==='steal',ok=i===S.q.a;S.pk=i;S.late=i<0;const u=max(0,1-S.t/left(S));S.gain=0;let how='';if(ok){S.gain=(st?40:50)+round(30*u)+(S.gold[S.c]?20:0);S.score+=S.gain;how=got(S,1);if(st)S.pin++;}else if(!st)S.miss++;S.res={ok,st,how,by:1};S.ev.push({k:ok?'yes':'no',st});go(S,'told');return true;}
const over=S=>{for(const w of[1,2])if(!togo(S,w)){S.win=w;S.way=path(S,w);go(S,'over');return true;}return false;};
const turn=S=>{if(S.def.tw.includes('o')&&S.at<60){if(S.g>=0&&S.own[S.g]){const c=S.g;S.own[c]=0;S.fog[c]=0;S.g=-1;S.gw=1;S.tp[c]=TK[(TK.indexOf(S.tp[c])+3)%TK.length];S.ev.push({k:'eat',c});}else if(--S.gw<=0){const L=S.own.map((v,i)=>v?i:-1).filter(i=>i>=0);if(L.length>2){S.g=L[floor(rng(S.seed+S.at*13)()*L.length)];S.ev.push({k:'sit',c:S.g});}}}go(S,'pick');};
const theirs=S=>{const r=rng(S.seed*17+S.at*53+7);r();ask(S,best(S,2,S.def.m,r));S.who=2;S.ok2=r()<odds(S,S.q.k);const L=S.q.o.map((_,i)=>i).filter(i=>i!==S.q.a);S.wr=L[floor(r()*L.length)];S.think=2.4+r()*1.2;go(S,'bee');};
export function next(S){if(S.ph!=='told')return;if(over(S))return;const R=S.res,again=R.ok&&!R.st&&R.how==='take'&&S.gold[S.c];if(R.by===1&&!R.st)return again?go(S,'pick'):theirs(S);if(R.by===2&&again)return theirs(S);turn(S);}
export function step(S,dt,hold){if(!hold)S.t+=dt;switch(S.ph){case'open':if(S.t>1.6)go(S,'pick');break;case'ask':case'steal':if(S.t>=left(S))answer(S,-1);break;
 case'bee':if(S.t>S.think){if(S.ok2){S.pk=S.q.a;const how=got(S,2);S.res={ok:1,by:2,how};S.gain=0;S.ev.push({k:'his'});go(S,'told');}else{S.cut=S.wr;S.ev.push({k:'fluff'});go(S,'steal');}}break;
 case'told':if(S.res.by===2?S.t>1.9:S.res.ok&&S.t>1.5||S.t>9)next(S);break;}}
export const won=S=>S.win===1;
export function bot(S,m,s){if(S.ph==='told'&&S.t>1.2)return next(S);const r=rng(S.seed*3+S.at*71+(S.ph==='pick'?1:S.ph==='ask'?2:3)+(m.seed||0)*911);r();if(S.ph==='pick'&&S.t>.6+(1-s)*1.5){if(S.g>=0&&S.own[S.g]===1&&r()<s*.6)return choose(S,S.g);return choose(S,best(S,1,s,r));}
 if((S.ph==='ask'||S.ph==='steal')&&S.t>1.5+(1-s)*3){if(r()<.32+.68*s)return answer(S,S.q.a);const L=S.q.o.map((_,i)=>i).filter(i=>i!==S.q.a&&i!==S.cut);return answer(S,L[floor(r()*L.length)]);}}
export function sim(def,seed,s=1,o={}){const S=fresh(def,seed,o);let n=0;while(S.ph!=='over'&&n++<60000){bot(S,{seed},s);step(S,.05);S.ev.length=0;}S.steps=n;return S;}
