// Real physics for games that need piles, ropes, wheels, marbles and things that topple. Rapier 2D (Apache-2.0) runs on the ordinary processor.
// 1,500 tumbling boxes cost about 4 ms a step here. Loaded only by games that use it.  import {physics} from './phys.js'
export async function physics({gravity=[0,9.8],lib='./rapier.js'}={}){const R=(await import(lib)).default;await R.init();const w=new R.World({x:gravity[0],y:gravity[1]});w.timestep=1/60;const all=new Set();
 const shape=o=>o.r?R.ColliderDesc.ball(o.r):o.pts?R.ColliderDesc.convexHull(new Float32Array(o.pts.flat())):R.ColliderDesc.cuboid(o.w/2,o.h/2);
 const W={R,world:w,all,
  /* {x,y,w,h | r | pts, still, bounce, grip, weight, fast (never passes through walls), a} */
  add(o){const d=(o.still?R.RigidBodyDesc.fixed():o.moved?R.RigidBodyDesc.kinematicPositionBased():R.RigidBodyDesc.dynamic()).setTranslation(o.x,o.y).setRotation(o.a||0).setCcdEnabled(!!o.fast).setLinearDamping(o.drag||0).setAngularDamping(o.spin??.05);const b=w.createRigidBody(d);w.createCollider(shape(o).setRestitution(o.bounce??.1).setFriction(o.grip??.6).setDensity(o.weight??1),b);const t={...o,b,px:o.x,py:o.y,pa:o.a||0,x:o.x,y:o.y,a:o.a||0};all.add(t);return t;},
  remove(t){w.removeRigidBody(t.b);all.delete(t);},
  hinge(a,b,pa=[0,0],pb=[0,0]){return w.createImpulseJoint(R.JointData.revolute({x:pa[0],y:pa[1]},{x:pb[0],y:pb[1]}),a.b,b.b,true);},
  rope(a,b,len){return w.createImpulseJoint(R.JointData.rope(len,{x:0,y:0},{x:0,y:0}),a.b,b.b,true);},
  spring(a,b,len,k=60,damp=4){return w.createImpulseJoint(R.JointData.spring(len,k,damp,{x:0,y:0},{x:0,y:0}),a.b,b.b,true);},
  push(t,x,y){t.b.applyImpulse({x,y},true);},speed(t,x,y){t.b.setLinvel({x,y},true);},
  step(){for(const t of all){t.px=t.x;t.py=t.y;t.pa=t.a;}w.step();for(const t of all){const p=t.b.translation();t.x=p.x;t.y=p.y;t.a=t.b.rotation();if(!isFinite(t.x)||Math.abs(t.y)>1e4)W.remove(t);}},
  /* where to draw it between two steps, so slow and fast screens both look smooth */at:(t,k)=>({x:t.px+(t.x-t.px)*k,y:t.py+(t.y-t.py)*k,a:t.pa+(t.a-t.pa)*k})};return W;}
