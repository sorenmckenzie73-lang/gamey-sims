// a new player on a keyboard or thumb stick: full push or nothing, jumps too early or too late, taps or holds, lets go late after landing
import fs from 'fs';const D=process.argv[2]||'src';const {CFG,setGame}=await import(`./${D}/course.js`);const {World,step,newBall,H,BR,formAt}=await import(`./${D}/phys.js`);
const index=JSON.parse(fs.readFileSync('src/models-index.json')),bf=fs.readFileSync('models.bin'),bin=bf.buffer.slice(bf.byteOffset,bf.byteOffset+bf.length),cache={},G='/home/claude/nw/site/g/';
let TF=0,TJ=0;
for(const f of fs.readdirSync(G)){const def=JSON.parse(fs.readFileSync(G+f));if(!def.pieces||process.argv[3]&&!f.startsWith(process.argv[3]))continue;setGame(def);const w=new World(index,bin,cache);let F=0,done=0,far=0,mt=0,jumps=0,slid=0,shortf=0;const N=6;
 for(let r=0;r<N;r++){let sd=r*7919+13;const rng=()=>(sd=sd*16807%2147483647)/2147483647,gs=()=>(rng()+rng()+rng()+rng()-2)*.87;
  const st=k=>{const o=w.route[k],b=newBall(o.x,o.top+BR+.05,o.z);b.lk=k;b.fm=formAt(k);return b;};
  let t=rng()*9,b=st(0),flag=0,wait=.4,mode='wait',jt=0,hold=0,ex=0,lp=0,late=0,was=null,used=0;const P=[0,0,0,0,0];
  for(let T=0;T<300;T+=H,t+=H){const k=b.lk,j=w.route[Math.min(k+1,w.route.length-1)],c=w.route[k];w.pose(j,t,b.trig[j.id]??-1,P);const jx=P[0],jz=P[2];w.pose(c,t,b.trig[c.id]??-1,P);const cx=P[0],cz=P[2];
   let dx=jx-b.x,dz=jz-b.z,d=Math.hypot(dx,dz)||1;const A=Math.atan2(dz,dx)+ex;const on=!!b.on;
   if(on&&!was){mode='land';late=.12+rng()*.2;}was=on;
   if(mode==='land'){late-=H;if(late<=0){mode='wait';wait=.15+rng()*.35;ex=gs()*.2;if(CFG.run||CFG.auto||w.route[b.lk].o.fall)wait=0;}}
   else if(mode==='wait'){b.ix=(cx-b.x)>.35||(cx-b.x)<-.35?Math.sign(cx-b.x)*.6:0;b.iz=Math.abs(cz-b.z)>.35?Math.sign(cz-b.z)*.6:0;if(CFG.auto){b.ix=b.iz=0;}wait-=H;if(wait<=0){mode='go';lp=gs()*.28+.12;}}
   if(mode==='go'||mode==='air'||mode==='land'){b.ix=Math.cos(A);b.iz=Math.sin(A);if(mode==='air'&&b.vy<0&&d<.7){b.ix=b.iz=0;}}
   if(mode==='go'){const ux=dx/d,uz=dz/d,ha=Math.abs(ux*-Math.sin(c.a)+uz*Math.cos(c.a))>.6?c.L*.46:c.W*.46,e=ha-((b.x-cx)*ux+(b.z-cz)*uz);const sp=Math.max(1,Math.hypot(b.vx,b.vz));if(on&&e/sp<lp+.02||!on||CFG.auto){if(!CFG.auto){b.jump=.17;}hold=.08+rng()*.3;mode='air';jumps++;}}
   hold-=H;b.hold=hold>0||CFG.auto?1:0;step(w,b,t);
   if(b.on?.o?.flag&&b.on.k>flag)flag=b.on.k;if(b.on?.o?.end){done++;mt+=T;break;}if(mode==='air'&&on&&b.on&&b.vy<1){/* never left */late=.1;}
   if(w.lost(b)||w.tower&&b.on===w.floor&&T>3&&used||w.tower&&flag&&b.y<w.route[flag].top-3){if(mode==='wait'||mode==='land'&&late<.12)slid++;F++;b=st(flag);mode='wait';wait=.4;was=null;used=0;}if(b.y>3)used=1;if(mode==='air'&&on&&!hold)mode='land';
   if(mode==='air'&&on&&hold<-.6){mode='go';lp=.2;}}
  far+=w.dist(b)/w.len;}
 TF+=F;TJ+=jumps;console.log(f.replace('.json','').padEnd(20),`finished ${done}/${N}`,`falls a run ${(F/N).toFixed(1)}`,`falls per 10 jumps ${(F/jumps*10).toFixed(1)}`,`reached ${(far/N*100)|0}%`,`slid off ${slid}`);}
console.log('ALL falls per 10 jumps',(TF/TJ*10).toFixed(2));
