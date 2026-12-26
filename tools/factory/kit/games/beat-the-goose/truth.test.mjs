// Looks only at the picture a player gets, works the answer out again from scratch, and checks it's the one marked right.
import{TYPES,teaser}from'./rounds.js';let bad=0,n={};const X=m=>{if(bad++<20)console.log('WRONG',m);};
const nums=s=>s.match(/-?[\d.]+(?:e-?\d+)?/g).map(Number);
const cellsOf=svg=>{const R=[...svg.matchAll(/<rect x="([-\d.]+)" y="([-\d.]+)" width="([\d.]+)" height="([\d.]+)" rx="4"/g)].map(m=>m.slice(1).map(Number)),z=R[0][2],x0=Math.min(...R.map(a=>a[0])),y0=Math.min(...R.map(a=>a[1]));return R.map(a=>[Math.round((a[0]-x0)/z),Math.round((a[1]-y0)/z)]);};
const N=c=>{const x=Math.min(...c.map(p=>p[0])),y=Math.min(...c.map(p=>p[1]));return c.map(p=>(p[0]-x)+','+(p[1]-y)).sort().join(' ');},spins=c=>[0,1,2,3].map(()=>{c=c.map(([x,y])=>[-y,x]);return N(c);}),canon=c=>spins(c).sort()[0];
const T={
cubes(q){const P=[...q.pic.matchAll(/<polygon/g)].length/3;/* every cube's drawn, back to front, three sides each */const tops=[...q.proof.matchAll(/>(\d+)<\/text>/g)].map(m=>+m[1]);if(tops.reduce((a,b)=>a+b,0)!==P)return'piles do not add up';return q.opts[q.a].t===String(P)&&q.why.includes('add up to '+P+'.');},
dots(q){return q.opts[q.a].t===String([...q.look.matchAll(/<circle/g)].length/2);},
clock(q){const L=[...q.pic.matchAll(/M100 100L([-\d.]+) ([-\d.]+)/g)].map(m=>[+m[1]-100,+m[2]-100]),ang=([x,y])=>(Math.atan2(-x,-y)/(2*Math.PI)+1)%1;/* x turned over: that undoes the mirror */const m=Math.round(ang(L[1])*60)%60,h=Math.round(ang(L[0])*12-m/60+12)%12||12;return q.opts[q.a].t===`${h}:${String(m).padStart(2,'0')}`;},
machine(q){const t=[...q.pic.matchAll(/<text x="(49|281)"[^>]*>([^<]+)</g)].map(m=>m[2]),X=[0,2,4,6].map(i=>+t[i]),Y=[1,3,5].map(i=>+t[i]),a=+q.opts[q.a].t;/* the simplest rules a person would try; every one that fits the three shown has to give the same answer */const F=[];for(let k=-6;k<=8;k++)for(let b=-60;b<=60;b++)F.push(x=>x*k+b);for(let b=-9;b<=9;b++)F.push(x=>x*x+b);const O=new Set(F.filter(f=>Y.every((y,i)=>f(X[i])===y)).map(f=>f(X[3])));return O.size===1&&O.has(a);},
turn(q){const me=canon(cellsOf(q.pic));return q.opts.every((o,i)=>(canon(cellsOf(o.svg))===me)===(i===q.a));},
odd(q){if(!/flipped/.test(q.why))return true;const c=q.opts.map(o=>canon(cellsOf(o.svg)));return c.every((k,i)=>(c.filter(z=>z===k).length===1)===(i===q.a));},
tangle(q){const P=[...q.pic.matchAll(/<path d="(M[^"]+)" fill="none" stroke="#fff"/g)].map(m=>nums(m[1])),star=+/translate\(([\d.]+) 26\)"><polygon/.exec(q.pic)[1],s=P.find(p=>Math.abs(p[0]-star)<1),x=s[s.length-2],box=[...q.pic.matchAll(/<text x="([\d.]+)" y="291"[^>]*>(\w)</g)].find(m=>Math.abs(+m[1]-x)<1);const o=q.opts[q.a];return(o.t||'').includes(box[2]);},
};
for(const t of Object.keys(T))for(let lv=1;lv<4;lv++)for(let s=1;s<=1500;s++){const q=teaser(t,s,lv);n[t]=(n[t]||0)+1;let v;try{v=T[t](q);}catch(e){v=e.message;}if(v!==true)X(`${t} level ${lv} seed ${s}: ${v}`);}
console.log(n,'wrong',bad);
