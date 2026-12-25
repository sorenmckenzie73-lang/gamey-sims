// What each monster will and won't eat. A plate is a row of snacks, left to right. No pictures in here, so it can be tested on its own.
export const KIND=['apple','fish','cake','sock'],COL=['red','blue','yellow','green'],KN=['Apple','Fish','Cake','Sock'],CN=['Red','Blue','Yellow','Green'];
export const P=t=>t.split(' ').map(w=>({k:'AFCS'.indexOf(w[0]),c:'rbyg'.indexOf(w[1]),b:w[2]==='+'?1:0})),key=p=>p.map(o=>'AFCS'[o.k]+'rbyg'[o.c]+(o.b?'+':'-')).join(' ');
const n=(p,f)=>p.filter(f).length,any=(p,f)=>p.some(f),all=(p,f)=>p.every(f),uni=(p,f)=>new Set(p.map(f)).size,F=p=>p[0],Z=p=>p[p.length-1],nb=(p,f)=>p.some((o,i)=>i&&f(p[i-1],o));
const R=(t,h,f,s)=>({t,h,f,s:P(s)});
export const RULES=[
 // one thing matters
 R('Anything, so long as there’s something red','It’s about colour.',p=>any(p,o=>o.c===0),'Ar+ Ar+'),
 R('There has to be a fish','It’s about one sort of thing.',p=>any(p,o=>o.k===1),'Fb+ Fb-'),
 R('Nothing blue','It’s something he can’t stand.',p=>!any(p,o=>o.c===1),'Cy+ Cy+ Ay+'),
 R('Only big things','Look at the sizes.',p=>all(p,o=>o.b),'Ag+ Ag+'),
 R('Exactly two things on the plate','It’s not about what’s on it.',p=>p.length===2,'Sr+ Sr+'),
 R('At least one little thing','Look at the sizes.',p=>any(p,o=>!o.b),'Fg- Fg- Fg-'),
 // counting
 R('Everything the same sort of thing','Compare the things with each other.',p=>uni(p,o=>o.k)===1,'Cr+ Cr+ Cr+'),
 R('No two the same colour','Compare the colours with each other.',p=>uni(p,o=>o.c)===p.length,'Ar+ Fb+ Cy+'),
 R('Two or more things the same colour','Compare the colours with each other.',p=>uni(p,o=>o.c)<p.length,'Ab- Ab- Sy+'),
 R('Exactly one cake','Count something.',p=>n(p,o=>o.k===2)===1,'Cr+ Ar+ Ar+'),
 R('More big things than little ones','Count the sizes.',p=>n(p,o=>o.b)>n(p,o=>!o.b),'Fy+ Fy+ Fy+'),
 R('An odd number of things','It’s not about what’s on it.',p=>p.length%2===1,'Ag- Fg- Ag-'),
 // left to right
 R('The first thing has to be big','It matters which way round they are.',p=>F(p).b===1,'Ar+ Ar- Ar-'),
 R('The last thing has to be an apple','Look at one end.',p=>Z(p).k===0,'Sb+ Fb+ Ab+'),
 R('The first and last are the same colour','Look at both ends.',p=>F(p).c===Z(p).c,'Cg+ Ay- Cg+'),
 R('Two of the same thing side by side','Look at what’s next to what.',p=>nb(p,(a,b)=>a.k===b.k),'Fr+ Fr+ Ar+'),
 R('Never a little one and then a big one','Read the sizes from left to right.',p=>!nb(p,(a,b)=>a.b<b.b),'Ab+ Ab+ Ab-'),
 R('A cake somewhere to the left of a fish','Two things, and which comes first.',p=>p.some((a,i)=>a.k===2&&p.slice(i+1).some(b=>b.k===1)),'Cy- Fy-'),
 // two things at once
 R('A blue cake. It has to be the same thing','Two things are true of one thing.',p=>any(p,o=>o.k===2&&o.c===1),'Cb+ Ab+'),
 R('A fish, and nothing yellow','One thing he wants and one he hates.',p=>any(p,o=>o.k===1)&&!any(p,o=>o.c===2),'Fr+ Fr+'),
 R('Something red, and something big','Two things he wants. One snack can do both.',p=>any(p,o=>o.c===0)&&any(p,o=>o.b),'Ar+ Ar+ Ar+'),
 R('A little green thing','Two things are true of one thing.',p=>any(p,o=>o.c===3&&!o.b),'Sg- Ag- Sg-'),
 R('Two or more things, all the same colour','How many, and what colour.',p=>p.length>1&&uni(p,o=>o.c)===1,'Ab+ Ab+'),
 R('Exactly two sorts of thing','Count the different sorts.',p=>uni(p,o=>o.k)===2,'Ar+ Ar+ Fr+'),
 // either, or, if
 R('An apple, or anything yellow','There are two ways to please him.',p=>any(p,o=>o.k===0||o.c===2),'Ay+ Ay+'),
 R('All big or all little','It’s about whether they match.',p=>uni(p,o=>o.b)===1,'Fb+ Fb+ Fb+'),
 R('If there’s a fish, there has to be a cake as well','Some plates he’s happy with don’t have either.',p=>!any(p,o=>o.k===1)||any(p,o=>o.k===2),'Fr+ Cr+'),
 R('Little things have to be green. Big things can be anything','There’s a rule for the little ones.',p=>all(p,o=>o.b||o.c===3),'Ag- Ag- Ag+'),
 R('More cakes than fish','Count two sorts of thing.',p=>n(p,o=>o.k===2)>n(p,o=>o.k===1),'Cb+ Cb+ Fb+'),
 R('A big thing at one end, but not at both','Look at both ends.',p=>F(p).b!==Z(p).b,'Ar+ Ar-'),
 // four on a plate
 R('No two neighbours the same colour','Look at what’s next to what.',p=>!nb(p,(a,b)=>a.c===b.c),'Ar+ Ab+ Ar+ Ab+'),
 R('As many red things as blue things. None of either is fine','Count two colours.',p=>n(p,o=>o.c===0)===n(p,o=>o.c===1),'Ar+ Ab+'),
 R('The colours read the same from both ends','Read it forwards, then backwards.',p=>p.every((o,i)=>o.c===p[p.length-1-i].c),'Fr+ Fb+ Fb+ Fr+'),
 R('Every sock has to be next to an apple','It’s about the socks, and who’s beside them.',p=>p.every((o,i)=>o.k!==3||p[i-1]?.k===0||p[i+1]?.k===0),'Ag+ Sg+ Ag+'),
 R('Exactly two different colours','Count the colours.',p=>uni(p,o=>o.c)===2,'Cr+ Cr+ Cb+ Cb+'),
 R('Anything. He’ll eat anything at all','What hasn’t he liked so far?',()=>true,'Ar+ Ar+ Ar+')];
export const LEVELS=36,EXAM=5,TRIES=3;
export const MON=[
 {n:'Grumble',who:'He’s come a long way and he’s starving. He won’t say what he likes. It’s rude to tell a waiter.'},
 {n:'Auntie Prong',who:'She counts things. She’s counting you.'},
 {n:'Left Eye Len',who:'Len eats from left to right and he’s very serious about it.'},
 {n:'The Duchess',who:'She wants two things at once. Of course she does.'},
 {n:'Maybe Mabel',who:'With Mabel it’s always this or that. Or if. Mabel loves an if.'},
 {n:'Mister Quiet',who:'Nobody’s ever worked him out. He gets four on a plate.'}];
export const part=l=>l>=LEVELS?(l*5+1)%6:Math.floor(l/6);
export const slots=l=>l>=30?4:3;
const rng=n=>()=>(n=(n*16807)%2147483647)/2147483647,start=(a,b=0,c=0)=>{const r=rng((a+1)*7717+b*389+c*31+5);for(let i=0;i<6;i++)r();return r;};
export const rnd=(r,m)=>Array.from({length:1+Math.floor(r()*m)},()=>({k:Math.floor(r()*4),c:Math.floor(r()*4),b:Math.floor(r()*2)}));
const SIM=RULES.slice(0,24).filter((_,i)=>![2,5].includes(i));
// after the last one, tastes are put together two at a time
export function rule(l,tr=0){if(l<LEVELS)return RULES[l];const r=start(l,tr,9);for(let go=0;go<900;go++){const a=SIM[Math.floor(r()*SIM.length)],b=SIM[Math.floor(r()*SIM.length)],or=r()<.4;if(a===b)continue;const f=or?p=>a.f(p)||b.f(p):p=>a.f(p)&&b.f(p);let y=0,A=0,B=0,s=null;for(let i=0;i<240;i++){const p=rnd(r,4);if(f(p)){y++;s??=p;}if(f(p)!==a.f(p))A++;if(f(p)!==b.f(p))B++;}if(y<50||y>170||A<24||B<24)continue;const lo=t=>t[0].toLowerCase()+t.slice(1);return{t:or?`Either of these will do: ${lo(a.t)}, or ${lo(b.t)}`:`Both of these: ${lo(a.t)}, and ${lo(b.t)}`,h:or?'There are two ways to please him.':'He wants two things at once.',f,s};}return RULES[8];}
// which of the tastes we know about still fit everything on the notepad
export const fits=(hist,l=35)=>RULES.filter((q,i)=>(i<30||l>=30)&&hist.every(h=>q.f(h.p)===h.y));
// five plates to call before he tastes them. They're picked to catch out ideas that fit so far and are still wrong
export function exam(l,tr,hist,go=0){const q=rule(l,tr),r=start(l,tr*7+go,hist.length),seen=new Set(hist.map(h=>key(h.p))),alt=fits(hist,l).filter(a=>a!==q),Y=[],N=[],m=slots(l);for(let i=0;i<500;i++){const p=rnd(r,m),k=key(p);if(seen.has(k))continue;seen.add(k);const y=q.f(p),w=alt.reduce((a,b)=>a+(b.f(p)!==y?1:0),0)+r()*.9;(y?Y:N).push([w,p]);}
 const top=A=>A.sort((a,b)=>b[0]-a[0]),pick=(A,n)=>{const o=[];for(const[,p]of A){if(o.length>=n)break;if(o.some(z=>key(z)===key(p)))continue;o.push(p);}return o;};let ny=2+Math.floor(r()*2);if(N.length<2)ny=EXAM;const o=[...pick(top(Y),ny),...pick(top(N),EXAM-ny)];for(let i=o.length-1;i>0;i--){const j=Math.floor(r()*(i+1));[o[i],o[j]]=[o[j],o[i]];}return o;}
export const par=l=>l>=LEVELS?9:[5,5,5,5,5,5, 6,6,6,6,6,6, 7,7,7,7,7,7, 7,7,7,7,7,7, 8,8,8,8,8,8, 9,9,9,9,9,6][l],FULL=14;
export const score=(l,plates,fails,hint)=>fails||hint?(fails<2&&!hint?2:1):plates<=par(l)?3:2;
