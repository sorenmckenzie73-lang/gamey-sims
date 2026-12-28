import{Miniflare}from'/tmp/mf/node_modules/miniflare/dist/src/index.js';import fs from'fs';import http from'http';import crypto from'crypto';
const S='/home/claude/calm/site/';http.createServer((q,r)=>r.end(fs.readFileSync(S+'games.json'))).listen(9921);
const m=new Miniflare({modules:true,script:fs.readFileSync(S+'server/worker.js','utf8'),compatibilityDate:'2025-06-01',port:8787,d1Databases:['DB'],bindings:{SITES:'http://127.0.0.1:8155',OWNER:'boss@x.y',GAMES:'http://127.0.0.1:9921/',GOOGLE_CLIENT_ID:'c',PRODUCTS:'QWjiHzyuknJlSXA7fL9JjQ=='}});
const d=await m.getD1Database('DB');for(const q of fs.readFileSync(S+'server/schema.sql','utf8').split('-- the leaderboard')[0].replace(/--.*/g,'').split(';').map(s=>s.trim()).filter(Boolean))await d.prepare(q).run();
const sha=s=>crypto.createHash('sha256').update(s).digest('hex');
for(const[u,t]of[['ann','T1'],['boss','TB']]){await d.prepare('INSERT INTO users(id,email,created) VALUES(?,?,0)').bind(u,u+'@x.y').run();await d.prepare('INSERT INTO devices VALUES(?,?,?,?,?)').bind('d'+t,u,sha(t),'x',Date.now()).run();}
await d.prepare("INSERT INTO keys VALUES('KEY1234567','ann','QWjiHzyuknJlSXA7fL9JjQ==',1,'',?)").bind(Date.now()).run();
const call=async(f,b)=>(await m.dispatchFetch('http://x/'+f,{method:'POST',headers:{origin:'http://127.0.0.1:8155','cf-connecting-ip':String(Math.random())},body:JSON.stringify(b)})).json();
if(process.argv[2]!=='empty'){const P=JSON.parse(fs.readFileSync(S+'img/pals/pals.json')).stars,G=JSON.parse(fs.readFileSync(S+'games.json')).map(g=>g.slug),day=new Date().toISOString().slice(0,10);for(let i=0;i<34;i++){const j=await call('join',{a:(i*17)%64,b:(i*29)%64,pal:P[i*5]});await call('result',{pt:j.pt,rounds:Array.from({length:1+(i*7)%23},(_,k)=>({game:G[(k+i)%20],lv:k%9,st:1+(k+i)%3,day}))});if(i===3){const t=await call('team',{pt:j.pt,a:9,b:20});fs.writeFileSync('/home/claude/lb/code',t.code);}}}
console.log('up');
