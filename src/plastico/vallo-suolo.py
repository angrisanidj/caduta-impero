# terreno e tracciato veri attorno al fortino 39 (Castle Nick): Terrain Tiles (terrarium, zoom 15) e OpenStreetMap; assi del plastico: d verso est lungo il muro, x verso sud, metri; quota zero = piano del fortino
import json,math,numpy as np
def map_coordinates(G,c,order=1,mode=''):
    y,x=np.asarray(c[0]),np.asarray(c[1]); y=np.clip(y,0,G.shape[0]-1.001); x=np.clip(x,0,G.shape[1]-1.001); j=y.astype(int); i=x.astype(int); v=y-j; u=x-i
    return (G[j,i]*(1-u)+G[j,i+1]*u)*(1-v)+(G[j+1,i]*(1-u)+G[j+1,i+1]*u)*v
def gaussian_filter(G,s):
    n=int(4*s+1); k=np.exp(-.5*(np.arange(-n,n+1)/s)**2); k/=k.sum(); P=np.pad(G,n,mode='edge'); P=np.apply_along_axis(lambda r:np.convolve(r,k,'valid'),1,P); return np.apply_along_axis(lambda r:np.convolve(r,k,'valid'),0,P)
X0,Y0=16166,10362; lat0=55.0034; MP=156543.03392*math.cos(math.radians(lat0))/2**15
def px(lat,lon):
    n=2**15*256; return np.array([(lon+180)/360*n-X0*256,(1-math.asinh(math.tan(math.radians(lat)))/math.pi)/2*n-Y0*256])
W=np.load('valloq/dem.npy'); D=json.load(open('valloq/dem/osm.json',encoding='utf8'))['elements']; N={e['id']:(e['lat'],e['lon']) for e in D if e['type']=='node'}; Y={e['id']:e for e in D if e['type']=='way'}
def via(i): return [px(*N[n]) for n in Y[i]['nodes'] if n in N]
mc=np.array(via(273116758)); print('fortino px',mc.min(0),mc.max(0))
# asse d: dal muro nord del fortino
a,b=px(*N[Y[1233842996]['nodes'][-1]]),px(*N[Y[178778002]['nodes'][-1]]); u=(b-a)/np.hypot(*(b-a)); r=np.array([-u[1],u[0]]); print('asse',u,np.hypot(*(b-a))*MP)
o=mc.mean(0); 
def loc(p): q=(np.asarray(p)-o)*MP; return (q@u+35, q@r)   # d, x provvisori
ways=[178777998,1233081859,1233842996,1233842992,178778002,1233842995,1233842991,180468029,180468030,180468027,156818355,156818363]
P=[]; [P.extend([loc(p) for p in via(i)]) for i in ways]; P=sorted(P); dn=np.interp(35,[p[0] for p in P],[p[1] for p in P]); print('muro nord a x',dn)
def loc2(p): d,x=loc(p); return d,x-dn
L=[]; 
for d,x in P:
    x-=dn
    if not L or d-L[-1][0]>2.5: L.append([d,x])
def q(d,x,G=W):
    d=np.asarray(d,float); x=np.asarray(x,float)+dn; p0=o[0]+((d-35)*u[0]+x*r[0])/MP; p1=o[1]+((d-35)*u[1]+x*r[1])/MP; return map_coordinates(G,[p1-.5,p0-.5],order=1,mode='nearest')
G1=gaussian_filter(W,.6); G2=gaussian_filter(W,4); h0=float(np.mean([q(d,x) for d in (28,35,42) for x in (3,10,17)])); print('quota fortino',h0)
print('lungo il muro',[(round(d),round(float(q(d,np.interp(d,[l[0] for l in L],[l[1] for l in L])))-h0,1)) for d in range(-160,700,20)])
print('L',[[round(v,1) for v in l] for l in L])
vic=dict(d0=-150,x0=-240,p=3,nd=260,nx=170); lon=dict(d0=-200,x0=-1500,p=20,nd=155,nx=170)
for g,G in ((vic,G1),(lon,G2)):
    dd,xx=np.meshgrid(g['d0']+g['p']*np.arange(g['nd']),g['x0']+g['p']*np.arange(g['nx']),indexing='ij'); g['q']=[int(round(v*10)) for v in (q(dd,xx,G)-h0).ravel()]
lago=[[round(v,1) for v in loc2(p)] for p in via(273121408)]; print('lago',min(l[0] for l in lago),max(l[0] for l in lago),min(l[1] for l in lago),max(l[1] for l in lago)); hl=float(np.median([q(*l) for l in lago]))-h0
open('artq/src/plastico/vallo-suolo.js','w',encoding='utf8',newline='\n').write('/* Terreno e tracciato veri attorno al fortino 39 del Vallo di Adriano (Castle Nick), 25 dicembre 2026. Quote: Terrain Tiles (terrarium, zoom 15). Muro e lago Crag Lough: OpenStreetMap, ODbL. d = metri verso est lungo il muro, x = metri verso sud, quota zero = piano del fortino; decimetri. */\nwindow.VALLO_SUOLO='+json.dumps(dict(vic=vic,lon=lon,muro=[[round(v,1) for v in l] for l in L],lago=lago,ql=round(hl,1)),separators=(',',':'))+';\n')
print('lago quota',hl)
