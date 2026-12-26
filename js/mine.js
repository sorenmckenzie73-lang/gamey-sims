// My games: what's finished, what's half done, and playing a finished one again from the start.
// js/goal.js keeps the list (gs-log). Play again puts the finished save to one side (gs-old-<slug>), so it can come back.
(async()=>{const $=q=>document.querySelector(q),read=k=>{try{return JSON.parse(localStorage.getItem(k));}catch{return null;}},esc=s=>String(s).replace(/[&<"]/g,c=>({'&':'&amp;','<':'&lt;','"':'&quot;'})[c]);
let G=[];try{G=await(await fetch('games.json')).json();}catch{$('#mgl').textContent='The list of games didn’t load. Check your connection and open this page again.';return;}
G.push({slug:'ring-out',title:'Ring Out',file:'./#play',thumb:'covers/ring-out.jpg',tag:'Knock Grudge off the ring'});
const OWN={'ballista-bastion':'cbp-ballista-v1','sky-courier':'cbp-sky-v1','marble-run':'cbp-marble-v1','gravity-slingshot':'gravity-slingshot-v1','ring-out':'gs-ringout'};
// everything one game has saved. gs-min, gs-les and gs-log aren't in here, so the free minute stays used
const keys=s=>{const o=[];for(let i=0;i<localStorage.length;i++){const k=localStorage.key(i);if(k===OWN[s]||k.startsWith(`gs-${s}-`)||k==='gs-goal-'+s)o.push(k);}return o;};
const take=s=>Object.fromEntries(keys(s).map(k=>[k,localStorage.getItem(k)]));
// swap what's saved now for what's put away (or for nothing). It's written before anything's removed, so a full browser can't lose a save
function swap(s,back){const now=take(s),old=back?read('gs-old-'+s):null;if(back&&!old)return false;try{localStorage.setItem('gs-old-'+s,JSON.stringify(now));}catch{return false;}for(const k in now)localStorage.removeItem(k);if(old){for(const k in old)try{localStorage.setItem(k,old[k]);}catch{}if(!Object.keys(now).length)localStorage.removeItem('gs-old-'+s);}return true;}
const day=t=>new Date(t).toLocaleDateString(undefined,{day:'numeric',month:'long',year:'numeric'}),un=(n,u)=>u?`${n} ${u}${n===1?'':'s'}`:`${n}`;
function list(){const L=read('gs-log')||{},r=read('gs-ringout');if(r)L['ring-out']={n:r.wins>0?1:0,of:1,d:r.wins>0?1:0,c:r.wins||0,t:1};return L;}
function card(g,e){const old=!!read('gs-old-'+g.slug),fin=e?.d,pc=e&&e.of?Math.round(e.n/e.of*100):0,bits=[];
 if(fin){if(e.d>1)bits.push(`Finished ${day(e.d)}`);else bits.push('You beat it');if(e.c>1)bits.push(g.slug==='ring-out'?`${e.c} wins`:`Finished ${e.c} times`);if(e.re)bits.push(e.of>1?`Playing it again: ${e.n} of ${un(e.of,e.u)}`:'Playing it again');}
 else if(e)bits.push(e.of>1?`${e.n} of ${un(e.of,e.u)} done`:'Started, not finished');
 const b=!e?[]:fin?e.re?[['on','Keep playing','go'],...(old?[['back','Get my finished game back','']]:[])]:g.slug==='ring-out'?[['on','Play again','go']]:[['again','Play again','go'],['on','Open it as I left it','']]:[['on','Keep playing','go']];
 return`<article class="card" data-s="${esc(g.slug)}"><a href="${esc(g.file)}" tabindex="-1" aria-hidden="true"><img src="${esc(g.thumb)}" alt="" width="640" height="360" loading="lazy"></a>${fin?'<i>Finished</i>':''}<b>${esc(g.title)}</b><span>${e?bits.join('<br>'):esc(g.tag)}</span>${e&&e.of>1&&(!fin||e.re)?`<u class="mbar"><i style="width:${pc}%"></i></u>`:''}${b.length?`<div class="mbt">${b.map(x=>`<button type="button" class="btn ${x[2]}" data-d="${x[0]}">${x[1]}</button>`).join('')}</div>`:''}</article>`;}
function draw(){const L=list(),F=[],H=[],N=[];for(const g of G){const e=L[g.slug]||(read('gs-min-'+g.slug)>0?{n:0,of:1,t:1}:null);(e?.d?F:e?H:N).push([g,e]);}
 F.sort((a,b)=>b[1].d-a[1].d);H.sort((a,b)=>(b[1].t||0)-(a[1].t||0));
 const put=(id,A,n=1e3)=>{const S=$(id);S.hidden=!A.length;S.querySelector('.cards').innerHTML=A.slice(0,n).map(a=>card(...a)).join('');};put('#mgd',F);put('#mgo',H);put('#mgn',N,4);
 for(const a of document.querySelectorAll('#mgn article')){const s=G.find(g=>g.slug===a.dataset.s);a.querySelector('a').removeAttribute('tabindex');a.querySelector('a').removeAttribute('aria-hidden');a.querySelector('a').setAttribute('aria-label','Play '+s.title);}
 $('#mgl').textContent=F.length===G.length?`You’ve finished all ${G.length} games. Every single one.`:F.length?`You’ve finished ${F.length} of ${G.length} games.`:H.length?`Nothing finished yet, but you’ve started ${H.length}. Finish one and it goes up here.`:'Nothing here yet. Finish a game and it goes up here, with a button to play it again.';
 const B=$('#mgb');B.hidden=!F.length;B.firstElementChild.style.width=F.length/G.length*100+'%';}
document.querySelector('main,body').addEventListener('click',e=>{const b=e.target.closest('button[data-d]');if(!b)return;const s=b.closest('[data-s]').dataset.s,g=G.find(q=>q.slug===s),d=b.dataset.d;
 if(d==='on')return void(location.href=g.file);const L=read('gs-log')||{};
 const bad=()=>{b.closest('article').querySelector('span').textContent='Your browser wouldn’t save that, so nothing’s been changed.';};
 if(d==='again'){if(!swap(s,false))return bad();if(L[s]){L[s].n=0;L[s].re=1;localStorage.setItem('gs-log',JSON.stringify(L));}location.href=g.file;}
 if(d==='back'){if(!swap(s,true))return bad();if(L[s]){L[s].n=L[s].of;delete L[s].re;localStorage.setItem('gs-log',JSON.stringify(L));}draw();}});
draw();addEventListener('pageshow',e=>{if(e.persisted)draw();});})();
