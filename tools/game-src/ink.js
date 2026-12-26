// The hand-made look, shared by everything that is drawn: pencil hatching in the shade, uneven paint, and ink lines that are "redrawn" 7 times a second.
import * as THREE from 'three';import*as soft from'../factory/soft/looks.js';
export const T={value:0},LOW={value:0};let calm=false;try{calm=matchMedia('(prefers-reduced-motion: reduce)').matches}catch{}
export const boil=t=>{T.value=calm?0:Math.floor(t*7)%64;};
const NOISE=`float hs(vec3 p){p=fract(p*.3183+.1);p*=17.;return fract(p.x*p.y*p.z*(p.x+p.y+p.z));}
float ns(vec3 x){vec3 i=floor(x),f=fract(x);f=f*f*(3.-2.*f);return mix(mix(mix(hs(i),hs(i+vec3(1,0,0)),f.x),mix(hs(i+vec3(0,1,0)),hs(i+vec3(1,1,0)),f.x),f.y),mix(mix(hs(i+vec3(0,0,1)),hs(i+vec3(1,0,1)),f.x),mix(hs(i+vec3(0,1,1)),hs(i+vec3(1,1,1)),f.x),f.y),f.z);}`;
// paint + pencil on a toon material. "own" keeps the marks stuck to a moving thing instead of the world.
export function paint(m,own=false){m.onBeforeCompile=s=>{s.uniforms.uT=T;s.uniforms.uL=LOW;
  s.vertexShader=s.vertexShader.replace('#include <common>','#include <common>\nvarying vec3 vInk;').replace('#include <fog_vertex>',`#include <fog_vertex>\nvInk=${own?'transformed*1.4':'(modelMatrix*vec4(transformed,1.)).xyz'};`);
  s.fragmentShader=s.fragmentShader.replace('#include <common>','#include <common>\nvarying vec3 vInk;uniform float uT,uL;'+NOISE).replace('#include <color_fragment>',`#include <color_fragment>
  if(uL<.5){float a=ns(vInk*1.1),b=ns(vInk*vec3(5.,2.2,5.)+9.);float k=(a-.5)*.2+(b-.5)*.13;diffuseColor.rgb*=1.+k;diffuseColor.rgb=mix(diffuseColor.rgb,diffuseColor.rgb*vec3(1.05,.99,.93),a);}`)
  .replace('#include <opaque_fragment>',`if(uL<.5){vec3 dk=vec3(.3333);float lit=dot(reflectedLight.directDiffuse,dk)/max(.004,dot(diffuseColor.rgb,dk));
    float shade=1.-smoothstep(.36,.62,lit);
    // two passes of short pencil strokes. They sit at a slant, stop and start, and press harder in places
    float F=${own?'9.':'10.'};vec3 u=vInk;float q=(u.x*.62+u.y*.9+u.z*.58)*F+(ns(u*1.3)-.5)*.9,al=(u.x*-.7+u.y*.55-u.z*.72);
    float w=fwidth(q),id=floor(q),ln=abs(fract(q)-.5)*2.;float brk=ns(vec3(id*1.7,al*2.1+hs(vec3(id,2.,uT))*.25,3.));float th=(.16+.34*brk)*smoothstep(.22,.42,brk);
    float h=1.-smoothstep(th-w*1.4,th+w*1.4,ln);h*=shade*(1.-smoothstep(.45,1.1,w));
    outgoingLight=mix(outgoingLight,outgoingLight*vec3(.34,.27,.44)+vec3(.01,.004,.02),h*${own?'.5':'.85'});
    outgoingLight*=.965+.07*hs(vec3(floor(gl_FragCoord.xy*.5),1.));}
  #include <opaque_fragment>`);};m.customProgramCacheKey=()=>'paint'+own;return m;}
// outline material: every corner drifts a little and the line changes weight along the way
export function wobble(m,amp=.007){m.onBeforeCompile=s=>{s.uniforms.uT=T;s.vertexShader=s.vertexShader.replace('#include <common>','#include <common>\nuniform float uT;').replace('#include <begin_vertex>',`#include <begin_vertex>
  {vec3 p=position*vec3(41.,67.,29.);float t=uT*2.399;transformed+=vec3(sin(p.x+p.y+t),sin(p.y+p.z+t*1.7+1.),sin(p.z+p.x+t*1.3+2.))*${amp.toFixed(4)};transformed*=1.+.006*sin(p.x*.31+p.z*.17+t);}`);};m.customProgramCacheKey=()=>'wob'+amp;return m;}

// the sky is a sheet of paper: flat colour, tooth, and big lazy crayon strokes
export function paperSky(){const u={uT:T,a:{value:new THREE.Color()},b:{value:new THREE.Color()},dark:{value:0}};const m=new THREE.Mesh(new THREE.SphereGeometry(180,32,20),new THREE.ShaderMaterial({uniforms:u,side:THREE.BackSide,depthWrite:false,fog:false,vertexShader:'varying vec3 d;void main(){d=normalize(position);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
 fragmentShader:`varying vec3 d;uniform vec3 a,b;uniform float uT,dark;${NOISE}
 void main(){vec3 v=normalize(d);float up=clamp(v.y*1.5+.12,0.,1.);float an=atan(v.x,v.z);float st=ns(vec3(an*7.+v.y*9.,v.y*46.-an*10.,2.))*.65+ns(vec3(an*20.+v.y*20.,v.y*120.-an*26.,5.))*.35;
 float k=smoothstep(.5,.62,st)*smoothstep(.03,.4,up)*.55;vec3 c=mix(a,b,k*(1.-dark));c*=.955+.09*hs(vec3(floor(gl_FragCoord.xy*.5),1.));gl_FragColor=vec4(c,1.);
 #include <colorspace_fragment>
 }`}));m.renderOrder=-10;m.frustumCulled=false;m.u=u;m.material.userData.soft=paperPaint(u);return m;}
// the same paper, painted once instead of worked out for every dot
function paperPaint(u){let k='',t=null;return()=>{const q=[u.a.value,u.b.value].map(c=>c.getHexString()).join()+u.dark.value.toFixed(1);if(q!==k){k=q;t?.dispose();t=soft.paint(1024,512,(x,w,h)=>{const A='#'+u.a.value.getHexString(),B='#'+u.b.value.getHexString();x.fillStyle=A;x.fillRect(0,0,w,h);let s=9;const r=()=>(s=s*16807%2147483647)/2147483647;x.strokeStyle=B;x.lineCap='round';x.globalAlpha=.16*(1-u.dark.value);for(let i=0;i<520;i++){const X=r()*w,Y=r()*h*.5,l=30+r()*90;x.lineWidth=2+r()*5;for(const o of[-w,0,w]){x.beginPath();x.moveTo(X+o,Y);x.quadraticCurveTo(X+o+l/2,Y-6-r()*4,X+o+l,Y-l*.2);x.stroke();}}});t.wrapS=THREE.RepeatWrapping;}return{map:t,color:0xffffff};};}
