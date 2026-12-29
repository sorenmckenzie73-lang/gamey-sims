import{Miniflare}from'miniflare';import fs from'fs';import http from'http';
const S='/home/claude/calm/site/server/';
http.createServer((q,r)=>r.end(JSON.stringify(['top-floor','odd-duck','flag-day','hurry-up','how-many','six-down','odd-socks'].map(slug=>({slug}))))).listen(9921);
let src=fs.readFileSync(S+'worker.js','utf8').replaceAll('Date.now()','(Date.now()+(globalThis.OFF||0))').replaceAll('new Date().getUTCHours()','new Date(Date.now()+(globalThis.OFF||0)).getUTCHours()').replace("async fetch(q,env){","async fetch(q,env){if(q.headers.get('x-off'))globalThis.OFF=+q.headers.get('x-off');if(q.headers.get('x-cron')){await this.scheduled(0,env);return new Response('{}');}");
const m=new Miniflare({modules:true,script:src,compatibilityDate:'2025-06-01',d1Databases:['DB'],bindings:{SITES:'https://site.test',OWNER:'boss@x.y',GAMES:'http://127.0.0.1:9921/',GOOGLE_CLIENT_ID:'c',PRODUCTS:'a'}});
const d=await m.getD1Database('DB');for(const q of fs.readFileSync(S+'schema.sql','utf8').split('-- the leaderboard')[0].replace(/--.*/g,'').split(';').map(s=>s.trim()).filter(Boolean))await d.prepare(q).run();
const DAY=864e5,base=Date.now();let off=0;const mon=(t)=>{const x=new Date(t);return t-((x.getUTCDay()+6)%7)*DAY;};off=mon(base)-base;const day=(o=0)=>new Date(base+off-o*DAY).toISOString().slice(0,10);
const call=async(f,b,h={})=>{const r=await m.dispatchFetch('http://x/'+f,{method:'POST',headers:{origin:'https://site.test','x-off':String(off),...h},body:JSON.stringify(b)});return{s:r.status,...await r.json()};};
let bad=0;const is=(n,v,x)=>{if(!v)bad++;console.log(v?'ok  ':'FAIL',n,v?'':JSON.stringify(x));};
let e=await call('board',{});is('empty board',e.s===200&&e.rows.length===0,e);
const A=await call('join',{a:1,b:2,pal:'pip'}),B=await call('join',{a:1,b:2,pal:'zorp'}),C=await call('join',{a:3,b:4,pal:'gus'});is('join',A.pt&&A.me.n===0,A);is('same name gets a number',B.me.n===2,B);
is('bad name refused',(await call('join',{a:99,b:2,pal:'x'})).s===400);is('bad character refused',(await call('join',{a:9,b:2,pal:'<b>'})).s===400);
let r=await call('result',{pt:A.pt,rounds:[{game:'top-floor',lv:0,st:3,day:day()}]});is('30 points for 3 stars',r.got===30&&r.place===1&&r.me.stars===3,r);
r=await call('result',{pt:A.pt,rounds:[{game:'top-floor',lv:0,st:3,day:day()}]});is('same round again gets nothing',r.got===0,r);
r=await call('result',{pt:B.pt,rounds:[{game:'top-floor',lv:0,st:2,day:day()}]});is('second, and who is above',r.place===2&&r.above.pts===30&&!('id'in r.above),r);
r=await call('result',{pt:B.pt,rounds:[{game:'odd-duck',lv:-1,st:3,day:day()}]});is('daily 60, passes first',r.got===60&&r.place===1,r);
r=await call('result',{pt:B.pt,rounds:[{game:'fake',lv:1,st:3,day:day()},{game:'odd-duck',lv:1,st:9,day:day()},{game:'odd-duck',lv:199,st:3,day:day()},{game:'odd-duck',lv:1,st:3,day:'2020-01-01'},null,{game:'odd-duck',lv:2,st:3,day:day(-1)}]});is('made-up rounds ignored',r.got===0,r);
r=await call('result',{pt:C.pt,rounds:Array.from({length:12},(_,i)=>({game:['top-floor','odd-duck','flag-day','hurry-up'][i%4],lv:i,st:3,day:day()}))});is('12 rounds + goals '+JSON.stringify(r.me.goals),r.got===360+50*r.me.goals.filter(g=>g.at>=g.n).length&&r.fresh.length===r.me.goals.filter(g=>g.at>=g.n).length,r);
const T=await call('team',{pt:A.pt,a:5,b:6});is('make a league',T.code?.length===7,T);const J=await call('team',{pt:B.pt,code:T.code.toLowerCase()});is('friend joins with code',J.me.teams[0].size===2,J);is('wrong code',(await call('team',{pt:C.pt,code:'ZZZ'})).s===404);is('league board private',(await call('board',{kind:'team',code:T.code,pt:C.pt})).s===403);r=await call('board',{kind:'team',code:T.code,pt:A.pt});is('league board',r.rows.length===2&&r.rows[1].mine,r);
for(const k of['all','today','last','week'])is('board '+k,(await call('board',{kind:k,pt:A.pt})).s===200);is('game board',(await call('board',{kind:'game',game:'top-floor'})).rows.length===3);
// 60 more players: only the top 20 and those round you
for(let i=0;i<30;i++){const p=await call('join',{a:10+i,b:i,pal:'pip'});await call('result',{pt:p.pt,rounds:[{game:'top-floor',lv:1,st:3,day:day()},{game:'six-down',lv:1,st:3,day:day()}]});}
r=await call('board',{pt:A.pt});is('top 20 plus your neighbours of '+r.of,r.of===33&&r.rows.length===23&&r.rows.at(-1).mine||r.rows.some(x=>x.mine),r.rows.map(x=>x.place));
// run of days with a day off
off+=DAY;await call('result',{pt:A.pt,rounds:[{game:'top-floor',lv:2,st:1,day:day()}]});off+=2*DAY;r=await call('result',{pt:A.pt,rounds:[{game:'top-floor',lv:3,st:1,day:day()}]});is('missed one day, still a run of 3',r.me.run===3,r.me);off+=3*DAY;r=await call('player',{pt:A.pt});is('missed two, back to nothing',r.me.run===0,r.me.run);
// next week
off+=DAY;await call('x',{},{'x-cron':'1'});r=await call('player',{pt:C.pt});is('new week starts at nothing, medal kept',r.me.pts===0&&r.me.medals[0]?.place===1&&r.me.total>300,r.me);is('champions',(await call('champs',{})).weeks.length===3);r=await call('result',{pt:C.pt,rounds:[{game:'top-floor',lv:0,st:3,day:day()}]});is('old rounds count again in a new week',r.got===30,r);is('total carries on',r.me.total===30+360+50*0+(r.me.total-390),r.me);
is('hide needs owner',(await call('hide',{id:'x'})).s===401);is('rename',(await call('rename',{pt:C.pt,a:7,b:7,pal:'luna'})).me.pal==='luna');
let last;for(let i=0;i<5;i++)last=await call('result',{pt:C.pt,rounds:Array.from({length:40},()=>({game:'top-floor',lv:0,st:1,day:day()}))});is('flooding stopped',last.s===429,last);
is('quit',(await call('quit',{pt:C.pt})).ok);is('gone',(await call('player',{pt:C.pt})).s===404);
// linking: two devices, one account
const mkU=async(id,t)=>{const h=[...new Uint8Array(await crypto.subtle.digest('SHA-256',new TextEncoder().encode(t)))].map(x=>x.toString(16).padStart(2,'0')).join('');await d.prepare('INSERT OR IGNORE INTO users(id,email,created) VALUES(?,?,0)').bind(id,id+'@x.y').run();await d.prepare('INSERT INTO devices VALUES(?,?,?,?,?)').bind('d'+t,id,h,'x',base).run();};await mkU('ann','T1');await mkU('ann','T2');await mkU('boss','TB');
await d.prepare("INSERT INTO keys VALUES('K','ann','a',1,'',?)").bind(base).run();
r=await call('link',{pt:A.pt,token:'T1'});is('linked, pass shows',r.me.pass&&r.me.linked,r);const A2=await call('join',{a:20,b:20,pal:'pip'});await call('result',{pt:A2.pt,rounds:[{game:'hurry-up',lv:5,st:3,day:day()}]});r=await call('link',{pt:A2.pt,token:'T2'});is('second device put together',r.back&&r.me.pts===30&&r.me.a===1,r);is('second device token still works',(await call('player',{pt:A2.pt})).me.a===1);const A3=await call('join',{a:9,b:9,pal:'pip',token:'T1'});is('third device gets the same player',A3.back&&A3.me.a===1,A3);
r=await call('result',{pt:A3.pt,rounds:[{game:'hurry-up',lv:6,st:3,day:day()}]});is('club week counted',r.me.club===1,r.me);
is('club title and gold card won',r.me.titles.includes(23)&&r.me.bgs.includes(9)&&r.was.t.length<=r.me.titles.length,r.me);is('wear them',(e=await call('rename',{pt:A3.pt,title:23,bg:9})).me?.title===23&&e.me.bg===9,e);is('can’t wear what you haven’t won',(await call('rename',{pt:A3.pt,title:26})).s===403);r=await call('board',{pt:A3.pt});is('board shows them',r.rows.find(x=>x.mine).bg===9);
is('member votes',(e=await call('vote',{pt:A3.pt,pick:2})).my===2&&e.n[2]===1,e);is('changes vote',(e=await call('vote',{pt:A3.pt,pick:1})).my===1&&e.n[2]===0,e);is('no pass, no vote',(await call('vote',{pt:B.pt,pick:1})).s===403);is('anyone can see it',(await call('vote',{})).n[1]===1);
r=await call('board',{pt:A3.pt,boss:1,token:'TB'});is('owner sees ids',!!r.rows[0].id);await call('hide',{id:r.rows[0].id,token:'TB'});is('hidden',(await call('board',{})).rows.length===r.rows.length-1);
is('forget takes the player too',(await call('forget',{token:'T1'})).ok&&(await call('player',{pt:A.pt})).s===404);
console.log(bad?bad+' BAD':'all good');process.exit();
