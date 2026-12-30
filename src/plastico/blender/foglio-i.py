# Dalle pose .npy (luce lineare, premoltiplicate) al foglio che si richiude: python foglio-i.py <cartella> <prima posa> <quante> <sfumo> <uscita.webp> [scala] [colonne] [luce]   ;   con «prova» al posto dell'uscita: python foglio-i.py <cartella> <posa,posa..> 0 0 prova <base.png> <uscita.png>
import sys, os, numpy as np; from PIL import Image, ImageFilter
D=sys.argv[1]; LUCE=1.7
def curva(l): return np.clip(np.where(l<=.0031308,l*12.92,1.055*np.maximum(l,1e-6)**(1/2.4)-.055),0,1)
def leggi(n):      # gli orli del volume sfumano: niente tagli dritti nel fumo
    a=np.load(D+'/pose/%04d.npy'%n).astype(np.float32); H,L=a.shape[:2]; x=np.arange(L)/L; y=np.arange(H)/H; d=np.hypot(np.clip((x[None]-.60)/.40,0,None),np.clip((.30-y[:,None])/.30,0,None)); m=np.clip(1.02-d,0,1); m=m*m*(3-2*m); return a*m[...,None]      # il fumo si dirada verso destra e verso l'alto, ad angolo tondo
def sfuma(m,r):      # sfocatura gaussiana su un piano a virgola mobile (PIL non la fa)
    n=int(r*3)+1; k=np.exp(-.5*(np.arange(-n,n+1)/r)**2); k/=k.sum(); H,L=m.shape; e=np.pad(m,n); f=lambda a,ax: np.fft.irfft(np.fft.rfft(a,a.shape[ax]+2*n,axis=ax)*np.fft.rfft(k,a.shape[ax]+2*n).reshape((-1,1) if ax==0 else (1,-1)),a.shape[ax]+2*n,axis=ax)
    return f(f(e,1)[:,n:n+L+2*n],0)[n:n+H+2*n][n:n+H,n:n+L].astype(np.float32)
def alone(rgb,r): return np.stack([sfuma(rgb[...,k],r) for k in range(3)],-1)
def finita(a,luce=LUCE):      # luce lineare premoltiplicata -> colore dello schermo e alfa: la fiamma copre quanto splende
    rgb=np.maximum(a[...,:3],0); al=np.clip(a[...,3],0,1); caldo=np.maximum(rgb-np.maximum(rgb[...,2:3]*1.35,0),0); rgb=rgb+.16*alone(caldo,a.shape[1]/42)+.06*alone(caldo,a.shape[1]/14)
    t=1-np.exp(-rgb*luce); s=curva(t); m=s.max(-1); A=np.clip(np.maximum(al,m**.85),0,1); c=np.where(A[...,None]>1e-3,s/np.maximum(A[...,None],1e-3),0)
    k=al[...,None]; return np.clip(c,0,1),A
if len(sys.argv)>5 and sys.argv[5]=='prova':
    b=Image.open(sys.argv[6]).convert('RGB').resize((1600,1066),Image.LANCZOS); B=np.asarray(b,np.float32)/255; q=[float(x) for x in open(D+'/riquadro.txt').read().split()]; out=[]
    for n in sys.argv[2].split(','):
        c,A=finita(leggi(int(n))); X,Y=round(q[0]*1600),round(q[1]*1066); w,h=round((q[2]-q[0])*1600),round((q[3]-q[1])*1066); im=Image.fromarray((np.concatenate([c,A[...,None]],-1)*255+.5).astype(np.uint8),'RGBA').resize((w,h),Image.LANCZOS); x=b.convert('RGBA'); x.alpha_composite(im,(max(0,X),max(0,Y))); out.append(x.convert('RGB').crop((300,60,800,660)))
    T=Image.new('RGB',(500*len(out),600)); [T.paste(c,(i*500,0)) for i,c in enumerate(out)]; T.save(sys.argv[7]); sys.exit()
S,N,X,U=int(sys.argv[2]),int(sys.argv[3]),int(sys.argv[4]),sys.argv[5]; K=float(sys.argv[6]) if len(sys.argv)>6 else 1; COL=int(sys.argv[7]) if len(sys.argv)>7 else 8
P=[]
for i in range(N):
    a=leggi(S+i)
    if i>=N-X: t=(i-(N-X)+1)/(X+1); a=a*(1-t)+leggi(S+i-N)*t      # la fine sfuma nelle pose prima della prima: il giro si richiude
    P.append(finita(a))
m=np.max([p[1] for p in P],0)>.02; r=np.where(m.any(1))[0]; c=np.where(m.any(0))[0]; y0,y1,x0,x1=r[0],r[-1]+1,c[0],c[-1]+1; Al,L=m.shape; q=[float(v) for v in open(D+'/riquadro.txt').read().split()]; w,h=q[2]-q[0],q[3]-q[1]
print('riquadro utile (frazioni della tavola): %.5f %.5f %.5f %.5f'%(q[0]+x0/L*w,q[1]+y0/Al*h,q[0]+x1/L*w,q[1]+y1/Al*h)); fw,fh=round((x1-x0)*K),round((y1-y0)*K); F=Image.new('RGBA',(fw*COL,fh*-(-N//COL)))
for i,(c,A) in enumerate(P):
    im=Image.fromarray((np.concatenate([c*A[...,None],A[...,None]],-1)[y0:y1,x0:x1]*255+.5).astype(np.uint8),'RGBA')      # ridotto premoltiplicato, poi si divide: gli orli restano puliti
    if K!=1: im=im.resize((fw,fh),Image.LANCZOS)
    g=np.asarray(im,np.float32)/255; g=g.copy(); g[...,:3]/=np.maximum(g[...,3:],1/255); F.paste(Image.fromarray((np.clip(g,0,1)*255+.5).astype(np.uint8),'RGBA'),((i%COL)*fw,(i//COL)*fh))
F.save(U,quality=int(os.environ.get('Q',74)),alpha_quality=76,method=6); print('foglio',F.size,'posa',fw,fh,round(os.path.getsize(U)/1024),'KB, in memoria',round(F.size[0]*F.size[1]*4/1e6,1),'MB')
