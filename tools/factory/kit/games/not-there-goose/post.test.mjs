import{LV,CH,CHN,POOL,CAN,sim,won,fresh,begin,slack}from'./post.js';import{C,LB,LAND,at,far,mid,wide,BY,km,way}from'./geo.js';let bad=0;const X=(...m)=>{if(bad++<30)console.log('BAD',...m);};
console.log(LAND.length,'places',C.length,'asked');for(const c of C){if(!LB[c.i]){X('no shape',c.i);continue;}const m=mid(c.i);if(at(...m)!==c.i)X('middle',c.i,m,at(...m));if(far(c.i,...m)!==0)X('far');}
// spot checks against capitals I know the place of
for(const[i,x,y]of[['fr',2.35,48.85],['ke',36.8,-1.29],['br',-47.9,-15.8],['jp',139.7,35.7],['nz',175.6,-39.2],['us',-77,38.9],['us',-150,62],['ru',37.6,55.75],['ru',-175,66],['cn',116.4,39.9],['in',77.2,28.6],['eg',31.2,30],['za',28.2,-25.7],['ls',27.9,-29.6],['bo',-68.1,-16.6],['no',10.7,59.9],['is',-21.5,64.1],['cl',-70.6,-33.4],['id',107,-6.7],['id',113,-1],['my',101.7,3.1],['my',117,5.5],['fj',178.1,-18]])if(at(x,y)!==i)X('spot',i,at(x,y));
if(way([0,0],[10,0])!=='east'||way([0,0],[0,-9])!=='south')X('way');
for(const k of 'cfbs')console.log(k,C.filter(CAN[k]).length);console.log(C.filter(CAN.b).slice(0,12).map(c=>c.n+': '+c.nb.join(' ')).join(' | '));
if(LV.length!==28||CH.length!==7||CHN.length!==7)X('28');
LV.forEach((q,i)=>{const P=POOL(q);if(P.length<q.n+3)X('few',q.name,P.length);const o=[1,.8,.6,.35,.1].map(s=>{let w=0,t=0;for(let k=0;k<40;k++){const S=sim(q,i*1000+k+1,s);if(S.ph!=='over')X('stuck',q.name);if(new Set(S.had).size!==S.had.length)X('twice',q.name);w+=won(S);t+=S.steps/10;}return(w/40).toFixed(2)+' '+Math.round(t/40)+'s';});console.log(i,q.name.padEnd(24),P.length,o.join(' | '));});
let b=0;for(let s=1;s<20;s++){const S=sim({name:'e',lives:3,pool:'*|1234',kinds:'nfcbs',n:0},s,.75);if(S.ph!=='over')X('endless');b+=S.ok;}console.log('endless',b/19,'bad',bad);
