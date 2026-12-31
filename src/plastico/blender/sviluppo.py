# sviluppo.py <entrata.png> <uscita.png> [forza 0-1, di norma .75]: lo sviluppo da fotografia dopo la resa (31 dicembre 2026): contrasto locale largo, curva dolce, colore un poco piu' pieno. La trasparenza resta identica.
import sys, numpy as np
from PIL import Image, ImageFilter
def sviluppa(i,k=.75):
    i=i.convert('RGBA'); a=np.asarray(i).astype(np.float32)/255; c=a[...,:3]; al=a[...,3:]; l=(c*[.3,.59,.11]).sum(-1,keepdims=True); r=i.size[0]/1350*28
    f=lambda x: np.asarray(Image.fromarray((np.clip(x[...,0],0,1)*255).astype(np.uint8)).filter(ImageFilter.GaussianBlur(r))).astype(np.float32)[...,None]/255
    m=f(l*al)/np.maximum(f(al),.02); l2=np.clip(l+(l-m)*.22,0,1); l2=np.clip(l2+(l2-.52)*.256*(1-(2*l2-1)**2)-.012,0,1); q=np.clip(l2+(c/np.maximum(l,1e-3)-1)*l2*1.16,0,1); q=c*(1-k)+q*k
    return Image.fromarray((np.concatenate([q,al],-1)*255+.5).astype(np.uint8))
if __name__=='__main__': sviluppa(Image.open(sys.argv[1]),float(sys.argv[3]) if len(sys.argv)>3 else .75).save(sys.argv[2])
