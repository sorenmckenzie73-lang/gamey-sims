// 30 glossy animals, each with one thing about the face you can't miss, and the pictures their names turn into.
import{T}from'../../core/three/gloss3d.js';const{PI,sin,cos}=Math;
export function makeFolk(V){const mc={},L=(c,o={})=>mc[c+JSON.stringify(o)]??=V.lac(c,{roughness:.2,...o}),ink=L(0x17122c,{roughness:.08}),wh=L(0xffffff),hi=new T.MeshBasicMaterial({color:0xffffff}),pink=L(0xff9ab4),tint=(c,k)=>{const q=new T.Color(c);return(k>0?q.lerp(new T.Color(0xffffff),k):q.multiplyScalar(1+k)).getHex();},
  S=(p,r,m,x,y,z,a=1,b=1,c=1)=>{const q=V.mesh(new T.SphereGeometry(r,20,15),m,x,y,z,p);q.scale.set(a,b,c);q.castShadow=r>.4;return q;},C=(p,r0,r1,h,m,x,y,z,n=20)=>{const q=V.mesh(new T.CylinderGeometry(r0,r1,h,n),m,x,y,z,p);q.castShadow=false;return q;},R=(p,r,t,m,x,y,z,arc=PI*2)=>{const q=V.mesh(new T.TorusGeometry(r,t,10,30,arc),m,x,y,z,p);q.castShadow=false;return q;},K=(p,r,h,m,x,y,z,n=20)=>{const q=V.mesh(new T.ConeGeometry(r,h,n),m,x,y,z,p);q.castShadow=false;return q;};
 const flower=(p,x,y,z,s,c,m=0xffd23f)=>{const g=new T.Group();g.position.set(x,y,z);g.scale.setScalar(s);p.add(g);for(let i=0;i<6;i++){const a=i/6*PI*2;S(g,.2,L(c),cos(a)*.24,sin(a)*.24,0,1,1,.45);}S(g,.15,L(m),0,0,.08);return g;};
 const bow=(p,x,y,z,s,c)=>{const g=new T.Group();g.position.set(x,y,z);g.scale.setScalar(s);p.add(g);for(const d of[-1,1]){const q=K(g,.26,.46,L(c),d*.27,0,0);q.rotation.z=d*PI/2;q.scale.z=.6;}S(g,.13,L(tint(c,-.25)),0,0,.06);return g;};
 function animal(w,cold=0){const G=new T.Group(),M=L(w.c),lt=L(tint(w.c,.55)),dk=L(tint(w.c,-.35)),sp=w.sp;G.w=w;S(G,.86,M,0,.72,0,1,1.18,.86);S(G,.6,lt,0,.7,.42,.92,1.18,.62);for(const d of[-1,1])S(G,.27,dk,d*.36,-.24,.3,1,.6,1.4);for(const d of[-1,1]){const a=S(G,.25,M,d*.86,.95,.3,.8,1.5,.8);a.rotation.z=d*.35;}
  const H=G.head=new T.Group();H.position.set(0,2.05,.05);G.add(H);const wide=sp==='pig'||sp==='bear'||sp==='frog'?1.1:sp==='fox'||sp==='mouse'?.98:1.02;S(H,.84,M,0,0,0,wide,.93,.94);let ey=.14,ex=.33,ez=.7,er=.135;
  if(sp==='rabbit')for(const d of[-1,1]){const e=S(H,.26,M,d*.36,1.15,-.05,.8,2.5,.55);e.rotation.z=-d*.14;const i=S(H,.17,pink,d*.36,1.17,.09,.75,2.6,.4);i.rotation.z=-d*.14;}
  if(sp==='cat')for(const d of[-1,1]){const e=K(H,.32,.58,M,d*.5,.78,0,4);e.rotation.set(0,PI/4,-d*.28);const i=K(H,.18,.36,pink,d*.49,.75,.15,4);i.rotation.set(0,PI/4,-d*.28);}
  if(sp==='bear')for(const d of[-1,1]){S(H,.29,M,d*.62,.62,0,1,1,.65);S(H,.17,lt,d*.62,.62,.14,1,1,.5);}
  if(sp==='fox')for(const d of[-1,1]){const e=K(H,.4,.82,M,d*.52,.82,0,4);e.rotation.set(0,PI/4,-d*.32);const i=K(H,.24,.5,L(0x2a1a24),d*.53,.86,.14,4);i.rotation.set(0,PI/4,-d*.32);S(H,.36,wh,d*.42,-.24,.52,1,.8,.6);}
  if(sp==='elephant'){for(const d of[-1,1]){S(H,.62,M,d*1.05,.08,-.12,1,1.15,.25);S(H,.45,L(tint(w.c,.35)),d*1.05,.05,.02,1,1.15,.2);}for(let i=0;i<6;i++)S(H,.23-i*.015,M,0,-.16-i*.16,.84+sin(i*.55)*.2);}
  if(sp==='pig')for(const d of[-1,1]){const e=K(H,.28,.5,M,d*.5,.76,.12,4);e.rotation.set(.75,PI/4,-d*.2);}
  if(sp==='frog'){for(const d of[-1,1])S(H,.31,M,d*.42,.68,.18);ey=.74;ex=.42;ez=.42;er=.17;}
  if(sp==='mouse')for(const d of[-1,1]){S(H,.46,M,d*.72,.66,-.08,1,1,.35);S(H,.32,pink,d*.72,.66,.05,1,1,.3);}
  if(sp==='owl'){for(const d of[-1,1]){const e=K(H,.2,.5,dk,d*.5,.85,.05);e.rotation.z=-d*.4;S(H,.36,wh,d*.33,.12,.55,1,1,.55);}const b=K(H,.15,.34,L(0xff9a1f),0,-.12,.86);b.rotation.x=PI*.78;ez=.77;er=.16;}
  if(sp==='duck'){for(const y of[-.13,-.25]){const b=S(H,.34,L(0xff8a1f),0,y,.86,1.15,.32,.9);}for(let i=0;i<3;i++){const t=S(H,.1,M,(i-1)*.12,.9+(i===1?.08:0),-.05,.7,1.7,.7);t.rotation.z=-(i-1)*.4;}}
  if(sp==='lion')for(let i=0;i<14;i++){const a=i/14*PI*2;S(H,.36,L(0xa8501c),cos(a)*.92,sin(a)*.86,-.22,1,1,.8);}
  if(!['owl','duck','elephant','frog'].includes(sp)){S(H,.34,sp==='pig'?pink:sp==='fox'?wh:lt,0,-.2,.66,sp==='pig'?.95:1.15,.75,.75);if(sp==='pig')for(const d of[-1,1])S(H,.055,L(0xb04a68),d*.11,-.18,.93);else S(H,.105,ink,0,-.06,.95,1.25,.85,.8);}
  G.eyes=[];for(const d of[-1,1]){const e=S(H,er,ink,d*ex,ey,ez,1,1.2,.6);G.eyes.push(e);const h=S(H,.045,hi,d*ex+.045,ey+.06,ez+er*.62);S(H,.12,pink,d*.55,-.18,.58,1,.6,.4);}
  G.mouth=R(H,sp==='frog'?.3:.12,.026,ink,0,sp==='frog'?-.02:-.3,sp==='frog'?.8:.87,PI);G.mouth.rotation.z=PI;if(['owl','duck','elephant'].includes(sp))G.mouth.visible=false;
  const f=w.f,red=0xf0305a;
  if(f==='glasses'){for(const d of[-1,1]){R(H,.27,.05,L(w.id===0?red:w.id===10?0x2f7dff:0x2ac08a),d*ex,ey+.01,ez+.16);const g=S(H,.25,L(0xd8f0ff,{roughness:.02}),d*ex,ey,ez+.12,1,1,.08);g.material=new T.MeshStandardMaterial({color:0xd8f0ff,transparent:true,opacity:.22,roughness:.02});}const b=C(H,.03,.03,.2,L(w.id===0?red:w.id===10?0x2f7dff:0x2ac08a),0,ey+.03,ez+.2);b.rotation.z=PI/2;}
  if(f==='bow')bow(H,.4,.86,.3,1.35,w.id===1?0x2f7dff:0xffc21a);
  if(f==='moustache')for(const d of[-1,1]){const m=S(H,.2,L(0x2a1a12,{roughness:.4}),d*.22,-.2,1,1.5,.7,.6);m.rotation.z=d*.3;const t=S(H,.09,L(0x2a1a12,{roughness:.4}),d*.52,-.1,.92,1,1.3,.8);t.rotation.z=-d*.5;}
  if(f==='crown'){C(H,.42,.38,.24,V.brass,0,.9,.02,24);for(let i=0;i<7;i++){const a=i/7*PI*2;K(H,.1,.32,V.brass,cos(a)*.36,1.14,.02+sin(a)*.36);S(H,.06,L([red,0x2f7dff][i%2]),cos(a)*.36,1.32,.02+sin(a)*.36);}}
  if(f==='tie'){const k=K(G,.16,.2,L(red),0,1.24,.8,4);k.rotation.x=PI;const t=V.mesh(new T.BoxGeometry(.24,.72,.07),L(red),0,.82,.9,G);t.castShadow=false;for(let i=0;i<3;i++){const s=V.mesh(new T.BoxGeometry(.25,.07,.08),wh,0,1-i*.2,.9,G);s.rotation.z=.4;s.castShadow=false;}}
  if(f==='flower')flower(H,.62,.62,.38,1.5,w.id===5?0xffffff:0xff5a9a);
  if(f==='cap'){const c=L(w.id===6?red:0x2f7dff),q=V.mesh(new T.SphereGeometry(.62,24,12,0,PI*2,0,PI/2),c,0,sp==='frog'?.72:.5,-.06,H);q.scale.y=.75;const b=S(H,.42,c,0,sp==='frog'?.78:.56,.58,1.1,.12,.85);S(H,.07,wh,0,sp==='frog'?1.2:.98,-.06);}
  if(f==='necklace')for(let i=0;i<9;i++){const a=PI*(.12+.76*i/8);S(G,.115,L(0xf8f4ff,{roughness:.05}),cos(a)*.62,1.42-sin(a)*.24,.42+sin(a)*.42);}
  if(f==='beard')for(let i=0;i<9;i++){const a=PI*(.04+.92*i/8);S(H,.25,L(w.id===8?0xc8501a:0xf4f0ea,{roughness:.45}),cos(a)*.6,-.28-sin(a)*.34,.44+sin(a)*.3);}
  if(f==='hat'){const c=w.id===9?0x2a2440:0x8a5a2a;C(H,.8,.8,.07,L(c),0,.68,0,28);C(H,.46,.5,.6,L(c),0,.98,0,28);C(H,.51,.51,.14,L(w.id===9?red:0xffc21a),0,.78,0,28);}
  if(f==='collar'){const q=R(G,.58,.1,L(red),0,1.38,.12);q.rotation.x=PI/2-.15;const b=S(G,.17,V.brass,0,1.24,.72);}
  if(f==='patch'){S(H,.22,ink,-ex,ey,ez+.06,1,1.05,.5);const b=R(H,.86,.035,ink,0,.12,0);b.rotation.set(.1,.1,.42);b.scale.set(1.02,.95,1);}
  if(f==='scarf'&&!cold){const c=L(w.id===13?0x2aa85a:0x7a3ae0),q=R(G,.55,.17,c,0,1.36,.1);q.rotation.x=PI/2;const t=V.mesh(new T.BoxGeometry(.28,.75,.12),c,.32,.98,.76,G);t.rotation.z=.12;t.castShadow=false;}
  if(f==='earrings')for(const d of[-1,1]){const x=sp==='elephant'?1.2:.86,y=sp==='elephant'?-.62:-.22;R(H,.15,.04,V.brass,d*x,y,.12);S(H,.08,L(w.id===14?0x2ad0c0:red),d*x,y-.17,.12);}
  if(f==='beret'){const b=S(H,.62,L(red),.08,.72,-.02,1.05,.38,1);b.rotation.z=-.2;C(H,.03,.03,.16,L(red),.12,1,0);}
  if(f==='eyebrows')for(const d of[-1,1]){const b=S(H,.2,L(0x2a1408,{roughness:.4}),d*.34,.46,.72,1.5,.55,.6);b.rotation.z=d*.28;}
  if(f==='headphones'){const b=R(H,.9,.08,L(0x2a2440),0,.08,0,PI);for(const d of[-1,1]){const c=C(H,.29,.29,.22,L(w.id===20?0x2f7dff:0xff4a8a),d*.92,0,0,24);c.rotation.z=PI/2;}}
  if(f==='bowtie')bow(G,0,1.3,.82,1.1,0x2f7dff);
  if(cold){const c=[0x2f7dff,red,0x2aa85a,0xffa01f][w.id%4],y=sp==='frog'?.85:.5;const q=V.mesh(new T.SphereGeometry(.72,24,12,0,PI*2,0,PI/2),L(c,{roughness:.5}),0,y,-.04,H);q.scale.y=.95;const r=R(H,.68,.13,wh,0,y,-.04);r.rotation.x=PI/2;S(H,.2,wh,0,y+.76,-.04);const s=R(G,.55,.18,L(c,{roughness:.5}),0,1.36,.1);s.rotation.x=PI/2;}
  G.fp={glasses:[0,.5,1],moustache:[0,-.2,1.2],beard:[0,-.7,1],patch:[-.33,.2,1],eyebrows:[0,.55,1],tie:[0,-1.1,1.1],bowtie:[0,-.75,1.1],necklace:[0,-.8,1.1],collar:[0,-.8,1],scarf:[0,-.8,1],earrings:[.95,-.5,.4],headphones:[.95,.1,.4]}[f]||[.1,1.15,.4];return G;}
 // what the names turn into
 function token(w){const G=new T.Group(),p=w.pic,red=L(0xf0305a);if(V.m[p]){const q=V.put(p,0,0,0,0,1,{to:G,coat:.8}),b=new T.Box3().setFromObject(q),v=b.getSize(new T.Vector3()),c=b.getCenter(new T.Vector3()),k=1.05/Math.max(v.x,v.y,v.z);q.scale.setScalar(k);q.position.set(-c.x*k,-c.y*k,-c.z*k);return G;}
  if(p==='rose'){for(let i=0;i<9;i++){const a=i*2.4,r=.05+i*.035;S(G,.17,L([0xf0305a,0xff5a7a][i%2]),cos(a)*r,.2+sin(a)*r,.12-i*.02,1,1,.6);}C(G,.035,.035,.7,L(0x2aa85a),0,-.25,0);S(G,.15,L(0x2aa85a),.15,-.2,0,1.3,.5,.4);}
  if(p==='daisy'){flower(G,0,.12,0,1.5,0xffffff);C(G,.035,.035,.6,L(0x2aa85a),0,-.5,-.05);}
  if(p==='coin'){const c=C(G,.48,.48,.12,V.brass,0,0,0,36);c.rotation.x=PI/2;R(G,.36,.035,V.brass,0,0,.07);}
  if(p==='sausage'){const c=V.mesh(new T.CapsuleGeometry(.17,.75,8,18),L(0xc84a2a),0,.06,.1,G);c.rotation.z=PI/2+.2;for(const y of[-.1,.12]){const b=V.mesh(new T.CapsuleGeometry(.17,.6,8,18),L(0xf0b060,{roughness:.4}),0,y-.08,-.06,G);b.rotation.z=PI/2+.2;}}
  if(p==='ruby'){const q=V.mesh(new T.OctahedronGeometry(.52,0),V.lac(0xf0143c,{flatShading:true,roughness:.05,emissive:new T.Color(0x500010)}),0,0,0,G);q.scale.y=.85;}
  if(p==='pearl'){S(G,.34,L(0xf8f4ff,{roughness:.03}),0,.08,.1);S(G,.55,L(0xffb0c8),0,-.2,0,1,.3,.7);}
  if(p==='olive'){S(G,.42,L(0x7a9a2a),0,0,0,1.25,1,1);S(G,.13,red,.5,0,0);}
  if(p==='bell'){const pts=[[.5,-.35],[.44,-.28],[.32,.05],[.25,.3],[.1,.42],[.001,.44]].map(q=>new T.Vector2(...q));V.mesh(new T.LatheGeometry(pts,28),V.brass,0,0,0,G);S(G,.11,V.brass,0,-.4,0);R(G,.09,.03,V.brass,0,.5,0);}
  if(p==='holly'){for(const d of[-1,1]){const l=S(G,.34,L(0x1f8a3a),d*.32,.05,0,1.35,.6,.25);l.rotation.z=d*.35;}for(const[x,y]of[[-.1,-.1],[.12,-.08],[0,.1]])S(G,.13,red,x,y,.15);}
  if(p==='sweet'){S(G,.32,L(0xff4a9a),0,0,0);for(const d of[-1,1]){const k=K(G,.26,.34,L(0xffa0d0),d*.48,0,0);k.rotation.z=d*PI/2;}R(G,.3,.05,wh,0,0,0).rotation.y=.6;}
  if(p==='cliff'){const q=V.mesh(new T.DodecahedronGeometry(.45,0),V.lac(0xa8947a,{flatShading:true}),-.12,-.05,0,G);q.scale.set(.9,1.3,.8);S(G,.4,L(0x5ab84a),-.12,.52,0,1,.25,.9);}
  if(p==='sun'){S(G,.34,L(0xffc21a,{emissive:new T.Color(0x604000)}),0,0,0);for(let i=0;i<9;i++){const a=i/9*PI*2,k=K(G,.09,.24,L(0xff9a1f),cos(a)*.5,sin(a)*.5,0);k.rotation.z=a-PI/2;}}
  if(p==='fire'){for(const[x,h,r,c]of[[-.2,.6,.2,0xff5a1f],[.2,.7,.2,0xff5a1f],[0,1,.27,0xff8a1f],[0,.6,.16,0xffe07a]])K(G,r,h,new T.MeshBasicMaterial({color:c}),x,h/2-.45,c===0xffe07a?.16:0);}
  return G;}
 function dish(d){const G=new T.Group(),pl=(r=.62)=>{V.lathe([[.001,.02],[r*.6,.02],[r,.13],[r+.02,.15],[r*.98,.17],[r*.6,.07],[.001,.07]],L(0xffffff),0,0,0,36,G);R(G,r*.86,.018,L(0x2f9bff),0,.145,0).rotation.x=PI/2;},bowl=c=>{V.lathe([[.001,0],[.28,0],[.33,.05],[.6,.34],[.64,.42],[.58,.42],[.4,.14],[.001,.1]],L(c),0,0,0,36,G);};
  if(d==='soup'){bowl(0x2f7dff);C(G,.55,.5,.05,L(0xf0502a,{roughness:.05}),0,.36,0,32);for(let i=0;i<4;i++)S(G,.05,L(0x3fae4a),cos(i*2)*.25,.4,sin(i*2)*.25,1.4,.4,.8);}
  if(d==='stew'){bowl(0x8a4a24);C(G,.55,.5,.05,L(0x7a3a14),0,.36,0,32);for(const[x,z,c]of[[-.2,.1,0xff8a1f],[.2,.15,0xf0d8a0],[0,-.2,0x4aa84a],[.25,-.15,0xff8a1f],[-.28,-.15,0xf0d8a0]])S(G,.13,L(c),x,.42,z,1,.8,1);}
  if(d==='salad'){bowl(0xffc21a);for(let i=0;i<11;i++){const a=i*2.4,r=.1+i*.035;S(G,.17,L([0x5ac850,0x3fa83a,0x8ae05a][i%3]),cos(a)*r,.45+(i%3)*.05,sin(a)*r,1.2,.6,1);}for(const[x,z]of[[-.2,.2],[.24,.05],[0,-.24]])S(G,.12,L(0xf0304a),x,.62,z);}
  if(d==='burger'){pl();S(G,.46,L(0xe8963a),0,.3,0,1,.35,1);C(G,.48,.48,.13,L(0x6a3014),0,.42,0,28);const c=V.mesh(new T.BoxGeometry(.8,.05,.8),L(0xffc21a),0,.51,0,G);c.rotation.y=.5;C(G,.52,.5,.06,L(0x5ac850),0,.56,0,12);const t=V.mesh(new T.SphereGeometry(.48,26,12,0,PI*2,0,PI/2),L(0xe8963a),0,.6,0,G);t.scale.y=.75;for(let i=0;i<7;i++)S(G,.035,wh,cos(i*2.4)*.26,.89-(i%2)*.05,sin(i*2.4)*.26);}
  if(d==='pie'){pl();C(G,.52,.42,.26,L(0xd8863a,{roughness:.45}),0,.22,0,32);C(G,.47,.47,.03,L(0xa01a3a),0,.35,0,32);for(let i=-1;i<2;i++)for(const q of[0,1]){const b=V.mesh(new T.BoxGeometry(.98-Math.abs(i)*.14,.05,.09),L(0xf0b060,{roughness:.45}),q?i*.27:0,.38,q?0:i*.27,G);b.rotation.y=q?PI/2:0;}R(G,.5,.065,L(0xf0b060,{roughness:.45}),0,.36,0).rotation.x=PI/2;}
  if(d==='cake'){pl();C(G,.44,.44,.24,L(0x7a3a1a),0,.24,0,32);C(G,.45,.45,.06,wh,0,.39,0,32);C(G,.44,.44,.22,L(0x7a3a1a),0,.53,0,32);C(G,.47,.47,.09,L(0xff9ac8),0,.68,0,32);for(let i=0;i<7;i++){const a=i/7*PI*2;S(G,.09,L(0xff9ac8),cos(a)*.44,.6,sin(a)*.44,1,1.5,1);}S(G,.12,L(0xf0143c),0,.82,0);}
  if(d==='coffee'){pl(.5);C(G,.34,.28,.5,wh,0,.36,0,30);C(G,.31,.31,.02,L(0x4a2410),0,.61,0,30);R(G,.15,.05,wh,.4,.38,0);for(let i=0;i<3;i++)S(G,.07,wh,(i-1)*.1,.63,(i%2)*.08,1,.35,1);}
  if(d==='pasta'){pl();for(let i=0;i<7;i++){const q=R(G,.3-i*.03,.045,L(0xffd878),sin(i*2)*.05,.2+i*.045,cos(i*2)*.05);q.rotation.set(PI/2+sin(i)*.3,cos(i)*.3,0);}S(G,.24,L(0xe0302a),0,.5,0,1.1,.5,1.1);S(G,.12,L(0x8a4a24),.1,.62,.05);S(G,.1,L(0x3fae4a),-.12,.62,0,1.3,.4,.8);}
  if(d==='fish'){pl();S(G,.4,L(0x5ab0e0),.02,.26,0,1.2,.5,.55);const t=K(G,.24,.34,L(0x5ab0e0),-.55,.27,0,4);t.rotation.z=-PI/2;S(G,.045,ink,.34,.35,.16);S(G,.2,L(0xffe03a),.25,.18,.42,1,.45,.7);S(G,.14,L(0x3fae4a),-.2,.2,.38,1.4,.5,.8);}
  if(d==='pudding'){pl();const t=V.mesh(new T.SphereGeometry(.46,28,18),L(0x4a2010),0,.46,0,G);t.scale.y=.9;const c=V.mesh(new T.SphereGeometry(.475,28,12,0,PI*2,0,PI*.36),L(0xfff6e8),0,.47,0,G);c.scale.y=.92;for(let i=0;i<6;i++){const a=i/6*PI*2+.2;S(G,.075,L(0xfff6e8),cos(a)*.42,.6-(i%2)*.09,sin(a)*.42,1,1.9,1);}for(const d of[-1,1])S(G,.12,L(0x1f8a3a),d*.13,.93,0,1.4,.5,.6);S(G,.07,red2(),0,.95,.05);}
  return G;}
 const red2=()=>L(0xf0143c);return{animal,token,dish};}
