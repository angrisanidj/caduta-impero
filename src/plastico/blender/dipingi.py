# Dipinti della Casa del Menandro fatti a pennellate (nessuna copia: soggetti dalle didascalie di F1 nel fascicolo domus-menandro: cigno ad ali aperte, paesaggi, medaglioni con ritratti, anatre, un pappagallo). python dipingi.py -> dipinti/*.png
import numpy as np, math, os, sys
from PIL import Image, ImageDraw, ImageFilter
R=np.random.default_rng(11); SU=2; os.makedirs('dipinti',exist_ok=True)
def rumore(w,h,passo,ott=4,seme=0):
    r=np.random.default_rng(seme); a=np.zeros((h,w)); f=1.
    for o in range(ott): p=max(2,passo/2**o); q=Image.fromarray(r.random((int(h/p)+3,int(w/p)+3)).astype(np.float32)); a+=f*np.asarray(q.resize((w,h),Image.BICUBIC)); f*=.5
    a-=a.min(); return a/a.max()
def curva(P,n=26):      # Catmull-Rom per i punti dati
    P=[np.array(p,float) for p in P]
    if len(P)==2: return [P[0]+(P[1]-P[0])*i/n for i in range(n+1)]
    Q=[2*P[0]-P[1]]+P+[2*P[-1]-P[-2]]; O=[]
    for a,b,c,d in zip(Q,Q[1:],Q[2:],Q[3:]):
        for i in range(n): t=i/n; O.append(.5*((2*b)+(-a+c)*t+(2*a-5*b+4*c-d)*t*t+(-a+3*b-3*c+d)*t**3))
    return O+[P[-1]]
class Tela:
    def __init__(s,w,h,fondo=None): s.w,s.h=w*SU,h*SU; s.im=Image.new('RGBA',(s.w,s.h),(*(fondo or (0,0,0)),255 if fondo else 0)); s.d=ImageDraw.Draw(s.im); s.tr=(0,0,1)
    def px(s,p): x,y,k=s.tr; return ((x+(p[0]-x)*k)*s.w,(y+(p[1]-y)*k)*s.w)      # coordinate in larghezze: x 0..1, y 0..h/w
    def pen(s,P,w,col,var=.10,setole=None,prof=lambda t:min(1,t/.10)**.5*min(1,(1-t)/.22+.05)**.6,luce=0.,n=14):      # pennellata: setole parallele di tono diverso; luce = piu' chiaro da un lato
        C=curva(P,n); m=len(C); W=w*s.w*s.tr[2]; k=setole or max(3,int(W/5)); N=[]
        for i in range(m): a=C[max(0,i-1)]; b=C[min(m-1,i+1)]; d=b-a; l=np.hypot(*d) or 1; N.append(np.array((-d[1],d[0]))/l)
        for j in R.permutation(k):
            u=(j+.5)/k*2-1; to=1+R.normal(0,var)+luce*u; c=tuple(int(max(0,min(255,x*to))) for x in col); i0=int(R.random()*m*.06); i1=m-int(R.random()*m*.10)
            pt=[s.px(C[i]+N[i]*u*w/2*prof(i/(m-1))) for i in range(i0,i1)]
            if len(pt)>1: s.d.line(pt,fill=(*c,255),width=max(1,int(W/k*1.9)),joint='curve')
    def macchia(s,c,r,col,n=60,var=.12,lung=.35,ang=None,luce=(0,0)):      # ovale di tocchi brevi: r=(rx,ry); luce = verso da cui schiarisce
        for _ in range(n):
            a=R.random()*2*math.pi; q=math.sqrt(R.random()); x=c[0]+r[0]*q*math.cos(a); y=c[1]+r[1]*q*math.sin(a); g=(ang if ang is not None else a+math.pi/2)+R.normal(0,.35); l=max(r)*lung*(.6+R.random()*.8); k=1+(luce[0]*(x-c[0])/r[0]+luce[1]*(y-c[1])/r[1])
            s.pen([(x-l/2*math.cos(g),y-l/2*math.sin(g)),(x+l/2*math.cos(g),y+l/2*math.sin(g))],min(r)*.34,tuple(v*k for v in col),var,setole=4,n=5)
    def esci(s): return s.im.resize((s.w//SU,s.h//SU),Image.LANCZOS)
def olio(im,raggi=(7,4,2.4),seme=3,fitto=1.):      # ridipinge un'immagine a pennellate: verso dei tocchi lungo le forme, dal largo al fino
    r=np.random.default_rng(seme); a=np.asarray(im.convert('RGB')).astype(np.float32); h,w=a.shape[:2]; tela=Image.fromarray(a.astype(np.uint8)).filter(ImageFilter.GaussianBlur(raggi[0]*1.6)); d=ImageDraw.Draw(tela)
    for q in raggi:
        rif=np.asarray(im.convert('RGB').filter(ImageFilter.GaussianBlur(q*.55))).astype(np.float32); L=np.asarray(im.convert('L').filter(ImageFilter.GaussianBlur(q*1.5))).astype(np.float32); gy,gx=np.gradient(L); ora=np.asarray(tela).astype(np.float32); er=np.abs(ora-rif).sum(2); p=max(1.6,q*.9/fitto); ys,xs=np.mgrid[0:h:p,0:w:p]; P=np.stack([ys.ravel(),xs.ravel()],1)+r.normal(0,p*.4,(ys.size,2)); r.shuffle(P)
        for y,x in P:
            i,j=int(min(h-1,max(0,y))),int(min(w-1,max(0,x)))
            if er[i,j]<14 and r.random()<.8: continue
            g=math.atan2(gy[i,j],gx[i,j])+math.pi/2 if abs(gx[i,j])+abs(gy[i,j])>.15 else r.normal(.6,.5); l=q*(1.6+2.2*r.random()); c=rif[i,j]*(1+r.normal(0,.035)); d.line([(x-l*math.cos(g),y-l*math.sin(g)),(x+l*math.cos(g),y+l*math.sin(g))],fill=tuple(int(max(0,min(255,v))) for v in c),width=max(1,int(q)))
    return tela
def affresco(im,seme=5,usura=.5,alfa=None):      # intonaco: toni a nuvole, crepe sottili, scaglie di colore cadute, bianchi velati
    a=np.asarray(im.convert('RGB')).astype(np.float32); h,w=a.shape[:2]; n=rumore(w,h,w*.35,5,seme); g=rumore(w,h,9,3,seme+1); a*=(.90+.20*n)[...,None]*(.95+.10*g)[...,None]; cr=np.abs(rumore(w,h,w*.30,5,seme+2)-.5); a=np.where((cr<.0016*usura*1.6)[...,None],a*.72,a); k=rumore(w,h,w*.10,6,seme+3); m=np.clip((k-(.80-.05*usura))*22,0,1)*np.clip((g-.42)*7,0,1); a=a*(1-m[...,None]*.8)+np.array((214,198,164))*m[...,None]*.8
    a=a*.95+np.array((205,188,150))*.05; o=Image.fromarray(np.clip(a,0,255).astype(np.uint8)); 
    if alfa is not None: o=o.convert('RGBA'); o.putalpha(Image.fromarray((np.asarray(alfa).astype(np.float32)*(1-.75*m)).astype(np.uint8)))
    return o
def cornice(T,h,b=.026,crema=(222,204,160),filo=(96,34,26)):
    for (x0,y0),(x1,y1) in (((0,b/2),(1,b/2)),((0,h-b/2),(1,h-b/2)),((b/2,0),(b/2,h)),((1-b/2,0),(1-b/2,h))): T.pen([(x0,y0),(x1,y1)],b*1.05,crema,.05,prof=lambda t:1)
    q=b*1.75
    for A,B in (((q,q),(1-q,q)),((q,h-q),(1-q,h-q)),((q,q),(q,h-q)),((1-q,q),(1-q,h-q))): T.pen([A,B],.0045,filo,.06,prof=lambda t:1)
BIA=(240,232,212); OMB=(176,172,166); AZZ=(150,158,166)
def penna(T,a,g,l,w,tono=1.,piega=.12):      # una penna: ombra sotto, lama, costola
    d=np.array((math.cos(g),math.sin(g))); n=np.array((-d[1],d[0])); a=np.array(a); P=[a,a+d*l*.5+n*l*piega*.5,a+d*l+n*l*piega*.2]; pr=lambda t:min(1,t/.18+.25)*max(0,1-max(0,(t-.72)/.28)**2.2)**.5
    T.pen([p+n*w*.20 for p in P],w*1.10,tuple(v*.62*tono for v in AZZ),.06,prof=pr,n=9); T.pen(P,w*.92,tuple(v*tono for v in BIA),.05,prof=pr,luce=-.10,n=9); T.pen(P,w*.09,tuple(v*tono for v in OMB),.05,setole=2,prof=lambda t:1-.6*t,n=9)
def cigno():
    h=.952; T=Tela(700,int(700*h),(112,44,34))
    for _ in range(420): x,y=R.random(),R.random()*h; g=R.normal(.2,.5); l=.05+.06*R.random(); T.pen([(x,y),(x+l*math.cos(g),y+l*math.sin(g))],.030,(118,45,34),.08,setole=5,n=3)
    for y in np.linspace(.845,.925,12): T.pen([(.05,y+R.normal(0,.004)),(.5,y-.012+R.normal(0,.006)),(.95,y+R.normal(0,.004))],.014,(92+int(30*R.random()),74+int(18*R.random()),40),.12)
    for _ in range(60): x=.08+.84*R.random(); T.pen([(x,.86+.05*R.random()),(x+R.normal(0,.02),.80+.05*R.random())],.005,(96,112,58),.2,setole=2,n=4)
    T.tr=(.5,.87,.80); T.pen([(.36,.885),(.66,.885)],.020,(58,34,26),.1)
    for g,l in ((1.15,.17),(1.35,.19),(1.57,.195),(1.79,.19),(1.99,.17)): penna(T,(.5,.66),g,l*1.02,.045,.86)      # coda
    for s in (-1,1):
        K=[(.5+s*x,y) for x,y in ((.055,.56),(.145,.42),(.245,.285),(.345,.215),(.415,.20))]; A=curva(K,20); q=lambda t:A[min(len(A)-1,int(t*(len(A)-1)))]
        for i in range(15): t=1-i/14; g=math.radians(4+84*(1-t)**.75); penna(T,q(t),g if s>0 else math.pi-g,.215+.115*math.sin(math.pi*min(1,.25+t*.62)),.040,.97,.12*s)      # remiganti, da fuori a dentro
        for i in range(15): t=1-i/14; g=math.radians(16+76*(1-t)**.8); penna(T,q(t*.95),g if s>0 else math.pi-g,.125,.034,1.0,.12*s)
        for i in range(17): t=1-i/16; g=math.radians(24+70*(1-t)); penna(T,q(t*.93),g if s>0 else math.pi-g,.064,.026,1.03,.10*s)
        T.pen([K[0],K[1],K[2],K[3]],.030,(246,240,224),.04,luce=-.08)
    for s in (-1,1): T.pen([(.5+s*.035,.735),(.5+s*.042,.875)],.013,(70,48,36),.12,setole=4); [T.pen([(.5+s*.042,.872),(.5+s*.042+u*.030,.892)],.009,(76,52,38),.12,setole=3) for u in (-1,0,1)]
    T.macchia((.5,.645),(.098,.128),(214,208,194),150,.05,.30,ang=1.57,luce=(-.10,-.10)); T.macchia((.488,.62),(.070,.095),(243,236,218),110,.04,.30,ang=1.50,luce=(-.04,-.05))
    for i in range(46): a=R.random()*6.28; r_=math.sqrt(R.random()); x,y=.5+.085*r_*math.cos(a),.66+.10*r_*math.sin(a); T.pen([(x-.011,y),(x,y+.009),(x+.011,y)],.0045,(178,172,164),.08,setole=2,n=4)      # piumaggio del petto
    N=[(.485,.575),(.435,.500),(.440,.405),(.497,.335),(.512,.262),(.475,.215)]; pr=lambda t:1-.38*t; T.pen(N,.071,(196,190,178),.05,prof=pr,n=18); T.pen([(x-.004,y-.002) for x,y in N],.056,(244,238,222),.04,prof=pr,luce=.07,n=18)
    T.macchia((.462,.215),(.036,.025),(244,238,222),40,.04,.4,ang=.2,luce=(0,-.06)); T.pen([(.437,.212),(.395,.226),(.366,.243)],.021,(186,98,36),.08,prof=lambda t:1-.72*t); T.pen([(.440,.206),(.424,.214)],.017,(34,26,22),.1,setole=4); T.pen([(.368,.243),(.374,.241)],.008,(40,26,22),.1,setole=2); T.pen([(.4555,.2075),(.4600,.2075)],.0075,(24,18,16),.05,setole=3)
    T.tr=(0,0,1); cornice(T,h); return affresco(olio(T.esci(),(3.2,1.8),7),21,.40)
def albero(T,x,y,h,chi=(116,126,66),seme=0):
    T.pen([(x,y),(x+h*.05,y-h*.28),(x-h*.02,y-h*.55)],h*.075,(84,60,40),.16,prof=lambda t:1-.45*t,luce=-.16); T.pen([(x+h*.02,y-h*.38),(x+h*.18,y-h*.60)],h*.034,(80,58,40),.16); T.pen([(x,y-h*.42),(x-h*.17,y-h*.62)],h*.030,(80,58,40),.16)
    G=[(-.20,.66,.15,.09),(.18,.68,.16,.09),(0,.80,.20,.12),(-.12,.92,.13,.08),(.12,.94,.12,.07)]
    for f,k in ((.62,60),(.86,56),(1.12,38),(1.38,18)):
        for a,b,rx,ry in G: T.macchia((x+a*h-(f-.9)*h*.05,y-b*h-(f-.9)*h*.05),(rx*h*(1.35-.45*f),ry*h*(1.35-.45*f)),tuple(v*f for v in chi),k//2,.13,.26)
def omino(T,x,y,h,veste,verso=1):
    T.pen([(x,y-h*.78),(x+verso*h*.03,y-h*.4),(x-verso*h*.02,y)],h*.27,veste,.13,prof=lambda t:.62+.38*t,luce=-.2); T.pen([(x,y-h*.70),(x+verso*h*.20,y-h*.52),(x+verso*h*.30,y-h*.60)],h*.07,(172,122,86),.1,setole=3); T.macchia((x+verso*h*.01,y-h*.89),(h*.062,h*.082),(178,126,90),10,.06,.6); T.pen([(x-h*.06,y-h*.955),(x+h*.05,y-h*.965)],h*.08,(66,44,32),.1,setole=4)
def paese(var):
    h=1.226; T=Tela(560,int(560*h),(180,192,186)); T.d.rectangle((0,int(.70*T.w),T.w,T.h),fill=(142,122,74,255)); s=1 if var==0 else -1; X=lambda x:.5+s*(x-.5)
    for y in np.linspace(0,.70,60): f=y/.70; c=tuple((1-f)*a+f*b for a,b in zip((146,166,166),(214,204,170))); [T.pen([(x0,y+R.normal(0,.008)),(x0+.4,y+R.normal(0,.012))],.030,c,.045,setole=7,n=4) for x0 in (-.05,.25,.65)]
    for _ in range(9): x=R.random(); y=.10+.22*R.random(); T.pen([(x-.10,y),(x,y-.012),(x+.12,y+.004)],.022,(222,216,194),.05,setole=8)
    for P,c in (([(0,.60),(.16,.50),(.33,.56),(.52,.47),(.74,.55),(1,.49)],(140,158,158)),([(0,.66),(.22,.58),(.45,.63),(.70,.56),(1,.62)],(126,140,112)),([(0,.72),(.30,.665),(.60,.70),(1,.66)],(138,134,82))):
        A=curva([(X(x),y) for x,y in P],14)
        for p in A[::1]: T.pen([(p[0],p[1]),(p[0]-.03,p[1]+.06),(p[0]-.05,p[1]+.14)],.030,c,.09,setole=5,n=4,luce=.05)
    for y in np.linspace(.75,1.226,42): f=(y-.75)/.476; c=tuple((1-f)*a+f*b for a,b in zip((166,146,86),(98,82,48))); [T.pen([(x0,y+R.normal(0,.01)),(x0+.24,y+R.normal(0,.014))],.026,c,.12,setole=6,n=4) for x0 in (-.05,.18,.42,.64,.86)]
    for i in range(12): f=i/11; T.pen([(X(.44-.20*f),.88+.34*f),(X(.60-.02*f),.88+.34*f)],.034,(178,158,106),.07,setole=9,n=4)      # sentiero
    # tempietto di tre quarti su podio, colonne con luce da sinistra
    x0,x1,yb,yt=.50,.80,.80,.47
    q=lambda x,y:(X(x),y); fr=lambda P,w,c,**k:T.pen([q(*p) for p in P],w,c,**k)
    for i in range(7): fr([(x0-.03,yb+.012*i),(x1+.10,yb+.012*i-.012)],.016,(206-6*i,192-6*i,160-6*i),var=.05)
    for y in np.linspace(yt+.045,yb-.01,22): fr([(x0+.045,y),(x1+.07,y-.008)],.020,(118,88,66),var=.08)      # cella in ombra
    fr([(.655,.60),(.655,.785)],.062,(62,42,34),var=.12)      # porta
    for i,x in enumerate((x0,x0+.10,x0+.20,x1)): fr([(x,yb-.004),(x,yt+.040)],.030,(226,214,184),var=.05,luce=.26*s,prof=lambda t:1-.12*t); fr([(x-.022,yt+.038),(x+.022,yt+.038)],.018,(232,220,190),var=.04,setole=5)
    fr([(x1+.075,yb-.014),(x1+.075,yt+.032)],.026,(176,162,134),var=.05,luce=.2*s)
    for i in range(4): fr([(x0-.035,yt+.022-i*.010),(x1+.035,yt+.022-i*.010)],.013,(232-7*i,220-7*i,190-7*i),var=.04); fr([(x1+.03,yt+.022-i*.010),(x1+.105,yt+.016-i*.010)],.012,(170,156,128),var=.05)
    for i in range(12): f=i/11; fr([(x0-.040+.19*f,yt-.018-.098*f),(x1+.040-.19*f,yt-.018-.098*f)],.012,(214,200,168),var=.05)      # frontone
    for i in range(11): f=i/10; fr([(.65+.19*f+.0,yt-.122+.104*f),(.73+.19*f,yt-.126+.104*f)],.017,(158,78,52),var=.13)      # falda
    fr([(x0-.050,yt-.012),(.65,yt-.124)],.012,(226,212,180),var=.04); fr([(.65,yt-.124),(x1+.050,yt-.012)],.012,(206,190,158),var=.04)
    for i in range(6): fr([(x0-.02,yb+.082+.008*i),(x1+.02-.05*i/5,yb+.088+.008*i)],.014,(104,86,54),var=.12)
    albero(T,X(.24),.93,.60)
    # colonna votiva con vaso, siepe, figure
    fr([(.90,.955),(.90,.72)],.026,(216,200,166),var=.06,luce=.25*s); fr([(.875,.955),(.925,.955)],.022,(204,188,154),var=.05); fr([(.875,.715),(.925,.715)],.014,(222,208,176),var=.05); T.macchia(q(.90,.682),(.026,.030),(150,96,56),18,.12,.5)
    omino(T,X(.545),1.00,.155,(156,60,44),s); omino(T,X(.43),1.045,.165,(214,200,166),-s)
    for x,y in ((.10,1.10),(.80,1.08),(.30,1.16),(.93,1.15)): T.macchia((X(x),y),(.070,.030),(84,90,48),26,.2,.3)
    cornice(T,h,.040); return affresco(olio(T.esci(),(3.0,1.7),9+var),31+var,.42)
def tondo(png,box,seme):      # ritratto in medaglione da una nostra persona in 3D, ridipinto a pennellate; fuori dal cerchio e' trasparente
    a=Image.open(png).convert('RGB'); K=Image.new('RGB',(box[2]-box[0],box[3]-box[1]),a.getpixel((6,6))); K.paste(a,(-box[0],-box[1])); a=K.resize((460,460),Image.LANCZOS); f=np.asarray(a).astype(np.float32); gr=np.abs(f-f[6:40,6:40].reshape(-1,3).mean(0)).sum(2); T=Tela(460,460,(96,120,124)); y,x=np.mgrid[0:460,0:460]; b=np.stack([104-.05*y,126-.05*y,128-.04*y],2)*(.92+.16*rumore(460,460,120,4,seme))[...,None]; return a,f,b,y,x
def medaglia(png,maschera,box,seme):
    a,f,b,y,x=tondo(png,box,seme); m=np.asarray(Image.open(maschera).convert('L').crop(box).resize((460,460),Image.LANCZOS).filter(ImageFilter.GaussianBlur(1.2))).astype(np.float32)[...,None]/255 if maschera else np.ones((460,460,1),np.float32); g=f*m+b*(1-m); g=(g-118)*1.12+122; g*=np.array((1.03,.98,.88)); o=olio(Image.fromarray(np.clip(g,0,255).astype(np.uint8)),(4.2,2.4,1.6),seme); r=np.hypot(x-229.5,y-229.5); p=np.asarray(o).astype(np.float32); q=rumore(460,460,14,3,seme+2)*3
    for r0,r1,c in ((196,226,(222,204,160)),(203,209,(104,40,30)),(214,217,(150,104,60))): k=np.clip(np.minimum(r+q-r0,r1-r-q)*.6,0,1)[...,None]; p=p*(1-k)+np.array(c)*k
    return affresco(Image.fromarray(np.clip(p,0,255).astype(np.uint8)),seme+4,.3,(np.clip((225-r)*.6,0,1)*255))
def uccello(quale):      # anatra o pappagallo dal collare rosso, su fondo trasparente (l'intonaco del muro)
    T=Tela(420,300); y0=.62; V=quale=='pappagallo'; C=(88,118,58) if V else (150,136,112); S=(58,82,46) if V else (104,88,70)
    if V: T.pen([(.20,.60),(.50,.575),(.86,.60)],.016,(96,72,46),.15); [T.macchia((x,y),(.030,.012),(104,116,64),10,.15,.6,ang=a) for x,y,a in ((.26,.55,-.6),(.80,.56,-2.4),(.72,.63,.5))]
    else: [T.pen([(.16+R.random()*.1,.64+.012*i),(.5,.645+.012*i),(.84-R.random()*.1,.64+.012*i)],.012,(146,128,86),.12,setole=5) for i in range(3)]
    if V: T.pen([(.56,.42),(.72,.56),(.86,.69)],.050,S,.14,prof=lambda t:1-.75*t); T.pen([(.56,.41),(.70,.54),(.82,.66)],.024,(110,142,74),.12,prof=lambda t:1-.7*t)
    else: T.pen([(.62,.42),(.76,.38),(.82,.33)],.070,S,.14,prof=lambda t:1-.8*t); [T.pen([(x,.55),(x+.004,.645)],.012,(176,104,44),.1,setole=3) for x in (.47,.54)]; [T.pen([(x,.645),(x-.040,.655)],.013,(176,104,44),.1,setole=3) for x in (.475,.545)]
    a=.75 if V else .10; T.macchia((.50,.44),(.115,.125) if V else (.175,.105),C,90,.09,.32,ang=a,luce=(-.12,-.22)); T.macchia((.55,.43),(.085,.085) if V else (.115,.070),S,50,.12,.40,ang=a+.2,luce=(-.1,-.35))
    for i in range(6): T.pen([(.50+.022*i,.40+.012*i),(.60+.026*i,.45+.012*i)],.013,tuple(v*(1.25-.05*i) for v in C),.1,setole=4,n=5)
    N=[(.42,.40),(.385,.31),(.375,.225)] if V else [(.37,.42),(.325,.35),(.335,.27),(.315,.215)]; T.pen(N,.105 if V else .072,C if V else (52,86,80),.09,prof=lambda t:1-.22*t,luce=.12); T.macchia((.365,.195) if V else (.300,.205),(.052,.046) if V else (.048,.036),(104,136,70) if V else (56,92,84),30,.08,.45,luce=(-.1,-.25))
    if V: T.pen([(.335,.262),(.385,.275),(.425,.262)],.020,(170,52,38),.08,setole=5); T.pen([(.325,.180),(.296,.196),(.302,.226)],.030,(176,66,42),.08,prof=lambda t:1-.7*t); [T.pen([(x,.545),(x-.012,.585)],.012,(120,88,70),.1,setole=3) for x in (.455,.49)]
    else: T.pen([(.350,.292),(.325,.300),(.300,.290)],.014,(226,214,186),.05,setole=4); T.pen([(.262,.212),(.205,.232)],.024,(196,132,52),.08,prof=lambda t:1-.25*t)
    e=(.350,.185) if V else (.292,.196); T.pen([(e[0]-.007,e[1]),(e[0]+.007,e[1])],.014,(228,216,186),.05,setole=4); T.pen([(e[0]-.004,e[1]),(e[0]+.004,e[1])],.008,(24,18,16),.05,setole=3)
    o=T.esci(); al=o.getchannel('A').filter(ImageFilter.GaussianBlur(.8)); f=Image.new('RGB',o.size,(170,150,110)); f.paste(o,mask=o.getchannel('A')); return affresco(olio(f,(2.2,1.4),13),51,.35,al)
def pianta():      # cespo dipinto sullo zoccolo scuro
    T=Tela(300,420)
    for f,k in ((.62,22),(.90,20),(1.22,13)):
        for _ in range(k): g=R.normal(0,.55); l=(.62+.55*R.random())*(1-.22*abs(g)); T.pen([(.5+g*.05,1.36),(.5+g*.22*l,1.36-l*.55),(.5+g*.62*l,1.36-l*.92*math.cos(g*.7))],.050*(.8+.4*R.random()),tuple(v*f for v in (96,120,72)),.10,setole=6,prof=lambda t:min(1,t/.2+.35)*(1-t)**.6,n=10)
    for _ in range(9): x,y=.5+R.normal(0,.20),.55+.35*R.random(); T.macchia((x,y),(.024,.024),(196,150,120) if _%2 else (206,190,150),7,.08,.8)
    o=T.esci(); al=o.getchannel('A').filter(ImageFilter.GaussianBlur(.8)); f=Image.new('RGB',o.size,(70,60,50)); f.paste(o,mask=o.getchannel('A')); return affresco(olio(f,(2.2,1.4),17),61,.35,al)
if __name__=='__main__':
    P='../umani/prove/'; chi=sys.argv[1:] or ['cigno','paese0','paese1','ritratto0','ritratto1','anatra','pappagallo','pianta']
    for n in chi:
        o=cigno() if n=='cigno' else paese(int(n[-1])) if n.startswith('paese') else uccello(n) if n in('anatra','pappagallo') else pianta() if n=='pianta' else medaglia(f'dipinti/_{n}.png',f'dipinti/_{n}-m.png' if os.path.exists(f'dipinti/_{n}-m.png') else None,tuple(map(int,open(f'dipinti/_{n}.txt').read().split(','))),7+int(n[-1]))
        o.save(f'dipinti/{n}.png'); print(n,o.size,flush=True)
