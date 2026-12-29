// Buying happens right here on the site, in Gumroad's own pop-up. The buyer came from us, not from Gumroad's shop window.
// Nothing is fetched from Gumroad until somebody goes to buy. If the pop-up can't load, the link opens as normal.
(()=>{if(window.GSBuy)return;const IS=/^https:\/\/sorenmckenzie3\.gumroad\.com\/l\//;let ready=null,skip=null;
const css=document.createElement('style');css.textContent='a .logo-full{display:none!important}';document.head.append(css);
const load=()=>ready??=new Promise((ok,no)=>{const s=document.createElement('script');s.src='https://gumroad.com/js/gumroad.js';s.onload=()=>setTimeout(ok,350);s.onerror=()=>{ready=null;no();};document.head.append(s);setTimeout(no,6000);});
// the pop-up has to sit above a game's own "minute's up" box
const top=()=>{for(const e of document.body.children)if(e.shadowRoot?.querySelector('iframe[src*="gumroad"],.overlay'))e.style.cssText+=';position:relative;z-index:2147483647';};
async function open(href,a){try{await load();}catch{window.open(href,'_blank','noopener')||(location.href=href);return;}
 if(!a||!a.isConnected||a.getRootNode()!==document){a=document.createElement('a');a.href=href;a.hidden=true;document.body.append(a);await new Promise(r=>setTimeout(r,250));}
 skip=a;a.click();skip=null;top();setTimeout(top,400);setTimeout(top,1500);}
window.GSBuy=href=>IS.test(href)?(open(href),true):false;
addEventListener('click',e=>{const a=e.target.closest?.('a[href]');if(!a||a===skip||!IS.test(a.href)||e.ctrlKey||e.metaKey||e.shiftKey||e.button)return;e.preventDefault();e.stopPropagation();open(a.href,a);},true);
addEventListener('pointerover',e=>{if(IS.test(e.target.closest?.('a[href]')?.href||''))load().catch(()=>{});},{passive:true});})();
