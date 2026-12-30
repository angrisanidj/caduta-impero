# oggetti in mano alle persone: rotoli, codici, scudi, lance, fibule, diadema. Misure in metri, coordinate della persona (guarda verso -Y, la sua destra e' -X)
import bpy,bmesh,math
from mathutils import Vector, Matrix
from vesti import _n,cuoio
def _lega(o,r): o.parent=r; o.matrix_parent_inverse=r.matrix_world.inverted(); return o
def _me(nome,bm,mat,r,liscio=True):
    me=bpy.data.meshes.new(nome); bm.to_mesh(me); bm.free(); o=bpy.data.objects.new(nome,me); bpy.context.scene.collection.objects.link(o); me.materials.append(mat); 
    if liscio: me.shade_smooth()
    return _lega(o,r)
def _mat(nome,col,ruvido=.6,metallo=0.,bozze=0.,scala=60.):
    m=bpy.data.materials.get(nome)
    if m: return m
    m=cuoio(nome,col,ruvido); t=m.node_tree; p=t.nodes['Principled BSDF']; p.inputs['Metallic'].default_value=metallo
    if bozze: n=_n(t,'ShaderNodeTexNoise',Scale=scala,Detail=5.); g=_n(t,'ShaderNodeTexCoord'); t.links.new(g.outputs['Object'],n.inputs['Vector']); b=_n(t,'ShaderNodeBump',Strength=bozze,Distance=.002); t.links.new(n.outputs[0],b.inputs['Height']); t.links.new(b.outputs[0],p.inputs['Normal']); h=_n(t,'ShaderNodeHueSaturation',Color=(*col,1)); q=_n(t,'ShaderNodeMapRange',**{'To Min':.78,'To Max':1.18}); t.links.new(n.outputs[0],q.inputs[0]); t.links.new(q.outputs[0],h.inputs['Value']); t.links.new(h.outputs[0],p.inputs['Base Color'])
    return m
PAPIRO=lambda: _mat('papiro',(.62,.49,.29),.8,0,.5,120.); LEGNO=lambda: _mat('legno scuro',(.13,.065,.03),.55,0,.4,40.); ORO=lambda: _mat('oro',(.83,.56,.19),.28,1.,.08,30.); FERRO=lambda: _mat('ferro',(.36,.36,.37),.35,1.,.2,50.); CERA=lambda: _mat('ceralacca',(.30,.028,.018),.35)
def tubo(r,a,b,ra,rb,mat,n=24,nome='tubo'):
    a,b=Vector(a),Vector(b); d=b-a; bm=bmesh.new(); bmesh.ops.create_cone(bm,cap_ends=True,segments=n,radius1=ra,radius2=rb,depth=d.length,matrix=Matrix.Translation((a+b)/2)@d.to_track_quat('Z','Y').to_matrix().to_4x4()); o=_me(nome,bm,mat,r,False); o.data.shade_auto_smooth(angle=.7) if hasattr(o.data,'shade_auto_smooth') else None; 
    for f in o.data.polygons: f.use_smooth=len(f.vertices)==4
    return o
def fune(r,K,ra,mat,nome='fune'):      # corda a tre capi ritorti, un pezzo solo lungo la spezzata K (30 dicembre 2026: prima erano tubetti in fila e sembrava una canna)
    K=[Vector(k) for k in K]; P=[K[0]]
    for a,b in zip(K,K[1:]):
        l=(b-a).length; m=max(1,int(l/(ra*.55))); P+=[a+(b-a)*(i/m) for i in range(1,m+1)]
    n=18; bm=bmesh.new(); A=[]; s=0.; t=(P[1]-P[0]).normalized(); u=t.orthogonal().normalized()
    for i,p in enumerate(P):
        d=(P[min(len(P)-1,i+1)]-P[max(0,i-1)]).normalized(); u=(u-d*u.dot(d)).normalized(); v=d.cross(u); s+=(p-P[i-1]).length if i else 0.; g=s/(ra*7.)*2*math.pi
        A.append([bm.verts.new(p+(u*math.cos(j*2*math.pi/n)+v*math.sin(j*2*math.pi/n))*ra*(.86+.20*abs(math.cos(1.5*(j*2*math.pi/n-g/1.5))))) for j in range(n)])
    for a,b in zip(A,A[1:]):
        for j in range(n): bm.faces.new((a[j],a[(j+1)%n],b[(j+1)%n],b[j]))
    bm.faces.new(A[0][::-1]); bm.faces.new(A[-1]); return _me(nome,bm,mat,r)
def rotolo(r,a,b,ra=.022,sigillo=True):      # foglio di papiro arrotolato: spirale con lo spessore del foglio
    a,b=Vector(a),Vector(b); d=(b-a).normalized(); u=d.orthogonal().normalized(); v=d.cross(u); bm=bmesh.new(); n=150; A=[]
    for k in range(n+1): f=k/n; g=f*2*math.pi*3.2; q=ra*(.62+.38*f); A.append((bm.verts.new(a+(u*math.cos(g)+v*math.sin(g))*q),bm.verts.new(b+(u*math.cos(g)+v*math.sin(g))*q)))
    for x,y in zip(A,A[1:]): bm.faces.new((x[0],y[0],y[1],x[1]))
    o=_me('rotolo',bm,PAPIRO(),r); s=o.modifiers.new('s','SOLIDIFY'); s.thickness=.0012
    if sigillo: c=(a+b)/2; tubo(r,c-d*.0025,c+d*.0025,ra*1.05,ra*1.05,_mat('spago',(.33,.22,.12),.9),20,'spago'); bm=bmesh.new(); bmesh.ops.create_uvsphere(bm,u_segments=14,v_segments=8,radius=.009,matrix=Matrix.Translation(c+Vector((0,-ra*1.02,ra*.2)))@Matrix.Diagonal((1,.5,1,1))); _me('sigillo',bm,CERA(),r)
    return o
def codice(r,centro,misure,giro=(0,0,0),pelle=(.16,.045,.028)):      # libro a pagine: larghezza, spessore, altezza
    from mathutils import Euler
    L,S,H=misure; M=Matrix.Translation(centro)@Euler([math.radians(x) for x in giro]).to_matrix().to_4x4(); P=_mat('pelle libro %.2f'%pelle[0],pelle,.5,0,.35,50.)
    for nome,dim,off,mat in (('carte',(L-.012,S-.012,H-.012),(0,0,0),PAPIRO()),('piatto',(L,.006,H),(0,-S/2+.003,0),P),('piatto',(L,.006,H),(0,S/2-.003,0),P),('dorso',(.006,S,H),(-L/2+.003,0,0),P)):
        bm=bmesh.new(); bmesh.ops.create_cube(bm,size=1,matrix=M@Matrix.Translation(off)@Matrix.Diagonal((*dim,1))); bmesh.ops.bevel(bm,geom=bm.edges[:],offset=.0018,segments=2,affect='EDGES'); _me(nome,bm,mat,r,False)
def scudo(r,centro,giro=0.,rx=.37,rz=.54,campo=(.28,.022,.016),raggi=(.72,.55,.20),incl=-6.):      # grande scudo ovale bombato, umbone di metallo e raggi dipinti (missorio di Teodosio); colori: ipotesi
    from mathutils import Euler
    M=Matrix.Translation(centro)@Euler((math.radians(incl),0,math.radians(giro))).to_matrix().to_4x4(); bm=bmesh.new(); n,m=72,16; U=[]; c0=bm.verts.new((0,-.10,0))
    for k in range(1,m+1): f=k/m; U.append([bm.verts.new((rx*f*math.cos(2*math.pi*i/n),-.10*(1-f*f),rz*f*math.sin(2*math.pi*i/n))) for i in range(n)])
    for i in range(n): bm.faces.new((c0,U[0][(i+1)%n],U[0][i]))
    for a,b in zip(U,U[1:]):
        for i in range(n): bm.faces.new((a[i],a[(i+1)%n],b[(i+1)%n],b[i]))
    bmesh.ops.recalc_face_normals(bm,faces=bm.faces); mt=bpy.data.materials.new('scudo'); mt.use_nodes=True; t=mt.node_tree; p=t.nodes['Principled BSDF']; g=_n(t,'ShaderNodeTexCoord'); s=_n(t,'ShaderNodeSeparateXYZ'); t.links.new(g.outputs['Object'],s.inputs[0])
    def mat(op,a,b=None,c=None):
        q=_n(t,'ShaderNodeMath',_operation=op)
        for i,x in enumerate((a,b,c)):
            if x is None: continue
            if isinstance(x,(int,float)): q.inputs[i].default_value=x
            else: t.links.new(x,q.inputs[i])
        return q.outputs[0]
    x,z=mat('DIVIDE',s.outputs[0],rx),mat('DIVIDE',s.outputs[2],rz); ra=mat('SQRT',mat('ADD',mat('MULTIPLY',x,x),mat('MULTIPLY',z,z))); an=mat('ARCTAN2',z,x); w=mat('COSINE',mat('MULTIPLY',an,12.)); fa=mat('GREATER_THAN',mat('SUBTRACT',mat('MULTIPLY',w,.5),mat('MULTIPLY',ra,.62)),-.05); fa=mat('MULTIPLY',fa,mat('LESS_THAN',ra,.80)); fi=mat('MULTIPLY',mat('GREATER_THAN',ra,.82),mat('LESS_THAN',ra,.86)); su=mat('MAXIMUM',fa,fi)
    no=_n(t,'ShaderNodeTexNoise',Scale=14.,Detail=6.); t.links.new(g.outputs['Object'],no.inputs['Vector']); mx=_n(t,'ShaderNodeMix',_data_type='RGBA'); mx.inputs[6].default_value=(*campo,1); mx.inputs[7].default_value=(*raggi,1); t.links.new(su,mx.inputs[0]); hs=_n(t,'ShaderNodeHueSaturation'); t.links.new(mx.outputs[2],hs.inputs['Color']); q=_n(t,'ShaderNodeMapRange',**{'To Min':.72,'To Max':1.2}); t.links.new(no.outputs[0],q.inputs[0]); t.links.new(q.outputs[0],hs.inputs['Value']); t.links.new(hs.outputs[0],p.inputs['Base Color']); p.inputs['Roughness'].default_value=.55
    o=_me('scudo',bm,mt,r); o.data.transform(Matrix()); o.matrix_world=M; so=o.modifiers.new('s','SOLIDIFY'); so.thickness=.012; so.offset=1
    bm=bmesh.new(); 
    for i in range(n): pass
    B=[[bm.verts.new(((rx+.004+.009*math.cos(j*math.pi/3))*math.cos(2*math.pi*i/n),.009*math.sin(j*math.pi/3),(rz+.004+.009*math.cos(j*math.pi/3))*math.sin(2*math.pi*i/n))) for j in range(6)] for i in range(n)]
    for i in range(n):
        for j in range(6): bm.faces.new((B[i][j],B[i][(j+1)%6],B[(i+1)%n][(j+1)%6],B[(i+1)%n][j]))
    q=_me('bordo scudo',bm,_mat('bronzo',(.52,.32,.13),.35,1.,.15),r); q.matrix_world=M; bm=bmesh.new(); bmesh.ops.create_uvsphere(bm,u_segments=28,v_segments=16,radius=.075,matrix=Matrix.Translation((0,-.10,0))@Matrix.Diagonal((1,.75,1,1))); bmesh.ops.create_cone(bm,cap_ends=True,segments=32,radius1=.105,radius2=.095,depth=.012,matrix=Matrix.Translation((0,-.103,0))@Matrix.Rotation(math.pi/2,4,'X')); q=_me('umbone',bm,_mat('bronzo',(.52,.32,.13),.35,1.),r); q.matrix_world=M
def lancia(r,x,y,alta=2.05,incl=(0,0)): a=Vector((x,y,0)); d=Vector((incl[0],incl[1],1)).normalized(); tubo(r,a,a+d*alta,.013,.011,LEGNO(),14,'asta'); p=a+d*alta; tubo(r,p-d*.10,p+d*.04,.015,.012,FERRO(),14,'gorbia'); bm=bmesh.new(); V=[bm.verts.new(p+d*h+Vector((w,t,0))) for h,w,t in ((.03,0,.007),(.10,.030,0),(.10,-.030,0),(.03,0,-.007),(.30,0,0),(.10,0,.007),(.10,0,-.007))]; [bm.faces.new([V[i] for i in f]) for f in ((0,1,5),(5,1,4),(4,2,5),(5,2,0),(3,6,1),(6,4,1),(4,6,2),(6,3,2))]; bmesh.ops.recalc_face_normals(bm,faces=bm.faces); _me('ferro',bm,FERRO(),r,False)
def fibula(r,p,n,grande=1.,pendenti=True):      # spilla tonda con pietra e tre pendenti
    p,n=Vector(p),Vector(n).normalized(); Q=n.to_track_quat('Z','Y').to_matrix().to_4x4(); M=Matrix.Translation(p)@Q; bm=bmesh.new(); bmesh.ops.create_cone(bm,cap_ends=True,segments=36,radius1=.030*grande,radius2=.027*grande,depth=.007,matrix=M); _me('fibula',bm,ORO(),r); bm=bmesh.new(); bmesh.ops.create_uvsphere(bm,u_segments=20,v_segments=10,radius=.013*grande,matrix=M@Matrix.Translation((0,0,.004))@Matrix.Diagonal((1,1,.6,1))); _me('gemma',bm,_mat('gemma',(.20,.006,.02),.08),r); bm=bmesh.new()
    for i in range(18): a=i*2*math.pi/18; bmesh.ops.create_uvsphere(bm,u_segments=10,v_segments=6,radius=.0036*grande,matrix=M@Matrix.Translation((.0225*grande*math.cos(a),.0225*grande*math.sin(a),.005)))
    if pendenti:
        for i in (-1,0,1):
            for j in range(4): bmesh.ops.create_uvsphere(bm,u_segments=10,v_segments=6,radius=.0042*grande*(1.3 if j==3 else 1),matrix=Matrix.Translation(p+n*.004+Vector((i*.016*grande,0,-.034*grande-j*.011*grande))))
    _me('perle',bm,_mat('perla',(.80,.76,.68),.18),r)
def anello(r,M,rx,ry,grosso,mat,apri=0.,n=64,nome='anello'):
    bm=bmesh.new(); m=n if not apri else n-int(n*apri); B=[]
    for i in range(m+(1 if apri else 0)):
        a=-math.pi/2+math.pi*apri+2*math.pi*i/n; B.append([bm.verts.new(M@Vector(((rx+grosso*math.cos(j*math.pi/4))*math.cos(a),(ry+grosso*math.cos(j*math.pi/4))*math.sin(a),grosso*math.sin(j*math.pi/4)))) for j in range(8)])
    for i in range(len(B)-(1 if apri else 0)):
        for j in range(8): bm.faces.new((B[i][j],B[i][(j+1)%8],B[(i+1)%len(B)][(j+1)%8],B[(i+1)%len(B)][j]))
    bmesh.ops.recalc_face_normals(bm,faces=bm.faces); return _me(nome,bm,mat,r)
def diadema(r,b,co,alto=.006):      # doppio filo di perle con gemma sulla fronte e nastri dietro: co = giro della testa [(punto)]
    bm=bmesh.new(); C=sum(co,Vector())/len(co); L=sum((co[i]-co[i-1]).length for i in range(len(co))); n=int(L/.0098); P=[]; k=0; acc=0
    for i in range(len(co)):
        a,c=co[i-1],co[i]; d=(c-a).length
        while k*L/n<=acc+d and k<n: P.append(a.lerp(c,(k*L/n-acc)/d if d else 0)); k+=1
        acc+=d
    for p in P:
        e=(p-C); e.z=0; e.normalize()
        for s in (-1,1): bmesh.ops.create_uvsphere(bm,u_segments=10,v_segments=6,radius=.0050,matrix=Matrix.Translation(p+e*.007+Vector((0,0,s*.0105))))
    _me('perle',bm,_mat('perla',(.80,.76,.68),.18),r); bm=bmesh.new(); m=len(co)
    A=[(bm.verts.new(p+((p-C)*Vector((1,1,0))).normalized()*.003+Vector((0,0,-.013))),bm.verts.new(p+((p-C)*Vector((1,1,0))).normalized()*.003+Vector((0,0,.013)))) for p in co]
    for i in range(m): bm.faces.new((A[i-1][0],A[i][0],A[i][1],A[i-1][1]))
    o=_me('fascia',bm,ORO(),r); s=o.modifiers.new('s','SOLIDIFY'); s.thickness=.003; f=min(co,key=lambda p:p.y); fibula(r,f+Vector((0,-.010,.001)),(0,-1,.1),.62,False)

def scrittura(r,foglio=(.0,-.45),z=.853,largo=.24,lungo=.33,scritto=.55):      # foglio di papiro con righe d'inchiostro, calamo nella mano destra, calamaio. Foglio e calamo: ipotesi
    import posa; bm=bmesh.new(); nx,ny=24,32; V=[[bm.verts.new((foglio[0]+largo*(i/nx-.5),foglio[1]+lungo*(j/ny-.5),z+.0015+.012*max(0,abs(j/ny-.5)*2-.80)**1.3*5+.0012*math.sin(i*.9+j*.35))) for i in range(nx+1)] for j in range(ny+1)]
    for j in range(ny):
        for i in range(nx): bm.faces.new((V[j][i],V[j][i+1],V[j+1][i+1],V[j+1][i]))
    m=bpy.data.materials.new('foglio scritto'); m.use_nodes=True; t=m.node_tree; p=t.nodes['Principled BSDF']; L=t.links.new; g=_n(t,'ShaderNodeTexCoord'); q=_n(t,'ShaderNodeSeparateXYZ'); L(g.outputs['Object'],q.inputs[0])
    def M(op,a,b=0.):
        k=_n(t,'ShaderNodeMath',_operation=op)
        for i,x in enumerate((a,b)):
            if isinstance(x,(int,float)): k.inputs[i].default_value=x
            else: L(x,k.inputs[i])
        return k.outputs[0]
    y=M('SUBTRACT',q.outputs[1],foglio[1]); x=M('ABSOLUTE',M('SUBTRACT',q.outputs[0],foglio[0])); riga=M('LESS_THAN',M('PINGPONG',M('MULTIPLY',y,1/.0125),.5),.20); n=_n(t,'ShaderNodeTexNoise',Scale=1.,Detail=1.); mp=_n(t,'ShaderNodeMapping'); mp.inputs['Scale'].default_value=(420,90,1); L(g.outputs['Object'],mp.inputs[0]); L(mp.outputs[0],n.inputs['Vector']); let=M('GREATER_THAN',n.outputs[0],.50); den=M('MULTIPLY',M('LESS_THAN',x,largo*.40),M('MULTIPLY',M('GREATER_THAN',y,lungo*(.42-.84*scritto)),M('LESS_THAN',y,lungo*.42))); ink=M('MULTIPLY',M('MULTIPLY',riga,let),den)
    f=_n(t,'ShaderNodeTexNoise',Scale=1.,Detail=4.); mq=_n(t,'ShaderNodeMapping'); mq.inputs['Scale'].default_value=(30,420,1); L(g.outputs['Object'],mq.inputs[0]); L(mq.outputs[0],f.inputs['Vector']); r1=_n(t,'ShaderNodeMix',_data_type='RGBA'); r1.inputs[6].default_value=(.50,.37,.20,1); r1.inputs[7].default_value=(.70,.57,.36,1); L(f.outputs[0],r1.inputs[0]); r2=_n(t,'ShaderNodeMix',_data_type='RGBA'); r2.inputs[7].default_value=(.030,.020,.014,1); L(ink,r2.inputs[0]); L(r1.outputs[2],r2.inputs[6]); L(r2.outputs[2],p.inputs['Base Color']); p.inputs['Roughness'].default_value=.85; _me('foglio',bm,m,r)
    B=r.pose.bones; W=r.matrix_world; k=W@((B['index_03_r'].tail+B['thumb_03_r'].tail)/2); d=Vector((-.38,.42,1)).normalized(); a=k-d*((k.z-z-.002)/d.z); tubo(r,a+d*.012,a+d*.185,.0036,.0040,_mat('canna',(.50,.34,.13),.45,0,.3,90.),12,'calamo'); tubo(r,a,a+d*.012,.0007,.0036,_mat('inchiostro',(.02,.014,.010),.3),12,'punta')
    c=Vector((-.235,foglio[1]-.02,z)); BR=_mat('bronzo scuro',(.20,.115,.05),.42,1.,.25,40.); tubo(r,c,c+Vector((0,0,.046)),.028,.026,BR,32,'calamaio'); anello(r,Matrix.Translation(c+Vector((0,0,.046))),.0235,.0235,.0035,BR); tubo(r,c+Vector((0,0,.040)),c+Vector((0,0,.0475)),.021,.021,_mat('inchiostro',(.02,.014,.010),.3),28,'pozzo')
def _quadro(r,x,y,z,l,p,h=.0095,bordo=.013):      # una tavoletta: fondo di legno e quattro listelli rialzati attorno alla cera
    L=_mat('legno tavolette',(.30,.165,.075),.5,0,.45,70.)
    for dim,off in (((l,p,h*.55),(0,0,h*.275)),((bordo,p,h),(-l/2+bordo/2,0,h/2)),((bordo,p,h),(l/2-bordo/2,0,h/2)),((l-2*bordo+.0006,bordo,h),(0,-p/2+bordo/2,h/2)),((l-2*bordo+.0006,bordo,h),(0,p/2-bordo/2,h/2))):
        bm=bmesh.new(); bmesh.ops.create_cube(bm,size=1,matrix=Matrix.Translation((x+off[0],y+off[1],z+off[2]))@Matrix.Diagonal((*dim,1))); bmesh.ops.bevel(bm,geom=bm.edges[:],offset=.0011,segments=2,affect='EDGES'); _me('tavoletta',bm,L,r,False)
def tavolette(r,z=.853,l=.145,p=.205,scritto=.55,fogli=3):      # pacchetto di tavolette cerate aperto a libro, piu' fogli per lato, e stilo di bronzo nella destra (rilievo di Ostia inv. 130, guardato; Ricerca 31); misure: ipotesi
    B=r.pose.bones; W=r.matrix_world; h=.0078; b=.013; zb=z; z=z+(fogli-1)*(h+.0004); k=W@((B['index_03_r'].tail+B['thumb_03_r'].tail)/2); d=Vector((-.38,.42,1)).normalized(); zc=z+h*.72; a=k-d*((k.z-zc)/d.z)      # a = punta dello stilo sulla cera
    x0=a.x+l*.52; y0=a.y+p*.40-scritto*.80*p; m=bpy.data.materials.new('cera nera'); m.use_nodes=True; t=m.node_tree; q=t.nodes['Principled BSDF']; J=t.links.new; g=_n(t,'ShaderNodeTexCoord'); s=_n(t,'ShaderNodeSeparateXYZ'); J(g.outputs['Object'],s.inputs[0])
    def M(op,u,v=0.):
        n=_n(t,'ShaderNodeMath',_operation=op)
        for i,w in enumerate((u,v)):
            if isinstance(w,(int,float)): n.inputs[i].default_value=w
            else: J(w,n.inputs[i])
        return n.outputs[0]
    y=M('SUBTRACT',s.outputs[1],y0); ax=M('ABSOLUTE',M('SUBTRACT',M('ABSOLUTE',M('SUBTRACT',s.outputs[0],x0)),l/2)); riga=M('LESS_THAN',M('PINGPONG',M('MULTIPLY',y,1/.0125),.5),.17); n=_n(t,'ShaderNodeTexNoise',Scale=1.,Detail=1.); mp=_n(t,'ShaderNodeMapping'); mp.inputs['Scale'].default_value=(430,95,1); J(g.outputs['Object'],mp.inputs[0]); J(mp.outputs[0],n.inputs['Vector']); let=M('GREATER_THAN',n.outputs[0],.51)
    fine=M('ADD',M('MULTIPLY',M('GREATER_THAN',s.outputs[0],x0),p),p*(-.40+.80*scritto)); den=M('MULTIPLY',M('LESS_THAN',ax,l/2-b-.008),M('MULTIPLY',M('GREATER_THAN',y,-p*.40),M('MULTIPLY',M('LESS_THAN',y,fine),M('LESS_THAN',y,p*.40)))); seg=M('MULTIPLY',M('MULTIPLY',riga,let),den)
    c=_n(t,'ShaderNodeMix',_data_type='RGBA'); c.inputs[6].default_value=(.021,.017,.014,1); c.inputs[7].default_value=(.155,.125,.095,1); J(seg,c.inputs[0]); J(c.outputs[2],q.inputs['Base Color']); q.inputs['Roughness'].default_value=.42; bp=_n(t,'ShaderNodeBump',Strength=.5,Distance=-.0006); J(seg,bp.inputs['Height']); J(bp.outputs[0],q.inputs['Normal'])
    import random; rn=random.Random(4)
    for e in (-1,1):
        for i_ in range(fogli-1): _quadro(r,x0+e*(l/2+.0015)+rn.uniform(-.0016,.0016),y0+rn.uniform(-.0022,.0022),zb+i_*(h+.0004),l,p,h,b)
        x=x0+e*(l/2+.0015); _quadro(r,x,y0,z,l,p,h,b); bm=bmesh.new(); bmesh.ops.create_cube(bm,size=1,matrix=Matrix.Translation((x,y0,z+h*.36))@Matrix.Diagonal((l-2*b+.001,p-2*b+.001,h*.72,1))); _me('cera',bm,m,r,False)
    for e in (-.30,.30): anello(r,Matrix.Translation((x0,y0+e*p,z+h*.62))@Matrix.Rotation(math.pi/2,4,'X'),.0105,.0070,.0013,_mat('laccio',(.14,.075,.04),.7),nome='laccio')
    BR=_mat('bronzo stilo',(.42,.25,.10),.30,1.,.12,60.); tubo(r,a,a+d*.016,.0005,.0024,BR,12,'punta'); tubo(r,a+d*.016,a+d*.118,.0024,.0028,BR,12,'stilo'); u=d.cross(Vector((0,0,1))).normalized(); v=d.cross(u); R=Matrix((u,v,d)).transposed().to_4x4(); bm=bmesh.new(); bmesh.ops.create_cube(bm,size=1,matrix=Matrix.Translation(a+d*.127)@R@Matrix.Diagonal((.0098,.0022,.020,1))); bmesh.ops.bevel(bm,geom=bm.edges[:],offset=.0009,segments=2,affect='EDGES'); _me('spatola',bm,BR,r,False)
def pacchetto(r,centro,giro=0.,l=.14,p=.20,fogli=5,h=.0078):      # tavolette chiuse, legate con uno spago in croce
    from mathutils import Euler
    L=_mat('legno tavolette',(.30,.165,.075),.5,0,.45,70.); M=Matrix.Translation(centro)@Matrix.Rotation(math.radians(giro),4,'Z'); import random; rn=random.Random(9)
    for i in range(fogli): bm=bmesh.new(); bmesh.ops.create_cube(bm,size=1,matrix=M@Matrix.Translation((rn.uniform(-.0015,.0015),rn.uniform(-.002,.002),h/2+i*(h+.0005)))@Matrix.Diagonal((l,p,h,1))); bmesh.ops.bevel(bm,geom=bm.edges[:],offset=.0012,segments=2,affect='EDGES'); _me('tavoletta',bm,L,r,False)
    t=fogli*(h+.0005); S_=_mat('spago',(.33,.22,.12),.9)
    for lungo in (0,1):
        a,b=((l/2+.0012,0) if not lungo else (0,p/2+.0012)); K=[Vector((a,b,-.0004)),Vector((a,b,t+.0014)),Vector((-a,-b,t+.0014)),Vector((-a,-b,-.0004))]
        for u,v in zip(K,K[1:]): tubo(r,M@u,M@v,.0016,.0016,S_,8,'spago')
