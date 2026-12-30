# Oggetti di strada costruiti qui (niente modelli scaricati): carro a due ruote, anfore, ceste, mattoni, paglia. Coordinate del plastico prima del giro: x, y in alto, z verso chi guarda.
import numpy as np, math
rng=np.random.default_rng(11)
def tornio(prof,n=20):      # prof: [(raggio, altezza)]
    a=np.linspace(0,2*math.pi,n+1); out=[]
    for (r0,h0),(r1,h1) in zip(prof[:-1],prof[1:]):
        for i in range(n):
            c0,s0,c1,s1=math.cos(a[i]),math.sin(a[i]),math.cos(a[i+1]),math.sin(a[i+1])
            out.append([(r0*c0,h0,r0*s0),(r1*c0,h1,r1*s0),(r1*c1,h1,r1*s1),(r0*c1,h0,r0*s1)])
    return np.array(out,float)
def scatola(x0,x1,y0,y1,z0,z1):
    a=[(x0,y0,z0),(x1,y0,z0),(x1,y1,z0),(x0,y1,z0),(x0,y0,z1),(x1,y0,z1),(x1,y1,z1),(x0,y1,z1)]
    return np.array([[a[i] for i in f] for f in ((0,3,2,1),(4,5,6,7),(0,1,5,4),(3,7,6,2),(0,4,7,3),(1,2,6,5))],float)
def tubo(a,b,r,n=8):
    a,b=np.array(a,float),np.array(b,float); d=b-a; l=np.linalg.norm(d); d/=l; u=np.cross(d,[0,1,0] if abs(d[1])<.9 else [1,0,0]); u/=np.linalg.norm(u); v=np.cross(d,u); q=[]
    for i in range(n):
        t0,t1=2*math.pi*i/n,2*math.pi*(i+1)/n; p0,p1=r*(u*math.cos(t0)+v*math.sin(t0)),r*(u*math.cos(t1)+v*math.sin(t1)); q.append([a+p0,a+p1,b+p1,b+p0])
    return np.array(q)
def ruota(q,ang,asse='y'):
    c,s=math.cos(ang),math.sin(ang); M={'y':[[c,0,s],[0,1,0],[-s,0,c]],'x':[[1,0,0],[0,c,-s],[0,s,c]],'z':[[c,-s,0],[s,c,0],[0,0,1]]}[asse]; return q@np.array(M).T
ANF=[(.0,.0),(.03,.02),(.05,.12),(.13,.30),(.17,.52),(.16,.68),(.10,.78),(.055,.84),(.05,.98),(.07,1.0),(.045,1.0),(.04,.86)]
CES=[(.0,.02),(.20,.02),(.24,.16),(.27,.32),(.285,.34),(.26,.34),(.23,.22)]
def anfora(x,z,s=1.,tilt=0.,verso=0.,y=0.):
    q=tornio(ANF); m=[q]
    for k in (-1,1): m+=[tubo((k*.055,.95,0),(k*.14,.92,0),.014,6),tubo((k*.14,.92,0),(k*.135,.72,0),.014,6)]
    anello=tornio([(.175,.0),(.185,.05),(.165,.13),(.13,.15),(.085,.12),(.08,.0)])*s      # il puntale non sta ritto da solo: un anello di coccio lo regge
    return np.concatenate([ruota(ruota(np.concatenate(m)*s,tilt,'x'),verso),anello])+[x,y,z]
def cesta(x,z,s=1.,y=0.): return tornio(CES,24)*s+[x,y,z]
def raggiera(R,sp,n=10):
    m=[]
    a=np.linspace(0,2*math.pi,29)
    for i in range(28): m.append(np.array([[(r*math.cos(t),r*math.sin(t),w) for r,t,w in f] for f in (((R-.09,a[i],sp),(R,a[i],sp),(R,a[i+1],sp),(R-.09,a[i+1],sp)),((R-.09,a[i+1],-sp),(R,a[i+1],-sp),(R,a[i],-sp),(R-.09,a[i],-sp)),((R,a[i],sp),(R,a[i],-sp),(R,a[i+1],-sp),(R,a[i+1],sp)),((R-.09,a[i+1],sp),(R-.09,a[i+1],-sp),(R-.09,a[i],-sp),(R-.09,a[i],sp)))]))
    for i in range(n): t=2*math.pi*i/n; m.append(tubo((0,0,0),((R-.06)*math.cos(t),(R-.06)*math.sin(t),0),.028,6))
    m.append(tubo((0,0,-.12),(0,0,.12),.09,10)); return np.concatenate(m)
def piena(R,sp,n=30):      # ruota piena di tre tavole con due traverse e il mozzo (plaustrum: Rich, letto in vita-roma-fonti.md)
    m=[]; tagli=(-R,-.21,.21,R)
    for a,b in zip(tagli[:-1],tagli[1:]):
        a+=.004; b-=.004; ys=np.linspace(a,b,9); lx=np.sqrt(np.clip(R*R-ys*ys,0,None))
        for i in range(8):
            y0,y1,l0,l1=ys[i],ys[i+1],lx[i],lx[i+1]
            m.append(np.array([[(-l0,y0,sp),(l0,y0,sp),(l1,y1,sp),(-l1,y1,sp)],[(-l1,y1,-sp),(l1,y1,-sp),(l0,y0,-sp),(-l0,y0,-sp)],[(l0,y0,sp),(l0,y0,-sp),(l1,y1,-sp),(l1,y1,sp)],[(-l1,y1,sp),(-l1,y1,-sp),(-l0,y0,-sp),(-l0,y0,sp)]],float))
    for k in (-1,1):
        for q in (-.3,.3): h=math.sqrt(R*R-q*q)-.07; m.append(scatola(q-.045,q+.045,-h,h,min(k*sp,k*(sp+.03)),max(k*sp,k*(sp+.03))))
    m.append(tubo((0,0,-.13),(0,0,.13),.085,12)); return np.concatenate(m)
def carro(x,z,verso):      # due ruote piene, cassone basso di assi, stanga posata a terra
    R=.56; m=[]
    for g,k in enumerate((-1,1)): m.append(ruota(piena(R,.04),.5+g*1.1,'z')+[0,R,k*.74])
    m.append(tubo((0,R,-.86),(0,R,.86),.05)); c=[]
    for i in range(6): c.append(scatola(-1.15,1.15,R+.10,R+.15,-.60+i*.2,-.60+i*.2+.185))
    for k in (-1,1):
        for j in range(2): c.append(scatola(-1.15,1.15,R+.22+j*.17,R+.22+j*.17+.12,k*.60-.02,k*.60+.02))
        for q in (-1.05,0,1.05): c.append(scatola(q-.035,q+.035,R+.08,R+.56,k*.65-.03,k*.65+.03))
    c.append(tubo((-.9,R+.06,0),(3.0,R+.02,0),.05)); m.append(ruota(np.concatenate(c),0,'z')); q=np.concatenate(m)-[0,R,0]; q=ruota(q,-.17,'z')+[0,R,0]; return ruota(q,verso)+[x,0,z]
def mattoni(x,z,n=40,verso=0.):
    m=[]; k=0; r=0
    while k<n:
        for i in range(max(1,6-r)):
            for j in range(2):
                if k>=n: break
                b=scatola(-.14,.14,0,.055,-.14,.14); m.append(ruota(b,rng.normal(0,.10))+[(i-(5-r)/2)*.31+rng.normal(0,.015),r*.06,(j-.5)*.31+rng.normal(0,.015)]); k+=1
        r=(r+1)%6 if r<5 else 5
        if r==5 and k<n: n=k
    return ruota(np.concatenate(m),verso)+[x,0,z]
def paglia(x,z,rx,rz,n,y=.012):
    r=np.sqrt(rng.random(n))*np.clip(rng.normal(.7,.3,n),.05,1.3); t=rng.random(n)*2*math.pi; cx=x+rx*r*np.cos(t); cz=z+rz*r*np.sin(t); a=rng.random(n)*math.pi; l=rng.uniform(.06,.20,n); w=.006; h=y+rng.random(n)*.03
    dx,dz=np.cos(a)*l/2,np.sin(a)*l/2; ex,ez=-np.sin(a)*w,np.cos(a)*w
    return np.stack([np.stack([cx-dx-ex,h,cz-dz-ez],1),np.stack([cx-dx+ex,h,cz-dz+ez],1),np.stack([cx+dx+ex,h+.01,cz+dz+ez],1),np.stack([cx+dx-ex,h+.01,cz+dz-ez],1)],1)[:,::-1]
def legna(x,z,l=2.2,file=5,verso=0.):      # catasta di ceppi spaccati, corteccia in fuori, contro un muro
    m=[]
    for r in range(file):
        n=int(l/.17)-r//2
        for i in range(n):
            R=rng.uniform(.062,.092); m.append(tubo(((i-(n-1)/2)*.172+rng.normal(0,.012),.085+r*.148,-.24+rng.normal(0,.03)),((i-(n-1)/2)*.172+rng.normal(0,.014),.085+r*.148+rng.normal(0,.008),.24+rng.normal(0,.035)),R,7)); t0,t1=m[-1][:,[0,1]],m[-1][:,[2,3]]
            for q in (0,1): c=m[-1][:,[0,3][q]].mean(0) if q==0 else m[-1][:,2].mean(0)
            a=np.array(m[-1]); ce0=a[:,0].mean(0); ce1=a[:,3].mean(0); m.append(np.stack([np.tile(ce1,(7,1)),a[:,3],a[:,2],a[:,2]],1)); m.append(np.stack([np.tile(ce0,(7,1)),a[:,1],a[:,0],a[:,0]],1))
    return ruota(np.concatenate(m),verso)+[x,0,z]
def tutto(posti):
    """ posti: lista (che, *valori) -> dizionario materiale: (quad, colori) """
    F={'anfora':(anfora,'coccio',(.50,.27,.15)),'cesta':(cesta,'vimini',(.42,.29,.14)),'carro':(carro,'legno',(.27,.18,.105)),'mattoni':(mattoni,'coccio',(.46,.22,.13)),'paglia':(paglia,'vimini',(.52,.40,.19)),'legna':(legna,'legno',(.30,.20,.12))}; out={}
    for q in posti:
        f,m,c=F[q[0]]; g=f(*q[1:]); t=np.clip(rng.normal(1,.16,(len(g),1)),.6,1.4) if q[0] in('paglia','mattoni','carro','legna') else np.full((len(g),1),rng.uniform(.8,1.15)); out.setdefault(m,[]).append((g,np.array(c)*t))
    return {m:(np.concatenate([a for a,_ in L]),np.concatenate([b for _,b in L])) for m,L in out.items()}
