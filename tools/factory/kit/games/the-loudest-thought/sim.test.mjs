import{sim,steady,fresh,step,bot,show}from'./sim.js';import{SH,rnd}from'./shows.js';let bad=0;const X=m=>{bad++;console.log('BAD',m);};const o=[];
SH.forEach((l,i)=>{const e=show(l);if(new Set(e.ev.map(x=>x.w)).size!==e.ev.length||e.ev.some(x=>!x.w))X(i+' words');const R=[1,.75,.5,.3].map(x=>[0,1,2,3].map(s=>sim(l,x,s)));o.push([i,...R.map(r=>r.filter(S=>S.over===1).length+'w '+(r.reduce((a,S)=>a+steady(S),0)/4).toFixed(2)+' m'+r.reduce((a,S)=>a+S.miss,0)),R[0][0].t.toFixed(0)+'s','shv'+R[2][0].shv].join(' | '));if(R[0].some(S=>S.over!==1||S.miss))X(i+' good player');if(R[1].filter(S=>S.over===1).length<3)X(i+' fair player');
 // hold still: does the light need steering at all?
 const S=fresh(l);let n=0;while(!S.over&&n++<6000){step(S);S.ev=[];}o[o.length-1]+=' | still '+(S.over===1?'win':'lose')+' '+steady(S).toFixed(2);});
console.log(o.join('\n'));for(let i=1;i<60;i++){const S=sim(rnd(i*911));if(S.over!==1)X('tonight '+i);}console.log('bad',bad);
