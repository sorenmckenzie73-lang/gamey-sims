import{ITEMS,LEVELS,level,test,sets,score,best,depth,part}from'./parcels.js';let bad=0;const no=(...a)=>{bad++;if(bad<9)console.log(...a);};
const seen=new Set(),D={},t0=Date.now();if(new Set(ITEMS.map(i=>i.k)).size!==ITEMS.length)no('same key');for(const i of ITEMS)if(!'rsf'.includes(i.v)||!'qtm'.includes(i.s)||!'wzn'.includes(i.d)||new Set(i.a).size!==3||!i.who||!i.fact)no('item',i.n);
for(let l=0;l<LEVELS+12;l++)for(let tr=0;tr<6;tr++){const L=level(l,tr);if(JSON.stringify(level(l,tr))!==JSON.stringify(L))no('differs',l);if(new Set(L.C).size!==L.C.length||!L.A.every(a=>L.C.includes(a))||L.A.length!==(L.two?2:1))no('cands',l);if(!tr&&l<LEVELS)L.A.forEach(a=>seen.add(a));
 // everything that could be in the box can be told from everything else
 const H=sets(L.C,L.two),k=H.map(h=>L.tools.map(t=>test(t,h)).join());if(new Set(k).size!==H.length)no('two alike',l,tr);
 // a careful player who asks the best thing each time always gets there in par, for any answer
 for(const a of H){let R=H,T=L.tools,n=0;while(R.length>1){const t=best(R,T);if(!t){no('stuck',l);break;}T=T.filter(x=>x!==t);const o=test(t,a);R=R.filter(h=>test(t,h)===o);n++;}if(n>L.par)no('over par',l,n,L.par);if(R[0]+''!==a+'')no('wrong answer',l);}(D[part(l)]??=new Set).add(L.C.length+(L.two?'x2':'')+':'+L.par);}
if(seen.size!==ITEMS.length)no('never seen',ITEMS.filter((_,i)=>!seen.has(i)).map(i=>i.n));if(score({par:2},2,0)!==3||score({par:2},3,0)!==2||score({par:2},1,1)!==1)no('score');
for(const p in D)console.log('part',+p+1,[...D[p]].join('  '));console.log(ITEMS.length,'things',(Date.now()-t0)+'ms',bad?'BAD '+bad:'all good');
