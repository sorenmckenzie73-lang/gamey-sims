/* GAMEY SIMS pass. One file, loaded first on every game page.
   1. Games only run on the site's own address (HOSTS).
   2. Every game gives one free minute, counted only while you are really playing. The clock is on screen.
   3. When the minute is up the game waits for a good moment, freezes on it, and asks for the pass.
   4. After the key is entered the same frame carries on. Games can also save the spot for another day. */
(()=>{
const CFG=window.GSCFG||{},HOSTS=[...(CFG.hosts||[]),'localhost','127.0.0.1'],HOME=CFG.home||'./';
const FREE=60,WAIT=20,NAME='Game Pass',PRICE='$15.99 a month. Cancel anytime.';
/*LICENSE*/
const L=window.GSLicense=ArcadeLicense,mem={get(k,d){try{return JSON.parse(localStorage.getItem(k))??d}catch{return d}},set(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch{}}};
// ---- freeze: hold every animation frame and sound, then hand them back ----
const raf=window.requestAnimationFrame.bind(window),caf=window.cancelAnimationFrame.bind(window),q=new Map(),ctxs=[];let held=false,n=0;
// ---- crash guard: one bad frame never ends a game, and a picture that has died never costs a save ----
let asked=0,bad1=0,badAt=0,down=false,ranAt=performance.now();
const run=f=>raf(t=>{ranAt=performance.now();const b=asked;try{f(t);}catch(e){console.error(e);oops(e);if(asked===b&&!down)run(f);}});
function oops(){const t=performance.now();if(t-badAt>6000){bad1=0;badAt=t;}if(++bad1===1)hit('error',location.pathname.split('/').pop().replace('.html','')||'index');if(bad1>40)stuck('Something went wrong');}
const saveNow=()=>{try{g?.onHold?.();}catch{}};
function stuck(why){if(down||!g)return;down=true;saveNow();hold();const f=panel(`<h2>${why}</h2><p>${g.status?'Your spot is saved. One tap and you’re back.':'One tap and you’re back.'}</p><button type="button" class="go2">Start it again</button><a class="lk" href="games.html">Try another game</a>`);f('.go2').onclick=()=>location.reload();f('.go2').focus({preventScroll:true});}
addEventListener('error',e=>{if(e.error)oops();});addEventListener('unhandledrejection',()=>oops());
// phones drop the 3D picture when they run low on memory. Save at once; if it doesn't come back by itself, offer a restart
let lost=0;document.addEventListener('webglcontextlost',e=>{if(!g||!e.target.isConnected)return;e.preventDefault();saveNow();clearTimeout(lost);lost=setTimeout(()=>stuck('The picture stopped'),1500);},true);document.addEventListener('webglcontextrestored',()=>clearTimeout(lost),true);
// save while playing, not only when leaving
setInterval(()=>{if(g&&!held&&!document.hidden){let on=false;try{on=g.live();}catch{}if(on)saveNow();}},5000);
window.requestAnimationFrame=f=>{asked++;return held?(q.set(--n,f),n):run(f);};window.cancelAnimationFrame=i=>i<0?q.delete(i):caf(i);
for(const k of['AudioContext','webkitAudioContext']){const A=window[k];if(A)window[k]=class extends A{constructor(...a){super(...a);ctxs.push(this);}resume(){return held?Promise.resolve():super.resume();}};}
const hold=()=>{held=true;ctxs.forEach(c=>c.state==='running'&&c.suspend());},release=()=>{held=false;const f=[...q.values()];q.clear();f.forEach(g=>run(g));ctxs.forEach(c=>c.state==='suspended'&&c.resume());};
const inside=e=>host&&e.composedPath().includes(host);
for(const k of['keydown','keyup','pointerdown','pointermove','pointerup','mousedown','touchstart','click'])addEventListener(k,e=>{if(held&&!inside(e))e.stopImmediatePropagation();},{capture:true});
// losing focus to the key box or the shop tab must not open a game's own pause screen underneath
for(const k of['blur','visibilitychange'])addEventListener(k,e=>{if(held&&(e.target===window||e.target===document))e.stopImmediatePropagation();},{capture:true});
// analytics: counts only, no cookies, off for anyone whose browser asks not to be tracked
const hit=window.GSHit=(kind,what,from)=>{if(!CFG.api||navigator.globalPrivacyControl||navigator.doNotTrack==='1')return;try{navigator.sendBeacon(CFG.api+'/hit',JSON.stringify({kind,what,from}));}catch{}};
{const pg=location.pathname.split('/').pop().replace('.html','');if(pg&&pg!=='index'){let f='';try{f=new URL(document.referrer).hostname;}catch{}hit('view',pg,f===location.hostname?'':f);}}
let started=false,beat=0,mine=false;
let host,root,g=null,own=false,spent=0,over=0,ready,pill;
const css=`:host{all:initial;position:fixed;inset:0;z-index:2147483000;font-family:Rubik,system-ui,sans-serif;color:#fff}*{box-sizing:border-box;margin:0}.bg{position:absolute;inset:0;background:linear-gradient(0deg,#1b0f3ff7 0,#1b0f3fd9 46%,#1b0f3f33 80%)}
.box{position:absolute;left:50%;bottom:max(4vh,14px);transform:translateX(-50%);width:min(520px,100% - 28px);max-height:calc(100% - 24px);overflow:auto;scrollbar-width:none;display:grid;gap:13px;text-align:center}h2{font:900 clamp(40px,9vw,64px)/.95 Londrina,Rubik,system-ui,sans-serif;color:#ffd23f;text-wrap:balance}p{font-size:18px;line-height:1.4}.big{font-size:21px;font-weight:600}.sm{font-size:15.5px;color:#e4dcff}
a.go,button{font:900 23px Londrina,Rubik,system-ui,sans-serif;border:4px solid #1a0f38;border-radius:13px 26px 15px 24px/22px 14px 26px 13px;padding:15px 22px;cursor:pointer;text-decoration:none;display:block;color:#1a0f38;background:#fff}a.go{background:#5dff7a;font-size:30px}.row{display:grid;grid-template-columns:1fr auto;gap:8px}input{font:400 17px Rubik,system-ui,sans-serif;min-width:0;width:100%;padding:13px;border-radius:14px;border:3px solid #6a55c0;color:#1a0f38;background:#fff}label{display:block;text-align:left;font-weight:600;font-size:16px;margin-bottom:6px}.row button{padding:10px 18px;background:#ffd23f}.lk{color:#fff;font-size:16px;font-weight:600;text-underline-offset:4px}#m{min-height:22px;font-size:16px;font-weight:600;color:#ffb3b3}a:focus-visible,button:focus-visible,input:focus-visible{outline:4px solid #4fc3ff;outline-offset:2px}
@media(min-width:900px){.bg{background:linear-gradient(270deg,#1b0f3ffa 0,#1b0f3fee 38%,#1b0f3f00 62%)}.box{left:auto;right:4vw;bottom:auto;top:50%;transform:translateY(-50%);width:min(430px,40vw);gap:11px}h2{font-size:clamp(36px,4.6vw,62px)}}
@media(max-height:660px){h2{font-size:42px}.box{gap:8px}p{font-size:16px}.big{font-size:18px}a.go{font-size:25px;padding:11px}#m{min-height:0}}
@media(max-height:520px){h2{font-size:32px}.box{gap:7px}p{font-size:15.5px}.big{font-size:17px}a.go{font-size:18px;padding:9px}.row button,input{padding:8px 12px}}`;
function panel(html){host?.remove();host=document.createElement('div');root=host.attachShadow({mode:'closed'});root.innerHTML=`<style>${css}</style><div class="bg"></div><section class="box" role="dialog" aria-modal="true" aria-label="${NAME}">${html}</section>`;for(const k of['keydown','keyup','keypress','pointerdown','click'])host.addEventListener(k,e=>e.stopPropagation());(document.body||document.documentElement).append(host);return s=>root.querySelector(s);}
const esc=s=>String(s??'').replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'})[c]);
function ask(){hold();hit('held',g.slug);pill?.remove();pill=null;const say=g.status?.()||{},f=panel(`<h2>Get ${NAME} to continue</h2>${say.now?`<p class="big">${esc(say.now)}</p>`:''}<p>Your free minute is up. ${say.saved?'Your spot is saved, so you’ll carry on from right here.':'Keep this tab open and you’ll carry on from right here.'}</p>
<a class="go" href="${L.PASS_URL}" target="_blank" rel="noopener">Get ${NAME}</a><p class="sm">Every game on Gamey Sims. ${PRICE} It’s called Physics Arcade Pass on Gumroad.</p>${g.buy?`<a class="lk" href="${esc(g.buy)}" target="_blank" rel="noopener">Or get just this game for ${esc(g.price)}</a>`:''}
${L.API?`<a class="lk" href="account.html" target="_blank" rel="opener">Already a member? ${L.acct()?'Open your account':'Sign in'}</a><p id="m" role="status"></p>`:`<form><label for="k">Already have it? Paste the key from your receipt</label><div class="row"><input id="k" autocomplete="off" spellcheck="false" placeholder="XXXXXXXX-XXXXXXXX-XXXXXXXX-XXXXXXXX"><button>Continue</button></div></form><p id="m" role="status"></p>`}<a class="lk" href="games.html">Try another game</a>${window.GS_PREVIEW?'<button id="pv" type="button">Preview only: pretend I have it</button>':''}`);
  const m=f('#m');f('.go').addEventListener('click',()=>hit('buy',g.slug));if(f('form'))f('form').onsubmit=async e=>{e.preventDefault();const v=f('#k').value.trim();if(v.length<10){m.textContent='Paste the whole key.';return;}m.textContent='Checking…';const r=await L.activate(v).catch(()=>'That didn’t work. Try again.');if(r)m.textContent=r;else unlocked();};if(f('#pv'))f('#pv').onclick=unlocked;f('.go').focus({preventScroll:true});}
// the same key box, opened from a menu: nothing is frozen and it can be closed
function enter(){if(own||!g)return;if(L.API){window.open('account.html','_blank');return;}const f=panel(`<h2>Enter your key</h2><p>Paste the key from your Gumroad receipt. It opens every game on this device.</p><form><label for="k">Key</label><div class="row"><input id="k" autocomplete="off" spellcheck="false" placeholder="XXXXXXXX-XXXXXXXX-XXXXXXXX-XXXXXXXX"><button>Unlock</button></div></form><p id="m" role="status"></p><a class="lk" href="${L.PASS_URL}" target="_blank" rel="noopener">I don’t have one yet</a><button type="button" id="no">Close</button>`);
  const m=f('#m');f('form').onsubmit=async e=>{e.preventDefault();const v=f('#k').value.trim();if(v.length<10){m.textContent='Paste the whole key.';return;}m.textContent='Checking…';const r=await L.activate(v).catch(()=>'That didn’t work. Try again.');if(r)m.textContent=r;else unlocked();};f('#no').onclick=()=>{host?.remove();host=null;};f('#k').focus();}
// one account plays on one device at a time: the newest wins, the other waits
async function still(start){beat=0;const j=await L.call('play',{start});if(!g||j.net)return;if(j.stop){hold();const f=panel(`<h2>You’re playing on another device</h2><p>A Game Pass plays on one device at a time.</p><button type="button" class="go2">Play here instead</button><p id="m" role="status"></p><a class="lk" href="account.html" target="_blank" rel="opener">Not you? Check your account</a>`);f('.go2').onclick=async()=>{f('#m').textContent='One moment…';const r=await L.call('play',{start:true});if(r.ok){host?.remove();host=null;release();}else f('#m').textContent=r.error||'Try again.';};f('.go2').focus({preventScroll:true});return;}
  if(j.signedOut||!L.has(L.keep(j))){own=false;mine=false;spent=FREE;over=0;}}
function unlocked(){if(!own&&host)hit('unlock',g.slug);own=true;host?.remove();host=null;pill?.remove();pill=null;release();g.onUnlock?.();}
// the key was entered in another tab: carry on here too
addEventListener('storage',async e=>{if((e.key==='cbp-arcade-lic-v1'||e.key==='gs-acct')&&g&&!own&&await L.check())unlocked();});
function clock(){if(own||!g)return;const left=Math.max(0,Math.ceil(FREE-spent));if(!pill){pill=document.createElement('div');pill.setAttribute('role','timer');pill.style.cssText='position:fixed;left:50%;top:max(12px,env(safe-area-inset-top));transform:translateX(-50%);z-index:2147482000;background:#1b0f3fe0;color:#fff;font:600 16px Rubik,system-ui,sans-serif;padding:9px 15px;border-radius:99px;pointer-events:none;font-variant-numeric:tabular-nums;white-space:nowrap';document.body.append(pill);if(SPOT[g.slug])pill.style.cssText=pill.style.cssText.replace(/(left|top|transform):[^;]*;/g,'')+';font-size:14px;padding:6px 12px;'+SPOT[g.slug];}
  const s=left?`Free minute 0:${String(left).padStart(2,'0')}`.replace('0:60','1:00'):'Last moment…';if(pill.textContent!==s)pill.textContent=s;if(!SPOT[g.slug])pill.style.top=innerWidth<760&&innerHeight>innerWidth?(g.pillTop||146)+'px':'max(12px,env(safe-area-inset-top))';pill.style.color=left<=10?'#ffd23f':'#fff';pill.hidden=false;}
// "turn your phone" cover (older games): stop everything behind it, clock included, until the phone is turned
let turned=false;function turnCheck(){const r=document.getElementById('rotate'),up=!!r&&getComputedStyle(r).display!=='none';if(up&&!turned&&!held){turned=true;hold();}else if(!up&&turned){turned=false;if(!host)release();}return turned;}
// where the clock sits in the older games, clear of their own signs
const SPOT={'ring-out':'left:12px;top:132px','ballista-bastion':'left:12px;top:72px','sky-courier':'left:50%;bottom:64px;transform:translateX(-50%)','marble-run':'left:12px;top:72px','gravity-slingshot':'left:12px;top:76px'};
let last=performance.now(),tk=0;function tick(){const now=performance.now(),d=Math.min(.3,(now-last)/1000);last=now;if(turnCheck()){if(pill)pill.style.display='none';return;}if(!g||held||document.hidden)return;if(!started&&g.live()){started=true;hit('start',g.slug);}if(own){if(L.API&&g.live()){beat+=d;if(!mine){mine=true;still(true);}else if(beat>60)still(false);}return;}if(!g.live()){if(pill)pill.style.display='none';return;}
  spent+=d;clock();pill.style.display='';if(++tk%10===0)mem.set('gs-min-'+g.slug,Math.min(FREE,+spent.toFixed(1)));if(spent<FREE)return;over+=d;if((!g.nice||g.nice()||over>WAIT)&&(over>WAIT*1.6||g.safe?.()!==false)){mem.set('gs-min-'+g.slug,FREE);g.onHold?.();ask();}}
const bad=window.GS_PREVIEW?'':!HOSTS.includes(location.hostname)?'This game lives on Gamey Sims':window.top!==window.self&&location.hostname===HOSTS[0]?'Open this game on Gamey Sims':'';
if(bad){hold();const go=()=>panel(`<h2>${bad}</h2><p>Play it, and every other game, on the real site.</p><a class="go" target="_top" href="${HOME}">Go to Gamey Sims</a>`);document.body?go():addEventListener('DOMContentLoaded',go);}
window.GSPass={blocked:!!bad,NAME,FREE,get own(){return own},get left(){return Math.max(0,FREE-spent)},get held(){return held},
  // game({slug,name,pid,buy,price, live, nice, safe, status, onHold, onUnlock})
  game(o){g=o;own=mine=started=false;beat=0;spent=mem.get('gs-min-'+o.slug,0);over=spent>=FREE?WAIT-3:0;L.configure({gameName:o.name,gamePid:o.pid||null});ready=L.check().then(ok=>{if(ok){own=true;pill?.remove();pill=null;if(held&&host)unlocked();else o.onUnlock?.();}return ok;}).catch(()=>false);return ready;},
  enter,stop(){g=null;pill?.remove();pill=null;}};
if(!bad)setInterval(tick,100);
})();
