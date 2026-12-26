// Coming from the site's old address? Your saved games come with you, in the part of the link after the #, which never leaves your browser.
// It only listens to the old addresses listed in catalog.json, never writes over a save that's already here, and never carries a sign-in or a key: members sign in once more.
(()=>{const H=location.hash;if(!H.startsWith('#gsmove='))return;const was=(window.GSCFG?.was||[]),go=h=>location.replace(location.pathname+location.search+(h||''));let from='';try{from=new URL(document.referrer).origin;}catch{}
const[,d,h='']=H.split(/#gsmove=|&h=/),back=decodeURIComponent(h);history.replaceState(null,'',location.pathname+location.search+back);if(!was.includes(from))return;
document.documentElement.style.visibility='hidden';(async()=>{try{const b=Uint8Array.from(atob(d.replace(/-/g,'+').replace(/_/g,'/')),c=>c.charCodeAt(0)),t=await new Response(new Blob([b]).stream().pipeThrough(new DecompressionStream('deflate-raw'))).text(),q=JSON.parse(t);
for(const k in q)if(/^gs-[\w-]{1,80}$/.test(k)&&k!=='gs-acct'&&typeof q[k]==='string'&&localStorage.getItem(k)===null)try{localStorage.setItem(k,q[k]);}catch{}}catch(e){console.warn(e);}
back?location.reload():go();})();})();
