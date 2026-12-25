// The language, the levels and what counts as right. No drawing in here.
// How it works: a thing comes first and what it's like comes after. Say it twice for two. A bar over a sign turns it round. A curl at the end asks.
export const WORD={ap:'apple',st:'stone',la:'lamp',fi:'fish',big:'big',red:'red',blu:'blue',not:'not',wa:'water',bx:'box',in:'in',hot:'hot',me:'me',yu:'you',giv:'give',eat:'eat',loo:'look',q:'is it?',gud:'good',ho:'home',com:'come',sky:'sky',her:'here'};
export const SIGNS=Object.keys(WORD).filter(k=>k!=='not');
const NOUN=['ap','st','la','fi','wa','bx','me','yu','ho','sky','her'],QUAL=['big','red','blu','hot','gud'],VERB=['eat','giv','loo','com'];
// 'ap -big' becomes [{w:'ap'},{w:'big',n:1}]
export const T=s=>s.trim().split(/\s+/).filter(Boolean).map(x=>x[0]==='-'?{w:x.slice(1),n:1}:{w:x}),S=t=>t.map(x=>(x.n?'-':'')+x.w).join(' ');
// 'st+rh' is a big red hot stone. @0 means it's inside thing 0
export const O=s=>{const m=/^(\w\w)([+-]?)([rb]?)(h?)(?:@(\d))?$/.exec(s);return{k:m[1],s:m[2]==='+'?1:m[2]==='-'?0:.5,c:m[3],h:m[4]?1:0,in:m[5]===undefined?-1:+m[5]};};
const has=(o,q)=>{const v={big:o.s===1,red:o.c==='r',blu:o.c==='b',hot:!!o.h}[q.w];return v===undefined?false:q.n?!v:v;};
// a thing, or several: noun, noun again for each extra one, then what it's like, then perhaps 'in' and another thing
export function np(t){if(!t.length||t[0].n||!NOUN.includes(t[0].w))return null;let i=1;while(i<t.length&&t[i].w===t[0].w&&!t[i].n)i++;const n=i,q=[];while(i<t.length&&QUAL.includes(t[i].w))q.push(t[i++]);const r={k:t[0].w,n,q};if(i===t.length)return r;if(t[i].w==='in'&&!t[i].n){const p=np(t.slice(i+1));if(!p||p.in)return null;r.in=p;return r;}return null;}
export const match=(p,W,free)=>W.map((o,i)=>i).filter(i=>{const o=W[i];if(o.k!==p.k||!p.q.every(q=>has(o,q)))return false;if(free)return true;return p.in?o.in>=0&&match({...p.in,in:null},W).includes(o.in):true;});
export function parse(t){t=t.slice();let ask=0;if(t.length&&t[t.length-1].w==='q'&&!t[t.length-1].n){ask=1;t.pop();}if(!t.length)return null;const v=t.findIndex(x=>VERB.includes(x.w));if(v<0){const p=np(t);return p?{ask,p}:null;}const who=np(t.slice(0,v)),verb=t[v].w,neg=!!t[v].n;let r=t.slice(v+1);while(r.length&&r[0].w===verb&&!r[0].n)r=r.slice(1);if(!who)return null;const a={ask,who,verb,neg};if(verb==='giv'&&r.length&&['me','yu'].includes(r[0].w)&&!r[0].n){a.to=r[0].w;r=r.slice(1);}if(!r.length)return verb==='com'?a:null;a.what=np(r);return a.what?a:null;}
// what it does when you say something. want: the things you're after, so that if you've been vague it picks the wrong one
export function hear(t,W,want=[]){const a=parse(t);if(!a)return{t:'huh'};const pick=(p,vis=true)=>{const M=match(p,W).filter(i=>p.in||W[i].in<0||vis);if(M.length<p.n)return null;return M.slice().sort((x,y)=>want.includes(x)-want.includes(y)).slice(0,p.n).sort((x,y)=>x-y);};
 if(a.ask){if(a.verb)return{t:'huh'};const M=match(a.p,W);return{t:'ask',yes:M.length>=a.p.n};}
 if(!a.verb){if(['me','yu','ho','sky','her'].includes(a.p.k))return{t:'huh'};if(a.p.in&&!match(a.p,W).length){const A=match({...a.p,in:null},W),B=match({...a.p.in},W);if(A.length>=a.p.n&&B.length)return{t:'put',a:A.sort((x,y)=>want.includes(x)-want.includes(y)).slice(0,a.p.n),b:B[0]};}const g=pick(a.p);return g?{t:'give',g}:{t:'none'};}
 if(a.neg)return{t:'no'};if(a.verb==='com')return a.who.k==='yu'?{t:'come'}:{t:'huh'};if(!a.what)return{t:'huh'};
 if(a.verb==='loo'){return a.who.k==='yu'?{t:'look',at:a.what.k}:{t:'huh'};}if(['me','yu'].includes(a.what.k)&&a.verb==='eat')return{t:'eek'};const g=pick(a.what);if(!g)return{t:'none'};
 if(a.verb==='eat')return a.who.k==='yu'?{t:'eat',g}:a.who.k==='me'?{t:'after'}:{t:'huh'};if(a.verb==='giv')return a.who.k==='yu'?(a.to==='yu'?{t:'huh'}:{t:'give',g}):{t:'after'};return{t:'huh'};}
// is what you handed over what it asked for?
export const gave=(m,W,g)=>{const a=parse(T(m)),p=a?.verb?a.what:a?.p;if(!p||g.length!==p.n)return false;const M=match(p,W);return g.every(i=>M.includes(i));};
export const putok=(m,W,a,b)=>{const p=np(T(m));return!!p?.in&&match({...p,in:null},W).includes(a)&&match(p.in,W).includes(b);};
// what it calls the thing you just gave it: the name, and whatever matters tonight
export const call=(o,q=[])=>[{w:o.k},...q.map(w=>({w,n:has(o,{w})?0:1})).filter(x=>x.w!=='red'&&x.w!=='blu'||!x.n)].map(x=>x.n?x:{w:x.w});
export const NIGHTS=['Something in the pond','It came back','Where things go','Who does what','Home'];
const g=(t,m,o,x={})=>({k:'give',t,m,o:o.split(' ').map(O),...x}),p=(t,m,o,x={})=>({k:'put',t,m,o:o.split(' ').map(O),...x}),y=(t,goal,o,tiles,want,x={})=>({k:'say',t,goal,o:o.split(' ').map(O),tiles:tiles.split(' '),want,...x}),w=(t,m,pics,a,x={})=>({k:'pic',t,m,pics,a,...x}),pg=(t,s,extra)=>({k:'page',t,s:s.split(' '),extra});
export const L=[
 {n:0,...g('The pond’s glowing, and there’s something in it. It’s showing you a sign.','ap','ap st')},
 {n:0,...g('It’s stopped hiding. It wants something else now.','la','ap la st')},
 {n:0,...g('It keeps pointing at your things.','fi','la fi st ap')},
 {n:0,...g('One of these you haven’t heard yet.','st','ap st fi la')},
 {n:0,...g('That’s the apple sign. Why’s it there twice?','ap ap','ap ap ap st')},
 {n:0,...g('It’s hungry.','fi fi fi','fi ap fi fi ap fi')},
 {n:0,...y('Your turn. It’s sitting on your lamp. Ask for it.','Get your lamp back','st la fi','ap st la fi',[1])},
 {n:0,...y('It’s got your stones as well. You only need two.','Get two stones','st fi st st','ap st la fi',[0,2],{any:1})},
 {n:0,...pg('It’s gone back in the pond. Write down what you’ve worked out.','ap st la fi',['moon','box'])},
 {n:1,...g('It’s back, and it’s being fussy.','ap big','ap- st+ ap+',{q:['big']})},
 {n:1,...g('Same signs. But there’s a bar over one.','ap -big','ap+ ap- st-',{q:['big']})},
 {n:1,...g('A new one.','st red','stb str st',{q:['red','blu']})},
 {n:1,...g('And another.','fi blu','fir fi fib',{q:['red','blu']})},
 {n:1,...g('There’s that bar again.','ap -red','apr str apb apr',{q:['red','blu']})},
 {n:1,...g('It knows exactly what it wants.','st -big red','st+r st-b st-r ap-r',{q:['big','red','blu']})},
 {n:1,...y('It’s picked up your lucky stone. It’s the little blue one.','Get the small blue stone','st+b st-b st-r ap-b','st ap big red blu',[1],{not:1})},
 {n:1,...y('It’s got your lamps out. You want the big one that isn’t red.','Get the big lamp that isn’t red','la+r la-b la+b st+b','la st big red',[2],{not:1})},
 {n:1,...pg('It’s waving. That’s probably goodbye. Get it all down.','big red blu not',['hot','two'])},
 {n:2,...p('It’s got wet feet and it’s cross. Pick something up, and put it somewhere.','fi in wa','fi ap wa bx')},
 {n:2,...p('It’s tidying up. Your things, its way.','ap in bx','st ap bx wa')},
 {n:2,...p('It hasn’t finished.','st big in wa','st+ ap+ st- bx wa',{q:['big']})},
 {n:2,...g('It’s shivering. What’s it after?','st hot','st sth fi',{q:['hot']})},
 {n:2,...g('Too much. It’s blowing on its hands.','la -hot','lah la sth',{q:['hot']})},
 {n:2,...w('It’s telling you about something it saw. Which picture is it?','ap in bx -big',['ap@bx+','ap@bx-','st@bx-'],1)},
 {n:2,...y('There are two apples. The one you want’s in the box.','Get the apple out of the box','bx ap st@0 ap@0','ap st bx in wa',[3])},
 {n:2,...w('It’s laughing about this one.','bx in fi',['fi@bx','bx@fi','bx@wa'],1)},
 {n:2,...pg('Its hands are warm now. Quick, before you forget.','wa bx in hot',['under','dark'])},
 {n:3,...w('Tonight it’s acting things out. Watch, then work out the last one.','fi eat ap',['fi>ap','ap>fi','mo>ap'],0,{demo:[['me eat ap','mo>ap'],['yu eat fi','yu>fi']]})},
 {n:3,...w('Another one. Who’s doing what?','yu giv me fi',['mo:yu:fi','yu:mo:fi','yu:mo:ap'],1,{demo:[['me giv yu ap','mo:yu:ap'],['yu giv me ap','yu:mo:ap']]})},
 {n:3,...y('It won’t touch the blue apple. Go on, make it.','Get it to eat the blue apple','apr apb st','yu me eat giv ap blu red',[1],{act:'eat'})},
 {n:3,k:'yes',t:'That curl on the end’s new. It’s waiting for you to say something.',o:'bx wa ap@0 fi@1'.split(' ').map(O),qs:['ap in bx q','fi in bx q','fi in wa q']},
 {n:3,k:'find',t:'It’s hidden your apple in one of these. Ask it, then open one.',goal:'Find the apple',o:'bxr bxb ap@1'.split(' ').map(O),tiles:'ap in bx red blu q'.split(' '),want:2},
 {n:3,...w('It keeps doing this at you.','fi loo me',['fi.mo','mo.fi','fi.yu'],0,{demo:[['me loo la','mo.la'],['me loo yu','mo.yu']]})},
 {n:3,k:'find',t:'Three boxes now, and it’s giggling.',goal:'Find the fish',o:'bx+r bx-r bx-b fi@1'.split(' ').map(O),tiles:'fi in bx big red blu q'.split(' '),want:3,not:1},
 {n:3,...pg('It fell asleep on your foot. Write quietly.','me yu eat giv loo gud',['moon','sleep'])},
 {n:4,...w('It’s gone quiet. It’s showing you where everybody lives.','me ho in sky',['ho@wa','ho@sky','ho@bx'],1,{demo:[['fi ho in wa','fi~wa'],['yu ho her','yu~ho']]})},
 {n:4,...y('It’s sitting right on the edge. Get it to come over to you.','Get it to come here','fi la','yu me com her giv',[],{act:'come',demo:[['fi com her','fi<'],['fi -com','fi/']]})},
 {n:4,...w('It’s drawn a picture in the mud. Who are these?','me me big',['2mo+','mo+','2mo-'],0)},
 {n:4,...w('It’s pointing at itself, and it looks very small.','me -big',['mo+','2mo-','mo-'],2)},
 {n:4,...pg('You’ve nearly got all of them. And there’s something you should read again.','ho com sky her',['moon','sleep'])},
 {n:4,k:'sky',t:'It’s the same message, every night. You can read it now.'},
 {n:4,k:'tell',t:'They’re listening. There’s something they need to know.',goal:'Tell them their little one’s here',tiles:'me yu big her com ho gud'.split(' '),not:1},
 {n:4,k:'bye',t:'They came.'}];
// what's been written in the stars all along
export const SKY=[['me -big her q',['Is my little one here?','Am I too small to be here?','Is it small in here?'],0],['me me loo loo',['I looked at myself.','We’re looking and looking.','Look at me, look at me.'],1],['ho -hot',['The house is on fire.','Come in, it’s warm.','Home’s cold.'],2],['com ho',['Come home.','Stay there.','Who’s home?'],0]];
export const TOLD=t=>{const s=S(t);if(['yu -big her','yu -big her gud','yu -big gud her','yu -big in her'].includes(s))return'yes';if(/^me -big/.test(s))return'mine';if(/^(me|me me)( her)?$/.test(s))return'who';if(/^yu( big)? her$/.test(s))return'big';if(/com/.test(s))return'come';if(/^(yu -big|her yu -big)$/.test(s))return'where';return'huh';};
export const BYE=[['yu gud',['You’re good.','I’m good.','Good night.'],0],['me loo yu in sky',['Look at me in the sky.','I’ll be looking at you, from the sky.','You’re in the sky.'],1]];
export const seen=n=>{const s=new Set();for(const l of L.slice(0,n))for(const m of[l.m,...(l.qs||[]),...(l.demo||[]).map(d=>d[0])])if(m)for(const x of T(m)){s.add(x.w);if(x.n)s.add('not');}for(const l of L.slice(0,n))for(const x of l.tiles||[])s.add(x);if(n>0)s.add('gud');return s;};
export const readable=ink=>{let a=0,b=0;for(const[m]of SKY)for(const x of T(m)){b++;if(ink[x.w]&&(!x.n||ink.not))a++;}return[a,b];};
// one good way of saying each one, for clues
export const SAY={"Get your lamp back": "la", "Get two stones": "st st", "Get the small blue stone": "st -big blu", "Get the big lamp that isn’t red": "la big -red", "Get the apple out of the box": "ap in bx", "Get it to eat the blue apple": "yu eat ap blu", "Find the apple": "ap in bx red q", "Find the fish": "fi in bx big q", "Get it to come here": "yu com her"},FIN='yu com sky q';
