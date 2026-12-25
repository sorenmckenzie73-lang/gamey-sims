// SWING THING: rules only, no drawing. Everything is plain numbers, so a run can be saved at any moment and carried on exactly.
export const H=1/60,HR=.55,AR=23,RUN=300;
const {hypot,atan2,cos,sin,max,min,abs,PI,floor,exp,sqrt}=Math,cl=(v,a,b)=>v<a?a:v>b?b:v;
export const rnd=w=>{let t=w.s=(w.s+0x6D2B79F5)|0;t=Math.imul(t^t>>>15,1|t);t^=t+Math.imul(t^t>>>7,61|t);return((t^t>>>14)>>>0)/4294967296;};
// ---- the food ----  hp, speed, touch damage, crumbs, radius, weight
export const FOOD=[
 {n:'donut',hp:10,sp:2.5,d:8,xp:1,r:.55,m:1},{n:'fries',hp:7,sp:3.35,d:6,xp:1,r:.45,m:.7},{n:'soda-can',hp:15,sp:2.1,d:8,xp:2,r:.45,m:1,shoot:1},{n:'burger',hp:62,sp:1.7,d:14,xp:5,r:.9,m:3},
 {n:'hot-dog',hp:21,sp:2.2,d:10,xp:2,r:.6,m:1.3,dash:1},{n:'bomb',hp:12,sp:2.8,d:6,xp:2,r:.5,m:1,boom:1},{n:'cheese',hp:26,sp:2.2,d:9,xp:1,r:.7,m:1.5,split:7},{n:'cheese-cut',hp:7,sp:3.6,d:6,xp:1,r:.42,m:.6},
 {n:'popsicle',hp:19,sp:2,d:8,xp:2,r:.5,m:1,shoot:3},{n:'egg',hp:5,sp:2.9,d:4,xp:1,r:.4,m:.5},{n:'crate',hp:14,sp:0,d:0,xp:0,r:.6,m:99,box:1}];
export const BOSS=[{n:'donut-sprinkles',name:'Big Glaze',hp:2300,sp:2.2,d:18,r:1.9,mv:['charge','spray','spawn'],kid:0},{n:'burger-double',name:'The Stack',hp:3700,sp:1.8,d:20,r:2,mv:['slam','spawn','charge','slam'],kid:1},{n:'kitchenfridge',name:'Brrr',hp:5200,sp:1.6,d:20,r:1.8,mv:['spray','slam','spawn','spray'],kid:8},{n:'kitchenmicrowave',name:'Ding',hp:6900,sp:1.7,d:22,r:1.8,mv:['beam','spray','spawn','slam'],kid:5},{n:'cake-birthday',name:'The Cake',hp:9600,sp:1.9,d:24,r:2.1,mv:['charge','beam','slam','spray','spawn'],kid:7}];
export const ARENA=[
 {name:'Breakfast Table',tip:'Big Glaze is coming at 5:00',hp:1,rate:1,k:[[0,[0]],[25,[0,1]],[75,[0,1,2]],[140,[0,1,2,3]],[215,[1,2,3,0]]]},
 {name:'Snack Bar',tip:'Fizz bursts out of the floor',hp:1.28,rate:1.05,haz:'geyser',k:[[0,[1,0]],[30,[1,2]],[80,[4,1,2]],[150,[4,5,2]],[220,[3,4,5,1]]]},
 {name:'Freezer Aisle',tip:'The floor is ice',hp:1.6,rate:1.02,ice:1,k:[[0,[0,9,0]],[30,[9,0,8]],[80,[8,6,9]],[150,[6,8,3,9]],[220,[8,6,3,9]]]},
 {name:'Midnight Kitchen',tip:'Bombs hurt everyone',hp:1.95,rate:1.08,haz:'bomb',k:[[0,[5,1]],[30,[5,6]],[80,[5,4,6]],[150,[2,5,6,3]],[220,[5,3,4,8]]]},
 {name:'The Birthday',tip:'Everyone is invited',hp:2.3,rate:1.12,haz:'geyser',k:[[0,[9,0,1]],[30,[1,6,0,4]],[80,[5,8,6,1]],[150,[3,4,8,5]],[220,[3,5,6,8,4]]]}];
// ---- gear ----  a: ball gear, b: body gear. Five steps each
export const GEAR={
 heavy:{t:'Heavier ball',a:1,s:'Ball hits 25% harder and grows a little'},chain:{t:'Longer chain',a:1,s:'Reach 14% further'},grease:{t:'Cheesy chain',a:1,s:'Ball swings 13% faster'},fire:{t:'Hot sauce',a:1,s:'Hits set food on fire'},zap:{t:'Loose wire',a:1,s:'Hits jump to more food nearby'},
 frost:{t:'Freezer burn',a:1,s:'Hits slow food down, then freeze it'},fizz:{t:'Fizzy core',a:1,s:'Every few hits, the ball explodes'},twin:{t:'Another ball',a:1,s:'One more ball at steps 1 and 4. The rest hit harder'},sprinkle:{t:'Sprinkles',a:1,s:'The ball throws sprinkles outward'},
 shoes:{t:'New shoes',s:'Run 7% faster'},heart:{t:'Big heart',s:'+20 health, and heal 20 now'},magnet:{t:'Sticky hands',s:'Pick things up from 35% further'},snack:{t:'Snack break',s:'Heal slowly, all the time'},helmet:{t:'Pan helmet',s:'Take 9% less damage'},luck:{t:'Lucky star',s:'More double hits and more coins'},wrist:{t:'Strong wrist',s:'Whip is ready 14% sooner and hits harder'}};
export const FUSE={wreck:{t:'Demolition Derby',s:'Every hit sends out a shockwave',of:['heavy','fizz']},comet:{t:'Chilli Comet',s:'The ball leaves a trail of fire',of:['fire','grease']},power:{t:'Power Line',s:'The whole chain is electric',of:['zap','chain']},carousel:{t:'Carousel',s:'Two more balls and a wider swing',of:['twin','shoes']},ice:{t:'Ice Age',s:'Whip freezes everything near you',of:['frost','wrist']},party:{t:'Party Popper',s:'Every smash pops into sprinkles',of:['sprinkle','luck']}};
export const HERO={zip:{name:'Zip',s:'Quick on his feet',cost:0},pogo:{name:'Pogo',s:'Whips twice as often, less health',cost:250},tonk:{name:'Tonk',s:'Huge ball, slow shoes',cost:500},grudge:{name:'Grudge',s:'Starts with two smaller balls',cost:900}};
export const SHOP={hp:{t:'Thicker skin',s:'+10 health',max:5,c:40},pow:{t:'Stronger arm',s:'+6% damage',max:5,c:50},run:{t:'Warm-up',s:'+3% running speed',max:3,c:60},grab:{t:'Long arms',s:'+20% pick-up reach',max:3,c:40},coin:{t:'Piggy bank',s:'+15% coins',max:4,c:50},roll:{t:'Second thoughts',s:'+1 reroll each run',max:3,c:70},life:{t:'Second helping',s:'Get up once each run',max:1,c:400},start:{t:'Packed lunch',s:'Start with one extra pick',max:2,c:200}};
export const price=(k,n)=>floor(SHOP[k].c*(1+n*.8));
export const lev=(w,k)=>w.g[k]||0;
export function stats(w){const L=k=>w.g[k]||0,F=k=>w.f.includes(k),m=w.meta,h=w.hero,balls=1+(L('twin')>0?1:0)+(L('twin')>3?1:0)+(F('carousel')?2:0)+(h==='grudge'?1:0);
  w.st={balls,dmg:11*(1+.25*L('heavy')+.05*max(0,L('twin')-1))*(1+.06*(m.pow||0))*(h==='tonk'?1.35:h==='grudge'?.74:1)*(balls>3?.86:1),br:(.72+.055*L('heavy')+(F('wreck')?.12:0))*(h==='tonk'?1.28:h==='grudge'?.85:1),L:2.7*(1+.14*L('chain'))*(F('carousel')?1.18:1),spin:9.2*(1+.13*L('grease')),
   sp:5.6*(1+.07*L('shoes')+.03*(m.run||0))*(h==='zip'?1.09:h==='tonk'?.92:1),mx:100+20*L('heart')+10*(m.hp||0)-(h==='pogo'?20:0),mag:1.9*(1+.35*L('magnet')+.2*(m.grab||0)),reg:.45*L('snack'),arm:1-.09*L('helmet'),crit:.05+.06*L('luck'),coin:(1+.2*L('luck'))*(1+.15*(m.coin||0)),wcd:4.2*(1-.14*L('wrist'))*(h==='pogo'?.52:1),wd:1.35+.12*L('wrist')};return w.st;}
export function newRun({arena=0,hero='zip',meta={},seed=1,gear=null,daily=0}={}){const w={v:1,s:seed|0,arena,hero,meta,daily,t:0,g:{},f:[],x:0,z:0,vx:0,vz:0,hp:100,ang:0,av:3,bl:2,whip:0,wcd:0,inv:0,lv:1,xp:0,need:5,pick:meta.start||0,roll:1+(meta.roll||0),life:meta.life||0,coins:0,kills:0,combo:0,ct:0,best:0,e:[],sh:[],p:[],zo:[],fl:[],id:1,sp:0,el:0,boss:0,done:'',endless:0,hc:0,spr:0,hz:6,face:0,took:0,cards:null,nohit:0,whips:0};
  if(gear)for(const k of gear)w.g[k]=(w.g[k]||0)+1;stats(w);w.hp=w.st.mx;for(let i=0;i<5;i++)crate(w);w.ev=[];return w;}
const inR=(x,z,r)=>{const d=hypot(x,z);return d>r?[x/d*r,z/d*r]:[x,z];};
function crate(w){const a=rnd(w)*6.283,d=6+rnd(w)*(AR-8);spawn(w,10,cos(a)*d,sin(a)*d);}
export function scale(w){const A=ARENA[w.arena];return (1+(A.hp-1)*min(1,.35+w.t/150))*(1+w.t/210+(w.endless?w.endless*.45:0));}
export function spawn(w,k,x,z,el=0){if(w.e.length>=150&&!el)return;const q=FOOD[k];[x,z]=inR(x,z,AR-.8);const m=q.box?1:scale(w)*(el?15:1),e={i:w.id++,k,x,z,vx:0,vz:0,hp:q.hp*m,mx:q.hp*m,r:q.r*(el?1.8:1),t:1+rnd(w)*2,st:0,h:0,sl:0,fz:0,bu:0,fl:0,b:.55,el,a:0};w.e.push(e);return e;}
function ring(w,k,el){let x,z,n=0;do{const a=rnd(w)*6.283,d=11+rnd(w)*4;x=w.x+cos(a)*d;z=w.z+sin(a)*d;}while(hypot(x,z)>AR-1&&++n<14);return spawn(w,k,x,z,el);}
export function spawnBoss(w,n){const B=BOSS[n],a=atan2(-w.z,-w.x),e={i:w.id++,k:-1,B:n,x:cos(a)*9+w.x*.2,z:sin(a)*9+w.z*.2,vx:0,vz:0,hp:B.hp*(1+w.endless*.7),r:B.r,t:2.4,st:0,mvi:0,h:0,sl:0,fz:0,bu:0,fl:0,b:1.4,el:0,a:0};e.mx=e.hp;w.e.push(e);w.boss=e.i;w.ev.push(['boss',n]);}
const drop=(w,k,x,z,v=1)=>{if(w.p.length>170&&k===0){const q=w.p.find(p=>p.k===0);if(q){q.v+=v;return;}}w.p.push({k,x,z,v,t:0,vx:(rnd(w)-.5)*4,vz:(rnd(w)-.5)*4,g:0});};
export function hurt(w,e,d,kx=0,kz=0,why=''){if(e.hp<=0)return;const q=e.B!=null?BOSS[e.B]:FOOD[e.k];e.hp-=d;e.fl=1;const m=e.B!=null?9:q.m*(e.el?3.5:1);e.vx+=kx/m;e.vz+=kz/m;w.ev.push(['dmg',e.x,e.z,d,why,e.r]);if(e.hp>0)return;
  if(e.k===10){w.ev.push(['crate',e.x,e.z]);const r=rnd(w);if(r<.34)drop(w,3,e.x,e.z);else if(r<.48)drop(w,4,e.x,e.z);else for(let i=0;i<4;i++)drop(w,2,e.x,e.z);return;}
  w.kills++;w.combo++;w.ct=2.2;w.best=max(w.best,w.combo);w.ev.push(['kill',e.x,e.z,e.k,e.r,e.B??-1,e.el]);
  if(e.B!=null){w.boss=0;for(let i=0;i<14;i++)drop(w,2,e.x,e.z);drop(w,5,e.x,e.z);w.sh=[];w.zo=[];if(!w.endless){w.done='win';}else w.endless++;w.ev.push(['bossdead',e.B]);return;}
  drop(w,0,e.x,e.z,q.xp*(e.el?8:1));if(e.el)drop(w,5,e.x,e.z);if(rnd(w)<.045*w.st.coin)drop(w,2,e.x,e.z);if(rnd(w)<.006)drop(w,3,e.x,e.z);
  if(q.boom)zone(w,e.x,e.z,2.1,.5,18,1);if(q.split)for(let i=0;i<2;i++){const c=spawn(w,q.split,e.x+rnd(w)-.5,e.z+rnd(w)-.5);if(c)c.b=.2;}
  if(w.f.includes('party')&&w.kills%2===0)for(let i=0;i<5;i++)sprinkle(w,e.x,e.z,i*1.257+w.kills);}
function sprinkle(w,x,z,a){if(w.fl.length<90)w.fl.push({k:0,x,z,vx:cos(a)*11,vz:sin(a)*11,l:.75,h:[]});}
function zone(w,x,z,r,T,d,all=0){if(w.zo.length<40)w.zo.push({x,z,r,t:0,T,d,all});}
function shot(w,x,z,a,v,d){if(w.sh.length<90)w.sh.push({x,z,vx:cos(a)*v,vz:sin(a)*v,l:4.5,d});}
function blast(w,x,z,r,d,skip){w.ev.push(['blast',x,z,r]);for(const e of w.e)if(e.i!==skip&&e.hp>0&&hypot(e.x-x,e.z-z)<r+e.r){const a=atan2(e.z-z,e.x-x);hurt(w,e,d,cos(a)*7,sin(a)*7,'b');}}
function bite(w,d,why){if(w.inv>0||w.done)return;d*=w.st.arm*(w.t<90?.75:.9);w.hp-=d;w.inv=w.t<90?1.4:1;w.took++;w.combo=0;w.ev.push(['ouch',d,why]);if(w.hp<=0){if(w.life>0){w.life--;w.hp=w.st.mx*.6;w.inv=2.5;w.ev.push(['up']);blast(w,w.x,w.z,7,60);return;}w.hp=0;w.done='dead';w.ev.push(['dead']);}}
export const balls=w=>{const n=w.st.balls,o=[];for(let i=0;i<n;i++){const a=w.ang+i/n*6.28319;o.push([w.x+cos(a)*w.bl,w.z+sin(a)*w.bl]);}return o;};
export function whip(w){if(w.wcd>0||w.done||w.cards)return false;w.whip=.6;w.wcd=w.st.wcd;w.whips++;w.ev.push(['whip']);if(w.f.includes('ice')){w.ev.push(['freeze',w.x,w.z]);for(const e of w.e)if(e.B==null&&!FOOD[e.k].box&&hypot(e.x-w.x,e.z-w.z)<6.5)e.fz=2;}return true;}
const grid=new Map();
export function step(w,ix,iz,h=H){if(w.done||w.cards)return;const S=w.st,A=ARENA[w.arena];w.t+=h;
  let l=hypot(ix,iz);if(l>1){ix/=l;iz/=l;}const acc=A.ice?4.2:13,k=1-exp(-acc*h),ox=w.vx,oz=w.vz;w.vx+=(ix*S.sp-w.vx)*k;w.vz+=(iz*S.sp-w.vz)*k;w.x+=w.vx*h;w.z+=w.vz*h;const r0=hypot(w.x,w.z);if(r0>AR-HR){[w.x,w.z]=inR(w.x,w.z,AR-HR);}if(l>.1)w.face=atan2(ix,iz);
  // the ball: a weight on a chain. Turning your body pumps it, exactly like the real thing
  {const ax=(w.vx-ox)/h,az=(w.vz-oz)/h,tx=-sin(w.ang),tz=cos(w.ang),L=S.L*(w.whip>0?1.5:1);w.av-=(ax*tx+az*tz)/max(1.2,w.bl)*h*.5;const dir=w.av<0?-1:1,base=(S.spin*(l>.1?1:.62)*(w.whip>0?2.1:1))/L,cap=base*1.9;if(abs(w.av)<base)w.av+=dir*(base-abs(w.av))*(1-exp(-(w.whip>0?16:2.6)*h));else w.av-=dir*(abs(w.av)-base)*(1-exp(-1.1*h));w.av=cl(w.av,-cap,cap);w.ang+=w.av*h;const want=L*cl(.55+abs(w.av)/(S.spin/S.L)*.5,.5,1);w.bl+=(want-w.bl)*(1-exp(-9*h));}
  w.whip=max(0,w.whip-h);w.wcd=max(0,w.wcd-h);w.inv=max(0,w.inv-h);w.ct-=h;if(w.ct<0)w.combo=0;if(S.reg)w.hp=min(S.mx,w.hp+S.reg*h);
  // spawning: always from a visible puff, never on top of you
  if(!w.boss||w.endless){const wave=.5+.5*sin(w.t*.21),ph=min(1,w.t/240),want=(A.rate*(1.05+ph*3.1+w.endless*.7))*(.7+.6*wave);w.sp+=want*h;let ks=A.k[0][1];for(const[a,b]of A.k)if(w.t>=a)ks=b;while(w.sp>=1){w.sp--;const K=ks[floor(rnd(w)*ks.length)];if(K===9||K===1){const e=ring(w,K);if(e)for(let i=0;i<(w.t<30||K===9?1:2);i++)spawn(w,K,e.x+rnd(w)*2-1,e.z+rnd(w)*2-1);}else ring(w,K);}}
  const ELT=[46,115,185,245];if(!w.endless&&w.el<ELT.length&&w.t>=ELT[w.el]){w.el++;const ks=A.k[min(A.k.length-1,w.el)][1];ring(w,ks[w.el%ks.length],1);w.ev.push(['elite']);}
  if(!w.endless&&w.t>=RUN&&!w.boss&&w.bossed!==1){w.bossed=1;spawnBoss(w,w.arena);}if(w.endless&&!w.boss&&(w.et=(w.et||0)+h)>75){w.et=0;spawnBoss(w,(w.arena+w.endless)%5);}
  if((w.hc+=h)>13){w.hc=0;if(w.e.filter(e=>e.k===10).length<5)crate(w);}
  if(A.haz&&(w.hz-=h)<0){w.hz=A.haz==='bomb'?4.4:3.3;const a=rnd(w)*6.283,d=rnd(w)*5;const[x,z]=inR(w.x+w.vx*.5+cos(a)*d,w.z+w.vz*.5+sin(a)*d,AR-1);zone(w,x,z,1.9,1.35,13,1);}
  // food
  grid.clear();for(const e of w.e){const c=(floor(e.x/2)+50)*1000+floor(e.z/2)+50;const g=grid.get(c);g?g.push(e):grid.set(c,[e]);}
  for(const e of w.e){if(e.hp<=0)continue;e.fl=max(0,e.fl-h*7);e.h=max(0,e.h-h);if(e.bu>0){e.bu-=h;e.bt=(e.bt||0)+h;if(e.bt>.4){e.bt=0;hurt(w,e,S.dmg*(.13+.075*lev(w,'fire')),0,0,'f');if(e.hp<=0)continue;}}
    if(e.b>0){e.b-=h;continue;}if(e.k===10)continue;const q=e.B!=null?BOSS[e.B]:FOOD[e.k],dx=w.x-e.x,dz=w.z-e.z,d=hypot(dx,dz)||1,ux=dx/d,uz=dz/d;e.vx*=exp(-5*h);e.vz*=exp(-5*h);let sx=0,sz=0;
    if(e.fz>0)e.fz-=h;else{let v=q.sp*(e.el?.85:1)*(1+min(.25,w.t/1400))*(e.sl>0?1-.09*lev(w,'frost'):1);e.sl=max(0,e.sl-h);
      if(e.B!=null)[sx,sz]=bossMove(w,e,q,h,ux,uz,d,v);else{
        if(q.shoot&&d<8.5){if(e.t-h>.45||e.st)e.t-=h;else if((w.sq||0)<=w.t){e.t-=h;w.sq=w.t+(q.shoot>1?1.05:.6)-min(.25,w.t/1200);}v*=d<6?-.35:.1;if(e.t<.45&&!e.st){e.st=1;w.ev.push(['aim',e.i]);}if(e.t<0){e.t=2.9+rnd(w);e.st=0;const a=atan2(uz,ux),n=q.shoot;for(let i=0;i<n;i++)shot(w,e.x,e.z,a+(i-(n-1)/2)*.42,4.7,8+w.arena);}}
        else if(q.dash){e.t-=h;if(e.st===1){v=0;if(e.t<0){e.st=2;e.t=.55;e.a=atan2(uz,ux);}}else if(e.st===2){sx=cos(e.a)*9.5;sz=sin(e.a)*9.5;v=0;if(e.t<0){e.st=0;e.t=2.9+rnd(w);}}else if(e.t<0&&d<7){e.st=1;e.t=.8;}}
        if(v){sx=ux*v;sz=uz*v;}}
      // don't stand inside each other
      const cx=floor(e.x/2)+50,cz=floor(e.z/2)+50;let n=0;for(let i=-1;i<2;i++)for(let j=-1;j<2;j++)for(const o of grid.get((cx+i)*1000+cz+j)||[]){if(o===e||o.b>0||n>6)continue;const ax=e.x-o.x,az=e.z-o.z,dd=hypot(ax,az),m=(e.r+o.r)*.92;if(dd<m&&dd>.001){n++;const f=(m-dd)/dd*(o.k===10?6:3.4);sx+=ax*f;sz+=az*f;}}}
    e.x+=(sx+e.vx)*h;e.z+=(sz+e.vz)*h;if(hypot(e.x,e.z)>AR-e.r)[e.x,e.z]=inR(e.x,e.z,AR-e.r);
    if(d<e.r+HR-.08&&e.fz<=0)bite(w,q.d*(e.el?1.4:1)*(1+w.arena*.09),q.n);}
  // hits
  const B=balls(w),spd=abs(w.av)*w.bl,whi=w.whip>0;
  for(let bi=0;bi<B.length;bi++){const[bx,bz]=B[bi],dir=w.av<0?-1:1,a=w.ang+bi/B.length*6.28319,tx=-sin(a)*dir,tz=cos(a)*dir;
    for(const e of w.e){if(e.hp<=0||e.h>0||e.b>.3)continue;const dd=hypot(e.x-bx,e.z-bz);if(dd>e.r+S.br)continue;e.h=.22;const crit=rnd(w)<S.crit,p=S.dmg*cl(spd/9,.5,2.1)*(whi?S.wd:1)*(crit?2:1)*(.9+rnd(w)*.2),kf=9+spd*.7;
      w.ev.push(['hit',e.x,e.z,spd,crit?1:0,e.k]);if(lev(w,'fire'))e.bu=1.7+lev(w,'fire')*.3;if(lev(w,'frost')){e.sl=1.6;if(e.B==null&&rnd(w)<.05*lev(w,'frost'))e.fz=1.2;}
      hurt(w,e,p,tx*kf+(e.x-w.x)*1.2,tz*kf+(e.z-w.z)*1.2,crit?'c':'');
      const z=lev(w,'zap');if(z){let last=e,seen=[e.i];for(let i=0;i<z+(w.f.includes('power')?2:0);i++){let b=null,bd=4.4;for(const o of w.e)if(o.hp>0&&o.k!==10&&!seen.includes(o.i)){const D=hypot(o.x-last.x,o.z-last.z);if(D<bd){bd=D;b=o;}}if(!b)break;w.ev.push(['zap',last.x,last.z,b.x,b.z]);seen.push(b.i);hurt(w,b,p*.34,0,0,'z');last=b;}}
      if(w.f.includes('wreck'))blast(w,e.x,e.z,1.9,S.dmg*.45,e.i);else if(lev(w,'fizz')&&++w.fz>=9-lev(w,'fizz')){w.fz=0;blast(w,bx,bz,1.9+lev(w,'fizz')*.16,S.dmg*(.8+.14*lev(w,'fizz')));}}
    for(const s of w.sh)if(hypot(s.x-bx,s.z-bz)<S.br+.35){s.l=0;w.ev.push(['block',s.x,s.z]);}
    if(w.f.includes('comet')&&(w.cm=(w.cm||0)+h/B.length)>.12){w.cm=0;w.fl.push({k:1,x:bx,z:bz,vx:0,vz:0,l:1.5,c:0});}}
  w.fz??=0;if(w.f.includes('power'))for(const[bx,bz]of B)for(const e of w.e){if(e.hp<=0||e.h>0||e.k===10||e.b>0)continue;const t=cl(((e.x-w.x)*(bx-w.x)+(e.z-w.z)*(bz-w.z))/(w.bl*w.bl),0,1);if(hypot(e.x-w.x-(bx-w.x)*t,e.z-w.z-(bz-w.z)*t)<e.r+.15){e.h=.3;w.ev.push(['zap',w.x+(bx-w.x)*t,w.z+(bz-w.z)*t,e.x,e.z]);hurt(w,e,S.dmg*.4,(e.x-w.x)*2,(e.z-w.z)*2,'z');}}
  const sl=lev(w,'sprinkle');if(sl&&(w.spr+=h)>1.15-sl*.13){w.spr=0;const n=1+sl;for(let i=0;i<n;i++)sprinkle(w,B[0][0],B[0][1],w.ang+(i-(n-1)/2)*.42);}
  for(const f of w.fl){f.l-=h;f.x+=f.vx*h;f.z+=f.vz*h;if(f.k===0){for(const e of w.e)if(e.hp>0&&e.k!==10&&!f.h.includes(e.i)&&hypot(e.x-f.x,e.z-f.z)<e.r+.25){f.h.push(e.i);if(f.h.length>1+(sl>2?1:0))f.l=0;hurt(w,e,S.dmg*(.3+.05*sl),f.vx*.2,f.vz*.2,'s');break;}}else if((f.c+=h)>.35){f.c=0;for(const e of w.e)if(e.hp>0&&e.k!==10&&hypot(e.x-f.x,e.z-f.z)<e.r+.6)hurt(w,e,S.dmg*.3,0,0,'f');}}
  for(const s of w.sh){s.l-=h;s.x+=s.vx*h;s.z+=s.vz*h;if(hypot(s.x,s.z)>AR+1)s.l=0;if(hypot(s.x-w.x,s.z-w.z)<HR+.22&&s.l>0&&w.inv<=0){s.l=0;bite(w,s.d,'shot');}}
  for(const z of w.zo){z.t+=h;if(z.t>=z.T&&!z.x1){z.x1=1;if(z.all)blast(w,z.x,z.z,z.r,z.d*2.2*sqrt(scale(w)));else w.ev.push(['blast',z.x,z.z,z.r]);if(hypot(z.x-w.x,z.z-w.z)<z.r+HR*.5)bite(w,z.d*(1+w.arena*.07),'boom');}}
  if(w.beam){const b=w.beam,e=w.e.find(e=>e.i===w.boss);b.t+=h;if(!e||b.t>b.T)w.beam=null;else{b.a+=b.w*h*(b.t>1.1?1:.0);b.x=e.x;b.z=e.z;if(b.t>1.1)for(let i=0;i<b.n;i++){const a=b.a+i/b.n*6.283,rx=w.x-e.x,rz=w.z-e.z,al=rx*cos(a)+rz*sin(a);if(al>0&&al<15&&abs(-rx*sin(a)+rz*cos(a))<HR+.22)bite(w,14,'beam');}}}
  // picking up
  for(const p of w.p){p.t+=h;p.vx*=exp(-4*h);p.vz*=exp(-4*h);const dx=w.x-p.x,dz=w.z-p.z,d=hypot(dx,dz)||1;if(p.t>.35&&d<S.mag+(p.k===5?.6:0))p.g=1;if(p.g){p.g+=h*3;const v=5+p.g*7;p.vx=dx/d*v;p.vz=dz/d*v;}p.x+=p.vx*h;p.z+=p.vz*h;if(d<HR+.35&&p.t>.25){p.done=1;const k=p.k;w.ev.push(['get',k,p.x,p.z]);if(k===0)gain(w,p.v);if(k===2)w.coins+=S.coin;if(k===3)w.hp=min(S.mx,w.hp+25);if(k===4)for(const o of w.p)if(o.k<3)o.g=1;if(k===5){w.pick++;w.coins+=5*S.coin;}}}
  w.e=w.e.filter(e=>e.hp>0);w.sh=w.sh.filter(s=>s.l>0);w.fl=w.fl.filter(f=>f.l>0);w.p=w.p.filter(p=>!p.done);w.zo=w.zo.filter(z=>z.t<z.T+.1);
  if(w.pick>0&&!w.cards&&!w.done)deal(w);}
function bossMove(w,e,q,h,ux,uz,d,v){e.t-=h;const mad=e.hp<e.mx*.5?1:0;if(e.st===0){if(e.t<0){const m=q.mv[e.mvi++%q.mv.length];e.st=m;e.t=m==='charge'?.95:m==='beam'?4.8:m==='slam'?1.6:.7;e.n=0;e.a=atan2(uz,ux);w.ev.push(['tell',m,e.i]);if(m==='beam')w.beam={x:e.x,z:e.z,a:e.a+.8,w:(rnd(w)<.5?-1:1)*(.62+mad*.2),n:2+mad,t:0,T:4.6};}return[ux*v,uz*v];}
  if(e.st==='charge'){if(e.t<0){e.st='go';e.t=.8;}else e.a=atan2(uz,ux);return[0,0];}
  if(e.st==='go'){if(e.t<0||hypot(e.x,e.z)>AR-e.r-.1){if(mad&&!e.n){e.n=1;e.st='charge';e.t=.7;}else{e.st=0;e.t=1.7;}w.ev.push(['thump',e.x,e.z]);}return[cos(e.a)*13,sin(e.a)*13];}
  if(e.st==='spray'){if(e.t<0){const n=10+w.arena*2+mad*4;for(let i=0;i<n;i++)shot(w,e.x,e.z,e.a+i/n*6.283+e.n*.2,4.6,9+w.arena);e.a+=.1;if(++e.n>=2+mad){e.st=0;e.t=2;}else e.t=.65;}return[0,0];}
  if(e.st==='slam'){if(!e.n){e.n=1;const n=5+mad*3;zone(w,w.x,w.z,2.5,1.15,18);for(let i=0;i<n;i++){const a=i/n*6.283+rnd(w),r=4+rnd(w)*3;const[x,z]=inR(w.x+cos(a)*r,w.z+sin(a)*r,AR-1);zone(w,x,z,2,1.25+rnd(w)*.4,16);}}if(e.t<0){e.st=0;e.t=1.8;}return[0,0];}
  if(e.st==='spawn'){if(e.t<0){for(let i=0;i<5+mad*2;i++){const a=i*1.1;spawn(w,q.kid,e.x+cos(a)*3,e.z+sin(a)*3);}e.st=0;e.t=2;}return[0,0];}
  if(e.st==='beam'){if(e.t<0){e.st=0;e.t=1.8;}return[0,0];}return[0,0];}
function gain(w,v){w.xp+=v;while(w.xp>=w.need){w.xp-=w.need;w.lv++;w.need=floor(5+w.lv*3.1+w.lv*w.lv*.42);w.pick++;w.ev.push(['level',w.lv]);}}
// ---- three cards ----
export function options(w){const o=[],A=Object.keys(GEAR),na=A.filter(k=>GEAR[k].a&&w.g[k]).length,nb=A.filter(k=>!GEAR[k].a&&w.g[k]).length;for(const k of A){const n=w.g[k]||0;if(n>=5)continue;if(!n&&(GEAR[k].a?na>=5:nb>=5))continue;let q=n?1.5:1;for(const f in FUSE)if(FUSE[f].of.includes(k)&&FUSE[f].of.some(x=>x!==k&&w.g[x]))q+=.5;o.push([k,q]);}return o;}
export const fusions=w=>Object.keys(FUSE).filter(f=>!w.f.includes(f)&&FUSE[f].of.every(k=>(w.g[k]||0)>=(k==='shoes'||k==='wrist'||k==='luck'?2:3)));
export function deal(w){const c=[],f=fusions(w);if(f.length)c.push('*'+f[0]);let o=options(w);while(c.length<3&&o.length){let s=0;for(const q of o)s+=q[1];let r=rnd(w)*s,i=0;while((r-=o[i][1])>0&&i<o.length-1)i++;c.push(o[i][0]);o.splice(i,1);}while(c.length<3)c.push(c.includes('+heal')?'+coin':'+heal');w.cards=[...new Set(c)];}
export function reroll(w){if(w.roll<1||!w.cards)return false;w.roll--;deal(w);return true;}
export function choose(w,i){const c=w.cards?.[i];if(!c)return null;w.cards=null;w.pick--;w.inv=max(w.inv,.8);if(c==='+heal')w.hp=min(w.st.mx,w.hp+40);else if(c==='+coin')w.coins+=15;else if(c[0]==='*')w.f.push(c.slice(1));else w.g[c]=(w.g[c]||0)+1;const m=w.st.mx;stats(w);if(c==='heart')w.hp=min(w.st.mx,w.hp+20+(w.st.mx-m)*0);if(w.pick>0)deal(w);return c;}
export function goEndless(w){w.endless=1;w.done='';w.et=0;w.bossed=1;w.hp=max(w.hp,w.st.mx*.6);w.inv=2;}
// ---- a robot player ----  s: 0 hopeless to 1 sharp
const DIRS=[];for(let i=0;i<16;i++)DIRS.push([cos(i*PI/8),sin(i*PI/8)]);
export function think(w,s,m){m.t=(m.t||0)-H;if(m.t>0)return m;m.t=.09+(1-s)*.32;let bx=0,bz=0,bs=-1e9;const reach=w.st.L;for(const[dx,dz]of[[0,0],...DIRS]){let q=dx||dz?0:-1.2;for(const T of[.25,.6]){const x=w.x+dx*w.st.sp*T,z=w.z+dz*w.st.sp*T;for(const e of w.e){if(e.k===10){continue;}const d=hypot(e.x+(e.st===2||e.st==='go'?cos(e.a)*11*T:0)-x,e.z+(e.st===2||e.st==='go'?sin(e.a)*11*T:0)-z)-e.r-HR;if(d<1.5)q-=(1.5-d)*(1.5-d)*7;else if(d<reach+1.2)q+=.32;}
      for(const h of w.sh){const d=hypot(h.x+h.vx*T-x,h.z+h.vz*T-z);if(d<1.3)q-=(1.3-d)*8;}for(const o of w.zo)if(o.t<o.T&&hypot(o.x-x,o.z-z)<o.r+.8)q-=9;if(w.beam){for(let i=0;i<w.beam.n;i++){const a=w.beam.a+w.beam.w*T+i/w.beam.n*6.283,rx=x-w.beam.x,rz=z-w.beam.z;if(rx*cos(a)+rz*sin(a)>0&&abs(-rx*sin(a)+rz*cos(a))<1.4)q-=9;}}
      const r=hypot(x,z);if(r>AR-4)q-=(r-AR+4)*1.3;}
    let gd=9,g=0;for(const p of w.p){const d=hypot(p.x-w.x-dx*3,p.z-w.z-dz*3);if(d<gd){gd=d;g=p.k===3&&w.hp<w.st.mx*.6||p.k===5?3:1;}}q+=(9-gd)*.25*(g||1);if(!w.boss){let c=8;for(const e of w.e)if(e.k!==10){const d=hypot(e.x-w.x-dx*2,e.z-w.z-dz*2);if(d<c)c=d;}if(c>reach+1)q-=(c-reach)*.35;}else{const b=w.e.find(e=>e.i===w.boss);if(b)q-=max(0,hypot(b.x-w.x-dx*2,b.z-w.z-dz*2)-reach-1.5)*.9;}
    q+=(rnd(m.r??={s:7})-.5)*(1-s)*13;if(q>bs){bs=q;bx=dx;bz=dz;}}m.x=bx;m.z=bz;let near=0;for(const e of w.e)if(e.k!==10&&hypot(e.x-w.x,e.z-w.z)<w.st.L*1.6)near++;m.w=near>=(s>.5?4:6)&&rnd(m.r)<.3+s*.7;return m;}
export function pickCard(w,s,r){const c=w.cards,f=c.findIndex(q=>q[0]==='*');if(f>=0)return f;if(rnd(r)>s)return floor(rnd(r)*c.length);let b=0,bs=-1;c.forEach((k,i)=>{let q=GEAR[k]?.a?2:1;if(w.g[k])q+=1.5;if(w.hp<w.st.mx*.4&&(k==='heart'||k==='+heal'))q+=3;for(const x in FUSE)if(FUSE[x].of.includes(k)&&FUSE[x].of.some(y=>w.g[y]))q+=.8;if(k==='twin')q+=1;if(q>bs){bs=q;b=i;}});return b;}
