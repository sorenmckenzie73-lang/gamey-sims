// Makes lessons that can always be done, and can't be done by luck: it tries lots of shelves and keeps the ones where the lazy way goes wrong.
import{V,F,fits,think,best,mulberry}from'./learn.js';
export function lesson(seed,o){const R=mulberry(seed),pick=a=>a[Math.floor(R()*a.length)],{job,n=7,m=2,trap,wrong=0,goal,kinds,dry}=o,ks=[...new Set([...(kinds||[]),...job.filter(q=>q[0]==='k').map(q=>q[1])])];
 for(let tr=0;tr<6000;tr++){const pool=ks.length>1?ks:V.k,mk=yes=>{let x;for(let g=0;g<80;g++){x={c:pick(V.c),w:R()<.4?'bow':'',p:pick(V.p),z:pick(V.z),k:pick(pool)};if(yes)for(const[f,v]of job)x[f]=v;if(trap&&R()<.8){const[f,v]=trap;if(yes)x[f]=v;else if(x[f]===v)continue;}if(fits(job,x)===yes)return x;}return x;};
  const ny=Math.ceil(n/2),shelf=[];for(let i=0;i<n;i++)shelf.push(mk(i<ny));const ks2=shelf.map(x=>F.map(f=>x[f]).join());if(new Set(ks2).size<n)continue;
  const par=[];for(let i=0;i<8;i++){let x,g=0;do{x={c:pick(V.c),w:R()<.35?'bow':'',p:pick(V.p),z:pick(V.z),k:pick(pool)};if(i%2)for(const[f,v]of job)x[f]=v;}while((dry&&F.some(f=>x[f]===dry)||fits(job,x)!==!!(i%2)||par.some(q=>F.every(f=>q[f]===x[f])))&&g++<60);par.push(x);}
  if(par.filter(x=>fits(job,x)).length!==4||dry&&par.some(x=>F.some(f=>x[f]===dry)))continue;
  let base=[];if(wrong){const pre=[];for(let i=0;i<4;i++){const x=mk(i%2===0);pre.push([x,fits(job,x)?1:0]);}const bad=Array.from({length:4},(_,i)=>i).sort(()=>R()-.5).slice(0,wrong);bad.forEach(i=>pre[i][1]^=1);base=pre;}
  const good=base.filter(([x,y])=>fits(job,x)===!!y),B=best(shelf,job,par,good,goal);if(B.lo!==m)continue;
  // the lazy way: one yes and one no, picked without thinking, mustn't often work
  let lazy=0,all=0;for(const a of shelf)for(const b of shelf)if(fits(job,a)&&!fits(job,b)){all++;const t=think([...good,[a,1],[b,0]]);if(t&&t!=='lost'&&par.every(x=>fits(t.r,x)===fits(job,x)))lazy++;}
  if(!goal&&m>1&&lazy/all>(m>2?0:.34))continue;for(let i=shelf.length-1;i>0;i--){const j=Math.floor(R()*(i+1));[shelf[i],shelf[j]]=[shelf[j],shelf[i]];}for(let i=7;i>0;i--){const j=Math.floor(R()*(i+1));[par[i],par[j]]=[par[j],par[i]];}
  return{job,shelf,par,base,goal,lo:m,ways:B.ways,tries:tr};}return null;}
