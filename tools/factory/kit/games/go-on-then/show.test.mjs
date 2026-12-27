import{SH,CH,CHN,sim,won,fresh,deal,right,answer,KIND,COL,WHO}from'./show.js';import{P,ALL}from'./prizes.js';import fs from'fs';let bad=0;const X=m=>{if(bad++<20)console.log('BAD',m);};
if(SH.length!==24||CH.length!==6||CHN.length!==6)X('24');for(const i of ALL)if(!fs.existsSync('/home/claude/site/img/things/'+i+'.webp'))X('no picture '+i);if(new Set(ALL.map(i=>P[i].n)).size!==ALL.length)X('two with one name');
// every round there could be can be got right, and the wrong ones on the wall were never on the belt
let n=0;SH.forEach((q,i)=>{for(let s=1;s<300;s++){const S=fresh(q,s*7+i);for(S.r=0;S.r<q.kinds.length;S.r++){deal(S);S.got=[];n++;if(S.L.length!==q.n||new Set(S.L).size!==q.n)X('belt');if(S.kind==='belt'&&(S.wall.filter(x=>S.L.includes(x)).length!==q.n||new Set(S.wall).size!==S.wall.length))X('wall');for(let j=0;j<q.n;j++){const a=answer(S);if(a<0){X('stuck '+S.kind);break;}if(S.kind!=='belt'&&S.wall.filter((_,k)=>right(S,k)).length!==1)X('two right '+S.kind);S.got.push(a);}}}});
console.log(n,'rounds');const f=x=>Math.round(x);
const T={};SH.forEach((q,i)=>{const o=[1,.8,.6,.4,.15].map(s=>{let w=0,t=0,a=0;for(let k=0;k<200;k++){const S=sim(q,i*1000+k+1,s,{log:(S,e)=>{if(e.k==='res'&&S.by>0){const c=T[S.P[S.by].id]??=[0,0,0];c[0]++;c[1]+=S.res;c[2]+=S.top;}}});if(S.ph!=='over')X(q.name+' stuck');w+=won(S);t+=S.steps*.05;a+=S.P[0].score;}return`${(w/200).toFixed(2)} (${f(a/200)}, ${f(t/200)}s)`;});console.log(i,q.name.padEnd(22),o.join(' | '));});
for(const k in T)console.log(k,'proves',T[k][0],'gets it',(T[k][1]/T[k][0]).toFixed(2),'says',(T[k][2]/T[k][0]).toFixed(1));
for(let s=1;s<60;s++){const S=sim({name:'e',lives:3,opp:[],kinds:[]},s,.8);if(S.ph!=='over'||S.all-S.ok!==3)X('endless');}
console.log('bad',bad);
