import*as A from'./asks.js';let bad=0;const no=(c,m)=>{if(!c){bad++;console.log('BAD',m);}};
for(const q of Object.values(A.ALL)){const L=[q.a,q.b?.length&&typeof q.b!=='string'?q.b:null,q.b2].filter(Boolean);for(const a of L){const g=a.filter(Array.isArray);no(g.length===1,q.id+' gaps '+g.length);for(const o of g){const t=o.reduce((s,x)=>s+x.p,0);no(t===100,q.id+' adds to '+t+' '+q.q);no(o.length>=2&&o.length<=4,q.id+' '+o.length);}}
 no(q.n&&q.c,q.id+' no note');const st=q.a.filter(Array.isArray)[0].some(o=>o.ok);no(q.k==='u'?!st:st,q.id+' star');if(q.b&&typeof q.b!=='string')no(!q.b.filter(Array.isArray)[0].some(o=>o.ok),q.id+' b star');if(q.b2)no(!q.b2.filter(Array.isArray)[0].some(o=>o.ok),q.id+' b2');
 if(q.k==='t'){const g=q.a.filter(Array.isArray)[0],m=g.reduce((a,b)=>a.p>b.p?a:b);if(m.ok)console.log('likeliest is true:',q.id,q.q);}
 if(q.k==='w')no(!A.heat(q.a.filter(Array.isArray)[0],1).some(o=>o.ok),q.id+' warm already there');if(q.k==='c')no(A.heat(q.a.filter(Array.isArray)[0],0).every(o=>o.ok),q.id+' cool');
 for(const s of[q.q,q.n,q.c,...(q.l||[])])if(/['"]|—|–/.test(s))no(0,q.id+' quote '+s);if(q.l)for(const s of q.l)no(s.length<44,q.id+' long line '+s);}
const all=A.NIGHTS.flatMap(n=>n.ids.map(q=>q.id)),d=all.filter((x,i)=>all.indexOf(x)!==i);console.log('nights',A.NIGHTS.length,'asks',all.length,'different',new Set(all).size,'of',Object.keys(A.ALL).length,'repeated',d.join());
console.log('traps',A.TRAP.length);for(const n of A.NIGHTS)if(n.shelf)console.log(n.shelf,n.ids.map(q=>q.b||q.k).join());console.log(bad?'FAILED '+bad:'ok');
