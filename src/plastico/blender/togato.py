# toga modellata sul corpo gia' in posa: piani inclinati dalla spalla sinistra al fianco destro, involucro convesso del corpo, panno che pende da braccio e spalla, pieghe. Niente simulazione: quella del cono si accartocciava (riga dei tentativi in STATO.md)
import bpy, bmesh, math, umano, vesti
import numpy as np
from mathutils import Vector, Matrix
def _hull(P):      # catena monotona: punti (k,2) -> vertici in senso antiorario
    P=P[np.lexsort((P[:,1],P[:,0]))]; 
    def mezza(Q):
        L=[]
        for p in Q:
            while len(L)>1 and (L[-1][0]-L[-2][0])*(p[1]-L[-2][1])-(L[-1][1]-L[-2][1])*(p[0]-L[-2][0])<=1e-9: L.pop()
            L.append(p)
        return L
    a,b=mezza(P),mezza(P[::-1]); return np.array(a[:-1]+b[:-1])
def _sm(a,b,x): t=np.clip((x-a)/(b-a),0,1); return t*t*(3-2*t)
def _onde(seme,t,s,ft,fs):      # rumore liscio e periodico in t
    g=np.random.default_rng(seme); v=0*t
    for k in range(7): a=int(g.integers(1,ft+1)); v=v+np.sin(a*t+g.uniform(0,6.28)+g.uniform(-fs,fs)*s*6.28)*g.uniform(.5,1.)
    return v/3.2
def _piega(f): x=np.abs(np.sin(f*math.pi)); return x**1.25      # creste larghe, solchi stretti
def _punti(o,agg):
    e=o.evaluated_get(agg); m=e.to_mesh(); a=np.empty(len(m.vertices)*3); m.vertices.foreach_get('co',a); M=np.array(e.matrix_world); e.to_mesh_clear(); a=a.reshape(-1,3); return a@M[:3,:3].T+M[:3,3]
def drappo(b,r,tunica,mat,orlo=.12,passo=.012,seme=3,pende=.36,fondo=.052,alto=.017,nome='toga'):
    agg=vesti._agg(); cu=next(x for x in bpy.data.objects if x.name.startswith(b.name+'.urto')) if any(x.name.startswith(b.name+'.urto') for x in bpy.data.objects) else None
    c=np.array([tuple(p) for p in umano._co(b)]); co=np.array(sorted(umano._in(b,'body'))); src=cu or b; mk=[(m,m.show_viewport) for m in src.modifiers if m.type in('MASK','SUBSURF','PARTICLE_SYSTEM')]; [setattr(m,'show_viewport',False) for m,_ in mk]; agg=vesti._agg(); P=_punti(src,agg); [setattr(m,'show_viewport',v) for m,v in mk]
    J=vesti.ossa(b); nz=J['neck_01'][0].z; sx=J['upperarm_r'][0].x; assert len(P)==len(c),(len(P),len(c)); via=set()
    for g in ('hand_l','hand_r','index_01_l','middle_01_l','ring_01_l','pinky_01_l','thumb_01_l','thumb_02_l','index_02_l','middle_02_l','ring_02_l','pinky_02_l','index_03_l','middle_03_l','ring_03_l','pinky_03_l','thumb_03_l','head','upperarm_r','lowerarm_r'): via|=umano._in(b,g,.4)
    ok=np.array([i for i in co if i not in via and c[i][2]<nz+.03 and not (c[i][0]<sx-.045 and c[i][2]>.85)]); C=P[ok]; rip=c[ok]
    tm=tunica.data; T=_punti(tunica,agg) if not tunica.modifiers else np.array([tuple(tunica.matrix_world@v.co) for v in tm.vertices]); ra=np.empty(len(tm.vertices)*3); tm.attributes['riposo'].data.foreach_get('vector',ra); ra=ra.reshape(-1,3); T=T[(ra[:,0]>sx-.03)&(ra[:,0]<J['hand_l'][0].x-.03)&(ra[:,2]<nz)]
    tr=C[(rip[:,2]>1.0)&(np.abs(rip[:,0])<.17)]; S_=r.matrix_world@r.pose.bones['upperarm_r'].head; xl=.082; zl=tr[np.abs(tr[:,0]-xl)<.016][:,2].max()+.006; xr=S_.x+.005; zr=S_.z-.115; k=(zl-zr)/(xl-xr); z0=lambda x: zr+(x-xr)*k      # piano alto: base del collo a sinistra, sotto l'ascella destra
    Q=np.vstack([C,T]); cx=float(tr[:,0].mean())-.01; cy=float(tr[:,1].mean()); s=(z0(Q[:,0])-Q[:,2])/(z0(Q[:,0])-orlo); m=int((z0(0)-orlo)/passo); n=int(2*math.pi*.30/passo); n+=n%2; t=np.arange(n)*2*math.pi/n; U=np.stack([np.cos(t),np.sin(t)],1); H=np.zeros((m+1,n)); ult=None
    for h in range(m+1):
        f=h/m; w=1.6/m; q=Q[np.abs(s-f)<w][:,:2]-(cx,cy)
        if len(q)>8:
            V=_hull(q); E=np.roll(V,-1,0)-V; N=np.stack([E[:,1],-E[:,0]],1); N/=np.linalg.norm(N,axis=1)[:,None]+1e-12; D=(V*N).sum(1)+.013; dn=U@N.T; rr=np.where(dn>1e-4,np.maximum(D,.02)[None]/np.maximum(dn,1e-4),9.).min(1); ult=rr
        H[h]=ult
    R=H.copy(); dz=(z0(cx+R*np.cos(t)[None])-orlo)/m
    for h in range(1,m+1): R[h]=np.maximum(H[h],R[h-1]-dz[h]*pende)
    for _ in range(3): X=(np.roll(R,1,1)+R*2+np.roll(R,-1,1))/4; X[1:-1]=(X[:-2]+2*X[1:-1]+X[2:])/4; R=np.maximum(X,H-.004)
    lento=np.clip((R-H)/.10,0,1); f=np.linspace(0,1,m+1)[:,None]; tt=np.broadcast_to(t[None],R.shape); ff=np.broadcast_to(f,R.shape)
    o1=_onde(seme,tt,ff,3,.5); o2=_onde(seme+1,tt,ff,5,.8); o3=_onde(seme+2,tt,ff,4,.6)
    die=_sm(-.05,.40,np.sin(tt)); caso=np.random.default_rng(seme+90); va=caso.uniform(.12,1.,97); forza=lambda p,k: va[np.floor(p).astype(int)%k]      # la schiena (31 dicembre 2026): prima quindici coste tutte uguali, a conchiglia
    A=_piega(ff*15+o1*1.5+1.1*np.cos(tt-.3)+.5*np.sin(2*tt))*(1-_sm(.30,.62,ff))*(.75+.35*o2)*alto*1.5      # in alto: pieghe lungo l'orlo, dalla spalla al fianco
    lun=2*math.pi*np.maximum(R,.18)/.105; Bf=_piega(tt/(2*math.pi)*15+o1*1.1+(1-ff)*2.4*np.sin(tt+.9))*_sm(.22,.75,ff)*(.70+.45*o3)*fondo*(.55+.6*lento)      # in basso: pieghe che cadono
    L_=np.minimum(tt,2*math.pi-tt)*.20+.05; V_=ff*(z0(0)-orlo)+.02; ra_=np.hypot(L_,V_); ph=np.arctan2(V_,L_)/(math.pi/2)*8+o1*.9+o2*.35; p2=ph*2.3+o2*1.4+.4      # a ventaglio dalla spalla sinistra: dritte sotto la spalla, oblique verso il fianco destro, ognuna col suo spessore
    As=(_piega(ph)*forza(ph,97)+.32*_piega(p2)*forza(p2+31,97))*_sm(.06,.42,ra_)*(1-_sm(.60,.95,ff))*(.80+.25*o3)*alto*1.75; A=np.maximum(A,0)*(1-die)+np.maximum(As,0)*die
    pb=tt/(2*math.pi)*15+o1*1.1+(1-ff)*2.4*np.sin(tt+.9); Bs=_piega(pb)*forza(pb,15)*_sm(.42,.90,ff)*(.70+.45*o3)*fondo*(.45+.5*lento); Bf=np.maximum(Bf,0)*(1-die)+np.maximum(Bs,0)*die
    ga=np.exp(-((ff-.36-.10*np.cos(tt+.9))/.10)**2)*np.clip(-np.sin(tt),0,1)*.028      # il seno: il lembo che gonfia davanti
    fo=np.maximum(A,0)+np.maximum(Bf,0)+ga; fo[0]*=.3; R=R+fo; X=cx+R*np.cos(tt); Y=cy+R*np.sin(tt); xb=cx+(R-fo*.7)*np.cos(tt); Z=z0(xb)*(1-ff)+(orlo+.012*np.sin(3*tt+1)+.35*np.maximum(Bf,0))*ff
    me=bpy.data.meshes.new(nome); F=[(h*n+i,h*n+(i+1)%n,(h+1)*n+(i+1)%n,(h+1)*n+i) for h in range(m) for i in range(n)]; me.from_pydata([tuple(p) for p in np.stack([X,Y,Z],-1).reshape(-1,3)],[],F); me.validate(); o=bpy.data.objects.new(nome,me); bpy.context.scene.collection.objects.link(o); vesti._riposo(o); me.shade_smooth(); me.materials.append(mat); o['giro']=n
    bm=bmesh.new(); bm.from_mesh(me); bmesh.ops.recalc_face_normals(bm,faces=bm.faces); bm.to_mesh(me); bm.free(); q=o.modifiers.new('spes','SOLIDIFY'); q.thickness=.004; q.offset=1; q=o.modifiers.new('sud','SUBSURF'); q.levels=q.render_levels=1; print('   toga modellata',m,n,'orlo alto %.2f %.2f'%(zl,zr),flush=True); return o
