// The rules of She Did It First. No drawing in here, so a robot can play it.
// There's a line of things in order, oldest first. You get another one, and you put it where it goes.
// Now and then the Goose has been at the labels: who was that really? Which two has he swapped?
import{SHE,WHEN,THEME}from'./facts.js';
const{floor,min,max,abs}=Math;
export const LIVES=3,CH=THEME;
// t themes, a things to measure from, n how many to put up, w how many whos, s swaps, g the closest two years can be
const L=(name,t,a,n,w,s,g)=>({name,t,a,n,w,s,g});
export const LV=[
 L('Opening day',[0],2,3,0,0,14),L('Before the phone',[0],2,4,0,1,10),L('She had it patented',[0],1,5,1,1,6),L('He copied it',[0],1,6,1,1,4),
 L('Take-off',[1],2,4,1,0,8),L('A bit higher',[1],1,5,1,1,6),L('Right up there',[1],1,6,1,1,3),L('Machines and wings',[0,1],2,6,1,1,4),
 L('The doctor will see you',[2],2,4,1,1,8),L('Ten colleges said no',[2],1,5,1,1,6),L('In the lab',[2],1,6,2,1,4),L('Pills and pilots',[1,2],2,6,2,1,3),
 L('Pack a small bag',[3],2,4,1,1,8),L('Over the ice',[3],1,5,1,1,6),L('Two hours quicker',[3],1,7,2,1,3),L('There and back',[0,2,3],2,7,2,1,3),
 L('Look up',[4],2,4,1,1,6),L('Little Green Men',[4,1],1,5,2,1,5),L('Told she was wrong',[4,2],1,6,2,1,3),L('It all adds up',[4,0,3],2,7,2,1,3),
 L('Once upon a time',[5],2,4,1,1,10),L('Cabbages',[5],1,5,2,1,5),L('Cut it out',[5],1,6,2,1,3),L('Four thousand years',[5,4,2],2,7,2,1,3),
 L('Stay sitting down',[6],1,4,1,1,8),L('Thirty-two thousand names',[6,3],1,6,2,1,3),L('Say it louder',[6,5,0],2,7,2,2,2),L('The whole museum',[0,1,2,3,4,5,6],1,8,3,2,2)];
const rng=s=>()=>{s=(s+0x6d2b79f5)|0;let t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296;};
export const by=id=>SHE.find(q=>q.id===id)||WHEN.find(q=>q.id===id);
export function deal(def,seed){for(let k=0;k<4000;k++){const R=rng(seed*7919+k*104729+11),pick=a=>a.splice(floor(R()*a.length),1)[0],ok=(a,e)=>a.every(q=>abs(q.y-e.y)>=def.g),line=[],new_=[];
  const pool=SHE.filter(q=>def.t.includes(q.t)),ev=[...WHEN].filter(e=>def.t.includes(5)||e.id!=='pyr');let tr=0;
  // make sure every theme gets a look in
  const want=[...def.t].sort(()=>R()-.5);while(new_.length<def.n&&tr++<300){const th=want[new_.length%want.length],a=pool.filter(q=>(q.t===th||tr>120)&&!new_.includes(q)&&ok(new_,q));if(!a.length)continue;new_.push(a[floor(R()*a.length)]);}
  if(new_.length<def.n)continue;const lo=min(...new_.map(q=>q.y)),hi=max(...new_.map(q=>q.y));tr=0;while(line.length<def.a&&tr++<200&&ev.length){const e=pick(ev);if(ok([...new_,...line],e)&&!new_.some(q=>q.p===e.p)&&(e.y>lo-60&&e.y<hi+30||e.id==='pyr'))line.push(e);}if(line.length<def.a)continue;
  line.sort((a,b)=>a.y-b.y);
  // hang, hang, who, hang, ... swap
  const q=[];let w=def.w,s=def.s;new_.forEach((e,i)=>{q.push(['hang',e.id]);if(i>=1&&w>0&&(def.n-1-i<=w||R()<.45)){w--;q.push(['who']);}if(s>1&&i===floor(def.n*.6)){s--;q.push(['swap']);}});while(w-->0)q.push(['who']);while(s-->0)q.push(['swap']);
  return fresh({def,seed,line:line.map(e=>e.id),q});}throw new Error('no deal '+def.name+' '+seed);}
export const fresh=s=>({...s,line:[...s.line],i:0,life:LIVES,bad:0,goof:0,end:'',log:[],sw:null,op:null,seen:s.seen||[]});
const R1=(S,k)=>{const x=Math.sin(S.seed%9973*12.9+S.i*78.2+k*37.7)*43758.5;return x-floor(x);};
// get the next job ready: who's on the labels, which three names to pick from
export function ready(S){const c=S.q[S.i];S.sw=S.op=null;if(!c)return null;const w=S.line.filter(id=>!by(id).ev);
 if(c[0]==='who'){const fr=w.filter(id=>!S.seen.includes(id)),a=fr.length?fr:w,t=a[floor(R1(S,1)*a.length)],o=[t],P=SHE.filter(q=>S.def.t.includes(q.t)&&!S.line.includes(q.id)).map(q=>q.id);if(P.length<4)P.push(...SHE.filter(q=>!S.line.includes(q.id)&&!P.includes(q.id)).map(q=>q.id));let k=2;while(o.length<3){const c2=P[floor(R1(S,k)*P.length)];if(!o.includes(c2))o.push(c2);k++;}o.sort((a,b)=>R1(S,9+a.length+a.charCodeAt(1))-R1(S,9+b.length+b.charCodeAt(1)));S.op={t,o};}
 if(c[0]==='swap'){let a=floor(R1(S,3)*w.length),b=floor(R1(S,4)*(w.length-1));if(b>=a)b++;S.sw={a:w[a],b:w[b],got:[]};}return c;}
export const right=S=>{const e=by(S.q[S.i][1]);let g=0;while(g<S.line.length&&by(S.line[g]).y<e.y)g++;return g;};
const lose=S=>{S.life--;if(S.life<=0)S.end='lost';},on=S=>{S.i++;if(!S.end&&S.i>=S.q.length)S.end='won';};
export function hang(S,g){const c=S.q[S.i];if(S.end||!c||c[0]!=='hang'||!Number.isInteger(g)||g<0||g>S.line.length)return null;const r=right(S),ok=g===r;S.line.splice(r,0,c[1]);S.log.push(['h',g]);const near=!ok&&abs(g-r)===1;if(!ok){S.bad++;if(!near)lose(S);}on(S);return{ok,near,at:r,id:c[1],g};}
export function who(S,k){const c=S.q[S.i];if(S.end||!c||c[0]!=='who'||!S.op||k<0||k>2||!Number.isInteger(k))return null;const ok=S.op.o[k]===S.op.t,t=S.op.t;S.seen.push(t);S.log.push(['w',k]);if(!ok){S.goof++;lose(S);}on(S);return{ok,t,said:S.op?.o[k]};}
// point at two. Get one wrong and he laughs
export function swap(S,id){const c=S.q[S.i],w=S.sw;if(S.end||!c||c[0]!=='swap'||!w||w.got.includes(id)||!S.line.includes(id)||by(id).ev)return null;const ok=id===w.a||id===w.b;S.log.push(['s',id]);if(ok){w.got.push(id);if(w.got.length>1){on(S);return{ok,done:1,a:w.a,b:w.b};}return{ok};}S.goof++;lose(S);if(S.end)return{ok,a:w.a,b:w.b,done:1};on(S);return{ok,done:1,a:w.a,b:w.b};}
export const answer=S=>{const c=S.q[S.i];return!c?null:c[0]==='hang'?['h',right(S)]:c[0]==='who'?['w',S.op.o.indexOf(S.op.t)]:['s',S.sw.got.includes(S.sw.a)?S.sw.b:S.sw.a];};
export const act=(S,a)=>a[0]==='h'?hang(S,a[1]):a[0]==='w'?who(S,a[1]):swap(S,a[1]);
export const label=(S,id)=>S.sw&&!S.sw.shown?id===S.sw.a?by(S.sw.b).n:id===S.sw.b?by(S.sw.a).n:by(id).n:by(id).n;
