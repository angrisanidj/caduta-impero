# percorsi-curia.py: chi cammina davanti alla Curia (GENTE_CURIA nella pagina) passa dentro un muro, un gradino, una colonna? O sta dietro un muro nuovo, e quindi non va disegnato sopra? (31 dicembre 2026)
import json,subprocess,sys,math,os,numpy as np
S=open('../../ottim/case31/sito/js/infografiche.js',encoding='utf8').read(); a=S.index('var GENTE_CURIA={'); b=S.index('/* fine GENTE_CURIA */')
G=json.loads(subprocess.run(['node','-e',S[a:b]+';process.stdout.write(JSON.stringify(GENTE_CURIA))'],capture_output=True,text=True,encoding='utf8').stdout)
GI=.38; EL=math.radians(13); DD=32/math.tan(math.radians(12))
c,s=math.cos(GI),math.sin(GI)
P0s=np.array([1.5,17.2+DD*math.sin(EL),DD*math.cos(EL)])      # camera nella scena girata
P0=np.array([P0s[0]*c-P0s[2]*s,P0s[1],P0s[0]*s+P0s[2]*c])      # nel riferimento della Curia
def scena(x,z): return x*c-z*s, x*s+z*c      # da mondo a Curia
def raggio(O,D,A,B,C,tmax):
    e1,e2=B-A,C-A; h=np.cross(D,e2); d=(e1*h).sum(1); ok=np.abs(d)>1e-9; f=np.where(ok,1/np.where(ok,d,1),0); q=O-A; u=f*(q*h).sum(1); w=np.cross(q,e1); v=f*(w*D).sum(1); t=f*(e2*w).sum(1); m=ok&(u>=0)&(v>=0)&(u+v<=1)&(t>1e-3)&(t<tmax); return m,t
TAV={'c0':'prima','c1':'incendio','c2':'cantiere0','c3':'cantiere1','c4':'nuova','c14':'abbandono','c15':'chiesa'}
for k,n in TAV.items():
    if len(sys.argv)>1 and n not in sys.argv[1].split(','): continue
    f=f'geo/{n}.npz'
    if not os.path.exists(f): print(n,'manca'); continue
    D=np.load(f)['base']; T=D[:,:3].reshape(-1,3,3).astype(np.float64)
    # la tavola `base` e' gia' girata? si riconosce dal centro della fronte
    T=np.stack([T[...,0]*c-T[...,2]*s,T[...,1],T[...,0]*s+T[...,2]*c],-1)
    A,B,C=T[:,0],T[:,1],T[:,2]; mn,mx=T.min(1),T.max(1)
    for i,o in enumerate(G[k]):
        p=o['p']; pts=[]
        for j in range(len(p)-1):
            L=math.hypot(p[j+1][0]-p[j][0],p[j+1][1]-p[j][1]); N=max(1,int(L/.5))
            for q in range(N): u=q/N; pts.append([p[j][m]*(1-u)+p[j+1][m]*u if m<2 else ((p[j][2] if len(p[j])>2 else 0)*(1-u)+(p[j+1][2] if len(p[j+1])>2 else 0)*u) for m in range(3)])
        pts.append([p[-1][0],p[-1][1],p[-1][2] if len(p[-1])>2 else 0]); y0=o.get('y',0); du=[];na=[]
        for x,z,y in pts:
            y=y+y0
            near=(mx[:,0]>x-.35)&(mn[:,0]<x+.35)&(mx[:,2]>z-.35)&(mn[:,2]<z+.35)&(mx[:,1]>y+.45)&(mn[:,1]<y+1.6)
            if near.any():
                for dx,dz in((1,0),(-1,0),(0,1),(0,-1)):
                    m,t=raggio(np.array([x,y+.9,z]),np.array([dx,0,dz],float),A[near],B[near],C[near],.32)
                    if m.any(): du.append((round(x,1),round(z,1))); break
            O=np.array([x,y+1.2,z]); V=P0-O; l=np.linalg.norm(V); V=V/l; m,t=raggio(O,V,A,B,C,l)
            if m.any(): na.append((round(x,1),round(z,1)))
        if du or na: print(n,k,i,'t',o['t'],'da',p[0][:3],'a',p[-1][:3],'| DENTRO',len(du),du[:3],du[-1:],'| COPERTO',len(na),na[:2],na[-1:],'su',len(pts))
