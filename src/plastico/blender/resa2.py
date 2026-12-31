# Resa in Blender (Cycles) delle tavole del plastico: la geometria e la vista vengono da esporta.mjs, qui nascono tegole vere, foglie, superfici fotografiche (Poly Haven, CC0) e luce.
# blender --background --factory-startup --python resa.py -- <geo.json> <geo.bin> <uscita.png> scala=.5 campioni=48 filo=9 luce=giorno|fuoco
import bpy, sys, json, math, time, os
import numpy as np
from mathutils import Matrix, Vector
A=sys.argv[sys.argv.index('--')+1:]; J=json.load(open(A[0])); OUT=A[2]; O=dict(q.split('=') for q in A[3:]); T0=time.time()
SUP='C:/Progetti/caduta-impero/src/prove/strumenti-3d/superfici/'
def dice(*a): print('RESA %5.1fs'%(time.time()-T0),*a,flush=True)
Z=np.load(A[1]); D=Z['base']; ro_=np.isfinite(D[:,:3]).reshape(-1,9).all(1); D=D[np.repeat(ro_,3)]; nr_=~np.isfinite(D[:,3:6]).all(1)      # il terreno del Colosseo ha punti senza quota oltre il bordo della tabella: via, e le normali mancanti guardano in su
D[nr_,3:6]=(0,1,0)
pg_=D[:,:3].reshape(-1,3,3); gg_=np.cross(pg_[:,1]-pg_[:,0],pg_[:,2]-pg_[:,0]); rv_=np.where((gg_*D[:,3:6].reshape(-1,3,3).sum(1)).sum(1)<-1e-4*np.linalg.norm(gg_,axis=1))[0]      # triangoli girati al contrario rispetto alla loro normale: uscivano neri (i dischi d'asfalto degli incroci)
D[rv_*3+1],D[rv_*3+2]=D[rv_*3+2].copy(),D[rv_*3+1].copy()
for q in [q.split(':') for q in O.get('tipi','').split(';') if q]: D[np.rint(D[:,9])==float(q[0]),9]=float(q[1])      # tipi=10:5  (nel Colosseo il 10 e' l'acqua dell'arena)
tb_=np.rint(D[:,9]).astype(int).reshape(-1,3)[:,0]; su_=~((D[:,1].reshape(-1,3).max(1)<.06)&(D[:,4].reshape(-1,3).max(1)<-.98)&np.isin(tb_,[1,2,7,10,0])); D=D[np.repeat(su_,3)];      # le facce che guardano in giu' a terra non si vedono mai e, sotto le porte, coincidono con le soglie: riga nera
rng=np.random.default_rng(5)
# facce sovrapposte sullo stesso piano (pavimento su pavimento, cima di muro su cima di muro): in Cycles diventano nere. Come nella pagina vince quella disegnata dopo: la si alza di quasi un millimetro lungo la sua normale
def stacca(D):
    p=D[:,:3].reshape(-1,3,3).astype(np.float64); n=np.cross(p[:,1]-p[:,0],p[:,2]-p[:,0]); ar=np.linalg.norm(n,axis=1); ok=ar>.0004; n=n/np.maximum(ar,1e-12)[:,None]; sg=np.where(np.abs(n[:,1])>.5,np.sign(n[:,1]),np.where(np.abs(n[:,0])>.5,np.sign(n[:,0]),np.sign(n[:,2]))); m=n*sg[:,None]; d=(m*p[:,0]).sum(1)
    if not ok.any(): return D      # 30 dicembre 2026: fogli di figure senza facce piane larghe
    k=np.concatenate([np.rint(m*150),np.rint(d*4000)[:,None]],1).astype(np.int64); I=np.where(ok)[0]; _,g=np.unique(k[I],axis=0,return_inverse=True); g=g.ravel(); o=np.argsort(g,kind='stable'); I=I[o]; g=g[o]; ta=np.where(np.diff(np.concatenate([[-1],g,[g[-1]+1]])))[0]; lo=p.min(1); hi=p.max(1); rk=np.zeros(len(p),int); tot=0; kc=D[:,6:9].reshape(-1,3,3).mean(1)
    for a,b in zip(ta[:-1],ta[1:]):
        if b-a<3: continue
        q=I[a:b]; L=lo[q]; H=hi[q]; ax=np.argsort(np.abs(m[q[0]]))[:2]; e,f_=ax; so_=np.argsort(L[:,e],kind='stable'); Ls=L[so_,e]; ii=[]; jj=[]      # coppie che si toccano, a pezzi: i piani del Colosseo hanno decine di migliaia di triangoli
        for r0 in range(0,len(q),400):
            u=so_[r0:r0+400]; fin=int(np.searchsorted(Ls,H[u,e].max())); w_=so_[r0:fin]; A=(L[u,None,e]<H[None,w_,e]-.004)&(L[None,w_,e]<H[u,None,e]-.004)&(L[u,None,f_]<H[None,w_,f_]-.004)&(L[None,w_,f_]<H[u,None,f_]-.004); x_,y_=np.where(A); g1_=u[x_]; g2_=w_[y_]; k_=(np.searchsorted(np.arange(r0,fin),y_+r0)>x_); g1_,g2_=g1_[k_],g2_[k_]; ii.append(np.minimum(g1_,g2_)); jj.append(np.maximum(g1_,g2_))
        i=np.concatenate(ii); j=np.concatenate(jj)
        if not len(i): continue
        P2=p[q][:,:,ax]; X,Y=P2[i],P2[j]; se=np.ones(len(i),bool)      # assi di separazione dei due triangoli
        for T1 in (X,Y):
            for r in range(3):
                ed=T1[:,(r+1)%3]-T1[:,r]; nn=np.stack([-ed[:,1],ed[:,0]],1); nn/=np.maximum(np.linalg.norm(nn,axis=1),1e-9)[:,None]; u=(X*nn[:,None]).sum(2); v=(Y*nn[:,None]).sum(2); se&=(u.min(1)<v.max(1)-.003)&(v.min(1)<u.max(1)-.003)
        i,j=i[se],j[se]
        if not len(i): continue
        ta_=np.diff(q)>1
        if O.get('spezza'):      # dischi e strisce scritti di seguito alla stessa quota (gli incroci delle strade): il pezzo si divide dove si sovrappone a se stesso
            pr=np.concatenate([[0],np.cumsum(ta_)]); mi_=np.full(len(q),-1); w_=pr[i]==pr[j]; np.maximum.at(mi_,j[w_],i[w_]); da_=0
            for y in range(1,len(q)):
                if ta_[y-1]: da_=y
                elif mi_[y]>=da_: ta_[y-1]=True; da_=y
        pr=np.concatenate([[0],np.cumsum(ta_)]); r=np.zeros(pr[-1]+1,int)      # triangoli di fila = lo stesso pezzo, si alzano insieme
        co=np.array([kc[q[np.searchsorted(pr,w)]] for w in range(pr[-1]+1)]); vic={}
        for x,y in set(zip(pr[i],pr[j])):
            if x!=y: vic.setdefault(max(x,y),set()).add(min(x,y))
        for y in sorted(vic):      # colore diverso: sopra chi viene prima; stesso colore: basta un'altra quota (le catene di blocchi si alternano)
            r[y]=max([0]+[r[x]+1 for x in vic[y] if np.abs(co[x]-co[y]).max()>float(O.get('toni',.004))]); pre={r[x] for x in vic[y]}
            while r[y] in pre: r[y]+=1
        r=np.minimum(r,int(O.get('gradini',12))); rk[q]=r[pr]; tot+=int((r>0).sum())
    D=D.copy(); D[:,:3]+=np.repeat(n*(rk*float(O.get('alza',.0008)))[:,None],3,0).astype(np.float32)*np.repeat(np.where((D[:,3:6].reshape(-1,3,3).sum(1)*n).sum(1)<0,-1,1),3)[:,None]; dice('piani sovrapposti staccati',tot); return D
D=stacca(D)
def gira(v): return np.stack([v[:,0],-v[:,2],v[:,1]],1)      # three (x,y,z) -> Blender (x,-z,y)
P=gira(D[:,0:3]); N=gira(D[:,3:6]); C=D[:,6:9]; T=np.rint(D[:,9]).astype(int)
for o in list(bpy.data.objects): bpy.data.objects.remove(o)
sc=bpy.context.scene; V=J['vista']; L,H=int(O.get('largo',J['L'])),int(O.get('alto',J['A']))
# ---- superfici
def nodo(nt,tipo,**k):
    n=nt.nodes.new(tipo)
    for a,b in k.items():
        if a=='ing':
            for i,x in b.items():
                if isinstance(x,bpy.types.NodeSocket): nt.links.new(x,n.inputs[i])
                else: n.inputs[i].default_value=x
        else: setattr(n,a,b)
    return n
def foto(nt,vett,nome,che,dati=False):
    im=bpy.data.images.load(SUP+nome+'/'+che+'.jpg',check_existing=True)
    if dati: im.colorspace_settings.name='Non-Color'
    n=nodo(nt,'ShaderNodeTexImage',projection='BOX',projection_blend=.15,ing={'Vector':vett}); n.image=im; return n
def media(nome):
    im=bpy.data.images.load(SUP+nome+'/colore.jpg',check_existing=True); k=im.copy(); k.scale(32,32); p=np.array(k.pixels[:]).reshape(-1,4)[:,:3]; bpy.data.images.remove(k)
    p=np.where(p<=.04045,p/12.92,((p+.055)/1.055)**2.4); return p.mean(0)
RI=float(O.get('giro',0)); FUL=[tuple(map(float,q.split(','))) for q in O.get('fuliggine','').split(';') if q]      # fuliggine: x,y,z del plastico prima del giro, raggio
def giro(x,y,z): return (x*math.cos(RI)+z*math.sin(RI),x*math.sin(RI)-z*math.cos(RI),y)
ROV=float(O.get('rovina',0)); SPO=float(O.get('sporca',ROV)); NEVE=float(O.get('neve',0)); SENZANEVE=('acqua','corpo','corpi','persone','figure','pelle','foglie','erba')
def mate(nome,sup,misura,forza=.8,bump=.02,ruvido=.85,sporco=.5,grana=0.,attr='Col',bordo=.02,satura=1.,trasl=0.,basoli=False,vecchio=0.,prato=False,fine=False,unito=False,conci=None,tetto=0.,marmo=False,metallo=0.,corsi=0.,dritto=False):
    """ colore = colore del plastico x (fotografia / la sua media) ^ forza; poi sporco negli angoli, macchie larghe, colature """
    m=bpy.data.materials.new(nome); m.use_nodes=True; nt=m.node_tree; nt.nodes.clear(); usc=nodo(nt,'ShaderNodeOutputMaterial'); b=nodo(nt,'ShaderNodeBsdfPrincipled',ing={'Roughness':ruvido}); nt.links.new(b.outputs[0],usc.inputs[0])
    b.inputs['Specular IOR Level'].default_value=.25
    col=nodo(nt,'ShaderNodeVertexColor',layer_name=attr).outputs[0]; geo=nodo(nt,'ShaderNodeNewGeometry'); pos=geo.outputs['Position']; alt=None
    if satura!=1.: col=nodo(nt,'ShaderNodeHueSaturation',ing={'Saturation':satura,'Color':col}).outputs[0]
    if sup:
        mp=nodo(nt,'ShaderNodeMapping',ing={'Vector':pos}); s=1/misura; mp.inputs['Scale'].default_value=(s,s,s); mp.inputs['Rotation'].default_value=(0,0,-RI if dritto else 0.)      # dritto: le assi seguono i muri della casa anche se la scena e' girata (prima erano di sbieco sui banchi)
        f=foto(nt,mp.outputs[0],sup,'colore'); k=media(sup); div=nodo(nt,'ShaderNodeVectorMath',operation='DIVIDE'); nt.links.new(f.outputs[0],div.inputs[0]); div.inputs[1].default_value=tuple(k)
        if tetto:      # tetto alla parte chiara della fotografia: nodi e schegge chiare, ripetuti a ogni giro della superficie, facevano file di puntini
            tt=nodo(nt,'ShaderNodeVectorMath',operation='MINIMUM'); nt.links.new(div.outputs[0],tt.inputs[0]); tt.inputs[1].default_value=(tetto,)*3; div=tt
        mx=nodo(nt,'ShaderNodeMix',data_type='VECTOR',ing={0:forza}); mx.inputs[4].default_value=(1,1,1); nt.links.new(div.outputs[0],mx.inputs[5])
        mu=nodo(nt,'ShaderNodeVectorMath',operation='MULTIPLY'); nt.links.new(col,mu.inputs[0]); nt.links.new(mx.outputs[1],mu.inputs[1]); col=mu.outputs[0]
        if os.path.exists(SUP+sup+'/rilievo.jpg'): alt=foto(nt,mp.outputs[0],sup,'rilievo',True).outputs[0]
    def scala(col,val): mu=nodo(nt,'ShaderNodeVectorMath',operation='SCALE'); nt.links.new(col,mu.inputs[0]); nt.links.new(val,mu.inputs['Scale']); return mu.outputs[0]
    def rampa(x,a,b2,c,d): r=nodo(nt,'ShaderNodeMapRange',ing={1:a,2:b2,3:c,4:d,0:x},interpolation_type='SMOOTHSTEP'); return r.outputs[0]
    if basoli:      # lastre a poligoni irregolari della strada: una cella di Voronoi per lastra, giunti scuri, toni diversi
        q=nodo(nt,'ShaderNodeTexNoise',ing={'Vector':pos,'Scale':1.3}); w=nodo(nt,'ShaderNodeVectorMath',operation='MULTIPLY_ADD'); nt.links.new(q.outputs[1],w.inputs[0]); w.inputs[1].default_value=(.35,.35,0); nt.links.new(pos,w.inputs[2])
        vo=nodo(nt,'ShaderNodeTexVoronoi',voronoi_dimensions='2D',feature='DISTANCE_TO_EDGE',ing={'Vector':w.outputs[0],'Scale':float(O.get('basolo',1.45)),'Randomness':.85}); v2=nodo(nt,'ShaderNodeTexVoronoi',voronoi_dimensions='2D',ing={'Vector':w.outputs[0],'Scale':float(O.get('basolo',1.45)),'Randomness':.85})
        col=scala(col,rampa(vo.outputs[0],.0,.04,.5,1.)); sep=nodo(nt,'ShaderNodeSeparateColor',ing={0:v2.outputs['Color']}); col=scala(col,rampa(sep.outputs[0],0,1,.78,1.18)); bz=rampa(vo.outputs[0],0,.12,0,1.); alt=bz
        fi=nodo(nt,'ShaderNodeTexNoise',ing={'Vector':pos,'Scale':9.,'Detail':6.,'Roughness':.7}); col=scala(col,rampa(fi.outputs[0],.3,.7,.86,1.12))
        d1=nodo(nt,'ShaderNodeTexNoise',ing={'Vector':pos,'Scale':.34,'Detail':8.,'Roughness':.66}); d2=nodo(nt,'ShaderNodeMath',operation='MULTIPLY_ADD',ing={0:bz,1:-.16}); nt.links.new(d1.outputs[0],d2.inputs[2]); po=nodo(nt,'ShaderNodeMix',data_type='RGBA',ing={0:rampa(d2.outputs[0],.26,.50,.12*float(O.get('polvere',1)),.80*float(O.get('polvere',1)))}); nt.links.new(col,po.inputs[6]); po.inputs[7].default_value=(.34,.27,.185,1) if not O.get('polvere') else (.15,.125,.095,1); col=po.outputs[2]
        if O.get('polvere'): col=scala(col,rampa(vo.outputs[0],.004,.030,.30,1.))      # polvere e terra fra le lastre
    if basoli and O.get('strada'):      # z del plastico prima del giro: cordolo vicino, cordolo lontano
        za,zb=map(float,O['strada'].split(',')); dp=nodo(nt,'ShaderNodeVectorMath',operation='DOT_PRODUCT',ing={0:pos,1:(math.sin(RI),-math.cos(RI),0)}).outputs['Value']; nz=nodo(nt,'ShaderNodeTexNoise',ing={'Vector':pos,'Scale':.5,'Detail':5.,'Roughness':.6}); on=nodo(nt,'ShaderNodeMath',operation='MULTIPLY_ADD',ing={0:nz.outputs[0],1:.9}); nt.links.new(dp,on.inputs[2]); zz=nodo(nt,'ShaderNodeMath',operation='SUBTRACT',ing={0:on.outputs[0],1:.45}).outputs[0]
        def fascia(cx_,mz,sf): d_=nodo(nt,'ShaderNodeMath',operation='ABSOLUTE',ing={0:nodo(nt,'ShaderNodeMath',operation='SUBTRACT',ing={0:zz,1:cx_}).outputs[0]}).outputs[0]; return rampa(d_,mz,mz+sf,1.,0.)
        def verso(col,fat,tin): m_=nodo(nt,'ShaderNodeMix',data_type='RGBA',ing={0:fat}); nt.links.new(col,m_.inputs[6]); m_.inputs[7].default_value=(*tin,1); return m_.outputs[2]
        def per(x,k): return nodo(nt,'ShaderNodeMath',operation='MULTIPLY',ing={0:x,1:k}).outputs[0]
        nf=nodo(nt,'ShaderNodeTexNoise',ing={'Vector':pos,'Scale':2.2,'Detail':8.,'Roughness':.7}).outputs[0]; me_=(za+zb)/2
        for k in (-2.35,-.92,.92,2.35): col=verso(col,nodo(nt,'ShaderNodeMath',operation='MULTIPLY',ing={0:per(fascia(me_+k,.07,.16),.62),1:rampa(nf,.30,.52,.35,1.)}).outputs[0],(.085,.070,.052))      # solchi delle ruote
        for z_ in (za+.10,zb-.10): col=verso(col,nodo(nt,'ShaderNodeMath',operation='MULTIPLY',ing={0:per(fascia(z_,.12,.55),.85),1:rampa(nf,.28,.55,.25,1.)}).outputs[0],(.13,.10,.066))      # fango lungo i cordoli
        ld=nodo(nt,'ShaderNodeTexNoise',ing={'Vector':pos,'Scale':.23,'Detail':9.,'Roughness':.62,'Distortion':.5}).outputs[0]; col=verso(col,rampa(ld,.52,.66,0,.78),(.27,.205,.135))      # terra portata dai passi
    n1=nodo(nt,'ShaderNodeTexNoise',ing={'Vector':pos,'Scale':.55,'Detail':6.,'Roughness':.62}); col=scala(col,rampa(n1.outputs[0],.3,.7,1-.34*sporco,1+.12*sporco))      # macchie larghe
    if prato:      # erba: chiazze piu' scure e piu' secche, grana fitta; il verde del plastico era una tinta sola
        kz_=float(O.get('chiazze',1)); g1=nodo(nt,'ShaderNodeTexNoise',ing={'Vector':pos,'Scale':.75*kz_,'Detail':8.,'Roughness':.68}).outputs[0]; g2=nodo(nt,'ShaderNodeTexNoise',ing={'Vector':pos,'Scale':11.*kz_,'Detail':6.,'Roughness':.75}).outputs[0]; col=scala(col,rampa(g2,.3,.7,.45,1.35)); mp=nodo(nt,'ShaderNodeMix',data_type='RGBA',ing={0:rampa(g1,.44,.68,0.,.72)}); nt.links.new(col,mp.inputs[6]); mp.inputs[7].default_value=(.21,.17,.075,1); col=mp.outputs[2]; alt=g2
    if conci:      # (larghezza, altezza, giunto, in terra?) blocchi sfalsati: toni diversi, giunto inciso
        cl,ch,cg,interra=conci; AS=float(O.get('asse',0)); pl_=pos; nl_=geo.outputs['True Normal']      # asse: l'angolo dell'edificio dentro il plastico; i giunti seguono i suoi muri e non lo schermo (30 dicembre 2026)
        if AS:
            pl_=nodo(nt,'ShaderNodeMapping',ing={'Vector':pos}); pl_.inputs['Rotation'].default_value=(0,0,-AS); pl_=pl_.outputs[0]; nl_=nodo(nt,'ShaderNodeMapping',vector_type='NORMAL',ing={'Vector':nl_}); nl_.inputs['Rotation'].default_value=(0,0,-AS); nl_=nl_.outputs[0]
        sx=nodo(nt,'ShaderNodeSeparateXYZ',ing={0:pl_}); nn=nodo(nt,'ShaderNodeSeparateXYZ',ing={0:nl_}); def_=dict(offset=.5)
        def mis(f,a,b): m_=nodo(nt,'ShaderNodeMix',data_type='FLOAT',ing={0:f,2:a,3:b}); return m_.outputs[0]
        if interra: u_,v_,lw_,lh_,lg_=sx.outputs[0],sx.outputs[1],cl,ch,cg; def_=dict(offset=.37,offset_frequency=2,squash=.72,squash_frequency=3)      # lastre in terra: larghezze diverse da fila a fila
        else:      # sulle facce in piano (podi, ripiani, cime) i blocchi si leggono in pianta: con l'altezza costante uscivano righe parallele come una ringhiera
            ax=nodo(nt,'ShaderNodeMath',operation='ABSOLUTE',ing={0:nn.outputs[0]}).outputs[0]; ay=nodo(nt,'ShaderNodeMath',operation='ABSOLUTE',ing={0:nn.outputs[1]}).outputs[0]; az=nodo(nt,'ShaderNodeMath',operation='ABSOLUTE',ing={0:nn.outputs[2]}).outputs[0]; q_=nodo(nt,'ShaderNodeMath',operation='GREATER_THAN',ing={0:ax,1:ay}).outputs[0]; pz_=nodo(nt,'ShaderNodeMath',operation='GREATER_THAN',ing={0:az,1:.7}).outputs[0]
            u_=mis(pz_,mis(q_,sx.outputs[0],sx.outputs[1]),sx.outputs[0]); v_=mis(pz_,sx.outputs[2],sx.outputs[1]); lw_=mis(pz_,cl,max(cl,1.55)); lh_=mis(pz_,ch,.92); lg_=mis(pz_,cg,min(cg,.014))
        cv_=nodo(nt,'ShaderNodeCombineXYZ',ing={0:u_,1:v_}).outputs[0]; br=nodo(nt,'ShaderNodeTexBrick',ing={'Vector':cv_,'Color1':(0,0,0,1),'Color2':(1,1,1,1),'Mortar':(.5,.5,.5,1),'Scale':1.,'Mortar Size':lg_,'Mortar Smooth':.35,'Bias':0.,'Brick Width':lw_,'Row Height':lh_},**def_)
        to=nodo(nt,'ShaderNodeSeparateColor',ing={0:br.outputs['Color']}).outputs[0]; col=scala(col,rampa(to,0.,1.,.84,1.12)); col=scala(col,rampa(br.outputs['Fac'],0.,1.,1.,.55)); g4=nodo(nt,'ShaderNodeTexNoise',ing={'Vector':pos,'Scale':6.,'Detail':8.,'Roughness':.7}).outputs[0]; col=scala(col,rampa(g4,.3,.7,.90,1.08)); h1=nodo(nt,'ShaderNodeMath',operation='MULTIPLY_ADD',ing={0:br.outputs['Fac'],1:-1.}); nt.links.new(nodo(nt,'ShaderNodeMath',operation='MULTIPLY',ing={0:g4,1:.18}).outputs[0],h1.inputs[2]); alt=h1.outputs[0]
    if corsi:      # cortina di mattoni vista da lontano (30 dicembre 2026): file di mattoni di tono diverso, giunti chiari di malta, fasce di cotture diverse, chiazze di restauro. corsi = altezza della fila col suo giunto
        gx=nodo(nt,'ShaderNodeSeparateXYZ',ing={0:pos}); gn=nodo(nt,'ShaderNodeSeparateXYZ',ing={0:geo.outputs['True Normal']}); hv=nodo(nt,'ShaderNodeCombineXYZ',ing={0:gn.outputs[1],1:nodo(nt,'ShaderNodeMath',operation='MULTIPLY',ing={0:gn.outputs[0],1:-1.}).outputs[0]}).outputs[0]; lung=nodo(nt,'ShaderNodeVectorMath',operation='DOT_PRODUCT',ing={0:pos,1:hv}).outputs['Value']      # lungo il muro, qualunque verso abbia (torri tonde comprese)
        cvm=nodo(nt,'ShaderNodeCombineXYZ',ing={0:lung,1:gx.outputs[2]}).outputs[0]; bm=nodo(nt,'ShaderNodeTexBrick',ing={'Vector':cvm,'Color1':(0,0,0,1),'Color2':(1,1,1,1),'Mortar':(.5,.5,.5,1),'Scale':1.,'Mortar Size':corsi*.13,'Mortar Smooth':.5,'Bias':0.,'Brick Width':corsi*4.2,'Row Height':corsi},offset=.5)
        tm=nodo(nt,'ShaderNodeSeparateColor',ing={0:bm.outputs['Color']}).outputs[0]; col=scala(col,rampa(tm,0.,1.,.80,1.20))
        fs=nodo(nt,'ShaderNodeCombineXYZ',ing={0:nodo(nt,'ShaderNodeMath',operation='MULTIPLY',ing={0:lung,1:.42}).outputs[0],1:nodo(nt,'ShaderNodeMath',operation='MULTIPLY',ing={0:gx.outputs[2],1:1.15}).outputs[0]}).outputs[0]; nb=nodo(nt,'ShaderNodeTexNoise',ing={'Vector':fs,'Scale':.9,'Detail':3.,'Roughness':.55}).outputs[0]; col=scala(col,rampa(nb,.32,.68,.87,1.11))      # partite di mattoni piu' cotte e piu' chiare, a fasce
        nr=nodo(nt,'ShaderNodeTexNoise',ing={'Vector':pos,'Scale':.21,'Detail':7.,'Roughness':.6,'Distortion':.7}).outputs[0]; rp=nodo(nt,'ShaderNodeMix',data_type='RGBA',ing={0:rampa(nr,.50,.62,0.,.55)}); nt.links.new(col,rp.inputs[6]); tr=nodo(nt,'ShaderNodeVectorMath',operation='MULTIPLY',ing={0:col,1:(1.12,.80,.66)}).outputs[0]; nt.links.new(tr,rp.inputs[7]); col=rp.outputs[2]      # tratti rifatti con mattoni piu' rossi
        cal=nodo(nt,'ShaderNodeMix',data_type='RGBA',ing={0:nodo(nt,'ShaderNodeMath',operation='MULTIPLY',ing={0:bm.outputs['Fac'],1:.55}).outputs[0]}); nt.links.new(col,cal.inputs[6]); cal.inputs[7].default_value=(.46,.38,.28,1); col=cal.outputs[2]; alt=nodo(nt,'ShaderNodeMath',operation='MULTIPLY_ADD',ing={0:bm.outputs['Fac'],1:-1.,2:nodo(nt,'ShaderNodeMath',operation='MULTIPLY',ing={0:tm,1:.35}).outputs[0]}).outputs[0]
    if marmo:      # vene sottili e storte, toni a nuvole; superficie levigata
        w1=nodo(nt,'ShaderNodeTexNoise',ing={'Vector':pos,'Scale':1.15,'Detail':8.,'Roughness':.58,'Distortion':1.4}).outputs[0]; ve=nodo(nt,'ShaderNodeMath',operation='ABSOLUTE',ing={0:nodo(nt,'ShaderNodeMath',operation='SUBTRACT',ing={0:w1,1:.5}).outputs[0]}).outputs[0]; col=scala(col,rampa(ve,.0,.03,.80,1.)); w2=nodo(nt,'ShaderNodeTexNoise',ing={'Vector':pos,'Scale':.8,'Detail':6.,'Roughness':.6,'Distortion':.6}).outputs[0]; col=scala(col,rampa(w2,.32,.68,.91,1.05))
    if metallo: b.inputs['Metallic'].default_value=metallo; b.inputs['Specular IOR Level'].default_value=.5
    if fine:      # terra battuta e ghiaino di un vialetto: grana fitta, chiazze larghe, niente crepe
        g1=nodo(nt,'ShaderNodeTexNoise',ing={'Vector':pos,'Scale':48.,'Detail':5.,'Roughness':.7}).outputs[0]; g3=nodo(nt,'ShaderNodeTexNoise',ing={'Vector':pos,'Scale':2.1,'Detail':7.,'Roughness':.62}).outputs[0]; vs=nodo(nt,'ShaderNodeTexVoronoi',ing={'Vector':pos,'Scale':38.}); vc=nodo(nt,'ShaderNodeSeparateColor',ing={0:vs.outputs['Color']}).outputs[0]; col=scala(col,rampa(g1,.3,.7,.80,1.14)); col=scala(col,rampa(vc,.0,1.,.84,1.16)); col=scala(col,rampa(g3,.32,.68,.74,1.12)); alt=g1
    if unito:      # un suolo solo (31 dicembre 2026): terra battuta e prato si passano l'uno nell'altro a chiazze, secondo il colore del plastico; prima erano due materiali e il confine era a gradini
        def nu_(sc_,de,ro_=.62,di_=0.): return nodo(nt,'ShaderNodeTexNoise',ing={'Vector':pos,'Scale':sc_,'Detail':de,'Roughness':ro_,'Distortion':di_}).outputs[0]
        def mi_(f,a,b2,k=None):      # a e b2 colori fissi o prese
            m_=nodo(nt,'ShaderNodeMix',data_type='RGBA',ing={0:f})
            for i_,q_ in ((6,a),(7,b2)):
                if isinstance(q_,tuple): m_.inputs[i_].default_value=(*q_,1)
                else: nt.links.new(q_,m_.inputs[i_])
            return m_.outputs[2]
        sc0=nodo(nt,'ShaderNodeSeparateColor',ing={0:col}); ve0=rampa(nodo(nt,'ShaderNodeMath',operation='DIVIDE',ing={0:sc0.outputs[1],1:sc0.outputs[0]}).outputs[0],.88,1.10,0.,1.)
        ma0=nodo(nt,'ShaderNodeMath',operation='MULTIPLY_ADD',ing={0:nu_(.16,9.,.66,.5),1:2.0,2:-1.0}).outputs[0]; gg=rampa(nodo(nt,'ShaderNodeMath',operation='ADD',ing={0:ve0,1:ma0}).outputs[0],.34,.66,0.,1.)
        ct=mi_(ve0,col,(.40,.31,.19)); ct=scala(ct,rampa(nu_(.055,6.,.6),.32,.68,.80,1.14)); ct=scala(ct,rampa(nu_(.9,8.,.68),.3,.7,.76,1.16)); ct=scala(ct,rampa(nu_(9.,6.,.72),.3,.7,.80,1.14)); ct=mi_(rampa(nu_(.33,7.,.64,.8),.52,.72,0.,.55),ct,(.30,.225,.145))
        tv=nodo(nt,'ShaderNodeVectorMath',operation='MULTIPLY',ing={0:col,1:(.70,.66,.50)}).outputs[0]; cv=mi_(ve0,(.20,.20,.085),tv); cv=scala(cv,rampa(nu_(7.,7.,.75),.3,.7,.46,1.40)); cv=scala(cv,rampa(nu_(.62,8.,.66),.32,.68,.66,1.24)); cv=scala(cv,rampa(nu_(.07,5.,.6),.32,.68,.80,1.16)); cv=mi_(rampa(nu_(.42,9.,.68,.6),.48,.70,0.,.70),cv,(.27,.215,.095)); cv=mi_(rampa(nu_(1.3,8.,.72),.58,.70,0.,.75),cv,(.075,.095,.028))
        cv=mi_(rampa(nu_(.017,7.,.62,.9),.44,.66,0.,.62),cv,(.285,.235,.105)); cv=mi_(rampa(nu_(.031,8.,.66,1.2),.54,.68,0.,.60),cv,(.085,.105,.035)); cv=scala(cv,rampa(nu_(.022,4.,.5),.3,.7,.78,1.18))      # nelle vedute larghe: prati secchi, prati umidi, macchie
        col=mi_(gg,ct,cv); alt=nodo(nt,'ShaderNodeMath',operation='MULTIPLY_ADD',ing={0:nu_(5.5,8.,.74),1:nodo(nt,'ShaderNodeMath',operation='MULTIPLY_ADD',ing={0:gg,1:.75,2:.25}).outputs[0]}).outputs[0]
    if vecchio:
        xyz=nodo(nt,'ShaderNodeSeparateXYZ',ing={0:pos}); nx=nodo(nt,'ShaderNodeSeparateXYZ',ing={0:geo.outputs['True Normal']}); ver=nodo(nt,'ShaderNodeMath',operation='ABSOLUTE',ing={0:nx.outputs[2]}); mur=rampa(ver.outputs[0],.3,.5,1.,0.)      # solo i muri
        nu=nodo(nt,'ShaderNodeTexNoise',ing={'Vector':pos,'Scale':.9,'Detail':7.,'Roughness':.68}); q1=nodo(nt,'ShaderNodeMath',operation='MULTIPLY_ADD',ing={0:nu.outputs[0],1:3.2}); q1.inputs[2].default_value=-.75; q2=nodo(nt,'ShaderNodeMath',operation='SUBTRACT',ing={0:xyz.outputs[2],1:q1.outputs[0]}); um=rampa(q2.outputs[0],-.5,.8,.62*vecchio,0.); um2=nodo(nt,'ShaderNodeMath',operation='MULTIPLY',ing={0:um,1:mur}); mm=nodo(nt,'ShaderNodeMix',data_type='RGBA',ing={0:um2.outputs[0]}); nt.links.new(col,mm.inputs[6]); mm.inputs[7].default_value=(.20,.165,.115,1); col=mm.outputs[2]      # umidita' che sale dal piede
        n3=nodo(nt,'ShaderNodeTexNoise',ing={'Vector':pos,'Scale':.62,'Detail':9.,'Roughness':.6,'Distortion':.4}); ca=nodo(nt,'ShaderNodeMath',operation='MULTIPLY',ing={0:rampa(n3.outputs[0],.63,.665,0,.7*vecchio if vecchio>.5 else 0.),1:mur}); mp3=nodo(nt,'ShaderNodeMapping',ing={'Vector':pos}); mp3.inputs['Scale'].default_value=(.5,.5,.5); fm=foto(nt,mp3.outputs[0],'brick_wall_10','colore'); m3=nodo(nt,'ShaderNodeMix',data_type='RGBA',ing={0:ca.outputs[0]}); nt.links.new(col,m3.inputs[6]); lm=nodo(nt,'ShaderNodeVectorMath',operation='MULTIPLY',ing={0:fm.outputs[0],1:(2.1,1.7,1.45)}); nt.links.new(lm.outputs[0],m3.inputs[7]); col=m3.outputs[2]      # intonaco caduto: sotto si vede il mattone
    st=nodo(nt,'ShaderNodeMapping',ing={'Vector':pos}); st.inputs['Scale'].default_value=(2.6,2.6,.16); n2=nodo(nt,'ShaderNodeTexNoise',ing={'Vector':st.outputs[0],'Scale':1.,'Detail':5.,'Roughness':.7}); col=scala(col,rampa(n2.outputs[0],.52,.78,1.,1-.42*sporco))      # colature
    ao=nodo(nt,'ShaderNodeAmbientOcclusion',samples=4,ing={'Distance':float(O.get('ao',.7))}); col=scala(col,rampa(ao.outputs[1],.25,.95,1-.62*sporco,1.))      # sporco negli angoli
    for q in FUL:
        so_=nodo(nt,'ShaderNodeVectorMath',operation='SUBTRACT',ing={0:pos,1:giro(*q[:3])}); sc_=nodo(nt,'ShaderNodeVectorMath',operation='MULTIPLY',ing={0:so_.outputs[0],1:(1,1,q[4] if len(q)>4 else 1.)}); di=nodo(nt,'ShaderNodeVectorMath',operation='LENGTH',ing={0:sc_.outputs[0]}); nf_=nodo(nt,'ShaderNodeTexNoise',ing={'Vector':pos,'Scale':1.6,'Detail':6.,'Roughness':.6}); su_=nodo(nt,'ShaderNodeMath',operation='MULTIPLY_ADD',ing={0:nf_.outputs[0],1:-1.1*q[3]}); nt.links.new(di.outputs['Value'],su_.inputs[2]); col=scala(col,rampa(su_.outputs[0],-.30*q[3],.80*q[3],.05,1.))
    if SPO and nome in ('travertino','pietra','mattoni','solai','intonaco','marmo'):      # il tempo sulla pietra: croste scure, colature, licheni, patina calda, muschio sulle cime (30 dicembre 2026)
        ez=nodo(nt,'ShaderNodeSeparateXYZ',ing={0:geo.outputs['True Normal']}).outputs[2]; muro_=rampa(nodo(nt,'ShaderNodeMath',operation='ABSOLUTE',ing={0:ez}).outputs[0],.35,.6,1.,0.)
        def tinge(col,fat,tin): m_=nodo(nt,'ShaderNodeMix',data_type='RGBA',ing={0:fat}); nt.links.new(col,m_.inputs[6]); m_.inputs[7].default_value=(*tin,1); return m_.outputs[2]
        def molt(a,b2): return nodo(nt,'ShaderNodeMath',operation='MULTIPLY',ing={0:a,1:b2}).outputs[0]
        def nuv(sc_,de,ro_,di_=0.,vet=None): return nodo(nt,'ShaderNodeTexNoise',ing={'Vector':vet or pos,'Scale':sc_,'Detail':de,'Roughness':ro_,'Distortion':di_}).outputs[0]
        col=tinge(col,rampa(nuv(.10,7.,.62,.5),.50,.70,0.,.42*SPO),(.36,.235,.12)); col=tinge(col,rampa(nuv(.17,9.,.66,.8),.50,.64,0.,.62*SPO),(.245,.225,.185))      # patina ocra, croste grigie larghe
        sv=nodo(nt,'ShaderNodeMapping',ing={'Vector':pos}); sv.inputs['Scale'].default_value=(1.05,1.05,.075); col=tinge(col,molt(rampa(nuv(1.,6.,.66,0.,sv.outputs[0]),.50,.68,0.,.80*SPO),muro_),(.105,.092,.072))      # colature dalle cornici in giu'
        col=tinge(col,rampa(nuv(1.7,8.,.7),.60,.70,0.,.55*SPO),(.115,.108,.088)); mu_=rampa(ez,.45,.75,0.,1.); col=tinge(col,molt(mu_,rampa(nuv(.62,8.,.68),.40,.60,.10*SPO,.85*SPO)),(.115,.112,.050)) if not O.get('vero') else tinge(tinge(col,molt(mu_,rampa(nuv(.23,9.,.7),.35,.70,.12,.55*min(1.,SPO+.2))),(.265,.225,.165)),molt(molt(mu_,rampa(nuv(.05,6.,.62),.47,.62,0.,1.)),rampa(nuv(1.1,10.,.76),.42,.64,.05,.80*SPO)),(.150,.140,.070))      # licheni, muschio e terra sulle cime
    if NEVE and nome not in SENZANEVE:      # neve posata sulle facce rivolte in alto, rotta dal vento e dai passi (30 dicembre 2026)
        zn=nodo(nt,'ShaderNodeSeparateXYZ',ing={0:geo.outputs['True Normal']}).outputs[2]; nn1=nodo(nt,'ShaderNodeTexNoise',ing={'Vector':pos,'Scale':.33,'Detail':8.,'Roughness':.66}).outputs[0]; nn2=nodo(nt,'ShaderNodeTexNoise',ing={'Vector':pos,'Scale':3.1,'Detail':5.,'Roughness':.7}).outputs[0]
        zz_=nodo(nt,'ShaderNodeMath',operation='MULTIPLY_ADD',ing={0:nn2,1:.45,2:zn}).outputs[0]; cop=rampa(zz_,.62,.92,0.,1.); rad=rampa(nn1,.30,.46,.42,1.); fa_=nodo(nt,'ShaderNodeMath',operation='MULTIPLY',ing={0:cop,1:rad}).outputs[0]; ms=nodo(nt,'ShaderNodeMix',data_type='RGBA',ing={0:nodo(nt,'ShaderNodeMath',operation='MULTIPLY',ing={0:fa_,1:NEVE}).outputs[0]}); nt.links.new(col,ms.inputs[6]); ms.inputs[7].default_value=(.74,.78,.85,1); col=ms.outputs[2]
    nt.links.new(col,b.inputs['Base Color'])
    nor=None
    if bordo: nor=nodo(nt,'ShaderNodeBevel',samples=3,ing={'Radius':bordo}).outputs[0]
    if alt is not None and bump:
        bu=nodo(nt,'ShaderNodeBump',ing={'Strength':1.,'Distance':bump,'Height':alt}); 
        if nor: nt.links.new(nor,bu.inputs['Normal'])
        nor=bu.outputs[0]
    if nor: nt.links.new(nor,b.inputs['Normal'])
    if trasl: b.inputs['Subsurface Weight'].default_value=trasl; b.inputs['Subsurface Radius'].default_value=(.05,.02,.01)
    return m
def oggetto(nome,tri,col,mat,nor=None,liscio=False,quad=False):
    """ tri: (n,3o4,3) vertici per faccia """
    k=tri.shape[1]; n=len(tri)
    if n==0: return None
    v=tri.reshape(-1,3); me=bpy.data.meshes.new(nome)
    if liscio: chi,inv=np.unique(np.round(v,4),axis=0,return_inverse=True); v2=chi; idx=inv.reshape(-1)
    else: v2=v; idx=np.arange(len(v))
    me.vertices.add(len(v2)); me.vertices.foreach_set('co',v2.astype(np.float32).ravel()); me.loops.add(n*k); me.loops.foreach_set('vertex_index',idx.astype(np.int32)); me.polygons.add(n); me.polygons.foreach_set('loop_start',np.arange(0,n*k,k,dtype=np.int32)); me.polygons.foreach_set('loop_total',np.full(n,k,dtype=np.int32))
    if liscio or nor is not None: me.polygons.foreach_set('use_smooth',np.ones(n,dtype=bool))
    a=me.color_attributes.new('Col','FLOAT_COLOR','CORNER'); c=np.ones((n*k,4),np.float32); c[:,:3]=col.reshape(-1,3); a.data.foreach_set('color',c.ravel()); me.update(calc_edges=True)
    if nor is not None: me.normals_split_custom_set(nor.reshape(-1,3).tolist())
    o=bpy.data.objects.new(nome,me); sc.collection.objects.link(o); me.materials.append(mat); return o
# ---- classi di superficie
nb=J['tratti'][0][1]; p=P[:nb].reshape(-1,3,3); n=N[:nb].reshape(-1,3,3); c=C[:nb].reshape(-1,3,3); t=T[:nb].reshape(-1,3)[:,0]
PRONTE=os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','umani','pronte')
def pronto(n_):      # una persona non ancora costruita e' sostituita da una della stessa schiera: meglio un gesto diverso che una resa fallita (31 dicembre 2026)
    f_=os.path.join(PRONTE,n_+'.blend')
    if os.path.exists(f_): return f_
    import glob as gl_
    for m_ in (n_.rstrip('0123456789')+'*',n_[:3]+'passo*',n_[:3]+'fermo',n_[:3]+'*'):
        g_=sorted(gl_.glob(os.path.join(PRONTE,m_+'.blend')))
        if g_: print('SOSTITUITA',n_,os.path.basename(g_[0]),flush=True); return g_[0]
    return f_
PRO=float(O.get('prosp',V.get('prosp',0))); DP=(V['w']/2)/math.tan(math.radians(PRO)/2) if PRO else 0; EP=math.radians(V.get('el',48))      # prosp=gradi in orizzontale: la stessa vista, ma da una macchina fotografica vera: il punto guardato resta dov'e' e alla stessa scala (31 dicembre 2026; in pagina lo sa colProj)
def nel_quadro(q,mx,my):      # che cosa si vede: mezzi quadri in orizzontale e in verticale
    x=q[:,0]-V['cx']; a=q[:,1]+V.get('cz',0); b=q[:,2]-V.get('y',0); v=a*math.sin(EP)+b*math.cos(EP); k=1.
    if PRO: z_=DP-(b*math.sin(EP)-a*math.cos(EP)); k=DP/np.maximum(z_,DP*.05)
    return (np.abs(x*k/V['w'])<mx)&(np.abs(v*k/(V['w']*H/L))<my)
if ROV:      # rovine: muri consumati, cime smangiate (rovina3d.py). rovinano=x0,x1,z0,z1;… : pezzi nuovi da lasciare interi (il torrione dei Frangipane)
    sys.path.insert(0,os.path.dirname(os.path.abspath(__file__))); import rovina3d; mz_=p.mean(1)
    def rov_vista(q,k=.56): return nel_quadro(q,k,k)
    rs_=np.isin(t,[0,1,2,7,8,10])&(np.hypot(mz_[:,0],mz_[:,1])<float(O.get('rovinar',122)))&(p[:,:,2].max(1)>.7)&(rov_vista(mz_)|(np.linalg.norm(p[:,1]-p[:,0],axis=1)>6)); ri_=np.zeros(len(p),bool)
    for q in [tuple(map(float,q.split(','))) for q in O.get('rovinano','').split(';') if q]: ri_|=(mz_[:,0]>q[0])&(mz_[:,0]<q[1])&(-mz_[:,1]>q[2])&(-mz_[:,1]<q[3])
    if V['w']<90: l3_=np.stack([np.linalg.norm(p[:,(k+1)%3]-p[:,k],axis=1) for k in range(3)],1); rs_&=~((l3_.min(1)<.42)&(l3_.max(1)>.8)&(np.ptp(p[:,:,2],axis=1)>.8))      # da vicino i fusti delle colonne restano torniti: consumati facevano la corteccia
    p,n,c,t=rovina3d.consuma(p,n,c,t,ROV,dice,rs_&~ri_,passo=float(O.get('rovinap',max(.2,V['w']/175))),limite=int(O.get('rovinal',1500000)),largo=float(V['w']))
if O.get('legnov'): k6_=t==6; lu_=c[k6_].mean(-1,keepdims=True)*np.array([1.06,1.,.90]); c[k6_]=c[k6_]*(1-float(O['legnov']))+lu_*float(O['legnov'])      # legno vecchio, ingrigito dal sole e dalla pioggia
e1=p[:,1]-p[:,0]; e2=p[:,2]-p[:,0]; g=np.cross(e1,e2); area=np.linalg.norm(g,axis=1)/2; fn=g/np.maximum(np.linalg.norm(g,axis=1),1e-9)[:,None]; cen=p.mean(1); cc=c.mean(1); su=np.abs(fn[:,2])>.9
verde=(cc[:,1]>cc[:,0]*1.02)&(cc[:,1]>cc[:,2]*1.3)
nastro=t==16; t=np.where(nastro,3,t)      # tipo 16: sentiero di terra; col terreno vero da' solo il colore alla mappa, il nastro non si disegna (faceva una riga scura d'ombra)
foglie=(t==3)&~nastro&((cen[:,2]>float(O.get('alti',.25))) if not O.get('alberi') else (area<float(O['alberi'])))&(cc[:,1]>cc[:,0]*.93)&(cc[:,1]>cc[:,2]*1.15)      # solo il verde e' fogliame: i mucchi di terra restano terra
t=np.where(((t==0)|(t==7))&verde&(fn[:,2]>.9)&(cen[:,2]<.6)&(area>3),3,t); foglie=foglie&(t==3)      # aiuole piatte: erba
def pari(a): return a.reshape(-1,3,3)
def fai(nome,masc,mat): dice(nome,int(masc.sum())); oggetto(nome,p[masc],c[masc],mat,nor=n[masc])
suolo=(t==1)&su&(cen[:,2]<.2); c2=c.copy(); PIAZZA=O.get('piazza')      # piazza=1: lastre di travertino al posto dei basoli
if not PIAZZA: c2[suolo]=np.array([.225,.205,.178])      # basoli di lava grigia
c=c2
buio=(into0:=((t==0)|(t==7)))&(cc.max(1)<.13)&(area>float(O.get('buiomin',.03)))&(np.abs(fn[:,2])<.2); c[buio]*=.38
fai('suolo',suolo,mate('suolo',None,1,conci=tuple(map(float,O.get('lastre','2.4,1.2').split(',')))+(float(O.get('giunto','.018')),True),bump=.03,ruvido=.6,sporco=float(O.get('sporcop','.9')),bordo=0) if PIAZZA else mate('suolo',None,1,basoli=True,bump=.05,ruvido=.62,sporco=.75,bordo=0))
fai('pietra',(t==1)&~suolo,mate('pietra',None,1,conci=tuple(map(float,O['conci'].split(',')))+(False,),bump=.03,sporco=.6,bordo=.03,ruvido=.8) if O.get('conci') else mate('pietra','large_sandstone_blocks_01',3.,forza=.55,bump=.02,sporco=.7,bordo=.03))
if (t==15).any(): fai('basolato',t==15,mate('basolato',None,1,basoli=True,bump=.06,ruvido=.52,sporco=.85,bordo=0))      # strade antiche del Colosseo: poligoni di lava, a qualunque quota (31 dicembre 2026)
c[t==2]*=np.array([.92,.98,.86])
if O.get('cotto'): c[t==2]*=np.array([float(q) for q in O['cotto'].split(',')])      # mattoni piu' rossi dove servono
fai('mattoni',t==2,mate('mattoni','brick_wall_10',float(O.get('mattone',1.3)),forza=1.,bump=.03,sporco=.7,bordo=.03,satura=.95,corsi=float(O.get('corsi',0))))
prato_=(t==3)&~foglie&((cc[:,1]>cc[:,0]*float(O['prati']))&(cc[:,1]>cc[:,2]*1.15) if O.get('prati') else verde); UNITO=O.get('unito')=='1'
if O.get('vero') and ((t==3)&~foglie).any():      # terreno, erbacce e sassi veri (vero3d.py, 31 dicembre 2026): vero=<quanta erba secca, 0-1>
    sys.path.insert(0,os.path.dirname(os.path.abspath(__file__))); import vero3d
    t=np.where((t==3)&~foglie&(np.abs(fn[:,2])<.3)&(p[:,:,2].max(1)-p[:,:,2].min(1)<.30),-1,t)      # i bordi dei sentieri, alti pochi centimetri, facevano una riga nera
    g_=(t==3)&~foglie; al_=~g_&(area>.02)&~foglie; SU_=vero3d.Suolo(p[g_],cc[g_],area[g_],p[al_],area[al_],nel_quadro,dice,N=int(O.get('verom',3072)),secco=float(O['vero'])); g_=g_&~nastro; fai('terreno',g_,SU_.materia(nodo,float(O.get('verobump',1))))
    vero3d.semina(SU_,p[g_],area[g_],nel_quadro,nodo,sc.collection,dice,erba=float(O.get('ciuffi',.9)),pietre=float(O.get('sassi',.10)),alt=float(O.get('ciuffoalto',.34)),cespi=float(O.get('macchia',.004))); t=np.where(g_|nastro,-1,t); prato_=np.zeros(len(t),bool); UNITO=False
if UNITO: fai('terreno',(t==3)&~foglie,mate('terreno',None,1,bump=float(O.get('zolle','.16')),ruvido=.97,sporco=.35,bordo=0,unito=True)); t=np.where((t==3)&~foglie,-1,t)
c[prato_]*=np.array([.80,.72,.62]); fai('prato',prato_&(t==3),mate('prato',None,1,bump=.10,ruvido=.95,sporco=.6,bordo=0,satura=.86,prato=True))
fai('terra',(t==3)&~foglie&~prato_,mate('terra',None,1,bump=.012,ruvido=.95,sporco=.6,bordo=0,fine=True) if O.get('terra','fine')=='fine' else mate('terra','dry_ground_01',4.,forza=.9,bump=.05,sporco=.6,bordo=0))
def massello(ax):      # legno dei mobili: vena lungo il pezzo, senza giunti di tavola (le assi fotografate facevano tavoli di listelli). ax: 0 e 1 in piano, 2 in piedi
    m=mate('mobili%d'%ax,None,1,bump=.006,ruvido=.5,sporco=.6,bordo=.012); nt=m.node_tree; b=[q for q in nt.nodes if q.type=='BSDF_PRINCIPLED'][0]; col=b.inputs['Base Color'].links[0].from_socket; po=nodo(nt,'ShaderNodeNewGeometry').outputs['Position']
    def vena(k,l,d,a0,a1,b0,b1):
        q=[k]*3; q[ax]=l; r=nodo(nt,'ShaderNodeTexNoise',ing={'Vector':nodo(nt,'ShaderNodeVectorMath',operation='MULTIPLY',ing={0:po,1:tuple(q)}).outputs[0],'Scale':1.,'Detail':6.,'Roughness':.62,'Distortion':d}); return nodo(nt,'ShaderNodeMapRange',interpolation_type='SMOOTHSTEP',ing={0:r.outputs[0],1:a0,2:a1,3:b0,4:b1}).outputs[0]
    f=nodo(nt,'ShaderNodeMath',operation='MULTIPLY',ing={0:vena(13.,.7,1.1,.32,.70,.66,1.20),1:vena(120.,3.,.2,.30,.70,.86,1.08)}).outputs[0]; v_=nodo(nt,'ShaderNodeVectorMath',operation='SCALE'); nt.links.new(col,v_.inputs[0]); nt.links.new(f,v_.inputs['Scale']); nt.links.new(v_.outputs[0],b.inputs['Base Color']); return m
if O.get('trono'):      # legno dorato a foglia: i pezzi color oro del trono e del suo sgabello (le strisce del tappeto, piu' in basso, restano stoffa)
    dor=((t==0)|(t==7)|(t==10))&(cc[:,0]>.5)&(cc[:,2]<.25*cc[:,0])&(cc[:,1]/np.maximum(cc[:,0],1e-6)>.45)&(cc[:,1]/np.maximum(cc[:,0],1e-6)<.72)&(cen[:,2]>(.45 if str(O['trono'])=='1' else float(O['trono']))); c[dor]*=np.array([1.18,1.06,.9]); fai('dorato',dor,mate('dorato',None,1,bump=.004,ruvido=.34,sporco=.8,bordo=.012,metallo=.92)); t=np.where(dor,99,t)
if O.get('mobili'):
    es=p.max(1)-p.min(1); vl=np.where(es[:,2]>1.3*np.maximum(es[:,0],es[:,1]),2,np.where(es[:,1]>es[:,0],1,0))
    for ax in range(3): fai('mobili%d'%ax,(t==6)&(vl==ax),massello(ax))
else: fai('legno',t==6,mate('legno','weathered_planks',2.,forza=.8,bump=.01,sporco=.7,bordo=.012,tetto=1.16,dritto=True))
mx=c.max(2,keepdims=True); mn=c.min(2,keepdims=True); st=(mx-mn)/np.maximum(mx,1e-6); vivo=((t==0)|(t==7)|(t==10))[:,None,None]&(st>.6)&(area>.12)[:,None,None]; c=np.where(vivo,mx-(mx-c)*(.6+(st-.6)*.35)/np.maximum(st,1e-6),c)      # intonaci e cotti di muri e scale: mai più accesi di una terra vera
grande=(area>.35)|(t==10)      # 10 = intonaco di un muro forato: anche i triangoli piccoli
picc=((t==0)|(t==7))&(area<=.35); mx=c.max(2,keepdims=True); mn=c.min(2,keepdims=True); st=(mx-mn)/np.maximum(mx,1e-6); fred=(c[...,2:3]>c[...,0:1]*.9); tetto_=np.where(fred,.34,.66); k_=np.where(st>tetto_,tetto_/np.maximum(st,1e-6),1.); k_=np.where(picc[:,None,None],k_,1.); me_l=c.mean(2,keepdims=True); c=me_l+(c-me_l)*k_; c=np.where((picc&(c.mean((1,2))>.02))[:,None,None]&fred,c*.86,c)      # blu e verdi spenti (guado, robbia, ruggine), niente colori da plastica
into=((t==0)|(t==7)|(t==10))      # 8 = marmo levigato, 9 = bronzo
if (t==14).any(): fai('pelo',t==14,mate('pelo',None,1,bump=.0,ruvido=.82,sporco=.12,bordo=0))      # buoi e cavalli
fai('marmo',t==8,mate('marmo',None,1,ruvido=.30,sporco=.45,bordo=.012,marmo=True,satura=float(O.get('satura',1.1))))
if (t==12).any():      # segni del disegno (linee di misura): colore pieno, senza ombre
    ms=bpy.data.materials.new('segni'); ms.use_nodes=True; n_=ms.node_tree; n_.nodes.clear(); o_=n_.nodes.new('ShaderNodeOutputMaterial'); e_=n_.nodes.new('ShaderNodeEmission'); k_=n_.nodes.new('ShaderNodeVertexColor'); k_.layer_name='Col'; n_.links.new(k_.outputs[0],e_.inputs[0]); e_.inputs[1].default_value=1.25; n_.links.new(e_.outputs[0],o_.inputs[0]); fai('segni',t==12,ms)
if (t==13).any():      # dipinti a pennello (dipingi.py) sul muro: ogni riquadro sono due triangoli di fila, il colore pieno dice quale file
    CO0=D[:,6:9].reshape(-1,3,3)[:,0]; FI={(1,0,0):'cigno',(0,1,0):'paese0',(0,1,1):'paese1',(0,0,1):'ritratto0',(1,1,1):'ritratto1',(1,1,0):'anatra',(1,0,1):'pappagallo',(0,0,0):'pianta'}; Q_=np.where(t==13)[0]; Q_=Q_.reshape(-1,2); dice('dipinti',len(Q_))
    for chiave,file_ in FI.items():
        L_=[q for q in Q_ if tuple(int(round(float(x))) for x in CO0[q[0]])==chiave]
        if not L_: continue
        me=bpy.data.meshes.new('dip '+file_); VV=[]; UU=[]
        for q in L_:
            w=p[q].reshape(-1,3); a_,b_=w[0],w[1]; d_=b_-a_; z0_,z1_=w[:,2].min(),w[:,2].max(); VV+=[tuple(x) for x in w]; UU+=[(float(np.dot((x-a_)[:2],d_[:2])/max(1e-9,np.dot(d_[:2],d_[:2]))),float((x[2]-z0_)/(z1_-z0_))) for x in w]
        me.from_pydata(VV,[],[(i,i+1,i+2) for i in range(0,len(VV),3)]); uv=me.uv_layers.new(name='UV'); uv.data.foreach_set('uv',np.array(UU,np.float32).ravel()); ob=bpy.data.objects.new(me.name,me); sc.collection.objects.link(ob); ob.visible_shadow=False
        md=bpy.data.materials.new('dip '+file_); md.use_nodes=True; n_=md.node_tree; b_=n_.nodes['Principled BSDF']; im_=nodo(n_,'ShaderNodeTexImage'); im_.image=bpy.data.images.load(f'{os.path.dirname(SUP.rstrip("/"))}/lavoro/dipinti/{file_}.png'); im_.interpolation='Cubic'; b_.inputs['Roughness'].default_value=.62; b_.inputs['Specular IOR Level'].default_value=.25
        g_=nodo(n_,'ShaderNodeNewGeometry').outputs['Position']; r_=nodo(n_,'ShaderNodeTexNoise',ing={'Vector':g_,'Scale':38.,'Detail':6.,'Roughness':.65}); h_=nodo(n_,'ShaderNodeMapRange',ing={0:r_.outputs[0],1:.3,2:.7,3:.88,4:1.08}); m_=nodo(n_,'ShaderNodeVectorMath',operation='SCALE'); n_.links.new(im_.outputs[0],m_.inputs[0]); n_.links.new(h_.outputs[0],m_.inputs['Scale']); n_.links.new(m_.outputs[0],b_.inputs['Base Color']); u_=nodo(n_,'ShaderNodeBump',ing={'Strength':.35,'Distance':.002,'Height':r_.outputs[0]}); n_.links.new(u_.outputs[0],b_.inputs['Normal'])
        if file_ in('ritratto0','ritratto1','anatra','pappagallo','pianta'): n_.links.new(im_.outputs[1],b_.inputs['Alpha'])
        me.materials.append(md)
if (t==9).any(): fai('bronzo',t==9,mate('bronzo',None,1,ruvido=.42,sporco=.7,bordo=.008,metallo=.8,satura=1.05))
bassa=(p[:,:,2].max(1)-p[:,:,2].min(1)<.75)&(np.abs(fn[:,2])<.5)&(t!=10)      # bordi dei solai e soglie: niente intonaco caduto
C0_=O.get('conci0'); MT_=mate('travertino',None,1,conci=tuple(map(float,C0_.split(',')))+(False,),bump=.03,sporco=float(O.get('sporco0',.7)),bordo=.03,ruvido=.82) if C0_ else None      # Colosseo: il tipo 0 grande e' travertino a blocchi, non intonaco
fai('solai',into&grande&bassa,MT_ or mate('solai','plastered_wall_04',3.2,forza=1.,bump=.015,sporco=.95,bordo=.035,satura=1.05))
fai('intonaco',into&grande&~bassa,MT_ or mate('intonaco','plastered_wall_04',3.2,forza=.9,bump=.015,sporco=.75,bordo=.035,satura=float(O.get('satura',1.1)),vecchio=float(O.get('vecchio',1.))))
fai('oggetti',into&~grande,mate('oggetti','rough_plaster_03',1.5,forza=.25,bump=.002,sporco=.55,bordo=.012,ruvido=.75))
if 'stanza' in Z.files and len(Z['stanza']):      # pareti e soffitto della stanza (riduci2.py): intonaco e legno, senza ombra perche' il sole della scena entra dal lato aperto, come nel plastico
    Ds=Z['stanza']; ps=gira(Ds[:,0:3]).reshape(-1,3,3); ns=gira(Ds[:,3:6]).reshape(-1,3,3); cs=np.array(Ds[:,6:9],float).reshape(-1,3,3); ts=np.rint(Ds[:,9]).astype(int).reshape(-1,3)[:,0]
    mx=cs.max(2,keepdims=True); mn=cs.min(2,keepdims=True); st=(mx-mn)/np.maximum(mx,1e-6); cs=np.where(st>.6,mx-(mx-cs)*(.6+(st-.6)*.35)/np.maximum(st,1e-6),cs)
    for nm,ma_ in (('stanza',ts!=6),('soffitto',ts==6)):
        if not ma_.any(): continue
        os_=oggetto(nm,ps[ma_],cs[ma_],mate(nm,'plastered_wall_04',3.2,forza=.9,bump=.015,sporco=.75,bordo=.035,satura=float(O.get('satura',1.1)),vecchio=float(O.get('vecchio',1.))) if nm=='stanza' else mate(nm,'weathered_planks',2.,forza=.8,bump=.01,sporco=.7,bordo=.012,tetto=1.16),nor=ns[ma_]); os_.visible_shadow=False
# vetro antico: lastrine verdi-azzurre, poco trasparenti, appena ondulate
if (t==11).any():
    mv=bpy.data.materials.new('vetro'); mv.use_nodes=True; nt=mv.node_tree; b=nt.nodes['Principled BSDF']; co=nodo(nt,'ShaderNodeVertexColor',layer_name='Col'); nt.links.new(co.outputs[0],b.inputs['Base Color']); b.inputs['Roughness'].default_value=.16; b.inputs['Specular IOR Level'].default_value=.6; no=nodo(nt,'ShaderNodeTexNoise',ing={'Scale':11.,'Detail':2.}); bu=nodo(nt,'ShaderNodeBump',ing={'Distance':.012,'Height':no.outputs[0]}); nt.links.new(bu.outputs[0],b.inputs['Normal']); c[t==11]*=.62; fai('vetro',t==11,mv)
if O.get('fondo'):      # un piano sotto i pavimenti: dalle fessure delle soglie non si vede il vuoto
    x0,y0,x1,y1=[float(k) for k in (p[...,0].min(),p[...,1].min(),p[...,0].max(),p[...,1].max())]; z_=float(p[...,2].min())-.02 if O['fondo']=='min' else float(O['fondo']); q_=np.array([[[x0,y0,z_],[x1,y0,z_],[x1,y1,z_]],[[x0,y0,z_],[x1,y1,z_],[x0,y1,z_]]]); oggetto('fondo',q_,np.full((2,3,3),1.)*np.array([.20,.17,.135]),mate('fondo',None,1,ruvido=.9,sporco=.3,bordo=0))
# acqua
ma=bpy.data.materials.new('acqua'); ma.use_nodes=True; b=ma.node_tree.nodes['Principled BSDF']; b.inputs['Base Color'].default_value=(.03,.10,.10,1); b.inputs['Roughness'].default_value=.06; nt=ma.node_tree; no=nodo(nt,'ShaderNodeTexNoise',ing={'Vector':nodo(nt,'ShaderNodeNewGeometry').outputs['Position'],'Scale':5.5,'Detail':3.,'Distortion':.5}); bu=nodo(nt,'ShaderNodeBump',ing={'Distance':.03*float(O.get('onde',.3)),'Height':no.outputs[0]}); ca=nodo(nt,'ShaderNodeMix',data_type='RGBA',ing={0:nodo(nt,'ShaderNodeMapRange',ing={0:no.outputs[0],1:.35,2:.7,3:0.,4:1.}).outputs[0]}); ca.inputs[6].default_value=(.034,.092,.086,1); ca.inputs[7].default_value=(.050,.118,.108,1); nt.links.new(ca.outputs[2],b.inputs['Base Color']); nt.links.new(bu.outputs[0],b.inputs['Normal'])
if O.get('vasca'):      # vasca chiara vista dall'alto: acqua limpida sul fondo di marmo, con la rete di luce delle increspature (senza, sembra un tappeto verde)
    po=nodo(nt,'ShaderNodeNewGeometry').outputs['Position']; di=nodo(nt,'ShaderNodeTexNoise',ing={'Vector':po,'Scale':1.9,'Detail':3.}); sp_=nodo(nt,'ShaderNodeVectorMath',operation='MULTIPLY_ADD',ing={0:di.outputs['Color'],1:(.7,.7,0.),2:po}); vo=nodo(nt,'ShaderNodeTexVoronoi',feature='DISTANCE_TO_EDGE',ing={'Vector':sp_.outputs[0],'Scale':2.7}); re_=nodo(nt,'ShaderNodeMapRange',ing={0:vo.outputs[0],1:0.,2:.34,3:1.,4:0.}); re_.interpolation_type='SMOOTHSTEP'
    c1=nodo(nt,'ShaderNodeMix',data_type='RGBA',ing={0:no.outputs[0]}); c1.inputs[6].default_value=(.050,.190,.215,1); c1.inputs[7].default_value=(.085,.265,.285,1); c2=nodo(nt,'ShaderNodeMix',data_type='RGBA',ing={0:nodo(nt,'ShaderNodeMath',operation='MULTIPLY',ing={0:re_.outputs[0],1:.13}).outputs[0]}); nt.links.new(c1.outputs[2],c2.inputs[6]); c2.inputs[7].default_value=(.30,.56,.56,1); nt.links.new(c2.outputs[2],b.inputs['Base Color'])
if O.get('mare'):      # il mare: il colore delle onde e della schiuma viene dal plastico; lucido dov'e' scuro, opaco dov'e' schiuma
    po=nodo(nt,'ShaderNodeNewGeometry').outputs['Position']; vc=nodo(nt,'ShaderNodeVertexColor',layer_name='Col').outputs[0]; lu=nodo(nt,'ShaderNodeSeparateColor',ing={0:vc}).outputs[0]; m1=nodo(nt,'ShaderNodeTexNoise',ing={'Vector':nodo(nt,'ShaderNodeVectorMath',operation='MULTIPLY',ing={0:po,1:(1.6,.7,1.)}).outputs[0],'Scale':1.,'Detail':7.,'Roughness':.62,'Distortion':.7}).outputs[0]; m2=nodo(nt,'ShaderNodeTexNoise',ing={'Vector':po,'Scale':6.5,'Detail':4.,'Distortion':.4}).outputs[0]
    so_=nodo(nt,'ShaderNodeMath',operation='MULTIPLY_ADD',ing={0:m1,1:3.0,2:m2}).outputs[0]; bf=nodo(nt,'ShaderNodeBump',ing={'Distance':.11*float(O['mare']),'Strength':1.,'Height':so_}); sch=nodo(nt,'ShaderNodeMapRange',interpolation_type='SMOOTHSTEP',ing={0:lu,1:.10,2:.42,3:0.,4:1.}).outputs[0]; sc2=nodo(nt,'ShaderNodeMath',operation='MULTIPLY',ing={0:sch,1:nodo(nt,'ShaderNodeMapRange',ing={0:m2,1:.36,2:.60,3:.25,4:1.}).outputs[0]}).outputs[0]
    cq=nodo(nt,'ShaderNodeMix',data_type='RGBA',ing={0:nodo(nt,'ShaderNodeMapRange',ing={0:m1,1:.35,2:.68,3:0.,4:1.}).outputs[0]}); cq.inputs[6].default_value=(.012,.045,.058,1); cq.inputs[7].default_value=(.030,.092,.104,1); cs=nodo(nt,'ShaderNodeMix',data_type='RGBA',ing={0:sc2}); nt.links.new(cq.outputs[2],cs.inputs[6]); cs.inputs[7].default_value=(.62,.70,.72,1); nt.links.new(cs.outputs[2],b.inputs['Base Color']); nt.links.new(bf.outputs[0],b.inputs['Normal']); nt.links.new(nodo(nt,'ShaderNodeMapRange',ing={0:sc2,1:0.,2:1.,3:.10,4:.75}).outputs[0],b.inputs['Roughness'])
if O.get('fiume'):      # il Tevere: acqua torbida verde e bruna, increspature allungate lungo la corrente (z del plastico)
    lgo=min(1.,90./V['w'])      # nelle vedute larghe le increspature di un metro diventavano un grigio uniforme, come asfalto
    po=nodo(nt,'ShaderNodeNewGeometry').outputs['Position']; f1=nodo(nt,'ShaderNodeTexNoise',ing={'Vector':nodo(nt,'ShaderNodeVectorMath',operation='MULTIPLY',ing={0:po,1:(1.5,.55,1.)}).outputs[0],'Scale':lgo,'Detail':6.,'Roughness':.62,'Distortion':.8}).outputs[0]; f2=nodo(nt,'ShaderNodeTexNoise',ing={'Vector':nodo(nt,'ShaderNodeVectorMath',operation='MULTIPLY',ing={0:po,1:(7.,3.6,1.)}).outputs[0],'Scale':lgo,'Detail':4.,'Distortion':.6}).outputs[0]
    so_=nodo(nt,'ShaderNodeMath',operation='MULTIPLY_ADD',ing={0:f1,1:3.2,2:f2}).outputs[0]; bf=nodo(nt,'ShaderNodeBump',ing={'Distance':.085 if lgo>=1 else .030/lgo,'Strength':1.,'Height':so_}); cf=nodo(nt,'ShaderNodeMix',data_type='RGBA',ing={0:nodo(nt,'ShaderNodeMapRange',ing={0:f1,1:.35,2:.68,3:0.,4:1.}).outputs[0]}); cf.inputs[6].default_value=(.040,.046,.022,1) if lgo>=1 else (.050,.060,.026,1); cf.inputs[7].default_value=(.098,.088,.046,1) if lgo>=1 else (.120,.112,.048,1); nt.links.new(cf.outputs[2],b.inputs['Base Color']); nt.links.new(bf.outputs[0],b.inputs['Normal']); b.inputs['Roughness'].default_value=.09
    if O.get('fiume')=='piena':      # acqua ferma e torbida di una piena: specchio lento, giallo bruno, col cielo e le case riflessi (31 dicembre 2026; prima sembrava ghiaia)
        g1=nodo(nt,'ShaderNodeTexNoise',ing={'Vector':nodo(nt,'ShaderNodeVectorMath',operation='MULTIPLY',ing={0:po,1:(.55,.95,1.)}).outputs[0],'Scale':1.,'Detail':3.,'Roughness':.5,'Distortion':.9}).outputs[0]; g2=nodo(nt,'ShaderNodeTexNoise',ing={'Vector':nodo(nt,'ShaderNodeVectorMath',operation='MULTIPLY',ing={0:po,1:(2.2,3.8,1.)}).outputs[0],'Scale':1.,'Detail':2.,'Distortion':.5}).outputs[0]; g3=nodo(nt,'ShaderNodeTexNoise',ing={'Vector':po,'Scale':.045,'Detail':5.,'Roughness':.6,'Distortion':1.2}).outputs[0]
        ha=nodo(nt,'ShaderNodeMath',operation='MULTIPLY_ADD',ing={0:g1,1:2.6,2:g2}).outputs[0]; bp=nodo(nt,'ShaderNodeBump',ing={'Distance':.020*float(O.get('onde',1)),'Strength':1.,'Height':ha}); cp=nodo(nt,'ShaderNodeMix',data_type='RGBA',ing={0:nodo(nt,'ShaderNodeMapRange',ing={0:g3,1:.36,2:.66,3:0.,4:1.}).outputs[0]}); cp.inputs[6].default_value=(.092,.074,.040,1); cp.inputs[7].default_value=(.150,.118,.066,1); nt.links.new(cp.outputs[2],b.inputs['Base Color']); nt.links.new(bp.outputs[0],b.inputs['Normal']); b.inputs['Roughness'].default_value=.045
if O.get('getto'):      # acqua che cade: dove la superficie e' ripida diventa bianca, a fili, bucata; quella in piano resta acqua, piu' chiara
    ge=nodo(nt,'ShaderNodeNewGeometry'); nz_=nodo(nt,'ShaderNodeMath',operation='ABSOLUTE',ing={0:nodo(nt,'ShaderNodeSeparateXYZ',ing={0:ge.outputs['True Normal']}).outputs[2]}).outputs[0]; rip=nodo(nt,'ShaderNodeMapRange',interpolation_type='SMOOTHSTEP',ing={0:nz_,1:.70,2:.985,3:1.,4:0.}).outputs[0]
    def rmp(x,a_,b_,c_,d_): return nodo(nt,'ShaderNodeMapRange',interpolation_type='SMOOTHSTEP',ing={0:x,1:a_,2:b_,3:c_,4:d_}).outputs[0]
    fi=nodo(nt,'ShaderNodeTexNoise',ing={'Vector':nodo(nt,'ShaderNodeVectorMath',operation='MULTIPLY',ing={0:ge.outputs['Position'],1:(6.,6.,.55)}).outputs[0],'Scale':1.,'Detail':7.,'Roughness':.68,'Distortion':.4}).outputs[0]; lw=nodo(nt,'ShaderNodeLayerWeight',ing={0:.42}).outputs['Facing']
    cb=nodo(nt,'ShaderNodeMix',data_type='RGBA',ing={0:rmp(fi,.36,.60,0.,1.)}); cb.inputs[6].default_value=(.36,.52,.58,1); cb.inputs[7].default_value=(.90,.95,.97,1); cp=nodo(nt,'ShaderNodeMix',data_type='RGBA',ing={0:no.outputs[0]}); cp.inputs[6].default_value=(.045,.150,.175,1); cp.inputs[7].default_value=(.085,.225,.245,1); cm=nodo(nt,'ShaderNodeMix',data_type='RGBA',ing={0:rip}); nt.links.new(cp.outputs[2],cm.inputs[6]); nt.links.new(cb.outputs[2],cm.inputs[7]); nt.links.new(cm.outputs[2],b.inputs['Base Color'])
    fo_=nodo(nt,'ShaderNodeMath',operation='SUBTRACT',ing={0:nodo(nt,'ShaderNodeMath',operation='MULTIPLY_ADD',ing={0:fi,1:2.2,2:-.22}).outputs[0],1:nodo(nt,'ShaderNodeMath',operation='MULTIPLY',ing={0:lw,1:.62}).outputs[0]}).outputs[0]; op_=rmp(fo_,.18,.62,.10,.96); al_=nodo(nt,'ShaderNodeMath',operation='SUBTRACT',ing={0:1.,1:nodo(nt,'ShaderNodeMath',operation='MULTIPLY',ing={0:rip,1:nodo(nt,'ShaderNodeMath',operation='SUBTRACT',ing={0:1.,1:op_}).outputs[0]}).outputs[0]}).outputs[0]; nt.links.new(al_,b.inputs['Alpha']); nt.links.new(rmp(rip,0.,1.,.07,.55),b.inputs['Roughness'])
if O.get('lago'):      # acqua ferma vista da lontano (31 dicembre 2026): il colore del plastico dice quanto e' fonda, il vento fa chiazze lucide e chiazze opache; niente piu' una tinta sola
    pl2_=nodo(nt,'ShaderNodeNewGeometry').outputs['Position']; vq_=nodo(nt,'ShaderNodeVertexColor',layer_name='Col').outputs[0]; old_=b.inputs['Base Color'].links[0].from_socket
    def nl2(sx_,sy_,de_,di_=.6): return nodo(nt,'ShaderNodeTexNoise',ing={'Vector':nodo(nt,'ShaderNodeVectorMath',operation='MULTIPLY',ing={0:pl2_,1:(sx_,sy_,1.)}).outputs[0],'Scale':1.,'Detail':de_,'Roughness':.62,'Distortion':di_}).outputs[0]
    def rm2(x_,a_,b_,c_,d_): return nodo(nt,'ShaderNodeMapRange',interpolation_type='SMOOTHSTEP',ing={0:x_,1:a_,2:b_,3:c_,4:d_}).outputs[0]
    n1_=nl2(.018,.045,7.); n2_=nl2(.09,.30,6.,1.); n3_=nl2(.9,2.6,5.); fa2_=nodo(nt,'ShaderNodeMath',operation='MULTIPLY',ing={0:rm2(n1_,.36,.64,.86,1.17),1:nodo(nt,'ShaderNodeMath',operation='MULTIPLY',ing={0:rm2(n2_,.34,.66,.89,1.12),1:rm2(n3_,.3,.7,.90,1.12)}).outputs[0]}).outputs[0]
    cl_=nodo(nt,'ShaderNodeVectorMath',operation='SCALE'); nt.links.new(vq_,cl_.inputs[0]); nt.links.new(fa2_,cl_.inputs['Scale'])
    if O.get('getto'): mg_=nodo(nt,'ShaderNodeMix',data_type='RGBA',ing={0:rip}); nt.links.new(cl_.outputs[0],mg_.inputs[6]); nt.links.new(old_,mg_.inputs[7]); nt.links.new(mg_.outputs[2],b.inputs['Base Color'])
    else: nt.links.new(cl_.outputs[0],b.inputs['Base Color'])
    ro2_=rm2(n1_,.40,.62,.07,.30)
    if not O.get('getto'): nt.links.new(ro2_,b.inputs['Roughness'])
    bz_=nodo(nt,'ShaderNodeBump',ing={'Distance':.10,'Strength':1.,'Height':nodo(nt,'ShaderNodeMath',operation='MULTIPLY_ADD',ing={0:n3_,1:.6,2:nl2(3.,7.,4.)}).outputs[0]}); nt.links.new(bz_.outputs[0],b.inputs['Normal'])
fai('acqua',t==5,ma)
if O.get('sfondo'):      # la citta' del sito dietro la scena (roma-geo.py): sfondo=<file>,<giro in radianti>[,<rovina 0-1>] (31 dicembre 2026). Colori della citta'; tegole, conci e macchie si disegnano sul posto: u lungo il muro o la gronda, v in alto, in metri
    fs_,gs_,rv_s=(O['sfondo'].split(',')+['0','0'])[:3]; gs_=float(gs_); rv_s=float(rv_s); S_=np.load(fs_)['b'].astype(np.float32).reshape(-1,3,10); gi_=lambda q: np.stack([q[...,0]*math.cos(gs_)+q[...,2]*math.sin(gs_),q[...,0]*math.sin(gs_)-q[...,2]*math.cos(gs_),q[...,1]],-1)      # come il gruppo girato della Curia, poi z in alto
    def msf(nome,L_,A_,quale):
        ms_=bpy.data.materials.new(nome); ms_.use_nodes=True; ns_=ms_.node_tree; lk=ns_.links.new; bs_=ns_.nodes['Principled BSDF']; bs_.inputs['Roughness'].default_value=.9; M_=lambda op,a,b=0.: (lambda n: ([lk(q,n.inputs[k]) if hasattr(q,'links') else setattr(n.inputs[k],'default_value',q) for k,q in ((0,a),(1,b))],n.outputs[0])[1])(nodo(ns_,'ShaderNodeMath',operation=op))
        uv=nodo(ns_,'ShaderNodeSeparateXYZ',ing={0:nodo(ns_,'ShaderNodeUVMap',uv_map='uvs').outputs[0]}); u_,v_=M_('DIVIDE',uv.outputs[0],L_),M_('DIVIDE',uv.outputs[1],A_); fv=M_('FLOOR',v_); u2=M_('ADD',u_,M_('MULTIPLY',M_('MODULO',fv,2.),.5)) if quale=='conci' else u_; fu_,fr,fz=M_('FLOOR',u2),M_('FRACT',u2),M_('FRACT',v_)
        cv_=nodo(ns_,'ShaderNodeCombineXYZ',ing={0:fu_,1:fv}); wn=nodo(ns_,'ShaderNodeTexWhiteNoise',noise_dimensions='2D',ing={0:cv_.outputs[0]}).outputs[0]; pos=nodo(ns_,'ShaderNodeNewGeometry').outputs['Position']; ru_=nodo(ns_,'ShaderNodeTexNoise',ing={'Vector':pos,'Scale':.35,'Detail':8.,'Roughness':.68}).outputs[0]
        k_=M_('MULTIPLY',nodo(ns_,'ShaderNodeMapRange',ing={0:ru_,1:.3,2:.7,3:.74,4:1.12}).outputs[0],nodo(ns_,'ShaderNodeMapRange',ing={0:wn,1:0.,2:1.,3:.72 if quale=='tegole' else .90,4:1.16 if quale=='tegole' else 1.05}).outputs[0]); h_=None
        if quale=='tegole': co_=M_('SQRT',M_('MAXIMUM',M_('SUBTRACT',1.,M_('POWER',M_('MULTIPLY',M_('SUBTRACT',fr,.5),3.4),2.)),0.)); h_=M_('ADD',M_('MULTIPLY',co_,.07),M_('MULTIPLY',M_('SUBTRACT',1.,fz),.03)); k_=M_('MULTIPLY',k_,M_('ADD',.62,M_('MULTIPLY',co_,.42)))
        if quale=='conci': gx=M_('LESS_THAN',M_('MINIMUM',fr,M_('SUBTRACT',1.,fr)),.014/L_); gy=M_('LESS_THAN',M_('MINIMUM',fz,M_('SUBTRACT',1.,fz)),.014/A_); g_=M_('MAXIMUM',gx,gy); k_=M_('MULTIPLY',k_,M_('SUBTRACT',1.,M_('MULTIPLY',g_,.38)))
        mx_=nodo(ns_,'ShaderNodeMix',data_type='RGBA',blend_type='MULTIPLY',ing={0:1.}); lk(nodo(ns_,'ShaderNodeVertexColor',layer_name='Col').outputs[0],mx_.inputs[6]); lk(k_,mx_.inputs[7]); us_=mx_.outputs[2]
        if rv_s:      # anni tardi: muschio e colature; dai tetti mancano pezzi
            r2=nodo(ns_,'ShaderNodeTexNoise',ing={'Vector':pos,'Scale':.16,'Detail':7.,'Roughness':.62}).outputs[0]; mu=nodo(ns_,'ShaderNodeMapRange',ing={0:r2,1:.62-.30*rv_s,2:.70-.18*rv_s,3:0.,4:.85 if quale=='tegole' else .32}).outputs[0]; m2=nodo(ns_,'ShaderNodeMix',data_type='RGBA',ing={7:(.10,.105,.045,1) if quale=='tegole' else (.13,.115,.085,1)}); lk(mu,m2.inputs[0]); lk(us_,m2.inputs[6]); us_=m2.outputs[2]
            if quale=='tegole': r3=nodo(ns_,'ShaderNodeTexNoise',ing={'Vector':nodo(ns_,'ShaderNodeVectorMath',operation='SNAP',ing={0:pos,1:(.45,.45,.45)}).outputs[0],'Scale':.13,'Detail':5.,'Roughness':.7}).outputs[0]; lk(M_('LESS_THAN',r3,.66-.34*rv_s),bs_.inputs['Alpha'])
        lk(us_,bs_.inputs['Base Color'])
        if h_ is not None: bu_=nodo(ns_,'ShaderNodeBump',ing={'Strength':.9,'Distance':1.}); lk(h_,bu_.inputs['Height']); lk(bu_.outputs[0],bs_.inputs['Normal'])
        return ms_
    n_=S_[:,0,3:6]; e1=np.cross(np.array([0,1,0],np.float32),n_); l_=np.linalg.norm(e1,axis=1); e1=np.where(l_[:,None]>1e-3,e1/np.maximum(l_,1e-6)[:,None],np.array([1,0,0],np.float32)); e2=np.cross(n_,e1); UV_=np.stack([np.einsum('nij,nj->ni',S_[...,:3],e1),np.einsum('nij,nj->ni',S_[...,:3],e2)],-1); ts_=np.rint(S_[:,0,9]).astype(int); vt=np.abs(n_[:,1])<.35
    for nome,k_,L_,A_,qu in (('sfondo tegole',ts_==4,.42,.55,'tegole'),('sfondo conci',np.isin(ts_,(0,1,8))&vt,1.35,.60,'conci'),('sfondo',~(ts_==4)&~(np.isin(ts_,(0,1,8))&vt),1.2,1.2,'altro')):
        if not k_.any(): continue
        dice(nome,int(k_.sum())); ob_=oggetto(nome,gi_(S_[k_][...,:3]),S_[k_][...,6:9],msf(nome,L_,A_,qu),nor=gi_(S_[k_][...,3:6])); me_=(ob_ or bpy.data.objects[nome]).data; lu=me_.uv_layers.new(name='uvs'); assert len(me_.loops)==k_.sum()*3; vi=np.empty(len(me_.loops),np.int32); me_.loops.foreach_get('vertex_index',vi); co_=np.empty(len(me_.vertices)*3,np.float32); me_.vertices.foreach_get('co',co_); lu.data.foreach_set('uv',UV_[k_].reshape(-1).astype(np.float32))
# ---- tegole vere: tegola piana col bordo e coppo sul giunto, fila per fila, su ogni falda
def falde():
    k=np.where(t==4)[0]; i=0; out=[]
    while i<len(k):
        a=k[i]
        if i+1<len(k) and k[i+1]==a+1 and np.allclose(p[a,0],p[a+1,0],atol=1e-3) and np.allclose(p[a,2],p[a+1,1],atol=1e-3): out.append((np.array([p[a,0],p[a,1],p[a,2],p[a+1,2]]),cc[a])); i+=2
        else: out.append((p[a],cc[a])); i+=1
    return out
COTTO=np.median(cc[t==4],0) if (t==4).any() else np.array([.4,.2,.12]); COTTO=COTTO/COTTO.mean()      # i tetti sono tutti dello stesso cotto: la tinta del plastico conta per un terzo
if O.get('piatti') and (t==4).any():      # tetti lontani (vedute di tutta la citta'): niente tegole una per una; la tinta e' quella delle tegole vere, un tono diverso per falda
    q_=t==4; m_=c[q_].mean(1); g_=m_.mean(1,keepdims=True); pn_=np.round(fn[q_]*[7,7,7]+p[q_].mean(1)/[4.,4.,2.5]).astype(np.int64); h_=np.abs((pn_@np.array([73856093,19349663,83492791]))%997)/997.; b_=m_*.45+COTTO*g_*.55; b_=np.clip(b_.mean(1,keepdims=True)+(b_-b_.mean(1,keepdims=True))*.95,.01,1)*np.array([1.04,.95,.84]); b_*=(.175/b_.mean(1,keepdims=True))*np.clip(g_/.2,.8,1.2); b_*=(.80+.42*h_)[:,None]
    if O.get('tettiv'): v_=float(O['tettiv']); h2=((h_*997*31+7)%991)/991.; b_=b_*(1-v_*h2[:,None]**2*.8*(1-np.array([.80,1.06,1.22])))*(1+v_*(h_[:,None]-.5)*.4)
    c[q_]=b_[:,None,:]
    fai('tegolep',q_,mate('tegolep','clay_roof_tiles_03',float(O['piatti']),forza=.85,bump=.05,ruvido=.9,sporco=.6,bordo=0)); t=np.where(q_,-1,t)
TV=float(O.get('tettiv',0))
if TV and (t==4).any():      # i tetti fatti di sole falde (vedute larghe): cotto meno acceso, ogni falda col suo tono (31 dicembre 2026)
    k4=np.where(t==4)[0]; p4=p[k4]; n4=np.cross(p4[:,1]-p4[:,0],p4[:,2]-p4[:,0]); n4/=np.maximum(np.linalg.norm(n4,axis=1),1e-9)[:,None]; d4=(n4*p4[:,0]).sum(1); h4=(np.rint(n4[:,0]*14)*73856093+np.rint(n4[:,1]*14)*19349663+np.rint(d4*1.2)*83492791).astype(np.int64)
    a4=(np.abs(h4)%997)/997.; b4=(np.abs(h4*31+7)%991)/991.; g4=c[k4].mean(2,keepdims=True); c4=(g4+(c[k4]-g4)*.70)*(.80*(1+TV*(a4-.5)*.5))[:,None,None]; w4=(TV*b4**2.2*.75)[:,None,None]; c[k4]=np.clip(c4*(1-w4)+g4*np.array([.74,.66,.54])*w4,.004,1)
def tetto_suo(q):      # ogni falda ha la sua eta': cotto nuovo, scolorito, scurito dai licheni
    k_=np.round(q/[5.,5.,3.]).astype(np.int64)@np.array([73856093,19349663,83492791]); h1=(np.abs(k_)%997)/997.; h2=(np.abs(k_*31+7)%991)/991.; f_=np.array([1.,1.,1.])*(1+TV*(h1-.5)*.75)
    return f_*(np.array([1.,1.,1.])*(1-TV*h2**2*.8)+np.array([.80,1.06,1.22])*TV*h2**2*.8)
PASSO,FILA=map(float,O.get('tegola','.46,.52').split(',')); KT=PASSO/.46
F=falde(); Q=[]; QC=[]; sotto=[]; sottoc=[]; ORLI=[]
cx,cy=V['cx'],-V['cz']; ELE=math.radians(V.get('el',48)); PV=V.get('p')
def inquadra(q,m=.04):
    if PV:
        g_=q[:,1]+PV['z']; tg=math.tan(math.radians(PV['fov'])/2); return (g_>-1)&(np.abs(q[:,0]-PV['x'])<np.maximum(g_,0)*tg*1.15+1.5)
    return nel_quadro(q,.5+m,.5+m)
for q,col in F:
    nn=np.cross(q[1]-q[0],q[2]-q[0]); l=np.linalg.norm(nn)
    if l<1e-6 or l/max(np.linalg.norm(q[i]-q[i-1]) for i in range(len(q)))<.2: continue      # le strisce sottili sono i coppi gia' modellati del plastico (casa del Menandro): qui i coppi si rifanno
    nn=nn/l; nn=nn if nn[2]>0 else -nn
    if nn[2]<.3 or nn[2]>.9999: sotto+=[q[[0,1,2]]]; sottoc+=[np.tile(col,(3,1))]; continue
    d=np.array([0,0,-1.])+nn*nn[2]; d/=np.linalg.norm(d); u=np.cross(d,nn); o=q[0]; U=(q-o)@u; W=(q-o)@d
    for tr in ([0,1,2],[0,2,3])[:len(q)-2]: sotto.append(q[tr]-nn*.03); sottoc.append(np.tile(col*.45,(3,1)))
    ui=np.arange(U.min()+PASSO/2,U.max(),PASSO); wi=np.arange(W.min()+FILA/2,W.max()+.1,FILA); a,b2=np.meshgrid(ui,wi); a=a.ravel(); b2=b2.ravel()
    dentro=np.ones(len(a),bool); poly=np.stack([U,W],1); ar=np.sign(sum(poly[i][0]*poly[(i+1)%len(poly)][1]-poly[(i+1)%len(poly)][0]*poly[i][1] for i in range(len(poly))))
    for i in range(len(poly)):
        x0,y0=poly[i]; x1,y1=poly[(i+1)%len(poly)]; le=math.hypot(x1-x0,y1-y0)
        if le>1e-6: dentro&=(((x1-x0)*(b2-y0)-(y1-y0)*(a-x0))*ar/le)>-.12
    a=a[dentro]; b2=b2[dentro]; ce=o+a[:,None]*u+b2[:,None]*d; vic=inquadra(ce); a=a[vic]; b2=b2[vic]; m=len(a)
    if m==0: continue
    for i_ in range(len(q)): ORLI.append((q[i_],q[(i_+1)%len(q)],nn,q.mean(0),bool(max(W[i_],W[(i_+1)%len(q)])<W.min()+.06),col))      # per i coppi di colmo
    di_=float(O.get('disordine',1)); a=a+rng.normal(0,.008*di_,m); b2=b2+rng.normal(0,.014*di_,m); gi=rng.normal(0,.018*di_,m); su2=np.abs(rng.normal(0,.008*di_,m))
    ton=np.clip(rng.normal(1,.13,m),.6,1.4); vecchio=rng.random(m); base=np.tile(col*.33+COTTO*col.mean()*.67,(m,1)); gr=base.mean(1,keepdims=True); sa=(base.max(1)-base.min(1)).mean()/max(1e-6,base.max(1).mean()); base=np.clip(gr+(base-gr)*np.clip((.60 if TV else .74)/max(sa,.05),.6,1.8),.01,1); base=base*np.array([1.04,.95,.84]); base*=.19/base.mean()*np.clip(gr.mean()/.2,.8,1.25); base=base*(tetto_suo(q.mean(0)) if TV else 1.); tc=base*ton[:,None]; pal=vecchio>.88; tc[pal]=tc[pal]*.72+np.array([.30,.20,.12])*.34; scu=vecchio<.12; tc[scu]=tc[scu]*np.array([.62,.66,.68])
    def pt(da,db,h): 
        x=da*np.cos(gi)-db*np.sin(gi)+a; y=da*np.sin(gi)+db*np.cos(gi)+b2; return o+x[:,None]*u+y[:,None]*d+(h+su2)[:,None]*nn if np.ndim(h) else o+x[:,None]*u+y[:,None]*d+(h+su2)[:,None]*nn
    z=np.zeros(m); w2=PASSO/2-.012; l2=FILA/2+.045
    A1,B1,C1,D1=pt(z-w2,z-l2,.005),pt(z+w2,z-l2,.005),pt(z+w2,z+l2,.045),pt(z-w2,z+l2,.045); Q.append(np.stack([D1,C1,B1,A1],1)); QC.append(tc); E1,F1=pt(z+w2,z+l2,.0),pt(z-w2,z+l2,.0); Q.append(np.stack([F1,E1,C1,D1],1)); QC.append(tc*.8)
    ck=np.clip(rng.normal(1,.15,m),.6,1.45)[:,None]*tc/np.maximum(ton[:,None],.6); an=np.linspace(0,math.pi,7); x0=PASSO/2
    for i in range(6):
        r1,r2=.082*KT,.100*KT; aa,bb=an[i],an[i+1]
        Q.append(np.stack([pt(z+x0+r1*math.cos(aa),z-l2,.02+r1*math.sin(aa)),pt(z+x0+r1*math.cos(bb),z-l2,.02+r1*math.sin(bb)),pt(z+x0+r2*math.cos(bb),z+l2,.045+r2*math.sin(bb)),pt(z+x0+r2*math.cos(aa),z+l2,.045+r2*math.sin(aa))],1)[:,::-1]); QC.append(ck)
# ---- coppi di colmo (30 dicembre 2026): su ogni orlo alto e su ogni spigolo fra due falde che si danno le spalle; numeri a caso suoi
if ORLI and O.get('colmi','1')!='0':
    r9=np.random.default_rng(23); fatti=[]; nc=0; E0=np.array([o_[0] for o_ in ORLI]); E1=np.array([o_[1] for o_ in ORLI])
    for i_,(a_,b_,nn_,c_,alto_,col_) in enumerate(ORLI):
        le=np.linalg.norm(b_-a_)
        if le<1.: continue
        g_=np.where(((np.linalg.norm(E0-b_,axis=1)<.12)&(np.linalg.norm(E1-a_,axis=1)<.12))|((np.linalg.norm(E0-a_,axis=1)<.12)&(np.linalg.norm(E1-b_,axis=1)<.12)))[0]; g_=[k for k in g_ if k!=i_ and np.dot(ORLI[k][2],nn_)<.995]
        su_=nn_
        if g_:
            if np.dot(ORLI[g_[0]][3]-a_,nn_)>-.02: continue      # compluvio: niente colmo
            su_=nn_+ORLI[g_[0]][2]
        elif not alto_: continue
        else: su_=nn_*.5+np.array([0,0,1.])
        me_=(a_+b_)/2
        if any(np.linalg.norm(me_-q_)<.4 for q_ in fatti): continue
        fatti.append(me_); e_=(b_-a_)/le; su_=su_-e_*np.dot(su_,e_); su_/=np.linalg.norm(su_); la_=np.cross(e_,su_); n_=max(2,int(round(le/.44))); t_=(np.arange(n_)+.5)/n_*le; ce=a_+t_[:,None]*e_; v_=inquadra(ce); ce=ce[v_]; m=len(ce)
        if m==0: continue
        if e_[2]<-.02 or (abs(e_[2])<=.02 and r9.random()<.5): e_=-e_      # il coppo di sopra copre quello di sotto
        ce=ce+la_*r9.normal(0,.010,m)[:,None]+su_*r9.normal(.012,.008,m)[:,None]; gi=r9.normal(0,.030,m)[:,None]; dir_=e_*np.cos(gi)+la_*np.sin(gi); lat=la_*np.cos(gi)-e_*np.sin(gi); an=np.linspace(-.25,math.pi+.25,9); base=np.clip(COTTO*.19*np.clip(np.mean(col_)/.2,.8,1.25),.01,1)*np.array([1.04,.95,.84]); tn=np.clip(r9.normal(1.02,.17,m),.6,1.5)[:,None]*base; pal=r9.random(m)>.88; tn[pal]=tn[pal]*.72+np.array([.30,.20,.12])*.34; nc+=m
        for i in range(8):
            def pc(an_,l_,r_,h_): return ce+dir_*l_+lat*(r_*math.cos(an_))+su_*(r_*math.sin(an_)+h_)
            Q.append(np.stack([pc(an[i],-.25,.150,.030),pc(an[i+1],-.25,.150,.030),pc(an[i+1],.25,.125,.0),pc(an[i],.25,.125,.0)],1)); QC.append(tn)
            Q.append(np.stack([pc(an[i],-.25,.150,.030),pc(an[i+1],-.25,.150,.030),pc(an[i+1],-.25,.122,.030),pc(an[i],-.25,.122,.030)],1)); QC.append(tn*.6)
    dice('coppi di colmo',nc)
if Q:
    Q=np.concatenate(Q); QC=np.concatenate(QC); dice('tegole, facce',len(Q)); mt=mate('tegole','clay_roof_tiles_03',2.6,forza=.0,bump=0,sporco=.8,bordo=0,ruvido=.88); oggetto('tegole',Q,np.repeat(QC[:,None],4,1),mt); oggetto('sotto',np.array(sotto),np.array(sottoc),mt)
if O.get('erba') and prato_.any():      # erba vera a ciuffi (erba3d.py), solo dentro l'inquadratura; numeri a caso suoi, per non spostare gli altri
    sys.path.insert(0,os.path.dirname(os.path.abspath(__file__))); import erba3d
    def in_vista(q): return nel_quadro(q,.53,.55)
    lp=p[prato_].reshape(-1,3); b0,b1=lp.min(0)-.3,lp.max(0)+.3; vi_=~prato_&~foglie&(cen[:,0]>b0[0]-8)&(cen[:,0]<b1[0]+8)&(cen[:,1]>b0[1]-8)&(cen[:,1]<b1[1]+8)&(cen[:,2]<b1[2]+6); so_=.003
    while (vi_&(area>so_)).sum()>500000: so_*=1.6      # l'albero delle distanze costa memoria
    erba3d.semina(p[prato_],p[vi_&(area>so_)],cc[prato_].mean(0)*np.array([.80,.72,.62]),float(O['erba']),np.random.default_rng(11),dice,alt=float(O.get('erbalta',.17)),vista=in_vista,largo=float(O.get('erbalargo',.10)))
if J.get('alberi'):      # le piante del modello sono solo posti: tronco, rami e foglie nascono qui
    sys.path.insert(0,os.path.dirname(os.path.abspath(__file__))); import vero3d
    vero3d.alberi(J['alberi'],nodo,nel_quadro,sc.collection,dice,float(O.get('fronde',1)))
# ---- foglie: al posto delle palline, foglie sparse sulla loro buccia e dentro
if foglie.any():
    fp=p[foglie]; fc=cc[foglie]; fa=area[foglie]; pr=fa/fa.sum(); fg_=float(O.get('foglia',1)); nf=int(min(900000,fa.sum()*float(O.get('fogliame',70)))); k=rng.choice(len(fp),nf,p=pr); r1=np.sqrt(rng.random(nf))[:,None]; r2=rng.random(nf)[:,None]; pp=fp[k,0]*(1-r1)+fp[k,1]*r1*(1-r2)+fp[k,2]*r1*r2; pp=pp+rng.normal(0,.10*fg_,(nf,3)); dn=fn[foglie][k]+rng.normal(0,.7,(nf,3)); dn/=np.linalg.norm(dn,axis=1)[:,None]; ax=np.cross(dn,rng.normal(0,1,(nf,3))); ax/=np.linalg.norm(ax,axis=1)[:,None]; bx=np.cross(dn,ax); s=(rng.uniform(.05,.10,nf)*fg_)[:,None]
    fq=np.stack([pp-ax*s*1.5,pp-bx*s*.62,pp+ax*s*1.5,pp+bx*s*.62],1); cf=fc[k]*np.array([.62,.72,.55])*np.clip(rng.normal(1,.28,nf),.4,1.8)[:,None]; gial=rng.random(nf)>.93; cf[gial]*=np.array([1.7,1.25,.8])
    mf=bpy.data.materials.new('foglie'); mf.use_nodes=True; nt=mf.node_tree; nt.nodes.clear(); us=nodo(nt,'ShaderNodeOutputMaterial'); co=nodo(nt,'ShaderNodeVertexColor',layer_name='Col'); di=nodo(nt,'ShaderNodeBsdfDiffuse',ing={0:co.outputs[0]}); tl=nodo(nt,'ShaderNodeBsdfTranslucent',ing={0:co.outputs[0]}); mx=nodo(nt,'ShaderNodeMixShader',ing={0:.38}); nt.links.new(di.outputs[0],mx.inputs[1]); nt.links.new(tl.outputs[0],mx.inputs[2]); nt.links.new(mx.outputs[0],us.inputs[0])
    oggetto('foglie',fq,np.repeat(cf[:,None],4,1),mf); dice('foglie',nf)
if ROV and O.get('erbacce','1')!='0':
    bo_=np.isin(t,[0,1,2,7,8,10])&(cen[:,2]>1.2)&(np.hypot(cen[:,0],cen[:,1])<float(O.get('rovinar',122)))&(fn[:,2]>-.2)&((fn[:,2]>.6)|(np.abs(fn[:,2])<.5))
    for q in [tuple(map(float,q.split(','))) for q in O.get('rovinano','').split(';') if q]: bo_&=~((cen[:,0]>q[0])&(cen[:,0]<q[1])&(-cen[:,1]>q[2])&(-cen[:,1]<q[3]))
    er=rovina3d.erbacce(p,fn,area,bo_,float(O.get('erbacce',ROV*22)),np.random.default_rng(23),dice,rov_vista)
    if er:
        me_=bpy.data.materials.new('foglie erbacce'); me_.use_nodes=True; nt=me_.node_tree; nt.nodes.clear(); us=nodo(nt,'ShaderNodeOutputMaterial'); co=nodo(nt,'ShaderNodeVertexColor',layer_name='Col'); di=nodo(nt,'ShaderNodeBsdfDiffuse',ing={0:co.outputs[0]}); tl=nodo(nt,'ShaderNodeBsdfTranslucent',ing={0:co.outputs[0]}); mx=nodo(nt,'ShaderNodeMixShader',ing={0:.32}); nt.links.new(di.outputs[0],mx.inputs[1]); nt.links.new(tl.outputs[0],mx.inputs[2]); nt.links.new(mx.outputs[0],us.inputs[0]); oggetto('foglie erbacce',er[0],er[1],me_)
# ---- oggetti di strada
if O.get('oggetti'):
    sys.path.insert(0,os.path.dirname(os.path.abspath(__file__))); import oggetti3d; MO={'coccio':('rough_plaster_03',.8,.35),'vimini':(None,1,0),'legno':('weathered_planks',1.2,.8)}
    for k_,(g_,c_) in oggetti3d.tutto(json.load(open(O['oggetti']))).items():
        a_=g_.reshape(-1,3); b_=np.stack([a_[:,0]*math.cos(RI)+a_[:,2]*math.sin(RI),a_[:,0]*math.sin(RI)-a_[:,2]*math.cos(RI),a_[:,1]],1).reshape(g_.shape); s_,m_,f_=MO[k_]; dice('oggetti',k_,len(g_)); oggetto('ogg_'+k_,b_,np.repeat(c_[:,None],4,1),mate('ogg_'+k_,s_,m_,forza=f_,bump=.004 if s_ else 0,sporco=.5,bordo=0,ruvido=.9))
# ---- persone
mp=mate('persone',None,1,bump=0,sporco=.5,bordo=0,ruvido=.88,satura=1.)
def stoffe(cv,xyz):      # cv, xyz: colori e posti dei vertici. Pelle e capelli restano; il rosso del plastico diventa robbia, ruggine, ocra
    tinte=np.array([[.34,.105,.055],[.40,.20,.085],[.29,.13,.075],[.43,.30,.155],[.24,.17,.115],[.30,.10,.07]]); st=np.ones(len(cv),np.float32); pel=np.linalg.norm(cv-np.array([.67,.35,.19]),axis=1)<.09; scu=cv.max(1)<.17; st[pel|scu]=0; bul=np.abs(cv-np.array([.815,.745,.644])).max(1)<.012; iri=np.abs(cv-np.array([.0232,.0103,.0052])).max(1)<.004; lab=(np.abs(cv-np.array([.392,.138,.102])).max(1)<.012)|(np.abs(cv-np.array([.392,.065,.048])).max(1)<.012)|(np.abs(cv-np.array([.333,.107,.076])).max(1)<.012)|(np.abs(cv-np.array([.337,.051,.040])).max(1)<.012); st[bul|iri|lab]=0
    ro=(np.abs(cv-np.array([.48,.09,.05])).max(1)<.05); bi=(cv.min(1)>.5)&~bul; gi_=(np.abs(cv-np.array([.58,.46,.26])).max(1)<.05); te=(np.abs(cv-np.array([.16,.25,.24])).max(1)<.05); k=0; cv=cv.copy()
    resta=np.where(ro)[0]
    while len(resta):      # una figura per volta: i vertici rossi vicini fra loro
        o_=xyz[resta[0]]; d_=np.abs(xyz[resta]-o_); q=(d_[:,0]<.75)&(d_[:,1]<.75)&(d_[:,2]<1.9)
        for _ in range(3): o_=np.median(xyz[resta[q]],0); d_=np.abs(xyz[resta]-o_); q=(np.hypot(d_[:,0],d_[:,1])<.95)&(d_[:,2]<1.5)
        if not q.any(): q[0]=True
        cv[resta[q]]=tinte[0 if O.get('foglio') else k%len(tinte)]; k+=1; resta=resta[~q]
    cv[bi]=cv[bi]*np.array([.80,.76,.70]); cv[gi_]=np.array([.42,.32,.18]); cv[te]=np.array([.15,.20,.19]); cv[pel]=np.array([.50,.265,.155]); cv[bul]=np.array([.60,.53,.46]); cv[lab]=np.array([.36,.135,.095]); car=np.zeros(len(cv),np.float32); car[pel|lab]=1; oc=np.zeros(len(cv),np.float32); oc[bul|iri]=1; cap_=np.zeros(len(cv),np.float32); cap_[scu&~iri]=1; return cv,st,car,oc,cap_
nt=mp.node_tree; b_=[x for x in nt.nodes if x.type=='BSDF_PRINCIPLED'][0]; po_=nodo(nt,'ShaderNodeAttribute',attribute_name='posl').outputs['Vector']; mk=nodo(nt,'ShaderNodeAttribute',attribute_name='stoffa').outputs['Fac']; m1=nodo(nt,'ShaderNodeMapping',ing={'Vector':po_}); m1.inputs['Scale'].default_value=(7.,7.,.75); n_1=nodo(nt,'ShaderNodeTexNoise',ing={'Vector':m1.outputs[0],'Scale':1.,'Detail':3.,'Roughness':.5,'Distortion':.7}); m2=nodo(nt,'ShaderNodeMapping',ing={'Vector':po_}); m2.inputs['Scale'].default_value=(19,19,2.2); n_2=nodo(nt,'ShaderNodeTexNoise',ing={'Vector':m2.outputs[0],'Scale':1.,'Detail':2.,'Distortion':.4}); so_=nodo(nt,'ShaderNodeMath',operation='MULTIPLY_ADD',ing={0:n_2.outputs[0],1:.16}); nt.links.new(n_1.outputs[0],so_.inputs[2]); al=nodo(nt,'ShaderNodeMath',operation='MULTIPLY',ing={0:so_.outputs[0],1:mk}).outputs[0]
nt.links.new(nodo(nt,'ShaderNodeBump',ing={'Strength':1.,'Distance':float(O.get('pieghe',.09)),'Height':al}).outputs[0],b_.inputs['Normal']); vec=b_.inputs['Base Color'].links[0].from_socket; r_=nodo(nt,'ShaderNodeMapRange',ing={1:.36,2:.72,3:.60,4:1.12,0:so_.outputs[0]},interpolation_type='SMOOTHSTEP').outputs[0]; mm_=nodo(nt,'ShaderNodeMix',data_type='FLOAT',ing={0:mk}); mm_.inputs[2].default_value=1.; nt.links.new(r_,mm_.inputs[3]); sv=nodo(nt,'ShaderNodeVectorMath',operation='SCALE'); nt.links.new(vec,sv.inputs[0]); nt.links.new(mm_.outputs[0],sv.inputs['Scale']); nt.links.new(sv.outputs[0],b_.inputs['Base Color'])
# pelle, occhi, capelli: la luce entra appena nella pelle, l'occhio e' umido, i capelli hanno ciocche
ca_=nodo(nt,'ShaderNodeAttribute',attribute_name='carne').outputs['Fac']; oc_=nodo(nt,'ShaderNodeAttribute',attribute_name='occhio').outputs['Fac']; cp_=nodo(nt,'ShaderNodeAttribute',attribute_name='chioma').outputs['Fac']; geo_=nodo(nt,'ShaderNodeNewGeometry').outputs['Position']
def mescola(f,a,b): m=nodo(nt,'ShaderNodeMix',data_type='FLOAT',ing={0:f}); [nt.links.new(x,m.inputs[i]) if isinstance(x,bpy.types.NodeSocket) else setattr(m.inputs[i],'default_value',x) for i,x in ((2,a),(3,b))]; return m.outputs[0]
nt.links.new(mescola(oc_,mescola(cp_,mescola(ca_,.88,.50),.52),.12),b_.inputs['Roughness']); nt.links.new(mescola(ca_,0.,.16),b_.inputs['Subsurface Weight']); b_.inputs['Subsurface Radius'].default_value=(1.,.36,.18); b_.inputs['Subsurface Scale'].default_value=.011
mc=nodo(nt,'ShaderNodeMapping',ing={'Vector':geo_}); mc.inputs['Scale'].default_value=(150,150,26); cio=nodo(nt,'ShaderNodeTexNoise',ing={'Vector':mc.outputs[0],'Scale':1.,'Detail':3.,'Distortion':.5}).outputs[0]; pet=nodo(nt,'ShaderNodeTexNoise',ing={'Vector':geo_,'Scale':34.,'Detail':5.,'Roughness':.62}).outputs[0]
def rr(x,a,b,c,d): return nodo(nt,'ShaderNodeMapRange',ing={1:a,2:b,3:c,4:d,0:x}).outputs[0]
to_=mescola(cp_,mescola(ca_,1.,rr(pet,.3,.7,.90,1.08)),rr(cio,.3,.7,.62,1.7)); sv2=nodo(nt,'ShaderNodeVectorMath',operation='SCALE'); nt.links.new(sv.outputs[0],sv2.inputs[0]); nt.links.new(to_,sv2.inputs['Scale']); nt.links.new(sv2.outputs[0],b_.inputs['Base Color'])
bk=nodo(nt,'ShaderNodeBump',ing={'Strength':1.,'Distance':.004}); nt.links.new(nodo(nt,'ShaderNodeMath',operation='MULTIPLY',ing={0:cio,1:cp_}).outputs[0],bk.inputs['Height']); nt.links.new(b_.inputs['Normal'].links[0].from_socket,bk.inputs['Normal']); nt.links.new(bk.outputs[0],b_.inputs['Normal'])
qv=gira(Z['v']); qf=Z['f']; vis=inquadra(qv[qf[:,0]],.1)
if O.get('senza'):      # persone da togliere: x0,x1,y0,y1,z0,z1 del plastico prima del giro
    lim=list(map(float,O['senza'].split(','))); w0=Z['v'][qf[:,0]]; lx=w0[:,0]*math.cos(RI)-w0[:,2]*math.sin(RI); lz=w0[:,0]*math.sin(RI)+w0[:,2]*math.cos(RI); vis&=~((lx>lim[0])&(lx<lim[1])&(w0[:,1]>lim[2])&(w0[:,1]<lim[3])&(lz>lim[4])&(lz<lim[5]))
qf=qf[vis]; me=bpy.data.meshes.new('persone')
if len(qf):
    us_,inv=np.unique(qf,return_inverse=True); me.vertices.add(len(us_)); me.vertices.foreach_set('co',qv[us_].astype(np.float32).ravel()); k3=len(qf); me.loops.add(k3*3); me.loops.foreach_set('vertex_index',inv.reshape(-1).astype(np.int32)); me.polygons.add(k3); me.polygons.foreach_set('loop_start',np.arange(0,k3*3,3,dtype=np.int32)); me.polygons.foreach_set('loop_total',np.full(k3,3,dtype=np.int32)); me.polygons.foreach_set('use_smooth',np.ones(k3,bool)); at=me.color_attributes.new('Col','FLOAT_COLOR','POINT'); cq=np.ones((len(us_),4),np.float32); cs_,st_,*ma_=stoffe(np.asarray(Z['c'][us_],float),qv[us_]); cq[:,:3]=cs_; me.attributes.new('stoffa','FLOAT','POINT').data.foreach_set('value',st_); [me.attributes.new(n_a,'FLOAT','POINT').data.foreach_set('value',v_a) for n_a,v_a in zip(('carne','occhio','chioma'),ma_)]; pl_=qv[us_].astype(np.float32).copy()
    if O.get('foglio'):      # foglio dei passanti: 12 pose per riga, 4 righe; le pieghe seguono il corpo e non la posizione nel foglio
        pl_[:,0]-=np.floor((pl_[:,0]+12)/2)*2-11; zr=np.array([-(4.6-(j+1)*2.3+.3)/math.sin(math.radians(14)) for j in range(4)]); ri_=np.abs(-pl_[:,1][:,None]-zr[None]).argmin(1); pl_[:,1]+=zr[ri_]; pl_+=np.array([[0,0,0],[3.1,1.7,0],[7.3,4.1,0],[11.9,8.2,0]],np.float32)[ri_]
    me.attributes.new('posl','FLOAT_VECTOR','POINT').data.foreach_set('vector',pl_.ravel()); at=me.color_attributes['Col']; at.data.foreach_set('color',cq.ravel()); me.update(calc_edges=True); me.materials.append(mp)
    if O.get('oro'):      # statue dorate: metallo dove il colore e' quello dell'oro
        co_=np.asarray(Z['c'][us_],float); og=((co_[:,0]>.5)&(co_[:,2]<.2*co_[:,0])&(co_[:,1]/np.maximum(co_[:,0],1e-6)>.45)&(co_[:,1]/np.maximum(co_[:,0],1e-6)<.72)).astype(np.float32); me.attributes.new('oro','FLOAT','POINT').data.foreach_set('value',og); nt=mp.node_tree; b_=[n_ for n_ in nt.nodes if n_.type=='BSDF_PRINCIPLED'][0]; og_=nodo(nt,'ShaderNodeAttribute',attribute_name='oro').outputs['Fac']; ru_=b_.inputs['Roughness'].links[0].from_socket; nt.links.new(mescola(og_,ru_,.36),b_.inputs['Roughness']); nt.links.new(mescola(og_,0.,.85),b_.inputs['Metallic'])
    sc.collection.objects.link(bpy.data.objects.new('persone',me)); dice('persone',k3)
# ---- camera, luce
EL=math.radians(V.get('el',48)); DI=V.get('D') or 1500; yy=V.get('y',0); cam=bpy.data.cameras.new('c'); cam.type='ORTHO'; cam.sensor_fit='HORIZONTAL'; cam.ortho_scale=V['w']; cam.clip_end=5000 if DI<4000 else DI*2.5; oc=bpy.data.objects.new('c',cam); sc.collection.objects.link(oc); sc.camera=oc
if PV: cam.type='PERSP'; cam.angle=math.radians(PV['fov']); cam.shift_y=(PV['oriz']-.5)*H/L; cam.clip_start=.05
ce=Vector((V['cx'],-V['cz'],yy)); oc.location=ce+Vector((0,-math.cos(EL),math.sin(EL)))*DI; oc.rotation_euler=(math.pi/2-EL,0,0)
if PRO: cam.type='PERSP'; cam.angle=math.radians(PRO); cam.clip_start=.1; cam.clip_end=max(5000,DP*4); oc.location=ce+Vector((0,-math.cos(EL),math.sin(EL)))*DP
if PV: oc.location=(PV['x'],-PV['z'],PV['y']); oc.rotation_euler=(math.pi/2,0,0)
if V.get('fov') and V.get('da'):      # vista prospettica da un punto a un altro (scene da vicino): fov verticale, come three.js
    cam.type='PERSP'; cam.sensor_fit='VERTICAL' if L>H else 'HORIZONTAL'; cam.angle=math.radians(V['fov']) if L>H else 2*math.atan(math.tan(math.radians(V['fov'])/2)*L/H); cam.clip_start=.05; cam.shift_x=V.get('sx',0); cam.shift_y=V.get('sy',0); d_,a_=Vector(giro(*V['da'])),Vector(giro(*V['a'])); oc.location=d_; oc.rotation_euler=(a_-d_).to_track_quat('-Z','Y').to_euler()
    if O.get('fuoco'): cam.dof.use_dof=True; cam.dof.focus_distance=(a_-d_).length+float(O.get('fuoco')); cam.dof.aperture_fstop=float(O.get('diaframma',2.8))
def sgira(q): q=q.split(','); x_,z_=float(q[1]),float(q[3]); q[1]='%.4f'%(x_*math.cos(RI)-z_*math.sin(RI)); q[3]='%.4f'%(x_*math.sin(RI)+z_*math.cos(RI)); q[4]='%.2f'%(float(q[4])-math.degrees(RI)); return ','.join(q)      # posti gia' girati dall'esportatore: si riportano a prima del giro, che piu' sotto vale per tutti
if RI and J['opzioni'].get('girati'): J['opzioni']['persone']=';'.join(sgira(q) for q in (J['opzioni'].get('persone') or '').split(';') if q)
O['persone']=';'.join(q for q in (O.get('persone',''),J['opzioni'].get('persone') or '') if q)      # i posti segnati dal plastico (aula della Curia)
if O.get('persone') or J['opzioni'].get('statue'): sc.frame_set(120)      # le persone sono in posa dalla fine della loro animazione
PXU=1.75*L/V['w'] if not PV and not V.get('fov') else float(V.get('pxu',9999))      # quanti pixel e' alta una persona: sotto i 260 la chioma fitta (tre milioni di segmenti a testa) non si vede e riempie la memoria (31 dicembre 2026: «via» da 13 a 4 GB)
def leggera(obs):
    lo=LONT or PXU<260
    for ob in obs:
        if ob is None or ob.type!='MESH' or not lo: continue
        for md_ in ob.modifiers:
            if md_.type=='SUBSURF' and (LONT or PXU<200): md_.render_levels=0
        for ps_ in ob.particle_systems:
            h_=ps_.settings; n_=h_.rendered_child_count; m_=max(5,min(n_,int(n_*max(.12,min(1.,PXU/900.))))); h_.render_step=min(h_.render_step,3)
            if m_<n_: h_.rendered_child_count=m_; h_.root_radius*=(n_/m_)**.5; h_.tip_radius*=(n_/m_)**.5
import collections; QP=collections.Counter(q.split(',')[0] for q in O.get('persone','').split(';') if q); COP={}; LONT=sum(QP.values())>1500 or O.get('lontani')      # folle: corpi senza la suddivisione fine, che da lontano non si vede e non sta in memoria      # chi compare piu' volte si carica una volta sola e si ripete come copia leggera
for q in [q.split(',') for q in O.get('persone','').split(';') if q]:
    if QP[q[0]]<2 and q[0][:1]+q[0][2:3]!='p_': continue      # la compagnia (po_, pm_, pr_, pb_...) si ripete sempre: la tinta delle vesti sta sulla copia
    if q[0] not in COP:
        with bpy.data.libraries.load(pronto(q[0]),link=False) as (da_,a__): a__.objects=da_.objects
        COP[q[0]]=bpy.data.collections.new('P '+q[0]); [COP[q[0]].objects.link(ob) for ob in a__.objects if ob is not None and ob.type in('MESH','ARMATURE','EMPTY','CURVE')]
        leggera(a__.objects)
        dice('persona',q[0],QP[q[0]],'copie')
    po=bpy.data.objects.new('copia '+q[0],None); po.instance_type='COLLECTION'; po.instance_collection=COP[q[0]]; sc.collection.objects.link(po); po.location=giro(*map(float,q[1:4])); po.rotation_euler=(math.radians(float(q[6])) if len(q)>6 else 0,0,math.radians(float(q[4])+90)+RI); po.scale=(float(q[5]) if len(q)>5 else 1.,)*3
    if len(q)>7: po.rotation_mode='YXZ'; po.rotation_euler[1]=math.radians(float(q[7]))
    if len(q)>9:
        for ti_,c_ in (('T',q[8]),('M',q[9])): po['tinta'+ti_]=[float(v_) for v_ in c_.split('/')]+[1.]; po['si'+ti_]=1.
for q in [q.split(',') for q in O.get('persone','').split(';') if q]:      # persone vere (umani/pronte): nome,x,y,z,ry in gradi,scala
    if QP[q[0]]>1 or q[0][:1]+q[0][2:3]=='p_': continue
    with bpy.data.libraries.load(pronto(q[0]),link=False) as (da_,a__): a__.objects=da_.objects
    leggera(a__.objects)
    po=bpy.data.objects.new('posto '+q[0],None); sc.collection.objects.link(po)
    for ob in a__.objects:
        if ob is None or ob.type not in('MESH','ARMATURE','EMPTY','CURVE'): continue
        sc.collection.objects.link(ob)
        if ob.parent is None: ob.parent=po
    po.location=giro(*map(float,q[1:4])); po.rotation_euler=(math.radians(float(q[6])) if len(q)>6 else 0,0,math.radians(float(q[4])+90)+RI); po.scale=(float(q[5]) if len(q)>5 else 1.,)*3; dice('persona',q[0],len(a__.objects))
    if len(q)>7: po.rotation_mode='YXZ'; po.rotation_euler[1]=math.radians(float(q[7]))
if J['opzioni'].get('statue'):      # statue di bronzo dorato nelle nicchie: un corpo vero, tutto dello stesso metallo, con la patina negli incavi
    ms_=mate('statua',None,1,bump=.006,ruvido=.36,sporco=1.,bordo=0,metallo=.9); bs_=[q for q in ms_.node_tree.nodes if q.type=='BSDF_PRINCIPLED'][0]; vc_=[q for q in ms_.node_tree.nodes if q.type=='VERTEX_COLOR'][0]; rg_=nodo(ms_.node_tree,'ShaderNodeRGB'); rg_.outputs[0].default_value=(.62,.40,.115,1); [ms_.node_tree.links.new(rg_.outputs[0],l_.to_socket) for l_ in list(vc_.outputs[0].links)]
    for q in [q.split(',') for q in J['opzioni']['statue'].split(';') if q]:
        with bpy.data.libraries.load(pronto(q[0]),link=False) as (da_,a__): a__.objects=da_.objects
        po=bpy.data.objects.new('statua '+q[0],None); sc.collection.objects.link(po)
        for ob in a__.objects:
            if ob is None or ob.type not in('MESH','ARMATURE','EMPTY','CURVE'): continue
            sc.collection.objects.link(ob); ob.parent=ob.parent or po
            if ob.type=='MESH': [setattr(sl_,'material',ms_) for sl_ in ob.material_slots]
        po.location=giro(*map(float,q[1:4])); po.rotation_euler=(0,0,math.radians(float(q[4])+90)+RI); po.scale=(float(q[5]),)*3; dice('statua',q[0])
if J['opzioni'].get('marmi'):      # statue di marmo ripetute (arcate del Colosseo): ogni corpo si carica una volta sola
    if not J['opzioni'].get('statue'): sc.frame_set(120)
    mm_=mate('marmo statua',None,1,bump=.004,ruvido=.5,sporco=1.,bordo=0,metallo=0.); vm_=[q for q in mm_.node_tree.nodes if q.type=='VERTEX_COLOR'][0]; rm_=nodo(mm_.node_tree,'ShaderNodeRGB'); rm_.outputs[0].default_value=(.74,.68,.57,1); [mm_.node_tree.links.new(rm_.outputs[0],l_.to_socket) for l_ in list(vm_.outputs[0].links)]; CM={}
    def tinta_(nome_,col_,**k_): m_=mate(nome_,None,1,**k_); v_=[q_ for q_ in m_.node_tree.nodes if q_.type=='VERTEX_COLOR'][0]; g_=nodo(m_.node_tree,'ShaderNodeRGB'); g_.outputs[0].default_value=(*col_,1); [m_.node_tree.links.new(g_.outputs[0],l_.to_socket) for l_ in list(v_.outputs[0].links)]; return m_
    def patina_(m_,k_,forza_):      # verderame a colature e doratura consumata, a misura di una statua di trenta metri
        nt_=m_.node_tree; b_=[q_ for q_ in nt_.nodes if q_.type=='BSDF_PRINCIPLED'][0]; po_=nodo(nt_,'ShaderNodeNewGeometry').outputs['Position']; c0_=b_.inputs['Base Color'].links[0].from_socket
        ma_=nodo(nt_,'ShaderNodeVectorMath',operation='MULTIPLY',ing={0:po_,1:(1.5*k_,1.5*k_,.16*k_)}).outputs[0]; n1_=nodo(nt_,'ShaderNodeTexNoise',ing={'Vector':ma_,'Scale':1.,'Detail':8.,'Roughness':.66,'Distortion':.5}).outputs[0]; n2_=nodo(nt_,'ShaderNodeTexNoise',ing={'Vector':po_,'Scale':.33*k_,'Detail':7.,'Roughness':.64,'Distortion':.6}).outputs[0]
        f_=nodo(nt_,'ShaderNodeMapRange',interpolation_type='SMOOTHSTEP',ing={0:nodo(nt_,'ShaderNodeMath',operation='MULTIPLY_ADD',ing={0:n1_,1:.6,2:nodo(nt_,'ShaderNodeMath',operation='MULTIPLY',ing={0:n2_,1:.6}).outputs[0]}).outputs[0],1:.60,2:.76,3:0.,4:forza_}).outputs[0]
        x_=nodo(nt_,'ShaderNodeMix',data_type='RGBA',ing={0:f_}); nt_.links.new(c0_,x_.inputs[6]); x_.inputs[7].default_value=(.115,.150,.098,1); nt_.links.new(x_.outputs[2],b_.inputs['Base Color']); nt_.links.new(nodo(nt_,'ShaderNodeMapRange',ing={0:f_,1:0.,2:forza_,3:.30,4:.72}).outputs[0],b_.inputs['Roughness']); nt_.links.new(nodo(nt_,'ShaderNodeMapRange',ing={0:f_,1:0.,2:forza_,3:.95,4:.35}).outputs[0],b_.inputs['Metallic']); return m_
    SPEC_={}
    def materia_(n_):
        if n_=='sole': return SPEC_.setdefault(n_,None) or SPEC_.__setitem__(n_,patina_(tinta_('colosso',(.60,.375,.115),conci=(2.7,2.1,.018,False),bump=.035,ruvido=.32,sporco=.8,bordo=0,metallo=.95),1.,.85)) or SPEC_[n_]
        if n_=='vittoria': return SPEC_.setdefault(n_,None) or SPEC_.__setitem__(n_,patina_(tinta_('doratura',(.66,.43,.13),bump=.004,ruvido=.30,sporco=.8,bordo=0,metallo=.95),3.,.5)) or SPEC_[n_]
        if n_=='pm_prigione': return SPEC_.setdefault(n_,None) or SPEC_.__setitem__(n_,tinta_('pavonazzetto',(.60,.49,.485),bump=.004,ruvido=.42,sporco=1.,bordo=0)) or SPEC_[n_]
        return mm_
    for q in [q.split(',') for q in J['opzioni']['marmi'].split(';') if q]:
        if q[0] not in CM:
            with bpy.data.libraries.load(pronto(q[0]),link=False) as (da_,a__): a__.objects=da_.objects
            CM[q[0]]=bpy.data.collections.new('M '+q[0])
            for ob in a__.objects:
                if ob is None or ob.type not in('MESH','ARMATURE','EMPTY','CURVE'): continue
                CM[q[0]].objects.link(ob)
                if ob.type=='MESH': [setattr(sl_,'material',materia_(q[0])) for sl_ in ob.material_slots]
            dice('marmo',q[0])
        po=bpy.data.objects.new('marmo '+q[0],None); po.instance_type='COLLECTION'; po.instance_collection=CM[q[0]]; sc.collection.objects.link(po); po.location=giro(*map(float,q[1:4])); po.rotation_euler=(0,0,math.radians(float(q[4])+90)+RI); po.scale=(float(q[5]),)*3
so=list(map(float,O['dsole'].split(','))) if O.get('dsole') else J['opzioni']['sole']; sd=Vector((so[0],-so[2],so[1])).normalized(); lu=bpy.data.lights.new('sole','SUN'); lu.energy=float(O.get('sole',4.2)); lu.angle=math.radians(float(O.get('disco',.7))); lu.color=tuple(map(float,O.get('csole','1,.80,.52').split(','))); ol=bpy.data.objects.new('sole',lu); ol.rotation_mode='QUATERNION'; ol.rotation_quaternion=sd.to_track_quat('Z','Y'); sc.collection.objects.link(ol)
l2=bpy.data.lights.new('piena','SUN'); l2.energy=float(O.get('piena',2.3)); l2.angle=math.radians(70); l2.color=(1.,.93,.82); o2=bpy.data.objects.new('piena',l2); o2.rotation_mode='QUATERNION'; o2.rotation_quaternion=Vector((.25,-1,.22)).normalized().to_track_quat('Z','Y'); sc.collection.objects.link(o2)      # luce diffusa dalla parte di chi guarda: entra nelle stanze aperte
w=bpy.data.worlds.new('cielo'); sc.world=w; w.use_nodes=True; w.node_tree.nodes['Background'].inputs[0].default_value=(.72,.79,.90,1); w.node_tree.nodes['Background'].inputs[1].default_value=float(O.get('cielo',1.0))
if O.get('specchio'):      # cio' che si specchia nell'acqua e nel bronzo e' un cielo vero (chiaro all'orizzonte, azzurro in alto, nuvole, terra sotto); la luce diffusa resta quella di prima (31 dicembre 2026)
    nw=w.node_tree; bg_=nw.nodes['Background']; di_=nodo(nw,'ShaderNodeTexCoord').outputs['Generated']; zc_=nodo(nw,'ShaderNodeSeparateXYZ',ing={0:di_}).outputs[2]; ra_=nw.nodes.new('ShaderNodeValToRGB'); nw.links.new(nodo(nw,'ShaderNodeMapRange',ing={0:zc_,1:-1.,2:1.,3:0.,4:1.}).outputs[0],ra_.inputs[0]); el_=ra_.color_ramp.elements
    el_[0].position=0.; el_[0].color=(.10,.080,.052,1); el_[1].position=1.; el_[1].color=(.13,.24,.46,1)
    for p_,c_ in ((.47,(.20,.16,.11,1)),(.503,(1.25,1.10,.88,1)),(.56,(.86,.90,.96,1)),(.72,(.34,.50,.76,1))): e_=el_.new(p_); e_.color=c_
    nu1_=nodo(nw,'ShaderNodeTexNoise',ing={'Vector':nodo(nw,'ShaderNodeVectorMath',operation='MULTIPLY',ing={0:di_,1:(1.,1.,2.6)}).outputs[0],'Scale':2.6,'Detail':8.,'Roughness':.6,'Distortion':.4}).outputs[0]; nf_=nodo(nw,'ShaderNodeMath',operation='MULTIPLY',ing={0:nodo(nw,'ShaderNodeMapRange',interpolation_type='SMOOTHSTEP',ing={0:nu1_,1:.50,2:.68,3:0.,4:.85}).outputs[0],1:nodo(nw,'ShaderNodeMapRange',ing={0:zc_,1:.02,2:.12,3:0.,4:1.}).outputs[0]}).outputs[0]
    cn_=nodo(nw,'ShaderNodeMix',data_type='RGBA',ing={0:nf_}); nw.links.new(ra_.outputs[0],cn_.inputs[6]); cn_.inputs[7].default_value=(1.25,1.18,1.08,1); fn_=nodo(nw,'ShaderNodeMix',data_type='RGBA',ing={0:nodo(nw,'ShaderNodeLightPath').outputs['Is Glossy Ray']}); fn_.inputs[6].default_value=(.72,.79,.90,1); nw.links.new(cn_.outputs[2],fn_.inputs[7]); nw.links.new(fn_.outputs[2],bg_.inputs[0]); w.cycles.sampling_method='NONE'
for i,q in enumerate([tuple(map(float,q.split(','))) for q in O.get('stanze','').split(';') if q]):      # chiarore di riflesso nelle stanze: x,y,z del plastico, watt
    f=bpy.data.lights.new('stanza%d'%i,'AREA'); f.energy=q[3]; f.color=(1.,.90,.74); f.shape='DISK'; f.size=float(O.get('largostanze',2.2)); of=bpy.data.objects.new('stanza%d'%i,f); of.location=giro(*q[:3]); of.rotation_mode='QUATERNION'; of.rotation_quaternion=(-(Vector(giro(q[0],q[1]-.55,q[2]-1))-Vector(giro(*q[:3])))).to_track_quat('Z','Y'); f.use_shadow=True; of.visible_camera=False; of.hide_render=bool(O.get('fuochi')); sc.collection.objects.link(of)
FU=[tuple(map(float,q.split(','))) for q in O.get('fuochi','').split(';') if q]      # solo la luce del fuoco: x,y,z del plastico, watt
if FU:
    ol.hide_render=True; o2.hide_render=True; w.node_tree.nodes['Background'].inputs[1].default_value=0
    for i,q in enumerate(FU): f=bpy.data.lights.new('fuoco%d'%i,'POINT'); f.energy=q[3]; f.color=(1.,.42,.10); f.shadow_soft_size=.35; of=bpy.data.objects.new('fuoco%d'%i,f); of.location=giro(*q[:3]); sc.collection.objects.link(of)
r=sc.render; r.engine='CYCLES'; cy2=sc.cycles; cy2.device='CPU'; cy2.samples=int(O.get('campioni',48)); cy2.use_adaptive_sampling=True; cy2.adaptive_threshold=.03; cy2.use_denoising=True; cy2.denoiser='OPENIMAGEDENOISE'; cy2.max_bounces=int(O.get('rimbalzi',6))+2; cy2.diffuse_bounces=int(O.get('rimbalzi',6))-2 if O.get('rimbalzi') else 4; cy2.glossy_bounces=2; cy2.caustics_reflective=False; cy2.caustics_refractive=False
r.threads_mode='FIXED'; r.threads=int(O.get('filo',9)); r.resolution_x=L; r.resolution_y=H; r.resolution_percentage=int(float(O.get('scala',.5))*100); r.film_transparent=True; sc.view_settings.view_transform='AgX'; sc.view_settings.look='AgX - '+O.get('aria','Punchy'); sc.view_settings.exposure=float(O.get('espo',.5))
for i,q in enumerate([tuple(map(float,q.split(','))) for q in O.get('lumi','').split(';') if q]):      # luci di fuoco DENTRO la tavola normale: x,y,z del plastico, watt
    f=bpy.data.lights.new('lume%d'%i,'POINT'); f.energy=q[3]; f.color=(1.,.44,.12); f.shadow_soft_size=1.1; of=bpy.data.objects.new('lume%d'%i,f); of.location=giro(*q[:3]); sc.collection.objects.link(of)
if FU: sc.view_settings.view_transform='Standard'; sc.view_settings.look='None'
if FU: r.film_transparent=False
r.image_settings.file_format='PNG'; r.image_settings.color_mode='RGBA'; r.filepath=OUT
if O.get('taglio'): x0,y0,x1,y1=map(float,O['taglio'].split(',')); r.use_border=True; r.use_crop_to_border=True; r.border_min_x=x0; r.border_max_x=x1; r.border_min_y=1-y1; r.border_max_y=1-y0
if O.get('sonda'):      # sonda=u,v;u,v  (da 0 a 1, dall'alto a sinistra): che cosa c'e' sotto quel punto, senza rendere
    dg=bpy.context.evaluated_depsgraph_get(); cam_=sc.camera; fr=[cam_.matrix_world@q for q in cam_.data.view_frame(scene=sc)]; Fz=(cam_.matrix_world.to_quaternion()@Vector((0,0,-1)))
    for q in O['sonda'].split(';'):
        u,v_=map(float,q.split(',')); pt=fr[3]+(fr[0]-fr[3])*u+(fr[2]-fr[3])*v_; da=pt if cam_.data.type=='ORTHO' else cam_.matrix_world.translation; di=Fz if cam_.data.type=='ORTHO' else (pt-da).normalized(); da=da-di*(0 if cam_.data.type!='ORTHO' else 0)
        for k in range(4):
            ok,lo,no_,ix,ob,_m=sc.ray_cast(dg,da,di)
            if not ok: print('SONDA',q,'nulla'); break
            me=ob.data; po=me.polygons[ix]; at=me.color_attributes.get('Col'); cl=[tuple(round(x,3) for x in at.data[l].color[:3]) for l in po.loop_indices] if at else None; print('SONDA',q,k,ob.name,ix,'punto',[round(x,3) for x in lo],'nor',[round(x,3) for x in no_],'angoli',[[round(x,3) for x in me.corner_normals[l].vector] for l in po.loop_indices],'col',cl,'area',round(po.area,2),'vertici',[[round(x,2) for x in me.vertices[w_].co] for w_ in po.vertices]); da=lo+di*.0003
    raise SystemExit
if O.get('foschia'):      # aria: con la distanza i colori vanno verso il cielo. foschia=metri in cui l'aria copre due terzi del colore[,da dove comincia, in parti della distanza del soggetto]
    fo_=list(map(float,O['foschia'].split(','))); ini_=(DP or 1500)*(fo_[1] if len(fo_)>1 else .8); cf_=tuple(map(float,O.get('colfoschia','.60,.68,.78').split(',')))+(1.,)
    for m_ in bpy.data.materials:
        if not m_.use_nodes or not m_.node_tree: continue
        t_=m_.node_tree; us_=[n_ for n_ in t_.nodes if n_.type=='OUTPUT_MATERIAL' and n_.inputs['Surface'].is_linked]
        for u_ in us_:
            da_=u_.inputs['Surface'].links[0].from_socket; cd_=t_.nodes.new('ShaderNodeCameraData'); a1=t_.nodes.new('ShaderNodeMath'); a1.operation='SUBTRACT'; a1.inputs[1].default_value=ini_; t_.links.new(cd_.outputs['View Distance'],a1.inputs[0]); a2=t_.nodes.new('ShaderNodeMath'); a2.operation='MULTIPLY'; a2.inputs[1].default_value=-1/fo_[0]; t_.links.new(a1.outputs[0],a2.inputs[0]); a3=t_.nodes.new('ShaderNodeMath'); a3.operation='EXPONENT'; t_.links.new(a2.outputs[0],a3.inputs[0]); a4=t_.nodes.new('ShaderNodeMath'); a4.operation='SUBTRACT'; a4.use_clamp=True; a4.inputs[0].default_value=1.; t_.links.new(a3.outputs[0],a4.inputs[1]); lp_=t_.nodes.new('ShaderNodeLightPath'); a5=t_.nodes.new('ShaderNodeMath'); a5.operation='MULTIPLY'; t_.links.new(a4.outputs[0],a5.inputs[0]); t_.links.new(lp_.outputs['Is Camera Ray'],a5.inputs[1]); em_=t_.nodes.new('ShaderNodeEmission'); em_.inputs[0].default_value=cf_; em_.inputs[1].default_value=float(O.get('forzafoschia',1.)); mi_=t_.nodes.new('ShaderNodeMixShader'); t_.links.new(a5.outputs[0],mi_.inputs[0]); t_.links.new(da_,mi_.inputs[1]); t_.links.new(em_.outputs[0],mi_.inputs[2]); t_.links.new(mi_.outputs[0],u_.inputs['Surface'])
dice('pronta'); bpy.ops.render.render(write_still=True); dice('fatta',OUT)
