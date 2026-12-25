import {CFG} from './course.js';
const {sin,cos,abs,min,max,sqrt,hypot,PI,floor}=Math;
export const BR=.45, H=1/120;
// a game can change what you are part way (forms): the numbers come from the form you are in
export const F=b=>CFG.forms?CFG.forms[b.fm||0]:CFG;
export const formAt=k=>{let f=0;if(CFG.forms)CFG.forms.forEach((q,i)=>{if(k>=q.at)f=i;});return f;};
export const gravityAt=(y,b)=>{if(CFG.forms&&b)return F(b).g;const h=CFG.halfG;return h==null||y<h?CFG.g:y<h+2?CFG.g*(1-(y-h)*.25):CFG.g/2;};
export const jumpV=(g,b)=>(b?F(b).jump:CFG.jump)*sqrt(g/20)*(g<20?1.06:1);
export const windAt=t=>CFG.wind?CFG.wind*sin(t*2*PI/7)*(.6+.4*sin(t*1.3)):0;

// ---- shapes: a triangle list plus a small grid so only nearby triangles are tested ----
export class Shape{constructor(pos,idx,size){this.size=size;const n=idx.length/3;this.t=new Float32Array(n*9);for(let i=0;i<idx.length;i++)for(let k=0;k<3;k++)this.t[i*3+k]=pos[idx[i]*3+k]*size;
  let b=[1e9,1e9,1e9,-1e9,-1e9,-1e9];for(let i=0;i<this.t.length;i++){b[i%3]=min(b[i%3],this.t[i]);b[3+i%3]=max(b[3+i%3],this.t[i]);}this.b=b;this.rad=hypot(max(abs(b[0]),abs(b[3])),max(abs(b[2]),abs(b[5])));
  this.g=max(.25,max(b[3]-b[0],b[5]-b[2])/12);this.nx=floor((b[3]-b[0])/this.g)+1;this.nz=floor((b[5]-b[2])/this.g)+1;this.c=Array.from({length:this.nx*this.nz},()=>[]);
  for(let i=0;i<n;i++){const o=i*9,T=this.t,x0=min(T[o],T[o+3],T[o+6]),x1=max(T[o],T[o+3],T[o+6]),z0=min(T[o+2],T[o+5],T[o+8]),z1=max(T[o+2],T[o+5],T[o+8]);for(let a=floor((x0-b[0])/this.g);a<=floor((x1-b[0])/this.g);a++)for(let c=floor((z0-b[2])/this.g);c<=floor((z1-b[2])/this.g);c++)this.c[min(a,this.nx-1)+min(c,this.nz-1)*this.nx].push(i);}
  this.seen=new Int32Array(n);this.stamp=0;}
  // nearest surface point to p within r. out: [x,y,z,dist]
  near(x,y,z,r,out){const b=this.b;if(x<b[0]-r||x>b[3]+r||y<b[1]-r||y>b[4]+r||z<b[2]-r||z>b[5]+r)return false;const g=this.g,a0=max(0,floor((x-r-b[0])/g)),a1=min(this.nx-1,floor((x+r-b[0])/g)),c0=max(0,floor((z-r-b[2])/g)),c1=min(this.nz-1,floor((z+r-b[2])/g));let best=r*r,hit=false;const T=this.t;this.stamp++;
    for(let c=c0;c<=c1;c++)for(let a=a0;a<=a1;a++)for(const i of this.c[a+c*this.nx]){if(this.seen[i]===this.stamp)continue;this.seen[i]=this.stamp;const o=i*9;if(min(T[o+1],T[o+4],T[o+7])>y+r||max(T[o+1],T[o+4],T[o+7])<y-r)continue;closest(x,y,z,T,o);const d=(Q[0]-x)**2+(Q[1]-y)**2+(Q[2]-z)**2;if(d<best){best=d;hit=true;out[0]=Q[0];out[1]=Q[1];out[2]=Q[2];}}
    out[3]=sqrt(best);return hit;}
  // height the marble's lowest point rests at when dropped on (x,z)
  rest(x=0,z=0){const o=[0,0,0,0];let y=this.b[4]+BR+.02;for(let i=0;i<4000&&y>this.b[1];i++){if(this.near(x,y,z,BR,o))return y-BR;y-=.01;}return null;}
}
const Q=[0,0,0];
function closest(px,py,pz,T,o){const ax=T[o],ay=T[o+1],az=T[o+2],abx=T[o+3]-ax,aby=T[o+4]-ay,abz=T[o+5]-az,acx=T[o+6]-ax,acy=T[o+7]-ay,acz=T[o+8]-az,apx=px-ax,apy=py-ay,apz=pz-az;
  const d1=abx*apx+aby*apy+abz*apz,d2=acx*apx+acy*apy+acz*apz;const S=(v,w)=>{Q[0]=ax+abx*v+acx*w;Q[1]=ay+aby*v+acy*w;Q[2]=az+abz*v+acz*w;};if(d1<=0&&d2<=0)return S(0,0);
  const bx=apx-abx,by=apy-aby,bz=apz-abz,d3=abx*bx+aby*by+abz*bz,d4=acx*bx+acy*by+acz*bz;if(d3>=0&&d4<=d3)return S(1,0);const vc=d1*d4-d3*d2;if(vc<=0&&d1>=0&&d3<=0)return S(d1/(d1-d3),0);
  const cx=apx-acx,cy=apy-acy,cz=apz-acz,d5=abx*cx+aby*cy+abz*cz,d6=acx*cx+acy*cy+acz*cz;if(d6>=0&&d5<=d6)return S(0,1);const vb=d5*d2-d1*d6;if(vb<=0&&d2>=0&&d6<=0)return S(0,d2/(d2-d6));
  const va=d3*d6-d5*d4;if(va<=0&&d4-d3>=0&&d5-d6>=0){const w=(d4-d3)/((d4-d3)+(d5-d6));return S(1-w,w);}const q=1/(va+vb+vc);S(vb*q,vc*q);}

// a plain drum or box with the same footprint, for models whose tops are lumpy
const slabs={};function slab(m,kind,size){const b=m.b,f=.93,ys=[[0,0],[.24,0],[-.24,0],[0,.24],[0,-.24]].map(q=>m.rest(q[0]*(b[3]-b[0]),q[1]*(b[5]-b[2]))).filter(v=>v!==null).sort((x,y)=>x-y),top=kind==='cyl'||kind==='box'?ys[ys.length>>1]:kind*size,P=[],I=[],n=kind==='box'?4:18;
  for(const y of[0,top])for(let i=0;i<n;i++){const a=(i+(n===4?.5:0))/n*2*PI,r=n===4?1.414:1;P.push(cos(a)*r*f*(b[3]-b[0])/2,y,sin(a)*r*f*(b[5]-b[2])/2);}P.push(0,top,0,0,0,0);for(let i=0;i<n;i++){const j=(i+1)%n;I.push(i,j,n+i,j,n+j,n+i,n+i,n+j,2*n,i,j,2*n+1);}return new Shape(P,I,1);}
// ---- the world ----
export class World{
  constructor(index,bin,cache={}){this.index=index;const tower=CFG.layout==='tower',RADIUS=CFG.radius;let px=0,pz=0,pa=0,ps=0;const shape=(n,s)=>cache[n+s]??=new Shape(new Float32Array(bin,index[n].p,index[n].nv*3),new Uint16Array(bin,index[n].i,index[n].ni),s);
    this.obj=[];this.route=[];let s=0,y=0;const add=o=>{o.id=this.obj.length;o.trig=-1;this.obj.push(o);return o;};
    CFG.pieces.forEach(([n,size,gap,rise,o={}],k)=>{const m=index[n];let yaw=o.yaw??(m.w>m.d*1.2?PI/2:0);const L=(yaw?m.w:m.d)*size;s+=k?gap+L/2:0;y+=rise;const sh=o.col?slab(shape(n,size),o.col,size):shape(n,size),rest=sh.rest()??sh.b[4];let a=s/RADIUS;if(!tower){a=CFG.bend?CFG.bend*sin(s/CFG.wave):0;const am=(a+pa)/2,ds=s-ps;px+=-sin(am)*ds;pz+=cos(am)*ds;pa=a;ps=s;}
      const p=add({n,size,sh,a,yaw:-a+yaw,x:tower?cos(a)*RADIUS:px,z:tower?sin(a)*RADIUS:pz,m:tower?y:s,y:y-rest,top:y,rest,L,W:(yaw?m.d:m.w)*size,o,k,route:1});this.route.push(p);
      if(o.sw){const sm=index[o.sw],len=o.swl?o.swl:o.sw==='lamproundfloor'?4.6:o.sw==='rollingpin'?3.5:3.4;const up=o.sw==='lamproundfloor';const ss=shape(o.sw,up?len/sm.h:len);add({n:o.sw,size:up?len/sm.h:len,sh:ss,a,yaw:0,x:p.x,z:p.z,y:y+(up?.42:.12),o:{spin:o.sws},hang:up,sweep:1,L:len});}
      s+=L/2;});
    this.top=y;this.tower=tower;this.len=tower?y:s;this.cell=new Map();for(const o of this.obj){o.R=o.sh.rad*(o.hang?6:1)+(o.o.slide?.[0]||0)+BR+.1;if(o.hang)o.R=o.L+1;o.y0=o.y-(o.o.bob?.[0]||0)-1.6;o.y1=o.y+o.sh.b[4]*(o.hang?.3:1)+(o.o.bob?.[0]||0)+1.6;o.T=[];}
    // by height, so a marble only looks at what is near it
    for(const o of this.obj)for(let c=floor(o.y0/2);c<=floor(o.y1/2);c++)(this.cell.get(c)||this.cell.set(c,[]).get(c)).push(o);}
  // which way the course runs where the marble is, and how far along it is
  ang(b){if(this.tower)return Math.atan2(b.z,b.x);const r=this.route,k=min(b.lk||0,r.length-1),n=r[min(k+1,r.length-1)],o=r[k],f=max(0,min(1,((b.x-o.x)*-sin(o.a)+(b.z-o.z)*cos(o.a))/6));return o.a+(n.a-o.a)*f;}
  dist(b){if(this.tower)return max(0,b.y-BR);const o=this.route[min(b.lk||0,this.route.length-1)];return max(0,o.m+max(-o.L,min(o.L/2+6,(b.x-o.x)*-sin(o.a)+(b.z-o.z)*cos(o.a))));}
  lost(b){return !this.tower&&b.y<this.route[min(b.lk||0,this.route.length-1)].top-9;}
  // where an object is at time t (everything moves on a clock, so any moment can be replayed)
  pose(o,t,trig,out){const q=o.o;let x=o.x,y=o.y,z=o.z,yaw=o.yaw,rk=0;if(q.spin)yaw+=q.spin*t;if(q.bob)y+=q.bob[0]*sin(t*2*PI/q.bob[1]+o.id);if(q.slide){const d=q.slide[0]*sin(t*2*PI/q.slide[1]+o.id);x+=cos(o.a)*d;z+=sin(o.a)*d;}if(q.rock)rk=q.rock[0]*sin(t*2*PI/q.rock[1]+o.id);
    if(q.fall&&trig>=0){const d=t-trig,w=q.fall===1?.75:q.fall*.75;if(d>0&&d<w)x+=sin(d*70)*.04;else if(d>=w&&d<w+3.2)y-=11*(d-w)**2;}
    out[0]=x;out[1]=y;out[2]=z;out[3]=yaw;out[4]=rk;return out;}
  gone(o,t,trig){return o.o.fall&&trig>=0&&t-trig>3.2&&t-trig<4.6;}
}
const HP=[0,0,0,0,0],A=[0,0,0,0,0],B=[0,0,0,0,0],N=[0,0,0,0];
export const newBall=(x,y,z)=>({x,y,z,vx:0,vy:0,vz:0,on:null,air:0,nx:0,ny:1,nz:0,ix:0,iz:0,jump:0,hold:0,best:0,trig:{},ev:[],svx:0,svy:0,svz:0,coy:0,lk:0});

export function step(w,b,t,h=H){
  const g=gravityAt(b.y,b),U=F(b);b.vy-=g*h;b.jump=max(0,b.jump-h);b.coy=max(0,b.coy-h);
  if(CFG.run&&!b.idle){const a=w.ang(b),fx=-sin(a),fz=cos(a),s=max(-1,min(1,b.ix*cos(a)+b.iz*sin(a)));b.ix=fx*.9+cos(a)*s*.45;b.iz=fz*.9+sin(a)*s*.45;}
  const il=hypot(b.ix,b.iz),ix=il>1?b.ix/il:b.ix,iz=il>1?b.iz/il:b.iz;
  if(b.on){const rx=b.vx-b.svx,rz=b.vz-b.svz;                                  // rolling: grip works against the surface you are on
    if(b.dsh>0)b.dsh-=h;const G=b.brk?2.6:b.dsh>0?.12:U.grip??1,k=il>.1?1.2*G:6.5*G,q=1-k*h;b.vx=b.svx+rx*q;b.vz=b.svz+rz*q;const sp=rx*ix+rz*iz,A=il>.1&&!b.brk&&sp<U.speed*il?34*(.35+.65*G):0;b.vx+=ix*A*h;b.vz+=iz*A*h;}
  else{const sp=b.vx*ix+b.vz*iz;if(sp<U.speed*.95){b.vx+=ix*(U.air??15)*h;b.vz+=iz*(U.air??15)*h;}if(b.brk){const q=1-3.2*h;b.vx*=q;b.vz*=q;}}
  if(CFG.wind){const W=windAt(t)*(b.on?.45:1)*(b.brk?.12:1),a=w.ang(b);b.vx+=cos(a)*W*h;b.vz+=sin(a)*W*h;}
  // a helping hand: a jump that would only just miss gets nudged on to the edge. It never carries you, and a jump that is well off still falls
  if(!b.on&&!w.nohelp&&!b.brk&&b.coy<=0&&b.vy<2&&w.route.length){let B0=null,bm=1.1,br=1;for(let k=max(0,(b.lk||0));k<=min(w.route.length-1,(b.lk||0)+2);k++){const o=w.route[k],tr=b.trig[o.id]??-1;if(w.gone(o,t,tr))continue;const dy=b.y-BR-o.top,d=b.vy*b.vy+2*g*dy;if(dy<-.15||d<0)continue;const T=(b.vy+sqrt(d))/g;if(T<.03||T>.85)continue;w.pose(o,t+T,tr,HP);
    const X=HP[0]-(b.x+b.vx*T),Z=HP[2]-(b.z+b.vz*T),al=-X*sin(o.a)+Z*cos(o.a),ac=X*cos(o.a)+Z*sin(o.a),el=max(.2,o.L*.42),ew=max(.2,o.W*.42),q=hypot(al/el,ac/ew);if(q<=1){B0=null;break;}if(k===(b.lk||0)&&b.ix*X+b.iz*Z<-.02)continue;const m=hypot(X,Z)*(1-1/q);if(m<bm){bm=m;br=T;B0=[X,Z];}}
    if(B0){const l=hypot(B0[0],B0[1])||1,A1=min(13,2.2*bm/(br*br)+1);b.vx+=B0[0]/l*A1*h;b.vz+=B0[1]/l*A1*h;}}
  if(CFG.auto&&b.on)b.jump=.1;
  if(b.jump>0&&b.coy>0){b.vy=jumpV(g,b)+max(0,b.svy)*.5;b.jump=0;b.coy=0;b.on=null;b.air=.12;b.ev.push(['jump']);b.cut=1;}
  if(b.cut&&!b.hold&&g>=12&&b.vy>4.5*sqrt(g/20)){b.vy-=26*h;}
  if(b.vy<=0)b.cut=0;b.vy=min(18,max(b.vy,-27));b.air=max(0,b.air-h);
  b.x+=b.vx*h;b.y+=b.vy*h;b.z+=b.vz*h;let ground=null;
  for(let pass=0;pass<3;pass++){let any=false;const list=w.cell.get(floor(b.y/2));if(list)for(const o of list){const dx=b.x-o.x,dz=b.z-o.z;if(dx*dx+dz*dz>o.R*o.R)continue;const tr=b.trig[o.id]??-1;if(w.gone(o,t,tr))continue;w.pose(o,t,tr,A);
      // into the object's own space
      let lx=b.x-A[0],ly=b.y-A[1],lz=b.z-A[2];const c=cos(A[3]),s=sin(A[3]);let X=c*lx-s*lz,Z=s*lx+c*lz,Y=ly;const rc=cos(A[4]),rs=sin(A[4]);if(A[4]){const y2=rc*Y+rs*X;X=rc*X-rs*Y;Y=y2;}
      if(o.hang){const y2=Z+0;Z=-Y;Y=y2+o.L/2;}                                 // a standing model used lying down
      if(!o.sh.near(X,Y,Z,BR,N))continue;let nx=X-N[0],ny=Y-N[1],nz=Z-N[2],d=N[3];if(d<1e-6){nx=0;ny=1;nz=0;d=1;}nx/=d;ny/=d;nz/=d;if(N[3]<1e-6)d=0;
      if(o.hang){const z2=ny;ny=-nz;nz=z2;}if(A[4]){const x2=rc*nx+rs*ny;ny=rc*ny-rs*nx;nx=x2;}const wx=c*nx+s*nz,wz=-s*nx+c*nz;const pen=BR-d;b.x+=wx*pen;b.y+=ny*pen;b.z+=wz*pen;any=true;
      // speed of the surface where we touch it
      let sx=0,sy=0,sz=0;if(o.o.spin||o.o.bob||o.o.slide||o.o.rock||tr>=0){w.pose(o,t-h,tr,B);sx=(A[0]-B[0])/h;sy=(A[1]-B[1])/h;sz=(A[2]-B[2])/h;const om=(A[3]-B[3])/h,ox=b.x-A[0],oz=b.z-A[2];sx+=om*oz;sz-=om*ox;if(o.o.rock){const wr=(A[4]-B[4])/h;sy-=wr*(c*ox-s*oz);}}
      const cap=v=>v>12?12:v<-12?-12:v;sx=cap(sx);sy=cap(sy);sz=cap(sz);const rx=b.vx-sx,ry=b.vy-sy,rz=b.vz-sz,vn=rx*wx+ry*ny+rz*wz;if(vn<0){const e=o.sweep?.9:-vn>3.5&&!CFG.run?.2:0;b.vx-=(1+e)*vn*wx;b.vy-=(1+e)*vn*ny;b.vz-=(1+e)*vn*wz;if(vn<-2.2)b.ev.push([o.sweep?'smack':'hit',-vn,o.id]);}
      if(o.sweep&&ny>.8&&b.vy<1&&!ground){ground=o;b.svx=sx;b.svy=0;b.svz=sz;b.nx=wx;b.ny=ny;b.nz=wz;} // standing on top of a bar: you can still jump off it
      if(ny>.55&&!o.sweep){ground=o;if(o.route){b.lk=o.k;if(CFG.forms){const f=formAt(o.k);if(f!==(b.fm||0)){b.fm=f;b.ev.push(['evolve',f,o.id]);}}}b.svx=sx;b.svy=sy;b.svz=sz;b.nx=wx;b.ny=ny;b.nz=wz;
        if(o.o.fall&&(tr<0||t-tr>4.6)){b.trig[o.id]=t;b.ev.push(['crumble',0,o.id]);}
        if(o.o.spring&&b.y-BR-o.y>o.rest-.35){b.vy=o.o.spring;b.air=.2;ground=null;b.on=null;b.sprung=o.k;b.vx*=.5;b.vz*=.5;b.ev.push(['spring',0,o.id]);}}}
    // the pole in the middle, and the floor
    const pr=w.tower?hypot(b.x,b.z):20;if(pr<4.2+BR&&b.y<w.top+3){const nx=b.x/(pr||1),nz=b.z/(pr||1),p=4.2+BR-pr,vn=b.vx*nx+b.vz*nz;b.x+=nx*p;b.z+=nz*p;if(vn<0){b.vx-=1.3*vn*nx;b.vz-=1.3*vn*nz;}}
    if(w.tower&&b.y<BR){b.lk=0;b.y=BR;if(b.vy<0){if(b.vy<-3.5)b.ev.push(['hit',-b.vy,-1]);b.vy=b.vy<-3.5?-b.vy*.35:0;}ground=w.floor;b.svx=b.svy=b.svz=0;b.ny=1;}
    if(pr>30){b.x*=30/pr;b.z*=30/pr;}if(!any)break;}
  if(ground&&b.air<=0){if(!b.on)b.ev.push(['land',0,ground.id??-1]);b.on=ground;b.coy=w.nohelp?.11:.16;}else if(!ground){b.on=null;}
  b.best=max(b.best,b.on?b.y-BR:0);return b;}
World.prototype.floor={id:-1,o:{},k:-1};

// ---- the robot. It presses the same stick and button you do. skill 1 = as good as it gets ----
export class Bot{constructor(w,skill=1,rng=Math.random){this.w=w;this.s=skill;this.rng=rng;this.i=-1;this.wait=0;this.err=0;this.far=0;this.jt=0;}
  drive(b,t,h=H){const w=this.w,r=w.route,P=[0,0,0,0,0];b.hold=1;if(b.on&&b.on.route&&b.on.k!==this.i){this.i=b.on.k;this.go=CFG.auto||b.on.o.fall?1:0;this.wait=(b.on.o.slide||b.on.o.bob||b.on.o.fall?.1:.28)+this.rng()*(1.05-this.s)*.8;this.stay=0;this.err=(this.rng()+this.rng()+this.rng()-1.5)*(1-this.s)*2.2;}
    if(b.sprung!=null){this.i=b.sprung;this.go=1;b.sprung=null;}if(b.on===w.floor){this.i=-1;}const j=r[min(this.i+1,r.length-1)],cur=this.i>=0?r[this.i]:null;if(this.i>=r.length-1){b.ix=(j.x-b.x)*.6;b.iz=(j.z-b.z)*.6;return;}
    const g=gravityAt(b.y,b),jv=jumpV(g,b),U=F(b);const back=j.o.sw?-j.L*.27:0,tgt=(at)=>{w.pose(j,at,b.trig[j.id]??-1,P);P[0]+=-sin(j.a)*back;P[2]+=cos(j.a)*back;return P;};
    if(b.on){this.hop=0;this.stay+=h;this.wait-=h;const dy=j.top-(b.y-BR)-(0),disc=jv*jv-2*g*max(0,dy+.1);const T=disc>0?(jv+sqrt(disc))/g:jv/g;tgt(t+T);const tx=P[0],tz=P[2],dyT=P[1]-j.y;let dx=tx-b.x,dz=tz-b.z,D=hypot(dx,dz)||1;dx/=D;dz/=D;
      if(cur&&cur.o.spring){w.pose(cur,t,-1,P);b.ix=(P[0]-b.x)*2;b.iz=(P[2]-b.z)*2;return;}
      const need=D/T+this.err,vt=b.vx*dx+b.vz*dz,vs=abs(-b.vx*dz+b.vz*dx);const bobOK=dyT<.35||!j.o.bob,reach=need<=U.speed*1.02;
      // distance to the edge in the direction of travel
      let edge=0;if(cur){w.pose(cur,t,b.trig[cur.id]??-1,P);const cx=b.x-P[0],cz=b.z-P[2];const hx=abs(dx*-sin(cur.a)+dz*cos(cur.a))>.6?cur.L*.46:cur.W*.46;edge=hx-(cx*dx+cz*dz);}else edge=9;
      if(CFG.run){b.ix=dx*2;b.iz=dz*2;if(cur&&this.stay>.06&&(D<=vt*T*(1+this.err*.05)||edge<.35+(1-this.s)*this.rng())||!cur&&D<=vt*T){b.jump=.1;this.go=1;}return;}
      if(cur&&cur.o.sw&&this.stay>.05&&hypot(b.x-cur.x,b.z-cur.z)<w.obj[cur.id+1].L/2+.75){const bar=w.obj[cur.id+1];w.pose(bar,t+.16,-1,P);let ra=Math.atan2(-(b.z-cur.z),b.x-cur.x)-P[3];ra=abs(((ra%PI)+PI)%PI);ra=min(ra,PI-ra);if(ra*hypot(b.x-cur.x,b.z-cur.z)<1.05&&this.s>this.rng()*.9+.05){b.jump=.1;this.hop=1;b.ix=b.iz=0;return;}}
      if(this.wait>0&&cur&&!cur.o.fall&&!cur.o.sw){w.pose(cur,t,b.trig[cur.id]??-1,P);const bx=P[0]-dx*cur.L*.22,bz=P[2]-dz*cur.L*.22;b.ix=(bx-b.x)*1.6-(b.vx-b.svx)*.25;b.iz=(bz-b.z)*1.6-(b.vz-b.svz)*.25;return;}
      if(this.stay>9){b.ix=dx;b.iz=dz;if(edge<.2){b.jump=.1;this.go=1;}if(this.stay>12){this.stay=0;this.wait=.5;}return;}
      if(!reach||!bobOK){if(edge<(cur?.6:0)||this.i<0&&D<3){b.ix=-dx*.5;b.iz=-dz*.5;}else if(cur&&edge<.9&&!bobOK){b.ix=-b.vx*.4;b.iz=-b.vz*.4;}else{b.ix=dx*min(1,edge*.45);b.iz=dz*min(1,edge*.45);}
        if(this.stay>9){b.jump=.1;this.go=1;}if(reach||this.stay<9)return;}
      b.ix=dx;b.iz=dz;const good=vt>=need*.9-.3&&vs<3.2;if((good&&(edge<1.1||vt>=need*.98))||edge<.12+(1-this.s)*this.rng()*.25){b.jump=.1;this.go=1;this.jt=t+T;}}
    else{let vy=b.vy,rem;const top=j.top+BR,d=vy*vy-2*g*(top-b.y);rem=d>0?(vy+sqrt(d))/g:max(.05,vy/g);if(this.hop&&cur){const f=cur.L*.3;P[0]=cur.x-sin(cur.a)*f;P[2]=cur.z+cos(cur.a)*f;}else if(!this.go&&cur&&b.y>cur.top-.2){w.pose(cur,t,-1,P);rem=.6;}else tgt(t+rem);const ex=P[0]-b.x,ez=P[2]-b.z,wx=ex/max(rem,.12),wz=ez/max(rem,.12);b.ix=(wx-b.vx)*.9;b.iz=(wz-b.vz)*.9;if(CFG.wind){const W=windAt(t)/(U.air??15),a=w.ang(b);b.ix-=cos(a)*W;b.iz-=sin(a)*W;}const el=hypot(ex,ez)||1;b.ix+=ex/el*this.err*.25;b.iz+=ez/el*this.err*.25;
      if(b.vy>0&&hypot(wx,wz)<hypot(b.vx,b.vz)*.6)b.hold=0;}}
}
export const start=w=>{const p=w.route[0];return w.tower?newBall(p.x+sin(p.a)*3.6,BR,p.z-cos(p.a)*3.6-1.4):newBall(p.x,p.top+BR+.02,p.z);};
