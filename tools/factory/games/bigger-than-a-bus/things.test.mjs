import{SETS,KEYS,clear}from'./things.js';import fs from'fs';let bad=0,n=0;const X=m=>{bad++;console.log('BAD',m);};
const E=fs.existsSync('/tmp/fe/names.txt')?new Set(fs.readFileSync('/tmp/fe/names.txt','utf8').trim().split('\n')):null,need=new Set();
for(const k of KEYS){const q=SETS[k],I=new Set();for(const t of q.L){n++;if(I.has(t.id))X(k+' twice '+t.id);I.add(t.id);if(!Number.isFinite(t.v)||!t.say||!t.y||!t.s||!t.n)X(k+' '+t.id);if(t.n.length>38)X('long name '+t.n);if(t.y.length>78)X('long line '+t.y);need.add(t.pic);if(E&&!E.has(t.pic)&&!['ostrich','bus','pyramid','eiffel','falcon'].includes(t.pic))X('no picture '+t.pic);
 // the words have to agree with the number
 const m=/([\d,]+(?:\.\d+)?)/.exec(t.say);if(m&&!q.year){let v=+m[1].replace(/,/g,'');if(/kilom/.test(t.say)&&q.name!=='How fast?')v*=1000;if(/centim/.test(t.say))v/=100;if(/tonne/.test(t.say))v*=1000;if(/gram/.test(t.say)&&!/kilo/.test(t.say))v/=1000;if(/million/.test(t.say))v*=1e6;if(/Minus|minus/.test(t.say))v=-v;if(/billion|day|week/.test(t.say))v=t.v;if(t.v&&Math.abs(v-t.v)/Math.abs(t.v)>.16&&!/ to /.test(t.say))X(`${k} ${t.id}: says ${t.say}, number ${t.v}`);}}
 for(const s of q.start)if(!I.has(s))X(k+' start '+s);
 for(const x of[1,2]){const s=q.L.slice().sort((a,b)=>a.v-b.v);let L=[s[0]];for(const t of s)if(clear(k,t,L[L.length-1],x))L.push(t);if(L.length<(x===1?8:6))X(`${k} only ${L.length} fit at ${x}`);}}
console.log(n,'things,',need.size,'pictures, bad',bad);fs.writeFileSync('/tmp/fe/need.json',JSON.stringify([...need]));
