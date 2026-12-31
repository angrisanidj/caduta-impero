# vero3d.py: terreno, erbacce, sassi e alberi veri per le vedute all'aperto (31 dicembre 2026, l'utente: «La qualita' mi sembra che lasci ancora a desiderare»)
# Chiamata da resa2.py con vero=1. Il colore del terreno non e' piu' quello del plastico, a zone lisce col bordo netto: e' una mappa calcolata qui (rumori a piu' scale, bordi frastagliati, erba secca e verde, terra battuta, ghiaia), dalla stessa mappa vengono i ciuffi, i sassi e la rugosita'.
# Gli alberi arrivano dal modello come posti (specie,x,y,z,altezza); qui nascono con tronco, rami e foglie, quattro forme per specie. Numeri a caso propri: non spostano nient'altro.
import bpy, math, numpy as np
def onde(N,lmin,lmax,seme,passo,beta=1.0):
    """ rumore a frequenze comprese fra due lunghezze d'onda in metri, fra 0 e 1 con distribuzione piana """
    r=np.random.default_rng(seme); F=np.fft.rfft2(r.standard_normal((N,N)).astype(np.float32)); fy=np.fft.fftfreq(N,passo)[:,None]; fx=np.fft.rfftfreq(N,passo)[None]; f=np.sqrt(fx*fx+fy*fy); f[0,0]=1; A=f**(-beta); A*=1/(1+np.exp(-(f*lmax-1)*6)); A*=1/(1+np.exp((f*lmin-1)*6)); A[0,0]=0; F*=A; z=np.fft.irfft2(F,s=(N,N)).astype(np.float32); z/=z.std()+1e-9; t=1/(1+.2316419*np.abs(z)*1.0); return (.5*(1+np.tanh(z*.85))).astype(np.float32)
def liscio(x,a,b): q=np.clip((x-a)/(b-a),0,1); return q*q*(3-2*q)
def prendi(M,ix,iy): return M[np.clip(iy,0,M.shape[0]-1),np.clip(ix,0,M.shape[1]-1)]
def sfoca(a,k):
    for ax in (0,1):
        c=np.cumsum(np.concatenate([np.repeat(np.take(a,[0],ax),k+1,ax),a,np.repeat(np.take(a,[-1],ax),k,ax)],ax),ax,dtype=np.float64); n=a.shape[ax]; a=((np.take(c,np.arange(2*k+1,2*k+1+n),ax)-np.take(c,np.arange(0,n),ax))/(2*k+1)).astype(np.float32)
    return a
def campiona(p,a,n,r):
    k=r.choice(len(p),n,p=a/a.sum()); u=np.sqrt(r.random(n,np.float32))[:,None]; v=r.random(n,np.float32)[:,None]; return k,(p[k,0]*(1-u)+p[k,1]*u*(1-v)+p[k,2]*u*v)
class Suolo:
    def __init__(S,p,cc,area,altri,aaltri,vede,dice,N=3072,secco=.55,scala=1.):
        r=np.random.default_rng(71); m=vede(p.mean(1),.62,.62)|(area>400); p,cc,area=p[m],cc[m],area[m]; k,q=campiona(p,area,900000,r); v=vede(q,.56,.58); q=q[v]
        lo=np.percentile(q[:,:2],.3,0)-6; hi=np.percentile(q[:,:2],99.7,0)+6; S.L=float((hi-lo).max()); S.o=(lo+hi)/2-S.L/2; S.N=N; S.pa=S.L/N; G=1024; g=S.L/G; dice('mappa del terreno',round(S.L),'m, passo',round(S.pa,3))
        dens=int(min(9e6,3.2*G*G*max(1.,area.sum()/S.L**2))); col=np.zeros((G*G,3),np.float32); zz=np.full(G*G,-1e9,np.float32)
        for _ in range(max(1,dens//1500000)):
            k,q=campiona(p,area,1500000,r); i=((q[:,:2]-S.o)/g).astype(int); ok=((i>=0)&(i<G)).all(1); i=i[ok]; k=k[ok]; z=q[ok,2]; c=i[:,1]*G+i[:,0]; o=np.argsort(z,kind='stable'); c,k,z=c[o],k[o],z[o]; su=z>=zz[c]-.02; c,k,z=c[su],k[su],z[su]; col[c]=cc[k]; zz[c]=z      # vince il pezzo piu' alto: le strade stanno sopra il prato
        col=col.reshape(G,G,3); pieno=(zz>-1e8).reshape(G,G); fo=pieno.astype(np.float32); co=col*fo[...,None]
        for s in (1,3,9,27,81,200):
            vu=~pieno
            if not vu.any(): break
            w=sfoca(fo,s); cs=np.stack([sfoca(co[...,j],s) for j in range(3)],-1); b=vu&(w>.02); col[b]=(cs/np.maximum(w,1e-6)[...,None])[b]; pieno|=b
        occ=np.zeros(G*G,bool)
        if len(altri):
            k,q=campiona(altri,aaltri,3000000,r); i=((q[:,:2]-S.o)/g).astype(int); ok=((i>=0)&(i<G)).all(1); i=i[ok]; q=q[ok]; c=i[:,1]*G+i[:,0]; z=q[:,2]-np.where(zz[c]>-1e8,zz[c],0); occ[c[(z<2.6)&(z>-.6)]]=True
        S.occ=sfoca(occ.reshape(G,G).astype(np.float32),1)>.05; S.zz=zz.reshape(G,G); S.G=G; S.g=g
        x=(np.arange(N,dtype=np.float32)+.5)*S.pa; X,Y=np.meshgrid(x,x); e=scala
        n1=onde(N,18*e,140*e,1,S.pa); n2=onde(N,3.5*e,22*e,2,S.pa); n3=onde(N,.6,4.5,3,S.pa); n4=onde(N,max(.12,2*S.pa),.9,4,S.pa,.4); w1=onde(N,2.,14,5,S.pa)-.5; w2=onde(N,2.,14,6,S.pa)-.5; w3=onde(N,.5,2.4,7,S.pa)-.5
        am=min(3.2,S.L/140); ix=((X+(w1*1.0+w3*.35)*am*2)/g).astype(np.int32); iy=((Y+(w2*1.0+n3*.35-.17)*am*2)/g).astype(np.int32); M=prendi(col,ix,iy); del X,Y,ix,iy      # i bordi del plastico diventano frastagliati
        lu=M.mean(-1); ve=M[...,1]/np.maximum(M[...,0],1e-4); gr=liscio(ve,.88,1.12); br=(ve<.80)&(lu<.24)      # verde del modello; bruno: orti e campi arati
        f=gr*1.0+.95*(n2-.5)+.55*(n1-.5)+.42*(n3-.5)+.20*(n4-.5); S.er=liscio(f,.40,.66)*np.where(br,.25,1.); er=S.er[...,None]
        q=np.clip(secco+.9*(n1-.5)+.8*(n2-.5)+.4*(n3-.5),0,1)[...,None]; sec=np.array([.265,.212,.108],np.float32); ver=np.array([.098,.118,.040],np.float32); scu=np.array([.046,.060,.022],np.float32)
        E=ver*(1-q)+sec*q; k=liscio(n3*.6+n4*.4,.52,.80)[...,None]*.65; E=E*(1-k)+scu*k; E*=(.72+.56*n4)[...,None]
        ba=M*.60+lu[...,None]*np.array([.42,.355,.275],np.float32); T_=ba*np.array([.92,.88,.80],np.float32); T_*=(.66+.42*n2+.18*(n1-.5)+.34*(n3-.5))[...,None]; um=liscio(n2*.5+n3*.5,.58,.82)[...,None]*.45; T_=T_*(1-um)+T_*np.array([.62,.56,.50],np.float32)*um; gh=liscio(n4,.80,.93)[...,None]*.40; T_=T_*(1-gh)+(T_*.4+np.array([.27,.25,.21],np.float32))*gh; bu=liscio(1-n4,.82,.95)[...,None]*.4; T_*=1-bu*.6
        C=np.clip(T_*(1-er)+E*er,.004,.62); S.n2=n2; S.n3=n3
        S.h=(.34*n2+.30*n3*(.5+.5*S.er)+.15*n4+.16*S.er*(.4+n3)).astype(np.float32); S.C=C.astype(np.float32)
    def uv(S,q): i=((q[:,:2]-S.o)/S.pa).astype(int); ok=((i>=0)&(i<S.N)).all(1); return np.clip(i,0,S.N-1),ok
    def libero(S,q): i=np.clip(((q[:,:2]-S.o)/S.g).astype(int),0,S.G-1); return ~S.occ[i[:,1],i[:,0]]
    def immagini(S):
        ims=[]
        for nome,A in (('terreno',S.C),('terreno-h',np.repeat(S.h[...,None],3,2))):
            im=bpy.data.images.new(nome,S.N,S.N,alpha=False,float_buffer=True); im.colorspace_settings.name='Non-Color'; b=np.ones((S.N,S.N,4),np.float32); b[...,:3]=A; im.pixels.foreach_set(b.ravel()); im.update(); im.pack(); ims.append(im)
        return ims
    def materia(S,nodo,forza=1.):
        m=bpy.data.materials.new('terreno vero'); m.use_nodes=True; nt=m.node_tree; b=nt.nodes['Principled BSDF']; po=nodo(nt,'ShaderNodeNewGeometry').outputs['Position']; mp=nodo(nt,'ShaderNodeMapping',ing={'Vector':po}); mp.inputs['Scale'].default_value=(1/S.L,1/S.L,0); mp.inputs['Location'].default_value=(-S.o[0]/S.L,-S.o[1]/S.L,0); a,h=S.immagini()
        ta=nodo(nt,'ShaderNodeTexImage',ing={'Vector':mp.outputs[0]},extension='MIRROR',interpolation='Cubic'); ta.image=a; th=nodo(nt,'ShaderNodeTexImage',ing={'Vector':mp.outputs[0]},extension='MIRROR',interpolation='Cubic'); th.image=h
        nt.links.new(ta.outputs[0],b.inputs['Base Color']); b.inputs['Roughness'].default_value=.96; b.inputs['Specular IOR Level'].default_value=.18; bu=nodo(nt,'ShaderNodeBump',ing={'Distance':.55*forza,'Strength':1.,'Height':th.outputs[0]}); nt.links.new(bu.outputs[0],b.inputs['Normal']); return m
# ---- cose sparse
def istanze(nome,ogg,P,s,r,sc):
    """ ogni punto un quadratino che porta la sua copia: posizione, giro a caso, misura """
    m=len(P)
    if not m: return
    a=r.random(m)*6.283; X=np.stack([np.cos(a),np.sin(a),np.zeros(m)],1); Y=np.stack([-np.sin(a),np.cos(a),np.zeros(m)],1); l=(np.asarray(s)/2)[:,None]; q=np.stack([P-X*l-Y*l,P+X*l-Y*l,P+X*l+Y*l,P-X*l+Y*l],1).reshape(-1,3).astype(np.float32); me=bpy.data.meshes.new(nome); me.vertices.add(m*4); me.vertices.foreach_set('co',q.ravel()); me.loops.add(m*4); me.loops.foreach_set('vertex_index',np.arange(m*4,dtype=np.int32)); me.polygons.add(m); me.polygons.foreach_set('loop_start',np.arange(0,m*4,4,dtype=np.int32)); me.polygons.foreach_set('loop_total',np.full(m,4,np.int32)); me.update(calc_edges=True); pa=bpy.data.objects.new(nome,me); sc.objects.link(pa); sc.objects.link(ogg); ogg.parent=pa; pa.instance_type='FACES'; pa.use_instance_faces_scale=True; pa.instance_faces_scale=1.; pa.show_instancer_for_render=False
def maglia(nome,V,F,C,mat,mi=None):
    k=F.shape[1]; me=bpy.data.meshes.new(nome); me.vertices.add(len(V)); me.vertices.foreach_set('co',np.asarray(V,np.float32).ravel()); me.loops.add(len(F)*k); me.loops.foreach_set('vertex_index',np.asarray(F,np.int32).ravel()); me.polygons.add(len(F)); me.polygons.foreach_set('loop_start',np.arange(0,len(F)*k,k,dtype=np.int32)); me.polygons.foreach_set('loop_total',np.full(len(F),k,np.int32)); a=me.color_attributes.new('Col','FLOAT_COLOR','POINT'); c=np.ones((len(V),4),np.float32); c[:,:3]=C; a.data.foreach_set('color',c.ravel())
    for m in (mat if isinstance(mat,list) else [mat]): me.materials.append(m)
    if mi is not None: me.polygons.foreach_set('material_index',np.asarray(mi,np.int32)); me.polygons.foreach_set('use_smooth',np.asarray(mi)==1)
    me.update(calc_edges=True); return bpy.data.objects.new(nome,me)
def m_foglia(nodo,nome,tr=.36,lucido=.12):
    m=bpy.data.materials.new(nome); m.use_nodes=True; nt=m.node_tree; nt.nodes.clear(); us=nodo(nt,'ShaderNodeOutputMaterial'); co=nodo(nt,'ShaderNodeVertexColor',layer_name='Col').outputs[0]; ra=nodo(nt,'ShaderNodeObjectInfo').outputs['Random']; hs=nodo(nt,'ShaderNodeHueSaturation',ing={'Color':co,'Hue':nodo(nt,'ShaderNodeMapRange',ing={0:ra,3:.482,4:.515}).outputs[0],'Value':nodo(nt,'ShaderNodeMapRange',ing={0:ra,3:.78,4:1.24}).outputs[0]}).outputs[0]
    d=nodo(nt,'ShaderNodeBsdfDiffuse',ing={0:hs}); t=nodo(nt,'ShaderNodeBsdfTranslucent',ing={0:nodo(nt,'ShaderNodeVectorMath',operation='MULTIPLY',ing={0:hs,1:(1.25,1.35,.7)}).outputs[0]}); a=nodo(nt,'ShaderNodeMixShader',ing={0:tr,1:d.outputs[0],2:t.outputs[0]}); g=nodo(nt,'ShaderNodeBsdfGlossy',ing={0:(.9,.95,1,1),1:.42}); b=nodo(nt,'ShaderNodeMixShader',ing={0:nodo(nt,'ShaderNodeMath',operation='MULTIPLY',ing={0:nodo(nt,'ShaderNodeFresnel',ing={0:1.4}).outputs[0],1:lucido*2}).outputs[0],1:a.outputs[0],2:g.outputs[0]}); nt.links.new(b.outputs[0],us.inputs[0]); return m
def m_legno(nodo):
    m=bpy.data.materials.new('corteccia'); m.use_nodes=True; nt=m.node_tree; b=nt.nodes['Principled BSDF']; co=nodo(nt,'ShaderNodeVertexColor',layer_name='Col').outputs[0]; nt.links.new(co,b.inputs['Base Color']); b.inputs['Roughness'].default_value=.95; return m
def tubo(A,B,r0,r1,n=6):
    A,B=np.asarray(A,float),np.asarray(B,float); d=B-A; d/=np.linalg.norm(d)+1e-9; u=np.cross(d,[.3,.1,1.] if abs(d[2])<.9 else [1,.2,0]); u/=np.linalg.norm(u); w=np.cross(d,u); a=np.arange(n)*2*math.pi/n; q=np.cos(a)[:,None]*u+np.sin(a)[:,None]*w; V=np.concatenate([A+q*r0,B+q*r1]); i=np.arange(n); j=(i+1)%n; return V,np.stack([i,j,j+n,i+n],1)
SPECIE={      # verde scuro, verde, punta chiara (colori lineari); forma
 'leccio':((.032,.045,.016),(.080,.108,.037),(.165,.195,.070)),'olivo':((.085,.098,.058),(.190,.210,.130),(.320,.335,.230)),'pino':((.030,.045,.015),(.070,.100,.032),(.130,.165,.052)),'cipresso':((.018,.029,.012),(.040,.060,.023),(.072,.098,.037)),'abete':((.018,.030,.014),(.040,.062,.026),(.076,.104,.042)),'cespo':((.040,.043,.021),(.098,.102,.050),(.185,.176,.096))}
def pianta(che,r,nodo,mats,foglie):
    """ una pianta alta 1: lobi di foglie attorno ai rami """
    Vv=[];Ff=[];Cc=[];Mi=[]; o=0; leg=np.array([.115,.085,.058]) if che!='olivo' else np.array([.17,.145,.115]); LB=[]
    def ramo(a,b,r0,r1,n=6):
        nonlocal o
        v,f=tubo(a,b,r0,r1,n); Vv.append(v); Ff.append(f+o); Cc.append(np.tile(leg*r.uniform(.8,1.2),(len(v),1))); Mi.append(np.ones(len(f),int)); o+=len(v)
    pe=np.array([r.normal(0,.035),r.normal(0,.035),0])
    if che=='cipresso':
        ramo((0,0,-.02),(0,0,.3),.016,.010)
        for i in range(34): f=(i+.5)/34; ra=.082*math.sin(math.pi*min(1,.13+f*.9))**.7*(1-.30*f); a=r.random()*6.28; q=ra*r.uniform(.2,.75); LB.append((np.array([math.cos(a)*q,math.sin(a)*q,.05+.92*f]),np.array([ra*.62,ra*.62,.055]),.55))
    elif che=='abete':
        ramo((0,0,-.02),(0,0,.95),.018,.003)
        for i in range(60): f=(i+.5)/60; ra=.22*(1-f)**.85+.01; a=i*2.4+r.random(); q=ra*r.uniform(.45,1.); c=np.array([math.cos(a)*q,math.sin(a)*q,.10+.86*f-.05*q/.2]); LB.append((c,np.array([.055*(1.2-f),.055*(1.2-f),.018]),.3)); ramo((0,0,c[2]+.02),c,.004,.0015,4)
    elif che=='pino':
        top=np.array([0,0,.66])+pe*1.6; me=top*.5+np.array([r.normal(0,.012),r.normal(0,.012),0]); ramo((0,0,-.02),me,.024,.019,8); ramo(me,top,.019,.014,8); n=int(r.integers(13,18))
        for i in range(n): a=i*2.4+r.random()*.6; q=.33*math.sqrt((i+.6)/n)*r.uniform(.85,1.12); c=top+np.array([math.cos(a)*q,math.sin(a)*q,.20-.30*q**1.5*1.9+r.normal(0,.012)]); m=top+(c-top)*np.array([.5,.5,.40]); ramo(top,m,.0085,.006,5); ramo(m,c,.006,.002,4); LB.append((c+np.array([0,0,.012]),np.array([r.uniform(.085,.125),r.uniform(.085,.125),r.uniform(.036,.055)]),.75))
    elif che=='cespo':
        n=int(r.integers(9,14))
        for i in range(n): a=i*2.4+r.random(); q=.62*math.sqrt(i/n)*r.uniform(.8,1.2); s=r.uniform(.20,.34); c=np.array([math.cos(a)*q,math.sin(a)*q,s*.55+.38*(1-i/n)*r.random()]); LB.append((c,np.array([s,s,s*.85]),.5)); ramo((0,0,-.03),c,.016,.005,4)
    else:
        ol=che=='olivo'; tr=.24 if ol else .27; top=np.array([0,0,tr])+pe; ramo((0,0,-.02),top*.55,.050 if ol else .034,.036 if ol else .026,8); ramo(top*.55,top,.036 if ol else .026,.026 if ol else .020,8); n=int(r.integers(12,16)) if ol else int(r.integers(17,23)); R=.36 if ol else .355
        for i in range(n):
            a=i*2.4+r.random()*.7; e=math.asin(np.clip(-.25+1.22*(i+.5)/n,-1,1)); q=np.array([math.cos(a)*math.cos(e),math.sin(a)*math.cos(e),math.sin(e)])*np.array([R*.74,R*.74,.255])*r.uniform(.78,1.12); c=np.array([pe[0],pe[1],.62])+q; m=top+(c-top)*.5+np.array([0,0,.02]); ramo(top,m,.011,.007,5); ramo(m,c,.007,.002,4); s=r.uniform(.085,.145)*(1.05 if ol else 1.12); LB.append((c,np.array([s,s,s*.74]),.62 if not ol else .5))
    W=np.array([(b[0]*b[1]*b[2])**(2/3) for _,b,_ in LB]); W/=W.sum(); n=foglie; k=r.choice(len(LB),n,p=W); B=np.array([b for _,b,_ in LB])[k]; K=np.array([c for c,_,_ in LB])[k]; d=r.normal(0,1,(n,3)); d/=np.linalg.norm(d,axis=1)[:,None]; d[:,2]=np.where(d[:,2]<-.35,-d[:,2]*.6,d[:,2]); ra=r.random(n)**.42; on=1+.30*np.sin(d[:,0]*7+k*1.7)*np.sin(d[:,1]*6+k)+.18*np.sin(d[:,2]*11+k*2.3); P=K+d*B*(ra*on)[:,None]
    nz=P[:,2]; te=(d*np.array([.5,.5,1.]))[:,2]*.5+ra*.5; pal=[np.array(x) for x in SPECIE[che]]; u=np.clip(ra*.75+r.normal(0,.16,n)+.18*d[:,2],0,1)[:,None]; C=pal[0]*(1-u)**2+2*pal[1]*u*(1-u)*1.15+pal[2]*u**2; C*=r.uniform(.72,1.30,n)[:,None]; g=r.random(n)>.955; C[g]*=np.array([1.9,1.35,.8])
    nn=d+r.normal(0,.62,(n,3))+np.array([0,0,.35]); nn/=np.linalg.norm(nn,axis=1)[:,None]; ax=np.cross(nn,r.normal(0,1,(n,3))); ax/=np.linalg.norm(ax,axis=1)[:,None]; bx=np.cross(nn,ax); l=(PX[che][0]*r.uniform(.7,1.35,n))[:,None]; w=l*PX[che][1]; Q=np.stack([P-ax*l,P-bx*w+nn*l*.12,P+ax*l,P+bx*w+nn*l*.12],1).reshape(-1,3); F=np.arange(n*4).reshape(-1,4)+o; Vv.append(Q); Ff.append(F); Cc.append(np.repeat(C,4,0)); Mi.append(np.zeros(n,int)); return maglia('pianta '+che,np.concatenate(Vv),np.concatenate(Ff),np.concatenate(Cc),mats,np.concatenate(Mi))
PX={'leccio':(.0125,.52),'olivo':(.0125,.30),'pino':(.0125,.26),'cipresso':(.0085,.40),'abete':(.0115,.26),'cespo':(.020,.42)}      # mezza foglia (o ciuffetto) in parti dell'altezza, e quanto e' larga
def alberi(posti,nodo,vede,sc,dice,fitto=1.):
    r=np.random.default_rng(5); mats=[m_foglia(nodo,'foglia vera'),m_legno(nodo)]; D={}
    for q in posti: D.setdefault(q[0] if q[0] in SPECIE else 'leccio',[]).append((q[1],-q[3],q[2],q[4]))
    NF={'leccio':15000,'olivo':9000,'pino':15000,'cipresso':9000,'abete':9000,'cespo':6500}
    for che,L in D.items():
        A=np.array(L,float); A=A[vede(A[:,:3],.60,.66)]; dice('alberi',che,len(A))
        if not len(A): continue
        forme=4 if len(A)>3 else len(A)
        for v in range(forme):
            g=A[v::forme]; istanze(f'{che}{v}',pianta(che,r,nodo,mats,int(NF[che]*fitto)),g[:,:3],g[:,3]*r.uniform(.88,1.14,len(g)),r,sc)
def sassi(nodo,r,k):
    m=bpy.data.materials.new('sasso'); m.use_nodes=True; nt=m.node_tree; b=nt.nodes['Principled BSDF']; ra=nodo(nt,'ShaderNodeObjectInfo').outputs['Random']; cr=nt.nodes.new('ShaderNodeValToRGB'); e=cr.color_ramp.elements; e[0].color=(.20,.165,.125,1); e[1].color=(.42,.37,.30,1); x=e.new(.6); x.color=(.31,.27,.215,1); x=e.new(.86); x.color=(.27,.145,.095,1); nt.links.new(ra,cr.inputs[0]); nt.links.new(cr.outputs[0],b.inputs['Base Color']); b.inputs['Roughness'].default_value=.93; O_=[]
    import bmesh
    for i in range(k):
        bm=bmesh.new(); bmesh.ops.create_icosphere(bm,subdivisions=2,radius=.5); V=np.array([v.co[:] for v in bm.verts]); s=r.random(3)*9
        for _ in range(5): d=r.normal(0,1,3); d/=np.linalg.norm(d); h=V@d; V-=np.maximum(h-r.uniform(.26,.42),0)[:,None]*d      # facce spaccate
        V*=np.array([1,r.uniform(.6,.95),r.uniform(.42,.75)]); V[:,2]+=.08
        for v,q in zip(bm.verts,V): v.co=q
        me=bpy.data.meshes.new('sasso%d'%i); bm.to_mesh(me); bm.free(); me.materials.append(m); O_.append(bpy.data.objects.new('sasso%d'%i,me))
    return O_
def ciuffo(r,fili,alt,largo,col,mat,nome):
    a=r.random(fili)*6.283; q=r.random(fili)**.6*largo; x,y=q*np.cos(a),q*np.sin(a); b=a+r.normal(0,.8,fili); h=alt*r.uniform(.4,1.15,fili); cu=r.uniform(.2,.9,fili)*h; w=r.uniform(.006,.013,fili)*max(1,alt/.3); V=[];C=[]; dx,dy=-np.sin(b),np.cos(b); to=r.uniform(.62,1.35,fili)
    for f,l in ((0,1.),(.55,.8),(1.,.12)):
        px=x+np.cos(b)*cu*f*f; py=y+np.sin(b)*cu*f*f; pz=h*f*(1-.22*f); V+=[np.stack([px-dx*w*l,py-dy*w*l,pz],1),np.stack([px+dx*w*l,py+dy*w*l,pz],1)]; c=col*(to*(.5+.65*f))[:,None]; C+=[c,c]
    V=np.concatenate(V); C=np.concatenate(C); i=np.arange(fili); F=np.concatenate([np.stack([i+2*j*fili,i+(2*j+1)*fili,i+(2*j+3)*fili,i+(2*j+2)*fili],1) for j in range(2)]); return maglia(nome,V,F,C,mat)
def semina(S,p,area,vede,nodo,sc,dice,erba=.8,pietre=.10,alt=.34,limite=260000,cespi=.0,occhio=None):
    r=np.random.default_rng(23); n=int(min(area.sum()*max(erba,pietre)*2.2+20000,3500000)); k,q=campiona(p,area,n,r); q=q[vede(q,.54,.56)]; q=q[S.libero(q)]; i,ok=S.uv(q); q=q[ok]; i=i[ok]; er=S.er[i[:,1],i[:,0]]; n3=S.n3[i[:,1],i[:,0]]; dn=len(q)/max(1.,area.sum())/max(n/area.sum(),1e-9)
    vis=len(q)*area.sum()/n; u=r.random(len(q)); pe=np.clip(er*1.1-.05,0,1)*(.25+1.1*n3)+.035; g=u<pe*erba*vis/max(len(q),1); P=q[g]
    if len(P)>limite: P=P[r.permutation(len(P))[:limite]]
    e2=S.er[tuple(S.uv(P)[0].T[::-1])]; mat=m_foglia(nodo,'ciuffo',.30,.04); se=[np.array([.30,.235,.115]),np.array([.36,.30,.165]),np.array([.115,.130,.045]),np.array([.075,.092,.032]),np.array([.21,.185,.080])]; m=np.arange(len(P))%5
    for v in range(5): t=m==v; istanze('ciuffi%d'%v,ciuffo(r,26,alt*(.7+.18*v),alt*.62,se[v],mat,'ciuffo%d'%v),P[t],r.uniform(.55,1.5,t.sum()),r,sc)
    u=r.random(len(q)); ps=(1-er*.75)*(.15+1.3*np.clip(1-n3*1.3,0,1)); g=u<ps*pietre*vis/max(len(q),1); Z=q[g]; O_=sassi(nodo,r,5); mi=np.clip(np.exp(r.normal(-1.95,.62,len(Z))),.05,.85)
    for v,o in enumerate(O_): t=np.arange(len(Z))%5==v; istanze('sassi%d'%v,o,Z[t],mi[t],r,sc)
    dice('metri quadri in vista',round(vis),'ciuffi',len(P),'sassi',len(Z))
    if cespi:
        u=r.random(len(q)); g=(u<cespi*vis/max(len(q),1)*np.clip(er*1.5-.3,0,1)*np.clip(3*(S.n2[i[:,1],i[:,0]]-.5),0,1.5)); B=q[g]; mats=[m_foglia(nodo,'cespo'),m_legno(nodo)]
        for v in range(4): t=np.arange(len(B))%4==v; istanze('macchia%d'%v,pianta('cespo',r,nodo,mats,4200),B[t],np.clip(np.exp(r.normal(-.35,.45,t.sum())),.25,1.8),r,sc)
        dice('cespugli di macchia',len(B))
