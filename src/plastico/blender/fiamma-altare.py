# la fiamma e il filo di fumo dell'incenso sull'altare: python fiamma-altare.py <altare|ara1|eugenio,..> [prova]   (dopo monta-curia.py: riscrive le webp della copia; prova = uscite/_fa-<tavola>.jpg)
# tavola: x,y della coppa nella pagina (1350x900) e punti per metro
import sys,os,numpy as np; from PIL import Image,ImageFilter
PO={'altare':(790,325,44),'ara1':(671,516,88),'eugenio':(655,562,106)}; D='C:/Progetti/caduta-impero/src/prove/ottim/case31/sito/img/infografiche/curia/'; PR='prova' in sys.argv; K=4
def rumore(h,w,n,R):      # rumore morbido: griglia n righe ingrandita
    g=R.random((n+2,max(3,round(n*w/h)+2))).astype(np.float32); return np.asarray(Image.fromarray(g).resize((w,h),Image.BICUBIC))*2-1
def fiamma(m,seme):      # premoltiplicata, m = punti per metro (gia' per K); alta circa 0,95 m, larga 0,5. 31 dicembre: lingue sfrangiate (rumore stirato in alto e campo piegato), base trasparente, faville
    R=np.random.default_rng(seme); h,w=round(1.15*m),round(.9*m); y,x=np.mgrid[0:h,0:w].astype(np.float32); v=1-y/h; u=(x/w-.5)*.9
    pie=(rumore(h,w,3,R)*.6+rumore(h,w,7,R)*.4)*.20*v**.9; g=np.zeros((h,w),np.float32)
    for cx,al,la,pi in ((-.13,.50,.060,-.07),(-.055,.80,.075,-.02),(.03,.98,.085,.05),(.12,.62,.062,.09),(-.01,.42,.165,0),(.19,.33,.040,.05),(-.20,.28,.040,-.04)):
        t=np.clip(v/al,0,1); r=la*np.clip(np.sin(np.clip(t*.86+.14,0,1)*3.1416),0,1)**.8*(1-t*.62)+1e-3; q=(u-cx-pi*t-pie*(.5+t))/r; g=np.maximum(g,np.exp(-q*q*1.1)*(1-t**2.2)*(v<al))
    st=np.asarray(Image.fromarray(R.random((9,16)).astype(np.float32)).resize((w,h),Image.BICUBIC)); xi=np.clip((x+pie*m*1.1).astype(int),0,w-1); st=st[y.astype(int),xi]; fi=np.asarray(Image.fromarray(R.random((16,34)).astype(np.float32)).resize((w,h),Image.BICUBIC))[y.astype(int),xi]
    f=np.clip(g*1.42-(1-(st*.65+fi*.35))*(.42+.55*v),0,1)*np.clip(v/.07,0,1)**.8; f=np.asarray(Image.fromarray((f*255).astype(np.uint8)).filter(ImageFilter.GaussianBlur(m*.007))).astype(np.float32)/255
    al_=np.asarray(Image.fromarray((np.clip(g*.9,0,1)*255).astype(np.uint8)).filter(ImageFilter.GaussianBlur(m*.035))).astype(np.float32)/255
    X=[0,.12,.34,.62,1]; c=np.stack([np.interp(f,X,q) for q in ([.86,.97,1,1,1],[.20,.33,.52,.74,.90],[.03,.04,.08,.22,.50])],-1); a=np.interp(f,X,[0,.30,.72,.93,1]); c=c*a[...,None]; av=al_*.26*(1-a); c=c+np.array([1.,.40,.08])*av[...,None]; a=a+av
    for _ in range(9):      # faville
        px,py,rr=(R.random()-.5)*.42,.45+R.random()*.62,.004+R.random()*.004; k=np.clip(1.4-np.hypot(u-px,v*1.15-py)/rr,0,1); c=c*(1-k[...,None])+np.array([1.,.66,.24])*k[...,None]; a=np.maximum(a,k)
    return c,a
def fumo(m,seme,alto=5.2):
    R=np.random.default_rng(seme+9); h,w=round(alto*m),round(1.8*m); y,x=np.mgrid[0:h,0:w].astype(np.float32); v=1-y/h; u=(x/w-.5)*1.8; z=v*alto; c=.10*np.sin(z*2.1+1)*np.clip(z/1.6,0,1)+.16*np.sin(z*.9)*np.clip(z/3,0,1); r=.09+.10*z
    s=(rumore(h,w,9,R)*.5+rumore(h,w,20,R)*.3)*(.04+.07*z); q=(u-c-s)/r; return np.exp(-q*q*1.5)*(.55+.45*rumore(h,w,14,R))*np.clip(z/.35,0,1)*np.clip((alto-z)/2.6,0,1)**.8*.80
if __name__=='__main__':
    for n in sys.argv[1].split(','):
        x,y,m=PO[n]; b=np.asarray(Image.open(f'uscite/_mc-{n}.png' if os.path.exists(f'uscite/_mc-{n}.png') else D+n+'.webp').convert('RGB')).astype(np.float32)/255; H,W=b.shape[:2]
        f=np.clip(fumo(m*2,5)*(.40 if n=='eugenio' else 1),0,1); f=np.asarray(Image.fromarray(f.astype(np.float32)).resize((f.shape[1]//2,f.shape[0]//2),Image.LANCZOS)); h,w=f.shape; X,Y=x-w//2,y-h-round(.25*m); cy=max(0,-Y); q=f[cy:,:,None]; b[Y+cy:Y+h,X:X+w]=b[Y+cy:Y+h,X:X+w]*(1-q)+np.array([.97,.97,.98])*q
        c,a=fiamma(m*K,{'altare':7,'ara1':3,'eugenio':21}[n]); r=(a.shape[1]//K,a.shape[0]//K); a=np.asarray(Image.fromarray(a.astype(np.float32)).resize(r,Image.LANCZOS))[...,None]; c=np.stack([np.asarray(Image.fromarray(c[...,i].astype(np.float32)).resize(r,Image.LANCZOS)) for i in range(3)],-1)
        h,w=a.shape[:2]; X,Y=x-w//2,y-h+round(.03*m); y_,x_=np.mgrid[0:H,0:W]; d2=((x_-x)/m)**2+((y_-(y-.25*m))/m)**2; al=(np.exp(-d2/.24)*.10+np.exp(-d2/2.6)*.09)[...,None]; b=np.clip(b*(1+al*np.array([1.5,.75,.2]))+(1-b)*al*np.array([.30,.13,.02]),0,1)      # un poco di bagliore sul marmo vicino
        b[Y:Y+h,X:X+w]=np.clip(b[Y:Y+h,X:X+w]*(1-a)+c,0,1); o=Image.fromarray((np.clip(b,0,1)*255+.5).astype(np.uint8))
        if PR: o.save(f'uscite/_fa-{n}.jpg',quality=92)
        else: o.save(D+n+'.webp',quality=80,method=6)
        print(n,'fiamma messa')
