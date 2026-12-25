// The fight, with no drawing. You only get here by really starting the thing you were avoiding.
// Five kinds of throw. low: jump. high: duck. gold: hit it back. drop: comes high, then falls, so jump. rise: starts low, then lifts, so duck. bomb: leave it alone.
export const HALLS=[
 {n:'The Cellar',master:'Old Mouldy',c:0x7fae3a,say:'Low ones roll. Jump them. High ones fly. Duck. Gold ones go back where they came from.',v:['low','high']},
 {n:'The Kitchen',master:'The Big Spoon',c:0xff7a3a,say:'The cook throws in pairs. Don’t stop after the first.',v:['low','high'],pair:1},
 {n:'The Library',master:'Lady Late Fees',c:0xb05ae8,say:'Some change their minds halfway. Wait and see where they end up.',v:['low','high','drop','rise'],pair:1},
 {n:'The Clock Tower',master:'Tock',c:0x2fa8e0,say:'Nothing here keeps time. Some come fast, some come slow.',v:['low','high','drop','rise'],pair:1,odd:1},
 {n:'The Throne Room',master:'King Later',c:0xf0355a,say:'The spiky ones are bombs. Don’t hit them. Let them go by.',v:['low','high','drop','rise','bomb'],pair:1,odd:1}];
export const LEVELS=30,hall=l=>l<LEVELS?Math.floor(l/6):4,isMaster=l=>l<LEVELS&&l%6===5;
const rng=n=>()=>{n|=0;n=n+0x6D2B79F5|0;let t=Math.imul(n^n>>>15,1|n);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296;};
export const need={low:'jump',drop:'jump',high:'duck',rise:'duck',gold:'hit',bomb:null},DUR={jump:.52,duck:.46,hit:.27};
export function spec(l){const h=hall(l),i=l<LEVELS?l%6:Math.min(5,Math.floor((l-LEVELS)/3)),M=isMaster(l),n=l>=LEVELS?l-LEVELS:0;return{h,i,M,hp:M?9+h*2:4+h+Math.ceil(i/2)+Math.min(8,n),gap:Math.max(.7,1.32-h*.1-i*.035-(M?.03:0)-n*.006),fly:Math.max(.92,1.75-h*.13-i*.04-n*.008)};}
export class Duel{
 constructor(l,hearts=3){Object.assign(this,{l,...spec(l),t:0,max0:hearts,hearts,shots:[],act:null,actT:-9,hurt:0,falls:0,over:false,ev:[],rest:1.4,id:0,buf:null,seen:0});this.max=this.hp;this.r=rng(l*7919+13);this.next=this.t+this.rest+this.fly;this.q=[];}
 phrase(){const H=HALLS[this.h],r=this.r,v=H.v.slice(),fresh=v[v.length-1],out=[];const n=3+Math.floor(r()*(this.h>2?3:2));for(let k=0;k<n;k++){let c=v[Math.floor(r()*v.length)];if(k===0&&this.seen<3&&this.i<2){c=fresh;}out.push(c);if(this.h&&r()<.3)out.push('gold');}this.seen++;out.push('gold');if(this.half&&r()<.6)out.push('gold');
  return out.map((k,i)=>({k,gap:i===0?this.gap+.75:H.pair&&i%2&&out.length>3?Math.max(.68,this.gap*.8):this.gap,fly:H.odd&&r()<.4?(r()<.5?.86:1.22):1}));}
 press(a){if(this.over||!DUR[a])return;if(this.busy()){this.buf=[a,this.t];return;}this.act=a;this.actT=this.t;this.buf=null;this.ev.push(['act',a]);}
 busy(){return this.act&&this.t-this.actT<DUR[this.act]+(this.act==='hit'?.1:0);}
 on(a){const e=this.t-this.actT;return this.act===a&&e>=(a==='jump'?.04:0)&&e<=DUR[a]-(a==='jump'?.04:0);}
 step(dt){if(this.over)return;this.t+=dt;if(this.act&&!this.busy()){this.act=null;if(this.buf&&this.t-this.buf[1]<.14)this.press(this.buf[0]);}
  if(!this.half&&this.M&&this.hp<=this.max/2){this.half=true;this.gap=Math.max(.7,this.gap*.9);this.fly*=.94;this.ev.push(['half']);}
  while(this.next-this.fly*1.3<this.t+.01){if(!this.q.length)this.q=this.phrase();const s=this.q.shift();this.next+=s.gap;const at=this.next,fly=this.fly*s.fly;this.shots.push({id:++this.id,k:s.k,at,fly,from:at-fly});}
  for(const s of this.shots){if(!s.out&&this.t>=s.from){s.out=1;this.ev.push(['throw',s]);}
   if(s.done)continue;const n=need[s.k];if(this.t<s.at-.02){if(s.k==='gold'&&this.t>=s.at-.13&&this.on('hit'))this.land(s);continue;}
   if(s.k==='gold'){if(this.on('hit'))this.land(s);else if(this.t>s.at+.1){s.done='miss';this.ev.push(['miss',s]);}}
   else if(s.k==='bomb'){if(this.on('hit'))this.ouch(s);else if(this.t>s.at+.06){s.done='clear';this.ev.push(['clear',s]);}}
   else if(this.t>=s.at){if(this.on(n)){s.done='clear';this.ev.push(['clear',s]);}else if(this.t>=s.at+.05)this.ouch(s);}}
  this.shots=this.shots.filter(s=>!s.done||this.t<s.at+.5);}
 land(s){s.done='hit';this.hp--;this.ev.push(['hit',s]);if(this.hp<=0){this.over=true;this.ev.push(['win']);}}
 // out of hearts: he shoves you back, you get your breath and the fight goes on from where it was. There is no losing screen.
 ouch(s){s.done='ouch';this.hurt++;this.hearts--;this.ev.push(['ouch',s]);if(this.hearts<=0){this.falls++;this.hearts=this.max0;this.shots=[];this.q=[];this.next=this.t+2.2+this.fly;this.ev.push(['fall']);}}
 stars(){return this.hurt===0?3:this.falls===0?2:1;}
 // where a throw is on its way, 0 to 1, and how high it is, 0 low to 1 high
 static at(s,t){const u=(t-s.from)/s.fly,e=Math.max(0,Math.min(1,(u-.38)/.22)),q=e*e*(3-2*e);return[u,s.k==='low'?0:s.k==='high'?1:s.k==='drop'?1-q:s.k==='rise'?q:.5];}
}
// a pretend player: skill 0 to 1 is how often they read a throw right and how close to the beat they are
export function bot(d,sk,r=Math.random){for(const s of d.shots){if(s.done||s.plan!==undefined)continue;if(!s.out)continue;const n=need[s.k];s.plan=r()<.45+sk*.55?n:['jump','duck','hit',null][Math.floor(r()*4)];s.when=s.at-(s.plan==='hit'?.1:s.plan==='jump'?.24:.2)+(r()-.5)*(1-sk)*.5;}for(const s of d.shots)if(s.plan&&!s.pressed&&d.t>=s.when){s.pressed=1;d.press(s.plan);}}
