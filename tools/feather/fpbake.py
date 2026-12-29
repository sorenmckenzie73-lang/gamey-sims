# walls, floors, props and animated characters for first-person games. blender -b -P fpbake.py -- out what
import bpy,sys,json,math,os,glob
from mathutils import Vector
a=sys.argv[sys.argv.index('--')+1:];OUT=a[0];WHAT=a[1];D='raw/KayKit_Dungeon_Remastered/';SK=glob.glob('raw/KayKit_Character_Pack_Skeletons/**/Characters/gltf/',recursive=True)[0]
bpy.ops.wm.read_factory_settings(use_empty=True);S=bpy.context.scene;os.makedirs(OUT,exist_ok=True)
def imp(f):
    b=set(bpy.data.objects);bpy.ops.import_scene.gltf(filepath=f);bpy.context.view_layer.update();return [o for o in bpy.data.objects if o not in b]
def g(n):return [p for p in glob.glob(D+n+'.gltf*')+glob.glob(D+n+'.glb') if not p.endswith('.bin')][0]
def cam(w,h,ppu,rot,loc):
    c=bpy.data.cameras.new('c');c.type='ORTHO';o=bpy.data.objects.new('c',c);S.collection.objects.link(o);S.camera=o;c.ortho_scale=max(w,h)/ppu;c.clip_end=900;o.rotation_euler=rot;o.location=loc;S.render.resolution_x=w;S.render.resolution_y=h
def sun(rot,e,c=(1,.93,.82),an=.1):
    l=bpy.data.lights.new('s','SUN');l.energy=e;l.color=c;l.angle=an;o=bpy.data.objects.new('s',l);S.collection.objects.link(o);o.rotation_euler=rot
w=bpy.data.worlds.new('w');S.world=w;w.use_nodes=True;bg=w.node_tree.nodes['Background'];bg.inputs[0].default_value=(.75,.8,1,1);bg.inputs[1].default_value=.9
T=256
if WHAT=='tex':
    L=[('wall',[]),('wall_cracked',[]),('wall_shelves',[]),('wall',['banner_patternA_red']),('wall',['banner_shield_blue']),('wall_arched',[]),('wall_gated',[]),('wall_window_closed',[]),('F:floor_tile_large',[]),('F:floor_tile_large_rocks',[]),('F:floor_wood_large_dark',[]),('F:floor_dirt_large',[])]
    for i,(n,ex) in enumerate(L):
        fl=n[:2]=='F:';x,z=(i%4)*4+2,-(i//4)*4-4
        for f in [n[2:] if fl else n]+ex:
            o=imp(g(f));e=bpy.data.objects.new('e',None);S.collection.objects.link(e)
            for q in o:
                if not q.parent:q.parent=e
            e.location=(x,0 if f in(n,n[2:]) else -.62,z+(2 if fl else ((.3 if 'pattern' in f else -.2) if f in ex else 0)))
            if fl:e.rotation_euler=(math.pi/2,0,0)
    bpy.ops.mesh.primitive_plane_add(size=60,rotation=(math.pi/2,0,0),location=(8,1.2,-6));m=bpy.data.materials.new('k');m.use_nodes=True;m.node_tree.nodes['Principled BSDF'].inputs['Base Color'].default_value=(.02,.02,.05,1);bpy.context.object.data.materials.append(m)
    cam(T*4,T*3,T/4,(math.pi/2,0,0),(8,-50,-6));sun((math.radians(52),0,math.radians(25)),2.6);meta=dict(names=[n for n,_ in L],t=T)
else:
    CW,CH,PP=208,208,78;items=[];meta=dict(cw=CW,ch=CH,names={},fr=1)
    def bake(objs,arm=None):
        dg=bpy.context.evaluated_depsgraph_get();c=bpy.data.collections.new('x')
        for o in objs:
            if o.type!='MESH' or o.name.startswith('Icosphere'):continue
            m=bpy.data.meshes.new_from_object(o.evaluated_get(dg));q=bpy.data.objects.new('m',m);q.matrix_world=o.evaluated_get(dg).matrix_world.copy();c.objects.link(q)
        return c
    PR=['barrel_large','crates_stacked','chest_gold','table_medium_decorated_A','torch_lit','pillar_decorated','bed_decorated','coin_stack_medium','key','candle_triple','rubble_large','keg_decorated','trunk_large_A','box_stacked','bottle_A_labeled_green']
    for n in PR:
        o=imp(g(n));c=bake(o);meta['names'][n]=[len(items),1,1]
        for q in o:bpy.data.objects.remove(q)
        items.append((c,math.radians(20) if n not in('bed_decorated',) else math.radians(90),1.0))
    for n in['Skeleton_Minion','Skeleton_Warrior','Skeleton_Mage']:
        for x in list(bpy.data.actions):bpy.data.actions.remove(x)
        o=imp(SK+n+'.glb');arm=[q for q in o if q.type=='ARMATURE'][0];act={x.name.split('_Rig')[0]:x for x in bpy.data.actions};arm.animation_data_create()
        for t in arm.animation_data.nla_tracks:t.mute=True
        def clip(k,fs,dirs):
            A=act[k];s,e=A.frame_range;arm.animation_data.action=A;meta['names'][n.split('_')[1].lower()+':'+k]=[len(items),len(dirs),len(fs)];cs=[]
            for f in fs:S.frame_set(int(s+(e-s)*f));bpy.context.view_layer.update();cs.append(bake(o))
            for d in dirs:
                for c in cs:items.append((c,math.radians(d),1.0))
        clip('Walking_D_Skeletons',[i/6 for i in range(6)],[0,45,90,135,180]);clip('1H_Melee_Attack_Chop',[.1,.3,.45,.6],[0]);clip('Hit_A',[.35],[0]);clip('Lie_Down',[.1,.3,.5,.7,.99],[0]);clip('Idle',[0],[0,180])
        for q in o:bpy.data.objects.remove(q)
    cols=14;rows=math.ceil(len(items)/cols);W,H=cols*CW,rows*CH;tilt=math.radians(9)
    for i,(c,r,s) in enumerate(items):
        e=bpy.data.objects.new('i',None);e.instance_type='COLLECTION';e.instance_collection=c;S.collection.objects.link(e);e.location=((i%cols+.5)*CW/PP,0,-((i//cols)+.92)*CH/PP/math.cos(tilt));e.rotation_euler=(0,0,r);e.scale=(s,)*3
    meta['cols']=cols;cam(W,H,PP,(math.pi/2-tilt,0,0),(W/2/PP,-60*math.cos(tilt),-H/2/PP/math.cos(tilt)+60*math.sin(tilt)));sun((math.radians(50),0,math.radians(35)),3.0);sun((math.radians(60),0,math.radians(200)),1.6,(.5,.6,1));S.render.film_transparent=True
S.render.engine='CYCLES';y=S.cycles;y.samples=24;y.use_denoising=False;y.max_bounces=4;y.use_adaptive_sampling=False;S.view_settings.view_transform='Standard'
v=S.view_layers[0];v.use_pass_diffuse_color=True;v.use_pass_normal=True;v.use_pass_position=True
S.render.image_settings.file_format='OPEN_EXR_MULTILAYER';S.render.filepath=OUT+'/'+WHAT;json.dump(meta,open(OUT+'/'+WHAT+'.json','w'));bpy.ops.render.render(write_still=True)
