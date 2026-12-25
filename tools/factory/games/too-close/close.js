// The rules, with no drawing. Eight steps from nearly touching to all of it. The nearer you were when you named it, the more it's worth.
import{ROOMS,ITEMS,IX}from'./things.js';
export const STEPS=8,PTS=[10,9,8,7,5,4,3,2],MISS=3,KIND=['new','new','pick','mix'],LEVELS=ROOMS.length*4;
export const rng=n=>()=>{n|=0;n=n+0x6D2B79F5|0;let t=Math.imul(n^n>>>15,1|n);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296;};
export const shuf=(a,r)=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(r()*(i+1));[a[i],a[j]]=[a[j],a[i]];}return a;};
export const room=l=>Math.min(ROOMS.length-1,Math.floor(l/4)),kind=l=>l>=LEVELS?'mix':KIND[l%4];
// a round: {t: which thing, o: names to choose from, a: which one is right}. pick rounds: o holds four things, shown from very near, and you're told which to find
export function level(l,tr=0){const r=rng(l*977+tr*131+7),R=room(l),base=R*6,k=kind(l),mine=[0,1,2,3,4,5].map(i=>base+i);
 const names=(i,n)=>{const x=shuf(ITEMS[i].x.slice(),r).slice(0,n-1),o=shuf([ITEMS[i].n,...x],r);return{t:i,o,a:o.indexOf(ITEMS[i].n)};};
 if(l>=LEVELS){const a=shuf(ITEMS.map((_,i)=>i),r).slice(0,6);return{l,k,R,Q:a.map(i=>names(i,6))};}
 if(k==='new'){const q=shuf(mine,rng(R*31+5)).slice(l%4*3,l%4*3+3);return{l,k,R,Q:q.map(i=>names(i,4))};}
 if(k==='pick'){const pool=ITEMS.map((_,i)=>i).filter(i=>i<base+6&&!mine.includes(i)),q=shuf(mine,r);return{l,k,R,Q:q.map(i=>{const near=shuf(mine.filter(j=>j!==i),r),far=shuf(pool,r),o=shuf([i,...(far.length?[...near.slice(0,2),far[0]]:near.slice(0,3))],r);return{t:i,o,a:o.indexOf(i)};})};}
 return{l,k,R,Q:shuf(mine,r).map(i=>names(i,6))};}
export const worth=(k,z,miss)=>k==='pick'?Math.max(0,10-6*miss-(z?0:0)):Math.max(0,PTS[Math.min(STEPS-1,z)]-MISS*miss);
export const total=L=>L.Q.length*10,share=(L,p)=>p/total(L),stars=(L,p)=>{const s=share(L,p);return s>=(L.k==='pick'?.9:.75)?3:s>=.5?2:s>=.2?1:0;};
// true or made up: the facts you've met, asked back
export const askable=S=>S.map(k=>IX[k]).filter(i=>i>=0);
