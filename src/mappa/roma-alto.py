"""La citta' vista a piombo, per le piantine delle infografiche (js/infografiche.js, romaAlto).
   python src/mappa/roma-alto.py <cartella con r300.png r410.png r550.png r800.png> <cartella img>
   Le catture vengono dalla Roma in 3D di questa pagina: camera a 5.500 unita' sopra (-20, 0), 2420 x 2200 punti, x da -460 a 420 e z da -400 a 400,
   foschia della scena allontanata (RM.scene.fog.near = 2e4: senza questo si vede solo foschia), etichette nascoste. Due colori: carta (chiara) e notte."""
import sys,re,json
import numpy as np
from PIL import Image,ImageDraw,ImageFilter
QUI,IMG=sys.argv[1],sys.argv[2]; W,H=1760,1600
t=open('js/roma-topo.js',encoding='utf8').read(); m=re.search(r'"?mura"?\s*:\s*(\[\[.*?\]\])',t,re.S); mura=json.loads(m.group(1))
pt=[((p[0]+460)/880*W,(p[1]+400)/800*H) for p in mura]
def masch(cresce,sfuma):
    a=Image.new('L',(W,H),0); ImageDraw.Draw(a).polygon(pt,fill=255)
    if cresce: a=a.filter(ImageFilter.MaxFilter(cresce))
    return np.asarray(a.filter(ImageFilter.GaussianBlur(sfuma)),float)[...,None]/255
dentro=masch(41,26)
yy,xx=np.mgrid[0:H,0:W]; b=np.minimum(np.minimum(xx,W-1-xx),np.minimum(yy,H-1-yy)).astype(float); alfa=np.clip(b/170,0,1); alfa=(alfa*alfa*(3-2*alfa))
for a in (300,410,550,800):
    im=Image.open(f'{QUI}/r{a}.png').convert('RGB').resize((W,H),Image.LANCZOS)
    mo=np.asarray(im.filter(ImageFilter.GaussianBlur(13)),float); c=np.asarray(im,float)
    c=c*dentro+(mo*.9+c*.1)*(1-dentro)                                   # la campagna perde la scacchiera dei campi
    g=(c@[.3,.59,.11])[...,None]
    carta=g+(c-g)*(.92*dentro+.45*(1-dentro))
    carta=255*(np.clip(carta/255,0,1)**.78)                                   # piu' chiara, le ombre restano
    foglio=np.array([243,233,208.]); k=.1*dentro+.62*(1-dentro); carta=carta*(1-k)+foglio*k
    n=np.clip((g-24)/205,0,1); notte=np.array([18,22,42.])*(1-n)+np.array([150,148,164.])*n
    caldo=np.clip((c[...,0:1]-c[...,2:3]-34)/90,0,1)*dentro; notte=notte+np.array([44,16,-8.])*caldo
    q=.1*dentro+.5*(1-dentro); notte=notte*(1-q)+np.array([22,26,46.])*q
    for nome,v in (('carta',carta),('notte',notte)):
        o=np.dstack([np.clip(v,0,255),alfa*255]).astype('uint8'); f=f'{IMG}/roma-{a}-{nome}.webp'; Image.fromarray(o,'RGBA').save(f,quality=74,method=6)
        import os; print(f,os.path.getsize(f)//1024,'KB')
