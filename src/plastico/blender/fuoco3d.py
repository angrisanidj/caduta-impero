# Il fuoco nella stanza dell'insula, simulato in Blender (Mantaflow) dentro le misure vere della stanza e ripreso dalla stessa camera della tavola q5.
# blender --background --factory-startup --python fuoco3d.py -- <cartella> passo=simula|gira res=96 da=40 a=88 campioni=24 filo=6
import bpy, sys, math, os, time
from mathutils import Vector, Matrix
A=sys.argv[sys.argv.index('--')+1:]; DIR=A[0]; O=dict(q.split('=') for q in A[1:]); T0=time.time(); PASSO=O.get('passo','simula'); FINE=int(O.get('a',88))
def dice(*a): print('FUOCO %5.1fs'%(time.time()-T0),*a,flush=True)
HG,HP=5.3,3.1; X0,X1,XT=-8,6,9.5; YF=HG+2*HP; RI=.28; CAM=dict(cx=4,cz=0,w=45,el=13,y=9.3)      # misure di case.js: terzo piano, stanza di sinistra
def costruisci():
    global sc,dom,d
    for o in list(bpy.data.objects): bpy.data.objects.remove(o)
    sc=bpy.context.scene; sc.frame_start=1; sc.frame_end=FINE; sc.render.fps=24
    def scatola(nome,x0,x1,z0,z1,y0,y1):      # x, z, y del plastico; in Blender z diventa -y
        me=bpy.data.meshes.new(nome); v=[(x,-z,y) for y in (y0,y1) for z in (z0,z1) for x in (x0,x1)]; me.from_pydata(v,[],[(0,1,3,2),(4,6,7,5),(0,4,5,1),(2,3,7,6),(0,2,6,4),(1,5,7,3)]); me.update(); o=bpy.data.objects.new(nome,me); sc.collection.objects.link(o)
        import bmesh; b=bmesh.new(); b.from_mesh(me); bmesh.ops.recalc_face_normals(b,faces=b.faces); b.to_mesh(me); b.free(); return o
    dom=scatola('dominio',X0+.3,-1.2,-1.45,7.2,YF,YF+6.2); m=dom.modifiers.new('Fluid','FLUID'); m.fluid_type='DOMAIN'; d=m.domain_settings; d.domain_type='GAS'; d.resolution_max=int(O.get('res',96)); d.cache_directory=DIR+'/cache'; d.cache_type='ALL'; d.cache_frame_start=1; d.cache_frame_end=FINE; d.cache_data_format='OPENVDB'
    d.use_adaptive_domain=False; d.use_noise=O.get('noise','1')=='1'; d.noise_scale=2; d.noise_strength=1.2; d.vorticity=.16; d.alpha=float(O.get('alfa',.9)); d.beta=float(O.get('beta',2.6)); d.burning_rate=float(O.get('brucia',.34)); d.flame_smoke=2.2; d.flame_vorticity=.55; d.flame_max_temp=3.; d.flame_ignition=1.2; d.use_dissolve_smoke=True; d.dissolve_speed=int(O.get('dissolve',120)); d.use_dissolve_smoke_log=True; d.time_scale=1.0; d.cfl_condition=4
    for lato in ('front','back','left','right','top','bottom'): setattr(d,'use_collision_border_'+lato,lato in ('bottom','back'))
    # cio' che brucia: la tavola con sopra i panni, la cassa, uno sgabello e la stuoia in mezzo; altezze diverse
    import random, bmesh; R=random.Random(12)
    # tavola coi panni, cassa, stuoia e masserizie cadute: x, z, y sopra il pavimento, raggio, forza (la disposizione e' uno schema)
    fu=[(-3.6,.45,.72,.40,1.),(-3.0,.62,.74,.36,1.),(-2.6,.4,.70,.26,.8),(-6.95,1.05,.45,.46,1.),(-6.5,1.35,.25,.38,1.),(-5.75,1.5,.06,.42,1.),(-5.1,1.05,.05,.34,.9),(-4.75,1.95,.05,.46,1.),(-5.6,2.45,.04,.30,.8),(-4.05,2.75,.04,.36,.8),(-3.3,1.9,.04,.26,.6),(-2.35,1.95,.04,.28,.7),(-4.2,.9,.05,.28,.8)]
    for i,(x,z,y,rr,f) in enumerate(fu):
        me=bpy.data.meshes.new('fuoco%d'%i); b=bmesh.new(); bmesh.ops.create_icosphere(b,subdivisions=2,radius=rr)
        for v in b.verts: k=1+R.uniform(-.28,.28); v.co=Vector((v.co.x*k*1.15,v.co.y*k,max(-.05,v.co.z*k*.42)))
        b.to_mesh(me); b.free(); o=bpy.data.objects.new('fuoco%d'%i,me); o.location=(x,-z,YF+y); sc.collection.objects.link(o); q=o.modifiers.new('Fluid','FLUID'); q.fluid_type='FLOW'; s=q.flow_settings; s.flow_type='BOTH'; s.flow_behavior='INFLOW'; s.fuel_amount=1.5*f; s.density=.5; s.temperature=2.4; s.surface_distance=.35; s.use_initial_velocity=True; s.velocity_normal=.35; s.subframes=1
        t=bpy.data.textures.new('r%d'%i,'CLOUDS'); t.noise_scale=.42; s.use_texture=True; s.noise_texture=t; s.texture_size=.7
        for fr in (1,FINE): s.texture_offset=fr*.06+i*1.7; s.keyframe_insert('texture_offset',frame=fr)
        o.hide_render=True
    muri=[scatola('soffitto',X0-.2,X1+.2,-5,4.86,YF+HP-.3,YF+HP),scatola('sinistra',X0-.25,X0+.25,-5,5.0,YF-.5,YF+HP),scatola('destra',-1.175,-.825,-4.9,4.9,YF,YF+HP-.3),scatola('fondo',X0,X1,-1.65,-1.35,YF,YF+HP-.3)]
    for o in muri:
        q=o.modifiers.new('Fluid','FLUID'); q.fluid_type='EFFECTOR'; q.effector_settings.effector_type='COLLISION'; q.effector_settings.surface_distance=.1; o.is_holdout=True
if PASSO=='simula':
    costruisci(); bpy.context.view_layer.objects.active=dom; dom.select_set(True); dice('simulo',FINE,'pose, risoluzione',d.resolution_max); bpy.ops.fluid.bake_all(); dice('simulato',sum(len(f) for _,_,f in os.walk(DIR+'/cache')),'file'); bpy.ops.wm.save_as_mainfile(filepath=DIR+'/fuoco.blend'); sys.exit(0)
bpy.ops.wm.open_mainfile(filepath=DIR+'/fuoco.blend'); sc=bpy.context.scene; dom=bpy.data.objects['dominio']
# materia: fuoco dal bianco-giallo del cuore al rosso scuro degli orli, fumo scuro
ma=bpy.data.materials.new('f'); ma.use_nodes=True; nt=ma.node_tree; nt.nodes.clear(); us=nt.nodes.new('ShaderNodeOutputMaterial'); pv=nt.nodes.new('ShaderNodeVolumePrincipled'); nt.links.new(pv.outputs[0],us.inputs['Volume'])
at=nt.nodes.new('ShaderNodeAttribute'); at.attribute_name='flame'; de=nt.nodes.new('ShaderNodeAttribute'); de.attribute_name='density'
mu=nt.nodes.new('ShaderNodeMath'); mu.operation='MULTIPLY'; mu.inputs[1].default_value=float(O.get('fumo',5)); nt.links.new(de.outputs['Fac'],mu.inputs[0]); nt.links.new(mu.outputs[0],pv.inputs['Density']); pv.inputs['Density Attribute'].default_value=''; pv.inputs['Color'].default_value=(.12,.105,.095,1); pv.inputs['Anisotropy'].default_value=.2
ra=nt.nodes.new('ShaderNodeValToRGB'); e=ra.color_ramp; e.elements[0].position=.02; e.elements[0].color=(0,0,0,1); e.elements[1].position=1.; e.elements[1].color=(1.,.80,.36,1)
for p,cc in ((.12,(.30,.016,.0,1)),(.34,(.95,.17,.012,1)),(.66,(1.,.46,.06,1))): x=e.elements.new(p); x.color=cc
nt.links.new(at.outputs['Fac'],ra.inputs[0]); nt.links.new(ra.outputs[0],pv.inputs['Emission Color']); po=nt.nodes.new('ShaderNodeMath'); po.operation='POWER'; po.inputs[1].default_value=1.25; nt.links.new(at.outputs['Fac'],po.inputs[0]); m2=nt.nodes.new('ShaderNodeMath'); m2.operation='MULTIPLY'; m2.inputs[1].default_value=float(O.get('forza',7)); nt.links.new(po.outputs[0],m2.inputs[0]); nt.links.new(m2.outputs[0],pv.inputs['Emission Strength']); dom.data.materials.append(ma)
# camera della tavola, girata al contrario della casa (la casa in pagina e' girata di RI attorno alla verticale)
EL=math.radians(CAM['el']); ce=Vector((CAM['cx'],-CAM['cz'],CAM['y'])); M=Matrix.Translation(ce+Vector((0,-math.cos(EL),math.sin(EL)))*200)@Matrix.Rotation(math.pi/2-EL,4,'X'); cd=bpy.data.cameras.new('c'); cd.type='ORTHO'; cd.sensor_fit='HORIZONTAL'; cd.ortho_scale=CAM['w']; cd.clip_end=900; oc=bpy.data.objects.new('c',cd); sc.collection.objects.link(oc); oc.matrix_world=Matrix.Rotation(-RI,4,'Z')@M; sc.camera=oc
su=bpy.data.lights.new('s','SUN'); su.energy=3.2; su.color=(1,.86,.66); os_=bpy.data.objects.new('s',su); sc.collection.objects.link(os_); os_.rotation_mode='QUATERNION'; os_.rotation_quaternion=(Matrix.Rotation(-RI,3,'Z')@Vector((-.3,-.85,.5))).to_track_quat('Z','Y')
w=bpy.data.worlds.new('w'); sc.world=w; w.use_nodes=True; w.node_tree.nodes['Background'].inputs[0].default_value=(.72,.79,.9,1); w.node_tree.nodes['Background'].inputs[1].default_value=.8
r=sc.render; r.engine='CYCLES'; c=sc.cycles; c.device='CPU'; c.samples=int(O.get('campioni',24)); c.use_denoising=True; c.denoiser='OPENIMAGEDENOISE'; c.volume_bounces=1; c.volume_step_rate=1.; c.max_bounces=3
r.threads_mode='FIXED'; r.threads=int(O.get('filo',6)); r.film_transparent=True; K=float(O.get('ingr',1.)); r.resolution_x=int(1600*K); r.resolution_y=int(1066*K); r.resolution_percentage=100; r.use_border=True; r.use_crop_to_border=True
# riquadro: dal piede della fiamma fin sopra il tetto della stanza
from bpy_extras.object_utils import world_to_camera_view as wv
P=[wv(sc,oc,Vector((x,-z,y))) for x in (X0-.3,-1.) for z in (-1.4,7) for y in (YF-.4,YF+6.)]; x0,x1=min(p.x for p in P),max(p.x for p in P); y0,y1=min(p.y for p in P),max(p.y for p in P); r.border_min_x,r.border_max_x,r.border_min_y,r.border_max_y=x0,x1,y0,y1; open(DIR+'/riquadro.txt','w').write('%.5f %.5f %.5f %.5f'%(x0,1-y1,x1,1-y0))
sc.view_settings.view_transform='Standard'; sc.view_settings.look='None'; sc.view_settings.exposure=0; r.image_settings.file_format='PNG'; r.image_settings.color_mode='RGBA'
for f in range(int(O.get('da',40)),FINE+1,int(O.get('ogni',1))): sc.frame_set(f); r.filepath=DIR+'/pose/%04d.png'%f; bpy.ops.render.render(write_still=True); dice('posa',f)
