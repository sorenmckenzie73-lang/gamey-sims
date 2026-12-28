import{KINDS,make,right,solveLatin,solvePaint,checkSum}from'./brainkit.js';
let bad=0;const T=(c,...m)=>{if(!c&&bad++<25)console.log('BAD',...m)};
for(const k of KINDS){const t=performance.now(),N=['sudoku','paint','cages','moreless','zebra'].includes(k)?60:500;let mx=0,uniq=new Set(),pos={};
 for(let l=0;l<3;l++)for(let s=1;s<=N;s++){const t1=performance.now(),q=make(k,s,l);mx=Math.max(mx,performance.now()-t1);uniq.add(JSON.stringify([q.ask,q.pic,q.given,q.rows,q.g,q.opts,q.show]));
  T(JSON.stringify(make(k,s,l))===JSON.stringify(q),k,'not repeatable');T(!/undefined|NaN/.test(JSON.stringify(q)),k,l,s,'broken text');T(q.why!=null&&q.head,k,'no words');
  if(q.type==='pick'){T(new Set(q.opts).size===q.opts.length&&q.a>=0&&q.a<q.opts.length,k,l,s,'options',q.opts);T(right(q,q.a),k);if(!['logic','zebra'].includes(k))pos[q.a]=(pos[q.a]||0)+1}
  if(q.type==='type'){T(q.ok.every(a=>right(q,a)),k,l,s,q.ok)}
  if(q.type==='sum'){const e=q.why.replace('One way: ','');T(right(q,e),k,s,e);T(!right(q,'24'),k)}
  if(q.type==='grid'){const z=solveLatin(q);T(z.length===1&&z[0]+''===q.sol+'',k,l,s,'answers',z.length)}
  if(q.type==='paint'){const z=solvePaint(q.rows,q.cols);T(z&&z+''===q.sol+'',k,l,s)}
  if(k==='zebra')T(q.left===1,k,l,s,q.left)
  if(k==='letters'){}
  if(k==='search')T(q.at.every(({w,c})=>c.map(([x,y])=>q.g[y*q.n+x]).join('')===w)&&q.words.length>=5+l*2-1,k,l,s,q.words.length)}
 console.log(k.padEnd(9),'different',uniq.size+'/'+N*3,'slowest',mx.toFixed(0)+'ms',JSON.stringify(pos))}
// logic: check the marked answer by brute force over every small world
{const seen={};for(let s=1;s<200;s++){const q=make('logic',s,1),K=q.proof.k;if(K in seen)continue;seen[K]=1;let t=0,f=0;for(let m=0;m<512;m++){const A=[0,1,2].filter(i=>m>>i&1),B=[0,1,2].filter(i=>m>>i+3&1),C=[0,1,2].filter(i=>m>>i+6&1),all=(x,y)=>x.every(i=>y.includes(i)),some=(x,y)=>x.some(i=>y.includes(i));if(!A.length||!B.length||!C.length)continue;const P=[all(A,B)&&all(B,C),all(A,B)&&all(C,B),!some(A,B)&&all(C,A),all(A,B)&&some(C,A),some(A,B)&&some(B,C),all(A,B)&&!some(B,C)][K],Q=[all(A,C),all(A,C),!some(C,B),some(C,B),some(A,C),some(A,C)][K];if(P)Q?t++:f++}T((f?t?2:1:0)===q.a,'logic',K,t,f,q.a)}console.log('logic forms checked',Object.keys(seen).length)}
// series: is a different simple rule giving another listed option? flag only the plain cases
{let c=0;for(let s=1;s<=500;s++)for(let l=0;l<3;l++){const q=make('series',s,l),n=q.ask.split(', ').slice(0,-1).map(Number),o=q.opts,d=n.slice(1).map((x,i)=>x-n[i]);const g=[];if(d.every(x=>x===d[0]))g.push(n.at(-1)+d[0]);if(n.slice(2).every((x,i)=>x===n[i]+n[i+1]))g.push(n.at(-1)+n.at(-2));const d2=d.slice(1).map((x,i)=>x-d[i]);if(d2.every(x=>x===d2[0]))g.push(n.at(-1)+d.at(-1)+d2[0]);for(const v of g)if(v!==o[q.a]&&o.includes(v)){c++;if(c<4)console.log(q.ask,o,q.a,v)}}T(!c,'series second answer',c)}
{// matrix: picking the commonest-looking option must not beat guessing by much
 let hit=0,n=0,base=0;for(let s=1;s<=500;s++)for(const l of[1,2]){const q=make('matrix',s,l);const f=q.opts.map(o=>[(o.match(/<(circle|polygon)/g)||[]).length,(o.match(/fill="#\w+"/)||[''])[0],/circle/.test(o)?0:((o.match(/points="([^"]*)/)||['',''])[1].split(' ').length)]);const sc=f.map(x=>f.reduce((a,y)=>a+x.filter((v,i)=>v===y[i]).length,0)),m=Math.max(...sc),b=sc.map((v,i)=>v===m?i:-1).filter(i=>i>=0);if(b.includes(q.a))hit+=1/b.length;base+=1/q.opts.length;n++}console.log('matrix shortcut',(hit/n).toFixed(3),'guess',(base/n).toFixed(3))}
console.log(bad?'FAILED '+bad:'ALL GOOD');
