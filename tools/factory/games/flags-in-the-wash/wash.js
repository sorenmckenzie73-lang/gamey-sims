// The rules. No pictures in here.
// Customers come in, one after another. Their flag's come out of the wash wrong. Dye it right and hang it up. If it's still wrong you're told how many bits are wrong, not which.
import{F,ALL,DYE,pieces}from'./flags.js';
const{min,max,floor,round,ceil}=Math;
export const rng=s=>{let a=Math.imul(s|0,2654435761)>>>0;return()=>{a=a+0x6d2b79f5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296;};};
export const shuf=(r,a)=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=floor(r()*(i+1));[a[i],a[j]]=[a[j],a[i]];}return a;};
const L=s=>s.split(' ');
export const BAG={down:L('de nl pl at ua id hu bg lt ee lv co lu'),up:L('fr it ie be ng pe ro ml gn ci'),cross:L('dk se fi no is ch to gr'),shape:L('jp bd pw la ne cz bs sd cu jo kw qa bh tl ss'),star:L('vn so gh sn cm gw bf sr tg cl pa mm cn tr tn pk mv'),clever:L('jm tz tt ca br ar in us gb za sc mk bw mg bj ae th cr gm mu am ga sl ye')};
// ones that are easy to mix up
export const TWIN=[['ie','ci'],['id','pl'],['nl','lu'],['ml','gn'],['sn','ml'],['cm','sn'],['th','cr'],['qa','bh'],['tr','tn'],['ro','be'],['it','ie'],['gh','bf'],['jo','sd'],['no','is'],['dk','ch'],['bg','hu'],['bd','pw'],['pe','at'],['at','lv'],['sl','ga'],['jp','bd'],['cl','cu'],['so','vn'],['fi','se'],['ae','kw'],['co','am'],['lt','gn'],['ye','at'],['tn','mv'],['ar','in']];
const d=(name,bags,n,kinds,t,mess,extra,need)=>({name,bags:bags.split(' '),n,kinds,t,mess,extra,need:need??ceil(n*.7)});
// name, which flags, how many customers, what sort of jobs (d dye it, b it's gone white, w whose is it, p which one's mine, s which one's gone wrong), seconds each, how many bits are wrong, how many dyes you don't need
export const LV=[
 d('Hot wash','down',6,'dddddd',60,2,1),d('Who’s next?','down',7,'dpdwdpd',50,2,1),d('It’s gone white','down',6,'dbdbbd',60,2,1),d('Before lunch','down',8,'dpbswdbd',42,2,2),
 d('Standing up','up',6,'dddpdd',50,2,1),d('Back to front','up',7,'dpdwpdd',46,3,2),d('Too much bleach','up',7,'bdbpbdb',50,3,2),d('Stripes, all of them','up down',9,'dpbswdbpd',40,3,2),
 d('Crosses','cross',6,'ddpddd',52,2,1),d('Cold countries','cross',7,'dwdpdsd',46,2,2),d('Snowed under','cross',7,'bpdbsbd',50,3,2),d('Mixed load','cross up down',9,'dpbswbdpd',40,3,2),
 d('Circles and corners','shape',7,'ddpddwd',50,2,2),d('Moons and suns','shape',7,'dpdswdd',46,2,2),d('White as a sheet','shape',7,'bdpbsbb',52,3,2),d('Saturday morning','shape cross up',10,'dpbswdbpsd',38,3,2),
 d('Stars','star',7,'ddpdwdd',48,2,2),d('More stars','star',8,'dpdswdpd',44,3,2),d('Starless','star',8,'bdpbsbdb',50,3,3),d('Star turn','star shape',10,'dpbswdbpsd',38,3,3),
 d('The tricky ones','clever',7,'dpdwdsd',52,2,2),d('Lots of bits','clever',8,'dsdpdwdd',50,3,2),d('Start again','clever',8,'bpdbsbwb',58,4,3),d('Nobody panic','clever star',10,'dpbswdbpsd',40,3,3),
 d('Twins','twin',10,'pwpspwpspw',18,2,2,7),d('The whole world','down up cross shape star clever',10,'dpbswdbpsd',36,3,3),d('Only bleach','down up cross shape star clever',10,'bbbbbbbbbb',46,3,3),d('Everything on hot','down up cross shape star clever',12,'dpbswbdpsbwd',30,4,4)];
export const CH=['Stripes lying down','Stripes standing up','Crosses','Suns, moons and corners','Stars','The tricky ones','The big wash'],CHN=['The Goose put everything on hot. The colours have run.','These ones stand up. Which side’s the left?','Mostly from cold places.','Circles, triangles and jagged edges.','Count the points if you like.','More bits, and some you’ve never seen.','Everything, all at once.'];
export const POOL=def=>def.bags[0]==='twin'?[...new Set(TWIN.flat())]:def.bags.flatMap(b=>BAG[b]);
const used=id=>[...new Set(pieces(id,3,2).map(p=>p.c))],KD={d:'dye',b:'bleach',w:'whose',p:'which',s:'spot'};
export const sameLook=(a,b)=>JSON.stringify(pieces(a,3,2).map(p=>[p.c,p.d]))===JSON.stringify(pieces(b,3,2).map(p=>[p.c,p.d]));
export const fresh=(def,seed,o={})=>({def,seed,o,i:0,ph:'open',t:0,ev:[],score:0,ok:0,first:0,left:0,streak:0,bk:{},had:[],ended:0});
const go=(S,ph)=>{S.ph=ph;S.t=0;S.ev.push({k:ph});};
const tot=S=>S.def.lives?Infinity:S.def.n;
// who comes in next, and what's happened to their flag
export function deal(S){let r=rng(S.seed*31+S.i*977+5),D=S.def,e=!!D.lives,lvl=e?min(1,S.i/24):0,P0=POOL(D),miss=S.o.miss||{},seen=S.o.seen||{};if(P0.filter(i=>!S.had.includes(i)).length<4)S.had=S.had.slice(-3);let P=shuf(r,P0).filter(i=>!S.had.includes(i));
 // the ones you got wrong come back, and so do ones you haven't met
 const wt=new Map(P.map(i=>[i,(miss[i]?-3:0)+(seen[i]?1:0)*(r()<.7?1:0)+r()*.9]));P.sort((a,b)=>wt.get(a)-wt.get(b));const u=r(),u2=r();let id=e&&u<.5?P[floor(u2*P.length)]:P[0];if(S.force){id=S.force;S.force=null;}S.had.push(id);const kd=KD[e?'dpbdswdb'[floor(r()*8)]:D.kinds[S.i%D.kinds.length]],J={id,kd,try:0,T:e?max(20,46-S.i*.9):D.t};S.J=J;
 const all=pieces(id,3,2),r0=r;r=rng(S.seed*53+S.i*331+ALL.indexOf(id)*17+9);
 if(kd==='dye'||kd==='bleach'){J.want=all.map(p=>p.c);const cs=used(id),oth=shuf(r,Object.keys(DYE).filter(c=>!cs.includes(c)&&!(c==='l'&&cs.includes('b'))&&!(c==='b'&&cs.includes('l'))&&!(c==='m'&&cs.includes('r'))&&!(c==='r'&&cs.includes('m')))),ex=e?1+round(lvl*3):D.extra;J.dyes=Object.keys(DYE).filter(c=>cs.includes(c)||oth.slice(0,ex).includes(c));
  if(kd==='bleach')J.now=all.map(()=>'x');else{J.now=J.want.slice();const k=min(all.length,e?2+round(lvl*2):D.mess);let n=0;while(J.now.filter((c,i)=>c!==J.want[i]).length<k&&n++<60){const i=floor(r()*all.length);if(J.now[i]!==J.want[i])continue;const from=r()<.7?cs.filter(c=>c!==J.want[i]):oth.slice(0,ex);const c=from[floor(r()*from.length)];if(c)J.now[i]=c;}}}
 else{const tw=TWIN.filter(t=>t.includes(id)).map(t=>t[0]===id?t[1]:t[0]),near=[...new Set([...shuf(r,tw),...shuf(r,Object.values(BAG).find(b=>b.includes(id))),...shuf(r,ALL)])].filter(i=>i!==id&&!sameLook(i,id)),n=kd==='whose'?4:3;
  if(kd==='spot'){const ids=shuf(r,[id,...near.slice(0,n-1)]);J.opts=ids.map(i=>({id:i,c:pieces(i,3,2).map(p=>p.c)}));J.a=ids.indexOf(id);const o=J.opts[J.a],cs=used(id);let n2=0;do{o.c=pieces(id,3,2).map(p=>p.c);const i=floor(r()*o.c.length),w=cs.filter(c=>c!==o.c[i]);o.bad=i;const j=o.c.findIndex((c,q)=>q!==i&&c!==o.c[i]);if(j>=0&&r()<.5){[o.c[i],o.c[j]]=[o.c[j],o.c[i]];}else o.c[i]=w[floor(r()*w.length)];}while(n2++<30&&ALL.some(z=>z!==id&&pieces(z,3,2).length===o.c.length&&pieces(z,3,2).every((p,q)=>p.c===o.c[q]&&p.d===pieces(id,3,2)[q].d)));}
  else{const ids=shuf(r,[id,...near.slice(0,n-1)]);J.opts=ids.map(i=>({id:i,c:pieces(i,3,2).map(p=>p.c)}));J.a=ids.indexOf(id);}}
 return J;}
export const wrong=J=>J.now.reduce((n,c,i)=>n+(c!==J.want[i]),0);
export function begin(S){deal(S);S.res=null;S.said=null;S.gain=0;go(S,'job');}
export function paint(S,i,c){const J=S.J;if(S.ph!=='job'||!J.now||!(i>=0&&i<J.now.length)||!J.dyes.includes(c)||J.now[i]===c)return false;J.now[i]=c;S.said=null;S.ev.push({k:'paint',i,c});return true;}
const pay=(S,k)=>{const sp=max(0,1-S.t/S.J.T);S.gain=round((k===1?100:k===2?60:30)+sp*50)+min(5,S.streak)*10;S.score+=S.gain;S.ok++;S.bk[S.J.id]=(S.bk[S.J.id]||0)+1;if(k===1){S.first++;S.streak++;}else S.streak=0;S.res=1;go(S,'done');},lose=(S,why)=>{S.streak=0;S.left++;S.res=0;S.why=why;S.mi=S.J.id;go(S,'done');};
// hang it up. Right: it flies. Wrong: they'll tell you how many bits are wrong. Third time, they go home with it
export function hang(S){const J=S.J;if(S.ph!=='job'||!J.now)return;const w=wrong(J);J.try++;if(!w)return pay(S,J.try);if(J.try>=3)return lose(S,'tries');S.said=w;S.ev.push({k:'nope',n:w});}
export function choose(S,i){const J=S.J;if(S.ph!=='job'||!J.opts||!(i>=0&&i<J.opts.length))return;J.try++;J.pick=i;if(i===J.a)pay(S,1);else lose(S,'pick');}
export function next(S){if(S.ph!=='done')return;S.i++;if(S.def.lives?S.left>=S.def.lives:S.i>=S.def.n)go(S,'over');else begin(S);}
export const won=S=>S.ok>=S.def.need;
export function step(S,dt){S.t+=dt;if(S.ph==='open'&&S.t>1.6)begin(S);else if(S.ph==='job'&&S.t>S.J.T)lose(S,'time');else if(S.ph==='done'&&S.t>(S.res?4.2:6.5))next(S);}
// a pretend player. s 0 to 1
export function bot(S,m,s){const J=S.J,r=rng(S.seed*7+S.i*13+(J?.try||0)*5+(m.seed||0)*911);if(S.ph==='done'&&S.t>1)return next(S);if(S.ph!=='job')return;const know=rng(S.seed*3+S.i*71+(m.seed||0))()<.25+.75*s;if(J.opts){if(S.t>2+(1-s)*8)choose(S,know?J.a:floor(r()*J.opts.length));return;}
 if((S.bt=(S.bt??0)+1)%(s>.9?8:16))return;const sure=know||J.try===2&&r()<.6||J.try===1&&r()<.4,i=J.now.findIndex((c,q)=>c!==(sure?J.want[q]:J.now[q]==='x'?'?':c));if(i>=0){const c=J.want[i],o=J.dyes.filter(q=>q!==c),oops=!know&&r()<.5&&J.try<1;paint(S,i,oops&&o.length?o[floor(r()*o.length)]:c);if(!know&&J.now.every(c=>c!=='x')&&r()<.5)hang(S);}else hang(S);}
export function sim(def,seed,s=1,o={}){const S=fresh(def,seed,o);let n=0;while(S.ph!=='over'&&n++<200000){if(s>=0)bot(S,{seed},s);step(S,.05);S.ev.length=0;}S.steps=n;return S;}
