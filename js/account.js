// The account page. The server decides everything; this page only shows it.
const $=s=>document.querySelector(s),L=window.GSLicense,msg=$('#msg'),say=t=>msg.textContent=t||'',C=window.GSCFG;
const dev=()=>{let d=localStorage.getItem('gs-device');if(!d){d=crypto.randomUUID();localStorage.setItem('gs-device',d);}return d;};
const ago=t=>{const h=(Date.now()-t)/36e5;return h<1?'just now':h<24?`${Math.floor(h)} hour${h<2?'':'s'} ago`:`${Math.floor(h/24)} day${h<48?'':'s'} ago`;};
let gsi=false;
function out(){$('#in').hidden=true;$('#out').hidden=false;if(gsi)return;gsi=true;const s=document.createElement('script');s.src='https://accounts.google.com/gsi/client';s.async=true;s.onerror=()=>{gsi=false;say('Google’s sign-in button didn’t load. Check your connection or ad blocker, then refresh.');};
  s.onload=()=>{google.accounts.id.initialize({client_id:C.gid,callback:async r=>{say('Signing in…');const j=await L.call('signin',{credential:r.credential,device:dev()});if(j.error)return say(j.error);L.setAcct(null);L.keep(j);say('');show(j);}});google.accounts.id.renderButton($('#gbtn'),{theme:'filled_blue',size:'large',shape:'pill',text:'signin_with',width:260});};document.head.append(s);}
function show(j){$('#out').hidden=true;$('#in').hidden=false;$('#em').textContent='Signed in as '+j.email;const on=j.owns.filter(o=>o.ok),pass=on.some(o=>o.pid===L.PASS_PID),off=j.owns.find(o=>!o.ok);
  $('#st').textContent=pass?'Your Game Pass is on':on.length?`You own ${on.length} game${on.length>1?'s':''}`:'No Game Pass yet';$('#stx').textContent=pass?'Every game is open. Go back to your game and it carries on.':off?off.note:'Add the key from your Gumroad receipt to open your games.';$('#kf').hidden=pass;$('#ow').hidden=!j.owner;
  $('#dv').replaceChildren(...j.devices.map(d=>{const l=document.createElement('li');l.textContent=d.here?`${d.label}, this one`:`${d.label}, used ${ago(d.seen)}`;return l;}));}
async function start(){if(!L.acct())return out();say('Loading…');const j=await L.call('me');say(j.error);if(j.signedOut)return out();if(j.error)return;L.keep(j);show(j);}
$('#kf').onsubmit=async e=>{e.preventDefault();say('Checking…');const j=await L.call('claim',{key:$('#k').value});say(j.error);if(j.signedOut)return out();if(!j.error){L.keep(j);$('#k').value='';show(j);say('Key added.');GSHit('unlock','account');}};
const bye=(p,b)=>async()=>{say('One moment…');const j=await L.call(p,b);if(j.error&&!j.signedOut)return say(j.error);L.setAcct(null);say(p==='forget'?'Your account is deleted.':'Signed out.');out();};
$('#so').onclick=bye('signout');$('#sa').onclick=bye('signout',{all:true});$('#fo').onclick=bye('forget');
start();
