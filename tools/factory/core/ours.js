// For our older games that have their own engine: Volt says what it's about, and when a round ends he turns up on the end screen with a word, falling paper and leaderboard points.
import*as host from'./host.js';
const $=s=>document.querySelector(s),slug=(location.pathname.split('/').pop()||'').replace('.html','');
host.use({meta:{get sound(){return $('#snd')?.classList.contains('off')?0:1;}}});
let said=0,face=null,was=true;
document.addEventListener('click',e=>{if(!said&&e.target.closest?.('#gob,#howgo')){if($('#how')&&!$('#how').hidden&&!e.target.closest('#howgo'))return;said=1;const t=$('#menu .big')?.textContent;if(t)setTimeout(()=>host.say(t),500);}if(e.target.closest?.('#end button,[data-a=pause]'))host.hush();});
const shown=()=>{const E=$('#end');if(!E)return;const h=E.hidden;if(h===was)return;was=h;if(h)return;
 const n=E.querySelectorAll('#stars:not([hidden]) li.on').length,won=n>0||/win|crumbs|last blob|hour|castle|first try|every coin/i.test($('#endh')?.textContent||'');
 if(!face){face=new host.Face('explain');E.prepend(face.c);setInterval(()=>{if(!E.hidden)face.draw(.1);},100);}
 face.p=won?'cheer':'sad';face.k='';host.react(won);if(won)host.confetti($('#stage'));
 const c=E.querySelector('.col');c?.classList.add('q-btns');if(n&&!navigator.webdriver)window.GSBoard?.end({game:slug,lv:0,st:Math.min(3,n),box:E});};
const E=$('#end');if(E){new MutationObserver(shown).observe(E,{attributes:true,attributeFilter:['hidden']});}
const s=document.createElement('style');s.textContent='.conf{position:absolute;inset:0;pointer-events:none;z-index:3}#end .hostf{display:block;width:104px;height:97px;margin:-10px auto -8px}@media(max-height:480px){#end .hostf{width:70px;height:65px}}';document.head.append(s);
// a slow line: say so, so nobody thinks it has frozen
setTimeout(()=>{const p=document.querySelector('#load:not([hidden]) p');if(p&&/^Loading/.test(p.textContent))p.textContent='Still loading. Your internet is slow right now.';},9000);
