# Dal giorno alla notte: python piatti.py <cartella sorgente> <cartella uscita> nome[:n|g] ...   (n notte, g giorno)
import sys, json, os, numpy as np
from PIL import Image, ImageFilter
SRC,OUT=sys.argv[1:3]; os.makedirs(OUT,exist_ok=True)
def orizz(j,H):
    m=np.array(j['m']).reshape(4,4).T; p=np.array(j['p'])
    # direzione orizzontale davanti alla camera: punto lontanissimo alla stessa quota
    inv=np.linalg.inv(m); a=inv@np.array([0,0,-1,1.]); b=inv@np.array([0,0,1,1.]); d=b[:3]/b[3]-a[:3]/a[3]; d[1]=0; d/=np.linalg.norm(d)
    q=m@np.append(p+d*1e6,1); return (1-(q[1]/q[3]+1)/2)*H
FIN={'PL':[(.485,.42,.545,.49),(.55,.38,.645,.47),(.60,.44,.69,.535),(.72,.39,.74,.42),(.38,.52,.485,.605)],'PP':[(.405,.485,.495,.565),(.505,.44,.64,.535),(.585,.52,.67,.605),(.77,.43,.79,.475),(.23,.61,.40,.712)]}
rng=np.random.default_rng(24)
for a in sys.argv[3:]:
    p=(a.split(':')+['n','0'])[:3]; n,modo=p[0],p[1]; giu=float(p[2]) if len(a.split(':'))>2 else 0; im=Image.open(f'{SRC}/{n}.png').convert('RGB'); W,H=im.size; c=np.asarray(im,np.float32); yo=orizz(json.load(open(f'{SRC}/{n}.json')),H); yo=giu*H if giu else yo
    yy=np.mgrid[0:H,0:W][0].astype(np.float32); g=c@np.array([.3,.59,.11],np.float32)
    # cielo: sopra l'orizzonte e chiaro, collegato all'alto (gli edifici davanti al cielo sono piu' scuri)
    chiaro=(g>150)&(np.abs(c[...,0]-c[...,2])<46); m=chiaro&(yy<yo+3); s=np.cumprod(m,axis=0).astype(np.float32); s=np.asarray(Image.fromarray((s*255).astype(np.uint8)).filter(ImageFilter.GaussianBlur(1.1)),np.float32)/255
    if giu: u=np.clip((yy/H-giu)/.12,0,1); s=1-u*u*(3-2*u)
    if modo=='g': 
        o=g[...,None]+(c-g[...,None])*.86; o=255*np.clip(o/255,0,1)**1.04; t='g'
    else:
        verde=np.clip((np.minimum(c[...,0],c[...,1])-c[...,2]-18)/60,0,1)*np.clip((c[...,1]-c[...,0]+26)/30,0,1); x=np.clip((g-14)/226,0,1)**1.12; verde=np.asarray(Image.fromarray((verde*255).astype(np.uint8)).filter(ImageFilter.GaussianBlur(W/260)),np.float32)/255; x=x*(1-(.18 if giu else .40)*verde); st=[0,.22,.5,.78,1]; R=np.interp(x,st,[10,34,74,126,178]); G=np.interp(x,st,[13,41,86,140,190]); B=np.interp(x,st,[30,72,128,178,220]); o=np.dstack([R,G,B])
        tinta=(c/np.maximum(g[...,None],8)); tinta=np.clip(tinta,.45,1.9); o=o*(1+(tinta-1)*np.array([.62,.42,.22],np.float32))
        t='n'
        f=np.clip(yy/max(yo,1),0,1)[...,None]; ci=np.array([13,18,44.])*(1-f**1.6)+np.array([54,66,112.])*f**1.6; o=o*(1-s[...,None])+ci*s[...,None]
        # stelle
        k=int(W*yo/5200); xs=rng.integers(0,W,k); ys=(rng.random(k)**1.4*yo*.8).astype(int)
        for i in range(k):
            if s[min(ys[i],H-1),xs[i]]>.98: o[ys[i],xs[i]]+=np.array([120,125,140.])*rng.random()**2
        # la foschia della notte verso l'orizzonte
        h=np.clip(1-np.abs(yy-yo)/(H*.05),0,1)[...,None]*(1-s[...,None])*(yy>yo)[...,None]*(0 if giu else .5); o=o*(1-h)+np.array([54,66,112.])*h
    if n in FIN and modo=='n':
        # le finestre della basilica illuminate da dentro
        xx=np.mgrid[0:H,0:W][1]/W; yf=yy/H; k=np.zeros((H,W),bool)
        for (a0,b0,a1,b1) in FIN[n]: k|=(xx>a0)&(xx<a1)&(yf>b0)&(yf<b1)
        k&=(g<60); vis=np.zeros_like(k); buone=np.zeros_like(k); U=W/1500
        for y0,x0 in zip(*np.nonzero(k)):
            if vis[y0,x0]: continue
            pila=[(y0,x0)]; vis[y0,x0]=True; c0=[]
            while pila:
                a,b=pila.pop(); c0.append((a,b))
                for a2,b2 in ((a+1,b),(a-1,b),(a,b+1),(a,b-1)):
                    if k[a2,b2] and not vis[a2,b2]: vis[a2,b2]=True; pila.append((a2,b2))
            ys=[q[0] for q in c0]; xs2=[q[1] for q in c0]; hh=max(ys)-min(ys)+1; ww=max(xs2)-min(xs2)+1; n2=len(c0)
            if 7<=n2<=1100 and hh>=ww*1.15 and hh<62 and n2>.5*hh*ww:
                for a,b in c0: buone[a,b]=True
        FM=os.path.join(os.path.dirname(os.path.abspath(__file__)),'finestre-'+n+'.png')      # 27 dicembre 2026: con le transenne le finestre non sono più scure e dalla tinta non si riconoscono: valgono quelle della tavola approvata (stessa camera, stesso edificio)
        if os.path.exists(FM) and Image.open(FM).size==(W,H): buone=np.asarray(Image.open(FM).convert('L'))>127
        k=buone; k=np.asarray(Image.fromarray((k*255).astype(np.uint8)).filter(ImageFilter.MaxFilter(3)).filter(ImageFilter.GaussianBlur(.8)),np.float32)[...,None]/255
        al=np.asarray(Image.fromarray((k[...,0]*255).astype(np.uint8)).filter(ImageFilter.GaussianBlur(W/110)),np.float32)[...,None]/255; al2=np.asarray(Image.fromarray((k[...,0]*255).astype(np.uint8)).filter(ImageFilter.GaussianBlur(W/34)),np.float32)[...,None]/255
        o=o*(1-k)+np.array([255,206,122.])*k; o=o+al*np.array([190,128,52.])*.9+al2*np.array([190,128,60.])*1.1
    o=np.clip(o,0,255).astype(np.uint8); f=f'{OUT}/{n}-{t}.webp'; Image.fromarray(o).save(f,quality=72,method=6); print(f,os.path.getsize(f)//1024,'KB','orizzonte',round(yo))
