/* I tre templi del Foro che stanno sotto il Campidoglio, rifatti sulle fonti (25 dicembre 2026): Saturno, Vespasiano e Tito, Concordia.
   Fonti: src/testi/dossier/ricerca-17-5-saturno-vespasiano.md (misure, fonti lette), templi-foro.md (tabelle per chi costruisce), ricostruzioni di Commons guardate (Saturno di fronte e di fianco, Vespasiano di fianco).
   Locale come in js/monumenti.js: 1 unità = 10 m. Nel riferimento interno di ogni tempio (B.dentro(...,PI/2,...)) x corre lungo la fronte e +z è la fronte.
   I tre hanno ciascuno due fasi nella stessa maglia (si veda il blocco «I tre templi del Foro dal 700» in fondo a js/monumenti.js): rov=0 intero, rov=1 dal 700 (tetto in parte caduto, il resto in piedi),
   per la Concordia rov=2 dal 790 (demolita sotto Adriano I: restano il podio, la soglia, tratti bassi di muro e il cumulo di macerie verso il Foro). Misure e ipotesi: schede in js/dati.js. */
(function(){
'use strict';
var RM=window.RM; if(!RM||RM.guasto) return;
var P=RM.P, PI=Math.PI;
RM.templiForo=function(K){
var CONC=K.CONC, tmTrab=K.tmTrab, tmLat=K.tmLat, tmMuroRotto=K.tmMuroRotto, tmBlocchi=K.tmBlocchi, tmScritta=K.tmScritta, tmScanal=K.tmScanal, suSuolo=K.suSuolo;
var M=P.marmo, T=P.travertino, MT=P.mattone, COPPI=P.coppi, tel0=function(){ return RM.telDef||RM.piccolo; };
var G=RM.PIETRE.granito, GR=RM.PIETRE.granitorosa, MET=RM.col(0xd6d3c9), TERRA=RM.col(0x7a6a55);

/* ---------- pezzi comuni ---------- */
function lati(){ return RM.piccolo?7:RM.telDef?10:18; }
/* quota minima del suolo disegnato sotto un rettangolo del riferimento interno (ix lungo la fronte, iz verso la fronte); sue(mx,mz) è suSuolo nel riferimento del monumento: mx=iz, mz=-ix */
function minSuolo(sue,x0,x1,z0,z1){ var m=0, i, j; for(i=0;i<=4;i++) for(j=0;j<=4;j++){ var v=sue(z0+(z1-z0)*j/4,-(x0+(x1-x0)*i/4)); if(v<m) m=v; } return m; }
/* base attica: plinto, toro, scozia, toro (hb altezza totale) */
function baseAttica(B,x,z,y0,r,hb,c){
  B.scatola(r*2.7,hb*.32,r*2.7,x,y0,z,c);
  B.cilindro(r*1.26,hb*.26,x,y0+hb*.32,z,c,r*1.2,lati()).cilindro(r*1.08,hb*.14,x,y0+hb*.58,z,c,r*1.1,lati()).cilindro(r*1.2,hb*.28,x,y0+hb*.72,z,c,r*1.04,lati());
}
/* fusto liscio rastremato (un sesto in meno in cima), senza giunti */
function fusto(B,x,z,y0,h,r,c){ var l0=B.lt; B.lt=.48; B.cilindro(r*.99,h,x,y0,z,c,r*.84,lati()); B.lt=l0; }
/* capitello ionico (Saturno): echino, cuscino con le volute sui due lati, abaco; (x,z) l'asse, y0 il piede */
function capIonico(B,x,z,y0,r,c,ang){ var ct=Math.cos(ang||0), st=Math.sin(ang||0);
  B.cilindro(r*.9,.014,x,y0,z,c,r*1.04,lati()).cilindro(r*1.04,.014,x,y0+.014,z,c,r*1.1,lati());
  B.scatola(r*3.0,.03,r*1.9,x,y0+.028,z,c,-(ang||0)).scatola(r*3.1,.01,r*2.3,x,y0+.058,z,c,-(ang||0));
  if(!tel0()) B.fine(function(B){ [-1,1].forEach(function(s){ [-1,1].forEach(function(f){ var lx=s*r*1.32, lz=f*r*.97;
      var g=new THREE.CylinderGeometry(r*.5,r*.5,.012,16).rotateX(PI/2).translate(x+lx*ct-lz*st, y0+.044, z+lx*st+lz*ct); B.geo(g,c); }); }); });
}
/* una trave obliqua nel piano x-y (un puntone): da (x0,y0) a (x1,y1) a profondità z, sezione s x s */
function puntone(B,x0,y0,x1,y1,z,s,c){ var L=Math.hypot(x1-x0,y1-y0), a=Math.atan2(y1-y0,x1-x0);
  var g=new THREE.BoxGeometry(L,s,s).rotateZ(a).translate((x0+x1)/2,(y0+y1)/2,z); B.geo(g,c); }

/* ---------- SATURNO ---------- */
/* PIANTA (Hülsen, Platner e Ashby, Commons: ricostruzione di fronte e di fianco, guardata): podio a due piani con due scale fra due avancorpi pieni; sei colonne ioniche di granito in fronte, 13 m con base e capitello,
   fusto 11,65 m di 1,35 m; cella di blocchi; fregio-architrave in un pezzo con l'iscrizione del restauro; frontone con cornice che sporge. Le altezze dei due piani (4,5 e 4 m) sono un calcolo sulla ricostruzione di Commons,
   non una misura: sul vicus Iugarius il podio visibile sale a circa 10 m, sul clivo a circa 4 (secondo calcolo). Dal 700, nella fase rov=1: portico e frontone ancora interi, tetto sulla cella in parte caduto, muri crepati. */
function saturno(B,rov,o){
  var R=rov, tel=tel0(), hp=.85, hl=.45, r=.0675, hc=1.3, zf=1.22, xc=.92, pas=(2*xc)/5, y1=hp+hc, zw=.30, zb=-1.45, i, ha=.16, XL=1.125, XU=1.05;
  var sue=o?suSuolo(o.x,o.z,o.ry):function(){ return 0; };
  var gm=minSuolo(sue,-XL,XL,-1.7,2.6)-.03, ZL0=-1.65, ZL1=2.0, ZU0=-1.55, ZU1=1.5;
  B.ordine='ionico';
  B.dentro(0,0,0,PI/2,function(B){
    /* il podio: piano basso (4,5 m) lungo fino a 2,0, avancorpi bassi e scala bassa; piano alto (4 m) con avancorpi alti e scala alta; la base scende fino al suolo disegnato.
       Ogni corpo ha in cima una lastra di cornice di marmo che sporge di 1,5 cm per lato (fa ombra sulla parete) e alta 3,5 cm; il corpo finisce un centimetro dentro la lastra, così nessuna faccia coincide con un'altra */
    var ct=M, mz=function(a,b){ return (a+b)/2; };      // 26 dicembre 2026 (Ricerca 25): il marmo di Saturno fu bruciato nelle calcare solo nel Quattrocento (Poggio lo vide quasi intero nel 1402): nell'800 e nell'852 c'è ancora, sporco
    function corpo(cx,w,z0,z1,yb,yt,lastraDa,lastraA){ B.scatola(w,yt-.01-yb,z1-z0,cx,yb,mz(z0,z1),ct); B.scatola(w+.03,.035,(lastraA-lastraDa)+.03,cx,yt-.035,mz(lastraDa,lastraA),M); }
    corpo(0,2*XL,ZL0,ZL1,gm,hl,ZL0,ZL1);      // piano basso
    corpo(0,2*XU,ZU0,ZU1,hl-.02,hp,ZU0,ZU1);      // piano alto
    [-1,1].forEach(function(s){
      corpo(s*(.3+(XL-.3)/2),XL-.3,ZL1-.01,ZL1+.6,gm,hl,ZL1+.03,ZL1+.6);      // avancorpo basso (8,3 m di lato, fino a 2,6)
      corpo(s*(.3+(XU-.3)/2),XU-.3,ZU1-.01,ZU1+.5,hl-.02,hp,ZU1+.03,ZU1+.5);      // avancorpo alto
      B.scatola(XL-.3+.016,.06-gm-.01,.02,s*(.3+(XL-.3)/2),gm+.01,ZL1+.61,M);      // zoccolo davanti agli avancorpi bassi
    });
    B.gradinata(.296,hl,ZL1+.02,ZL1+.6,T,null,Math.max(0,sue(ZL1+.62,0)-(o&&o.quota!=null?.05:0)),22);
    B.gradinata(.296,hp,ZU1+.02,ZU1+.4,T,null,hl,20);
    /* le colonne: sei di granito grigio in fronte, di granito rosso ai lati (due file nell'intero, una nella rovina) */
    var col=[]; for(i=0;i<6;i++) col.push([-xc+i*pas,zf,G]); [-1,1].forEach(function(sg){ col.push([sg*xc,zf-pas,GR]); if(!R) col.push([sg*xc,zf-2*pas,GR]); });
    var hb=.065, hcap=.075;
    col.forEach(function(q,j){ baseAttica(B,q[0],q[1],hp,r,hb,M); fusto(B,q[0],q[1],hp+hb,hc-hb-hcap,r,q[2]); capIonico(B,q[0],q[1],y1-hcap,r,M,0);
});
    /* la cella: muri di travertino, porta, zoccolo; nella rovina in piedi ma crepati e rotti in cima */
    var xo=.855, th=.12, zr=-.45;      // zr: dove nella rovina il muro della cella smette di essere intero
    if(!R){ B.scatola(2*xo,hc,th,0,hp,zw-th/2,M).scatola(2*xo,hc,th,0,hp,zb+th/2,M); [-1,1].forEach(function(s){ B.scatola(th,hc,zw-zb-2*th+.004,s*(xo-th/2),hp,(zw+zb)/2,M); });      // 26 dicembre 2026: in uso i muri sono rivestiti di marmo come il podio (il rivestimento del podio è nelle fonti, quello della cella è un'ipotesi); dal 700 si vede il travertino
      if(!tel) B.fine(function(B){ var zm=(zw+zb)/2, Lz=zw-zb; B.anello(2*xo+.05,.07,Lz+.05,0,hp,zm,M).anello(2*xo+.026,.03,Lz+.026,0,hp+.07,zm,M).anello(2*xo+.03,.05,Lz+.03,0,hp+hc-.09,zm,M).anello(2*xo+.05,.03,Lz+.05,0,hp+hc-.04,zm,M); [-1,1].forEach(function(s){ [zw-.06,zb+.06].forEach(function(z){ B.scatola(.13,hc-.17,.13,s*(xo-.055),hp+.08,z,M); }); }); }); }
    else { [-1,1].forEach(function(s){ B.scatola(xo-.23,hc,th,s*(xo+.23)/2,hp,zw-th/2,M); }); B.scatola(.46,hc-.86,th,0,hp+.86,zw-th/2,M);      // 27 dicembre 2026: nella rovina la porta è un vano aperto nel muro; i battenti (di bronzo o di legno: ipotesi) non ci sono più
      tmMuroRotto(B,-xo,zb+th/2,xo,zb+th/2,hc*.85,th,M,hp,2,.6); [-1,1].forEach(function(s,k){ B.scatola(th,hc,zw-th-zr,s*(xo-th/2),hp,(zw-th+zr)/2,M); tmMuroRotto(B,s*(xo-th/2),zr,s*(xo-th/2),zb+th,hc*.9,th,M,hp,5+k*3,.6); }); }
    if(!R) B.vano(0,hp,zw+.003,1,0,.46,.86,true);
    if(!tel) B.fine(function(B){ B.scatola(.05,.9,.04,-.26,hp,zw+.03,M).scatola(.05,.9,.04,.26,hp,zw+.03,M).scatola(.58,.05,.05,0,hp+.9,zw+.022,M); });
    /* trabeazione: fregio-architrave alto in un pezzo, cornice con mensole; ai lati e dietro nell'intero tutta, nella rovina a pezzi */
    var to={c:M,ext:.07,t:.13,nf:1,ha:ha,hf:0,hc:.05,po:.1,hs:.032,mens:true,den:.083};
    tmTrab(B,-xc,zf,xc,zf,0,1,y1,to);
    [-1,1].forEach(function(s){ tmTrab(B,s*xc,zf,s*xc,R?zr:zb,s,0,y1,tmLat(to,!R)); });
    if(!R){ tmTrab(B,-xc,zb,xc,zb,0,-1,y1,to); B.scatola(2*xc,.04,zf-zw,0,y1+.012,(zf+zw)/2,M); }
    if(!tel) B.fine(function(B){ tmScritta(B,'SENATVS POPVLVSQVE ROMANVS INCENDIO CONSVMPTVM RESTITVIT',zf+.0655+.002,y1+.062,.03,0,RM.col(0x6a5a40)); });
    /* il tetto e il frontone: nell'intero un solo tetto; dal 700 il frontone e il tetto del portico restano, sulla cella il colmo e i puntoni a vista, le tegole a pezzi */
    var y2=y1+ha+.022+.05+.032, ya=y2, RISE=.25;
    if(!R){ B.falde(zf-zb+.2,RISE,2*xc+.34,0,ya,(zf+zb)/2+.02,COPPI,PI/2,M,.11); }
    else {
      var zP1=zf+.1, zP0=zw-.12; B.falde(zP1-zP0,RISE,2*xc+.34,0,ya,(zP1+zP0)/2,COPPI,PI/2,M,.11);
      var zc0=zr, zc1=zP0, W=xc+.17, LG=P.legnoNudo||RM.col(0x4a3a2a);
      B.scatola(.04,.04,zc1-zc0,0,ya+RISE-.018,(zc0+zc1)/2,LG);      // il colmo, in vista
      for(i=0;i<4;i++){ var z=zc1-.08-i*.17; if(i===2) continue; [-1,1].forEach(function(s){ puntone(B,s*.01,ya+RISE-.01,s*W,ya,z,.03,LG); }); }      // puntoni: ne manca uno
      [[-.7,-.12],[.45,-.3]].forEach(function(q){ var x0=q[0], z0=q[1], yy=function(x){ return ya+RISE*(1-Math.abs(x)/W)+.004; }; B.quad([x0,yy(x0),z0],[x0+.22,yy(x0+.22),z0],[x0+.22,yy(x0+.22),z0-.2],[x0,yy(x0),z0-.2],COPPI); });      // qualche tavola e coppi rimasti
    }
    if(R){ tmBlocchi(B,0,2.0,.7,.25,10,T,3,hl-.004); tmBlocchi(B,.3,-.2,.5,.3,8,T,9,hp-.004); tmBlocchi(B,-.4,2.4,.6,.15,5,M,5,0); }
  });
  B.ordine=null; return B; }

/* colonna corinzia: base attica, fusto con scanalature (da vicino), capitello; hc altezza totale (base e capitello compresi) */
function colCorinzia(B,x,z,y0,hc,r,c,hb){ var ha=2*r, tel=tel0();
  baseAttica(B,x,z,y0,r,hb,c); var hs=hc-hb-ha; fusto(B,x,z,y0+hb,hs,r,c); if(!tel) tmScanal(B,x,z,y0+hb,hs,r,c,24);
  RM.capitelloCorinzio(B,x,z,r,y0+hc-ha,ha,0,c); }

/* ---------- VESPASIANO E TITO ---------- */
/* PIANTA: Hülsen pp. 91-92, Platner e Ashby, Middleton pp. 339-340: prostilo esastilo, addossato al Tabularium, scala «cut in between the foundations of the columns»; podio di 5,2 m in fronte; colonne corinzie di marmo scanalate,
   14,2 m con base e capitello e 1,43 m di diametro (Platner dà 15,2 m e 1,57: divergenza detta nella scheda); trabeazione a tre fasce con DIVO VESPASIANO AVGVSTO S P Q R e, sotto, IMPP CAESS SEVERVS ET ANTONINVS PII FELIC AVGG RESTITVER
   (Itinerario di Einsiedeln, ancora intera nel VII secolo); fregio dei fianchi con strumenti sacrificali (Middleton). Il retro tocca il Tabularium. SCHEMA: la forma del frontone, l'altezza dei muri della cella, la fila dei fianchi (tre colonne per lato),
   la rovina del 700-852 (il frontone sul pronao e le sei colonne restano in piedi; il tetto della cella è caduto e l'interno annerito, ipotesi). Il basamento irregolare di travertino rilevato nel 1811 (Camporesi) è un rifacimento: non è copiato. */
function vespasiano(B,rov,o){
  var R=rov, M0=M, tel=tel0(), hp=.52, r=.0715, hc=1.42, zf=1.18, y1=hp+hc, xs=[-.89,-.57,-.26,.26,.57,.89], ha=.13, hf=.12, t=.15, zw=.5, zb=-1.45, xo=.815, th=.14, i, hb=.06, zr=-.3;
  var sue=o?suSuolo(o.x,o.z,o.ry):function(){ return 0; }, gm=minSuolo(sue,-1.12,1.12,-1.55,1.55)-.01, ct=R?T:M;
  B.ordine='corinzio';
  B.dentro(0,0,0,PI/2,function(B){
    /* il podio: corpo di 22 x 21 m, due avancorpi pieni ai lati della scala; zoccolo e cornice che sporgono */
    B.scatola(2.2,hp-.01-gm,2.12,0,gm,-.44,ct); [-1,1].forEach(function(s){ B.scatola(.955,hp-.01-gm,.886,s*.6225,gm,1.063,ct); });
    B.gradinata(.136,hp,.64,1.5,T,null,Math.max(0,sue(1.52,0)-(o&&o.quota!=null?.05:0)),26);
    function bordo(y,h,c,e){ B.scatola(2.2+2*e,h,2.12+e,0,y,-.44-e/2,c); [-1,1].forEach(function(s){ B.scatola(.955+e,h,.886+e,s*(.6225+e/2),y,1.063+e/2,c); }); }
    bordo(gm+.005,.06-gm-.005,M,.012); bordo(hp-.031,.035,M,.015);      // zoccolo e lastra di cornice che sporgono; il corpo finisce un centimetro dentro la lastra
    /* colonne: sei in fronte (la coppia di mezzo più larga), tre per lato (la prima è quella d'angolo) */
    var col=xs.map(function(x){ return [x,zf]; }); [-1,1].forEach(function(s){ col.push([s*.89,zf-.3],[s*.89,zf-.6]); });
    col.forEach(function(q){ colCorinzia(B,q[0],q[1],hp,hc,r,M,hb); });
    /* la cella: muri rivestiti di marmo; nella rovina in piedi con la cima rotta, tetto caduto, interno annerito */
    if(!R){ B.scatola(2*xo,hc,th,0,hp,zw-th/2,M).scatola(2*xo,hc,th,0,hp,zb+th/2,M); [-1,1].forEach(function(s){ B.scatola(th,hc,zw-zb-2*th+.004,s*(xo-th/2),hp,(zw+zb)/2,M); }); }
    else { [-1,1].forEach(function(s){ B.scatola(xo-.25,hc,th,s*(xo+.25)/2,hp,zw-th/2,M); }); B.scatola(.5,hc-.95,th,0,hp+.95,zw-th/2,M);      // la porta senza battenti, come a Saturno (27 dicembre 2026)
      tmMuroRotto(B,-xo,zb+th/2,xo,zb+th/2,hc*.85,th,M,hp,4,.6); [-1,1].forEach(function(s,k){ B.scatola(th,hc,zw-th-zr,s*(xo-th/2),hp,(zw-th+zr)/2,M); tmMuroRotto(B,s*(xo-th/2),zr,s*(xo-th/2),zb+th,hc*.9,th,M,hp,8+k*3,.6); });
      var CB=RM.col(0x2a2622); [-1,1].forEach(function(s){ B.scatola(.006,hc*.62,zw-zb-2*th-.06,s*(xo-th-.004),hp,(zw+zb)/2,CB); }); B.scatola(2*xo-2*th-.04,hc*.62,.006,0,hp,zb+th+.004,CB); }
    if(!R){ B.vano(0,hp,zw+.003,1,0,.5,.95,true); if(!tel) B.fine(function(B){ B.scatola(.06,.97,.05,-.28,hp,zw+.03,M).scatola(.06,.97,.05,.28,hp,zw+.03,M).scatola(.66,.06,.06,0,hp+.95,zw+.022,M); }); }
    /* trabeazione: tre fasce, fregio, cornice con dentelli; iscrizioni; fregio dei fianchi con bucrani e strumenti */
    var to={c:M,ext:.08,t:t,nf:3,ha:ha,hf:hf,hc:.05,po:.1,hs:.03,den:.05};
    tmTrab(B,-.89,zf,.89,zf,0,1,y1,to); [-1,1].forEach(function(s){ tmTrab(B,s*.89,zf,s*.89,R?zr:zb,s,0,y1,tmLat(to,false)); });
    if(!R) B.scatola(2*.89,.04,zf-zw,0,y1+.012,(zf+zw)/2,M);
    if(!tel) B.fine(function(B){ var zz=zf+t/2+.014+.002, ya=y1+2*ha/3+.0;
      tmScritta(B,'DIVO VESPASIANO AVGVSTO S P Q R',zz,ya+.008,.032,0,RM.col(0x6a5a40)); tmScritta(B,'IMPP CAESS SEVERVS ET ANTONINVS PII FELIC AVGG RESTITVER',zf+t/2+.007+.002,y1+ha/3+.004,.03,0,RM.col(0x6a5a40));
      [-1,1].forEach(function(s){ var x=s*(.89+t/2-.002), n=Math.round((zf-(R?zr:.2))/.075), k; for(k=0;k<n;k++){ var z=zf-.05-k*.075, yy=y1+ha+hf*.5-.025; if(k%2) B.cilindro(.026,.006,x+s*.003,yy,z,M,.026,10); else B.scatola(.012,.05,.032,x+s*.004,yy,z,M); } }); });
    /* frontone e tetto: nell'intero un tetto solo; dal 700 il frontone e il tetto del pronao restano, sulla cella il colmo e i puntoni a vista */
    var ya=y1+ha+hf+.022+.05+.03, RISE=.30, W=.89+.2, LG=P.legnoNudo||RM.col(0x4a3a2a);
    if(!R){ B.falde(zf+.1+1.4,RISE,2*.89+.4,0,ya,(zf+.1-1.4)/2,COPPI,PI/2,M,.11); }
    else {
      var zP1=zf+.1, zP0=zw-.1; B.falde(zP1-zP0,RISE,2*.89+.4,0,ya,(zP1+zP0)/2,COPPI,PI/2,M,.11);
      var zc0=zr, zc1=zP0; B.scatola(.04,.04,zc1-zc0,0,ya+RISE-.02,(zc0+zc1)/2,LG);
      [0,1,3].forEach(function(k){ var z=zc1-.08-k*.17; [-1,1].forEach(function(s){ puntone(B,s*.01,ya+RISE-.01,s*W,ya,z,.03,LG); }); });
    }
    if(R){ tmBlocchi(B,0,1.7,.8,.2,8,M,4,0); tmBlocchi(B,.3,-.8,.5,.3,6,M,11,hp-.004); tmBlocchi(B,-.5,2.2,.9,.2,6,T,7,0); }
  });
  B.ordine=null; return B; }

/* ---------- DIVO ADRIANO ---------- */
/* 26 dicembre 2026: prima era un tempietto generico. LTUR III, Hadrianus, divus, templum: periptero di otto colonne per tredici, col vano dietro la cella (opistodomo); podio di otto filari di blocchi, di travertino sotto le
   colonne e di peperino negli intercolumni, su una platea lastricata di marmo; colonne corinzie di marmo proconnesio con base attica e ventiquattro scanalature, architrave a due fasce, fregio convesso, cornice a mensole con la
   sima; muro della cella di peperino (foderato di marmo: Platner e Ashby), che finisce con un pilastro d'anta all'altezza dell'ultima colonna conservata, l'undicesima da est; scala a est. Il fianco nord è quello di piazza di Pietra:
   da OpenStreetMap (way 130920782) il filo esterno va da (-46,97; -82,40) a (-51,06; -82,03), cioè undici colonne in 41 m: interasse 3,95 m. SCHEMA: interasse della fronte, posto del muro d'ingresso della cella, frontone
   senza figure, pendenza del tetto, porta. Il fronte guarda +z */
function adriano(B0){ B0.dentro(0,.08,0,0,function(B){ adriano0(B); }); return B0; }      // 27 dicembre 2026: il pavimento attorno al podio stava fino a 5 cm sopra e 60 cm sotto il suolo, che qui scende verso sud: ora sta sopra dappertutto, su una platea che arriva a terra
function adriano0(B){
  var tel=tel0(), hp=.4, r=.072, hc=1.5, ix=.374, iz=.395, X=3.5*ix, Zf=2.37, Zb=Zf-12*iz, PE=RM.col(0x948c7f), e=.1, y1=hp+hc, i, l0, hb=.072, ha=.158, t=.15;
  B.ordine='corinzio';
  /* platea e podio: il corpo di peperino e, sotto ogni colonna, il pilastro di travertino che sporge un dito */
  B.scatola(2*X+.62,.4,Zf-Zb+1.17,0,-.382,(Zf+Zb)/2+.275,M);
  B.scatola(2*(X+e),hp-.035,Zf-Zb+2*e,0,0,(Zf+Zb)/2,PE);
  B.scatola(2*(X+e)+.03,.045,Zf-Zb+2*e+.03,0,hp-.045,(Zf+Zb)/2,T).scatola(2*(X+e)+.045,.05,Zf-Zb+2*e+.045,0,.012,(Zf+Zb)/2,T);
  if(!tel) B.fine(function(B){ for(var k=0;k<13;k++) B.scatola(2*(X+e)+.012,hp-.1,.2,0,.06,Zf-k*iz,T); for(k=0;k<8;k++) B.scatola(.2,hp-.1,.012,-X+k*ix,.06,Zb-e-.004,T); });
  /* la scala a est fra due guance coi piedistalli */
  B.gradinata(X-.12,hp,Zf+e+.02,Zf+e+.72,T); [-1,1].forEach(function(s){ B.scatola(.2,hp-.004,.7,s*(X-.01),0,Zf+e+.36,PE).scatola(.23,.04,.73,s*(X-.01),hp-.04,Zf+e+.36,T); });
  /* le trentotto colonne */
  function col(x,z){ colCorinzia(B,x,z,hp,hc,r,M,hb); }
  for(i=0;i<8;i++){ col(-X+i*ix,Zf); col(-X+i*ix,Zb); }
  for(i=1;i<12;i++){ col(-X,Zf-i*iz); col(X,Zf-i*iz); }
  /* la cella: muri lisci foderati di marmo, ante coi capitelli, zoccolo e cornice; dietro la porta il muro d'ingresso, in fondo l'opistodomo aperto */
  var xo=2.5*ix+.055, th=.13, z0=Zf-2*iz, z1=Zf-10*iz, zw=z0-iz, zr=z1+iz;
  [-1,1].forEach(function(s){ B.scatola(th,hc,z0-z1,s*(xo-th/2),hp,(z0+z1)/2,M).scatola(th+.03,.09,z0-z1+.03,s*(xo-th/2),hp-.004,(z0+z1)/2,M);
    [z0,z1].forEach(function(z){ B.scatola(th+.03,.15,th+.02,s*(xo-th/2),y1-.15,z-(z>0?1:-1)*th/2,M).scatola(th+.02,hc-.15,th+.012,s*(xo-th/2),hp,z-(z>0?1:-1)*th/2,M); }); });
  B.scatola(2*xo-2*th,hc,th,0,hp,zw-th/2,M).scatola(2*xo-2*th,hc,th,0,hp,zr+th/2,M);
  l0=B.infisso; B.infisso='porta'; B.vano(0,hp,zw+.003,1,0,.5,1.05,true); B.infisso=l0;
  if(!tel) B.fine(function(B){ [-1,1].forEach(function(s){ B.scatola(.07,1.08,.05,s*.29,hp,zw+.02,M); }); B.scatola(.72,.07,.07,0,hp+1.05,zw+.025,M); });
  if(!tel) for(i=0;i<2;i++) [-1,1].forEach(function(s){ col(s*ix*.75,z0-.02-(i?z0-z1-.04:0)); });      // due colonne fra le ante, davanti e dietro (schema)
  /* trabeazione a due fasce sui quattro lati, soffitto dell'ambulacro, frontoni e tetto */
  var to={c:M,ext:.08,t:t,nf:2,ha:.15,hf:.11,hc:.055,po:.11,hs:.035,den:.055};
  tmTrab(B,-X,Zf,X,Zf,0,1,y1,to); tmTrab(B,-X,Zb,X,Zb,0,-1,y1,to); [-1,1].forEach(function(s){ tmTrab(B,s*X,Zf,s*X,Zb,s,0,y1,tmLat(to,true)); });
  B.scatola(2*X-.1,.05,Zf-Zb-.1,0,y1+.02,(Zf+Zb)/2,M);
  var ya=y1+.15+.11+.022+.055+.035, RISE=.44, L=Zf-Zb+.26, W=2*X+.42;
  B.falde(L,RISE,W,0,ya,(Zf+Zb)/2,COPPI,PI/2,M,.12);
  if(!tel) B.fine(function(B){ [-1,1].forEach(function(s){ var z=s>0?Zf+.13:Zb-.13; B.scatola(.15,.055,.1,0,ya+RISE-.02,z,M); [-1,1].forEach(function(q){ B.scatola(.12,.05,.1,q*(W/2-.06),ya+.02,z,M); }); }); });      // degli acroteri solo le basi, basse: le figure non sono note
  B.ordine=null; return B; }

/* ---------- DIVO CLAUDIO ---------- */
/* 26 dicembre 2026: sei colonne in fronte e tre di profondità nel pronao (it.wikipedia «Tempio del Divo Claudio»; pianta marmorea, Stanford, scheda 4b: rivolto a ovest, gradini davanti al podio). Misure, ordine corinzio, marmo,
   altezza, frontone e tetto: SCHEMA, come detto in scheda. Il fronte guarda +z; la scala finisce a z 2,75 */
function claudio(B){
  var tel=tel0(), hp=.35, r=.066, hc=1.4, X=.98, ix=2*X/5, Zf=1.78, Zb=-1.78, e=.1, y1=hp+hc, i, l0, hb=.066, iz=.42, zw=Zf-3*iz+.1, xo=X+.045, th=.13, t=.14;
  B.ordine='corinzio';
  B.scatola(2*(X+e),hp-.035,Zf-Zb+2*e,0,-.004,(Zf+Zb)/2,M).scatola(2*(X+e)+.035,.045,Zf-Zb+2*e+.035,0,hp-.045,(Zf+Zb)/2,M).scatola(2*(X+e)+.05,.055,Zf-Zb+2*e+.05,0,-.01,(Zf+Zb)/2,M);
  B.gradinata(X-.1,hp,Zf+e+.02,2.75,T); [-1,1].forEach(function(s){ var L=2.75-Zf-e-.18; B.scatola(.19,hp-.004,L,s*(X+.0),0,Zf+e+L/2+.018,M).scatola(.22,.04,L+.03,s*(X+.0),hp-.04,Zf+e+L/2+.018,M); });
  for(i=0;i<6;i++) colCorinzia(B,-X+i*ix,Zf,hp,hc,r,M,hb);
  for(i=1;i<3;i++) [-1,1].forEach(function(s){ colCorinzia(B,s*X,Zf-i*iz,hp,hc,r,M,hb); });
  B.scatola(2*xo,hc,th,0,hp,zw-th/2,M).scatola(2*xo,hc,th,0,hp,Zb+th/2,M); [-1,1].forEach(function(s){ B.scatola(th,hc,zw-Zb-2*th+.004,s*(xo-th/2),hp,(zw+Zb)/2,M); });
  if(!tel) B.fine(function(B){ [-1,1].forEach(function(s){ for(var k=0;k<5;k++){ var z=zw-.07-k*(zw-Zb-.14)/4; B.scatola(.014,hc-.12,.11,s*(xo+.004),hp+.06,z,M).scatola(.026,.11,.14,s*(xo+.004),y1-.115,z,M).scatola(.026,.05,.14,s*(xo+.004),hp,z,M); } B.scatola(.02,.1,zw-Zb+.02,s*(xo+.002),hp-.002,(zw+Zb)/2,M); }); });      // lesene e zoccolo dei fianchi (schema)
  l0=B.infisso; B.infisso='porta'; B.vano(0,hp,zw+.003,1,0,.46,.98,true); B.infisso=l0;
  if(!tel) B.fine(function(B){ [-1,1].forEach(function(s){ B.scatola(.065,1.0,.05,s*.27,hp,zw+.02,M); }); B.scatola(.68,.07,.07,0,hp+.98,zw+.025,M); });
  var to={c:M,ext:.08,t:t,nf:3,ha:.14,hf:.1,hc:.05,po:.1,hs:.032,den:.052};
  tmTrab(B,-X,Zf,X,Zf,0,1,y1,to); tmTrab(B,-X,Zb+.03,X,Zb+.03,0,-1,y1,to); [-1,1].forEach(function(s){ tmTrab(B,s*X,Zf,s*X,Zb+.03,s,0,y1,tmLat(to,true)); });
  B.scatola(2*X-.1,.05,Zf-Zb-.14,0,y1+.02,(Zf+Zb)/2+.01,M);
  B.falde(Zf-Zb+.24,.38,2*X+.4,0,y1+.14+.1+.022+.05+.032,(Zf+Zb)/2+.01,COPPI,PI/2,M,.12);
  B.ordine=null; return B; }

/* ---------- CONCORDIA, DAL 790 ---------- */
/* un cumulo di macerie dal profilo irregolare: una calotta a anelli con contorno e altezza modulati, che scende sotto il suolo (-4 cm sul bordo): niente bordo verticale. (x,z) centro, rx e rz i semiassi, h l'altezza */
function cumulo(B,cx,cz,rx,rz,h,seed,c,c2,nb,pz,g,piano){ g=g||function(){ return 0; }; h=h*.8; var h0=h/.8; var NR=7, NS=30, P=[], j, k;
  function pt(jj,kk){ var a=2*PI*(kk%NS)/NS, fr=jj/NR, n1=1+.26*Math.sin(3*a+seed)+.16*Math.sin(5*a+seed*2.3)+.09*Math.sin(9*a+seed*.7), rr=fr*n1;
    var y=jj===NR?-.04:h*(1-Math.pow(fr,1.5))*(.8+.16*Math.sin(2*a+seed*1.7)*Math.sin(fr*5+seed)+.07*Math.sin(7*a+fr*6+seed)); var px=cx+Math.cos(a)*rx*rr, pzz=cz+Math.sin(a)*rz*rr; return [px,y,pzz]; }
  for(j=0;j<=NR;j++){ P[j]=[]; for(k=0;k<NS;k++){ var v=j?pt(j,k):[cx,h,cz]; P[j][k]=[v[0],g(v[0],v[2])+(j===NR?.0045:v[1]*.5+.006),v[2]]; } }      // la calotta sta bassa: la forma la danno le pietre sopra
  for(k=0;k<NS&&!piano;k++){ var k1=(k+1)%NS; B.tri(P[0][0],P[1][k1],P[1][k],c);
    for(j=1;j<NR;j++){ var q=((j*5+k*3)%7<2)?c2:c; B.tri(P[j][k],P[j][k1],P[j+1][k],q); B.tri(P[j][k1],P[j+1][k1],P[j+1][k],q); } }
  var prof=function(x,z){ var dx=(x-cx)/rx, dz=(z-cz)/rz, fr=Math.sqrt(dx*dx+dz*dz); return g(x,z)+(fr>=.95?-.015:h*(1-Math.pow(fr,1.5))*(piano?.3:.8)); };
  /* sopra la calotta, blocchi e schegge di ogni misura, inclinati, che la rendono un mucchio di pietre */
  var i, rs=seed*91.7; function rnd(){ rs=(rs*9301+49297)%233280; return rs/233280; }
  for(i=0;i<(nb||0);i++){ var f=Math.sqrt(rnd())*.92, a=rnd()*2*PI, x=cx+Math.cos(a)*rx*f, z=cz+Math.sin(a)*rz*f, w=.026+.082*Math.pow(rnd(),2.6)*(1-f*.4), hh=w*(.45+.5*rnd()), y=g(x,z)+(prof(x,z)-g(x,z))*(.4+.7*rnd())+(h0*.15)*rnd()*(1-f)-.006;
    K.sasso(B,x,y,z,w*1.3,hh*1.25,w*1.2*(.6+.6*rnd()),rnd()*PI,(rnd()-.5)*.9,(rnd()-.5)*.9,pz[Math.floor(rnd()*pz.length)],i+seed*7); }
  return prof;
}
/* Platner e Ashby: sotto Adriano I (772-795) il tempio minacciava di cadere (Liber Pontificalis I p. 512; che sia la Concordia lo dice Duchesne, nota 123); oggi restano il nucleo del podio, la soglia e pochi pezzi. Nel modello, dal 790:
   statue e nicchie già portate via, colonne e trabeazione giù, il marmo preso per la calce; restano il nucleo del podio (cementizio scuro, con qualche lastra di rivestimento), la soglia di marmo rosato, tratti bassi dei muri della cella e un cumulo di macerie
   verso il Foro. Dimensioni dei tratti di muro, forma e grandezza del cumulo: SCHEMA. La chiesa dei Santi Sergio e Bacco (nata lì accanto) non è disegnata: la sua pianta non è nota. */
function concordiaRovina(B,rov,o){ var C=CONC, hp=C.hp, tel=tel0(), NU=RM.col(0xa89c8a), CE=RM.col(0x9a9588), ROS=RM.col(0xb59b92), sp=.14, zm=(C.zf+C.zb)/2, i, r=.073;
  B.dentro(0,0,C.zc,PI/2,function(B){
    /* il nucleo del podio, scalzato: più basso del tempio intero, con qualche lastra di marmo rimasta ai piedi */
    B.scatola(2*C.xc+.1,hp-.054,C.zf-C.zb+.06,0,0,zm+.02,NU).scatola(2*C.xp+.2,hp-.07,1.34,0,0,.96,NU).scatola(1.7,hp-.02,.6,0,0,1.8,NU);
    tmMuroRotto(B,-C.xc-.06,C.zb-.02,C.xc+.06,C.zb-.02,.3,.05,M,-.012,3,.25); B.scatola(C.xc+1.05,.077,.1,(1.0-C.xc-.05)/2,hp-.064,C.zb-.02,CE); /* un resto di filare sull'orlo posteriore: lì il pendio arriva alla cima del nucleo */ tmMuroRotto(B,-C.xc-.06,C.zb,-C.xc-.06,C.zf,.28,.05,M,0,6,.1); tmMuroRotto(B,C.xc+.06,C.zb,C.xc+.06,C.zf-.4,.22,.05,M,-.012,9,.1);
    tmMuroRotto(B,-C.xp-.1,.3,-C.xp-.1,1.6,.25,.05,M,0,12,.1);
    /* la soglia di marmo rosato, lunga 7 m, e la sua base */
    B.scatola(.7,.03,.2,0,hp-.075,C.zf-.04,ROS).scatola(.76,.03,.26,0,hp-.105,C.zf-.04,M);
    /* tratti bassi dei muri della cella (marmo), a gradoni */
    tmMuroRotto(B,-C.xc+sp/2,C.zb+sp/2,C.xc-sp/2,C.zb+sp/2,.34,sp,M,hp-.07,2,.12);
    [-1,1].forEach(function(s,k){ tmMuroRotto(B,s*(C.xc-sp/2),C.zb+sp,s*(C.xc-sp/2),C.zf-sp,.3,sp,M,hp-.07,5+k*4,.1); });
    tmMuroRotto(B,-C.xc+sp/2,C.zf-sp/2,-.4,C.zf-sp/2,.25,sp,M,hp-.07,14,.1); tmMuroRotto(B,.4,C.zf-sp/2,C.xc-sp/2,C.zf-sp/2,.2,sp,M,hp-.07,17,.1);
    /* due basi di colonna e qualche rocchio sul podio */
    [-1,1].forEach(function(s){ var x=s*1.05, z=1.53; B.scatola(r*2.6,.03,r*2.6,x,hp-.072,z,M).cilindro(r*1.2,.03,x,hp-.042,z,M,r*1.1,12); B.cilindro(r*.99,.12,x,hp-.012,z,M,r*.97,12); });
    [[-.9,1.5],[.2,.6],[-1.4,-.4]].forEach(function(q,j){ var g=new THREE.CylinderGeometry(r*.95,r*.95,.28,12).rotateZ(PI/2).rotateY(.5+j*1.3).translate(q[0],hp-.07+r*.95-.002,q[1]); B.geo(g,M); });
    /* il cumulo di macerie verso il Foro (davanti al pronao, poggiato sul suolo) e blocchi sparsi */
    var sue=o?suSuolo(o.x,o.z,o.ry):null, gd=function(x,z){ return sue?sue(z,C.zc-x)-(o.quota!=null?.05:0):0; };      // il suolo disegnato sotto le macerie (riferimento interno)
    var PZ, NU2=RM.col(0x948977), NU3=RM.col(0xb3a894), CE2=RM.col(0x948f83), PZ=[M,T,CE,NU3,M], fy=cumulo(B,.2,2.5,1.71,.93,.4,1.3,CE,CE2,tel?70:230,PZ,gd), fy2=cumulo(B,-1.55,2.25,.85,.5,.2,4.1,CE2,CE,tel?24:70,PZ,gd), fy3=cumulo(B,2.3,1.2,.7,.55,.14,2.2,CE,NU3,tel?14:45,PZ,gd);
    var bl=[[.55,2.75,.06,.04,2.9,M],[-1.0,2.7,.07,.04,1.2,T],[1.1,2.8,.05,.04,4.1,M],[.3,2.4,.09,.05,.8,M],[-.2,2.7,.07,.04,2.1,M],[.9,2.55,.1,.05,3.3,T],[-.8,2.45,.08,.04,4.4,M],[.5,2.15,.07,.05,5.2,NU3],[1.3,2.3,.06,.04,.9,M],[-.4,2.25,.09,.06,1.7,T],[-1.5,2.2,.07,.04,3.9,M],[2.3,1.25,.06,.04,2.6,M],[.1,2.95,.08,.04,4.8,T]];
    bl.forEach(function(q){ var y=Math.max(fy(q[0],q[1]),fy2(q[0],q[1]),fy3(q[0],q[1]))-.012; B.scatola(q[2],q[3],q[2]*(.7+.4*((q[4]*3)%1)),q[0],y,q[1],q[5],q[4]); });
    [[-.1,2.55,.8],[.9,2.2,2.2],[-1.2,2.6,4.0]].forEach(function(q,jj){ var y=fy(q[0],q[1])-.015; B.scatola(.24,.045,.075,q[0],y,q[1],M,q[2]); B.scatola(.2,.02,.06,q[0]+.01,y+.045,q[1],M,q[2]); });      // pezzi di trabeazione caduti (schema)
    [[1.55,2.0,.5],[-2.1,1.7,2.0]].forEach(function(q){ var g=new THREE.CylinderGeometry(r*.97,r*.97,.15,12).rotateZ(PI/2).rotateY(q[2]).translate(q[0],gd(q[0],q[1])+r*.97-.01,q[1]); B.geo(g,M); });      // rocchi di colonna rotolati sul suolo
    /* il nucleo di calcestruzzo a vista sui fianchi e sulla fronte del podio, dove il rivestimento è stato staccato: sporgenze di pietrame e le tracce vuote dei blocchi (schema) */
    var CV=RM.col(0x4e473d), XF=C.xp+.1;
    for(i=0;i<22;i++){ var sd=i%2?1:-1, zq=.42+((i*.618)%1)*1.12, yq=.02+((i*.37+.13)%1)*(hp-.24);
      B.scatola(.06+.08*((i*.53)%1),.07+.1*((i*.41)%1),.09+.15*((i*.23)%1),sd*XF,yq,zq,i%3?NU2:NU3); }
    for(i=0;i<18;i++){ var fx=(i%2?1:-1)*(.95+((i*.447)%1)*.62), fy0=.02+((i*.37+.31)%1)*(hp-.24);
      B.scatola(.09+.14*((i*.23)%1),.07+.1*((i*.41)%1),.06+.08*((i*.53)%1),fx,fy0,1.63,i%3?NU2:NU3); }
    for(i=0;i<8;i++){ var sd2=i%2?1:-1; B.scatola(.012,.09+.06*((i*.31)%1),.14+.1*((i*.17)%1),sd2*(XF+.004),.08+((i*.29+.1)%1)*(hp-.3),.5+((i*.47+.2)%1),CV);
      B.scatola(.13+.1*((i*.17)%1),.08+.05*((i*.31)%1),.012,sd2*(1.0+((i*.47)%1)*.5),.1+((i*.29+.4)%1)*(hp-.3),1.634,CV); }
    /* mucchi bassi e pezzi anche sopra il podio, dove l'erba cresce fra le pietre */
    [[-1.1,-1.3,.55,.4,.1,6.2,hp-.06],[.9,-.5,.6,.45,.09,2.9,hp-.06],[.1,-1.6,.5,.3,.08,5.1,hp-.06],[-.5,.9,.55,.35,.09,1.9,hp-.07],[1.05,1.05,.4,.35,.07,3.3,hp-.07]].forEach(function(q){
      B.dentro(0,q[6],0,0,function(B){ cumulo(B,q[0],q[1],q[2],q[3],q[4],q[5],CE,CE2,tel?8:34,PZ,null,true); }); });
    tmBlocchi(B,0,-1.0,1.6,.6,8,M,21,hp-.065);
  }); return B; }

return {saturno:saturno, vespasiano:vespasiano, concordiaRovina:concordiaRovina, adriano:adriano, claudio:claudio};
};
})();
