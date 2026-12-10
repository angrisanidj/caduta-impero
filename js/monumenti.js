/* Monumenti: restano della stessa grandezza per tutta la storia, cambia solo il loro stato.
   La storia di quelli in elenco (uso | chiuso | abbandonato | spogliato | assente) sta in dati.js; gli altri sono comparse.
   Ogni monumento è una sola maglia costruita in coordinate locali (fronte verso +z, salvo rotazione). */
(function(){
'use strict';
var RM=window.RM; if(!RM||RM.guasto) return;
var D=window.RM_DATI, P=RM.P, PI=Math.PI;
/* i mulini sulle barche (si veda 'mulini' più sotto): dove stanno le coppie lungo la corrente, lo scafo e le funi */
var MULINI_X=[-6,-3.4,-.8,1.8,4.4];      // il centro di ogni coppia, in unità lungo il fiume (verso valle: +x); a 26 m l'una dall'altra, SCHEMA
function scafoMulino(L,W,H,Dk){      // scafo aperto, a sezioni a U che si stringono ai capi; l'orlo a H sopra l'acqua, la chiglia a Dk sotto (y=0 il pelo dell'acqua)
  var pos=[], idx=[], NS=10, PR=[[-1,1],[-.97,.45],[-.62,0],[.62,0],[.97,.45],[1,1]], k, j;
  for(k=0;k<=NS;k++){ var t=k/NS*2-1, w=W/2*Math.sqrt(Math.max(.06,1-Math.pow(Math.abs(t),3))), rim=H+.04*Math.pow(Math.abs(t),3), kl=-Dk*(1-.6*Math.pow(Math.abs(t),4));
    PR.forEach(function(q){ pos.push(t*L/2, kl+(rim-kl)*q[1], q[0]*w); }); }
  for(k=0;k<NS;k++) for(j=0;j<PR.length-1;j++){ var a=k*PR.length+j, b=a+PR.length; idx.push(a,b,a+1, a+1,b,b+1); }
  [0,NS].forEach(function(k){ var o=k*PR.length; for(j=1;j<PR.length-1;j++) idx.push(o,o+j,o+j+1); });      // le due testate
  var g=new THREE.BufferGeometry(); g.setAttribute('position',new THREE.Float32BufferAttribute(pos,3)); g.setIndex(idx); g.computeVertexNormals(); return g; }
function funeMulino(B,a,b,r,col){      // una fune da a a b, un poco lenta: due tratti col mezzo più basso
  var m=[(a[0]+b[0])/2,(a[1]+b[1])/2-.015*Math.hypot(b[0]-a[0],b[2]-a[2]),(a[2]+b[2])/2];
  [[a,m],[m,b]].forEach(function(s){ var p=new THREE.Vector3(s[0][0],s[0][1],s[0][2]), q=new THREE.Vector3(s[1][0],s[1][1],s[1][2]), d=q.clone().sub(p), l=d.length(); if(l<1e-4) return;
    var g=new THREE.CylinderGeometry(r,r,l,4); g.applyMatrix4(new THREE.Matrix4().makeRotationFromQuaternion(new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0,1,0),d.normalize())));
    g.translate((p.x+q.x)/2,(p.y+q.y)/2,(p.z+q.z)/2); B.geo(g,col); }); }
var TINTA={ uso:new THREE.Color(1,1,1), chiuso:RM.col(0xb5ad9e), abbandonato:RM.col(0xb2ae98), spogliato:RM.col(0x8c7e70), bruciato:RM.col(0x6f655c), crollato:RM.col(0xa69d90), cava:RM.col(0xa39584), assente:new THREE.Color(1,1,1) };

/* ---------- elementi ricorrenti ---------- */
function arcato(B,w,h,d,x,y,z,col,livelli,n){            // corpo con file di arcate sui lati lunghi
  B.scatola(w,h,d,x,y,z,col);
  for(var l=0;l<livelli;l++){ var yy=y+h*(l+.14)/livelli, hh=h/livelli*.6;
    B.aperture(x-w/2,z+d/2,x+w/2,z+d/2,n,yy,hh).aperture(x+w/2,z-d/2,x-w/2,z-d/2,n,yy,hh); }
  return B;
}
var EMILIA_NO=-4.31;                                                                            // basilica Emilia (giro 2 ter): l'angolo nord del lato verso la Curia, che nei resti è obliquo
function prisma(B,pt,y0,y1,col){      // un prisma su un quadrilatero in pianta, i punti nel verso SO, SE, NE, NO (z verso sud); senza il fondo
  for(var k=0;k<4;k++){ var a=pt[k], b=pt[(k+1)%4]; B.quad([a[0],y0,a[1]],[b[0],y0,b[1]],[b[0],y1,b[1]],[a[0],y1,a[1]],col); }
  return B.quad([pt[0][0],y1,pt[0][1]],[pt[1][0],y1,pt[1][1]],[pt[2][0],y1,pt[2][1]],[pt[3][0],y1,pt[3][1]],col);
}
/* Basilica Emilia, il corpo davanti all'aula (giro delle basiliche civili, 6 dicembre 2026). Il contorno dei resti che il modello seguiva (OpenStreetMap, relazione 1766532) è
   solo l'aula; tabernae, portico e gradini stanno nella relazione «Tabernae Novae» (1766535), davanti all'aula verso il Foro. Locale: +z verso il Foro. ZA muro dell'aula,
   ZT fronte delle tabernae, ZF fronte del portico, ZE piede dei gradini (il fronte dei resti arriva a 3,6-3,75: qui ci si ferma prima della via Sacra del modello).
   Il lato ovest segue l'orlo dell'Argileto del modello (strada 33), che nei resti passa 6-8 m più a ovest: xEm(z). */
var EM={ZA:1.35, ZT:2.1, ZF:2.72, ZE:3.18, Y0:.1, Y1:.95, Y2:1.05, Y3:1.75, Y4:1.85};
function xEm(z){ return -4.97+(z-1.35)*.43+.02; }
function piantaEm(z0,z1,xe){ return [[xEm(z1),z1],[xe==null?4.97:xe,z1],[xe==null?4.97:xe,z0],[xEm(z0),z0]]; }
function cunEmilia(B,y0,h,col){                                                                // il cuneo fra il lato obliquo e il rettangolo; senza il fondo, che sta a terra
  var W=EMILIA_NO, A0=[W,y0,-1.35], Ah=[W,y0+h,-1.35], S0=[-4.97,y0,1.35], Sh=[-4.97,y0+h,1.35], C0=[W,y0,1.35], Ch=[W,y0+h,1.35];
  return B.tri(Ah,Sh,Ch,col).quad(A0,S0,Sh,Ah,col).quad(S0,C0,Ch,Sh,col);
}
function basilica(B,w,d,h,x,z,tetto){                    // basilica civile a due ordini, navata rialzata
  arcato(B,w,h,d,x,0,z,P.travertino,2,Math.round(w/1.1));
  B.scatola(w*.92,h*.4,d*.46,x,h,z,P.marmo).falde(w*.92,h*.24,d*.5,x,h*1.4,z,tetto||P.coppi);
}
/* un'arcata dritta di n campate fra due centri di pilastro (campata più sotto); l'intradosso va verso l'origine del costruttore, che deve stare dentro l'edificio */
function arcataDritta(B,x0,z0,x1,z1,n,y0,y1,aw,ah,t,col,nn,piatto){
  for(var i=0;i<n;i++){ var a=i/n, b=(i+1)/n; campata(B,[x0+(x1-x0)*a,z0+(z1-z0)*a],[x0+(x1-x0)*b,z0+(z1-z0)*b],y0,y1,aw,ah,t,col,true,nn,piatto); }
  return B;
}
/* mezze colonne addossate (una superficie di mezzo cilindro, aperta), dal piede y0 alta h, sporgenti verso (vx,vz) */
function mezzeColonne(B,punti,y0,h,r,vx,vz,col){
  var t0=Math.atan2(vx,vz)-Math.PI/2;
  punti.forEach(function(p){ B.geo(new THREE.CylinderGeometry(r,r*1.04,h,3,1,true,t0,Math.PI).translate(p[0],y0+h/2,p[1]),col); });
  return B;
}
/* Basilica Giulia (giro delle basiliche civili, 6 dicembre 2026; fonti e tabella in coda a src/testi/topografia-fonti.md, «Basiliche civili»). Platner e Ashby, Basilica Iulia:
   cortile di 82 x 16 m con due navate tutto attorno, pilastri di facciata con mezze colonne doriche, «eighteen on each of the longer sides, and eight … on the shorter», tre
   gradini dal cortile al portico. Hülsen, Il Foro Romano II 1: portico a due piani lungo la via Sacra, sala con le gallerie larga 36 m (navata 82 x 18), trentasei pilastri attorno
   alla navata, finestre alte sotto «l'enorme tettoia», tetti di portico e navate laterali «piani, a modo di terrazze», tabernae dietro la sala. Figura 16 di Hülsen: due ordini
   di arcate, balaustre al piano di sopra, finestre rettangolari della navata. Locale: x verso est, z verso sud (il Foro sta a -z). SCHEMA, detto in scheda: le altezze (piano terra
   8 m, primo piano 7, navata al colmo circa 27), la profondità delle tabernae, il passo dei pilastri attorno al cortile. Sui telefoni (RM.piccolo) archi senza spessore, niente
   mezze colonne, metà dei pilastri del cortile. */
function basilicaGiulia(B){
  var tel=RM.piccolo, MA=P.marmo, XW=-4.8, XE=5.05, XC=(XW+XE)/2, L=XE-XW, ZN=-2.33, ZT=1.9, ZS=2.45, PW=.16, T=.12, NN=tel?4:8;      // giro 4c: 8 tratti per arco sul PC (prima 5)
  var Y0=.06, Y1=.86, Y2=.96, Y3=1.64, Y4=1.74, YP=1.82, CX0=XC-4.1, CX1=XC+4.1, CZ0=-.8, CZ1=1, YC=2.36;
  var xa=XW+PW/2, xb=XE-PW/2, za=ZN, zb=ZT;
  var XG=2.4; B.scatola(XE-.01-XG,.02,.12,(XE-.01+XG)/2,0,-2.39,MA).scatola(XE-.01-XG,.04,.05,(XE-.01+XG)/2,0,-2.355,MA).scatola(XG-XW-.01,Y0,.12,(XG+XW+.01)/2,0,-2.39,MA);      // gradini verso la via Sacra solo nella metà est: verso ovest la via sale e resta un gradino solo («seven steps at the east end and only one at the west»)
  B.scatola(L-.02,Y0,ZS-ZN,XC,0,(ZN+ZS)/2,MA);                                                                                                   // il pavimento del portico
  B.scatola(CX1-CX0,.06,CZ1-CZ0,XC,Y0,(CZ0+CZ1)/2,P.marmo);                                                                                     // il cortile, tre gradini più alto del portico
  [[Y0,Y1,.66],[Y2,Y3,.56]].forEach(function(o){
    arcataDritta(B,xa,ZN,xb,ZN,17,o[0],o[1],.41,o[2],T,MA,NN,tel);                                                                            // diciotto pilastri sul lato lungo, verso il Foro
    arcataDritta(B,XW,za+.04,XW,zb,7,o[0],o[1],.44,o[2],T,MA,NN,tel); arcataDritta(B,XE,za+.04,XE,zb,7,o[0],o[1],.44,o[2],T,MA,NN,tel);     // otto sui lati corti
    if(!tel){ var pn=[], pw=[], pe=[], i; for(i=0;i<=17;i++) pn.push([xa+(xb-xa)*i/17,ZN]); for(i=1;i<=7;i++){ var z=za+.04+(zb-za-.04)*i/7; pw.push([XW,z]); pe.push([XE,z]); }
      mezzeColonne(B,pn,o[0],o[1]-o[0],.045,0,-1,MA); mezzeColonne(B,pw,o[0],o[1]-o[0],.045,-1,0,MA); mezzeColonne(B,pe,o[0],o[1]-o[0],.045,1,0,MA); }
  });
  B.scatola(PW,YP+.03,PW,XW+PW/2-.01,0,ZN+PW/2-.02,MA).scatola(PW,YP+.03,PW,XE-PW/2+.01,0,ZN+PW/2-.02,MA);                                    // i pilastri d'angolo
  var zE0=ZN+T+.02, zEm=(zE0+ZT)/2, dE=ZT-zE0;                                                                                                  // i pezzi dei lati corti cominciano dove finisce quello lungo (niente facce doppie sugli angoli)
  [[Y1,Y2],[Y3,Y4]].forEach(function(f){ B.scatola(L+.04,f[1]-f[0],T+.04,XC,f[0],ZN+T/2,MA).scatola(T+.04,f[1]-f[0],dE,XW+T/2,f[0],zEm,MA).scatola(T+.04,f[1]-f[0],dE,XE-T/2,f[0],zEm,MA); });      // le trabeazioni
  B.scatola(L+.04,YP-Y4,T,XC,Y4,ZN+T/2,MA).scatola(T,YP-Y4,dE,XW+T/2,Y4,zEm,MA).scatola(T,YP-Y4,dE,XE-T/2,Y4,zEm,MA);                     // il parapetto delle terrazze
  for(var k=0;k<17;k++){ var xq=xa+(xb-xa)*(k+.5)/17; B.quad([xq-.2,Y2,ZN+T/2],[xq+.2,Y2,ZN+T/2],[xq+.2,Y2+.1,ZN+T/2],[xq-.2,Y2+.1,ZN+T/2],MA); }      // le balaustre del primo piano (figura 16)
  /* le tabernae verso sud, un piano di tufo con le porte; sopra, il muro esterno della galleria sud */
  B.scatola(L-2*T,.78,ZS-ZT,XC,Y0,(ZT+ZS)/2,P.tufo).aperture(XW+.2,ZS,XE-.2,ZS,16,Y0,.32,.2,true).scatola(L-2*T,Y4-.84,.1,XC,.84,ZT+.05,MA);
  B.scatola(T,Y4,ZS-ZT,XW+T/2,0,(ZT+ZS)/2,MA).scatola(T,Y4,ZS-ZT,XE-T/2,0,(ZT+ZS)/2,MA);                                                    // le testate delle tabernae
  /* dentro: la fila di pilastri fra portico e galleria, i trentasei pilastri attorno al cortile, i solai delle gallerie e le terrazze */
  var pi=[], i2; for(i2=0;i2<=17;i2+=(tel?2:1)) pi.push(xa+(xb-xa)*i2/17);
  pi.forEach(function(x){ B.scatola(.13,Y1-Y0,.11,x,Y0,-1.7,MA); if(!tel) B.scatola(.12,Y3-Y2,.1,x,Y2,-1.7,MA); });
  for(i2=0;i2<14;i2+=(tel?2:1)){ var xc=CX0+(CX1-CX0)*i2/13; [CZ0,CZ1].forEach(function(z){ B.scatola(.14,Y3-Y0,.14,xc,Y0,z,MA); }); }
  for(i2=1;i2<4;i2++){ var zc=CZ0+(CZ1-CZ0)*i2/4; [CX0,CX1].forEach(function(x){ B.scatola(.14,Y3-Y0,.14,x,Y0,zc,MA); }); }
  [[Y1,Y2],[Y3,Y4]].forEach(function(f){ var h=f[1]-f[0];
    var xi0=XW+T+.03, xi1=XE-T-.03, zi0=ZN+T+.03;                                                                                               // dentro le trabeazioni: nessuna faccia alla stessa quota sopra di loro
    B.scatola(xi1-xi0,h,CZ0-zi0,(xi0+xi1)/2,f[0],(zi0+CZ0)/2,MA).scatola(xi1-xi0,h,ZT-CZ1,(xi0+xi1)/2,f[0],(CZ1+ZT)/2,MA);                    // solai sopra le gallerie lunghe
    B.scatola(CX0-xi0,h,CZ1-CZ0,(xi0+CX0)/2,f[0],(CZ0+CZ1)/2,MA).scatola(xi1-CX1,h,CZ1-CZ0,(xi1+CX1)/2,f[0],(CZ0+CZ1)/2,MA); });                 // e sopra quelle corte
  /* la navata alta: i muri sopra i pilastri del cortile con le finestre, e il tetto di legno coperto di tegole */
  B.quad([CX0,Y4,CZ0],[CX1,Y4,CZ0],[CX1,YC,CZ0],[CX0,YC,CZ0],MA).quad([CX1,Y4,CZ1],[CX0,Y4,CZ1],[CX0,YC,CZ1],[CX1,YC,CZ1],MA)
   .quad([CX0,Y4,CZ1],[CX0,Y4,CZ0],[CX0,YC,CZ0],[CX0,YC,CZ1],MA).quad([CX1,Y4,CZ0],[CX1,Y4,CZ1],[CX1,YC,CZ1],[CX1,YC,CZ0],MA);
  B.aperture(CX1-.2,CZ0,CX0+.2,CZ0,14,Y4+.2,.32,.26,true).aperture(CX0+.2,CZ1,CX1-.2,CZ1,14,Y4+.2,.32,.26,true);
  B.falde(CX1-CX0+.16,.42,CZ1-CZ0+.2,XC,YC,(CZ0+CZ1)/2,P.coppi,0,MA);
}
/* La piazza del foro di Traiano (giro delle basiliche civili, 6 dicembre 2026). Platner e Ashby, Forum Traiani: «Around three sides was a colonnade of different kinds of marble,
   single on the south-east, and double on the north-east and south-west»; la piazza era chiusa da un muro «of peperino faced with marble, except on the sides, where great hemicycles
   … projected outwards»; l'ingresso «in the middle of the south-east side» con un arco, «On each side was a smaller arch; and the three entrances corresponded to those of the basilica Ulpia».
   Il quarto lato, a nord-ovest, è la facciata della basilica: lì nessun portico né muro. Prima si usava portico(), con colonne su tutti e quattro i lati e il muro pieno davanti
   alla basilica, che ne nascondeva la facciata. Proporzioni dei portici come in portico() (Vitruvio); profondità dei portici, misura degli archi, colonne tutte bianche sono schema.
   Locale come forotraiano: +z verso il foro di Augusto, x lungo il lato lungo; la piazza va da z -4,5 a 3,5 e da x -5,75 a 5,75. Architrave e tetto a pezzi col numero della
   colonna, come in portico(): in rovina cadono con lei. */
function piazzaTraiano(B){
  var h=1.3, a=.1, he=h*.18, hc=h-he, r=hc/20, ia=r*6.5, ya=a+h, yo=ya+.17, t=r*2.7, ht=ya-a-hc, XW=5.75, ZS=3.5, ZN=-4.5, XI=4.85, XM=5.3, ZI=2.85, MU=P.marmo;
  function quante(L){ return Math.max(3,Math.round(L/ia)+1); }
  B.scatola(2*XW,.1,ZS-ZN,0,0,(ZS+ZN)/2,P.selce);                                                                              // il lastricato
  function fila(x0,z0,x1,z1){ var n=quante(Math.hypot(x1-x0,z1-z0)); B.colonne(x0,z0,x1,z1,n,hc,r,a); return {id:B.ultimaFila,n:n,x0:x0,z0:z0,x1:x1,z1:z1}; }
  function trave(f,y0){ var L=Math.hypot(f.x1-f.x0,f.z1-f.z0), ry=Math.atan2(-(f.z1-f.z0),f.x1-f.x0), q, f0, f1;      // l'architrave a pezzi, uno per colonna
    for(q=0;q<f.n;q++){ f0=q?(q-.5)/(f.n-1):-t/2/L; f1=q<f.n-1?(q+.5)/(f.n-1):1+t/2/L; B.fc=f.id?f.id+q+1:0;
      B.scatola((f1-f0)*L,ht,t,f.x0+(f.x1-f.x0)*(f0+f1)/2,y0,f.z0+(f.z1-f.z0)*(f0+f1)/2,MU,ry); } B.fc=0; }
  function falda(f,dx,dz){ var q, f0, f1;                                                                                      // il tetto a una falda, dal muro (alto) all'architrave della fila (basso), a pezzi
    for(q=0;q<f.n;q++){ f0=q?(q-.5)/(f.n-1):0; f1=q<f.n-1?(q+.5)/(f.n-1):1; B.fc=f.id?f.id+q+1:0;
      var A=[f.x0+(f.x1-f.x0)*f0,f.z0+(f.z1-f.z0)*f0], C2=[f.x0+(f.x1-f.x0)*f1,f.z0+(f.z1-f.z0)*f1];
      var V=[[A[0],ya,A[1]],[C2[0],ya,C2[1]],[C2[0]+dx,yo,C2[1]+dz],[A[0]+dx,yo,A[1]+dz]];
      if((C2[0]-A[0])*dz-(C2[1]-A[1])*dx<0) V.reverse();                                                                     // la faccia verso l'alto (lo stesso giro in pianta di portico())
      B.quad(V[0],V[1],V[2],V[3],P.coppi); } B.fc=0; }
  /* lato sud-est: muro con i tre archi d'ingresso davanti agli ingressi della basilica (x 0 e ±3,5), un portico semplice */
  B.dentro(0,0,ZS-.07,0,function(B){ muroForato(B,2*XW,yo,.14,[[-3.5,.42,.9],[0,.62,1.15],[3.5,.42,.9]],MU); });
  var se=fila(-XI,ZI,XI,ZI); trave(se,a+hc); falda(se,0,ZS-.14-ZI);
  /* lati nord-est e sud-ovest: portico doppio, muro solo dove non si aprono gli emicicli (z da -2,3 a 2,3) */
  [-1,1].forEach(function(s){ var xw=s*(XW-.07);
    [[ZN,-2.3],[2.3,ZS-.14]].forEach(function(p){ B.scatola(.14,yo,p[1]-p[0],xw,0,(p[0]+p[1])/2,MU); });
    var fi=fila(s*XI,ZN+.15,s*XI,ZI), fm=fila(s*XM,ZN+.15,s*XM,ZS-.35);
    trave(fi,a+hc); trave(fm,a+hc+.004);                                                                                      // la fila di mezzo 4 mm più in alto: le due travi non hanno la faccia di sopra alla stessa quota
    falda(fi,s*(XW-.14-XI),0); });
}
/* Basilica Ulpia, nel riferimento del foro di Traiano (giro delle basiliche civili, 6 dicembre 2026; fonti e tabella in coda a src/testi/topografia-fonti.md, «Basiliche civili»).
   Platner e Ashby, Forum Traiani: rettangolare con un'abside a ogni testata; pavimento un metro più alto della piazza, gradini di giallo antico; ingresso principale in mezzo al
   lato verso la piazza, con la facciata delle monete: dieci colonne sulla linea del muro e sei davanti su tre avancorpi, trabeazione e attici con quadrighe e statue; navata
   larga 25 m, due navate laterali di 5 m per parte con la galleria sopra, «the total length of the rectangle, without the apses, about 130»; muri rivestiti di marmo, tetto di
   legno coperto di bronzo. Prima era lunga 170 m senza le absidi e le absidi erano due cilindri pieni. Locale: +z verso la piazza; il muro di fondo resta a z -10,4, dove gli
   si appoggiano le biblioteche. SCHEMA, detto in scheda: altezze, raggio delle absidi, finestre, forma degli avancorpi e dei gruppi sugli attici, colonne dentro (non disegnate:
   da fuori non si vedono). Sui telefoni gli attici senza statue. */
function basilicaUlpia(B){
  var MR=P.marmo, GI=RM.col(0xd2b066), BR=P.bronzo, ZB=-10.4, ZF=-5.6, ZC=(ZB+ZF)/2, XL=6.5, H1=1.55, HN=2.45, ZN=1.3, Y0=.2, tel=RM.piccolo;
  B.scatola(2*XL,Y0,ZF-ZB,0,0,ZC,MR);                                                                                          // il pavimento rialzato di un metro
  B.scatola(2*XL,H1-Y0,ZF-ZB,0,Y0,ZC,MR);                                                                                       // il corpo delle navate laterali e delle gallerie
  B.aperture(XL-.3,ZB,-XL+.3,ZB,20,.75,.38,.22).aperture(-XL+.3,ZF,-1.2,ZF,7,.85,.36,.22).aperture(1.2,ZF,XL-.3,ZF,7,.85,.36,.22);      // le finestre della galleria (schema)
  [-1,1].forEach(function(q){ var cx=q*XL, a0=q<0?Math.PI:0;                                                                    // le absidi alle due testate: muro, pavimento, semicupola di bronzo
    absideMuro(B,cx,ZC,2.15,2.3,0,H1,a0,MR,tel?10:16);
    B.geo(new THREE.CylinderGeometry(2.3,2.3,Y0,tel?10:16,1,false,a0,Math.PI).translate(cx,Y0/2,ZC),MR);
    B.geo(new THREE.SphereGeometry(2.3,tel?10:16,5,q<0?-Math.PI/2:Math.PI/2,Math.PI,0,Math.PI/2).scale(1,.42,1).translate(cx,H1,ZC),BR); });
  /* la navata alta, coi finestroni sopra i tetti delle navate laterali */
  B.quad([-XL,H1,ZC+ZN],[XL,H1,ZC+ZN],[XL,HN,ZC+ZN],[-XL,HN,ZC+ZN],MR).quad([XL,H1,ZC-ZN],[-XL,H1,ZC-ZN],[-XL,HN,ZC-ZN],[XL,HN,ZC-ZN],MR)
   .quad([-XL,H1,ZC-ZN],[-XL,H1,ZC+ZN],[-XL,HN,ZC+ZN],[-XL,HN,ZC-ZN],MR).quad([XL,H1,ZC+ZN],[XL,H1,ZC-ZN],[XL,HN,ZC-ZN],[XL,HN,ZC+ZN],MR);
  B.aperture(-XL+.3,ZC+ZN,XL-.3,ZC+ZN,18,2.0,.32,.3).aperture(XL-.3,ZC-ZN,-XL+.3,ZC-ZN,18,2.0,.32,.3);
  B.falde(2*XL+.12,.42,2*ZN+.16,0,HN,ZC,BR,0,MR);                                                                             // il tetto della navata, coperto di bronzo
  B.quad([-XL,H1,ZF],[XL,H1,ZF],[XL,1.95,ZC+ZN],[-XL,1.95,ZC+ZN],BR).quad([XL,H1,ZB],[-XL,H1,ZB],[-XL,1.95,ZC-ZN],[XL,1.95,ZC-ZN],BR);      // i tetti delle navate laterali
  B.tri([XL,H1,ZF],[XL,H1,ZC+ZN],[XL,1.95,ZC+ZN],MR).tri([-XL,H1,ZC+ZN],[-XL,H1,ZF],[-XL,1.95,ZC+ZN],MR).tri([XL,H1,ZC-ZN],[XL,H1,ZB],[XL,1.95,ZC-ZN],MR).tri([-XL,H1,ZB],[-XL,H1,ZC-ZN],[-XL,1.95,ZC-ZN],MR);
  /* la facciata verso la piazza: tre gradini, dieci colonne sulla linea del muro, sei su tre avancorpi; trabeazione, attici, quadrighe */
  B.scatola(11.5,.1,-4.5-ZF,0,0,(ZF-4.5)/2,P.selce);                                                                           // la piazza fino al piede dei gradini (prima fra i gradini e il portico della piazza restava una striscia di terra)
  [[.133,.84,0],[.166,.76,1],[.2,.68,2]].forEach(function(g){ B.scatola(10.47-g[2]*.13,g[0],g[1],0,0,ZF+g[1]/2,GI); });              // i gradini di giallo antico, dalla piazza (1 m) al pavimento della basilica (2 m), davanti all'ingresso
  [-3.97,-3.03,-1.85,-.67,.67,1.85,3.03,3.97,-5.1,5.1].forEach(function(x){ B.colonne(x,ZF+.09,x,ZF+.09,1,1.0,.055,Y0,GI); });      // le dieci colonne sulla linea del muro: sei dietro quelle degli avancorpi, quattro fra un avancorpo e l'altro e ai capi (schema)
  B.scatola(10.5,.11,.22,0,Y0+1.0,ZF+.09,MR);                                                                                  // la trabeazione
  [-3.5,0,3.5].forEach(function(x,i){ var w=i===1?1.5:1.1;                                                                     // i tre avancorpi
    B.scatola(w+.1,Y0+.006,.62,x,0,ZF+.31,MR).colonne(x-w/2+.08,ZF+.52,x+w/2-.08,ZF+.52,2,1.0,.06,Y0,GI);
    B.scatola(w+.1,.12,.62,x,Y0+1.0,ZF+.31,MR).scatola(w,.3,.5,x,Y0+1.12,ZF+.3,MR);                                           // trabeazione e attico
    B.vano(x,Y0,ZF+.004,1,0,i===1?.5:.36,i===1?.75:.62);                                                                       // le tre porte
  });      // quadrighe e statue sugli attici (la fonte le nomina) non disegnate: non si sa quando sparirono, e nell'800 sarebbero ancora in piedi
  B.scatola(10.5,.18,.18,0,Y0+1.11,ZF+.09,MR);                                                                                 // l'attico sopra le colonne del muro
}
/* Piazza porticata. Rifatta il 24 novembre 2026: prima le colonne stavano a 9,5 m l'una dall'altra, senza base né trabeazione, sotto una lastra di coppi piatta,
   e da media distanza il portico era una fila di stecchi staccati dal tetto. Ora, con le proporzioni di Vitruvio (non misure lette per i singoli portici):
   colonna alta dieci diametri (il corinzio romano), intercolumnio di due diametri e un quarto, l'«eustilo» (III 3, 6), quindi un interasse di 3,25 diametri;
   la trabeazione è poco più di un quinto dell'altezza delle colonne (proporzione corrente, non letta); il tetto è a una falda, dalla cima del muro di fondo all'architrave, come nei portici veri, con la pendenza bassa
   dei tetti di coppi (circa 17°). La cima dell'architrave sta dove prima stava la lastra; i muri sono un metro più bassi (prima sporgevano sopra il tetto e gettavano
   sulla falda un'ombra radente a dente di sega). Il lato senza muro (+z) ha una seconda fila di colonne verso l'esterno, su cui poggia la falda: è uno schema. */
function portico(B,w,d,x,y,z,h,suolo,porte){
  var m=.65, a=y+.1, he=h*.18, hc=h-he, r=hc/20, ia=r*6.5, X0=x-w/2+m, X1=x+w/2-m, Z0=z-d/2+m, Z1=z+d/2-m, ya=a+h, yo=a+h+.17, k;
  function quante(L){ return Math.max(3,Math.round(L/ia)+1); }
  var nx=quante(X1-X0), nz=quante(Z1-Z0), sz=(Z1-Z0)/(nz-1);
  B.scatola(w,.1,d,x,y,z,suolo||P.selce);
  var xe0=x-w/2+r*1.4, xe1=x+w/2-r*1.4, ze=z+d/2-r*1.4, nE=quante(xe1-xe0), id=[];      // la fila esterna sul lato aperto
  B.colonne(X0,Z0,X1,Z0,nx,hc,r,a); id[0]=B.ultimaFila; B.colonne(X0,Z1,X1,Z1,nx,hc,r,a); id[1]=B.ultimaFila;
  B.colonne(X0,Z0+sz,X0,Z1-sz,nz-2,hc,r,a); id[2]=B.ultimaFila; B.colonne(X1,Z0+sz,X1,Z1-sz,nz-2,hc,r,a); id[3]=B.ultimaFila;
  B.colonne(xe0,ze,xe1,ze,nE,yo-he-a,r,a); id[4]=B.ultimaFila;
  /* Architrave e tetto sono fatti a pezzi, uno per colonna (da mezzo interasse prima a mezzo dopo), e ogni pezzo porta il numero della sua colonna:
     in rovina, dove la colonna manca cadono anche l'architrave e il tetto sopra di lei (si veda «Colonne che mancano» in js/costruttore.js) */
  function num(f,i){ return id[f]?id[f]+i+1:0; }
  var LATI=[[nx,function(q){ return num(0,q); }],[nz,function(q){ return q===0?num(0,nx-1):q===nz-1?num(1,nx-1):num(3,q-1); }],
    [nx,function(q){ return num(1,nx-1-q); }],[nz,function(q){ return q===0?num(1,0):q===nz-1?num(0,0):num(2,nz-2-q); }]];
  var C4=[[X0,Z0],[X1,Z0],[X1,Z1],[X0,Z1]], t=r*2.7, ht=ya-a-hc, g=r*2.2, O=[[x-w/2,yo,z-d/2],[x+w/2,yo,z-d/2],[x+w/2,yo,z+d/2],[x-w/2,yo,z+d/2]], I=[[X0+g,ya,Z0+g],[X1-g,ya,Z0+g],[X1-g,ya,Z1-g],[X0+g,ya,Z1-g]];
  function lungo(P0,P1,f){ return [P0[0]+(P1[0]-P0[0])*f,P0[1]+(P1[1]-P0[1])*f,P0[2]+(P1[2]-P0[2])*f]; }
  function trave(P0,P1,y0,n,numero,ry){ var L=Math.hypot(P1[0]-P0[0],P1[1]-P0[1]), q, f0, f1;      // l'architrave, largo quanto l'abaco, a pezzi
    for(q=0;q<n;q++){ f0=q?(q-.5)/(n-1):-t/2/L; f1=q<n-1?(q+.5)/(n-1):1+t/2/L; B.fc=numero(q);
      B.scatola((f1-f0)*L,ht,t,P0[0]+(P1[0]-P0[0])*(f0+f1)/2,y0,P0[1]+(P1[1]-P0[1])*(f0+f1)/2,P.marmo,ry); } B.fc=0; }
  var archi=porte&&porte.archi;      // giro «Basiliche ter» (7 dicembre 2026): al posto dell'architrave un muro con un arco a ogni intercolumnio (l'atrio di San Pietro, Grimaldi); stesse colonne
  function arcate(P0,P1,n,lungoZ){ var L=Math.hypot(P1[0]-P0[0],P1[1]-P0[1]), p=L/(n-1), lw=p-2.2*r, H=[], q, e=lungoZ?-t/2:t/2;
    for(q=0;q<n-1;q++) H.push([-L/2+p*(q+.5),lw,a+hc-lw*.3,a+hc+lw/2]);                                       // il buco scende sotto il piede del muro: l'arco nasce dal capitello
    B.dentro((P0[0]+P1[0])/2,0,(P0[1]+P1[1])/2,lungoZ?PI/2:0,function(B){ parete(B,-L/2-e,L/2+e,t,a+hc,ya,H,P.mattone); }); }      // i muri lungo z si fermano dentro quelli lungo x: agli angoli le creste non stanno una sull'altra
  for(k=0;k<4;k++){ var j=(k+1)%4, n=LATI[k][0], nu=LATI[k][1], q;
    if(archi) arcate(C4[k],C4[j],n,k%2===1);
    else trave(C4[k],C4[j],a+hc-(k%2?.005:0),n,nu,k%2?PI/2:0);      // 5 dicembre 2026: le travi dei lati corti 5 mm più in basso, perché negli angoli le due travi non abbiano la faccia di sopra alla stessa quota
    for(q=0;q<n;q++){ var f0=q?(q-.5)/(n-1):0, f1=q<n-1?(q+.5)/(n-1):1; B.fc=nu(q);      // il tetto: falde che scendono dal muro (alto) all'architrave (basso), con un poco di gronda
      B.quad(lungo(O[k],O[j],f0),lungo(O[k],O[j],f1),lungo(I[k],I[j],f1),lungo(I[k],I[j],f0),P.coppi); }
    B.fc=0; }
  trave([xe0,ze],[xe1,ze],yo-ht,nE,function(q){ return num(4,q); },0);
  B.scatola(w,h+.27,.14,x,y,z-d/2,P.tufo);
  /* porte (28 novembre 2026, foro di Nerva): i muri di testa a x-w/2 (porte.x0) e a x+w/2 (porte.x1) possono avere archi aperti, [[z del centro, larghezza, altezza]…] */
  [[-1,(porte||{}).x0],[1,(porte||{}).x1]].forEach(function(q){ var xm=x+q[0]*w/2;
    if(!q[1]||!q[1].length){ B.scatola(.14,h+.27,d,xm,y,z,P.tufo); return; }
    B.dentro(xm,y,z,PI/2,function(B){ muroForato(B,d,h+.27,.14,q[1].map(function(f){ return [-f[0],f[1],f[2]]; }),P.tufo); }); });      // girato di 90 gradi: la x del muro va verso -z
}
/* Il foro di Nerva (29 novembre 2026; l'utente: «Argileto, Foro di Nerva e Curia Iulia, rivedi?»; prima era un portico() coperto come gli altri fori, «una scatola vuota col tempio
   in fondo»). Dalla voce letta per intero (Platner e Ashby, Forum Nervae): «Its length was about 120 metres, its width about 40»; «Within the enclosure wall was a colonnade of marble
   columns, entirely surrounding the forum»; delle Colonnacce: «The wall is peperino, lined with marble, the columns are 8.80 metres high without the capital, and 1.08 in diameter at
   the base, and the intercolumniations 5.30 metres in width. Above the columns are a cornice and lofty attic which, instead of following the line of the columns, run along the wall
   itself in the intercolumnar spaces, and project and return round the columns … The attic, which is 4.40 metres high». Quindi niente tetto di portico: colonne staccate di poco dal
   muro, con trabeazione e attico che girano attorno a ogni colonna. Il lato verso il Foro Romano «was pierced by two monumental archways», l'altro capo ne aveva uno «east of the
   temple». Schema, detto in scheda: la distanza delle colonne dal muro (1,3 m al centro), l'altezza della trabeazione (2 m), il capitello (1,1 m), le colonne dei lati corti (due
   per lato), posto e misura degli archi, i lati corti diritti (la fonte li dice «slightly curved»), i rilievi di Minerva fra le colonne e il fregio non disegnati. Unità di 10 m;
   x lungo il foro (verso nord-est), z di traverso (verso sud-est). */
function foroNerva(B){
  var L=12, Wd=4.2, hw=Wd/2, t=.14, a=.1, hc=.99, r=.054, ht=.2, ha=.44, H=a+hc+ht+ha, PEP=RM.col(0x948c7f), n=18, u0=-5.42, passo=.638, k;      // passo: 1,08 + 5,30 m
  B.scatola(L,a,Wd,0,0,0,P.selce);                                                                                   // il piano del foro
  [-1,1].forEach(function(q){
    B.scatola(L+2*t,H,t,0,0,q*(hw+t/2),PEP).scatola(L,H,.02,0,0,q*(hw-.01),P.marmo);                                  // il muro di peperino e, dentro, il rivestimento di marmo
    B.scatola(L,ht+ha,.06,0,a+hc,q*(hw-.05),P.marmo);                                                                  // trabeazione e attico lungo il muro, fra le colonne
    B.colonne(u0,q*(hw-.13),-u0,q*(hw-.13),n,hc,r,a,P.marmo);                                                          // diciotto colonne per lato
    for(k=0;k<n;k++) B.scatola(.16,ht+ha,.17,u0+k*passo,a+hc,q*(hw-.105),P.marmo);                                    // trabeazione e attico che sporgono sopra ogni colonna
  });
  B.colonne(-L/2+.13,-.35,-L/2+.13,.35,2,hc,r,a,P.marmo).colonne(L/2-.13,-1.9,L/2-.13,-1.3,2,hc,r,a,P.marmo);          // sui lati corti: fra i due archi, e a nord-ovest del tempio
  [[-1,[[-1.15,.6,.95],[1.15,.6,.95]]],[1,[[1.5,.5,.9]]]].forEach(function(q){ var xm=q[0]*(L/2+t/2);
    B.dentro(xm,0,0,PI/2,function(B){ muroForato(B,Wd+2*t,H,t,q[1].map(function(f){ return [-f[0],f[1],f[2]]; }),PEP); });      // i muri corti con gli archi (girati di 90 gradi: la x del muro va verso -z)
    if(q[0]<0) B.scatola(.06,ht+ha,Wd,-(L/2-.03),a+hc,0,P.marmo);                                                     // trabeazione e attico anche sui lati corti; a nord-est solo ai lati del tempio
    else [-1,1].forEach(function(s){ B.scatola(.06,ht+ha,.9,L/2-.03,a+hc,s*1.65,P.marmo); }); });
}
/* Muri di sostegno attorno a un rettangolo, da y0 a y1 (25 novembre 2026): dove il terreno scende oltre il bordo di una terrazza si vede il muro, non il vuoto sotto l'edificio */
function zoccolo(B,x0,x1,z0,z1,y0,y1,colore,s){ var h=y1-y0, c=colore||P.mattone; s=s||.3;
  return B.scatola(x1-x0,h,s,(x0+x1)/2,y0,z0+s/2,c).scatola(x1-x0,h,s,(x0+x1)/2,y0,z1-s/2,c).scatola(s,h,z1-z0-2*s,x0+s/2,y0,(z0+z1)/2,c).scatola(s,h,z1-z0-2*s,x1-s/2,y0,(z0+z1)/2,c); }
/* Un portico dritto, con le proporzioni di portico() (25 novembre 2026, per la piazza del Pantheon): lungo L sull'asse x, la fila di colonne su z=0, profondo prof verso -z,
   aperto verso +z. muro: un muro di fondo col tetto a una falda; altrimenti una seconda fila di colonne e il tetto a due falde (un colonnato che si attraversa).
   Architrave e tetto sono a pezzi, uno per colonna, col numero della colonna: in rovina cadono con lei (come in portico()).
   o (facoltativo, 25 novembre 2026): rialzo, quanto il pavimento sta sopra il piano attorno (con o.gradini gradini sul lato aperto); colore, delle colonne. */
function porticoDritto(B,L,prof,h,muro,o){
  o=o||{}; var ri=o.rialzo||0, ng=o.gradini||0, pd=.035, k;
  if(ri){ B.scatola(L,ri,prof+.15,0,0,-prof/2,P.travertino);                                                     // lo zoccolo del portico
    for(k=1;k<ng;k++) B.scatola(L,ri*(ng-k)/ng,pd,0,0,.075+pd*(k-.5),P.travertino);                             // i gradini verso la piazza: lo zoccolo è il più alto
    if(ng>1){ var sp=[[0,0,.075+pd*(ng-1)+.02]]; for(k=ng-1;k>=1;k--) sp.push([0,ri*(ng-k)/ng,.075+pd*(k-.5)]); sp.push([0,ri,0]); B.scala(sp,L/2-.2); }      // giro A: la scala per il collaudo
    B.dentro(0,ri,0,0,function(B){ porticoDritto(B,L,prof,h,muro,{colore:o.colore}); }); return; }
  var a=.1, he=h*.18, hc=h-he, r=hc/20, ia=r*6.5, X0=-L/2+.2, X1=L/2-.2, n=Math.max(3,Math.round((X1-X0)/ia)+1), ht=he*.45, t=r*2.7, yl=a+hc+ht, yo=a+h+.17, q, f0, f1, xa, xb, id, id2=0;
  B.scatola(L,.1,prof+.15,0,0,-prof/2,P.selce);
  B.colonne(X0,0,X1,0,n,hc,r,a,o.colore); id=B.ultimaFila;
  if(muro) B.scatola(L,h+.27,.14,0,0,-prof,P.tufo); else { B.colonne(X0,-prof,X1,-prof,n,hc,r,a,o.colore); id2=B.ultimaFila; }
  for(q=0;q<n;q++){ f0=q?(q-.5)/(n-1):-.02; f1=q<n-1?(q+.5)/(n-1):1.02; xa=X0+(X1-X0)*f0; xb=X0+(X1-X0)*f1;
    B.fc=id?id+q+1:0; B.scatola(xb-xa,ht,t,(xa+xb)/2,a+hc,0,P.marmo);
    if(muro) B.quad([xb,yo,-prof-.07],[xa,yo,-prof-.07],[xa,yl,r*1.4],[xb,yl,r*1.4],P.coppi);
    else { B.quad([xb,yo,-prof/2],[xa,yo,-prof/2],[xa,yl,r*1.4],[xb,yl,r*1.4],P.coppi);
      B.fc=id2?id2+q+1:0; B.scatola(xb-xa,ht,t,(xa+xb)/2,a+hc,-prof,P.marmo).quad([xa,yo,-prof/2],[xb,yo,-prof/2],[xb,yl,-prof-r*1.4],[xa,yl,-prof-r*1.4],P.coppi); } }
  B.fc=0;
}
/* Il Circo Massimo (4 dicembre 2026, rifatto sulla voce Circus Maximus di Platner e Ashby, riletta: frasi in coda a src/testi/topografia-fonti.md, «Circhi, stadi, anfiteatri,
   uno per uno»). Prima: muro esterno pieno di travertino con due file di fornici dipinti, i dodici carceres dipinti sulla faccia esterna, gradinate su tutto il giro, anche
   davanti ai carceres. Ora: «The exterior had three stories with arches and engaged columns, like the Colosseum, but all covered with marble»: tre ordini di arcate aperte
   (campata(), come al Colosseo) con le semicolonne, di marmo, e l'ambulacro dietro; «The cavea was divided into three bands or zones of seats, separated by corridors»: tre fasce
   con due corridoi; a ovest i carceres, «twelve in number», con «the box of the magistrate» sopra il mezzo e «At each end of the carceres were towers and battlements suggesting
   a walled town» (oppidum). Misure (lunghezza 600-621 m, arena larga 75-87, spina 344, cavea larga 27) come prima. SCHEMA, detto nella scheda: l'altezza (25 m) e quella dei
   tre ordini, larghezza e numero delle arcate (passo di 6,6 m, come al Colosseo; sui telefoni 13,2 m e senza semicolonne), forma e altezza delle torri e del palco, la quota
   dei corridoi, le porte sulla faccia esterna dei carceres. Le aggiunte di Traiano sopra le strade sui due lati («the extreme width thus secured on the Palatine side was
   about 80 metres») e le botteghe sotto le arcate (l'incendio del 64 «broke out in the tabernae on the Palatine side») non sono disegnate. */
function circo(B,L,W,h,spina){                           // solo il Circo Massimo chiama circo()
  var pr=function(w){ return RM.stadio(L-(W-w),w,3,14); }, est=pr(W), cima=pr(W-1.3), pista=pr(W*.62);      // i rettilinei in tre tratti (prima 26: sono strisce diritte, e le circa venti strisce della facciata e della cavea costavano duemila triangoli)
  var asse=pista.map(function(p){ return [Math.max(-L/2+4,Math.min(L/2-W/2,p[0])),0]; });
  var XT=-L/2+2.66, XC=XT-.26, k, q;                                                       // XT: la fronte dei carceres e delle torri (il capo dell'arena); XC: dentro le torri
  function taglia(p){ return p.map(function(a){ return [Math.max(a[0],XC),a[1]]; }); }      // il profilo, usato aperto (senza la testata dei carceres), coi capi spinti dentro le torri; stesso numero di punti per tutti i profili
  function lungo(p,passo){ var Lt=[], tot=0, i; for(i=0;i<p.length-1;i++){ Lt.push(Math.hypot(p[i+1][0]-p[i][0],p[i+1][1]-p[i][1])); tot+=Lt[i]; }
    var n=Math.max(2,Math.round(tot/passo)), o=[], j=0, acc=0; for(i=0;i<=n;i++){ var s=tot*i/n; while(j<Lt.length-1 && acc+Lt[j]<s){ acc+=Lt[j]; j++; } var f=Math.min(1,(s-acc)/(Lt[j]||1)); o.push([p[j][0]+(p[j+1][0]-p[j][0])*f,p[j][1]+(p[j+1][1]-p[j][1])*f]); } return o; }
  var eF=taglia(est), amb=taglia(pr(W-1)), cim=taglia(cima), pis=taglia(pista), fac=taglia(pr(W+.14));
  var PIANI=[[0,.78,.56],[.78,1.56,.52],[1.56,2.34,.48]], yA=2.34, leggero=!!RM.piccolo, fit=lungo(eF,leggero?1.65:1.15);      // passo delle arcate di 11,5 m (schema: la fonte non lo dà; 6,6 m come al Colosseo costavano troppi triangoli); sui telefoni archi più radi, solo la fronte e niente cornici esterne (il tetto di triangoli del gradino «telefono»)
  /* la facciata: tre ordini di arcate aperte, di marmo, con l'ambulacro dietro; in cima una fascia piena fino alla terrazza */
  for(k=0;k<fit.length-1;k++){ if(fit[k][0]<XT-.05||fit[k+1][0]<XT-.05) continue;
    PIANI.forEach(function(o){ campata(B,fit[k],fit[k+1],o[0],o[1],leggero?.84:.62,o[2],.24,P.marmo,true,leggero?4:6,leggero); }); }      // giro 4c: 6 tratti sul PC (prima 4); più di 6 su un chilometro e mezzo di facciata costava troppi triangoli
  if(!leggero) fit.forEach(function(p,i){ if(i===0||i===fit.length-1||p[0]<XT) return; var a=fit[i-1], b=fit[i+1], ang=Math.atan2(-(b[1]-a[1]),b[0]-a[0]);      // le semicolonne fra gli archi
    PIANI.forEach(function(o){ var hh=o[1]-o[0]-.1; B.dentro(p[0],o[0],p[1],ang,function(B){ B.quad([-.045,0,.03],[.045,0,.03],[.045,hh,.03],[-.045,hh,.03],P.marmo); }); }); });      // una faccia sola, 3 cm davanti al muro: da lontano è la semicolonna, e costa la metà
  PIANI.forEach(function(o){ B.striscia(eF,o[1],amb,o[1],P.marmo,false); if(!leggero) B.striscia(fac,o[1]-.07,fac,o[1],P.marmo,false).striscia(eF,o[1]-.07,fac,o[1]-.07,P.marmo,false); });      // i piani dell'ambulacro e le cornici
  B.striscia(amb,0,amb,h,P.marmo,false).striscia(eF,yA,eF,h,P.marmo,false).striscia(eF,h,cim,h,P.travertino,false).striscia(cim,h,cim,h-.3,P.travertino,false);      // il muro di fondo dell'ambulacro, la fascia in cima, la terrazza
  /* la cavea: tre fasce di sedili divise da due corridoi (la quota dei corridoi è schema); la fascia bassa di marmo (Ovidio, letto da Platner: «faced with marble on the inside») */
  var y0=.45, y3=h-.3, wP=W*.62, wC=W-1.3, F=[[wP,y0],[wP+(wC-wP)*.33,0],[wP+(wC-wP)*.66,0]], pp, pc;
  function yy(w){ return y0+(y3-y0)*(w-wP)/(wC-wP); }
  pp=taglia(pr(F[1][0])); B.striscia(pis,y0,pp,yy(F[1][0]),P.marmo,false);
  pc=taglia(pr(F[1][0]+.25)); B.striscia(pp,yy(F[1][0]),pc,yy(F[1][0]),P.travertino,false).striscia(pc,yy(F[1][0]),pc,yy(F[1][0])+.12,P.travertino,false);
  pp=taglia(pr(F[2][0])); B.striscia(pc,yy(F[1][0])+.12,pp,yy(F[2][0]),P.tufo,false);
  pc=taglia(pr(F[2][0]+.25)); B.striscia(pp,yy(F[2][0]),pc,yy(F[2][0]),P.travertino,false).striscia(pc,yy(F[2][0]),pc,yy(F[2][0])+.12,P.travertino,false);
  B.striscia(pc,yy(F[2][0])+.12,cim,y3,P.tufo,false);
  B.striscia(pis,.45,pis,.12,P.travertino,false).striscia(pista,.12,asse,.12,P.arena);      // il podio attorno all'arena e la pista
  /* i carceres: dodici stalli verso l'arena, il palco del magistrato sopra il mezzo, le torri merlate ai due capi */
  var xc=(-L/2+XT)/2, dc=XT+L/2, hc=1.3, zt=(W/2+W*.31)/2, wt=W/2-W*.31;
  B.scatola(dc,hc,W*.62,xc,0,0,P.marmo).aperture(XT,W*.31-.25,XT,-W*.31+.25,12,.12,.78,.5);      // il corpo dei carceres e i dodici stalli, aperti verso l'arena
  for(q=0;q<17;q++) B.scatola(.14,.12,.14,XT-.07,hc,-W*.31+.25+q*(W*.62-.5)/16,P.marmo);      // i merli sulla fronte
  B.scatola(1,.55,1,XT-.5,hc,0,P.marmo).scatola(1.06,.06,1.06,XT-.5,hc+.55,0,P.marmo).vano(XT+.005,hc+.05,0,0,-1,.6,.42,true).colonne(XT-.06,-.45,XT-.06,.45,2,.5,.035,hc);      // il palco del magistrato
  [-1,1].forEach(function(s){ B.scatola(dc,2.9,wt,xc,0,s*zt,P.marmo).vano(XT+.005,1.6,s*zt,0,-1,.5,.6).vano(-L/2-.005,1.6,s*zt,0,1,.5,.6);      // le torri (oppida)
    for(q=0;q<4;q++){ B.scatola(.16,.16,.16,XT-.08,2.9,s*zt-wt/2+.12+q*(wt-.24)/3,P.marmo).scatola(.16,.16,.16,-L/2+.08,2.9,s*zt-wt/2+.12+q*(wt-.24)/3,P.marmo); } });
  [-.9,0,.9].forEach(function(z){ B.vano(-L/2-.005,0,z,0,1,z?.5:.8,z?.7:1); });      // le porte sulla faccia esterna (schema)
  if(spina){
    B.scatola(L*.56,.4,.8,-1,.12,0,P.travertino);      // la spina; l'obelisco di Augusto che stava nel mezzo (oggi in piazza del Popolo) è una voce a sé dal 27 novembre 2026 (obeliscoflaminio)
    [-1,1].forEach(function(s2){ B.colonne(-1+s2*L*.12-.4,0,-1+s2*L*.12+.4,0,2,.9,.05,.52).scatola(1,.08,.2,-1+s2*L*.12,1.42,0,P.marmo);      // i contagiri: Agrippa «placed on the spina seven dolphins», e le «ova, or sets of seven large eggs» (Platner e Ashby); la forma è schema
      var cx=-1+s2*L*.2, e1=RM.ellisse(.5,.5,10).map(function(p){ return [cx+p[0],p[1]]; }), e2=RM.ellisse(.45,.45,10).map(function(p){ return [cx+p[0],p[1]]; });
      B.striscia(e1,.52,e1,.64,P.marmo).striscia(e1,.64,e2,.64,P.marmo).striscia(e2,.64,e2,.56,P.marmo).cilindro(.45,.04,cx,.52,0,P.marmo,null,10); });
    for(k=0;k<7;k++) B.geo(new THREE.TorusGeometry(.032,.011,3,5,Math.PI).translate(-1+L*.12-.39+k*.13,1.5,0),P.bronzo);      // i sette delfini sulla sbarra a est (Smith, «Circus»: «two similar columns… sustaining seven dolphins»; Platner e Ashby: Agrippa «placed on the spina seven dolphins»): curvi come nel salto, circa 80 cm; forma, misura e materiale sono schema      // le vasche (29 novembre 2026): orlo e fondo di marmo; l'acqua è una voce a sé, vaschecirco, perché dal 537 sono asciutte
    [-1,1].forEach(function(s){ for(var k=0;k<3;k++) B.cono(.16,.8,-1+s*(L*.28+.6),.12,(k-1)*.36,P.oro,8); });      // le mete: «at each end the metae or goals, three cones of gilt bronze» (Platner e Ashby, da Cassiodoro, Variae III 51)
    /* Il pulvinar (4 dicembre 2026; l'utente: «Cosa è questa casa sul Circo Massimo?». Prima era una scatola di 40 x 16 m col tetto di coppi in piedi sul muro esterno, senza fonte).
       Fonti lette (in coda a src/testi/topografia-fonti.md, «Il pulvinar del Circo Massimo»): Augusto «pulvinar ad circum maximum … feci» (Res Gestae 19); «a sort of box on the Palatine
       side of the circus from which the imperial family could view the games» (Platner e Ashby, Circus Maximus); Claudio non doveva sedervi perché «expositus enim in fronte prima
       spectaculorum conspicietur» (Svetonio, Claudio 4): stava davanti, sopra il podio («generally upon the podium», Smith, Circus). La forma viene dal sesterzio di Traiano col Circo
       (RIC II 571, guardato su Wikimedia Commons): sopra la gradinata del lato lontano un edificio a colonne col frontone; che sia il pulvinar è una lettura nostra. Posto lungo il lato
       (40 m a ovest del centro, quello di prima), misure, quattro colonne e tetto di marmo sono uno schema, detto nella scheda. Sta dentro il profilo della gradinata, che sale da
       z -4,34 (quota 0,45) a z -6,35 (quota 2,2): il podio esce dalle prime file, la cella e il tetto affondano dietro nella gradinata e il colmo resta sotto la cima del muro esterno (2,5).
       4 dicembre 2026, sera: è un pezzo a sé (voci pulvinar e pulvinarrovina, più sotto), con la sua storia: prima seguiva lo stato del circo e nell'800 aveva ancora il tetto. */
  }
}
/* Il pulvinar, intero o in rovina (4 dicembre 2026, sera; nelle coordinate del Circo Massimo). Nessuna fonte letta dice quando cadde: nel modello resta in piedi, chiuso, dopo
   le ultime corse (550) e perde tetto, trabeazione, cella e due colonne su quattro verso il 600 (anno scelto, detto nella scheda del circo); i pezzi restano sul podio. */
function pulvinar(B,rotto){
  B.scatola(1.62,.6,1.7,-4,.3,-5.27,P.marmo);      // il podio, fra z -4,42 e -6,12, dalla quota 0,3 alla 0,9 (la gradinata lì sta fra 0,52 e 2,0)
  if(!rotto){
    B.scatola(1.5,1.1,1.33,-4,.85,-5.435,P.marmo);      // la cella, chiusa, fra z -4,77 e -6,10: la gradinata dentro resta coperta
    B.colonne(-4.66,-4.52,-3.34,-4.52,4,1.02,.065,.9);      // quattro colonne di 10 m verso la pista, sul podio
    B.scatola(1.62,.12,1.74,-4,1.9,-5.25,P.marmo).falde(1.74,.3,1.7,-4,2.02,-5.25,P.marmo,PI/2,P.marmo);      // la trabeazione; il tetto col frontone verso la pista, colmo a 2,32
    return; }
  B.colonne(-4.66,-4.52,-4.22,-4.52,2,1.02,.065,.9).scatola(.62,.12,.2,-4.44,1.92,-4.52,P.marmo);      // due colonne in piedi con un pezzo d'architrave
  B.cilindro(.065,.32,-3.78,.88,-4.52,P.marmo,.06,8);      // il moncone della terza
  B.geo(new THREE.CylinderGeometry(.065,.06,.95,8).rotateX(Math.PI/2).translate(-3.42,.96,-5.15),P.marmo);      // la quarta, a terra sul podio
  B.scatola(1.5,.42,.12,-4,.85,-6.04,P.marmo).scatola(.12,.28,1.1,-4.69,.85,-5.45,P.marmo);      // i resti della cella: il muro di fondo e un fianco, bassi
  B.scatola(.55,.12,.22,-3.95,.88,-5.7,P.marmo,.4).scatola(.4,.1,.3,-3.5,.87,-4.75,P.marmo,-.3);      // pezzi della trabeazione e del frontone sul podio, un poco affondati nelle macerie
}
function teatro(B,r,h,tre){                              // cavea a semicerchio verso +z, scena a -z; tre: un terzo ordine di arcate in facciata
  var est=RM.ellisse(r,r,22,0,PI), int=RM.ellisse(r*.9,r*.9,22,0,PI), orc=RM.ellisse(r*.3,r*.3,22,0,PI), cen=orc.map(function(){ return [0,0]; });
  B.striscia(est,0,est,h,P.travertino,false).striscia(est,h,int,h,P.travertino,false).striscia(int,h,orc,.3,P.tufo,false).striscia(orc,.3,cen,.3,P.marmo,false);
  B.fornici(est,.15,h*.3,.5,1,false).fornici(est,h*.44,h*.26,.45,1,false);
  if(tre) B.fornici(est,h*.76,h*.17,.4,1,false);
  B.scatola(r*2,h*1.05,r*.24,0,0,-r*.12,P.travertino).aperture(-r*.9,0,r*.9,0,9,.4,h*.5).scatola(r*1.4,.35,r*.3,0,0,r*.15,P.marmo);
  [0,1].forEach(function(l){ B.colonne(-r*.66,.07,r*.66,.07,10,h*.36,.05,.35+l*h*.4).scatola(r*1.36,.07,.16,0,.35+l*h*.4+h*.36,.07,P.marmo); });      // la fronte della scena: due ordini di colonne
  B.aperture(r*.9,-r*.24,-r*.9,-r*.24,9,.2,h*.42);                                                                                                   // gli archi sul retro della scena
}
/* I teatri, uno per uno (27 novembre 2026). L'utente: teatri e terme «mi convincono poco perché tutti uguali». Uscivano tutti da teatro(), qui sopra, con due numeri.
   Ora ognuno ha il suo disegno, dalle fonti lette (src/testi/topografia-fonti.md, «I teatri, uno per uno»): misure, orientamento, numero e tipo degli ordini, materiali, scena.
   Cavea a semicerchio verso +z, scena a -z, centro dell'orchestra all'origine. o.r raggio esterno; o.archi arcate sulla mezza facciata; o.ordini: [y0,y1,altezza dell'arco] per ogni
   ordine di arcate aperte, fatte con campata() come al Colosseo; o.attico [y0,y1]: muro pieno con lesene (Marcello); o.col colore della facciata, o.semi delle semicolonne;
   o.sedili colore delle gradinate; o.rorc raggio dell'orchestra; o.scena [lunghezza, profondità, altezza]; o.frons ordini di colonne della fronte della scena;
   o.aule [larghezza, profondità]: le aule absidate ai capi della scena (Marcello); o.tettoia: il tetto sporgente sopra il palco (Pompeo); o.porticato: colonne davanti al retro della scena.
   Altezze degli archi, numero dei sedili e delle colonne della scena sono uno schema dove la fonte non li dà: lo dicono le schede. */
function teatroVero(B,o){
  var r=o.r, n=o.archi, col=o.col||P.travertino, sem=o.semi||col, sed=o.sedili||P.tufo, H=o.ordini, top=o.attico?o.attico[1]:H[H.length-1][1], k;
  var e=RM.ellisse(r,r,n,0,PI), ri=r-.55, w=RM.ellisse(ri,ri,n,0,PI), passo=PI*r/n, ro=o.rorc||r*.25, hc=top-.12, NS=28;
  function an(q){ return RM.ellisse(q,q,NS,0,PI); }
  for(k=0;k<n;k++) H.forEach(function(q){ campata(B,e[k],e[k+1],q[0],q[1],passo*.58,q[2],.24,col); });                                  // la facciata: arcate aperte
  H.forEach(function(q,l){ var c=RM.ellisse(r+.07,r+.07,n,0,PI); B.striscia(c,q[1]-.09,c,q[1],P.marmo,false).striscia(e,q[1]-.09,c,q[1]-.09,P.marmo,false);      // cornice in cima a ogni ordine
    B.striscia(e,q[1],w,q[1],col,false);                                                                                                  // il piano dell'ambulacro, che si vede dagli archi
    var sc=Array.isArray(sem)?sem[l]:sem;
    e.forEach(function(p){ var ang=Math.atan2(p[0],p[1]), hh=q[1]-q[0]-.12;                                                               // semicolonne fra gli archi
      B.dentro(p[0]*1.004,q[0],p[1]*1.004,ang,function(B){ B.geo(new THREE.CylinderGeometry(.045,.05,hh,5,1,true,-Math.PI/2,Math.PI).translate(0,hh/2,0),sc); }); }); });
  if(o.attico){ var a0=o.attico[0], a1=o.attico[1];                                                                                       // l'attico: muro pieno, lesene, cornicione
    B.striscia(e,a0,e,a1,col,false).striscia(e,a1,w,a1,col,false);
    e.forEach(function(p,q){ if(q%2===0) B.scatola(.08,a1-a0-.06,.05,p[0]*1.004,a0,p[1]*1.004,col,Math.atan2(p[0],p[1])); });
    var c3=RM.ellisse(r+.08,r+.08,n,0,PI); B.striscia(c3,a1-.08,c3,a1,P.marmo,false); }
  B.striscia(w,0,w,top,col,false);                                                                                                        // il muro di fondo dell'ambulacro
  for(k=0;k<14;k++){ var ra=ro+(ri-ro)*k/14, rb=ro+(ri-ro)*(k+1)/14, ya=.3+(hc-.3)*k/14, yb=.3+(hc-.3)*(k+1)/14;                         // la cavea, a gradini
    B.striscia(an(ra),ya,an(ra),yb,sed,false).striscia(an(ra),yb,an(rb),yb,sed,false); }
  var pr=ro+(ri-ro)*.5, yp=.3+(hc-.3)*.5; B.striscia(an(pr),yp,an(pr),yp+.12,col,false);                                                  // il muretto fra la parte bassa e quella alta della cavea
  B.striscia(an(ro),.15,an(ro),.3,P.marmo,false).striscia(an(ro),.15,an(ro).map(function(){ return [0,0]; }),.15,P.marmo,false);           // l'orchestra
  [-1,1].forEach(function(s){ B.quad([s*ro,0,0],[s*r,0,0],[s*r,top,0],[s*ro,.4,0],col).quad([s*ro,.4,0],[s*r,top,0],[s*r,0,0],[s*ro,0,0],col); });      // le testate della cavea
  var S=o.scena, Ls=S[0], Sd=S[1], Sh=S[2], zf=-.6;
  B.scatola(Ls*.92,.15,.6,0,0,-.3,P.marmo);                                                                                               // il palco
  B.scatola(Ls,Sh,Sd,0,0,zf-Sd/2,col).scatola(Ls+.06,.1,Sd+.06,0,Sh,zf-Sd/2,P.marmo);                                                     // l'edificio della scena
  var nf=o.frons||2, hf=(Sh-.2)/nf, nc=o.nc||Math.max(6,Math.round(Ls/.75));
  for(k=0;k<nf;k++){ var yf=.15+k*hf; B.colonne(-Ls/2+.25,zf+.12,Ls/2-.25,zf+.12,nc,hf*.8,Math.min(.06,hf*.05),yf).scatola(Ls-.3,hf*.12,.18,0,yf+hf*.8,zf+.08,P.marmo); }      // la fronte: colonne su più ordini
  [-1,0,1].forEach(function(q){ B.vano(q*Ls*.22,.15,zf+.01,1,0,q?.4:.55,hf*.7,true); });                                                  // le tre porte della scena
  B.aperture(Ls/2-.3,zf-Sd,-Ls/2+.3,zf-Sd,Math.max(5,Math.round(Ls/1.2)),.15,Sh*.38);                                                     // il retro della scena
  if(o.porticato) B.colonne(-Ls/2+.3,zf-Sd-.35,Ls/2-.3,zf-Sd-.35,o.porticato,Sh*.42,.07,0).scatola(Ls*.55,.12,.45,0,Sh*.42,zf-Sd-.25,P.marmo);      // portico davanti al retro (Marcello: sei colonne sulla Forma Urbis)
  if(o.tettoia) B.quad([-Ls/2,Sh,zf],[Ls/2,Sh,zf],[Ls/2,Sh-.25,.05],[-Ls/2,Sh-.25,.05],P.coppi);                                          // il tetto sporgente sopra il palco
  if(o.aule) [-1,1].forEach(function(s){ var al=o.aule, xa=s*(Ls/2+al[0]/2);                                                              // le aule absidate ai capi della scena
    B.scatola(al[0],Sh*.75,al[1],xa,0,zf-al[1]/2,col).falde(al[1],.3,al[0]+.1,xa,Sh*.75,zf-al[1]/2,P.coppi,PI/2,col).cilindro(al[0]*.36,Sh*.6,xa,0,zf-al[1],col,null,10); });
}
/* L'anfiteatro Castrense (voci castrense e castrensemura): tutto di mattoni, tre piani. 9 dicembre 2026 (Sessorio, punto 1; fascicolo src/testi/dossier/sessorio.md, T0 e
   tabella unica): centro e asse dall'arco di mura che su OpenStreetMap ricalca la facciata sud (via 998191565, rilevamenti 110-248 gradi dal centro) e da tre piante; l'asse lungo
   va a 13 gradi dal nord (CAS.ry: la x locale guarda a nord-nord-est), l'arena è di circa 51 x 45 m. Dopo il 271 l'anello resta intero (decisione 2 della sessione principale):
   la metà sud, sull'arco delle mura, fa da bastione con le arcate tamponate; la metà nord, dentro le mura, resta con le arcate aperte */
var CAS={x:247.15, z:52.90, ry:1.344};      // centro e rotazione (90 - 13 gradi): con questi i vertici 86-90 delle mura del modello stanno sull'anello entro 1,5 m (prima 4,7-11,3 m dentro)
/* CAS_ROTTA (10 dicembre 2026, Sessorio, punto 8 b; fascicolo src/testi/dossier/sessorio.md, tabella unica, «Anfiteatro Castrense», e decisione 2): vero solo mentre si costruisce
   la geometria degli anni tardi (dal 600, in fondo al file, «Il Castrense dal 600»). La metà nord, dentro le mura, spogliata e più bassa: il primo ordine intero, del secondo
   restano i piloni e una parte degli archi, rotti a quote diverse (da 10,8 a 14,4 m: forma e quote S; più alti accanto alla metà sud), l'attico non c'è più; con la cima
   dell'anello se ne vanno le file alte della cavea, che ci stavano sopra (al loro posto una scarpata di terra: S); le file basse restano (nessuna fonte letta dice la cavea
   spogliata). La metà sud, nelle mura, resta com'è. CAS_HB: la cima di ogni campata negli anni tardi (2,05 dove l'anello è intero), per il verde (VERDE_VIA) */
var CAS_ROTTA=false, CAS_HB=null, CAS_DY=0;
function casCalo(k,d){ return .06+.36*Math.min(1,d/3)*semePal(k*1.7+.3,4.1); }      // quanto scende la cima della campata k, a d campate dalla metà sud: da 0,6 a 4,2 m
function castrense(B,murato){
  var n=40, MT=P.mattone, TAMP=RM.col(0x9c7f66), k, f, j, cR=Math.cos(CAS.ry), sR=Math.sin(CAS.ry);
  function anello(rx,rz){ return RM.ellisse(rx,rz,n,PI/n,PI/n+2*PI); }                                                                 // n+1 punti, chiuso; un'arcata a cavallo dell'asse lungo a +x: la porta nord («ingresso nord sull'asse maggiore», FOLD&R 125)
  function ell(s){ return anello(2.55+(4.43-2.55)*s,2.25+(3.9-2.25)*s); }
  function bastione(p,q){ var mx=(p[0]+q[0])/2, mz=(p[1]+q[1])/2, b=(Math.atan2(mx*cR+mz*sR,mx*sR-mz*cR)*180/PI+360)%360; return b>110&&b<248; }      // l'arcata sta sull'arco delle mura (rilevamento dal centro, in gradi dal nord)
  var e=anello(4.43,3.9), w=anello(3.9,3.37), PIA=[[0,.8,.6],[.8,1.5,.5]];
  var rot=murato&&CAS_ROTTA, NB=[], HB=[];      // NB: la campata della metà nord rotta (solo negli anni tardi); HB: la sua cima
  for(k=0;k<n;k++) NB.push(rot&&!bastione(e[k],e[k+1]));
  for(k=0;k<n;k++){ if(!NB[k]){ HB.push(2.05); continue; } var d=99; for(j=0;j<n;j++) if(!NB[j]) d=Math.min(d,Math.abs(j-k),n-Math.abs(j-k)); HB.push(1.5-casCalo(k,d)); }
  if(rot) CAS_HB=HB;
  function cap(p0,p1,p2,p3,col){ var ux=p1[0]-p0[0], uy=p1[1]-p0[1], uz=p1[2]-p0[2], vx=p2[0]-p0[0], vy=p2[1]-p0[1], vz=p2[2]-p0[2]; if(uz*vx-ux*vz>=0) B.quad(p0,p1,p2,p3,col); else B.quad(p3,p2,p1,p0,col); }      // un piano in cima, con la faccia verso l'alto
  function secondoRotto(k){ var a=e[k], b=e[k+1], hb=HB[k], dx=b[0]-a[0], dz=b[1]-a[1], L=Math.hypot(dx,dz), ux=dx/L, uz=dz/L, mx=(a[0]+b[0])/2, mz=(a[1]+b[1])/2, m=Math.hypot(mx,mz), nx=mx/m, nz=mz/m, sl=L/2-.15;
    function pt(q,y,dd){ return [a[0]+ux*q-nx*dd,y,a[1]+uz*q-nz*dd]; }
    if(hb>=1.34){ campata(B,a,b,.8,hb,.3,.5,.2,MT); cap(pt(0,hb,0),pt(L,hb,0),pt(L,hb-.12,.2),pt(0,hb-.12,.2),MT); return; }      // l'arco in piedi, la cima rotta sopra (inclinata di 31 gradi: sotto i 26 lo shader del tetto lasciato toglie i piani in cima ai muri)
    [[0,sl],[L-sl,L]].forEach(function(r){ B.quad(pt(r[0],.8,0),pt(r[1],.8,0),pt(r[1],hb,0),pt(r[0],hb,0),MT); cap(pt(r[0],hb,0),pt(r[1],hb,0),pt(r[1],hb-.12,.2),pt(r[0],hb-.12,.2),MT); });      // l'arco caduto: restano i due piloni
    B.quad(pt(sl,.8,0),pt(sl,.8,.2),pt(sl,hb,.2),pt(sl,hb,0),MT).quad(pt(L-sl,.8,.2),pt(L-sl,.8,0),pt(L-sl,hb,0),pt(L-sl,hb,.2),MT); }      // i fianchi dei piloni
  for(k=0;k<n;k++) PIA.forEach(function(q,l){ if(l===1&&NB[k]) secondoRotto(k); else campata(B,e[k],e[k+1],q[0],q[1],.3,q[2],.2,MT);
    var a=[e[k][0]*.985,e[k][1]*.985], b=[e[k+1][0]*.985,e[k+1][1]*.985];
    if(murato&&bastione(e[k],e[k+1])) B.quad([a[0],q[0],a[1]],[b[0],q[0],b[1]],[b[0],q[1]-.02,b[1]],[a[0],q[1]-.02,a[1]],TAMP);           // gli archi tamponati della metà sud
    else if(l===1) B.quad([a[0],q[0],a[1]],[b[0],q[0],b[1]],[b[0],q[0]+.12,b[1]],[a[0],q[0]+.12,a[1]],MT); });                            // i parapetti del secondo piano
  function tratto(P0,y0,P1,y1,col,salta){ for(var i=0;i<n;i++) if(!salta||!NB[i]) B.striscia([P0[i],P0[i+1]],y0,[P1[i],P1[i+1]],y1,col,false); }      // come B.striscia sull'anello, campata per campata (stesse facce, stesso ordine), senza quelle rotte se salta
  [.8,1.5,2.05].forEach(function(y){ var c=anello(4.48,3.95); tratto(c,y-.05,c,y,MT,y>1); tratto(e,y-.05,c,y-.05,MT,y>1); });      // le cornici
  tratto(e,1.5,e,2.05,MT,true); for(j=0;j<n;j+=2) if(!NB[j]) B.fornici([e[j],e[j+1]],1.62,.22,.3,1,false); tratto(e,2.05,w,2.05,MT,true);      // l'attico con le finestre
  e.slice(0,n).forEach(function(p,i){ var ang=Math.atan2(p[0],p[1]), hp=Math.min(HB[i],HB[(i+n-1)%n]);                                     // semicolonne e lesene, di mattoni; hp: la cima delle campate accanto
    PIA.forEach(function(q,l){ var hh=(l&&hp<2?hp:q[1])-q[0]-.06; B.dentro(p[0]*1.004,q[0],p[1]*1.004,ang,function(B){ B.geo(new THREE.CylinderGeometry(.04,.045,hh,5,1,true,-Math.PI/2,Math.PI).translate(0,hh/2,0),MT); }); });
    if(hp>2) B.scatola(.07,.5,.04,p[0]*1.006,1.52,p[1]*1.006,MT,ang); });
  for(j=0;j<n;j++) B.striscia([w[j],w[j+1]],0,[w[j],w[j+1]],NB[j]?HB[j]-.04:2.05,MT,false); tratto(e,.8,w,.8,MT,false); tratto(e,1.5,w,1.5,MT,true);      // l'ambulacro
  var wi=w.map(function(p){ return [p[0]*.975,p[1]*.975]; });
  for(j=0;j<n;j++) if(NB[j]) cap([w[j][0],HB[j]-.04,w[j][1]],[w[j+1][0],HB[j]-.04,w[j+1][1]],[wi[j+1][0],HB[j]-.12,wi[j+1][1]],[wi[j][0],HB[j]-.12,wi[j][1]],MT);      // la cima rotta del muro dell'ambulacro
  for(f=0;f<7;f++){ var s0=.74-f*.105, s1=s0-.105, E0=ell(s0), E1=ell(s1), yA=1.9-f*.23, yB=1.67-f*.23;      // la cavea (negli anni tardi, dalla parte nord, solo le file sotto la cima rotta)
    for(j=0;j<n;j++) if(!NB[j]||yA<=HB[j]-.06) B.striscia([E0[j],E0[j+1]],yA,[E0[j],E0[j+1]],yB,P.tufo,false);
    for(j=0;j<n;j++) if(!NB[j]||yA<=HB[j]-.06) B.striscia([E0[j],E0[j+1]],yB,[E1[j],E1[j+1]],yB,P.tufo,false); }
  for(j=0;j<n;j++) if(NB[j]){ var fk=0; while(1.9-fk*.23>HB[j]-.06) fk++; var Ek=ell(.74-fk*.105), yk=1.9-fk*.23;      // dove le file alte sono cadute, una scarpata di terra dalla cima del muro alla prima fila rimasta
    cap([wi[j][0],HB[j]-.12,wi[j][1]],[wi[j+1][0],HB[j]-.12,wi[j+1][1]],[Ek[j+1][0],yk,Ek[j+1][1]],[Ek[j][0],yk,Ek[j][1]],P.terra); }
  var ar=anello(2.55,2.25); B.striscia(ar,0,ar,.3,MT,false);                                                                               // il muro dell'arena: circa 51 x 45 m (Colini 1955, tabella unica)
  if(!murato) B.striscia(ar,.19,ar.map(function(){ return [0,0]; }),.19,P.arena,false);      // 9 dicembre 2026 (Sessorio, punto 1): da .165 a .19: con l'arena più grande e girata il suolo usciva fino a 16 cm nel quarto nord-est      // 5 dicembre 2026 (giro B): la sabbia della pista (P.arena, come nel Circo e nel Ludus Magnus: con P.sabbia lo shader la disegnava a lastre), 45 cm più alta: nella metà est il suolo usciva fino a 3 cm sopra (un piano fermo lì sospendeva il bastione murato dopo il 271)
}
/* Il circo Variano (6 dicembre 2026, giro B bis; fonti in coda a src/testi/topografia-fonti.md, «Giro B bis: il Sessorio e il circo Variano»). Il pannello della Soprintendenza
   sul posto (fotografato su Wikimedia Commons, «Esquilino - mura aureliane verso v le Castrense - Circo Variano dida P1010963.JPG», Lalupa, CC BY-SA 3.0): «un enorme ippodromo
   in opera laterizia, collegato direttamente con la residenza imperiale … da un lungo corridoio carrabile»; «forma molto allungata con un lato breve curvilineo e l'altro
   rettilineo, in cui erano collocate le cabine di partenza dei carri (carceres)»; «pista di terra battuta», la spina, le gradinate, il pulvinar; «sono visibili i vani
   quadrangolari che sostenevano la cavea e alcune scale in travertino»; Elagabalo «arretrando le cabine di partenza, che furono dotate di due torri alle estremità»; le mura
   «attraversarono il circo»; nel IV secolo «gli ambienti del circo furono adibiti a locali di servizio». Lunghezza 565 m e larghezza 125 (it/en.wikipedia), circa 620 e la pista
   133 m prima di Elagabalo (pannello). Posto: i resti di OpenStreetMap (way 261041472, una fila lunga 91 m presso Santa Croce: il lato sud, «lato destro» nella pianta del
   pannello) danno l'asse; Lanciani, Forma Urbis tav. 32, mette il «locus circi» fuori le mura fra l'acquedotto e quella fila. SCHEMA, detto in scheda: altezze (facciata 8,5 m),
   passo delle arcate (7,5 m), profondità della cavea (10 m) e numero dei gradoni, forma delle torri e dei carceres (dodici, come al Circo Massimo), mete, posto del pulvinar.
   Coordinate: x lungo l'asse dai carceres (-L/2, a ovest) alla curva (+L/2, a est), z verso sud. parte: 0 tutto (fino al 271), 1 dentro le mura, 2 fuori dalle mura. */
/* 10 dicembre 2026 (Sessorio, punto 6; fascicolo src/testi/dossier/sessorio.md, tabella unica, righe «Circo Variano», e decisione 8): lunghezza da 565 a 547 m, la fase di
   Elagabalo (Paterna 1996, p. 842: «circa 547 m» dai carceres con le due torri; prima, nella fase di Caracalla, oltre 620 m: FOLD&R 124, pp. 5-6). I carceres restano dove
   erano (VAR_XC), la fine della curva viene 18 m più a ovest (VAR_XF, prima 28,25). La spina (Paterna, p. 839: larga circa 10 m, a 54 m dal lato sinistro e 68 dal destro, il
   destro lungo l'acquedotto, cioè il nord) sta più vicina al lato sud: sulla pista del modello (105 m, più stretta delle piante: riserva 861) con la stessa proporzione 54:68
   restano 42 m a sud e 53 a nord, cioè il mezzo della spina 5,45 m a sud dell'asse (VAR_SZ). La larghezza NON cambia (decisione 8, riserva 861). */
var VAR_XC=-28.25, VAR_XF=26.45, VAR_L=VAR_XF-VAR_XC, VAR_W=12.5, VAR_WP=10.5, VAR_H=.85, VAR_TAGLIO=[-19.0,-17.65], VAR_ALZ=RM.col(0x8e765c);      // VAR_ALZ: le alzate dei gradoni, in ombra      // VAR_TAGLIO: dove le mura del 271 tagliano il circo (asse locale), coi monconi ai due lati
var VAR_SW=1.0, VAR_SZ=(VAR_WP/2-VAR_SW/2)-(VAR_WP-VAR_SW)*54/122;      // la spina larga 10 m (zoccolo) e il suo mezzo verso sud: 5,25 - 0,5 - 4,205 = 0,545 unità
function profVariano(w,xa,xb){      // il profilo del circo largo w, dai carceres (xa) fino a xb: una o due linee (lato sud verso est, curva, lato nord verso ovest)
  var R=w/2, x1=VAR_XF-VAR_W/2, o=[], i, n=10, NC=16;
  var sA=xa, sB=Math.min(xb,x1), sud=[], nord=[], curva=[];
  for(i=0;i<=n;i++) sud.push([sA+(sB-sA)*i/n,R]);
  if(xb>x1){ for(i=1;i<NC;i++){ var t=Math.PI/2-Math.PI*i/NC; curva.push([x1+R*Math.cos(t),R*Math.sin(t)]); } }
  for(i=0;i<=n;i++) nord.push([sB+(sA-sB)*i/n,-R]);
  if(xb>x1) return [sud.concat(curva,nord)];
  return [sud,nord];
}
function circoVariano(B,parte){
  var L=VAR_L, W=VAR_W, WP=VAR_WP, h=VAR_H, XT=VAR_XC, xa=XT, xb=L, leggero=!!RM.piccolo, MT=P.mattone, TR=P.travertino, ALZ=VAR_ALZ, k;
  if(parte===1) xb=VAR_TAGLIO[0]; if(parte===2) xa=VAR_TAGLIO[1];
  var cR=Math.cos(VARIANO.ry), sR=Math.sin(VARIANO.ry), B0=piede(VARIANO.x,VARIANO.z,4)-.05;      // la base del circo (luogo), per il piede del muro
  function gl(p){ return hS(VARIANO.x+p[0]*cR+p[1]*sR, VARIANO.z-p[0]*sR+p[1]*cR)-B0; }
  var E=profVariano(W,xa,xb), AMB=profVariano(W-.9,xa,xb), CIMA=profVariano(W-.08,xa,xb), PIS=profVariano(WP,xa,xb), PI2=profVariano(WP-.25,xa,xb);
  function ricampiona(p,passo){ var Lt=[], tot=0, i; for(i=0;i<p.length-1;i++){ Lt.push(Math.hypot(p[i+1][0]-p[i][0],p[i+1][1]-p[i][1])); tot+=Lt[i]; }
    var m=Math.max(1,Math.round(tot/passo)), o=[], j=0, acc=0; for(i=0;i<=m;i++){ var s=tot*i/m; while(j<Lt.length-1&&acc+Lt[j]<s){ acc+=Lt[j]; j++; } var f=Math.min(1,(s-acc)/(Lt[j]||1)); o.push([p[j][0]+(p[j+1][0]-p[j][0])*f,p[j][1]+(p[j+1][1]-p[j][1])*f]); } return o; }
  E.forEach(function(e,q){ var amb=AMB[q], cim=CIMA[q], pis=PIS[q], pi2=PI2[q];
    /* la facciata: un ordine di arcate aperte sui vani che reggono la cavea (il pannello: «vani quadrangolari»), il muro pieno sopra e una cornice; dietro, il fondo dei vani */
    var f=ricampiona(e,leggero?1.5:.75);
    for(k=0;k<f.length-1;k++) campata(B,f[k],f[k+1],0,.62,leggero?.5:.38,.5,.22,MT,true,leggero?3:6,leggero);
    B.striscia(e,.62,e,h,MT,false).striscia(amb,0,amb,.625,MT,false).striscia(e,.625,amb,.625,MT,false);      // sopra gli archi, il fondo dei vani, il loro soffitto (5 cm sopra la cima degli archi)
    for(k=0;k<e.length-1;k++){ var g0=Math.min(0,gl(e[k])-.04), g1=Math.min(0,gl(e[k+1])-.04); if(g0<0||g1<0) B.quad([e[k][0],g0,e[k][1]],[e[k+1][0],g1,e[k+1][1]],[e[k+1][0],0,e[k+1][1]],[e[k][0],0,e[k][1]],MT); }      // il piede del muro dove il terreno scende sotto la base (fino a 45 cm)
    if(!leggero){ var c=e.map(function(p){ return [p[0],p[1]*(1+.06/Math.max(.1,Math.abs(p[1])))]; }); B.striscia(c,h-.05,c,h,TR,false).striscia(e,h-.05,c,h-.05,TR,false); }      // la cornice di travertino in cima
    B.striscia(e,h,cim,h,TR,false);
    /* la cavea: quattro gradoni larghi (da lontano un piano inclinato, da vicino le file), il podio di travertino attorno alla pista, la pista di terra battuta */
    var G=leggero?4:6, yP=.32, ww=function(t){ return WP+(W-.08-WP)*t; };      // giro B bis: alzate scure e pedate chiare, perché le file si leggano anche da 250 m (prima tutto chiaro: da lontano un piano bianco)
    for(k=0;k<G;k++){ var pa=profVariano(ww(k/G),xa,xb)[q], pb=profVariano(ww((k+1)/G),xa,xb)[q], ya=yP+(h-yP)*k/G, yb=yP+(h-yP)*(k+1)/G;
      B.striscia(pa,ya,pa,yb,ALZ,false).striscia(pa,yb,pb,yb,P.tufo,false); }
    B.striscia(pis,.08,pis,yP,TR,false).striscia(pi2,.08,pis,.08,TR,false);
    var asse=pi2.map(function(p){ return [Math.max(xa+.01,Math.min(VAR_XF-W/2,p[0])),0]; });
    B.striscia(pi2,.08,asse,.08,parte?P.prato:P.terra,false); });      // dal 271, senza più corse, la pista diventa prato, dentro e fuori dalle mura (scelta)
  /* le testate dove la cavea finisce: ai carceres e, dopo il 271, ai due lati delle mura */
  function testata(x,verso){ [-1,1].forEach(function(s){ B.quad([x,0,s*WP/2],[x,0,s*W/2],[x,h,s*W/2],[x,.32,s*WP/2],MT).quad([x,.32,s*WP/2],[x,h,s*W/2],[x,0,s*W/2],[x,0,s*WP/2],MT); }); }
  if(parte!==2) testata(XT,-1); if(parte===1) testata(xb,1); if(parte===2) testata(xa,-1);
  if(parte!==1){      /* la spina col suo zoccolo e le mete (tre coni per capo, come al Circo Massimo: schema), fuori dalle mura; l'obelisco di Antinoo è una voce a sé (obeliscoantinoo) */
    B.scatola(31,.29,VAR_SW-.15,-1,.09,VAR_SZ,TR).scatola(31.3,.04,VAR_SW,-1,.075,VAR_SZ,TR);      // il corpo e lo zoccolo con i fondi a quote diverse (non due facce sullo stesso piano)      // 10 dicembre 2026 (punto 6): larga 10 m (prima 7) e 5,45 m verso sud; lunghezza e posto lungo l'asse restano schema
    [-1,1].forEach(function(s){ for(k=0;k<3;k++) B.cono(.13,.6,-1+s*15.9,.08,VAR_SZ+(k-1)*.28,TR,8); });
    /* il pulvinar (il pannello: «all'imperatore era riservato un palco speciale»), sul lato sud di fronte a dove finisce la porticus che viene dal palazzo (punto e forma: schema).
       10 dicembre 2026 (punto 6, riserva 877): prima a x 4,45, «dove arrivava il corridoio» a schema; la porticus ora si ferma all'ultimo tratto visto (278,8; 61,2), che nel
       riferimento del circo sta a x -5,455 e 21,6 m a sud del lato sud: il palco va lì di fronte. Nessuna fonte letta dà il posto del palco */
    var xp=-5.455, zp=(WP+W)/4+.1;
    B.scatola(1.5,.5,1.0,xp,.32,zp,P.marmo).colonne(xp-.62,WP/2+.08,xp+.62,WP/2+.08,4,.55,.045,.82).scatola(1.62,.08,1.12,xp,1.37,zp,P.marmo).falde(1.12,.22,1.66,xp,1.45,zp,P.coppi,Math.PI/2,P.marmo);
    B.vano(xp,.84,W/2+.005,1,0,.4,.5);
  }
  if(parte!==2){      /* i carceres: il corpo verso il palazzo, dodici stalli aperti sulla pista e la porta di mezzo, le due torri di Elagabalo ai capi; dietro, la porta verso il parco */
    var dc=1.4, xc=XT-dc/2, zt=W/2-.65, hc=.8;
    var zl=(W-2.6)/2, zg=.42, lg=(zl-zg);      // la porta di mezzo passa da parte a parte (nei circhi la «porta pompae» al centro dei carceres: Smith, «Circus»): due corpi e l'architrave
    B.scatola(dc,hc,lg,xc,0,zg+lg/2,MT).scatola(dc,hc,lg,xc,0,-zg-lg/2,MT).scatola(dc,hc-.7,zg*2,xc,.7,0,MT).scatola(dc+.1,.06,W-2.5,xc,hc,0,P.tufo);
    if(!leggero){ campata(B,[XT,-.6],[XT,.6],0,.62,.85,.55,.2,MT,true,10); }
    B.aperture(XT+.005,-WP/2+.35,XT+.005,-.75,6,.02,.5,.48).aperture(XT+.005,.75,XT+.005,WP/2-.35,6,.02,.5,.48);      // i dodici stalli, aperti verso la pista
    // la porta verso il parco e il palazzo è la stessa porta di mezzo, aperta (giro B bis: il viale del parco arriva qui)
    [-1,1].forEach(function(s){ B.scatola(1.3,1.6,1.3,XT-.65,0,s*zt,MT).scatola(1.4,.07,1.4,XT-.65,1.6,s*zt,TR);
      for(k=0;k<4;k++){ var t=-.55+k*.367; B.scatola(.16,.16,.16,XT-.65+t,1.67,s*zt+s*.6,MT).scatola(.16,.16,.16,XT-.65-.6,1.67,s*zt+t,MT); }
      B.vano(XT+.005,.9,s*zt,0,-1,.3,.45).vano(XT-1.3-.005,.9,s*zt,0,1,.3,.45); });
  }
}
/* un arco murato su una parete parallela a x (in z = zw; q: +1 la parete guarda verso +z, -1 verso -z), largo w e alto h dal piede: il riempimento di mattone più scuro,
   8 cm davanti alla parete (dietro non c'è un vano: la parete è piena), la ghiera di mattoni più chiara che sporge di 20 cm, e i due piedritti. Giro B bis (Santa Croce dal 330) */
var MURATO_R=RM.col(0x9a785c), MURATO_G=RM.col(0xc39b76);
function archiMurati(B,cx,zw,q,h,w){
  var a=w/2, hr=h-a, g=.075, N=8, k, o0=q*.008, o1=q*.02;
  function p(s,y,o){ return [cx+s,y,zw+o]; }
  B.quad(p(-a,.02,o0),p(a,.02,o0),p(a,hr,o0),p(-a,hr,o0),MURATO_R);
  for(k=0;k<N;k++){ var a0=Math.PI*k/N, a1=Math.PI*(k+1)/N;
    B.tri(p(0,hr,o0),p(a*Math.cos(a0),hr+a*Math.sin(a0),o0),p(a*Math.cos(a1),hr+a*Math.sin(a1),o0),MURATO_R);
    B.quad(p(a*Math.cos(a0),hr+a*Math.sin(a0),o1),p((a+g)*Math.cos(a0),hr+(a+g)*Math.sin(a0),o1),p((a+g)*Math.cos(a1),hr+(a+g)*Math.sin(a1),o1),p(a*Math.cos(a1),hr+a*Math.sin(a1),o1),MURATO_G); }
  [-1,1].forEach(function(s){ B.quad(p(s*a,.02,o1),p(s*(a+g*.6),.02,o1),p(s*(a+g*.6),hr,o1),p(s*a,hr,o1),MURATO_G); });
}
/* La porticus triumphi del palazzo Sessoriano col suo capo circolare (10 dicembre 2026, Sessorio, punto 4; fascicolo src/testi/dossier/sessorio.md, tabella unica, righe
   «Porticus triumphi», e decisioni 3 e 4; FOLD&R 124, pp. 2 e 7-12, figg. 1 e 14, guardate). Fino al 10 dicembre 2026 qui c'era un «corridoio» a schema largo 8 m dall'angolo
   sud-est dell'aula fino al pulvinar del circo (COR_A, COR_B). Ora: un edificio lungo e coperto, largo circa 14 m DENTRO e alto 16 («probabilmente coperto a tetto»: due falde;
   FOLD&R 124 p. 9, da Colini), SENZA muro di mezzo (non trovato: non si costruisce). Il muro NORD sta sul prolungamento del muro SSO dell'aula di Santa Croce, nel riferimento
   dell'aula (u verso l'abside, v verso SSO; sessW): dentro da v 1,238 (la faccia di fuori dell'aula) a 2,638, asse a 19,38 m dall'asse dell'aula; lungo l'aula il muro nord è
   l'aula stessa (le sue cinque arcate danno nella porticus: FOLD&R 124 p. 12; nessun muro doppio). Muri spessi 1 m (S: le piante danno 15,5-16 m fra le linee dei muri).
   Capo ovest: un edificio CIRCOLARE di 30 m di diametro fuori, muro di 1,80 m (L), alto come la porticus (C: «almeno 16 m quanto il grande corridoio»), al centro
   (248,996; 47,211), tangente all'anfiteatro Castrense (decisione 3: (248,97; 47,29), che col cerchio di 30 m entrava 0,28 m nell'anello e 0,78 nella cornice, che
   sporge 50 cm; qui 0,83 m più in fuori, a 5 cm dalla cornice e 55 cm dal muro: posto entro una decina di metri); fuori nicchie alternate rettangolari e curve da 1,25 m sopra il piede (la curva
   larga 2,50 m: L; altezze S), una porta a nord-ovest verso la piazza (L; larghezza e altezza S), il tetto a cono basso (S: la copertura non è letta). Fine est all'ultimo tratto
   visto, (278,8; 61,2), circa 160 m oltre le mura (decisione 4): lì un muro di testa (S). Quote: muri dal suolo (RM.hSuolo) fino a 16 m sopra il piano della porticus, che è
   quello dell'aula (FOLD&R 124: soglie dell'atrio e piano del corridoio alla stessa quota) o il suolo lungo l'asse dove questo sale: dove il suolo scende (verso il Castrense)
   i muri sono più alti, fino a 18 m. Porte, finestre e nicchie lungo i muri: a intervalli non regolari (L), posti e misure S. parte: 'dentro' (dal capo alle mura), 'fuori' (dalle
   mura alla fine, dopo il 271), 'tutta' (dalle mura alla fine senza il vuoto delle mura, fino al 271). X, Z, GY: il punto e la quota della voce */
var POR={cx:248.996, cz:47.211, vN0:1.138, vN1:1.238, vS0:2.638, vS1:2.738, vA:1.938, uE:28.831, R:1.5, r:1.32, H:1.6, F:.2, g:.44};      // u, v nel riferimento dell'aula; uE: la fine est (278,8; 61,2)
function porMura(v){ return 10.96-(v-1.938)*1.4; }      // dove le mura del 271 tagliano la linea v (misurato sulla linea delle mura del modello: u 12,08 a v 1,138, 9,84 a v 2,738)
/* POR_ROTTA (10 dicembre 2026, Sessorio, punto 8 a): vero solo mentre si costruisce la geometria della porticus spogliata (dal 750, in fondo al file, «La porticus senza tetto»):
   niente tetto né cono, i muri e l'anello del capo in piedi per intero ma con la cima rotta, più bassa di 0-2,2 m a tratti di 5 m (forma S: nessuna fonte la descrive; il
   massimo resta sopra le finestre, nessuna breccia fino a terra), e una cima di muratura inclinata di circa 30 gradi (sotto i 26 gradi lo shader del tetto lasciato la toglie) */
var POR_ROTTA=false;
function porCalo(u,v){ var f=semePal(u*3.7+v*1.3,v*5.1+u*.7); return .22*Math.pow(f,1.6); }      // quanto la cima è rotta in un punto (u del tratto, v della faccia): da 0 a 2,2 m, più spesso poco
function porticusSess(B,X,Z,GY,parte){
  var c=Math.cos(SESS_AR), s=Math.sin(SESS_AR), MT=P.mattone, Ya=RM.hGrezza(253.3,47.6)-.1, piccolo=!!RM.piccolo;      // Ya: il piano dell'aula di Santa Croce (la quota della sua voce)
  var CX=(POR.cx-253.3)*c-(POR.cz-47.6)*s, CV=(POR.cx-253.3)*s+(POR.cz-47.6)*c;      // il centro del capo circolare nel riferimento dell'aula (u -4,085; v 1,437)
  function W(u,v){ return [253.3+u*c+v*s, 47.6-u*s+v*c]; }
  function g(u,v){ var p=W(u,v); return hS(p[0],p[1])-GY; }      // il suolo, in quota della voce
  function piano(u){ var a=0, k; for(k=-1;k<=1;k++){ var p=W(u+k,POR.vA); a+=hS(p[0],p[1]); } var q=Math.max(Ya,a/3), y=Ya-POR.F*(POR.vN1-POR.vN0+.03)/(POR.vA-POR.vN0+.03), t=Math.min(1,Math.max(0,(Math.abs(u)-AULA_L/2-.3)/2));
    return y+(q-y)*t-GY; }      // il piano della porticus: il suolo lungo l'asse (media su 20 m) dove sale sopra il piano dell'aula; lungo l'aula più basso, perché la falda tocchi la faccia dell'aula a 16 m, sotto il davanzale delle finestre (16,2), con un raccordo di 20 m
  function cima(u){ return piano(u)+POR.H; }
  function uCapo(v,rr){ var d=v-CV; return CX+Math.sqrt(Math.max(0,rr*rr-d*d)); }      // dove la linea v esce dal cerchio di raggio rr, verso est
  var lo=parte==='dentro', aMura=function(v){ return porMura(v)-POR.g; }, bMura=function(v){ return porMura(v)+POR.g; };
  function capi(v,capoOvest){ return lo?[capoOvest,aMura(v)]:[parte==='tutta'?aMura(v):bMura(v),POR.uE]; }
  B.dentro(253.3-X,0,47.6-Z,SESS_AR,function(B){
    /* un muro fra v0 e v1, da ua a ub: le due facce col piede sul suolo, la cima a 16 m sul piano; fori: [u, quota sul piano, largo, alto, quadro, faccia(+1 sud, -1 nord)] */
    function muro(v0,v1,ua,ub,fori,capoA,capoB){ var n=Math.max(1,Math.ceil((ub-ua)/.5)), k, rt=POR_ROTTA, iz=v0<POR.vA?1:0;      // rt: la cima rotta (POR_ROTTA); iz: la faccia che scende, quella verso dentro la porticus
      function cr(u){ return cima(u)-(rt?porCalo(u,v0):0); }      // la cima, rotta negli anni della rovina
      for(k=0;k<n;k++){ var u0=ua+(ub-ua)*k/n, u1=ua+(ub-ua)*(k+1)/n, t0=cr(u0), t1=cr(u1), d=rt?.06:0;      // d: la cima rotta scende di 60 cm verso dentro
        var a0=t0-(iz?d:0), a1=t1-(iz?d:0), b0=t0-(iz?0:d), b1=t1-(iz?0:d);      // a: la faccia in v1, b: quella in v0
        B.quad([u0,g(u0,v1)-.03,v1],[u1,g(u1,v1)-.03,v1],[u1,a1,v1],[u0,a0,v1],MT).quad([u1,g(u1,v0)-.03,v0],[u0,g(u0,v0)-.03,v0],[u0,b0,v0],[u1,b1,v0],MT);
        if(rt) B.quad([u0,a0,v1],[u1,a1,v1],[u1,b1,v0],[u0,b0,v0],MT); }      // la cima di muratura, inclinata
      [[ua,capoA],[ub,capoB]].forEach(function(q,i){ if(!q[1]) return; var u=q[0], t=cr(u), sg=i?1:-1, d=rt?.06:0, ta=t-(iz?d:0), tb=t-(iz?0:d); B.quad([u,g(u,v0)-.03,sg>0?v1:v0],[u,g(u,v1)-.03,sg>0?v0:v1],[u,sg>0?tb:ta,sg>0?v0:v1],[u,sg>0?ta:tb,sg>0?v1:v0],MT); });      // la testa del muro
      fori.forEach(function(f){ if(f[0]<ua+.2||f[0]>ub-.2) return; var vv=f[5]>0?v1+.006:v0-.006; B.vano(f[0],(f[1]<.5?g(f[0],vv):Math.max(piano(f[0]),g(f[0],vv)))+f[1],vv,f[5]>0?1:-1,0,f[2],f[3],f[4]); }); }      // porte e nicchie dal suolo, finestre dal piano
    /* il tetto a due falde fra le gronde (30 cm fuori dai muri) e il colmo sull'asse, alto 2 m (S); capi obliqui: [nord, colmo, sud] per l'inizio e la fine */
    function tetto(A,Bf,timpA,timpB){ var vn=POR.vN0-.03, vs=POR.vS1+.03, n=Math.max(1,Math.ceil((Bf[1]-A[1])/.5)), k;
      function pt(i,t){ return A[i]+(Bf[i]-A[i])*t; }
      for(k=0;k<n;k++){ var a=k/n, b=(k+1)/n, n0=pt(0,a), n1=pt(0,b), r0=pt(1,a), r1=pt(1,b), s0=pt(2,a), s1=pt(2,b);
        B.quad([n0,cima(n0),vn],[r0,cima(r0)+POR.F,POR.vA],[r1,cima(r1)+POR.F,POR.vA],[n1,cima(n1),vn],P.coppi).quad([s0,cima(s0),vs],[s1,cima(s1),vs],[r1,cima(r1)+POR.F,POR.vA],[r0,cima(r0)+POR.F,POR.vA],P.coppi); }
      [[A,timpA],[Bf,timpB]].forEach(function(q){ if(!q[1]) return; var T=q[0]; B.tri([T[0],cima(T[0]),vn],[T[2],cima(T[2]),vs],[T[1],cima(T[1])+POR.F,POR.vA],MT); }); }      // i timpani
    function gobba(u){ var a=g(u,POR.vN1), b=g(u,POR.vS0), j, m=0; for(j=1;j<4;j++){ var t=j/4; m=Math.max(m,g(u,POR.vN1+(POR.vS0-POR.vN1)*t)-(a+(b-a)*t)); } return m; }      // quanto il suolo sale sopra la retta fra i due muri
    function pavimento(ua,ub){ var n=Math.max(1,Math.ceil((ub-ua)/.5)), k, j, V4=[POR.vN1,POR.vN1+.35,POR.vA,POR.vS0-.35,POR.vS0], V1=[POR.vN1,POR.vS0]; for(k=0;k<n;k++){ var u0=ua+(ub-ua)*k/n, u1=ua+(ub-ua)*(k+1)/n, V=Math.max(gobba(u0),gobba(u1))>.008?V4:V1;
      for(j=0;j<V.length-1;j++) B.quad([u0,g(u0,V[j])+.02,V[j]],[u0,g(u0,V[j+1])+.02,V[j+1]],[u1,g(u1,V[j+1])+.02,V[j+1]],[u1,g(u1,V[j])+.02,V[j]],P.terra); } }      // il fondo di terra battuta, 20 cm sopra il suolo (carrabile: S), in quattro strisce dove di traverso il suolo sale più di 8 cm sopra la retta fra i due muri, altrove una sola (il collaudo, facce.monumenti, trovava 3 punti a meno di 3 cm dal suolo presso il capo)
    /* porte, finestre e nicchie (S): finestre ad arco alte sul muro, porte al piede, nicchie fuori a tratti; intervalli non regolari, presi da un generatore fisso */
    var rn=RM.casuale(4471), FS=[], FN=[], u=-2.2;
    while(u<POR.uE-.6){ u+=.9+rn()*1.5; FS.push([u,1.0,.2,.34,false,1]); if(rn()<.5) FN.push([u+rn()*.4,1.0,.2,.34,false,-1]); }
    [[-1.2,1],[3.8,1],[7.6,-1],[15.4,1],[19.6,-1],[24.8,1]].forEach(function(d){ (d[1]>0?FS:FN).push([d[0],0,.3,.45,false,d[1]]); });      // porte (verso l'anfiteatro e il circo: FOLD&R 124 p. 11, «accesso all'anfiteatro e forse al circo»)
    if(!piccolo) [[4.6,7.0],[16.2,19.0]].forEach(function(t){ for(var w=t[0];w<t[1];w+=.7) FS.push([w,.12,.22,.4,false,1]); });      // nicchie sul muro sud, in due tratti
    var cN=capi(POR.vN0,uCapo(POR.vN0,POR.R)-.06), cS=capi(POR.vS1,uCapo(POR.vS1,POR.R)-.06);
    if(lo){
      muro(POR.vN0,POR.vN1,cN[0],-AULA_L/2,FN,false,false);      // il muro nord fra il capo e l'aula
      muro(POR.vN0,POR.vN1,AULA_L/2,cN[1],FN,false,true);      // e dopo l'aula, fino alle mura
      muro(POR.vS0,POR.vS1,cS[0],cS[1],FS,false,true);
      pavimento(uCapo(POR.vA,POR.r),porMura(POR.vA)-POR.g);
      var u0=uCapo(POR.vS1+.03,POR.R); if(!POR_ROTTA) tetto([u0,u0,u0],[aMura(POR.vN0-.03),aMura(POR.vA),aMura(POR.vS1+.03)],false,true);      // verso il capo il tetto entra sotto il cono, senza timpano (il timpano obliquo restava nell'aria negli anni senza tetti)
      /* il capo circolare: muro ad anello (aperto dove entra la porticus), nicchie, porta, tetto a cono */
      var a0=Math.atan2(POR.vS0-CV,uCapo(POR.vS0,POR.R)-CX), a1=Math.atan2(POR.vN1-CV,uCapo(POR.vN1,POR.R)-CX)+2*Math.PI, NA=piccolo?20:30, k, tc=cima(CX), E=[], I=[], TE=[], TI=[];
      for(k=0;k<=NA;k++){ var a=a0+(a1-a0)*k/NA, cc=POR_ROTTA?porCalo(a*1.7,9.3):0; E.push([CX+POR.R*Math.cos(a),CV+POR.R*Math.sin(a)]); I.push([CX+POR.r*Math.cos(a),CV+POR.r*Math.sin(a)]); TE.push(tc-cc); TI.push(tc-cc-(POR_ROTTA?.1:0)); }      // TE, TI: la cima fuori e dentro (rotta e inclinata verso dentro dal 750, POR_ROTTA)
      for(k=0;k<NA;k++){ var e0=E[k], e1=E[k+1], i0=I[k], i1=I[k+1];
        B.quad([e1[0],g(e1[0],e1[1])-.03,e1[1]],[e0[0],g(e0[0],e0[1])-.03,e0[1]],[e0[0],TE[k],e0[1]],[e1[0],TE[k+1],e1[1]],MT).quad([i0[0],g(i0[0],i0[1])-.03,i0[1]],[i1[0],g(i1[0],i1[1])-.03,i1[1]],[i1[0],TI[k+1],i1[1]],[i0[0],TI[k],i0[1]],MT).quad([e0[0],TE[k],e0[1]],[i0[0],TI[k],i0[1]],[i1[0],TI[k+1],i1[1]],[e1[0],TE[k+1],e1[1]],MT); }
      [0,NA].forEach(function(k){ B.quad([E[k][0],g(E[k][0],E[k][1])-.03,E[k][1]],[I[k][0],g(I[k][0],I[k][1])-.03,I[k][1]],[I[k][0],TI[k],I[k][1]],[E[k][0],TE[k],E[k][1]],MT); });      // le teste dell'anello, contro i muri della porticus
      if(!POR_ROTTA) B.cono(POR.R+.03,.4,CX,tc,CV,P.coppi,piccolo?16:30);
      var aP=Math.atan2(-.3564,-.9344);      // la porta: verso nord-ovest nel mondo
      function sulCerchio(a,rr,y,w,h,q){ var x=CX+rr*Math.cos(a), z=CV+rr*Math.sin(a), dir=rr>POR.R-.01?1:-1; B.vano(x,g(x,z)+y,z,dir*Math.sin(a),-dir*Math.cos(a),w,h,q); }
      sulCerchio(aP,POR.R+.008,0,.3,.5,false); sulCerchio(aP,POR.r-.008,0,.3,.5,false);
      if(!piccolo) [110,130,150,170,230,250,270,290,310,330].forEach(function(d,i){ var a=d*Math.PI/180; sulCerchio(a,POR.R+.008,.125,.25,i%2?.35:.45,!!(i%2)); });      // nicchie alternate curve e rettangolari (via le direzioni della porticus, della porta e del Castrense, a 84 gradi)
    } else {
      muro(POR.vN0,POR.vN1,cN[0],cN[1],FN,parte!=='tutta',true);
      muro(POR.vS0,POR.vS1,cS[0],cS[1],FS,parte!=='tutta',true);
      pavimento(parte==='tutta'?aMura(POR.vA):bMura(POR.vA),POR.uE);
      var A=parte==='tutta'?[aMura(POR.vN0-.03),aMura(POR.vA),aMura(POR.vS1+.03)]:[bMura(POR.vN0-.03),bMura(POR.vA),bMura(POR.vS1+.03)];
      if(!POR_ROTTA) tetto(A,[POR.uE,POR.uE,POR.uE],parte!=='tutta',true);      // 10 dicembre 2026 (punto 8 b, riserva 889): dal 750 anche fuori dalle mura niente tetto né timpani
      var rE=POR_ROTTA?.06:0, tN=cima(POR.uE)-(POR_ROTTA?porCalo(POR.uE,POR.vN0):0)-rE, tS=cima(POR.uE)-(POR_ROTTA?porCalo(POR.uE,POR.vS0):0)-rE;      // la testa rotta come le cime dei due muri che chiude
      B.quad([POR.uE,g(POR.uE,POR.vN1)-.03,POR.vN1],[POR.uE,g(POR.uE,POR.vS0)-.03,POR.vS0],[POR.uE,tS,POR.vS0],[POR.uE,tN,POR.vN1],MT);      // il muro di testa a est (S: la fine non è trovata)
    } });
}
/* Il Ludus Magnus (5 dicembre 2026, giro B; fonti in coda a src/testi/vita-roma-fonti.md, «Il Ludus Magnus e l'allenamento dei gladiatori»). Platner e Ashby, «Ludi»: sulla pianta
   marmorea (frammento 4) «a rectangular court, about 60 by 90 metres in size, surrounded with small chambers and containing an elliptical enclosure». Dai resti su OpenStreetMap
   (vie 140073109, 140073098, 140073075, 140073094, 202852109): il centro dell'arena 8 m più a sud di prima, celle profonde circa 5,3 m e larghe circa 4, curva della cavea di
   71 x 49 m. Dal frammento guardato (Commons, «Forma Urbis Romae - ludus magnus.jpg»): la cavea a doppia linea, sul lato corto dell'ellisse un riquadro sporgente con due punti
   (lettura nostra: un palco con due colonne), una fila di punti davanti alle celle (i pilastri del portico; quelli scavati sono di mattoni). SCHEMA, detto in scheda: due piani
   di celle, altezze, numero e misura delle porte, le due porte sul mezzo dei lati lunghi, le file della cavea (sette), le aperture dell'arena alle teste dell'ellisse.
   Coordinate: x lungo il lato lungo, z verso sud; il centro dell'arena nel mezzo. hs: il suolo disegnato meno la quota del gruppo, nelle coordinate del monumento. */
RM.ludusPali=[[-2.15,.6],[2.2,-.5]];      // i due pali nell'arena, nelle coordinate dell'arena (js/scene-tappe.js vi mette chi li colpisce)
function ludusMagnus(B,hs,dx,dz){
  var CL=4.5, CW=3.15, D=.58, HL=CL+D, HW=CW+D, H1=.4, H2=.75, PD=.33, MT=P.mattone, TR=P.travertino, A=3, BZ=1.92, K=7, GA=.1, m=16;
  function suolo(x,z){ return hs(x+dx,z+dz); }
  B.dentro(dx,0,dz,0,function(B){
    [[-HL,-HW+.125,HL,-HW+.125],[HL-.125,-HW+.25,HL-.125,HW-.25],[HL,HW-.125,-HL,HW-.125],[-HL+.125,HW-.25,-HL+.125,-HW+.25]].forEach(function(L){ var mn=0, i;      // i lati corti più corti di 25 cm a ogni capo: gli angoli sono dei lati lunghi (niente facce doppie)      // i muri di sostegno, lato per lato fino al suolo più basso
      var hq=[]; for(i=0;i<=16;i++) hq.push(suolo(L[0]+(L[2]-L[0])*i/16,L[1]+(L[3]-L[1])*i/16));      // 6 dicembre 2026, giro B bis: il muro scende a tratti fin dove scende il suolo (prima un muro solo, col piede al punto più basso del lato: all'angolo sud-est stava 5 m sotto terra, riserva 659)
      var lt=Math.hypot(L[2]-L[0],L[3]-L[1])/16, ang=Math.atan2(-(L[3]-L[1]),L[2]-L[0]);
      for(i=0;i<16;i++){ mn=Math.min(hq[i],hq[i+1]); if(mn>-.04) continue; var f=(i+.5)/16; B.scatola(lt,.02-(mn-.06),.25,L[0]+(L[2]-L[0])*f,mn-.06,L[1]+(L[3]-L[1])*f,MT,ang); } });
    [-1,1].forEach(function(s){ var zc=s*(CW+D/2);      // i lati lunghi: due piani di celle, la porta nel mezzo
      B.dentro(0,0,zc,0,function(B){ muroForato(B,2*HL,H2,D,[[0,.36,.36]],MT); });
      B.falde(2*HL,.16,D+.08,0,H2,zc,P.coppi,0,MT);
      B.aperture(-s*(HL-.3),zc+s*(D/2-.07),s*(HL-.3),zc+s*(D/2-.07),22,.5,.12,.07,true).aperture(-s*(HL-.3),zc+s*(D/2-.07),s*(HL-.3),zc+s*(D/2-.07),22,.24,.08,.05,true);      // le finestre verso fuori
      [[CL-.05,.25],[-.25,-CL+.05]].forEach(function(q){ var a=s*q[0], b=s*q[1], zi=s*(CW+.07); B.aperture(a,zi,b,zi,10,.01,.22,.12,true).aperture(a,zi,b,zi,10,.44,.2,.11,true); }); });      // le porte delle celle sul portico, ai due piani
    [-1,1].forEach(function(s){ var xc=s*(CL+D/2), xo=xc+s*(D/2-.07), xi=s*(CL+.07);      // i lati corti
      if(s<0){      // 6 dicembre 2026, giro B bis: sul lato corto verso il Colosseo la porta principale (Sovrintendenza, «Ludus Magnus»: «L'ingresso principale doveva essere sul lato verso il Colosseo»), larga 3,6 m come le altre (misura: schema)
        B.dentro(xc,0,0,PI/2,function(B){ muroForato(B,2*CW,H2,D,[[0,.36,.36]],MT); }).falde(2*CW,.16,D+.08,xc,H2,0,P.coppi,PI/2,MT);
        B.aperture(xo,s*(CW-.3),xo,-s*(CW-.3),15,.5,.12,.07,true);
        [[-CW+.3,-.42],[.42,CW-.3]].forEach(function(q){ B.aperture(xo,q[0],xo,q[1],7,.24,.08,.05,true); });      // le finestre basse e le porte delle celle ai due lati della porta (il verso dei due punti dice da che parte sta il vano: come sopra)
        [[CW-.05,.4],[-.4,-CW+.05]].forEach(function(q){ B.aperture(xi,q[0],xi,q[1],7,.01,.22,.12,true).aperture(xi,q[0],xi,q[1],7,.44,.2,.11,true); });
        return; }
      B.scatola(D,H2,2*CW,xc,0,0,MT).falde(2*CW,.16,D+.08,xc,H2,0,P.coppi,PI/2,MT);
      B.aperture(xo,s*(CW-.3),xo,-s*(CW-.3),15,.5,.12,.07,true).aperture(xo,s*(CW-.3),xo,-s*(CW-.3),15,.24,.08,.05,true);
      B.aperture(xi,-s*(CW-.05),xi,s*(CW-.05),15,.01,.22,.12,true).aperture(xi,-s*(CW-.05),xi,s*(CW-.05),15,.44,.2,.11,true); });
    /* 6 dicembre 2026, giro B bis: la rampa di terra davanti alla porta principale. Il cortile del modello sta 4 m sopra il terreno davanti al lato ovest (il modello ha lì la conca
       del Colosseo, col rilievo accentuato 1,8 volte): una rampa di 22 m dalla soglia al terreno, larga 4 m, con le scarpate. Schema: le fonti dicono dove era l'ingresso, non come
       ci si arrivava (la rampa con un terreno nuovo, in js/base.js, non si poteva fare: i triangoli del suolo lì sono già del ripiano della via Labicana) */
    (function(){ var x0=-(CL+D), L=2.2, w=.2, n=10, j, ye=suolo(x0-L,0)+.01;
      function top(x){ var t=(x0-x)/L; return Math.max(ye*t, Math.max(suolo(x,-w),suolo(x,w))+.012); }
      for(j=0;j<n;j++){ var xa=x0-L*j/n, xb=x0-L*(j+1)/n, ya=top(xa), yb=top(xb);
        B.quad([xa,ya,-w],[xb,yb,-w],[xb,yb,w],[xa,ya,w],P.terra);
        [1,-1].forEach(function(s){ var ga=suolo(xa,s*w)-.03, gb=suolo(xb,s*w)-.03, za=s*(w+1.5*Math.max(0,ya-ga)), zb=s*(w+1.5*Math.max(0,yb-gb)); ga=Math.min(ga,suolo(xa,za)-.03); gb=Math.min(gb,suolo(xb,zb)-.03);
          if(s>0) B.quad([xa,ya,w],[xb,yb,w],[xb,gb,zb],[xa,ga,za],P.terra); else B.quad([xa,ga,za],[xb,gb,zb],[xb,yb,-w],[xa,ya,-w],P.terra); }); } })();
    /* il portico a due piani: pilastri di mattoni, il pavimento della galleria, la falda verso il cortile */
    function pila(x,z,y0,y1){ var w=.045; B.quad([x-w,y0,z+w],[x+w,y0,z+w],[x+w,y1,z+w],[x-w,y1,z+w],MT).quad([x+w,y0,z-w],[x-w,y0,z-w],[x-w,y1,z-w],[x+w,y1,z-w],MT).quad([x+w,y0,z+w],[x+w,y0,z-w],[x+w,y1,z-w],[x+w,y1,z+w],MT).quad([x-w,y0,z-w],[x-w,y0,z+w],[x-w,y1,z+w],[x-w,y1,z-w],MT); }
    var XL=CL-PD, ZL=CW-PD, i, k;
    for(i=0;i<=21;i++){ var x=-XL+2*XL*i/21; [-ZL,ZL].forEach(function(z){ pila(x,z,0,H1-.04); pila(x,z,H1+.02,H2-.05); }); }
    for(i=1;i<14;i++){ var z=-ZL+2*ZL*i/14; [-XL,XL].forEach(function(x){ if(i===7 && x<0) return; pila(x,z,0,H1-.04); pila(x,z,H1+.02,H2-.05); }); }      // davanti alla porta ovest il pilastro di mezzo manca (stava proprio sulla porta: giro B bis)
    [-1,1].forEach(function(s){ var w=PD+.045;
      B.scatola(2*CL,.06,w,0,H1-.04,s*(CW-w/2),TR).scatola(w,.06,2*ZL-.1,s*(CL-w/2),H1-.04,0,TR);      // il pavimento della galleria
      B.quad([-CL,H2-.05,s*(CW-w-.05)],[CL,H2-.05,s*(CW-w-.05)],[CL,H2-.005,s*CW],[-CL,H2-.005,s*CW],P.coppi);      // le falde del portico, più basse della gronda delle celle
      B.quad([s*(CL-w-.05),H2-.05,-ZL+w+.005],[s*(CL-w-.05),H2-.05,ZL-w-.005],[s*CL,H2-.005,ZL-w-.005],[s*CL,H2-.005,-ZL+w+.005],P.coppi); });
    /* l'arena (60 x 38 m) con la cavea di sette file, aperta alle due teste dell'ellisse */
    function E(off,t,y){ return [(A+off)*Math.cos(t),y,(BZ+off)*Math.sin(t)]; }
    var OF=[]; for(k=0;k<=K;k++) OF.push(.06+.07*k);
    var YK=function(k){ return k<0?.24:.28+.04*k; };
    [[GA,PI-GA],[PI+GA,2*PI-GA]].forEach(function(H){
      for(i=0;i<m;i++){ var t0=H[0]+(H[1]-H[0])*i/m, t1=H[0]+(H[1]-H[0])*(i+1)/m;
        B.quad(E(0,t0,0),E(0,t1,0),E(0,t1,.24),E(0,t0,.24),MT).quad(E(0,t0,.24),E(0,t1,.24),E(.06,t1,.24),E(.06,t0,.24),TR);      // il muro dell'arena e il ripiano
        for(k=0;k<K;k++){ var y=YK(k), dA=k?.04:0, dB=k<K-1?.04:0;
          B.quadS(E(OF[k],t0,YK(k-1)),E(OF[k],t1,YK(k-1)),E(OF[k],t1,y),E(OF[k],t0,y),TR,dA,dA,0,0);      // l'alzata
          B.quadS(E(OF[k],t0,y),E(OF[k],t1,y),E(OF[k+1],t1,y),E(OF[k+1],t0,y),TR,0,0,dB,dB,true); }      // il sedile
        var yt=YK(K-1); B.quad(E(OF[K],t0,yt),E(OF[K],t1,yt),E(OF[K],t1,.56),E(OF[K],t0,.56),MT).quad(E(OF[K],t0,.56),E(OF[K],t1,.56),E(.58,t1,.56),E(.58,t0,.56),TR).quad(E(.58,t1,0),E(.58,t0,0),E(.58,t0,.56),E(.58,t1,.56),MT); }      // il parapetto e il muro di fuori
      B.fornici(RM.ellisse(A+.5,BZ+.5,m,H[0],H[1]),.02,.24,.35,2,false);      // gli archi del muro di fuori, sotto la cavea
      [H[0],H[1]].forEach(function(t){      // le testate verso i passaggi
        B.quad(E(0,t,0),E(.06,t,0),E(.06,t,.24),E(0,t,.24),MT);
        for(k=0;k<K;k++) B.quad(E(OF[k],t,0),E(OF[k+1],t,0),E(OF[k+1],t,YK(k)),E(OF[k],t,YK(k)),MT);
        B.quad(E(OF[K],t,0),E(.58,t,0),E(.58,t,.56),E(OF[K],t,.56),MT); });
      [.3,.5,.7].forEach(function(f){ var t=H[0]+(H[1]-H[0])*f, p=E(-.006,t,0), q=E(-.006,t+.01,0), l=Math.hypot(q[0]-p[0],q[2]-p[2]); B.vano(p[0],.01,p[2],(q[0]-p[0])/l,(q[2]-p[2])/l,.12,.2); }); });      // le porte nel muro dell'arena
    var fondo=RM.ellisse(A,BZ,32); for(i=0;i<32;i++){ var j=(i+1)%32; B.tri([0,.01,0],[fondo[j][0],.01,fondo[j][1]],[fondo[i][0],.01,fondo[i][1]],P.arena); }      // la sabbia
    RM.ludusPali.forEach(function(q){ B.cilindro(.012,.18,q[0],.01,q[1],P.tronco,.014,6); });      // i pali per l'esercizio (Smith, «Palus»; Giovenale VI 247): due, alti 1,8 m (numero, posto e misura: schema); restano anche dopo la chiusura
    [-1,1].forEach(function(s){ var z0=s*(BZ+.36), z1=s*(BZ+.76);      // i due palchi sul mezzo dei lati lunghi (il riquadro con due punti del frammento: lettura nostra)
      B.scatola(.56,.54,Math.abs(z1-z0),0,0,(z0+z1)/2,MT).scatola(.56,.18,.04,0,.54,z1-s*.02,MT).colonne(-.2,z0+s*.03,.2,z0+s*.03,2,.15,.02,.54,P.marmo).scatola(.62,.03,.44,0,.69,(z0+z1)/2,TR); });
  });
}
/* Le terme una per una (27 novembre 2026). Prima tutte le terme uscivano da terme() e da mezza distanza sembravano la stessa cosa (richiesta dell'utente: «mi convincono poco
   perché tutti uguali»). Ora le grandi terme hanno misure, orientamento e parti proprie, dalle voci di Platner e Ashby e da it.wikipedia lette quel giorno: frasi e tabella
   «Per chi disegna» in src/testi/topografia-fonti.md, sezione «Le terme, una per una». Coordinate locali: x lungo l'asse maggiore del corpo centrale, +z verso il caldarium.
   Schema dichiarato nelle schede: altezze, numero e forma delle sale minori, numero delle arcate, posto delle esedre piccole. La vecchia terme(), uguale per tutte e non più chiamata, è stata tolta il 27 novembre 2026. */
function muroTerme(B,x0,z0,x1,z1,h,s,col,liv){                 // un tratto di recinto ad arcate fra due punti
  var L=Math.hypot(x1-x0,z1-z0); B.dentro((x0+x1)/2,0,(z0+z1)/2,Math.atan2(-(z1-z0),x1-x0),function(B){ arcato(B,L,h,s,0,0,0,col||P.mattone,liv||1,Math.max(2,Math.round(L/1.6))); });
}
function esedraTerme(B,cx,cz,rx,rz,a0,a1,h,col,dentro){         // muro curvo da a0 ad a1 (0 = +x, PI/2 = +z); dentro: nicchie sul lato concavo, altrimenti arcate fuori
  var pr=RM.ellisse(rx,rz,14,a0,a1).map(function(p){ return [cx+p[0],cz+p[1]]; });
  B.striscia(pr,0,pr,h,col||P.mattone,false); if(dentro) vaniVerso(B,pr,cx,cz,h*.22,h*.5,.45); else B.fornici(pr,.2,h*.45,.5,1,false);
  return pr;
}
function gradiTeatro(B,cx,cz,rx,rz,a0,a1,n,h){                 // gradinate a semicerchio che salgono verso il muro (le esedre-teatro)
  for(var g=0;g<n;g++){ var k0=.45+.55*g/n, k1=.45+.55*(g+1)/n, y=h*(g+1)/n, p0=RM.ellisse(rx*k0,rz*k0,14,a0,a1).map(function(p){ return [cx+p[0],cz+p[1]]; }), p1=RM.ellisse(rx*k1,rz*k1,14,a0,a1).map(function(p){ return [cx+p[0],cz+p[1]]; });
    B.striscia(p0,y-h/n,p0,y,P.travertino,false).striscia(p0,y,p1,y,P.travertino,false); }
}
/* Il corpo centrale delle terme imperiali, simmetrico sull'asse z: davanti (z0) il frigidarium (frig:'scoperto', la natatio a cielo aperto con il muro esterno a nicchie e colonne
   di Caracalla e Diocleziano; 'sala' coperto), poi la sala centrale a tre crociere con i finestroni, il tepidarium, il caldarium che sporge (cald.forma 'tondo' o 'rett');
   ai capi dell'asse maggiore le palestre, cortili a portico su tre lati (pal: [larghezza, profondità], 0 senza); in fondo, ai lati del caldarium, una fila di sale (sale:false
   le toglie, come a Costantino). W, D: larghezza e profondità senza il caldarium; hb: altezza delle sale basse; ingresso: un portale al centro della fronte (Traiano). */
function corpoTerme(B,o){
  var W=o.W, D=o.D, z0=o.z0, z1=z0+D, hb=o.hb||1.9, sw=o.sala[0], sd=o.sala[1], sh=o.sala[2], nd=o.nat[1], nw=o.nat[0], c=o.cald, t=o.tep, I=P.intonaco;
  var zr=o.sale===false?z1:z1-(o.fila||1.8), pw=o.pal?o.pal[0]:0, pd=o.pal?o.pal[1]:0, xp=W/2-pw, zs=z0+nd+sd/2, zh=zs+sd/2, i, k;
  if(o.frig==='sala'){ B.scatola(nw,hb*1.25,nd,0,0,z0+nd/2,I).volta(nd,nw/2*.5,0,hb*1.25,z0+nd/2,I,PI/2).aperture(nw/2,z0,-nw/2,z0,3,hb*.45,hb*.6,nw/5); }      // frigidarium coperto, a botte
  else {                                                                                                                       // la natatio a cielo aperto
    B.scatola(nw,.1,nd,0,0,z0+nd/2,P.travertino).scatola(nw-.3,.05,nd-.45,0,.1,z0+nd/2+.08,P.acqua);
    B.scatola(nw,hb*1.2,.25,0,0,z0+.12,I);                                                                                     // il muro esterno a nicchie e colonne su due ordini
    for(k=0;k<2;k++){ B.colonne(nw/2-.25,z0-.16,-nw/2+.25,z0-.16,Math.max(4,Math.round(nw/.6)),hb*.52-.12,.06,.04+k*hb*.58);
      B.aperture(nw/2-.2,z0,-nw/2+.2,z0,Math.max(3,Math.round(nw/.6))-1,.16+k*hb*.58,hb*.34,.2); B.scatola(nw,.08,.3,0,hb*.52-.08+k*hb*.58,z0-.15,P.marmo); }
    [-1,1].forEach(function(s){ B.scatola(.2,hb*.7,nd,s*nw/2,0,z0+nd/2,I); }); }
  if(o.ingresso){ B.scatola(2.2,hb*1.7,.6,0,0,z0+.1,I).vano(0,0,z0-.21,-1,0,1,hb*1.15).falde(2.3,.5,.7,0,hb*1.7,z0+.1,P.coppi,0,I); }      // il portale al centro della facciata
  B.scatola(sw,o.crociere?sh-Math.min(sw/6,sd/2):sh,sd,0,0,zs,I);                                                                // la sala centrale, a tre crociere
  if(o.crociere){ for(i=-1;i<=1;i++) B.volta(sd+.08,sw/6,i*sw/3,sh-sw/6,zs,I,PI/2);                                           // giro 2 (4 dicembre 2026): Caracalla e Diocleziano, «an intersecting barrel vault» (Platner e Ashby); da fuori le tre crociere
    B.volta(sw+.04,sd/2+.02,0,sh-sd/2,zs,I); }                                                                                 // mostrano sui lati lunghi tre lunette a semicerchio (Piranesi, «Veduta degli avanzi superiori delle Terme di Diocleziano»), non tre timpani di coppi      /* 5 dicembre 2026 (giro 2 bis, riserva 588): con le crociere sh è il colmo delle volte, non più l'imposta: prima le volte stavano sopra muri alti sh e il colmo arrivava a 52-59 m; ora tutte e quattro le volte hanno il colmo alla stessa quota (prima le tre crociere stavano sotto o sopra la volta lunga, perché le campate non sono quadrate). Misura dalla sezione prospettica di Paulin (1880) della sala di Diocleziano: colmo circa 1,6 volte la larghezza della sala, cioè circa 43 m (letta a occhio sul disegno, con le colonne di granito come metro) */
  else { for(i=-1;i<=1;i++) B.falde(sd+.12,.7,sw/3,i*sw/3,sh,zs,P.coppi,PI/2,I);
    B.falde(sw+.05,.6,sd+.05,0,sh,zs,P.coppi,0,I); }
  B.aperture(-sw/2,zs+sd/2,sw/2,zs+sd/2,3,sh*.62,sh*.3,sw/3*.62).aperture(sw/2,zs-sd/2,-sw/2,zs-sd/2,3,sh*.62,sh*.3,sw/3*.62);      // i finestroni termali sopra i tetti vicini
  [-1,1].forEach(function(s){
    if(nw<sw) B.scatola((sw-nw)/2,hb,nd,s*(nw+sw)/4,0,z0+nd/2,I);                                                              // i vestiboli accanto alla natatio
    var xa=sw/2, xb=pw?xp:W/2, la=xb-xa;
    if(la>.2){ B.scatola(la,hb,zr-z0,s*(xa+la/2),0,(z0+zr)/2,I);                                                              // le sale fra la sala centrale e la palestra (spogliatoi, vestiboli), una falda per sala
      var ns=Math.max(1,Math.round((zr-z0)/2.6)), ls=(zr-z0)/ns; for(i=0;i<ns;i++) B.falde(la+.06,.42+.12*(i%2),ls-.04,s*(xa+la/2),hb,z0+ls*(i+.5),P.coppi,0,I);
      B.aperture(Math.max(s*xa,s*xb),z0,Math.min(s*xa,s*xb),z0,Math.max(1,Math.round(la/.9)),hb*.25,hb*.45,.3); }
    if(pw){ var zp0=z0+.5, zp1=Math.min(zr,zp0+pd), zm=(zp0+zp1)/2, xo=s*W/2, xi=s*xp;                                     // la palestra: cortile scoperto con portico su tre lati
      B.scatola(pw,.065,zp1-zp0,s*(W/2-pw/2),-.005,zm,o.palPav||P.sabbia).scatola(.25,hb*.85,zp1-zp0,xo-s*.12,0,zm,I);      // 4 dicembre 2026: la sabbia del cortile parte 5 cm sotto il muro (prima i due fondi alla stessa quota lampeggiavano)
      B.aperture(xo,s>0?zp1-.3:zp0+.3,xo,s>0?zp0+.3:zp1-.3,Math.max(2,Math.round((zp1-zp0)/.9)),hb*.25,hb*.42,.32);      // finestre sul muro esterno, rivolte fuori
      B.colonne(xi+s*.25,zp0+.35,xo-s*.45,zp0+.35,Math.max(3,Math.round(pw/.45)),hb*.42,.05,.06).colonne(xi+s*.25,zp1-.35,xo-s*.45,zp1-.35,Math.max(3,Math.round(pw/.45)),hb*.42,.05,.06);
      B.colonne(xo-s*.45,zp0+.35,xo-s*.45,zp1-.35,Math.max(3,Math.round((zp1-zp0)/.45)),hb*.42,.05,.06);
      B.scatola(pw-.2,.06,.42,s*(W/2-pw/2),hb*.48,zp0+.2,P.coppi).scatola(pw-.2,.06,.42,s*(W/2-pw/2),hb*.48,zp1-.2,P.coppi).scatola(.42,.06,zp1-zp0,xo-s*.3,hb*.48,zm,P.coppi);
      if(zp0>z0+.05) B.scatola(pw,hb,zp0-z0,s*(W/2-pw/2),0,(z0+zp0)/2,I);
      if(zr>zp1+.05) B.scatola(pw,hb*.9,zr-zp1,s*(W/2-pw/2),0,(zp1+zr)/2,I).volta(pw-.1,Math.min(.9,(zr-zp1)/2)*.9,s*(W/2-pw/2),hb*.9,(zp1+zr)/2,I); }
    if(o.sale!==false){ var r0=c.forma==='tondo'?c.r+.15:c.w/2+.15, n=4, lw=(W/2-r0)/n;                                    // la fila di sale in fondo, quattro per parte del caldarium
      for(i=0;i<n;i++){ var hx=hb*(i%2?1.05:1.25), cx=s*(r0+lw*(i+.5));
        B.scatola(lw-.08,hx,zr<z1?z1-zr:1.6,cx,0,(zr+z1)/2,I).volta(z1-zr-.1,Math.min(lw/2-.06,.8),cx,hx,(zr+z1)/2,I,PI/2);
        B.aperture(cx-lw/2+.1,z1,cx+lw/2-.1,z1,2,hb*.3,hb*.5,lw*.25); } }
  });
  var zt1=(c.forma==='tondo'?z1+c.sporge-2*c.r:z1+c.sporge-c.d)+.15, tl=t.forma==='tondo'?2*t.r:Math.min(t.d||1.6,zt1-zh), zt0=Math.max(zh,zt1-tl), ztc=(zt0+zt1)/2, xw=t.forma==='tondo'?t.r:t.w/2;      // il tepidarium, davanti al caldarium
  if(t.forma==='tondo') B.cilindro(t.r,hb*1.45,0,0,ztc,I,null,16).cupola(t.r,0,hb*1.45,ztc,I,.6);
  else B.scatola(t.w,hb*1.3,zt1-zt0,0,0,ztc,I).falde(t.w,.4,zt1-zt0,0,hb*1.3,ztc,P.coppi,PI/2,I);
  if(zt0>zh+.1) B.scatola(2*xw,hb*.9,zt0-zh+.1,0,0,(zh+zt0)/2,I);                                                              // le sale di passaggio dalla sala centrale
  if(zr>zh+.2) [-1,1].forEach(function(s){ var lw2=sw/2-xw-.9, zw=Math.max(zh,Math.min(zt0,zr)), lw3=sw/2-xw;      // ai lati del tepidarium i cortili scoperti che danno luce («light wells», Platner e Ashby); fra loro e la sala centrale sale basse
    if(zw>zh+.1) B.scatola(lw3,hb*.85,zw-zh,s*(xw+lw3/2),0,(zh+zw)/2,I);
    if(zr>zw+.1){ if(lw2>.3) B.scatola(lw2,hb*.85,zr-zw,s*(sw/2-lw2/2),0,(zw+zr)/2,I); B.scatola(lw2>.3?.85:lw3,.05,zr-zw,s*(xw+(lw2>.3?.45:lw3/2)),0,(zw+zr)/2,P.selce); } });
  if(c.forma==='tondo'){ var zc=z1+c.sporge-c.r, pr=RM.ellisse(c.r,c.r,16,0,PI).map(function(p){ return [p[0],zc+p[1]]; });    // il caldarium rotondo a cupola, finestre su due file verso il sole
    B.cilindro(c.r,c.h,0,0,zc,I,null,24).cupola(c.r,0,c.h,zc,I,.6);
    B.fornici(pr,c.h*.14,c.h*.34,.55,1,false).fornici(pr,c.h*.58,c.h*.3,.5,1,false);
  } else { var zq=z1+c.sporge-c.d/2;                                                                                           // il caldarium rettangolare con tre absidi e una volta a botte
    B.scatola(c.w,c.h,c.d,0,0,zq,I).volta(c.w,c.d/2,0,c.h,zq,I);
    [-1,1].forEach(function(s){ B.cilindro(c.d*.3,c.h*.78,s*c.w/2,0,zq,I,null,12).cupola(c.d*.3,s*c.w/2,c.h*.78,zq,I,.6); });
    B.cilindro(c.w*.17,c.h*.78,0,0,zq+c.d/2,I,null,12).cupola(c.w*.17,0,c.h*.78,zq+c.d/2,I,.6);
    B.aperture(-c.w/2+.2,zq+c.d/2,c.w/2-.2,zq+c.d/2,4,c.h*.45,c.h*.42,c.w*.11); }
}
/* Caracalla: recinto di 337 x 328 m (406 con le esedre), corpo centrale di 220 x 114 m spinto verso la fronte (le esedre cominciano «almost as far as the back of the central
   building»), caldarium tondo di 34-35 m che sporge di 26 m al centro del lato sud-ovest; sulla fronte botteghe e uffici su due piani; sui fianchi le due grandi esedre con la sala
   ottagona a cupola, una sala rettangolare aperta e una sala riscaldata, e il portico verso il giardino; agli angoli di fondo le biblioteche; al centro del fondo lo stadio
   e, più in alto, le cisterne di 64 camere su due piani (Platner e Ashby; misure da it.wikipedia). */
function termeCaracalla(B){
  var L=33.7, Pd=32.8, a=1.5, s=.7, ws=L*.42, zf=Pd/2-Pd*.07-.2, ze=6.4, rz=5.4, rx=3.45, g;
  B.scatola(L-1,.08,Pd-1,0,0,0,P.prato);
  arcato(B,L,a*1.45,s*1.8,0,0,-Pd/2+.2,P.mattone,2,Math.round(L/1.1));                                           // la fronte: botteghe e uffici su due piani sotto il giardino rialzato
  arcato(B,L,a,s,0,0,Pd/2,P.mattone,1,Math.round(L/1.6));
  [-1,1].forEach(function(k){ var X=k*L/2, a0=k>0?-PI/2:PI/2, a1=k>0?PI/2:PI*1.5, xi=k*(L/2+rx*.5);
    muroTerme(B,X,-Pd/2,X,ze-rz,a,s); muroTerme(B,X,ze+rz,X,Pd/2,a,s);
    esedraTerme(B,X,ze,rx,rz,a0,a1,a+.7,P.mattone,false);                                                          // la grande esedra sul fianco
    B.cilindro(1,2.5,xi,0,ze-2.4,P.intonaco,null,8).cupola(1,xi,2.5,ze-2.4,P.intonaco,.62);                       // la sala ottagona a cupola
    B.scatola(1.7,2.1,1.8,xi,0,ze,P.intonaco).scatola(1.75,.08,1.85,xi,2.1,ze,P.coppi).vano(X-k*.02,0,ze,0,1,1.1,1.5);      // la sala rettangolare aperta verso il giardino
    B.scatola(1.7,2,1.8,xi,0,ze+2.4,P.intonaco).volta(1.8,.82,xi,2,ze+2.4,P.intonaco,PI/2);                         // la sala riscaldata
    B.colonne(X-k*.35,ze-rz+.3,X-k*.35,ze+rz-.3,14,1.1,.06,.05).scatola(.55,.07,2*rz-.4,X-k*.3,1.15,ze,P.coppi);       // il portico verso il giardino
    var xb=k*(L/2-2.2), zb=Pd/2-1.75;                                                                             // la biblioteca nell'angolo di fondo, aperta verso il giardino
    B.scatola(3.6,2.2,2.6,xb,0,zb,P.intonaco).falde(3.7,.45,2.7,xb,2.2,zb,P.coppi,0,P.intonaco).vano(xb,0,zb-1.31,-1,0,2.2,1.6); });
  B.scatola(ws,2.2,Pd*.07,0,0,Pd/2-Pd*.035-.2,P.mattone);                                                          // le cisterne: due file di camere su due piani
  [.2,1.25].forEach(function(y){ B.aperture(ws/2,zf,-ws/2,zf,16,y,.75); });
  for(g=0;g<4;g++) B.scatola(ws*.86,.9-.22*g,.42,0,0,zf-.21-.42*g,P.travertino);                                  // lo stadio: le file di sedili verso il giardino
  [-1,1].forEach(function(k){ var cu=RM.ellisse(1.7,1.7,8,0,PI).map(function(q){ return [k*(ws*.43+q[1]*.8),zf-.84+q[0]*-.5]; }); B.striscia(cu,0,cu,.5,P.travertino,false); });
  corpoTerme(B,{W:22,D:11.4,z0:-11,hb:2,sala:[5.8,2.4,4],nat:[5.4,3.2],pal:[4.4,4.8],frig:'scoperto',crociere:true,palPav:P.marmo,cald:{forma:'tondo',r:1.7,sporge:2.6,h:3.4},tep:{forma:'rett',w:1.9,d:1.5}});
}
/* Diocleziano: recinto di 356 x 316 m, corpo centrale «280 by 160 metres» (Platner e Ashby), più grande rispetto al recinto che a Caracalla; sala centrale a tre crociere;
   natatio scoperta con il muro nord a nicchie; tepidarium tondo e caldarium rettangolare che sporge a sud-ovest; al centro del lato sud-ovest la grande esedra con le gradinate,
   «served as a theatre»; agli angoli ovest e sud le due aule rotonde (una è San Bernardo); sui fianchi esedre piccole (posto in schema). Nessuno stadio, nessuna esedra grande
   sui fianchi: è ciò che, a colpo d'occhio, la separa da Caracalla. Misure della sala, della natatio e dell'esedra: schema. */
/* Traiano: «partly surrounded, on the east, west, and south sides, by a peribolus … and exedrae at the four corners. On the north side there was no enclosure, but the façade
   of the building with the main entrance in the middle»; dal centro del lato sud «a very large exedra projected outward which served as a theatre»; misure estreme 340 x 330 m
   (Platner e Ashby, Thermae Traiani). Il frigidarium coperto e le misure del corpo centrale e delle esedre d'angolo sono schema. */
function termeTraiano(B){
  var L=28, zN=-16.35, zS=12.6, a=1.5, s=.7, ex=4.65, ez=3.7;
  B.scatola(L-1,.09,zS-zN-.6,0,-.01,(zN+zS)/2+.3,P.prato);      // 4 dicembre 2026: il fondo del prato 10 cm sotto quello delle sale, che sporgono a nord, e 5 sotto la sabbia dei cortili (prima alla stessa quota: lampeggiavano)
  muroTerme(B,-L/2,zS,-ex,zS,a,s); muroTerme(B,ex,zS,L/2,zS,a,s);
  esedraTerme(B,0,zS,ex,ez,0,PI,a+1,P.mattone,false); gradiTeatro(B,0,zS,ex-.4,ez-.35,0,PI,5,a*.9);                       // la grande esedra a teatro, sopra le sale della domus Aurea
  [-1,1].forEach(function(k){ var X=k*L/2, a0=k>0?-PI/2:PI/2, a1=k>0?PI/2:PI*1.5;
    muroTerme(B,X,zN+.6,X,zN+1.6,a,s); muroTerme(B,X,zN+6.4,X,zS-6.2,a,s); muroTerme(B,X,zS-1.4,X,zS,a,s);
    [zN+4,zS-3.8].forEach(function(z){ esedraTerme(B,X,z,2.6,2.4,a0,a1,a+.9,P.mattone,true);                            // le esedre agli angoli, con le nicchie (quella a nord-est ne ha undici)
      B.cupola(1,X+k*1.2,a+.9,z,P.intonaco,.5); }); });
  corpoTerme(B,{W:19,D:19.5,z0:zN,hb:2,sala:[6,2.5,3.8],nat:[6.4,3],pal:[3.6,6],frig:'sala',ingresso:true,cald:{forma:'tondo',r:1.55,sporge:1.9,h:3.2},tep:{forma:'rett',w:1.8,d:2.6}});
}
function termeDiocleziano(B){
  var L=35.6, Pd=31.6, a=1.5, s=.7, ex=7.5, ez=4.2;
  B.scatola(L-1,.08,Pd-1,0,0,0,P.prato);
  arcato(B,L,a,s,0,0,-Pd/2,P.mattone,1,Math.round(L/1.6));
  muroTerme(B,-L/2,Pd/2,-ex,Pd/2,a,s); muroTerme(B,ex,Pd/2,L/2,Pd/2,a,s);
  esedraTerme(B,0,Pd/2,ex,ez,0,PI,a+1,P.mattone,false); gradiTeatro(B,0,Pd/2,ex-.5,ez-.4,0,PI,5,a*.9);                 // la grande esedra a teatro (oggi piazza della Repubblica)
  [-1,1].forEach(function(k){ var X=k*L/2;
    muroTerme(B,X,-Pd/2,X,-6,a,s); muroTerme(B,X,-2,X,Pd/2,a,s);
    esedraTerme(B,X,-4,1.4,2,k>0?-PI/2:PI/2,k>0?PI/2:PI*1.5,a+.3,P.mattone,false);                                 // un'esedra piccola sul fianco (schema)
    B.cilindro(1.15,1.9,k*(L/2-.6),0,Pd/2-.6,P.intonaco,null,16).cupola(1.15,k*(L/2-.6),1.9,Pd/2-.6,P.intonaco,.55); });      // le aule rotonde agli angoli ovest e sud
  corpoTerme(B,{W:28,D:16,z0:-13.4,hb:2.1,sala:[9,2.7,4.4],nat:[10,3.6],pal:[6,6.4],frig:'scoperto',crociere:true,cald:{forma:'rett',w:5.4,d:3.2,sporge:2.2,h:3.6},tep:{forma:'tondo',r:1.15}});
}
/* opz (facoltativo): strette = navatelle larghe circa metà della navata, il rapporto delle basiliche a tre navate di Roma (senza opz restano larghe come prima);
   finestre = finestre per lato della navata; atrio:false = niente quadriportico */
function chiesa(B,L,W,transetto,opz){                     // basilica cristiana: navata lungo x, abside a -x, atrio a +x
  opz=opz||{}; var an=opz.strette?W*.2:W*.3, zn=opz.strette?W*.28:W*.33, nf=opz.finestre||Math.round(L/1.1);
  B.scatola(L,2.8,W*.36,0,0,0,P.mattone).falde(L,.9,W*.4,0,2.8,0,P.coppi,0,P.mattone);
  B.aperture(-L/2+.5,W*.18,L/2-.5,W*.18,nf,1.9,.55,.3).aperture(L/2-.5,-W*.18,-L/2+.5,-W*.18,nf,1.9,.55,.3);
  [-1,1].forEach(function(k){ B.scatola(L,1.5,an,0,0,k*zn,P.mattone).scatola(L+.1,.14,an+.02*W,0,1.5,k*zn,P.coppi); });
  B.cilindro(W*.17,2.3,-L/2,0,0,P.mattone,null,14).cono(W*.18,.7,-L/2,2.3,0,P.coppi,14);
  B.vano(L/2+.03,0,0,0,1,.55,1.1).vano(L/2+.03,0,zn,0,1,.36,.8).vano(L/2+.03,0,-zn,0,1,.36,.8).vano(L/2+.03,1.75,0,0,1,.5,.75);      // le tre porte e la finestra della facciata
  if(transetto) B.scatola(2.4,2.8,W*1.25,-L/2+1.6,0,0,P.mattone).falde(W*1.25,.8,2.6,-L/2+1.6,2.8,0,P.coppi,PI/2,P.mattone);
  if(opz.atrio!==false) portico(B,W*.8,W*.8,L/2+W*.4,0,0,1.1);
}
/* basilica a cinque navate (il Laterano, San Paolo): navata lungo x, abside a -x, atrio a +x; tetti a scalare come a San Pietro.
   o: nave e nav = larghezza della navata e di ciascuna navatella; hn, hi, he = altezze di navata, navatelle interne ed esterne; ra = raggio dell'abside;
   transetto = {prof, lung, alto} (navata trasversale continua, alta quanto la navata se alto è vero); ali = {prof, alto} (navatella trasversale bassa in fondo alle navate);
   atrio = {lato, prof} (quadriportico); finestre per lato */
function cinqueNavate(B,L,o){
  var nv=o.nave, a=o.nav, hn=o.hn||2.9, hi=o.hi||2, he=o.he||1.4, nf=o.finestre||Math.round(L/.9), x0=-L/2, zi=nv/2+a/2, ze=nv/2+a*1.5, Wt=nv+4*a;
  B.scatola(L,hn,nv,0,0,0,P.mattone).falde(L,.75,nv+.2,0,hn,0,P.coppi,0,P.mattone);
  B.aperture(x0+.4,nv/2,L/2-.4,nv/2,nf,hi+.25,Math.min(.6,hn-hi-.4),.28).aperture(L/2-.4,-nv/2,x0+.4,-nv/2,nf,hi+.25,Math.min(.6,hn-hi-.4),.28);     // il cleristorio
  [-1,1].forEach(function(k){
    B.scatola(L,hi,a,0,0,k*zi,P.mattone).scatola(L+.06,.12,a+.04,0,hi,k*zi,P.coppi);                      // navatelle interne
    B.scatola(L,he,a,0,0,k*ze,P.mattone).scatola(L+.06,.12,a+.06,0,he,k*ze,P.coppi);                      // navatelle esterne, più basse
    B.aperture(x0+.4,k*Wt/2,L/2-.4,k*Wt/2,nf,.6,.55,.24);
  });
  if(o.transetto){ var t=o.transetto, ht=t.alto?hn:hn*.85;
    B.scatola(t.prof,ht,t.lung,x0+t.prof/2,0,0,P.mattone).falde(t.lung,.7,t.prof+.2,x0+t.prof/2,ht,0,P.coppi,PI/2,P.mattone); }
  if(o.ali) B.scatola(o.ali.prof,o.ali.alto,Wt+.6,x0+o.ali.prof/2,0,0,P.mattone).scatola(o.ali.prof+.06,.12,Wt+.66,x0+o.ali.prof/2,o.ali.alto,0,P.coppi);
  B.cilindro(o.ra,hn*.8,x0,0,0,P.mattone,null,16).cono(o.ra+.05,.6,x0,hn*.8,0,P.coppi,16);
  B.vano(L/2+.03,0,0,0,1,.55,1.1,true); [-1,1].forEach(function(k){ B.vano(L/2+.03,0,k*zi,0,1,.36,.85,true).vano(L/2+.03,0,k*ze,0,1,.34,.8,true); });      // le cinque porte
  [hi+.2,hi+.8].forEach(function(y){ if(y+.5<hn) [-.6,0,.6].forEach(function(z){ B.vano(L/2+.03,y,z*nv/2.4,0,1,.36,.5); }); });                         // finestre in facciata
  if(o.atrio) portico(B,o.atrio.lato,o.atrio.prof,L/2+o.atrio.prof/2,0,0,1.1);
}
/* Le basiliche cristiane rifatte sulle fonti (giro «Basiliche cristiane», 6 dicembre 2026; frasi e tabella in coda a src/testi/topografia-fonti.md, «Basiliche cristiane:
   Laterano, Santa Maria Maggiore, San Paolo, San Pietro»). Prima chiesa() e cinqueNavate() mettevano davanti alla facciata un quadriportico col muro di fronte cieco e alto
   più delle navatelle, e le porte della facciata finivano dentro il muro del portico: da terra si vedeva un muro. Ora: il quadriportico (atrioBasilica) ha un ingresso a tre
   fornici aperti, muri esterni più bassi dei portici, colonne coi loro architravi e tetti a una falda; il lato contro la facciata è il nartece; la facciata ha le sue porte e
   finestre, la porta di mezzo è aperta e dietro c'è la prima campata della navata vuota, con le colonne (la quinta); i fianchi hanno le finestre a misura della fonte.
   Coordinate come chiesa(): navata lungo x, abside a -x, facciata a +L/2. o: L lunghezza delle navate; nv larghezza della navata; hn sua altezza; nav: [[larghezza, altezza]…]
   delle navatelle dall'interno verso fuori (una per le tre navate, due per le cinque); cler {n, w, h, y, x0} finestre della navata per lato (x0: dove cominciano, se c'è il
   transetto); finNav: per ogni navatella {n, w, h, y} sul suo muro esterno (null: nessuna); ra, ha: raggio e altezza dell'abside, fa: finestre dell'abside {n, w, h, y};
   porte: [[z, larghezza, altezza]…] della facciata della navata (quella con z 0 è aperta, se c'è col); porteNav: [larghezza, altezza] delle porte delle navatelle (null: nessuna);
   ff: finestre della facciata [[z, y, larghezza, altezza]…]; col: {h, r, ht, n, q, c} colonne della navata nella quinta (h fusto con base e capitello, ht trabeazione, n per lato,
   q profondità della quinta, c colore); transetto: {prof, lung, h, fin:{n, w, h, y}}; ali {prof, h}: navatella trasversale bassa in fondo (Laterano). */
function quadSu(B,p0,p1,p2,p3,col){ return B.quad(p0,p1,p2,p3,col); }      // la faccia è a due lati (RM.matPietra): il verso dei vertici non conta
function basilicaCristiana(B,o){
  var L=o.L, nv=o.nv, hn=o.hn, xf=L/2, x0=-L/2, tel=RM.piccolo, C=o.col, q=C?C.q:0, hc=C?C.h+C.ht:0, nz=nv/2, i, k;
  B.scatola(L-q,hn,nv,x0+(L-q)/2,0,0,P.mattone);                                                           // la navata, piena fino alla quinta
  if(o.fr!==0) B.falde(L+.04,o.fr||.6,nv+.18,0,hn,0,P.coppi,0,P.mattone);                                  // il tetto a due falde, col timpano in facciata
  var cl=o.cler, cx0=cl.x0==null?x0+.2:cl.x0;
  B.aperture(cx0,nz,xf-.2,nz,cl.n,cl.y,cl.h,cl.w).aperture(xf-.2,-nz,cx0,-nz,cl.n,cl.y,cl.h,cl.w);         // le finestre della navata, sopra i tetti delle navatelle
  var zi=nz;
  o.nav.forEach(function(nv2,j){ var w=nv2[0], h=nv2[1], zo=zi+w, hIn=nv2[2]!=null?nv2[2]:j===0?Math.min(h+.14,hn-.05):Math.min(h+.12,o.nav[j-1][1]-.03), xa=x0, xb=xf;      // nv2[2] (giro «Basiliche ter»): l'altezza del tetto della navatella contro il muro più alto, se la fonte la dà
    [1,-1].forEach(function(s){
      B.scatola(xb-xa,h,w,(xa+xb)/2,0,s*(zi+w/2),P.mattone);                                               // la navatella
      quadSu(B,[xa,hIn,s*zi],[xb,hIn,s*zi],[xb,h,s*(zo+.05)],[xa,h,s*(zo+.05)],P.coppi);                   // il tetto a una falda
      [xa,xb].forEach(function(x){ B.tri([x,h,s*zi],[x,hIn,s*zi],[x,h,s*zo],P.mattone); });                 // i triangoli sotto la falda, in testa
      var fn=o.finNav&&o.finNav[j], fa0=fn&&fn.x0!=null?fn.x0:xa+.25; if(fn) B.aperture(s>0?fa0:xb-.25,s*zo,s>0?xb-.25:fa0,s*zo,fn.n,fn.y,fn.h,fn.w);      // le finestre del muro esterno (le navatelle interne più alte: sopra il tetto di quelle esterne)
      if(o.porteNav) B.vano(xf+.03,0,s*(zi+w/2),0,1,o.porteNav[0],o.porteNav[1]); });                         // la porta della navatella
    zi=zo; });
  var Wt=zi*2;
  if(o.ali) B.scatola(o.ali.prof,o.ali.h,Wt+.5,x0+o.ali.prof/2,0,0,P.mattone).falde(Wt+.5,.3,o.ali.prof+.1,x0+o.ali.prof/2,o.ali.h,0,P.coppi,PI/2,P.mattone);
  if(o.transetto){ var T=o.transetto, xt=x0+T.prof/2;                                                       // il transetto, alto quanto la navata
    B.scatola(T.prof,T.h,T.lung,xt,0,0,P.mattone).falde(T.lung+.04,o.fr||.6,T.prof+.16,xt,T.h,0,P.coppi,PI/2,P.mattone);
    if(T.fin) [1,-1].forEach(function(s){ B.aperture(s>0?xt+T.prof/2-.3:xt-T.prof/2+.3,s*T.lung/2,s>0?xt-T.prof/2+.3:xt+T.prof/2-.3,s*T.lung/2,T.fin.n,T.fin.y,T.fin.h,T.fin.w);
      B.aperture(xt-T.prof/2,s>0?nz+.3:-T.lung/2+.3,xt-T.prof/2,s>0?T.lung/2-.3:-nz-.3,T.fin.n,T.fin.y,T.fin.h,T.fin.w); }); }      // tre finestroni sulle testate e sul muro di fondo
  var xa=o.transetto?x0:x0, lati=tel?12:20;                                                                 // l'abside, mezza fuori dal muro di fondo
  B.cilindro(o.ra,o.ha,xa,0,0,P.mattone,null,lati).cono(o.ra+.04,Math.min(.5,o.ra*.45),xa,o.ha,0,P.coppi,lati);
  if(o.fa) B.dentro(xa,0,0,0,function(B){ var pr=RM.ellisse(o.ra,o.ra,o.fa.n*2,PI*.5,PI*1.5); B.fornici(pr,o.fa.y,o.fa.h,o.fa.w/(PI*o.ra/(o.fa.n*2)),2,false); });
  /* la facciata della navata: un muro con la porta di mezzo aperta (parete), le altre porte e le finestre come vani */
  var pm=(o.porte||[]).filter(function(p){ return C&&p[0]===0; })[0], sp=.12;
  B.dentro(xf+sp/2-.01,0,0,PI/2,function(B){ parete(B,-nz,nz,sp,0,hn,pm?[[0,pm[1],0,pm[2]]]:[],P.mattone); });      // girato: la x del muro va verso -z
  (o.porte||[]).forEach(function(p){ if(p!==pm) B.vano(xf+sp+.02,0,p[0],0,1,p[1],p[2]); });
  (o.ff||[]).forEach(function(f){ B.vano(xf+sp+.02,f[1],f[0],0,1,f[2],f[3]); });
  if(C){ var xq=xf-q, nc=C.n;                                                                                 // la quinta: la prima campata vuota, con le colonne della navata
    var yp=.1;                                                                                                 // il pavimento, alto un metro come il lastricato dell'atrio (più basso cadeva sul piano del suolo)
    B.scatola(q,yp,nv,xf-q/2,0,0,P.marmo).quad([xq,hn,-nz],[xf,hn,-nz],[xf,hn,nz],[xq,hn,nz],P.mattone);     // pavimento e soffitto
    [1,-1].forEach(function(s){
      B.colonne(xf-.25,s*(nz-.08),xq+.12,s*(nz-.08),nc,C.h,C.r,yp,C.c||P.marmo);                               // le colonne
      if(C.archi){ var cx=[], ia=(xf-.25-(xq+.12))/(nc-1), j;                                                    // San Paolo (giro «Basiliche bis», 7 dicembre 2026): archi sulle colonne, non l'architrave
        for(j=0;j<nc-1;j++){ var c0=xq+.12+ia*(j+.5)-(xf-q/2), lw=ia-2.2*C.r; cx.push([c0,lw,yp+C.h-lw*.3,yp+C.h+lw/2]); }      // il buco scende sotto il piede del muro (si taglia lì): così l'arco nasce dal capitello
        B.dentro(xf-q/2,0,s*(nz-.08),0,function(B){ parete(B,-q/2,q/2,.1,yp+C.h,hn,cx,P.mattone); }); }        // il muro con gli archi, nel piano delle colonne, fino al soffitto
      else B.scatola(q,hn-hc-yp,.06,xf-q/2,hc+yp,s*(nz-.03),P.mattone).scatola(q,C.ht,.14,xf-q/2,C.h+yp,s*(nz-.08),P.marmo); });      // il muro sopra le colonne e la trabeazione
    B.quad([xq+.01,0,-nz],[xq+.01,0,nz],[xq+.01,hn,nz],[xq+.01,hn,-nz],P.ombra); }                         // più in là la navata è buia: il fondo della quinta
  if(o.atrio) atrioBasilica(B,xf+sp,o.atrio);
  if(o.portico) porticoFacciata(B,xf+sp,o.portico);
}
/* Un portico semplice contro la facciata (giro «Basiliche ter», 7 dicembre 2026: Santa Maria Maggiore, De Angelis 1621, tav. II, «Porticus antiquae Basilicae»), al posto
   del quadriportico: profondo d, largo w, n sostegni sul fronte (coppia: due colonne una dietro l'altra, come nella tavola), colonne alte hc con l'architrave, tetto a una
   falda dalla facciata (quota h) al fronte, muri di testa; sagrato: [profondità, larghezza] di un lastricato davanti (schema). */
function porticoFacciata(B,x0,a){
  var d=a.d, w=a.w, zw=w/2, hc=a.hc, r=a.r, yp=.1, ht=.1, xc=x0+d-.12, z0=-zw+.3, z1=zw-.3, yf=yp+hc+ht+.12, h=a.h;
  B.scatola(d,yp,w,x0+d/2,0,0,P.marmo);                                                                       // il pavimento
  [1,-1].forEach(function(s){ B.scatola(d,yf,.12,x0+d/2,0,s*(zw-.06),P.mattone); B.tri([x0,yf,s*(zw-.06)],[x0,h,s*(zw-.06)],[x0+d,yf,s*(zw-.06)],P.mattone); });      // i muri di testa
  B.colonne(xc,z0,xc,z1,a.n,hc,r,yp,P.marmo); if(a.coppia) B.colonne(xc-r*3.2,z0,xc-r*3.2,z1,a.n,hc,r,yp,P.marmo);      // le colonne, a coppie
  B.scatola(.2,ht,w-.24,xc-(a.coppia?r*1.6:0),yp+hc,0,P.marmo).scatola(.06,yf-yp-hc-ht,w-.24,xc+.05,yp+hc+ht,0,P.mattone);      // l'architrave e la fascia sopra
  quadSu(B,[x0,h,-zw],[x0,h,zw],[x0+d+.04,yf,zw],[x0+d+.04,yf,-zw],P.coppi);                                  // il tetto a una falda, appoggiato alla facciata
  if(a.sagrato) B.scatola(a.sagrato[0],.1,a.sagrato[1],x0+d+a.sagrato[0]/2,0,0,P.selce);                    // il sagrato lastricato (schema), alto quanto il pavimento del portico e il cortile dei vecchi atri (sotto, il suolo usciva a chiazze)
}
/* Il quadriportico davanti alla facciata (atrio): da x0 (la facciata) verso +x, profondo d, largo w; i portici sui quattro lati, profondi m, colonne alte hc;
   il lato contro la facciata è il nartece (le colonne davanti alla facciata, il tetto appoggiato alla facciata); muri esterni alti hm; sul lato di fronte un ingresso
   a tre fornici aperti (ing: [[z, larghezza, altezza]…]) in un corpo un po' più alto col tetto a due falde (larghezza wi, altezza hi), per scelta (detto nelle schede,
   salvo San Paolo dove la fonte dà un propileo a tre porte). fontana: un bacino al centro. */
/* a.ia (giro «Basiliche ter», 7 dicembre 2026): l'interasse delle colonne, se la fonte lo dà; a.archi: i portici ad archi sulle colonne invece dell'architrave
   (San Paolo: Camerlenghi 2018, fig. 2.5, l'atrio verso il 404): sopra i capitelli un muro con un arco a ogni intercolumnio, fino al tetto */
function atrioBasilica(B,x0,a){
  var d=a.d, w=a.w, m=a.m||.5, hc=a.hc||.5, r=a.r||.03, ht=hc*.12, hm=a.hm||(hc+ht+.2), x1=x0+d, zw=w/2, ia=a.ia||r*6.5*1.1, k;
  var X0=x0+m, X1=x1-m, Z0=-zw+m, Z1=zw-m, ya=hc+ht, yr=hm+.06;
  function n(L){ return Math.max(3,Math.round(L/ia)+1); }
  var yp=.1;                                                                                                   // il lastricato alto un metro, come in portico()
  B.scatola(d,yp,w,x0+d/2,0,0,a.pav||P.selce);                                                               // il cortile lastricato
  [1,-1].forEach(function(s){ B.scatola(d,hm,.12,x0+d/2,0,s*(zw-.06),P.mattone); });                       // i muri dei fianchi
  B.colonne(X0,Z0,X0,Z1,n(Z1-Z0),hc,r,yp,a.colC).colonne(X1,Z0,X1,Z1,n(Z1-Z0),hc,r,yp,a.colC);              // i colonnati: nartece e lato d'ingresso
  B.colonne(X0,Z0,X1,Z0,n(X1-X0),hc,r,yp,a.colC).colonne(X0,Z1,X1,Z1,n(X1-X0),hc,r,yp,a.colC);              // i fianchi
  var y0=yp+hc, t=r*2.6;
  if(a.archi){ var lmax=0;
    [[X0,Z0,X0,Z1],[X1,Z0,X1,Z1],[X0,Z0,X1,Z0],[X0,Z1,X1,Z1]].forEach(function(l){ var L=Math.hypot(l[2]-l[0],l[3]-l[1]), nn=n(L), p=L/(nn-1), lw=p-2.2*r; lmax=Math.max(lmax,lw); }); ht=lmax/2+.05;
    [[X0,Z0,X0,Z1],[X1,Z0,X1,Z1],[X0,Z0,X1,Z0],[X0,Z1,X1,Z1]].forEach(function(l){ var L=Math.hypot(l[2]-l[0],l[3]-l[1]), nn=n(L), p=L/(nn-1), lw=p-2.2*r, H=[], j;
      for(j=0;j<nn-1;j++) H.push([-L/2+p*(j+.5),lw,y0-lw*.3,y0+lw/2]);                                       // il buco scende sotto il piede del muro: l'arco nasce dal capitello
      var gira=l[0]===l[2], e=gira?-t/2:t/2; B.dentro((l[0]+l[2])/2,0,(l[1]+l[3])/2,gira?PI/2:0,function(B){ parete(B,-L/2-e,L/2+e,t,y0,y0+ht,H,P.mattone); }); }); }      // il muro con gli archi, largo quanto l'abaco (giro: la x del muro va verso -z; gli archi sono simmetrici); i muri lungo z si fermano dentro quelli lungo x, perché agli angoli le creste non stiano una sull'altra
  else [[X0,Z0,X0,Z1],[X1,Z0,X1,Z1],[X0,Z0,X1,Z0],[X0,Z1,X1,Z1]].forEach(function(l){ var lx=Math.abs(l[2]-l[0])+t, lz=Math.abs(l[3]-l[1])+t;
    B.scatola(Math.max(lx,t),ht,Math.max(lz,t),(l[0]+l[2])/2,y0,(l[1]+l[3])/2,P.marmo); });                // gli architravi
  var yA=y0+ht, E=.05;                                                                                         // i tetti a una falda, dal muro (o dalla facciata) all'architrave
  quadSu(B,[x0,yr,-zw],[x0,yr,zw],[X0+E,yA,Z1+E],[X0+E,yA,Z0-E],P.coppi);
  quadSu(B,[x1,yr,zw],[x1,yr,-zw],[X1-E,yA,Z0-E],[X1-E,yA,Z1+E],P.coppi);
  quadSu(B,[x0,yr,-zw],[x1,yr,-zw],[X1-E,yA,Z0-E],[X0+E,yA,Z0-E],P.coppi);
  quadSu(B,[x1,yr,zw],[x0,yr,zw],[X0+E,yA,Z1+E],[X1-E,yA,Z1+E],P.coppi);
  /* il lato d'ingresso: muro con i tre fornici e, nel mezzo, il corpo dell'ingresso più alto col tetto a due falde */
  var wi=a.wi||1.4, hi=a.hi||hm*1.35, ing=a.ing||[[0,.36,.62],[.46,.22,.46],[-.46,.22,.46]];
  [1,-1].forEach(function(s){ B.scatola(.14,hm,zw-wi/2,x1-.07,0,s*(wi/2+(zw-wi/2)/2),P.mattone); });
  B.dentro(x1-.1,0,0,PI/2,function(B){ parete(B,-wi/2,wi/2,.28,0,hi,ing.map(function(f){ return [-f[0],f[1],0,f[2]]; }),P.mattone); });
  B.falde(wi+.1,.28,.46,x1-.1,hi,0,P.coppi,PI/2,P.mattone);
  if(a.colonneIng) B.colonne(x1+.12,-wi/2+.15,x1+.12,wi/2-.15,a.colonneIng,hi*.82,r*1.3,0,a.colC);            // San Paolo: le due colonne davanti al propileo (Krautheimer)
  if(a.fontana) B.cilindro(.42,.12,x0+d/2,.06,0,P.marmo,null,12).cilindro(.38,.004,x0+d/2,.17,0,P.acqua,null,12);
}
/* Il Patriarchio (giro «Basiliche cristiane», 6 dicembre 2026). Le fonti nominano i pezzi e non la pianta (Liber Pontificalis, Duchesne I e II; frasi in src/testi/topografia-fonti.md):
   Zaccaria (741-752) fa «a fundamentis ante scrinium Lateranensem porticum atque turrem», con porte di bronzo, e «per ascendentes scalas in superioribus super eandem turrem
   triclinium»; sotto Adriano I c'è un «portico … iuxta scala que ascendit in patriarchio». Nel modello: tre corpi a due piani attorno a un cortile aperto verso est, col portico sul
   cortile (schema: posto, misure, altezze); dal 745 (zac vero; anno scelto nel pontificato) la torre di Zaccaria col portico davanti, la scala esterna e il triclinio in cima,
   messi dove oggi è la Scala Santa (scelta nostra: la tradizione la vuole la scala del palazzo, nessuna fonte letta lo dice). Coordinate locali del monumento, sud a +z (la basilica). */
function patriarchioForma(B,zac){
  var I=P.intonaco;
  B.scatola(7,1.5,1.5,0,0,.25,I).falde(7.2,.42,1.7,0,1.5,.25,P.coppi,0,I);                                   // il corpo lungo verso la basilica
  B.aperture(-3.3,1.01,3.3,1.01,12,.35,.3,.14).aperture(-3.3,1.01,3.3,1.01,12,1.0,.28,.13);                    // due file di finestre verso la basilica
  B.scatola(1.5,1.5,3.9,-2.75,0,-2.45,I).falde(4.1,.42,1.7,-2.75,1.5,-2.45,P.coppi,PI/2,I);                   // l'ala a ovest
  B.aperture(-3.51,-4.2,-3.51,-.6,6,1.0,.28,.13);
  B.scatola(3.6,1.3,1.2,-.25,0,-3.8,I).falde(3.8,.38,1.4,-.25,1.3,-3.8,P.coppi,0,I);                          // il corpo a nord
  B.aperture(1.55,-4.41,-2,-4.41,6,.85,.26,.13);
  B.colonne(-1.95,-.6,3.3,-.6,12,.42,.026,0).scatola(5.3,.06,.08,.67,.42,-.6,P.marmo);                         // il portico sul cortile
  B.quad([-1.95,.78,-.51],[3.3,.78,-.51],[3.3,.48,-.66],[-1.95,.48,-.66],P.coppi);
  B.aperture(3.3,-.49,-1.95,-.49,8,.15,.24,.14);                                                               // le porte nel portico
  if(!zac) return B;
  var tx=2.7, tz=-3.45;                                                                                         // la torre di Zaccaria, dove oggi è la Scala Santa
  B.scatola(1.05,2.1,1.05,tx,0,tz,P.mattone).aperture(tx-.4,tz+.53,tx+.4,tz+.53,2,1.2,.2,.1);
  B.scatola(1.5,.62,1.3,tx,2.1,tz,I).falde(1.6,.32,1.4,tx,2.72,tz,P.coppi,0,I);                              // il triclinio sopra la torre
  B.aperture(tx-.6,tz+.66,tx+.6,tz+.66,3,2.25,.3,.16).aperture(tx+.76,tz+.55,tx+.76,tz-.55,2,2.25,.3,.16);
  B.vano(tx,0,tz+.55,1,0,.3,.42);                                                                              // la porta di bronzo (dipinta)
  /* la scala che sale da fuori, lungo il lato est della torre, col parapetto (vita di Zaccaria, come la riassume la scheda: in cima alla torre si saliva per le scale; il latino non è stato riletto). Dal 7 dicembre 2026 (giro «Basiliche bis») a gradini
     veri: alzata di 25 cm e pedata di 27 (schema), con B.quadS, così da lontano diventa un piano liscio come le altre scale (js/costruttore.js, LOD_V) */
  var xa=tx+.53, xb=tx+.85, z0=tz+1.9, z1=tz-.4, h=2.1, ng=84, rh=h/ng, rr=(z0-z1)/ng, ig;
  for(ig=0;ig<ng;ig++){ var y0=ig*rh, zf=z0-ig*rr, zb=zf-rr;
    B.quadS([xa,y0,zf],[xb,y0,zf],[xb,y0+rh,zf],[xa,y0+rh,zf],P.travertino,rh,rh,0,0);                           // l'alzata
    B.quadS([xa,y0+rh,zf],[xb,y0+rh,zf],[xb,y0+rh,zb],[xa,y0+rh,zb],P.travertino,0,0,ig<ng-1?rh:0,ig<ng-1?rh:0,true); }      // la pedata
  B.tri([xb,0,z0],[xb,0,z1],[xb,h,z1],P.mattone).quad([xb,0,z0],[xb,h,z1],[xb,h+.1,z1],[xb,.1,z0],P.mattone);   // il muro sotto la rampa e il parapetto
  B.tri([xa,0,z0],[xa,0,z1],[xa,h,z1],P.mattone);
  B.colonne(tx-.45,tz+.9,tx+.45,tz+.9,4,.34,.024,0).scatola(1.0,.05,.42,tx,.34,tz+.73,P.marmo);             // il portico davanti alla torre
  return B;
}

/* vani lungo un profilo curvo, sul lato che guarda il punto (cx,cz): servono alle facciate concave, dove C.fornici li metterebbe dietro il muro */
function vaniVerso(B,prof,cx,cz,y,h,quota,quadra){
  for(var i=0;i<prof.length-1;i++){ var a=prof[i], b=prof[i+1], mx=(a[0]+b[0])/2, mz=(a[1]+b[1])/2, dx=b[0]-a[0], dz=b[1]-a[1], L=Math.hypot(dx,dz), nx=cx-mx, nz=cz-mz, m=Math.hypot(nx,nz)||1;
    B.vano(mx+nx/m*.07,y,mz+nz/m*.07,dx/L,dz/L,L*(quota||.5),h,quadra); }
}
/* un profilo chiuso ripreso a passo costante (per le arcate) */
function ricampiona(prof,passo){
  var o=[], i, n=prof.length, tot=0, L=[];
  for(i=0;i<n;i++){ var a=prof[i], b=prof[(i+1)%n]; L.push(Math.hypot(b[0]-a[0],b[1]-a[1])); tot+=L[i]; }
  var q=Math.max(8,Math.round(tot/passo)), d=tot/q, s=0, j=0, acc=0;
  for(i=0;i<q;i++){ s=i*d; while(j<n-1 && acc+L[j]<s){ acc+=L[j]; j++; } var f=(s-acc)/(L[j]||1), a2=prof[j], b2=prof[(j+1)%n]; o.push([a2[0]+(b2[0]-a2[0])*f,a2[1]+(b2[1]-a2[1])*f]); }
  return o;
}
/* stadio per le gare atletiche: facciata a due ordini di arcate con le loro cornici, due settori di gradinate divisi da un muro, pista senza spina; ingressi al centro dei lati lunghi, sulla curva e sulla testata */
function stadio(B,L,W,h){
  var pr=function(w){ return RM.stadio(L-(W-w),w,26,14); }, est=pr(W), fas=pr(W+.14), cima=pr(W-1.1), mez=pr(W-2.7), pod=pr(W*.52);
  var cen=pod.map(function(p){ return [Math.max(-L/2+3,Math.min(L/2-W/2,p[0])),0]; }), xm=-W/4;
  /* 27 novembre 2026: le arcate sono aperte, con campata() come al Colosseo e ai teatri (prima erano fornici dipinti sul muro pieno), con l'ambulacro dietro.
     Larghezza delle campate (5,5 m) e altezze sono uno schema: le fonti lette non le danno */
  var fit=ricampiona(est,.55), nf=fit.length, amb=pr(W-1), y1=h*.46, y2=h*.91, k;
  for(k=0;k<nf;k++){ campata(B,fit[k],fit[(k+1)%nf],0,y1,.3,h*.34,.2,P.travertino,true); campata(B,fit[k],fit[(k+1)%nf],y1,y2,.28,h*.3,.2,P.travertino,true); }
  B.striscia(amb,0,amb,h,P.travertino).striscia(est,y1,amb,y1,P.travertino).striscia(est,y2,amb,y2,P.travertino);
  B.striscia(est,y2,est,h,P.travertino).striscia(est,h,cima,h,P.travertino).striscia(cima,h,cima,h-.25,P.travertino)
   .striscia(cima,h-.25,mez,h*.55,P.tufo).striscia(mez,h*.55,mez,h*.55-.3,P.travertino)
   .striscia(mez,h*.55-.3,pod,.45,P.tufo).striscia(pod,.45,pod,.12,P.travertino).striscia(pod,.12,cen,.12,P.sabbia);
  [h*.46,h*.91].forEach(function(y){ B.striscia(fas,y,fas,y+.09,P.marmo).striscia(fas,y+.09,est,y+.09,P.marmo); });
  [-1,1].forEach(function(q){ var z=q*(W/2+.22);                                                    // gli avancorpi degli ingressi sui lati lunghi
    B.scatola(2,h*.5,.44,xm,0,z,P.travertino).scatola(2.1,.1,.54,xm,h*.5,z,P.marmo).vano(xm,0,z+q*.24,1,0,.8,h*.4).colonne(xm-.75,z+q*.3,xm+.75,z+q*.3,2,h*.46,.07,0); });
  B.scatola(.44,h*.5,2,L/2+.22,0,0,P.travertino).scatola(.54,.1,2.1,L/2+.22,h*.5,0,P.marmo).vano(L/2+.46,0,0,0,1,.8,h*.4).colonne(L/2+.52,-.75,L/2+.52,.75,2,h*.46,.07,0);      // l'ingresso sulla curva
}
/* San Pietro di Costantino: cinque navate con i tetti a scalare, transetto continuo più basso della navata, abside a ovest (-x), quadriportico con la fontana a est.
   Misure: circa 110 m dalla facciata all'abside, 64 di larghezza, transetto di 90, navata alta poco più di 30 (pianta di Alfarano e scavi; le altezze sono indicative). */
/* Il circo di Gaio e Nerone (3 dicembre 2026; fonti accanto alla voce 'circonerone' più sotto). lato 1: metà sud con la spina; -1: metà nord. Coordinate del monumento:
   spina sull'asse (lz 0), arena fino a 3,7, tre muri a 3,7, 4,7 e 5,7; carceres a est (lx 10,75), curva a ovest con centro a lx -5,05. Altezze e muri radiali sono schema. */
function circoNerone(B,lato){
  var X=-258.05, Z=-101.1, y=suTerreno(X,Z,0), L0=-5.05, L1=10.75, R=[3.7,4.7,5.7], H=[.45,.8,1.15], k, i, a, n=12, q;
  for(k=0;k<3;k++){ var lz=lato*R[k], m, nn=8;                                                                       // i tre muri lunghi
    for(m=0;m<nn;m++){ var xa=L0+(L1-L0)*m/nn, xb=L0+(L1-L0)*(m+1)/nn; q=y((xa+xb)/2,lz); B.scatola(xb-xa+.02,H[k]+.3,.12,(xa+xb)/2,q-.3,lz,P.mattone); }
    for(i=0;i<n;i++){ a=(i+.5)/n*PI/2; var r=R[k], cx=L0-r*Math.sin(a), cz=lato*r*Math.cos(a), lg=r*PI/2/n+.03; q=y(cx,cz);      // la curva a ovest, in dodici tratti
      B.scatola(lg,H[k]+.3,.12,cx,q-.3,cz,P.mattone,-lato*a); } }
  for(i=0;i<=16;i++){ var xr=L0+(L1-L0)*i/16; q=y(xr,lato*4.7); B.scatola(.1,.7,2,xr,q-.3,lato*4.7,P.mattone); }        // muri radiali sotto le gradinate
  q=y(L1,lato*2.85); B.scatola(.5,.95,5.7,L1,q-.3,lato*2.85,P.mattone);                                              // i carceres, a est verso il Tevere
  var tw=lato>0?.9:.7; q=y(L1+.1,lato*5.5); B.scatola(tw,1.5,tw,L1+.1,q-.3,lato*5.5,P.mattone);                     // le due torri, non simmetriche (Platner)
  if(lato>0){ for(i=0;i<9;i++){ var xs=-7.1+i*1.65; q=y(xs,0); B.scatola(1.67,.42,.5,xs,q-.3,0,P.travertino); } }   // la spina, da ovest a est, coi rotondi e l'obelisco sopra
}
/* La necropoli lungo la via (3 dicembre 2026): mausolei di mattoni a schiera, porta a sud verso la via; la via fra le due file prosegue fino alla strada del Borgo del modello. */
function necropoliVaticana(B){
  var X=-256.5, Z=-107.9, y=suTerreno(X,Z,0), i, x, w, h, q, r=function(i,s){ var v=Math.sin(i*12.9898+s*78.233)*43758.5453; return v-Math.floor(v); };
  for(i=0;i<17;i++){ x=-8.6+i*1.04; q=y(x,0); B.scatola(1.06,.4,.42,x,q-.3,0,P.selce); }                             // la via funeraria, a nord del muro esterno del circo
  q=y(8.93,1.44); B.scatola(3.5,.4,.42,8.93,q-.3,1.44,P.selce,-.998);                                              // il raccordo con la fine della strada del Borgo (-246,64; -105,02)
  for(x=-8.1;x<8;x+=w+.14){ w=.55+.3*r(x,1); h=.42+.28*r(x,2); q=y(x,-.78);                                       // la fila nord: i mausolei più antichi
    B.scatola(w,h+.3,.7,x+w/2,q-.3,-.78,P.mattone).scatola(w+.03,.04,.73,x+w/2,q+h,-.78,P.tufo).scatola(.16,.26,.04,x+w/2,q,-.42,P.ombra); }
  for(x=-6.9;x<7.4;x+=w+.5+.6*r(x,4)){ w=.45+.25*r(x,3); h=.36+.2*r(x,5); q=y(x,.62);                             // la fila sud, più rada e più tarda
    B.scatola(w,h+.3,.46,x+w/2,q-.3,.62,P.mattone).scatola(w+.03,.04,.49,x+w/2,q+h,.62,P.tufo).scatola(.14,.22,.04,x+w/2,q,.38,P.ombra); }
}
function rotondaVaticana(B){
  var q=suTerreno(-260.6,-101.4,0)(0,0); B.cilindro(1.3,1.0,0,q-.3,0,P.mattone,null,24).cilindro(1.34,.06,0,q+.7,0,P.travertino,null,24)       // il tamburo basso e largo
    .cilindro(1.0,1.0,0,q+.76,0,P.mattone,null,20).cupola(1.02,0,q+1.76,0,P.coppi,.32);                                                        // il corpo con le nicchie e la cupola bassa (Heemskerck)
  for(var k=0;k<8;k++){ var a=k*PI/4+PI/8; B.scatola(.24,.42,.05,1.0*Math.cos(a),q+1.0,1.0*Math.sin(a),P.ombra,-a+PI/2); }      // otto aperture ad arco, scure
}
/* L'atrio di San Pietro prima dei portici laterali (giro «Basiliche bis», 7 dicembre 2026). Krautheimer, Corpus V: «The atrium, as it originally existed, had no lateral porticoes.
   They were added only in the later fifth or the early sixth centuries», cominciati da Simplicio (468-483) e finiti da Simmaco (498-514), che «ipsum vero atrium … compaginavit».
   Fase 0: sui lati lunghi solo i muri di recinto; restano il nartece contro la facciata (X0) e il portico dietro il lato d'ingresso (X1), con le misure di portico() (w 5,28, d 6,2, h 1,1).
   Fase 1, il cantiere (dal 478 al 500, anni scelti fra le due vite): le colonne dei portici laterali in piedi con gli architravi, senza tetto, dentro un ponteggio di pali (P.tronco).
   Dal 500 l'atrio di sempre (portico() nella fase 2). Forma del cantiere: schema. */
function atrioPietroPrimo(B,fase){
  var w=5.28, d=6.2, x=8.39, z=0, h=1.1, m=.65, a=.1, he=h*.18, hc=h-he, r=hc/20, ia=r*6.5, X0=x-w/2+m, X1=x+w/2-m, Z0=z-d/2+m, Z1=z+d/2-m, ya=a+h, yo=a+h+.17, t=r*2.7, ht=ya-a-hc, g=r*2.2;
  function quante(L){ return Math.max(3,Math.round(L/ia)+1); }
  var nz=quante(Z1-Z0), nx=quante(X1-X0);
  B.scatola(w,.1,d,x,0,z,P.selce);
  [X0,X1].forEach(function(xc){ B.colonne(xc,Z0,xc,Z1,nz,hc,r,a); B.scatola(t,ht,Z1-Z0+t,xc,a+hc,z,P.marmo); });      // il nartece e il portico del lato d'ingresso, coi loro architravi
  B.quad([x-w/2,yo,-d/2+.07],[x-w/2,yo,d/2-.07],[X0+g,ya,d/2-.07],[X0+g,ya,-d/2+.07],P.coppi);                    // i due tetti a una falda, dal muro di testa all'architrave, da un muro di recinto all'altro
  B.quad([x+w/2,yo,d/2-.07],[x+w/2,yo,-d/2+.07],[X1-g,ya,-d/2+.07],[X1-g,ya,d/2-.07],P.coppi);
  B.scatola(w,h+.27,.14,x,0,z-d/2,P.tufo);                                                                         // il muro di recinto a nord (quello a sud lo mette sanPietro)
  [[-1,[[0,.62,1.12],[.8,.44,.92],[-.8,.44,.92],[2.2,.42,.88],[-2.2,.42,.88]]],[1,[[-1,.5,1],[0,.5,1],[1,.5,1]]]].forEach(function(q){ var xm=x+q[0]*w/2;      // i muri di testa con gli archi, come in portico()
    B.dentro(xm,0,z,PI/2,function(B){ muroForato(B,d,h+.27,.14,q[1].map(function(f){ return [-f[0],f[1],f[2]]; }),P.tufo); }); });
  if(fase!==1) return;
  [Z0,Z1].forEach(function(zc){ B.colonne(X0+ia,zc,X1-ia,zc,nx-2,hc,r,a); B.scatola(X1-X0,ht,t,x,a+hc,zc,P.marmo);      // i portici laterali in cantiere: colonne e architravi, senza tetto
    var zp=zc+(zc<0?-.32:.32), k, n=7;                                                                               // il ponteggio fra le colonne e il muro: pali e tavole
    for(k=0;k<=n;k++){ var xk=X0+(X1-X0)*k/n; B.scatola(.035,1.45,.035,xk,0,zc+(zc<0?-.1:.1),P.tronco).scatola(.035,1.45,.035,xk,0,zp,P.tronco); }
    [.45,.9,1.3].forEach(function(y){ B.scatola(X1-X0,.025,.06,x,y,zc+(zc<0?-.1:.1),P.tronco).scatola(X1-X0,.02,.34,x,y,(zc+zp)/2,P.tronco); }); });
}
/* Il corpo di porta dell'atrio (giro «Basiliche bis», 7 dicembre 2026): stessa impronta di prima (x da 11,0 a 11,7, z da -1,7 a 1,7) e gli stessi tre fornici (z -1, 0, 1, larghi 5 m,
   alti 10), ma alto e stretto nel mezzo fra due corpi più bassi. Krautheimer, Corpus V: «the gatehouse in its final form was flanked by lower structures», «the entrance-way of the
   gatehouse was surmounted on the upper floor by a chapel» (Santa Maria in Turri), «small, round-arched windows on the upper chapel floor, overlooking the piazza» (Heemskerck), «The
   gatehouse, then, originally must have towered above the lower flanking buildings». Larghezza della torre (12 m), altezze (26 e 15 m), finestre e tetti: schema. La fonte non
   dice quando fu costruito nella forma finale («prior to Paul I», prima del 757): nel modello è così dal 333, scelta detta in scheda. */
/* Giro «Basiliche ter» (7 dicembre 2026), sul disegno di Giacomo Grimaldi (Barb. lat. 2733, ff. 152v-153r, «Prospectiva ante gradus scalarum veteris Vaticanae Basilicae», 1620),
   guardato grande: il corpo di porta è UN corpo con le tre porte fra colonne con la trabeazione, e sopra, su tutta la larghezza delle tre porte, il mosaico («opus musivum Pauli
   primi»); ai lati stanno edifici più tardi (il palazzo dell'arciprete «a Leone III», la loggia di Alessandro VI, il palazzo di Paolo II), che qui non si disegnano. Prima
   (giro «Basiliche bis») il modello faceva una torre stretta con una porta sola fra due corpi bassi con le altre due: ora un corpo solo, sulla stessa impronta (x da 11,0 a
   11,7, z da -1,7 a 1,7) e con le tre porte negli stessi posti e della stessa luce (5 x 10 m), squadrate come nel disegno; quattro colonne davanti con la trabeazione; sopra,
   la cappella di Santa Maria in Turri con le finestre piccole che Krautheimer trova nei disegni del Cinquecento. Più alto dei portici dell'atrio («caeteris paulo eminentior»,
   Alfarano in Krautheimer): 22 m (schema). Il mosaico di Paolo I (757-767; nel modello dal 761, anno scelto) è una fascia chiara con le figure solo accennate da macchie: nessun
   disegno delle figure (schema, detto in scheda). mos: con il mosaico */
function portaPietro(B,mos){
  var H=2.2, xf=11.7;
  B.dentro(11.35,0,0,PI/2,function(B){ muroForato(B,3.4,H,.7,[[-1,.5,1,true],[0,.5,1,true],[1,.5,1,true]],P.mattone); });      // il corpo con le tre porte
  B.falde(3.42,.3,.82,11.35,H,0,P.coppi,PI/2,P.mattone);                                                            // il tetto
  [-1.5,-.5,.5,1.5].forEach(function(z){ B.colonne(xf+.09,z,xf+.09,z,1,1.15,.055,0,P.marmo); });                     // le quattro colonne davanti alle porte
  B.scatola(.2,.12,3.24,xf+.09,1.15,0,P.marmo);                                                                       // la trabeazione
  [-.6,.6].forEach(function(z){ B.vano(xf+.02,1.72,z,0,1,.17,.3).vano(10.97,1.72,z,0,-1,.17,.3); });                 // le finestre della cappella al piano di sopra, verso la piazza e verso l'atrio (davanti alla fascia del mosaico)
  if(mos){ B.scatola(.012,.75,3.0,xf+.006,1.3,0,P.intonaco);                                                          // la fascia del mosaico
    [-1.25,-.95,-.3,.3,.95,1.25].forEach(function(z){ B.scatola(.006,.3,.09,xf+.015,1.36,z,P.sabbia); });           // macchie appena più scure al posto delle figure in piedi
    B.scatola(.006,.22,.22,xf+.015,1.72,0,P.sabbia); }                                                               // e del tondo nel mezzo (Grimaldi): solo accennati
}
function sanPietro(B,fase){
  var Ln=9.7, xn=.9, xf=5.78;
  B.scatola(Ln,3.3,2.4,xn,0,0,P.mattone).falde(Ln,.75,2.6,xn,3.3,0,P.coppi,0,P.mattone);
  B.aperture(xn-Ln/2+.3,1.2,xn+Ln/2-.3,1.2,11,2.36,.49,.32).aperture(xn+Ln/2-.3,-1.2,xn-Ln/2+.3,-1.2,11,2.36,.49,.32);      // undici finestre per lato sopra i tetti delle navatelle: 4,91 x 3,23 m col davanzale a 23,64 m, una ogni due campate (Krautheimer, Corpus V; giro «Basiliche cristiane»)
  [-1,1].forEach(function(k){
    B.scatola(Ln,2.05,1,xn,0,k*1.7,P.mattone).scatola(Ln+.06,.12,1.04,xn,2.05,k*1.7,P.coppi);                            // navatelle interne
    B.scatola(Ln,1.4,1,xn,0,k*2.7,P.mattone).scatola(Ln+.06,.12,1.06,xn,1.4,k*2.7,P.coppi);                              // navatelle esterne, più basse
  });
  B.aperture(xn-Ln/2+.3,3.2,xn+Ln/2-.3,3.2,11,.65,.45,.26).aperture(xn+Ln/2-.3,-3.2,xn-Ln/2+.3,-3.2,11,.65,.45,.26);
  B.scatola(1.8,3,9,-4.85,0,0,P.mattone).falde(9,.7,2,-4.85,3,0,P.coppi,PI/2,P.mattone);                                  // il transetto
  B.aperture(-5.75,1.2,-5.75,4.2,3,1.9,.6,.3).aperture(-5.75,-4.2,-5.75,-1.2,3,1.9,.6,.3).aperture(-5.6,4.5,-4.1,4.5,2,1.9,.6,.3).aperture(-4.1,-4.5,-5.6,-4.5,2,1.9,.6,.3);
  B.cilindro(.9,2.4,-5.75,0,0,P.mattone,null,14).cono(.95,.6,-5.75,2.4,0,P.coppi,14);                                    // l'abside, sopra la tomba
  B.vano(xf,0,0,0,1,.5,1.05,true); [-1,1].forEach(function(k){ B.vano(xf,0,k*.8,0,1,.34,.85,true).vano(xf,0,k*2.2,0,1,.34,.8,true); });      // le cinque porte
  [1.75,2.55].forEach(function(y){ [-.75,0,.75].forEach(function(z){ B.vano(xf,y,z,0,1,.38,.55); }); });                // due file di tre finestre in facciata
  /* il quadriportico (misure e posto invariati: ci sono costruite le scene dell'800, dell'846 e dell'852). Giro «Basiliche cristiane» (6 dicembre 2026): il muro verso la basilica
     stava sul piano della facciata e copriva le cinque porte; ora ha cinque archi davanti alle porte (il portico lungo la facciata fa da nartece, Krautheimer), e il muro d'ingresso
     tre archi in fila coi fornici del corpo di porta, aperti. Forma e misure degli archi: schema */
  if(fase===0||fase===1) atrioPietroPrimo(B,fase);      // prima del 500: senza i portici laterali, poi il loro cantiere (atrioPietroPrimo, più sopra)
  else portico(B,5.28,6.2,8.39,0,0,1.1,null,{x0:[[0,.62,1.12],[.8,.44,.92],[-.8,.44,.92],[2.2,.42,.88],[-2.2,.42,.88]],x1:[[-1,.5,1],[0,.5,1],[1,.5,1]],archi:true});      // archi (giro «Basiliche ter»): i portici dell'atrio ad archi sulle colonne, come nel disegno di Grimaldi (ff. 133v-134r); stesse colonne, negli stessi posti
  B.scatola(5.28,1.45,.14,8.39,0,3.1,P.tufo);
  var tardo=fase==null;      // dal 761 (fase non data: la geometria di sempre; in fondo al file, «San Pietro prima del 500», le altre)
  B.cilindro(.36,.16,8.39,.1,0,P.marmo,null,10).cilindro(.33,.006,8.39,.2595,0,P.acqua,null,10).scatola(.78,.08,.78,8.39,.8,0,P.bronzo).cono(.5,.28,8.39,.88,0,P.bronzo,4);      // la fontana sotto il baldacchino di bronzo
  if(tardo) B.colonne(8.11,-.28,8.67,-.28,3,.7,.04,.1).colonne(8.11,.28,8.67,.28,3,.7,.04,.1).colonne(8.11,0,8.11,0,1,.7,.04,.1).colonne(8.67,0,8.67,0,1,.7,.04,.1);      // dal 761: otto colonne, come il baldacchino rinnovato da Stefano II e Paolo I («columnas marmoreas VIII», Liber Pontificalis, Duchesne I; anno scelto nel pontificato di Paolo I)
  else B.colonne(8.11,-.28,8.67,-.28,2,.7,.04,.1).colonne(8.11,.28,8.67,.28,2,.7,.04,.1);                         // prima: quattro (schema; la fonte non dice com'era)
  portaPietro(B,tardo);      // l'ingresso: dal giro «Basiliche ter» un corpo solo con le tre porte fra colonne (Grimaldi) e, dal 761, il mosaico di Paolo I (portaPietro, più sopra)
  for(var g=0;g<3;g++) B.scatola(.3,.3-.1*g,5.4,11.87+.3*g,0,0,P.travertino);                                            // la gradinata
  B.scalaDritta(12.5,0,0,11.75,.3,0,3,2.7);                                                                                // giro A: la scala per il collaudo
}
/* Le tegole di bronzo di Onorio I (625-638): «cooperuit ecclesiam omnem ex tegulis aereis quas levavit de templo qui appellatur Romae» (Liber Pontificalis, Onorio I, Duchesne I p. 323).
   Uno strato sottile sopra i tetti di sanPietro, con le stesse misure: compare dal 630 come monumento a parte (tegolepietro). Dal 29 novembre 2026 il «templum Romae» del
   Liber Pontificalis è, nel modello, la basilica di Massenzio, come per Platner e Ashby («Pope Honorius took its bronze tiles for the roof of St. Peter's», Basilica Constantini):
   le tegole hanno quindi il colore del bronzo del tetto della basilica (P.bronzo), non più l'oro delle tegole dorate del tempio di Venere e Roma (23 novembre 2026: prima erano verdi). */
function tegolePietro(B){
  var Ln=9.7, xn=.9, e=.025, T=P.bronzo;
  B.falde(Ln+.04,.75,2.6+.04,xn,3.3+e,0,T,0,P.mattone);
  [-1,1].forEach(function(k){ B.scatola(Ln+.08,.03,1.06,xn,2.17,k*1.7,T).scatola(Ln+.08,.03,1.08,xn,1.52,k*2.7,T); });
  B.falde(9+.04,.7,2+.04,-4.85,3+e,0,T,PI/2,P.mattone).cono(.97,.6,-5.75,2.4+e,0,T,14);
}

/* Magazzini (horrea), 3 dicembre 2026: corpi di celle in fila attorno a cortili lunghi, con un portico di colonne davanti alle celle e un solo portale
   (Platner e Ashby, «Horrea Galbae»: cortili «surrounded by travertine colonnades, through which opened the chambers», muri «mostly in opus reticulatum»;
   la pianta marmorea sulle vie di oggi; Ostia, Horrea Epagathiana e Grandi Horrea, guardati in fotografia). a, b: mezza larghezza e mezza profondità;
   ali: corpi di celle lungo z (i cortili sono uno di meno). Altezze, numero delle celle, portico e tetti sono schema (src/testi/topografia-fonti.md). */
function horreum(B,a,b,ali,o){
  o=o||{}; var wd=o.wd||1.8, td=o.td||1, h=o.h||.8, M=o.muro||P.tufo, nc=ali-1, cw=(2*a-ali*wd)/nc, zl=b-td, k, i, porta=o.porta==null?Math.floor(nc/2):o.porta;
  for(k=0;k<ali;k++){ var x=-a+wd/2+k*(wd+cw);
    B.scatola(wd,h,2*zl,x,0,0,M).falde(2*zl+.1,.35,wd+.1,x,h,0,P.coppi,PI/2,M);
    var n=Math.max(4,Math.round(2*zl/.55));
    if(k>0) B.aperture(x-wd/2,-zl+.3,x-wd/2,zl-.3,n,0,.42,.22);                                       // le porte delle celle sul cortile a ovest del corpo
    if(k<ali-1) B.aperture(x+wd/2,zl-.3,x+wd/2,-zl+.3,n,0,.42,.22);                                   // e su quello a est
  }
  [-1,1].forEach(function(q){ var z=q*(b-td/2);                                                       // i corpi di testata, con una fila di celle
    B.scatola(2*a,h,td,0,0,z,M).falde(2*a+.1,.35,td+.1,0,h,z,P.coppi,0,M); });
  for(k=0;k<nc;k++){ var x0=-a+wd+k*(wd+cw), x1=x0+cw, xc=(x0+x1)/2, nC=Math.max(4,Math.round(2*zl/.75));
    [x0+.42,x1-.42].forEach(function(xc2){ B.colonne(xc2,-zl+.42,xc2,zl-.42,nC,.48,.035,0,o.col||P.travertino); });      // o.col (5 dicembre 2026): il colore dei sostegni (caserme: pilastri di mattone, come a Ostia)
    [[x0+.21,.44],[x1-.21,.44]].forEach(function(s){ B.scatola(s[1],.05,2*zl-.4,s[0],.48,0,P.coppi); });      // il tetto basso del portico
    [-1,1].forEach(function(q){ B.colonne(x0+.84,q*(zl-.42),x1-.84,q*(zl-.42),Math.max(2,Math.round((cw-1.68)/.75)),.48,.035,0,o.col||P.travertino);
      B.scatola(cw-.84,.05,.44,xc,o.col?.47:.48,q*(zl-.21),P.coppi); });      // caserme (o.col, 5 dicembre 2026): 10 cm più basso, perché agli angoli il tetto non stia alla stessa quota di quello del lato lungo
    if(k===porta && o.portale){      /* 5 dicembre 2026 (giro 3 ter): le caserme non hanno più tutte il portale dei magazzini di Ostia. 'vestibolo': un fornice di mattone senza
         colonne, fra le porte di botteghe sulla facciata (la caserma dei vigili di Ostia, ostia-antica.org: «The main entrance was on the east side (vestibule 1). Here the facade is
         flanked by several small rooms that have been called bars»); 'casa': una porta di casa (l'excubitorium era una casa privata adattata, Platner e Ashby); 'arco': un fornice
         di mattone fra due pilastri, senza frontone (Castra Peregrina e Misenatium: le fonti non descrivono l'ingresso). Misure: schema. */
      var pz=-b-.005;
      if(o.portale==='casa'){ B.scatola(.24,.32,.04,xc,0,pz-.015,P.mattone).vano(xc,0,pz-.04,-1,0,.16,.26,true); }
      else { var lv=o.portale==='vestibolo'?.42:.5;
        B.scatola(lv+.2,.66,.08,xc,0,pz-.035,P.mattone).vano(xc,0,pz-.08,-1,0,lv,.55).vano(xc,0,-b+td+.075,1,0,lv,.55);
        if(o.portale==='arco') [-1,1].forEach(function(q){ B.scatola(.12,.72,.14,xc+q*(lv/2+.12),0,pz-.06,P.mattone); });
        else for(var j=1;j<=2;j++) [-1,1].forEach(function(q){ B.vano(xc+q*(lv/2+.1+j*.38),0,pz-.01,-1,0,.24,.3,true); }); }      // le botteghe ai lati del vestibolo
    } else if(k===porta){                                                                                     // il portale sulla testata verso -z, come agli Horrea Epagathiana: cornice di mattone, due semicolonne, frontone
      B.scatola(1.1,.72,.12,xc,0,-b-.06,P.mattone).vano(xc,0,-b-.125,-1,0,.42,.56).vano(xc,0,-b+td+.075,1,0,.42,.56);
      [-1,1].forEach(function(q){ B.cilindro(.05,.62,xc+q*.4,0,-b-.12,P.mattone); });
      B.falde(1.2,.2,.18,xc,.72,-b-.07,P.mattone,0,P.mattone);
    }
  }
}

/* Strigae dei Castra Nova (5 dicembre 2026, giro 3 ter; Liverani, Haynes, Bosman 2022: «strigae, dotate di portici su cui si aprivano le porte di accesso agli alloggi», «un piano
   superiore»; guardata la loro fig. 2, la ricostruzione: corpi lunghi a due piani in coppie, coi portici che si guardano). Prima erano un magazzino (horreum) coi corpi di testata
   ciechi verso la via. np coppie di corpi lunghi lungo z dentro a (mezza larghezza) e b (mezza lunghezza); in ogni coppia i portici di pilastri di mattone guardano il cortiletto
   di mezzo, le porte degli alloggi al pianterreno sotto il portico, le finestre del piano di sopra sui due lati lunghi e due per piano sulle testate. Misure, numero, finestre: schema. */
function strigae(B,a,b,np,o){
  o=o||{}; var wd=o.wd||.8, pd=o.pd||.3, g=o.g||1.2, h=o.h||.75, M=o.muro||P.mattone, passo=2*a/np, p, s, x, lato, xp, n=Math.max(4,Math.round(2*b/.55));
  for(p=0;p<np;p++) for(s=-1;s<=1;s+=2){ x=-a+(p+.5)*passo+s*(g/2+pd+wd/2); lato=-s; xp=x+lato*(wd/2);      // lato: verso il cortiletto della coppia
    B.scatola(wd,h,2*b,x,0,0,M).falde(2*b+.1,.25,wd+.1,x,h,0,P.coppi,PI/2,M);
    B.aperture(xp,lato>0?b-.3:-b+.3,xp,lato>0?-b+.3:b-.3,n,0,.26,.16);                                    // le porte degli alloggi, sotto il portico (aperture mette il vano a sinistra del verso: qui verso il cortiletto)
    [xp,x-lato*(wd/2)].forEach(function(xx,k){ var dir=k===0?lato:-lato; B.aperture(xx,dir>0?b-.3:-b+.3,xx,dir>0?-b+.3:b-.3,n,.45,.14,.1,true); });      // le finestre del piano di sopra, sui due lati lunghi
    [-1,1].forEach(function(q){ B.aperture(x-q*wd*.3,q*b,x+q*wd*.3,q*b,2,.1,.14,.1,true).aperture(x-q*wd*.3,q*b,x+q*wd*.3,q*b,2,.45,.14,.1,true); });      // due finestre per piano sulle testate
    var xc=x+lato*(wd/2+pd*.85), m=Math.max(3,Math.round(2*b/.75));
    B.colonne(xc,-b+.2,xc,b-.2,m,.36,.035,0,o.col||M);                                                  // i pilastri del portico
    B.scatola(pd+.04,.04,2*b,x+lato*(wd/2+pd/2),.36,0,P.coppi); }                                     // il tetto basso del portico
}
/* Caserme (5 dicembre 2026, giro 3 bis): ogni corpo sta su uno zoccolo di mattone la cui cima è appena sopra il suolo più alto sotto di lui (suSuolo), e scende fino al più basso:
   niente piani fermi, che abbassano la maglia del suolo per decine di metri attorno e cambierebbero le case vicine. X, Z, ry: il monumento; cx, cz, a, b: il corpo in coordinate del monumento. */
function suZoccolo(B,X,Z,ry,cx,cz,a,b,col,fn,giro){ var f=suSuolo(X,Z,ry), mn=1e9, mx=-1e9, u, v, h;
  for(u=-a;u<=a+1e-6;u+=a/5) for(v=-b;v<=b+1e-6;v+=b/5){ var c=Math.cos(giro||0), s=Math.sin(giro||0); h=f(cx+u*c+v*s,cz-u*s+v*c); mn=Math.min(mn,h); mx=Math.max(mx,h); }
  var y=mx+.03; B.scatola(2*a+.08,y-mn+.12,2*b+.08,cx,mn-.12,cz,col,giro||0); B.dentro(cx,y,cz,giro||0,fn); return y; }
function muroSu(B,X,Z,ry,x0,z0,x1,z1,h,sp,col){ var f=suSuolo(X,Z,ry), mn=1e9, mx=-1e9, L=Math.hypot(x1-x0,z1-z0), n=Math.max(2,Math.ceil(L/.5)), k;      // un muro diritto da (x0,z0) a (x1,z1), dal suolo più basso a h sopra il più alto
  for(k=0;k<=n;k++){ var q=f(x0+(x1-x0)*k/n,z0+(z1-z0)*k/n); mn=Math.min(mn,q); mx=Math.max(mx,q); }
  B.scatola(L,mx-mn+.1+h,sp,(x0+x1)/2,mn-.1,(z0+z1)/2,col,Math.atan2(-(z1-z0),x1-x0)); }
/* complessi su terreno in pendenza: ogni corpo poggia alla quota del suo punto */
function quota(x,z){ return Math.min(RM.h(x,z),RM.h(x+5,z),RM.h(x-5,z),RM.h(x,z+5),RM.h(x,z-5))-.1; }
function suTerreno(X,Z,ry){ var q=quota(X,Z), c=Math.cos(ry||0), s=Math.sin(ry||0); return function(lx,lz){ return RM.h(X+lx*c+lz*s,Z-lx*s+lz*c)-q; }; }
/* come suTerreno, ma col suolo com'è disegnato (RM.hSuolo: verso il fiume la riva scende più di RM.h). 3 dicembre 2026, per il piazzale del mausoleo di Adriano e il lastricato del Colosseo */
/* 5 dicembre 2026 (giro 3 ter, passo 6, riserva 617): la quota da cui si misura è quella del gruppo del monumento che sta in (X, Z) (o.quota-.05 nel ciclo in fondo al file), non
   quota(X, Z), il minimo di RM.h in 50 m: fuori da PENDIO il gruppo sta a RM.hGrezza del centro meno 10 cm, e zoccoli e muri restavano sospesi fino a 4,8 m (torri di Leone IV, excubitorium) */
function baseGruppo(X,Z){ var b=null; M.forEach(function(o){ if(b==null&&o.x===X&&o.z===Z&&!o.come&&o.quota!=null) b=o.quota-.05; }); return b!=null?b:quota(X,Z); }
function suSuolo(X,Z,ry){ var q=baseGruppo(X,Z), c=Math.cos(ry||0), s=Math.sin(ry||0); return function(lx,lz){ var wx=X+lx*c+lz*s, wz=Z-lx*s+lz*c; return (RM.hSuolo?RM.hSuolo(wx,wz):RM.h(wx,wz))-q; }; }
/* Giro A (5 dicembre 2026): una scala che poggia sul terreno disegnato, gradino per gradino, con la stessa regola delle Scale Gemonie (giro 2 ter): l'alzata è sempre la stessa
   (20 cm), la pedata cambia col pendio, ogni gradino sta 10 cm sopra il terreno del mezzo (sul pendio di traverso la sponda a monte entra nel terreno al più 60 cm: la scala
   è tagliata nel pendio), il primo parte dal suolo. Senza parapetti: i fianchi sono un
   riempimento fino a terra. Q: il tracciato [x,z] dal PIEDE al CAPO, nel riferimento in cui si disegna; hs(x,z): il suolo disegnato meno la quota del gruppo; opz.fino: la quota a
   cui deve arrivare il capo (un piano), raggiunta salendo con pedate di 30 cm; opz.mat e opz.riemp: pedate e fianchi. Restituisce la quota dell'ultimo gradino. */
function scalaSuolo(B,Q,lato,hs,opz){ opz=opz||{}; var A=.02, DS=.005, i, j, k, L=0, t=[0], nn=[], mm=[], mat=opz.mat||P.travertino, riemp=opz.riemp||P.tufo;
  for(i=0;i<Q.length-1;i++){ var dx=Q[i+1][0]-Q[i][0], dz=Q[i+1][1]-Q[i][1], l=Math.hypot(dx,dz); L+=l; t.push(L); nn.push([-dz/l,dx/l]); }
  for(i=0;i<Q.length;i++){ var a=nn[Math.max(0,i-1)], b=nn[Math.min(nn.length-1,i)], dd=1+a[0]*b[0]+a[1]*b[1]; mm.push([(a[0]+b[0])/dd,(a[1]+b[1])/dd]); }      // lo spigolo a ugnatura ai gomiti
  function E(s,off){ for(j=0;j<nn.length-1&&s>t[j+1];j++); var u=Math.min(1,Math.max(0,(s-t[j])/(t[j+1]-t[j]))), p=Q[j], q=Q[j+1];
    return [(p[0]+off*mm[j][0])*(1-u)+(q[0]+off*mm[j+1][0])*u, (p[1]+off*mm[j][1])*(1-u)+(q[1]+off*mm[j+1][1])*u, j]; }
  function V(s,off,yy){ var e=E(s,off); return [e[0],yy,e[1]]; }
  var n=Math.ceil(L/DS), pr=-1e9, y0=null, camp=[], gr=[], g=null, prec=null, HE=[], s0=1e9, TG=opz.taglio==null?.06:opz.taglio;
  for(k=0;k<n;k++){ var s=(k+.5)*L/n, c=E(s,0), e1=E(s,lato), e2=E(s,-lato), h0=hs(c[0],c[1]), h1=hs(e1[0],e1[1]), h2=hs(e2[0],e2[1]); HE.push([Math.max(h0,h1-TG,h2-TG)+.01,h0,h1,h2]); }      // 10 cm sopra il suolo sul mezzo; sul pendio di traverso la sponda a monte entra nel terreno fino a 60 cm (la scala è tagliata nel pendio; opz.taglio cambia questo limite, 0 = la scala sta tutta sopra il suolo)
  var kF=A/.03; if(opz.fino!=null) while(kF<A/.015&&opz.fino-L*kF>HE[0][0]) kF*=1.08;      // la salita al piano del capo: pedate di 30 cm, più corte (fino a 15 cm) se il tracciato non basta
  for(k=0;k<n;k++){ var s=(k+.5)*L/n, c=E(s,0), h0=HE[k][1], h1=HE[k][2], h2=HE[k][3];
    var he=HE[k][0]; if(opz.fino!=null) he=Math.max(he,opz.fino-(L-s)*kF);      // verso il capo la scala sale al piano
    pr=Math.max(pr,he); if(y0===null) y0=pr;
    camp.push([s,y0+Math.ceil((pr-y0)/A-1e-6)*A,c[2],Math.min(h0,h1)-.05,Math.min(h0,h2)-.05]); }
  camp.forEach(function(c,k){ var sa=k*L/n, sb=(k+1)*L/n; if(g&&g.y===c[1]&&g.j===c[2]){ g.sb=sb; g.bs=Math.min(g.bs,c[3]); g.bd=Math.min(g.bd,c[4]); } else { g={sa:sa,sb:sb,y:c[1],j:c[2],bs:c[3],bd:c[4]}; gr.push(g); } });
  gr.forEach(function(g,ig){ var y=g.y, p0=prec?prec.y:Math.min(g.bs,g.bd), La=g.sa, Lb=g.sb, dB=ig<gr.length-1?gr[ig+1].y-y:0, dA=prec?y-p0:0;      // dA, dB: parte 0 bis (B.quadS in js/costruttore.js), da lontano la scala diventa il piano dei cigli
    B.quadS(V(La,lato,y),V(Lb,lato,y),V(Lb,-lato,y),V(La,-lato,y),mat,0,dB,dB,0,true);                                       // la pedata
    if(y>p0+1e-4) B.quadS(V(La,-lato,p0),V(La,lato,p0),V(La,lato,y),V(La,-lato,y),mat,dA,dA,0,0);                       // l'alzata (al primo gradino, dal suolo)
    prec=g; });
  /* i fianchi, fino a terra: una guancia a piano inclinato per tratti di più gradini, col ciglio sopra gli spigoli dei gradini (al più 45 cm sopra la pedata), come le guance
     delle scale dei templi; prima un riempimento per ogni gradino (4 triangoli per gradino: il peso, giro A) */
  [[lato,'bs'],[-lato,'bd']].forEach(function(F){ var a=0, b, m=.005, k2, ok;
    while(a<gr.length){ var A0=gr[a], ya=A0.y+m, pend=0; b=a;      // il ciglio passa per gli spigoli dei gradini e prosegue con la stessa pendenza sull'ultima pedata
      for(var c2=a+1;c2<gr.length&&gr[c2].j===A0.j;c2++){ var pc=(gr[c2].y-A0.y)/Math.max(1e-6,gr[c2].sa-A0.sa); ok=true;
        for(k2=a;k2<=c2&&ok;k2++){ var gk=gr[k2], lA=ya+pc*(gk.sa-A0.sa), lB=ya+pc*(gk.sb-A0.sa); if(lA<gk.y+m-1e-6||lB-gk.y-m>.045) ok=false; }
        if(!ok) break; b=c2; pend=pc; }
      var La=A0.sa, Lb=gr[b].sb, yA=ya, yB=b>a?ya+pend*(Lb-La):ya, bA=A0[F[1]], bB=gr[b][F[1]], dB=0;
      for(k2=a;k2<=b;k2++){ var gq=gr[k2]; [gq.sa,gq.sb].forEach(function(sx){ dB=Math.max(dB,bA+(bB-bA)*(sx-La)/Math.max(1e-6,Lb-La)-gq[F[1]]); }); }
      bA-=dB; bB-=dB;      // il piede della guancia: una retta sotto il suolo di tutti i gradini del tratto
      if(Math.max(yA-bA,yB-bB)>1e-3){ if(F[0]>0) B.quad(V(La,F[0],bA),V(Lb,F[0],bB),V(Lb,F[0],yB),V(La,F[0],yA),riemp); else B.quad(V(Lb,F[0],bB),V(La,F[0],bA),V(La,F[0],yA),V(Lb,F[0],yB),riemp); }
      a=b+1; } });
  var e0=E(0,0), qa=Q[Q.length-2], qb=Q[Q.length-1], ql=Math.hypot(qb[0]-qa[0],qb[1]-qa[1]), sp=[[e0[0],hs(e0[0],e0[1]),e0[1]]];      // il piede: il suolo sul mezzo del primo gradino
  gr.forEach(function(g){ var e=E((g.sa+g.sb)/2,0); sp.push([e[0],g.y,e[1]]); }); sp.push([qb[0]+(qb[0]-qa[0])/ql*.06,prec.y,qb[1]+(qb[1]-qa[1])/ql*.06]); B.scala(sp,lato);      // la scala per il collaudo; il capo 60 cm oltre la fine, sul piano dove si arriva
  return prec.y; }
/* Statue a tutto tondo (23 novembre 2026; prima erano blocchi, e da vicino il Colosso sembrava un giocattolo). Un arto è un tronco di cono fra due punti qualsiasi, con una sfera
   al giunto d'arrivo; un uomo in piedi e un cavallo col muso verso +z si fanno con quelli. s=1 è la grandezza naturale (cavallo lungo 2,2 m, uomo alto 1,85). Le pose sono indicative. */
var SU=new THREE.Vector3(0,1,0);
function arto(B,a,b,r0,r1,col,lati,giunto){
  var d=new THREE.Vector3(b[0]-a[0],b[1]-a[1],b[2]-a[2]), L=d.length(), g=new THREE.CylinderGeometry(r1,r0,L,lati||7,1);
  g.applyMatrix4(new THREE.Matrix4().makeRotationFromQuaternion(new THREE.Quaternion().setFromUnitVectors(SU,d.normalize()))); g.translate((a[0]+b[0])/2,(a[1]+b[1])/2,(a[2]+b[2])/2); B.geo(g,col);
  if(giunto!==false) B.geo(new THREE.SphereGeometry(r1*1.03,lati||7,5).translate(b[0],b[1],b[2]),col);
  return B;
}
/* Una pelle liscia tesa su una fila di anelli ovali [x, y, z, raggio di lato, raggio in profondità]: ogni anello sta di traverso alla linea che unisce i centri, così la stessa
   funzione fa un torso, una gamba o un braccio piegato. Le normali sono quelle dei vertici, quindi la superficie non mostra spigoli: serve per le statue grandi (il Colosso).
   opz.sudd: fra un anello e l'altro se ne mettono altri, su una curva morbida (Catmull-Rom); opz.muscoli: rigonfiamenti (o solchi, con h negativo) sulla pelle, ciascuno
   {t: dove lungo la fila, in numero d'anello (2.5 = a metà fra il terzo e il quarto); wt: quanto è lungo, in anelli; dir: verso che parte guarda, nel mondo; wa: quanto è largo, in
   radianti; h: di quanto alza la pelle, in frazione del raggio}; opz.forza moltiplica tutti i rilievi; opz.patina scurisce gli incavi e schiarisce le sporgenze, come il bronzo
   vecchio, lucido dove sporge e scuro nelle pieghe: senza, su una superficie di un colore solo, in ombra i muscoli non si leggono. */
function pelle(B,anelli,col,lati,opz){
  opz=opz||{}; var n=lati||12, sudd=opz.sudd||1, mus=(opz.muscoli||[]).map(function(q){ var d=new THREE.Vector3(q.dir[0],q.dir[1],q.dir[2]).normalize(); return {t:q.t,wt:q.wt,d:d,wa:q.wa,h:q.h*(opz.forza||1)}; }), pat=opz.patina||0, tin=[];
  var fini=[], i, j, k, m0=anelli.length;
  function cr(a,b,c,d,u){ return .5*((2*b)+(-a+c)*u+(2*a-5*b+4*c-d)*u*u+(-a+3*b-3*c+d)*u*u*u); }
  for(i=0;i<m0-1;i++) for(k=0;k<sudd;k++){ var u=k/sudd, A=anelli[Math.max(0,i-1)], Bq=anelli[i], Cq=anelli[i+1], D=anelli[Math.min(m0-1,i+2)], r=[];
    for(j=0;j<5;j++){ var f=function(q){ return q[j]==null?q[3]:q[j]; }; r.push(cr(f(A),f(Bq),f(Cq),f(D),u)); } r[3]=Math.max(.0005,r[3]); r[4]=Math.max(.0005,r[4]); r.push(i+u); fini.push(r); }
  var ult=anelli[m0-1]; fini.push([ult[0],ult[1],ult[2],ult[3],ult[4]==null?ult[3]:ult[4],m0-1]);
  var m=fini.length, pos=[], idx=[], T=new THREE.Vector3(), U=new THREE.Vector3(), V=new THREE.Vector3(), X=new THREE.Vector3(1,0,0), W=new THREE.Vector3();
  for(i=0;i<m;i++){ var p=fini[i], q0=fini[Math.max(0,i-1)], q1=fini[Math.min(m-1,i+1)];
    T.set(q1[0]-q0[0],q1[1]-q0[1],q1[2]-q0[2]).normalize(); U.copy(X).addScaledVector(T,-X.dot(T)).normalize(); V.crossVectors(T,U);
    for(j=0;j<n;j++){ var an=2*Math.PI*j/n, c=Math.cos(an), d=Math.sin(an), g=1;
      if(mus.length){ W.copy(U).multiplyScalar(c).addScaledVector(V,d);
        for(k=0;k<mus.length;k++){ var mq=mus[k], dt=(p[5]-mq.t)/mq.wt; if(dt>2.6||dt<-2.6) continue; var da=Math.acos(Math.max(-1,Math.min(1,W.dot(mq.d))))/mq.wa; if(da>2.6) continue; g+=mq.h*Math.exp(-dt*dt-da*da); } }
      if(pat){ var lu=Math.max(.42,Math.min(1.2,g>1?1+pat*.45*(g-1):1+pat*2.2*(g-1))); tin.push(col.r*lu,col.g*lu,col.b*lu); }      // gli incavi scuriscono molto più di quanto le sporgenze schiariscano
      c*=p[3]*g; d*=p[4]*g; pos.push(p[0]+U.x*c+V.x*d,p[1]+U.y*c+V.y*d,p[2]+U.z*c+V.z*d); } }
  for(i=0;i<m-1;i++) for(j=0;j<n;j++){ var a0=i*n+j, a1=i*n+(j+1)%n; idx.push(a0,a1,a0+n,a1,a1+n,a0+n); }
  [0,m-1].forEach(function(kk,fine){ var ce=pos.length/3; pos.push(fini[kk][0],fini[kk][1],fini[kk][2]);      // i due capi, chiusi
    if(pat) tin.push(col.r,col.g,col.b);
    for(j=0;j<n;j++){ var x=kk*n+j, y=kk*n+(j+1)%n; if(fine) idx.push(x,y,ce); else idx.push(y,x,ce); } });
  var geo=new THREE.BufferGeometry(); geo.setAttribute('position',new THREE.Float32BufferAttribute(pos,3)); if(pat) geo.setAttribute('color',new THREE.Float32BufferAttribute(tin,3));
  geo.setIndex(idx); geo.computeVertexNormals(); return B.geo(geo,col);
}
function palla(B,r,x,y,z,col,sx,sy,sz,lati){ return B.geo(new THREE.SphereGeometry(r,lati||8,6).scale(sx||1,sy||1,sz||1).translate(x,y,z),col); }
function cavallo(B,x,y,z,ry,s,col){ return B.dentro(x,y,z,ry,function(){
  var u=s*.01;                                                                                                   // un centimetro di statua
  palla(B,3.6*u,0,12.3*u,0,col,.95,1,2.25,10);                                                                   // tronco
  palla(B,3.2*u,0,12.9*u,-4.6*u,col,1,1.05,1.1); palla(B,3.1*u,0,12.6*u,4.6*u,col,1,1.05,1.1);                   // groppa e petto
  arto(B,[0,13.5*u,5.5*u],[0,19.4*u,8.6*u],3*u,1.9*u,col,7);                                                     // collo
  arto(B,[0,19.6*u,8.4*u],[0,16.6*u,13*u],2*u,1.15*u,col,6);                                                     // testa, il muso in avanti e in basso
  arto(B,[0,20.6*u,8*u],[0,21.6*u,7.6*u],.5*u,.2*u,col,4,false);                                                 // orecchie, accennate
  [[-1,1],[1,1],[-1,-1],[1,-1]].forEach(function(q,n){ var zx=q[1]*5.2*u, xx=q[0]*2.1*u, gin=zx+(q[1]<0?-.9*u:.3*u);      // zampe: una anteriore sollevata
    if(n===0){ arto(B,[xx,11*u,zx],[xx,7*u,zx+2.6*u],1.5*u,1.05*u,col,6); arto(B,[xx,7*u,zx+2.6*u],[xx,3.4*u,zx+1.2*u],1*u,.8*u,col,6); }
    else { arto(B,[xx,11*u,zx],[xx,5.6*u,gin],1.6*u,1*u,col,6); arto(B,[xx,5.6*u,gin],[xx,.2*u,zx],.95*u,.85*u,col,6,false); } });
  arto(B,[0,13.4*u,-7.6*u],[0,6.5*u,-9.6*u],1.1*u,.5*u,col,5,false);                                             // coda
}); }
function uomo(B,x,y,z,s,col,ry){ return B.dentro(x,y,z,ry||0,function(){
  var u=s*.01;
  [-1,1].forEach(function(k){ arto(B,[k*1.5*u,0,0],[k*1.7*u,9.2*u,0],.95*u,1.45*u,col,6,false); });               // gambe
  arto(B,[0,8.6*u,0],[0,12.2*u,0],2.5*u,2.2*u,col,8,false); arto(B,[0,12.2*u,0],[0,15.2*u,0],2.2*u,2.85*u,col,8,false);      // bacino e vita, torace
  palla(B,3*u,0,15.1*u,0,col,1.05,.5,.72);                                                                       // spalle
  [-1,1].forEach(function(k){ arto(B,[k*3.1*u,15*u,0],[k*3.6*u,11.4*u,.3*u],.95*u,.8*u,col,6); arto(B,[k*3.6*u,11.4*u,.3*u],[k*3.4*u,8.4*u,1.2*u],.78*u,.65*u,col,6); });   // braccia lungo i fianchi
  arto(B,[0,15.4*u,0],[0,16.6*u,0],.85*u,.8*u,col,6,false); palla(B,1.25*u,0,17.5*u,.1*u,col,1,1.15,1.08);        // collo e testa
}); }
RM.cavalloStatua=cavallo;      // per le figure delle scene (RM.figura.cavaliere in js/vita.js)
RM.pelle=pelle;      // per i protagonisti delle scene (ritratto in js/scene-tappe.js)
/* La statua equestre di Marco Aurelio (27 novembre 2026; l'utente: «La statua equestre di Marco Aurelio ponila nella zona più probabile»). Fonti in coda a src/testi/topografia-fonti.md.
   Musei Capitolini (scheda MC3247 e scheda didattica in PDF, lette quel giorno): bronzo dorato, 176-180 d.C., alta 4,24 m; la zampa anteriore destra piegata e sollevata, la sinistra
   tesa a terra, delle posteriori la sinistra più avanzata, tutte e due a terra; la testa del cavallo un poco girata a destra e piegata in basso; niente sella rigida ma strati di stoffa
   che scendono fino al basso ventre; l'imperatore con la testa girata verso il braccio destro, alzato all'altezza della spalla con le dita aperte; il sinistro piegato in basso teneva
   le redini, perdute; barba e capelli folti e ricci; tunica corta a mezze maniche con la cintura, mantello fermato sulla spalla destra che ricade sul petto e scende lungo la schiena
   sul dorso del cavallo, dai due lati; calzari, non stivali. Lunga 3,87 m dalla coda al muso (it.wikipedia, da Argan 1989). Forme e pose guardando due fotografie di Wikimedia
   Commons, il 27 novembre 2026: «Rome Capitoline Marcus Aurelius statue original.jpg» (l'originale, da vicino) e «Equestrian statue of Marcus Aurelius, Rome.jpg» (la copia in piazza).
   Le misure qui sotto sono quelle di un cavallo e di un uomo veri, in metri; F le porta a 1,6 volte, che dà la lunghezza e l'altezza della fonte. Il basamento è uno schema: quello
   antico non si conosce (l'ovale di oggi è di Michelangelo). Il cavallo guarda +z; la sua destra è -x. Circa 8.700 triangoli col basamento. */
function marcoAurelio(B){
  var B0=B, BR=P.bronzo, F=.16, Y0=.2, k;
  B=Object.create(B0); B.geo=function(g,c){      // tutto dello stesso bronzo dorato, ma col tipo delle statue (P.statua: niente conci, crepe né crolli)
    if(!g.attributes.color){ var n=g.attributes.position.count, a=new Float32Array(n*3); for(var i=0;i<n;i++){ a[i*3]=BR.r; a[i*3+1]=BR.g; a[i*3+2]=BR.b; } g.setAttribute('color',new THREE.BufferAttribute(a,3)); }
    return B0.geo.call(this,g,P.statua); };
  function f(l){ return l.map(function(q){ return [q[0]*F,q[1]*F+Y0,q[2]*F,q[3]*F,(q[4]==null?q[3]:q[4])*F]; }); }
  function p(x,y,z){ return [x*F,y*F+Y0,z*F]; }
  function pz(r,x,y,z,sx,sy,sz,lati){ return palla(B,r*F,x*F,y*F+Y0,z*F,BR,sx,sy,sz,lati||6); }
  function dito(l,r){ for(var q=0;q<l.length-1;q++) arto(B,p(l[q][0],l[q][1],l[q][2]),p(l[q+1][0],l[q+1][1],l[q+1][2]),r*F*(1-.15*q),r*F*(1-.15*(q+1)),BR,5,false); }
  function solchi(t0,t1,passo,dir,wa,h){ var o=[]; for(var t=t0;t<=t1;t+=passo) o.push({t:t,wt:passo*.4,dir:dir,wa:wa,h:h}); return o; }      // pieghe o ciocche di traverso
  B0.scatola(.27,Y0-.02,.5,0,0,-.01,P.marmo).scatola(.3,.025,.53,0,Y0-.025,-.01,P.marmo).scatola(.3,.025,.53,0,0,-.01,P.marmo);      // il basamento (schema: 2 m, di marmo), con la cornice in alto e lo zoccolo
  /* il corpo del cavallo: massiccio, la groppa tonda, il petto largo */
  var MC=[{t:3.5,wt:4,dir:[0,1,0],wa:.22,h:-.035}];      // il solco della schiena
  [-1,1].forEach(function(q){ MC.push({t:1.9,wt:.9,dir:[q,.35,-.2],wa:.55,h:.09},{t:6.1,wt:.8,dir:[q,.25,.3],wa:.55,h:.1},{t:5.3,wt:.35,dir:[q,-.1,0],wa:.5,h:-.05},{t:4,wt:1.6,dir:[q*.6,-.8,0],wa:.4,h:.05}); });      // le cosce, le spalle col loro margine, il ventre
  pelle(B,f([[0,1.2,-.99,.05,.06],[0,1.21,-.91,.2,.24],[0,1.18,-.72,.29,.34],[0,1.15,-.45,.31,.37],[0,1.12,-.12,.3,.38],[0,1.13,.2,.305,.39],[0,1.18,.48,.31,.4],[0,1.22,.7,.25,.33],[0,1.26,.83,.1,.16]]),BR,20,{sudd:2,patina:2.2,muscoli:MC});
  /* il collo arcuato e grosso, con la criniera a ciocche sulla cresta */
  var MN=[{t:1.6,wt:2.2,dir:[0,.6,-.8],wa:.5,h:.14}]; for(k=0;k<7;k++) MN.push({t:.5+k*.45,wt:.18,dir:[0,.6,-.8],wa:.7,h:-.07});
  pelle(B,f([[0,1.3,.46,.22,.31],[0,1.48,.56,.23,.31],[0,1.7,.64,.21,.27],[0,1.88,.7,.175,.22],[-.01,2.0,.74,.14,.17]]),BR,16,{sudd:2,patina:2.2,muscoli:MN});
  /* la testa: un poco girata a destra (-x) e piegata in basso; la bardatura a doppie cinghie (solchi tutt'attorno) */
  pelle(B,f([[-.01,2.07,.74,.13,.17],[-.03,1.94,.83,.125,.17],[-.05,1.81,.9,.105,.145],[-.065,1.69,.95,.09,.12],[-.075,1.6,.98,.085,.105],[-.08,1.54,.99,.04,.05]]),BR,14,{sudd:2,patina:2,
    muscoli:[{t:1.2,wt:.12,dir:[0,1,0],wa:3,h:-.06},{t:1.45,wt:.12,dir:[0,1,0],wa:3,h:-.06},{t:3.3,wt:.12,dir:[0,1,0],wa:3,h:-.07},{t:.9,wt:.4,dir:[-1,0,0],wa:.5,h:.08},{t:.9,wt:.4,dir:[1,0,0],wa:.5,h:.08}]});
  [-1,1].forEach(function(q){ pz(.034,-.035+q*.12,1.95,.86,.7,1,1.1); arto(B,p(-.01+q*.06,2.1,.73),p(-.01+q*.09,2.29,.68),.038*F,.008*F,BR,5,false); pz(.025,-.075+q*.05,1.58,1.0,1,.8,.8); });      // gli occhi, le orecchie, le narici
  pz(.055,-.015,2.15,.77,1,1.4,.9);                                                                                  // il ciuffo sulla fronte, alzato fra le orecchie
  /* le zampe: anteriore sinistra tesa a terra, anteriore destra piegata e alzata; posteriori a terra, la sinistra più avanti */
  function zampa(l){ pelle(B,f(l.map(function(q){ return [q[0],q[1],q[2],q[3]*1.18,(q[4]==null?q[3]:q[4])*1.18]; })),BR,10,{sudd:2,patina:1.6}); }      // zampe robuste, come nella statua
  zampa([[.17,1.03,.58,.11,.14],[.17,.8,.6,.085,.1],[.17,.56,.61,.07],[.17,.46,.61,.052],[.17,.22,.62,.042],[.17,.13,.63,.055],[.17,.04,.66,.06,.07],[.17,0,.67,.064]]);
  zampa([[-.17,1.03,.62,.11,.14],[-.17,.86,.78,.088,.1],[-.17,.74,.92,.07],[-.17,.69,.97,.06],[-.17,.56,.92,.043],[-.17,.4,.85,.042],[-.17,.33,.8,.055],[-.17,.27,.72,.06,.07],[-.17,.25,.69,.05]]);
  [[-1,0],[1,.12]].forEach(function(q){ var x=q[0]*.17, dz=q[1];
    zampa([[x,1.06,-.58+dz*.5,.13,.17],[x,.8,-.52+dz*.6,.1,.12],[x,.58,-.74+dz,.07,.08],[x,.5,-.8+dz,.062],[x,.3,-.76+dz,.044],[x,.13,-.72+dz,.04],[x,.07,-.7+dz,.055],[x,.02,-.67+dz,.06,.07],[x,0,-.66+dz,.064]]); });
  pelle(B,f([[0,1.25,-.93,.07,.08],[0,1.12,-1.05,.09,.1],[0,.88,-1.12,.1,.09],[0,.62,-1.1,.08,.06],[0,.45,-1.06,.035]]),BR,10,{sudd:2,patina:2,muscoli:solchi(.3,4,.35,[0,0,-1],.5,-.12)});      // la coda, a ciocche
  /* la gualdrappa: strati di stoffa sul dorso che scendono fino al basso ventre, con l'orlo a frange (solchi) */
  pelle(B,f([[0,1.1,-.3,.25,.25],[0,1.21,-.25,.318,.33],[0,1.22,.08,.318,.34],[0,1.24,.36,.315,.325],[0,1.13,.42,.27,.27]]),BR,24,{sudd:2,patina:2,muscoli:[-1,1].map(function(q){ return {t:2,wt:3,dir:[q,-.75,0],wa:.25,h:.04}; })});
  /* il cavaliere: senza staffe, le gambe lungo i fianchi; tunica corta con la cintura */
  pelle(B,f([[0,1.55,.1,.18,.14],[0,1.67,.1,.22,.165],[0,1.82,.12,.21,.145],[0,1.98,.13,.235,.15],[0,2.1,.13,.245,.14],[0,2.19,.13,.15,.105]]),BR,16,{sudd:2,patina:2.4,
    muscoli:[{t:1.95,wt:.2,dir:[0,0,1],wa:3,h:.06},{t:2.2,wt:.12,dir:[0,0,1],wa:3,h:-.05}].concat(solchi(.4,4.4,.4,[0,0,1],.35,-.05))});      // la cintura annodata e le pieghe della tunica
  [-1,1].forEach(function(q){
    pelle(B,f([[q*.1,1.63,.08,.11],[q*.2,1.55,.18,.105,.1],[q*.31,1.4,.3,.085]]),BR,10,{sudd:2,patina:2,muscoli:solchi(.5,2,.5,[0,1,0],.6,-.08)});      // la coscia, con l'orlo della tunica
    pz(.08,q*.31,1.4,.3,1,1,1,8);                                                                                   // il ginocchio
    pelle(B,f([[q*.31,1.4,.3,.07],[q*.33,1.2,.25,.06],[q*.335,1.02,.19,.042],[q*.335,.96,.21,.046,.04],[q*.335,.92,.31,.035,.025]]),BR,10,{sudd:2,patina:1.6});      // la gamba e il piede coi calzari, che pende lungo il fianco
  });
  arto(B,p(0,2.17,.13),p(-.01,2.3,.15),.06*F,.055*F,BR,8,false);                                                    // il collo
  /* la testa, girata verso il braccio alzato: il volto; la barba folta che scende oltre il mento; i capelli ricci a ciocche tonde */
  var MT=[{t:2.6,wt:.4,dir:[-.25,0,1],wa:.7,h:.08}]; [-1,1].forEach(function(q){ MT.push({t:2.3,wt:.25,dir:[-.25+q*.4,0,.9],wa:.25,h:-.12}); });
  pelle(B,f([[-.02,2.24,.15,.06],[-.02,2.27,.155,.088,.095],[-.02,2.34,.15,.1,.11],[-.02,2.42,.145,.1,.11],[-.02,2.48,.14,.08,.09],[-.02,2.51,.14,.03]]),BR,18,{sudd:3,patina:2,muscoli:MT});
  pelle(B,f([[-.05,2.36,.24,.012,.01],[-.055,2.34,.265,.02,.02],[-.058,2.32,.27,.018,.014]]),BR,6,{sudd:1});      // il naso
  [-1,1].forEach(function(q){ pz(.016,-.05+q*.04,2.39,.24,1,.8,.6); });                                              // gli occhi, sporgenti
  pelle(B,f([[-.035,2.17,.2,.035,.03],[-.035,2.21,.2,.075,.065],[-.03,2.27,.185,.098,.08],[-.025,2.33,.165,.1,.075],[-.02,2.37,.15,.09,.06]]),BR,16,{sudd:3,patina:3,muscoli:solchi(.6,4,.45,[0,0,1],.7,-.12)});      // la barba, che segue la mascella e scende oltre il mento
  for(k=0;k<22;k++){ var ac=k*2.39996, yc=2.42+.07*Math.sin(k*1.7)*(k%3?1:.4); if(Math.cos(ac)>-.1&&yc<2.47) continue;      // i riccioli dei capelli: sulla nuca, sulla calotta e sopra la fronte, non sulle guance (la barba ha le sue ciocche nei solchi)
    pz(.024,-.02+Math.sin(ac)*.088,yc,.14+Math.cos(ac)*.092,1,1,1); }
  pz(.085,-.02,2.48,.13,1,.5,1.05,10);                                                                               // la calotta dei capelli
  /* il braccio destro: alzato in avanti e di lato, all'altezza della spalla e un poco più su, la mano aperta con le dita non tese; la manica corta della tunica */
  pelle(B,f([[-.2,2.11,.13,.075],[-.3,2.12,.17,.072],[-.39,2.13,.21,.062]]),BR,10,{sudd:2,patina:2,muscoli:solchi(.5,1.6,.4,[0,1,0],.8,-.06)});
  pelle(B,f([[-.39,2.13,.21,.058],[-.49,2.17,.28,.05],[-.58,2.24,.36,.042],[-.63,2.3,.41,.034]]),BR,10,{sudd:2,patina:1.6});
  pelle(B,f([[-.63,2.3,.41,.032,.021],[-.645,2.35,.44,.047,.021],[-.655,2.4,.46,.044,.019]]),BR,8,{sudd:1});      // il palmo, girato in avanti
  for(k=0;k<4;k++){ var xd=-.635-(k-1.5)*.022; dito([[xd,2.41,.46],[xd-(k-1.5)*.008,2.46,.475],[xd-(k-1.5)*.012,2.5,.49]],.0115); }      // le dita, aperte e appena piegate
  dito([[-.62,2.35,.44],[-.59,2.39,.47],[-.58,2.42,.49]],.0125);                                                        // il pollice
  /* il braccio sinistro: piegato in basso, la mano chiusa a metà, col palmo in su (le redini sono perdute) */
  pelle(B,f([[.2,2.1,.12,.07],[.24,1.97,.11,.065],[.27,1.84,.1,.055]]),BR,10,{sudd:2,patina:2});
  pelle(B,f([[.27,1.84,.1,.05],[.25,1.79,.22,.045],[.21,1.75,.35,.035]]),BR,10,{sudd:2,patina:1.6});
  pz(.04,.2,1.75,.39,1,.7,1.2);                                                                                       // la mano
  /* il mantello: fermato sulla spalla destra, ricade sul petto in un rotolo morbido; dietro scende lungo la schiena e si posa sul dorso del cavallo, dai due lati */
  pelle(B,f([[-.21,2.15,.16,.04],[-.12,2.08,.27,.05],[0,1.99,.29,.052],[.12,1.97,.26,.05],[.2,2.03,.18,.045],[.22,2.12,.08,.04]]),BR,10,{sudd:3,patina:2.6,muscoli:solchi(.5,4.5,.5,[0,1,0],.9,-.12)});
  pz(.035,-.2,2.15,.15,1,1,1,8);                                                                                      // la fibbia sulla spalla destra
  pelle(B,f([[0,2.14,.04,.17,.05],[0,1.97,-.01,.23,.06],[0,1.77,-.04,.25,.065],[0,1.62,-.08,.26,.06],[0,1.54,-.1,.2,.04]]),BR,14,{sudd:2,patina:2.6,muscoli:[-3,-1.5,0,1.5,3].map(function(q){ return {t:2,wt:3,dir:[q*.18,0,-1],wa:.12,h:-.25}; })});
  pelle(B,f([[0,1.3,-.15,.14,.12],[0,1.29,-.24,.31,.23],[0,1.29,-.45,.322,.235],[0,1.27,-.62,.31,.22],[0,1.25,-.7,.14,.1]]),BR,18,{sudd:2,patina:2.6,muscoli:[-.6,-.35,-.12,.12,.35,.6].map(function(q){ return {t:2,wt:2.5,dir:[q,.3,0],wa:.18,h:-.12}; })});      // sul dorso del cavallo, con le pieghe che scendono
}
/* Un muro dritto lungo x locale, da x0 a x1, spesso sp (centrato su z=0), nella fascia di quote [y0, y1], con buchi veri anche uno sopra l'altro (29 novembre 2026, basilica di
   Massenzio: porte sotto finestre, che muroForato non sa fare). buchi: [[x del centro, larghezza, quota del piede, quota della cima]…]; la cima è un arco a tutto sesto se il buco
   è più alto di 0,6 volte la sua larghezza. Un muro tagliato in due fasce (la parte alta che lo spaccato toglie) si fa con due chiamate: i buchi si tagliano sulla fascia. */
function parete(B,x0,x1,sp,y0,y1,buchi,col){
  var z=sp/2, xs=[x0,x1], k;
  buchi=(buchi||[]).map(function(b){ var a=b[1]/2; return {c:b[0],a:a,yb:b[2],yt:b[3],arco:(b[3]-b[2])>b[1]*.6,n:!RM.piccolo&&b[1]>.3?12:6}; });      // giro 4c: 12 tratti sul PC per gli archi oltre i 3 m (ingressi degli atri, finestroni), 6 per gli altri e sul telefono
  function cima(b,x){ if(!b.arco) return b.yt; var d=Math.min(b.a,Math.abs(x-b.c)); return b.yt-b.a+Math.sqrt(Math.max(0,b.a*b.a-d*d)); }
  buchi.forEach(function(b){ xs.push(b.c-b.a,b.c+b.a); if(b.arco) for(k=1;k<b.n;k++) xs.push(b.c-b.a*Math.cos(Math.PI*k/b.n)); });
  xs=xs.filter(function(x){ return x>=x0-1e-6&&x<=x1+1e-6; }).sort(function(p,q){ return p-q; });
  function cl(y){ return Math.max(y0,Math.min(y1,y)); }
  for(var i=0;i<xs.length-1;i++){ var xa=xs[i], xb=xs[i+1]; if(xb-xa<1e-5) continue; var xm=(xa+xb)/2;
    var H=buchi.filter(function(b){ return xm>b.c-b.a&&xm<b.c+b.a; }).sort(function(p,q){ return p.yb-q.yb; });
    var lo=[y0,y0], j;
    for(j=0;j<=H.length;j++){ var hi=j<H.length?[cl(H[j].yb),cl(H[j].yb)]:[y1,y1];
      if(hi[0]>lo[0]+1e-5||hi[1]>lo[1]+1e-5){ [z,-z].forEach(function(zz){ var p0=[xa,lo[0],zz], p1=[xb,lo[1],zz], p2=[xb,hi[1],zz], p3=[xa,hi[0],zz]; if(zz>0) B.quad(p0,p1,p2,p3,col); else B.quad(p1,p0,p3,p2,col); });
        if(j<H.length&&H[j].yb>y0&&H[j].yb<y1) B.quad([xa,hi[0],z],[xb,hi[1],z],[xb,hi[1],-z],[xa,hi[0],-z],col); }      // il davanzale
      if(j<H.length){ var ta=cl(cima(H[j],xa)), tb=cl(cima(H[j],xb)); if(ta<y1||tb<y1) B.quad([xa,ta,-z],[xb,tb,-z],[xb,tb,z],[xa,ta,z],col); lo=[ta,tb]; } }      // l'intradosso
  }
  buchi.forEach(function(b){ [b.c-b.a,b.c+b.a].forEach(function(x){ var ya=cl(b.yb), yb=cl(b.arco?b.yt-b.a:b.yt); if(yb>ya&&x>x0&&x<x1) B.quad([x,ya,z],[x,ya,-z],[x,yb,-z],[x,yb,z],col); }); });      // gli stipiti
  B.quad([x0,y0,-z],[x0,y0,z],[x0,y1,z],[x0,y1,-z],col).quad([x1,y0,z],[x1,y0,-z],[x1,y1,-z],[x1,y1,z],col);      // le teste
  var cime=xs.map(function(x){ var t=y1; buchi.forEach(function(b){ if(x>b.c-b.a+1e-6&&x<b.c+b.a-1e-6&&b.yb<y1&&cima(b,x)>=y1) t=null; }); return t; });
  for(i=0;i<xs.length-1;i++) if(cime[i]!=null&&cime[i+1]!=null&&xs[i+1]-xs[i]>1e-5) B.quad([xs[i],y1,z],[xs[i+1],y1,z],[xs[i+1],y1,-z],[xs[i],y1,-z],col);      // la cresta (si vede dove lo spaccato taglia il muro)
  return B;
}
/* Una superficie a griglia con i cassettoni: f(u,v) dà il punto [x,y,z] (u e v da 0 a 1), nu x nv riquadri; in ogni riquadro, se cass(u,v) è vero, un riquadro più scuro
   portato in dentro di .012 unità (12 cm) verso chi guarda da sotto, lungo la direzione d(u,v). Sono cassettoni dipinti dalla loro ombra, non incavati: a questa scala basta. */
function grigliaCass(B,f,nu,nv,col,scuro,d,cass){
  var i, j;
  for(i=0;i<nu;i++) for(j=0;j<nv;j++){ var a=f(i/nu,j/nv), b=f((i+1)/nu,j/nv), c=f((i+1)/nu,(j+1)/nv), e=f(i/nu,(j+1)/nv); B.quad(a,b,c,e,col);
    if(!cass||cass((i+.5)/nu,(j+.5)/nv)){ var m=.17, g=function(u,v){ var p=f(u,v), q=d(u,v); return [p[0]+q[0]*.012,p[1]+q[1]*.012,p[2]+q[2]*.012]; };
      B.quad(g((i+m)/nu,(j+m)/nv),g((i+1-m)/nu,(j+m)/nv),g((i+1-m)/nu,(j+1-m)/nv),g((i+m)/nu,(j+1-m)/nv),scuro); } }
  return B;
}
/* metà di un muro tondo (abside): centro (cx, cz), raggi rin e rout, quote y0-y1, dall'angolo a0 per mezzo giro (angolo 0 = +z, π/2 = +x); con la cresta */
function absideMuro(B,cx,cz,rin,rout,y0,y1,a0,col,N){
  N=N||16; for(var k=0;k<N;k++){ var t0=a0+Math.PI*k/N, t1=a0+Math.PI*(k+1)/N;
    function p(r,t,y){ return [cx+r*Math.sin(t),y,cz+r*Math.cos(t)]; }
    B.quad(p(rin,t0,y0),p(rin,t1,y0),p(rin,t1,y1),p(rin,t0,y1),col).quad(p(rout,t1,y0),p(rout,t0,y0),p(rout,t0,y1),p(rout,t1,y1),col).quad(p(rin,t0,y1),p(rin,t1,y1),p(rout,t1,y1),p(rout,t0,y1),col); }
  return B;
}
/* La basilica di Massenzio (29 novembre 2026; l'utente: «fai vedere il colosso con uno spaccato della basilica», «Fai 1 + colosso Costantino e Basilica Massenzio»). Rifatta sulla
   voce di Platner e Ashby, Basilica Constantini, letta per intero quel giorno (frasi in coda a src/testi/topografia-fonti.md, «Basilica di Massenzio e Colosso, dentro»):
   piattaforma di 100 x 65 m; navata di 80 x 25 m, alta 35, coperta da tre campate a crociera con cassettoni esagonali e ottagonali; navate laterali larghe 16 m e alte 24,5,
   divise in tre parti da muri traforati da grandi archi (le volte a botte a cassettoni ottagonali delle campate laterali: it.wikipedia, «lacunari ottagonali»); otto colonne di
   marmo davanti ai pilastri e agli angoli della navata (alte 14,5 m per it.wikipedia); vestibolo di 8 m a est, largo quanto l'edificio, con cinque porte (tre nella navata, una
   per navata laterale); abside ovest di 20 m; l'ingresso di Costantino a metà del fianco sud con portico e scalinata; di fronte, nel muro nord, l'abside più bassa con sedici
   nicchie in due file e due colonne con transenne davanti; pavimento di lastre di marmo. Unità di 10 m; +x è l'est, +z il sud, il pavimento a quota Y0.
   Schema, detto nella scheda: altezza della piattaforma, spessore dei muri, finestre (la voce non ne parla: numero e forma sono nostri), porte del vestibolo verso fuori,
   altezza del vestibolo, forma dei tetti, cassettoni quadrati invece che esagonali e ottagonali, colonne del portico sud («porphyry columns (?)» per Platner), scalinata corta.
   aperto: la versione dello spaccato, senza tetti, volta della navata, volte e parte alta della navata sud e semicupola dell'abside ovest (RM.spaccato, più sotto). */
/* 6 dicembre 2026 (giro delle basiliche civili; fonti in coda a src/testi/topografia-fonti.md, «Basiliche civili»): fuori, tre finestre ad arco grandi per campata sopra le tre
   piccole (figura 110 di Hülsen), i muri fra le campate che salgono sopra i tetti come contrafforti, un tetto a due falde per ogni campata delle navate laterali (le volte a botte
   vanno da nord a sud), la sostruzione sotto la piattaforma dove il terreno del modello scende verso il Foro (prima la basilica stava su una lastra di 1,5 m e il pendio la
   tagliava di sbieco), il portico di porfido (colore del porfido, non rosso). spoglia: la versione dopo il 630, senza le tegole di bronzo, col dorso delle volte (RM.spaccato).
   SCHEMA, detto in scheda: altezza della sostruzione (il terreno del modello), forma dei tetti, dorso delle volte di calcestruzzo scoperto dopo il 630. */
function basilicaMassenzio(B,aperto,spoglia){
  var Y0=.15, MA=P.mattone, IN=P.intonaco, SC=IN.clone().multiplyScalar(.58), MR=P.marmo, PO=RM.col(0x4c2533), XB=[-2.667,0,2.667], RA=1.158, k, CLS=RM.col(0x9b8d7b);
  var BR=spoglia?CLS:P.bronzo, chiuso=!aperto, YS=-.56;
  B.scatola(10.44,-YS-.002,6.59,-.025,YS,0,MA);                                                                   // la sostruzione: il terreno del modello sta fino a 5,4 m sotto il pavimento a ovest e a nord
  absideMuro(B,-4.2,0,1,1.12,YS,-.002,Math.PI,MA); absideMuro(B,0,-3.25,1,1.12,YS,-.002,Math.PI/2,MA);          // e sotto le due absidi
  B.scatola(10.45,Y0,6.6,-.025,0,0,P.travertino);                                                               // la piattaforma, 50 cm oltre i muri (sul loro filo avrebbe facce alla stessa quota)
  B.scatola(7.98,.004,6.18,0,Y0,0,MR).scatola(.78,.004,6.18,4.6,Y0,0,MR);                                            // il pavimento di lastre di marmo, 4 mm sopra la piattaforma: navate e vestibolo
  /* i muri lunghi: la navata (z ±1,375, spessi 25 cm×10) e i muri esterni (z ±3,175) */
  [-1,1].forEach(function(s){
    var archi=XB.map(function(x){ return [x,2*RA,Y0,2.6]; }), fin=XB.map(function(x){ return [x,1.1,2.85,3.5]; });
    B.dentro(0,0,s*1.375,0,function(B){
      if(s<0||chiuso) parete(B,-4.15,4.15,.25,0,3.9,archi.concat(fin),MA);      // le teste stanno dentro i muri di testa (5 cm×10): sul filo esterno farebbero due facce alla stessa quota
      else parete(B,-4.15,4.15,.25,0,1.6,archi,MA); });                                                          // a sud lo spaccato lascia i pilastri fino a 16 m
    var est=[];
    XB.forEach(function(x){
      if(s<0&&x===0){ est.push([0,2,Y0,2.45]); return; }                                                         // l'apertura dell'abside nord
      [-.72,0,.72].forEach(function(q){ est.push([x+q,.56,1.55,2.45]); });                                       // tre finestre grandi ad arco per campata (figura 110 di Hülsen; prima un finestrone solo)
      if(s>0&&x===0) est.push([0,1,Y0,1.45]);                                                                    // la porta di Costantino sulla via Sacra
      else [-.7,0,.7].forEach(function(q){ est.push([x+q,.35,.55,1.1]); });                                      // tre finestre basse
    });
    B.dentro(0,0,s*3.175,0,function(B){
      if(s<0||chiuso) parete(B,-4.15,4.15,.15,0,2.8,est,MA);
      else parete(B,-4.15,4.15,.15,0,1.2,est,MA);
      parete(B,4.15,5.1,.15,0,1.6,[],MA); });                                                                    // e il fianco del vestibolo, più basso
    /* i muri fra le campate delle navate laterali, traforati da un grande arco */
    [-1.333,1.333].forEach(function(x){ B.dentro(x,0,s*2.3,-Math.PI/2,function(B){
      if(s<0||chiuso) parete(B,-.78,.78,.35,0,2.8,[[0,.9,Y0,1.3]],MA); else parete(B,-.78,.78,.35,0,1.2,[[0,.9,Y0,1.3]],MA); }); });      // 2 cm×10 dentro i muri lunghi, per non avere facce sulla stessa quota
  });
  /* i muri di testa: a ovest con l'arco dell'abside, a est il muro fra navate e vestibolo con le cinque porte, poi la facciata del vestibolo */
  B.dentro(-4.1,0,0,-Math.PI/2,function(B){ parete(B,-1.5,1.5,.2,0,3.9,[[0,2,Y0,3.3]],MA); parete(B,-3.25,-1.5,.2,0,2.8,[],MA); parete(B,1.5,3.25,.2,0,2.8,[],MA); });
  B.dentro(4.1,0,0,-Math.PI/2,function(B){ parete(B,-1.5,1.5,.2,0,3.9,[[-.75,.45,Y0,1],[0,.45,Y0,1],[.75,.45,Y0,1]],MA); parete(B,-3.25,-1.5,.2,0,2.8,[[-2.3,.5,Y0,1]],MA); parete(B,1.5,3.25,.2,0,2.8,[[2.3,.5,Y0,1]],MA); });
  B.dentro(5.075,0,0,-Math.PI/2,function(B){ parete(B,-3.25,3.25,.15,0,1.6,[[-2.3,.45,Y0,1],[-.75,.45,Y0,1],[0,.45,Y0,1],[.75,.45,Y0,1],[2.3,.45,Y0,1]],MA); });      // la facciata est: le cinque porte allineate a quelle di dentro (schema)
  B.falde(6.5,.22,1.05,4.6,1.6,0,BR,Math.PI/2,MA);                                                              // il tetto del vestibolo
  /* le otto colonne, davanti ai pilastri e agli angoli della navata, con l'imposta e la lesena sopra */
  [-1,1].forEach(function(s){ var z=s*1.13;
    B.colonne(-3.86,z,-1.333,z,2,1.45,.08,Y0,MR).colonne(1.333,z,3.86,z,2,1.45,.08,Y0,MR);
    [-3.86,-1.333,1.333,3.86].forEach(function(x){ B.scatola(.24,.1,.24,x,Y0+1.45,z,MR); if(s<0||chiuso) B.scatola(.2,.75,.05,x,Y0+1.55,s*1.225,MA); }); });
  /* le volte delle navate laterali: a botte, con l'asse da nord a sud, a cassettoni */
  [-1,1].forEach(function(s){ if(s>0&&aperto) return;
    XB.forEach(function(xc){ grigliaCass(B,function(u,v){ var t=Math.PI*u; return [xc+RA*Math.cos(t),1.442+RA*Math.sin(t),s*(1.5+1.6*v)]; },10,5,IN,SC,
      function(u){ var t=Math.PI*u; return [-Math.cos(t),-Math.sin(t),0]; },function(u){ return u>.08&&u<.92; }); }); });
  [-1,1].forEach(function(s){ if(s>0&&aperto) return;                                                            // i tetti delle navate laterali: uno per campata, a due falde da nord a sud come le volte sotto; dopo il 630 il dorso delle volte
    XB.forEach(function(xc){ if(spoglia) B.geo(new THREE.CylinderGeometry(RA+.17,RA+.17,1.62,10,1,true,-Math.PI/2,Math.PI).rotateX(-Math.PI/2).translate(xc,1.442,s*2.31),CLS);
      else B.falde(1.95,.3,2.55,xc,2.8,s*2.375,BR,Math.PI/2,MA); });
    [-1.333,1.333].forEach(function(x){ B.scatola(.36,.62,1.66,x,2.8,s*2.32,MA); });                              // i muri fra le campate salgono sopra i tetti: i contrafforti delle volte
    [-1.333,1.333].forEach(function(x){ B.scatola(.34,2.8,.16,x,0,s*3.335,MA); }); });                             // e sporgono dal muro esterno
  /* l'abside ovest: muro, semicupola (dentro di stucco, fuori di bronzo) */
  absideMuro(B,-4.2,0,1,1.12,0,2.3,Math.PI,MA);
  B.geo(new THREE.CylinderGeometry(1,1,Y0+.004,16,1,false,Math.PI,Math.PI).translate(-4.2,(Y0+.004)/2,0),MR);      // il pavimento dell'abside
  if(chiuso){ B.geo(new THREE.SphereGeometry(1,16,6,-Math.PI/2,Math.PI,0,Math.PI/2).translate(-4.2,2.3,0),IN); B.geo(new THREE.SphereGeometry(1.12,16,6,-Math.PI/2,Math.PI,0,Math.PI/2).scale(1,1.02,1).translate(-4.2,2.3,0),BR); }
  /* l'abside nord, più bassa, con le sedici nicchie in due file e le due colonne con le transenne davanti (il «tribunale») */
  absideMuro(B,0,-3.25,1,1.12,0,1.45,Math.PI/2,MA);
  B.geo(new THREE.CylinderGeometry(1,1,Y0+.004,16,1,false,Math.PI/2,Math.PI).translate(0,(Y0+.004)/2,-3.25),MR);
  B.geo(new THREE.SphereGeometry(1,16,6,Math.PI,Math.PI,0,Math.PI/2).translate(0,1.45,-3.25),IN); B.geo(new THREE.SphereGeometry(1.12,16,6,Math.PI,Math.PI,0,Math.PI/2).scale(1,1.02,1).translate(0,1.45,-3.25),BR);
  for(k=0;k<8;k++){ var t=Math.PI/2+Math.PI*(k+.5)/8; [[.4,.35],[.85,.3]].forEach(function(q){ B.dentro(Math.sin(t)*.985,0,-3.25+Math.cos(t)*.985,t+Math.PI,function(B){ B.vano(0,Y0+q[0],0,1,0,.16,q[1],true); }); }); }
  B.colonne(-.75,-3.2,.75,-3.2,2,1.2,.06,Y0,MR).scatola(.55,.12,.04,-.4,Y0,-3.2,MR).scatola(.55,.12,.04,.4,Y0,-3.2,MR);
  /* la navata: tre campate a crociera (in ogni punto la più alta delle due volte che si incrociano), a cassettoni; fra una campata e l'altra l'arco sopra il pilastro */
  if(chiuso){
    XB.forEach(function(xc){ grigliaCass(B,function(u,v){ var dx=(u-.5)*2, dz=(v-.5)*2; return [xc+dx*RA,2.4+1.25*Math.max(Math.sqrt(Math.max(0,1-dz*dz)),Math.sqrt(Math.max(0,1-dx*dx))),dz*1.25]; },12,12,IN,SC,
      function(){ return [0,-1,0]; },function(u,v){ var a=Math.abs(u-.5), b=Math.abs(v-.5); return Math.abs(a-b)>.06; }); });
    [[-4,-3.825],[-1.509,-1.158],[1.158,1.509],[3.825,4]].forEach(function(q){ grigliaCass(B,function(u,v){ var dz=(v-.5)*2; return [q[0]+(q[1]-q[0])*u,2.4+1.25*Math.sqrt(Math.max(0,1-dz*dz)),dz*1.25]; },1,12,IN,SC,function(){ return [0,-1,0]; },function(){ return false; }); });      // gli archi sopra i pilastri e alle due teste
    if(!spoglia) B.falde(8.6,.9,3.15,0,3.9,0,BR,0,MA);                                                            // il tetto della navata, di tegole di bronzo
    else XB.forEach(function(xc){ var N8=8, i, j; function f(u,v){ var dx=(u-.5)*2, dz=(v-.5)*2; return [xc+dx*RA,2.56+1.25*Math.max(Math.sqrt(Math.max(0,1-dz*dz)),Math.sqrt(Math.max(0,1-dx*dx))),dz*1.25]; }
      for(i=0;i<N8;i++) for(j=0;j<N8;j++) B.quad(f(i/N8,j/N8),f(i/N8,(j+1)/N8),f((i+1)/N8,(j+1)/N8),f((i+1)/N8,j/N8),CLS); });      // dopo il 630 il dorso delle tre crociere, scoperto
  }
  /* il portico di Costantino sul fianco sud: quattro colonne (di porfido, con il punto di domanda di Platner), il tettuccio, la scalinata verso la via Sacra */
  B.scatola(2.2,Y0-.004+.35,.55,0,-.35,3.575,P.travertino); B.colonne(-.8,3.75,.8,3.75,4,1.1,.06,Y0,PO).scatola(1.9,.08,.6,0,Y0+1.1,3.55,MR).falde(1.9,.18,.68,0,Y0+1.18,3.55,BR,0,MR);
  scalaSuolo(B,[[0,4.8],[0,3.85]],1.1,suSuolo(25,7,-.35),{fino:Y0});      // giro A (5 dicembre 2026): prima quattro gradini di 30 cm che finivano 1,4 m sopra il suolo; ora la scala scende fino al terreno disegnato
}
/* La statua colossale di Costantino (28 novembre 2026; l'utente: «verifica dove si trovava la grande statua ed i piedi di Costantino»). Fonti in coda a src/testi/topografia-fonti.md,
   «Colosso, Lupa, sepolcri, Cloaca Massima». Musei Capitolini (scheda della testa e i due approfondimenti del 2024): trovata nel 1486 «in the western apse» della basilica di Massenzio;
   alta in origine «between 10 and 12 metres»; testa di 2,60 m; «La statua è un acrolito, con le parti nude realizzate in marmo, montate su una struttura portante rivestita da
   panneggi in bronzo dorato o in preziosi marmi colorati»; il modello è un dio «seduto in trono» col mantello che «lascia scoperti il torso, le braccia e il ginocchio»; fatta negli
   anni dopo il 312 (scheda: 313-324). Platner e Ashby, Basilica Constantini: «The statue probably sat in this apse». Qui alta 12 m col basamento, seduta, rivolta verso la navata;
   marmo per testa, torso, braccia, ginocchio destro, stinco destro e piedi (i frammenti che restano), bronzo dorato per il mantello (la fonte dice «o marmi colorati»: scelta).
   Posa delle braccia, trono e basamento sono schema; la mano non tiene nulla, perché la fonte non dice che cosa tenesse. Misure in metri; la statua guarda +x, la sua destra è +z.
   RIFATTA il 29 novembre 2026 (l'utente: «Fai 1 + colosso Costantino e Basilica Massenzio»; frasi in src/testi/topografia-fonti.md, «Basilica di Massenzio e Colosso, dentro»).
   Musei Capitolini, scheda della mano destra: «probably held the shaft of a sceptre», la mano «rose about 10 m above the ground»; l'indice alzato del pezzo esposto è «a modern
   integration»: qui la mano è chiusa sull'asta. Pagina della ricostruzione del 2024 (copia moderna, nel giardino di Villa Caffarelli): circa 13 m, «his right arm holding the sceptre
   with a long shaft and his left hand holding the globe», il mantello «resting on his shoulder»; il globo nella sinistra e il mantello sulla spalla sinistra vengono da qui e
   sono scelte dette in scheda. Testo dei Musei sul Colosso (PDF del 2024): il mantello lascia scoperti «torso, arms, and knee»; fra i pezzi c'è lo stinco destro, quindi qui sono
   nudi ginocchio e stinco destri, sotto il mantello la gamba sinistra. Proporzioni: figura d'uomo seduto in metri (alto 1,8 in piedi) per 7,4 (il piede viene circa 1,9 m: il
   frammento è lungo 2 m per it.wikipedia). Alta 12 m col basamento. Il pavimento della basilica sta a .154 unità: la statua poggia lì.
   LA FIGURA RIFATTA il 29 novembre 2026, notte, guardando le fotografie di Wikimedia Commons (restano fuori dalla pagina): la testa nel cortile dei Conservatori («Head of
   Colossus of Constantine, Aug 24 2021.jpg»), il piede, la mano, e la copia del 2024 di fronte e di lato («Colossus of Constantine I 03.jpg», «… I. 01.jpg», «… I. 03.jpg»).
   Dalla testa: volto largo, occhi enormi con l'iride incisa e lo sguardo in alto, palpebre spesse, sopracciglia ad arco con i solchi verticali fra loro, naso lungo e largo
   alla base, bocca piccola, mento tondo e sporgente sotto un solco, collo massiccio, capelli corti con la frangia di ciocche a virgola in fila sulla fronte, orecchie scoperte;
   senza barba (il mento rilavorato: Musei Capitolini). Non è un ritratto. Dalla copia (posa, proporzioni e panneggio, che la scheda dichiara presi da lì): il gomito destro in
   fuori all'altezza della spalla e l'avambraccio diritto in su, il pugno sopra la testa; il gomito sinistro al fianco e il palmo in su col globo; il mantello sulla spalla
   sinistra, giù per il fianco, arrotolato in vita, sul grembo e sulla gamba sinistra fino alla caviglia, con la caduta di pieghe fra le ginocchia e un lembo fuori dalla coscia
   destra. Piedi nudi, l'alluce staccato (il frammento). Trono a fianchi pieni con braccioli, schienale e suppedaneo, basamento con le cornici: schema. Il marmo cambia appena
   di tinta da un pezzo all'altro (era un acrolito). Testa 1,12 volte una testa d'uomo sul corpo per 7,4: alta circa 2,1 m dal mento alla cima, 2,6 col collo come il frammento.
   Ogni parte si scrive in metri d'uomo seduto (x avanti, y in su dal piano del basamento, z verso la destra della statua) e passa per una matrice (conM): testa, mano sinistra,
   piedi e membra che piegano hanno un riferimento loro (rif). Circa 16.000 triangoli. */
function colossoCostantino(B){
  var B0=B, MA=P.marmo, BR=P.bronzo, S=.74, b=.11, Yb=.154, PI=Math.PI, k;
  B=Object.create(B0); B.geo=function(g,c){      // il tipo delle statue (niente conci, crepe né crolli parziali); il colore resta quello del pezzo
    if(!g.attributes.color){ var n=g.attributes.position.count, a=new Float32Array(n*3), cc=c||MA; for(var i=0;i<n;i++){ a[i*3]=cc.r; a[i*3+1]=cc.g; a[i*3+2]=cc.b; } g.setAttribute('color',new THREE.BufferAttribute(a,3)); }
    return B0.geo.call(this,g,P.statua); };
  var CALDO=new THREE.Color(0xefe3cc), MT=MA.clone().lerp(CALDO,.08), MH=MA.clone().lerp(CALDO,.15), MBd=MA.clone().lerp(CALDO,.04).multiplyScalar(.985), MBs=MA.clone().lerp(CALDO,.12).multiplyScalar(.975), MG=MA.clone().lerp(CALDO,.2).multiplyScalar(.97), TR=MA.clone().multiplyScalar(.9);      // i pezzi di marmo appena diversi (acrolito): torso, testa, braccio destro, braccio sinistro, gambe e piedi; il trono
  function conM(m){ var Q=Object.create(B); Q.geo=function(g,c){ g.applyMatrix4(m); return B.geo.call(this,g,c); }; return Q; }
  var MC=new THREE.Matrix4().makeScale(S,S,S).setPosition(0,Yb+b*S,0), BC=conM(MC);      // il corpo, in metri d'uomo seduto, y dal piano del basamento
  function rif(o,X,Y,Z,sc){ var m=new THREE.Matrix4().makeBasis(new THREE.Vector3(X[0],X[1],X[2]),new THREE.Vector3(Y[0],Y[1],Y[2]),new THREE.Vector3(Z[0],Z[1],Z[2])).scale(new THREE.Vector3(sc,sc,sc)).setPosition(o[0],o[1],o[2]); return conM(MC.clone().multiply(m)); }      // un riferimento suo (testa, mani, piedi)
  function sol(t,wt,dir,wa,h){ return {t:t,wt:wt,dir:dir,wa:wa,h:h}; }
  function tDi(A,y){ for(var i=0;i<A.length-1;i++){ var a=A[i][1], c=A[i+1][1]; if((y-a)*(y-c)<=0) return i+(y-a)/((c-a)||1); } return Math.abs(y-A[0][1])<Math.abs(y-A[A.length-1][1])?0:A.length-1; }      // da una quota all'indice d'anello
  function onde(u,K){ var s=0,m=0; for(var i=0;i<K.length;i++){ s+=K[i][1]*Math.sin(K[i][0]*u*2*PI+K[i][2]); m+=K[i][1]; } return s/m; }      // fra -1 e 1: le pieghe di un telo
  function luce(f,q){ return 1.08*(f>0?1+.3*q*f:1+.5*q*f); }      // creste appena più chiare, fondi delle pieghe molto più scuri (come il bronzo vecchio)
  function telo(Q,nu,nv,F,col){ var pos=[],tin=[],idx=[],i,j;      // un telo a una superficie (il materiale ha due facce): F(u,v) dà [x,y,z,luce]
    for(j=0;j<=nv;j++) for(i=0;i<=nu;i++){ var q=F(i/nu,j/nv), l=q[3]==null?1:q[3]; pos.push(q[0],q[1],q[2]); tin.push(col.r*l,col.g*l,col.b*l); }
    for(j=0;j<nv;j++) for(i=0;i<nu;i++){ var a=j*(nu+1)+i; idx.push(a,a+nu+1,a+1,a+1,a+nu+1,a+nu+2); }
    var g=new THREE.BufferGeometry(); g.setAttribute('position',new THREE.Float32BufferAttribute(pos,3)); g.setAttribute('color',new THREE.Float32BufferAttribute(tin,3)); g.setIndex(idx); g.computeVertexNormals(); return Q.geo(g,col); }
  function sc(w,h,d,x,y,z,col){ B.scatola(w*S,h*S,d*S,x*S,Yb+(y+b)*S,z*S,col); }
  /* il basamento (zoccolo, toro, dado, cornice) e il trono: sedile su quattro zampe a balaustro, schienale con la cornice, braccioli su colonnine, suppedaneo. Schema */
  sc(1.34,.022,.86,.235,-.11,0,P.granito); sc(1.3,.012,.82,.235,-.088,0,P.granito); sc(1.24,.06,.76,.235,-.076,0,P.granito); sc(1.285,.01,.805,.235,-.016,0,P.granito); sc(1.32,.006,.835,.235,-.006,0,P.granito);
  sc(.56,.05,.66,.57,0,0,TR); sc(.52,.012,.62,.57,.05,0,TR);                                                     // il suppedaneo
  sc(.56,.11,.68,-.06,.3,0,TR); sc(.61,.022,.73,-.06,.41,0,TR); sc(.585,.014,.705,-.06,.432,0,TR);              // il sedile e le sue cornici
  sc(.5,.3,.6,-.07,0,0,TR);                                                                                     // il corpo del sedile, pieno
  sc(.06,.78,.66,-.34,.446,0,TR); sc(.085,.028,.72,-.34,1.226,0,TR); sc(.07,.02,.69,-.34,1.254,0,TR);         // lo schienale e la cornice
  [1,-1].forEach(function(s){ sc(.54,.68,.06,-.07,0,s*.335,TR); sc(.4,.4,.012,-.08,.13,s*.367,TR.clone().multiplyScalar(.94)); sc(.58,.035,.085,-.07,.68,s*.335,TR);      // i fianchi pieni col riquadro, il bracciolo
    palla(BC,.05,.2,.69,s*.335,TR,1,.85,.9,8); palla(BC,.045,.18,.035,s*.335,TR,1.3,.75,1,8); });             // la voluta davanti al bracciolo, la zampa
  /* il torso nudo: pettorali larghi e piatti, addominali, dentati, la schiena; il collo massiccio */
  var TO=[[-.06,.5,0,.12,.17],[-.05,.58,0,.11,.155],[-.045,.67,0,.115,.16],[-.048,.77,0,.125,.177],[-.05,.87,0,.135,.192],[-.055,.95,0,.13,.205],[-.06,1.01,0,.11,.2],[-.06,1.055,0,.085,.15],[-.055,1.09,0,.072,.09],[-.048,1.14,0,.07,.077],[-.042,1.19,0,.066,.07]];
  function ty(y){ return tDi(TO,y); }
  var FR=[1,0,0], DI=[-1,0,0];
  pelle(BC,TO,MT,20,{sudd:3,patina:1.5,muscoli:[sol(ty(.905),.55,[1,0,.62],.34,.09),sol(ty(.905),.55,[1,0,-.62],.34,.09),sol(ty(.835),.22,[1,0,.55],.42,-.05),sol(ty(.835),.22,[1,0,-.55],.42,-.05),
    sol(ty(.9),.9,FR,.07,-.04),sol(ty(.7),1.6,FR,.05,-.035),sol(ty(.785),.22,[1,0,.24],.15,.045),sol(ty(.785),.22,[1,0,-.24],.15,.045),sol(ty(.72),.22,[1,0,.24],.15,.045),sol(ty(.72),.22,[1,0,-.24],.15,.045),
    sol(ty(.655),.2,[1,0,.22],.15,.035),sol(ty(.655),.2,[1,0,-.22],.15,.035),sol(ty(.615),.12,FR,.04,-.06),sol(ty(.78),.7,[.45,0,1],.3,.035),sol(ty(.78),.7,[.45,0,-1],.3,.035),
    sol(ty(.86),2,DI,.08,-.035),sol(ty(.95),.6,[-1,0,.75],.35,.04),sol(ty(.95),.6,[-1,0,-.75],.35,.04),sol(ty(1.12),.5,[1,0,.6],.22,.06),sol(ty(1.12),.5,[1,0,-.6],.22,.06),sol(ty(1.03),.4,[0,0,1],.5,.04),sol(ty(1.03),.4,[0,0,-1],.5,.04)]});      // pettorali e loro orlo, sterno, linea alba, addominali, ombelico, dentati, spina, scapole, collo, trapezi
  /* la testa (1,12 volte una testa d'uomo, in un riferimento suo: il volto guarda +x): una pelle sola con i lineamenti come rilievi, occhi in volume, capelli in un guscio */
  var BH=rif([-.03,1.15,0],[1,0,0],[0,1,0],[0,0,1],1.12);
  var AN=[[-.012,.248,0,.02,.018],[-.014,.24,0,.05,.045],[-.012,.226,0,.078,.068],[-.01,.208,0,.096,.08],[-.008,.188,0,.104,.084],[-.006,.168,0,.107,.083],[-.005,.15,0,.106,.082],[-.004,.135,0,.104,.081],[-.004,.12,0,.102,.081],
    [-.003,.105,0,.099,.08],[-.002,.09,0,.096,.079],[0,.077,0,.094,.075],[0,.065,0,.092,.071],[0,.054,0,.089,.066],[-.001,.044,0,.087,.06],[-.005,.034,0,.081,.054],[-.015,.023,0,.07,.05],[-.026,.012,0,.057,.05]];      // il volto largo; sotto la bocca il mento corto e tondo
  var L=[]; function M(y,a,h,wy,wa){ var t=tDi(AN,y), i=Math.min(AN.length-2,Math.floor(t)), dy=Math.abs(AN[i][1]-AN[i+1][1]); L.push(sol(t,wy/dy,[Math.cos(a),0,Math.sin(a)],wa,h)); }
  function M2(y,a,h,wy,wa){ M(y,a,h,wy,wa); M(y,-a,h,wy,wa); }
  M(.19,0,.025,.03,.7); M2(.175,1.25,-.02,.02,.35);                                                                // la fronte, le tempie
  M2(.159,.36,.09,.006,.3); M2(.162,.44,.035,.005,.14); M(.155,0,.025,.006,.08); M2(.153,.065,-.03,.01,.018);       // l'arcata e le sopracciglia ad arco, la glabella, i solchi verticali fra le sopracciglia
  M2(.139,.41,-.17,.015,.27); M2(.1575,.41,.075,.005,.23); M2(.1215,.41,.04,.004,.22); M2(.117,.42,.02,.006,.2);      // le orbite, la palpebra di sopra spessa che copre il globo in alto, quella di sotto, le borse
  M(.144,0,.09,.006,.11); M(.131,0,.19,.008,.1); M(.118,0,.26,.008,.11); M(.103,0,.34,.007,.13); M(.0955,0,.08,.004,.1); M2(.0975,.13,.1,.006,.06); M2(.093,.09,-.04,.003,.04);      // il naso lungo: radice, dorso, punta, sotto la punta, le ali larghe, le narici
  M2(.12,.85,.05,.012,.3); M2(.078,.75,.04,.02,.35); M2(.084,.3,-.035,.01,.06); M(.072,0,.035,.018,.4);            // gli zigomi, le guance piene, il solco fra naso e bocca, la bocca che sporge appena
  M(.0765,0,.032,.004,.14); M(.084,0,-.015,.005,.035); M(.0705,0,-.05,.0018,.15); M2(.0705,.17,-.035,.004,.05); M(.0645,0,.045,.0045,.12);      // la bocca piccola, vicina al naso: labbro di sopra, filtro, la linea, gli angoli, il labbro di sotto
  M(.056,0,-.05,.004,.22); M(.042,0,.16,.009,.24); M(.041,0,-.02,.006,.035); M2(.05,1.3,.05,.014,.3); M(.022,PI,-.25,.012,1);      // il solco sotto il labbro, il mento tondo e sporgente con la fossetta, la mascella larga, sotto la mascella
  function gau(a,s){ return Math.exp(-a*a/(s*s)); }
  var BHt=Object.create(BH); BHt.geo=function(g,c){ var p=g.attributes.position, co=g.attributes.color, i;      // le pieghe del volto più scure (lo sporco nei solchi del marmo): la bocca, le narici, gli angoli degli occhi, sotto il labbro
    for(i=0;i<p.count;i++){ var x=p.getX(i), y=p.getY(i), z=p.getZ(i), f=Math.atan2(z,x), a=Math.abs(f);
      var k=1-.32*gau(y-.0705,.002)*gau(f,.13)-.2*gau(y-.093,.003)*gau(a-.09,.03)-.3*gau(y-.139,.006)*gau(a-.2,.05)-.12*gau(y-.056,.003)*gau(f,.16)-.12*gau(y-.086,.01)*gau(a-.3,.04);
      co.setXYZ(i,co.getX(i)*k,co.getY(i)*k,co.getZ(i)*k); }
    return BH.geo.call(this,g,c); };
  pelle(BHt,AN,MH,38,{sudd:2,patina:1,muscoli:L});
  var dO=new THREE.Vector3(), X1=new THREE.Vector3(1,0,0);
  [1,-1].forEach(function(s){ var cx=.053, cy=.139, cz=s*.036, r=.028;
    palla(BH,r,cx,cy,cz,MH,1,1,1,12);                                                                            // il globo dell'occhio, grande
    dO.set(Math.cos(.36)*Math.cos(s*.1),Math.sin(.36),Math.cos(.36)*Math.sin(s*.1));                              // lo sguardo in alto, appena in fuori
    [[.0115,r-.0006,.3,.8],[.0052,r+.0014,.45,.45]].forEach(function(q){ var g=new THREE.SphereGeometry(q[0],10,6).scale(q[2],1,1); g.applyMatrix4(new THREE.Matrix4().makeRotationFromQuaternion(new THREE.Quaternion().setFromUnitVectors(X1,dO)));
      g.translate(cx+dO.x*q[1],cy+dO.y*q[1],cz+dO.z*q[1]); BH.geo(g,MH.clone().multiplyScalar(q[3])); });      // l'iride incisa e la pupilla
    palla(BH,.027,-.014,.122,s*.083,MH.clone().multiplyScalar(.97),.5,1.2,.35,8); });                              // le orecchie, scoperte
  (function(){      /* i capelli: un guscio sopra il cranio che sotto l'attaccatura rientra nella testa; ciocche corte a virgola, la frangia in fila sulla fronte */
    var g=new THREE.SphereGeometry(1,48,24), p=g.attributes.position, n=p.count, tin=new Float32Array(n*3), giu=new Uint8Array(n), i, Y0=AN[0][1];
    var ATT=[[0,.196],[.55,.19],[.9,.165],[1.2,.16],[1.6,.168],[2,.12],[2.5,.075],[3.2,.068]];
    function att(f){ f=Math.abs(f); for(var k=0;k<ATT.length-1;k++) if(f<=ATT[k+1][0]) return ATT[k][1]+(ATT[k+1][1]-ATT[k][1])*(f-ATT[k][0])/(ATT[k+1][0]-ATT[k][0]); return ATT[ATT.length-1][1]; }
    function anello(y){ if(y>=Y0){ var q=Math.sqrt(Math.max(0,(Y0+.007-y)/.007)); return [AN[0][0],AN[0][3]*q,AN[0][4]*q]; } var t=tDi(AN,y), j=Math.min(AN.length-2,Math.floor(t)), u=t-j, A=AN[j], C=AN[j+1]; return [A[0]+(C[0]-A[0])*u,A[3]+(C[3]-A[3])*u,A[4]+(C[4]-A[4])*u]; }      // il cranio a quella quota: centro, raggi
    for(i=0;i<n;i++){ var ny=p.getY(i), f=Math.atan2(p.getZ(i),p.getX(i)), y=Y0+.007-Math.acos(Math.max(-1,Math.min(1,ny)))/PI*.2, an=anello(y), cio=.5+.5*Math.cos(f*17+y*40+Math.sin(f*5)), fr=Math.max(0,1-Math.abs(f)/1.3), so=y-att(f);
      var tau=(.004+.004*cio*(.5+.5*Math.cos(y*130+f*2)))*Math.min(1,.35+so/.03), k=Math.max(0,Math.min(1,(so+.004)/.008)); tau=-.012+(tau+.012)*k*k*(3-2*k); giu[i]=so<-.004?1:0;      // spessore delle ciocche, che si assottigliano verso l'attaccatura; sotto il guscio rientra
      p.setXYZ(i,an[0]+(an[1]+tau)*Math.cos(f),y+tau*Math.max(0,(y-.2)/.055),(an[2]+tau)*Math.sin(f)); var lu=.66+.44*cio*(.6+.4*k); tin[i*3]=MH.r*lu; tin[i*3+1]=MH.g*lu; tin[i*3+2]=MH.b*lu; }
    var id=g.index.array, nid=[]; for(i=0;i<id.length;i+=3) if(!(giu[id[i]]&&giu[id[i+1]]&&giu[id[i+2]])) nid.push(id[i],id[i+1],id[i+2]);
    g.setIndex(nid); g.setAttribute('color',new THREE.BufferAttribute(tin,3)); g.computeVertexNormals(); BH.geo(g,MH);
    for(i=0;i<15;i++){ var f=-1.15+2.3*i/14, y=att(f)+.005, an=anello(y), q=new THREE.SphereGeometry(1,6,4).scale(.0075,.014,.0105).rotateX(.4).rotateY(-f);      // la frangia: una fila regolare di ciocche a virgola sulla fronte, la punta in giù
      q.translate(an[0]+(an[1]+.003)*Math.cos(f),y,(an[2]+.003)*Math.sin(f)); BH.geo(q,MH.clone().multiplyScalar(.96)); } })();
  /* il braccio destro alzato: il gomito in fuori all'altezza della spalla, l'avambraccio in su, il pugno chiuso sull'asta sopra la testa */
  pelle(BC,[[-.05,1.0,.16,.078,.082],[-.03,1.005,.27,.086,.08],[-.005,1.0,.38,.072,.068],[.02,.99,.47,.062,.06],[.035,1.0,.525,.058,.056],[.042,1.08,.51,.062,.056],[.05,1.21,.465,.05,.046],[.056,1.34,.425,.04,.034],[.06,1.415,.405,.037,.031]],MBd,16,{sudd:3,patina:1.2,
    muscoli:[sol(.9,.7,[0,1,0],.8,.12),sol(2.2,.8,[.5,.85,0],.5,.1),sol(2,.9,[0,-1,0],.6,.06),sol(4.4,.35,[-.3,0,1],.6,.08),sol(5.3,.8,[.3,0,1],.6,.12)]});      // un pezzo solo dalla spalla al polso: deltoide, bicipite, tricipite, il gomito, l'avambraccio
  pelle(BC,[[.065,1.4,.4,.048,.04],[.07,1.435,.395,.062,.055],[.075,1.48,.395,.068,.058],[.073,1.52,.395,.062,.054],[.066,1.55,.395,.045,.04]],MBd,16,{sudd:3,patina:1,
    muscoli:[1.15,1.75,2.35,2.95].map(function(t){ return sol(t,.22,[1,0,-.3],.9,.1); }).concat([1.45,2.05,2.65].map(function(t){ return sol(t,.1,[1,0,-.3],.7,-.06); }))});      // il pugno: le quattro dita piegate attorno all'asta, coi solchi fra l'una e l'altra
  arto(BC,[.045,1.525,.355],[.1,1.556,.377],.018,.015,MBd,8); arto(BC,[.1,1.556,.377],[.13,1.542,.395],.015,.012,MBd,8);      // il pollice sopra l'indice
  B.cilindro(.014*S,1.74*S,.068*S,Yb+(b+.05)*S,.395*S,BR,null,10); palla(BC,.036,.068,1.81,.395,BR,1,1.25,1,12);      // lo scettro: l'asta e il pomo (forma: schema)
  /* il braccio sinistro: il gomito al fianco, l'avambraccio in avanti, la mano col palmo in su che regge il globo */
  var BL=rif([0,0,0],[0,0,1],[0,1,0],[-1,0,0],1);      // per le membra che piegano davanti-dietro: il riferimento di RM.pelle (l'asse x) diventa il fianco, e non è mai parallelo all'arto
  function lat(A){ return A.map(function(q){ return [q[2],q[1],-q[0],q[3],q[4]]; }); } function ld(d){ return [d[2],d[1],-d[0]]; }
  pelle(BL,lat([[-.05,1.0,-.16,.08,.078],[-.045,.93,-.27,.072,.075],[-.04,.84,-.3,.062,.065],[-.03,.77,-.31,.058,.058],[.05,.78,-.32,.055,.058],[.15,.795,-.33,.042,.046],[.235,.8,-.34,.032,.036]]),MBs,14,{sudd:3,patina:1,muscoli:[sol(4.3,.6,ld([0,1,0]),.6,.12)]});      // un pezzo solo dalla spalla al polso
  var BM=rif([.232,.8,-.34],[0,1,0],[1,0,0],[0,0,-1],1);      // la mano: y lungo le dita, x il palmo in su
  pelle(BM,[[0,0,0,.02,.028],[.003,.03,0,.024,.042],[.005,.07,0,.022,.047],[.006,.1,0,.017,.046]],MBs,14,{sudd:2,patina:.7});
  [[-.033,.0085],[-.011,.009],[.011,.0088],[.032,.0078]].forEach(function(q){ var a=[.009,.098,q[0]], c=[.024,.138,q[0]], d=[.045,.165,q[0]*1.05], e=[.064,.177,q[0]*1.08];
    arto(BM,a,c,q[1],q[1]*.95,MBs,6,false); arto(BM,c,d,q[1]*.95,q[1]*.88,MBs,6,false); arto(BM,d,e,q[1]*.88,q[1]*.8,MBs,6); });      // le dita che salgono attorno al globo
  arto(BM,[.006,.025,.04],[.028,.06,.06],.012,.011,MBs,6,false); arto(BM,[.028,.06,.06],[.05,.09,.062],.011,.009,MBs,6);      // il pollice
  palla(BC,.085,.34,.89,-.345,BR,1,1,1,16);                                                                      // il globo (materia: schema)
  /* le gambe: coscia, ginocchio e stinco destri nudi (il polpaccio dietro, la cresta della tibia, i malleoli); la sinistra sotto il mantello */
  pelle(BL,lat([[-.02,.52,.12,.1,.095],[.16,.53,.13,.095,.09],[.33,.535,.135,.08,.075],[.46,.53,.14,.066,.066],[.49,.43,.145,.054,.056],[.51,.32,.15,.046,.05],[.525,.22,.155,.036,.037],[.535,.16,.16,.033,.033],[.54,.12,.16,.036,.035]]),MG,14,{sudd:2,patina:1,
    muscoli:[sol(3,.5,ld([.7,.7,0]),.5,.12),sol(4.6,.9,ld([-1,0,0]),.6,.25),sol(4.4,.8,ld([-.3,0,1]),.5,.08),sol(5.5,1.5,ld([1,0,0]),.18,.05),sol(7.8,.4,ld([0,0,1]),.4,.12),sol(7.8,.4,ld([0,0,-1]),.4,.1)]});      // un pezzo solo dall'anca alla caviglia: la rotula, il polpaccio, la tibia, i malleoli
  pelle(BC,[[-.02,.52,-.12,.095,.1],[.16,.53,-.13,.09,.095],[.33,.535,-.135,.075,.08],[.44,.535,-.14,.062,.064]],MG,12,{sudd:2});
  pelle(BC,[[.45,.55,-.14,.058,.058],[.44,.4,-.16,.054,.05],[.425,.25,-.18,.04,.038],[.415,.16,-.19,.033,.033],[.41,.12,-.195,.035,.036]],MG,12,{sudd:2,patina:.6});
  /* i piedi nudi (il frammento è lungo 2 m), su un riferimento loro: y lungo il piede, x in su; il destro avanti, il sinistro un poco indietro e girato in fuori */
  [[.5,.16,.1,1],[.37,-.2,-.28,-1]].forEach(function(q){ var c=Math.cos(q[2]), s=Math.sin(q[2]), F=rif([q[0],.05,q[1]],[0,1,0],[c,0,s],[s,0,-c],1), z=q[3];      // z: dove sta l'alluce (verso dentro)
    pelle(F,[[.03,-.03,0,.03,.028],[.045,0,0,.045,.036],[.045,.05,0,.05,.044],[.035,.11,0,.04,.05],[.022,.16,0,.024,.053],[.015,.19,0,.016,.05]],MG,14,{sudd:2,patina:.7,muscoli:[sol(2.3,.6,[1,0,0],.6,.08)]});
    [[.033,.2,.017,.022],[.009,.205,.0125,.019],[-.012,.198,.0115,.017],[-.029,.188,.0105,.015],[-.043,.174,.0095,.013]].forEach(function(t){ palla(F,t[2],.014,t[1],t[0]*z,MG,.8,t[3]/t[2],1,7); }); });      // le dita, l'alluce staccato
  /* il mantello di bronzo dorato: sulla spalla sinistra e giù per il fianco, il rotolo in vita, il grembo con la gamba sinistra fino alla caviglia e la caduta di pieghe
     fra le ginocchia, il lembo fuori dalla coscia destra, la schiena. Pieghe e orli dalla copia del 2024 */
  telo(BC,22,16,function(u,v){ var ph=(-25+240*u)*PI/180, k=Math.min(1,v/.18), cap=Math.sqrt(k*(2-k)), f=onde(u+.05*v,[[9,1,.3],[5,.7,1.8],[15,.3,.9]]), r=1+.17*f*(.15+v);
    return [-.045+(.05+.085*cap)*(1+.15*v)*r*Math.cos(ph), 1.1-.5*v+.03*(1-cap), -.2-(.05+.085*cap)*(1+.18*v)*r*Math.sin(ph), luce(f,1)]; },BR);      // sulla spalla e giù per il fianco sinistro
  pelle(BC,[[-.14,.63,-.2,.05,.045],[-.02,.62,-.215,.055,.05],[.1,.6,-.12,.06,.05],[.135,.6,.02,.055,.05],[.09,.61,.15,.05,.045],[-.02,.62,.21,.045,.04],[-.13,.63,.19,.035,.03]],BR,16,{sudd:3,patina:2.2,
    muscoli:[[.6,[0,1,.3],.14],[1.4,[.7,-.5,0],-.16],[2.1,[0,1,-.4],.15],[2.8,[.6,.6,0],-.14],[3.6,[0,-1,.5],.13],[4.5,[.5,.8,0],-.15],[5.3,[0,1,0],.12]].map(function(q){ return sol(q[0],.3,q[1],.7,q[2]); })});      // il rotolo in vita, attorcigliato
  telo(BC,28,26,function(u,v){      // il grembo: dalla vita alle ginocchia, poi giù fino ai piedi; il lato destro si ritira e lascia fuori il ginocchio destro
    var z=-.31+.4*u-.07*u*Math.min(1,Math.max(0,(v-.25)/.25)), lg=Math.exp(-Math.pow((z+.13)/.1,2)), rg=Math.exp(-Math.pow((z-.12)/.09,2)), co=Math.max(lg,rg);
    var yt=.585+.06*co-.12*Math.pow(Math.max(0,-z-.2)/.11,2), xk=.44+.05*lg, yb=.075+.1*Math.max(0,z+.02)/.1+.03*Math.exp(-Math.pow((z+.19)/.05,2)),      // l'orlo: più giù fra le gambe, alla caviglia sulla gamba sinistra, corto a destra
      xb=.4+.06*Math.exp(-Math.pow((z+.18)/.07,2))-.05*Math.exp(-Math.pow((z+.03)/.05,2))+.06*Math.max(0,z)/.1-.18*Math.pow(Math.max(0,-.24-z)/.07,2), x, y, nx, ny;      // in basso il telo segue lo stinco sinistro e rientra fra le gambe
    var f=onde(u+.12*v,[[5,1,0],[9,.6,1.3],[3,.8,2.2],[14,.25,.7]]), a=.008+.035*v*v+.01*v;
    if(v<.45){ var w=v/.45; x=-.1+(xk+.04-(-.1))*w; y=yt-.02*w; nx=0; ny=1; }
    else if(v<.56){ var th=(v-.45)/.11*PI/2; x=xk+.04+.07*Math.sin(th); y=yt-.02-.07*(1-Math.cos(th)); nx=Math.sin(th); ny=Math.cos(th); }
    else { var w2=(v-.56)/.44; x=xk+.11+(xb-xk-.11)*w2; y=yt-.09+(yb-(yt-.09))*w2+.012*onde(u,[[11,1,.4]])*w2*w2; nx=1; ny=0; }
    return [x+nx*a*f, y+ny*a*f, z, luce(f,1)*(1-.12*v)]; },BR);
  telo(BC,16,16,function(u,v){ var f=onde(u+.08*v,[[4,1,.5],[7,.5,2],[11,.25,1]]), e=Math.sin(u*PI);      // il lembo che scende fuori dalla coscia destra
    return [-.16+.5*u, .6-.46*v*(.72+.28*e)+.01*f*v, .225+.025*v+.035*f*(.25+v), luce(f,1)]; },BR);
  telo(BC,12,10,function(u,v){ var f=onde(u,[[5,1,.7],[9,.4,2]]), yt=1.0-.3*u;      // dietro: dalla spalla sinistra al fianco destro, giù sul sedile
    return [-.205-.03*v+.012*f*v, yt-(yt-.47)*v, -.2+.38*u, luce(f,1)]; },BR);
}
/* La Pigna di bronzo (27 novembre 2026; l'utente: «Anche la pigna»). Musei Vaticani (pagina del restauro del 2020): fatta fra il I e il II secolo d.C. da Publius Cincius Salvius,
   «doveva ornare un monumento pubblico della Roma antica, forse nel Campo Marzio»; alta quasi 4 m (en.wikipedia, «Fontana della Pigna», dalla pagina storica del Vaticano), un
   tempo gettava acqua dalla cima. Forma guardando la fotografia di Wikimedia Commons «Rome - Pine cone.jpg» (27 novembre 2026): un ovale appuntito in alto, largo poco più di metà
   dell'altezza, con le squame a file sfalsate, ognuna gonfia e appuntita in basso. Qui alta 3,9 m e larga 2,3 (la larghezza dalla fotografia). Le squame sono rigonfiamenti della
   stessa pelle. h0: dove poggia, in unità. Circa 8.600 triangoli con la base. */
function pigna(B,h0){
  var B0=B, BR=P.bronzo, k, j, mus=[];
  B=Object.create(B0); B.geo=function(g,c){ return B0.geo.call(this,g,P.statua); };      // il colore viene dalla patina della pelle; il tipo è quello delle statue
  for(k=0;k<15;k++) for(j=0;j<13;j++){ var t=.6+k*.6, a=(j+(k%2)*.5)/13*2*Math.PI, a2=a+Math.PI/13;      // quindici file di squame, tredici per fila, sfalsate
    mus.push({t:t,wt:.24,dir:[Math.cos(a),-.3,Math.sin(a)],wa:.13,h:.17},{t:t-.3,wt:.14,dir:[Math.cos(a),0,Math.sin(a)],wa:.2,h:-.1},{t:t,wt:.3,dir:[Math.cos(a2),0,Math.sin(a2)],wa:.07,h:-.08}); }      // la squama, gonfia in basso, il solco sotto e quello fra due squame
  pelle(B,[[0,h0,0,.035],[0,h0+.03,0,.08],[0,h0+.08,0,.105],[0,h0+.14,0,.115],[0,h0+.2,0,.113],[0,h0+.26,0,.1],[0,h0+.31,0,.08],[0,h0+.35,0,.055],[0,h0+.375,0,.03],[0,h0+.39,0,.006]],BR,78,{sudd:6,muscoli:mus,patina:2});
}
function casa(B,y,lx,lz,w,d,h,ry){ B.scatola(w,h+.3,d,lx,y-.3,lz,P.mattone,ry).falde(w+.2,.45,d+.2,lx,y+h,lz,P.coppi,ry,P.mattone); }

/* tracciato delle mura leonine (848-852): dal mausoleo di Adriano attorno al colle Vaticano, fino al Tevere. Coordinate relative a (-215,-92).
   Punti reali (OpenStreetMap): il lato nord è il Passetto fino a porta San Pellegrino; in cima al colle i due tratti superstiti nei giardini vaticani e la torre di San Giovanni,
   accanto a porta Pertusa; a sud porta Cavalleggeri e porta Santo Spirito. Fra un punto e l'altro il tracciato è interpolato. */
var LEO=(function(){ var L=[[-163,-120],[-233.3,-121],[-250,-124],[-272,-127],[-294,-124.5],[-300,-119],[-307,-111],[-313,-100.5],[-304,-96.5],[-285,-89],[-262,-87],[-240.2,-87.7],[-212,-86.5],[-196.5,-86.7],[-187,-84]], passi=[], zone=[];
  for(var i=0;i<L.length-1;i++){ var a=L[i], b=L[i+1], len=Math.hypot(b[0]-a[0],b[1]-a[1]), n=Math.max(1,Math.round(len/3.2));
    for(var k=0;k<n;k++){ var x=a[0]+(b[0]-a[0])*(k+.5)/n+215, z=a[1]+(b[1]-a[1])*(k+.5)/n+92; passi.push({x:x,z:z,len:len/n,ang:Math.atan2(-(b[1]-a[1]),b[0]-a[0]),tratto:i,ux:(b[0]-a[0])/len,uz:(b[1]-a[1])/len}); if(k%2===0) zone.push([x,z,2.4]); } }
  /* 30 novembre 2026, controllo sulle fonti (in coda a src/testi/topografia-fonti.md, «Basiliche e mura leonine»). Il tracciato regge: i punti stanno entro pochi metri dai resti
     di OpenStreetMap (src/roma/grezzi/q24.txt). Lanciani, The Destruction of Ancient Rome (1899), pp. 133-134: il muro «is twelve feet thick» (3,66 m: prima 4,5), e nel tratto in
     piano fra il Vaticano e Castel Sant'Angelo «has two galleries, one above the other. The lower gallery is supported by open arcades facing within» (le arcate furono murate
     nel Quattrocento: è il Passetto); sul colle «a plain wall with no galleries»; «The most exposed angles were protected by round towers, two of which are still in existence».
     Quindi: arcate verso l'interno nel tratto nord (numero, luce e altezza: schema), due torri tonde agli angoli del colle (la torre di San Giovanni, punto di OpenStreetMap, e
     l'angolo nord-ovest: posto scelto), le altre torri restano quadre come prima (la forma non la dice nessuna fonte letta). Le tre aperture sono le sole che nomina la vita di
     Leone IV, c. 73: la porta «que respicit ad sanctum Peregrinum», la postierla «ubi … castellum preminet que vocitatur sancti Angeli» e la postierla «que respicit ad scolam
     Saxonum»; dove stesse la prima lo dice RM_TOPO (porta San Pellegrino), le due postierle sono messe presso il castello e presso porta Santo Spirito (scelta). */
  var tondi=[[-313,-100.5,.95],[-300,-119,.85]], porte=[[RM_TOPO.porte['Porta San Pellegrino']||[-233.3,-121],.42],[[-170,-120.1],.24],[[-196.5,-86.7],.24]];
  function quadra(p,j){ return j%4===0 && !tondi.some(function(t){ return Math.hypot(t[0]+215-p.x,t[1]+92-p.z)<2.2; }); }      // una torre quadra ogni quattro tratti, salvo accanto a una tonda
  return {passi:passi,zone:zone,tondi:tondi,porte:porte,quadra:quadra}; })();
RM.leoTondi=LEO.tondi;      // la processione dell'852 (js/scene-tappe.js) le scansa

/* dal mondo al riferimento locale del gruppo dei Fori (origine 3,-8; rotazione -.35): così gli edifici si scrivono con le loro coordinate di scena reali */
function LF(x,z){ var dx=x-3, dz=z+8, c=Math.cos(-.35), s=Math.sin(-.35); return [dx*c-dz*s, dx*s+dz*c]; }
/* 29 novembre 2026, rifatta sulla voce letta per intero (Platner e Ashby, Curia Iulia): «The curia proper is a hall 25.20 metres by 17.61 metres, of brick-faced concrete, with a huge
   buttress at each angle» (prima 27 x 19 m, senza contrafforti); «A flight of steps led up to the entrance door»; la porta «5.90 metres in height» (prima 10,5 m); «Over the door were three
   large windows». L'altezza dell'aula (24 m al cornicione), la forma dei contrafforti, quanto sporgono e la grandezza delle finestre la voce non le dà: schema, detto in scheda */
var CURIA_W=1.761, CURIA_D=2.52, CURIA_F=CURIA_D/2;      // larghezza, profondità, fronte
function curiaAula(B,tetto,corpo){      // l'aula della Curia: corpo intonacato (o di mattoni, corpo), frontone, tre finestre, porta con i battenti di bronzo
  var F=CURIA_F, W=CURIA_W, c=corpo||P.intonaco;
  B.scatola(W,2.4,CURIA_D,0,0,0,c).falde(CURIA_D,.55,W+.06,0,2.4,0,tetto,PI/2,c);
  [-1,1].forEach(function(a){ [-1,1].forEach(function(b){ B.scatola(.3,2.45,.3,a*(W/2-.05),0,b*(F-.05),c); }); });      // i quattro contrafforti agli angoli
  B.vano(0,.25,F+.003,1,0,.4,.59,true).aperture(-.55,F+.01,.55,F+.01,3,1.05,.6,.24);      // la porta di 5,90 m e, sopra, le tre finestre
  B.scatola(.19,.57,.03,-.1,.25,F-.004,P.statua).scatola(.19,.57,.03,.1,.25,F-.004,P.statua);      // i due battenti, 11 cm fuori dal muro, davanti al vano scuro; 5 dicembre 2026 (giro 2 ter): bronzo scuro delle statue (P.statua) e non più il bronzo dorato dei tetti (P.bronzo), che li faceva giallo oro: le porte, oggi in San Giovanni in Laterano, sono di bronzo senza doratura (fotografia di Commons, «Bronze doors San Giovanni in Laterano 2006-09-07.jpg»; il verde di oggi è la patina, non disegnata)
}
function curiaScala(B,larga){      // «A flight of steps led up to the entrance door»: cinque gradini dal piano del Comizio alla soglia, 2,5 m più su (numero e larghezza: schema)
  B.gradinata(larga/2,.25,CURIA_F,CURIA_F+.6,P.travertino,-.02);      // giro A (5 dicembre 2026): tredici gradini di 19 cm al posto di cinque di 50 (numero e larghezza: schema)
}
function inForo(B,x,z,ry,fn){ var p=LF(x,z); return B.dentro(p[0],0,p[1],ry||0,fn); }
/* Monte Testaccio: il piede del monte com'è oggi, cioè il recinto del Parco Testaccio, «Monte de' Cocci» (OpenStreetMap, way 190994645; scaricato il 25 novembre 2026 con
   src/roma/grezzi/q15.txt, risultato in osm-testaccio.json), sfoltito a 12 punti (tolti i denti del recinto, sotto i 7 m), in coordinate relative al centro (-83.3,184.4).
   Prima si usava l'area archeologica (way 23921018: 4,3 ettari, 830 m di giro), che comprende anche le strade e le cantine attorno al monte. Arrotondato nel blocco del
   testaccio fa 2,75 ettari e 675 m di giro: più delle fonti (circa 2 ettari, 22.000 m² per il CEIPAC) e meno del «chilometro» di giro di Remesal e di Platner e Ashby;
   i due numeri delle fonti non stanno insieme (un triangolo di 2 ettari ha circa 650 m di giro). Forma triangolare come nella pianta a curve di livello di Remesal (p. 138). */
var TESTACCIO=[[-9.4,-2.1],[-8,-6.6],[1.7,-11.8],[2.6,-13.2],[3.7,-13],[5.5,-8.4],[6.2,.6],[8,6.8],[6.5,12],[3.6,14],[2.1,10.7],[-8.6,2.9]];
/* ---------- aiuti per i monumenti dell'inventario del 22 novembre 2026 (quelli che mancavano) ---------- */
function piede(x,z,r){ r=r||.8; return Math.min(RM.h(x,z),RM.h(x+r,z),RM.h(x-r,z),RM.h(x,z+r),RM.h(x,z-r)); }
/* un pezzo di un gruppo che segue il pendio (PENDIO): (X,Z) è l'origine della voce, (x,z) il punto reale in coordinate di scena, r il raggio dell'impronta */
function luogo(B,X,Z,x,z,ry,r,fn){ return B.dentro(x-X,piede(x,z,r)-quota(X,Z)-.05,z-Z,ry||0,fn); }
/* un tratto di mura serviane a rudere (27 novembre 2026, voci 'servianetermini' e 'servianeaventino'): (X,Z) l'origine della voce, linee le linee di mezzo [[a,b],…] in coordinate
   di scena, ciascuna divisa in pezzi di circa 7 m che seguono il terreno, con la cresta di altezza diversa (fra hMin e hMax, più bassa ai capi) e qualche blocco caduto al piede.
   Spessore 3 m e altezze: schema. Il seme fa sì che ogni tratto abbia il suo profilo. */
function muroServiano(B,X,Z,linee,seme,hMin,hMax){
  var rnd=RM.casuale(seme), q0=quota(X,Z);
  linee.forEach(function(l){ var a=l[0], b=l[1], dx=b[0]-a[0], dz=b[1]-a[1], L=Math.hypot(dx,dz), ang=Math.atan2(-dz,dx), n=Math.max(2,Math.round(L/.7)), k;
    for(k=0;k<n;k++){ var t=(k+.5)/n, mx=a[0]+dx*t, mz=a[1]+dz*t, yb=piede(mx,mz,.3)-q0-.05, h=hMin+(hMax-hMin)*(.35+.65*rnd())*(k===0||k===n-1?.55:1);
      B.scatola(L/n+.02,h+.1,.3,mx-X,yb-.1,mz-Z,P.tufo,ang);                                                               // un tratto di filari, con la cresta che sale e scende
      if(rnd()<.45) B.scatola(.12,.06,.09,mx-X+(rnd()-.5)*.3-Math.sin(ang)*.3,yb,mz-Z-Math.cos(ang)*.3+(rnd()-.5)*.2,P.tufo,rnd()*3); }      // un blocco caduto al piede
  });
}
/* obelisco a sezione quadrata: alto h con la cuspide (un decimo dell'altezza), lato alla base l (se manca, un decimo di h), su un basamento alto hb e largo lb */
function obelisco(B,h,l,hb,x,z,lb,cb,cg){      // cg (3 dicembre 2026, facoltativo): il colore del fusto; senza, il granito grigio di prima
  l=l||h*.1; var r=l/Math.SQRT2, hc=h*.1, g=cg||P.granito;
  if(hb>0) B.scatola(lb||l*1.5,hb,lb||l*1.5,x,0,z,cb||P.marmo);
  B.dentro(x,hb||0,z,PI/4,function(B){ B.cilindro(r,h-hc,0,0,0,g,r*.68,4).cilindro(r*.68,hc,0,h-hc,0,g,0,4); });
}
/* tempio piccolo (B.tempio aggiunge 5 m di podio per lato): podio w x d alto hp, colonne alte hc, nf sulla fronte; lati: periptero; fronte verso +z */
function tempietto(B,w,d,hp,hc,nf,x,z,ry,lati,zS){      // zS (giro A): dove comincia la scala davanti, se più avanti del solito
  var r=Math.min(.075,w/nf*.2), e=r*1.6, sp=(w-2*e)/(nf-1), nl=Math.max(2,Math.round((d-2*e)/sp)+1);
  return B.dentro(x,0,z,ry||0,function(B){
    B.scatola(w,hp,d,0,0,0,P.travertino); if(zS!==0) B.gradinata(w*.35,hp,d/2,zS||d/2+Math.max(.3,hp*1.5),P.travertino);      // zS 0: la scala la disegna chi chiama           // podio e scala sulla fronte (giro A, 5 dicembre 2026: prima la scala era un blocco solo alto quattro quinti del podio, fino a 2,6 m)
    B.scatola(w*(lati?.62:.86),hc,d*(lati?.62:.6),0,hp,-d*(lati?.06:.18),P.marmo);                                   // cella
    B.vano(0,hp,-d*(lati?.06:.18)+d*(lati?.31:.3)+.01,1,0,w*.18,hc*.7,true);                                       // la porta
    B.colonne(-w/2+e,d/2-e,w/2-e,d/2-e,nf,hc,r,hp);
    if(lati) B.colonne(-w/2+e,d/2-e,-w/2+e,-d/2+e,nl,hc,r,hp).colonne(w/2-e,d/2-e,w/2-e,-d/2+e,nl,hc,r,hp).colonne(-w/2+e,-d/2+e,w/2-e,-d/2+e,nf,hc,r,hp);
    else B.colonne(-w/2+e,d/2-e-sp,-w/2+e,d/2-e-sp,1,hc,r,hp).colonne(w/2-e,d/2-e-sp,w/2-e,d/2-e-sp,1,hc,r,hp);  // una colonna per lato nel pronao
    B.scatola(w,.12,d,0,hp+hc,0,P.marmo).falde(d,w*.2,w+.06,0,hp+hc+.12,0,P.coppi,PI/2,P.marmo);                // trabeazione e tetto
  });
}
/* arco a un fornice: largo w, profondo p, alto h; fornice largo f e alto hf (quadro: architrave piano); fronte verso +z */
/* Un muro attraversato da fornici veri (23 novembre 2026: prima gli archi erano toppe scure dipinte su un blocco pieno, e da vicino non ci si passava sotto con lo sguardo).
   Largo w, alto h, profondo p, la base a quota y; fornici: [[x del centro, larghezza, altezza, piatto]…], piatto = architrave dritto invece dell'arco. */
function muroForato(B,w,h,p,fornici,col,y){
  y=y||0; var N=RM.piccolo?8:16, P2=p/2, W2=w/2, ord=fornici.slice().sort(function(q,r){ return q[0]-r[0]; }), c=col||P.marmo;      // 5 dicembre 2026: 16 tratti per arco sul PC (da vicino l'arco a 8 tratti si vedeva a spigoli), 8 sui telefoni
  function arco(f){ var a=f[1]/2, hs=f[3]?f[2]:f[2]-a, l=[], k; if(f[3]) return [[f[0]-a,y+hs],[f[0]+a,y+hs]]; for(k=0;k<=N;k++){ var t=Math.PI*(1-k/N); l.push([f[0]+a*Math.cos(t),y+hs+a*Math.sin(t)]); } return l; }
  [1,-1].forEach(function(q){ var z=q*P2, xa=-W2;
    ord.forEach(function(f){ var l=arco(f), k; B.quad([xa,y,z],[l[0][0],y,z],[l[0][0],y+h,z],[xa,y+h,z],c);
      for(k=0;k<l.length-1;k++) B.quad([l[k][0],l[k][1],z],[l[k+1][0],l[k+1][1],z],[l[k+1][0],y+h,z],[l[k][0],y+h,z],c);
      xa=l[l.length-1][0]; });
    B.quad([xa,y,z],[W2,y,z],[W2,y+h,z],[xa,y+h,z],c); });
  ord.forEach(function(f){ var l=arco(f), a=f[1]/2, k; [f[0]-a,f[0]+a].forEach(function(x,j){ var yy=l[j?l.length-1:0][1]; B.quad([x,y,P2],[x,y,-P2],[x,yy,-P2],[x,yy,P2],c); });      // i piedritti
    for(k=0;k<l.length-1;k++) B.quad([l[k][0],l[k][1],P2],[l[k+1][0],l[k+1][1],P2],[l[k+1][0],l[k+1][1],-P2],[l[k][0],l[k][1],-P2],c); });                                      // l'intradosso
  B.quad([-W2,y,P2],[-W2,y,-P2],[-W2,y+h,-P2],[-W2,y+h,P2],c).quad([W2,y,-P2],[W2,y,P2],[W2,y+h,P2],[W2,y+h,-P2],c).quad([-W2,y+h,P2],[W2,y+h,P2],[W2,y+h,-P2],[-W2,y+h,-P2],c);
  return B;
}
/* La Domus Tiberiana sulle misure di Krause (giro «Palatino quater», 7 dicembre 2026; fascicolo src/testi/dossier/palatino.md, sezioni 1 e 24, e la CORREZIONE della sessione
   principale). Coordinate «di Krause»: centro (4,10; 26,34), girate di -0,7685; +x verso sud-est, +z verso sud-ovest; il basamento è 117,60 x 132,30 m (Krause 1987), cioè
   x da -5,95 a 5,95 e z da -6,69 a 6,69, spigoli A (5,95; 6,69) sud, B (-5,95; 6,69) ovest, C (-5,95; -6,69) nord, D (5,95; -6,69) est. Qui il lato nord-ovest è a -5,33,
   61 cm dentro, perché il clivo della Vittoria (via 39) gli corre accanto e Krause lo mette sotto il muro: 6 m in meno, dentro l'incertezza della pianta riportata (2-6 m).
   Piani: Krause dà il podio 6 m sopra il terreno a sud-est e 18 m a nord-ovest, il giardino a 50,00 m sul mare, la base del criptoportico a 40,00; Serlorenzi la Nova Via a
   23,40. Qui il piano del podio sta 6 m sopra il piano del colle (TT); verso il Foro il modello ha il rilievo accentuato 1,8 volte, e le sostruzioni coprono il suo dislivello
   (circa 65 m dalla via Nova contro i 27 dei resti): la facciata verso la via Nova è più alta del vero, e la scheda lo dice.
   I corpi, in coordinate di Krause (numeri del fascicolo riportati qui, punti della via 39 da RM_TOPO.strade[39]):
   - il basamento, coi muri ad arcate davanti ai lati verso il Velabro, la Magna Mater e l'Area Palatina;
   - l'ampliamento di Adriano attorno alla svolta del clivo all'angolo nord (Serlorenzi: «scavalcando il Clivus Victoriae con archi alti fino a 17 metri», fino alla Nova Via,
     facciata «alta complessivamente 28 metri» poggiata sugli edifici della via): la via passa sotto, in una galleria con due fornici;
   - il cuneo fra il lato nord-est del basamento e il clivo, riempito di sostruzioni (Krause: fino a 34 m), col fronte a quattro ordini d'archi verso la via (la «rampa coperta
     a 4 piani»);
   - la fila degli edifici bassi lungo la Nova Via (Serlorenzi, fig. 1 e 3: due piani, campate di circa 5,8 m, porte ad arco, tre rampe verso il colle, un arco sopra la via e,
     presso la casa delle Vestali, cinque archi di contrasto); misure prese a occhio sulla barra di scala;
   - in cima la forma di Nerone (Tomei 1992, fig. 21, da Krause fig. 13): un nucleo a croce con il cortile, quattro giardini agli angoli, la peschiera ellittica col canale
     nell'angolo sud, il criptoportico lungo il lato sud-est (Romanelli: 130 m, largo 4,10, diciotto bocche di lupo), il criptoportico centrale sotto terra (solo le bocche
     di luce) e il giardino pensile col portico sopra gli archi dell'angolo nord.
   Forme, altezze, numero degli archi, tetti e alberi sono schema, detto nella scheda. secca: la peschiera senz'acqua (dal 537, scelta come le altre vasche). */
var PRATO_TIB=RM.col(0x8b8e63), PRATO_LASCIATO=RM.col(0x8f8a62), MACERIE_STADIO=RM.col(0xa29478);      // MACERIE_STADIO: il fondo dello stadio palatino dal 500, terra e calcinacci (Lanciani: 60-90 cm di macerie)      // Palatino quater B: l'erba della cima della Tiberiana, curata e poi lasciata (più secca e più gialla); tinte da prato estivo romano, scelta
function tiberianaKrause(B,Y0,secca){
  var rov=secca>2;      // dall'800 (giro «Palatino, rovina e facciate»): l'ordine in cima dei fronti rotto a tratti, la corte senza tetti (si veda fronte e la corte più sotto)
  var CX=4.0975, CZ=26.3425, R=-.7685, cR=Math.cos(R), sR=Math.sin(R), T=7.22-Y0, TT=T+.6, yb=.6-Y0, PC=!RM.piccolo, i, j, k;
  function gS(x,z){ var wx=CX+x*cR+z*sR, wz=CZ-x*sR+z*cR; return (RM.hSuolo?RM.hSuolo(wx,wz):RM.h(wx,wz))-Y0; }      // il terreno disegnato, in coordinate di Krause
  /* un prisma su un poligono qualsiasi a stella dal baricentro; lati: quali facce disegnare (lato k fra il punto k e il k+1); cima e fondo a ventaglio */
  function prismaN(pts,y0,y1,col,cima,lati,fondo,colCima,fan){
    var n=pts.length, a=0, P2=pts.slice(), L=lati?lati.slice():null;
    for(k=0;k<n;k++){ var p=pts[k], q=pts[(k+1)%n]; a+=p[0]*q[1]-q[0]*p[1]; }
    if(a>0){ P2.reverse(); if(L){ var L2=[]; for(j=0;j<n;j++) L2[j]=L[((n-2-j)%n+n)%n]; L=L2; } }
    for(k=0;k<n;k++){ if(L&&!L[k]) continue; var p1=P2[k], q1=P2[(k+1)%n]; B.quad([p1[0],y0,p1[1]],[q1[0],y0,q1[1]],[q1[0],y1,q1[1]],[p1[0],y1,p1[1]],col); }
    var cx=0, cz=0; P2.forEach(function(p){ cx+=p[0]; cz+=p[1]; }); cx/=n; cz/=n; if(fan){ cx=fan[0]; cz=fan[1]; }      // fan: il punto da cui si vede tutto il contorno, se il baricentro non basta
    if(cima) for(k=0;k<n;k++){ var p2=P2[k], q2=P2[(k+1)%n]; B.tri([cx,y1,cz],[p2[0],y1,p2[1]],[q2[0],y1,q2[1]],colCima||col); }
    if(fondo) for(k=0;k<n;k++){ var p3=P2[k], q3=P2[(k+1)%n]; B.tri([cx,y0,cz],[q3[0],y0,q3[1]],[p3[0],y0,p3[1]],col); }
  }
  /* un fronte ad archi davanti alla faccia di un corpo, da A a Bq (punti della faccia), n il verso di fuori: ordini più alti in basso, archi veri (muroForato) con la stanza in ombra
     dietro, una cornice di travertino fra un ordine e l'altro. Gli archi che resterebbero sotto il terreno non si aprono. Sui telefoni gli archi solo disegnati sulla faccia. */
  /* op (giro «Palatino, rovina e facciate», 7 dicembre 2026): stretti, gli ordini sopra il primo con archi alti e stretti (circa 1 a 3: il fianco verso il Velabro e l'ampliamento di
     Adriano, nelle fotografie di oggi e nel prospetto di Serlorenzi e altri 2016, fig. 2; il primo ordine resta di arcate più larghe e basse); dall'800 (rov) l'ordine in cima è rotto
     a tratti di uno-tre archi, ognuno alto a modo suo, e gli archi che finirebbero sopra la cresta non ci sono (quanti e quali: schema) */
  function fronte(A,Bq,n,top,ord,na,aw,ya,op){
    var dx=Bq[0]-A[0], dz=Bq[1]-A[1], L=Math.hypot(dx,dz), ux=dx/L, uz=dz/L, ry=Math.atan2(-uz,ux), sl=(n[0]*-uz+n[1]*ux)>0?1:-1, rn=RM.casuale(Math.floor(semePal(A[0]+Bq[1]*.3,A[1]+Bq[0]*.7)*9e5)+5);
    var mx=(A[0]+Bq[0])/2+n[0]*.195, mz=(A[1]+Bq[1])/2+n[1]*.195, pe=[], sp=0, y0, ll, stretti=op&&op.stretti;
    if(ya==null){ ya=1e9; for(j=0;j<=12;j++) ya=Math.min(ya,gS(A[0]+dx*j/12+n[0]*.4,A[1]+dz*j/12+n[1]*.4)); ya-=.25; }
    for(ll=0;ll<ord;ll++){ pe.push(1.3-.6*ll/Math.max(1,ord-1)); sp+=pe[ll]; }
    y0=ya;
    for(ll=0;ll<ord;ll++){ var h=(top-ya)*pe[ll]/sp, cima=ord>2&&ll===ord-1, ah=Math.min(h*(cima?.5:.72),1.7), awl=cima?aw*.55:aw, fr=[], rotto=rov&&ll===ord-1, pezzi=null;
      if(stretti&&ll>0){ awl=aw*.62; ah=Math.min(h*.82,awl*3); }      // archi alti e stretti negli ordini sopra il primo
      if(rotto){ pezzi=[]; var u0=0; while(u0<na){ var kk=Math.min(na-u0,1+Math.floor(rn()*3)), hq=rn(); pezzi.push([u0,u0+kk,h*(hq<.3?1:.3+.6*hq)]); u0+=kk; } }      // dall'800: tratti di uno-tre archi, la cresta di ognuno a modo suo
      for(i=0;i<na;i++){ var u=-L/2+L/na*(i+.5), qx=A[0]+ux*(u+L/2), qz=A[1]+uz*(u+L/2), hP=h;
        if(pezzi) pezzi.forEach(function(p){ if(i>=p[0]&&i<p[1]) hP=p[2]; });
        var ahP=(pezzi&&ah+.1>=hP)?(PC?hP-.12:0):ah;      // dove la cresta taglia l'arco resta il vano fra i piloni, senza l'arco (solo sul PC: sui telefoni, per i triangoli, l'arco tagliato non c'è)
        if(gS(qx+n[0]*.4,qz+n[1]*.4)<y0+ah*.45&&ahP>ah*.45){ fr.push([u,awl,ahP,ahP<ah]); B.vano(qx+n[0]*.008,y0+.04,qz+n[1]*.008,n[1],-n[0],awl*.8,ahP-.1,ahP<ah); } }
      if(pezzi){ var y0p=y0; if(PC) pezzi.forEach(function(p){ var a0=-L/2+L/na*p[0], a1=-L/2+L/na*p[1], cu=(a0+a1)/2, frp=fr.filter(function(q){ return q[0]>a0&&q[0]<a1; }).map(function(q){ return [q[0]-cu,q[1],q[2]]; });
          B.dentro(mx+ux*cu,y0p,mz+uz*cu,ry,function(B){ muroForato(B,a1-a0+.004,p[2],.35,frp,P.mattone,0); }); });
        y0+=h; continue; }
      var tratti=[], t0=null; if(ll<ord-1) for(i=0;i<=na;i++){ var sopra=i<na && gS(A[0]+ux*L/na*(i+.5)+n[0]*.3,A[1]+uz*L/na*(i+.5)+n[1]*.3)<y0+h-.1;      // la cornice solo dove esce dal terreno, a tratti di campata (sepolta usciva sotto il suolo)
        if(sopra&&t0===null) t0=i; if(!sopra&&t0!==null){ tratti.push([t0,i]); t0=null; } }
      if(PC) (function(y0,h,fr,tratti){ B.dentro(mx,y0,mz,ry,function(B){ muroForato(B,L,h,.35,fr,P.mattone,0);
        tratti.forEach(function(t){ var a0=-L/2+L/na*t[0]-(t[0]?0:.05), a1=-L/2+L/na*t[1]+(t[1]===na?.05:0); B.scatola(a1-a0,.07,.46,(a0+a1)/2,h-.035,.095*sl,P.travertino); }); }); })(y0,h,fr,tratti);
      y0+=h; }
    return ya;
  }
  /* un muro con un fornice sopra una via: da A a Bq (in pianta), il fornice al punto c (distanza da A lungo il muro), largo lw e alto lh sopra yv; il muro da y0 a top */
  function portale(A,Bq,c,lw,lh,yv,y0,top,sp){
    var dx=Bq[0]-A[0], dz=Bq[1]-A[1], L=Math.hypot(dx,dz), ry=Math.atan2(-dz/L,dx/L);
    B.dentro((A[0]+Bq[0])/2,y0,(A[1]+Bq[1])/2,ry,function(B){ muroForato(B,L,top-y0,sp||.35,[[c-L/2,lw,yv-y0+lh]],P.mattone,0); });
  }
  /* ---- il basamento: il corpo pieno (le facce dei muri ad arcate stanno 37 cm più in fuori) ---- */
  var XO=-4.96, XE=5.58, ZS=6.32, ZN=-6.69;
  prismaN([[XO,ZS],[XE,ZS],[XE,ZN],[XO,ZN]],yb,TT,P.mattone,false,[true,true,false,true]);      // il lato nord-est sta dentro il cuneo e l'ampliamento: non si disegna; la cima è il piano lastricato (più sotto)
  /* ---- il cuneo verso il clivo (fra il lato nord-est e la via) e il pezzo sotto l'ampliamento: fino al piano del podio ---- */
  var I2=[-5.224,-7.125], I3=[-4.594,-7.946], IE=[-2.074,-8.93], F1=[-1.94,-8.585], F2=[-.402,-9.186], F3=[XE,-9.708];      // I: l'orlo della galleria, 62 cm dal mezzo della via; F: la faccia del cuneo, 99 cm dal mezzo (il fronte ad archi esce fino a 62)
  var XU=-1.199;                                                                                  // dove la linea dell'uscita della galleria incontra il lato nord-est
  prismaN([[-5.23,ZN],[XU,ZN],IE,I3,I2],yb,TT,P.mattone,true,[false,true,true,true,true],false,P.travertino);      // il pezzo lungo la galleria
  prismaN([[XU,ZN],[XE,ZN],F3,F2,F1],yb,TT,P.mattone,true,[false,true,true,true,false],false,P.travertino);        // il cuneo dopo l'uscita
  /* ---- l'ampliamento di Adriano sopra la svolta: la parte alta sopra la galleria e la parte bassa a nord della via ---- */
  var yV=-6.2, yU=yV+1.7, O1=[-6.47,ZN], O2=[-6.456,-7.555], O3=[-5.366,-8.974], OE=[-2.526,-10.084], NE=[-3.003,-11.305], NW=[-7,-9.803];      // yV: la quota della via nella galleria (0,90 nel mondo); yU: la cima del fornice, 17 m sopra
  prismaN([[-7,ZN],[-5.23,ZN],I2,I3,IE,NE,NW],yU,TT,P.mattone,true,[true,false,false,false,true,true,true],true,P.travertino,[-6,-8.5]);      // la parte alta: il fondo è la volta piana della galleria
  prismaN([[-7,ZN],O1,O2,O3,OE,NE,NW],yb,yU,P.mattone,false,[true,true,true,true,true,true,true]);                                   // la parte bassa, fra la via e la via Nova
  portale([-7,ZN-.175],[XO,ZN-.175],-5.86+7,1.2,1.7,yV,yb,TT);                                                                          // l'entrata della galleria, verso sud-ovest
  (function(){ var A=[-3.003+.931*.18,-11.305-.364*.18], Bq=[-1.94+.931*.18,-8.585-.364*.18]; portale(A,Bq,Math.hypot(-2.3-A[0],-9.507-A[1]),1.2,1.7,yV,yb,TT); })();      // l'uscita, verso nord-est
  [-4.05,-2.55,-1.05].forEach(function(y){ [-6.62,-5.85,-5.3].forEach(function(x){ B.vano(x,y,ZN+.008,1,0,.42,.95); });      // sopra i due fornici, le aperture dei piani dell'ampliamento (schema)
    [.35,1.0,1.65,2.3].forEach(function(t){ B.vano(-3.003+1.063*t/2.92+.931*.356,y,-11.305+2.72*t/2.92-.364*.356,-.364,-.931,.42,.95); }); });
  /* ---- i fronti ad archi ---- */
  var yNW=fronte([XO,ZN],[XO,ZS],[-1,0],TT,4,13,.55,null,{stretti:true});                                                     // lato nord-ovest, lungo il clivo
  fronte([XO,ZS],[XE,ZS],[0,1],TT,3,11,.6);                                                       // lato sud-ovest, verso la Magna Mater (dove il terreno sale gli archi restano chiusi)
  fronte([XE,ZS],[XE,F3[1]],[1,0],TT,2,15,.5);                                                    // lato sud-est, verso l'Area Palatina, fino alla punta del cuneo
  fronte(F1,F2,[-.364,-.931],TT,4,2,.55,yV-.25);                                                  // il cuneo verso il clivo: quattro ordini, la «rampa coperta a 4 piani»
  fronte(F2,F3,[-.0869,-.9962],TT,4,7,.55,yV-.25);
  fronte([-7,-9.803],[-7,ZN],[-1,0],TT,4,3,.55,null,{stretti:true});                                                  // l'ampliamento, verso il Velabro e Santa Maria Antiqua
  /* la facciata verso la via Nova: in basso i due piani degli edifici della via (porte ad arco e finestre), sopra gli ordini d'archi di Adriano */
  (function(){ var A=[-7,-9.803], Bq=NE, n=[-.352,-.936], dx=Bq[0]-A[0], dz=Bq[1]-A[1], L=Math.hypot(dx,dz), ya=gS(-5,-10.8)-.1, yr=ya+.9;
    for(i=0;i<7;i++){ var t=(i+.5)/7, qx=A[0]+dx*t+n[0]*.008, qz=A[1]+dz*t+n[1]*.008; B.vano(qx,ya+.02,qz,n[1],-n[0],.3,.42).vano(qx,ya+.55,qz,n[1],-n[0],.18,.24); }
    B.dentro((A[0]+Bq[0])/2+n[0]*.06,ya,(A[1]+Bq[1])/2+n[1]*.06,Math.atan2(-dz/L,dx/L),function(B){ B.scatola(L,.06,.14,0,.88,0,P.travertino); });      // la cornice sopra i due piani
    fronte(A,Bq,n,TT,3,5,.6,yr,{stretti:true}); })();
  B.scatola(.42,.05,13.4,XO-.37-.21,TT-.05,0,P.travertino).scatola(.035,.1,13.4,XO-.37-.4,TT,0,P.mattone);      // il balcone a un ordine sul lato verso il Velabro (Platner e Ashby, «all round the exterior of the substructions»), col parapetto
  /* Palatino, rovina e facciate (7 dicembre 2026): Lugli (1958) dice che dopo l'incendio dell'80 Domiziano rifece la fronte sul clivo della Vittoria «con una loggia a due piani su
     mensole di travertino»; Platner e Ashby danno un balcone a due ordini sopra il clivo e uno a un ordine tutto attorno. Qui, sul lato lungo il clivo, il secondo piano della loggia
     sopra la cornice dell'ordine più basso degli archi stretti, e sotto i due piani le mensole di travertino (sui telefoni senza mensole). Altezza, profondità e passo delle mensole:
     schema. Dall'800 il parapetto del piano basso è caduto a tratti (schema). */
  (function(){ var yL=yNW+(TT-yNW)*3.3/4, xL=XO-.37-.21, m;
    B.scatola(.42,.05,13.4,xL,yL,0,P.travertino);
    for(m=-6.6;m<=6.61;m+=rov?.9:.45) if(!rov||semePal(m,yL)<.6) B.scatola(.035,.1,rov?.8:.42,XO-.37-.4,yL+.05,m,P.mattone);      // il parapetto (dall'800 a tratti)
    if(PC) for(m=-6.5;m<=6.51;m+=.52){ B.scatola(.3,.08,.1,XO-.37-.15,yL-.086,m,P.travertino).scatola(.3,.08,.1,XO-.37-.15,TT-.136,m,P.travertino); } })();      // le mensole sotto i due piani
  /* ---- la fila degli edifici lungo la via Nova (Serlorenzi): a pezzi di quattro campate, ognuno sul suo terreno ---- */
  var N0=[-6.35,-11.03], dn=[.936,-.352], nN=[.352,.936];
  function suNova(s,o){ return [N0[0]+dn[0]*s+nN[0]*o, N0[1]+dn[1]*s+nN[1]*o]; }
  var rNova=Math.atan2(-dn[1],dn[0]);
  for(var s0=3.4;s0<17.3;s0+=2.32){ var s1=Math.min(s0+2.32,17.43), c=suNova((s0+s1)/2,1.05), yr0=Math.min(gS(suNova(s0,.55)[0],suNova(s0,.55)[1]),gS(suNova(s1,.55)[0],suNova(s1,.55)[1]))-.06;
    (function(s0,s1,c,yr0){ B.dentro(c[0],yr0,c[1],rNova,function(B){ var w=s1-s0;
      B.scatola(w-.02,.9,1,0,0,0,P.mattone).falde(w-.02,.18,1.04,0,.9,0,P.coppi,0,P.mattone);
      var nc=Math.max(1,Math.round(w/.58)); for(i=0;i<nc;i++){ var x=-w/2+w/nc*(i+.5); B.vano(x,.02,-.508,-1,0,.3,.42).vano(x,.55,-.508,-1,0,.16,.22); } }); })(s0,s1,c,yr0); }
  RM.tiberianaRampe=0; [9.6,13.8,16.6].forEach(function(s){ var a=suNova(s,1.55), b=suNova(s,3.0), ya=gS(a[0],a[1])+.9, yb2=gS(b[0],b[1])+.05; if(yb2<ya+.3) return; RM.tiberianaRampe++;      // le tre rampe verso il colle, dal tetto della fila (schema); solo dove il terreno del modello sale
    B.dentro((a[0]+b[0])/2,0,(a[1]+b[1])/2,rNova,function(B){ var p=[[-.18,ya,-.725],[.18,ya,-.725],[.18,yb2,.725],[-.18,yb2,.725]];
      B.quad(p[0],p[1],p[2],p[3],P.travertino).quad([-.18,ya-.2,-.725],[.18,ya-.2,-.725],p[1],p[0],P.mattone).quad([.18,ya-.2,-.725],[.18,yb2-.2,.725],p[2],p[1],P.mattone).quad([-.18,yb2-.2,.725],[-.18,ya-.2,-.725],p[0],p[3],P.mattone); }); });
  /* gli archi che scavalcano la via Nova: cinque archi di contrasto presso la casa delle Vestali e un arco più avanti (Serlorenzi); spessore e altezze: schema */
  [.8,1.6,2.4,3.2,4.0,9.2].forEach(function(s,q){ var a=suNova(s,.55), b=suNova(s,-.75), yv=gS(suNova(s,0)[0],suNova(s,0)[1]), top=yv+(q===5?1.5:1.25);      // dall'orlo della facciata a un pilastro appena oltre la via (la via è larga 9 m): la casa delle Vestali del modello sta 5 m più in là
    portale([b[0],b[1]],[a[0],a[1]],.75,1.0,q===5?1.05:.85,yv,yv-.15,top,.25); });
  /* ---- in cima: la forma di Nerone ---- */
  var H1=1.4, H2=.9, ltP=B.lt;
  /* Palatino quater B (dicembre 2026): il prato non più verde pieno e acceso ma un erba secca con la grana del prato (il tipo 3 dello shader, con lt: il colore non è P.prato);
     gli alberi non sono più palline nella geometria del palazzo: sono gli alberi della città (TIB_PIANTE, più sotto, e RM.hortiPiante in js/citta.js), con la specie e la misura
     vera; nessuna fonte dice quali piante ci fossero (Tomei 1992: il terrapieno «che possiamo supporre sistemato a giardino»): cipressi, pini e lecci sono una scelta, detta in scheda.
     Dal 750 (f 2: il palazzo è «chiuso») il giardino non è più curato: viali e siepi spariscono sotto l'erba e gli alberi crescono da sé, come negli horti lasciati. */
  B.lt=3; prismaN([[XO-.37,ZS+.37],[XE+.37,ZS+.37],[XE+.37,ZN],[XO-.37,ZN]],TT,TT+.03,secca>1?PRATO_LASCIATO:PRATO_TIB,true,null,false,secca>1?PRATO_LASCIATO:PRATO_TIB); B.lt=ltP;      // il terrapieno sopra le volte, «che possiamo supporre sistemato a giardino» (Tomei 1992)
  /* Palatino sexies (7 dicembre 2026; Krause 1985, fig. 141, «Conjectural Restoration of the Ground Storey», guardata e misurata: barra 75 m = 450 pixel, cioè 6 pixel per metro;
     il podio misura 719 x 795 pixel, 119,8 x 132,5 m, e torna coi 117,60 x 132,30 di Krause 1987; la figura ha il nord in basso a destra, quindi il Foro in basso). In cima Krause
     disegna tre fasce lungo il lato lungo, divise da due muri sottili; in quella di mezzo, al centro, una corte di 30,3 x 45,7 m con un colonnato di 20,3 x 34,7 m (otto colonne sui
     lati lunghi, cinque sui corti) e, sul lato corto verso il Foro, un'esedra ribassata larga 13 m; la corte sta sopra il criptoportico centrale (100 x 150 piedi, 29,6 x 44,4 m).
     Qui: la corte riportata col centro del podio (scarto di lettura circa 1 m), un portico attorno al cortile e quattro ali a due falde alte 10 m, l'esedra con la mezza cupola; i
     due muri delle fasce, alti 3 m, fino ai capi del podio; nelle due fasce laterali i giardini di prima (siepi, viali, alberi, peschiera); nei due terzi liberi della fascia di
     mezzo due aiuole lunghe ai lati di un viale. Krause stesso la dice congetturale; altezze, tetti, finestre, il giardino nel cortile e le aiuole sono schema (detto in scheda).
     Prima (giro Palatino quater A, da Tomei 1992) qui c'era un nucleo a croce con quattro ali basse, che dall'alto sembrava un padiglione bianco fra alberi più alti di lui. */
  var KX0=-1.56, KX1=1.48, KZ0=-2.16, KZ1=2.41, CX0=-1.06, CX1=.98, CZ0=-1.59, CZ1=1.875, HW=1.0, yC=TT+.03;      // la corte: muri di fuori e colonnato, coordinate di Krause
  if(secca<2) [[XO-.37,-4.6,-.3,.3],[5.2,XE+.37,-.3,.3],[-4.14,KX0-.04,-.3,.3],[KX1+.04,4.74,-.3,.3],[-4.6,-4.14,-4.9,4.9],[4.74,5.2,-4.9,4.9],[-.34,.26,ZN,KZ0-.42],[-.34,.26,KZ1+.04,ZS+.37]].forEach(function(r){      // i viali: il traverso fino ai muri delle fasce, i due lungo i giardini, quello sull'asse della fascia di mezzo (schema)
    B.scatola(r[1]-r[0],.01,r[3]-r[2],(r[0]+r[1])/2,yC,(r[2]+r[3])/2,P.terra); });
  if(secca<2) [[-4.14,-1.68,-4.44,-2.3],[1.9,4.74,-4.44,-2.3],[-4.14,-1.68,2.3,4.44],[1.9,4.74,2.3,4.44]].forEach(function(g){      // i quattro giardini delle fasce laterali, chiusi da una siepe bassa di bosso (schema)
    [[g[0],g[1],g[2],g[2]+.05],[g[0],g[1],g[3]-.05,g[3]],[g[0],g[0]+.05,g[2]+.05,g[3]-.05],[g[1]-.05,g[1],g[2]+.05,g[3]-.05]].forEach(function(s){ B.scatola(s[1]-s[0],.06,s[3]-s[2],(s[0]+s[1])/2,yC,(s[2]+s[3])/2,P.chioma); }); });
  [[KX0,ZN+.05,KZ0],[KX0,KZ1,ZS-.05],[KX1,ZN+.05,KZ0],[KX1,KZ1,ZS-.05]].forEach(function(m){ var L=m[2]-m[1];      // i due muri sottili fra le fasce, fuori dalla corte
    B.scatola(.07,.3,L,m[0],yC,(m[1]+m[2])/2,P.intonaco).scatola(.11,.025,L,m[0],yC+.3,(m[1]+m[2])/2,P.travertino); });
  if(secca<2) [[ZN+.12,KZ0-.5],[KZ1+.12,ZS-.12]].forEach(function(t){ [[KX0+.1,-.37],[.29,KX1-.1]].forEach(function(u){ var ltA=B.lt; B.lt=3;      // le due aiuole lunghe nei due terzi liberi della fascia di mezzo, bordate di bosso (schema)
    B.scatola(u[1]-u[0]-.1,.04,t[1]-t[0]-.1,(u[0]+u[1])/2,yC,(t[0]+t[1])/2,PRATO_TIB); B.lt=ltA;      // dentro le siepi, senza toccarle (i fondi alla stessa quota, collaudo)
    [[u[0],u[1],t[0],t[0]+.05],[u[0],u[1],t[1]-.05,t[1]],[u[0],u[0]+.05,t[0]+.05,t[1]-.05],[u[1]-.05,u[1],t[0]+.05,t[1]-.05]].forEach(function(s){ B.scatola(s[1]-s[0],.07,s[3]-s[2],(s[0]+s[1])/2,yC,(s[2]+s[3])/2,P.chioma); }); }); });
  /* la corte: quattro ali attorno al cortile (le lunghe per tutta la lunghezza, le corte fra le lunghe), il portico, il cortile a giardino, l'esedra verso il Foro */
  [[KX0,CX0],[CX1,KX1]].forEach(function(u){ var w=u[1]-u[0], d=KZ1-KZ0, x=(u[0]+u[1])/2, z=(KZ0+KZ1)/2;
    if(rov){ guscio(B,w,HW,d,x,yC,z,P.intonaco,.5); return; }      // dall'800 le ali senza tetto né piano di sopra, la cresta a gradini (schema, come i palazzi accanto: ROVINA_PAL)
    B.scatola(w,HW,d,x,yC,z,P.intonaco).falde(d,.26,w+.08,x,yC+HW,z,P.coppi,PI/2,P.intonaco); });
  [[CZ1,KZ1],[KZ0,CZ0]].forEach(function(t){ var w=CX1-CX0+.04, d=t[1]-t[0], x=(CX0+CX1)/2, z=(t[0]+t[1])/2;
    if(rov){ guscio(B,w,HW-.02,d,x,yC,z,P.intonaco,.5); return; }
    B.scatola(w,HW-.02,d,x,yC,z,P.intonaco).falde(w,.26,d+.08,x,yC+HW-.02,z,P.coppi,0,P.intonaco); });
  B.aperture(KX0,KZ0+.2,KX0,KZ1-.2,9,yC+.12,.3,.16,true).aperture(KX1,KZ1-.2,KX1,KZ0+.2,9,yC+.12,.3,.16,true).aperture(KX0+.2,KZ1,KX1-.2,KZ1,6,yC+.12,.3,.16,true);      // le finestre basse: lati nord-ovest, sud-est, sud-ovest
  if(!rov){ B.aperture(KX0,KZ0+.2,KX0,KZ1-.2,9,yC+.58,.24,.14,true).aperture(KX1,KZ1-.2,KX1,KZ0+.2,9,yC+.58,.24,.14,true).aperture(KX0+.2,KZ1,KX1-.2,KZ1,6,yC+.58,.24,.14,true);      // e quelle alte (dall'800 il piano di sopra non c'è più)
    B.aperture(KX1-.2,KZ0,.56,KZ0,2,yC+.58,.24,.14,true).aperture(-.84,KZ0,KX0+.2,KZ0,2,yC+.58,.24,.14,true); }          // lato verso il Foro, ai lati dell'esedra
  (function(){ var q=.08, a0=CX0+q, a1=CX1-q, b0=CZ0+q, b1=CZ1-q, hc=.6, dx=(a1-a0)/4, dz=(b1-b0)/7;
    B.colonne(a0,b0,a0,b1,8,hc,.032,yC).colonne(a1,b0,a1,b1,8,hc,.032,yC).colonne(a0+dx,b0,a1-dx,b0,3,hc,.032,yC).colonne(a0+dx,b1,a1-dx,b1,3,hc,.032,yC);      // il colonnato, otto colonne sui lati lunghi e cinque sui corti (Krause)
    if(!rov) [[CX0,a0+.03,b0-.03,b1+.03],[a1-.03,CX1,b0-.03,b1+.03],[a0+.03,a1-.03,CZ0,b0+.03],[a0+.03,a1-.03,b1-.03,CZ1]].forEach(function(r){ B.scatola(r[1]-r[0],.035,r[3]-r[2],(r[0]+r[1])/2,yC+hc,(r[2]+r[3])/2,P.coppi); });      // il tetto del portico, fra il colonnato e le ali
    var ltA=B.lt; B.lt=3; B.scatola(a1-a0-.1,.02,b1-b0-.1,(a0+a1)/2,yC,(b0+b1)/2,secca>1?PRATO_LASCIATO:PRATO_TIB); B.lt=ltA;      // il cortile a giardino (schema)
    for(i=0;i<4;i++) B.scatola(.12,.012,.08,-.4+i*.42,yC+.021,i%2?-1.2:1.4,P.ombra); })();      // le bocche di luce del criptoportico centrale, che sta sotto la corte (100 x 150 piedi): schema
  (function(){ var ex=-.14, rx=.67, rz=.38, pr=[], k;      // l'esedra ribassata sul lato verso il Foro, misurata sulla fig. 141 (larga 13 m, sporge 4 m); altezza e mezza cupola: schema
    for(k=0;k<=12;k++){ var a=PI*k/12; pr.push([ex+rx*Math.cos(a),KZ0-rz*Math.sin(a)]); }
    B.striscia(pr,yC,pr,yC+HW*.8,P.intonaco,false).striscia(pr.slice().reverse(),yC,pr.slice().reverse(),yC+HW*.8,P.intonaco,false);
    for(k=0;k<(rov?0:4);k++){ var t0=PI/2*k/4, t1=PI/2*(k+1)/4, r0=Math.cos(t0), r1=Math.cos(t1);      // dall'800 la mezza cupola dell'esedra non c'è più (schema)
      var a0=pr.map(function(p){ return [ex+(p[0]-ex)*r0,KZ0+(p[1]-KZ0)*r0]; }), a1=pr.map(function(p){ return [ex+(p[0]-ex)*r1,KZ0+(p[1]-KZ0)*r1]; });
      B.striscia(a0,yC+HW*.8+.3*Math.sin(t0),a1,yC+HW*.8+.3*Math.sin(t1),P.coppi,false).striscia(a0.slice().reverse(),yC+HW*.8+.3*Math.sin(t0),a1.slice().reverse(),yC+HW*.8+.3*Math.sin(t1),P.coppi,false); } })();
  /* la peschiera ellittica col canale, nell'angolo sud: orlo di marmo, acqua fino al 537 */
  (function(){ var cx=4.55, cz=5.3, ra=.42, rb=.78, N=18, y1=TT+.09, yA=TT+.065, o=[], q=[];
    for(i=0;i<N;i++){ var a=2*PI*i/N; o.push([cx+ra*Math.cos(a),cz+rb*Math.sin(a)]); q.push([cx+(ra-.06)*Math.cos(a),cz+(rb-.06)*Math.sin(a)]); }
    for(i=0;i<N;i++){ var a0=o[i], a1=o[(i+1)%N], b0=q[i], b1=q[(i+1)%N];
      B.quad([a1[0],TT+.03,a1[1]],[a0[0],TT+.03,a0[1]],[a0[0],y1,a0[1]],[a1[0],y1,a1[1]],P.marmo).quad([a1[0],y1,a1[1]],[a0[0],y1,a0[1]],[b0[0],y1,b0[1]],[b1[0],y1,b1[1]],P.marmo)
       .quad([b1[0],y1,b1[1]],[b0[0],y1,b0[1]],[b0[0],yA-.04,b0[1]],[b1[0],yA-.04,b1[1]],P.marmo).tri([cx,yA,cz],[b1[0],yA,b1[1]],[b0[0],yA,b0[1]],secca?P.terra:P.acqua); }
    [-.05,.05].forEach(function(d){ B.scatola(.015,.03,rb*2-.14,cx+d,yA-.012,cz,P.marmo); }); })();      // il canale di deflusso, nel mezzo lungo l'asse, fra due sponde basse
  /* il criptoportico di Nerone lungo il lato sud-est (Lanciani tav. 29; Romanelli: 130 m, largo 4,10, diciotto bocche di lupo verso lo spazio aperto) */
  (function(){ var A=[6.42,5.55], Bq=[8.05,-6.22], dx=Bq[0]-A[0], dz=Bq[1]-A[1], L=Math.hypot(dx,dz), ux=dx/L, uz=dz/L, ya=1e9, ry=Math.atan2(-uz,ux), n=[-uz,ux];
    if(n[0]<0) n=[uz,-ux];                                                                                      // verso sud-est, lo spazio aperto
    for(j=0;j<=8;j++) ya=Math.min(ya,gS(A[0]+dx*j/8,A[1]+dz*j/8)); ya-=.1;
    B.dentro((A[0]+Bq[0])/2,ya,(A[1]+Bq[1])/2,ry,function(B){ B.scatola(L,T+.06-ya,.41,0,0,0,P.mattone); });
    for(i=0;i<18;i++){ var t=(i+.5)/18, qx=A[0]+dx*t+n[0]*.1, qz=A[1]+dz*t+n[1]*.1, yy=T+.068;      // le bocche di lupo, sul dorso della volta (1,40 m, circa 3 m l'una dall'altra)
      B.quad([qx-ux*.07-n[0]*.06,yy,qz-uz*.07-n[1]*.06],[qx-ux*.07+n[0]*.06,yy,qz-uz*.07+n[1]*.06],[qx+ux*.07+n[0]*.06,yy,qz+uz*.07+n[1]*.06],[qx+ux*.07-n[0]*.06,yy,qz+uz*.07-n[1]*.06],P.ombra); } })();
  /* Palatino quater, seconda metà (dicembre 2026): il criptoportico finisce alla casa di Livia (Romanelli: il braccio piega verso la casa; Platner e Ashby: vi si entrava dal
     criptoportico), e fra il basamento e il criptoportico la striscia di terra nuda larga 6 m diventa un lastricato su un riempimento, il bordo dell'Area Palatina (schema) */
  (function(){ var pts=[[XE,ZN],[8.11,ZN],[6.42,5.55],[XE,5.55]], yS=1e9; for(i=0;i<=6;i++) for(j=0;j<=3;j++) yS=Math.min(yS,gS(XE+(6.9-XE)*j/3,ZN+(5.55-ZN)*i/6)); prismaN(pts,yS-.1,T+.04,P.tufo,true,null,false,P.selce); })();
  /* il giardino pensile col portico sopra gli archi dell'angolo nord (Tomei 1992; Krause p. 786: un peristilio a giardino quadrato), sulla parte alta dell'ampliamento */
  portico(B,2.4,2.4,-5.0,TT+.005,-9.0,.6,P.prato);
}
/* Il tempio di Apollo Palatino (giro «Palatino», 6 dicembre 2026). Platner e Ashby, Apollo Palatinus (letta il 6 dicembre 2026): tempio di marmo lunense, «perhaps surrounded» dal
   portico di colonne di giallo antico con le statue delle Danaidi; «burned down on 18th March, 363». Prima del 363 il tempio di sempre e, sul lato verso la Magna Mater, dove il
   piano del palazzo finisce, una terrazza col portico di otto colonne gialle (solo un lato: sugli altri il palazzo è a pochi metri; posto, numero e misure: schema).
   Dal 363 (rov) la cella non è più intera: restano il podio con la scala, i monconi dei muri della cella a varie altezze, tre colonne del pronao e due del portico, i rocchi
   caduti (quante e quali: nessuna fonte lo dice, schema detto in scheda). Si scambia la geometria nel 363 (più sotto, dopo i fianchi del Palatino). */
var TUFO_FILARE=RM.col(0xb89d77);      // un filare di tufo più scuro (il muro della terrazza di Apollo verso il Circo: giro «Palatino, rovina e facciate»)
var GIALLO=RM.col(0xd6b46a), CIPOLLINO=RM.col(0xc6ccb8), PORTASANTA=RM.col(0xc99c8c);      // cipollino: marmo bianco verdastro; portasanta: un rosato (Lanciani 1897, le semicolonne dello stadio palatino)
/* Palatino quater (dicembre 2026): il tempio di B.tempio (js/costruttore.js) con un colore solo per podio, cella, colonne e trabeazione. Serve alla Magna Mater: Platner e Ashby,
   Aedes Matris Deum, «the remaining architectural fragments are of peperino» e il podio «faced on the outside with stucco»: peperino stuccato, non marmo. Stesse misure di B.tempio. */
function tempioTinta(B,w,d,h,opz,col){ var nf=opz.fronte||6, hp=opz.podio==null?.5:opz.podio, r=Math.min(.16,w/nf*.22);
  B.scatola(w+.5,hp,d+.5,0,0,0,col);
  B.scatola(w*.74,h-.004,d*.66,0,hp,-d*.13,col);
  B.vano(0,hp,-d*.13+d*.33+.02,1,0,Math.min(w*.2,.9),h*.72,true);
  B.colonne(-w/2+r,d/2-r,w/2-r,d/2-r,nf,h,r,hp,col); if(nf>4) B.colonne(-w/2+r,d/2-r*5,w/2-r,d/2-r*5,nf,h,r,hp,col);
  B.scatola(w*.13,.216,d,-w*.435,hp+h,0,col).scatola(w*.13,.216,d,w*.435,hp+h,0,col).scatola(w*.74,.22,d*.3,0,hp+h,d*.35,col).scatola(w*.74,.22,d*.04,0,hp+h,-d*.48,col);
  B.falde(d+.2,w*.21,w+.2,0,hp+h+.22,0,P.coppi,Math.PI/2,col); }
var CASA_ROMOLO=false;      // vero solo mentre si costruisce la geometria della Magna Mater con la capanna (fino al 400: più sotto)
var VIGNA_ARBUSTI=false;      // Palatino sexies: vero solo mentre si costruisce la geometria della Vigna Barberini con gli arbusti nelle aiuole (fino al 390, quando la terrazza è spogliata: più sotto)
/* Le sale grandi del palazzo nell'800 (giro «Palatino», 6 dicembre 2026; la consegna: «Tetti: nell'800, cinquant'anni dopo l'abbandono, non tutti interi né tutti caduti: scegli e
   dillo in scheda»). Nessuna fonte letta dice quando caddero i tetti. Scelta del modello: dal 790, quarant'anni dopo il 750, cedono per primi i tetti a grande luce (le travi più
   lunghe): Aula Regia, basilica e triclinio della Domus Flavia, le due cupole delle sale ottagonali della Domus Augustana; le sale restano coi quattro muri, scoperte. I tetti delle
   stanze piccole restano (li consuma il degrado). Detto nelle schede. SALE_GIU è vero solo mentre si costruisce la geometria dal 790 (più sotto). */
var SALE_GIU=false;
/* Lo stadio palatino dal 500 (Palatino quater, dicembre 2026; src/testi/dossier/palatino.md, sezione 11): vero solo mentre si costruisce la geometria della Domus Augustana dal 500
   (più sotto, con le sale scoperte del 790): il pavimento sotto le macerie, il recinto ovale, il portico e il muro di traverso dell'età di Teodorico */
var STADIO_TARDO=false;
/* Il cortile basso della Domus Augustana (6 dicembre 2026, giro «Palatino con le piante»; riserva 295). Sulla tavola 35 della Forma Urbis di Lanciani le stanze accanto al cortile
   hanno le quote «(42.10)» e «(49.00)», lo stadio «(42.10)»: le leggiamo come quote del pavimento in metri sul mare (lettura nostra: la legenda non è stata guardata), cioè un piano
   basso 6,9 m sotto quello delle stanze alte. Hülsen (The Forum and the Palatine, 1928) dice che il muro di fondo delle tre sale a volta «abuts on the hill» e chiudeva il piano
   basso, mentre quello alto andava più a nord, e la sua sezione (fig. 27) mette l'Augustana un piano sotto la Flavia. Nel modello il cortile col portico, le ali, il lato delle tre
   sale e quello verso il Circo scendono di AUG_BASSO; le cime restano dov'erano. AUG_POSTO è il posto della Domus Augustana (lo stesso della sua voce in M: chi la sposta sposta
   anche questo, perché il buco nelle sostruzioni del gruppo palatino lo segue); AUG_CORTE il cortile nel disegno interno (dentro B.dentro(-6,1.1,0)): u da, u a, v da, v a */
var AUG_POSTO={x:17.945,z:52.866,ry:-.777}, AUG_BASSO=1.0, AUG_CORTE=[-.64,2.06,4.6,7.3];      // Palatino quater B (7 dicembre 2026): il cortile basso vero, a sud-ovest del peristilio alto (pianta DAI 2012 e fontana delle pelte su OpenStreetMap); prima [-.4,5.6,-3.65,3.65], il peristilio alto
/* Lo stadio (stesso giro): Lanciani segna «(42.10)» anche nello stadio, e Hülsen 1928 dice che la sua piattaforma alta stava al livello del primo piano del palazzo: quindi
   l'arena è nel piano basso, come il cortile, e il portico a due ordini sale fino al piano del colle. AUG_STADIO: il fuori dei muri dello stadio nel disegno interno
   (u da, u a, v del capo diritto, v dove comincia il capo curvo, centro u e raggio del fuori del capo curvo) */
var AUG_STADIO=[5.27,10.57,-6.75,6.9,7.92,2.65];      // Palatino sexies (7 dicembre 2026): 18 m più a nord-ovest, sulla pianta DAI (prima [7.1,12.4,-6.75,6.9,9.75,2.65]). Il dislivello fra i due piani da 6,9 a 10 m (AUG_BASSO): Lugli 1958 dice 11 m, la sezione di Deglane circa 12 sopra il fondo dello stadio, le quote di Lanciani 6,9; più giù il pavimento basso finirebbe sotto il terreno del colle del modello, che qui sta 10,5 m sotto il piano alto e non si tocca
function buchiAugustana(px,pz,pry){ var c=Math.cos(AUG_POSTO.ry), s=Math.sin(AUG_POSTO.ry), cp=Math.cos(pry), sp=Math.sin(pry), f=.05, A=AUG_CORTE, S=AUG_STADIO, k;      // i buchi del piano basso (cortile e stadio) nel disegno di un gruppo posato in (px, pz) col verso pry: poligoni convessi
  function porta(q){ var lx=q[0]-6, lz=q[1], dx=AUG_POSTO.x+lx*c+lz*s-px, dz=AUG_POSTO.z-lx*s+lz*c-pz; return [dx*cp-dz*sp, dx*sp+dz*cp]; }
  var corte=[[A[0]-f,A[2]-f],[A[1]+f,A[2]-f],[A[1]+f,A[3]+f],[A[0]-f,A[3]+f]], stadio=[[S[0],S[2]],[S[1],S[2]]];      // il cortile allargato di 50 cm, perché il suo orlo stia dentro le stanze attorno
  for(k=0;k<=12;k++){ var a=PI*k/12; stadio.push([S[4]+S[5]*Math.cos(a),S[3]+S[5]*Math.sin(a)]); }
  return [corte.map(porta),stadio.map(porta)]; }
/* La casa di Livia (Palatino quater, seconda metà; src/testi/dossier/palatino.md, sezione 4). LIVIA: il posto (centro del contorno su OpenStreetMap, relazione 1860919, (3,62; 36,57),
   spostato di 80 cm verso sud-est perché il muro nord-ovest non entri nel basamento della Tiberiana) e il verso: z lungo il lato lungo (40 m), +z verso sud-ovest (il vestibolo),
   +x verso sud-est (la via). La casa sta più in basso del piano dei palazzi (Rosa la sterrò nel 1869): metà della sua pianta cade sotto il piano del gruppo 'palatino', che lì ha un
   buco (buchiLivia, coi poligoni convessi della fossa: la casa e la via a est; all'angolo sud la fossa si stringe, perché lì comincia il tempio di Apollo). */
var LIVIA={x:3.678,z:36.626,ry:-.716}, LIVIA_FOSSA=[[[-1.27,-2.12],[1.55,-2.12],[1.55,.82],[-1.27,.82]],[[-1.27,.7],[.55,.7],[.55,2.12],[-1.27,2.12]]];
function buchiLivia(px,pz,pry){ var c=Math.cos(LIVIA.ry), s=Math.sin(LIVIA.ry), cp=Math.cos(pry), sp=Math.sin(pry);
  return LIVIA_FOSSA.map(function(H){ return H.map(function(q){ var dx=LIVIA.x+q[0]*c+q[1]*s-px, dz=LIVIA.z-q[0]*s+q[1]*c-pz; return [dx*cp-dz*sp, dx*sp+dz*cp]; }); }); }
/* La casa, dalla pianta di Rosa del 1869 (album dell'Emory University, foglio 6) e da quella del pannello del Parco ridisegnata da Cassius Ahenobarbus: dal sud-ovest il vestibolo,
   l'atrio con la vasca, il tablino fra le due ali (tre aperture ad arco di mattone, alte quasi il doppio della larghezza: fotografia di Rosa, foglio 10), dietro il peristilio con le
   stanze attorno; sul lato sud-est una fila di stanze (triclinio, botteghe, bagno) e la via; l'ingresso dal criptoportico sul lato nord-ovest. Misure delle stanze, altezze
   (4,2 m), tetti e quota del pavimento (il suolo del modello): schema. Il muro della fossa sale fino al piano del palazzo dove il gruppo 'palatino' ha il buco (buchiLivia). */
function casaLivia(B){
  var c0=Math.cos(LIVIA.ry), s0=Math.sin(LIVIA.ry), hm=-1e9, a, b, H=.42;
  function W(lx,lz){ return [LIVIA.x+lx*c0+lz*s0, LIVIA.z-lx*s0+lz*c0]; }
  for(a=0;a<=4;a++) for(b=0;b<=4;b++){ var p=W(-1.15+2.3*a/4,-2+4*b/4); hm=Math.max(hm,RM.hSuolo?RM.hSuolo(p[0],p[1]):RM.h(p[0],p[1])); }
  var yF=hm-7.1+.03, yW=yF-.06;      // il pavimento sopra il suolo più alto della pianta (0 = il piede del gruppo 'palatino', 7,1)
  B.scatola(1.6,.03,4.0,-.35,yF-.03,0,P.selce).scatola(.7,.03,2.7,.8,yF-.03,-.65,P.selce).scatola(.38,.03,2.7,1.34,yF-.03,-.65,P.selce);      // i pavimenti dei cortili e la via a est
  function blocco(x0,x1,z0,z1,h,lungoZ){ var w=x1-x0, d=z1-z0; B.scatola(w,h-yW+yF,d,(x0+x1)/2,yW,(z0+z1)/2,P.tufo);
    if(lungoZ) B.falde(d+.08,.11,w+.08,(x0+x1)/2,yF+h,(z0+z1)/2,P.coppi,PI/2,P.intonaco); else B.falde(w+.08,.11,d+.08,(x0+x1)/2,yF+h,(z0+z1)/2,P.coppi,0,P.intonaco); }
  blocco(-1.15,.2,1.45,2.0,H,false);      // il vestibolo e le stanze sulla fronte
  blocco(-1.15,-.85,.35,1.45,H,true);      // le stanze a nord-ovest dell'atrio
  blocco(-1.15,.45,-.5,.35,H+.05,false);   // il tablino fra le due ali
  blocco(.45,1.15,-2.0,.7,H+.03,true);    // la fila a sud-est: triclinio, botteghe, bagno
  blocco(-.6,.45,-2.0,-1.7,H-.04,false);   // le stanze dietro il peristilio (l'angolo nord resta un cortile: accanto c'è l'angolo del basamento della Tiberiana)
  B.scatola(.06,.12,1.5,-1.12,yW,-1.25,P.tufo).scatola(1.05,.12,.06,-.65,yW,-1.97,P.tufo);      // dove il basamento della Tiberiana è a pochi metri, un muro basso di recinto invece delle stanze
  B.scatola(.36,.025,.3,-.2,yF,.9,P.marmo).scatola(.3,.02,.24,-.2,yF+.008,.9,P.acqua);      // la vasca dell'atrio
  [-.66,-.2,.26].forEach(function(x){ B.vano(x,yF+.01,.355,1,0,.16,.3); });      // le tre aperture ad arco verso l'atrio
  B.scatola(1.0,.02,.9,-.2,yF,-1.1,P.prato);      // il giardino del peristilio
  B.colonne(-.5,-1.62,.4,-1.62,5,.3,.016,yF,P.intonaco).colonne(-.5,-.58,.4,-.58,5,.3,.016,yF,P.intonaco);      // due lati di colonne (gli altri due: muri delle stanze)
  B.vano(-.35,yF,2.005,1,0,.2,.3,true);      // la porta del vestibolo
  [-1.2,-.4,.4].forEach(function(z){ B.vano(1.155,yF,z,0,-1,.16,.28,true); });      // le porte sulla via
  B.vano(-1.155,yF,-1.0,0,1,.15,.26,true);      // l'ingresso dal criptoportico
  /* il muro della fossa, dove attorno c'è il piano del palazzo (dentro il rettangolo del gruppo 'palatino'): dal suolo fino al piano, di mattone */
  var cp=Math.cos(-.62), sp=Math.sin(-.62);
  function sottoPiano(lx,lz){ var p=W(lx,lz), dx=p[0]-13, dz=p[1]-47, u=dx*cp-dz*sp, v=dx*sp+dz*cp; return Math.abs(u)<13.5 && Math.abs(v)<9; }
  var bordo=[[-1.27,-2.12],[1.55,-2.12],[1.55,.82],[.55,.82],[.55,2.12],[-1.27,2.12]];
  for(var k=0;k<bordo.length;k++){ var A=bordo[k], Q=bordo[(k+1)%bordo.length], n=8, i;
    for(i=0;i<n;i++){ var t0=i/n, t1=(i+1)/n, m=(t0+t1)/2, ax=A[0]+(Q[0]-A[0])*t0, az=A[1]+(Q[1]-A[1])*t0, qx=A[0]+(Q[0]-A[0])*t1, qz=A[1]+(Q[1]-A[1])*t1, dx=Q[0]-A[0], dz=Q[1]-A[1], L=Math.hypot(dx,dz);
      if(!sottoPiano(A[0]+dx*m+dz/L*.05,A[1]+dz*m-dx/L*.05)) continue;      // fuori: a destra del verso del giro (orario visto dall'alto)
      B.quad([ax,yF-.05,az],[qx,yF-.05,qz],[qx,1.1,qz],[ax,1.1,az],P.mattone); } }      // la faccia verso la fossa (il giro al contrario del fianco del gruppo, che guarda fuori)
}
/* Togliere da un poligono convesso un poligono convesso: i pezzi che restano, anch'essi convessi (Sutherland e Hodgman, un lato del buco alla volta) */
function areaPol(P){ var a=0; for(var i=0;i<P.length;i++){ var j=(i+1)%P.length; a+=P[i][0]*P[j][1]-P[j][0]*P[i][1]; } return a/2; }
function tagliaPol(P,a,b,dentro){ var o=[], i, n=P.length;      // la parte di P a sinistra (dentro) o a destra della retta da a a b
  function lato(p){ return ((b[0]-a[0])*(p[1]-a[1])-(b[1]-a[1])*(p[0]-a[0]))*(dentro?1:-1); }
  for(i=0;i<n;i++){ var p=P[i], q=P[(i+1)%n], lp=lato(p), lq=lato(q); if(lp>=0) o.push(p); if((lp>=0)!==(lq>=0)){ var t=lp/(lp-lq); o.push([p[0]+(q[0]-p[0])*t,p[1]+(q[1]-p[1])*t]); } }
  return o; }
function menoBuco(P,H){ if(areaPol(H)<0) H=H.slice().reverse(); var r=[], cur=P;
  for(var i=0;i<H.length&&cur.length>=3;i++){ var a=H[i], b=H[(i+1)%H.length], fuori=tagliaPol(cur,a,b,false); if(fuori.length>=3&&Math.abs(areaPol(fuori))>1e-6) r.push(fuori); cur=tagliaPol(cur,a,b,true); }
  return r; }
/* Palatino, rovina e facciate (7 dicembre 2026, sera; src/testi/topografia-fonti.md, sezione con lo stesso nome). Nessuna fonte dice quali sale del palazzo caddero e quando:
   Augenti (1999) dà la fine dell'uso verso la metà dell'VIII secolo, Hülsen (1928) monaci greci «in the deserted rooms of the Domus Augustiana» all'inizio del IX, Jordan e
   Hülsen (1907) i grandi edifici flavi forse caduti presto, Deglane mostra che cosa stava in piedi nel 1885 (le arcate dello stadio a tratti con le creste a gradini, l'esedra per
   circa 27 m), Lugli (1958) i marmi tolti solo negli scavi del 1720-22. SCELTA DEL MODELLO, detta nelle schede: dall'800 (ROVINA_PAL 1) i piani di legno e i tetti delle ali del
   piano alto sono caduti in circa due corpi su tre, che restano gusci di muro con la cresta a gradini (gli angoli più alti), le macerie dentro e l'erba; le stanze a volta del
   piano basso restano intere; le arcate dello stadio scendono a circa due terzi, a tratti, senza la falda del portico; dall'847 (ROVINA_PAL 2, il terremoto) tutti i corpi del
   piano alto sono gusci e le creste più basse. Le facce che oggi sono in piedi (la facciata verso il Circo, le arcate di Severo, l'esedra dello stadio) restano alte.
   ROVINA_PAL è diverso da 0 solo mentre si costruiscono le geometrie di quegli anni (in fondo al file). Numero e posto dei corpi caduti e profilo delle creste: schema. */
var ROVINA_PAL=0;
function semePal(x,z){ var s=Math.sin(x*127.1+z*311.7)*43758.5453; return s-Math.floor(s); }
/* un muro a tratti da (ax,az) a (bx,bz), spesso t, dalla quota y0, alto al più h, con la cresta a gradini: q la cresta più bassa (frazione di h); capi: i due tratti dei capi
   restano alti (gli angoli reggono). Restituisce la quota della cresta a una distanza s da (ax,az), per chi mette vani sul muro (mai sopra la cresta) */
function muroRotto(B,ax,az,bx,bz,t,y0,h,q,col,capi){
  var dx=bx-ax, dz=bz-az, L=Math.hypot(dx,dz), n=Math.max(2,Math.round(L/(RM.piccolo?1.5:.8))), ry=Math.atan2(-dz,dx), rn=RM.casuale(Math.floor(semePal(ax+bx*.31,az+bz*.17)*9e5)+11), cr=[], k;
  for(k=0;k<n;k++){ var u=rn(), f=(capi!==false&&(k===0||k===n-1))?.86+.14*u:q+(1-q)*u*u, m=(k+.5)/n; cr.push(h*f);      // u*u: più tratti bassi che alti
    B.scatola(L/n+.003,h*f,t,ax+dx*m,y0,az+dz*m,col,ry); }
  return function(s){ return y0+cr[Math.max(0,Math.min(n-1,Math.floor(s/L*n)))]; };
}
/* vani su un muro rotto, solo dove stanno sotto la cresta (cresta: la funzione di muroRotto); stessa disposizione di B.aperture */
function vaniSotto(B,x0,z0,x1,z1,quante,y,h,larga,cresta,lungo){
  var dx=x1-x0, dz=z1-z0, L=Math.hypot(dx,dz), nx=-dz/L, nz=dx/L, i;
  for(i=0;i<quante;i++){ var t=(i+.5)/quante, h2=Math.min(h,cresta(lungo?lungo(t):t*L)-y-.06); if(h2<h*.4||(h2<h&&RM.piccolo)) continue; B.vano(x0+dx*t+nx*.075,y,z0+dz*t+nz*.075,dx/L,dz/L,larga,h2,h2<h); }      // dove la cresta taglia l'arco resta il vano fra i due piloni, senza l'arco (diritto fino quasi alla cresta)
}
/* un corpo del piano alto senza tetto né piani di legno: quattro muri rotti, un tramezzo, le macerie dentro con l'erba (MACERIE_STADIO col segno del prato) */
function guscio(B,w,h,d,x,y0,z,col,q){ var t=.12, rn=RM.casuale(Math.floor(semePal(x,z)*9e5)+3), c={};
  c.n=muroRotto(B,x-w/2,z-d/2+t/2,x+w/2,z-d/2+t/2,t,y0,h,q,col); c.s=muroRotto(B,x-w/2,z+d/2-t/2,x+w/2,z+d/2-t/2,t,y0,h,q,col);
  c.o=muroRotto(B,x-w/2+t/2,z-d/2+t,x-w/2+t/2,z+d/2-t,t,y0,h,q,col,false); c.e=muroRotto(B,x+w/2-t/2,z-d/2+t,x+w/2-t/2,z+d/2-t,t,y0,h,q,col,false);
  if(RM.piccolo){ rn(); rn(); } else if(w>=d) muroRotto(B,x+(rn()-.5)*w*.4,z-d/2+t,x+(rn()-.5)*w*.4+.001,z+d/2-t,.08,y0,h*.8,.2,col,false); else muroRotto(B,x-w/2+t,z+(rn()-.5)*d*.4,x+w/2-t,z+(rn()-.5)*d*.4+.001,.08,y0,h*.8,.2,col,false);      // un tramezzo, più basso (solo sul PC: sui telefoni, per i triangoli, no)
  var lt=B.lt; B.lt=3; B.scatola(w-2*t-.012,.1+.14*rn(),d-2*t-.012,x,y0+.012,z,MACERIE_STADIO); B.lt=lt;      // le macerie dei piani caduti, con l'erba (alte da 1 a 2,4 m)
  return c;
}
function sala(B,w,h,d,x,z,fw,fh,fd,ry){ if(SALE_GIU&&ROVINA_PAL){ guscio(B,w,h,d,x,0,z,P.intonaco,ROVINA_PAL>1?.35:.55); return; }      // dall'800 la sala scoperta perde anche la cima dei muri (si veda ROVINA_PAL)
  if(!SALE_GIU){ B.scatola(w,h,d,x,0,z,P.intonaco).falde(fw,fh,fd,x,h,z,P.coppi,ry,P.intonaco); return; }
  var t=.12; B.scatola(w,h,t,x,0,z-d/2+t/2,P.intonaco).scatola(w,h,t,x,0,z+d/2-t/2,P.intonaco).scatola(t,h,d-2*t,x-w/2+t/2,0,z,P.intonaco).scatola(t,h,d-2*t,x+w/2-t/2,0,z,P.intonaco)
    .scatola(w-2*t,.05,d-2*t,x,0,z,P.marmo); }      // scoperta: quattro muri e il pavimento (5 cm sopra il piano del colle: non alla stessa quota)
/* Palatino quater, seconda metà (dicembre 2026; src/testi/dossier/palatino.md, sezioni 2 e 24.2): il tempio rifatto sulla pianta del pannello del Parco ridisegnata da Cassius
   Ahenobarbus (2013, CC BY-SA 3.0), riportata sulla scena: podio (cella col pronao) di 25 x 39 m, scalinata profonda 6,5 m larga quanto la fronte verso sud-ovest («facing
   south-west»), otto colonne in fronte su quattro plinti, quattro libere nel pronao, mezze colonne sui fianchi; marmo lunense («solid blocks of white Luna marble»). Platner e
   Ashby danno anche un'altra forma, «prostyle hexastyle or peripteral and octastyle»: detto in scheda. Diametro dall'interasse di tre diametri (Vitruvio III 3, 4, citato da
   Platner): 86 cm; altezze, trabeazione e tetto sono schema. Davanti, sulla terrazza verso il Circo, il portico delle Danaidi lungo il muro della pianta del Parco (da (-1,86;
   43,67) a (2,79; 48,32)), colonne di giallo antico (Platner): le fonti divergono (Tomei 2000 lo fa girare attorno al tempio e dietro): detto in scheda. Numero e passo delle
   colonne del portico, profondità e tetto: schema. L'arco di Ottavio non è disegnato (tre posti diversi nelle fonti). Il centro sta 5,9 m dal podio di OpenStreetMap
   (3,20; 41,17), sul suo asse ma spostato a nord-ovest: lì la Domus Flavia del modello è larga quanto il contorno dei resti e il tempio vi entrerebbe di 5 m (riserva). Dal 363
   (rov) la rovina: podio, scala, monconi della cella, due colonne in piedi e una spezzata, rocchi; il portico resta in piedi (nessuna fonte ne dà la fine). */
/* Le colonne di un portico in rovina (giro «Palatino, rovina e facciate», 7 dicembre 2026): da x0,z0 a x1,z1, n colonne; per ognuna, dal suo posto: in piedi senza
   capitello (circa due su cinque), spezzata a un terzo-due terzi, o caduta, con un rocchio a terra accanto (circa una su sette). Quante e quali: schema. */
function colRotte(B,x0,z0,x1,z1,n,hc,r,y,col){ var i;
  for(i=0;i<n;i++){ var t=n>1?i/(n-1):.5, x=x0+(x1-x0)*t, z=z0+(z1-z0)*t, u=semePal(x*3.1+.7,z*2.3+x);
    var sg=RM.piccolo?6:8;      // sui telefoni fusti a sei facce e niente rocchi a terra (triangoli)
    if(u<.42) B.cilindro(r,hc*.94,x,y,z,col,r*.9,sg);
    else if(u<.7) B.cilindro(r,hc*(.25+.5*semePal(z,x)),x,y,z,col,r*.95,sg);
    else if(u>.85&&!RM.piccolo) B.geo(new THREE.CylinderGeometry(r*.95,r*.95,hc*.35,8).rotateZ(Math.PI/2).rotateY(u*9).translate(x+r*2,y+r*.95,z+r*3),col); }
}
var rovC=false;      // vero solo mentre si costruisce la geometria di Apollo dal 600 (la corte delle Danaidi in rovina: più sotto)
function apolloPalatino(B,rov){ rovC=rov===2; B.dentro(0,1.1,0,0,function(B){
  var w=2.5, d=3.9, hp=.45, r=.043, h=.95, yP=.06, zC=1.83, k, i, PC=!RM.piccolo;
  /* il podio, che scende fino al suolo dove il piano del palazzo non arriva (lato nord-ovest), e la scalinata larga quanto la fronte, profonda 6,5 m */
  B.scatola(w,hp+1.1,d,0,-1.1,0,P.travertino);
  B.gradinata(w/2-.005,hp,d/2,d/2+.65,P.travertino,null,.03);
  /* Palatino sexies (7 dicembre 2026): davanti al tempio, verso il Circo, la corte del portico delle Danaidi come la ricostruisce Iacopi e Tedone (RM 112, 2005-2006, tav. 8;
     resti nella tav. 3; in Mamoli 2014, figg. 3.15-3.16, guardate). La tavola è stata misurata col podio di 25 x 39 m (circa 8,7 pixel per metro, la barra di circa 40 m dà 9):
     un colonnato di 98,7 x 30,9 m sull'asse del tempio, dal piede della scalinata verso il Circo, con un portico su tre lati (profondo 6-9 m) e, verso il tempio, una fila di
     colonne ai lati della scalinata; fra le colonne del lato lungo piccoli basamenti, che leggiamo come le statue delle Danaidi (Platner e Ashby: «between the columns»). Qui:
     portici di 8 m col muro di fuori e colonne di giallo antico (Platner), una statua di marmo fra le colonne del lato verso il Circo (solo sul PC), la corte lastricata di
     travertino su una terrazza di tufo che scende fino al suolo. Prima c'era una terrazza di forma irregolare col portico su un lato solo. Le ricostruzioni non concordano
     (Carafa 2023, fig. 9, mette a confronto nove ipotesi; Tomei fa girare il portico attorno al tempio): detto in scheda. Misura e numero delle colonne, altezze, tetti, il
     lastricato: schema. Il corpo «A» al centro della tavola 8 non è disegnato (la tavola non dice che cosa fosse); la biblioteca augustea che la tavola mette al capo sud-est
     non c'è: nel 235 c'erano le due aule rifatte da Domiziano (nella voce domusflavia, che lì comincia). Verso il capo sud-est i portici finiscono prima del triclinio della Flavia. */
  var CX=5.67, CZ0=2.45, CZ1=6.475, CP=.8;      // la terrazza: x da -CX a CX, z da CZ0 al muro verso il Circo; CP: profondità dei portici
  B.scatola(2*CX,1.085,CZ1-CZ0,0,-1.08,(CZ0+CZ1)/2,P.tufo);
  /* Palatino, rovina e facciate (7 dicembre 2026): il muro della terrazza verso il Circo era una lastra liscia alta 10 m. Né il fascicolo né le tavole di Iacopi e Tedone danno
     arcate o contrafforti su questo lato: qui solo ciò che ogni muro di tufo ha, filari di blocchi che si leggono (fasce alterne di tinta, alte 1,2 m), una risega di travertino
     a metà e la cornice in cima. Altezze e passo: schema, detto in scheda */
  (function(){ var k; for(k=0;k<8;k++){ var y=-1.02+k*.12+(k>3?.04:0); B.quad([CX,y,CZ1+.004],[-CX,y,CZ1+.004],[-CX,y+.06,CZ1+.004],[CX,y+.06,CZ1+.004],TUFO_FILARE); }      // un filare più scuro ogni due, alti 60 cm come i blocchi di tufo (scelta: la misura dei blocchi di questo muro nessuna fonte letta la dà)
    B.scatola(2*CX+.06,.05,.07,0,-.56,CZ1+.034,P.travertino).scatola(2*CX+.08,.06,.1,0,-.079,CZ1+.049,P.travertino); })();                                                           // la terrazza di tufo, fino al suolo (che qui sta 10 m sotto il piano del palazzo); la cima 5 cm sopra il piano del colle, che in parte la copre (alla stessa quota: due facce, collaudo)
  (function(){ var Yf=RM.hGrezza(13,47)-.1+1.1, cA=Math.cos(-.838), sA=Math.sin(-.838), q;      // all'angolo ovest il suolo scende ancora: il muro di tufo scende con lui, a strisce di 2,5 m sul suolo disegnato
    function gA(lx,lz){ return RM.hSuolo(2.747+lx*cA+lz*sA,40.722-lx*sA+lz*cA)-Yf; }
    for(q=-CX+.05;q<-2.9;q+=.1){ var y=Math.min(gA(q-.05,CZ1+.02),gA(q+.05,CZ1+.02))-.03; if(y<-1.08) B.scatola(.1,-1.08-y,.03,q,y,CZ1-.015,P.tufo); }
    for(q=CZ1-.08;q>3.9;q-=.1){ var y2=Math.min(gA(-CX-.02,q-.05),gA(-CX-.02,q+.05))-.03; if(y2<-1.08) B.scatola(.03,-1.08-y2,.1,-CX+.015,y2,q,P.tufo); } })();
  B.scatola(2*(CX-.945),.03,5.525-2.62,0,0,(2.62+5.525)/2,P.travertino);                                                  // la corte lastricata
  [[-4.725,-1.3],[1.3,4.725]].forEach(function(u){ B.scatola(u[1]-u[0],.03,.17,(u[0]+u[1])/2,0,2.535,P.travertino); });    // la striscia ai lati della scalinata
  function portD(B,L,prof,h,n){ var a=.1, he=h*.18, hc=h-he, r=hc/20, X0=-L/2+.2, X1=L/2-.2, ht=he*.45, t=r*2.7, yl=a+hc+ht, yo=a+h+.17;      // un portico dritto come porticoDritto, ma col numero di colonne della tavola (là l'interasse è quello di Vitruvio, 2,3 m)
    if(rovC){ B.scatola(L,.1,prof+.15,0,0,-prof/2,P.selce); colRotte(B,X0,0,X1,0,n,hc,r,a,GIALLO); muroRotto(B,-L/2,-prof,L/2,-prof,.14,.1,h+.11,.22,P.tufo,true); return; }      // dal 600: il portico in rovina (si veda colRotte)
    B.scatola(L,.1,prof+.15,0,0,-prof/2,P.selce).colonne(X0,0,X1,0,n,hc,r,a,GIALLO).scatola(L,h+.21,.14,0,.1,-prof,P.tufo).scatola(X1-X0+.1,ht,t,0,a+hc,0,P.marmo);
    B.quad([L/2,yo,-prof-.07],[-L/2,yo,-prof-.07],[-L/2,yl,-t/2],[L/2,yl,-t/2],P.coppi); }      // il tetto parte dallo spigolo di dietro dell'architrave (non sopra di lei: due facce a 2 cm, collaudo)
  B.dentro(0,0,5.6,PI,function(B){ portD(B,2*CX,CP,.85,PC?18:12); });                                                   // il portico verso il Circo: diciotto colonne, circa 6,4 m l'una dall'altra, come nella tavola
  [[-4.8,PI/2],[4.8,-PI/2]].forEach(function(q){ B.dentro(q[0],0,(CZ0+5.525)/2,q[1],function(B){ portD(B,5.525-CZ0,CP,.85,PC?6:4); }); B.scatola(.14,1.06,.805,q[0]+(q[0]<0?-.8:.8),.1,5.9275,P.tufo); });      // i portici dei due lati corti, e il muro fino all'angolo
  [[-4.6,-1.45],[1.45,4.6]].forEach(function(u){ if(rovC){ colRotte(B,u[0],CZ0+.05,u[1],CZ0+.05,PC?6:4,.62,.031,.03,GIALLO); return; } B.colonne(u[0],CZ0+.05,u[1],CZ0+.05,PC?6:4,.62,.031,.03,GIALLO); B.scatola(u[1]-u[0]+.1,.07,.08,(u[0]+u[1])/2,.65,CZ0+.05,P.marmo); });      // verso il tempio, ai lati della scalinata, una fila di colonne con l'architrave
  if(PC&&!rovC) for(i=0;i<17;i++){ var xs=-5.47+10.94*(i+.5)/17;      // le Danaidi fra le colonne del lato verso il Circo, sul pavimento del portico: un basamento e una figura per intercolumnio (schema)
    B.scatola(.1,.06,.08,xs,.1,5.6,P.marmo).cilindro(.025,.17,xs,.16,5.6,P.marmo,.02,6); }
  if(!rov){
    var X=[]; for(i=0;i<8;i++) X.push(-1.107+2.214*i/7);
    for(k=0;k<4;k++) B.scatola(X[2*k+1]-X[2*k]+.13,yP,.14,(X[2*k]+X[2*k+1])/2,hp,zC,P.marmo);      // i quattro plinti, due basi ciascuno
    B.colonne(X[0],zC,X[7],zC,8,h,r,hp+yP,P.marmo);                                                                       // otto colonne in fronte
    B.colonne(-.79,zC-.6,.79,zC-.6,4,h+yP,r,hp,P.marmo);                                                                 // quattro libere nel pronao
    B.scatola(2.3,h+yP,2.8,0,hp,-.5,P.marmo);                                                                             // la cella, di marmo lunense
    B.vano(0,hp,.905,1,0,.4,.75,true);
    [-1,1].forEach(function(sg){ B.colonne(sg*1.17,-1.75,sg*1.17,.75,7,h+yP,r,hp,P.marmo); });                         // le mezze colonne sui fianchi
    var yt=hp+yP+h; B.scatola(w,.17,d,0,yt,0,P.marmo).falde(d+.1,.52,w+.1,0,yt+.17,0,P.coppi,PI/2,P.marmo);           // trabeazione e tetto
    return; }
  /* dal 363: podio, scala, monconi della cella, due colonne in piedi e una spezzata, rocchi caduti */
  var AL=[.9,.35,.6,.1, .25,.7,.45,.15, .5,.2,.8,.3], LT=[[-1.15,-1.9,1.15,-1.9],[1.15,-1.9,1.15,.9],[-1.15,.9,-1.15,-1.9]];
  LT.forEach(function(L,j){ for(k=0;k<4;k++){ var a=k/4, b=(k+1)/4, x=L[0]+(L[2]-L[0])*(a+b)/2, z=L[1]+(L[3]-L[1])*(a+b)/2, lx=Math.abs(L[2]-L[0])/4, lz=Math.abs(L[3]-L[1])/4;
      B.scatola(Math.max(.12,lx),.05+h*AL[j*4+k]*.6,Math.max(.12,lz),x,hp,z,P.marmo); } });
  [[-.85,.2],[.85,.32]].forEach(function(q){ B.scatola(.6,.05+h*q[1],.12,q[0],hp,.9,P.marmo); });                   // la fronte della cella, ai lati della porta crollata
  [1,6].forEach(function(i){ B.cilindro(r,h*.92,-1.107+2.214*i/7,hp,zC,P.marmo,r*.86,12); });                         // due colonne della fronte in piedi, senza capitello
  B.cilindro(r,h*.5,-.263,hp,zC-.6,P.marmo,r*.9,12);                                                                   // una del pronao, spezzata
  [[-.6,1.2,.4],[.3,.9,-.6],[.8,1.5,1.1],[-.2,-1.2,.2]].forEach(function(q){ B.geo(new THREE.CylinderGeometry(r*.92,r*.92,.42,8).rotateZ(Math.PI/2).rotateY(q[2]).translate(q[0],hp+r*.92,q[1]),P.marmo); });      // rocchi caduti sul podio
}); }
/* Il Settizodio (6 dicembre 2026, giro «Palatino con le piante»; fonti e tabella in coda a src/testi/topografia-fonti.md, «Palatino con le piante»). Pianta dalla tavola 35
   della Forma Urbis di Lanciani, che la riprende dalla pianta marmorea: una facciata lunga 96 m (Hülsen 1886: «rot. 96 m»; sulla tavola 97,8), tre nicchie quasi semicircolari
   («fast halbkreisförmig») di circa 10 m di raggio a 26,5 m l'una dall'altra, con una fila di colonne che ne segue la curva e una piccola vasca tonda in mezzo; davanti una fila
   di colonne; le due estremità sporgono (le ali di Hülsen; quella a nord-est, piena sulla tavola, è la parte rimasta fino al 1588); davanti alla facciata una vasca lunga
   (Hülsen 1928: «a large basin into which streams of water poured from three niches»). Tre ordini di colonne alti in tutto 25,64 m (Lanciani 1897), interasse 3 m e colonne
   del primo ordine di 8,40 m (Hülsen 1886; l'altezza è una sua ricostruzione), muro di blocchi in basso e di mattone sopra (stampa dello Speculum, 1546). SCHEMA, detto in scheda:
   profondità della massa e delle ali, altezza del secondo e del terzo ordine, forma e misura della vasca lunga, colonne nelle nicchie solo nel primo ordine, nessuna statua.
   fase 0: in uso, con l'acqua; 1: dal 537, senz'acqua; 2: dal 780 (anno scelto), caduto nel mezzo per due quinti (Lanciani 1897: «two fifths of it had already collapsed in the
   eighth century», fra l'estremità verso il Circo e quella verso l'arco di Costantino; Hülsen 1886 dà cadute tutte e tre le nicchie, Hülsen 1928 lo dice quasi intatto: detto in
   scheda). Sui telefoni una colonna su due e niente colonne nelle nicchie. Asse x lungo la facciata (+x verso nord-est), +z la fronte, verso porta Capena. */
function settizodioFacciata(B,fase){
  var L=4.8, NI=[-2.65,0,2.65], R=1, zF=1.3, zC=1.55, y0=.3, HM=2.9, rov=fase===2, pc=!RM.piccolo, acqua=fase===0?P.acqua:P.selce, k, i;
  var ORD=[[y0,1.14,1.30,.045],[1.30,1.98,2.10,.038],[2.10,2.64,2.76,.032]];      // per ordine: piede e cima delle colonne, cima della trabeazione, raggio
  var ROT=[1.92,2.2,2.5];      // dal 780: mezza larghezza del tratto caduto in ogni ordine (due quinti di 9,6 m nel primo, un poco di più sopra)
  var yT=ORD[0][2]-.015;      // dove i blocchi lasciano il posto al mattone: 15 cm sotto la cima della prima trabeazione, perché le due facce non stiano alla stessa quota
  function hM(x){ if(!rov) return HM; var a=Math.abs(x); return a<ROT[0]?.4:a<ROT[1]?ORD[0][2]-.06:a<ROT[2]?ORD[1][2]-.07:HM; }
  function muro(x0,x1,z0,z1,h){ var w=x1-x0, d=z1-z0, xm=(x0+x1)/2, zm=(z0+z1)/2, ht=Math.min(h,yT);      // blocchi fino al primo ordine, mattone sopra
    B.scatola(w,ht-y0,d,xm,y0,zm,P.travertino); if(h>yT+.01) B.scatola(w,h-yT,d,xm,yT,zm,P.mattone); }
  function tagli(x0,x1){ if(!rov) return [[x0,x1]]; var c=[x0,-ROT[2],-ROT[1],-ROT[0],ROT[0],ROT[1],ROT[2],x1].filter(function(v){ return v>=x0&&v<=x1; }), r=[];
    c.sort(function(a,b){ return a-b; }); for(k=0;k<c.length-1;k++) if(c[k+1]-c[k]>.01) r.push([c[k],c[k+1]]); return r; }
  function disco(x,y,z,r,col,n){ for(var j=0;j<n;j++){ var a0=2*Math.PI*j/n, a1=2*Math.PI*(j+1)/n; B.tri([x,y,z],[x+r*Math.cos(a1),y,z+r*Math.sin(a1)],[x+r*Math.cos(a0),y,z+r*Math.sin(a0)],col); } }
  B.scatola(2*L,y0+.05,2.05,0,-.05,1.025,P.travertino);                                                                     // il piano su cui sta, fino alla fronte delle ali
  tagli(-L,L).forEach(function(t){ muro(t[0],t[1],0,.3,hM((t[0]+t[1])/2)); });                                              // il muro di fondo
  /* Palatino quater B (dicembre 2026; riserva 747, «il tetto è una lastra piana»): dietro la facciata non c'erano stanze (Hülsen 1928, «without any rooms … behind it»), quindi
     sopra la cornice del terzo ordine resta solo l'attico, sul muro di fondo; i pilastri fra le nicchie, le nicchie e le ali finiscono 4 cm sotto la cima dell'ultima trabeazione
     (prima tutto saliva a 29 m e dall'alto era un piano unico di 13 m). L'altezza dell'attico (1,4 m) è schema */
  var hP=function(x){ return Math.min(hM(x),ORD[2][2]-.04); };
  [[-L,NI[0]-R],[NI[0]+R,NI[1]-R],[NI[1]+R,NI[2]-R],[NI[2]+R,L]].forEach(function(q){ tagli(q[0],q[1]).forEach(function(t){ muro(t[0],t[1],.3,zF,hP((t[0]+t[1])/2)); }); });      // fra le nicchie e alle estremità
  [-1,1].forEach(function(s){ muro(s>0?3.95:-L,s>0?L:-3.95,zF,1.75,hP(s*4.4)); });                                          // le ali, sporgenti di 4,5 m
  NI.forEach(function(nx){ var N=pc?12:8, p=[];                                                                                   // le nicchie: la parete curva e, in cima, il pieno fra la curva e gli spigoli
    for(k=0;k<=N;k++){ var a=Math.PI+Math.PI*k/N; p.push([nx+R*Math.cos(a),zF+R*Math.sin(a)]); }
    for(k=0;k<N;k++){ var a0=p[k], a1=p[k+1], h=hP((a0[0]+a1[0])/2), ht=Math.min(h,yT), sp=[nx+(k<N/2?-R:R),.3];
      B.quad([a0[0],y0,a0[1]],[a1[0],y0,a1[1]],[a1[0],ht,a1[1]],[a0[0],ht,a0[1]],P.travertino);
      if(h>yT+.01) B.quad([a0[0],ht,a0[1]],[a1[0],ht,a1[1]],[a1[0],h,a1[1]],[a0[0],h,a0[1]],P.mattone);
      B.tri([sp[0],h,sp[1]],[a0[0],h,a0[1]],[a1[0],h,a1[1]],P.mattone); }
    B.cilindro(.24,.07,nx,y0,zF-.42,P.marmo,null,pc?14:8); disco(nx,y0+.078,zF-.42,.2,acqua,pc?14:8); });                           // la vasca tonda (Lanciani)
  /* le colonne, un ordine sull'altro: sulla tavola seguono la curva di ogni nicchia (raggio 8 m, interasse 3 m: nove per nicchia) e corrono diritte davanti ai pilastri fra le
     nicchie e davanti alle ali; la trabeazione le segue a corde di 45 gradi. Dal 780 manca, ordine per ordine, ciò che sta nel tratto caduto */
  var regge=function(x,l){ return !rov||Math.abs(x)>ROT[l]; };
  ORD.forEach(function(o,l){ var h=o[1]-o[0], tr=o[2]-o[1], rr=.8, nc=pc?2:1, nCo=pc?4:2;      // sui telefoni tre colonne per nicchia e corde di 90 gradi (banco da telefono, 6 dicembre)
    NI.forEach(function(nx){ for(k=0;k<nCo;k++){ var a0=Math.PI+Math.PI*k/nCo, a1=a0+Math.PI/nCo, p0=[nx+rr*Math.cos(a0),zF+rr*Math.sin(a0)], p1=[nx+rr*Math.cos(a1),zF+rr*Math.sin(a1)];
        for(i=0;i<nc;i++){ var q=[p0[0]+(p1[0]-p0[0])*i/nc,p0[1]+(p1[1]-p0[1])*i/nc]; if(regge(q[0],l)) B.colonne(q[0],q[1],q[0],q[1],1,h,o[3],o[0]); }
        if(regge(p0[0],l)&&regge(p1[0],l)) B.scatola(Math.hypot(p1[0]-p0[0],p1[1]-p0[1])+.06,tr,.3,(p0[0]+p1[0])/2,o[1]+(k%2)*.005,(p0[1]+p1[1])/2,P.marmo,Math.atan2(-(p1[1]-p0[1]),p1[0]-p0[0])); }      // le corde dispari 5 cm più su: dove si sovrappongono le facce non stanno alla stessa quota
      if(regge(nx+rr,l)) B.colonne(nx+rr,zF,nx+rr,zF,1,h,o[3],o[0]); });
    [[NI[0]+.8,NI[1]-.8],[NI[1]+.8,NI[2]-.8]].forEach(function(f){ if(!regge((f[0]+f[1])/2,l)) return;      // davanti ai pilastri fra le nicchie
      B.colonne(f[0]+.32,zC,f[1]-.32,zC,2,h,o[3],o[0]).scatola(f[1]-f[0],tr,.36,(f[0]+f[1])/2,o[1]+.01,zC-.1,P.marmo); });
    [-1,1].forEach(function(s){ B.colonne(s*3.8,zC,s*3.8,zC,1,h,o[3],o[0]).scatola(.36,tr,.36,s*3.69,o[1],zC-.1,P.marmo);      // fra l'ultima nicchia e l'ala, e davanti all'ala
      B.colonne(s*4.05,1.9,s*4.7,1.9,pc?3:2,h,o[3],o[0]).scatola(.85,tr,.3,s*4.375,o[1],1.86,P.marmo); }); });
  B.scatola(8.85,.25,.4,0,-.05,2.26,P.marmo);                                                                               // la vasca lunga davanti alla facciata (Hülsen 1928): fondo, orlo, acqua; lunga 300 piedi, 88,50 m (Dombart 1922, frontespizio, in Knight 2013, fig. 125; prima 80 m, schema)
  B.scatola(8.85,.07,.04,0,.2,2.08,P.marmo).scatola(8.85,.07,.04,0,.2,2.44,P.marmo).scatola(.04,.07,.32,-4.405,.2,2.26,P.marmo).scatola(.04,.07,.32,4.405,.2,2.26,P.marmo);
  B.quad([-4.385,.245,2.42],[4.385,.245,2.42],[4.385,.245,2.1],[-4.385,.245,2.1],acqua);
  if(rov){      // il mezzo caduto: monconi di colonne, rocchi a terra, macerie sui monconi dei muri
    [[-1.42,zC,.3],[-.8,zF,.16],[-.57,zF-.57,.34],[0,zF-.8,.12],[.57,zF-.57,.22],[1.42,zC,.18]].forEach(function(q){ B.colonne(q[0],q[1],q[0],q[1],1,q[2],ORD[0][3],y0); });
    [[-1.4,1.85,.3],[-.5,1.95,-.6],[.3,1.8,.9],[1.2,1.9,.2],[.9,1.7,-1.1]].forEach(function(q){ B.geo(new THREE.CylinderGeometry(.042,.042,.3,6).rotateZ(Math.PI/2).rotateY(q[2]).translate(q[0],y0+.042,q[1]),P.marmo); });
    [[-1.6,.15,.5,.22],[-.9,.9,.35,.3],[-.2,.12,.6,.18],[.6,.7,.4,.26],[1.3,.15,.5,.2]].forEach(function(q,j){      // cumuli bassi e storti, non blocchi squadrati (Palatino quater B, riserva 747); forma schema
      var g=new THREE.ConeGeometry(.5,1,7,1).applyMatrix4(new THREE.Matrix4().makeScale(q[2]*1.1,q[3],.42+.08*(j%3))).rotateY(q[0]*1.7+j);
      B.geo(g.translate(q[0],.4+q[3]/2-.03,q[1]),q[1]>.5?P.mattone:P.travertino); }); }
}
/* una campata d'arcata lungo un muro curvo, fra due punti del profilo: i due piedritti, l'arco, l'intradosso profondo t verso l'interno */
function campata(B,P0,P1,y0,y1,aw,ah,t,col,perp,nn,piatto){                 // perp (27 novembre 2026): l'intradosso va perpendicolare al muro, non verso il centro (lati diritti dello stadio)      // nn (4 dicembre 2026): i tratti dell'arco, 6 se manca (il Circo Massimo, lungo 1,2 km di facciata, ne usa meno)      // piatto (4 dicembre 2026): senza spalle né intradosso, solo la fronte (il Circo Massimo sui telefoni)
  var dx=P1[0]-P0[0], dz=P1[1]-P0[1], L=Math.hypot(dx,dz), ux=dx/L, uz=dz/L, mx=(P0[0]+P1[0])/2, mz=(P0[1]+P1[1])/2, m=Math.hypot(mx,mz)||1, nx=mx/m, nz=mz/m, a=aw/2, hs=ah-a, N=nn||(!RM.piccolo&&aw>.29?10:6), k, sl=L/2-a;      // giro 4c (7 dicembre 2026): 10 tratti sul PC dove la luce supera i 3 m (Colosseo, teatri, stadio): a 6 da terra si vedevano gli spigoli
  if(perp){ nx=uz; nz=-ux; if(nx*mx+nz*mz<0){ nx=-nx; nz=-nz; } }
  function pt(q,yy,d){ return [P0[0]+ux*q-nx*d,yy,P0[1]+uz*q-nz*d]; }
  B.quad(pt(0,y0,0),pt(sl,y0,0),pt(sl,y1,0),pt(0,y1,0),col).quad(pt(L-sl,y0,0),pt(L,y0,0),pt(L,y1,0),pt(L-sl,y1,0),col);
  if(!piatto) B.quad(pt(sl,y0,0),pt(sl,y0,t),pt(sl,y0+hs,t),pt(sl,y0+hs,0),col).quad(pt(L-sl,y0,t),pt(L-sl,y0,0),pt(L-sl,y0+hs,0),pt(L-sl,y0+hs,t),col);
  for(k=0;k<N;k++){ var t0=Math.PI*(1-k/N), t1=Math.PI*(1-(k+1)/N), q0=L/2+a*Math.cos(t0), q1=L/2+a*Math.cos(t1), h0=y0+hs+a*Math.sin(t0), h1=y0+hs+a*Math.sin(t1);
    B.quad(pt(q0,h0,0),pt(q1,h1,0),pt(q1,y1,0),pt(q0,y1,0),col); if(!piatto) B.quad(pt(q0,h0,0),pt(q0,h0,t),pt(q1,h1,t),pt(q1,h1,0),col); }
}
/* un disco in piedi (scudo, tondo a rilievo), la faccia verso +z locale */
function disco(B,r,sp,x,y,z,ry,col){ return B.dentro(x,y,z,ry||0,function(B){ B.geo(new THREE.CylinderGeometry(r,r,sp,12).rotateX(Math.PI/2),col); }); }
function arcoUno(B,w,p,h,f,hf,x,y,z,ry,col,quadro){
  return B.dentro(x,y,z,ry||0,function(B){ muroForato(B,w,h,p,[[0,f,hf,quadro]],col||P.marmo); });
}
/* Castra Praetoria: gli spigoli sono quelli delle mura del modello (js/roma-topo.js, da OpenStreetMap): nord-ovest, nord-est, sud-est; sud-ovest ricavato; SU è dove la cinta Aureliana
   lascia il lato sud. muri = lato ovest e metà ovest del lato sud (quelli che Aureliano non usa); camere = la fila di camere lungo l'interno dei quattro lati */
var CASTRA=(function(){ var C=[179,-156.5], NO=[153.6,-170.3], NE=[189.1,-183.2], SE=[204.4,-142.7], SO=[168.9,-129.8], SU=[181.1,-132.4], S18=[198.7,-137.3], muri=[], camere=[], zone=[];
  function passi(a,b,dentro,lista,tiene){ var len=Math.hypot(b[0]-a[0],b[1]-a[1]), n=Math.max(1,Math.round(len/3)), mx=(a[0]+b[0])/2, mz=(a[1]+b[1])/2, ix=C[0]-mx, iz=C[1]-mz, m=Math.hypot(ix,iz);
    for(var k=0;k<n;k++){ var t=(k+.5)/n, x=a[0]+(b[0]-a[0])*t+ix/m*dentro, z=a[1]+(b[1]-a[1])*t+iz/m*dentro;
      lista.push({x:x,z:z,len:len/n,ang:Math.atan2(-(b[1]-a[1]),b[0]-a[0]),tiene:!!tiene}); if(k%2===0) zone.push([x-C[0],z-C[1],1.3]); } }
  passi(NO,SO,0,muri); passi(SO,SU,0,muri);
  /* 27 novembre 2026: le camere del lato sud seguono il muro vero (SE, la piega S18 e SU, gli stessi punti delle mura di js/mura.js): prima andavano diritte da SE a SO e vicino a SU
     restavano fino a 20 m staccate dal muro. «tiene»: le camere addossate ai lati entrati nelle mura di Aureliano, che restano dopo il 312 (quelle dei lati nord ed est si vedono ancora) */
  [[NO,NE,1],[NE,SE,1],[SE,S18,1],[S18,SU,1],[SU,SO,0],[SO,NO,0]].forEach(function(l){ passi(l[0],l[1],.45,camere,l[2]); });
  var t=19/Math.hypot(SO[0]-NO[0],SO[1]-NO[1]);                                                    // la porta ovest, a 190 m dal lato nord
  return {C:C, NO:NO, NE:NE, SE:SE, SO:SO, muri:muri, camere:camere, zone:zone, porta:[NO[0]+(SO[0]-NO[0])*t, NO[1]+(SO[1]-NO[1])*t], ang:Math.atan2(-(SO[1]-NO[1]),SO[0]-NO[0])}; })();
/* Castra Praetoria, dentro (27 novembre 2026; l'utente, sul campo vuoto a prato del 300: «Questo spazio in alto cosa è?»). Fonti lette, in coda a src/testi/topografia-fonti.md,
   «Castra Praetoria, dentro»: Platner e Ashby, Castra Praetoria; LTUR I (1993), 251-254, voce di E. Lissi Caronna, con la pianta di C. Buzzetti del 1975 (fig. 145).
   Misurati negli scavi (LTUR): gli otto edifici del quadrante sud-est, lunghi 76,65 m e larghi 12, a doppia fila di camere, con l'asse est-ovest (scavi 1960-66); altri con l'asse
   nord-sud a est e a ovest di quelli; le tre file di celle di Lanciani lungo viale Castro Pretorio (celle di 3,65 x 5,37 m in due file con la parete di fondo comune, asse nord-sud,
   scalette a due rampe con pianerottoli di 2,10 x 1,10 m); un horreum semisotterraneo largo 17 m, visto per 48, con le stanze aperte a nord e un ambulacro a est; nel nord
   un edificio largo 21 m con cortile e due bracci di una sola fila di camere, e una vasca lunga e stretta sul lato est; la stanza dell'altare di Fortuna Restitutrix, a est della
   porta nord (Platner). Le posizioni sono prese dalla pianta di Buzzetti (n = metri dal lato nord, e = metri dal lato est). Lungo il lato nord le file di edifici sono
   tratteggiate nella pianta: qui le teniamo, come schema. SCHEMA, detto nella scheda: altezze e tetti (due piani, coppi), le file aggiunte per riempire i quadranti dove gli scavi
   non dicono nulla, le vie (via principalis da nord a sud e porta praetoria a ovest secondo Richmond, in Platner), principia, armeria e tempietto di Marte: le fonti li nominano
   (iscrizioni, Tacito) ma non dicono dove stavano. */
var CASTRA_DENTRO=(function(){ var NO=CASTRA.NO, NE=CASTRA.NE, SE=CASTRA.SE, SO=CASTRA.SO;
  function campo(n,e){ var fu=(380-e)/380, fv=n/440, a=[NO[0]+(NE[0]-NO[0])*fu, NO[1]+(NE[1]-NO[1])*fu], b=[SO[0]+(SE[0]-SO[0])*fu, SO[1]+(SE[1]-SO[1])*fu]; return [a[0]+(b[0]-a[0])*fv, a[1]+(b[1]-a[1])*fv]; }
  var E=[], i;
  for(i=0;i<8;i++) E.push({n:214+i*19.3, e:123.5, L:76.65, W:12, asse:'ew', h:6, scavo:1});                                      // gli otto edifici degli scavi 1960-66
  E.push({n:247.5,e:36,L:65,W:12,asse:'ns',h:6,scavo:1},{n:320,e:36,L:65,W:12,asse:'ns',h:6,scavo:1},{n:252,e:172,L:75,W:12,asse:'ns',h:6,scavo:1});      // a est e a ovest degli otto (lunghezze: schema)
  [[140,88],[262,78],[362,60]].forEach(function(q){ E.push({n:q[0], e:295, L:q[1], W:12.7, asse:'ns', h:6.5, scale:1, scavo:1}); });      // le tre file di Lanciani (la terza, vista per 43 m, allungata: schema)
  [[140,88],[262,78],[362,60]].forEach(function(q){ [245,345].forEach(function(e){ E.push({n:q[0], e:e, L:q[1]-6, W:12.7, asse:'ns', h:6.5, scale:1}); }); });      // file parallele: schema
  [62,89,116,143,170,224].forEach(function(e){ E.push({n:43, e:e, L:50, W:13, asse:'ns', h:6}); });                               // lungo il lato nord, tratteggiate nella pianta di Buzzetti: schema
  [82,101,120,139,162].forEach(function(n){ E.push({n:n, e:83.5, L:72, W:12, asse:'ew', h:6}); });                                 // nel quadrante nord-est, come gli otto: schema
  E.push({n:95, e:26, L:58, W:21, asse:'ns', tipo:'cortile', scavo:1});                                                             // l'edificio a cortile con la vasca a est
  E.push({n:12, e:180, L:8, W:8, asse:'ew', tipo:'stanza', scavo:1});                                                              // la stanza dell'altare di Fortuna Restitutrix
  E.push({n:378, e:104, L:48, W:17, asse:'ew', tipo:'horrea', scavo:1});                                                           // l'horreum semisotterraneo (posto nel quadrante: schema)
  E.push({n:176, e:153.5, L:57, W:52, asse:'ew', tipo:'principia'}, {n:132, e:156, L:43, W:24, asse:'ew', tipo:'armeria'}, {n:104, e:156, L:9, W:14, asse:'ew', tipo:'tempietto'});      // schema
  var vie=[[[6,190],[434,190]],[[190,196],[190,374]],[[190,6],[190,125]],[[9,5],[9,40]]];                                           // [n,e]: principalis, praetoria, decumana; l'ultima, la strada basolata di 35 m di Lanciani davanti alle celle, all'angolo nord-est
  return {campo:campo, EW:Math.atan2(-(NE[1]-NO[1]),NE[0]-NO[0]), NS:CASTRA.ang, edifici:E, vie:vie}; })();
/* un tratto del muro ovest o sud-ovest (fuori = +z locale), intero o rasato (dopo il 312). Colori più scuri dei comuni: con la luce della scena il mattone chiaro e la selce
   dall'alto si leggevano come un nastro bianco */
var CORNICE_C=RM.col(0x87604a), MATT_C=RM.col(0x9c7158), RETIC_C=RM.col(0xa08b6c), CAMMINO_C=RM.col(0x857867), VIE_C=RM.col(0x8a7d6a);
/* 4 dicembre 2026: l'altezza h di un moncone dei Castra rasi (base a -giu sotto il piede del pezzo, posato con luogo a raggio 0,6), alzata di quanto il suolo disegnato ai capi
   e al centro supera la sua cima: un tratto lungo sul pendio finiva in parte sotto terra */
function suMoncone(p,h,giu){ var c=Math.cos(p.ang||0), s=Math.sin(p.ang||0), L=p.len/2, b=piede(p.x,p.z,.6)-.05, m=Math.max(RM.hSuolo(p.x,p.z),RM.hSuolo(p.x+L*c,p.z-L*s),RM.hSuolo(p.x-L*c,p.z+L*s));
  return h+Math.max(0,m+.02-(b-giu+h)); }
function castraMuro(B,p,raso){
  if(raso){ B.scatola(p.len+.05,suMoncone(p,.08+.06*((p.x*7.1)%1+1)%1,.05),.3,0,-.05,0,MATT_C); return; }
  B.scatola(p.len+.1,.35,.3,0,-.05,0,MATT_C).scatola(p.len+.1,.025,.34,0,.3,0,CORNICE_C).scatola(p.len+.1,.06,.06,0,.325,.12,MATT_C).scatola(p.len+.1,.035,.04,0,.325,-.13,MATT_C).scatola(p.len+.1,.005,.2,0,.325,0,CAMMINO_C);
  var n=Math.max(1,Math.round(p.len/.3)); for(var k=0;k<n;k++) B.scatola(.15,.06,.06,-p.len/2+(k+.5)*p.len/n,.385,.12,MATT_C);      // i merli, a 3 m
}
/* una fila di camere addossate al muro (dentro = +z locale): intere, o rasate (dopo il 312, sui lati che Aureliano non usa) */
function castraCamere(B,p,raso){
  if(raso){ B.scatola(p.len,suMoncone(p,.1,.05),.4,0,-.05,0,RETIC_C); return; }
  B.scatola(p.len+.05,.33,.4,0,-.03,0,RETIC_C).scatola(p.len+.05,.02,.42,0,.3,0,CAMMINO_C);
  var n=Math.max(1,Math.round(p.len/.42)); for(var k=0;k<n;k++) B.vano(-p.len/2+(k+.5)*p.len/n,0,.204,1,0,.16,.22,true);      // una porta per cella
}
/* disegna un edificio del campo: intero (caserma) o raso alle fondamenta (dopo il 312) */
function castraEdificio(B,X,Z,o,raso){
  var p=CASTRA_DENTRO.campo(o.n,o.e), ry=o.asse==='ns'?CASTRA_DENTRO.NS:CASTRA_DENTRO.EW, L=o.L/10, W=o.W/10, h=(o.h||6)/10;
  var v=Math.abs(Math.sin(o.n*12.9898+o.e*78.233)*43758.5)%1, muro=v<.5?RETIC_C:MATT_C, t=o.tipo||'caserma';      // reticolato di tufo o mattone, alternati (schema)
  var P={coppi:RM.P.coppi, selce:VIE_C, acqua:RM.P.acqua, marmo:RM.P.marmo, travertino:RM.P.travertino, intonaco:RM.P.intonaco};      // i coppi restano P.coppi: il Costruttore riconosce il tetto dal colore (tipoDi)
  luogo(B,X,Z,p[0],p[1],ry,Math.min(L,W)/2,function(B){
    if(raso){ var hr=.05+.06*v, sp=.067;                                                                                          // muri di 67 cm (LTUR) rasati a 0,5-1,1 m
      /* 4 dicembre 2026: l'edificio è lungo fino a 77 m e si posa sul punto più basso attorno al centro; dove il terreno disegnato sale, il moncone finiva sotto terra (fino a 90 cm).
         Ogni moncone si alza di quanto il suolo disegnato ai suoi capi supera la sua cima: resta fuori terra di 0,5-1,1 m sul lato alto */
      var c0=Math.cos(ry), s0=Math.sin(ry), base=piede(p[0],p[1],Math.min(L,W)/2)-.05;
      function su(lx,lz){ return RM.hSuolo(p[0]+lx*c0+lz*s0,p[1]-lx*s0+lz*c0); }
      function alza(h,x0,z0,x1,z1){ return h+Math.max(0,Math.max(su(x0,z0),su(x1,z1),su((x0+x1)/2,(z0+z1)/2))+.02-(base+h-.1)); }
      [[0,W/2-sp/2],[0,-W/2+sp/2]].forEach(function(q,k){ var tre=L/3; for(var j=0;j<3;j++) if((j+k+Math.floor(v*7))%4!==0){ var cx=-L/2+tre*(j+.5); B.scatola(tre-.02,alza(hr+.1,cx-tre/2,q[1],cx+tre/2,q[1]),sp,cx,-.1,q[1],muro); } });
      if(t==='caserma') B.scatola(L*.8,alza(hr*.7+.1,-L*.4,0,L*.4,0),sp,0,-.1,0,muro);                                                                 // la parete di fondo comune
      [-1,1].forEach(function(s){ B.scatola(sp,alza(hr+.1,s*(L/2-sp/2),-W/2,s*(L/2-sp/2),W/2),W,s*(L/2-sp/2),-.1,0,muro); });
      return; }
    if(t==='caserma'){
      B.scatola(L,h+.3,W,0,-.3,0,muro).falde(L+.06,W*.24,W+.1,0,h,0,P.coppi,0,muro);
      var n=Math.max(2,Math.floor(L/.432)), k;
      for(k=0;k<n;k++){ var x=-L/2+(k+.5)*L/n; B.vano(x,0,W/2+.004,1,0,.15,.22,true).vano(x,0,-W/2-.004,-1,0,.15,.22,true); if(h>.55 && k%2) B.vano(x,.36,W/2+.004,1,0,.08,.1,true); }      // una porta per cella sui due lati; al piano di sopra una finestra ogni due
      if(o.scale) for(k=3;k<n-1;k+=6){ var xs=-L/2+(k+.5)*L/n; B.scatola(.21,.3,.11,xs,0,W/2+.06,muro); }                     // le scalette, con pianerottoli di 2,10 x 1,10 m
    } else if(t==='cortile'){
      [-1,1].forEach(function(s){ B.scatola(L,.42,.5,0,-.3,s*(W/2-.25),muro).falde(L+.04,.12,.56,0,.12,s*(W/2-.25),P.coppi,0,muro); });      // i due bracci di una sola fila di camere
      B.scatola(.3,.4,W-1,L/2-.15,-.3,0,muro).scatola(.3,.4,W-1,-L/2+.15,-.3,0,muro).scatola(L-.6,.02,W-1,0,-.01,0,P.selce);
      B.scatola(L*.8,.04,.18,0,-.02,-W/2-.22,P.selce).scatola(L*.78,.03,.12,0,.0,-W/2-.22,P.acqua);                             // la vasca lunga e stretta sul lato est
    } else if(t==='stanza'){ B.scatola(L,.42,W,0,-.3,0,muro).falde(L+.04,.16,W+.06,0,.12,0,P.coppi,0,muro);
    } else if(t==='horrea'){                                                                                                        // semisotterraneo: sporge poco dal suolo
      B.scatola(L,.42,W,0,-.3,0,muro).falde(L+.04,.18,W+.06,0,.12,0,P.coppi,0,muro);
      for(var j=0;j<8;j++) B.vano(-L/2+(j+.5)*L/8,0,-W/2-.004,-1,0,.28,.09,true);                                                 // otto stanze aperte a nord
      B.scatola(.3,.38,W,L/2+.15,-.3,0,muro);                                                                                      // l'ambulacro a est
    } else if(t==='principia'){                                                                                                     // fronte verso la via principalis, a ovest (-x)
      B.scatola(L,.02,W,0,-.01,0,P.selce);
      [-1,1].forEach(function(s){ B.scatola(L,.95,.8,0,-.3,s*(W/2-.4),muro).falde(L+.04,.2,.86,0,.65,s*(W/2-.4),P.coppi,0,muro); });
      [-1,1].forEach(function(s){ B.scatola(.8,.95,1.5,-L/2+.4,-.3,s*1.05,muro).falde(1.54,.2,.86,-L/2+.4,.65,s*1.05,P.coppi,PI/2,muro); });      // fronte con l'ingresso in mezzo
      B.scatola(.8,.95,W-1.6,L/2-.4,-.3,0,muro).falde(W-1.56,.2,.86,L/2-.4,.65,0,P.coppi,PI/2,muro);
      B.scatola(1.3,1.35,1.5,L/2-.95,-.3,0,muro).falde(1.36,.32,1.56,L/2-.95,1.05,0,P.coppi,0,muro);                            // il sacello delle insegne
      B.scatola(.5,.18,.9,L/2-1.95,-.03,0,P.marmo);                                                                                  // il tribunale
    } else if(t==='armeria'){ B.scatola(L,.95,W,0,-.3,0,muro).falde(L+.06,.34,W+.1,0,.65,0,P.coppi,0,muro); B.vano(-L/2-.004,0,0,0,1,.4,.45);
    } else if(t==='tempietto'){ B.scatola(L,.38,W,0,-.3,0,P.travertino).scatola(L*.7,.5,W*.7,.05,.08,0,P.intonaco).falde(L*.74,.18,W*.74,.05,.58,0,P.coppi,0,P.intonaco); }
  });
}
/* circo Variano: zone lungo l'asse, relative all'anfiteatro Castrense.
   28 novembre 2026 (l'utente, sull'iPhone: «Gli acquedotti sopra al circo variano», e la via Prenestina che passava sotto la pista). Prima l'asse andava dai carceres verso
   nord-nord-est, centro a 277,7, 25,3: la pista finiva sulla Prenestina e sotto le arcate degli acquedotti presso porta Maggiore. Ora segue i resti: it.wikipedia, «Circo Variano»
   (letta il 28 novembre 2026): «La parte occidentale del circo, il lato della partenza, è stato ritrovato all'interno delle mura, mentre il lato orientale incurvato si trovava
   all'altezza di via Alcamo»; i carceres sono su OpenStreetMap (way 261041472, «Carceres del Circo Variano», 41,88805 N 12,51706 E, nel modello 263,2, 49,5) e via Alcamo
   (way 26804184, 41,88634 N 12,52386 E, nel modello 319,5, 68,5). La testata piatta sta sui carceres e la curva va verso via Alcamo: asse a est, 18,7 gradi verso sud.
   Le mura di Aureliano tagliano il circo fra le due, come dice la fonte. La larghezza (115 m contro i 125 della fonte) resta quella di prima.
   Di lato la posizione la fissa la stessa voce: «il lato settentrionale del circo ha fornito poi il sostegno per l'ultimo tratto dell'Acqua Felice» (1586), e la linea della
   Claudia del modello (js/mura.js, linea 0) segue proprio la via 1000800331 di OpenStreetMap, «Acquedotto Felice»: il centro sta 16 m a sud della retta carceres-via Alcamo
   (che unisce il centro di un edificio e quello di una strada, non due punti dell'asse), così il lato nord del circo corre sotto le arcate e la pista resta libera */
var VARIANO0={x:289.5, z:60.0, ry:-.326};      // il posto del 28 novembre: ne restano solo le zone senza case della voce sessoriano (cambiarle sposterebbe l'abbandono di tutte le case)
/* 6 dicembre 2026 (giro B bis; fonti in coda a src/testi/topografia-fonti.md, «Giro B bis»): l'asse è parallelo alla fila di vani di OpenStreetMap (way 261041472, che non è la
   testata dei carceres ma il lato sud: la fila corre lungo l'asse per 91 m, e la pianta del pannello della Soprintendenza mostra lo stesso lato a vani in fila), alla linea lunga
   di Lanciani (Forma Urbis tav. 32) e all'acquedotto, sotto cui corre il lato nord («il lato settentrionale del circo ha fornito poi il sostegno per l'ultimo tratto dell'Acqua
   Felice», it.wikipedia). I carceres stanno al capo ovest della fila (260,3; 47,6), presso Santa Croce; il lato sud 6 m a sud della fila, il lato nord 6 m a sud delle pile dove
   l'acquedotto si avvicina di più; la curva a est, 565 m più in là. Il centro: 287,68; 56,55; asse 29,4 gradi a sud di est */
var VARIANO={x:287.68, z:56.55, ry:-.513}, VARIANO_PF=5.94;      // VARIANO_PF: la quota del piano fermo sotto la pista (RM.pianiFermi, più sotto)

/* ---------- elenco ---------- */
var M=[
 {id:'colosseo', nome:'Colosseo', x:57,z:26, ry:-.3, zone:[[0,0,14.5]], et:1, fa:function(B){
    /* Rifatto il 23 novembre 2026 sulla voce Amphitheatrum Flavium di Platner e Ashby. Assi di 188 e 156 m, facciata alta 48,50; «eighty arches in the lower arcade», alti 7,05 m
       e larghi 4,20, poi 6,45 e 6,40 ai due ordini di sopra; semicolonne doriche, ioniche e corinzie (qui uguali: cambia solo il capitello, che a questa scala non si vede);
       l'attico con le lesene, una finestra «between every second pair of pilasters», gli scudi di bronzo (clipea) negli altri riquadri e tre mensole per riquadro con i fori per le
       antenne del velario; «in each of the second and third arcades was a statue». Dentro: arena di 86 x 54 m, il podio «about 4 metres above the arena», il maenianum primum
       («about twenty rows»), il secundum («about sixteen»), in cima un colonnato corinzio e il maenianum summum in ligneis, con i sedili di legno. Le arcate ora sono aperte: dietro
       c'è l'ambulacro, con il secondo anello in fondo. Le file dei sedili sono la metà di quelle vere; quote dei piani, altezza del colonnato e forma del suo tetto sono indicative. */
    var n=80, nc=40, ricco=!RM.piccolo, e=RM.ellisse(9.4,7.8,n), i=RM.ellisse(8.5,6.9,n), ce, k, j, PIANI=[[.06,1.28,.705],[1.4,2.48,.645],[2.6,3.7,.64]];
    function an(rx,quanti){ return RM.ellisse(rx,rx-1.6,quanti||nc); }
    /* facciata: tre ordini di arcate aperte, cornici, attico */
    for(k=0;k<n;k++) PIANI.forEach(function(q){ campata(B,e[k],e[(k+1)%n],q[0],q[1],.42,q[2],.24,P.travertino); });
    [1.28,2.48,3.7].forEach(function(y){ var c=RM.ellisse(9.5,7.9,n); B.striscia(c,y,c,y+.12,P.marmo).striscia(c,y+.12,e,y+.12,P.marmo).striscia(e,y,c,y,P.marmo); });      // cornici, con il loro aggetto
    /* 3 dicembre 2026, il lastricato attorno all'anfiteatro (letto lo stesso giorno nella voce Amphitheatrum Flavium): l'edificio «stands upon a stylobate, which is raised two steps
       above a pavement of travertine. This pavement is 17.5 metres wide», e il suo orlo esterno «is marked by a row of stone cippi». Prima non c'era: la Labicana e la via verso il
       Laterano finivano sul prato. Ora finiscono sull'orlo del lastricato (src/roma/genera.mjs, campo testa). Numero dei cippi e quota sono schema; quando fu spogliato non si sa */
    (function(){ var fuori=RM.ellisse(11.15,9.55,n), dentro=RM.ellisse(9.45,7.85,n), cp=RM.ellisse(11.08,9.48,n), g=suSuolo(57,26,-.3), k, j, a, b, c, d;
      function due(p,q,r,s){ B.quad(p,q,r,s,P.travertino); B.quad(s,r,q,p,P.travertino); }
      /* il lastricato segue il suolo com'è disegnato (sul lato dell'Oppio il terreno sta più in alto della base dell'edificio); fianco esterno fino a terra, gradino interno fino alla base */
      for(k=0;k<n;k++){ j=(k+1)%n; a=[fuori[k][0],g(fuori[k][0],fuori[k][1])+.03,fuori[k][1]]; b=[fuori[j][0],g(fuori[j][0],fuori[j][1])+.03,fuori[j][1]];
        c=[dentro[j][0],Math.max(g(dentro[j][0],dentro[j][1]),-.2)+.03,dentro[j][1]]; d=[dentro[k][0],Math.max(g(dentro[k][0],dentro[k][1]),-.2)+.03,dentro[k][1]];
        due(a,b,c,d); due(a,b,[b[0],b[1]-.4,b[2]],[a[0],a[1]-.4,a[2]]); if(c[1]<.06||d[1]<.06) due(d,c,[c[0],.06,c[2]],[d[0],.06,d[2]]); }
      for(k=0;k<n;k+=2) B.scatola(.05,.27,.05,cp[k][0],g(cp[k][0],cp[k][1])-.07,cp[k][1],P.travertino); })();
    B.striscia(e,3.82,e,4.85,P.travertino).striscia(e,4.85,i,4.85,P.travertino).striscia(i,4.85,i,3.75,P.travertino).fornici(e,4.02,.34,.26,2,true,true);                     // l'attico e le sue finestre, una ogni due riquadri
    { var c2=RM.ellisse(9.52,7.92,n); B.striscia(c2,4.78,c2,4.87,P.marmo).striscia(c2,4.87,e,4.87,P.marmo); }                                                                // il cornicione
    e.forEach(function(p,q){ var ang=Math.atan2(p[0],p[1]);
      PIANI.forEach(function(l){ B.dentro(p[0]*1.004,l[0],p[1]*1.004,ang,function(B){ B.geo(new THREE.CylinderGeometry(.05,.056,l[1]-l[0]-.1,5,1,true,-Math.PI/2,Math.PI).translate(0,(l[1]-l[0]-.1)/2,0),P.travertino).scatola(.15,.1,.09,0,l[1]-l[0]-.1,.02,P.travertino); }); });      // semicolonne
      B.scatola(.09,1.03,.07,p[0]*1.008,3.82,p[1]*1.008,P.travertino,ang);                                                                                                  // lesene dell'attico
      var d=e[(q+1)%n], mx=(p[0]+d[0])/2, mz=(p[1]+d[1])/2, am=Math.atan2(mx,mz);
      if(q%2) disco(B,.12,.03,mx*1.004,4.2,mz*1.004,am,P.bronzo);                                                                                                           // gli scudi di bronzo, dove non c'è la finestra
      [1.4,2.6].forEach(function(y){ B.scatola(.07,.2,.05,mx*.985,y,mz*.985,P.marmo,am).scatola(.045,.05,.045,mx*.985,y+.2,mz*.985,P.marmo,am); });                        // una statua in ogni arco del secondo e del terzo ordine
      (ricco?[.25,.5,.75]:[.5]).forEach(function(f){ var x=p[0]+(d[0]-p[0])*f, z=p[1]+(d[1]-p[1])*f;
        if(ricco) B.scatola(.05,.08,.07,x*1.006,4.5,z*1.006,P.travertino,am); }); });                              // le mensole del velario: tre per riquadro, duecentoquaranta in tutto; le antenne di legno stanno con la cima (colosseocima), perché di legno: se ne vanno con lei
    /* l'ambulacro dietro le arcate: i piani, e il secondo anello, che oggi fa da facciata sul lato sud dove l'anello esterno è caduto */
    var w=RM.ellisse(8.7,7.2,n), wc=RM.ellisse(8.74,7.24,n);
    [1.3,2.5,3.72].forEach(function(y){ B.striscia(e,y,w,y,P.travertino); });
    B.striscia(w,0,w,3.72,P.travertino).fornici(w,.22,.9,.5).fornici(w,1.45,.88,.5);
    [1.28,2.48].forEach(function(y){ B.striscia(wc,y,wc,y+.1,P.marmo); });
    /* la cavea, a file di sedili */
    var arena=an(4.3), podio=an(4.62), ce=arena.map(function(){ return [0,0]; });
    B.striscia(arena,.12,ce,.12,P.sabbia).striscia(arena,.12,arena,.52,P.marmo).striscia(arena,.52,podio,.52,P.marmo);                                                        // arena, e il podio a quattro metri
    function gradinata(r0,r1,y0,y1,file,col){ for(j=0;j<file;j++){ var ra=r0+(r1-r0)*j/file, rb=r0+(r1-r0)*(j+1)/file, ya=y0+(y1-y0)*j/file, yb=y0+(y1-y0)*(j+1)/file; B.striscia(an(ra),ya,an(ra),yb,col).striscia(an(ra),yb,an(rb),yb,col); } }
    gradinata(4.62,6.1,.52,1.75,10,P.marmo);                                                                                                                                 // maenianum primum
    B.striscia(an(6.1),1.75,an(6.1),2.05,P.travertino); gradinata(6.1,7.5,2.05,3.35,8,P.travertino);                                                                         // il muro di cintura e il maenianum secundum
    B.striscia(an(7.5),3.35,an(7.5),3.75,P.travertino).striscia(an(7.5),3.75,i.filter(function(q,z){ return z%2===0; }),3.75,P.travertino);                                   // il muro e il ripiano del colonnato
    /* i sedili di legno, il colonnato in cima e il suo tetto sono dal 4 dicembre 2026 una voce a sé, colosseocima (più sotto), con la sua storia */
    B.scatola(.7,.5,.7,-11.7,0,-4.65,P.marmo);                                                                   // il basamento del Colosso: «7 metres square, of brick-faced concrete, and was originally covered with marble» (Platner e Ashby, Colossus Neronis); resta fino al 1936
 }},
 /* La cima del Colosseo (4 dicembre 2026, sera; l'utente aveva visto nell'800 il colonnato in cima col tetto rosso). Platner e Ashby, Amphitheatrum Flavium (riletta):
    «On this wall was a Corinthian colonnade, which together with the outer wall, supported a flat roof. The columns were of cipollino and granite»; dietro, sotto il tetto,
    «the maenianum summum in ligneis, which contained wooden seats for women»; «On the roof was standing room for the pullati»; nota 10: nelle ricostruzioni di Taylor e
    Cresy, Canina e Von Gerkan il tetto del portico «reached to the summit of the outer wall». Prima il tetto era una falda di tegole rosse (ipotesi), e restava fino all'852.
    Ora è piano, all'altezza della cima del muro esterno, del colore della pietra (di che cosa fosse fatto la fonte non lo dice: schema). Nessuna fonte letta dice quando
    sparirono legno, tetto e colonne: nel modello, finiti gli spettacoli (523), sono la prima cosa che si porta via; dal 600 non ci sono più (anno scelto, detto nella scheda). */
 {id:'colosseocima', x:57,z:26, ry:-.3, come:'colosseo', fa:function(B){
    var n=80, i=RM.ellisse(8.5,6.9,n), ra=RM.ellisse(7.56,5.96,n), j;
    function an(rx){ return RM.ellisse(rx,rx-1.6,40); }
    for(j=0;j<3;j++){ var r0=7.75+.65*j/3, r1=7.75+.65*(j+1)/3, ya=3.78+.42*j/3, yb=3.78+.42*(j+1)/3; B.striscia(an(r0),ya,an(r0),yb,P.tronco).striscia(an(r0),yb,an(r1),yb,P.tronco); }      // maenianum summum in ligneis: i sedili di legno
    RM.ellisse(7.62,6.02,n).forEach(function(p,k){ B.cilindro(.045,.82,p[0],3.75,p[1],k%3?P.granito:P.marmo,.04,5); });      // il colonnato in cima, di granito e cipollino (qui un marmo chiaro, una colonna su tre: la proporzione è schema)
    B.striscia(ra,4.57,ra,4.8,P.travertino).striscia(ra,4.8,i,4.8,P.travertino);      // l'architrave e il tetto piano, alla quota della cima del muro esterno
    var e=RM.ellisse(9.4,7.8,n); e.forEach(function(p,q){ var d=e[(q+1)%n], am=Math.atan2((p[0]+d[0])/2,(p[1]+d[1])/2);
      (RM.piccolo?[.5]:[.25,.5,.75]).forEach(function(f){ var x=p[0]+(d[0]-p[0])*f, z=p[1]+(d[1]-p[1])*f; B.scatola(.035,.85,.035,x*1.006,4.58,z*1.006,P.tronco,am); }); });      // le antenne di legno del velario (Platner e Ashby: «sockets for the masts»), ritte sulle mensole davanti all'attico (prima, già in HEAD, stavano dentro lo spessore del muro): spariscono con la cima
 }},
 /* Il Colosso: statua di bronzo di circa 35 m, sul basamento reale (OpenStreetMap, way 709011412). La figura è indicativa: stante, corona di raggi, timone nella destra e globo
    nella sinistra come sulle monete; da che parte guardasse non si sa. */
 {id:'colosso', nome:'Colosso del Sole', x:47.2,z:18.1, ry:-.3, come:'colosseo', fa:function(B){
    /* Rifatto il 23 novembre 2026 (l'utente: «Rifai il colosso?», e poi «Ancora di più»): prima a blocchi, poi a pezzi tondi incastrati che sembravano un manichino. Ora è una figura
       sola dalla pelle liscia, scolpita: nudo stante, il peso sulla gamba destra e la sinistra flessa e arretrata, come nelle statue classiche; muscoli, mani con le dita, un volto,
       i capelli a riccioli. Guardando la statua di fronte la sua destra è a -x: lì sta il timone, a terra, e nella sinistra il globo. Alta 35 m (Svetonio, nella scheda) sopra il
       basamento. Posa, anatomia e volto sono di fantasia, sul tipo delle statue di Elio: delle fonti restano l'altezza, i raggi, il timone e il globo. Tutto dello stesso bronzo. */
    var S=P.statua, k, F=3.5/3.2, Y0=.5, FR=[0,0,1], DI=[0,0,-1];
    function fila(l){ return l.map(function(q){ return [q[0]*F,q[1]*F+Y0,q[2]*F,q[3]*F,(q[4]==null?q[3]:q[4])*F]; }); }
    function pt(x,y,z){ return [x*F,y*F+Y0,z*F]; }
    function pezzo(r,x,y,z,sx,sy,sz,lati){ return palla(B,r*F,x*F,y*F+Y0,z*F,S,sx,sy,sz,lati||10); }
    function largo(l,k,kz){ return l.map(function(q,i){ return i>0&&i<l.length-1?[q[0],q[1],q[2],q[3]*k,(q[4]==null?q[3]:q[4])*(kz||1)]:q; }); }
    function dito(l,r){ for(var q=0;q<l.length-1;q++) arto(B,pt(l[q][0],l[q][1],l[q][2]),pt(l[q+1][0],l[q+1][1],l[q+1][2]),r*F*(1-.12*q),r*F*(1-.12*(q+1)),S,6); }
    /* gambe: lato = -1 la destra (portante), +1 la sinistra (scarica, ginocchio in avanti, tallone alzato) */
    function gamba(anelli,lato){ pelle(B,fila(anelli),S,16,{sudd:3,muscoli:[
      {t:1,wt:.35,dir:[lato,0,0],wa:.5,h:.2},{t:1,wt:.35,dir:[-lato,0,.1],wa:.5,h:.16},                               // i malleoli
      {t:2.9,wt:.85,dir:[lato*.25,0,-1],wa:.75,h:.2},{t:2.6,wt:.9,dir:FR,wa:.45,h:-.07},                              // polpaccio, e la tibia, piatta
      {t:5,wt:.38,dir:[0,0,1],wa:.5,h:.1},{t:5.9,wt:.55,dir:[-lato*.75,0,.65],wa:.42,h:.12},                           // rotula, vasto mediale (la goccia sopra il ginocchio)
      {t:6.9,wt:1.1,dir:[lato*.7,0,.7],wa:.5,h:.09},{t:7.3,wt:1,dir:FR,wa:.4,h:.07},{t:6.9,wt:1.1,dir:DI,wa:.6,h:.08},  // vasto laterale, retto, bicipite femorale
      {t:6.6,wt:1.2,dir:[lato*.35,0,.93],wa:.1,h:-.04}],forza:1.5,patina:2.2}); }
    gamba([[-.15,.03,.0,.05],[-.15,.16,-.01,.056,.068],[-.15,.4,-.02,.076,.084],[-.155,.62,-.03,.095,.102],[-.16,.8,-.01,.083,.088],[-.16,.92,.01,.09,.096],[-.165,1.1,.015,.11,.118],[-.17,1.35,.01,.142,.152],[-.16,1.56,0,.158,.168],[-.12,1.7,0,.15,.16]],-1);
    gamba([[.27,.07,-.17,.05],[.265,.2,-.15,.056,.068],[.25,.44,-.09,.076,.084],[.235,.64,-.03,.094,.101],[.215,.82,.06,.083,.088],[.205,.93,.105,.09,.096],[.19,1.12,.09,.11,.118],[.17,1.36,.045,.142,.152],[.15,1.56,.01,.158,.168],[.11,1.7,0,.15,.16]],1);
    pelle(B,fila([[-.15,.02,-.075,.045,.032],[-.15,.048,-.01,.06,.05],[-.152,.042,.09,.066,.04],[-.155,.03,.165,.058,.03],[-.156,.024,.2,.04,.02]]),S,10,{sudd:2});      // piede destro
    pelle(B,fila([[.28,.1,-.245,.042,.032],[.275,.075,-.175,.058,.05],[.265,.042,-.085,.064,.04],[.26,.03,-.02,.056,.03],[.258,.024,.015,.04,.02]]),S,10,{sudd:2});      // piede sinistro
    /* tronco: bacino spostato sulla gamba portante, vita, costato, petto, spalle. I muscoli sono rigonfiamenti bassi sulla stessa pelle: non pezzi aggiunti */
    var MT=[{t:6.9,wt:.3,dir:FR,wa:.09,h:-.05},{t:5,wt:1.3,dir:FR,wa:.06,h:-.045},{t:5,wt:2.6,dir:DI,wa:.09,h:-.07},{t:3.25,wt:.7,dir:FR,wa:.5,h:.03},{t:10,wt:.5,dir:FR,wa:.3,h:-.06}];      // lo sterno, la linea alba, il solco della schiena, il basso ventre, la fossetta del collo
    [-1,1].forEach(function(q){ MT.push(
      {t:6.85,wt:.75,dir:[q*.52,0,.86],wa:.46,h:.115},{t:5.95,wt:.28,dir:[q*.5,0,.87],wa:.5,h:-.035},                 // pettorale, e il suo margine di sotto
      {t:5.55,wt:.2,dir:[q*.2,0,.98],wa:.16,h:.05},{t:5.05,wt:.2,dir:[q*.2,0,.98],wa:.16,h:.055},{t:4.5,wt:.22,dir:[q*.2,0,.98],wa:.16,h:.055},      // gli addominali, tre fasce
      {t:3.55,wt:.5,dir:[q*.82,0,.57],wa:.42,h:.07},{t:2.5,wt:.45,dir:[q*.6,0,.8],wa:.25,h:-.06},                      // la cresta del fianco e il solco dell'inguine
      {t:6,wt:1.1,dir:[q,0,-.25],wa:.45,h:.07},{t:7.3,wt:.7,dir:[q*.55,0,-.84],wa:.45,h:.07},{t:4,wt:1,dir:[q*.27,0,-.96],wa:.2,h:.05},      // gran dorsale, scapola, lombari
      {t:1.75,wt:.75,dir:[q*.5,0,-.87],wa:.5,h:.26},{t:9.3,wt:.5,dir:[q*.75,0,-.4],wa:.7,h:.16},                       // gluteo, trapezio
      {t:7.7,wt:.75,dir:[q*.9,0,.44],wa:.1,h:-.05},{t:8.75,wt:.16,dir:[q*.45,0,.9],wa:.5,h:-.035},{t:8.95,wt:.14,dir:[q*.45,0,.9],wa:.45,h:.04},      // il solco fra petto e spalla, la clavicola
      {t:5.3,wt:.07,dir:[q*.2,0,.98],wa:.2,h:-.03},{t:4.78,wt:.07,dir:[q*.2,0,.98],wa:.2,h:-.03},{t:5.4,wt:.9,dir:[q*.42,0,.9],wa:.07,h:-.03},      // le pieghe fra gli addominali e il loro margine di lato
      {t:1.2,wt:.25,dir:[q*.5,0,-.87],wa:.6,h:-.05}); });                                                                 // la piega sotto il gluteo
    pelle(B,fila(largo([[-.02,1.46,0,.12,.1],[-.025,1.56,0,.25,.175],[-.03,1.72,-.01,.272,.195],[-.03,1.87,-.005,.258,.185],[-.015,2.02,.005,.24,.17],[-.005,2.2,.012,.285,.192],[0,2.36,.022,.335,.218],[.002,2.48,.02,.365,.215],[.005,2.57,.005,.37,.185],[.005,2.64,-.005,.33,.155],[.005,2.71,-.01,.16,.125],[.005,2.83,0,.098,.1]],1.09,1.04)),S,28,{sudd:3,muscoli:MT,forza:1.7,patina:2.2});
    pezzo(.034,-.02,1.5,.158,.9,1.15,.9);                                                                                                                      // il sesso, appena accennato
    /* testa: mento, mascella, zigomi, fronte, calotta */
    var MF=[{t:3.95,wt:.28,dir:FR,wa:.75,h:.07},{t:.75,wt:.5,dir:FR,wa:.4,h:.16},{t:2.3,wt:.4,dir:FR,wa:.28,h:-.04}];                                         // arcata delle sopracciglia, mento, il solco sotto il naso
    [-1,1].forEach(function(q){ MF.push({t:3.45,wt:.25,dir:[q*.36,0,.93],wa:.2,h:-.1},{t:2.8,wt:.35,dir:[q*.62,0,.78],wa:.28,h:.07},{t:1.5,wt:.5,dir:[q*.92,0,.3],wa:.4,h:.07}); });      // orbite, zigomi, angoli della mascella
    pelle(B,fila([[.005,2.812,.045,.03,.035],[.005,2.85,.035,.082,.098],[.005,2.9,.025,.106,.126],[.005,2.96,.015,.122,.146],[.005,3.04,0,.132,.16],[.005,3.12,-.01,.118,.146],[.005,3.18,-.01,.076,.096],[.005,3.205,-.01,.02,.03]]),S,22,{sudd:3,muscoli:MF,forza:1.25,patina:2});
    pelle(B,fila([[.005,3.035,.128,.013,.012],[.005,2.99,.158,.017,.015],[.005,2.958,.178,.024,.02],[.005,2.942,.158,.02,.012]]),S,8,{sudd:2});                  // il naso
    pezzo(.03,.005,2.917,.146,1.3,.3,.5); pezzo(.027,.005,2.9,.144,1.15,.34,.5);                                                                               // le labbra
    [-1,1].forEach(function(q){ pezzo(.02,.005+q*.05,3.0,.116,1.25,.62,.6,8); pezzo(.03,.005+q*.134,2.985,.01,.4,1.2,.8,8); });                                // occhi, orecchie
    (function(){ var rn=RM.casuale(35), C0=[.005,3.045,-.005], RR=[.142,.172,.168];                                                                             // i riccioli: file di ciocche tonde sulla calotta, sopra la fronte, sulla nuca
      [[16,4],[38,9],[58,13],[78,15],[98,14],[116,11]].forEach(function(f,ri){ for(var q=0;q<f[1];q++){ var az=(q+(ri%2)*.5)/f[1]*6.2832, fi=f[0]*.01745, davanti=Math.cos(az);
        if(f[0]>50 && davanti>.42) continue; if(f[0]>100 && davanti>-.35) continue;                                                                             // il volto resta libero; sulla nuca solo dietro
        pezzo(.036+.012*rn(),C0[0]+Math.sin(fi)*Math.sin(az)*RR[0],C0[1]+Math.cos(fi)*RR[1],C0[2]+Math.sin(fi)*Math.cos(az)*RR[2],1,.8,1,6); } }); })();
    /* braccio destro (a -x): scende lungo il fianco, la mano stringe l'asta del timone */
    pelle(B,fila([[-.33,2.6,0,.1,.12],[-.425,2.54,0,.125,.138],[-.46,2.36,0,.112,.122],[-.47,2.13,-.01,.09,.096],[-.475,1.98,.03,.096,.1],[-.475,1.8,.09,.076,.08],[-.475,1.67,.14,.052,.058],[-.478,1.63,.155,.045,.05]]),S,14,{sudd:3,forza:1.5,patina:2.2,muscoli:[
      {t:1,wt:.75,dir:[-1,.2,0],wa:.95,h:.17},{t:2.2,wt:.6,dir:FR,wa:.6,h:.13},{t:2.3,wt:.7,dir:DI,wa:.6,h:.1},{t:4.1,wt:.6,dir:[-.6,0,.6],wa:.7,h:.13}]});      // deltoide, bicipite, tricipite, avambraccio
    pezzo(.05,-.508,1.585,.165,.5,1.15,.95); for(k=0;k<4;k++) dito([[-.522,1.632-k*.034,.185],[-.5,1.63-k*.034,.218],[-.462,1.628-k*.034,.214],[-.442,1.63-k*.034,.185]],.019);      // il dorso della mano e le quattro dita chiuse sull'asta
    dito([[-.5,1.655,.14],[-.47,1.668,.125],[-.445,1.662,.145]],.02);                                                                                           // il pollice
    arto(B,pt(-.5,0,.26),pt(-.466,1.9,.148),.022*F,.02*F,S,8,false); pezzo(.03,-.4655,1.91,.147,1,1,1,8);                                                       // il timone: l'asta e il pomo
    B.dentro(-.5*F,Y0,.26*F,.25,function(B){ B.scatola(.17*F,.5*F,.035*F,0,.06*F,0,S).scatola(.21*F,.07*F,.04*F,0,0,0,S).geo(new THREE.CylinderGeometry(.085*F,.085*F,.035*F,12,1,false,0,Math.PI).rotateX(Math.PI/2).translate(0,.56*F,0),S); });      // la pala, poggiata a terra
    /* braccio sinistro (a +x): gomito al fianco, avambraccio in avanti, il globo sul palmo aperto */
    pelle(B,fila([[.34,2.6,0,.1,.12],[.435,2.54,0,.125,.138],[.47,2.36,.01,.112,.122],[.475,2.13,.03,.09,.096],[.458,2.07,.17,.098,.092],[.432,2.1,.33,.078,.076],[.418,2.13,.44,.054,.056],[.415,2.135,.47,.05,.04]]),S,14,{sudd:3,forza:1.5,patina:2.2,muscoli:[
      {t:1,wt:.75,dir:[1,.2,0],wa:.95,h:.17},{t:2.15,wt:.55,dir:[0,.2,1],wa:.6,h:.19},{t:2.3,wt:.7,dir:DI,wa:.6,h:.1},{t:4.3,wt:.6,dir:[.6,.6,0],wa:.7,h:.13}]});
    var GC=[.41,2.31,.52], GR=.125;
    pezzo(.062,.412,2.152,.5,1.05,.36,1.2);                                                                                                                     // il palmo
    for(k=0;k<4;k++){ var lx=(k-1.5)*.03; dito([20,45,72,98].map(function(be){ var bq=be*.01745, e=GR+.014; return [GC[0]+lx,GC[1]-Math.cos(bq)*e,GC[2]+Math.sin(bq)*e]; }),.018); }      // le dita salgono sul davanti del globo
    dito([35,62,90].map(function(be){ var bq=be*.01745, e=GR+.014; return [GC[0]+Math.sin(bq)*e,GC[1]-Math.cos(bq)*e,GC[2]-.02]; }),.02);                         // il pollice, di lato
    pezzo(GR,GC[0],GC[1],GC[2],1,1,1,18);                                                                                                                       // il globo
    /* la corona: sette raggi a ventaglio attorno al capo, fra i riccioli */
    for(k=-3;k<=3;k++) B.geo(new THREE.ConeGeometry(.024*F,.42*F,6).translate(0,.21*F,0).rotateZ(-k*.4).translate(.005*F+Math.sin(k*.4)*.15*F,3.05*F+Y0+Math.cos(k*.4)*.15*F,-.01*F),P.oro);
 }},
 /* Meta Sudans: fontana conica flavia, con la vasca di 21 m rifatta nel IV secolo. Demolita nel 1936; la posizione è quella delle coordinate correnti (41°53'24" N, 12°29'27" E),
    a nord dell'arco di Costantino: vale entro una quindicina di metri. Altezza del cono (circa 17 m) dalle ricostruzioni correnti. */
 {id:'metasudans', nome:'Meta Sudans', x:45.6,z:27.8, ry:0, come:'colosseo', fa:function(B){
    /* Rifatta il 23 novembre 2026 (Platner e Ashby, Meta Sudans): «in shape it resembled a goal in the circus (meta) and sudans described the appearance of the jets of water»;
       il nucleo conico ha 5 m di diametro alla base; «the whole structure was originally covered with marble»; attribuita a Domiziano. La grande vasca di 21 m è «probably of the
       time of Constantine»: qui compare dal 315, con l'arco (metasudansvasca); prima c'è una vasca più piccola, di misura indicativa. Zoccolo, cornice a metà, pigna in cima e
       rivoli sono come sulle monete e nelle ricostruzioni correnti: indicativi. */
    B.cilindro(.66,.16,0,0,0,P.marmo,.66,24);                                                                                                  // la vasca di prima (l'acqua, che si muove, sta più sotto: «l'acqua della Meta Sudans»)
    B.cilindro(.4,.12,0,.12,0,P.marmo,.4,20).cilindro(.36,.34,0,.24,0,P.marmo,.34,18).cilindro(.38,.05,0,.58,0,P.marmo,.38,18);                // lo zoccolo e la sua cornice
    B.geo(new THREE.LatheGeometry([[.31,0],[.295,.25],[.262,.5],[.21,.75],[.14,.98],[.085,1.12],[.07,1.16]].map(function(q){ return new THREE.Vector2(q[0],q[1]); }),18).translate(0,.63,0),P.marmo);      // il cono
    B.cilindro(.115,.045,0,1.2,0,P.marmo,.115,12).geo(new THREE.SphereGeometry(.085,10,8).scale(1,1.25,1).translate(0,1.9,0),P.marmo).cilindro(.05,.1,0,1.79,0,P.marmo,.07,8);      // una cornice a metà, la pigna in cima
 }},
 {id:'metasudansvasca', x:45.6,z:27.8, ry:0, come:'colosseo', fa:function(B){                                                                 // la vasca di 21 m, dal 315
    var e1=RM.ellisse(1.05,1.05,28), e2=RM.ellisse(.97,.97,28), e3=RM.ellisse(.67,.67,28);
    B.striscia(e1,0,e1,.2,P.marmo).striscia(e1,.2,e2,.2,P.marmo).striscia(e2,.2,e2,.1,P.marmo).striscia(e2,.1,e3,.1,P.marmo);
 }},
 {id:'circo', nome:'Circo Massimo', x:0,z:71, ry:-.651, lunga:[62,10], fermo:[[0,0,31.2,7.2]], altoFisso:4.2, et:1, fa:function(B){      // fermo (27 novembre 2026): il fianco del Palatino non entra più nell'arena e nelle gradinate      // altoFisso (4 dicembre 2026): l'altezza di prima, data dal vecchio pulvinar (4,2), perché degrado, verde e nome del resto del circo non cambino
    circo(B,62,14,2.5,true);
    /* l'arco di Tito al centro della curva orientale (81): «replaced by a triple arch, erected by the senate in honour of Titus» (Platner e Ashby, Circus Maximus; CIL VI.944, pianta marmorea fr. 38).
       Largo circa 17 m e profondo 15, tre fornici, colonne libere alte oltre 10 m, quadriga sull'attico (scavi del 2015, da it.wikipedia «Circo Massimo»). Le altezze qui sono ipotetiche. */
    B.scatola(1.5,1.55,1.7,28.95,0,0,P.marmo).scatola(1.6,.1,1.8,28.95,1.55,0,P.marmo).scatola(1.5,.35,1.7,28.95,1.65,0,P.marmo);      // corpo, cornice, attico
    B.vano(28.175,0,0,0,1,.55,1.15).vano(28.175,0,.55,0,1,.3,.75).vano(28.175,0,-.55,0,1,.3,.75);                                     // i tre fornici, sulla fronte verso l'arena
    [-.8,-.27,.27,.8].forEach(function(z){ B.scatola(.16,.4,.16,28.12,0,z,P.marmo); }); B.colonne(28.12,-.8,28.12,.8,4,1.1,.06,.4);     // le quattro colonne libere sui loro piedistalli
    B.scatola(.5,.25,.6,28.95,2,0,P.statua);                                                                                            // la quadriga
 }},
 /* Il secondo obelisco della spina, portato da Costanzo II: «obeliscus Romae in circo erectus est maximo» (Ammiano XVII 4.1), nel 357. Alto 32,50 m, di granito rosso
    (Platner e Ashby, Obeliscus Constantii). In cima una sfera di bronzo dorato, colpita subito da un fulmine e sostituita da una fiaccola di bronzo dorato (Ammiano XVII 4.15).
    Ammiano lo dice messo «in media», ma nel mezzo della spina stava già quello di Augusto: il punto, 35 m a est di quello, è una nostra scelta. Che fosse ancora in piedi nell'852 non si sa. */
 {id:'obelisco357', nome:'Obelisco di Costanzo II', x:2.78,z:73.12, ry:-.651, come:'circo', fa:function(B){
    B.scatola(.62,.36,.62,0,.52,0,P.marmo);                                                       // il basamento, con l'iscrizione di Costanzo sui quattro lati
    B.cilindro(.2,3.25,0,.88,0,P.granitoVaticano,.13,4).cono(.13,.25,0,4.13,0,P.granitoVaticano,4);                   // fusto e cuspide; 3 dicembre 2026: granito rosato dalle fotografie di piazza San Giovanni, non più color sabbia
 }},
 /* La fiaccola di bronzo dorato in cima all'obelisco (Ammiano XVII 4.15), a parte dal 25 novembre 2026 perché possa sparire: quando sia stata tolta non si sa; nel modello
    va via nel 663 con Costante II, che porta via «omnia quae erant in aere ad ornatum civitatis» (Liber Pontificalis, vita di Vitaliano). Scelta dichiarata nella scheda. */
 {id:'fiaccola357', x:2.78,z:73.12, ry:-.651, come:'circo', fa:function(B){
    B.cilindro(.025,.2,0,4.38,0,P.oro,.05,6).cono(.06,.14,0,4.58,0,P.oro,6);                         // la fiaccola dorata
 }},
 /* Dopo le ultime corse (550) la valle non è più drenata: la pista diventa un velo di fango e pozze. Che il circo si interrasse è certo («gradually buried under waterlogged alluvial soil»,
    en.wikipedia «Circus Maximus»: oggi la pista sta circa 6 m sotto il suolo; nel 1587 gli obelischi erano a circa 7 m, Platner e Ashby). Quanto deposito ci fosse nell'852 non lo sappiamo:
    per questo il suolo non si alza, si bagna soltanto. Forma e posizione delle pozze sono di fantasia. */
 /* L'acqua delle vasche sulla spina (29 novembre 2026): «basins of water on the spina» (Platner e Ashby, Circus Maximus). Prima stava nella maglia del circo e restava anche dopo
    il 537; ora è un pezzo con la sua storia (js/dati.js): c'è finché arrivano gli acquedotti, come la Meta Sudans, poi le vasche restano asciutte. Numero, forma rotonda, misura
    (10 m) e quota dell'acqua sono uno schema, detto nella scheda del circo. */
 {id:'pulvinar', x:0,z:71, ry:-.651, come:'circo', fa:function(B){ pulvinar(B,false); }},      // 4 dicembre 2026, sera: il pulvinar ha la sua storia (js/dati.js); prima era dentro circo() e nell'800 aveva ancora il tetto
 {id:'pulvinarrovina', x:0,z:71, ry:-.651, come:'circo', fa:function(B){ pulvinar(B,true); }},
 {id:'vaschecirco', x:0,z:71, ry:-.651, come:'circo', fa:function(B){
    [-1,1].forEach(function(s2){ B.cilindro(.45,.04,-1+s2*62*.2,.56,0,P.acqua,null,10); });      // stesso centro delle vasche di circo(B,62,…): l'acqua fra il fondo (0,56) e 0,60, sotto l'orlo (0,64)
 }},
 {id:'fangocirco', x:0,z:71, ry:-.651, come:'circo', fa:function(B){
    var FANGO=RM.col(0x8a7656), L=62, w=8.3, p=RM.stadio(L-(14-w),w,26,14), asse=p.map(function(q){ return [Math.max(-L/2+4,Math.min(L/2-7,q[0])),0]; }), rnd=RM.casuale(550), k;
    B.striscia(p,.135,asse,.135,FANGO);
    var POZZA=RM.col(0x5d6650);      // 27 novembre 2026: acqua ferma e torbida di palude («waterlogged»), grigio-verde come il Tevere del modello; prima l'azzurro di P.acqua, quello delle vasche
    for(k=0;k<9;k++) B.cilindro(.5+.8*rnd(),.02,-25+48*rnd(),.14,(rnd()<.5?-1:1)*(1+1.8*rnd()),POZZA,null,12);
 }},
 {id:'fori', nome:'Fori', etichetta:'Foro Romano', ey:.3, ex:-1.5,ez:2, x:3,z:-8, ry:-.35, altoFisso:4.118, raggioFisso:25.931, zone:[[-1.2,2.5,10.5],[-11,-1.5,7],[9,6,6],[0,-13.2,9],[11.5,-19.5,8.5],[13,-6,9.5],[-1.3,-27.8,9.5],[-7.5,-36,9.5],[5,-33,6],[11.2,13.1,3.8]].map(function(q){ var p=LF(q[0],q[1]); return [p[0],p[1],q[2]]; }), et:1, fa:function(B){
    /* Il nome «Fori» sta sul centro della piazza del Foro di OpenStreetMap (relazione 1849832, «Piazza del Foro»): dal 26 novembre 2026 il gruppo disegna solo la piazza, e il nome
       stava ancora nel mezzo del vecchio gruppo, fra la Curia e il foro di Nerva (27 novembre 2026, notte). Dal 29 novembre 2026 sulla scena si legge «Foro Romano», 3 m sopra
       il lastricato (ey): il gruppo è solo la piazza, e «Fori» 70 m più in alto, visto di sbieco, cadeva sulla basilica Emilia */
    /* Posizioni reali: i centri dei resti rilevati in OpenStreetMap (src/roma/grezzi/osm-foro.json), scritti qui in coordinate di scena.
       Orientamenti: il Foro Romano lungo il suo asse, i fori imperiali sulla loro griglia comune, girata di circa 58° rispetto al Foro.
       Forme e misure restano schematiche; qualche edificio è accorciato di poco perché le vie vere gli passino accanto e non sopra. */
    var IMP=1.022;
    inForo(B,-1.2,1.6,0,function(B){ B.scatola(12.5,.1,5,0,0,0,P.selce); });                                                       // piazza del Foro
    inForo(B,.805,-5.13,-.517,function(B){      // il Comizio, dal 5 dicembre 2026 girato con la Curia (coordinate dell'aula: fronte verso +z, a 1,26 dal centro; la scala arriva a 1,92)
      B.scatola(2,.06,.44,0,0,2.14,P.marmo);                                                                                    // il lastricato di marmo davanti alla scala
      B.scatola(3,.08,1.335,0,0,3.0275,P.travertino).scatola(3,.08,.305,0,0,4.1475,P.travertino);                               // l'ultimo lastricato, di travertino, 20 cm più alto, da 11 m davanti alla fronte
      B.scatola(1.3,.08,.3,-.85,0,3.845,P.travertino).scatola(1.3,.08,.3,.85,0,3.845,P.travertino);                            // ai due lati della pietra nera
      B.scatola(.4,.06,.3,0,0,3.845,P.ombra);                                                                                   // la pietra nera (Lapis Niger): lastre di marmo nero di 4 x 3 m sull'asse della fronte, al piano del lastricato più antico
    });      /* 5 dicembre 2026 (giro 2 bis): Platner e Ashby, Comitium e Sepulcrum Romuli. Il posto della pietra nera viene da OpenStreetMap (nodo «Lapis Niger»), 38 m davanti al centro
               della Curia e sul suo asse; la voce dice «about 4 metres long by 3 wide», «opposite the front of the curia Iulia, and orientated with it», e il lastricato di travertino
               attorno «about 20 centimetres higher». Qui il travertino è 2 cm più alto del marmo nelle unità del modello (20 cm veri). Larghezza del Comizio (30 m), lato lungo della
               pietra parallelo alla fronte e fine del lastricato verso la piazza sono schema; la vasca della fontana non è disegnata.
               Il Comizio di prima (4 dicembre 2026, giro 2): «directly in front of the later steps of the curia is a pavement of blocks of Luna marble», e «Beyond this the pavement was of slabs of travertine … towards the Arch of Severus»; l'ultimo lastricato, di travertino, «begins at about 11 metres from the front of the curia» ed è «about 20 centimetres higher». Qui 11 m di marmo davanti alla Curia e poi travertino fino al lastricato della piazza; i limiti laterali sono schema; la vasca della fontana e la pietra nera non sono disegnate */
    /* la basilica Giulia è un monumento a sé dal 26 novembre 2026 (id 'giulia', più sotto); l'Emilia è un edificio a sé: brucia nel 410 */
    /* la Curia è un edificio a sé (id 'curia', più sotto): fino al 630 aula del Senato, poi la chiesa di Sant'Adriano */
    /* i Rostri sono un monumento a sé dal 26 novembre 2026 (id 'rostri', più sotto) */
    /* il tempio della Concordia è un monumento a sé dal 26 novembre 2026 (id 'concordia', più sotto) */
    /* il tempio di Vespasiano e Tito è un monumento a sé dal 26 novembre 2026 (id 'vespasiano', più sotto) */
    /* la casa delle Vestali e il tempio di Vesta sono un monumento a sé dal 26 novembre 2026 (id 'vesta', più sotto) */
    /* il tempio di Saturno è un monumento a sé dal 26 novembre 2026 (id 'saturno', più sotto) */
    /* il tempio dei Castori è un monumento a sé dal 26 novembre 2026 (id 'castori', più sotto) */
    /* il tempio del Divo Giulio è un monumento a sé dal 26 novembre 2026 (id 'divogiulio', più sotto) */
    /* il tempio di Antonino e Faustina è un monumento a sé dal 26 novembre 2026 (id 'antonino', più sotto) */
    /* il Tabularium è un monumento a sé dal 26 novembre 2026 (id 'tabularium', più sotto) */
    /* l'arco di Settimio Severo è un monumento a sé dal 26 novembre 2026 (id 'arcoseveroforo', più sotto) */
    /* il foro di Cesare è un monumento a sé dal 26 novembre 2026 (id 'forocesare', più sotto) */
    /* il foro di Augusto col tempio di Marte Ultore è un monumento a sé dal 26 novembre 2026 (id 'foroaugusto', più sotto) */
    /* il foro di Nerva è un monumento a sé dal 26 novembre 2026 (id 'foronerva', più sotto) */
    /* il tempio della Pace è un monumento a sé dal 26 novembre 2026 (id 'pace', più sotto) */
    /* il foro di Traiano con la basilica Ulpia è un monumento a sé dal 26 novembre 2026 (id 'forotraiano', più sotto); così la colonna, la sua statua e i mercati */
 }},
 /* Edifici del Foro resi monumenti a sé il 26 novembre 2026 (l'utente: «sei sicuro che ci siano tutti i monumenti, tipo il tempio di Castore e Polluce?»): stesso disegno, stesso posto
    e stesso orientamento di quando stavano nel gruppo 'fori' (x, z sono il punto che il gruppo dava a inForo; ry quello del Foro, -0,35); ora hanno nome, scheda e storia propria.
    Fonti in coda a src/testi/topografia-fonti.md. */
 /* Rimisurati il 27 novembre 2026 sui contorni dei resti su OpenStreetMap (src/roma/grezzi/osm-foro-geom.json, scaricato con q16.txt; tabella in coda a src/testi/topografia-fonti.md,
    «I vicini dell'arco di Augusto e dell'arco di Tiberio»): Castori spostato di 3,4 m verso ovest (il suo asse stava 3,4 m a est della mezzeria dei due fianchi del contorno);
    Divo Giulio spostato di 6 m verso est e girato di 10 gradi sull'asse del contorno (prima stava sull'asse comune del Foro, -0,35, e sporgeva verso la piazza); il modello è largo
    29 m contro i 26 del contorno e di Platner: sta 3 m più a sud-ovest del centro del contorno, perché lo spigolo dietro non cada sulla via Sacra (e sul trionfo del 274); Saturno girato di
    74 gradi: la fronte guarda il clivo e la piazza a nord-nord-est, non a est-sud-est (il contorno, 38,7 x 26,9 m, ha il lato lungo a 125 gradi); Rostri girati di 5 gradi; la casa
    delle Vestali spostata di 8,6 m sul cortile del contorno. Forme e stati invariati. */
 {id:'castori', nome:'Tempio dei Castori', etichetta:'Castori', x:2.69,z:9.16, ry:-.35, come:'fori', zone:[], fa:function(B){
    B.tempio(2.9,4.6,1.25,0,0,PI,{fronte:8,lati:11,podio:.8});                                                                  // «octastyle and peripteral, with eleven columns on each side»; tutto il tempio «about 50 metres long by 30 wide»; colonne «12.50 metres in height» (Platner e Ashby, Aedes Castoris; 27 novembre 2026: prima erano alte 20 m)
 }},
 {id:'concordia', nome:'Tempio della Concordia', etichetta:'Concordia', x:-9.1,z:-4.9, ry:-.559, come:'fori', zone:[], fa:function(B){      // cella larga, messa di traverso, e pronao verso il Foro: «the cella … was 45 metres wide and only 24 deep, while the pronaos was only 34 metres wide and 14 deep» (Platner e Ashby, Concordia); 27 novembre 2026 (notte): girato di 12 gradi sul contorno di OpenStreetMap (relazione 1767601: centro -9,01, -4,93, come il modello; lati a 32 gradi, il modello a 20)
    B.scatola(2,1.7,4.4,-.6,.5,0,P.marmo).falde(4.4,.5,2.1,-.6,2.2,0,P.coppi,PI/2,P.marmo).scatola(2.2,.5,4.5,-.6,0,0,P.travertino); B.tempio(2.2,1.6,1.6,.9,0,PI/2,{fronte:6});
 }},
 {id:'vespasiano', nome:'Tempio di Vespasiano e Tito', etichetta:'Vespasiano', x:-11.4,z:-2.6, ry:-.576, come:'fori', zone:[], fa:function(B){      // «prostyle hexastyle, 33 metres long and 22 wide», addossato al Tabularium (Platner e Ashby, Divus Vespasianus)
    B.tempio(1.7,2.8,1.6,0,0,PI/2,{fronte:6,podio:.6,senzaScala:true});      // 4 dicembre 2026 (riserva 280): la scala non sporge più 7 m davanti al podio, dove passava il clivo Capitolino e toccava Saturno: «an unusual arrangement of the steps on account of the narrow space between the Tabularium … and the clivus Capitolinus» (Platner e Ashby); come fossero disposti la voce non lo dice e qui non si disegnano (schema)      // 27 novembre 2026 (notte): girato di 13 gradi sul contorno di OpenStreetMap (relazione 1767603: centro -11,43, -2,56, come il modello; lati a 33 gradi, il modello a 20) e podio lungo 33 m come la fonte (prima 35); il clivo Capitolino passa davanti alla scala
 }},
 /* Divo Giulio rifatto il 29 novembre 2026 (con l'arco di Augusto, più sotto). Platner e Ashby, Divus Iulius, aedes: «a rectangular platform 3.5 metres high, 26 wide, and about 30 long»;
    nella fronte «a semi-circular niche 8.3 metres in diameter … a round altar»; «The temple was Ionic, hexastyle». La pianta del Foro di Platner (fig. 24) dà il resto: le due scale
    agli angoli della fronte, ai lati della nicchia; sulla piattaforma il podio del tempio, sei colonne in fronte e una dietro ciascuna delle due d'angolo, la cella; le pile dell'arco di
    Augusto toccano il lato sud della piattaforma sul suo asse corto. Posto: l'asse del contorno di OpenStreetMap (way 131451819, 30 gradi: ry -0,531); il centro è messo dalle pile
    dell'arco della pianta collocata sulla scena (src/testi/topografia-fonti.md, «Arco di Augusto»): il lato sud 20 cm a nord della pila nord, l'asse corto 0,5 m a est della fila delle pile
    (prima il tempio era largo 29 m e stava 6,5 m più a ovest). Riferimento locale: +x verso il fondo (est), +z verso sud; la fronte guarda a ovest-nord-ovest, verso la piazza.
    Schema, detto in scheda: altezza del podio del tempio, delle colonne e del tetto, numero dei gradini, grandezza dell'altare; i rostri delle navi di Azio non sono disegnati. */
 {id:'divogiulio', nome:'Tempio del Divo Giulio', etichetta:'Divo Giulio', x:6.81,z:5.565, ry:-.531, come:'fori', zone:[], fa:function(B){
    var L=2.9, W=2.6, HP=.35, RN=.415, ST=.38, TR=P.travertino, k, a, q;
    B.scatola(L-RN,HP,W,RN/2,0,0,TR);                                                                                         // la piattaforma, 29 x 26 m (la pianta dà 29), alta 3,5 m
    [1,-1].forEach(function(q){ B.scatola(RN,HP,W/2-ST-RN,-L/2+RN/2,0,q*(RN+W/2-ST)/2,TR);                                    // ai lati della nicchia
      B.dentro(-L/2+RN,0,q*(W/2-ST/2),-PI/2,function(B){ B.gradinata(ST/2,HP,0,RN,TR); }); });                               // le due scale agli angoli della fronte (pianta di Platner; gradini: schema). Giro A (5 dicembre 2026): diciotto gradini di 19 cm al posto di cinque di 70
    var arco=[], rett=[];
    for(k=0;k<=8;k++){ a=-PI/2+k*PI/8; q=RN/Math.max(Math.abs(Math.cos(a)),Math.abs(Math.sin(a))); arco.push([-L/2+RN*Math.cos(a),RN*Math.sin(a)]); rett.push([-L/2+q*Math.cos(a),q*Math.sin(a)]); }
    B.striscia(arco,0,arco,HP,TR,false).striscia(arco,HP,rett,HP,TR,false);                                                   // la nicchia semicircolare di 8,3 m nella fronte (i «rostra aedis divi Iuli»)
    B.cilindro(.11,.12,-L/2+.25,0,0,P.marmo,null,14);                                                                         // l'altare rotondo nella nicchia (grandezza: schema)
    B.dentro(.28,HP,0,-PI/2,function(B){                                                                                       // il tempio sulla piattaforma, la fronte verso la piazza (+z qui)
      var w=1.96, h=1.2, r=.065, hp=.1;
      B.scatola(w,hp,2.03,0,0,0,TR);                                                                                          // il podio del tempio (pianta: 20 x 20 m)
      for(k=0;k<3;k++) B.scatola(w*.62,hp*(3-k)/3,.08,0,0,1.015+.04+k*.08,TR);                                                // tre gradini sul davanti
      B.scalaDritta(0,0,1.27,0,hp,1,3,w*.31);                                                                                  // giro A: la scala per il collaudo
      B.scatola(1.65,h,1.21,0,hp,-.345,P.marmo);                                                                              // la cella
      B.vano(0,hp,.265+.02,1,0,.36,h*.72,true);                                                                               // la porta
      B.colonne(-w/2+r,.8,w/2-r,.8,6,h,r,hp);                                                                                 // «Ionic, hexastyle»
      [1,-1].forEach(function(q){ B.colonne(q*(w/2-r),.43,q*(w/2-r),.43,1,h,r,hp); });                                        // una colonna dietro ciascuna d'angolo (pianta)
      B.scatola(w,.18,1.82,0,hp+h,-.04,P.marmo); B.falde(1.92,w*.21,w+.1,0,hp+h+.18,-.04,P.coppi,PI/2,P.marmo);              // trabeazione e tetto
    });
 }},
 {id:'giulia', nome:'Basilica Giulia', x:-4.6,z:6, ry:-.35, come:'fori', zone:[], fa:function(B){ basilicaGiulia(B); }},      // 6 dicembre 2026: portico a due piani, gallerie, navata alta (basilicaGiulia, più sopra)      // «101 metres long and 49 wide» (Platner e Ashby, Basilica Iulia)
 {id:'rostri', nome:'Rostri', ey:1, x:-5.5,z:-1, ry:-.44, come:'fori', zone:[], fa:function(B){      // la tribuna degli oratori sul lato ovest della piazza: fronte «about 24 metres in length and 3 high» (Platner e Ashby, Rostra Augusti)
    B.scatola(1.3,.32,2.4,0,0,0,P.marmo).scatola(.12,.12,2.4,.6,.32,0,P.marmo).aperture(.66,1.1,.66,-1.1,6,.06,.2,.12,true);
 }},
 {id:'tabularium', nome:'Tabularium', x:-14.5,z:-5.2, ry:-.35, come:'fori', zone:[], fa:function(B){      // l'alto basamento di tufo e, sopra, la galleria ad arcate: «eleven arches, 7.50 metres in height» (Platner e Ashby, Tabularium)
    B.dentro(0,0,0,PI/2,function(B){ B.scatola(7.4,1.1,2.4,0,0,0,P.tufo); arcato(B,7.2,1.9,2.2,0,1.1,0,P.tufo,2,11); });
 }},
 /* Mercati di Traiano (monumento a sé dal 26 novembre 2026; prima nel foro di Traiano del gruppo, in B.dentro(5,75, 0, 0) del suo riquadro: qui x, z e ry sono quel punto e quel giro).
    Il grande emiciclo gira attorno all'esedra del foro, oltre una strada, e guarda la piazza con tre livelli: le botteghe, le finestre ad arco, un piano arretrato.
    Su OpenStreetMap (relazione 13353038) la facciata ha un raggio di 22 m e il corpo è profondo 7; qui il raggio è di 29,5 m, perché l'esedra del modello è più larga del vero.
    Dietro, più in alto sul pendio del Quirinale, gli isolati lungo la via Biberatica e, a nord, la Grande Aula: posizioni dal contorno di OpenStreetMap, forme e altezze schematiche. */
 {id:'mercatitraiano', nome:'Mercati di Traiano', etichetta:'Mercati di Traiano', x:3.1998,z:-31.3797, ry:.672, come:'fori', zone:[], fa:function(B){
    var arco=function(r,a,n){ return RM.ellisse(r,r,n||18,-a,a); }, f=arco(2.95,PI/2), t=arco(3.3,PI/2), o=arco(3.7,PI/2), cor=arco(2.9,PI/2), v=arco(3.7,PI*.36,12), u=arco(4.55,PI*.36,12);
    var IMP=1.022, th=IMP-.35, c0=Math.cos(th), s0=Math.sin(th), q0=quota(3,-8), su=function(lx,lz){ lx+=5.75; return Math.max(0,RM.h(-1.3+lx*c0+lz*s0,-27.8-lx*s0+lz*c0)-q0); };      // quanto sale il terreno rispetto al piano del foro
    B.striscia(f,0,f,1.3,P.mattone,false).striscia(f,1.3,t,1.3,P.selce,false).striscia(t,1.3,t,1.95,P.mattone,false).striscia(t,1.95,o,1.75,P.coppi,false).striscia(o,0,o,1.75,P.mattone,false);
    B.striscia(cor,.62,cor,.7,P.travertino,false).striscia(cor,.7,f,.7,P.travertino,false);                                  // la cornice sopra le botteghe
    vaniVerso(B,f,0,0,.04,.5,.5,true); vaniVerso(B,f,0,0,.78,.4,.42); vaniVerso(B,t,0,0,1.42,.3,.34,true);
    [-1,1].forEach(function(q){ B.scatola(.9,1.75,.75,.45,0,q*3.32,P.mattone).cilindro(.55,1.5,-.25,0,q*3.32,P.mattone,null,12).cupola(.55,-.25,1.5,q*3.32,P.mattone,.36); });      // le due aule di testata, a semicupola
    var hb=Math.max(1.75,su(4.1,0))+1.3;                                                                                      // gli isolati della via Biberatica
    B.striscia(v,1.75,v,hb,P.mattone,false).striscia(v,hb,u,hb-.2,P.coppi,false).striscia(u,0,u,hb-.2,P.mattone,false);
    [0,v.length-1].forEach(function(i){ B.quad([v[i][0],0,v[i][1]],[u[i][0],0,u[i][1]],[u[i][0],hb-.2,u[i][1]],[v[i][0],hb,v[i][1]],P.mattone); });
    vaniVerso(B,v,0,0,hb-.95,.4,.3); vaniVerso(B,v,0,0,hb-.42,.24,.3,true);
    var ya=su(6.2,-3.6), yc=su(4.9,-2.3);
    B.scatola(3.4,ya+2,2.6,6.2,0,-3.6,P.mattone).falde(3.4,.6,2.7,6.2,ya+2,-3.6,P.coppi,0,P.mattone);                       // la Grande Aula
    B.aperture(4.6,-2.3,7.8,-2.3,5,ya+.9,.6,.34).aperture(7.8,-4.9,4.6,-4.9,5,ya+.9,.6,.34);
    B.scatola(1.9,yc+1.5,1.8,4.9,0,-2.3,P.mattone).scatola(2,.12,1.9,4.9,yc+1.5,-2.3,P.coppi);                               // il corpo centrale
 }},
 /* i fori imperiali resi monumenti a sé il 26 novembre 2026: x, z sono il punto che il gruppo dava a inForo, ry quello dei fori imperiali (-0,35 + 1,022) */
 /* 4 dicembre 2026 (giro 2, riserva 563): il foro di Augusto spostato di 6,8 m (x 11,2 → 11,454, z -19,5 → -18,859) perché Marte Ultore stia sul contorno dei resti su OpenStreetMap
    (relazione 13353050, centro 13,25; -20,29; dati in src/roma/grezzi/q28.txt); il portico ora è simmetrico sull'asse del tempio, largo 94,8 m, e il lato sud-est arriva al muro
    del foro di Nerva, spostato anch'esso sul suo contorno. */
 {id:'foroaugusto', nome:'Foro di Augusto e tempio di Marte Ultore', etichetta:'Foro di Augusto', x:11.454,z:-18.859, ry:.672, come:'fori', zone:[], fa:function(B){      // Marte Ultore contro il muro tagliafuoco verso la Suburra, le due esedre ai lati
    portico(B,10.5,9.48,0,0,0,1.2); B.tempio(3.4,4.6,2.3,2.3,0,-PI/2,{fronte:8,lati:8,podio:.7}).scatola(.5,3.3,9.48,5.5,0,0,P.tufo);      // 29 novembre 2026: il lato verso il foro di Nerva arriva al muro di quel foro (prima 11 m di prato in mezzo): il foro di Nerva «occupied the space between the forum Augustum on the north-west and the forum Pacis on the south-east … the walls of the fora already existing were extended so as to form a continuous enclosure» (Platner e Ashby, Forum Nervae)      // «octostyle, and peripteral except at the north-east end, where it joined the forum wall» (Platner e Ashby, Forum Augustum)
    [-1,1].forEach(function(q){ var es=RM.ellisse(2,2,10,q>0?0:PI,q>0?PI:2*PI).map(function(p){ return [p[0]+1.6,p[1]+q*4.75]; }), ce=es.map(function(){ return [1.6,q*4.75]; });
      B.striscia(es,0,es,1.7,P.tufo,false).striscia(es,1.7,ce,2.1,P.coppi,false); });
 }},
 /* 4 dicembre 2026 (giro 2): il foro di Nerva spostato di 3,3 m verso nord-ovest (x 10,7 → 10,495, z -8,9 → -9,158), sull'asse del contorno dei resti (relazione 1899639); la
    lunghezza resta quella della fonte, 120 m: il contorno di OpenStreetMap è lungo 172 m perché a sud-ovest arriva sopra la basilica Emilia. Con lui si spostano i due archi
    (RM.strozzature) e i capi delle strade 4 e 33 (src/roma/genera.mjs). Minerva ora sta a 1,6 m di traverso dal nucleo del podio di OpenStreetMap; lungo l'asse il nucleo
    sta 5 m più in fondo, perché è il solo nucleo, senza pronao. */
 {id:'foronerva', nome:'Foro di Nerva e tempio di Minerva', etichetta:'Foro di Nerva', x:10.495,z:-9.158, ry:.672, come:'fori', zone:[], fa:function(B){      // lo attraversa l'Argileto: «about 120 metres, its width about 40» (Platner e Ashby, Forum Nervae)
    foroNerva(B); B.tempio(      /* archi del lato sud-ovest a z ±1,15 (29 novembre 2026; prima ±0,7) */1.8,2.4,1.5,5.9,0,-PI/2,{fronte:6,podio:.45});
    B.cilindro(.62,1.45,7.1,0,0,P.marmo,null,16).cupola(.64,7.1,1.45,0,P.coppi,.5);      // 29 novembre 2026: l'abside del tempio, che «projected beyond the limits of the forum» (Platner e Ashby, Forum Nervae); raggio e altezza sono schema      // le porte (28 novembre 2026): il lato verso il Foro Romano «was pierced by two monumental archways», l'altro capo ne aveva una, «east of the temple», l'arcus Aurae (Platner e Ashby, Forum Nervae). Il posto lungo il muro, la larghezza (6 e 5 m) e l'altezza (9,5 e 9 m) degli archi sono schema; le due strade arrivano nei fornici (src/roma/genera.mjs, RM.strozzature)                                                 // Minerva: «hexastyle prostyle»; «in the centre of the north-east end», «its apse projected beyond the limits of the forum» (Platner e Ashby, Forum Nervae): dal 27 novembre 2026 il centro sta a 59 m dal centro del foro (prima 46), presso il centro del tempio su OpenStreetMap (way 140264246, 65 m), e il retro esce dal muro di fondo. L'Argileto non lo attraversa più: il foro era il passaggio (src/roma/genera.mjs)
 }},
 /* 4 dicembre 2026 (giro 2, riserva 564): Venere Genitrice stava 12,9 m troppo verso la piazza rispetto al contorno dei resti (relazione 1809171, centro -3,79; -18,44). Ora il
    tempio è 12,6 m più a nord-ovest e il portico si allunga di 2 m da quella parte, fino al foro di Traiano (il lato sud-est, verso la Curia, resta dov'era); tutto il foro
    3 m verso nord-est. */
 {id:'forocesare', nome:'Foro di Cesare e tempio di Venere Genitrice', etichetta:'Foro di Cesare', x:.235,z:-13.387, ry:.672, come:'fori', zone:[], fa:function(B){      // «rectangular, about 115 metres long and 30 wide, surrounded by a colonnade and wall» (Platner e Ashby, Forum Iulium); Venere Genitrice a nord-ovest
    portico(B,7,16.08,0,0,-.56,1.1); B.tempio(2.6,3.6,1.7,0,-6.46,0,{fronte:8});      // 5 dicembre 2026 (giro 2 bis, riserva 584): il muro di fondo sta 3,4 m dietro il tempio (prima il retro del tempio sporgeva 5 m dal muro); nei resti il recinto arriva 10-14 m dietro il tempio, ma lì c'è l'angolo del foro di Traiano del modello
 }},
 {id:'forotraiano', nome:'Foro di Traiano e basilica Ulpia', etichetta:'Foro di Traiano', x:-1.3,z:-27.8, ry:.672, come:'fori', zone:[], fa:function(B){      // la piazza «116 metres wide and 95 long» con le esedre, la basilica Ulpia, le biblioteche, il tempio del Divo Traiano (Platner e Ashby, Forum Traiani)
    piazzaTraiano(B);      // 6 dicembre 2026 (giro delle basiliche civili): portici solo su tre lati e muro coi tre archi a sud-est, come nella fonte (prima portico(B,11.5,8,0,0,-.5,1.3), col muro davanti alla basilica)      // 5 dicembre 2026 (giro 2 bis, riserva 584): il lato verso il foro di Augusto 10 m più a nord-ovest (prima 90 m di piazza, ora 80): nel contorno dei resti (OpenStreetMap, relazione 1754380) il lato sud-ovest della piazza finisce lì, e così l'angolo non entra più nel foro di Cesare, che ha il muro di fondo dietro il tempio
    B.scatola(.62,.34,.34,0,.1,0,P.marmo).scatola(.56,.2,.18,0,.72,0,P.statua).scatola(.12,.26,.13,.3,.86,0,P.statua).scatola(.12,.3,.13,-.02,.92,0,P.statua);      // la statua equestre di Traiano, al centro della piazza
    [[-.2,-.06],[-.2,.06],[.2,-.06],[.2,.06]].forEach(function(p){ B.scatola(.05,.28,.05,p[0],.44,p[1],P.statua); });
    [-1,1].forEach(function(q){ var es=RM.ellisse(2.3,2.3,10,q>0?-PI/2:PI/2,q>0?PI/2:3*PI/2).map(function(p){ return [p[0]+q*5.75,p[1]]; }), ce=es.map(function(){ return [q*5.75,0]; });
      B.striscia(es,0,es,1.7,P.marmo,false).striscia(es,1.7,ce,2.1,P.coppi,false); });        // le due grandi esedre ai lati della piazza
    basilicaUlpia(B);                                                                         // basilica Ulpia, con le absidi alle due testate (6 dicembre 2026: rifatta, più sopra; prima lunga 170 m senza le absidi e con due cilindri pieni)
    [-1,1].forEach(function(q){ B.scatola(2,1.8,1.8,q*2.2,0,-11.3,P.marmo).falde(2.1,.45,1.95,q*2.2,1.8,-11.3,P.coppi,0,P.marmo); });      // le biblioteche (28 novembre 2026): «On either side of the column and abutting against the north-east wall of the basilica were the two buildings of the library», attorno a «a small rectangular court, 24 metres wide and 16 deep» (Platner e Ashby, Forum Traiani). Qui due aule fra la basilica e il tempio, a 24 m l'una dall'altra, profonde 18 m; la larghezza (20 m), l'altezza (18 m), il tetto a due falde col frontone verso la colonna sono schema, detto nella scheda
    var yFo=perId.fori&&perId.fori.g?perId.fori.g.position.y:null;      // giro A (5 dicembre 2026): il suolo davanti alla scala del tempio (piede a x -13,79, z -43,51) sta fino a 75 cm sopra la base del gruppo dei Fori: la gradinata parte da lì
    B.tempio(3.8,5.4,2.4,0,-16.4,PI,{fronte:8,lati:9,podio:.7,piede:yFo==null?0:Math.max(0,Math.min(.2,RM.hSuolo(-13.79,-43.51)-yFo+.01))});                              // tempio del Divo Traiano
 }},
 {id:'pace', nome:'Tempio della Pace', x:16.9,z:-2.6, ry:.672, come:'fori', zone:[], fa:function(B){      // una piazza a giardino di circa 110 x 105 m (Fogagnolo e Rossi 2010); con le aule di fondo il complesso arriva a 125 m
    portico(B,11,11.14,0,0,-1.22,1.2,P.prato);      // 4 dicembre 2026 (giro 2): 3,3 m più lungo verso il foro di Nerva, spostato di tanto verso nord-ovest      // 29 novembre 2026: il muro verso il foro di Nerva arriva a quello del foro (prima 5 m di prato in mezzo; Platner e Ashby, Forum Nervae, frase accanto al foro di Augusto)
    B.scatola(3.6,1.7,1.8,3.7,0,5.25,P.mattone).scatola(3.7,.12,1.9,3.7,1.7,5.25,P.coppi);                                         // le aule sul lato di fondo (sud-est); quella all'angolo sud è Santi Cosma e Damiano
    B.tempio(3.2,2.4,2.1,0,5.15,PI,{fronte:6,podio:.2});                                                                          // il tempio: un'aula dietro il portico, da cui sporge solo il pronao a sei colonne
    [-1,1].forEach(function(q){ for(var k=0;k<3;k++) B.scatola(.42,.14,6,q*(1.3+k*1.15),.1,-1.3,P.mattone).scatola(.3,.04,5.86,q*(1.3+k*1.15),.24,-1.3,P.acqua); });      // le sei lunghe vasche fra le aiuole
    B.scatola(.5,.3,.5,0,.1,2.3,P.marmo);                                                                                        // l'altare davanti al tempio
 }},
 /* Il Marforio (26 novembre 2026; l'utente: «Non abbiamo proprio idea di dove fosse il Marforio?»). Statua colossale di marmo di un dio sdraiato, barbuto, col mantello: 6,10 x 2,42 m
    (Musei Capitolini); la conchiglia è del restauro del 1594 e non c'è. Dove stava: l'Itinerario di Einsiedeln (cod. 326, ff. 79v e 82v, letti sul codice) nomina «Tiberis» fra il foro
    di Traiano e Sant'Adriano, dove si passa «per arcum Severi», in due percorsi; che sia il Marforio lo dicono gli studiosi (Encyclopaedia Romana, voce Umbilicus; Nichols 1889), non il
    codice. I Mirabilia (dopo il 1143, Nichols 1889): «Ante privatam Mamertini, templum Martis, ubi nunc iacet simulacrum eius»; la Sovrintendenza: presso San Pietro in Carcere, di
    fronte ai Santi Luca e Martina, fino al 1588. Qui: sdraiato a terra davanti al Carcere (nel modello a x -5,92, z -7,14, gruppo campidoglio), dal lato del Foro, fuori dalla strada
    (1,4 unità dall'asse della più vicina). Il punto esatto e l'orientamento sono una scelta; posa e forme a superfici lisce (pelle) sono indicative. Lunghezza lungo z locale.
    Rifatto la sera del 26 novembre 2026 (l'utente: era «una specie di mummia»). Posa presa da due fotografie della statua vera su Wikimedia Commons, guardate quel giorno («0 Marforio
    - Cortile del Palazzo Nuovo - Musei Capitolini (MC0001).jpg» e «Marforio Musei Capitolini cortile Roma.jpg»): sdraiato sul fianco sinistro, il busto sollevato e piegato di lato,
    il gomito sinistro appoggiato a un sostegno coperto dal mantello e la mano che pende in avanti; il torso nudo e muscoloso guarda chi passa; la testa dritta, con la barba lunga e
    divisa in ciocche e i capelli lunghi e mossi che scendono sulle spalle; il mantello avvolto ai fianchi copre le gambe, distese, con la destra piegata e il ginocchio alzato; il
    piede sinistro nudo sporge in fondo. Nella statua di oggi la destra tiene la conchiglia del restauro del 1594: qui la conchiglia non c'è e la mano poggia sul ginocchio (scelta
    nostra). Misure: lunga 6,10 m, alta 2,42 col suo basamento di roccia (Musei Capitolini). Le misure qui sotto sono in metri (m() le porta in unità).
    Terzo giro, 27 novembre 2026 (nuovoMarforio): rifatto confrontando una cattura dallo stesso lato della prima fotografia. Il corpo è massiccio e quasi sdraiato (il bacino
    giace sul fianco, solo il petto si raddrizza), la testa è grande, chioma e barba sono folte, il mantello copre il grembo e le due gambe e sale dietro la schiena fino alla
    spalla sinistra, la mano sinistra pende oltre il masso, la mano destra è chiusa sul ginocchio alzato (senza la conchiglia del 1594, scelta nostra); il masso ha le bozze sui fianchi. Circa 9.900 triangoli. */
 {id:'marforio', nome:'Marforio (statua di un dio fluviale)', etichetta:'Marforio', x:-5.3,z:-5.9, ry:.9, come:'fori', zone:[], fa:function(B){
    var M=P.marmo, FR=[1,0,0], DI=[-1,0,0], k, B0=B;
    B=Object.create(B0); B.geo=function(g,c){      // tutto di marmo, ma col tipo delle statue (P.statua: niente conci, crepe né crolli, che sulla pietra liscia disegnavano filari di muro)
      if(!g.attributes.color){ var n=g.attributes.position.count, a=new Float32Array(n*3); for(var i=0;i<n;i++){ a[i*3]=M.r; a[i*3+1]=M.g; a[i*3+2]=M.b; } g.setAttribute('color',new THREE.BufferAttribute(a,3)); }
      return B0.geo.call(this,g,P.statua); };
    function m(l){ return l.map(function(q){ return [q[0]*.1,q[1]*.1,q[2]*.1,q[3]*.1,(q[4]==null?q[3]:q[4])*.1]; }); }      // anelli in metri: [x, y, z, raggio in x, raggio nell'altro verso]
    function pz(r,x,y,z,sx,sy,sz,lati){ return palla(B,r*.1,x*.1,y*.1,z*.1,M,sx,sy,sz,lati||6); }
    function dito(l,r){ for(var q=0;q<l.length-1;q++) arto(B,[l[q][0]*.1,l[q][1]*.1,l[q][2]*.1],[l[q+1][0]*.1,l[q+1][1]*.1,l[q+1][2]*.1],r*.1*(1-.15*q),r*.1*(1-.15*(q+1)),M,5,false); }
    function pieghe(t0,t1,passo,dir,wa,h){ var o=[]; for(var t=t0;t<=t1;t+=passo) o.push({t:t,wt:passo*.42,dir:dir,wa:wa,h:h}); return o; }      // pieghe di stoffa di traverso (più larghe del passo degli anelli, se no non si vedono)
    function nuovoMarforio(){      // il corpo del terzo giro (27 novembre 2026); misure in metri dalla fotografia di fronte, lunghezza lungo z locale (piedi a +z), il petto verso +x
      function th(l,s){ return m(l.map(function(q){ return [q[0]*1.38-.12, 1.72+(q[1]-1.85)*1.38, -1.85+(q[2]+.82)*1.38, q[3]*s*1.15, (q[4]==null?q[3]:q[4])*s*1.15]; })); }      // la testa del secondo giro, ingrandita e portata al suo posto
      function hp(x,y,z){ return [x*1.38-.12, 1.72+(y-1.85)*1.38, -1.85+(z+.82)*1.38]; }
      /* il torso: il bacino giace sul fianco sinistro (la sua larghezza sta quasi in verticale), il ventre largo e pesante sale piano verso la testa, il petto si raddrizza e
         le spalle stanno quasi in piano; tutto un poco all'indietro, appoggiato al mantello. Primo raggio: profondità; secondo: larghezza da un fianco all'altro */
      pelle(B,m([[.08,.74,-1.45,.38,.36],[.09,.76,-1.1,.44,.42],[.11,.79,-.65,.46,.44],[.12,.82,-.25,.42,.4],[.12,.84,-.02,.36,.34]]),M,16,{sudd:2,patina:2.4});      // il bacino, che giace sul fianco sinistro (quasi tutto sotto il mantello)
      var MT=[{t:1.8,wt:1,dir:FR,wa:.07,h:-.05},{t:1.15,wt:.2,dir:FR,wa:.13,h:-.07},{t:1.2,wt:.9,dir:FR,wa:.75,h:.08},{t:6.6,wt:.35,dir:FR,wa:.12,h:-.06},{t:3,wt:3,dir:DI,wa:.1,h:-.06}];      // linea alba, ombelico, ventre pesante, fossetta del collo, solco della schiena
      [-1,1].forEach(function(q){ MT.push(
        {t:3.3,wt:.55,dir:[.84,q*.18,q*.5],wa:.5,h:.14},{t:2.8,wt:.2,dir:[.86,q*.15,q*.48],wa:.5,h:-.06},                        // pettorale e il suo margine
        {t:2.3,wt:.16,dir:[.97,0,q*.25],wa:.18,h:.05},{t:1.95,wt:.16,dir:[.97,0,q*.25],wa:.18,h:.055},{t:1.6,wt:.16,dir:[.97,0,q*.25],wa:.18,h:.05},      // addominali
        {t:.4,wt:.4,dir:[.75,q*.3,q*.6],wa:.3,h:-.07},{t:.7,wt:.45,dir:[.55,q*.4,q*.75],wa:.35,h:.07},                            // solco dell'inguine e cresta del fianco
        {t:4.2,wt:.5,dir:[.2,q*.35,q*.92],wa:.5,h:.15},{t:4,wt:.8,dir:[-.6,q*.25,q*.7],wa:.5,h:.07}); });                       // deltoidi, scapole
      [2,2.35,2.7].forEach(function(t){ MT.push({t:t,wt:.12,dir:[.45,.2,.87],wa:.3,h:.05}); });                                 // le costole del fianco destro, tese
      pelle(B,m([[.12,.5,-1.35,.4,.5],[.1,.74,-1.52,.55,.76],[.05,.97,-1.7,.56,.84],[-.02,1.17,-1.8,.52,.86],[-.08,1.32,-1.82,.47,.82],[-.1,1.43,-1.83,.38,.66],
        [-.1,1.52,-1.84,.28,.44],[-.09,1.62,-1.85,.22,.26],[-.07,1.72,-1.86,.2,.2],[-.06,1.8,-1.86,.19,.19]]),M,24,{sudd:2,muscoli:MT,forza:2.3,patina:3.4});      // il ventre e il petto: il ventre sale di traverso, il petto si raddrizza
      /* la testa, grande: il volto verso +x, appena girato e alzato */
      var MF=[{t:4.55,wt:.3,dir:FR,wa:.7,h:.07}];
      [-1,1].forEach(function(q){ MF.push({t:4.15,wt:.25,dir:[.93,0,q*.36],wa:.2,h:-.11},{t:3.4,wt:.35,dir:[.75,0,q*.65],wa:.3,h:.06}); });      // arcata delle sopracciglia, orbite e zigomi
      pelle(B,th([[.12,1.85,-.82,.06],[.12,1.89,-.82,.21,.18],[.11,1.97,-.82,.27,.21],[.1,2.08,-.82,.29,.225],[.09,2.18,-.82,.3,.23],[.08,2.27,-.82,.28,.225],[.07,2.35,-.82,.2,.17],[.07,2.39,-.82,.05]],1.2),M,16,{sudd:2,muscoli:MF,forza:1.2,patina:2});
      pelle(B,th([[.34,2.19,-.82,.03,.025],[.37,2.13,-.82,.035,.03],[.41,2.07,-.82,.045,.042],[.39,2.035,-.82,.035,.03]],1.2),M,8,{sudd:2});      // il naso
      [-1,1].forEach(function(q){ var a=hp(.31,2.155,-.82+q*.09), b=hp(.36,2.005,-.82+q*.06); pz(.038,a[0],a[1],a[2],1,.8,1.1); pz(.07,b[0],b[1],b[2],.6,.45,1.5); });      // gli occhi, i baffi folti
      /* la barba: piena, ricciuta, divisa in grosse ciocche, scende sul petto */
      var MB=[], k2; for(k2=-4;k2<=4;k2++){ var ab=k2*.36; MB.push({t:2.3,wt:2.2,dir:[Math.cos(ab),0,Math.sin(ab)],wa:.22,h:-.35}); }
      [1.2,2.4,3.4].forEach(function(t){ MB.push({t:t,wt:.25,dir:FR,wa:.9,h:.1}); });
      pelle(B,th([[.3,1.5,-.82,.07,.09],[.3,1.62,-.82,.15,.2],[.27,1.77,-.82,.2,.26],[.23,1.9,-.82,.21,.28],[.19,1.99,-.82,.17,.27],[.13,2.0,-.82,.08,.2]],1.2),M,22,{sudd:2,muscoli:MB,patina:3.4});
      [[.36,1.6,-.92],[.38,1.6,-.72],[.37,1.72,-1],[.39,1.72,-.82],[.37,1.72,-.64],[.32,1.86,-1.05],[.32,1.86,-.59]].forEach(function(p,i){ var a=hp(p[0],p[1],p[2]); pz(.075+.01*(i%3),a[0],a[1],a[2],.8,1,.9); });      // i riccioli della barba
      /* la chioma: una massa larga e folta dietro e ai lati, fino alle spalle, e riccioli grossi attorno al volto */
      var MC=[]; for(k2=0;k2<10;k2++){ var ac=k2*.63; MC.push({t:2+k2%3*.9,wt:1.6,dir:[Math.cos(ac),0,Math.sin(ac)],wa:.22,h:-.16}); }
      pelle(B,th([[-.02,2.47,-.82,.06],[-.01,2.455,-.82,.18,.19],[0,2.42,-.82,.26,.27],[-.03,2.31,-.82,.31,.32],[-.06,2.15,-.82,.31,.33],[-.1,2,-.82,.26,.33],[-.13,1.84,-.8,.2,.31],[-.14,1.7,-.78,.1,.2]],1.38),M,18,{sudd:2,muscoli:MC,patina:2.8});
      [[.24,2.35,-.97],[.28,2.38,-.82],[.24,2.35,-.67],[.16,2.32,-1.08],[.16,2.32,-.56],[.11,2.2,-1.1],[.11,2.2,-.54],[.11,2.06,-1.09],[.11,2.06,-.55],[.08,1.93,-1.08],[.08,1.93,-.56],[.05,1.8,-1.09],[.05,1.8,-.55],[-.02,2.42,-.95],[-.02,2.42,-.69]].forEach(function(p,i){ var a=hp(p[0],p[1],p[2]); pz(.085+.012*(i*7%5),a[0]+.025*(i*3%3-1),a[1]+.03*(i*5%3-1),a[2]+.02*(i%2?1:-1),1,.8+.05*(i%3),1.1-.05*(i%4)); });      // i riccioli della chioma, di misura e posto un poco diversi l'uno dall'altro
      /* il braccio destro: dalla spalla scende davanti al ventre, il gomito in basso, l'avambraccio sale poggiato sulla coscia alzata; la mano chiusa sul ginocchio (senza la conchiglia del 1594) */
      pelle(B,m([[-.02,1.42,-1.04,.27],[.16,1.3,-.8,.26,.27],[.34,1.16,-.53,.22,.23],[.46,1.1,-.35,.19]]),M,12,{sudd:2,patina:2,muscoli:[{t:1,wt:.5,dir:[.3,.9,.3],wa:.8,h:.15},{t:1.6,wt:.6,dir:[.6,.3,.7],wa:.6,h:.12}]});      // deltoide, bicipite
      pz(.19,.46,1.1,-.35,1,1,1,8);                                                                                                  // il gomito
      pelle(B,m([[.46,1.1,-.35,.22],[.48,1.22,-.05,.23,.22],[.48,1.36,.3,.19,.18],[.48,1.47,.55,.14,.13]]),M,12,{sudd:2,patina:2,muscoli:[{t:1,wt:.6,dir:[.5,.8,0],wa:.7,h:.12}]});
      pelle(B,m([[.48,1.48,.55,.11,.1],[.49,1.55,.7,.14,.1],[.48,1.54,.84,.13,.08]]),M,8,{sudd:2});                                 // la mano, chiusa
      for(k2=0;k2<4;k2++) dito([[.47,1.54,.84],[.47,1.47,.92],[.47,1.38,.9]].map(function(p){ return [p[0]+(k2-1.5)*.06,p[1],p[2]]; }),.032);      // le dita, piegate
      dito([[.38,1.54,.74],[.35,1.52,.86]],.035);                                                                                       // il pollice
      /* il braccio sinistro: la spalla sotto il mantello, il gomito sul sostegno, l'avambraccio viene avanti e la mano pende oltre il masso */
      pelle(B,m([[-.14,1.42,-2.58,.28],[-.18,1.25,-2.64,.27,.28],[-.22,1.08,-2.67,.23],[-.25,.96,-2.68,.2]]),M,12,{sudd:2,patina:2,muscoli:[{t:1,wt:.5,dir:[.3,-.2,-.9],wa:.8,h:.15},{t:1.7,wt:.6,dir:FR,wa:.6,h:.13}]});
      pz(.2,-.25,.96,-2.65,1,1,1,8);
      pelle(B,m([[-.25,.96,-2.65,.2],[.0,.94,-2.66,.21,.2],[.3,.91,-2.64,.17,.16],[.58,.88,-2.6,.13,.12]]),M,12,{sudd:2,patina:2,muscoli:[{t:1,wt:.6,dir:[0,1,0],wa:.7,h:.12}]});
      pelle(B,m([[.58,.88,-2.6,.12,.11],[.72,.8,-2.58,.14,.09],[.8,.67,-2.57,.13,.08]]),M,8,{sudd:2});                              // la mano: il dorso
      for(k2=0;k2<4;k2++) dito([[.8,.67,-2.57],[.85,.56,-2.57],[.86,.43,-2.57]].map(function(p){ return [p[0],p[1],p[2]+(k2-1.5)*.065]; }),.03);      // le dita, che pendono
      dito([[.7,.8,-2.47],[.78,.72,-2.43]],.034);                                                                                       // il pollice
      /* le gambe, coperte dal mantello: la sinistra distesa sul masso, dietro; la destra piegata, col ginocchio alzato; esce nudo solo il piede destro */
      pelle(B,m([[-.15,.78,0,.32],[-.2,.76,.5,.3,.28],[-.25,.71,1.1,.26,.23],[-.27,.67,1.6,.21,.19],[-.28,.64,2.1,.17],[-.28,.62,2.35,.12]]),M,14,{sudd:2,patina:2.4,muscoli:pieghe(.4,4.6,.7,[.5,.8,0],1.1,-.2)});
      pelle(B,m([[.12,.9,-.05,.34],[.22,1.04,.35,.33,.32],[.33,1.24,.72,.29,.28],[.42,1.34,.95,.26]]),M,14,{sudd:2,patina:2.4,muscoli:pieghe(.4,2.8,.45,[.3,1,0],1.1,-.24)});      // la coscia destra
      pz(.27,.42,1.34,.95,1,1,1,10);                                                                                                   // il ginocchio
      pelle(B,m([[.42,1.34,.95,.26],[.43,1.14,1.38,.25,.24],[.38,.88,1.85,.21,.2],[.32,.7,2.25,.16],[.3,.64,2.42,.13]]),M,14,{sudd:2,patina:2.4,muscoli:pieghe(.4,3.4,.55,[1,.3,0],1.2,-.24).concat([{t:3.7,wt:.25,dir:FR,wa:2,h:.15}])});      // la gamba destra, con l'orlo sopra la caviglia
      pelle(B,m([[.3,.62,2.42,.12,.12],[.32,.58,2.6,.14,.15],[.35,.62,2.8,.09,.15],[.37,.72,2.94,.05,.11],[.38,.78,3,.03,.05]]),M,10,{sudd:2});      // il piede destro, nudo, in fuori
      for(k2=0;k2<4;k2++) pz(.035,.38-(k2-1.5)*.05,.78-k2*.025,2.98-k2*.02,1,1,1.2,6);                                              // le dita del piede
      /* il mantello: il grande panneggio sul grembo e sulle gambe, il rotolo che ricade sul masso davanti al ventre, il telo che dietro la schiena sale alla spalla sinistra
         e ridiscende sul sostegno sotto il gomito. Pieghe spesse: solchi profondi di traverso */
      pelle(B,m([[.22,.95,-.55,.12],[.32,1,-.2,.3,.36],[.4,1.02,.4,.35,.44],[.43,1.02,.95,.35,.46],[.41,.82,1.6,.31,.4],[.36,.7,2.1,.24,.32],[.31,.6,2.38,.1,.12]]),M,16,{sudd:2,patina:2,forza:1.3,
        muscoli:pieghe(.6,5.4,.55,[.6,.8,0],1.3,-.26).concat(pieghe(.9,5,.8,[.2,1,0],.9,-.18))});
      pelle(B,m([[.3,1.04,-.32,.1],[.46,.96,-.26,.14,.26],[.58,.8,-.2,.14,.3],[.66,.6,-.15,.13,.3],[.7,.42,-.12,.08,.22]]),M,16,{sudd:2,patina:2,muscoli:[[1,-.5],[1,.5],[2,-.3],[2,.6],[3,0]].map(function(q){ return {t:q[0],wt:.9,dir:[.6,0,q[1]],wa:.25,h:-.18}; })});      // il rotolo che ricade sul masso, con le pieghe dritte
      pelle(B,m([[-.35,.7,-.35,.18],[-.44,.95,-1,.26,.32],[-.42,1.25,-1.6,.27,.34],[-.32,1.5,-2.2,.24,.32],[-.2,1.63,-2.5,.21,.27],[-.05,1.46,-2.74,.19,.26],[.05,1.1,-2.82,.18,.3],[.15,.8,-2.77,.16,.36],[.26,.6,-2.62,.08,.22]]),M,16,{sudd:2,patina:3,
        muscoli:pieghe(.4,7.6,.6,[-1,.3,0],1.4,-.22)});      // dietro la schiena, sulla spalla sinistra, giù sul sostegno
    }
    B.dentro(0,.05,0,0,function(B){      // il piano del Foro del modello sta 5 dm sotto il suolo disegnato qui
      /* 27 novembre 2026, terzo giro (l'utente: «Ma non è ancora un po' diverso da oggi il Marforio?»): rifatto sulla fotografia di fronte. Massiccio, quasi sdraiato sul fianco
         sinistro: il bacino giace di lato, il ventre sale piano verso la testa e solo il petto si raddrizza; testa grande con chioma e barba folte; il mantello in pieghe spesse
         copre il grembo e le due gambe e risale dietro la schiena fino alla spalla sinistra; la mano sinistra pende oltre il sostegno; un masso sbozzato sotto. */
      /* il basamento: un masso irregolare sbozzato, più alto sotto il gomito (il sostegno coperto dal mantello); le bozze sono rigonfiamenti e tagli sparsi */
      var MR=[], kr; for(kr=0;kr<22;kr++){ var ar=kr*2.39996; MR.push({t:.8+(kr*.283)%5.6,wt:.18+(kr%3)*.06,dir:[Math.cos(ar),Math.abs(Math.sin(ar))+.2,0],wa:.3+(kr%4)*.07,h:(kr%2?.2:-.17)}); }
      pelle(B,m([[0,0,-3.05,.45,.12],[-.05,.12,-2.75,.66,.45],[-.05,.22,-2.3,.68,.6],[0,.1,-1.3,.68,.45],[0,.06,.2,.66,.42],[0,.06,1.6,.62,.38],[0,.05,2.7,.55,.3],[0,0,3.08,.4,.1]]),M,18,{sudd:3,patina:3,muscoli:MR});
      for(kr=0;kr<14;kr++){ var zr=-2.9+kr*.44, lato=kr%3===2?-1:1; pz(.2+.07*(kr*5%3),lato*(.5+.06*(kr%2)),.16+.05*(kr*7%3),zr,1.3,.6+.1*(kr%3),1.5,6); }      // le bozze sui fianchi del masso, perché non sembri un cuscino (forma e numero: schema)
      nuovoMarforio();
    });
 }},
 /* Mancanti aggiunti la sera del 26 novembre 2026 (src/design/completezza-monumenti.md, sezione 2; fonti in coda a src/testi/topografia-fonti.md, «Mancanti aggiunti»).
    La Regia: nel recinto di Vesta, fra la via Sacra, il tempio di Vesta e quello del Divo Giulio; posto di Wikidata (Q786489: 41.8919 N, 12.4864 E, con RM.ll x 9,1, z 6,7).
    Platner e Ashby, Regia: dopo il restauro di Calvino (36 a.C.) un pentagono irregolare; la parte principale trapezia, lunga in media 22 m e larga 8, «of solid blocks of white
    marble», tre stanze; fra lei e la via Sacra un cortile lastricato di marmo con un'anticamera coperta a est, dove stava l'ingresso; tutta l'area larga da 12 a 27 m.
    Altezza: nessuna fonte letta; qui 7 m (scelta). Orientamento quello del Foro (-0,35). Il cortile è verso la via Sacra (a -z locale, verso nord). */
 /* Giro 2 (4 dicembre 2026): il centro sta ora su quello del contorno della Regia di OpenStreetMap (relazione 1765429, x 9,38, z 6,86; src/roma/grezzi/osm-q28.json), 3,2 m più a
    sud-est del punto di Wikidata. Prima l'angolo nord-ovest del cortile entrava di circa 1,5 m nella piattaforma del Divo Giulio; ora ne resta fuori di 1,2 m. Nella pianta di Platner
    la Regia sta ancora qualche metro più indietro: il contorno dei resti vale più del disegno ricalcato. La casa del VII-VIII secolo e il piano fermo qui accanto si spostano con lei. */
 {id:'regia', nome:'Regia', x:9.38,z:6.86, ry:-.35, come:'fori', zone:[], fa:function(B){
    B.scatola(2.2,.7,.8,0,0,.5,P.marmo).falde(2.2,.25,.86,0,.7,.5,P.coppi,0,P.marmo);                                        // la parte principale, di marmo bianco
    B.vano(0,0,.09,1,0,.22,.4,true);                                                                                        // la porta, verso il cortile
    B.scatola(2.2,.05,1.2,0,0,-.5,P.marmo);                                                                                    // il cortile lastricato
    B.scatola(.05,.3,1.2,-1.08,0,-.5,P.marmo).scatola(1.5,.3,.05,-.35,0,-1.08,P.marmo);                                        // il recinto basso del cortile (altezza: scelta)
    B.scatola(.7,.5,.6,.75,0,-.75,P.marmo).falde(.7,.18,.66,.75,.5,-.75,P.coppi,0,P.marmo);                                   // l'anticamera coperta a est, con l'ingresso
    B.cilindro(.13,.08,-.4,.05,-.45,P.tufo,null,10);                                                                           // la base rotonda di tufo presso la cisterna
 }},
 /* La casa privata nella Regia, «in the seventh or eighth century» (Platner e Ashby, Regia): verso la via Sacra due gradini rozzi di marmo e travertino e sopra una fila di
    colonne di cipollino prese da un edificio antico. Nel modello dal 700 (la data esatta non c'è); il numero delle colonne e l'altezza sono una scelta. */
 {id:'regiacasa', x:9.38,z:6.86, ry:-.35, come:'fori', zone:[], fa:function(B){
    var CIP=RM.col(0xc6ccb8);                                                                                                  // cipollino: marmo bianco verdastro
    B.scatola(2.1,.04,.22,0,0,-1.2,P.travertino).scatola(2.1,.04,.14,0,.04,-1.16,P.marmo);                                     // i due gradini
    B.scalaDritta(0,0,-1.33,0,.08,-1.11,2,1.05);                                                                                // giro A: la scala per il collaudo
    B.colonne(-.95,-1.16,.95,-1.16,6,.42,.028,.08,CIP).scatola(2.05,.06,.1,0,.5,-1.16,P.tronco);                               // le colonne e una trave sopra (la trave è una scelta)
 }},
 /* I templi del Foro Olitorio (San Nicola in Carcere). Posto di Wikidata (Q1241176: 41.8911 N, 12.4800 E; x -43,9, z 15,6), accanto al teatro di Marcello.
    Platner e Ashby, Ianus, aedes: «three temples, standing side by side with the same orientation and facing the forum Holitorium»; il centrale, il più grande, ionico; quello a nord
    ionico, esastilo, periptero tranne che sul retro, colonne di 0,70 m di diametro (Giano, di solito); quello a sud il più piccolo, dorico (Giunone Sospita). Spes, aedes: il centrale
    «about 30 metres long and 10 wide», ionico, anfiprostilo esastilo, una scalinata alta di dodici o tredici gradini, colonne alte 8,70 m. Iuno Sospita: «hexastyle, amphiprostyle and
    peripteral», di travertino. Le misure del tempio di Giano e di quello di Giunone non le dà: qui un poco più piccoli del centrale (scelta), con nove colonne sui fianchi (scelta).
    Il Foro Olitorio sta fra i templi e il Campidoglio: le fronti guardano a nord-est (ry 2,38); l'angolo esatto è una scelta. A +x locale (nord-ovest) Giano, a -x Giunone. */
 {id:'olitorio', nome:'Templi del Foro Olitorio', etichetta:'Templi del Foro Olitorio', x:-43.9,z:15.6, ry:2.38, zone:[[0,.3,[2.2,2.3],.3]], fa:function(B){
    var r=.035;
    B.tempio(.95,2.6,.8,1.35,.15,0,{fronte:6,podio:.3});                                                                      // Giano
    [-1,1].forEach(function(q){ B.colonne(1.35+q*(.475-r),.15+1.3-r,1.35+q*(.475-r),.15-1.3+r,9,.8,r,.3); });                 // i fianchi; sul retro niente colonne
    B.tempio(1,3,.87,0,0,0,{fronte:6,podio:.35}).colonne(-.5+.037,-1.5+.037,.5-.037,-1.5+.037,6,.87,.037,.35);                // Speranza: anfiprostilo, sei colonne anche sul retro
    B.tempio(.85,2.2,.7,-1.3,.35,0,{fronte:6,lati:9,podio:.25});                                                              // Giunone Sospita, dorica
 }},
 /* il tempio della Magna Mater e la Domus Tiberiana (26 novembre 2026, sera) stanno dopo il gruppo palatino, sul cui piano poggiano (come:'palatino') */
 {id:'saturno', nome:'Tempio di Saturno', etichetta:'Saturno', x:-10.31,z:1.39, ry:.95, come:'fori', zone:[], fa:function(B){      // 4 dicembre 2026 (riserva 280): col podio di 40 m e la scala di 7 m davanti il tempio era lungo 47 m e la fronte entrava nel podio di Vespasiano; ora podio di 33 m più la scala, 40 m in tutto («about 40 long»; il contorno di OpenStreetMap, relazione 1849835, è lungo 38,7 m), col retro dov'era (centro 4 m più indietro lungo l'asse)
    B.tempio(2.2,2.8,1.1,0,0,PI/2,{fronte:6,podio:.85});                                                                      // sul suo podio alto: «22.50 metres wide, about 40 long», ionico, sei colonne sulla fronte; «The columns are 11 metres in height» (Platner e Ashby, Saturnus, aedes; 27 novembre 2026: prima erano alte 17 m); podio lungo 40 m come la fonte (prima 45, e il clivo Capitolino ci passava sopra; il contorno di OpenStreetMap, relazione 1849835, è lungo 38,7 m)
 }},
 /* colonna Traiana: piedistallo «5.4 metres high»; base, fusto e capitello «3.70 metres in diameter … measure 100 Roman feet (29.77 metres)» (Platner e Ashby, Forum Traiani).
    Il punto è quello che aveva nel foro di Traiano del gruppo (locale 0, -11,6 nel riquadro del foro, girato di 1,022 sul Foro): x -8,5216, z -36,8779, ry 0,672. */
 {id:'colonnatraiana', nome:'Colonna Traiana', x:-8.5216,z:-36.8779, ry:.672, come:'fori', zone:[], fa:function(B){
    B.scatola(.56,.55,.56,0,0,0,P.marmo).cilindro(.23,.1,0,.55,0,P.marmo,.2,14).coclide(.185,.165,2.73,0,.65,0,23,P.marmo);      // basamento, toro, fusto col fregio a spirale: ventitré giri è il numero corrente, non letto in Platner
    B.scatola(.45,.12,.45,0,3.38,0,P.marmo).cilindro(.11,.1,0,3.5,0,P.marmo,.1,10);                                             // capitello e plinto della statua
 }},
 /* la statua di Trajano in cima, «in gilt bronze, of which we have no representation» (Platner e Ashby): forma indicativa. Quando sia stata tolta non si sa: nel modello va via nel 663
    con gli altri bronzi dei Fori (Costante II, Liber Pontificalis, vita di Vitaliano), scelta già dichiarata nella scheda dei Fori e ripetuta in quella della colonna */
 {id:'colonnatraianastatua', x:-8.5216,z:-36.8779, ry:.672, come:'fori', zone:[], fa:function(B){ uomo(B,0,3.6,0,2.1,P.statua); }},
 /* Posto e orientamento rifatti il 27 novembre 2026, notte, sul resto vero (prima x 11,6, z 3,7, ry -0,35, l'asse del Foro). Il contorno su OpenStreetMap (relazione 1841090, in
    grezzi/osm-foro-geom.json) copre solo la parte davanti, 263 metri quadrati: i suoi lati vanno a 32 e a 122 gradi, quindi l'asse del tempio sta a 122 gradi (ry -0,564; prima a 110).
    La chiesa di San Lorenzo in Miranda, che occupa la cella (Platner e Ashby), ha il centro su OpenStreetMap (relazione 1841086, in grezzi/osm-monumenti.json) esattamente su quell'asse:
    qui il centro della cella del modello sta sul centro della chiesa. Così il piede della scala cade sul bordo davanti del contorno (meno di 1 m di scarto): il contorno sono scala e pronao.
    Il contorno intero della chiesa non è stato scaricato (Overpass non rispondeva: richiesta pronta in grezzi/q20.txt); lunghezza del tempio e misure della scala restano quelle del modello. */
 {id:'antonino', nome:'Tempio di Antonino e Faustina', etichetta:'Antonino e Faustina', x:12.015,z:3.152, ry:-.564, come:'fori', zone:[], fa:function(B){
    B.tempio(2.1,3.4,1.7,0,0,0,{fronte:6});                                                                                     // «hexastyle prostyle», colonne di cipollino «17 metres high» (Platner e Ashby, Antoninus et Faustina, templum)
 }},
 /* Arco di Settimio Severo, rivisto il 27 novembre 2026 sulla voce Arcus Septimii Severi di Platner e Ashby, letta per intero (src/testi/topografia-fonti.md, «Gli archi, uno per uno»):
    «23 metres high, 25 wide and 11.85 deep, the central archway being 12 metres high and 7 wide, and the side archways 7.80 high and 3 wide»; «four fluted columns … 8.78 metres
    high … stand free from the arch on projecting pedestals»; «the lofty attic, 5.60 metres in height». Girato: prima ry -0,35 (quella del gruppo dei Fori), con le facce verso
    sud-sud-ovest; il contorno su OpenStreetMap (way 49824161, rettangolo di 23,3 x 7,7 m) dà il lato lungo a 0,94: le facce guardano il Foro a sud-est e il Campidoglio a nord-ovest,
    come nelle fotografie. Prima l'arco era alto 21 m, i fornici laterali larghi 3,4 m e le colonne interne stavano sul filo del fornice centrale; ora stanno in mezzo ai piloni.
    La quadriga a sei o otto cavalli e i quattro cavalieri in cima, noti dalle monete, non sono disegnati: non si sa quando sparirono. Nessuna strada ci passa sotto («never traversed
    by a road until mediaeval times»): niente strozzatura. */
 {id:'arcoseveroforo', nome:'Arco di Settimio Severo', etichetta:'Arco di Severo', ey:2.8, x:-4.6,z:-3.7, ry:.94, come:'fori', zone:[], fa:function(B){
    /* 5 dicembre 2026 (archi da vicino): le proporzioni fra muro, trabeazione e attico prese dalle due fotografie delle facciate (src/immagini/archi.md), con la luce del fornice
       centrale (7 m) come metro; altezza totale, fornici e colonne restano quelli della fonte. Prima la trabeazione era alta 1,3 m e sotto restavano 4,2 m di muro sopra il
       fornice centrale; nelle foto la trabeazione è alta circa 2,2 m e comincia circa 1,5 m sopra la chiave del fornice, l'attico circa 6,8 m. */
    muroForato(B,2.5,1.37,1.185,[[0,.7,1.2],[-.82,.3,.78],[.82,.3,.78]],P.marmo); B.scatola(2.62,.26,1.3,0,1.37,0,P.marmo).scatola(2.5,.68,1.185,0,1.63,0,P.marmo);      // i fornici, la trabeazione che gira tutt'attorno, l'attico
    [1,-1].forEach(function(q){ var z=q*.71; [-1.11,-.51,.51,1.11].forEach(function(x){ B.scatola(.22,.49,.22,x,0,z,P.marmo).colonne(x,z,x,z,1,.88,.045,.49).scatola(.24,.25,.24,x,1.37,z,P.marmo); B.scatola(.12,1.37,.03,x,0,q*.6,P.marmo); });      // piedistallo con la base (alto 4,9 m, dalla foto), colonna libera (8,78 m, diametro 0,90), il suo tratto di trabeazione; dietro, la lesena
      B.scatola(1.9,.5,.02,0,1.72,q*.6,P.travertino); [-.82,.82].forEach(function(x){ B.scatola(.5,.45,.02,x,.9,q*.6,P.travertino).scatola(.4,.07,.02,x,.82,q*.6,P.travertino); }); });      // l'iscrizione dell'attico, i quattro grandi rilievi sopra i fornici laterali e le fasce strette sotto
 }},
 /* Arco di Tiberio (27 novembre 2026), dalla voce Arcus Tiberii di Platner e Ashby letta per intero (src/testi/topografia-fonti.md, «Gli archi, uno per uno»): eretto nel 16 d.C.;
    «It stood at the north-west corner of the basilica Julia, on the north side of the Sacra Via, which was made narrower at this point by having its curb bent toward the south.
    The arch was single … and was approached by steps from the level of the forum»; fondazioni «9 metres long and 6.3 wide». Nessun contorno su OpenStreetMap: il punto sta a nord
    dell'angolo nord-ovest della basilica Giulia (9 m a nord del suo fianco nel modello, 7 a nord e 9 a est dell'angolo del contorno di OpenStreetMap), fra i Rostri e Saturno, fuori
    dalle strade del modello (la via Sacra lungo la basilica non c'è). Schema, detto in scheda: quale lato è la fronte (qui verso la piazza, il passaggio sull'asse del Foro), altezza
    (10 m), luce del fornice (4 m), lo zoccolo alto 1,5 m e i tre gradini dal lato della piazza. Né statue né iscrizione: la fonte non ne dà (i frammenti attribuiti non sono suoi).
    Quando sparì non si sa: in piedi fino all'852. Niente strozzatura: nessuna strada del modello ci passa. */
 {id:'arcotiberio', nome:'Arco di Tiberio', etichetta:'Arco di Tiberio', ey:1.5, x:-7,z:1, ry:1.221, come:'fori', zone:[], fa:function(B){
    B.scatola(.9,.15,.63,0,0,0,P.travertino);                                                                                    // lo zoccolo sulle fondazioni di 9 x 6,3 m
    B.gradinata(.3,.15,.315,.585,P.travertino);                                                                                 // i gradini dal piano del Foro (lato +z, verso la piazza); giro A (5 dicembre 2026): otto gradini di 19 cm al posto di tre di 50
    B.dentro(0,.15,0,0,function(B){ muroForato(B,.9,.66,.63,[[0,.4,.55]],P.marmo); B.scatola(.96,.06,.67,0,.66,0,P.marmo).scatola(.9,.2,.63,0,.72,0,P.marmo); });      // il fornice, la cornice, l'attico
 }},
 /* Arco di Augusto (29 novembre 2026; l'utente: «Ok fai questo dell'arco»). Platner e Ashby, Arcus Augusti, letta per intero: «The foundations of one of these arches exist between the
    temple of Julius and that of Castor, being laid on the short axis of the former temple and close to it»; «The middle piers were 2.95 metres wide, and those of the sides 1.35»;
    «The depth of the middle piers is also greater than that of the side piers»; «The width of the central archway was 4.05 metres and that of those at the side arches 2.55, the
    breadth of the whole structure being 17.75 metres»; le monete: «a triple arch, surmounted with a quadriga in the centre and barbarians on the sides», e in quelle del 19 a.C.
    «the central portion is much higher than the sides». Hülsen 1905: «aveva tre luci», «appoggiato al lato meridionale del tempio di Cesare». Posto: le pile della pianta del Foro di
    Platner collocata sulla scena (pila nord 6,09 6,74, pila sud 5,20 8,13; il centro 5,65 7,44), girate come il Divo Giulio; il passaggio va verso ovest-nord-ovest, lungo il fianco del tempio.
    Fra le due forme delle monete si è scelta quella del 19 a.C., che la voce dice la più naturale per questi resti («iuxta aedem divi Iuli»). Schema, detto in scheda: le altezze (fornice
    di mezzo 8,6 m, fornici laterali 5,5, arco 13 m al centro e 8 ai lati), la profondità (5 m al centro, 4,4 ai lati), attici e cornici, il marmo liscio senza colonne; la quadriga e i barbari
    non si disegnano (non si sa quando sparirono, come per l'arco di Severo); i fornici laterali larghi 2,5 m invece di 2,55, perché i due blocchi non abbiano facce in comune.
    Quando cadde non si sa: in piedi fino all'852. Niente strozzatura: nessuna strada del modello ci passa sotto (la via Sacra del modello corre a nord del Divo Giulio). */
 {id:'arcoaugusto', nome:'Arco di Augusto', etichetta:'Arco di Augusto', x:5.65,z:7.44, ry:-.531, come:'fori', zone:[], fa:function(B){
    var M=P.marmo;
    B.dentro(0,0,0,PI/2,function(B){                                                                                           // qui x corre lungo la fila delle pile, z lungo il passaggio
      muroForato(B,.995,1,.5,[[0,.405,.86]],M);                                                                                // il corpo di mezzo: le due pile di 2,95 m e il fornice di 4,05
      B.scatola(1.035,.05,.54,0,1,0,M).scatola(.995,.25,.5,0,1.05,0,M);                                                        // cornice e attico
      [1,-1].forEach(function(q){ B.dentro(q*.69,0,0,0,function(B){ muroForato(B,.395,.66,.44,[[-q*.0625,.25,.55]],M); });     // i corpi laterali: il fornice e la pila di 1,35 m
        B.scatola(.415,.04,.48,q*.69,.66,0,M).scatola(.395,.1,.44,q*.69,.7,0,M); });                                           // cornice e attico bassi
    });
 }},
 {id:'vesta', nome:'Tempio di Vesta e casa delle Vestali', etichetta:'Vesta', x:7.4,z:9, ry:-.35, come:'fori', zone:[], fa:function(B){
    B.cilindro(.76,.32,0,0,0,P.marmo,null,20).cilindro(.47,1.25,0,.32,0,P.marmo,null,16);                                      // il tempio: rotondo, colonne tutt'attorno, tetto conico con il foro per il fumo; il podio è largo 15 m («a circular foundation … 15.05 metres in diameter», Platner e Ashby, Vesta; 27 novembre 2026: prima 20)
    for(var k=0;k<20;k++){ var a=k*PI/10; B.cilindro(.048,1.25,.65*Math.cos(a),.32,.65*Math.sin(a),P.marmo,.042,7); }        // «peripteral, with twenty columns» (Platner e Ashby, Vesta)
    B.cilindro(.74,.14,0,1.57,0,P.marmo,null,20).cilindro(.74,.42,0,1.71,0,P.bronzo,.12,20);
    var p=LF(10.78,12.35), q=LF(7.4,9);                                                                                            // la casa delle Vestali: il centro del cortile su OpenStreetMap (relazione 13402580; prima 11,2, 13,1, dal gruppo dei Fori)
    B.dentro(p[0]-q[0],0,p[1]-q[1],0,function(B){ portico(B,6.8,3,0,0,0,1); B.scatola(6.8,1.1,.5,0,1.15,-1.5,P.mattone).scatola(.5,1.1,3,-3.4,1.15,0,P.mattone).scatola(.5,1.1,3,3.4,1.15,0,P.mattone); });      // il lungo cortile porticato, a due piani
 }},
 /* 4 dicembre 2026 (giro 2, riserva 322): la basilica Emilia alla misura dei resti. Platner e Ashby, Basilica Aemilia (letta il 4 dicembre): «The main hall was about 90 metres long
    and 27 wide»; fuori dal muro sud-ovest della navata una fila di botteghe (tabernae) e la facciata, il cui arcone «had fifteen arches». Il contorno su OpenStreetMap
    (relazione 1766532) è lungo 99,4 m e largo 27: qui 99,4 x 27 m con quindici arcate per lato (prima 80 x 34 m, nove arcate), centro 6 m più a ovest (x 7,2 → 6,62,
    z -1 → -1,35) perché fra il fianco della Curia e la testata resti l'Argileto, largo 8 m; l'asse resta quello del Foro del modello (il contorno è girato di 12,5 gradi in più:
    girandola, la testata entrerebbe nella via). Botteghe e facciata stanno dentro questa misura (schema). */
 /* 5 dicembre 2026 (giro 2 bis): l'Emilia sul centro e sull'asse del contorno dei resti (OpenStreetMap, relazione 1766532: 99,4 x 27 m, asse a 32,6 gradi da est verso sud),
    12,6 gradi più dell'asse del Foro che aveva prima. Il lato corto verso la Curia nei resti è obliquo; fino al 5 dicembre qui era diritto (vedi sotto). */
 /* 5 dicembre 2026 (giro 2 ter, riserva 602): la pianta è un trapezio come il contorno dei resti (OpenStreetMap, relazione 1766532, riportato sugli assi della basilica):
    il lato corto verso la Curia è obliquo, e all'angolo nord sta 6,6 m più dentro che all'angolo sud. Le quindici arcate restano sul lato lungo verso il Foro; sul lato
    nord, più corto, quattordici. La navata alta resta un rettangolo dentro il trapezio (schema). */
 /* 6 dicembre 2026 (giro delle basiliche civili; fonti e tabella in coda a src/testi/topografia-fonti.md, «Basiliche civili»): davanti all'aula le tabernae di tufo, il portico
    a due piani di quindici arcate con le mezze colonne (Platner e Ashby, Basilica Aemilia; Hülsen II 21 e figure 51, 53, 54), i tre gradini stretti, il ripiano e i quattro gradini
    fino al Foro. L'aula: navata alta con le finestre doppie sopra i tetti delle navate laterali. SCHEMA, detto in scheda: altezze, numero delle tabernae e delle finestre,
    le balaustre e il tetto a una falda del corpo davanti. Sui telefoni archi senza spessore e niente mezze colonne. */
 {id:'emilia', nome:'Basilica Emilia', x:6.49,z:-1.39, ry:-.569, come:'fori', fa:function(B){ var W=EMILIA_NO, AH=1.55, TR=P.travertino, MA=P.marmo, tel=RM.piccolo, NN=tel?4:8, E=EM, T=.12;
    B.scatola(4.97-W,AH,2.7,(4.97+W)/2,0,0,TR); cunEmilia(B,0,AH,TR);                                                                          // l'aula
    B.aperture(4.97,-1.35,W,-1.35,14,.2,.55);                                                                                                  // il lato verso il foro di Nerva (porte: schema)
    var XC0=-4.42, XC1=4.85, ZC=.62, YL=1.85, YC=2.45;                                                                                         // la navata alta
    B.quad([XC0,AH,ZC],[XC1,AH,ZC],[XC1,YC,ZC],[XC0,YC,ZC],TR).quad([XC1,AH,-ZC],[XC0,AH,-ZC],[XC0,YC,-ZC],[XC1,YC,-ZC],TR)
     .quad([XC0,AH,-ZC],[XC0,AH,ZC],[XC0,YC,ZC],[XC0,YC,-ZC],TR).quad([XC1,AH,ZC],[XC1,AH,-ZC],[XC1,YC,-ZC],[XC1,YC,ZC],TR);
    for(var q=0;q<2;q++){ var zz=q?ZC:-ZC, xa0=q?XC0+.25:XC1-.25, xa1=q?XC1-.25:XC0+.25; B.aperture(xa0,zz,xa1,zz,30,1.95,.32,.14,true); }      // le finestre doppie («between the double windows»)
    B.falde(XC1-XC0+.16,.38,2*ZC+.18,(XC0+XC1)/2,YC,0,P.coppi,0,TR);
    B.quad([-4.31,AH,-1.35],[4.97,AH,-1.35],[4.97,YL,-ZC],[-4.52,YL,-ZC],P.coppi).quad([4.97,AH,1.35],[-4.97,AH,1.35],[-4.80,YL,ZC],[4.97,YL,ZC],P.coppi);      // i tetti delle navate laterali
    /* il corpo davanti: tabernae, portico, gradini */
    prisma(B,piantaEm(E.ZA,E.ZT),0,E.Y4,P.tufo);                                                                                              // tabernae e, sopra, lo spazio che dava sull'arcata alta
    B.aperture(xEm(E.ZT)+.3,E.ZT,4.75,E.ZT,13,E.Y0,.5,.24,true).aperture(xEm(E.ZT)+.3,E.ZT,4.75,E.ZT,13,E.Y2+.05,.45,.26);                     // le porte delle tabernae e le aperture di sopra
    prisma(B,piantaEm(E.ZT,E.ZF+.02),0,E.Y0,MA);                                                                                              // il pavimento del portico
    var GR=[[2.78,.085],[2.82,.07],[2.98,.055],[3.03,.041],[3.08,.0275],[3.13,.014]], z0g=E.ZF+.02;                                         // tre gradini stretti, il ripiano, quattro gradini fino al Foro (Platner e Ashby)
    GR.forEach(function(g,i){ var d=.004*(GR.length-i); prisma(B,[[xEm(g[0])+d,g[0]],[4.97-d,g[0]],[4.97-d,z0g],[xEm(z0g)+d,z0g]],0,g[1],MA); });
    var zf=E.ZF, xa=xEm(zf)+.1, xb=4.89;
    [[E.Y0,E.Y1,.68],[E.Y2,E.Y3,.56]].forEach(function(o){ arcataDritta(B,xa,zf,xb,zf,15,o[0],o[1],.45,o[2],T,MA,NN,tel);
      if(!tel){ var pp=[]; for(var i=0;i<=15;i++) pp.push([xa+(xb-xa)*i/15,zf]); mezzeColonne(B,pp,o[0],o[1]-o[0],.045,0,1,MA); } });
    [[E.Y1,E.Y2],[E.Y3,E.Y4]].forEach(function(f){ B.scatola(xb-xa+.22,f[1]-f[0],T+.04,(xa+xb)/2,f[0],zf-T/2,MA); });                           // le trabeazioni
    B.scatola(.17,E.Y4+.03,.17,xa,0,zf-.06,MA).scatola(.17,E.Y4+.03,.17,xb+.01,0,zf-.06,MA);                                                // i pilastri d'angolo
    for(var k=0;k<15;k++){ var xq=xa+(xb-xa)*(k+.5)/15; B.quad([xq-.22,E.Y2,zf-T/2],[xq+.22,E.Y2,zf-T/2],[xq+.22,E.Y2+.1,zf-T/2],[xq-.22,E.Y2+.1,zf-T/2],MA); }      // balaustre del piano di sopra (schema)
    var zs0=E.ZT+.01, zs1=zf-T-.03;                                                                                                          // solaio e terrazza del portico, dentro la trabeazione
    prisma(B,piantaEm(zs0,zs1,4.93),E.Y1,E.Y2,MA); prisma(B,piantaEm(zs0,zs1,4.93),E.Y3,E.Y4,MA);
    B.quad([xEm(E.ZT)-.006,0,E.ZT],[xEm(zf)-.006,0,zf],[xEm(zf)-.006,E.Y4,zf],[xEm(E.ZT)-.006,E.Y4,E.ZT],MA).quad([4.976,0,zf],[4.976,0,E.ZT],[4.976,E.Y4,E.ZT],[4.976,E.Y4,zf],MA);      // le testate del portico (le stanze delle scale), 6 mm fuori dai pavimenti
    B.tri([4.97,AH,-1.35],[4.97,YL,-ZC],[4.97,AH,-ZC],TR).tri([4.97,AH,ZC],[4.97,YL,ZC],[4.97,AH,1.35],TR).tri([-4.31,AH,-1.35],[-4.49,AH,-ZC],[-4.52,YL,-ZC],TR).tri([-4.79,AH,ZC],[-4.97,AH,1.35],[-4.80,YL,ZC],TR);      // i timpani dei tetti laterali
    B.quad([xEm(zf)-.02,E.Y4,zf+.04],[4.99,E.Y4,zf+.04],[4.99,E.Y4+.24,E.ZA],[xEm(E.ZA)-.02,E.Y4+.24,E.ZA],P.coppi)                          // tetto a una falda sul corpo davanti
     .tri([4.99,E.Y4,zf+.04],[4.99,E.Y4,E.ZA],[4.99,E.Y4+.24,E.ZA],MA).tri([xEm(E.ZA)-.02,E.Y4,E.ZA],[xEm(zf)-.02,E.Y4,zf+.04],[xEm(E.ZA)-.02,E.Y4+.24,E.ZA],MA);
 }},
 /* La Basilica Emilia dopo l'incendio, probabilmente del 410 (scheda): il tetto è crollato e non viene rifatto; sul pavimento restano le monete. Qui il pavimento di marmo, i pilastri
    delle arcate rotti ad altezze diverse, i monconi delle colonne della navata, qualche fusto caduto e le travi bruciate. Altezze e numero dei pezzi sono indicativi; il portico di
    facciata che alcuni studiosi vogliono rifatto nel V secolo non si disegna (è discusso). Prima del 23 novembre 2026 era il blocco intero annerito dallo shader («va resa meglio»). */
 {id:'emiliarovina', nome:'Basilica Emilia', x:6.49,z:-1.39, ry:-.569, come:'fori', note:{chiuso:'in rovina dopo l’incendio'}, fa:function(B){      // 4 dicembre 2026 (giro 2): alla misura nuova della basilica, 99,4 x 27 m
    /* 6 dicembre 2026 (giro delle basiliche civili): la rovina come la danno Platner e Ashby (Basilica Aemilia). La navata, senza tetto, abbandonata e usata come cava; il muro di
       mattoni che sostituì il fondo delle tabernae, in piedi fino al terremoto dell'847 (dall'847 la voce è «crollato» e quel muro cade: CROLLI); tabernae e facciata non rifatte,
       quindi muri di tufo rotti e monconi dei pilastri; l'angolo nord-ovest della facciata, con la trabeazione, in piedi (i disegni del Rinascimento); nella parte sud-est una grande
       casa privata, col portico di colonne di granito rosso su alti piedistalli di marmo bianco («may have belonged to its portico»). SCHEMA, detto in scheda: altezze, quante
       colonne della navata restano, forma e anno della casa privata (qui c'è da subito: le fonti non dicono quando fu fatta; i pavimenti delle tabernae sono del VII-IX secolo). */
    var r=RM.casuale(410), i, h, x, TR=P.travertino, MA=P.marmo, TU=P.tufo, CARB=RM.col(0x3a3129), AFR=RM.col(0x6e5a50), E=EM, zf=E.ZF, tel=RM.piccolo;
    B.scatola(4.97-EMILIA_NO,.08,2.7,(4.97+EMILIA_NO)/2,0,0,MA); cunEmilia(B,0,.08,MA);                                       // il pavimento dell'aula, sul trapezio dei resti (giro 2 ter)
    for(i=0;i<14;i++){ x=EMILIA_NO+.33+i*.663; h=.25+.6*r(); if(r()>.2) B.scatola(.36,h,.3,x,0,-1.2,TR); }                    // il muro verso il foro di Nerva, a pezzi
    B.scatola(.3,.5+.5*r(),2.78,-4.494,0,.036,TR,-.2397); B.scatola(.3,.4+.5*r(),2.7,4.82,0,0,TR);                           // i lati corti: quello verso la Curia obliquo
    for(i=0;i<14;i++){ x=-4.2+i*.646; [-.55,.55].forEach(function(z){ if(r()<.6) B.cilindro(.07,.12+.6*r(),x,.08,z,AFR,.065,tel?6:8); }); }      // i monconi delle colonne di africano della navata, le più colpite dal fuoco
    for(i=0;i<4;i++) B.scatola(.85,.12,.12,-3.8+7.6*r(),.08,-.8+1.6*r(),AFR,r()*3.14);                                         // fusti caduti
    for(i=0;i<4;i++) B.scatola(1.4,.1,.1,-3.6+7.2*r(),.1,-.9+1.8*r(),CARB,r()*3.14);                                           // travi del tetto bruciate
    for(i=0;i<6;i++){ var xa=EMILIA_NO-.5+i*(4.97-EMILIA_NO+.5)/6, xb=xa+(4.97-EMILIA_NO+.5)/6-.005; xa=Math.max(xa,-4.93);       // il muro di mattoni al posto del fondo delle tabernae, a cima rotta
      B.scatola(xb-xa,.55+.35*r(),.11,(xa+xb)/2,0,1.3,P.mattone); }
    /* le tabernae: pavimento, tramezzi e fronte di tufo rotti */
    prisma(B,piantaEm(E.ZA+.06,E.ZT),0,.04,MA);
    for(i=0;i<=13;i++){ x=xEm(E.ZT)+.25+i*(4.75-xEm(E.ZT)-.25)/13; if(x>.9) continue; h=.12+.35*r(); B.scatola(.09,h,E.ZT-E.ZA-.12,x,0,(E.ZA+E.ZT)/2+.03,TU); }      // i tramezzi (la parte est è la casa privata)
    for(i=0;i<13;i++){ x=xEm(E.ZT)+.4+i*(4.75-xEm(E.ZT)-.4)/13; if(x>.9) continue; h=.1+.3*r(); B.scatola(.26,h,.1,x,0,E.ZT-.05,TU); }      // il fronte delle tabernae, a pezzi
    /* portico: pavimento, gradini, i monconi dei pilastri; l'angolo nord-ovest in piedi */
    prisma(B,piantaEm(E.ZT,zf+.02),0,E.Y0,MA);
    var GR=[[2.78,.085],[2.82,.07],[2.98,.055],[3.03,.041],[3.08,.0275],[3.13,.014]], z0g=zf+.02;
    GR.forEach(function(g,j){ var d=.004*(GR.length-j); prisma(B,[[xEm(g[0])+d,g[0]],[4.97-d,g[0]],[4.97-d,z0g],[xEm(z0g)+d,z0g]],0,g[1],MA); });
    var xa0=xEm(zf)+.1, xb0=4.89, bay=(xb0-xa0)/15, xn=xa0+2*bay;
    [[E.Y0,E.Y1,.68],[E.Y2,E.Y3,.56]].forEach(function(o){ arcataDritta(B,xa0,zf,xn,zf,2,o[0],o[1],.45,o[2],.12,MA,tel?4:5,tel); });
    if(!tel){ var pp=[[xa0,zf],[xa0+bay,zf],[xn,zf]]; mezzeColonne(B,pp,E.Y0,E.Y1-E.Y0,.045,0,1,MA); mezzeColonne(B,pp,E.Y2,E.Y3-E.Y2,.045,0,1,MA); }
    [[E.Y1,E.Y2],[E.Y3,E.Y4]].forEach(function(f){ B.scatola(xn-xa0+.17,f[1]-f[0],.16,(xa0+xn)/2+.005,f[0],zf-.06,MA); });         // la trabeazione dorica dell'angolo
    B.scatola(.17,E.Y4+.03,.17,xa0,0,zf-.06,MA).scatola(.17,E.Y2+.3*r(),.17,xn+.09,0,zf-.06,MA);                                    // il pilastro d'angolo e quello dove l'arcata si rompe
    prisma(B,piantaEm(E.ZT+.01,zf-.15,xn),E.Y1,E.Y2,MA); prisma(B,piantaEm(E.ZT+.01,zf-.15,xn),E.Y3,E.Y4,MA);                         // solaio e terrazza dei due archi rimasti
    B.quad([xEm(E.ZT)-.006,0,E.ZT],[xEm(zf)-.006,0,zf],[xEm(zf)-.006,E.Y4,zf],[xEm(E.ZT)-.006,E.Y4,E.ZT],MA);                          // la testata nord-ovest
    for(i=3;i<=15;i++){ x=xa0+i*bay; if(x>.95) break; h=.12+.38*r(); B.scatola(.16,E.Y0+h,.14,x,0,zf-.06,MA); }                         // i monconi dei pilastri della facciata (verso est c'è la casa)
    /* la casa privata nella parte sud-est, col portico di granito rosso */
    B.scatola(4.93-1.0,.62,E.ZT-E.ZA-.05,(4.93+1.0)/2,0,(E.ZA+E.ZT)/2+.02,TU).falde(4.93-1.0+.1,.2,E.ZT-E.ZA+.12,(4.93+1.0)/2,.62,(E.ZA+E.ZT)/2+.02,P.coppi,0,TU);
    B.aperture(1.15,E.ZT-.03,4.8,E.ZT-.03,8,.04,.32,.16,true).aperture(1.15,E.ZT-.03,4.8,E.ZT-.03,8,.42,.12,.1,true);
    for(i=0;i<16;i++){ x=-.6+i*.35; if(x>4.85) break; B.scatola(.11,.2,.11,x,E.Y0,2.42,MA); }                                            // gli alti piedistalli di marmo bianco
    B.colonne(-.6,2.42,-.6+15*.35,2.42,16,.48,.045,E.Y0+.2,P.granitoRosso);                                                        // sedici colonne di granito rosso
    B.scatola(15*.35+.12,.06,.12,-.6+7.5*.35,E.Y0+.68,2.42,TR);                                                                     // l'architrave
 }},
 {id:'giove', nome:'Tempio di Giove Capitolino', x:-29,z:0, ry:.5, zone:[[0,0,7.5]], fa:function(B){      // basamento di circa 54 x 62 m, la misura più citata (le stime pubblicate vanno da 50 a 74 m di lato: pianta discussa)
    B.scatola(5.4,.2,6.2,0,0,0,P.tufo).dentro(0,.2,0,0,function(B){ B.tempio(4.5,5.3,2.8,0,0,0,{fronte:6,lati:7,tetto:P.oro,podio:.3,r:.17,senzaScala:true}); });
    B.gradinata(4.5*.37,.5,2.9,3.65,P.travertino);      // giro A (5 dicembre 2026): la scala scende fino a terra (prima partiva dal basamento di tufo e finiva 1,5 m sopra il suolo)      // podio alto in tutto 5 m: «Its height was apparently from 4 to 5 metres» (Platner e Ashby, Aedes Iovis Capitolini)
 }},
 {id:'palatino', nome:'Palazzi del Palatino', x:13,z:47, ry:-.62, altoFisso:5.4, raggioFisso:14.25, zone:[[-7,-1,13],[7,-1,13],[0,6,12]], fa:function(B){
    /* sostruzioni: un solido di 270 x 180 m, alto 15 m. Dal 6 dicembre 2026 (giro «Palatino con le piante») la faccia di sopra ha due buchi dove stanno il cortile basso della
       Domus Augustana e lo stadio, 6,9 m sotto il piano (AUG_BASSO, più sopra): il fondo, i fianchi (senza i tratti che cadono nei buchi) e la faccia di sopra fatta dei pezzi
       convessi che restano togliendo i buchi (buchiAugustana, menoBuco) */
    (function(){ var W=13.5, D=9, y0=-.4, y1=1.1, BU=buchiAugustana(13,47,-.62).concat(buchiLivia(13,47,-.62)), O=[[-W,-D],[W,-D],[W,D],[-W,D]], k, pezzi=[O];
      function su(a,b,c,col){ var ny=(b[2]-a[2])*(c[0]-a[0])-(b[0]-a[0])*(c[2]-a[2]); if(ny>=0) B.tri(a,b,c,col); else B.tri(a,c,b,col); }      // un triangolo con la normale in su
      BU.forEach(function(H){ var n=[]; pezzi.forEach(function(p){ n=n.concat(menoBuco(p,H)); }); pezzi=n; });
      pezzi.forEach(function(p){ for(var i=1;i<p.length-1;i++) su([p[0][0],y1,p[0][1]],[p[i][0],y1,p[i][1]],[p[i+1][0],y1,p[i+1][1]],P.mattone); });
      function fuoriBuchi(a,b){ var tagli=[];      // i tratti del lato da a a b che non cadono in un buco, come intervalli del parametro
        BU.forEach(function(H){ if(areaPol(H)<0) H=H.slice().reverse(); var t0=0, t1=1;
          for(var i=0;i<H.length;i++){ var p=H[i], q=H[(i+1)%H.length], la=(q[0]-p[0])*(a[1]-p[1])-(q[1]-p[1])*(a[0]-p[0]), lb=(q[0]-p[0])*(b[1]-p[1])-(q[1]-p[1])*(b[0]-p[0]);
            if(la<0&&lb<0){ t0=1; t1=0; break; } if(la<0) t0=Math.max(t0,la/(la-lb)); else if(lb<0) t1=Math.min(t1,la/(la-lb)); }
          if(t1>t0) tagli.push([t0,t1]); });
        tagli.sort(function(x,y){ return x[0]-y[0]; }); var r=[], t=0; tagli.forEach(function(q){ if(q[0]>t) r.push([t,q[0]]); t=Math.max(t,q[1]); }); if(t<1) r.push([t,1]); return r; }
      for(k=0;k<4;k++){ var j=(k+1)%4, A=O[j], Bq=O[k];
        fuoriBuchi(A,Bq).forEach(function(q){ var a=[A[0]+(Bq[0]-A[0])*q[0],A[1]+(Bq[1]-A[1])*q[0]], b=[A[0]+(Bq[0]-A[0])*q[1],A[1]+(Bq[1]-A[1])*q[1]];
          B.quad([a[0],y0,a[1]],[b[0],y0,b[1]],[b[0],y1,b[1]],[a[0],y1,a[1]],P.mattone); }); }      // il fianco, con la normale verso fuori
      B.quad([-W,y0,-D],[W,y0,-D],[W,y0,D],[-W,y0,D],P.mattone); })();      // il fondo, con la normale in giù
    /* giro «Palatino» (6 dicembre 2026; la rassegna: «sostruzioni a file di archi regolari e lisci», «buchi quadri neri»): prima due file di 22 vani larghi e bassi, che sembravano
       buchi quadri; ora archi stretti e alti, uno ogni due campate in basso e finestre ad arco più piccole sopra, sui due lati lunghi (misure: schema) */
    [[13.5,-9.01,-13.5,-9.01],[-13.5,9.01,13.5,9.01]].forEach(function(q){ B.aperture(q[0],q[1],q[2],q[3],18,-.33,.68,.38,RM.piccolo).aperture(q[0],q[1],q[2],q[3],26,.45,.36,.2,RM.piccolo); });      // sui telefoni vani quadri (limite di peso)
    /* Domus Flavia, Domus Augustana con lo stadio e tempio di Apollo sono monumenti a sé dal 27 novembre 2026 (id 'domusflavia', 'domusaugustana', 'apollopalatino', qui sotto):
       stesso disegno, stesso posto, stessa quota; il gruppo tiene le sostruzioni e le sue misure (altoFisso, raggioFisso) */
    /* il Settizodio è un monumento a sé dal 26 novembre 2026 (id 'settizodio', qui sotto), spostato all'angolo sud-est del colle */
 }},
 /* Palazzi del Palatino resi monumenti a sé il 27 novembre 2026 (l'utente: «Almeno di questi devono esserci tutti»). x, z: il centro di ogni pezzo nelle coordinate del gruppo 'palatino'
    (x 13, z 47, ry -0,62), portato nella città; dentro, lo stesso disegno di prima spostato di quel centro e alzato di 1,1 come nel gruppo. Fonti in coda a src/testi/topografia-fonti.md,
    «Mancanti aggiunti, secondo gruppo». */
 /* 4 dicembre 2026 (giro 2, il centro dalle fonti; riserva 565): Domus Flavia, Domus Augustana con lo stadio e tempio di Apollo rimessi sui contorni dei resti di OpenStreetMap
    (interfaccia 0.6, relazioni 1857984 Domus Flavia, 1805347 Domus Augustana, 1805355 Stadio Palatino, way 132881964 Tempio di Apollo). Prima stavano tutti girati come il gruppo
    (35,5 gradi) e la Flavia 24 m troppo a ovest; ora asse a 44,5 gradi (quello del contorno della Flavia, -0,777), centro del disegno della Flavia sul centro del contorno
    (10,79; 41,17), lo stadio sul suo contorno spostato di 14 m verso sud-est perché il palazzo della Augustana non entri nella Flavia e ne resti staccato di qualche metro (nel modello la Flavia è larga 90 m e lunga
    177 contro 100 x 152 del contorno), Apollo 5,5 m a nord-ovest del suo podio per lo stesso motivo. Forme di prima. Spostati con loro: il piano fermo 'augustana' di
    FERMI_MONDO (il piede delle arcate di Severo), la scena del 455 (palazzo455 in js/scene-tappe.js). Frasi e tabella in src/testi/topografia-fonti.md, «Giro 2, il centro dalle fonti». */
 {id:'domusflavia', nome:'Domus Flavia', etichetta:'Domus Flavia', x:11.176,z:40.778, ry:-.777, come:'palatino', zone:[], fa:function(B){      // Platner e Ashby, Domus Augustiana: «almost entirely» di Rabirio, finita nel 92; peristilio, Aula Regia, basilica, larario, triclinio
    /* 28 novembre 2026, sulla voce Domus Augustiana di Platner e Ashby riletta (src/testi/topografia-fonti.md, «Il palazzo del Palatino e la sua rovina»): «in the centre was a large
       shallow open water basin» (prima il cortile era un prato; forma e misura della vasca sono schema: la fonte dice che il labirinto ottagonale è ricostruito «from rather insufficient
       indications»); l'Aula Regia «almost square in plan, had a span of about 100 feet» (prima larga 46 m, ora 31); il larario «a good deal smaller»; la facciata a colonne
       verso nord-est, che Adriano dovette reggere «with walls projecting at right angles … in which many of the columns were enclosed»: quattro muri di traverso (numero e
       misure schema). Basilica e larario restano alti 24 m, l'Aula 34: altezze non lette. */
    /* 5 dicembre 2026 (giro 2 bis, riserva 585): la pianta rifatta nelle misure del contorno dei resti (OpenStreetMap, relazione 1857984: 100 x 152 m, asse a 44,5 gradi),
       con le sale nel loro posto sulla pianta degli scavi guardata su Wikimedia Commons («Domus Flavia.png», Cristiano64, CC BY-SA 3.0; la sua scala, 100 m di larghezza,
       torna col contorno: il contorno non comprende il portico davanti). Prima il disegno era 90 x 177 m. Unità di 10 m; x di traverso (verso sud-est), z lungo l'asse
       (verso sud-ovest); 0 è l'origine del monumento, il centro del contorno sta a x 0,09, z 0,56. Il corpo va da z -7,1 (fronte verso nord-est) a z 8,2; il portico
       davanti fino a z -8,4. Altezze e tetti restano uno schema, come prima. */
    B.dentro(0,1.1,0,0,function(B){
      /* il portico basso davanti alle sale («a low portico in front of their outer walls», Platner e Ashby) e i muri di Adriano, di traverso, che chiudono parte delle colonne */
      B.scatola(8.2,.06,1.33,-.71,0,-7.76,P.marmo).colonne(-4.7,-8.32,3.28,-8.32,16,1.0,.07,.06).scatola(8.2,.12,1.4,-.71,1.06,-7.76,P.marmo).falde(8.34,.22,1.56,-.71,1.18,-7.76,P.coppi,0,P.intonaco);      // i tetti sporgono di qualche decina di centimetri dai muri: la gronda non sta alla quota della cima del muro
      [-3.6,-2.56,1.66,2.6].forEach(function(x){ B.scatola(.24,1.0,1.2,x,.06,-7.76,P.mattone); });
      B.scatola(8.2,1.08,1.33,-.71,-1.1,-7.76,P.mattone).aperture(3.38,-8.425,-4.8,-8.425,12,-.9,.5);      // sotto il portico, fino al terreno del modello, le sostruzioni come quelle del colle (qui il piano del palazzo sta 10 m sopra il terreno: è il colle del modello, non il vero)
      /* Palatino quater B (dicembre 2026; fascicolo src/testi/dossier/palatino.md, sezioni 8 e 9): Hülsen 1928, «Access from the Area is not by a magnificent flight of stairs but
         merely by modest steps at the side, while in the central portion a high gallery ran along the entire front». Una scala stretta al capo nord-ovest della fronte, dalla piazza al
         piano del portico, con un pianerottolo accanto al portico (al capo sud-est sta la terrazza della Vigna Barberini); il portico resta la galleria alta di mezzo. Posto, larghezza (6 m) e verso delle scale: schema. Le scale
         poggiano sul terreno del modello (scalaSuolo): il terreno sotto il portico non si tocca (il colle del modello è più basso del vero: riserva 806). */
      (function(){ var Yb=RM.hGrezza(13,47)-.1+1.1, c=Math.cos(-.777), s=Math.sin(-.777);
        function hs(lx,lz){ return RM.hSuolo(11.176+lx*c+lz*s,40.778-lx*s+lz*c)-Yb; }
        [[-5.15,-5.47,-4.81]].forEach(function(q){ var x=q[0], a=q[1], b=Math.max(q[1],q[2]), a0=Math.min(q[1],q[2]), yg=1e9, i, j;      // solo la scala del capo nord-ovest: al capo sud-est, a 11 m dalla fronte, comincia la terrazza della Vigna Barberini (voce vignabarberini), e lì nel vero la fronte la tocca
          for(i=0;i<=3;i++) for(j=0;j<=3;j++) yg=Math.min(yg,hs(a0+(b-a0)*i/3,-8.45+1.35*j/3));
          B.scatola(b-a0,.06-yg+.05,1.35,(a0+b)/2,yg-.05,-7.775,P.mattone).scatola(b-a0,.012,1.35,(a0+b)/2,.06,-7.775,P.travertino);      // il pianerottolo, sul suo riempimento
          scalaSuolo(B,[[x,-10.6],[x,-8.45]],.29,hs,{fino:.06}); }); })();
      /* le tre sale di Stato verso nord-est: la basilica all'angolo nord, l'Aula Regia (quasi quadrata, «a span of about 100 feet»: 30 m dentro i muri), il larario, molto più piccolo */
      sala(B,2.18,2.4,3.94,-3.71,-5.06,4.06,.6,2.3,PI/2);                                                                          // basilica (sala(): dal 790 scoperta, più sopra)
      sala(B,4.13,3.4,4.97,-.44,-4.55,5.09,.8,4.25,PI/2);                                                                          // Aula Regia (dicembre 2026: 6 cm più corta dietro, il fondo toccava quello del portico del peristilio)
      if(!SALE_GIU) [-1,1].forEach(function(s){ B.aperture(-.44+s*2.075,s<0?-6.6:-2.4,-.44+s*2.075,s<0?-2.4:-6.6,3,2.05,.95,.45); });      // giro «Palatino»: tre finestroni ad arco per lato in alto nell'Aula Regia (numero e misura: schema)
      if(ROVINA_PAL){ guscio(B,1.69,2.4,2.61,2.54,0,-5.73,P.intonaco,ROVINA_PAL>1?.4:.6); guscio(B,1.69,1.6,2.24,2.54,0,-3.3,P.intonaco,ROVINA_PAL>1?.35:.55); }      // dall'800 (si veda ROVINA_PAL): larario e stanze dietro senza tetto, le creste a gradini
      else B.scatola(1.69,2.4,2.61,2.54,0,-5.73,P.intonaco).falde(2.73,.5,1.81,2.54,2.4,-5.73,P.coppi,PI/2,P.intonaco)                     // larario
        .scatola(1.69,1.6,2.24,2.54,0,-3.3,P.intonaco).falde(2.36,.35,1.81,2.54,1.6,-3.3,P.coppi,PI/2,P.intonaco);                      // le stanze dietro il larario, con la scala
      if(ROVINA_PAL<2) B.vano(-.44,0,-7.12,-1,0,.75,1.7).vano(-3.71,0,-7.12,-1,0,.5,1.3).vano(2.54,0,-7.12,-1,0,.45,1.2);                               // le porte dal portico
      if(!ROVINA_PAL) B.aperture(1.63,-7.0,-2.5,-7.0,5,2.2,.7,.4).aperture(-4.8,-7.0,-4.8,-3.1,5,1.4,.6,.3);                                          // finestre alte delle sale
      /* il peristilio, al centro, con la vasca larga e bassa («a large shallow open water basin»); ai due lati le ali di stanze (triclinia, la sala ottagonale, l'oecus) */
      portico(B,5.88,6.55,-.34,0,1.28,1.2,P.marmo);
      B.scatola(2.8,.04,3.5,-.31,.1,1.21,P.selce);                                                // il fondo della vasca; l'acqua è una maglia a parte (ACQUA_FLAVIA, più sotto), che si secca nel 537
      /* 5 dicembre 2026 (giro 2 ter, riserva 599): l'isola ottagonale nella vasca e le stanze delle ali, sulla pianta guardata («Domus Flavia.png», Cristiano64, CC BY-SA 3.0:
         «fons cum octangula insula», un labirinto ottagonale di circa 20 m nella vasca di 26 x 33; ala nord-ovest: due triclini, l'aula ottagonale, due triclini; ala sud-est:
         un cortile con la fontana a esedra, due triclini, l'oecus, due triclini, un altro cortile a esedra) e sulla fotografia «Upper Peristyle Octagonal Fountain.jpg»
         (MumblerJamie, CC BY-SA 2.0: anelli ottagonali di muretti di mattone). Platner e Ashby: il labirinto è ricostruito «from rather insufficient indications».
         Prima le ali erano due blocchi pieni col tetto, alti 18 m. Ora stanze di 12 m con il loro tetto, l'aula ottagonale col tetto a padiglione, i cortili aperti; il
         labirinto è reso con quattro gradoni ottagonali di mattone. Altezze, tetti e forma del labirinto sono schema. */
      [[1.05,.1,.09,P.mattone],[.8,.185,.045,P.travertino],[.55,.225,.045,P.mattone],[.25,.265,.055,P.marmo]].forEach(function(q){ B.cilindro(q[0],q[2],-.31,q[1],1.21,q[3],null,8); });      // l'isola ottagonale: gradoni sopra l'acqua (che arriva a 0,17)
      var xa=-4.555, xb=-3.285, xm=-3.92, ZN=[-2.235,-.835,.565,1.765,3.165,4.555];                                                  // l'ala nord-ovest: cinque stanze lungo l'asse
      B.scatola(.12,1.36,6.79,xa+.06,-.16,1.16,P.intonaco).scatola(.12,1.36,6.79,xb-.06,-.16,1.16,P.intonaco);                          // i due muri lunghi (il piede sotto il pavimento, come nell'ala sud-est)
      ZN.forEach(function(z,i){ B.scatola(1.03,1.235,.1,xm,-.04,i===0?z+.05:i===5?z-.05:z,P.intonaco); });                              // i muri fra le stanze (il piede 40 cm sotto il pavimento: fondi alla stessa quota di quelli dei muri lunghi, nel collaudo)
      for(var st=0;st<5;st++){ var za=ZN[st], zb=ZN[st+1];
        if(st===2){ B.cilindro(.6,1.43,xm,-.08,(za+zb)/2,P.intonaco,null,8); if(!ROVINA_PAL) B.cilindro(.62,.3,xm,1.35,(za+zb)/2,P.coppi,.06,8); }                // l'aula ottagonale, più alta, col tetto a padiglione (dall'800 senza: si veda ROVINA_PAL)
        else if(!ROVINA_PAL||(ROVINA_PAL<2&&semePal(xm,za)<.35)) B.falde(1.39,.3,zb-za-.02,xm,1.2,(za+zb)/2,P.coppi,0,P.intonaco); }                                                    // ogni triclinio col suo tetto
      var ya=2.6, yb2=4.55, ym=3.575, ZS=[-2.18,-.88,-.08,1.72,2.52,3.82];                                                       // l'ala sud-est (fino a 4,55: a 4,8 toccava la Domus Augustana del modello)
      B.scatola(.12,1.26,6.0,ya+.06,-.16,.82,P.intonaco).scatola(.12,1.26,6.0,yb2-.06,-.16,.82,P.intonaco);                             // i due muri lunghi (il piede sotto il pavimento: il muro dietro il portico del peristilio ha il fondo a 0)
      [ZS[0]+.05,ZS[5]-.05].forEach(function(z){ B.scatola(1.71,1.14,.1,ym,-.04,z,P.intonaco); });                                      // i muri di testa (il piede sotto il pavimento, come sopra)
      [[ZS[1],ZS[2]],[ZS[3],ZS[4]]].forEach(function(r){ var zc=(r[0]+r[1])/2, d=r[1]-r[0];                                          // le due coppie di triclini, un muro in mezzo
        B.scatola(1.71,1.14,.1,ym,-.04,r[0]+.05,P.intonaco).scatola(1.71,1.14,.1,ym,-.04,r[1]-.05,P.intonaco).scatola(.1,1.18,d-.2,ym,-.08,zc,P.intonaco);
        [-1,1].forEach(function(s){ if(!ROVINA_PAL||(ROVINA_PAL<2&&semePal(ym+s,zc)<.35)) B.falde(.98,.28,d-.02,ym+s*.49,1.1,zc,P.coppi,0,P.intonaco); }); });      // larghe 98 e non 102: sovrapposte di 4 cm erano due falde alla stessa quota
      if(ROVINA_PAL) guscio(B,1.71,1.53,1.8,ym,-.08,.82,P.intonaco,ROVINA_PAL>1?.4:.6); else B.scatola(1.71,1.53,1.8,ym,-.08,.82,P.intonaco).falde(2.07,.4,1.9,ym,1.45,.82,P.coppi,0,P.intonaco);                                   // l'oecus, la sala più alta in mezzo
      [[ZS[0],ZS[1],-1],[ZS[4],ZS[5],1]].forEach(function(r){ var zc=(r[0]+r[1])/2, s=r[2], ex=[];                                    // i due cortili aperti con la fontana a esedra in fondo
        B.scatola(1.71,.18,r[1]-r[0]-.1,ym,-.12,zc,P.marmo);
        for(var e=0;e<=10;e++){ var a=PI*e/10; ex.push([ym+.8*Math.cos(a),zc+s*(.05+.5*Math.sin(a))]); }
        B.striscia(ex,0,ex,.6,P.intonaco,false).striscia(ex.slice().reverse(),0,ex.slice().reverse(),.6,P.intonaco,false);
        B.cilindro(.45,.08,ym,.06,zc+s*.2,P.marmo,null,12); });                                                                    // la vasca davanti all'esedra
      B.aperture(-4.56,-2.0,-4.56,4.3,8,.3,.5,.3).aperture(4.56,3.7,4.56,-2.0,7,.3,.5,.3);                                            // porte e finestre sui fianchi
      /* a sud-ovest il triclinio, la grande sala dei banchetti, con l'abside in fondo e ai fianchi due cortili a portico con il ninfeo ovale (le finestre verso la sala murate) */
      sala(B,3.39,2.6,3.51,-.44,6.31,3.63,.7,3.51,PI/2);                                                                           // il triclinio (dal 790 scoperto)
      B.cilindro(.62,2.0,-.44,0,8.0,P.intonaco,null,12);                                                                             // l'abside, dietro il triclinio
      [[-3.16,-4.19,-2.13,-2.74],[2.45,1.26,3.63,1.99]].forEach(function(q){ var cx=q[0], x0=q[1], x1=q[2], nx=q[3];
        B.scatola(x1-x0,.06,3.82,cx,0,6.46,P.marmo);                                                                                   // il cortile
        B.scatola(.14,1.24,3.82,cx<0?x0+.07:x1-.07,.06,6.46,P.intonaco).scatola(x1-x0,1.24,.14,cx,.06,8.3,P.intonaco).scatola(x1-x0,1.24,.14,cx,.06,4.62,P.intonaco);      // i muri del cortile, sopra il suo lastricato
        B.colonne(nx-.68,5.3,nx-.68,7.4,4,.9,.05,.06).colonne(nx+.68,5.3,nx+.68,7.4,4,.9,.05,.06);                                     // il portico attorno al ninfeo
        [[.45,.9,.04,.1,P.marmo],[.15,.55,.15,.08,P.mattone]].forEach(function(q){ var g=new THREE.CylinderGeometry(1,1,q[3],20); g.scale(q[0],1,q[1]); g.translate(nx,q[2]+q[3]/2,6.36); B.geo(g,q[4]); }); });      // il ninfeo ovale con l'isola ovale in mezzo (5 dicembre 2026: prima tondo; pianta «Domus Flavia.png», misure lette sulla pianta: 9 x 18 m); l'acqua sta in ACQUA_FLAVIA
      /* Palatino quater, seconda metà (dicembre 2026; src/testi/dossier/palatino.md, sezione 2): le biblioteche di Apollo, due aule a sud-ovest del triclinio (Platner e Ashby:
         «if correctly identified with the two apsidal halls to the south-west of the triclinium», rifatte da Domiziano; Hülsen 1928: absidi piatte, un balcone stretto davanti con
         un portico di colonne di cipollino). Posto dalla pianta del pannello del Parco, (3,1-4,1; 48,0-50,7): fuori dal corpo della Flavia, oltre il triclinio, alla fine del muro
         del portico delle Danaidi. Misure, altezze e tetti: schema. Dal 790 senza tetto come le sale grandi (SALE_GIU) */
      [[-.55,.6],[.7,1.85]].forEach(function(q){ var w=q[1]-q[0], xm=(q[0]+q[1])/2;
        B.scatola(w,1.4,1.8,xm,0,11.15,P.intonaco).scatola(w*.55,1.2,.3,xm,0,12.2,P.intonaco);      // l'aula e l'abside piatta in fondo
        B.vano(xm,0,10.245,-1,0,.35,.75,false); if(q[0]<0) B.aperture(q[0]-.005,10.4,q[0]-.005,11.9,3,.75,.45,.25); else B.aperture(q[1]+.005,11.9,q[1]+.005,10.4,3,.75,.45,.25);      // la porta sul balcone; finestre alte sul fianco libero
        if(!SALE_GIU) B.falde(1.88,.35,w+.08,xm,1.4,11.15,P.coppi,PI/2,P.intonaco).falde(w*.55+.06,.18,.36,xm,1.2,12.2,P.coppi,0,P.intonaco); });
      B.scatola(2.4,.06,.3,.65,-.02,10.08,P.marmo).scatola(2.4,.05,.3,.65,.54,10.08,P.marmo);      // il balcone col portico di cipollino
      for(var cb=0;cb<8;cb++) B.cilindro(.025,.5,-.5+2.3*cb/7,.04,9.97,CIPOLLINO,.022,6);
    });
 }},
 /* Domus Augustana, stadio e parte di Settimio Severo, rifatti il 28 novembre 2026 sulla voce Domus Augustiana di Platner e Ashby riletta (src/testi/topografia-fonti.md,
    «Il palazzo del Palatino e la sua rovina»). Prima la Domus Augustana era un blocco pieno ad arcate alto 27 m con due cortili dipinti di scuro sul tetto, lo stadio era lungo
    140 m e largo 44 con due file di colonne (una fuori dal muro) e la parte di Severo non c'era: sul fianco verso il Circo Massimo restava il pendio nudo.
    - Domus Augustana: «a courtyard, surrounded by a colonnade, behind which were rooms of elaborate plan»; «From a curved terrace on the south-west a large arched opening …
      led into a courtyard»; «Three rooms on the north-east side of the peristyle …: the central one has an interesting barrel vault …, while those on each side are octagonal and domed»
      (qui le due cupole; la volta di mezzo non è disegnata); «The slightly curved exedra … towards the Circus Maximus» (la facciata curva di prima, tenuta). Ali di stanze a due
      piani attorno al cortile: altezze e numero delle finestre sono schema.
    - Stadio: «160 metres long and 50 wide, the north-east end of which is straight … and the south-west curved»; «The open space in the centre had a semicircular fountain at each end.
      It was enclosed by arcades» (due ordini: «the second order of the 'Hippodromus'»), rifatte da Severo; «On the south-east side is a huge semicircular exedra with a semi-dome».
      Le arcate sono un muro a fornici con una falda verso il muro di fuori: la loro profondità è schema.
    - Severo: «the superstructure (thermae) was in the main the work of Septimius Severus, who also erected … the huge arched substructions which still tower over the valley of the
      circus Maximus, and which must have once extended a considerable distance further, right to the edge of the circus itself». Qui una piattaforma a sud-est dello stadio,
      alla quota del palazzo, retta da quattro ordini di arcate sui lati verso il Circo e verso il Settizodio (verso il Circo in due gradoni), con sopra i corpi delle terme;
      pianta, misure (74 x 166 m) e numero degli ordini sono schema («of the superstructure … but little is left»). Nel terremoto dell'847 regge: CROLLI, più sotto. La zona (rettangolo) tiene lontane le case dal
      pendio dove ora stanno le arcate, senza toccare il terreno (PENDIO). */
 {id:'domusaugustana', nome:'Domus Augustana e stadio palatino', etichetta:'Domus Augustana', x:17.945,z:52.866, ry:-.777, come:'palatino', zone:[[11.5,6.3,[4,8.6],.3]], fa:function(B){      // Platner e Ashby, Domus Augustiana: il palazzo privato e l'«hippodromus Palatii», riparato da Teodorico e Atalarico (bolli dei mattoni)
    B.dentro(-6,1.1,0,0,function(B){
      function mezzoDisco(cx,y,cz,r,verso,col){ for(var k=0;k<8;k++){ var a0=PI*k/8, a1=PI*(k+1)/8; B.tri([cx,y,cz],[cx+r*Math.cos(a1),y,cz+verso*r*Math.sin(a1)],[cx+r*Math.cos(a0),y,cz+verso*r*Math.sin(a0)],col); } }      // verso: +1 la pancia verso +z, -1 verso -z
      /* Domus Augustana: ali di stanze attorno al cortile col colonnato */
      var bA=-AUG_BASSO, hA=2.2+AUG_BASSO;      // 6 dicembre 2026: il piano basso, 6,9 m sotto il piano del colle (AUG_BASSO, più sopra); le cime restano a 2,2
      /* Palatino quater B (7 dicembre 2026; dossier, sezione 25; riserva 295). Riportata sulla scena la pianta DAI (Wulf-Rheidt 2015, fig. 6), il cortile del modello è il peristilio
         ALTO dell'Augustana, nel piano principale, con la grande vasca; il cortile basso («versenktes Peristyl») sta a sud-ovest, dove su OpenStreetMap c'è la fontana a quattro pelte
         (way 131924007, centro (9,90; 53,41)): qui in (0,71; 5,95) del disegno interno, 27 m di lato (Cossard-Martini, piano 40, da Wataghin Cantino), con le tre sale a monte (301-303)
         e le stanze ai lati. Prima il cortile alto era sceso di 6,9 m e quello basso non c'era. Misure dei pilastri e delle pelte, altezze: schema */
      var CB=AUG_CORTE, cu=(CB[0]+CB[1])/2, cv=(CB[2]+CB[3])/2, lb=CB[1]-CB[0];
      /* Palatino sexies (7 dicembre 2026; dossier, sezione 25; riserve 815, 816). La pianta DAI (Wulf-Rheidt 2015, fig. 6) riportata sulla scena coi tre punti del giro B
         (src/testi/topografia-fonti.md, «Palatino sexies»): il peristilio alto ha il centro in (0,5; -2,85) del disegno interno, 44 m di lato fuori dei portici e la vasca di
         26 x 30 m (prima 60 x 73 m, 33 m più a sud-est); fra lui e il cortile basso circa 50 m di sale; la facciata verso il Circo è DIRITTA (v 9,3, da u -3,6 a 5,3), con due
         esedre a semicerchio e, sull'asse, il grande arco di Platner e Ashby; lo stadio 18 m più a nord-ovest (AUG_STADIO). Le due cupole delle sale ottagonali sono tolte:
         Hülsen (1928) dice che il piano alto si estendeva sopra le tre sale a volta, quindi da fuori non si vedevano (prima mezze sfere sul tetto). Altezze, tetti, numero
         delle finestre, la divisione delle sale e la profondità delle esedre: schema. */
      var PU=.5, PV=-2.85, PL=4.4, PI0=PU-PL/2, PI1=PU+PL/2, PJ0=PV-PL/2, PJ1=PV+PL/2;      // il peristilio alto: u da -1,7 a 2,7, v da -5,05 a -0,65
      function corpo(u0,u1,v0,v1,y0,yt,lungoV,fh,qm){ var w=u1-u0, d=v1-v0, xm=(u0+u1)/2, zm=(v0+v1)/2;      // un corpo di sale col suo tetto a due falde; qm: la cresta più bassa ammessa in rovina, dove la faccia ha finestre alte
        if(ROVINA_PAL&&y0<0&&yt>.5&&(ROVINA_PAL>1||semePal(xm+AUG_POSTO.x,zm)<.67)){ B.scatola(w,-.02-y0,d,xm,y0,zm,P.mattone); guscio(B,w,yt,d,xm,0,zm,P.mattone,Math.max(qm||0,ROVINA_PAL>1?.35:.5)); return; }      // i corpi a due piani sopra le stanze a volta: le volte restano, il piano di sopra è un guscio
        if(ROVINA_PAL&&y0>=0&&(ROVINA_PAL>1||qm||semePal(xm+AUG_POSTO.x,zm)<.67)){ guscio(B,w,yt-y0,d,xm,y0,zm,P.mattone,Math.max(qm||0,ROVINA_PAL>1?.35:.5)); return; }      // dall'800 senza tetto e coi piani di legno caduti (ROVINA_PAL); le stanze a volta del piano basso (y0<0) restano; le facciate con le finestre alte (qm) perdono il tetto ma restano alte (oggi sono in piedi)
        B.scatola(w,yt-y0,d,xm,y0,zm,P.mattone); if(lungoV) B.falde(d+.06,fh||.35,w+.06,xm,yt,zm,P.coppi,PI/2,P.intonaco); else B.falde(w+.06,fh||.35,d+.06,xm,yt,zm,P.coppi,0,P.intonaco); }
      corpo(-2.25,PI1+.066,-6.6,PJ0-.066,0,2.2,false,null,.85);                                              // l'ala nord-est, verso il «Vestibulum» della pianta (finisce dove comincia il muro del portico: i fondi non si sovrappongono)
      corpo(-2.25,PI0-.066,PJ0-.066,PJ1,0,2.0,true,.25);                                                   // l'ala nord-ovest, verso la Domus Flavia (5 m di distacco: il modello della Flavia è più largo del vero)
      corpo(PI1+.066,5.27,-6.6,-2.05,0,2.2,true,null,.85); corpo(PI1+.066,5.27,-1.45,4.6,0,2.05,true);             // l'ala sud-est, verso lo stadio, divisa da un cortiletto
      if(SALE_GIU) sala(B,5.016,2.2,2.25,.258,.475,5.12,.4,2.35,0); else corpo(-2.25,PI1+.066,PJ1,1.6,0,2.2,false);      // le sale fra i due cortili; dal 790 scoperte come le altre sale grandi (SALE_GIU, più sopra)
      corpo(-2.25,2.7,1.6,CB[2],bA,1.8,false,.3);                                                  // e, più basse, quelle sopra le tre sale del cortile basso (301-303), che hanno la volta
      [cu-.85,cu,cu+.85].forEach(function(x,j){ B.vano(x,bA+.1,CB[2]+.02,1,0,j===1?.5:.36,j===1?.55:.45); });      // le porte delle tre sale sul cortile basso
      B.aperture(CB[0]+.1,CB[2],CB[1]-.1,CB[2],4,.3,.45,.3);                                         // e le finestre del piano di sopra
      corpo(-3.1,CB[0],CB[2],CB[3],bA,1.9,true,.3);                                           // a nord-ovest del cortile basso: le sale 336 e 337 (dove la Flavia finisce)
      corpo(CB[1],5.27,4.6,CB[3],bA,2.0,true,.3,.87);                                                  // a sud-est: il blocco che la pianta DAI chiama «Therme?»
      corpo(-3.6,5.27,CB[3],9.3,0,2.2,false,null,.85);                                                 // la fronte verso il Circo: sale lungo la facciata diritta, il piano alto
      B.scatola(8.87,.08-bA,1.32,.835,bA,7.96,P.mattone);                                           // e il piano basso, dietro (la cima 8 cm dentro il piano alto: non alla quota del piano del colle)
      [[-3.6,-2.49],[-1.19,1.69],[2.99,5.27]].forEach(function(q){ B.scatola(q[1]-q[0],.08-bA,.68,(q[0]+q[1])/2,bA,8.96,P.mattone); });      // davanti, fra le due esedre
      [-1.84,2.34].forEach(function(ex){ var R=.65, pr=[], k;      // le due esedre a semicerchio della pianta DAI, al piano basso: muro curvo, mezza cupola, pavimento (profondità e altezza: schema)
        for(k=0;k<=12;k++){ var a=PI*k/12; pr.push([ex+R*Math.cos(a),9.3-R*Math.sin(a)]); }
        B.striscia(pr,bA,pr,bA+.45,P.mattone,false).striscia(pr.slice().reverse(),bA,pr.slice().reverse(),bA+.45,P.mattone,false);
        for(k=0;k<4;k++){ var t0=PI/2*k/4, t1=PI/2*(k+1)/4, r0=Math.cos(t0), r1=Math.cos(t1);
          var a0=pr.map(function(p){ return [ex+(p[0]-ex)*r0,9.3+(p[1]-9.3)*r0]; }), a1=pr.map(function(p){ return [ex+(p[0]-ex)*r1,9.3+(p[1]-9.3)*r1]; });
          B.striscia(a0,bA+.45+R*.75*Math.sin(t0),a1,bA+.45+R*.75*Math.sin(t1),P.intonaco,false).striscia(a0.slice().reverse(),bA+.45+R*.75*Math.sin(t0),a1.slice().reverse(),bA+.45+R*.75*Math.sin(t1),P.intonaco,false); }      // la seconda faccia con l'ordine dei punti rovesciato una volta sola (rovesciando anche i due orli tornava uguale alla prima: facce doppie)
        mezzoDisco(ex,bA+.06,9.3,R,-1,P.selce); B.vano(ex,bA+.07,9.3-R+.03,1,0,.3,.38); });
      B.scatola(8.87,bA+3.2,.3,.835,-3.2,9.15,P.mattone);                                           // sotto la facciata, fino al pendio
      /* le facce verso il cortile basso: porte al piano del cortile, finestre sopra (prima muri ciechi di 29 m) */
      B.aperture(CB[0],CB[3]-.15,CB[0],CB[2]+.45,3,bA+.08,.48,.34).aperture(CB[0],CB[3]-.15,CB[0],CB[2]+.45,3,.3,.45,.3);
      B.aperture(CB[1],CB[2]+.15,CB[1],CB[3]-.15,3,bA+.08,.48,.34).aperture(CB[1],CB[2]+.15,CB[1],CB[3]-.15,3,.3,.45,.3).aperture(CB[1],CB[2]+.15,CB[1],CB[3]-.15,3,1.2,.45,.3);
      B.aperture(CB[1]-.1,CB[3],CB[0]+.1,CB[3],4,.3,.45,.3).aperture(CB[1]-.1,CB[3],CB[0]+.1,CB[3],4,1.2,.45,.3);
      B.vano(.5,bA+.1,CB[3]-.02,-1,0,.65,.85);                                                     // il grande arco dal cortile verso la facciata («a large arched opening», Platner e Ashby)
      /* la facciata verso il Circo (v 9,3): il grande arco sull'asse, le due esedre della pianta DAI, cinque finestre per parte (Lanciani 1897, dal rilievo di Mori del 1775), due file di finestre sopra */
      B.vano(.5,bA+.05,9.31,1,0,.65,.85);
      [-3.25,-2.75,-1.0,-.5,0,1.0,1.5,3.2,3.7,4.2].forEach(function(u){ B.vano(u,bA+.35,9.31,1,0,.22,.35); });
      B.aperture(-3.5,9.3,5.1,9.3,15,.35,.5,.32).aperture(-3.5,9.3,5.1,9.3,15,1.3,.45,.3);
      B.aperture(3.5,-6.6,-2.15,-6.6,10,.3,.6,.4).aperture(3.5,-6.6,-2.15,-6.6,10,1.25,.5,.4);       // la fronte nord-est
      portico(B,PL,PL,PU,0,PV,1.0,P.selce);                                                       // il peristilio alto, nel piano principale
      [[0,-1.5,1.32,.04],[0,1.5,1.32,.04],[-1.28,0,.04,1.46],[1.28,0,.04,1.46]].forEach(function(q){ B.scatola(q[2]*2,.12,q[3]*2,.53+q[0],.1,-2.6+q[1],P.marmo); });      // la sua vasca, 26 x 30 m sulla pianta DAI (prima 26 x 26 nel posto vecchio); l'acqua è in ACQUA_FLAVIA
      B.scatola(lb,.1,CB[3]-CB[2],cu,bA,cv,P.selce);                                              // il cortile basso: il pavimento
      [[CB[0]+.05,CB[2]+.05,CB[1]-.05,CB[2]+.05],[CB[0]+.05,CB[3]-.05,CB[1]-.05,CB[3]-.05],[CB[0]+.05,CB[2]+.3,CB[0]+.05,CB[3]-.3],[CB[1]-.05,CB[2]+.3,CB[1]-.05,CB[3]-.3]].forEach(function(q,j){ if(!RM.piccolo) B.colonne(q[0],q[1],q[2],q[3],j<2?5:4,.55,.045,bA+.1); });      // i pilastri a mezza colonna lungo i muri (numero: schema; la pianta ne ha circa dodici per lato: meno per il peso, collaudo del 7 dicembre)
      [[0,-.98,.98,.06],[0,.98,.98,.06],[-.98,0,.06,.92],[.98,0,.06,.92]].forEach(function(q){ B.scatola(q[2]*2,.12,q[3]*2,cu+q[0],bA+.1,cv+q[1],P.marmo); });      // la vasca della fontana, 19 m di lato
      [[0,-.92,-PI/2],[0,.92,PI/2],[-.92,0,0],[.92,0,PI]].forEach(function(q){ var g=new THREE.CylinderGeometry(.42,.42,.16,RM.piccolo?8:14,1,false,0,PI); g.rotateY(q[2]); g.translate(cu+q[0],bA+.18,cv+q[1]); B.geo(g,P.marmo); });      // le quattro pelte, mezzi dischi di marmo dentro la vasca
      if(!RM.piccolo) [[PI0+.1,PJ0,PI1-.1,PJ0],[PI0,PJ1-.1,PI0,PJ0+.1],[PI1,PJ0+.1,PI1,PJ1-.1]].forEach(function(q){ B.aperture(q[0],q[1],q[2],q[3],6,.1,.5,.3); });      // le porte sul peristilio alto, dietro il portico (numero e misura: schema)
      /* stadio: 160 x 50 m, il capo nord-est diritto, il sud-ovest curvo */
      var xa=5.42, xb=10.42, xc=7.92, zn=-6.6, zs=6.9, sB=bA-.4;      // Palatino sexies (7 dicembre 2026): 18 m più a nord-ovest, sulla pianta DAI riportata (centro 18,25; 55,29); prima xa 7,25, xb 12,25, xc 9,75. 6 dicembre 2026: l'arena nel piano basso (AUG_STADIO, più sopra); i muri di fuori scendono fino a sB, sotto il suolo che c'è attorno
      var qS=ROVINA_PAL>1?.42:.55;      // dall'800 (ROVINA_PAL): le arcate e i muri dello stadio a circa due terzi, a tratti (Deglane 1885: in piedi per circa 20 m sopra il fondo); la cresta più bassa
      if(ROVINA_PAL){ muroRotto(B,xa,zn,xa,zs,.3,sB,1.6-sB,qS+.1,P.mattone); muroRotto(B,xb,zn,xb,zs,.3,sB,1.6-sB,qS+.1,P.mattone); muroRotto(B,xc-2.65,zn,xc+2.65,zn,.3,sB,1.6-sB,qS+.1,P.mattone); }
      else B.scatola(.3,1.6-sB,zs-zn,xa,sB,(zn+zs)/2,P.mattone).scatola(.3,1.6-sB,zs-zn,xb,sB,(zn+zs)/2,P.mattone).scatola(5.3,1.6-sB,.3,xc,sB,zn,P.mattone);      // i muri di fuori
      var cs=RM.ellisse(2.5,2.5,12,0,PI).map(function(p){ return [p[0]+xc,p[1]+zs]; }), cf=RM.ellisse(AUG_STADIO[5],AUG_STADIO[5],12,0,PI).map(function(p){ return [p[0]+xc,p[1]+zs]; });
      /* il capo curvo (Palatino, rovina e facciate): la faccia verso l'arena ha le stesse tre file di vani delle arcate lunghe (Platner e Ashby: lo spazio «was enclosed by arcades»;
         prima era un muro cieco e liscio alto 26 m); dall'800 la cresta a gradini, a tratti, come le arcate. Numero e misura dei vani: schema, come sui lati lunghi */
      var cC=[], rnC=RM.casuale(4177), kc;
      for(kc=0;kc<=12;kc++){ var uC=rnC(); cC.push(ROVINA_PAL?sB+(1.6-sB)*(qS+(1-qS)*uC*uC):1.6); }
      for(kc=0;kc<12;kc++){ var a0=cs[kc], a1=cs[kc+1], f0=cf[kc], f1=cf[kc+1], hc=ROVINA_PAL?Math.min(cC[kc],cC[kc+1])+(Math.max(cC[kc],cC[kc+1])-Math.min(cC[kc],cC[kc+1]))*.5:1.6, hP=kc?(ROVINA_PAL?hcC(kc-1):1.6):hc;
        B.quad([a0[0],sB,a0[1]],[a1[0],sB,a1[1]],[a1[0],hc,a1[1]],[a0[0],hc,a0[1]],P.mattone).quad([f1[0],sB,f1[1]],[f0[0],sB,f0[1]],[f0[0],hc,f0[1]],[f1[0],hc,f1[1]],P.mattone).quad([a0[0],hc,a0[1]],[a1[0],hc,a1[1]],[f1[0],hc,f1[1]],[f0[0],hc,f0[1]],P.mattone);
        if(ROVINA_PAL&&kc&&Math.abs(hP-hc)>.005) B.quad([a0[0],Math.min(hP,hc),a0[1]],[f0[0],Math.min(hP,hc),f0[1]],[f0[0],Math.max(hP,hc),f0[1]],[a0[0],Math.max(hP,hc),a0[1]],P.mattone);      // il gradino fra due tratti
        var mx=(a0[0]+a1[0])/2, mz=(a0[1]+a1[1])/2, dxc=a1[0]-a0[0], dzc=a1[1]-a0[1], lc=Math.hypot(dxc,dzc), rx=mx-xc, rz=mz-zs, rl=Math.hypot(rx,rz);
        (RM.piccolo?[[.12,.75],[.95,.55]]:[[bA+.1,.5],[.12,.75],[.95,.55]]).forEach(function(l){ if(l[0]+l[1]+.06<hc) B.vano(mx-rx/rl*.008,l[0],mz-rz/rl*.008,dxc/lc,dzc/lc,.4,l[1]); }); }      // i vani sulla faccia verso l'arena, sotto la cresta
      function hcC(k){ return Math.min(cC[k],cC[k+1])+(Math.max(cC[k],cC[k+1])-Math.min(cC[k],cC[k+1]))*.5; }
      if(ROVINA_PAL) [0,12].forEach(function(k){ var hk=hcC(k?11:0); B.quad([cs[k][0],sB,cs[k][1]],[cf[k][0],sB,cf[k][1]],[cf[k][0],hk,cf[k][1]],[cs[k][0],hk,cs[k][1]],P.mattone); });      // i capi della sezione, dove il muro è rotto
      if(!RM.piccolo&&!ROVINA_PAL) B.dentro(xc,0,zs,0,function(B){ var cr=RM.ellisse(AUG_STADIO[5],AUG_STADIO[5],12,0,PI).reverse(); B.fornici(cr,bA+.12,.5,.5,1,false).fornici(cr,.25,.62,.5,1,false); });
      if(!RM.piccolo&&ROVINA_PAL) for(kc=0;kc<12;kc++){ var hk=hcC(kc), p0=cf[kc], p1=cf[kc+1], mx2=(p0[0]+p1[0])/2, mz2=(p0[1]+p1[1])/2, rx2=mx2-xc, rz2=mz2-zs, rl2=Math.hypot(rx2,rz2), lf=Math.hypot(p1[0]-p0[0],p1[1]-p0[1]);      // in rovina gli archi di fuori solo sotto la cresta
        [[bA+.12,.5],[.25,.62]].forEach(function(l){ if(l[0]+l[1]+.06<hk) B.vano(mx2+rx2/rl2*.085,l[0],mz2+rz2/rl2*.085,(p1[0]-p0[0])/lf,(p1[1]-p0[1])/lf,lf*.5,l[1]); }); }      // sul fuori del capo curvo, alto ora 27 m, due file di archi (schema: la tavola non dice com'era la fronte verso il Circo)      // il capo curvo: la faccia di dentro, quella di fuori (15 cm più in là, dove finisce il buco nelle sostruzioni) e la cima
      /* Palatino quater (dicembre 2026; src/testi/dossier/palatino.md, sezioni 11 e 24.3). Il giardino: Platner e Ashby, «traces of the edgings of the paths, in white marble … and of a
         gutter in the same material outside the arcades»; Morganti e Tomei (MEFRA 1992): un largo viale ad anello «da cui si diramavano vialetti minori ed aiuole», l'acqua portata
         fino al centro, nessun pavimento, basi di statue al centro e nel portico. Qui: fondo di terra battuta, il viale ad anello lungo le arcate, otto aiuole basse bordate di marmo
         bianco divise da vialetti, la gronda di marmo al piede delle arcate, tre statue sul vialetto di mezzo. Le piante non si conoscono: le aiuole sono un prato basso, senza specie
         (detto in scheda); disegno, numero e misure delle aiuole e delle statue sono schema. Il portico: «The lower arcades of the portico rest on half columns coated with slabs of
         portasanta», e le colonne di cipollino del piano di sopra finirono nelle fondazioni dell'ovale (Lanciani 1897, pp. 172-176): semicolonne rosate in basso, colonne di
         cipollino sopra (solo sul PC), una cornice fra i due ordini. Dal 500 (STADIO_TARDO, più sopra) il giardino è sotto 60-90 cm di macerie (Lanciani) e le colonne di
         cipollino non ci sono più. */
      var yG=STADIO_TARDO?bA+.17:bA+.1, nP=17, dP=(zs-zn-.45)/nP;
      var ltS=B.lt; if(STADIO_TARDO) B.lt=3;      // Palatino quater B: dal 500 il fondo di terra e macerie prende la grana del prato (chiazze larghe, ciuffi; nei secoli dell'abbandono l'erba alta dello shader): prima era un bruno scuro uniforme
      B.scatola(4.4,yG-bA,zs-zn-.15,xc,bA,(zn+.15+zs)/2,STADIO_TARDO?MACERIE_STADIO:P.terra); mezzoDisco(xc,yG,zs,2.2,1,STADIO_TARDO?MACERIE_STADIO:P.terra); B.lt=ltS;      // il fondo, nel piano basso: terra battuta (dal 500 più alto, sulle macerie)
      [[xa+.47,1],[xb-.47,-1]].forEach(function(q){ var x=q[0], f=q[1], k, v;
        for(k=0;k<=nP;k++){ v=zn+.45+dP*k; var gs=new THREE.CylinderGeometry(.045,.045,.63,4,1,true,f>0?0:PI,PI); gs.translate(x+f*.07,bA+.05+.315,v); B.geo(gs,PORTASANTA);      // le semicolonne di portasanta del primo ordine: mezzo fusto aperto sulla faccia dei pilastri
          if(!STADIO_TARDO&&!RM.piccolo) B.cilindro(.035,.8,x+f*.07,.08,v,CIPOLLINO,null,6); }                         // il secondo ordine, colonne di cipollino
        B.scatola(.12,.06,zs-zn-.45,x+f*.1,.02,(zn+zs)/2+.22,P.travertino);                                              // la cornice fra i due ordini
        if(!STADIO_TARDO) B.scatola(.06,.06,zs-zn-.6,x+f*.13,bA+.1,(zn+zs)/2+.22,P.marmo); });                         // la gronda di marmo al piede delle arcate
      if(!STADIO_TARDO){ var nA=4, v0=zn+1.1, v1=zs-.75, la=(v1-v0-.3*(nA-1))/nA;      // quattro aiuole dentro il viale ad anello (39 m da arcata ad arcata, 5 m di viale), divise da tre vialetti di traverso
        for(var ia=0;ia<nA;ia++){ var vm=v0+la/2+ia*(la+.3), wa=1.3;
          [-1,1].forEach(function(sg){ var um=xc+sg*.76;      // Palatino sexies: due aiuole per campo, divise da un vialetto lungo l'asse (prima un'aiuola sola larga 29 m: dall'alto un rettangolo verde); il disegno resta uno schema
          var ltA=B.lt; B.lt=3; B.scatola(wa-.06,.095,la-.06,um,bA+.05,vm,PRATO_TIB); B.lt=ltA;                          // l'aiuola, un prato basso (Palatino quater B: erba d'estate con la grana del prato, non più il verde scuro pieno)
          B.scatola(wa,.14,.03,um,bA+.05,vm-la/2+.015,P.marmo).scatola(wa,.14,.03,um,bA+.05,vm+la/2-.015,P.marmo)
           .scatola(.03,.14,la-.06,um-wa/2+.015,bA+.05,vm,P.marmo).scatola(.03,.14,la-.06,um+wa/2-.015,bA+.05,vm,P.marmo); });      // il bordo di marmo bianco
          if(ia<nA-1){ var vs=vm+la/2+.15; B.scatola(.1,.12,.1,xc,bA+.05,vs,P.marmo).cilindro(.028,.17,xc,bA+.17,vs,P.marmo,.022,6); } } }      // le basi con le statue, in mezzo ai vialetti di traverso
      if(STADIO_TARDO){
        /* L'età di Teodorico e di Atalarico (Platner e Ashby, Domus Augustiana: bolli dei mattoni): «Another porticus was built across the hippodromus from the north end of the exedra,
           and a wall parallel to this porticus, from the south end of the exedra»; nella parte sud «an elliptical enclosure», con l'ingresso solo a sud, «where two pedestals from the
           house of the Vestals were built into the doorway», e «Openings, somewhat over a metre in width … at regular intervals»; «probable … a vivarium». Ovale di 56,6 x 29,6 m dalla
           tavola 23 di Deglane (riportata: centro a 16 m dall'asse dello stadio vero, qui sull'asse dello stadio del modello, che sta 14 m più a sud-est del vero); muri spessi 1 m e
           alti 1 m sopra le macerie (Lanciani); il portico di traverso a pilastri come la fila di Deglane. Dal 500 (scelta: Teodorico è a Roma nel 500); numero delle aperture,
           altezza del portico e del muro sono schema. La chiesa di San Cesario (inizio del IX secolo, Hülsen 1928) non è disegnata: nessuna fonte ne dà la forma (detto in scheda). */
        var VO=5.0, oa=1.48, ob=2.83, NO=96, op=[], sl=[0], lt, kk;
        for(kk=0;kk<=NO;kk++){ var t=PI/2+2*PI*kk/NO; op.push([xc+oa*Math.cos(t),VO+ob*Math.sin(t)]); if(kk) sl.push(sl[kk-1]+Math.hypot(op[kk][0]-op[kk-1][0],op[kk][1]-op[kk-1][1])); }
        lt=sl[NO];
        for(kk=0;kk<NO;kk++){ var sm=(sl[kk]+sl[kk+1])/2, dS=Math.min(sm,lt-sm), sx=sm%(lt/20), dA=Math.min(sx,lt/20-sx);
          if(dS<.17||dA<.06) continue;                                                                                  // l'ingresso a sud (largo 3,4 m) e venti aperture di 1,2-1,5 m
          var p0=op[kk], p1=op[kk+1], ddx=p1[0]-p0[0], ddz=p1[1]-p0[1], ls=Math.hypot(ddx,ddz);
          B.scatola(ls+.02,.13,.1,(p0[0]+p1[0])/2,yG-.03,(p0[1]+p1[1])/2,P.mattone,Math.atan2(-ddz,ddx)); }
        [-1,1].forEach(function(sg){ B.scatola(.07,.13,.07,xc+sg*.2,yG-.02,VO+ob-.02,P.marmo); });                     // i due piedistalli delle Vestali nella porta
        for(kk=0;kk<9;kk++) B.scatola(.07,.33,.07,xa+.7+3.6*kk/8,yG-.02,-1.25,P.mattone);                                 // il portico di traverso, dal capo nord dell'esedra: pilastri
        B.scatola(3.75,.06,.12,xc,yG+.31,-1.25,P.travertino).falde(3.85,.1,.5,xc,yG+.37,-1.25,P.coppi,0,P.intonaco);     // architrave e tetto
        B.scatola(3.9,.23,.08,xc,yG-.03,1.55,P.mattone); }                                                               // il muro di traverso, dal capo sud dell'esedra
      [[xa+.47,1],[xb-.47,-1]].forEach(function(q){ var x=q[0], f=q[1];                              // le arcate, dal piano basso al piano del colle, con la falda verso il muro di fuori
        if(ROVINA_PAL){ var La=zs-zn-.45, crA=muroRotto(B,x,zn+.45,x,zs,.14,bA,1.6-bA,qS,P.mattone,false);      // dall'800 a tratti, senza la falda del portico (si veda qS più sopra)
          (RM.piccolo?[[.12,.75],[.95,.55]]:[[bA+.1,.5],[.12,.75],[.95,.55]]).forEach(function(l){ vaniSotto(B,x+.07,zs,x+.07,zn+.45,17,l[0],l[1],.45,crA,function(t){ return (1-t)*La; }); vaniSotto(B,x-.07,zn+.45,x-.07,zs,17,l[0],l[1],.45,crA); });
          return; }
        B.scatola(.14,1.6-bA,zs-zn-.45,x,bA,(zn+zs)/2+.22,P.mattone).scatola(.48,.08,zs-zn-.45,x-f*.24,1.6,(zn+zs)/2+.22,P.coppi);
        (RM.piccolo?[[.12,.75],[.95,.55]]:[[bA+.1,.5],[.12,.75],[.95,.55]]).forEach(function(l){      // sui telefoni l'ordine basso senza vani (banco da telefono)
 B.aperture(x+.07,zs,x+.07,zn+.45,17,l[0],l[1],.45).aperture(x-.07,zn+.45,x-.07,zs,17,l[0],l[1],.45); }); });
      if(!STADIO_TARDO){ mezzoDisco(xc,bA+.12,zn+.45,.55,1,P.acqua); mezzoDisco(xc,bA+.12,zs-.1,.55,-1,P.acqua); }     // le due fontane a mezzaluna (dal 500 sotto le macerie)
      var ex=[]; for(var k=0;k<=10;k++){ var a=-PI/2+PI*k/10; ex.push([Math.cos(a),Math.sin(a)]); }      // l'esedra sul lato sud-est, con la mezza cupola
      B.striscia(ex.map(function(p){ return [xb+1.4*p[0],.15+1.4*p[1]]; }),0,ex.map(function(p){ return [xb+1.4*p[0],.15+1.4*p[1]]; }),2.4,P.mattone,false);
      for(k=0;k<4;k++){ var t0=PI/2*k/4, t1=PI/2*(k+1)/4, r0=1.4*Math.cos(t0), r1=1.4*Math.cos(t1);
        B.striscia(ex.map(function(p){ return [xb+r0*p[0],.15+r0*p[1]]; }),2.4+.9*Math.sin(t0),ex.map(function(p){ return [xb+r1*p[0],.15+r1*p[1]]; }),2.4+.9*Math.sin(t1),P.intonaco,false); }
      /* la parte di Settimio Severo: piattaforma ad arcate a sud-est, alla quota del palazzo, e sopra le terme */
      var sx0=11.95, sx1=21.2, sz0=-2, sz1=12, sz2=14.6, sy=-7.1, sm=-3.4;      // il corpo alto fino a sz1; davanti, verso il Circo, un ordine più basso (fino a sz2, quota sm): due gradoni
      B.scatola(sx1-13.8,-sy,sz1-sz0,(13.8+sx1)/2,sy,(sz0+sz1)/2,P.mattone).scatola(13.8-sx0,-sy-.05,sz1-sz0,(sx0+13.8)/2,sy,(sz0+sz1)/2,P.mattone).scatola(sx1-sx0,sm-sy,sz2-sz1,(sx0+sx1)/2,sy,(sz1+sz2)/2,P.mattone);      // Palatino sexies: il tratto aggiunto verso l'esedra dello stadio (da 13,8 a 11,95) ha la cima 50 cm sotto il piano del colle, che lo copre (prima: due facce alla stessa quota)
      for(var l=0;l<4;l++){ var yy=sy-sy*(l+.14)/4, hh=-sy/4*.6; B.aperture(sx1+.05,yy>sm?sz1:sz2,sx1+.05,sz0,yy>sm?14:17,yy,hh); }      // il fianco verso il Celio: le file di vani di prima
      /* giro «Palatino» (6 dicembre 2026; la rassegna: «verso il Circo una parete enorme di archi tutti uguali su sei ordini»). Le fotografie delle arcate di Severo dal Circo
         Massimo (Commons: Golik, Lil Herodotus, asw909) mostrano archi alti in basso, archi più piccoli sopra, piloni che sporgono. Qui, davanti ai due gradoni verso il Circo,
         muri di mattone con archi veri (muroForato), ordini di altezza diversa (in cima archi più piccoli), cornici di travertino e piloni ogni due archi; dietro ogni arco la stanza
         in ombra. Numero e misura di archi, ordini e piloni: schema. */
      function fronteSevero(x0,x1,z,yA,yB,pesi,n){ var w=x1-x0, xm=(x0+x1)/2, sp=0, y=yA, k; pesi.forEach(function(p){ sp+=p; });
        pesi.forEach(function(p,l){ var h=(yB-yA)*p/sp, cima=l===pesi.length-1&&pesi.length>2, aw=w/n*(cima?.4:.62), ah=h*(cima?.55:.78), fr=[], i;
          for(i=0;i<n;i++){ var u=-w/2+w/n*(i+.5); fr.push([u,aw,ah]); B.vano(xm+u,y+.03,z+.02,1,0,aw*.8,ah-.08); }
          (function(y,h,l){ B.dentro(xm,y,z+.2,0,function(B){ if(!RM.piccolo) muroForato(B,w,h,.3,fr,P.mattone,0); if(l<pesi.length-1) B.scatola(w+.08,.06,.4,0,h-.03,.05,P.travertino); }); })(y,h,l);      // sui telefoni solo i vani dipinti sul corpo, senza il muro ad archi davanti (limite di peso)
          y+=h; });
        for(k=0;k<=n;k+=2){ var xx=x0+w/n*k; B.scatola(.24,yB-yA-.05,.16,Math.min(x1-.12,Math.max(x0+.12,xx)),yA,z+.43,P.mattone); } }      // i piloni, ogni due archi
      fronteSevero(sx0,sx1,sz2,sy,sm,[1.3,1],6);                                                   // il gradone basso, verso il Circo
      fronteSevero(sx0,sx1,sz1,sm,0,[1.25,1,.75],7);                                               // il corpo alto, dietro
      B.scatola(3.2,1.4,3.6,16.6,0,2.4,P.mattone).falde(3.2,.45,3.6,16.6,1.4,2.4,P.coppi,0,P.intonaco);      // le terme: corpi di forma schematica
      B.cilindro(.9,1.6,15.6,0,8.2,P.mattone,null,16).cupola(.9,15.6,1.6,8.2,P.intonaco,.6);
      B.scatola(2.2,1.2,2.6,18.2,0,10.6,P.mattone).falde(2.2,.4,2.6,18.2,1.2,10.6,P.coppi,PI/2,P.intonaco);
    });
 }},
 {id:'apollopalatino', nome:'Tempio di Apollo Palatino', etichetta:'Apollo Palatino', x:2.747,z:40.722, ry:-.838,      // Palatino quater, dicembre 2026: il centro del podio sull'asse di quello di OpenStreetMap, 5,9 m a nord-ovest, si veda la funzione più sopra; prima x 3,08 e z 40,53
 come:'palatino', zone:[], fa:function(B){      // Platner e Ashby, Apollo Palatinus: «burned down on 18th March, 363 (Amm. XXIII.3.3)»; resta il podio con la scalinata. 4 dicembre 2026, verifica dei templi: asse girato di 12,5 gradi su quello del podio su OpenStreetMap (way 132881964, fronte a sud-ovest come in Platner, «facing south-west»); il posto vero sta 25 m più a est-nord-est, dove nel modello c'era il peristilio della Domus Flavia, che a sua volta stava circa 24 m troppo a ovest; giro 2 (4 dicembre 2026): Flavia rimessa sui resti e tempio 29 m più a nord-nord-est, sul podio di OpenStreetMap (il centro del disegno, scalinata compresa, ne sta a circa 5 m)
    apolloPalatino(B,false);
 }},
 /* Settizodio (203): facciata scenografica a tre ordini di colonne libere, con tre grandi nicchie, verso chi arriva dalla via Appia. Demolito nel 1588-89; forma dai disegni del Cinquecento.
    Fino al 26 novembre 2026 stava in fondo al gruppo 'palatino', sul pianoro, circa 200 m a nord-ovest del suo posto. Ora sta al punto di Wikidata (Q1234446: 41.8856 N, 12.4887 E, con RM.ll
    x 28,18, z 76,68), al piede dell'angolo sud-est del Palatino, dove lo mette Platner e Ashby («at the extreme south-east corner of the Palatine hill», voce Septizonium); il punto di
    en.wikipedia (41.8854, 12.4889) dista circa 25 m. La facciata è la stessa di prima; prima guardava la valle del Circo (orientamento del gruppo, -0,62) e chi arrivava
    dalla via Appia la vedeva di taglio. Ora guarda porta Capena, da dove arriva l'Appia (ry 0,955: la direzione dal Settizodio alla porta), perché la Storia Augusta (Severo 24, riportata
    da Platner e Ashby) dice che doveva colpire chi arrivava dall'Africa: l'angolo esatto nessuna fonte letta lo dà. Prima era interrata di 4 m nel ciglio del colle, ora poggia sul piano
    della valle con tutti e tre gli ordini fuori terra. Altezza: nessuna fonte letta la dà. */
 {id:'settizodio', nome:'Settizodio', x:28.18,z:76.68, ry:.955, zone:[[0,.3,[4.9,.9],.3]], fa:function(B){ settizodioFacciata(B,0); }},      // 6 dicembre 2026: la facciata dalla pianta (settizodioFacciata, più sopra); centro e verso di prima: sulla tavola 35 di Lanciani il centro sta circa 26 m più a est-sud-est e il verso a 0,97 (riserva in src/design/riserve.md)
 /* Il tempio della Magna Mater (Cibele) all'angolo ovest del Palatino, in cima alle scale di Caco (Platner e Ashby, Magna Mater, aedes): lungo 33,18 m e largo 17,10,
    corinzio, prostilo esastilo, con una scalinata larga quanto tutta la fronte; podio massiccio. Il punto di Wikidata (Q383609: x -5,8, z 32,2) nel modello cade sul fianco del colle,
    che qui è più stretto del vero: il tempio sta sul ciglio dell'angolo ovest del pianoro, a x 0, z 37 (scelta). Fronte verso l'esterno del colle (ovest-nord-ovest): scelta.
    Altezza delle colonne e del podio: nessuna fonte letta; qui 13 e 5 m. */
 /* 4 dicembre 2026, verifica dei templi: posto e asse dal contorno dei resti su OpenStreetMap («Tempio di Magna Mater», relazione 1860921: centro x -2,67, z 33,43, 31,3 x 17,7 m,
    asse lungo verso sud-sud-ovest); prima stava 44 m più a sud-est, sul pianoro, girato di 83 gradi. Il verso della fronte (verso sud-sud-ovest) è una scelta: la fonte letta non lo dice.
    Lì il terreno del modello scende fino a 17 m sotto il piano del palazzo: il tempio poggia su una sostruzione di tufo (schema, detto nella scheda). */
 /* 4 dicembre 2026 (giro 2): le Scalae Caci (Platner e Ashby, Scalae Caci: «an ancient stairway on the south side of the Palatine», forse «a short cut to the bottom of the clivus
    Victoriae»; «At the top the travertine foundations of a gate of the imperial period are in situ, together with a small piece of road pavement; a little lower down they turned at
    right angles and ran to the south-west corner of the hill»). Qui la porta di travertino col tratto lastricato accanto al tempio, una prima rampa verso ovest, la svolta e la
    seconda rampa fino al piede del clivo della Vittoria. Tracciato, larghezza (3,5 m), gradini e forma della porta sono schema, detto nella scheda; i gradini seguono il terreno
    del modello. La porta Romanula non è disegnata (la fonte dice solo «probably»). */
 {id:'magnamater', nome:'Tempio della Magna Mater', etichetta:'Magna Mater', x:-2.67,z:33.43, ey:3.6, ry:-.4, come:'palatino', zone:[[0,.3,[1.3,2.4],.3],[-1.93,3.6,[1.3,.45],.2],[-4.2,1.85,[.55,2.1],.2]], fa:function(B){      // poggia sul piano del palazzo (come); la zona tiene lontane le case, senza toccare il terreno (PENDIO, più sotto)
    B.scatola(2.24,1.9,4.56,0,-1.905,.575,P.tufo);                                                                                // la sostruzione sotto podio e scalinata, fino al terreno del modello
    /* giro «Palatino» (6 dicembre 2026; la rassegna: «un piedistallo su una duna», riserva 566): la sostruzione non più cieca. Platner e Ashby (Aedes Matris Deum): il podio è
       di blocchi irregolari di tufo e peperino «faced on the outside with stucco»; le fotografie del podio (Commons) mostrano muri di blocchi con riseghe. Qui contrafforti sui
       due fianchi lunghi e sul retro, una risega a metà altezza e la cornice di travertino in cima; quanti, quanto sporgenti, a che quota: schema */
    function sotto(lx,lz){ var c4=Math.cos(-.4), s4=Math.sin(-.4); return RM.hSuolo(-2.67+lx*c4+lz*s4,33.43-lx*s4+lz*c4)-7.1; }      // il suolo disegnato, nel riferimento del tempio: un contrafforte solo dove il muro esce dal terreno
    [-1,1].forEach(function(q){ for(var k=0;k<5;k++){ var zk=-1.4+k*1.0; if(sotto(q*1.27,zk)<-.6) B.scatola(.16,1.86,.26,q*1.19,-1.905,zk,P.tufo); }
      if(Math.max(sotto(q*1.2,-1.6),sotto(q*1.2,.575),sotto(q*1.2,2.75))<-1.05) B.scatola(.06,.06,4.56,q*1.15,-.95,.575,P.travertino); });
    [-.7,0,.7].forEach(function(x){ if(sotto(x,-1.9)<-.6) B.scatola(.26,1.86,.16,x,-1.905,-1.77,P.tufo); });
    [-1,1].forEach(function(q){ if(Math.max(sotto(q*1.16,-1.6),sotto(q*1.16,.575),sotto(q*1.16,2.75))<-.3) B.scatola(.12,.07,4.68,q*1.12,-.21,.575,P.travertino); });      // la cornice 14 cm sotto il piano (le due facce di sopra non alla stessa quota), solo sui lati che escono dal terreno
    if(Math.max(sotto(-1,-1.76),sotto(0,-1.76),sotto(1,-1.76))<-.3) B.scatola(2.36,.07,.12,0,-.21,-1.705,P.travertino);
    tempioTinta(B,1.71,3.32,1.3,{fronte:6,podio:.5},P.intonaco);      // Palatino quater: peperino stuccato (tempioTinta, più sopra), non marmo
    B.gradinata(1.1,.5,1.91,2.79,P.travertino);                                                                                 // la scalinata larga quanto la fronte (giro A: prima quattro gradoni alti fino a 1,2 m sopra la scala comune dei templi)
    /* Giro A (5 dicembre 2026). Prima le Scalae Caci erano 26 blocchi di travertino alti 6,5 m messi a gradoni su quote del terreno misurate una volta (alzate fino a 3,2 m,
       il piede 4,5 m sopra il suolo, la cima 90 cm sotto la porta) e davanti al tempio la scalinata finiva sull'orlo della sostruzione, sul vuoto. Ora la scala poggia sul
       terreno disegnato gradino per gradino (alzata di 20 cm; nel tratto più ripido la pedata scende a circa 17 cm perché il rilievo del modello è accentuato 1,8 volte), parte
       dal clivo della Vittoria (via 39) e arriva alla porta; dalla porta un piazzale lastricato su un riempimento di tufo va fino ai gradini del tempio. Il piazzale è il
       «small piece of road pavement» di Platner allungato fino al tempio: forma e misure sono schema, detto nella scheda. */
    var cT=Math.cos(-.4), sT=Math.sin(-.4), PZ=-.02;                                                                           // PZ: il piano del piazzale (2 m sotto il piano del palazzo)
    function hT(lx,lz){ return RM.hSuolo(-2.67+lx*cT+lz*sT,33.43-lx*sT+lz*cT)-7.1; }                                           // il suolo disegnato nel riferimento del tempio
    [[-1.2,1.15,2.855,3.2],[-.47,1.15,3.2,3.75],[-.47,1.1,3.75,4.45]].forEach(function(q){ var bt=1e9, a, b;      // giro «Palatino»: il piazzale più lungo, 16 x 16 m davanti alla scalinata (verso est il terreno sale sopra il piano) (Platner e Ashby, Aedes Matris Deum: i ludi Megalenses «celebrated in front of the temple»; misure schema)
      for(a=0;a<=4;a++) for(b=0;b<=4;b++) bt=Math.min(bt,hT(q[0]+(q[1]-q[0])*a/4,q[2]+(q[3]-q[2])*b/4));
      bt-=.05; if(bt<PZ-.01) B.scatola(q[1]-q[0],PZ-.01-bt,q[3]-q[2],(q[0]+q[1])/2,bt,(q[2]+q[3])/2,P.tufo);               // il riempimento, fino a terra
      B.scatola(q[1]-q[0],.01,q[3]-q[2],(q[0]+q[1])/2,PZ-.01,(q[2]+q[3])/2,P.selce); });                                        // il lastricato
    B.dentro(0,0,0,.4,function(B){                                                                                             // le Scalae Caci: in coordinate del mondo attorno al tempio (x -2,67, z 33,43; quote sopra 7,1)
      function hs(lx,lz){ return RM.hSuolo(lx-2.67,lz+33.43)-7.1; }
      scalaSuolo(B,[[-7.8,30.95],[-7.55,31.6],[-7.02,35.45],[-4.75,36.37],[-4.45,36.45]].map(function(p){ return [p[0]+2.67,p[1]-33.43]; }),.17,hs,{fino:PZ});      // dal clivo della Vittoria su verso sud, la svolta ad angolo, poi a est fino alla porta
      var gx=-4.45+2.67, gz=36.45-33.43, gy=PZ, px=.33, pz=-.944;                                                              // la porta in cima, di travertino, sul piano del piazzale
      /* 5 dicembre 2026 (parte 0 bis; l'utente: la porta era «un architrave bianco tozzo su due stipiti», alta 5 m e larga 6,4): una porta a misura d'uomo, larga 2,6 m e alta 3,4,
         di tufo come la sostruzione, sopra la soglia di travertino (le fondazioni di travertino «in situ» di Platner). Misure e forma: schema, detto nella scheda. */
      var rP=Math.atan2(px,pz);
      B.scatola(.14,.012,.46,gx,gy-.01,gz,P.travertino,rP);                                                                     // la soglia di travertino
      [-1,1].forEach(function(s){ B.scatola(.12,.34,.1,gx+s*px*.18,gy,gz+s*pz*.18,P.tufo,rP); });                                // gli stipiti
      B.scatola(.12,.06,.48,gx,gy+.34,gz,P.tufo,rP);                                                                             // l'architrave
      /* Palatino quater (dicembre 2026): la casa di Romolo, una capanna «near the top of the Scalae Caci», «preserved at least to the fourth century» (Platner e Ashby, Casa Romuli),
         presso il «supercilium» della tavola 29 di Lanciani (-2,47; 38,19). Forma e misure (5 x 3,8 m, tetto di paglia) sono schema; nel modello fino al 400 (scelta): la geometria
         con la capanna si scambia con quella senza (più sotto), nessun disegno in più. Sta a 9 m dalla porta in cima alla scala del modello, sull'orlo del piazzale, circa 18 m a ovest-nord-ovest del «supercilium» di Lanciani */
      if(CASA_ROMOLO){ var hx=.2, hz=4.05, hy=hs(hx,hz)-.03, gw=new THREE.CylinderGeometry(.25,.25,.24,10), gt=new THREE.ConeGeometry(.34,.3,10);
        gw.scale(1,1,.76).rotateY(.6).translate(hx,hy+.12,hz); gt.scale(1,1,.76).rotateY(.6).translate(hx,hy+.24+.15,hz); B.geo(gw,P.tronco); B.geo(gt,P.terra); }
    });
 }},
 /* La Domus Tiberiana, il palazzo sulla metà nord-ovest del Palatino (Platner e Ashby, Domus Tiberiana): rifatto da Domiziano; «the whole rectangle (about 100 by 150 metres) seems
    to have had a large courtyard with pillars in the centre», e gran parte poggia su sostruzioni ad arcate; verso il Foro, sopra il clivo della Vittoria, un balcone a due ordini
    e uno a un ordine tutt'attorno. Qui: un rettangolo di 100 x 60 m (scelta: il pianoro del modello è più piccolo del vero), le sostruzioni ad arcate dal piede del pendio fino al
    piano del colle, sopra le ali a due piani attorno al cortile con i pilastri. Posto: Wikidata (Q1238767: x 7,5, z 25,6) cade sul pendio; il centro è a x 2, z 28,5, sul ciglio
    nord-ovest, girato come il palazzo (-0,62). Forme e altezze sono uno schema. La parte su cui fu costruita Santa Maria Antiqua, ai piedi del colle, non è disegnata. */
 /* 4 dicembre 2026 (giro 2, il centro dalle fonti). Il contorno della Domus Tiberiana su OpenStreetMap (relazione 1860920: centro 7,31; 24,26, 120 x 220 m, asse a 40,5 gradi)
    comprende anche la parte bassa verso il Foro; la fonte dà «the whole rectangle (about 100 by 150 metres)». Qui il rettangolo di 100 x 150 m, girato come il contorno, con il
    lato sud-ovest 6 m dentro il lato sud-ovest del contorno (perché resti staccato dalla Magna Mater) e il lato nord-est a pochi metri dal clivo della Vittoria, che nel modello
    gli corre accanto: la parte del palazzo verso il Foro, sotto cui il clivo passava, non è disegnata (prima: 100 x 60 m a x 2, z 28,5, 60 m più a sud-ovest, mezzo fuori dal colle). Il colle del modello lì scende fino al Foro (rilievo 1,8 volte): le sostruzioni arrivano dal piede del pendio, come dice la fonte
    («A great deal of it … rests upon arched substructions»). Sul colle i «three approximately similar parts» con il grande cortile a pilastri in mezzo; la vasca dei pesci («open fish
    pond», lato sud-ovest). Sul lato nord-est il balcone a due ordini «above the clivus Victoriae»; sulla stessa facciata, in basso verso Santa Maria Antiqua, la rampa di Adriano
    («the majestic ramp by which one still ascends to the Palatine», che univa il palazzo all'Atrium Vestae): qui un ingresso ad arco e cinque rampe a zig-zag lette dalle file di
    aperture che salgono. Sul lato sud-est il criptoportico (OpenStreetMap, «Criptoportico Neroniano», circa 10 m fuori dal lato), coperto, con le bocche di luce; il ramo verso la
    Domus Augustana non è disegnato. Misure delle ali, rampe, balcone e criptoportico sono schema, detto nella scheda. */
 /* 7 dicembre 2026 (giro «Palatino quater», parte A): il palazzo è rifatto sulle misure di Krause e sul fascicolo (tiberianaKrause, più sopra). Il punto della voce resta dov'era
    (lo usano le regioni e la pianta delle regioni di js/citta.js): la geometria sta dentro un B.dentro che porta l'origine sul centro di Krause (4,10; 26,34) e il verso a -0,7685.
    Le zone coprono il basamento col cuneo e l'ampliamento di Adriano (prima: il rettangolo di 100 x 150 m). Il disegno di prima (rettangolo di 100 x 150 m, ali, cortile a
    pilastri, rampa a quattro ordini, quattro muri sopra il clivo davanti alla rampa) è tolto: è nella storia del repository (commit 00fef34). */
 {id:'tiberiana', nome:'Domus Tiberiana', etichetta:'Domus Tiberiana', x:5.19,z:26.744, ry:-.707, come:'palatino', zone:[[-.689,-1.084,[5.64,8.2],.3,-.0615],[-5.216,-8.917,[2.68,2.36],.3,-.0615]], fa:function(B,f){      // poggia sul piano del palazzo (come); la zona tiene lontane le case, senza toccare il terreno (PENDIO, più sotto); f: la peschiera asciutta (dal 537, in fondo al file)
    var Y0=RM.hGrezza(13,47)-.1;                                                                                                 // Y0: il piano del gruppo palatino
    B.dentro(-1.0914,0,.4044,-.0615,function(B){ tiberianaKrause(B,Y0,f||0); });      // f: 1 la peschiera asciutta (dal 537), 2 anche il giardino lasciato (dal 750)
 }},
 {id:'pantheon', nome:'Pantheon', x:-70,z:-68, ry:PI, zone:[[0,0,7],[0,7,6],[0,11.5,5],[0,-3.7,3.5],[0,11.1,[3.4,6.6],.5]], et:1, fa:function(B){      // l'ultima zona è la piazza porticata (pantheonpiazza), fino al lato nord, aperto
    /* La rotonda: tamburo di 56 m di diametro (43,2 dentro e muri di 6,2: Platner), alto circa 31, diviso in tre fasce da cornici; sopra, sette gradoni, il primo
       ancora rivestito di marmo, gli altri e la calotta coperti di tegole di bronzo (dorato secondo Cinti, ripreso da it.wikipedia; il Liber Pontificalis dice solo
       «tegulis aereis»): le toglie Costante II nel 663, Gregorio III (731-741) rifà il tetto «chartis plumbeis» (LP XCII 12). Il cambio di copertura sta nel modulo in fondo. */
    B.cilindro(2.8,3.05,0,0,0,P.intonaco,null,44);
    [1.22,2.2,3.02].forEach(function(y){ B.cilindro(2.87,.09,0,y,0,P.marmo,null,44); });
    for(var gr=0;gr<7;gr++) B.cilindro(2.74-gr*.075,.09,0,3.05+gr*.08,0,gr?P.bronzo:P.marmo,null,40);                                // i sette gradoni
    B.cupola(2.24,0,3.6,0,P.bronzo,.44,.2);                                                                                            // calotta con l'occhio di 9 m; 6 dicembre 2026 (giro 4a): bronzo e non più oro, perché Platner e Ashby (Pantheon) e il Liber Pontificalis (LXXVIII 3) dicono tegole di bronzo, non dorate
    /* Avancorpo: il blocco fra pronao e rotonda, col secondo frontone più alto di quello del pronao; la punta arriva poco sotto la cima del tamburo (forma dalle foto, a memoria). */
    B.scatola(3.44,2.42,1.25,0,0,3,P.intonaco).scatola(3.5,.1,1.3,0,2.35,3,P.marmo).falde(1.3,.55,3.5,0,2.45,3,P.bronzo,PI/2,P.marmo);      // 27 novembre 2026: l'avancorpo alto 2,42 e non 2,45, sotto la cornice: le due facce di sopra stavano alla stessa quota
    /* Pronao, 34 x 13,6 m (Platner; 34,2 x 15,6 per Ziolkowski), rialzato di 1,3 m sulla piazza: otto colonne di granito grigio in fronte, quattro di granito rosa
       in ciascuna delle due file dietro (Platner), colonne alte 14,15 m con basi e capitelli (Ziolkowski). Nessuna cella: dietro le colonne c'è la porta di bronzo.
       Che le file interne stiano dietro la prima, la terza, la sesta e l'ottava colonna, formando tre navate, è detto a memoria. */
    var ROSA=RM.col(0xa98272), zf=5.1;
    B.scatola(3.42,.13,1.58,0,0,4.41,P.travertino);
    B.scalaDritta(0,0,5.67,0,.13,5.15,8,1.3);      // giro A: la scala per il collaudo
    for(var gd=1;gd<=7;gd++) B.scatola(2.6,.13*(8-gd)/8,.06,0,0,5.2+gd*.06,P.travertino);                                       // i sette gradini, 1,30 m in tutto sopra il lastricato della piazza (Marder e Wilson Jones 2015, p. 59, ripreso da en.wikipedia «Pantheon, Rome»); prima erano cinque
    B.colonne(-1.64,zf,1.64,zf,8,1.415,.074,.13,P.granito);
    [zf-.48,zf-.96].forEach(function(z){ [-1.64,-.7,.7,1.64].forEach(function(x){ B.colonne(x,z,x,z,1,1.415,.074,.13,ROSA); }); });
    B.scatola(3.42,.2,1.6,0,1.545,4.4,P.marmo);                                                                                     // trabeazione; le iscrizioni del fregio e dell'architrave stanno in fondo al file
    B.falde(1.64,.68,3.5,0,1.745,4.42,P.bronzo,PI/2,P.marmo);                                                                       // frontone e tetto, retto da capriate di bronzo
    B.vano(0,.13,3.66,1,0,.62,1.15);                                                                                                // la grande porta di bronzo
    [-1.17,1.17].forEach(function(x){ B.vano(x,.25,3.66,1,0,.4,.85); });                                                           // le due nicchie in fondo alle navate laterali
 }},
 /* La piazza e l'aula a sud stanno in una maglia a parte, perché il cambio di copertura del Pantheon (663, 735) non tocchi i loro tetti di coppi */
 /* La piazza davanti al pronao (rifatta il 25 novembre 2026; prima era un recinto murato su tre lati, staccato di 6 m dai gradini e cieco a nord: chi arrivava dal Campo Marzio
    vedeva un muro). Fonti lette: «In front of it was an open space surrounded by colonnades» (Platner e Ashby, Pantheon); il pronao stava sette gradini, 1,30 m, sopra il
    lastricato (Marder e Wilson Jones 2015, p. 59, da en.wikipedia); il lastricato adrianeo di travertino si è ritrovato in piazza della Rotonda e la piazza antica era
    «molto più grande» di oggi verso nord (Soprintendenza Speciale di Roma, 2020, in Turismo Roma). Nessuna fonte letta dice di un muro o di una demolizione nel 609.
    Ipotesi, dette nella scheda del Pantheon: larga 66 m come la piazza di oggi (OpenStreetMap, way 1295329514), lunga 120 m, fino all'altezza della Maddalena; portici a una navata
    sui lati lunghi, col muro verso l'esterno; sul lato nord un colonnato a due file, senza muro, che si attraversa. L'«arcus Pietatis» che i testi medievali (Mirabilia) mettono
    a nord del Pantheon, «perhaps in the line of the enclosing porticus» (Platner e Ashby, arcus), non si disegna: posto e data non si conoscono. */
 /* Rifatta di nuovo il 25 novembre 2026, sugli scavi (src/testi/topografia-fonti.md, sezione 3): Lanciani, Notizie degli scavi 1881, pp. 262 e 269-274, e Hülsen 1907, pp. 589-590.
    La piazza, lastricata di travertino, stava 1,32 m sotto il piano del pronao; larga circa 60 m («ca. 60 m breit», Hülsen; poco o nulla più della piazza di oggi, Lanciani) e lunga
    circa il doppio. Portico est: fondamenta sotto le case di oggi, pavimento di granito 1,19 m sopra la piazza, sei gradini, colonne di granito bigio larghe 1,00 m (Lanciani). Portico ovest:
    nessun resto, «ma sarebbe assurdo credere che non vi fosse» (Lanciani): probabile, detto nella scheda. Lato nord: nessun portico; la piazza finiva su una strada antica, perpendicolare
    all'asse, trovata nel 1873 sotto via delle Coppelle (Lanciani): il colonnato a due file di stamattina non aveva fonti ed è tolto. Qui la piazza resta lunga 120 m, come prima; la strada
    del modello (la «via Recta») passa 35 m più a nord e una via corta, sulla linea di via della Maddalena (ipotesi), la unisce al lato aperto (VIE in src/roma/genera.mjs).
    Dopo il 609: le scale del pronao rifatte alla meglio con pezzi di spoglio (scavo del 1874; quando, non si sa) sono un dettaglio che a questa scala non si vede; case addossate e interramento
    non hanno date nelle fonti lette e non ci sono. L'arcus Pietatis non si disegna: posto e data ignoti (Hülsen). Profondità dei portici e altezza delle colonne (dieci diametri) indicative. */
 {id:'pantheonpiazza', x:-70,z:-68, ry:PI, come:'pantheon', fa:function(B){
    var W=6.6, Z0=4.4, Z1=17.65, L=Z1-Z0, ZC=(Z0+Z1)/2;
    B.scatola(W,.12,Z1-5.65,0,-.1,(5.65+Z1)/2,P.selce);                                                                                // il lastricato, alla quota del piede dei gradini
    [-1,1].forEach(function(q){ B.dentro(q*(W/2-.65),0,ZC,-q*PI/2,function(B){ porticoDritto(B,L,.65,1.22,true,{rialzo:.119,gradini:6,colore:P.granito}); }); });      // i portici dei lati lunghi, dal fianco del pronao al lato nord, aperto: colonne di 1 m (alte dieci diametri)
    /* A sud, addossata alla rotonda, l'aula detta basilica di Nettuno: 45 x 19 m, con un'abside di 9 m nel muro nord (Platner, Thermae Agrippae). Altezza e tetto sono ricostruiti. */
    B.scatola(4.5,2,1.9,0,0,-3.7,P.mattone).falde(4.6,.5,2,0,2,-3.7,P.coppi,0,P.mattone);
 }},
 /* Odeon di Domiziano (27 novembre 2026; mancava: src/design/completezza-monumenti.md, sezione 2, n. 11). Platner e Ashby, Odeum: «a building for musical performances, erected by Domitian
    in the campus Martius, probably near the Stadium», restaurato da Apollodoro sotto Traiano, 10.600 posti (circa 5000 persone; it.wikipedia ne dà 10.000), nel IV secolo fra i
    monumenti più notevoli (Ammiano XVI 10, 14), nel V fra i sette «mira praecipua» (Polemio Silvio). Il posto: «The outline of its cavea is still preserved by the façade of the
    Palazzo Massimo alle Colonne» (en.wikipedia), a sud dello stadio. Centro e raggio (63 m) sono ricavati dalla curva della facciata del palazzo su OpenStreetMap (via 125915788,
    cinque punti): l'arco è corto, la misura è incerta. La cavea guarda a nord, verso lo stadio. La scena «alta quattro piani» e le circa novanta colonne (una, di cipollino, è in piazza
    dei Massimi) sono di it.wikipedia. Schema: facciata (due ordini di arcate), altezze, profondità della scena; se fosse coperto non si sa, e qui non lo è. */
 {id:'odeon', nome:'Odeon di Domiziano', x:-95.3,z:-52.4, ry:0, zone:[[0,0,6.6]], fa:function(B){
    teatroVero(B,{r:6.3, archi:40, ordini:[[.05,1.1,.76],[1.1,2.2,.72]], rorc:1.9, scena:[9,1,2.2], frons:4, nc:22});
 }},
 {id:'domiziano', nome:'Stadio di Domiziano', x:-101,z:-74, ry:PI/2, lunga:[28,7.5], fa:function(B){ stadio(B,27.5,10.6,1.9); }},      // circa 275 x 106 m, la curva a nord: è piazza Navona. Ordini di arcate e altezza della facciata sono ricostruiti
 {id:'traiano', nome:'Terme di Traiano', x:97.4,z:3.7, ry:-.524, zone:[[0,0,[12,12.5],3.5],[0,17,2.4,1.5]], libere:[[0,0,[12,12.5],4.4]], fa:function(B){ termeTraiano(B);      /* libere (29 novembre 2026): due case toccavano con un angolo il muro della piattaforma, a nord davanti al corpo e a est; ora il centro di una casa resta a 6,8 unità dal rettangolo, circa 3 oltre il muro */      /* 27 novembre 2026: pianta propria (termeTraiano); ry da -.62 a -.524, «at an angle of 30 degrees from the meridian» (Platner e Ashby). Posizione: il centro della relazione OpenStreetMap 13162787 «Thermae Traianae» (Nominatim, 23 novembre 2026); prima stava circa 95 m più a ovest */
    /* La terrazza (25 novembre 2026): le terme stanno su un piano artificiale, fondato dentro le sale della domus Aurea riempite («This exedra was built over part of the domus Aurea»,
       muri aggiunti «to provide sufficiently strong foundations», Platner e Ashby, Thermae Traiani). Verso la valle del Colosseo (+z) il piano sta circa 35 m sopra il terreno: lì e sugli
       altri lati dove il colle scende si vedono muri di mattoni. Prima la zona sfumava su 70 m e la terrazza stava su un cumulo, staccata da terra fino a 15 m. Forma dei muri: una resa. */
    zoccolo(B,-15.85,15.85,-16.35,16.35,-3.75,.02,P.mattone,.7);
    var esT=RM.ellisse(4.65,3.7,16,0,PI).map(function(p){ return [p[0],p[1]+12.6]; }); B.striscia(esT,-3.75,esT,.02,P.mattone,false).striscia(esT.slice().reverse(),-3.75,esT.slice().reverse(),.02,P.mattone,false);      // sotto l'esedra del lato verso il Colosseo (27 novembre 2026: l'esedra sta al centro del lato sud del recinto, misure estreme 340 x 330 m)
 }},
 /* Terme di Tito: «just west of the later thermae Traianae on the edge of the slope overhanging the Colosseum, with the same orientation as the domus Aurea … about 105 by 120 metres.
    The façade and principal entrance were on the north side … a caldarium projecting out from the south side» (Platner e Ashby, Thermae Titi). Oggi quasi nulla resta (it.wikipedia: fra via Nicola Salvi,
    via delle Terme di Tito e viale del Monte Oppio). Centro e orientamento sono stimati da queste vie; corpo unico senza recinto, caldario verso il Colosseo. */
 /* 5 dicembre 2026 (giro 2 bis): Platner e Ashby, Thermae Titi, «a nearly rectangular area, about 105 by 120 metres», «On the south side a wide flight of steps led down to the
    paved area around the Colosseum, 18 metres below»; la pianta di Palladio (Le terme dei Romani, ed. 1785-1797, tavole V e VI, «Terme di Vespasiano»: guardata su Wikimedia Commons)
    ha la sala centrale con due cortili a colonne ai lati, il fronte d'ingresso a nord e, a sud, la scala nel mezzo. Il corpo ora è lungo 105 m da nord a sud (prima 85), più il caldarium
    che sporge di 15: 120 m in tutto, allungato verso nord (il lato sud resta sul ciglio). Le scale verso il Colosseo sono due, ai lati del caldarium, perché nel modello il caldarium sta
    nel mezzo del lato sud: in Palladio la scala è una sola, al centro; larghezza, numero dei gradini e la doppia rampa sono schema. */
 {id:'tito', nome:'Terme di Tito', x:68,z:10, ry:0, zone:[[0,-.2,[4,3.3],1.6],[0,4.35,.9,.8]], fa:function(B){ corpoTerme(B,{W:10.5,D:10.5,z0:-6.75,hb:1.6,sala:[3.2,1.8,2.8],nat:[3.4,1.8],frig:'sala',ingresso:true,pal:[2.4,3.4],cald:{forma:'tondo',r:.9,sporge:1.5,h:2.2},tep:{forma:'rett',w:1.1,d:.9}});      // 27 novembre 2026: lo stesso corpo delle terme imperiali (corpoTerme), senza recinto, ingresso a nord e caldarium che sporge a sud (Platner e Ashby); le sale interne sono schema. Zone a misura dell'edificio (25 novembre 2026: prima un cerchio di 50 m sotto un corpo di 105 x 102, che restava in parte sepolto e in parte sospeso)
    zoccolo(B,-5.25,5.25,-6.75,3.75,-1,.02,P.mattone,.25); B.cilindro(.9,1.02,0,-1,4.35,P.mattone,null,16);
    /* Le due scale verso il Colosseo a gradini veri (5 dicembre 2026, giro 2 ter, riserva 604; prima erano dodici lastre inclinate, e misuravano il suolo da quota() invece che dalla
       base del gruppo, 1 m più in basso): alzata 18 cm, pedata 35, un pianerottolo di 1,5 m ogni dieci gradini; scendono dal piano delle terme finché arrivano al suolo disegnato.
       Il suolo del modello qui è circa 13 m più alto della fonte («18 metres below»): la scala ovest scende circa 4 m (finché arriva al punto più alto del suolo di traverso; il lato ovest resta su un riempimento), a est il suolo arriva quasi al piano delle terme e la scala non nasce. */
    var GT=RM.hGrezza(68,10)-.1, hsT=function(lx,lz){ return RM.hSuolo(68+lx,10+lz)-GT; };                                    // il suolo disegnato, misurato dalla base del gruppo
    /* giro A (5 dicembre 2026, riserva 621): la scala ovest finiva 1,9 m sopra il suolo, su un riempimento alto fino a 3,5 m dal lato ovest; ora poggia sul terreno disegnato
       gradino per gradino (scalaSuolo, più sopra) e scende verso il Colosseo per 28 m, finché arriva al suolo. La scala est resta com'era. */
    scalaSuolo(B,[[-2.75,6.55],[-2.75,3.75]],1.1,hsT,{fino:0,taglio:0});      // taglio 0: tagliata nel pendio la scala lasciava il suolo 35 cm sopra il gradino più basso (piani.suoloSopra del collaudo)
    [1].forEach(function(q){ var xs=q*2.75, y=0, z=3.75, k=0, A=.018, PD=.035, PL=.15, g=function(za,zb){ return Math.min(hsT(xs-1.1,za),hsT(xs+1.1,za),hsT(xs,za),hsT(xs-1.1,zb),hsT(xs+1.1,zb),hsT(xs,zb)); };
      function gradino(len,yt){ var yb=Math.min(g(z,z+len),yt)-.1; B.scatola(2.2,yt-yb,len,xs,yb,z+len/2,P.travertino).scatola(.12,yt+.1-yb,len,xs-1.16,yb,z+len/2,P.mattone); if(!RM.piccolo||q>0) B.scatola(.12,yt+.1-yb,len,xs+1.16,yb,z+len/2,P.mattone); z+=len; }      // gradino, col suo pezzo di parapetto ai due lati (sui telefoni, alla scala ovest, solo verso valle: lì il suolo sale verso est e il parapetto a monte è quasi interrato; tetto dei triangoli)
      var gM=function(za,zb){ var m=-1e9, i, zz; for(i=0;i<=8;i++) for(zz=za;zz<=zb+1e-6;zz+=(zb-za)/2) m=Math.max(m,hsT(xs-1.1+2.2*i/8,zz)); return m; };      // il punto più alto del suolo sotto il gradino: qui il terreno scende anche di traverso, verso ovest
      var sp=[[xs,0,3.7]], g0=gradino; gradino=function(len,yt){ sp.push([xs,yt,z+len/2]); g0(len,yt); };      // giro A: la scala per il collaudo (dal capo, poi rovesciata)
      while(k<60 && y-A>gM(z,z+PD)+.004){ y-=A; gradino(PD,y); k++; if(k%10===0 && y-A>gM(z,z+PL)+.004) gradino(PL,y); }
      if(sp.length>1){ sp.push([xs,y-A,z+.03]); B.scala(sp.reverse(),1.1); }
    });      // lo zoccolo dove il bordo dell'Oppio scende, «on the edge of the slope overhanging the Colosseum» (Platner e Ashby)
 }},      // corpo centrale di circa 190 x 212 m, verso il lato nord del recinto (it.wikipedia, da Caruso e Volpe); il caldarium tondo è schematico
 {id:'caracalla', nome:'Terme di Caracalla', x:59,z:150, ry:-.78, zone:[[0,0,25]], et:1, fa:function(B){ termeCaracalla(B); }},      // 27 novembre 2026: pianta propria (termeCaracalla). Il caldarium rotondo, al centro del lato sud-ovest, ha una cupola di 35 m; sul fondo del recinto la gradinata e le cisterne, sui fianchi le due esedre (Platner)
 {id:'diocleziano', nome:'Terme di Diocleziano', x:101,z:-122, ry:-.78, zone:[[0,0,27.5]], et:1, fa:function(B){ termeDiocleziano(B); }},      // 27 novembre 2026: pianta propria (termeDiocleziano), recinto di 356 x 316 m invece di 376 x 360. Corpo centrale di 280 x 160 m, caldarium rettangolare che sporge a sud-ovest, tepidarium circolare, grande esedra al centro del lato sud-ovest, due sale rotonde agli angoli ovest e sud (Platner)
 {id:'massenzio', nome:'Basilica di Massenzio', x:25,z:7, ry:-.35, zone:[[0,0,7.5]], fa:function(B){ basilicaMassenzio(B,false); }},      // 29 novembre 2026: rifatta sulla voce letta, con l'interno (basilicaMassenzio, più sopra); prima un blocco pieno di 82 x 26 m con le campate laterali a scatole. Lo spaccato: RM.spaccato, più sotto
 {id:'colossocostantino', nome:'Statua colossale di Costantino', etichetta:'Colosso di Costantino', x:20.6601,z:5.4158, ry:-.35, come:'massenzio', zone:[], fa:function(B){ colossoCostantino(B); }},      // 28 novembre 2026: seduta nell'abside ovest della basilica, girata come lei, rivolta verso la navata; fino all'847 la si vede solo da dentro (o con lo spaccato). 29 novembre 2026: x -4,62 nel riferimento della basilica (l'abside nuova, di 20 m, ha il centro a x -4,2)

 {id:'venere', nome:'Tempio di Venere e Roma', x:36.3,z:17.8, ry:-.42, zone:[[0,0,[3.75,1.5],3.5],[-9,4.5,4.5,6]], fa:function(B){      // tempio di Venere e Roma. Zone (25 novembre 2026): il podio, spianato fino ai suoi muri; il colmo della Velia verso il Foro, dove stanno l'arco di Tito e la via Sacra
    /* Posizione e orientamento dal contorno della piattaforma su OpenStreetMap (relazione 1841091, 23 novembre 2026): i lati lunghi corrono a circa 24° a sud dell'est, lungo la via Sacra,
       che passa libera fra il podio e il Palatino. Prima era girato di 7° di meno e copriva la strada a est dell'Arco di Tito.
       Podio di 145 x 100 m rivestito di travertino; tempio decastilo e pseudodiptero, con colonne di 1,8 m di diametro e due celle schiena contro schiena, ciascuna con quattro colonne fra le ante;
       sui lati lunghi del recinto, portici di colonne di granito grigio (Platner e Ashby). La cella di Roma guarda il Foro (-x), quella di Venere il Colosseo (+x).
       Non lette: il numero delle colonne sui fianchi (qui 22) e le altezze. Le tegole erano di bronzo dorato («covered with gilt tiles», Platner e Ashby, Templum Veneris et Romae); quando sparirono non si sa («The history of its destruction is unknown»): nel modello nel 663, con gli altri bronzi di Costante II, scelta detta in scheda. Le tegole di Onorio I (630) il modello le prende dalla basilica di Massenzio (29 novembre 2026; prima da qui). */
    /* Il podio scende fino al piede della Velia (25 novembre 2026): prima era alto 7 m e sotto c'era un pendio di terra di 70 m. Verso il Colosseo è più alto, per il pendio, e dentro
       ha le camere «for the storage of the machinery and apparatus of the amphitheatre»; verso il Foro «a wide flight of steps», verso il Colosseo «only two small flights» (Platner e Ashby).
       Le due scale piccole scendono lungo il muro, perché fra il podio e il Colosseo non c'è spazio per una scala diritta: è una resa, come il numero dei gradini e delle camere. */
    B.scatola(14.5,3.25,10,0,-2.6,0,P.travertino).scatola(14.56,.08,10.06,0,.62,0,P.marmo);      // 4 dicembre 2026: il podio finisce 50 cm sotto il piano di marmo che lo copre (prima tutti e due a 0,70: lampeggiavano)
    /* Giro A (5 dicembre 2026). Prima la «wide flight of steps» verso il Foro erano otto gradoni alti 87 cm attaccati in cima al muro del podio, 25 m sopra il terreno che
       c'è sotto (la Velia del modello lì scende fino al piano della via Sacra), e le due rampe verso il Colosseo dodici gradoni di 2 m che finivano 1,6 m sotto terra. Ora le
       scale poggiano sul terreno disegnato (scalaSuolo, più sopra): verso il Foro una gradinata larga 6 m che parte presso la via Sacra, sotto l'arco di Tito, e sale con
       gradini di 20 cm fino al piano del tempio; verso il Colosseo le due rampe lungo il muro, dagli angoli del podio al mezzo. Larghezza, lunghezza e posto della scala verso
       il Foro sono schema (la fonte dice solo «a wide flight of steps»); la sua lunghezza (circa 50 m) viene dal dislivello del modello, che ha il rilievo accentuato 1,8 volte. */
    var hV=suSuolo(36.3,17.8,-.42);
    scalaSuolo(B,[[-12.9,.1],[-7.3,.1]],.3,hV,{fino:.7,taglio:.05});      // larga 6 m e 7 m più a sud (prima 10 m in z .8): lì il terreno davanti al piede pende di traverso 2,5 m su 10, e il primo gradino veniva alto da 76 a 136 cm                                                                             // la scalinata verso il Foro
    B.aperture(7.25,4.6,7.25,-4.6,10,-1.75,.8,.55);                                                                                   // le camere nel podio, verso il Colosseo
    [-1,1].forEach(function(q){ scalaSuolo(B,[[7.56,q*5.0],[7.56,q*1.25]],.27,hV,{fino:.7}); });                                        // le due rampe verso il Colosseo, lungo il muro
    B.scatola(.54,2.43,2.5,7.56,-1.73,0,P.travertino);                                                                                 // il pianerottolo dove arrivano le due rampe, al piano del tempio (giro A: prima non c'era)
    [-1,1].forEach(function(q){ B.colonne(-6.9,q*4.7,6.9,q*4.7,22,1.25,.09,.7,P.granito).scatola(14,.1,.5,0,1.95,q*4.7,P.coppi); });
    B.scatola(10.9,.3,5.2,0,.7,0,P.marmo);
    [-1,1].forEach(function(q){
      B.scatola(4.6,1.9,3.3,q*2.3,1,0,P.marmo).vano(q*4.63,1,0,0,1,.7,1.45,true);                                            // la cella e la sua porta
      B.colonne(q*5,-1,q*5,1,4,1.9,.09,1).colonne(q*5.3,-1.906,q*5.3,1.906,8,1.9,.09,1).colonne(-5.3,q*2.45,5.3,q*2.45,22,1.9,.09,1);
    });
    B.scatola(10.9,.32,5.2,0,2.9,0,P.marmo).falde(10.9,.72,5.3,0,3.22,0,P.oro,0,P.marmo);
 }},
 /* L'arco sta a nove metri dal centro del recinto di Venere e Roma, dentro la sua terrazza: con una terrazza propria, più bassa, restava sepolto. Ora poggia sullo stesso piano del tempio,
    che è il colmo della via Sacra fra il Foro e la valle del Colosseo; per questo la voce sta dopo quella del tempio. */
 {id:'arcotito', nome:'Arco di Tito', x:27.2,z:20.15, ry:1.14, come:'venere', fa:function(B){                                     // un solo fornice, a cavallo della via Sacra; posizione e orientamento dal contorno su OpenStreetMap (way 23913953): il fornice guarda a ovest-nord-ovest verso il Foro e a est-sud-est verso il Colosseo
    /* «13.50 metres wide, 15.40 high, and 4.75 deep. The archway is 8.30 metres high and 5.36 wide»; colonne scanalate su piedistalli; «an attic 4.40 metres in height, on which is
       the inscription» (Platner e Ashby, Arcus Titi). Il fornice ora è aperto (23 novembre 2026). Che cosa stesse in cima la voce non lo dice: niente. */
    /* 5 dicembre 2026 (archi da vicino): la trabeazione comincia sopra i capitelli, a 9,3 m, ed è alta 1,7 m (dalla fotografia della facciata est, src/immagini/archi.md); prima
       il muro saliva fino a 10 m e la cornice era di un metro */
    muroForato(B,1.35,.93,.475,[[0,.536,.83]],P.marmo);
    B.scatola(1.45,.17,.58,0,.93,0,P.marmo).scatola(1.35,.44,.475,0,1.1,0,P.marmo);
    [1,-1].forEach(function(q){ B.vano(q*.677,.42,0,0,-q,.13,.26,true); });      // 27 novembre 2026: «the sides of the piers … were adorned with niches like windows» (Platner e Ashby, Arcus Titi): una nicchia per fianco
    [1,-1].forEach(function(q){ [-.58,-.38,.38,.58].forEach(function(x){ B.scatola(.13,.2,.1,x,0,q*.27,P.marmo); }); B.colonne(-.58,q*.27,.58,q*.27,2,.73,.05,.2).colonne(-.38,q*.27,.38,q*.27,2,.73,.05,.2);
      B.scatola(.7,.28,.02,0,1.18,q*.24,P.travertino); });                                                                                        // i piedistalli, le colonne, la lastra dell'iscrizione
 }},
 /* Santa Maria Nova (25 novembre 2026, l'utente: «Papa Leone IV costruisce Santa Maria Nova fra le sue rovine. Non vedo la chiesa»). Prima era una chiesetta di CHIESE (js/nuclei.js):
    posata ai piedi del podio, alta una dozzina di metri sopra il suo piano, girata a caso, senza nome, coperta da ciò che restava del tetto del tempio.
    Leone IV (847-855) la costruisce «in its ruins» (Platner e Ashby, Venus et Roma); sotto Benedetto III è «sita iuxta via Sacra» (Liber Pontificalis, Duchesne II p. 145); in antico
    a tre navate (it.wikipedia, Basilica di Santa Francesca Romana). Il posto è quello della chiesa di oggi (OpenStreetMap, il punto che stava in CHIESE): l'estremità del podio verso il Foro.
    Schema dichiarato nella scheda: tre navate, abside, nessun campanile (quello di oggi è del XII secolo), misure indicative (circa 26 x 13 m, navata alta 15 m sopra il podio);
    sta di traverso sul podio, fra la scalinata e il colonnato della cella di Roma, con la facciata verso la via Sacra, perché il tempio non dice come fosse girata.
    Centro: (-6,45, 0) nel riferimento del tempio di Venere e Roma (x 36,3, z 17,8, ry -0,42); ry -1,99 porta il suo +x (la facciata) sul +z del tempio, il lato della via Sacra. */
 {id:'santamarianova', nome:'Santa Maria Nova', x:30.41,z:15.17, ry:-1.99, come:'venere', zone:[], fa:function(B){
    var y0=.7;                                                                                                                       // il piano del podio del tempio
    B.scatola(2.6,1.55,.62,0,y0,0,P.mattone).falde(2.6,.3,.68,0,y0+1.55,0,P.coppi,0,P.mattone);                                      // la navata centrale
    B.aperture(-1.05,.31,1.05,.31,6,y0+1.1,.3,.13).aperture(1.05,-.31,-1.05,-.31,6,y0+1.1,.3,.13);                                  // le finestre alte
    [-1,1].forEach(function(k){ B.scatola(2.6,.95,.36,0,y0,k*.49,P.mattone).scatola(2.66,.08,.4,0,y0+.95,k*.49,P.coppi); });          // le navate laterali
    B.cilindro(.28,1.15,-1.3,y0,0,P.mattone,null,14).cono(.3,.28,-1.3,y0+1.15,0,P.coppi,14);                                        // l'abside
    B.vano(1.33,y0,0,0,1,.3,.6).vano(1.33,y0,.49,0,1,.2,.45).vano(1.33,y0,-.49,0,1,.2,.45).vano(1.33,y0+1.05,0,0,1,.24,.32);        // le tre porte e la finestra della facciata
    B.scatola(.5,.08,1.2,1.56,y0,0,P.travertino);                                                                                    // il gradino davanti alle porte
    B.scalaDritta(1.83,y0,0,1.45,y0+.08,0,1,.6);                                                                                    // giro A: la scala per il collaudo
 }},
 {id:'adriano', nome:'Mausoleo di Adriano', x:-156.97,z:-118, ry:.064,      /* sull'asse di ponte Sant'Angelo (OpenStreetMap): il ponte arriva alla porta (24 novembre 2026; prima x -157, ry 0,1) */ zone:[[0,0,10]], et:1, fa:function(B){
    /* basamento quadrato di circa 84 m di lato e 10 di altezza, tamburo di 64 m di diametro e 21 di altezza, sopra un giardino (Platner) */
    B.scatola(8.4,1,8.4,0,0,0,P.marmo).scatola(8.55,.12,8.55,0,1,0,P.marmo).cilindro(3.2,2.07,0,1.12,0,P.travertino,null,40).cilindro(3.27,.1,0,3.12,0,P.marmo,null,40).cilindro(3,.3,0,3.22,0,P.prato,2.2,24).scatola(1.5,1.7,1.5,0,3.4,0,P.marmo).scatola(1.6,.1,1.6,0,5.1,0,P.marmo);      // 27 novembre 2026: il tamburo alto 2,07 e non 2,1 (la sua cima ora sta dentro lo spessore della cornice), perché la sua faccia di sopra stava alla stessa quota della cornice e le due si contendevano i pixel (raggi verticali)
    B.vano(0,0,4.23,1,0,.7,.85);                                                                                // l'ingresso, verso il ponte
    /* 3 dicembre 2026: il recinto e l'ingresso dal ponte. Platner e Ashby, «Mausoleum Hadriani» (letta il 3 dicembre): «The whole monument was enclosed by a low wall; at the
       entrance from the bridge were four travertine pillars upon which stood the bronze peacocks», e fra i pilastri «bronze grilles». Prima il ponte arrivava a un metro dalla porta.
       Ora fra la testata del ponte e la porta ci sono circa 15 m di lastricato, chiuso a 8 m dalla porta dai quattro pilastri. Schema, detto in scheda: distanza e altezza del
       recinto (8 m dal basamento, alto 1,5 m), misure dei pilastri, il varco di mezzo aperto e le grate nei due laterali; i pavoni non sono disegnati; quando sparirono non si sa */
    var RZ=5, RW=5.35, gs=suSuolo(-156.97,-118,.064);      // il suolo com'è disegnato, in quota locale: verso il fiume la riva scende di circa 3 m
    function due(a,b,c,d,col){ B.quad(a,b,c,d,col); B.quad(d,c,b,a,col); }
    /* il piazzale lastricato, dalla porta alla testata del ponte: segue la discesa della riva, con i fianchi fino a terra */
    var yA=Math.max(gs(0,4.2),0)+.05, yB=gs(0,5.755)+.05;
    due([-.56,yA,4.2],[.56,yA,4.2],[.56,yB,5.755],[-.56,yB,5.755],P.travertino);
    [-.56,.56].forEach(function(x){ due([x,yA,4.2],[x,yB,5.755],[x,yB-.4,5.755],[x,yA-.4,4.2],P.travertino); });
    due([-.56,yB,5.755],[.56,yB,5.755],[.56,yB-.4,5.755],[-.56,yB-.4,5.755],P.travertino);
    /* il recinto basso, a tratti che seguono il suolo: alto 1,5 m sul terreno, con il piede sotto terra */
    function muro(x0,z0,x1,z1){ var L=Math.hypot(x1-x0,z1-z0), n=Math.max(1,Math.ceil(L/1.1)), k, xa, za, xb, zb, g;
      for(k=0;k<n;k++){ xa=x0+(x1-x0)*k/n; za=z0+(z1-z0)*k/n; xb=x0+(x1-x0)*(k+1)/n; zb=z0+(z1-z0)*(k+1)/n; g=Math.min(gs(xa,za),gs(xb,zb),gs((xa+xb)/2,(za+zb)/2));
        B.scatola(Math.abs(xb-xa)+.08,.15+(gs((xa+xb)/2,(za+zb)/2)-g)+.3,Math.abs(zb-za)+.08,(xa+xb)/2,g-.3,(za+zb)/2,P.travertino); } }
    muro(-RW,RZ,-1.02,RZ); muro(1.02,RZ,RW,RZ); muro(-RW,-RW,RW,-RW); muro(-RW,-RW,-RW,RZ); muro(RW,-RW,RW,1.93); muro(RW,2.37,RW,RZ);      // 6 dicembre 2026, giro B bis: sul lato est un varco di 4 m dove arriva il viale di traverso degli horti di Domizia (DOM_VIALI); il varco è uno schema, detto in scheda
    [-.98,-.33,.33,.98].forEach(function(x){ var g=gs(x,RZ); B.scatola(.18,.66,.18,x,g-.3,RZ,P.travertino).scatola(.2,.03,.2,x,g+.36,RZ,P.travertino); });      // i quattro pilastri di travertino
    [-1,1].forEach(function(s){ var g=gs(s*.655,RZ); for(var k=0;k<6;k++) B.scatola(.012,.2,.012,s*(.41+k*.098),g,RZ,P.bronzo); B.scatola(.56,.015,.015,s*.655,g+.19,RZ,P.bronzo); });      // le grate di bronzo nei due varchi laterali
    for(var st=0;st<20;st+=5) uomo(B,3.05*Math.cos(st*PI/10),3.22,3.05*Math.sin(st*PI/10),2.2,P.marmo);            // le poche statue sull'orlo che restano dopo il 537: le altre stanno in 'adrianostatue'
    for(var k=0;k<14;k++) B.cono(.22,1.2,2.5*Math.cos(k*.449),3.45,2.5*Math.sin(k*.449),P.chioma,6);
 }},
 /* Le statue del mausoleo, che nel 537 spariscono. Procopio (Guerre V 22, 13-14 e 22, nella traduzione di Dewing, riletto il 22 novembre 2026): la tomba è di marmo pario e in alto
    ci sono statue dello stesso marmo, «representing men and horses»; gli assediati fanno a pezzi la maggior parte delle statue, che erano molto grandi, e ne gettano le pietre sui Goti.
    Qui: sedici statue su venti sull'orlo del tamburo e i quattro gruppi di uomini e cavalli agli angoli del basamento (Platner e Ashby, «Mausoleum Hadriani»: agli angoli il muro
    si ispessisce per reggerli). Numero, misure e forma sono indicativi.
    La quadriga in cima: Platner e Ashby la riferiscono a Giovanni di Antiochia (una «colossal quadriga on the summit») e riportano il dubbio di Hülsen; è un'ipotesi, dichiarata nella scheda.
    Quando sia sparita non lo dice nessuna fonte letta: qui scompare con le statue, e anche questo è un'ipotesi. */
 {id:'adrianostatue', x:-156.97,z:-118, ry:.064, come:'adriano', fa:function(B){
    for(var st=0;st<20;st++) if(st%5) uomo(B,3.05*Math.cos(st*PI/10),3.22,3.05*Math.sin(st*PI/10),2.2,P.marmo);
    [-3.95,3.95].forEach(function(x){ [-3.95,3.95].forEach(function(z){ var ry=Math.atan2(x,z);      // ogni gruppo guarda in fuori, lungo la diagonale
      B.scatola(.62,.08,.62,x,1.12,z,P.marmo); cavallo(B,x,1.2,z,ry,2.2,P.marmo); uomo(B,x+.2*Math.cos(ry),1.2,z-.2*Math.sin(ry),2.2,P.marmo); }); });
    [-.33,-.11,.11,.33].forEach(function(x){ cavallo(B,x,5.2,.2,0,2.2,P.statua); });                               // i quattro cavalli, verso il ponte
    B.scatola(.5,.16,.26,0,5.2,-.36,P.statua).scatola(.5,.12,.04,0,5.36,-.25,P.statua); uomo(B,0,5.36,-.38,2.2,P.statua);      // il carro e chi lo guida
 }},
 {id:'augusto', nome:'Mausoleo di Augusto', x:-74,z:-151, ry:0, zone:[[0,0,7]], fa:function(B){                             // mausoleo di Augusto; nome, scheda e storia dal 26 novembre 2026 (Platner e Ashby, Mausoleum Augusti: tamburo di 87 m, ingresso a sud, obelischi davanti, statua di bronzo in cima)
    B.cilindro(4.4,1.2,0,0,0,P.travertino,null,40).cilindro(4,.3,0,1.2,0,P.prato,3.2,24).cilindro(2.6,1.1,0,1.4,0,P.travertino,null,30).cilindro(1,1.5,0,2.5,0,P.marmo,null,16).scatola(.3,.6,.3,0,4,0,P.bronzo);
    /* Giro 4c bis (7 dicembre 2026): Platner e Ashby, «Mausoleum Augusti»: «there were probably other tiers above, planted with evergreen trees» (Strabone). I cipressi
       non sono più coni lisci: un fuso di sei lati, largo a un terzo dell'altezza, che si stringe verso terra e si assottiglia piano verso la punta, un po' storto (la sagoma
       del cipresso di js/citta.js, alberoGeo), con 12 triangoli come i coni di prima (6 di fianco e 6 del fondo); altezza, larghezza e pendenza cambiano col posto.
       Quali alberi, quanti e dove: schema. */
    for(var k=0;k<18;k++){ var aC=k*.349+.06*Math.sin(k*2.3), rC=3.6+.1*Math.sin(k*1.7), hC=1.05+.3*(.5+.5*Math.sin(k*3.1)), wC=.17+.05*(.5+.5*Math.sin(k*4.3)), dxC=.06*Math.sin(k*5.9), dzC=.06*Math.cos(k*3.7);
      var gC=new THREE.BufferGeometry(), pC=[0,0,0], iC=[], j; for(j=0;j<6;j++){ var aa=j/6*6.283+k; pC.push(Math.cos(aa)*wC*(.9+.2*Math.sin(j*7+k))+dxC*.3,hC*.3,Math.sin(aa)*wC*(.9+.2*Math.sin(j*7+k))+dzC*.3); } pC.push(dxC,hC,dzC);
      for(j=0;j<6;j++){ var j1=(j+1)%6; iC.push(0,1+j,1+j1); iC.push(7,1+j1,1+j); }
      for(j=0;j<iC.length;j+=3){ var A3=iC[j]*3, B3=iC[j+1]*3, C3=iC[j+2]*3, ux=pC[B3]-pC[A3], uy=pC[B3+1]-pC[A3+1], uz=pC[B3+2]-pC[A3+2], vx=pC[C3]-pC[A3], vy=pC[C3+1]-pC[A3+1], vz=pC[C3+2]-pC[A3+2], mx=(pC[A3]+pC[B3]+pC[C3])/3-dxC*.3, my=(pC[A3+1]+pC[B3+1]+pC[C3+1])/3-hC*.3, mz=(pC[A3+2]+pC[B3+2]+pC[C3+2])/3-dzC*.3;
        if((uy*vz-uz*vy)*mx+(uz*vx-ux*vz)*my+(ux*vy-uy*vx)*mz<0){ var tq=iC[j+1]; iC[j+1]=iC[j+2]; iC[j+2]=tq; } }      // ogni faccia rivolta in fuori
      gC.setAttribute('position',new THREE.Float32BufferAttribute(pC,3)); gC.setIndex(iC); gC.computeVertexNormals(); gC.translate(rC*Math.cos(aC),1.38,rC*Math.sin(aC)); B.geo(gC,P.chioma); }
    B.vano(0,0,4.42,1,0,.5,.85);                                                                                 // l'ingresso, a sud
    // i due obelischi ai lati dell'ingresso sono voci a sé dal 27 novembre 2026 (obeliscomausoleo1, obeliscomausoleo2)
 }},
 /* Teatro di Pompeo, la sua storia (25 novembre 2026): Platner e Ashby, «Theatrum Pompei» (letto quel giorno), danno i restauri fino a quello di Simmaco per Teodorico,
    fra il 507 e il 511 (Cassiodoro), e nient'altro fino al Medioevo, quando una volta delle sostruzioni dà il nome a Santa Maria de Crypta Pinta e piazza di Grottapinta
    conserva la forma della cavea. In dati.js: abbandonato dal 546 (la data che il modello aveva già), in piedi, senza crolli; marmi e bronzi tolti nel 663 per scelta.
    Dal 25 novembre 2026, sera, ha nome e scheda (SCHEDE.pompeo in js/dati.js), che dichiara le due scelte. */
 /* Rifatto il 27 novembre 2026 sulle voci Theatrum Pompei e Porticus Pompei di Platner e Ashby: diametro di «150-160 metres» (qui 160, il raggio di prima, su cui sta il ponteggio
    del 493), la scena «about 95 metres»; la facciata a «three series of arcades, adorned with columns», dorico, ionico, corinzio, con archi di peperino e davanti alle arcate di sotto
    colonne di granito rosso; il tempio di Venere Vincitrice «at the top of the central part of the cavea», con le file dei sedili come gradini; il «theatrum marmoreum» dei calendari
    (sedili di marmo). Il portico, «about 180 metres long and 135 wide», con «four parallel rows of columns» e il giardino con i viali d'ombra (Properzio): qui le due file interne
    corrono lungo il lato lungo, gli alberi fra le file; in fondo la sala della Curia di Pompeo, che Augusto fece murare (it.wikipedia). Il tetto sporgente sopra il palco e i tre
    ordini di colonne della scena sono di it.wikipedia («Teatro di Pompeo»). Schema: altezze (30 m), numero degli archi, profondità della scena, misure del tempio. */
 {id:'pompeo', nome:'Teatro di Pompeo', x:-94.3,z:-30.8, ry:-PI/2, zone:[[0,0,10],[0,-14,10]], fa:function(B){
    var PEP=RM.col(0xb3ab9a), GRR=RM.col(0x9a6253);                                                                                      // peperino e granito rosso
    teatroVero(B,{r:8, archi:48, ordini:[[.05,1.05,.76],[1.05,2.05,.72],[2.05,3,.66]], col:PEP, semi:[GRR,PEP,PEP], sedili:P.marmo, rorc:2.3, scena:[9.5,1.4,2.9], frons:3, tettoia:true});
    B.scatola(2.5,2.85,2.3,0,0,6.3,PEP);                                                                                                  // il podio del tempio, che sale dalla cavea dietro l'ultima fila
    B.dentro(0,2.85,6.4,PI,function(B){ B.tempio(2,2,1.3,0,0,0,{fronte:6,podio:.15,senzaScala:true}); });                                 // Venere Vincitrice, rivolta alla scena
    /* Giro A (5 dicembre 2026): prima la scala del tempio finiva 12 m sopra i sedili, nel vuoto. Ora scende sulle file della cavea («con le file dei sedili come gradini»):
       gradini di 20 cm che poggiano sui gradoni dei sedili e salgono al piano del tempio. Larghezza e attacco sono schema. */
    var ro=2.3, ri=7.45, hc=2.88;
    function hCavea(x,z){ var r=Math.hypot(x,z), k; if(r<ro) return .15; if(r>=ri) return hc; k=Math.floor((r-ro)/(ri-ro)*14); return .3+(hc-.3)*(k+1)/14; }      // il piano dei gradoni della cavea (teatroVero)
    scalaSuolo(B,[[0,3.1],[0,5.15]],.74,hCavea,{fino:3.0,mat:P.marmo,riemp:P.marmo});
    portico(B,13.5,18,0,0,-11,1.1,P.prato);                                                                                               // il portico dietro la scena, col giardino
    [-1,1].forEach(function(s){ B.colonne(s*3.4,-3.4,s*3.4,-18.6,20,.9,.045,.1);                                                          // le due file di colonne interne
      for(var k=0;k<9;k++) [2.2,4.6].forEach(function(x){ B.cilindro(.03,.25,s*x,.1,-4.2-k*1.7,P.tronco,null,4).cono(.38,.75,s*x,.3,-4.2-k*1.7,P.chioma,7); }); });      // i viali d'alberi
    B.scatola(2.4,1.5,1.5,0,0,-19.05,P.tufo).falde(1.6,.4,2.5,0,1.5,-19.05,P.coppi,PI/2,P.tufo);                                         // la Curia di Pompeo, murata
 }},
 /* Rifatto il 27 novembre 2026 (Platner e Ashby, Theatrum Marcelli; it.wikipedia «Teatro di Marcello», che segue il Lexicon Topographicum): di travertino, «three series of open
    arcades», doriche e ioniche, e in cima un attico a muro pieno con paraste corinzie; 41 arcate e 42 semicolonne; alto circa 32,60 m, e i due ordini che restano ne misurano circa 20;
    la scena rettilinea, lunga 80-90 m e profonda 20, con «un portico di sei colonne verso l'esterno» (Forma Urbis) e alle due estremità un'aula absidata di circa 25 x 15 m; dietro,
    una grande esedra con i due tempietti ricostruiti della Pietà e di Diana; dentro, stucco e marmo; la scena verso il fiume, l'asse da nord-nord-est a sud-sud-ovest. Il raggio resta
    quello della facciata conservata (59 m): Platner dà un diametro di 150 m, il Lexicon 129,80. Schema: altezza degli archi, sedili, colonne della scena, forma dell'esedra e dei tempietti. */
 {id:'marcello', nome:'Teatro di Marcello', x:-49.85,z:9, ry:PI*.8, zone:[[0,0,7.5]], fa:function(B){
    teatroVero(B,{r:6, archi:41, ordini:[[.05,1,.72],[1,2,.7]], attico:[2,3.26], sedili:P.marmo, rorc:1.85, scena:[8.5,2,3], frons:2, aule:[2.5,1.5], porticato:6});
    var es=RM.ellisse(2,1.6,14,PI,2*PI).map(function(p){ return [p[0],p[1]-2.6]; });                                                      // l'esedra dietro la scena
    B.striscia(es,0,es,.9,P.travertino,false);
    [-.8,.8].forEach(function(x){ B.tempio(.55,.8,.5,x,-3.5,0,{fronte:4,podio:.2}); });                                                   // i tempietti della Pietà e di Diana
 }},      /* centro e raggio ricavati dal cerchio della facciata curva conservata (OpenStreetMap, via 86217821: raggio di circa 59 m); prima il teatro stava circa 45 m più a nord-est e copriva i due templi */
 /* I due templi a nord del teatro, sui contorni di OpenStreetMap (vie 182282759 e 998844739): Apollo «in circo», detto Sosiano (it.wikipedia) e quello che gli studi successivi a Platner e Ashby
    identificano con Bellona (per loro, nel 1929, il sito di Bellona «is not known with certainty»; it.wikipedia lo pone accanto al tempio di Apollo). Fronte verso nord, verso il circo Flaminio:
    orientamento e alzati sono indicativi. Chiusi come gli altri templi dopo le leggi di Teodosio. */
 {id:'apollo', nome:'Tempio di Apollo Sosiano', x:-47.8,z:.8, ry:PI, zone:[[0,0,2.3]], fa:function(B){ B.tempio(2,3.3,1.5,0,0,0,{fronte:6,lati:9,podio:.4}); }},
 {id:'bellona', nome:'Tempio di Bellona', x:-44.8,z:1.15, ry:PI, zone:[[0,0,2.4]], fa:function(B){ B.tempio(1.6,3.9,1.4,0,0,0,{fronte:6,podio:.4}); }},      // «built with three series of open arcades»: dorico, ionico e un terzo ordine a lesene corinzie, perduto (Platner)
 {id:'laterano', nome:'San Giovanni in Laterano', x:169,z:73, ry:.1, zone:[[0,0,8],[8,0,6],[-11.3,-3.5,2.6]], fa:function(B){
    /* Giro «Basiliche cristiane» (6 dicembre 2026), sulle misure di Krautheimer, Corpus basilicarum V, «Reconstruction» (frasi in src/testi/topografia-fonti.md): navata 18,73 m,
       navatelle 7,94 e 7,69; 99,76 m con l'abside (corda 15,6); navata alta circa 26,6 m con le finestre a 19,2; navatelle alte 15,4 e 8,86 m, le esterne con finestre di 1,60 x 2,95
       col davanzale a 4,15; tre porte nella navata e nessuna nelle navatelle; colonne della navata di granito rosso, 1,10 m, circa 11 m, con la trabeazione. Numero delle finestre,
       finestre della facciata, altezza delle porte e forma dell'atrio sono schema (l'atrio: «No archaeological evidence», ma il Liber Pontificalis lo nomina sotto Adriano I e Leone III).
       In fondo la navatella trasversale bassa («il primitivo transetto»). La facciata resta dov'era (+5), le navate cominciano 0,8 più in qua. */
    B.dentro(.4,0,0,0,function(B){ basilicaCristiana(B,{L:9.2,nv:1.87,hn:2.66,fr:.55,nav:[[.794,1.54],[.769,.886]],
      cler:{n:15,w:.27,h:.4,y:1.92,x0:-4.6+1.5},finNav:[{n:15,w:.15,h:.22,y:1.13},{n:14,w:.16,h:.295,y:.415}],ra:.78,ha:1.63,fa:{n:5,w:.2,h:.42,y:.7},
      porte:[[0,.3,.55],[.58,.18,.42],[-.58,.18,.42]],ff:[[0,1.5,.3,.62],[.4,1.58,.2,.5],[-.4,1.58,.2,.5],[.74,1.58,.2,.5],[-.74,1.58,.2,.5]],
      col:{h:1.1,r:.055,ht:.25,n:3,q:1.35,c:P.granitoRosso},ali:{prof:1.4,h:1.6},
      portico:{d:1.12,w:4.9,n:8,hc:.72,r:.045,h:1.42,sagrato:[3.56,4.8]}}); });      // giro «Basiliche ter» (7 dicembre 2026): Rasponi 1656, ICHNOGRAPHIA (n432), mostra davanti alla facciata un portico semplice («Porticus»), profondo circa 11 m, colonne a circa 7,5 m; Ciampini 1693 (n32) lo mostra a colonne con l'architrave e la facciata con cinque finestre ad arco: tutte e due sono lo stato del XII secolo; Krautheimer V non trova traccia dell'atrio («No archaeological evidence»), il Liber Pontificalis ne usa solo il nome. Altezze schema; il sagrato lastricato tiene il posto dell'atrio (schema)
    B.cilindro(1.2,1.6,-11.3,0,-3.5,P.mattone,null,8).cono(1.3,.7,-11.3,1.6,-3.5,P.coppi,8); }},      // il battistero ottagonale, dov'è oggi (OpenStreetMap): dietro l'abside, verso nord
 /* Il Patriarchio, la residenza del vescovo di Roma accanto alla basilica dal IV secolo (it.wikipedia, «Palazzo del Laterano», che riassume il Liber Pontificalis): verso la metà dell'VIII secolo
    papa Zaccaria vi costruisce un triclinio; Leone III (795-816) un altro, «di ampiezza impressionante», con un'abside a mosaico e altre dieci absidi. Demolito da Sisto V alla fine del Cinquecento.
    Stava a nord della basilica, dove oggi sono il palazzo del Laterano e la Scala Santa (OpenStreetMap: Scala Santa a 178,8, 59,2). Forma e misure sono uno schema: della pianta antica non sappiamo. */
 {id:'patriarchio', nome:'Patriarchio lateranense', x:176.5,z:63, ry:.1, zone:[[0,0,4.2]], fa:function(B){
    patriarchioForma(B,false); }},      // giro «Basiliche cristiane»: corpi attorno al cortile; la torre di Zaccaria dal 745 si scambia per anno (in fondo al file, «Il Patriarchio dal 745»)
 {id:'triclinioleone', nome:'Triclinio di Leone III', x:183,z:61.5, ry:.1, come:'patriarchio', zone:[[0,0,2.4]], fa:function(B){
    /* giro «Basiliche ter» (7 dicembre 2026): la forma della ICHNOGRAPHIA di Rasponi (1656, n432), «Triclinium S. Leonis III»: una sala lunga circa 24 m, larga 13,5, che a sud
       (verso la basilica) finisce in tre absidi attorno a una campata quadrata, larga coi lobi circa 22 m. Riportata sulla scena, la tavola la mette 30-40 m più a ovest, dove sta il
       palazzo schematico del modello: il posto resta quello di prima (detto in scheda). Altezze schema. Coordinate locali: x verso est, z verso sud. */
    var I=P.intonaco, zb=.45;
    B.scatola(1.35,1.6,1.9,0,0,0,I).falde(1.95,.4,1.45,0,1.6,0,P.coppi,PI/2,I);                              // la sala e, in fondo a sud, la campata quadrata
    [[0,.95,.55],[.675,zb,.48],[-.675,zb,.48]].forEach(function(c){ B.cilindro(c[2],1.3,c[0],0,c[1],I,null,12).cono(c[2]+.04,.3,c[0],1.3,c[1],P.coppi,12); });      // le tre absidi, a sud, a est e a ovest
    B.aperture(-.605,-.9,-.605,-.1,3,.85,.32,.15).aperture(.605,-.1,.605,-.9,3,.85,.32,.15);               // finestre dei fianchi (schema)
 }},
 /* La Curia (aula alta e stretta, 27 x 18 m, rifatta da Diocleziano dopo l'incendio del 283) e, dal 630 circa, la stessa aula come chiesa di Sant'Adriano (Liber Pontificalis, vita di Onorio I).
    Stessa posizione e orientamento che aveva dentro i Fori (inForo). Separate il 23 novembre 2026 perché si vedesse il cambio (l'utente: «la Curia falla più carina… non c'erano dei bronzi?»
    e, per la chiesa, «ricostruiscila più spoglia»). Della Curia: la facciata di mattoni rivestita di stucco a finti blocchi, con lo zoccolo di lastre di marmo, la cornice e il frontone,
    tre finestre e la porta con i battenti di bronzo, che dal 1660 stanno in San Giovanni in Laterano: quindi c'erano ancora nella chiesa. Il portichetto davanti è discusso; le statue
    di bronzo sul frontone sono come le mostrano le monete con la Curia di Augusto (un'immagine più antica: qui indicativa). La chiesa: le stesse mura, tetto di coppi, niente portico né statue. */
 /* Il Pantheon chiesa di Santa Maria ad Martyres (13 maggio 609): una croce in cima al frontone del pronao (23 novembre 2026, richiesta dell'utente). La croce è indicativa: che ci fosse
    e come fosse non è scritto nelle fonti lette. Stessa posizione e orientamento del Pantheon. */
 {id:'pantheonchiesa', x:-70,z:-68, ry:PI, come:'pantheon', zone:[], fa:function(B){
    B.scatola(.07,.5,.07,0,2.4,5.18,P.oro).scatola(.28,.07,.07,0,2.72,5.18,P.oro);
 }},
 /* La Curia prima dell'incendio del 283, al tempo di Carino (voce «Curia Julia» della Wikipedia inglese): la sua forma non è nota, qui è la stessa aula con un portichetto. Brucia nel 283 e,
    ancora bruciata, si vede nel 284; dal 285 al suo posto sale la Curia di Diocleziano (23 novembre 2026, l'utente: «se la Curia è bruciata e viene ricostruita da Diocleziano fallo vedere») */
 /* nome sulla scena (27 novembre 2026; l'utente aveva preso la Curia per i Rostri: fra il 285 e il 630 l'aula non aveva un nome suo); la scheda è quella di Sant'Adriano, che racconta la Curia.
    ey: il nome sta appena sopra il tetto, non a 70 m come gli altri: a mezza distanza «Rostri», alto sopra la tribuna, finiva sulla Curia. Lo stesso per Rostri, Sant'Adriano e i due archi. */
 /* 5 dicembre 2026 (giro 2 bis): Curia, statue e Sant'Adriano girati sul contorno dei resti (OpenStreetMap, relazione 1841079: la fronte guarda a sud-ovest, verso il Comizio,
    e il lato lungo corre a 50 gradi da est verso sud), cioè 30 gradi rispetto all'asse del Foro che avevano prima; il centro è quello del contorno. La pietra nera del Comizio
    sta sull'asse della fronte, come dice Platner e Ashby («opposite the front of the curia Iulia, and orientated with it»). Misure dell'aula invariate (quelle della fonte). */
 {id:'curiaantica', nome:'Curia', ey:3.5, x:.805,z:-5.13, ry:-.867, come:'fori', zone:[], fa:function(B){
    curiaAula(B,P.coppi); curiaScala(B,.9);      // 29 novembre 2026: tetto di coppi (prima di bronzo, giallo acceso: nessuna fonte letta dice di che cosa fosse coperto) e una scala a gradini al posto del blocco di 2,5 m che sembrava una lastra staccata
 }},
 {id:'curia', nome:'Curia', ey:3.5, x:.805,z:-5.13, ry:-.867, come:'fori', zone:[], fa:function(B){
    curiaAula(B,P.coppi);      // 29 novembre 2026: coppi, come sopra
    [-1,1].forEach(function(s){ B.scatola(.66,.85,.04,s*.55,0,CURIA_F+.01,P.marmo); }); B.scatola(      /* lo zoccolo di marmo ai due lati della porta (29 novembre 2026: prima copriva anche la porta) */CURIA_W+.1,.1,CURIA_D+.06,0,2.32,0,P.travertino);      // «the lower part of the front wall was decorated with slabs of marble»; la cornice di mattoni su mensole di travertino, «coated with stucco», tutt'attorno
    B.scatola(.5,.1,.05,0,.84,CURIA_F+.02,P.marmo);                                                                                  // l'architrave della porta, con l'iscrizione del prefetto
    curiaScala(B,.9);      // la scala davanti alla porta; il portichetto che c'era prima è tolto: la voce letta non lo nomina
 }},
 /* Le statue di bronzo sul frontone della Curia, a parte dal 25 novembre 2026: sono già un'ipotesi (le monete con la Curia di Augusto) e nel modello spariscono nel 455,
    quando i Vandali portano via i bronzi (Procopio, Guerre III 5). Scelta dichiarata nella scheda dei Fori. */
 {id:'curiastatue', x:.805,z:-5.13, ry:-.867, come:'fori', zone:[], fa:function(B){
    B.scatola(.12,.34,.12,0,3.0,1.25,P.bronzo).scatola(.1,.26,.1,-.88,2.4,1.25,P.bronzo).scatola(.1,.26,.1,.88,2.4,1.25,P.bronzo);      // statue di bronzo sul frontone
 }},
 {id:'santadriano', nome:"Sant'Adriano (la Curia)", etichetta:"Sant'Adriano", ey:3.9, x:.805,z:-5.13, ry:-.867, come:'fori', zone:[], fa:function(B){
    /* 24 novembre 2026 (segnalato nelle prove delle infografiche: nel 700 era «una scatola bianca senza dettagli»). È la stessa aula della Curia: la cornice, l'architrave della porta
       e i battenti di bronzo, che dal 1660 stanno in San Giovanni in Laterano e quindi c'erano ancora nella chiesa. Niente statue sul frontone e niente portichetto; tetto di coppi e la croce.
       29 novembre 2026 (l'utente: «La Curia nella chiesa … fai una verifica con le fonti»): fino a oggi qui la facciata era di mattoni a vista; ora è intonacata come la Curia, con le
       lastre di marmo in basso. Platner e Ashby, Curia Iulia: «The brick facing of the exterior and cornice were coated with stucco to represent marble»; Hülsen, Il Foro Romano
       (1905), cap. XIX «Curia Julia», p. 99: dello stucco «nel secolo XVI, come dimostrano parecchi disegni del tempo, rimanevano ancora molti avanzi»; l'incisione di Giovannoli del 1616 mostra ancora
       file di finti blocchi sotto la cornice. Quindi nel VII-IX secolo lo stucco c'era. Delle lastre di marmo nessuna fonte letta dice quando sparirono: restano, con la patina
       (regola del modello per ciò che è in uso), scelta detta nella scheda. L'abside di Onorio resta di mattoni: nessuna fonte letta dice se fosse intonacata. */
    curiaAula(B,P.coppi);
    [-1,1].forEach(function(s){ B.scatola(.66,.85,.04,s*.55,0,CURIA_F+.01,P.marmo); });                                                   // le lastre di marmo ai lati della porta, come nella Curia
    B.scatola(CURIA_W+.1,.1,CURIA_D+.06,0,2.32,0,P.travertino).scatola(.5,.1,.05,0,.84,CURIA_F+.02,P.marmo);                         // la cornice tutt'attorno e l'architrave della porta (misure della Curia rifatte il 29 novembre 2026)
    curiaScala(B,.9);      // la stessa scala: la voce dice che dopo il 630 si seppellivano corpi «in the concrete core of the steps», quindi i gradini c'erano ancora
    B.scatola(.07,.5,.07,0,2.9,CURIA_F-.06,P.oro).scatola(.28,.07,.07,0,3.22,CURIA_F-.06,P.oro);                                      // la croce sul frontone
    /* L'abside: la chiesa «was founded in the curia by Honorius I (625‑638; LP LXXII.6), who added the apse» (Platner e Ashby, Curia Iulia, riletta il 25 novembre 2026). Il passo
       non dice su quale muro né quanto fosse grande, né se sporgesse fuori dall'aula: qui sta sul muro di fondo, di fronte alla porta che resta in uso, e sporge (raggio di 5 m,
       alta 16): scelta dichiarata nella scheda. Fino al 630 l'aula è la Curia, senza abside. */
    B.cilindro(.5,1.6,0,0,-CURIA_F-.12,P.mattone,null,16).cupola(.52,0,1.6,-CURIA_F-.12,P.coppi,.55);      // 29 novembre 2026: segue il muro di fondo, ora a 12,6 m dal centro
 }},
 {id:'pietro', nome:'San Pietro', x:-259,z:-108, ry:0, zone:[[0,0,9],[10,0,7]], et:1, fa:function(B,fase){
    sanPietro(B,fase);      // fase 0 e 1: l'atrio prima dei portici laterali e il loro cantiere (si scambia la geometria per anno, in fondo al file, «San Pietro prima del 500»)
    B.scatola(5.4,.07,7.2,13.7,0,0,P.selce).scatola(5.4,.1,.5,13.7,0,3.4,P.travertino).scatola(5.4,.1,.5,13.7,0,-3.4,P.travertino);      // il sagrato lastricato davanti all'atrio, dove si raccolgono i pellegrini
 }},
 {id:'tegolepietro', x:-259,z:-108, ry:0, come:'pietro', fa:function(B){ tegolePietro(B); }},      // dal 630: le tegole di bronzo di Onorio I sopra i tetti della basilica
 /* L'obelisco del circo di Nerone (Caligola, anno 40) resta in piedi accanto alla rotonda di Sant'Andrea (it.wikipedia, Obelisco Vaticano): c'è da prima della basilica.
    Posizione originale dalla targa in piazza dei Protomartiri Romani (OpenStreetMap, nodo 13308484173, «Original Obelisk Position»). */
 {id:'obeliscovaticano', nome:'Obelisco vaticano', x:-258.3,z:-101.1, ry:0, come:'pietro', zone:[[0,0,.8]], fa:function(B){
    B.scatola(.5,.3,.5,0,0,0,P.travertino).cilindro(.2,2.29,0,.3,0,P.granitoVaticano,.12,4).cono(.13,.245,0,2.59,0,P.granitoVaticano,4);      // 3 dicembre 2026: «a monolith of red granite, without hieroglyphs, 25.36 metres in height» (Platner e Ashby, Obeliscus Vaticanus): prima era color sabbia e alto 26,5 m; la tinta dalle fotografie di Wikimedia Commons
 }},
 /* 3 dicembre 2026, il Vaticano prima della basilica (fonti e tabella in coda a src/testi/topografia-fonti.md, «Il Vaticano prima della basilica e la via Cornelia»).
    Il circo di Gaio e Nerone: Platner e Ashby, Circus Gai et Neronis: «The axis of the circus ran east and west», «the carceres were at the east end, toward the Tiber, flanked by two towers
    placed unsymmetrically», largo 90 m per Grimaldi e 111,50 per Cerrati; «the south wall and the two southernmost rows of columns of the church were built on the three parallel north walls
    of the circus». Qui la spina passa per il posto vero dell'obelisco e i tre muri nord stanno sotto il muro sud e le due file di colonne più a sud della basilica del modello: ne viene una
    larghezza di 114 m, vicina a quella di Cerrati. La lunghezza (215 m) e la spina vengono dalla pianta di Lanciani (Pagan and Christian Rome, p. 127), riportata sulla basilica del modello;
    Lanciani mette la curva a est, Platner i carceres a est: seguiamo Platner. Altezze, muri radiali e torri sono schema. Il circo è in due pezzi: la metà nord sparisce nel 320, quando
    il cantiere di Costantino la usa come fondazione; la metà sud con la spina resta in rovina. */
 {id:'circonerone', nome:'Circo di Gaio e Nerone', etichetta:'Circo di Nerone', x:-258.05,z:-101.1, ry:0, libere:[[0,2.95,[11.1,3.05]]], fa:function(B){ circoNerone(B,1); }},
 {id:'circoneronenord', x:-258.05,z:-101.1, ry:0, libere:[[0,-2.95,[11.1,3.05]]], fa:function(B){ circoNerone(B,-1); }},
 /* La necropoli lungo la via: «mausolei in laterizio disposti lungo una via funeraria», i più antichi «sulla fila a nord della strada», «quelli del lato sud, più tardi, sono del
    III secolo», sotto la navata centrale (Turismo Roma, Tomba di San Pietro, Necropoli Vaticana); Lanciani: la via Cornelia «ran parallel with the north side of the circus», con le
    tombe pagane lungo i suoi bordi. Numero, misure e altezze dei mausolei sono schema. Dal 320 il cantiere li interra: nel modello affondano fino al 326. */
 {id:'necropolivaticana', nome:'Necropoli del Vaticano', etichetta:'Necropoli', x:-256.5,z:-107.9, ry:0, libere:[[0,0,[8.9,1.3]]], fa:function(B){ necropoliVaticana(B); }},
 /* ---- costruiti durante la storia, in ordine di data ---- */
 {id:'sole', nome:'Tempio del Sole', x:-30,z:-106, ry:.16, zone:[[0,0,9],[0,11.6,5]], fa:function(B){
    /* Dai disegni di Palladio, attribuiti al tempio da Hülsen (incerto): un cortile grande di 130 x 90 m con al centro una rotonda di 25 m circa, la cella di 10 e sedici colonne;
       sullo stesso asse una sala quadrata di 15 m e un primo cortile di 55 x 75 m con due emicicli (en.wikipedia, da Richardson). Che il cortile minore stia a sud è una nostra scelta; gli emicicli non sono disegnati. */
    portico(B,8,13,0,0,0,1.2); B.cilindro(1.25,.3,0,.1,0,P.travertino,null,24).cilindro(.5,1.7,0,.4,0,P.marmo,null,16).cilindro(1.2,.16,0,1.9,0,P.marmo,null,24).cupola(1.2,0,2.06,0,P.bronzo,.5);
    for(var k=0;k<16;k++) B.cilindro(.07,1.5,1.12*Math.cos(k*.3927),.4,1.12*Math.sin(k*.3927),P.marmo,.06,7);
    B.scatola(1.5,1.6,1.5,0,0,7.25,P.mattone).falde(1.6,.4,1.6,0,1.6,7.25,P.coppi,0,P.mattone);
    portico(B,5.5,7.5,0,0,11.75,1.2);
 }},
 /* 27 novembre 2026, voce riletta per intero e confronto con una fotografia: le colonne ora stanno in mezzo ai piloni (prima a ±0,4 e ±1,2, fuori centro), l'arco è girato come il
    suo contorno su OpenStreetMap (way 23590989, rettangolo di 25,3 x 6,9 m: ry -0,23, prima -0,3). La voce dice anche che la strada che parte di qui verso il Circo «did not, however,
    run through it» e che fornici e spiazzo erano lastricati di travertino. Dal 27 novembre 2026 (sera) la via Appia del modello (src/roma/genera.mjs) passa accanto all'arco, dal
    lato del Palatino (il lato è una scelta), e qui non c'è più la strozzatura; lo spiazzo lastricato non è disegnato. */
 {id:'arcocostantino', nome:'Arco di Costantino', x:44.5,z:30.4, ry:-.23, zone:[[0,0,3]], fa:function(B){
    /* Rifatto il 23 novembre 2026 (Platner e Ashby, Arcus Constantini): «21 metres high, 25.70 wide, and 7.40 deep; the central archway is 11.50 high and 6.50 wide, and the two
       lateral arches are 7.40 metres high and 3.36 wide»; «eight fluted Corinthian columns of giallo antico» su piedistalli; «eight statues of Dacians in pavonazzetto… standing on
       the cornice in front of the attic, each above one of the giallo antico columns»; nell'attico l'iscrizione e otto rilievi rettangolari; sopra i fornici laterali, quattro tondi
       per facciata. I fornici ora sono aperti. Dei rilievi si vede solo dove stanno; se in cima ci fosse una quadriga la voce non lo dice: non c'è. */
    muroForato(B,2.57,1.5,.74,[[0,.65,1.15],[-.8,.336,.74],[.8,.336,.74]],P.marmo);
    B.scatola(2.69,.14,.86,0,1.5,0,P.marmo).scatola(2.57,.46,.74,0,1.64,0,P.marmo).scatola(2.63,.05,.8,0,2.08,0,P.marmo);                          // cornice, attico, coronamento
    [1,-1].forEach(function(q){ var z=q*.375, ry=q>0?0:Math.PI;
      [-1.13,-.48,.48,1.13].forEach(function(x){ B.scatola(.2,.4,.2,x,0,q*.47,P.marmo).colonne(x,q*.47,x,q*.47,1,.98,.058,.4,P.sabbia).scatola(.22,.14,.22,x,1.5,q*.47,P.marmo);      // piedistallo, colonna di giallo antico, il suo tratto di trabeazione
        uomo(B,x,1.64,q*.49,1.55,P.marmo,ry); });                                                                                                  // i Daci
      B.scatola(.68,.36,.02,0,1.69,z,P.travertino); [-.98,-.62,.62,.98].forEach(function(x){ B.scatola(.3,.36,.02,x,1.69,z,P.travertino); });    // l'iscrizione e i rilievi dell'attico
      [-.9,-.7,.7,.9].forEach(function(x){ disco(B,.085,.02,x,.98,z,ry,P.travertino); });                                                         // i tondi
      B.scatola(.5,.1,.02,-.8,1.16,z,P.travertino).scatola(.5,.1,.02,.8,1.16,z,P.travertino); });                                                 // il fregio basso sopra i fornici laterali
 }},
 {id:'termecostantino', nome:'Terme di Costantino', x:21.5,z:-65.9, ry:-.2, sc:.45, zone:[[0,.33,[2,2.9],2.8]], libere:[[0,.33,[2,2.9],3.4]], fa:function(B){      /* libere (29 novembre 2026): una casa a nord toccava con un angolo il piano murato; ora il centro di una casa resta circa 3 unità oltre il muro */      // senza peribolo: il corpo occupa tutto lo spazio fra le strade, davanti si apre un'area chiusa a nord da una linea curva (Platner). Misure schematiche
    /* «Because the baths were built on a side-hill, it was necessary to make an artificial level» (Platner e Ashby, Thermae Constantinianae, letta il 25 novembre 2026): qui un piano
       murato che scende fino al pendio a est e a sud; prima la zona sfumava su 70 m e le terme stavano su un cumulo. La scala che dal lato ovest scendeva verso il Campo Marzio
       («a magnificent flight of steps») non c'è: nel modello il lato ovest sta alla quota della cima del colle. Le misure del piano sono quelle dell'edificio (qui si conta in unità
       scalate di 1/0,45). */
    B.scatola(21.4,7.94,25.6,0,-7.8,.7,P.mattone).scatola(21.5,.111,25.7,0,.06,.7,P.selce);      // 4 dicembre 2026: il muro finisce dentro il lastricato, non più alla sua quota; il lastricato sta 5 cm sopra il suolo spianato al suo piano
    /* 27 novembre 2026, pianta propria (prima la stessa delle altre terme in piccolo): «The frigidarium seems to have had its longer axis north and south instead of east and west,
       and behind it were tepidarium and caldarium both circular in shape. Because of the comparative narrowness of the building, the ordinary arrangement of the anterooms on each
       side of the caldarium was not carried out» (Platner e Ashby, Thermae Constantinianae). Qui in fila da nord a sud: frigidarium lungo, tepidarium e caldarium tondi; ai lati
       del frigidarium due ali di sale, nessuna sala ai lati del caldarium; l'ingresso al centro del lato nord. Misure e altezze: schema (unità della maglia, scalate di 0,45). */
    var I=P.intonaco, k, z;
    B.scatola(6,7.5,8,0,0,-2,I); for(k=0;k<3;k++) B.falde(6.1,1.2,8/3,0,7.5,-2-8/3+k*8/3,P.coppi,0,I);                     // il frigidarium, lungo da nord a sud, a tre crociere
    B.falde(8.1,1,6.1,0,7.5,-2,P.coppi,PI/2,I);
    B.aperture(3,2,3,-6,3,4.6,2.2,1.6).aperture(-3,-6,-3,2,3,4.6,2.2,1.6);                                                    // i finestroni sopra le ali
    B.scatola(3.2,5.2,1,0,0,-6.2,I).vano(0,0,-6.72,-1,0,1.8,3.6).falde(3.3,.9,1.1,0,5.2,-6.2,P.coppi,0,I);                   // l'ingresso al centro del lato nord
    B.cilindro(2.4,6,0,0,4.5,I,null,18).cupola(2.4,0,6,4.5,I,.6);                                                             // il tepidarium tondo
    B.cilindro(3.4,7,0,0,9.8,I,null,24).cupola(3.4,0,7,9.8,I,.6);                                                             // il caldarium tondo, a sud
    var cal=RM.ellisse(3.4,3.4,14,0,PI).map(function(p){ return [p[0],p[1]+9.8]; }); B.fornici(cal,1,2.3,.5,1,false).fornici(cal,4,2,.5,1,false);
    [-1,1].forEach(function(s){ B.scatola(6.3,4.4,10,s*6.15,0,-1,I);                                                           // le due ali di sale ai lati del frigidarium
      for(z=-6;z<4;z+=2.5) B.falde(6.4,.9,2.46,s*6.15,4.4,z+1.25,P.coppi,0,I);
      B.aperture(s*9.3,s>0?4:-6,s*9.3,s>0?-6:4,5,1,1.8,.9); B.aperture(s>0?9.3:-3,-6.01,s>0?3:-9.3,-6.01,3,1,1.8,.9); });
    var cv=RM.ellisse(10,6,16,PI,2*PI).map(function(p){ return [p[0],p[1]-6]; });
    B.striscia(cv,.16,cv,1.2,P.mattone,false);
 }},
 /* I Dioscuri del Quirinale (27 novembre 2026): i due gruppi colossali di marmo, ciascuno un giovane accanto a un cavallo che s'impenna. Platner e Ashby, Thermae Constantinianae: nel
    restauro del 443 «it is probable that the colossal statues of the Dioscuri and horses, now in the Piazza del Quirinale, were set up within the thermae». Dal 443 quindi, con la
    riserva della fonte; dove, dentro le terme, la fonte non lo dice: qui nello spiazzo chiuso dalla linea curva davanti all'ingresso nord (scelta). Misure: la fonte dice solo
    «colossal»; qui figure alte circa 5,5 m (schema). Le figure sono quelle delle statue del modello (uomo, cavallo), non copie dei gruppi veri. Stessa quota delle terme (come). */
 {id:'dioscuri', nome:'Dioscuri del Quirinale', etichetta:'Dioscuri', x:22.349,z:-70.09, ry:-.2, come:'termecostantino', zone:[], fa:function(B){
    var y=.072, M=P.marmo, B0=B;                                                                                      // il piano delle terme (0,16 x 0,45)
    B=Object.create(B0); B.geo=function(g,c){      // marmo bianco col tipo delle statue (P.statua), come il Marforio
      if(!g.attributes.color){ var n=g.attributes.position.count, a=new Float32Array(n*3); for(var i=0;i<n;i++){ a[i*3]=M.r; a[i*3+1]=M.g; a[i*3+2]=M.b; } g.setAttribute('color',new THREE.BufferAttribute(a,3)); }
      return B0.geo.call(this,g,P.statua); };
    [-1,1].forEach(function(q){ var x=q*1.35;
      B.scatola(1.05,.28,.75,x,y,0,P.marmo);                                                                          // il basamento
      cavallo(B,x-q*.12,y+.28,.05,PI+q*.25,2.9,P.statua);                                                             // il cavallo, rivolto verso l'esterno dello spiazzo
      uomo(B,x+q*.3,y+.28,-.05,2.95,P.statua,PI-q*.3);                                                                // il giovane accanto, verso il centro
    });
 }},
 {id:'croce', nome:'Santa Croce in Gerusalemme', x:253.3,z:47.6, ry:2.72, zone:[[0,0,4]], fa:function(B,fase){
    var L=AULA_L, W=AULA_W, H=AULA_H;                                                          // l'aula del palazzo Sessoriano (aulaSess, dopo saleSessorio): un vano solo, misure di fuori di Krautheimer, non una basilica a navate
    /* giro «Basiliche ter» (7 dicembre 2026): i due muri di traverso dentro l'aula, Krautheimer, Corpus I (testo e fig. 117): spessi 0,90 m, alti fino a 18,25 m sul pavimento di
       oggi, ognuno su tre archi, uno maggiore in mezzo e due minori ai fianchi, con le imposte a 10,35 m; sostegni a colonne di 88 cm, due affiancate dove l'arco di mezzo incontra
       quelli dei lati e una contro il muro; i muri stanno a 13,20 m dalla facciata e a 12,85 m dall'abside (Krautheimer, nel fascicolo src/testi/dossier/sessorio.md, sezione 4;
       fino al 10 dicembre 2026 12,85 da tutte e due) e lasciano in mezzo una campata più stretta. Krautheimer li data «verso il 350»: nel modello
       dal 350 (prima l'aula è vuota). Dalla porta di mezzo, aperta, si vede la prima campata fino al primo muro di traverso; più in là l'aula è buia (il fondo della quinta).
       Larghezza degli archi minori (3,54 m: lettura incerta dell'OCR) e altezza delle colonne: schema. Coordinate: la facciata a +x (verso ovest-nord-ovest), l'abside a -x.
       10 dicembre 2026 (Sessorio, punto 5): muri spessi 1,48 m (prima 1 m) e dentro largo 21,8 m: posti delle colonne e degli archi minori allargati nella stessa proporzione. */
    var aperta=fase===2, tardo=fase==null||aperta, e=.148, zi=W/2-e, xa=L/2-e-1.32-.045, xq=xa-.05, q=L/2-xq, kz=zi;      // aperta: senza tetto (650-725; in fondo al file, «Santa Croce senza tetto»)
    if(!aperta){ B.scatola(L/2+xq,H,W,(xq-L/2)/2,0,0,P.mattone).falde(L,.42,W+.12,0,H,0,P.coppi,0,P.mattone);              // l'aula piena oltre il primo muro di traverso, e il tetto
      [1,-1].forEach(function(s){ B.scatola(q-e,H,e,xq+(q-e)/2,0,s*(zi+e/2),P.mattone); });                      // i muri lunghi della prima campata, fino alla facciata
      B.scatola(q,.04,2*zi,xq+q/2,0,0,P.marmo).quad([xq,H-.01,-zi],[L/2-e,H-.01,-zi],[L/2-e,H-.01,zi],[xq,H-.01,zi],P.mattone); }      // pavimento e soffitto
    else santaCroceAperta(B,L,H,e,zi,kz);      // senza tetto: i muri lunghi, il muro dell'abside con l'arco, il pavimento, il secondo muro di traverso, le finestre viste da dentro
    B.dentro(L/2-e/2,0,0,PI/2,function(B){ parete(B,-W/2,W/2,e,0,H,[[0,.2,0,.53]],P.mattone); });             // la facciata, con la porta di mezzo aperta (girato: la x del muro va verso -z)
    if(!aperta) B.quad([xq+.003,.04,-zi],[xq+.003,.04,zi],[xq+.003,H-.01,zi],[xq+.003,H-.01,-zi],P.ombra);                 // più in là l'aula è buia
    if(tardo){ var ys=1.035, m=.75, l=.354, AR=[[0,m,ys-m*.3,ys+m/2],[.732*kz,l,ys-l*.3,ys+l/2],[-.732*kz,l,ys-l*.3,ys+l/2]];
      B.dentro(xa,0,0,PI/2,function(B){ parete(B,-zi,zi,.09,ys,1.825,AR,P.mattone); });                       // il muro di traverso sopra le imposte, coi tre archi
      [.42,.51,.955,-.42,-.51,-.955].forEach(function(z){ B.colonne(xa,z*kz,xa,z*kz,1,ys-.04,.044,.04,P.granito); });      // le colonne: due affiancate a ogni incontro, una contro il muro
      if(aperta){ var xb=-L/2+e+1.285+.045; B.dentro(xb,0,0,PI/2,function(B){ parete(B,-zi,zi,.09,ys,1.825,AR,P.mattone); });      // senza tetto si vede anche il secondo muro di traverso, a 12,85 m dall'abside (Krautheimer)
        [.42,.51,.955,-.42,-.51,-.955].forEach(function(z){ B.colonne(xb,z*kz,xb,z*kz,1,ys-.04,.044,.04,P.granito); }); } }
    aulaSess(B,true);      // i fianchi (archi chiusi da porte, finestre, cornice) e i due lati corti
    if(!aperta) B.cilindro(.748,1.9,-L/2,0,0,P.mattone,null,14).cono(.79,.45,-L/2,1.9,0,P.coppi,14);    // l'abside aggiunta quando l'aula diventa chiesa: muro «senza finestre» alto 19 m (Krautheimer, Corpus I, p. 177; prima 17,5); raggio 7,48 m come prima (W*.34 con la larghezza di prima)
    else { B.geo(new THREE.CylinderGeometry(.748,.748,1.9,14,1,true,PI,PI).translate(-L/2,.95,0),P.mattone);      // senza tetto: dell'abside solo la metà fuori dall'aula (la metà dentro era nascosta nell'aula piena)
      B.geo(new THREE.SphereGeometry(.748,10,4,-PI/2,PI,0,PI/2).translate(-L/2,1.12,0),P.mattone).geo(new THREE.ConeGeometry(.79,.45,14,1,false,PI,PI).translate(-L/2,2.125,0),P.coppi).tri([-L/2,1.9,.79],[-L/2,1.9,-.79],[-L/2,2.35,0],P.mattone); }      // il catino dall'imposta a 11,20 m (Krautheimer), sotto il suo tetto, che resta: si appoggia sul catino di muratura (come per le volte, TETTO)
    /* la facciata (giro «Basiliche bis», 7 dicembre 2026), Krautheimer, Corpus I, pp. 174-175: in alto cinque finestre larghe 2,65 m, a 1,45 m l'una dall'altra, alte come quelle dei
       fianchi; in basso cinque aperture strette, larghe quasi 2 m con la piattabanda a 5,30 m, che nell'aula erano finestre e non porte. Quale diventò porta quando l'aula fu fatta
       chiesa la fonte non lo dice: nel modello quella di mezzo, abbassata fino a terra (scelta); le altre restano finestre da 2 m da terra. Prima c'erano una porta di 4,5 x 9 m e una
       finestra, senza fonte. Dal giro «Basiliche ter» la porta di mezzo è aperta e dentro si vedono i muri di traverso (più sopra). Le finestre e le aperture basse le disegna aulaSess. */
    B.dentro(0,0,0,SESS_AR-2.72,function(B){ var Y0=RM.hGrezza(253.3,47.6)-.1; saleSessorio(B,Y0); corpiSessSE(B,Y0); });      // giro B bis: le sale del palazzo attorno all'aula, che restano con la chiesa; dal 330 anche la cappella di Sant'Elena e il vano absidato
 }},
 /* San Lorenzo: la basilica di Costantino è un'aula cimiteriale a forma di circo, 99 x 35 m, 98,60 x 35,50 m per Krautheimer, parallela alla basilica attuale e circa 28 m a sud del suo fianco; la facciata, a est, cade all'altezza dell'ingresso sud della chiesa di Pelagio e il corpo si allunga verso ovest (Corpus Basilicarum II, pp. 116-117);
    nel 580 Pelagio II costruisce sopra la tomba una chiesa più piccola, a gallerie, con l'abside a ovest: è il presbiterio della basilica attuale. */
 {id:'lorenzo', nome:'San Lorenzo, la basilica maggiore', x:296,z:-104.4, ry:.35+PI, zone:[[0,0,6]], fa:function(B){
    var L=9.9, W=3.55, Ln=L-(W-1.9), pr=function(w){ return RM.stadio(L-(W-w),w,8,10); }, est=pr(W), nav=pr(1.9), x1=Ln/2-.95;
    B.striscia(est,0,est,1,P.mattone).striscia(est,1,nav,1.35,P.coppi).striscia(nav,1.35,nav,2.1,P.mattone);                  // navatella che gira attorno all'abside, come nelle altre basiliche a circo
    B.falde(x1+Ln/2,.5,2,(x1-Ln/2)/2,2.1,0,P.coppi,0,P.mattone).cono(1,.5,x1,2.1,0,P.coppi,14);
    B.fornici(est,.35,.45,.4,1,false).fornici(nav,1.5,.42,.4,1,false);
    B.vano(-L/2-.03,0,0,0,-1,.5,.95);
 }},
 {id:'lorenzopelagio', nome:'San Lorenzo, la chiesa di Pelagio II', x:299.5,z:-111.6, ry:.35, zone:[[0,0,3]], fa:function(B){
    var L=3.2;
    B.scatola(L,1.95,.95,0,0,0,P.mattone).falde(L,.4,1.05,0,1.95,0,P.coppi,0,P.mattone);                                      // navata alta quasi venti metri
    [-1,1].forEach(function(q){ B.scatola(L,1.35,.58,0,0,q*.76,P.mattone).scatola(L+.06,.1,.62,0,1.35,q*.76,P.coppi); });      // navatelle a due piani: sopra, le gallerie
    [1,-1].forEach(function(q){ var a=-q*(L/2-.2), b=q*(L/2-.2); B.aperture(a,q*1.05,b,q*1.05,6,.85,.38,.24).aperture(a,q*.475,b,q*.475,6,1.5,.34,.22); });
    B.cilindro(.45,1.5,-L/2,0,0,P.mattone,null,12).cono(.48,.4,-L/2,1.5,0,P.coppi,12);
    B.vano(-.3,0,1.08,1,0,.44,.8);                                                                                            // l'ingresso sul fianco sud
 }},
 /* Sant'Agnese. La basilica di Costantina è un'aula cimiteriale a forma di circo: OpenStreetMap (way 23944398, «Basilica costantiniana di S. Agnese») ne dà il fianco nord-est, larghezza 41 m,
    asse a 40° e la curva dell'abside a nord-ovest; quel contorno si ferma dopo 79 m, ma il mausoleo, attaccato al fianco sud-ovest, sporge oltre, quindi l'aula era più lunga:
    la si porta a 98 m, misura ricordata da Krautheimer e qui non riletta (ipotesi). Abbandonata probabilmente nel VII secolo (it.wikipedia, Complesso monumentale di Sant'Agnese). */
 {id:'agnese', nome:"Sant'Agnese, la basilica di Costantina", x:265.6,z:-340.3, ry:2.449, zone:[[-3.2,0,2.4],[0,0,2.4],[3.2,0,2.4]], fa:function(B){
    var L=9.8, W=4.1, wn=2.2, Ln=L-(W-wn), pr=function(w){ return RM.stadio(L-(W-w),w,8,10); }, est=pr(W), nav=pr(wn), x1=Ln/2-wn/2;
    B.striscia(est,0,est,1,P.mattone).striscia(est,1,nav,1.35,P.coppi).striscia(nav,1.35,nav,2.1,P.mattone);                  // navatella che gira attorno all'abside, come a San Lorenzo
    B.falde(x1+Ln/2,.5,wn+.1,(x1-Ln/2)/2,2.1,0,P.coppi,0,P.mattone).cono(wn/2+.05,.5,x1,2.1,0,P.coppi,14);
    B.fornici(est,.35,.45,.4,1,false).fornici(nav,1.5,.42,.4,1,false);
    B.vano(-L/2-.03,0,0,0,-1,.5,.95);
 }},
 /* il mausoleo di Costantina, oggi Santa Costanza: posizione e diametro da OpenStreetMap (way 35306502) */
 {id:'costanza', nome:'Mausoleo di Costantina (Santa Costanza)', x:265.8,z:-334.9, ry:0, sc:.7, zone:[[0,0,2.2]], fa:function(B){
    B.cilindro(2.4,1,0,0,0,P.mattone,null,24).cono(2.5,.4,0,1,0,P.coppi,24).cilindro(1.5,2,0,0,0,P.mattone,null,20).cupola(1.5,0,2,0,P.coppi,.6);
 }},
 /* La chiesa di Onorio I sopra la tomba: «fecit ecclesiam beatae Agne martyris, via Numentana… a solo, ubi requiescit» (Liber Pontificalis, Onorio I, Duchesne I p. 323).
    Pianta da OpenStreetMap (way 205704488): circa 30 x 20 m, asse a 40°, abside a sud-est. Semisotterranea: si entrava dall'alto, sulle gallerie (it.wikipedia). Alzato indicativo. */
 {id:'agneseonorio', nome:"Sant'Agnese, la chiesa di Onorio I", x:278.25,z:-338.5, ry:2.449, zone:[[0,0,2]], fa:function(B){
    var L=3;
    B.scatola(L,1.7,.9,0,0,0,P.mattone).falde(L,.35,1,0,1.7,0,P.coppi,0,P.mattone);
    [-1,1].forEach(function(q){ B.scatola(L,1.2,.55,0,0,q*.72,P.mattone).scatola(L+.06,.1,.6,0,1.2,q*.72,P.coppi); });      // navatelle con le gallerie sopra
    [1,-1].forEach(function(q){ var a=-q*(L/2-.2), b=q*(L/2-.2); B.aperture(a,q*1,b,q*1,6,.75,.34,.22).aperture(a,q*.45,b,q*.45,6,1.3,.3,.2); });
    B.cilindro(.35,1.3,-L/2,0,0,P.mattone,null,12).cono(.38,.35,-L/2,1.3,0,P.coppi,12);
    B.vano(L/2+.03,.85,0,0,1,.4,.7);                                                                                          // l'ingresso in alto, all'altezza delle gallerie
 }},
 /* San Paolo dei tre imperatori: «un edificio a cinque navate, con 80 colonne e un quadriportico» (it.wikipedia), lunga 131 m e larga 65, alta 29,70; transetto alto quanto la navata. Larghezze delle navate indicative. */
 {id:'paolo', nome:'San Paolo fuori le mura', x:-70.1,z:375.7, ry:2.98, zone:[[0,0,10],[8,0,7]], et:1, fa:function(B){
    /* Giro «Basiliche cristiane» (6 dicembre 2026). Pianta, larghezze e altezze come prima (le travi e le tegole del terremoto dell'801, in js/scene-tappe.js, stanno nelle navate).
       Krautheimer, Corpus V: ventuno finestre alte per lato, venti ad arco nelle navate laterali, tre grandi finestre ad arco sulla testata del transetto, un propileo che sporge
       dall'atrio «with its triple portal and two projecting columns». Misure delle finestre, porte, finestre della facciata e la trabeazione delle colonne nella prima campata
       (a San Paolo c'erano gli archi) sono schema. */
    /* Giro «Basiliche ter» (7 dicembre 2026), sulle figure di N. Camerlenghi, St. Paul's Outside the Walls (2018), guardate grandi: pianta e misure verso il 404 (figg. 2.1 e 2.14,
       con la scala), sezioni lungo la navata (2.23, 2.24), spaccato (2.16), l'atrio (2.5). È una ricostruzione moderna di uno studioso: tabella in src/testi/topografia-fonti.md,
       «Basiliche ter». Cambiati: transetto profondo 27 m e lungo 103 m (prima 24 x 72), abside di 14,5 m di raggio (prima 12), navata alta 29 m col tetto a 36,5, navatelle
       col tetto che scende in una sola falda da 22 m contro la navata a 11,4 m sul muro esterno (prima 20 e 14 m), nessuna finestra sul muro della navatella interna (la
       figura non ne ha), due file di tre finestre in facciata, finestroni del transetto da 14,3 a 22,7 m; atrio di 73 x 64,5 m (prima 53 x 53) coi portici ad archi su
       colonne di 7,2 m. Restano dov'erano facciata, asse e navate: il terremoto dell'801 (js/scene-tappe.js) cade nelle navate. Gli occhi sopra i finestroni del transetto
       non sono disegnati (un vano tondo non c'è nel costruttore). */
    basilicaCristiana(B,{L:12,nv:2.4,hn:2.9,fr:.75,nav:[[1,1.66,2.19],[1,1.14,1.63]],cler:{n:21,w:.24,h:.41,y:2.2,x0:-3.3},
      finNav:[null,{n:20,w:.23,h:.45,y:.5,x0:-3.2}],ra:1.45,ha:2.35,fa:{n:5,w:.3,h:.6,y:.9},
      porte:[[0,.4,.75]],porteNav:[.22,.5],ff:[[0,1.56,.33,.45],[.72,1.56,.33,.45],[-.72,1.56,.33,.45],[0,2.25,.33,.41],[.72,2.25,.33,.41],[-.72,2.25,.33,.41]],
      col:{h:1.0,r:.055,ht:.12,n:3,q:1.35,c:P.marmo,archi:true},transetto:{prof:2.7,lung:10.3,h:2.85,fin:{n:3,w:.48,h:.84,y:1.43}},      // archi (7 dicembre 2026): le colonne della navata reggevano archi (Krautheimer; Piranesi, «Spaccato interno della Basilica di S. Paolo», 1746)
      atrio:{d:7.3,w:6.45,m:1.12,hc:.72,r:.035,ia:.376,archi:true,hm:1.2,wi:1.7,hi:1.5,colonneIng:2,ing:[[0,.4,.72],[.52,.26,.52],[-.52,.26,.52]]}});
 }},
 /* la prima chiesa, di Costantino: «fecit Augustus Constantinus basilicam beato Paulo apostolo» (Liber Pontificalis, Silvestro); «un piccolo edificio probabilmente a tre navate» con la tomba presso l'abside (it.wikipedia).
    Rivolta al contrario della basilica di Teodosio: abside a ovest, sulla tomba, ingresso dalla via Ostiense. Misure ipotetiche. */
 {id:'paolocostantino', nome:'San Paolo di Costantino', x:-63.4,z:376.8, ry:-.162, zone:[[0,0,2.6]], fa:function(B){ chiesa(B,4,2.2,false,{strette:true,atrio:false}); }},
 /* Santa Sabina: «tre navate, divise da dodici colonne doppie» e un nartece che era un braccio del quadriportico (it.wikipedia). Le navatelle larghe metà della navata sono il rapporto consueto, non una misura letta. */
 {id:'sabina', nome:'Santa Sabina', x:-46,z:89, ry:3.927, sc:.62, zone:[[0,0,6],[8.6,0,1.6,1.5]], fa:function(B){      // ry (6 dicembre 2026): girata di mezzo giro, abside a nord-est e facciata a sud-ovest, come il contorno di OpenStreetMap (relazione 8437973, la curva dell'abside verso -43,5; 86,5) e Krautheimer («the apse, at the east end»; porte «in the west wall»); prima era al contrario
    /* Giro «Basiliche cristiane» (6 dicembre 2026), Krautheimer, Corpus IV (frasi in src/testi/topografia-fonti.md): navata di 46,80 m dalla porta alla corda dell'abside, 14,30 m
       fra i centri delle colonne, navate laterali di 5,25 m; ventiquattro colonne e tredici archi per lato; finestre alte di 2,30 x 4,35 m da 12,90 m, interasse 3,55; abside larga
       circa 11 m con tre finestre di 2,60 x 4,30 col davanzale a 6,5 m; tre porte nel muro di facciata (quella di mezzo 3,13 m); un nartece profondo circa 7 m, che si apriva solo
       sui lati corti, a nord e a sud; nessun atrio («we do not concur» con chi ne propone uno). Le finestre delle navate laterali di oggi sono del XII-XIII secolo: qui niente.
       Altezze della navata e delle navate laterali, colonne nella prima campata, finestre della facciata e altezza del nartece sono schema. Misure divise per la scala (0,62). */
    basilicaCristiana(B,{L:7.55,nv:2.31,hn:3.06,fr:.55,nav:[[.85,1.53]],cler:{n:13,w:.37,h:.7,y:2.08},finNav:null,ra:.89,ha:2.0,fa:{n:3,w:.42,h:.69,y:1.05},
      porte:[[0,.5,.89]],porteNav:[.3,.55],ff:[[0,2.25,.36,.7],[.43,2.25,.36,.7],[-.43,2.25,.36,.7],[.86,2.25,.36,.7],[-.86,2.25,.36,.7]],col:{h:1.3,r:.07,ht:.1,n:2,q:1.0,c:P.marmo}});      // giro «Basiliche ter» (7 dicembre 2026): cinque finestre ad arco in facciata, Krautheimer IV, «its five openings were originally separated not by piers but by columns», una finestra multipla a colonne; qui cinque vani vicini con un pilastrino sottile in mezzo (schema), larghezza e altezza schema
    var xn=7.55/2+.12, pn=1.13, wn=4.15, hn=1.5, xw=xn+pn;      // il nartece: dal muro di facciata a un muro parallelo 7 m più a ovest
    /* il muro verso ovest (giro «Basiliche bis», 7 dicembre 2026): Krautheimer, Corpus IV, è il muro dell'edificio più antico «with its seven colonnaded arcades high above floor
       level»: archi di 3 m di diametro col vertice a 8,15 m sul pavimento della chiesa, su colonne di giallo antico col fusto di 4,20 m e capitelli corinzi, sopra un muro; «blocked
       later» con mattoni e tufo, quando non si sa: nel modello aperte fino all'852 (scelta). Passo degli archi (3,5 m) e davanzale (2 m): schema. Misure divise per la scala (0,62). */
    var AR=[], pa=.565, rc=.04, wa=pa-2*rc, ys=1.315-wa/2, yd=.323, ka, ze=3*pa+wa/2;      // passo, raggio delle colonne, luce degli archi, imposta, davanzale, orlo dell'ultimo arco
    for(ka=-3;ka<=3;ka++) AR.push([ka*pa,wa,ys-.3*wa,ys+wa/2]);                                                          // il buco scende sotto il piede del muro: l'arco nasce dal capitello
    B.dentro(xw-.06,0,0,PI/2,function(B){ parete(B,-wn/2,wn/2,.12,0,yd,[],P.mattone); parete(B,-wn/2,wn/2,.12,ys,hn,AR,P.mattone); });      // il muro basso e, sopra le colonne, il muro con gli archi
    [1,-1].forEach(function(s){ B.scatola(.12,ys-yd,wn/2-ze,xw-.06,yd,s*(wn+2*ze)/4,P.mattone); });                    // i due pilastri alle testate
    for(ka=0;ka<6;ka++){ var zc=(ka-2.5)*pa; B.colonne(xw-.06,zc,xw-.06,zc,1,ys-yd,rc,yd,GIALLO); }      // le sei colonne fra gli archi, di giallo antico (GIALLO, la tinta del portico di Apollo Palatino)
    [1,-1].forEach(function(s){ B.dentro(xn+pn/2,0,s*(wn/2-.06),0,function(B){ parete(B,-pn/2,pn/2,.12,0,hn,[[0,.42,0,.75]],P.mattone); }); });      // i lati corti, con la porta
    quadSu(B,[xn,hn+.28,-wn/2-.05],[xn,hn+.28,wn/2+.05],[xw+.06,hn,wn/2+.05],[xw+.06,hn,-wn/2-.05],P.coppi);             // il tetto a una falda, appoggiato alla facciata
    [1,-1].forEach(function(s){ B.tri([xn,hn,s*wn/2],[xn,hn+.28,s*wn/2],[xw,hn,s*wn/2],P.mattone); });
    /* la via lungo il fianco nord-ovest (il Vicus Altus di Krautheimer) dal 7 dicembre 2026 è la via 30 di src/roma/genera.mjs, che arriva fino alla porta nord del nartece:
       qui restano solo i due piccoli sagrati davanti alle porte. In coordinate del disegno, scala 0,62. */
    var S=.62, hs=suSuolo(-46,89,3.927);
    function hB(u,v){ return (hs(u*S,v*S)+.025)/S; }      // 25 cm sopra il suolo: sotto i 15 cm RM.togliFondiDoppi toglie le facce come sepolte
    [1,-1].forEach(function(s){ var x0=xn+.1, x1=xw+.5, z0=s*(wn/2+.05), z1=s*(wn/2+.95), u, v, du=(x1-x0)/3, dv=(z1-z0)/2;      // davanti alle due porte del nartece, un piccolo sagrato lastricato (schema)
      for(u=0;u<3;u++) for(v=0;v<2;v++){ var a0=x0+u*du, a1=a0+du, b0=z0+v*dv, b1=b0+dv; quadSu(B,[a0,hB(a0,b0),b0],[a1,hB(a1,b0),b0],[a1,hB(a1,b1),b1],[a0,hB(a0,b1),b1],P.selce); } });
 }},      // la seconda zona: uno spiazzo libero davanti all'atrio (25 novembre 2026: prima c'era una casa davanti all'ingresso)
 /* Santa Maria Maggiore di Sisto III: «tre navate, divise da 21 colonne» per lato, con 21 finestre per lato nella navata (it.wikipedia). Navatelle: come a Santa Sabina, proporzione consueta. */
 {id:'mariamaggiore', nome:'Santa Maria Maggiore', x:109,z:-57, ry:-.5, sc:.82, zone:[[0,0,8],[10.4,0,1.8,1.5]], fa:function(B){
    /* Giro «Basiliche cristiane» (6 dicembre 2026), Krautheimer, Corpus basilicarum III (frasi in src/testi/topografia-fonti.md): 73,14 m coi muri e senza l'abside, 35 m di larghezza,
       navata 17,7 m da asse ad asse, abside 10 piedi più stretta della navata, nessun transetto; colonne con l'architrave, fusti di 6,5 m, interasse 3,33; 21 finestre per lato di
       2,15 x 3,75 m, una per intercolunnio. Altezze di navata e navatelle, finestre delle navatelle, porte, cinque finestre della facciata (la fonte: forse) e forma del quadriportico
       (la fonte: solo il nome nella vita di Leone III) sono schema. Misure divise per la scala del monumento (0,82); facciata ferma a +5. */
    B.dentro(.54,0,0,0,function(B){ basilicaCristiana(B,{L:8.92,nv:2.1,hn:2.26,fr:.5,nav:[[1.03,1.1]],
      cler:{n:21,w:.26,h:.46,y:1.5},finNav:[{n:10,w:.16,h:.3,y:.45}],ra:.9,ha:1.55,fa:{n:3,w:.22,h:.45,y:.6},
      porte:[[0,.3,.55],[.62,.2,.42],[-.62,.2,.42]],ff:[[0,1.55,.22,.4],[.42,1.55,.22,.4],[-.42,1.55,.22,.4],[.84,1.55,.22,.4],[-.84,1.55,.22,.4]],
      col:{h:.97,r:.052,ht:.15,n:3,q:1.1,c:P.marmo},
      portico:{d:1.1,w:3.17,n:4,hc:.73,r:.045,coppia:true,h:1.3,sagrato:[3.58,4.26]}}); }); }},      // giro «Basiliche ter» (7 dicembre 2026): al posto del quadriportico (solo il nome «quadriportica» nella vita di Leone III; Krautheimer III: «very little evidence») il portico semplice della tav. II di De Angelis (1621), 26 x 9 m coi muri, quattro sostegni a coppie di colonne; altezze schema; il sagrato lastricato tiene il posto dell'atrio (schema)      // la seconda zona: uno spiazzo libero davanti all'atrio (25 novembre 2026: prima c'era una casa davanti all'ingresso)
 {id:'stefano', nome:'Santo Stefano Rotondo', x:94.5,z:88, ry:0, zone:[[0,0,5.5]], fa:function(B){
    /* tre cerchi: tamburo (22 m di diametro e 22 di altezza), ambulacro (42 m), anello esterno (66 m). Nell'anello esterno quattro bracci più alti disegnano una croce:
       stanno sulle diagonali (quello di nord-est sopravvive, è la cappella dei Santi Primo e Feliciano); fra un braccio e l'altro, un corridoio basso lungo il muro e un cortile. */
    var e3=RM.ellisse(3.29,3.29,36), e3t=RM.ellisse(3.34,3.34,36), e2=RM.ellisse(2.78,2.78,36), k, a;
    B.striscia(e3,0,e3,.75,P.mattone).striscia(e3t,.75,e2,.98,P.coppi).striscia(e2,.98,e2,0,P.mattone);
    B.cilindro(2.1,1.2,0,0,0,P.mattone,null,32).cono(2.18,.45,0,1.2,0,P.coppi,32);
    for(k=0;k<4;k++){ a=PI/4+k*PI/2; B.scatola(1.35,1.25,1.1,2.66*Math.cos(a),0,2.66*Math.sin(a),P.mattone,-a).falde(1.4,.35,1.2,2.66*Math.cos(a),1.25,2.66*Math.sin(a),P.coppi,-a,P.mattone); }
    B.cilindro(1.125,2.2,0,0,0,P.mattone,null,22).cono(1.2,.5,0,2.2,0,P.coppi,22);
    for(k=0;k<22;k++) B.scatola(.12,.3,.06,1.145*Math.cos(k*.2856),1.75,1.145*Math.sin(k*.2856),P.ombra,-k*.2856+PI/2);
 }},
 {id:'cosma', nome:'Santi Cosma e Damiano', x:16.5,z:4, ry:-.35, come:'fori', fa:function(B){
    B.scatola(1.9,2,3.6,0,0,0,P.mattone).falde(3.6,.6,2.1,0,2,0,P.coppi,PI/2,P.mattone).cilindro(.9,1.4,.4,0,3.06,P.mattone,null,16).cupola(.9,.4,1.4,3.06,P.bronzo,.6);      // giro «Basiliche ter»: larga 19 m come nella pianta di Whitehead (Krautheimer I, fig. 86; prima 22)      // 4 dicembre 2026 (giro 2, riserva 567): la rotonda («tempio di Romolo») 6 m più in là, sul centro del contorno su OpenStreetMap (relazione 1841089, src/roma/grezzi/osm-q28.json)
    /* 7 dicembre 2026 (giro «Basiliche bis»), Krautheimer, Corpus I, pp. 139-141: l'aula è il recinto antico coperto da un tetto; sulla facciata cinque grandi finestre di 2,43 x 3,70 m
       a 1,14 m l'una dall'altra, sui fianchi rialzati cinque finestre per lato (circa 2,10 m), che «partono da un livello più alto»; in fondo un'abside di mattoni che divide il
       recinto in due parti, con «da ogni lato due aperture piuttosto strette ed alte», 2,65 x 10,25 m, e fra queste due finestre di 1,18 m; davanti, la rotonda fa da vestibolo.
       Raggio e altezza dell'abside, altezza delle finestre, il passaggio fra rotonda e aula: schema. */
    var kc, ac;
    for(kc=0;kc<5;kc++) B.vano((kc-2)*.357,1.42,1.81,1,0,.243,.37);                                            // le cinque finestre della facciata, sopra la rotonda
    B.aperture(-.88,-.1,-.88,1.6,5,1.5,.37,.21).aperture(.88,1.6,.88,-.1,5,1.5,.37,.21);                         // cinque finestre per fianco, più in alto, sulla parte dell'aula che fa da chiesa
    /* giro «Basiliche ter» (7 dicembre 2026), pianta di Whitehead (Krautheimer I, fig. 86, con la scala): l'abside sta DENTRO il recinto antico, a circa 19 m dal muro verso la
       rotonda, e lo divide in due (la chiesa davanti, una stanza dietro): da fuori non si vede (prima era disegnata fuori dal muro di fondo, con le sue aperture). Fra la rotonda e il
       muro dell'aula, due muri curvi chiudono gli angoli e lasciano in mezzo il passaggio. Il recinto è lungo circa 40,7 m nella pianta, 36 nel modello (lasciato: allungarlo verso
       nord lo porterebbe contro la via e la basilica di Massenzio). Altezza dei muri curvi: schema. */
    B.scatola(.62,1.05,.42,.4,0,1.98,P.mattone);                                                                   // il passaggio fra la rotonda e l'aula
    [1,-1].forEach(function(s){ var P0=[.4+s*.8,1.8], C0=[.4+s*.42,2.18], P1=[.4+s*.84,2.73], prev=P0, k;          // un muro curvo per lato: dal muro dell'aula al fianco della rotonda, concavo verso fuori (bezier: schema)
      for(k=1;k<=5;k++){ var t=k/5, u=1-t, x=u*u*P0[0]+2*u*t*C0[0]+t*t*P1[0], z=u*u*P0[1]+2*u*t*C0[1]+t*t*P1[1], dx=x-prev[0], dz=z-prev[1], Lg=Math.hypot(dx,dz);
        B.scatola(Lg+.04,1.05,.09,(x+prev[0])/2,0,(z+prev[1])/2,P.mattone,Math.atan2(-dz,dx)); prev=[x,z]; } });
 }},
 {id:'foca', nome:'Colonna dell\'imperatore Foca', x:-3.7,z:.6, ry:-.35, come:'fori', fa:function(B){
    B.scatola(1.1,.22,1.1,0,0,0,P.mattone).scatola(.7,.28,.7,0,.22,0,P.marmo).cilindro(.07,1.36,0,.5,0,P.marmo,.065,10).scatola(.2,.1,.2,0,1.86,0,P.marmo);   // colonna «1.39 metres in diameter and 13.60 high», con «the statue of Phocas in gilt bronze» (Platner e Ashby, Columna Phocae)
 }},
 /* La statua di Foca in bronzo dorato, a parte dal 25 novembre 2026: Foca è ucciso nel 610, ma quando la statua sia stata tolta non si sa; nel modello va via nel 663
    con Costante II («omnia quae erant in aere ad ornatum civitatis», Liber Pontificalis, vita di Vitaliano). Scelta dichiarata nella scheda. */
 {id:'focastatua', x:-3.7,z:.6, ry:-.35, come:'fori', fa:function(B){ B.scatola(.12,.3,.12,0,1.96,0,P.oro); }},
 /* ---- il quartiere di San Pietro: cresce mentre la città antica si svuota ---- */
 {id:'monasteripietro', nome:'Monastero dei Santi Giovanni e Paolo', x:-261,z:-108, ry:0, zone:[[0,0,14],[-15,4,5]], fa:function(B){
    var y=suTerreno(-261,-108,0);
    casa(B,y(-3,-9.5),-3,-9.5,4.6,2.8,1.5);                 // Santi Giovanni e Paolo, a nord del transetto (Leone I)
 }},
 {id:'monasteripietro2', nome:'Monasteri di San Martino e Santo Stefano Maggiore', x:-261,z:-108, ry:0, fa:function(B){
    var y=suTerreno(-261,-108,0);
    casa(B,y(-8,2.6),-8,2.6,2.6,3,1.4);                     // San Martino, addossato all'abside a sud-ovest: c'è nel 679-680 (Beda)
    casa(B,y(-15.5,4),-15.5,4,4,3,1.5);                     // Santo Stefano Maggiore, dietro l'abside: data di fondazione non letta, qui compare con San Martino
 }},
 /* Le due rotonde sul fianco sud, lungo la spina del circo di Nerone. Da ovest: il mausoleo di Onorio (poi Santa Petronilla), attaccato alla testata del transetto,
    e un mausoleo dell'età di Caracalla, che Simmaco (498-514) fa chiesa di Sant'Andrea (it.wikipedia, Antica basilica di San Pietro; Liber Pontificalis, Simmaco).
    Sant'Andrea sta subito a ovest del posto vero dell'obelisco; distanze fra le due rotonde e diametri sono indicativi (pianta di Alfarano, non riletta). */
 {id:'andreapietro', nome:"Rotonda di Sant'Andrea", x:-260.6,z:-101.4, ry:0, zone:[[0,0,1.6]], fa:function(B){ rotondaVaticana(B); }},
 /* 3 dicembre 2026: la stessa rotonda prima di diventare Sant'Andrea (Simmaco, 498-514). Datazione discussa (V secolo per Platner e Ashby e per Lanciani, età dei Severi per Gem 2005, letto solo il titolo):
    il modello segue la più recente. La forma dal disegno di Heemskerck (Berlino, verso il 1532-1536, su Wikimedia Commons): un tamburo basso e largo, sopra un corpo rotondo con nicchie
    e finestre ad arco e una cupola bassa. Misure indicative. */
 {id:'rotondavaticana', nome:'Mausoleo rotondo', x:-260.6,z:-101.4, ry:0, zone:[[0,0,1.6]], fa:function(B){ rotondaVaticana(B); }},
 {id:'petronilla', nome:'Mausoleo di Onorio (Santa Petronilla)', x:-263.2,z:-101.4, ry:0, zone:[[0,0,1.6]], fa:function(B){
    var q=suTerreno(-263.2,-101.4,0)(0,0); B.cilindro(1.3,1.9,0,q-.3,0,P.mattone,null,18).cono(1.4,.5,0,q+1.6,0,P.coppi,18);
 }},
 /* Il campanile di San Pietro: «fecit super basilicam beati Petri apostoli turrem, quam ex parte inauravit et ex parte argento investivit, in quo tribus posuit campanis» (Liber Pontificalis, Stefano II, 752-757;
    il passo è un'aggiunta di una parte dei manoscritti). Pochi anni dopo la stessa fonte nomina una «turrem sanctae Mariae ad Grada» all'ingresso dell'atrio: per questo sta lì, accanto ai tre fornici. Forma e misure sono ipotetiche. */
 {id:'campanilepietro', nome:'Campanile di San Pietro', x:-247.65,z:-105.5, ry:0, quota:quota(-259,-108)+.05, zone:[[0,0,1.2]], fa:function(B){
    B.scatola(.9,3.3,.9,0,0,0,P.mattone).scatola(1,.1,1,0,3.3,0,P.travertino).cono(.72,.55,0,3.4,0,P.oro);
    [1.2,2,2.75].forEach(function(y){ B.aperture(-.45,.45,.45,.45,2,y,.4,.2).aperture(.45,-.45,-.45,-.45,2,y,.4,.2).aperture(.45,.45,.45,-.45,2,y,.4,.2).aperture(-.45,-.45,-.45,.45,2,y,.4,.2); });      // tre ordini di bifore: le campane stanno nell'ultimo
 }},
 {id:'porticopietro', nome:'Portico dei pellegrini', x:-201.75,z:-108.1, ry:.0685, lunga:[90.5,2.2], fa:function(B){          // dalla testata di ponte Sant'Angelo (posizione da OpenStreetMap), sotto il mausoleo, ai gradini dell'atrio: circa 900 m
    var y=suTerreno(-201.75,-108.1,.0685), q;
    for(var k=0;k<12;k++){ var lx=(k-5.5)*7.54; q=y(lx,0);
      if(k===11) continue;      /* 3 dicembre 2026: tolto l'ultimo tratto. Le sue colonne arrivavano sull'asse di ponte Elio e nell'800 la rampa del ponte le attraversava; ora il portico finisce circa 75 m prima e la strada piega dalla testata del ponte nel portico. Dove cominciasse davvero il portico nessuna fonte letta lo dice: schema */
      B.scatola(7.6,.1,.16,lx,q+1.05,-.6,P.marmo).scatola(7.6,.1,.16,lx,q+1.05,.6,P.marmo).falde(7.6,.22,1.46,lx,q+1.15,0,P.coppi,0,P.mattone);      // giro «Basiliche cristiane» (6 dicembre 2026): l'architrave sulle due file e il tetto a due falde (prima una lastra di coppi posata sulle colonne); i tratti staccati di 4 cm, che i timpani non stiano sullo stesso piano. Misure: schema
      B.colonne(lx-3.65,-.6,lx+3.65,-.6,18,1.35,.0675,q-.3).colonne(lx-3.65,.6,lx+3.65,.6,18,1.35,.0675,q-.3); }      // colonne con il passo dei portici di portico() (dieci diametri d'altezza, interasse di 3,25 diametri): uno schema, il passo vero non è noto; prima erano 8 per tratto, a 10 m
 }},
 /* «Item episcopia in eodem loco dextra levaque fecit» (Liber Pontificalis, Simmaco, 498-514): le due case stanno dove erano prima nel portico, ora con un'origine davanti all'atrio */
 {id:'episcopiapietro', nome:'Residenze di papa Simmaco', x:-248.11,z:-108.18, ry:.0685, fa:function(B){
    var y=suTerreno(-248.11,-108.18,.0685);
    [[0,-6.75],[0,6.75]].forEach(function(p){ casa(B,y(p[0],p[1]),p[0],p[1],2.6,3.4,1.3); });      // a destra e a sinistra dell'atrio
 }},
 /* Le scholae: quella dei Sassoni dal 727 (tradizione tarda su re Ine), le altre tre dal 799, quando le nomina per la prima volta il Liber Pontificalis (Leone III).
    La torre campanaria di Stefano II non sta qui: è campanilepietro (prima ce n'era una seconda copia, che compariva nel 727). */
 {id:'scholae', nome:'La comunità dei Sassoni (Schola dei Sassoni)', etichetta:'Comunità dei Sassoni', ex:-199.5,ez:-95.5, x:-233,z:-108, ry:0, zone:[[33.5,12.5,5]], fa:function(B){
    var y=suTerreno(-233,-108,0), q;
    [[33.5,12.5]].forEach(function(p){       // Sassoni, verso il fiume, sul sito di Santo Spirito in Sassia (OpenStreetMap)
      q=y(p[0],p[1]); casa(B,q,p[0]-1.2,p[1],3.6,2.4,1.2); casa(B,q,p[0]+1.4,p[1]+2,1.6,3,1,PI/2);
      B.scatola(1.3,1.8,2.6,p[0]+2.6,q-.3,p[1]-1.6,P.mattone).falde(2.6,.4,1.5,p[0]+2.6,q+1.5,p[1]-1.6,P.coppi,PI/2,P.mattone).cilindro(.5,1.4,p[0]+2.6,q-.3,p[1]-3,P.mattone,null,10);
    });
 }},
 {id:'scholae2', nome:'Le comunità dei Frisoni, dei Franchi e dei Longobardi (scholae)', etichetta:'Comunità di Frisoni, Franchi e Longobardi', ex:-245,ez:-91, x:-233,z:-108, ry:0, zone:[[14,9,5],[-8,17,5],[-12,-11,5],[-32,12.5,4]], fa:function(B){
    var y=suTerreno(-233,-108,0), q;
    [[14,9],[-8,17],[-12,-11]].forEach(function(p){       // Frisoni sul sito dei Santi Michele e Magno (OpenStreetMap), Franchi a sud dell'atrio, Longobardi a nord (posizione discussa)
      q=y(p[0],p[1]); casa(B,q,p[0]-1.2,p[1],3.6,2.4,1.2); casa(B,q,p[0]+1.4,p[1]+2,1.6,3,1,PI/2);
      B.scatola(1.3,1.8,2.6,p[0]+2.6,q-.3,p[1]-1.6,P.mattone).falde(2.6,.4,1.5,p[0]+2.6,q+1.5,p[1]-1.6,P.coppi,PI/2,P.mattone).cilindro(.5,1.4,p[0]+2.6,q-.3,p[1]-3,P.mattone,null,10);
    });
    casa(B,y(-32,12.5),-32,12.5,3.2,2.6,1.4);                                                 // Santo Stefano Minore, a sud presso le rotonde (seconda metà dell'VIII secolo)
 }},
 /* L'ospizio di Leone III «in loco qui Naumachia dicitur» (Liber Pontificalis, vita di Leone III, c. XC; Duchesne II, p. 28 e nota 115): case per poveri e pellegrini e una chiesa di San Pietro.
    Posto: la chiesa di San Pellegrino in Vaticano (OpenStreetMap, 41.90497 N, 12.45702 E), che per Duchesne ne segna il sito; per Platner e Ashby la Naumachia stava poco a nord-ovest
    di Castel Sant'Angelo. Ipotesi fra le due, detta nella scheda. Fuori dalle mura leonine (il Passetto passa 17 unità più a sud); case e chiesa sono uno schema, come le scholae. */
 {id:'ospizionaumachia', nome:'Ospizio della Naumachia (Leone III)', etichetta:'Ospizio della Naumachia', x:-234.3,z:-138.5, ry:0, zone:[[.4,0,5.2]], fa:function(B){
    var y=suTerreno(-234.3,-138.5,0), q;
    q=y(-1.2,0); casa(B,q,-1.2,0,3.6,2.2,1.1);                 // le case dell'ospizio
    q=y(1.5,2.3); casa(B,q,1.5,2.3,1.6,2.8,.9,PI/2);
    q=y(2.7,-1.4); B.scatola(1.2,1.6,2.4,2.7,q-.3,-1.4,P.mattone).falde(2.4,.4,1.4,2.7,q+1.3,-1.4,P.coppi,PI/2,P.mattone).cilindro(.46,1.25,2.7,q-.3,-2.7,P.mattone,null,10);      // la chiesa di San Pietro, con l'abside a nord
 }},
 /* Procopio (Guerra gotica I 19): «Just below the bridge» legato alle mura, dove la corrente esce dall'arcata, due barche «side by side and two feet apart», con «two mills on either boat»
    e la ruota appesa in mezzo; sotto, altre coppie in fila «for a great distance». Qui cinque coppie, subito a valle di ponte Aurelio; misure delle barche e della ruota indicative. */
 /* Rifatti il 27 novembre 2026 sul testo (Procopio, Guerra gotica I 19, 19-25, traduzione Loeb su LacusCurtius): Belisario «fastened ropes from the two banks of the river
    and stretched them as tight as he could», vi legò «two boats side by side and two feet apart, where the flow of the water comes down from the arch of the bridge with the
    greatest force», mise «two mills on either boat» e appese fra le due barche il meccanismo che fa girare i mulini; dietro, altre barche «each attached to the one next behind
    in order», con le ruote fra l'una e l'altra «for a great distance», e la corrente faceva girare ogni ruota da sé. SCHEMA, detto nella scheda: quante coppie (qui cinque),
    misure di barche (18 x 4 m) e ruote (4 m di diametro, otto pale), le macine sotto una tettoia di tavole, dove le funi toccano le rive. La ruota gira (MULINI_RUOTE, più sotto). */
 {id:'mulini', nome:'Mulini sul Tevere', x:-111.7,z:4.6, ry:-.37, fa:function(B){
    var W0=.74, fune=RM.col(0x8a7a5a), legno=RM.col(0x6e553c), legnoS=RM.col(0x4f3d2b), pietra=RM.col(0x9a948a), tavole=RM.col(0x7d6a52);      // W0: il pelo dell'acqua, in unità del monumento
    MULINI_X.forEach(function(lx,k){
      [-1,1].forEach(function(lato){ var zc=lato*.24;      // due barche affiancate, sessanta centimetri d'acqua fra l'una e l'altra («two feet apart»)
        B.geo(scafoMulino(1.8,.42,.15,.09).translate(lx,W0,zc),legno);
        B.scatola(1.5,.03,.34,lx,W0+.11,zc,legnoS);                                                     // il tavolato
        [-.38,.32].forEach(function(dx){ var mx=lx+dx;                                                  // due mulini per barca: macina sopra macina, la tramoggia, una tettoia su quattro pali
          B.geo(new THREE.CylinderGeometry(.075,.075,.04,10).translate(mx,W0+.16,zc),pietra).geo(new THREE.CylinderGeometry(.07,.07,.035,10).translate(mx,W0+.198,zc),pietra);
          B.geo(new THREE.CylinderGeometry(.06,.015,.07,4).translate(mx,W0+.27,zc),legno);
          [[-.2,-.13],[-.2,.13],[.2,-.13],[.2,.13]].forEach(function(q){ B.scatola(.025,.3,.025,mx+q[0],W0+.14,zc+q[1],legnoS); });
          B.falde(.5,.1,.34,mx,W0+.44,zc,tavole,0,legno); });
      });
      B.geo(new THREE.CylinderGeometry(.025,.025,.62,6).rotateX(PI/2).translate(lx,W0+.14,0),legnoS);  // l'albero della ruota, di traverso sulle due barche
      [-1,1].forEach(function(lato){ funeMulino(B,[lx+.88,W0+.12,lato*.24],[lx+.88+(MULINI_X[k+1]!=null?MULINI_X[k+1]-lx-1.76:0),W0+.12,lato*.24],.012,fune); });      // ogni coppia legata a quella che le sta dietro
    });
    var a=MULINI_X[0]-.88;      // le funi tese dalle due rive alla prima coppia, sotto l'arcata del ponte (le rive: misurate sul terreno del modello)
    funeMulino(B,[-8.6,W0+.42,-5.2],[a,W0+.13,-.24],.016,fune); funeMulino(B,[-8.6,W0+.42,6.1],[a,W0+.13,.24],.016,fune);
    B.scatola(.06,.45,.06,-8.6,W0,-5.2,legnoS).scatola(.06,.45,.06,-8.6,W0,6.1,legnoS);      // i pali a riva
 }},
 {id:'casenerva', nome:'Case nel foro di Nerva', x:10.7,z:-8.9, ry:.672, come:'fori', fa:function(B){
    casa(B,.1,-2.2,.2,3.4,2.2,1.7); B.aperture(-3.6,1.33,-.8,1.33,4,.1,.75,.4);        // domus a due piani con portico ad arcate
    casa(B,.1,2.6,-.1,2.6,2,1.4);
 }},
 /* Teatro e Crypta di Balbo. Posizioni reali (OpenStreetMap): l'isolato del museo fra via Caetani, via delle Botteghe Oscure, via dei Polacchi e via dei Delfini è la crypta;
    la cavea (95 m di diametro) sta a ovest, sotto palazzo Mattei. Misure del portico e forma dell'esedra sono indicative. */
 {id:'balbo', nome:'Teatro e Crypta di Balbo', x:-57.7,z:-21.5, ry:-PI/2, zone:[[0,2.4,5.6],[0,-5.6,6.8]], et:1, fa:function(B){
    /* 27 novembre 2026: il più piccolo dei tre, 95 m di diametro e circa 7700 spettatori (Platner e Ashby, Theatrum Balbi; it.wikipedia); delle sue arcate le fonti lette non dicono
       nulla: due ordini, come schema. Restano tracce in opera quadrata e reticolata della parte bassa della cavea. Il posto e l'asse di Platner (sotto palazzo Cenci) sono superati
       dagli scavi della Crypta, dal 1981: il teatro sta a ovest del portico. */
    teatroVero(B,{r:4.75, archi:30, ordini:[[.05,.95,.68],[.95,1.9,.64]], col:P.tufo, rorc:1.4, scena:[6.6,.8,1.9], frons:2});      // cavea verso ovest, scena lungo l'odierna via Caetani
    /* la crypta: un cortile dietro la scena chiuso da gallerie coperte. Platner e Ashby, Crypta Balbi: il nome indica «a vaulted passage lighted from above»; perciò qui le gallerie
       sono a volta, chiuse verso fuori, aperte ad archi verso il cortile, con le luci sul tetto (27 novembre 2026; prima era un portico a colonne come quello di Pompeo).
       Larghezza e altezza delle gallerie, numero degli archi e delle luci sono uno schema. */
    var cw=9, cd=8.4, cz=-5.6, cs=.8, ch=.85, z0=cz-cd/2, z1=cz+cd/2;
    B.scatola(cw-2*cs,.06,cd-2*cs,0,0,cz,P.selce);                                                                                 // il cortile
    B.scatola(cw,ch,cs,0,0,z0+cs/2,P.tufo).scatola(cw,ch,cs,0,0,z1-cs/2,P.tufo).scatola(cs,ch,cd-2*cs,-cw/2+cs/2,0,cz,P.tufo).scatola(cs,ch,cd-2*cs,cw/2-cs/2,0,cz,P.tufo);
    B.aperture(-cw/2+cs,z0+cs+.01,cw/2-cs,z0+cs+.01,9,.06,.55).aperture(cw/2-cs,z1-cs-.01,-cw/2+cs,z1-cs-.01,9,.06,.55)                 // gli archi verso il cortile
     .aperture(cw/2-cs-.01,z0+cs,cw/2-cs-.01,z1-cs,8,.06,.55).aperture(-cw/2+cs+.01,z1-cs,-cw/2+cs+.01,z0+cs,8,.06,.55);
    for(var lk=0;lk<6;lk++){ var lx=-cw/2+cs+(lk+.5)*(cw-2*cs)/6, lz=z0+cs+(lk+.5)*(cd-2*cs)/6;                                     // le luci nella volta
      B.scatola(.3,.02,.12,lx,ch,z0+cs/2,P.ombra).scatola(.3,.02,.12,lx,ch,z1-cs/2,P.ombra).scatola(.12,.02,.3,-cw/2+cs/2,ch,lz,P.ombra).scatola(.12,.02,.3,cw/2-cs/2,ch,lz,P.ombra); }
    var es=RM.ellisse(1.1,1.1,12,PI,2*PI).map(function(p){ return [p[0],p[1]-9.8]; });             // l'esedra sul lato est: tombe nel VI secolo, scarico nel VII, calcara nell'VIII
    B.striscia(es,0,es,1.5,P.mattone,false).fornici(es,.2,.8,.5,1,false);
 }},
 /* Emporio. La Porticus Aemilia è posta sul muro superstite fra via Rubattino e via Florio (OpenStreetMap, relazione 17192321), che ne dà l'orientamento, e va da via Marmorata
    a via Franklin: 487 x 60 m, cinquanta navate a gradoni verso il fiume (ricostruzione di G. Gatti sulla Forma Urbis). Che il muro sia al centro dell'edificio è una nostra scelta.
    Banchine lungo la riva reale. I magazzini di Galba, che stavano qui dietro con le loro zone, sono dal 3 dicembre 2026 il monumento horreagalbae. */
 {id:'emporio', nome:'Emporio e Porticus Aemilia', x:-89.6,z:133, ry:.764, lunga:[48.7,4.2], et:1, fa:function(B){
    var n=50, w=48.7/n, r=w/2-.04, j, k, i;
    for(j=0;j<4;j++){ var z0=-3+j*1.5, hh=.62+j*.17, arco=[];
      for(i=0;i<=5;i++) arco.push([r*Math.cos(PI*i/5), hh+r*Math.sin(PI*i/5)]);
      B.scatola(48.7,hh,1.5,0,0,z0+.75,P.tufo);
      for(k=0;k<n;k++){ var cx=-24.35+(k+.5)*w;
        for(i=0;i<5;i++){
          B.quad([cx+arco[i][0],arco[i][1],z0],[cx+arco[i+1][0],arco[i+1][1],z0],[cx+arco[i+1][0],arco[i+1][1],z0+1.5],[cx+arco[i][0],arco[i][1],z0+1.5],P.intonaco);
          B.tri([cx,hh,z0],[cx+arco[i][0],arco[i][1],z0],[cx+arco[i+1][0],arco[i+1][1],z0],j?P.tufo:P.ombra);                              // testata della volta: aperta verso il fiume
          if(j===3) B.tri([cx,hh,z0+1.5],[cx+arco[i][0],arco[i][1],z0+1.5],[cx+arco[i+1][0],arco[i+1][1],z0+1.5],P.tufo);
        }
      }
    }
    B.aperture(24.35,-3,-24.35,-3,n,.05,.5);                                                                                                 // i magazzini di Galba sono dal 3 dicembre 2026 un monumento a sé (horreagalbae)
    B.scatola(47,1.5,1,0,-1.75,-12.7,P.travertino);                                                                                         // muro di banchina (27 novembre 2026: un metro di modello più verso terra; a -13,7 la sua faccia stava da 4,3 a 4,6 unità dall'asse del fiume, che è largo 5,6 per parte: 10-13 m dentro l'acqua)
    for(k=-4;k<=4;k++) B.scatola(1.8,1.15,1.2,k*5.2,-1.75,-13.6,P.travertino);                                                             // scale e rampe verso l'acqua
 }},
 /* Magazzini di Galba (3 dicembre 2026). Platner e Ashby: «on each side of the present Via Bodoni, about 200 metres long and 155 wide, enclosed by a wall», tre cortili.
    Centro e asse da via Bodoni su OpenStreetMap (il lato lungo corre con la via, i cortili con via Zabaglia, come nella pianta marmorea riportata sulle vie di oggi). */
 {id:'horreagalbae', nome:'Magazzini di Galba', etichetta:'Magazzini di Galba', x:-86.4,z:149.4, ry:.479, zone:[[0,0,[10.2,7.95],2.5]], libere:[[0,0,[10.7,8.45]]], fermo:[[0,0,10,7.75]], fa:function(B){ horreum(B,10,7.75,4); }},
 /* Magazzini di Seio (3 dicembre 2026). Platner e Ashby: muri «between the Via Giovanni Branca, the Via Beniamino Franklin and the Tiber… south of the Emporium and near
    the river». La voce non dà né misure né pianta: grandezza (70 x 50 m), un cortile e asse uguale ai magazzini di Galba sono schema, detto in scheda. */
 {id:'horreaseiana', nome:'Magazzini di Seio', etichetta:'Magazzini di Seio', x:-109,z:158, ry:.479, zone:[[0,0,[3.7,2.7],2.5]], libere:[[0,0,[4.2,3.2]]], fermo:[[0,0,3.5,2.5]], fa:function(B){ horreum(B,3.5,2.5,2,{wd:1.4,td:.8}); }},
 /* Cantine del vino (cellae vinariae) della Farnesina (3 dicembre 2026). Platner e Ashby: nel giardino della Farnesina, «just north of the line of the Aurelian wall»,
    «buried beneath its glacis»; a pianterreno «vaulted store-rooms», sopra «courts surrounded by long porticoes». Sepolte dalle mura: nel modello ci sono fino al 271.
    Misure (50 x 30 m), asse (quello del muro accanto) e lato delle aperture sono schema. */
 {id:'cellaevinariae', nome:'Cantine del vino', etichetta:'Cantine del vino', x:-144,z:-4.5, ry:.61, zone:[[0,0,[2.6,1.6],2]], fermo:[[0,0,2.5,1.5]], fa:function(B){
    B.scatola(5,.45,3,0,0,0,P.tufo).aperture(2.4,-1.5,-2.4,-1.5,9,0,.36,.3).aperture(-2.5,-1.4,-2.5,1.4,4,0,.36,.3);      // i magazzini a volta del pianterreno
    B.dentro(0,.45,0,0,function(Q){ horreum(Q,2.5,1.5,2,{wd:.7,td:.45,h:.4,porta:-1}); });                                   // sopra, il cortile coi portici lunghi
 }},
 {id:'testaccio', nome:'Monte Testaccio', x:-83.3,z:184.4, ry:0, zone:[[-1.5,-1.3,8],[-2.8,-1.5,7],[-.5,-3.3,7],[.8,2.5,6.4],[3.3,6.5,4.8],[1.5,-7.5,4.3],[4.5,10.5,2.7],[2.8,-10.8,2.3],[4,12.5,1.5]], et:1, fa:function(B){       // collina di cocci d'anfora: 35 m sul piano, qui 1,8 volte tanto come gli altri rilievi; le zone (cerchi scelti per coprire il contorno con poco avanzo) tengono le case fuori dal monte
    /* Rifatto il 25 novembre 2026 sulle fonti lette (src/testi/topografia-fonti.md, sezione «Monte Testaccio»); contorno e gradoni rifatti la sera dello stesso giorno.
       Il contorno (TESTACCIO, più sopra: il piede di oggi da OpenStreetMap) è arrotondato tagliando gli spigoli due volte e ricampionato a passo costante.
       Da fonte: un monte «a gradoni» («una piràmide escalonada», Remesal 1994, p. 136) i cui gradoni sono file di anfore intere riempite di cocci, ogni fila «una mica reculada»
       rispetto alla prima, così che il fianco è una scarpata (p. 137); due piattaforme affiancate, la prima allungata da nord a sud, la seconda sul suo lato ovest (p. 136);
       tutto di cocci di Dressel 20, color terracotta (p. 135); calce sparsa sui cocci (Archaeology 2009; Turismo Roma); una rampa (Turismo Roma: «una prima rampa e due
       stradelle»); le anfore salivano intere «al llom de cavalleries», secondo l'opinione degli scavatori (Remesal, p. 138), fino al 265, l'ultima data consolare trovata
       (Archaeology 2009, dalla bocca di Remesal).
       Schema dichiarato nella scheda: numero, altezza e larghezza dei gradoni (sei, diversi l'uno dall'altro e diversi lungo il giro: dove la fila di un gradone è arretrata poco,
       due gradoni si fondono in una scarpata sola; le fonti dicono «almeno quattro serie»), le due piattaforme rese solo con un avvallamento fra loro (alla stessa quota: le fonti
       lette non danno la sezione), luogo e percorso della rampa (qui a tornanti sul lato nord-ovest, verso l'Emporio), quante bestie e come caricate, la fila d'anfore in cima,
       il verde dopo l'abbandono.
       La maglia è una griglia sola (anelli per raggi dal centro): nessun pezzo aggiunto, quindi niente buchi né facce rovesce. Prima la rampa era fatta di pezzi incassati nella
       scarpata, e dove li tagliava restavano piccoli triangoli neri (fessure fra i pezzi e testate girate al contrario); ora la rampa è la scarpata stessa, scavata.
       Il colore di base è uno solo, screziato per vertice (più sotto): le fasce alterne di prima facevano da lontano una pila di dischi.
       Tutta la maglia è di tipo 3 (in fondo): niente conci, crepe e crolli dello shader del degrado, che sono cose da muro; il verde lo mettono lo shader del prato e il modulo qui sotto. */
    var H=6.3, N=6, picc=RM.piccolo, n=picc?48:96, k, i, j, r, seme=11, ROSSI=[0x8c644d,0x936a52,0x88604a,0x997158].map(RM.col), CALCE=RM.col(0xb59a80), STRADA=RM.col(0xb38a66);
    function rnd(){ seme=(seme*16807)%2147483647; return (seme-1)/2147483646; }
    function hs(a,b){ var s=Math.sin(a*12.9898+b*78.233)*43758.5453; return s-Math.floor(s); }
    function idx(i){ return ((i%n)+n)%n; }
    var prof=TESTACCIO; for(k=0;k<2;k++) prof=prof.map(function(p,i,L){ var q=L[(i+1)%L.length]; return [[p[0]*.75+q[0]*.25,p[1]*.75+q[1]*.25],[p[0]*.25+q[0]*.75,p[1]*.25+q[1]*.75]]; }).reduce(function(a,b){ return a.concat(b); },[]);
    var m0=prof.length, cum=[0], P=[], sg=0;
    for(i=0;i<m0;i++){ var q0=prof[i], q1=prof[(i+1)%m0]; cum.push(cum[i]+Math.hypot(q1[0]-q0[0],q1[1]-q0[1])); sg+=q0[0]*q1[1]-q1[0]*q0[1]; }
    for(i=0,j=0;i<n;i++){ var sa=i/n*cum[m0]; while(cum[j+1]<sa) j++; var fa=(sa-cum[j])/(cum[j+1]-cum[j]), a=prof[j], b=prof[(j+1)%m0]; P.push([a[0]+(b[0]-a[0])*fa,a[1]+(b[1]-a[1])*fa]); }
    var Lr=P.map(function(p){ return Math.hypot(p[0],p[1]); });      // il monte si stringe verso il baricentro del contorno (il centro del monumento), raggio per raggio
    /* come un cumulo vero, l'altezza dipende dalla distanza dal piede: il fianco finisce dove si è a D dal bordo (54 m: con la quota 1,8 volte, sono circa 32 gradi veri); dove il monte è stretto (le punte, lo sperone a sud-est)
       quella distanza non si raggiunge e il fianco resta più basso, con la stessa pendenza. Per ogni raggio: SS = larghezza del fianco lungo il raggio, HH = altezza raggiunta */
    function dBordo(x,z){ var m=1e9; for(var q=0;q<m0;q++){ var a=prof[q], b=prof[(q+1)%m0], dx=b[0]-a[0], dz=b[1]-a[1], t=Math.max(0,Math.min(1,((x-a[0])*dx+(z-a[1])*dz)/(dx*dx+dz*dz)));
      m=Math.min(m,Math.hypot(x-a[0]-t*dx,z-a[1]-t*dz)); } return m; }
    var D=5.4, SS=[], HH=[];
    for(i=0;i<n;i++){ var Li=Lr[i], sm=0, dm=0; for(var s0=.1;s0<Li*.9;s0+=.1){ var d0=dBordo(P[i][0]*(1-s0/Li),P[i][1]*(1-s0/Li)); if(d0>dm){ dm=d0; sm=s0; } if(d0>=D){ dm=D; sm=s0; break; } }
      SS.push(sm); HH.push(Math.min(1,dm/D)); }
    for(k=0;k<3;k++){ SS=SS.map(function(v,i){ return (SS[idx(i-1)]+2*v+SS[idx(i+1)])/4; }); HH=HH.map(function(v,i){ return (HH[idx(i-1)]+2*v+HH[idx(i+1)])/4; }); }      // senza scalini fra un raggio e l'altro
    /* onde lente lungo il giro, una per gradone e per misura: sono periodiche, quindi il giro si chiude senza salti */
    function onda(){ var a=2+Math.floor(rnd()*2), b=4+Math.floor(rnd()*4), c=9+Math.floor(rnd()*5), fa=rnd()*6.283, fb=rnd()*6.283, fc=rnd()*6.283;
      return function(i){ var t=i/n*6.283; return .55*Math.sin(a*t+fa)+.3*Math.sin(b*t+fb)+.15*Math.sin(c*t+fc); }; }
    var LARG=[.2,.17,.18,.16,.15,.14], ALTO=[1.14,.9,1.06,.86,1.05,.99], oL=[], oA=[], oR=[], oF=[], oT=onda();      // larghezze e altezze di base dei sei gradoni: diverse apposta (schema)
    for(k=0;k<N;k++){ oL.push(onda()); oA.push(onda()); oR.push(onda()); oF.push(onda()); }
    /* la rampa: a tornanti sul lato nord-ovest, un tratto per gradone, avanti e indietro dentro la stessa finestra di J raggi; il tratto è scavato nella scarpata */
    var iA=0, J=picc?4:8; for(i=1;i<n;i++) if(Math.hypot(P[i][0]+5.6,P[i][1]+7.9)<Math.hypot(P[iA][0]+5.6,P[iA][1]+7.9)) iA=i;
    var i0=idx(iA-J/2);
    RM.testaccioPiede=[-83.3+P[i0][0],184.4+P[i0][1]];      // il piede della rampa nel mondo: lì arriva la stradella (strada 35 di js/roma-topo.js, 28 novembre 2026)
    function inRampa(i,mg){ var d=idx(i-i0); return d<=J+mg || d>=n-mg; }
    function posRampa(i){ return idx(i-i0); }
    var V=[], T=[], RO=[], RI=[], RS=[], RE=[], rowE, PL=picc?2:4;       // V[riga][raggio] = punto; T = che cosa è la fascia che finisce su quella riga (0 scarpata, 1 ripiano, 2 strada)
    for(i=0;i<n;i++){
      var L=Lr[i], S=SS[i], rows=[], s=.035*S, y=.08, wl=[], hl=[], sw=0, sh=0, ramp=inRampa(i,3), rr=inRampa(i,0), hT=.08+(H-.33+.08*oT(i))*HH[i];
      rows.push([0,-.15,0],[s,y,0]);                                                                                    // il piede: cocci scivolati, appena sopra il piano
      for(k=0;k<N;k++){ wl.push(LARG[k]*(1+.36*oL[k](i))); hl.push(ALTO[k]*(1+.34*oA[k](i))); sw+=wl[k]; sh+=hl[k]; }
      for(k=0;k<N;k++){ var w=wl[k]/sw*S*.965, h=hl[k]/sh*(hT-.08), rf=.68+.1*oR[k](i), mf=RM.sfuma(.15,.55,oF[k](i)), tf=(1-rf)*(1-.9*mf), e1=.3, e2=.7;      // la scarpata prende due terzi del gradone: è un pendio di file arretrate, non un muro
        if(ramp){ tf=.14; e1=.24; e2=.68; }                                                                              // nella finestra della rampa i gradoni restano distinti e la scarpata è più larga
        var wr=w*(1-tf), hr=h*.93, y1=y+e1*e1*1.4*hr, y2=y+(e2-.12)*hr;      // profilo concavo: ripido sotto la fila in cima, più dolce verso il piede, dove i cocci scivolano
        var dR=posRampa(i), wR=dR<=J?1:dR<=J+3?1-(dR-J)/3.5:dR>=n-3?1-(n-dR)/3.5:0;      // la strada: piana di traverso, sale lungo il giro; ai due capi la scarpata la raggiunge per gradi (prima finiva di colpo, con facce quasi verticali che in ombra sembravano buchi neri)
        if(wR>0){ var f=dR<=J?dR/J:dR<=J+3?1:0, yr; if(k%2) f=1-f; yr=y+f*hr; y1+=(yr-y1)*wR*(dR<=J?1:wR); y2+=(yr-y2)*wR; }      // fuori dalla finestra il ciglio esterno scende prima: niente lame di terra sottili
        RO[k]=rows.length; rows.push([s+e1*wr,y1,0]); RI[k]=rows.length; rows.push([s+e2*wr,y2,rr?2:0]); rows.push([s+wr,y+hr,0]);
        RS[k]=rows.length-1; if(!picc) rows.push([s+wr+w*tf*.5,y+hr+.035*h,1]); rows.push([s+wr+w*tf,y+h,1]); RE[k]=rows.length-1;
        s+=w; y+=h; }
      rowE=rows.length-1;
      var rT=1-s/L;                                                                                                       // il ripiano di cima: dal bordo verso il centro sale ancora un poco
      for(j=PL;j>=1;j--){ var rho=rT*j/(PL+1); rows.push([L*(1-rho),y+(H-y)*Math.pow(1-rho/rT,.7),1]); }
      for(r=0;r<rows.length;r++){ var u=1-rows[r][0]/L, x=P[i][0]*u, z=P[i][1]*u, yy=rows[r][1];
        if(r>=rowE+1) yy-=sella(x,z);
        if(r>0 && rows[r][2]!==2 && !(rr&&RO.indexOf(r)>=0)) yy+=(hs(i,r*7.1)-.5)*.035;                                    // un tremito: i tasselli del cumulo
        (V[r]=V[r]||[])[i]=[x,yy,z]; (T[r]=T[r]||[])[i]=rows[r][2]; } }
    /* le due piattaforme (Remesal, p. 136: la prima da nord a sud, la seconda sul suo lato ovest; fra loro un muro di anfore): qui solo un avvallamento largo una ventina di metri
       lungo il confine, uno schema; quale delle due fosse più alta le fonti lette non lo dicono */
    function sella(x,z){ return .32*Math.exp(-Math.pow((x+1.3-.08*z)/.9,2)); }
    var cen=[0,H+.05-sella(0,0),0], R=V.length;
    function faccia(a,b,c,col){ if(sg>0) B.tri(a,c,b,col); else B.tri(a,b,c,col); }
    for(r=0;r<R-1;r++) for(i=0;i<n;i++){ j=(i+1)%n; var tp=T[r+1][i]===2&&T[r+1][j]===2?2:T[r+1][i]===1?1:0;
      var col=tp===2?STRADA.clone().multiplyScalar(.9+.2*rnd()):ROSSI[1].clone().multiplyScalar(tp===1?1.02:1);
      faccia(V[r][i],V[r][j],V[r+1][j],col); faccia(V[r][i],V[r+1][j],V[r+1][i],col); }
    for(i=0;i<n;i++) faccia(V[R-1][i],V[R-1][(i+1)%n],cen,ROSSI[1].clone().multiplyScalar(1.02));
    /* screziatura per vertice, che dipende solo dal posto: i tasselli vicini sfumano l'uno nell'altro invece di fare un mosaico; qua e là la calce */
    for(i=0;i<B.pos.length;i+=3){ var vx=B.pos[i], vy=B.pos[i+1], vz=B.pos[i+2], h1=hs(Math.round(vx*97)+Math.round(vz*13),Math.round(vy*101)), h2=hs(Math.round(vz*89),Math.round(vx*7+vy*53)), cr=ROSSI[Math.floor(h1*3.99)], mv=.93+.14*h2;
      B.col[i]*=cr.r/ROSSI[1].r*mv; B.col[i+1]*=cr.g/ROSSI[1].g*mv; B.col[i+2]*=cr.b/ROSSI[1].b*mv;
      if(h2>.9){ var kc=(h2-.9)*6; B.col[i]+=(CALCE.r-B.col[i])*kc; B.col[i+1]+=(CALCE.g-B.col[i+1])*kc; B.col[i+2]+=(CALCE.b-B.col[i+2])*kc; } }
    for(i=0;i<B.tip.length;i++) B.tip[i]=3;      // tipo 3, come i prati: la grana fine dello shader (fino a 60 cm, la misura di un coccio) e, lasciato a sé, l'erba incolta a chiazze (uCrepe)
    /* Gli anni dello scarico (fino al 265): bestie da soma con un'anfora per fianco sulla rampa e, in cima, verso ovest (la piattaforma che cresce per ultima), la fila d'anfore
       intere che chiude lo scarico. Quante bestie, come caricate e dove stia la fila è uno schema; persone niente: le fonti non le nominano. */
    var Bv=new RM.Costruttore(), MULO=RM.col(0x5a4838), ANF=[RM.col(0xb7764e),RM.col(0xa86a45)];
    function mulo(x,y,z,ry){ Bv.dentro(x,y,z,ry,function(){
      palla(Bv,.04,0,.1,0,MULO,.85,.9,1.9,6);                                                    // tronco, lungo un metro e mezzo
      [-1,1].forEach(function(a){ [-1,1].forEach(function(b){ arto(Bv,[a*.022,.07,b*.055],[a*.022,0,b*.058],.009,.008,MULO,4,false); }); });
      arto(Bv,[0,.11,.06],[0,.155,.1],.017,.013,MULO,5,false); palla(Bv,.021,0,.155,.118,MULO,.8,.8,1.5,5);      // collo e testa
      [-1,1].forEach(function(a){ palla(Bv,.03,a*.058,.1,-.01,ANF[0],1,1.2,1,6); });              // un'anfora vuota per fianco (Dressel 20, una trentina di chili: Remesal, p. 138)
    }); }
    function suStrada(k,fi){ var a=Math.floor(fi), t=fi-a, p0=V[RO[k]][idx(a)], p1=V[RI[k]][idx(a)], q0=V[RO[k]][idx(a+1)], q1=V[RI[k]][idx(a+1)];      // il mezzo della strada al raggio fi (con la virgola)
      return [0,1,2].map(function(c){ return ((p0[c]+p1[c])*(1-t)+(q0[c]+q1[c])*t)/2; }); }
    [[0,.3],[0,.75],[1,.5],[2,.45],[3,.6]].forEach(function(m){ var k=m[0], e=k%2?-1:1, fi=i0+(k%2?1-m[1]:m[1])*J, c=suStrada(k,fi), d=suStrada(k,fi+e*.5);
      mulo(c[0],c[1],c[2],Math.atan2(d[0]-c[0],d[2]-c[2])); });
    var iW=0, fila=picc?3:6; for(i=1;i<n;i++) if(P[i][0]<P[iW][0]) iW=i;
    for(i=iW-fila;i<iW+fila;i++){ var a0=V[rowE][idx(i)], a1=V[rowE][idx(i+1)], lg=Math.hypot(a1[0]-a0[0],a1[2]-a0[2]), m=Math.max(1,Math.floor(lg/.066)), ru=Math.atan2(P[idx(i)][0],P[idx(i)][1]);
      for(j=0;j<m;j++){ var f=(j+.5)/m; Bv.dentro(a0[0]+(a1[0]-a0[0])*f,a0[1]+(a1[1]-a0[1])*f+.028,a0[2]+(a1[2]-a0[2])*f,ru,function(){ Bv.geo(new THREE.SphereGeometry(.03,5,3).scale(1,1,1.25),ANF[(i+j)%2]); }); } }
    var vivo=Bv.maglia(RM.matPietra()); vivo.receiveShadow=true; vivo.castShadow=!RM.piccolo;
    /* Dopo l'abbandono: nessuna fonte letta dice che cosa ci fosse sul monte fra il 265 e il Medioevo. Come per gli altri ruderi (RM.rovina): nudo per qualche decennio, poi
       erba sui ripiani e, meno, sulle scarpate, e qualche arbusto; tutto dopo trecento anni. Niente alberi d'alto fusto né piante venute dopo. È una resa, non una misura. */
    var Bc=new RM.Costruttore(), cespi=[], ncs=RM.piccolo?40:110;
    Bc.geo(new THREE.SphereGeometry(.14,RM.piccolo?5:6,RM.piccolo?2:3).scale(1.3,.75,1.1).translate(0,.04,0),RM.col(0x4c5a30));
    for(i=0;i<ncs;i++){ var kk=Math.floor(rnd()*(N+1)), ii=Math.floor(rnd()*n), t=.15+.7*rnd(), e0=kk<N?V[RS[kk]][ii]:V[rowE][ii], e1=kk<N?V[RE[kk]][ii]:cen;      // sui ripiani e in cima
      cespi.push({x:e0[0]+(e1[0]-e0[0])*t,y:e0[1]+(e1[1]-e0[1])*t,z:e0[2]+(e1[2]-e0[2])*t,soglia:rnd(),sc:.5+.7*rnd(),ry:rnd()*6.28,q:rnd()}); }
    var mc=new THREE.InstancedMesh(Bc.geometria(),RM.matPietra(),ncs); mc.castShadow=!RM.piccolo; mc.receiveShadow=true; mc.frustumCulled=false; mc.count=0; mc.visible=false;
    var dm=new THREE.Object3D(), o=null, ultimo=-1, qU=-1;
    function verde(anno){ var ea=anno-265; return ea<=0?0:(.1+.9*RM.sfuma(0,300,ea))*RM.sfuma(0,30,ea); }
    RM.moduli.push(function(anno){
      if(!o){ o=(RM.MONUMENTI||[]).filter(function(m){ return m.id==='testaccio'; })[0]; if(!o||!o.g) { o=null; return; }
        o.g.add(vivo); o.g.add(mc);
        /* La fila di bestie sulla stradella dall'Emporio al piede della rampa (28 novembre 2026; l'utente: «senza nessuno che ci va a portare anfore»). Fonte: en.wikipedia,
           «Monte Testaccio», letta il 28 novembre 2026: «Empty amphorae were probably carried up the mound intact on the backs of donkeys or mules and then broken up on the spot»
           (lo stesso «al llom de cavalleries» di Remesal già citato). Otto bestie a 25 m l'una dall'altra, cariche verso il monte, e tre che tornano scariche sull'altro lato: quante,
           a che distanza e il ritorno a vuoto sono schema, detto nella scheda. Nessun mulattiere: le fonti lette non nominano chi le guidava. Una maglia sola nella stessa materia
           delle bestie della rampa (circa 2.700 triangoli in tutto); come quelle, solo negli anni dello scarico */
        var lin=((window.RM_TOPO||{}).strade||[])[35], gp=o.g.position;
        if(lin && lin.length>1 && RM.hSuolo){ var Bk=new RM.Costruttore(), A0=lin[0], A1=lin[lin.length-1], LL=Math.hypot(A1[0]-A0[0],A1[1]-A0[1]), ux=(A1[0]-A0[0])/LL, uz=(A1[1]-A0[1])/LL;
          var bestia=function(x,z,ry,carico){ var y=RM.hSuolo(x,z)+.1-gp.y; Bk.dentro(x-gp.x,y,z-gp.z,ry,function(){
            palla(Bk,.04,0,.1,0,MULO,.85,.9,1.9,6);
            [-1,1].forEach(function(a){ [-1,1].forEach(function(b){ arto(Bk,[a*.022,.07,b*.055],[a*.022,0,b*.058],.009,.008,MULO,4,false); }); });
            arto(Bk,[0,.11,.06],[0,.155,.1],.017,.013,MULO,5,false); palla(Bk,.021,0,.155,.118,MULO,.8,.8,1.5,5);
            if(carico) [-1,1].forEach(function(a){ palla(Bk,.03,a*.058,.1,-.01,ANF[(a+1)/2],1,1.2,1,6); }); }); };
          var ryA=Math.atan2(ux,uz), ryR=Math.atan2(-ux,-uz), q2;
          /* I mulattieri (28 novembre 2026; l'utente vuole anche chi guida le bestie). IPOTESI, come il bovaro delle chiatte (js/vita.js): nessuna fonte letta li nomina.
             Un uomo a piedi ogni due o tre bestie, sul lato esterno della stradella, all'altezza del collo della bestia; la figura comune della gente (RM.figura.uomo), ferma,
             in lana non tinta. Quanti e dove camminano è schema, detto nella scheda */
          var posti=RM.testaccio.mulattieri=[], uomo=function(x,z,ry,k){ posti.push([x-gp.x,z-gp.z,RM.hSuolo(x,z)+.1-gp.y,ry,k]); };      // fatti più sotto, quando c'è RM.figura (js/vita.js si carica dopo)
          for(q2=0;q2<8;q2++){ var sA=1+q2*2.5; if(sA>LL-.6) break; bestia(A0[0]+ux*sA+uz*.09,A0[1]+uz*sA-ux*.09,ryA,true);      // all'andata, a destra
            if(q2%3===0) uomo(A0[0]+ux*(sA+.08)+uz*.22,A0[1]+uz*(sA+.08)-ux*.22,ryA,q2); }
          for(q2=0;q2<3;q2++){ var sR=3.2+q2*6; bestia(A0[0]+ux*sR-uz*.09,A0[1]+uz*sR+ux*.09,ryR,false);      // al ritorno, scariche
            if(q2===1) uomo(A0[0]+ux*(sR-.08)-uz*.22,A0[1]+uz*(sR-.08)+ux*.22,ryR,q2); }
          var carovana=Bk.maglia(RM.matPietra()); carovana.receiveShadow=true; carovana.castShadow=!RM.piccolo; o.g.add(carovana); RM.testaccio.carovana=carovana; }
        /* dopo il modulo dei monumenti (che qui si aggiunge in coda): la tinta dello stato «abbandonato» scurirebbe i cocci come un muro sporco, e l'erba incolta dello shader
           del prato (uCrepe; con uVerde scura come i rovi dei recinti) seguirebbe i tempi degli edifici. Qui: cocci appena più spenti col tempo, e l'erba incolta dello shader
           (chiazze larghe, uCrepe) che cresce secondo il verde del monte: per i tre quarti trecento anni dopo; le scarpate restano in parte scoperte dove le chiazze non arrivano */
        RM.moduli.push(function(a){ var u=o.mat.userData.u; o.mat.color.setScalar(1-.12*RM.sfuma(265,450,a)); u.uVerde.value=verde(a)>0?.002:0; u.uCrepe.value=.7*verde(a); /* uVerde appena sopra zero: nello shader del prato sceglie l'erba scura incolta invece della paglia chiara (che sui cocci sembrava calce); sul tipo 3 non accende altro */ }); var no=o.g.geometry.attributes.normal;
        /* la trama dei cocci, da vicino: una tela di 256 punti con circa quattrocento frammenti (da 6 a 20 cm) su un fondo scuro, e qualche scaglia bianca di calce; un riquadro
           copre 2,5 m. Da lontano le mipmap la riducono a un tono medio, più scuro di un quarto: la screziatura per vertice fa il resto. Disegno generico, non un rilievo */
        var cv=document.createElement('canvas'); cv.width=cv.height=256; var cx=cv.getContext('2d'), sm=5, q, v, ox, oy;
        function rn(){ sm=(sm*16807)%2147483647; return (sm-1)/2147483646; }
        cx.fillStyle='#6b5a50'; cx.fillRect(0,0,256,256);
        for(q=0;q<420;q++){ var x0=rn()*256, y0=rn()*256, rr=6+rn()*14, a0=rn()*6.28, l=Math.round(195+rn()*60), pts=[];
          for(v=0;v<4+Math.floor(rn()*2);v++){ var an=a0+v*1.4+(rn()-.5)*.8, rv=rr*(.6+.5*rn()); pts.push([Math.cos(an)*rv,Math.sin(an)*rv*.75]); }
          cx.fillStyle=rn()<.06?'rgb(250,246,236)':'rgb('+l+','+Math.round(l*(.88+.08*rn()))+','+Math.round(l*(.8+.1*rn()))+')';
          for(ox=-256;ox<=256;ox+=256) for(oy=-256;oy<=256;oy+=256){ cx.beginPath(); pts.forEach(function(p,k){ cx[k?'lineTo':'moveTo'](x0+ox+p[0],y0+oy+p[1]); }); cx.closePath(); cx.fill(); } }
        var tx=new THREE.CanvasTexture(cv); tx.wrapS=tx.wrapT=THREE.RepeatWrapping; tx.encoding=THREE.sRGBEncoding; tx.anisotropy=4;
        var po=o.g.geometry.attributes.position.array, uv=new Float32Array(po.length/3*2), TT=.25;
        for(q=0;q<po.length/3;q++){ var px=po[q*3], py=po[q*3+1], pz=po[q*3+2], f3=Math.floor(q/3)*9, nx=no.array[f3], ny=no.array[f3+1], nz=no.array[f3+2], lh=Math.hypot(nx,nz)||1;      // per faccia: i ripiani in pianta, le scarpate lungo il fianco (se no la trama si stira a strisce)
          if(Math.abs(ny)>.75){ uv[q*2]=(px*.8+pz*.6)/TT; uv[q*2+1]=(pz*.8-px*.6)/TT; } else { uv[q*2]=(-px*nz+pz*nx)/lh/TT; uv[q*2+1]=(py*1.25+(px*nx+pz*nz)/lh*.3)/TT; } }
        o.g.geometry.setAttribute('uv',new THREE.BufferAttribute(uv,2)); o.mat.map=tx; o.mat.needsUpdate=true; }
      var tq=RM.QUALITA&&RM.QUALITA.verde, fr=tq&&tq[RM.q]!=null?tq[RM.q]:1;
      vivo.visible=anno<265.5; if(RM.testaccio.carovana) RM.testaccio.carovana.visible=vivo.visible;
      if(RM.testaccio.mulattieri && !RM.testaccio.uomini && RM.figura){ var Bu=new RM.Costruttore(), LANA=RM.lanaGrezza||{};      // i mulattieri della stradella (più sopra): la figura comune, ferma, in lana non tinta
        RM.testaccio.mulattieri.forEach(function(p){ RM.figura.uomo(Bu,p[0],p[1],p[2],[LANA.crema,LANA.bruno,LANA.grigio][p[4]%3],null,p[3]); });
        var mu=RM.testaccio.uomini=Bu.maglia(RM.matPietra()); mu.receiveShadow=true; mu.castShadow=!RM.piccolo; o.g.add(mu); }
      if(RM.testaccio.uomini) RM.testaccio.uomini.visible=vivo.visible;
      if(fr===qU && (anno===ultimo || (RM.inViaggio && Math.abs(anno-ultimo)<.05))) return; ultimo=anno; qU=fr;      // all'arrivo l'anno esatto (28 novembre 2026)
      var v=verde(anno);
      var nn=0; cespi.forEach(function(e){ var w=Math.max(0,Math.min(1,(v-.3-.6*e.soglia)*4)); if(w<=0||e.q>=fr) return;
        dm.position.set(e.x,e.y,e.z); dm.rotation.set(0,e.ry,0); var sc=e.sc*(.35+.65*w); dm.scale.set(sc,sc,sc); dm.updateMatrix(); mc.setMatrixAt(nn++,dm.matrix); });
      mc.count=nn; mc.visible=nn>0; mc.instanceMatrix.needsUpdate=true;
    });
    RM.testaccio={vivo:vivo, cespugli:mc, verde:verde};      // per le prove
 }},
 /* ======== Inventario del 22 novembre 2026: i monumenti che mancavano, al loro posto antico. Fonti lette: Platner e Ashby (LacusCurtius), it.wikipedia, OpenStreetMap (Overpass,
    Nominatim, API), annotate voce per voce; ciò che è detto «indicativo» non viene da una fonte. Le misure in metri delle fonti stanno nei commenti; nel modello 1 unità = 10 m. ======== */
 /* Colonna di Marco Aurelio (176-193): «100 Roman feet (29.77 metres)» fra plinto, fusto e capitello; fusto di 26,50 m con 3,90 di diametro; plinto e toro alti 1,385; capitello dorico di 1,5
    (Platner e Ashby, Columna M. Aurelii Antonini). Posizione: OpenStreetMap, way 201735339. Il piedistallo antico, oggi in parte sotto il suolo e rifasciato da Sisto V, è indicativo (circa 10 m);
    del recinto con il tempio del Divo Marco, che Platner crede a ovest della colonna, non si conosce la pianta. */
 {id:'colonnamarco', nome:'Colonna di Marco Aurelio', x:-44,z:-92.8, ry:0, zone:[[0,0,2.2]], fa:function(B){
    B.scatola(.8,.95,.8,0,-.1,0,P.marmo).scatola(.9,.1,.9,0,.85,0,P.marmo);                        // piedistallo e cornice (indicativi)
    B.cilindro(.235,.1385,0,.95,0,P.marmo,.215,18);                                                  // plinto e toro
    B.coclide(.195,.18,2.65,0,1.0885,0,21,P.marmo);                                                  // il fusto col fregio a spirale (ventuno giri è il numero corrente, non letto in Platner): rastrema meno di quello di Traiano
    B.scatola(.44,.15,.44,0,3.7385,0,P.marmo).cilindro(.14,.12,0,3.8885,0,P.marmo,.12,12);           // capitello dorico e tamburo in cima
 }},
 /* La statua equestre di Marco Aurelio in due posti (27 novembre 2026; fonti in coda a src/testi/topografia-fonti.md, «Marco Aurelio, Pigna, Ara Pacis»). Dove stesse in antico
    non si sa: «alcuni dicono si trovasse nel Foro Romano, altri a piazza Colonna» (it.wikipedia, che cita i Musei Capitolini). Qui la seconda, accanto alla colonna di Marco Aurelio,
    26 m a nord della colonna, rivolta verso di lei, 47 m a ovest dell'asse della via Lata (punto e orientamento: scelta). I Musei Capitolini: al Laterano «first recorded in the tenth century», ma «likely» lì «from at least the end of the eighth
    century»: qui al Laterano dal 790 (anno: scelta), nel campo davanti al Patriarchio, a nord del palazzo verso la Scala Santa (punto e orientamento: scelta). */
 {id:'marcoaurelio', nome:'Statua equestre di Marco Aurelio', etichetta:'Marco Aurelio', x:-44,z:-90.2, ry:PI, zone:[[0,0,.45]], fa:function(B){ marcoAurelio(B); }},
 {id:'marcoaureliolat', nome:'Statua equestre di Marco Aurelio al Laterano', etichetta:'Marco Aurelio', x:180.2,z:57.6, ry:-PI/2+.1, zone:[[0,0,.45]], fa:function(B){ marcoAurelio(B); }},
 /* La Pigna in due posti (27 novembre 2026). In antico: «forse nel Campo Marzio» (Musei Vaticani); «near the Pantheon next to the Temple of Isis» (en.wikipedia, dalla pagina storica
    del Vaticano): qui dentro il recinto dell'Iseo, su una base (punto e base: schema). Nell'atrio di San Pietro la nomina per primo Pietro Mallio (1159-1181): «ad pineam aeneam,
    quae est in paradiso»; Stefano II (752-757) mise sopra il cantaro «aereum ... tegumenum», una copertura di bronzo, e a quegli anni gli studiosi (van den Hoek) legano «probabilmente»
    l'arrivo della pigna (Roger Pearse, che cita Krautheimer e van den Hoek). Qui nell'atrio dal 755 (anno: scelta dentro quegli anni), dentro la vasca della fontana, sotto il baldacchino
    di bronzo a quattro colonne di Paolino da Nola (Lettera 13, 13), che il modello già disegna. */
 {id:'pigna', nome:'Pigna di bronzo', etichetta:'Pigna', x:-51.6,z:-64.2, ry:0, zone:[], fa:function(B){      // senza «come»: l'Iseo viene dopo nella lista
    B.scatola(.2,.14,.2,0,0,0,P.marmo).scatola(.23,.02,.23,0,.13,0,P.marmo); pigna(B,.15); }},      // la base (schema: 1,5 m di marmo)
 {id:'pignapietro', nome:'Pigna di bronzo nell\'atrio di San Pietro', etichetta:'Pigna', x:-250.61,z:-108, ry:0, come:'pietro', zone:[], fa:function(B){
    B.cilindro(.07,.1,0,.16,0,P.marmo,null,10); pigna(B,.26); }},      // su un piede basso dentro la vasca (schema)
 /* Orologio di Augusto. L'obelisco di Psammetico II, portato da Augusto nel 10 a.C., è alto 21,79 m e fa da gnomone a una meridiana: un pavimento di marmo a nord, con le linee di bronzo dorato
    (Platner e Ashby, Obeliscus Augusti; Plinio NH XXXVI 72). In piedi nell'VIII secolo (Itinerario di Einsiedeln), caduto in data ignota. Stava sotto piazza del Parlamento, dove se ne trovarono i pezzi
    nel 1502 e la meridiana nel 1748 (it.wikipedia «Obelisco di Montecitorio»; Nominatim, way 28157922). In cima, la sfera di cui parla Plinio. Lunghezza della meridiana (circa 50 m, l'ombra di
    mezzogiorno d'inverno) dal calcolo di Thayer nella stessa pagina; larghezza del pavimento e altezza del basamento indicative.
    L'Ara Pacis, che stava qui dentro, dal 27 novembre 2026 è la voce arapacis, subito dopo.
    Colonna di Antonino Pio (161): monolite di granito rosso alto 14,75 m con 1,90 di diametro, su un piedistallo di marmo bianco, con la statua di Antonino in cima come sulle monete
    (Platner e Ashby, Columna Antonini Pii). Posizione da it.wikipedia (41,90155 N, 12,47742 E); altezza del piedistallo indicativa. */
 {id:'orologio', nome:'Orologio di Augusto', x:-56.68,z:-108.69, ry:0, zone:[[0,0,1.4],[0,-2.8,2.4],[-8.62,8.12,.7]], fa:function(B){      // 27 novembre 2026: l'Ara Pacis è una voce a sé (arapacis, qui sotto), con la sua zona
    var X=-56.68, Z=-108.69;
    luogo(B,X,Z,X,Z,0,.4,function(B){
      obelisco(B,2.18,.24,.3,0,0,0,0,P.granitoVaticano); B.geo(new THREE.SphereGeometry(.09,10,8).translate(0,2.57,0),P.oro);           // basamento, fusto e sfera
      B.scatola(1.6,.04,5.2,0,0,-2.85,P.marmo).scatola(.05,.045,5,0,0,-2.85,P.oro);                               // il pavimento della meridiana e la linea di bronzo dorato
    });
    luogo(B,X,Z,-65.3,-100.57,0,.3,function(B){                                                                    // colonna di Antonino Pio
      B.scatola(.36,.25,.36,0,0,0,P.marmo).cilindro(.095,1.475,0,.25,0,P.granito,.085,14).scatola(.22,.06,.22,0,1.725,0,P.marmo).cilindro(.04,.16,0,1.785,0,P.statua,.04,6);
    });
 }},
 /* L'Ara Pacis Augustae (13-9 a.C.), voce a sé dal 27 novembre 2026 (prima stava nel gruppo dell'orologio con «misure a memoria»). Platner e Ashby, «Ara Pacis Augustae», letta quel
    giorno: «on the west side of the via Flaminia», dove oggi è palazzo Fiano-Almagià; il recinto di marmo bianco «about 6 metres high», «11.625 metres east and west, and 10.55 north and
    south»; «In the middle of the east and west sides were entrances flanked with pilasters»; «The altar itself was not found» (allora: fu trovato negli scavi del 1937-1938). Prima
    il recinto era girato di 90 gradi, con le misure scambiate e alto 4,6 m. Il posto resta quello di prima (palazzo Fiano, Nominatim way 80220845): il lato est sta 10 m a ovest dell'asse della via Lata.
    Gradino, altare e lesene sono uno schema; la scala davanti alla porta ovest della ricostruzione di oggi non c'è, perché le fonti lette non la descrivono. Sito del museo
    (arapacis.it, «The Ara Pacis in the Field of Mars»): il suolo salì per le piene del Tevere, un muro tentò di fermarlo invano, e per più di mille anni l'altare fu dimenticato;
    quando sparì alla vista non lo dice: qui resta in piedi fino all'852. Chiuso al culto nel 392 come i templi (scelta del modello), poi «abbandonato, ma in piedi». */
 {id:'arapacis', nome:'Ara Pacis', x:-50.55,z:-120.69, ry:0, zone:[[0,0,.85]], fa:function(B){
    B.scatola(1.22,.04,1.11,0,0,0,P.marmo);                                                                       // il gradino sotto il recinto (schema)
    B.scalaDritta(.63,0,0,.5,.04,0,1,.16).scalaDritta(-.63,0,0,-.5,.04,0,1,.16);                                  // giro A: le due soglie per il collaudo
    B.scatola(1.1625,.56,.06,0,.04,.4975,P.marmo).scatola(1.1625,.56,.06,0,.04,-.4975,P.marmo);                    // i lati nord e sud, lunghi 11,6 m
    [-1,1].forEach(function(q){ B.scatola(.06,.56,.37,q*.55125,.04,.3425,P.marmo).scatola(.06,.56,.37,q*.55125,.04,-.3425,P.marmo);      // i lati est e ovest, con la porta in mezzo (larga 3,2 m: schema)
      B.scatola(.08,.56,.05,q*.56,.04,.18,P.marmo).scatola(.08,.56,.05,q*.56,.04,-.18,P.marmo); });                 // le lesene ai lati delle porte
    [[-1,-1],[-1,1],[1,-1],[1,1]].forEach(function(q){ B.scatola(.08,.56,.08,q[0]*.56,.04,q[1]*.505,P.marmo); });   // le lesene agli angoli
    B.scatola(.62,.06,.5,0,.04,0,P.marmo).scatola(.5,.14,.36,0,.1,0,P.marmo);                                       // l'altare a gradini (schema)
 }},
 /* Obelisco degli Horti Sallustiani: copia romana, alta 13 m, dei geroglifici dell'obelisco di Ramesse II del Circo Massimo; in piedi nell'VIII secolo (Itinerario di Einsiedeln); nel XV secolo
    a terra in due pezzi. La base di granito, di 2,50 x 2,55 m, fu ritrovata nel 1843 fra via Sicilia, via Sardegna, via Toscana e via Abruzzi (Platner e Ashby, Obeliscus Hortorum Sallustianorum).
    Il punto è via Toscana (Nominatim, way 4951071): vale per il luogo del ritrovamento; dell'ippodromo degli horti, sulla cui spina it.wikipedia lo pone, non si conosce la pianta. Altezza della base indicativa. */
 {id:'obeliscosallustiano', nome:'Obelisco degli Horti Sallustiani', x:51.38,z:-182.26, ry:0, zone:[[0,0,1]], fa:function(B){ obelisco(B,1.3,.135,.25,0,0,.255,P.granito,P.granitoVaticano); }},      // 3 dicembre 2026: il fusto della tinta delle fotografie (Trinità dei Monti), il basamento resta
 /* Piramide di Gaio Cestio (18-12 a.C.): alta 36,40 m, base quadrata di 29,50 m (it.wikipedia «Piramide Cestia»; Platner e Ashby danno 27 e circa 22). Contorno e orientamento: OpenStreetMap,
    way 432946457. Dal 271-275 è murata nella cinta Aureliana. */
 {id:'piramide', nome:'Piramide Cestia', x:-36.84,z:178.38, ry:1.152, zone:[[0,0,2.4]], fa:function(B){ B.scatola(3.05,.08,3.05,0,-.03,0,P.travertino).cono(2.086,3.64,0,.05,0,P.marmo,4); }},
 /* Castra Praetoria (21-23): rettangolo di 440 x 380 m; mura alte 4,73 m; dentro, lungo le mura, una fila di camere alte 3 m con un camminamento sopra; porta ovest a 190 m dal lato nord
    (Platner e Ashby, Castra Praetoria). Aureliano fa entrare nella sua cinta il lato nord, quello est e metà del lato sud (in js/mura.js, da OpenStreetMap); qui c'è il resto, che Costantino
    smantella nel 312 quando scioglie i pretoriani (Zosimo II 17, citato da Platner). Spessore dei muri, larghezza delle camere e torri della porta indicativi. */
 /* Niente insulae dentro il campo (25 novembre 2026; prima ce n'erano 33 nel 300, quando era una caserma). Dentro c'erano gli alloggi lungo le mura, le vie, i sacelli e l'armeria
    (Platner e Ashby); dopo il 312 Costantino «dismantled their barracks», e nel campo si è trovato un cimitero cristiano dell'inizio del VI secolo: case non ne dice nessuno,
    e il recinto resta vuoto in ogni anno. La zona è il rettangolo dei quattro spigoli, girato come il campo (0,348 rad). */
 /* 27 novembre 2026: i muri sono di mattone fino alla cornice di mattoni sagomati (2,96 m), poi parapetto e merli per 1,20 m, i merli a 3 m l'uno dall'altro (LTUR, per i lati
    nord ed est; il lato ovest era più spesso); prima avevano una copertina di tufo, e con le camere intonacate in cima dall'alto si leggevano come un nastro bianco. Le camere:
    reticolato di tufo, una porta per cella (larghe 3,60 m in media, alte 3), il camminamento lastricato sopra. Dentro, le caserme e il resto (CASTRA_DENTRO, più sopra). */
 {id:'castrapretorio', nome:'Castra Praetoria', x:179,z:-156.5, ry:0, zone:CASTRA.zone.concat([[0,0,[16.4,19.1],0,.348]]), fa:function(B){
    var X=CASTRA.C[0], Z=CASTRA.C[1];
    CASTRA.muri.forEach(function(p){ luogo(B,X,Z,p.x,p.z,p.ang,.6,function(B){ castraMuro(B,p,false); }); });
    CASTRA.camere.forEach(function(p){ luogo(B,X,Z,p.x,p.z,p.ang,.6,function(B){ castraCamere(B,p,false); }); });
    luogo(B,X,Z,CASTRA.porta[0],CASTRA.porta[1],CASTRA.ang,.6,function(B){
      [-1,1].forEach(function(s){ B.scatola(.5,.75,.6,s*.55,-.05,0,P.mattone); });
      B.scatola(.6,.62,.36,0,-.05,0,P.mattone).vano(0,-.05,.19,1,0,.36,.45).vano(0,-.05,-.19,-1,0,.36,.45);
    });
    CASTRA_DENTRO.edifici.forEach(function(o){ castraEdificio(B,X,Z,o,false); });
    CASTRA_DENTRO.vie.forEach(function(v){ var a=CASTRA_DENTRO.campo(v[0][0],v[0][1]), b=CASTRA_DENTRO.campo(v[1][0],v[1][1]), L=Math.hypot(b[0]-a[0],b[1]-a[1]), n=Math.max(1,Math.round(L/2)), ang=Math.atan2(-(b[1]-a[1]),b[0]-a[0]);
      for(var k=0;k<n;k++){ var t=(k+.5)/n, x=a[0]+(b[0]-a[0])*t, z=a[1]+(b[1]-a[1])*t; B.dentro(x-X,Math.max(RM.h(x,z),RM.h(x+.8,z),RM.h(x-.8,z),RM.h(x,z+.8),RM.h(x,z-.8))-quota(X,Z)-.05,z-Z,ang,function(B){ B.scatola(L/n+.05,.2,L<5?.5:.9,0,-.12,0,VIE_C); }); } });      // vie di 9 m (strada di Lanciani 5 m), posate sul punto più alto del tratto: schema
 }},
 /* Dopo il 312: «Constantine disbanded the praetorian guard and dismantled their barracks, presumably by destroying the inner walls that had not been used by Aurelian»
    (Platner e Ashby, da Zosimo II 17: «destroyed the fortresses in which they used to reside»). Qui: il lato ovest e la metà ovest del lato sud rasati a monconi, salvo un
    tratto in piedi («a part of the west wall is reported as standing in the sixteenth century»: quale tratto non si sa, schema); le caserme rase alle fondamenta, che l'erba
    copre con gli anni (lo stato «abbandonato»); le camere addossate ai lati nord, est e sud-est, entrati nelle mura di Aureliano, restano. Dopo, per la Soprintendenza, il campo
    resta «sostanzialmente non occupato dall'età medievale sino al XVII secolo». Dall'inizio del VI secolo il cimitero cristiano (TOMBE in js/scene-tappe.js). */
 {id:'castrapretoriorasa', nome:'Castra Praetoria', x:179,z:-156.5, ry:0, zone:[], fa:function(B){
    var X=CASTRA.C[0], Z=CASTRA.C[1];
    CASTRA.muri.forEach(function(p,i){ luogo(B,X,Z,p.x,p.z,p.ang,.6,function(B){ if(i>=2&&i<=4) castraMuro(B,p,false); else if(i%5!==3) castraMuro(B,p,true); }); });
    CASTRA.camere.forEach(function(p,i){ luogo(B,X,Z,p.x,p.z,p.ang,.6,function(B){ if(p.tiene) castraCamere(B,p,false); else if(i%4) castraCamere(B,p,true); }); });
    luogo(B,X,Z,CASTRA.porta[0],CASTRA.porta[1],CASTRA.ang,.6,function(B){ [-1,1].forEach(function(s){ B.scatola(.5,.2,.6,s*.55,-.05,0,P.mattone); }); });
    CASTRA_DENTRO.edifici.forEach(function(o){ castraEdificio(B,X,Z,o,true); });
 }},
 /* Terme di Nerone (62 o 64), rifatte da Alessandro Severo nel 227 e da allora dette Alessandrine: «a rectangular area extending from the north-west corner of the Pantheon to the stadium
    of Domitian, an area of about 190 by 120 metres, and fronted north», con il caldarium che sporge dal centro del lato sud (Platner e Ashby, Thermae Neronianae). Il riquadro sta fra lo stadio
    del modello e il Pantheon, alla latitudine di palazzo Madama, dove ne restano muri (Nominatim, relazione 76432). La pianta interna è quella schematica delle altre terme. */
 {id:'termenerone', nome:'Terme di Nerone e di Alessandro', x:-85.8,z:-79.5, ry:0,      // giro 3 (riserva 267): 75 m più a nord (prima z -72), perché l'angolo sud-est del riquadro stia all'angolo nord-ovest del Pantheon come dice Platner; Sant'Eustachio resta fuori, a sud
 zone:[[-5,0,6.2],[5,0,6.2]], fermo:[[0,-.7,9.7,5.5]], fa:function(B){      // giro 3: nel posto nuovo il terreno all'angolo nord-ovest stava alla quota del pavimento delle palestre (41 punti alla stessa quota nel collaudo): il piano fermo lo tiene sotto. 27 novembre 2026, pianta propria: frigidarium al centro del lato nord, tepidarium, caldarium che sporge dal centro del lato sud, grandi cortili a colonne a est e a ovest della sala centrale, quattro sale per parte del caldarium (Platner e Ashby). Misure delle sale e altezze: schema
    corpoTerme(B,{W:19,D:10.6,z0:-6,hb:1.8,sala:[5,2.2,3.2],nat:[4.4,2.4],frig:'sala',ingresso:true,pal:[5,6.4],cald:{forma:'tondo',r:1.4,sporge:1.6,h:2.8},tep:{forma:'rett',w:1.6,d:1.4}}); }},
 /* Terme di Agrippa (25-19 a.C.): orientate nord-sud sull'asse del Pantheon, circa 100-120 m da nord a sud e 80-100 da est a ovest; appena a nord del centro una sala rotonda di circa 25 m,
    di un rifacimento non anteriore ad Alessandro Severo, l'«arco della Ciambella» (Platner e Ashby, Thermae Agrippae). Centro: OpenStreetMap, relazione 6596512. Altezze indicative. */
 {id:'termeagrippa', nome:'Terme di Agrippa', x:-68.78,z:-49.23, ry:0, zone:[[0,-2.5,5],[0,2.5,5]], fa:function(B){
    /* Giro 2 (4 dicembre 2026): prima un solo blocco di 90 x 110 m sotto un unico tetto a due falde. Ora due corpi di altezza diversa (schema: la fonte dice che la disposizione delle
       sale «is uncertain»): a nord, attorno alla rotonda, sale basse col tetto piano e un'ala a falde a est; a sud un corpo più alto. Sulla cupola della rotonda le costolature lungo i
       meridiani: «the earliest known example of meridian ribs in its dome» (Platner e Ashby, Thermae Agrippae); numero e sporgenza delle costole: schema. */
    B.scatola(9,1.3,6.1,0,0,-2.45,P.intonaco).falde(6.1,.35,3,3,1.3,-2.45,P.coppi,PI/2,P.intonaco);
    B.scatola(9,1.8,5.1,0,0,2.95,P.intonaco).falde(5.2,.4,9.2,0,1.8,2.95,P.coppi,PI/2,P.intonaco);
    B.cilindro(1.25,1.9,0,0,-1,P.mattone,null,24).cupola(1.25,0,1.9,-1,P.intonaco,.55);
    (function(){ var R=1.265, k, s, f0, f1, fm, g, lun;                                                                         // otto costole di mattone, quattro conci ciascuna
      for(k=0;k<8;k++) for(s=0;s<4;s++){ f0=s*PI/8; f1=(s+1)*PI/8; fm=(f0+f1)/2;
        lun=Math.hypot(R*(Math.cos(f1)-Math.cos(f0)),.55*R*(Math.sin(f1)-Math.sin(f0)));
        g=new THREE.BoxGeometry(lun+.02,.05,.07); g.rotateZ(Math.atan2(.55*Math.cos(fm),-Math.sin(fm))); g.rotateY(-k*PI/4);
        g.translate(R*Math.cos(fm)*Math.cos(k*PI/4),1.9+.55*R*Math.sin(fm),-1+R*Math.cos(fm)*Math.sin(k*PI/4)); B.geo(g,P.mattone); } })();
    /* 27 novembre 2026: «the caldarium was probably directly west of the circular hall» (Platner e Ashby, Thermae Agrippae): una sala più alta a ovest della rotonda, con l'abside
       verso ovest e le finestre al sole del pomeriggio. Forma e misure: schema, perché la fonte dice «probably» e la disposizione delle altre sale «is uncertain». */
    B.scatola(2.4,1.65,2.8,-3.1,0,-1,P.intonaco).falde(2.9,.5,2.5,-3.1,1.65,-1,P.coppi,PI/2,P.intonaco).cilindro(.9,1.4,-4.3,0,-1,P.intonaco,null,12).cupola(.9,-4.3,1.4,-1,P.intonaco,.6);
    B.aperture(-4.3,.41,-1.9,.41,2,.75,.7,.5);
    B.aperture(-4.5,5.5,4.5,5.5,9,.15,.7).aperture(4.5,-5.5,-4.5,-5.5,9,.15,.7);
 }},
 /* Tempio del Divo Adriano (145): periptero ottastilo, tredici colonne sui fianchi; restano undici colonne del lato nord, alte 15 m con 1,44 di diametro, su un podio di peperino alto 4 m
    (Platner e Ashby, Hadrianeum; it.wikipedia «Tempio di Adriano»). Posizione e orientamento: l'edificio della Borsa che lo ingloba (Nominatim, way 130920782), con il fianco nord sul limite
    di piazza di Pietra. Fronte a est, verso la via Lata: a memoria. Larghezza e lunghezza (circa 28 x 47 m) vengono dal numero e dal diametro delle colonne con un interasse indicativo. */
 {id:'tempioadriano', nome:'Tempio di Adriano', x:-48.7,z:-80.9, ry:1.641, zone:[[0,0,3.2]], fa:function(B){ tempietto(B,2.8,4.7,.4,1.5,8,0,0,0,true); }},
 /* Tempio del Divo Claudio sul Celio (iniziato nel 54, rifatto da Vespasiano): piattaforma di 180 x 200 m su muri alti fino a 15 m; tempio esastilo, con tre colonne di profondità nel pronao,
    rivolto verso il Palatino (it.wikipedia «Tempio del Divo Claudio»). Centro da it.wikipedia; il lato est è parallelo a via Claudia (OpenStreetMap, way 129115593), dove resta la facciata a nicchie
    della mostra d'acqua. Le misure del tempio sono indicative. */
 {id:'tempioclaudio', nome:'Tempio di Claudio', x:64.72,z:50.57, ry:-1.21, zone:[[0,0,[6,5],4]], libere:[[0,0,[10,9],1.4]], fa:function(B){      /* libere (4 dicembre 2026, verifica dei templi): tre insulae stavano a 24-28 m dai muri della piattaforma con case larghe fino a 45 m, cioè addossate alle arcate ovest, al lato sud e alle nicchie di via Claudia; ora il centro di una casa resta a 38 m dal muro (2,4 + 1,4 unità) */      // la zona spiana solo sotto la piattaforma e finisce ai suoi muri (25 novembre 2026; prima sei cerchi sfumati su 70 m facevano un cumulo di terra)
    /* La piattaforma sale di 8,5 m sopra la spianata (23 novembre 2026): prima il suo piano era a filo del terreno, e a sud-est il pendio del Celio, più alto, ne copriva un angolo.
       Dal vero la terrazza dominava la valle del Colosseo con le sue sostruzioni e verso il colle arrivava alla quota della cima; l'altezza qui è indicativa.
       Dal 25 novembre 2026 i muri di sostegno scendono fino al piede del colle e ciascun lato ha la sua sostruzione (Platner e Ashby, Templum Claudii, letta quel giorno): a ovest
       «double rows of travertine arches with engaged columns and entablature» (due ordini di arcate: it.wikipedia «Tempio del Divo Claudio», in basso piatte, in alto ad arco);
       a nord «what seem to be reservoirs for water», una fila di stanze a volta; a est, il ninfeo di Nerone, «alternately square and semicircular recesses»; a sud, il lato meno
       elaborato (it.wikipedia). Qui +z è l'ovest, -x il nord, -z l'est, +x il sud. Numero e misura dei vani sono indicativi.
       Orientamento e scale (25 novembre 2026, src/testi/topografia-fonti.md, sezione 2): il tempio guarda a ovest (+z) come nel disegno del Cinquecento del frammento perduto 5c della pianta
       marmorea, «oriented to the W, and with four steps in front providing access to its podium» (Stanford Digital Forma Urbis, scheda 4b, dal Lexicon di Buzzetti). L'«ovest» della pianta,
       girata di circa 21 gradi, è il lato di via Claudia del modello, che è storto allo stesso modo. Il «fronting towards the north» di Platner viene dalla combinazione dei frammenti
       proposta da Hülsen nel 1903, che lui stesso dà per condizionata. Scale della piattaforma: a nord «einer nach dem Colosseum hinabführenden Freitreppe» (Hülsen 1907, pp. 232-234: ne
       restavano tracce), a sud una rampa a gradini che sale dal piano più basso (pianta marmorea, scheda 4b). Di nessuna delle due si sanno posto e misure: qui stanno sull'asse nord-sud,
       dove la pianta mostra i sentieri che vanno al tempio, larghe 24 e 16 m; la pendenza della scalinata e il numero dei gradini sono uno schema. */
    B.scatola(20,3.92,18,0,-3.07,0,P.tufo).scatola(19.6,.06,17.6,0,.87,0,P.prato);                // la piattaforma, a giardino, coi muri fino al piede del colle (4 dicembre 2026: il tufo finisce dentro la cornice, non più alla sua quota)
    B.scatola(20.06,.12,18.06,0,.78,0,P.travertino);                                                // la cornice in cima ai muri
    B.scatola(20.04,3.9,.04,0,-3.07,9,P.travertino);                                               // ovest: la fronte di travertino
    B.aperture(-10,9,10,9,18,-2.75,1.05,.62).aperture(-10,9,10,9,18,-1.45,1.4,.62);               // le due file di arcate (27 novembre 2026: tutte e due ad arco, «double rows of travertine arches», Platner e Ashby; prima quella bassa era piatta)
    B.colonne(-8.89,9.06,8.89,9.06,17,2.6,.07,-2.95,P.travertino);                                 // le semicolonne fra un'arcata e l'altra
    B.scatola(20.04,.12,.1,0,-1.62,9.03,P.travertino).scatola(20.04,.1,.1,0,-.1,9.03,P.travertino);      // la trabeazione sopra ciascun ordine («with engaged columns and entablature»)
    for(var nb=0;nb<26;nb++) B.scatola(20.02,.012,.05,0,-2.95+nb*.15,9.04,P.ombra);                // i filari dei blocchi a bugnato (Hülsen 1907, p. 232: «lesene a bugne»; qui solo le commessure orizzontali, schema)
    B.aperture(-10,-9,-10,9,16,-2.95,.95,.7);                                                      // nord: le stanze a volta delle cisterne
    B.scatola(20.04,3.9,.04,0,-3.07,-9,P.mattone).scatola(.04,3.9,18.04,-10,-3.07,0,P.mattone);      // est e nord: muri di mattoni («the brick facing of the concrete substructures on the east», Platner e Ashby; a nord «Reste grosser Ziegelmauern», Hülsen 1907)
    var ter=suTerreno(64.72,50.57,-1.21), piedeEst=function(lx){ return Math.max(-2.5,ter(lx,-9.5)+.06); };      // 27 novembre 2026: il terreno lungo via Claudia sale verso sud; le nicchie partono dal suolo di quel punto (prima erano quasi tutte sotto terra)
    for(var nc=0;nc<14;nc++){ var xn=10-(nc+.5)*20/14, yn=piedeEst(xn); B.vano(xn,yn,-9.075,-1,0,.75,Math.min(1.3,.72-yn),nc%2===0); }        // est: le nicchie del ninfeo, quadre e a semicerchio alternate
    for(nc=1;nc<14;nc++) for(var n3=-1;n3<=1;n3++){ var x3=10-nc*20/14+n3*.17, y3=piedeEst(x3)+.25; B.vano(x3,y3,-9.075,-1,0,.1,Math.min(.55,.7-y3)); }      // fra l'una e l'altra «narrow semicircular niches in groups of three» (Platner e Ashby, Templum Claudii)
    /* il giardino della pianta marmorea (27 novembre 2026; Stanford, scheda 4b): «long, narrow strips» attorno al tempio, lette come siepi (Lloyd 1982), spazio libero davanti e
       dietro, sentieri sull'asse nord-sud dai bordi al tempio. Quante strisce, quanto distanti e quanto alte: schema */
    /* le siepi stanno in tempioclaudiosiepi, qui sotto: potate finché il tempio è in uso, poi macchie (27 novembre 2026) */
    B.scatola(15.6,.01,.5,0,.93,0,P.sabbia);                                                        // il sentiero sull'asse nord-sud, dal bordo nord al bordo sud
    B.dentro(0,.85,0,0,function(B){ tempietto(B,2.2,3.8,.35,1.4,6,0,0,0,false,2.75); });      // i gradini davanti al podio (pianta marmorea) fino al piano del giardino; giro A (5 dicembre 2026): prima quattro gradini alti 54 cm sopra la scala comune
    /* nord: la scalinata verso il Colosseo, dal piano del giardino al terreno della valle. Giro A (5 dicembre 2026): prima 44 gradini alti 82 cm che finivano 6 m sopra il suolo;
       ora poggia sul terreno disegnato (scalaSuolo, più sopra), con gradini di 20 cm, e arriva alla cornice in cima ai muri (0,90) */
    scalaSuolo(B,[[-15.2,0],[-10.03,0]],1.2,suSuolo(64.72,50.57,-1.21),{fino:.9});
    scalaSuolo(B,[[12.6,0],[10.03,0]],.8,suSuolo(64.72,50.57,-1.21),{fino:.9});                     // sud: la rampa a gradini, fino al terreno del Celio (giro A: prima sei gradini di 40 cm che finivano 6 m sopra il suolo)
 }},
 /* Le siepi del giardino del tempio di Claudio (27 novembre 2026, riserva 47): potate finché il tempio è curato; dopo la chiusura (392) nessuno le pota più e dal 440 al loro posto
    ci sono macchie e arbusti disordinati lungo le stesse file. Che le siepi si inselvatichissero non lo dice nessuna fonte: è ciò che succede a un giardino lasciato, e l'anno è una scelta. */
 /* 4 dicembre 2026 (verifica dei templi; l'utente: «una piattaforma verde enorme con un tempio piccolo in mezzo»): prima le siepi erano ventiquattro tratti di 9-15 m stretti attorno
    al tempio e il resto della piattaforma, 200 x 180 m, era un prato liscio. La fonte letta (Stanford, scheda 4b, 25 novembre) dice strisce lunghe e strette attorno al tempio, spazio
    libero davanti e dietro, sentieri sull'asse nord-sud dai bordi al tempio; sulla pianta di Lanciani (Forma Urbis Romae, 1901, tavole 29-30 e 35-36, guardata oggi) le strisce sono
    file parallele. Ora le strisce sono file lunghe 60 m parallele all'asse del tempio, sei per lato a nord e a sud, interrotte dal sentiero; davanti e dietro al tempio resta un
    viale libero largo quanto il tempio e i suoi gradini. Quante file, quanto lunghe e quanto distanti: schema (il disegno del frammento 5c non è stato guardato: il sito di Stanford
    e la sua copia nella Wayback Machine non rispondevano). */
 {id:'tempioclaudiosiepi', x:64.72,z:50.57, ry:-1.21, come:'tempioclaudio', fa:function(B){
    [-1,1].forEach(function(q){ [2.2,3.4,4.6,5.8,7,8.2].forEach(function(dx){ B.scatola(.14,.12,6,q*dx,.93,3.6,P.chioma).scatola(.14,.12,6,q*dx,.93,-3.6,P.chioma); }); });      // le file a nord e a sud del tempio, ogni fila in due pezzi ai lati del sentiero nord-sud
 }},
 {id:'tempioclaudiomacchie', x:64.72,z:50.57, ry:-1.21, come:'tempioclaudio', fa:function(B){
    var r=RM.casuale(441);
    function macchia(x0,z0,lx,lz){ var n=4+Math.floor(r()*3); for(var j=0;j<n;j++){ var t=(j+.5)/n+(r()-.5)*.25, rr=.12+.14*r();      // lungo la vecchia siepe, a ciuffi di misura diversa, con dei vuoti
      if(r()<.2) continue; var px=x0+(t-.5)*lx+(r()-.5)*.12, pz=z0+(t-.5)*lz+(r()-.5)*.12, pc=r()<.5?P.chioma:P.chioma2, sx=1+.5*r(), sy=.7+.4*r(), sz=1+.5*r();
      palla(B,rr,px,.935+rr*sy,pz,pc,sx,sy,sz,6); } }      // il fondo della macchia poggia 5 mm sopra il prato (se affonda, tocca il piano di sotto del giardino: facce alla stessa quota nel collaudo)
    [-1,1].forEach(function(q){ [2.2,3.4,4.6,5.8,7,8.2].forEach(function(dx){ macchia(q*dx,3.6,0,6); macchia(q*dx,-3.6,0,6); }); });
 }},
 /* Arco di Dolabella e Silano (10 d.C.), in travertino, poi sotto gli archi neroniani dell'acqua Claudia (Platner e Ashby, arcus). Contorno e orientamento: OpenStreetMap, way 135618677.
    Altezza e larghezza del fornice indicative. */
 {id:'dolabella', nome:'Arco di Dolabella e Silano', etichetta:'Arco di Dolabella', x:81.86,z:76.56, ry:.89, zone:[[0,0,.7]], fa:function(B){ arcoUno(B,.81,.52,.65,.4,.5,0,0,0,0,P.travertino);
    /* giro A (5 dicembre 2026, riserve 624 e 627): l'arco stava fino a 52 cm sopra il suolo disegnato da un lato; non si abbassa (sopra c'è la muratura dell'acquedotto, con
       la sua quota): i due piloni scendono fino a terra */
    var hD=suSuolo(81.86,76.56,.89); [-1,1].forEach(function(s){ var x=s*.3025, m=Math.min(hD(x-.1,-.26),hD(x+.1,-.26),hD(x-.1,.26),hD(x+.1,.26),hD(x,0))-.02; if(m<-.005) B.scatola(.205,-m,.52,x,m,0,P.travertino); }); }},
 /* Ludus Magnus, la caserma dei gladiatori accanto al Colosseo (Domiziano, rifatta sotto Traiano): celle su tre piani attorno a un cortile con un'arena ellittica e piccole gradinate
    (it.wikipedia «Ludus Magnus»). Orientamento e lunghezza (86 m) dalla parte scavata (OpenStreetMap, relazione 1894844), che è la metà nord; larghezza (circa 72 m) e arena (circa 62 x 45)
    a memoria, indicative. */
 {id:'ludusmagnus', nome:'Ludus Magnus', x:79.6,z:27.8, ry:-.296, zone:[[.233,.765,[5.15,3.8],1.2]], fermo:[[.233,.765,3.05,1.95,0,-.055]], fa:function(B){ ludusMagnus(B,suSuolo(79.6,27.8,-.296),.233,.765); }},      // 5 dicembre 2026 (giro B): ludusMagnus(), più sopra; il centro dell'arena sta in (.233, .765), 8 m a sud del punto del monumento (resti su OpenStreetMap); il punto non si sposta, perché ingressi, verde e regioni lo usano (prima, dal 25 novembre 2026: recinto di 87 x 73 m, celle profonde 12 m e alte 9,5, arena di 52 x 35 m)
 /* Meta Romuli: piramide fra il mausoleo di Adriano e il Vaticano, «larger than the pyramid of Cestius»; copriva l'incrocio di Borgo Nuovo con via di Porta Castello e Alessandro VI
    ne tolse la parte sud nel 1499 (Platner e Ashby, Meta Romuli). Il punto: via di Porta Castello prolungata (OpenStreetMap, way 202591024) fino a Borgo Nuovo, poco a nord del portico
    dei pellegrini: un'ipotesi. Misure: un decimo più della piramide Cestia, indicative. */
 {id:'metaromuli', nome:'Meta Romuli', x:-184,z:-111.9, ry:.0685, zone:[[0,0,2.3]], fa:function(B){ B.scatola(3.3,.08,3.3,0,-.03,0,P.travertino).cono(2.3,4,0,.05,0,P.marmo,4); }},
 /* Foro Boario. Posizioni e orientamenti da OpenStreetMap: tempio rotondo (way 251342364), di Portuno (way 251331418), arco di Giano (way 52924046), degli Argentari (way 123971358);
    lo sbocco della Cloaca da Nominatim (nodo 4754734734). Ercole Vincitore: venti colonne alte 10,6 m (it.wikipedia). Portuno: tetrastilo, pseudoperiptero, ionico (it.wikipedia), fronte
    a nord verso il fiume; podio e colonne di altezza indicativa. Arco di Giano: 12 m di lato e 16 di altezza, fornici di 10,60 x 5,70, quarantotto nicchie (Platner e Ashby, Ianus Quadrifrons);
    l'attico tolto nel 1827 non c'è. Arco degli Argentari (204): architrave su due piloni, alto 6,15 m, luce 3,30 (Platner e Ashby). Cloaca: arco di circa 4,5 m (a memoria). */
 {id:'foroboario', nome:'Foro Boario', x:-29,z:37, ry:0, altoFisso:2.0100255, raggioFisso:11.6825, zone:[[-8.57,4.76,1.2],[-7.45,-.89,1.3],[8.02,-2.06,1],[9.96,-3.56,.5],[-12.93,3.79,.5]], fa:function(B){      // altoFisso, raggioFisso: le misure del gruppo prima che i quattro pezzi qui sotto ne uscissero (27 novembre 2026)
    var X=-29, Z=37;
    /* il tempio rotondo, il tempio di Portuno, l'arco di Giano e l'arco degli Argentari sono monumenti a sé dal 27 novembre 2026 (id 'ercolevincitore', 'portuno', 'giano', 'argentari', qui sotto);
       lo sbocco della Cloaca Massima dal 28 novembre 2026 (id 'cloaca'): qui prima c'era un blocco «a memoria» */
 }},
 /* Lo sbocco della Cloaca Massima nel Tevere (28 novembre 2026). Platner e Ashby, Cloaca Maxima: «The three concentric arches at the mouth of it, which show a combination of Gabine
    stone and Grotta Oscura stone, are assigned to 100 B.C. or slightly before»; il canale presso il Foro è alto 4,20 m e largo 3,20; la bocca non ha misure nella voce. Il punto è quello
    di Nominatim (nodo 4754734734) portato sull'orlo dell'acqua del modello, a 5,6 unità dalla linea del fiume (sul punto vero il modello ha la riva asciutta); la fronte guarda il fiume.
    Qui: luce di 3,20 m come il canale, soglia appena sopra il pelo dell'acqua (y -0,50), tre ghiere che sporgono a gradini, alternate grigio (pietra gabina) e giallo (tufo di Grotta
    Oscura: quale ghiera sia di quale pietra è una scelta), muro di sponda lungo 14 m. Altezze, spessori e lunghezza del muro sono schema. Niente condotto sotterraneo. */
 {id:'cloaca', nome:'Sbocco della Cloaca Massima', etichetta:'Cloaca Massima', x:-42.19,z:40.94, ry:-1.035, zone:[], fa:function(B){      // il piede del monumento cade a y -0,78 (quota del terreno grezzo): il muro scende di 0,5 sotto, la soglia sta a +0,29 (y -0,49, appena sopra il pelo dell'acqua a -0,50), la cima a +0,78 (y 0)
    B.dentro(0,0,-.02,0,function(C){ muroForato(C,1.4,1.28,.04,[[0,.56,1.21]],P.granito,-.5); });                                      // la ghiera esterna e il muro di sponda
    B.dentro(0,0,-.06,0,function(C){ muroForato(C,1.4,1.28,.04,[[0,.44,1.15]],P.tufo,-.5); });                                         // la seconda
    B.dentro(0,0,-.1,0,function(C){ muroForato(C,1.4,1.28,.04,[[0,.32,1.09]],P.granito,-.5); });                                       // la terza, sulla luce del canale
    B.scatola(.56,.79,.12,0,-.5,-.06,P.tufo).scatola(1.4,1.28,.88,0,-.5,-.56,P.tufo);                                                    // sotto il pelo dell'acqua il muro è pieno; dietro, il corpo della sponda
    B.scatola(.32,.14,.01,0,.29,-.117,P.ombra).geo(new THREE.CircleGeometry(.16,10,0,Math.PI).translate(0,.43,-.115),P.ombra);          // il buio del condotto nella luce dell'arco
 }},
 /* Edifici del Foro Boario resi monumenti a sé il 27 novembre 2026: stesso disegno, stesso posto (il punto che il gruppo dava a luogo()), stessa quota del piede; ora hanno nome,
    scheda e storia propria. Fonti in coda a src/testi/topografia-fonti.md, «Mancanti aggiunti, secondo gruppo». */
 {id:'ercolevincitore', nome:'Tempio di Ercole Vincitore', etichetta:'Ercole Vincitore', x:-37.57,z:41.76, ry:0, zone:[], fa:function(B){      // il tempio rotondo, per Platner e Ashby (Hercules Victor, aedes) «the existing round temple which is the church of S. Maria del Sole»; il nome è discusso
    luogo(B,-37.57,41.76,-37.57,41.76,0,.9,function(B){
      B.cilindro(.92,.12,0,0,0,P.travertino,.88,24).cilindro(.42,1.06,0,.12,0,P.marmo,null,20);
      for(var k=0;k<20;k++){ var a=k*PI/10; B.colonne(.72*Math.cos(a),.72*Math.sin(a),.72*Math.cos(a),.72*Math.sin(a),1,1.06,.045,.12); }
      B.cilindro(.8,.08,0,1.18,0,P.marmo,null,24).cono(.82,.32,0,1.26,0,P.coppi,20);
    });
 }},
 {id:'portuno', nome:'Tempio di Portuno', etichetta:'Portuno', x:-36.45,z:36.11, ry:0, zone:[], fa:function(B){      // Platner e Ashby lo chiamano tempio di Mater Matuta (Mater Matuta, templum): ionico, tetrastilo, pseudoperiptero, 20 x 12 m, podio di 2,50 m
    luogo(B,-36.45,36.11,-36.45,36.11,-2.845,.9,function(B){ tempietto(B,1.06,1.95,.25,.88,4,0,0,0,false); });
 }},
 {id:'giano', nome:'Arco di Giano', etichetta:'Arco di Giano', x:-20.98,z:34.94, ry:0, zone:[], fa:function(B){      // Platner e Ashby, Ianus Quadrifrons: «12 metres square and 16 high», arcate alte 10,60 e larghe 5,70, «two rows of niches… forty-eight in all»
    /* 27 novembre 2026 (voce riletta per intero, confronto con una fotografia): prima era un blocco pieno con quattro porte dipinte; ora «four piers connected by quadripartite
       vaulting»: quattro piloni e quattro archi aperti, e sopra l'attico. La parte alta «removed in 1827 as mediaeval, probably belonged to the attic» (Hülsen, in Platner e Ashby):
       nell'800 l'arco aveva ancora l'attico. Quanto fosse alto la voce non lo dice (alto 2,5 m: schema, detto in scheda); la piramide che Hülsen ci mette sopra è una sua ricostruzione
       e non si disegna. Orientamento e centro tornano col contorno su OpenStreetMap (way 52924046). */
    luogo(B,-20.98,34.94,-20.98,34.94,.314,.7,function(B){
      B.dentro(0,0,.4425,0,function(B){ muroForato(B,1.2,1.6,.315,[[0,.57,1.06]],P.marmo); }).dentro(0,0,-.4425,0,function(B){ muroForato(B,1.2,1.6,.315,[[0,.57,1.06]],P.marmo); });      // le due fronti nord e sud, coi piloni
      [1,-1].forEach(function(q){ B.dentro(q*.4425,0,0,PI/2,function(B){ muroForato(B,.57,1.6,.315,[[0,.57,1.06]],P.marmo); }); });      // i due archi est e ovest, fra i piloni
      B.scatola(.57,.54,.57,0,1.06,0,P.marmo).scatola(1.24,.06,1.24,0,1.6,0,P.marmo).scatola(1.2,.25,1.2,0,1.66,0,P.marmo);      // sopra la crociera; la cornice e l'attico
      [[0,.61,1,0],[.61,0,0,-1],[0,-.61,-1,0],[-.61,0,0,1]].forEach(function(f){
        [-1,1].forEach(function(s){ [.43,.9].forEach(function(y){ [-.09,0,.09].forEach(function(q){ var o=s*.45+q; B.vano(f[0]+f[2]*o,y,f[1]+f[3]*o,f[2],f[3],.068,.25); }); }); });   // tre nicchie per pilone, su due file; 5 dicembre 2026: quota e misura dalla fotografia della facciata (src/immagini/archi.md), prima più basse e piccole
      });
    });
 }},
 {id:'argentari', nome:'Arco degli Argentari', etichetta:'Argentari', x:-19.04,z:33.44, ry:0, zone:[], fa:function(B){      // Platner e Ashby, Arcus Argentariorum: del 204, «not a true arch, but a flat lintel resting on two piers», alto 6,15 m, luce 3,30
    luogo(B,-19.04,33.44,-19.04,33.44,0,.4,function(B){ arcoUno(B,.63,.33,.615,.33,.45,0,0,0,0,P.marmo,true);
      B.scatola(.63,.04,.33,0,0,0,P.travertino).scatola(.69,.05,.39,0,.565,0,P.marmo);      // 27 novembre 2026: lo zoccolo di travertino («entirely of marble, except the base, which is of travertine») e la cornice in cima, che sporge (fotografia)
      [-1,1].forEach(function(s){ [-1,1].forEach(function(q){ B.scatola(.05,.5,.02,s*.29,.04,q*.17,P.marmo).scatola(.07,.04,.03,s*.29,.5,q*.17,P.marmo); }); });      // «at the corners of the piers are pilasters with Corinthian capitals»: le lesene sulle due fronti, coi capitelli
    });
 }},
 /* Portico d'Ottavia (dopo il 27 a.C., rifatto da Settimio Severo): «a rectangular area, 118 metres in width and somewhat more in length», con una doppia fila di colonne di granito,
    ventotto per fila sulla fronte (Platner e Ashby, Porticus Octaviae); la lunghezza (132 m) è indicativa. Il propileo, che resta come ingresso di Sant'Angelo in Pescheria (dal 755, a memoria),
    è il centro della fronte sud (OpenStreetMap, way 123530471, che dà anche l'orientamento). Dentro, i templi di Giunone Regina e di Giove Statore: misure e posti indicativi. */
 {id:'ottavia', nome:"Portico d'Ottavia", x:-52.9,z:-5.56, ry:-.488, altoFisso:1.985, raggioFisso:6.8075, zone:[[0,-3.3,5.2],[0,3.3,5.2],[0,6.3,1.4],[-4.6,-5.3,2.2],[4.6,-5.3,2.2],[-4.6,5.3,2.2],[4.6,5.3,2.2]], fa:function(B){      // altoFisso, raggioFisso: le misure di prima che il propileo ne uscisse (27 novembre 2026)
    portico(B,11.8,13.2,0,0,0,.85,P.prato); B.colonne(-5.3,5.4,5.3,5.4,28,.85,.06,.1,P.granito);
    /* il propileo è un monumento a sé dal 27 novembre 2026 (id 'ottaviapropileo', qui sotto): resta in piedi mentre il portico cade */
    B.dentro(0,.1,0,0,function(B){ B.tempio(1.5,2.6,1.1,-2.6,-.6,0,{fronte:6,lati:9,podio:.35}).tempio(1.5,2.6,1.1,2.6,-.6,0,{fronte:6,lati:9,podio:.35}); });      // giro A (5 dicembre 2026): i due templi poggiano sul pavimento del portico (prima 10 cm dentro, con la scala che ci finiva sotto)
 }},
 /* Il propileo del portico d'Ottavia (Platner e Ashby, Porticus Octaviae): l'ingresso al centro del lato sud-ovest, «a double pronaos, projecting inward and outward», con quattro
    colonne corinzie di marmo bianco su ogni fronte, alte 8,60 m; due colonne della fronte esterna «have been replaced by a brick arch, perhaps after the earthquake of A.D. 442» (non disegnato).
    È in piedi oggi, ingresso di Sant'Angelo in Pescheria. Stesso disegno e stesso posto di prima (il punto (0, 6) del portico, portato nella città), stessa quota del portico (come). */
 {id:'ottaviapropileo', nome:"Propileo del portico d'Ottavia", etichetta:"Propileo d'Ottavia", x:-55.713,z:-.26, ry:-.488, come:'ottavia', zone:[], fa:function(B){
    B.dentro(0,-.005,0,0,function(B){ tempietto(B,1.99,1.29,.12,.95,4,0,0,0,false,0);      // giro A (5 dicembre 2026): la scala verso fuori finiva 1,8 m sopra il suolo; ora scende fino a terra (scalaSuolo)
      var yP=RM.hGrezza(-52.9,-5.56)-.1-.005, cP=Math.cos(-.488), sP=Math.sin(-.488);
      scalaSuolo(B,[[0,1.3],[0,.645]],.7,function(lx,lz){ return RM.hSuolo(-55.713+lx*cP+lz*sP,-.26-lx*sP+lz*cP)-yP; },{fino:.12}); });      // il propileo; dal 4 dicembre 2026 la base 5 cm sotto il fondo del pavimento del portico (prima alla stessa quota: lampeggiavano)
 }},
 /* Area sacra di largo Argentina: quattro templi repubblicani (III-II secolo a.C.) rivolti a est. Contorni da OpenStreetMap: A (sotto San Nicola de Calcarario, way 125566963), B rotondo
    (way 125566965), C (way 125566967), D (way 125566969); il podio di ciascuno ha la misura del contorno. Altezze di podi e colonne indicative. */
 {id:'argentina', nome:'Area sacra di largo Argentina', x:-70.3,z:-31, ry:0, zone:[[0,-2.5,4],[0,2.5,4]], fa:function(B){
    B.scatola(5,.04,10.4,-.3,0,0,P.selce);
    B.tempio(1.25,2.3,.9,.01,-4.01,1.658,{fronte:6,lati:9,podio:.3});                                 // A
    B.dentro(.37,0,-.97,1.658,function(B){                                                            // B, rotondo
      B.cilindro(.85,.3,0,0,0,P.travertino,null,24).cilindro(.45,.9,0,.3,0,P.marmo,null,18);
      for(var k=0;k<18;k++){ var a=k*PI/9; B.colonne(.72*Math.cos(a),.72*Math.sin(a),.72*Math.cos(a),.72*Math.sin(a),1,.9,.04,.3); }
      B.cilindro(.8,.08,0,1.2,0,P.marmo,null,24).cono(.82,.3,0,1.28,0,P.coppi,18).scatola(.6,.25,.4,0,0,1,P.travertino);
    });
    B.tempio(1.07,1.74,.85,-.37,1.59,1.658,{fronte:4,podio:.4}).tempio(1.4,3.62,1,-.37,4.01,1.658,{fronte:6,podio:.35});   // C e D
 }},
 /* Iseo Campense, il santuario di Iside e Serapide (Domiziano, poi i Severi), «between the Saepta and the temple of Minerva» (Platner e Ashby, Isis): qui il recinto va da piazza di San Macuto
    a Santo Stefano del Cacco (Nominatim) e ad est dell'abside della Minerva; l'ingombro, circa 95 x 210 m, è dato dai punti di ritrovamento ed è indicativo, come il muro. Gli obelischi stanno
    dove furono trovati (Platner e Ashby, Obelisci Isei Campensis; it.wikipedia): il Macuteo in piazza di San Macuto (nel 1373), quello della Minerva nel giardino del convento (1665),
    quello di Dogali sotto l'abside (1883); i punti presso la Minerva sono stimati. Altezze: 6 m, 5,47 m e 6,34 m. Quelli di Boboli e di Urbino, trovati davanti alla chiesa, non ci sono. */
 /* Corretto il 23 novembre 2026: l'Iseo stava 40 m troppo a ovest e copriva i Saepta, che gli studi di Gatti mettono fra il Pantheon e il santuario (it.wikipedia, «Saepta Iulia»:
    fra via del Seminario, via di Sant'Ignazio, via del Plebiscito, via dei Cestari e via della Minerva; «Iseo Campense»: lungo 240 m e largo 60, l'esedra sotto Santo Stefano del Cacco).
    Ora il recinto va dal confine dei Saepta (x -55) a via di Sant'Ignazio, largo 80 m; i punti degli obelischi della Minerva e di Dogali, presso l'abside della chiesa, restano stimati. */
 {id:'iseo', nome:'Iseo Campense', x:-51,z:-62.5, ry:0, zone:[[0,-7.5,4.6],[0,0,4.6],[0,7.5,4.6]], fa:function(B){
    var W=8, L=21;
    B.scatola(W,.5,.2,0,0,-L/2,P.mattone).scatola(W,.5,.2,0,0,L/2,P.mattone).scatola(.2,.5,L,-W/2,0,0,P.mattone).scatola(.2,.5,L,W/2,0,0,P.mattone).scatola(W-.4,.04,L-.4,0,0,0,P.selce);
    // i tre obelischi (Macuteo, della Minerva, di Dogali) sono voci a sé dal 27 novembre 2026, nei punti di prima
 }},
 /* Saepta Iulia: il recinto delle votazioni finito da Agrippa nel 26 a.C., poi passeggio e mercato; un quadriportico con due grandi portici lunghi (it.wikipedia «Saepta Iulia», da Gatti).
    Posizione secondo Gatti: fra il Pantheon e le terme di Agrippa a ovest e l'Iseo a est, da via del Seminario verso sud (via del Plebiscito chiude l'isolato; lì, lungo il portico sud, il Diribitorium,
    che non si disegna). Platner e Ashby (1929) lo mettevano invece lungo la via Lata: la scheda lo dice. «No reference has been found to it in the Middle Ages»: dopo il V secolo non lo
    nominano più; qui chiude nel 450 (ipotesi). Misure dalle vie di oggi, alzati indicativi. */
 {id:'saepta', nome:'Saepta Iulia', x:-59.5,z:-58.5, ry:0, zone:[[0,-9,4.6],[0,0,4.6],[0,9,4.6]], fa:function(B){      // 25 novembre 2026: il lato est finisce a x -55, dove comincia il recinto dell'Iseo (qui sotto); prima i due muri si sovrapponevano per 5 m. Il lato ovest resta dov'era
    var W=9, L=29;
    B.scatola(W-.4,.04,L-.4,0,0,0,P.selce);                                                             // la grande piazza
    [-1,1].forEach(function(q){ var x=q*(W/2-.7);                                                      // i due portici lunghi, a ovest e a est
      if(q>0){ var zv=10.15, lv=.2; B.scatola(.2,1.3,L/2+zv-lv,q*(W/2-.1),0,(-L/2+zv-lv)/2,P.intonaco).scatola(.2,1.3,L/2-zv-lv,q*(W/2-.1),0,(zv+lv+L/2)/2,P.intonaco).scatola(.2,.7,2*lv,q*(W/2-.1),.6,zv,P.intonaco); }      // 5 dicembre 2026 (archi da vicino, parte 0): un varco di 4 m alto 6 nel muro est, dove arriva il tratto d'accesso; le fonti lette non dicono dove si entrava: posto e misure sono schema, detto in scheda
      else B.scatola(.2,1.3,L,q*(W/2-.1),0,0,P.intonaco);
      B.colonne(x-q*.6,-L/2+.6,x-q*.6,L/2-.6,Math.round((L-1.2)/.374)+1,1.15,.0575,0).falde(L,.32,1.4,x,1.15,0,P.coppi,PI/2,P.intonaco); });      // colonne con le proporzioni dei portici (in portico(), qui sopra): prima erano 24 per lato, a 12 m l'una dall'altra
    [-1,1].forEach(function(q){ B.scatola(W,1.3,.25,0,0,q*(L/2-.12),P.intonaco); });                  // i lati corti
 }},
 /* Esquilino. Arco di Gallieno: la porta Esquilina rifatta e dedicata a Gallieno nel 262 (Platner e Ashby, Porta Esquilina; OpenStreetMap, way 81741050); misure a memoria, indicative
    (alto circa 8,8 m). Trofei di Mario, la mostra d'acqua di piazza Vittorio (OpenStreetMap, way 345702226): i trofei di marmo vi restano fino al 1590 (Platner e Ashby, Tropaea Marii); massa
    e altezza (circa 20 m) indicative. Auditorium di Mecenate (OpenStreetMap, relazione 5886457): aula absidata in parte sotto il suolo, misure indicative. */
 {id:'esquilino', nome:'Auditorium di Mecenate', etichetta:'Auditorium di Mecenate', ex:132.79,ez:-16.86, x:140,z:-28, ry:0, altoFisso:2.05, raggioFisso:10.864368, zone:[[-6.93,-8.43,.8],[12.14,-2.42,1.9],[-7.21,11.14,1.5]], fa:function(B){      // fino al 27 novembre 2026 «Arco di Gallieno e Trofei di Mario»: arco e mostra d'acqua sono ora monumenti a sé ('arcogallieno', 'trofeimario', qui sotto); altoFisso, raggioFisso: le misure di prima
    var X=140, Z=-28;
    luogo(B,X,Z,132.79,-16.86,2.548,1.2,function(B){      // l'Auditorium (27 novembre 2026, Platner e Ashby, Auditorium Maecenatis, e Sovrintendenza): lungo 24,10 m con l'abside, largo 10,60 (13 per la Sovrintendenza); il pavimento 7 m sotto il suolo antico, i muri 6 m sopra; volta «probably»; si entra in discesa
      B.scatola(1.88,1.3,1.06,-.26,-.7,0,P.mattone).cilindro(.53,1.3,.68,-.7,0,P.mattone,null,16).volta(1.88,.53,-.26,.6,0,P.mattone).cupola(.53,.68,.6,0,P.mattone,1);      // aula, abside, volta a botte e catino
      [[-2.15,0,.2],[-1.2,-.62,.2],[-1.2,-.62,-.2],[-2.15,0,-.2]].forEach(function(v,i,a){ if(i===0){ B.quad(a[0],a[1],a[2],a[3],P.selce); B.quad(a[3],a[2],a[1],a[0],P.selce); } });      // la rampa in discesa verso l'ingresso (la doppia rampa della Sovrintendenza, qui una)
      [-1,1].forEach(function(q){ B.scatola(.95,.7,.06,-1.68,-.68,q*.23,P.mattone); }); });
 }},
 /* L'arco di Gallieno e i Trofei di Mario, resi monumenti a sé il 27 novembre 2026: stesso disegno, stesso posto e stessa quota del piede di quando stavano nel gruppo 'esquilino'.
    Fonti in coda a src/testi/topografia-fonti.md, «Mancanti aggiunti, secondo gruppo». */
 /* Arco di Gallieno, rifatto il 27 novembre 2026 sulla voce Arcus Gallieni di Platner e Ashby, letta per intero, e su una fotografia: «The existing single arch is of travertine,
    8.80 metres high, 7.30 wide, and 3.50 deep. The piers which support it are 1.40 metres wide and 3.50 deep, and outside of them are two pilasters of the same depth, with Corinthian
    capitals. The entablature is 2 metres high … Beneath the spring of the arch on each side is a simple cornice. A drawing … of the fifteenth century shows small side arches».
    Prima 7,30 x 8,80 era la misura di tutto l'arco e il fornice era largo 4,5 m; ed era girato di 90 gradi: la strada (la Tiburtina del modello) gli passava nel muro. Ora il fornice
    è largo 7,30 e alto 8,80, coi piloni, le lesene e la trabeazione di 2 m; il lato lungo segue il contorno su OpenStreetMap (way 81741050, 11,7 x 4,7 m: ry 1,6), e la strada passa
    sotto. I due archi minori del disegno del Quattrocento erano ancora in piedi allora, quindi anche nell'800: ci sono, ma la loro misura la fonte non la dà (larghi 2,4 m, alti 4,4,
    in due ali basse: schema, detto in scheda). */
 {id:'arcogallieno', nome:'Arco di Gallieno', etichetta:'Arco di Gallieno', x:133.07,z:-36.43, ry:0, zone:[], fa:function(B){      // Platner e Ashby, Porta Esquilina: il posto della porta «is marked by the existing Arcus Gallieni»
    luogo(B,133.07,-36.43,133.07,-36.43,1.6,.6,function(B){
      /* 5 dicembre 2026 (archi da vicino): sopra la chiave del fornice c'è ancora circa 2,3 m di muro prima della trabeazione (fotografia della facciata ovest, src/immagini/archi.md,
         col fornice di 7,30 m come metro): prima la trabeazione toccava la chiave e l'arco era alto 11,5 m, ora 13,4 */
      muroForato(B,1.13,1.11,.35,[[0,.73,.88]],P.travertino);                                                                    // il fornice di 7,30 x 8,80 fra i piloni di 1,40
      B.scatola(1.17,.2,.37,0,1.11,0,P.travertino).scatola(1.21,.03,.4,0,1.31,0,P.travertino);                                    // la trabeazione di 2 m, con l'iscrizione sull'architrave, e la cornice
      [-1,1].forEach(function(s){ [-1,1].forEach(function(q){ B.scatola(.07,1.11,.02,s*.53,0,q*.18,P.travertino).scatola(.09,.05,.03,s*.53,1.06,q*.18,P.travertino); });      // le lesene coi capitelli corinzi
        B.scatola(.16,.025,.37,s*.435,.495,0,P.travertino);                                                                      // la cornice semplice sotto l'imposta dell'arco
        B.dentro(s*.835,0,0,0,function(B){ muroForato(B,.54,.44,.3,[[0,.24,.38]],P.travertino); B.scatola(.56,.04,.32,0,.44,0,P.travertino); }); });      // gli archi minori ai lati (schema)
    });
 }},
 {id:'trofeimario', nome:'Trofei di Mario (ninfeo di Alessandro)', etichetta:'Trofei di Mario', x:152.14,z:-30.42, ry:0, zone:[], fa:function(B){      // Platner e Ashby, Nymphaeum Alexandri: mostra d'acqua probabilmente di Alessandro Severo, «connected with the aqua Alexandrina»; i trofei portati in Campidoglio nel 1590
    luogo(B,152.14,-30.42,152.14,-30.42,.052,1.5,function(B){
      B.scatola(2.4,.5,3.4,0,0,0,P.mattone).scatola(1.2,1.5,1.5,0,.5,0,P.mattone).vano(-.61,.5,0,0,1,.7,1.1);
      [-.95,.95].forEach(function(z){ B.scatola(.3,.9,.5,0,.5,z,P.mattone).scatola(.22,.35,.3,0,1.4,z,P.statua); });   // i due trofei, ai lati
      /* 4 dicembre 2026, la vasca davanti alla nicchia: Platner e Ashby, Nymphaeum (1): «In front, was a curved basin into which the water flowed from the building behind».
         Qui l'orlo di una vasca a semicerchio, di 5 m di raggio, sul piano davanti alla nicchia; raggio, altezza, materiale e che stesse sul piano e non a terra sono uno schema.
         L'acqua sta in «le mostre degli acquedotti», più sotto. L'orlo affonda di un centimetro nel piano: nessuna faccia alla stessa quota. */
      for(var k=0;k<9;k++){ var a=-PI/2+PI*(k+.5)/9; B.scatola(.185,.075,.05,-.6-.5*Math.cos(a),.49,.5*Math.sin(a),P.travertino,a-PI/2); }
    });
 }},
 /* Tempio di Minerva Medica: aula decagona di mattoni, larga circa 24 m e alta 33, con nove nicchie oltre all'ingresso e dieci finestre ad arco sopra; la cupola cade in parte nel 1828
    (Platner e Ashby, Nymphaeum); «presumibilmente» dell'inizio del IV secolo (it.wikipedia): il 320 è una scelta. Le sale aggiunte attorno non ci sono. OpenStreetMap, relazione 13471829. */
 {id:'minervamedica', nome:'Tempio di Minerva Medica', x:220.27,z:-16.27, ry:.873, zone:[[0,0,2.2]], fa:function(B){
    /* Giro 4c bis (7 dicembre 2026), sulle fonti: Platner e Ashby, «Nymphaeum» (2): «a decagonal hall of opus latericium, which was covered with a domed roof until part
       of it fell in 1828»; «In the interior of the hall are nine niches, besides the entrance; and above these are ten corresponding round-arched windows»; «The diameter
       of the hall is about 24 metres, and the height was 33»; «The outside walls were covered with marble»; «surrounded on three sides with other chambers added at a
       later date». Guardati su Commons: Piranesi, «Avanzo del Tempio di Minerva Medica» (prima del 1828: finestroni del tamburo fra pilastri d'angolo, nicchie che
       sporgono in basso) e fotografie di oggi (Lalupa; Gustavo La Pizza): il tamburo ha un finestrone ad arco per lato fra due pilastri d'angolo, le nicchie del registro
       basso escono dal muro come absidi con un'apertura ad arco, la cupola parte da due anelli a gradini. Nel modello: muri rivestiti di marmo (la fonte), cupola di
       mattone (che cosa la coprisse nessuna fonte letta lo dice: scelta); il lato dell'ingresso, la misura delle absidi, dei pilastri e delle finestre e i due anelli
       sono presi dalle immagini, a occhio; le sale aggiunte sui tre lati non sono disegnate (la fonte non dà forma né data). Tabella in src/testi/topografia-fonti.md. */
    var MU=P.marmo, MT=P.mattone, R=1.22, ap=R*Math.cos(PI/10), k, t, s, c;
    B.cilindro(R+.05,1.12,0,0,0,MU,null,10).cilindro(R,1.3,0,1.12,0,MU,null,10);                       // il registro basso, appena più largo, e il tamburo delle finestre
    B.cilindro(R+.07,.06,0,1.1,0,MU,R+.05,10);                                                         // la cornice fra i due
    for(k=0;k<10;k++){ t=k*PI/5; B.scatola(.17,2.44,.17,(R+.02)*Math.sin(t),0,(R+.02)*Math.cos(t),MU,t); }      // i pilastri d'angolo fino all'imposta della cupola
    for(k=0;k<10;k++){ t=(k+.5)*PI/5; s=Math.sin(t); c=Math.cos(t);
      B.vano(s*(ap+.012),1.3,c*(ap+.012),c,-s,.46,.8);                                                // il finestrone ad arco del tamburo, uno per lato
      if(k===0){ B.vano(s*(ap+.06),0,c*(ap+.06),c,-s,.44,.92); continue; }                             // l'ingresso (lato scelto)
      var ga=new THREE.CylinderGeometry(.32,.32,.86,7,1,false,t-PI/2,PI); ga.translate(s*ap,.43,c*ap); B.geo(ga,MU);      // la nicchia che esce dal muro: mezzo cilindro…
      var gc=new THREE.SphereGeometry(.32,7,3,t,PI,0,PI/2); gc.scale(1,.8,1); gc.translate(s*ap,.86,c*ap); B.geo(gc,MT);      // …e il suo catino (nella sfera di three l'angolo parte da -x: il mezzo verso fuori comincia a t)
      B.vano(s*(ap+.325),.26,c*(ap+.325),c,-s,.2,.44); }                                               // l'apertura ad arco della nicchia
    B.cilindro(R+.03,.09,0,2.42,0,MT,R-.03,10).cilindro(R-.07,.08,0,2.51,0,MT,R-.11,20);              // i due anelli a gradini
    B.cupola(R-.1,0,2.59,0,MT,.62);                                                                    // la cupola: in cima a 32 m
 }},
 /* Sessoriano. Anfiteatro Castrense: ellisse di 88,5 x 78 m (Platner e Ashby, Amphitheatrum Castrense), murato nella cinta Aureliana; centro e asse: dal 9 dicembre 2026 quelli di CAS
    (castrense(), sopra), non più il nodo OpenStreetMap 1791417716 con l'asse est-ovest; altezza indicativa. Circo Variano: i carceres stanno dentro le mura (OpenStreetMap, way 261041472, che dà l'orientamento) e la pista
    corre verso nord-nord-est fuori dalla cinta, che la taglia; lunghezza (circa 565 m) a memoria, larghezza dai carceres (91 m), indicativa. L'obelisco di Antinoo vi fu portato da Elagabalo
    (it.wikipedia «Obelisco del Pincio») e fu ritrovato in tre pezzi fuori porta Maggiore: il posto a metà della spina è un'ipotesi. Alto 9,24 m. */
 /* Anfiteatro Castrense, rifatto il 27 novembre 2026 e diviso in due voci, prima e dopo le mura (prima stava nel gruppo sessoriano, sempre intero). Platner e Ashby,
    Amphitheatrum Castrense: assi di 88,5 e 78 m, «constructed entirely of brick and brick-faced concrete»; fuori «three stories of open arcades, adorned with pilasters and
    Corinthian capitals»; it.wikipedia («Anfiteatro castrense»): al primo piano arcate fra semicolonne, al secondo arcate chiuse da bassi parapetti fra lesene, il terzo un attico
    con finestre. Con le mura di Aureliano il muro si attacca a metà dei lati est e ovest: la metà esterna diventa un bastione, «the open arcades of the exterior were walled up»,
    e «the inner half was evidently pulled down». Qui le mura del modello (da OpenStreetMap) girano attorno al lato sud: il bastione è la metà sud. Dal 9 dicembre 2026 la metà
    nord resta in piedi (decisione 2 della sessione principale: due testi letti la danno in uso nel IV-VI secolo; fascicolo del Sessorio). I disegni del Cinquecento
    mostrano ancora i tre piani. Schema: altezze dei piani, numero delle arcate, gradinate. L'abbassamento del terreno attorno non è disegnato. */
 {id:'castrense', nome:'Anfiteatro Castrense', x:CAS.x,z:CAS.z, ry:CAS.ry, fa:function(B){ luogo(B,CAS.x,CAS.z,CAS.x,CAS.z,0,3,function(B){ castrense(B,false); }); }},      // 9 dicembre 2026 (Sessorio, punto 1): centro da (246,79; 53,9), il nodo di OpenStreetMap, a CAS; asse da est-ovest a 13 gradi dal nord
 {id:'castrensemura', nome:'Anfiteatro Castrense', x:CAS.x,z:CAS.z, ry:CAS.ry, note:{chiuso:'metà sud murata nelle mura, come bastione'}, fa:function(B){ luogo(B,CAS.x,CAS.z,CAS.x,CAS.z,0,3,function(B){ castrense(B,true); }); }},
 /* Sessoriano: resta il circo Variano (l'anfiteatro ha le sue due voci qui sopra) */
 {id:'sessoriano', nome:'Circo Variano', ex:VARIANO.x, ez:VARIANO.z, x:246.79,z:53.9, ry:0, zone:[[0,0,4.8]].concat([-24,-16,-8,0,8,16,24].map(function(t){ return [VARIANO0.x-246.79+Math.cos(VARIANO0.ry)*t, VARIANO0.z-53.9-Math.sin(VARIANO0.ry)*t, 6.2]; })), fa:function(B){
    var X=246.79, Z=53.9;      // 6 dicembre 2026 (giro B bis): il circo intero fino al 271 (circoVariano), poi le due voci varianodentro e varianofuori; col corridoio dal palazzo, dalle mura in là
    luogo(B,X,Z,VARIANO.x,VARIANO.z,VARIANO.ry,4,function(B){ circoVariano(B,0); });
    porticusSess(B,X,Z,quota(X,Z),'tutta');      // 10 dicembre 2026 (Sessorio, punto 4): la porticus triumphi dalle mura (che ancora non ci sono) alla fine est
 }},
 /* Gli obelischi, ognuno una voce a sé (27 novembre 2026; fonti in coda a src/testi/topografia-fonti.md, «Gli obelischi»). Disegno e punto sono quelli che avevano dentro i
    loro gruppi; cambia solo l'altezza dove Platner e Ashby la danno. Per nessuno di questi le fonti lette danno l'anno della caduta: restano in piedi fino all'852. */
 {id:'obeliscoantinoo', nome:"Obelisco di Antinoo", ex:286.54, ez:56.53, x:246.79,z:53.9, ry:0, fa:function(B){      // ex, ez (9 dicembre 2026, Sessorio, punto 1): il nome sul suo posto nella spina (VARIANO e -1 sull'asse del circo); stava sul punto della voce, che col Castrense spostato cade nella sua arena      // «about 9 metres high» (Platner e Ashby, Obeliscus Antinoi); sulla spina del circo Variano (it.wikipedia, ipotesi già dichiarata)
    luogo(B,246.79,53.9,VARIANO.x,VARIANO.z,VARIANO.ry,4,function(B){ B.dentro(-1,.38,VAR_SZ,0,function(B){ obelisco(B,.924,0,.1,0,0,0,0,P.granitoVaticano); }); });      // 10 dicembre 2026 (punto 6): segue la spina, 5,45 m a sud dell'asse
 }},
 {id:'obeliscoflaminio', nome:"Obelisco di Augusto nel Circo Massimo", etichetta:'Obelisco di Augusto', x:0,z:71, ry:-.651, come:'circo', fa:function(B){      // «23.70 metres» (Platner e Ashby, Obeliscus Augusti in Circo Maximo): fusto e cuspide 2,37 unità; prima 2,6
    B.scatola(.5,.3,.5,-1,.52,0,P.marmo).cilindro(.17,2.13,-1,.82,0,P.granitoVaticano,.1,4).cono(.1,.24,-1,2.95,0,P.granitoVaticano,4);      // 3 dicembre 2026: granito rosato dalle fotografie di piazza del Popolo, non più color sabbia
 }},
 {id:'obeliscomausoleo1', nome:"Obelisco del Mausoleo di Augusto (a ovest dell'ingresso)", etichetta:'Obelisco', x:-74.9,z:-145.9, ry:0, fa:function(B){      // «a little over 14 metres high» (Platner e Ashby, Obelisci Mausolei Augusti); dei due, uno è oggi dietro Santa Maria Maggiore e l'altro in piazza del Quirinale: quale stesse a ovest non si sa
    B.scatola(.22,.2,.22,0,0,0,P.marmo).cilindro(.09,1.3,0,.2,0,P.granitoRosso,.06,4).cono(.065,.13,0,1.5,0,P.granitoRosso,4);      // 1 dicembre 2026: granito rosato, non color sabbia (fotografia dell'obelisco Esquilino su Wikimedia Commons, «Obelisco Esquilino.jpg», guardata; l'utente ci è passato accanto)
 }},
 {id:'obeliscomausoleo2', nome:"Obelisco del Mausoleo di Augusto (a est dell'ingresso)", etichetta:'Obelisco', x:-73.1,z:-145.9, ry:0, fa:function(B){      // il gemello, alto uguale
    B.scatola(.22,.2,.22,0,0,0,P.marmo).cilindro(.09,1.3,0,.2,0,P.granitoRosso,.06,4).cono(.065,.13,0,1.5,0,P.granitoRosso,4);      // 1 dicembre 2026: granito rosato, non color sabbia (fotografia dell'obelisco Esquilino su Wikimedia Commons, «Obelisco Esquilino.jpg», guardata; l'utente ci è passato accanto)
 }},
 {id:'obeliscomacuteo', nome:"Obelisco Macuteo", x:-49.39,z:-72.35, ry:0, fa:function(B){ obelisco(B,.6,0,.12,0,0,0,0,P.granitoVaticano); }},      // «6 metres high» (Platner e Ashby, Obelisci Isei Campensis, 1); oggi davanti al Pantheon
 {id:'obeliscominerva', nome:"Obelisco della Minerva", x:-53.8,z:-64, ry:0, fa:function(B){ obelisco(B,.547,0,.12,0,0,0,0,P.granitoVaticano); }},      // trovato nel 1665, oggi sull'elefante di Bernini (Obelisci Isei Campensis, 2); 5,47 m (commento dell'Iseo)
 {id:'obeliscodogali', nome:"Obelisco di Dogali", x:-52.6,z:-61.5, ry:0, fa:function(B){ obelisco(B,.634,0,.12,0,0,0,0,P.granitoVaticano); }},      // «about 6 metres high», trovato nel 1883 sotto l'abside della Minerva (Obelisci Isei Campensis, 3)
 /* Sepolcro di Eurisace, il fornaio (fine della repubblica): trapezio di 8,75, 6,85, 5,80 e 4,05 m, rivestito di travertino, nell'angolo fra Prenestina e Labicana; quando Onorio rifà le mura
    una delle torri di porta Maggiore lo chiude dentro di sé (Platner e Ashby, Sepulchrum Eurysacis): sparisce alla vista nel 402. OpenStreetMap, way 585473524. Altezza (circa 10 m) a memoria. */
 {id:'eurisace', nome:'Sepolcro di Eurisace', x:248.73,z:11.94, ry:1.187, zone:[[0,0,.7]], fa:function(B){
    B.scatola(.8,.95,.6,0,0,0,P.travertino).scatola(.84,.18,.64,0,.72,0,P.marmo);                    // il fregio con le scene della panificazione
    [.2,.45].forEach(function(y){ B.aperture(-.4,.31,.4,.31,6,y,.14,.07).aperture(.4,-.31,-.4,-.31,6,y,.14,.07); });      // le file di bocche cilindriche
 }},
 /* Sepolcri lungo le vie (28 novembre 2026; l'utente: dei monumenti arrivati fino a noi «devono esserci tutti»). Fonti in coda a src/testi/topografia-fonti.md, «Colosso, Lupa, sepolcri,
    Cloaca Massima». La fronte del sepolcro guarda +z locale.
    Bibulo (Platner e Ashby, Sepulcrum Bibuli): sul lato est della via Flaminia, al piede del Campidoglio, dentro le mura; resta la fronte (lato sud-ovest) col principio del lato sud-est;
    travertino, tufo dove non si vedeva; uno stereobate alto 4,76 m e largo 6,50, sopra quattro lesene tuscaniche, una nicchia in mezzo (probabile) e tavole per le iscrizioni ai lati,
    fregio con ghirlande, rosette e bucrani. Posto e verso dal contorno di OpenStreetMap (way 124808519: fronte di 6,4 m, rivolta a sud-ovest); spostato 1,8 m a nord-est perché la
    strada 18 del modello (il clivo Argentario) gli passerebbe sopra lo spigolo. Profondità (5 m) e altezza della parte alta sono schema. */
 {id:'sepolcrobibulo', nome:'Sepolcro di Bibulo', etichetta:'Bibulo', x:-17.13,z:-30.66, ry:-.571, zone:[[0,0,.45]], fa:function(B){
    B.scatola(.65,.4,.5,0,-.4,0,P.tufo).scatola(.65,.476,.5,0,0,0,P.travertino).scatola(.61,.38,.46,0,.476,0,P.travertino).scatola(.67,.07,.52,0,.856,0,P.travertino);      // stereobate, parte alta, trabeazione
    [-.27,-.09,.09,.27].forEach(function(x){ B.scatola(.05,.38,.03,x,.476,.245,P.travertino); });                                          // le quattro lesene tuscaniche
    [-.18,.18].forEach(function(x){ B.scatola(.1,.13,.02,x,.6,.245,P.marmo); });                                                         // le tavole delle iscrizioni
    B.vano(0,.55,.231,0,1,.1,.24).scatola(.6,.08,.02,0,.33,.255,P.marmo);                                                                // la nicchia e l'iscrizione sullo stereobate
 }},
 /* Sepolcro degli Scipioni (Platner e Ashby, Sepulcrum Scipionum): «about 400 metres south-east» dal bivio della via Latina, su una traversa fra l'Appia e la Latina; la fronte
    era la roccia tagliata a picco e intonacata, lunga circa 25 m, dipinta; un ingresso principale e forse una finestra; nel III e IV secolo vi si costruisce sopra una casa.
    Posto dal contorno dell'area su OpenStreetMap (way 254710670). La fronte sul lato nord-ovest dell'area, verso la Latina, è una nostra scelta; altezza, ingresso e finestra sono schema. */
 {id:'sepolcroscipioni', nome:'Sepolcro degli Scipioni', etichetta:'Scipioni', x:126.07,z:183.36, ry:-2.512, zone:[[0,-.6,.95]], fa:function(B){
    B.scatola(2.8,.55,1.4,0,-.05,-.72,P.tufo).scatola(2.84,.03,1.44,0,.5,-.72,P.prato).scatola(2.5,.45,.04,0,0,.0,P.intonaco);           // il banco di tufo, l'erba sopra, la fronte intonacata
    B.scatola(.16,.25,.01,-.3,.1,.025,P.ombra).scatola(.09,.09,.01,.55,.28,.025,P.ombra);                                                  // l'ingresso e la finestra
 }},
 /* Sepolcro di Q. Sulpicio Massimo, morto a undici anni dopo aver vinto nella poesia improvvisata ai terzi giochi Capitolini, nel 95 per la voce (Platner e Ashby, Sepulcra: «found in 1871 inside the east tower of the Porta
    Salaria, which had been built over it»): fuori dalla porta, a est della Salaria; dal 271 sta dentro la torre (il blocco di marmo sotto la torre est in js/mura.js). Il punto è quello
    di quel blocco; forma e misure (un altare di marmo su uno zoccolo, rivolto verso la strada) sono schema: la fonte dà solo il posto. */
 {id:'sepolcrosulpicio', nome:'Sepolcro di Sulpicio Massimo', etichetta:'Sulpicio Massimo', x:106.98,z:-203.0, ry:-1.595, zone:[[0,0,.3]], fa:function(B){
    B.scatola(.32,.05,.26,0,0,0,P.travertino).scatola(.24,.22,.18,0,.05,0,P.marmo).scatola(.28,.04,.22,0,.27,0,P.marmo);
    B.vano(0,.09,.091,0,1,.08,.12);                                                                                                       // la nicchia con la figura del ragazzo
 }},
 /* Sepolcro di Lucilio Peto (giro 3, 4 dicembre 2026; Platner e Ashby, Sepulcra: «found in 1885 about 300 metres beyond the Porta Salaria. It was a round mausoleum, 34 metres
    in diameter, on which stood, probably, a conical mound of earth about 17 metres high»). Centro e diametro dal contorno di OpenStreetMap (way 204040113, «Mausoleo di Lucilio Peto»,
    41,91499 N, 12,49658 E: 34,6 m). Il tamburo di travertino a blocchi con la cornice, alto circa 4,5 m, è preso a occhio da una fotografia di Wikimedia Commons (Lalupa, CC BY-SA 3.0);
    il cono di terra è quello «probabile» della fonte. Sotto terra uno zoccolo di tufo, perché sul pendio il tamburo non resti sospeso. */
 {id:'sepolcropeto', nome:'Sepolcro di Lucilio Peto', etichetta:'Lucilio Peto', x:93.5,z:-249.9, ry:0, zone:[[0,0,2]], fa:function(B){
    B.cilindro(1.73,.5,0,-.5,0,P.tufo,null,28).cilindro(1.73,.45,0,0,0,P.travertino,null,28).cilindro(1.78,.06,0,.45,0,P.travertino,null,28);      // zoccolo, tamburo, cornice
    var n0=B.col.length; B.cilindro(1.66,.04,0,.51,0,P.prato,null,28).cono(1.66,1.7,0,.55,0,P.prato,28);                                      // il cono di terra con l'erba
    for(var i=n0, q=0;i<B.col.length;i+=3,q++){ var y=B.pos[i+1], t=Math.max(0,Math.min(1,(y-.5)/1.75)), f=.78+.14*t+.08*RM.grana(q,611);      // 5 dicembre 2026: erba secca e bruciata dal sole, come nella fotografia del sepolcro
      B.col[i]*=f*1.14; B.col[i+1]*=f*.86; B.col[i+2]*=f*.52; }                                                                                         // (Wikimedia Commons, «M02 Q04 v Salaria mausoleo Lucilio Peto»): più scura al piede, mai verde acceso; il tipo «prato» resta
 }},
 /* Archi della via Lata. Arco di Claudio (51-52), sull'acqua Vergine dove passa la via Lata, «in ruins as early as the eighth century» (Platner e Ashby, Arcus Claudii); posizione da it.wikipedia
    (41,89932 N, 12,48110 E): l'acquedotto del modello, interpolato, passa una quarantina di metri più a nord. Arco di Portogallo, «close to the Ara Pacis», di età incerta, con rilievi di Adriano;
    demolito nel 1662 (Platner e Ashby, Arco di Portogallo); posizione da it.wikipedia (41,90310 N, 12,47960 E). Misure di entrambi indicative; i fornici guardano lungo la strada. */
 /* 27 novembre 2026: il gruppo «Archi della via Lata» è diviso in due voci, perché i due archi hanno storie diverse (voci Arcus Claudii e Arco di Portogallo di Platner e Ashby, lette
    per intero). Stessi punti, stesse misure, stesse zone di prima. L'arco di Claudio «seems to have been in ruins as early as the eighth century»: crollato dal 700 (anno scelto
    all'inizio del secolo). L'arco di Portogallo: i disegni del Cinque e Seicento mostrano «a single archway flanked on each side with two columns, and surrounded with a cornice»;
    l'età è incerta (Adriano, Marco Aurelio, o per Hülsen il IV o il V secolo): nel modello c'è già nel 235, scelta detta in scheda. Un lato fu demolito nel XII secolo, dopo il periodo. */
 {id:'arcoclaudio', nome:'Arco di Claudio', x:-34.91,z:-75.76, ry:.285, zone:[[0,0,.9]], fa:function(B){ arcoUno(B,1.66,.55,1.3,.7,.9,0,0,0,0,P.travertino);      // 5 dicembre 2026 (giro 3 ter): largo 16,6 m invece di 14 e sull'asse della via (1 m più a ovest): l'arcata «spanned» la via (Platner e Ashby, Arcus Claudii); la via del modello è larga 16 m, senza una fonte (riserva 456); fornice di 7 m, schema
    [1,-1].forEach(function(q){ B.scatola(.9,.3,.02,0,.95,q*.285,P.travertino); }); }},      // la lastra dell'iscrizione sulle due fronti (ne furono trovati pezzi: Platner e Ashby)
 {id:'arcoportogallo', nome:'Arco di Portogallo', x:-48,z:-117.8, ry:.285, zone:[[0,0,.8]], fa:function(B){      /* 8 m più a ovest del punto di it.wikipedia, sull'asse della via del Corso (24 novembre 2026): che l'arco scavalcasse la strada è il dato della fonte */
    arcoUno(B,1.66,.5,1.4,.8,1.12,0,0,0,0,P.marmo);      // 5 dicembre 2026 (giro 3 ter): largo 16,6 m (prima 10) perché «an arch over the via Lata» scavalca tutta la via del modello, larga 16 m; fornice di 8 m: misure schema
    B.scatola(1.72,.06,.56,0,1.18,0,P.marmo);                                                                                    // la cornice che gira tutt'attorno
    [1,-1].forEach(function(q){ [-.71,-.53,.53,.71].forEach(function(x){ B.scatola(.1,.12,.08,x,0,q*.28,P.marmo).colonne(x,q*.28,x,q*.28,1,1.06,.045,.12); }); });      // due colonne per parte del fornice, sulle due fronti (forma dai disegni citati dalla fonte; misure schema)
 }},
 /* Archi alle teste dei ponti (27 novembre 2026, Platner e Ashby, voce Arcus, letta per intero). Arco di Graziano, Valentiniano e Teodosio: «built between 379 and 383 … as the
    monumental end of their Porticus Maximae. It stood close to the pons Ælius, and probably spanned its southern approach. It was destroyed in the fourteenth century»: qui dal 381
    (anno scelto fra il 379 e il 383) alla testa sud del ponte Elio, 8 m oltre il piede della rampa (RM.ponti in js/mura.js; come l'arco di Valentiniano al ponte Aurelio), sull'asse del ponte. Arco di Arcadio, Onorio e Teodosio: «a marble arch erected
    by the senate after the victory of Stilicho at Pollentia in 405 … It stood at the west end of the Pons Neronianus and probably spanned its approach … It was standing in the
    fifteenth century, but had been stripped of its marble facing»: dal 405 alla testa ovest del ponte Neroniano, sul suo asse. Il modello dà quel ponte in rovina dal 300 (js/mura.js,
    scelta più vecchia): l'arco del 405 lo contraddice, detto nella scheda. Di tutti e due la fonte non dà forma né misure: un fornice, misure come gli altri archi (schema, in scheda). */
 {id:'arcograziano', nome:'Arco di Graziano, Valentiniano e Teodosio', etichetta:'Arco di Graziano', x:-155.49,z:-94.14, ry:.06, zone:[[0,0,.8]], fa:function(B){ arcoUno(B,1.2,.5,1.25,.55,.8,0,0,0,0,P.marmo);
    B.scatola(1.26,.06,.56,0,.95,0,P.marmo); [1,-1].forEach(function(q){ B.scatola(.7,.2,.02,0,1.02,q*.255,P.travertino); }); }},
 {id:'arcoarcadio', nome:'Arco di Arcadio, Onorio e Teodosio', etichetta:'Arco di Arcadio', x:-183.14,z:-100.67, ry:.88, zone:[[0,0,.8]], fa:function(B){ arcoUno(B,1.2,.5,1.25,.55,.8,0,0,0,0,P.marmo);
    B.scatola(1.26,.06,.56,0,.95,0,P.marmo); [1,-1].forEach(function(q){ B.scatola(.7,.2,.02,0,1.02,q*.255,P.travertino); }); }},
 /* Arcus Novus sulla via Lata, per Diocleziano e Massimiano: «fu eretto nel 293» per i decennali e demolito nel 1491 (it.wikipedia «Arcus Novus», dove sta anche la posizione:
    41,89818 N, 12,48153 E). Misure indicative. */
 {id:'arcusnovus', nome:'Arcus Novus', x:-30.99,z:-63.2, ry:.285, zone:[[0,0,.8]], fa:function(B){ arcoUno(B,1.66,.5,1.6,.7,1.05,0,0,0,0,P.marmo);      /* 5 dicembre 2026 (giro 3 ter; l'utente: «Perché questo effetto delle strade sotto gli archi?»): Platner e Ashby, Arcus, letta: «the marble arch, adorned with trophies,
      which spanned the via Lata». Ora largo quanto la via del modello (16,6 m; prima 12, e la via si chiudeva a imbuto) e sul suo asse (2,6 m più a est); un fornice di 7 m; numero dei fornici,
      altezza (16 m) e trofei non dati dalla fonte: schema, detto in scheda. Il marmo è quello della fonte */
    B.scatola(1.72,.07,.56,0,1.28,0,P.marmo); B.scatola(1.5,.25,.46,0,1.35,0,P.marmo); }},      // cornice e attico; i trofei non sono disegnati (la fonte non dice dove né come)
 /* Arco di Valentiniano e Valente alla testata del ponte Aurelio sulla riva del Campo Marzio (25 novembre 2026; src/testi/topografia-fonti.md, sezione 1): «rebuilding of arch and bridge
    by Valentinian I in 365-366» (Platner e Ashby, Pons Aurelius); l'iscrizione di Simmaco stava sul ponte e su un arco alla testata est (Taylor 2002); un arco trionfale «decorated the approach
    from the Campus Martius» e nel 1878 i suoi pezzi stavano nel fiume, con le statue di bronzo (Lanciani, Ruins and Excavations, pp. 25-26). Il punto è il piede della rampa del ponte del
    modello (RM.ponti in js/mura.js), sull'asse del ponte, coi ponteggi dal 365 come il ponte. Forma, misure, numero e posa delle statue sono generici (un fornice, tre figure di bronzo).
    Quando cadde nel fiume non si sa: qui resta in piedi fino all'852. Nessuna zona: il terreno e le case attorno non cambiano. */
 {id:'arcovalentiniano', nome:'Arco di Valentiniano', x:-110.9,z:-9.2, ry:-.797, fa:function(B){ arcoUno(B,1.3,.45,1.15,.55,.8,0,0,0,0,P.marmo);
    [-.42,0,.42].forEach(function(x){ uomo(B,x,1.15,0,1.4,P.bronzo,0); }); }},
 /* Alle pendici del Campidoglio, posizioni da OpenStreetMap. Carcere Mamertino (relazione 1849827): ancora prigione nel 368 (Platner e Ashby, Carcer); il corpo fuori terra è indicativo.
    Portico degli Dei Consenti (nodo 1448531164): piccolo colonnato rivolto al Foro, misure indicative. Insula dell'Aracoeli: caseggiato del II secolo addossato al colle, misure indicative.
    Sepolcro di Bibulo (way 124808519): la fronte, larga 6,4 m, guarda la via Flaminia; profondità e altezza indicative. */
 {id:'campidoglio', x:-15,z:-14, ry:0, zone:[[9.08,6.86,.6],[2.01,13.61,.6],[-9.86,-3.78,1],[-2.39,-16.39,.5]], fa:function(B){
    var X=-15, Z=-14;
    luogo(B,X,Z,-5.92,-7.14,1.484,.5,function(B){ B.scatola(1.1,.5,.9,0,-.1,0,P.tufo).vano(0,0,.46,1,0,.22,.3,true); });
    luogo(B,X,Z,-12.99,-.39,1.22,.5,function(B){ B.scatola(1,.6,.35,0,0,-.2,P.tufo).colonne(-.42,.12,.42,.12,6,.5,.035,.05).scatola(1,.06,.3,0,.55,.05,P.marmo); });
    luogo(B,X,Z,-24.86,-17.78,0,.8,function(B){ B.scatola(1.4,1.5,1.1,0,-.2,0,P.mattone).falde(1.5,.25,1.2,0,1.3,0,P.coppi,0,P.mattone);
      [.2,.55,.9].forEach(function(y){ B.aperture(-.6,.56,.6,.56,5,y,.18,.12); }); });
    luogo(B,X,Z,-17.39,-30.39,2.566,.4,function(B){ B.scatola(.64,.6,.5,0,0,0,P.travertino).vano(0,.1,.26,1,0,.16,.3,true); });
 }},
 {id:'leonine', nome:'Mura leonine', x:-215,z:-92, ry:0, zone:LEO.zone, fa:function(B){
    var y=suTerreno(-215,-92,0), S=.366/2;      // spessore: «twelve feet thick» (Lanciani)
    LEO.passi.forEach(function(p,j){ var q=y(p.x,p.z); B.scatola(p.len+.15,1.35,.366,p.x,q-.3,p.z,P.tufo,p.ang); if(LEO.quadra(p,j)) B.scatola(1,2.1,1,p.x,q-.3,p.z,P.tufo,p.ang).scatola(1.15,.12,1.15,p.x,q+1.8,p.z,P.mattone,p.ang);
      if(p.tratto===0) for(var k=0;k<6;k++){ var s=(k+.5)/6-.5, cx=p.x+p.ux*s*p.len+p.uz*(S+.012), cz=p.z+p.uz*s*p.len-p.ux*(S+.012), qa=y(cx,cz);      // le arcate della galleria bassa, rivolte verso il Borgo (+z: il tratto va verso ovest, il Borgo sta alla sua sinistra)
        B.vano(cx,qa-.05,cz,-p.ux,-p.uz,.3,.48); } });
    LEO.tondi.forEach(function(t){ var x=t[0]+215, z=t[1]+92, q=y(x,z); B.cilindro(t[2],2.05,x,q-.3,z,P.tufo,null,16).cilindro(t[2]+.06,.12,x,q+1.75,z,P.mattone,null,16); });      // le torri tonde agli angoli del colle
    LEO.porte.forEach(function(g){ var x=g[0][0]+215, z=g[0][1]+92, best=null, d=1e9;      // le tre aperture della vita di Leone IV: un vano su ciascuna faccia del muro
      LEO.passi.forEach(function(p){ var e=Math.hypot(p.x-x,p.z-z); if(e<d){ d=e; best=p; } });
      var p=best, q=y(x,z), w=g[1], h=w>.3?.55:.32;
      [1,-1].forEach(function(f){ var cx=x-p.uz*f*(S+.012), cz=z+p.ux*f*(S+.012); B.vano(cx,q-.05,cz,f*p.ux,f*p.uz,w,h); }); });
 }},
 /* Le mura serviane, due dei tratti che Platner e Ashby (Murus Servii Tullii) dicono ancora in vista: «(b) in the Piazza dei Cinquecento, opposite the station», che era «the retaining
    wall at the back of the agger», e «a fine piece of wall … in the depression between the greater and the lesser Aventine in the Via di Porta S. Paolo». Il tracciato di ciascuno è il
    contorno di OpenStreetMap (way 112675404, con Wikidata Q281330, e ways 120880574 e 120880575, «Mura Serviane», sull'Aventino), ridotto alla sua linea di mezzo. Grossi blocchi di tufo
    di Grotta Oscura in filari di circa 0,60 m (la fonte). Altezza, spessore e profilo della cresta: nessuna fonte letta; qui uno schema (fra 3 e 6 m, spessore 3 m), diverso per ogni
    tratto. Se fra il 235 e l'852 i due tratti fossero in vista o chiusi fra le case non lo dice nessuna fonte letta: nel modello sono ruderi in vista in tutti gli anni (scelta, detta
    nella scheda). Gli altri tratti della voce (via delle Finanze, scoperto nel 1907; Palatino, Campidoglio, palazzo Colonna) non ci sono, e l'aggere sull'Esquilino resta quello degli
    horti di Mecenate. Il disegno sta in muroServiano(), accanto a luogo(). */
 {id:'servianetermini', nome:'Mura serviane (tratto di Termini)', etichetta:'Mura serviane', x:135.9,z:-103.1, ry:0, zone:[[1.2,2.2,.8],[0,0,.8],[-1.3,-2.4,.8]], fa:function(B){
    muroServiano(B,135.9,-103.1,[[[137.96,-98.9],[133.8,-107.38]]],235,.42,.6);
 }},
 {id:'servianeaventino', nome:"Mura serviane (tratto dell'Aventino)", etichetta:'Mura serviane', x:-21.9,z:135.4, ry:0, zone:[[2.3,.7,.6],[-3.6,-.9,.6]], fa:function(B){
    muroServiano(B,-21.9,135.4,[[[-21.4,136.2],[-17.56,136.04]],[[-26.92,134.14],[-24.3,134.9]]],409,.3,.5);
 }},
 /* ---------- gli horti, i grandi giardini dei colli (26 novembre 2026; l'utente: «rendile anche più riconoscibili», e sugli horti «Mettici anche laghi fontane etc?») ----------
    Il cerchio di ciascuno è RM.HORTI (js/base.js): lì niente case, il prato e i pini (js/citta.js). Qui, per ciascuno, ciò che dice la sua voce di Platner e Ashby (LacusCurtius,
    lette il 26 novembre 2026; i passi in horti(), più sotto) e nient'altro: dove la voce non nomina edifici, solo il recinto, i viali e le aiuole, che sono uno schema.
    Acqua solo dove la voce la dà a quel giardino: un ninfeo e tre piscine nei Sallustiani, il ninfeo ottagonale negli horti degli Acilii. Laghi: nessuna voce letta. */
 {id:'hortisallustiani', nome:'Horti Sallustiani', x:RM.HORTI[0][0],z:RM.HORTI[0][1], ry:0, fa:function(B){ horti(B,0); }},
 {id:'casasallustio', x:RM.HORTI[0][0],z:RM.HORTI[0][1], ry:0, fa:function(B){ casaSallustio(B); }},      // la casa di Sallustio, a parte perché brucia nel 410 (Procopio III 2, 24) e il resto del giardino no; al clic apre la scheda degli horti
 {id:'hortiacilii', nome:'Horti degli Acilii', etichetta:'Horti Aciliorum', x:RM.HORTI[1][0],z:RM.HORTI[1][1], ry:0, fa:function(B){ horti(B,1); }},
 {id:'hortimaecenatis', nome:'Horti di Mecenate', x:RM.HORTI[2][0],z:RM.HORTI[2][1], ry:0, fa:function(B){ horti(B,2); }},
 {id:'hortilamiani', nome:'Horti Lamiani', x:RM.HORTI[3][0],z:RM.HORTI[3][1], ry:0, fa:function(B){ horti(B,3); }},
 {id:'hortilamianistatue', x:RM.HORTI[3][0],z:RM.HORTI[3][1], ry:0, fa:function(B){ statueLamiani(B); }},
 /* I riquadri bordati di siepe dei Lamiani e la siepe di cinta (27 novembre 2026, riserva 60): tenuti finché gli horti sono curati; dal 600, sessant'anni dopo l'abbandono del 537,
    non si vedono più sotto il bosco cresciuto. Che si perdessero allora è una scelta, detta nella scheda: nessuna fonte racconta la fine del giardino. */
 {id:'hortilamianiriquadri', x:RM.HORTI[3][0],z:RM.HORTI[3][1], ry:0, fa:function(B){ var H=RM.HORTI[3], a3=.5, W3=15, D3=10;
    parterre(B,H,H[0],H[1],W3,D3,a3,5,3); muroLinea(B,H,rett(H[0],H[1],W3+1.3,D3+1.3,a3),.22,P.chioma,.24); }},      // le statue dei Lamiani (27 novembre 2026), a parte perché si tolgono nel 537 e il giardino resta
 {id:'hortiliciniani', nome:'Horti Liciniani', x:RM.HORTI[4][0],z:RM.HORTI[4][1], ry:0, fa:function(B){ horti(B,4); }},
 {id:'hortiluculliani', nome:'Horti di Lucullo', x:RM.HORTI[5][0],z:RM.HORTI[5][1], ry:0, fa:function(B){ horti(B,5); }},
 {id:'hortispeiveteris', nome:'Horti Spei Veteris', x:RM.HORTI[6][0],z:RM.HORTI[6][1], ry:0, fa:function(B){ horti(B,6); }},
 {id:'horticaesaris', nome:'Horti di Cesare', x:RM.HORTI[7][0],z:RM.HORTI[7][1], ry:0, fa:function(B){ horti(B,7); }},
 /* Il cavallo di Costantino (4 dicembre 2026, giro 2, riserva 378). Platner e Ashby, Equus Constantini (letta il 4 dicembre): «an equestrian statue of Constantine in the forum»,
    nominata nei Cataloghi (regione VIII) e nell'Itinerario di Einsiedeln; «It may have stood on a low pedestal that still exists near the eastern end of the forum area. This base stands
    directly on the travertine pavement and is made of bricks on which blocks of travertine and fragments of marble columns were placed». Qui su un basamento basso di mattoni con
    blocchi di travertino sopra, verso il capo est della piazza; misure del basamento, grandezza della statua (una volta e mezza il vero), il bronzo e il posto preciso sono schema;
    l'anno (330) è scelto nel regno di Costantino; resta fino all'852 (l'Itinerario la nomina ancora).
    Sta in fondo all'elenco apposta: ogni monumento prende a turno un'alzata dei fondi di 4, 8 o 12 mm (nAlza, più sotto), e una voce nuova in mezzo cambia il turno di tutti
    quelli dopo (nel collaudo erano comparse facce alla stessa quota al tempio di Claudio, negli horti degli Acilii, nelle scholae). Le voci nuove vanno messe qui in fondo. */
 {id:'equusconstantini', nome:'Cavallo di Costantino', etichetta:'Cavallo di Costantino', x:3.12,z:3.18, ry:-.35, come:'fori', zone:[], fa:function(B){
    B.scatola(.7,.11,.36,0,0,0,P.mattone).scatola(.62,.05,.3,0,.11,0,P.travertino);                                          // il basamento basso, mattoni e travertino
    cavallo(B,0,.16,0,PI/2,1.5,P.bronzo); uomo(B,-.02,.16+11.5*.015,0,1.5,P.bronzo,PI/2);                                   // Costantino a cavallo, verso est (schema)
 }},
 /* L'Arx e il tempio di Giunone Moneta (4 dicembre 2026, giro 2). Platner e Ashby, Arx: «the northern part of the Capitoline hill, separated from the southern part, the Capitolium
    proper, by a depression»; «On the site of this house, Camillus erected the temple of Iuno Moneta»; «the construction of the church and cloisters of S. Maria in Aracoeli in the ninth
    century changed completely all previous conditions». Iuno Moneta, aedes: dedicato nel 344 a.C.; la zecca vi stette fino alla fine del I secolo, poi «nothing further is heard of the
    temple»; «it may have occupied the site of the transepts of the church of S. Maria in Aracoeli» (Hülsen). La chiesa (contorno di OpenStreetMap, way 25640152) sta fra x -21,3
    e -13,7 e z -19,2 e -13,6; nel terreno del modello (quote SRTM per 1,8, coi palazzi di oggi) il transetto cade sul fianco nord, che scende di 28 m in 37, e la cima piana sta più a
    sud, sotto la piazza del Campidoglio di oggi. Il tempio sta quindi sul margine sud della chiesa, dove il colle del modello è piano, lungo le curve di livello, su un basamento di
    tufo che sul lato nord esce dal pendio. Misure, ordine, verso, podio: nessuna fonte letta; schema (un tempio di 16 x 26 m). Dal 392 «abbandonato» come gli altri templi (scelta del
    modello). Gli altri templi dell'Arx (Concordia del 217 a.C., forse Vediove e Honos et Virtus) e l'Auguraculum non hanno un posto nella fonte: non disegnati, detto in scheda. */
 {id:'iunomoneta', nome:'Tempio di Giunone Moneta', etichetta:'Giunone Moneta', x:-19.6,z:-13.2, ry:PI/2, quota:6.3, zone:[], fa:function(B){
    B.scatola(2.1,1.2,3.1,0,-1.2,0,P.tufo);                                                                                    // il basamento di tufo, sepolto a sud e fuori terra a nord (schema)
    B.scatola(.7,1.55,.299,0,-1.2,1.6995,P.travertino);      // giro A: il pianerottolo dove arrivano i Gradus Monetae, alla quota del podio, 3 m davanti alla fronte (schema); fa parte del tempio, così scala e tempio non stanno nelle stesse celle del collaudo
    B.tempio(1.6,2.6,1.05,0,0,0,{fronte:6,podio:.35,senzaScala:true});                                                         // fronte a est, verso l'arrivo delle scale; giro A (5 dicembre 2026): la sua scala finiva 5,8 m sopra il terreno; ora i Gradus Monetae arrivano fino al podio (Scale Gemonie, più sotto)
 }},
 /* Le Scale Gemonie e i Gradus Monetae (4 dicembre 2026, giro 2). Platner e Ashby, Scalae Gemoniae: «a flight of steps leading up to the Capitoline past the carcer»; «It is
    probable, however, that it coincided approximately with the present Via di S. Pietro in carcere». Gradus Monetae: «steps mentioned only in Ovid ... and evidently leading up to
    the arx from the temple of Concord. It is not certain whether these steps were independent of the scalae Gemoniae, or are to be identified with them ..., or were a prolongation
    of them». Qui: la prima rampa sul tratto in salita di via di San Pietro in Carcere (OpenStreetMap, way 33734275 e 1236323214), dalla quota del Foro dietro il tempio della
    Concordia fino all'avvallamento fra le due cime; la seconda, che sale da lì all'Arx davanti al tempio di Giunone Moneta, è una delle tre letture della fonte (il prolungamento),
    e il suo tracciato è schema. Larghezza (4 m), gradini e sponde: schema. I Centum Gradus di Tacito (Historiae III 71) non hanno un posto: «of which nothing further is known». */
 {id:'scalegemonie', nome:'Scale Gemonie', etichetta:'Scale Gemonie', x:-10.45,z:-7.9, ry:0, zone:[], fa:function(B){
    var X=-10.45, Z=-7.9, G=RM.hGrezza(X,Z)-.1, ultimo=-1e9;      // G: la quota del gruppo (o.quota-.05 nel ciclo in fondo al file). 5 dicembre 2026 (giro 2 ter): prima le quote venivano da suSuolo, che misura dal minimo di RM.h in un raggio di 50 m (quota()): il gruppo stava 37 cm di unità più in alto, e la scala partiva 3 m sopra il suolo con un muro davanti al piede
    function hs(lx,lz){ return RM.hSuolo(X+lx,Z+lz)-G; }
    /* 5 dicembre 2026 (giro 2 bis): prima ogni gradino era un blocco bianco di travertino alto 3 m e largo 4, e la scala era un nastro bianco sottile, alta sul terreno
       dove il pendio scende. Ora, come la via di San Pietro in Carcere di oggi (fotografia guardata: una scala larga fra due parapetti, con i pianerottoli): pedata
       di 60 cm, ogni gradino un riempimento di tufo fino al terreno, la pedata e il filo dell'alzata di travertino, due parapetti di mattone alti un metro.
       L'alzata segue il pendio del modello (rilievo accentuato 1,8 volte); larghezza, materiali e parapetti sono schema. */
    /* 5 dicembre 2026 (giro 2 ter, riserva 601). Prima: pedate tutte di 60 cm e alzate quanto il pendio (da mezzo centimetro a 51 cm: salti e tratti a scivolo), parapetti a
       blocchi di tre gradini col profilo a dente di sega, e un muro davanti al piede. Ora l'alzata è sempre di 20 cm e la pedata cambia col pendio: dove il terreno è piano i
       gradini si allungano in pianerottoli, dove è ripido si accorciano (fino a circa 23 cm nel tratto più ripido, che nel modello è 1,8 volte il vero). Ogni gradino sta sopra
       il terreno disegnato (il più alto fra il mezzo e le due sponde), il primo parte dal suolo. I parapetti di mattone vanno da gradino a gradino fino a terra e hanno la
       copertina di travertino, come in via di San Pietro in Carcere oggi (fotografia guardata: «On the way to Via di San Pietro in Carcere - panoramio.jpg», Patrick Nouhailler,
       CC BY-SA 3.0). Le sponde del tracciato si raccordano ad angolo ai gomiti (niente buchi fra due tratti). Alzata, pedata e copertina sono schema. */
    var A=.02, W=.05, DS=.005;                                                                    // alzata (20 cm), spessore dei parapetti, passo dei campioni lungo il tracciato
    function rampa(Q,lato,fino){ var i, k, j, L=0, t=[0], nn=[], mm=[];      // Q: il tracciato; il terzo argomento, dal giro A, è la quota a cui arriva il capo. Prima si chiamava P e copriva i colori: i gradini prendevano il travertino per caso)
      Q=Q.map(function(p){ return [p[0]-X,p[1]-Z]; });
      for(i=0;i<Q.length-1;i++){ var dx=Q[i+1][0]-Q[i][0], dz=Q[i+1][1]-Q[i][1], l=Math.hypot(dx,dz); L+=l; t.push(L); nn.push([-dz/l,dx/l]); }      // nn: il lato «sinistro» di ogni tratto
      for(i=0;i<Q.length;i++){ var a=nn[Math.max(0,i-1)], b=nn[Math.min(nn.length-1,i)], dd=1+a[0]*b[0]+a[1]*b[1]; mm.push([(a[0]+b[0])/dd,(a[1]+b[1])/dd]); }      // mm: lo spigolo a ugnatura ai gomiti
      function E(s,off){ for(j=0;j<nn.length-1&&s>t[j+1];j++); var u=Math.min(1,Math.max(0,(s-t[j])/(t[j+1]-t[j]))), p=Q[j], q=Q[j+1];      // il punto a distanza off dal mezzo, alla lunghezza s
        return [(p[0]+off*mm[j][0])*(1-u)+(q[0]+off*mm[j+1][0])*u, (p[1]+off*mm[j][1])*(1-u)+(q[1]+off*mm[j+1][1])*u, j]; }
      var n=Math.ceil(L/DS), pr=-1e9, y0=null, liv=[], camp=[], kF=A/.03, f0=E(L/n/2,0), f1=E(L/n/2,lato), f2=E(L/n/2,-lato), h00=Math.max(hs(f0[0],f0[1]),hs(f1[0],f1[1]),hs(f2[0],f2[1]),ultimo-.01)+.03;
      if(fino!=null) while(kF<A/.015&&fino-L*kF>h00) kF*=1.08;      // giro A: la salita al podio del tempio, con pedate di 30 cm o più corte se il tracciato non basta
      for(k=0;k<n;k++){ var s=(k+.5)*L/n, c=E(s,0), e1=E(s,lato), e2=E(s,-lato), h0=hs(c[0],c[1]), h1=hs(e1[0],e1[1]), h2=hs(e2[0],e2[1]);
        pr=Math.max(pr,Math.max(h0,h1,h2)+.03,ultimo+A,fino!=null?fino-(L-s)*kF:-1e9); if(y0===null) y0=pr;      // la seconda rampa parte un gradino sopra l'ultimo della prima (al gomito le pedate si sovrappongono: alla stessa quota lampeggerebbero)
        var lv=y0+Math.ceil((pr-y0)/A-1e-6)*A; camp.push([s,lv,c[2],Math.min(h0,h1)-.05,Math.min(h0,h2)-.05]); }      // il livello del gradino: il primo multiplo dell'alzata sopra il terreno
      var gr=[], g=null;
      camp.forEach(function(c,k){ var sa=k*L/n, sb=(k+1)*L/n; if(g&&g.y===c[1]&&g.j===c[2]){ g.sb=sb; g.bs=Math.min(g.bs,c[3]); g.bd=Math.min(g.bd,c[4]); } else { g={sa:sa,sb:sb,y:c[1],j:c[2],bs:c[3],bd:c[4]}; gr.push(g); } });      // un gradino per ogni tratto allo stesso livello, spezzato ai gomiti
      var prec=null;
      function V(s,off,yy){ var e=E(s,off); return [e[0],yy,e[1]]; }
      gr.forEach(function(g,ig){ var y=g.y, p0=prec?prec.y:Math.min(g.bs,g.bd), La=g.sa, Lb=g.sb, dB=ig<gr.length-1?gr[ig+1].y-y:0, dA=prec?y-p0:0;      // parte 0 bis: come in scalaSuolo
        B.quadS(V(La,lato,y),V(Lb,lato,y),V(Lb,-lato,y),V(La,-lato,y),P.travertino,0,dB,dB,0,true);                          // la pedata
        if(y>p0+1e-4) B.quadS(V(La,-lato,p0),V(La,lato,p0),V(La,lato,y),V(La,-lato,y),P.travertino,dA,dA,0,0);              // l'alzata (al primo gradino, dal suolo)
        prec=g; });
      /* i parapetti, da terra a 1 m sopra la pedata, con la copertina; hi: la faccia verso il lato sinistro, lo: verso il destro. Giro A (5 dicembre 2026): per tratti di più
         gradini, col ciglio inclinato fra 1 m e 1,45 m sopra le pedate (prima un pezzo di parapetto per ogni gradino, 16 triangoli a gradino: il peso dei gradini nuovi) */
      [[lato+W,lato,'bs'],[-lato,-lato-W,'bd']].forEach(function(q){ var hi=q[0], lo=q[1], a=0, b, c2, k2, ok, tPrec=null;
        while(a<gr.length){ var A0=gr[a], ya=A0.y+.1, pend=0; b=a;      // il ciglio passa per gli spigoli dei gradini (1 m sopra) e prosegue con la stessa pendenza sull'ultima pedata
          for(c2=a+1;c2<gr.length&&gr[c2].j===A0.j;c2++){ var pc=(gr[c2].y-A0.y)/Math.max(1e-6,gr[c2].sa-A0.sa); ok=true;
            for(k2=a;k2<=c2&&ok;k2++){ var gk=gr[k2], lA=ya+pc*(gk.sa-A0.sa), lB=ya+pc*(gk.sb-A0.sa); if(lA<gk.y+.1-1e-6||lB-gk.y-.1>.045) ok=false; }
            if(!ok) break; b=c2; pend=pc; }
          var La=A0.sa, Lb=gr[b].sb, tA=ya, tB=b>a?ya+pend*(Lb-La):ya, bA=A0[q[2]], bB=gr[b][q[2]], dB=0;
          for(k2=a;k2<=b;k2++){ var gq=gr[k2]; [gq.sa,gq.sb].forEach(function(sx){ dB=Math.max(dB,bA+(bB-bA)*(sx-La)/Math.max(1e-6,Lb-La)-gq[q[2]]); }); }
          bA-=dB; bB-=dB; var tp=tPrec!=null?tPrec:bA;      // il piede del parapetto: una retta sotto il suolo di tutti i gradini del tratto (con un piede piano, sui pendii lunghi, scendeva fino a 2,4 m sotto terra)
          if(!RM.piccolo) B.quad(V(La,hi,tA),V(Lb,hi,tB),V(Lb,lo,tB),V(La,lo,tA),P.travertino);                    // la copertina (non sui telefoni: tetto dei triangoli, giro 2 ter)
          B.quad(V(La,hi,bA),V(Lb,hi,bB),V(Lb,hi,tB),V(La,hi,tA),P.mattone).quad(V(Lb,lo,bB),V(La,lo,bA),V(La,lo,tA),V(Lb,lo,tB),P.mattone);      // le due facce
          if(Math.abs(tA-tp)>1e-4) B.quad(V(La,lo,Math.min(tp,tA)),V(La,hi,Math.min(tp,tA)),V(La,hi,Math.max(tp,tA)),V(La,lo,Math.max(tp,tA)),P.mattone);      // il gradino del parapetto, fra un tratto e l'altro
          if(b===gr.length-1) B.quad(V(Lb,hi,bB),V(Lb,lo,bB),V(Lb,lo,tB),V(Lb,hi,tB),P.mattone);                  // la testa del parapetto in cima
          tPrec=tB; a=b+1; } });
      var e0=E(0,0), qa=Q[Q.length-2], qb=Q[Q.length-1], ql=Math.hypot(qb[0]-qa[0],qb[1]-qa[1]), sp=[[e0[0],ultimo>-1e8?ultimo:Math.min(gr[0].bs,gr[0].bd)+.05,e0[1]]];      // giro A: la scala per il collaudo; la seconda rampa ha il piede sull'ultimo gradino della prima
      gr.forEach(function(g){ var e=E((g.sa+g.sb)/2,0); sp.push([e[0],g.y,e[1]]); }); sp.push([qb[0]+(qb[0]-qa[0])/ql*.06,prec.y,qb[1]+(qb[1]-qa[1])/ql*.06]);      // il capo 60 cm oltre la fine, sul piano dove si arriva
      ultimo=prec.y; return sp; }
    var sp1=rampa([[-10.45,-7.9],[-11.4,-8.4],[-12.5,-9.3],[-13.6,-10],[-14.6,-10.4],[-15.4,-10.45]],.19);                           // le Scale Gemonie, sul tracciato di via di San Pietro in Carcere (5 m più a nord dove la via moderna rasenta il Tabularium del modello)
    var sp2=rampa([[-15.4,-10.45],[-16.2,-11.6],[-17,-12.6],[-17.4,-13.2],[-17.749,-13.2]],.16,RM.hGrezza(-19.6,-13.2)-.1+.35-G);      // i Gradus Monetae fino al tempio sull'Arx (prolungamento: una delle letture della fonte; tracciato schema); giro A (5 dicembre 2026): arrivano al podio del tempio, che ha perso la sua scala sospesa (la quota del tempio: RM.hGrezza meno 10 cm, come nel ciclo in fondo al file; il campo quota 6,3 della voce non vale, il ciclo lo riscrive)
    B.scala(sp1.slice(0,-1).concat(sp2.slice(1)),.16);      // giro A: le due rampe sono una scala sola per il collaudo (al gomito la seconda parte un gradino sopra l'ultimo della prima)
 }},
 /* Blocchi di marmo della Marmorata (giro 3). Platner e Ashby, Marmorata: «the modern name for the wharf where marble was loaded, downstream of the west side of the Aventine»;
    «Until lately numerous blocks of marble were still to be seen there». Nel modello una trentina di blocchi fermi sullo spiazzo dell'Emporio fra il portico e la banchina, nello
    stesso riferimento dell'Emporio; quanti, misure e posti sono schema. Dal 430, quando l'Emporio non è più in uso, restano lì.
    Sta in fondo all'elenco apposta: il turno di «alza» dei fondi doppi (nAlza, più sotto) va per ordine, e una voce nuova nel mezzo cambierebbe la quota di tutte quelle dopo. */
 {id:'marmorata', nome:'Blocchi di marmo della Marmorata', etichetta:'Marmorata', x:-89.6,z:133, ry:.764, tardi:true, libere:[[-8.75,-10.1,[12.6,1.6]]], fa:function(B){      // libere e tardi (5 dicembre 2026): lo spiazzo è suolo battuto finché la Marmorata è in uso (campo mon delle zone, statoVieMon di js/citta.js)
    var hM=suSuolo(-89.6,133,.764);      // giro A (5 dicembre 2026): ogni blocco poggia sul suolo disegnato del suo posto (prima tutti alla quota del gruppo: lo spiazzo è lungo 420 m e verso il fiume alcuni blocchi restavano 6 m sospesi)
    for(var k=0;k<30;k++){ var g=function(s){ return RM.grana(k,500+s); }, w=.18+.25*g(1), h=.1+.14*g(2), d=.14+.2*g(3), bx=-21+42*g(4), bz=-8.2-3.4*g(5), by=Math.min(hM(bx-w/2,bz),hM(bx+w/2,bz),hM(bx,bz-d/2),hM(bx,bz+d/2))-.01;
      B.scatola(w,h,d,bx,by,bz,P.marmo,(g(6)-.5)*.8);
      if(g(7)<.3) B.scatola(w*.8,h*.9,d*.8,bx+.05,by+h,bz,P.marmo,(g(8)-.5)*.8); }      // qualche blocco messo sopra un altro
 }},
 /* ---------- Caserme (5 dicembre 2026, giro 3 bis). Fonti e misure in src/testi/caserme-fonti.md e in coda a src/testi/topografia-fonti.md, «Giro 3 bis».
    Tutte «tardi» (esclusioni tardive di js/citta.js: tolgono i lotti che toccano senza spostare l'abbandono delle altre case), con zone senza case (libere) e senza piano fermo (ogni corpo sta su uno zoccolo, suZoccolo);
    stanno in fondo all'elenco (il turno di nAlza va per ordine). Mattone e coppi della tavolozza; i cortili sono quelli dei magazzini (horreum) con pilastri di mattone. */
 /* Castra Nova degli equites singulares, sotto il Laterano (Liverani, Haynes, Bosman 2022, fig. 3, misurata sull'immagine: 100 m = 144,5 pixel). Nello stesso riferimento della
    basilica (laterano: x 169, z 73, ry 0,1): il recinto va da 46 m a ovest a 70 m a est del centro della basilica e da 103 m a nord fino alla linea delle mura di Aureliano
    (circa 100 m a sud); il limite est la fonte non lo ha trovato (schema). La via del Laterano (strada 13 di js/roma-topo.js) attraversa il recinto da ovest a est: è letta come la
    via principale («davanti corre la via principale, che attraversa tutta la caserma e prosegue a ovest»), con un varco nei due muri. A nord i principia con il cortile e il sacrario
    (il cortile della figura: 45 x 42 m; qui, perché la via passa più a nord, 46 x 9 m dentro un corpo di 56 x 21 m: schema), a sud le strigae, corpi lunghi da nord a sud con il portico
    e il piano di sopra. Il terrazzamento (circa 6 m per la fonte) è lo zoccolo. Misure dei corpi, altezze, numero delle strigae sono schema. Rasi nel 312-313 (Costantino). */
 {id:'castranova', nome:'Castra Nova degli equites singulares', etichetta:'Castra Nova', x:169,z:73, ry:.1, tardi:true, libere:(function(){ var L=[], u, n=12, w=11.9/n;      // la zona senza case a strisce, lasciando fuori la via del Laterano che la attraversa di sbieco (al centro v = -6,535 + 0,413 u, larga 1,3)
      for(u=0;u<n;u++){ var u0=-4.75+u*w, u1=u0+w, vn=Math.min(-6.535+.413*u0,-6.535+.413*u1)-.7, vs=Math.max(-6.535+.413*u0,-6.535+.413*u1)+.7;
        L.push([(u0+u1)/2,(vn-10.3)/2,[w/2,(vn+10.3)/2]],[(u0+u1)/2,(vs+10.05)/2,[w/2,(10.05-vs)/2]]); } return L; })(), fa:function(B){
    var M=P.mattone, h=.55, sp=.1, X=169, Z=73, R=.1;
    function muro(x0,z0,x1,z1){ muroSu(B,X,Z,R,x0,z0,x1,z1,h,sp,M); }
    muro(-4.6,-10.25,7.0,-10.25); muro(-4.6,9.95,7.0,9.95);                                                                     // muro nord e muro sud (la linea delle future mura)
    muro(-4.55,-10.2,-4.55,-9.3); muro(-4.55,-7.55,-4.55,9.9); muro(6.95,-10.2,6.95,-4.55); muro(6.95,-2.75,6.95,9.9);           // muri ovest ed est, col varco della via principale (la via del Laterano, strada 13, che qui passa di sbieco)
    suZoccolo(B,X,Z,R,1.6,-9.1,2.85,1.1,M,function(B){ horreum(B,2.8,1.05,2,{wd:.75,td:.6,h:.75,muro:M,col:M});                // i principia, col portale verso la via
      B.scatola(.9,1.03,.56,0,.05,.75,M).falde(1.0,.28,.66,0,1.08,.75,P.coppi,0,M); },Math.PI);                                       // il sacrario, più alto, nel corpo di fondo dei principia
    suZoccolo(B,X,Z,R,1.2,3.6,5.5,6.25,M,function(B){ strigae(B,5.45,6.2,3,{wd:.8,pd:.3,g:1.2,h:.75,muro:M}); });     // le strigae col portico: tre coppie di corpi a due piani (giro 3 ter; prima un magazzino coi corpi di testata ciechi verso la via)
 }},
 /* Stazione della I coorte dei vigili, sulla via Lata di fronte ai Saepta, sotto San Marcello (Platner e Ashby, «Cohortium Vigilum Stationes»; Lanciani). La fonte: un edificio
    rettangolare con l'asse da nord a sud, a 18 gradi dalla via Lata, in tre parti, ognuna con un cortile, un portico e file di stanze (pianta marmorea, frammento 36: non letto,
    il sito non rispondeva). Qui l'asse è da nord a sud (la via Lata del modello è girata di 16 gradi); ogni cortile ha le misure di quello della caserma dei vigili di Ostia
    (21 x 40 m, confronto dichiarato), con pilastri di mattone: in tutto 100 x 56 m (schema). In uso almeno fino al 380 circa (statue fino a Graziano); 400 e 418 sono scelte. */
 {id:'statiovigilum1', nome:'Caserma della I coorte dei vigili', etichetta:'Vigili, I coorte', x:-25.2,z:-68, ry:Math.PI/2, tardi:true, libere:[[0,0,[5.25,3.05]],[.9,-4.4,[1.3,1]]], fa:function(B){      // giro A (5 dicembre 2026, riserva 628): la seconda zona, piccola, sta solo sul posto della casa davanti al portale (la casa si stringe o si toglie, le altre no). Giro 3 ter (5 dicembre 2026): una seconda zona, il passaggio dal portale alla via Lata, è stata provata e tolta: cambiava le case e peggiorava il collaudo (gente del 410); una casa tornata nella parte libera del lotto sta davanti al portale (riserva 628)
    suZoccolo(B,-25.2,-68,Math.PI/2,0,0,5.05,2.85,P.mattone,function(B){ horreum(B,5,2.8,4,{wd:.8,td:.8,h:.8,muro:P.mattone,col:P.mattone,portale:'vestibolo'}); });
 }},
 /* Castra Peregrina sul Celio (Platner e Ashby; Lanciani, da Ligorio e Holstenius; Ammiano XVI 12, 66: nel 357 il re alamanno Cnodomario vi muore «in the Castra Peregrina,
    which is on the Caelian Hill»). Due recinti rettangolari, uno con le celle, le torri e i muri di 1,20 m, e nel cortile un tempio rotondo con colonne di porfido e di granito
    (dentro la caserma c'era un tempio di Giove Reduce, CIL VI 428: che sia il tempio rotondo è una lettura nostra). Posto: fra l'acquedotto di Nerone, Santo Stefano Rotondo e la
    Navicella; qui a sud degli archi neroniani, fra Santa Maria in Domnica e Santo Stefano Rotondo, più a sud delle due chiese perché lì il modello ha i loro sagrati (gli scavi
    del 1904-1909 sono fra le due chiese). Misure, torri e altezze sono schema; ogni recinto sta sul suo zoccolo (il colle qui scende di circa 8 m in 100). */
 {id:'castraperegrina', nome:'Castra Peregrina', etichetta:'Castra Peregrina', x:86,z:94, ry:-.46, tardi:true, libere:[[0,0,[5.25,2.75]]], fa:function(B){
    var M=P.mattone;
    suZoccolo(B,86,94,-.46,-2.45,0,2.65,2.55,M,function(B){ horreum(B,2.6,2.5,2,{wd:.7,td:.7,h:.7,muro:M,col:M,portale:'arco'});              // il recinto con le celle
      [[-1,-1],[1,-1],[1,1],[-1,1]].forEach(function(q){ B.scatola(.55,.95,.55,q[0]*2.45,0,q[1]*2.35,M); });                   // le torri agli angoli
      B.cilindro(.32,.5,0,0,0,P.marmo,null,16).cono(.42,.22,0,.5,0,P.coppi,16);                                                  // il tempio rotondo nel cortile
      for(var k=0;k<8;k++){ var a=k*Math.PI/4; B.cilindro(.03,.5,Math.cos(a)*.4,0,Math.sin(a)*.4,k%2?P.granito:P.granitoRosso,null,6); } });
    suZoccolo(B,86,94,-.46,2.6,0,2.45,2.55,M,function(B){ horreum(B,2.4,2.5,3,{wd:.7,td:.6,h:.65,muro:M,col:M,porta:-1}); });  // il secondo recinto, con le file di stanze
 }},
 /* Excubitorium della VII coorte dei vigili, in Trastevere (Monte de' Fiori, quasi di fronte a San Crisogono; via della VII Coorte su OpenStreetMap). Lanciani e Platner:
    una grande casa privata adattata, cortile con mosaico in bianco e nero e una fontana al centro, larario di mattoni lavorati; graffiti dal 215 al 245. Misure schema
    (30 x 25 m); la fine dell'uso nel 330 è una scelta, come le ronde dei vigili di js/vita.js. */
 {id:'excubitorium7', nome:'Excubitorium della VII coorte dei vigili', etichetta:'Vigili, VII coorte', x:-91,z:42.5, ry:0, tardi:true, libere:[[0,0,[1.7,1.45]]], fa:function(B){      // giro 3 ter: il passaggio dalla porta alla via provato e tolto, come per la I coorte (riserva 628)
    suZoccolo(B,-91,42.5,0,0,0,1.52,1.27,P.mattone,function(B){ horreum(B,1.5,1.25,2,{wd:.6,td:.55,h:.75,muro:P.mattone,col:P.mattone,portale:'casa'});
      B.scatola(1.7,.012,1.3,0,0,0,P.marmo);                                                                                    // il mosaico bianco e nero del cortile
      B.cilindro(.13,.07,0,.012,0,P.marmo,null,12).cilindro(.1,.05,0,.025,0,P.acqua,null,12);                                  // la fontana al centro
      B.scatola(.2,.25,.12,.3,.012,-.15,P.mattone).falde(.24,.08,.16,.3,.262,-.15,P.mattone,0,P.mattone); });                   // il larario
 }},
 /* Castra Misenatium, la caserma dei marinai della flotta di Miseno (che manovravano il velario del Colosseo): Lanciani, un quadrilatero fra le terme di Traiano e il Summum
    Choragium; nel 1888 scoperta tutta la fila di celle del lato sud, lungo la via Labicana. Qui a nord della via Labicana, parallelo alla via; misure (70 x 50 m) e altezze
    sono schema; la Notitia del IV secolo la elenca ancora nella regione III; la fine dell'uso nel 400 è una scelta. */
 {id:'castramisenatium', nome:'Castra Misenatium', etichetta:'Castra Misenatium', x:110.9,z:25.9, ry:-.18, tardi:true, libere:[[0,0,[3.75,2.75]]], fa:function(B){
    suZoccolo(B,110.9,25.9,-.18,0,0,3.55,2.55,P.mattone,function(B){ horreum(B,3.5,2.5,2,{wd:.9,td:.8,h:.75,muro:P.mattone,col:P.mattone,portale:'arco'}); },Math.PI);      // il portale verso la via Labicana
 }},
 /* Magazzini di Agrippa (Horrea Agrippiana), ai piedi del Palatino fra il clivo della Vittoria e il vico Tusco (Platner e Ashby, «Horrea Agrippiana»: la pianta marmorea, frammenti
    37 e 86, ne disegna tre cortili; gli scavi dal 1904 hanno scoperto il più grande, riconosciuto da un altare del Genio dei magazzini trovato al suo posto: «a trapezoidal court
    surrounded with rectangular chambers of opus quadratum», piani di sopra più tardi di mattone, semicolonne corinzie; orientati come la Domus Tiberiana). Posto e misure dal
    contorno dei resti su OpenStreetMap (relazione 13426221): un rettangolo di 52 x 36 m girato come il contorno (-0,755); la punta del trapezio verso sud-ovest non è disegnata.
    Celle alte due piani tutte di tufo (il piano di mattone non è distinto), portico del cortile, portale verso il vico Tusco: schema. Gli altri due cortili non sono disegnati (posto non letto). In uso
    fino al 450 e poi abbandonati: anno scelto (la Notitia del IV secolo li elenca ancora). Voce in fondo all'elenco (il turno dei fondi doppi va per ordine). */
 {id:'horreaagrippiana', nome:'Magazzini di Agrippa', etichetta:'Magazzini di Agrippa', x:-1.98,z:18.1, ry:-.755, tardi:true, libere:[[0,0,[2.75,1.95]]], fa:function(B){
    suZoccolo(B,-1.98,18.1,-.755,0,0,2.65,1.83,P.tufo,function(B){ horreum(B,2.62,1.8,2,{wd:.75,td:.75,h:.9,muro:P.tufo}); },Math.PI);      // il portale verso il vico Tusco; celle alte due piani, tutte di tufo (il piano di mattone non è distinto)
 }},
 /* Le due torri di Leone IV sul Tevere presso porta Portuense (5 dicembre 2026, giro 3 bis). Richmond 1930, p. 52: le 46 «turres castellatae» dei cataloghi sono le torri della
    città leonina, «forty-four in the circuit, and two beyond it, guarding the river near Porta Portuensis», tutte con i parapetti sporgenti («machicolated parapets»). Qui una
    torre per riva dove la cinta arriva al fiume: sulla riva destra al capo del tratto che scende da porta Portuense, sulla sinistra davanti a lei. Posto, misura (8 x 8 m, 20 m),
    materiale e anno (849, nel pontificato) sono una nostra scelta. La vita di Leone IV (Liber Pontificalis, ed. Vignoli III, appunti in src/testi/fonti-recuperate.md) dà le due
    torri «juxta Portuensem portam… ad ipsam oram Tiberis»; la catena fra le due sta nella nota di Vignoli. La catena è disegnata abbassata, con la metà sott'acqua: scelta nostra. */
 {id:'torrileone', nome:'Torri di Leone IV sul Tevere', etichetta:'Torri di Leone IV', x:-107.9,z:115.2, ry:0, tardi:true, libere:[[0,0,1.1],[7.3,10.5,1.1]], fa:function(B){      // ognuna 10 m dal capo della cinta verso l'acqua
    [[0,0],[7.3,10.5]].forEach(function(t){ suZoccolo(B,-107.9,115.2,0,t[0],t[1],.42,.42,P.mattone,function(B){
      B.scatola(.8,1.75,.8,0,0,0,P.mattone).scatola(.96,.1,.96,0,1.75,0,P.mattone);      // il fusto e il parapetto sporgente sui beccatelli
      for(var q=-1;q<=1;q+=2){ B.scatola(.96,.14,.08,0,1.85,q*.44,P.mattone).scatola(.08,.14,.8,q*.44,1.85,0,P.mattone); } }); });      // i merli del parapetto
    var y0=-.5-baseGruppo(-107.9,115.2), L=Math.hypot(7.3,10.5), ux=7.3/L, uz=10.5/L, ang=Math.atan2(-uz,ux), k, n=Math.round((L-.9)/.07);      // la catena (nota di Vignoli): -0,5 è il pelo dell'acqua del modello
    for(k=0;k<n;k++){ var t=.45+(k+.5)*.07, c=(t-L/2)/(L/2), y=y0+.16-.26*(1-c*c); if(y<y0+.02) continue;      // abbassata: a metà fiume sta sott'acqua (scelta), si vede solo vicino alle rive
      B.scatola(.078,k%2?.03:.012,k%2?.012:.03,ux*t,y,uz*t,P.ombra,ang); }      // anelli di ferro di circa 80 cm, uno piatto e uno ritto
 }},
 /* ---------- il palazzo Sessoriano e il suo parco (5 dicembre 2026; l'utente: «Questi horti sono disegnati bene? Il Circo Variano non mi sembra invece collegato a nulla»;
    fonti in coda a src/testi/topografia-fonti.md, «Sessorio, Horti Spei Veteris e ville della riva destra»). Platner e Ashby, «Sessorium»: un edificio «earlier than the
    Aurelian wall which cut through it», residenza imperiale «by the beginning of the fourth century», dove abitò Elena; Costantino fece chiesa (Santa Croce) di una sua aula
    «34.35 metres long, 21.75 wide and 20 high, with five open arches on each side and windows above», murò gli archi e aggiunse l'abside a est; a nord della chiesa l'abside
    «with external buttresses» di un'altra aula, «probably belonging to the time of Maxentius», intatta fino al Cinquecento; nel 500 circa ancora «palatio quod appellatur
    Sessorium» (Excerpta Valesiana 69). Lanciani, Ruins and Excavations (1897), pp. 395-400: il parco degli horti Variani fra l'acquedotto Claudio, a nord, e l'anfiteatro
    Castrense, con circo, palazzo e terme, residenza imperiale «of the third and part of the fourth century»; dell'aula nord «its columns of red granite, its portico and
    vestibule». ---------- */
 /* l'aula del palazzo prima della chiesa (fino al 330): la stessa di Santa Croce, coi cinque archi aperti in basso su ogni lato e le finestre sopra, senza l'abside.
    Quando fu costruita non si sa: c'è dal 235 (scelta; Lanciani la dà alla residenza del III secolo). */
 {id:'sessorioaula', nome:'Aula del palazzo Sessoriano', etichetta:'Palazzo Sessoriano', x:253.3,z:47.6, ry:2.72, zone:[[0,0,4]], fa:function(B){
    var L=AULA_L, W=AULA_W, H=AULA_H, h=.42, X=L/2+.06, Z=W/2+.06, r=X-Z;
    B.scatola(L,H,W,0,0,0,P.mattone);
    /* 10 dicembre 2026 (Sessorio, punto 5): il tetto a padiglione della ricostruzione di Colini (Colli 1996, fig. 4), sopra un soffitto piano; nessuna volta (Krautheimer).
       La pendenza non è letta: la stessa delle due falde di prima (4,2 m). Prima le due falde e una porta di 4,5 x 9 m nel lato corto ovest, senza fonte */
    B.quad([-X,H,Z],[X,H,Z],[r,H+h,0],[-r,H+h,0],P.coppi).quad([X,H,-Z],[-X,H,-Z],[-r,H+h,0],[r,H+h,0],P.coppi).tri([X,H,Z],[X,H,-Z],[r,H+h,0],P.coppi).tri([-X,H,-Z],[-X,H,Z],[-r,H+h,0],P.coppi);
    aulaSess(B,false);      // gli archi aperti (la porta: quello di mezzo del lato NNE), le finestre, la cornice
    B.dentro(0,0,0,SESS_AR-2.72,function(B){ saleSessorio(B,RM.hGrezza(253.3,47.6)-.1); });      // giro B bis: le sale del palazzo attorno all'aula
 }},
 /* l'aula absidata a nord della chiesa (il cosiddetto tempio di Venere e Cupido). 10 dicembre 2026 (Sessorio, punto 3; fascicolo src/testi/dossier/sessorio.md, tabella
    unica, righe «Aula absidata»): misure di Colli 1996 (pp. 782-794, da Colini 1955). Navata UNICA larga 24,6 m dentro (26,7 fuori, pareti di 1,05 m), alta 24 m (Rome
    Transformed 23,95), lunga circa 45 m (Colli, «almeno m 45», per analogia: ipotesi), tetto a due falde su capriate. Abside a U larga 17,25 m dentro e profonda 10,5 (muro
    1,45 m), cinque finestroni di 3,50 x 4,90 m, catino col colmo a circa 21 m, cornicione di travertino (le mensole non sono disegnate). Asse: abside verso 119 gradi
    (figg. 23 di Colli e 1 del FOLD&R 124); il semicerchio interno sta sul giro interno dell'abside di OpenStreetMap (way 358514852: cerchio di 8,61 m di raggio con centro
    256,665; 39,70). Due speroni di 2,0 x 2,2 m (aggiunti a costruzione finita: nel modello ci sono già dal 312, perché la voce non cambia forma con gli anni; il posto fra
    le finestre è nostro, OpenStreetMap li dà a circa 39 gradi dall'asse). Due rinforzi della parete di fondo spessi 2,40 m, 13 m a nord e 17,75 m a sud con tre arcate
    (altezza non letta: 20 m, schema; OpenStreetMap li dà più lunghi a nord che a sud). Fronte nuda con una porta (misura nostra): il portico di granito rosso di Lanciani è per
    Colli della sala piccola di Ligorio. Le quattro finestre per lato della navata sono uno schema. Dal 312 (cantiere dal 306); in uso fino al 550, poi abbandonata ma in piedi. */
 {id:'sessorioaula2', nome:'Aula absidata del palazzo Sessoriano', etichetta:'Aula absidata', x:254.625,z:38.569, ry:2.6354, zone:[[0,0,[2.27,1.36],.5],[-2.37,-.2375,[.14,2.57],.5],[-2.3325,0,1.03,.5]], fa:function(B,fase){      // zone sull'ingombro: navata, rinforzi, abside
    var L=4.5, W=2.67, H=2.4, XA=-2.3325, RE=1.0075, YC=1.205, MT=P.mattone, PI=Math.PI, rov=fase===1;      // rov: dal 700 (in fondo al file, «L'aula absidata senza tetto»)
    if(!rov) B.scatola(L,H,W,0,0,0,MT).falde(L+.04,.45,W+.12,0,H,0,P.coppi,0,MT);      // la navata: 45 x 26,7 m fuori, muri alti 24 m, tetto a due falde
    else aulaAbsidataAperta(B,L,W,H,XA,RE,YC);      // dal 700 senza il tetto di legno: i quattro muri interi, l'arcone verso l'abside, finestre e rappezzi
    [1,-1].forEach(function(q){ var a=-q*(L/2-.3), b=q*(L/2-.3); B.aperture(a,q*W/2,b,q*W/2,4,1.4,.7,.38); });      // quattro finestre ad arco per lato, in alto (schema)
    B.vano(L/2+.01,0,0,0,-1,.45,.75);      // la porta sulla fronte nuda (4,5 x 7,5 m: misura nostra); il vano guarda dove guarda u x y: qui +x
    if(!rov) B.scatola(.13,YC,2*RE,XA+.045,0,0,MT); else [1,-1].forEach(function(q){ B.scatola(.13,YC,.145,XA+.045,0,q*(RE-.0725),MT); });      // senza tetto l'abside si apre sulla navata: del tratto dritto della U restano i due muri di 1,45 m
    if(!rov) B.scatola(.11,.07,2*RE+.07,XA+.055,YC,0,P.travertino); else [1,-1].forEach(function(q){ B.scatola(.11,.07,RE+.035-.8625,XA+.055,YC,q*(RE+.035+.8625)/2,P.travertino); });      // senza tetto il cornicione non attraversa l'arcone
    B.volta(.13,RE,XA+.045,YC+.07,0,MT);      // l'abside: il tratto dritto della U (1,9 m) fra la parete di fondo e il semicerchio, col suo cornicione e la sua volta (chiude la fessura fra catino e parete)
    B.geo(new THREE.CylinderGeometry(RE,RE,YC,14,1,true,PI,PI).translate(XA,YC/2,0),MT);      // il semicerchio, muro di 1,45 m: fuori 10,075 m di raggio
    B.geo(new THREE.CylinderGeometry(RE+.035,RE+.035,.07,14,1,rov,PI,PI).translate(XA,YC+.035,0),P.travertino);      // il cornicione di travertino (senza tetto aperto sopra e sotto: il fondo era un piano che attraversava l'abside)
    B.geo(new THREE.SphereGeometry(RE,14,5,-PI/2,PI,0,PI/2).translate(XA,YC+.07,0),MT);      // il catino: colmo dentro a circa 21 m (fuori 22,8); muratura, non coppi: lo shader dei coppi lo bucava negli anni tardi
    [-2,-1,0,1,2].forEach(function(k){ var a=k*PI/5, r=RE+.006; B.vano(XA-r*Math.cos(a),.7,r*Math.sin(a),Math.sin(a),Math.cos(a),.35,.49);      // i cinque finestroni (3,50 x 4,90 m, davanzale a 7 m)
      if(rov){ r=RE-.006; B.vano(XA-r*Math.cos(a),.7,r*Math.sin(a),-Math.sin(a),-Math.cos(a),.35,.49);      // senza tetto si vedono anche da dentro
        if(k===-1||k===2) [RE+.012,RE-.012].forEach(function(rr){ tamponato(B,XA-rr*Math.cos(a),.7,rr*Math.sin(a),Math.sin(a),Math.cos(a),.35,.49,P.tufo); }); } });      // due murati in tufo (Rome Transformed, fase 4, «Early Medieval period?»: quali, scelta nostra)
    [-1,1].forEach(function(q){ var a=q*.3*PI, r=RE+.11; B.scatola(.22,1.1,.2,XA-r*Math.cos(a),0,r*Math.sin(a),MT,a); });      // i due speroni, 2,0 x 2,2 m, fra le finestre
    B.scatola(.24,2,1.3,-2.37,0,RE+.65,MT).scatola(.24,2,1.775,-2.37,0,-RE-.8875,MT);      // i rinforzi della parete di fondo, spessi 2,40 m: 13 m a nord (+z), 17,75 m a sud
    [[-1.575,.36,.315],[-1.99,.33,.36],[-2.45,.45,.3]].forEach(function(r){ [[-2.25+.012,-1],[-2.49-.012,1]].forEach(function(f){ B.vano(f[0],0,r[0],0,f[1],r[1],r[2]); }); });      // le tre arcate del rinforzo sud
 }},
 /* il parco del palazzo: niente case fra l'acquedotto, il palazzo e l'anfiteatro (zone «libere», tarde: le altre case non si muovono); i viali che uniscono palazzo, aula
    absidata, horti Spei Veteris (il giro di RM.HORTI[6], disegnato da horti()), anfiteatro e circo, e il viale d'ingresso dalla via Labicana dentro porta Maggiore, sotto un
    arco dell'acquedotto di Nerone. Tracciati, larghezze e alberi sono uno schema: nessuna fonte letta dà un viale o un ingresso; Lanciani dà solo la vicinanza dei tre edifici
    nello stesso parco. Gli alberi vanno con quelli degli Horti Spei Veteris (k 6: crescono dopo il 537 come quelli). */
 {id:'hortisessoriani', nome:'Parco del palazzo Sessoriano', etichetta:'Parco Sessoriano', x:253,z:38, ry:0, tardi:true, libere:[[.5,0,[8.5,14]],[-12.5,-7,[4.5,7]]], fa:function(B){
    var X=253, Z=38, Y0=quota(X,Z), VS=[];
    /* giro B bis (6 dicembre 2026): i viali (SESS_VIALI, dopo questo elenco) li disegna una voce a sé, hortisessorianiviali, che dal 537 si copre d'erba e nel 640 sparisce;
       qui servono solo a tenere gli alberi fuori dai viali */
    SESS_VIALI.forEach(function(V){ var pts=V[0], w=V[1]; for(var k=0;k<pts.length-1;k++){ VS.push([pts[k][0],pts[k][1],pts[k+1][0],pts[k+1][1],w]); VIALI_H.push([pts[k][0],pts[k][1],pts[k+1][0],pts[k+1][1],w]); } });
    var E=SESS_VIALI[0][0], V1=SESS_VIALI[1][0], V3=SESS_VIALI[3][0];
    var AQ=(RM.campateAcquedotti||[]).filter(function(c){ return c.x>230&&c.x<275&&c.z>5&&c.z<60; });
    function libero(x,z){ var i, q; if(RM.distStrade(x,z)<1.3 || RM.distLinea(x,z,RM.MURA,true)<1.2) return false;
      if(Math.hypot(x-RM.HORTI[6][0],z-RM.HORTI[6][1])<RM.HORTI[6][2]+.3) return false;      // dentro il giro degli Horti Spei Veteris pianta horti()
      if(RM.sessorioIngombro(x,z,.5)) return false;      // le sale del palazzo e la cisterna
      for(i=0;i<VS.length;i++) if(dSeg(x,z,VS[i])<VS[i][4]/2+.35) return false;
      for(i=0;i<AQ.length;i++) if(Math.hypot(x-AQ[i].x,z-AQ[i].z)<1) return false;
      for(i=0;i<RM.zone.length;i++){ q=RM.zone[i]; if(q.h==null) continue; if(RM.dZona(q,x,z)<q.r+(q.a?q.t||0:0)+.3) return false; }
      return true; }
    function piantaS(x,z,sp,s){ if(libero(x,z)) PIANTE_HORTI.push({k:6,x:x,z:z,sp:sp,s:s||1}); }
    function fila(pts,passo,lato,sp,s){ for(var i=0;i<pts.length-1;i++){ var a=pts[i], b=pts[i+1], L=Math.hypot(b[0]-a[0],b[1]-a[1]), n=Math.max(1,Math.round(L/passo)), nx=-(b[1]-a[1])/L, nz=(b[0]-a[0])/L, j;
      for(j=0;j<n;j++){ var t=(j+.5)/n, x=a[0]+(b[0]-a[0])*t, z=a[1]+(b[1]-a[1])*t; piantaS(x+nx*lato,z+nz*lato,sp,s); piantaS(x-nx*lato,z-nz*lato,sp,s); } } }
    /* alberi (schema, detto in scheda): un doppio filare di cipressi fitto lungo l'ingresso (passo di 12 m), pini lungo i viali del palazzo, tre boschetti di lecci e pini nei prati.
       I cipressi sono gli alberi più leggeri (sotto i 130 triangoli): il filare fitto costa meno di metà di un filare di pini */
    fila(E.slice(2),1.2,.62,0,.95); fila(V3,2.1,.6,1,1); fila(V1,2.2,.6,1,.95);
    var rnd=RM.casuale(5121); [[246.6,40.6,2.0,7],[256.4,33.6,2.0,8],[257.9,25.8,1.4,5]].forEach(function(g){
      for(var i=0;i<g[3];i++){ var a=rnd()*6.283, d=Math.sqrt(rnd())*g[2]; piantaS(g[0]+d*Math.cos(a),g[1]+d*Math.sin(a),rnd()<.45?1:3,.85+rnd()*.4); } });      // pini e lecci a gruppi nei prati
    /* dopo il 537 (lasciato il parco: scelta, come per gli altri horti) nascono da soli fichi e olmi, fitti attorno ai filari e nei prati: b -3 in js/citta.js, dall'anno dato qui; crescono in settant'anni */
    var r2=RM.casuale(5129); for(var j=0;j<70;j++){ var px=239+r2()*21, pz=19+r2()*25, dal=545+r2()*90; if(libero(px,pz)) PIANTE_HORTI.push({k:6,x:px,z:pz,sp:6,s:.8+r2()*.5,dal:dal}); }
 }},
 /* Horti Domitiae (5 dicembre 2026; Platner e Ashby, «Horti»): i giardini di Domizia, moglie di Domiziano, sulla riva destra; «contained within their limits the mausoleum
    of Hadrian», «probably extended eastwards to about the middle of the new Palazzo di Giustizia» (nel modello circa x -122), «called horti Domitiae as late as the time of
    Aurelian». Nel modello: un viale dalla testata di ponte Elio verso nord-est, a fianco del recinto del mausoleo, pochi pini in fila e a gruppi. Il disegno è uno schema (la fonte non descrive il
    giardino); il prato del suolo non c'è (lo shader ha posto per otto horti). In uso fino al 275, poi lasciati (scelta: dopo Aureliano le fonti lette tacciono); gli alberi
    vanno con quelli degli horti di Cesare (k 7). */
 {id:'hortidomitiae', nome:'Horti di Domizia', etichetta:'Horti di Domizia', x:-138,z:-123, ry:0, fa:function(B){
    var VS=[], CASE=(RM.isolati||[]).filter(function(b){ return b.x>-165&&b.x<-110&&b.z>-145&&b.z<-100; });
    /* giro B bis (6 dicembre 2026): i viali (DOM_VIALI, dopo l'elenco) li disegna una voce a sé, hortidomitiaeviali, che dal 275 si copre d'erba e nel 380 sparisce; qui
       servono a tenere gli alberi fuori. Il viale di traverso porta al recinto basso del mausoleo (Platner e Ashby, «Horti»: gli horti «contained within their limits the
       mausoleum of Hadrian»), dove il recinto ha un varco verso il giardino (il varco è uno schema, detto in scheda) */
    DOM_VIALI.forEach(function(V){ var pts=V[0], w=V[1]; for(var k=0;k<pts.length-1;k++){ VS.push([pts[k][0],pts[k][1],pts[k+1][0],pts[k+1][1],w]); VIALI_H.push([pts[k][0],pts[k][1],pts[k+1][0],pts[k+1][1],w]); } });
    function libero(x,z,m){ var i; if(RM.distStrade(x,z)<1.3 || RM.distFiume(x,z)<8) return false;
      for(i=0;i<VS.length;i++) if(dSeg(x,z,VS[i])<VS[i][4]/2+(m||.35)) return false;
      for(i=0;i<CASE.length;i++) if(Math.hypot(x-CASE[i].x,z-CASE[i].z)<Math.max(CASE[i].w,CASE[i].d)/2+1.2) return false;
      for(i=0;i<RM.zone.length;i++){ var q=RM.zone[i]; if(q.h==null) continue; if(RM.dZona(q,x,z)<q.r+(q.a?q.t||0:0)+.4) return false; }
      return true; }
    function piantaD(x,z,sp,s){ if(libero(x,z)) PIANTE_HORTI.push({k:7,x:x,z:z,sp:sp,s:s||1,cresce:275}); }      // k 7: la lista degli horti di Cesare (RM.HORTI ha otto posti), ma crescono dal 275, l'abbandono di questi
    /* alberi (schema, detto in scheda): un doppio filare di cipressi lungo il viale (passo di 26 m: a 12 m la vista d'insieme cresceva di quasi 9.000 triangoli, a 20 m quella del telefono superava il limite del giro), due gruppi di pini e lecci nel prato */
    var V=DOM_VIALI[0][0];
    for(var i=0;i<V.length-1;i++){ var a=V[i], b=V[i+1], L=Math.hypot(b[0]-a[0],b[1]-a[1]), n=Math.max(1,Math.round(L/2.6)), nx=-(b[1]-a[1])/L, nz=(b[0]-a[0])/L;
      for(var j=0;j<n;j++){ var t=(j+.5)/n, x=a[0]+(b[0]-a[0])*t, z=a[1]+(b[1]-a[1])*t; piantaD(x-nx*.55,z-nz*.55,0,.95); piantaD(x+nx*.55,z+nz*.55,0,.95); } }
    var rnd=RM.casuale(5123); [[-143,-128.5,2.2,3],[-131,-131,2.0,3]].forEach(function(g){
      for(var k=0;k<g[3];k++){ var a2=rnd()*6.283, d=Math.sqrt(rnd())*g[2]; piantaD(g[0]+d*Math.cos(a2),g[1]+d*Math.sin(a2),rnd()<.5?1:3,.85+rnd()*.4); } });
    /* lasciati gli horti (275: scelta) nascono da soli fichi e olmi, fra il 280 e il 360, fitti attorno ai filari e nel prato; crescono in settant'anni (b -3 in js/citta.js) */
    var r2=RM.casuale(5131); for(var w=0;w<12;w++){ var px=-152+r2()*24, pz=-131+r2()*17, dal=280+r2()*80; if(libero(px,pz,.1)) PIANTE_HORTI.push({k:7,x:px,z:pz,sp:r2()<.5?5:6,s:.95+r2()*.6,dal:dal}); }      // 12 prove, non 60: sul telefono ogni albero sono 84 triangoli e la vista d'insieme superava il limite del giro (+0,82% contro +0,6%); alberi un po' più grandi
 }},
 /* ---------- giro B bis (6 dicembre 2026): il circo Variano dopo il 271, tagliato dalle mura (il pannello della Soprintendenza: le mura «attraversarono il circo»; en.wikipedia,
    «Circus Varianus»: la parte fuori «became unused»). Dentro restano i carceres e un tratto di cavea: «nel IV secolo gli ambienti del circo furono adibiti a locali di servizio»
    (il pannello), quindi in uso, senza corse, fino al 550 (anno scelto); fuori, pista, spina, curva e pulvinar abbandonati. Il corridoio dal palazzo: la parte fuori dalle mura
    va col circo di fuori. ---------- */
 {id:'varianodentro', nome:'Circo Variano, la parte dentro le mura', etichetta:'Circo Variano', ex:267.1, ez:44.96, x:246.79,z:53.9, ry:0, fa:function(B){
    luogo(B,246.79,53.9,VARIANO.x,VARIANO.z,VARIANO.ry,4,function(B){ circoVariano(B,1); });
 }},
 {id:'varianofuori', nome:'Circo Variano, la parte fuori dalle mura', etichetta:'Circo Variano', ex:292.0, ez:59.0, x:246.79,z:53.9, ry:0, fa:function(B){
    var X=246.79, Z=53.9;
    luogo(B,X,Z,VARIANO.x,VARIANO.z,VARIANO.ry,4,function(B){ circoVariano(B,2); });
    porticusSess(B,X,Z,quota(X,Z),'fuori');      // 10 dicembre 2026 (Sessorio, punto 4): la porticus triumphi fuori dalle mura
 }},
 /* Il corridoio e la cisterna del palazzo Sessoriano (giro B bis; Lanciani, Forma Urbis, tav. 32: dall'angolo sud-est dell'aula parte la linea lunga del corridoio verso il circo;
    le sale attorno all'aula: saleSessorio, dopo questo elenco). Il corridoio qui va fino alle mura; oltre è disegnato col circo.
    La cisterna (Lanciani, tav. 32: «PISCINA», dodici camere in due file accanto alla via moderna; Turismo Roma: «rimane attualmente la grande cisterna di Via Eleniana»;
    en.wikipedia, «Horti Spei Veteris»: «twelve chambers arranged in two parallel rows»): dal 10 dicembre 2026 posto, misure e dieci camere dal FOLD&R 124 e da OpenStreetMap (sotto).
    Le terme di Elena (en.wikipedia: rase da Domenico Fontana) non hanno un posto sicuro nelle fonti lette: non disegnate, una riga in scheda. In uso fino al 550, poi lasciato (scelta). */
 {id:'sessoriopalazzo', nome:'Corridoio e cisterna del palazzo Sessoriano', etichetta:'Cisterna del Sessorio', ex:241.31, ez:23.53, x:253.3,z:47.6, ry:0, fa:function(B){      // le sale attorno all'aula le disegnano l'aula e Santa Croce (saleSessorio): sono attaccate all'aula, e una voce a sé si compenetrava con lei
    var X=253.3, Z=47.6, Y0=RM.hGrezza(X,Z)-.1, MT=P.mattone;
    porticusSess(B,X,Z,Y0,'dentro');      // 10 dicembre 2026 (Sessorio, punto 4): la porticus triumphi col capo circolare, fino alle mura (oltre va col circo); prima un corridoio dall'angolo sud-est dell'aula
    /* la cisterna (10 dicembre 2026, Sessorio punto 2; fascicolo src/testi/dossier/sessorio.md, FOLD&R 124 pp. 12-17 e figg. 16-17): sul resto vero, la relazione 5306590 di
       OpenStreetMap (sei camere riportate coi nodi: 5,9 x 4,0 m, file a 5,2 m, asse a 139 gradi dal nord). Dieci camere (Sangallo) in cinque file di due: le quattro file di
       sud-est restano, la quinta, a nord-ovest, è persa; 27,2 x 17,2 m. Sopra è piana: creste e volte stanno alla stessa quota (47,00-47,15 m, fig. 16). La facciata ovest,
       verso le terme, ha cinque nicchie larghe 3 m, una per fila, alte oltre 6 m, col catino intonacato di rosso (fig. 17: interasse 5,1 m; Sangallo ne disegna sei).
       Il terreno del modello qui è piano (5,78-5,83) e non ha il salto di circa 4,7 m fra la strada a est e la valle a ovest: la cisterna si posa sul lato ovest (facciata alta
       6,9 m, cresta 0,8 m sopra la chiave delle nicchie) e a est sta circa 7 m sopra il viale invece di 1,3 (riserva 867). Le nicchie piccole del lato est (2,10 x 0,65 m) e quelle
       dei lati corti non sono disegnate: posto e altezza non letti */
    var cx=241.31, cz=23.527, ca=-.8499, ux=Math.cos(ca), uz=-Math.sin(ca), vx=-uz, vz=ux, gW=-1e9, gB=1e9, q, t;
    for(q=-1;q<=1;q+=.25){ gW=Math.max(gW,hS(cx+ux*q*1.36+vx*.86,cz+uz*q*1.36+vz*.86)); for(t=-1;t<=1;t+=.5) gB=Math.min(gB,hS(cx+ux*q*1.36+vx*t*.86,cz+uz*q*1.36+vz*t*.86)); }      // gW: il suolo più alto lungo la facciata ovest; gB: il più basso sotto la cisterna
    var yT=gW+.69-Y0, yB=gB-.04-Y0, yN=gW-Y0, CATINO=RM.col(0x6a453b);      // CATINO: la fonte dice solo «intonacato di rosso»; la tinta, un rosso spento, è nostra
    if(CIS_ROTTA) CIS_Q={yN:yN, yT:yT};
    B.dentro(cx-X,0,cz-Z,ca,function(B){
      var hM=yT-yB, hI=yT-.12-yB;      // muri di fuori fino alla cresta; muri di dentro sotto la copertura piana (le volte riempite fino alla cresta, fig. 16)
      if(CIS_ROTTA){ cisternaRotta(B,yB,yN,yT,MT,CATINO); return; }      // dal 600 la rovina (cisternaRotta, dopo l'elenco M)
      B.scatola(2.72,hM,.115,0,yB,-.8025,MT).scatola(2.72,hM,.275,0,yB,.7225,MT).scatola(.12,hM,1.33,-1.3,yB,-.08,MT).scatola(.12,hM,1.33,1.3,yB,-.08,MT);      // i muri di fuori: nord-est 1,15 m, sud-ovest 2,75 m (le nicchie profonde 1,1), testate 1,2 m (misure prese sulle camere di OpenStreetMap)
      B.scatola(2.48,hI,.15,0,yB,-.08,MT);      // il muro lungo fra le due file
      [-.78,-.26,.26,.78].forEach(function(x){ B.scatola(.12,hI,.59,x,yB,-.45,MT).scatola(.12,hI,.59,x,yB,.29,MT); });      // i muri fra le cinque file, ai due lati del muro lungo (non lo attraversano): camere di 5,9 x 4,0 m
      B.scatola(2.48,.12,1.33,0,yT-.12,-.08,MT);      // la copertura piana: quando la rovina la apre, si vedono le camere
      for(var r=-2;r<=2;r++){ B.vano(r*.52,yN,.866,1,0,.3,.61);      // le nicchie della facciata ovest (z locale +: verso sud-ovest), alte 6,1 m dal suolo
        for(var k=0;k<6;k++){ var a0=Math.PI*k/6, a1=Math.PI*(k+1)/6; B.tri([r*.52,yN+.46,.868],[r*.52+.138*Math.cos(a0),yN+.46+.138*Math.sin(a0),.868],[r*.52+.138*Math.cos(a1),yN+.46+.138*Math.sin(a1),.868],CATINO); } }      // il catino rosso
    });
 }},
 /* I viali del parco Sessoriano (giro B bis): voce a sé perché, lasciato il parco, si coprano d'erba (abbandonato dal 537) e spariscano sotto il prato (640: anni scelti, come per gli altri horti) */
 {id:'hortisessorianiviali', x:253,z:38, ry:0, fa:function(B){ vialiSess(B,SESS_VIALI,1,P.sabbia); }},
 /* Dal 640 restano solo sentieri di terra battuta sui viali che portano a Santa Croce, all'aula e ai resti del circo (chi andava in chiesa passava di lì; il tracciato
    è quello dei viali: schema, detto in scheda) */
 {id:'hortisessorianisentieri', x:253,z:38, ry:0, fa:function(B){ vialiSess(B,SESS_VIALI,.42,P.terra); }},
 /* L'arena del Ludus Magnus lasciata (6 dicembre 2026, giro B bis; riserva 664): en.wikipedia, «Ludus Magnus»: abbandonato nel VI secolo e poi piccolo cimitero (il cimitero non
    è disegnato: posto e numero non li dà nessuna fonte letta). Dal 450 (anno scelto) la sabbia sparisce sotto terra battuta e chiazze d'erba, 15 cm sopra la sabbia; forma
    delle chiazze: schema */
 {id:'ludusmagnusterra', x:79.6,z:27.8, ry:-.296, come:'ludusmagnus', fa:function(B){ B.dentro(.233,0,.765,0,function(B){
    var TERRA=P.terra, fondo=RM.ellisse(2.99,1.91,32), i, k, rnd=RM.casuale(450), fatte=[];      // P.terra è del tipo 2 dello shader: niente conci né crepe (con un colore qualunque la terra prendeva le lastre)
    for(i=0;i<32;i++){ var j=(i+1)%32; B.tri([0,.025,0],[fondo[j][0],.025,fondo[j][1]],[fondo[i][0],.025,fondo[i][1]],TERRA); }
    var cp=[], cc=[], PR=P.prato, OR=new THREE.Color().copy(P.prato).lerp(TERRA,.93);      // giro 4c (7 dicembre 2026): la chiazza sfuma nella terra (prima un poligono verde dall'orlo netto): dentro prato, sull'orlo quasi il colore della terra battuta
    function tc(p0,p1,p2,c0,c1,c2){ cp.push(p0[0],p0[1],p0[2],p1[0],p1[1],p1[2],p2[0],p2[1],p2[2]); cc.push(c0.r,c0.g,c0.b,c1.r,c1.g,c1.b,c2.r,c2.g,c2.b); }
    for(k=0;k<44;k++){ var bordo=k<24, a0=rnd()*6.283, cx, cz, rx, rz;      // le chiazze d'erba, dentro l'ellisse dell'arena: più fitte lungo il muro, dove l'erba attacca prima (schema), e qualcuna nel mezzo
      if(bordo){ var f0=.7+rnd()*.14; cx=Math.cos(a0)*2.99*f0; cz=Math.sin(a0)*1.91*f0; rx=.14+rnd()*.24; rz=.1+rnd()*.16; }
      else { cx=(rnd()-.5)*4.2; cz=(rnd()-.5)*2.6; rx=.1+rnd()*.3; rz=.08+rnd()*.2; }
      var ex=(Math.abs(cx)+rx)/2.9, ez=(Math.abs(cz)+rz)/1.85; if(ex*ex+ez*ez>1) continue;
      if(fatte.some(function(f){ return Math.hypot((cx-f[0])/(rx+f[2]+.02),(cz-f[1])/(rz+f[3]+.02))<1; })) continue; fatte.push([cx,cz,rx,rz]);      // le chiazze non si sovrappongono (facce alla stessa quota: collaudo)
      var e=[], ph=rnd()*6.283, ph2=rnd()*6.283; for(i=0;i<14;i++){ var t=i/14*6.283, rr=.86+.09*Math.sin(2*t+ph)+.05*Math.sin(5*t+ph2); e.push([Math.cos(t)*rx*rr,Math.sin(t)*rz*rr]); }      // orlo frastagliato: prima erano ellissi a dieci lati, da vicino poligoni lisci
      var m=.5+.12*rnd(); for(i=0;i<14;i++){ var j2=(i+1)%14, A=[cx+e[i][0]*m,.032,cz+e[i][1]*m], Bj=[cx+e[j2][0]*m,.032,cz+e[j2][1]*m], Ai=[cx+e[i][0],.029,cz+e[i][1]], Bo=[cx+e[j2][0],.029,cz+e[j2][1]];      // il cuore pieno a metà raggio, poi l'anello che sfuma e scende a 4 cm dalla terra (con l'orlo a 7 cm i contorni disegnavano una riga a puntini; sotto i 3 cm il collaudo conta due facce alla stessa quota)
        tc([cx,.032,cz],Bj,A,PR,PR,PR); tc(A,Bj,Bo,PR,PR,OR); tc(A,Bo,Ai,PR,OR,OR); } }
    var g=new THREE.BufferGeometry(); g.setAttribute('position',new THREE.Float32BufferAttribute(cp,3)); g.setAttribute('color',new THREE.Float32BufferAttribute(cc,3));
    var nn=new Float32Array(cp.length); for(i=1;i<nn.length;i+=3) nn[i]=1; g.setAttribute('normal',new THREE.BufferAttribute(nn,3)); B.geo(g,P.prato); }); }},      // un solo pezzo coi colori per vertice, tipo prato
 /* I viali degli horti di Domizia (giro B bis): voce a sé perché, lasciati gli horti nel 275, si coprano d'erba e nel 380 spariscano (anni scelti) */
 {id:'hortidomitiaeviali', x:-138,z:-123, ry:0, fa:function(B){ vialiSess(B,DOM_VIALI,1,P.sabbia,-138,-123,true); }},
 {id:'casalivia', nome:'Casa di Livia', etichetta:'Casa di Livia', x:LIVIA.x,z:LIVIA.z, ry:LIVIA.ry, come:'palatino', tardi:true, zone:[], libere:[[.14,0,[1.45,2.2]]], fa:function(B){ casaLivia(B); }},      // Palatino quater (dicembre 2026): in fondo all'elenco (il turno dei fondi doppi va per ordine di M); casaLivia, più sopra
 /* Palatino quater B (dicembre 2026): la terrazza della Vigna Barberini col tempio (fascicolo src/testi/dossier/palatino.md, sezioni 16 e 24.1). Villedieu, CRAI 1995 (letto per
    intero dalla sessione principale): «une grande terrasse rectangulaire mesurant 150 m sur 110»; sul lato nord le sostruzioni di Adriano, alte circa 20 m verso il Colosseo,
    parallele al tempio di Venere e Roma; nel complesso tardo (190-240) a ovest un ingresso monumentale in un rientro della facciata «précédée par des escaliers», portici sui lati
    nord e sud (e, nella seconda campagna, a ovest), a sud un muro verso la Domus Augustana, a est uno stilobate «qui ne reçut jamais d'élévation», aree lastricate davanti al tempio,
    un viale verso l'Augustana, un giardino di «trois plates-bandes séparées par deux allées». La pianta (fig. 8 B, barra di 20 m) riportata sulla scena con due punti di
    OpenStreetMap: la fila di stanze del lato nord (way 136245214, 93,8 m, a 24 gradi) e il crepidoma del tempio (way 131635549, 37,8 x 28,3 m); i due danno l'angolo nord-ovest a
    3,2 m l'uno dall'altro (qui la media); il lato ovest cade 5-9 m a est dei muri di sostegno moderni della Vigna. Unità di 10 m; x verso est-sud-est (lungo l'asse del tempio),
    z verso sud-sud-ovest. Il piano sta alla quota del piano del colle del modello (7,36): sul lato nord le sostruzioni sono alte 35-55 m perché il modello ha il rilievo accentuato
    1,8 volte. Sono schema: altezze dei portici e del tempio, numero delle colonne (8 x 10, «periptero» del fascicolo), la porta a tre fornici (sulla moneta di Severo Alessandro,
    Chausson 1995), file e misura delle aperture delle sostruzioni, tinte del giardino. In fondo all'elenco M (il turno dei fondi doppi va per ordine di M). */
 {id:'vignabarberini', nome:'Terrazza e tempio della Vigna Barberini', etichetta:'Vigna Barberini', x:28.63,z:31.77, ry:-.419, come:'palatino', tardi:true, zone:[], libere:[[0,0,[5.45,7.7]],[-5.3,.24,[1.4,1.0]]], fermo:[[0,0,5.41,7.65,0,.2]], fa:function(B){
    var X=28.63, Z=31.77, c=Math.cos(-.419), s=Math.sin(-.419), Yb=RM.hGrezza(13,47)-.1, Ty=.26, i, j, k, PICC=!!RM.piccolo, yb=1e9;
    function hs(lx,lz){ return RM.hSuolo(X+lx*c+lz*s,Z-lx*s+lz*c)-Yb; }
    for(i=0;i<=14;i++) for(j=0;j<=20;j++) yb=Math.min(yb,hs(-5.41+10.82*i/14,-7.65+15.3*j/20));
    yb-=.1;
    /* la terrazza: il corpo pieno, più due ali a ovest ai lati del rientro dell'ingresso (z da -1,76 a 2,24) */
    function corpo(x0,x1,z0,z1){ var m=1e9; for(var a=0;a<=6;a++) for(var b=0;b<=6;b++) m=Math.min(m,hs(x0+(x1-x0)*a/6,z0+(z1-z0)*b/6)); m-=.1; B.scatola(x1-x0,Ty-m,z1-z0,(x0+x1)/2,m,(z0+z1)/2,P.mattone); }      // a fasce, ognuna fino al suo suolo più basso: il piede non scende 50 m sotto terra dal lato del colle
    [-7.65,-3.8,0,3.8,7.65].forEach(function(z,k,A){ if(k<4) corpo(-4.0,5.41,z,A[k+1]); });
    corpo(-5.41,-4.0,-7.65,-1.76); corpo(-5.41,-4.0,2.24,7.65);
    /* le aperture delle sostruzioni: al piede una fila di archi alti (botteghe e passaggi), sopra file di finestre ad arco ogni 11 m, fino a 3 m sotto il piano */
    function fila(x0,z0,x1,z1,ux,uz,n){ for(var q=0;q<n;q++){ var t=(q+.5)/n, x=x0+(x1-x0)*t, z=z0+(z1-z0)*t, g=hs(x,z);
        if(g<Ty-1.0) B.vano(x,g+.01,z,ux,uz,.5,.85);
        for(var y=g+1.35;y+.75<Ty-.3;y+=1.6) B.vano(x,y,z,ux,uz,.5,.75); } }      // archi ciechi alti, a ordini, come le sostruzioni del colle (non file di finestre: sembrava un caseggiato)
    fila(5.3,-7.67,-5.3,-7.67,-1,0,PICC?6:11);      // archi ogni 9,6 m sul PC (prima 7,6: il collaudo del 7 dicembre dava il 235 sopra il limite di peso); sui telefoni ogni 17 m (banco del 7 dicembre)
    fila(5.43,-7.5,5.43,7.5,0,-1,PICC?8:15);
    fila(-5.3,7.67,5.3,7.67,1,0,PICC?6:11);
    fila(-5.43,-7.5,-5.43,-1.9,0,1,PICC?3:5); fila(-5.43,2.38,-5.43,7.5,0,1,PICC?3:5);
    /* sul piano: l'erba del giardino (con la grana del prato), i portici nord e sud con le stanze dietro, il portico ovest sulle due ali, lo stilobate a est */
    var lt=B.lt, nc=PICC?8:15; B.lt=3; B.scatola(9.0,.02,11.05,.5,Ty,.025,PRATO_TIB); B.lt=lt;      // l'erba fino ai pavimenti dei portici, non sotto (il collaudo conta due piani a meno di 3 cm); 7 dicembre: 15 colonne per lato sul PC (prima 19), per il limite di peso del collaudo
    [-1,1].forEach(function(q){ var zr=q*7.05, zc=q*5.6, zp=q*6.02;      // il pavimento del portico fino al muro delle stanze, non sotto (due fondi alla stessa quota)
      B.scatola(10.7,.70,1.2,0,Ty,zr,P.mattone).falde(10.84,.18,1.2,0,Ty+.72,zr,P.coppi,0,P.intonaco);                         // le stanze dietro il portico (il muro 20 cm sotto la gronda: il tetto non tocca il piano del muro)
      B.scatola(10.0,.04,.84,0,Ty,zp,P.travertino).colonne(-4.85,zc,4.85,zc,nc,.6,.05,Ty+.04,P.marmo).scatola(9.86,.03,.12,0,Ty+.64,zc,P.marmo);      // pavimento, colonne, architrave
      B.falde(10.0,.14,.88,0,Ty+.71,q*6.0,P.coppi,0,P.intonaco); });                                                            // il tetto del portico, fino al muro delle stanze (non sopra il loro tetto piano: stessa quota)
    [[-3.725,3.65],[3.965,3.17]].forEach(function(q){ var zc=q[0], L=q[1];      // le ali ovest fra i portici nord e sud e il rientro dell'ingresso
      B.scatola(.62,.54,L,-5.08,Ty,zc,P.mattone).falde(L+.12,.14,.76,-5.08,Ty+.58,zc,P.coppi,Math.PI/2,P.intonaco);
      B.scatola(.62,.075,L,-4.45,Ty,zc,P.travertino).colonne(-4.18,zc-L/2+.2,-4.18,zc+L/2-.2,PICC?3:7,.5,.045,Ty+.075,P.marmo).falde(L,.12,.7,-4.45,Ty+.58,zc,P.coppi,Math.PI/2,P.intonaco); });
    B.scatola(.3,.05,12.6,5.15,Ty,-.1,P.travertino);                                                                              // lo stilobate a est, mai alzato
    /* la porta a tre fornici in cima alla scala, e la scala dal clivo Palatino nel rientro della facciata */
    B.scatola(.55,1.05,2.5,-3.62,Ty,.24,P.marmo).scatola(.62,.16,2.58,-3.62,Ty+1.05,.24,P.marmo);
    [[-3.905,0,1],[-3.335,0,-1]].forEach(function(f){ [[-.82,.46,.62],[0,.66,.86],[.82,.46,.62]].forEach(function(a){ B.vano(f[0],Ty,.24+a[0]*f[2],0,f[2],a[1],a[2]); }); });
    scalaSuolo(B,[[-6.5,.24],[-4.0,.24]],.45,hs,{fino:Ty});      // larga 9 m e alta sopra il pendio dal lato a monte: qui il terreno del modello scende di traverso di circa 9 m ogni 10 (riserva)
    /* il basamento del tempio e il tempio, rivolto a ovest; il viale verso l'Augustana; le tre aiuole */
    B.scatola(7.3,.09,4.7,.59,Ty,.12,P.travertino);
    B.dentro(0,Ty+.09,0,0,function(B){ B.tempio(2.83,3.78,1.45,1.7,-.15,-Math.PI/2,{fronte:8,lati:PICC?7:10,podio:.35}); });
    B.scatola(1.18,.055,3.2,-.94,Ty,3.95,P.travertino);      // dentro l'erba, fino al pavimento del portico sud (due fondi alla stessa quota si contano solo se non uno dentro l'altro); 3,5 cm sopra l'erba
    B.lt=3; [3.285,3.935,4.585].forEach(function(z){ var y=Ty+.055; B.quad([-3.4,y,z+.225],[-1.6,y,z+.225],[-1.6,y,z-.225],[-3.4,y,z-.225],PRATO_LASCIATO); }); B.lt=lt;      // solo il piano delle aiuole, 3,5 cm sopra l'erba (una scatola dava due fondi alla stessa quota)
    /* Palatino sexies (7 dicembre 2026): nelle aiuole file di arbusti, come nella ricostruzione del giardino del tempio di Gassend e Veltri (fig. 4, guardata): file alterne di
       arbusti a cono e di cespugli tondi, alti poco più di un metro. Specie, numero e passo: schema. Solo fino al 390 (dopo la terrazza è spogliata: VIGNA_ARBUSTI), solo sul PC. */
    if(VIGNA_ARBUSTI&&!PICC) [3.285,3.935,4.585].forEach(function(z){ var y=Ty+.055; for(var xa=-3.33;xa<-1.62;xa+=.12){ B.cilindro(.022,.13,xa,y,z-.13,P.chioma,0,6).cilindro(.03,.055,xa+.06,y,z,P.chioma,.018,6).cilindro(.022,.13,xa,y,z+.13,P.chioma,0,6); } });
 }},
 /* Le due case contro le mura presso il Sessorio (10 dicembre 2026, Sessorio, punto 7; fascicolo src/testi/dossier/sessorio.md, tabella unica, righe «Domus contro le mura»; FOLD&R 125,
    pp. 28-31 e fig. 45, guardata). Due case nate insieme all'inizio del IV secolo, appoggiate alla faccia interna delle mura Aureliane, che lì hanno dietro la cortina le pile
    dell'acquedotto Claudio: la casa dei Ritratti (22 m a ovest, col cortile s nell'angolo nord-ovest contro le mura, circa 8,8 x 4,8 m) e la casa della Fontana (16 m a est, col
    cortile e e la fontana a mezzaluna sul suo lato est, a 27,5-33,3 m dal capo ovest e 4,3-7,5 m dalle mura); fronte 38 m, profonde 14,7; due piani (i travicelli del primo solaio
    a 2,80 m sulle mura); opera vittata (qui il colore del mattone: le fasce di tufelli non sono disegnate). Rasate di proposito prima dei lavori di Onorio alle mura: dal 402 non ci
    sono più. Posto: nel riferimento delle mura del tratto 78-79 (u lungo le mura verso est-sud-est, v verso l'interno, origine (266,914; 30,663), unità di 10 m) le case vanno da
    u -1,9 a 1,9 e da v 0,187 (4 cm dalla faccia interna della cortina, a 0,183) a 1,657; il centro (266,41; 31,44) sta a 1,6 m dal punto delle piante (266,5; 31,3). Le pile
    della Claudia (centri a u -1,56, -0,584, 0,392, 1,369; lunghe 4,02 m, da v 0,191 a 0,551) stanno DENTRO il lato nord-est delle case: il corpo comincia 4 cm davanti a loro
    (v 0,556) e fra pila e pila, fino alla cortina, ci sono stanze basse alte quanto il corpo, a 4 cm dalle facce delle pile (Colli: una stanzetta ha per pareti le mura e un
    pilone); la pila di u -1,56 sta nel cortile s. Schema (detto in scheda): tetti a una falda, più alti verso le mura; porte, finestre, cortili come vani scoperti senza
    pavimento disegnato; la fontana è un bacino basso. Sul telefono niente finestre né porte */
 {id:'domussessorio', nome:'Case dei Ritratti e della Fontana, contro le mura', etichetta:'Domus del Sessorio', x:266.412, z:31.436, ry:-.57681, fa:function(B){
    var X=266.412, Z=31.436, c=Math.cos(-.57681), s=Math.sin(-.57681), Y0=RM.hGrezza(X,Z)-.1, VC=.922, PICC=!!RM.piccolo, MT=P.mattone, PASSO=PICC?.5:.25;      // Y0: la quota della voce (o.quota-.05 nel ciclo in fondo al file); x locale = u, z locale = v - VC
    function g(u,v){ var lz=v-VC; return RM.hSuolo(X+u*c+lz*s,Z-u*s+lz*c)-Y0; }      // il suolo sotto il punto (u, v), in quota locale
    var E=6.50-Y0, T=.22, VF=1.657, dE=0;      // gronda a quota 6,50 (da 4,9 a 5,6 m sul suolo, che scende verso est); la falda sale di 2,2 m verso le mura; dE: la casa della Fontana sta 40 cm più bassa, perché si leggano due case (schema)
    function yR(v){ return E+dE+T*(VF-v)/1.47; }
    function p3(u,y,v){ return [u,y,v-VC]; }
    function muro(u0,v0,u1,v1){ var L=Math.hypot(u1-u0,v1-v0), n=Math.max(1,Math.ceil(L/PASSO)), k;      // una parete dal suolo (piede 2,5 cm sotto, a tratti) fino alla falda; faccia a destra del verso (u0,v0) -> (u1,v1)
      for(k=0;k<n;k++){ var ua=u0+(u1-u0)*k/n, va=v0+(v1-v0)*k/n, ub=u0+(u1-u0)*(k+1)/n, vb=v0+(v1-v0)*(k+1)/n;
        B.quad(p3(ua,g(ua,va)-.0025,va),p3(ub,g(ub,vb)-.0025,vb),p3(ub,yR(vb),vb),p3(ua,yR(va),va),MT); } }
    function corpo(u0,u1,v0,v1,gronda){ muro(u0,v1,u1,v1); muro(u1,v1,u1,v0); muro(u1,v0,u0,v0); muro(u0,v0,u0,v1);      // un corpo: quattro pareti e la falda (gronda: sporge 30 cm sul lato sud, verso l'interno)
      var w=gronda?.03:0; B.quad(p3(u0,yR(v1+w),v1+w),p3(u1,yR(v1+w),v1+w),p3(u1,yR(v0),v0),p3(u0,yR(v0),v0),P.coppi); }
    /* i corpi davanti alle pile (da v 0,556) e i due cortili scoperti; Ritratti da u -1,9 a 0,3, Fontana da 0,3 a 1,9 */
    corpo(-1.9,-1.02,.667,VF,1);      // Ritratti, a sud del cortile s
    corpo(-1.02,.3,.556,VF,1);
    corpo(-1.02,-.789,.187,.556,0); corpo(-.379,.187,.187,.556,0);      // le stanze dei Ritratti fra le pile (sotto)
    dE=-.04;
    corpo(.3,.85,.556,VF,1);      // Fontana, a ovest del cortile e
    corpo(.85,1.43,.556,.617,0);      // il muro fra il cortile e e le pile
    corpo(.85,1.43,.937,VF,1);
    corpo(1.43,1.9,.556,VF,1);
    /* le stanze fra pila e pila, dalla cortina (4 cm) al corpo; a 4 cm dalle facce delle pile */
    corpo(.597,1.164,.187,.556,0); corpo(1.574,1.9,.187,.556,0);      // quelle della Fontana
    dE=0;
    /* il cortile s: chiuso a ovest da un muro alto 3 m e spesso 50 cm (schema) */
    var gs=Math.min(g(-1.9,.187),g(-1.9,.667),g(-1.85,.427))-.0025; B.scatola(.05,.3+g(-1.9,.427)-gs,.48,-1.875,gs,.427-VC,MT);
    /* la fontana a mezzaluna nel cortile e, contro il suo lato est: bacino basso (50 cm), raggio 1 m, schema */
    var uF=1.426, vF=.777, rF=.1, yF=Math.min(g(uF,vF),g(uF-rF,vF),g(uF,vF-rF),g(uF,vF+rF))-.0025, k;
    for(k=6;k>0;k--){ var a0=Math.PI*(.5+k/6), a1=Math.PI*(.5+(k-1)/6), q0=[uF+rF*Math.cos(a0),vF+rF*Math.sin(a0)], q1=[uF+rF*Math.cos(a1),vF+rF*Math.sin(a1)];
      B.quad(p3(q0[0],yF,q0[1]),p3(q1[0],yF,q1[1]),p3(q1[0],yF+.05+(g(uF,vF)-yF),q1[1]),p3(q0[0],yF+.05+(g(uF,vF)-yF),q0[1]),MT);
      B.tri(p3(uF,g(uF,vF)+.045,vF),p3(q0[0],g(uF,vF)+.045,q0[1]),p3(q1[0],g(uF,vF)+.045,q1[1]),P.acqua); }
    if(PICC) return;
    /* porte e finestre sulla fronte sud (verso l'interno della città): posti e misure schema */
    function vF2(u,y,w,h,q){ B.vano(u,y,VF-VC+.005,1,0,w,h,q); }
    [-.4,1.1].forEach(function(u){ vF2(u,g(u,VF),.13,.24); });      // una porta per casa
    [-1.6,-1.2,-.75,-.1,.15,.55,1.0,1.35,1.7].forEach(function(u){ vF2(u,g(u,VF)+.31,.08,.1,true); });      // le finestre del piano di sopra
 }}
];
/* L'aula del concilio di Leone III (giro «Basiliche ter», 7 dicembre 2026) NON è nel modello: la «Aula Concilii» della ICHNOGRAPHIA di Rasponi (1656, n432), riportata sulla scena
   (scarto 6-14 m), cade attraverso la via 13 (via del Laterano, il cardine dei Castra Nova), che in src/roma/genera.mjs non ha un anno di fine: una sala sopra la via peggiorava il
   collaudo (strade.dentroMonumenti). Misure dalla tavola: circa 48 x 18,6 m, abside a sud, centro a (166,7; 66,3), asse nord-sud. Si mette quando la via avrà un anno di fine. */
/* i viali degli horti di Domizia: [punti, larghezza, quota sopra il suolo]. Il viale dalla testata di ponte Elio, dove comincia la via 7, lungo la riva e poi a nord-est; il viale di
   traverso dal primo al recinto del mausoleo, al varco sul lato est (adriano). Tracciati: schema */
var DOM_VIALI=[[[[-155.0,-112.5],[-150.6,-112.7],[-144,-117.4],[-137,-121.4],[-130.6,-124.3]],.36,.03], [[[-148.29,-114.35],[-151.3,-116.2]],.28,.034]];      // 30 cm sopra il suolo (a 20 il prato del suolo, fra un punto e l'altro del viale, arrivava a meno di 3 cm: collaudo)
function vialiSess(B,lista,kw,col,X,Z,fiume){ X=X==null?253:X; Z=Z==null?38:Z; var Y0=quota(X,Z);      // X, Z: il centro della voce (il parco del Sessorio, o gli horti di Domizia con fiume: lì i tratti a meno di 70 m dal Tevere si saltano)
    lista.forEach(function(V){ var pts=V[0], dy=V[2];
      for(var k=0;k<pts.length-1;k++){ var a=pts[k], b=pts[k+1], L=Math.hypot(b[0]-a[0],b[1]-a[1]), n=Math.max(1,Math.ceil(L/.8)), j;
        for(j=0;j<n;j++){ var w=V[1]*kw*(kw<1?.85+.3*Math.abs(Math.sin(k*3.1+j*1.7)):1), x0=a[0]+(b[0]-a[0])*j/n, z0=a[1]+(b[1]-a[1])*j/n, x1=a[0]+(b[0]-a[0])*(j+1)/n, z1=a[1]+(b[1]-a[1])*(j+1)/n, nx=-(z1-z0)/(L/n)*w/2, nz=(x1-x0)/(L/n)*w/2, xm=(x0+x1)/2, zm=(z0+z1)/2;
          if(RM.distStrade(xm,zm)<.45 || RM.distLinea(xm,zm,RM.MURA,true)<.6 || (fiume && RM.distFiume(xm,zm)<7)) continue;
          var v=function(x,z){ return [x-X,hS(x,z)+dy-Y0,z-Z]; };
          B.quad(v(x0+nx,z0+nz),v(x1+nx,z1+nz),v(x1-nx,z1-nz),v(x0-nx,z0-nz),col); } } }); }      // la faccia guarda in su; i sentieri hanno la larghezza che cambia un poco
var SESS_AR=-.421;      // l'asse dell'aula del Sessorio (verso est-nord-est), come ry: x lungo l'aula, z verso sud
var AULA_L=3.918, AULA_W=2.476, AULA_H=2.215;      // 10 dicembre 2026 (Sessorio, punto 5): l'aula di Santa Croce di fuori, Krautheimer (39,18 x 24,76 m, alta 22,15); prima 3,65 x 2,2 x 2,2
/* i viali del parco Sessoriano: [punti, larghezza, quota sopra il suolo]; E l'ingresso dalla Labicana al palazzo, V1 e V2 verso l'aula, V3 verso il circo, V4 di traverso (schema, detto in scheda) */
var SESS_VIALI=[
  [[[241.25,12.4],[241.4,16.75],[241.9,19.6],[245.0,28.0],[248.7,36.5],[250.6,42.6],[251.5,44.95]],.38,.02],
  [[[248.70,44.905],[246.9,46.2],[245.3,47.0],[244.12,47.0]],.38,.022],      // 10 dicembre 2026 (Sessorio, punto 4): partiva da (248,55; 45,52), la porta ovest della sala, che con la sala accorciata sta 5,8 m più a nord-nord-est
  [[[246.9,46.2],[247.90,46.115]],.3,.024],      // 9 dicembre 2026 (punto 1): andava alla porta nord del Castrense (248,16; 48,52); punto 4: lì ora c'è il capo circolare della porticus, il viale arriva alla sua porta a nord-ovest (247,94; 46,15)
  [[[251.5,44.95],[254.5,44.3],[258.0,43.2],[261.65,42.03]],.34,.026],
  [[[252.57,37.43],[251.6,38.2],[250.3,41.0]],.3,.028],      // 10 dicembre 2026 (Sessorio, punto 3): partiva da (253,12; 38,97), davanti al portico di prima; l'aula girata e allungata ha la porta a (252,66; 37,48) e il vecchio tracciato le correva a 50 cm dal fianco sud
  [[[254.5,44.3],[253.82,46.44]],.3,.03]];      // 10 dicembre 2026 (Sessorio, punto 5): dal viale V4 all'arco di mezzo del lato NNE dell'aula, la sua porta fino al 330 (Krautheimer: «probabilmente»; tracciato schema); dopo il 330 l'arco è chiuso da porte
/* Le sale del palazzo attorno all'aula (giro B bis; Lanciani, Forma Urbis, tav. 32, pubblico dominio su Wikimedia Commons, riportata sulla scena con l'aula e la fila dei carceres:
   scarto di 10-20 m). Sulla tavola l'aula («Hierusalem, aula Sessoriani palatii») ha a ovest, fra gli stessi due muri lunghi, un vestibolo con una fila di colonne e una sala
   più grande; a nord-est una stanza lunga. Qui: la sala ovest, il vestibolo col portichetto sulla porta nord (dove arriva il viale dalla via Labicana: porta e portichetto sono
   SCHEMA, la tavola non dice da dove si entrava), la stanza a nord-est. Altezze, tetti, finestre: schema. Le stanze attorno all'abside a est, che sulla tavola stanno attorno
   all'abside costantiniana, non sono disegnate. Le disegnano l'aula (fino al 330) e Santa Croce (dopo), nel riferimento u, v dell'aula; Y0: la quota del gruppo. */
function saleSessorio(B,Y0){
  var MT=P.mattone;
  function dy(u,v){ var p=sessW(u,v); return hS(p[0],p[1])-Y0; }
  function corpo(u0,u1,v0,v1,H,tetto){ var lo=1e9, hi=-1e9; [[u0,v0],[u1,v0],[u0,v1],[u1,v1],[(u0+u1)/2,(v0+v1)/2]].forEach(function(q){ var d=dy(q[0],q[1]); lo=Math.min(lo,d); hi=Math.max(hi,d); });
    var L=u1-u0, W=v1-v0, cu=(u0+u1)/2, cv=(v0+v1)/2, y=hi, ya=lo-.02;
    B.scatola(L,y+H-ya,W,cu,ya,cv,MT).scatola(L+.06,.05,W+.06,cu,y+H-.05,cv,P.travertino).falde(L+.04,tetto,W+.12,cu,y+H,cv,P.coppi,0,MT);
    return y; }
  var y=corpo(-5.219,-3.519,-1.1,-.15,1.7,.36);      // la sala ovest (10 dicembre 2026, Sessorio, punto 5: sala ovest e vestibolo 1,19 m più a ovest, a filo dell'aula lunga 39,18 m; misure uguali). Punto 4: sala ovest e vestibolo si fermano prima del capo circolare della porticus (scavato, FOLD&R 124), che prendeva 11 m della sala: verso SSO fino a v -0,15 e -0,05 invece di 1,1 (S), 54 e 60 cm dal capo
  B.aperture(-5.119,-.15,-3.619,-.15,2,y+.85,.55,.32).aperture(-3.619,-1.1,-5.119,-1.1,2,y+.85,.55,.32).vano(-5.249,y,-.58,0,1,.45,.8);
  y=corpo(-3.519,-1.959,-1.1,-.05,1.25,.3);      // il vestibolo
  B.vano(-2.739,y,-1.13,1,0,.45,.75);
  var yp=Math.max(dy(-3.319,-1.45),dy(-2.169,-1.45),y);      // il portichetto sulla porta nord (schema)
  B.scatola(1.36,.05,.42,-2.739,yp-.05,-1.32,P.travertino).colonne(-3.319,-1.45,-2.169,-1.45,4,.78,.045,yp,P.marmo).scatola(1.36,.06,.46,-2.739,yp+.78,-1.32,P.marmo);
  y=corpo(1.1,3.8,-2.38,-1.46,1.1,.24);      // la stanza lunga a nord-est
  B.aperture(1.3,-2.38,3.6,-2.38,3,y+.5,.4,.25);
}
/* L'aula del palazzo (sessorioaula, fino al 330) e Santa Croce (croce, dopo): i fianchi e i lati corti (10 dicembre 2026, Sessorio, punto 5; fascicolo
   src/testi/dossier/sessorio.md, tabella unica, righe «Aula di Santa Croce»). Misure di FUORI di Krautheimer (Corpus I, pp. 173-175, tav. XXV, guardata): 39,18 x 24,76 m, muri
   di 1,48 m, alta 22,15 m dal piano antico al tetto; Colli 1996 dà quelle di dentro, 36,46 x 21,80 (prima il modello usava queste come misure di fuori). Coordinate della voce:
   x lungo l'aula (facciata a +x, abside a -x), +z il lato lungo NNE, -z il lato SSO. Lati lunghi: cinque archi a segmento su pilastri larghi 2,65 m, alti 9,88 m in chiave,
   quello di mezzo largo 5,95 e gli altri 4,40 m (la freccia dell'arco, 1,5 m, è presa dal disegno della tav. XXV: S); ghiera di mattoni. Lato NNE: cornice di mattoni con mensole
   di marmo, cinque finestre di 5,10 x 3,55 m (quella di mezzo 4,11) con piattabanda e arco di scarico, e sopra ancora 5,50 m di muro: davanzale a 11,55 m (22,15 - 5,50 - 5,10;
   conto S). Lato SSO: finestre più basse (3,10 m) e più in alto (lì si appoggiava un altro corpo): davanzale a 16,2 m (S). Lati corti: cinque finestre larghe 2,65 m a 1,45 m
   l'una dall'altra (all'altezza di quelle del lato NNE: S) e in basso cinque aperture strette, larghe circa 2 m con la piattabanda a 5,30 m, che erano finestre; nessuna porta.
   chiesa (dal 330): gli archi CHIUSI DA PORTE, non murati (decisione 5 del fascicolo: Colli, dalla ricostruzione di Matthiae; per Platner Costantino li murò): porte di legno
   fino all'imposta e la lunetta scura sopra (forma S); la porta della chiesa è nella facciata (la disegna la voce croce); a est l'abside copre le aperture di mezzo.
   Prima del 330: gli archi aperti; la porta dell'aula è quello di mezzo del lato NNE, sul cortile (Krautheimer: «probabilmente»). Fino al 10 dicembre 2026: 36,5 x 22 m, archi
   e finestre uguali e tondi, porta nel lato corto ovest (schema). */
function aulaSess(B,chiesa){
  var L=AULA_L, W=AULA_W, MT=P.mattone, AC=[[-1.4875,.44],[-.7825,.44],[0,.595],[.7825,.44],[1.4875,.44]], yc=.988, f=.15, N=6, k, j;
  [1,-1].forEach(function(q){ var zw=q*W/2, o0=q*.006, o1=q*.016;
    AC.forEach(function(A){ var cx=A[0], a=A[1]/2, R=(a*a+f*f)/(2*f), yi=yc-f, f0=Math.acos(a/R), g=.075;      // l'arco a segmento: corda 2a, freccia f, chiave a yc
      function p(s,y,o){ return [cx+s,y,zw+o]; }
      function pa(t,r,o){ var fi=f0+(Math.PI-2*f0)*t; return p(r*Math.cos(fi),yc-R+r*Math.sin(fi),o); }
      B.quad(p(-a,.02,o0),p(a,.02,o0),p(a,yi,o0),p(-a,yi,o0),chiesa?P.tronco:P.ombra);      // il vano fino all'imposta: aperto o chiuso dalle porte di legno
      if(chiesa) B.quad(p(-.005,.02,o1),p(.005,.02,o1),p(.005,yi,o1),p(-.005,yi,o1),P.ombra);      // la commessura fra i due battenti
      for(k=0;k<N;k++){ B.tri(p(0,yi,o0),pa(k/N,R,o0),pa((k+1)/N,R,o0),P.ombra);      // la lunetta sotto l'arco
        B.quad(pa(k/N,R,o1),pa(k/N,R+g,o1),pa((k+1)/N,R+g,o1),pa((k+1)/N,R,o1),MURATO_G); } });      // la ghiera
    var yw=q>0?1.155:1.62, hw=q>0?.51:.31;      // le finestre: grandi sul lato NNE, più basse e più alte sul lato SSO
    AC.forEach(function(A){ var w=A[1]>.5?.411:.355; B.vano(A[0],yw,zw+q*.008,-q,0,w,hw,true);
      if(q>0) for(j=0;j<N;j++){ var b0=Math.PI*j/N, b1=Math.PI*(j+1)/N, ra=w/2+.02, rb=ra+.06;      // l'arco di scarico sopra la piattabanda
        B.quad([A[0]+ra*Math.cos(b0),yw+hw+ra*Math.sin(b0),zw+o1],[A[0]+rb*Math.cos(b0),yw+hw+rb*Math.sin(b0),zw+o1],[A[0]+rb*Math.cos(b1),yw+hw+rb*Math.sin(b1),zw+o1],[A[0]+ra*Math.cos(b1),yw+hw+ra*Math.sin(b1),zw+o1],MURATO_G); } });
    if(q>0){ B.scatola(L+.03,.04,.05,0,1.075,zw,MT);      // la cornice fra i due piani, con le mensole di marmo (non sui telefoni)
      if(!RM.piccolo) for(k=0;k<33;k++){ var xm=-L/2+.06+k*(L-.12)/32, zm=zw+.05;      // ogni mensola: la faccia davanti e quella sotto (4 triangoli; una scatola ne aveva 12)
        B.quad([xm-.0175,1.045,zm],[xm+.0175,1.045,zm],[xm+.0175,1.075,zm],[xm-.0175,1.075,zm],P.marmo).quad([xm-.0175,1.045,zw],[xm+.0175,1.045,zw],[xm+.0175,1.045,zm],[xm-.0175,1.045,zm],P.marmo); } } });
  B.scatola(.05,.04,W+.03,L/2,1.075,0,MT);      // la cornice sulla facciata
  [1,-1].forEach(function(s){ var xw=s*(L/2+.008);      // i lati corti: in alto cinque finestre larghe 2,65 m, in basso cinque aperture strette (finestre); dal 330 a est l'abside copre le tre di mezzo
    for(k=0;k<5;k++){ var zf=(k-2)*.41; if(chiesa&&s<0&&Math.abs(zf)<.75) continue; B.vano(xw,1.155,zf,0,s,.265,.51,true); if(!(chiesa&&s>0&&k===2)) B.vano(xw,.2,zf,0,s,.2,.33,true); } });
}
/* La cisterna delle terme Eleniane dal 600 (10 dicembre 2026, Sessorio, punto 8 b; fascicolo src/testi/dossier/sessorio.md, tabella unica, «cisterna, anni», e FOLD&R 124,
   pp. 12-17, figg. 16-17, come il fascicolo le riporta): fuori uso dal 537 (acquedotti tagliati), poi «crollo di gran parte dell'alzato», anno non letto: qui il 600 (S), con lo
   spoglio dell'area («edifici abbandonati e spogliati» dalla fine del VI secolo, FOLD&R 125). Oggi restano otto camere, coperte solo la 1 e la 2, con volte non antiche; le creste
   stanno a 46,50-47,15 m e le volte a 47,00-47,15: i muri sono in piedi quasi fino alla cima, le volte sono cadute. La facciata ovest resta per 21,8 m con quattro nicchie, il
   capo nord rasato. Nel modello: niente copertura, le camere scoperte; le creste più basse di 0-65 cm a tratti (S, dentro le quote della fig. 16); la fila di nord-ovest rasa
   a 1,5 m sopra il suolo a ovest (S: la fonte dice solo «rasata»), senza la sua nicchia; le altre quattro nicchie intere, coi catini rossi. Le due volte di oggi non sono
   antiche: nel modello anche quelle camere sono scoperte (S). CIS_Q: le quote della facciata e della cresta, per il verde (VERDE_VIA) */
var CIS_ROTTA=false, CIS_Q=null;
function cisternaRotta(B,yB,yN,yT,MT,CATINO){
  var hR=yN+.15, f, r, k;
  function calo(i,s,m){ return m*semePal(i*2.3+s,s*1.7+.4); }      // quanto è più bassa la cresta di un tratto
  function muro(xs,zc,th,tops){ var zf=zc+th/2, zb=zc-th/2, n=tops.length, i;      // un muro dritto lungo x, a tratti con la cresta a quote diverse: facce, cresta, gradini fra un tratto e l'altro, teste
    for(i=0;i<n;i++){ var a=xs[i], b=xs[i+1], t=tops[i];
      B.quad([a,yB,zf],[b,yB,zf],[b,t,zf],[a,t,zf],MT).quad([b,yB,zb],[a,yB,zb],[a,t,zb],[b,t,zb],MT).quad([a,t,zf],[b,t,zf],[b,t,zb],[a,t,zb],MT);
      if(i<n-1){ var u=tops[i+1], lo=Math.min(t,u), hi=Math.max(t,u); if(hi-lo>.002){ if(t>u) B.quad([b,lo,zf],[b,lo,zb],[b,hi,zb],[b,hi,zf],MT); else B.quad([b,lo,zb],[b,lo,zf],[b,hi,zf],[b,hi,zb],MT); } } }
    B.quad([xs[0],yB,zb],[xs[0],yB,zf],[xs[0],tops[0],zf],[xs[0],tops[0],zb],MT).quad([xs[n],yB,zf],[xs[n],yB,zb],[xs[n],tops[n-1],zb],[xs[n],tops[n-1],zf],MT); }
  var X5=[-1.36,-.78,-.26,.26,.78,1.36], XI=[-1.24,-.78,-.26,.26,.78,1.24], tNE=[hR], tSW=[hR], tM=[hR];
  for(f=1;f<5;f++){ tNE.push(yT-calo(f,1,.065)); tSW.push(yT-calo(f,2,.05)); tM.push(yT-.12-calo(f,3,.06)); }      // la facciata ovest scende al più 50 cm: resta sopra la chiave delle nicchie (6,0 m)
  muro(X5,-.8025,.115,tNE); muro(X5,.7225,.275,tSW); muro(XI,-.08,.15,tM);      // i muri lunghi: nord-est, sud-ovest (la facciata), quello fra le due file
  B.scatola(.12,hR-yB,1.33,-1.3,yB,-.08,MT).scatola(.12,yT-calo(9,4,.06)-yB,1.33,1.3,yB,-.08,MT);      // le testate: quella di nord-ovest rasa
  [-.78,-.26,.26,.78].forEach(function(x,i){ B.scatola(.12,yT-.12-calo(i,5,.06)-yB,.59,x,yB,-.45,MT).scatola(.12,yT-.12-calo(i,6,.06)-yB,.59,x,yB,.29,MT); });      // i muri fra le file
  for(r=-1;r<=2;r++){ B.vano(r*.52,yN,.866,1,0,.3,.61);      // le quattro nicchie rimaste della facciata ovest, coi catini rossi
    for(k=0;k<6;k++){ var a0=Math.PI*k/6, a1=Math.PI*(k+1)/6; B.tri([r*.52,yN+.46,.868],[r*.52+.138*Math.cos(a0),yN+.46+.138*Math.sin(a0),.868],[r*.52+.138*Math.cos(a1),yN+.46+.138*Math.sin(a1),.868],CATINO); } }
}
/* Santa Croce senza tetto (10 dicembre 2026, Sessorio, punto 8 a; fascicolo src/testi/dossier/sessorio.md, tabella unica, «anni della chiesa», e decisione 10). Liber
   Pontificalis, vita di Gregorio II (715-731): la basilica era rimasta «multo … distecta tempore», a lungo senza tetto, e il papa la ricopre. Nel modello dal 650 al 725 (l'inizio
   è scelta nostra, dopo gli ultimi restauri del tetto del VI o VII secolo; la fine dentro il pontificato). Si vede dentro: i muri lunghi interi (prima oltre la prima campata
   l'aula era un blocco pieno), il muro dell'abside con l'arco (larghezza 13,2 m e imposta a 11,20 m come il catino: S), il pavimento, il secondo muro di traverso, le finestre
   viste da dentro. La copertura di legno non c'è; l'abside tiene il suo catino di muratura e il suo tetto. Le porte di legno degli archi restano (dentro: muro pieno, S). */
function santaCroceAperta(B,L,H,e,zi,kz){
  var MT=P.mattone, AC=[-1.4875,-.7825,0,.7825,1.4875];
  [1,-1].forEach(function(s){ B.scatola(L-e,H,e,-e/2,0,s*(zi+e/2),MT); });      // i muri lunghi, dalla parete dell'abside alla facciata
  B.dentro(-L/2+e/2,0,0,PI/2,function(B){ parete(B,-zi,zi,e,0,H,[[0,1.32,0,1.12+.66]],MT); });      // la parete dell'abside con l'arco
  B.scatola(L-2*e,.065,2*zi,0,0,0,P.marmo);      // il pavimento, 25 cm più alto che nella prima campata degli anni col tetto: il suolo del modello sale verso est fino a 18 cm sopra i 40 cm di quello (collaudo, piani.suoloSopra)
  [1,-1].forEach(function(q){ var yw=q>0?1.155:1.62, hw=q>0?.51:.31;      // le finestre dei fianchi viste da dentro (aulaSess le disegna fuori)
    AC.forEach(function(x){ var w=Math.abs(x)<.1?.411:.355; B.vano(x,yw,q*(zi-.008),q,0,w,hw,true); }); });
  for(var k=0;k<5;k++){ var zf=(k-2)*.41; B.vano(L/2-e-.008,1.155,zf,0,-1,.265,.51,true); if(Math.abs(zf)>=.75) B.vano(-L/2+e+.008,1.155,zf,0,1,.265,.51,true); }      // e quelle dei lati corti
}
/* un vano chiuso da un muro (la stessa forma di B.vano, js/costruttore.js, in un altro colore): per le aperture murate */
function tamponato(B,cx,y,cz,ux,uz,w,h,col){ var a=w/2, arco=h>w*.8, hr=arco?h-a:h, k, N=6;
  function p(s,q){ return [cx+ux*s,y+q,cz+uz*s]; }
  B.quad(p(-a,0),p(a,0),p(a,hr),p(-a,hr),col);
  if(arco) for(k=0;k<N;k++){ var a0=Math.PI*k/N, a1=Math.PI*(k+1)/N; B.tri(p(0,hr),p(a*Math.cos(a0),hr+a*Math.sin(a0)),p(a*Math.cos(a1),hr+a*Math.sin(a1)),col); } }
/* L'aula absidata senza il tetto di legno della navata (10 dicembre 2026, Sessorio, punto 8 a; fascicolo src/testi/dossier/sessorio.md, tabella unica, «Aula absidata», anni).
   Platner e Ashby: l'abside «intact down to the sixteenth century»; Rome Transformed (SA3.4), fase 4: riparazioni in tufo e aperture murate, «Early Medieval period?».
   DECISIONE della sessione principale, ipotesi detta in scheda: nessuna fonte letta dice quando cadde il tetto; un tetto di legno non curato per un secolo e mezzo in un'area
   disabitata non regge, i muri sì: dal 700 la navata è senza tetto, coi quattro muri interi (1,05 m) e l'arcone verso l'abside (largo quanto l'abside dentro, 17,25 m;
   imposta a 13,40 m: Colli), il catino in piedi. Rappezzi in tufo sull'abside e due finestroni murati: posti e misure nostri (la fonte non li dice). */
function aulaAbsidataAperta(B,L,W,H,XA,RE,YC){
  var MT=P.mattone, s=.105, PI=Math.PI;
  [1,-1].forEach(function(q){ B.scatola(L,H,s,0,0,q*(W/2-s/2),MT); var a=-q*(L/2-.3), b=q*(L/2-.3); B.aperture(b,q*(W/2-s+.069),a,q*(W/2-s+.069),4,1.4,.7,.38); });      // i muri lunghi e le loro finestre viste da dentro (aperture sposta i vani di 0,075 dalla linea data, qui verso dentro: 6 cm davanti alla faccia)
  B.scatola(s,H,W-2*s,L/2-s/2,0,0,MT).vano(L/2-s-.01,0,0,0,1,.45,.75);      // la fronte, con la porta vista da dentro
  B.dentro(-L/2+s/2,0,0,PI/2,function(B){ parete(B,-(W/2-s),W/2-s,s,0,H,[[0,1.725,0,1.34+.8625]],MT); });      // la parete di fondo con l'arcone dell'abside
  if(!RM.piccolo) [[1,.25,.18,.62],[5,.05,.12,.4],[9,.48,.2,.75],[12,.15,.1,.5]].forEach(function(r){ var j=r[0], a0=PI+j*PI/14, a1=PI+(j+1)*PI/14, rr=RE+.004;      // i rappezzi in tufo sul semicerchio: [faccia, piede, alto, larghezza della faccia]
    function pt(a,y){ return [XA+rr*Math.sin(a),y,rr*Math.cos(a)]; } var am=(a0+a1)/2, w=(a1-a0)*r[3]/2;
    B.quad(pt(am+w,r[1]),pt(am-w,r[1]),pt(am-w,r[1]+r[2]),pt(am+w,r[1]+r[2]),P.tufo); });
}
/* La cappella di Sant'Elena e il vano absidato a sud-est (10 dicembre 2026, Sessorio, punto 5): nel riferimento u, v delle sale (u verso l'abside, v verso SSO), Y0 la quota
   del gruppo. Krautheimer (Corpus I): verso est-sud-est vani minori, la cappella di Sant'Elena di 9,75 x 6,40 m e una sala absidata di circa 13,80 x 6,45 m sotto il chiostro;
   Colli 1996: la cappella era una stanza a crociera severiana (per Colini), il vano absidato il battistero, con una vasca tonda di 4 m sull'abside, chiuso a sud-ovest da un muro
   del grande corridoio; fig. 6 di Colli (rilievo di S. Argentini, letta nel fascicolo): centro della vasca 22,6 m oltre la corda dell'abside, 5 m verso sud-ovest. Posa (P
   debole, S): la cappella dietro l'abside della chiesa, 6,40 m lungo l'asse (come nella sezione della tav. XXVI di Krautheimer, guardata: fra i muri della cappella 6,4 m) e 9,75
   di traverso, muri compresi 8 x 11,35 m; il vano absidato oltre la cappella, 6,45 m lungo l'asse e 13,80 di traverso, con l'abside verso est-sud-est e la vasca 22,6 m oltre
   la corda; di traverso il vano si ferma al muro nord del corridoio di oggi (2,9 m a sud-ovest dell'asse invece di 5: riserva). Altezze NON lette (S): la cappella 10 m con
   un tetto a una falda che sale a 13 m contro l'abside (nella tav. XXVI la cappella sta sotto il muro dell'abside, alto 19 m), il vano absidato 7,5 m. Disegnati dal 330, con
   la chiesa: che la cappella fosse una stanza del palazzo già prima è di Colini, ma la sua forma prima della chiesa non è nota. */
function corpiSessSE(B,Y0){
  var MT=P.mattone;
  function dy(u,v){ var p=sessW(u,v); return hS(p[0],p[1])-Y0; }
  function spiovente(u0,u1,v0,v1,Ha,Hb){ var lo=1e9, hi=-1e9; [[u0,v0],[u1,v0],[u0,v1],[u1,v1]].forEach(function(q){ var d=dy(q[0],q[1]); lo=Math.min(lo,d); hi=Math.max(hi,d); });
    var ya=lo-.04, y=hi, cu=(u0+u1)/2, cv=(v0+v1)/2, o=.04;      // muri fino a Hb, poi una falda che sale verso u0 fino a Ha
    B.scatola(u1-u0,y+Hb-ya,v1-v0,cu,ya,cv,MT);
    B.quad([u0,y+Hb,v0],[u0,y+Ha,v0],[u0,y+Ha,v1],[u0,y+Hb,v1],MT).tri([u0,y+Hb,v1],[u0,y+Ha,v1],[u1,y+Hb,v1],MT).tri([u1,y+Hb,v0],[u0,y+Ha,v0],[u0,y+Hb,v0],MT);
    B.quad([u0-.01,y+Ha+.01,v0-o],[u1+o,y+Hb-.01,v0-o],[u1+o,y+Hb-.01,v1+o],[u0-.01,y+Ha+.01,v1+o],P.coppi);
    return y; }
  spiovente(2.62,3.426,-.5675,.5675,1.3,1.0);      // la cappella di Sant'Elena (10 dicembre 2026, punto 4: riaccesa; spenta dalla sessione principale col punto 5)
  var ys=spiovente(3.426,4.071,-.148,1.188,.85,.75);      // il vano absidato (battistero). Punto 4 (riserva 871): 2,52 m più a sud-ovest, chiuso a sud-ovest dal muro nord della porticus, di cui prende metà spessore (v 1,188; prima -0,40..0,98): la vasca 5 m a sud-ovest dell'asse, come nella fig. 6 di Colli
  B.cilindro(.3,.75+ys+.04-dy(4.071,.542),4.071,dy(4.071,.542)-.04,.542,MT,null,10).cono(.33,.14,4.071,ys+.75,.542,P.coppi,10);      // l'abside del vano, verso est-sud-est (raggio S)
}
function sessW(u,v){ var c=Math.cos(SESS_AR), s=Math.sin(SESS_AR); return [253.3+u*c+v*s, 47.6-u*s+v*c]; }      // dal riferimento dell'aula al mondo
RM.sessorioIngombro=function(x,z,m){ var c=Math.cos(SESS_AR), s=Math.sin(SESS_AR), dx=x-253.3, dz=z-47.6, u=dx*c-dz*s, v=dx*s+dz*c;      // dentro una sala del palazzo (più il margine m)? per gli alberi e i viali del parco
  var cu=(x-241.31)*.66+(z-23.527)*.7512, cv=-(x-241.31)*.7512+(z-23.527)*.66; if(Math.abs(cu)<1.36+m&&Math.abs(cv)<.86+m) return true;      // la cisterna (10 dicembre 2026: sul resto di OpenStreetMap, 27,2 x 17,2 m; prima 41 x 18 m, 30 m più a sud)
  if(Math.hypot(x-POR.cx,z-POR.cz)<1.5+m) return true;      // 10 dicembre 2026 (punto 4): il capo circolare della porticus
  return [[-5.219,-1.959,-1.1,-.05],[-1.959,1.959,-1.238,1.238],[-3.419,-2.069,-1.6,-1.1],[1.1,3.8,-2.38,-1.46],[1.959,4.371,-.6,1.188],[-3.3,28.831,1.138,2.738]].some(function(r){ return u>r[0]-m&&u<r[1]+m&&v>r[2]-m&&v<r[3]+m; }); };      // punto 4: le sale ovest più strette, il battistero fino al muro della porticus, la porticus      // 10 dicembre 2026 (punto 5): l'aula di fuori di Krautheimer, le sale a ovest 1,19 m più in là, l'abside con la cappella e il vano absidato (prima l'aula 36,5 x 22 nello stesso rettangolo delle sale)

/* ---------- gli horti: come si costruiscono ----------
   Ogni pezzo sta sul suo terreno (luogo, piede) e lontano da strade, mura, fiume, monumenti e dagli altri pezzi (liberoH); se il posto voluto non è libero si cerca il più vicino
   (postoH). INGOMBRI_HORTI (RM.hortiIngombri) tiene lontani anche gli alberi di js/citta.js. ACQUE_HORTI: l'acqua, disegnata più sotto («l'acqua degli horti»).
   Misure, forme e posti dei pezzi sono una resa: nessuna voce letta dà una misura. Dove una voce dà un luogo (il ninfeo dei Sallustiani in fondo a via Sallustiana, il ninfeo
   degli Acilii sotto villa Medici) il pezzo sta lì o, se lì c'è altro nel modello, il più vicino possibile. */
var ACQUE_HORTI=[], INGOMBRI_HORTI=[]; RM.hortiIngombri=INGOMBRI_HORTI;
function liberoH(x,z,m,H){
  if(Math.hypot(x-H[0],z-H[1])>H[2]-m-.3) return false;
  if(RM.distStrade(x,z)<m+1.05 || RM.distFiume(x,z)<9.5 || RM.distLinea(x,z,RM.MURA,true)<m+.8) return false;
  var i, q; for(i=0;i<RM.zone.length;i++){ q=RM.zone[i]; if(RM.dZona(q,x,z)<q.r+(q.a?q.t||0:0)+m) return false; }
  for(i=0;i<INGOMBRI_HORTI.length;i++){ q=INGOMBRI_HORTI[i]; if(Math.hypot(x-q[0],z-q[1])<q[2]+m) return false; }
  return true; }
function postoH(x,z,m,H){ for(var k=0;k<500;k++){ var r=k*.1, a=k*2.4, px=x+r*Math.cos(a), pz=z+r*Math.sin(a); if(liberoH(px,pz,m,H)){ INGOMBRI_HORTI.push([px,pz,m]); return [px,pz]; } } return null; }
function hS(x,z){ return (RM.hSuolo||RM.h)(x,z); }
/* un padiglione: muri intonacati, tetto a due falde, a volte un colonnato davanti (verso +z locale) */
function padiglione(B,H,p,w,d,h,ry,colonnato){ luogo(B,H[0],H[1],p[0],p[1],ry,Math.max(w,d)/2,function(B){
  B.scatola(w,h+.25,d,0,-.25,0,P.intonaco).falde(w+.16,h*.3,d+.16,0,h,0,P.coppi,0,P.intonaco);
  if(colonnato){ B.scatola(w,.08,.5,0,-.2,d/2+.25,P.marmo).colonne(-w/2+.08,d/2+.42,w/2-.08,d/2+.42,Math.max(4,Math.round(w/.42)),h*.72,.045,-.12,P.marmo).scatola(w,.07,.56,0,h*.6-.12,d/2+.26,P.marmo); }
  [.25,.6].forEach(function(f){ if(h*f<h-.15) B.aperture(-w/2+.15,d/2+.005,w/2-.15,d/2+.005,Math.max(2,Math.round(w/.6)),h*f,.18,.1); }); }); }
/* un viale di ghiaia, largo w, lungo una fila di punti [x, z] del mondo, sul terreno disegnato; si salta dove non è libero */
var NVIALE=0;
function viale(B,H,pts,w){ var Y0=quota(H[0],H[1]), k, j, dy=.045+.004*(NVIALE++%4);      // giro B bis: ogni viale 4 cm più su o più giù del precedente, perché dove due viali si incrociano le facce non stiano alla stessa quota (girate in su, il collaudo le vedeva: horti Lamiani)
  for(k=0;k<pts.length-1;k++) VIALI_H.push([pts[k][0],pts[k][1],pts[k+1][0],pts[k+1][1],w]);      // per tenere gli alberi fuori dai viali (pianta)
  for(k=0;k<pts.length-1;k++){ var a=pts[k], b=pts[k+1], L=Math.hypot(b[0]-a[0],b[1]-a[1]), n=Math.max(1,Math.ceil(L/.8));
    for(j=0;j<n;j++){ var x0=a[0]+(b[0]-a[0])*j/n, z0=a[1]+(b[1]-a[1])*j/n, x1=a[0]+(b[0]-a[0])*(j+1)/n, z1=a[1]+(b[1]-a[1])*(j+1)/n, nx=-(z1-z0)/(L/n)*w/2, nz=(x1-x0)/(L/n)*w/2;
      if(!liberoH(x0,z0,w/2,H) || !liberoH(x1,z1,w/2,H)) continue;
      function v(x,z){ return [x-H[0],hS(x,z)+dy-Y0,z-H[1]]; }
      B.quad(v(x0-nx,z0-nz),v(x1-nx,z1-nz),v(x1+nx,z1+nz),v(x0+nx,z0+nz),P.sabbia); } } }      // la faccia guarda in giù (si vede: il materiale ha due facce). Girata in su il 6 dicembre (giro B bis) il collaudo trovava i viali dei Lamiani e degli Acilii a 1,5-2,7 cm dalle aiuole (facce alla stessa quota): lasciata com'era, riserva 673
/* il recinto: un muro di tufo alto un paio di metri sul giro del cerchio, interrotto dove passano strade o mura (lì il confine è un altro) */
function recinto(B,H){ var Y0=quota(H[0],H[1]), R=H[2]-.75, n=Math.ceil(6.283*R/1.3), k;
  for(k=0;k<n;k++){ var a0=k/n*6.283, a1=(k+1)/n*6.283, x0=H[0]+R*Math.cos(a0), z0=H[1]+R*Math.sin(a0), x1=H[0]+R*Math.cos(a1), z1=H[1]+R*Math.sin(a1);
    if(!liberoH(x0,z0,.2,H) || !liberoH(x1,z1,.2,H)) continue;
    var y=Math.min(hS(x0,z0),hS(x1,z1)); B.dentro((x0+x1)/2-H[0],y-Y0-.35,(z0+z1)/2-H[1],Math.atan2(-(z1-z0),x1-x0),function(B){ B.scatola(Math.hypot(x1-x0,z1-z0)+.06,.6+Math.abs(hS(x0,z0)-hS(x1,z1)),.08,0,0,0,P.tufo); }); } }
/* aiuole di prato rialzate, una per quarto, fra il viale ad anello e i due viali diritti: abbandonato il giardino, lì crescono gli arbusti (js/monumenti.js, «il verde sui ruderi») */
function aiuole(B,H,fi){ var Y0=quota(H[0],H[1]), R=H[2];
  [0,1,2,3].forEach(function(q){ var a=fi+Math.PI/4+q*Math.PI/2, r=R*.36, x=H[0]+r*Math.cos(a), z=H[1]+r*Math.sin(a), w=R*.2, d=R*.13;
    if(!liberoH(x,z,Math.hypot(w,d)/2+.1,H)) return;
    B.dentro(x-H[0],hS(x,z)-Y0-.12,z-H[1],-a,function(B){ B.scatola(w,.17,d,0,0,0,P.prato).scatola(w+.1,.12,.05,0,0,d/2+.03,P.chioma).scatola(w+.1,.12,.05,0,0,-d/2-.03,P.chioma); }); }); }
/* il ninfeo: una parete con tre nicchie e la vasca davanti; l'acqua cade dalle nicchie (cascata) nella vasca (specchio). Forma ignota: uno schema */
function ninfeo(B,H,p,ry,k){ var w=2.2, y0=piede(p[0],p[1],1.2)-.05;
  luogo(B,H[0],H[1],p[0],p[1],ry,1.2,function(B){
    B.scatola(w,1.25,.35,0,-.2,-.5,P.mattone).scatola(w+.1,.08,.42,0,1.05,-.5,P.marmo);
    [-.7,0,.7].forEach(function(x){ B.vano(x,.25,-.32,1,0,x?.32:.46,x?.6:.75); });
    B.scatola(w,.1,1.1,0,-.05,.25,P.marmo).scatola(w,.22,.08,0,-.05,.8,P.marmo).scatola(.08,.22,1.1,-w/2+.04,-.05,.25,P.marmo).scatola(.08,.22,1.1,w/2-.04,-.05,.25,P.marmo); });
  var c=Math.cos(ry), s=Math.sin(ry);
  function mondo(lx,lz){ return [p[0]+lx*c+lz*s, p[1]-lx*s+lz*c]; }
  [-.7,0,.7].forEach(function(x){ var q=mondo(x,-.31); var hc=(x?.6:.75)+.13; ACQUE_HORTI.push({tipo:'cascata', x:q[0], y:y0+.12+hc/2, z:q[1], w:x?.26:.38, h:hc, ry:ry, k:k}); });
  var v=mondo(0,.25); ACQUE_HORTI.push({tipo:'specchio', x:v[0], y:y0+.12, z:v[1], w:w-.16, d:1.0, ry:ry, k:k}); }
/* una piscina rettangolare col bordo di marmo; fino al 537 piena d'acqua */
function piscina(B,H,p,w,d,ry,k){ var y0=piede(p[0],p[1],Math.max(w,d)/2)-.05;
  luogo(B,H[0],H[1],p[0],p[1],ry,Math.max(w,d)/2,function(B){
    B.scatola(w,.08,d,0,-.1,0,P.selce).scatola(w+.12,.24,.06,0,-.1,d/2+.03,P.marmo).scatola(w+.12,.24,.06,0,-.1,-d/2-.03,P.marmo).scatola(.06,.24,d,w/2+.03,-.1,0,P.marmo).scatola(.06,.24,d,-w/2-.03,-.1,0,P.marmo); });
  ACQUE_HORTI.push({tipo:'specchio', x:p[0], y:y0+.06, z:p[1], w:w, d:d, ry:ry, k:k}); }
/* ---------- gli horti, uno per uno (27 novembre 2026) ----------
   Fino al 26 novembre tutti gli horti avevano lo stesso disegno (muro sul giro del cerchio, viale ad anello, croce di viali, quattro aiuole, pini e lecci a caso): «troppo con
   lo stampino». Ora ognuno ha il suo, da ciò che dice la sua voce di Platner e Ashby (letta di nuovo il 27 novembre 2026; passi e tabella in src/testi/topografia-fonti.md,
   «Gli horti, uno per uno»): la forma del terreno, i pezzi noti, i confini. Nessuna voce letta descrive viali, siepi o alberi: dove la fonte tace il disegno è uno schema,
   diverso da giardino a giardino, e la scheda lo dice. Gli alberi li mette qui ogni giardino (PIANTE_HORTI, RM.hortiPiante) e li pianta js/citta.js; specie: 0 cipresso,
   1 pino, 2 ulivo, 3 leccio, 4 pioppo bianco, 5 fico, 6 olmo (scelte del modello). */
var VIALI_H=[], PIANTE_HORTI=[]; RM.hortiPiante=PIANTE_HORTI;
function dSeg(x,z,s){ var dx=s[2]-s[0], dz=s[3]-s[1], L=dx*dx+dz*dz, t=L?Math.max(0,Math.min(1,((x-s[0])*dx+(z-s[1])*dz)/L)):0; return Math.hypot(x-s[0]-t*dx,z-s[1]-t*dz); }
function pianta(k,H,x,z,sp,s){ if(Math.hypot(x-H[0],z-H[1])>H[2]-.7 || !liberoH(x,z,.3,H)) return;
  for(var i=0;i<VIALI_H.length;i++) if(dSeg(x,z,VIALI_H[i])<VIALI_H[i][4]/2+.3) return;
  PIANTE_HORTI.push({k:k,x:x,z:z,sp:sp,s:s||1}); }
/* Palatino quater B (dicembre 2026): gli alberi dei quattro giardini in cima alla Domus Tiberiana (tiberianaKrause, più sopra), sul piano del terrapieno (quota TIB_Y nel mondo:
   7,22 + 0,6 + 0,03, gli stessi numeri del disegno). Coordinate di Krause (centro 4,0975; 26,3425, girate di -0,7685). Specie: nessuna fonte (Tomei 1992: «non sappiamo»): un
   cipresso a ogni angolo di ogni giardino e un pino nel mezzo (scelta, detta in scheda). Crescono da sé dal 750 (il palazzo è «chiuso»); dal 770 nascono fichi e olmi, come negli
   horti lasciati. k 7: la lista degli horti di Cesare (come gli horti di Domizia), con l'anno dell'abbandono in cresce. */
var TIB_Y=7.88;      // 3 cm sopra il piano: js/citta.js posa l'albero 5 cm più giù, e i cipressi inclinati non devono restare sospesi (collaudo, appoggio.istanze)
(function(){ var CX=4.0975, CZ=26.3425, R=-.7685, c=Math.cos(R), s=Math.sin(R), rnd=RM.casuale(7511);
  function w(x,z){ return [CX+x*c+z*s, CZ-x*s+z*c]; }
  [[-4.14,-1.68,-4.44,-2.3],[1.9,4.74,-4.44,-2.3],[-4.14,-1.68,2.3,4.44],[1.9,4.74,2.3,4.44]].forEach(function(g){      // Palatino sexies: misure s più piccole, perché gli alberi non superino le ali della corte (10 m più il tetto): cipressi circa 11-13 m, pini 11-14
    [[g[0]+.38,g[2]+.38],[g[1]-.38,g[2]+.38],[g[0]+.38,g[3]-.38],[g[1]-.38,g[3]-.38]].forEach(function(q){ var p=w(q[0],q[1]); PIANTE_HORTI.push({k:7,x:p[0],z:p[1],sp:0,s:.44+.08*rnd(),y:TIB_Y,cresce:750}); });
    var m=w((g[0]+g[1])/2,(g[2]+g[3])/2); PIANTE_HORTI.push({k:7,x:m[0],z:m[1],sp:rnd()<.5?1:3,s:.46+.1*rnd(),y:TIB_Y,cresce:750}); });
  [[-4.4,0],[5.1,1.5],[-.2,-5.6],[.9,5.6],[-2.6,3.3],[3.1,-3.0],[-4.5,-5.2],[4.8,-5.0]].forEach(function(q,i){ var p=w(q[0],q[1]); PIANTE_HORTI.push({k:7,x:p[0],z:p[1],sp:i%2?6:5,s:.5+.25*rnd(),y:TIB_Y,dal:770+60*rnd()}); });      // i selvatici dopo l'abbandono, sul terrapieno
  [[-3.2,-.9],[-2.2,1.2],[2.6,.8],[3.8,-1.4],[-3.6,5.2],[2.4,5.4],[-3.0,-5.8],[2.9,-5.9],[-.9,3.6],[.7,-3.4],[-4.7,2.6],[5.3,-3.2]].forEach(function(q,i){ var p=w(q[0],q[1]); PIANTE_HORTI.push({k:7,x:p[0],z:p[1],sp:[5,6,1,3][i%4],s:.4+.25*rnd(),y:TIB_Y,dal:765+50*rnd()}); });      // Palatino sexies: altri dodici selvatici, perché nell'800 il giardino lasciato da cinquant'anni non resti un prato pulito (numero e posti: schema, come negli horti lasciati)
})();
/* un filare lungo una fila di punti: lato 0, una fila sola sulla linea; altrimenti due file, a destra e a sinistra */
function filare(k,H,pts,passo,lato,sp,s){ for(var i=0;i<pts.length-1;i++){ var a=pts[i], b=pts[i+1], L=Math.hypot(b[0]-a[0],b[1]-a[1]), n=Math.max(1,Math.round(L/passo)), nx=-(b[1]-a[1])/L, nz=(b[0]-a[0])/L;
  for(var j=0;j<n;j++){ var t=(j+.5)/n, x=a[0]+(b[0]-a[0])*t, z=a[1]+(b[1]-a[1])*t; if(!lato) pianta(k,H,x,z,sp,s); else { pianta(k,H,x+nx*lato,z+nz*lato,sp,s); pianta(k,H,x-nx*lato,z-nz*lato,sp,s); } } } }
/* un gruppo d'alberi in un cerchio, con le specie date (numeri a caso da un seme fisso del giardino) */
function boschetto(k,H,cx,cz,r,n,specie,seme){ var rnd=RM.casuale(seme); for(var i=0;i<n;i++){ var a=rnd()*6.283, d=Math.sqrt(rnd())*r, sp=specie[Math.floor(rnd()*specie.length)], s=.8+rnd()*.5; pianta(k,H,cx+d*Math.cos(a),cz+d*Math.sin(a),sp,s); } }
/* un rettangolo come fila chiusa di punti del mondo, girato di a (come globale()) */
function rett(cx,cz,w,d,a){ var c=Math.cos(a), s=Math.sin(a); return [[-1,-1],[1,-1],[1,1],[-1,1],[-1,-1]].map(function(p){ var lx=p[0]*w/2, lz=p[1]*d/2; return [cx+lx*c+lz*s, cz-lx*s+lz*c]; }); }
function inMondo(cx,cz,a,lx,lz){ var c=Math.cos(a), s=Math.sin(a); return [cx+lx*c+lz*s, cz-lx*s+lz*c]; }
/* un muro (o una siepe: colore P.chioma, più spessa) lungo una fila di punti, sul terreno; si salta dove non è libero */
function muroLinea(B,H,pts,h,col,sp){ var Y0=quota(H[0],H[1]);
  for(var i=0;i<pts.length-1;i++){ var a=pts[i], b=pts[i+1], L=Math.hypot(b[0]-a[0],b[1]-a[1]), n=Math.max(1,Math.ceil(L/1.3));
    for(var j=0;j<n;j++) (function(x0,z0,x1,z1){ if(!liberoH(x0,z0,sp/2+.1,H) || !liberoH(x1,z1,sp/2+.1,H)) return; var y=Math.min(hS(x0,z0),hS(x1,z1));
      B.dentro((x0+x1)/2-H[0],y-Y0-.35,(z0+z1)/2-H[1],Math.atan2(-(z1-z0),x1-x0),function(B){ B.scatola(Math.hypot(x1-x0,z1-z0)+.04,h+.35+Math.abs(hS(x0,z0)-hS(x1,z1)),sp,0,0,0,col); }); })(a[0]+(b[0]-a[0])*j/n,a[1]+(b[1]-a[1])*j/n,a[0]+(b[0]-a[0])*(j+1)/n,a[1]+(b[1]-a[1])*(j+1)/n); } }
/* un muro di terrazza: regge il terreno a monte (alto quanto serve per arrivare a «su» sopra il punto più basso) con un parapetto; lungo una fila di punti */
function terrazza(B,H,pts,su,col){ var Y0=quota(H[0],H[1]);
  for(var i=0;i<pts.length-1;i++){ var a=pts[i], b=pts[i+1], L=Math.hypot(b[0]-a[0],b[1]-a[1]), n=Math.max(1,Math.ceil(L/1.1));
    for(var j=0;j<n;j++) (function(x0,z0,x1,z1){ if(!liberoH(x0,z0,.2,H) || !liberoH(x1,z1,.2,H)) return; var y=Math.min(hS(x0,z0),hS(x1,z1));
      B.dentro((x0+x1)/2-H[0],y-Y0-.3,(z0+z1)/2-H[1],Math.atan2(-(z1-z0),x1-x0),function(B){ var l=Math.hypot(x1-x0,z1-z0)+.04; B.scatola(l,su+.3,.16,0,0,0,col).scatola(l,.06,.2,0,su+.3,0,P.travertino); }); })(a[0]+(b[0]-a[0])*j/n,a[1]+(b[1]-a[1])*j/n,a[0]+(b[0]-a[0])*(j+1)/n,a[1]+(b[1]-a[1])*(j+1)/n); } }
/* statue su un piedistallo, in punti [x, z, rotazione] del mondo */
function statueH(B,H,pts,col){ var Y0=quota(H[0],H[1]); pts.forEach(function(p){ if(!liberoH(p[0],p[1],.12,H)) return; var y=hS(p[0],p[1])-Y0;
  B.scatola(.13,.17,.13,p[0]-H[0],y-.05,p[1]-H[1],P.marmo); uomo(B,p[0]-H[0],y+.12,p[1]-H[1],1.3,col||P.marmo,p[2]||0); }); }
/* aiuole rettangolari basse (prato rialzato bordato di bosso, schema), in un rettangolo cx, cz, w, d girato di a, divise in nx per nz riquadri */
function parterre(B,H,cx,cz,w,d,a,nx,nz){ var Y0=quota(H[0],H[1]), i, j, pw=w/nx, pd=d/nz;
  for(i=0;i<nx;i++) for(j=0;j<nz;j++){ var lx=-w/2+pw*(i+.5), lz=-d/2+pd*(j+.5), p=inMondo(cx,cz,a,lx,lz); if(!liberoH(p[0],p[1],Math.hypot(pw,pd)/2-.15,H)) continue;
    B.dentro(p[0]-H[0],hS(p[0],p[1])-Y0-.1,p[1]-H[1],a,function(B){ B.scatola(pw-.45,.13,pd-.45,0,0,0,P.prato).scatola(pw-.4,.1,.05,0,.02,(pd-.4)/2,P.chioma).scatola(pw-.4,.1,.05,0,.02,-(pd-.4)/2,P.chioma).scatola(.05,.1,pd-.4,(pw-.4)/2,.02,0,P.chioma).scatola(.05,.1,pd-.4,-(pw-.4)/2,.02,0,P.chioma); }); } }
var CASA_SALL=null, STATUE_LAMIA=[];
function statueLamiani(B){ statueH(B,RM.HORTI[3],STATUE_LAMIA,P.marmo); }      // a parte: le statue si tolgono nel 537 (js/dati.js), il giardino resta
function casaSallustio(B){ var H=RM.HORTI[0], p=CASA_SALL; if(!p) return; var c3=Math.cos(.3), s3=Math.sin(.3);      // un corpo col colonnato e un'ala dietro; forma e misure ignote
  padiglione(B,H,p,4.6,2.6,1.15,.3,true);
  luogo(B,H[0],H[1],p[0]-1.9*s3,p[1]-1.9*c3,.3,1.6,function(B){ B.scatola(2.6,1.6,1.4,0,-.25,0,P.intonaco).falde(2.7,.4,1.5,0,1.35,0,P.coppi,0,P.intonaco); B.aperture(-1.1,.705,1.1,.705,4,.5,.25,.14); }); }
function horti(B,k){
  var H=RM.HORTI[k], R=H[2], fi=[.35,.1,.6,.2,.9,.4,.7,0][k], p;
  if(k===0){
    /* Horti Sallustiani (Platner e Ashby, «Horti Sallustiani»): nella regione VI, fra Quirinale e Pincio; un «hippodromus» nella valle, «with walls and terraces up the Quirinal
       slope»; un tempio di Venere, noto solo dalle iscrizioni; tre piscine; un ninfeo, l'unico resto visibile, «at the end of the via Sallustiana», accanto a un edificio di quattro
       piani (Rivoira: età di Vespasiano); un «palatium» negli Atti dei martiri; l'obelisco (voce a sé, obeliscosallustiano). Ancora un luogo di soggiorno nel IV secolo;
       nel 410 i Goti bruciano «the house of Sallust», che «has stood half-burned up to my time» (Procopio III 2, 24). Il portico Miliarense di Aureliano è solo nella Storia
       Augusta (Domaszewski: un'invenzione): non c'è. Il ninfeo sta su piazza Sallustio (RM.ll 41,9071 N, 12,4954 E, posto moderno del resto); l'ippodromo lungo la valle,
       verso la porta Salaria; palazzo, tempio e piscine dove c'è posto. */
    var asse=.78, v=RM.ll(41.9071,12.4954), vx=v.x!=null?v.x:v[0], vz=v.z!=null?v.z:v[1];
    if((p=postoH(vx,vz,1.3,H))) ninfeo(B,H,p,-2.2,k);      // la fronte verso la valle e il palazzo
    if((p=postoH(vx+3.6,vz+1.6,1.1,H))) luogo(B,H[0],H[1],p[0],p[1],.9,1,function(B){ B.scatola(2.1,2.1,1.5,0,-.3,0,P.mattone).falde(2.2,.35,1.6,0,1.8,0,P.coppi,0,P.mattone);      // l'edificio di quattro piani accanto al ninfeo
      [.15,.6,1.05,1.45].forEach(function(y){ B.aperture(-.9,.755,.9,.755,5,y,.24,.13).aperture(.9,-.755,-.9,-.755,5,y,.24,.13); }); });
    CASA_SALL=postoH(76,-172,2.7,H);      // il palatium, la casa di Sallustio: la costruisce casaSallustio, voce a sé
    /* l'ippodromo, un giardino a forma di circo: lungo 80 m e largo 22 (misure ignote), una testata tonda, la pista di sabbia e nel mezzo un'aiuola lunga; muretto e colonnato sul lato del colle */
    for(var t=0, ip=null; t<60 && !ip; t++){ var cx=vx-5.5-.35*t*Math.cos(asse)+(t%3-1)*.6, cz=vz+3+.35*t*Math.sin(asse)+(t%2)*.5, ok=true;
      for(var u=-4.2;u<=4.2&&ok;u+=.7) for(var w2=-1.2;w2<=1.2&&ok;w2+=.6) ok=liberoH(cx+u*Math.cos(asse)+w2*Math.sin(asse),cz-u*Math.sin(asse)+w2*Math.cos(asse),.25,H);
      if(ok) ip=[cx,cz]; }
    if(ip){ for(var u2=-4;u2<=4;u2+=1) INGOMBRI_HORTI.push([ip[0]+u2*Math.cos(asse),ip[1]-u2*Math.sin(asse),1.3]);
      var hy=suTerreno(ip[0],ip[1],asse), ql=quota(ip[0],ip[1])-quota(H[0],H[1]);
      B.dentro(ip[0]-H[0],0,ip[1]-H[1],asse,function(B){ var L=8, W=2.2, k2, n=18;
        for(k2=0;k2<n;k2++){ var x=-L/2+1.1+(L-2.2)*k2/(n-1), y=hy(x,0)+ql; B.scatola((L-2.2)/(n-1)+.02,.14,W-.3,x,y-.1,0,P.sabbia).scatola((L-2.2)/(n-1)+.02,.2,.5,x,y-.1,0,P.prato);      // pista e aiuola nel mezzo
          B.scatola((L-2.2)/(n-1)+.03,.45,.1,x,y-.3,W/2,P.tufo).scatola((L-2.2)/(n-1)+.03,.45,.1,x,y-.3,-W/2,P.tufo); }
        var ye=hy(L/2-1.1,0)+ql; for(k2=0;k2<10;k2++){ var a0=-PI/2+PI*k2/10, a1=-PI/2+PI*(k2+1)/10, r=W/2;      // la testata tonda
          B.dentro(L/2-1.1+r*Math.cos((a0+a1)/2),ye-.3,r*Math.sin((a0+a1)/2),-(a0+a1)/2+PI/2,function(B){ B.scatola(r*(a1-a0)+.04,.45,.1,0,0,0,P.tufo); }); }
        var yc=hy(0,-W/2-.35)+ql; B.colonne(-L/2+1.3,-W/2-.3,L/2-1.6,-W/2-.3,14,.42,.035,yc,P.marmo); B.scatola(L-2.8,.06,.4,-.15,yc+.42,-W/2-.3,P.marmo); }); }
    if((p=postoH(70,-178,1.4,H))) luogo(B,H[0],H[1],p[0],p[1],-.4,1.3,function(B){ B.tempio(1.1,1.8,.85,0,0,0,{fronte:4,podio:.3}); });      // il tempio di Venere: forma ignota
    [[72,-160],[75.5,-157.6],[79,-155.2]].forEach(function(q){ if((p=postoH(q[0],q[1],1.05,H))) piscina(B,H,p,1.7,.85,asse,k); });      // le tre piscine: posto e misura ignoti
    /* 27 novembre 2026: le terrazze sul pendio del Quirinale («walls and terraces extending up the slope of the latter hill»), a sud-est della valle, parallele all'ippodromo,
       ognuna col suo viale. Nel modello il terreno qui sale appena (un dislivello di una decina di metri), più piano del vero: i muri sono disegnati come se la valle ci fosse.
       Numero, altezza e distanza delle terrazze sono uno schema; i cipressi lungo la valle e i pini sulle terrazze una scelta. */
    var o=ip||[vx-5.5,vz+3], ax=[Math.cos(asse),-Math.sin(asse)], az=[Math.sin(asse),Math.cos(asse)];
    function corda(d,m){ var cx=o[0]+az[0]*d-H[0], cz=o[1]+az[1]*d-H[1], b=cx*ax[0]+cz*ax[1], c=cx*cx+cz*cz-(R-m)*(R-m), D=b*b-c; if(D<=0) return null; var t0=-b-Math.sqrt(D), t1=-b+Math.sqrt(D), q=[];
      for(var t=t0;t<=t1+.01;t+=(t1-t0)/8) q.push([H[0]+cx+ax[0]*t,H[1]+cz+ax[1]*t]); return q; }
    [3.4,6,8.6,11.2].forEach(function(d,i){ var c=corda(d,1.2), cv=corda(d+.9,1.4), ca=corda(d+2,1.6); if(c) terrazza(B,H,c,.45+.08*i,P.tufo); if(cv) viale(B,H,cv,.34); if(ca && i%2===0) filare(k,H,ca,2.6,0,1,1.1); });
    var cl=corda(-2.6,1.5); if(cl){ viale(B,H,cl,.4); filare(k,H,cl,.75,.5,0,1.15); }      // il viale lungo la valle, sul lato del Pincio, coi cipressi
    boschetto(k,H,H[0]-az[0]*9,H[1]-az[1]*9,6,26,[1,1,3],901);      // verso il Pincio, pini e lecci
  } else if(k===1){
    /* Horti degli Acilii (Platner e Ashby, «Horti Aciliorum»): sul Pincio, chiusi a nord, ovest ed est da muri di sostegno lungo il pendio, «lofty arcades with massive intervening
       piers» in opera reticolata; a est e a nord Aureliano li prese nelle mura (il Muro Torto). A nord della Trinità un grande emiciclo aperto a ovest con rampe di scale verso
       la pianura; sotto il casino moderno una cisterna (sotto terra: non si vede); sotto il monte di villa Medici un ninfeo ottagonale detto Parnaso. Degli Acilii Glabrioni nel
       II secolo, nel IV dei Pincii, poi di Anicia Faltonia Proba e Petronio Probo, poi dell'imperatore. Qui: le arcate dove il terreno scende verso il Campo Marzio, l'emiciclo
       sul ciglio verso la Trinità, il ninfeo verso villa Medici (nel modello il cerchio del giardino sta un poco a nord dei luoghi veri: i pezzi vanno al bordo più vicino). */
    var Y0=quota(H[0],H[1]), n=56, a, prima=null;
    for(var j=0;j<n;j++){ a=j/n*6.283; var ri=R-2.4, ro=R-.5, xi=H[0]+ri*Math.cos(a), zi=H[1]+ri*Math.sin(a), xo=H[0]+ro*Math.cos(a), zo=H[1]+ro*Math.sin(a), xm=H[0]+(R-1.3)*Math.cos(a), zm=H[1]+(R-1.3)*Math.sin(a);
      var cad=hS(xi,zi)-hS(xo,zo); if(cad<.7 || !liberoH(xm,zm,.4,H)) continue;
      var len=(R-1.3)*6.283/n+.05, hgt=cad+.45, yb=hS(xo,zo)-Y0-.25;
      B.dentro(xm-H[0],yb,zm-H[1],-a-PI/2,function(B){ arcato(B,len,hgt,.4,0,0,0,P.tufo,hgt>1.3?2:1,2); }); }
    var tr=RM.ll(41.9060,12.4832), tx=tr.x!=null?tr.x:tr[0], tz=tr.z!=null?tr.z:tr[1], dl=Math.hypot(tx-H[0],tz-H[1]);
    /* 29 novembre 2026: l'emiciclo stava a R-3,2 dal centro, a metà sul pendio: luogo() lo posa sul punto più basso dell'impronta e il fianco verso il pianoro restava
       sepolto fino a 24 m sotto il terreno (src/prove/difetti-28nov/piani.js). Ora sta a R-6, sul pianoro, circa 20 m prima che il terreno cominci a scendere verso la
       Trinità, sempre aperto a ovest con le rampe; il posto esatto resta uno schema. Prova a 235, 412, 800: nessun punto sepolto */
    var em=null; if((p=em=postoH(H[0]+(tx-H[0])/dl*(R-6),H[1]+(tz-H[1])/dl*(R-6),1.6,H))) luogo(B,H[0],H[1],p[0],p[1],-PI/2,1.4,function(B){      // l'emiciclo, aperto a ovest (verso +z locale), con le rampe
      var arc=[]; for(var q=0;q<=12;q++){ var t2=PI*q/12; arc.push([1.3*Math.cos(t2),-1.3*Math.sin(t2)]); }
      B.striscia(arc,-.2,arc,.6,P.tufo,false).striscia(arc,.6,arc.map(function(c){ return [c[0]*.88,c[1]*.88]; }),.6,P.marmo,false);
      for(var g=0;g<4;g++) B.scatola(2.4-g*.2,.42-g*.12,.32,0,-.3,.25+g*.32,P.travertino); });
    var vm=RM.ll(41.9087,12.4826), mx=vm.x!=null?vm.x:vm[0], mz=vm.z!=null?vm.z:vm[1];
    if((p=postoH(mx,mz,1.1,H))){ var y8=piede(p[0],p[1],1)-.05;      // il ninfeo ottagonale, Parnaso: forma ignota oltre la pianta; qui un recinto a otto lati con la vasca
      luogo(B,H[0],H[1],p[0],p[1],PI/8,1,function(B){ var o=[], o2=[]; for(var q=0;q<8;q++){ var t3=q*PI/4; o.push([.95*Math.cos(t3),.95*Math.sin(t3)]); o2.push([.8*Math.cos(t3),.8*Math.sin(t3)]); }
        B.striscia(o,-.2,o,.75,P.mattone).striscia(o2,-.2,o2,.75,P.mattone).striscia(o,.75,o2,.75,P.marmo).cilindro(.72,.1,0,-.05,0,P.selce,.72,8).cilindro(.12,.45,0,0,0,P.marmo,.08,8);
        for(var q2=0;q2<8;q2+=2){ var t4=(q2+.5)*PI/4; B.vano(.9*Math.cos(t4),.1,.9*Math.sin(t4),-Math.sin(t4),Math.cos(t4),.3,.5); } });
      ACQUE_HORTI.push({tipo:'vasca', x:p[0], y:y8+.1, z:p[1], r:.7, lati:8, ry:PI/8, k:k}); }
    /* 27 novembre 2026: i ruderi stanno «all along the brow of the hill»; qui un viale che segue il ciglio del pianoro, 25 m dentro il punto dove il terreno comincia a
       scendere, e un viale diritto dall'emiciclo verso est. Sul pianoro lecci a gruppi, sul ciglio cipressi radi: viali e alberi sono uno schema e una scelta. */
    var hc=hS(H[0],H[1]), giro=[], pezzi=[];
    for(var q5=0;q5<=60;q5++){ var a5=q5/60*6.283, r5=null; for(var rr=2;rr<R-.8;rr+=.35){ if(hS(H[0]+rr*Math.cos(a5),H[1]+rr*Math.sin(a5))<hc-.4){ r5=rr; break; } }
      if(r5!==null && r5>4.5){ giro.push([H[0]+(r5-2.5)*Math.cos(a5),H[1]+(r5-2.5)*Math.sin(a5)]); } else if(giro.length){ pezzi.push(giro); giro=[]; } }
    if(giro.length) pezzi.push(giro);
    pezzi.forEach(function(g){ if(g.length<3) return; viale(B,H,g,.34); filare(k,H,g,2.2,-.55,0,1); });
    if(em){ var ve=[[em[0]+1.6,em[1]],[em[0]+R*.9,em[1]+1]]; viale(B,H,ve,.4); filare(k,H,ve,1.3,.55,1,1.1); }
    boschetto(k,H,H[0]+4,H[1]-3,5,26,[3,3,3,1],911); boschetto(k,H,H[0]-3,H[1]+5,4,16,[3,3,1],912);
  } else if(k===2){
    /* Horti di Mecenate (Platner e Ashby, «Horti Maecenatis»): sull'Esquilino, sull'aggere serviano e sulla necropoli vicina; la «turris Maecenatiana» da cui Nerone guardò
       l'incendio, forse la mole «propinquam nubibus arduis» di Orazio; imperiali dopo Mecenate. Il primo bagno caldo di Roma, che Cassio Dione dà a Mecenate, «may have been»
       nei giardini: incerto, non c'è. L'Auditorium (aula absidata, «may have been a sort of conservatory») è nel gruppo esquilino. Qui la torre: alta 30 m, misura ignota. */
    if((p=postoH(H[0]+2,H[1]+3,.9,H))) luogo(B,H[0],H[1],p[0],p[1],.2,.8,function(B){ B.scatola(1.1,3.2,1.1,0,-.3,0,P.mattone).scatola(1.25,.1,1.25,0,2.9,0,P.travertino).cono(.88,.5,0,3,0,P.coppi,4);
      [.6,1.3,2,2.55].forEach(function(y){ B.aperture(-.4,.555,.4,.555,2,y,.22,.12).aperture(.4,-.555,-.4,-.555,2,y,.22,.12); }); });
    /* 27 novembre 2026: la passeggiata. I giardini nascono «on the Servian agger and the adjacent necropolis, thus transforming this unsavoury region into a beautiful
       promenade» (Platner e Ashby, da Orazio, Satire I 8, 14); la Sovrintendenza: Mecenate bonificò il sepolcreto e riempì il fossato davanti alle mura. Nel modello il giardino
       sta a sud della porta Esquilina (arco di Gallieno), dove la linea delle mura serviane passa sotto l'Auditorium: la passeggiata corre in cima a quella linea, su un
       terrapieno erboso alto tre metri, dalla porta all'Auditorium. Larghezza, altezza e alberi sono uno schema; i pini sulla passeggiata e i cipressi sparsi una scelta. */
    var Y2=quota(H[0],H[1]), ag=[[133.05,-33.6],[133.0,-26],[132.9,-19.2]];
    for(var s2=0;s2<ag.length-1;s2++){ var a2=ag[s2], b2=ag[s2+1], L2=Math.hypot(b2[0]-a2[0],b2[1]-a2[1]), n2=Math.ceil(L2/.9);
      for(var j2=0;j2<n2;j2++){ var x2=a2[0]+(b2[0]-a2[0])*(j2+.5)/n2, z2=a2[1]+(b2[1]-a2[1])*(j2+.5)/n2; if(!liberoH(x2,z2,.55,H)) continue;
        B.dentro(x2-H[0],hS(x2,z2)-Y2-.2,z2-H[1],Math.atan2(-(b2[1]-a2[1]),b2[0]-a2[0]),function(B){ B.scatola(L2/n2+.03,.5,1.25,0,0,0,P.prato).scatola(L2/n2+.03,.03,.42,0,.5,0,P.sabbia).scatola(L2/n2+.03,.36,.12,0,.05,.68,P.prato).scatola(L2/n2+.03,.36,.12,0,.05,-.68,P.prato); }); } }
    ag.forEach(function(q){ INGOMBRI_HORTI.push([q[0],q[1],.8]); });
    filare(k,H,ag,2.3,1.05,1,1.15);
    var tor=INGOMBRI_HORTI.filter(function(q){ return Math.abs(q[0]-H[0]-2)<3 && Math.abs(q[1]-H[1]-3)<3 && q[2]===.9; })[0];
    if(tor){ var vt=[[133.9,(tor[1]+ag[1][1])/2],[tor[0]-.7,tor[1]]]; viale(B,H,vt,.3); }
    boschetto(k,H,H[0]+6,H[1]-4,4.5,14,[1,0,1],921); boschetto(k,H,H[0]+5,H[1]+7,3.5,9,[0,1],922);
  } else if(k===3){
    /* Horti Lamiani (Platner e Ashby, «Horti Lamiani»): poco a sud-est di piazza Vittorio, «numerous works of art and a few structural remains»; di L. Elio Lamia, poi di Tiberio
       e degli imperatori; vi fu deposto per un tempo il corpo di Caligola. Nessun edificio descritto: un padiglione col colonnato, come segno dei resti, forma ignota. */
    if((p=postoH(H[0],H[1],1.6,H))) padiglione(B,H,p,2.6,1.6,.8,.5,true);
    /* 27 novembre 2026: il luogo dei Lamiani si riconosce dalle «numerous works of art» trovate lì. Qui un giardino in piano, a riquadri bordati di siepe, chiuso da una
       siepe con i cipressi, e le statue sugli incroci dei viali (a parte, hortilamianistatue: si tolgono nel 537). La forma a riquadri, la siepe, il numero e il posto delle
       statue sono uno schema: la fonte dice solo che lì si trovarono molte opere d'arte. */
    var a3=.5, W3=15, D3=10, nx3=5, nz3=3, i3, j3;      // i riquadri bordati di siepe e la siepe di cinta stanno in hortilamianiriquadri (27 novembre 2026): si perdono dopo l'abbandono
    for(i3=0;i3<=nx3;i3++) viale(B,H,[inMondo(H[0],H[1],a3,-W3/2+W3*i3/nx3,-D3/2-.3),inMondo(H[0],H[1],a3,-W3/2+W3*i3/nx3,D3/2+.3)],.3);
    for(j3=0;j3<=nz3;j3++) viale(B,H,[inMondo(H[0],H[1],a3,-W3/2-.3,-D3/2+D3*j3/nz3),inMondo(H[0],H[1],a3,W3/2+.3,-D3/2+D3*j3/nz3)],.3);
    for(i3=0;i3<=nx3;i3++) for(j3=0;j3<=nz3;j3++){ var s3=inMondo(H[0],H[1],a3,-W3/2+W3*i3/nx3,-D3/2+D3*j3/nz3); if(liberoH(s3[0],s3[1],.15,H)) STATUE_LAMIA.push([s3[0],s3[1],a3+(i3<nx3/2?PI/2:-PI/2)]); }
    filare(k,H,rett(H[0],H[1],W3+2.6,D3+2.6,a3),1.1,0,0,1);
    boschetto(k,H,H[0]+inMondo(0,0,a3,0,7.8)[0],H[1]+inMondo(0,0,a3,0,7.8)[1],2.5,6,[3],931); boschetto(k,H,H[0]-inMondo(0,0,a3,0,7.8)[0],H[1]-inMondo(0,0,a3,0,7.8)[1],2.5,6,[3],932);
  } else if(k===5){
    /* Horti di Lucullo (Platner e Ashby, «Horti Luculliani»): sopra il punto dove l'acqua Vergine esce dal colle, presso Capo le Case; di Lucullo verso il 60 a.C., poi di Valerio
       Asiatico, poi di Messalina, che vi fu uccisa; «among the richest of the imperial properties»; «these horti were very beautiful», e una sala si chiamava Apollo.
       Qui la sala, forma ignota. Nel modello il cerchio del giardino sta più a nord-est del luogo vero. */
    /* 27 novembre 2026: sul pendio occidentale del Pincio (a ovest il confine stava «on the slope of the hill above the Due Macelli», a est la strada della porta Salutare).
       La sala in alto, rivolta a ovest verso il Campo Marzio, e da lì un lungo viale diritto che scende il pendio fra due file di cipressi; un muro sul lato della strada.
       La fonte dà solo il nome della sala, Apollo: posto, forma e orientamento della sala, viale, cipressi e muro sono uno schema; i pini a gruppi una scelta. */
    var p5=postoH(H[0]+4.2,H[1]-.5,1.8,H);
    if(p5){ padiglione(B,H,p5,3,1.8,1,-PI/2,true);
      var asse5=[[p5[0]-1.5,p5[1]],[H[0]-R+.8,p5[1]+.6]]; viale(B,H,asse5,.5); filare(k,H,asse5,1,.75,0,1.15);
      var bel=[[p5[0]-1.9,p5[1]-R*.55],[p5[0]-1.9,p5[1]+R*.55]]; viale(B,H,bel,.3); }
    muroLinea(B,H,[[H[0]+R*.62,H[1]-R*.72],[H[0]+R*.84,H[1]-R*.35],[H[0]+R*.9,H[1]],[H[0]+R*.84,H[1]+R*.35],[H[0]+R*.62,H[1]+R*.72]],.4,P.tufo,.1);
    boschetto(k,H,H[0]-2,H[1]-7,4,14,[1,1,3],951); boschetto(k,H,H[0]-2,H[1]+7,4,14,[1,1,3],952);
  } else if(k===4){
    /* Horti Liciniani: luogo ignoto; nel modello attorno al ninfeo di Minerva Medica, che alcuni attribuiscono a questi horti «without adequate reason» (Platner e Ashby,
       Nymphaeum 2). 27 novembre 2026: la sala decagona in alto, un viale largo che scende il pendio verso sud-est e, ai lati, un uliveto a quinconce; muro di mattoni sul giro
       in alto. Tutto è uno schema: la fonte non dice nulla del giardino. Gli ulivi una scelta. */
    var mm=[220.27,-16.27], d4=[.62,.78], perp=[-d4[1],d4[0]];
    var ax4=[[mm[0]+d4[0]*2.4,mm[1]+d4[1]*2.4],[mm[0]+d4[0]*20,mm[1]+d4[1]*20]]; viale(B,H,ax4,.55); filare(k,H,ax4,1.2,.75,1,1.1);
    [-1,1].forEach(function(q){ for(var u4=1;u4<9;u4++) for(var w4=1;w4<6;w4++){ var x4=H[0]+d4[0]*(u4*1.35-4)+perp[0]*q*(w4*1.35+.35*(u4%2)), z4=H[1]+d4[1]*(u4*1.35-4)+perp[1]*q*(w4*1.35+.35*(u4%2)); pianta(k,H,x4,z4,2,.95); } });
    muroLinea(B,H,(function(){ var g=[]; for(var q=0;q<=14;q++){ var a=Math.atan2(-d4[1],-d4[0])-1.3+2.6*q/14; g.push([H[0]+(R-.9)*Math.cos(a),H[1]+(R-.9)*Math.sin(a)]); } return g; })(),.35,P.mattone,.12);
  } else if(k===6){
    /* Horti Spei Veteris: «mentioned only once» (Storia Augusta, Elagabalo 13), presso Spes Vetus, «the district just inside the later Porta Praenestina, where several
       aqueducts met», «the highest point on the east side of the city» (Platner e Ashby). Lanciani (Ruins and Excavations, 1897, pp. 395-400, letto il 5 dicembre 2026) li
       identifica con gli horti Variani, il parco della famiglia di Elagabalo fra l'acquedotto Claudio e l'anfiteatro Castrense, con il circo, il palazzo (poi Sessoriano)
       e le terme: Platner cita la stessa lettura con un «cf., however». 5 dicembre 2026: tolto il bosco di lecci e il viale diritto che lo attraversava e usciva dal giro
       (l'utente: «Questi horti sono disegnati bene?»). Ora il giardino è la parte ovest del parco del palazzo: il viale entra dal palazzo, a est (voce hortisessoriani,
       che disegna il resto del parco e i viali verso il circo, l'anfiteatro e la via Labicana), e finisce in un prato tondo cinto di cipressi; pini e lecci a gruppi
       ai lati. Viali, prato, alberi e specie sono uno schema: la fonte non descrive il giardino. */
    var Y6=quota(H[0],H[1]), e6=[H[0]+R-.9,H[1]-1], c6=[H[0]+1.9,H[1]-.45];
    viale(B,H,[e6,c6],.38);                                                                       // dal palazzo (a est) al prato
    B.dentro(0,hS(H[0]+.3,H[1]-.2)-Y6-.08,0,0,function(B){ B.cilindro(1.9,.1,.3,0,-.2,P.prato,1.9,20); });      // il prato tondo
    for(var q6=0;q6<12;q6++){ var a6=q6/12*6.283+.26; if(Math.abs(a6-6.283)<.4||a6<.4) continue; pianta(k,H,H[0]+.3+2.35*Math.cos(a6),H[1]-.2+2.35*Math.sin(a6),0,.95); }      // i cipressi attorno al prato, lasciando libero l'arrivo del viale
    filare(k,H,[e6,c6],1.1,.62,0,.9);                                                             // cipressi lungo il viale
    boschetto(k,H,H[0]-3.2,H[1]-4.4,2.9,16,[1,1,3],961); boschetto(k,H,H[0]-3.6,H[1]+4.2,3,16,[3,1,3],962); boschetto(k,H,H[0]+4.6,H[1]+4.6,2.2,9,[1,3],963);      // pini e lecci a gruppi
  } else if(k===7){
    /* Horti di Cesare (Platner e Ashby, Caesaris 2): sulla riva destra, «from a point near the porta Portuensis southwards along the via Portuensis»; lasciati al popolo
       romano. Il terreno scende verso il Tevere. 27 novembre 2026: un giardino pubblico in lunghezza, con tre viali paralleli alla via Portuense e viali di traverso, le file
       di pioppi bianchi verso il fiume e di pini lungo la strada, una siepe sul lato della strada. Tutto è uno schema: la fonte non descrive il giardino. */
    var t7, tb=0, dm=1e9; for(t7=0;t7<=400;t7++){ var pf=RM.curvaFiume.getPoint(t7/400), dd=Math.hypot(pf.x-H[0],pf.z-H[1]); if(dd<dm){ dm=dd; tb=t7/400; } }
    var tg=RM.curvaFiume.getTangent(tb), dx7=[tg.x/Math.hypot(tg.x,tg.z),tg.z/Math.hypot(tg.x,tg.z)], pz7=[-dx7[1],dx7[0]], sg=hS(H[0]+pz7[0]*5,H[1]+pz7[1]*5)<hS(H[0]-pz7[0]*5,H[1]-pz7[1]*5)?1:-1;      // la via Portuense corre lungo la riva: i viali vanno come il fiume nel punto più vicino; sg: il lato più basso, verso il fiume
    [-4,0,4].forEach(function(o7,i){ var o=o7*sg, l=[[H[0]+pz7[0]*o-dx7[0]*R,H[1]+pz7[1]*o-dx7[1]*R],[H[0]+pz7[0]*o+dx7[0]*R,H[1]+pz7[1]*o+dx7[1]*R]]; viale(B,H,l,i===1?.45:.3); filare(k,H,l,1.25,.6,i===0?1:i===1?0:4,1.05); });
    [-6,-2,2,6].forEach(function(o7){ viale(B,H,[[H[0]+dx7[0]*o7-pz7[0]*7,H[1]+dx7[1]*o7-pz7[1]*7],[H[0]+dx7[0]*o7+pz7[0]*7,H[1]+dx7[1]*o7+pz7[1]*7]],.25); });
    var o8=-7.6*sg; muroLinea(B,H,[[H[0]+pz7[0]*o8-dx7[0]*R,H[1]+pz7[1]*o8-dx7[1]*R],[H[0]+pz7[0]*o8+dx7[0]*R,H[1]+pz7[1]*o8+dx7[1]*R]],.18,P.chioma,.22);      // la siepe sul lato della strada
  }
  /* fino al 26 novembre 2026 qui c'era per tutti lo stesso disegno: viale ad anello, croce di viali, quattro aiuole e il muro sul giro (aiuole() e recinto(), non più usate) */
}

/* ---------- messa in scena ---------- */
var riquadro=document.getElementById('scena').parentNode;
var etichette=document.createElement('div'); etichette.className='etichette3d'; riquadro.appendChild(etichette);
function globale(o,lx,lz){ var c=Math.cos(o.ry||0), s=Math.sin(o.ry||0); return [o.x+lx*c+lz*s, o.z-lx*s+lz*c]; }
/* prima le zone: sotto ogni monumento il terreno si spiana alla quota del suo centro; poi si posa il suolo */
var PENDIO={circonerone:1,circoneronenord:1,necropolivaticana:1,rotondavaticana:1,campanilepietro:1,monasteripietro:1,porticopietro:1,scholae:1,leonine:1,mulini:1,monasteripietro2:1,andreapietro:1,petronilla:1,episcopiapietro:1,scholae2:1,obeliscovaticano:1,ospizionaumachia:1};        // complessi che seguono il pendio: niente terrazza
['orologio','castrapretorio','castrapretoriorasa','foroboario','esquilino','sessoriano','varianodentro','varianofuori','campidoglio'].forEach(function(k){ PENDIO[k]=1; });
['magnamater','tiberiana','domusaugustana'].forEach(function(k){ PENDIO[k]=1; });      // domusaugustana (28 novembre 2026): la sua zona copre il pendio sotto le arcate di Severo e deve solo tenere lontane le case
['ercolevincitore','portuno','giano','argentari','arcogallieno','trofeimario','servianetermini','servianeaventino'].forEach(function(k){ PENDIO[k]=1; });      // 27 novembre 2026: pezzi usciti dai gruppi foroboario ed esquilino, che seguono il pendio; ognuno al piede di prima (luogo)      // 26 novembre 2026 (sera): sul pianoro del Palatino, che nel modello è la terrazza del gruppo palatino; RM.hGrezza lì sta 6 unità più in basso
['casasallustio','hortilamianistatue','hortisallustiani','hortiacilii','hortimaecenatis','hortilamiani','hortiliciniani','hortiluculliani','hortispeiveteris','horticaesaris','hortisessoriani','hortisessorianiviali','hortisessorianisentieri','hortidomitiae','hortidomitiaeviali'].forEach(function(k){ PENDIO[k]=1; });      // gli horti (26 novembre 2026): ogni pezzo sul suo terreno, senza zona (le case stanno già fuori dal cerchio di RM.HORTI)      // i gruppi dell'inventario del 22 novembre 2026: pezzi lontani, ognuno sul suo terreno
/* Piani fermi trovati dalla prova a tappeto del 27 novembre 2026 (notte): dove il suolo disegnato usciva sopra un pavimento, una gradinata o un podio. Il rettangolo è l'ingombro
   del monumento nelle sue coordinate [x, z, mezza lunghezza, mezza larghezza]; quanto usciva, in metri, nel commento */
var FERMI_TAB={pace:[[.06,.19,5.63,6.41]], olitorio:[[.05,.37,2.03,2.12]], vesta:[[3.6,1.39,4.37,2.15]], traiano:[[0,-.12,16.6,16.48,0,-.06]], massenzio:[[0,-.45,5.4,3.85]],      // pace 3,5; olitorio 0,1; vesta 0,1; traiano 0,2 (4 dicembre 2026: 6 cm sotto la quota, il cortile sta 3 cm sotto e il suolo ci usciva in 29 punti); massenzio 0,9 (29 novembre 2026: rifatto sulla pianta nuova, da x -5,4 a 5,4 e da z -4,3 a 3,4, con l'abside nord)
  apollo:[[0,.37,1.25,2.28]], bellona:[[0,.37,1.05,2.57]], termecostantino:[[0,.32,4.84,5.79]], mariamaggiore:[[1.61,0,6.57,2.02]], tempioclaudio:[[-1.54,.09,12.74,9.16]],      // apollo 1,4; bellona 0,4; termecostantino 0,3; mariamaggiore 0,3; tempioclaudio 0,6
  ottavia:[[.04,-.02,6,6.66]], pantheonpiazza:[[0,6.5,3.4,11.25,0,-.06]]};
/* Piani fermi in coordinate del mondo (28 novembre 2026; l'utente, sull'iPhone: «Il terreno dentro la Septa Iulia», e una macchia di terreno dentro la pista del circo Variano).
   Prova a tappeto con raggi dall'alto su tutti i monumenti negli anni 235, 412 e 800 (src/prove/difetti-28nov/piani.js): il terreno disegnato usciva sopra la superficie più alta
   del monumento in undici voci (la Castra rasa solo nell'800). Qui un rettangolo per ognuna, [x0, x1, z0, z1, quota]: il rettangolo dei punti trovati allargato di 6 m, la quota del piano più basso trovato
   lì meno 40 cm. Vale anche per i monumenti che seguono il pendio (Castra, circo Variano, horti), che non hanno una quota propria. Fra parentesi, quanto usciva.
   Non c'è il punto degli horti Acilii: abbassare il pendio lì farebbe una buca di 60 m nel fianco del Pincio; era l'emiciclo posato a metà sul pendio, e dal 29 novembre 2026 sta sul pianoro (horti()). Se un monumento cambia quota o pianta,
   questi numeri vanno rifatti con la prova */
var FERMI_MONDO={tito:[70.6,72.8,5.9,9.1,3.30], venere:[40.7,45.9,15.8,26.0,2.16], testaccio:[-89.5,-75.3,171.2,197.4,.03], castrapretorio:[177.3,190.5,-176.2,-159.0,7.69],      // tito 3,7 m; venere 3,1; testaccio 2,3; castra 1,8
  argentina:[-73.2,-69.0,-36.3,-28.1,1.57], iseo:[-48.2,-47.0,-73.2,-68.0,2.18], saepta:[-60.1,-55.9,-73.1,-51.9,1.99], hortisallustiani:[71.5,79.7,-161.5,-154.3,9.21], castrapretoriorasa:[159.4,160.6,-162.2,-161.0,8.54]};      // castra rasi (dal 313) 0,6; argentina 1,6; iseo 0,8; saepta 1,6; circo Variano 1,6; horti Sallustiani 1,3
/* 4 dicembre 2026 (collaudo, piani.suoloSopra): gli altri punti dove il suolo disegnato usciva sopra il piano di un monumento, quasi tutti di 1-4 cm (la maglia del suolo, una cella
   ogni 45 m, passa sopra un pavimento basso fra due vertici). Stessa regola: il rettangolo dei punti trovati allargato di 3,5 m (di 50 cm dove il punto è uno solo sull'orlo del monumento: un rettangolo più largo uscirebbe dalla pianta), la quota del piano più basso lì meno 40 cm.
   Fra parentesi, quanto usciva. Se un monumento cambia quota o pianta, vanno rifatti con src/collaudo (o la prova src/prove/suolo-4dic) */
[['forotraiano',-14.99,-14.29,-42.95,-42.25,.91],['augustana',14.985,15.685,66.876,67.576,4.76],['titoovest',63.08,64.78,5.9,7.1,3.30],['balbo',-49.62,-48.42,-25.42,-23.22,1.26],      // foro di Traiano (1 cm); Domus Augustana, il piede delle arcate di Severo verso il Circo (48); terme di Tito, lato ovest (2); Balbo (1)
  ['orologio',-56.58,-55.88,-109.74,-109.04,2.45],['arapacis',-51.26,-50.06,-121.35,-120.15,2.42],['piramide',-38.45,-34.75,176.27,179.97,.36],['castrapretorio2',190.12,190.25,-144.94,-144.84,7.78],      // orologio (0,5); Ara Pacis (3); piramide Cestia (2); Castra, angolo est (1 nel 300, 8 nei Castra rasi)
  ['metaromuli',-185.86,-184.66,-113.76,-110.06,.56],['variano2',264.3,267,46.41,50.11,5.94],['sulpicio',107.05,107.15,-202.96,-202.86,10.05],      // Meta Romuli (2); circo Variano, i carceres (4); sepolcro di Sulpicio Massimo (2, nel 235). Ercole Vincitore (5) no: il piano abbassava anche la via accanto a Portuno
  ['emilia',1.6,11.7,-4.3,1.6,.75],['regia',9.47,9.57,5.47,5.57,.75],['titonord',62.85,73.15,3.35,5.6,3.30]].forEach(function(r){ FERMI_MONDO[r[0]+'4dic']=r.slice(1); });      // basilica Emilia in rovina nel 410 (1); un pezzo presso la Regia nell'800 (1). Horti Spei Veteris (1) no: il piano abbassava il suolo sotto tre alberi, che restavano sospesi di 50 cm
Object.keys(FERMI_MONDO).forEach(function(k){ var r=FERMI_MONDO[k]; (RM.pianiFermi||(RM.pianiFermi=[])).push([(r[0]+r[1])/2,(r[2]+r[3])/2,1,0,(r[1]-r[0])/2,(r[3]-r[2])/2,r[4]]); });
/* Circo Variano (4 dicembre 2026; l'utente, con una cattura: «un circo semi interrato?»). Il rettangolo di FERMI_MONDO era quello del 28 novembre mattina, diritto e sul posto vecchio:
   lo stesso giorno il circo è stato spostato e girato (VARIANO), e il rettangolo ne copriva solo un pezzo. Ora è girato col circo e lo copre tutto (35 x 13 unità); la pista sta a
   6,04 (raggi verticali su 385 punti: il suolo usciva di 1-3 cm in 34), il piano 40 cm sotto. Se il circo cambia posto o quota, va rifatto */
(RM.pianiFermi||(RM.pianiFermi=[])).push([VARIANO.x-1.6*Math.cos(VARIANO.ry),VARIANO.z+1.6*Math.sin(VARIANO.ry),Math.cos(VARIANO.ry),Math.sin(VARIANO.ry),28.2,6.5,VARIANO_PF]);      // 10 dicembre 2026 (Sessorio, punto 6): la curva 1,8 più a ovest (VAR_XF): da -29,8 a 26,6 lungo l'asse (prima centro -0,7 e metà 29,1)      // giro B bis (6 dicembre 2026): il circo nuovo, dai carceres (x -29,65) alla curva (28,25); la quota la misura il collaudo (VARIANO_PF, accanto a VARIANO)
RM.pianiFermi.push([6.49,-1.39,Math.cos(-.569),Math.sin(-.569),4.97,1.35,.75]);      // basilica Emilia (giro 2 ter): il piano fermo anche sugli assi della basilica, che il rettangolo emilia4dic, fatto sugli assi del mondo, non copre agli angoli
/* (FERMI_TAB, ultima riga) ottavia 2; piazza del Pantheon 0,5: qui il suolo scende 60 cm sotto il piano del Pantheon, perché il lastricato della piazza sta 30 cm sotto quel piano e il suolo lo copriva (raggi verticali: a meno di 2 mm in cinque punti) */
M.forEach(function(o){
  var h=PENDIO[o.id]?null:RM.hGrezza(o.x,o.z)-.05; o.quota=h;
  var st=D.MONUMENTI&&D.MONUMENTI[o.id], dal=st&&st[0][1]==='assente'&&st.length>1?(D.CANTIERI&&D.CANTIERI[o.id]?D.CANTIERI[o.id]-1:st[1][0]-8):0;      // monumento non ancora costruito: fino all'apertura del cantiere (otto anni prima) sul sito ci sono case (js/citta.js)
  (o.zone||[]).forEach(function(q){ var p=globale(o,q[0],q[1]), z={x:p[0],z:p[1],r:q[2],h:h,dal:dal,mon:o.id};      // mon (3 dicembre 2026): di chi è la zona, per il suolo battuto attorno ai monumenti in uso (statoVieMon in js/citta.js)
    if(q[3]!=null) z.t=q[3];                                                                     // [x, z, raggio, sfumatura]: la sfumatura sottile per le piattaforme murate (RM.h in js/base.js)
    if(o.tardi){ z.tardi=true; z.h=null; }      // 5 dicembre 2026: un monumento aggiunto dopo che le case hanno preso il rango (esclusioni tardive di js/citta.js) non spiana il terreno: RM.h cambierebbe la tenuta delle case vicine e l'ordine di tutte; per il piano si usa fermo
    if(q[2] instanceof Array){ var gz=(o.ry||0)+(q[4]||0); z.r=0; z.a=q[2][0]; z.b=q[2][1]; z.c=Math.cos(gz); z.s=Math.sin(gz); z.R=Math.hypot(z.a,z.b); }      // [x, z, [mezza larghezza, mezza profondità], sfumatura, rotazione in più]: un rettangolo girato col monumento
    RM.zone.push(z); });
  (o.libere||[]).forEach(function(q){ var p=globale(o,q[0],q[1]), z={x:p[0],z:p[1],r:q[2],h:null,dal:dal,tardi:!!o.tardi}; if(q[3]!=null) z.t=q[3]; if(o.tardi) z.mon=o.id;      // 29 novembre 2026: zone senza case che non spianano il terreno (h nullo: RM.h le salta); stessa forma delle zone. Servono dove le case, girate, toccano con un angolo il muro della piattaforma: libero() di js/citta.js tiene il centro della casa a 2,4 unità dal bordo, meno della mezza diagonale di una casa (fino a 3,75)
    if(q[2] instanceof Array){ var gz=(o.ry||0)+(q[4]||0); z.r=0; z.a=q[2][0]; z.b=q[2][1]; z.c=Math.cos(gz); z.s=Math.sin(gz); z.R=Math.hypot(z.a,z.b); }
    RM.zone.push(z); });
  if(o.lunga){ var n=Math.ceil(o.lunga[0]/o.lunga[1]); for(var i=0;i<n;i++){ var p=globale(o,((i+.5)/n-.5)*o.lunga[0],0); RM.zone.push({x:p[0],z:p[1],r:o.lunga[1],h:h}); } }
  var fe=o.fermo||FERMI_TAB[o.id], hf=o.come?(M.filter(function(p){ return p.id===o.come; })[0]||{}).quota:h;      // i pezzi con come poggiano sul piano del complesso
  if(fe&&hf!=null) fe.forEach(function(q){ var p=globale(o,q[0],q[1]), g=(o.ry||0)+(q[4]||0); (RM.pianiFermi||(RM.pianiFermi=[])).push([p[0],p[1],Math.cos(g),Math.sin(g),q[2],q[3],hf+(q[5]||0)]); });      // fermo: [x, z, mezza lunghezza, mezza larghezza, rotazione in più, quota in più]: la pianta dove la maglia del suolo non deve salire sopra il piano (posaSuolo in js/base.js)
});
/* dove una strada passa sotto un arco si stringe alla luce del fornice: [x, z, raggio, mezza larghezza] (24 novembre 2026: con strade larghe 16 m e fornici di 5 o 6, anche un arco
   ben centrato sembrava stare «accanto» alla strada) */
RM.strozzature=[[-34.91,-75.76,2,.35,null,700,null,.27,.55],[-48,-117.8,2,.4,null,null,null,.25,9],[-30.99,-63.2,2,.35,293,null,null,.25,9],[133.07,-36.43,1.6,.34,null,null,null,.17,9],[27.2,20.15,1.6,.25,null,null,null,.2,9],[81.86,76.56,1.4,.19],[-110.9,-9.2,1.6,.25,367,null,null,.2,9],[-155.49,-94.14,1.6,.26,381,null,null,.25,.6],[-7.53,.64,.9,.3]];      // 5 dicembre 2026 (giro 3 ter): ottavo e nono valore, mezza profondità dell'arco lungo la via e mezza larghezza di ciò che copre la via (stradeIncroci in js/base.js); 9 = l'arco è largo quanto la via o più, e la via non si stringe. Claudio, Portogallo e Arcus Novus allargati a 16,6 m perché le fonti li dicono sopra la via («spanned», «over the via Lata»); Graziano non sta sulla via (la via 7 gli passa accanto a 9 m: prima vi si stringeva lo stesso) e resta com'era: la mezza larghezza del fornice (quarto valore, per carri e collaudo) segue i fornici nuovi      // Claudio, Portogallo, Arcus Novus, Gallieno (fornice di 7,30 dal 27 novembre 2026), Tito, Dolabella (Costantino tolto il 27 novembre 2026: la strada gli passa accanto, si veda l'arco), Valentiniano (ponte Aurelio), Graziano (ponte Elio); l'ultima, 27 novembre 2026 (sera), la via accanto all'arco di Tiberio: Platner e Ashby, Arcus Tiberii, «on the north side of the Sacra Via, which was made narrower at this point by having its curb bent toward the south»; di quanto, la fonte non lo dice (qui 3 m)
/* 5 dicembre 2026 (giro A, riserva 625): la via 7 ora arriva al ponte Elio diritta sul suo asse e passa sotto l'arco di Graziano (src/roma/genera.mjs): l'arco stringe la via al suo
   fornice dal 381, con la via piena fino alle facce dei piloni (nono valore .6, mezza larghezza dell'arco); quel che dice la riga qui sopra su Graziano non vale più */
RM.strozzature.push([16.125,-11.718,1.5,.22,null,null,null,.15,9],[5.085,-6.328,1,.27,null,null,null,.15,9]);      // 4 dicembre 2026 (giro 2): spostati col foro di Nerva      // 29 novembre 2026: i due archi verso il Foro a 11,5 m dall'asse (prima 7), la via nell'arco ovest      // 28 novembre 2026: l'Argileto nell'arco a est del tempio di Minerva (largo 5 m) e la via dal Foro nel fornice ovest del lato sud-ovest (6 m); foro di Nerva, più sopra
RM.strozzature.push([133.7,208.03,1.6,.267,null,null,null,.22,.267]);      // 4 dicembre 2026 (riserva 484): l'Appia passa sotto l'arco di Druso, la campata dell'Antoniniano (js/mura.js, linea 4, tipo 'w'); prima vi passava larga 16 m e le due pile stavano sulla carreggiata. «The archway is 7.21 metres high, 5.34 wide and 5.61 deep» (Platner e Ashby, Arcus Drusi, in src/testi/topografia-fonti.md)
RM.strozzature.push([-22,-37,3,.45,null,null,'via']);      // 4 dicembre 2026: il settimo valore 'via' dice al collaudo che qui la via si stringe da sé, senza un arco      // 28 novembre 2026: la via Lata comincia larga quanto il clivo Argentario (9 m) e arriva ai suoi 16 m in 30 m: prima i due nastri si toccavano sfalsati
/* Le porte delle mura di Aureliano (28 novembre 2026): dove una strada taglia la cinta (prima in js/mura.js, che ora legge RM.portePosti), col nome antico e la mezza larghezza
   della strada sotto i fornici. I nomi: Platner e Ashby, le voci delle singole porte (frasi in src/testi/topografia-fonti.md, «Le porte delle mura, una per una»); il punto
   viene da OpenStreetMap (RM_TOPO.porte) o, per Aurelia e Prenestina, dal solo incrocio con la strada. Le porte senza strada (Pinciana, Metronia) stanno sul punto di OpenStreetMap. */
(function(){
  var M2=RM.MURA, posti=[];
  function sulFiume(j){ var p=M2[j], q=M2[(j+1)%M2.length]; return RM.distFiume((p[0]+q[0])/2,(p[1]+q[1])/2)<2.5; }
  /* 3 dicembre 2026: RM.MURA ora è il tracciato fine dei resti, che presso le porte gira attorno alle torri; il verso della porta si prende dalla corda di 50 m che la attraversa
     (25 m per parte lungo la cinta), non dal lato corto su cui cade: se no porte come la Tiburtina o la Pinciana si giravano di 30-50 gradi rispetto al muro */
  var lungoM=[0]; for(var q0=1;q0<=M2.length;q0++){ var a0=M2[q0-1], b0=M2[q0%M2.length]; lungoM.push(lungoM[q0-1]+Math.hypot(b0[0]-a0[0],b0[1]-a0[1])); }
  function suLinea(s){ var tot=lungoM[M2.length], lo=0; s=((s%tot)+tot)%tot; while(lo<M2.length-1&&lungoM[lo+1]<=s) lo++; var p=M2[lo], q=M2[(lo+1)%M2.length], t=(s-lungoM[lo])/((lungoM[lo+1]-lungoM[lo])||1); return [p[0]+(q[0]-p[0])*t, p[1]+(q[1]-p[1])*t]; }
  function versoLungo(x,z,j){ var a=M2[j], s=lungoM[j]+Math.hypot(x-a[0],z-a[1]), A=suLinea(s-2.5), B=suLinea(s+2.5); return Math.atan2(-(B[1]-A[1]),B[0]-A[0]); }
  /* La strada deve entrare nel fornice (3 dicembre 2026, correzione): dove la corda di 50 m sta più di sbieco sulla strada del lato del tracciato di prima (RM_TOPO.muraPassi),
     come a porta Aurelia, che sta sull'angolo fra il muro che sale da porta Portuense e il tratto che prosegue diritto a nord (Richmond, p. 221), e a porta Settimiana, il verso
     è quello, fra il lato di prima e i lati del tracciato fine attorno alla porta, che sta più vicino alla perpendicolare alla strada. Altrove resta la corda. */
  var MP=(window.RM_TOPO||{}).muraPassi;
  function versoLato(P,k){ var a=P[k], b=P[(k+1)%P.length]; return Math.atan2(-(b[1]-a[1]),b[0]-a[0]); }
  function incidenza(ang,r){ var L=Math.hypot(r[0],r[1])||1; return Math.acos(Math.min(1,Math.abs(Math.cos(ang)*r[0]/L-Math.sin(ang)*r[1]/L)))*180/Math.PI; }      // gradi fra muro e strada: 90 = la strada entra diritta
  function versoPorta(x,z,j,r){ var a=versoLungo(x,z,j); if(!MP) return a;
    var kV=0, dV=1e9; for(var k=0;k<MP.length;k++){ var p=MP[k], q=MP[(k+1)%MP.length], dx=q[0]-p[0], dz=q[1]-p[1], t=Math.max(0,Math.min(1,((x-p[0])*dx+(z-p[1])*dz)/((dx*dx+dz*dz)||1))), d=Math.hypot(p[0]+dx*t-x,p[1]+dz*t-z); if(d<dV){ dV=d; kV=k; } }
    var aV=versoLato(MP,kV); if(incidenza(a,r)>=incidenza(aV,r)) return a;
    return [aV,versoLato(M2,(j-1+M2.length)%M2.length),versoLato(M2,j),versoLato(M2,(j+1)%M2.length)].reduce(function(m,c){ return incidenza(c,r)>incidenza(m,r)?c:m; },aV); }
  RM.STRADE.forEach(function(s){
    for(var i=0;i<s.length-1;i++) for(var j=0;j<M2.length;j++){
      if(sulFiume(j)) continue;
      var p=s[i], r=[s[i+1][0]-p[0],s[i+1][1]-p[1]], q=M2[j], w=M2[(j+1)%M2.length], sv=[w[0]-q[0],w[1]-q[1]], den=r[0]*sv[1]-r[1]*sv[0]; if(Math.abs(den)<1e-6) continue;
      var t=((q[0]-p[0])*sv[1]-(q[1]-p[1])*sv[0])/den, u=((q[0]-p[0])*r[1]-(q[1]-p[1])*r[0])/den; if(t<0||t>1||u<0||u>1) continue;
      var x=p[0]+r[0]*t, z=p[1]+r[1]*t; if(posti.some(function(o){ return Math.hypot(o.x-x,o.z-z)<6; })) continue;      // una strada che taglia la cinta su uno spigolo darebbe due porte (25 novembre 2026: da 3 a 6 unità)
      posti.push({x:x, z:z, ang:versoPorta(x,z,j,r), flaminia:Math.hypot(x+74,z+211)<15, lato:j});
    }
  });
  /* senza strada: la Pinciana («originally a postern», poi porta con Onorio, chiusa nel IX secolo) e la Metronia («in origin only a postern, as it has no towers»); il punto di
     OpenStreetMap portato sul lato più vicino della cinta */
  var TP=(window.RM_TOPO||{}).porte||{};
  ['Porta Pinciana','Porta Metronia'].forEach(function(n){ var g=TP[n]; if(!g) return; var best=null;
    for(var j=0;j<M2.length;j++){ if(sulFiume(j)) continue; var a=M2[j], b=M2[(j+1)%M2.length], dx=b[0]-a[0], dz=b[1]-a[1], L2=dx*dx+dz*dz, t=Math.max(0,Math.min(1,((g[0]-a[0])*dx+(g[1]-a[1])*dz)/L2)), x=a[0]+dx*t, z=a[1]+dz*t, d=Math.hypot(x-g[0],z-g[1]);
      if(!best||d<best.d) best={d:d,x:x,z:z,ang:versoLungo(x,z,j),lato:j}; }
    if(best) posti.push({x:best.x, z:best.z, ang:best.ang, lato:best.lato, senzaStrada:true}); });
  /* giro 3 (4 dicembre 2026): tre porte senza strada nel modello, dai capitoli di Richmond 1930 sulle porte (frasi in src/testi/topografia-fonti.md, «Giro 3»). Chiusa: «on the south
     side of the Caserma Castro Pretorio», «in an angle» (Audebert): qui 10 m a sud dell'angolo della cinta sotto i Castra; Ardeatina: «between the twelfth and thirteenth towers west
     of Porta Appia», sul punto di OpenStreetMap; Ostiense Ovest: demolita nel 1888, a ovest della piramide, «just to one side of a salient angle»: il punto è una scelta */
  [[181.85,-123.15],[97.8,214],[-56.2,191],[103.8,213.73]].forEach(function(g){ var best=null;      // giro 3 ter (5 dicembre 2026): la quarta è la posterula di Vigna Casali, «in the eleventh curtain west of Porta Appia» (Richmond p. 232): 65 m di cinta a est di porta Ardeatina, che sta fra la dodicesima e la tredicesima torre; il punto è una stima
    for(var j=0;j<M2.length;j++){ if(sulFiume(j)) continue; var a=M2[j], b=M2[(j+1)%M2.length], dx=b[0]-a[0], dz=b[1]-a[1], L2=dx*dx+dz*dz, t=Math.max(0,Math.min(1,((g[0]-a[0])*dx+(g[1]-a[1])*dz)/L2)), x=a[0]+dx*t, z=a[1]+dz*t, d=Math.hypot(x-g[0],z-g[1]);
      if(!best||d<best.d) best={d:d,x:x,z:z,ang:versoLungo(x,z,j),lato:j}; }
    if(best) posti.push({x:best.x, z:best.z, ang:best.ang, lato:best.lato, senzaStrada:true}); });
  /* nome e mezza larghezza della strada nel fornice (unità di 10 m): [x, z del punto, id, nome, mezza larghezza o 0 se non c'è strada] */
  var NOMI=[[-77.2,-211.3,'portaflaminia','Porta Flaminia',.22],      // 1 dicembre 2026: Flaminia .22 (prima .45): dal 402 un fornice solo di circa 4 m (Todd p. 61), come all'Appia
[134.4,211.2,'portaappia','Porta Appia',.26],[-32.1,175.7,'portaostiense','Porta Ostiense',.24],
    [-198,45.5,'portaaurelia','Porta Aurelia',.19],[207.7,-55.3,'portatiburtina','Porta Tiburtina',.23],[248.8,9.7,'portaprenestina','Porta Prenestina',.6],
    [139.4,-178.7,'portanomentana','Porta Nomentana',.19],[-155.7,-97.8,'portasanpietro','Porta di San Pietro',.19],[141.9,179.1,'portalatina','Porta Latina',.19],
    [-94.3,95.9,'portaportuense','Porta Portuense',.45],[-145.8,3,'portasettimiana','Porta Settimiana',.16],[106.2,-202.7,'portasalaria','Porta Salaria',.19],
    [194.4,76.3,'portaasinaria','Porta Asinaria',.19],[25.5,-188.6,'portapinciana','Porta Pinciana',0],[110.5,113.1,'portametronia','Porta Metronia',0],
    [181.85,-123.15,'portachiusa','Porta Chiusa',0],[97.8,214,'portaardeatina','Porta Ardeatina',0],[-56.2,191,'portaostienseovest','Porta Ostiense Ovest',0],[103.8,213.73,'posterulacasali','Posterula di Vigna Casali',0]];      // giro 3: le tre porte senza strada
  posti.forEach(function(o){ var best=null, bd=1e9; NOMI.forEach(function(n){ var d=Math.hypot(n[0]-o.x,n[1]-o.z); if(d<bd){ bd=d; best=n; } });
    if(best&&bd<8){ o.id=best[2]; o.nome=best[3]; o.luce=best[4]; } });
  RM.portePosti=posti;
  posti.forEach(function(o){ if(o.luce&&!o.senzaStrada) RM.strozzature.push([o.x,o.z,2,o.luce].concat(o.id==='portaprenestina'||o.id==='portatiburtina'?[null,null,null,.2,o.luce]:[271,null,null,.2,9])); });      // 5 dicembre 2026 (giro 3 ter): la via passa piena sotto torri e mura; negli archi degli acquedotti (Prenestina, Tiburtina) si stringe sulla faccia      // la strada sta dentro i fornici; dal 4 dicembre 2026 solo dal 271, con le mura, salvo porta Maggiore e porta Tiburtina, che sono archi degli acquedotti più antichi delle mura
  posti.forEach(function(o){ if(o.id!=='portaprenestina') return; var c=Math.cos(o.ang), s=Math.sin(o.ang), lx=-.45, lz=-1.15; RM.strozzature.push([o.x+lx*c+lz*s,o.z-lx*s+lz*c,.9,.23,402,null,null,.15,9]); });      // porta Maggiore: anche l'apertura della cortina di Onorio, 11,5 m fuori dagli archi (js/mura.js)
})();
RM.muroForato=muroForato;      // per le porte delle mura (js/mura.js)
/* 9 dicembre 2026 (riserva 863): il terreno sotto l'anfiteatro Castrense. Il terreno grezzo sotto l'anello sale di 3,3 m da sud-sud-ovest a nord-nord-est e la maglia del suolo lì ha
   un vertice ogni 52 x 45 m: il piede era sepolto fino a 2,4 m a nord e sospeso fino a 0,9 m a sud-ovest. Una zona non basta (cambia la quota dell'obelisco di Antinoo e la terrazza
   dell'aula vi pesa quanto lei: prove A e B in src/design/riserve.md, 863). Qui un pezzo fine del suolo disegnato (ripianiVie in js/base.js): piano 20 cm sopra il piede dell'anello
   fin 6 m oltre l'orlo, poi in 6 m torna al terreno (12 m in tutto: l'angolo più vicino dell'aula e di Santa Croce sta a 17,7 m dall'orlo, e con 16,5 m il fondo di un muro dell'aula scendeva di 5-13 mm, perché la maglia fine ha un punto ogni 5-7 m). RM.h non cambia: case, obelisco, aula e Santa Croce restano dove erano; ciò che poggia su RM.hSuolo segue il piano.
   10 dicembre 2026 (riserva 864): la riva di 6 m faceva pieghe fino a 22° fra i triangoli fini, che la passata dei contorni disegnava come righe scure. Ora piano fino a 5 m, poi un
   raccordo largo fino a 16 m dove c'è posto, chiuso una cella fine (5,5 m) prima dell'aula e di Santa Croce, degli horti Spei Veteris e delle mura e mai più corto di 7 m; 12 passi per lato */
RM.ripianiMon=[(function(){ var o=M.filter(function(p){ return p.id==='castrense'; })[0], b=o.quota-.05+piede(CAS.x,CAS.z,3)-quota(CAS.x,CAS.z)-.05;      // b: il piede dell'anello (stesso conto di luogo nella voce castrense)
  var ca=Math.cos(2.72), sa=Math.sin(2.72), Ho=RM.HORTI[6];      // l'aula e Santa Croce (253,3; 47,6; giro 2,72): il loro ingombro nel loro riferimento, dalle maglie costruite (x da -4,40 a 5,25; z da -1,18 a 2,44; fino al punto 5 del 10 dicembre 2026 x da -3,83 a 5,13)
  function fuori(x,z){ var dx=x-253.3, dz=z-47.6, lx=dx*ca-dz*sa, lz=dx*sa+dz*ca, dA=Math.hypot(Math.max(0,-4.40-lx,lx-5.25),Math.max(0,-1.18-lz,lz-2.44));      // 10 dicembre 2026 (riserva 864): quanto il punto sta lontano dall'aula, dal giro degli horti Spei Veteris e dalle mura; (punto 5) le sale 1,19 m più a ovest, cappella e vano absidato: x da -4,40 a 5,25 (prima -3,83..5,13); z resta -1,18, la linea delle sale, che seguono il suolo: il muro SSO dell'aula di fuori sta a -1,238 ma non segue il suolo, e con -1,30 le pieghe del raccordo peggioravano (oltre 16 gradi: 3 invece di 2)
    return Math.min(dA,Math.max(0,Math.hypot(x-Ho[0],z-Ho[1])-Ho[2]),RM.distLinea(x,z,RM.MURA,true)); }      // punto 4 (10 dicembre 2026): il capo circolare della porticus NON entra qui: posa il piede sul suolo, e con lui le pieghe oltre 8 gradi fuori dal capo e dalla porticus salivano da 8 a 11 (src/prove/gsess/m3-dopoA2.txt)
  return {ellisse:{x:CAS.x, z:CAS.z, a:4.43, b:3.9, ry:CAS.ry}, quota:b+.02, m:.5, D:1.6, Dmin:.7, fuori:fuori, cella:.55, passi:12, x0:CAS.x-4.5, x1:CAS.x+4.5, z0:CAS.z-4.5, z1:CAS.z+4.5}; })()];
RM.posa();
var perId={};
/* Il piano di un complesso (4 dicembre 2026): le facce orizzontali del complesso, in coordinate del mondo e per cella di 1 unità; dice se un punto (X, Z) alla quota y
   (della geometria: un monumento con come: ha la stessa base del complesso) sta su una di esse. Un fondo posato sul piano del complesso, o dentro un suo fondo
   nello stesso piano, non si vede: da sotto resta il fondo del complesso */
var PIANI_COME={}, nAlza=0;
function pianoCome(p){
  if(!p||!p.g) return null; if(PIANI_COME[p.id]) return PIANI_COME[p.id];
  var A=p.g.geometry.attributes.position.array, gx=p.g.position.x, gz=p.g.position.z, c=Math.cos(p.ry||0), s=Math.sin(p.ry||0), G={}, t, k;
  for(t=0;t<A.length;t+=9){ if(Math.abs(A[t+1]-A[t+4])>1e-4||Math.abs(A[t+1]-A[t+7])>1e-4) continue;
    var q=[]; for(k=0;k<3;k++){ var x=A[t+3*k], z=A[t+3*k+2]; q.push(gx+x*c+z*s, gz-x*s+z*c); } q.push(A[t+1]);
    var x0=Math.floor(Math.min(q[0],q[2],q[4])), x1=Math.floor(Math.max(q[0],q[2],q[4])), z0=Math.floor(Math.min(q[1],q[3],q[5])), z1=Math.floor(Math.max(q[1],q[3],q[5])), i, j;
    for(i=x0;i<=x1;i++) for(j=z0;j<=z1;j++) (G[i+','+j]||(G[i+','+j]=[])).push(q); }
  return PIANI_COME[p.id]=function(X,Z,y){ return (G[Math.floor(X)+','+Math.floor(Z)]||[]).some(function(q){ if(Math.abs(q[6]-y)>.004) return false; var d=(q[3]-q[5])*(q[0]-q[4])+(q[4]-q[2])*(q[1]-q[5]); if(Math.abs(d)<1e-12) return false;
    var l1=((q[3]-q[5])*(X-q[4])+(q[4]-q[2])*(Z-q[5]))/d, l2=((q[5]-q[1])*(X-q[4])+(q[0]-q[4])*(Z-q[5]))/d; return l1>-1e-4&&l2>-1e-4&&1-l1-l2>-1e-4; }); };
}
/* 5 dicembre 2026 (giro 3 ter; l'utente dall'iPhone: «L'arco di Tito è sospeso a mezz'aria?»): gli archi sotto cui passa una via poggiano sul lastricato o sul suolo disegnato.
   Prima l'arco di Tito stava sul piano di Venere e Roma (come:'venere'), circa 10 m sopra la via che dal 4 dicembre (ripiani delle vie) gli passa sotto; gli altri archi stavano
   alla quota() di prima del terreno disegnato, da 1 m sepolti (Gallieno, Valentiniano) a 0,9 m sospesi (Portogallo). Ora il piede del monumento sta 20 cm sotto il punto più
   basso fra la via (RM.quotaStrada) e il suolo disegnato (RM.hSuolo) ai quattro angoli della pianta e al centro: nessun angolo resta sospeso; sui pendii gli angoli a monte
   restano sepolti quanto il dislivello. Dolabella no: la muratura dell'acquedotto sopra l'arco (js/mura.js) sta alla quota di prima e si staccherebbe. */
var SU_VIA=['arcotito','arcoportogallo','arcoclaudio','arcusnovus','arcogallieno','arcovalentiniano','arcograziano','arcotiberio'];
function suVia(o){ var bb=o.g.geometry.boundingBox, c=Math.cos(o.ry||0), s=Math.sin(o.ry||0), m=1e9, soloSuolo=o.id==='arcograziano';      // Graziano (giro A, 5 dicembre 2026): la via 7 gli passa sotto alzata fino a 1 m sul pendio di traverso; stretta al fornice, i piloni restavano sospesi 70 cm sul suolo: poggiano sul suolo
  [[bb.min.x,bb.min.z],[bb.max.x,bb.min.z],[bb.max.x,bb.max.z],[bb.min.x,bb.max.z],[0,0]].forEach(function(p){ var X=o.x+p[0]*c+p[1]*s, Z=o.z-p[0]*s+p[1]*c, q=RM.quotaStrada?RM.quotaStrada(X,Z):null, h=RM.hSuolo(X,Z); m=Math.min(m,q!=null&&!soloSuolo?Math.max(q,h):h); });
  o.g.position.y=m-.02-bb.min.y; }
/* Giro A, seconda metà (5 dicembre 2026; l'utente, con una cattura dall'alto di Balbo, portico d'Ottavia, Apollo, Bellona e Marcello: «Vedi altri monumenti senza una via di
   ingresso comunque»). Ogni monumento con un nome dichiara il suo ingresso, letto sulla sua geometria; nessun effetto sul disegno, lo usa il collaudo (classe ingressi.monumenti).
   null: nessun ingresso pubblico (sostruzioni, tombe, obelischi, statue, fontane, giardini privati, piazze che sono esse stesse un posto dove si cammina);
   'scala': i piedi delle scale registrate (RM.scale); 'giro': archi o porte tutto attorno (anfiteatri, teatri, circhi, terme, basiliche ad arcate), o una porta che il modello
   non disegna in un punto preciso; 'x+', 'x-', 'z+', 'z-': il mezzo di quel lato della pianta (le chiese fatte con chiesa() e cinqueNavate() hanno l'atrio a +x, i magazzini
   e le caserme fatte con horreum() il portale a -z); gli archi hanno 'giro' (si passa sotto da due parti, e le facce si raggiungono attorno); una lista: più ingressi, ognuno
   un lato o un punto [x, z] in coordinate del monumento */
var INGRESSI={colosseo:'giro', colosso:null, metasudans:null, circo:'giro', obelisco357:null, fori:null, castori:'scala', concordia:'scala', vespasiano:'z+', divogiulio:'scala',
  giulia:'giro', rostri:null, tabularium:null, mercatitraiano:'giro', foroaugusto:'scala', foronerva:'scala', forocesare:'scala', forotraiano:'scala', pace:'scala', marforio:null,
  regia:'giro', olitorio:'scala', saturno:'scala', colonnatraiana:null, antonino:'scala', arcoseveroforo:'giro', arcotiberio:'scala', arcoaugusto:'giro', vesta:'giro',
  emilia:'giro', emiliarovina:'giro', giove:'scala', palatino:null, domusflavia:'giro', domusaugustana:'giro', apollopalatino:'scala', settizodio:null, magnamater:'scala',
  tiberiana:'giro', pantheon:'scala', odeon:'giro', domiziano:'giro', traiano:'giro', tito:'scala', caracalla:'giro', diocleziano:'giro', massenzio:'scala', colossocostantino:null,
  venere:'scala', arcotito:'giro', santamarianova:'scala', adriano:null, augusto:null, pompeo:'giro', marcello:'giro', apollo:'scala', bellona:'scala', laterano:'x+',
  patriarchio:'giro', triclinioleone:'giro', curiaantica:'scala', curia:'scala', santadriano:'scala', pietro:'scala', obeliscovaticano:null, circonerone:null, necropolivaticana:null,
  sole:'giro', arcocostantino:'giro', termecostantino:'giro', dioscuri:null, croce:[[2.739,1.55]], lorenzo:'x+', lorenzopelagio:'x+', agnese:'x+', costanza:'giro', agneseonorio:'x+',
  paolo:'x+', paolocostantino:'x+', sabina:[[2.77,1.29],[2.77,-1.29]], mariamaggiore:'x+',      // sabina (giro «Basiliche cristiane»): le porte del nartece sui lati corti, nord e sud (Krautheimer), in coordinate della geometria scalata (0,62)
 stefano:'giro', cosma:'giro', foca:null, monasteripietro:'giro', monasteripietro2:'giro', andreapietro:'giro',
  rotondavaticana:null, petronilla:'giro', campanilepietro:null, porticopietro:'giro', episcopiapietro:'giro', scholae:'giro', scholae2:'giro', ospizionaumachia:'giro', mulini:null,
  casenerva:'giro', balbo:'giro', emporio:'giro', horreagalbae:'z-', horreaseiana:'z-', cellaevinariae:'giro', testaccio:null, colonnamarco:null, marcoaurelio:null, marcoaureliolat:null,
  pigna:null, pignapietro:null, orologio:null, arapacis:'scala', obeliscosallustiano:null, piramide:null, castrapretorio:'giro', castrapretoriorasa:null, termenerone:'giro',
  termeagrippa:'giro', tempioadriano:'scala', tempioclaudio:'scala', dolabella:'giro', ludusmagnus:[[-4.847,.765],[.233,-2.965]], metaromuli:null, foroboario:null, cloaca:null, ercolevincitore:'giro',
  portuno:'scala', giano:'giro', argentari:'giro', ottavia:null, ottaviapropileo:'scala', argentina:'scala', iseo:'giro', saepta:'giro', esquilino:'giro',
  arcogallieno:'giro', trofeimario:null, minervamedica:'giro', castrense:'giro', castrensemura:null, sessoriano:[[14.95,-11.95],'giro'], varianodentro:[[14.95,-11.95]], varianofuori:'giro', sessoriopalazzo:'giro', obeliscoantinoo:null, obeliscoflaminio:null,
  obeliscomausoleo1:null, obeliscomausoleo2:null, obeliscomacuteo:null, obeliscominerva:null, obeliscodogali:null, eurisace:null, sepolcrobibulo:null, sepolcroscipioni:null,
  sepolcrosulpicio:null, sepolcropeto:null, arcoclaudio:'giro', arcoportogallo:'giro', arcograziano:'giro', arcoarcadio:'giro', arcusnovus:'giro',
  arcovalentiniano:'giro', leonine:null, servianetermini:null, servianeaventino:null, hortisallustiani:null, hortiacilii:null, hortimaecenatis:null, hortilamiani:null,
  hortiliciniani:null, hortiluculliani:null, hortispeiveteris:null, horticaesaris:null, hortisessoriani:null, hortidomitiae:null, sessorioaula:[[0,1.34]], sessorioaula2:'x+', equusconstantini:null, iunomoneta:null, scalegemonie:'scala', marmorata:null, castranova:'giro',
  statiovigilum1:'z-', castraperegrina:'z-', excubitorium7:'z-', castramisenatium:'z-', horreaagrippiana:'z-', torrileone:null, casalivia:'giro', vignabarberini:'scala', domussessorio:null};      // vignabarberini (Palatino quater B): la scala dal clivo Palatino nel rientro della facciata ovest (Villedieu 1995)      // casalivia (Palatino quater): la via lungo il lato sud-est e il vestibolo (pianta di Rosa)      // ottavia: si entra dal propileo, voce a sé; iunomoneta: dai Gradus Monetae (Scale Gemonie)      // domussessorio (Sessorio, punto 7): null, le porte non sono nella pianta e nessuna via del modello passa a meno di 170 m (si entrava dal parco del palazzo)
M.forEach(function(o){ if(o.nome && INGRESSI.hasOwnProperty(o.id)) o.ingresso=INGRESSI[o.id]; });
RM.scale=[];      // giro A (5 dicembre 2026): {mon, nome, larga, p:[[x,y,z]…]} dal piede al capo, coordinate del mondo
/* Archi da vicino (5 dicembre 2026): le facciate fotografate degli archi che esistono ancora (FOTO in js/costruttore.js). Per arco: box = riquadro del disegno coperto dalla foto
   (x0, y0, x1, y1 in coordinate del monumento), S e N = riquadro della foto nell'atlante in pixel (x, y, larghezza, altezza; origine in alto a sinistra) per la facciata a +z
   e per quella a -z (la seconda vista da dietro: la sinistra di chi guarda è +x), k = forza del chiaroscuro, c = grandezza dei conci rispetto a quella di sempre (3,6 x 1,8 m).
   Le fotografie, i loro autori e licenze: src/immagini/archi.md; il modo in cui sono raddrizzate: src/prove/archi-vicino/ (fuori dal repository). */
var ATLANTE_ARCHI={lato:2048, src:'img/archi/atlante.jpg', archi:{
  arcocostantino:{box:[-1.345,0,1.345,2.13], S:[0,0,896,710], N:[896,0,896,710], k:.9, c:.4},
  arcoseveroforo:{box:[-1.25,0,1.25,2.31], S:[0,710,704,650], N:[704,710,704,650], k:.9, c:.4},      // S: la facciata verso il Foro (est), N: quella verso il Campidoglio
  arcotito:{box:[-.675,0,.675,1.54], S:[1408,710,570,650], N:null, k:.9, c:.4},      // solo la facciata est, e solo la parte antica (i fianchi sono di Valadier, 1821); la facciata ovest resta com'era
  giano:{box:[-.6,0,.6,1.6], S:null, N:[0,1360,480,640], k:.9, c:.4, luogo:[.314+Math.PI/2,.7]},      // la fronte verso ovest-sud-ovest (dietro il fornice, nella foto, il portico di San Giorgio al Velabro); sopra 11,8 m la foto non c'è (riserve)
  arcogallieno:{box:[-.565,0,.565,1.34], S:null, N:[480,1360,520,620], k:.9, c:.4, luogo:[1.6,.6]},      // la facciata ovest; sotto i 4 m la cancellata la copre: lì niente foto
  argentari:{box:[-.315,0,.315,.615], S:[1000,1360,420,410], N:null, k:.9, c:.4, luogo:[0,.4]}}};      // la facciata verso la piazza; sotto i 4 m la cancellata: lì niente foto
var CONCI_ARCHI={arcoarcadio:1,arcoaugusto:1,arcoclaudio:1,arcograziano:1,arcoportogallo:1,arcotiberio:1,arcovalentiniano:1,arcusnovus:1,dolabella:1};      // archi senza fotografia (perduti, o senza una foto di fronte): solo i conci finti a misura d'uomo, nessuna immagine
function fotoArco(o){ var a=ATLANTE_ARCHI.archi[o.id], u=o.mat.userData.u, L=ATLANTE_ARCHI.lato; if(CONCI_ARCHI[o.id]) u.uFotoP.value.set(0,0,.4,0); if(!a) return;
  function riq(t,sp){ if(!t) return new THREE.Vector4(0,0,0,0); return sp?new THREE.Vector4((t[0]+t[2])/L,1-(t[1]+t[3])/L,-t[2]/L,t[3]/L):new THREE.Vector4(t[0]/L,1-(t[1]+t[3])/L,t[2]/L,t[3]/L); }      // la trama è caricata capovolta (flipY): v cresce verso l'alto
  var dy=a.luogo?piede(o.x,o.z,a.luogo[1])-quota(o.x,o.z)-.05:0;      // luogo: [ry, r] dell'arco messo con luogo() (stesso spostamento in altezza)
  u.uFotoP.value.set(1,a.k,a.c,a.luogo?a.luogo[0]:0); u.uFotoBox.value.set(a.box[0],a.box[1]+dy,a.box[2],a.box[3]+dy); u.uFotoS.value.copy(riq(a.S,false)); u.uFotoN.value.copy(riq(a.N,true)); }
(function(){ var via=false;      // l'atlante si scarica dopo il primo disegno della città, e non al gradino «bassa»
  function prendi(){ if(via || !RM.fotoArchi.modo) return; via=true;
    new THREE.TextureLoader().load(ATLANTE_ARCHI.src,function(t){
      t.format=THREE.LuminanceFormat; t.generateMipmaps=true; t.minFilter=THREE.LinearMipmapLinearFilter; t.magFilter=THREE.LinearFilter;
      t.anisotropy=Math.min(4,RM.renderer&&RM.renderer.capabilities?RM.renderer.capabilities.getMaxAnisotropy():1); t.needsUpdate=true;
      RM.fotoArchi.tex.value=t; RM.fotoArchi.g.value=RM.q===0?0:1; RM.fotoArchi.pronta=true; }); }
  RM.frame.push(function(){ if(!via && RM.disegnata && RM.q!==0) prendi(); });
  if(RM.qualita) RM.qualita.quando(function(g){ if(RM.fotoArchi.pronta) RM.fotoArchi.g.value=g===0?0:1; }); })();
M.forEach(function(o){
  var B=new RM.Costruttore(); o.fa(B); perId[o.id]=o;
  o.g=B.maglia(RM.matPietra()); if(o.sc) o.g.geometry.scale(o.sc,o.sc,o.sc); o.g.geometry.computeBoundingBox();
  var bb=o.g.geometry.boundingBox; o.raggio=o.raggioFisso||Math.max(bb.max.x-bb.min.x,bb.max.z-bb.min.z)/2; o.alto=o.altoFisso||bb.max.y;      // altoFisso, raggioFisso: le misure di un gruppo da cui si sono staccati dei pezzi (26 novembre 2026), perché il degrado del resto non cambi
  o.mat=o.g.material=RM.matRovina(o.alto); o.g.customDepthMaterial=o.mat.userData.ombra;
  o.certezza=((D.CERTEZZA||{})[o.id]||['C'])[0]; o.mat.userData.u.uSapCol.value.copy(RM.sapere.COL[o.certezza]); fotoArco(o);      // «che cosa sappiamo davvero»; fotoArco: archi da vicino, qui sopra
  o.g.position.set(o.x,o.quota!=null?o.quota-.05:quota(o.x,o.z),o.z); o.g.rotation.y=o.ry||0;
  if(o.come) o.g.position.y=perId[o.come].g.position.y;                       // poggia sullo stesso piano del complesso vicino
  if(SU_VIA.indexOf(o.id)>=0) suVia(o);
  if(B.scale){ o.g.updateMatrix(); var scS=o.sc||1; B.scale.forEach(function(s){ RM.scale.push({mon:o.id, nome:o.nome||null, larga:s.larga*scS, p:s.p.map(function(q){ var v=new THREE.Vector3(q[0]*scS,q[1]*scS,q[2]*scS).applyMatrix4(o.g.matrix); return [v.x,v.y,v.z]; })}); }); }      // giro A (5 dicembre 2026): le scale del monumento nel mondo, per il collaudo (B.scala in js/costruttore.js); nessun effetto sul disegno
  /* 4 dicembre 2026: i fondi doppi, i fondi sotto terra o a meno di 15 cm dal suolo disegnato, e i fondi posati sul piano del complesso (come:) (js/costruttore.js); la scatola e l'altezza non cambiano */
  (function(){ var gx=o.g.position.x, gy=o.g.position.y, gz=o.g.position.z, cr=Math.cos(o.ry||0), sr=Math.sin(o.ry||0), par=o.come?pianoCome(perId[o.come]):null;
    o.g.geometry=RM.togliFondiDoppi(o.g.geometry,o.alto*.12,function(x,y,z){ var X=gx+x*cr+z*sr, Z=gz-x*sr+z*cr; return gy+y<=RM.hSuolo(X,Z)+.015 || (par&&par(X,Z,y)); },o.alza=.004+.004*(nAlza++%3)); })();      // alza: 4, 8 o 12 cm, a turno, perché due monumenti posati sullo stesso piano non si ritrovino alla stessa quota
  o.g.userData.gruppo='monumenti'; o.g.userData.mon=o.id; if(o.come) o.g.userData.come=o.come; RM.scene.add(o.g);
  /* 29 novembre 2026 (l'utente dall'iPhone, nel 235: «Basilica Emilia» scritto sul giardino del tempio della Pace e «Fori» sulla basilica Emilia): nel Foro e nei fori imperiali gli edifici
     stanno a poche decine di metri l'uno dall'altro, e un nome 70 m sopra il monumento, visto di sbieco, cade sull'edificio dietro. Qui il nome sta 3,5 m sopra il punto più alto
     del monumento (o.alto), per tutti quelli che hanno il centro nel riquadro del Foro e dei fori imperiali e non hanno già un ey loro */
  if(o.nome && o.ey==null && !o.et && o.x>-20 && o.x<45 && o.z>-45 && o.z<25) o.eyTetto=o.alto+.35;
  if(o.nome){ o.div=document.createElement('span'); o.div.textContent=o.etichetta||o.nome;      /* etichetta: nome corto per la scena, dove quello della scheda è lungo (23 novembre 2026) */ etichette.appendChild(o.div); o.div.addEventListener('click',function(){ if(RM.apriScheda) RM.apriScheda(o.id); }); }
});
/* ACQUA_FLAVIA (28 novembre 2026): l'acqua della vasca del peristilio e dei due ninfei della Domus Flavia è una maglia a parte, figlia del palazzo e col suo materiale
   (nessun materiale nuovo, un disegno in più), perché possa seccarsi: dal 537, come le altre fontane del modello quando i Goti tagliano gli acquedotti (scelta del modello:
   nessuna fonte letta dice quando la vasca restò senz'acqua). Prima l'acqua restava azzurra anche nel palazzo in rovina dell'800. */
(function(){ var o=perId.domusflavia; if(!o||!o.g) return; var B=new RM.Costruttore();
  B.dentro(0,1.1,0,0,function(B){ B.scatola(2.7,.03,3.4,-.31,.14,1.21,P.acqua); [-2.74,1.99].forEach(function(x){ var g=new THREE.CylinderGeometry(1,1,.02,20); g.scale(.39,1,.81); g.translate(x,.17,6.36); B.geo(g,P.acqua); });
    var au=7.302, av=3.872;      // Palatino quater B: le due vasche della Domus Augustana nella stessa maglia (stesso verso del gruppo; dal disegno interno dell'Augustana: u+7,302, v+3,872)
    B.scatola(2.48,.02,2.88,.53+au,.15,-2.6+av,P.acqua); var CB=AUG_CORTE; B.scatola(1.84,.02,1.84,(CB[0]+CB[1])/2+au,.15-AUG_BASSO,(CB[2]+CB[3])/2+av,P.acqua); });      // 5 dicembre 2026: sulla pianta nuova della Flavia; giro 2 ter: i ninfei ovali; Palatino sexies: la vasca del peristilio alto al suo posto nuovo (26 x 30 m)
  var m=B.maglia(o.mat); m.customDepthMaterial=o.mat.userData.ombra; m.castShadow=false; m.receiveShadow=o.g.receiveShadow; o.g.add(m); o.vasca=m; })();
/* I fianchi costruiti del Palatino (6 dicembre 2026, giro «Palatino»; l'utente: «mi guardi bene anche il palazzo imperiale sul Palatino e come è andato in rovina?»). Fino a oggi sotto
   le sostruzioni del gruppo 'palatino' i pendii del colle erano sabbia nuda alta fino a 60 m, verso il Circo, verso il Velabro e verso il Celio. Platner e Ashby, Domus Augustiana
   (letta il 6 dicembre 2026): il Paedagogium «Halfway down the hill», «Still lower down the hill is a private house», «Below the summit of the hill on the south-east slope are remains
   of private houses», le sostruzioni di Severo «right to the edge of the circus itself»; Domus Tiberiana: il palazzo sporge sul Velabro e sul Foro con sostruzioni ad arcate.
   Qui il pendio è coperto da terrazze di sostruzione di mattone, a gradoni, con le arcate sui fronti verso valle, e da case sulle terrazze più basse; più il Paedagogium.
   Dove stanno, quante, quanto alte, che forma hanno le case: SCHEMA, detto nella scheda e in src/testi/topografia-fonti.md («Palatino: il colle dei palazzi»).
   Come si fa: una griglia di 15 m nel riferimento del gruppo; una cella diventa terrazza se il suolo vi scende di almeno 4 m e se non tocca un altro monumento (celle di 5 m dove
   sta più di 1 m sopra il suolo, dalle geometrie già costruite), una via, la scala di Caco, l'acquedotto, le chiese minori e le case vicine (elencate qui: si costruiscono dopo, in
   js/nuclei.js e js/citta.js). Il fondo di ogni terrazza segue il suolo ai quattro angoli; la cima sta sopra il punto più alto, a gradini di 4,5 m.
   Due geometrie della stessa maglia, nessun disegno né materiale in più: in uso, e dal 750 (fine del palazzo, Augenti 1999) le case senza tetti e coi muri abbassati. */
(function(){ var o=perId.palatino; if(!o||!o.g||!RM.hSuolo) return;
  var X0=o.x, Z0=o.z, c=Math.cos(o.ry), s=Math.sin(o.ry), gy=o.g.position.y, G=1.5, OC={}, HC={}, Va=new THREE.Vector3(), Vb=new THREE.Vector3(), Vc=new THREE.Vector3();
  function mondo(lx,lz){ return [X0+lx*c+lz*s, Z0-lx*s+lz*c]; }
  function hh(a,b){ var q=Math.sin(a*127.1+b*311.7)*43758.5453; return q-Math.floor(q); }
  function hs(x,z){ var k=Math.round(x*2)*100000+Math.round(z*2), v=HC[k]; if(v===undefined) v=HC[k]=RM.hSuolo(Math.round(x*2)/2,Math.round(z*2)/2); return v; }
  M.forEach(function(m){ if(!m.g||!m.g.geometry) return; m.g.updateMatrixWorld(true); var bb=new THREE.Box3().setFromObject(m.g); if(bb.max.x<-26||bb.min.x>48||bb.max.z<10||bb.min.z>90) return;
    var P=m.g.geometry.attributes.position, W=m.g.matrixWorld, t, i, j;
    for(t=0;t<P.count;t+=3){ Va.fromBufferAttribute(P,t).applyMatrix4(W); Vb.fromBufferAttribute(P,t+1).applyMatrix4(W); Vc.fromBufferAttribute(P,t+2).applyMatrix4(W);
      var L=Math.max(Math.hypot(Va.x-Vb.x,Va.z-Vb.z),Math.hypot(Vb.x-Vc.x,Vb.z-Vc.z),Math.hypot(Vc.x-Va.x,Vc.z-Va.z)), n=Math.max(1,Math.min(90,Math.ceil(L/.4)));
      for(i=0;i<=n;i++) for(j=0;j<=n-i;j++){ var a=i/n, b=j/n, e=1-a-b, x=Va.x*a+Vb.x*b+Vc.x*e, y=Va.y*a+Vb.y*b+Vc.y*e, z=Va.z*a+Vb.z*b+Vc.z*e;
        var dy=y-hs(x,z), kk=Math.round(x*2)+','+Math.round(z*2); if(dy>-.3 && !(OC[kk]>=dy)) OC[kk]=dy; } } });      // quanto sale sopra il suolo, al più alto, cella per cella
  var CASE=[[37.8,41.1,2.05,1.5,.6],[41.3,79.2,1.63,2.65,.5],[-.75,56.03,2.08,.75,-1.047,.15],[43.5,71.6,2.48,2.35,.52],[-24.2,74.6,2.58,2.45,.31],[-22.6,79.9,2.49,2.57,5],
    [-18.9,72.9,2.17,2.42,1.89],[-17.2,78.3,2.58,2.54,.32],[27.2,70.4,2.22,2.33,.29],[-24.4,27.6,2.56,2.54,.6],[-17.9,36.7,2.06,1.97,5.33],[-11.4,45.8,.91,1.12,.6],[-23.1,19.8,2.54,2.55,3.74],
    [-19.8,24.4,2.54,2.54,3.78],[-16.6,28.9,2.65,2.03,3.77],[-15.3,21.1,2.48,2.52,3.78]];      // le case vicine (RM.isolati del 6 dicembre 2026: centro, mezze misure, rotazione): se cambiano, il collaudo (ingombri.case) lo dice      // Palatino quater B (dicembre 2026): tolte le due case dentro la Vigna Barberini (28,3; 27,3 e 36,1; 28,7: non ci sono più); la terza riga è la casa sotto il Paedagogium (Schola Praeconum su OpenStreetMap, relazione 1805353: 41,5 x 15 m, lato lungo a 60 gradi), che si disegna più sotto (casaSotto)
  var CHIESE_V=[[-9.9,47.8],[2.1,17.4],[-4.1,23.3],[-17.7,32],[43.9,77.8]];      // Sant'Anastasia, Santa Maria Antiqua, San Teodoro, San Giorgio al Velabro, San Gregorio (js/nuclei.js)
  var ACQ=[[45,62],[36.5,60.3],[31.6,59.1],[26.4,54.3],[23.5,51.5]], CACO=[[-7.8,30.95],[-7.55,31.6],[-7.02,35.45],[-4.75,36.37],[-4.45,36.45]];      // gli archi neroniani verso il Palatino (js/mura.js), la scala di Caco (magnamater)
  function libero(x,z,piano){ var oc=OC[Math.round(x*2)+','+Math.round(z*2)]; if(oc!=null && (piano || oc>.1)) return false;      // sul pianoro niente sopra nessun piano altrui
    if(RM.distLinea(x,z,ACQ,false)<1.4 || RM.distLinea(x,z,CACO,false)<.42) return false;
    for(var k=0;k<CHIESE_V.length;k++) if(Math.hypot(x-CHIESE_V[k][0],z-CHIESE_V[k][1])<3.6) return false;
    for(k=0;k<CASE.length;k++){ var b=CASE[k], dx=x-b[0], dz=z-b[1], ca=Math.cos(b[4]), sa=Math.sin(b[4]), mg=b[5]!=null?b[5]:.7; if(Math.abs(dx*ca-dz*sa)<b[2]+mg && Math.abs(dx*sa+dz*ca)<b[3]+mg) return false; }      // sesto valore: il margine (la casa sotto il Paedagogium è del monumento stesso: 1,5 m)
    return true; }
  /* le celle */
  var CEL={}, lista=[], i, j, N=24, g2=G/2, PASSO=1.4;
  for(i=-N;i<=N;i++) for(j=-N;j<=N;j++){ var lx=i*G, lz=j*G, w=mondo(lx,lz); if(Math.hypot(w[0]-14,w[1]-46)>33 || w[1]<19) continue;
    var hq=[[-1,-1],[1,-1],[1,1],[-1,1]].map(function(q){ var p=mondo(lx+q[0]*g2,lz+q[1]*g2); return RM.hSuolo(p[0],p[1]); }), hmax=Math.max.apply(null,hq), hmin=Math.min.apply(null,hq);
    var piano=hmax-hmin<.4;      // sul pianoro, dove non c'è nulla (l'angolo ovest fra Magna Mater, Tiberiana e Apollo era sabbia): un lastricato, e all'angolo ovest qualche casa
    if(piano ? hmin<6.5 || w[0]>6 : hmin>6.95) continue;
    if(w[0]>8 && w[1]<34) continue;      // il fianco nord-est, fra la Domus Flavia e il clivo Palatino, resta com'era: davanti all'area Palatina le fonti lette non dicono nulla
    for(var a3=0;a3<=4;a3++) for(var b3=0;b3<=4;b3++){ var p3=mondo(lx-g2+G*a3/4,lz-g2+G*b3/4); hmax=Math.max(hmax,RM.hSuolo(p3[0],p3[1])); }      // la cima sopra tutto il suolo della cella, non solo sopra gli angoli
    var ok=true, a, b2; for(a=0;a<=4&&ok;a++) for(b2=0;b2<=4&&ok;b2++){ var p=mondo(lx-g2+G*a/4,lz-g2+G*b2/4); if(!libero(p[0],p[1],piano)) ok=false; }
    if(!ok) continue;
    var dc=RM.distStrade(w[0],w[1]); if(dc<1.05) continue;      // la via più larga è 16 m più i marciapiedi: 9,2 m dall'asse
    if(dc<G*.75+1.05){ for(a=0;a<=4&&ok;a++) for(b2=0;b2<=4&&ok;b2++){ if(a%4&&b2%4) continue; var p2=mondo(lx-g2+G*a/4,lz-g2+G*b2/4); if(RM.distStrade(p2[0],p2[1])<1.0) ok=false; } if(!ok) continue; }
    var top=piano?hmax+.06:Math.ceil((hmax+.08)/PASSO)*PASSO; if(!piano&&top>6.95) top=Math.max(7.3,hmax+.05);      // Palatino bis: gradoni di 14 m (prima 10,5): meno fronti, terrazze più larghe; le terrazze vicine si ritrovano alla stessa quota e fanno fronti lunghi
    var e={i:i,j:j,lx:lx,lz:lz,hq:hq,top:top,hmin:hmin,hmax:hmax,r:hh(i,j),piano:piano,w:w,sm:-1,giu:0}; CEL[i+','+j]=e; lista.push(e); }
  function vicina(e,di,dj){ return CEL[(e.i+di)+','+(e.j+dj)]; }
  var PAED=mondo(0,0), dP=1e9, eP=null;      // il Paedagogium: la cella libera più vicina al punto scelto a metà della discesa verso il Circo (palazzo locale circa -7, 11,7)
  (function(){ var t=[1.69,53.88]; lista.forEach(function(e){ var d=Math.hypot(e.w[0]-t[0],e.w[1]-t[1]); if(d<dP){ dP=d; eP=e; } }); })();      // 6 dicembre 2026 (giro «Palatino con le piante»): il centro del Paedagogium sulla tavola 29 della Forma Urbis di Lanciani, riportata come la 35 (le due tavole si toccano); prima 0,5; 52,5 (stima)      // Palatino quater B (dicembre 2026; fascicolo, sezione 14): il centro di OpenStreetMap («Pedagogio», relazione 1805350: 1,69; 53,88), 19 m più a est del punto della tavola 29
  if(eP&&dP>3) eP=null;
  /* Palatino bis (6 dicembre 2026, sera; la sessione principale: dall'alto «una scacchiera di cubetti», e sul banco da telefono 2-2,5 ms in più). Dalle celle alle terrazze lunghe:
     (1) gradoni di 14 m, quindi meno fronti; (2) dove il fronte di una terrazza scende a scala lungo la griglia (due lati vicini verso il basso, gli altri due no) la cella è
     tagliata in diagonale: il fronte corre obliquo e i gradini di 15 m diventano una linea sola che segue la curva di livello; il mezzo quadrato tolto sta alla quota della
     terrazza di sotto (o è suolo, se di sotto non c'è terrazza); (3) le terrazze sono gruppi di celle alla stessa quota (TER): ogni terrazza ha un piano di un tono solo
     (battuto sui fianchi, lastricato sul pianoro), qualcuna un giardino lungo col bordo di travertino, e al più due case lunghe (20-40 m, a due falde) sulle celle intere;
     (4) dal 750 le terrazze restano in piedi (sono sostruzioni), le case perdono il tetto e hanno muri di altezze diverse, e qua e là un tratto di fronte è caduto (la cima
     della cella scende di 2-3 m). Sui telefoni (RM.piccolo) i vani solo sui fronti lunghi almeno 45 m e alti almeno 6 m, un ordine; i triangoli dal basso verso l'alto,
     e i vani prima del muro (la scheda grafica scarta i pixel del muro dietro il vano). Tutto SCHEMA (dove, quante, che forma): nessuna fonte letta descrive i fianchi. */
  var SD=[[0,-1],[1,0],[0,1],[-1,0]], VC=[[-1,-1],[1,-1],[1,1],[-1,1]];      // i lati (z0, x1, z1, x0) e gli angoli (V0..V3); l'angolo k sta fra i lati (k+3)%4 e k
  function pari(a,b){ return a.piano===b.piano && Math.abs(a.top-b.top)<(a.piano?.2:.01); }
  function esposto(e,s){ var n=vicina(e,SD[s][0],SD[s][1]); return !n || n.top<e.top-.01; }
  lista.forEach(function(e){ if(e.piano||e===eP) return; var ex=[0,1,2,3].map(function(s){ return esposto(e,s); }), n=ex.filter(Boolean).length, k, s1, n1, n2, fill=null;
    if(n!==2) return; for(k=0;k<4;k++) if(ex[(k+3)%4]&&ex[k]) break; if(k>3) return; s1=(k+3)%4;
    n1=vicina(e,SD[s1][0],SD[s1][1]); n2=vicina(e,SD[k][0],SD[k][1]);
    if(n1&&n2){ if(n1.piano||n2.piano||Math.abs(n1.top-n2.top)>.01) return; fill=n1.top; } else if(n1||n2) return;
    if(fill!=null){ var c=VC[k], pr=[[c[0],c[1]],[c[0],0],[0,c[1]],[c[0]*.5,c[1]*.5]];      // il mezzo quadrato tolto deve stare sopra il suolo
      for(var t=0;t<pr.length;t++){ var p=mondo(e.lx+pr[t][0]*g2,e.lz+pr[t][1]*g2); if(RM.hSuolo(p[0],p[1])>fill-.02) return; } n1.sotto=n2.sotto=true; }
    e.sm=k; e.fill=fill; });
  /* le terrazze: gruppi di celle vicine alla stessa quota */
  var TER=[]; lista.forEach(function(e){ if(e.ter) return; var t={celle:[],piano:e.piano,top:e.top,id:TER.length}; TER.push(t); e.ter=t; var pila=[e];
    while(pila.length){ var f=pila.pop(); t.celle.push(f); for(var s=0;s<4;s++){ var n=vicina(f,SD[s][0],SD[s][1]); if(n&&!n.ter&&pari(n,e)){ n.ter=t; pila.push(n); } } } });
  var CASE_T=[];
  TER.forEach(function(t){ var C=t.celle, r=hh(t.id+.31,C.length+.77), mI=1e9, MI=-1e9, mJ=1e9, MJ=-1e9;
    C.forEach(function(e){ mI=Math.min(mI,e.i); MI=Math.max(MI,e.i); mJ=Math.min(mJ,e.j); MJ=Math.max(MJ,e.j); });
    var ai=MI-mI>=MJ-mJ; t.giardino=!t.piano && C.length>=5 && r<.3;      // pochi giardini (uno su tre fra le terrazze grandi)
    var dove=function(e){ return t.piano ? e.w[0]<4 : (e.w[1]>50 || e.w[0]>27 || e.w[0]<-4); };      // le case sulle terrazze più basse (Platner: «Still lower down the hill is a private house»), e all'angolo ovest del pianoro
    var nH=C.length>=12?2:(C.length>=3&&r>.25?1:0); if(!nH) return;
    var file={}; C.forEach(function(e){ if(e.sm>=0||e===eP||!dove(e)) return; var k=ai?e.j:e.i; (file[k]=file[k]||[]).push(e); });
    var corse=[]; Object.keys(file).forEach(function(k){ var L=file[k].sort(function(a,b){ return ai?a.i-b.i:a.j-b.j; }), cur=[L[0]];
      for(var m=1;m<=L.length;m++){ var e=L[m]; if(e && (ai?e.i:e.j)===(ai?cur[cur.length-1].i:cur[cur.length-1].j)+1) cur.push(e); else { if(cur.length>=2) corse.push({k:+k,c:cur}); cur=[e]; } } });
    corse.sort(function(a,b){ return b.c.length-a.c.length || hh(a.k,t.id)-hh(b.k,t.id); });
    var usate=[]; for(var u=0;u<corse.length&&usate.length<nH;u++){ var co=corse[u]; if(usate.some(function(x){ return Math.abs(x-co.k)<2; })) continue; usate.push(co.k);
      var rr=hh(co.k+.5,t.id+.25), n=Math.min(co.c.length,rr>.5?3:2), o0=Math.floor((co.c.length-n)*hh(t.id,co.k+.9)), cc=co.c.slice(o0,o0+n);
      if(t.piano && Math.max.apply(null,cc.map(function(e){ return e.top; }))-Math.min.apply(null,cc.map(function(e){ return e.top; }))>.06){ usate.pop(); continue; }      // sul pianoro la cima segue il suolo: la casa solo dove è piana
      cc.forEach(function(e){ e.casa=true; });
      var cx=0, cz=0; cc.forEach(function(e){ cx+=e.lx/n; cz+=e.lz/n; });
      CASE_T.push({x:cx,z:cz,L:n*G*.86,D:G*.5,ry:ai?0:Math.PI/2,off:(rr-.5)*G*.3,h:rr>.7?.95:.62,top:cc[0].top,r:rr}); } });
  /* dal 750: qua e là un tratto di fronte caduto (la cima della cella scende), mai accanto a un taglio diagonale né sotto una casa */
  lista.forEach(function(e){ if(e.piano||e===eP||e.sm>=0||e.casa||e.sotto||hh(e.i+.3,e.j+.7)>.16) return; if(![0,1,2,3].some(function(s){ return esposto(e,s); })) return;
    var g=Math.min(.3,e.top-e.hmax-.05); if(g>=.1) e.giu=g; });
  function cima(e,rov){ return e.top-(rov?e.giu:0); }
  function corsa(e,s,rov){ var tg=s%2?[0,1]:[1,0], n=1;      // quante celle di fila hanno lo stesso fronte, alla stessa quota
    [1,-1].forEach(function(v){ var f=e; for(var m=0;m<6;m++){ f=vicina(f,tg[0]*v,tg[1]*v); if(!f||Math.abs(cima(f,rov)-cima(e,rov))>.01||f.sm>=0||!(function(){ var nb=vicina(f,SD[s][0],SD[s][1]); return !nb||cima(nb,rov)<cima(f,rov)-.01; })()) break; n++; } }); return n; }
  function corsaD(e){ var c=VC[e.sm], n=1; [1,-1].forEach(function(v){ var f=e; for(var m=0;m<6;m++){ f=vicina(f,c[0]*v,-c[1]*v); if(!f||f.sm!==e.sm||Math.abs(f.top-e.top)>.01) break; n++; } }); return n; }
  function muro(B,a,b,ya,yb,T,H,lunga){ var file;      // un fronte da a a b (verso fuori a destra), coi vani prima del muro
    if(RM.piccolo) file=0; else file=Math.min(2,Math.floor(H/.55));      // sui telefoni nessun vano: anche coi soli fronti lunghi (45 m, alti 6 m) l'800 costava ancora 1-1,5 ms sul banco (riserva 733)
    for(var f=0;f<file;f++){ var yy=T-.08-(f+1)*.55+.1; B.aperture(b[0],b[1],a[0],a[1],2,yy,RM.piccolo?.3:.4,RM.piccolo?.36:.42,RM.piccolo); }      // due archi larghi per ordine; sui telefoni vani quadri, 2 triangoli invece di 8
    B.quad([b[0],yb,b[1]],[a[0],ya,a[1]],[a[0],T,a[1]],[b[0],T,b[1]],P.mattone); }
  var PRATO_FIANCHI=RM.col(0x74854d);      // giro 4c: il prato dei giardini delle terrazze, più scuro del prato comune (0x879a58)
  function piatto(B,pts,T,col){ if(pts.length===4) B.quad([pts[3][0],T,pts[3][1]],[pts[2][0],T,pts[2][1]],[pts[1][0],T,pts[1][1]],[pts[0][0],T,pts[0][1]],col); else B.tri([pts[2][0],T,pts[2][1]],[pts[1][0],T,pts[1][1]],[pts[0][0],T,pts[0][1]],col); }
  function costruisci(B,rovina){ var nC=0;
    lista.slice().sort(function(a,b){ return a.top-b.top; }).forEach(function(e){ var lx=e.lx, lz=e.lz, x0=lx-g2, x1=lx+g2, z0=lz-g2, z1=lz+g2, E=cima(e,rovina), T=E-gy, q=e.hq.map(function(h){ return h-.06-gy; });
      var V=[[x0,z0],[x1,z0],[x1,z1],[x0,z1]], k=e.sm, mat=e.piano?P.travertino:P.tufo;      // il piano: lastricato di travertino sul pianoro, di tufo sui fianchi (P.terra, provata, è di tipo 2: niente patina né verde, e nell'800 restava una lastra arancione)
      for(var s=0;s<4;s++){ if(k>=0&&(s===k||s===(k+3)%4)) continue;      // i due lati tagliati
        var nb=vicina(e,SD[s][0],SD[s][1]), a=V[s], b=V[(s+1)%4], ya=q[s], yb=q[(s+1)%4];
        if(nb && cima(nb,rovina)>=E-.001) continue;      // muro nascosto dalla terrazza accanto, più alta
        var basso=Math.max(ya,yb,nb?cima(nb,rovina)-gy:-99)+.05; muro(B,a,b,ya,yb,T,T-.08-basso,corsa(e,s,rovina)); }
      if(k>=0){ var A=V[(k+3)%4], Bq=V[(k+1)%4], F=e.fill!=null?e.fill-gy:null, yA=F!=null?F:q[(k+3)%4], yB=F!=null?F:q[(k+1)%4];
        muro(B,A,Bq,yA,yB,T,T-.08-Math.max(yA,yB)-.05,corsaD(e)*1.41);      // il fronte obliquo
        piatto(B,[V[(k+1)%4],V[(k+2)%4],V[(k+3)%4]],T,mat);
        if(F!=null) piatto(B,[V[(k+3)%4],V[k],V[(k+1)%4]],F,P.tufo); }
      else if(e.ter.giardino && !e.casa && e!==eP){ var ins=[0,1,2,3].map(function(s){ var n=vicina(e,SD[s][0],SD[s][1]); return n&&n.ter===e.ter&&n.sm<0&&!n.casa?0:.1; });      // il giardino lungo, col bordo di travertino dove la terrazza finisce
        var gx0=x0+ins[3], gx1=x1-ins[1], gz0=z0+ins[0], gz1=z1-ins[2];
        B.lt=3; piatto(B,[[gx0,gz0],[gx1,gz0],[gx1,gz1],[gx0,gz1]],T,PRATO_FIANCHI); B.lt=0;      // giro 4c (7 dicembre 2026): un prato più scuro e meno giallo (al sole pieno il prato comune faceva strisce color lime sulle terrazze); lo scarto 3 del tipo lo tiene prato
        if(ins[0]) piatto(B,[[x0,z0],[x1,z0],[x1,gz0],[x0,gz0]],T,P.travertino); if(ins[2]) piatto(B,[[x0,gz1],[x1,gz1],[x1,z1],[x0,z1]],T,P.travertino);
        if(ins[3]) piatto(B,[[x0,gz0],[gx0,gz0],[gx0,gz1],[x0,gz1]],T,P.travertino); if(ins[1]) piatto(B,[[gx1,gz0],[x1,gz0],[x1,gz1],[gx1,gz1]],T,P.travertino); }
      else piatto(B,V,T,mat);
      if(e===eP){ var hP=rovina?.32:.62;      // il Paedagogium: un corpo lungo con un portico di sei colonne verso il Circo (schema: la fonte dice solo dove sta)
        /* Palatino quater B (dicembre 2026; fascicolo, sezione 14): Platner e Ashby, «a group of chambers … with a semicircular exedra in the centre, in front of which is a row of
           columns»; Hülsen 1928, «an elongated court with a colonnade along the north side … the rear room abuts directly on the hill». Qui: le stanze verso il colle, l'esedra in
           mezzo alla loro fronte (un vano largo e scuro: la nicchia), la fila di colonne davanti e il cortile lastricato lungo verso il Circo. Misure e numero delle colonne: schema;
           il complesso vero è lungo circa 55 m, qui sta nella cella di 15 m dei fianchi (riserva) */
        B.scatola(1.3,hP,.75,lx,T,lz-.2,P.intonaco).aperture(lx-.55,lz+.18,lx-.25,lz+.18,1,T+.05,Math.min(.4,hP-.12),.18).aperture(lx+.25,lz+.18,lx+.55,lz+.18,1,T+.05,Math.min(.4,hP-.12),.18);
        B.vano(lx,T+.02,lz+.18,1,0,.42,Math.min(.5,hP-.06));      // l'esedra
        B.scatola(1.42,.035,.5,lx,T,lz+.43,P.travertino);      // il cortile lastricato, 3,5 cm sopra il piano della terrazza
        for(var m=0;m<6;m++) B.cilindro(.035,.42,lx-.6+m*.24,T+.035,lz+.52,P.marmo,null,8);
        if(!rovina){ B.scatola(1.45,.04,.45,lx,T+.42,lz+.45,P.travertino).falde(1.45,.22,1.25,lx,T+.46,lz+.1,P.coppi,0,P.intonaco); }
        nC++; } });
    CASE_T.forEach(function(c){ var T=c.top-gy, L=c.L, D=c.D, o=c.off, h=c.h; nC++;      // le case lunghe sulle terrazze
      B.dentro(c.x,T,c.z,c.ry,function(B){
        if(!rovina){ var nW=Math.round(L/.45);
          if(!RM.piccolo) B.aperture(-L/2+.1,o+D/2,L/2-.1,o+D/2,nW,h-.32,.2,.16,true).aperture(L/2-.1,o-D/2,-L/2+.1,o-D/2,nW,h-.32,.2,.16,true);
          B.scatola(L,h,D,0,0,o,P.intonaco).falde(L+.08,.2,D+.08,0,h,o,P.coppi,0,P.intonaco); }
        else { var hw=function(u){ return h*(.3+.65*hh(c.x*7+u,c.z*7-u)); }, sp=.05;      // dal 750: senza tetto, muri di altezze diverse
          B.scatola(L/2,hw(1),sp,-L/4,0,o+D/2-sp/2,P.intonaco).scatola(L/2,hw(2),sp,L/4,0,o+D/2-sp/2,P.intonaco);
          B.scatola(L/2,hw(3),sp,-L/4,0,o-D/2+sp/2,P.intonaco).scatola(L/2,hw(4),sp,L/4,0,o-D/2+sp/2,P.intonaco);
          B.scatola(sp,hw(5),D-2*sp,-L/2+sp/2,0,o,P.intonaco).scatola(sp,hw(6),D-2*sp,L/2-sp/2,0,o,P.intonaco); } }); });
    casaSotto(B,rovina);
    return nC; }
  /* La casa sotto il Paedagogium (Palatino quater B, dicembre 2026; fascicolo, sezione 15): Platner e Ashby, «Still lower down the hill is a private house at a different
     orientation, belonging to the Severan period or a little later, containing some interesting paintings … It cannot be identified with the Domus Gelotiana» (le fonti non
     concordano: il nome in pagina è «casa sotto il Paedagogium»). Posto e misura dal contorno di OpenStreetMap («Schola Praeconum», relazione 1805353: centro -0,75; 56,03,
     41,5 x 15 m, lato lungo a 60 gradi). Le terrazze dei fianchi le stanno a 7 m (riga in CASE). Il pendio scende lungo la casa: tre corpi, ognuno sul suo zoccolo di tufo;
     altezze, finestre, tetti e la rovina dal 750 come le altre case dei fianchi: schema */
  function casaSotto(B,rovina){ var dx=-.75-X0, dz=56.03-Z0, hx=dx*c-dz*s, hz=dx*s+dz*c, hr=-.428, ch=Math.cos(hr), sh=Math.sin(hr), L=4.15, D=1.5, n=3;
    function suolo(u,v){ var px=hx+u*ch+v*sh, pz=hz-u*sh+v*ch, w=mondo(px,pz); return RM.hSuolo(w[0],w[1])-gy; }
    B.dentro(hx,0,hz,hr,function(B){ for(var k=0;k<n;k++){ var u0=-L/2+L*k/n, u1=u0+L/n, um=(u0+u1)/2, gmin=1e9, gmax=-1e9, a, b;
        for(a=0;a<=4;a++) for(b=0;b<=4;b++){ var g=suolo(u0+(u1-u0)*a/4,-D/2+D*b/4); gmin=Math.min(gmin,g); gmax=Math.max(gmax,g); }
        var top=gmax+.05, h=.62, lw=L/n-.04;
        B.scatola(lw,top-gmin+.1,D,um,gmin-.1,0,P.tufo);      // lo zoccolo, fino al suolo più basso
        if(!rovina){ if(!RM.piccolo) B.aperture(u0+.1,D/2,u1-.1,D/2,3,top+.32,.2,.16,true).aperture(u1-.1,-D/2,u0+.1,-D/2,3,top+.32,.2,.16,true);
          B.scatola(lw,h,D,um,top,0,P.intonaco).falde(lw+.08,.2,D+.08,um,top+h+.04,0,P.coppi,0,P.intonaco); }
        else { var hw=function(q){ return h*(.3+.6*hh(hx*7+k+q,hz*7-q)); }, sp=.05;      // dal 750: senza tetto, muri di altezze diverse
          B.scatola(lw,hw(1),sp,um,top,D/2-sp/2,P.intonaco).scatola(lw,hw(2),sp,um,top,-D/2+sp/2,P.intonaco).scatola(sp,hw(3),D-2*sp,u0+.02+sp/2,top,0,P.intonaco).scatola(sp,hw(4),D-2*sp,u1-.02-sp/2,top,0,P.intonaco); } } }); }
  if(!lista.length) return;
  var gO=o.g.geometry;
  function faGeo(rovina){ var B=new RM.Costruttore(); o.fa(B); costruisci(B,rovina); var g=B.geometria(), gx=o.g.position.x, gz=o.g.position.z;
    g=RM.togliFondiDoppi(g,o.alto*.12,function(x,y,z){ var X=gx+x*c+z*s, Z=gz-x*s+z*c; return gy+y<=RM.hSuolo(X,Z)+.015; },.004); g.computeBoundingBox(); g.computeBoundingSphere(); return g; }
  var gU=faGeo(false), gR=faGeo(true); gO.dispose(); o.g.geometry=gU; o.geoVerde=gR;
  RM.palatinoFianchi={celle:lista.length, terrazze:TER.length, case:CASE_T.length, tagli:lista.filter(function(e){ return e.sm>=0; }).length, cadute:lista.filter(function(e){ return e.giu>0; }).length, giardini:TER.filter(function(t){ return t.giardino; }).length, uso:gU, rovina:gR, paedagogium:eP?eP.w:null};      // per le prove
  RM.moduli.push(function(anno){ var g=anno>=750?gR:gU; if(o.g.geometry!==g){ o.g.geometry=g; if(RM.chiediOmbra) RM.chiediOmbra(); } }); })();
/* La Domus Tiberiana dal 537 (giro «Palatino quater»): la peschiera ellittica senz'acqua (tiberianaKrause, più sopra; l'anno è una scelta, come per le altre vasche). Stessa maglia */
(function(){ var o=perId.tiberiana; if(!o||!o.g) return;
  var gU=o.g.geometry, gx=o.g.position.x, gy=o.g.position.y, gz=o.g.position.z, cr=Math.cos(o.ry), sr=Math.sin(o.ry), par=pianoCome(perId.palatino);
  function fa(f){ var B=new RM.Costruttore(); o.fa(B,f); var g=B.geometria();
    g=RM.togliFondiDoppi(g,o.alto*.12,function(x,y,z){ var X=gx+x*cr+z*sr, Z=gz-x*sr+z*cr; return gy+y<=RM.hSuolo(X,Z)+.015 || (par&&par(X,Z,y)); },.004); g.computeBoundingBox(); g.computeBoundingSphere(); return g; }
  var g=fa(1), gL=fa(2), gR=fa(3);      // Palatino quater B: dal 750 il giardino in cima lasciato (viali e siepi sotto l'erba); dall'800 la rovina (si veda tiberianaKrause, rov)
  o.geoVerde=gR;
  RM.moduli.push(function(anno){ var q=anno>=800?gR:anno>=750?gL:anno>=537?g:gU; if(o.g.geometry!==q){ o.g.geometry=q; if(RM.chiediOmbra) RM.chiediOmbra(); } }); })();
/* Apollo Palatino dopo l'incendio del 363 (si veda apolloPalatino, più sopra): stessa maglia, la geometria della rovina dal 363 */
(function(){ var o=perId.apollopalatino; if(!o||!o.g) return;
  var gU=o.g.geometry, gx=o.g.position.x, gy=o.g.position.y, gz=o.g.position.z, cr=Math.cos(o.ry), sr=Math.sin(o.ry), par=pianoCome(perId.palatino);
  function fa(r){ var B=new RM.Costruttore(); apolloPalatino(B,r); var g=B.geometria();
    g=RM.togliFondiDoppi(g,o.alto*.12,function(x,y,z){ var X=gx+x*cr+z*sr, Z=gz-x*sr+z*cr; return gy+y<=RM.hSuolo(X,Z)+.015 || (par&&par(X,Z,y)); },.004); g.computeBoundingBox(); g.computeBoundingSphere(); return g; }
  var g=fa(true), gC=fa(2);      // giro «Palatino, rovina e facciate»: dal 600 anche la corte delle Danaidi in rovina (colRotte; scelta detta in scheda)
  o.geoVerde=gC;
  RM.moduli.push(function(anno){ var q=anno>=600?gC:anno>=363?g:gU; if(o.g.geometry!==q){ o.g.geometry=q; if(RM.chiediOmbra) RM.chiediOmbra(); } }); })();
/* Il Patriarchio dal 745: la torre di Zaccaria col portico, la scala e il triclinio in cima (patriarchioForma, più sopra): stessa maglia, la geometria cambia con l'anno */
(function(){ var o=perId.patriarchio; if(!o||!o.g) return;
  var B=new RM.Costruttore(); patriarchioForma(B,true); var g=B.geometria(), gU=o.g.geometry, gx=o.g.position.x, gy=o.g.position.y, gz=o.g.position.z, cr=Math.cos(o.ry), sr=Math.sin(o.ry);
  g=RM.togliFondiDoppi(g,o.alto*.12,function(x,y,z){ var X=gx+x*cr+z*sr, Z=gz-x*sr+z*cr; return gy+y<=RM.hSuolo(X,Z)+.015; },.004); g.computeBoundingBox(); g.computeBoundingSphere();
  RM.moduli.push(function(anno){ var q=anno>=745?g:gU; if(o.g.geometry!==q){ o.g.geometry=q; if(RM.chiediOmbra) RM.chiediOmbra(); } }); })();
/* San Pietro prima del 500 (giro «Basiliche bis», 7 dicembre 2026): fino al 478 l'atrio senza i portici laterali, dal 478 al 500 il loro cantiere, poi l'atrio di sempre (atrioPietroPrimo,
   più sopra). Stessa maglia, la geometria cambia con l'anno; le scene dell'800, dell'846 e dell'852 vedono quella di sempre. */
(function(){ var o=perId.pietro; if(!o||!o.g) return;
  var gU=o.g.geometry, gx=o.g.position.x, gy=o.g.position.y, gz=o.g.position.z, cr=Math.cos(o.ry), sr=Math.sin(o.ry);
  function fa(f){ var B=new RM.Costruttore(); o.fa(B,f); var g=B.geometria();
    g=RM.togliFondiDoppi(g,o.alto*.12,function(x,y,z){ var X=gx+x*cr+z*sr, Z=gz-x*sr+z*cr; return gy+y<=RM.hSuolo(X,Z)+.015; },.004); g.computeBoundingBox(); g.computeBoundingSphere(); return g; }
  var g0=fa(0), g1=fa(1), g2=fa(2);      // g2 (giro «Basiliche ter»): dal 500 al 761, l'atrio di sempre senza il mosaico di Paolo I e col baldacchino di quattro colonne
  RM.moduli.push(function(anno){ var q=anno<478?g0:anno<500?g1:anno<761?g2:gU; if(o.g.geometry!==q){ o.g.geometry=q; if(RM.chiediOmbra) RM.chiediOmbra(); } }); })();
/* Santa Croce prima del 350 (giro «Basiliche ter», 7 dicembre 2026): l'aula senza i muri di traverso, che Krautheimer data «verso il 350». Stessa maglia, la geometria cambia con l'anno. */
(function(){ var o=perId.croce; if(!o||!o.g) return;
  var gU=o.g.geometry, gx=o.g.position.x, gy=o.g.position.y, gz=o.g.position.z, cr=Math.cos(o.ry), sr=Math.sin(o.ry);
  var B=new RM.Costruttore(); o.fa(B,0); var g0=B.geometria();
  g0=RM.togliFondiDoppi(g0,o.alto*.12,function(x,y,z){ var X=gx+x*cr+z*sr, Z=gz-x*sr+z*cr; return gy+y<=RM.hSuolo(X,Z)+.015; },.004); g0.computeBoundingBox(); g0.computeBoundingSphere();
  B=new RM.Costruttore(); o.fa(B,2); var g2=B.geometria();      // Sessorio, punto 8 a: senza tetto dal 650 al 725 (santaCroceAperta, più sopra)
  g2=RM.togliFondiDoppi(g2,o.alto*.12,function(x,y,z){ var X=gx+x*cr+z*sr, Z=gz-x*sr+z*cr; return gy+y<=RM.hSuolo(X,Z)+.015; },.004); g2.computeBoundingBox(); g2.computeBoundingSphere();
  RM.moduli.push(function(anno){ var q=anno<350?g0:anno>=650&&anno<725?g2:gU; if(o.g.geometry!==q){ o.g.geometry=q; if(RM.chiediOmbra) RM.chiediOmbra(); } }); })();
/* La porticus senza tetto (10 dicembre 2026, Sessorio, punto 8 a; fascicolo src/testi/dossier/sessorio.md, tabella unica, «Porticus triumphi», anni, e decisione 10): dalla fine
   del VI secolo l'area è «essenzialmente disabitata», edifici abbandonati e spogliati (FOLD&R 124, p. 3); nessuna data di crollo; oggi ne restano tratti nel convento e il capo
   sepolto. Il tetto lo toglie la regola dei tetti lasciati (TETTO: dal 550, metà in 150 anni); dal 750 (scelta: quando la regola lo ha quasi tutto tolto) la geometria senza falde
   né cono, coi muri e l'anello del capo in piedi per intero e la cima rotta (POR_ROTTA, più sopra). Stessa maglia: la cisterna, nella stessa voce, non cambia */
(function(){ var o=perId.sessoriopalazzo; if(!o||!o.g) return;
  var gU=o.g.geometry, gx=o.g.position.x, gy=o.g.position.y, gz=o.g.position.z, cr=Math.cos(o.ry||0), sr=Math.sin(o.ry||0);
  function fa(por){ POR_ROTTA=por; CIS_ROTTA=true; var B=new RM.Costruttore(); o.fa(B); POR_ROTTA=false; CIS_ROTTA=false; var g=B.geometria();      // 10 dicembre 2026 (punto 8 b): in tutte e due la cisterna rotta (cisternaRotta, dal 600)
    g=RM.togliFondiDoppi(g,o.alto*.12,function(x,y,z){ var X=gx+x*cr+z*sr, Z=gz-x*sr+z*cr; return gy+y<=RM.hSuolo(X,Z)+.015; },o.alza||.004); g.computeBoundingBox(); g.computeBoundingSphere(); return g; }
  var gC=fa(false), g=fa(true);      // gC: dal 600 la cisterna rotta, la porticus ancora col tetto; g: dal 750 anche la porticus senza tetto
  RM.moduli.push(function(anno){ var q=anno>=750?g:anno>=600?gC:gU; if(o.g.geometry!==q){ o.g.geometry=q; if(RM.chiediOmbra) RM.chiediOmbra(); } }); })();      // il verde dei ruderi resta quello di prima (sulla geometria in uso): sulle cime alte lo toglie già la regola dei tetti (senzaTetto, più sotto); sulla cisterna, dal 600, VERDE_VIA
/* L'aula absidata senza il tetto della navata dal 700 (aulaAbsidataAperta, più sopra; riserva 870): stessa maglia, la geometria cambia con l'anno. TETTO resta k 0 (il catino è
   muratura): il tetto di legno lo toglie la geometria. Il verde dei ruderi cresce su questa (sulla geometria in uso stava sul tetto piano dell'aula piena, e senza tetto resterebbe sospeso) */
(function(){ var o=perId.sessorioaula2; if(!o||!o.g) return;
  var gU=o.g.geometry, gx=o.g.position.x, gy=o.g.position.y, gz=o.g.position.z, cr=Math.cos(o.ry), sr=Math.sin(o.ry);
  var B=new RM.Costruttore(); o.fa(B,1); var g=B.geometria();
  g=RM.togliFondiDoppi(g,o.alto*.12,function(x,y,z){ var X=gx+x*cr+z*sr, Z=gz-x*sr+z*cr; return gy+y<=RM.hSuolo(X,Z)+.015; },o.alza||.004); g.computeBoundingBox(); g.computeBoundingSphere();
  o.geoVerde=g;
  RM.moduli.push(function(anno){ var q=anno>=700?g:gU; if(o.g.geometry!==q){ o.g.geometry=q; if(RM.chiediOmbra) RM.chiediOmbra(); } }); })();
/* Il Castrense dal 600 (10 dicembre 2026, Sessorio, punto 8 b; CAS_ROTTA, più sopra): la metà nord spogliata e più bassa. Anno scelto, come il palazzo «spogliato» (decisione 2:
   «dal 600, S»). Lo stato resta «chiuso»: «spogliato» scurirebbe e farebbe crollare con lo shader anche la metà sud, che sta nelle mura. Stessa maglia, la geometria cambia con
   l'anno; il verde resta quello di prima, tolto dove la cima è caduta (VERDE_VIA) */
(function(){ var o=perId.castrensemura; if(!o||!o.g) return;
  var gU=o.g.geometry, gx=o.g.position.x, gy=o.g.position.y, gz=o.g.position.z, cr=Math.cos(o.ry), sr=Math.sin(o.ry);
  CAS_ROTTA=true; var B=new RM.Costruttore(); o.fa(B); CAS_ROTTA=false; var g=B.geometria();
  g=RM.togliFondiDoppi(g,o.alto*.12,function(x,y,z){ var X=gx+x*cr+z*sr, Z=gz-x*sr+z*cr; return gy+y<=RM.hSuolo(X,Z)+.015; },o.alza||.004); g.computeBoundingBox(); g.computeBoundingSphere();
  CAS_DY=piede(CAS.x,CAS.z,3)-quota(CAS.x,CAS.z)-.05;      // lo spostamento in quota di luogo(): la cima della campata nel riferimento della voce è CAS_HB + CAS_DY
  RM.moduli.push(function(anno){ var q=anno>=600?g:gU; if(o.g.geometry!==q){ o.g.geometry=q; if(RM.chiediOmbra) RM.chiediOmbra(); } }); })();
/* La porticus fuori dalle mura senza tetto dal 750 (10 dicembre 2026, Sessorio, punto 8 b; riserva 889): come il tratto dentro (POR_ROTTA), coi muri in piedi e la cima rotta,
   senza falde né timpani; circo, spina, palco e obelisco non cambiano (stessa voce, stessa geometria del circo). Il verde resta quello di prima */
(function(){ var o=perId.varianofuori; if(!o||!o.g) return;
  var gU=o.g.geometry, gx=o.g.position.x, gy=o.g.position.y, gz=o.g.position.z, cr=Math.cos(o.ry||0), sr=Math.sin(o.ry||0);
  POR_ROTTA=true; var B=new RM.Costruttore(); o.fa(B); POR_ROTTA=false; var g=B.geometria();
  g=RM.togliFondiDoppi(g,o.alto*.12,function(x,y,z){ var X=gx+x*cr+z*sr, Z=gz-x*sr+z*cr; return gy+y<=RM.hSuolo(X,Z)+.015; },o.alza||.004); g.computeBoundingBox(); g.computeBoundingSphere();
  RM.moduli.push(function(anno){ var q=anno>=750?g:gU; if(o.g.geometry!==q){ o.g.geometry=q; if(RM.chiediOmbra) RM.chiediOmbra(); } }); })();
/* Il Settizodio senz'acqua dal 537 e caduto nel mezzo dal 780 (settizodioFacciata, più sopra): stessa maglia, tre geometrie; il verde dei ruderi cresce su quella del 780 */
(function(){ var o=perId.settizodio; if(!o||!o.g) return;
  var gU=o.g.geometry, gx=o.g.position.x, gy=o.g.position.y, gz=o.g.position.z, cr=Math.cos(o.ry), sr=Math.sin(o.ry);
  function fa(f){ var B=new RM.Costruttore(); settizodioFacciata(B,f); var g=B.geometria();
    g=RM.togliFondiDoppi(g,o.alto*.12,function(x,y,z){ var X=gx+x*cr+z*sr, Z=gz-x*sr+z*cr; return gy+y<=RM.hSuolo(X,Z)+.015; },.004); g.computeBoundingBox(); g.computeBoundingSphere(); return g; }
  var gS=fa(1), gR=fa(2); o.geoVerde=gR;
  RM.moduli.push(function(anno){ var q=anno>=780?gR:anno>=537?gS:gU; if(o.g.geometry!==q){ o.g.geometry=q; if(RM.chiediOmbra) RM.chiediOmbra(); } }); })();
/* La Magna Mater con la casa di Romolo fino al 400 (Palatino quater; CASA_ROMOLO e la capanna nella voce magnamater): stessa maglia, due geometrie */
(function(){ var o=perId.magnamater; if(!o||!o.g) return;
  CASA_ROMOLO=true; var B=new RM.Costruttore(); o.fa(B); CASA_ROMOLO=false;
  var g=B.geometria(), gU=o.g.geometry, gx=o.g.position.x, gy=o.g.position.y, gz=o.g.position.z, cr=Math.cos(o.ry), sr=Math.sin(o.ry), par=pianoCome(perId.palatino);
  g=RM.togliFondiDoppi(g,o.alto*.12,function(x,y,z){ var X=gx+x*cr+z*sr, Z=gz-x*sr+z*cr; return gy+y<=RM.hSuolo(X,Z)+.015 || (par&&par(X,Z,y)); },o.alza||.004); g.computeBoundingBox(); g.computeBoundingSphere();      // o.alza: lo stesso spostamento dei fondi della geometria di sempre
  RM.moduli.push(function(anno){ var q=anno<400?g:gU; if(o.g.geometry!==q){ o.g.geometry=q; if(RM.chiediOmbra) RM.chiediOmbra(); } }); })();
/* La Vigna Barberini fino al 390 (Palatino sexies): la stessa geometria con le file di arbusti nelle aiuole (VIGNA_ARBUSTI); dal 390, spogliata, quella di sempre, su cui cresce il verde */
(function(){ var o=perId.vignabarberini; if(!o||!o.g||RM.piccolo) return;
  VIGNA_ARBUSTI=true; var B=new RM.Costruttore(); o.fa(B); VIGNA_ARBUSTI=false;
  var g=B.geometria(), gU=o.g.geometry, gx=o.g.position.x, gy=o.g.position.y, gz=o.g.position.z, cr=Math.cos(o.ry), sr=Math.sin(o.ry), par=pianoCome(perId.palatino);
  g=RM.togliFondiDoppi(g,o.alto*.12,function(x,y,z){ var X=gx+x*cr+z*sr, Z=gz-x*sr+z*cr; return gy+y<=RM.hSuolo(X,Z)+.015 || (par&&par(X,Z,y)); },o.alza||.004); g.computeBoundingBox(); g.computeBoundingSphere();
  RM.moduli.push(function(anno){ var q=anno<390?g:gU; if(o.g.geometry!==q){ o.g.geometry=q; if(RM.chiediOmbra) RM.chiediOmbra(); } }); })();
/* Domus Flavia e Domus Augustana dal 790: le sale grandi scoperte (SALE_GIU e sala(), più sopra). Stessa maglia, la geometria cambia nel 790; il verde dei ruderi cresce su questa */
['domusflavia','domusaugustana'].forEach(function(id){ var o=perId[id]; if(!o||!o.g) return;
  var gU=o.g.geometry, gx=o.g.position.x, gy=o.g.position.y, gz=o.g.position.z, cr=Math.cos(o.ry), sr=Math.sin(o.ry), par=pianoCome(perId.palatino), tardo=id==='domusaugustana';
  function fa(giu,rov){ SALE_GIU=giu; STADIO_TARDO=tardo; ROVINA_PAL=rov||0; var B=new RM.Costruttore(); o.fa(B); SALE_GIU=false; STADIO_TARDO=false; ROVINA_PAL=0;      // Palatino quater: per la Augustana anche lo stadio dal 500 (STADIO_TARDO); rov: la rovina dall'800 (1) e dall'847 (2), si veda ROVINA_PAL
    var g=RM.togliFondiDoppi(B.geometria(),o.alto*.12,function(x,y,z){ var X=gx+x*cr+z*sr, Z=gz-x*sr+z*cr; return gy+y<=RM.hSuolo(X,Z)+.015 || (par&&par(X,Z,y)); },o.alza||.004); g.computeBoundingBox(); g.computeBoundingSphere(); return g; }
  var g=fa(true), gT=tardo?fa(false):gU, gR1=fa(true,1), gR2=fa(true,2);
  o.geoVerde=gR2;      // il verde cresce sulle creste più basse (dall'847): prima dell'800 resta dentro i muri interi
  RM.moduli.push(function(anno){ var q=anno>=847?gR2:anno>=800?gR1:anno>=790?g:anno>=500?gT:gU; if(o.g.geometry!==q){ o.g.geometry=q; if(RM.chiediOmbra) RM.chiediOmbra(); } }); });
/* Lo spaccato della basilica di Massenzio (29 novembre 2026; l'utente: «fai vedere il colosso con uno spaccato della basilica»). La basilica ha due geometrie fatte dalla
   stessa funzione (basilicaMassenzio): quella intera e quella aperta, senza tetti, volta della navata, volte e parte alta della navata sud, semicupola dell'abside ovest.
   Aprire scambia la geometria della stessa maglia: niente piani di taglio, niente shader nuovi, nessun disegno in più (a basilica chiusa la geometria aperta non si disegna).
   Si apre dal bottone delle schede della basilica e del colosso (js/pagina.js) e da sé con la scheda del colosso; si richiude chiudendo la scheda o cambiando anno.
   Non dopo l'847: la volta è caduta e il colosso non c'è più. La camera va da sud-est, alta, sulla navata e sull'abside ovest. */
(function(){ var o=perId.massenzio; if(!o||!o.g) return;
  var B=new RM.Costruttore(); basilicaMassenzio(B,true); var gA=B.geometria(), gC=o.g.geometry; gA.computeBoundingBox(); gA.computeBoundingSphere(); gC.computeBoundingSphere(); o.geoVerde=gA;      // il verde dei ruderi (più sotto) cresce solo sulle parti che restano anche aperta
  /* 6 dicembre 2026 (giro delle basiliche civili): una terza geometria, chiusa e senza le tegole di bronzo, dal 630 (Onorio I le prende per San Pietro): si vede il dorso delle
     volte. Stessa maglia, stesso materiale: si scambia la geometria come per lo spaccato, nessun disegno in più. I fondi doppi tolti come per le altre (più sopra). */
  var B2=new RM.Costruttore(); basilicaMassenzio(B2,false,true); var gS=B2.geometria();
  (function(){ var gx=o.g.position.x, gy=o.g.position.y, gz=o.g.position.z, cr=Math.cos(o.ry||0), sr=Math.sin(o.ry||0);
    gS=RM.togliFondiDoppi(gS,o.alto*.12,function(x,y,z){ var X=gx+x*cr+z*sr, Z=gz-x*sr+z*cr; return gy+y<=RM.hSuolo(X,Z)+.015; },.004); })();
  gS.computeBoundingBox(); gS.computeBoundingSphere(); o.geoSpoglia=gS;
  var B3=new RM.Costruttore(); basilicaMassenzio(B3,true,true); var gAS=B3.geometria(); gAS.computeBoundingBox(); gAS.computeBoundingSphere();      // lo spaccato dopo il 630: anche la navata nord senza bronzo
  function chiusa(anno){ return anno>=630?gS:gC; }
  var aperto=false, annoAp=null, minPrima=null;
  function puo(anno){ return anno>=312&&anno<846.6&&RM.statoMonumento('massenzio',anno).s0!=='assente'; }
  function vista(){ function g(lx,lz){ return globale(o,lx,lz); } var t=g(-3.7,.1), c=g(.4,4.3), y0=o.g.position.y;
    var v=RM.adatta({t:t,c:[c[0],y0+4.4,c[1]]}), d=Math.hypot(v.c[0]-v.t[0],v.c[1]-RM.h(v.t[0],v.t[1])-1,v.c[2]-v.t[1]);
    if(RM.controlli){ if(minPrima==null) minPrima=RM.controlli.minDistance; RM.controlli.minDistance=Math.min(RM.controlli.minDistance,d*.85); }
    if(RM.volaA) RM.volaA(v.t,v.c,1.6); }
  function metti(si,anno){
    if(si&&!puo(anno)) si=false;
    if(si===aperto) return aperto;
    aperto=si; annoAp=si?anno:null; o.g.geometry=si?(anno>=630?gAS:gA):chiusa(anno);
    if(!si&&RM.controlli&&minPrima!=null){ RM.controlli.minDistance=Math.max(RM.controlli.minDistance,minPrima); minPrima=null; }
    if(RM.chiediOmbra) RM.chiediOmbra();
    return aperto; }
  RM.spaccato={
    puo:function(anno,id){ return puo(anno)&&(id!=='colossocostantino'||RM.statoMonumento('colossocostantino',anno).s0==='uso'); },
    aperto:function(){ return aperto; },
    apri:function(si,anno,senzaVolo){ var r=metti(!!si,anno); if(r&&!senzaVolo) vista(); return r; }
  };
  RM.moduli.push(function(anno){ if(aperto&&Math.abs(anno-annoAp)>.01) metti(false,anno);      // cambiando anno si richiude
    if(!aperto&&o.g.geometry!==chiusa(anno)){ o.g.geometry=chiusa(anno); if(RM.chiediOmbra) RM.chiediOmbra(); } });      // e prima o dopo il 630 la basilica ha o non ha le tegole di bronzo
})();
RM.MONUMENTI=M.filter(function(o){ return o.nome; }).concat([{id:'mura', nome:'Mura Aureliane', x:106,z:-203, raggio:28, alto:2}, {id:'acquedotti', nome:'Acquedotti', note:{chiuso:'tagliati nel 537'}, x:249,z:12, raggio:30, alto:3},
  {id:'antoniniano', nome:'Acquedotto Antoniniano', note:{chiuso:'tagliato nel 537'}, x:120,z:200, raggio:26, alto:2}]);

/* stato in un dato anno: {s0, s1, t}, con t che sfuma nei sei anni prima del cambio. Le comparse decadono verso il 500. */
var COMPARSA=[[0,'uso'],[500,'chiuso']];
RM.statoMonumento=function(id,anno){
  var st=D.MONUMENTI[id]||COMPARSA, i=0, k;
  for(k=0;k<st.length;k++) if(anno>=st[k][0]) i=k;
  var s0=anno<st[0][0]?'assente':st[i][1], prossimo=st[i+1];
  var brusco=prossimo&&(prossimo[1]==='bruciato'||prossimo[1]==='spogliato'||prossimo[1]==='crollato'||(prossimo[1]==='assente'&&(id==='adrianostatue'||id==='colosso'||id==='castrapretorio'||id==='curiaantica'||id==='curiastatue'||id==='focastatua'||id==='fiaccola357'||id==='colonnatraianastatua'||id==='rotondavaticana'||id==='circoneronenord'||id==='castranova'||id==='sessorioaula'||id==='sessoriano'||id==='hortisessorianiviali'||id==='hortidomitiaeviali'||id==='domussessorio')));      /* anche il Colosso sparisce di colpo: non si accorcia negli anni prima; i Castra Praetoria, smantellati dopo il 312, nel 312 sono ancora interi */      // le statue del mausoleo cadono in un giorno (537)
  var inizio=prossimo&&s0==='assente'&&D.CANTIERI&&D.CANTIERI[id];      // inizio dei lavori, dove la scheda lo dice (CANTIERI in js/dati.js)
  return {s0:s0, s1:prossimo?prossimo[1]:s0, t:prossimo?RM.sfuma(inizio||prossimo[0]-(brusco?.4:6),prossimo[0],anno):0};
};
/* Degrado in due tempi.
   c = incuria: dal 390 circa la manutenzione pubblica si dirada per tutti, e accelera dopo la chiusura. Si vede come crepe, colature, erba, coppi mancanti.
   r = crolli veri e propri: pochi, e solo decenni dopo la chiusura; alla fine del VI secolo i grandi edifici sono ancora in piedi.
   Fino al 23 novembre 2026 alla chiusura toglieva subito un poco di cima a ogni tratto: sul tetto di Giove Capitolino il colmo si spezzava a blocchi e il tempio sembrava spaccato (l'utente: «fai delle crepe, non che si spacchi a metà»).
   Le basiliche cristiane sono tenute in ordine; il mausoleo di Adriano, ormai fortezza, quasi. */
var CURA={laterano:0, santamarianova:0, santadriano:0, curia:.5, curiaantica:.5, pantheonchiesa:0, patriarchio:0, triclinioleone:0, pietro:0, croce:0, lorenzo:0, lorenzopelagio:0, agnese:0, paolo:0, sabina:0, mariamaggiore:0, stefano:0, cosma:0, monasteripietro:0, campanilepietro:0, porticopietro:0, scholae:0, leonine:0, costanza:0, agneseonorio:0, paolocostantino:0, tegolepietro:0, obeliscovaticano:.2, andreapietro:0, rotondavaticana:0, necropolivaticana:0, petronilla:0, monasteripietro2:0, episcopiapietro:0, scholae2:0, ospizionaumachia:0, mulini:0, casenerva:0, foca:.4, focastatua:.4, fiaccola357:.4, curiastatue:.5, adriano:.35, arcocostantino:.5, arcotito:.5, arcoseveroforo:.5, colonnatraiana:.5, testaccio:.5, colosso:0, obelisco357:.4, fangocirco:0, giano:.5, argentari:.5, arcogallieno:.5, ottaviapropileo:.4, marcoaurelio:0, marcoaureliolat:0, pigna:0, pignapietro:0};      // 27 novembre 2026: i tre archi usciti dai gruppi, come gli altri archi in uso; il propileo d'Ottavia, che è in piedi oggi con le sue colonne, perde meno pezzi
/* «abbandonato» (25 novembre 2026, l'utente: «Ok» alla proposta della verifica degli anacronismi, src/testi/audit-anacronismi.md): non più in uso, ma la struttura regge
   per secoli (la cupola di Minerva Medica fino al 1828, il Pantheon fra il 392 e il 609, i templi del Foro Boario diventati chiese). Prende l'incuria della chiusura
   (sporco, crepe, erba, coppi mancanti: uCrepe) ma niente crolli (uRovina resta a zero), finché un evento non li porta (terremoto, incendio, cava). Uno «spogliato»
   che viene dopo toglie i bronzi senza far cadere nulla.
   Dal 25 novembre 2026, sera, anche v (verde: erba, muschio, umido) e i (intonaco caduto, crepe grandi), per lo shader del degrado (DEGRADO in js/costruttore.js):
   crescono con gli anni d'abbandono, poco dopo qualche decennio (nel 600 le terme di Diocleziano sono a un terzo), tutto dopo trecento anni. Meno sui templi del Foro Boario,
   sulla Meta Sudans e sull'arco di Gallieno. Le misure sono una resa, non una fonte.
   Il Pantheon (25 novembre 2026, l'utente: nel 600 «quasi invariato»): prima aveva un terzo del verde e un quinto dell'intonaco caduto e non si vedeva nulla; ora quasi
   come gli altri (erba sui gradoni e sulle cornici, muschio e umido sulla rotonda, intonaco caduto a chiazze; dal 609 ripulito per gradi, con una parte dei segni che resta: si veda RIUSO), ma niente crolli
   e niente tegole cadute (uCoppi a zero: le tegole di bronzo ci sono fino al 663, quando le toglie Costante II; la scheda: «nel 609 il papa riceve un edificio intero»).
   Prima nel 500 e nel 600 la calotta mostrava buchi dove mancavano le tegole: un crollo che le fonti non dicono. */
var MISURA_V={pantheon:.9, foroboario:.45, metasudans:.5, esquilino:.7, colosseo:.85}, MISURA_I={pantheon:.9, foroboario:.4, metasudans:.6, esquilino:.6, colosseo:.25, marcello:.35};      // colosseo e Marcello (27 novembre 2026): facciate di travertino pieno, senza intonaco da far cadere; il poco che cade è dei muri di mattoni interni
/* VERDE_OVUNQUE (27 novembre 2026; l'utente: «La Roma dell'800 deve sembrare al visitatore una città magnifica in rovine… anche le macerie, tipo con le edere ed altre piante sopra»).
   Fino a oggi il verde (v), l'intonaco caduto (i) e i cespugli e l'edera dei ruderi venivano solo dallo stato «abbandonato»: il Colosseo, i Fori, il Circo, lo stadio di Domiziano,
   i monumenti «chiusi» o usati come cava restavano puliti per secoli, come pietra appena tagliata. Ora contano gli anni da quando il monumento è uscito dall'uso, qualunque sia lo
   stato (chiuso, cava, spogliato, bruciato, crollato). Quanto verde e in quanto tempo resta una resa, uguale per tutti: nessuna fonte letta misura il verde sui monumenti nell'800;
   le fonti dicono solo «erba», «arbusta», «dumi et vepres» (src/testi/vita-roma-fonti.md, «Le piante dell'incolto»). */
/* TENUTA (27 novembre 2026): quota dei crolli (r) che un monumento prende davvero. Regola: ciò che resta in piedi oggi nell'800 c'era; dove il taglio uniforme di rmCrollo
   abbassava una parte che oggi è in piedi, qui si toglie. Colosseo: l'anello esterno a nord è ancora intero fino all'attico (Platner e Ashby, Amphitheatrum Flavium); la
   cava del VI-IX secolo resta sul solo fronte sud (uSud, più sotto). Prima il modello lo abbassava tutto attorno di un quarto. */
var TENUTA={colosseo:0, domusaugustana:.35, domusflavia:.4, tiberiana:.5, apollopalatino:.3};      // i palazzi del Palatino e Apollo (7 dicembre 2026): la rovina è disegnata nella geometria (ROVINA_PAL, creste a gradini; la corte di Apollo dal 600): il taglio dello shader tutto attorno faceva denti triangolari su ogni cresta, e qui resta a un terzo-metà
/* TETTO (giro 4c, 7 dicembre 2026): la regola unica dei tetti degli edifici lasciati. Nessuna fonte letta dice quando caddero i tetti di un edificio antico abbandonato; le
   fonti lette sul legno dei tetti (Liber Pontificalis, vite di Adriano I e di Leone III: frasi in src/testi/vita-roma-fonti.md, «I tetti degli edifici lasciati») parlano di
   chiese curate e dicono che anche lì, dopo secoli, le travi «vetustas ad modicumque ruituras» andavano cambiate. Scelta del modello, detta nel piede e nelle schede: un tetto
   di legno che nessuno ripara perde le prime tegole dopo 60-80 anni, metà della copertura in 150, dopo 250 anni restano solo travi spezzate e poi nulla (t in grezza, uTetto
   nello shader dei coppi in js/costruttore.js). Gli anni si contano dal primo stato che non è più l'uso. Ciò che torna in uso ha il tetto rifatto (RM.rovina). Qui le eccezioni:
   k 0 per le coperture di calcestruzzo, volte e cupole, che il modello non fa cadere senza una fonte (i coppi sopra le volte restano dov'erano); da: per i tetti di bronzo gli
   anni si contano dallo spoglio, perché finché il bronzo c'è il legno resta asciutto (foro di Traiano: «its roof was of timber covered with bronze», Pausania in Platner e Ashby;
   Venere e Roma: «covered with gilt tiles», Platner e Ashby; tutte e due spogliate nel 663, anno del modello). Massenzio ha la sua geometria del dorso delle volte (dal 630). */
var TETTO={colosseo:{k:0}, circo:{k:0}, caracalla:{k:0}, diocleziano:{k:0}, traiano:{k:0}, termecostantino:{k:0}, tito:{k:0}, termenerone:{k:0}, termeagrippa:{k:0}, minervamedica:{k:0}, massenzio:{k:0}, pantheon:{k:0}, sessorioaula2:{k:0},
  forotraiano:{da:663}, venere:{da:663}, domusflavia:{da:700}, domusaugustana:{da:700}, tiberiana:{da:700}};      // i palazzi del Palatino (7 dicembre 2026, giro «Palatino, rovina e facciate»): gli anni dei tetti si contano dal 700 e non dal 750, perché l'ultima cura letta è quella del 686 (epitaffio di Platone, RESTAURI) e Augenti (1999) dice la sommità del colle «progressivamente» priva di edifici; scelta, detta nelle schede
/* Quale parte cade, dove una fonte letta lo dice (26 novembre 2026; lo shader in taglio e rmCrollo, js/costruttore.js). zona: [dx, dz, da, a] in coordinate del monumento,
   il piano che divide la parte che regge (prima di «da») da quella che cade (dopo «a»); peso: [chi regge, chi cade]; base: taglio fisso in più nella parte che cade,
   in frazioni dell'altezza, che arriva col crollo; muri: 0 se cadde solo il tetto. Gli altri monumenti crollano col campo continuo, uguale ovunque. */
var CROLLI={
  massenzio:{zona:[0,1,-1.25,-1.05], peso:[.05,1.3], base:.45},      // 29 novembre 2026, pianta nuova: il muro nord della navata sta fra z -1,5 e -1,25 e regge con la navata nord (oggi in piedi i tre archi verso la navata)      // Platner e Ashby, Basilica Constantini (letta il 26 novembre 2026): «The south aisle and the roof of the nave probably collapsed in the earthquake of Leo IV in 847»; «the north wall and the north aisle … are still standing». Qui -z è il nord e la navata nord va da z -3,3 a -1,3: regge lei, con il muro nord e l'abside nord; cade tutto ciò che nella navata centrale e in quella sud sta sopra le volte laterali (base 0,45: sopra 2,4 unità su 4,4, l'imposta delle volte), cioè la volta e le pareti alte della navata, e la navata sud scende ancora, per campate. Che con la volta cadessero anche le pareti alte e quanto in basso arrivi la rottura è una resa; «probably» è di Platner e Ashby
  foroaugusto:{zona:[-1,0,-5.1,-4.6], peso:[0,1]},      // 27 novembre 2026. La scheda: «Restano tre colonne del tempio con l'architrave, alte 15,30 metri, il podio e il grande muro di fondo». Il muro tagliafuoco del modello sta a x da 5,25 a 5,75 (nel riferimento del foro): regge intero (peso 0); portici, esedre e tempio, davanti, prendono il taglio della cava. Prima la cava abbassava anche il muro fino a due terzi
  arcoclaudio:{zona:[1,0,-.25,.25], peso:[.5,1.4], base:.5},      // 27 novembre 2026. Platner e Ashby, Arcus Claudii: «It seems to have been in ruins as early as the eighth century»: dal 700 metà dell'arco scende a metà altezza. Quale metà e quanto è una resa: la fonte dice solo «in ruins»
  domusaugustana:{zona:[1,0,7.65,7.8], peso:[1,0]},      // 28 novembre 2026. Platner e Ashby, Domus Augustiana: le sostruzioni di Settimio Severo «still tower over the valley of the circus Maximus»: la parte di Severo (x da 7,8 in su nel riferimento della voce) regge intera (peso 0) quando il palazzo e lo stadio, senza cura dal 720 e scossi nell'847 (ipotesi di Platner e Ashby), perdono tetti e cime
  emiliarovina:{zona:[0,-1,-1.40,-1.36], peso:[0,1], base:.6},      // 6 dicembre 2026. Platner e Ashby, Basilica Aemilia: «The final ruin of the whole, which caused the collapse of the brick wall at the back of the tabernae, may best be attributed to the earthquake of Leo IV in 847»: dall'847 cade ciò che sta sul lato dell'aula (il muro di mattoni sta a z 1,3); tabernae, angolo nord-ovest e casa privata, davanti, reggono
  paolo:{zona:[0,0,-2,-1], peso:[1,1], muri:0}      // Annali del regno dei Franchi, 801: «tectum basilicae beati Pauli apostoli magna ex parte cum suis trabibus decidit»: cade il tetto, non i muri
};
/* La quota del taglio di rmCrollo (js/costruttore.js) rifatta qui, con le ottave fini al loro valore medio: serve a posare macerie e verde dove la cima è caduta davvero.
   rv: il risultato di RM.rovina; muri: per le murature vale il peso dei muri. */
function crolloJS(o,lx,lz,rv,muri){
  var cr=CROLLI[o.id]||{zona:[0,0,-2,-1],peso:[1,1]}, t=Math.min(1,Math.max(0,(lx*cr.zona[0]+lz*cr.zona[1]-cr.zona[2])/(cr.zona[3]-cr.zona[2]))), zs=t*t*(3-2*t), m=cr.peso[0]+(cr.peso[1]-cr.peso[0])*zs;
  var kl=.5+.2*Math.sin(lx*.37+lz*.21+1.3)+.16*Math.sin(-lx*.19+lz*.43+4.1)+.1*Math.sin(lx*.71-lz*.53+2.2), k=.55*kl+.225;
  return ((rv.r||0)*(.1+2*Math.min(1,Math.max(0,(k-.3)/.42)))*m+(cr.base||0)*(rv.k||0)*zs)*(muri&&cr.muri!=null?cr.muri:1);
}
function grezza(id,anno){      // il degrado senza i ritorni in uso graduali (si veda RM.rovina, più sotto)
  var st=D.MONUMENTI[id]||COMPARSA, da=null, dc=null, spoglio=0, fuoco=0, crollo=0, scavo=0, rinato=false, k, cura=CURA[id]==null?1:CURA[id], q, y, dk=null;
  for(k=0;k<st.length;k++){
    q=st[k][1]; y=st[k][0];
    if(q==='uso'){ if(k>0 && st[k-1][1]!=='assente' && anno>=y){ da=null; dc=null; spoglio=0; fuoco=0; crollo=0; scavo=0; dk=null; rinato=true; } continue; }   // riaperto: qui si azzera; quanto resta dei segni lo decide RM.rovina (RIUSO)
    if(q!=='assente' && anno>=y-3 && dk==null) dk=y;      // il primo cambio dopo l'ultimo uso: da qui si contano gli anni d'abbandono
    if(anno>=y-3 && q==='abbandonato' && dc==null) dc=y;
    if(anno>=y-3 && (q==='chiuso'||q==='bruciato'||(q==='spogliato'&&dc==null)) && da==null) da=y;
    if(q==='spogliato'||q==='bruciato') spoglio=Math.max(spoglio,RM.sfuma(y-.4,y+.3,anno));
    if(q==='bruciato') fuoco=RM.sfuma(y-.4,y+.3,anno);       // un incendio porta via subito il tetto e parte dei muri
    if(q==='crollato') crollo=RM.sfuma(y-.4,y+.1,anno);      // terremoto: cede il tetto
    if(q==='cava'){ if(anno>=y-3 && da==null) da=y; scavo=RM.sfuma(y,y+200,anno); spoglio=Math.max(spoglio,.6*RM.sfuma(y,y+40,anno)); }   // smontato poco a poco, dall'alto: prima le coperture e i rivestimenti
  }
  var d0=da==null?dc:(dc==null?da:Math.min(da,dc)), chiuso=d0==null?0:RM.sfuma(0,70,anno-d0), eta=da==null?0:anno-da, regge=da==null&&dc!=null;      // regge: abbandonato, la struttura resta in piedi
  var ea=d0==null?0:anno-d0, mv=MISURA_V[id]==null?1:MISURA_V[id], mi=MISURA_I[id]==null?1:MISURA_I[id];      // anni d'abbandono: dal 27 novembre 2026 da qualunque stato che non sia l'uso (si veda VERDE_OVUNQUE)
  var tt=TETTO[id], et=(tt&&tt.da!=null)?(dk==null||anno<tt.da?0:anno-tt.da):(dk==null?0:anno-dk), t=(tt&&tt.k!=null?tt.k:1)*(.5*RM.sfuma(60,150,et)+1.1*RM.sfuma(150,250,et));      // il tetto di legno che nessuno ripara (giro 4c; si veda TETTO)
  return {t:t, v:d0==null?0:mv*(.25+.75*RM.sfuma(0,300,ea))*RM.sfuma(0,25,ea), i:d0==null?0:mi*(.25+.75*RM.sfuma(20,260,ea))*RM.sfuma(5,40,ea), r:(da==null?0:.15*RM.sfuma(20,120,eta)+.04*RM.sfuma(120,320,eta))+(regge?0:.07*spoglio)+.2*fuoco+.2*crollo+.1*scavo, s:spoglio,
          c:Math.min(1,Math.max(.45*crollo,cura*(rinato?.35:1)*(.62*RM.sfuma(390,570,anno)+.45*chiuso+.2*spoglio+.5*fuoco+.3*scavo))), k:crollo, dk:dk, dv:dc};
}
/* Ritorno in uso (26 novembre 2026; l'utente: il Pantheon nel 610 «più nuovo che nel 390» non è credibile; e sulla regola generale: «Ok a meno che le fonti non dicano altro»).
   Fino al 25 novembre l'uso che seguiva un abbandono azzerava tutto in un istante: erba, muschio, intonaco caduto, crepe, bronzo brunito. Ora, caso di base:
   - la pulizia comincia mezzo anno prima della data del ritorno e dura tre anni e mezzo (p, da 0 a 1);
   - via l'erba, il muschio, i cespugli e l'edera (uPulito nello shader, crescita del verde più sotto);
   - resta una parte dei segni, tanto più grande quanto più lungo è stato l'abbandono: dal 25% (pochi anni) al 50% (trecento anni) del verde-sporco (colature, umido,
     bronzo brunito), delle crepe e dell'incuria; dell'intonaco caduto ne resta il 60% di quella parte (è la cosa che si ripara per prima); i crolli si riparano (un
     edificio che si usa ha il tetto), gli spogli no (ciò che è stato portato via non torna). La tinta dello stato si schiarisce, ma un poco della vecchia resta.
   - il degrado dell'edificio in uso continua sopra questi resti (si prende il più alto dei due).
   Quanto si pulisca e in quanti anni è una resa, uguale per tutti, finché una fonte letta non dica altro: allora la voce di RIUSO la scavalca, con la fonte accanto.
   Campi: da (anni dal ritorno all'inizio dei lavori), durata, resta (quota dei segni che restano, al posto di quella calcolata), intonaco (quota dell'intonaco caduto
   che resta, fra i segni), ripara (quota dei crolli riparati), da_chi (il monumento di cui eredita i segni, se è un altro oggetto del modello: la stessa fabbrica). */
var RIUSO={
  pantheon:{},      // regola di base. Liber Pontificalis, vita di Bonifacio IV (LXVIIII nell'ed. Duchesne, I p. 317; LXVIII 2 per Platner e Ashby): «petiit a Focate principe templum qui appellatur Pantheum, in quo fecit ecclesiam beatae Mariae semper virginis et omnium martyrum; in qua ecclesia princeps dona multa optulit». Nessun lavoro nominato; Platner e Ashby (voce Pantheon) neppure
  paolo:{da:-2.5, durata:2.5},      // regola di base per i segni; il tetto (il solo crollo) si ricostruisce: la scheda (dati.js) «papa Leone III lo ricostruisce», dal Liber Pontificalis, che qui non è stato riletto. L'806 del modello è la riapertura, quindi i lavori finiscono lì e non dopo: due anni e mezzo è una resa
  santadriano:{da_chi:'curia'}      // la Curia diventata chiesa (Liber Pontificalis, vita di Onorio I, dalla scheda: «vi fa la chiesa del beato Adriano»; anno ignoto): eredita i segni della Curia e li perde per la regola di base. La Curia nel modello non fu abbandonata: restano poche crepe
};
RM.rovina=function(id,anno){
  var b=grezza(id,anno), tb=RIUSO[id], st=D.MONUMENTI[id]||COMPARSA, yr=null, prima=null, k, da=(tb&&tb.da!=null)?tb.da:-.5;
  for(k=1;k<st.length;k++){
    if(st[k][1]==='uso' && st[k-1][1]!=='assente' && anno>=st[k][0]+da){ yr=st[k][0]; prima=st[k-1][1]; }
    if(st[k][1]==='uso' && st[k-1][1]==='assente' && tb && tb.da_chi && anno>=st[k][0]+da){ yr=st[k][0]; prima='uso'; }
  }
  if(TENUTA[id]!=null) b.r*=TENUTA[id];      // si veda TENUTA
  if(yr==null) return b;
  for(k=0;k<st.length;k++) if(st[k][0]>yr && anno>=st[k][0]-3 && st[k][1]!=='uso') return b;      // di nuovo fuori uso dopo il ritorno (Venere e Roma: rifatto nel 312, chiuso nel 392): contano i segni del nuovo abbandono, non la pulizia di allora (27 novembre 2026: prima uPulito restava a 1 e nell'800 il tempio non aveva verde)
  var pre=grezza(tb&&tb.da_chi||id,yr-.001), p=RM.sfuma(yr+da,yr+da+(tb&&tb.durata!=null?tb.durata:3.5),anno);
  var anni=pre.dk==null?0:yr-pre.dk, resta=(tb&&tb.resta!=null)?tb.resta:.25+.25*RM.sfuma(0,300,anni), ri=(tb&&tb.intonaco!=null)?tb.intonaco:.6, rp=(tb&&tb.ripara!=null)?tb.ripara:1;
  function verso(a,z){ return a+(z-a)*p; }
  return {t:Math.max(b.t,verso(pre.t,pre.t*(1-rp))), v:Math.max(b.v,verso(pre.v,pre.v*resta)), i:Math.max(b.i,verso(pre.i,pre.i*resta*ri)), c:Math.min(1,Math.max(b.c,verso(pre.c,pre.c*resta))), r:Math.max(b.r,verso(pre.r,pre.r*(1-rp))),
          s:Math.max(b.s,pre.s), k:verso(pre.k,pre.k*(1-rp)), dk:b.dk, dv:b.dv, pulito:p, prima:prima, tinta:1-p*(1-.3*resta), resta:resta, ritorno:yr};      // tinta: quanto resta della tinta dello stato di prima
};
RM.TINTA=TINTA;
/* La patina del tempo (27 novembre 2026; PATINA in js/costruttore.js): la dose di RM.patinaAnno accumulata dall'anno in cui il monumento compare (o ricompare dopo essere stato
   «assente»: pietra nuova, che parte pulita). Secondo giro, stesso giorno (l'utente: «Ok ripulisci solo quelli per cui sai che c'è stato un restauro»): tutto invecchia alla
   stessa velocità, chiese comprese; prima le chiese in uso e ciò che tornava in uso dopo il 392 invecchiavano più piano senza una fonte dietro, e non è più così. La patina
   torna indietro solo nell'anno di un restauro che una fonte letta attesta (RESTAURI): la dose accumulata fino a lì scende della quota «quanto» (1: pulito come nuovo) e poi
   ricresce. Un restauro ripulisce ciò che la fonte dice: se parla solo del tetto o dei gradini, i muri restano quasi come prima (quota piccola). La quota è una scelta nostra,
   detta riga per riga; le frasi e gli indirizzi stanno in src/testi/topografia-fonti.md, «I restauri che ripuliscono la patina». I restauri prima del 400 non cambiano nulla
   (la patina comincia dopo) e qui non stanno: ponte Cestio (369), ponte Aurelio (365-366), Venere e Roma rifatto da Massenzio (307-312), il rialzo di Onorio (401-403, dose quasi zero).
   Ciò che la fonte non lega a un anno ha l'anno scelto dentro il periodo che dà (detto accanto). Le mura (js/mura.js) e le chiese minori (js/nuclei.js) seguono lo stesso criterio. */
var RESTAURI=[
  ['giulia',416,1],      // Platner e Ashby, Basilica Iulia: «restored … again in 416 A.D. by a certain Gabinus Vettius Probianus, prefect of the city, who also adorned it with statues»
  ['termecostantino',443,1],      // Platner e Ashby, Thermae Constantinianae: «They suffered greatly from fire and earthquake and were restored in 443 by the city prefect Petronius Perpenna Magnus Quadratianus (CIL VI.1750)»
  ['colosseo',445,.5],      // Platner e Ashby, Amphitheatrum Flavium: terremoto del 442 e restauri «negli anni seguenti» (src/testi/scene-roma-fonti.md): anno scelto; ripara i danni, non tutto l'anfiteatro
  ['colosseo',470,.5],      // stessa voce: altri restauri nel 470
  ['colosseo',508,.5],      // stessa voce: dopo un altro terremoto restauri del prefetto Basilio, «probably consul in 508»
  ['rostri',470,1],      // Platner e Ashby, Rostra Augusti: ultimo restauro verso il 470, di Giunio Valentino, prefetto della città (iscrizione): restaura e allunga la piattaforma
  ['pompeo',509,.6],      // Platner e Ashby, Theatrum Pompei: restaurato «finally by Symmachus at the command of Theodoric between 507 and 511 (Cassiod. Var. IV.51)»; Variae IV 51: va rinforzato («roboranda»): un rinforzo della struttura, non una pulitura di tutte le facce; anno a metà
  ['caracalla',510,.4],      // Platner e Ashby, Thermae Antoninianae: mattoni col bollo di Teodorico (493-526): riparazioni, di quali parti non è detto; anno scelto
  ['domusflavia',500,.5],      // 28 novembre 2026. Anonimo Valesiano 67 (Excerpta Valesiana II, LacusCurtius): Teodorico «ad restaurationem palatii, seu ad recuperationem moeniae civitatis singulis annis libras ducentas de arca vinaria dari praecepit»; quali parti del palazzo non è detto: quota scelta, uguale per le tre
  ['domusaugustana',500,.5],      // stessa frase
  ['tiberiana',500,.5],      // stessa frase
  ['domusflavia',686,.15],      // epitaffio di Platone «cura palatii urbis Romae» (in Duchesne, Liber Pontificalis I, p. 386, nota 1): «Post ergo multiplices quas prisca palatia Romae praestiterant curas longo refecta gradu»; quale parte non si sa (Platner e Ashby: forse la scala dalla Domus Tiberiana al Foro); quota piccola, scelta
  ['domusaugustana',686,.15],      // stessa frase
  ['tiberiana',686,.15],      // stessa frase
  ['domusaugustana',525,.4],      // Platner e Ashby, Domus Augustiana: «Repairs by Theodoric and Athalaric are vouched for by brick-stamps (CIL XV.1665 a, 1, 1672)»; anno scelto fra i due regni (493-534)
  ['laterano',780,.5,1],      // Liber Pontificalis, vita di Adriano I, cc. LXXI-LXXVIII (Duchesne I, pp. 505-509): la basilica «in ruinis posita» con i portici, rifatta; anno scelto dentro il pontificato (772-795); soprattutto tetti e portici. Terzo giro: c. LXX (Duchesne I, p. 507) «a noviter sicut ecclesias beatorum principum Petri et Pauli renovavit, in qua et mutavit trabes maiores numero XV»: il tetto nuovo (quarto valore)
  /* Terzo giro (27 novembre 2026), Liber Pontificalis nell'edizione Duchesne letto su archive.org (duchesne01, duchesne02). Il quarto valore, se c'è, è la quota del tetto (i coppi:
     uPatTetto in js/costruttore.js): dove la fonte dice rifatte le travi e il tetto, i coppi ripartono puliti anche se i muri si ripuliscono poco. */
  ['pietro',780,.1,1],      // vita di Adriano I, cc. LXIV-LXV (Duchesne I, p. 505): «mutavit ibidem trabes numero XIIII; atque totum eiusdem basilice tectum et portica a noviter restauravit»; anno scelto (772-795)
  ['paolo',780,.3,1],      // vita di Adriano I, c. LXVII (Duchesne I, p. 506): travi «ad modicumque ruituras […] totam a noviter restauravit. In qua et mutavit trabes maiores numero XXXV»; anno scelto
  ['paolo',806,.5,1],      // vita di Leone III, c. XXXI (Duchesne II, p. 9): il terremoto del 30 aprile 801, «omnia sarta tecta ruerunt»; il papa «tota aecclesia marmoravit et eius portica renovavit […] sarta tecta omnia noviter restauravit». 806: l'anno in cui nella scena (terremoto801, js/scene-tappe.js) spariscono le macerie, scelto
  ['patriarchio',745,.6,1],      // vita di Zaccaria (Duchesne I): «omnem patriarchium paene a novo restauravit»; anno scelto dentro il pontificato (741-752)
  ['mariamaggiore',780,.5,1],      // vita di Adriano I, c. LXXIV (Duchesne I, p. 508): la basilica «ad Praesepe quae a priscis temporibus tota marcuerat, ultro citroque restauravit, et in sarta tecta eiusdem ecclesiae posuit trabes maiores XX»; anno scelto
  ['santadriano',780,.8],      // vita di Adriano I, c. LXXXI (Duchesne I, pp. 509-510): «basilicas, scilicet beati Adriani martyris seu sanctorum Cosme et Damiani, quas noviter restauravit»; anno scelto. Onorio I (c. VI, Duchesne I, p. 324) «Fecit ecclesiam beati Adriani in Tribus Fatis»: fa la chiesa, non dice di restauri; non entra
  ['pantheon',735,.1],      // Liber Pontificalis, vita di Gregorio III, XCII 12: il tetto rifatto con lastre di piombo (uPiombo più sotto): solo il tetto, i muri restano quasi come prima
  ['pietro',800,.1],      // Liber Pontificalis, vita di Leone III, c. LXXXIX (Duchesne II, p. 28): rifà i gradini dell'atrio; anno scelto dentro il pontificato (795-816); solo i gradini
  /* le chiese minori (js/nuclei.js), per nome: Adriano I rifà le chiese «in ruinis», con i tetti caduti o cadenti (vita di Adriano I, cc. LXXI-LXXVIII, Duchesne I, pp. 505-509,
     in src/testi/vita-roma-fonti.md); anno scelto dentro il pontificato (772-795); tetti e muri rappezzati, non pietra nuova: quota 0,6 */
  ['chiesa:San Lorenzo in Lucina',780,.6],      // «a priscis temporibus marcuentes in ruinis», con San Martino
  ['chiesa:San Martino ai Monti',780,.6],      // San Martino presso San Silvestro, stessa frase
  ['chiesa:Santa Prisca',780,.6],      // nell'elenco della stessa vita
  ['chiesa:Santa Prassede',780,.6],      // «ex parte ruens»
  ['chiesa:Santa Pudenziana',780,.6],      // nell'elenco della stessa vita
  ['chiesa:San Marcello',780,1],      // Armellini: «titulum s. Marcelli via Lata situm a novo restauravit» (Adriano I): rifatta da capo
  /* terzo giro (27 novembre 2026), Duchesne letto su archive.org; le chiese minori non hanno una dose a parte per il tetto: un tetto rifatto vale 0,6 come sopra */
  ['chiesa:San Marco',780,.6],      // vita di Adriano I (Duchesne I, p. 500): «Ecclesia vero beati Marci, cuius tectum iam vetustate […] depositis vetustissimis travibus et aliis fortissimis inpositis, a noviter ipsum tectum atque portica»
  ['chiesa:Santa Susanna',780,.6],      // vita di Adriano I, c. LXX (Duchesne I, p. 507): «tectum tituli beate Susanne martyris […] que iam casurum erat et in ruinis positum, a noviter restauravit»
  ['chiesa:San Pietro in Vincoli',780,.8],      // vita di Adriano I, c. LXXV (Duchesne I, p. 508): «titulum Apostolorum quae appellatur Eudoxiae ad vincula, totam eius noviter restauravit ecclesiam»
  ['chiesa:Sant\'Eusebio',780,.8],      // vita di Adriano I, c. LXXIV (Duchesne I, p. 508): «basilicam sancti Eusebii undique renovans restauravit»
  ['chiesa:San Giovanni a Porta Latina',780,.8],      // vita di Adriano I, c. LXXVI (Duchesne I, p. 508): «ecclesiam beati Iohannis Baptistae sitam iuxta portam Latinam, ruinis praeventam, in omnibus noviter renovavit»
  ['chiesa:Santi Quattro Coronati',780,.6],      // vita di Adriano I (Duchesne I, p. 512): «sarta tecta tituli sanctorum Quattuor Coronatorum, quae in ruinis existebant, trabes ibidem plures imponens, omnia noviter restauravit»
  ['chiesa:Santa Prassede',820,1],      // vita di Pasquale I (817-824), Duchesne II, p. 54: la chiesa «ita ut fundamentis casura ruinam sui minaretur […] in alio non longe demutans loco, in meliorem eam quam dudum fuerat erexit statum»: rifatta da capo, poco lontano. Anno scelto; nel modello resta al suo punto (CHIESE)
  ['chiesa:Santa Cecilia',820,1]      // vita di Pasquale I, Duchesne II, p. 56: le mura «a fundamentis ruitura», il papa «novam construere ecclesiam cepit et perficere satis meliorem quam fuerat studuit»; anno scelto
];
function cresciCon(rs,p,a,b,qt){ var PA=RM.patinaAnno; rs.forEach(function(r){ if(r[1]>=a&&r[1]<b){ p+=PA(r[1])-PA(a); p*=1-(qt&&r[3]!=null?r[3]:r[2]); a=r[1]; } }); return p+PA(b)-PA(a); }      // dentro un tratto: la dose sale fino al restauro, scende, risale; qt: la quota del tetto (quarto valore), dove c'è
/* la dose di una cosa fatta pulita nell'anno a0, con i suoi restauri (chiave: id del monumento, o «chiesa:» e il nome): la usano js/nuclei.js e le prove */
RM.patinaRestauri=function(chiave,a0,anno){ if(a0>=anno) return 0; return cresciCon(RESTAURI.filter(function(r){ return r[0]===chiave&&r[1]<anno; }),0,a0,anno); };
/* Chi continua un altro (stesse pietre, nuova voce nel modello): prende la patina di quello nell'anno in cui compare, invece di partire pulito. La Curia diventa Sant'Adriano nel 630
   (la vita di Onorio I non è letta: nessun restauro); la Basilica Emilia bruciata resta in piedi come rovina; statue e pigna portate altrove sono le stesse; la Regia diventa una casa. */
var CONTINUA={andreapietro:'rotondavaticana', santadriano:'curia', emiliarovina:'emilia', marcoaureliolat:'marcoaurelio', pignapietro:'pigna', regiacasa:'regia', castrapretoriorasa:'castrapretorio', castrensemura:'castrense', pulvinarrovina:'pulvinar'};
RM.RESTAURI=RESTAURI;      // per le prove
RM.patinaMon=function(id,anno,qt){ var st=D.MONUMENTI[id]||COMPARSA, p=0, k, a, b, rs=RESTAURI.filter(function(r){ return r[0]===id&&r[1]<anno; }), prima=true;
  for(k=0;k<st.length;k++){ a=st[k][0]; if(a>=anno) break; if(st[k][1]==='assente'){ p=0; continue; }
    if(prima&&CONTINUA[id]&&p===0&&a>0) p=RM.patinaMon(CONTINUA[id],a,qt); prima=false;
    b=Math.min(k+1<st.length?st[k+1][0]:1e4,anno); p=cresciCon(rs,p,a,b,qt); }
  return RM.patinaSpenta?0:p; };
RM.patinaTetto=function(id,anno){ return RM.patinaMon(id,anno,true); };      // terzo giro: la dose dei coppi, con la quota del tetto dei restauri (quarto valore di RESTAURI)
/* Un edificio in costruzione non è l'edificio finito schiacciato: i muri salgono dal basso, a tratti (uCant nello shader, js/costruttore.js), dentro un ponteggio di legno.
   Che aspetto avesse ciascun cantiere non si sa: è uno schema, uguale per tutti. Restano fuori i monoliti alzati in un giorno e le cose che non si costruiscono (fango, tegole, mulini). */
var SENZA_CANTIERE={croce:1,andreapietro:1,dioscuri:1,curiastatue:1,focastatua:1,fiaccola357:1,metasudansvasca:1,santadriano:1, curiaantica:1, pantheonchiesa:1, emiliarovina:1,obelisco357:1,fangocirco:1,tegolepietro:1,foca:1,mulini:1,marcoaureliolat:1,pignapietro:1,castrapretoriorasa:1,pulvinarrovina:1,varianodentro:1,varianofuori:1,hortisessorianisentieri:1,ludusmagnusterra:1}, SENZA_PONTEGGI={casenerva:1,monasteripietro:1,monasteripietro2:1,scholae:1,scholae2:1,episcopiapietro:1,leonine:1,ospizionaumachia:1,domussessorio:1};      // domussessorio (Sessorio, punto 7): il ponteggio, 2 m fuori dalla scatola, entrerebbe nelle mura e nelle pile dell'acquedotto
function ponteggio(o,t){
  if(!t||SENZA_PONTEGGI[o.id]||o.raggio>22){ if(o.pont) o.pont.visible=false; return; }
  if(!o.pont){
    var bb=o.g.geometry.boundingBox, x0=bb.min.x-.2, x1=bb.max.x+.2, z0=bb.min.z-.2, z1=bb.max.z+.2, H=bb.max.y+.3, dx=x1-x0, dz=z1-z0, passo=Math.max(1.1,(dx+dz)/22), B=new RM.Costruttore(), i, n;
    n=Math.max(1,Math.round(dx/passo)); for(i=0;i<=n;i++){ B.scatola(.05,H,.05,x0+dx*i/n,0,z0,RM.P.tronco); B.scatola(.05,H,.05,x0+dx*i/n,0,z1,RM.P.tronco); }
    n=Math.max(1,Math.round(dz/passo)); for(i=1;i<n;i++){ B.scatola(.05,H,.05,x0,0,z0+dz*i/n,RM.P.tronco); B.scatola(.05,H,.05,x1,0,z0+dz*i/n,RM.P.tronco); }
    [.2,.4,.6,.8,1].forEach(function(f){ var y=H*f-.05; B.scatola(dx,.035,.1,(x0+x1)/2,y,z0,RM.P.tronco); B.scatola(dx,.035,.1,(x0+x1)/2,y,z1,RM.P.tronco); B.scatola(.1,.035,dz,x0,y,(z0+z1)/2,RM.P.tronco); B.scatola(.1,.035,dz,x1,y,(z0+z1)/2,RM.P.tronco); });
    o.pont=B.maglia(RM.matPietra()); o.pont.position.copy(o.g.position); o.pont.rotation.y=o.g.rotation.y; o.pont.receiveShadow=false; RM.scene.add(o.pont);
  }
  o.pont.visible=true; o.pont.scale.y=Math.min(1,t*.95+.12);      // il ponteggio sta sempre un poco più su dei muri
}
/* lo stato dei monumenti in un anno. All'arrivo a pezzi (js/pagina.js, 28 novembre 2026) il giro si spezza quando il fotogramma ha finito il suo tempo (RM.scadenza) e
   riprende al fotogramma seguente; nel viaggio sul telefono si rifà al più ogni 300 millesimi. Ogni monumento riceve lo stesso anno: il risultato non cambia. */
var modStato=function(anno){
  if(RM.inViaggio && TOCCO_M){ var n=Math.ceil(M.length/6), k0=modStato.jv||0, k;      // sul telefono nel viaggio: un sesto dei monumenti a ogni fotogramma, a giro, con l'anno di quel fotogramma (prima tutti ogni 300 ms: un fotogramma lungo)
    for(k=0;k<n;k++) statoUno(M[(k0+k)%M.length],anno); modStato.jv=(k0+n)%M.length; return; }
  var j=RM.aPezzi && modStato.anno===anno ? modStato.j : 0; modStato.anno=anno;
  for(;j<M.length;j++){ statoUno(M[j],anno);
    if(RM.aPezzi && (j&7)===7 && j<M.length-1 && performance.now()>RM.scadenza){ modStato.j=j+1; return false; } }
  modStato.anno=null; };
var TOCCO_M=(navigator.maxTouchPoints>0)||!!(window.matchMedia && window.matchMedia('(pointer:coarse)').matches);
RM.moduli.push(modStato);
function statoUno(o,anno){
  {
    var q=RM.statoMonumento(o.id,anno), p=(q.s0==='assente'?0:1)*(1-q.t)+(q.s1==='assente'?0:1)*q.t;
    var cant=q.s0==='assente'&&q.s1!=='assente'&&q.t>0&&q.t<1&&!SENZA_CANTIERE[o.id];
    o.mat.color.copy(TINTA[q.s0]).lerp(TINTA[q.s1],q.t);
    o.presenza=p; o.g.visible=p>.01; o.g.scale.y=cant?1:Math.max(p,.001); o.mat.userData.u.uCant.value=cant?q.t:1; ponteggio(o,cant?q.t:0);
    var rv=RM.rovina(o.id,anno); o.mat.userData.u.uRovina.value=rv.r; if(o.mat.userData.u.uTetto) o.mat.userData.u.uTetto.value=rv.t||0; o.mat.userData.u.uSpoglio.value=rv.s; o.mat.userData.u.uCrepe.value=rv.c; o.mat.userData.u.uVerde.value=rv.v; o.mat.userData.u.uIntonaco.value=rv.i;
    o.mat.userData.u.uPatina.value=RM.patinaMon(o.id,anno); o.mat.userData.u.uPatTetto.value=RM.patinaTetto(o.id,anno);      // la patina del tempo (si veda RM.patinaMon); i coppi a parte (RM.patinaTetto)
    o.mat.userData.u.uPulito.value=rv.pulito||0; if(rv.prima) o.mat.color.copy(TINTA.uso).lerp(TINTA[rv.prima]||TINTA.uso,rv.tinta);      // tornato in uso: si ripulisce per gradi (RIUSO)
    else if(q.s1==='uso' && q.s0!=='uso' && q.s0!=='assente') o.mat.color.copy(TINTA[q.s0]);      // e non schiarisce nei sei anni prima, come faceva la sfumatura degli stati
    var cr=CROLLI[o.id]; if(cr){ var uz=o.mat.userData.u; uz.uCrZona.value.set(cr.zona[0],cr.zona[1],cr.zona[2],cr.zona[3]); uz.uCrPeso.value.set(cr.peso[0],cr.peso[1],(cr.base||0)*(rv.k||0),cr.muri==null?1:cr.muri); }
    if(o.id==='pompeo' && anno>=493){ var tPo=1-RM.sfuma(546,640,anno); o.mat.userData.u.uCrepe.value*=1-.45*tPo; o.mat.userData.u.uRovina.value*=1-.5*tPo; }      // restaurato sotto Teodorico (Cassiodoro, Variae IV 51: «roboranda», a spese del re): crepe e crolli arretrano; di quanto è una resa. Abbandonato dal 546 (25 novembre 2026): l'effetto del restauro svanisce in un secolo
    if(o.vasca) o.vasca.visible=anno<537;      // ACQUA_FLAVIA
    if(o.id==='pantheon'){ o.mat.userData.u.uCoppi.value=0; o.mat.userData.u.uSpoglio.value=RM.sfuma(662.6,663.3,anno)*(1-RM.sfuma(734,736,anno)); o.mat.userData.u.uPiombo.value=RM.sfuma(734,736,anno); }   // la chiesa resta in uso: cambia solo il tetto. Bronzo tolto da Costante II (LP LXXVIII 3), piombo di Gregorio III (LP XCII 12)
    if(o.id==='colosseo'){ var us=o.mat.userData.u; us.uSudDir.value.set(-Math.sin(o.ry),Math.cos(o.ry)); us.uSudR.value.set(9.4,7.8);
      us.uSud.value=.2*RM.sfuma(523,800,anno)+.3*RM.sfuma(846.6,847,anno); us.uRovina.value*=.4; }      // il fronte sud: cava dal VI secolo; nell'847, secondo il Parco del Colosseo, cade quel che ne resta
  }
}

/* ---------- il verde sui ruderi abbandonati ----------
   25 novembre 2026, l'utente sullo stato «abbandonato»: «Ok fai vedere erba e crepe però». Lo shader del degrado (js/costruttore.js) mette l'erba solo sui piani bassi
   e il muschio solo con i crolli (uRovina): un edificio abbandonato ma in piedi restava quasi solo più scuro. Qui, per i monumenti che hanno lo stato «abbandonato»,
   cespugli e ciuffi sui piani alti (cornici, cime dei muri, terrazze, volte; non sui coppi, che lo shader fa cadere) e rampicanti appesi ai muri. Crescono con gli anni
   dall'abbandono: pochi dopo sessant'anni, tanti dopo trecento. Dove poi un terremoto fa cadere le cime (Caracalla, Massenzio, 847) restano solo quelli più in basso.
   Che fossero cespugli, fichi o edera, e quanti, nessuna fonte lo dice: è una resa dell'abbandono, non una misura. MISURA: il Pantheon fino al 609 e i templi del
   Foro Boario, che arrivano a noi interi, ne prendono meno. */
(function(){
  var MISURA=MISURA_V, QUANTI={diocleziano:400, caracalla:400, pompeo:220, sessoriano:160, massenzio:130, pantheon:50, minervamedica:35, foroboario:50, esquilino:50, metasudans:14, hortisallustiani:170, casasallustio:45, hortiacilii:110, hortimaecenatis:60, hortilamiani:55, hortiliciniani:55, hortiluculliani:60, hortispeiveteris:35, horticaesaris:55, varianofuori:140, varianodentro:40, sessoriopalazzo:40,
    colosseo:220, venere:110, traiano:190, termecostantino:90, termenerone:90, termeagrippa:80, mercatitraiano:80, marcello:100, tabularium:45, giulia:55, settizodio:45, augusto:70, sole:80, tempioclaudio:80, forotraiano:90, forocesare:55, foronerva:40, foroaugusto:70, odeon:45,
    circo:110, fori:90, palatino:140, tiberiana:55, domusflavia:90, domusaugustana:120, domiziano:85, balbo:50, ottavia:50, pace:50, tito:60, saepta:50, ludusmagnus:35, emporio:55, emiliarovina:30};      // 27 novembre 2026: anche i monumenti chiusi, cavati, spogliati (VERDE_OVUNQUE), con la quantità a misura della mole      // horti: arbusti sulle aiuole e sui pezzi, a giardino lasciato      // MISURA: la stessa del verde nello shader (RM.rovina)
  var ruderi=M.filter(function(o){ var st=D.MONUMENTI[o.id]; return o.g&&st&&CURA[o.id]!==0&&(o.raggio==null||o.raggio>=1.5)&&st.some(function(q){ return q[1]!=='uso'&&q[1]!=='assente'; }); });      // dal 27 novembre 2026 ogni monumento uscito dall'uso, non solo gli «abbandonati» (VERDE_OVUNQUE); non le chiese tenute (CURA 0) né le cose piccole
  if(!ruderi.length) return;
  var tel=RM.piccolo, quota=tel?.35:1, cespi=[], viti=[], alberi=[], seme=7;
  /* Alberi veri dentro i ruderi (27 novembre 2026; l'utente: «La Roma dell'800 deve sembrare al visitatore una città magnifica in rovine»): dalla veduta larga i cespugli
     sono puntini e il verde si leggeva a macchie uguali. Quanti per monumento: pochi e grandi, a misura della mole e dello spazio scoperto (cortili delle terme, arene,
     piste, fori). Che specie fossero e quanti, nessuna fonte letta lo dice: è una resa dell'abbandono, come i cespugli; crescono dopo una cinquantina d'anni fuori uso. */
  var ALBERI={caracalla:26, diocleziano:24, traiano:16, termecostantino:7, colosseo:12, circo:14, domiziano:9, fori:10, forotraiano:8, foroaugusto:5, forocesare:5, pace:8, palatino:14,
    marcello:5, pompeo:10, balbo:5, ottavia:5, saepta:8, ludusmagnus:4, venere:5, emiliarovina:4, sessoriano:6, varianofuori:6, varianodentro:1, tiberiana:5, emporio:6, domusflavia:5, domusaugustana:8};      // domusflavia, domusaugustana (28 novembre 2026): il peristilio, il cortile e il giardino dello stadio
  var ALBERI_K={emiliarovina:.55};      // 6 dicembre 2026 (giro delle basiliche civili): alberi più piccoli dove la rovina è bassa (nell'Emilia erano più alti dei muri rimasti); stessi numeri a caso, solo la misura
  function rnd(){ seme=(seme*16807)%2147483647; return (seme-1)/2147483646; }
  function semeDi(id){ var h=2166136261, k; for(k=0;k<id.length;k++){ h^=id.charCodeAt(k); h=Math.imul(h,16777619)>>>0; } return 1+h%2147483645; }      // ogni monumento il suo seme (27 novembre 2026): prima un solo filo di numeri per tutti, e aggiungere un monumento spostava il verde di tutti gli altri
  ruderi.forEach(function(o){ seme=semeDi(o.id);
    var g=o.geoVerde||o.g.geometry, P0=g.attributes.position.array, T=g.attributes.tipo, alti=[], muri=[], corti=[], bassi=[], at=0, am=0, ac=0, ab=0, i;      // geoVerde: la basilica di Massenzio mette il verde solo dove c'è anche con lo spaccato aperto (29 novembre 2026: sulla volta tolta restava sospeso nella navata)
    for(i=0;i<P0.length;i+=9){
      var tp=T?Math.round(T.array[i/3])%10%5:0; if(tp!==0&&tp!==3) continue;                                // murature e prati dei cortili: niente coppi, chiome
      if(tp===3){ var qy=(P0[i+1]+P0[i+4]+P0[i+7])/3, qa=Math.abs((P0[i+3]-P0[i])*(P0[i+8]-P0[i+2])-(P0[i+5]-P0[i+2])*(P0[i+6]-P0[i])); if(qa>1e-6&&qy<o.alto*.12){ ac+=qa; corti.push([ac,i]); } continue; }      // cortili e giardini dentro il recinto (25 novembre 2026)
      var ax=P0[i],ay=P0[i+1],az=P0[i+2],bx=P0[i+3],by=P0[i+4],bz=P0[i+5],cx=P0[i+6],cy=P0[i+7],cz=P0[i+8];
      var ux=bx-ax,uy=by-ay,uz=bz-az,vx=cx-ax,vy=cy-ay,vz=cz-az, nx=uy*vz-uz*vy, ny=uz*vx-ux*vz, nz=ux*vy-uy*vx, a2=Math.hypot(nx,ny,nz); if(a2<1e-6) continue;
      var my=(ay+by+cy)/3;
      if(Math.abs(ny)/a2>.5 && my>o.alto*.12){ at+=a2; alti.push([at,i]); }                                  // piani in alto (le due facce della lastra: la normale può guardare giù)
      else if(ny/a2>.8 && my<=o.alto*.12 && ALBERI[o.id]){ ab+=a2; bassi.push([ab,i]); }                     // piani bassi rivolti in su (arene, piste, pavimenti delle aule): qui crescono gli alberi
      else if(Math.abs(ny)/a2<.25 && Math.max(ay,by,cy)>o.alto*.3){ am+=a2; muri.push([am,i,nx/a2,nz/a2]); }  // pareti abbastanza alte per un rampicante
    }
    function pesca(l,tot){ var x=rnd()*tot, lo=0, hi=l.length-1; while(lo<hi){ var m=(lo+hi)>>1; if(l[m][0]<x) lo=m+1; else hi=m; } return l[lo]; }
    function punto(i){ var r1=rnd(), r2=rnd(); if(r1+r2>1){ r1=1-r1; r2=1-r2; } return [P0[i]+(P0[i+3]-P0[i])*r1+(P0[i+6]-P0[i])*r2, P0[i+1]+(P0[i+4]-P0[i+1])*r1+(P0[i+7]-P0[i+1])*r2, P0[i+2]+(P0[i+5]-P0[i+2])*r1+(P0[i+8]-P0[i+2])*r2]; }
    var n=Math.round((QUANTI[o.id]||40)*quota), k, c=Math.cos(o.g.rotation.y), s=Math.sin(o.g.rotation.y);
    function mondo(p){ return [o.g.position.x+p[0]*c+p[2]*s, o.g.position.y+p[1], o.g.position.z-p[0]*s+p[2]*c]; }
    var kS=Math.min(1,.5+(o.raggio||5)/10);      // sui monumenti piccoli (Minerva Medica) arbusti più piccoli: prima facevano un cappello di palle
    if(alti.length) for(k=0;k<n;k++){ var p=punto(pesca(alti,at)[1]); cespi.push({o:o, p:mondo(p), l:[p[0],p[2]], y:p[1], soglia:rnd(), sc:(.7+rnd()*1.2)*kS, ry:rnd()*6.28, q:rnd()}); }
    if(corti.length) for(k=0;k<Math.round(n*.3);k++){ var pc=punto(pesca(corti,ac)[1]); cespi.push({o:o, p:mondo(pc), l:[pc[0],pc[2]], y:pc[1], soglia:rnd(), sc:1+rnd()*1.4, ry:rnd()*6.28, q:rnd()}); }      // nei cortili gli arbusti si fanno più grandi
    /* edera (27 novembre 2026): metà scende dalle creste dei muri, lunga, metà sale dal piede, più larga; più spessa sui muri che guardano a nord, dove il sole non asciuga
       (la normale del muro nel mondo: z va a sud). Prima le macchie stavano a quota a caso, tutte uguali. Le proporzioni sono una resa. */
    if(muri.length) for(k=0;k<Math.round(n*.5);k++){ var w=pesca(muri,am), t2;
      for(t2=0;t2<3;t2++){ if(rnd()<.35+.65*Math.max(0,w[2]*s-w[3]*c)) break; w=pesca(muri,am); }
      var j=w[1], top=Math.max(P0[j+1],P0[j+4],P0[j+7]), bot=Math.min(P0[j+1],P0[j+4],P0[j+7]), q=punto(j), h=.3+rnd()*.6, appesa=rnd()<.55, fx=appesa?.8+rnd()*.4:1.1+rnd()*.5, fy=appesa?1.4+rnd()*.9:.8+rnd()*.5, mezzo=h*fy*.5;
      q[1]=appesa?top-mezzo*.92:Math.min(bot+mezzo*.95,top-mezzo); viti.push({o:o, p:mondo([q[0]+w[2]*.012,q[1],q[2]+w[3]*.012]), l:[q[0],q[2]], y:q[1]+mezzo, soglia:rnd(), h:h, fx:fx, fy:fy, ry:Math.atan2(w[2]*c+w[3]*s,-w[2]*s+w[3]*c), q:rnd()}); }
    /* alberi (27 novembre 2026): nei cortili, nelle arene, sulle piste e sui pavimenti delle aule, pochi e grandi, ognuno al suo posto (seme del monumento) */
    var na=Math.round((ALBERI[o.id]||0)*(tel?.5:1)), lb=corti.length?corti:bassi, tb=corti.length?ac:ab;
    if(lb.length) for(k=0;k<na;k++){ var pa=punto(pesca(lb,tb)[1]); alberi.push({o:o, p:mondo(pa), l:[pa[0],pa[2]], y:pa[1], soglia:rnd(), sc:(1.2+rnd()*.6)*(ALBERI_K[o.id]||1), fx:.8+rnd()*.5, fz:.8+rnd()*.5, ry:rnd()*6.28, q:rnd()}); }
  });
  if(!cespi.length&&!viti.length) return;
  var Bc=new RM.Costruttore(), Bv=new RM.Costruttore(), rovo=RM.col(0x4c5a30), secco=RM.col(0x75744a), edera=RM.col(0x3a4f2a);
  /* Giro 4c (7 dicembre 2026; la rassegna: «verde a palline sui cornicioni», «cespugli a rombo o a esagono»). Il cespuglio non è più una palla schiacciata con una pallina secca
     accanto ma un ciuffo basso a lobi, largo da tre a sette metri e alto poco più di uno, con l'orlo mosso e la normale di una cupola; l'edera una macchia frastagliata che scende,
     più stretta in basso, a lingue. Tutti col segno delle foglie (FOGLIE_C in js/costruttore.js). Triangoli: cespuglio 24 (prima 34), 5 sul telefono (prima 10); edera 12 (prima 24).
     Le fotografie e i quadri guardati (Eckersberg al Colosseo, Læssøe e le fotografie di Caracalla) danno il verde come frangia lungo le creste: le misure sono una resa. */
  function ciuffo(B,n,col,col2){ var P=[], N=[], C=[], k, r0=.17, h=.085, est=[], mez=[], cima=[.01,h,-.008];
    for(k=0;k<n;k++){ var a=k/n*6.283, f=1+.22*Math.sin(3*a+.7)+.12*Math.sin(5*a+2.1); est.push([Math.cos(a)*r0*f,-.012,Math.sin(a)*r0*f*.85]); mez.push([Math.cos(a+.3)*r0*.58*f,h*.62*(1+.15*Math.sin(4*a)),Math.sin(a+.3)*r0*.58*f*.85]); }
    function nor(p){ var x=p[0]/(r0*r0), y=(p[1]+h*.6)/(h*h*2.2), z=p[2]/(r0*r0), l=Math.hypot(x,y,z); return [x/l,y/l,z/l]; }
    function v(p,c){ P.push(p[0],p[1],p[2]); var m=nor(p); N.push(m[0],m[1],m[2]); C.push(c.r,c.g,c.b); }
    for(k=0;k<n;k++){ var j=(k+1)%n, cc=(k%3===1)?col2:col;
      if(n>5){ v(est[k],col); v(est[j],col); v(mez[k],cc); v(est[j],col); v(mez[j],cc); v(mez[k],cc); v(mez[k],cc); v(mez[j],cc); v(cima,col); }
      else { v(est[k],col); v(est[j],col); v(cima,cc); } }
    var g=new THREE.BufferGeometry(); g.setAttribute('position',new THREE.Float32BufferAttribute(P,3)); g.setAttribute('normal',new THREE.Float32BufferAttribute(N,3)); g.setAttribute('color',new THREE.Float32BufferAttribute(C,3));
    B.lt=4; B.geo(g,col); B.lt=0; }
  ciuffo(Bc,tel?5:8,rovo,secco);
  (function(){ var P=[], k, n=12, pts=[];      // la macchia d'edera: un ventaglio frastagliato attorno a un punto alto, più lunga sotto (scende)
    for(k=0;k<n;k++){ var a=k/n*6.283, sotto=Math.max(0,-Math.cos(a)), f=1+.28*Math.sin(3*a+1.3)+.16*Math.sin(7*a+.4); pts.push([Math.sin(a)*.3*f*(1-.45*sotto),Math.cos(a)*.5*f*(1+.25*sotto)+.08,0]); }
    for(k=0;k<n;k++){ var j=(k+1)%n; P.push(0,.12,.025,pts[k][0],pts[k][1],0,pts[j][0],pts[j][1],0); }
    var g=new THREE.BufferGeometry(); g.setAttribute('position',new THREE.Float32BufferAttribute(P,3)); g.computeVertexNormals(); Bv.lt=4; Bv.geo(g,edera); Bv.lt=0; })();
  function maglia(B,N,ombra){ var m=new THREE.InstancedMesh(B.geometria(),RM.matPietra(),Math.max(1,N)); m.castShadow=ombra; m.receiveShadow=true; m.frustumCulled=false; m.userData.gruppo='monumenti'; RM.scene.add(m); return m; }
  var mc=maglia(Bc,cespi.length,!tel), mv=maglia(Bv,viti.length,false), d=new THREE.Object3D(), ultimo=-1;
  /* quanto verde c'è in quell'anno: da zero all'abbandono a pieno trecento anni dopo; zero se l'edificio torna in uso (il Pantheon chiesa) */
  function crescita(o,anno){ var rv=RM.rovina(o.id,anno), a=rv.ritorno!=null?Math.min(anno,rv.ritorno-.01):anno, st=D.MONUMENTI[o.id], dc=null, k;      // rv.ritorno c'è solo se il monumento è ancora in uso (si veda RM.rovina)      // tornato in uso (RIUSO): il verde di quel momento, tolto via via che si pulisce (26 novembre 2026: prima spariva in un istante)
    for(k=0;k<st.length;k++){ if(a<st[k][0]) break; if(st[k][1]==='uso') dc=null; else if(st[k][1]!=='assente'&&dc==null) dc=st[k][0]; }      // dal 27 novembre 2026 da qualunque uscita dall'uso (VERDE_OVUNQUE)
    return dc==null||!o.g.visible?0:(MISURA[o.id]||1)*(.15+.85*RM.sfuma(0,300,a-dc))*RM.sfuma(0,25,a-dc)*(1-(rv.pulito||0)); }
  /* Si disegnano solo le istanze che si vedono, in fila (m.count): prima si disegnavano tutte, anche quelle a grandezza zero (circa 110.000 triangoli nel caso peggiore).
     Il gradino della qualità ne tiene una parte (RM.QUALITA.verde: 45% in «bassa», 70% sul «telefono»), scelta a caso una volta per tutte (campo q). */
  function posa(m,el,anno,alto,fr){
    var g={}, rc={}, j=0; el.forEach(function(e){
      var o=e.o; if(g[o.id]==null){ g[o.id]=crescita(o,anno); rc[o.id]=RM.rovina(o.id,anno); }
      var v=Math.max(0,Math.min(1,(g[o.id]-e.soglia)*5)); if(e.y>o.alto*(1-crolloJS(o,e.l[0],e.l[1],rc[o.id])) || e.q>=fr || (!alto && senzaTetto(o,e,rc[o.id])) || sudCaduto(o,e,anno) || (VERDE_VIA[o.id]&&VERDE_VIA[o.id](e,anno))) v=0; if(v<=0) return;      // sopra la quota del taglio dello shader la cima è caduta: lì niente verde
      d.position.set(e.p[0],e.p[1],e.p[2]); d.rotation.set(0,e.ry,0); var sc=(alto?e.h:e.sc)*(.35+.65*v); d.scale.set(sc*(e.fx||1),sc*(e.fy||1),sc); d.updateMatrix(); m.setMatrixAt(j++,d.matrix); });
    m.count=j; m.visible=j>0; m.instanceMatrix.needsUpdate=true; }
  /* Giro 4c (7 dicembre 2026): il fronte sud del Colosseo cavato dal VI secolo (uSud, js/costruttore.js) si toglie nello shader; il verde che ci cresceva restava sospeso
     nel vuoto (nell'800, da terra, una nuvola di cespugli accanto al monumento). La stessa prova dello shader, con un poco di margine sul tremolio del taglio. */
  /* VERDE_VIA (10 dicembre 2026, Sessorio, punto 8 b): il verde si sceglie una volta sulla geometria in uso; dove negli anni tardi una geometria nuova abbassa la cima
     (la metà nord del Castrense dal 600, la cisterna dal 600) i cespugli e l'edera che stavano più in alto resterebbero sospesi: qui se ne vanno. e.h c'è solo per l'edera */
  var VERDE_VIA={
    castrensemura:function(e,anno){ if(anno<600||!CAS_HB) return false; var t=Math.atan2(e.l[1]/3.9,e.l[0]/4.43)-Math.PI/40, k=Math.floor((((t%(2*Math.PI))+2*Math.PI)%(2*Math.PI))/(2*Math.PI/40))%40;
      return CAS_HB[k]<2 && e.y>CAS_HB[k]+CAS_DY+.03; },
    sessoriopalazzo:function(e,anno){ if(anno<600||!CIS_Q) return false; var x=e.l[0]+253.3-241.31, z=e.l[1]+47.6-23.527, cu=x*.66+z*.7512, cv=-x*.7512+z*.66;      // nel riferimento della cisterna (sessorioIngombro)
      if(Math.abs(cu)>1.42||Math.abs(cv)>.92) return false; if(cu<-.78) return e.y>CIS_Q.yN+.18; return e.h==null && e.y>CIS_Q.yT-.2; }      // la fila rasa di nord-ovest: via tutto sopra il moncone; altrove via i cespugli sulla copertura caduta, l'edera dei muri resta
  };
  function senzaTetto(o,e,rv){ var t=rv&&rv.t||0; if(t<.3 || e.y<o.alto*.6) return false;      // giro 4c: dove il tetto lasciato cade lo shader toglie anche il piano in cima ai muri (uTetto); il verde che ci stava sopra resterebbe sospeso: se ne va con la stessa misura
    var h=Math.abs(Math.sin(e.l[0]*12.9898+e.l[1]*78.233)*43758.5453)%1; return h<RM.sfuma(.3,1.5,t); }
  function sudCaduto(o,e,anno,alb){ if(o.id!=='colosseo' || (alb && e.y<.8)) return false; var uS=.2*RM.sfuma(523,800,anno)+.3*RM.sfuma(846.6,847,anno); if(uS<.001) return false;      // un albero a terra (alb) resta anche dove il fronte è caduto: cresce sulle macerie
    var qx=e.l[0]/9.4, qz=e.l[1]/7.8, ro=Math.hypot(qx,qz); if(!(ro>.9 || (ro>.7 && e.y>3.0))) return false;
    var an=Math.acos(Math.max(-1,Math.min(1,(qx*-Math.sin(o.ry)+qz*Math.cos(o.ry))/ro))); return an<Math.PI*uS*1.15; }
  var qUltimo=-1;
  function quotaQ(){ var t=RM.QUALITA&&RM.QUALITA.verde; return t&&t[RM.q]!=null?t[RM.q]:1; }
  var passoVerde={};      // nel viaggio fra due tappe al più otto volte al secondo; all'arrivo sempre (RM.saltaPasso in js/base.js)
  var modVerde=function(anno){ var fr=quotaQ(); if(anno===ultimo && fr===qUltimo) return; if(RM.inViaggio && Math.abs(anno-ultimo)<.05 && fr===qUltimo) return; if(RM.saltaPasso && RM.saltaPasso(passoVerde,125)) return; ultimo=anno; qUltimo=fr; posa(mc,cespi,anno,false,fr); posa(mv,viti,anno,true,fr); };      // all'arrivo l'anno esatto (fino al 28 novembre 2026 restava quello di un passo del viaggio entro cinque centesimi)
  modVerde.arrivo=0; RM.moduli.push(modVerde);      // sul telefono nel viaggio non lavora (js/pagina.js)
  RM.frame.push(function(){ var t=RM.QUALITA&&RM.QUALITA.degrado, dq=t&&t[RM.q]!=null?t[RM.q]:1; if(dq!==RM.degradoQ.value) RM.degradoQ.value=dq;      // il dettaglio dello shader dell'abbandono segue il gradino
    if(quotaQ()!==qUltimo && ultimo>=0){ qUltimo=quotaQ(); posa(mc,cespi,ultimo,false,qUltimo); posa(mv,viti,ultimo,true,qUltimo); RM.renderer.shadowMap.needsUpdate=true; } });
  /* gli alberi: un tronco e una chioma di cinque masse a faccette (non una palla), due verdi; alti da 12 a 20 m (lecci e fichi dei ruderi arrivano a tanto). Spuntano quando il verde del monumento è avanti (crescita oltre
     0,35-0,65 secondo l'albero), poi crescono. */
  var Ba=new RM.Costruttore(), fogA=RM.col(0x3d5629), fogB=RM.col(0x56683a), legno=RM.col(0x4b3c2b), ma=null;
  if(alberi.length){
    /* Giro 4c (7 dicembre 2026; la rassegna: «alberi a poliedri»): non più cinque icosaedri a facce piatte ma l'alberello dei ruderi delle fotografie e dei quadri, basso e largo
       (un fico o un olmo nato fra i muri): il fusto storto con un ramo, una chioma larga a profilo girato col contorno mosso e la normale liscia, una seconda massa più piccola di lato,
       più scura sotto; il segno delle foglie la fa a ciuffi (FOGLIE_C in js/costruttore.js). 114 triangoli (prima 120). */
    var chiomaR=function(prof,lati,col,seme,x,y,z){ var g=new THREE.LatheGeometry(prof.map(function(q){ return new THREE.Vector2(q[0],q[1]); }),lati), p=g.attributes.position, i, c=[], y0=prof[0][1], y1=prof[prof.length-1][1];
      for(i=0;i<p.count;i++){ var px=p.getX(i), py=p.getY(i), pz=p.getZ(i), a=Math.atan2(pz,px), f=1+.16*Math.sin(a*3+seme)+.1*Math.sin(a*5+seme*2.3)+.06*Math.sin(py*11+seme); p.setXYZ(i,px*f,py,pz*f); }
      g.computeVertexNormals();
      for(i=0;i<p.count;i++){ var t=(p.getY(i)-y0)/Math.max(.01,y1-y0), k=.58+.5*t; c.push(col.r*k,col.g*k,col.b*k); }
      g.setAttribute('color',new THREE.Float32BufferAttribute(c,3)); g.translate(x,y,z); Ba.lt=4; Ba.geo(g,col); Ba.lt=0; };
    Ba.geo(new THREE.CylinderGeometry(.03,.055,.5,5,1,true).translate(0,.25,0).applyMatrix4(new THREE.Matrix4().makeRotationZ(.08)),legno);
    Ba.geo(new THREE.CylinderGeometry(.018,.03,.3,4,1,true).applyMatrix4(new THREE.Matrix4().makeRotationZ(-.75)).translate(.12,.42,.02),legno);
    chiomaR([[0,.4],[.45,.52],[.38,.8],[0,.9]],10,fogA,1.3,-.03,0,0);      // dieci lati e quattro punti: il contorno visto da terra più tondo (114 triangoli in tutto)
    chiomaR([[0,.46],[.25,.52],[.27,.66],[0,.74]],6,fogB,4.1,.27,0,.12);
    ma=maglia(Ba,alberi.length,!tel);
  }
  var ultimoA=-1, qA=-1;
  function posaAlberi(anno,fr){ if(!ma) return; var g={}, rc={}, j=0;
    alberi.forEach(function(e){ var o=e.o; if(g[o.id]==null){ g[o.id]=crescita(o,anno); rc[o.id]=RM.rovina(o.id,anno); }
      var v=Math.max(0,Math.min(1,(g[o.id]-(.35+.3*e.soglia))*4)); if(e.y>o.alto*(1-crolloJS(o,e.l[0],e.l[1],rc[o.id])) || e.q>=fr || senzaTetto(o,e,rc[o.id]) || sudCaduto(o,e,anno,1)) v=0; if(v<=0) return;
      var sc=e.sc*(.4+.6*v); d.position.set(e.p[0],e.p[1],e.p[2]); d.rotation.set(0,e.ry,0); d.scale.set(sc*e.fx,sc,sc*e.fz); d.updateMatrix(); ma.setMatrixAt(j++,d.matrix); });
    ma.count=j; ma.visible=j>0; ma.instanceMatrix.needsUpdate=true; }
  var modAlberi=function(anno){ var fr=quotaQ(); if(fr===qA && (anno===ultimoA || (RM.inViaggio && Math.abs(anno-ultimoA)<.05))) return; ultimoA=anno; qA=fr; posaAlberi(anno,fr); };      // all'arrivo l'anno esatto
  modAlberi.arrivo=0; RM.moduli.push(modAlberi);
  RM.frame.push(function(){ if(ultimoA>=0 && quotaQ()!==qA){ qA=quotaQ(); posaAlberi(ultimoA,qA); } });
  M.forEach(function(o){ if(o.id==='testaccio'&&o.mat&&o.mat.userData.u.uMole) o.mat.userData.u.uMole.value=0; });      // il monte di cocci non prende la luce delle moli (MOLE in js/costruttore.js)
  RM.verdeRuderi={cespugli:mc, rampicanti:mv, alberi:ma, listaAlberi:alberi, quanti:cespi.length+viti.length+alberi.length};      // per le prove: nasconderli mostra lo stato «abbandonato» senza il verde
})();
/* MULINI_RUOTE (27 novembre 2026): la ruota a pale fra le due barche di ogni coppia, che la corrente fa girare (Procopio, Guerra gotica I 19, 22: «all the wheels, one after
   the other, were made to revolve independently»). Una maglia a parte, figlia del monumento (ne segue la visibilità), che gira attorno al suo albero; ferma con «meno
   animazioni» e negli anni delle piene (EVENTI con piena), quando il Tevere in piena portava via tutto: che allora i mulini si fermassero è una scelta del modello. Forma, otto pale e velocità
   (mezzo giro ogni sei secondi circa, una corrente di un metro al secondo) sono SCHEMA. */
(function(){
  var o=M.filter(function(q){ return q.id==='mulini'&&q.g; })[0]; if(!o) return;
  var legno=RM.col(0x5e4831), r=.21, k, parti=[];
  for(k=0;k<8;k++){ var a=k*PI/4, gB=new THREE.BoxGeometry(.012,.07,.06).translate(0,r-.035,0).rotateZ(a); parti.push(gB); var gR=new THREE.BoxGeometry(.014,r,.012).translate(0,r/2,0).rotateZ(a); parti.push(gR); }
  var B2=new RM.Costruttore(); B2.geo(new THREE.CylinderGeometry(.04,.04,.08,8).rotateX(PI/2),legno); parti.forEach(function(g){ B2.geo(g,legno); });
  var geo=B2.geometria(), mat=RM.matPietra(), ruote=[];
  var im=new THREE.InstancedMesh(geo,mat,MULINI_X.length), d=new THREE.Object3D(), ang=0; im.castShadow=true; im.receiveShadow=true; im.frustumCulled=false; o.g.add(im);      // le cinque ruote in un solo disegno
  function posa(){ MULINI_X.forEach(function(lx,i){ d.position.set(lx,.74+.14,0); d.rotation.set(0,0,ang+lx); d.updateMatrix(); im.setMatrixAt(i,d.matrix); }); im.instanceMatrix.needsUpdate=true; }
  posa(); ruote.push(im);
  var MENO=!!(window.matchMedia && window.matchMedia('(prefers-reduced-motion:reduce)').matches) && !/[?&]moto=1/.test(location.search);
  var PIENE=(D.EVENTI||[]).filter(function(e){ return e.piena; }), ferme=false;
  RM.moduli.push(function(anno){ ferme=PIENE.some(function(e){ return anno>=e.da-.5 && anno<e.a+.5; }); });
  RM.frame.push(function(dt){ if(MENO||ferme||!o.g.visible) return; ang+=.5*Math.min(dt,.1); posa(); });      // il fondo della ruota va con la corrente, verso +x
  RM.muliniRuote=ruote;      // per le prove
})();

/* ---------- le macerie dei crolli ----------
   26 novembre 2026, insieme ai crolli continui (rmCrollo in js/costruttore.js): dove un terremoto fa cadere volte e muri (stato «crollato»: Massenzio, terme di Caracalla,
   Venere e Roma nell'847) le macerie restano al piede e dentro le navate: cumuli bassi e sformati, posati dove il taglio è più profondo (crolloJS), sul piano più alto che
   resta sotto la rottura (il pavimento della navata, una terrazza, il suolo fuori). Per Caracalla Platner e Ashby (Thermae Antoninianae) dicono di una colonna del cortile
   che poggia su un cumulo di macerie dell'847; per gli altri è la conseguenza del crollo, non una notizia. Forma, numero e grandezza dei cumuli sono una resa.
   San Paolo no: nell'801 cade il tetto e le sue travi stanno nella scena della tappa (js/scene-tappe.js). Poche decine di istanze per monumento, una sola maglia. */
(function(){
  var cad=M.filter(function(o){ var st=D.MONUMENTI[o.id], cr=CROLLI[o.id]; return o.g&&st&&!(cr&&cr.muri===0)&&st.some(function(q){ return q[1]==='crollato'; }); });
  if(!cad.length) return;
  var tel=RM.piccolo, el=[], seme=11;
  function rnd(){ seme=(seme*16807)%2147483647; return (seme-1)/2147483646; }
  cad.forEach(function(o){    var st=D.MONUMENTI[o.id], yc=st.filter(function(q){ return q[1]==='crollato'; })[0][0], rv=RM.rovina(o.id,yc+1), g=o.g.geometry, P0=g.attributes.position.array, bb=g.boundingBox, piani=[], i;
    for(i=0;i<P0.length;i+=9){ var ux=P0[i+3]-P0[i],uy=P0[i+4]-P0[i+1],uz=P0[i+5]-P0[i+2],vx=P0[i+6]-P0[i],vy=P0[i+7]-P0[i+1],vz=P0[i+8]-P0[i+2], nx=uy*vz-uz*vy, ny=uz*vx-ux*vz, nz=ux*vy-uy*vx, a2=Math.hypot(nx,ny,nz);
      if(a2>1e-6 && Math.abs(ny)/a2>.9) piani.push(i); }      // i piani orizzontali, dove un cumulo può posarsi
    function suolo(x,z,sopra){ var y=-1, j; for(j=0;j<piani.length;j++){ var i=piani[j], ax=P0[i],az=P0[i+2],bx=P0[i+3],bz=P0[i+5],cx=P0[i+6],cz=P0[i+8], yy=(P0[i+1]+P0[i+4]+P0[i+7])/3; if(yy<=y||yy>sopra) continue;
        var d=(bz-cz)*(ax-cx)+(cx-bx)*(az-cz); if(Math.abs(d)<1e-9) continue; var l1=((bz-cz)*(x-cx)+(cx-bx)*(z-cz))/d, l2=((cz-az)*(x-cx)+(ax-cx)*(z-cz))/d; if(l1>=0&&l2>=0&&l1+l2<=1) y=yy; }
      return y; }      // -1: nessun piano del monumento sotto il punto (fuori dalla pianta)
    var passo=Math.min(.7,Math.max(.35,o.raggio/12)), cand=[], x, z;      // cumuli da quattro a quindici metri, anche sulle terme grandi
    for(x=bb.min.x-.4;x<=bb.max.x+.4;x+=passo) for(z=bb.min.z-.4;z<=bb.max.z+.4;z+=passo){ var xx=x+(rnd()-.5)*passo, zz=z+(rnd()-.5)*passo, dd=crolloJS(o,xx,zz,rv,true); if(dd>.3) cand.push([dd+rnd()*.15,xx,zz,dd]); }
    cand.sort(function(a,b){ return b[0]-a[0]; });
    var n=tel?30:70, c=Math.cos(o.g.rotation.y), s=Math.sin(o.g.rotation.y), presi=0;
    for(i=0;i<cand.length&&presi<n&&i<n*4;i++){ var q=cand[i], y=suolo(q[1],q[2],o.alto*(1-q[3])-.05), w=passo*(1.3+.9*rnd())*(.7+q[3]); if(y<0) continue; presi++;      // solo sopra i piani del monumento (fuori, sulla strada, no); al più quattro prove per cumulo, perché suolo scorre tutti i piani
      el.push({o:o, yc:yc, p:[o.g.position.x+q[1]*c+q[2]*s, o.g.position.y+y, o.g.position.z-q[1]*s+q[2]*c], w:w, h:w*(.22+.2*rnd())*Math.min(1,.4+q[3]), ry:rnd()*6.28, t:rnd()}); }
  });
  if(!el.length) return;
  var B=new RM.Costruttore(), ico=new THREE.IcosahedronGeometry(.5,1), pa=ico.attributes.position, k, r2=RM.casuale?RM.casuale(5):rnd;
  for(k=0;k<pa.count;k++){ var f=.75+.5*r2(); pa.setXYZ(k,pa.getX(k)*f,Math.max(0,pa.getY(k))*f,pa.getZ(k)*f); }      // sformato e con la base piatta
  ico.computeVertexNormals(); B.geo(ico,P.selce);
  var m=new THREE.InstancedMesh(B.geometria(),RM.matPietra(),el.length); m.castShadow=!tel; m.receiveShadow=true; m.frustumCulled=false; m.userData.gruppo='monumenti'; RM.scene.add(m);
  var NUC=RM.col(0xc9bca6), MAT=RM.col(0xc49478), cc=new THREE.Color(), d=new THREE.Object3D(), ultimo=-1;
  el.forEach(function(e,j){ e.col=new THREE.Color().copy(NUC).lerp(MAT,e.t*.6); m.setColorAt(j,e.col); });      // calcestruzzo e mattone: il nucleo e il paramento dei muri caduti (i colori ci sono prima del primo disegno: three r128 non rifà il programma se arrivano dopo)
  var modMacerie=function(anno){ if(anno===ultimo || (RM.inViaggio && Math.abs(anno-ultimo)<.05)) return; ultimo=anno; var j=0;      // all'arrivo l'anno esatto
    el.forEach(function(e){ var v=e.o.g.visible?RM.sfuma(e.yc-.4,e.yc+.1,anno):0; if(v<=0) return;      // arrivano con il crollo
      d.position.set(e.p[0],e.p[1],e.p[2]); d.rotation.set(0,e.ry,0); d.scale.set(e.w*v,e.h*v,e.w*.8*v); d.updateMatrix(); m.setColorAt(j,cc.copy(e.col).multiply(e.o.mat.color)); m.setMatrixAt(j++,d.matrix); });
    m.count=j; m.visible=j>0; m.instanceMatrix.needsUpdate=true; if(m.instanceColor) m.instanceColor.needsUpdate=true; };
  modMacerie.arrivo=0; RM.moduli.push(modMacerie);      // sul telefono nel viaggio non lavora (js/pagina.js)
  RM.macerieCrolli={maglia:m, quante:el.length};      // per le prove
})();

/* ---------- le iscrizioni e il timpano del Pantheon ----------
   24 novembre 2026, l'utente: «verifica se sul Pantheon deve esserci la scritta sul timpano». Platner e Ashby, «Pantheon» (letto quel giorno): l'iscrizione di Agrippa,
   «M. Agrippa L. f. cos. tertium fecit», sta sul fregio del pronao (CIL VI 896); sotto, sull'architrave, quella più piccola del restauro di Settimio Severo e Caracalla del 202;
   nel timpano «were bronze decorations», di forma non detta. Qui: la scritta di Agrippa sul fregio, in lettere scure, disegnata su una tela (una lastra di due triangoli,
   con le mipmap: da lontano sfuma invece di brulicare); le due righe dell'architrave sono solo un segno di scrittura minuta, non un testo; nel timpano un tondo di bronzo,
   che indica la decorazione di forma ignota (qui fino al 663, quando Costante II porta via «omnia quae erant in aere ad ornatum civitatis», Liber Pontificalis, vita di
   Vitaliano: che la decorazione fosse fra queste è un'ipotesi). Le lettere ci sono per tutto il periodo: se fossero di bronzo e quando sparirono non lo dice nessuna fonte letta. */
(function(){
  var o=M.filter(function(m){ return m.id==='pantheon'; })[0]; if(!o||!o.g||!document.createElement('canvas').getContext) return;
  var cv=document.createElement('canvas'); cv.width=2048; cv.height=256; var cx=cv.getContext('2d'); if(!cx) return;
  var LARGO=3.2, ALTO=.137, sx=(cv.width/LARGO)/(cv.height/ALTO);      // la tela è più schiacciata del vero: si scrive in un riferimento dove x e y hanno la stessa misura
  cx.fillStyle='rgb(58,44,28)'; cx.textBaseline='alphabetic';
  cx.setTransform(sx,0,0,1,0,0); cx.font='bold 150px Georgia, "Times New Roman", serif';
  var T='M·AGRIPPA·L·F·COS·TERTIVM·FECIT', W=cv.width/sx, usa=W*.84, w0=0, k;
  for(k=0;k<T.length;k++) w0+=cx.measureText(T[k]).width;
  var spazio=(usa-w0)/(T.length-1), xx=(W-usa)/2;
  for(k=0;k<T.length;k++){ cx.fillText(T[k],xx,150); xx+=cx.measureText(T[k]).width+spazio; }
  var r=RM.casuale(202); cx.fillStyle='rgba(58,44,28,.8)';      // l'architrave: due righe di segni minuti, che da vicino si leggono come scrittura e non come testo
  [205,240].forEach(function(y){ for(var x=W*.06;x<W*.94;){ var l=14+r()*22; if(r()<.12){ x+=30; continue; } cx.fillRect(x,y-22,l,22); x+=l+9; } });
  var tx=new THREE.CanvasTexture(cv); tx.anisotropy=Math.min(8,RM.renderer.capabilities.getMaxAnisotropy());
  var lastra=new THREE.Mesh(new THREE.PlaneGeometry(LARGO,ALTO),new THREE.MeshLambertMaterial({map:tx,transparent:true,alphaTest:.25,depthWrite:false}));
  lastra.position.set(0,1.553+ALTO/2,5.207); o.g.add(lastra);      // il fronte della trabeazione sta a z 5,2 nel riferimento del Pantheon; il pronao guarda +z
  var tondo=new THREE.Mesh(new THREE.CylinderGeometry(.11,.11,.014,20),new THREE.MeshLambertMaterial({color:P.bronzo}));
  tondo.rotation.x=Math.PI/2; tondo.position.set(0,1.965,5.247); o.g.add(tondo);      // il timpano del pronao: triangolo a z 5,24, da quota 1,745 a 2,425
  RM.moduli.push(function(anno){ tondo.visible=anno<663; });
})();

/* ---------- l'acqua della Meta Sudans ----------
   «Sudans described the appearance of the jets of water» (Platner e Ashby): l'acqua esce in cima e scende lungo il cono, a rivoli, fino alla vasca. Qui è una pelle trasparente
   sopra il cono, con i rivoli che scorrono, e uno specchio d'acqua nella vasca, con i cerchi che si allargano. Quanti fossero i rivoli e come uscisse l'acqua non si sa: è uno
   schema. Dal 537, tagliati gli acquedotti, la fontana è asciutta. (23 novembre 2026, l'utente: «La Meta Sudans con l'acqua che scende?») */
(function(){
  var o=M.filter(function(m){ return m.id==='metasudans'; })[0]; if(!o||!o.g) return;
  var NL=String.fromCharCode(10), uF={value:1}, uG={value:0}, uN={value:0}, gr=new THREE.Group(); gr.position.copy(o.g.position); RM.scene.add(gr);
  var VS='varying vec2 vUv; varying vec2 vP; void main(){ vUv=uv; vP=position.xz; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.0); }';
  var matCono=new THREE.ShaderMaterial({transparent:true,depthWrite:false,toneMapped:false,side:THREE.DoubleSide,uniforms:{uTempo:RM.tempoAcqua,uForza:uF,uNotte:uN},vertexShader:VS,fragmentShader:[
    'uniform float uTempo; uniform float uForza; uniform float uNotte; varying vec2 vUv;',
    'float hh(float n){ return fract(sin(n*127.1)*43758.5453); }',
    'void main(){ float n=18.0; float c=floor(vUv.x*n); float f=fract(vUv.x*n); float giu=1.0-vUv.y;',                                                  // giu: 0 in cima, 1 al piede
    '  float larg=0.2+0.28*hh(c+3.0); float riv=smoothstep(larg,0.0,abs(f-0.5+0.12*sin(giu*9.0+hh(c)*6.28)));',                                       // ogni rivolo ha la sua larghezza e serpeggia un poco
    '  float vel=1.2+0.9*hh(c);',
    '  float onde=0.5+0.5*sin(giu*30.0-uTempo*vel*3.4+hh(c+7.0)*6.28);',                                                                              // le onde scendono
    '  float gocce=smoothstep(0.7,1.0,sin(giu*85.0-uTempo*vel*8.0+hh(c+1.0)*6.28));',
    '  float a=(0.05+riv*(0.3+0.34*onde+0.36*gocce))*uForza;',
    '  vec3 col=mix(vec3(0.60,0.80,0.86),vec3(0.96,0.99,1.0),riv*(0.35*onde+0.65*gocce));',
    '  gl_FragColor=vec4(col*(1.0-0.7*uNotte),a); }'].join(NL)});
  var matVasca=new THREE.ShaderMaterial({transparent:true,depthWrite:false,toneMapped:false,uniforms:{uTempo:RM.tempoAcqua,uForza:uF,uNotte:uN,uR0:{value:.4}},vertexShader:VS,fragmentShader:[
    'uniform float uTempo; uniform float uForza; uniform float uNotte; uniform float uR0; varying vec2 vP;',
    'void main(){ float r=length(vP); float an=atan(vP.y,vP.x);',
    '  float cerchi=0.5+0.5*sin(r*46.0-uTempo*3.2+0.6*sin(an*7.0));',                                                                                // i cerchi si allargano dal piede del cono
    '  float schiuma=smoothstep(uR0+0.12,uR0,r)*(0.55+0.45*sin(an*22.0+uTempo*7.0+r*80.0));',                                                         // dove l'acqua cade
    '  vec3 col=vec3(0.40,0.60,0.64)*(0.86+0.2*cerchi)+vec3(0.5,0.52,0.52)*schiuma;',
    '  gl_FragColor=vec4(col*(1.0-0.7*uNotte),0.93*uForza); }'].join(NL)});
  var cono=new THREE.Mesh(new THREE.LatheGeometry([[.318,0],[.303,.25],[.27,.5],[.218,.75],[.148,.98],[.093,1.12],[.078,1.16]].map(function(q){ return new THREE.Vector2(q[0],q[1]); }),36).translate(0,.63,0),matCono);
  var piede=new THREE.Mesh(new THREE.LatheGeometry([[.4,0],[.385,.34],[.39,.4],[.318,.42]].map(function(q){ return new THREE.Vector2(q[0],q[1]); }),36).translate(0,.2,0),matCono);      // il velo continua sullo zoccolo
  var matGrande=matVasca.clone(); matGrande.uniforms.uTempo=RM.tempoAcqua; matGrande.uniforms.uForza=uG; matGrande.uniforms.uNotte=uN; matGrande.uniforms.uR0={value:.7};
  var piccola=new THREE.Mesh(new THREE.RingGeometry(.4,.6,40).rotateX(-Math.PI/2).translate(0,.175,0),matVasca);
  var grande=new THREE.Mesh(new THREE.RingGeometry(.66,.97,48).rotateX(-Math.PI/2).translate(0,.165,0),matGrande);
  [cono,piede,piccola,grande].forEach(function(m){ m.renderOrder=3; gr.add(m); });
  var secca=((D.MONUMENTI.metasudans||[]).filter(function(q){ return q[1]==='chiuso'; })[0]||[537])[0];
  RM.moduli.push(function(anno){
    var f=1-RM.sfuma(secca-.3,secca+.2,anno), st=RM.statoMonumento('metasudansvasca',anno), g=(st.s0==='assente'?(st.s1==='assente'?0:st.t>.98?1:0):1)*f;
    uF.value=f; uG.value=g; uN.value=RM.notte||0; gr.visible=f>.01; grande.visible=g>.01;
  });
})();

/* ---------- l'acqua degli horti (26 novembre 2026) ----------
   Le cascate del ninfeo dei Sallustiani, le sue vasche e le tre piscine, e la vasca del ninfeo ottagonale degli Acilii (ACQUE_HORTI, si veda «gli horti: come si costruiscono»).
   Si muove come quella della Meta Sudans (stesso tempo, RM.tempoAcqua): rivoli che scendono, increspature sugli specchi. Come la Meta Sudans si ferma quando i Goti tagliano
   gli acquedotti (il primo «chiuso» degli acquedotti in js/dati.js, il 537): dopo restano le vasche vuote. Se dopo il 410 qualcuno curasse ancora le fontane dei Sallustiani
   non lo dice nessuna fonte letta: qui l'acqua corre finché arriva. Rivoli e increspature sono uno schema. */
(function(){
  if(!ACQUE_HORTI.length) return;
  var NL=String.fromCharCode(10), uF={value:1}, uN={value:0}, gr=new THREE.Group(); RM.scene.add(gr);
  var VS='varying vec2 vUv; varying vec2 vP; void main(){ vUv=uv; vP=position.xy; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.0); }';
  var matCascata=new THREE.ShaderMaterial({transparent:true,depthWrite:false,toneMapped:false,side:THREE.DoubleSide,uniforms:{uTempo:RM.tempoAcqua,uForza:uF,uNotte:uN},vertexShader:VS,fragmentShader:[
    'uniform float uTempo; uniform float uForza; uniform float uNotte; varying vec2 vUv;',
    'float hh(float n){ return fract(sin(n*127.1)*43758.5453); }',
    'void main(){ float n=7.0; float c=floor(vUv.x*n); float f=fract(vUv.x*n); float giu=1.0-vUv.y;',
    '  float riv=smoothstep(0.42,0.05,abs(f-0.5+0.1*sin(giu*7.0+hh(c)*6.28)));',
    '  float vel=1.3+0.8*hh(c); float onde=0.5+0.5*sin(giu*26.0-uTempo*vel*3.6+hh(c+7.0)*6.28);',
    '  float gocce=smoothstep(0.7,1.0,sin(giu*70.0-uTempo*vel*8.0+hh(c+1.0)*6.28));',
    '  float a=(0.22+riv*(0.32+0.26*onde+0.3*gocce))*uForza;',
    '  vec3 col=mix(vec3(0.58,0.78,0.84),vec3(0.96,0.99,1.0),riv*(0.35*onde+0.65*gocce));',
    '  gl_FragColor=vec4(col*(1.0-0.7*uNotte),a); }'].join(NL)});
  var matSpecchio=new THREE.ShaderMaterial({transparent:true,depthWrite:false,toneMapped:false,uniforms:{uTempo:RM.tempoAcqua,uForza:uF,uNotte:uN},vertexShader:VS,fragmentShader:[
    'uniform float uTempo; uniform float uForza; uniform float uNotte; varying vec2 vUv; varying vec2 vP;',
    'void main(){ float o=sin(vP.x*34.0+uTempo*1.6)*sin(vP.y*27.0-uTempo*1.2)+0.6*sin((vP.x-vP.y)*52.0-uTempo*2.3);',      // increspature del vento: lente, incrociate
    '  float l=smoothstep(0.85,1.6,o);',
    '  vec3 col=vec3(0.33,0.54,0.6)*(0.9+0.07*o)+vec3(0.35,0.37,0.36)*l;',
    '  gl_FragColor=vec4(col*(1.0-0.7*uNotte),0.9*uForza); }'].join(NL)});
  RM.matAcquaHorti={cascata:matCascata, specchio:matSpecchio, notte:uN};      // 4 dicembre 2026: le mostre degli acquedotti (qui sotto) ne fanno copie, con lo stesso programma
  ACQUE_HORTI.forEach(function(a){ var g, m;
    if(a.tipo==='cascata'){ g=new THREE.PlaneGeometry(a.w,a.h); m=new THREE.Mesh(g,matCascata); }
    else if(a.tipo==='specchio'){ g=new THREE.PlaneGeometry(a.w,a.d); m=new THREE.Mesh(g,matSpecchio); m.rotation.x=-Math.PI/2; }
    else { g=new THREE.CircleGeometry(a.r,a.lati||24); m=new THREE.Mesh(g,matSpecchio); m.rotation.x=-Math.PI/2; }
    var piv=new THREE.Group(); piv.position.set(a.x,a.y,a.z); piv.rotation.y=a.ry||0; piv.add(m); m.renderOrder=3; gr.add(piv); });
  var secca=((D.MONUMENTI.acquedotti||[]).filter(function(q){ return q[1]==='chiuso'; })[0]||[537])[0];
  RM.moduli.push(function(anno){ var f=1-RM.sfuma(secca-.3,secca+.2,anno); uF.value=f; uN.value=RM.notte||0; gr.visible=f>.01; });
  RM.acqueHorti=gr;      // per le prove
  var cs=M.filter(function(o){ return o.id==='casasallustio'; })[0]; if(cs&&cs.g) RM.cliccabili=(RM.cliccabili||[]).concat([{maglia:cs.g, id:'hortisallustiani'}]);      // la casa di Sallustio apre la scheda degli horti
})();

/* ---------- le mostre degli acquedotti (4 dicembre 2026) ----------
   L'utente: «Sugli acquedotti funzionanti fai passare l'acqua?». Fonti lette quel giorno (frasi in coda a src/testi/topografia-fonti.md, «L'acqua negli acquedotti»): sulle arcate
   il canale era coperto, «ut minime sol aquam tangat» (Vitruvio VIII 6, 1; Ashby 1935: la copertura serviva «to keep out the rain and to preserve the waters from the heat of the
   sun»), quindi sulle arcate non si disegna acqua. Si vedeva dove usciva: nelle mostre e nelle vasche pubbliche (Frontinus 78: 39 «munera», 591 «lacus»; 103: nei castelli e nelle
   fontane pubbliche l'acqua deve correre «sine intermissione diebus noctibusque»). Qui:
   - trofei di Mario: Platner e Ashby, Nymphaeum (1), «In front, was a curved basin into which the water flowed from the building behind»: un velo d'acqua che scende nella nicchia
     e lo specchio della vasca a semicerchio (l'orlo sta nella voce trofeimario). Fino al 537, poi la vasca è asciutta: il ramo dell'Aniene Nuovo non torna (js/mura.js, linea 6).
   - la fontana dell'atrio di San Pietro: Liber Pontificalis, vita di Adriano I (Duchesne I, p. 503-504 e 510): l'acqua della Sabbatina, l'antica Traiana, «decurrebat … in atrio
     ecclesiae beati Petri»; rotta da vent'anni, l'acqua «neque in atrio beati Petri neque infra civitatem decurrebat»; Adriano la rifà. Qui l'acqua che corre increspa la vasca,
     che il modello disegnava già piena e ferma anche negli anni asciutti (com'era prima, scelta detta in scheda): corre fino al 537 e dal 776, come gli acquedotti del modello (prima del 756 la fonte la dice corrente, ma quali
     acquedotti andassero fra il 538 e il 776 la pagina non lo dice: scelta).
   Le vasche dei quartieri (i «lacus») stanno in js/vita.js. Stessi programmi delle acque degli horti (copie dei loro materiali) e l'orologio del Tevere, RM.tempoFiume, che sta
   fermo con «meno animazioni». Forma, misura e velocità del velo e delle increspature sono uno schema. */
(function(){
  var H=RM.matAcquaHorti; if(!H) return;
  function copia(m){ var c=m.clone(); c.uniforms.uTempo=RM.tempoFiume; c.uniforms.uNotte=H.notte; c.uniforms.uForza={value:1}; return c; }
  var mon=function(id){ return M.filter(function(o){ return o.id===id; })[0]; }, voci=[];
  var tr=mon('trofeimario');
  if(tr&&tr.g){ var gT=new THREE.Group(); gT.position.set(0,piede(152.14,-30.42,1.5)-quota(152.14,-30.42)-.05,0); gT.rotation.y=.052; tr.g.add(gT);      // lo stesso riferimento di luogo() nella voce
    var cT=copia(H.cascata), sT=copia(H.specchio);
    var velo=new THREE.Mesh(new THREE.PlaneGeometry(.42,.42),cT); velo.rotation.y=-PI/2; velo.position.set(-.616,.745,0);      // davanti al vano della nicchia, dal piano della vasca a 4 m d'altezza
    var vasca=new THREE.Mesh(new THREE.CircleGeometry(.48,24,PI/2,PI),sT); vasca.rotation.x=-PI/2; vasca.position.set(-.6,.535,0);
    [velo,vasca].forEach(function(m){ m.renderOrder=3; gT.add(m); });
    voci.push({g:gT, u:[cT.uniforms.uForza,sT.uniforms.uForza], su:function(a){ return 1-RM.sfuma(536.7,537.2,a); }});
  }
  var pt=mon('pietro');
  if(pt&&pt.g){ var sP=copia(H.specchio), cerchio=new THREE.Mesh(new THREE.CircleGeometry(.345,20),sP);
    cerchio.rotation.x=-PI/2; cerchio.position.set(8.39,.268,0); cerchio.renderOrder=3; pt.g.add(cerchio);      // sopra lo specchio fermo della vasca (a .2655 nella voce pietro: l'orlo è di marmo dal 4 dicembre 2026, prima tutta la vasca era color acqua)
    voci.push({g:cerchio, u:[sP.uniforms.uForza], su:function(a){ return 1-RM.sfuma(536.7,537.2,a)+RM.sfuma(775.5,776.2,a); }});
  }
  RM.moduli.push(function(anno){ voci.forEach(function(v){ var f=Math.max(0,Math.min(1,v.su(anno))); v.u.forEach(function(u){ u.value=f; }); v.g.visible=f>.01; }); });
  RM.acqueMostre=voci;      // per le prove
})();

/* ---------- travertini ai piedi del Colosseo ----------
   Dal VI secolo il fronte sud è un cantiere di smontaggio: pochi blocchi a terra in attesa d'essere portati via.
   Nell'847, se si segue il Parco del Colosseo, cade quel che ne restava: il cumulo che per secoli farà da cava (la «coxa Colisei» dei documenti medievali).
   Forma e quantità dei blocchi sono di fantasia. */
(function(){
  var o=M.filter(function(m){ return m.id==='colosseo'; })[0]; if(!o) return;
  var rnd=RM.casuale(847), N=90, sx=-Math.sin(o.ry), sz=Math.cos(o.ry), blocchi=[], d=new THREE.Object3D(), i;
  for(i=0;i<N;i++){
    var a=(rnd()-.5)*1.5, fuori=(i<14?1.03:.9)+.26*rnd()*rnd(), lx=Math.sin(a)*9.4*fuori, lz=Math.cos(a)*7.8*fuori;        // un arco attorno al punto più a sud, appena fuori dall'ellisse
    blocchi.push({x:o.x+lx*sz+lz*sx, z:o.z-lx*sx+lz*sz, w:.25+.4*rnd(), h:.18+.28*rnd(), p:.22+.3*rnd(), ry:rnd()*3.14, rx:(rnd()-.5)*.5, su:i>=14&&fuori<1.02?rnd()*.6:0, quando:i<14?0:1});
  }
  var m=new THREE.InstancedMesh(new THREE.BoxGeometry(1,1,1).translate(0,.5,0),RM.tingi(new THREE.MeshStandardMaterial({color:RM.col(0xcbc1aa),roughness:.95}),'C'),N);
  m.castShadow=m.receiveShadow=true; m.frustumCulled=false; RM.scene.add(m);
  var ultimo=-1;
  RM.moduli.push(function(anno){
    var cava=RM.sfuma(523,560,anno), crollo=RM.sfuma(846.6,847.2,anno), chiave=cava+2*crollo; if(Math.abs(chiave-ultimo)<.004) return; ultimo=chiave;
    blocchi.forEach(function(b,j){
      var q=b.quando?crollo:Math.max(cava,crollo);
      d.position.set(b.x,RM.h(b.x,b.z)-.05+b.su*q,b.z); d.rotation.set(b.rx,b.ry,0); d.scale.set(b.w*q,b.h*q,b.p*q); d.updateMatrix(); m.setMatrixAt(j,d.matrix);
    });
    m.instanceMatrix.needsUpdate=true; m.visible=chiave>.01;
  });
})();

/* ---------- clic o tocco sulla scena: si apre la scheda del monumento colpito ----------
   Vale per tutti i monumenti che hanno un nome, non solo per quelli con l'etichetta; mura e acquedotti si registrano in RM.cliccabili (js/mura.js). */
(function(){
  var tela=RM.renderer.domElement, giu=null, raggio=new THREE.Raycaster(), punto=new THREE.Vector2();
  function colpito(ev){
    var r=tela.getBoundingClientRect(); punto.set((ev.clientX-r.left)/r.width*2-1,-((ev.clientY-r.top)/r.height*2-1)); raggio.setFromCamera(punto,RM.camera);
    var bersagli=[], di=[];
    M.forEach(function(o){ if(o.nome && o.g.visible && o.presenza>.5){ bersagli.push(o.g); di.push(o.id); } });
    (RM.cliccabili||[]).forEach(function(c){ if(c.maglia.visible){ bersagli.push(c.maglia); di.push(c.id); } });
    var colpi=raggio.intersectObjects(bersagli,false); if(!colpi.length) return null;
    var id=di[bersagli.indexOf(colpi[0].object)]; return typeof id==='function'?id(colpi[0]):id;
  }
  tela.addEventListener('pointerdown',function(ev){ giu={x:ev.clientX,y:ev.clientY,t:performance.now()}; });
  tela.addEventListener('pointerup',function(ev){
    var fermo=giu && Math.hypot(ev.clientX-giu.x,ev.clientY-giu.y)<8 && performance.now()-giu.t<600; giu=null;
    if(!fermo) return;                                                       // era un trascinamento: si stava girando la scena
    if(RM.toccoApre && RM.toccoApre()) return;                               // sui telefoni, fuori dallo schermo intero, il tocco apre la scena (js/pagina.js)
    var id=colpito(ev); if(id && RM.apriScheda) RM.apriScheda(id);
  });
  var ultimoMov=0;
  tela.addEventListener('pointermove',function(ev){                         // col mouse, il cursore dice dove si può cliccare
    if(ev.pointerType!=='mouse' || ev.buttons || performance.now()-ultimoMov<120) return; ultimoMov=performance.now();
    tela.style.cursor=colpito(ev)?'pointer':'';
  });
})();

/* ---------- etichette proiettate ---------- */
var v=new THREE.Vector3(), rqW=-1, rqH=-1;
if(window.ResizeObserver) new ResizeObserver(function(){ rqW=riquadro.clientWidth; rqH=riquadro.clientHeight; }).observe(riquadro);      // 27 novembre 2026, notte: la misura del riquadro letta solo quando cambia, non a ogni fotogramma (una lettura dell'impaginazione nel ciclo, dopo gli stili scritti dalle etichette, obbliga il browser a ricalcolarli)
var firmaEt=new Float64Array(26), firmaNuova=new Float64Array(26);      // 28 novembre 2026, notte: a camera ferma (stessa camera, stesso riquadro, stessi posti riservati, stesse presenze) le etichette restano dove sono e il conto si salta: sul banco da telefono mezzo millesimo a fotogramma a 4x
RM.frame.push(function(){
  var w0=rqW>=0?rqW:riquadro.clientWidth, h0=rqH>=0?rqH:riquadro.clientHeight, cm=RM.camera.matrixWorld.elements, cp=RM.camera.projectionMatrix.elements, pr=RM.postiRiservati||[], f=firmaNuova, i0, pres=0;
  for(i0=0;i0<16;i0++) f[i0]=cm[i0]; f[16]=cp[0]; f[17]=cp[5]; f[18]=cp[8]; f[19]=cp[9]; f[20]=w0; f[21]=h0;
  for(i0=0;i0<M.length;i0++) if(M[i0].div) pres+=(M[i0].presenza||0)*(i0+1);
  var ex0=RM.etichetteExtra||[]; for(i0=0;i0<ex0.length;i0++) if(ex0[i0].porta&&ex0[i0].porta.vis) pres+=.001*(i0+1);      // le porte (js/mura.js)
  f[22]=pres; f[23]=pr.length; f[24]=pr.length?pr[0][0]+3.1*pr[0][1]+7.3*pr[0][2]+11.7*pr[0][3]:0; f[25]=RM.scene.position.y;
  var uguale=true; for(i0=0;i0<26;i0++) if(f[i0]!==firmaEt[i0]){ uguale=false; break; }
  if(uguale) return; firmaEt.set(f);
  var w=w0, h=h0, messi=pr.slice();      // posti riservati: il nome del Campidoglio (js/strade-nomi.js), a cui i monumenti vicini cedono il posto (27 novembre 2026); messi: i rettangoli delle etichette già visibili; una che ne coprirebbe un'altra si nasconde (23 novembre 2026: le due scholae si accavallavano)
  M.forEach(function(o){
    if(!o.div) return;
    var ex=o.ex!=null?o.ex:o.x, ez=o.ez!=null?o.ez:o.z, ey=o.ey!=null?o.ey:o.eyTetto!=null?o.eyTetto:7;      // ex, ez: dove sta il nome, se non al centro del gruppo; ey: a che altezza sopra il gruppo (di norma 70 m; 27 novembre 2026); eyTetto: appena sopra il tetto, nel Foro e nei fori imperiali (29 novembre 2026, più sopra)
    var vis=o.presenza>.5 && (o.et || Math.hypot(RM.camera.position.x-o.x,RM.camera.position.y,RM.camera.position.z-o.z)<(o.raggio>6?150:95));      // i monumenti minori hanno il nome solo da vicino; chi non c'è o è lontano non si proietta (28 novembre 2026: stesso esito, meno conti mentre la camera si muove)
    if(vis){ v.set(ex,o.g.position.y+ey,ez).applyMatrix4(RM.camera.matrixWorldInverse); var davanti=v.z<-2;      // dietro la camera non si proietta
      v.set(ex,o.g.position.y+ey,ez).project(RM.camera);
      vis=davanti && v.z<1 && Math.abs(v.x)<.8 && v.y>-.9 && v.y<.88 && !(v.y>.3 && v.x<-.1); }      // non sui bordi né sopra il contatore
    var px=(v.x+1)*w/2, py=(1-v.y)*h/2;
    if(vis){ if(!o.lw){ o.lw=o.div.offsetWidth||o.div.textContent.length*7; o.lh=o.div.offsetHeight||16; }
      var r=[px-o.lw/2-4,py-o.lh-2,px+o.lw/2+4,py+2];
      for(var k=0;k<messi.length;k++){ var q=messi[k]; if(r[0]<q[2]&&r[2]>q[0]&&r[1]<q[3]&&r[3]>q[1]){ vis=false; break; } }
      if(vis) messi.push(r); }
    if(o.visEt!==vis){ o.visEt=vis; o.div.style.opacity=vis?1:0; o.div.style.visibility=vis?'visible':'hidden'; }      // si scrive solo ciò che cambia (26 novembre 2026): a camera ferma nessuno stile da ricalcolare
    if(vis){ var tr='translate(-50%,-100%) translate('+px.toFixed(1)+'px,'+py.toFixed(1)+'px)'; if(o.trEt!==tr){ o.trEt=tr; o.div.style.transform=tr; } }
  });
  (RM.etichetteExtra||[]).forEach(function(o){      // i nomi delle porte delle mura (js/mura.js, 28 novembre 2026): dopo i monumenti, che hanno la precedenza; solo da vicino
    var vis=!!(o.porta&&o.porta.vis) && Math.hypot(RM.camera.position.x-o.x,RM.camera.position.y,RM.camera.position.z-o.z)<95;
    if(vis){ v.set(o.x,o.y+o.ey,o.z).applyMatrix4(RM.camera.matrixWorldInverse); var davanti=v.z<-2; v.set(o.x,o.y+o.ey,o.z).project(RM.camera);
      vis=davanti && v.z<1 && Math.abs(v.x)<.8 && v.y>-.9 && v.y<.88 && !(v.y>.3 && v.x<-.1); }
    var px=(v.x+1)*w/2, py=(1-v.y)*h/2;
    if(vis){ if(!o.lw){ o.lw=o.div.offsetWidth||o.div.textContent.length*7; o.lh=o.div.offsetHeight||16; }
      var r=[px-o.lw/2-4,py-o.lh-2,px+o.lw/2+4,py+2];
      for(var k=0;k<messi.length;k++){ var q=messi[k]; if(r[0]<q[2]&&r[2]>q[0]&&r[1]<q[3]&&r[3]>q[1]){ vis=false; break; } }
      if(vis) messi.push(r); }
    if(o.visEt!==vis){ o.visEt=vis; o.div.style.opacity=vis?1:0; o.div.style.visibility=vis?'visible':'hidden'; }
    if(vis){ var tr='translate(-50%,-100%) translate('+px.toFixed(1)+'px,'+py.toFixed(1)+'px)'; if(o.trEt!==tr){ o.trEt=tr; o.div.style.transform=tr; } }
  });
  RM.etichetteMesse=messi.slice((RM.postiRiservati||[]).length);      // i nomi delle strade (js/strade-nomi.js) li scansano: i monumenti hanno la precedenza
});
})();
