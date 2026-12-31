# le tavole della Curia dalle rese alla copia: python monta-curia.py <tavola,..|tutte> [prova]   (prova: legge uscite/prove a mezza misura e scrive uscite/_mc-<tavola>.jpg)
# dietro il trasparente va lo stesso sfondo della tavola di prima (cielo o carta), riga per riga
import sys, os, json, numpy as np; from PIL import Image, ImageFilter
from luce import sviluppa; FZ=float(os.environ.get('LUCE','.7'))      # la stessa luce delle case, un poco meno forte
R='C:/Progetti/caduta-impero/'; VEC=R+'img/infografiche/curia/'; NUO=R+'src/prove/ottim/case31/sito/img/infografiche/curia/'; PR='prova' in sys.argv; F='uscite/prove/' if PR else 'uscite/finali/'
T=json.load(open('tavole.json',encoding='utf8'))['gruppi']['curia']; L=[n for n in T if os.path.exists(F+n+'.png')] if sys.argv[1]=='tutte' else sys.argv[1].split(','); a=b=0
def sfondo(v,al):
    H,W=al.shape; o=np.asarray(v.convert('RGB'),float); vu=al<8; q=np.full((H,3),np.nan)
    for y in range(H):
        if vu[y].sum()>12: q[y]=np.median(o[y][vu[y]],0)
    ok=~np.isnan(q[:,0]); 
    if not ok.any(): return np.zeros((H,W,3))
    ys=np.arange(H); q=np.stack([np.interp(ys,ys[ok],q[ok,k]) for k in range(3)],1); m=max(5,H//12); p=np.pad(q,((m,m),(0,0)),mode='edge'); k=np.ones(2*m+1)/(2*m+1); q=np.stack([np.convolve(p[:,i],k,'valid') for i in range(3)],1)
    return q[:,None]+np.random.default_rng(3).normal(0,.8,(H,W,1))
def cielo(d):      # una tavola nuova (porte_v) non ha un'immagine di prima: il cielo di «nuova», riga per riga
    c=np.asarray(Image.open(VEC+'nuova.webp').convert('RGB'),float)[:120,:200]; r_=np.median(c,1); q=np.concatenate([r_[np.linspace(0,119,d[1]//3).astype(int)],np.repeat(r_[-1:],d[1]-d[1]//3,0)]); return Image.fromarray(np.repeat(q[:,None],d[0],1).astype(np.uint8))
RIT={'ara0':[(241,670),(87,658),(86,873),(285,614)],'ara1':[(110,841),(175,755),(218,699),(279,614),(80,655)]}      # puntini neri (due pixel) sulla spalla dei due senatori vecchi: vuoto sotto lo scollo, corretto poi in umani/scene_seduti.py
def ritocca(im,P):
    a=np.asarray(im).astype(float).copy()
    for x,y in P:
        r=a[y-5:y+6,x-5:x+6]; g=r.mean(2); m=g<np.median(g)-22; m[:2]=m[-2:]=False; m[:,:2]=m[:,-2:]=False; r[m]=np.median(r[2:9,2:9][~m[2:9,2:9]],0)
    return Image.fromarray(np.clip(a,0,255).astype(np.uint8))
for n in L:
    im=Image.open(F+n+'.png').convert('RGBA'); v=Image.open(VEC+n+'.webp') if os.path.exists(VEC+n+'.webp') else cielo(im.size)
    if PR: v=v.resize(im.size,Image.LANCZOS)
    elif im.size!=v.size: im=im.convert('RGBa').resize(v.size,Image.LANCZOS).convert('RGBA')      # rese a 1500, in pagina 1350
    assert im.size==v.size,(n,im.size,v.size); al=np.asarray(im)[...,3]; H,W=al.shape
    fo=Image.fromarray(np.dstack([np.clip(sfondo(v,al),0,255),np.full((H,W),255)]).astype(np.uint8),'RGBA'); im=sviluppa(Image.alpha_composite(fo,im).convert('RGB'),FZ)
    if n in RIT and not PR: im=ritocca(im,RIT[n])
    if PR: im.save(f'uscite/_mc-{n}.jpg',quality=92); print(n,'prova'); continue
    if n in ('incendio','altare','ara1','eugenio'): im.filter(ImageFilter.UnsharpMask(1.1,45,2)).save(f'uscite/_mc-{n}.png')      # base non compressa per il fuoco e per la fiamma dell'altare
    im.filter(ImageFilter.UnsharpMask(1.1,45,2)).save(NUO+n+'.webp',quality=75,method=6); x,y=(os.path.getsize(VEC+n+'.webp')/1024 if os.path.exists(VEC+n+'.webp') else 0),os.path.getsize(NUO+n+'.webp')/1024; a+=x; b+=y; print(n,im.size,'%d -> %d KB'%(x,y))
print('totale %d -> %d KB'%(a,b))
