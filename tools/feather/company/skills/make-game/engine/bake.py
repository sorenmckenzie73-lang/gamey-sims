# recipe -> painted world. blender -b -P bake.py -- city.json out ppu samples day|night
import bpy,sys,json,random,math,glob,os
import numpy as np
from mathutils import Vector,Matrix
a=sys.argv[sys.argv.index('--')+1:];R=json.load(open(a[0]));OUT=a[1];PPU=float(a[2]);SPP=int(a[3]);NIGHT=a[4]=='night'
N=R['size'];rnd=random.Random(R['seed']);os.makedirs(OUT,exist_ok=True)
L={os.path.basename(p)[:-4]:p for p in glob.glob('raw/Low_Poly_City_Kit/**/*.glb',recursive=True)};K='raw/KayKit_City_Builder_Bits/'
bpy.ops.wm.read_factory_settings(use_empty=True);S=bpy.context.scene;cache={}
def model(n):
    if n in cache:return cache[n]
    b=set(bpy.data.objects);bpy.ops.import_scene.gltf(filepath=K+n[2:]+'.gltf' if n[:2]=='K:' else L[n]);bpy.context.view_layer.update()
    c=bpy.data.collections.new(n)
    for o in [o for o in bpy.data.objects if o not in b]:
        for u in list(o.users_collection):u.objects.unlink(o)
        c.objects.link(o)
    cache[n]=c;return c
def put(n,x,y,rot=0,z=0,s=1):  # game units: x right-down, y left-down
    e=bpy.data.objects.new(n,None);e.instance_type='COLLECTION';e.instance_collection=model(n);S.collection.objects.link(e);e.location=(x,-y,z);e.rotation_euler=(0,0,rot);e.scale=(s,)*3;return e
size={'estadio':4,'parque':4,'parque_diversoes':3,'museu':3,'shopping':2,'feira_livre':2,'hospital':2,'escola':2,'igreja_matriz':2,'prefeitura':2,'condominio_guarita':2,'conjunto_habitacional':2,'casa_alto_padrao':2}
G=[['' for _ in range(N)] for _ in range(N)]  # G[y][x]
def land(x,y):
    dx,dy=(x-13.5)/11.9,(y-13.5)/11.9;t=math.atan2(dy,dx);return (abs(dx)**5+abs(dy)**5)**.2<1+.035*math.sin(3*t+1)+.03*math.sin(7*t)
for y in range(N):
    for x in range(N):G[y][x]='s' if land(x,y) else '~'
for x0,y0,x1,y1 in R['roads']:
    for y in range(y0,y1+1):
        for x in range(x0,x1+1):G[y][x]='#'
places=[]
def fill(n,x,y):
    k=size.get(n,1)
    for j in range(k):
        for i in range(k):G[y+j][x+i]='b'
    places.append([n,x,y,k])
for n,x,y in R['places']:fill(n,x,y)
Z={'tall':['escritorio','hotel','predio_alto','K:building_C','K:building_D','K:building_G','K:building_H','predio_misto','predio_apartamentos','K:building_E','K:building_F'],
'shop':['loja_esquina','loja_simples','mercado','restaurante','banco','galeria_salas','K:building_A','K:building_B','K:building_E','predio_misto','K:building_F'],
'home':['casa_media','casa_sobrado','casa_simples','casa_simples_b','casa_simples_c','casa_sotao','casa_medio_alta','casa_madeira_sul','casa_terraco','casa_economica'],
'color':['casas_geminadas','casas_geminadas_b','casas_comunidade','casa_terraco','predio_economico','casa_sobrado']}
bag={}
def pick(z):
    if not bag.get(z):bag[z]=Z[z][:];rnd.shuffle(bag[z])
    return bag[z].pop()
road=lambda x,y:0<=x<N and 0<=y<N and G[y][x]=='#'
for x0,y0,x1,y1,z in R['zones']:
    for y in range(y0,y1+1):
        for x in range(x0,x1+1):
            if G[y][x]!='s':continue
            near=[d for d,(i,j) in enumerate([(0,1),(1,0),(0,-1),(-1,0)]) if road(x+i,y+j)]
            if z=='beach' and near and rnd.random()<.3:places.append([rnd.choice(['restaurante','casa_terraco','loja_simples','casa_media']),x,y,1]);G[y][x]='b'
            elif z!='beach' and (near or (z=='tall' and rnd.random()<.5)):places.append([pick(z),x,y,1]);G[y][x]='b'
            elif z!='beach':G[y][x]='g'
for y in range(N):
    for x in range(N):
        c=G[y][x];X,Y=x*2+1,y*2+1
        if c in'~s':pass
        elif c=='g':put(rnd.choice(['arvores_mata','grama','arvores_mata']),X,Y,rnd.randrange(4)*math.pi/2)
        elif c=='#':
            n,e,s,w=road(x,y-1),road(x+1,y),road(x,y+1),road(x-1,y);k=n+e+s+w
            if k==4:put('asfalto_cruzamento',X,Y)
            elif k==3:put('asfalto_t',X,Y,math.pi/2*[not w,not s,not e,not n].index(True) )
            elif k==2 and n==s:put('asfalto_faixa_pedestre' if (x*7+y*3)%9==4 else 'asfalto_reta',X,Y,0 if n else math.pi/2)
            elif k==2:put('asfalto_curva',X,Y,math.pi/2*[ (s and w),(s and e),(n and e),(n and w)].index(True))
        else:put('calcada' ,X,Y)
def face(x,y,k):
    for i in range(k):
        if road(x+i,y+k):return 0
    for i in range(k):
        if road(x+k,y+i):return math.pi/2
    for i in range(k):
        if road(x+i,y-1):return 0
    return 0
for n,x,y,k in places:
    if n=='praca':put(n,x*2+1,y*2+1,0,.005);continue
    put(n,x*2+k,y*2+k,face(x,y,k),0 if n[:2]=='K:' else .02)
lamps=[];lights=[]
for y in range(N):
    for x in range(N):
        if G[y][x]!='#':continue
        n,e,s,w=road(x,y-1),road(x+1,y),road(x,y+1),road(x-1,y)
        X,Y=x*2+1,y*2+1
        if n+e+s+w==2 and n==s and (x+y)%2==0:
            if n:put('poste_luz',X-.88,Y,0,.06,.72);lamps.append((X-.6,Y))
            else:put('poste_luz',X,Y-.88,-math.pi/2,.06,.72);lamps.append((X,Y-.6))
        elif n+e+s+w==2 and n==s:
            q=['ipe_amarelo','K:bush','K:firehydrant','K:bush','ipe_amarelo'][(x*3+y)%5];d=.86
            for sg in(-1,1):
                if q=='ipe_amarelo' and sg==1:continue
                put(q,X+(d*sg if n else .4),Y+(.4 if n else d*sg),0,.05,.62 if q=='ipe_amarelo' else .9)
        if n+e+s+w>=3:
            for dx,dy,r in((-.85,-.85,0),(.85,.85,math.pi)):put('K:trafficlight_A',X+dx,Y+dy,r,.06);lights.append((X+dx,Y+dy))
# a real beach: sand that slopes into clear water
def mat(n,c,r=.8):
    m=bpy.data.materials.new(n);m.use_nodes=True;p=m.node_tree.nodes['Principled BSDF'];p.inputs['Roughness'].default_value=r
    if c:p.inputs['Base Color'].default_value=(*c,1)
    else:
        v=m.node_tree.nodes.new('ShaderNodeVertexColor');v.layer_name='c';m.node_tree.links.new(v.outputs[0],p.inputs['Base Color'])
    return m
def shore(gx,gy):  # rough distance to the water, + on land
    dx,dy=(gx/2-14)/12.3,(gy/2-14)/12.3;t=math.atan2(dy,dx);r=(abs(dx)**5+abs(dy)**5)**.2
    return (1+.035*math.sin(3*t+1)+.03*math.sin(7*t)+.006*math.sin(23*t)-r)*24.6
def sheet(n,z,col,st,x0,x1,rough):
    k=int((x1-x0)/st)+1;V=[];C=[];F=[]
    for j in range(k):
        for i in range(k):
            x,y=x0+i*st,x0+j*st;d=shore(x,y);V.append((x,-y,z(d,x,y)));C.append(col(d,x,y))
    for j in range(k-1):
        for i in range(k-1):b=j*k+i;F.append((b,b+k,b+k+1,b+1))
    m=bpy.data.meshes.new(n);m.from_pydata(V,[],F);l=m.color_attributes.new('c','FLOAT_COLOR','POINT')
    for i,c in enumerate(C):l.data[i].color=(*c,1)
    m.materials.append(mat(n,None,rough));m.polygons.foreach_set('use_smooth',[True]*len(F));S.collection.objects.link(bpy.data.objects.new(n,m))
mix=lambda a,b,t:tuple(p+(q-p)*min(1,max(0,t)) for p,q in zip(a,b))
sheet('sand',lambda d,x,y:min(-.01,max(-.6,d*.13-.2))+.012*math.sin(x*2.1+math.sin(y*1.3))*math.sin(y*1.7),lambda d,x,y:mix((.50,.36,.19),(.86,.70,.42),(d-.7)/.9),.25,0,N*2,.95)
def sea(d,x,y):
    s=.035*math.sin(x*1.9+1.3*math.sin(y*.8))*math.sin(y*2.3+x*.6)
    c=mix((.38,.86,.80),(.06,.55,.68),-d/3);c=mix(c,(.012,.26,.47),(-d-2.5)/9);e=min(x+6,62-x,y+6,62-y);c=mix((.012,.26,.47),c,e/7);s*=min(1,e/9);f=d+.22*math.sin(x*1.1+y*.7)+s*4
    if f>.1:c=mix(c,(.93,.98,.96),(f-.1)/.3)
    elif -1.55<f<-1.3:c=mix(c,(.85,.97,.95),.55)
    return tuple(max(0,v+s*(.5 if d>-9 else max(0,.5+(d+9)*.1))) for v in c)
sheet('sea',lambda d,x,y:-.12,sea,.25,-6,62,.35)
bpy.ops.mesh.primitive_plane_add(size=600,location=(28,-28,-.13));bpy.context.object.data.materials.append(mat('deep',(.012,.26,.47),.35))
for y in range(N):
    for x in range(N):
        if G[y][x]=='s' and rnd.random()<.42:
                px,py=x*2+rnd.uniform(.4,1.6),y*2+rnd.uniform(.4,1.6)
                if shore(px,py)>1.3:put('buriti',px,py,rnd.random()*6,0,rnd.uniform(.75,1.05))
# parasols and towels
pc=[mat('p%d'%i,c) for i,c in enumerate([(.85,.08,.08),(.95,.62,.05),(.05,.35,.75),(.9,.9,.88),(.85,.2,.45)])];wood=mat('wd',(.8,.75,.65))
def prim(f,m,*a,**k):f(*a,**k);o=bpy.context.object;o.data.materials.append(m);return o
rnd2=random.Random(3);made=0
while made<60:
    x,y=rnd2.uniform(2,N*2-2),rnd2.uniform(2,N*2-2);d=shore(x,y)
    if not .95<d<2.6 or G[int(y/2)][int(x/2)]!='s':continue
    made+=1;m=pc[made%5];prim(bpy.ops.mesh.primitive_cylinder_add,wood,radius=.014,depth=.62,location=(x,-y,.3),vertices=6)
    o=prim(bpy.ops.mesh.primitive_cone_add,m,radius1=.36,radius2=0,depth=.17,location=(x,-y,.62),vertices=10);o.data.materials.append(pc[3])
    for i,p in enumerate(o.data.polygons):p.material_index=i%2
    for sg in(-1,1):prim(bpy.ops.mesh.primitive_cube_add,pc[(made+sg)%5],size=1,location=(x+sg*.2+.1,-y-.22,.02),scale=(.2,.5,.02))
# light
w=bpy.data.worlds.new('w');S.world=w;w.use_nodes=True;bg=w.node_tree.nodes['Background'];sun=bpy.data.lights.new('sun','SUN');so=bpy.data.objects.new('sun',sun);S.collection.objects.link(so);so.rotation_euler=(math.radians(46),0,math.radians(-28));sun.angle=.02
if NIGHT:
    bg.inputs[0].default_value=(.04,.08,.25,1);bg.inputs[1].default_value=.8;sun.energy=.2;sun.color=(.5,.65,1)
    for x,y in lamps:
        l=bpy.data.lights.new('l','POINT');l.energy=24;l.color=(1,.72,.36);l.shadow_soft_size=.15;o=bpy.data.objects.new('l',l);S.collection.objects.link(o);o.location=(x,-y,1.05)
    for m in bpy.data.materials:
        if m.name.split('.')[0] in('vidro','janela','vidro_azul') and m.use_nodes:
            p=m.node_tree.nodes.get('Principled BSDF')
            if p:
                nt=m.node_tree;ge=nt.nodes.new('ShaderNodeNewGeometry');wn=nt.nodes.new('ShaderNodeTexWhiteNoise');sn=nt.nodes.new('ShaderNodeVectorMath');sn.operation='SNAP';sn.inputs[1].default_value=(.45,.45,.45);nt.links.new(ge.outputs['Position'],sn.inputs[0]);nt.links.new(sn.outputs[0],wn.inputs[0])
                gt=nt.nodes.new('ShaderNodeMath');gt.operation='GREATER_THAN';gt.inputs[1].default_value=.35;nt.links.new(wn.outputs['Value'],gt.inputs[0]);mu=nt.nodes.new('ShaderNodeMath');mu.operation='MULTIPLY';mu.inputs[1].default_value=1.3;nt.links.new(gt.outputs[0],mu.inputs[0])
                k=[i for i in p.inputs if i.name in('Emission','Emission Color')][0];k.default_value=(1,.68,.28,1);nt.links.new(mu.outputs[0],p.inputs['Emission Strength'])
else:
    bg.inputs[0].default_value=(.45,.65,1,1);bg.inputs[1].default_value=.85;sun.energy=3.6;sun.color=(1,.93,.8)
print('MATS',sorted({m.name.split('.')[0] for m in bpy.data.materials}))
EL=math.radians(35);se,ce=math.sin(EL),math.cos(EL);q=math.sqrt(.5);U=N*2
W=int(math.ceil(U*2*q*PPU/64)*64);TOP=int(4.2*ce*PPU);H=int(math.ceil((U*2*q*se*PPU+TOP+20)/64)*64)
c=bpy.data.cameras.new('c');c.type='ORTHO';o=bpy.data.objects.new('c',c);S.collection.objects.link(o);S.camera=o;c.ortho_scale=max(W,H)/PPU;c.clip_end=500
o.rotation_euler=(math.pi/2-EL,0,math.pi/4)
right=Vector((q,q,0));up=Vector((-q*se,q*se,ce));back=Vector((q*ce,-q*ce,se))
# pixel(0,0) top-left; world origin (gx=gy=0) sits at px=W/2, py=TOP
o.location=up*(-(H/2-TOP)/PPU)+back*200
S.render.engine='CYCLES';cy=S.cycles;cy.samples=SPP;cy.use_denoising=False;cy.max_bounces=4;cy.diffuse_bounces=3;cy.glossy_bounces=1;cy.use_adaptive_sampling=True;cy.adaptive_threshold=.05;cy.caustics_reflective=False;cy.caustics_refractive=False;S.render.threads_mode='AUTO';cy.sample_clamp_indirect=3
S.render.resolution_x=W;S.render.resolution_y=H;S.view_settings.view_transform='Standard'
vl=S.view_layers[0];vl.use_pass_position=True;vl.use_pass_diffuse_color=True;vl.use_pass_normal=True
if len(a)>5:
    b=[float(v) for v in a[5].split(',')];S.render.use_border=S.render.use_crop_to_border=True;S.render.border_min_x,S.render.border_max_x,S.render.border_min_y,S.render.border_max_y=b
S.render.image_settings.file_format='OPEN_EXR_MULTILAYER';S.render.image_settings.color_depth='32';S.render.filepath=OUT+'/'+a[4]
json.dump(dict(W=W,H=H,TOP=TOP,PPU=PPU,N=N,grid=[''.join(r) for r in G],places=places,lamps=lamps,lights=lights),open(OUT+'/meta.json','w'))
if not NIGHT:  # what you can't walk through, found by dropping rays on the finished town
    bpy.context.view_layer.update();dg=bpy.context.evaluated_depsgraph_get();q8=8;M=U*q8;sol=np.zeros((M,M),np.uint8);dn=Vector((0,0,-1))
    for j in range(M):
        for i in range(M):
            x,y=(i+.5)/q8,(j+.5)/q8;g=G[int(y/2)][int(x/2)]
            if shore(x,y)<.35:sol[j,i]=2;continue
            if g in'~s' and shore(x,y)<=.9:continue
            r=S.ray_cast(dg,Vector((x,-y,.42)),dn);low=(not r[0]) or r[1].z>.17 or r[2].z<0
            if not low and g=='b':
                r=S.ray_cast(dg,Vector((x,-y,9)),dn);low=r[0] and r[1].z>.42 and not any(n in('praca','parque','feira_livre','parque_diversoes') and X*2<=x<X*2+2*k and Y*2<=y<Y*2+2*k for n,X,Y,k in places)
            sol[j,i]=1 if low else 0
    np.save(OUT+'/solid.npy',sol)
if SPP:bpy.ops.render.render(write_still=False) if 0 else bpy.ops.render.render(write_still=True)
