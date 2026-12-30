# Posa dello scheletro (game_engine): si lavora nello spazio dello scheletro, col corpo che guarda verso -Y; la destra della persona e' -X.
import bpy, math
from mathutils import Vector, Matrix, Quaternion
def _agg(): bpy.context.view_layer.update()
def _gira(r,osso,q):      # rotazione q (spazio dello scheletro) attorno alla testa dell'osso
    p=r.pose.bones[osso]; M=p.matrix.copy(); t=M.translation.copy(); p.matrix=Matrix.Translation(t)@q.to_matrix().to_4x4()@Matrix.Translation(-t)@M; _agg()
def mira(r,osso,verso):
    p=r.pose.bones[osso]; _gira(r,osso,(p.tail-p.head).normalized().rotation_difference(Vector(verso).normalized()))
def piega(r,osso,asse,gradi): _gira(r,osso,Quaternion(Vector(asse),math.radians(gradi)))
def ik(r,a,b,c,bersaglio,polo):      # due ossa: a (spalla o anca), b (gomito o ginocchio); c = osso che parte dal bersaglio
    B=r.pose.bones; S=B[a].head.copy(); T=Vector(bersaglio); l1=(B[b].head-B[a].head).length; l2=(B[c].head-B[b].head).length; d=T-S; L=min(d.length,(l1+l2)*.999); u=d.normalized(); k=(l1*l1-l2*l2+L*L)/(2*L); h=math.sqrt(max(0,l1*l1-k*k)); p=Vector(polo); p=(p-u*p.dot(u)).normalized(); E=S+u*k+p*h; mira(r,a,E-S); mira(r,b,S+u*L-B[b].head); return E
def _mano(r,l):
    B=r.pose.bones; d=(B['middle_01_'+l].head-B['hand_'+l].head).normalized(); tr=(B['index_01_'+l].head-B['pinky_01_'+l].head); tr=(tr-d*tr.dot(d)).normalized(); n=tr.cross(d) if l=='r' else d.cross(tr); return d,tr,n      # n = verso del palmo
def mano(r,l,verso,palmo):      # dita verso 'verso', palmo rivolto a 'palmo'
    d,tr,n=_mano(r,l); v=Vector(verso).normalized(); q=Vector(palmo); q=(q-v*q.dot(v)).normalized(); A=Matrix((d,n,d.cross(n))).transposed(); C=Matrix((v,q,v.cross(q))).transposed(); _gira(r,'hand_'+l,(C@A.transposed()).to_quaternion())
def dita(r,l,gradi,pollice=20,apre=0):      # gradi: uno o quattro valori (indice, medio, anulare, mignolo), piega per falange
    if not isinstance(gradi,(list,tuple)): gradi=[gradi]*4
    for f,g in zip(('index','middle','ring','pinky'),gradi):
        for i,k in ((1,1.),(2,1.15),(3,.7)):
            d,tr,n=_mano(r,l); o=f'{f}_0{i}_{l}'; p=r.pose.bones[o]; v=(p.tail-p.head).normalized(); ax=v.cross(n); ax=ax if ax.length>.05 else tr; _gira(r,o,Quaternion(ax.normalized(),math.radians(g*k)))
    for i,k in ((1,.6),(2,.8),(3,.8)):
        d,tr,n=_mano(r,l); o=f'thumb_0{i}_{l}'; p=r.pose.bones[o]; v=(p.tail-p.head).normalized(); m=(n*.8-tr*.6).normalized(); ax=v.cross(m); 
        if ax.length>.05: _gira(r,o,Quaternion(ax.normalized(),math.radians(pollice*k)))
def bacino(r,z=None,avanti=0.,inclina=0.):
    p=r.pose.bones['pelvis']; M=p.matrix.copy(); 
    if z is not None: M.translation=Vector((M.translation.x,M.translation.y-avanti,z)); p.matrix=M; _agg()
    if inclina: piega(r,'pelvis',(1,0,0),inclina)
def busto(r,avanti=0.,lato=0.,torce=0.):      # gradi, divisi sulle tre vertebre; avanti = verso -Y
    for o in ('spine_01','spine_02','spine_03'):
        if avanti: piega(r,o,(1,0,0),avanti/3)
        if lato: piega(r,o,(0,1,0),lato/3)
        if torce: piega(r,o,(0,0,1),torce/3)
def capo(r,giu=0.,gira=0.,lato=0.):
    for o,k in (('neck_01',.45),('head',.55)):
        if giu: piega(r,o,(1,0,0),giu*k)
        if gira: piega(r,o,(0,0,1),gira*k)
        if lato: piega(r,o,(0,1,0),lato*k)
def chiavi(r,f0=1,f1=40):      # dal riposo alla posa, per la simulazione delle stoffe
    fine={p.name:(p.location.copy(),p.matrix_basis.to_quaternion()) for p in r.pose.bones}
    for p in r.pose.bones:
        p.rotation_mode='QUATERNION'; p.location=(0,0,0); p.rotation_quaternion=(1,0,0,0); p.keyframe_insert('location',frame=f0); p.keyframe_insert('rotation_quaternion',frame=f0)
        l,q=fine[p.name]; q=q if q.w>=0 else -q; p.location=l; p.rotation_quaternion=q; p.keyframe_insert('location',frame=f1); p.keyframe_insert('rotation_quaternion',frame=f1)
    _agg()
def seduto_scrive(r,sedile=.49,tavola=.86,foglio=(.0,.45),lean=11):      # foglio = (x, avanti) in coordinate del corpo
    B=r.pose.bones; an=B['thigh_l'].head; dz=B['pelvis'].head.z-an.z; bacino(r,sedile+.095+dz,0,2); busto(r,lean); capo(r,17)
    for l,s in (('l',1),('r',-1)):
        H=B['thigh_'+l].head.copy(); ik(r,'thigh_'+l,'calf_'+l,'foot_'+l,(s*(.13 if l=='l' else .15),H.y-(.36 if l=='l' else .44),.085),(s*.10,-1,.55)); mira(r,'foot_'+l,(s*.12,-1,-.42)); mira(r,'ball_'+l,(s*.12,-1,-.02))
    x,a=foglio; ik(r,'upperarm_r','lowerarm_r','hand_r',(x-.10,-a+.09,tavola+.045),(-.75,.35,-.5)); mano(r,'r',(.42,-.85,-.18),(.55,.05,-.85)); dita(r,'r',[26,34,42,46],38)
    ik(r,'upperarm_l','lowerarm_l','hand_l',(x+.17,-a+.12,tavola+.028),(.85,.25,-.45)); mano(r,'l',(-.55,-.8,-.03),(0,0,-1)); dita(r,'l',[7,6,7,9],8)
def in_piedi(r,peso=0.,braccia=None):
    for l,s in (('l',1),('r',-1)): ik(r,'thigh_'+l,'calf_'+l,'foot_'+l,r.pose.bones['foot_'+l].head+Vector((s*(-.02),-.03 if l=='l' else .04,0)),(s*.1,-1,0)); mira(r,'foot_'+l,(s*.22,-1,-.55))

def braccio(r,l,dove,polo,verso,palmo,g=(10,10,12,14),pollice=15):      # mano in un punto: dove = polso; polo = parte verso cui va il gomito
    ik(r,'upperarm_'+l,'lowerarm_'+l,'hand_'+l,dove,polo); mano(r,l,verso,palmo); dita(r,l,list(g),pollice)
def giu(r,l,avanti=.02,fuori=.05):      # braccio lungo il fianco
    s=1 if l=='l' else -1; S=r.pose.bones['upperarm_'+l].head; braccio(r,l,(S.x+s*fuori,S.y-avanti,S.z-.505),(s*.35,1,0),(s*.04,-.12,-1),(-s,-.15,0),(16,20,24,28),18)

def seduto(r,sedile=.42,largo=.13):      # seduto dritto, mani libere
    B=r.pose.bones; dz=B['pelvis'].head.z-B['thigh_l'].head.z; bacino(r,sedile+.085+dz,0,0); busto(r,2)
    for l,s in (('l',1),('r',-1)): H=B['thigh_'+l].head.copy(); lu=(B['calf_'+l].head-H).length; ik(r,'thigh_'+l,'calf_'+l,'foot_'+l,(s*largo,H.y-lu*(.98 if l=='l' else .90),.085),(s*.12,-1,.6)); mira(r,'foot_'+l,(s*.16,-1,-.42)); mira(r,'ball_'+l,(s*.16,-1,-.02))
