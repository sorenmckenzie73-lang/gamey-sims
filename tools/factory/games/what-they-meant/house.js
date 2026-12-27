// What They Meant: the rules. Everybody in the house says one thing and means another, and it's a different other for each of them.
// Ask once, and remember. The same words mean something else when Gran says them.
const{floor,max,min,round,ceil}=Math;
export const rng=s=>{let a=(s*2654435761)>>>0;return()=>{a=(a+0x6d2b79f5)|0;let t=Math.imul(a^(a>>>15),1|a);t=(t+Math.imul(t^(t>>>7),61|t))^t;return((t^(t>>>14))>>>0)/4294967296;};};
export const WHO={gran:{n:'Gran',sp:'owl',c:0xb088d8,f:'glasses',id:0},dad:{n:'Dad',sp:'bear',c:0xa8643a,f:'moustache',id:4},mum:{n:'Mum',sp:'fox',c:0xff7a2a,f:'necklace',id:2},sis:{n:'Your sister',sp:'rabbit',c:0xf6e4f0,f:'headphones',id:3},bro:{n:'Your brother',sp:'frog',c:0x4ac05a,f:'cap',id:6},baby:{n:'The littlest',sp:'mouse',c:0xb8b0c8,f:'bow',id:1},uncle:{n:'Uncle Ted',sp:'pig',c:0xff9ab8,f:'hat',id:9},aunt:{n:'Auntie Pam',sp:'duck',c:0xffd23a,f:'earrings',id:14},gramp:{n:'Grandad',sp:'elephant',c:0x8aa0d0,f:'scarf',id:13},lodger:{n:'The lodger',sp:'lion',c:0xf0b040,f:'crown',id:8},cat:{n:'Your cousin',sp:'cat',c:0x4a90e0,f:'bowtie',id:20}};
// what they might want: pic, what it's called on the button, what they say if you ask, what they say if you're wrong
export const NEED={tea:{n:'Cup of tea',pic:'teapot',m:'I’d love a cup of tea.',no:'I’ve had four.'},hug:{n:'A hug',pic:'teddy-bear',m:'I could do with a hug.',no:'Get off!'},hand:{n:'A hand',pic:'gloves',m:'I want somebody to help me.',no:'I can manage, thank you.'},peace:{n:'Leave them be',pic:'door',m:'I’d like ten minutes on my own.',no:'Where are you going?'},sorry:{n:'Say sorry',pic:'sunflower',m:'You still haven’t said sorry.',no:'What have you done?'},joke:{n:'Tell a joke',pic:'face-with-tears-of-joy',m:'Cheer me up a bit.',no:'That’s not funny.'},sit:{n:'Sit and listen',pic:'chair',m:'I want to tell you about my day.',no:'Why are you staring at me?'},biscuit:{n:'A biscuit',pic:'cookie',m:'I want the last biscuit.',no:'I’m not hungry.'}};
export const NK=Object.keys(NEED);
export const SAY=['I’m fine.','It’s nothing.','Do what you like.','Don’t mind me.','No, no. You sit down.','It doesn’t matter.','I’m not bothered.','Is that the time?','It’s a bit quiet in here.','I’ll just do it myself, then.','Whatever you think.','Have you had a nice day?','We never go anywhere.','I’ve had worse.','It’s a bit dark in here.','Did you hear something?','I’m not saying anything.','Nice for some.','Never mind.','I was only asking.'];
// what you can see for yourself. It beats anything they say
export const SIGN={biscuit:'tum',hug:'tear',hand:'box',sorry:'steam',peace:'yawn'};
// q: who's in, k: things each of them says, m: how many things you can do, N: how many times they speak, c: how many at once, p: how long they'll wait
// tw: s the same words, l look at them, g the Goose tells you, c somebody changes, *: first time
const G={g:'gran',d:'dad',m:'mum',s:'sis',b:'bro',l:'baby',u:'uncle',a:'aunt',e:'gramp',o:'lodger',c:'cat'};
const d=(name,q,k,m,N,c,p,tw='')=>({name,w:[...q].map(x=>G[x]),k,m,N,c,p,tw,need:ceil(N*.7)});
export const LV=[
 d('Tea time','gd',1,3,6,1,22),d('Mum’s home','gdm',1,4,8,1,20),d('Two things each','gd',2,4,10,1,19),d('A full house','mdsb',1,5,10,1,18),
 d('She said it too','gds',1,4,9,1,18,'s'),d('Everybody’s fine','gmsb',1,5,11,1,17,'s'),d('Two each, same words','dml',2,5,12,1,17,'s'),d('Nobody’s bothered','gdsb',2,6,14,1,16,'s'),
 d('Never mind what she said','gdm',1,5,10,1,16,'sl'),d('Look at his face','dbsl',1,5,12,1,15,'sl'),d('He’s got a box','gmub',2,6,14,1,15,'sl'),d('It’s written all over them','dsale',1,6,14,1,14,'sl'),
 d('Both at once','gd',2,5,12,2,22,'s'),d('One at a time, please','dms',1,5,13,2,20,'s'),d('Everybody talks at tea','gdbl',2,6,16,2,19,'s'),d('I was talking','msbua',1,6,17,2,18,'sl'),
 d('The Goose knows best','gds',1,5,12,1,15,'sg'),d('He met her once','gmbl',2,6,14,1,14,'sg'),d('He read it somewhere','dsuae',1,7,15,2,18,'sg'),d('Don’t ask him','gmsbo',2,7,16,2,17,'slg'),
 d('Your sister’s changed','sgd',1,5,14,1,15,'sc'),d('He’s not like that now','dmbl',1,6,15,1,14,'sc'),d('Back from holiday','gsuae',1,7,17,2,18,'sc'),d('They’re not six any more','lbsc',2,7,18,2,17,'slc'),
 d('Sunday lunch','gdmsb',1,7,18,2,17,'slg'),d('The cousins are here','cblsa',2,7,19,2,16,'slc'),d('Rained in','gdeuao',1,8,20,2,16,'slgc'),d('Everybody’s here','gdmsbe',2,8,22,2,16,'slgc')];
export const CH=['Tea time','The same words','Look at them','All at once','The Goose knows best','People change','Everybody’s here'],CHN=['When Gran says “I’m fine”, she might want a cup of tea. You won’t know till you ask. So ask her, and remember.','Dad says “I’m fine” as well. He doesn’t want what Gran wants. It’s the same words, and somebody else.','If somebody’s crying, never mind what they’ve said. If you can see it, go by that.','Two of them talk at once. See to whoever’s nearly out of patience.','The Goose will tell you what they meant. He’s mostly guessing.','Halfway through, one of them changes. What worked at four o’clock won’t work at five. Ask again.','Everybody’s in, and they’ve all got something to say.'];
const shuf=(a,r)=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=floor(r()*(i+1));[a[i],a[j]]=[a[j],a[i]];}return a;};
export function deal(def,seed){const r=rng(seed*7919+def.N*31+def.w.length);r();const n=def.w.length,has=c=>def.tw.includes(c),sn=Object.keys(SIGN);
 let opt=shuf(NK,r).slice(0,def.m);if(has('l')){const h=opt.filter(o=>sn.includes(o)).length;if(h<3)opt=[...shuf(sn,r).slice(0,3),...shuf(NK,r)].filter((o,i,a)=>a.indexOf(o)===i).slice(0,def.m);}opt=NK.filter(o=>opt.includes(o));
 const says=shuf(SAY.map((_,i)=>i),r),own=[],code=[];const same=has('s')?says.slice(0,max(def.k,ceil(n*def.k/3))):null;
 for(let i=0;i<n;i++){own.push(same?shuf(same,r).slice(0,def.k):says.slice(i*def.k,i*def.k+def.k));const a={};for(const l of own[i]){const taken=[...Object.values(a),...code.map(c=>c[l]).filter(Boolean)];const f=shuf(opt,r).filter(o=>!taken.includes(o));a[l]=f[0]||shuf(opt,r).find(o=>!Object.values(a).includes(o))||opt[0];}code.push(a);}
 const pairs=own.flatMap((L,i)=>L.map(l=>[i,l]));let q=[];while(q.length<def.N){for(const p of shuf(pairs,r)){let at=q.length;const cl=q.slice(-def.c).some(o=>o[0]===p[0]);if(cl&&q.length>def.c+1){for(let z=q.length-1;z>max(def.c,q.length-7);z--)if(![q[z-1],q[z],q[z-2],q[z+1]].some(o=>o&&o[0]===p[0])){at=z;break;}}q.splice(at,0,p);}}q=q.slice(0,def.N);
 let chg=null;if(has('c')){const at=floor(def.N/2),i=q.slice(at).map(o=>o[0]).sort((a,b)=>q.slice(at).filter(o=>o[0]===b).length-q.slice(at).filter(o=>o[0]===a).length)[0],c={};for(const l of own[i]){const f=shuf(opt,r).filter(o=>o!==code[i][l]&&!Object.values(c).includes(o));c[l]=f[0];}chg={at,i,c};}
 const Q=q.map(([i,l],k)=>{let nd=chg&&k>=chg.at&&chg.i===i?chg.c[l]:code[i][l],sg='';if(has('l')&&k>0&&r()<.36){const o=shuf(opt.filter(x=>SIGN[x]&&x!==nd),r)[0];if(o){nd=o;sg=SIGN[o];}}let gs='';if(has('g')&&r()<.62)gs=r()<.22?nd:shuf(opt.filter(o=>o!==nd),r)[0];return{i,l,nd,sg,gs};});return{opt,own,code,chg,Q};}
export function fresh(def,seed){const D=deal(def,seed);return{def,seed,...D,ph:'open',t:0,ev:[],at:0,on:[],cur:-1,ok:0,bad:0,gone:0,re:0,asks:0,streak:0,score:0,known:[],gap:0,mood:def.w.map(()=>.5),win:0,drew:0,done:0};}
export const key=o=>o.i+':'+o.l;
export const cur=S=>S.on[S.cur]||null;
export function pick(S,j){if(S.ph!=='go'||!S.on[j]||j===S.cur)return false;S.cur=j;S.ev.push({k:'pick',i:S.on[j].i});return true;}
const free=o=>o&&!o.fly&&!o.out;
export function ask(S){const o=cur(S);if(S.ph!=='go'||!free(o)||o.tell>0||o.told)return false;const K=key(o),re=S.known.includes(K)&&!o.sg;o.told=1;o.tell=re?1.7:1.25;S.asks++;if(re){S.re++;o.left=max(1.5,o.left-o.p*.18);}else if(!o.sg)S.known.push(K);S.ev.push({k:'ask',i:o.i,nd:o.nd,re});return true;}
export function give(S,n){const o=cur(S);if(S.ph!=='go'||!free(o)||o.tell>0||!S.opt.includes(n))return false;o.fly={n,t:0};S.ev.push({k:'give',i:o.i,n});return true;}
const next=(S)=>{let b=-1,bl=1e9;S.on.forEach((o,j)=>{if(free(o)&&o.left<bl){bl=o.left;b=j;}});S.cur=b;};
const rid=(S,o)=>{const c=cur(S);S.on.splice(S.on.indexOf(o),1);S.done++;S.gap=.7;if(c===o)next(S);else S.cur=S.on.indexOf(c);};
export function step(S,dt,hold){S.t+=dt;if(S.ph==='open'){if(S.t>1.4){S.ph='go';S.t=0;S.ev.push({k:'go'});}return;}if(S.ph==='show'){if(S.t>4.2){S.ph='over';S.win=S.ok>=S.def.need?1:0;S.ev.push({k:'over'});}return;}if(S.ph!=='go')return;
 S.gap-=dt;if(S.at<S.Q.length&&S.on.length<S.def.c&&S.gap<=0){const q=S.Q[S.at];if(!S.on.some(o=>o.i===q.i)){if(S.chg&&S.at===S.chg.at&&!S.drew){S.drew=1;S.known=S.known.filter(k=>!k.startsWith(S.chg.i+':'));S.ev.push({k:'change',i:S.chg.i});S.gap=2.6;return;}
   S.at++;const o={...q,p:S.def.p,left:S.def.p,told:0,tell:0,fly:null,wr:0,k:S.at};S.on.push(o);S.gap=S.def.c>1?1.1:.7;if(S.cur<0)S.cur=S.on.length-1;S.ev.push({k:'say',i:o.i,l:o.l,sg:o.sg,gs:o.gs});}}
 for(const o of[...S.on]){if(o.tell>0){o.tell-=dt;if(o.tell<=0)S.ev.push({k:'told',i:o.i});continue;}
  if(o.fly){o.fly.t+=dt;if(o.fly.t>.5){const n=o.fly.n;o.fly=null;if(n===o.nd){S.ok++;S.streak++;const g=60+round(o.left/o.p*40)+min(5,S.streak-1)*10;S.score+=g;if(!o.sg&&!S.known.includes(key(o)))S.known.push(key(o));S.mood[o.i]=min(1,S.mood[o.i]+.3);S.ev.push({k:'right',i:o.i,n,g,st:S.streak,told:o.told});rid(S,o);}else{S.bad++;S.streak=0;o.wr++;o.left-=o.p*.3;S.mood[o.i]=max(0,S.mood[o.i]-.2);S.ev.push({k:'wrong',i:o.i,n});}}continue;}
  if(!hold)o.left-=dt;if(o.left<=0){S.gone++;S.streak=0;S.mood[o.i]=max(0,S.mood[o.i]-.4);S.ev.push({k:'huff',i:o.i,nd:o.nd});rid(S,o);}}
 if(S.at>=S.Q.length&&!S.on.length&&S.ph==='go'&&S.gap<=0){S.ph='show';S.t=0;S.ev.push({k:'show'});}}
export const won=S=>S.win===1,all=S=>S.ok===S.def.N,neat=S=>S.re+S.bad<=1;
// somebody playing it. s 0 to 1: how well they remember
export function bot(S,m,s){if(S.ph!=='go')return;let o=cur(S);if(!o)return;let b=S.cur;S.on.forEach((x,j)=>{if(free(x)&&x.left<S.on[b].left-3&&s>.4)b=j;});if(b!==S.cur&&!(o.told&&!o.fly))return void pick(S,b);if(!free(o)||o.tell>0)return;
 if(o.w===undefined||o.wn!==o.wr+o.told*10){const r=rng(S.seed*13+o.k*77+(m.seed||0)*991+o.wr*5+o.told*3);r();o.wn=o.wr+o.told*10;o.w=S.t+.7+(1-s)*(1+r()*2.6);o.r=r();o.r2=r();}if(S.t<o.w)return;
 if(o.told)return void give(S,o.nd);if(o.sg&&o.r<.25+s)return void give(S,o.nd);if(!o.sg&&S.known.includes(key(o))&&o.r<.12+.9*s)return void give(S,o.nd);if(o.r2<(1-s)*.75){return void give(S,S.opt[floor(o.r*97)%S.opt.length]);}ask(S);}
export function sim(def,seed,s=1,o={}){const S=fresh(def,seed);let n=0;while(S.ph!=='over'&&n++<40000){bot(S,{seed},s);step(S,1/30);S.ev.length=0;}S.steps=n;return S;}
