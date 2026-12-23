// The marble characters. Everything is drawn in code: no downloaded models.
import * as THREE from 'three';import {paint,wobble} from './ink.js';
export const C={ink:0x1a0f38,gold:0xffd23f,mint:0x5dff7a,pink:0xff5fa8,sky:0x4fc3ff};
let grad;function ramp(){if(grad)return grad;grad=new THREE.DataTexture(new Uint8Array([95,95,95,255,178,178,178,255,255,255,255,255]),3,1);grad.minFilter=grad.magFilter=THREE.NearestFilter;grad.needsUpdate=true;return grad;}
export const toon=(color,o={},own=true)=>paint(new THREE.MeshToonMaterial({color,gradientMap:ramp(),...o}),own);
const line=wobble(new THREE.MeshBasicMaterial({color:C.ink,side:THREE.BackSide}),.012);
const G={};const geo=(k,f)=>G[k]??=f();
export function part(g,mat,{p=[0,0,0],s=[1,1,1],r=[0,0,0],o=.045}={}){const a=new THREE.Group(),m=new THREE.Mesh(g,mat);m.castShadow=true;a.add(m);
  if(o){g.computeBoundingSphere();const l=new THREE.Mesh(g,line),q=g.boundingSphere.radius;l.scale.set(1+o/(q*s[0]),1+o/(q*s[1]),1+o/(q*s[2]));a.add(l);}
  a.position.set(...p);a.scale.set(...s);a.rotation.set(...r);a.mesh=m;return a;}
const LOOK={zip:{a:'#ffcf24',b:'#ff8a1f',eye:'#2a1457'},tonk:{a:'#5b8def',b:'#2f55b8',eye:'#14204a'},pogo:{a:'#ff6fb5',b:'#d83c8f',eye:'#4a1038'},grudge:{a:'#58c84d',b:'#2b7f3c',eye:'#7a0f1c'}};
function skin(kind){const c=document.createElement('canvas');c.width=512;c.height=256;const x=c.getContext('2d'),L=LOOK[kind];x.fillStyle=L.a;x.fillRect(0,0,512,256);x.fillStyle=L.b;
  if(kind==='zip')for(let i=0;i<6;i++){const X=i*85.3+20;x.beginPath();x.moveTo(X+30,40);x.lineTo(X,140);x.lineTo(X+26,140);x.lineTo(X+8,222);x.lineTo(X+58,112);x.lineTo(X+32,112);x.lineTo(X+52,40);x.fill();}
  if(kind==='tonk'){x.fillRect(0,98,512,60);x.fillStyle='#dfe8ff';for(let i=0;i<12;i++){x.beginPath();x.arc(i*42.7+21,128,9,0,7);x.fill();}}
  if(kind==='pogo')for(let j=0;j<4;j++)for(let i=0;i<8;i++){x.beginPath();x.ellipse(i*64+(j%2)*32+16,40+j*58,17,15,0,0,7);x.fill();}
  if(kind==='grudge')for(let i=0;i<8;i++){x.beginPath();x.moveTo(i*64,0);x.lineTo(i*64+38,0);x.lineTo(i*64+19,120);x.fill();x.beginPath();x.moveTo(i*64+32,256);x.lineTo(i*64+70,256);x.lineTo(i*64+51,146);x.fill();}
  const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;t.anisotropy=4;return t;}
const sph=()=>geo('s',()=>new THREE.SphereGeometry(1,40,28)),box=()=>geo('b',()=>new THREE.BoxGeometry(1,1,1));

// returns {root, roll, face, ...}: "roll" spins like a real rolling ball, "face" keeps looking at the rival
export function marble(kind,r=1){
  const root=new THREE.Group(),sq=new THREE.Group(),roll=new THREE.Group(),face=new THREE.Group();root.add(sq);sq.scale.setScalar(r);sq.add(roll,face);
  const body=part(sph(),toon(0xffffff,{map:skin(kind)}),{o:.05});roll.add(body);
  const white=toon(0xffffff),dark=new THREE.MeshBasicMaterial({color:LOOK[kind].eye}),shine=new THREE.MeshBasicMaterial({color:0xffffff}),main=toon(new THREE.Color(LOOK[kind].a)),sec=toon(new THREE.Color(LOOK[kind].b));
  const big=kind==='pogo'?1.18:kind==='tonk'?.86:1,lids=[];
  for(const s of[-1,1]){const e=new THREE.Group();e.position.set(s*.34,.2,.82);e.rotation.y=s*.36;e.scale.setScalar(big);
    e.add(part(sph(),white,{s:[.27,.33,.15],o:.035}));const p=new THREE.Mesh(sph(),dark);p.scale.set(.14,.19,.08);p.position.set(-s*.05,-.02,.12);e.add(p);
    const h=new THREE.Mesh(sph(),shine);h.scale.setScalar(.05);h.position.set(-s*.05+.05,.08,.2);e.add(h);
    if(kind==='grudge'||kind==='tonk'){const l=part(geo('lid',()=>new THREE.SphereGeometry(1,24,12,0,Math.PI*2,0,Math.PI/2)),sec,{s:[.3,.34,.2],r:[.15,0,s*(kind==='grudge'?.42:.05)],p:[0,kind==='grudge'?.06:.1,.02],o:.02});e.add(l);}
    face.add(e);lids.push(e);}
  const brow=(s,rot,y)=>face.add(part(box(),new THREE.MeshBasicMaterial({color:C.ink}),{p:[s*.36,y,.86],s:[.42,.1,.12],r:[-.4,s*.36,s*rot],o:0}));
  if(kind==='zip'||kind==='grudge'){const a=kind==='grudge'?.5:.3;brow(-1,a,.62);brow(1,a,.62);}
  const mouth=new THREE.Mesh(new THREE.TorusGeometry(kind==='pogo'?.2:.2,.04,8,20,Math.PI),new THREE.MeshBasicMaterial({color:C.ink}));mouth.position.set(0,kind==='grudge'?-.42:-.2,kind==='grudge'?.95:.99);mouth.rotation.set(kind==='grudge'?.1:.3,0,kind==='grudge'?0:Math.PI);face.add(mouth);
  if(kind==='grudge')for(const s of[-1,1])face.add(part(geo('c4',()=>new THREE.ConeGeometry(1,2,4)),white,{p:[s*.1,-.3,1.0],s:[.05,.06,.05],o:.02}));
  if(kind==='pogo'){const t=new THREE.Mesh(sph(),toon(0xff3f6e));t.scale.set(.11,.13,.05);t.position.set(.05,-.41,.94);face.add(t);}
  const top=new THREE.Group();face.add(top);
  if(kind==='zip'){const sh=new THREE.Shape([[0,0],[.34,.52],[.12,.5],[.42,1.1],[-.2,.42],[.04,.44],[-.2,0]].map(q=>new THREE.Vector2(...q)));const g=new THREE.ExtrudeGeometry(sh,{depth:.12,bevelEnabled:false});g.translate(0,0,-.06);
      top.add(part(g,toon(0xfff27a),{p:[-.05,.92,0],r:[0,-.5,.12],s:[1.15,1.15,1.15],o:.05}));for(const s of[-1,1])top.add(part(sph(),sec,{p:[s*.95,-.05,.1],s:[.16,.2,.2]}));}
  if(kind==='tonk'){top.add(part(geo('dome',()=>new THREE.SphereGeometry(1,36,14,0,Math.PI*2,0,Math.PI*.36)),toon(0xc9d4ea),{s:[1.09,1.09,1.09],p:[0,.02,0]}));top.add(part(geo('tor',()=>new THREE.TorusGeometry(1,.09,10,40)),toon(0x8b9cc4),{p:[0,.47,0],r:[Math.PI/2,0,0],s:[.99,.99,1]}));top.add(part(geo('cy',()=>new THREE.CylinderGeometry(1,1,1,20)),toon(C.gold),{p:[0,1.16,0],s:[.2,.18,.2]}));for(let i=0;i<6;i++){const a=i*Math.PI/3+.5;top.add(part(sph(),toon(C.gold),{p:[Math.cos(a)*1.02,.47,Math.sin(a)*1.02],s:[.1,.1,.1],o:.02}));}}
  if(kind==='pogo'){const pts=[];for(let i=0;i<=70;i++){const u=i/70,a=u*Math.PI*8;pts.push(new THREE.Vector3(Math.cos(a)*.24,u*.62,Math.sin(a)*.24));}
      top.add(part(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts),120,.055,8),toon(0xe6ecff),{p:[0,.93,0],o:.03}));top.add(part(sph(),toon(C.sky),{p:[0,1.68,0],s:[.26,.26,.26]}));for(const s of[-1,1]){const b=new THREE.Mesh(sph(),toon(0xff9ccb));b.scale.set(.15,.09,.05);b.position.set(s*.62,-.1,.76);b.rotation.y=s*.6;face.add(b);}}
  if(kind==='grudge')for(const s of[-1,1]){const g=new THREE.ConeGeometry(.22,.75,14);top.add(part(g,toon(0xf4ead2),{p:[s*.62,.98,.05],r:[0,0,-s*.55]}));top.add(part(geo('tor2',()=>new THREE.TorusGeometry(1,.24,8,20)),toon(C.gold),{p:[s*.55,.84,.05],r:[Math.PI/2,s*.55,0],s:[.2,.2,.2],o:.03}));}
  return{root,sq,roll,face,top,body:body.mesh,eyes:lids};
}
export function lights(scene,size=13){scene.add(new THREE.HemisphereLight(0xcdbcff,0x3a2470,1.5));const s=new THREE.DirectionalLight(0xfff1d0,2.6);s.position.set(-6,15,8);s.castShadow=true;s.shadow.mapSize.set(1024,1024);Object.assign(s.shadow.camera,{left:-size,right:size,top:size,bottom:-size,near:1,far:45});s.shadow.bias=-.0008;s.shadow.normalBias=.03;scene.add(s);const r=new THREE.DirectionalLight(0x7fd4ff,1.4);r.position.set(8,5,-9);scene.add(r);return s;}
export{THREE};
