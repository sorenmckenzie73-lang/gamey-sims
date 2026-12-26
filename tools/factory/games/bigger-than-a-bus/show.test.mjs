import{SH,CH,CHN,sim,won,deal,spot,STEP}from'./show.js';import{SETS,KEYS,get,clear}from'./things.js';let bad=0;const X=m=>{if(bad++<20)console.log('BAD',m);};
if(SH.length!==24||CH.length!==6||CHN.length!==6)X('24 shows');
// every line there could be: the right place is the only right place
let n=0;const U={};for(const k of KEYS)for(const x of[1,1.5,2,2.4])for(let s=1;s<250;s++)for(const len of[4,5,6,7]){const L=deal(k,s,len,x);if(L.length<len+1){U[k+x+len]=1;continue;}n++;if(new Set(L).size!==L.length)X('twice');let line=[L[0]];for(const id of L.slice(1)){const i=spot(k,line,id);line.splice(i,0,id);}for(let i=1;i<line.length;i++){const a=get(k,line[i-1]),b=get(k,line[i]);if(!(a.v<b.v)||!clear(k,a,b,x))X(`${k} ${a.id} ${b.id} too close`);}}
console.log(n,'lines. Not enough to choose from at:',Object.keys(U).join(' ')||'none');
SH.forEach((q,i)=>{for(const k of q.sets)for(let s=1;s<60;s++){const L=deal(k,s,q.n,q.x);if(L.length<q.n+1)X(`${q.name} ${k} only ${L.length-1} of ${q.n}`);}});
SH.forEach((q,i)=>{const o=[1,.75,.5,.25].map(s=>{let w=0,t=0,a=0;for(let k=0;k<200;k++){const S=sim(q,i*1000+k+1,s);if(S.ph!=='over')X(q.name+' stuck');w+=won(S);t+=S.steps*.05;a+=S.P[0].score;}return`${(w/200).toFixed(2)} (${round(a/200)}, ${round(t/200)}s)`;});console.log(i,q.name.padEnd(24),'perfect',o[0],'| good',o[1],'| so-so',o[2],'| guessing',o[3]);});
function round(x){return Math.round(x);}
for(let s=1;s<60;s++){const S=sim({name:'e',lives:3,ramp:1,opp:[]},s,.75);if(S.ph!=='over'||S.all-S.ok!==3)X('endless');}
console.log('bad',bad);
