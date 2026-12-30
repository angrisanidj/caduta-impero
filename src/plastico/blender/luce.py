# luce.py: sviluppo finale di una tavola resa (dopo Blender, prima del webp): contrasto a S in luce, chiarezza locale, ombre un filo fredde e luci calde. forza 0-1. Uso da altri script: from luce import sviluppa; a mano: python luce.py <entra> <esce> [forza]
import sys,numpy as np; from PIL import Image,ImageFilter
def media(L,r):
    for asse in (0,1):
        P=np.pad(L,[(r+1,r) if k==asse else (0,0) for k in (0,1)],mode='edge').cumsum(asse,dtype=np.float64); n=2*r+1; L=((P[n:]-P[:-n]) if asse==0 else (P[:,n:]-P[:,:-n]))/n
    return L.astype(np.float32)
def sfoca(L,r): return media(media(media(L,r),r),r)
def sviluppa(im,forza=1.0,sotto=None):      # sotto = la tavola su cui questa si posa: le due devono avere la stessa luce, senza cuciture
    A=None
    if im.mode=='RGBA' and sotto is not None: A=im.getchannel('A'); im=Image.alpha_composite(sotto.convert('RGBA'),im).convert('RGB')
    elif im.mode=='RGBA' and im.getextrema()[3][0]<250:
        q=np.asarray(im).astype(np.float32); m=q[...,3:]/255; c=(q[...,:3]*m).sum((0,1))/max(1,m.sum()); A=im.getchannel('A'); im=Image.fromarray((q[...,:3]*np.minimum(1,m*4)+c*(1-np.minimum(1,m*4))).astype(np.uint8))
    if im.mode!='RGB': im=im.convert('RGB')
    a=np.asarray(im).astype(np.float32)/255; L=a@np.array([.2126,.7152,.0722],np.float32); w=max(im.size)
    B=sfoca(L,max(2,w//70)); c=L-B; L2=np.clip(L+.38*forza*c*(1-np.abs(2*L-1)**3),0,1)                    # chiarezza: stacca i volumi senza aloni
    S=L2-.42*forza*np.sin(2*np.pi*L2)/(2*np.pi)*np.where(L2<.5,.22,1)+.035*forza*np.exp(-((L2-.2)/.11)**2)      # curva a S: apre le luci; le ombre restano leggibili (interni dell'insula)
    S=np.clip(S,0,1); k=(S+1e-3)/(L+1e-3)*(1+.55*forza*np.clip((.36-B)/.30,0,1)*np.clip(L/.05,0,1)); o=a*k[...,None]; m=o.mean(-1,keepdims=True); o=m+(o-m)*(1+.10*forza)
    t=np.clip(S,0,1)[...,None]; o=o*(1+forza*(np.array([.022,.004,-.026])*np.clip((t-.45)/.55,0,1)+np.array([-.022,-.002,.03])*np.clip((.4-t)/.4,0,1)))
    r=Image.fromarray((np.clip(o,0,1)*255+.5).astype(np.uint8))
    if A is not None: r.putalpha(A)
    return r
if __name__=='__main__': sviluppa(Image.open(sys.argv[1]),float(sys.argv[3]) if len(sys.argv)>3 else 1).save(sys.argv[2],quality=94)
