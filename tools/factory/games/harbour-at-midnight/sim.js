// The harbour's sums. Real queues: each hut sees to one boat at a time, and the rest wait behind it.
// That's why it's fine, and fine, and fine, and then all at once it isn't. Nobody's scripted that. It's what queues do.
export const R=n=>{let a=(n*2654435761)>>>0||1;return()=>{a=(a+0x6D2B79F5)>>>0;let t=a;t=Math.imul(t^t>>>15,t|1);t^=t+Math.imul(t^t>>>7,t|61);return((t^t>>>14)>>>0)/4294967296;};};
export const WARM=5,MEND=5,PAINT=5,STOCK=2.5,PAT=15,CAP=4,OPEN=3,RENT=3,SV={fish:2.4,barge:9.5},PAY={fish:2,barge:9},GOODS=['coal','rope','bread','milk'];
// spec: {seed,len,huts,rate:[[t,boats a second],...],barge:share,goods:1,breaks:[[t,hut]],storms:[[t,side,how long]],paint:1,bad:1,start:coins}
export function boats(sp){const r=R(sp.seed*7+3),L=[];let t=1.5,id=0;const at=q=>{let v=sp.rate[0][1];for(let i=0;i<sp.rate.length-1;i++){const[a,b]=sp.rate[i],[c,d]=sp.rate[i+1];if(q>=a&&q<=c)v=b+(d-b)*(q-a)/(c-a);if(q>c)v=d;}return v;};let acc=0,nx=.55;for(;t<sp.len-10;t+=.1){acc+=at(t)*.1;while(acc>=nx){nx+=.62+r()*.76;const g=sp.goods?GOODS[pick(sp,t,r())]:null;L.push({id:id++,t,k:sp.barge&&r()<sp.barge?'barge':'fish',g,c:Math.floor(r()*8)});}}return L;}
// what people want changes as the night goes on: two things are popular, then two others
function pick(sp,t,u){const h=t<sp.len*.48?0:1,o=(sp.seed+h*2)%4,A=[o,(o+1)%4,(o+2)%4,(o+3)%4];return A[u<.44?0:u<.84?1:u<.93?2:3];}
export function night(sp){const s={sp,t:0,all:boats(sp),i:0,wait:[],huts:Array.from({length:sp.huts},(_,i)=>({i,st:i===0||i<(sp.on||1)?'open':'shut',w:0,q:[],b:null,left:0,p:0,v:0})),coins:sp.start??14,lost:0,done:0,rent:0,shelf:[],stock:null,slow:0,pot:0,ev:[],over:0,off:[0,0],maxw:0};return s;}
export const side=(s,i)=>i<s.sp.huts/2?0:1;
const up=(s,h)=>h.st==='open'&&s.off[side(s,h.i)]<=0;
export const slowHut=s=>{const L=s.huts.filter(h=>up(s,h));return s.slow&&L.length>1?L.at(-1).i:-1;};
export const svc=(s,h,b)=>{let v=SV[b.k];if(s.sp.goods&&b.k!=='barge')v=s.shelf.includes(b.g)?.9:3.6;if(h.v===2)v*=2.6;return v;};
// ---- what you can do ----
export function act(s,a,x){if(s.over)return false;const h=s.huts[x];if(a==='hut'){if(!h)return false;if(h.st==='shut'){if(s.coins<OPEN){s.ev.push({k:'poor'});return false;}s.coins-=OPEN;h.st='warm';h.w=WARM;s.ev.push({k:'warm',i:x});return true;}if(h.st==='open'){if(s.huts.filter(q=>q.st==='open'||q.st==='warm').length<2){s.ev.push({k:'last',i:x});return false;}h.st='shut';back(s,h);s.ev.push({k:'shut',i:x});return true;}if(h.st==='broke'){h.st='mend';h.w=MEND;s.ev.push({k:'mend',i:x});return true;}return false;}
 if(a==='paint'){if(!s.sp.paint||!h||!['open','shut'].includes(h.st))return false;const v=good(s)?1:2;if(h.v===v)return false;back(s,h);h.was=h.st;h.st='paint';h.w=PAINT;h.nv=v;s.ev.push({k:'paint',i:x});return true;}
 if(a==='pot'){if(!s.sp.paint)return false;s.pot^=1;s.ev.push({k:'pot'});return true;}
 if(a==='slow'){if(!s.sp.barge)return false;s.slow^=1;for(const q of s.huts)if(q.st==='open'){const k=q.q.filter(b=>(b.k==='barge')!==(q.i===slowHut(s))&&slowHut(s)>=0);for(const b of k){q.q.splice(q.q.indexOf(b),1);s.wait.push(b);}}s.wait.sort((a,b)=>a.t-b.t);s.ev.push({k:'slow'});return true;}
 if(a==='shelf'){if(!s.sp.goods||!GOODS.includes(x))return false;if(s.shelf.includes(x)){s.shelf=s.shelf.filter(g=>g!==x);s.ev.push({k:'unshelf',g:x});return true;}if(s.stock)return false;if(s.shelf.length>1){s.shelf.shift();}s.stock={g:x,w:STOCK};s.ev.push({k:'stock',g:x});return true;}return false;}
// the pot you start with is the bad one on some nights
export const good=s=>s.sp.bad?s.pot===1:s.pot===0;
function back(s,h){const L=[...(h.b?[h.b]:[]),...h.q];h.b=null;h.left=0;h.q=[];s.wait.push(...L);s.wait.sort((a,b)=>a.t-b.t);}
export function step(s,dt){if(s.over)return;const a=s.t;s.t+=dt;const sp=s.sp;
 for(const[t,i]of sp.breaks||[])if(a<t&&s.t>=t){const L=s.huts.filter(q=>q.st==='open');const h=s.huts[i]?.st==='open'?s.huts[i]:L[i%Math.max(1,L.length)];if(h){h.st='broke';back(s,h);s.ev.push({k:'broke',i:h.i});}}
 for(const[t,d,l]of sp.storms||[]){if(a<t-4&&s.t>=t-4)s.ev.push({k:'soon',d});if(a<t&&s.t>=t){s.off[d]=l;s.ev.push({k:'storm',d});for(const h of s.huts)if(side(s,h.i)===d)back(s,h);}}
 for(const d of[0,1])if(s.off[d]>0){s.off[d]-=dt;if(s.off[d]<=0){s.off[d]=0;s.ev.push({k:'on',d});}}
 while(s.i<s.all.length&&s.all[s.i].t<=s.t){const b={...s.all[s.i++],a:0};s.wait.push(b);s.ev.push({k:'come',b});}
 if(s.stock){s.stock.w-=dt;if(s.stock.w<=0){s.shelf.push(s.stock.g);s.ev.push({k:'stocked',g:s.stock.g});s.stock=null;}}
 for(const h of s.huts){if(h.w>0){if(h.st==='mend'||h.st==='paint'||h.st==='warm')h.w-=dt;if(h.w<=0){h.w=0;if(h.st==='paint'){h.v=h.nv;h.st=h.was;s.ev.push({k:h.v===2?'bad':'painted',i:h.i});}else if(h.st!=='open'){s.ev.push({k:'open',i:h.i,m:h.st==='mend'});h.st='open';}}}}
 // the signalman sends everybody to the shortest queue
 const z=slowHut(s);for(let k=0;k<s.wait.length;k++){const b=s.wait[k];let bh=null,bl=1e9;for(const h of s.huts){if(!up(s,h)||h.q.length>=CAP)continue;if(z>=0&&(h.i===z)!==(b.k==='barge'))continue;const l=h.q.reduce((n,q)=>n+svc(s,h,q),0)*(s.sp.barge?0:1)+h.q.length*2.4+(h.b?s.sp.barge?2.4:h.left:0)+h.i*.01;if(l<bl){bl=l;bh=h;}}if(bh){s.wait.splice(k--,1);bh.q.push(b);b.h=bh.i;s.ev.push({k:'go',b,i:bh.i});}}
 for(const h of s.huts){if(!up(s,h))continue;if(!h.b&&h.q.length){h.b=h.q.shift();h.left=svc(s,h,h.b);s.maxw=Math.max(s.maxw,h.b.a);}if(h.b){h.left-=dt;if(h.left<=0){const p=PAY[h.b.k];s.coins+=p;s.done++;s.ev.push({k:'done',b:h.b,i:h.i,p});h.b=null;h.left=0;}}}
 const gone=b=>{s.lost++;s.ev.push({k:'home',b});};for(const L of[s.wait,...s.huts.map(h=>h.q)])for(let i=0;i<L.length;i++){L[i].a+=dt;if(L[i].a>PAT*(L[i].k==='barge'?1.7:1)){gone(L[i]);L.splice(i--,1);}}
 s.rent+=dt*s.huts.filter(h=>h.st==='open'||h.st==='warm').length;while(s.rent>=RENT){s.rent-=RENT;s.coins=Math.max(0,s.coins-1);}
 if(s.t>=sp.len&&!s.wait.length&&s.huts.every(h=>!h.b&&!h.q.length)||s.t>sp.len+25||s.lost>=(sp.maxLost||4)){s.over=1;s.ev.push({k:'end'});}}
export const painted=s=>s.huts.every(h=>h.v===1);
export const won=s=>s.lost<=3&&(!s.sp.paint||painted(s));
// boats that'll be here in the next while, a bar for each four seconds
export const ahead=(s,n=8,w=4)=>Array.from({length:n},(_,i)=>s.all.filter(b=>b.t>s.t+i*w&&b.t<=s.t+(i+1)*w).length);
// ---- somebody sensible, to prove a night can be done ----
export function bot(s,m,A=act){m.n=(m.n||0)+1;if(m.n%6)return;const sp=s.sp,on=s.huts.filter(h=>h.st==='open'||h.st==='warm'),z=slowHut(s);for(const h of s.huts)if(h.st==='broke')return A(s,'hut',h.i);
 const F=s.all.filter(b=>b.t>s.t-1&&b.t<s.t+13),now=[...s.wait,...s.huts.flatMap(h=>h.q)],av=b=>sp.goods&&b.k!=='barge'?s.shelf.includes(b.g)?.9:2.2:SV[b.k];
 if(sp.goods){const c={};for(const b of[...now,...s.all.filter(b=>b.t>s.t&&b.t<s.t+16)])c[b.g]=(c[b.g]||0)+1;const top=GOODS.slice().sort((a,b)=>(c[b]||0)-(c[a]||0)).slice(0,2);if(!s.stock)for(const g of top)if(!s.shelf.includes(g)){const w=s.shelf.find(q=>!top.includes(q));if(s.shelf.length>1&&w)A(s,'shelf',w);return A(s,'shelf',g);}}
 if(sp.barge&&!s.slow&&on.length>2)return A(s,'slow');
 let need=Math.ceil((F.reduce((a,b)=>a+av(b),0)+now.reduce((a,b)=>a+av(b),0)*.9)/11.5+(m.x??.25));if(sp.barge)need=Math.max(need,3);if((sp.storms||[]).some(([t])=>t>s.t&&t<s.t+24)||s.off.some(v=>v>0))need=Math.max(need+1,2);if((sp.breaks||[]).length)need=Math.max(need,2);need=Math.max(1,Math.min(sp.huts,need));
 if(sp.paint){const bad=s.huts.find(h=>h.v===2);if(bad&&!good(s))return A(s,'pot');const busy=s.huts.some(h=>h.st==='paint'),one=s.huts.some(h=>h.v===1),L=s.huts.filter(h=>h.v!==1&&(h.st==='shut'||h.st==='open'));if(L.length&&!busy){const c=L.find(h=>h.st==='shut')||(on.length>need?L.sort((a,b)=>a.q.length-b.q.length)[0]:null);if(c)return A(s,'paint',c.i);if(on.length<=need&&s.coins>=OPEN+2){const k=s.huts.find(h=>h.st==='shut');if(k)return A(s,'hut',k.i);}}}
 if(on.length<need&&s.coins>=OPEN){const sd=[0,1].map(d=>on.filter(h=>side(s,h.i)===d).length),L=s.huts.filter(h=>h.st==='shut');L.sort((a,b)=>(sp.storms?sd[side(s,a.i)]-sd[side(s,b.i)]:0)||a.i-b.i);if(L[0])return A(s,'hut',L[0].i);}
 if(on.length>need+(sp.paint?1:0)&&!now.length){const L=on.filter(h=>h.st==='open'&&!h.b&&!h.q.length&&h.i!==z);if(L.length)return A(s,'hut',L.at(-1).i);}}
export function sim(sp,p,x){const s=night(sp),m={x};while(!s.over){if(p)p(s,m);step(s,.05);}return s;}
