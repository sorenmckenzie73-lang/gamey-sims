// Makes the puzzles. Every one is checked to have exactly one way of sorting it, against every label in the bank, counting the maybes as well.
import fs from'fs';const D=new Set(JSON.parse(fs.readFileSync('/tmp/geo/node_modules/an-array-of-english-words/index.json')));
const L=fs.readFileSync('bank.txt','utf8').split('\n').filter(l=>l&&l[0]!=='#').map(l=>{const[id,t,y,q]=l.split('|');return{id,t,y:[...new Set(y.split(' '))],q:new Set((q||'').split(' ').filter(Boolean))};});
const U=[...new Set(L.flatMap(l=>l.y))].sort();
// the two we can work out for ourselves
const NUM=['ONE','TWO','THREE','FOUR','FIVE','SIX','SEVEN','EIGHT','NINE','TEN'];for(const l of L){if(l.id==='palin'){const p=U.filter(w=>w===[...w].reverse().join(''));if(p.sort().join()!==l.y.slice().sort().join())console.log('palindromes',p,l.y);}if(l.id==='number'){const p=U.filter(w=>NUM.some(n=>w.includes(n)));if(p.sort().join()!==l.y.slice().sort().join())console.log('numbers',p.join(' '),'|',l.y.join(' '));l.y=p;}}
for(const l of L)for(const w of l.y)if(l.q.has(w))console.log('both',l.id,w);
const st=(l,w)=>l.y.includes(w)?1:l.q.has(w)?.5:0;const M={};for(const w of U)M[w]=L.map(l=>st(l,w));
console.log(U.length,'words',L.length,'labels');if(process.argv[2]==='show'){for(const w of U)console.log(w,L.filter((l,i)=>M[w][i]===1).map(l=>l.id).join(' '),'?',L.filter((l,i)=>M[w][i]===.5).map(l=>l.id).join(' '));process.exit();}
let a=77;const r=()=>{a=(a*16807)%2147483647;return a/2147483647;},sh=x=>{x=x.slice();for(let i=x.length-1;i>0;i--){const j=Math.floor(r()*(i+1));[x[i],x[j]]=[x[j],x[i]];}return x;};
const bits=n=>{let c=0;while(n){n&=n-1;c++;}return c;};
// every way of splitting these into g lots of k (leaving e over), where each lot could be under one label
function covers(W,g,k,e){const n=W.length,S=new Set();for(let i=0;i<L.length;i++){const c=[];for(let j=0;j<n;j++)if(M[W[j]][i]>0)c.push(j);if(c.length<k)continue;if(c.length>12)return 99;const rec=(s,m,q)=>{if(q===k){S.add(m);return;}for(let x=s;x<c.length;x++)rec(x+1,m|1<<c[x],q+1);};rec(0,0,0);}const A=[...S];let cnt=0;const go=(m,q,f)=>{if(cnt>1)return;if(q===g){cnt++;return;}for(let x=f;x<A.length;x++)if(!(A[x]&m))go(m|A[x],q+1,x+1);};go(0,0,0);return cnt;}
const out=[],seen=new Set(),useL={},useW={};const make=(g,k,e,want,ov0,ov1)=>{let n=0,tries=0;while(n<want&&tries++<400000){const G=[];const f=Math.floor(r()*L.length);G.push(f);// labels that have words in common with the ones we've got make better puzzles
   while(G.length<g){const c=sh([...L.keys()]).filter(i=>!G.includes(i)).map(i=>[i,G.reduce((s,q)=>s+L[i].y.filter(w=>L[q].y.includes(w)).length,0)*(ov1?1.5:0)+r()*3-(useL[i]||0)*.06]).sort((x,y)=>y[1]-x[1]);G.push(c[0][0]);}
   if(G.some(i=>L[i].y.length<k))continue;const W=[],own=[];let ok=true;for(const i of sh(G)){const c=sh(L[i].y).filter(w=>!W.includes(w)&&G.every(j=>M[w][j]!==.5));const s=c.map(w=>[w,(G.filter(j=>M[w][j]===1).length-1)*(ov1?1.2:-2)+r()*1.6-(useW[w]||0)*.04]).sort((x,y)=>y[1]-x[1]).slice(0,k).map(x=>x[0]);if(s.length<k){ok=false;break;}W.push(...s);own.push([i,s]);}if(!ok)continue;
   const ov=W.filter(w=>G.filter(j=>M[w][j]===1).length>1).length;if(ov<ov0||ov>ov1)continue;
   if(e){const c=sh(U).filter(w=>!W.includes(w)&&G.every(j=>M[w][j]===0));W.push(...c.slice(0,e));}
   const key=W.slice().sort().join();if(seen.has(key))continue;if(own.some(([i])=>(useL[i]||0)>want*.2+20))continue;if(covers(W,g,k,e)!==1)continue;seen.add(key);for(const[i]of own)useL[i]=(useL[i]||0)+1;for(const w of W)useW[w]=(useW[w]||0)+1;out.push({g,k,e,ov,own,x:e?W.slice(-e):[]});n++;}console.log(g,'x',k,'+',e,'overlap',ov0,ov1,'made',n,'in',tries);};
make(3,3,0,40,0,0);make(3,4,0,60,0,0);make(3,4,0,60,1,3);make(4,4,0,90,0,1);make(4,4,0,90,2,3);make(4,4,0,70,4,9);make(4,4,2,70,0,3);make(4,3,2,40,1,4);
const lu=[...new Set(out.flatMap(p=>p.own.map(o=>o[0])))].sort((a,b)=>a-b);console.log('labels never used',L.filter((l,i)=>!useL[i]).map(l=>l.id).join(' '));
fs.writeFileSync('packs.js','// Made by gen.mjs from bank.txt. Each one: how hard, then each lot (label number: the words), then anything that belongs to nobody.\nexport const LABEL='+JSON.stringify(L.map(l=>l.t))+';\nexport const PK=`'+out.map(p=>`${p.g}${p.k}${p.e}${Math.min(9,p.ov)}|${p.own.map(([i,s])=>i+':'+s.join(' ')).join('|')}${p.x.length?'|x:'+p.x.join(' '):''}`).join('\n')+'`.split(\'\\n\');\n');console.log(out.length,fs.statSync('packs.js').size);for(const p of sh(out).slice(0,14))console.log(`${p.g}${p.k}${p.e}${p.ov}`,p.own.map(([i,s])=>L[i].t+': '+s.join(' ')).join(' / '),p.x.join(' '));

fs.writeFileSync('fit.js','// Every word that certainly goes under each label (made from bank.txt)\nexport const FIT='+JSON.stringify(L.map(l=>l.y.join(' ')))+'.map(s=>s.split(\' \'));\n');
