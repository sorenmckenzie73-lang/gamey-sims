// The maps, and the rules for walking them. Every crossing is a move for your body. He's stiff, so never the same move twice running.
export const MV={
 rise:{n:'Stand up, sit down',s:'Lean forward, lean back',c:0xff8a1f,sec:16,rep:5,why:'climbs the steps',say:'Up on your feet, then slowly back down. Five times.',sit:'Stay sat. Lean your chest forward, then sit up tall. Five times.'},
 reach:{n:'Reach for the sky',s:'Reach for the sky',c:0x2f8dff,sec:16,rep:4,why:'lifts the fallen tree',say:'Both arms up as high as they’ll go. Then let them drop.',sit:'Both arms up as high as they’ll go. Then let them drop.'},
 look:{n:'Look far away',s:'Look far away',c:0x9a5af0,sec:20,rep:1,why:'finds the way through the mist',say:'Look at the furthest thing you can see, out of a window if there’s one. I’ll ring when it’s time to come back.',sit:'Look at the furthest thing you can see, out of a window if there’s one. I’ll ring when it’s time to come back.'},
 march:{n:'March on the spot',s:'March your feet',c:0x18b8d8,sec:14,rep:10,why:'wades the stream',say:'Knees up. Swing your arms.',sit:'Stay sat. Lift one knee, then the other.'},
 twist:{n:'Look behind you',s:'Look behind you',c:0xf0c020,sec:16,rep:4,why:'squeezes through the gap',say:'Turn slowly and look over one shoulder. Then the other.',sit:'Turn slowly and look over one shoulder. Then the other.'},
 shake:{n:'Shake it out',s:'Shake it out',c:0xf04a8a,sec:12,rep:6,why:'shakes off the bees',say:'Hands, arms, legs, all of it. Look as silly as you like.',sit:'Hands and arms. Look as silly as you like.'},
 toes:{n:'Up on your toes',s:'Heels up, heels down',c:0x3ac05a,sec:15,rep:6,why:'tiptoes over the hot stones',say:'Hold on to something. Up on your toes, then down slowly.',sit:'Stay sat. Lift both heels, then lower them slowly.'},
 roll:{n:'Roll your shoulders',s:'Roll your shoulders',c:0xd8402a,sec:15,rep:6,why:'shrugs off the falling rocks',say:'Up to your ears, back, and down. Big slow circles.',sit:'Up to your ears, back, and down. Big slow circles.'}};
export const PARTS=[
 {n:'Moss Valley',mv:['rise','reach','look'],say:'He sat down for a minute, 300 years ago. Get him to the sea, one break at a time.'},
 {n:'The Long Stream',mv:['rise','reach','look','march'],say:'His feet haven’t been wet since before there were trains.'},
 {n:'Split Rock',mv:['rise','reach','look','march','twist'],say:'Slides only go one way, so think before you sit on one.'},
 {n:'Bee Orchard',mv:['reach','look','march','twist','shake'],say:'Some gates are locked. The key’s always lying about somewhere.'},
 {n:'The Hot Stones',mv:['rise','look','march','twist','shake','toes'],say:'Cracked paths only hold him once. He’s not a small man.'},
 {n:'The Cliff Road',mv:['rise','reach','look','twist','shake','toes','roll'],say:'You can smell the sea from here. He’s stopped creaking.'}];
export const DAYS=36,part=l=>l<DAYS?Math.floor(l/6):l%6;
const rng=n=>()=>(n=(n*48271)%2147483647)/2147483647;
export function gen(l,seed){const p=part(l),R=rng(seed*7919+l*131+17),k=l%6,W=p<1?3+(k>2?1:0):p<3?4:l<DAYS?4+(k>1?1:0):4,H=p<1&&k<2?2:3,at=(c,r)=>r*W+c,nodes=[],E=[];for(let r=0;r<H;r++)for(let c=0;c<W;c++)nodes.push({c,r});
  const mv=PARTS[p].mv;const dead=new Set();if(W*H>9)for(let i=0;i<(R()<.5?1:2);i++)dead.add(1+Math.floor(R()*(W*H-2)));
  const S=at(0,Math.floor(R()*H)),Z=at(W-1,Math.floor(R()*H));dead.delete(S);dead.delete(Z);for(let r=0;r<H;r++)for(let c=0;c<W;c++)for(const[x,y]of[[c+1,r],[c,r+1]]){if(x>=W||y>=H)continue;const a=at(c,r),b=at(x,y);if(dead.has(a)||dead.has(b)||R()<.14)continue;const e={a,b,m:mv[Math.floor(R()*mv.length)]};if(p>=2&&R()<.16){e.one=1;if(R()<.4)[e.a,e.b]=[b,a];}else if((p===4||p===5)&&R()<.2)e.once=1;E.push(e);}
  const live=nodes.map((_,i)=>i).filter(i=>!dead.has(i)&&i!==S&&i!==Z&&E.some(e=>e.a===i||e.b===i)),pick=()=>live.splice(Math.floor(R()*live.length),1)[0];if(live.length<4)return null;const P=[pick(),pick(),pick()];let key=-1,gate=-1;if(p===3||p===5&&k%2){key=pick();gate=E.length?Math.floor(R()*E.length):-1;if(gate>=0){E[gate].lock=1;delete E[gate].one;delete E[gate].once;}}
  return{l,p,W,H,nodes,dead:[...dead],S,Z,E,P,key,N:0};}
// routes are lists of edge numbers
export const other=(e,n)=>e.a===n?e.b:e.b===n&&!e.one?e.a:-1;
export function at(M,r){let n=M.S,last='',k=M.key<0;const got=[],used={};for(const i of r){const e=M.E[i];n=e.a===n?e.b:e.a;last=e.m;used[i]=1;if(n===M.key)k=true;const g=M.P.indexOf(n);if(g>=0&&!got.includes(g))got.push(g);}return{n,last,key:k,got,used};}
// why he can't go that way, or '' if he can
export function no(M,r,i){const s=at(M,r),e=M.E[i];if(s.n===M.Z)return'He’s there already.';if(r.length>=M.N)return'No daylight left. Take a step back.';if(other(e,s.n)<0)return e.b===s.n?'That slide only goes one way.':'That’s not next to him.';if(e.m===s.last)return'Not the same move twice running. He’s stiff.';if(e.lock&&!s.key)return'Locked. The key’s on the map.';if(e.once&&s.used[i])return'That path’s already gone.';return'';}
export function routes(M,cap=4e5){const out=[];let n=0;const go=r=>{if(++n>cap)return;const s=at(M,r);if(s.n===M.Z){out.push({r:r.slice(),g:s.got.length});return;}if(r.length>=M.N)return;for(let i=0;i<M.E.length;i++)if(!no(M,r,i)){r.push(i);go(r);r.pop();}};go([]);return out;}
export const secs=(M,r)=>r.reduce((a,i)=>a+MV[M.E[i].m].sec,0);
export function rate(M){const q=routes(M),b=q.filter(x=>x.g===3);if(!b.length)return null;const ok=b.filter(x=>x.r.some(i=>M.E[i].m==='look')&&new Set(x.r.map(i=>M.E[i].m)).size>=3);return{all:q.length,best:b.length,ok:ok.length,r:(ok[0]||b[0]).r,none:q.filter(x=>x.g<2).length};}
const NN=l=>l<2?4:l<4?5:l<12?6:l<DAYS?6+(l%6>2?1:0):6;
export function find(l,from=1){for(let s=from;s<from+20000;s++){const M=gen(l,s);if(!M)continue;M.N=NN(l);const t=rate(M);if(!t||!t.ok||t.best>(l<2?4:l<6?5:3)||t.none<(l<6?1:3))continue;if(M.key>=0&&!t.r.some(i=>M.E[i].lock))continue;if(M.p===2&&!t.r.some(i=>M.E[i].one))continue;if(M.p===4&&!M.E.some(e=>e.once))continue;return{M,s,t};}return null;}
export const SEED=[54,22,42,52,115,68,238,341,143,753,153,482,1894,863,718,589,913,239,6894,2994,10132,13259,3773,877,823,426,2900,422,501,1525,338,1367,1102,3416,382,11175];
export function map(l){if(l<DAYS&&SEED[l]){const M=gen(l,SEED[l]);M.N=NN(l);return M;}for(let s=l*37%9000+1;;s++){const M=gen(l,s);if(!M)continue;M.N=7;const t=rate(M);if(t&&t.ok&&t.best<9&&t.none>0&&secs(M,t.r)<=130&&(M.key<0||t.r.some(i=>M.E[i].lock)))return M;}}
