# The ten looks, one at a time, on one picture: blender -b -P look10.py -- STAGE(1..10) OUT.png SAMPLES W H . Everything here is made by code or CC0
import bpy,sys,math,random
from mathutils import Vector
a=sys.argv[sys.argv.index('--')+1:];ST=int(a[0]);OUT=a[1];SPP=int(a[2]);RW,RH=int(a[3]),int(a[4]);on=lambda n:ST>=n
bpy.ops.wm.read_factory_settings(use_empty=True);S=bpy.context.scene;C=S.collection;R=random.Random(4)
def node(m,t,**k):
    n=m.node_tree.nodes.new(t)
    for q,v in k.items():setattr(n,q,v)
    return n
def mat(n,c,r=.5,me=0,coat=0,em=None,es=0):
    m=bpy.data.materials.new(n);m.use_nodes=True;p=m.node_tree.nodes['Principled BSDF']
    def s(k,v):
        for q in k:
            if q in p.inputs:p.inputs[q].default_value=v;return
    s(['Base Color'],(*c,1))
    if on(2):s(['Roughness'],r);s(['Metallic'],me);s(['Coat Weight','Clearcoat'],coat);s(['Coat Roughness','Clearcoat Roughness'],.03)
    else:s(['Roughness'],.95);s(['Specular IOR Level','Specular'],.1)
    if em:s(['Emission Color','Emission'],(*em,1));s(['Emission Strength'],es)
    return m
def link(m,x,y):m.node_tree.links.new(x,y)
def obj(n,V,F,m,smooth=False):
    me=bpy.data.meshes.new(n);me.from_pydata(V,[],F);me.materials.append(m)
    if smooth:me.polygons.foreach_set('use_smooth',[True]*len(F))
    o=bpy.data.objects.new(n,me);C.objects.link(o);return o
bendy=lambda y:7*math.sin(y*.018)-.0  # where the middle of the road is
hill=lambda x,y:(max(0,abs(x-bendy(y))-9)**1.25)*.13*(1+.5*math.sin(y*.05+x*.1))
# ground
G=mat('grass',(.075,.16,.035),.95);N=120;V=[];F=[]
for j in range(N*2):
    for i in range(N):
        y=-14+j*1.6;x=bendy(y)+(i-N/2)*1.5;V.append((x,y,hill(x,y)-.06))
for j in range(N*2-1):
    for i in range(N-1):b=j*N+i;F.append((b,b+1,b+N+1,b+N))
obj('ground',V,F,G,True)
if on(3):
    p=G.node_tree.nodes['Principled BSDF'];t=node(G,'ShaderNodeTexNoise');t.inputs['Scale'].default_value=9;t.inputs['Detail'].default_value=8;cr=node(G,'ShaderNodeValToRGB');cr.color_ramp.elements[0].color=(.035,.085,.015,1);cr.color_ramp.elements[1].color=(.16,.27,.06,1);link(G,t.outputs[0],cr.inputs[0]);link(G,cr.outputs[0],p.inputs['Base Color']);b=node(G,'ShaderNodeBump');b.inputs['Strength'].default_value=.6;link(G,t.outputs[0],b.inputs['Height']);link(G,b.outputs[0],p.inputs['Normal'])
# road
A=mat('road',(.055,.055,.06),.9)
def strip(n,x0,x1,m,z,y0=-14,y1=300,st=1.5,gap=None):
    V=[];F=[];y=y0
    while y<y1:
        if not gap or (y//gap)%2==0:
            k=len(V);yy=y+st
            V+=[(bendy(y)+x0,y,z),(bendy(y)+x1,y,z),(bendy(yy)+x1,yy,z),(bendy(yy)+x0,yy,z)];F.append((k,k+1,k+2,k+3))
        y+=st
    return obj(n,V,F,m)
strip('road',-6.5,6.5,A,0);W=mat('line',(.75,.75,.72),.6)
for s in(-1,1):strip('l',s*6-.12,s*6+.12,W,.006)
strip('mid',-.1,.1,W,.006,gap=4.5)
red,wht=mat('kr',(.6,.03,.03),.55),mat('kw',(.75,.75,.75),.55)
for s in(-1,1):
    strip('k',s*6.95-.45,s*6.95+.45,wht,.035);strip('k2',s*6.95-.45,s*6.95+.45,red,.04,gap=3)
if on(3) or on(8):
    p=A.node_tree.nodes['Principled BSDF'];co=node(A,'ShaderNodeTexCoord');t=node(A,'ShaderNodeTexNoise');t.inputs['Scale'].default_value=70;t.inputs['Detail'].default_value=6;b=node(A,'ShaderNodeBump');b.inputs['Strength'].default_value=.35;b.inputs['Distance'].default_value=.03;link(A,co.outputs['Object'],t.inputs['Vector']);link(A,t.outputs[0],b.inputs['Height']);link(A,b.outputs[0],p.inputs['Normal'])
    g=node(A,'ShaderNodeTexNoise');g.inputs['Scale'].default_value=.55;g.inputs['Detail'].default_value=5;link(A,co.outputs['Object'],g.inputs['Vector']);cr=node(A,'ShaderNodeValToRGB');cr.color_ramp.elements[0].color=(.03,.03,.034,1);cr.color_ramp.elements[1].color=(.10,.10,.105,1);link(A,g.outputs[0],cr.inputs[0]);link(A,cr.outputs[0],p.inputs['Base Color'])
    if on(8):  # puddles: mirror in the low bits, damp everywhere else
        rr=node(A,'ShaderNodeValToRGB');rr.color_ramp.elements[0].position=.46;rr.color_ramp.elements[0].color=(.015,.015,.015,1);rr.color_ramp.elements[1].position=.6;rr.color_ramp.elements[1].color=(.26,.26,.26,1);link(A,g.outputs[0],rr.inputs[0]);link(A,rr.outputs[0],p.inputs['Roughness']);link(A,rr.outputs[0],b.inputs['Strength'])
# cars
def carmodel(x,y,yaw,col,no):
    root=bpy.data.objects.new('car',None);C.objects.link(root);root.location=(x,y,0);root.rotation_euler[2]=yaw
    pm=mat('paint%d'%no,col,.28,.35,1);gl=mat('glass%d'%no,(.012,.014,.02),.04,0,1);rb=mat('rub%d'%no,(.018,.018,.018),.85);cb=mat('carb%d'%no,(.03,.03,.034),.35,.2,.6);al=mat('rim%d'%no,(.6,.6,.62),.22,1);tl=mat('tail%d'%no,(.3,.0,.0),.3,0,0,(1,.03,.01),6 if on(8) else 2);hl=mat('head%d'%no,(.9,.9,.9),.2,0,0,(1,.93,.8),14 if on(8) else 3)
    def add(o,m,bev=0,sub=0):
        o.parent=root;o.data.materials.clear();o.data.materials.append(m)
        if bev and on(1):q=o.modifiers.new('b','BEVEL');q.width=bev;q.segments=4;q.limit_method='ANGLE'
        if sub and on(1):q=o.modifiers.new('s','SUBSURF');q.levels=q.render_levels=sub
        o.data.polygons.foreach_set('use_smooth',[True]*len(o.data.polygons));return o
    if not on(1):
        bpy.ops.mesh.primitive_cube_add(size=1,location=(0,0,.55));o=bpy.context.object;o.scale=(1.9,4.3,.7);add(o,pm);bpy.ops.mesh.primitive_cube_add(size=1,location=(0,-.2,1.1));o=bpy.context.object;o.scale=(1.5,2,.5);add(o,gl);return
    # body: rings along its length, each a rounded box: (y, half width, bottom, shoulder, top)
    P=[(-2.22,.80,.42,.74,.86),(-2.1,.93,.26,.80,.96),(-1.55,.99,.18,.80,.99),(-.9,.955,.16,.72,.90),(0,.93,.15,.68,.84),(.9,.96,.15,.70,.83),(1.45,.985,.16,.70,.79),(2.0,.93,.17,.56,.62),(2.28,.74,.24,.42,.46)];n=16;V=[];F=[]
    for y,w,b,sh,tp in P:
        prof=[(-w*.86,b),(-w,b+.12),(-w,(b+sh)/2),(-w*.985,sh-.04),(-w*.9,sh+(tp-sh)*.6),(-w*.62,tp),(-w*.3,tp+.012),(0,tp+.016)];prof=prof+[(-q[0],q[1]) for q in reversed(prof[:-1])]+[(0,b)]
        V+=[(q[0],y,q[1]) for q in prof]
    for i in range(len(P)-1):
        for k in range(n):F.append((i*n+k,i*n+(k+1)%n,(i+1)*n+(k+1)%n,(i+1)*n+k))
    F+=[tuple(range(n))[::-1],tuple(range((len(P)-1)*n,len(P)*n))];o=obj('body',V,F,pm);add(o,pm,0,2)
    K=[(-1.62,.60,.93,.95),(-1.1,.66,.88,1.13),(-.45,.68,.84,1.22),(.15,.66,.82,1.2),(.62,.64,.80,1.02),(1.12,.66,.77,.80)];V=[];F=[];n=9
    for y,w,b,tp in K:prof=[(-w-.12,b-.06),(-w-.06,b+(tp-b)*.35),(-w*.94,b+(tp-b)*.78),(-w*.72,tp),(0,tp+.03),(w*.72,tp),(w*.94,b+(tp-b)*.78),(w+.06,b+(tp-b)*.35),(w+.12,b-.06)];V+=[(q[0],y,q[1]) for q in prof]
    for i in range(len(K)-1):
        for k in range(n-1):F.append((i*n+k,i*n+k+1,(i+1)*n+k+1,(i+1)*n+k))
    o=obj('cab',V,F,gl);add(o,gl,0,2)
    bpy.ops.mesh.primitive_cube_add(size=1,location=(0,-.38,1.235));o=bpy.context.object;o.scale=(.98,.95,.035);add(o,pm,.03)
    for sx in(-1,1):
        for yy in(-1.42,1.42):
            bpy.ops.mesh.primitive_cylinder_add(radius=.355,depth=.30,location=(sx*.86,yy,.355),rotation=(0,math.pi/2,0),vertices=40);add(bpy.context.object,rb,.05)
            bpy.ops.mesh.primitive_cylinder_add(radius=.235,depth=.31,location=(sx*.865,yy,.355),rotation=(0,math.pi/2,0),vertices=32);add(bpy.context.object,al,.015)
            for q in range(5):bpy.ops.mesh.primitive_cube_add(size=1,location=(sx*1.02,yy+math.cos(q*1.257)*.12,.355+math.sin(q*1.257)*.12),rotation=(q*1.257,0,0));o=bpy.context.object;o.scale=(.02,.2,.05);add(o,cb,.01)
        bpy.ops.mesh.primitive_cube_add(size=1,location=(sx*.63,-2.2,.79));o=bpy.context.object;o.scale=(.46,.07,.06);add(o,tl,.02);bpy.ops.mesh.primitive_cube_add(size=1,location=(sx*.66,2.03,.57),rotation=(.5,0,sx*-.3));o=bpy.context.object;o.scale=(.32,.16,.05);add(o,hl,.02)
        bpy.ops.mesh.primitive_cube_add(size=1,location=(sx*.62,-2.02,1.1));o=bpy.context.object;o.scale=(.05,.12,.34);add(o,cb,.01);bpy.ops.mesh.primitive_cube_add(size=1,location=(sx*1.0,.55,.93));o=bpy.context.object;o.scale=(.2,.1,.11);add(o,pm,.04)
        bpy.ops.mesh.primitive_cylinder_add(radius=.06,depth=.1,location=(sx*.28,-2.28,.34),rotation=(math.pi/2,0,0),vertices=24);add(bpy.context.object,al)
    bpy.ops.mesh.primitive_cube_add(size=1,location=(0,-2.08,1.29),rotation=(.12,0,0));o=bpy.context.object;o.scale=(1.78,.36,.035);add(o,cb,.015);bpy.ops.mesh.primitive_cube_add(size=1,location=(0,-2.2,.3));o=bpy.context.object;o.scale=(1.55,.16,.2);add(o,cb,.03);bpy.ops.mesh.primitive_cube_add(size=1,location=(0,-2.235,.62));o=bpy.context.object;o.scale=(1.7,.02,.24);add(o,cb,.01)
L=[(1.6,1.5,(.62,.02,.02)),(-2.4,9.5,(.015,.10,.42)),(2.6,19,(.78,.50,.02)),(-1.6,31,(.6,.62,.65))]
for i,(x,y,c) in enumerate(L):carmodel(bendy(y)+x,y,-math.atan(7*.018*math.cos(y*.018))+(.03 if i==0 else 0),c,i)
# trees
bark=mat('bark',(.07,.045,.028),.9);leaf=[mat('lf%d'%i,c,.75) for i,c in enumerate([(.025,.075,.022),(.04,.10,.025),(.06,.115,.03)])]
def pine(i):
    r=random.Random(i);V=[];F=[];h=1
    for l in range(13):
        z=.16+l*.066;w=(1-z)*.34+.02;m=16
        for k in range(m):
            t=k/m*6.283+l*.7+r.random()*.3;q=w*(.7+r.random()*.5);b=len(V);d=.05+.02*r.random();V+=[(math.cos(t-.17)*q*.5,math.sin(t-.17)*q*.5,z-.005),(math.cos(t)*q,math.sin(t)*q,z-d*1.3),(math.cos(t+.17)*q*.5,math.sin(t+.17)*q*.5,z-.005),(0,0,z+.075)];F+=[(b,b+1,b+3),(b+1,b+2,b+3)]
    for k in range(6):t=k/6*6.283;V.append((math.cos(t)*.022,math.sin(t)*.022,0));V.append((math.cos(t)*.012,math.sin(t)*.012,.5))
    b=len(V)-12;nf=len(F)
    for k in range(6):F.append((b+k*2,b+(k*2+2)%12,b+(k*2+3)%12,b+k*2+1))
    me=bpy.data.meshes.new('pine%d'%i);me.from_pydata(V,[],F);me.materials.append(leaf[i%3]);me.materials.append(bark)
    for q in range(nf,len(F)):me.polygons[q].material_index=1
    return me
if on(4):
    T=[pine(i) for i in range(6)]
    for i in range(5200):
        y=R.uniform(4,300)**1.0;s=R.choice((-1,1));x=bendy(y)+s*(10.5+abs(R.gauss(0,1))*28);o=bpy.data.objects.new('t',T[i%6]);C.objects.link(o);h=R.uniform(6,13);o.location=(x,y,hill(x,y)-.3);o.scale=(h,h,h);o.rotation_euler[2]=R.random()*6.28
else:
    cube=bpy.data.meshes.new('c');q=.5;cube.from_pydata([(-q,-q,0),(q,-q,0),(q,q,0),(-q,q,0),(0,0,2)],[],[(0,1,4),(1,2,4),(2,3,4),(3,0,4)]);cube.materials.append(leaf[1])
    for i in range(26):y=14+i*9;x=bendy(y)+(-1)**i*13;o=bpy.data.objects.new('t',cube);C.objects.link(o);o.location=(x,y,0);o.scale=(3,3,3)
# rail
st=mat('steel',(.42,.43,.45),.3,1)
for s in(-1,1):
    V=[];F=[]
    for j in range(140):
        y=-14+j*2;V+=[(bendy(y)+s*8.6,y,.45),(bendy(y)+s*(8.6-.06),y,.6),(bendy(y)+s*8.6,y,.78)]
        if j:b=j*3;F+=[(b-3,b,b+1,b-2),(b-2,b+1,b+2,b-1)]
    obj('rail',V,F,st,True)
# sky and light
w=bpy.data.worlds.new('w');S.world=w;w.use_nodes=True;nt=w.node_tree;bg=nt.nodes['Background'];wet=on(8)
bg.inputs[0].default_value=(.10,.28,.72,1);bg.inputs[1].default_value=1
if on(5):
    tc=nt.nodes.new('ShaderNodeTexCoord');mp=nt.nodes.new('ShaderNodeMapping');mp.inputs['Scale'].default_value=(1.1,1.1,3.6);nz=nt.nodes.new('ShaderNodeTexNoise');nz.inputs['Scale'].default_value=2.3;nz.inputs['Detail'].default_value=12;nz.inputs['Roughness'].default_value=.62;cr=nt.nodes.new('ShaderNodeValToRGB');e=cr.color_ramp.elements;e[0].position=.40 if not wet else .30;e[1].position=.70;col=lambda *c:(*c,1)
    if wet:e[0].color=col(.13,.16,.22);e[1].color=col(.62,.60,.60);x=e.new(.5);x.color=col(.27,.30,.37)
    else:e[0].color=col(.13,.33,.75);e[1].color=col(1,.98,.95);x=e.new(.53);x.color=col(.55,.68,.88)
    L_=nt.links.new;L_(tc.outputs['Generated'],mp.inputs[0]);L_(mp.outputs[0],nz.inputs['Vector']);L_(nz.outputs[0],cr.inputs[0]);L_(cr.outputs[0],bg.inputs[0])
bg.inputs[1].default_value=(1.0 if not wet else .62) if on(7) else .55
sun=bpy.data.lights.new('s','SUN');so=bpy.data.objects.new('s',sun);C.objects.link(so);so.rotation_euler=(math.radians(57),0,math.radians(38));sun.energy=4.2 if not wet else 1.1;sun.color=(1,.90,.74) if not wet else (1,.80,.62);sun.angle=.012 if not wet else .3
if hasattr(sun,'use_shadow'):sun.use_shadow=on(6)
if hasattr(sun,'cycles'):sun.cycles.cast_shadow=on(6)
if not on(6):
    for o in C.objects:
        if o.type=='MESH':o.visible_shadow=False
if wet:  # headlamps throw light on the wet road, and the air has weight
    for x,y,c in L:
        for s in(-.66,.66):
            l=bpy.data.lights.new('h','SPOT');l.energy=900;l.spot_size=.9;l.spot_blend=.7;l.color=(1,.92,.78);o=bpy.data.objects.new('h',l);C.objects.link(o);o.location=(bendy(y)+x+s,y+2.35,.6);o.rotation_euler=(math.radians(84),0,0)
        l=bpy.data.lights.new('t','AREA');l.energy=11;l.size=1.4;l.color=(1,.04,.02);o=bpy.data.objects.new('t',l);C.objects.link(o);o.location=(bendy(y)+x,y-2.4,.75);o.rotation_euler=(math.radians(-70),0,0)
if on(9):  # rain: streaks near the camera, and spray hanging behind every car
    rm=mat('rain',(.8,.85,.95),.1,0,0,(.75,.82,.95),.5);rm.node_tree.nodes['Principled BSDF'].inputs['Alpha'].default_value=.42;V=[];F=[]
    for i in range(3400):
        y=-4+R.random()**1.2*46;x=bendy(max(0,y))+R.uniform(-1,1)*(5+y*.7);z=R.uniform(0,9);l=R.uniform(.25,.7);k=.0008+.00016*(y+6);b=len(V);V+=[(x-k,y,z),(x+k,y,z),(x+k+.05*l,y+.1*l,z+l),(x-k+.05*l,y+.1*l,z+l)];F.append((b,b+1,b+2,b+3))
    obj('rain',V,F,rm)
    pf=bpy.data.materials.new('puff');pf.use_nodes=True;n=pf.node_tree.nodes;n.clear();ou=n.new('ShaderNodeOutputMaterial');vo=n.new('ShaderNodeVolumePrincipled');vo.inputs['Color'].default_value=(.86,.9,.97,1);co=n.new('ShaderNodeTexCoord');nz=n.new('ShaderNodeTexNoise');nz.inputs['Scale'].default_value=2.2;nz.inputs['Detail'].default_value=4;gr=n.new('ShaderNodeTexGradient');gr.gradient_type='SPHERICAL';m1=n.new('ShaderNodeMath');m1.operation='SUBTRACT';m1.inputs[1].default_value=.42;m2=n.new('ShaderNodeMath');m2.operation='MULTIPLY';m3=n.new('ShaderNodeMath');m3.operation='MULTIPLY';m3.inputs[1].default_value=7;k=pf.node_tree.links.new;k(co.outputs['Object'],gr.inputs[0]);k(co.outputs['Object'],nz.inputs['Vector']);k(nz.outputs[0],m1.inputs[0]);k(m1.outputs[0],m2.inputs[0]);k(gr.outputs[1],m2.inputs[1]);k(m2.outputs[0],m3.inputs[0]);k(m3.outputs[0],vo.inputs['Density']);k(vo.outputs[0],ou.inputs['Volume'])
    for x,y,c in L[1:]:
        for i in range(3):bpy.ops.mesh.primitive_uv_sphere_add(radius=1,location=(bendy(y)+x+R.uniform(-.5,.5),y-3.4-i*1.6,.7+i*.35));o=bpy.context.object;o.scale=(1.5+i*.5,1.7,.9+i*.35);o.data.materials.append(pf)
c=bpy.data.cameras.new('c');co=bpy.data.objects.new('c',c);C.objects.link(co);S.camera=co;co.location=(bendy(-6)-1.7,-6.6,1.42);tg=Vector((bendy(9)+.9,9,1.0));co.rotation_euler=(tg-co.location).to_track_quat('-Z','Y').to_euler();c.lens=30;c.clip_end=800
if on(7):c.dof.use_dof=True;c.dof.focus_distance=8.2;c.dof.aperture_fstop=5.6
S.render.engine='CYCLES';cy=S.cycles;cy.samples=SPP;cy.use_adaptive_sampling=True;cy.adaptive_threshold=.03;cy.max_bounces=7 if on(7) else 1;cy.diffuse_bounces=3 if on(7) else 0;cy.glossy_bounces=4 if on(2) else 1;cy.volume_bounces=1;cy.sample_clamp_indirect=6;cy.use_denoising=False
S.render.resolution_x=RW;S.render.resolution_y=RH;S.view_settings.view_transform='Filmic' if on(5) else 'Standard';S.view_settings.look='Medium High Contrast' if on(5) else 'None';S.view_settings.exposure=.35 if wet else (.1 if on(5) else 0)
vl=S.view_layers[0];vl.use_pass_diffuse_color=True;vl.use_pass_normal=True;vl.use_pass_mist=False
S.render.image_settings.file_format='OPEN_EXR_MULTILAYER';S.render.filepath=OUT;bpy.ops.render.render(write_still=True)
