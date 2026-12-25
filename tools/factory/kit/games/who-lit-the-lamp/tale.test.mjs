import{DAYS,FINDS,LETTERS,PLACE,BOAT,row,fresh,goal,spots,act,solve,PAT,CODE,LOW}from'./tale.js';import{ok,height,walkable,path,ROOMZ}from'./land.js';let bad=0;const no=(...a)=>{bad++;if(bad<20)console.log(...a);};
if(FINDS.length!==21||LETTERS.length!==7||DAYS.length!==7)no('count');for(let d=0;d<7;d++)if(FINDS.filter(f=>f.d===d).length!==3)no('finds',d);
// every day can be finished by doing only what the nudge says, whatever else has been touched
for(let d=0;d<7;d++){const s=fresh(d);let z=DAYS[d].zone||'isle',n=0;while(goal(s)&&n++<60){const g=goal(s);let id=g[1];if(id==='lan'){for(const i of[0,3,2]){if(!spots(s,z).some(o=>o.id==='lan'+i))no('lantern',i);const r=row(s.b.at,i);if(r.hit>=0)no('answer hits a rock',s.b.at,i);s.b.at=i;}s.f.end=1;break;}
  let o=spots(s,z).find(o=>o.id===id);if(!o){const door={isle:{room:'cott',cave:'cave',top:'door'},room:{'*':'out'},cave:{'*':'cout'},top:{'*':'downs'}}[z],want=DAYS[d].spots.find(o=>o.id===id)?.z;const via=door[want]||door['*'];o=spots(s,z).find(q=>q.id===via);if(!o){no('stuck',d,z,id,Object.keys(s.f));break;}}
  const E=act(s,o.id);for(const[k,v]of E){if(k==='zone')z=v;if(k==='puz')solve(s,v,{pat:PAT,code:CODE,tide:LOW,gears:'201',sig:PAT}[v]);if(k==='letter')s.f.let=1;}}
 if(goal(s))no('day never ends',d,goal(s)[0]);if(!s.f.end)no('no end',d);}
// the boat: only one short way in
const W=[];const go=(a,p)=>{if(p.length>3)return;for(let i=0;i<5;i++)if(i!==a&&row(a,i).hit<0){if(i===BOAT.land)W.push([...p,i].join(''));else go(i,[...p,i]);}};go(-1,[]);if(!W.includes('032')||W.some(w=>w.length<3))no('boat',W);
// you can walk to all of it from the jetty, at low water for the cave and the starfish
const all=[...DAYS.flatMap(d=>d.spots.filter(o=>o.z==='isle').map(o=>[o.id,o.p,o.r])),...FINDS.filter(f=>!f.z).map(f=>[f.k,f.p,1.5]),...LETTERS.filter(l=>!l.z).map((l,i)=>['letter'+i,l.p,1.6])];
for(const[n,p,r]of all){const low=['cave','star','barn'].includes(n),q=path([.6,18],p,'isle',low?-1.15:0);const e=q&&q[q.length-1];if(!q||Math.hypot(e[0]-p[0],e[1]-p[1])>r-.15)no('cannot reach',n,p,e);}
for(const z of['room','cave','top'])for(const[n,p,r]of[...DAYS.flatMap(d=>d.spots.filter(o=>o.z===z).map(o=>[o.id,o.p,o.r])),...FINDS.filter(f=>f.z===z).map(f=>[f.k,f.p,1.5]),...LETTERS.filter(l=>l.z===z).map((l,i)=>['L'+i,l.p,1.6])]){const q=path(ROOMZ[z].at,p,z,0),e=q&&q[q.length-1];if(!q||Math.hypot(e[0]-p[0],e[1]-p[1])>r-.15)no('cannot reach',z,n,p,e);}
for(const T of[...DAYS.flatMap(d=>[...d.intro.b,...d.goals.map(g=>g[2])]),...FINDS.map(f=>f.t),...LETTERS.map(l=>l.t)])if(/[—–]/.test(T))no('dash',T);
console.log(bad?'BAD '+bad:'all good',W.join(' '));
