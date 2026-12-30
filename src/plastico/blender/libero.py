# libero.py <tavola> <y> <x0,x1,z0,z1> [passo]: dove una persona in piedi si vede tutta (niente davanti) e ha il pavimento sotto; carta a caratteri: # coperta, o vuoto, . libera. x cresce a destra, z in basso
import sys,json,math,numpy as np
n=sys.argv[1]; Y=float(sys.argv[2]); x0,x1,z0,z1=map(float,sys.argv[3].split(',')); st=float(sys.argv[4]) if len(sys.argv)>4 else .4; J=json.load(open(f'geo/{n}.json')); v=J['vista']; r=J['A']/J['L']; W=1400; H=round(W*r); ce,se=math.cos(math.radians(v['el'])),math.sin(math.radians(v['el'])); Z=np.load(f'geo/{n}.npz'); a=.3 if n.startswith('q9') else .28
B=np.full((H,W),-1e9,np.float32)
def metti(T):
    sx=((T[...,0]-v['cx'])/v['w']+.5)*W; sy=(.5-((T[...,1]-v.get('y',0))*ce-(T[...,2]-v.get('cz',0))*se)/(v['w']*r))*H; d=T[...,1]*se+T[...,2]*ce
    k=(sx.max(1)>0)&(sx.min(1)<W)&(sy.max(1)>0)&(sy.min(1)<H); sx,sy,d=sx[k],sy[k],d[k]; L=np.maximum(np.ptp(sx,axis=1),np.ptp(sy,axis=1)); m=np.clip(np.ceil(L/.8),1,1200).astype(int)
    for q in np.unique(m):
        I=np.where(m==q)[0]; i,j=np.mgrid[0:q+1,0:q+1]; o=(i+j)<=q; u=(i[o]/q).astype(np.float32); w=(j[o]/q).astype(np.float32); C=max(1,int(4e6//len(u)))
        for s in range(0,len(I),C):
            t=I[s:s+C]; f=lambda A:(A[t,0,None]*(1-u-w)+A[t,1,None]*u+A[t,2,None]*w).ravel(); X=np.rint(f(sx)).astype(int); Q=np.rint(f(sy)).astype(int); D=f(d); g=(X>=0)&(X<W)&(Q>=0)&(Q<H); np.maximum.at(B,(Q[g],X[g]),D[g])
b=Z['base']; metti(b[:,:3].reshape(-1,3,3).astype(np.float32))
if 'v' in Z.files and len(Z['f']): metti(Z['v'][Z['f']][:,:,:3].astype(np.float32))
def P(x,y,z,l=0): c,s=math.cos(a),math.sin(a); X=x*c+z*s+l; Q=-x*s+z*c; return ((X-v['cx'])/v['w']+.5)*W,(.5-((y-v.get('y',0))*ce-(Q-v.get('cz',0))*se)/(v['w']*r))*H,y*se+Q*ce
def prova(x,z,h=1.72):
    c=0
    for u in (.12,.35,.55,.75,.95):
        for l in (-.17,0,.17):
            X,Q,D=P(x,Y+h*u,z,l); X=round(X);Q=round(Q)
            if 0<=X<W and 0<=Q<H and B[Q,X]>D+.28: c+=1
    X,Q,D=P(x,Y,z); X=round(X);Q=round(Q); return '?' if not(0<=X<W and 0<=Q<H) else 'o' if B[Q,X]<D-.7 else '#' if c>=2 else '.'
if __name__=='__main__':
    X=np.arange(x0,x1+1e-6,st); print('      '+''.join(str(int(abs(x))//10) if i%5==0 else ' ' for i,x in enumerate(X))); print('      '+''.join(str(int(abs(x))%10) if i%5==0 else ' ' for i,x in enumerate(X)))
    for z in np.arange(z0,z1+1e-6,st): print('%5.1f '%z+''.join(prova(x,z) for x in X))
