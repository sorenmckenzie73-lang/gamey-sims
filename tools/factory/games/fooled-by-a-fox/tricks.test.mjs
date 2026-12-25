import{level,LEVELS,mark,fits,rtext,ev,llr,PARTS,part,jarOk}from'./tricks.js';let bad=0;const C={},no=(...a)=>{bad++;console.log(...a);};
for(let l=0;l<LEVELS+20;l++)for(let tr=0;tr<25;tr++){const t0=Date.now(),L=level(l,tr);if(Date.now()-t0>250)no('slow',l,tr,Date.now()-t0);for(const q of L){const c=C[q.t]??={n:0,naive:0,foxy:0,best:0};c.n++;
 if(q.t==='rule'){if(!q.O.every(r=>fits(r,q.X)))no('example breaks an option');if(new Set(q.O.map(rtext)).size!==q.O.length)no('same rule twice');
  // someone who only tests what Fox said, against someone who tries to split the options
  const run=smart=>{let O=q.O.slice(),T=q.T.slice();for(let i=0;i<q.N;i++){let x;if(smart){let b=99;for(const y of T){const a=O.filter(r=>fits(r,y)).length,m=Math.max(a,O.length-a);if(m<b){b=m;x=y;}}}else x=T.find(y=>fits(q.O[q.H],y))||T[0];T=T.filter(y=>y!==x);const g=fits(q.O[q.ans],x);O=O.filter(r=>fits(r,x)===g);}return O.includes(q.O[q.H])&&!smart?q.H:q.O.indexOf(O[0]);};if(mark(q,{i:run(false)}).ok)c.naive++;if(mark(q,{i:run(true)}).ok)c.best++;}
 if(q.t==='jar'){if(jarOk(q,q.a))no('the wheel is right');c.best+=jarOk(q,q.per*Math.ceil(q.n/q.per));c.naive+=jarOk(q,(q.n+q.a)/2);}
 if(q.t==='dig'){const E=q.O.map(ev);if(E.indexOf(Math.max(...E))!==q.ans)no('wrong best dig');c.best++;c.naive+=mark(q,{i:0}).ok;}
 if(q.t==='wheel'){const E=q.O.map(llr);if(E.indexOf(Math.max(...E))!==q.ans||q.O.some(([w,n])=>w>n))no('wheel');c.best++;c.naive+=mark(q,{i:q.trap}).ok;}
 if(q.t==='sure'){if((q.a>q.b?0:1)!==q.ans)no('heap');c.best++;}}}
for(const t in C)console.log(t.padEnd(6),C[t].n,'rounds. Falling for it gets',Math.round(C[t].naive/C[t].n*100)+'%, thinking gets',Math.round(C[t].best/C[t].n*100)+'%');console.log(bad?'BAD '+bad:'all good');
