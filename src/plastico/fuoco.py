# Fogli del fuoco e del fumo per le infografiche: rumore che si ripete, nessuna immagine altrui.
import numpy as np
from PIL import Image
rng=np.random.default_rng(146)
def rumore(perX,perY,perZ):
    L=rng.random((perZ,perY,perX)).astype(np.float32)
    def f(x,y,z):
        xi=np.floor(x).astype(int); yi=np.floor(y).astype(int); zi=int(np.floor(z)); fx=x-xi; fy=y-yi; fz=z-zi
        fx=fx*fx*(3-2*fx); fy=fy*fy*(3-2*fy); fz=fz*fz*(3-2*fz); r=0
        for dz in (0,1):
            for dy in (0,1):
                for dx in (0,1):
                    r=r+L[(zi+dz)%perZ,(yi+dy)%perY,(xi+dx)%perX]*(fx if dx else 1-fx)*(fy if dy else 1-fy)*(fz if dz else 1-fz)
        return r
    return f
def fbm(perY,perZ,ott):
    N=[rumore(64,perY*2**k,perZ*2**min(k,1)) for k in range(ott)]
    def f(x,y,z):
        s=0; a=.5; t=0
        for k,n in enumerate(N): s=s+a*n(x*2**k,y*2**k,z*2**min(k,1)); t+=a; a*=.5
        return s/t
    return f
# ---- fiamme: 24 pose, 256x256, larghe quanto una casa; piede della fiamma a 6% dal basso
def fiamme(N=24,L=256,A=256,su=1):
    n=fbm(8,4,5); w=fbm(8,4,3); out=[]
    X,Y=np.meshgrid((np.arange(L)+.5)/L*2-1,1-(np.arange(A)+.5)/A)
    for i in range(N):
        T=i/N; y=(Y-.06)/.94
        dx=(w(X*2.2+7,Y*3.2-T*8,T*4)-.5)*.62*np.clip(y,0,1)
        x=X+dx; q=n(x*3.4+3,Y*3.0-T*8,T*4)
        punte=.60+.24*np.cos(x*5.2+.6)+.12*np.cos(x*11.+2.1)          # tre lingue di altezza diversa
        larg=np.clip(1-np.abs(x/.80)**3.2,0,1)
        alt=np.clip(punte*larg,0.02,1)
        I=1.25-1.35*np.clip(y,0,2)/alt+(q-.5)*2.5
        I=(I-np.clip((.075-y)*17+(q-.5)*1.5,0,3))*np.clip(larg*2.4,0,1)
        I=np.clip(I,0,1.6)
        r=np.clip(I*2.6,0,1); g=np.clip((I-.24)*1.02,0,1)**1.12; b=np.clip((I-.78)*1.15,0,1)**1.5
        a=np.clip(I*2.1,0,1)**1.3
        f=np.dstack([r*.99,g*.95,b*.7,a]); out.append((np.clip(f,0,1)*255).astype(np.uint8))
    F=Image.new('RGBA',(L*6,A*4))
    for i,f in enumerate(out): F.paste(Image.fromarray(f,'RGBA'),((i%6)*L,(i//6)*A))
    return F
# ---- fumo: 16 pose, 224x384, colonna che sale e piega a destra; piede in basso a un quarto
def fumo(N=16,L=224,A=384):
    n=fbm(6,4,5); out=[]
    X,Y=np.meshgrid((np.arange(L)+.5)/L,1-(np.arange(A)+.5)/A)
    for i in range(N):
        T=i/N; asse=.24+.42*Y**1.7; mezzo=.085+.25*Y**.9
        q=n((X-asse)*5/(.6+Y)+11,Y*4.2-T*6,T*4); d=np.abs(X-asse)/mezzo
        I=np.clip(1.25-d*d*1.1+(q-.5)*2.7,0,1)*np.clip(Y*9,0,1)*np.clip((1-Y)*1.9,0,1)**1.15
        lato=np.clip((X-asse)/mezzo*.5+.5,0,1); lum=.15+.20*q+.10*(1-lato); caldo=np.clip(1-Y*5,0,1)
        c=np.dstack([lum*1.06+caldo*.25,lum*.98+caldo*.08,lum*.94+caldo*.03,I*.92]); out.append((np.clip(c,0,1)*255).astype(np.uint8))
    F=Image.new('RGBA',(L*8,A*2))
    for i,f in enumerate(out): F.paste(Image.fromarray(f,'RGBA'),((i%8)*L,(i//8)*A))
    return F
f=fiamme(); f.save('rogo.webp',quality=82,alpha_quality=80,method=6); s=fumo(); s.save('fumata.webp',quality=70,alpha_quality=70,method=6)
import os; print(f.size,os.path.getsize('rogo.webp')//1024,'KB',s.size,os.path.getsize('fumata.webp')//1024,'KB')
b=Image.new('RGB',(1536,700),(70,58,50)); b.paste(f.crop((0,0,1536,256)),(0,0),f.crop((0,0,1536,256))); z=s.crop((0,0,1536,384)); b.paste(Image.new('RGB',(1536,384),(170,150,120)),(0,290)); b.paste(z,(0,290),z); b.save('prova.png')
