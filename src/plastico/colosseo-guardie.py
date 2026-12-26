# Monta le figure della fortezza (guardie, chi entra, chi esce), le navi e i marinai del Colosseo nei fogli op_<nome>.webp e aggiorna OPF in js/infografiche.js.
# Uso: python src/plastico/colosseo-guardie.py <cartella dei png>     (i png li fa scatta.mjs con PNG=1: gus_000, gua0_000..gua0_031, gua1_…, pin0_…, pin1_…, pex0_…, pex1_…, navi2, marinai2)
import sys, os, json, math
from PIL import Image
R=os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__)))); D=sys.argv[1].rstrip('/')+'/'; U=R+'/img/infografiche/plastico/colosseo/'; EL=20; PX=46
def pulita(im):
    im=im.convert('RGBA'); a=im.getchannel('A').point(lambda v: 0 if v<=22 else min(255,int((v-22)*255/233))); v=Image.new('RGBA',im.size,(0,0,0,0)); v.paste(im,(0,0),a.point(lambda x:255 if x else 0)); v.putalpha(a); return v
for n in ['navi2','marinai2']:
    v=pulita(Image.open(D+n+'.png')); v.save(U+n+'.webp','WEBP',quality=82,alpha_quality=85,method=5); print(n,v.size,os.path.getsize(U+n+'.webp')//1024,'KB')
CE=math.cos(math.radians(EL)); out={}
for n,yc in [('gus',1.35),('gua0',1.35),('gua1',1.35),('pin0',1.1),('pin1',1.1),('pex0',1.1),('pex1',1.1)]:
    F=[pulita(Image.open(D+f'{n}_{i:03d}.png')) for i in range(1 if n=='gus' else 32)]; W,H=F[0].size
    b=[f.getchannel('A').getbbox() for f in F]; mx=max(max(W/2-q[0],q[2]-W/2) for q in b); x0=max(0,int(W/2-mx)-1); x1=W-x0; y0=max(0,min(q[1] for q in b)-1); y1=min(H,max(q[3] for q in b)+1); fw=x1-x0; fh=y1-y0
    cols=max(1,round(math.sqrt(32*fh/fw))); cols=min(8,max(4,cols)); cols=1 if n=='gus' else cols; rows=-(-len(F)//cols); S=Image.new('RGBA',(fw*cols,fh*rows),(0,0,0,0))
    for i,f in enumerate(F): S.paste(f.crop((x0,y0,x1,y1)),(i%cols*fw,i//cols*fh))
    S.save(U+f'op_{n}.webp','WEBP',quality=84,alpha_quality=88,method=5); dy=H/2-(y0+y1)/2
    out[n]={'n':len(F),'cols':cols,'fw':fw,'fh':fh,'wm':round(fw/PX,3),'hm':round(fh/PX,3),'yc':round(yc+dy/PX/CE,3)}; print(n,S.size,os.path.getsize(U+f'op_{n}.webp')//1024,'KB')
f=R+'/js/infografiche.js'; t=open(f,'rb').read().decode('utf8'); a=t.index('var OPF={'); e=t.index('};',a); 
o=json.loads(t[a+8:e+1]); o.update(out); t=t[:a]+'var OPF='+json.dumps(o,separators=(',',':'))+t[e+1:]; open(f,'wb').write(t.encode('utf8')); print(out)
