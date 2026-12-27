// The rules. There's a parcel. It says where it's going, one way or another. Find it on the globe and drop it. Three goes for each.
import{C,BY,LB,at,far,mid,way,km,wide,wrap}from'./geo.js';import{F}from'../flags-in-the-wash/flags.js';
const{min,max,floor,round,abs,cos,PI}=Math;
export const rng=s=>{let a=Math.imul(s|0,2654435761)>>>0;return()=>{a=a+0x6d2b79f5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296;};};
// who touches who. Only used as a clue when it can't be anywhere else
const NK=c=>[...c.nb].sort().join(),NN={};for(const c of C)NN[NK(c)]=(NN[NK(c)]||0)+1;
export const CAN={n:()=>true,c:c=>!!c.c&&c.c!==c.n&&!c.n.includes(c.c)&&!c.c.includes(c.n.replace(/^the /,'')),f:c=>!!F[c.i],b:c=>!c.odd&&c.nb.length>0&&NN[NK(c)]===1&&c.nb.length<=9&&c.i!=='fr'&&c.i!=='nl'&&c.i!=='dk',s:c=>c.t<3&&wide(c.i)>2.5||['it','gr','kr','bg','np'].includes(c.i)};
const BIG='ru ca us cn br au in ar kz dz cd sa mx id mn ly',ISL='jp mg nz cu lk ie is gb ph id pg jm fj au tt bs';
const d=(name,pool,n,kinds,T,tw='',view=0)=>({name,pool,n,kinds,T,tw,view,need:Math.ceil(n*.8)});
// pool: whereabouts, and how hard to find (1 easy, 4 a speck), or a list. kinds: n name, f flag, c capital, b who's next door, s its shape
// tw: w wind  c cloudy  s the world won't keep still  l nobody's drawn the borders  u the wrong way up
export const LV=[
 d('The big ones',BIG,6,'n',40),d('Over the Americas','na sa|1',7,'n',36,'',[-75,5]),d('Down through Africa','af|1',7,'n',34,'',[20,3]),d('Round Europe','eu|1',7,'n',34,'',[12,50]),
 d('Across Asia','as|12',8,'n',34,'',[90,28]),d('Africa again','af|2',8,'n',34,'',[18,5]),d('The middle of Europe','eu|23',8,'n',34,'',[18,48]),d('Islands only',ISL,8,'n',34),
 d('Flags of Europe','eu|123',8,'f',36,'',[14,50]),d('Flags of Africa','af|123',8,'f',36,'',[15,5]),d('Flags over the water','na sa ca as|12',8,'f',36),d('Any flag at all','*|123',9,'f',36),
 d('Paris and friends','eu|12',8,'c',34,'',[14,50]),d('A desk in Asia','as xx|12',8,'c',34,'',[85,30]),d('Quito, please','na sa ca|12',8,'c',34,'',[-75,5]),d('Capital letters','af|12',8,'c',34,'',[18,3]),
 d('Next door to who?','eu|123',8,'b',44,'',[14,50]),d('Only the shape','*|1',8,'s',36),d('Lots of neighbours','af as|123',8,'b',46,'',[45,15]),d('Shapes and shadows','*|12',9,'s',36),
 d('It’s blowy','*|1',8,'nf',36,'w'),d('Can’t see a thing','*|12',8,'nc',38,'c'),d('It won’t keep still','*|12',8,'nf',36,'s'),d('Nobody drew the lines','*|1',8,'nc',36,'l'),
 d('The wrong way up','*|1',8,'nf',42,'u'),d('Specks','*|4',8,'nc',46),d('Upside down in the wind','*|12',9,'nfs',44,'uw'),d('The whole world','*|1234',12,'nfcbs',44,'?')];
export const CH=['Learning the round','A proper round','Just a flag','Just a capital','Labels the Goose wrote','Bad weather','The last sack'],CHN=['Read the label, find the place, drop the parcel. You get three goes at each.','Smaller places now, and more of them.','Nobody’s written the country on. There’s only a flag.','These ones only say the capital.','The Goose has written these. He’s told you who lives next door, or drawn it.','Wind pushes the parcel as it falls. Clouds get in the way. Aim for where it’s going to land.','Turn the world the other way up and see how much you really know.'];
export const POOL=D=>{let L;if(D.pool.includes('|')){const[a,t]=D.pool.split('|'),r=a.split(' ');L=C.filter(c=>(a==='*'||r.includes(c.r))&&t.includes(c.t));}else L=D.pool.split(' ').map(i=>BY[i]);return L.filter(c=>LB[c.i]&&[...D.kinds].some(k=>CAN[k](c)));};
const PC=new Map(),pool=D=>PC.get(D)||(PC.set(D,POOL(D)),PC.get(D)),KEY=D=>D.kinds;
// o.miss, o.seen: what this player's missed before, and seen before. Those come round first
export function deal(S){const D=S.def,r=rng(S.seed*7919+S.i*131+3),P=pool(D).filter(c=>!S.had.slice(D.lives?-min(60,pool(D).length-6):0).includes(c.i));const e=D.lives,lv=e?min(4,1+floor(S.i/5)):9;let best=null,bw=-1;for(const c of P){if(c.t>lv)continue;const w=r()*(S.o.miss?.[c.i]?1.9:1)*(S.o.seen?.[c.i]?1:1.35);if(w>bw){bw=w;best=c;}}const f=S.force;S.force=null;if(f&&BY[f.id])best=BY[f.id];const K=[...D.kinds].filter(k=>CAN[k](best)),kd=f&&K.includes(f.kd)?f.kd:K[floor(r()*K.length)];const T=D.tw==='?'?['','w','l','u','c','s','uw','l','','wc','u','ls'][S.i%12]:e?['','','','w','','c','l','','u','s'][S.i%10]:D.tw;const a=r()*2*PI,st=1+floor(r()*2.99);return{id:best.i,kd,tw:T,T:e?max(18,38-S.i*.4):D.T,wind:T.includes('w')?{a,st,k:st*(110+60*(4-min(4,best.t)))}:null,cl:floor(r()*1e6)};}
export const fresh=(def,seed,o={})=>({def,seed,o,i:0,ph:'open',t:0,ev:[],J:null,score:0,ok:0,first:0,lost:0,had:[]});
const go=(S,ph)=>{S.ph=ph;S.t=0;S.ev.push({k:ph});};
export function begin(S){S.J={...deal(S),try:0,out:[],used:0};S.had.push(S.J.id);S.res=null;S.gain=0;go(S,'job');}
// where it comes down, once the wind's had it
export const land=(J,x,y)=>{if(!J.wind)return[wrap(x),y];const k=J.wind.k/111.2,ny=max(-89,min(89,y+Math.sin(J.wind.a)*k));return[wrap(x+Math.cos(J.wind.a)*k/max(.2,cos(ny*PI/180))),ny];};
export const slack=id=>max(30,170-wide(id)*60);
export function drop(S,x,y){if(S.ph!=='job')return null;const J=S.J,p=land(J,x,y);S.fly={p,from:[x,y]};go(S,'fly');return p;}
function landed(S){const J=S.J,[x,y]=S.fly.p,on=at(x,y),d=far(J.id,x,y),t=J.id;J.at=[x,y];if(on===t||d<slack(t)&&(!on||on[0]==='-'||!BY[on]||wide(t)<2.4||d<25)){J.near=on!==t;const u=max(0,1-J.used/J.T);S.gain=[100,60,30][J.try]+round(50*u);S.score+=S.gain;S.ok++;if(!J.try)S.first++;S.res=1;J.out.push({p:[x,y],ok:1});return go(S,'done');}
 // somewhere people don't agree about, or that we don't post to: that one doesn't count
 if(on&&!BY[on]){J.out.push({p:[x,y],on,free:1});S.ev.push({k:'free',on});S.ph='job';S.t=J.used;return;}
 J.try++;const L=S.def.lives;const c=mid(t),o={p:[x,y],on,km:d,way:way([x,y],c)};J.out.push(o);S.ev.push({k:'wrong',o});if(J.try>=3||L){S.lost++;S.res=0;S.why='tries';return go(S,'done');}S.ph='job';S.t=J.used;}
export function next(S){if(S.ph!=='done')return;S.i++;if(S.def.lives?S.lost>=S.def.lives:S.i>=S.def.n)return go(S,'over');begin(S);}
export const FLY=.95;
export function step(S,dt){S.t+=dt;switch(S.ph){case'open':if(S.t>1.6)begin(S);break;case'job':S.J.used=S.t;if(S.t>=S.J.T){S.lost++;S.res=0;S.why='time';go(S,'done');}break;case'fly':if(S.t>FLY)landed(S);break;}}
export const won=S=>S.ok>=S.def.need;
// a pretend player. s 0 to 1
export function bot(S,m,s){if(S.ph==='done'&&S.t>1.5)return next(S);if(S.ph!=='job')return;const J=S.J,r=rng(S.seed*3+S.i*71+J.try*13+(m.seed||0)*911+5);r();if(S.t<3+(1-s)*9+J.try*3)return;const kn=r()<.12+.88*s+(J.try?.12:0);let q;if(kn)q=mid(J.id);else{const L=J.out.length?C.filter(c=>LB[c.i]&&km(mid(c.i),mid(J.id))<J.out[J.out.length-1].km*1.5+400):C.filter(c=>LB[c.i]&&c.r===BY[J.id].r);q=mid((L[floor(r()*L.length)]||C[0]).i);}
 if(J.wind&&(kn||s>.5)){const k=J.wind.k/111.2,y=q[1]-Math.sin(J.wind.a)*k;q=[wrap(q[0]-Math.cos(J.wind.a)*k/max(.2,cos(q[1]*PI/180))),y];}
 return drop(S,q[0],q[1]);}
export function sim(def,seed,s=1,o={}){const S=fresh(def,seed,o);let n=0;while(S.ph!=='over'&&n++<60000){if(s>=0)bot(S,{seed},s);step(S,.1);if(o.log)for(const e of S.ev)o.log(S,e);S.ev.length=0;}S.steps=n;return S;}
