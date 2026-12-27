// The rules. It's the middle of the night and somebody in every window's making a noise. Work out what it is and they'll pack it in.
import{N,IDS,clash}from'./noises.js';const{min,max,floor,abs,round}=Math;
export const rng=s=>{let a=Math.imul(s|0,2654435761)>>>0;return()=>{a=a+0x6d2b79f5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296;};};
export const shuf=(r,a)=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=floor(r()*(i+1));[a[i],a[j]]=[a[j],a[i]];}return a;};
// w what is it   c how many knocks   r which knock   h up or down   t which tune   o what order   n what didn't you hear   2 two at once
export const KD={w:'What is it?',c:'How many?',r:'Which knock?',h:'Up or down?',t:'Which tune?',o:'What order?',n:'What’s missing?',2:'Two at once'};
// q: which kinds, one for each noisy window   T: seconds   e: how hard   m: through the wall   g: the Goose joins in   b: get one wrong and somebody wakes up   k: you only hear it once
const d=(name,c,r,q,T,e,tw='')=>({name,c,r,q,T,e,tw});
export const LV=[
 d('One at a time',2,2,'www',25,0),d('It’s quarter past ten',2,2,'wwww',25,0),d('Who’s that knocking?',3,2,'wwcwc',25,0),d('Everybody on the ground floor',3,2,'wcwwcw',22,0),
 d('Knock knock',2,3,'crwcr',25,0),d('It’s a secret knock',3,2,'rrwcrr',25,0),d('That’s not a secret',3,3,'wrcrwcr',22,1),d('Stop banging',3,3,'crwrcwrc',20,1),
 d('Somebody’s got a piano',2,3,'hwhwh',25,0),d('They only know one tune',3,2,'thwtht',25,0),d('Still practising',3,3,'hthtwtr',22,1),d('Moonlight, badly',3,3,'thtrthtw',20,1),
 d('First, then, after that',3,2,'owoon',30,0),d('What’s not there?',3,2,'nwnonn',30,0),d('In the right order',3,3,'onoonwo',28,1),d('It’s been a long night',3,3,'onctonrh',26,1),
 d('Both of them at once',3,2,'22w22',30,0),d('They’ve met on the stairs',3,3,'2o2n2w2',28,0),d('One wakes another',3,3,'w2wcw2w',25,1,'b'),d('Party next door',3,3,'22onr2t2',25,1,'b'),
 d('Through the wall',3,3,'wwwwww',25,1,'m'),d('With a pillow on your head',3,3,'2wnw2wo',25,1,'m'),d('The Goose has a song',3,3,'wwcwtwo',25,1,'g'),d('Say that once',3,3,'wchtwrw',22,1,'k'),
 d('The whole street',3,3,'w2chronw',22,1,'b'),d('Four in the morning',3,4,'wo2trwcnh',20,2,'m'),d('Goose on the roof',3,4,'2wtronhc2',20,2,'g'),d('What’s that racket?',3,4,'w2orntch2o',18,2,'b')];
export const CH=['The ground floor','Knock knock','The piano upstairs','One after another','Both at once','Through the wall','The whole street'],CHN=['Everybody’s up, and you’re not getting any sleep. Pick a window, have a listen, and work out what it is. They’ll be so embarrassed they’ll stop.','Count the knocks. Or work out which picture’s got the same gaps.','Does it go up or down? Which picture’s the same shape as the tune?','Now they’re taking turns. Remember what came first, or what never came at all.','Two noises on top of each other. Listen for one, then listen again for the other.','It’s muffled, the Goose is singing along, and some of them only do it the once.','Everything, everywhere, all night.'];
export const LIFE=3;
const pic=id=>N[id].p,pick=(r,a)=>a[floor(r()*a.length)],apart=(r,k,no=[])=>{const L=[];for(const i of shuf(r,IDS))if(!no.includes(i)&&L.every(j=>!clash(i,j)))if(L.push(i)===k)break;return L;};
// one of the horns and one of the hens takes too long to get going for the short ones
const v2=(i,v)=>i==='horn'?1:i==='hen'?0:v;
export function make(seed,k,e,no=[]){const r=rng(seed),v=()=>r()<.5?0:1;r();let q;
 if(k==='w'){const t=pick(r,IDS.filter(i=>!no.includes(i))),P=shuf(r,IDS.filter(i=>!clash(i,t))).slice(0,3),o=shuf(r,[t,...P]);q={q:'What’s making that racket?',play:[{s:t,v:v(),at:0}],o:o.map(i=>({p:[pic(i)],t:N[i].n})),a:o.indexOf(t),why:`It’s ${N[t].n[0].toLowerCase()+N[t].n.slice(1)}.`,ids:[t],len:3};}
 else if(k==='c'){const n=3+floor(r()*(e?6:4)),at=[];let t=0;for(let i=0;i<n;i++){at.push(t);t+=(e?[.24,.4,.62]:[.42,.42,.7])[floor(r()*3)];}let lo=max(1,n-floor(r()*4));const o=[0,1,2,3].map(i=>lo+i);q={q:'How many knocks was that?',play:at.map(a=>({k:1,at:a})),o:o.map(i=>({t:String(i),big:1})),a:o.indexOf(n),why:`There were ${n}.`,len:t+.2};}
 else if(k==='r'){const n=e?5+floor(r()*2):4,S=new Set();while(S.size<4){let s='';for(let i=0;i<n-1;i++)s+=r()<.5?'s':'l';if(s.includes('s')&&s.includes('l'))S.add(s);}const o=[...S],a=floor(r()*4),at=[0];for(const c of o[a])at.push(at[at.length-1]+(c==='s'?.24:.66));q={q:'Which knock did you hear?',play:at.map(x=>({k:1,at:x})),o:o.map(s=>({r:s})),a,why:'Look at the gaps. That’s where they were.',len:at[at.length-1]+.4};}
 else if(k==='h'){const g=e?[3,4,5]:[5,7,9],a=floor(r()*3),j=pick(r,g),f=48+floor(r()*10)+12,z=a===0?f+j:a===1?f-j:f;q={q:'Two notes. What did it do?',play:[{n:f,at:0,d:.7},{n:z,at:.95,d:.8}],o:[{r2:1,t:'It went up'},{r2:-1,t:'It went down'},{r2:0,t:'It stayed the same'}],a,why:['The second one’s higher.','The second one’s lower.','They’re both the same.'][a],len:1.9};}
 else if(k==='t'){const n=e?5:4,S=new Set();const shp=()=>{let y=0,L=[0];for(let i=1;i<n;i++){const u=r()<.5?1:-1;y+=u*(r()<.5?1:2);L.push(y);}return L;};const sg=L=>L.slice(1).map((y,i)=>Math.sign(y-L[i])).join();const o=[];while(o.length<4){const L=shp();if(max(...L)-min(...L)>5||S.has(sg(L)))continue;S.add(sg(L));o.push(L);}const a=floor(r()*4),b=64-round((max(...o[a])+min(...o[a]))*1.5);q={q:'Which one’s the same shape as the tune?',play:o[a].map((y,i)=>({n:b+y*3,at:i*.5,d:.45})),o:o.map(L=>({y:L})),a,why:'Up the page is higher, down’s lower.',len:n*.5+.2};}
 else if(k==='o'){const n=e>1?4:3,L=apart(r,n),S=new Set([L.join()]),o=[L];while(o.length<4){const P=shuf(r,L);if(!S.has(P.join())){S.add(P.join());o.push(P);}}const O=shuf(r,o);q={q:'What order did they come in?',play:L.map((i,j)=>({s:i,v:v2(i,v()),at:j*1.75,cut:1.55})),o:O.map(P=>({p:P.map(pic),t:'',al:P.map(i=>N[i].n).join(', then ')})),a:O.indexOf(L),why:`${L.map((i,j)=>j?N[i].n.replace(/^(An?|The) /,m=>m.toLowerCase()):N[i].n).join(', then ')}.`.replace(/, then [A-Z]/g,m=>m.toLowerCase()),ids:L,len:n*1.75};}
 else if(k==='n'){const L=apart(r,4),t=L[3],P=L.slice(0,3),o=shuf(r,L);q={q:'Which one didn’t you hear?',play:P.map((i,j)=>({s:i,v:v2(i,v()),at:j*1.75,cut:1.55})),o:o.map(i=>({p:[pic(i)],t:N[i].n})),a:o.indexOf(t),why:`${N[t].n}. The other three were there.`,ids:P,len:5.3};}
 else{const[A,B,C,D]=apart(r,4),L=[[A,B],[A,C],[D,B],[C,D]],o=shuf(r,L);q={q:'Two at once. Which two?',play:[{s:A,v:v(),at:0,rep:1},{s:B,v:v(),at:.15,rep:1}],o:o.map(P=>({p:P.map(pic),t:'',al:P.map(i=>N[i].n).join(' and ')})),a:o.indexOf(L[0]),why:`${N[A].n} and ${N[B].n[0].toLowerCase()+N[B].n.slice(1)}.`,ids:[A,B],len:3.2};}
 q.k=k;return q;}
const go=(S,ph)=>{S.ph=ph;S.t=0;S.ev.push({k:ph});};
const seedOf=(S,i)=>S.seed*4099+i*271+S.tr[i]*7907+3;
// what's in each window. worked out from the seed, so a save only has to remember how many tries each one's had
export function fill(S){const no=[];S.q=S.kd.map((k,i)=>{if(!k)return null;const q=make(seedOf(S,i),k,S.def.e,no);if(k==='w')no.push(q.ids[0]);return q;});return S;}
export function fresh(def,seed,o={}){const n=def.c*def.r,r=rng(seed*31+7),L=shuf(r,Array.from({length:n},(_,i)=>i)),kd=Array(n).fill('');shuf(r,[...def.q]).forEach((k,j)=>{kd[L[j]]=k;});const S={def,seed,ph:'open',t:0,ev:[],kd,up:kd.map(k=>k?1:0),tr:Array(n).fill(0),lost:o.lost||0,again:0,at:0,score:0,ok:0,i:-1,pk:-1,plays:0,win:0};return fill(S);}
export const awake=S=>S.up.reduce((a,b)=>a+b,0);
export const canPick=(S,i)=>S.ph==='pick'&&!!S.up[i];
export function choose(S,i){if(!canPick(S,i))return false;S.i=i;S.at++;S.plays=1;S.pk=-1;go(S,'ask');S.ev.push({k:'play',i});return true;}
export const Q=S=>S.q[S.i],left=S=>S.def.T+Q(S).len;
export const canHear=S=>S.ph==='ask'&&!(S.def.tw.includes('k'))&&S.t>.4;
export function again(S){if(!canHear(S))return false;S.plays++;S.again++;S.ev.push({k:'play',i:S.i});return true;}
export function answer(S,o){if(S.ph!=='ask'||o>=Q(S).o.length)return false;const ok=o===Q(S).a,i=S.i;S.pk=o;S.late=o<0;S.res=ok?1:0;S.why=Q(S).why;S.gain=0;S.woke=-1;if(ok){S.gain=50+round(40*max(0,1-S.t/left(S)))-min(20,(S.plays-1)*10);S.score+=S.gain;S.ok++;S.up[i]=0;}else S.lost++;S.ev.push({k:ok?'yes':'no',i});go(S,'told');return true;}
export function next(S){if(S.ph!=='told')return;if(!S.res){if(S.lost>=LIFE){S.win=0;return go(S,'over');}const i=S.i;S.tr[i]++;S.q[i]=make(seedOf(S,i),S.kd[i],S.def.e,S.q.filter((q,j)=>q&&S.up[j]&&q.k==='w').map(q=>q.ids[0]));
  if(S.def.tw.includes('b')){const L=S.up.map((u,j)=>!u&&S.kd[j]?j:-1).filter(j=>j>=0);if(L.length){const j=L[floor(rng(S.seed+S.at*13)()*L.length)];S.up[j]=1;S.tr[j]++;S.q[j]=make(seedOf(S,j),S.kd[j],S.def.e);S.ev.push({k:'woke',i:j});}}}
 if(!awake(S)){S.win=1;return go(S,'over');}go(S,'pick');}
export function step(S,dt,hold){if(!hold)S.t+=dt;if(S.ph==='open'){if(S.t>1.7)go(S,'pick');}else if(S.ph==='ask'){if(S.t>=left(S))answer(S,-1);}else if(S.ph==='told'){if(S.t>(S.res?1.7:10))next(S);}}
export const won=S=>S.win===1;
export function bot(S,m,s){if(S.ph==='told'&&S.t>1.2)return next(S);const r=rng(S.seed*3+S.at*71+(m.seed||0)*911);r();if(S.ph==='pick'&&S.t>.5+(1-s)*1.5){const L=S.up.map((u,i)=>u?i:-1).filter(i=>i>=0);return choose(S,L[floor(r()*L.length)]);}
 if(S.ph==='ask'){const w=Q(S).len*.8+1+(1-s)*4;if(S.t>w){if(r()<.4+.6*s)return answer(S,Q(S).a);const L=Q(S).o.map((_,i)=>i).filter(i=>i!==Q(S).a);return answer(S,L[floor(r()*L.length)]);}}}
export function sim(def,seed,s=1,o={}){const S=fresh(def,seed,o);let n=0;while(S.ph!=='over'&&n++<60000){bot(S,{seed},s);step(S,.05);S.ev.length=0;}S.steps=n;return S;}
