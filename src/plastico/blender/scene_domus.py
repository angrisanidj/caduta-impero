# le tre persone della visita alla domus (Casa del Menandro): una schiava con l'anfora nell'atrio, il padrone in toga davanti al tablino, un servo nel portico. Vesti, colori e gesti: ipotesi (come nella tavola di prima)
import vesti,posa,umano,bpy,bmesh,cose,math
from mathutils import Vector, Matrix
import scene_lettere as SL, scene_curia as SC
from vesti import _n
LANAROSSA=(.33,.105,.055); GREZZA=(.43,.345,.225); COTTO=(.47,.205,.10)
def _tornito(r,P,M,mat,n=48,nome='vaso'):      # solido di rotazione: P = (raggio, altezza)
    bm=bmesh.new(); A=[[bm.verts.new(M@Vector((ra*math.cos(2*math.pi*k/n),ra*math.sin(2*math.pi*k/n),z))) for k in range(n)] for ra,z in P]
    for a,d in zip(A,A[1:]):
        for k in range(n): bm.faces.new((a[k],a[(k+1)%n],d[(k+1)%n],d[k]))
    bm.faces.new(A[0][::-1]); o=cose._me(nome,bm,mat,r); q=o.modifiers.new('s','SUBSURF'); q.levels=q.render_levels=1; return o
def anfora(r,M):      # anfora da tavola, alta 57 centimetri, con due anse
    t=cose._mat('terracotta',COTTO,.78,0,.35,55.); _tornito(r,[(.036,-.270),(.050,-.268),(.044,-.245),(.052,-.225),(.098,-.150),(.130,-.055),(.137,.020),(.120,.085),(.078,.135),(.046,.170),(.040,.215),(.043,.262),(.058,.276),(.060,.296),(.050,.300),(.038,.290),(.034,.22)],M,t)
    for s in (-1,1):
        K=[Vector((s*x,0,z)) for x,z in ((.040,.250),(.066,.262),(.090,.250),(.101,.220),(.103,.180),(.100,.140),(.097,.105))]
        bm=bmesh.new(); R=[]; n=16
        for i,p in enumerate(K):
            d=(K[min(i+1,len(K)-1)]-K[max(i-1,0)]).normalized(); u=Vector((0,1,0)); v=d.cross(u).normalized(); R.append([bm.verts.new(M@(p+u*.0125*math.cos(2*math.pi*k/n)+v*.0085*math.sin(2*math.pi*k/n))) for k in range(n)])
        for a,b in zip(R,R[1:]):
            for k in range(n): bm.faces.new((a[k],a[(k+1)%n],b[(k+1)%n],b[k]))
        bmesh.ops.recalc_face_normals(bm,faces=bm.faces); o=cose._me('ansa',bm,t,r); q=o.modifiers.new('s','SUBSURF'); q.levels=q.render_levels=2
def _ciocche(scuro,asse='X',fitto=70.):      # capelli lisci tirati: strisce sottili nel verso del pettine
    m=vesti.cuoio('capelli '+asse,scuro,.40); t=m.node_tree; p=t.nodes['Principled BSDF']; x=_n(t,'ShaderNodeTexCoord'); al=None
    w=_n(t,'ShaderNodeTexWave',Scale=fitto,Distortion=3.2,Detail=3.); w.bands_direction=asse; t.links.new(x.outputs['Object'],w.inputs['Vector']); bu=_n(t,'ShaderNodeBump',Strength=.8,Distance=.0015); t.links.new(w.outputs[1],bu.inputs['Height']); t.links.new(bu.outputs[0],p.inputs['Normal']); h=_n(t,'ShaderNodeHueSaturation',Color=(*scuro,1)); q=_n(t,'ShaderNodeMapRange',**{'To Min':.55,'To Max':1.7}); t.links.new(w.outputs[1],q.inputs[0]); t.links.new(q.outputs[0],h.inputs['Value']); t.links.new(h.outputs[0],p.inputs['Base Color']); return m
def calotta(r,b,scuro=(.030,.017,.010)):      # i capelli tirati indietro, aderenti alla testa
    import mathutils
    c=umano._co(b); g=umano._in(b,'scalp',.35); k=vesti.aderente(b,'chioma',('head',),.0095,lambda q:True,.2); tr=mathutils.kdtree.KDTree(len(g)); [tr.insert(c[i],i) for i in g]; tr.balance(); bm=bmesh.new(); bm.from_mesh(k.data); bmesh.ops.delete(bm,geom=[v for v in bm.verts if tr.find(v.co)[2]>.0135],context='VERTS'); bm.to_mesh(k.data); bm.free(); q=k.modifiers.new('sud','SUBSURF'); q.render_levels=q.levels=2; k.data.materials.clear(); k.data.materials.append(_ciocche(scuro)); return k
def nodo(r,b,scuro=(.030,.017,.010)):      # i capelli raccolti in un nodo sulla nuca
    c=umano._co(b); g=umano._in(b,'scalp',.2); h=r.pose.bones['head']; T=h.matrix@h.bone.matrix_local.inverted(); y=max(c[i].y for i in g); hi=max(c[i].z for i in g); n0=T@Vector((0,y+.022,hi-.112)); m=_ciocche(scuro,'Z',60.); bm=bmesh.new(); n,s=48,24
    for giro_ in range(3):      # tre ciocche avvolte
        ra=.030-.0085*giro_; gr=.0165-.0015*giro_; A=[[bm.verts.new(n0+Vector(((ra+gr*math.cos(v))*math.cos(u)*1.12,.010+giro_*.0085+gr*math.sin(v),(ra+gr*math.cos(v))*math.sin(u)))) for v in (2*math.pi*j/s for j in range(s))] for u in (2*math.pi*i/n for i in range(n))]
        for i in range(n):
            for j in range(s): bm.faces.new((A[i][j],A[(i+1)%n][j],A[(i+1)%n][(j+1)%s],A[i][(j+1)%s]))
    bmesh.ops.recalc_face_normals(bm,faces=bm.faces); o=cose._me('nodo',bm,m,r); return o
def ancella(b,r,sv):
    J=vesti.ossa(b); t,cz=SL._corta(b,'tunica',LANAROSSA,sv,orlo=.095,cinta=J['spine_02'][0].z+.01,cuoio=(.20,.09,.045)); vesti.calzari(b,col=(.26,.15,.08)); posa.in_piedi(r); posa.busto(r,-3,0,0); posa.capo(r,6,8); z=J['spine_02'][0].z; ce=Vector((.015,-.285,z+.015))
    posa.braccio(r,'r',(ce.x-.165,ce.y+.045,ce.z+.055),(-.8,.6,-.7),(.42,-1,.05),(1,.35,-.05),(20,20,22,24),16); posa.braccio(r,'l',(ce.x+.165,ce.y+.050,ce.z-.075),(.8,.6,-.7),(-.42,-1,-.02),(-1,.35,.25),(20,20,22,24),16)
    posa.chiavi(r,1,30); vesti.corpo_urto(b); vesti.mobile('urto anfora',(.22,.20,.40),(0,-1.6,ce.z),(ce.x,ce.y-.005,ce.z-.02)); SL._cade(t,b,cz)
    def in_mano(): anfora(r,Matrix.Translation(ce)@Matrix.Rotation(math.radians(5),4,'X')); calotta(r,b); nodo(r,b)
    return dict(fine=56 if sv else 72,stoffe=[t],vista=SL._vista(b),cose=in_mano)
def servo2(b,r,sv):      # fermo, braccia lungo i fianchi: tunica di lana grezza al ginocchio
    t,cz=SL._corta(b,'tunica',GREZZA,sv,orlo=.44); vesti.calzari(b,col=(.20,.11,.055)); posa.in_piedi(r); posa.capo(r,4,-10); posa.giu(r,'r',.05,.07); posa.giu(r,'l',.10,.06); posa.chiavi(r,1,30); vesti.corpo_urto(b); SL._cade(t,b,cz); return dict(fine=52 if sv else 66,stoffe=[t],vista=SL._vista(b))
PERSONE=dict(ancella=ancella,padrone=SC._senatore(SC.BIANCO,SC.PARLA,(2,-6),5),servo2=servo2)
GENTE={'ancella':dict(sesso=0.,eta=.51,peso=.46,muscoli=.45,statura=.48,pelle='young_caucasian_female.mhmat',chioma='corti',lchioma=.011,cute=dict(tinta=(.50,.285,.18),quanta=.30),scuro=.86,barba=0,seme=61,tratti={'head-oval':.45,'nose-scale-vert-incr':.2}),
 'padrone':dict(sesso=1.,eta=.70,peso=.60,muscoli=.42,statura=.52,pelle='middleage_caucasian_male.mhmat',chioma='corti',stempia=.30,scuro=.72,bianchi=.30,barba=0,seme=62,tratti={'head-square':.35,'nose-hump-incr':.45,'head-age-incr':.35}),
 'servo2':dict(sesso=1.,eta=.50,peso=.44,muscoli=.55,statura=.47,pelle='young_caucasian_male.mhmat',chioma='corti',scuro=.86,barba=0,seme=63,tratti={'head-oval':.35,'nose-scale-horiz-incr':.25})}
