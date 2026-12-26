import{make}from'./machines.js';import{writeFileSync}from'fs';
const z=['z','c'],X=[
// 1 stand out
['lift',{n:4,m:1,T:z,who:['dot','col','fenn','olwen','bram']}],['lemon',{n:4,m:1,T:z,who:['dot','fenn','col','bram','olwen'],steps:['go']}],['photo',{n:5,m:2,T:z,who:['fenn','dot','col','olwen','bram']}],['dog',{n:5,m:2,T:z,who:['fenn','col','dot','bram','olwen']}],
// 2 look like what you are
['loo',{n:4,m:2,T:['f','c'],who:['fenn','dot','col','olwen','bram']}],['ticket',{n:5,m:2,T:['f','z'],who:['fenn','dot','col','bram','olwen']}],['scope',{n:5,m:2,T:['f','z','c'],who:['fenn','dot','col','bram','olwen']}],['cone',{n:6,m:3,T:['f','z','c'],who:['fenn','dot','col','olwen','bram']}],
// 3 say it plainly
['photo',{n:5,m:1,T:['w'],who:['olwen','bram','dot','col','nell']}],['dog',{n:6,m:2,T:['w'],who:['olwen','bram','dot','col','nell']}],['song',{n:6,m:2,T:['w','z'],who:['bram','olwen','dot','nell','col']}],['wish',{n:7,m:2,T:['w'],who:['bram','olwen','dot','nell','col']}],
// 4 in the right order
['ticket',{n:5,m:1,T:['m'],who:['mabel','fenn','col','bram','olwen'],maxOk:3}],['cone',{n:5,m:2,T:['m','z'],who:['fenn','dot','col','bram','olwen']}],['song',{n:6,m:2,T:['m','c'],who:['fenn','dot','col','bram','olwen']}],['wish',{n:7,m:3,T:['m','z','c'],who:['fenn','dot','col','bram','olwen']}],
// 5 not everybody's like you
['lift',{n:5,m:1,T:['m','z'],who:['mabel','dot','bram','mabel2','col']}],['loo',{n:5,m:2,T:['z','c','w'],who:['nell','bram','dot','olwen','nell2']}],['lemon',{n:6,m:2,T:['m','z','c'],who:['mabel','nell','fenn','bram','dot']}],['scope',{n:6,m:3,T:['m','z','c','w'],who:['mabel','nell','fenn','bram','olwen']}],
// 6 too much of everything
['photo',{n:7,m:1,T:['x'],who:['dot','fenn','col','bram','olwen']}],['dog',{n:8,m:2,T:['x','z'],who:['fenn','dot','col','nell','bram']}],['cone',{n:9,m:2,T:['x','c'],who:['fenn','dot','nell','bram','col']}],['ticket',{n:9,m:3,T:['x','z','m'],who:['fenn','mabel','dot','bram','olwen']}],
// 7 leave it where it was
['lemon',{n:5,m:1,T:['m'],old:1,who:['ivy','ivy2','ivy3','dot','olwen']}],['loo',{n:6,m:2,T:['m','z'],old:1,who:['ivy','ivy2','fenn','dot','bram']}],['song',{n:7,m:3,T:['m','z','x'],old:1,who:['ivy','ivy2','mabel','fenn','olwen']}],['wish',{n:9,m:3,T:['m','z','c','w','x'],old:1,who:['ivy','mabel','nell','fenn','bram'],cap:400000}]];
const out=[];X.forEach(([th,o],i)=>{let r=null;const t=Date.now();for(let s=1;s<40&&!r&&Date.now()-t<60000;s++)r=make(i*131+s,{th,key:[0,'f','w','m',0,'x','m'][i/4|0]||(i===16?'m':0),tries:o.m>2?60:900,...o});console.log(i,th,'m',o.m,r?`ok, wrong tries ${r.bad}, ${JSON.stringify(r.path)}`:'NONE',Date.now()-t,'ms');out.push(r);});
// and a pile of quick ones, for today's and for all day
import{TH}from'./machines.js';const pool=[],ks=Object.keys(TH),W=['fenn','bram','olwen','mabel','nell','col','dot','ivy'],TT=[['z','c'],['z','f'],['w','z'],['m','z'],['x','z'],['z','c','m'],['f','w','z'],['x','m']];for(let i=0;pool.length<90&&i<4000;i++){const T=TT[i%8],old=i%7===3,who=W.filter(w=>w!=='ivy'||old).map((w,j)=>[((i+3)*(j+7)*2654435)%997,w]).sort((a,b)=>a[0]-b[0]).slice(0,5).map(e=>e[1]);if(old&&!who.includes('ivy'))who[0]='ivy';const r=make(9000+i,{th:ks[i%10],n:4+i%5,m:1+(i%3>0),T,who,old,tries:12,cap:20000});if(r)pool.push(r);}console.log('pool',pool.length);
if(out.every(Boolean))writeFileSync('baked.js','// made by bake.mjs: 28 machines that start out broken, and the fewest changes that put each one right\nexport default '+JSON.stringify(out)+';\nexport const POOL='+JSON.stringify(pool)+';\n');
