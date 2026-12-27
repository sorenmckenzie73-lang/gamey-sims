// The rules of Both Banks of the River. No drawing in here, so a robot can play it.
// Two villages, one on each side, and they've fallen out. You've got a boat.
// Words fly across. Catch one and that's the end of it. Let one land and that side gets crosser, and throws a worse one back.
// Take presents over, and each side puts a plank on its own half of the bridge. You can't build it all from one side.
const{min,max,hypot,floor,sin,cos,sign,abs,PI}=Math;
export const X=5,Z=5.4,MAX=6,DOCK=[-2.6,.5,3.6],DX=4.35,BZ=-5.2,REACH=1.05,SPEED=7.2;
export const CH=['Words','Presents','The river’s up','Louder','Fog','Gossip','Market day'];
// k planks each side, r seconds between words, t how long one's in the air, g presents at a time, cur current, n logs, fog, goose, loud: chance one's a big one (needs two goes to catch)
const L=(name,k,r,t,g,o={})=>({name,k,r,t,g,cur:0,n:0,fog:0,goose:0,loud:0,...o});
export const LV=[
 L('He started it',2,4.4,4.6,1),L('She started it',2,3.9,4.4,1),L('And another thing',3,3.6,4.2,1),L('In front of the children',3,3.2,4,1),
 L('One jar of jam',3,3.7,4,2),L('Her best hat',4,3.5,3.9,2),L('Somebody’s birthday',4,3.2,3.8,2),L('Two of everything',5,3.1,3.7,2),
 L('Mind the logs',4,3.5,3.8,2,{n:2}),L('It’s been raining',4,3.4,3.8,2,{cur:1}),L('It’s still raining',4,3.2,3.7,2,{cur:1.4,n:2}),L('Against the stream',5,3.1,3.6,2,{cur:1.8,n:3}),
 L('Say that again',4,3.4,3.8,2,{loud:.2}),L('I heard you',4,3.2,3.7,2,{loud:.28}),L('Not deaf, you know',5,3.1,3.6,2,{loud:.3,n:2}),L('The whole street’s out',5,2.9,3.5,2,{loud:.35,cur:1}),
 L('You can hear them',4,3.3,3.9,2,{fog:1}),L('Which side’s that?',4,3.1,3.8,2,{fog:1,cur:1}),L('Somebody’s lamp',5,3,3.7,2,{fog:1,n:2}),L('Before breakfast',5,2.9,3.6,2,{fog:1,loud:.2}),
 L('He’s heard something',4,3.3,3.7,2,{goose:1}),L('He’s told both of them',4,3.1,3.6,2,{goose:1,n:2}),L('It wasn’t even true',5,3,3.6,2,{goose:1,cur:1}),L('Ask the Goose',5,2.9,3.5,2,{goose:1,loud:.25}),
 L('Market day',5,2.9,3.5,3,{loud:.25,n:2}),L('High water',5,2.8,3.5,3,{cur:1.7,n:3}),L('Nobody’s talking',6,2.8,3.4,3,{fog:1,goose:1}),L('The last plank',6,2.6,3.4,3,{loud:.3,goose:1,n:2,cur:.8})];
LV.forEach((d,i)=>{d.k=min(9,floor(d.k*1.6+.5));if(i<2)d.k=3;});
export const rng=s=>()=>{s=(s+0x6d2b79f5)|0;let t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296;};
export function make(def,seed){const S={def,seed,t:0,ps:[...Array(3)].map((_,i)=>seed*7+i*131+5),b:{x:0,z:1.5,vx:0,vz:0,a:0},W:[],G:[],hold:[],temp:[1,1],pl:[0,0],caught:0,landed:0,given:0,peak:1,next:2.2,gn:.6,tea:0,calm:0,end:'',logs:[],goose:null,ev:[],id:0,hop:0};
 const R=rng(seed*977+3);for(let i=0;i<def.n;i++)S.logs.push({x:(R()-.5)*5,z:-4+R()*8,v:.7+R()*.5,a:R()*.6-.3});if(def.goose)S.goose={x:0,z:-4,a:0,go:5+R()*3,s:1};S.q=1;S.dn=[-1,-1];return S;}
const rand=S=>{S.q=(S.q||1)+1;const x=sin((S.seed%9973)*12.9898+S.q*78.233)*43758.5453;return x-floor(x);};
// side 0 is the left bank, side 1 the right. A word goes from one to the other
export function shout(S,from,loud=0,o={}){const z0=-3.6+rand(S)*7.8,z1=max(-4,min(4.4,z0+(rand(S)-.5)*3.4)),w={id:++S.id,from,z0,z1,t:0,d:S.def.t*(loud?1.18:1)*(o.d||1),loud,hp:loud?2:1,n:floor(rand(S)*1e4),x0:from?6.6:-6.6,x1:from?-6.6:6.6,hit:0,...o.w};S.W.push(w);S.ev.push(['shout',w]);return w;}
export const at=w=>{const k=min(1,w.t/w.d);return{x:w.x0+(w.x1-w.x0)*k,z:w.z0+(w.z1-w.z0)*k,h:.7+sin(k*PI)*1.7,k};};
function gift(S){const from=(S.dn[1]+1)%2,free=q=>DOCK.map((_,i)=>i).filter(i=>!S.G.some(g=>g.a===i&&g.s===q||g.b===i&&g.s!==q)&&!S.hold.some(g=>g.b===i&&g.s!==q)),A=free(from),B=free(1-from);if(!A.length||!B.length)return 0;
 S.dn=[S.dn[1],from];const g={id:++S.id,s:from,a:A[floor(rand(S)*A.length)],b:B[floor(rand(S)*B.length)],n:floor(rand(S)*1e4)};S.G.push(g);S.ev.push(['gift',g]);return 1;}
const cross=(S,s,n)=>{S.temp[s]=min(MAX,S.temp[s]+n);S.peak=max(S.peak,S.temp[s]);if(S.temp[s]>=MAX&&!S.end){S.end='lost';S.ev.push(['lost',s]);}};
export const done=S=>S.pl[0]>=S.def.k&&S.pl[1]>=S.def.k;
// I: {tx,tz} somewhere to go, or {ax,az} a push, -1 to 1
export function step(S,dt,I={}){if(S.end)return;S.ev.length=0;S.t+=dt;const b=S.b,D=S.def;let ax=I.ax||0,az=I.az||0;if(I.tx!=null){const dx=I.tx-b.x,dz=I.tz-b.z,d=hypot(dx,dz);if(d>.08){const k=min(1,d/1.1);ax=dx/d*k;az=dz/d*k;}}const m=hypot(ax,az);if(m>1){ax/=m;az/=m;}
 const e=1-Math.exp(-dt*7),sl=S.slow>0?.35:1;S.slow=max(0,(S.slow||0)-dt);b.vx+=(ax*SPEED*sl-b.vx)*e;b.vz+=(az*SPEED*sl-b.vz)*e;b.x+=b.vx*dt;b.z+=(b.vz+D.cur)*dt;b.x=max(-X+.75,min(X-.75,b.x));b.z=max(-Z+1.5,min(Z-.5,b.z));
 for(const l of S.logs){l.z+=(l.v+D.cur*.6)*dt;if(l.z>Z+1.6){l.z=-Z-1.2;l.x=(rand(S)-.5)*5.4;}const dx=b.x-l.x,dz=b.z-l.z,d=hypot(dx,dz);if(d<1&&!(l.c>0)){l.c=1.2;S.slow=.9;b.vx+=dx/(d||1)*5;b.vz+=dz/(d||1)*5;S.ev.push(['bump']);}l.c=max(0,(l.c||0)-dt);}
 // the Goose goes over with a bit of gossip, and drops it on both of them
 const g=S.goose;if(g){g.go-=dt;if(g.go<=0&&!g.on){g.on=1;g.x=-7*g.s;g.z=-2.5+rand(S)*5;S.ev.push(['goose']);}if(g.on){g.x+=g.s*3.1*dt;if(!g.dr&&abs(g.x)<.4){g.dr=1;for(const s of[0,1])shout(S,s,0,{d:.62,w:{x0:g.x,z0:g.z,goose:1}});}if(hypot(b.x-g.x,b.z-g.z)<1.2&&!g.dr){g.dr=1;S.caught++;S.ev.push(['shoo']);}if(abs(g.x)>7.5){g.on=0;g.dr=0;g.s=-g.s;g.go=7+rand(S)*4;}}}
 if(S.calm>0)S.calm-=dt;else{S.next-=dt;if(S.next<=0){const s=rand(S)<.5+.12*(S.temp[0]-S.temp[1])?0:1;shout(S,s,rand(S)<D.loud?1:0);S.next=D.r*(.75+rand(S)*.5);}for(const q of S.back||[])q.t-=dt;for(const q of(S.back||[]).filter(q=>q.t<=0))shout(S,q.s,q.l);S.back=(S.back||[]).filter(q=>q.t>0);}
 for(const w of S.W){if(!(S.calm>0))w.t+=dt;w.hit=max(0,w.hit-dt);const p=at(w);if(!w.hit&&hypot(p.x-b.x,p.z-b.z)<REACH&&abs(p.x)<X+.3){if(--w.hp>0){w.hit=.5;w.t=max(0,w.t-.35);S.ev.push(['half',w]);}else{w.gone=1;S.caught++;if(S.tea<1){S.tea=min(1,S.tea+.125);if(S.tea>=1)S.ev.push(['tea']);}S.ev.push(['caught',w]);}}
  // it's landed. They're crosser now, and what they throw back is worse
  else if(w.t>=w.d){w.gone=1;const s=1-w.from;S.landed++;S.ev.push(['land',w]);cross(S,s,w.loud?2:1);(S.back??=[]).push({s,t:1.1,l:D.loud>0&&S.temp[s]>=3?1:0});if(S.temp[s]>=5)S.back.push({s,t:1.9,l:0});}}
 S.W=S.W.filter(w=>!w.gone);if(S.end)return;
 S.gn-=dt;if(S.gn<=0){if(S.G.length+S.hold.length<D.g&&!done(S))gift(S);S.gn=.7;}
 for(const q of S.G)if(hypot(b.x-(q.s?1:-1)*DX,b.z-DOCK[q.a])<1.35&&S.hold.length<3){q.up=1;S.hold.push(q);S.ev.push(['pick',q]);}S.G=S.G.filter(q=>!q.up);
 for(const q of S.hold)if(hypot(b.x-(q.s?-1:1)*DX,b.z-DOCK[q.b])<1.35){q.off=1;const s=1-q.s;S.given++;S.temp[s]=max(0,S.temp[s]-1);if(S.pl[s]<D.k)S.pl[s]++;S.ev.push(['give',q,s]);if(done(S)){S.end='won';S.ev.push(['won']);}}S.hold=S.hold.filter(q=>!q.off);}
// a cup of tea each. Everybody stops for a bit
export function tea(S){if(S.end||S.tea<1)return 0;S.tea=0;S.calm=3.2;S.back=[];S.temp=S.temp.map(v=>max(0,v-1));S.ev.push(['cuppa']);return 1;}
// somebody sensible: catch whatever's about to land, and carry presents in between
export function brain(S,s=1,o={}){const b=S.b;if(s<1){o.w=(o.w||0)-1;if(o.w>0)return o.I||{};o.w=2+floor((1-s)*26);if(rand2(o)>s*.75+.2){o.I={tx:(rand2(o)-.5)*8,tz:(rand2(o)-.5)*8};return o.I;}}
 let best=null,bs=1e9;for(const w of S.W){let hit=null;for(let k=0;k<30;k++){const f={...w,t:w.t+k*.12};if(f.t>=f.d*.97)break;const p=at(f);if(abs(p.x)>4.1)continue;const d=hypot(p.x-b.x,p.z-b.z);if(d<k*.12*SPEED*.82+.7){hit=[p.x,p.z,k*.12];break;}}if(!hit)continue;const left=w.d-w.t,sc=left-(w.loud?.5:0);if(sc<bs){bs=sc;best=[hit,left];}}
 let goal=null,gd=1e9;const see=(x,z,k)=>{const d=hypot(x-b.x,z-b.z)-k;if(d<gd){gd=d;goal=[x,z];}};for(const g of S.hold)see((g.s?-1:1)*DX*.93,DOCK[g.b],1.5);for(const g of S.G)see((g.s?1:-1)*DX*.93,DOCK[g.a],0);
 const I=best&&(!goal||best[1]<2.5||hypot(best[0][0]-b.x,best[0][1]-b.z)<2)?{tx:best[0][0],tz:best[0][1]}:goal?{tx:goal[0],tz:goal[1]}:best?{tx:best[0][0],tz:best[0][1]}:{tx:0,tz:.5};if(S.tea>=1&&(max(...S.temp)>=3||S.W.length>3))I.tea=1;o.I=I;return I;}
const rand2=o=>{o.r=(o.r||7)*16807%2147483647;return o.r/2147483647;};
export const pack=S=>JSON.parse(JSON.stringify({...S,def:0,ev:[]}));
export function unpack(def,z){const S=make(def,z.seed);return Object.assign(S,JSON.parse(JSON.stringify(z)),{def,ev:[]});}
export const play=(def,seed,s,cap=400)=>{const S=make(def,seed),o={r:seed*31+7};while(!S.end&&S.t<cap){const I=brain(S,s,o);if(I.tea)tea(S);step(S,1/30,I);}return S;};
