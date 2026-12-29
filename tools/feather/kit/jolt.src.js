// Real 3D physics: Jolt (MIT). y is up, 1 is a metre. Good for up to about 500 loose things with no graphics card. For flat games use ../phys.js, it's lighter.
import init from 'jolt-physics/wasm-compat';let J;
export async function physics({max=2000,gravity=-18}={}){J??=await init();const s=new J.JoltSettings();s.mMaxBodies=max;s.mMaxBodyPairs=max*8;s.mMaxContactConstraints=max*4;s.mMaxWorkerThreads=0;const of=new J.ObjectLayerPairFilterTable(2);of.EnableCollision(0,1);of.EnableCollision(1,1);const bp=new J.BroadPhaseLayerInterfaceTable(2,2);bp.MapObjectToBroadPhaseLayer(0,new J.BroadPhaseLayer(0));bp.MapObjectToBroadPhaseLayer(1,new J.BroadPhaseLayer(1));s.mObjectLayerPairFilter=of;s.mBroadPhaseLayerInterface=bp;s.mObjectVsBroadPhaseLayerFilter=new J.ObjectVsBroadPhaseLayerFilterTable(bp,2,of,2);
 const j=new J.JoltInterface(s);J.destroy(s);const S=j.GetPhysicsSystem(),B=S.GetBodyInterface(),A=new Set(),V=(x,y,z)=>new J.Vec3(x,y,z);{const g=V(0,gravity,0);S.SetGravity(g);J.destroy(g);}let left=0;const v1=V(0,0,0);
 const shape=o=>o.r&&o.h?new J.CapsuleShape(o.h/2,o.r):o.r?new J.SphereShape(o.r):(()=>{const h=V(o.w/2,o.h/2,o.d/2),q=new J.BoxShape(h,Math.min(.04,o.w/8,o.h/8,o.d/8));J.destroy(h);return q;})();
 return{J,system:S,things:A,
 // always call this when a level is over, or the memory runs out after a few
 end(){for(const t of A){B.RemoveBody(t.body.GetID());B.DestroyBody(t.body.GetID());}A.clear();J.destroy(v1);J.destroy(j);},
 // kind: 'still', 'loose', or 'moved' (you move it, it pushes others)
 add(o){const mv=o.kind==='still'?0:1,p=new J.RVec3(o.x||0,o.y||0,o.z||0),q=o.turn?J.Quat.prototype.sRotation(V(0,1,0),o.turn):new J.Quat(0,0,0,1),c=new J.BodyCreationSettings(shape(o),p,q,o.kind==='still'?J.EMotionType_Static:o.kind==='moved'?J.EMotionType_Kinematic:J.EMotionType_Dynamic,mv);c.mFriction=o.grip??.6;c.mRestitution=o.bounce??.1;if(mv&&o.kind!=='moved'){c.mOverrideMassProperties=J.EOverrideMassProperties_CalculateInertia;c.mMassPropertiesOverride.mMass=o.mass??Math.max(.1,(o.r?4*o.r**3:o.w*o.h*o.d)*.4);if(o.fast)c.mMotionQuality=J.EMotionQuality_LinearCast;if(o.upright)c.mAllowedDOFs=J.EAllowedDOFs_TranslationX|J.EAllowedDOFs_TranslationY|J.EAllowedDOFs_TranslationZ;}
  const b=B.CreateBody(c);J.destroy(c);J.destroy(p);B.AddBody(b.GetID(),J.EActivation_Activate);const t={...o,body:b,x:o.x||0,y:o.y||0,z:o.z||0,q:[0,0,0,1],asleep:false};A.add(t);return t;},
 remove(t){if(!A.delete(t))return;B.RemoveBody(t.body.GetID());B.DestroyBody(t.body.GetID());},
 speed(t,x,y,z){v1.Set(x,y,z);B.SetLinearVelocity(t.body.GetID(),v1);},velocity(t){const v=t.body.GetLinearVelocity();return[v.GetX(),v.GetY(),v.GetZ()];},
 push(t,x,y,z){v1.Set(x,y,z);B.AddImpulse(t.body.GetID(),v1);},
 moveTo(t,x,y,z,dt=1/60){const p=new J.RVec3(x,y,z),q=t.body.GetRotation();B.MoveKinematic(t.body.GetID(),p,q,dt);J.destroy(p);},
 // everything near gets thrown
 blast(x,y,z,r,force){let n=0;for(const t of A){if(t.kind==='still'||t.kind==='moved')continue;const dx=t.x-x,dy=t.y-y+.3,dz=t.z-z,d=Math.hypot(dx,dy,dz)||.1;if(d>r)continue;const k=force*(1-d/r)*(t.mass??1)/d;this.push(t,dx*k,(dy+d*.6)*k,dz*k);n++;}return n;},
 step(dt){left=Math.min(left+dt,3/60);let n=0;while(left>=1/60){j.Step(1/60,1);left-=1/60;n++;}if(n)for(const t of A){if(t.kind==='still')continue;t.asleep=!t.body.IsActive();if(t.asleep&&t.seen){continue;}t.seen=1;const p=t.body.GetPosition(),q=t.body.GetRotation();t.x=p.GetX();t.y=p.GetY();t.z=p.GetZ();t.q[0]=q.GetX();t.q[1]=q.GetY();t.q[2]=q.GetZ();t.q[3]=q.GetW();}return n;}};}
// the eight corners of a box where it is now, for drawing it by hand
export function corners(t){const[x,y,z,w]=t.q,R=[1-2*(y*y+z*z),2*(x*y-z*w),2*(x*z+y*w),2*(x*y+z*w),1-2*(x*x+z*z),2*(y*z-x*w),2*(x*z-y*w),2*(y*z+x*w),1-2*(x*x+y*y)],o=[];for(let i=0;i<8;i++){const a=(i&1?.5:-.5)*t.w,b=(i&2?.5:-.5)*t.h,c=(i&4?.5:-.5)*t.d;o.push([t.x+R[0]*a+R[1]*b+R[2]*c,t.y+R[3]*a+R[4]*b+R[5]*c,t.z+R[6]*a+R[7]*b+R[8]*c]);}return o;}
