// The rules of Seven Front Doors. No drawing in here, so a robot can play it.
// A round table with food on a middle bit that turns. Turn it, say tuck in, and everybody takes some of what's in front of them.
import{DISH,WHO,HOME}from'./homes.js';
const{floor,min,max}=Math;export const DOORS=HOME;
// n places, d dishes, g guests, h how hungry (total), s how many spare goes. u: tuck-ins before the sun's down
const L=(name,home,n,g,d,h,o={})=>({name,home,n,g,d,h,...o});
export const LV=[
 L('Two loaves',0,5,2,3,3),L('Somebody’s vegetarian',0,5,3,4,4),L('More soup, Grandpa',0,6,4,4,6),L('Nobody goes home hungry',0,6,5,5,8),
 L('Nearly sunset',1,5,3,4,5,{u:1}),L('A date first',1,6,3,4,6,{u:1}),L('Hana can’t wait',1,6,4,5,8,{u:1}),L('The whole street',1,7,5,5,9,{u:2}),
 L('Two helpings',2,6,3,4,6),L('Who’s having what?',2,6,4,5,8),L('Seconds',2,7,5,5,9),L('Christmas in Lagos',2,7,6,6,11),
 L('Sit anywhere',3,6,3,4,6),L('Round rotis',3,6,4,5,8),L('A bit of everything',3,7,5,5,10),L('Everybody gets the same',3,8,6,6,12),
 L('Lamps on the path',4,6,3,4,6,{l:1}),L('Somebody’s at the door',4,6,4,5,8,{l:1}),L('Another box',4,7,5,5,9,{l:2}),L('No more sweets, please',4,7,5,6,11,{l:2}),
 L('Grandma first',5,6,3,4,6),L('Paper lanterns',5,6,4,5,8),L('Full moon',5,7,5,5,10),L('Anybody who walks past',5,8,6,6,12),
 L('He’s let the Goose in',6,6,4,5,7),L('Sunday lunch',6,7,5,6,9),L('Everybody’s here',6,8,6,6,11),L('Pass the potatoes',6,8,7,7,13)];
export const rng=s=>()=>{s=(s+0x6d2b79f5)|0;let t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296;};
export const mod=(a,n)=>((a%n)+n)%n;
// what this person will have, at this table
export const guest=(H,id)=>{const w=WHO[id],o=H.here[id],x=typeof o==='object'?o:{};return{id,no:typeof o==='string'?o:w.no,big:x.big??w.big??0,goose:w.goose||0,fast:H.fast?.includes(id)?1:0,elder:H.elder===id?1:0};};
export const eats=(S,p,d)=>{if(!d||d.left<=0||p.need<=0&&!p.goose)return 0;if(p.goose)return 1;const k=DISH[d.id].k;if(p.no.includes(k))return 0;if(p.fast){if(S.t<S.sun)return 0;if(p.had===0&&d.id!=='dates')return 0;}if(S.once&&p.last===d.id)return 0;return min(p.big&&!0?2:1,p.need,d.left);};
// turn it round so slot 0 sits at place o
export const at=(S,o,seat)=>S.dish[mod(seat-o,S.n)];
export function what(S,o){const el=S.g.find(p=>p.elder&&p.had===0);const go=!el||eats(S,el,at(S,o,el.seat))>0;return S.g.map(p=>{const d=at(S,o,p.seat),q=go?eats(S,p,d):0;return{q,d:d&&d.left>0?d.id:null,wait:!go&&eats(S,p,d)>0,sun:p.fast&&S.t<S.sun?1:0,date:p.fast&&S.t>=S.sun&&p.had===0&&p.need>0?1:0};});}
export function tuck(S,o){if(S.end||!Number.isInteger(o)||o<0||o>=S.n)return null;const w=what(S,o),r=[];S.g.forEach((p,i)=>{const q=w[i].q;r.push({q,d:q?w[i].d:null});if(!q)return;const d=at(S,o,p.seat);d.left-=q;p.last=d.id;p.had+=q;if(!p.goose)p.need-=q;});S.o=o;S.t++;S.log.push(o);
 // the neighbours
 const came=[];for(const x of S.late)if(!x.in&&S.t>=x.t){x.in=1;S.dish[x.slot]={id:x.id,left:x.left};came.push(x.slot);}
 if(S.g.every(p=>p.goose||p.need<=0))S.end='won';else if(S.t>=S.max)S.end='lost';return{r,came,ate:r.reduce((a,b)=>a+b.q,0)};}
export const copy=S=>({...S,dish:S.dish.map(d=>d&&{...d}),g:S.g.map(p=>({...p})),late:S.late.map(x=>({...x})),log:[...S.log]});
const key=S=>S.t+'|'+S.dish.map(d=>d?d.id[0]+d.id[1]+d.left:'-').join()+'|'+S.g.map(p=>p.need+(p.had?'h':'')+(S.once?p.last:'')).join();
// fewest tuck-ins to feed everybody, or null
export function solve(S,cap=9,lim=60000){let Q=[[S,[]]];const seen=new Set([key(S)]);let c=0;for(let d=0;d<cap&&Q.length;d++){const N=[];for(const[s,p]of Q)for(let o=0;o<s.n;o++){if(++c>lim)return null;const t=copy(s);t.max=99;const r=tuck(t,o);if(!r.ate&&!(t.t<=t.sun)&&!r.came.length&&!t.late.some(x=>!x.in))continue;const q=[...p,o];if(t.end==='won')return q;const k=key(t);if(!seen.has(k)){seen.add(k);N.push([t,q]);}}Q=N;}return null;}
export function deal(def,seed){const H=HOME[def.home];for(let z=0;z<900;z++){const R=rng(seed*7919+z*104729+17),sh=a=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=floor(R()*(i+1));[a[i],a[j]]=[a[j],a[i]];}return a;};
  let ids=sh(H.g.filter(i=>i!==H.host&&i!==H.elder&&i!=='goose'));const must=[H.host];if(H.elder)must.push(H.elder);if(H.fast)must.push(...H.fast.filter(i=>i!==H.host));if(def.home===6)must.push('goose');if(def.home===2&&!must.includes('chidi'))must.push('chidi');ids=[...new Set([...must,...ids])].slice(0,max(def.g+(def.home===6?1:0),must.length));
  const seats=sh([...Array(def.n).keys()]).slice(0,ids.length),g=ids.map((id,i)=>({...guest(H,id),seat:seats[i],need:0,had:0,last:''}));const real=g.filter(p=>!p.goose);real.forEach(p=>p.need=p.big?2:1);let left=def.h-real.reduce((a,p)=>a+p.need,0);let tr=0;while(left>0&&tr++<60){const p=real[floor(R()*real.length)];if(p.need<(p.big?4:3)){p.need++;left--;}}
  let ds=sh(H.d);const first=H.fast?['dates']:H.id==='fri'?['challah','soup']:[];ds=[...first,...ds.filter(d=>!first.includes(d))];ds=ds.slice(0,def.d);const slots=sh([...Array(def.n).keys()]),dish=Array(def.n).fill(null),late=[];ds.forEach((id,i)=>{if(def.l&&i>=ds.length-def.l)return;dish[slots[i]]={id,left:0};});if(def.l)for(let i=0;i<def.l;i++)late.push({t:1+i,slot:slots[ds.length-1-i],id:ds[ds.length-1-i],left:0,in:0});
  // enough to go round, and one or two over
  const all=[...dish.filter(Boolean),...late];let food=def.h+1+(def.home===6?3:0)+(seed%2);tr=0;all.forEach(d=>{d.left=1;food--;});while(food>0&&tr++<80){const d=all[floor(R()*all.length)];if(d.left<4){d.left++;food--;}}
  const S={seed,def,home:def.home,n:def.n,g,dish,late,t:0,sun:def.u||0,once:H.once||0,max:99,o:floor(R()*def.n),log:[],end:''};
  if(!real.every(p=>all.some(d=>!p.no.includes(DISH[d.id].k))))continue;const p=solve(S,8);if(!p)continue;const need=max(...real.map(q=>Math.ceil(q.need/(q.big?2:1))))+S.sun;
  // not one you'd do without thinking
  const g1=greedy(copy(S));if(def.g>2&&g1&&g1<=p.length&&z<420)continue;if(p.length<min(6,need+(z<300&&def.g>2?1:0)))continue;if(p.length>7)continue;
  S.par=p.length;S.max=p.length+(def.home<1?3:def.home<4?2:1);let lo=99;for(let o=0;o<S.n;o++){const q=what(S,mod(S.o+o,S.n)).filter(w=>w.q).length;if(q<lo){lo=q;S.first=mod(S.o+o,S.n);}}return S;}throw new Error('no deal '+def.name+' '+seed);}
// somebody who feeds as many as they can every time
export function greedy(S){S.max=12;while(!S.end){let b=0,bo=0;for(let o=0;o<S.n;o++){const w=what(S,o).reduce((a,x,i)=>a+(S.g[i].goose?-x.q:x.q),0);if(w>b){b=w;bo=o;}}if(!b&&!(S.t<S.sun)&&!S.late.some(x=>!x.in))return 0;tuck(S,bo);}return S.end==='won'?S.t:0;}
export const hint=S=>{const t=copy(S);const p=solve(t,S.max-S.t);return p?p[0]:null;};
export const stuck=S=>!S.end&&hint(S)===null;
