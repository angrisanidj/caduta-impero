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
function nucleo(B,fn){ var l=B.lt; B.lt=.48; fn(); B.lt=l; }      // .48: muratura senza conci (la malta e le scaglie, non blocchi squadrati)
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
    (function(){ var l=B.lt; B.lt=.48; quadSu(B,[X[i],t,Z[k]],[X[i+1],t,Z[k]],[X[i+1],t,Z[k+1]],[X[i],t,Z[k+1]],c); B.lt=l; })();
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
  if(H>.06&&r()<.86){ var l0=B.lt; B.lt=.48; B.geo(new THREE.CylinderGeometry(rt,R,H-.028,n,1,true,Math.PI/2,Math.PI).translate(x,G0+.028+(H-.028)/2,cz),MR1); B.lt=l0;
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
  if(hf.tufo){ var s=semeDi(x0,z0,x1), alt=hf.vero||hf, cc=col===TU?TUFR:col; RV().corpo(B,[x0,z0],[x1,z1],th,y0,alt,{seme:s, col:cc, tufo:true}); crolliTufo(B,x0,z0,x1,z1,th,y0,alt,s,cc,hf.lati,hf.quanti||1); return; }
  RV().corpo(B,[x0,z0],[x1,z1],th,y0,hf.vero||hf,{seme:semeDi(x0,z0,x1), col:col===TU?TUFR:col, pietra:col===TU, passo:col===TU?.075:.042, perdita:.36}); }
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
  var s=semeDi(x,z,h), q=RV().h2(s,1), v=(q<.5?-1:1)*Math.min(.032,h*.11), hh=h; RV().corpo(B,[x-w/2,z],[x+w/2,z],d,y0,function(u){ return hh+v*(u/w-.5); },{seme:s, col:col, passo:.027, perdita:.30+.14*RV().h2(s,2)}); }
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
function arcoPieno(B,c,R,z,yi,d,capo,su,col,s,tl){ var V=RV(), h2=V.h2, tA=Math.acos(R/(R+GHI)), M=capo<0?-1:1, nf=capo?4:1, fette=[], i, j, n=16;
  function P(t,rr,zz){ return [c-M*(R+rr)*Math.cos(t), yi+(R*.92+rr)*Math.sin(t), zz]; }
  if(!capo){ var U=[], a0=c-R, fu=function(u){ return yi+curvaFuori(Math.abs(a0+u-c)-R,R); }; for(i=0;i<=n;i++) U.push(c-(R+GHI)*Math.cos(tA+(Math.PI-2*tA)*i/n)-a0); U[0]=0; U[n]=2*R;
    V.corpo(B,[a0,z],[c+R,z],d,0,function(u){ return Math.max(fu(u)+.03,su(a0+u)); },{seme:s, col:col, U:U, perdita:.34, sotto:function(u){ return fu(u)-.004; }, chiusi:[false,false]}); }
  for(j=0;j<nf;j++) fette.push(capo?tA*(nf>1?.62+.36*h2(j,s+60):.85):Math.PI);
  function disegna(B,fine){ var K=fine?(tl?32:84):14, l0=B.lt, k, q, ex, tE, zA, zB;
    function q4(a,b,e,g,nx,ny,nz,cl){ var ux=b[0]-a[0], uy=b[1]-a[1], uz=b[2]-a[2], vx=e[0]-a[0], vy=e[1]-a[1], vz=e[2]-a[2]; if((uy*vz-uz*vy)*nx+(uz*vx-ux*vz)*ny+(ux*vy-uy*vx)*nz>=0) B.quad(a,b,e,g,cl); else B.quad(a,g,e,b,cl); }
    function r0(t,te){ return !capo||t<te-1e-6?0:Math.min(GHI,R/Math.cos(t)-R); }      // oltre la rottura resta solo ciò che sta sopra il pilastro
    B.lt=.4865; for(q=-1;q<=1;q+=2){ ex=z+q*(d/2+.0012); tE=fette[q<0?0:nf-1]; var fin=capo?tA:Math.PI, faccia=function(ta,tb,cl){ if(tb-ta<1e-5) return; var ra=r0(ta,tE), rb=r0(tb-2e-6,tE); q4(P(ta,ra,ex),P(tb,rb,ex),P(tb,GHI,ex),P(ta,GHI,ex),0,0,q,cl); };
      for(k=0;k*Math.PI/K<fin-1e-6;k++){ var h0=h2(k*3+q,s), t0=k*Math.PI/K, t1=Math.min(fin,(k+1)*Math.PI/K), tm=fine?t0+Math.PI/K*(.83+.06*h0):t1, cl=h0<.4?MT:h0<.7?MT2:h0<.85?MT4:MT3, pz=[[t0,Math.min(tm,t1),cl]]; if(fine&&t1>tm) pz.push([tm,t1,MALTA_G]);
        if(fine) q4(P(t0,GHI,ex),P(t1,GHI,ex),P(t1,GHI,ex-q*.004),P(t0,GHI,ex-q*.004),-M*Math.cos(t0),Math.sin(t0),0,MALTA_G);      // l'orlo di fuori, che entra nel muro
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
    RV().corpo(B,[a,z],[x+w/2,z],d,0,function(u){ var q=capo?(capo<0?1-u/w:u/w):0, h=su(a+u); return Math.max(yi+.2,h-(h-yi)*k*q*q); },{seme:s, col:col, U:Uw, perdita:.34, sotto:function(u){ return yi+Math.max(0,Math.max(sx?curvaFuori(u,R):0,dx?curvaFuori(w-u,R):0)-.004); }, chiusi:[capo<0,capo>0]}); return; }
  RV().corpo(B,[a,z],[x+w/2,z],d,0,function(u){ var q=capo?(capo<0?1-u/w:u/w):0, h=su(a+u); return Math.max(yi+(capo?.21:.05),h-(h-yi)*k*q*q); },{seme:s, col:col, passo:.03, perdita:.34, sotto:function(){ return yi; }, chiusi:[capo<0,capo>0]}); }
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
  g.dispose(); if(P.length){ var m=new THREE.BufferGeometry(); m.setAttribute('position',new THREE.Float32BufferAttribute(P,3)); m.setAttribute('normal',new THREE.Float32BufferAttribute(N,3)); m.setAttribute('color',new THREE.Float32BufferAttribute(K,3)); B.lt=2; B.geo(m,TE); B.lt=l0; }
  (B.dossi||(B.dossi=[])).push([y0,alt]); return alt; }
function cima(B,x,z,y){ var D=B.dossi||[], i, q; for(i=0;i<D.length;i++){ q=D[i][1](x,z); if(q>.003&&D[i][0]+q>y) y=D[i][0]+q; } return y; }      // un pezzo sta sulla superficie che si vede, non dentro il mucchio vicino
function mucchio(B,x,z,y0,rx,rz,h,col,r,extra){ var tl=!!(RM.piccolo||RM.telDef), i, l0=B.lt, sc=Math.min(1.5,.55+rx*2);
  if(r()<.6){ var e=r()*6.28; prato(B,x+Math.cos(e)*rx*1.15,z+Math.sin(e)*rz*1.15,y0+.0085,rx*.4,rz*.36,r); }
  var alt=dosso(B,x,z,y0,rx,rz,h,r), valle=r()*6.28, n=tl?6+Math.floor(r()*3):Math.round((14+Math.floor(r()*4))*Math.min(1,.55+sc*.45)), MATT=[MT,MT2,MT3,MT2];
  B.lt=.48;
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
function rocchio(B,x,z,y0,rr,l,col,r){ var g=new THREE.CylinderGeometry(rr,rr*1.05,l,10,1,false); g.rotateZ(Math.PI/2); g.rotateX(r()*6); g.rotateY(r()*3.14); g.translate(x,y0+rr*.86,z); B.geo(g,col); }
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
function emiliaRovina(B,casa){ var r=RM.casuale(410), tel=RM.piccolo, i, x, h, z;
  prisma(B,SALA,0,.1,TERRA);                                                                                                              // la terra e le macerie sul pavimento: un metro
  for(i=0;i<11;i++){ x=-4+i*.83+r()*.4; z=-.85+1.7*r(); prato(B,x,z,.1045,.28+.3*r(),.2+.2*r(),r); }
  for(i=0;i<(tel?10:18);i++){ x=-4.2+8.6*r(); z=(i%3===0)?.95-.2*r():(i%3===1)?-1.05+.25*r():-.8+1.6*r(); mucchio(B,x,z,.095,.2+.25*r(),.14+.16*r(),.07+.14*r(),(i%2)?NUC:TERRA,r,i%4===0?1:i%5===0?2:0); }
  for(i=0;i<16;i++){ x=-4.2+i*.57; [-.55,.55].forEach(function(z){ var a=r(); if(a<.55) B.cilindro(.07,.07+.3*r()*r(),x+(r()-.5)*.08,.06,z,AFR,.063,tel?6:8); else if(a<.68) rocchio(B,x+.15*r(),z+(r()-.5)*.4,.1,.062,.25+.3*r(),AFR,r); }); }      // i monconi delle colonne di africano, in gran parte sepolti, e qualche fusto caduto
  muro(B,WN,-1.35,EE,-1.35,.14,0,cresta(r,EE-WN,.14,.8),TR,r);                                                                              // il muro nord, più basso (fino a 8-9 m)
  muro(B,-4.9,1.3,EE-.02,1.3,.11,0,cresta(r,EE+4.9,.45,1.02),MT,r);                                                                          // il muro di mattoni dietro le botteghe, a cima irregolare (6-12 m: SCHEMA, dura fino all'847)
  muro(B,EE-.12,-1.3,EE-.12,1.28,.22,0,cresta(r,2.6,.2,.7),TR,r);
  muro(B,-4.27,-1.31,-4.9,1.33,.2,0,cresta(r,2.7,.25,.85),TR,r);
  for(i=0;i<6;i++) B.scatola(.5+.8*r(),.07,.07,-3.6+7.2*r(),.1,-.85+1.7*r(),CARB,r()*3.14);
  /* le botteghe: tramezzi di tufo alti verso il muro di dietro e calati verso il portico, sulla fronte qualche tratto e qualche porta con l'architrave */
  prisma(B,pianta(ZA+.06,ZT),0,.03,TERRA);
  var xe0=casa?.5:XA0, x00=xw(ZT)+.25, passo=(xe0-x00)/12;
  for(i=0;i<=12;i++){ x=x00+i*passo+(r()-.5)*.03; var h0=.3+.55*r(), h1=.05+.3*r(); (function(h0,h1){ var onda=cresta(r,.75,-.07,.07), hf=function(s){ return Math.max(.04,h0+(h1-h0)*s/.7+onda(s)); }, a=RV().h2(i,61), b=RV().h2(i,62), dov=.12+.42*a, giu=.05+.16*b;      // 27 dicembre 2026: i tramezzi calavano dritti e parevano dodici scale uguali; ora ognuno resta alto fino a dove si è rotto, poi scende in poco spazio
      hf.vero=function(s){ var t=Math.max(0,Math.min(1,(s-dov)/giu)); t=t*t*(3-2*t); return Math.max(.05,h0*(.82+.3*b)+(h1-h0*(.82+.3*b))*t+(RV().onda(s*4+i*3,.5,63)-.5)*.1); }; hf.tufo=!!casa; muro(B,x,ZA+.05,x,ZT-.03,.09,0,hf,(i%4===1)?TUF3:TU,r); })(h0,h1); }
  for(i=0;i<12;i++){ x=x00+i*passo; var a=r();
    if(a<.24&&i>0){ B.scatola(.07,.34,.1,x+.1,0,ZT-.05,TR).scatola(.07,.34,.1,x+passo-.1,0,ZT-.05,TR).scatola(passo-.08,.065,.12,x+passo/2,.34,ZT-.05,TR2,(r()-.5)*.03); var cp=cresta(r,.12,.35,.55); cp.tufo=!!casa; muro(B,x+passo-.14,ZT-.05,x+passo-.02,ZT-.05,.09,0,cp,TU,r); }
    else if(a<.74){ var lw=passo*(.35+.6*r()); var cl=cresta(r,lw,.05,.4); cl.tufo=!!casa; muro(B,x+.04,ZT-.05,Math.min(xe0-.02,x+.04+lw),ZT-.05,.1,0,cl,TU,r); }
    if(r()<.6) mucchio(B,x+passo*(.3+.4*r()),ZA+.2+.4*r(),.025,.12+.12*r(),.1+.1*r(),.05+.09*r(),(i%2)?NUC:TU,r,i%5===2?1:0); }
  /* portico: pavimento, gradini, colonnato di granito rosso su piedistalli di marmo, architrave; il tetto a una falda sta dove lo tiene la casa */
  var ltP=B.lt; B.lt=.37; gradini(B,ZF,xw(ZF)+.04,XA0-.02,Y0);      // 27 dicembre 2026, sera (i giudici: «la stessa chiazzatura sfocata»): lastre coi giunti, l'erba e i pezzi mancanti dei pavimenti lasciati; la misura delle lastre è schema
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
  var l0=B.lt; B.lt=-.52; for(x=xs+.15;x<(casa?.4:xe);x+=pc){ var a=r(); if(a<.55) continue; var lz=a<.75?.3+.2*r():ZF-ZT; var g=new THREE.BoxGeometry(.035,.035,lz); g.rotateX(a<.75?.5:.2); g.rotateY((r()-.5)*.25); g.translate(x+(r()-.5)*.08,yt+.066-(a<.75?.09:0),a<.75?ZT+lz/2:(ZF+ZT)/2-.04); B.geo(g,P.legnoNudo); } B.lt=l0;      // le travi del tetto rimaste, qualcuna spezzata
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
  if(!rov||true){ B.dentro(xe+.07,GA,ZN,PI,function(B){ trabeazione(B,xe+.07-(GXA-.07),0,pas,.07); }); }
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
  prisma(B,[[sol[0]+T,GZ1+.0],[sol[1]-T,GZ1+.0],[sol[1]-T,ZN+T],[sol[0]+T,ZN+T]].map(function(p){return [p[0],p[1]];}).reverse().reverse(),GA-.04,GT-.02,MA);
  B.lt=.3; prisma(B,[[sol[0]+T,GZ1],[sol[1]-T,GZ1],[sol[1]-T,ZN+T],[sol[0]+T,ZN+T]],GT-.02,GT,COCCIO); B.lt=lt0;
  B.dentro(xe+.07,GT,ZN+.03,PI,function(B){ B.scatola(xe+.14-(GXA-.07),.07,.03,(xe+.14-(GXA-.07))/2-.07+.0,0,0,MA); });                  // parapetto basso della terrazza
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
function frana(B,x,w,za,zb,ya,yb,s,col){ var tel=RM.piccolo||RM.telDef, l0=B.lt, n=tel?6:12, m=tel?3:6, V=RV(), G=[], i, k; B.lt=2;
  for(k=0;k<=m;k++){ G.push([]); for(i=0;i<=n;i++){ var v=k/m, u=i/n*2-1, lar=w*(.55+.6*v)*(1+.25*(V.onda(v*3+1,u>0?1.5:4.5,s)-.5)), px=x+u*lar+.03*(V.onda(u*4,v*4,s+1)-.5), pz=za+(zb-za)*v, prof=Math.max(0,1-u*u), y=yb+(ya-yb)*Math.pow(1-v,1.25)*(.35+.65*prof)+.03*(V.onda(u*5+3,v*5,s+2)-.4)*prof*(1-v*.6); if(i===0||i===n||k===m) y=(k<=m*.45?ya-.034-(ya-yb)*v*1.1:yb)-.006; G[k].push([px,Math.max(yb-.008,y),pz]); } }
  for(k=0;k<m;k++) for(i=0;i<n;i++){ B.quad(G[k][i],G[k][i+1],G[k+1][i+1],G[k+1][i],col); }
  B.lt=l0; var P0=P?P.travertino:col; if(!tel) for(i=0;i<9;i++){ var a=V.h2(i,s+5)*2-1, b=.25+.75*V.h2(i,s+6), e=.018+.04*Math.pow(V.h2(i,s+7),2); RM.sassoRotto&&RM.sassoRotto(B,x+a*w*(.5+.5*b),yb+(ya-yb)*Math.pow(1-b,1.25)*.7+e*.15,za+(zb-za)*b,e*1.5,e*.8,e,V.h2(i,s+8)*6,.2,.15,i%3?P0:MT,s*9+i); } }
function giuliaRovina(B,nb,xe){ var TR=MR1, TR2=MR2;      // 26 dicembre 2026: ciò che resta della fronte è marmo bianco, non travertino (Platner e Ashby; LTUR I): il pilastro di travertino di oggi è moderno

  var r=RM.casuale(700), tel=RM.piccolo, i, x, z, h, k, l0=B.lt;
  terraSopra(B,GXW+.06,ZN+.05,GXE-.06,ZS-.06,G0,.03,TERRA,11);                                              // terra ed erba sopra il pavimento: l'orlo si spegne storto sul marmo (prima una lastra dal bordo dritto)
  [[-3.9,.42],[-2.05,.3],[-.35,.5],[1.25,.34]].forEach(function(q,j){ frana(B,q[0],q[1],ZN+.16,ZN-.2-.07*j%.1,G0+.026,0,31+j,j%2?TERRA:NUC); });      // la terra e i calcinacci scesi dall'orlo verso la via Sacra: quanti e dove, schema
  var Yt=G0+.03, recG=function(px,pz){ return Math.min(px-GXW-.1,GXE-.1-px,pz-ZN-.1,ZS-.1-pz); }; B.recinto=recG;
  for(i=0;i<22;i++){ x=-4.5+9.4*r(); z=-1.9+4*r(); prato(B,x,z,Yt+.0045,.25+.35*r(),.18+.25*r(),r); }
  /* le file di pilastri di mattone: ognuno rotto a modo suo. 0: al primo filare; 1: basso; 2: mezzo; 3: fino all'imposta. Gli archi e gli attacchi stanno dove si legge dalla piazza */
  var IMP=.66;
  function fila(zz,n,xa,pasf,quote,w,d,col,regge){ var j, xs=[]; for(j=0;j<n;j++){ var xx=xa+j*pasf, t=quote[j%quote.length], hh=t===0?.035+.05*r():t===1?.14+.2*r():t===2?.38+.24*r():IMP; xs.push(xx);
      var big=t<2&&r()<.5?1.35:1; var mx=xx+(r()-.5)*.02, mz=zz+(r()-.5)*.015, mw=w*(.9+.24*r())*big, md=d*(.9+.2*r())*big; moncone(B,mx,mz,G0,mw,md,hh,t===0?TR2:col,r,t===3); if(t<3) crolloPilastro(B,mx,mz,Yt-.004,md,IMP-hh,t===0?TR2:col,semeDi(mx,mz,hh),t===0,0);
      if(t===3){ B.scatola(w+.034,.026,d+.034,xx,G0+IMP-.01,zz,TR2,(r()-.5)*.07); moncone(regge(j)?MUTO:B,xx,zz,G0+IMP+.014,w*.98,d*.98,.05+.2*r(),col,r); }      // l'imposta di marmo e il moncone sopra; dove il pilastro regge gli archi sopra c'è il loro muro (rinfianco), non anche il moncone
      if(r()<.45) mucchio(B,xx+(r()-.5)*.2,zz+(r()<.5?-1:1)*(.1+.08*r()),Yt-.004,.12+.14*r(),.1+.1*r(),.05+.09*r(),(j%2)?NUC:MT2,r,0); }
    return xs; }
  var X0=CX0+.1, DX=(CX1-CX0-.2)/14;
  var A0=fila(CZ0,15,X0,DX,[3,3,3,3,3,2,1,0,1,3,3,3,3,3,3],.13,.13,MT,function(j){ return j<=4||j>=9; });
  var A1=fila(CZ1,15,X0,DX,[2,1,3,3,3,3,3,3,0,1,3,3,3,2,3],.13,.13,MT,function(j){ return (j>=2&&j<=7)||(j>=10&&j<=12); });
  var muroSu=function(y){ var c=cresta(r,10,y-.07,y+.12); return function(x){ return c(x+5); }; };
  /* 27 dicembre 2026 (i giudici: «scatole in fila»): non più pilastri sparsi, ma due tratti di arcate per fila, col muro sopra rotto in alto, e in mezzo il crollo, coi monconi e i cumuli proprio lì sotto */
  var r2=RM.casuale(701), AI=G0+IMP+.018, arcate=function(A,z,da,a,y,aS,aD){ var su=muroSu(y), k; for(k=da;k<a;k++) arcata(B,A[k],A[k+1],z,AI,.13,.11,0,1,su,MT,r); for(k=da;k<=a;k++){ rinfianco(B,A[k],z,AI,.13,.11,su,MT,k===da?-1:k===a?1:0,(DX-.13)/2,k===da?aS:aD); mucchio(B,A[k]+.03*(r2()-.5),z+.03*(r2()-.5),Yt-.004,.13+.07*r2(),.12+.05*r2(),.035+.045*r2(),k%2?NUC:TERRA,r2,k%3===1?1:0); } }, sA=function(x){ return G0+1.02; };
  B.archiPieni=true; arcate(A0,CZ0,0,4,G0+1.62,false,true); arcate(A0,CZ0,9,14,G0+1.24,true,false); arcate(A1,CZ1,2,7,G0+1.36,true,true); arcate(A1,CZ1,10,12,G0+1.2,true,true);
  B.senzaSpalla=true;
  arcata(B,A0[4],A0[5],CZ0,AI,.13,.11,0,.3,sA,MT,r2); arcata(B,A0[8],A0[9],CZ0,AI,.13,.11,.74,1,sA,MT,r2); arcata(B,A1[1],A1[2],CZ1,AI,.13,.11,.8,1,sA,MT,r2); arcata(B,A1[7],A1[8],CZ1,AI,.13,.11,0,.3,sA,MT,r2); arcata(B,A1[9],A1[10],CZ1,AI,.13,.11,.76,1,sA,MT,r2); arcata(B,A1[12],A1[13],CZ1,AI,.13,.11,0,.24,sA,MT,r2); B.senzaSpalla=false;
  /* la seconda fila davanti (z=GZ1) e la fronte, a est delle campate in piedi */
  var nf=GNB-nb, qf=[2,0,1,3,3,0], qg=[3,3,1,0,3,3];      // a est il crollo sta fra le campate in piedi e l'angolo
  var F=[], Gq=[];
  for(k=0;k<nf;k++){ x=GXA+(nb+1+k)*GPAS; var t=qf[k%qf.length], hk; F.push(x);      // la fronte: blocchi di travertino, qualche nucleo di mattoni
    if(t===0){ var h0=.05+.06*r(); blocchi(B,x,ZN,G0,.15,.14,h0,TR,r); crolloPilastro(B,x,ZN,Yt-.004,.14,IMP-h0,TR,semeDi(x,ZN,h0),true,1); }
    else if(t===3){ blocchi(B,x,ZN,G0,.15,.14,IMP,TR,r,true); B.scatola(.19,.03,.16,x,G0+IMP-.005,ZN,TR2,(r()-.5)*.06); moncone(MUTO,x,ZN,G0+IMP+.035,.13,.12,.06+.12*r(),MT,r); }      // sopra c'è il muro degli archi (rinfianco)
    else { hk=t===1?.14+.14*r():.34+.22*r(); blocchi(B,x,ZN,G0,.15,.14,hk,TR,r); crolloPilastro(B,x,ZN,Yt-.004,.14,IMP-hk,TR,semeDi(x,ZN,hk),true,1); }
    if(t>0) ordineRotto(B,x,ZN,t===3?IMP:hk,r2);
    if(r()<.7) mucchio(B,x+GPAS*(.3+.4*r()),ZN+.3+.22*r(),Yt-.004,.16+.18*r(),.1+.12*r(),.05+.1*r(),(k%3)?NUC:TR2,r,k%4===1?1:k%4===3?2:0); }
  var sF=muroSu(G0+1.06), sF2=muroSu(G0+1.1); arcata(B,F[3],F[4],ZN,G0+IMP+.035,.15,.12,0,1,sF,MT,r); arcata(B,F[4],F[5],ZN,G0+IMP+.035,.15,.12,0,1,sF2,MT,r); [[3,sF,-1],[4,sF,0],[5,sF2,1]].forEach(function(q){ rinfianco(B,F[q[0]],ZN,G0+IMP+.035,.15,.12,q[1],MT,q[2],(GPAS-.15)/2,q[0]===3); }); B.senzaSpalla=true; arcata(B,F[2],F[3],ZN,G0+IMP+.035,.15,.12,.74,1,sA,MT,r2); B.senzaSpalla=false;      // sulla fronte, verso l'angolo est, restano due archi del nucleo di mattoni, senza il marmo
  for(k=0;k<nf;k++){ x=GXA+(nb+1+k)*GPAS; var u=qg[k%qg.length];
    Gq.push(x); var hg=u===0?.06+.05*r():u===1?.16+.2*r():u===2?.42+.22*r():IMP; moncone(B,x,GZ1,G0,.13,.12,hg,(u===0)?TR2:MT,r,u===3); if(u<3) crolloPilastro(B,x,GZ1,Yt-.004,.12,IMP-hg,(u===0)?TR2:MT,semeDi(x,GZ1,hg),u===0,0);
    if(u===3){ B.scatola(.164,.026,.154,x,G0+IMP-.01,GZ1,TR2,0); moncone(k<2||k>3?MUTO:B,x,GZ1,G0+IMP+.014,.128,.118,.06+.16*r(),MT,r); }
    if(r()<.55) mucchio(B,x+(r()-.5)*.3,GZ1+(r()<.5?-.2:.22),Yt-.004,.14+.16*r(),.1+.12*r(),.05+.09*r(),(k%2)?NUC:MT2,r,k%5===2?1:0); }
  var sG=muroSu(G0+1.12); arcata(B,Gq[0],Gq[1],GZ1,AI,.13,.11,0,1,sG,MT,r2); var sG2=muroSu(G0+1.16); arcata(B,Gq[4],Gq[5],GZ1,AI,.13,.11,0,1,sG2,MT,r2); B.senzaSpalla=true; arcata(B,Gq[1],Gq[2],GZ1,AI,.13,.11,0,.26,sA,MT,r2); B.senzaSpalla=false;
  [[0,sG,-1],[1,sG,1],[4,sG2,-1],[5,sG2,1]].forEach(function(q){ rinfianco(B,Gq[q[0]],GZ1,AI,.13,.11,q[1],MT,q[2],(GPAS-.13)/2,q[0]===1); });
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
    arcata(B,zz[0],zz[1],0,G0+.855,.14,.12,0,1,muroSu(G0+1.32),TR,r); arcata(B,zz[1],zz[2],0,G0+.855,.14,.12,0,1,muroSu(G0+1.26),TR,r);
    arcata(B,zz[2],zz[3],0,G0+.855,.14,.12,0,1,muroSu(G0+1.2),TR,r); B.senzaSpalla=true; arcata(B,zz[3],zz[4],0,G0+.855,.14,.12,0,.28,muroSu(G0+1.2),TR,r2); arcata(B,zz[4],zz[5],0,G0+.855,.14,.12,.74,1,muroSu(G0+1.2),TR,r2); B.senzaSpalla=false; arcata(B,zz[7],zz[8],0,G0+.855,.14,.12,0,1,muroSu(G0+1.18),TR,r2); arcata(B,zz[6],zz[7],0,G0+.855,.14,.12,0,1,muroSu(G0+1.24),TR,r); arcata(B,zz[5],zz[6],0,G0+.855,.14,.12,0,1,muroSu(G0+1.16),TR,r);
    [[0,1.3,-1],[1,1.27,0],[2,1.22,0],[3,1.2,1],[5,1.17,-1],[6,1.2,0],[7,1.2,0],[8,1.18,1]].forEach(function(q){ rinfianco(B,zz[q[0]],0,G0+.855,.14,.12,function(){ return G0+q[1]; },TR,q[2],(p2-.14)/2,q[0]===3||q[0]===5); });
    for(j=0;j<8;j++) if(r()<.7) mucchio(B,zz[j]+p2*.5,.3+.25*r(),Yt-.004,.14+.16*r(),.1+.1*r(),.05+.1*r(),(j%2)?NUC:TR2,r,j%3===1?2:0); }); B.recinto=recG; B.archiPieni=false;
  /* il muro di fondo (parete sud, di tufo), continuo e rotto, con tre tratti alti dove poggiavano le volte del corridoio (27 dicembre 2026, sera: gli spicchi di volta che ne pendevano erano un'invenzione e sembravano massi incollati al muro: tolti; ai piedi restano le macerie) */
  var SP=[-2.6,.5,3.4], cs=cresta(r,GXE-GXW,.46,1.0);
  var fondo=function(s){ var xx=GXW+.25+s, h=cs(s), j; for(j=0;j<SP.length;j++){ var d=Math.abs(xx-SP[j]-.3); if(d<.62) h=Math.max(h,1.16-Math.max(0,d-.4)*1.8); } return h; }; fondo.tufo=true; fondo.lati=-1; fondo.quanti=6; muro(B,GXW+.25,ZS-.06,GXE-.25,ZS-.06,.13,G0,fondo,TU,r);
  SP.forEach(function(sx,j){ spicchio0(MUTO,sx,sx+.55+.08*j,ZS-.12,G0+.62,.5,[1.1,.85,1.25][j],r); mucchio(B,sx+.3,ZS-.45,Yt-.004,.34,.2,.14,NUC,r,j===1?2:0); });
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
  B.lt=2; for(i=0;i<6;i++){ var t=r()*6.28, q=.16+.13*r(), px=cx+Math.cos(t)*q, pz=cz+Math.sin(t)*q, rr=.028+.045*r(), yc=quota(B,px,pz,rr*1.3,y0+.0085), A=[], mm=liscio(12,.45,.95); for(k=0;k<12;k++){ var m=rr*mm[k]; A.push([px+Math.cos(k*.5236)*m,yc,pz+Math.sin(k*.5236)*m]); }
    for(k=0;k<12;k++) B.tri([px,yc+.001,pz],A[(k+1)%12],A[k],CALCE); }      // la calce sparsa attorno
  var NS=26, H=[]; for(i=0;i<NS;i++) H.push(y0+.009+.006*r());      // l'anello di malta, basso
  for(i=0;i<NS;i++){ var a=i*6.2832/NS, a1=(i+1)*6.2832/NS; if(bocca((a+a1)/2)) continue; var h0=H[i], h1=H[(i+1)%NS];
    B.quad(P1(a,.14,y0-.006),P1(a1,.14,y0-.006),P1(a1,.129,h1),P1(a,.129,h0),MALTA); quadSu(B,P1(a,.129,h0),P1(a1,.129,h1),P1(a1,.108,h1),P1(a,.108,h0),MALTA); B.quad(P1(a1,.104,y0-.006),P1(a,.104,y0-.006),P1(a,.108,h0),P1(a1,.108,h1),MALTA); }
  B.lt=.48;
  var an=r(), fine=an+6.2832;      // un solo giro di pietre di 15-30 cm, annegate nella malta per più di metà
  while(an<fine-.1){ var w=r()<.35?.012+.007*r():.021+.011*r(), am=an+w*.5/.122; an+=(w+.001+.004*r())/.122; if(bocca(am)) continue;
    var hs=.009+.013*r(); sasso(B,w,hs,.02+.018*r(),cx+Math.cos(am)*(.116+.012*r()),y0+.009+.006*r(),cz+Math.sin(am)*(.1205+.004*r()),TIPI[Math.floor(r()*5)],(r()-.5)*.25,-am-1.5708+(r()-.5)*.3,(r()-.5)*.25,r); }
  B.lt=2; B.cilindro(.108,.014,cx,y0-.006,cz,CARB,.1,14); B.cilindro(.065,.016,cx,y0+.004,cz,CALCE,.012,11);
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
