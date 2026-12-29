# contact sheet with sizes: blender -b -P lookat.py -- out.png cols files...
import bpy,sys,math,mathutils
a=sys.argv[sys.argv.index('--')+1:];out,cols,fs=a[0],int(a[1]),a[2:]
bpy.ops.wm.read_factory_settings(use_empty=True);S=bpy.context.scene;step=float(1)
i=0;info=[]
for f in fs:
    b=set(bpy.data.objects)
    try: bpy.ops.import_scene.gltf(filepath=f)
    except Exception as e: print('BAD',f);continue
    n=[o for o in bpy.data.objects if o not in b];roots=[o for o in n if not o.parent];bpy.context.view_layer.update()
    P=[o.matrix_world@mathutils.Vector(c) for o in n if o.type=='MESH' for c in o.bound_box]
    if not P: continue
    lo=[min(p[k] for p in P) for k in range(3)];hi=[max(p[k] for p in P) for k in range(3)]
    acts=[x.name for x in bpy.data.actions]
    print('SZ',i,f.split('/')[-1],[round(hi[k]-lo[k],2) for k in range(3)],'lo',[round(x,2) for x in lo],len(acts))
    s=.85/max(hi[k]-lo[k] for k in range(3));e=bpy.data.objects.new('e',None);S.collection.objects.link(e)
    for r in roots:r.parent=e
    e.scale=(s,)*3;cx,cy=i%cols,-(i//cols);e.location=(cx-(lo[0]+hi[0])/2*s,cy*1.15-(lo[1]+hi[1])/2*s,-lo[2]*s);i+=1
rows=math.ceil(i/cols)
c=bpy.data.cameras.new('c');c.type='ORTHO';o=bpy.data.objects.new('c',c);S.collection.objects.link(o);S.camera=o;c.ortho_scale=max(cols,rows*1.15)+.3
o.rotation_euler=(math.radians(50),0,0);ctr=mathutils.Vector(((cols-1)/2,-(rows-1)*1.15/2,.3));o.location=ctr+mathutils.Vector((0,-20*math.sin(math.radians(50)),20*math.cos(math.radians(50))))
l=bpy.data.lights.new('s','SUN');l.energy=3;q=bpy.data.objects.new('s',l);S.collection.objects.link(q);q.rotation_euler=(.7,.3,.5)
w=bpy.data.worlds.new('w');S.world=w;w.use_nodes=True;w.node_tree.nodes['Background'].inputs[0].default_value=(.6,.7,.9,1)
S.render.engine='CYCLES';S.cycles.samples=8;S.cycles.use_denoising=False;S.render.resolution_x=1500;S.render.resolution_y=int(1500*min(1,(rows*.95+.4)/(cols+.3)));S.render.filepath=out;S.view_settings.view_transform='Standard';bpy.ops.render.render(write_still=True)
