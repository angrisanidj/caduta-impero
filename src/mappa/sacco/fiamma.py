# Fogli di fiamma e di fumo per il sacco del 410 (particelle, a ciclo chiuso). python fiamma.py <cartella>
import sys, numpy as np
from PIL import Image
OUT=sys.argv[1]; N=16; W,H=120,170; S=2; w,h=W*S,H*S
r=np.random.default_rng(410); n=84; ph=r.random(n); x0=r.uniform(-.27,.27,n); am=r.random(n)*.05+.02; fr=r.random(n)*6.28; sz=r.random(n)*.5+.75
yy,xx=np.mgrid[0:h,0:w].astype(np.float32)
fog=np.zeros((H,W*N,4),np.uint8)
for f in range(N):
    d=np.zeros((h,w),np.float32); t=np.zeros((h,w),np.float32)
    for i in range(n):
        q=(f/N+ph[i])%1.0; y=(1-.09-q**.9*(.86-1.05*abs(x0[i])))*h; x=(.48+x0[i]*(1-q*.62)+am[i]*1.5*np.sin(6.28*(q*1.1)+fr[i])+.06*q*q)*w; rr=(.075*(1-q)**.9+.010)*w*sz[i]
        g=np.exp(-(((xx-x)/rr)**2+((yy-y)/(rr*2.3))**2)); k=(1-q)**.6*min(1,q*9)
        d+=g*k; t+=g*k*(1-q)
    a=1-np.exp(-d*.8); heat=np.clip(d*.15,0,1)
    c=np.zeros((h,w,3),np.float32); st=[(0,(150,28,8)),(.25,(226,72,16)),(.5,(255,140,34)),(.78,(255,206,96)),(1,(255,246,212))]
    for j in range(3): c[...,j]=np.interp(heat,[s[0] for s in st],[s[1][j] for s in st])
    al=np.clip((a-.10)/.62,0,1)**1.15
    im=np.dstack([c,al*255]).clip(0,255).astype(np.uint8); fog[:,f*W:(f+1)*W]=np.asarray(Image.fromarray(im,'RGBA').resize((W,H),Image.LANCZOS))
Image.fromarray(fog,'RGBA').save(OUT+'/fiamma.webp',quality=82,method=6)
b=Image.new('RGBA',(W*N,H),(30,34,56,255)); b.alpha_composite(Image.fromarray(fog,'RGBA')); b.convert('RGB').save(OUT+'/x-fiamma.jpg',quality=88)
import os; print(os.path.getsize(OUT+'/fiamma.webp'))
