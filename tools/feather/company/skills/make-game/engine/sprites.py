# any 3D model -> pictures from every side. blender -b -P sprites.py -- out ppu spp cars|people
import bpy,sys,json,math,random,glob,os
from mathutils import Vector
a=sys.argv[sys.argv.index('--')+1:];OUT=a[0];PPU=float(a[1]);SPP=int(a[2]);KIND=a[3]
L={os.path.basename(p)[:-4]:p for p in glob.glob('raw/Low_Poly_City_Kit/**/*.glb',recursive=True)};K='raw/KayKit_City_Builder_Bits/';C='raw/Kenney_Car_Kit/'
bpy.ops.wm.read_factory_settings(use_empty=True);S=bpy.context.scene;q=math.sqrt(.5);EL=math.radians(35);se,ce=math.sin(EL),math.cos(EL)
def mat(n,c,r=.75):
    m=bpy.data.materials.new(n);m.use_nodes=True;p=m.node_tree.nodes['Principled BSDF'];p.inputs['Base Color'].default_value=(*c,1);p.inputs['Roughness'].default_value=r;return m
def grab(f,name,fix=None):
    b=set(bpy.data.objects);bpy.ops.import_scene.gltf(filepath=f);bpy.context.view_layer.update();n=[o for o in bpy.data.objects if o not in b]
    c=bpy.data.collections.new(name)
    for o in n:
        for u in list(o.users_collection):u.objects.unlink(o)
        c.objects.link(o)
    P=[o.matrix_world@Vector(v) for o in n if o.type=='MESH' for v in o.bound_box];ln=max(p.y for p in P)-min(p.y for p in P);lo=min(p.z for p in P)
    for o in n:
        if o.type=='MESH' and fix:
            for s in o.material_slots:
                if s.material and s.material.name.split('.')[0]==fix[0]:s.link='OBJECT';s.material=mat('c',fix[1],.4)
    return c,ln,lo
items=[]  # (collection, rot, scale, z)
if KIND=='cars':
    CW,CH=176,140;D=32
    hx=lambda h:tuple((int(h[i:i+2],16)/255)**2.2 for i in(0,2,4))
    LIST=[('red',L['carro'],None,.95),('blue',L['carro'],('vermelho',hx('2a6fd6')),.95),('green',L['carro'],('vermelho',hx('2f9e52')),.95),('white',L['carro_eletrico'],None,.95),('purple',L['carro'],('vermelho',hx('7a43c9')),.95),('hatch',K+'car_hatchback.gltf',None,.84),('wagon',K+'car_stationwagon.gltf',None,.96),('taxi',L['taxi'],None,.97),('police',K+'car_police.gltf',None,.96),('ambulance',L['ambulancia'],None,1.12),('bus',L['onibus'],None,1.83),('truck',L['caminhao'],None,1.4),('fire',L['caminhao_bombeiros'],None,1.55),('sport',C+'sedan-sports.glb',None,1.0),('racer',C+'race-future.glb',None,1.08)]
    for n,f,fx,ln in LIST:
        c,l,lo=grab(f,n,fx);k=ln/l
        flip=0 if n in('sport','racer') or f.startswith(K) else math.pi  # this kit's cars point the other way: always look at face.py's sheet
        for d in range(D):items.append((c,math.pi/2-d*2*math.pi/D+flip,k,-lo*k))
    names=[x[0] for x in LIST];fr=1
else:
    CW,CH=76,72;H=.6;rnd=random.Random(5)
    hx=lambda h:tuple((int(h[i:i+2],16)/255)**2.2 for i in(0,2,4));mats={}
    def M(h):
        if h not in mats:mats[h]=mat(h,hx(h))
        return mats[h]
    def add(c,f,m,loc,sc=(1,1,1),rot=(0,0,0),par=None,**k):
        f(location=(0,0,0),**k);o=bpy.context.object
        for u in list(o.users_collection):u.objects.unlink(o)
        c.objects.link(o);o.data.materials.append(m);o.scale=sc;o.rotation_euler=rot;o.location=loc
        for p in o.data.polygons:p.use_smooth=True
        if par:o.parent=par
        return o
    P=bpy.ops.mesh;sph=dict(segments=16,ring_count=10)
    def person(n,w,t):  # t None = standing, else 0..1 through a step. faces -Y
        c=bpy.data.collections.new(n);s=0 if t is None else math.sin(t*2*math.pi);co=0 if t is None else math.cos(t*2*math.pi);bob=0 if t is None else .025*abs(co)
        def limb(x,z,ln,r,m,ang,foot=None):
            e=bpy.data.objects.new('e',None);c.objects.link(e);e.location=(x,0,z);e.rotation_euler=(ang,0,0)
            add(c,P.primitive_cylinder_add,m,(0,0,-ln/2),par=e,radius=r,depth=ln,vertices=10)
            add(c,P.primitive_uv_sphere_add,foot or m,(0,-.02 if foot and x and z<.35 else 0,-ln),(1,1.35,.8) if foot and z<.35 else (1,1,1),par=e,radius=r*1.12,**sph)
        limb(-.062,.3+bob,.24,.05,M(w['leg']),s*.75,M(w['shoe']));limb(.062,.3+bob,.24,.05,M(w['leg']),-s*.75,M(w['shoe']))
        add(c,P.primitive_uv_sphere_add,M(w['top']),(0,0,.43+bob),(.135,.105,.17),radius=1,**sph)
        if w.get('skirt'):add(c,P.primitive_cone_add,M(w['leg2']),(0,0,.31+bob),radius1=.16,radius2=.09,depth=.17,vertices=16)
        limb(-.15,.53+bob,.19,.04,M(w['sleeve']),-s*.8,M(w['skin']));limb(.15,.53+bob,.19,.04,M(w['sleeve']),s*.8,M(w['skin']))
        hz=.76+bob;add(c,P.primitive_uv_sphere_add,M(w['skin']),(0,0,hz),(.165,.155,.165),radius=1,**sph)
        for x in(-.06,.06):add(c,P.primitive_uv_sphere_add,M('16131f'),(x,-.146,hz-.005),(.02,.014,.03),radius=1,**sph)
        h=M(w['hair']);k=w['style']
        if k=='volt':
            add(c,P.primitive_uv_sphere_add,h,(0,.03,hz+.045),(.178,.165,.15),radius=1,**sph)
            for x,y,z,rx,ry,l in((-.1,-.09,.1,.9,-.6,.16),(.02,-.12,.12,1.0,.1,.15),(.12,-.07,.1,.8,.8,.15),(-.05,.0,.19,.2,-.4,.26),(.07,.02,.18,.1,.5,.2),(0,.13,.12,-.9,0,.2),(.14,.08,.06,-.4,1.2,.16),(-.14,.08,.06,-.4,-1.2,.16)):add(c,P.primitive_cone_add,h,(x,y,hz+z),rot=(rx,ry,0),radius1=.075,radius2=0,depth=l,vertices=8)
            for x in(-1,1):add(c,P.primitive_cylinder_add,M('5b3a9e'),(x*.175,0,hz-.01),rot=(0,math.pi/2,0),radius=.075,depth=.06,vertices=16);add(c,P.primitive_cylinder_add,M('ff9a2e'),(x*.208,0,hz-.01),rot=(0,math.pi/2,0),radius=.04,depth=.012,vertices=12)
            add(c,P.primitive_torus_add,M('5b3a9e'),(0,.0,hz),rot=(math.pi/2,0,0),major_radius=.185,minor_radius=.02,major_segments=24,minor_segments=8)
        elif k!='bald':
            add(c,P.primitive_uv_sphere_add,h,(0,.028,hz+.035),(.176,.168,.152) if k!='afro' else (.23,.21,.2),radius=1,**sph)
            if k=='bun':add(c,P.primitive_uv_sphere_add,h,(0,.1,hz+.17),radius=.075,**sph)
            if k=='long':add(c,P.primitive_uv_sphere_add,h,(0,.095,hz-.09),(.15,.08,.17),radius=1,**sph)
            if k=='cap':add(c,P.primitive_uv_sphere_add,M(w['hat']),(0,.0,hz+.07),(.18,.172,.125),radius=1,**sph);add(c,P.primitive_cylinder_add,M(w['hat']),(0,-.15,hz+.075),(1,.8,1),radius=.12,depth=.018,vertices=16)
        return c
    W=[dict(leg='2b3352',shoe='f2f2f2',top='ffc21c',sleeve='ffc21c',skin='f2b98c',hair='14a89a',style='volt')]
    sk=['6b4226','8d5a36','f0c09a','a86b42','4f2f1c','d9a06f'];tops=['e2483d','2f7fd6','ffffff','33a866','ff8fb8','f39a2b','8a55cf','222b3a','62c7d9'];st=['short','afro','long','cap','bun','short','bald','afro','long','cap','short']
    for i in range(11):
        t=tops[i%9];s=sk[i%6];W.append(dict(leg=rnd.choice(['2b3352','55606e','c9b28a','1d1d26','3f6fa8']) if i not in(2,4,8) else s,leg2=tops[(i+4)%9],skirt=i in(2,4,8),shoe=rnd.choice(['f2f2f2','222222','d8413a']),top=t,sleeve=t if i%3 else s,skin=s,hair=rnd.choice(['17120f','2a1a10','5a3418']) if i%6!=2 else 'b8742c',style=st[i],hat=tops[(i+2)%9]))
    names=[];FR=[None]+[i/8 for i in range(8)]
    for i,w in enumerate(W):
        D=16 if i==0 else 8;names.append(('volt' if i==0 else 'p%d'%i,D))
        cs=[person('%d_%d'%(i,j),w,t) for j,t in enumerate(FR)]
        for d in range(D):
            for c in cs:items.append((c,math.pi/2-d*2*math.pi/D,H,0))
    fr=9
cols=32 if KIND=='cars' else 36;rows=math.ceil(len(items)/cols);WW,HH=cols*CW,rows*CH
for i,(c,r,s,z) in enumerate(items):
    sx=(i%cols+(.5 if KIND=='cars' else .3))*CW;sy=(i//cols+.62 if KIND=='cars' else i//cols+.8)*CH;u,v=sx/(q*PPU),sy/(q*se*PPU);x,y=(u+v)/2,(v-u)/2
    e=bpy.data.objects.new('i',None);e.instance_type='COLLECTION';e.instance_collection=c;S.collection.objects.link(e);e.location=(x,-y,z);e.rotation_euler=(0,0,r);e.scale=(s,)*3
bpy.ops.mesh.primitive_plane_add(size=800);bpy.context.object.is_shadow_catcher=True
w=bpy.data.worlds.new('w');S.world=w;w.use_nodes=True;bg=w.node_tree.nodes['Background'];bg.inputs[0].default_value=(.45,.65,1,1);bg.inputs[1].default_value=.95
sun=bpy.data.lights.new('sun','SUN');so=bpy.data.objects.new('sun',sun);S.collection.objects.link(so);so.rotation_euler=(math.radians(46),0,math.radians(-28));sun.angle=.02;sun.energy=3.6;sun.color=(1,.93,.8)
c=bpy.data.cameras.new('c');c.type='ORTHO';o=bpy.data.objects.new('c',c);S.collection.objects.link(o);S.camera=o;c.ortho_scale=max(WW,HH)/PPU;c.clip_end=2000;o.rotation_euler=(math.pi/2-EL,0,math.pi/4)
o.location=Vector((q,q,0))*(WW/2/PPU)+Vector((-q*se,q*se,ce))*(-HH/2/PPU)+Vector((q*ce,-q*ce,se))*500
S.render.engine='CYCLES';y=S.cycles;y.samples=SPP;y.use_denoising=False;y.max_bounces=3;y.use_adaptive_sampling=False;S.render.film_transparent=True;S.render.resolution_x=WW;S.render.resolution_y=HH;S.view_settings.view_transform='Standard'
v=S.view_layers[0];v.use_pass_diffuse_color=True;v.use_pass_normal=True;v.use_pass_position=True
S.render.image_settings.file_format='OPEN_EXR_MULTILAYER';S.render.filepath=OUT+'/'+KIND;os.makedirs(OUT,exist_ok=True)
json.dump(dict(names=names,cw=CW,ch=CH,cols=cols,fr=fr,ax=.5 if KIND=='cars' else .3,ay=.62 if KIND=='cars' else .8),open(OUT+'/'+KIND+'.json','w'));bpy.ops.render.render(write_still=True)
