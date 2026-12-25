import{level,LEVELS,FOOD,need,grade,score,part,close}from'./shop.js';let bad=0;const no=(...a)=>{bad++;if(bad<9)console.log(...a);};
const gs=(r=>()=>{let a=0;for(let i=0;i<12;i++)a+=r();return a-6;})(Math.random),T={};
for(let l=0;l<LEVELS+8;l++)for(let tr=0;tr<20;tr++){const L=level(l,tr);if(L.O.reduce((a,o)=>a+o.q.length,0)!==L.bakes)no('count',l);if(JSON.stringify(level(l,tr))!==JSON.stringify(L))no('not the same twice');
 for(const o of L.O)o.q.forEach((f,i)=>{if(!FOOD[f])no('food',l);if(i&&f===o.q[i-1])no('same twice',l);if(grade(need(o,i),need(o,i))!==3)no('spot on is not spot on');if(grade(need(o,i)*.5,need(o,i)))no('half is fine?',l,need(o,i));if(grade(need(o,i)*1.8,need(o,i)))no('burnt is fine?');if(need(o,i)<2.4)no('too quick',need(o,i));});
 for(const c of L.C)c.forEach((v,i)=>{if(i&&v===c[i-1])no('layer twice');});if(part(l)===0&&(L.C.length||L.guess))no('first part has cakes');
 // people whose sense of time is off by this much
 for(const sd of[.08,.16,.3,.6]){let p=L.C.length*2;for(const o of L.O)o.q.forEach((_,i)=>{const n=need(o,i);p+=grade(Math.max(.2,n*(1+gs()*sd)),n);});(T[sd]??=[0,0,0,0])[score(L,p,50,50*(1+gs()*sd))]++;}}
if(score(level(0),0,20,20)!==0)no('nothing wins');if(close(50,61)||!close(50,59))no('close');
console.log('stars 0 1 2 3 by how far off people are',JSON.stringify(T));console.log(bad?'BAD '+bad:'all good');
