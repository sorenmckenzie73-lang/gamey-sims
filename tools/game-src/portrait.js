import{THREE,marble,lights}from'./models.js';
window.shot=(kind,w,h,o={})=>{const ren=new THREE.WebGLRenderer({antialias:true,alpha:true,preserveDrawingBuffer:true});ren.setSize(w,h);ren.shadowMap.enabled=true;const s=new THREE.Scene();lights(s);const add=(k,x,y,z,ry,sc=1,rx=-.08)=>{const m=marble(k,sc);m.root.position.set(x,y,z);m.face.rotation.set(rx,ry,0);m.roll.rotation.set(.3,ry,.25);s.add(m.root);return m;};
 if(kind==='group'){add('tonk',-2.35,.12,-.6,.45,1.12);add('pogo',0,-.1,0,.05,1);add('zip',2.1,-.2,.25,-.35,.92);}else add(kind,0,0,0,o.ry??.3,1,o.rx??-.08);
 const c=new THREE.PerspectiveCamera(o.fov||30,w/h,.1,50);c.position.set(0,o.cy??.75,o.d||6.3);c.lookAt(0,o.ly??.28,0);ren.render(s,c);return ren.domElement.toDataURL('image/png');};
