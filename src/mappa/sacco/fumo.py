# Uno sbuffo di fumo morbido, a grana di nuvola. python fumo.py <cartella>
import sys, numpy as np, os
from PIL import Image, ImageFilter
N=150; r=np.random.default_rng(7); tot=np.zeros((N,N))
for o in range(1,6):
    k=2**o+1; g=Image.fromarray((r.random((k,k))*255).astype(np.uint8)).resize((N,N),Image.BICUBIC); tot+=np.asarray(g,float)/255/2**(o*.75)
tot=(tot-tot.min())/(tot.max()-tot.min()); yy,xx=np.mgrid[0:N,0:N]; d=np.hypot(xx-N/2,yy-N/2)/(N/2)
a=np.clip(1-d,0,1)**1.1*np.clip((tot-.28)*1.9+.15,0,1); v=.55+.45*tot
im=np.dstack([v*92,v*84,v*100]+[np.clip(a*1.5,0,1)*255]).astype(np.uint8); Image.fromarray(im,'RGBA').save(sys.argv[1]+'/fumo.webp',quality=70,method=6); print(os.path.getsize(sys.argv[1]+'/fumo.webp'))
b=Image.new('RGBA',(N,N),(120,120,140,255)); b.alpha_composite(Image.fromarray(im,'RGBA')); b.convert('RGB').save(sys.argv[1]+'/x-fumo.jpg')
