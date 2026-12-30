# foglio-ritaglio.py <misura> <quadro> <uscita.jpg> <x0,y0,x1,y1 frazioni> [largo] [colonne] [ms,ms,...]: solo la scena, per guardare le persone
import sys,glob,re; from PIL import Image,ImageDraw
m,q,u,b=sys.argv[1:5]; b=list(map(float,b.split(','))); L=int(sys.argv[5]) if len(sys.argv)>5 else 660; C=int(sys.argv[6]) if len(sys.argv)>6 else 3; W=set(sys.argv[7].split(',')) if len(sys.argv)>7 else None
K=lambda f:re.search(r'_(\d+)\.png',f)[1]; F=[f for f in sorted(glob.glob(f'uscite/foto-case/{m}_{q}_*.png'),key=lambda f:int(K(f))) if not W or K(f) in W]; S=None
for k,f in enumerate(F):
    i=Image.open(f).convert('RGB'); i=i.crop((int(b[0]*i.width),int(b[1]*i.height),int(b[2]*i.width),int(b[3]*i.height))); i=i.resize((L,round(L*i.height/i.width)),3)
    if S is None: h=i.height; S=Image.new('RGB',(C*L,h*(-(-len(F)//C))))
    S.paste(i,(k%C*L,k//C*h)); d=ImageDraw.Draw(S); d.rectangle((k%C*L,k//C*h,k%C*L+44,k//C*h+14),fill=(0,0,0)); d.text((k%C*L+4,k//C*h+2),K(f),fill=(255,240,60))
S.save(u,quality=90); print(u,S.size,len(F))
