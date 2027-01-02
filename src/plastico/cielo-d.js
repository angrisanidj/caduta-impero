/* «Il cielo, il fiume e la malattia», i due disegni rimasti (2 gennaio 2027). Metri; x a destra, z verso chi guarda. Si carica dopo cielo.js e usa PL.det (dettagli.js).
   'p590b', 'p590b_v': i sette cortei davanti a Santa Maria (Gregorio di Tours, Storie X, 1: clero, abati con i monaci, badesse con le monache, bambini, laici, vedove, donne sposate; «ogni corteo parte da una chiesa diversa» e' il senso del testo).
     FONTE: i sette gruppi e l'arrivo a Santa Maria Maggiore; facciata, navata e portico come in cortei.js (pianta di Krautheimer; altezze, finestre e portico SCHEMA).
     SCHEMA: da dove arrivano le strade, case, orti e alberi, il numero di persone per gruppo (12-15), i colori delle vesti (quelli di cortei.js, coi bambini in verde, scelta nostra, e monaci piu' chiari per distinguerli), le tre porte aperte e gli otto del clero che entrano.
   'angelo2', 'angelo2_v': la LEGGENDA (Legenda aurea, verso il 1260; nessuna fonte antica): un angelo ripone la spada sul mausoleo di Adriano. La figura di luce, la sua grandezza e la posa sono fantasia.
     FONTE per l'edificio: base di circa 85 m e alta 11 m, tamburo di 64-65 m fino a 31 m, torre di 14 x 13 m fino a 48 m (P. Vitti, fascicolo ricerca-20); mensola rotta della volta del colonnato (idem);
     ponte Elio largo 10,95 m con tre arcate grandi di 18,39 m e cinque minori (Borsari 1892, Lanciani, fascicolo ricerca-17-2 e cammino-sosta-1-ponte); mura dalla cinta al mausoleo (Procopio I 22).
     SCHEMA: la fortezza nel 590 (le 6 torri e i 164 merli sono dell'itinerario di Einsiedeln, verso l'800), posto delle torri, quote del ponte, rivestimento caduto a zone, mura alla testa del ponte, case, alberi, la processione sul ponte.
     La cappella di San Michele non c'e': e' di Bonifacio IV, dopo il 590. */
(function(){
if(!PL.det||!PL.opere||!PL.opere.cielo) return;
var S=PL.Solidi, dado=PL.dado, V=PL.v3, PI=Math.PI, sin=Math.sin, cos=Math.cos, abs=Math.abs, max=Math.max, min=Math.min, hyp=Math.hypot, T=THREE, D=PL.det, Q=PL.opere.cielo.quadri, M0=function(){ return new T.Matrix4(); };
function mix(a,b,t){ return '#'+new T.Color(a).lerp(new T.Color(b),max(0,min(1,t))).getHexString(); }
function verso(x0,z0,x1,z1){ return Math.atan2(-(z1-z0),x1-x0); }

/* ================= 590: i sette cortei ================= */
var GENTE=[
  {k:'clero',n:13,o:{abito:'lungo'},p:[{veste:'#efe6d2',manto:'#7a4a2e',capelli:'#6a5242',barba:1,lunga:1},{veste:'#f2ead8',manto:'#8a5a34',capelli:'#3a2a20',lunga:1}]},
  {k:'monaci',n:14,o:{abito:'lungo'},p:[{veste:'#8c6640',manto:'#73522f',capelli:'#4a3a2e',barba:2,lunga:1},{veste:'#9b8a72',manto:'#7f6a50',capelli:'#8d857b',barba:2,lunga:1}]},
  {k:'monache',n:12,o:{abito:'donna',donna:1,lunga:1},p:[{veste:'#8f8a92',manto:'#d9d3c6',velo:'#d9d3c6',capelli:'#5a4636'},{veste:'#7f7a84',manto:'#cfc8ba',velo:'#cfc8ba',capelli:'#5a4636'}]},
  {k:'bambini',n:15,o:{abito:'civile'},p:[{veste:'#86b85a',alto:1.22,capelli:'#5a3d26'},{veste:'#a8cf7c',alto:1.12,capelli:'#8a5f38'},{veste:'#6fa35e',alto:1.3,capelli:'#33241a'}]},
  {k:'laici',n:14,o:{abito:'civile'},p:[{veste:'#c99a45',capelli:'#33241a'},{veste:'#d6b06a',capelli:'#6b4a30',barba:1},{veste:'#b88a38',capelli:'#33241a'}]},
  {k:'vedove',n:12,o:{abito:'donna',donna:1,lunga:1},p:[{veste:'#2e242c',manto:'#1e181e',velo:'#1e181e',capelli:'#7a6a60'},{veste:'#382c34',manto:'#241c22',velo:'#241c22',capelli:'#8a7a70'}]},
  {k:'spose',n:13,o:{abito:'donna',donna:1,lunga:1},p:[{veste:'#b5533c',manto:'#f6f0e4',velo:'#f6f0e4',capelli:'#4a3020'},{veste:'#3f7f86',manto:'#f6f0e4',velo:'#f6f0e4',capelli:'#6a4428'}]}
];
function basilica(G){ var x, z, i, k, MA='#c08f63', MC='#d2a87c', TR='#e2d3b4', R=dado(21), zf=-30, lu=73, nv=8.85, an=17.5, hn=16.2, ha=8.4, zm=zf-lu/2;
  G.tipo=7; for(z=-23.4;z<-13;z+=1.3) for(x=-14.5+((z*10|0)%2?0:.6);x<14;){ var w=1.2+R()*.9; G.scatola(x+w/2,.0,z+.65,min(w,14.6-x)-.04,.14+R()*.015,1.26,0,G.tono('#cfc3a8',.12)); x+=w; }
  G.tipo=2; G.pannello([-nv,zf],[nv,zf],0,hn,[{u:nv,w:3.2,b:0,h:5.2,arco:false},{u:nv-5.4,w:2.2,b:0,h:4.4,arco:false},{u:nv+5.4,w:2.2,b:0,h:4.4,arco:false},{u:nv-6.8,w:1.7,b:10.4,h:3.3,arco:true},{u:nv-3.4,w:1.7,b:10.4,h:3.3,arco:true},{u:nv,w:1.7,b:10.4,h:3.3,arco:true},{u:nv+3.4,w:1.7,b:10.4,h:3.3,arco:true},{u:nv+6.8,w:1.7,b:10.4,h:3.3,arco:true}],.9,[0,1],MC);
  G.tipo=0; G.scatola(0,6,zf-1.2,17,10,.2,0,'#4c3a2c'); G.scatola(0,0,zf-1.2,17,6,.2,0,'#c8863c');      /* dentro, la luce delle lampade (schema) */
  [[0,3.2,5.2],[-5.4,2.2,4.4],[5.4,2.2,4.4]].forEach(function(q){ G.tipo=8; [-1,1].forEach(function(l){ G.scatola(q[0]+l*(q[1]/2+.18),0,zf+.08,.36,q[2]+.1,.3,0,TR); }); G.scatola(q[0],q[2],zf+.1,q[1]+1,.4,.34,0,TR); G.tipo=6; [-1,1].forEach(function(l){ G.scatola(q[0]+l*(q[1]/2-.1),0,zf+q[1]*.22,.14,q[2]-.1,q[1]*.44,l*.22,'#6a4426'); }); });
  [1,-1].forEach(function(s){ G.tipo=2; G.scatola(s*(nv-.45),0,zm-.5,.9,hn,lu-1,0,MA); G.pannello(s>0?[nv,zf]:[-an,zf],s>0?[an,zf]:[-nv,zf],0,ha,[{u:s>0?6.5:an-nv-6.5,w:1.9,b:0,h:3.6,arco:false}],.8,[0,1],MA); G.tipo=0; G.scatola(s*(nv+an)/2,0,zf-1.3,8,7.5,.2,0,'#4c3a2c'); G.tipo=2; G.scatola(s*(an-.4),0,zm,.8,ha-1.6,lu,0,MA);
    G.tipo=4; if(s>0) G.quad([an+.5,ha-2.0,zf+.4],[an+.5,ha-2.0,zf-lu],[nv,ha+2.3,zf-lu],[nv,ha+2.3,zf+.4],'#b8683f'); else G.quad([-an-.5,ha-2.0,zf-lu],[-an-.5,ha-2.0,zf+.4],[-nv,ha+2.3,zf+.4],[-nv,ha+2.3,zf-lu],'#b8683f');
    G.tipo=2; if(s>0) G.tri([nv,ha-1.9,zf],[an,ha-1.9,zf],[nv,ha+2.2,zf],MA); else G.tri([-an,ha-1.9,zf],[-nv,ha-1.9,zf],[-nv,ha+2.2,zf],MA);
    G.tipo=0; for(k=0;k<21;k++) G.scatola(s*(nv+.02),10.6,zf-2.6-k*3.33,.1,3.5,1.9,0,'#5a4634'); });
  G.tipo=4; G.tetto(0,hn,zm,lu+.9,nv*2,4.6,PI/2,'#b8683f',MC,.55); G.tipo=2; G.tri([-nv,hn,zf+.5],[nv,hn,zf+.5],[0,hn+4.35,zf+.5],MC); G.tipo=0; G.scatola(0,hn-.12,zf+.3,nv*2+.5,.3,.55,0,TR);
  G.tipo=1; G.scatola(0,0,-25.6,26.4,.34,9.2,0,'#cfc3a8'); G.tipo=8; [-12.2,-4.3,4.3,12.2].forEach(function(xc){ [-.62,.62].forEach(function(d){ var xx=xc+d; G.scatola(xx,.34,-21.8,1.0,.24,1.0,0,TR); G.cilindro(xx,.58,-21.8,.4,4.7,G.tono('#d9cdb6',.1),14,.34); G.cilindro(xx,5.2,-21.8,.36,.5,'#e9dfc8',14,.56); G.scatola(xx,5.68,-21.8,1.12,.16,1.12,0,'#e9dfc8'); }); });
  G.tipo=1; G.scatola(0,5.84,-21.8,26.6,.95,1.0,0,TR); G.scatola(0,6.79,-21.7,27.1,.28,1.4,0,'#efe4cb'); G.tipo=4; G.quad([-13.4,7.05,-20.9],[13.4,7.05,-20.9],[13.4,9.2,-30],[-13.4,9.2,-30],'#b8683f'); G.tipo=2; [1,-1].forEach(function(s){ G.scatola(s*12.9,.3,-26.2,.7,6.4,7.4,0,MA); if(s>0) G.tri([13.2,6.7,-21.2],[13.2,6.7,-30],[13.2,9.1,-30],MA); else G.tri([-13.2,6.7,-30],[-13.2,6.7,-21.2],[-13.2,9.1,-30],MA); }); G.tipo=0;
}
/* distanza di un punto da una spezzata di strada (segmento dal centro verso fuori) */
function distSeg(x,z,a,b){ var dx=b[0]-a[0], dz=b[1]-a[1], t=max(0,min(1,((x-a[0])*dx+(z-a[1])*dz)/(dx*dx+dz*dz))); return hyp(x-a[0]-dx*t,z-a[1]-dz*t); }
function cortei(tel){
  var G=new S(), R=dado(590), i, j, k, x, z, EL=tel?34:29, tE=Math.tan(EL*PI/180), P=[0,-13], PORTA=[0,-30];
  /* dove sta ogni corteo, allo sbocco della sua strada (x, z) */
  var centro=tel?[[-14.5,-13.5],[-10.6,-4.2],[-5.8,3.6],[0,6.8],[5.8,3.6],[10.6,-4.2],[14.5,-13.5]]:[[-18,-16],[-13,-8.6],[-7,-3.6],[0,-1.8],[7,-3.6],[13,-8.6],[18,-16]];
  var dir=centro.map(function(c){ var vx=c[0]-P[0], vz=c[1]-P[1], l=hyp(vx,vz); return [vx/l,vz/l,l]; });
  var vie=dir.map(function(d){ return [P,[P[0]+d[0]*90,P[1]+d[1]*90]]; });
  function inPiazza(x,z,r){ return hyp((x-P[0])/(tel?1.05:1.28),(z-P[1])/(tel?1.2:.92))<(tel?18.5:18)+r; }
  /* terra: prato, poi le strade di terra battuta e la piazza sopra, di un colore solo */
  var p=2.4; G.tipo=3; for(x=-90;x<90;x+=p) for(z=-112;z<60;z+=p){ var n=sin(x*.31+sin(z*.23)*1.7)*.5+.5; G.quad([x,0,z],[x,0,z+p],[x+p,0,z+p],[x+p,0,z],G.tono(mix('#b9a77c','#98a05e',n),.05)); }
  G.tipo=16; vie.forEach(function(v,i){ var d=dir[i], nx=-d[1]*2.4, nz=d[0]*2.4, t; for(t=0;t<88;t+=3){ var a=[P[0]+d[0]*t,P[1]+d[1]*t], b=[P[0]+d[0]*(t+3),P[1]+d[1]*(t+3)], y=.07+i*.002, c=G.tono('#cfb48a',.04), q=[[a[0]-nx,y,a[1]-nz],[a[0]+nx,y,a[1]+nz],[b[0]+nx,y,b[1]+nz],[b[0]-nx,y,b[1]-nz]]; var su=(q[1][2]-q[0][2])*(q[2][0]-q[0][0])-(q[1][0]-q[0][0])*(q[2][2]-q[0][2]); if(su>0) G.quad(q[0],q[1],q[2],q[3],c); else G.quad(q[0],q[3],q[2],q[1],c); } });
  var ax=tel?1.05:1.28, az=tel?1.2:.92, rp=tel?18:17.5; for(i=0;i<56;i++){ var a0=i*PI/28, a1=(i+1)*PI/28, pz=function(a){ return [P[0]+cos(a)*rp*ax,.09,max(-22,P[1]+sin(a)*rp*az)]; }; G.tri([P[0],.09,P[1]],pz(a1),pz(a0),'#d3bb94'); }
  G.tipo=16; G.quad([-19,.08,-30],[-19,.08,-14],[19,.08,-14],[19,.08,-30],'#d3ba92');
  basilica(G);
  function persona(g,xx,zz,y,o,m){ PL.uomo(G,Object.assign({x:xx,z:zz,y:y,ry:verso(xx,zz,PORTA[0],PORTA[1])+(R()-.5)*.3,posa:m%2?'passo1':'passo2',alto:1.74,fine:10},g.o,o)); }
  /* i sette cortei: ognuno un gruppo compatto ma sciolto, allungato lungo la strada, rivolto alla porta */
  GENTE.forEach(function(g,i){ var d=dir[i], c=centro[i], nx=-d[1], nz=d[0], m=0, righe=Math.ceil(g.n/3); for(j=0;j<righe;j++) for(k=0;k<3&&m<g.n;k++,m++){
      var lu=(j-(righe-1)/2)*.95+(R()-.5)*.55+abs(k-1)*.3, la=(k-1)*1.0+(R()-.5)*.5+((j%2)?.22:-.22), xx=c[0]+d[0]*lu+nx*la, zz=c[1]+d[1]*lu+nz*la, o=g.p[(m*7+j)%g.p.length];
      persona(g,xx,zz,.1,o,m+j); } });
  /* i primi del clero sono gia' sotto il portico ed entrano dalla porta di mezzo (schema) */
  [[-.7,-28.6],[.65,-28.1],[-.25,-27],[.9,-25.9],[-.9,-25],[.15,-23.9],[-.5,-22.6],[.7,-21.9]].forEach(function(q,m){ persona(GENTE[0],q[0],q[1],.34,GENTE[0].p[m%2],m); });
  /* case, orti e alberi negli spicchi fra le strade (schema): mai sopra una strada, un muro, la piazza o la chiesa */
  var presi=[], Rc=dado(5901);
  function libero(x,z,r){ if(inPiazza(x,z,r)) return false; if(abs(x)<19+r&&z<-9+r&&z>-110) return false; if(vie.some(function(v){ return distSeg(x,z,v[0],v[1])<3.5+r; })) return false; return !presi.some(function(q){ return hyp(x-q[0],z-q[1])<r+q[2]+.15; }); }
  function altoMax(x,z,lx,sz2){ var h=99; centro.forEach(function(c){ var dz=z-sz2/2-c[1]; if(z>c[1]&&abs(x-c[0])<lx/2+3) h=min(h,max(0,dz-3.4)*tE); }); return h; }
  var COL=['#d8c3a0','#cfa983','#dccbae','#c79a78','#d3bc96','#bb8f68','#c9a27a'];
  for(i=0;i<12000&&presi.length<240;i++){ x=(Rc()-.5)*(tel?72:96); z=-66+Rc()*(tel?104:96); var lx=i<4000?4.4+Rc()*4.4:3.2+Rc()*2.2, lz=i<4000?3.8+Rc()*2.8:3+Rc()*1.6, r=hyp(lx,lz)*.52; if(!libero(x,z,r)) continue;
    var best=null, bd=1e9; vie.forEach(function(v,k){ var q=distSeg(x,z,v[0],v[1]); if(q<bd){ bd=q; best=k; } }); var ry=Math.atan2(-dir[best][1],dir[best][0]); if(z<-26&&abs(x)>19) ry=(Rc()-.5)*.25;
    var h=3.4+Rc()*3.2, hm=altoMax(x,z,lx,lz); h=min(h,hm); presi.push([x,z,r]);
    if(h<2.8){ if(Rc()<.55) D.albero(G,x,0,z,min(3.2,1.6+Rc()*1.6),'olivo',31+i); else D.orto(G,x,z,lx*.8,lz*.8,ry); continue; }
    var q=Rc(); if(q<.66) D.casa(G,{x:x,z:z,sx:lx,sz:lz,h:h,ry:ry,lod:1,c:COL[(Rc()*COL.length)|0],seme:13+i*7}); else if(q<.82) D.orto(G,x,z,lx,lz,ry); else { for(k=0;k<3;k++) D.albero(G,x+(Rc()-.5)*lx*.8,0,z+(Rc()-.5)*lz*.8,min(h+1,3.5+Rc()*2.5),Rc()<.5?'leccio':'olivo',97+i+k); } }
  /* i muri d'orto ai due lati di ogni strada: continui, alti quanto una persona, col bauletto di coppi; si fermano alla piazza (schema) */
  vie.forEach(function(v,i){ var d=dir[i], t, h=1.7+Rc()*.25, col=G.tono('#b9a07a',.08); [-1,1].forEach(function(s){ for(t=10;t<80;t+=2){ var xx=P[0]+d[0]*(t+1)-d[1]*2.85*s, zz=P[1]+d[1]*(t+1)+d[0]*2.85*s, ry=Math.atan2(-d[1],d[0]); if(inPiazza(xx,zz,.9)||(abs(xx)<20.5&&zz<-8)) continue; if(vie.some(function(w,k){ return k!==i&&distSeg(xx,zz,w[0],w[1])<3.1; })) continue; G.tipo=1; G.scatola(xx,0,zz,2.06,h,.5,ry,col); G.tipo=4; G.scatola(xx,h,zz,2.08,.14,.66,ry,'#a4603e'); } }); });
  /* erba alta dove non c'e' altro */
  for(i=0;i<700;i++){ x=(R()-.5)*(tel?60:76); z=-40+R()*66; if(!libero(x,z,.4)) continue; D.cespuglio(G,x,0,z,.4+R()*.8,900+i); }
  var g=new T.Group(); g.add(G.maglia(PL.materia()));
  var vista=tel?{cx:0,cz:-11,w:39,y:9,el:EL}:{cx:0,cz:-12.8,w:56,y:9,el:EL};
  return {gruppo:g,vista:vista,opzioni:{nb:.04,sole:[-.62,.62,.5],csole:[1.2,1.02,.82],ccielo:[.58,.68,.88],isole:1.15,icielo:.95,amb:.22,espo:1.08,raggio:55,ombra:4096},L:tel?900:1500,A:tel?1100:1000}; }
Q.p590b=function(){ PL.scala=.34; return cortei(false); }; Q.p590b_v=function(){ PL.scala=.34; return cortei(true); };

/* ================= la leggenda: l'angelo sulla fortezza ================= */
/* la figura e' una persona vera (umani/scene_angelo.py: veste bianca, ali a penne, la spada che torna nel fodero), alta come un palazzo; qui solo l'aureola sottile */
function angelo(G,x,y,z,k,ry){ if(PL.POSTI) PL.POSTI.push(['angelo',x,y,z,ry,k,0,0].join(','));
  var a=ry*PI/180, t0=G.tipo, au=new T.TorusGeometry(.205*k,.013*k,10,72), M=M0().makeTranslation(x-cos(a)*.10*k,y+1.70*k,z+sin(a)*.10*k).multiply(M0().makeRotationY(a+PI/2)); G.tipo=12; G.geo(au,M,'#ffcf5a'); G.tipo=t0; }
/* il ponte Elio lungo z: xl e' la distanza dal mezzo dell'arcata centrale in decine di metri, positiva verso il mausoleo */
function ponte(G,Zm){ var W=10.95, YD=6.6, TR='#ded3bc', TR2='#cfc2a6', PE='#a89c86', Z=function(xl){ return Zm-xl*10; };
  function deck(xl){ return xl<-3.8?YD+(xl+3.8)*1.5:xl>3.7?YD-(xl-3.7)*1.5:YD; }
  var ARCHI=[[-6.56,3.0,-1.6],[-5.29,3.5,-1.4],[-4.24,7.59,-2.2],[-2.39,18.39,-5.2],[0,18.39,-5.2],[2.39,18.39,-5.2],[4.16,7.59,-2.2],[5.22,3.75,-1.6]];
  var f=new T.Shape(), pr=[-8.2,-3.8,3.7,8.1];
  f.moveTo(-82,-9); f.lineTo(81,-9); f.lineTo(81,-.1); f.lineTo(37,YD); f.lineTo(-38,YD); f.lineTo(-82,-.1); f.lineTo(-82,-9);
  ARCHI.forEach(function(q){ var c=q[0]*10, r=q[1]/2, h=new T.Path(); h.moveTo(c-r,-8.6); h.lineTo(c-r,q[2]); h.absarc(c,q[2],r,PI,0,true); h.lineTo(c+r,-8.6); h.lineTo(c-r,-8.6); f.holes.push(h); });
  var g=new T.ExtrudeGeometry(f,{depth:W,bevelEnabled:false,curveSegments:18}), m=new T.Matrix4(); m.set(0,0,1,-W/2, 0,1,0,0, -1,0,0,Zm, 0,0,0,1); G.tipo=1; G.geo(g,m,TR);
  /* ghiere delle arcate sulle due fronti, marciapiedi e carreggiata */
  ARCHI.forEach(function(q){ var c=q[0]*10, r=q[1]/2, n=max(9,(r*2.2)|0), i, sp=min(1.1,r*.22); [-1,1].forEach(function(s){ for(i=0;i<n;i++){ var a=i*PI/n+.008, b=(i+1)*PI/n-.008, X=s*(W/2+.22), pt=function(rr,t){ return [X,q[2]+rr*sin(t),Zm-c-rr*cos(t)]; }, col=G.tono(i%2?TR2:'#e6dcc6',.08); if(s>0) G.quad(pt(r,a),pt(r,b),pt(r+sp,b),pt(r+sp,a),col); else G.quad(pt(r,b),pt(r,a),pt(r+sp,a),pt(r+sp,b),col); } }); });
  var x0, seg=[[-8.2,-3.8],[-3.8,3.7],[3.7,8.1]];
  seg.forEach(function(q){ var a=q[0], b=q[1], n=Math.ceil((b-a)*5), i; for(i=0;i<n;i++){ var u=a+(b-a)*i/n, v=a+(b-a)*(i+1)/n, yu=max(0,deck(u))+.04, yv=max(0,deck(v))+.04; G.tipo=15; G.quad([-2.4,yu+.02,Z(u)],[2.4,yu+.02,Z(u)],[2.4,yv+.02,Z(v)],[-2.4,yv+.02,Z(v)],G.tono('#8f8a80',.08));
      G.tipo=1; [-1,1].forEach(function(s){ var x1=s*2.4, x2=s*(W/2+.35), A=[x1,yu+.22,Z(u)], B=[x2,yu+.22,Z(u)], C=[x2,yv+.22,Z(v)], E=[x1,yv+.22,Z(v)]; if(s>0) G.quad(A,B,C,E,TR2); else G.quad(B,A,E,C,TR2);
        var X=s*(W/2), Xo=s*(W/2+.4), P0=[Xo,yu-.5,Z(u)], P1=[Xo,yv-.5,Z(v)], Q0=[Xo,yu+1.15,Z(u)], Q1=[Xo,yv+1.15,Z(v)], I0=[X-s*.1,yu+1.15,Z(u)], I1=[X-s*.1,yv+1.15,Z(v)], J0=[X-s*.1,yu+.2,Z(u)], J1=[X-s*.1,yv+.2,Z(v)], c=G.tono(TR,.08);
        if(s>0){ G.quad(P0,P1,Q1,Q0,c); G.quad(Q0,Q1,I1,I0,'#e8dfcc'); G.quad(I0,I1,J1,J0,TR2); } else { G.quad(P1,P0,Q0,Q1,c); G.quad(Q1,Q0,I0,I1,'#e8dfcc'); G.quad(I1,I0,J0,J1,TR2); }
        G.scatola(s*(W/2+.15),yv+.2,Z(v),.75,1.25,.55,0,'#e6ddc8'); }); } });
  /* speroni a punta sui piloni, sopra e sotto corrente */
  [-3.6,-1.195,1.195,3.4].forEach(function(xl){ var c=Z(xl), w=(abs(xl)<2?5.5:4.2)/2; [-1,1].forEach(function(s){ var X=s*(W/2), P1=[X,-8.5,c+w], P2=[X+s*5.5,-8.5,c], P3=[X,-8.5,c-w], H=function(p){ return [p[0],-2.6,p[2]]; }, col=PE; G.tipo=1; var tri=function(a,b,cc,d){ if(s>0) G.quad(a,b,cc,d,col); else G.quad(b,a,d,cc,col); }; tri(P1,P2,H(P2),H(P1)); tri(P2,P3,H(P3),H(P2)); if(s>0) G.tri(H(P1),H(P2),H(P3),TR2); else G.tri(H(P3),H(P2),H(P1),TR2); }); });
  G.tipo=0; return {deck:deck,Z:Z}; }
function merli(G,x0,z0,x1,z1,y,col){ var L=hyp(x1-x0,z1-z0), n=Math.round(L/2.07), i, ry=-Math.atan2(z1-z0,x1-x0); for(i=0;i<n;i++){ var t=(i+.5)/n; G.scatola(x0+(x1-x0)*t,y,z0+(z1-z0)*t,1.15,1.35,.7,ry,col); } }
function finestre(G,cx,cz,lato,y,larg,n,ww,hh){ var i, c=cos(lato), s=sin(lato); G.tipo=0; for(i=0;i<n;i++){ var u=(i+.5)/n*larg-larg/2, x=cx+u*c, z=cz-u*s; G.scatola(x,y,z,ww,hh,.25,lato,'#241a14'); G.scatola(x,y+hh,z,ww+.5,.35,.4,lato,'#d9cbae'); } G.tipo=0; }
function mole(G){ var MA='#e4d9c2', MB='#d6c8ac', MT='#b9775a', i, k, R=dado(1260);
  G.tipo=1; G.scatola(0,-1,0,87,2.6,87,0,MB); G.tipo=2; G.scatola(0,0,0,84.2,10.6,84.2,0,MT);
  /* lastre di marmo sul nucleo, ne manca una su sei (schema) */
  G.tipo=8; for(k=0;k<4;k++){ var ry=k*PI/2, c=cos(ry), s=sin(ry); for(i=0;i<11;i++) for(var r=0;r<3;r++){ if(R()<[.06,.14,.3][r]||(k===0&&abs(i-5)<1&&r<2)) continue; var u=-38.3+i*7.66, v=42.3; G.scatola(u*c+v*s,1.6+r*2.85,-u*s+v*c,7.6,2.8,.5,ry,G.tono(MA,.09)); }
    [-1,1].forEach(function(l){ var u=l*41, v=42.4; G.scatola(u*c+v*s,1.5,-u*s+v*c,3.4,9,.9,ry,'#ddd0b4'); });
    G.scatola(42.4*s,10.2,42.4*c,86.4,.7,1.6,ry,MB); }
  G.scatola(0,10.6,0,86,.5,86,0,MA);
  G.tipo=0; G.scatola(0,0,42.6,6.4,7,.5,0,'#2a2019'); G.tipo=8; G.scatola(-4,0,42.8,1.4,7.4,.9,0,MA); G.scatola(4,0,42.8,1.4,7.4,.9,0,MA); G.scatola(0,7,42.8,10.4,.9,1,0,MA); G.scatola(0,8.2,42.6,12,1.9,.6,0,'#efe6d2');
  /* il muro merlato sul ciglio della base e le sei torri */
  for(k=0;k<4;k++){ var ry2=k*PI/2, c2=cos(ry2), s2=sin(ry2), q=function(u,v){ return [u*c2+v*s2,-u*s2+v*c2]; }, a=q(-42.6,42.4), b=q(42.6,42.4); G.tipo=2; G.scatola(42.2*s2,11,42.2*c2,85,1.7,1.1,ry2,MT); merli(G,a[0],a[1],b[0],b[1],12.7,MT); }
  [[-1,-1],[1,-1],[-1,1],[1,1],[-1,0],[1,0]].forEach(function(p,n){ var tx=p[0]*37.8, tz=p[1]*37.8, th=n<4?13:10.5; G.tipo=2; G.scatola(tx,10.8,tz,11,th,11,0,n%2?'#b57056':'#bd7c5e'); G.tipo=1; G.scatola(tx,10.8+th-.4,tz,12,.6,12,0,MB);
    [[0,1,0],[1,0,PI/2],[0,-1,PI],[-1,0,-PI/2]].forEach(function(f){ G.tipo=2; merli(G,tx+f[0]*5.6-f[1]*6,tz+f[1]*5.6-f[0]*6,tx+f[0]*5.6+f[1]*6,tz+f[1]*5.6+f[0]*6,10.8+th+.2,'#b9775a'); finestre(G,tx+f[0]*5.52,tz+f[1]*5.52,f[2],10.8+th*.5,11,2,1.1,2.3); }); });
  /* lo zoccolo, il tamburo col marmo caduto a zone, la mensola rotta della volta */
  G.tipo=2; G.cilindro(0,11,0,36,3,MT,96); G.tipo=1; G.cilindro(0,13.6,0,36.5,.5,MB,96);
  G.tipo=2; G.cilindro(0,14,0,31.7,16.4,'#b87558',96);
  G.tipo=8; for(i=0;i<40;i++){ var a0=i*PI/20, g1=R(), h=g1<.18?0:g1<.55?7.2:2+R()*5; if(h) for(k=0;k<3;k++){ var aa=a0+(k+.5)*PI/60; G.scatola(32*cos(aa),14,32*sin(aa),1.69,h+(k===1?R()*.5:0),.8,PI/2-aa,G.tono(MA,.08)); } }
  G.tipo=2; G.cilindro(0,21.3,0,32.15,.9,'#b98a6c',96); for(i=0;i<96;i++){ var a1=i*2*PI/96; if(R()<.3) continue; var sp=.35+R()*.5; G.scatola((31.9+sp*.5)*cos(a1),21.55,(31.9+sp*.5)*sin(a1),1.3+R()*.8,.35+R()*.3,sp,PI/2-a1,G.tono('#b98a6c',.08)); }
  G.tipo=1; G.cilindro(0,30.2,0,32.8,.9,MB,96); G.tipo=2; G.cilindro(0,31,0,32.4,1.5,MT,96);
  for(i=0;i<84;i++){ var a2=i*2*PI/84; G.scatola(32*cos(a2),32.5,32*sin(a2),1.3,1.4,.8,PI/2-a2,MT); }
  G.tipo=0; for(i=0;i<22;i++){ var a3=(i+.5)*PI/11; G.scatola(31.75*cos(a3),25.2,31.75*sin(a3),1.1,2.4,.3,PI/2-a3,'#2a1e16'); }
  /* la cima: terra, la torre rotonda e la cupola */
  G.tipo=3; G.cilindro(0,32.4,0,31.6,2.9,'#8a8058',64,10); G.tipo=2; G.cilindro(0,33,0,7,13.6,'#bd7c5e',40,6.9); G.tipo=1; G.cilindro(0,46.2,0,7.7,.9,MB,40); G.tipo=2; for(i=0;i<20;i++){ var a4=i*PI/10; G.scatola(7.2*cos(a4),47.1,7.2*sin(a4),1.25,1.2,.7,PI/2-a4,MT); }
  G.tipo=1; G.cilindro(0,47.1,0,4.6,.9,'#cdbfa2',32,3.6); G.tipo=0; for(i=0;i<8;i++){ var a5=(i+.5)*PI/4; G.scatola(6.98*cos(a5),39.5,6.98*sin(a5),1.2,2.6,.3,PI/2-a5,'#241a14'); }
}
function leggenda(tel){
  var G=new S(), R=dado(1261), i, j, k, x, z, Zm=142, YA=-6, zv=Zm-55, zc=Zm+56;
  /* il fiume fra le due rive a scarpata */
  function fascia(za,zb,ya,yb,col,tipo){ var i, p=12; G.tipo=tipo; for(i=-264;i<264;i+=p) G.quad([i,ya,za],[i,ya,zb],[i+p,ya===yb?ya:yb,zb],[i+p,ya===yb?ya:yb,za],G.tono(col,.04)); }
  for(z=zv-3;z<zc+5;z+=12){ G.tipo=5; for(x=-264;x<264;x+=12) G.quad([x,YA,z],[x,YA,min(z+12,zc+5)],[x+12,YA,min(z+12,zc+5)],[x+12,YA,z],'#6f7560'); }
  /* fuori dal riquadro di prima, terra e fiume a piastrelle fino all'orizzonte */
  function piastre(x0,x1,z0,z1,y0,y1,col,tipo){ var i, k, nx=Math.ceil((x1-x0)/190), nz=Math.max(1,Math.ceil(abs(z1-z0)/190)); G.tipo=tipo; for(i=0;i<nx;i++) for(k=0;k<nz;k++){ var a=x0+(x1-x0)*i/nx, b=x0+(x1-x0)*(i+1)/nx, c=z0+(z1-z0)*k/nz, e=z0+(z1-z0)*(k+1)/nz, yc=y0+(y1-y0)*k/nz, ye=y0+(y1-y0)*(k+1)/nz; G.quad([a,yc,c],[a,ye,e],[b,ye,e],[b,yc,c],G.tono(col,.03)); } }
  [[-2600,-264],[264,2600]].forEach(function(e){ piastre(e[0],e[1],zv-3,zc+5,YA,YA,'#6f7560',5); piastre(e[0],e[1],zv-15,zv+3,0,-8,'#8b7f58',3); piastre(e[0],e[1],zc-3,zc+24,-8,0,'#8b7f58',3); piastre(e[0],e[1],-264,zv-15,0,0,'#96925f',3); piastre(e[0],e[1],zc+24,800,0,0,'#a39a6e',3); });
  piastre(-2600,2600,-2600,-264,0,0,'#93915f',3); piastre(-264,264,420,800,0,0,'#a39a6e',3);
  /* le colline lontane, basse (schema) */
  G.tipo=1; [[-1180,46,'#87866c',2.1],[-1640,70,'#858877',4.4]].forEach(function(c){ function q(x){ return c[1]*(.66+.30*sin(x*.0031+c[3])+.20*sin(x*.0074+c[3]*2.3)+.08*sin(x*.019+c[3])); } for(x=-2500;x<2500;x+=50) for(k=0;k<4;k++){ var u=k/4, w=(k+1)/4, e=function(a){ return sin(a*PI/2); }; G.quad([x,q(x)*e(u),c[0]+300*(1-u)],[x+50,-1+q(x+50)*e(u),c[0]+300*(1-u)],[x+50,-1+q(x+50)*e(w),c[0]+300*(1-w)],[x,-1+q(x)*e(w),c[0]+300*(1-w)],G.tono(c[2],.025)); } }); G.tipo=3;
  function scarpa(z0,y0,z1,y1,col){ var i; G.tipo=3; for(i=-264;i<264;i+=8) G.quad([i,y0,z0],[i,y1,z1],[i+8,y1,z1],[i+8,y0,z0],G.tono(col,.08)); }
  scarpa(zv-15,0,zv+3,-8,'#8b7f58'); scarpa(zc-3,-8,zc+24,0,'#8b7f58');
  G.tipo=3; for(x=-264;x<264;x+=12){ for(z=-264;z<zv-15;z+=12){ var zb=min(z+12,zv-15); G.quad([x,0,z],[x,0,zb],[x+12,0,zb],[x+12,0,z],G.tono('#96925f',.08)); } for(z=zc+24;z<420;z+=12) G.quad([x,0,z],[x,0,z+12],[x+12,0,z+12],[x+12,0,z],G.tono('#a39a6e',.08)); }
  var PT=ponte(G,Zm);
  /* campi a quadri e strade di terra (schema) */
  var CAMPI=['#a89c62','#8d9258','#b3a374','#7f8a50','#9c8a5c']; for(i=0;i<150;i++){ var fx=-560+(i%15)*76+R()*8, fz=-520+Math.floor(i/15)*40+R()*6; if(fz>zv-55||(abs(fx)<130&&fz>-100)) continue; G.tipo=3; G.quad([fx,.04,fz],[fx,.04,fz+30+R()*6],[fx+58+R()*12,.04,fz+30],[fx+58+R()*12,.04,fz],G.tono(CAMPI[(R()*5)|0],.06)); }
  G.tipo=16; [[-600,-48,600,-48],[-600,zc+40,600,zc+40],[-62,-300,-62,zv-16],[150,-300,150,zv-16]].forEach(function(v){ var o=v[1]===v[3], w=3.5; if(o) G.quad([v[0],.1,v[1]-w],[v[0],.1,v[1]+w],[-60,.1,v[1]+w],[-60,.1,v[1]-w],'#c4a982'), G.quad([60,.1,v[1]-w],[60,.1,v[1]+w],[v[2],.1,v[1]+w],[v[2],.1,v[1]-w],'#c4a982'); else G.quad([v[0]-w,.11,v[1]],[v[0]-w,.11,v[3]],[v[0]+w,.11,v[3]],[v[0]+w,.11,v[1]],'#c4a982'); });
  G.tipo=16; G.quad([-6,.12,43],[-6,.12,PT.Z(8.1)+.5],[6,.12,PT.Z(8.1)+.5],[6,.12,43],'#c4a982'); G.quad([-6,.12,PT.Z(-8.2)-.5],[-6,.12,380],[6,.12,380],[6,.12,PT.Z(-8.2)-.5],'#c4a982');
  mole(G);
  /* le mura alla testa del ponte (schema, da Procopio: due muri) */
  [-1,1].forEach(function(s){ G.tipo=2; G.scatola(s*13,0,52.5,2.4,8.5,20,0,'#b57056'); G.tipo=2; merli(G,s*14,43,s*14,62.5,8.5,'#b57056'); G.scatola(s*10,0,63,8.4,10.5,5,0,'#bd7c5e'); merli(G,s*10-4,65.2,s*10+4,65.2,10.5,'#b9775a'); finestre(G,s*10,65.5,0,5.5,7,2,1,2); });
  G.tipo=2; G.pannello([-6,64],[6,64],0,9,[{u:6,w:6.4,b:0,h:7,arco:true}],2.4,[0,-1],'#c08a68'); merli(G,-5.6,63.4,5.6,63.4,9,'#b9775a');
  G.tipo=0;
  /* case, alberi, campi: sulla riva della citta' e attorno */
  var presi=[]; function posto(x,z,r){ if(presi.some(function(q){ return hyp(x-q[0],z-q[1])<r+q[2]; })) return false; presi.push([x,z,r]); return true; }
  /* le case in fila lungo le strade (schema) */
  [-48,zc+40].forEach(function(zs,n){ [-1,1].forEach(function(l){ for(x=-230;x<230;x+=11+R()*5){ var lx=7+R()*5, lz=6+R()*4; if(abs(x)<66+(n?-46:0)||(n&&x>40&&x<170&&l>0)||R()<.25) continue; z=zs+l*(9+lz/2); if(z<zc+26&&z>zv-18) continue; if(!posto(x,z,hyp(lx,lz)*.5)) continue; D.casa(G,{x:x,z:z,sx:lx,sz:lz,h:4.5+R()*4,ry:(R()-.5)*.08,lod:1,seme:41+((x+300)|0)*3+n}); } }); });
  for(i=0;i<330;i++){ x=(R()-.5)*460; z=R()<.7?-190+R()*(zv-20+190):zc+28+R()*120; if((abs(x)<50&&z<zv)||abs(x)<12||(z>zc&&x>15&&x<170&&R()<.85)) continue; if(!posto(x,z,3)) continue; D.albero(G,x,0,z,7+R()*6,R()<.3?'pino':R()<.6?'cipresso':'leccio',500+i); }
  for(i=0;i<70;i++){ x=(R()-.5)*420; if(abs(x)<11) continue; var su=R()<.5; D.cespuglio(G,x,su?-2.5:-2.6,su?zv-8+R()*3:zc+12+R()*4,2+R()*2.5,700+i); }
  /* la processione sul ponte, verso il mausoleo, fitta, con la croce astile in testa (schema della leggenda) */
  for(i=0;i<62;i++){ var xl=-6.4+i*.205+(R()-.5)*.04; for(k=0;k<4;k++){ if(R()<.12) continue; var px=(k-1.5)*1.15+(R()-.5)*.3, o=i>54?{veste:'#f4eedd',manto:'#7a4a2e',abito:'lungo'}:{veste:['#e4d6b4','#d29a38','#b8b2bc','#c04a32','#efe6d2','#5a4a58'][(R()*6)|0],abito:'civile'};
      PL.uomo(G,Object.assign({x:px,y:PT.deck(xl)+.08,z:PT.Z(xl)+(R()-.5)*.4,ry:PI/2+(R()-.5)*.2,posa:(i+k)%2?'passo1':'passo2',alto:1.74,fine:8},o)); } }
  var cy=PT.deck(6.5)+.08; G.tipo=9; G.scatola(0,cy,PT.Z(6.5),.16,4.6,.16,0,'#d8b04a'); G.scatola(0,cy+3.6,PT.Z(6.5),1.7,.18,.18,0,'#d8b04a'); G.tipo=0;
  angelo(G,0,48.6,0,17,tel?-82:-72);
  var g=new T.Group(); g.add(G.maglia(PL.materia()));
  var vista=tel?{fov:31,da:[64,88,452],a:[-1,23,70],cx:0,cz:70,w:420,y:20,el:14,pxu:12}:{fov:26,da:[205,78,385],a:[-6,35,66],cx:0,cz:70,w:560,y:20,el:10,pxu:12};
  return {gruppo:g,vista:vista,opzioni:{nb:.08,raggio:230,ombra:4096,sole:[.75,.34,.55],csole:[2.1,1.35,.8],ccielo:[.46,.42,.62],isole:1.05,icielo:.75,amb:.1,espo:.95,lumi:'0,62,16,60000;-14,74,10,30000;14,74,10,30000'},L:tel?900:1500,A:tel?1100:1000}; }
Q.angelo2=function(){ PL.scala=.95; return leggenda(false); }; Q.angelo2_v=function(){ PL.scala=.95; return leggenda(true); };
})();
