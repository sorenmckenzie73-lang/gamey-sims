// can a player always find one more ending with only what is unlocked? random players plus players who aim for one kind
const fs=require('fs'),vm=require('vm');fs.copyFileSync(__dirname+'/sim.js','/tmp/simw.cjs');const SIM=require('/tmp/simw.cjs'),X=JSON.parse(require('child_process').execSync(`python3 -c "import sys,json;sys.path.insert(0,'${__dirname}');from extra import X;print(json.dumps(X))"`));
for(const k in X){const P=eval(fs.readFileSync(__dirname+`/../src/packs/${k}.js`,'utf8')),U=X[k].unlock,found=new Set(),as=P.assets.filter(a=>!a.hidden),mine={...as[0],id:'my1',custom:1,tags:['custom'],eats:(P.diet||{plants:['plant']}).plants,pw:4,mass:2,speed:26,breed:.4,group:2,max:26,solo:1,life:30,home:null,turns:null,gives:{},likes:{},hunger:.05,cost:9,kind:'animal'};let worlds=0,rounds=[];
 for(let round=0;round<20&&found.size<P.endings.length;round++){const open=as.filter(a=>(U[a.id]||0)<=found.size).concat(mine),n0=found.size,R=SIM.rng(round*7+3);let tries=0;
  while(found.size===n0&&tries<900){tries++;const S=SIM.create(P,round*10000+tries,{custom:[mine]}),aim=open[Math.floor(R()*open.length)],food=(aim.eats||[]).flatMap(q=>open.filter(a=>a.id===q||(a.tags||[]).includes(q)||q==='plant'&&a.kind==='plant')),help=open.filter(a=>a.kind==='place'||a.kind==='plant'),extra=open[Math.floor(R()*open.length)],style=Math.floor(R()*4);
   while(!S.ended){if(S.tick%10===0&&style<3){const n=S.cnt[aim.id]||0;let id=null;if(aim.kind==='animal'&&n<4)id=aim.id;else if(food.length&&R()<.5)id=food[Math.floor(R()*food.length)].id;else if(aim.kind!=='animal'&&R()<.5)id=aim.id;else if(style===1&&help.length)id=help[Math.floor(R()*help.length)].id;else if(style===2)id=extra.id;if(id&&R()<.6)S.place(id,(R()-.5)*1.6*(P.half||600));}S.step();}
   if(!found.has(S.ended.id)){found.add(S.ended.id);}}
  worlds+=tries;rounds.push(tries);if(found.size===n0)break;}
 console.log(k,'found',found.size,'of',P.endings.length,'worlds needed for each new one',rounds.join(' '),'missing',P.endings.filter(e=>!found.has(e.id)).map(e=>e.id).join());
 // the last unlock must be reachable
 console.log('  last unlock needs',Math.max(...Object.values(U)),'endings');}
