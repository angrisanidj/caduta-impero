# fondo-scala.py <tavola> <quadro>: la profondita' della sola striscia della scala (SCALE_TAGLIO), leggera: solo i triangoli che la toccano, un'immagine a grandezza doppia. Scrive uscite/fondi/s-<tavola>.npz (B, x0, W)
import sys,json,math,numpy as np
n,q=sys.argv[1:3]; V=n.endswith('_v'); g={'q2':(.596875,.746875),'q3':(.6475,.875),'q5':(.525,.646875),'q2_v':(.6925926,.9358025),'q3_v':(.728395,1),'q5_v':(.7049383,.8876543)}[q+('_v' if V else '')]
W,H=(1620,2160) if V else (3200,2132); X0,X1=round(g[0]*W),round(g[1]*W); w=X1-X0; Z=np.load(f'geo/{n}.npz'); v=json.load(open(f'geo/{n}.json'))['vista']; r=H/W; ce,se=math.cos(math.radians(v['el'])),math.sin(math.radians(v['el'])); L=[]
def prendi(p):
    p=p.astype(np.float32); sx=((p[...,0]-v['cx'])/v['w']+.5)*W-X0; sy=(.5-((p[...,1]-v['y'])*ce-(p[...,2]-v.get('cz',0))*se)/(v['w']*r))*H; k=np.isfinite(sx).all(1)&(sx.max(1)>0)&(sx.min(1)<w)&(sy.max(1)>0)&(sy.min(1)<H); L.append((sx[k],sy[k],(p[...,1]*se+p[...,2]*ce)[k]))
b=Z['base'][:,:3]
for i in range(0,len(b),600000): prendi(b[i:i+600000].reshape(-1,3,3))
del b; f=Z['f']
if len(f):
    vf=Z['v'].astype(np.float32)
    for i in range(0,len(f),200000): prendi(vf[f[i:i+200000]])
sx,sy,d=[np.concatenate([l[i] for l in L]) for i in range(3)]; B=np.full(H*w,-1e9,np.float32); print(n,'triangoli',len(sx),flush=True)
x0=np.clip(np.floor(sx.min(1)),0,w).astype(int); x1=np.clip(np.ceil(sx.max(1))+1,0,w).astype(int); y0=np.clip(np.floor(sy.min(1)),0,H).astype(int); y1=np.clip(np.ceil(sy.max(1))+1,0,H).astype(int); D=(sy[:,1]-sy[:,2])*(sx[:,0]-sx[:,2])+(sx[:,2]-sx[:,1])*(sy[:,0]-sy[:,2]); ok=(np.abs(D)>1e-6)&(x1>x0)&(y1>y0); lato=np.maximum(x1-x0,y1-y0); pr=0
for s in (2,3,4,6,8,12,16,24,32,48,64):
    T=np.nonzero(ok&(lato>pr)&(lato<=s))[0]; pr=s; passo=max(1,int(2e6//(s*s)))
    for j in range(0,len(T),passo):
        t=T[j:j+passo]; e=lambda q,i: q[t,i][:,None,None]; X=x0[t][:,None,None]+np.arange(s)[None,None,:]; Y=y0[t][:,None,None]+np.arange(s)[None,:,None]; xc,yc=X+.5,Y+.5; Q=D[t][:,None,None]
        l1=((e(sy,1)-e(sy,2))*(xc-e(sx,2))+(e(sx,2)-e(sx,1))*(yc-e(sy,2)))/Q; l2=((e(sy,2)-e(sy,0))*(xc-e(sx,2))+(e(sx,0)-e(sx,2))*(yc-e(sy,2)))/Q; l3=1-l1-l2; m=(l1>=-1e-4)&(l2>=-1e-4)&(l3>=-1e-4)&(X<w)&(Y<H)
        if m.any(): np.maximum.at(B,(np.broadcast_to(Y,m.shape)[m]*w+np.broadcast_to(X,m.shape)[m]),(l1*e(d,0)+l2*e(d,1)+l3*e(d,2))[m].astype(np.float32))
for i in np.nonzero(ok&(lato>64))[0]:
    xs=np.arange(x0[i],x1[i])+.5; ys=(np.arange(y0[i],y1[i])+.5)[:,None]; l1=((sy[i,1]-sy[i,2])*(xs-sx[i,2])+(sx[i,2]-sx[i,1])*(ys-sy[i,2]))/D[i]; l2=((sy[i,2]-sy[i,0])*(xs-sx[i,2])+(sx[i,0]-sx[i,2])*(ys-sy[i,2]))/D[i]; l3=1-l1-l2; m=(l1>=0)&(l2>=0)&(l3>=0); S=B.reshape(H,w)[y0[i]:y1[i],x0[i]:x1[i]]; np.maximum(S,np.where(m,l1*d[i,0]+l2*d[i,1]+l3*d[i,2],-1e9),out=S)
np.savez_compressed(f'uscite/fondi/s-{n}.npz',B=B.reshape(H,w),x0=X0,W=W); print(n,'fatto',(w,H))
