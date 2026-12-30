# dalle rese finite alla copia: python monta.py <tavola,tavola..|tutte>   (png RGBA -> webp nello stesso formato di prima; qualita' scelta sul peso)
import sys, os, numpy as np; from PIL import Image, ImageFilter; from luce import sviluppa
SU={'q2facciata':'q2aperta','q3tegole':'q3aperta','q6tetti':'q6aperta','q6atrio':'q6aperta','q9tetti':'q9vicino','q9piano':'q9terra'}      # chi si posa su chi: la stessa luce (luce.py), senza cuciture
FZ=float(os.environ.get('LUCE','.85'))
VEC='C:/Progetti/caduta-impero/img/infografiche/case/'; NUO='C:/Progetti/caduta-impero/src/prove/ottim/case31/sito/img/infografiche/case/'; F='uscite/finali/'
TG={'q10insula_r':(107,32,1091,760),'q10domus_r':(123,51,1153,727),'q10nerva_r':(143,13,1140,772)}      # quadro 10: ritagli di 1400x800, gli stessi numeri di TG in js/infografiche.js (innesto2.py)
L=[f[:-4] for f in sorted(os.listdir(F)) if f.endswith('.png')] if sys.argv[1]=='tutte' else sys.argv[1].split(','); a=b=0
for n in L:
    im=Image.open(F+n+'.png').convert('RGBA'); v=Image.open(VEC+n+'.webp')
    if n in TG: assert im.size==(1400,800); x_,y_,w_,h_=TG[n]; b_=im.getbbox(); assert b_[0]>=x_ and b_[1]>=y_ and b_[2]<=x_+w_ and b_[3]<=y_+h_,(n,b_); im=im.crop((x_,y_,x_+w_,y_+h_))
    else: assert im.size==v.size,(n,im.size,v.size)
    if n.startswith('q3tegole'):      # le tegole del quadro 3 erano piu' rosse dello stesso tetto nel quadro 2: stesso colore medio
        g=np.asarray(Image.open(F+'q2aperta.png').convert('RGB'))[120:225,450:1100].reshape(-1,3).mean(0); q=np.asarray(im).astype(np.float32); m=q[...,3]>250; q[...,:3]*=g/q[m][:,:3].mean(0); im=Image.fromarray(np.clip(q,0,255).astype(np.uint8),'RGBA')
    if n.startswith('q6tetti'):      # idem i tetti della domus, che si sollevano: stesso colore della casa ancora chiusa
        c_=np.asarray(Image.open(F+n.replace('tetti','chiusa')+'.png').convert('RGB')).astype(np.float32); q=np.asarray(im).astype(np.float32); m=(q[...,3]>250)&(q[...,0]>q[...,2]*1.35); m2=m&(c_[...,0]>c_[...,2]*1.35); q[...,:3]*=c_[m2].mean(0)/q[m][:,:3].mean(0); im=Image.fromarray(np.clip(q,0,255).astype(np.uint8),'RGBA')
    al=np.asarray(im)[...,3]
    if v.mode=='RGB':
        if n.startswith('dm'):      # casa del Menandro: si guarda da dentro, dietro il cielo (sfumatura dal blu alto al chiaro dell'orizzonte)
            H,W=im.size[1],im.size[0]; y=np.clip(np.linspace(0,1,H)/.5,0,1)[:,None]; ci=np.array([[116,166,212]])*(1-y)+np.array([[206,224,232]])*y; ci=np.repeat(ci[:,None],W,1)+np.random.default_rng(3).normal(0,.7,(H,W,1)); im=Image.alpha_composite(Image.fromarray(np.dstack([np.clip(ci,0,255),np.full((H,W),255)]).astype(np.uint8),'RGBA'),im); al=np.asarray(im)[...,3]
        if al.min()<250: print(n,'ATTENZIONE: trasparente in',round(float((al<250).mean())*100,2),'% del quadro')
        im=sviluppa(im.convert('RGB'),FZ).filter(ImageFilter.UnsharpMask(1.0,28,3)); im.save(NUO+n+'.webp',quality=70,method=6)
    else:
        k=n[:-2] if n.endswith('_v') else n; g=F+SU[k]+n[len(k):]+'.png' if k in SU else ''; sotto=Image.open(g).convert('RGBA') if os.path.exists(g) else None; im=sviluppa(im,FZ,sotto if sotto is not None and sotto.size==im.size else None); im.save(NUO+n+'.webp',quality=75,alpha_quality=88,method=6)
    x,y=os.path.getsize(VEC+n+'.webp')/1024,os.path.getsize(NUO+n+'.webp')/1024; a+=x; b+=y; print(n,im.size,'%d -> %d KB'%(x,y))
print('totale %d -> %d KB'%(a,b))
