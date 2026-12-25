# cielo a nuvole dietro la tavola del Vallo, poi webp senza trasparenza: python cielo.py <png> <webp> [campioni]
import sys,numpy as np
from PIL import Image,ImageFilter
im=Image.open(sys.argv[1]).convert('RGBA'); W,H=im.size; R=np.random.default_rng(39)
def rum(w,h,fx,fy,seme):
    r=np.random.default_rng(seme).random((fy+2,fx+2)); y=np.linspace(0,fy,h); x=np.linspace(0,fx,w); j=y.astype(int); i=x.astype(int); v=(y-j)[:,None]; u=(x-i)[None,:]; u=u*u*(3-2*u); v=v*v*(3-2*v)
    return (r[j][:,i]*(1-u)+r[j][:,i+1]*u)*(1-v)+(r[j+1][:,i]*(1-u)+r[j+1][:,i+1]*u)*v
h=int(H*.42); y=np.linspace(0,1,h)[:,None]
def nuv(dx,s):      # nuvole in prospettiva: piu' schiacciate verso l'orizzonte
    n=sum(a*rum(W,h,int(3*2**k),int(5*2**k),s+k) for k,a in enumerate((.44,.26,.15,.09,.06))); return n
idx=((.62*y[:,0]+.38*y[:,0]**2)*(h-1)).astype(int)
n=nuv(0,5)[idx]; m=np.clip((n-.46)/.2,0,1); m=m*m*(3-2*m); lu=np.clip((np.roll(n,9,0)-n)*7+.66,0,1)
top=np.array([104,150,190.]); bas=np.array([208,222,226.]); cielo=top+(bas-top)*(y[...,None]**.8)
nub=np.array([172,182,192.])+(np.array([252,249,240.])-np.array([172,182,192.]))*lu[...,None]; m=(m*(1-.35*y))[...,None]*.92
c=np.zeros((H,W,3)); c[:h]=cielo*(1-m)+nub*m; c[h:]=bas
b=Image.fromarray(np.clip(c,0,255).astype('uint8')).filter(ImageFilter.GaussianBlur(W/900)).convert('RGBA'); b.alpha_composite(im); b=b.convert('RGB'); b.save(sys.argv[2],quality=86,method=6)
