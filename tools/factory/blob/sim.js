// Blob Gauntlet: 12 jelly blobs, six courses, the last two are out each time.
// Pure rules and physics, no drawing. Everything that moves is a function of the clock, so any moment can be saved.
const {sin,cos,abs,min,max,hypot,PI,floor,sqrt,sign}=Math;
export const R=.5,H=1/120,G=22,JV=8.7,VM=7.4,LEFT=[12,10,8,6,4,2,1],AIR=2*JV/G;
const cl=(v,a,b)=>v<a?a:v>b?b:v;
// floors: [centre x, start z, width, length, options]. options.mv=[side travel, seconds, phase]
const F=(x,z,w,l,mv)=>({x,z,w,l,mv});
// ---- the six courses ----
function peg(o,z,rows,w,step=2.9,r=.55){for(let i=0;i<rows;i++)for(let x=-w/2+1.3+(i%2)*1.45;x<=w/2-1.1;x+=2.9)o.push({k:'peg',x,z:z+i*step,r});}
export const ROUNDS=[
 {name:'Peg Party',tip:'Weave through the pegs',sky:[0xffc6dd,0xffffff],goo:'#ff4f9a',c:['#fff3d6','#ffd97a'],make(f,o){f.push(F(0,-9,13,75));peg(o,10,5,13);o.push({k:'wall',z:30,x:-3.4,hx:2.6,hz:.6,amp:2.6,per:3.6,ph:0},{k:'wall',z:36,x:3.4,hx:2.6,hz:.6,amp:2.6,per:3.6,ph:1});peg(o,43,5,13);f.push(F(0,68.5,13,38),F(0,109,10,17));o.push({k:'wall',z:76,x:-3.4,hx:2.6,hz:.6,amp:2.6,per:3.2,ph:2},{k:'wall',z:82,x:3.4,hx:2.6,hz:.6,amp:2.6,per:3.2,ph:0});peg(o,89,5,13);}},
 {name:'Spin Cycle',tip:'Jump the spinning bars',sky:[0xa8e6ff,0xffffff],goo:'#2fb4e8',c:['#e9fbff','#8fdcff'],make(f,o){f.push(F(0,-9,12,20),F(0,14,10,12),F(0,29,10,12),F(0,44,12,20),F(0,67,9,14),F(0,84,12,16),F(0,103,10,17));o.push({k:'spin',x:0,z:74,len:4.2,w:-2.2},{k:'spin',x:-3,z:92,len:3,w:2.3},{k:'spin',x:3,z:92,len:3,w:2.3});o.push({k:'spin',x:0,z:20,len:4.6,w:1.5},{k:'spin',x:0,z:35,len:4.6,w:-1.9},{k:'spin',x:-3,z:50,len:3,w:2},{k:'spin',x:3,z:50,len:3,w:-2},{k:'spin',x:0,z:58,len:5.2,w:1.8});}},
 {name:'Hammer Lane',tip:'Wait for the swing',sky:[0xffd79a,0xfff6e2],goo:'#e8622f',c:['#fff0dc','#ffb677'],make(f,o){f.push(F(0,-9,11,17),F(0,8,6.6,26),F(0,37,11,9),F(0,49,6.6,24),F(0,76,11,9),F(0,88,6.4,22),F(0,112,10,17));o.push({k:'pad',x:0,z:82,r:1.3});[93,98,103,107.5].forEach((z,i)=>o.push({k:'ham',z,amp:1.05,per:2.4,ph:i*2}));[13,19,25,31].forEach((z,i)=>o.push({k:'ham',z,amp:1.02,per:2.9-i*.12,ph:i*1.3}));o.push({k:'pad',x:-3,z:43.2,r:1.2},{k:'pad',x:3,z:43.2,r:1.2});[55,60,65,70].forEach((z,i)=>o.push({k:'ham',z,amp:1.05,per:2.6,ph:i*.85}));}},
 {name:'Rolling Trouble',tip:'Dodge what rolls down',sky:[0xc7f0a8,0xffffff],goo:'#4fb84a',c:['#f6ffe6','#b9e67a'],make(f,o){f.push(F(0,-9,13,48),F(0,42,13,32),F(0,76.5,13,30),F(0,109,10,17));for(let i=0;i<4;i++)o.push({k:'roll',x:-4.6+i*3.05,z0:77.5,z1:105,v:10.4+i%2*1.4,ph:i*7+2,r:1.05});peg(o,56,1,13);for(let i=0;i<4;i++)o.push({k:'roll',x:-4.6+i*3.05,z0:6,z1:38,v:8+i%2*1.6,ph:i*9.5,r:1.05});for(let i=0;i<4;i++)o.push({k:'roll',x:-4.6+i*3.05,z0:43,z1:73,v:9.4+(i+1)%2*1.6,ph:i*13+4,r:1.05});peg(o,20,1,13);}},
 {name:'Mind the Goo',tip:'Time your jumps',sky:[0xd9c2ff,0xffffff],goo:'#8a4fe0',c:['#f5ecff','#c9a4ff'],make(f,o){f.push(F(0,-9,11,19),F(-2.4,12.3,5.6,5.6,[2.3,5.2,0]),F(2.4,20,5.6,5.8,[-2.3,5.2,.6]),F(0,28,11,20),F(0,50.5,5.4,5.6,[2.8,5.6,0]),F(0,58.4,5.4,5.8,[-2.8,5.6,1]),F(0,66.4,11,17),F(2,85.7,5.6,5.6,[2.4,5,0]),F(-2,93.4,5.6,5.8,[2.4,5,2.2]),F(0,101.4,10,17));[34,41,72,78].forEach((z,j)=>{for(let i=0;i<4;i++)o.push({k:'press',x:-4.1+i*2.74,z,hx:1.3,hz:1.1,per:3.2,ph:(i*.27+j*.4)%1});});}},
 {name:'Last Blob',tip:'Two blobs. One winner.',sky:[0x3a2a86,0x6a55c8],night:1,goo:'#ff3f7a',c:['#ffe98a','#ffb21f'],make(f,o){f.push(F(0,-9,9,20),F(0,14,9,14),F(0,31,5,18),F(0,52.4,4.4,5,[3,4.4,0]),F(0,60.4,11,22),F(0,85,9,14),F(0,101.5,5,15),F(0,119,9,17));o.push({k:'spin',x:0,z:92,len:4.2,w:-2.6},{k:'ham',z:106,amp:1.05,per:2.2,ph:0},{k:'ham',z:111,amp:1.05,per:2.2,ph:1.4});o.push({k:'spin',x:0,z:21,len:4.2,w:2.3});[36,41,46].forEach((z,i)=>o.push({k:'ham',z,amp:1.05,per:2.4,ph:i*1.1}));o.push({k:'wall',z:66,x:-3,hx:2.3,hz:.6,amp:2.4,per:2.8,ph:0},{k:'wall',z:71,x:3,hx:2.3,hz:.6,amp:2.4,per:2.8,ph:2});for(let i=0;i<4;i++)o.push({k:'press',x:-4.1+i*2.74,z:77.500,hx:1.3,hz:1.1,per:2.6,ph:(i*.25)%1});}}
];
export function course(n){const f=[],o=[];ROUNDS[n].make(f,o);f.forEach((q,i)=>{q.i=i;q.st=!q.mv;});const e=f[f.length-1];return{n,f,o,end:e.z+5,len:e.z+5};}
// where moving things are at time t
export const fx=(q,t)=>q.mv?q.x+q.mv[0]*sin(t*2*PI/q.mv[1]+q.mv[2]):q.x;
export const wx=(q,t)=>q.x+q.amp*sin(t*2*PI/q.per+q.ph);
export const hamA=(q,t)=>q.amp*sin(t*2*PI/q.per+q.ph);export const HL=6.2,HY=7.1,HR=1.05;
export const rollZ=(q,t)=>{const L=q.z1-q.z0;return q.z1-((t*q.v+q.ph)%L);};
// a press hangs up high, shakes, slams, then rises. 0 = down, 1 = up
export const press=(q,t)=>{const u=((t/q.per+q.ph)%1+1)%1;return u<.55?1:u<.62?1-(u-.55)/.07:u<.8?0:(u-.8)/.2;};export const PH=3;
export const newBlob=(id,x,z)=>({id,x,y:R,z,vx:0,vy:0,vz:0,ix:0,iz:0,on:1,j:0,hold:0,cd:0,go:0,cp:0,dead:0,stun:0,fin:0,falls:0,sq:0,sv:0,ai:null});
export function grid(ids,rng){const s=[...ids];for(let i=s.length-1;i>0;i--){const j=floor(rng()*(i+1));[s[i],s[j]]=[s[j],s[i]];}return s.map((id,i)=>{const r=floor(i/4),c=i%4,k=min(4,s.length-r*4);return newBlob(id,(c-(k-1)/2)*2.1,-2-r*2);});}
const ev=(w,...a)=>w.ev.push(a);
export function world(n,ids,rng=Math.random){return{c:course(n),t:rng()*40,b:grid(ids,rng),done:0,ev:[],run:0,rng};}
function shove(w,b){if(b.cd>0||b.dead>0||b.stun>0)return false;const l=hypot(b.ix,b.iz)||1,dx=l>.2?b.ix/l:0,dz=l>.2?b.iz/l:1;b.vx+=dx*4.6;b.vz+=dz*4.6;b.cd=3;b.sv-=6;b.push=.22;b.hit=[];ev(w,'shove',b.id);return true;}
export function step(w,h=H){const C=w.c;w.t+=h;const t=w.t,go=w.run>0;if(go)w.run+=h;
  for(const b of w.b){b.cd=max(0,b.cd-h);b.j=max(0,b.j-h);b.stun=max(0,b.stun-h*(w.me===b.id?1.7:1));b.push=max(0,(b.push||0)-h);
    b.sv+=(-b.sq*190-b.sv*11)*h;b.sq=cl(b.sq+b.sv*h,-.45,.55);
    if(b.dead>0){b.dead-=h;if(b.dead<=0){const q=C.f[b.cp];b.x=q.x+(w.rng()-.5)*min(3,q.w-2);b.z=max(q.z+1,min(b.cz??q.z+1,q.z+q.l-3));b.y=3.4;b.vx=b.vy=b.vz=0;b.on=0;ev(w,'back',b.id);}continue;}
    if(go&&b.wantS){shove(w,b);}b.wantS=0;
    let ix=go&&!b.stun?b.ix:0,iz=go&&!b.stun?b.iz:0;const l=hypot(ix,iz);if(l>1){ix/=l;iz/=l;}const me=w.me===b.id,M=w.me==null||me?null:w.b[w.mi??=w.b.findIndex(q=>q.id===w.me)],V=VM*(b.sp||1)*(b.fin?.6:1)*(M&&!M.fin&&b.z>M.z+9?.78:M&&!M.fin&&b.z>M.z+4?.94:1)*(M&&C.n===4?.86:M&&C.n===5?.95:1); // rivals ease off a little when you are well behind
    const sx=b.on?b.sx||0:0,A=b.on?(l>.1?9:11):3.2,k=1-Math.exp(-A*h);if(b.on||l>.1){b.vx+=(ix*V+sx-b.vx)*k;b.vz+=(iz*V-b.vz)*k;}
    b.vy-=G*h*(b.vy>0&&!b.hold&&!b.pad?(me?1.3:1.7):1);if(b.vy<0)b.pad=0;b.co=b.on?(me?.17:.1):max(0,(b.co||0)-h);if(go&&b.j>0&&b.co>0&&!b.stun){b.vy=JV;b.on=0;b.j=0;b.co=0;b.sv+=7;ev(w,'jump',b.id);}
    // a jump that would only just miss is nudged on to the edge, for you, not for the rivals
    if(me&&!b.on&&b.vy<3&&b.y>.2&&b.co<=0){const T=(b.vy+sqrt(b.vy*b.vy+2*G*max(0,b.y-R)))/G;if(T>.03&&T<.95){const X=b.x+b.vx*T,Z=b.z+b.vz*T;let bm=2.2,N=null;for(const q of C.f){const Q=fx(q,t+T),px=cl(X,Q-q.w/2+.3,Q+q.w/2-.3),pz=cl(Z,q.z+.3,q.z+q.l-.3),m=hypot(px-X,pz-Z);if(m<.02){N=null;break;}if(m<bm){bm=m;N=[(px-X)/m,(pz-Z)/m];}}if(N){const a=min(26,2.4*bm/(T*T)+1);b.vx+=N[0]*a*h;b.vz+=N[1]*a*h;}}}
    b.x+=b.vx*h;b.y+=b.vy*h;b.z+=b.vz*h;const was=b.on;b.on=0;
    for(const q of C.f){if(b.z<q.z-R||b.z>q.z+q.l+R)continue;const X=fx(q,t),px=cl(b.x,X-q.w/2,X+q.w/2),pz=cl(b.z,q.z,q.z+q.l),py=min(b.y,0),dx=b.x-px,dy=b.y-py,dz=b.z-pz,d2=dx*dx+dy*dy+dz*dz;if(b.y<-1.4||d2>=R*R)continue;const d=sqrt(d2);
      if(d<1e-5){if(b.y>-.6){b.y=R;if(b.vy<0)b.vy=0;b.on=1;}continue;}const nx=dx/d,ny=dy/d,nz=dz/d,p=R-d;b.x+=nx*p;b.y+=ny*p;b.z+=nz*p;const vn=(b.vx-0)*nx+b.vy*ny+b.vz*nz;if(vn<0){b.vx-=vn*nx;b.vy-=vn*ny;b.vz-=vn*nz;}
      if(ny>.5){if(!was&&vn<-3){b.sv-=min(9,-vn*.8);ev(w,'land',b.id,-vn);}b.on=1;b.sx=q.mv?q.mv[0]*2*PI/q.mv[1]*cos(t*2*PI/q.mv[1]+q.mv[2]):0;if(q.st&&q.i>=b.cp){b.cp=q.i;b.cz=b.z-1.5;}}}
    for(const q of C.o){const dz=b.z-q.z;
      if(q.k==='peg'){const dx=b.x-q.x,d=hypot(dx,dz),m=q.r+R;if(d<m&&b.y<2){const nx=dx/(d||1),nz=dz/(d||1),vn=b.vx*nx+b.vz*nz;b.x+=nx*(m-d);b.z+=nz*(m-d);if(vn<0){const e=vn<-3?1.75:1.1;b.vx-=e*vn*nx;b.vz-=e*vn*nz;if(vn<-3){b.sv-=5;ev(w,'peg',b.id,-vn,C.o.indexOf(q));}}}}
      else if(q.k==='spin'){const dx=b.x-q.x;if(hypot(dx,dz)>q.len+1)continue;const a=q.w*t,c=cos(a),s=sin(a),u=cl(dx*c+dz*s,-q.len,q.len),ex=dx-u*c,ez=dz-u*s,ey=b.y-.42,d=hypot(ex,ey,ez),m=R+.26;if(d<m){const nx=ex/(d||1),ny=ey/(d||1),nz=ez/(d||1);b.x+=nx*(m-d);b.y+=max(0,ny)*(m-d);b.z+=nz*(m-d);const ux=-s*u*q.w,uz=c*u*q.w,vn=(b.vx-ux)*nx+b.vy*ny+(b.vz-uz)*nz;if(vn<0){b.vx-=1.6*vn*nx;b.vy-=1.2*vn*ny;b.vz-=1.6*vn*nz;if(vn<-2.5){b.vy=max(b.vy,3.4);b.on=0;b.stun=.25;b.sv-=6;ev(w,'smack',b.id,-vn);}}}}
      else if(q.k==='wall'||q.k==='press'){let X=q.x,vx=0;if(q.k==='wall'){X=wx(q,t);vx=q.amp*2*PI/q.per*cos(t*2*PI/q.per+q.ph);if(b.y>1.7+R)continue;}else{const u=press(q,t),lo=u*PH;if(b.y+R*.7<lo)continue;if(abs(b.x-X)<q.hx&&abs(dz)<q.hz&&u<.95&&u>0&&!b.stun){b.stun=.7;b.sq=-.4;ev(w,'squash',b.id);}}
        const ex=b.x-cl(b.x,X-q.hx,X+q.hx),ez=dz-cl(dz,-q.hz,q.hz),d=hypot(ex,ez);if(d>=R)continue;let nx,nz,p;if(d>1e-5){nx=ex/d;nz=ez/d;p=R-d;}else{const ax=q.hx-abs(b.x-X),az=q.hz-abs(dz);if(ax<az){nx=sign(b.x-X)||1;nz=0;p=ax+R;}else{nx=0;nz=sign(dz)||-1;p=az+R;}p=min(p,.12);}
        b.x+=nx*p;b.z+=nz*p;const vn=(b.vx-vx)*nx+b.vz*nz;if(vn<0){const e=vn<-4&&q.k==='wall'?1.35:1;b.vx-=e*vn*nx;b.vz-=e*vn*nz;if(vn<-4){b.sv-=4;ev(w,'peg',b.id,-vn,-1);}}}
      else if(q.k==='ham'){if(abs(dz)>2)continue;const a=hamA(q,t),X=HL*sin(a),Y=HY-HL*cos(a),dx=b.x-X,dy=b.y-Y,d=hypot(dx,dy,dz),m=R+HR;if(d<m){const nx=dx/d,ny=dy/d,nz=dz/d,av=q.amp*2*PI/q.per*cos(t*2*PI/q.per+q.ph),vx=HL*cos(a)*av;b.x+=nx*(m-d);b.z+=nz*(m-d);const vn=(b.vx-vx)*nx+b.vz*nz;if(vn<0){b.vx-=1.5*vn*nx;b.vz-=1.5*vn*nz;if(vn<-2.5){b.vy=max(b.vy,4.6);b.on=0;b.stun=.35;b.sv-=8;ev(w,'smack',b.id,-vn);}}}}
      else if(q.k==='pad'){if(b.on&&hypot(b.x-q.x,dz)<q.r){b.vy=10.5;b.vz=max(b.vz,8.6);b.on=0;b.pad=1;b.sv+=10;ev(w,'pad',b.id);}}
      else if(q.k==='roll'){const Z=rollZ(q,t);if(Z>q.z1-1.2)continue;const dx=b.x-q.x,ez=b.z-Z,dy=b.y-q.r,d=hypot(dx,dy,ez),m=q.r+R;if(d<m){const nx=dx/d,ny=dy/d,nz=ez/d;b.x+=nx*(m-d);b.y+=max(0,ny)*(m-d);b.z+=nz*(m-d);const vn=b.vx*nx+b.vy*ny+(b.vz+q.v)*nz;if(vn<0){b.vx-=1.4*vn*nx;b.vy-=1.3*vn*ny;b.vz-=1.2*vn*nz;if(vn<-4){b.vy=max(b.vy,4);b.on=0;b.stun=.3;b.sv-=7;ev(w,'smack',b.id,-vn);}}}}}
    if(b.y<-4.2){b.dead=w.me===b.id?.6:1.1;b.falls++;ev(w,'splash',b.id,b.x,b.z);}
    if(go&&!b.fin&&b.z>C.end){b.fin=++w.done;b.ft=w.run;ev(w,'fin',b.id,b.fin);}}
  // blobs squash into each other
  const B=w.b;for(let i=0;i<B.length;i++)for(let j=i+1;j<B.length;j++){const a=B[i],b=B[j];if(a.dead>0||b.dead>0)continue;const dx=b.x-a.x,dy=b.y-a.y,dz=b.z-a.z,d=hypot(dx,dy,dz);
    for(const[p,q,s]of[[a,b,1],[b,a,-1]])if(p.push>0&&d<1.9&&!p.hit.includes(q.id)){const u=hypot(p.vx,p.vz)||1;if((dx*p.vx+dz*p.vz)*s>-.2*u){p.hit.push(q.id);q.vx+=p.vx/u*6.4;q.vz+=p.vz/u*6.4;q.vy=max(q.vy,3);q.on=0;q.stun=.35;q.sv-=6;q.by=p.id;q.bt=w.t;ev(w,'shoved',q.id,p.id);}}
    if(d<2*R&&d>1e-4){const nx=dx/d,ny=dy/d,nz=dz/d,p=(2*R-d)/2;a.x-=nx*p;a.y-=ny*p*(a.on?0:1);a.z-=nz*p;b.x+=nx*p;b.y+=ny*p*(b.on?0:1);b.z+=nz*p;const vn=(b.vx-a.vx)*nx+(b.vy-a.vy)*ny+(b.vz-a.vz)*nz;if(vn<0){const e=.75*vn;a.vx+=e*nx;a.vz+=e*nz;a.vy+=e*ny;b.vx-=e*nx;b.vz-=e*nz;b.vy-=e*ny;if(vn<-3){a.sv-=3;b.sv-=3;ev(w,'bump',a.id,-vn,b.id);}}}}
}
export const order=w=>[...w.b].sort((a,b)=>(a.fin||99)-(b.fin||99)||b.z-a.z);
// ---- a rival's brain. s: 0 clumsy to 1 sharp. It uses the same stick, jump and shove as you. ----
export function think(w,b,s,h=H){const C=w.c,t=w.t,A=b.ai??={n:0,tx:b.x,j:0,w:0,o:w.rng()*2-1,wait:0,k:0};if(b.dead>0){A.k=0;return;}b.hold=1;if(b.fin){b.ix=cl(A.o*3-b.x,-1,1);b.iz=b.z<C.end+3+A.o*2+(b.fin*1.3)%5?.5:0;if(b.on&&w.rng()<.006)b.j=.1;return;}
  const v=max(3.5,VM*(b.sp||1)),cur=C.f.find(q=>b.z>=q.z-.4&&b.z<=q.z+q.l+.4&&abs(b.x-fx(q,t))<q.w/2+.6),nx=C.f.find(q=>q.z>b.z+.2);
  A.n-=h;A.k+=h;
  if(A.n<=0){A.n=.1+(1-s)*.16*w.rng();const lo=cur?fx(cur,t)-cur.w/2+.75:-3,hi=cur?fx(cur,t)+cur.w/2-.75:3;let best=1e9,tx=b.x,bad=0;
    // look at a few lanes and pick the one with the fewest things in it by the time we get there
    for(let i=0;i<=8;i++){const x=lo+(hi-lo)*i/8;let c=abs(x-b.x)*.32+abs(x-A.o*2)*.04+w.rng()*(1-s)*2.6;for(const q of C.o){const D=q.z-b.z;
        if(q.k==='roll'){const Z=rollZ(q,t);if(Z<b.z-.5||Z>q.z1-1.2)continue;const dt=(Z-b.z)/(q.v+v*.8);if(dt>1.5)continue;const g=abs(x-q.x)-q.r-R-.15;if(g<0)c+=(1.7-dt)*7;continue;}
        if(D<-.8||D>7.5)continue;const at=t+max(0,D)/v;let g=9,m=1;if(q.k==='peg')g=abs(x-q.x)-q.r-R-.05;else if(q.k==='wall'){g=abs(x-wx(q,at))-q.hx-R-.1;m=1.6;}else if(q.k==='press'){const u=min(press(q,at-.12),press(q,at),press(q,at+.3));if(u<.9){g=abs(x-q.x)-q.hx-R*.6;m=1.9;}}else if(q.k==='ham'){const X=HL*sin(hamA(q,at));g=abs(x-X)-HR-R-.1;m=1.5;}else if(q.k==='pad'){g=-(max(0,abs(x-q.x)-q.r*.6))*0+9;c+=min(3,abs(x-q.x))*.35;}
        if(g<0)c+=m*(8-max(0,D))*(.5+min(1,-g));}
      if(c<best){best=c;tx=x;}}
    A.tx=tx;A.bad=best;}
  let gx=A.tx,gz=1;
  // too risky right in front: ease off for a moment
  for(const q of C.o){const D=q.z-b.z;if((q.k==='ham'||q.k==='press'||q.k==='wall')&&D>1.1&&D<3.1&&A.wait<2.6){const at=t+D/v,g=q.k==='ham'?abs(gx-HL*sin(hamA(q,at)))-HR-R:q.k==='wall'?abs(gx-wx(q,at))-q.hx-R:min(press(q,at-.1),press(q,at+.28))<.9?abs(gx-q.x)-q.hx-R*.5:9;if(g<.05&&w.rng()<.4+s*.6){gz=D<1.9?-.25:.12;A.wait+=h;}}else if(D<0)0;}
  if(gz>.5)A.wait=max(0,A.wait-h*.4);
  // a spinning bar is about to reach us: hop
  if(b.on)for(const q of C.o)if(q.k==='spin'){const dx=b.x-q.x,dz=b.z-q.z,d=hypot(dx,dz);if(d<q.len+.9&&d>.5){let a=(q.w*t-Math.atan2(dz,dx))%PI;if(a<0)a+=PI;const togo=(q.w>0?(PI-a):a)*d,sp=abs(q.w)*d,rel=(dz>0?-1:1)*0;const vt=(-dz*b.vx+dx*b.vz)/d*sign(q.w),cs=max(.6,sp-vt);if((togo-.7)/cs<.17+(1-s)*(w.rng()-.5)*.35&&w.rng()<.25+s*.75)b.j=.1;}if(d<1.1){gx=b.x+(b.x>=q.x?1.4:-1.4);}}
  // the edge
  if(nx&&cur){const e=cur.z+cur.l-b.z,gap=nx.z-(cur.z+cur.l),vz=max(b.vz,2),land=t+max(.35,min(AIR,(gap+e+1)/vz));if(gap>.3&&e<4.500){const X=fx(nx,land),half=nx.w/2-.5;const off=abs(b.x-X)-half;if(nx.mv||off>0){gx=cl(b.x,X-half*.5,X+half*.5);if(cur.mv){const Y=fx(cur,t);gx=cl(gx,Y-cur.w/2+.5,Y+cur.w/2-.5);}}
      const can=off<.35+(1-s)*.8||nx.w>9;if(!can&&e<1.9){gz=e<1?-.4:.05;A.w+=h;}if(A.w>4){A.w=0;}
      if(can&&b.on&&e<.5+(1-s)*w.rng()*.35&&b.vz>3.2){b.j=.1;}else if(can&&b.on&&e<1.1&&b.vz<=3.2&&gz>0){gz=1;if(e<.25)b.j=.1;}}}
  if(!b.on&&nx&&(!cur||b.y<-.1||b.z>cur.z+cur.l-.2)){const X=fx(nx,t+.25);gx=cl(b.x,X-nx.w/2+.8,X+nx.w/2-.8);}
  b.ix=cl((gx-b.x)*.9-b.vx*.05,-1,1);b.iz=gz;
  // shove someone who is right in front
  if(b.cd<=0&&b.on&&w.run>2&&w.rng()<.02*(.3+s))for(const o of w.b)if(o!==b&&!o.fin&&o.dead<=0){const dx=o.x-b.x,dz=o.z-b.z;if(dz>.2&&hypot(dx,dz)<1.6&&abs(dx)<.9){b.wantS=1;break;}}
  if(A.k>7){A.k=0;A.pz??=-99;if(b.z-A.pz<2)b.j=.1;A.pz=b.z;}}
