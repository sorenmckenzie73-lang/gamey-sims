// a player who tries: keeps topping up whichever kind is lowest
const SIM=require('./sim.js'),fs=require('fs');const [,,n,list,goal]=process.argv,P=eval(fs.readFileSync(__dirname+`/packs/${n}.js`,'utf8')),L=list.split(',');let win=0,c={};for(let s=0;s<60;s++){const S=SIM.create(P,s),R=SIM.rng(s+9);while(!S.ended){if(S.tick%8===0&&S.t>1){const q=L.map(i=>[i,(S.cnt[i]||0)/(S.A[i].kind==='plant'?5:S.A[i].kind==='place'?1:1)]).sort((a,b)=>a[1]-b[1])[0];if(q[1]<(S.A[q[0]].kind==='animal'?3:1))S.place(q[0],(R()-.5)*1000);}S.step();}c[S.ended.id]=(c[S.ended.id]||0)+1;}
console.log(n,goal,JSON.stringify(c));
// same code, same story
{const a=SIM.create(P,5),R=SIM.rng(4);while(!a.ended){if(a.tick%15===0)a.place(L[Math.floor(R()*L.length)],Math.round((R()-.5)*900));if(a.tick===200&&a.ents[3])a.remove(a.ents[3]);a.step();}const b=SIM.create(P,5);b.queue=a.script.slice();while(!b.ended)b.step();console.log('replay same:',a.ended.id===b.ended.id&&JSON.stringify(a.hist)===JSON.stringify(b.hist));}
