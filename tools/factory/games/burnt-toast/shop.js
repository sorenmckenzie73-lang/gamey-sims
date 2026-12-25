// The rules of the bakery. No pictures in here, so it can be tested on its own.
export const LEVELS=36,FOOD=[['Toast',3],['Cookies',4],['Muffins',5],['Croissants',6],['Doughnuts',7],['A pie',8],['A loaf',10],['Pizza',12]],COL=['Pink','Blue','Yellow','Green'];
export const PARTS=[
 {n:'One little oven',e:'Take it out when it feels right',say:'The bakery clock has stopped. The tag says how long each thing needs. Put it in, wait, and take it out when it feels right.'},
 {n:'Busy hands',e:'Bake and make cakes at once',say:'Now there are cakes to stack while you wait. Time goes strange when your hands are busy. That’s the whole trick of it.'},
 {n:'Two ovens',e:'Two things to keep in your head',say:'Two ovens. They don’t have to go in together. Think about which you’ll want out first.'},
 {n:'The lying clock',e:'It’s going, but it’s wrong',say:'Somebody got the clock going again. It’s wrong. Don’t look at it.'},
 {n:'The hot one',e:'Everything takes half as long',say:'The red oven is far too hot. Whatever the tag says, it needs half. And the tags curl up once a tray goes in, so read them first.'},
 {n:'The big morning',e:'Everything at once',say:'The whole street’s coming for breakfast. Three ovens, a hot one, a lying clock and a pile of cakes.'}];
export const part=l=>l>=LEVELS?5:Math.floor(l/6);
const rng=n=>()=>(n=(n*16807)%2147483647)/2147483647;
export function level(l,tr=0){const r=rng((l+1)*7919+tr*131+17);for(let i=0;i<5;i++)r();const p=part(l),k=l>=LEVELS?5:l%6,ri=(a,b)=>a+Math.floor(r()*(b-a+1));
 const no=[1,1,2,2,3,3][p],each=p===0?(l?4+Math.floor(k/2):3):p===1?4+Math.floor(k/2):p<4?4+(k>2?1:0):p===4?4:4+(k>3?1:0),top=p===0?[2,3,4,5,6,7][k]:p===1?[3,4,5,5,6,7][k]:7;
 const O=[],hx=p>3?ri(0,no-1):-1;for(let i=0;i<no;i++){const q=[];while(q.length<each){const f=ri(i===hx?2:p>1&&k>2?1:0,top);if(q.at(-1)!==f)q.push(f);}O.push({hot:i===hx,q});}
 const nc=p===0?0:[3,4,5,5,6,7][k]+(p===5?1:0),C=[];for(let i=0;i<nc;i++){const n=Math.min(6,3+(p>2?1:0)+(k>3?1:0)),a=[];while(a.length<n){const c=ri(0,3);if(a.at(-1)!==c)a.push(c);}C.push(a);}
 return{O,C,clock:p===3||p===5?[.55,1.7,.62,1.5,.5,1.85][(k+tr)%6]:0,hide:p>=4,guess:p>0,bakes:no*each};}
export const need=(o,i)=>FOOD[o.q[i]][1]/(o.hot?2:1);
// 3 spot on, 2 fine, 1 edible, 0 in the bin. Small times get a bit of slack for slow fingers
export function grade(t,n){const e=Math.max(0,Math.abs(t-n)-.15)/n;return e<=.12?3:e<=.25?2:e<=.42?1:0;}
export const SMOKE=2.1;
export function score(L,pts,took,g){const max=L.bakes*3+L.C.length*2,p=pts/max;if(p<.5)return 0;return 1+(p>=.72?1:0)+(p>=.72&&(L.guess?close(took,g):p>=.88)?1:0);}
export const close=(took,g)=>Math.abs(took-g)/took<=.2;
