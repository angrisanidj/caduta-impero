import sys,os
from PIL import Image
D,OUT,S=sys.argv[1:4]
for f in sorted(os.listdir(D)):
    if not f.endswith('.webp') or (len(sys.argv)>4 and f[:-5] not in sys.argv[4].split(',')): continue
    im=Image.open(os.path.join(D,f)).convert('RGBA'); W,H=im.size; g=Image.new('RGBA',(1,H))
    P=[(0,(151,183,211)),(.1,(164,193,213)),(.35,(200,214,223)),(.6,(222,226,222)),(1,(228,228,216))]
    for y in range(H):
        t=y/H
        for (a,c),(b,d) in zip(P,P[1:]):
            if a<=t<=b: k=(t-a)/(b-a); g.putpixel((0,y),tuple(round(c[i]+(d[i]-c[i])*k) for i in range(3))+(255,)); break
    g=g.resize((W,H)); g.alpha_composite(im); o=os.path.join(OUT,f[:-5]+S+'.webp'); g.convert('RGB').save(o,quality=86,method=6); print(o,os.path.getsize(o)//1024,'KB')
