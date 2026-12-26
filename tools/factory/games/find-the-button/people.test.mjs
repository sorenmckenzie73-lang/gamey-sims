import{all,apply,diff,go,WHO,solve,edits}from'./people.js';import B0,{POOL}from'./baked.js';import{TH,make}from'./machines.js';let bad=0;const B=[...B0,...POOL];const X=m=>{bad++;console.log('BAD',m);};
B.forEach((l,i)=>{const a=all(l,l.who);if(a.ok>3)X(i+' starts out fine');let P=l.P;for(const e of l.path)P=apply(P,e);const b=all({...l,P},l.who);if(b.ok!==5||b.bad!==l.bad)X(i+' path does not work '+b.ok);if(diff(l.P,P)!==l.n)X(i+' counts '+diff(l.P,P));if(new Set(l.P.map(p=>p.at)).size!==l.P.length)X(i+' two in one place');for(const p of l.P)if(!TH[l.th].p.some(q=>q.id===p.id))X(i+' no part '+p.id);if(diff(l.P,l.P)!==0)X('diff');});
// turning everything up makes no difference: it's only ever against the rest
const l=B0[3],big=l.P.map(p=>({...p,z:p.z+1}));if(JSON.stringify(all({...l,P:big},['fenn','dot','col']).r)!==JSON.stringify(all(l,['fenn','dot','col']).r))X('bigger all over changed something');
console.log(B0.length,'machines,',POOL.length,'more, bad',bad);
