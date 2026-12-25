# Punti e vie della citta' proiettati su ogni tavola del Sacco: python punti.py <cartella con i json e quote.json> <uscita.js>
import sys, os, json, numpy as np
SRC,OUT=sys.argv[1:3]; Q=json.load(open(SRC+'/quote.json')); TP=json.load(open(os.path.join(os.path.dirname(os.path.abspath(__file__)),'strade.json')))
def h(x,z):
    for g in Q:
        i=(x-g['x0'])/g['p']; j=(z-g['z0'])/g['p']; q=g['q']
        if 0<=i<len(q[0])-1 and 0<=j<len(q)-1:
            a,b=int(i),int(j); u,v=i-a,j-b; return (q[b][a]*(1-u)+q[b][a+1]*u)*(1-v)+(q[b+1][a]*(1-u)+q[b+1][a+1]*u)*v
    return 0
class Tav:
    def __init__(s,n):
        j=json.load(open(f'{SRC}/{n}.json')); s.m=np.array(j['m']).reshape(4,4).T; s.asp=j['aspect']
    def p(s,x,z,y=0):
        a=s.m@np.array([x,h(x,z)+y,z,1]); b=s.m@np.array([x,h(x,z)+y+1,z,1])
        if a[3]<=.5: return None
        return [round((a[0]/a[3]+1)/2,4),round((1-a[1]/a[3])/2,4),round(abs(b[1]/b[3]-a[1]/a[3])/2,5)]
def giu(T,fx,fy):
    # dal punto dello schermo al terreno
    inv=np.linalg.inv(T.m); f=lambda z:(lambda q:q[:3]/q[3])(inv@np.array([2*fx-1,1-2*fy,z,1.])); a,b=f(-1),f(.5); d=(b-a)/np.linalg.norm(b-a); t=0
    while t<400:
        q=a+d*t
        if q[1]<=h(q[0],q[2]): break
        t+=.05
    return [q[0],q[2]]
def fitta(l,p):
    o=[l[0]]
    for a,b in zip(l,l[1:]):
        d=np.hypot(b[0]-a[0],b[1]-a[1]); n=max(1,int(d/p)); o+=[[a[0]+(b[0]-a[0])*k/n,a[1]+(b[1]-a[1])*k/n] for k in range(1,n+1)]
    return o
G=[106.4,-203.3]
R=np.random.default_rng(4)
salaria=[[98.6,-250],[101.5,-233],[104.6,-214],[106.4,-203.3],[107.8,-196],[110.5,-185],[113,-175]]
SCH={'L':dict(piazza=[(.14,.642),(.29,.628),(.44,.622)],vico=[(.535,.95),(.53,.85),(.518,.745)],prato=[(.06,1.04),(.14,.90),(.23,.77),(.30,.685),(.38,.645),(.42,.60)],nord=[(1.03,.90),(.80,.82),(.62,.73),(.50,.66),(.44,.62)],corn=[(.66,1.04),(.57,.88),(.50,.75),(.45,.67),(.43,.61)]),
 'P':dict(piazza=[(.03,.612),(.14,.622),(.25,.65)],vico=[(.09,.925),(.22,.80),(.275,.725)],prato=[(.62,1.04),(.46,.92),(.36,.855),(.30,.79),(.28,.72),(.28,.685)],nord=[(1.04,.86),(.80,.84),(.58,.80),(.42,.77),(.33,.71)],corn=[(.02,1.04),(.08,.93),(.13,.85),(.18,.78),(.22,.70)])}
def dentro(x,z):
    m=TP['mura']; c=False; j=len(m)-1
    for i in range(len(m)):
        if (m[i][1]>z)!=(m[j][1]>z) and x<(m[j][0]-m[i][0])*(z-m[i][1])/(m[j][1]-m[i][1])+m[i][0]: c=not c
        j=i
    return c
LU=[]
while len(LU)<54:
    x,z=R.uniform(-150,190),R.uniform(-230,170)
    if dentro(x,z) and all(np.hypot(x-a,z-b)>17 for a,b in LU): LU.append((round(x,1),round(z,1)))
LU.sort(key=lambda q:np.hypot(q[0]-G[0],q[1]-G[1]))
DEF={
 'A':dict(tav={'L':'ALa','P':'APa'},vie={'dentro':(salaria,2.5)},pt={'porta':(106.4,-203.3,1.5),'campo':(98,-222,.6),'case':(98,-193,1),'sall':(80,-168,1.2)},
    fuochi=[(101,-195.5),(97,-192),(92,-194),(104,-190),(95,-187),(86,-190),(80,-168),(76,-164),(84,-172),(89,-183)],bivacchi=[(100,-216),(92,-226),(113.5,-224),(103,-232),(118,-214),(95,-213)]),
 'F':dict(tav={'L':'FLa','P':'FPa'},vie={'piazza':(0,1),'vico':(0,1)},pt={'emilia':(7.2,-1,1.6)},fuochi=[(4,-.6),(6,-1),(8,-1.4),(10,-1.8),(12,-2.2),(5,-2),(9,-2.8),(11,-.6)]),
 'P':dict(tav={'L':'PL','P':'PP'},vie={'corn':(0,1.5),'prato':(0,1.5),'nord':(0,1.5)},pt={'sp':(-259,-108,2.4)}),
 'C':dict(tav={'L':'CL','P':'CP'},vie={},luci=LU,pt={'sp':(-259,-108,1.5),'spa':(-70,376,1.5),'porta':(106.4,-203.3,1),'case':(97,-192,1),'sall':(79,-166,1),'emi':(7.2,-1,1),'tevere':(-165,-60,0)}),
}
o={}
for k,d in DEF.items():
    o[k]={}
    for f,n in d['tav'].items():
        T=Tav(n); r={'pt':{a:T.p(b[0],b[1],b[2]) for a,b in d['pt'].items()},'v':{a:[q for q in (T.p(*c) for c in fitta(v,p)) if q] for a,(v,p) in ((a,((v if v else [giu(T,*c) for c in SCH[f][a]]),p)) for a,(v,p) in d['vie'].items())}}
        for c in ('fuochi','bivacchi','luci'):
            if c in d: r[c[0]]=[T.p(*q) for q in d[c]]
        o[k][f]=r
s='var SACV='+json.dumps(o,separators=(',',':')).replace('0.','.')+';\n'; open(OUT,'w').write(s); print(len(s)); print(json.dumps({k:{f:o[k][f]['pt'] for f in o[k]} for k in o},indent=0)[:1800])
