// The breathing plan, with no drawing, so it can be tested on its own.
// Why these numbers:
//  * 6 breaths a minute: slow paced breathing in the trials sits at about 5 to 6 (Fincham 2023, Sci Rep; Laborde and others).
//  * 5 minutes or more, and 6 sessions over a week or more: what the practices that worked had in common (review of 72 practices, 2023, PMC10741869).
//  * in 4, out 6: comfortable. A 12 week trial of 100 people found the ratio makes no clear difference (Birdee 2023), so nobody is told off about it.
//  * start at the player's own pace and slow a little each breath, so nobody has to gasp. No breath holding, no fast breathing.
export const GOAL=10,IN=.4,START=6,clamp=(v,a,b)=>v<a?a:v>b?b:v;
export const own=p=>clamp(p,3.6,9);
// length of breath number n when the player started at p0 seconds a breath: it closes the gap by 12% each time, never by more than half a second
export function plan(p0,minutes){const L=[];let p=own(p0),t=0;while(t<minutes*60){L.push({t,p});t+=p;p=Math.min(GOAL,p+Math.min(.5,(GOAL-p)*.12+.05));}return{L,end:t};}
export const find=(P,t)=>{let a=0,b=P.L.length-1;while(a<b){const m=a+b+1>>1;P.L[m].t<=t?a=m:b=m-1;}return a;};
// The 36 dives. Each part adds one thing, and the pearls you follow go away for longer and longer, so in the end you can do it without the game.
//  n follow the pearls   s two breaths in, one long one out ("cyclic sighing", Balban and others 2023)   h hum it out   c count in your head   o on your own, no pearls
export const PARTS=[
 {n:'The Shallows',say:'The storm put the reef’s lights out. You’re the only one still glowing.'},
 {n:'Kelp Forest',say:'New: two breaths in, one long breath out. Like a big sigh.'},
 {n:'Coral City',say:'New: hum while you breathe out. Nobody down here minds.'},
 {n:'The Wreck',say:'New: count your breaths in your head. The pearls won’t help you with that.'},
 {n:'The Dark',say:'New: the pearls run out for a bit. Keep the pace on your own.'},
 {n:'The Deep',say:'Something very big is asleep at the bottom.'}];
export const DIVES=36,part=l=>l<36?Math.floor(l/6):[0,5,2,4,1,3][l%6];
export function stretches(l,min){const T=min*60,p=part(l),k=l<DIVES?l%6:5,q=(K,len)=>K.map((c,i)=>({k:c,len:Array.isArray(len)?len[i]:len}));let L;
  if(p===0)L=[];else if(p<4)L=q(Array(k<2?1:k<4?2:3).fill('nshc'[p]),34+k*4);else if(p===4)L=q(k<3?['o']:['o','o'],20+k*8);
  else L=[q(['s','o'],[40,60]),q(['h','o'],[40,70]),q(['c','o'],[45,80]),q(['s','h','o'],[35,35,90]),q(['o'],[130]),q(['o'],[180])][k];
  const all=L.reduce((a,b)=>a+b.len,0),from=Math.min(75,T-all-24),room=(T-from-all-20)/Math.max(1,L.length);let t=from;return L.map(q=>{const a=t+room*.4;t=a+q.len+room*.6;return{k:q.k,a,b:a+q.len};});}
export function dive(l,p0,min){const P=plan(p0,min),Q=stretches(l,min);for(const b of P.L){const i=Q.findIndex(q=>b.t>=q.a&&b.t<q.b);b.k=i<0?'n':Q[i].k;b.s=i;}P.Q=Q;return P;}
// how full the lungs should be at time t: 0 empty, 1 full, always smooth. A sigh fills most of the way, eases off, then takes a sip more.
const up=u=>.5-.5*Math.cos(Math.PI*u);
export function full(P,t){if(t<0)return 0;const q=P.L[find(P,t)],u=(t-q.t)/q.p;if(u>=1)return 0;if(u>=IN)return .5+.5*Math.cos(Math.PI*(u-IN)/(1-IN));const v=u/IN;return q.k==='s'?v<.62?.78*up(v/.62):.78+.22*up((v-.62)/.38):up(v);}
export const inward=(P,t)=>{const q=P.L[find(P,t)];return(t-q.t)/q.p<IN;};
export const sip=(P,t)=>{const q=P.L[find(P,t)],u=(t-q.t)/q.p;return q.k==='s'&&u>=IN*.62&&u<IN;};
