// THE BAND CAN'T HEAR: the tunes and the trouble. No sound in here, only what's meant to be played and what's gone wrong with it.
// Every tune's made from scratch: some chords, a beat, a bass line and a melody that lands on the chords. The song's two bars long and goes round.
const{floor,min,max,abs}=Math;export const LIVES=3,VM=4;
export const rng=s=>()=>{s=(s+0x6d2b79f5)|0;let t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296;};
export const WHO=['bear','elephant','cat','fox','owl','mouse','goose'],ROLE={bear:'drums',elephant:'bass',cat:'piano',fox:'ukulele',owl:'marimba',mouse:'bells',goose:'trumpet'};
const MAJ=[0,2,4,5,7,9,11],MIN=[0,2,3,5,7,8,10],DOR=[0,2,3,5,7,9,10],MIX=[0,2,4,5,7,9,10];
// the seven places they play. bar = how many sixteenths, ch = chord numbers for the four halves, k s h = where the drums land, b = bass, p = piano, u = ukulele
export const GIG=[
 {name:'The village hall',bpm:[100,112],sc:MAJ,ch:[[0,4,5,3],[0,3,0,4],[0,5,3,4]],bar:16,k:[0,8],s:[4,12],h:[0,2,4,6,8,10,12,14],b:[[0,0],[6,4]],p:[0,4],u:[0,3,6]},
 {name:'The beach',bpm:[104,118],sc:MAJ,ch:[[0,3,4,3],[0,1,4,0],[3,4,0,5]],bar:16,k:[0,6,8,14],s:[4,12],h:[2,6,10,14],b:[[0,0],[3,2],[6,4]],p:[2,6],u:[2,3,6]},
 {name:'The night train',bpm:[88,98],sc:DOR,ch:[[0,3,0,4],[0,6,3,0],[0,2,3,6]],bar:16,k:[0,10],s:[4,12],h:[0,3,4,7,8,11,12,15],b:[[0,0],[4,2],[6,4]],p:[3],u:[0,6]},
 {name:'The school disco',bpm:[116,126],sc:DOR,ch:[[0,0,3,6],[0,5,6,0],[0,3,6,4]],bar:16,k:[0,4,8,12],s:[4,12],h:[2,6,10,14],b:[[0,0],[2,7],[4,0],[6,7]],p:[2,3,6],u:[0,2,6]},
 {name:'Somebody’s wedding',bpm:[118,132],sc:MAJ,ch:[[0,3,4,0],[0,5,1,4],[0,4,3,4]],bar:12,k:[0],s:[4,8],h:[0,2,4,6,8,10],b:[[0,0]],p:[2,4],u:[0,2,4]},
 {name:'The rooftop',bpm:[120,134],sc:MIN,ch:[[0,6,5,6],[0,3,5,4],[0,5,2,6]],bar:16,k:[0,3,8,11],s:[4,12],h:[0,2,4,6,8,10,12,14],b:[[0,0],[2,0],[4,0],[6,4]],p:[0,3],u:[0,2,4,6]},
 {name:'The big field',bpm:[112,128],sc:MIX,ch:[[0,6,3,0],[0,3,6,4],[0,4,6,3]],bar:16,k:[0,6,8],s:[4,12],h:[0,2,4,6,8,10,12,14],b:[[0,0],[3,0],[6,4]],p:[0,3,6],u:[0,3,4,6]}];
// one tune. parts[who] = [{t, d, n:[midi]}], t in sixteenths. b=1 is the other half, for when they play it properly
export function song(gig,seed,b=0){const G=GIG[gig],R=rng(seed*131+gig*977+5),pick=a=>a[floor(R()*a.length)],bpm=G.bpm[0]+floor(R()*(G.bpm[1]-G.bpm[0]+1)),key=[0,2,3,5,7,9,10][floor(R()*7)]-(gig===5?2:0);let ch=pick(G.ch).slice();const mot=[pick(MO),pick(MO),pick(MO)];if(b)ch=[ch[2],ch[3],ch[0],ch[3]];
 const half=G.bar/2,len=G.bar*2,sc=G.sc,deg=(d,o)=>{const k=((d%7)+7)%7;return 12*(o+floor(d/7))+key+sc[k];},P={},put=(w,t,d,n)=>(P[w]??=[]).push({t,d,n});
 for(let r=0;r<2;r++){for(const t of G.k)put('bear',r*G.bar+t,1,['k']);for(const t of G.s)put('bear',r*G.bar+t,1,['s']);for(const t of G.h)put('bear',r*G.bar+t,1,['h']);}
 const R2=rng(seed*57+gig*31+b*7+1);let last=4;
 ch.forEach((c,i)=>{const t0=i*half,last4=i===3,low=n=>{while(n>50)n-=12;return n;};
  G.b.filter(([t])=>t<half).forEach(([t,d],j,a)=>put('elephant',t0+t,(a[j+1]?.[0]??half)-t,[low(deg(c+(d===7?0:d),3))+(d===7?12:0)]));
  const inv=[c,c+2,c+4].map(d=>{let n=deg(d,5);while(n>69)n-=12;while(n<57)n+=12;return n;}).sort((x,y)=>x-y);G.p.filter(t=>t<half).forEach((t,j,a)=>put('cat',t0+t,min(4,(a[j+1]??half)-t),inv));
  const uk=[c,c+2,c+4,c+7].map(d=>{let n=deg(d,5);while(n>76)n-=12;while(n<64)n+=12;return n;}).sort((x,y)=>x-y).filter((n,j,a)=>n!==a[j-1]);G.u.filter(t=>t<half).forEach(t=>put('fox',t0+t,2,uk));
  // the melody: lands on the chord when it counts, walks in between, and comes home at the end
  const m=(last4&&!b?[0,4]:mot[[0,1,0,2][i]]).filter(t=>t<half);m.forEach((t,j)=>{let d;const strong=t%4===0;if(last4&&!b&&j===m.length-1){d=[0,7].sort((x,y)=>abs(x-last)-abs(y-last))[0];const T=[c,c+2,c+4].map(q=>((q%7)+7)%7);if(!T.includes(((d%7)+7)%7))d=near(last,T);}else if(strong)d=near(last+(R2()<.5?1:-1)*floor(R2()*3),[c,c+2,c+4].map(q=>((q%7)+7)%7));else d=last+(R2()<.5?1:-1);if(d<0)d+=2;if(d>10)d-=2;last=d;put('owl',t0+t,(m[j+1]??half)-t,[deg(d,5)]);});
  const ar=[c,c+2,c+4,c+7,c+4,c+2];for(let t=0,j=0;t<half;t+=2,j++)put('mouse',t0+t,2,[deg(ar[(j+(i%2?1:0))%6]-(c>3?7:0),6)]);
  // the Goose has two notes and he likes them both
  if(i%2===0){put('goose',t0,2,[deg(near(4,[c,c+2,c+4].map(q=>((q%7)+7)%7)),5)]);put('goose',t0+3,1,[deg(near(4,[c,c+2,c+4].map(q=>((q%7)+7)%7)),5)]);}else put('goose',t0+(half>6?4:2),half>6?4:3,[deg(near(6,[c,c+2,c+4].map(q=>((q%7)+7)%7)),5)]);});
 return{gig,seed,bpm,len,bar:G.bar,step:60/bpm/4,P,ch,key};}
const MO=[[0,4],[0,3,6],[0,2,4],[0,4,6],[0,2,4,6],[0,3,4],[0,6]];
function near(x,T){let b=0,bd=99;for(let d=-1;d<13;d++)if(T.includes(((d%7)+7)%7)&&abs(d-x)<bd){bd=abs(d-x);b=d;}return max(0,b);}
// what's coming out of one of them, with whatever's wrong
export function hear(S,i,tape=0,b=0){const m=S.m[i],s=b?S.B:S.A;if(tape)return s.P[m.w].map(n=>({...n,v:0}));if(m.z)return[];const P=m.x?S.X.P[m.w]:s.P[m.w];return P.map(n=>({t:((n.t+m.s*S.def.u)%s.len+s.len)%s.len,d:n.d,n:n.n.map(k=>typeof k==='number'?k+m.p:k),v:m.v}));}
// ---- what goes wrong ----  s: early or late  p: too high or low  v: too loud or quiet  z: asleep  x: playing something else
const L=(name,g,n,f,o={})=>({name,g,n,f,u:2,...o});
export const LV=[
 L('Turn it down',0,3,'v'),L('Speak up',0,3,'vv'),L('Is she asleep?',0,4,'zv'),L('The raffle can wait',0,4,'vvz'),
 L('Behind the beat',1,3,'s'),L('Sand in the ukulele',1,4,'sv'),L('Two of them are early',1,4,'ss'),L('Here comes the tide',1,5,'ssv'),
 L('That’s a wrong note',2,3,'p'),L('Mind the gap',2,4,'pv'),L('Tickets, please',2,4,'pp'),L('Everybody off',2,5,'pps'),
 L('Same song, please',3,4,'x'),L('Who booked him?',3,5,'xv',{goose:1}),L('He’s doing the other one',3,5,'xps'),L('Last dance',3,5,'xzsv'),
 L('Here comes the bride',4,4,'ps'),L('Not that one',4,5,'pxv'),L('Uncle wants a go',4,5,'pssv',{goose:1}),L('Don’t wake the baby',4,5,'zpps'),
 L('The neighbours',5,4,'sp',{u:1}),L('Bit windy',5,5,'ssp',{u:1}),L('Mind the edge',5,5,'spvx',{u:1}),L('Somebody’s rung the police',5,6,'ssppv',{u:1}),
 L('Forty thousand people',6,5,'spvz',{u:1}),L('It’s raining',6,6,'spxvv',{u:1}),L('The Goose is headlining',6,6,'xsppv',{u:1,goose:1}),L('One more tune',6,7,'zxssppv',{u:1,goose:1})];
export const okm=m=>!m.s&&!m.p&&!m.v&&!m.z&&!m.x,wrong=S=>S.m.filter(m=>!okm(m)).length;
export function start(def,seed){const R=rng(seed*7919+13),pool=WHO.slice(1).filter(w=>w!=='goose'||def.goose||def.n>6),band=['bear'];if(def.goose)band.push('goose');const must=def.g===1||def.g===0?['fox','elephant']:['cat','elephant'];for(const w of must)if(band.length<def.n&&!band.includes(w))band.push(w);while(band.length<def.n){const c=pool.filter(w=>!band.includes(w));band.push(c[floor(R()*c.length)]);}band.sort((a,b)=>WHO.indexOf(a)-WHO.indexOf(b));
 const S={def,seed,m:band.map(w=>({w,s:0,p:0,v:0,z:0,x:0})),life:LIVES,n:0,end:null};S.A=song(def.g,seed);S.B=song(def.g,seed,1);let xs=seed+500;S.X=song(def.g,xs);while(S.X.key===S.A.key||S.X.ch.join()===S.A.ch.join())S.X=song(def.g,++xs);S.X.len=S.A.len;
 const sg=()=>R()<.5?-1:1;for(const k of def.f){let c=S.m.filter(m=>m.w!=='bear'&&okm(m));if(!c.length)c=S.m.filter(m=>m.w!=='bear'&&!m.z&&!m.x&&!m[k]);if(k==='v'&&okm(S.m[0])&&R()<.25)c=[S.m[0]];if(k==='z'||k==='x')c=S.m.filter(m=>m.w!=='bear'&&okm(m)&&!(k==='z'&&m.w==='goose'));if(!c.length)continue;const m=c[floor(R()*c.length)];
  if(k==='v')m.v=sg()*(def.g<3?3:2);else if(k==='s'){const o=[-3,-2,-1,1,2,3].filter(a=>!same(S,m.w,a)).filter(a=>def.u===2?abs(a)<3:abs(a)<4);m.s=o[floor(R()*o.length)];}else if(k==='p')m.p=sg()*(1+floor(R()*(def.g===2?3:2)));else m[k]=1;}
 S.f=S.m.map(m=>({...m}));return S;}
// would it sound just the same moved along by that much?
export function same(S,w,a){const f=P=>P.map(n=>n.t+':'+n.n).sort().join(),L=S.A.len,P=S.A.P[w];return f(P)===f(P.map(n=>({t:((n.t+a*S.def.u)%L+L)%L,n:n.n})));}
// ---- what you can do about it ----
export function act(S,i,k,d=0){if(S.end)return null;if(i<0){const w=wrong(S);if(!w){S.end='won';return{ok:1};}S.life--;S.bad=(S.bad||0)+1;if(!S.life)S.end='lost';return{ok:0,w};}
 const m=S.m[i];if(!m)return null;if(k==='o'){if(m.z||m.x){const z=m.z;m.z=m.x=0;S.n++;return{ok:1,z};}S.life--;S.bad=(S.bad||0)+1;if(!S.life)S.end='lost';return{ok:0,o:1};}
 if(m.z||m.w==='bear'&&k!=='v'||abs(d)!==1)return null;const lim=k==='v'?3:k==='p'?VM:6,q=m[k]+d;if(abs(q)>lim)return{ok:0,lim:1};m[k]=q;S.n++;return{ok:1,q};}
// the next right thing to do, for the robots and the help button
export function hint(S){for(let i=0;i<S.m.length;i++){const m=S.m[i];if(m.z||m.x)return[i,'o',0];for(const k of'vsp')if(m[k])return[i,k,m[k]>0?-1:1];}return[-1,'go',0];}
export const okState=(S,M)=>Array.isArray(M)&&M.length===S.m.length&&M.every((m,i)=>m&&m.w===S.m[i].w&&['s','p','v'].every(k=>Number.isInteger(m[k])&&abs(m[k])<=(k==='v'?3:k==='p'?VM:6))&&[0,1].includes(m.z)&&[0,1].includes(m.x)&&(m.w!=='bear'||!m.s&&!m.p&&!m.z&&!m.x));
