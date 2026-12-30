# gente2-foglio.py <uscita.webp>: secondo foglio dei passanti (gente2.sh): quattro file 8-dopo-corsa (genta0-3) e sotto le cose in mano; stesse tinte del primo (gente-foglio.py)
import sys,os,numpy as np; from PIL import Image
W,A=1344,2190; F=Image.new('RGBA',(W,A)); y=0
for i in range(4):
    im=Image.open(f'uscite/genta{i}.png').convert('RGBA'); print(i,im.size); h=round(736*.7*(i+1))-round(736*.7*i); im=im if im.size==(W,h) else im.resize((W,h),Image.LANCZOS); F.paste(im,(0,y)); y+=h
c=Image.open('uscite/cose.png').convert('RGBA'); print('cose',c.size,'riga a',y); w=round(c.width*(A-y)/c.height); c=c if c.size==(w,A-y) else c.resize((w,A-y),Image.LANCZOS); F.paste(c,(0,y))
a=np.asarray(F,np.float32)/255; c=a[...,:3]*np.array([1.0,.99,.97]); g=c@np.array([.3,.59,.11],np.float32); pel=np.clip((c[...,0]-c[...,2])/np.maximum(c[...,0],.05)*3-.35,0,1); c=g[...,None]+(c-g[...,None])*(.97+.10*pel)[...,None]; c=np.clip(c,0,1)**1.16; c=c+.10*(c*c*(3-2*c)-c)
F=Image.fromarray((np.clip(np.concatenate([c,a[...,3:]],-1),0,1)*255+.5).astype(np.uint8),'RGBA'); F.save(sys.argv[1],quality=84,alpha_quality=90,method=6); print(F.size,round(os.path.getsize(sys.argv[1])/1024),'KB')
