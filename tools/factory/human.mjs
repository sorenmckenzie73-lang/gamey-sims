// a person, not a robot: sees things late, pushes the stick a little wrong, presses jump early or late
import fs from 'fs';import {CFG,setGame} from './src/course.js';import {World,Bot,step,newBall,H,BR,formAt} from './src/phys.js';
const index=JSON.parse(fs.readFileSync('src/models-index.json')),bf=fs.readFileSync('models.bin'),bin=bf.buffer.slice(bf.byteOffset,bf.byteOffset+bf.length),cache={};
for(const f of fs.readdirSync('games').filter(f=>/json$/.test(f))){const def=JSON.parse(fs.readFileSync('games/'+f));if(!def.pieces||process.argv[2]&&!f.startsWith(process.argv[2]))continue;const out=[];
 for(const help of[0,1]){setGame(def);const w=new World(index,bin,cache);w.nohelp=!help;let F=0,done=0,mt=0,far=0;const N=8;for(let r=0;r<N;r++){let sd=r*7919+13;const rng=()=>(sd=sd*16807%2147483647)/2147483647,gs=()=>(rng()+rng()+rng()+rng()-2)*.87;let b=newBall(w.route[0].x,w.route[0].top+BR+.02,w.route[0].z),bot=new Bot(w,.72,rng),t=rng()*20,t0=t,flag=0,q=[],falls=0,ex=0,nx=0;const D=Math.round(.1/H);
  for(;t<t0+420;t+=H){const LA=.15,ox=b.x,oz=b.z,oy=b.y,ov=b.vy;b.x+=b.vx*LA;b.z+=b.vz*LA;if(!b.on){b.y+=b.vy*LA;b.vy-=(CFG.g||20)*LA;}bot.drive(b,t+LA);b.x=ox;b.z=oz;b.y=oy;b.vy=ov;const J=b.jump>0;b.jump=0;if((nx-=H)<0){nx=.25;ex=gs()*.16;}let a=Math.atan2(b.iz,b.ix)+ex,l=Math.min(1,Math.hypot(b.ix,b.iz));q.push([Math.cos(a)*l,Math.sin(a)*l,b.hold,J?1:0]);const p=q.length>D?q.shift():[0,0,1,0];b.ix=p[0];b.iz=p[1];b.hold=p[2];if(p[3]&&!b._j){b._j=Math.max(H,.05+gs()*.05);}if(b._j){b._j-=H;if(b._j<=0){b._j=0;b.jump=.13;}}
   step(w,b,t);if(b.on?.o?.flag&&b.on.k>flag)flag=b.on.k;if(b.on?.o?.end){done++;mt+=t-t0;break;}
   if(w.lost(b)||w.tower&&flag&&b.y<w.route[flag].top-3||w.tower&&b.on===w.floor&&t-t0>3&&bot._u){falls++;const R=w.route[flag];b=newBall(R.x,R.top+BR+.05,R.z);b.lk=flag;b.fm=formAt(flag);bot.i=-1;bot.i=flag;q=[];bot._u=0;}if(b.y>3)bot._u=1;}
  F+=falls;far+=w.dist(b)/w.len;}
  out.push(`${help?'WITH':'without'} help: finished ${done}/${N}, falls a run ${(F/N).toFixed(1)}, got ${(far/N*100).toFixed(0)}%, ${done?(mt/done).toFixed(0)+' s':''}`);}
 console.log(f.replace('.json','').padEnd(20),out.join('   '));}
