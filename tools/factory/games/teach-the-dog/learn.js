// How Biscuit learns. This isn't pretend: he keeps every rule that fits what he's been shown, and goes with the easiest one.
// Easiest means one thing before two, and showy things (colour, a bow, where it is) before what the thing actually is.
// It's the same mistake picture-sorting computers make (Geirhos and others, "Shortcut Learning in Deep Neural Networks", 2020: cows that were only spotted on grass).
export const F=['c','w','p','z','k'];
export const V={c:['red','blue','yellow','green'],w:['bow',''],p:['grass','path','puddle'],z:['big','small'],k:['letter','ball','boot','apple','bone','duck']};
export const fits=(r,x)=>r.every(([f,v])=>x[f]===v);
const key=r=>r.map(([f,v])=>f+v).join('+');
// rules he could hold, easiest first
const ONE=F.flatMap(f=>V[f].filter(v=>v).map(v=>[[f,v]])),TWO=[];for(let i=0;i<F.length;i++)for(let j=i+1;j<F.length;j++)for(const a of V[F[i]])for(const b of V[F[j]])if(a&&b)TWO.push([[F[i],a],[F[j],b]]);
export const ALL=[...ONE,...TWO];
// S = [[thing, 1 for a treat or 0 for no], ...]. Gives back the rule he's on, how many others still fit, or null if he's nothing to go on, or 'lost' if nothing fits.
export function think(S){if(!S.some(e=>e[1]))return null;const ok=ALL.filter(r=>S.every(([x,y])=>fits(r,x)===!!y));return ok.length?{r:ok[0],left:ok.length}:'lost';}
export const says=(S,x)=>{const t=think(S);return t&&t!=='lost'?fits(t.r,x):t==='lost'?S.some(e=>e[1]&&F.every(f=>e[0][f]===x[f])):false;};
export const same=(a,b)=>key(a)===key(b);
export const mulberry=n=>{let a=(n*2654435761)>>>0||1;return()=>{a=(a+0x6D2B79F5)>>>0;let t=a;t=Math.imul(t^t>>>15,t|1);t^=t+Math.imul(t^t>>>7,t|61);return((t^t>>>14)>>>0)/4294967296;};};
// smallest number of honest showings, from this shelf, that gets the whole parade right (or gets him to believe `goal`)
export function best(shelf,job,parade,base=[],goal){const n=shelf.length,L=shelf.map(x=>[x,fits(job,x)?1:0]);let lo=99,ways=0,sol=null;for(let m=0;m<1<<n;m++){let k=0;for(let i=0;i<n;i++)k+=m>>i&1;if(k>lo||k>5)continue;const S=[...base,...L.filter((_,i)=>m>>i&1)],t=think(S);if(!t||t==='lost')continue;if(goal?same(t.r,goal):parade.every(x=>fits(t.r,x)===fits(job,x))){if(k<lo){lo=k;ways=0;}ways++;if(ways===1)sol=m;}}return{lo,ways,sol:sol===null?[]:shelf.map((_,i)=>i).filter(i=>sol>>i&1)};}
