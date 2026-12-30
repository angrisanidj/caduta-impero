# ritocchi.py: i fondi ciechi fra due muri delle terme (tm*) escono neri pieni: si riportano al bruno in ombra che aveva la tavola di prima. Lavora sulle png finite; l'originale resta in uscite/prima-ritocco
import os,shutil,numpy as np; from PIL import Image, ImageFilter
B={'tm':(.655,.27,.73,.52),'v':(.60,.33,.72,.60)}; os.makedirs('uscite/prima-ritocco',exist_ok=True)
for n in ('tm1','tm2','tm3','tm1_v','tm2_v','tm3_v'):
    f='uscite/finali/%s.png'%n
    if not os.path.exists(f): print(n,'manca'); continue
    p='uscite/prima-ritocco/%s.png'%n
    if os.path.exists(p) and os.path.getmtime(p)>=os.path.getmtime(f): print(n,'gia ritoccata'); continue
    shutil.copy2(f,p); a=np.asarray(Image.open(f).convert('RGBA')).astype(float); H,W=a.shape[:2]; x0,y0,x1,y1=B['v' if n.endswith('_v') else 'tm']; X0,Y0,X1,Y1=int(x0*W),int(y0*H),int(x1*W),int(y1*H); r=a[Y0:Y1,X0:X1]
    l=r[...,:3].max(-1); m=np.clip((44-l)/14,0,1)*(r[...,3]>250)*(r[...,1]<=r[...,0]+3); m=np.asarray(Image.fromarray((m*255).astype(np.uint8)).filter(ImageFilter.GaussianBlur(.7)),float)/255
    yy=np.linspace(0,1,r.shape[0])[:,None]; g=np.random.default_rng(4).normal(0,2.2,l.shape); c=np.stack([92+g,69+g,53+g],-1); r[...,:3]=r[...,:3]*(1-m[...,None])+c*m[...,None]; a[Y0:Y1,X0:X1]=r; Image.fromarray(np.clip(a,0,255).astype(np.uint8),'RGBA').save(f); os.utime(p,None); print(n,'punti schiariti',int((m>.5).sum()))
# q10domus_r: tre fessure nere fra una falda e l'altra della domus in piccolo (il coppo d'orlo visto da sotto): portate al rosso in ombra delle tegole
n='q10domus_r'; f='uscite/finali/%s.png'%n; p='uscite/prima-ritocco/%s.png'%n
if os.path.exists(f) and not(os.path.exists(p) and os.path.getmtime(p)>=os.path.getmtime(f)):
    shutil.copy2(f,p); a=np.asarray(Image.open(f).convert('RGBA')).astype(float)
    for x0,y0,x1,y1 in ((704,258,776,282),(545,288,616,313),(868,228,910,249)):
        r=a[y0:y1,x0:x1]; l=r[...,:3].max(-1); m=np.clip((88-l)/30,0,1)*(r[...,3]>250); m=np.asarray(Image.fromarray((m*255).astype(np.uint8)).filter(ImageFilter.GaussianBlur(.6)),float)/255; g=np.random.default_rng(6).normal(0,4,l.shape); c=np.stack([112+g,58+g,44+g],-1); r[...,:3]=r[...,:3]*(1-m[...,None])+c*m[...,None]; a[y0:y1,x0:x1]=r
    Image.fromarray(np.clip(a,0,255).astype(np.uint8),'RGBA').save(f); os.utime(p,None); print(n,'ritoccata')
