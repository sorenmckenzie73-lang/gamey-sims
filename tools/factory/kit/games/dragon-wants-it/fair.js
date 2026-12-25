// A day at the fair, with no drawing. You hold the purse. The dragon wants everything.
// Buy, leave, or hold (sleep on it). Get what's on the list, keep the day's savings, and don't let the wanting reach the top.
export const NEED={buns:['Buns',4,'crate_buns'],cheese:['Cheese',6,'crate_cheese'],carrots:['Carrots',3,'crate_carrots'],potatoes:['Potatoes',5,'crate_potatoes'],tomatoes:['Tomatoes',4,'crate_tomatoes'],water:['Water',2,'bucket_water'],candles:['Candles',5,'candle_triple'],wood:['Firewood',7,'resource_lumber'],pillow:['Pillow',8,'pillow_A'],pot:['Cooking pot',10,'pot_A'],stool:['Stool',12,'stool'],ladder:['Ladder',15,'ladder']};
export const WANT={shield:['Gold shield',22,'sword_shield_gold',24],staff:['Wizard staff',26,'staff',26],book:['Spell book',20,'spellbook_open',20],bomb:['Smoke bomb',9,'smokebomb',16],chest:['Shiny chest',30,'chest_gold',30],paint:['Painted shield',14,'shield_round_color',18],picture:['Painting',16,'pictureframe_large_A',15],cactus:['Small cactus',8,'cactus_small_A',14],lamp:['Fancy lamp',18,'lamp_table',18],mug:['Big mug',7,'mug_full',13],key:['Mystery key',11,'key',22],sword:['Huge sword',28,'sword_2handed_color',28],rug:['Round rug',19,'rug_oval_A',15],tales:['Books of tales',13,'book_set',16]};
export const ITEM={...NEED,...WANT};
export const WEEKS=[{n:'The Village Fair',big:'A proper bed',m:'bed_double_A',tip:'The price book says what things usually cost. Two sellers often have the same thing.'},{n:'Sale Street',big:'A stove',m:'stove_multi_decorated',tip:'“Was 20, now 9” means nothing if it always cost 6. Check the price book, not the crossed-out number.',v:'was'},{n:'Last Chance Lane',big:'A long table',m:'table_medium_decorated_A',tip:'“Only one left!” Let the clock run out and see what happens.',v:'hurry'},{n:'Three for Two Square',big:'A bookcase',m:'shelf_B_large_decorated',tip:'More isn’t always cheaper. Work out what one costs.',v:'pack'},{n:'Small Print Row',big:'A soft couch',m:'couch_pillows',tip:'“Just 2 a day” goes on for a week. Fees count too.',v:'fee'},{n:'The Grand Bazaar',big:'The moon lamp',m:'lamp_standing',tip:'Every trick at once. You know them all now.',v:'all'}];
export const DAYS=36,week=d=>d<DAYS?Math.floor(d/6):5;
const rng=n=>()=>{n|=0;n=n+0x6D2B79F5|0;let t=Math.imul(n^n>>>15,1|n);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296;};
export const real=o=>o.price+(o.fee||0)+(o.day?o.day*7:0),fair=o=>ITEM[o.it][1]*o.n,each=o=>real(o)/o.n;
const memo={};
// deal the day again until somebody who knows every trick can take all three stars
export function makeDay(d){if(memo[d])return memo[d];for(let k=0;k<80;k++){const g=gen(d,k);if(k===79||ok(g))return memo[d]=g;}}
const ok=g=>{for(const a of[1,2]){const D=new Day(g.d,g);let n=0;while(!D.over&&n++<120)shopper(D,1,()=>a===1?.01:.5);if(D.res().stars===3)return true;}return false;};
function gen(d,k){const w=week(d),i=d<DAYS?d%6:5,r=rng(d*4447+31+k*90001),pick=L=>L[Math.floor(r()*L.length)],shuf=L=>{L=L.slice();for(let k=L.length-1;k>0;k--){const j=Math.floor(r()*(k+1));[L[k],L[j]]=[L[j],L[k]];}return L;};
 const tricks=w===5?['was','hurry','pack','fee']:['was','hurry','pack','fee'].slice(0,w),nn=Math.min(5,2+(i>1)+(w>0)+(w>3)),list=shuf(Object.keys(NEED)).slice(0,nn),wants=shuf(Object.keys(WANT)).slice(0,Math.min(8,3+Math.floor(i/2)+Math.ceil(w/2)));
 // dress a price up. bad: the trick hides a poor price. good: the same words, but the deal is real
 const mk=(it,good,want)=>{const b=ITEM[it][1],o={it,n:1,good,want,who:Math.floor(r()*4)};let t=tricks.length&&r()<.72?pick(tricks):'';if(w&&w<5&&r()<.45)t=WEEKS[w].v;const mul=good?.82+r()*.22:1.4+r()*.6;
  if(t==='pack'&&!want){o.n=pick([2,3]);const f=b*o.n;o.price=Math.max(1,Math.round(f*mul));}else if(t==='fee'){const T=Math.max(3,Math.round(b*mul));if(r()<.5&&T>=9){o.day=Math.max(1,Math.round(T/7.6));o.price=Math.max(1,T-o.day*7);}else{o.fee=Math.max(1,Math.round(T*(good?.15:.42)));o.price=Math.max(1,T-o.fee);}}else o.price=Math.max(1,Math.round(b*mul));
  if(good)while(real(o)>Math.max(b*o.n*1.1,1)&&o.price>1)o.price--;if(good&&real(o)>b*o.n*1.1){o.day=0;o.fee=0;o.t='';o.price=b*o.n;}else if(!good&&real(o)<b*o.n*1.25)o.price=Math.ceil(b*o.n*1.3)-(o.fee||0)-(o.day?o.day*7:0);
  if(t==='was')o.was=Math.round(o.price*(good?1.25:1.9+r()*.6)+1);if(t==='hurry')o.hurry=1;o.t=t;return o;};
 let off=[];const best={};for(const it of list){const g=mk(it,true,false),b=mk(it,false,false);best[it]=Math.min(real(g),real(b));if(real(g)>=real(b))b.price+=2;off.push(g);if(i>0||w>0||r()<.6)off.push(b);}for(const it of wants)off.push(mk(it,r()<.5,true));off=shuf(off);
 // a day never opens with the only fair price for something, and never ends on three shiny things
 const cost=Object.values(best).reduce((a,b)=>a+b,0),goal=8+w*3+i*2,fun=Math.round(8+w*2.5),purse=cost+goal+fun;return{d,w,i,list,off,purse,goal,fun,cost};}
export class Day{
 constructor(d,g){const G=g||makeDay(d);Object.assign(this,G,{off:G.off.map(o=>({...o}))},{at:0,cash:0,want:30+week(d)*4,held:[],got:[],hoard:[],rem:2,grabs:0,over:false,ph:'fair',t:0,ev:[],spent:0});this.cash=this.purse;this.show();}
 get o(){return this.ph==='fair'?this.off[this.at]:this.held[0];}
 show(){const o=this.o;if(!o)return;if(o.want&&this.ph==='fair'){this.want+=ITEM[o.it][3]+(o.t?6:0);}this.t=0;o.gone=0;this.ev.push(['show',o]);if(this.want>=100)this.grab();}
 // the wanting got to the top: the dragon grabs whatever is in front of it
 grab(){const o=this.o,c=real(o);if(c>this.cash){this.want=60;this.ev.push(['nograb',o]);return;}this.cash-=c;this.spent+=c;this.grabs++;this.hoard.push(o.it);this.want=25;this.ev.push(['grab',o,c]);this.next();}
 can(){return this.o&&real(this.o)<=this.cash;}
 missing(){return this.list.filter(x=>!this.got.includes(x));}
 buy(){const o=this.o;if(!o||this.over)return;if(!this.can()){this.ev.push(['poor',o]);return;}const c=real(o);this.cash-=c;this.spent+=c;if(this.list.includes(o.it)&&!this.got.includes(o.it))this.got.push(o.it);else this.hoard.push(o.it);if(o.want)this.want=Math.max(0,this.want-38);this.ev.push(['buy',o,c]);this.next();}
 leave(){if(!this.o||this.over)return;this.want=Math.max(0,this.want-(this.o.want?0:4));this.ev.push(['leave',this.o]);this.next();}
 hold(){const o=this.o;if(!o||this.over||this.ph!=='fair')return;if(this.held.length>=2){this.ev.push(['full']);return;}this.held.push(o);this.want=Math.max(0,this.want-(o.want?18:6));this.ev.push(['hold',o]);this.next();}
 remind(){if(this.rem<=0||this.over)return;this.rem--;this.want=Math.max(0,this.want-32);this.ev.push(['remind']);}
 next(){if(this.ph==='fair'){this.at++;if(this.at<this.off.length)return this.show();if(this.held.length){this.ph='morning';this.want=Math.round(this.want*.35);for(const o of this.held){o.hurry=0;o.was=0;}this.ev.push(['morning']);return this.show();}return this.end();}this.held.shift();if(this.held.length)return this.show();this.end();}
 end(){this.over=true;this.ev.push(['end']);}
 tick(dt){if(this.over)return;this.t+=dt;const o=this.o;if(o?.hurry&&!o.gone&&this.t>9){o.gone=1;this.ev.push(['more',o]);}}
 res(){const all=this.missing().length===0,save=this.cash>=this.goal,calm=this.grabs===0;return{all,save,calm,stars:(all?1:0)+(all&&save?1:0)+(all&&save&&calm?1:0)};}
}
// pretend shoppers. sk 1 knows every trick; lower ones get fooled by the words
export function shopper(D,sk,r){const o=D.o;if(!o)return;const fooled=r()>.35+sk*.65,p=real(o)/fair(o),need=D.list.includes(o.it)&&!D.got.includes(o.it),nextUp=D.off[D.at+1];
 if(D.ph==='fair'&&D.want+30>98&&D.rem>0&&(sk>.6||r()<.5)&&nextUp?.want)return D.remind();
 if(need){const seen=D.held.some(h=>h.it===o.it),later=D.ph==='fair'?D.off.slice(D.at+1).some(q=>q.it===o.it):false;if(p<=1.12||fooled&&(o.t||p<1.5))return D.can()?D.buy():D.leave();if(D.ph==='fair'&&later&&sk<.9&&r()<.4)return D.leave();if(D.ph==='fair'&&!seen&&D.held.length<2)return D.hold();return D.ph==='morning'&&D.can()?D.buy():D.leave();}
 if(o.want){if(fooled&&r()<.6&&D.can())return D.buy();if(D.want>64&&real(o)<=D.fun*1.15&&!D.treat){D.treat=1;return D.buy();}if(D.ph==='fair'&&D.want>60&&D.held.length<2&&(sk>.6||r()<.4))return D.hold();}return D.leave();}
