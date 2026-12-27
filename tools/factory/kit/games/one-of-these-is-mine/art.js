// The rules of One of These Is Mine. No drawing in here, so a robot can play it.
// A picture is 100 across and 75 down. The Goose copies yours, and every copy's got exactly one thing wrong with it.
import{SYM,ROUND,COL,BACK}from'./shapes.js';
const{floor,min,max,abs,hypot,PI}=Math;export const LIVES=3,MAXI=12,TH=['Still life','At the seaside','Funny faces','In the garden','On the farm','Town at night','Up in space'];
const SUB=[{g:'table',b:0,t:['apple','pear','banana','orange','grapes','cup','bottle','flower']},{g:'sea',b:1,t:['sun','boat','fish','umbrella','cloud','crab','palm','star']},{g:'face',b:6,t:['eye','nose','mouth','hat','glasses','tash','ear','bow']},{g:'grass',b:1,t:['flower','tulip','tree','butterfly','mushroom','snail','sun','leaf']},{g:'grass',b:7,t:['hen','sheep','pig','house','tree','cat','sun','cloud']},{g:'road',b:5,t:['house','tower','moon','car','lamp','cat','star','tree']},{g:'space',b:5,t:['planet','rocket','alien','saucer','star','moon','sun','cat']}];
// sub which place, need how many things, r the rounds: [kind, how many pictures, how small the change is 0-3]
const L=(name,sub,need,...r)=>({name,sub,need,r});
export const LV=[
 L('A bowl of fruit',0,4,['mine',3,0],['mine',3,0]),L('Something to drink',0,5,['mine',3,0],['fix',1,0],['mine',4,1]),L('The Goose gets a brush',0,5,['mine',4,1],['fix',1,1],['mine',4,1]),L('Nobody move that pear',0,6,['mine',4,1],['fix',1,1],['mine',5,2]),
 L('Sunny with crabs',1,5,['mine',3,1],['mine',4,1],['fix',1,1]),L('Two boats',1,6,['mine',4,1],['fix',1,1],['mine',5,1]),L('Whose umbrella’s that?',1,6,['mine',4,1],['fix',1,2],['mine',5,2]),L('The tide’s coming in',1,7,['mine',5,2],['fix',1,2],['mine',6,2]),
 L('Give him a nose',2,5,['mine',4,1],['mine',4,1],['fix',1,1]),L('Uncle Somebody',2,6,['mine',4,1],['fix',1,2],['mine',5,2]),L('Three eyes is fine',2,6,['mine',5,2],['fix',1,2],['mine',5,2]),L('Wanted poster',2,7,['mine',5,2],['fix',1,2],['mine',6,2]),
 L('Mind the snail',3,5,['mine',4,1],['fix',1,1],['mine',5,2]),L('Best mushroom in show',3,6,['mine',5,2],['fix',1,2],['mine',5,2]),L('Too many butterflies',3,7,['mine',5,2],['fix',1,2],['mine',6,2]),L('Over the wall',3,7,['mine',6,2],['fix',1,3],['mine',6,3]),
 L('Hens first',4,6,['mine',4,1],['fix',1,2],['mine',5,2]),L('A blue sheep',4,6,['mine',5,2],['fix',1,2],['mine',6,2]),L('The pig’s good side',4,7,['mine',5,2],['fix',1,3],['mine',6,2]),L('Cat on the roof',4,8,['mine',6,2],['fix',1,3],['mine',6,3]),
 L('Lights on',5,6,['mine',5,2],['fix',1,2],['mine',5,2]),L('Last bus home',5,7,['mine',5,2],['fix',1,3],['mine',6,2]),L('Nobody’s asleep',5,8,['mine',6,2],['fix',1,3],['mine',6,3]),L('Rooftops',5,8,['mine',6,3],['fix',1,3],['mine',6,3]),
 L('One small cat',6,6,['mine',5,2],['fix',1,2],['mine',6,2]),L('Wrong planet',6,7,['mine',6,2],['fix',1,3],['mine',6,3]),L('They come in peace',6,8,['mine',6,3],['fix',1,3],['mine',6,3]),L('The masterpiece',6,9,['mine',6,2],['fix',1,3],['mine',6,3],['fix',1,3],['mine',6,3])];
export const place=d=>SUB[d.sub];export const rng=s=>()=>{s=(s+0x6d2b79f5)|0;let t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296;};
export const cp=p=>({b:p.b,g:p.g,i:p.i.map(q=>({...q}))}),SMIN=12,SMAX=48;
export const okItem=q=>q&&typeof q.k==='string'&&[q.x,q.y,q.s,q.r].every(Number.isFinite)&&q.x>=0&&q.x<=100&&q.y>=0&&q.y<=75&&q.s>=SMIN-.01&&q.s<=SMAX+.01&&Number.isInteger(q.c)&&q.c>=0&&q.c<COL.length&&(q.f===0||q.f===1);
// how much of it is hidden behind things painted later
export const hid=(p,i)=>{const a=p.i[i];let n=0,c=0;for(let u=-2;u<=2;u++)for(let v=-2;v<=2;v++){if(u*u+v*v>5)continue;c++;const x=a.x+u*a.s*.17,y=a.y+v*a.s*.17;if(x<1||x>99||y<1||y>74){n++;continue;}for(let j=i+1;j<p.i.length;j++){const b=p.i[j];if(hypot(x-b.x,y-b.y)<b.s*.4){n++;break;}}}return n/c;};
const inn=q=>q.x>=q.s*.3&&q.x<=100-q.s*.3&&q.y>=q.s*.3&&q.y<=75-q.s*.3;
// one thing wrong. d is how hard it is to see: 0 easy to 3 hard. returns what he did and which thing it was
const OPS=[['gone','new','col','back'],['col','new','gone','swap','size','flip','move','back'],['col','swap','size','flip','move','turn'],['size','flip','move','turn','swap']];
export function forge(P,R,d,skip=[],fix=0){for(let z=0;z<160;z++){const O=OPS[d].filter(o=>!fix||!['gone','back'].includes(o)),op=O[floor(R()*O.length)],p=cp(P),n=p.i.length,i=floor(R()*n),q=p.i[i],h=hid(P,i);if(h>.45)continue;let at=[i],key=op+i;const m=[26,20,14,10][d],zf=[1.7,1.5,1.36,1.27][d];
  if(op==='gone'){if(n<3)continue;p.i.splice(i,1);at=[];}
  else if(op==='new'){const t=P.i[floor(R()*n)].k,s=max(15,min(26,P.i[i].s)),w={k:t,x:8+R()*84,y:8+R()*58,s,r:0,f:0,c:floor(R()*COL.length)};if(!inn(w)||P.i.some(b=>hypot(b.x-w.x,b.y-w.y)<(b.s+w.s)*.4))continue;p.i.push(w);at=[n];key='new'+round5(w.x)+round5(w.y);}
  else if(op==='col'){const c=floor(R()*COL.length);if(c===q.c||NEAR(c,q.c))continue;q.c=c;key+='c'+c;}
  else if(op==='swap'){const j=floor(R()*n),b=p.i[j];if(j===i||b.k===q.k&&b.c===q.c||hypot(b.x-q.x,b.y-q.y)<13||hid(P,j)>.45)continue;[q.x,b.x]=[b.x,q.x];[q.y,b.y]=[b.y,q.y];if(!inn(q)||!inn(b)||hid(p,i)>.5||hid(p,j)>.5)continue;at=[i,j];key='swap'+min(i,j)+max(i,j);}
  else if(op==='size'){const s=R()<.5?q.s*zf:q.s/zf;if(s<SMIN||s>SMAX)continue;q.s=s;key+=s>P.i[i].s?'+':'-';}
  else if(op==='flip'){if(SYM.includes(q.k))continue;q.f^=1;}
  else if(op==='turn'){if(ROUND.includes(q.k)||q.s<15)continue;q.r+=(R()<.5?-1:1)*[.9,.75,.6,.48][d];key+=q.r>P.i[i].r?'+':'-';}
  else if(op==='move'){const a=R()*PI*2,l=m*max(.8,min(1.25,q.s/24));q.x+=Math.cos(a)*l;q.y+=Math.sin(a)*l;if(!inn(q))continue;key+=floor(a/(PI/2));}
  else if(op==='back'){const b=floor(R()*BACK.length);if(b===p.b)continue;p.b=b;at=[];key='back'+b;}
  if(at.length&&op!=='swap'&&hid(p,at[0])>.45||skip.includes(key))continue;return{p,op,at,key};}return null;}
const round5=v=>floor(v/9),NEAR=(a,b)=>[[4,5],[5,6],[0,7],[1,2],[1,8],[0,1]].some(([x,y])=>x===a&&y===b||x===b&&y===a);
// is it ready to hang? enough things, and you can see them
export const seen=p=>p.i.filter((_,i)=>hid(p,i)<.6).length;export const ready=(def,p)=>p.i.length>=def.need&&seen(p)>=def.need-1;
// make a round out of your picture
export function round(P,def,n,seed){const[kind,k,d]=def.r[n],R=rng(seed*131+n*977+5),skip=[];if(kind==='fix'){let f=null;for(let e=d;e>=0&&!f;e--)f=forge(P,R,e,[],1);if(!f)f=forge(P,R,0,[]);return{kind,p:f.p,op:f.op,at:f.at};}
 // if every copy had its own one mistake you could find yours by comparing them, without remembering a thing. so most of the time they've all got the same mistake, and then yours is the odd one out
 const W=[];let base=null;if(d>0&&R()<.72){for(let z=0;z<30&&!base;z++){const f=forge(P,R,max(1,d-(z>15?1:0)),[],1);if(f&&f.op!=='new'&&f.op!=='swap')base=f;}if(base){W.push({...base});skip.push(base.key);}}
 let tr=0;while(W.length<k-1&&tr++<60){let f=null;const Q=base?base.p:P;for(let e=d;e>=0&&!f;e--)f=forge(Q,R,e,skip);if(!f)break;skip.push(f.key);if(base){if(f.at.includes(base.at[0])||f.op==='gone'||W.some(w=>JSON.stringify(w.p)===JSON.stringify(f.p)))continue;W.push({p:f.p,op:base.op,at:base.at,key:f.key});}else W.push(f);}
 while(W.length<k-1){const f=forge(base?base.p:P,R,0,skip);if(!f)break;skip.push(f.key);W.push({p:f.p,op:f.op,at:f.at,key:f.key});}
 const at=floor(R()*(W.length+1));W.splice(at,0,{p:cp(P),op:'',at:[],mine:1});return{kind,W,mine:at,dead:[]};}
export const start=(def,P,seed)=>{const S={def,P:cp(P),seed,n:0,life:LIVES,bad:0,peek:0,end:'',log:[]};S.q=round(S.P,def,0,seed);return S;};
const on=S=>{S.n++;if(S.n>=S.def.r.length)S.end='won';else S.q=round(S.P,S.def,S.n,S.seed);},lose=S=>{S.bad++;S.life--;if(S.life<=0)S.end='lost';};
export function choose(S,i){const q=S.q;if(S.end||q.kind!=='mine'||!Number.isInteger(i)||i<0||i>=q.W.length||q.dead.includes(i))return null;S.log.push(i);if(i===q.mine){on(S);return{ok:true,q};}q.dead.push(i);lose(S);return{ok:false,q,op:q.W[i].op,at:q.W[i].at};}
export function point(S,i){const q=S.q;if(S.end||q.kind!=='fix'||!Number.isInteger(i)||i<0||i>=q.p.i.length||q.dead?.includes(i))return null;S.log.push(i);if(q.at.includes(i)){on(S);return{ok:true,q};}(q.dead??=[]).push(i);lose(S);return{ok:false,q};}
export const answer=S=>S.q.kind==='mine'?S.q.mine:S.q.at[0];export const act=(S,i)=>S.q.kind==='mine'?choose(S,i):point(S,i);
// somebody painting without thinking about it much
const SKY={sun:[8,19],cloud:[9,20],moon:[9,20],star:[8,24],leaf:[8,26],butterfly:[14,40],boat:[31,42],fish:[44,54],umbrella:[44,58]},LOW=['crab','palm','tulip','tree','mushroom','snail','hen','sheep','pig','house','tower','car','lamp','cat','cup','bottle','apple','pear','banana','orange','grapes'],BIG=['palm','tree','house','tower','boat'];
export function auto(def,seed){const R=rng(seed*77+3),s=place(def),p={b:s.b,g:s.g,i:[]};let z=0;
 if(s.g==='face'){const F=[['eye',37,32,18],['eye',63,32,18],['nose',50,43,18],[R()<.5?'mouth':'tash',50,57,25],['hat',50,15,27],['ear',14,40,20],['bow',50,69,20],['ear',86,40,20],[R()<.5?'glasses':'tash',12,16,20],['bow',87,14,20]],c0=[floor(R()*COL.length)];F.slice(0,def.need).forEach(([k,x,y,z2],i)=>p.i.push({k,x:x+(R()-.5)*7,y:max(8,min(68,y+(R()-.5)*5)),s:z2+(R()-.5)*5,r:0,f:k==='ear'&&x<50?1:0,c:floor(R()*COL.length)}));return p;}
 const sp=s.g==='space';while(p.i.length<def.need&&z++<1500){const k=s.t[floor(R()*s.t.length)],Y=sp?[9,66]:s.g==='table'?[30,60]:SKY[k]&&s.g!=='table'?SKY[k]:LOW.includes(k)?[43,62]:[30,60];if(z<700&&(k==='sun'||k==='moon')&&p.i.some(q=>q.k===k))continue;const q={k,x:10+R()*80,y:Y[0]+R()*(Y[1]-Y[0]),s:(BIG.includes(k)?25:18)+R()*(BIG.includes(k)?10:11),r:0,f:!SYM.includes(k)&&R()<.4?1:0,c:floor(R()*COL.length)};if(BIG.includes(k)&&k!=='boat'&&!sp)q.y-=7;if(!inn(q)||p.i.some(b=>hypot(b.x-q.x,b.y-q.y)<(b.s+q.s)*(z<700?.42:z<1100?.32:.24)))continue;p.i.push(q);}return p;}
export const differs=(a,b)=>JSON.stringify(a)!==JSON.stringify(b);
