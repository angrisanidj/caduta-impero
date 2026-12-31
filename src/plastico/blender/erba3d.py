# erba3d.py: erba vera sul prato (30 dicembre 2026). Chiamata da resa2.py con erba=<ciuffi al metro quadro>: ciuffi di fili curvi, a istanze (quattro forme), piu' fitti a chiazze; niente erba dove sopra c'e' qualcosa entro 3 m (case, tettoie, solai) o dove un oggetto poggia
import bpy, math, numpy as np
from mathutils import Vector, noise
from mathutils.bvhtree import BVHTree
def ciuffo(nome,rng,mat,fili,alt):
    V=[];F=[];C=[]
    for i in range(fili):
        a=rng.random()*6.283; r=rng.random()**.6*.085; x,y=r*math.cos(a),r*math.sin(a); b=a+rng.normal(0,.7); h=alt*rng.uniform(.45,1.15); cu=rng.uniform(.25,.95)*h; w=rng.uniform(.0045,.0085); dx,dy=-math.sin(b),math.cos(b); k=len(V); tono=rng.uniform(.72,1.25); secco=rng.random()<.16
        for j,(f,l) in enumerate(((0,1.),(.4,.9),(.75,.55),(1.,.06))):
            px=x+math.cos(b)*cu*f*f; py=y+math.sin(b)*cu*f*f; pz=h*(f-.28*f*f*cu/h); V+=[(px-dx*w*l,py-dy*w*l,pz),(px+dx*w*l,py+dy*w*l,pz)]; q=tono*(.55+.6*f); C+=[((q*1.55,q*1.2,q*.75,1) if secco else (q,q,q,1))]*2
        F+=[(k+2*j,k+2*j+1,k+2*j+3,k+2*j+2) for j in range(3)]
    me=bpy.data.meshes.new(nome); me.from_pydata(V,[],F); at=me.color_attributes.new('Col','FLOAT_COLOR','POINT'); at.data.foreach_set('color',np.array(C,np.float32).ravel()); me.materials.append(mat); o=bpy.data.objects.new(nome,me); return o
def materia(col):
    m=bpy.data.materials.new('erba3d'); m.use_nodes=True; nt=m.node_tree; nt.nodes.clear(); N=nt.nodes.new; L=nt.links.new
    us=N('ShaderNodeOutputMaterial'); vc=N('ShaderNodeVertexColor'); vc.layer_name='Col'; oi=N('ShaderNodeObjectInfo'); ra=N('ShaderNodeValToRGB'); e=ra.color_ramp.elements; e[0].position=0; e[0].color=(*[float(q) for q in col*np.array([.80,.92,.66])],1); e[1].position=1; e[1].color=(*[float(q) for q in col*np.array([1.75,1.28,.95])],1); me=e.new(.62); me.color=(*[float(q) for q in col*np.array([1.08,1.10,.72])],1); L(oi.outputs['Random'],ra.inputs[0])
    mi=N('ShaderNodeVectorMath'); mi.operation='MULTIPLY'; L(ra.outputs[0],mi.inputs[0]); L(vc.outputs[0],mi.inputs[1]); d=N('ShaderNodeBsdfDiffuse'); t=N('ShaderNodeBsdfTranslucent'); L(mi.outputs[0],d.inputs[0]); L(mi.outputs[0],t.inputs[0]); s=N('ShaderNodeMixShader'); s.inputs[0].default_value=.32; L(d.outputs[0],s.inputs[1]); L(t.outputs[0],s.inputs[2]); L(s.outputs[0],us.inputs[0]); return m
def semina(prato,altri,col,dens,rng,dice,alt=.17,limite=140000,vista=None,largo=.10):
    e1=prato[:,1]-prato[:,0]; e2=prato[:,2]-prato[:,0]; A=np.linalg.norm(np.cross(e1,e2),axis=1)/2; AT=A.sum(); resto=int(AT*dens*1.6); PZ=[]; presi=0      # a mandate: la densita' vale per il prato che si vede, non per tutto il terreno fino all'orizzonte (30 dicembre, prima prova: ciuffi radi)
    while resto>0 and presi<limite*2.2:
        n=min(resto,400000); resto-=n; k=rng.choice(len(prato),n,p=A/AT); r1=np.sqrt(rng.random(n))[:,None]; r2=rng.random(n)[:,None]; P=prato[k,0]*(1-r1)+prato[k,1]*r1*(1-r2)+prato[k,2]*r1*r2
        if vista is not None: P=P[vista(P)]
        PZ.append(P); presi+=len(P)
    P=np.concatenate(PZ); dice('prato m2',round(AT),'punti in vista',len(P)); P=P[rng.permutation(len(P))]
    T=BVHTree.FromPolygons([tuple(q) for q in altri.reshape(-1,3).tolist()],[(i,i+1,i+2) for i in range(0,len(altri)*3,3)]); su=Vector((0,0,1)); buoni=[]
    for q in P:
        v=Vector(q); z=noise.noise(v*.16)*.6+noise.noise(v*.55)*.4
        if rng.random()>.70+1.0*z: continue
        if T.ray_cast(v+Vector((0,0,-.03 if largo>=.1 else .006)),su,3.)[0] is not None: continue
        w=T.find_nearest(v+Vector((0,0,.08)),largo)
        if w[0] is not None: continue
        buoni.append((q[0],q[1],q[2],.72+.75*max(0,z+.35)))
        if len(buoni)>=limite: break
    if not buoni: dice('erba vera: nessun ciuffo in vista'); return      # tavole senza prato nell'inquadratura (30 dicembre 2026)
    G=np.array(buoni,np.float32); mat=materia(col); sc=bpy.context.scene.collection
    for v in range(4):
        g=G[v::4]; m=len(g); a=rng.random(m)*6.283; s=g[:,3]*np.clip(rng.normal(1,.22,m),.55,1.6); X=np.stack([np.cos(a),np.sin(a),np.zeros(m)],1); Y=np.stack([-np.sin(a),np.cos(a),np.zeros(m)],1); l=(s/2)[:,None]; q=np.stack([g[:,:3]-X*l-Y*l,g[:,:3]+X*l-Y*l,g[:,:3]+X*l+Y*l,g[:,:3]-X*l+Y*l],1).reshape(-1,3)
        me=bpy.data.meshes.new('semi%d'%v); me.from_pydata(q.tolist(),[],[(i,i+1,i+2,i+3) for i in range(0,m*4,4)]); pa=bpy.data.objects.new('semi%d'%v,me); sc.objects.link(pa); c=ciuffo('ciuffo%d'%v,rng,mat,int(rng.integers(20,30)),alt*(.8+.22*v)); sc.objects.link(c); c.parent=pa; pa.instance_type='FACES'; pa.use_instance_faces_scale=True; pa.instance_faces_scale=1.; pa.show_instancer_for_render=False
    dice('erba vera, ciuffi',len(G))
