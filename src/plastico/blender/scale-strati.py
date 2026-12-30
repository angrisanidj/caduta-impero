# scale-strati.py [scrivi]: divide chi sta sulle scale in strati e ne ricava i ritagli dalla profondita' vera; prova piu' divisioni e dice quanto resta sbagliato (punti di figura tagliati o che spuntano, media e peggio)
import sys,json,math,itertools,numpy as np
from PIL import Image,ImageFilter
PT=json.load(open('uscite/scale-punti.json')); a=.28; ca,sa=math.cos(a),math.sin(a); HG,HP=5.3,3.1
def classi(modo):      # dal piu' lontano al piu' vicino; None = davanti a tutto
    def c(x,z,y):
        if x<6.3 or z>4.7 or (y<.1 and z>3.3): return None
        p=(y-HG)/HP; fr=p-math.floor(p)
        if modo=='due': return 0 if z<3.3 else 1
        if modo=='terra': return 0 if y<HG-.35 else (1 if z<3.3 else 2)
        if modo=='terra4': return (0 if x>7.5 or y<3.3 else 1) if y<HG-.35 else (2 if z<3.3 else 3)
        if modo=='giro': return 0 if y<HG-.35 else (1 if z<3.3 and x>7.05 else 2)
        if modo=='giro2': return 0 if y<HG-.35 else (1 if z<3.9 and x>7.05 else (2 if x<=7.05 else 3))
    return c
def carica(n):
    Q=np.load(f'uscite/fondi/s-{n}.npz'); v=json.load(open(f'geo/{n}.json'))['vista']; return Q['B'],int(Q['x0']),int(Q['W']),v
def campioni(n,q):
    B,X0,W,v=carica(n); H,w=B.shape; ce,se=math.cos(math.radians(v['el'])),math.sin(math.radians(v['el'])); XX=((np.arange(w)+X0+.5)/W-.5)*v['w']+v['cx']; SY=(.5-(np.arange(H)+.5)/H)*v['w']*H/W+v['y']*ce-v.get('cz',0)*se; O=[]
    for x,z,y,t,al,i,o in PT[q]:
        X=x*ca+z*sa; Z=z*ca-x*sa; lw=.27+.12*o; c0=np.searchsorted(XX,X-lw); c1=np.searchsorted(XX,X+lw); r0=np.searchsorted(-SY,-((y+al)*ce-Z*se)); r1=np.searchsorted(-SY,-(y*ce-Z*se))
        if c0>=c1 or r0>=r1: continue
        d=((SY[r0:r1]+Z*se)/ce*se+Z*ce)[:,None]; b=B[r0:r1,c0:c1]; O.append((x,z,y,t,i,(slice(r0,r1),slice(c0,c1)),b>d+.2,b<d-.2))
    return O,(H,w),X0,W
def prova(O,S,modo):
    c=classi(modo); K=[c(o[0],o[1],o[2]) for o in O]; N=max(k for k in K if k is not None)+1; F=np.zeros((N,)+S,np.int32); G=np.zeros((N,)+S,np.int32)
    for o,k in zip(O,K):
        if k is None: continue
        F[k][o[5]]+=o[6]; G[k][o[5]]+=o[7]
    M=np.zeros((N,)+S,bool)
    for k in range(N-1,-1,-1):      # chi sta nello strato k ha davanti i ritagli k, k+1, ...: un ritaglio non puo' coprire chi sta piu' indietro dove non deve
        g=G[:k+1].sum(0); M[k]=F[k]>g
    U=np.zeros_like(M); u=np.zeros(S,bool)
    for k in range(N-1,-1,-1): u=u|M[k]; U[k]=u
    E=[]
    for o,k in zip(O,K):
        if k is None: continue
        e=U[k][o[5]]; E.append((round(100*(e&o[7]).mean()),round(100*(~e&o[6]).mean()),o[3],o[4],k,round(o[0],1),round(o[1],1),round(o[2],1)))
    return M,E
if __name__=='__main__':
    for n,q in (('q2aperta','q2'),('q3aperta','q3'),('q5','q5'),('q2aperta_v','q2'),('q3aperta_v','q3'),('q5_v','q5')):
        O,S,X0,W=campioni(n,q)
        for modo in ('terra','terra4'):
            M,E=prova(O,S,modo); T=sorted(E,key=lambda e:-max(e[0],e[1])); print(n,modo,'strati',len(M),'media %.2f'%np.mean([e[0]+e[1] for e in E]),'oltre 6%%: %d su %d'%(sum(max(e[0],e[1])>6 for e in E),len(E)),T[:2])
    if 'scrivi' in sys.argv:
        D='C:/Progetti/caduta-impero/src/prove/ottim/case31/sito/img/infografiche/case/'; peso=0
        for n,q in (('q2aperta','q2'),('q3aperta','q3'),('q5','q5'),('q2aperta_v','q2'),('q3aperta_v','q3'),('q5_v','q5')):
            B,X0,W,v=carica(n); H,w=B.shape; O,S,_,_=campioni(n,q); vecchi=PT[q]; PT[q]=[[x,z,y-.06,t,al+.2,i,.6+.9*o] for x,z,y,t,al,i,o in vecchi]; O2,_,_,_=campioni(n,q); PT[q]=vecchi      # figure un poco piu' larghe: braccia, cose portate
            M,_=prova(O2,S,'terra4'); M=[np.asarray(Image.fromarray(m.astype(np.uint8)*255).filter(ImageFilter.MedianFilter(3)))>127 for m in M]; c=classi('terra4'); U=[M[0]|M[1]|M[2]|M[3],M[1]|M[2]|M[3],M[2]|M[3],M[3]]; e=[]
            for o in O:
                k=c(o[0],o[1],o[2])
                if k is not None: u=U[k][o[5]]; e.append((round(100*(u&o[7]).mean()),round(100*(~u&o[6]).mean()),o[3],o[4],k))
            T=Image.open(D+n+'.webp').convert('RGB').crop((X0//2,0,(X0+w)//2,H//2)); assert T.size==(w//2,H//2),(T.size,w,H)
            for k in range(4):
                m=M[k].reshape(H//2,2,w//2,2).mean((1,3)); im=T.copy(); A=np.asarray(im).copy(); im=Image.fromarray(A).convert('RGBA'); im.putalpha(Image.fromarray((m*255).astype(np.uint8))); f=D+'scala'+q[1]+'abcd'[k]+('_v' if n.endswith('_v') else '')+'.webp'; im.save(f,quality=82,alpha_quality=85,method=6); import os; peso+=os.path.getsize(f)
            print('SCRITTI',n,T.size,'frazioni',X0/W,(X0+w)/W,'peggio',max(e),max(e,key=lambda z:z[1]),'oltre 6%:',sum(max(z[0],z[1])>6 for z in e))
        print('peso',peso//1024,'KB')
