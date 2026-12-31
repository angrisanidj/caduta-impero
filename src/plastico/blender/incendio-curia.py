# L'incendio della Curia del 283 (tavola `incendio`): stesso metodo di incendio3d.py, con le misure di curia.js. Dove e quanto bruciasse non lo dice nessuna fonte: e' uno schema.
# L'incendio della stanza (terzo piano a sinistra dell'insula, tavola q5): fuoco e fumo in UNA simulazione sola (Mantaflow), dentro le misure vere di case.js, ripresi dalla camera della tavola.
# Le pose escono in float premoltiplicato (.npy): la luce della fiamma non si perde dove non c'e' fumo; il foglio si fa con foglio-i.py.
# blender --background --factory-startup --python incendio3d.py -- <cartella> passo=simula|gira res=88 fine=170 da=100 a=160 ogni=1 campioni=20 ingr=.75
import bpy, bmesh, sys, math, os, time, random, numpy as np
from mathutils import Vector, Matrix
A=sys.argv[sys.argv.index('--')+1:]; DIR=A[0]; O=dict(q.split('=') for q in A[1:]); T0=time.time(); PASSO=O.get('passo','simula'); FINE=int(O.get('fine',170)); G=lambda k,d: float(O.get(k,d))
def dice(*a): print('FUOCO %5.1fs'%(time.time()-T0),*a,flush=True)
RI=.38; CAM=dict(cx=1.5,cz=0,w=64,el=13,y=17.2); W=10.03      # misure di curia.js: la Curia di Augusto larga 20 m, muri alti 24, colmo 29,5
DOM=(-13,15,-21,6.5,9.5,48)
def solido(nome,v,f):      # vertici (x,y,z) del plastico; in Blender z diventa -y
    me=bpy.data.meshes.new(nome); me.from_pydata([(x,-z,y) for x,y,z in v],[],f); b=bmesh.new(); b.from_mesh(me); bmesh.ops.recalc_face_normals(b,faces=b.faces); b.to_mesh(me); b.free(); o=bpy.data.objects.new(nome,me); sc.collection.objects.link(o); return o
def scatola(nome,x0,x1,z0,z1,y0,y1): return solido(nome,[(x,y,z) for y in (y0,y1) for z in (z0,z1) for x in (x0,x1)],[(0,1,3,2),(4,6,7,5),(0,4,5,1),(2,3,7,6),(0,2,6,4),(1,5,7,3)])
def costruisci():
    global sc,dom,d
    for o in list(bpy.data.objects): bpy.data.objects.remove(o)
    sc=bpy.context.scene; sc.frame_start=1; sc.frame_end=FINE; sc.render.fps=24
    dom=scatola('dominio',*DOM); m=dom.modifiers.new('Fluid','FLUID'); m.fluid_type='DOMAIN'; d=m.domain_settings; d.domain_type='GAS'; d.resolution_max=int(O.get('res',88)); d.cache_directory=DIR+'/cache'; d.cache_type='ALL'; d.cache_frame_start=1; d.cache_frame_end=FINE; d.cache_data_format='OPENVDB'
    d.use_adaptive_domain=False; d.use_noise=O.get('noise','1')=='1'; d.noise_scale=2; d.noise_strength=G('nforza',1.1); d.vorticity=G('vort',.14); d.alpha=G('alfa',.7); d.beta=G('beta',3.4); d.burning_rate=G('brucia',.30); d.flame_smoke=G('ffumo',1.5); d.flame_vorticity=.55; d.flame_max_temp=3.2; d.flame_ignition=1.2; d.use_dissolve_smoke=True; d.dissolve_speed=int(O.get('dissolve',70)); d.use_dissolve_smoke_log=True; d.time_scale=G('tempo',1.); d.cfl_condition=4
    for lato in ('front','back','left','right','top','bottom'): setattr(d,'use_collision_border_'+lato,lato=='bottom')
    # che cosa brucia (schema): il tetto sfondato, con le capriate; le tre finestre della fronte; il tavolato del portico
    R=random.Random(12); fu=[(-5.5,-9.5,24.6,1.5,1.,0),(-2.2,-8.6,26.4,1.7,1.1,0),(1.6,-9.2,26.8,1.7,1.1,0),(5.4,-9.6,24.8,1.5,1.,0),(-4.2,-13.8,25.4,1.7,1.1,0),(.2,-13.4,27.0,1.9,1.2,0),(4.4,-14.2,25.6,1.7,1.1,0),(-1.6,-17.2,26.4,1.4,.9,0),(2.8,-17,26.2,1.4,.9,0)]+[(x,-.7,y,rr,f,1) for x in (-5.5,0,5.5) for y,rr,f in ((12.2,.95,1.),(14.0,.8,.9))]+[(-9.6,3.2,10.6,.7,.7,0),(-4.4,3.6,10.6,.6,.6,0),(3.4,3.2,10.6,.75,.8,0),(8.6,3.6,10.6,.6,.7,0)]
    for i,(x,z,y,rr,f,su) in enumerate(fu):
        me=bpy.data.meshes.new('fuoco%d'%i); b=bmesh.new(); bmesh.ops.create_icosphere(b,subdivisions=2,radius=rr)
        for v in b.verts: k=1+R.uniform(-.34,.34); v.co=Vector((v.co.x*k*1.2,v.co.y*k,max(-.05,v.co.z*k*(.30 if su else .42))))
        b.to_mesh(me); b.free(); o=bpy.data.objects.new('fuoco%d'%i,me); o.location=(x,-z,y); sc.collection.objects.link(o); q=o.modifiers.new('Fluid','FLUID'); q.fluid_type='FLOW'; s=q.flow_settings; s.flow_type='BOTH'; s.flow_behavior='INFLOW'; s.fuel_amount=G('esca',1.7)*f; s.density=G('dens',.45)*(1.5 if su else 1); s.temperature=2.4; s.surface_distance=.3; s.use_initial_velocity=True; s.velocity_normal=.3; s.velocity_coord=(0,-1.1,.0) if su else (0,0,.2); s.subframes=1
        t=bpy.data.textures.new('r%d'%i,'CLOUDS'); t.noise_scale=1.3; s.use_texture=True; s.noise_texture=t; s.texture_size=1.9
        for fr in (1,FINE): s.texture_offset=fr*.075+i*1.7; s.keyframe_insert('texture_offset',frame=fr)
        o.hide_render=True
    if G('vento',.06):
        ve=bpy.data.objects.new('vento',None); sc.collection.objects.link(ve); ve.rotation_euler=(0,math.pi/2,0); bpy.context.view_layer.objects.active=ve; ve.select_set(True); bpy.ops.object.forcefield_toggle(); ve.field.type='WIND'; ve.field.strength=G('vento',.06); ve.field.noise=.5; ve.select_set(False)
    muri=[scatola('fronte',-W,W,-1.2,0,9.5,11),scatola('fronte2',-W,W,-1.2,0,15.6,24)]+[scatola('m%d'%k,a,b,-1.2,0,11,15.6) for k,(a,b) in enumerate(((-W,-7),(-4,-1.5),(1.5,4),(7,W)))]+[scatola('sin',-W-1.2,-W,-20,0,9.5,24),scatola('des',W,W+1.2,-20,0,9.5,24),scatola('portico',-14.5,14.5,-.1,6.5,9.6,10.4)]
    for nome,z0,z1 in (('tetto1',-6.4,.4),('tetto2',-27.6,-18.6)): q=[(-W-.5,23.9),(0,29.5),(W+.5,23.9)]; n=3; muri.append(solido(nome,[(x,y,z0) for x,y in q]+[(x,y,z1) for x,y in q],[(0,1,2),(5,4,3)]+[(k,(k+1)%3,(k+1)%3+3,k+3) for k in range(3)]))
    for o in muri: q=o.modifiers.new('Fluid','FLUID'); q.fluid_type='EFFECTOR'; q.effector_settings.effector_type='COLLISION'; q.effector_settings.surface_distance=.3; o.is_holdout=True
if PASSO=='simula':
    costruisci(); bpy.context.view_layer.objects.active=dom; dom.select_set(True); dice('simulo',FINE,'pose, risoluzione',d.resolution_max); bpy.ops.fluid.bake_all(); dice('simulato',sum(len(f) for _,_,f in os.walk(DIR+'/cache')),'file'); bpy.ops.wm.save_as_mainfile(filepath=DIR+'/curia.blend'); sys.exit(0)
bpy.ops.wm.open_mainfile(filepath=DIR+'/curia.blend'); sc=bpy.context.scene; dom=bpy.data.objects['dominio']
ma=bpy.data.materials.new('f'); ma.use_nodes=True; nt=ma.node_tree; nt.nodes.clear(); us=nt.nodes.new('ShaderNodeOutputMaterial'); pv=nt.nodes.new('ShaderNodeVolumePrincipled'); nt.links.new(pv.outputs[0],us.inputs['Volume'])
at=nt.nodes.new('ShaderNodeAttribute'); at.attribute_name='flame'; de=nt.nodes.new('ShaderNodeAttribute'); de.attribute_name='density'
def mat(op,a,b): n=nt.nodes.new('ShaderNodeMath'); n.operation=op; nt.links.new(a,n.inputs[0]); n.inputs[1].default_value=b; return n.outputs[0]
nt.links.new(mat('MULTIPLY',de.outputs['Fac'],G('fumo',2.2)),pv.inputs['Density']); pv.inputs['Density Attribute'].default_value=''; pv.inputs['Color'].default_value=(.20,.175,.155,1); pv.inputs['Anisotropy'].default_value=.25
ra=nt.nodes.new('ShaderNodeValToRGB'); e=ra.color_ramp; e.elements[0].position=.02; e.elements[0].color=(.6,.03,.0,1); e.elements[1].position=1.; e.elements[1].color=(1.,.62,.22,1)      # luce, non tinta: il giallo e il bianco nascono dalla quantita' (la curva sta in foglio-i.py)
for p,cc in ((.25,(1.,.11,.008,1)),(.6,(1.,.32,.05,1))): x=e.elements.new(p); x.color=cc
nt.links.new(at.outputs['Fac'],ra.inputs[0]); nt.links.new(ra.outputs[0],pv.inputs['Emission Color']); nt.links.new(mat('MULTIPLY',mat('POWER',at.outputs['Fac'],1.6),G('forza',9)),pv.inputs['Emission Strength']); dom.data.materials.append(ma)
EL=math.radians(CAM['el']); ce=Vector((CAM['cx'],-CAM['cz'],CAM['y'])); M=Matrix.Translation(ce+Vector((0,-math.cos(EL),math.sin(EL)))*200)@Matrix.Rotation(math.pi/2-EL,4,'X'); cd=bpy.data.cameras.new('c'); cd.type='ORTHO'; cd.sensor_fit='HORIZONTAL'; cd.ortho_scale=CAM['w']; cd.clip_end=900; oc=bpy.data.objects.new('c',cd); sc.collection.objects.link(oc); oc.matrix_world=Matrix.Rotation(-RI,4,'Z')@M; sc.camera=oc
su=bpy.data.lights.new('s','SUN'); su.energy=G('sole',.5); su.color=(.45,.55,.95); os_=bpy.data.objects.new('s',su); sc.collection.objects.link(os_); os_.rotation_mode='QUATERNION'; os_.rotation_quaternion=(Matrix.Rotation(-RI,3,'Z')@Vector((-.62,-.80,.38))).to_track_quat('Z','Y')      # lo stesso sole della tavola
w=bpy.data.worlds.new('w'); sc.world=w; w.use_nodes=True; w.node_tree.nodes['Background'].inputs[0].default_value=(.72,.79,.9,1); w.node_tree.nodes['Background'].inputs[1].default_value=G('cielo',.16)
r=sc.render; r.engine='CYCLES'; c=sc.cycles; c.device='CPU'; c.samples=int(O.get('campioni',20)); c.use_denoising=True; c.denoiser='OPENIMAGEDENOISE'; c.volume_bounces=1; c.volume_step_rate=G('passov',1.); c.max_bounces=3
r.threads_mode='FIXED'; r.threads=int(O.get('filo',9)); r.film_transparent=True; K=G('ingr',.75); r.resolution_x=round(1500*K); r.resolution_y=round(1000*K); r.resolution_percentage=100; r.use_border=True; r.use_crop_to_border=True
from bpy_extras.object_utils import world_to_camera_view as wv
bpy.context.view_layer.update(); P=[wv(sc,oc,Vector((x,-z,y))) for x in DOM[0:2] for z in DOM[2:4] for y in DOM[4:6]]; x0,x1=min(p.x for p in P),max(p.x for p in P); y0,y1=min(p.y for p in P),min(1.,max(p.y for p in P)); r.border_min_x,r.border_max_x,r.border_min_y,r.border_max_y=x0,x1,y0,y1; open(DIR+'/riquadro.txt','w').write('%.5f %.5f %.5f %.5f'%(x0,1-y1,x1,1-y0))
r.image_settings.file_format='OPEN_EXR'; r.image_settings.color_mode='RGBA'; r.image_settings.color_depth='16'; os.makedirs(DIR+'/pose',exist_ok=True)
for f in range(int(O.get('da',100)),int(O.get('a',160))+1,int(O.get('ogni',1))):
    if os.path.exists(DIR+'/PAUSA') : break
    if O.get('riprendi') and os.path.exists(DIR+'/pose/%04d.npy'%f): continue
    sc.frame_set(f); u=DIR+'/pose/t.exr'; r.filepath=u; bpy.ops.render.render(write_still=True); im=bpy.data.images.load(u); a=np.empty(im.size[0]*im.size[1]*4,np.float32); im.pixels.foreach_get(a); np.save(DIR+'/pose/%04d.npy'%f,a.reshape(im.size[1],im.size[0],4)[::-1].astype(np.float16)); bpy.data.images.remove(im); dice('posa',f)      # t.exr resta e si riscrive: toglierlo falliva quando Windows lo teneva ancora aperto (31 dicembre)
