// Gamey Sims server: Google sign-in, automatic membership enforcement, and analytics. One file, one database.
//  * a Gumroad key can belong to one Google account only
//  * an account stays signed in on 3 devices; a fourth signs out the one used longest ago
//  * an account plays on one device at a time
//  * memberships are checked with Gumroad every day; ended, refunded or unpaid ones stop by themselves
const DAY=864e5,MAXDEV=3,RECHECK=DAY,GRACE=3*DAY;
const enc=new TextEncoder(),hex=b=>[...new Uint8Array(b)].map(x=>x.toString(16).padStart(2,'0')).join(''),sha=async s=>hex(await crypto.subtle.digest('SHA-256',enc.encode(s))),rnd=()=>hex(crypto.getRandomValues(new Uint8Array(32)));
const b64=s=>Uint8Array.from(atob(s.replace(/-/g,'+').replace(/_/g,'/')),c=>c.charCodeAt(0)),json64=s=>JSON.parse(new TextDecoder().decode(b64(s)));
class Bad extends Error{constructor(m,c=400,x={}){super(m);this.c=c;this.x=x;}}
const NOPE='Sign-in didn’t work. Try again.',TAKEN='This key already belongs to another account. Each membership is for one person.';
let certs={t:0,keys:[]};
async function google(env,jwt){
  const[h,p,s]=String(jwt||'').split('.');if(!s)throw new Bad(NOPE,401);let head,body,sig;try{head=json64(h);body=json64(p);sig=b64(s);}catch{throw new Bad(NOPE,401);}
  const find=()=>certs.keys.find(k=>k.kid===head.kid);if(!find()||Date.now()-certs.t>36e5){const r=await fetch(env.GOOGLE_CERTS||'https://www.googleapis.com/oauth2/v3/certs');if(r.ok)certs={t:Date.now(),keys:(await r.json()).keys};}
  const jwk=find();if(!jwk||head.alg!=='RS256')throw new Bad(NOPE,401);
  const key=await crypto.subtle.importKey('jwk',{kty:'RSA',n:jwk.n,e:jwk.e,alg:'RS256',ext:true},{name:'RSASSA-PKCS1-v1_5',hash:'SHA-256'},false,['verify']);
  const good=await crypto.subtle.verify('RSASSA-PKCS1-v1_5',key,sig,enc.encode(h+'.'+p));
  if(!good||!env.GOOGLE_CLIENT_ID||body.aud!==env.GOOGLE_CLIENT_ID||!['accounts.google.com','https://accounts.google.com'].includes(body.iss)||!(body.exp>Date.now()/1e3)||!body.sub||!body.email||body.email_verified!==true)throw new Bad(NOPE,401);
  return{id:body.sub,email:body.email};
}
async function gumroad(env,pid,k){
  try{const r=await fetch(env.GUMROAD||'https://api.gumroad.com/v2/licenses/verify',{method:'POST',body:new URLSearchParams({product_id:pid,license_key:k,increment_uses_count:'false'})});if(r.status>=500||r.status===429)return{net:true};return await r.json();}catch{return{net:true};}
}
function judge(j){
  const p=j&&j.purchase;if(!j?.success||!p)return'That key was not found. Copy it exactly from your Gumroad receipt.';const past=d=>d&&Date.parse(d)<Date.now();
  if(p.refunded||p.chargebacked||p.disputed)return'That purchase was refunded or disputed, so its key is off.';if(past(p.subscription_ended_at)||past(p.subscription_cancelled_at))return'This membership has ended, so its key is off. Get Game Pass again and add the new key you’re given.';
  if(p.subscription_failed_at&&Date.now()-Date.parse(p.subscription_failed_at)>3*DAY)return'The last payment failed. Update your payment details on Gumroad to keep playing.';return'';
}
const who=async(db,t)=>{const r=t&&await db.prepare('SELECT d.id dev,d.user,d.seen,u.email,u.play_dev,u.play_seen FROM devices d JOIN users u ON u.id=d.user WHERE d.token=?').bind(await sha(String(t))).first();if(!r)throw new Bad('Signed out. Sign in again.',401,{signedOut:true});return r;};
async function owned(env,user,show){
  const out=[];for(const r of(await env.DB.prepare('SELECT * FROM keys WHERE user=?').bind(user).all()).results){let ok=r.ok,note=r.note;
    if(Date.now()-r.checked>RECHECK){const j=await gumroad(env,r.pid,r.k);if(j.net){if(Date.now()-r.checked>GRACE){ok=0;note='We could not reach Gumroad to check this membership. Try again soon.';}}else{note=judge(j);ok=note?0:1;await env.DB.prepare('UPDATE keys SET ok=?,note=?,checked=? WHERE k=?').bind(ok,note,Date.now(),r.k).run();}}
    out.push({pid:r.pid,ok:!!ok,note,...(show?{key:r.k}:{})});}return out;
}
const label=ua=>/iPad|Tablet/.test(ua)?'Tablet':/iPhone/.test(ua)?'iPhone':/Android/.test(ua)?(/Mobile/.test(ua)?'Android phone':'Android tablet'):/Windows/.test(ua)?'Windows computer':/Macintosh/.test(ua)?'Mac':/CrOS/.test(ua)?'Chromebook':'Computer';
const today=(o=0)=>new Date(Date.now()-o*DAY).toISOString().slice(0,10),KINDS=['view','start','held','buy','unlock'];
const bump=(db,k,w)=>db.prepare('INSERT INTO events VALUES(?,?,?,1) ON CONFLICT(day,kind,what) DO UPDATE SET n=n+1').bind(today(),k,w);
// a random code for today, made here and thrown away every night, so visitor marks can't be traced back
let S={};async function salt(db){const d=today();if(S.d!==d){await db.prepare('INSERT OR IGNORE INTO meta VALUES(?,?)').bind('salt-'+d,rnd()).run();S={d,v:(await db.prepare('SELECT v FROM meta WHERE k=?').bind('salt-'+d).first()).v};}return S.v;}
const isOwner=(env,u)=>!!env.OWNER&&u.email.toLowerCase()===env.OWNER.trim().toLowerCase();
const R={
  async signin(b,env,q){const g=await google(env,b.credential),db=env.DB,now=Date.now(),t=rnd(),dev=/^[\w-]{16,64}$/.test(b.device||'')?await sha(g.id+b.device):rnd();
    await db.batch([db.prepare('INSERT INTO users(id,email,created) VALUES(?,?,?) ON CONFLICT(id) DO UPDATE SET email=excluded.email').bind(g.id,g.email,now),
      db.prepare('INSERT INTO devices VALUES(?,?,?,?,?) ON CONFLICT(id) DO UPDATE SET token=excluded.token,seen=excluded.seen').bind(dev,g.id,await sha(t),label(q.headers.get('user-agent')||''),now),
      db.prepare('DELETE FROM devices WHERE user=?1 AND id NOT IN (SELECT id FROM devices WHERE user=?1 ORDER BY id=?2 DESC,seen DESC LIMIT ?3)').bind(g.id,dev,MAXDEV)]);
    return{token:t,...await R.me({token:t},env)};},
  async me(b,env){const u=await who(env.DB,b.token);if(Date.now()-u.seen>36e5)await env.DB.prepare('UPDATE devices SET seen=? WHERE id=?').bind(Date.now(),u.dev).run();
    const d=(await env.DB.prepare('SELECT id,label,seen FROM devices WHERE user=? ORDER BY seen DESC').bind(u.user).all()).results;
    return{email:u.email,owns:await owned(env,u.user,true),devices:d.map(x=>({label:x.label,seen:x.seen,here:x.id===u.dev})),owner:isOwner(env,u)};},
  async claim(b,env){const u=await who(env.DB,b.token),k=String(b.key||'').trim().toUpperCase();if(!/^[\w-]{10,80}$/.test(k))throw new Bad('Paste the whole key.');const owner=()=>env.DB.prepare('SELECT user FROM keys WHERE k=?').bind(k).first();
    const had=await owner();if(had&&had.user!==u.user)throw new Bad(TAKEN,403);
    for(const pid of String(env.PRODUCTS).split(',').map(s=>s.trim())){const j=await gumroad(env,pid,k);if(j.net)throw new Bad('Gumroad didn’t answer. Try again in a minute.',503);if(!j.success)continue;const no=judge(j);if(no)throw new Bad(no,403);
      await env.DB.prepare('INSERT INTO keys VALUES(?,?,?,1,?,?) ON CONFLICT(k) DO UPDATE SET ok=1,note=excluded.note,checked=excluded.checked WHERE user=excluded.user').bind(k,u.user,pid,'',Date.now()).run();
      if((await owner()).user!==u.user)throw new Bad(TAKEN,403);return R.me(b,env);}
    throw new Bad('That key was not found. Copy it exactly from your Gumroad receipt.',404);},
  // start:true takes the account over for this device; later calls only ask "still mine?"
  async play(b,env){const u=await who(env.DB,b.token),now=Date.now();if(!b.start&&u.play_dev&&u.play_dev!==u.dev&&now-u.play_seen<18e4)return{stop:true};
    await env.DB.prepare('UPDATE users SET play_dev=?,play_seen=? WHERE id=?').bind(u.dev,now,u.user).run();return{ok:true,owns:await owned(env,u.user)};},
  async signout(b,env){const u=await who(env.DB,b.token);await env.DB.prepare(b.all?'DELETE FROM devices WHERE user=?':'DELETE FROM devices WHERE id=?').bind(b.all?u.user:u.dev).run();return{ok:true};},
  // removes the person's email and devices. The key stays tied to the same Google ID so it can't be passed on.
  async forget(b,env){const u=await who(env.DB,b.token),db=env.DB;await db.batch([db.prepare('DELETE FROM devices WHERE user=?').bind(u.user),db.prepare('DELETE FROM users WHERE id=?').bind(u.user)]);return{ok:true};},
  async hit(b,env,q){const k=String(b.kind),w=String(b.what||''),db=env.DB;if(!KINDS.includes(k)||!/^[a-z0-9-]{1,40}$/.test(w))throw new Bad('no');const ua=q.headers.get('user-agent')||'';if(/bot|crawl|spider|preview/i.test(ua))return{};const L=[bump(db,k,w)];
    if(k==='view'){const ip=q.headers.get('cf-connecting-ip')||'';L.push(db.prepare('INSERT OR IGNORE INTO visitors VALUES(?,?)').bind(today(),(await sha(await salt(db)+ip+ua)).slice(0,20)));
      L.push(bump(db,'device',/Mobi|iPhone/.test(ua)?'Phone':/iPad|Android|Tablet/.test(ua)?'Tablet':'Computer'));const c=q.cf?.country;if(c)L.push(bump(db,'country',c));const r=String(b.from||'');if(/^[a-z0-9.-]{3,60}$/.test(r))L.push(bump(db,'from',r));}
    await db.batch(L);return{};},
  async stats(b,env){const u=await who(env.DB,b.token);if(!isOwner(env,u))throw new Bad('This page is only for the owner.',403);const n=[7,28,90].includes(+b.days)?+b.days:28,since=today(n-1),db=env.DB,all=async q=>(await db.prepare(q).bind(since).all()).results,one=async q=>(await db.prepare(q).first()).n;
    return{since,to:today(),days:await all('SELECT day,COUNT(*) visitors FROM visitors WHERE day>=? GROUP BY day ORDER BY day'),totals:await all('SELECT kind,SUM(n) n FROM events WHERE day>=? GROUP BY kind'),top:await all('SELECT kind,what,SUM(n) n FROM events WHERE day>=? GROUP BY kind,what ORDER BY n DESC LIMIT 400'),members:await one('SELECT COUNT(DISTINCT user) n FROM keys WHERE ok=1'),accounts:await one('SELECT COUNT(*) n FROM users')};}
};
export default{
  async fetch(q,env){const o=q.headers.get('origin')||'',ok=String(env.SITES).split(',').map(s=>s.trim()).includes(o),H={'content-type':'application/json','cache-control':'no-store',vary:'origin',...(ok?{'access-control-allow-origin':o,'access-control-allow-headers':'content-type','access-control-max-age':'86400'}:{})},say=(x,s=200)=>new Response(JSON.stringify(x),{status:s,headers:H});
    if(q.method==='OPTIONS')return new Response(null,{status:204,headers:H});if(!ok)return say({error:'Not allowed'},403);const f=new URL(q.url).pathname.slice(1);if(q.method!=='POST'||!Object.hasOwn(R,f))return say({error:'Not found'},404);
    try{const t=await q.text();if(t.length>8000)throw new Bad('Too long',413);let b;try{b=JSON.parse(t);}catch{throw new Bad('Bad request');}if(!b||typeof b!=='object')throw new Bad('Bad request');return say(await R[f](b,env,q));}
    catch(e){if(e instanceof Bad)return say({error:e.message,...e.x},e.c);console.error(e);return say({error:'Something went wrong. Try again.'},500);}},
  // every night: drop old analytics fingerprints
  async scheduled(_,env){await env.DB.batch([env.DB.prepare('DELETE FROM visitors WHERE day<?').bind(today(95)),env.DB.prepare("DELETE FROM meta WHERE k LIKE 'salt-%' AND k<?").bind('salt-'+today())]);}
};
