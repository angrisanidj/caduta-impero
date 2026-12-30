# dal bagliore reso in Blender (solo luci del fuoco) all'immagine trasparente: python luce.py uscite/luce-k.png ../../ottim/case31/sito/img/infografiche/case/luce5.webp [guadagno] [larghezza]
import sys, os, numpy as np; from PIL import Image, ImageFilter
a=np.asarray(Image.open(sys.argv[1]).convert('RGB'),np.float32)/255; g=float(sys.argv[3]) if len(sys.argv)>3 else 1.; a=np.clip(a*g,0,1); m=a.max(-1,keepdims=True); c=a/np.maximum(m,1/255); al=np.clip(m*.9,0,.9)
im=Image.fromarray((np.concatenate([c,al],-1)*255+.5).astype(np.uint8),'RGBA'); L=int(sys.argv[4]) if len(sys.argv)>4 else im.size[0]; im=im.resize((L,round(im.size[1]*L/im.size[0])),Image.LANCZOS); im.save(sys.argv[2],quality=78,alpha_quality=80,method=6); print(im.size,round(os.path.getsize(sys.argv[2])/1024),'KB')
