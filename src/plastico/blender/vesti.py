# Vesti di stoffa: si costruiscono larghe sul corpo a riposo (volumi uniti e rifatti a maglia fitta), poi cadono con la simulazione mentre il corpo prende la posa.
import bpy, bmesh, math
from mathutils import Vector, Matrix
from mathutils.kdtree import KDTree
import umano
def _solido(bm,anelli,n=40):      # anelli: (centro, u, v, ru, rv); tubo chiuso ai capi
    R=[]
    for c,u,v,ru,rv in anelli: R.append([bm.verts.new(c+u*math.cos(2*math.pi*i/n)*ru+v*math.sin(2*math.pi*i/n)*rv) for i in range(n)])
    for a,b in zip(R,R[1:]):
        for i in range(n): bm.faces.new((a[i],a[(i+1)%n],b[(i+1)%n],b[i]))
    bm.faces.new(R[0][::-1]); bm.faces.new(R[-1])
def _voxel(nome,bm,passo):
    bmesh.ops.recalc_face_normals(bm,faces=bm.faces); m=bpy.data.meshes.new(nome); bm.to_mesh(m); bm.free(); o=bpy.data.objects.new(nome,m); bpy.context.scene.collection.objects.link(o); q=o.modifiers.new('v','REMESH'); q.mode='VOXEL'; q.voxel_size=passo; d=bpy.context.evaluated_depsgraph_get(); d.update(); e=bpy.data.meshes.new_from_object(o.evaluated_get(d)); o.modifiers.clear(); o.data=e; return o
def _liscia(bm,volte): 
    for _ in range(volte): bmesh.ops.smooth_vert(bm,verts=bm.verts,factor=.5,use_axis_x=True,use_axis_y=True,use_axis_z=True)
def _orli(bm,volte=12):      # orli dritti: ogni punto del bordo va in mezzo ai due vicini
    B={v:[e.other_vert(v) for e in v.link_edges if e.is_boundary] for v in bm.verts if v.is_boundary}
    for _ in range(volte):
        N={v:(sum((q.co for q in k),Vector())/len(k)) for v,k in B.items() if len(k)==2}
        for v,p in N.items(): v.co=v.co.lerp(p,.5)
def _pesi(o,b,amb=6,solo=None):      # pesi delle ossa presi dal corpo a riposo, i punti piu' vicini
    c=umano._co(b); co=sorted(umano._in(b,'body')); 
    if solo: co=[i for i in co if solo(c[i])]
    t=KDTree(len(co)); [t.insert(c[i],i) for i in co]; t.balance(); ossa={x.name for x in b.parent.data.bones}; G={g.index:g.name for g in b.vertex_groups if g.name in ossa}
    for v in o.data.vertices:
        w={}; 
        for _,i,d in t.find_n(v.co,amb):
            k=1/(d+.004)
            for g in b.data.vertices[i].groups:
                if g.group in G: w[G[g.group]]=w.get(G[g.group],0)+g.weight*k
        s=sum(w.values()) or 1
        for n,x in w.items():
            if x/s>.01: (o.vertex_groups.get(n) or o.vertex_groups.new(name=n)).add([v.index],x/s,'REPLACE')
def _riposo(o): 
    a=o.data.attributes.new('riposo','FLOAT_VECTOR','POINT'); a.data.foreach_set('vector',[x for v in o.data.vertices for x in v.co])
def ossa(b): return {k.name:(k.head_local.copy(),k.tail_local.copy()) for k in b.parent.data.bones}
def tunica(b,nome,orlo=.30,manica=1.,largo=1.,polso=.050,spalla=.088,passo=.015,collo=.070,cinta=None,gonfia=.012):      # orlo: quota; manica: quota del braccio coperta (1 = fino al polso, .5 = gomito)
    J=ossa(b); X=Vector((1,0,0)); Y=Vector((0,1,0)); Z=Vector((0,0,1)); bm=bmesh.new(); bm.from_mesh(b.data); c=umano._co(b); co=umano._in(b,'body'); nz=J['neck_01'][0].z; pz=J['pelvis'][0].z
    mani={i for l in 'lr' for i in umano._in(b,'hand_'+l,.3)}|{i for l in 'lr' for f in ('index','middle','ring','pinky','thumb') for i in umano._in(b,f'{f}_01_{l}',.2)|umano._in(b,f'{f}_02_{l}',.2)|umano._in(b,f'{f}_03_{l}',.2)}; av={i for l in 'lr' for i in umano._in(b,'lowerarm_'+l,.5)} if manica<.95 else set()
    bm.verts.ensure_lookup_table(); bm.normal_update(); nor=[v.normal.copy() for v in bm.verts]
    for v in bm.verts: v.co=c[v.index]
    bm.normal_update()
    for v in bm.verts: v.co=c[v.index]+v.normal*gonfia
    bmesh.ops.delete(bm,geom=[v for v in bm.verts if v.index not in co or v.index in mani or v.index in av or c[v.index].z>nz+.012 or c[v.index].z<pz-.10],context='VERTS'); bmesh.ops.holes_fill(bm,edges=[e for e in bm.edges if e.is_boundary],sides=0)
    sz=J['upperarm_l'][0].z; top=sz-.075; y0=J['spine_03'][0].y-.012
    H=[(top,.178,.128),(top-.12,.192,.142),(pz+.06,.205,.155)]+([(pz-.12,.235,.180)] if orlo<pz-.2 else [])+[(orlo-.05,.235+.095*min(1,(pz-orlo)/.6),.185+.085*min(1,(pz-orlo)/.6))]
    _solido(bm,[(Vector((0,y0,z)),X,Y,rx*largo,ry*largo) for z,rx,ry in H],56)
    for l in 'lr':
        S,E,W=J['upperarm_'+l][0],J['lowerarm_'+l][0],J['hand_'+l][0]; pu=[S+(S-E).normalized()*.02,S.lerp(E,.5),E]+([E.lerp(W,.5),W.lerp(E,.03)] if manica>.95 else []); 
        if manica<=.95: pu[2]=S.lerp(E,min(1,manica*2))
        A=[]
        for k,p in enumerate(pu):
            t=(pu[min(k+1,len(pu)-1)]-pu[max(k-1,0)]).normalized(); u=t.cross(Y).normalized(); v=t.cross(u); f=k/(len(pu)-1); ra=spalla+(polso-spalla)*f; gi=-Z-t*(-Z).dot(t); gi.normalize(); A.append((p+gi*max(0,ra-(.060-.018*f)-gonfia)*.92,u,v,ra*1.08,ra*.92))      # la larghezza in piu' pende sotto il braccio, non gonfia la spalla
        _solido(bm,A,28)
    o=_voxel(nome,bm,passo); bm=bmesh.new(); bm.from_mesh(o.data); _liscia(bm,3); via=[]; nc=J['neck_01'][0]
    for v in bm.verts:
        p=v.co; 
        if p.z<orlo: via.append(v); continue
        if p.z>nc.z-.045 and math.hypot(p.x,(p.y-nc.y+.012)*1.05)<collo: via.append(v); continue
        for l in 'lr':
            S,E,W=J['upperarm_'+l][0],J['lowerarm_'+l][0],J['hand_'+l][0]; a,z=(E,W) if manica>.95 else (S,S.lerp(E,min(1,manica*2))); t=(z-a).normalized()
            if (p-z).dot(t)>-.010 and (p-z).length<.24 and abs(p.x)>.2 and ((p-z)-t*(p-z).dot(t)).length<.15: via.append(v); break      # .15 dall'asse del braccio: senza, il taglio della manica bucava il fianco delle vesti larghe
    bmesh.ops.delete(bm,geom=list(set(via)),context='VERTS'); bm.verts.ensure_lookup_table()
    isole=[]; visti=set()
    for v in bm.verts:
        if v in visti: continue
        q=[v]; visti.add(v); k=[]
        while q:
            w=q.pop(); k.append(w)
            for e in w.link_edges:
                x=e.other_vert(w)
                if x not in visti: visti.add(x); q.append(x)
        isole.append(k)
    isole.sort(key=len); bmesh.ops.delete(bm,geom=[v for k in isole[:-1] for v in k],context='VERTS')
    _orli(bm,14)
    if cinta:      # stretta in vita quanto il corpo: la stoffa in piu' fa lo sbuffo sopra la cintura
        n=48; R=[0]*n
        for i in co:
            p=c[i]
            if abs(p.z-cinta)<.03 and abs(p.x)<.24: k=int((math.atan2(p.y-y0,p.x)+math.pi)/(2*math.pi)*n)%n; R[k]=max(R[k],math.hypot(p.x,p.y-y0))
        R=[max(R[(k+d)%n] for d in(-1,0,1)) or .13 for k in range(n)]
        for v in bm.verts:
            if abs(v.co.x)<.30:
                w=math.exp(-((v.co.z-cinta)/.032)**2); q=Vector((v.co.x,v.co.y-y0)); r=q.length or 1; t=R[int((math.atan2(q.y,q.x)+math.pi)/(2*math.pi)*n)%n]+.013
                if r>t: k=1-(1-t/r)*w; v.co.x*=k; v.co.y=y0+(v.co.y-y0)*k
    bm.to_mesh(o.data); bm.free(); o.data.shade_smooth(); _riposo(o); _pesi(o,b); o.parent=b.parent; return o
def _cono(b,nome,lungo,passo,collo,taglio=0.,mezzo=207.,chiuso=.17,sopra=.112,corto=0.,lati=0.):      # panno tagliato a cono largo, che a braccia aperte le copre; taglio (gradi): spacco da cui esce un braccio, chiuso vicino al collo
    J=ossa(b); n0=J['neck_01'][0]; W=J['middle_01_l'][0]; S=J['upperarm_l'][0]; q=math.hypot(W.x,W.y-n0.y)+.085; bm=bmesh.new(); R=[]; P=[(collo,n0.z+.045),(S.x+.050,S.z+sopra),(q,W.z+.15)]; dl=lungo-sum(math.hypot(P[i+1][0]-P[i][0],P[i+1][1]-P[i][1]) for i in (0,1)); P.append((q+dl*.42,W.z+.15-dl*.907)); lu=[0]
    for x,y in zip(P,P[1:]): lu.append(lu[-1]+math.hypot(y[0]-x[0],y[1]-x[1]))
    m=int(lungo/passo); n=int(2*math.pi*P[3][0]*.60/passo); a0=math.radians(mezzo)      # profilo: spalla, braccio, caduta
    for h in range(m+1):
        R.append([])
        for i_ in range(n+1):
            g=math.radians(taglio)*min(1,max(0,(lungo*h/m-chiuso)/.16)); t=a0+g/2+(2*math.pi-g)*i_/n; u=min(1,max(0,(.45-math.sin(t))/.6)); la=min(1,max(0,(abs(math.cos(t))-.55)/.38)); l=lungo*h/m*(1-corto*u*u*(3-2*u))*(1-lati*la*la*(3-2*la))      # lati: raccolto sugli avambracci, le mani e i polsi restano liberi; corto: davanti e sulle braccia il panno finisce prima (chi scrive ha le mani fuori)
            i=next(i for i in (0,1,2) if l<=lu[i+1]+1e-6 or i==2); e=(l-lu[i])/(lu[i+1]-lu[i]); d=P[i][0]+(P[i+1][0]-P[i][0])*e; z=P[i][1]+(P[i+1][1]-P[i][1])*e; da=max(0.,-math.sin(t))*max(0.,1-l/.22); R[-1].append(bm.verts.new((d*math.cos(t),n0.y-.008+d*math.sin(t)-.012*da,z-.045*da)))      # lo scollo scende davanti: la bocca e il mento restano fuori
    for a,c in zip(R,R[1:]):
        for i in range(n): bm.faces.new((a[i],a[i+1],c[i+1],c[i]))
    bmesh.ops.remove_doubles(bm,verts=bm.verts[:],dist=.0004); bmesh.ops.recalc_face_normals(bm,faces=bm.faces); me=bpy.data.meshes.new(nome); bm.to_mesh(me); bm.free(); o=bpy.data.objects.new(nome,me); bpy.context.scene.collection.objects.link(o); me.shade_smooth(); _riposo(o); _pesi(o,b,4,lambda p:p.z>n0.z-.25 and abs(p.x)<.24); o.parent=b.parent; print('  ',nome,len(me.vertices),flush=True); return o
def penula(b,nome,lungo=1.02,collo=.088,passo=.020,corto=0.,lati=0.): return _cono(b,nome,lungo,passo,collo,corto=corto,lati=lati)
def clamide(b,nome,lungo=1.0,collo=.092,passo=.020,taglio=62.): return _cono(b,nome,lungo,passo,collo,taglio)
def mobile(nome,misure,da,a,f0=8,f1=34):      # mobilio che arriva mentre la persona si siede e spinge la stoffa (centro da -> a)
    bpy.ops.mesh.primitive_cube_add(location=da); q=bpy.context.object; q.scale=[x/2 for x in misure]; q.name='urto '+nome; q.hide_render=True; q.keyframe_insert('location',frame=f0); q.location=a; q.keyframe_insert('location',frame=f1); urto(q,.004); return q
def stoffa(o,peso=.25,rigida=12.,piega=.5,fermi=None,forza=1.,attrito=6.,spazio=.006,qual=7,auto=False,dopo=True):      # fermi(v riposo) -> 0..1: quanto il punto segue il corpo
    g=o.vertex_groups.new(name='fermi'); 
    for v in o.data.vertices:
        w=fermi(v.co) if fermi else 0
        if w>0: g.add([v.index],w,'REPLACE')
    a=o.modifiers.new('ossa','ARMATURE'); a.object=o.parent; m=o.modifiers.new('stoffa','CLOTH'); s=m.settings; s.quality=qual; s.mass=peso; s.tension_stiffness=s.compression_stiffness=rigida; s.shear_stiffness=rigida*.35; s.bending_model='ANGULAR'; s.bending_stiffness=piega; s.tension_damping=s.compression_damping=8; s.shear_damping=8; s.bending_damping=.6; s.air_damping=1.6; s.vertex_group_mass='fermi'; s.pin_stiffness=forza; k=m.collision_settings; k.collision_quality=3; k.distance_min=spazio; k.friction=attrito; k.use_self_collision=auto; k.self_distance_min=spazio*.8; m.point_cache.frame_start=1; m.point_cache.frame_end=200
    if dopo: c=o.modifiers.new('urto','COLLISION'); c.settings.thickness_outer=.006; c.settings.thickness_inner=.02; c.settings.cloth_friction=6; c.settings.damping=.5
    return m
def urto(o,fuori=.006,attrito=6.): c=o.modifiers.new('urto','COLLISION'); o.collision.thickness_outer=fuori; o.collision.thickness_inner=.03; o.collision.cloth_friction=attrito; o.collision.damping=.5
def corpo_urto(b):      # copia leggera del corpo per gli urti (senza peli ne' suddivisione)
    o=b.copy(); o.data=b.data.copy(); o.name=b.name+'.urto'; bpy.context.scene.collection.objects.link(o); [o.modifiers.remove(m) for m in list(o.modifiers) if m.type not in('ARMATURE','MASK')]; o.hide_render=True; urto(o); return o
def cuoci(ultimo,t0=0):
    import time; sc=bpy.context.scene
    for f in range(1,ultimo+1):
        sc.frame_set(f)
        if t0 and f%12==0: print('   quadro',f,'%.0f'%(time.time()-t0),flush=True)
def ferma(o,spesso=.0022,suddividi=1):      # congela la stoffa com'e' adesso
    d=bpy.context.evaluated_depsgraph_get(); me=bpy.data.meshes.new_from_object(o.evaluated_get(d)); o.modifiers.clear(); o.data=me; o.parent=None; o.matrix_world=Matrix()
    if suddividi: s=o.modifiers.new('sud','SUBSURF'); s.levels=s.render_levels=suddividi
    if spesso: q=o.modifiers.new('spes','SOLIDIFY'); q.thickness=spesso; q.offset=-1
    return o

def sotto_manto(t,c,corpo,vicino=.040,sotto=.007):      # dopo la caduta: la veste di sotto non buca il manto; i suoi punti vicini e fuori rientrano sotto il panno (fuori = dalla parte opposta al corpo)
    from mathutils.bvhtree import BVHTree
    d=bpy.context.evaluated_depsgraph_get(); C=BVHTree.FromPolygons([v.co.copy() for v in c.data.vertices],[p.vertices[:] for p in c.data.polygons]); be=corpo.evaluated_get(d); bm_=be.to_mesh(); mw=corpo.matrix_world; B=BVHTree.FromPolygons([mw@v.co for v in bm_.vertices],[p.vertices[:] for p in bm_.polygons]); n=0
    for giro_ in range(3):
        k=0
        for v in t.data.vertices:
            q,nc,_,l=C.find_nearest(v.co,vicino)
            if q is None: continue
            p,nb,_,_=B.find_nearest(q)
            if p is None: continue
            f=nc if nc.dot(nb)>=0 else -nc; s=(v.co-q).dot(f)
            if s>-sotto*.6: v.co=q-f*sotto+(v.co-q-f*s)*.85; k+=1
        n+=k
        if not k: break
    m=0
    for giro_ in range(2):      # poi dal corpo in fuori: se il manto sta fra il corpo e la veste di sotto, la veste rientra
        for v in t.data.vertices:
            p,nb,_,l=B.find_nearest(v.co)
            if p is None or l<.004: continue
            f=(v.co-p)/l; q,_,_,h=C.ray_cast(p+f*.001,f,l+.011)
            if q is None or l-h>.16: continue
            v.co=p+f*max(.0025,h+.001-.011); m+=1
    be.to_mesh_clear(); t.data.update(); print('   punti rientrati sotto il manto',n,m,flush=True)
def fermi_tunica(b,cinta=None,dietro=True,polso=.75,collo=.9,manica=1.):      # che cosa segue il corpo: collo, cintura, polsi, il dietro sotto chi siede
    J=ossa(b); nz=J['neck_01'][0].z; W=J['hand_l'][0]; E=J['lowerarm_l'][0]; pz=J['pelvis'][0].z
    def f(p):
        q=Vector((abs(p.x),p.y,p.z))
        if p.z>nz-.045 and q.x<.12: return collo
        if cinta and abs(p.z-cinta)<.013 and q.x<.24: return 1.
        if manica>.95 and (q-W).length<.13 and (q-W).dot((W-E).normalized())>-.055: return polso
        if dietro and p.y>.075 and .50<p.z<pz+.03 and q.x<.3: return .7
        return 0.
    return f
def cintura(b,quota,col=(.12,.06,.03),alta=.03):      # striscia di cuoio attorno alla vita, segue il corpo
    c=umano._co(b); co=umano._in(b,'body'); y0=sum(c[i].y for i in co if abs(c[i].z-quota)<.03 and abs(c[i].x)<.2)/max(1,sum(1 for i in co if abs(c[i].z-quota)<.03 and abs(c[i].x)<.2)); n=72; R=[0]*n
    for i in co:
        p=c[i]
        if abs(p.z-quota)<.03 and abs(p.x)<.24: k=int((math.atan2(p.y-y0,p.x)+math.pi)/(2*math.pi)*n)%n; R[k]=max(R[k],math.hypot(p.x,p.y-y0))
    R=[max(R[(k+d)%n] for d in(-2,-1,0,1,2)) or .13 for k in range(n)]; R=[sum(R[(k+d)%n] for d in(-2,-1,0,1,2))/5+.024 for k in range(n)]; bm=bmesh.new(); A=[]
    for z in (quota-alta/2,quota,quota+alta/2): A.append([bm.verts.new((math.cos((k+.5)/n*2*math.pi-math.pi)*R[k],y0+math.sin((k+.5)/n*2*math.pi-math.pi)*R[k],z)) for k in range(n)])
    for a,d in zip(A,A[1:]):
        for k in range(n): bm.faces.new((a[k],a[(k+1)%n],d[(k+1)%n],d[k]))
    me=bpy.data.meshes.new('cintura'); bm.to_mesh(me); bm.free(); o=bpy.data.objects.new('cintura',me); bpy.context.scene.collection.objects.link(o); me.shade_smooth(); _riposo(o); _pesi(o,b); o.parent=b.parent; o.modifiers.new('ossa','ARMATURE').object=b.parent; o.data.materials.append(cuoio('cintura',col)); return o
def aderente(b,nome,gruppi,gonfia=.006,taglio=None,min=.35):      # maniche strette o calzari: la pelle del corpo gonfiata, con grinze
    c=umano._co(b); S=set().union(*(umano._in(b,g,min) for g in gruppi))&umano._in(b,'body'); S={i for i in S if not taglio or taglio(c[i])}; bm=bmesh.new(); bm.from_mesh(b.data); [bm.verts.layers.deform.remove(k) for k in list(bm.verts.layers.deform.values())]; bm.verts.ensure_lookup_table()      # senza i pesi vecchi, che hanno altri numeri
    for v in bm.verts: v.co=c[v.index]
    bm.normal_update(); P={v.index:v.co+v.normal*gonfia for v in bm.verts}
    for v in bm.verts: v.co=P[v.index]
    bmesh.ops.delete(bm,geom=[v for v in bm.verts if v.index not in S],context='VERTS'); bmesh.ops.subdivide_edges(bm,edges=bm.edges[:],cuts=1,use_grid_fill=True); _orli(bm,10); me=bpy.data.meshes.new(nome); bm.to_mesh(me); bm.free(); me.materials.clear(); o=bpy.data.objects.new(nome,me); bpy.context.scene.collection.objects.link(o); me.shade_smooth(); _riposo(o); _pesi(o,b); o.parent=b.parent; o.modifiers.new('ossa','ARMATURE').object=b.parent; return o
def _n(t,k,**i):
    n=t.nodes.new(k)
    for a,v in i.items():
        if a.startswith('_'): setattr(n,a[1:],v)
        else: n.inputs[int(a[1:]) if a[0]=='i' and a[1:].isdigit() else a].default_value=v
    return n
def cuoio(nome,col,ruvido=.5):
    m=bpy.data.materials.new(nome); m.use_nodes=True; p=m.node_tree.nodes['Principled BSDF']; p.inputs['Base Color'].default_value=(*col,1); p.inputs['Roughness'].default_value=ruvido; return m
def panno(nome,col,strisce=None,xs=(.060,.098),tondi=None,bande=None,orlo=None,ruvido=.85,vario=.10,grana=1.,lucido=.25):
    # strisce: colore dei clavi (due fasce verticali davanti e dietro); tondi: (colore,[(x,z,raggio)]); bande: (colore,[(|x| da, a)]) sulle maniche; orlo: (colore, quota da, a)
    m=bpy.data.materials.new(nome); m.use_nodes=True; t=m.node_tree; p=t.nodes['Principled BSDF']; L=t.links.new; a=_n(t,'ShaderNodeAttribute',_attribute_name='riposo'); s=_n(t,'ShaderNodeSeparateXYZ'); L(a.outputs['Vector'],s.inputs[0]); ab=_n(t,'ShaderNodeMath',_operation='ABSOLUTE'); L(s.outputs[0],ab.inputs[0]); X,Y,Z=ab.outputs[0],s.outputs[1],s.outputs[2]
    def fra(v,lo,hi,e=.0012): 
        r=_n(t,'ShaderNodeMapRange',_interpolation_type='SMOOTHSTEP',**{'From Min':lo-e,'From Max':lo+e}); L(v,r.inputs[0]); q=_n(t,'ShaderNodeMapRange',_interpolation_type='SMOOTHSTEP',**{'From Min':hi-e,'From Max':hi+e,'To Min':1.,'To Max':0.}); L(v,q.inputs[0]); k=_n(t,'ShaderNodeMath',_operation='MULTIPLY'); L(r.outputs[0],k.inputs[0]); L(q.outputs[0],k.inputs[1]); return k.outputs[0]
    n1=_n(t,'ShaderNodeTexNoise',Scale=5.,Detail=4.); L(a.outputs['Vector'],n1.inputs['Vector']); n2=_n(t,'ShaderNodeTexNoise',Scale=260.,Detail=2.); L(a.outputs['Vector'],n2.inputs['Vector']); hs=_n(t,'ShaderNodeHueSaturation',Color=(*col,1)); r=_n(t,'ShaderNodeMapRange',**{'From Min':.3,'From Max':.7,'To Min':1-vario,'To Max':1+vario}); L(n1.outputs[0],r.inputs[0]); L(r.outputs[0],hs.inputs['Value']); C=hs.outputs[0]
    def sopra(C,f,k): x=_n(t,'ShaderNodeMix',_data_type='RGBA'); x.inputs[7].default_value=(*k,1); L(f,x.inputs[0]); L(C,x.inputs[6]); return x.outputs[2]
    if strisce: C=sopra(C,fra(X,*xs),strisce)
    for q_ in (bande[1] if bande else []):      # un terzo numero = quota minima: le maniche si', l'orlo largo della veste no
        f_=fra(X,q_[0],q_[1])
        if len(q_)>2: k_=_n(t,'ShaderNodeMath',_operation='MULTIPLY'); L(f_,k_.inputs[0]); L(fra(Z,q_[2],9.),k_.inputs[1]); f_=k_.outputs[0]
        C=sopra(C,f_,bande[0])
    if orlo: C=sopra(C,fra(Z,orlo[1],orlo[2]),orlo[0])
    for x0,z0,ra in (tondi[1] if tondi else []):
        cb=_n(t,'ShaderNodeCombineXYZ'); L(X,cb.inputs[0]); L(Z,cb.inputs[2]); d=_n(t,'ShaderNodeVectorMath',_operation='DISTANCE'); L(cb.outputs[0],d.inputs[0]); d.inputs[1].default_value=(x0,0,z0); C=sopra(C,fra(d.outputs['Value'],-1,ra),tondi[0]); C=sopra(C,fra(d.outputs['Value'],ra*.74,ra*.84),col); C=sopra(C,fra(d.outputs['Value'],-1,ra*.24),col)
    L(C,p.inputs['Base Color']); p.inputs['Roughness'].default_value=ruvido; p.inputs['Sheen Weight'].default_value=lucido; p.inputs['Sheen Roughness'].default_value=.5; p.inputs['Specular IOR Level'].default_value=.25; b=_n(t,'ShaderNodeBump',Strength=.35*grana,Distance=.0008); L(n2.outputs[0],b.inputs['Height']); L(b.outputs[0],p.inputs['Normal']); return m
def scopri(b,taglio):      # del corpo si disegna solo cio' che esce dalle vesti
    c=umano._co(b); g=b.vertex_groups.new(name='in vista'); co=umano._in(b,'body'); g.add([i for i in co if taglio(c[i])],1.,'REPLACE'); m=next(x for x in b.modifiers if x.type=='MASK'); m.vertex_group='in vista'

def calzari(b,nome='scarpe',alte=.105,gonfia=.007,passo=.0058,col=(.10,.045,.022),suola=(.05,.028,.016)):      # scarpe basse chiuse: il piede gonfiato e rifatto a maglia, dita fuse, suola piatta
    c=umano._co(b); co=umano._in(b,'body'); S={i for i in co if c[i].z<alte+.03}; bm=bmesh.new(); bm.from_mesh(b.data); [bm.verts.layers.deform.remove(k) for k in list(bm.verts.layers.deform.values())]; bm.verts.ensure_lookup_table()
    for v in bm.verts: v.co=c[v.index]
    bm.normal_update(); P=[v.co+v.normal*gonfia for v in bm.verts]
    for v,p in zip(bm.verts,P): v.co=p
    bmesh.ops.delete(bm,geom=[v for v in bm.verts if v.index not in S],context='VERTS'); bmesh.ops.holes_fill(bm,edges=[e for e in bm.edges if e.is_boundary],sides=0); o=_voxel(nome,bm,passo); bm=bmesh.new(); bm.from_mesh(o.data)
    pu=[v for v in bm.verts if v.co.y<-.05]
    for _ in range(26): bmesh.ops.smooth_vert(bm,verts=pu,factor=.5,use_axis_x=True,use_axis_y=True,use_axis_z=True)      # la punta: spariscono le dita
    _liscia(bm,4); m0=min(v.co.z for v in bm.verts)
    for v in bm.verts:
        if v.co.z<.012: v.co.z=-.004
    bmesh.ops.delete(bm,geom=[v for v in bm.verts if v.co.z>alte],context='VERTS'); _orli(bm,16); me=o.data; bm.to_mesh(me); bm.free(); me.shade_smooth(); _riposo(o); _pesi(o,b); o.parent=b.parent; o.modifiers.new('ossa','ARMATURE').object=b.parent; q=o.modifiers.new('spes','SOLIDIFY'); q.thickness=.003; q.offset=1
    m=cuoio(nome,col,.55); t=m.node_tree; p=t.nodes['Principled BSDF']; a=_n(t,'ShaderNodeAttribute',_attribute_name='riposo'); z=_n(t,'ShaderNodeSeparateXYZ'); t.links.new(a.outputs['Vector'],z.inputs[0]); r=_n(t,'ShaderNodeMapRange',**{'From Min':.010,'From Max':.013}); t.links.new(z.outputs[2],r.inputs[0]); x=_n(t,'ShaderNodeMix',_data_type='RGBA'); x.inputs[6].default_value=(*suola,1); x.inputs[7].default_value=(*col,1); t.links.new(r.outputs[0],x.inputs[0]); t.links.new(x.outputs[2],p.inputs['Base Color']); n=_n(t,'ShaderNodeTexNoise',Scale=90.); t.links.new(a.outputs['Vector'],n.inputs['Vector']); bu=_n(t,'ShaderNodeBump',Strength=.25,Distance=.001); t.links.new(n.outputs[0],bu.inputs['Height']); t.links.new(bu.outputs[0],p.inputs['Normal']); o.data.materials.append(m); return o

def _agg(): bpy.context.view_layer.update(); return bpy.context.evaluated_depsgraph_get()
def appoggio(b,o,verso,osso,dz):      # punto della stoffa colpito guardando il petto da davanti, accanto alla spalla destra
    d=_agg(); h=b.parent.matrix_world@b.parent.pose.bones[osso].head; e=o.evaluated_get(d); da=Vector((verso.x+h.x,h.y+verso.y,h.z+dz)); M=e.matrix_world.inverted(); ok,p,n,_=e.ray_cast(M@da,(M.to_3x3()@Vector((0,1,0))).normalized()); return (e.matrix_world@p) if ok else Vector((da.x,h.y-.10,da.z))
def cima(o,x,y):      # quota piu' alta della stoffa in un punto
    d=_agg(); e=o.evaluated_get(d); M=e.matrix_world.inverted(); ok,p,n,_=e.ray_cast(M@Vector((x,y,3)),(M.to_3x3()@Vector((0,0,-1))).normalized()); return (e.matrix_world@p).z if ok else 1.2
def palmo(r,l):      # incavo della mano chiusa
    import posa; B=r.pose.bones; d,tr,n=posa._mano(r,l); k=B['middle_01_'+l].head; return r.matrix_world@(k+n*.026+d*.012)
def giro_testa(b,quanto):      # contorno della testa in posa, inclinato come il capo; quanto: 0 = mento, 1 = cima
    d=_agg(); e=b.evaluated_get(d); H=b.parent.pose.bones['head']; c=umano._co(b); hi=max(p.z for p in c); lo=b.parent.data.bones['head'].head_local.z-.05; q=lo+(hi-lo)*quanto; T=H.matrix@H.bone.matrix_local.inverted(); co=umano._in(b,'body'); ce=Vector((0,b.parent.data.bones['head'].head_local.y-.01,q)); n=72; R=[0]*n
    for i in co:
        p=c[i]
        if abs(p.z-q-(-(p.y-ce.y))*.16)<.012: k=int((math.atan2(p.y-ce.y,p.x)+math.pi)/(2*math.pi)*n)%n; R[k]=max(R[k],math.hypot(p.x,p.y-ce.y))
    for _ in range(6): R=[x or max(R[k-1],R[(k+1)%n]) for k,x in enumerate(R)]
    R=[sum(R[(k+j)%n] for j in range(-2,3))/5+.010 for k in range(n)]; P=[]
    for k in range(n): a=(k+.5)/n*2*math.pi-math.pi; x,y=R[k]*math.cos(a),R[k]*math.sin(a); P.append(b.parent.matrix_world@(T@Vector((x,ce.y+y,q-y*.16))))
    return P
def velo(b,nome,centro,lx,ly,passo):      # panno rettangolare che cade sulle mani
    bm=bmesh.new(); nx,ny=int(lx/passo),int(ly/passo); V=[[bm.verts.new((centro[0]+lx*(i/nx-.5),centro[1]+ly*(j/ny-.5),centro[2]+.002*math.sin(i*1.3+j*.7))) for i in range(nx+1)] for j in range(ny+1)]
    for j in range(ny):
        for i in range(nx): bm.faces.new((V[j][i],V[j][i+1],V[j+1][i+1],V[j+1][i]))
    me=bpy.data.meshes.new(nome); bm.to_mesh(me); bm.free(); o=bpy.data.objects.new(nome,me); bpy.context.scene.collection.objects.link(o); me.shade_smooth(); _riposo(o); o.parent=b.parent; return o
def toga(b,nome,passo=.020,orlo=.13):      # panno che sale sulla spalla sinistra, copre il braccio sinistro e passa sotto il braccio destro: da un lato il cono del mantello, dall'altro un giro stretto al corpo
    J=ossa(b); n0=J['neck_01'][0]; W=J['middle_01_l'][0]; S=J['upperarm_l'][0]; q=math.hypot(W.x,W.y-n0.y)+.085; cz=J['spine_01'][0].z+.10; lungo=1.30; bm=bmesh.new(); P=[(.085,n0.z+.045),(S.x+.050,S.z+.112),(q,W.z+.15)]; dl=lungo-sum(math.hypot(P[i+1][0]-P[i][0],P[i+1][1]-P[i][1]) for i in (0,1)); P.append((q+dl*.42,W.z+.15-dl*.907)); lu=[0]
    for x,y in zip(P,P[1:]): lu.append(lu[-1]+math.hypot(y[0]-x[0],y[1]-x[1]))
    m=int(lungo/passo); n=int(2*math.pi*.52/passo); R=[]
    def sin_(l): i=next(i for i in (0,1,2) if l<=lu[i+1]+1e-6 or i==2); e=(l-lu[i])/(lu[i+1]-lu[i]); return P[i][0]+(P[i+1][0]-P[i][0])*e,P[i][1]+(P[i+1][1]-P[i][1])*e
    for h in range(m+1):
        f=h/m; dl_,zl=sin_(lungo*f); dr=.205+.115*f; zr=cz+.10-(cz+.10-orlo)*f; A=[]
        for i in range(n):
            t=2*math.pi*i/n; w=min(1,max(0,(math.cos(t)+.30)/1.05)); w=w*w*(3-2*w); d=dr*(.86+.14*abs(math.cos(t)))*(1-w)+dl_*w; z=zr*(1-w)+zl*w; A.append(bm.verts.new((d*math.cos(t),n0.y-.008+d*math.sin(t),max(z,orlo*.8))))
        R.append(A)
    for a,c in zip(R,R[1:]):
        for i in range(n): bm.faces.new((a[i],a[(i+1)%n],c[(i+1)%n],c[i]))
    bmesh.ops.recalc_face_normals(bm,faces=bm.faces); me=bpy.data.meshes.new(nome); bm.to_mesh(me); bm.free(); o=bpy.data.objects.new(nome,me); bpy.context.scene.collection.objects.link(o); me.shade_smooth(); _riposo(o); k=0
    for v in me.vertices:      # niente punti dentro il corpo prima di cominciare
        ok,c,no,_=b.closest_point_on_mesh(v.co,distance=.4)
        if ok and (v.co-c).dot(no)<.016: v.co=c+no*.018; k+=1
    _pesi(o,b,4,lambda p:p.z>cz-.06 and abs(p.x)<.24); o['giro']=n; o.parent=b.parent; print('  ',nome,len(me.vertices),'spinti fuori',k,flush=True); return o
def fermi_toga(o):      # il giro alto (spalla sinistra, petto, sotto il braccio destro) segue il corpo; il resto cade
    n=o['giro']; alti={tuple(round(x,5) for x in o.data.vertices[i].co):(.95 if i<n else .55) for i in range(2*n)}
    return lambda p: alti.get(tuple(round(x,5) for x in p),0.)
def balteo(b,o,mat,r,rx=.030,ry=.052):      # il fascio di pieghe arrotolato lungo l'orlo alto della toga: segue il giro come e' caduto
    n=o['giro']; e=o.evaluated_get(_agg()); m=e.to_mesh(); K=[o.matrix_world@m.vertices[i].co for i in range(n)]; G=[o.matrix_world@m.vertices[i+2*n].co for i in range(n)]; e.to_mesh_clear(); K=[sum((K[(i+k)%n] for k in range(-4,5)),Vector())/9 for i in range(n)]; G=[sum((G[(i+k)%n] for k in range(-4,5)),Vector())/9 for i in range(n)]; c0=sum(K,Vector())/n; bm=bmesh.new(); A=[]; ns=30
    TA=[(K[(i+1)%n]-K[i-1]).normalized() for i in range(n)]; GI=[]      # la direzione del rotolo si media lungo il giro: seguendo ogni piega della toga faceva gli scalini (31 dicembre 2026)
    for i in range(n): g=G[i]-K[i]; GI.append((g-TA[i]*g.dot(TA[i])).normalized())
    for _ in range(3): GI=[sum((GI[(i+k)%n] for k in range(-7,8)),Vector()).normalized() for i in range(n)]
    for i in range(n):
        t=TA[i]; giu=GI[i]; giu=(giu-t*giu.dot(t)).normalized(); fu=t.cross(giu); fu=fu if fu.dot(K[i]-c0)>0 else -fu; A.append([]); tw=i*.055
        for j in range(ns): a=2*math.pi*j/ns; p=1+.17*math.sin(5*a+tw*3+.8*math.sin(i*.11)); A[-1].append(bm.verts.new(K[i]+giu*(.030+ry*p*math.sin(a))+fu*(.010+rx*p*math.cos(a))))
    for i in range(n):
        for j in range(ns): bm.faces.new((A[i][j],A[i][(j+1)%ns],A[(i+1)%n][(j+1)%ns],A[(i+1)%n][j]))
    bmesh.ops.recalc_face_normals(bm,faces=bm.faces); me=bpy.data.meshes.new('balteo'); bm.to_mesh(me); bm.free(); q=bpy.data.objects.new('balteo',me); bpy.context.scene.collection.objects.link(q); me.shade_smooth(); me.materials.append(mat); q.parent=r; q.matrix_parent_inverse=r.matrix_world.inverted(); return q
