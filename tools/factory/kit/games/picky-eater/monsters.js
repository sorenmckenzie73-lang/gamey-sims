// Six monsters and sixteen snacks, all made from simple glossy shapes.
import{T}from'../../core/three/gloss3d.js';import{bake}from'../../core/three/bake.js';import{RoundedBoxGeometry}from'three/examples/jsm/geometries/RoundedBoxGeometry.js';
export function larder(V){const{PI,sin,cos,abs}=Math,mc={},M=(c,r=.2,o)=>mc[c+'/'+r+JSON.stringify(o||0)]??=V.lac(c,{roughness:r,...o}),tint=(c,k)=>{const q=new T.Color(c);return(k>0?q.lerp(new T.Color(0xffffff),k):q.multiplyScalar(1+k)).getHex();},
 S=(g,r,m,x=0,y=0,z=0,a=1,b=1,c=1)=>{const o=V.mesh(new T.SphereGeometry(r,...(r<.12?[12,8]:r<.3?[18,12]:r<.7?[24,16]:[40,28])),m,x,y,z,g);o.scale.set(a,b,c);return o;},C=(g,a,b,h,m,x=0,y=0,z=0,n=28)=>V.mesh(new T.CylinderGeometry(a,b,h,n),m,x,y,z,g),K=(g,r,h,m,x=0,y=0,z=0,n=22)=>V.mesh(new T.ConeGeometry(r,h,n),m,x,y,z,g),R=(g,r,t,m,x=0,y=0,z=0,arc=PI*2)=>V.mesh(new T.TorusGeometry(r,t,12,34,arc),m,x,y,z,g),B=(g,w,h,d,m,x=0,y=0,z=0,r=.05)=>V.mesh(new RoundedBoxGeometry(w,h,d,3,r),m,x,y,z,g);
 const COLS=[0xf0304a,0x2f8cff,0xffc81f,0x34bf62],ink=M(0x17122c,.08),wh=M(0xffffff,.15),hi=new T.MeshBasicMaterial({color:0xffffff});
 // the snacks sit on the plate with their feet at 0 and are about 1 wide
 function snack(k,c){const g=new T.Group(),col=COLS[c],m=M(col,.12),dk=M(tint(col,-.35)),lt=M(tint(col,.55));
  if(k===0){S(g,.44,m,-.09,.42,0,1,1,.98);S(g,.44,m,.09,.42,0,1,1,.98);const st=C(g,.03,.04,.26,M(0x6a3a18),0,.92);st.rotation.z=-.25;const l=S(g,.16,M(c===3?0xffc81f:0x3cc86a),.2,.96,0,1.5,.35,.8);l.rotation.z=.35;S(g,.09,lt,-.24,.62,.3,1,1.4,.5);}
  if(k===1){S(g,.4,m,0,.4,0,1.25,.82,.55);for(const d of[-1,1]){const t=K(g,.24,.42,dk,-.62,.4+d*.14,0,3);t.rotation.z=-PI/2-d*.5;t.scale.z=.4;}const f=K(g,.2,.34,dk,-.02,.76,0,3);f.scale.z=.35;f.rotation.z=.5;for(const d of[-1,1]){S(g,.1,wh,.3,.48,d*.17);S(g,.055,ink,.35,.49,d*.235);}for(let i=0;i<3;i++)S(g,.13,lt,-.12-i*.13,.4,.16-i*.02,.55,1.2,.5);R(g,.09,.025,ink,.46,.34,.02,PI).rotation.set(0,PI/2,PI);}
  if(k===2){V.lathe([[.001,0],[.28,0],[.4,.36],[.001,.36]],M(0xc98a4a,.4),0,0,0,28,g);for(let i=0;i<10;i++){const a=i/10*PI*2;B(g,.05,.34,.03,M(0xa86a30,.4),cos(a)*.345,.18,sin(a)*.345,.01).rotation.y=-a+PI/2;}S(g,.43,m,0,.42,0,1,.5,1);S(g,.31,m,0,.6,0,1,.55,1);S(g,.18,m,0,.76,0,1,.65,1);S(g,.09,c===0?wh:M(0xff2a4a,.06),0,.92);for(let i=0;i<9;i++){const a=i*2.4;S(g,.028,i%2?wh:lt,cos(a)*(.2+(i%3)*.08),.72-(i%3)*.09,sin(a)*(.2+(i%3)*.08));}}
  if(k===3){C(g,.2,.19,.55,m,-.18,.72,0);S(g,.21,m,-.18,.4);S(g,.21,m,.12,.24,0,1.9,.95,.95);S(g,.18,wh,.42,.24,0,.9,.95,.98);C(g,.225,.225,.14,wh,-.18,.98);for(let i=0;i<2;i++)C(g,.208,.206,.07,lt,-.18,.62+i*.16);S(g,.07,lt,-.3,.25,.13,1,1,.5);}
  bake(g);const o=new T.Group();o.add(g);return o;}
 const CF=[
  {c:0x8a4ae8,e:2,horn:'cone',h:[1.45,1.3,1.15]},{c:0xff5a7a,e:1,horn:'antler',h:[1.2,1.55,1.05]},{c:0x26b8a8,e:2,horn:'stalk',h:[1.6,1.12,1.15]},{c:0xffa21f,e:3,horn:'crown',h:[1.35,1.42,1.1]},{c:0x3a7aff,e:2,horn:'ear',h:[1.5,1.25,1.15]},{c:0x4a4468,e:5,horn:'spike',h:[1.5,1.5,1.2]}];
 function monster(i){const f=CF[i],G=new T.Group(),m=M(f.c,.16),dk=M(tint(f.c,-.35),.2),lt=M(tint(f.c,.5),.2),[W,H,D]=f.h,body=G.body=new T.Group();G.add(body);const st=new T.Group();body.add(st);G.cf=f;
  S(st,1,m,0,H,0,W,H,D);S(st,.7,lt,0,H*.62,D*.42,W*.95,H*.72,D*.75);for(const d of[-1,1])S(st,.34,dk,d*W*.5,.12,D*.55,1.1,.55,1.4);
  for(let j=0;j<9;j++){const a=j*2.4;S(st,.13+.05*(j%3),dk,cos(a)*W*.8,H*1.25+sin(j*1.7)*H*.42,-.05-abs(sin(a))*.4+Math.sqrt(Math.max(0,1-(cos(a)*.8)**2-(.25+sin(j*1.7)*.42)**2))*D*.25,1,1,.4);}
  const top=H*1.93;
  if(f.horn==='cone')for(const d of[-1,1]){const k=K(st,.24,.85,M(0xffe6a8),d*W*.52,top-.05,0);k.rotation.z=-d*.45;}
  if(f.horn==='antler')for(const d of[-1,1]){for(let j=0;j<5;j++)S(st,.13-.012*j,M(0xffe6a8),d*(.35+j*.17),top-.05+j*.17,0);S(st,.13,M(0xffe6a8),d*.98,top+.32,0);S(st,.17,M(0xffc81f),d*1.08,top+.85,0);}
  if(f.horn==='crown'){C(st,.62,.56,.3,V.brass,0,top+.08);for(let j=0;j<7;j++){const a=j/7*PI*2;K(st,.14,.4,V.brass,cos(a)*.52,top+.4,sin(a)*.52);S(st,.08,M(COLS[j%4],.05),cos(a)*.52,top+.64,sin(a)*.52);}}
  if(f.horn==='ear')for(const d of[-1,1]){const e=S(st,.4,m,d*W*.72,top-.12,0,.62,1.55,.45);e.rotation.z=-d*.5;const q=S(st,.26,M(0xffa8c8),d*W*.72,top-.12,.12,.62,1.55,.45);q.rotation.z=-d*.5;}
  if(f.horn==='spike')for(let j=0;j<7;j++){const a=(j-3)*.36,k=K(st,.2,.62,M(0x9ae83a),sin(a)*W*.95,H+cos(a)*H*1.08,-.1);k.rotation.z=-a;}
  G.eyes=[];const eye=(x,y,z,r)=>{const e=new T.Group();e.position.set(x,y,z);body.add(e);S(e,r,wh);const p=new T.Group();e.add(p);S(p,r*.55,ink,0,0,r*.72,1,1,.62);S(p,r*.17,hi,r*.2,r*.22,r*1.0);S(p,r*.09,hi,-r*.2,-r*.16,r*1.02);const lid=S(e,r*1.07,m,0,0,0,1,1,1);lid.geometry=new T.SphereGeometry(r*1.07,24,12,0,PI*2,0,PI/2);lid.rotation.x=-1;e.p=p;e.lid=lid;G.eyes.push(e);};
  const ey=H*1.42,ez=D*.78;if(f.e===1)eye(0,ey+.05,ez,.5);if(f.e===3)[[-.55,0],[0,.22],[.55,0]].forEach(([x,y])=>eye(x,ey+y,ez-(x?.08:0),.29));if(f.e===5)[[-.72,.02,.22],[-.3,.24,.3],[.3,.24,.3],[.72,.02,.22],[0,-.12,.17]].forEach(([x,y,r])=>eye(x,ey+y,ez-abs(x)*.16+(r<.2?.18:0),r));
  if(f.e===2&&f.horn==='stalk')for(const d of[-1,1]){C(st,.13,.17,.7,m,d*.55,top+.2);eye(d*.55,top+.72,.05,.36);}else if(f.e===2)for(const d of[-1,1])eye(d*.45,ey,ez,.35);
  // the mouth: a dark hole that opens, a tongue, two rows of teeth
  const mo=G.mo=new T.Group();mo.position.set(0,H*(f.horn==='stalk'?1.05:.86),D*1.0);body.add(mo);G.hole=S(mo,.62,M(0x3a0a1e,.5),0,0,0,1,1,.28);G.ton=S(mo,.36,M(0xff6a8a,.2),0,-.2,.12,1.1,.5,.6);G.lip=R(mo,.62,.075,dk,0,0,.05);G.lip.scale.z=.8;G.tu=new T.Group();G.td=new T.Group();mo.add(G.tu,G.td);const nt=i===2?6:4;for(let j=0;j<nt;j++){const x=(j-(nt-1)/2)*(.86/nt);const a=K(G.tu,.085,.24,wh,x,-.08,.17,12);a.rotation.x=PI;if(j%2===(i%2)||i===5)K(G.td,.08,.2,wh,x*.9,.07,.17,12);}bake(G.tu);bake(G.td);
  G.arms=[-1,1].map(d=>{const a=new T.Group();a.position.set(d*W*.92,H*1.02,.15);body.add(a);S(a,.24,m,d*.12,-.32,.12,1,1.9,1);S(a,.26,dk,d*.2,-.78,.28);for(let j=0;j<3;j++)K(a,.06,.17,wh,d*.2+(j-1)*.13,-.88,.5,10).rotation.x=PI/2;bake(a);a.s=d;return a;});
  bake(st);G.H=H;G.top=top;return G;}
 return{snack,monster,COLS,M,S,C,K,R,B,tint};}
