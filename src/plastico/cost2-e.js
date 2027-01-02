/* «Costantinopoli», quadro «Come sta su la cupola» (537): Santa Sofia tagliata di netto sull'asse lungo e guardata da sud, per Blender (2 gennaio 2027).
   x verso est, z verso chi guarda (sud); il taglio e' sul piano z = 0 e si tiene la meta' nord.
   FONTE (src/testi/dossier/costantinopoli.md, paragrafi 3 e 6, da Wikipedia «Hagia Sophia»): 82 x 73 m, luce interna oblunga 76 m circa, cupola di circa 31 m, base quadrata di circa 31 m, 40 finestre alla base,
   nel 537 la cupola e' piu' bassa di circa 6 m di quella del 562; pavimento di marmo proconnesio con fasce di verde antico; mattone e malta; ambone, altare e ciborio esistevano (crollo del 558).
   Le quote e le forme di fuori sono quelle di sofia() in costantinopoli-c.js (cupola: centro a 33,5 m, raggio 16, cima a 49,5).
   SCHEMA: spessori, pennacchi, esedre, numero e posto delle colonne e delle finestre interne, rivestimenti, colori, nartece, forma di ambone, altare e ciborio, persone. Mosaico d'oro senza figure: per il 537 non ne sono documentate.
   Per leggibilita' (schema) il grande arco di nord e' disegnato piu' largo e un poco avanzato; le fasce di verde antico non si fanno (di scorcio parevano paletti). Niente tipo 13: in resa2.py sono i quadri dipinti. */
(function(){ var PL=window.PL, T=window.THREE; if(!PL||!PL.opere||!PL.opere.cost2) return;
var S=PL.Solidi, PI=Math.PI, sin=Math.sin, cos=Math.cos, sqrt=Math.sqrt, Q=PL.opere.cost2.quadri;
var MATT='#a8563c', MATT2='#c79c7c', PIETRA='#d9ccb0', MARMO='#e6ddc9', VERDE='#4f7456', PORF='#7c3f48', GRIGIO='#a8a59c', ORO='#c99a3e', ORO2='#b4842f', ORO3='#d8ac4c', PIOMBO='#8b959a', LUCE=[2.5,2.25,1.75];
var RA=15.5, YS=21.5, YB=YS+RA;      /* mezzo lato del quadrato, imposta dei grandi archi, base del tamburo (37) */
/* quadrilatero rivolto verso il punto c (le facce si vedono da un lato) */
function verso(G,a,b,c,d,col,p){ var ux=c[0]-a[0], uy=c[1]-a[1], uz=c[2]-a[2], vx=d[0]-b[0], vy=d[1]-b[1], vz=d[2]-b[2], n=[uy*vz-uz*vy,uz*vx-ux*vz,ux*vy-uy*vx], m=[(a[0]+c[0])/2,(a[1]+c[1])/2,(a[2]+c[2])/2];
  var s=n[0]*(p[0]-m[0])+n[1]*(p[1]-m[1])+n[2]*(p[2]-m[2]); var q=s>=0?[a,b,c,d]:[d,c,b,a], k; for(k=1;k<3;k++){ var A=q[0], B=q[k], C=q[k+1]; if(Math.hypot((B[1]-A[1])*(C[2]-A[2])-(B[2]-A[2])*(C[1]-A[1]),(B[2]-A[2])*(C[0]-A[0])-(B[0]-A[0])*(C[2]-A[2]),(B[0]-A[0])*(C[1]-A[1])-(B[1]-A[1])*(C[0]-A[0]))>1e-7) G.tri(A,B,C,col); } }
function rete(G,f,nu,nv,col,p,q){ var i,j; for(i=0;i<nu;i++) for(j=0;j<nv;j++){ var c=typeof col==='function'?col(i,j):q?G.tono(col,q):col; verso(G,f(i/nu,j/nv),f((i+1)/nu,j/nv),f((i+1)/nu,(j+1)/nv),f(i/nu,(j+1)/nv),c,typeof p==='function'?p(f((i+.5)/nu,(j+.5)/nv)):p); } }
/* forma piana nel piano x-y, spessa da z0 a z1 */
function lastra(G,pts,z0,z1,col,tipo,fori){ var s=new T.Shape(), i; s.moveTo(pts[0][0],pts[0][1]); for(i=1;i<pts.length;i++) s.lineTo(pts[i][0],pts[i][1]); s.lineTo(pts[0][0],pts[0][1]);
  (fori||[]).forEach(function(h){ var q=new T.Path(), k; q.moveTo(h[0][0],h[0][1]); for(k=1;k<h.length;k++) q.lineTo(h[k][0],h[k][1]); q.lineTo(h[0][0],h[0][1]); s.holes.push(q); });
  var t=G.tipo; G.tipo=tipo; G.geo(new T.ExtrudeGeometry(s,{depth:z1-z0,bevelEnabled:false,curveSegments:8}),new T.Matrix4().makeTranslation(0,0,z0),col); G.tipo=t; }
/* la muratura tagliata: la faccia sta a z = 0 e ha un filo chiaro lungo il profilo */
function taglio(G,pts,col){ lastra(G,pts,-.9,0,col||MATT,2); var i, t=G.tipo; G.tipo=1; for(i=0;i<pts.length;i++){ var a=pts[i], b=pts[(i+1)%pts.length], l=Math.hypot(b[0]-a[0],b[1]-a[1]); if(l<.05) continue; G.geo(new T.BoxGeometry(l,.16,.12),new T.Matrix4().makeTranslation((a[0]+b[0])/2,(a[1]+b[1])/2,.03).multiply(new T.Matrix4().makeRotationZ(Math.atan2(b[1]-a[1],b[0]-a[0]))),'#efe4c8'); } G.tipo=t; }
function ret(x0,y0,x1,y1){ return [[x0,y0],[x1,y0],[x1,y1],[x0,y1]]; }
function ad(cx,y0,w,h,n){ var r=w/2, p=[[cx-r,y0],[cx+r,y0]], i; n=n||8; for(i=0;i<=n;i++){ var a=i/n*PI; p.push([cx+r*cos(a),y0+h-r+r*sin(a)]); } return p; }      /* vano ad arco */
/* finestra luminosa con la sua ghiera, rivolta a +z ruotata di ry */
function finestra(G,x,y,z,ry,w,h){ var c=cos(ry), s=sin(ry), r=w/2, i, n=8, t=G.tipo; function q(u,v,d){ return [x+u*c+d*s,y+v,z-u*s+d*c]; } var dentro=q(0,h/2,20); G.tipo=0;
  verso(G,q(-r,0,.08),q(r,0,.08),q(r,h-r,.08),q(-r,h-r,.08),LUCE,dentro); for(i=0;i<n;i++){ var a=i/n*PI, b=(i+1)/n*PI; verso(G,q(0,h-r,.08),q(r*cos(a),h-r+r*sin(a),.08),q(r*cos(b),h-r+r*sin(b),.08),q(0,h-r,.08),LUCE,dentro); G.tipo=8; verso(G,q(r*cos(a),h-r+r*sin(a),.12),q((r+.3)*cos(a),h-r+(r+.3)*sin(a),.12),q((r+.3)*cos(b),h-r+(r+.3)*sin(b),.12),q(r*cos(b),h-r+r*sin(b),.12),i%2?MARMO:'#b9705a',dentro); G.tipo=0; }
  G.tipo=8; [[-r-.12,0],[r+.12,0]].forEach(function(u){ var A=q(u[0]-.12,0,.12), B=q(u[0]+.12,0,.12), C=q(u[0]+.12,h-r,.12), D=q(u[0]-.12,h-r,.12); verso(G,A,B,C,D,MARMO,dentro); }); verso(G,q(-r-.25,-.3,.16),q(r+.25,-.3,.16),q(r+.25,0,.16),q(-r-.25,0,.16),MARMO,dentro);
  for(i=1;i<3;i++){ var u=-r+i*w/3; verso(G,q(u-.05,0,.1),q(u+.05,0,.1),q(u+.05,h-r*.5,.1),q(u-.05,h-r*.5,.1),'#b7ac94',dentro); } for(i=1;i*1.5<h-.6;i++) verso(G,q(-r,i*1.5,.1),q(r,i*1.5,.1),q(r,i*1.5+.1,.1),q(-r,i*1.5+.1,.1),'#b7ac94',dentro); G.tipo=t; }
/* colonna con base e capitello */
function colonna(G,x,y,z,h,r,col){ var t=G.tipo; G.tipo=8; G.scatola(x,y,z,r*2.7,.28,r*2.7,0,MARMO); G.cilindro(x,y+.28,z,r*1.18,.22,MARMO,14,r*1.05); G.cilindro(x,y+.5,z,r,h-1.25,col,14,r*.86); G.cilindro(x,y+h-.75,z,r*.9,.5,'#efe8d6',14,r*1.45); G.scatola(x,y+h-.26,z,r*3,.26,r*3,0,MARMO); G.tipo=t; }
/* arcata su colonne: dal piede degli archi ys al filo y1, n archi fra x0 e x1 */
function arcata(G,x0,x1,n,ys,y1,z0,z1,col){ var w=(x1-x0)/n, r=w/2-.35, p=[[x0,ys]], i, k, m=10, alt=Math.min(r,y1-ys-.35); for(i=0;i<n;i++){ var c=x0+w*(i+.5); for(k=0;k<=m;k++){ var a=PI-k/m*PI; p.push([c+r*cos(a),ys+alt*sin(a)]); } } p.push([x1,ys],[x1,y1],[x0,y1]); lastra(G,p,z0,z1,col,8);
  /* ghiere a conci di due marmi */ for(i=0;i<n;i++){ var c2=x0+w*(i+.5); G.tipo=8; for(k=0;k<9;k++){ var a1=(k+.5)/9*PI; G.geo(new T.BoxGeometry(.34,(r+.17)*PI/9*.94,.14),new T.Matrix4().makeTranslation(c2+(r+.17)*cos(a1),ys+(alt+.17)*sin(a1),z1+.04).multiply(new T.Matrix4().makeRotationZ(a1)),k%2?'#f0e8d4':'#8a5a52'); } G.tipo=0; } }
function cornice(G,x0,x1,y,z,sp){ var t=G.tipo; G.tipo=8; G.scatola((x0+x1)/2,y-.25,z,x1-x0,.5,sp,0,'#efe6cf'); G.scatola((x0+x1)/2,y-.55,z-.15,x1-x0,.3,sp,0,'#b9ad92'); G.tipo=t; }
/* rivestimento a specchi di marmo su una parete rivolta a +z */
function specchi(G,x0,x1,y0,y1,z,cols,dx,dy){ var i,j, nx=Math.max(1,Math.round((x1-x0)/dx)), ny=Math.max(1,Math.round((y1-y0)/dy)), t=G.tipo; G.tipo=8; for(i=0;i<nx;i++) for(j=0;j<ny;j++){ var w=(x1-x0)/nx, h=(y1-y0)/ny; G.scatola(x0+w*(i+.5),y0+h*j+.12,z,w-.24,h-.24,.1,0,G.tono(cols[(i+j*2)%cols.length],.1)); } G.tipo=t; }
/* ---------- la meta' nord ---------- */
function pilastri(G){ [-1,1].forEach(function(e){ var x=e*18.4, k, y; G.tipo=7; G.scatola(x,0,-17.5,6.2,YS,9,0,'#b9a888'); G.scatola(e*19,YS,-19.4,5,8,6.2,0,MATT2);
    /* corsi dei grandi blocchi di pietra */ G.tipo=1; for(y=1.6,k=0;y<YS-1;y+=1.35,k++){ G.scatola(x,y,-12.96,6.22,.07,.06,0,'#6e624f'); G.scatola(x-1.6+(k%2)*1.6,y,-12.96,.07,1.35,.06,0,'#6e624f'); G.scatola(x+1.6+(k%2)*.9,y,-12.96,.07,1.35,.06,0,'#6e624f'); }
    G.tipo=8; G.scatola(x,0,-17.3,7,1.4,9.6,0,'#b9ad92'); cornice(G,x-3.3,x+3.3,10.5,-13,.7); cornice(G,x-3.5,x+3.5,YS,-13,1);
    /* lo sperone verso l'esedra */ G.tipo=7; G.scatola(e*20.9,0,-11,1.3,17,4,0,'#b9a888'); cornice(G,e*20.9-.8,e*20.9+.8,10.5,-9,.4); cornice(G,e*20.9-.8,e*20.9+.8,17,-9,.4); }); G.tipo=0; }
function navatella(G){ var i,k, z=-33.6; G.tipo=0; G.scatola(0,0,z-.6,62,YS+.4,1.2,0,'#8d7660'); G.tipo=8; G.scatola(0,0,z+.05,62,1.6,.1,0,'#a89a82'); G.scatola(0,10.9,z+.05,62,1.4,.1,0,'#a89a82');
  for(k=0;k<11;k++){ var x=-27.5+k*5.5; finestra(G,x,3.2,z+.05,0,2.5,5.4); finestra(G,x,12.6,z+.05,0,2.5,6); }
  /* solaio delle gallerie e soffitto */ G.tipo=8; G.scatola(0,10.15,-25,62,.75,18,0,'#cdbfa4'); G.scatola(0,YS-.9,-27,62,.6,14,0,'#9c7a4a'); cornice(G,-15.5,15.5,10.55,-15.75,.9);
  /* parapetto della galleria */ for(i=0;i<31;i++){ var px=-15+i; if(Math.abs(((px+15.5)/(31/7))%1)<.12) continue; G.tipo=8; G.scatola(px,10.9,-16.1,.88,1.0,.18,0,G.tono('#d9d0ba',.08)); } G.scatola(0,11.9,-16.1,31,.16,.3,0,'#f1e9d5'); G.tipo=0; }
function muroNord(G){ var i;
  for(i=1;i<=4;i++) colonna(G,-15.5+i*31/5,0,-16.3,6.9,.62,VERDE); arcata(G,-15.5,15.5,5,6.9,10.2,-17,-15.8,'#d5c8ac');
  for(i=1;i<=6;i++) colonna(G,-15.5+i*31/7,10.9,-16.3,4.8,.42,'#e3dac4'); colonna(G,-15.15,10.9,-16.3,4.8,.42,'#e3dac4'); colonna(G,15.15,10.9,-16.3,4.8,.42,'#e3dac4'); arcata(G,-15.5,15.5,7,15.7,18.4,-17,-15.8,'#d5c8ac');
  specchi(G,-15.5,15.5,18.5,YS-.3,-15.9,['#ddd3bd','#d3c8b0','#d9cfb8','#d0c5ad'],2.6,2.8); cornice(G,-15.5,15.5,18.4,-15.8,.7);
  /* il timpano sotto il grande arco: sette finestre sotto, cinque sopra, come di fuori */
  var tim=[[-15.5,18.4],[15.5,18.4],[15.5,YS]], k; for(k=1;k<30;k++){ var a=k/30*PI; tim.push([RA*cos(a),YS+RA*sin(a)]); } tim.push([-15.5,YS]); lastra(G,tim,-17.4,-16.3,'#d8c9a6',8);
  for(k=0;k<7;k++) finestra(G,-10.5+k*3.5,22.4,-16.3,0,2.2,3.8); for(k=0;k<5;k++) finestra(G,-6.8+k*3.4,28.2,-16.3,0,2.1,4.1-Math.abs(k-2)*.45); cornice(G,-15.5,15.5,YS,-15.9,.9); cornice(G,-12.2,12.2,27.3,-16.1,.5);
  grandeArco(G); }
/* il grande arco di nord: largo, a conci chiari (le strisce rosse erano un'aggiunta nostra, tolte), davanti ai pennacchi, perche' si veda posare sui due pilastri (schema); sotto la cupola la chiave e' tagliata dalla sua base */
function grandeArco(G){ var n=31, r0=13.8, r1=16.6, z=-13.9; function p(a,r,zz){ return [r*cos(a),Math.min(36.6,YS+r*sin(a)),zz==null?z:zz]; } var su=[0,30,60]; G.tipo=8; rete(G,function(u,v){ return p(u*PI,r0+v*(r1-r0)); },n,1,function(i){ return i%2?'#e9dfc8':'#e2d6bb'; },su);
  rete(G,function(u,v){ return p(u*PI,r0+v*.35,z+.06); },n,1,'#fbf6e8',su); rete(G,function(u,v){ return p(u*PI,r1-.35+v*.35,z+.06); },n,1,'#fbf6e8',su);
  G.tipo=0; rete(G,function(u,v){ return p(u*PI,r0,-16.4+v*(z+16.4)); },n,1,ORO2,[0,YS,-15]); }
/* gli archi di est e di ovest, visti di fianco: dal pilastro alla chiave, tagliata */
function archiEO(G){ [-1,1].forEach(function(e){ function p(a,r,x){ return [e*x,YS+r*sin(a),-r*cos(a)]; } var n=22; G.tipo=0; rete(G,function(u,v){ return p(u*PI/2,RA,RA-.9+v*2.6); },n,2,ORO2,[0,YS,0],.1);
    G.tipo=8; rete(G,function(u,v){ return p(u*PI/2,RA+v*1.5,RA-.9); },n,1,function(i){ return i%2?'#e9dfc8':'#e2d6bb'; },[0,YS,0]); G.tipo=2; rete(G,function(u,v){ return p(u*PI/2,RA+1.5,RA-.9+v*2.6); },n,1,MATT2,[0,80,0]); }); G.tipo=0; }
function pennacchi(G){ var R=RA*Math.SQRT2; [[PI,1.5*PI],[1.5*PI,2*PI]].forEach(function(q){ function p(u,v){ var th=q[0]+(q[1]-q[0])*u, m=Math.min(RA/Math.max(1e-6,Math.abs(cos(th))),RA/Math.max(1e-6,Math.abs(sin(th)))), r=RA+(m-RA)*v, x=r*cos(th), z=r*sin(th); return [x,YS+sqrt(Math.max(0,R*R-r*r)),z]; }
    G.tipo=0; rete(G,p,36,12,function(i,j){ return [1.45,1.15,.6]; },[0,YS+3,0]); }); G.tipo=0; orli(G); }
/* l'orlo dei pennacchi: la ghiera dei tre grandi archi, sulla stessa sfera, un po' in dentro */
function orli(G){ var R=RA*Math.SQRT2, R1=R-.16, n=60;
  function punto(lato,a,rho){ var u=rho*cos(a), y=YS+rho*sin(a), d=sqrt(Math.max(0,R1*R1-rho*rho)); return lato===0?[u,y,-d]:[lato*d,y,-Math.abs(u)]; }
  function lim(a,rho){ return Math.min(rho,RA/Math.max(1e-6,Math.abs(cos(a))),(YB-.05-YS)/Math.max(1e-6,Math.abs(sin(a)))); }
  [-1,1].forEach(function(lato){ var i; for(i=0;i<n;i++){ var tot=PI/2, a0=tot*i/n, a1=tot*(i+1)/n; [[RA,RA+.9,i%4<2?'#e9dfc8':'#e2d6bb'],[RA+.9,RA+1.35,'#fbf6e8']].forEach(function(f){ G.tipo=8; verso(G,punto(lato,a0,lim(a0,f[0])),punto(lato,a1,lim(a1,f[0])),punto(lato,a1,lim(a1,f[1])),punto(lato,a0,lim(a0,f[1])),f[2],[0,YS+3,0]); }); } }); G.tipo=0; }
/* base della cupola: cornice, quaranta finestre (venti in questa meta'), cupola di dentro e di fuori */
function cupola(G){ var k, i; function p(a,y,r){ return [r*cos(a),y,r*sin(a)]; }
  G.tipo=8; rete(G,function(u,v){ return p(PI+u*PI,YB-.35+v*.35,15.5-v*.95); },60,1,'#f3ecda',[0,20,0]); rete(G,function(u,v){ return p(PI+u*PI,YB+v*.55,14.55); },60,1,'#d9ccb0',[0,YB,0]);
  var y0=YB+.55, y1=40.9; function rr(y){ return 14.55-(y-y0)/(y1-y0)*1.15; }
  for(k=0;k<20;k++){ var a0=PI+k*PI/20, da=PI/20; /* costola */ G.tipo=0; [[0,.2],[.8,1]].forEach(function(q){ rete(G,function(u,v){ return p(a0+da*(q[0]+(q[1]-q[0])*u),y0+(y1-y0)*v,rr(y0+(y1-y0)*v)-.25); },1,2,ORO3,[0,y0,0]); });
    G.tipo=0; rete(G,function(u,v){ return p(a0+da*(.2+.6*u),y0+.15+(y1-y0-.9)*v,rr(y0+.15+(y1-y0-.9)*v)+.1); },2,2,LUCE,[0,y0,0]);
    G.tipo=0; for(i=0;i<6;i++){ var b0=.2+.6*i/6, b1=.2+.6*(i+1)/6, h=function(b){ return y1-.75+.5*sin((b-.2)/.6*PI); }; verso(G,p(a0+da*b0,h(b0),rr(h(b0))-.2),p(a0+da*b1,h(b1),rr(h(b1))-.2),p(a0+da*b1,y1,rr(y1)-.2),p(a0+da*b0,y1,rr(y1)-.2),ORO3,[0,y0,0]); }
    G.tipo=8; rete(G,function(u,v){ return p(a0+da*(.17+.66*u),y0+v*.18,rr(y0)-.35); },2,1,'#f3ecda',[0,y0+1,0]); }
  /* la cupola: spicchi d'oro e quaranta costole */
  var ci=33.3, ri=15.4, t0=Math.acos((y1-ci)/ri); G.tipo=0; rete(G,function(u,v){ var a=PI+u*PI, t=t0*(1-v)+.0001; return [ri*sin(t)*cos(a),ci+ri*cos(t),ri*sin(t)*sin(a)]; },80,14,function(i){ return G.tono(((i>>1)%2)?ORO:ORO3,.05); },[0,36,0]);
  for(k=0;k<=20;k++){ var a=PI+k*PI/20; rete(G,function(u,v){ var t=t0*(1-v)+.09*v, aa=a+(u-.5)*.032; aa=Math.min(2*PI,Math.max(PI,aa)); return [(ri-.14)*sin(t)*cos(aa),ci+(ri-.14)*cos(t),(ri-.14)*sin(t)*sin(aa)]; },1,12,'#8f6a26',[0,36,0]); }
  G.tipo=8; rete(G,function(u,v){ var a=u*PI+PI, r=.2+v*1.5, t=Math.asin(r/ri); return [r*cos(a),ci+ri*cos(t)-.2,r*sin(a)]; },24,1,'#e9dfc4',[0,36,0]);
  /* di fuori: piombo e costole, tamburo con le costole di mattoni */
  G.tipo=9; var te=Math.acos((41-33.5)/16); rete(G,function(u,v){ var a=PI+u*PI, t=te*(1-v)+.0001; return [16*sin(t)*cos(a),33.5+16*cos(t),16*sin(t)*sin(a)]; },40,14,function(i){ return i%2?PIOMBO:'#7d888d'; },function(q){ return [q[0]*3,q[1]*3,q[2]*3]; });
  for(k=1;k<20;k++){ var am=PI+k*PI/20; G.tipo=2; G.scatola(15.5*cos(am),37,15.5*sin(am),1.2,3.9,.85,-am,MATT2); }
  G.tipo=2; rete(G,function(u,v){ return p(PI+u*PI,37+v*3.9,15.2); },40,1,MATT2,function(q){ return [q[0]*3,q[1],q[2]*3]; });
  G.tipo=9; rete(G,function(u,v){ return p(PI+u*PI,41.15,14+v*2.25); },40,1,PIOMBO,[0,90,0]); rete(G,function(u,v){ return p(PI+u*PI,40.9+v*.25,16.25); },40,1,'#7d888d',function(q){ return [q[0]*3,q[1],q[2]*3]; }); G.tipo=0; }
/* le due mezze cupole, il loro muro con le finestre, le due esedre */
function mezzecupole(G){ [-1,1].forEach(function(e){ var x0=RA, A=13.6, B=11.25, y0=24.8, k; function p(f,el,r){ return [e*(x0+A*(r||1)*cos(el)*cos(f)),y0+B*sin(el),-A*(r||1)*cos(el)*sin(f)]; }
    G.tipo=0; rete(G,function(u,v){ return p(u*PI/2,v*PI/2*.999); },32,12,function(i){ return G.tono(((i>>1)%2)?ORO:ORO3,.05); },[e*15,26,0]);
    for(k=1;k<8;k++) rete(G,function(u,v){ return p(k*PI/16+(u-.5)*.02/(1.05-v),v*PI/2*.9,.985); },1,10,'#8f6a26',[e*15,26,0]);
    /* il muro curvo sotto */ G.tipo=8; rete(G,function(u,v){ return [e*(x0+A*cos(u*PI/2)),YS+v*(y0-YS),-A*sin(u*PI/2)]; },32,1,'#d7c9a8',[e*15,23,0]);
    [.14,.36,.58,.78].forEach(function(u){ var f=u*PI/2, x=e*(x0+(A-.12)*cos(f)), z=-(A-.12)*sin(f); finestra(G,x,21.9,z,Math.atan2(-x+e*x0,-z),1.8,2.8); });
    G.tipo=8; rete(G,function(u,v){ return p(u*PI/2,0,1-v*.05); },32,1,'#f3ecda',[e*15,60,0]); rete(G,function(u,v){ var q=p(u*PI/2,0,.95); return [q[0],y0-v*.4,q[2]]; },32,1,'#cbbd9f',[e*15,y0,0]);
    esedra(G,e); }); G.tipo=0; }
function esedra(G,e){ var cx=27, cz=-9.5, r=5.6, a0=PI, a1=PI*1.76; function p(a,y,rr){ return [e*(cx+(rr||r)*cos(a)),y,cz+(rr||r)*sin(a)]; } var c=[e*cx,8,cz], k;
  function colonne(y,h,n,rag,col){ for(k=1;k<n;k++){ var a=a0+(a1-a0)*k/n; var q=p(a,y); colonna(G,q[0],y,q[2],h,rag,col); } }
  function archi(n,ys,y1){ var i; for(i=0;i<n;i++){ var b0=a0+(a1-a0)*i/n, b1=a0+(a1-a0)*(i+1)/n, m=10, j, alt=y1-ys-.5; G.tipo=8; for(j=0;j<m;j++){ var u=j/m, v=(j+1)/m, A=b0+(b1-b0)*u, B=b0+(b1-b0)*v, h=function(t){ return ys+alt*sqrt(Math.max(0,1-Math.pow((t-.5)/.4,2))); }; verso(G,p(A,h(u),r-.2),p(B,h(v),r-.2),p(B,y1,r-.2),p(A,y1,r-.2),'#d5c8ac',c); verso(G,p(A,h(u),r-.3),p(B,h(v),r-.3),p(B,h(v)+.32,r-.3),p(A,h(u)+.32,r-.3),j%2?'#f0e8d4':'#8a5a52',c); } } }
  colonne(0,7,3,.55,PORF); archi(3,7,10.2); colonne(10.9,4.6,5,.34,'#e3dac4'); archi(5,15.5,17);
  G.tipo=8; [[10.2,10.9],[16.75,17.3]].forEach(function(q){ rete(G,function(u,v){ return p(a0+(a1-a0)*u,q[0]+(q[1]-q[0])*v,r-.45); },24,1,'#efe6cf',c); rete(G,function(u,v){ return p(a0+(a1-a0)*u,q[1],r-.45+v*.8); },24,1,'#cbbd9f',[e*cx,40,cz]); });
  G.tipo=0; rete(G,function(u,v){ var a=a0+(a1-a0)*u, t=v*PI/2*.999; return [e*(cx+r*cos(t)*cos(a)),17.3+(YS-17.3)*sin(t),cz+r*cos(t)*sin(a)]; },24,8,ORO2,[e*cx,17,cz],.1);
  G.tipo=8; rete(G,function(u,v){ return p(a0+(a1-a0)*u,17.3+v*(YS-17.3),r+.04); },24,1,'#cbbd9f',c); rete(G,function(u,v){ return p(a0+(a1-a0)*u,YS-.45+v*.45,r-.2); },24,1,'#efe6cf',c); G.tipo=0; }
/* est: abside a finestroni; ovest: la parete della porta */
function testate(G){ var k; function p(a,y,r){ return [31+r*cos(a),y,r*sin(a)]; }
  G.tipo=8; rete(G,function(u,v){ return p(-PI/2*u,v*18.2,5.5); },18,1,'#d2c4a4',[31,8,0]); G.tipo=0; rete(G,function(u,v){ var t=v*PI/2*.999; return [31+5.5*cos(t)*cos(-PI/2*u),18.2+3.3*sin(t),5.5*cos(t)*sin(-PI/2*u)]; },16,8,ORO,[31,18,0],.08);
  G.tipo=0; [[.22,3.4],[.22,11],[.64,3.4],[.64,11]].forEach(function(q){ var a=-PI/2*q[0], x=31+5.4*cos(a), z=5.4*sin(a); finestra(G,x,q[1],z,Math.atan2(31-x,-z),1.9,5.2); });
  [10.4,17.9].forEach(function(y){ G.tipo=8; rete(G,function(u,v){ return p(-PI/2*u,y+v*.5,5.28); },18,1,'#f3ecda',[31,y,0]); });
  /* pareti ai fianchi dell'abside e in fondo alle navatelle */ G.tipo=8; G.scatola(30.9,0,-6.6,.9,YS,2.2,0,'#d2c4a4'); [-1,1].forEach(function(e){ G.tipo=8; G.scatola(e*31.3,0,-22,.9,YS,23.6,0,'#a8977a'); });
  G.scatola(30.4,YS,-4.45,1.2,2.8,7.1,0,MATT2);
  /* ovest */ G.scatola(-30.2,0,-9,1.7,YS,12,0,'#cbbd9f'); G.tipo=0; var z;
  [[-6.8,7],[-11.4,5.6]].forEach(function(q){ G.tipo=0; G.scatola(-29.33,0,q[0],.06,q[1],3,0,'#33261d'); G.tipo=8; [-1,1].forEach(function(s){ G.scatola(-29.28,0,q[0]+s*1.7,.18,q[1]+.3,.4,0,MARMO); }); G.scatola(-29.28,q[1],q[0],.18,.4,3.8,0,MARMO); });
  for(z=-4;z>-15;z-=3.6){ G.tipo=0; G.scatola(-29.33,12.8,z,.06,4.6,2.4,0,LUCE); } cornice(G,-29.5,-29.1,10.5,-9,11.6);
  /* sull'asse il taglio passa per la porta e per la finestra: stipiti, soglia e architrave le fanno leggere */
  G.tipo=0; G.scatola(-30.1,0,-2.96,1.2,7,.08,0,'#4a3a2c'); G.scatola(-30.1,12.8,-2.96,1.2,6,.08,0,LUCE); G.tipo=8; [-30.85,-29.35].forEach(function(x){ G.scatola(x,0,-2.9,.3,7.2,.18,0,MARMO); G.scatola(x,12.8,-2.9,.3,6,.18,0,MARMO); }); G.scatola(-30.1,15.7,-2.9,1.2,.18,.18,0,'#b7ac94');
  [[0,.35],[7,.5],[12.8,.4],[18.4,.4]].forEach(function(q){ G.scatola(-30.1,q[0],-1.45,1.9,q[1],3.1,0,MARMO); }); G.tipo=0; }
/* il nartece e l'esonartece: volte a botte lungo z (nella faccia tagliata se ne vede la curva) */
function nartece(G,stretta){ /* solo nella veduta larga */ function volta(x0,x1,ys,y1,col){ var c=(x0+x1)/2, r=(x1-x0)/2, k, p=[[x0,ys]]; for(k=1;k<16;k++){ var a=PI-k/16*PI; p.push([c+r*cos(a),ys+r*.72*sin(a)]); } p.push([x1,ys],[x1,y1],[x0,y1]); lastra(G,p,-30,-.9,'#b98a64',2); taglio(G,p);
    G.tipo=0; rete(G,function(u,v){ var a=PI-u*PI; return [c+(r-.06)*cos(a),ys+(r*.72-.06)*sin(a),-.9-v*29]; },14,1,ORO2,[c,ys,-10]); G.tipo=0; }
  G.tipo=8; (stretta?[[-40,-31,10.6]]:[[-40,-31,10.6],[-44.4,-40,9.4]]).forEach(function(q){ G.scatola((q[0]+q[1])/2,q[2],-15.4,q[1]-q[0],.08,29,0,'#e1d9c6'); }); G.tipo=0;
  volta(-40,-31,6.4,10.6); volta(-40,-31,14.6,18.4); if(!stretta) volta(-44.4,-40,5.2,9.4);
  var tt=[[-41,18.4],[-31,18.4],[-31,20.2],[-41,19]]; lastra(G,tt,-30,-.9,PIOMBO,9); taglio(G,tt,'#7d888d'); lastra(G,[[-45.4,9.4],[-41,9.4],[-41,12.4],[-45.4,10.2]],-30,-.9,PIOMBO,9); if(!stretta) taglio(G,[[-45.4,9.4],[-41,9.4],[-41,12.4],[-45.4,10.2]],'#7d888d');
  /* muri: porte e finestre interrompono il taglio */ taglio(G,ret(-41,6,-40,12.4)); taglio(G,ret(-41,16,-40,18.4)); if(!stretta) taglio(G,ret(-45.2,5.4,-44.4,9.4));
  G.tipo=8; G.scatola(-40.5,0,-18,1,18.4,24,0,'#cbbd9f'); if(!stretta) G.scatola(-44.8,0,-18,.8,9.4,24,0,'#cbbd9f'); G.scatola(-36,0,-30.4,10,18.4,.8,0,'#d9ccb0'); if(!stretta) G.scatola(-42.9,0,-30.4,3.8,9.4,.8,0,'#d9ccb0'); [0,1,2].forEach(function(k){ G.tipo=0; finestra(G,-38.5+k*3,11.4,-29.95,0,1.6,3); G.tipo=0; G.scatola(-38.5+k*3,0,-29.96,1.9,4.6,.08,0,'#33261d'); }); G.tipo=0; }
/* la faccia del taglio */
function sezione(G,stretta){ var x0=stretta?-31.6:-48, x1=stretta?38:40, y0=stretta?-6:-4.2; var k, p, e;
  /* terra, fondazioni e pavimento */ taglio(G,ret(x0,y0,x1,-.45),'#8d7a5e'); G.tipo=1; for(k=0;k<(stretta?4:3);k++) for(e=0;x0+3+e*1.98<x1;e++) G.scatola(x0+1+e*1.98+(k%2),y0+.3+k*(stretta?1.35:1.25),.06,1.75,.85,.06,0,G.tono('#9a8a6e',.18)); G.tipo=0; G.tipo=8; G.scatola((x0+x1)/2,-.45,-17.5,x1-x0,.45,35,0,'#ddd6c4'); G.scatola((x0+x1)/2,-.4,.02,x1-x0,.4,.1,0,'#efe9da');
  G.tipo=0;      /* le fasce di verde antico (fonte) non si fanno: a questa altezza di veduta si leggevano come paletti in piedi */
  /* cupola */ p=[]; var te=Math.acos((40.9-33.5)/16), ti=Math.acos((40.9-33.3)/15.4); for(k=0;k<=36;k++){ var t=-te+2*te*k/36; p.push([16*sin(t),33.5+16*cos(t)]); } for(k=36;k>=0;k--){ var u=-ti+2*ti*k/36; p.push([15.4*sin(u),33.3+15.4*cos(u)]); } taglio(G,p);
  G.tipo=9; G.cilindro(0,49.4,0,.5,.7,'#c9a14a',10,.3); G.scatola(0,50,0,.18,2.4,.18,0,'#c9a14a'); G.scatola(0,51.4,0,1.4,.18,.18,0,'#c9a14a'); G.tipo=0;
  /* tamburo, chiave dell'arco, mezza cupola col suo muro e quel che la regge: un poligono solo per lato, cosi' dentro la faccia non restano fili */
  [-1,1].forEach(function(e){ var q=[[14.55,36.65],[15.5,36.05]], i, c, f1=Math.acos((17.3-13.8)/15.9);
    for(i=1;i<=20;i++){ var a=PI/2*(1-i/20); q.push([15.5+13.6*cos(a),24.8+11.25*sin(a)]); }
    if(e<0) q.push([29.2,21.5],[29.2,18.8],[31,18.8],[31,26.2]);
    else { q.push([29.1,21.5]); for(i=0;i<=12;i++){ c=PI/2*(1-i/12); q.push([31+5.5*cos(c),18.2+3.3*sin(c)]); } q.push([36.5,16.2],[37.4,16.2]); for(i=0;i<=12;i++){ c=PI/2*i/12; q.push([31+6.4*cos(c),18.2+4.1*sin(c)]); } q.push([31,24.4]); }
    for(i=0;i<=14;i++){ var b=f1*i/14; q.push([13.8+15.9*cos(b),26.2+10.5*sin(b)]); }
    q.push([17.3,37],[17.3,38.6],[16.2,38.6],[16.2,40.9],[13.4,40.9],[14.55,37.5]);
    q=q.map(function(v){ return [e*v[0],v[1]]; }); if(e<0) q.reverse(); taglio(G,q); });
  /* ovest: la parete sopra la porta, col finestrone */ taglio(G,ret(-31,7.5,-29.2,12.8)); taglio(G,[[-31,18.8],[-29.2,18.8],[-29.2,21.5],[-29,24.8],[-29.7,26.2],[-31,26.2]]);
  /* est: l'abside sotto la conca */ taglio(G,ret(36.5,-.4,37.4,3.4)); taglio(G,ret(36.5,8.6,37.4,11)); }
/* ambone, altare e ciborio (esistevano: il crollo del 558 li distrugge; forma: schema) */
function arredi(G){ var k, x; G.tipo=8; G.scatola(31.6,0,-2.4,6.4,.5,4.6,0,'#d5c8ab'); G.scatola(32.6,.5,-2.2,1.7,1.1,2.4,0,'#efe8d6'); G.scatola(32.6,1.6,-2.2,2,.18,2.7,0,'#c9a14a');
  [[-1.5,-.8],[1.5,-.8],[-1.5,-4.2],[1.5,-4.2]].forEach(function(q){ colonna(G,32.6+q[0],.5,q[1]+.3,4.6,.24,'#cfd0d2'); }); G.tipo=8; G.scatola(32.6,5.1,-2.2,3.8,.4,4.2,0,'#e9e2d0'); G.tipo=9; G.cilindro(32.6,5.5,-2.2,2.6,1.8,'#cfd0d2',4,.05); G.scatola(32.6,7.1,-2.2,.14,1,.14,0,'#c9a14a'); G.scatola(32.6,7.7,-2.2,.14,.14,.7,0,'#c9a14a');
  /* l'ambone, poco a est del centro, con la scaletta */ G.tipo=8; for(k=0;k<6;k++){ var a=k*PI/3; colonna(G,7+1.5*cos(a),0,-2.4+1.5*sin(a),2.4,.18,MARMO); } G.tipo=8; G.cilindro(7,2.4,-2.4,2.1,.35,MARMO,16);
  for(k=0;k<16;k++){ var t0=k*PI/8, t1=(k+1)*PI/8, tm=(t0+t1)/2; if(cos(tm)<-.85) continue; var pa=function(t,y,r){ return [7+r*cos(t),y,-2.4+r*sin(t)]; }, fuori=[7+9*cos(tm),3.2,-2.4+9*sin(tm)];
    verso(G,pa(t0,2.75,2),pa(t1,2.75,2),pa(t1,3.65,2),pa(t0,3.65,2),k%2?'#d9d0ba':'#cfc3a8',fuori); verso(G,pa(t0,2.75,1.85),pa(t1,2.75,1.85),pa(t1,3.65,1.85),pa(t0,3.65,1.85),'#c4b79c',[7,3.2,-2.4]); verso(G,pa(t0,3.65,1.8),pa(t1,3.65,1.8),pa(t1,3.65,2.08),pa(t0,3.65,2.08),'#f1e9d5',[7,9,-2.4]); }
  for(k=0;k<9;k++){ G.scatola(4.72-k*.36,0,-2.4,.38,2.75-k*.305,1.2,0,k%2?'#d5c8ab':'#c6b898'); } G.tipo=0; }
/* persone in scala: clero in chiaro verso l'altare, uomini e donne nella navata, qualcuno in galleria. Numero e vesti: schema */
function gente(G){ var U=PL.uomo, VE=['#a8573c','#c9b38f','#6f8591','#8b7a52','#7d5a48','#5f7058','#8a5a86','#d9d2c0','#b5894a'], MA=['#6a3a2c','#4a5a6a',null,'#7a2a34',null,'#55603c'];
  function u(x,y,z,ry,posa,o){ U(G,Object.assign({x:x,y:y,z:z,ry:ry,posa:posa,fine:8,alto:1.72},o)); }
  /* gruppi nella navata: [x,z,quanti,ry di chi guarda] */
  [[-25,-5,3,0],[-19,-10,4,.5],[-13,-3.5,3,-.3],[-9,-11,3,.9],[-2.5,-6,4,0],[1,-12,3,1.4],[12,-8.5,4,.2],[17,-4,3,0],[-22,-2.5,2,0],[15,-12,2,.6]].forEach(function(g,i){ var k; for(k=0;k<g[2];k++){ var x=g[0]+[0,1.15,-.5,.8][k], z=g[1]+[0,.5,1.3,-1.1][k], donna=(i%3===1), j=(i*4+k)%9; u(x,0,z,g[3]+((k%2)?PI*.75:-.15)*(i%2?1:.3),donna?'fermo':(k===1&&i%2?'parla':(i%4===3&&k===0?'passo1':'fermo')),donna?{veste:VE[j],donna:true,lunga:true,alto:1.62}:{veste:VE[j],manto:MA[(i+k)%6]||undefined,lunga:(i+k)%4===0}); } });
  /* il clero presso l'altare e sull'ambone */ [[22.6,-2.2],[22.4,-4],[21,-1.2],[20.4,-3.2],[27.4,-2.6],[28.8,-4.2]].forEach(function(q,i){ u(q[0],0,q[1],0,i===4?'parla':'fermo',{veste:'#efe8d8',manto:i%2?'#8a7a5a':'#6d2358',lunga:true}); }); u(7,2.75,-2.4,PI,'parla',{veste:'#f1ead8',manto:'#6d2358',lunga:true});
  /* in galleria */ [-11,-9.9,-3,2.2,3.3,11.5].forEach(function(x,i){ u(x,10.9,-18.2-(i%2)*.8,-PI/2+((i%3)-1)*.4,'fermo',{veste:VE[(i*2)%9],donna:true,lunga:true,alto:1.62}); }); }
/* di dietro, quel che si vede di fuori: tetti di piombo sulle gallerie e i due contrafforti a torre (come sofia(); schema) */
function tetti(G,stretta){ var k, x; G.tipo=9; for(k=0;k<31;k++){ x=-31+k*2; verso(G,[x,21.2,-35.6],[x+2,21.2,-35.6],[x+2,24.4,-17.5],[x,24.4,-17.5],k%2?PIOMBO:'#7d888d',[0,200,-20]); }
  if(!stretta) [-20,20].forEach(function(bx){ G.tipo=2; G.scatola(bx,0,-31,7.4,27,11,0,MATT2); G.tipo=8; G.scatola(bx,27,-31,7.9,.45,11.5,0,'#d9ccb0'); G.tipo=9; [-1,1].forEach(function(e){ verso(G,[bx+e*4.1,27.4,-36.9],[bx+e*4.1,27.4,-25],[bx,29.4,-25],[bx,29.4,-36.9],e>0?PIOMBO:'#7d888d',[bx+e*30,80,-30]); }); G.tipo=2; G.tri([bx-3.9,27.4,-25.4],[bx+3.9,27.4,-25.4],[bx,29.3,-25.4],MATT2); }); G.tipo=0; }
function santaSofia(stretta){ var G=new S(); PL.scala=.45;
  tetti(G,stretta); sezione(G,stretta); pilastri(G); navatella(G); muroNord(G); archiEO(G); pennacchi(G); cupola(G); mezzecupole(G); testate(G); if(!stretta) nartece(G,false); arredi(G); gente(G); return G; }
function esci(G,vista,L,A){ var g=new T.Group(); g.add(G.maglia()); return {gruppo:g,vista:vista,opzioni:{nb:.03,raggio:75,sole:[-.38,.5,.78],csole:[1.25,1.04,.82],ccielo:[.62,.7,.9],isole:1.15,icielo:1.0,amb:.36,espo:1.08,ombra:4096},L:L,A:A}; }
Q.spaccato=function(){ return esci(santaSofia(),{cx:-3.8,cz:-6,w:92,el:11,y:22.5,D:900},1500,1000); };
Q.spaccato_v=function(){ return esci(santaSofia(true),{cx:3,cz:-8,w:71,el:20,y:21,D:900},810,1080); };      /* in verticale manca il nartece: cosi' il corpo della chiesa e' piu' grande e non lo taglia il bordo */
})();
