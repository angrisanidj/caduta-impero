# persone della Curia: senatori in toga (CTh XIV 10, 1: in senato la toga; toga e due bande scure sono un'ipotesi, ricerca 31) ed Eugenio in corazza e mantello militare, diadema di perle e barba (solido di Milano, 393-394)
import vesti,posa,bpy,bmesh,cose,math,togato
from mathutils import Vector, Matrix
import scene_lettere as SL
from vesti import _n
BIANCO=(.60,.565,.49); LANA_T=(.56,.52,.44)
def _senatore(col,mano,capo,seme=3):
    def f(b,r,sv):
        t,cz=SL._corta(b,'tunica',BIANCO,sv,orlo=.16,strisce=(.075,.030,.045)); vesti.calzari(b); m=vesti.panno('toga',col,vario=.14,ruvido=.9); posa.in_piedi(r); posa.capo(r,*capo)
        posa.braccio(r,'l',(.20,-.33,1.10),(.9,.35,-.5),(-.35,-1,.15),(-.5,0,1),(30,34,38,42),22); posa.braccio(r,'r',*mano); posa.chiavi(r,1,32); vesti.corpo_urto(b); SL._cade(t,b,cz)
        def drappeggia(): o=togato.drappo(b,r,t,m,orlo=.135,seme=seme); vesti.balteo(b,o,m,r)
        return dict(fine=60 if sv else 78,stoffe=[t],vista=SL._vista(b),cose=drappeggia)
    return f
PARLA=((-.34,-.36,1.22),(-.8,.4,-.7),(.05,-1,.25),(.2,.1,1),(10,12,16,20),14); GIU=((-.27,-.06,.86),(-.7,.8,-.3),(.05,-.15,-1),(1,0,0),(18,20,24,28),14); PETTO=((-.05,-.235,1.20),(-.9,.3,-.55),(.95,-.25,.15),(.05,.45,-1),(12,14,18,22),14)
def _metallo(nome,col,ruvido):
    m=vesti.cuoio(nome,col,ruvido); m.node_tree.nodes['Principled BSDF'].inputs['Metallic'].default_value=1.; return m
def eugenio(b,r,sv):
    J=vesti.ossa(b); t,cz=SL._corta(b,'tunica',(.52,.47,.38),sv,orlo=.50,polsi=(SL.ORLO,[(.425,.447)]),bordo=(SL.ORLO,.50,.53)); SL._gambe(b,(.22,.17,.12)); vesti.calzari(b,alte=.135,col=(.16,.030,.028)); nz=J['neck_01'][0].z; pz=J['pelvis'][0].z
    co=vesti.aderente(b,'corazza',('spine_01','spine_02','spine_03','pelvis','clavicle_l','clavicle_r','upperarm_l','upperarm_r'),.026,lambda q:pz-.02<q.z<nz-.02 and abs(q.x)<.185,.10); OR=_metallo('corazza dorata',(.62,.40,.16),.36); co.data.materials.append(OR); q=co.modifiers.new('spesso','SOLIDIFY'); q.thickness=.006; q.offset=1
    c=vesti.clamide(b,'paludamento',1.12,passo=.028 if sv else .020); c.data.materials.append(vesti.panno('paludamento',(.150,.016,.050),vario=.14,lucido=.12,ruvido=.85)); posa.in_piedi(r); posa.capo(r,2,4)
    posa.braccio(r,'r',(-.36,-.40,1.26),(-.8,.4,-.7),(-.05,-1,.35),(.2,.1,1),(10,12,18,24),14); posa.braccio(r,'l',(.25,-.22,1.03),(.9,.5,-.3),(-.2,-1,-.1),(-1,0,.2),(40,46,52,56),30); posa.chiavi(r,1,32); vesti.corpo_urto(b); SL._cade(t,b,cz); n0=J['neck_01'][0]; vesti.stoffa(c,fermi=lambda q:.95 if (q.x**2+(q.y-n0.y+.02)**2)**.5<.108 else 0.,peso=.32,piega=.9,spazio=.010)
    def in_mano():
        p=vesti.appoggio(b,c,Vector((-.115,-.6,0)),'neck_01',-.075); cose.fibula(r,p+Vector((0,-.010,0)),(-.25,-1,.25)); cose.diadema(r,b,vesti.giro_testa(b,.60)); CU=vesti.cuoio('cuoio strisce',(.23,.115,.05),.55); B=r.pose.bones['pelvis'].matrix@r.data.bones['pelvis'].matrix_local.inverted(); from mathutils.bvhtree import BVHTree; dg=bpy.context.evaluated_depsgraph_get(); ec=c.evaluated_get(dg); mm=ec.to_mesh(); W=ec.matrix_world; TB=BVHTree.FromPolygons([W@v.co for v in mm.vertices],[tuple(p_.vertices) for p_ in mm.polygons]); ec.to_mesh_clear()
        for giro_,n,lu,z0,rx,ry in ((0,22,.235,pz+.005,.178,.142),(1,22,.215,pz+.012,.186,.150)):      # strisce di cuoio sotto la corazza, in due file sfalsate
            for i in range(n):
                a=2*math.pi*(i+.5*giro_)/n; u=Vector((math.cos(a),math.sin(a),0)); g=Vector((-u.y,u.x,0)); c0=Vector((rx*u.x,J['pelvis'][0].y-.005+ry*u.y,z0)); d=(Vector((0,0,-1))+u*.20).normalized()
                if min((TB.find_nearest(r.matrix_world@(B@(c0+d*lu*f_+u*.01)))[3] or 9.) for f_ in (.15,.55,.98))<.028: continue      # sotto il mantello non si vede: le strisce lo bucavano
                bm=bmesh.new(); M=B@Matrix.Translation(c0+d*lu/2)@Matrix((g,u,-d)).transposed().to_4x4(); bmesh.ops.create_cube(bm,size=1,matrix=M@Matrix.Diagonal((.042,.005,lu,1))); bmesh.ops.bevel(bm,geom=bm.edges[:],offset=.0018,segments=2,affect='EDGES'); cose._me('striscia',bm,CU,r,False); e=B@(c0+d*(lu-.016)+u*.004); cose.tubo(r,e,e+(B.to_3x3()@u)*.004,.008,.007,cose.ORO(),12,'borchia')
    return dict(fine=60 if sv else 78,stoffe=[t,c],vista=SL._vista(b),cose=in_mano)
PERSONE=dict(eugenio=eugenio,senatore1=_senatore(BIANCO,PARLA,(2,6)),senatore2=_senatore(LANA_T,GIU,(4,-8),9),senatore3=_senatore((.58,.55,.49),PETTO,(3,0),14))
GENTE={'eugenio':dict(sesso=1.,eta=.60,peso=.52,muscoli=.58,statura=.55,pelle='middleage_caucasian_male.mhmat',chioma='corti',scuro=.84,bianchi=.06,barba=.0068,baffi=.0062,seme=31,tratti={'head-rectangular':.3,'nose-hump-incr':.35,'head-age-incr':.2}),'senatore1':dict(sesso=1.,eta=.74,peso=.58,muscoli=.40,statura=.50,chioma='corti',stempia=.5,pelle='middleage_caucasian_male.mhmat',scuro=.70,bianchi=.35,barba=.0034,baffi=.0036,seme=32,tratti={'head-age-incr':.45,'nose-scale-vert-incr':.35}),'senatore2':dict(sesso=1.,eta=.66,peso=.62,muscoli=.42,statura=.46,chioma='corti',stempia=.2,pelle='middleage_caucasian_male.mhmat',scuro=.82,bianchi=.12,barba=0,seme=33,tratti={'head-round':.45,'chin-jaw-drop-incr':.2,'head-age-incr':.25}),'senatore3':dict(sesso=1.,eta=.80,peso=.45,muscoli=.38,statura=.52,chioma='corti',stempia=.65,pelle='old_caucasian_male.mhmat',scuro=.60,bianchi=.72,barba=.0050,baffi=.0050,seme=34,tratti={'head-oval':.4,'head-age-incr':.6,'nose-hump-incr':.4})}
