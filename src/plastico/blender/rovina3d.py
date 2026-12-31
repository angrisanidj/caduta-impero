# rovina3d.py: l'usura delle rovine (30 dicembre 2026, l'utente: «Il Colosseo fallo più realistico»). Chiamata da resa2.py con rovina=<0-1>.
# consuma(): i muri si suddividono (la regola guarda solo la lunghezza dello spigolo, cosi' due facce vicine si dividono uguale) e ogni punto si sposta con un rumore continuo: spigoli storti, cime smangiate.
# erbacce(): arbusti, erbe e rampicanti a foglie vere sulle cime e sui ripiani, a chiazze.
import numpy as np
def _h(i,j,k,s):
    x=(i*374761393+j*668265263+k*2147483647+s*1274126177)&0xffffffff; x=((x^(x>>13))*1274126177)&0xffffffff; return ((x^(x>>16))&0xffff)/65535.
def rumore(P,scala,s=0):      # rumore a valori, da -1 a 1, continuo nello spazio
    q=P/scala; f=np.floor(q); u=(q-f); u=u*u*(3-2*u); i=f.astype(np.int64); r=0.
    for a in (0,1):
        for b in (0,1):
            for c in (0,1): r=r+_h(i[:,0]+a,i[:,1]+b,i[:,2]+c,s)*(u[:,0] if a else 1-u[:,0])*(u[:,1] if b else 1-u[:,1])*(u[:,2] if c else 1-u[:,2])
    return r*2-1
def dividi(A,passo,limite,dice):      # A: (n,3,k) vertici con attributi; le prime tre colonne sono il posto
    for giro in range(6):
        l=np.linalg.norm(A[:,[1,2,0],:3]-A[:,:,:3],axis=2); s=l>passo; q=s.sum(1)
        if not q.any(): break
        if len(A)+int(q.sum())>limite: dice('rovina: limite, resto a spigoli di',round(float(l.max()),1)); break
        m=(A+A[:,[1,2,0]])/2; fuori=[A[q==0]]
        for e in range(3):      # uno spigolo solo
            k=(q==1)&s[:,e]; a,b,c=A[k,e],A[k,(e+1)%3],A[k,(e+2)%3]; h=m[k,e]; fuori+=[np.stack([a,h,c],1),np.stack([h,b,c],1)]
        for e in range(3):      # due: resta intero lo spigolo e
            k=(q==2)&~s[:,e]; a,b,c=A[k,e],A[k,(e+1)%3],A[k,(e+2)%3]; h=m[k,(e+1)%3]; g=m[k,(e+2)%3]; fuori+=[np.stack([a,b,h],1),np.stack([a,h,g],1),np.stack([g,h,c],1)]
        k=q==3; a,b,c=A[k,0],A[k,1],A[k,2]; x,y,z=m[k,0],m[k,1],m[k,2]; fuori+=[np.stack([a,x,z],1),np.stack([x,b,y],1),np.stack([z,y,c],1),np.stack([x,y,z],1)]
        A=np.concatenate(fuori)
    return A
def consuma(p,n,c,t,forza,dice,scelti,passo=1.15,limite=1500000,largo=150.):
    """ p,n,c (n,3,3) nel verso di Blender (z in su), t tipi; scelti = quali facce si consumano; largo = metri di scena nel quadro. Torna p,n,c,t nuovi.
        31 dicembre 2026: prima ogni punto ballava di 16 cm su onde di due metri, e da vicino colonne e cornici sembravano di cera. Ora la pietra perde materia verso l'interno, a scaglie, e l'onda resta solo nelle vedute larghe; si abbassano solo le cime libere, non le cornici con un muro sopra """
    s=scelti
    if not s.any(): dice('rovina: niente da consumare'); return p,n,c,t
    A=np.concatenate([p[s],c[s],t[s][:,None,None].repeat(3,1).astype(float)],2); n0=len(A); A=dividi(A,passo,limite,dice); P=A[...,:3].reshape(-1,3); tt=np.rint(A[:,0,6]).astype(int)
    fn=np.cross(A[:,1,:3]-A[:,0,:3],A[:,2,:3]-A[:,0,:3]); fn/=np.maximum(np.linalg.norm(fn,axis=1),1e-12)[:,None]; K=min(1.,max(.12,largo/150.))
    ch=np.round(P*200).astype(np.int64); ch=(ch[:,0]*73856093)^(ch[:,1]*19349663)^(ch[:,2]*83492791); _,g=np.unique(ch,return_inverse=True); g=g.ravel(); ng=g.max()+1; su=np.zeros(ng); np.maximum.at(su,g,np.repeat((fn[:,2]>.75)*1.,3)); su=su[g]      # punti che stanno sull'orlo di una cima
    q=np.floor(P[:,:2]/.7).astype(np.int64); q=q[:,0]*100003+q[:,1]; _,gq=np.unique(q,return_inverse=True); gq=gq.ravel(); al=np.full(gq.max()+1,-1e9); np.maximum.at(al,gq,P[:,2]); su=su*(P[:,2]>al[gq]-.6)      # solo dove sopra non c'e' altro
    V=np.stack([np.bincount(g,np.repeat(fn[:,k],3),ng) for k in range(3)],1)[g]; V/=np.maximum(np.linalg.norm(V,axis=1),1e-9)[:,None]      # verso di fuori, uguale per le facce che si toccano
    zt=np.clip((P[:,2]-.6)/2.5,0,1); a=.16*forza*K*K; D=np.stack([rumore(P,2.3,k)*a+rumore(P,.8,k+7)*a*.55 for k in range(3)],1)*zt[:,None]
    f0=max(passo*1.4,.34); via=np.clip(rumore(P,f0*3.4,41)-.12,0,1)*.17+np.clip(rumore(P,f0,42)-.05,0,1)*.075+np.clip(rumore(P,f0*9,43)-.45,0,1)*.55; D-=V*(via*forza*np.clip(P[:,2]/.8,0,1))[:,None]*(.45+.55*K)      # scaglie perse
    mor=np.clip(rumore(P*np.array([1,1,.4]),3.4,21)*.75+rumore(P,1.3,22)*.6+rumore(P,.55,23)*.25*(1-K)+.12,0,1); D[:,2]-=su*np.clip((P[:,2]-1.2)/2.5,0,1)*mor*(.95*K+.14*(1-K))*forza      # le cime: denti e avvallamenti
    Q=(P+D).reshape(-1,3,3); m=np.cross(Q[:,1]-Q[:,0],Q[:,2]-Q[:,0]); m/=np.maximum(np.linalg.norm(m,axis=1),1e-12)[:,None]; dice('rovina: facce',n0,'->',len(A),'K',round(K,2))
    r=~s; return np.concatenate([p[r],Q]),np.concatenate([n[r],np.repeat(m[:,None],3,1)]),np.concatenate([c[r],A[...,3:6]]),np.concatenate([t[r],tt])
def erbacce(p,fn,area,buone,dens,rng,dice,vista,limite=420000):
    """ buone: facce dove puo' crescere qualcosa. dens: piante ogni 100 metri quadri. Torna quadrilateri e colori delle foglie """
    k=np.where(buone)[0]
    if not len(k): return None
    pr=area[k]*np.where(fn[k,2]>.6,1.,.16); AT=pr.sum(); n=int(min(60000,AT*dens/100*3)); j=k[rng.choice(len(k),n,p=pr/AT)]; r1=np.sqrt(rng.random(n))[:,None]; r2=rng.random(n)[:,None]; P=p[j,0]*(1-r1)+p[j,1]*r1*(1-r2)+p[j,2]*r1*r2; N=fn[j]
    ch=rumore(P,9.,31)*.6+rumore(P,3.1,32)*.5; v=vista(P)&(rng.random(n)<np.clip(.33+.9*ch,.03,1.)); P,N,ch=P[v],N[v],ch[v]; m=len(P)
    R=np.clip(np.exp(rng.normal(-1.05,.55,m))*(1+.5*np.clip(ch,0,1)),.13,1.5); piano=(N[:,2]>.6); basso=piano&(rng.random(m)<.62); alt=np.where(basso,.32,np.where(piano,1.05,.8)); FQ=[]; FC=[]
    PA=np.array([[.105,.135,.045],[.14,.155,.05],[.085,.115,.05],[.20,.18,.075],[.27,.21,.10],[.12,.15,.06]]); q=PA[np.where(basso,rng.integers(1,6,m),rng.integers(0,4,m))]*rng.uniform(.75,1.25,m)[:,None]
    nf=np.maximum(10,(R**1.7*np.where(basso,150,330))).astype(int); tot=nf.sum(); 
    if tot>limite: nf=np.maximum(6,(nf*limite/tot)).astype(int)
    i=np.repeat(np.arange(m),nf); u=rng.normal(0,1,(len(i),3)); u/=np.linalg.norm(u,axis=1)[:,None]; u*=(rng.random(len(i))**.35)[:,None]; u[:,2]=np.where(piano[i],np.abs(u[:,2]),u[:,2]-.5); off=u*R[i][:,None]; off[:,2]*=alt[i]; off+=N[i]*(R[i]*np.where(piano[i],.05,.22))[:,None]; C=P[i]+off
    d=u+rng.normal(0,.6,u.shape)+np.array([0,0,.35]); d/=np.linalg.norm(d,axis=1)[:,None]; ax=np.cross(d,rng.normal(0,1,d.shape)); ax/=np.linalg.norm(ax,axis=1)[:,None]; bx=np.cross(d,ax); s=(rng.uniform(.055,.12,len(i))*np.clip(R[i]*1.5,.6,1.5))[:,None]; F=np.stack([C-ax*s*1.4,C-bx*s*.6,C+ax*s*1.4,C+bx*s*.6],1)
    lu=np.clip(.55+.55*(u[:,2]+.4),.4,1.25)*np.clip(rng.normal(1,.22,len(i)),.5,1.6); dice('rovina: piante',m,'foglie',len(i)); return F,np.repeat((q[i]*lu[:,None])[:,None],4,1)
