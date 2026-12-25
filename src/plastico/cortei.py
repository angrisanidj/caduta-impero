# foglio delle persone dei cortei e le due tavole della piazza: python cortei.py <cartella delle tavole png> <img/infografiche/cortei>
import sys,os
from PIL import Image
D,U=sys.argv[1:3]; os.makedirs(U,exist_ok=True)
K=['clero','monaci','monache','bambini','laici','vedove','spose']
W=Image.new('RGBA',(24*78,14*112))
for i,k in enumerate(K):
    for j in (0,1): W.paste(Image.open(f'{D}/co_fila_{k}{j}.png').convert('RGBA'),(0,(i*2+j)*112))
W.save(f'{U}/gente.webp',quality=86,method=6)
for n in ('santamaria','santamaria-v'): Image.open(f'{D}/co_{n}.png').convert('RGBA').save(f'{U}/{n}.webp',quality=84,method=6)
