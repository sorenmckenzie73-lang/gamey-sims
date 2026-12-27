import{LV,deal,answers,can,allFine,count,HALF,PEOPLE,solve,set,vote,daft,VIEW}from'./tale.js';
let t0=Date.now(),tot=0;const seen={};for(let i=0;i<LV.length;i++){let w=0,c=0,ks=0,t=Date.now(),A=0;for(let k=1;k<=40;k++){const S=deal(LV[i],i*1000+k);if(S.G.reduce((a,g)=>a+g.n,0)!==PEOPLE)throw'forty';S.G.forEach(g=>seen[g.v.t]=(seen[g.v.t]||0)+1);const a=answers(S);A+=a.length;for(const x of a)if(!can(S,x)||!allFine(S,x)||count(S,x)<HALF)throw'answer';
 for(let who=0;who<40;who+=7){const Q={...S,x:[],log:[]};Q.x=solve(S,.3);if(vote(Q,who).k!=='right')throw'should win '+i+' '+k;}
 let s=k*77;const R=()=>(s=(s*16807)%2147483647)/2147483647;for(let q=0;q<10;q++){c++;w+=daft(S,R);}}tot+=w/c;console.log(i,LV[i].name,'answers',(A/40).toFixed(1),'guesser',(w/c).toFixed(2),Math.round((Date.now()-t)/40)+'ms a deal');}
console.log(seen,'ok',Date.now()-t0);
