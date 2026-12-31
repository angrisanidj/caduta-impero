# il fuoco simulato dentro la tavola `incendio` della Curia: python fuoco-curia.py <posa> <base.png|jpg|pagina> <uscita|pagina>   (dopo monta-curia.py: riscrive incendio.webp se l'uscita e' «pagina»)
# 31 dicembre: nel vano delle tre finestre il fuoco sta DIETRO la grata e dentro l'arco vero (prima il fumo della simulazione, che ha vani rettangolari, disegnava tre rettangoli scuri); sulla terrazza restano due fuochi, dove sono cadute le travi
import sys,os,numpy as np; from PIL import Image,ImageDraw,ImageFilter
posa,base,fuori=int(sys.argv[1]),sys.argv[2],sys.argv[3]; sys.argv=['x','inc/curia']; exec(open('foglio-i.py',encoding='utf8').read().split("if len(sys.argv)>5")[0])
PG='C:/Progetti/caduta-impero/src/prove/ottim/case31/sito/img/infografiche/curia/incendio.webp'; b=Image.open(('uscite/_mc-incendio.png' if os.path.exists('uscite/_mc-incendio.png') else PG) if base=='pagina' else base).convert('RGB'); W,H=b.size; q=[float(x) for x in open('inc/curia/riquadro.txt').read().split()]; U=W/1350
a=np.load('inc/curia/pose/%04d.npy'%posa).astype(np.float32); y=np.arange(a.shape[0])/a.shape[0]; a*=np.clip(.35+y/.22,0,1)[:,None,None]      # in alto il fumo si dirada: niente taglio dritto col bordo del dominio
c,A=finita(a); X,Y=round(q[0]*W),round(q[1]*H); w,h=round((q[2]-q[0])*W),round((q[3]-q[1])*H); im=np.asarray(Image.fromarray((np.concatenate([c,A[...,None]],-1)*255+.5).astype(np.uint8),'RGBA').resize((w,h),Image.LANCZOS)).astype(np.float32)/255
F=np.zeros((H,W,4),np.float32); F[Y:Y+h,X:X+w]=im[:H-Y,:W-X]; B=np.asarray(b).astype(np.float32)/255; yy,xx=np.mgrid[0:H,0:W].astype(np.float32); xx/=U; yy/=U
# vetri delle tre finestre nella pagina (1350x900): sinistra x,y alto,y basso; colmo x,y; destra x,y alto,y basso
VAN=[(506.8,503,584.5,533.5,493.6,557.6,496.6,581.2),(614.6,492.8,575.2,643.2,484.2,665.2,485.8,571.4),(722.4,483,565,750.6,474.4,773,476,561.6)]
def forma(v,lar=0.):      # contorno del vano, con l'arco ribassato
    x0,a0,b0,xm,ym,x1,a1,b1=v; t=np.linspace(0,1,15); P=[(x0-lar,b0+lar),(x0-lar,a0)]+[((1-k)**2*x0+2*k*(1-k)*(2*xm-(x0+x1)/2)+k*k*x1,(1-k)**2*a0+2*k*(1-k)*(2*ym-(a0+a1)/2)+k*k*a1-lar) for k in t]+[(x1+lar,a1),(x1+lar,b1+lar)]
    m=Image.new('L',(W*4,H*4)); ImageDraw.Draw(m).polygon([(px*U*4,py*U*4) for px,py in P],fill=255); return np.asarray(m.resize((W,H),Image.BOX)).astype(np.float32)/255
fia=np.clip((F[...,0]-F[...,2])*1.6-.25,0,1)*F[...,3]; dentro=np.zeros((H,W),np.float32); intorno=np.zeros((H,W),np.float32); fondo=np.zeros((H,W,3),np.float32); R=np.random.default_rng(4)
for v in VAN:
    m=forma(v); dentro=np.maximum(dentro,m); alto,basso=min(v[1],v[4],v[6]),max(v[2],v[7]); cx=(v[0]+v[5])/2
    fas=np.clip(1-np.abs(xx-cx-6)/44,0,1)*np.clip((yy-alto+4)/6,0,1)*np.clip((basso+9-yy)/6,0,1); intorno=np.maximum(intorno,np.clip(fas*3,0,1))      # il rettangolo della simulazione e un poco intorno
    u=(yy-alto)/(basso-alto); g=(np.asarray(Image.fromarray((R.random((9,7))*255).astype(np.uint8)).resize((max(2,round(80*U)),max(2,round(110*U))),Image.BICUBIC)).astype(np.float32)/255-.5); gg=np.zeros((H,W),np.float32); gx,gy=round((v[0]-8)*U),round((alto-8)*U); gg[gy:gy+g.shape[0],gx:gx+g.shape[1]]=g
    k=np.clip(.30+.62*u+gg*.75,0,1)[...,None]; col=np.where(k<.5,np.array([.30,.07,.02])+(np.array([.92,.36,.07])-np.array([.30,.07,.02]))*k*2,np.array([.92,.36,.07])+(np.array([1.,.80,.36])-np.array([.92,.36,.07]))*(k*2-1)); fondo=np.where(m[...,None]>0,col,fondo)
VE='uscite/_fc-base.png'; Bv=np.asarray(Image.open(VE).convert('RGB').resize((W,H))).astype(np.float32)/255 if os.path.exists(VE) else B; ca=Bv[...,0]-Bv[...,2];      # la grata si legge dalla resa senza travi, non compressa
sm1=lambda z,n: (lambda k: np.apply_along_axis(lambda v: np.convolve(v,k,'same'),0,z))(np.ones(n,np.float32)/n); sf=lambda z,r: sm1(sm1(z,int(2*r*U)|1).T,int(2*r*U)|1).T; lar=sf(ca*dentro,9)/np.maximum(sf(dentro,9),.05); dev=np.sqrt(np.maximum(sf((ca-lar)**2*dentro,14)/np.maximum(sf(dentro,14),.05),1e-6))
grata=np.clip((ca-lar)/dev*1.1+.25,0,1)*dentro      # le stecche della grata nella resa: piu' calde del vetro che hanno accanto
int_=fondo*(1-fia[...,None]*.85)+np.clip(F[...,:3]*1.05,0,1)*fia[...,None]*.85; int_=int_*(1-grata[...,None])+np.array([.10,.045,.025])*grata[...,None]; tv=Image.new('L',(W*4,H*4)); ImageDraw.Draw(tv).line([(724.6*U*4,524*U*4),(775*U*4,598.5*U*4)],fill=255,width=round(4.4*U*4)); dv=np.asarray(tv.resize((W,H),Image.BOX)).astype(np.float32)/255*dentro; int_=int_*(1-dv[...,None])+np.array([.17,.075,.04])*dv[...,None]      # la trave caduta resta davanti alla finestra
# fuori dai vani: via il rettangolo scuro, restano fumo leggero e le lingue che escono in alto
spegni=1-intorno*(1-np.clip(fia*.55,0,1))*.92
for cx,cy,rx in ((604,600,58),(850,574,52)): spegni*=1-np.exp(-(((xx-cx)/rx)**2+((yy-cy)/42)**2)**2)      # i due fuochi di troppo sulla terrazza
if fuori.startswith('strato:'):      # 31 dicembre: solo fiamme e fumo di questa posa, trasparenti, per la sequenza in movimento (foglio-curia.py)
    aL=F[...,3]*spegni*(1-dentro)+fia*.85*(1-grata)*(1-dv)*dentro; np.save(fuori[7:],np.concatenate([np.clip(F[...,:3],0,1)*aL[...,None],aL[...,None]],-1).astype(np.float16)); sys.exit()
if fuori.startswith('ferma:'): F=F*0; fia=fia*0; int_=fondo*(1-grata[...,None])+np.array([.10,.045,.025])*grata[...,None]; int_=int_*(1-dv[...,None])+np.array([.17,.075,.04])*dv[...,None]; fuori=fuori[6:]      # la tavola senza fiamme ne' fumo: sotto la sequenza
al=(F[...,3]*spegni)[...,None]; o=B*(1-al)+F[...,:3]*al; o=o*(1-dentro[...,None])+int_*dentro[...,None]
ba=np.asarray(Image.fromarray((dentro*255).astype(np.uint8)).filter(ImageFilter.GaussianBlur(13*U))).astype(np.float32)/255; o=o+(1-o)*(ba*(1-dentro))[...,None]*np.array([.62,.22,.03])*.55      # bagliore sullo stipite
if 'maschera' in fuori: o=np.stack([dentro,intorno,1-spegni],-1)
x=Image.fromarray((np.clip(o,0,1)*255+.5).astype(np.uint8)); x.save(PG if fuori=='pagina' else fuori,**({'quality':78,'method':6} if fuori=='pagina' else {'quality':92})); print('fuoco dentro',W,H)
