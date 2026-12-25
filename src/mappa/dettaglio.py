"""Rilievo fine dell'Italia centrale, secondo passo (si veda dettaglio.mjs): stesse quote e stesse luci di fondale.py, quote interpolate con una B-spline cubica.
Scrive un'immagine con la trasparenza: bianco dove il versante prende luce, nero dove e' in ombra. Uso: python dettaglio.py uscita.webp
"""
import os, sys
import numpy as np
from PIL import Image
Q, USCITA = os.path.join(os.path.dirname(os.path.abspath(__file__)), 'grezzi', 'quote'), sys.argv[1]
with open(os.path.join(Q, 'dettaglio.bin'),'rb') as f: w,h=np.fromfile(f,dtype=np.int32,count=2); mpp=float(np.fromfile(f,dtype=np.float32,count=1)[0]); g=np.fromfile(f,dtype=np.float32).reshape(h,w,2)
S=64*256; u=(g[...,0]+180)/360*S-.5; v=(1-np.arcsinh(np.tan(np.radians(g[...,1])))/np.pi)/2*S-.5
x0,x1,y0,y1=[int(t) for t in (u.min()//256,u.max()//256,v.min()//256,v.max()//256)]
M=np.zeros(((y1-y0+1)*256,(x1-x0+1)*256),np.float32)
for x in range(x0,x1+1):
    for y in range(y0,y1+1):
        a=np.asarray(Image.open(f'{Q}/6_{x}_{y}.png').convert('RGB')).astype(np.float32); M[(y-y0)*256:(y-y0+1)*256,(x-x0)*256:(x-x0+1)*256]=a[...,0]*256+a[...,1]+a[...,2]/256-32768
u=u-x0*256; v=v-y0*256; M=np.maximum(M,0); i=np.floor(u).astype(int); j=np.floor(v).astype(int); fu=u-i; fv=v-j
B=lambda t:((1-t)**3/6,(3*t**3-6*t**2+4)/6,(-3*t**3+3*t**2+3*t+1)/6,t**3/6)
e=np.zeros((h,w),np.float64); bu,bv=B(fu),B(fv)
for a in range(4):
    for b in range(4): e+=M[np.clip(j+b-1,0,M.shape[0]-1),np.clip(i+a-1,0,M.shape[1]-1)]*bu[a]*bv[b]
def sfoca(a,r):
    k=np.ones(2*r+1)/(2*r+1)
    for _ in range(2):
        for ax in (0,1): a=np.apply_along_axis(lambda z:np.convolve(np.pad(z,r,mode='edge'),k,mode='valid'),ax,a)
    return a
def luce(a,ex):
    gy,gx=np.gradient(a); gx,gy=gx/mpp*ex,gy/mpp*ex; n=np.sqrt(gx*gx+gy*gy+1); s=0; pi=0
    for lx,ly,lz,p in ((-.62,-.62,.60,.62),(-.95,-.1,.45,.2),(.1,-.95,.45,.18)):
        q=np.sqrt(lx*lx+ly*ly+lz*lz); s=s+p*np.maximum(0,(-gx*lx-gy*ly+lz)/q/n); pi+=p*lz/q
    return s/pi
L=luce(e,9)*.66+luce(sfoca(e,16),14)*.34; d=L-1
out=np.where(d<0,np.tanh(d*1.2)*92,np.tanh(d*1.5)*84); a=np.clip(np.abs(out)*2,0,190).astype(np.uint8); c=np.where(out<0,0,255).astype(np.uint8)
# il tono cambia segno dove l'alfa e' zero: nessun bordo
im=Image.fromarray(np.stack([c,c,c,a],-1),'RGBA'); im.save(USCITA,quality=60,alpha_quality=70,method=6); print(im.size,os.path.getsize(USCITA)//1024,'KB',mpp)
