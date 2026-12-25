// One flight, with no drawing. A paper lantern climbs a valley. Steer left and right, hold up to climb faster, hold down to wait.
// Things on the way: ledge (blocks one side), kite (swings), gust (pushes), bird (crosses), rain (a cloud that dims you underneath), wheel (turns). A new one comes with each place.
export const PLACES=[{n:'River Town',v:['ledge','kite'],say:'Steer round the branches. The kites swing, so wait for them.'},{n:'Bamboo Valley',v:['ledge','kite','gust'],say:'The wind has a mind of its own here. Lean against it.'},{n:'The Gull Cliffs',v:['ledge','kite','gust','bird'],say:'Gulls cross all day long. Hold down to wait for a gap.'},{n:'Rain Pass',v:['ledge','kite','gust','bird','rain'],say:'Rain puts lights out. Go round the clouds.'},{n:'The High Sky',v:['ledge','kite','gust','bird','rain','wheel'],say:'Old brass wheels turn up here. Go through with the turn.'}];
export const FLIGHTS=30,W=4.7,R=.52,place=l=>l<FLIGHTS?Math.floor(l/6):4;
const rng=n=>()=>{n|=0;n=n+0x6D2B79F5|0;let t=Math.imul(n^n>>>15,1|n);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296;};
export function build(l){const p=place(l),i=l<FLIGHTS?l%6:5,x=l-FLIGHTS,r=rng(l*991+(l===28?19:7)),V=PLACES[p].v,n=l<FLIGHTS?9+p*2+i:26+Math.min(20,x*2),gap=Math.max(4.75,7.3-p*.45-i*.12),wide=Math.max(3.1,4.6-p*.22-i*.07),ob=[],fl=[];let y=9,side=r()<.5?-1:1,gx=0;
 for(let k=0;k<n;k++){let t=V[Math.floor(r()*V.length)];if(k<2&&i<2)t=V[V.length-1];if(k===2)t='ledge';let mid=0;
  if(t==='ledge'){side=r()<.75?-side:side;const edge=side*(wide-W);ob.push({t,y,s:side,edge,th:.42});mid=-side*(W-wide/2);}
  else if(t==='kite'){const a=1.5+r()*1.4;ob.push({t,y,x:(r()-.5)*1.4,a,w:1.1+r()*.5+p*.08,ph:r()*6,r:.62});mid=(r()<.5?-1:1)*3.2;}
  else if(t==='gust'){const d=r()<.5?-1:1;ob.push({t,y0:y-2.2,y1:y+2.2,y,f:d*(5.5+p*.7)});mid=-d*1.4;}
  else if(t==='bird'){ob.push({t,y,per:4.6-r()*.7-p*.12,ph:r()*5,d:r()<.5?-1:1,r:.5});mid=(r()-.5)*4;}
  else if(t==='rain'){const c=(r()-.5)*5;ob.push({t,y:y+1.6,x:c,w:1.75,h:4.2});mid=c>0?c-3.6:c+3.6;}
  else if(t==='wheel'){ob.push({t,y,x:(r()-.5)*1.6,R:2.1,w:(r()<.5?-1:1)*(.75+r()*.25),ph:r()*6});mid=(r()<.5?-1:1)*3.9;}
  mid=Math.max(-W+.9,Math.min(W-.9,mid));const c=2+(r()<.4);for(let q=0;q<c;q++)fl.push({x:gx+(mid-gx)*((q+1)/c),y:y-gap/2+q*gap*.42/c+.6});gx=mid;y+=gap+(t==='rain'?1.4:0)+(t==='wheel'?1:0);}
 return{l,p,i,ob,fl,top:y+3,posts:[0,Math.round(y/3),Math.round(y*2/3)]};}
export class Flight{
 constructor(l){Object.assign(this,build(l),{x:0,y:0,vx:0,vy:0,t:0,light:3,bumps:0,falls:0,got:0,safe:1.5,post:0,over:false,ev:[]});}
 // does something touch a lantern at x,y at time t
 hit(x,y,t,o){if(o.t==='ledge'){if(Math.abs(y-o.y)>o.th+R*.8)return false;return o.s<0?x<o.edge+R*.75:x>o.edge-R*.75;}if(o.t==='kite'){const q=this.kx(o,t);return Math.hypot(x-q,y-o.y)<o.r+R*.8;}if(o.t==='bird'){const q=this.bx(o,t);return Math.abs(q)<W+2&&Math.hypot(x-q,y-o.y)<o.r+R*.75;}
  if(o.t==='wheel'){const a=o.ph+o.w*t,dx=x-o.x,dy=y-o.y,c=Math.cos(a),s=Math.sin(a),u=Math.abs(dx*c+dy*s),v=Math.abs(-dx*s+dy*c);return u<o.R+.1&&v<.2+R*.75||Math.hypot(dx,dy)<.35+R*.8;}return false;}
 kx(o,t){return o.x+o.a*Math.sin(o.w*t+o.ph);}bx(o,t){const u=((t+o.ph)%o.per)/o.per;return o.d*(u*(2*W+7)-W-3.5);}
 wet(x,y,o){return o.t==='rain'&&Math.abs(x-o.x)<o.w&&y<o.y&&y>o.y-o.h;}
 move(q,dt,ix,iy){let ax=ix*15,ty=iy>0?4.3:iy<0?.35:2.15;for(const o of this.ob)if(o.t==='gust'&&q.y>o.y0&&q.y<o.y1)ax+=o.f;for(const o of this.ob)if(this.wet(q.x,q.y,o))ty-=.9;q.vx+=(ax-q.vx*2.9)*dt;q.vy+=(ty-q.vy)*Math.min(1,dt*3.2);q.x+=q.vx*dt;q.y+=q.vy*dt;if(q.x<-W+R){q.x=-W+R;q.vx=Math.abs(q.vx)*.3;}if(q.x>W-R){q.x=W-R;q.vx=-Math.abs(q.vx)*.3;}}
 step(dt,ix,iy){if(this.over)return;this.t+=dt;this.safe-=dt;this.move(this,dt,Math.max(-1,Math.min(1,ix)),iy);
  for(const f of this.fl)if(!f.got&&Math.hypot(f.x-this.x,f.y-this.y)<1.05){f.got=1;this.got++;this.ev.push(['fly',f]);}
  for(let k=2;k>this.post;k--)if(this.y>=this.posts[k]){this.post=k;this.light=3;this.ev.push(['post',k]);}
  let wet=0;for(const o of this.ob){if(this.wet(this.x,this.y,o))wet=1;if(this.safe<=0&&Math.abs((o.y??0)-this.y)<4&&this.hit(this.x,this.y,this.t,o))return this.bump(o);}
  this.soak=wet?(this.soak||0)+dt:Math.max(0,(this.soak||0)-dt*2);if(this.soak>.85&&this.safe<=0){this.soak=0;return this.bump({t:'rain',x:this.x});}
  if(this.y>=this.top){this.over=true;this.ev.push(['top']);}}
 bump(o){this.light--;this.bumps++;this.safe=1.5;this.vx=(this.x>=(o.t==='ledge'?o.edge:o.x??0)?1:-1)*4.2;this.vy=o.t==='rain'?1:-1.6;this.ev.push(['bump',o.t]);if(this.light<=0){this.falls++;this.light=3;this.y=this.posts[this.post];this.x=0;this.vx=this.vy=0;this.safe=2.2;this.ev.push(['fall']);}}
 stars(){return 1+(this.bumps===0?1:0)+(this.got>=this.fl.length*.8?1:0);}
}
// a pretend player: tries a few ideas in its head and does the best one. Lower skill looks less far ahead and slips more
export function pilot(f,sk,m,r){m.n=(m.n||0)-1;if(m.n>0)return m.a||[0,0];m.n=sk>.9?5:sk>.6?10:18;if(r()>.55+sk*.45){m.a=[[-1,0,1][Math.floor(r()*3)],r()<.5?1:0];return m.a;}const H=sk>.9?1.9:sk>.6?1.5:1;let B=null;
 for(const[a,b,tw]of[[0,0,9],[-1,0,9],[1,0,9],[0,1,9],[-1,1,9],[1,1,9],[0,-1,9],[-1,-1,9],[1,-1,9],[-1,0,.3],[1,0,.3],[-1,1,.3],[1,1,.3],[-1,0,.6],[1,0,.6],[-1,-1,.5],[1,-1,.5]]){const q={x:f.x,y:f.y,vx:f.vx,vy:f.vy};let sc=0,t=f.t,s=f.safe,wt=0;for(let k=0;k<H*20;k++){const on=k*.05<tw;f.move(q,.05,on?a:0,b);t+=.05;s-=.05;let d=0;for(const o of f.ob){if(Math.abs(o.y-q.y)<4){if(f.hit(q.x,q.y,t,o))d=1;if(f.wet(q.x,q.y,o))wt+=.05;}}if(d){sc-=(s>0?3:60)-k*.5;if(s<=0)break;}for(const z of f.fl)if(!z.got&&Math.hypot(z.x-q.x,z.y-q.y)<1)sc+=.35;}sc+=(q.y-f.y)*1.1-wt*22-Math.abs(q.x)*.12;if(!B||sc>B[0])B=[sc,[a,b]];}m.a=B[1];return m.a;}
