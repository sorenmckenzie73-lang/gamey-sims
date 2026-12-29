// Gamey Sims server: Google sign-in, automatic membership enforcement, analytics and the leaderboard. One file, one database.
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
  async forget(b,env){const u=await who(env.DB,b.token),db=env.DB;await tables(db);const p=await db.prepare('SELECT id FROM players WHERE user=?').bind(u.user).first();await db.batch([db.prepare('DELETE FROM devices WHERE user=?').bind(u.user),db.prepare('DELETE FROM users WHERE id=?').bind(u.user),...(p?gone(db,p.id):[])]);return{ok:true};},
  async hit(b,env,q){const k=String(b.kind),w=String(b.what||''),db=env.DB;if(!KINDS.includes(k)||!/^[a-z0-9-]{1,40}$/.test(w))throw new Bad('no');const ua=q.headers.get('user-agent')||'';if(/bot|crawl|spider|preview/i.test(ua))return{};const L=[bump(db,k,w)];
    if(k==='view'){const ip=q.headers.get('cf-connecting-ip')||'';L.push(db.prepare('INSERT OR IGNORE INTO visitors VALUES(?,?)').bind(today(),(await sha(await salt(db)+ip+ua)).slice(0,20)));
      L.push(bump(db,'device',/Mobi|iPhone/.test(ua)?'Phone':/iPad|Android|Tablet/.test(ua)?'Tablet':'Computer'));const c=q.cf?.country;if(c)L.push(bump(db,'country',c));const r=String(b.from||'');if(/^[a-z0-9.-]{3,60}$/.test(r))L.push(bump(db,'from',r));}
    await db.batch(L);return{};},
  async stats(b,env){const u=await who(env.DB,b.token);if(!isOwner(env,u))throw new Bad('This page is only for the owner.',403);const n=[7,28,90].includes(+b.days)?+b.days:28,since=today(n-1),db=env.DB,all=async q=>(await db.prepare(q).bind(since).all()).results,one=async q=>(await db.prepare(q).first()).n;
    return{since,to:today(),days:await all('SELECT day,COUNT(*) visitors FROM visitors WHERE day>=? GROUP BY day ORDER BY day'),totals:await all('SELECT kind,SUM(n) n FROM events WHERE day>=? GROUP BY kind'),top:await all('SELECT kind,what,SUM(n) n FROM events WHERE day>=? GROUP BY kind,what ORDER BY n DESC LIMIT 400'),members:await one('SELECT COUNT(DISTINCT user) n FROM keys WHERE ok=1'),accounts:await one('SELECT COUNT(*) n FROM users')};}
};
// ---------- the leaderboard. Points come from the best you've done on each round this week, so playing one round over and over gets you nowhere
const TABLES=['CREATE TABLE IF NOT EXISTS players(id TEXT PRIMARY KEY,a INTEGER NOT NULL,b INTEGER NOT NULL,n INTEGER NOT NULL,pal TEXT NOT NULL,user TEXT UNIQUE,made INTEGER NOT NULL,seen INTEGER NOT NULL,hid INTEGER NOT NULL DEFAULT 0,total INTEGER NOT NULL DEFAULT 0,stars INTEGER NOT NULL DEFAULT 0,title INTEGER NOT NULL DEFAULT 0,bg INTEGER NOT NULL DEFAULT 0,UNIQUE(a,b,n))','CREATE TABLE IF NOT EXISTS ptoks(tok TEXT PRIMARY KEY,pid TEXT NOT NULL)','CREATE TABLE IF NOT EXISTS scores(week TEXT NOT NULL,pid TEXT NOT NULL,game TEXT NOT NULL,lv INTEGER NOT NULL,st INTEGER NOT NULL,day TEXT NOT NULL,at INTEGER NOT NULL,PRIMARY KEY(week,pid,game,lv))','CREATE INDEX IF NOT EXISTS scores_pid ON scores(pid)','CREATE TABLE IF NOT EXISTS weeks(week TEXT NOT NULL,pid TEXT NOT NULL,pts INTEGER NOT NULL,goals INTEGER NOT NULL DEFAULT 0,pass INTEGER NOT NULL DEFAULT 0,at INTEGER NOT NULL,PRIMARY KEY(week,pid))','CREATE INDEX IF NOT EXISTS weeks_pts ON weeks(week,pts DESC)','CREATE TABLE IF NOT EXISTS pdays(pid TEXT NOT NULL,day TEXT NOT NULL,PRIMARY KEY(pid,day))','CREATE TABLE IF NOT EXISTS teams(code TEXT PRIMARY KEY,a INTEGER NOT NULL,b INTEGER NOT NULL,made INTEGER NOT NULL)','CREATE TABLE IF NOT EXISTS mates(code TEXT NOT NULL,pid TEXT NOT NULL,PRIMARY KEY(code,pid))','CREATE INDEX IF NOT EXISTS mates_pid ON mates(pid)','CREATE TABLE IF NOT EXISTS medals(week TEXT NOT NULL,place INTEGER NOT NULL,pid TEXT NOT NULL,pts INTEGER NOT NULL,PRIMARY KEY(week,place))'];
TABLES.push('CREATE TABLE IF NOT EXISTS votes(round TEXT NOT NULL,pid TEXT NOT NULL,pick INTEGER NOT NULL,PRIMARY KEY(round,pid))');let made=false;const tables=async db=>{if(made)return;await db.batch(TABLES.map(q=>db.prepare(q)));made=true;};
const monday=(d=today())=>{const t=Date.parse(d+'T00:00:00Z');return new Date(t-((new Date(t).getUTCDay()+6)%7)*DAY).toISOString().slice(0,10);},dow=d=>(new Date(d+'T00:00:00Z').getUTCDay()+6)%7;
const WORDS=64,GOALPTS=50,PTS='SUM(CASE WHEN lv<0 THEN st*20 ELSE st*10 END)';
// three goals a week, taken in turn: [what's counted, how many]
const GOALS=[['rounds',10],['games',4],['three',5],['daily',3],['days',3],['rounds',20],['games',6],['three',10],['daily',4]];
const goalsOf=week=>{const w=Math.round(Date.parse(week)/(7*DAY));return[0,1,2].map(i=>GOALS[((w%3)+3)%3*3+i]);};
let list={t:0,g:new Set()};const games=async env=>{if(Date.now()-list.t>36e5){try{const r=await fetch(env.GAMES||'https://sorenmckenzie73-lang.github.io/gamey-sims/games.json');if(r.ok)list={t:Date.now(),g:new Set((await r.json()).map(g=>g.slug))};}catch{}}return list.g;};
const player=async(env,b,must=true)=>{await tables(env.DB);const r=b.pt&&await env.DB.prepare('SELECT p.* FROM ptoks t JOIN players p ON p.id=t.pid WHERE t.tok=?').bind(await sha(String(b.pt))).first();if(!r&&must)throw new Bad('You’re not on the board on this device.',404,{off:true});return r;};
const account=async(env,b)=>{try{return b.token?await who(env.DB,b.token):null;}catch{return null;}};
const passOn=async(db,p)=>!!p.user&&!!(await db.prepare('SELECT 1 x FROM keys WHERE user=? AND ok=1 LIMIT 1').bind(p.user).first());
// adds a player's week up again from what's saved, goals and all
async function addUp(db,pid,week,pass){const r=await db.prepare(`SELECT COALESCE(${PTS},0) p,SUM(st>0) rounds,COUNT(DISTINCT CASE WHEN st>0 THEN game END) games,SUM(st=3) three,COUNT(DISTINCT CASE WHEN lv<0 AND st>0 THEN lv END) daily,COUNT(DISTINCT day) days,MAX(at) at FROM scores WHERE week=? AND pid=?`).bind(week,pid).first();
  const G=goalsOf(week).map(([k,n])=>({k,n,at:Math.min(n,r[k]||0)})),done=G.reduce((s,g,i)=>s|(g.at>=g.n?1<<i:0),0),bits=G.filter(g=>g.at>=g.n).length,pts=r.p+bits*GOALPTS,was=await db.prepare('SELECT pts,goals FROM weeks WHERE week=? AND pid=?').bind(week,pid).first();
  if(r.at)await db.batch([db.prepare('INSERT INTO weeks VALUES(?,?,?,?,?,?) ON CONFLICT(week,pid) DO UPDATE SET at=CASE WHEN excluded.pts>pts THEN excluded.at ELSE at END,pts=excluded.pts,goals=excluded.goals,pass=MAX(pass,excluded.pass)').bind(week,pid,pts,done,pass?1:0,r.at),
    db.prepare('UPDATE players SET total=(SELECT COALESCE(SUM(pts),0) FROM weeks WHERE pid=?1),stars=(SELECT COALESCE(SUM(s),0) FROM (SELECT MAX(st) s FROM scores WHERE pid=?1 AND lv>=0 GROUP BY game,lv)),seen=?2 WHERE id=?1').bind(pid,Date.now())]);
  return{pts,was:was?.pts||0,goals:G.map((g,i)=>({...g,fresh:!!(done&~(was?.goals||0)&1<<i)}))};}
// titles and card backgrounds: [what's counted, how many]. The words and looks are in js/board.js, in the same order. 0 is what everybody starts with
const TITLES=[0,['stars',10],['stars',50],['stars',150],['stars',400],['stars',1000],['days',7],['days',30],['days',100],['three',10],['three',50],['three',150],['games',5],['games',10],['games',20],['daily',7],['daily',30],['medals',1],['medals',5],['teams',1],['total',1000],['total',5000],['total',20000],['club',1],['club',12],['club',26],['club',52]],
BGS=[0,['total',200],['total',500],['total',1000],['total',2000],['total',4000],['total',8000],['days',14],['medals',1],['club',1],['club',4],['club',13],['club',26]],
earned=(L,m)=>L.map((q,i)=>!q||(m.count[q[0]]||0)>=q[1]?i:-1).filter(i=>i>=0);
// what members are asked to choose between. Change the round's name when the choices change
const VOTE={round:'2027-01',of:['True or False','Higher or Lower','Memory Match','Finish the Saying','Spot the Difference','Guess the Year']};
const votes=async(db,p)=>{const n=VOTE.of.map(()=>0);let my=-1;for(const r of(await db.prepare('SELECT pick,COUNT(*) n,MAX(pid=?) me FROM votes WHERE round=? GROUP BY pick').bind(p?.id||'',VOTE.round).all()).results){n[r.pick]=r.n;if(r.me)my=r.pick;}return{of:VOTE.of,n,my};};
// days in a row. One day off in every seven doesn't break it
const runOf=days=>{const S=new Set(days),D=i=>today(i);let n=0,since=9,i=S.has(D(0))?0:1;for(;i<2000;i++,since++){if(S.has(D(i)))n++;else if(since>6&&S.has(D(i+1)))since=-1;else break;}return n;};
const COL='p.id,p.a,p.b,p.n,p.pal,p.title,p.bg,EXISTS(SELECT 1 FROM keys k WHERE k.user=p.user AND k.ok=1) pass';
const say1=r=>({a:r.a,b:r.b,n:r.n,pal:r.pal,title:r.title,bg:r.bg,pass:!!r.pass,pts:r.pts,place:r.place});
async function table(db,b,me){const week=b.kind==='last'?monday(new Date(Date.parse(monday())-DAY).toISOString().slice(0,10)):monday(),t=today();let src,a=[];
  if(b.kind==='all'){src='SELECT id pid,total pts,made at FROM players WHERE total>0';}
  else if(b.kind==='today'){src=`SELECT pid,${PTS} pts,MAX(at) at FROM scores WHERE week=? AND lv=? GROUP BY pid`;a=[week,-1-dow(t)];}
  else if(b.kind==='game'){if(!/^[a-z0-9-]{1,40}$/.test(b.game||''))throw new Bad('Which game?');src=`SELECT pid,${PTS} pts,MAX(at) at FROM scores WHERE week=? AND game=? GROUP BY pid`;a=[week,b.game];}
  else if(b.kind==='team'){const c=String(b.code||'').toUpperCase();if(!me||!await db.prepare('SELECT 1 x FROM mates WHERE code=? AND pid=?').bind(c,me.id).first())throw new Bad('You’re not in that league.',403);src='SELECT m.pid,COALESCE(w.pts,0) pts,COALESCE(w.at,0) at FROM mates m LEFT JOIN weeks w ON w.pid=m.pid AND w.week=? WHERE m.code=?';a=[week,c];}
  else{src='SELECT pid,pts,at FROM weeks WHERE week=?';a=[week];}
  const q=`WITH s AS (${src}),r AS (SELECT s.pid,s.pts,ROW_NUMBER() OVER(ORDER BY s.pts DESC,s.at,s.pid) place FROM s JOIN players p ON p.id=s.pid WHERE p.hid=0${b.kind==='team'?'':' AND s.pts>0'}) SELECT ${COL},r.pts,r.place,(SELECT COUNT(*) FROM r) c,p.id=? mine FROM r JOIN players p ON p.id=r.pid WHERE r.place<=20 OR r.place BETWEEN (SELECT place FROM r WHERE pid=?)-2 AND (SELECT place FROM r WHERE pid=?)+2 ORDER BY r.place`;
  const id=me?.id||'',R=(await db.prepare(q).bind(...a,id,id,id).all()).results;return{rows:R.map(r=>({...say1(r),mine:!!r.mine,...(b.boss?{id:r.id}:{})})),of:R[0]?.c||0};}
const mine=async(env,p)=>{const db=env.DB,w=monday(),[g,d,m,t,c]=[await addUp(db,p.id,w,await passOn(db,p)),(await db.prepare('SELECT day FROM pdays WHERE pid=? ORDER BY day DESC LIMIT 2000').bind(p.id).all()).results,(await db.prepare('SELECT week,place,pts FROM medals WHERE pid=? ORDER BY week DESC LIMIT 60').bind(p.id).all()).results,(await db.prepare('SELECT t.code,t.a,t.b,(SELECT COUNT(*) FROM mates x WHERE x.code=t.code) size FROM mates m JOIN teams t ON t.code=m.code WHERE m.pid=? ORDER BY t.made').bind(p.id).all()).results,await db.prepare('SELECT COUNT(*) n FROM weeks WHERE pid=? AND pass=1').bind(p.id).first()];
  const q=await db.prepare('SELECT total,stars,title,bg FROM players WHERE id=?').bind(p.id).first(),z=await db.prepare('SELECT COUNT(DISTINCT CASE WHEN st>0 THEN game END) games,COUNT(DISTINCT CASE WHEN st=3 AND lv>=0 THEN game||lv END) three,SUM(lv<0 AND st>0) daily FROM scores WHERE pid=?').bind(p.id).first(),count={stars:q.stars,total:q.total,days:d.length,medals:m.length,teams:t.length,club:c.n,games:z.games||0,three:z.three||0,daily:z.daily||0};return{count,title:q.title,bg:q.bg,titles:earned(TITLES,{count}),bgs:earned(BGS,{count}),a:p.a,b:p.b,n:p.n,pal:p.pal,pts:g.pts,goals:g.goals,total:q.total,stars:q.stars,run:runOf(d.map(x=>x.day)),days:d.length,played:d[0]?.day===today(),medals:m,teams:t,club:c.n,pass:await passOn(db,p),linked:!!p.user};};
const near=async(db,id)=>{const r=(await table(db,{kind:'week'},{id})).rows,i=r.findIndex(x=>x.mine);return i<0?{}:{place:r[i].place,above:r[i-1]||null};};
const pick=async(db,a,b)=>{a|=0;b|=0;if(a<0||b<0||a>=WORDS||b>=WORDS)throw new Bad('Pick a name from the list.');const T=new Set((await db.prepare('SELECT n FROM players WHERE a=? AND b=?').bind(a,b).all()).results.map(r=>r.n));let n=0;if(T.has(0)){n=2;while(T.has(n))n++;}return[a,b,n];},PAL=s=>{if(!/^[a-z]{2,14}$/.test(s||''))throw new Bad('Pick a character.');return s;};
const BOARD={
  async board(b,env){const me=await player(env,b,false),u=b.token&&b.boss?await account(env,b):null;return{...await table(env.DB,{...b,boss:!!u&&isOwner(env,u)},me),week:monday(),today:today()};},
  async champs(b,env){await tables(env.DB);return{weeks:(await env.DB.prepare(`SELECT m.week,m.place,m.pts,${COL} FROM medals m JOIN players p ON p.id=m.pid WHERE p.hid=0 ORDER BY m.week DESC,m.place LIMIT 36`).all()).results.map(r=>({week:r.week,...say1(r)}))};},
  // get on the board. Signed-in members get the same player back on every device
  async join(b,env,q){const db=env.DB;await tables(db);const u=await account(env,b),t=rnd(),tok=await sha(t);let p=await player(env,b,false);
    if(p)throw new Bad('You’re already on the board.');if(u){const o=await db.prepare('SELECT * FROM players WHERE user=?').bind(u.user).first();if(o){await db.prepare('INSERT INTO ptoks VALUES(?,?)').bind(tok,o.id).run();return{pt:t,back:true,me:await mine(env,o)};}}
    const ip='join-'+today()+'-'+(await sha(await salt(db)+(q.headers.get('cf-connecting-ip')||''))).slice(0,20),c=await db.prepare('INSERT INTO meta VALUES(?,1) ON CONFLICT(k) DO UPDATE SET v=v+1 RETURNING v').bind(ip).first();if(+c.v>40)throw new Bad('Too many new players from here today. Try again tomorrow.',429);
    const pal=PAL(b.pal),id=rnd().slice(0,24),now=Date.now();for(let i=0;;i++){const[x,y,n]=await pick(db,b.a,b.b);try{await db.batch([db.prepare('INSERT INTO players(id,a,b,n,pal,user,made,seen) VALUES(?,?,?,?,?,?,?,?)').bind(id,x,y,n,pal,u?.user||null,now,now),db.prepare('INSERT INTO ptoks VALUES(?,?)').bind(tok,id)]);break;}catch(e){if(i>4)throw e;}}
    return{pt:t,me:await mine(env,await db.prepare('SELECT * FROM players WHERE id=?').bind(id).first())};},
  // ties the player on this device to a signed-in account. If that account has a player already, the two are put together
  async link(b,env){const p=await player(env,b),u=await account(env,b),db=env.DB;if(!u)throw new Bad('Sign in first.',401);if(p.user===u.user)return{me:await mine(env,p)};if(p.user)throw new Bad('This player belongs to another account.',403);const o=await db.prepare('SELECT * FROM players WHERE user=?').bind(u.user).first();
    if(!o){await db.prepare('UPDATE players SET user=? WHERE id=?').bind(u.user,p.id).run();return{me:await mine(env,{...p,user:u.user})};}
    const W=(await db.prepare('SELECT DISTINCT week FROM scores WHERE pid=?').bind(p.id).all()).results;
    await db.batch([db.prepare('INSERT INTO scores SELECT week,?1,game,lv,st,day,at FROM scores WHERE pid=?2 ON CONFLICT(week,pid,game,lv) DO UPDATE SET st=MAX(st,excluded.st)').bind(o.id,p.id),db.prepare('INSERT OR IGNORE INTO pdays SELECT ?1,day FROM pdays WHERE pid=?2').bind(o.id,p.id),db.prepare('INSERT OR IGNORE INTO mates SELECT code,?1 FROM mates WHERE pid=?2').bind(o.id,p.id),db.prepare('UPDATE ptoks SET pid=? WHERE pid=?').bind(o.id,p.id),...gone(db,p.id)]);
    for(const w of W)await addUp(db,o.id,w.week,false);return{me:await mine(env,o),back:true};},
  async player(b,env){return{me:await mine(env,await player(env,b))};},
  async rename(b,env){const p=await player(env,b),db=env.DB;if(b.pal)await db.prepare('UPDATE players SET pal=? WHERE id=?').bind(PAL(b.pal),p.id).run();if(b.title!==undefined||b.bg!==undefined){const m=await mine(env,p),ti=b.title??m.title,bg=b.bg??m.bg;if(!m.titles.includes(ti)||!m.bgs.includes(bg))throw new Bad('You haven’t won that one yet.',403);await db.prepare('UPDATE players SET title=?,bg=? WHERE id=?').bind(ti,bg,p.id).run();}if(b.a!==undefined&&(b.a!==p.a||b.b!==p.b)){const[x,y,n]=await pick(db,b.a,b.b);await db.prepare('UPDATE players SET a=?,b=?,n=? WHERE id=?').bind(x,y,n,p.id).run();}return BOARD.player(b,env);},
  // rounds that have been played: [{game,lv,st,day}]. lv -1 is that day's daily
  async result(b,env){const p=await player(env,b),db=env.DB,before=await mine(env,p),ok=await games(env),t=today(),y=today(1),L=(Array.isArray(b.rounds)?b.rounds:[]).slice(0,40);if(!ok.size)throw new Bad('Try again in a minute.',503);
    const c=await db.prepare('INSERT INTO meta VALUES(?,?) ON CONFLICT(k) DO UPDATE SET v=v+excluded.v RETURNING v').bind('rate-'+t+'-'+p.id+'-'+new Date().getUTCHours(),L.length).first();if(+c.v>150)throw new Bad('That’s a lot of rounds. Take a break and try again later.',429);
    const now=Date.now(),Q=[],W=new Set([monday()]),D=new Set();for(const r of L){if(!r)continue;const st=r.st|0,lv=r.lv|0,day=r.day;if(!ok.has(r.game)||st<0||st>3||lv<-1||lv>149)continue;const old=typeof day==='string'&&/^\d{4}-\d\d-\d\d$/.test(day)&&day<=t&&Date.parse(day)>Date.now()-9*DAY;if(!old)continue;if(lv<0&&day!==t&&day!==y)continue;
      const w=monday(day);if(w!==monday()&&day!==y)continue;W.add(w);D.add(day);Q.push(db.prepare('INSERT INTO scores VALUES(?,?,?,?,?,?,?) ON CONFLICT(week,pid,game,lv) DO UPDATE SET at=excluded.at,st=excluded.st,day=excluded.day WHERE excluded.st>st').bind(w,p.id,r.game,lv<0?-1-dow(day):lv,st,day,now));}
    for(const d of D)Q.push(db.prepare('INSERT OR IGNORE INTO pdays VALUES(?,?)').bind(p.id,d));if(Q.length)await db.batch(Q);const pass=await passOn(db,p),was=p.stars;let g;for(const w of W){const x=await addUp(db,p.id,w,pass);if(w===monday())g=x;}
    const m=await mine(env,p);return{was:{t:before.titles,b:before.bgs},got:Math.max(0,g.pts-g.was),fresh:g.goals.filter(x=>x.fresh),wasStars:was,...await near(db,p.id),me:m};},
  async team(b,env){const p=await player(env,b),db=env.DB,n=(await db.prepare('SELECT COUNT(*) n FROM mates WHERE pid=?').bind(p.id).first()).n;
    if(b.leave){await db.prepare('DELETE FROM mates WHERE code=? AND pid=?').bind(String(b.leave),p.id).run();await db.prepare('DELETE FROM teams WHERE code=?1 AND NOT EXISTS(SELECT 1 FROM mates WHERE code=?1)').bind(String(b.leave)).run();return BOARD.player(b,env);}
    if(n>=10)throw new Bad('Ten leagues is the most you can be in. Leave one first.');
    if(b.code){const c=String(b.code).toUpperCase().replace(/[^A-Z0-9]/g,'');if(!await db.prepare('SELECT 1 x FROM teams WHERE code=?').bind(c).first())throw new Bad('No league has that code. Check it with your friend.',404);if((await db.prepare('SELECT COUNT(*) n FROM mates WHERE code=?').bind(c).first()).n>=50)throw new Bad('That league’s full. Fifty is the most.');await db.prepare('INSERT OR IGNORE INTO mates VALUES(?,?)').bind(c,p.id).run();return{code:c,...await BOARD.player(b,env)};}
    const A='ABCDEFGHJKMNPQRSTUVWXYZ23456789',c=[...crypto.getRandomValues(new Uint8Array(7))].map(x=>A[x%A.length]).join('');await db.batch([db.prepare('INSERT INTO teams VALUES(?,?,?,?)').bind(c,Math.min(WORDS-1,Math.max(0,b.a|0)),Math.min(WORDS-1,Math.max(0,b.b|0)),Date.now()),db.prepare('INSERT INTO mates VALUES(?,?)').bind(c,p.id)]);return{code:c,...await BOARD.player(b,env)};},
  // members choose what gets made next. One vote each, and it can be changed
  async vote(b,env){const p=await player(env,b,b.pick!==undefined),db=env.DB;if(b.pick!==undefined){const i=b.pick|0;if(!VOTE.of[i])throw new Bad('Pick one of the games.');if(!await passOn(db,p))throw new Bad('Voting comes with Game Pass.',403);await db.prepare('INSERT INTO votes VALUES(?,?,?) ON CONFLICT(round,pid) DO UPDATE SET pick=excluded.pick').bind(VOTE.round,p.id,i).run();}return await votes(db,p);},
  // takes a player and everything they've scored off the board
  async quit(b,env){const p=await player(env,b);await env.DB.batch(gone(env.DB,p.id));return{ok:true};},
  // the owner can take a cheat off the board
  async hide(b,env){const u=await who(env.DB,b.token);if(!isOwner(env,u))throw new Bad('Only the owner can do that.',403);await tables(env.DB);await env.DB.prepare('UPDATE players SET hid=1 WHERE id=?').bind(String(b.id)).run();return{ok:true};}
};
const gone=(db,id)=>[...['scores','weeks','pdays','mates','medals','ptoks','votes'].map(t=>db.prepare(`DELETE FROM ${t} WHERE pid=?`).bind(id)),db.prepare('DELETE FROM players WHERE id=?').bind(id)];
// last week's first three, written down for good. It takes three players to make a podium
async function podium(db){await tables(db);const w=monday(new Date(Date.parse(monday())-DAY).toISOString().slice(0,10));if(await db.prepare('SELECT 1 x FROM medals WHERE week=?').bind(w).first())return;const r=(await table(db,{kind:'last'},null)).rows.length;if(r<3)return;
  await db.prepare('INSERT OR IGNORE INTO medals SELECT ?1,place,pid,pts FROM (SELECT w.pid,w.pts,ROW_NUMBER() OVER(ORDER BY w.pts DESC,w.at,w.pid) place FROM weeks w JOIN players p ON p.id=w.pid WHERE w.week=?1 AND p.hid=0 AND w.pts>0) WHERE place<=3').bind(w).run();}
Object.assign(R,BOARD);
export default{
  async fetch(q,env){const o=q.headers.get('origin')||'',ok=String(env.SITES).split(',').map(s=>s.trim()).includes(o),H={'content-type':'application/json','cache-control':'no-store',vary:'origin',...(ok?{'access-control-allow-origin':o,'access-control-allow-headers':'content-type','access-control-max-age':'86400'}:{})},say=(x,s=200)=>new Response(JSON.stringify(x),{status:s,headers:H});
    if(q.method==='OPTIONS')return new Response(null,{status:204,headers:H});if(!ok)return say({error:'Not allowed'},403);const f=new URL(q.url).pathname.slice(1);if(q.method!=='POST'||!Object.hasOwn(R,f))return say({error:'Not found'},404);
    try{const t=await q.text();if(t.length>8000)throw new Bad('Too long',413);let b;try{b=JSON.parse(t);}catch{throw new Bad('Bad request');}if(!b||typeof b!=='object')throw new Bad('Bad request');return say(await R[f](b,env,q));}
    catch(e){if(e instanceof Bad)return say({error:e.message,...e.x},e.c);console.error(e);return say({error:'Something went wrong. Try again.'},500);}},
  // every night: drop old analytics fingerprints, and write down last week's winners
  async scheduled(_,env){await env.DB.batch([env.DB.prepare('DELETE FROM visitors WHERE day<?').bind(today(95)),env.DB.prepare("DELETE FROM meta WHERE k LIKE 'salt-%' AND k<?").bind('salt-'+today()),env.DB.prepare("DELETE FROM meta WHERE k LIKE 'join-%' AND k<?").bind('join-'+today()),env.DB.prepare("DELETE FROM meta WHERE k LIKE 'rate-%' AND k<?").bind('rate-'+today())]);await podium(env.DB);
    // a player nobody's used for over a year goes
    for(const p of(await env.DB.prepare('SELECT id FROM players WHERE seen<? LIMIT 50').bind(Date.now()-400*DAY).all()).results)await env.DB.batch(gone(env.DB,p.id));}
};
