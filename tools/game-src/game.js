import{anyRenderer}from'../factory/soft/any.js';
import{THREE,marble,lights,toon,part,C}from'./models.js';import {boil} from './ink.js';
import{Sim,HEROES,RADII,PEGS}from'./sim.js';
import{Sound}from'./audio.js';
const lerp=(a,b,t)=>a+(b-a)*t,$=(t,c,h='')=>{const e=document.createElement(t);if(c)e.className=c;e.innerHTML=h;return e;};
const calm=()=>matchMedia('(prefers-reduced-motion: reduce)').matches;
const POWER={zip:'Bolt',tonk:'Ground Pound',pogo:'Spring Shell',grudge:'Big Pull'};
const icon={sound:'<svg viewBox="0 0 24 24"><path d="M4 9v6h4l6 5V4L8 9z"/><path class="w" d="M17 8.5a5 5 0 0 1 0 7M19.5 6a8.5 8.5 0 0 1 0 12"/></svg>',pause:'<svg viewBox="0 0 24 24"><path d="M6 4h4v16H6zM14 4h4v16h-4z"/></svg>',close:'<svg viewBox="0 0 24 24"><path class="w" d="M6 6l12 12M18 6L6 18"/></svg>'};

function arena(scene){
  const g=new THREE.Group();scene.add(g);const rings=[];
  const cols=[[0x7c5cff,0x6a4be8],[0x3d2a86,0x4a339c],[0x5a41b5,0x4c36a3]];
  const spec=[[0,RADII[2],0],[RADII[2],RADII[1],1],[RADII[1],RADII[0],2]];
  for(const[i0,i1,c]of spec){const ring=new THREE.Group();const n=c===0?12:18;
    for(let i=0;i<n;i++){const a0=i/n*Math.PI*2,a1=(i+1)/n*Math.PI*2,sh=new THREE.Shape();sh.absarc(0,0,i1-.03,a0+.006,a1-.006,false);if(i0)sh.absarc(0,0,i0+.03,a1-.008,a0+.008,true);else sh.lineTo(0,0);
      const geo=new THREE.ExtrudeGeometry(sh,{depth:.8,bevelEnabled:true,bevelSize:.05,bevelThickness:.05,bevelSegments:1,curveSegments:8});geo.rotateX(Math.PI/2);geo.translate(0,-.05,0);
      const m=new THREE.Mesh(geo,toon(cols[c][i%2]));m.receiveShadow=true;m.castShadow=c>0;m.userData={a:(a0+a1)/2};ring.add(m);}
    g.add(ring);rings.push(ring);}
  // the target painted in the middle, and a glowing rim that shows where the edge is
  for(const[r,w,col]of[[1.5,.13,0xffd23f],[.5,.5,0xffd23f]]){const m=new THREE.Mesh(new THREE.RingGeometry(r-w,r,48),new THREE.MeshBasicMaterial({color:col}));m.rotation.x=-Math.PI/2;m.position.y=.012;m.receiveShadow=true;g.add(m);}
  const rim=new THREE.Mesh(new THREE.TorusGeometry(1,.012,8,96),new THREE.MeshBasicMaterial({color:C.gold}));rim.rotation.x=Math.PI/2;rim.scale.setScalar(RADII[0]);g.add(rim);
  const under=part(new THREE.ConeGeometry(5.3,9,12),toon(0x35246f),{p:[0,-5.3,0],r:[Math.PI,0,0],o:.1});g.add(under);
  const pegs=PEGS.map(p=>{const q=new THREE.Group();q.position.set(p.x,0,p.z);q.add(part(new THREE.CylinderGeometry(p.r*1.12,p.r*1.25,.22,24),toon(0x2a1a5e),{p:[0,.1,0]}),part(new THREE.CylinderGeometry(p.r*.78,p.r*.78,.8,24),toon(0xffffff),{p:[0,.55,0]}),part(new THREE.TorusGeometry(p.r*.82,.17,10,28),toon(0xff5fa8),{p:[0,.6,0],r:[Math.PI/2,0,0]}),part(new THREE.SphereGeometry(p.r*.8,24,12,0,Math.PI*2,0,Math.PI/2),toon(C.gold),{p:[0,.94,0],s:[1,.55,1]}));g.add(q);return q;});
  // the crowd: little marbles in the stands
  const N=216,cg=new THREE.SphereGeometry(.5,14,10),crowd=new THREE.InstancedMesh(cg,toon(0xffffff),N),eyes=new THREE.InstancedMesh(new THREE.SphereGeometry(.085,8,6),new THREE.MeshBasicMaterial({color:C.ink}),N*2),seat=[],pal=[0xffcf24,0xff6fb5,0x5b8def,0x58c84d,0xff8a1f,0x4fd8d2,0xc58bff,0xff5d5d],col=new THREE.Color();
  let k=0;for(let t=0;t<4;t++){const r=15.5+t*1.9,n=42+t*8;scene.add(Object.assign(new THREE.Mesh(new THREE.CylinderGeometry(r+1.05,r+1.05,1.3,64,1,false),toon(t%2?0x2c1b63:0x35227a)),{}));const st=scene.children[scene.children.length-1];st.geometry=new THREE.RingGeometry(r-.95,r+.95,72,1);st.geometry.rotateX(-Math.PI/2);st.position.y=-4.2+t*1.25;
    const wall=new THREE.Mesh(new THREE.CylinderGeometry(r-.95,r-.95,1.25,72,1,true),toon(0x21134d,{side:THREE.DoubleSide}));wall.position.y=-4.82+t*1.25;scene.add(wall);
    for(let i=0;i<n&&k<N;i++,k++){const a=(i+(t%2)*.5)/n*Math.PI*2,j=((k*7919)%100)/100;seat.push({x:Math.cos(a)*r,z:Math.sin(a)*r,y:-3.72+t*1.25,a,s:.85+j*.45,p:j*6.28});crowd.setColorAt(k,col.setHex(pal[(k*5+t*3)%8]));}}
  scene.add(crowd,eyes);
  // stars
  const sp=new Float32Array(900);for(let i=0;i<300;i++){const a=i*2.399,y=-38+((i*37)%100)*.75;sp.set([Math.cos(a)*62,y,Math.sin(a)*62],i*3);}
  const sg=new THREE.BufferGeometry();sg.setAttribute('position',new THREE.BufferAttribute(sp,3));scene.add(new THREE.Points(sg,new THREE.PointsMaterial({color:0xcbb8ff,size:.34,transparent:true,opacity:.8})));
  return{g,rings,rim,pegs,crowd,eyes,seat};
}

export function start({mount,hero,level,onExit}){
  const sim=new Sim(hero,level),snd=new Sound();snd.start();
  const ui=$('div','ro');mount.append(ui);
  ui.innerHTML=`<canvas aria-label="Ring Out, a 3D marble game"></canvas>
  <div class="ro-top"><div class="ro-p me"><img src="img/${hero}-face.webp" alt=""><div><b>${HEROES[hero].name}</b><span class="pips"><i></i><i></i><i></i></span><span class="chg" title="Power"><u></u></span></div></div>
  <div class="ro-mid"><b class="ro-time">0</b><small>Round <span class="ro-r">1</span></small></div>
  <div class="ro-p foe"><div><b>Grudge</b><span class="pips"><i></i><i></i><i></i></span><span class="chg"><u></u></span></div><img src="img/grudge-face.webp" alt=""></div></div>
  <div class="ro-tools"><button data-a="sound" aria-label="Sound on or off">${icon.sound}</button><button data-a="pause" aria-label="Pause">${icon.pause}</button><button data-a="exit" aria-label="Leave the game">${icon.close}</button></div>
  <div class="ro-say" aria-live="polite"></div><div class="ro-pops" aria-hidden="true"></div>
  <div class="ro-stick" hidden><i></i></div><div class="ro-btns" hidden><button data-k="brace">Brace</button><button data-k="power">${POWER[hero]}</button><button data-k="dash">Dash</button></div>
  <div class="ro-hint"></div><div class="ro-end" hidden></div>`;
  const q=s=>ui.querySelector(s),cv=q('canvas');let touch=matchMedia('(pointer: coarse)').matches;
  let ren;try{ren=anyRenderer({canvas:cv,antialias:true,powerPreference:'high-performance'});}catch(e){ui.innerHTML='<div class="ro-end"><h2>This browser can’t show 3D</h2><p>Turn on hardware acceleration in your browser’s settings, or try another browser.</p><button class="btn go" data-a="exit">Back to the site</button></div>';ui.querySelector('button').onclick=()=>{ui.remove();onExit();};return{exit(){ui.remove()}};}
  ren.shadowMap.enabled=true;ren.shadowMap.type=THREE.PCFShadowMap;
  const scene=new THREE.Scene();scene.background=new THREE.Color(0x1b0f3f);scene.fog=new THREE.Fog(0x1b0f3f,30,75);lights(scene);
  const cam=new THREE.PerspectiveCamera(40,1,.1,140),A=arena(scene);
  let views,trails;
  const mk=()=>{views?.forEach(v=>scene.remove(v.root));views=sim.balls.map(b=>{const v=marble(b.kind,b.r);scene.add(v.root);v.squash=0;v.glow=new THREE.Mesh(new THREE.SphereGeometry(1,28,18),new THREE.MeshBasicMaterial({color:0xffffff,transparent:true,opacity:0,blending:THREE.AdditiveBlending,depthWrite:false}));v.glow.scale.setScalar(1.18);v.sq.add(v.glow);return v;});};mk();
  // sparks: one pool, reused
  const NP=160,ps=[],pm=new THREE.InstancedMesh(new THREE.IcosahedronGeometry(.16,0),new THREE.MeshBasicMaterial({color:0xffffff}),NP),M=new THREE.Object3D(),tc=new THREE.Color();pm.frustumCulled=false;for(let i=0;i<NP;i++){ps.push({l:0});M.scale.setScalar(0);M.updateMatrix();pm.setMatrixAt(i,M.matrix);pm.setColorAt(i,tc);}scene.add(pm);let pi=0;
  const spark=(x,y,z,n,v,c)=>{for(let i=0;i<n;i++){const p=ps[pi=(pi+1)%NP],a=Math.random()*6.28,u=Math.random();Object.assign(p,{x,y,z,vx:Math.cos(a)*v*u,vz:Math.sin(a)*v*u,vy:v*.8*Math.random(),l:1,s:.6+Math.random()*1.3});pm.setColorAt(pi,tc.setHex(c[i%c.length]));}pm.instanceColor.needsUpdate=true;};
  const waves=[];const wave=(x,z,col,max,life=.45)=>{const m=new THREE.Mesh(new THREE.RingGeometry(.86,1,56),new THREE.MeshBasicMaterial({color:col,transparent:true,side:THREE.DoubleSide,depthWrite:false}));m.rotation.x=-Math.PI/2;m.position.set(x,.08,z);scene.add(m);waves.push({m,t:0,life,max});};
  let mode='count',count=0,trauma=0,slow=0,cheer=0,T=0,acc=0,last=performance.now(),dead=false,raf=0,endT=0,W=1,H=1,resume='play';
  const keys={},stick={x:0,z:0},btn={};
  const say=(h,c='')=>{const s=q('.ro-say');s.innerHTML=h?`<span class="${c}">${h}</span>`:'';};
  const pop=(x,y,z,h,c='')=>{const v=new THREE.Vector3(x,y,z).project(cam),e=$('b',c,h);e.style.left=Math.max(12,Math.min(88,(v.x*.5+.5)*100))+'%';e.style.top=Math.max(18,(-v.y*.5+.5)*100)+'%';q('.ro-pops').append(e);setTimeout(()=>e.remove(),1100);};
  function size(){W=mount.clientWidth;H=mount.clientHeight;ren.setPixelRatio(Math.min(devicePixelRatio||1,touch?1.6:2));ren.setSize(W,H,false);cam.aspect=W/H;cam.updateProjectionMatrix();}
  const ro=new ResizeObserver(size);ro.observe(mount);size();
  function newCount(){mode='count';count=0;A.rings.forEach(r=>r.children.forEach(m=>{m.position.set(0,0,0);m.rotation.set(0,0,0);m.visible=true;m.userData.f=0;}));A.rim.scale.setScalar(RADII[0]);q('.ro-r').textContent=sim.round;}
  function handle(ev){for(const e of ev){const b=sim.balls[e.who];
    if(e.type==='hit'){snd.hit(e.v);if(e.v>3){views.forEach(v=>v.squash=Math.min(.4,e.v*.022));spark(e.x,e.y+.9,e.z,Math.min(26,6+e.v|0),3+e.v*.35,[0xffffff,C.gold,0xff8a1f]);trauma=Math.min(1,trauma+e.v*.028);cheer=Math.min(1,cheer+e.v*.03);}
      if(e.v>9){slow=.07;wave(e.x,e.z,0xffffff,3+e.v*.1,.3);pop(e.x,2.2,e.z,`${Math.round(e.J)} <small>kg·m/s</small>`,e.hitter===0?'mine':'theirs');}}
    if(e.type==='dash'){snd.dash();views[e.who].squash=-.22;spark(b.x,.3,b.z,7,4,[0xffffff,0xcbb8ff]);}
    if(e.type==='brace')snd.brace();
    if(e.type==='perfect'){snd.perfect();pop(b.x,2.6,b.z,'Perfect brace!','mine');wave(b.x,b.z,C.mint,3);}
    if(e.type==='power'){if(!e.who)usedPow=true;snd.power();wave(b.x,b.z,C.gold,4.5,.5);pop(b.x,3,b.z,POWER[e.kind]+'!',e.who?'theirs':'mine');cheer=1;}
    if(e.type==='shock'){snd.shock();wave(b.x,b.z,C.gold,8,.55);wave(b.x,b.z,0xffffff,6,.4);trauma=1;spark(b.x,.2,b.z,30,11,[C.gold,0xffffff,0x7c5cff]);}
    if(e.type==='peg'){snd.peg();views[e.who].squash=.3;A.pegs[e.peg].userData.b=1;spark(b.x,1,b.z,6,5,[0xff5fa8,C.gold]);}
    if(e.type==='land')views[e.who].squash=.3;
    if(e.type==='edge')snd.fall();
    if(e.type==='shrink'){snd.shrink();trauma=.8;say('The ring is shrinking!','small');setTimeout(()=>{if(mode==='play')say('')},1300);A.rings[3-e.stage].children.forEach((m,i)=>m.userData.f=.001+(i%5)*.05);}
    if(e.type==='round'){mode='over';endT=0;cheer=1;const w=e.winner;say(w<0?'Double knockout':w===0?'Ring out!':'Grudge takes it',w===0?'win':'lose');snd.jingle(w===0);hud();}}
  }
  function hud(){['.me','.foe'].forEach((s,i)=>{q(s).querySelectorAll('.pips i').forEach((p,j)=>p.className=j<sim.wins[i]?'on':'');const u=q(s+' .chg');u.firstChild.style.transform=`scaleX(${sim.balls[i].charge})`;u.classList.toggle('full',sim.balls[i].charge>=1);});q('.ro-time').textContent=Math.floor(sim.t);const pb=ui.querySelector('[data-k=power]');pb.classList.toggle('full',sim.balls[0].charge>=1);}
  // five challenges, ticked on the home page and after each match
  let usedPow=false;const CH=[['Shutout','Win without losing a round',()=>sim.wins[1]===0],['Bare marble','Win without using your power',()=>!usedPow],['Big hit','Land a hit of 130 kg·m/s and win',()=>best>=130],['Grudge match','Win on Hard',()=>/hard/i.test(level)],['Whole gang','Win once with every marble',s=>['zip','tonk','pogo'].every(k=>s['w_'+k])]];
  function finish(){mode='end';const win=sim.wins[0]>sim.wins[1],e=q('.ro-end'),p=best,v=HEROES[hero].m;e.hidden=false;ui.classList.add('done');
    try{const s=JSON.parse(localStorage.getItem('gs-ringout')||'{}');s.best=Math.max(s.best||0,p);s.wins=(s.wins||0)+(win?1:0);if(win){s[level]=1;s['w_'+hero]=1;s.ch=s.ch||[];CH.forEach((c,i)=>{if(!s.ch.includes(i)&&c[2](s))s.ch.push(i);});}chs=s.ch||[];localStorage.setItem('gs-ringout',JSON.stringify(s));}catch{}
    e.innerHTML=`<h2>${win?HEROES[hero].name+' wins!':'Grudge wins'}</h2><p class="sc">${sim.wins[0]} – ${sim.wins[1]}</p><p>Your hardest hit moved <b>${Math.round(p)} kg·m/s</b> of momentum. ${win?'Mass times speed: that’s what sent Grudge over the edge.':'Try hitting him from the middle of the ring, so the push points outward.'}</p>
    <div class="row"><button class="btn go" data-a="again">Play again</button><button class="btn" data-a="exit">Change marble</button></div><p class="next">Challenges: ${CH.map((c,i)=>`<span style="white-space:nowrap${chs.includes(i)?';color:#5dff7a;font-weight:700':''}" title="${c[1]}">${chs.includes(i)?'✓ ':''}${c[0]}</span>`).join(', ')}</p>`;e.querySelector('button').focus();}
  let best=0,chs=[];
  function pause(on){if(on&&(mode==='play'||mode==='count')){resume=mode;mode='pause';say('Paused');q('[data-a=pause]').classList.add('on');}else if(!on&&mode==='pause'){mode=resume;say('');last=performance.now();q('[data-a=pause]').classList.remove('on');}}
  function again(){usedPow=false;sim.wins=[0,0];sim.round=0;sim.balls=null;best=0;sim.newRound();mk();q('.ro-end').hidden=true;ui.classList.remove('done');newCount();hud();}
  const map={KeyW:'u',ArrowUp:'u',KeyS:'d',ArrowDown:'d',KeyA:'l',ArrowLeft:'l',KeyD:'r',ArrowRight:'r',ShiftLeft:'brace',ShiftRight:'brace'};
  const kd=e=>{if(mode==='end'){if(e.code==='Escape')exit();return;}if(map[e.code]){keys[map[e.code]]=1;e.preventDefault();}if(!e.repeat){if(e.code==='Space'){btn.dash=1;e.preventDefault();}if(e.code==='KeyE'||e.code==='Enter'&&e.target===document.body)btn.power=1;if(e.code==='KeyP')pause(mode!=='pause');if(e.code==='KeyM')act('sound');if(e.code==='Escape')mode==='pause'?exit():pause(true);}};
  const ku=e=>{if(map[e.code])keys[map[e.code]]=0;},blur=()=>{for(const k in keys)keys[k]=0;stick.x=stick.z=0;pause(true);},vis=()=>{if(document.hidden)blur();};
  addEventListener('keydown',kd);addEventListener('keyup',ku);addEventListener('blur',blur);document.addEventListener('visibilitychange',vis);
  function act(a){if(a==='sound')q('[data-a=sound]').classList.toggle('off',!snd.toggle());if(a==='pause')pause(mode!=='pause');if(a==='exit')exit();if(a==='again')again();}
  q('[data-a=sound]').classList.toggle('off',!snd.on);
  ui.addEventListener('click',e=>{const a=e.target.closest('[data-a]');if(a){act(a.dataset.a);a.dataset.a!=='exit'&&a.dataset.a!=='again'&&a.blur();}});
  cv.addEventListener('pointerdown',e=>{if(mode==='pause')return pause(false);if(e.pointerType==='mouse'){if(e.button===0)btn.dash=1;if(e.button===2)keys.brace=1;}});
  addEventListener('pointerup',mu);function mu(e){if(e.pointerType==='mouse'&&e.button===2)keys.brace=0;}cv.addEventListener('contextmenu',e=>e.preventDefault());
  function touchOn(){touch=true;const st=q('.ro-stick'),nub=st.firstChild;st.hidden=false;q('.ro-btns').hidden=false;let id=null;
    const mv=e=>{const r=st.getBoundingClientRect(),R=r.width/2;let x=(e.clientX-r.left-R)/R,y=(e.clientY-r.top-R)/R;const l=Math.hypot(x,y);if(l>1){x/=l;y/=l;}stick.x=x;stick.z=y;nub.style.transform=`translate(${x*R*.6}px,${y*R*.6}px)`;};
    const up=e=>{if(e.pointerId===id){id=null;stick.x=stick.z=0;nub.style.transform='';st.style.left=st.style.top=st.style.right=st.style.bottom='';}};
    st.addEventListener('pointerdown',e=>{if(mode==='pause')pause(false);if(id!==null)return;id=e.pointerId;st.setPointerCapture(id);mv(e);});
    // the stick comes to your thumb: press anywhere on the left half
    cv.addEventListener('pointerdown',e=>{if(e.pointerType!=='touch'||id!==null||mode==='pause'||mode==='end')return;const c=cv.getBoundingClientRect();if(e.clientX-c.left>c.width*.55)return;id=e.pointerId;const p=st.offsetParent.getBoundingClientRect(),w=st.offsetWidth,h=st.offsetHeight;st.style.right=st.style.bottom='auto';st.style.left=Math.max(4,e.clientX-p.left-w/2)+'px';st.style.top=Math.min(p.height-h-4,Math.max(4,e.clientY-p.top-h/2))+'px';try{cv.setPointerCapture(id);}catch{}mv(e);});cv.addEventListener('pointermove',e=>{if(e.pointerId===id)mv(e);});['pointerup','pointercancel','lostpointercapture'].forEach(t=>cv.addEventListener(t,e=>{if(e.pointerId===id)up(e);}));st.addEventListener('pointermove',e=>{if(e.pointerId===id)mv(e);});['pointerup','pointercancel','lostpointercapture'].forEach(t=>st.addEventListener(t,up));
    q('.ro-btns').querySelectorAll('button').forEach(b=>{const k=b.dataset.k;b.addEventListener('pointerdown',e=>{e.preventDefault();b.setPointerCapture(e.pointerId);if(k==='brace')keys.brace=1;else btn[k]=1;});['pointerup','pointercancel','lostpointercapture'].forEach(t=>b.addEventListener(t,()=>{if(k==='brace')keys.brace=0;}));});q('.ro-hint').textContent='Push Grudge off the ring. Drag to roll, then dash into him.';}
  const ft=e=>{if(e.pointerType==='touch'&&!touch)touchOn();};addEventListener('pointerdown',ft,true);
  q('.ro-hint').innerHTML=touch?'Push Grudge off the ring. Drag to roll, then dash into him.':'Push Grudge off the ring. <kbd>WASD</kbd> roll <kbd>Space</kbd> dash <kbd>Shift</kbd> brace <kbd>E</kbd> power';setTimeout(()=>ui.classList.add('hintoff'),9000);if(touch)touchOn();
  const ax=new THREE.Vector3(),dq=new THREE.Quaternion(),look=new THREE.Vector3(),want=new THREE.Vector3();cam.position.set(0,20,24);
  function draw(dt){T+=dt;boil(T);const[a,b]=sim.balls;
    sim.balls.forEach((o,i)=>{const v=views[i],foe=sim.balls[1-i];v.root.position.set(o.x,o.y+o.r,o.z);v.root.visible=o.y>-30;
      const sp=Math.hypot(o.vx,o.vz);if(sp>.05&&!o.brace){ax.set(o.vz/sp,0,-o.vx/sp);dq.setFromAxisAngle(ax,sp*dt/o.r);v.roll.quaternion.premultiply(dq);}
      const fd=Math.hypot(foe.x-o.x,foe.z-o.z)||1,ty=Math.atan2((foe.x-o.x)/fd,(foe.z-o.z)/fd+1.15);let d=ty-v.face.rotation.y;d=Math.atan2(Math.sin(d),Math.cos(d));v.face.rotation.y+=d*Math.min(1,dt*10);if(o.air&&o.y<-.3)v.face.rotation.x+=dt*7;else v.face.rotation.x=lerp(v.face.rotation.x,o.brace?.25:-.12+Math.min(.25,sp*.02),Math.min(1,dt*8));
      v.squash*=Math.exp(-dt*9);const bob=o.air||o.brace?0:Math.sin(T*9+i*2)*.02,s=1-v.squash+bob-(o.brace?.12:0),w=1/Math.sqrt(s);v.sq.scale.set(o.r*w,o.r*s,o.r*w);v.sq.position.y=-o.r*(1-s);
      if(v.top)v.top.rotation.x=lerp(v.top.rotation.x,-Math.min(.35,sp*.02),Math.min(1,dt*6));
      const bl=Math.sin(T*2.1+i*4)>.985?.1:1;v.eyes.forEach(e=>e.scale.y=lerp(e.scale.y,(o.stun>.1?.45:bl)*e.scale.x,.4));
      const on=o.buff>0||o.pull>0||o.slam;v.glow.material.color.setHex(o.brace?C.mint:o.kind==='grudge'?0x58ff6a:C.gold);v.glow.material.opacity=lerp(v.glow.material.opacity,on?.34+.1*Math.sin(T*20):o.brace?.26:o.charge>=1?.12+.08*Math.sin(T*7):0,.25);
      if((o.dashT>0||o.buff>0&&o.kind==='zip')&&Math.random()<dt*50)spark(o.x,o.r,o.z,1,1.2,[o.kind==='zip'?C.gold:0xffffff]);
      if(o.pull>0&&Math.random()<dt*16)wave(o.x,o.z,0x58ff6a,2+Math.random()*3,.3);});
    A.rings.forEach(r=>r.children.forEach(m=>{const u=m.userData;if(u.f){u.f+=dt;if(u.f>.35){const t=u.f-.35;m.position.y=-9*t*t;m.position.x=Math.cos(u.a)*t*1.6;m.position.z=Math.sin(u.a)*t*1.6;m.visible=t<2;}else m.position.y=Math.sin(u.f*70)*.05;}}));
    A.rim.scale.setScalar(lerp(A.rim.scale.x,sim.R,Math.min(1,dt*7)));const warn=sim.stage<2&&[14,28][sim.stage]-sim.t<3&&Math.sin(T*18)>0;A.rim.material.color.setHex(warn?0xff4a4a:C.gold);
    A.pegs.forEach(p=>{p.userData.b=(p.userData.b||0)*Math.exp(-dt*8);p.scale.set(1+p.userData.b*.25,1-p.userData.b*.25,1+p.userData.b*.25);});
    cheer*=Math.exp(-dt*.9);A.seat.forEach((s,i)=>{const y=s.y+Math.abs(Math.sin(T*(3+cheer*5)+s.p))*(.12+cheer*.75);M.position.set(s.x,y,s.z);M.rotation.set(0,0,0);M.scale.setScalar(s.s);M.updateMatrix();A.crowd.setMatrixAt(i,M.matrix);for(const k of[0,1]){const a=s.a+(k?.022:-.022)*(16/Math.hypot(s.x,s.z)),r=Math.hypot(s.x,s.z)-.47*s.s;M.position.set(Math.cos(a)*r,y+.12,Math.sin(a)*r);M.scale.set(1,1.5,1);M.updateMatrix();A.eyes.setMatrixAt(i*2+k,M.matrix);}});A.crowd.instanceMatrix.needsUpdate=A.eyes.instanceMatrix.needsUpdate=true;
    for(let i=0;i<NP;i++){const p=ps[i];if(p.l<=0)continue;p.l-=dt*1.9;p.vy-=14*dt;p.x+=p.vx*dt;p.y+=p.vy*dt;p.z+=p.vz*dt;M.position.set(p.x,p.y,p.z);M.rotation.set(p.l*9,p.l*7,0);M.scale.setScalar(Math.max(0,p.l)*p.s);M.updateMatrix();pm.setMatrixAt(i,M.matrix);}pm.instanceMatrix.needsUpdate=true;
    for(let i=waves.length;i--;){const w=waves[i];w.t+=dt;const u=w.t/w.life;if(u>=1){scene.remove(w.m);w.m.geometry.dispose();w.m.material.dispose();waves.splice(i,1);}else{w.m.scale.setScalar(.6+w.max*(1-(1-u)**3));w.m.material.opacity=1-u;}}
    // camera: follow the space between the two marbles
    const my=b.air?a:b,mx=(a.air?b.x:b.air?a.x:(a.x+b.x)/2),mz=(a.air?b.z:b.air?a.z:(a.z+b.z)/2),sep=Math.min(16,Math.hypot(a.x-b.x,a.z-b.z)),asp=Math.min(1.5,W/H),dist=(asp<1?Math.min(48,22.5/asp):20)+sep*.24;
    const spin=mode==='end'?T*.12:0;want.set(mx*.35+Math.sin(spin)*dist*.72,dist*.7,mz*.3+Math.cos(spin)*dist*.76);cam.position.lerp(want,Math.min(1,dt*(mode==='count'?2.6:3.4)));look.lerp(new THREE.Vector3(mx*.45,-.2,mz*.35+(asp<1?1.2:.3)),Math.min(1,dt*4));cam.lookAt(look);
    trauma=Math.max(0,trauma-dt*1.7);if(!calm()){const s=trauma*trauma;cam.position.x+=Math.sin(T*71)*s*.4;cam.position.y+=Math.sin(T*83+1)*s*.4;cam.rotation.z+=Math.sin(T*63)*s*.03;}
    ren.render(scene,cam);}
  function tick(dt){
    if(mode==='count'){const p=count;count+=dt;if(p===0||Math.floor(p/.6)!==Math.floor(count/.6)){const n=3-Math.floor(count/.6);if(n>0){say(n);snd.tick(false);}else{mode='play';say('Go!','win');snd.tick(true);setTimeout(()=>{if(mode==='play')say('')},600);}}}
    const live=mode==='play'||mode==='over';
    if(live){const me=sim.balls[0];const x=(keys.r?1:0)-(keys.l?1:0)+stick.x,z=(keys.d?1:0)-(keys.u?1:0)+stick.z;me.ix=mode==='play'?x:x*.6;me.iz=mode==='play'?z:z*.6;me.wantBrace=!!keys.brace;if(btn.dash)me.wantDash=true;if(btn.power)me.wantPower=true;btn.dash=btn.power=0;
      slow=Math.max(0,slow-dt);acc+=dt*(slow>0?.08:1);while(acc>1/120){acc-=1/120;if(auto)sim.think(1/120,0);sim.think(1/120,1);sim.step(1/120);best=Math.max(best,...sim.events.filter(e=>e.type==='hit'&&e.hitter===0).map(e=>e.J));if(sim.events.length){const ev=sim.events;sim.events=[];handle(ev);}}
      hud();if(mode==='over'){endT+=dt;if(endT>1.9){if(Math.max(...sim.wins)>=3){say('');finish();}else{sim.newRound();mk();newCount();}}}}
    else btn.dash=btn.power=0;}
  let auto=false;
  function frame(now){if(dead)return;raf=requestAnimationFrame(frame);const dt=Math.min(.05,(now-last)/1000);last=now;if(mode!=='pause'){tick(dt);snd.music(sim.stage===2);draw(dt);}else snd.next=(snd.ctx?.currentTime||0)+.05;}
  function exit(){if(dead)return;dead=true;cancelAnimationFrame(raf);ro.disconnect();removeEventListener('keydown',kd);removeEventListener('keyup',ku);removeEventListener('blur',blur);removeEventListener('pointerup',mu);removeEventListener('pointerdown',ft,true);document.removeEventListener('visibilitychange',vis);snd.ctx?.close();scene.traverse(o=>{o.geometry?.dispose();[].concat(o.material||[]).forEach(m=>{m.map?.dispose();m.dispose();});});ren.dispose();ui.remove();onExit?.();}
  newCount();hud();raf=requestAnimationFrame(frame);
  return{exit,_test:{sim,tick,draw,info:()=>ren.info.render,auto:v=>auto=v,stop:()=>cancelAnimationFrame(raf),mode:()=>mode},live:()=>mode==='play',nice:()=>mode==='play'&&sim.t>4&&(Math.hypot(sim.balls[0].x,sim.balls[0].z)>sim.R*.62||Math.hypot(sim.balls[1].x,sim.balls[1].z)>sim.R*.62),safe:()=>!sim.balls.some(b=>b.out),status:()=>({now:`Round ${sim.round}. You ${sim.wins[0]}, Grudge ${sim.wins[1]}.`})};
}
