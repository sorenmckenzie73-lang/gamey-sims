// The rules. A sky full of balloons, and one of them's the one. A clue comes up: pop everything it can't be. Don't pop the real one.
import{ALL,BY,CLUE,say,RG}from'./facts.js';import{C}from'../not-there-goose/world.js';const{min,max,floor,ceil,round}=Math;
export const rng=s=>{let a=Math.imul(s|0,2654435761)>>>0;return()=>{a=a+0x6d2b79f5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296;};};
const shuf=(r,a)=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=floor(r()*(i+1));[a[i],a[j]]=[a[j],a[i]];}return a;};
const d=(name,k,N,n,T,tw='',o={})=>({name,k:k.split(' '),N,n,T,tw,need:ceil(n*.6),...o});
// N: how many balloons. n: how many skies. T: seconds for each clue
// n: every clue says what it ISN'T  d: they change places  m: they turn round, and you've got to remember  g: the Goose has got a pin too  l: word clues only  w: names, no pictures
export const LV=[
 d('Up they go','animals',6,4,13),d('A bigger sky','animals',8,5,12),d('In the kitchen','food',7,5,12),d('In the shed','things',8,5,12),
 d('Fur, fins and feathers','animals',10,5,11.5),d('Lunch','food',9,5,11.5),d('Wheels and strings','things',10,5,11),d('Mixed bag','animals food things',10,6,11),
 d('Eight countries','flags',7,5,15),d('Look at the flag','flags',8,5,14,'',{q:'f'}),d('Who’s next door?','flags',9,5,15,'',{q:'t@b'}),d('A lot of countries','flags',10,6,15),
 d('What it isn’t','animals',9,5,12,'n'),d('Not on the menu','food',9,5,12,'n'),d('Not a tool','things',10,6,12,'n'),d('Not that country','flags',9,5,15,'n'),
 d('They won’t stay put','animals',9,5,12,'d'),d('The Goose has got a pin','animals things',10,6,12,'g'),d('All change','food things',10,6,12,'d'),d('Two pins, one sky','flags',10,6,14,'g'),
 d('They’ve turned round','animals',6,5,14,'m'),d('Remember your lunch','food',7,5,14,'m'),d('Behind you','things',8,6,14,'m'),d('Shy countries','flags',7,5,16,'m'),
 d('Only the words','animals food things',9,6,13,'l'),d('No pictures','flags',10,6,14,'w'),d('Pins and nots','animals things',11,6,11,'ng'),d('The last balloon','animals food things flags',12,8,12,'?')];
export const CH=['The first few','A crowded sky','Countries','What it isn’t','They won’t behave','Turned round','The whole sky'],CHN=['Read the clue, then pop everything it can’t be. The one that’s left at the end is the answer.','More of them, and the clues come quicker.','Every balloon’s got a flag on. The clues are about the country.','Now you’re told what it isn’t. Think before you pop.','Some change places. And the Goose has found a pin.','They turn their backs on you. Look hard while you can.','All of it. Good luck.'];
// clues that could be asked about these, most useful first. keep: never throws the real one out
const cand=(k,L,D)=>{if(k!=='flags'){const a=Object.keys(CLUE[k]);const w=['~V','~2','~#3','~#4','~#5','~#6','~#7','~#8'];return D.tw.includes('l')?w.concat([...new Set(L.map(x=>'~^'+x.n[0].toUpperCase()))]):a.concat(w.slice(0,5));}const S=new Set(['s','b','n','u','B','H','fr','fb','fg','fy','fw','fk','~V','~2']);for(const x of L){if(x.c.r!=='xx')S.add('@'+x.c.r);if(x.c.c)S.add('c'+x.c.c.normalize('NFD')[0]);for(const n of x.c.nb)S.add('t'+n);S.add('~^'+x.n[0]);}let a=[...S];if(D.q)a=a.filter(c=>D.q.includes(c[0]));return a;};
export function puzzle(r,k,N,D){const P=ALL[k],neg=D.tw.includes('n');for(let go=0;go<400;go++){const L=shuf(r,P).slice(0,N),t=L[0],Q=shuf(r,cand(k,L,D));let left=L.slice(1);const cl=[],used={};
  // countries near each other make better questions, so a few are chosen to be neighbours
  for(let z=0;z<9&&left.length;z++){let best=null,bs=-1;for(const q of Q){if(used[q])continue;const a=t.is(q);if(a===undefined||neg&&a||q[0]==='~'&&a===false&&q[1]!=='V'&&q[1]!=='2')continue;let no=[],ok=true;for(const x of left){const b=x.is(q);if(b===undefined){ok=false;break;}if(b!==a)no.push(x);}if(!ok||!no.length)continue;const f=no.length/left.length;if(f>.62&&left.length>2)continue;const w=q[0]==='~'&&!D.tw.includes('l')?.35:1,s=(f+.25)*w*(.55+r()*.9);if(s>bs){bs=s;best={q,a,no};}}if(!best)break;used[best.q]=1;cl.push({q:best.q,a:best.a,t:say(k,best.q)[best.a?0:1],no:best.no.map(x=>x.id)});left=left.filter(x=>!best.no.includes(x));}
  if(!left.length&&cl.length>=min(4,N-3)&&cl.length<=8)return{t:t.id,L:shuf(r,L).map(x=>x.id),cl};}return null;}
export const fresh=(def,seed,o={})=>({def,seed,o,i:0,ph:'open',t:0,ev:[],J:null,score:0,ok:0,lost:0,slips:0,str:0});
const go=(S,ph)=>{S.ph=ph;S.t=0;S.ev.push({k:ph});};
export function deal(S){const D=S.def,r=rng(S.seed*7919+S.i*131+3),e=D.lives,tw=D.tw==='?'?['','n','d','g','m','l','ng','w'][S.i%8]:e?['','','n','','d','g','','m','l','w'][S.i%10]:D.tw,N=e?min(12,6+floor(S.i/2)):tw.includes('m')?min(8,D.N):D.N,k=D.k[floor(r()*D.k.length)],d2={...D,tw,q:D.tw==='?'||e?null:D.q};let p=null;for(let i=0;i<8&&!p;i++)p=puzzle(r,k,max(5,N-(i>>1)),{...d2,q:i>5?null:d2.q});if(!p)p=puzzle(r,'animals',6,{tw:''});return{...p,k,tw,c:0,gone:{},slip:0,T:e?max(6,13-S.i*.22):D.T,ord:p.L.slice(),pick:null,pops:0};}
export function begin(S){S.J=deal(S);S.res=null;S.gain=0;S.str=0;go(S,'look');}
export const alive=J=>J.L.filter(i=>!J.gone[i]);
export const bad=J=>J.ph0==='x'?[]:J.cl[J.c].no.filter(i=>!J.gone[i]);
function clue(S){const J=S.J;if(J.tw.includes('d')&&J.c>0){const r=rng(S.seed*31+S.i*17+J.c),a=alive(J),sl=a.map(i=>J.ord.indexOf(i)),q=shuf(r,a);sl.forEach((s,i)=>J.ord[s]=q[i]);}J.gs=J.tw.includes('g')?1.8+rng(S.seed*7+S.i*5+J.c*3)()*3:0;go(S,'clue');}
function win(S,how){const J=S.J;S.ok++;S.res=1;S.how=how;if(how==='claim')S.gain+=J.left*40;else S.gain+=50;S.gain=max(10,S.gain-J.slip*15);S.score+=S.gain;go(S,'done');}
function lose(S,w){S.lost++;S.res=0;S.why=w;S.score+=max(0,floor(S.gain/2));go(S,'done');}
const slip=(S,k,o={})=>{S.J.slip++;S.slips++;S.str=0;S.ev.push({k,...o});if(S.J.slip>=3){lose(S,'slips');return true;}return false;};
// stick a pin in one
export function pop(S,id){const J=S.J;if(S.ph!=='clue'||J.gone[id]||!J.L.includes(id))return false;J.gone[id]=1;if(id===J.t){S.ev.push({k:'pop',id,ok:0});lose(S,'popped');return true;}if(J.cl[J.c].no.includes(id)){S.str++;const g=10+min(10,S.str*2);S.gain+=g;J.pops++;S.ev.push({k:'pop',id,ok:1,g});after(S);return true;}S.ev.push({k:'pop',id,ok:0});if(!slip(S,'slip',{id}))after(S);return true;}
// say which one it is, before the clues run out. right, and every clue you didn't need is worth something. wrong, and it's over
export const canClaim=S=>S.ph==='clue'&&alive(S.J).length>2;
export function claim(S,id){const J=S.J;if(!canClaim(S)||J.gone[id])return false;J.left=J.cl.length-J.c;S.ev.push({k:'claim',id,ok:id===J.t});if(id===J.t)win(S,'claim');else{J.pick=id;lose(S,'claim');}return true;}
function after(S){const J=S.J;if(S.ph!=='clue'||bad(J).length)return;if(alive(J).length===1)return win(S,'last');go(S,'gap');}
export function next(S){if(S.ph!=='done')return;S.i++;if(S.def.lives?S.lost>=S.def.lives:S.i>=S.def.n)return go(S,'over');begin(S);}
export const LOOK=S=>S.J.tw.includes('m')?5.5:2;
export function step(S,dt,hold){if(!hold)S.t+=dt;const J=S.J;switch(S.ph){case'open':if(S.t>1.6)begin(S);break;case'look':if(S.t>LOOK(S))clue(S);break;
 case'gap':if(S.t>.75){do J.c++;while(J.c<J.cl.length&&!bad(J).length);if(J.c>=J.cl.length)win(S,'last');else clue(S);}break;
 case'clue':if(J.gs&&S.t>J.gs){J.gs=0;const r=rng(S.seed*13+S.i*29+J.c*7),b=bad(J),f=alive(J).filter(i=>i!==J.t&&!b.includes(i)),w=r()<.4&&f.length>1,q=w?f:b.length>1?b:[];if(q.length){const id=q[floor(r()*q.length)];J.gone[id]=1;S.ev.push({k:'goose',id,w});after(S);}}
  if(S.ph==='clue'&&S.t>=J.T){const b=bad(J);for(const i of b)J.gone[i]=1;S.ev.push({k:'late',ids:b});if(!slip(S,'slow'))after(S);}break;}}
export const won=S=>S.ok>=S.def.need;
export function bot(S,m,s){if(S.ph==='done'&&S.t>1.5)return next(S);if(S.ph!=='clue')return;const J=S.J,A=alive(J),r=rng(S.seed*3+S.i*71+J.c*13+A.length*7+(m.seed||0)*911);r();if(S.t<(J.bt=S.t<J.bl?0:J.bt||0))return;J.bl=S.t;if(S.t<.8+(1-s)*2.6)return;if(J.bw&&J.bw.c===J.c&&S.t<J.bw.t)return;J.bw={c:J.c,t:S.t+.35+(1-s)*1.5};const b=bad(J);if(r()<.52+.48*s)return b.length&&pop(S,b[floor(r()*b.length)]);const x=A[floor(r()*A.length)];return x===J.t&&r()<.35?0:pop(S,x);}
export function sim(def,seed,s=1,o={}){const S=fresh(def,seed,o);let n=0;while(S.ph!=='over'&&n++<90000){if(s>=0)bot(S,{seed},s);step(S,.05);if(o.log)for(const e of S.ev)o.log(S,e);S.ev.length=0;}S.steps=n;return S;}
