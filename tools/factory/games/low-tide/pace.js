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
// how full the lungs should be at time t: 0 empty, 1 full, always smooth
export function full(P,t){if(t<0)return 0;const q=P.L[find(P,t)],u=(t-q.t)/q.p;if(u>=1)return 0;return u<IN?.5-.5*Math.cos(Math.PI*u/IN):.5+.5*Math.cos(Math.PI*(u-IN)/(1-IN));}
export const inward=(P,t)=>{const q=P.L[find(P,t)];return(t-q.t)/q.p<IN;};
