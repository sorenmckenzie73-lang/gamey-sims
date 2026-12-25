import{Duel,bot,LEVELS,HALLS,spec}from'./duel.js';
let bad=0;const S=n=>()=>(n=(n*16807)%2147483647)/2147483647,run=(l,sk,seed,max=900)=>{const d=new Duel(l),r=S(seed);let mg=9,last=-9;while(!d.over&&d.t<max){if(sk>=0)bot(d,sk,r);d.step(1/60);for(const e of d.ev)if(e[0]==='throw'){}d.ev.length=0;}return d;};
for(let l=0;l<LEVELS+20;l++){const p=run(l,1,l+3),a=[1,2,3,4,5].map(i=>run(l,.72,i*77+l)),w=[1,2,3].map(i=>run(l,.35,i*91+l)),z=run(l,-1,1,120),m=f=>q=>q.map(f).reduce((x,y)=>x+y)/q.length;
 const o=[];if(!p.over||p.hurt)o.push(`perfect player: over ${p.over} hurt ${p.hurt}`);if(a.some(d=>!d.over))o.push('fair player stuck');if(w.some(d=>!d.over))o.push('weak player stuck');if(z.over)o.push('wins by standing still');if(o.length)bad++;
 if(l%3===2||o.length)console.log(String(l+1).padStart(2),HALLS[spec(l).h].n.padEnd(16),`hp ${spec(l).hp} gap ${spec(l).gap.toFixed(2)}`,`perfect ${p.t.toFixed(0)}s`,`fair ${m(d=>d.t)(a).toFixed(0)}s hurt ${m(d=>d.hurt)(a).toFixed(1)} falls ${m(d=>d.falls)(a).toFixed(1)}`,`weak ${m(d=>d.t)(w).toFixed(0)}s falls ${m(d=>d.falls)(w).toFixed(1)}`,o.join('; '));}
console.log(bad?'BAD '+bad:'all good');
