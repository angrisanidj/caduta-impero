/* Le due basiliche civili del Foro Romano, rifatte sul fascicolo src/testi/dossier/ricerca-17-6-basiliche.md (25 dicembre 2026).
   Un solo ordine dorico (non due piani di arcate), attico liscio, terrazza piana sopra portico e botteghe; l'Emilia con l'avancorpo a est e la testata dorica verso la Curia;
   dopo il 410 la sala scoperta, il muro di mattoni dietro le botteghe, il colonnato di granito rosso (data discussa) e, dal 790, la casa di tufo e peperino; la Giulia con
   l'ordine dorico, il piano alto arretrato di una campata, la navata alta col tetto di legno e, dal 700, la rovina con la chiesa di Santa Maria nel corridoio ovest.
   Locale come in js/monumenti.js: 1 unità = 10 m, x verso est, z verso sud; per l'Emilia +z è verso il Foro. Misure e ipotesi: scheda in js/dati.js e diario della consegna. */
(function(){
'use strict';
var RM=window.RM; if(!RM||RM.guasto) return;
var P=RM.P, PI=Math.PI;
RM.basiliche=function(K){
var arcataDritta=K.arcataDritta, prisma=K.prisma, tmMuroRotto=K.tmMuroRotto, tmBlocchi=K.tmBlocchi, quadSu=K.quadSu;
var MA=P.marmo, TR=P.travertino, TU=P.tufo, MT=P.mattone, COPPI=P.coppi, OMB=P.ombra;
var MA2=RM.col(0xe2e0d8), MET=RM.col(0xd6d3c9), GRANITO=RM.PIETRE.granitorosa, COCCIO=RM.col(0xa9806a), PEP=RM.col(0x85827a), TUF2=RM.col(0xc9b57f), TERRA=RM.col(0x7a6a55), AFR=RM.col(0x6e5a50), CARB=RM.col(0x3a3129);
var T=.12;

/* ---------- pezzi comuni ---------- */
function arco(B){ return RM.piccolo?4:RM.telDef?8:14; }
/* una mezza colonna dorica addossata, il fusto rastremato (i fusti veri: Platner e Ashby, mezze colonne doriche); (fx,fz) il verso in cui sporge; solo mezzo cilindro a 12 lati sul PC, 6 sui telefoni */
function mezza(B,x,z,y0,h,r,fx,fz,col){ var t0=Math.atan2(fx,fz)-PI/2, n=RM.piccolo?6:RM.telDef?8:14;
  B.geo(new THREE.CylinderGeometry(r*.84,r,h,n,1,true,t0,PI).translate(x,y0+h/2,z),col||MA); }
/* base attica e capitello dorico di una mezza colonna, solo sul PC e da vicino; anello del collarino con le rosette: qui solo un anello più scuro (le rosette non sono disegnate: SCHEMA) */
function baseCapitello(B,x,z,y0,y1,r,fx,fz){
  var a=Math.atan2(fz,fx), ux=-Math.sin(a), uz=Math.cos(a), cx=x+fx*.004, cz=z+fz*.004;      // ux,uz lungo il muro
  B.fine(function(B){
    B.scatola(r*2.7,.02,r*2.7,x+fx*r*.15,y0,z+fz*r*.15,MA,-Math.atan2(fz,fx)+PI/2).cilindro(r*1.18,.014,x,y0+.02,z,MA,r*1.08,12).cilindro(r*1.08,.012,x,y0+.034,z,MA,r*.98,12);      // plinto, toro, scozia
    B.cilindro(r*.86,.012,x,y1-.074,z,MET,r*.86,10).cilindro(r*.9,.022,x,y1-.062,z,MA,r*1.22,12).scatola(r*2.7,.017,r*2.7,x+fx*r*.15,y1-.04,z+fz*r*.15,MA,-Math.atan2(fz,fx)+PI/2);      // collarino, echino, abaco
  }); }
/* le scanalature: dieci strisce scure sulla mezza colonna, solo da vicino */
function scanal(B,x,z,y0,h,r,fx,fz,kh){ if(RM.telDef||RM.piccolo) return;
  B.fine(function(B){ var a0=Math.atan2(fz,fx)-PI/2, k, N=10, w=PI/N*.5, rr=r*1.02, ya=y0+h*.07, yb=y0+h*.93, rt=r*(1-.16*(kh||1))*1.02;
    for(k=0;k<N;k++){ var a=a0+(k+.5)*PI/N, A=a-w/2, C=a+w/2;
      B.quad([x+Math.cos(A)*rr,ya,z+Math.sin(A)*rr],[x+Math.cos(C)*rr,ya,z+Math.sin(C)*rr],[x+Math.cos(C)*rt,yb,z+Math.sin(C)*rt],[x+Math.cos(A)*rt,yb,z+Math.sin(A)*rt],MET); } }); }
/* trabeazione dorica in un sistema locale lungo una fronte: x da 0 a L, la faccia davanti a z=0, il dietro verso -z. Architrave .60 m, fregio .80 m, cornice .91 m (dossier, misure di Platner e Ashby e di Sangallo);
   triglifi e metope (quattro e quattro per campata, bucrani e patere alternati) solo sul PC e da vicino, il fondo del fregio un tono più scuro dei membri. y: piede dell'architrave. */
function trabeazione(B,L,y,bay,x0){ var yf=y+.06-.004, yc=y+.14-.004;
  B.scatola(L,.064,T,L/2,y,-T/2,MA);
  B.scatola(L,.084,T-.02,L/2,yf,-(T-.02)/2-.006,MET);
  B.scatola(L+.06,.094,T+.07,L/2,yc,-(T+.07)/2+.06,MA);
  if(!bay||RM.telDef||RM.piccolo) return;
  B.fine(function(B){ var p=bay/4, k, tx, mx;
    for(k=0;k<=Math.ceil(L/p);k++){ tx=x0+k*p; if(tx>L-.03) break;
      B.scatola(p*.34,.08,.012,tx,yf+.002,-.001,MA); B.scatola(.006,.066,.006,tx-p*.07,yf+.009,.0065,OMB).scatola(.006,.066,.006,tx+p*.07,yf+.009,.0065,OMB);      // il triglifo e le sue due scanalature
      B.scatola(p*.2,.012,.02,tx,y+.14-.012,.0,MA);      // la mutula sotto la cornice, sopra il triglifo
      mx=tx+p/2; if(mx>L-.03) continue;
      if(k%2===0) B.geo(new THREE.CylinderGeometry(.026,.026,.008,10).rotateX(PI/2).translate(mx,yf+.044,-.002),MA);      // la patera
      else { B.scatola(.02,.034,.01,mx,yf+.018,-.001,MA); B.scatola(.056,.007,.008,mx,yf+.05,-.001,MA); B.scatola(.006,.024,.008,mx-.024,yf+.022,-.001,MA).scatola(.006,.024,.008,mx+.024,yf+.022,-.001,MA); } } }); }      // il bucranio: teschio, corna, ghirlande
/* l'attico: un solo piano chiuso (Lipps; Ertel e Freyberger). Cornice piena con le mensole fra l'ordine e l'attico, lesene dell'attico sopra le mezze colonne (con base e capitello piano), riquadri incassati con la cornice a
   rilievo, coronamento che sporge. Il disegno delle parti è SCHEMA (i frammenti non lo danno); niente clipei, statue o iscrizioni. Sistema locale come trabeazione() (faccia a z=0). y0 piede, y1 cima. */
function attico(B,L,y0,y1,pas,x0){ var h=y1-y0, n=Math.round((L-2*x0)/pas), i, tel=RM.piccolo||RM.telDef;
  B.scatola(L,h-.007,T-.02,L/2,y0,-(T-.02)/2-.02,MET);                                                    // il fondo incassato (2 cm dietro il filo)
  B.scatola(L+.02,.056,.09,L/2,y0-.005,-.02,MA);                                                      // lo zoccolo continuo
  B.scatola(L+.02,.018,.064,L/2,y0+.051,-.02,MA2);
  B.scatola(L,.03,.03,L/2,y1-.085,-.008,MA);                                                         // la fascia sotto il coronamento
  B.scatola(L+.07,.028,.14,L/2,y1-.058,-.02,MA2);                                                    // il coronamento, in due filari che sporgono
  B.scatola(L+.11,.032,.17,L/2,y1-.03,-.022,MA);
  for(i=0;i<=n;i++){ var x=x0+i*pas;
    B.scatola(.082,h-.166,.04,x,y0+.075,-.004,MA);                                                    // la lesena, 16 cm davanti al fondo
    B.scatola(.108,.032,.056,x,y0+.069,-.002,MA2).scatola(.096,.018,.048,x,y0+.101,-.004,MA);         // la base
    B.scatola(.108,.028,.056,x,y1-.113,-.002,MA).scatola(.096,.014,.048,x,y1-.127,-.004,MA2); }       // il capitello piano
  if(!tel) for(i=0;i<n;i++){ var cx=x0+(i+.5)*pas, w=pas-.2, ya=y0+.1, yb=y1-.12;                    // la cornice a rilievo del riquadro
    B.scatola(w,.022,.034,cx,ya,-.008,MA).scatola(w,.022,.034,cx,yb-.022,-.008,MA);
    B.scatola(.022,yb-ya-.044,.034,cx-w/2+.011,ya+.022,-.008,MA).scatola(.022,yb-ya-.044,.034,cx+w/2-.011,ya+.022,-.008,MA); }
  }
/* le mensole sotto la cornice dell'ordine: l'ombra fra ordine e attico (SCHEMA, solo sul PC) */
function mensole(B,x0,x1,z,y,fz){ if(RM.piccolo||RM.telDef) return; var i, n=Math.round((x1-x0)/.08);
  for(i=0;i<=n;i++) B.scatola(.03,.028,.05,x0+(x1-x0)*i/n,y,z+fz*.045,MA2); }
/* pavimento con gradini: i blocchi su pianta quadrilatera (prisma da 0 alla quota) */
function gradini(B,zf,xs,xe,y0){ var G=[[zf,.0183*6],[zf+.03,.0183*5],[zf+.06,.0183*4],[zf+.195,.0183*3],[zf+.225,.0183*2],[zf+.255,.0183]];
  G.forEach(function(g,i){ var d=.004*(G.length-i), zA=g[0], zB=i<G.length-1?G[i+1][0]:zf+.285;      // sette gradini: tre che salgono al portico, il pianerottolo di 1,35 m, quattro verso il Foro
    prisma(B,[[xs+d,zB],[xe-d,zB],[xe-d,zA],[xs+d,zA]],0,g[1],MA); }); }

/* ======================================================================== EMILIA ======================================================================== */
var ZA=1.35, ZT=2.1, ZF=2.72, EE=4.97, WN=-4.31, Y0=.128, YA=Y0+.78, YT=Y0+1.01, YR=Y0+1.43, GR=Y0+2.13, CR=Y0+2.49;
function xw(z){ return -4.97+(z-1.35)*.43+.02; }
function pianta(z0,z1,xe){ return [[xw(z1),z1],[xe==null?EE:xe,z1],[xe==null?EE:xe,z0],[xw(z0),z0]]; }
var SALA=[[-4.97,1.35],[EE,1.35],[EE,-1.35],[WN,-1.35]];
var XA=-4.30, XA0=3.99, XA1=4.90, NB=13, ZAV=ZF+.725;
function cunio(B,y0,h,col){ var A0=[WN,y0,-1.35], Ah=[WN,y0+h,-1.35], S0=[-4.97,y0,1.35], Sh=[-4.97,y0+h,1.35]; return B.quad(A0,S0,Sh,Ah,col); }

function emiliaFacciata(B){
  var tel=RM.piccolo, pas=(XA0-XA)/NB, aw=pas-.135, ah=.72, i, x, NN=arco();
  /* gradini davanti alle campate; l'avancorpo ha il suo pavimento alto quanto il portico */
  gradini(B,ZF,xw(ZF)+.04,XA0-.02,Y0);
  prisma(B,pianta(ZT,ZF),0,Y0,MA);                                                                                                      // pavimento del portico
  prisma(B,[[XA0,ZAV],[XA1+.07,ZAV],[XA1+.07,ZF],[XA0,ZF]],0,Y0,MA);                                                                       // pavimento dell'avancorpo
  /* le arcate: tredici campate di 6,35 m (pilastri 1,35 m, luce 5,0), piedritti e archi di fondo scuro; le mezze colonne e la trabeazione di marmo */
  arcataDritta(B,XA,ZF,XA0,ZF,NB,Y0,YA,aw,ah,T,MA2,NN,tel);
  B.scatola(.0675,YA-Y0,T,XA-.034,Y0,ZF-T/2,MA2); B.scatola(.0675,YA-Y0,T,XA0+.034,Y0,ZF-T/2,MA2);
  for(i=0;i<=NB;i++){ x=XA+pas*i; if(!tel){ mezza(B,x,ZF,Y0+.02,YA-Y0-.034,.044,0,1); scanal(B,x,ZF,Y0+.02,YA-Y0-.034,.044,0,1); baseCapitello(B,x,ZF,Y0+.02,YA-.014,.044,0,1); } }
  B.fine(function(B){ for(i=0;i<NB;i++){ var xi=XA+pas*i; B.scatola(.15,.018,.034,xi,Y0+.47,ZF+.004,MA).scatola(.15,.018,.034,xi+pas,Y0+.47,ZF+.004,MA); } });      // le imposte degli archi (schema: la fotografia non le dà)
  trabeazione2(B,XA-.0675,XA0+.0675,ZF,YA,pas,XA);
  mensole(B,XA,XA0,ZF,YT-.066,1);
  /* attico liscio fino a 14,3 m, cornice sopra */
  B.dentro(XA-.0675,0,ZF,0,function(B){ attico(B,XA0-XA+.135,YT,YR,pas,.0675); });
  /* l'avancorpo: sporge 7,25 m, largo 9,4, due campate in fronte e una per lato, un tono più chiaro ai membri come sul resto */
  var cx=(XA0+XA1)/2, cz=(ZF+ZAV)/2, pf=(XA1-XA0)/2, awF=pf-.135, awS=(ZAV-ZF)-.135;
  B.dentro(cx,0,cz,0,function(B){
    arcataDritta(B,XA0-cx,ZAV-cz,XA1-cx,ZAV-cz,2,Y0,YA,awF,ah,T,MA2,NN,tel);
    arcataDritta(B,XA1-cx,ZAV-cz,XA1-cx,ZF-cz,1,Y0,YA,awS,ah,T,MA2,NN,tel);
    arcataDritta(B,XA0-cx,ZF-cz,XA0-cx,ZAV-cz,1,Y0,YA,awS,ah,T,MA2,NN,tel); });
  B.scatola(.0675,YA-Y0,T,XA0-.034,Y0,ZAV-T/2,MA2); B.scatola(.0675,YA-Y0,T,XA1+.034,Y0,ZAV-T/2,MA2);
  if(!tel) [XA0,cx,XA1].forEach(function(xx){ mezza(B,xx,ZAV,Y0+.02,YA-Y0-.034,.044,0,1); scanal(B,xx,ZAV,Y0+.02,YA-Y0-.034,.044,0,1); baseCapitello(B,xx,ZAV,Y0+.02,YA-.014,.044,0,1); });
  trabeazione2(B,XA0-.0675+.0036,XA1+.0675,ZAV,YA,pf,XA0);
  mensole(B,XA0,XA1,ZAV,YT-.066,1);
  B.dentro(XA1,0,ZAV,PI/2,function(B){ trabeazione(B,ZAV-ZF,YA-.0036,0,0); });
  B.dentro(XA0,0,ZF,-PI/2,function(B){ trabeazione(B,ZAV-ZF,YA-.0036,0,0); });
  B.dentro(XA0-.0675,0,ZAV,0,function(B){ attico(B,XA1-XA0+.135,YT,YR,pf,.0675); });      // l'attico dell'avancorpo
  B.scatola(T,YR-YT,ZAV-ZF,XA1+.0675-T/2,YT,cz,MA).scatola(T,YR-YT,ZAV-ZF,XA0-.0675+T/2,YT,cz,MA);
  /* il piano della terrazza: solaio sul portico e sulle botteghe, lastre di cocciopesto (schema) */
  prisma(B,pianta(ZT,ZF-T,XA0),YA-.04,YT-.02,MA);                                                                                          // soffitto del portico e solaio
  prisma(B,[[XA0,ZAV-T],[XA1+.0675-T,ZAV-T],[XA1+.0675-T,ZF-T],[XA0,ZF-T]],YA-.04,YT-.02,MA);
  var lt0=B.lt; B.lt=.3; prisma(B,pianta(ZA+.01,ZF-T-.01,XA0-.01),YT-.02,YT,COCCIO); prisma(B,[[XA0,ZAV-T-.01],[XA1+.0675-T-.01,ZAV-T-.01],[XA1+.0675-T-.01,ZF-T],[XA0,ZF-T]],YT-.02,YT,COCCIO); B.lt=lt0;
}
function trabeazione2(B,xs,xe,z,y,bay,x0){ var L=xe-xs; B.dentro(xs,y,z,0,function(B){ trabeazione(B,L,0,bay,x0-xs); }); }

/* la sala: muri alti fino alla gronda (21,3 m), tetto a due falde di legno e tegole, due file di finestre basse sopra la terrazza; niente interni (1.0): si vede dalle porte e dai crolli */
function emiliaSala(B){ var tel=RM.piccolo, i, lt0=B.lt;
  prisma(B,SALA,0,GR,TR);
  B.aperture(EE,-1.35,WN,-1.35,14,.2,.55);                                                                                                  // porte verso il Foro di Nerva (schema)
  B.sv=.02; B.mostra={s:.03,c:MA,q:MA};
  B.aperture(EE-.3,-1.35,WN+.35,-1.35,22,YR+.04,.3,.18,true); B.aperture(-4.8,1.35,EE-.3,1.35,22,YR+.04,.3,.18,true);      // le finestre doppie basse sopra la terrazza
  B.mostra=null; B.sv=0;
  /* il tetto segue il muro obliquo verso la Curia (prima finiva dritto e lasciava scoperto un triangolo di muro) */
  var D=1.47, X1=EE+.1, xo=function(z){ return (WN-4.97)/2+z*(-4.97-WN)/2.7; };
  B.quad([xo(D),GR,D],[X1,GR,D],[X1,CR,0],[xo(0),CR,0],COPPI).quad([X1,GR,-D],[xo(-D),GR,-D],[xo(0),CR,0],[X1,CR,0],COPPI);
  B.tri([X1,GR,D],[X1,GR,-D],[X1,CR,0],TR).tri([xo(-D),GR,-D],[xo(D),GR,D],[xo(0),CR,0],TR);
  B.scatola(EE+.1-WN,.03,.05,(EE+.1+WN)/2,GR-.03,-1.35-.02,MA).scatola(EE+.1+4.97,.03,.05,(EE+.1-4.97)/2,GR-.03,1.35+.02,MA);                    // le gronde
}
/* la testata dorica sul lato verso la Curia, sull'obliquo di xw(): tre porte con stipiti decorati, coppie di colonne doriche su piedistalli, trabeazione a triglifi (disegni di Sangallo e dell'Escurialensis) */
function emiliaTestata(B){ var A=[xw(ZA),ZA], C=[xw(ZF),ZF], dx=C[0]-A[0], dz=C[1]-A[1], L=Math.hypot(dx,dz), ry=Math.atan2(-dz,dx), tel=RM.piccolo, i, k;
  B.dentro(A[0],0,A[1],ry,function(B){
    B.scatola(L,YT,.08,L/2,0,.03,MA2);                                                                                                    // il paramento di marmo
    B.sv=.028; B.mostra={s:.03,c:MA,q:MA}; B.aperture(0,.05,L,.05,3,Y0,.42,.22,true); B.mostra=null; B.sv=0;
    var pos=[0,.33,.67,1]; if(!tel) pos.forEach(function(t){ [-.06,.06].forEach(function(d){ if((t===0&&d<0)||(t===1&&d>0)) return; var px=t*L+d, pxc=Math.max(.045,Math.min(L-.045,px));
        B.scatola(.1,.1,.1,pxc,Y0,.07,MA);                                                                                              // il piedistallo
        mezza(B,pxc,.07,Y0+.1,YA-Y0-.12,.044,0,1); scanal(B,pxc,.07,Y0+.1,YA-Y0-.12,.044,0,1); baseCapitello(B,pxc,.07,Y0+.1,YA-.014,.044,0,1); }); });
    B.dentro(-.0675,YA,.112,0,function(B){ trabeazione(B,L+.135,0,L/3,.0675); });
    B.dentro(-.0675,0,.085,0,function(B){ attico(B,L+.135,YT,YR,L/3,.0675); });
    B.scatola(L+.1,YT-YA-.009,.03,L/2,YA-.002,.05,MA2);                                                                                        // il fondo dietro fregio e attico: l'ordine e l'attico non restano staccati dal muro
  }); }
function emilia(B){
  emiliaSala(B);
  var lt0=B.lt;
  prisma(B,pianta(ZA,ZT),0,YT-.02,TU);                                                                                                    // le botteghe (7,75 x 5,45 m, il corridoio retrostante: SCHEMA, il fascicolo non dà le porte)
  B.sv=.025; B.mostra={s:.035,c:MA,q:MA}; B.aperture(xw(ZT)+.3,ZT,XA0-.1,ZT,12,Y0,.5,.24,true); B.mostra=null; B.sv=0;
  emiliaFacciata(B); emiliaTestata(B);
  /* il tetto a una falda di raccordo fra la terrazza e la sala non c'è: la terrazza è piana (dossier) */
}

/* ===================================================== LE ROVINE ===================================================== */
/* Che cosa resta in piedi lo dicono le fonti (schede); COME è rotto è schema nostro. Ogni rovina ha il suo seme (RM.casuale): il filo dei numeri della città non si tocca. */
var NUC=RM.col(0x8c7f6e), NUC2=RM.col(0x776a5a), MT2=MT.clone().multiplyScalar(.86), MT3=MT.clone().multiplyScalar(1.1), TR2=TR.clone().multiplyScalar(.9), TUF3=RM.col(0xb4a077), TUFR=RM.col(0xb3a68f), TRB=RM.col(0xd8ceb8), MR1=RM.col(0xdcd9d2), MR2=RM.col(0xc9c6be);      // TRB: il travertino dei monconi rotti (si veda blocchi)
function nucleo(B,fn){ var l=B.lt; B.lt=.4795; fn(); B.lt=l; }      // .48: muratura senza conci (la malta e le scaglie, non blocchi squadrati)
/* il profilo di una cresta: fra h0 e h1, tratti di lunghezza diversa (15-80 cm... fino a 6 m) ciascuno alla sua quota, un poco in pendenza, e qualche breccia bassa: mai denti uguali né punte regolari */
function cresta(r,L,h0,h1){ var T=[], x=-.1, prec=r(), i;
  while(x<L+.1){ var l=.07+.6*r()*r(), v=Math.max(0,Math.min(1,prec+(r()-.5)*.5)), pend=(r()-.5)*.3; if(r()<.06) v=-.25-.3*r(); T.push([x,x+l,v,pend]); x+=l; prec=Math.max(0,Math.min(1,v)); }
  return function(s){ for(i=0;i<T.length-1&&s>=T[i][1];i++); var t=T[i], k=t[2]+t[3]*((s-t[0])/(t[1]-t[0])-.5), h=h0+(h1-h0)*Math.min(1.08,k); return Math.max(h0*.35,h); }; }
/* un muro continuo con la cresta rotta: tratti di 30-70 cm, gradini piccoli e disuguali, le due facce rotte ognuna a modo suo, in cima il nucleo (mai un taglio liscio) */
function muro0(B,x0,z0,x1,z1,th,y0,hf,col,r){ var dx=x1-x0, dz=z1-z0, L=Math.hypot(dx,dz); if(L<.02) return; var ux=dx/L, uz=dz/L, nx=-uz*th/2, nz=ux*th/2;
  var s=0, pf=null, pm=0, pb=0, k=0;
  function P3(a,y,t){ return [x0+ux*a+nx*t, y, z0+uz*a+nz*t]; }
  function q(v){ return Math.round(v/.047)*.047; }      // a gradoni di qualche filare
  while(s<L-.001){ var e=Math.min(L,s+.035+.26*r()*r()*r()+.05*r()); if(L-e<.04) e=L;
    var hm=hf((s+e)/2), tz=r(); hm+=tz<.06?-.03-.06*r():tz>.95?.03+.05*r():(r()-.5)*.025; var fa=y0+Math.max(.047,q(hm+(r()-.5)*.03)), fb=fa, ba=r()<.7?fa:Math.max(y0+.047,fa+(r()<.5?-.047:.047)), bb=ba;
    var ma=Math.max(fa,ba)+.006*r(), mb=ma;
    B.quad(P3(s,y0,1),P3(e,y0,1),P3(e,fb,1),P3(s,fa,1),col); B.quad(P3(e,y0,-1),P3(s,y0,-1),P3(s,ba,-1),P3(e,bb,-1),col);
    nucleo(B,function(){ var c=(k%3)?NUC:NUC2; quadSu(B,P3(s,fa,1),P3(e,fb,1),P3(e,mb,0),P3(s,ma,0),c); quadSu(B,P3(s,ma,0),P3(e,mb,0),P3(e,bb,-1),P3(s,ba,-1),c);
      if(pf===null) B.quad(P3(s,y0,1),P3(s,fa,1),P3(s,ma,0),P3(s,ba,-1),NUC2).tri(P3(s,y0,1),P3(s,ba,-1),P3(s,y0,-1),NUC2);
      else { B.quad(P3(s,pf,1),P3(s,pm,0),P3(s,ma,0),P3(s,fa,1),NUC2); B.quad(P3(s,pm,0),P3(s,pb,-1),P3(s,ba,-1),P3(s,ma,0),NUC2); } });
    if(r()<.22) B.scatola(.022+.03*r(),.016+.018*r(),th*(.4+.4*r()),x0+ux*(s+e)/2,Math.min(fb,bb)-.008,z0+uz*(s+e)/2,col,Math.atan2(-uz,ux)+(r()-.5)*.6);      // un mattone o un concio rimasto in bilico
    pf=fb; pm=mb; pb=bb; s=e; k++; }
  nucleo(B,function(){ B.quad(P3(L,y0,1),P3(L,y0,-1),P3(L,pb,-1),P3(L,pm,0),NUC2).tri(P3(L,y0,1),P3(L,pm,0),P3(L,pf,1),NUC2); }); }
/* il moncone di un pilastro di mattoni: il fusto, e in cima una griglia fine (5 x 5, sul telefono 3 x 3) di quote a salti di uno o tre filari, più alta da un lato, col nucleo di malta scuro e incassato al centro
   e qualche mattone che sporge. Di travertino (TR, TR2, TRB) se ne occupa blocchi. Schema */
function moncone0(B,x,z,y0,w,d,h,col,r){ if(col===TR||col===TR2||col===TRB) return blocchi0(B,x,z,y0,w,d,h,col,r);
  var N=(RM.piccolo||RM.telDef)?3:5, A=Math.min(.055,h*.4), dir=r()*6.28, X=[], Z=[], Y=[], i, k;
  for(i=0;i<=N;i++){ X.push(x-w/2+w*(i+(i>0&&i<N?(r()-.5)*.4:0))/N); Z.push(z-d/2+d*(i+(i>0&&i<N?(r()-.5)*.4:0))/N); }
  var dentro=function(i,k){ return i>0&&k>0&&i<N-1&&k<N-1; };
  for(k=0;k<N;k++){ Y.push([]); for(i=0;i<N;i++){ var v=y0+h+A*((i/(N-1)-.5)*Math.cos(dir)+(k/(N-1)-.5)*Math.sin(dir))+.0072*(Math.floor(r()*4)-2); if(dentro(i,k)) v-=.016; Y[k].push(Math.max(y0+.016,v)); } }
  var yb=1e9; for(k=0;k<N;k++) for(i=0;i<N;i++) yb=Math.min(yb,Y[k][i]); yb-=.006; yb=Math.max(y0+.008,yb);
  var x0=X[0], x1=X[N], z0=Z[0], z1=Z[N];
  B.quad([x0,y0,z0],[x1,y0,z0],[x1,yb,z0],[x0,yb,z0],col).quad([x1,y0,z0],[x1,y0,z1],[x1,yb,z1],[x1,yb,z0],col).quad([x1,y0,z1],[x0,y0,z1],[x0,yb,z1],[x1,yb,z1],col).quad([x0,y0,z1],[x0,y0,z0],[x0,yb,z0],[x0,yb,z1],col);
  function faccia(ax,az,bx,bz,lo,hi,c){ if(hi-lo<.001) return; B.quad([ax,lo,az],[bx,lo,bz],[bx,hi,bz],[ax,hi,az],c); }
  for(k=0;k<N;k++) for(i=0;i<N;i++){ var t=Y[k][i], nuc=dentro(i,k), c=nuc?((i+k)%2?NUC2:NUC):col;
    (function(){ var l=B.lt; B.lt=.4795; quadSu(B,[X[i],t,Z[k]],[X[i+1],t,Z[k]],[X[i+1],t,Z[k+1]],[X[i],t,Z[k+1]],c); B.lt=l; })();
    if(i===0) faccia(x0,Z[k],x0,Z[k+1],yb,t,col); if(i===N-1) faccia(x1,Z[k],x1,Z[k+1],yb,t,col);
    if(k===0) faccia(X[i],z0,X[i+1],z0,yb,t,col); if(k===N-1) faccia(X[i],z1,X[i+1],z1,yb,t,col);
    if(i<N-1){ var u=Y[k][i+1]; faccia(X[i+1],Z[k],X[i+1],Z[k+1],Math.min(t,u),Math.max(t,u),(t>u&&!nuc)?col:MT2); }
    if(k<N-1){ var m=Y[k+1][i]; faccia(X[i],Z[k+1],X[i+1],Z[k+1],Math.min(t,m),Math.max(t,m),(t>m&&!nuc)?col:MT2); } }
  for(i=0;i<2;i++){ var bi=Math.floor(r()*N), lato=Math.floor(r()*4), ci=lato<2?bi:(lato===2?0:N-1), ck=lato<2?(lato===0?0:N-1):bi;
    B.scatola(.03,.0085,.017,(X[ci]+X[ci+1])/2+(lato===2?-.011:lato===3?.011:0),Y[ck][ci]-.0042,(Z[ck]+Z[ck+1])/2+(lato===0?-.011:lato===1?.011:0),i?MT3:MT2,(lato<2?1.57:0)+(r()-.5)*.5); } }
/* un blocco squadrato con gli spigoli di sopra smussati di pochi centimetri; chip: l'angolo (0-3) dove manca una scaglia, o -1 */
function blocco(B,x0,x1,z0,z1,y0,y1,col,chip){ var P0=[[x0,z0],[x1,z0],[x1,z1],[x0,z1]], S=[], T=[], k, m, i, j;
  for(k=0;k<4;k++){ S.push([P0[k][0],y1-.005,P0[k][1]]); T.push([P0[k][0]+((k===1||k===2)?-1:1)*.005,y1,P0[k][1]+(k<2?1:-1)*.005]); }
  for(k=0;k<4;k++){ j=(k+1)%4; if(k===chip||j===chip) continue; B.quad([P0[k][0],y0,P0[k][1]],[P0[j][0],y0,P0[j][1]],S[j],S[k],col).quad(S[k],S[j],T[j],T[k],col); }
  if(!(chip>=0)){ quadSu(B,T[0],T[1],T[2],T[3],col); return; }
  /* 26 dicembre 2026: la scaglia manca solo nel suo angolo (30-40 cm). Prima tutto lo spigolo scendeva di sbieco fin sotto il blocco di sopra, che restava sospeso */
  k=chip; i=(k+3)%4; j=(k+1)%4; m=(k+2)%4; var e=Math.min(.036,.45*Math.min(x1-x0,z1-z0));
  function su(q,n,L){ var dx=q[0]-S[k][0], dz=q[2]-S[k][2], l=Math.hypot(dx,dz)||1; return [S[k][0]+dx/l*e,S[k][1],S[k][2]+dz/l*e]; }
  var A=su(S[i]), Q=su(S[j]), ix=T[k][0]-S[k][0], iz=T[k][2]-S[k][2], C=[S[k][0]+ix*.6,y1-.026,S[k][2]+iz*.6], Bi=[P0[i][0],y0,P0[i][1]], Bk=[P0[k][0],y0,P0[k][1]], Bj=[P0[j][0],y0,P0[j][1]];
  function dentro(p,alongI){ return [p[0]+(Math.abs(p[0]-P0[k][0])<1e-6?ix:0),y1,p[2]+(Math.abs(p[2]-P0[k][1])<1e-6?iz:0)]; }
  var Ta=dentro(A), Tq=dentro(Q);
  B.tri(Bi,Bk,C,col).tri(Bi,C,A,col).tri(Bi,A,S[i],col); B.tri(Bk,Bj,S[j],col).tri(Bk,S[j],Q,col).tri(Bk,Q,C,col);
  B.quad(S[i],A,Ta,T[i],col).quad(Q,S[j],T[j],Tq,col);
  B.tri(C,Q,Tq,col).tri(C,Tq,Ta,col).tri(C,Ta,A,col);
  quadSu(B,T[i],Ta,Tq,T[j],col); quadSu(B,T[i],T[j],T[m],T[m],col); }
/* il moncone di un pilastro di travertino: un fusto solo coi giunti dei conci disegnati; si è perso a blocchi interi lungo i giunti (i filari del disegno sono ogni 60 cm da quota zero), quindi la cima scende a gradino:
   resta metà o un quarto della sezione per uno o due filari. Mai tagli in diagonale. Schema */
function blocchi0(B,x,z,y0,w,d,h,col,r){ if(col===TR||col===TR2) col=TRB; var F=.06, Y1=Math.floor((y0+h)/F)*F; if(Y1<y0+.035) Y1=y0+h;
  var x0=x-w/2, x1=x+w/2, z0=z-d/2, z1=z+d/2;
  var c0=Math.floor(r()*4), asse=r()<.5, verso=r()<.5, m=r()<.55?.5:.3, n=r()<.3?2:1, sopra=r()<.82;
  if(sopra) c0=asse?(verso?1+c0%2:(c0%2)*3):(verso?2+c0%2:c0%2);      // la scaglia manca dalla parte che non regge niente
  blocco(B,x0,x1,z0,z1,y0,Y1,col,c0);
  if(sopra){ var a0=verso?x0:x1-w*m, b0=verso?z0:z1-d*m;
    if(asse) blocco(B,a0,a0+w*m,z0,z1,Y1,Y1+F*n,col,r()<.6?2+Math.floor(r()*2):-1); else blocco(B,x0,x1,b0,b0+d*m,Y1,Y1+F*n,col,r()<.6?1+Math.floor(r()*2):-1);
    if(n===1&&m===.5&&r()<.45){ if(asse) blocco(B,a0,a0+w*m,z0,z0+d*.5,Y1+F,Y1+2*F,col,Math.floor(r()*4)); else blocco(B,x0,x0+w*.5,b0,b0+d*m,Y1+F,Y1+2*F,col,Math.floor(r()*4)); } } }
/* sul pilastro rotto della fronte resta il segno dell'ordine dorico, come nelle campate intere: lo zoccolo, la mezza colonna spezzata a un rocchio (mai più alta del pilastro) e, dove il pilastro ci arriva, la fascia d'imposta. Quanto ne resta è schema */
function ordineRotto(B,x,z,h,r){ B.scatola(.178,.028,.168,x,G0,z,MR2); var H=Math.min(h-.012,Math.max(.05,Math.floor(h/.06)*.06-.06*Math.floor(2.4*r()))), R=.046, tel=!!(RM.piccolo||RM.telDef), n=tel?6:12, cz=z-.066, rt=R*(1-.16*H/.786), i, c2=MR1.clone().multiplyScalar(.94);
  if(H>.06&&r()<.86){ var l0=B.lt; B.lt=.4795; B.geo(new THREE.CylinderGeometry(rt,R,H-.028,n,1,true,Math.PI/2,Math.PI).translate(x,G0+.028+(H-.028)/2,cz),MR1); B.lt=l0;
    for(i=0;i<n;i++){ var a=Math.PI*(1+i/n), b=Math.PI*(1+(i+1)/n), y=G0+H; quadSu(B,[x,y+.004,cz],[x+rt*Math.cos(a),y,cz+rt*Math.sin(a)],[x+rt*Math.cos(b),y,cz+rt*Math.sin(b)],[x,y+.004,cz],c2); }
    scanal(B,x,cz,G0+.028,H-.028,R,0,-1,H/.786); }
  if(h>.53) B.scatola(.168,.02,.158,x,G0+.47,z,MR2); }
/* un arco di mattoni fra due pilastri (centri xa, xb, larghi w), lungo x alla quota z: intradosso, ghiera in vista, sopra il muro rotto fin dove dice su(x); da u0 a u1 della luce (0-1): un attacco d'arco o l'arco intero */
function arcata0(B,xa,xb,z,yi,w,d,u0,u1,su,col,r){ var x0=xa+w/2, x1=xb-w/2, c=(x0+x1)/2, R=(x1-x0)/2, N=14, i, prec=null;
  var yin=function(x){ var t=(x-c)/R; return yi+R*.92*Math.sqrt(Math.max(0,1-t*t)); };
  function P4(x,y,s){ return [x,y,z+s*d/2]; }
  /* 26 dicembre 2026, l'utente: «Come si tiene in piedi questa rovina?». Un arco rotto non regge il muro che aveva sopra: ne resta un moncone corto (al più 39 gradi dall'imposta, circa 60 cm di sbalzo), che finisce con lo spessore della sola ghiera, e la muratura sopra non è più alta di quella del pilastro. Quanto ne resti è schema */
  var mozzo=u0>0||u1<1, lato=u0>0?1:0; if(mozzo){ if(lato) u0=Math.max(u0,.858); else u1=Math.min(u1,.142); }
  if(mozzo){ var cimaM=yi+R*.92*Math.sin(Math.PI*2/N)+.05, r9=RM.casuale(Math.round(Math.abs(xa*97+z*53))+3), xp=lato?xb:xa; su=function(x){ var q=lato?(x1-x)/(R*.1):(x-x0)/(R*.1); return cimaM-.022*Math.min(1,Math.max(0,q)); };
    moncone(B,xp,z,yi-.012,w*.97,d*.985,cimaM-yi-.004+.05*r9(),col,r9); }      // la spalla sopra il pilastro sale almeno quanto l'attacco: è lei che lo tiene
  var i0=Math.round(u0*N), i1=Math.round(u1*N); if(i1<=i0) return;
  for(i=i0;i<i1;i++){ var a=c-R*Math.cos(Math.PI*i/N), b=c-R*Math.cos(Math.PI*(i+1)/N), ya=yin(a), yb=yin(b);
    var sp=mozzo?.05:.055, ta=prec!==null?prec:Math.max(ya+sp,su(a)+(r()-.5)*.05), tb=Math.max(yb+sp,su(b)+(r()-.5)*.08); if(r()<.4) tb=Math.max(yb+sp,ta);
    B.quad(P4(a,ya,1),P4(b,yb,1),P4(b,tb,1),P4(a,ta,1),col).quad(P4(b,yb,-1),P4(a,ya,-1),P4(a,ta,-1),P4(b,tb,-1),col);
    B.quad(P4(a,ya,1),P4(a,ya,-1),P4(b,yb,-1),P4(b,yb,1),col);      // l'intradosso
    [1,-1].forEach(function(s){ var h=.052, e=s*(d/2+.006);      // la ghiera di mattoni, un dito avanti
      var na=(a-c)/R, nb=(b-c)/R, qa=[a+na*h*.9,ya+h*Math.sqrt(Math.max(0,1-na*na*.8)),z+e], qb=[b+nb*h*.9,yb+h*Math.sqrt(Math.max(0,1-nb*nb*.8)),z+e];
      B.quad([a,ya,z+e],[b,yb,z+e],qb,qa,(i%2)?MT3:MT2); });
    nucleo(B,function(){ quadSu(B,P4(a,ta,1),P4(b,tb,1),P4(b,tb,-1),P4(a,ta,-1),(i%2)?NUC:NUC2); });
    if(i===i0) nucleo(B,function(){ B.quad(P4(a,ya,1),P4(a,ta,1),P4(a,ta,-1),P4(a,ya,-1),NUC2); });
    if(i===i1-1) nucleo(B,function(){ B.quad(P4(b,yb,1),P4(b,tb,1),P4(b,tb,-1),P4(b,yb,-1),NUC2); });
    prec=tb; } }
/* 26 dicembre 2026, notte: i pezzi rotti passano al modulo comune js/rovine.js (cortina a chiazze, calcestruzzo, spigoli mangiati). Le funzioni di prima (nome0) girano a vuoto su un costruttore finto,
   solo per consumare gli stessi numeri a caso: così mucchi, erba e pezzi caduti restano dov'erano. */
var MUTO={lt:0, sv:0}; ['quad','tri','scatola','geo','cilindro','falde','aperture','fine','finissimo','medioFine','lontano'].forEach(function(k){ MUTO[k]=function(){ return MUTO; }; });
function RV(){ return RM.rovine; }
function semeDi(a,b,h){ return 1+Math.floor(Math.abs(Math.sin(a*37.1+b*91.7+h*13.3))*900); }
/* 27 dicembre 2026: i muri di tufo (hf.tufo) si rompono per blocchi (js/rovine.js, tufo) e hanno ai piedi, dai tratti più bassi, i conci caduti; hf.lati: da che parte cadono. muro0 gira lo stesso (stessi numeri a caso) */
function crolliTufo(B,x0,z0,x1,z1,th,y0,alt,s,col,lati,quanti){ var dx=x1-x0, dz=z1-z0, L=Math.hypot(dx,dz); if(L<.3) return; var N=RV().profiloTufo(L,alt,s), hm=0, C=[], presi=[], i, u;
  for(u=.14;u<L-.14;u+=.04){ var n=N(u); hm=Math.max(hm,n); C.push([n,RV().h2(C.length,s+71),u]); } C.sort(function(a,b){ return a[0]-b[0]||a[1]-b[1]; });
  for(i=0;i<C.length&&presi.length<quanti;i++){ var q=C[i]; if(hm-q[0]<2) break; if(presi.some(function(p){ return Math.abs(p-q[2])<.55; })) continue; presi.push(q[2]);
    RV().caduti(B,x0+dx/L*q[2],z0+dz/L*q[2],y0,dx/L,dz/L,th,lati||(RV().h2(presi.length,s+72)<.5?-1:1),Math.min(1,(hm-q[0])/8),s+presi.length*13,col,TERRA); } }
function muro(B,x0,z0,x1,z1,th,y0,hf,col,r){ muro0(MUTO,x0,z0,x1,z1,th,y0,hf,col,r);
  if(hf.tufo){ var s=semeDi(x0,z0,x1), alt=hf.vero||hf, cc=col===TU?TUFR:col; if(hf.tono) cc=cc.clone().multiplyScalar(hf.tono); RV().corpo(B,[x0,z0],[x1,z1],hf.spesso||th,y0,alt,{seme:s, col:cc, tufo:true, calmo:hf.calmo, guasti:true, pieno:!!hf.calmo}); crolliTufo(B,x0,z0,x1,z1,th,y0,alt,s,cc,hf.lati,hf.quanti||1); return; }
  RV().corpo(B,[x0,z0],[x1,z1],th,y0,hf.vero||hf,{seme:semeDi(x0,z0,x1), liscio:(hf.vero||hf).liscio, col:col===TU?TUFR:col, pietra:col===TU, passo:col===TU?.075:.042, perdita:.36}); }
/* la testa di un pilastro spezzato (27 dicembre 2026; i giudici: «scatole in fila»): rottura inclinata verso un lato e irregolare, uno spigolo mancante, la cortina (o il marmo) che finisce a denti; nei pilastri di mattoni il nucleo resta ritto dentro,
   con qualche chiazza di cortina staccata. Ai piedi di quelli bassi il loro crollo. La forma di ogni rottura è schema (bordi irregolari, mai a gradini: vedute Sadeler, rovine-vere.md) */
function spezzone(B,x,z,y0,w,d,h,col,s,pietra){ var H=RV().h2, P0=[[-1,-1],[0,-1],[1,-1],[1,0],[1,1],[0,1],[-1,1],[-1,0]], an=6.28*H(s,81), A=Math.min(.11,h*.5), cm=2*Math.floor(4*H(s,82)), giu=Math.min(h*.45,.05+.09*H(s,83)), L=[], T=[], Q=[], i, j, l0=B.lt, tl=!!(RM.piccolo||RM.telDef);
  for(i=0;i<8;i++){ var p=P0[i], top=h+A*.5*(Math.cos(an)*p[0]+Math.sin(an)*p[1])+(H(s+i,84)-.5)*.045, m=i===cm, inx=m?.036:.004+.008*H(s+i,85); if(m) top-=giu; top=Math.max(.02,top);
    var px=x+p[0]*w/2, pz=z+p[1]*d/2, ti=[x+p[0]*(w/2-Math.min(inx,w*.3)), y0+top, z+p[1]*(d/2-Math.min(inx,d*.3))]; L.push([px,y0+Math.max(.012,top-(m?.07:.025+.03*H(s+i,86))),pz]); T.push(ti);
    Q.push([x+p[0]*w*(.22+.1*H(s+i,87)), y0+Math.max(.02,h+A*.35*(Math.cos(an)*p[0]+Math.sin(an)*p[1])+(pietra?-.006:.008)+(pietra?.02:.055)*H(s+i,88)), z+p[1]*d*(.22+.1*H(s+i,89))]); }
  function tri(a,b,c,dx,dy,dz,cl){ var ux=b[0]-a[0], uy=b[1]-a[1], uz=b[2]-a[2], vx=c[0]-a[0], vy=c[1]-a[1], vz=c[2]-a[2]; if((uy*vz-uz*vy)*dx+(uz*vx-ux*vz)*dy+(ux*vy-uy*vx)*dz>=0) B.tri(a,b,c,cl); else B.tri(a,c,b,cl); }
  for(i=0;i<8;i++){ j=(i+1)%8; var a=P0[i], b=P0[j], ox=(a[0]+b[0])/2, oz=(a[1]+b[1])/2, gi=[L[i][0],y0,L[i][2]], gj=[L[j][0],y0,L[j][2]];
    tri(gi,gj,L[j],ox,0,oz,col); tri(gi,L[j],L[i],ox,0,oz,col); tri(L[i],L[j],T[j],ox,.3,oz,col); tri(L[i],T[j],T[i],ox,.3,oz,col); }
  if(!pietra) B.lt=RV().TIPO; var N=RV().NUCLEO, C=[x+(H(s,90)-.5)*w*.3, y0+h+(pietra?0:.02+.045*H(s,91)), z+(H(s,92)-.5)*d*.3];
  for(i=0;i<8;i++){ j=(i+1)%8; var cl=pietra?col:N[(i+s)%4], a2=P0[i], b2=P0[j], ex=(a2[0]+b2[0])/2, ez=(a2[1]+b2[1])/2; tri(T[i],T[j],Q[j],ex*.3,1,ez*.3,cl); tri(T[i],Q[j],Q[i],ex*.3,1,ez*.3,cl); tri(Q[i],Q[j],C,0,1,0,pietra?col:N[(i+s+1)%4]); }
  if(!pietra&&h>.12){ for(i=0;i<(tl?1:3);i++){ var f=Math.floor(4*H(s+i,93)), nx=[0,1,0,-1][f], nz=[-1,0,1,0][f], lw=(nx?d:w), u=(H(s+i,94)-.5)*lw*.45, yc=y0+h*(.35+.45*H(s+i,95)), rw=lw*(.14+.16*H(s+i,96)), rh=.02+.04*H(s+i,97), V=[], k;
      for(k=0;k<6;k++){ var t=k/6*6.2832, rr=.6+.5*H(s+i*7+k,98), q=u+Math.cos(t)*rw*rr, yy=Math.max(y0+.006,yc+Math.sin(t)*rh*rr); V.push([x+(nx?nx*(w/2+.0046):Math.max(-w/2,Math.min(w/2,q))), Math.min(y0+Math.max(.02,h-giu-.06),yy), z+(nz?nz*(d/2+.0046):Math.max(-d/2,Math.min(d/2,q)))]); }
      var cv=[x+(nx?nx*(w/2+.0046):u), Math.min(y0+Math.max(.02,h-giu-.06),yc), z+(nz?nz*(d/2+.0046):u)]; for(k=0;k<6;k++) tri(cv,V[k],V[(k+1)%6],nx,0,nz,N[(k+i)%4]); } }
  B.lt=l0; }
/* il crollo ai piedi di un pilastro basso: pezzi grandi sotto, uno appoggiato sopra, schegge e terra. lato: -1 o 1 lungo z (0: a caso); tanto più grosso quanto più il pilastro è calato */
function crolloPilastro(B,x,z,y0,d,manca,col,s,pietra,lato){ if(manca<.2) return; var H=RV().h2, v=lato||(H(s,101)<.5?-1:1), q=Math.min(1,manca/.6);
  if(pietra){ RV().caduti(B,x+(H(s,102)-.5)*.05,z,y0,1,0,d,v,q,s,col,TERRA); return; }
  var xx=x+(H(s,102)-.5)*.09, zz=z+v*(d/2+.055); RV().masso(B,xx,y0,zz,.11+.03*q,.055+.02*q,.085,H(s,103)*6,s,col);
  RV().masso(B,xx+(H(s,104)<.5?-.085:.085),y0-.006,zz+v*.03,.075,.045,.06,H(s,105)*6,s+3,col); if(q>.45) RV().masso(B,xx+.015,y0+.042,zz-v*.012,.065,.042,.052,H(s,106)*6,s+5,col);
  RV().caduti(B,x-(H(s,102)-.5)*.1,z,y0,1,0,d,v,0,s+9,col,TERRA); }
function moncone(B,x,z,y0,w,d,h,col,r,intero){ if(col===TR||col===TR2||col===TRB) return blocchi(B,x,z,y0,w,d,h,col,r,intero); moncone0(MUTO,x,z,y0,w,d,h,col,r);
  if(!intero){ spezzone(B,x,z,y0,w,d,h,col,semeDi(x,z,h),false); return; }
  var s=semeDi(x,z,h), q=RV().h2(s,1), v=(q<.5?-1:1)*Math.min(.032,h*.11), hh=h; RV().corpo(B,[x-w/2,z],[x+w/2,z],d,y0,function(u){ return hh+v*(u/w-.5); },{seme:s, col:col, passo:.027, liscio:true, perdita:.10+.10*RV().h2(s,2)}); }
function blocchi(B,x,z,y0,w,d,h,col,r,intero){ blocchi0(MUTO,x,z,y0,w,d,h,col,r); if(col===TR||col===TR2) col=TRB; if(!intero){ spezzone(B,x,z,y0,w,d,Math.max(.05,h),col,semeDi(x,z,h),true); return; } var s=semeDi(x,z,h), q=RV().h2(s,1), hh=Math.max(.05,h), giu=RV().h2(s,2)<.55?.06:.12;
  RV().corpo(B,[x-w/2,z],[x+w/2,z],d,y0,function(u){ return hh-((q<.5?u<w*.42:u>w*.58)?giu:0); },{seme:s, col:col, pietra:true, passo:.036}); }
var MT4=MT.clone().multiplyScalar(.74), MALTA_G=RM.col(0xb89c78);
function arcata(B,xa,xb,z,yi,w,d,u0,u1,su,col,r){ arcata0(MUTO,xa,xb,z,yi,w,d,u0,u1,su,col,r);
  var x0=xa+w/2, x1=xb-w/2, c=(x0+x1)/2, R=(x1-x0)/2, tl=!!(RM.piccolo||RM.telDef), N=tl?10:22, i, s=semeDi(xa,z,xb), mozzo=u0>0||u1<1, lato=u0>0?1:0; if(mozzo){ if(lato) u0=Math.max(u0,.80); else u1=Math.min(u1,.20); }
  if(B.archiPieni){ arcoPieno(B,c,R,z,yi,d,mozzo?(lato?-1:1):0,su,col,s,tl); return; }
  function yin(x){ var t=(x-c)/R; return yi+R*.92*Math.sqrt(Math.max(0,1-t*t)); }
  if(mozzo){ var xp=lato?xb:xa, cm=yin(c-R*Math.cos(Math.PI*(lato?u0:u1)))+.05, s0=su; su=function(x){ var q=Math.abs(x-(lato?x1:x0))/(R*.4); return cm-.03*q+.02*RV().onda(x*30,1,s); };      // un attacco d'arco: corto, più sottile verso la punta (com'era: al più 36 gradi dall'imposta)
    if(!B.senzaSpalla) moncone(B,xp,z,yi-.012,w*.97,d*.985,cm-yi+.03+.05*RV().h2(s,4),col,RM.casuale(s),true); }      // 27 dicembre 2026: B.senzaSpalla dove sul pilastro c'è già il muro (rinfianco): due corpi quasi alla stessa faccia si attraversavano a schegge
  var U=[], a0=c-R*Math.cos(Math.PI*u0), a1=c-R*Math.cos(Math.PI*u1), n=Math.max(3,Math.round(N*(u1-u0))); for(i=0;i<=n;i++) U.push(c-R*Math.cos(Math.PI*(u0+(u1-u0)*i/n))-a0);
  RV().corpo(B,[a0,z],[a1,z],d,0,function(u){ return Math.max(yin(a0+u)+.045,su(a0+u)); },{seme:s, col:col, U:U, perdita:.34, sotto:function(u){ return yin(a0+u); }, chiusi:[u0>0,u1<1]});
  for(i=0;i<n;i++){ var a=a0+U[i], b=a0+U[i+1], ya=yin(a), yb=yin(b), e=d/2-.002; B.quad([a,ya,z+e],[a,ya,z-e],[b,yb,z-e],[b,yb,z+e],col); }      // l'intradosso
  /* la ghiera (27 dicembre 2026; i giudici: «lamine triangolari», «carta strappata»): un anello continuo di mattoni messi a raggio, lunghi quasi 60 cm, uno ogni 11 cm con la malta in mezzo, e lo spessore di sopra e di sotto. Prima erano
     foglietti staccati, voltati verso il muro, e lo shader ci disegnava sopra corsi orizzontali: il tipo .4865 non ne disegna */
  function ghiera(B){ var K=tl?14:64, G=tl?14:20, k, q, h=.056, l1=B.lt; B.lt=.4865;
    for(q=-1;q<=1;q+=2){ var ex=z+q*(d/2+.0045), mu=z+q*(d/2-.001), P=function(t,rr,zz){ return [c-(R+rr)*Math.cos(t), yi+(R*.92+rr)*Math.sin(t), zz]; }, lista=function(t0,t1,cl){ var ta=q>0?t0:t1, tb=q>0?t1:t0; B.quad(P(ta,0,ex),P(tb,0,ex),P(tb,h,ex),P(ta,h,ex),cl); };
      for(k=Math.round(u0*K);k<Math.round(u1*K);k++){ var h0=RV().h2(k*3+q,s), t0=Math.PI*k/K, t1=Math.PI*(k+1)/K, tm=tl?t1:t0+(t1-t0)*(.72+.1*h0); lista(t0,tm,h0<.4?MT:h0<.7?MT2:h0<.85?MT4:MT3); if(!tl) lista(tm,t1,MALTA_G); }
      if(tl) continue; var g0=Math.PI*Math.round(u0*K)/K, g1=Math.PI*Math.round(u1*K)/K, ng=Math.max(2,Math.round(G*(u1-u0)));
      for(k=0;k<ng;k++){ var a0=g0+(g1-g0)*k/ng, a1=g0+(g1-g0)*(k+1)/ng, ta=q>0?a0:a1, tb=q>0?a1:a0; B.quad(P(ta,h,ex),P(tb,h,ex),P(tb,h,mu),P(ta,h,mu),MT2); B.quad(P(tb,0,ex),P(ta,0,ex),P(ta,0,mu),P(tb,0,mu),MT2); } }
    B.lt=l1; }
  if(tl) ghiera(B); else B.medioFine(ghiera); }
/* 27 dicembre 2026, sera (i giudici: «un ventaglio di lame curve»; l'utente: «Fixa»): la ghiera non è più un anello posato davanti al muro ma il bordo del muro. Il muro sopra l'arco e quello sui pilastri cominciano dalla sua curva di fuori (curvaFuori) e la ghiera
   riempie il resto, quasi a filo. Di un arco caduto resta l'attacco: i primi mattoni a raggio che sporgono dal pilastro al più 40 cm, con la testa rotta a fette disuguali e il calcestruzzo in vista. Quanto ne resti è schema.
   capo: 0 arco intero; 1 l'attacco sta sul pilastro di sinistra, -1 su quello di destra */
var GHI=.056;
function curvaFuori(e,R){ var q=(R+e)/(R+GHI); return q>=1?0:(R*.92+GHI)*Math.sqrt(1-q*q); }      // quanto è alta sull'imposta la curva di fuori, a distanza e dal filo dell'arco verso il pilastro (negativa: verso il vuoto)
/* 28 dicembre 2026 (l'utente: «Migliora pilastro rotto Giulia»; i giudici: «lame», «lamiere piegate», «senza nucleo»): ciò che resta di un arco caduto non finisce più a filo ma a denti. La ghiera sporge intera, con tutto il suo spessore, e si
   rompe mattone per mattone: cinque fette nella profondità e tre nello spessore, ognuna lunga a modo suo, col letto di malta in vista; dietro la ghiera sporge il calcestruzzo del muro. Quanto ne resti (al più 75 cm nel vuoto) è schema */
var MALTA_R=RM.col(0xc6b596);
function attaccoRotto(B,c,R,z,yi,d,M,col,s,tl){ var V=RV(), H=V.h2, N=V.NUCLEO, tA=Math.acos(R/(R+GHI)), PA=tl?Math.PI/32:Math.PI/84, nf=tl?3:5, RR=[0,.019,.038,GHI], rC=GHI+.034, l0=B.lt, i, j, k, E=[], ZZ=[z-d/2-.0012];
  function P(t,rr,zz){ return [c-M*(R+rr)*Math.cos(t), yi+(R*.92+rr)*Math.sin(t), zz]; }
  function q4(a,b,e,g,nx,ny,nz,cl){ var ux=b[0]-a[0], uy=b[1]-a[1], uz=b[2]-a[2], vx=e[0]-a[0], vy=e[1]-a[1], vz=e[2]-a[2]; if((uy*vz-uz*vy)*nx+(uz*vx-ux*vz)*ny+(ux*vy-uy*vx)*nz>=0) B.quad(a,b,e,g,cl); else B.quad(a,g,e,b,cl); }
  for(j=1;j<nf;j++) ZZ.push(z-d/2+d*(j+(H(j,s+71)-.5)*.35)/nf); ZZ.push(z+d/2+.0012);
  var kA=Math.ceil(tA/PA), pende=H(s,72)<.5?-1:1, ce=Math.ceil(tl?1:3);      // la rottura pende da una parte
  for(j=0;j<nf;j++){ E.push([]); var b0=kA+(tl?1:2)+Math.round((tl?1.5:4)*(.5+.5*pende*(2*j/(nf-1)-1))); for(i=0;i<3;i++) E[j].push(b0+Math.round((H(j*3+i,s+73)-.4)*(tl?1.5:5))+(i===2?-ce+1:0)); for(i=0;i<3;i++) E[j][i]=Math.max(kA,E[j][i]); E[j].push(Math.floor(tA/PA)); }
  function su(k){ return Math.min(rC*(.88+.2*H(k,s+75)),R/Math.cos(Math.min(1.4,k*PA))-R); }      // il calcestruzzo dietro la ghiera, che comincia dal filo del pilastro
  function strato(i,k,alto){ return i<3?(alto?RR[i+1]:RR[i]):alto?Math.max(GHI,su(k)):GHI; }
  function mat(h0){ return h0<.4?MT:h0<.7?MT2:h0<.85?MT4:MT3; }
  function fianco(i,k0,k1,zz,nz){ for(var k=k0;k<k1;k++){ if(i===3){ B.lt=V.TIPO; if(su(k+1)>GHI+1e-4) q4(P(k*PA,GHI,zz),P((k+1)*PA,GHI,zz),P((k+1)*PA,strato(3,k+1,1),zz),P(k*PA,strato(3,k,1),zz),0,0,nz,N[Math.floor(4*H(k,s+76))]); continue; }
      B.lt=.4865; var h0=H(k*3+nz,s), t0=k*PA, tm=t0+PA*(tl?1:.66+.08*h0), t1=t0+PA; q4(P(t0,RR[i],zz),P(tm,RR[i],zz),P(tm,RR[i+1],zz),P(t0,RR[i+1],zz),0,0,nz,mat(h0)); if(!tl) q4(P(tm,RR[i],zz),P(t1,RR[i],zz),P(t1,RR[i+1],zz),P(tm,RR[i+1],zz),0,0,nz,MALTA_R); } }
  for(j=0;j<nf;j++){ var zA=ZZ[j], zB=ZZ[j+1], e=E[j]; for(i=0;i<4;i++){ var te=e[i]*PA, da=i<3?0:Math.floor(tA/PA);
      if(e[i]>da){ if(!j) fianco(i,da,e[i],zA,-1); if(j===nf-1) fianco(i,da,e[i],zB,1); if(j<nf-1){ var f2=E[j+1][i]; if(f2!==e[i]) fianco(i,Math.min(f2,e[i]),Math.max(f2,e[i]),zB,e[i]>f2?1:-1); } }
      var ra=strato(i,e[i],0), rb=strato(i,e[i],1); if(rb-ra>1e-4){ B.lt=V.TIPO; q4(P(te,ra,zA),P(te,rb,zA),P(te,rb,zB),P(te,ra,zB),M*Math.sin(te),Math.cos(te),0,N[Math.floor(4*H(j*4+i,s+78))]); }      // la testa: il letto di malta o la rottura viva
      var sopra=i<3?Math.max(e[i+1],kA):Math.max(kA,da); for(k=sopra;k<e[i];k++){ B.lt=V.TIPO; var tm=(k+.5)*PA; q4(P(k*PA,strato(i,k,1),zA),P((k+1)*PA,strato(i,k+1,1),zA),P((k+1)*PA,strato(i,k+1,1),zB),P(k*PA,strato(i,k,1),zB),-M*Math.cos(tm),Math.sin(tm),0,N[Math.floor(4*H(k*3+j,s+79))]); }      // il dorso scoperto, coi resti del calcestruzzo
      var dove=i?e[i-1]:0, passo=i?1:tl?4:5; for(k=dove;k<e[i];k+=passo){ var k1=Math.min(e[i],k+passo), tn=(k+k1)/2*PA; B.lt=i?.4865:l0; q4(P(k*PA,strato(i,k,0),zA),P(k1*PA,strato(i,k1,0),zA),P(k1*PA,strato(i,k1,0),zB),P(k*PA,strato(i,k,0),zB),M*Math.cos(tn),-Math.sin(tn),0,i?mat(H(k*3+j,s+80)):col); } } }      // di sotto: l'intradosso, e la pancia dei mattoni che sporgono
  /* il muro dietro la ghiera (28 dicembre 2026; i giudici: «vuoto a V», «lame divaricate»): fra il filo del pilastro e il dorso dell'arco resta attaccata la muratura, con la cortina a denti vicino al pilastro e poi il nucleo, che scende a ripiani fino alla punta rotta */
  var nx=tl?4:8, xp=c-M*R, F=.10+.05*H(s,91), yf=function(x){ return yi+curvaFuori(-x,R); };
  for(j=0;j<nf;j++){ var X=R-(R+GHI)*Math.cos(E[j][2]*PA)-.004-.02*H(j,s+92), z0=ZZ[j]+(j?0:.0016), z9=ZZ[j+1]-(j<nf-1?0:.0016), y9=null, nc=Math.round(nx*(.35+.35*H(j<nf/2?0:1,s+93))); if(X<.015) continue;
    for(k=0;k<nx;k++){ var x0=k?X*k/nx:.0003, x1=X*(k+1)/nx, xm=(x0+x1)/2, yt=Math.max(yf(x1)+.006,yf(0)+F*(1-.8*Math.pow(xm/X,1.4))+.03*(H(k*5+j,s+94)-.5)), cort=k<nc&&(!j||j===nf-1), r0=cort?0:.006+.008*H(k+j*3,s+95), A=function(x,y,zz){ return [xp+M*x,y,zz]; };
      yt=Math.max(yf(x1)+.006,yi+Math.round((yt-yi)/.0116)*.0116); var za=z0+(j?0:r0), zb=z9-(j<nf-1?0:r0), cl=cort?col:N[Math.floor(4*H(k*3+j,s+96))]; B.lt=cort?l0:V.TIPO;
      if(!j) q4(A(x0,yf(x0),za),A(x1,yf(x1),za),A(x1,yt,za),A(x0,yt,za),0,0,-1,cl); if(j===nf-1) q4(A(x0,yf(x0),zb),A(x1,yf(x1),zb),A(x1,yt,zb),A(x0,yt,zb),0,0,1,cl);
      B.lt=V.TIPO; cl=N[Math.floor(4*H(k*3+j,s+97))]; q4(A(x0,yt,za),A(x1,yt,za),A(x1,yt,zb),A(x0,yt,zb),0,1,0,cl);
      if(j) q4(A(x0,yf(x0),z0),A(x1,yf(x1),z0),A(x1,yt,z0),A(x0,yt,z0),0,0,-1,cl); if(j<nf-1) q4(A(x0,yf(x0),z9),A(x1,yf(x1),z9),A(x1,yt,z9),A(x0,yt,z9),0,0,1,cl);
      if(!k) q4(A(x0,yf(0),za),A(x0,yt,za),A(x0,yt,zb),A(x0,yf(0),zb),-M,0,0,cl); else if(Math.abs(y9-yt)>1e-4) q4(A(x0,Math.min(y9,yt),za),A(x0,Math.max(y9,yt),za),A(x0,Math.max(y9,yt),zb),A(x0,Math.min(y9,yt),zb),y9>yt?M:-M,0,0,cl);
      if(k===nx-1) q4(A(x1,yf(x1),za),A(x1,yt,za),A(x1,yt,zb),A(x1,yf(x1),zb),M,0,0,cl); y9=yt; } }
  B.lt=l0; }
/* l'imposta: una cornice bassa a due listelli, sbocconcellata; sporge 11 cm (prima 17, a spigoli vivi: i giudici «lastra sporgente», «lamiera»). Profilo e rotture sono schema */
function imposta(B,x,y,z,w,d,s){ var H=RV().h2, l0=B.lt, tl=!!(RM.piccolo||RM.telDef), Q=[[-1,-1],[1,-1],[1,1],[-1,1]], C=[RM.col(0xcfc6b2),RM.col(0xc4baa5),RM.col(0xb8ad97)];
  function giro(sp,k){ var o=[], i; for(i=0;i<4;i++){ var a=Q[i], b=Q[(i+1)%4], A=[a[0]*(w/2+sp),a[1]*(d/2+sp)], D=[b[0]*(w/2+sp),b[1]*(d/2+sp)], L=Math.hypot(D[0]-A[0],D[1]-A[1]), ux=(D[0]-A[0])/L, uz=(D[1]-A[1])/L, c0=k*(.004+.030*Math.pow(H(i,s+1),2)), c1=k*(.004+.030*Math.pow(H((i+1)%4+9,s+1),2)), m=L*(.3+.35*H(i,s+3)), lg=.018+.03*H(i,s+4), pr=k*sp*(H(i,s+5)<.55?.35+.6*H(i,s+6):.05);
      o.push([A[0]+ux*c0,A[1]+uz*c0]); if(!tl) o.push([A[0]+ux*(m-lg),A[1]+uz*(m-lg)],[A[0]+ux*m-uz*pr,A[1]+uz*m+ux*pr],[A[0]+ux*(m+lg*.8)-uz*pr*.6,A[1]+uz*(m+lg*.8)+ux*pr*.6],[A[0]+ux*Math.min(L-c1-.004,m+lg*1.7),A[1]+uz*Math.min(L-c1-.004,m+lg*1.7)]); o.push([D[0]-ux*c1,D[1]-uz*c1]); } return o; }
  var g0=giro(.003,0), g1=giro(.006,.5), g2=giro(.009,1), n=g2.length, i, an=(H(s,7)-.5)*.05, ca=Math.cos(an), sa=Math.sin(an); function V(p,h){ return [x+p[0]*ca+p[1]*sa,y+h,z-p[0]*sa+p[1]*ca]; }
  B.lt=.4795; for(i=0;i<n;i++){ var j=(i+1)%n, cl=C[Math.floor(3*H(i,s+8))], a=[g0,0,g1,.004,g1,.011,g2,.0125,g2,.024+.0], q; for(q=0;q<8;q+=2) B.quad(V(a[q][i],a[q+1]),V(a[q+2][i],a[q+3]),V(a[q+2][j],a[q+3]),V(a[q][j],a[q+1]),cl); B.tri(V(g2[i],.024),V([0,0],.0245),V(g2[j],.024),C[0]); B.tri(V(g0[j],0),V([0,0],0),V(g0[i],0),C[2]); }
  B.lt=l0; }
function arcoPieno(B,c,R,z,yi,d,capo,su,col,s,tl){ if(capo){ if(tl) attaccoRotto(B,c,R,z,yi,d,capo<0?-1:1,col,s,false); else { B.lontano(function(B){ attaccoRotto(B,c,R,z,yi,d,capo<0?-1:1,col,s,true); }); B.medioFine(function(B){ attaccoRotto(B,c,R,z,yi,d,capo<0?-1:1,col,s,false); }); } return; } var V=RV(), h2=V.h2, tA=Math.acos(R/(R+GHI)), M=capo<0?-1:1, nf=capo?4:1, fette=[], i, j, n=16;
  function P(t,rr,zz){ return [c-M*(R+rr)*Math.cos(t), yi+(R*.92+rr)*Math.sin(t), zz]; }
  if(!capo){ var U=[], a0=c-R, fu=function(u){ return yi+curvaFuori(Math.abs(a0+u-c)-R,R); }; for(i=0;i<=n;i++) U.push(c-(R+GHI)*Math.cos(tA+(Math.PI-2*tA)*i/n)-a0); U[0]=0; U[n]=2*R;
    V.corpo(B,[a0,z],[c+R,z],d,0,function(u){ return Math.max(fu(u)+.03,su(a0+u)); },{seme:s, col:col, U:U, liscio:su.liscio, perdita:.34, sotto:function(u){ return fu(u)-.004; }, chiusi:[false,false]}); }
  for(j=0;j<nf;j++) fette.push(capo?tA*(nf>1?.62+.36*h2(j,s+60):.85):Math.PI);
  function disegna(B,fine){ var K=fine?(tl?64:84):14, l0=B.lt, k, q, ex, tE, zA, zB;
    function q4(a,b,e,g,nx,ny,nz,cl){ var ux=b[0]-a[0], uy=b[1]-a[1], uz=b[2]-a[2], vx=e[0]-a[0], vy=e[1]-a[1], vz=e[2]-a[2]; if((uy*vz-uz*vy)*nx+(uz*vx-ux*vz)*ny+(ux*vy-uy*vx)*nz>=0) B.quad(a,b,e,g,cl); else B.quad(a,g,e,b,cl); }
    function r0(t,te){ return !capo||t<te-1e-6?0:Math.min(GHI,R/Math.cos(t)-R); }      // oltre la rottura resta solo ciò che sta sopra il pilastro
    B.lt=.4865; for(q=-1;q<=1;q+=2){ ex=z+q*(d/2+.0012); tE=fette[q<0?0:nf-1]; var fin=capo?tA:Math.PI, faccia=function(ta,tb,cl){ if(tb-ta<1e-5) return; var ra=r0(ta,tE), rb=r0(tb-2e-6,tE); q4(P(ta,ra,ex),P(tb,rb,ex),P(tb,GHI,ex),P(ta,GHI,ex),0,0,q,cl); };
      for(k=0;k*Math.PI/K<fin-1e-6;k++){ var h0=h2(k*3+q,s), t0=k*Math.PI/K, t1=Math.min(fin,(k+1)*Math.PI/K), tm=fine?t0+Math.PI/K*(.66+.08*h0):t1, cl=h0<.4?MT:h0<.7?MT2:h0<.85?MT4:MT3, pz=[[t0,Math.min(tm,t1),cl]]; if(fine&&t1>tm) pz.push([tm,t1,MALTA_R]);
        if(fine) q4(P(t0,GHI,ex),P(t1,GHI,ex),P(t1,GHI,ex-q*.004),P(t0,GHI,ex-q*.004),-M*Math.cos(t0),Math.sin(t0),0,MALTA_R);      // l'orlo di fuori, che entra nel muro
        pz.forEach(function(p){ if(capo&&p[0]<tE&&p[1]>tE){ faccia(p[0],tE,p[2]); faccia(tE,p[1],p[2]); } else faccia(p[0],p[1],p[2]); }); } }
    for(j=0;j<nf;j++){ tE=fette[j]; zA=z-d/2+d*j/nf-(j?0:.0012); zB=z-d/2+d*(j+1)/nf+(j<nf-1?0:.0012); var m=tl?Math.ceil(tE*K/Math.PI-1e-6):capo?(fine?5:3):(fine?20:10); B.lt=l0;
      for(k=0;k<m;k++){ var u0=tl?k*Math.PI/K:tE*k/m, u1=tl?Math.min(tE,(k+1)*Math.PI/K):tE*(k+1)/m, um=(u0+u1)/2; q4(P(u0,0,zA),P(u1,0,zA),P(u1,0,zB),P(u0,0,zB),M*Math.cos(um),-Math.sin(um),0,col); }      // l'intradosso
      if(!capo) continue; B.lt=V.TIPO; var rE=r0(tE,0), xb=c-M*R, yE=P(tE,rE,0)[1], yT=yi+curvaFuori(0,R)+.004, N=V.NUCLEO, dx=M*Math.sin(tE), dy=Math.cos(tE);
      q4(P(tE,0,zA),P(tE,rE,zA),P(tE,rE,zB),P(tE,0,zB),dx,dy,0,N[Math.floor(4*h2(j,s+61))]);      // la testa rotta
      if(yT>yE) q4([xb,yE,zA],[xb,yT,zA],[xb,yT,zB],[xb,yE,zB],M,0,0,N[Math.floor(4*h2(j,s+62))]);      // il filo del pilastro sopra la rottura
      if(j){ var tp=fette[j-1], ta=Math.min(tp,tE), tb=Math.max(tp,tE); q4(P(ta,0,zA),P(tb,0,zA),P(tb,r0(tb,0),zA),P(ta,r0(ta,0),zA),0,0,tE>tp?-1:1,N[(j+s)%4]); } }
    B.lt=l0; }
  if(tl) disegna(B,true); else { B.lontano(function(B){ disegna(B,false); }); B.medioFine(function(B){ disegna(B,true); }); } }      // sul telefono nel corpo dell'edificio: i pezzi «solo da vicino» stanno fuori dal passaggio della profondità e da vicino costavano 1,5 ms
/* 27 dicembre 2026: il muro sopra un pilastro, fra un arco e l'altro (prima ogni arco reggeva solo il suo pezzo e fra due archi restava una fessura fino all'imposta). capo: 0 fra due archi interi, -1 o 1 dove
   da quella parte l'arco è caduto e il muro scende rotto verso il vuoto */
function rinfianco(B,x,z,yi,w,d,su,col,capo,R,attacco){ var s=semeDi(x,z,w+.5), a=x-w/2, k=.42+.3*RV().h2(s,5);
  if(B.archiPieni&&R){ var sx=capo!==-1||attacco, dx=capo!==1||attacco, G=[0,.08,.22,.42,.68,1].map(function(q){ return q*GHI; }), Uw=G.concat(G.map(function(q){ return w-q; }).reverse());      // R: raggio degli archi vicini; attacco: dalla parte caduta resta l'attacco dell'arco
    RV().corpo(B,[a,z],[x+w/2,z],d,0,function(u){ var q=capo?(capo<0?1-u/w:u/w):0, h=su(a+u); return Math.max(yi+.2,h-(h-yi)*k*(su.liscio?(q>.55?.9:0):q*q)); },{seme:s, col:col, U:Uw, liscio:su.liscio, perdita:.34, sotto:function(u){ return yi+Math.max(0,Math.max(sx?curvaFuori(u,R):0,dx?curvaFuori(w-u,R):0)-.004); }, chiusi:[capo<0,capo>0]}); return; }
  RV().corpo(B,[a,z],[x+w/2,z],d,0,function(u){ var q=capo?(capo<0?1-u/w:u/w):0, h=su(a+u); return Math.max(yi+(capo?.21:.05),h-(h-yi)*k*q*q); },{seme:s, col:col, passo:.03, liscio:su.liscio, perdita:.34, sotto:function(){ return yi; }, chiusi:[capo<0,capo>0]}); }
/* un pezzo caduto: un solido inclinato come è finito */
function pezzo(B,w,h,d,x,y,z,col,rx,ry,rz){ var g=new THREE.BoxGeometry(w,h,d); g.rotateX(rx); g.rotateZ(rz); g.rotateY(ry); g.translate(x,y,z); B.geo(g,col); }
/* un mucchio di macerie (25 dicembre 2026, seconda mano): come i cumuli già approvati dei monumenti crollati (js/monumenti.js): un dosso basso e storto di terra, a maglia fitta e liscia (mai più di 75 cm,
   l'orlo irregolare che finisce sotto il suolo), e sopra pezzi veri e piccoli: mattoni e mezzi mattoni a gruppi, blocchi di travertino di 40-90 cm, qualche tegola, ogni tanto un rocchio o una cornice. Schema */
function caduto(B,w,h,d,x,y,z,col,rx,ry,rz){ var L=B.sparsi||(B.sparsi=[]), rr=Math.max(w,d)*.45, k, urta=true;      /* i pezzi che si accavallano stanno a quote diverse di almeno 4,5 cm */
  while(urta){ urta=false; for(k=0;k<L.length;k++){ var q=L[k]; if(Math.abs(q[1]-y)<.0045&&Math.hypot(q[0]-x,q[2]-z)<q[3]+rr){ y=q[1]+.0046; urta=true; } } } L.push([x,y,z,rr]);
  var g=new THREE.BoxGeometry(w,h,d), ix=Array.prototype.slice.call(g.index.array); ix.splice(18,6); g.setIndex(ix); g.rotateX(rx); g.rotateZ(rz); g.rotateY(ry); g.translate(x,y,z); B.geo(g,col); }      // senza la faccia di sotto
/* il mucchio di terra e macerie: basso e largo, due o tre gobbe fuori asse, l'orlo frastagliato che finisce sotto il suolo col suo colore. La terra ha normali e colori per vertice, che sfumano piano
   (un po' d'erba magra verso il piede e a nord, un po' di malta); di spigoloso ci sono solo i pezzi posati sopra. Rende la funzione che dà l'altezza. Schema */
function dosso(B,x,z,y0,rx,rz,h,r){ var tl=!!(RM.piccolo||RM.telDef), st=tl?.065:.055, G=[], i, k, l0=B.lt, p1=6.3*r(), p2=6.3*r(), p3=6.3*r();
  var Rx=rx*1.12, Rz=rz*1.12, H=Math.min(.06,Math.max(.022,h*.85),.4*Math.min(Rx,Rz));      // alto al più un quinto della larghezza
  var TE=RM.col(0x8b8170), SU=RM.col(0x968973), MA_=RM.col(0x9b9485), ER=RM.col(0x767955);
  for(i=0,k=2+Math.floor(r()*2);i<k;i++){ var an=p1+i*6.28/k+(r()-.5), di=.25+.3*r(); G.push([Math.cos(an)*di,Math.sin(an)*di,.42+.3*r(),i?.55+.4*r():1]); }
  function orlo(a){ return 1+.15*Math.sin(2*a+p2)+.11*Math.sin(3*a+p3)+.07*Math.sin(7*a+p1); }
  var orloP=B.recinto;      // 26 dicembre 2026: vicino all'orlo del pavimento il mucchio si abbassa a zero (prima lo scavalcava e finiva con una parete di terra alta un metro)
  function alt(px,pz){ var kO=orloP?Math.max(0,Math.min(1,(orloP(px,pz)-.07)/.16)):1; if(kO<=0) return 0; var u=(px-x)/Rx, w=(pz-z)/Rz, q=Math.hypot(u,w)/orlo(Math.atan2(w,u)), b=0, j; if(q>=1) return 0; for(j=0;j<G.length;j++){ var g=G[j], dd=((u-g[0])*(u-g[0])+(w-g[1])*(w-g[1]))/(g[2]*g[2]); b=Math.max(b,g[3]*Math.exp(-dd)); }
    return kO*H*Math.min(1,(1-q*q)*1.35)*(.45+.6*b); }
  function onda(px,pz){ return .5*Math.sin(23*px+p1)*Math.sin(19*pz+p2)+.5*Math.sin(37*px+29*pz+p3); }
  function liscio(a,b,v){ var t=Math.max(0,Math.min(1,(v-a)/(b-a))); return t*t*(3-2*t); }
  var nx=Math.ceil(Rx*1.35/st), nz=Math.ceil(Rz*1.35/st), W=2*nx+1, pos=[], col=[], ind=[], c=new THREE.Color(), C=B.chiazze||[], D_=B.dossi||[];
  for(k=-nz;k<=nz;k++) for(i=-nx;i<=nx;i++){ var px=x+(i+(k&1?.5:0)+(r()-.5)*.3)*st, pz=z+(k+(r()-.5)*.3)*st, a=alt(px,pz), y=y0+(a>.003?a+.003*onda(px*2.1,pz*2.1)+.003:-.006);
    pos.push(px,y,pz);
    var o=onda(px,pz), o2=onda(pz*1.7+3,px*1.7);
    c.copy(TE).multiplyScalar(1+.05*o);
    c.lerp(MA_,.55*liscio(.15,.75,o2));
    c.lerp(ER,.6*liscio(.1,.7,onda(px*.8+1,pz*.8)+(pz<z-Rz*.25?.3:0))*(1-.5*liscio(H*.4,H,a)));
    c.lerp(SU,1-liscio(.006,.024,a));
    col.push(c.r,c.g,c.b); }
  for(k=0;k<2*nz;k++){ var p=(k-nz)&1; for(i=0;i<2*nx;i++){ var A=k*W+i, Bb=A+1, Cc=A+W, D=Cc+1, T=p?[[A,Cc,D],[A,D,Bb]]:[[A,Cc,Bb],[Bb,Cc,D]]; T.forEach(function(t){ ind.push(t[0],t[1],t[2]); }); } }
  var g=new THREE.BufferGeometry(); g.setAttribute('position',new THREE.Float32BufferAttribute(pos,3)); g.setIndex(ind); g.computeVertexNormals();
  var nor=g.attributes.normal.array, P=[], N=[], K=[];
  var giu=[]; for(i=0;i<pos.length/3;i++){ var su=cima(B,pos[3*i],pos[3*i+2],-9); if(su>pos[3*i+1]-.008){ pos[3*i+1]=Math.min(pos[3*i+1],su)-.035; giu[i]=true; } }      // dove due mucchi si compenetrano il nuovo si infila sotto, ripido: mai due superfici alla stessa quota
  for(i=0;i<ind.length;i+=3){ var v=[ind[i],ind[i+1],ind[i+2]], Y=v.map(function(q){ return pos[3*q+1]; }), alto=Math.max(Y[0],Y[1],Y[2]), cx=(pos[3*v[0]]+pos[3*v[1]]+pos[3*v[2]])/3, cz=(pos[3*v[0]+2]+pos[3*v[1]+2]+pos[3*v[2]+2])/3, cy=(Y[0]+Y[1]+Y[2])/3, j, via=false;
    if(alto<y0+.0095) continue;
    for(j=0;j<C.length;j++) if(Math.abs(C[j][3]-cy)<.0045&&Math.hypot(C[j][0]-cx,C[j][1]-cz)<C[j][2]*.85) via=true;
    if(v.every(function(q){ return giu[q]; })) via=true;      // tutta dentro un altro mucchio
    if(via) continue;
    v.forEach(function(q){ var yy=pos[3*q+1]; P.push(pos[3*q],yy<y0+.0095?y0-.09:yy,pos[3*q+2]); N.push(nor[3*q],nor[3*q+1],nor[3*q+2]); K.push(col[3*q],col[3*q+1],col[3*q+2]); }); }      // l'orlo entra nel suolo
  g.dispose(); if(P.length){ var m=new THREE.BufferGeometry(); m.setAttribute('position',new THREE.Float32BufferAttribute(P,3)); m.setAttribute('normal',new THREE.Float32BufferAttribute(N,3)); m.setAttribute('color',new THREE.Float32BufferAttribute(K,3)); B.lt=2.25; B.geo(m,TE); B.lt=l0; }
  (B.dossi||(B.dossi=[])).push([y0,alt]); return alt; }
function cima(B,x,z,y){ var D=B.dossi||[], i, q; for(i=0;i<D.length;i++){ q=D[i][1](x,z); if(q>.003&&D[i][0]+q>y) y=D[i][0]+q; } return y; }      // un pezzo sta sulla superficie che si vede, non dentro il mucchio vicino
function mucchio(B,x,z,y0,rx,rz,h,col,r,extra){ var tl=!!(RM.piccolo||RM.telDef), i, l0=B.lt, sc=Math.min(1.5,.55+rx*2);
  if(r()<.6){ var e=r()*6.28; prato(B,x+Math.cos(e)*rx*1.15,z+Math.sin(e)*rz*1.15,y0+.0085,rx*.4,rz*.36,r); }
  var alt=dosso(B,x,z,y0,rx,rz,h,r), valle=r()*6.28, n=tl?6+Math.floor(r()*3):Math.round((14+Math.floor(r()*4))*Math.min(1,.55+sc*.45)), MATT=[MT,MT2,MT3,MT2];
  B.lt=.4795;
  for(i=0;i<n;i++){ var zona=r(), t=zona<.35?r()*6.28:zona<.72?valle+(r()-.5)*2:r()*6.28, q=zona<.35?Math.sqrt(r())*.45:zona<.72?.62+.42*r():Math.sqrt(r()), px=x+Math.cos(t)*rx*q*1.12, pz=z+Math.sin(t)*rz*q*1.12, ys=cima(B,px,pz,y0+Math.max(0,alt(px,pz))), tipo=r(), w, hp, dp, c;
    if(tipo<.62){ var mezzo=r()<.35?.55:1; w=(.034+.026*r())*mezzo; hp=.0085+.0035*r(); dp=.018+.01*r(); c=MATT[Math.floor(r()*4)]; }
    else if(tipo<.8){ w=.03+.028*r(); hp=.012+.011*r(); dp=.022+.018*r(); c=r()<.6?TRB:TU; }
    else { w=.028+.022*r(); hp=.0055; dp=.022+.016*r(); c=COPPI; }
    if(B.recinto&&B.recinto(px,pz)<.03) continue; caduto(B,w,hp,dp,px,Math.max(ys+hp*.15,y0+.012-hp*.5),pz,c,(r()-.5)*.95,r()*6.28,(r()-.5)*.95); }
  B.lt=l0;
  if(B.recinto&&B.recinto(x,z)<rx+.06) extra=0;
  if(rx>.15&&RM.rovine){ var sM=semeDi(x,z,rx), nM=1+Math.floor(2.6*RV().h2(sM,1)), iM; for(iM=0;iM<nM;iM++){ var aM=6.28*RV().h2(sM,iM+3), dM=.25+.6*RV().h2(sM,iM+9), xM=x+Math.cos(aM)*rx*dM, zM=z+Math.sin(aM)*rz*dM, gM=.05+.075*RV().h2(sM,iM+15); if(B.recinto&&B.recinto(xM,zM)<gM*.7) continue; RV().masso(B,xM,cima(B,xM,zM,y0+Math.max(0,alt(xM,zM)))-.012,zM,gM*1.5,gM*(.55+.4*RV().h2(sM,iM+21)),gM,aM*2,sM+iM*7,MT2); } }      // blocchi di muratura caduti, con un resto di cortina (Piranesi, Caracalla e Massenzio)
  if(extra===1) rocchio(B,x+rx*(.6+.4*r())*(r()<.5?-1:1),z+(r()-.5)*rz,y0,.038+.012*r(),.08+.1*r(),r()<.5?MA2:TRB,r);
  if(extra===2) cornice(B,x+(r()-.5)*rx,z+rz*.8*(r()<.5?-1:1),y0,.12+.14*r(),r); }
function rocchio(B,x,z,y0,rr,l,col,r){ var giro=r()*6, ry=r()*3.14; if(RM.rovine){ RM.rovine.rocchio(B,x,z,y0,rr,l,ry,col,{liscio:true, seme:1+Math.floor(giro*157)}); return; } var g=new THREE.CylinderGeometry(rr,rr*1.05,l,10,1,false); g.rotateZ(Math.PI/2); g.rotateX(giro); g.rotateY(ry); g.translate(x,y0+rr*.86,z); B.geo(g,col); }      // due numeri a caso come prima
function cornice(B,x,z,y0,l,r){ var ry=r()*3.14; B.scatola(l,.045,.1,x,y0-.004,z,MA2,ry); B.scatola(l*.96,.026,.14,x,y0+.038,z,MA,ry); }
/* una chiazza di terra con l'erba (contorno storto) */
/* le chiazze che si accavallano stanno ad almeno 4,5 cm una dall'altra (due facce alla stessa quota tremolano) */
function quota(B,x,z,rr,y){ var L=B.chiazze||(B.chiazze=[]), i, urta=true; while(urta){ urta=false; for(i=0;i<L.length;i++){ var c=L[i]; if(Math.abs(c[3]-y)<.0045&&Math.hypot(c[0]-x,c[1]-z)<c[2]+rr){ y=c[3]+.0046; urta=true; } } } L.push([x,z,rr,y]); return y; }
function prato(B,x,z,y,rx,rz,r){ if(!(B.recinto&&B.recinto(x,z)<Math.max(rx,rz)*1.3)) for(var q=0;q<9;q++) r(); return;      // 26 dicembre 2026: tolte. Dall'alto erano dischi verdi piatti dall'orlo netto; l'erba a zone la disegna già lo shader della terra (DEGRADO), i ciuffi RM.erbaVera
  if(B.recinto&&B.recinto(x,z)<Math.max(rx,rz)*1.3) return; y=quota(B,x,z,Math.max(rx,rz)*1.3,y); var N=9, i, A=[]; for(i=0;i<N;i++){ var a=6.2832*i/N, k=.6+.7*r(); A.push([x+Math.cos(a)*rx*k,y,z+Math.sin(a)*rz*k]); }
  for(i=0;i<N;i++) B.tri([x,y+.002,z],A[(i+1)%N],A[i],P.prato); }
/* due travi e le tegole di una falda che regge (tipo .48: non cadono con la regola dei tetti lasciati, qui il tetto è di una casa abitata) */
function falda(B,x0,x1,ya,za,yb,zb,r){ var l0=B.lt; B.lt=-.52; var i, n=Math.round((x1-x0)/.075), dz=zb-za, dy=yb-ya, L=Math.hypot(dz,dy);
  quadSu(B,[x0,ya,za],[x1,ya,za],[x1,yb,zb],[x0,yb,zb],RM.col(0x96604a));
  for(i=0;i<=n;i++){ var x=x0+(x1-x0)*i/n, a=r()<.12?.3*r():0, g=new THREE.BoxGeometry(.028,.016,L*(1-a)); g.rotateX(Math.atan2(-dy,dz)); g.translate(x,(ya+yb)/2+.006-dy*a/2,(za+zb)/2-dz*a/2); B.geo(g,(i%3)?COPPI:RM.col(0xa87458)); }
  B.lt=l0; }

/* ===================================================== EMILIA DOPO IL 410 ===================================================== */
/* sala scoperta con circa 1 m di terra e macerie, muro di mattoni dietro le botteghe, colonnato di granito rosso sulla fronte fra le due testate doriche (la data è discussa: dopo il 410 per i più,
   Diocleziano per Lipps), e dal 790 la casa di tufo e peperino. La testata verso la Curia e l'avancorpo restano in piedi in tutti gli anni. */
/* il metro di terra e macerie della sala dell'Emilia (dossier: «sala scoperta con circa 1 m di terra e macerie»): dossi veri fra 40 cm e 1,3 m, più alti contro i muri. La forma dei dossi è schema */
function terraSala(B){ var V=RV(), H=V.h2, tl=!!(RM.piccolo||RM.telDef), nx=tl?36:60, nz=tl?12:19, z0=-1.29, z1=1.245, pos=[], col=[], ind=[], c=new THREE.Color(), l0=B.lt, i, k;
  var TE=RM.col(0x83745f), SU=RM.col(0x9b8c74), MAl=RM.col(0x9b9485), MAT=RM.col(0x8f6a52), ER=RM.col(0x6f744a), SCU=RM.col(0x6a5c4a);
  for(k=0;k<=nz;k++){ var z=z0+(z1-z0)*k/nz, xa=-4.27-.63*(z+1.31)/2.64+.12, xb=EE-.24; for(i=0;i<=nx;i++){ var x=xa+(xb-xa)*i/nx+(i&&i<nx?(H(i,k+5)-.5)*.035:0), zz=z+(k&&k<nz?(H(k,i+9)-.5)*.03:0);
      var muri=.055*Math.exp(-(zz-z0)/.22)+.06*Math.exp(-(z1-zz)/.22)+.05*Math.exp(-(x-xa)/.25)+.05*Math.exp(-(xb-x)/.25), a=V.onda(x*1.5,zz*2.1,611), b=V.onda(x*4.3,zz*4.7,612);
      var y=.043+Math.max(0,a-.4)*.24+(b-.5)*.03+muri*(.5+V.onda(x*2.7,zz,613)); y=Math.max(.043,Math.min(.14,y));
      pos.push(x,y,zz); var m=H(i*13+k*71,3); c.copy(TE).lerp(SU,Math.min(1,Math.max(0,(y-.04)*11))).lerp(SCU,Math.max(0,.55-b)*1.4); if(V.onda(x*3.3,zz*3.9,614)>.63) c.lerp(ER,.65); if(m<.08) c.lerp(MAl,.7); else if(m<.16) c.lerp(MAT,.7); col.push(c.r,c.g,c.b); } }
  var W=nx+1; for(k=0;k<nz;k++) for(i=0;i<nx;i++){ var A=k*W+i; ind.push(A,A+W,A+W+1,A,A+W+1,A+1); }
  var g=new THREE.BufferGeometry(); g.setAttribute('position',new THREE.Float32BufferAttribute(pos,3)); g.setAttribute('color',new THREE.Float32BufferAttribute(col,3)); g.setIndex(ind); g.computeVertexNormals(); var g2=g.toNonIndexed(); g.dispose(); B.lt=2.25; B.geo(g2,TE); B.lt=l0; }
/* le travi bruciate del tetto e le tegole, in tre mucchi (l'incendio è del 410 circa: il resto è schema) */
function crolloTetto(B){ var H=RV().h2, l0=B.lt, i;
  [[-2.75,-.45,.4],[.55,.3,-.7],[3.05,-.35,1.1]].forEach(function(q,j){ var s=640+j*31; monte(B,q[0],q[1],.06,.42,.3,.1,s);
    for(i=0;i<(j===1?5:7);i++){ var lx=.45+.5*H(s+i,1), P=posa(q[0]+(H(s+i,2)-.5)*.35,.15+.011*i,q[1]+(H(s+i,3)-.5)*.25,q[2]+(H(s+i,4)-.5)*2.2,(H(s+i,5)-.5)*.2,(H(s+i,6)-.5)*.34); B.lt=.4865; cassa(B,P,-lx/2,lx*.34,-.024,.024,-.027,.027,CARB); cassa(B,P,lx*.34,lx/2,-.02,.014,-.018,.022,CARB); }
    B.lt=.4865; for(i=0;i<(RM.piccolo||RM.telDef?14:28);i++){ var a=6.3*H(s+i,7), d=Math.sqrt(H(s+i,8))*.24, T=posa(q[0]+.34*(j===1?-1:1)+Math.cos(a)*d,.135+.085*(1-d/.24)*H(s+i,9)+.0047*(i%4),q[1]+.1+Math.sin(a)*d*.8,H(s+i,10)*6.3,(H(s+i,11)-.5)*.9,(H(s+i,12)-.5)*.9); cassa(B,T,-.033,.033,0,.011,-.024,.024,i%3?COPPI:(i%2?COCCIO:RM.col(0x8f5139))); } });
  B.lt=l0; }
/* Una scala di tre gradini, un ripiano largo e altri quattro. Le strisce di terra entrano nelle lacune dei gradini. */
function gradiniRotti(B,zf,xs,xe,y0){ var H=RV().h2, l0=B.lt, Z=[0,.031,.064,.109,.195,.227,.259,.297], N=(RM.piccolo||RM.telDef)?27:42, X=[], i,j;
  var MAU=RM.col(0xb9b4a7), MAS=RM.col(0xa6a090), TE=RM.col(0x887563);
  var dossi=[[-3.48,.61],[-2.08,.40],[-.65,.53],[1.39,.38],[3.04,.60]];
  function terra(x,z){ var t=0; dossi.forEach(function(q,k){ var c=q[0]+(z-.13)*(.8-1.6*H(k,141)), w=q[1]*(.77+.35*H(k,142)+z*.8);
      t=Math.max(t,1-Math.abs(x-c)/w); }); return t; }
  function punto(i,j,davanti){ var x=X[j], z=Z[i], f=terra(x,z), y=y0*(7-i)/7, ys=y0*(1-z/.297);
    if(i>0&&i<Z.length-1) z+=.018*f+(H(i*43+j,146)-.5)*(.005+.014*f);
    if(davanti){ var avanti=Z[i+1]; f=terra(x,avanti); ys=y0*(1-avanti/.297); z=avanti;
      if(i+1<Z.length-1) z+=.018*f+(H((i+1)*43+j,146)-.5)*(.005+.014*f); }
    return [x,y+(ys-y)*Math.min(1,f*1.6)+(i>0?(H(i*43+j,149)-.5)*.006:0),zf+z]; }
  for(j=0;j<=N;j++) X.push(xs+(xe-xs)*j/N+(j&&j<N?(H(j,144)-.5)*.65*(xe-xs)/N:0));
  for(i=0;i<7;i++) for(j=0;j<N;j++){ var x=(X[j]+X[j+1])/2, f=terra(x,(Z[i]+Z[i+1])/2), a=punto(i,j,false), b=punto(i,j+1,false), c=punto(i,j+1,true), d=punto(i,j,true), sporco=Math.min(.83,Math.max(0,(f-.10)*1.3)), tinta=(H(i*43+j,147)<.30?MAU:MA2).clone().lerp(TE,sporco);
    B.lt=.37; B.quad(d,c,b,a,tinta);
    var e=i<6?punto(i+1,j,false):[d[0],0,d[2]], f1=i<6?punto(i+1,j+1,false):[c[0],0,c[2]];
    if(Math.max(d[1]-e[1],c[1]-f1[1])>.001){ B.quad(e,f1,c,d,(H(i*43+j,148)<.5?MAU:MAS).clone().lerp(TE,sporco)); }
    if(j===0) B.quad([a[0],0,a[2]],[d[0],0,d[2]],d,a,tinta);
    if(j===N-1) B.quad([c[0],0,c[2]],[b[0],0,b[2]],b,c,tinta); }
  B.lt=l0; }
function V_TIPO(){ return RV().TIPO; }
function emiliaRovina(B,casa){ var SETTI=[], r=RM.casuale(410), tel=RM.piccolo, i, x, h, z;
  prisma(B,SALA,0,casa?.03:.1,TERRA); if(casa) terraSala(B);                                                                                                              // la terra e le macerie sul pavimento: un metro
  for(i=0;i<11;i++){ x=-4+i*.83+r()*.4; z=-.85+1.7*r(); prato(B,x,z,.1045,.28+.3*r(),.2+.2*r(),r); }
  for(i=0;i<(tel?10:18);i++){ x=-4.2+8.6*r(); z=(i%3===0)?.95-.2*r():(i%3===1)?-1.05+.25*r():-.8+1.6*r(); mucchio(B,x,z,casa?.075:.095,.2+.25*r(),.14+.16*r(),.07+.14*r(),(i%2)?NUC:TERRA,r,i%4===0?1:i%5===0?2:0); }
  for(i=0;i<16;i++){ x=-4.2+i*.57; [-.55,.55].forEach(function(z){ var a=r(); if(a<.55) B.cilindro(.07,.07+.3*r()*r(),x+(r()-.5)*.08,.06,z,AFR,.063,tel?6:8); else if(a<.68) rocchio(B,x+.15*r(),z+(r()-.5)*.4,.1,.062,.25+.3*r(),AFR,r); }); }      // i monconi delle colonne di africano, in gran parte sepolti, e qualche fusto caduto
  muro(B,WN,-1.35,EE,-1.35,.14,0,cresta(r,EE-WN,.14,.8),TR,r);                                                                              // il muro nord, più basso (fino a 8-9 m)
  var cm=cresta(r,EE+4.9,.45,1.02); cm.vero=function(u){ var x=-4.9+u, h=.9+.05*(RV().onda(x*1.6,.5,66)-.5); [[-3.6,-2.9,.5],[-2.9,-2.75,1.06],[-.8,-.62,.55],[-.62,.12,.27],[.12,.3,.6],[2.05,2.2,1.05],[2.2,2.75,.46],[3.6,4.2,.7]].forEach(function(q){ if(x>=q[0]&&x<q[1]) h=q[2]; }); return h; }; cm.vero.liscio=true; if(!casa) delete cm.vero; muro(B,-4.9,1.3,EE-.02,1.3,casa?.14:.11,0,cm,MT,r);                                                                          // il muro di mattoni dietro le botteghe, a cima irregolare (6-12 m: SCHEMA, dura fino all'847)
  muro(B,EE-.12,-1.3,EE-.12,1.28,.22,0,cresta(r,2.6,.2,.7),TR,r);
  muro(B,-4.27,-1.31,-4.9,1.33,.2,0,cresta(r,2.7,.25,.85),TR,r);
  for(i=0;i<6;i++) (casa?MUTO:B).scatola(.5+.8*r(),.07,.07,-3.6+7.2*r(),.1,-.85+1.7*r(),CARB,r()*3.14);
  if(casa) crolloTetto(B);
  /* le botteghe: tramezzi di tufo alti verso il muro di dietro e calati verso il portico, sulla fronte qualche tratto e qualche porta con l'architrave */
  prisma(B,pianta(ZA+.06,ZT),0,.03,TERRA);
  var xe0=casa?.5:XA0, x00=xw(ZT)+.25, passo=(xe0-x00)/12;
  for(i=0;i<=12;i++){ x=x00+i*passo+(r()-.5)*.03; var h0=.3+.55*r(), h1=.05+.3*r(); (function(h0,h1){ var onda=cresta(r,.75,-.07,.07), hf=function(s){ return Math.max(.04,h0+(h1-h0)*s/.7+onda(s)); }, a=RV().h2(i,61), b=RV().h2(i,62), dov=.12+.42*a, giu=.05+.16*b;      // 27 dicembre 2026: i tramezzi calavano dritti e parevano dodici scale uguali; ora ognuno resta alto fino a dove si è rotto, poi scende in poco spazio
      if(casa){ dov=[.52,.08,.3,.66,.14,.04,.44,.2,.66,.1,.36,.06,.48][i]; giu=.06+.12*b; }      // 28 dicembre 2026 (tre giudici: «setti isolati, tutti di altezza simile»): chi resta alto per tutta la bottega, chi solo un moncone
      var alti=.24+.62*[.95,.4,.8,1,.3,.12,.9,.55,1,.25,.75,.15,.6][i]+.05*(b-.5), hT=casa?alti:h0*(.82+.3*b), hB=casa?.15+.1*b+.12*h1:h1; hf.spesso=casa?.118+.022*a:0; hf.tono=casa?[.9,.8,.94,.84,.76][i%5]:0; hf.vero=function(s){ var t=Math.max(0,Math.min(1,(s-dov)/giu)); t=t*t*(3-2*t); return Math.max(.05,hT+(hB-hT)*t+(RV().onda(s*4+i*3,.5,63)-.5)*.1); }; hf.tufo=!!casa; hf.calmo=true; SETTI.push([x,hf.vero(.03)]); muro(B,x,ZA+.05,x,ZT-.03,.09,0,hf,(i%4===1)?TUF3:TU,r); })(h0,h1); }
  for(i=0;i<12;i++){ x=x00+i*passo; var a=r();
    if(a<.24&&i>0){ B.scatola(.07,.34,.1,x+.1,0,ZT-.05,TR).scatola(.07,.34,.1,x+passo-.1,0,ZT-.05,TR).scatola(passo-.08,.065,.12,x+passo/2,.34,ZT-.05,TR2,(r()-.5)*.03); var cp=cresta(r,.12,.35,.55); cp.tufo=!!casa; muro(B,x+passo-.14,ZT-.05,x+passo-.02,ZT-.05,.09,0,cp,TU,r); }
    else if(a<.74){ var lw=passo*(.35+.6*r()); var cl=cresta(r,lw,.05,.4); cl.tufo=!!casa; muro(B,x+.04,ZT-.05,Math.min(xe0-.02,x+.04+lw),ZT-.05,.1,0,cl,TU,r); }
    if(r()<.6) mucchio(B,x+passo*(.3+.4*r()),ZA+.2+.4*r(),.025,.12+.12*r(),.1+.1*r(),.05+.09*r(),(i%2)?NUC:TU,r,i%5===2?1:0); }
  /* 28 dicembre 2026 (i giudici: «il fondo in mattoni è un telo piatto», «setti isolati»): sopra ogni setto il muro di mattoni porta la cicatrice di dove il setto saliva: una striscia di nucleo e, a corsi alterni, le teste dei blocchi rimasti murati. Quante e quanto sporgano è schema */
  if(casa){ var Hs=RV().h2, l5=B.lt; SETTI.forEach(function(S,i){ var xs5=S[0], j0=Math.max(2,Math.round(S[1]/.06)), hm=cm.vero(xs5+4.9)-.09-.10*Hs(i,501), y5, k5; if(xs5+.05>EE-.1) return;
      for(k5=j0;k5*.06+.06<hm&&k5<16;k5++){ y5=k5*.06; var lg=.045+.04*Hs(k5+i*17,502), of=(Hs(k5+i*17,503)-.5)*.02; B.lt=V_TIPO(); B.quad([xs5+of-lg,y5,1.3745],[xs5+of+lg,y5,1.3745],[xs5+of+lg,y5+.06,1.3745],[xs5+of-lg,y5+.06,1.3745],RV().NUCLEO[(k5+i)%4]); B.lt=l5;
        if((k5+i)%2&&Hs(k5+i*17,504)<.86||Hs(k5+i*17,505)<.16){ var wb=.05+.045*Hs(k5+i*17,506), sp5=.03+.075*Math.pow(Hs(k5+i*17,507),1.5)+(k5===j0?.03:0); B.scatola(wb,.056,sp5+.03,xs5+of*1.5,y5+.002,1.35+(sp5+.03)/2,(i%4===1)?TUF3:TUFR,(Hs(k5,508+i)-.5)*.08); } } });
    [[-3.45,.42,.05],[-.3,.5,.06],[3.1,.44,.05]].forEach(function(q,i){ monte(B,q[0],ZF+.13+.05*Hs(i,511),.006,q[1],.15+.04*Hs(i,512),q[2],1200+i); });
    for(var n=0;n<16;n++){ var gx=[-3.45,-.3,3.1][n%3]+(Hs(n,514)-.5)*(n<9?1.1:3), gz=ZF+.02+.27*Hs(n,515), gw=.035+.075*Hs(n,516)*Hs(n,517), gy=Math.max(.004,Y0*(1-(gz-ZF)/.297)); pezzo(B,gw*1.5,gw*(.5+.4*Hs(n,518)),gw,gx,gy+gw*.12,gz,n%3?TUFR:MA2,(Hs(n,519)-.5)*.5,Hs(n,520)*6.3,(Hs(n,521)-.5)*.5); }      // 28 dicembre 2026 (i giudici: «mucchi di cubi posati sopra»): blocchi sparsi e mezzi interrati
    SETTI.forEach(function(S,i){ if(i>11) return; monte(B,S[0]+passo*(.35+.3*Hs(i,530)),1.42+.05*Hs(i,531),.012,passo*(.3+.12*Hs(i,532)),.1+.06*Hs(i,533),.05+.09*Hs(i,534),1260+i); }); }
  /* portico: pavimento, gradini, colonnato di granito rosso su piedistalli di marmo, architrave; il tetto a una falda sta dove lo tiene la casa */
  var ltP=B.lt; B.lt=.37; if(casa) gradiniRotti(B,ZF,xw(ZF)+.04,XA0-.02,Y0); else gradini(B,ZF,xw(ZF)+.04,XA0-.02,Y0);      // 27 dicembre 2026, sera (i giudici: «la stessa chiazzatura sfocata»): lastre coi giunti, l'erba e i pezzi mancanti dei pavimenti lasciati; la misura delle lastre è schema
  prisma(B,pianta(ZT,ZF),0,Y0,MA);
  prisma(B,[[XA0,ZAV],[XA1+.07,ZAV],[XA1+.07,ZF],[XA0,ZF]],0,Y0,MA); B.lt=ltP;
  var r9=RM.casuale(4111); for(i=0;i<=12;i++){ x=x00+i*passo; [-1,1].forEach(function(s){ if(r9()<.3||(i===0&&s<0)||(i===12&&s>0)) return; mucchio(B,x+s*(.075+.03*r9()),ZA+.18+.42*r9(),.022,.05+.05*r9(),.11+.12*r9(),.03+.05*r9(),r9()<.6?TU:NUC,r9,r9()<.4?2:0); }); }      // ai piedi dei tramezzi il tufo che ne è caduto
  emiliaTestata(B);
  var xs=XA-.07, xe=XA0-.19, nc=23, pc=(xe-xs)/(nc-1), yd=Y0+.135, hc=.47, zc=ZF-.08;
  for(i=0;i<nc;i++){ x=xs+i*pc; B.scatola(.15,.024,.15,x,Y0,zc,MA2).scatola(.11,.092,.11,x,Y0+.022,zc,MA).scatola(.14,.024,.14,x,Y0+.112,zc,MA2);      // il piedistallo: plinto, dado, cimasa
    B.cilindro(.04,.022,x,yd,zc,MA,.028,tel?6:10); B.cilindro(.028,hc-.08,x,yd+.022,zc,GRANITO,.024,tel?6:10,true);                                  // base e fusto liscio di granito
    B.cilindro(.026,.042,x,yd+hc-.06,zc,MA,.046,tel?6:8); B.scatola(.095,.02,.095,x,yd+hc-.02,zc,MA); }                                            // capitello bianco e abaco
  B.scatola(xe-xs+.11,.052,.09,(xs+xe)/2,yd+hc,zc,MA2); B.scatola(xe-xs+.13,.024,.13,(xs+xe)/2,yd+hc+.05,zc+.01,MA);                                 // architrave e cornice
  var yt=yd+hc+.074;
  if(casa) falda(B,.42,xe+.06,yt-.006,ZF-.012,yt+.13,ZT-.02,r);
  var l0=B.lt; B.lt=-.52; for(x=xs+.15;x<(casa?.4:xe);x+=pc){ var a=r(); if(a<.55) continue; var lz=a<.75?.3+.2*r():ZF-ZT; var g=new THREE.BoxGeometry(.035,.035,lz); g.rotateX(a<.75?.5:.2); g.rotateY((r()-.5)*.25); g.translate(x+(r()-.5)*.08,yt+.066-(a<.75?.09:0),a<.75?ZT+lz/2:(ZF+ZT)/2-.04); (casa?MUTO:B).geo(g,P.legnoNudo); } B.lt=l0;      // le travi del tetto rimaste, qualcuna spezzata
  for(i=0;i<7;i++){ x=xs+(xe-xs)*r(); mucchio(B,x,ZT+.15+.3*r(),Y0-.004,.1+.14*r(),.08+.08*r(),.04+.06*r(),NUC,r,i%3===0?2:i%3===1?1:0); }
  /* l'avancorpo dorico in piedi: terrazza e attico come prima */
  emiliaAvancorpo(B);
  if(casa) emiliaCasa(B);
}
function emiliaAvancorpo(B){ var tel=RM.piccolo, NN=arco(), cx=(XA0+XA1)/2, cz=(ZF+ZAV)/2, pf=(XA1-XA0)/2, awF=pf-.135, awS=(ZAV-ZF)-.135, ah=.72, lt0=B.lt;
  B.dentro(cx,0,cz,0,function(B){
    arcataDritta(B,XA0-cx,ZAV-cz,XA1-cx,ZAV-cz,2,Y0,YA,awF,ah,T,MA2,NN,tel);
    arcataDritta(B,XA1-cx,ZAV-cz,XA1-cx,ZF-cz,1,Y0,YA,awS,ah,T,MA2,NN,tel);
    arcataDritta(B,XA0-cx,ZF-cz,XA0-cx,ZAV-cz,1,Y0,YA,awS,ah,T,MA2,NN,tel); });
  B.scatola(.0675,YA-Y0,T,XA0-.034,Y0,ZAV-T/2,MA2); B.scatola(.0675,YA-Y0,T,XA1+.034,Y0,ZAV-T/2,MA2);
  if(!tel) [XA0,cx,XA1].forEach(function(xx){ mezza(B,xx,ZAV,Y0+.02,YA-Y0-.034,.044,0,1); scanal(B,xx,ZAV,Y0+.02,YA-Y0-.034,.044,0,1); baseCapitello(B,xx,ZAV,Y0+.02,YA-.014,.044,0,1); });
  trabeazione2(B,XA0-.0675+.0036,XA1+.0675,ZAV,YA,pf,XA0);
  B.dentro(XA0-.0675,0,ZAV,0,function(B){ attico(B,XA1-XA0+.135,YT,YR,pf,.0675); });
  B.scatola(T,YR-YT,ZAV-ZF,XA1+.0675-T/2,YT,cz,MA).scatola(T,YR-YT,ZAV-ZF,XA0-.0675+T/2,YT,cz,MA);
  prisma(B,[[XA0,ZAV-T],[XA1+.0675-T,ZAV-T],[XA1+.0675-T,ZF-T],[XA0,ZF-T]],YA-.04,YT-.02,MA);
  B.lt=.3; prisma(B,[[XA0,ZAV-T-.01],[XA1+.0675-T-.01,ZAV-T-.01],[XA1+.0675-T-.01,ZF-T],[XA0,ZF-T]],YT-.02,YT,COCCIO); B.lt=lt0;
}
/* la casa dal 790: tufo giallo e peperino, due piani, nella metà est, oltre 30 m, con la fronte sul colonnato che le fa da portico; blocchi grossolani e pannelli a rilievo di marmo di recupero; tetto a una falda
   di tegole; un edificio piccolo con abside verso la Curia (SCHEMA: pianta, altezze, aperture). */
function emiliaCasa(B){ var x0=.5, x1=XA0-.1, zN=ZA+.04, zS=ZT-.02, hp=.34, hh=.64, i, x, r=RM.casuale(790);
  B.scatola(x1-x0,hh,.12,(x0+x1)/2,0,zS-.06,TUF3);                                                                                          // la fronte: tufo giallo
  [x0+.06,x0+1.25,x1-.06].forEach(function(xx){ var y=0, k=0; while(y<hh-.04){ var w=(k%2)?.1:.15; B.scatola(w,.07,.13,xx,y,zS-.055,PEP); y+=.072; k++; } });      // cantonali e un ammorsamento di peperino
  for(i=0;i<34;i++){ x=x0+.1+(x1-x0-.2)*r(); B.scatola(.09+.08*r(),.055,.012,x,.04+.54*r(),zS-.003,r()<.5?PEP:TU); }                        // conci di peperino sparsi nella fronte
  B.scatola(x1-x0,.05,.13,(x0+x1)/2,.006,zS-.025,PEP).scatola(x1-x0+.04,.035,.14,(x0+x1)/2,hp,zS-.01,PEP);                                    // zoccolo e fascia di piano
  B.sv=.02; B.mostra={s:.03,c:PEP,q:PEP}; B.aperture(x0+.1,zS,x1-.1,zS,5,.04,.27,.16,true); B.aperture(x0+.1,zS,x1-.1,zS,7,hp+.07,.18,.1,true); B.mostra=null; B.sv=0;
  for(i=0;i<4;i++) B.scatola(.15,.11,.02,x0+.5+i*1.0,hp+.11,zS+.008,MA).scatola(.11,.07,.012,x0+.5+i*1.0,hp+.13,zS+.02,MA2);                 // pannelli di marmo di recupero murati nella fronte
  B.scatola(x1-x0,hh,.1,(x0+x1)/2,0,zN+.05,TUF3).scatola(.1,hh,zS-zN,x0+.05,0,(zN+zS)/2,TUF3).scatola(.1,hh,zS-zN,x1-.05,0,(zN+zS)/2,TUF3);
  falda(B,x0-.06,x1+.06,hh+.012,zS+.11,hh+.22,zN,r);                                                                                        // tetto di tegole a una falda
  B.tri([x0,hh,zS],[x0,hh+.19,zN],[x0,hh,zN],TUF3); B.tri([x1,hh,zS],[x1,hh,zN],[x1,hh+.19,zN],TUF3);
  /* piccolo edificio con abside verso la Curia */
  var ax=-3.7, aw=.7, az0=ZA+.06, az1=ZT-.05, l0=B.lt;
  B.scatola(aw,.46,az1-az0,ax,0,(az0+az1)/2,TUF3); B.lt=-.52; B.falde(aw+.1,.14,az1-az0+.1,ax,.46,(az0+az1)/2,COPPI,0,TUF3); B.lt=l0;
  B.geo(new THREE.CylinderGeometry(.3,.3,.41,10,1,false,PI,PI).translate(ax-aw/2,.205,(az0+az1)/2),TUF3);
  B.lt=-.52; B.cono(.32,.18,ax-aw/2,.41,(az0+az1)/2,COPPI,10); B.lt=l0;
}

/* ======================================================================== GIULIA ======================================================================== */
var GXW=-4.9, GXE=5.3, GXC=.2, GL=GXE-GXW, ZN=-2.33, ZS=2.57, G0=.12, GA=G0+.82, GT=G0+1.06, GU=GT+.72, GUT=GT+.88, GG=G0+2.58, GC=G0+3.0, GZ1=ZN+.75, CZ0=-.83, CZ1=.97, CX0=GXC-4.1, CX1=GXC+4.1;
var GXA=GXW+.07, GXB=GXE-.07, GNB=17, GPAS=(GXB-GXA)/GNB;
/* trabeazione ionica liscia (piano alto): architrave a tre fasce, fregio, cornice con dentelli da vicino; sistema locale come trabeazione(): x da 0 a L, faccia a z=0 */
function trabIonica(B,L,y){ B.scatola(L,.05,T,L/2,y,-T/2,MA); B.scatola(L,.05,T-.02,L/2,y+.046,-(T-.02)/2-.004,MET); B.scatola(L+.05,.06,T+.06,L/2,y+.092,-(T+.06)/2+.05,MA);
  if(RM.telDef||RM.piccolo) return; B.fine(function(B){ var i, n=Math.floor(L/.036); for(i=0;i<n;i++) B.scatola(.02,.016,.018,.02+i*.036,y+.078,.004,MA); B.scatola(L,.006,.01,L/2,y+.05,-.002,OMB); }); }
function giulia(B,rov){
  var tel=RM.piccolo, NN=arco(), i, x, z, r=RM.casuale(416), lt0=B.lt, pas=GPAS, aw=pas-.13, ah=.72, XM=(GXW+GXE)/2;
  var nonsta=rov?11:GNB;                                                                                                                 // bacini di facciata in piedi: nella rovina le undici campate a ovest (27 dicembre 2026; prima sette). Le fonti non dicono quando caddero; le vedute del Cinquecento mostrano rovine ancora alte sette secoli dopo, e il fascicolo (rovine-vere.md, S5 e S6) conclude che nell'800 i crolli erano pochi: quanto resta è schema
  prisma(B,[[GXW,ZS],[GXE,ZS],[GXE,ZN],[GXW,ZN]],0,G0,MA);                                                                             // il pavimento
  /* i gradini verso la via Sacra: sette nella metà est, uno solo a ovest (Platner e Ashby) */
  for(i=0;i<7;i++){ var h=(7-i)*.0170; if(h>G0) h=G0; prisma(B,[[2.4,ZN-.03*i],[GXE-.01,ZN-.03*i],[GXE-.01,ZN-.03*(i+1)],[2.4,ZN-.03*(i+1)]].map(function(p){ return [p[0],p[1]]; }).reverse(),0,h,MA); }
  prisma(B,[[GXW,ZN],[2.39,ZN],[2.39,ZN-.03],[GXW,ZN-.03]].reverse(),0,.017,MA);
  /* la facciata: ordine dorico di marmo, mezze colonne di 92 cm, 17 campate */
  var nb=rov?nonsta:GNB;
  arcataDritta(B,GXA,ZN,GXA+nb*pas,ZN,nb,G0,GA,aw,ah,T,MA2,NN,tel);
  B.scatola(.065,GA-G0,T,GXA-.033,G0,ZN-T/2,MA2); if(!rov) B.scatola(.065,GA-G0,T,GXB+.033,G0,ZN-T/2,MA2);
  var xe=GXA+nb*pas;
  if(!tel){ for(i=0;i<=nb;i++){ x=GXA+pas*i; mezza(B,x,ZN,G0+.02,GA-G0-.034,.046,0,-1); scanal(B,x,ZN,G0+.02,GA-G0-.034,.046,0,-1); baseCapitello(B,x,ZN,G0+.02,GA-.014,.046,0,-1); } }
  /* nella rovina la trabeazione manca su due campate, coi bordi diritti; il blocco di cornice è a terra davanti (rovine-vere.md, S6: quali campate è schema) */
  var VIA=[3,8], tratti=!rov?[[GXA-.07,xe+.07]]:[[GXA-.07,GXA+pas*VIA[0]+.02],[GXA+pas*(VIA[0]+1)-.03,GXA+pas*VIA[1]+.05],[GXA+pas*(VIA[1]+1)+.015,xe+.07]];
  tratti.forEach(function(q){ B.dentro(q[1],GA,ZN,PI,function(B){ trabeazione(B,q[1]-q[0],0,pas,q[1]<xe?0:.07); }); });
  B.fine(function(B){ for(i=0;i<nb;i++){ var xi=GXA+pas*i; B.scatola(.15,.018,.034,xi,G0+.47,ZN-.004,MA).scatola(.15,.018,.034,xi+pas,G0+.47,ZN-.004,MA); } });
  /* i lati corti, otto campate per lato */
  var p2=(ZS-ZN-.08)/8, aw2=p2-.13;
  arcataDritta(B,GXW,ZN+.04,GXW,ZS-.04,8,G0,GA,aw2,ah,T,MA2,NN,tel); if(!rov) arcataDritta(B,GXE,ZN+.04,GXE,ZS-.04,8,G0,GA,aw2,ah,T,MA2,NN,tel);
  if(!tel){ for(i=0;i<=8;i++){ z=ZN+.04+p2*i; mezza(B,GXW,z,G0+.02,GA-G0-.034,.046,-1,0); if(!rov) mezza(B,GXE,z,G0+.02,GA-G0-.034,.046,1,0); } }
  B.dentro(GXW,GA-.0036,ZN+.04,-PI/2,function(B){ trabeazione(B,ZS-ZN-.08,0,0,0); }); if(!rov) B.dentro(GXE,GA-.0036,ZS-.04,PI/2,function(B){ trabeazione(B,ZS-ZN-.08,0,0,0); });
  /* i pilastri della seconda fila, le tabernae a sud, i solai; terrazza di cocciopesto davanti al piano alto */
  var fs=tel?2:1, px=[]; for(i=0;i<=GNB;i+=fs) px.push(GXA+pas*i);
  px.forEach(function(xx){ if(!rov||xx<xe+.01) B.scatola(.13,rov&&xx>GXA+(nonsta-2)*pas-.01?GT-.05-G0:GU-G0+.1,.12,xx,G0,GZ1,MA2); });      // nella rovina, oltre le arcate di sopra, il pilastro finisce nel solaio: prima spuntava come un parallelepipedo bianco (27 dicembre 2026)
  if(!rov){
  B.scatola(GL-2*T,GA-G0-.02,.1,XM,G0,ZS-.05,TU).scatola(GL-2*T,GT-GA+.02,.1,XM,GA-.02,ZS-.05,MA);                                       // la parete sud, di tufo in basso con le tabernae
  B.sv=.02; B.mostra={s:.03,c:MA,q:MA}; B.aperture(GXW+.3,ZS,GXE-.3,ZS,18,G0,.34,.22,true); B.mostra=null; B.sv=0;
  /* 26 dicembre 2026 (dalla piazza, dietro gli archi, si vedeva un muro bruno e piatto in pieno sole): la sala aveva cinque navate, con le file di pilastri sotto la navata alta e la navatella sud; più si entra meno luce arriva */
  if(!tel) [[CZ0,.62],[CZ1,.46],[ZS-.75,.36]].forEach(function(q){ var cq=MA2.clone().multiplyScalar(q[1]); px.forEach(function(xx){ B.scatola(.13,GA-G0,.12,xx,G0,q[0],cq); }); });
  B.scatola(GL-2*T-.02,GA-G0-.04,.004,XM,G0+.004,ZS-.108,TU.clone().multiplyScalar(.34));
  }
  var sol=rov?[GXW,GXA+nb*pas+.07]:[GXW,GXE];
  var fette=!rov?[[sol[0]+T,sol[1]-T,ZN+T]]:[[sol[0]+T,tratti[0][1],ZN+T],[tratti[0][1],tratti[1][0],ZN+T+.2],[tratti[1][0],tratti[1][1],ZN+T],[tratti[1][1],tratti[2][0],ZN+T+.24],[tratti[2][0],sol[1]-T,ZN+T]];
  fette.forEach(function(q){ prisma(B,[[q[0],GZ1],[q[1],GZ1],[q[1],q[2]],[q[0],q[2]]],GA-.04,GT-.02,MA); B.lt=.3; prisma(B,[[q[0],GZ1],[q[1],GZ1],[q[1],q[2]],[q[0],q[2]]],GT-.02,GT,COCCIO); B.lt=lt0; });
  tratti.forEach(function(q){ var q1=rov?q[1]:xe+.14; B.scatola(q1-q[0],.07,.03,(q[0]+q1)/2,GT,ZN+.03,MA); });                  // parapetto basso della terrazza
  /* piano alto arretrato di una campata: archi dorici-ionici con lesene ioniche, sulla seconda fila (IPOTESI, detta in scheda) */
  var u0=GXA+pas, nu=rov?Math.max(0,nonsta-3):GNB-2;
  if(nu>0){
    arcataDritta(B,u0,GZ1,u0+nu*pas,GZ1,nu,GT,GU,aw,.66,T,MA2,NN,tel);
    if(!tel){ for(i=0;i<=nu;i++){ x=u0+pas*i; B.scatola(.085,GU-GT-.04,.03,x,GT+.0,GZ1-.015,MA); B.fine(function(B){ B.scatola(.12,.02,.04,x,GU-.058,GZ1-.02,MA).scatola(.014,.02,.02,x-.05,GU-.06,GZ1-.04,MA).scatola(.014,.02,.02,x+.05,GU-.06,GZ1-.04,MA); }); } }
    B.dentro(u0+nu*pas+.065,GU,GZ1,PI,function(B){ trabIonica(B,nu*pas+.13,0); });
    B.scatola(.065,GU-GT,T,u0-.033,GT,GZ1-T/2,MA2); B.scatola(.065,GU-GT,T,u0+nu*pas+.033,GT,GZ1-T/2,MA2);
  }
  if(!rov){
    /* il tetto del piano alto, la navata alta con le finestre e il tetto di legno (circa 25,8 m alla gronda, circa 30 al colmo: ORDINE DI GRANDEZZA, detto in scheda) */
    /* 26 dicembre 2026 (i giudici: «il piano alto è una parete cieca»): gli archi del piano alto erano tappati a filo dal pieno della navatella; ora dietro c'è la galleria, profonda 4,2 m */
    var gz=GZ1+.42; B.lt=.3; prisma(B,[[GXW+T,CZ0],[GXE-T,CZ0],[GXE-T,gz],[GXW+T,gz]],GT-.02,GUT-.02,MA); prisma(B,[[u0-.02,gz],[u0+nu*pas+.02,gz],[u0+nu*pas+.02,GZ1+.004],[u0-.02,GZ1+.004]],GT-.02,GT-.004,COCCIO); prisma(B,[[u0-.02,gz],[u0+nu*pas+.02,gz],[u0+nu*pas+.02,GZ1+.004],[u0-.02,GZ1+.004]],GU+.002,GUT-.02,MA.clone().multiplyScalar(.42));      // la volta della galleria: solo luce di rimbalzo
    B.lt=lt0; if(!tel) B.scatola(nu*pas+.03,GU-GT-.01,.004,u0+nu*pas/2,GT+.002,gz-.0035,MA2.clone().multiplyScalar(.5));      // il muro di fondo della galleria sta nell'ombra (la luce della scena non sa che è al coperto)
    [[GXW+T,u0-.004],[u0+nu*pas+.004,GXE-T]].forEach(function(q){ prisma(B,[[q[0],gz],[q[1],gz],[q[1],GZ1],[q[0],GZ1]],GT-.02,GUT-.02,MA); });
    prisma(B,[[GXW+T,ZS-T],[GXE-T,ZS-T],[GXE-T,CZ1],[GXW+T,CZ1]],GT-.02,GUT-.02,TU);
    [[GXW+T,CX0],[CX1,GXE-T]].forEach(function(q){ prisma(B,[[q[0],CZ1],[q[1],CZ1],[q[1],CZ0],[q[0],CZ0]],GT-.02,GUT-.02,MA); });
    B.lt=.3; prisma(B,[[GXW+T,CZ0],[GXE-T,CZ0],[GXE-T,GZ1],[GXW+T,GZ1]],GUT-.02,GUT,COCCIO); prisma(B,[[GXW+T,ZS-T],[GXE-T,ZS-T],[GXE-T,CZ1],[GXW+T,CZ1]],GUT-.02,GUT,COCCIO); [[GXW+T,CX0],[CX1,GXE-T]].forEach(function(q){ prisma(B,[[q[0],CZ1],[q[1],CZ1],[q[1],CZ0],[q[0],CZ0]],GUT-.02,GUT,COCCIO); }); B.lt=lt0;
    prisma(B,[[CX0,CZ1],[CX1,CZ1],[CX1,CZ0],[CX0,CZ0]],GUT-.1,GG,MA);
    B.sv=.02; B.mostra={s:.03,c:MA,q:MA}; B.aperture(CX1-.2,CZ0,CX0+.2,CZ0,14,GUT+.18,.34,.24,true); B.aperture(CX0+.2,CZ1,CX1-.2,CZ1,14,GUT+.18,.34,.24,true); B.aperture(GXW+.3,ZS-T,GXE-.3,ZS-T,17,GT+.26,.36,.2,true); B.mostra=null; B.sv=0;
    B.scatola(CX1-CX0+.1,.025,.07,GXC,GG-.07,CZ0-.03,MA).scatola(CX1-CX0+.1,.025,.07,GXC,GG-.07,CZ1+.03,MA);
    B.falde(CX1-CX0+.16,GC-GG,CZ1-CZ0+.2,GXC,GG,(CZ0+CZ1)/2,COPPI,0,MA);
  }
  if(rov){ var rp=RM.casuale(283), c1=cresta(rp,6,GT+.42,GT+.72), su=function(x){ return c1(x+5); }, u1=u0+nu*pas;      // oltre le arcate intere il piano alto si rompe: un arco a metà, un pilastro, un attacco
      moncone(B,u1+.01,GZ1,GT,.14,T,.72,MT,rp,true); arcata(B,u1,u1+pas,GZ1,GT+.3,.13,T*.9,0,.62,function(){ return GT+.74; },MT,rp);
      moncone(B,u1+pas,GZ1,GT,.13,T,.2+.1*rp(),MT,rp);
      B.recinto=function(px,pz){ return Math.min(px-GXW-.1,xe+.05-px,pz-ZN-T,GZ1-pz); };
      for(i=0;i<7;i++) mucchio(B,u1+pas*(.3+1.6*rp()),ZN+.2+.45*rp(),GT-.004,.1+.14*rp(),.08+.1*rp(),.05+.08*rp(),(i%2)?NUC:MA2,rp,i%3===0?2:0);
      /* il capo rotto delle campate in piedi (26 dicembre 2026; l'utente: «Come si tiene in piedi questa rovina?»): il solaio finiva nel vuoto, senza il pilastro della seconda fila né l'arco di traverso. Ora posa su tutti e due, come le altre campate; sull'orlo restano pezzi del nucleo. Quanto ne resti è schema */
      B.dentro(xe,0,0,-PI/2,function(B){ arcata(B,ZN+T/2,GZ1,0,G0+.47,.12,.125,0,1,function(){ return G0+.8; },MT,rp); });
      for(i=0;i<5;i++) moncone(B,xe+.005+.02*rp(),ZN+T+.07+i*.13,GA-.05,.11+.05*rp(),.125,.13+.17*rp(),i%2?NUC:MT,rp);
      giuliaRovina(B,nonsta,xe); B.recinto=null; }
  return B;
}
/* Che cosa resta (fascicolo): sala senza tetto, pilastri di mattoni a varie altezze, fronte in parte in piedi (le campate di ovest), chiesa di Santa Maria nel corridoio ovest, calcara e botteghe sul pavimento, terra ed erba.
   Come è rotto è schema: tre attacchi d'arco e due archi interi nelle file interne, spicchi delle volte dei corridoi (volte a stucco nel fascicolo) attaccati al muro di fondo, macerie ai piedi. */
/* la terra portata dal vento e dalle piogge sopra un pavimento: piana in mezzo, agli orli si assottiglia fino a sparire lungo una linea mossa */
function terraSopra(B,x0,z0,x1,z1,y,h,col,s){ var tel=RM.piccolo||RM.telDef, l0=B.lt, ps=tel?.28:.12, I=[], E=[], M=[], q, k, V=RV(), ang=[[x0,z1],[x1,z1],[x1,z0],[x0,z0]], cx=(x0+x1)/2, cz=(z0+z1)/2; B.lt=0;      // tipo 0: prende l'erba e le chiazze dei piani lasciati (col tipo 2 era una distesa bruna)
  for(q=0;q<4;q++){ var a=ang[q], b=ang[(q+1)%4], L=Math.hypot(b[0]-a[0],b[1]-a[1]), n=Math.round(L/ps), ux=(b[0]-a[0])/L, uz=(b[1]-a[1])/L, nx=uz, nz=-ux; if((cx-a[0])*nx+(cz-a[1])*nz<0){ nx=-nx; nz=-nz; }
    for(k=0;k<n;k++){ var t=k/n*L, m=Math.min(t,L-t), d=.02+.26*V.onda(t*2.1+q*9,.5,s)+.1*V.onda(t*8+q*5,.5,s+1), d2=d+.12+.16*V.onda(t*3+q*4,.5,s+2), f=function(o){ var px=a[0]+ux*t+nx*o, pz=a[1]+uz*t+nz*o; if(m<o){ var r=o-m; if(t<L/2){ px+=ux*r; pz+=uz*r; } else { px-=ux*r; pz-=uz*r; } } return [px,pz]; };
      E.push(f(d)); M.push(f((d+d2)/2)); I.push(f(d2+.05)); } }
  var N=E.length, j; for(k=0;k<N;k++){ j=(k+1)%N; var P=function(p,yy){ return [p[0],yy,p[1]]; };
    B.quad(P(E[k],y-.004),P(E[j],y-.004),P(M[j],y+h*.62),P(M[k],y+h*.62),col); B.quad(P(M[k],y+h*.62),P(M[j],y+h*.62),P(I[j],y+h),P(I[k],y+h),col);
    B.tri(P(I[k],y+h),P(I[j],y+h),[Math.max(x0+1.2,Math.min(x1-1.2,(I[k][0]+I[j][0])/2)),y+h,cz],col);
    if(Math.abs(Math.max(x0+1.2,Math.min(x1-1.2,(I[k][0]+I[j][0])/2))-Math.max(x0+1.2,Math.min(x1-1.2,(I[j][0]+I[(j+1)%N][0])/2)))>1e-5) B.tri([Math.max(x0+1.2,Math.min(x1-1.2,(I[k][0]+I[j][0])/2)),y+h,cz],P(I[j],y+h),[Math.max(x0+1.2,Math.min(x1-1.2,(I[j][0]+I[(j+1)%N][0])/2)),y+h,cz],col); }
  B.lt=l0; }
/* un ventaglio di terra e calcinacci sceso da un orlo: alto contro il gradino, si allarga e muore sulla strada */
function frana(B,x,w,za,zb,ya,yb,s,col){ var tel=RM.piccolo||RM.telDef, l0=B.lt, n=tel?6:12, m=tel?3:6, V=RV(), G=[], i, k; B.lt=2.25;
  for(k=0;k<=m;k++){ G.push([]); for(i=0;i<=n;i++){ var v=k/m, u=i/n*2-1, lar=w*(.55+.6*v)*(1+.25*(V.onda(v*3+1,u>0?1.5:4.5,s)-.5)), px=x+u*lar+.03*(V.onda(u*4,v*4,s+1)-.5), pz=za+(zb-za)*v, prof=Math.max(0,1-u*u), y=yb+(ya-yb)*Math.pow(1-v,1.25)*(.35+.65*prof)+.03*(V.onda(u*5+3,v*5,s+2)-.4)*prof*(1-v*.6); if(i===0||i===n||k===m) y=(k<=m*.45?ya-.034-(ya-yb)*v*1.1:yb)-.006; G[k].push([px,Math.max(yb-.008,y),pz]); } }
  for(k=0;k<m;k++) for(i=0;i<n;i++){ B.quad(G[k][i],G[k][i+1],G[k+1][i+1],G[k+1][i],col); }
  B.lt=l0; var P0=P?P.travertino:col; if(!tel) for(i=0;i<9;i++){ var a=V.h2(i,s+5)*2-1, b=.25+.75*V.h2(i,s+6), e=.018+.04*Math.pow(V.h2(i,s+7),2); RM.sassoRotto&&RM.sassoRotto(B,x+a*w*(.5+.5*b),yb+(ya-yb)*Math.pow(1-b,1.25)*.7+e*.15,za+(zb-za)*b,e*1.5,e*.8,e,V.h2(i,s+8)*6,.2,.15,i%3?P0:MT,s*9+i); } }
/* ---------- i crolli a forme grandi (27 dicembre 2026, sera) ----------
   Tutti i numeri a caso vengono da RV().h2 con semi propri: il filo della città e quello del resto delle basiliche non si toccano. */
/* un cumulo continuo contro il piede di un muro: a, b i capi [x,z] sull'asse del muro, lato -1 o 1, hm altezza di base, picchi [[u,h]] le rotture (u dal capo a), W quanto si allarga */
function cordone(B,a,b,lato,y0,hm,W,picchi,s,sodo){ var V=RV(), H=V.h2, tl=!!(RM.piccolo||RM.telDef), dx=b[0]-a[0], dz=b[1]-a[1], L=Math.hypot(dx,dz); if(L<.1) return; var ux=dx/L, uz=dz/L, nx=-uz*lato, nz=ux*lato, n=Math.max(3,Math.round(L/(tl?.24:.15))), F=[0,.22,.45,.72,1], pos=[], col=[], ind=[], l0=B.lt, i, k, c=new THREE.Color();
  var TE=RM.col(0x83745f), SU=RM.col(0x968973), MAl=RM.col(0x9b9485), MAT=RM.col(0x8f6a52), ER=RM.col(0x73764f);
  function alta(u){ var h=hm*(.45+1.1*V.onda(u*2.3,.5,s)); (picchi||[]).forEach(function(p){ var d=(u-p[0])/.34; h+=p[1]*Math.exp(-d*d); }); return h*Math.min(1,.2+Math.min(u,L-u)/.22); }
  for(i=0;i<=n;i++){ var u=L*i/n, h=alta(u), w=W*(.6+.8*V.onda(u*3.1,.5,s+1))+h*.8;
    for(k=0;k<F.length;k++){ var f=F[k], o=f*w*Math.min(1,.3+Math.min(u,L-u)/.3), y=k===F.length-1?y0-.025:y0+h*Math.pow(1-f,1.15)+(k?(H(i*7+k,s+2)-.5)*.028:0), ju=(k&&i>0&&i<n)?(H(i+k*31,s+3)-.5)*.045:0;
      pos.push(a[0]+ux*(u+ju)+nx*o,y,a[1]+uz*(u+ju)+nz*o);
      var m=H(i*13+k*5,s+4), q=V.onda(u*6,k*.9,s+5); c.copy(TE).lerp(SU,q); if(m<.16) c.lerp(MAl,.7); else if(m<.3) c.lerp(MAT,.65); else if(k>2&&m<.6) c.lerp(ER,.55); col.push(c.r,c.g,c.b); } }
  var R=F.length; for(i=0;i<n;i++) for(k=0;k<R-1;k++){ var A=i*R+k, C=(i+1)*R+k; if(lato>0) ind.push(A,A+1,C+1,A,C+1,C); else ind.push(A,C+1,A+1,A,C,C+1); }
  var g=new THREE.BufferGeometry(); g.setAttribute('position',new THREE.Float32BufferAttribute(pos,3)); g.setAttribute('color',new THREE.Float32BufferAttribute(col,3)); g.setIndex(ind); g.computeVertexNormals(); var g2=g.toNonIndexed(); g.dispose(); B.lt=2.25; B.geo(g2,TE);
  /* mattoni e scaglie che affiorano */
  var np=Math.round(L/(tl?.32:.16)); B.lt=.4795; for(i=0;i<np;i++){ var u2=L*(i+H(i,s+6))/np, f2=.1+.75*H(i,s+7), h2_=alta(u2), w2=W*(.6+.8*V.onda(u2*3.1,.5,s+1))+h2_*.8, big=H(i,s+8)<.14, e=big?.07+.04*H(i,s+9):.028+.026*H(i,s+9), m2=H(i,s+10);
    pezzo(B,e*1.5,e*(big?.75:.45),e,a[0]+ux*u2+nx*f2*w2,y0+h2_*Math.pow(1-f2,1.15)+e*.12,a[1]+uz*u2+nz*f2*w2,m2<.4?MT2:m2<.55?MT:m2<.82?NUC:m2<.92?MALTA_G:TRB,(H(i,s+11)-.5)*.9,H(i,s+12)*6.3,(H(i,s+13)-.5)*.9); }
  B.lt=l0; }
/* un monte di terra e macerie sotto un pezzo caduto: tondo, storto, con l'orlo che entra nel suolo */
function monte(B,x,z,y0,rx,rz,h,s){ var V=RV(), H=V.h2, tl=!!(RM.piccolo||RM.telDef), n=tl?11:18, F=[0,.35,.66,.88,1.12], pos=[], col=[], ind=[], c=new THREE.Color(), l0=B.lt, i, k;
  var TE=RM.col(0x83745f), SU=RM.col(0x9b8c74), MAl=RM.col(0xa39c8d), MAT=RM.col(0x8f6a52), ER=RM.col(0x6f744a);
  for(k=0;k<F.length;k++) for(i=0;i<n;i++){ var a=(i+(k%2)*.5)/n*6.2832, f=F[k]*(k?.8+.4*H(i+k*17,s):0), y=k===F.length-1?y0-.02:y0+h*(1-Math.pow(F[k],1.4)*.85)+(H(i*5+k,s+1)-.5)*h*.35;
    pos.push(x+Math.cos(a)*rx*f,y,z+Math.sin(a)*rz*f); var m=H(i*13+k*5,s+2); c.copy(TE).lerp(SU,H(i+k*29,s+3)); if(m<.18) c.lerp(MAl,.75); else if(m<.34) c.lerp(MAT,.7); else if(k>2&&m<.6) c.lerp(ER,.5); col.push(c.r,c.g,c.b); }
  for(k=0;k<F.length-1;k++) for(i=0;i<n;i++){ var j=(i+1)%n, A=k*n+i, Bn=k*n+j, C=A+n, D=Bn+n; if(k%2) ind.push(A,D,C,A,Bn,D); else ind.push(A,Bn,C,Bn,D,C); }
  var g=new THREE.BufferGeometry(); g.setAttribute('position',new THREE.Float32BufferAttribute(pos,3)); g.setAttribute('color',new THREE.Float32BufferAttribute(col,3)); g.setIndex(ind); g.computeVertexNormals(); var g2=g.toNonIndexed(); g.dispose(); B.lt=2.25; B.geo(g2,TE);
  B.lt=.4795; for(i=0;i<(tl?9:20);i++){ var a2=6.3*H(i,s+4), d=.25+.75*H(i,s+5), e=.03+.045*Math.pow(H(i,s+6),2), m2=H(i,s+7); pezzo(B,e*1.5,e*.6,e,x+Math.cos(a2)*rx*d,y0+h*(1-Math.pow(d,1.4)*.85)+e*.1,z+Math.sin(a2)*rz*d,m2<.45?MT2:m2<.6?MT:m2<.85?NUC:MALTA_G,(H(i,s+8)-.5),H(i,s+9)*6.3,(H(i,s+10)-.5)); }
  B.lt=l0; }
/* la terna che porta un pezzo caduto dal suo sistema a quello dell'edificio */
function posa(x,y,z,ry,rx,rz){ var M=new THREE.Matrix4().makeRotationFromEuler(new THREE.Euler(rx,ry,rz,'YXZ')), v=new THREE.Vector3(); return function(a,b,c){ v.set(a,b,c).applyMatrix4(M); return [x+v.x,y+v.y,z+v.z]; }; }
function sei(B,P,q,col){ var F=[[0,3,2,1],[4,5,6,7],[0,1,5,4],[2,3,7,6],[1,2,6,5],[0,4,7,3]], V=q.map(function(p){ return P(p[0],p[1],p[2]); }); F.forEach(function(f){ B.quad(V[f[0]],V[f[1]],V[f[2]],V[f[3]],col); }); }
function cassa(B,P,x0,x1,y0,y1,z0,z1,col){ sei(B,P,[[x0,y0,z0],[x1,y0,z0],[x1,y1,z0],[x0,y1,z0],[x0,y0,z1],[x1,y0,z1],[x1,y1,z1],[x0,y1,z1]],col); }
/* un pezzo d'arco caduto: i mattoni a raggio, con la malta in mezzo, e sopra il calcestruzzo del muro rotto a sbalzi */
function arcoCaduto(B,x,y,z,ry,rx,R,ap,d,s){ var V=RV(), H=V.h2, P=posa(x,y,z,ry,rx,0), n=Math.max(6,Math.round(ap*R/.0125)), nN=Math.max(6,Math.round(ap*R/.05)), k, l0=B.lt;
  function pt(t,rr,w){ return [rr*Math.cos(t)-R*Math.cos(ap/2)*0, rr*Math.sin(t)-R*.8, w]; }
  function spicchio(t0,t1,r0,r1a,r1b,col,w0,w1){ if(w0===undefined){ w0=-d/2; w1=d/2; } sei(B,P,[pt(t0,r0,w0),pt(t1,r0,w0),pt(t1,r1b,w0),pt(t0,r1a,w0),pt(t0,r0,w1),pt(t1,r0,w1),pt(t1,r1b,w1),pt(t0,r1a,w1)],col); }
  var t00=1.5708-ap/2; for(k=0;k<n;k++){ var t0=t00+ap*k/n, t1=t00+ap*(k+1)/n, tm=t0+(t1-t0)*.84, h=H(k,s), e=H(k,s+5), o=(k<3||k>n-4)?.03*H(k,s+6):0; B.lt=.4865; for(var j=0,w0=-d/2;w0<d/2-.004&&j<5;j++){ var w1=Math.min(d/2,-d/2+(j+(k%2?.5:1))*.059), hj=H(k*7+j,s+8); if(d/2-w1<.012) w1=d/2; if(hj>.035) spicchio(t0,tm,R+.0035*hj*hj+o,R+.07,R+.07,hj<.38?MT:hj<.66?MT2:hj<.84?MT4:MT3,w0,w1-.0015); w0=w1; } if(k%4===0) spicchio(t0,t00+ap*Math.min(n,k+4)/n,R+.0055+(k<4||k>n-5?.03:0),R+.066,R+.066,MALTA_R,-d/2+.003,d/2-.003);
  }
  B.lt=V.TIPO; for(k=0;k<nN;k++) if(H(k,s+3)>.12) spicchio(t00+ap*k/nN,t00+ap*(k+1.02)/nN,R+.07,R+.1+.09*H(k,s+1),R+.1+.09*H(k+1,s+1),V.NUCLEO[k%4]);
  B.lt=l0; }
/* un tratto di pilastro o di muro di mattoni caduto intero: i corsi di cortina ormai di taglio, il nucleo alle rotture. lx lungo il pezzo, ly alto, lz spesso */
function trattoCaduto(B,x,y,z,ry,rx,rz,lx,ly,lz,s){ var V=RV(), H=V.h2, P=posa(x,y,z,ry,rx,rz), tl=!!(RM.piccolo||RM.telDef), n=Math.round(lx/(tl?.03:.0095)), k, l0=B.lt, m=3, j;
  function fin(f){ return .5+.5*Math.min(1,f/.12+.35*H(Math.floor(f*n/3),s+1)); }      // verso le due rotture il pezzo si assottiglia
  B.lt=.4865;
  for(k=0;k<n;k++){ var a=-lx/2+lx*k/n, b=a+lx/n*(tl?1:.68), q=Math.min(k,n-1-k)/n, e=fin(q), zz=-lz/2, z1;
    for(j=0;j<m;j++){ z1=j===m-1?lz/2:-lz/2+lz*(j+.75+.5*H(k*3+j,s+6))/m; var h=H(k*5+j,s), cl=h<.4?MT:h<.7?MT2:h<.85?MT4:MT3; if(!(q<.05&&H(j*3+Math.floor(k/2),s+2)<.45)) cassa(B,P,a,b,-ly/2,-ly/2+ly*Math.min(1,e+.03*H(k*7+j,s+7)),zz,z1-.0016,cl); zz=z1; } if(!tl&&q>.04) cassa(B,P,b,a+lx/n,-ly/2+.0012,-ly/2+ly*e-.0012,-lz/2+.0012,lz/2-.0012,MALTA_R); }
  B.lt=V.TIPO; for(j=0;j<14;j++){ var w=.03+.04*H(j,s+3), ex=(j%2?1:-1)*(lx/2-.02), yz=(H(j,s+4)-.5)*ly*.8, zc=(H(j,s+5)-.5)*lz*.8; cassa(B,P,ex-w*.7,ex+w*.6,yz-w/2,yz+w/2,zc-w/2,zc+w/2,V.NUCLEO[j%4]); }
  B.lt=l0; }
/* il muro di fondo della Giulia: due paramenti di conci affiancati che si rompono in punti diversi, la breccia con un bordo diritto e uno a blocchi, e dietro i tramezzi dei vani di tufo («retro con vani in tufo», Platner e Ashby).
   Quanti vani, dove cadano le brecce e quanto resti: schema */
function giuliaFondo(B){ var V=RV(), H=V.h2, x0=GXW+.25, x1=GXE-.25, zA=ZS-.452, zB=ZS-.38, k;
  function profilo(F){ var f=function(u){ var x=x0+u, h=.9+.08*V.onda(x*.9,.5,81); F.forEach(function(q){ if(x>=q[0]&&x<q[1]) h=q[2]; }); return h; }; return f; }
  var fa=profilo([[-4.7,-4.2,.6],[-2.9,-2.2,1.14],[-1.55,-1.33,1.2],[-1.33,-.62,.2],[-.62,-.42,.42],[-.42,-.28,.62],[-.28,.46,.24],[.46,.66,.5],[.66,.84,.68],[.9,1.25,1.14],[1.75,1.96,1.18],[1.96,2.5,.3],[2.5,2.72,.55],[3.2,3.9,1.16]]);
  var fb=profilo([[-4.7,-4.35,.75],[-2.75,-2.05,1.06],[-1.12,-.55,.36],[-.55,-.35,.54],[-.1,.3,.4],[.3,.62,.68],[.72,1.2,1.06],[2.15,2.6,.48],[2.6,2.9,.72],[3.3,4.1,1.08]]);
  [[zA,fa,811],[zB,fb,812]].forEach(function(q){ V.corpo(B,[x0,q[0]],[x1,q[0]],.068,G0,q[1],{seme:q[2], col:TUFR, tufo:true, calmo:true, guasti:true, semplice:false}); });
  crolliTufo(B,x0,zA,x1,zA,.068,G0,fa,811,TUFR,-1,4);
  var zt=ZS-.346, zf=ZS-.02, L=zf-zt;
  [[-3.85,.74,.45],[-2.5,.46,.3],[-1.05,1.04,.62],[.55,.6,.36],[2.75,.9,.5],[4.25,.4,.3]].forEach(function(q,i){ V.corpo(B,[q[0],zt],[q[0],zf],.085,G0,function(u){ return u<L*(.35+.3*H(i,83))?q[1]:q[2]; },{seme:830+i, col:TUFR, tufo:true, calmo:true, semplice:true});
    cordone(B,[q[0]-.02,zt],[q[0]-.02,zf],i%2?1:-1,G0+.004,.05,.12,[],850+i); });
  cordone(B,[x0,zA-.03],[x1,zA-.03],-1,G0+.012,.07,.17,[[-.98-x0,.13],[.08-x0,.13],[2.23-x0,.11]],861);
  /* i conci caduti nelle brecce */
  B.lt=0; [-.98,.08,2.23].forEach(function(cx,j){ for(k=0;k<9;k++){ var s=870+j*20+k; pezzo(B,.12+.07*H(k,s),.06,.075,cx+(H(k,s+1)-.5)*.75,G0+.07+.09*H(k,s+2)*(k<4?.4:1),zA-.1-.3*H(k,s+3),k%3?TUFR:TUF3,(H(k,s+4)-.5)*.7,H(k,s+5)*3,(H(k,s+6)-.5)*.7); } }); B.lt=0; }
/* a terra: i cumuli lungo i piedi delle arcate, la terra portata sulla terrazza, i pezzi grandi caduti */
/* un blocco di trabeazione caduto intero: il profilo di architrave, fregio e cornice tirato lungo, le due teste spezzate a punti diversi */
function corniceCaduta(B,P,h,col,rotto,s){ var H=RV().h2, l0=B.lt, i, m, q, PR=[[-.09,-.085],[.05,-.085],[.055,-.035],[.066,-.031],[.066,-.018],[.052,-.014],[.054,.028],[.09,.042],[.094,.056],[.135,.062],[.14,.082],[.152,.092],[.15,.1],[-.1,.1],[-.105,.03]], n=PR.length, E=[[],[]], C=[];
  for(m=0;m<2;m++){ for(i=0;i<n;i++) E[m].push((m?1:-1)*(h-.055*H(i>>1,s+m*7)-.014*H(i,s+m*7+3))); C.push((m?1:-1)*(h-.075-.03*H(m,s+5))); }
  for(i=0;i<n;i++){ q=(i+1)%n; B.quad(P(E[1][i],PR[i][1],PR[i][0]),P(E[1][q],PR[q][1],PR[q][0]),P(E[0][q],PR[q][1],PR[q][0]),P(E[0][i],PR[i][1],PR[i][0]),col); }
  B.lt=.4795; for(i=0;i<n;i++){ q=(i+1)%n; B.tri(P(C[1],.005,.01),P(E[1][q],PR[q][1],PR[q][0]),P(E[1][i],PR[i][1],PR[i][0]),rotto); B.tri(P(C[0],.005,.01),P(E[0][i],PR[i][1],PR[i][0]),P(E[0][q],PR[q][1],PR[q][0]),rotto); }
  B.lt=l0; }
function giuliaCrolli(B,nb,xe){ var X0=CX0+.1, DX=(CX1-CX0-.2)/14, Y=G0+.02, l0=B.lt, H=RV().h2;
  var fila=function(z,i,j,picchi,s,W){ var a=[X0+i*DX-.12,z], b=[X0+j*DX+.12,z], p=picchi.map(function(q){ return [q[0]-a[0],q[1]]; }); cordone(B,a,b,-1,Y,.075,W,p,s); cordone(B,a,b,1,Y,.06,W*.8,p,s+1); };
  fila(CZ0,0,5,[[-2.42,.13]],901,.2); fila(CZ0,8,14,[[2.8,.13]],903,.2); fila(CZ1,1,8,[[-1.2,.13]],905,.2); fila(CZ1,9,13,[[2.9,.11]],907,.2);
  var zA=GXA+(nb+1)*GPAS; cordone(B,[zA-.15,GZ1],[GXE-.25,GZ1],-1,Y,.07,.17,[],911); cordone(B,[zA-.15,GZ1],[GXE-.25,GZ1],1,Y,.07,.2,[],912);
  cordone(B,[zA-.1,ZN+.05],[GXE-.15,ZN+.05],1,Y,.07,.2,[],913); 
  cordone(B,[GXE,ZN+.1],[GXE,ZS-.55],1,Y,.08,.2,[],915); cordone(B,[GXA,ZN+T+.02],[xe,ZN+T+.02],1,GT-.012,.03,.12,[],917); cordone(B,[GXA,GZ1-.075],[xe,GZ1-.075],-1,GT-.012,.035,.13,[],918);
  /* i pezzi grandi: dove stanno e quanti è schema */
  [[-2.4,-1.15],[2.75,-.4],[-1.1,.5],[.15,1.5],[3.9,-1.3]].forEach(function(q,i){ monte(B,q[0],q[1],Y-.01,.44,.3,.13,930+i); });
  arcoCaduto(B,-2.46,Y+.17,-1.15,.35,-.85,.31,1.15,.19,941); arcoCaduto(B,-2.02,Y+.07,-1.02,-.35,-1.32,.31,.55,.19,946); trattoCaduto(B,2.75,Y+.16,-.4,.5,.08,.16,.82,.19,.18,942); trattoCaduto(B,-1.1,Y+.19,.5,-.3,-.85,.1,.66,.46,.15,943);
  arcoCaduto(B,.2,Y+.15,1.5,2.75,-1.1,.3,1.0,.17,944); arcoCaduto(B,-.16,Y+.06,1.36,2.1,-1.38,.3,.5,.17,947); trattoCaduto(B,3.9,Y+.15,-1.3,-.65,-.25,-.16,.62,.2,.19,945);
  /* davanti alle due campate senza trabeazione: i blocchi di cornice sul loro monte, accostati al gradino (la via Sacra restava in uso: spinti da parte). Non farli sporgere oltre z -2,85: più in là la scatola della basilica arriva
     a ridosso di chi guarda l'Emilia dal Foro, e la Giulia, alle sue spalle, si disegna intera (300.000 triangoli per nessun punto) */
  var PIE=RM.col(0xc6c2b8), PIE2=RM.col(0xaea99e), ROTTO=RM.col(0xb9b2a2), VEC=RM.col(0xa8a294);
  [3,8].forEach(function(k,i){ var x=GXA+GPAS*(k+.5), z=ZN-.22; monte(B,x,z,.004,.46,.17,.16,950+i);
    [[-.17,.31,i?.5:-.42,i?-.16:.2],[.21,.2,i?.25:-.62,i?.3:-.26]].forEach(function(q,j){ B.lt=.4795; corniceCaduta(B,posa(x+q[0]*(i?-1:1),.165-.03*j,z+(j?.07:-.02),Math.PI+q[2]*(j?1.4:.45),q[2]*.6-.25,q[3]),q[1]/2,VEC,ROTTO,970+k*5+j); });
    B.lt=l0; monte(B,x+(i?-.42:.46),z+.02,.004,.24,.15,.1,960+i); for(var n=0;n<9;n++){ var e=.05+.07*H(n,k+975); pezzo(B,e*1.4,e*.8,e,x+(H(n,k+976)-.5)*.85,.05+.09*H(n,k+977),z+(H(n,k+978)-.6)*.28,n%3?PIE2:(n%2?NUC:PIE),(H(n,k+979)-.5)*1.3,H(n,k+980)*6.3,(H(n,k+981)-.5)*1.3); } });
  B.lt=l0; }
function quadGiulia(B,a,b,c,d,verso,col){
  if(verso) B.quad(a,b,c,d,col); else B.quad(d,c,b,a,col);
}
function fasciaGiulia(B,a,b,c,d,col,verso,giunto){
  function lungo(p,q){ return p.map(function(m,i){ return m+(q[i]-m)*giunto; }); }
  /* 28 dicembre 2026: i cunei erano grossi 13 cm; i mattoni romani stanno sui 4: ogni cuneo si divide in tre (due sul telefono), ognuno col suo giunto di malta */
  var n=(RM.piccolo||RM.telDef)?2:3, g0=giunto, k; function tra(p,q,s){ return p.map(function(m,i){ return m+(q[i]-m)*s; }); }
  for(k=0;k<n;k++){ var a1=tra(a,b,k/n), b1=tra(a,b,(k+1)/n), d1=tra(d,c,k/n), c1=tra(d,c,(k+1)/n); giunto=g0-.05*(k%2); var ab=lungo(a1,b1), dc=lungo(d1,c1), cl=k?col.clone().multiplyScalar(k===1?.9:1.08):col;
    quadGiulia(B,a1,ab,dc,d1,verso,cl); quadGiulia(B,ab,b1,c1,dc,verso,MALTA_R); }
}
function corpoPilastroGiulia(B,x,z,y,w,d,s,scaglia){      // fusto pieno e collarino marmoreo; dove la cortina manca, il nucleo rientra
  var V=RV(), H=V.h2, l0=B.lt, t=y-.012, p=.0045,
      C=[[x-w/2-p,z-d/2-p],[x+w/2+p,z-d/2-p],[x+w/2+p,z+d/2+p],[x-w/2-p,z+d/2+p]], i;
  function P(a,h){ return [a[0],h,a[1]]; }
  /* 28 dicembre 2026 (tre giudici: «una finestrella tagliata», «un buco nel modello»): è caduto lo spigolo, per corsi interi, largo sotto la cornice e in punta verso il basso; dietro, il nucleo. Dove e quanto è schema */
  var dp=.012, fL=[.30,.16,.24,.09,.2,.14,.33,.27,.45,.4,.58,.7,.84], fR=[.62,.78,.7,.86,.74,.8,.6,.66,.47,.52,.33,.22,.12], nr=fL.length, hr=.0262, y0r=t-.0065;
  for(i=0;i<4;i++){
    var a=C[i], b=C[(i+1)%4], L=[P(a,G0),P(b,G0),P(b,t),P(a,t)];
    if(!scaglia||i>1){ B.quad(L[3],L[2],L[1],L[0],MT); continue; }
    (function(a,b,prima){ var ll=Math.hypot(b[0]-a[0],b[1]-a[1]), ux=(b[0]-a[0])/ll, uz=(b[1]-a[1])/ll, k;      // s lungo la faccia, dd verso l'interno
      function T(s,y,dd){ return [a[0]+ux*s-uz*dd,y,a[1]+uz*s+ux*dd]; }
      function q4(s0,s1,ya,yb,dd,cl){ B.quad(T(s0,ya,dd),T(s1,ya,dd),T(s1,yb,dd),T(s0,yb,dd),cl); }
      function piano(s0,s1,y,su){ if(s1-s0<.0008) return; var q=[T(s0,y,0),T(s0,y,dp),T(s1,y,dp),T(s1,y,0)]; if(su) B.quad(q[0],q[1],q[2],q[3],MT3); else B.quad(q[3],q[2],q[1],q[0],MT2); }
      q4(0,ll,t,y0r,0,MT); q4(0,ll,y0r-nr*hr,G0,0,MT);
      var X=[]; for(k=0;k<nr;k++) X.push(ll*Math.max(.04,Math.min(.96,(prima?fL[k]:fR[k])+(H(k,s+(prima?16:17))-.5)*.08)));
      if(prima){ piano(X[0],ll,y0r,false); piano(X[nr-1],ll,y0r-nr*hr,true); } else { piano(0,X[0],y0r,false); piano(0,X[nr-1],y0r-nr*hr,true); }
      for(k=0;k<nr;k++){ var ya=y0r-k*hr, yb=ya-hr, e=X[k], m0=prima?e:dp, m1=prima?ll-dp:e, mm=m0+(m1-m0)*(.3+.4*H(k,s+18));
        if(prima){ q4(0,e,ya,yb,0,k%3===1?MT2:MT); B.quad(T(e,yb,dp),T(e,yb,0),T(e,ya,0),T(e,ya,dp),MT2); } else { q4(e,ll,ya,yb,0,k%3===2?MT2:MT); B.quad(T(e,yb,0),T(e,yb,dp),T(e,ya,dp),T(e,ya,0),MT3); }
        if(m1-m0>.002){ B.lt=V.TIPO; q4(m0,mm,ya,yb,dp,V.NUCLEO[k%4]); q4(mm,m1,ya,yb,dp,V.NUCLEO[(k+1)%4]); B.lt=l0; }
        if(k<nr-1){ var z=X[k+1]; if(prima) piano(Math.min(e,z),Math.max(e,z),yb,z>e); else piano(Math.min(e,z),Math.max(e,z),yb,z<e); } }
    })(a,b,i===0);
  }
  var F=[[-.013,.003],[-.004,.0125],[.0005,.0145],[.0155,.0145],[.018,.0115]], J=[], MR=RM.col(0xd0c8b9);
  for(i=0;i<F.length;i++){
    var h=F[i][0]+y, q=F[i][1], a=w/2+q, b=d/2+q, sm=(scaglia?.013:.007)+.004*H(s,20), tu=scaglia?[.012,.02,.027,.036,.033][i]:.004+.005*H(s,21);      // lo spigolo di marmo caduto con quello di mattoni
    J.push([[x-a+sm,h,z-b],[x+a-tu,h,z-b],[x+a-tu*(.66+.1*(i%2)),h,z-b+tu*(.52-.12*(i%2))],[x+a,h,z-b+tu],[x+a,h,z+b],[x-a,h,z+b],[x-a,h,z-b+sm]]);
  }
  B.lt=.4795;
  for(i=0;i<J.length-1;i++) for(var j=0;j<J[i].length;j++){
    var k=(j+1)%J[i].length;
    B.quad(J[i+1][j],J[i+1][k],J[i][k],J[i][j],MR);
  }
  for(i=1;i<J[4].length-1;i++) B.tri(J[4][0],J[4][i+1],J[4][i],MR);
  B.lt=l0;
}
function arcoNavataGiulia(B,A,da,a,z,yi,w,d,su,col,aS,aD){      // intradosso, ghiere e corpo della navata condividono gli spigoli; ai due capi cambia il profilo attraverso lo spessore
  var V=RV(), H=V.h2, l0=B.lt, tl=!!(RM.piccolo||RM.telDef), K=tl?37:58, R=(A[da+1]-A[da]-w)/2,
      z0=z-d/2, z1=z+d/2, N=V.NUCLEO, s=semeDi(A[da],z,yi), rF=R+GHI, aF=.92*R+GHI, i;
  function cima(x){ return Math.max(yi+.23,su(x)); }
  function coperta(P,Q,cl){ B.lt=V.TIPO; B.quad(P[0],P[1],Q[1],Q[0],cl); B.lt=l0; }
  function tono(h){ return h<.35?MT:h<.65?MT2:h<.83?MT3:MT4; }
  function fronte(P,Q,L,col){ B.quad(Q[0],P[0],L[1][0],L[0][0],col).quad(P[1],Q[1],L[0][1],L[1][1],col); }
  function pari(x){ return [[x,cima(x),z0],[x,cima(x),z1]]; }
  function intero(x0,x1,ss){
    var c=(x0+x1)/2, t0, X=[], I=[], E=[], U=[], k, j;
    for(k=0;k<=K;k++){
      t0=Math.PI*k/K; var cs=Math.cos(t0), sn=Math.sin(t0), xn=c-rF*cs, yn=yi+aF*sn, xi=c-R*cs, yb=yi+R*.92*sn;
      if(k===0) xn=x0-GHI; if(k===K) xn=x1+GHI;
      X.push(xn); I.push([[xi,yb,z0],[xi,yb,z1]]); E.push([[xn,yn,z0],[xn,yn,z1]]);
      U.push([[xn,Math.max(yn+.034,cima(xn))+(H(k>>1,ss+30)-.5)*.012*sn,z0],[xn,Math.max(yn+.034,cima(xn))+(H(k>>1,ss+31)-.5)*.014*sn,z1]]);
    }
    for(k=0;k<K;k++){
      B.quad(I[k][0],I[k+1][0],I[k+1][1],I[k][1],col);
      B.lt=.4865;
      for(j=0;j<2;j++) fasciaGiulia(B,I[k][j],I[k+1][j],E[k+1][j],E[k][j],tono(H(k*2+j,ss)),!!j,.86+.04*H(k,ss+1));
      B.lt=l0;
    }
    for(k=0;k<K;){
      var l=Math.min(K,k+(tl?3:4));
      for(j=k+1;j<l;j++) if(Math.abs(U[j][0][1]-U[j-1][0][1])>.032){ l=j; break; }
      for(j=k;j<l;j++) B.tri(E[j][0],U[k][0],E[j+1][0],col).tri(E[j+1][1],U[k][1],E[j][1],col);
      B.tri(E[l][0],U[k][0],U[l][0],col).tri(E[l][1],U[l][1],U[k][1],col);
      var sopra=U[k], dopo=U[l], xm=(X[k]+X[l])*.5, ym=(sopra[0][1]+sopra[1][1]+dopo[0][1]+dopo[1][1])*.25;
      var mezzo=[xm,ym+(H(k,ss+32)-.42)*.024,z+(H(k,ss+33)-.5)*d*.24];
      B.lt=V.TIPO;
      B.tri(sopra[0],sopra[1],mezzo,N[1]).tri(sopra[1],dopo[1],mezzo,N[0]).tri(dopo[1],dopo[0],mezzo,N[2]).tri(dopo[0],sopra[0],mezzo,N[0]);
      B.lt=l0;
      k=l;
    }
  }
  function chiusura(x,M,resto,ss){
    var giunto=x-M*(w/2-GHI), bordo=w-GHI, tgi=cima(giunto)-yi, ferita=z===CZ0&&M<0&&da===9,
        profondita=tl?[0,.17,.48,.8,1]:[0,.13,.31,.52,.73,.89,1], Kp=tl?8:12, fette=[];
    function P(u,h,q){ return [giunto+M*u,yi+h,z0+d*q]; }
    function sezione(q,j){
      var riva=j===0||j===profondita.length-1, faccia=resto?(.32+.45*q+(j===0||j===1?-.03:0)):.2,
          fine=resto?.50+.22*q+(H(j,ss+38)-.5)*.15:0, alto=Math.min(tgi-.033,Math.max(.22,tgi*(faccia+.13))),
          base=[], gh=[], k;
      var morso=Math.floor(Kp*.37), fascia=ferita&&j===0;
      if(ferita){
        fine=.29+.19*q+.07*H(j,ss+54);      // 28 dicembre 2026 (i giudici: «un cuneo incollato», «sporge senza appoggio»): l'attacco resta sopra la cornice
        alto=Math.min(tgi-.108,.19+.11*q+.052*H(j,ss+57));
      }
      if(resto){
        for(k=0;k<=Kp;k++){
          var t=fine*k/Kp, cs=Math.cos(t), sn=Math.sin(t), tolto=fascia&&k>morso,
              pr=tolto?(.082+.103*H(k,ss+58))*Math.min(1,(k-morso)*.65):0,
              le=(j===0&&ferita&&k>morso?.008*(H(k,ss+59)-.3):0);
          base.push(P(bordo+R*(1-cs),R*.92*sn,q));
          gh.push(P(bordo+R-rF*cs+le,aF*sn,q+pr));
        }
      } else {
        base.push(P(bordo*(riva?.75:.97),0,q));
        gh.push(P(bordo*(riva?.75:.97),.065+.025*H(j,ss+41),q));
      }
      var sp=gh[gh.length-1], u=M*(sp[0]-giunto), ys=sp[1]-yi,
          g1=P(u+(resto?.017:-.008)+(H(j,ss+42)-.5)*.025,Math.max(ys+.05,alto*.61),q),
          g2=P(bordo*(resto?(riva?.25:.78):(riva?.34:.53))+(H(j,ss+43)-.5)*.028,Math.max(g1[1]-yi+.04,alto),q),
          g3=P(bordo*(riva?.025:.23)+(H(j,ss+44)-.5)*.013,Math.max(g2[1]-yi+.039,alto+.052),q),
          g4=P(0,tgi,q);
      if(M*(g3[0]-giunto)<.005) g3[0]=giunto+M*.005;
      var orlo=[base[base.length-1],sp,g1,g2,g3,g4];
      if(ferita){
        var ritira=fascia?.15:q, ril=.78+.62*ritira;
        orlo[2]=P(bordo*(.64+.17*ritira)+.019*H(j,ss+61),Math.max(ys+.051,alto*.66),q+(fascia?.14:0));
        orlo[3]=P(bordo*(.47+.15*ritira)+.015*H(j,ss+62),alto,q+(fascia?.18:0));
        orlo[4]=P(bordo*(.40+.12*ritira)-.011*H(j,ss+63),alto+.052*ril,q+(fascia?.17:0));
        orlo.splice(5,0,P(bordo*(.2+.12*ritira)+.012*H(j,ss+64),alto+.130*ril,q+(fascia?.11:0)));
      }
      return {base:base,gh:gh,orlo:orlo,morso:morso};
    }
    for(var j=0;j<profondita.length;j++) fette.push(sezione(profondita[j],j));
    function lato(F,esterno){
      var G=F.gh, q=esterno?1:0, verso=M>0?!!esterno:!esterno, fascia=ferita&&!esterno;
      if(resto){
        for(var k=0;k<Kp;k++){
          var vivo=fascia&&k>=F.morso, cl=tono(H(k+esterno*17,ss));
          B.lt=vivo?V.TIPO:.4865;
          if(vivo) quadGiulia(B,F.base[k],F.base[k+1],G[k+1],G[k],verso,k%4===0?MT3:N[k%4]);
          else fasciaGiulia(B,F.base[k],F.base[k+1],G[k+1],G[k],cl,verso,.82+.07*H(k,ss+45));
        }
        B.lt=l0;
      }
      var contorno=resto?G.concat(F.orlo.slice(2)):F.orlo, p=[P(0,0,q)].concat(contorno);
      if(fascia){
        var vivo=contorno.slice(F.morso), ciglio=[vivo[0]], n=vivo.length-1;      // gli orli della cortina e della frattura sono la stessa superficie
        for(var k=1;k<n;k++){
          var v=vivo[k], u=(v[0]-giunto)*M, taglio=.18+.49*H(k,ss+66);
          ciglio.push(P(Math.max(.004,u*taglio),v[1]-yi,0));
        }
        ciglio.push(vivo[n]);
        p=[P(0,0,q)].concat(G.slice(0,F.morso),ciglio);
        B.lt=V.TIPO;
        for(k=0;k<n;k++){
          var colpo=k%5===3?MT2:N[Math.floor(4*H(k,ss+67))];
          if(k===0) B.tri(ciglio[0],vivo[1],ciglio[1],colpo);
          else if(k===n-1) B.tri(ciglio[k],vivo[k],vivo[n],colpo);
          else B.quad(ciglio[k],vivo[k],vivo[k+1],ciglio[k+1],colpo);
        }
        B.lt=l0;
      }
      var faccia=p.map(function(t){ return new THREE.Vector2(M*(t[0]-giunto),t[1]-yi); });
      THREE.ShapeUtils.triangulateShape(faccia,[]).forEach(function(tri){
        B.tri(p[tri[0]],p[tri[verso?1:2]],p[tri[verso?2:1]],col);
      });
    }
    lato(fette[0],0); lato(fette[fette.length-1],1);
    for(j=0;j<fette.length-1;j++){
      var P0=fette[j], P1=fette[j+1];
      for(var k=0;k<P0.base.length-1;k++) quadGiulia(B,P0.base[k],P1.base[k],P1.base[k+1],P0.base[k+1],M<0,col);
      B.lt=V.TIPO;
      for(k=0;k<P0.orlo.length-1;k++){
        var cl=N[Math.floor(4*H(j*7+k,ss+46))], cb=N[Math.floor(4*H(j*7+k,ss+47))];
        if(M>0) B.tri(P0.orlo[k],P0.orlo[k+1],P1.orlo[k],cl).tri(P1.orlo[k],P0.orlo[k+1],P1.orlo[k+1],cb);
        else B.tri(P0.orlo[k],P1.orlo[k],P0.orlo[k+1],cl).tri(P1.orlo[k],P1.orlo[k+1],P0.orlo[k+1],cb);
      }
      B.lt=l0;
    }
  }
  for(i=da;i<a;i++){
    intero(A[i]+w/2,A[i+1]-w/2,s+i*41);
    if(i>da){
      var xa=A[i]-w/2+GHI, xb=A[i]+w/2-GHI, Q=pari(xa), P=pari(xb);
      fronte([[xa,yi,z0],[xa,yi,z1]],[[xb,yi,z0],[xb,yi,z1]],[P,Q],col);
      coperta(Q,P,N[1]);
    }
  }
  chiusura(A[da],-1,aS,s+47);
  chiusura(A[a],1,aD,s+86);
}
function giuliaRovina(B,nb,xe){ var TR=MR1, TR2=MR2;      // 26 dicembre 2026: ciò che resta della fronte è marmo bianco, non travertino (Platner e Ashby; LTUR I): il pilastro di travertino di oggi è moderno

  var r=RM.casuale(700), tel=RM.piccolo, i, x, z, h, k, l0=B.lt;
  terraSopra(B,GXW+.06,ZN+.05,GXE-.06,ZS-.06,G0,.03,TERRA,11);                                              // terra ed erba sopra il pavimento: l'orlo si spegne storto sul marmo (prima una lastra dal bordo dritto)
  [[-3.9,.42],[-2.05,.3],[-.35,.5],[1.25,.34]].forEach(function(q,j){ frana(B,q[0],q[1],ZN+.16,ZN-.2-.07*j%.1,G0+.026,0,31+j,j%2?TERRA:NUC); });      // la terra e i calcinacci scesi dall'orlo verso la via Sacra: quanti e dove, schema
  var Yt=G0+.03, recG=function(px,pz){ return Math.min(px-GXW-.1,GXE-.1-px,pz-ZN-.1,ZS-.1-pz); }; B.recinto=recG;
  for(i=0;i<22;i++){ x=-4.5+9.4*r(); z=-1.9+4*r(); prato(B,x,z,Yt+.0045,.25+.35*r(),.18+.25*r(),r); }
  /* le file di pilastri di mattone: ognuno rotto a modo suo. 0: al primo filare; 1: basso; 2: mezzo; 3: fino all'imposta. Gli archi e gli attacchi stanno dove si legge dalla piazza */
  var IMP=.66;
  function fila(zz,n,xa,pasf,quote,w,d,col,regge){ var j, xs=[]; for(j=0;j<n;j++){ var xx=xa+j*pasf, t=quote[j%quote.length], hh=t===0?.035+.05*r():t===1?.14+.2*r():t===2?.38+.24*r():IMP; xs.push(xx);
      var big=t<2&&r()<.5?1.35:1; var mx=xx+(r()-.5)*.02, mz=zz+(r()-.5)*.015, mw=w*(.9+.24*r())*big, md=d*(.9+.2*r())*big; if(t===3){ mx=xx; mz=zz; mw=w+.002; md=d+.002; } var raccordato=t===3&&regge(j); moncone(raccordato?MUTO:B,mx,mz,G0,mw,md,hh,t===0?TR2:col,r,t===3); if(t<3) crolloPilastro(B,mx,mz,Yt-.004,md,IMP-hh,t===0?TR2:col,semeDi(mx,mz,hh),t===0,0);
      if(t===3){ r(); if(raccordato) corpoPilastroGiulia(B,xx,zz,G0+IMP,w,.139,semeDi(xx,zz,.3),zz===CZ0&&j===9); else imposta(B,xx,G0+IMP-.007,zz,w,d,semeDi(xx,zz,.3)); moncone(raccordato?MUTO:B,xx,zz,G0+IMP+.014,w*.98,d*.98,.05+.2*r(),col,r); }      // l'imposta di marmo e il moncone sopra; dove il pilastro regge gli archi sopra c'è il loro muro (rinfianco), non anche il moncone
      if(r()<.45) mucchio(B,xx+(r()-.5)*.2,zz+(r()<.5?-1:1)*(.1+.08*r()),Yt-.004,.12+.14*r(),.1+.1*r(),.05+.09*r(),(j%2)?NUC:MT2,r,0); }
    return xs; }
  var X0=CX0+.1, DX=(CX1-CX0-.2)/14;
  var A0=fila(CZ0,15,X0,DX,[3,3,3,3,3,2,1,0,1,3,3,3,3,3,3],.13,.13,MT,function(j){ return j<=4||j>=9; });
  var A1=fila(CZ1,15,X0,DX,[2,1,3,3,3,3,3,3,0,1,3,3,3,2,3],.13,.13,MT,function(j){ return (j>=2&&j<=7)||(j>=10&&j<=12); });
  var muroSu=function(y){ var c=cresta(r,10,y-.07,y+.12); return function(x){ return c(x+5); }; };
  /* 27 dicembre 2026, sera (i giudici: «orlo a seghetto»): tratti quasi piani, poche rotture grandi coi bordi diritti e uno spuntone (rovine-vere.md, S6). Dove cadano è schema. cresta() si chiama lo stesso: il suo filo di numeri resta */
  var rotta=function(vecchia,base,F){ var f=function(x){ var h=base+.035*(RV().onda(x*1.7,.5,71)-.5); F.forEach(function(q){ if(x>=q[0]&&x<q[1]) h=q[2]; }); return h; }; f.liscio=true; return f; };
  /* 27 dicembre 2026 (i giudici: «scatole in fila»): non più pilastri sparsi, ma due tratti di arcate per fila, col muro sopra rotto in alto, e in mezzo il crollo, coi monconi e i cumuli proprio lì sotto */
  var r2=RM.casuale(701), AI=G0+IMP+.018, arcate=function(A,z,da,a,y,aS,aD,base,F){ var su=rotta(muroSu(y),base,F), k; for(k=da;k<a;k++) arcata0(MUTO,A[k],A[k+1],z,AI,.13,.139,0,1,su,MT,r); arcoNavataGiulia(B,A,da,a,z,AI,.13,.139,su,MT,aS,aD); for(k=da;k<=a;k++){ mucchio(B,A[k]+.03*(r2()-.5),z+.03*(r2()-.5),Yt-.004,.13+.07*r2(),.12+.05*r2(),.035+.045*r2(),k%2?NUC:TERRA,r2,k%3===1?1:0); } }, sA=function(x){ return G0+1.02; };
  B.archiPieni=true; arcate(A0,CZ0,0,4,G0+1.62,false,true,1.56,[[-2.75,-2.08,1.11],[-2.08,-1.95,1.8]]); arcate(A0,CZ0,9,14,G0+1.24,true,false,1.3,[[1.3,1.55,1.56],[2.45,3.15,1.09],[3.9,4.3,1.55]]); arcate(A1,CZ1,2,7,G0+1.36,true,true,1.44,[[-1.6,-.8,1.1],[-.8,-.66,1.72]]); arcate(A1,CZ1,10,12,G0+1.2,true,true,1.3,[[2.55,3.3,1.08]]);
  arcata0(MUTO,A0[4],A0[5],CZ0,AI,.13,.139,0,.3,sA,MT,r2); arcata0(MUTO,A0[8],A0[9],CZ0,AI,.13,.139,.74,1,sA,MT,r2); arcata0(MUTO,A1[1],A1[2],CZ1,AI,.13,.139,.8,1,sA,MT,r2); arcata0(MUTO,A1[7],A1[8],CZ1,AI,.13,.139,0,.3,sA,MT,r2); arcata0(MUTO,A1[9],A1[10],CZ1,AI,.13,.139,.76,1,sA,MT,r2); arcata0(MUTO,A1[12],A1[13],CZ1,AI,.13,.139,0,.24,sA,MT,r2);      // Le vecchie arcate girano su MUTO per conservare la sequenza dei numeri.
  /* la seconda fila davanti (z=GZ1) e la fronte, a est delle campate in piedi */
  var nf=GNB-nb, qf=[2,0,1,3,3,0], qg=[3,3,1,0,3,3];      // a est il crollo sta fra le campate in piedi e l'angolo
  var F=[], Gq=[];
  for(k=0;k<nf;k++){ x=GXA+(nb+1+k)*GPAS; var t=qf[k%qf.length], hk; F.push(x);      // la fronte: blocchi di travertino, qualche nucleo di mattoni
    if(t===0){ var h0=.05+.06*r(); blocchi(B,x,ZN,G0,.15,.14,h0,TR,r); crolloPilastro(B,x,ZN,Yt-.004,.14,IMP-h0,TR,semeDi(x,ZN,h0),true,1); }
    else if(t===3){ blocchi(B,x,ZN,G0,.15,.14,IMP,TR,r,true); r(); imposta(B,x,G0+IMP+.010,ZN,.16,.13,semeDi(x,ZN,.3)); moncone(MUTO,x,ZN,G0+IMP+.035,.13,.12,.06+.12*r(),MT,r); }      // sopra c'è il muro degli archi (rinfianco)
    else { hk=t===1?.14+.14*r():.34+.22*r(); blocchi(B,x,ZN,G0,.15,.14,hk,TR,r); crolloPilastro(B,x,ZN,Yt-.004,.14,IMP-hk,TR,semeDi(x,ZN,hk),true,1); }
    if(t>0) ordineRotto(B,x,ZN,t===3?IMP:hk,r2);
    if(r()<.7) mucchio(B,x+GPAS*(.3+.4*r()),ZN+.3+.22*r(),Yt-.004,.16+.18*r(),.1+.12*r(),.05+.1*r(),(k%3)?NUC:TR2,r,k%4===1?1:k%4===3?2:0); }
  var sF=rotta(muroSu(G0+1.06),1.24,[]), sF2=rotta(muroSu(G0+1.1),1.3,[[F[4]+.14,F[4]+.5,1.08]]); arcata(B,F[3],F[4],ZN,G0+IMP+.035,.15,.12,0,1,sF,MT,r); arcata(B,F[4],F[5],ZN,G0+IMP+.035,.15,.12,0,1,sF2,MT,r); [[3,sF,-1],[4,sF,0],[5,sF2,1]].forEach(function(q){ rinfianco(B,F[q[0]],ZN,G0+IMP+.035,.15,.12,q[1],MT,q[2],(GPAS-.15)/2,q[0]===3); }); B.senzaSpalla=true; arcata(B,F[2],F[3],ZN,G0+IMP+.035,.15,.12,.74,1,sA,MT,r2); B.senzaSpalla=false;      // sulla fronte, verso l'angolo est, restano due archi del nucleo di mattoni, senza il marmo
  for(k=0;k<nf;k++){ x=GXA+(nb+1+k)*GPAS; var u=qg[k%qg.length];
    Gq.push(x); var hg=u===0?.06+.05*r():u===1?.16+.2*r():u===2?.42+.22*r():IMP; moncone(B,x,GZ1,G0,.13,.12,hg,(u===0)?TR2:MT,r,u===3); if(u<3) crolloPilastro(B,x,GZ1,Yt-.004,.12,IMP-hg,(u===0)?TR2:MT,semeDi(x,GZ1,hg),u===0,0);
    if(u===3){ B.scatola(.164,.026,.154,x,G0+IMP-.01,GZ1,TR2,0); moncone(k<2||k>3?MUTO:B,x,GZ1,G0+IMP+.014,.128,.118,.06+.16*r(),MT,r); }
    if(r()<.55) mucchio(B,x+(r()-.5)*.3,GZ1+(r()<.5?-.2:.22),Yt-.004,.14+.16*r(),.1+.12*r(),.05+.09*r(),(k%2)?NUC:MT2,r,k%5===2?1:0); }
  var sG=rotta(muroSu(G0+1.12),1.3,[[Gq[0]+.2,Gq[0]+.42,1.09]]); arcata(B,Gq[0],Gq[1],GZ1,AI,.13,.14,0,1,sG,MT,r2); var sG2=rotta(muroSu(G0+1.16),1.34,[]); arcata(B,Gq[4],Gq[5],GZ1,AI,.13,.14,0,1,sG2,MT,r2); B.senzaSpalla=true; arcata(B,Gq[1],Gq[2],GZ1,AI,.13,.11,0,.26,sA,MT,r2); B.senzaSpalla=false;
  [[0,sG,-1],[1,sG,1],[4,sG2,-1],[5,sG2,1]].forEach(function(q){ rinfianco(B,Gq[q[0]],GZ1,AI,.13,.14,q[1],MT,q[2],(GPAS-.13)/2,q[0]===1); });
  /* le campate rimaste in piedi, al capo di est: il muro alto rotto sul taglio, e a terra ciò che è caduto */
  for(i=0;i<9;i++){ x=xe+.05+1.1*r(); z=ZN+.28+r()*.7; mucchio(B,x,z,Yt-.004,.14+.2*r(),.1+.14*r(),.06+.12*r(),(i%2)?NUC:MA2.clone().multiplyScalar(.75),r,i%3===0?2:i%3===1?1:0); }
  /* la testata di ovest resta (chiesa); quella di est: campate intere, attacchi e monconi */
  B.recinto=function(px,pz){ return recG(GXE-pz,px); };
  B.dentro(GXE,0,0,-PI/2,function(B){      // qui x locale corre verso sud, z verso ovest (dentro)
    var z0=ZN+.04, p2=(ZS-ZN-.08)/8, zz=[], j; for(j=0;j<=8;j++) zz.push(z0+p2*j);
    var tipo=[3,3,3,3,1,3,3,3,3];
    zz.forEach(function(q,j){ var t=tipo[j]; if(t===3){ blocchi(B,q,0,G0,.14,.14,.82,TR,r,true); B.scatola(.18,.03,.16,q,G0+.815,0,TR2,(r()-.5)*.06); }
      else { hk=t===0?.07:t===1?.22+.14*r():.5+.15*r(); blocchi(B,q,0,G0,.14,.14,hk,TR,r); crolloPilastro(B,q,0,Yt-.004,.14,.82-hk,TR,semeDi(q,1,hk),true,1); }
      if(t>0) ordineRotto(B,q,0,t===3?.8:hk,r2); });
    arcata(B,zz[0],zz[1],0,G0+.855,.14,.12,0,1,rotta(muroSu(G0+1.32),1.5,[]),TR,r); arcata(B,zz[1],zz[2],0,G0+.855,.14,.12,0,1,rotta(muroSu(G0+1.26),1.5,[[.55,.9,1.27]]),TR,r);
    arcata(B,zz[2],zz[3],0,G0+.855,.14,.12,0,1,rotta(muroSu(G0+1.2),1.42,[]),TR,r); B.senzaSpalla=true; arcata(B,zz[3],zz[4],0,G0+.855,.14,.12,0,.28,rotta(muroSu(G0+1.2),1.42,[]),TR,r2); arcata(B,zz[4],zz[5],0,G0+.855,.14,.12,.74,1,rotta(muroSu(G0+1.2),1.42,[]),TR,r2); B.senzaSpalla=false; arcata(B,zz[7],zz[8],0,G0+.855,.14,.12,0,1,rotta(muroSu(G0+1.18),1.36,[]),TR,r2); arcata(B,zz[6],zz[7],0,G0+.855,.14,.12,0,1,rotta(muroSu(G0+1.24),1.42,[[2.95,3.3,1.27]]),TR,r); arcata(B,zz[5],zz[6],0,G0+.855,.14,.12,0,1,rotta(muroSu(G0+1.16),1.36,[]),TR,r);
    [[0,1.3,-1],[1,1.27,0],[2,1.22,0],[3,1.2,1],[5,1.17,-1],[6,1.2,0],[7,1.2,0],[8,1.18,1]].forEach(function(q){ var fq=function(){ return G0+q[1]+.14; }; fq.liscio=true; rinfianco(B,zz[q[0]],0,G0+.855,.14,.12,fq,TR,q[2],(p2-.14)/2,q[0]===3||q[0]===5); });
    for(j=0;j<8;j++) if(r()<.7) mucchio(B,zz[j]+p2*.5,.3+.25*r(),Yt-.004,.14+.16*r(),.1+.1*r(),.05+.1*r(),(j%2)?NUC:TR2,r,j%3===1?2:0); }); B.recinto=recG; B.archiPieni=false;
  /* il muro di fondo (parete sud, di tufo), continuo e rotto, con tre tratti alti dove poggiavano le volte del corridoio (27 dicembre 2026, sera: gli spicchi di volta che ne pendevano erano un'invenzione e sembravano massi incollati al muro: tolti; ai piedi restano le macerie) */
  var SP=[-2.6,.5,3.4], cs=cresta(r,GXE-GXW,.46,1.0);
  var fondo=function(s){ var xx=GXW+.25+s, h=cs(s), j; for(j=0;j<SP.length;j++){ var d=Math.abs(xx-SP[j]-.3); if(d<.62) h=Math.max(h,1.16-Math.max(0,d-.4)*1.8); } return h; }; muro0(MUTO,GXW+.25,ZS-.06,GXE-.25,ZS-.06,.13,G0,fondo,TU,r); giuliaFondo(B);
  SP.forEach(function(sx,j){ spicchio0(MUTO,sx,sx+.55+.08*j,ZS-.12,G0+.62,.5,[1.1,.85,1.25][j],r); mucchio(B,sx+.3,ZS-.72,Yt-.004,.34,.2,.14,NUC,r,j===1?2:0); });
  /* le due pareti della navata non ci sono più: restano i pilastri; ai piedi le macerie */
  for(i=0;i<(tel?14:30);i++){ x=i%5<3?X0+DX*(4.6+3.8*r()):CX0+(CX1-CX0)*r(); z=(i%3===0)?(CZ0+CZ1)/2+(r()-.5)*1.2:(i%3===1)?CZ0-.22-.3*r():CZ1+.22+.5*r(); mucchio(B,x,z,Yt-.004,.14+.24*r(),.1+.18*r(),.05+.11*r(),(i%4)?NUC:TR2,r,i%5===0?1:i%7===0?2:0); }
  /* la chiesa di Santa Maria nel corridoio ovest, col tetto suo (Platner e Ashby: nel VII-VIII secolo; pianta e altezza: SCHEMA) */
  var cx0=GXW+.14, cx1=CX0-.12, cz0=ZN+.9, cz1=ZS-.9;
  prisma(B,[[cx0,cz1],[cx1,cz1],[cx1,cz0],[cx0,cz0]],G0,G0+.5,TU);
  B.lt=-.52; B.falde(cz1-cz0+.1,.18,cx1-cx0+.1,(cx0+cx1)/2,G0+.5,(cz0+cz1)/2,COPPI,PI/2,TU); B.lt=l0;
  B.sv=.02; B.mostra={s:.03,c:MA,q:MA}; B.aperture(cx1,cz0+.1,cx1,cz1-.1,1,G0,.3,.18,true); B.mostra=null; B.sv=0;
  muro(B,GXW+.04,ZN+.1,GXW+.04,cz0-.05,.11,G0,cresta(r,.8,.2,.6),MT,r); muro(B,GXW+.04,cz1+.05,GXW+.04,ZS-.1,.11,G0,cresta(r,.8,.2,.65),MT,r);
  /* la calcara, senza fumo, e le botteghe sul pavimento */
  calcara(B,1.2,.1,Yt,r);
  for(i=0;i<14;i++) sasso(B,.022+.036*r(),.012+.016*r(),.018+.026*r(),.85+r()*.8,Yt+.006+.0046*(i%4),-.25+r()*.7,i%2?MA:MA2,(r()-.5)*.7,r()*3,(r()-.5)*.7,r);                                                      // i pezzi di marmo da bruciare
  [[2.6,-.2],[3.4,.5],[-.6,.55]].forEach(function(q,j){ var bx=q[0], bz=q[1], cm=j?TU:MT, k;
    muro(B,bx-.18,bz-.12,bx+.18,bz-.12,.04,Yt,cresta(r,.36,.24,.28),cm,r); muro(B,bx-.18,bz-.12,bx-.18,bz+.12,.04,Yt,cresta(r,.24,.16,.24),cm,r); muro(B,bx+.18,bz-.12,bx+.18,bz+.12,.04,Yt,cresta(r,.24,.16,.24),cm,r);
    B.lt=-.52; for(k=0;k<6;k++){ var g=new THREE.BoxGeometry(.064,.012,.34); g.rotateX(.24+(r()-.5)*.05); g.translate(bx-.17+k*.068,Yt+.27+(r()-.5)*.008,bz+.01); B.geo(g,(k%3)?P.legnoNudo:CARB); }
    [-.16,.16].forEach(function(dx){ B.scatola(.022,.2,.022,bx+dx,Yt,bz+.14,CARB); }); B.lt=l0; });
  giuliaCrolli(B,nb,xe);
}
/* la calcara (una fornace da calce fu trovata sul pavimento; forma e misure SCHEMA): anello basso di pietrame in filari, stretto verso l'alto e mezzo smontato, con la bocca; dentro cenere e calce */
/* una pietra sbozzata: un parallelepipedo coi vertici scostati, senza la faccia di sotto */
function sasso(B,w,h,d,x,y,z,col,rx,ry,rz,r){ var g=new THREE.BoxGeometry(w,h,d), ix=Array.prototype.slice.call(g.index.array), pa=g.attributes.position, m={}, i; ix.splice(18,6); g.setIndex(ix);
  for(i=0;i<pa.count;i++){ var key=(pa.getX(i)>0)+'|'+(pa.getY(i)>0)+'|'+(pa.getZ(i)>0), o=m[key]||(m[key]=[(r()-.5)*w*.34,(r()-.5)*h*.28,(r()-.5)*d*.34]); pa.setXYZ(i,pa.getX(i)+o[0],pa.getY(i)+o[1],pa.getZ(i)+o[2]); }
  g.computeVertexNormals(); g.rotateY(ry); g.translate(x,y,z); B.geo(g,col); }
function calcara(B,cx,cz,y0,r){ var i, k, l0=B.lt, CALCE=RM.col(0x9b9486), MALTA=RM.col(0x968d7c), TIPI=[RM.col(0x8b8274),RM.col(0x877965),RM.col(0x7c7264),RM.col(0x928979),RM.col(0x827766)];
  function P1(a,R,y){ return [cx+Math.cos(a)*R,y,cz+Math.sin(a)*R]; }
  function liscio(n,a,b){ var v=[], j, g, w; for(j=0;j<n;j++) v.push(a+b*r()); for(g=0;g<2;g++){ w=v.slice(); for(j=0;j<n;j++) v[j]=.25*w[(j+n-1)%n]+.5*w[j]+.25*w[(j+1)%n]; } return v; }      // un orlo tondeggiante: a caso punto per punto le chiazze venivano a stella
  function bocca(a){ return Math.abs(Math.atan2(Math.sin(a-1.9),Math.cos(a-1.9)))<.34; }
  B.lt=2.25; for(i=0;i<6;i++){ var t=r()*6.28, q=.16+.13*r(), px=cx+Math.cos(t)*q, pz=cz+Math.sin(t)*q, rr=.028+.045*r(), yc=quota(B,px,pz,rr*1.3,y0+.0085), A=[], mm=liscio(12,.45,.95); for(k=0;k<12;k++){ var m=rr*mm[k]; A.push([px+Math.cos(k*.5236)*m,yc,pz+Math.sin(k*.5236)*m]); }
    for(k=0;k<12;k++) B.tri([px,yc+.001,pz],A[(k+1)%12],A[k],CALCE); }      // la calce sparsa attorno
  var NS=26, H=[]; for(i=0;i<NS;i++) H.push(y0+.009+.006*r());      // l'anello di malta, basso
  for(i=0;i<NS;i++){ var a=i*6.2832/NS, a1=(i+1)*6.2832/NS; if(bocca((a+a1)/2)) continue; var h0=H[i], h1=H[(i+1)%NS];
    B.quad(P1(a,.14,y0-.006),P1(a1,.14,y0-.006),P1(a1,.129,h1),P1(a,.129,h0),MALTA); quadSu(B,P1(a,.129,h0),P1(a1,.129,h1),P1(a1,.108,h1),P1(a,.108,h0),MALTA); B.quad(P1(a1,.104,y0-.006),P1(a,.104,y0-.006),P1(a,.108,h0),P1(a1,.108,h1),MALTA); }
  B.lt=.4795;
  var an=r(), fine=an+6.2832;      // un solo giro di pietre di 15-30 cm, annegate nella malta per più di metà
  while(an<fine-.1){ var w=r()<.35?.012+.007*r():.021+.011*r(), am=an+w*.5/.122; an+=(w+.001+.004*r())/.122; if(bocca(am)) continue;
    var hs=.009+.013*r(); sasso(B,w,hs,.02+.018*r(),cx+Math.cos(am)*(.116+.012*r()),y0+.009+.006*r(),cz+Math.sin(am)*(.1205+.004*r()),TIPI[Math.floor(r()*5)],(r()-.5)*.25,-am-1.5708+(r()-.5)*.3,(r()-.5)*.25,r); }
  B.lt=2.25; B.cilindro(.108,.014,cx,y0-.006,cz,CARB,.1,14); B.cilindro(.065,.016,cx,y0+.004,cz,CALCE,.012,11);
  var mx=cx+Math.cos(1.9)*.155, mz=cz+Math.sin(1.9)*.155, B2=[], mb=liscio(9,.035,.035); for(k=0;k<9;k++){ var mr=mb[k]; B2.push([mx+Math.cos(k*.698)*mr,y0+.012,mz+Math.sin(k*.698)*mr]); }
  for(k=0;k<9;k++) B.tri([mx,y0+.016,mz],B2[(k+1)%9],B2[k],CARB); B.lt=l0; }      // davanti alla bocca la cenere

/* 27 dicembre 2026 (i giudici: «una piramide di tavole appiccicata al muro»): lo spicchio è un pezzo solo di calcestruzzo, curvo di sotto come la volta e rotto di sopra e ai lati, coi bordi mossi. Quanto ne resti è schema.
   spicchio0 gira a vuoto, solo per consumare gli stessi numeri a caso */
function spicchio(B,xa,xb,z,ys,R,am,r){ spicchio0(MUTO,xa,xb,z,ys,R,am,r); var V=RV(), N=V.NUCLEO, tl=!!(RM.piccolo||RM.telDef), n=tl?5:11, m=tl?3:6, s=semeDi(xa,z,am), C=[], D=[], i, k, l0=B.lt;
  function tri(a,b,c,d,cl){ var ux=b[0]-a[0], uy=b[1]-a[1], uz=b[2]-a[2], vx=c[0]-a[0], vy=c[1]-a[1], vz=c[2]-a[2]; if((uy*vz-uz*vy)*d[0]+(uz*vx-ux*vz)*d[1]+(ux*vy-uy*vx)*d[2]>=0) B.tri(a,b,c,cl); else B.tri(a,c,b,cl); }
  for(i=0;i<=n;i++){ var u=i/n, x=xa+(xb-xa)*(u+(i&&i<n?(V.h2(i,s)-.5)*.5/n:0)), q=Math.min(1.28,am*(.3+.7*Math.pow(Math.sin(Math.PI*(.1+.8*u)),.8))*(.74+.5*V.onda(u*4.3,.5,s))), riga=[[x,ys-.035,z+.01]], ty, tz, th=.045+.035*V.h2(i,s+1);
    for(k=0;k<=m;k++){ var an=q*k/m; riga.push([x+(k===m?(V.h2(i,s+2)-.5)*.02:0),ys+R*Math.sin(an),z-.034-R*(1-Math.cos(an))]); }
    ty=riga[m+1][1]; tz=riga[m+1][2]; riga.push([x,ty+th,tz+.008+.022*V.h2(i,s+3)]); riga.push([x,ty+th+.015+.05*V.h2(i,s+4),(tz+z)/2]); riga.push([x,ty+th+.03+.06*V.h2(i,s+5),z+.01]); C.push(riga); }
  D.push([0,-1,-.4]); for(k=0;k<m;k++) D.push([0,-.5*(k+.5)/m,-1+.5*k/m]); D.push([0,.3,-1]); D.push([0,1,-.4]); D.push([0,1,-.2]);
  B.lt=V.TIPO; for(i=0;i<n;i++) for(k=0;k<C[0].length-1;k++){ var a=C[i][k], b=C[i+1][k], c=C[i+1][k+1], e=C[i][k+1], cl=N[Math.floor(4*V.h2(i*3+k,s+6))]; tri(a,b,c,D[k],cl); tri(a,c,e,D[k],cl); }
  [0,n].forEach(function(i){ var g=C[i], W=[g[0][0],g[g.length-1][1]-.02,z+.01]; for(k=0;k<g.length-1;k++) tri(W,g[k],g[k+1],[i?1:-1,0,0],N[(k+i)%4]); }); B.lt=l0; }
/* quel che resta di una volta attaccata al muro: i filari che sporgono l'uno sull'altro lungo la curva, sempre più corti e rotti, col calcestruzzo sopra */
function spicchio0(B,xa,xb,z,ys,R,am,r){ var NV=8, v, a=xa, b=xb, l0=B.lt;
  for(v=0;v<NV;v++){ var an=am*(v+1)/NV; if(an>1.4) break; var y=ys+R*Math.sin(am*v/NV), y1=ys+R*Math.sin(an), sp=R*(1-Math.cos(an))+.03, x=a;
    while(x<b-.02){ var w=Math.min(b-x,.07+.11*r()), pr=sp*(.82+.22*r()); B.scatola(w+.002,Math.max(.02,y1-y)+.004,pr,x+w/2,y,z-pr/2+.01,(r()<.3)?MT2:(r()<.5)?NUC:NUC2); x+=w; }
    a+=.02+.045*r(); b-=.02+.045*r(); if(b-a<.08) break; }
  for(v=0;v<9;v++){ var s=.025+.03*r(); pezzo(B,s*1.3,s*.7,s,xa+(xb-xa)*(.2+.6*r()),ys+R*Math.sin(Math.min(1.3,am))*(.82+.12*r()),z-.03-.12*r(),(v%2)?NUC:MT2,r()-.5,r()*3,r()-.5); } }

return {emilia:emilia, emiliarovina:emiliaRovina, giulia:giulia};
};
})();
