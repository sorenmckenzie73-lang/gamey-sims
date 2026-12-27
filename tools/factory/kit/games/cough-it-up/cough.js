// The rules. A sign's had letters eaten off it. They come back up one at a time, and you say where each one goes.
// The board's measured in letters: one letter wide, one letter high, with the middle at nought.
import{ALL,BY}from'./words.js';const{min,max,floor,abs,sin,hypot,ceil}=Math;
export const rng=s=>{let a=Math.imul(s|0,2654435761)>>>0;return()=>{a=a+0x6d2b79f5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296;};};
const shuf=(r,a)=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=floor(r()*(i+1));[a[i],a[j]]=[a[j],a[i]];}return a;};
const d=(name,k,lo,hi,n,T,tw='')=>({name,k:k.split(' '),lo,hi,n,T,tw,need:ceil(n*.75)});
// k: what sort of words. lo hi: how many he's eaten. T: seconds each
// x: he's had some spare vowels  m: the rails slide  b: the letters bob about  f: the holes open and shut  g: he's eaten the gaps between words too  r: it's back to front  c: he'll eat anything, not just vowels
export const LV=[
 d('A quick snack','animals',2,3,5,60),d('Something to eat','food',3,4,6,60),d('Round the house','things',3,4,6,60),d('Up in space','space',2,4,6,60),
 d('Bigger mouthfuls','animals food',4,6,6,65),d('What do they do?','jobs',3,5,7,65),d('Countries','countries',2,4,7,65),d('Your own body','body',2,5,7,60),
 d('He’d already had one','animals things',3,4,6,65,'x'),d('Spares','food play',3,5,7,65,'x'),d('Capital letters','capitals',2,4,7,65,'x'),d('Out of doors','nature',3,5,7,65,'x'),
 d('It’s come loose','things jobs',3,4,6,65,'m'),d('Bobbing about','music food',3,5,7,65,'b'),d('Open and shut','animals nature',3,5,7,70,'f'),d('Off the rails','countries',3,5,7,70,'mb'),
 d('He’s eaten the gaps','sayings',4,7,6,85,'g'),d('No room to breathe','sayings',5,8,6,90,'g'),d('Three words or more','sayings',6,10,7,95),d('Gaps and spares','sayings',4,8,6,95,'gx'),
 d('He’ll eat anything','animals food',3,5,7,75,'c'),d('Not just vowels','countries things',3,5,7,75,'c'),d('Capitals, half eaten','capitals',3,5,7,75,'c'),d('Anything that moves','jobs music',3,5,7,80,'cm'),
 d('Back to front','animals food',3,5,7,75,'r'),d('The wrong way round town','capitals countries',3,5,7,80,'rm'),d('Shutters and spares','things nature play',3,6,7,80,'fx'),d('The whole sign','animals food things space jobs play music body nature sayings countries capitals',3,9,10,85,'?')];
LV.forEach((l,i)=>{if(i<16){l.n++;l.need=ceil(l.n*.8);}});
export const CH=['Off his food','Bigger mouthfuls','Too many vowels','It won’t keep still','Whole sayings','He’ll eat anything','Everything on the sign'],CHN=['The Goose has eaten the vowels off the picture house sign. They’ll come back up. Tell him where each one goes.','Longer words, so there’s more in him.','He’d been eating before he got here. Some of what comes up isn’t for this sign.','The rails have come loose, and there are shutters on some of the holes. Aim for where it’s going to be.','Well-known sayings. On some of them he’s eaten the gaps between the words.','It isn’t only vowels any more. Any letter could be in there.','Back to front, shutters, spares. Good luck.'];
const PC=new Map();export const POOL=D=>PC.get(D.name)||(PC.set(D.name,ALL.filter(w=>D.k.includes(w.k)&&w.v>=D.lo&&w.v<=D.hi)),PC.get(D.name));
export const fresh=(def,seed,o={})=>({def,seed,o,cols:o.cols||14,i:0,ph:'open',t:0,ev:[],J:null,score:0,ok:0,lost:0,miss:0,had:[]});
const go=(S,ph)=>{S.ph=ph;S.t=0;S.ev.push({k:ph});};
// set the letters out in rows
export function rows(J,cols){const a=J.tw.includes('r')?[...J.a].reverse().join(''):J.a,nog=J.tw.includes('g');let L=[];if(nog){const s=a.replace(/ /g,''),n=ceil(s.length/cols),k=ceil(s.length/n);for(let i=0;i<s.length;i+=k)L.push(s.slice(i,i+k));}else{let c='';for(const w of a.split(' ')){if(c&&(c+' '+w).length>cols){L.push(c);c=w;}else c=c?c+' '+w:w;}L.push(c);}
 const T=[];let q=0;L.forEach((s,r)=>[...s].forEach((c,i)=>{if(c===' ')return;const g=J.eat.has(q);T.push({c,r,i:q,x:i-(s.length-1)/2,y:(L.length-1)/2-r,gap:g,got:g&&J.done.has(q)});q++;}));J.rows=L.length;J.wide=max(...L.map(s=>s.length));return T;}
export const RH=1.28;
export const off=(J,t,e)=>[(J.tw.includes('m')?1.15*sin(e*.75+t.r*2.4):0)+(J.tw.includes('b')?.1*sin(e*1.4+t.i*1.3):0),(J.tw.includes('b')?.3*sin(e*1.9+t.i*1.7):0)];
export const open=(J,t,e)=>!J.tw.includes('f')||((e+t.i*.83)%2.9)<1.9;
export const spot=(S,t,e=S.J.e)=>{const o=off(S.J,t,e);return[t.x+o[0],t.y*RH+o[1]];};
export function deal(S){const D=S.def,r=rng(S.seed*7919+S.i*131+3),e=D.lives,P0=POOL(D),P=P0.filter(w=>!S.had.slice(e?-min(150,P0.length-9):0).includes(w.id)&&(!e||w.v<=3+S.i/4));let best=null,bw=-1;for(const w of P){const q=r()*(S.o.miss?.[w.id]?1.8:1)*(S.o.seen?.[w.id]?1:1.4);if(q>bw){bw=q;best=w;}}if(S.force&&BY[S.force])best=BY[S.force];S.force=null;
 const r2=rng(S.seed*31+S.i*977+best.i),tw=D.tw==='?'?['','x','m','c','g','r','f','cx','b','mx','rx','g'][S.i%12]:e?['','','x','','m','','c','b','','r','f','g'][S.i%12]:D.tw;const letters=[...best.a].filter(c=>c!==' '),n=letters.length,ix=[];const disp=tw.includes('r')?letters.slice().reverse():letters;
 if(tw.includes('c')){const c=shuf(r2,disp.map((_,i)=>i).filter(i=>/[A-Z]/.test(disp[i])));ix.push(...c.slice(0,min(n-2,max(3,min(7,floor(n*.5))))));}else disp.forEach((c,i)=>'AEIOU'.includes(c)&&ix.push(i));
 let belly=ix.map(i=>disp[i]);if(tw.includes('x'))for(let i=0;i<2+(best.v>5?1:0);i++)belly.push('AEIOU'[floor(r2()*5)]);belly=shuf(r2,belly);return{id:best.id,a:best.a,q:best.q,k:best.k,p:best.p,tw,eat:new Set(ix),done:new Set(),belly,T:e?max(20,65-S.i*1.2):D.T,try:0,e:0,fly:null};}
export function begin(S){S.J=deal(S);S.had.push(S.J.id);S.tiles=rows(S.J,S.cols);S.res=null;S.gain=0;go(S,'job');}
export const shape=(S,c)=>{S.cols=c;if(S.J)S.tiles=rows(S.J,c);};
export const FLY=.5;
// spit the one in his mouth at a place on the sign
export function fire(S,x,y){const J=S.J;if(S.ph!=='job'||J.fly||!J.belly.length)return false;J.fly={c:J.belly.shift(),x,y,t:0};S.ev.push({k:'fire',c:J.fly.c});return true;}
export function swap(S){const J=S.J;if(S.ph!=='job'||J.fly||J.belly.length<2)return false;const a=J.belly[0];let n=0;do{J.belly.push(J.belly.shift());n++;}while(J.belly[0]===a&&n<J.belly.length);S.t+=.8;S.ev.push({k:'swap'});return true;}
export const left=S=>S.tiles.filter(t=>t.gap&&!t.got);
function lands(S){const J=S.J,f=J.fly;J.fly=null;let b=null,bd=.78;for(const t of S.tiles){const p=spot(S,t),q=hypot(p[0]-f.x,(p[1]-f.y)*.85);if(q<bd&&(t.gap&&!t.got||q<.5)){if(b&&b.gap&&!b.got&&!(t.gap&&!t.got))continue;bd=q;b=t;}}
 if(!b||!b.gap||b.got){J.belly.push(f.c);S.ev.push({k:'nothing',f});return;}if(!open(J,b,J.e)){J.belly.unshift(f.c);S.ev.push({k:'shut',f,t:b});return;}
 if(b.c!==f.c){J.try++;S.miss++;J.belly.push(f.c);S.ev.push({k:'wrong',f,t:b});if(J.try>=3||S.def.lives&&J.try>=2)return lose(S,'tries');return;}
 J.done.add(b.i);b.got=true;S.ev.push({k:'in',f,t:b,n:J.done.size});if(!left(S).length){const u=max(0,1-S.t/J.T);S.gain=60+J.eat.size*10+Math.round(60*u)-J.try*20;S.score+=S.gain;S.ok++;S.res=1;go(S,'done');}}
function lose(S,w){S.lost++;S.res=0;S.why=w;go(S,'done');}
export function next(S){if(S.ph!=='done')return;S.i++;if(S.def.lives?S.lost>=S.def.lives:S.i>=S.def.n)return go(S,'over');begin(S);}
export function step(S,dt,hold){if(!hold)S.t+=dt;const J=S.J;if(J)J.e+=dt;if(S.ph==='open'){if(S.t>1.7)begin(S);}else if(S.ph==='job'){if(J.fly){J.fly.t+=dt;if(J.fly.t>=FLY)lands(S);}else if(S.t>=J.T)lose(S,'time');}}
export const won=S=>S.ok>=S.def.need;
// where to aim so it gets there when the hole does
export const lead=(S,t)=>spot(S,t,S.J.e+FLY);
export function bot(S,m,s){if(S.ph==='done'&&S.t>1.5)return next(S);if(S.ph!=='job'||S.J.fly)return;const J=S.J;if(S.t<(J.last||1)+0)return;const r=rng(S.seed*3+S.i*71+floor(S.t*20)*7+(m.seed||0)*911);r();const L=left(S),c=J.belly[0],G=L.filter(t=>t.c===c);J.last=S.t+.5+(1-s)*3.4;const kn=(J.kn??=rng(S.seed*5+S.i*37+1)()<.15+.85*s);if(kn||r()<.35+.3*s){if(!G.length)return swap(S);const t=G.find(t=>open(J,t,J.e+FLY));if(!t){J.last=S.t+.2;return;}return fire(S,...lead(S,t));}const t=L[floor(r()*L.length)];return fire(S,...lead(S,t));}
export function sim(def,seed,s=1,o={}){const S=fresh(def,seed,o);let n=0;while(S.ph!=='over'&&n++<90000){if(s>=0)bot(S,{seed},s);step(S,.05);if(o.log)for(const e of S.ev)o.log(S,e);S.ev.length=0;}S.steps=n;return S;}
