// Ring Out: the physics. No drawing in here, so it can be tested on its own.
// Units are metres, kilograms and seconds. Collisions use real impulse equations.
export const HEROES = {
  zip:    { name:'Zip',    m:3.2, r:.78, F:70,  dash:14,  e:.86 },
  tonk:   { name:'Tonk',   m:8,   r:1.05,F:106, dash:8.6, e:.62 },
  pogo:   { name:'Pogo',   m:4.4, r:.88, F:80,  dash:11,  e:1.05 },
  grudge: { name:'Grudge', m:5,   r:.94, F:88,  dash:10.6,e:.8 },
};
export const LEVELS = {
  easy:   { react:.5,  aim:.5,  dash:.35, brace:0,   power:.3, push:.72 },
  normal: { react:.34, aim:.3,  dash:.7,  brace:.3,  power:.7, push:.9 },
  hard:   { react:.16, aim:.1,  dash:1,   brace:.75, power:1,  push:1 },
};
export const RADII = [9, 7.2, 5.4];           // the ring gets smaller
export const SHRINK = [14, 28];               // seconds
export const PEGS = [0,1,2].map(i=>{const a=i*Math.PI*2/3+Math.PI/6;return{x:Math.cos(a)*3.7,z:Math.sin(a)*3.7,r:.55};});
const G=22, len=Math.hypot, clamp=(v,a,b)=>v<a?a:v>b?b:v;

export function makeBall(kind,x,z){const h=HEROES[kind];return{kind,h,x,y:0,z,vx:0,vy:0,vz:0,r:h.r,ix:0,iz:0,fx:x>0?-1:1,fz:0,
  wantDash:false,wantBrace:false,wantPower:false,dashCd:0,dashT:0,stun:0,brace:0,braceT:0,meter:1,charge:0,buff:0,slam:0,pull:0,out:false,air:false,bestHit:0};}

export class Sim{
  constructor(hero,level='normal',rng=Math.random){this.hero=hero;this.level=LEVELS[level];this.rng=rng;this.wins=[0,0];this.round=0;this.newRound();}
  newRound(){this.round++;this.t=0;this.stage=0;this.R=RADII[0];this.over=false;const c=this.balls?this.balls.map(b=>b.charge):[0,0];
    this.balls=[makeBall(this.hero,-5.6,0),makeBall('grudge',5.6,0)];this.balls.forEach((b,i)=>b.charge=c[i]);this.events=[];this.ai={next:0,x:0,z:0};}
  mass(b){return b.h.m*(b.brace?3:1);}
  emit(type,o={}){this.events.push({type,...o});}

  step(dt){
    this.t+=dt;
    while(this.stage<2&&this.t>SHRINK[this.stage]){this.stage++;this.R=RADII[this.stage];this.emit('shrink',{stage:this.stage});}
    this.balls.forEach((b,i)=>this.drive(b,this.balls[1-i],dt,i));
    this.collide();
    for(const b of this.balls)if(!b.out&&b.y<-7){b.out=true;this.emit('out',{who:this.balls.indexOf(b)});}
    if(!this.over){const o=this.balls.map(b=>b.out);if(o[0]||o[1]){this.over=true;const w=o[0]?(o[1]?-1:1):0;if(w>=0)this.wins[w]++;this.emit('round',{winner:w});}}
  }

  drive(b,foe,dt,i){
    for(const k of['dashCd','dashT','stun','buff','pull'])b[k]=Math.max(0,b[k]-dt);
    b.charge=Math.min(1,b.charge+dt*.028);
    const on=!b.air&&len(b.x,b.z)<this.R+.12;
    if(!on&&!b.air){b.air=true;if(!b.slam)this.emit('edge',{who:i});}
    const il=len(b.ix,b.iz);let ix=b.ix,iz=b.iz;if(il>1){ix/=il;iz/=il;}
    if(il>.15){b.fx=ix/Math.min(1,il||1);b.fz=iz/Math.min(1,il||1);const n=len(b.fx,b.fz)||1;b.fx/=n;b.fz/=n;}
    // brace: three times heavier while it lasts
    const can=b.wantBrace&&b.meter>.02&&!b.air&&b.stun<=0;
    if(can){if(!b.brace){b.braceT=0;this.emit('brace',{who:i});}b.brace=1;b.braceT+=dt;b.meter=Math.max(0,b.meter-dt/1.3);}else{b.brace=0;b.meter=Math.min(1,b.meter+dt*.32);}
    if(b.wantDash&&b.dashCd<=0&&!b.air&&!b.brace&&b.stun<=0){b.dashCd=1.25;b.dashT=.32;b.vx=b.vx*.35+b.fx*b.h.dash;b.vz=b.vz*.35+b.fz*b.h.dash;this.emit('dash',{who:i});}
    b.wantDash=false;
    if(b.wantPower&&b.charge>=1&&!b.air&&b.stun<=0){b.charge=0;this.power(b,foe,i);}
    b.wantPower=false;
    if(b.pull>0&&!foe.air){const dx=b.x-foe.x,dz=b.z-foe.z,d=Math.max(1.4,len(dx,dz)),F=300/(d+1)/this.mass(foe);foe.vx+=dx/d*F*dt;foe.vz+=dz/d*F*dt;}
    // F = ma, minus rolling drag
    const push=(b.stun>0||b.brace)?0:(b.air?.25:1)*(b.buff>0&&b.kind==='zip'?1.5:1);
    const a=b.h.F*push/b.h.m;b.vx+=ix*a*dt;b.vz+=iz*a*dt;
    const k=b.air?.15:b.brace?6:b.stun>0?1.25:b.dashT>0?.7:2.5;const q=Math.exp(-k*dt);b.vx*=q;b.vz*=q;
    b.x+=b.vx*dt;b.z+=b.vz*dt;
    if(b.air){b.vy-=G*dt;b.y+=b.vy*dt;
      if(b.y<=0&&b.vy<0&&b.y>-.8&&len(b.x,b.z)<this.R+.12){b.y=0;b.air=false;b.vy=0;if(b.slam){b.slam=0;this.shock(b,foe,i);}else this.emit('land',{who:i});}}
    if(!b.air)for(const p of PEGS){const dx=b.x-p.x,dz=b.z-p.z,d=len(dx,dz),mn=b.r+p.r;if(d<mn){const nx=dx/(d||1),nz=dz/(d||1),vn=b.vx*nx+b.vz*nz;b.x=p.x+nx*mn;b.z=p.z+nz*mn;
      if(vn<0){const out=Math.max(5,-vn*1.12);b.vx+=(out-vn)*nx;b.vz+=(out-vn)*nz;this.emit('peg',{who:i,peg:PEGS.indexOf(p),v:-vn});}}}
  }

  power(b,foe,i){this.emit('power',{who:i,kind:b.kind});
    if(b.kind==='zip'){b.buff=3.2;b.dashCd=0;const dx=foe.x-b.x,dz=foe.z-b.z,d=len(dx,dz)||1;b.fx=dx/d;b.fz=dz/d;b.vx=b.fx*24;b.vz=b.fz*24;b.dashT=.4;}
    if(b.kind==='tonk'){b.air=true;b.vy=11;b.slam=1;}
    if(b.kind==='pogo')b.buff=4.5;
    if(b.kind==='grudge')b.pull=1.5;}
  shock(b,foe,i){this.emit('shock',{who:i});if(foe.air)return;const dx=foe.x-b.x,dz=foe.z-b.z,d=Math.max(.8,len(dx,dz));if(d>7.5)return;
    const J=95/(1+d*.32)/this.mass(foe)*1.0;foe.vx+=dx/d*J;foe.vz+=dz/d*J;foe.stun=.55;}

  collide(){const[a,b]=this.balls,dx=b.x-a.x,dy=b.y-a.y,dz=b.z-a.z,d=Math.hypot(dx,dy,dz),mn=a.r+b.r;if(d>=mn||a.y<-1||b.y<-1)return;
    const nl=len(dx,dz)||1,nx=dx/nl,nz=dz/nl,ma=this.mass(a),mb=this.mass(b),over=mn-d;
    a.x-=nx*over*mb/(ma+mb);a.z-=nz*over*mb/(ma+mb);b.x+=nx*over*ma/(ma+mb);b.z+=nz*over*ma/(ma+mb);
    const va=a.vx*nx+a.vz*nz,vb=b.vx*nx+b.vz*nz,vr=vb-va;if(vr>=0)return;
    const e=(a.h.e+b.h.e)/2,J=-(1+e)*vr/(1/ma+1/mb);           // the impulse equation
    let ja=J,jb=J;                                               // Pogo's Spring Shell sends the hit back
    if(a.kind==='pogo'&&a.buff>0){jb*=1.9;ja*=.35;}
    a.vx-=ja/ma*nx;a.vz-=ja/ma*nz;b.vx+=jb/mb*nx;b.vz+=jb/mb*nz;
    const hitter=va>-vb?0:1,sp=-vr;
    if(sp>4){for(const[q,o]of[[a,b],[b,a]]){const perfect=q.brace&&q.braceT<.2;if(perfect){o.stun=.8;this.emit('perfect',{who:this.balls.indexOf(q)});}else if(!q.brace&&this.balls[hitter]!==q)q.stun=Math.min(.6,sp*.03);}
      this.balls[hitter].charge=Math.min(1,this.balls[hitter].charge+sp*.016);this.balls[1-hitter].charge=Math.min(1,this.balls[1-hitter].charge+sp*.011);}
    this.balls[hitter].bestHit=Math.max(this.balls[hitter].bestHit,J);
    this.emit('hit',{x:(a.x+b.x)/2,y:(a.y+b.y)/2,z:(a.z+b.z)/2,v:sp,J,hitter});}

  // The computer player. It only presses the same buttons you have.
  think(dt,i=1,L=this.level){const me=this.balls[i],foe=this.balls[1-i],s=this['ai'+i]??={next:0,x:0,z:0,br:0};s.next-=dt;s.br-=dt;me.wantBrace=s.br>0;
    if(s.next<=0){s.next=L.react*(.7+this.rng()*.6);
      const dx=foe.x-me.x,dz=foe.z-me.z,d=len(dx,dz)||1,lead=Math.min(.5,d/14);
      let tx=foe.x+foe.vx*lead,tz=foe.z+foe.vz*lead;
      // get to the inside, so the hit goes outward
      const fr=len(foe.x,foe.z);if(d>3&&fr>1){tx-=foe.x/fr*1.2;tz-=foe.z/fr*1.2;}
      let ax=tx-me.x,az=tz-me.z,al=len(ax,az)||1;ax/=al;az/=al;
      const mr=len(me.x,me.z),danger=clamp((mr-this.R*.6)/(this.R*.3),0,1.6);if(mr>.1){ax-=me.x/mr*danger;az-=me.z/mr*danger;}
      const err=(this.rng()-.5)*2*L.aim,c=Math.cos(err),n=Math.sin(err);s.x=(ax*c-az*n)*L.push;s.z=(ax*n+az*c)*L.push;
      const sl=len(s.x,s.z)||1,al2=(s.x*dx+s.z*dz)/(sl*d),safe=mr<this.R*.62||(me.x*dx+me.z*dz)<0;
      if(d<5.2&&al2>.82&&safe&&this.rng()<L.dash)me.wantDash=true;
      if(me.charge>=1&&d<5.5&&this.rng()<L.power)me.wantPower=true;
      const inc=-(foe.vx*dx+foe.vz*dz)/d;if(inc>8&&d<4.2&&this.rng()<L.brace)s.br=.42;}
    if(!foe.air){me.ix=s.x;me.iz=s.z;}else{const r=len(me.x,me.z)||1;me.ix=-me.x/r*Math.min(1,r/2);me.iz=-me.z/r*Math.min(1,r/2);}}
}
