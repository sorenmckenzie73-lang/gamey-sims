import{LV,sim,won,wonk,WHO,need}from'./heap.js';let bad=0;const X=(...m)=>{if(bad++<20)console.log('BAD',...m);};
for(const k in WHO)console.log(k,'bits',need(k,3.4),need(k,3.8),need(k,4.4));
if(wonk([{x:0,w:.8,m:1},{x:0,w:.8,m:1}],1)!==0)X('straight');
LV.forEach((q,i)=>{const o=[1,.85,.7,.5,.3,.1].map(s=>{let w=0,l=0,f=0,d=0;for(let k=0;k<60;k++){const S=sim(q,i*1000+k+1,s);if(S.ph!=='over')X('stuck',q.name);w+=won(S);l+=S.left;f+=S.falls;d+=S.done;}return`${(w/60).toFixed(2)} ${(d/60).toFixed(1)}up f${(f/60).toFixed(1)} ${Math.round(l/60)}s`;});console.log(i,q.name.padEnd(26),'T',sim(q,1,1).T,q.w.length+'/'+q.need,o.join(' | '));});console.log('bad',bad);
