import{LV,fresh,sim,smash,area,SHAPE,left,KNOCKS}from'./shards.js';let bad=0;const no=(...a)=>{bad++;console.log(...a);};
LV.forEach((L,i)=>{let w=[0,0,0,0],t=0,sm=9;for(let k=1;k<=25;k++){const S=fresh(L,i*1000+k);if(S.H.length!==L.n)no('n');const A=Math.abs(area(SHAPE[L.k]()));const s=S.H.reduce((a,p)=>a+area(p.poly),0);if(Math.abs(s-A)>.03)no(i,k,'area',s,A);sm=Math.min(sm,...S.H.map(p=>area(p.poly)));
 for(const p of S.H){if(!p.nb.length)no(i,k,'alone',p.i);for(const j of p.nb)if(!S.H[j].nb.includes(p.i))no('nb');}
 [1,.8,.5,.2].forEach((s,q)=>{const R=sim(L,i*1000+k,s);if(R.ph!=='over')no(i,k,s,'stuck');w[q]+=R.win;if(!q){t+=R.steps/30;if(R.wrong)no('wrong');}});}
 console.log(i,L.k,L.n,L.tw,w.map(x=>(x/25).toFixed(2)).join(' '),'sec',Math.round(t/25),'smallest',sm.toFixed(2));});console.log('bad',bad);
