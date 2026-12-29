// every line Volt might say in a video from one of the games with no talking -> /tmp/fv.json
import fs from'fs';const D=f=>fs.readFileSync('data/'+f,'utf8').trim().split('\n').filter(l=>l&&l[0]!=='#'),L=new Map(),add=(t,m='host')=>{t=String(t).trim();if(t&&!L.has(t))L.set(t,m);};
const P=JSON.parse(fs.readFileSync('data/pics.json')),{C}=await import('./src/world.js'),cap=s=>s[0].toUpperCase()+s.slice(1);
for(const t of['Which one’s different?','Look at the tray!','What’s missing?','What is it?','Whose shadow is this?','What made this shadow?','Whose flag is this?','What word do these make?','What’s this tune?','Count them!','How many were there?'])add(t,'ask');
for(const t of['There it is.','That’s the one.','Did you spot it?','Right there.','How many did you get?','Easy.','Medium.','Hard.','Impossible.','Can you beat the clock?','What is it?','Whose shadow is it?','Find the odd one out!','Name all the flags!','Two pictures. One word.','This or that?','Name that tune!','How fast can you count?','You can play this one free, at Gamey Sims.'])add(t,'tease');
for(const f of['bank1.txt','bank2.txt'])for(const l of D(f)){const q=l.split('|');if(q.length>6&&q[2].length<70&&q.slice(3,7).every(w=>w.length<23)){add(q[2],'ask');add(q[3]+'.','win');}}
for(const l of D('quick.txt')){const q=l.split('|');if(q[0].length<62){add(q[0],'ask');add(q[1]+'.','win');}}
for(const k in P)if(P[k][1])add(P[k][0]+'.','win');for(const l of D('joins.txt'))add(l.split('|')[0]+'.','win');for(const c of C)if(c.n.length<25)add(cap(c.n)+'.','win');for(const l of D('tunes.txt'))add(l.split('|')[0]+'.','win');
for(const l of fs.readFileSync('data/versus.txt','utf8').trim().split('\n')){if(l[0]==='#')add(l.split('|')[1],'ask');else for(const z of l.split('|'))add(cap(z.split('~')[1].replace(/^(A|An) /,''))+'.','win');}
const T=fs.readFileSync('src/games/how-many.js','utf8').match(/THINGS=(\[\[.*?\]\]);/s)[1];for(const[,n]of eval(T)){add(`Count the ${n}!`,'ask');add(`How many ${n}?`,'ask');}
'One Two Three Four Five Six Seven Eight Nine Ten Eleven Twelve Thirteen Fourteen Fifteen Sixteen Seventeen Eighteen Nineteen Twenty'.split(' ').forEach(n=>add(n+'.','win'));
fs.writeFileSync('/tmp/fv.json',JSON.stringify([...L]));console.log(L.size);
