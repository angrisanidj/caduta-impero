/* Templi minori rifatti (26 dicembre 2026): Antonino e Faustina, Ercole Vincitore, Portuno, i quattro di largo Argentina. Il portico d'Ottavia resta in js/monumenti.js (aliOttavia, propileoOttavia).
   Fonti: Platner e Ashby 1929 (Antoninus et Faustina; Mater Matuta), it.wikipedia e en.wikipedia (Tempio di Antonino e Faustina; Tempio di Ercole Vincitore; Tempio di Portuno; Area sacra di Largo Argentina),
   src/testi/dossier/pietre-dei-monumenti.md (materiali). Altezze non dette dalle fonti: SCHEMA, scritto nelle schede di js/dati.js.
   Unità 1 = 10 m. Nel riferimento di ogni tempio x corre lungo la fronte, +z è la fronte. Chi chiama passa o={x,z,ry} (il posto del monumento) per posare tutto sul suolo vero. */
(function(){
'use strict';
var RM=window.RM; if(!RM||RM.guasto) return;
var P=RM.P, PI=Math.PI;
RM.templiMinori=function(K){
var tmTrab=K.tmTrab, tmLat=K.tmLat, tmMuroRotto=K.tmMuroRotto, tmBlocchi=K.tmBlocchi, tmScritta=K.tmScritta, tmScanal=K.tmScanal, suSuolo=K.suSuolo, TEGOLE_M=K.TEGOLE_M;
var M=P.marmo, T=P.travertino, TU=P.tufo, MT=P.mattone, COPPI=P.coppi, tel0=function(){ return RM.telDef||RM.piccolo; };
var CIP=RM.PIETRE.cipollino, STUCCO=RM.col(0xe4dccb), PEP=RM.col(0x948c7f), BRONZO=RM.col(0x6a5a40), MS=M.clone().multiplyScalar(.82);

/* ---------- pezzi comuni ---------- */
function lati(){ return RM.piccolo?7:RM.telDef?10:18; }
function minmax(sue,x0,x1,z0,z1){ var lo=1e9, hi=-1e9, i, j; for(i=0;i<=6;i++) for(j=0;j<=6;j++){ var v=sue(x0+(x1-x0)*i/6,z0+(z1-z0)*j/6); lo=Math.min(lo,v); hi=Math.max(hi,v); } return [lo,hi]; }
function baseAttica(B,x,z,y0,r,hb,c){
  B.scatola(r*2.7,hb*.32,r*2.7,x,y0,z,c);
  B.cilindro(r*1.26,hb*.26,x,y0+hb*.32,z,c,r*1.2,lati()).cilindro(r*1.08,hb*.14,x,y0+hb*.58,z,c,r*1.1,lati()).cilindro(r*1.2,hb*.28,x,y0+hb*.72,z,c,r*1.04,lati());
}
function fusto(B,x,z,y0,h,r,c){ var l0=B.lt; B.lt=.48; B.cilindro(r*.99,h,x,y0,z,c,r*.84,lati()); B.lt=l0; }      // senza giunti: un pezzo solo
function colCor(B,x,z,y0,hc,r,cf,cb,hb,scanalata){ var ha=2.2*r; baseAttica(B,x,z,y0,r,hb,cb); var hs=hc-hb-ha; fusto(B,x,z,y0+hb,hs,r,cf); if(scanalata&&!tel0()) tmScanal(B,x,z,y0+hb,hs,r,cf,20); RM.capitelloCorinzio(B,x,z,r,y0+hc-ha,ha,0,cb); }
function capIonico(B,x,z,y0,r,c,ang){ var ct=Math.cos(ang||0), st=Math.sin(ang||0);
  B.cilindro(r*.9,.012,x,y0,z,c,r*1.04,lati()).cilindro(r*1.04,.012,x,y0+.012,z,c,r*1.1,lati());
  B.scatola(r*3.0,.026,r*1.9,x,y0+.024,z,c,-(ang||0)).scatola(r*3.1,.01,r*2.3,x,y0+.05,z,c,-(ang||0));
  if(!tel0()) B.fine(function(B){ [-1,1].forEach(function(s){ [-1,1].forEach(function(f){ var lx=s*r*1.32, lz=f*r*.97;
      var g=new THREE.CylinderGeometry(r*.5,r*.5,.012,14).rotateX(PI/2).translate(x+lx*ct-lz*st, y0+.038, z+lx*st+lz*ct); B.geo(g,c); }); }); });
}
/* un anello pieno (cornici dei templi rotondi) */
function anello(B,r0,r1,y0,h,c,n){ n=n||(tel0()?18:36); var l0=B.lt; B.lt=.48; B.cilindro(r1,h,0,y0,0,c,null,n,true); B.geo(new THREE.CylinderGeometry(r0,r0,h,n,1,true).translate(0,y0+h/2,0),c);
  B.geo(new THREE.RingGeometry(r0,r1,n).rotateX(-PI/2).translate(0,y0+h,0),c); B.geo(new THREE.RingGeometry(r0,r1,n).rotateX(PI/2).translate(0,y0,0),c); B.lt=l0; }
/* una trave fra due punti di un cerchio o di una riga */
function trave(B,ax,az,bx,bz,y,h,t,c){ var L=Math.hypot(bx-ax,bz-az); B.scatola(L+t*.5,h,t,(ax+bx)/2,y,(az+bz)/2,c,Math.atan2(-(bz-az),bx-ax)); }

/* ---------- ANTONINO E FAUSTINA ---------- */
/* Platner e Ashby: «hexastyle prostyle, with two columns on each side, besides those at the corners»; colonne di cipollino alte 17 m, 1,45 m al piede, monolitiche e lisce; cella di peperino rivestita di marmo;
   scalinata larga verso la via Sacra con i resti dell'altare nel mezzo; architrave e fregio in piedi sulla fronte e sui lati. it.wikipedia: sull'architrave DIVAE FAVSTINAE EX S C, sopra, aggiunta dopo il 161, DIVO ANTONINO ET;
   fregio con grifi, ghirlande e candelabri. it.wikipedia: due statue sulle basi ai lati della scalinata. SCHEMA: podio, forma del frontone, porta, disegno dei rilievi, altezza dell'altare. */
function antonino(B,o){
  var tel=tel0(), hp=.5, r=.0725, hc=1.7, XP=1.3, zF=1.95, zS=2.67, zfc=1.63, xc=.978, pas=2*xc/5, y1=hp+hc, zw=.55, zb=-1.62, xo=1.035, th=.14, zr=-1.55, i, hb=.075;
  var sue=suSuolo(o.x,o.z,o.ry), mm=minmax(sue,-XP,XP,-1.95,zS), gm=mm[0]-.03, y0=Math.max(0,sue(0,zS+.02));
  RM.__tmAnt=mm;
  /* il podio di peperino rivestito di marmo, con zoccolo e cornice sporgenti */
  B.scatola(2*XP,hp-.01-gm,zF+1.95,0,gm,(zF-1.95)/2,M);
  B.scatola(2*XP+.03,.04,zF+1.95+.03,0,hp-.04,(zF-1.95)/2,M); B.scatola(2*XP+.035,.07,zF+1.95+.035,0,gm,(zF-1.95)/2,MS);
  /* la scalinata fra due guance; in mezzo l'altare */
  var xs=1.04;
  B.gradinata(xs,hp,zF,zS,M,null,y0,18);
  [-1,1].forEach(function(s){ B.scatola(XP-xs,hp-gm-.02,zS-zF+.02,s*(xs+(XP-xs)/2),gm,(zF+zS)/2,M); B.scatola(XP-xs+.04,.035,zS-zF+.05,s*(xs+(XP-xs)/2),hp-.035,(zF+zS)/2,M);
    B.scatola(.2,.1,.2,s*(xs+(XP-xs)/2),hp,zS-.14,M).scatola(.24,.025,.24,s*(xs+(XP-xs)/2),hp+.1,zS-.14,M); });      // la base della statua (le statue non si disegnano: nessuna fonte dice quando sparirono)
  var za=2.34; B.scatola(.42,.03,.3,0,y0-.01,za,MS).scatola(.36,.34,.24,0,y0+.02,za,M).scatola(.42,.03,.3,0,y0+.358,za,M).scatola(.3,.03,.18,0,y0+.386,za,M);      // l'altare (resti di mattoni oggi)
  /* le colonne: sei in fronte, due per lato oltre l'angolo */
  var col=[]; for(i=0;i<6;i++) col.push([-xc+i*pas,zfc]); [-1,1].forEach(function(s){ col.push([s*xc,zfc-pas],[s*xc,zfc-2*pas]); });
  col.forEach(function(q){ colCor(B,q[0],q[1],hp,hc,r,CIP,M,hb,false); });
  /* la cella: muri rivestiti di marmo con lesene, zoccolo e cornice; porta con stipiti e architrave */
  B.scatola(2*xo,hc,th,0,hp,zw-th/2,M).scatola(2*xo,hc,th,0,hp,zb+th/2,M); [-1,1].forEach(function(s){ B.scatola(th,hc,zw-zb-2*th+.004,s*(xo-th/2),hp,(zw+zb)/2,M); });
  var zm=(zw+zb)/2, Lz=zw-zb;
  B.anello(2*xo+.06,.08,Lz+.06,0,hp,zm,M).anello(2*xo+.03,.035,Lz+.03,0,hp+.08,zm,M).anello(2*xo+.07,.035,Lz+.07,0,hp+hc-.045,zm,M);
  [-1,1].forEach(function(s){ [zw-.085,zb+.085].forEach(function(z){ B.scatola(.04,hc-.22,.14,s*(xo+.005),hp+.115,z,M).scatola(.07,.035,.18,s*(xo+.012),hp+hc-.11,z,M).scatola(.06,.04,.17,s*(xo+.008),hp+.115,z,M); });
    B.scatola(.14,hc-.22,.04,s*(xo-.085),hp+.115,zw+.005,M).scatola(.18,.035,.07,s*(xo-.085),hp+hc-.11,zw+.012,M); });
  B.vano(0,hp,zw+.003,1,0,.56,1.15,true);
  B.scatola(.07,1.18,.05,-.315,hp,zw+.025,M).scatola(.07,1.18,.05,.315,hp,zw+.025,M).scatola(.74,.07,.06,0,hp+1.15,zw+.028,M).scatola(.8,.03,.09,0,hp+1.22,zw+.04,M);
  /* trabeazione: architrave a tre fasce, fregio, cornice con dentelli; soffitto del pronao */
  var to={c:M,ext:.08,t:.15,nf:3,ha:.125,hf:.15,hc:.05,po:.1,hs:.032,den:.05};
  tmTrab(B,-xc,zfc,xc,zfc,0,1,y1,to);
  [-1,1].forEach(function(s){ tmTrab(B,s*xc,zfc,s*xc,zr,s,0,y1,tmLat(to,true)); });
  tmTrab(B,-xc,zr,xc,zr,0,-1,y1,to);
  B.scatola(2*xc,.04,zfc-zw,0,y1+.012,(zfc+zw)/2,M);
  if(!tel) B.fine(function(B){
    tmScritta(B,'DIVAE FAVSTINAE EX S C',zfc+.0915,y1+.064,.042,0,BRONZO);
    tmScritta(B,'DIVO ANTONINO ET',zfc+.0690,y1+.165,.075,0,BRONZO);
    /* il fregio dei fianchi e del retro: grifi affrontati ai lati dei candelabri, con un cespo d'acanto (disegno: schema) */
    var yf=y1+.125;
    function rilievo(B,x0,z0,dx,dz,nx,nz,L){ var n=Math.max(1,Math.round(L/.34)), pz=L/n, k, c=MS, ry=Math.atan2(-dz,dx);
      function box(u,y,w,h,d,rz){ var px=x0+dx*u+nx*d*.5, qz=z0+dz*u+nz*d*.5, g=new THREE.BoxGeometry(w,h,d); if(rz) g.rotateZ(rz); g.rotateY(ry); g.translate(px,y,qz); B.geo(g,c); }
      for(k=0;k<n;k++){ var u=pz*(k+.5);
        box(u,yf+.075,.014,.095,.012); box(u,yf+.028,.05,.012,.014); box(u,yf+.125,.055,.014,.014); box(u,yf+.085,.036,.012,.014);      // il candelabro
        [-1,1].forEach(function(s){ box(u+s*.085,yf+.052,.07,.034,.012,s*.2); box(u+s*.052,yf+.083,.022,.048,.012,-s*.35); box(u+s*.042,yf+.11,.03,.02,.012);      // il grifo: corpo, collo, testa
          box(u+s*.1,yf+.092,.062,.026,.01,s*.75); box(u+s*.075,yf+.024,.012,.034,.01); box(u+s*.11,yf+.026,.012,.036,.01); box(u+s*.135,yf+.07,.012,.05,.008,-s*.7); });      // ali, zampe, coda
      } }
    [-1,1].forEach(function(s){ rilievo(B,s*(xc+.0668),zr+.05,0,1,s,0,zfc-zr-.1); });
    rilievo(B,-xc+.05,zr-.0668,1,0,0,-1,2*xc-.1); });
  /* frontone e tetto */
  var ya=y1+.125+.15+.022+.05+.032+.002, z0=zr-.12, z1=zfc+.1;
  B.falde(z1-z0,.38,2*xc+.46,0,ya,(z0+z1)/2,COPPI,PI/2,M,.12);
  return B;
}

/* ---------- DIVI TRAIANO E PLOTINA ---------- */
/* 26 dicembre 2026: prima era un tempietto generico di 38 x 54 m, alto 24, che voltava le spalle alla Colonna. P. Baldassarri, «L'area a Nord della Colonna Traiana e il Tempio dei divi Traiano e Plotina»
   (https://books.openedition.org/puc/29004; src/testi/dossier/ricerca-20-mausoleo-traiano-tiberiana.md §2): la fronte guarda a sud, verso la Colonna; otto colonne in facciata, nove sui lati contando quella d'angolo, nessuna dietro;
   fusti lisci di granito d'Egitto di 14,80 m (50 piedi), grigi e qualcuno rosso, 1,86 m di diametro; colonna intera 17,76 m (60 piedi) con capitello corinzio di marmo bianco di 2,07; podio di circa 4 m, scala di 19-21 gradini larga 26,30 m;
   pianta con podio e scala circa 44 x 50 m; passo 5,1 m, trabeazione 3,2 (fregio con grifi) e frontone 6 misurati sulla sua figura 10a; in tutto circa 31 m. IL POSTO: le volte della scala e della cella stanno sotto Palazzo Valentini,
   il cui filo a sud (OpenStreetMap, relazione 1892857) cade a z -16 del foro: il piede della scala sta lì. SCHEMA: la cella con la sua porta, il muro di fondo che arriva ai lati, quali fusti sono rossi, il disegno dei grifi, il tetto di coppi.
   La fronte guarda +z; q0 è la quota del suolo al piede della scala, qm la più bassa sotto il podio, nel riferimento del foro */
function divoTraiano(B,q0,qm){
  var tel=tel0(), p=.51, X=3.5*p, r=.093, hc=1.776, hb=.089, zS=-16, zP=-16.62, Zf=-16.75, Zb=Zf-8*p, zr=Zb-.07, W=2.1, xs=1.315, hp=q0+.4, y1=hp+hc, zE=zr-.12, gm=Math.min(q0,qm)-.05, i, l0, s, GR=RM.PIETRE.granito, RO=RM.PIETRE.granitorosa, id=function(){ B.nFile++; return B.nFile*1000; }, f0=id(), fl=[id(),id()];
  B.ordine='corinzio';
  /* il podio foderato di marmo, con zoccolo e cornice, e i due corpi che stringono la scala */
  B.scatola(2*W,hp-.012-gm,zP-zE,0,gm,(zP+zE)/2,M);
  B.scatola(2*W+.1,.09,zP-zE+.1,0,q0-.02,(zP+zE)/2,MS).scatola(2*W+.05,.03,zP-zE+.05,0,q0+.07,(zP+zE)/2,M).scatola(2*W+.07,.05,zP-zE+.07,0,hp-.05,(zP+zE)/2,M);
  B.gradinata(xs,hp,zP,zS,M,null,q0,20);
  [-1,1].forEach(function(s){ var xm=s*(xs+W)/2, L=zS-zP-.02, zm=(zS+zP)/2; B.scatola(W-xs,hp-.014-gm,L,xm,gm,zm,M).scatola(W-xs+.1,.09,L+.06,xm,q0-.02,zm+.02,MS).scatola(W-xs+.05,.03,L+.03,xm,q0+.07,zm+.01,M).scatola(W-xs+.07,.05,L+.04,xm,hp-.05,zm+.01,M); });
  /* le ventiquattro colonne: ognuna porta il suo numero, e in rovina cade col suo pezzo di trabeazione */
  function col(x,z,n){ B.fc=n; colCor(B,x,z,hp,hc,r,[3,9,14,20].indexOf(i)>=0?RO:GR,M,hb,false); B.fc=0; }
  for(i=0;i<8;i++) col(-X+i*p,Zf,f0+i+1);
  for(i=8;i<24;i++){ s=i%2?1:-1; col(s*X,Zf-(1+((i-8)>>1))*p,fl[s>0?1:0]+2+((i-8)>>1)); }
  var to={c:M,ext:0,t:.17,nf:3,ha:.115,hf:.105,hc:.05,po:.1,hs:.028,den:.055}, ex=.085;
  for(i=0;i<8;i++){ B.fc=f0+i+(i<7?1.25:1.4); tmTrab(B,i?-X+(i-.5)*p:-X-ex,Zf,i<7?-X+(i+.5)*p:X+ex,Zf,0,1,y1,to); }
  [-1,1].forEach(function(s){ for(i=0;i<9;i++){ B.fc=i?fl[s>0?1:0]+i+(i<8?1.25:1.4):f0+(s>0?8.4:1.25); tmTrab(B,s*X,i?Zf-(i-.5)*p:Zf-ex+.004,s*X,i<8?Zf-(i+.5)*p:zr,s,0,y1-.0036,to); } }); B.fc=0;      // i fianchi 3,6 cm più bassi: agli angoli niente facce alla stessa quota
  tmTrab(B,-X-ex,zr,X+ex,zr,0,-1,y1,to);
  /* la cella: fianchi sulla seconda e settima colonna, muro d'ingresso dopo due intercolumni, muro di fondo largo quanto il tempio (così niente colonne dietro) */
  var xo=2.5*p+.075, th=.16, zw=Zf-2*p-.1;
  B.scatola(2*xo,hc,th,0,hp,zw-th/2,M).scatola(2*X+.17,hc,th,0,hp,zr+.005,M); [-1,1].forEach(function(s){ B.scatola(th,hc,zw-zr-th-.08+.004,s*(xo-th/2),hp,(zw-th+zr+.085)/2,M); });
  [-1,1].forEach(function(s){ B.scatola(.05,.11,zw-zr-.09,s*xo,hp-.002,(zw+zr+.09)/2,M).scatola(.06,.046,zw-zr-.09,s*xo,hp+hc-.05,(zw+zr+.09)/2,M);
    [zw-.09].forEach(function(z){ B.scatola(.05,hc-.3,.18,s*xo,hp+.11,z,M).scatola(.09,.19,.23,s*xo,hp+hc-.24,z,M); B.scatola(.18,hc-.3,.05,s*(xo-.09),hp+.11,zw,M).scatola(.23,.19,.09,s*(xo-.09),hp+hc-.24,zw,M); });      // le ante
    if(!tel) B.fine(function(B){ for(var k=1;k<7;k++){ var z=zw-.09-k*(zw-zr-.2)/7; B.scatola(.03,hc-.3,.15,s*xo,hp+.11,z,M).scatola(.055,.17,.19,s*xo,hp+hc-.22,z,M); } }); });      // le lesene dei fianchi (schema)
  for(i=0;i<8;i++) B.scatola(.18,hc-.24,.05,-X+i*p,hp+.03,zr-.08,M).scatola(.23,.2,.08,-X+i*p,y1-.215,zr-.085,M); B.scatola(2*X+.24,.1,.07,0,hp-.004,zr-.085,M);
  l0=B.infisso; B.infisso='porta'; B.vano(0,hp,zw+.003,1,0,.78,1.36,true); B.infisso=l0;
  B.scatola(.1,1.4,.06,-.44,hp,zw+.03,M).scatola(.1,1.4,.06,.44,hp,zw+.03,M).scatola(1.04,.1,.07,0,hp+1.38,zw+.032,M).scatola(1.14,.04,.12,0,hp+1.48,zw+.05,M);
  /* il fregio coi grifi (pezzi trovati: Baldassarri; il disegno è uno schema), sui fianchi e dietro */
  if(!tel) B.finissimo(function(B){ var yf=y1+.115; function giro(x0,z0,dx,dz,nx,nz,L){ var n=Math.max(1,Math.round(L/.3)), pz=L/n, k, ry=Math.atan2(-dz,dx);
      function box(u,y,w,h,d,rz){ var g=new THREE.BoxGeometry(w,h,d); if(rz) g.rotateZ(rz); B.geo(g.rotateY(ry).translate(x0+dx*u+nx*d*.5,yf+y,z0+dz*u+nz*d*.5),MS); }
      for(k=0;k<n;k++){ var u=pz*(k+.5); box(u,.052,.012,.07,.012); box(u,.02,.042,.01,.013); box(u,.088,.046,.011,.013);
        [-1,1].forEach(function(s){ box(u+s*.075,.038,.062,.026,.012,s*.2); box(u+s*.046,.062,.019,.036,.012,-s*.35); box(u+s*.037,.08,.026,.015,.012); box(u+s*.088,.067,.054,.02,.01,s*.75); box(u+s*.066,.018,.01,.026,.01); box(u+s*.097,.018,.01,.026,.01); }); } }
    [-1,1].forEach(function(s){ giro(s*(X+.0755),zr+.05,0,1,s,0,Zf-zr-.1); }); giro(-X+.05,zr-.0755,1,0,0,-1,2*X-.1); giro(-X+.05,Zf+.0755,1,0,0,1,2*X-.1); });
  /* soffitto, frontoni e tetto: nelle rovine mancano */
  var ya=y1+.115+.105+.022+.05+.028+.002, z0=zr-.14, z1=Zf+.14; B.fc=5e6;
  B.scatola(2*X-.1,.05,Zf-zr-.1,0,y1+.02,(Zf+zr)/2,M);
  B.falde(z1-z0,.575,2*X+.46,0,ya,(z0+z1)/2,COPPI,PI/2,M,.14); B.fc=0;
  if(!tel) B.fine(function(B){ B.fc=5e6; [z1,z0].forEach(function(z){ B.scatola(.2,.07,.12,0,ya+.555,z,M); [-1,1].forEach(function(q){ B.scatola(.16,.06,.12,q*(X+.15),ya+.03,z,M); }); }); B.fc=0; });      // le basi degli acroteri: le figure non sono note
  B.ordine=null; B.conFascia=true; return B;
}

/* ---------- ERCOLE VINCITORE ---------- */
/* en.wikipedia «Temple of Hercules Victor», it.wikipedia «Tempio di Ercole Vincitore»: tholos di marmo pentelico, diametro 14,8 m, venti colonne corinzie scanalate di 10,66 m, su gradini alla greca (crepidine) e non su podio,
   sopra una fondazione di tufo; la cella guarda a est. La trabeazione e il tetto antichi sono perduti (restano alcune lastre di marmo del tetto): qui architrave, fregio, cornice e tetto conico di lastre di marmo sono IPOTESI. */
function ercole(B,o){
  var tel=tel0(), sue=suSuolo(o.x,o.z,o.ry), k, lo=1e9, hi=-1e9, R=.9;
  for(k=0;k<36;k++){ var an=k*PI/18, v=sue(R*Math.cos(an),R*Math.sin(an)); lo=Math.min(lo,v); hi=Math.max(hi,v); }
  lo=Math.min(lo,sue(0,0)); hi=Math.max(hi,sue(0,0));
  RM.__tmEr=[lo,hi];
  var n=tel?24:40, nS=3, hs=.03, ts=.045, yS=hi+nS*hs+.012, rT=.755, i;
  /* la fondazione di tufo a risalti, da sotto il suolo più basso fino ai gradini (non un tamburo liscio, che pareva un podio), e la crepidine di tre gradini di marmo */
  var TUF=RM.col(0xb5a58e), yf=yS-nS*hs+.003, k2=0;
  while(yf>lo-.03){ B.cilindro(rT+ts*nS+(k2%2?.012:0),hs+.01,0,yf-hs-.01,0,TUF,null,n); yf-=hs; k2++; }
  B.cilindro(rT+ts*nS,.08,0,yf-.08,0,TUF,null,n);
  for(i=0;i<nS;i++) B.cilindro(rT+ts*(nS-1-i),hs+.003,0,yS-hs*(nS-i),0,M,null,n);
  var y=yS+.003, hc=1.066, r=.0475;
  for(k=0;k<20;k++){ var a=(k+.5)*PI/10, x=.69*Math.cos(a), z=.69*Math.sin(a); colCor(B,x,z,y,hc,r,M,M,.05,true); }
  /* la cella, di blocchi di marmo, con lo zoccolo, la cornice degli ortostati e la porta a est (+x) */
  var rc=.5, hcl=hc+.0; B.cilindro(rc,hcl,0,y,0,M,null,n,true);
  anello(B,rc-.01,rc+.018,y,.12,M); anello(B,rc-.01,rc+.014,y+.36,.025,MS); anello(B,rc-.01,rc+.012,y+hcl-.06,.025,M);
  B.vano(rc+.006,y,0,0,1,.24,.52,true);
  B.scatola(.03,.54,.03,rc+.012,y,.135,M).scatola(.03,.54,.03,rc+.012,y,-.135,M).scatola(.035,.04,.31,rc+.014,y+.52,0,M);
  /* la trabeazione (ipotesi) e il soffitto del peristilio */
  var yt=y+hc; anello(B,.645,.735,yt,.07,M); anello(B,.65,.728,yt+.07,.07,M); anello(B,.62,.77,yt+.14,.035,M); anello(B,.66,.795,yt+.175,.02,M);
  anello(B,rc-.02,.66,yt+.07,.02,MS);
  if(!tel) B.fine(function(B){ var q; for(q=0;q<72;q++){ var t=q*PI/36; B.scatola(.022,.016,.02,.758*Math.cos(t),yt+.123,.758*Math.sin(t),M,-t+PI/2); } });
  /* il tetto conico di lastre di marmo (ipotesi), con le coste */
  var yr=yt+.194; B.cilindro(.8,.26,0,yr,0,TEGOLE_M,.09,n); B.cilindro(.1,.05,0,yr+.255,0,M,.06,12); B.cilindro(.035,.07,0,yr+.3,0,M,.06,8).cilindro(.055,.045,0,yr+.36,0,M,.012,8);
  if(!tel) B.fine(function(B){ var q; for(q=0;q<40;q++){ var t=q*2*PI/40, L=Math.hypot(.71,.26), g=new THREE.BoxGeometry(L,.012,.016).rotateZ(-Math.atan2(.26,.71)).translate((.8+.09)/2,yr+.135,0).rotateY(-t); B.geo(g,M); } });
  return B;
}

/* ---------- PORTUNO ---------- */
/* Platner e Ashby (Mater Matuta) e it.wikipedia «Tempio di Portuno»: ionico, tetrastilo, pseudoperiptero; colonne del pronao e d'angolo di travertino, le altre (semicolonne) e la cella di tufo dell'Aniene, tutto sotto stucco;
   podio di 2,50 m rivestito di travertino, 20 x 12 m. rov=1 (dal 600, scelta nostra): lo stucco è caduto a tratti e si vedono le pietre. SCHEMA: altezze di colonne e trabeazione, porta, frontone, il disegno delle chiazze. */
function portuno(B,rov){
  var tel=tel0(), w=1.06, d=1.95, hp=.25, hc=.82, r=.047, e=r*1.7, xc=w/2-e, zf=d/2-e, zbk=-d/2+e, sz=(zf-zbk)/6, y1=hp+hc, i, s;
  var TUF=RM.col(0xa59d8f), TR=rov?T.clone().multiplyScalar(.93):STUCCO, TF=rov?TUF:STUCCO, zw=zf-2*sz;
  B.scatola(w,hp-.035,d,0,0,0,T).scatola(w+.035,.04,d+.035,0,hp-.04,0,T).scatola(w+.03,.05,d+.03,0,-.01,0,T);      // il podio: zoccolo e cornice
  B.gradinata(xc*.85,hp,d/2,d/2+.42,T,null,0,9); [-1,1].forEach(function(s){ B.scatola(.12,hp*.96,.42,s*(xc*.85+.06),0,d/2+.21,T); });
  /* pronao: quattro in fronte e una per lato dietro l'angolo */
  function colIon(x,z,cf){ baseAttica(B,x,z,hp,r,.035,STUCCO); fusto(B,x,z,hp+.035,hc-.035-.075,r,cf); if(!tel) tmScanal(B,x,z,hp+.035,hc-.11,r,cf,20); capIonico(B,x,z,y1-.075,r,STUCCO,0); }
  for(i=0;i<4;i++) colIon(-xc+i*2*xc/3,zf,TR);
  [-1,1].forEach(function(s){ colIon(s*xc,zf-sz,TR); });
  /* la cella, con le semicolonne sui fianchi (cinque, comprese le due d'angolo) e due sul retro */
  B.scatola(2*xc,hc,zw-zbk,0,hp,(zw+zbk)/2,TF);
  for(i=2;i<=6;i++){ var z=zf-i*sz; [-1,1].forEach(function(s){ var cf=(i===2||i===6)?TR:TF; baseAttica(B,s*xc,z,hp,r,.035,STUCCO); fusto(B,s*xc,z,hp+.035,hc-.11,r,cf); capIonico(B,s*xc,z,y1-.075,r,STUCCO,PI/2); }); }
  [-xc/3,xc/3].forEach(function(x){ baseAttica(B,x,zbk,hp,r,.035,STUCCO); fusto(B,x,zbk,hp+.035,hc-.11,r,TF); capIonico(B,x,zbk,y1-.075,r,STUCCO,0); });
  B.vano(0,hp,zw+.004,1,0,.26,.55,true); B.scatola(.035,.57,.03,-.147,hp,zw+.016,STUCCO).scatola(.035,.57,.03,.147,hp,zw+.016,STUCCO).scatola(.36,.04,.04,0,hp+.55,zw+.02,STUCCO);
  var to={c:STUCCO,ext:.05,t:.095,nf:3,ha:.08,hf:.085,hc:.032,po:.07,hs:.022,den:.038};
  tmTrab(B,-xc,zf,xc,zf,0,1,y1,to); [-1,1].forEach(function(s){ tmTrab(B,s*xc,zf,s*xc,zbk,s,0,y1,tmLat(to,true)); }); tmTrab(B,-xc,zbk,xc,zbk,0,-1,y1,to);
  B.scatola(2*xc,.025,zf-zw,0,y1+.008,(zf+zw)/2,STUCCO);
  var ya=y1+.08+.085+.022+.032+.022+.002, z0=zbk-.07, z1=zf+.07;
  B.falde(z1-z0,.2,2*xc+.26,0,ya,(z0+z1)/2,COPPI,PI/2,STUCCO,.07);
  if(rov){      // lo stucco caduto a tratti: la cella e le semicolonne mostrano il tufo; in alto, sotto la trabeazione, e in qualche riquadro lo stucco resta
    [-1,1].forEach(function(q){ B.scatola(.006,.14,zw-zbk-.02,q*(xc+.003),hp+hc-.142,(zw+zbk)/2,STUCCO); });
    B.scatola(2*xc-.04,.14,.006,0,hp+hc-.142,zbk-.003,STUCCO); }
  return B;
}

/* ---------- LARGO ARGENTINA ---------- */
/* it.wikipedia «Area sacra di Largo Argentina» e le pietre del fascicolo (LTUR): quattro templi rivolti a est, diversi. A (III sec. a.C., rifatto da Silla): peripteros, 9 colonne sui lati e 6 sul retro, fusti di tufo stuccati,
   basi e capitelli di travertino, due fusti di travertino (restauro). B: rotondo, colonne di tufo stuccate con basi e capitelli di travertino, podio di tufo con gradini di travertino. C: il più antico, podio alto di tufo, colonne sui lati e in fronte
   (quattro o sei), senza colonne sul retro, cella di mattoni. D: il più grande, pronao di sei colonne, profondo tre intercolumni, cella di mattoni, podio rivestito di travertino. Pavimento di travertino (domizianeo); altari nelle scalinate (dopo l'80).
   SCHEMA: altezze di podi, colonne e trabeazioni, tetti, stato della rovina (dal 700), dove cadono le macerie. */
function gradiniConAltare(B,w,hp,zF,zS,y0){
  B.gradinata(w*.34,hp,zF,zS,T,null,y0||0,Math.max(6,Math.round(hp/.025)));
  [-1,1].forEach(function(s){ B.scatola(.1,hp*.96,zS-zF,s*(w*.34+.05),0,(zF+zS)/2,T).scatola(.13,.02,zS-zF+.02,s*(w*.34+.05),hp*.96,(zF+zS)/2,T); });
  B.scatola(.2,hp*.62,.14,0,0,zF+(zS-zF)*.62,TU).scatola(.24,.02,.18,0,hp*.62,zF+(zS-zF)*.62,T);
}
function podio(B,w,d,hp,c){ B.scatola(w,hp-.035,d,0,0,0,c).scatola(w+.04,.04,d+.04,0,hp-.04,0,c===TU?T:c).scatola(w+.05,.05,d+.05,0,-.01,0,c); }
function cellaRett(B,x0,x1,z0,z1,hp,h,c,th,rotta,seme){      // quattro muri; nella rovina rotti in cima
  if(!rotta){ B.scatola(x1-x0,h,th,(x0+x1)/2,hp,z1-th/2,c).scatola(x1-x0,h,th,(x0+x1)/2,hp,z0+th/2,c).scatola(th,h,z1-z0-2*th+.004,x0+th/2,hp,(z0+z1)/2,c).scatola(th,h,z1-z0-2*th+.004,x1-th/2,hp,(z0+z1)/2,c);
    B.vano((x0+x1)/2,hp,z1+.003,1,0,(x1-x0)*.34,h*.68,true); B.scatola((x1-x0)*.34+.07,.035,.04,(x0+x1)/2,hp+h*.68,z1+.018,T); return; }
  tmMuroRotto(B,x0,z0+th/2,x1,z0+th/2,h*.9,th,c,hp-.004,seme,.55);
  tmMuroRotto(B,x0+th/2,z0+th,x0+th/2,z1-th,h*.8,th,c,hp-.004,seme+4,.4); tmMuroRotto(B,x1-th/2,z0+th,x1-th/2,z1-th,h*.65,th,c,hp-.004,seme+9,.35);
  var xm=(x0+x1)/2, dw=(x1-x0)*.17; tmMuroRotto(B,x0,z1-th/2,xm-dw,z1-th/2,h*.55,th,c,hp-.004,seme+13,.5); tmMuroRotto(B,xm+dw,z1-th/2,x1,z1-th/2,h*.4,th,c,hp-.004,seme+17,.5);
}
function colArg(B,x,z,hp,hc,r,cf,h){      // h<1: un moncone (base e un pezzo di fusto)
  if(h==null){ colCor(B,x,z,hp,hc,r,cf,T,.045,true); return; }
  baseAttica(B,x,z,hp,r,.045,T); if(h>0) fusto(B,x,z,hp+.045,(hc-.045)*h,r,cf);
}
function trabeazione(B,pts,y,c,est){ var i; for(i=0;i+1<pts.length;i++){ trave(B,pts[i][0],pts[i][1],pts[i+1][0],pts[i+1][1],y,.055,.1,c); trave(B,pts[i][0],pts[i][1],pts[i+1][0],pts[i+1][1],y+.055,.05,.085,c); if(est) trave(B,pts[i][0],pts[i][1],pts[i+1][0],pts[i+1][1],y+.105,.035,.15,c); } }

function argentinaA(B,R){
  var w=1.25, d=2.3, hp=.2, hc=.76, r=.046, xc=w/2-.07, zf=d/2-.07, zb=-d/2+.07, y1=hp+hc, i, k;
  podio(B,w,d,hp,TU); gradiniConAltare(B,w,hp,d/2,d/2+.34,0);
  var ix=2*xc/5, iz=(zf-zb)/8, col=[];
  for(i=0;i<6;i++){ col.push([-xc+i*ix,zf,'f',i]); col.push([-xc+i*ix,zb,'b',i]); }
  for(i=1;i<8;i++){ col.push([-xc,zf-i*iz,'o',i]); col.push([xc,zf-i*iz,'e',i]); }
  col.forEach(function(q){
    var trav=q[2]==='f'&&(q[3]===1||q[3]===2);      // i due fusti di travertino del restauro (quali: scelta nostra)
    var cf=trav?T:STUCCO;
    if(!R){ colArg(B,q[0],q[1],hp,hc,r,cf); return; }
    /* la rovina: in piedi il fianco sinistro (lato dei templi vicini) e due colonne della fronte; del resto basi e monconi */
    var alta=(q[2]==='o'&&q[3]>=1&&q[3]<=5)||(q[2]==='f'&&(q[3]===0||q[3]===1||q[3]===2));
    if(alta) colArg(B,q[0],q[1],hp,hc,r,cf); else colArg(B,q[0],q[1],hp,hc,r,cf,[.45,0,.22,.7,0][(q[3]*3+(q[2]==='e'?2:0)+(q[2]==='b'?1:0))%5]); });
  cellaRett(B,-.34,.34,-.86,.45,hp,R?.5:.72,STUCCO,.1,R,21);
  if(!R){ trabeazione(B,[[-xc,zf],[xc,zf],[xc,zb],[-xc,zb],[-xc,zf]],y1,STUCCO,true); B.scatola(2*xc,.025,zf-zb,0,y1+.02,0,STUCCO);
    B.falde(zf-zb+.2,.2,2*xc+.26,0,y1+.14,0,COPPI,PI/2,STUCCO,.08); }
  else { trabeazione(B,[[-xc,zf-5*iz],[-xc,zf],[-xc+2*ix,zf]],y1,STUCCO,false);
    tmBlocchi(B,.3,-.55,.28,.4,8,T,5,hp-.005); tmBlocchi(B,.9,.3,.2,.45,7,STUCCO,9,.0); tmBlocchi(B,.2,1.55,.6,.25,9,T,3,.0); }
}
function argentinaB(B,R){
  var hp=.25, rp=.85, rc=.72, hc=.86, r=.042, y1=hp+hc, k, n=18, C=[];
  var nP=tel0()?20:40;
  B.cilindro(rp+.04,.05,0,-.01,0,TU,rp+.03,nP).cilindro(rp,hp-.08,0,.04,0,TU,null,nP).cilindro(rp+.035,.04,0,hp-.04,0,T,null,nP);
  B.gradinata(.3,hp,rp-.06,rp+.33,T,null,0,9); [-1,1].forEach(function(s){ B.scatola(.1,hp*.96,.38,s*.35,0,rp+.14,T); });
  B.scatola(.18,hp*.62,.12,0,0,rp+.2,TU).scatola(.22,.02,.16,0,hp*.62,rp+.2,T);
  for(k=0;k<n;k++){ var a=(k+.5)*2*PI/n; C.push([rc*Math.cos(a),rc*Math.sin(a)]); }
  var alte={}; [8,9,10,11,12,13,14,15].forEach(function(q){ alte[q]=1; });      // otto colonne in piedi nella rovina (oggi sei)
  C.forEach(function(q,k){ if(!R||alte[k]) colArg(B,q[0],q[1],hp,hc,r,STUCCO); else colArg(B,q[0],q[1],hp,hc,r,STUCCO,[0,.3,0,.55][k%4]); });
  var rc2=.45, h=R?.5:hc;
  if(!R){ B.cilindro(rc2,h,0,hp,0,STUCCO,null,nP,true); B.vano(0,hp,rc2+.006,1,0,.22,.5,true); B.scatola(.3,.035,.04,0,hp+.5,rc2+.012,T);
    for(k=0;k<n;k++){ var q0=C[k], q1=C[(k+1)%n]; trave(B,q0[0],q0[1],q1[0],q1[1],y1,.055,.095,STUCCO); trave(B,q0[0],q0[1],q1[0],q1[1],y1+.055,.045,.08,STUCCO); }
    anello(B,.62,.82,y1+.1,.035,STUCCO); B.cilindro(.83,.3,0,y1+.135,0,COPPI,.06,nP); B.cilindro(.05,.08,0,y1+.42,0,STUCCO,.01,10); }
  else { for(k=0;k<24;k++){ var t=k*PI/12, hh=.2+.34*(.5+.5*Math.sin(k*1.7+Math.sin(k*.6)*2)); if(k>=5&&k<=7) continue; B.scatola(.125,hh,.09,rc2*Math.cos(t),hp-.004,rc2*Math.sin(t),STUCCO,PI/2-t); }
    for(k=8;k<15;k++){ var p0=C[k], p1=C[k+1]; trave(B,p0[0],p0[1],p1[0],p1[1],y1,.055,.095,STUCCO); if(k!==11&&k!==14) trave(B,p0[0],p0[1],p1[0],p1[1],y1+.055,.045,.08,STUCCO); }
    tmBlocchi(B,.3,.1,.2,.3,7,STUCCO,3,hp-.005); tmBlocchi(B,.7,-.9,.45,.3,7,T,11,.0); }
}
function argentinaC(B,R){
  var w=1.07, d=1.74, hp=.3, hc=.74, r=.045, xc=w/2-.065, zf=d/2-.065, zb=-d/2+.06, y1=hp+hc, i;
  podio(B,w,d,hp,TU); gradiniConAltare(B,w,hp,d/2,d/2+.42,0);
  var ix=2*xc/3, iz=(zf-zb)/5, col=[]; for(i=0;i<4;i++) col.push([-xc+i*ix,zf,i]); for(i=1;i<5;i++){ col.push([-xc,zf-i*iz,4+i]); col.push([xc,zf-i*iz,9+i]); }
  col.forEach(function(q){ if(!R) colArg(B,q[0],q[1],hp,hc,r,STUCCO); else colArg(B,q[0],q[1],hp,hc,r,STUCCO,[.5,0,.24,.72,.1,0][q[2]%6]); });
  /* il retro senza colonne: il muro continua fino alle colonne laterali */
  if(!R) B.scatola(w-.02,hc,.09,0,hp,zb,MT); else tmMuroRotto(B,-w/2+.01,zb,w/2-.01,zb,hc*.85,.09,MT,hp-.004,6,.45);
  cellaRett(B,-.32,.32,zb+.04,.3,hp,R?.55:hc,MT,.1,R,31);
  if(!R){ trabeazione(B,[[-xc,zb],[-xc,zf],[xc,zf],[xc,zb]],y1,STUCCO,true); B.scatola(2*xc,.025,zf-zb,0,y1+.02,(zf+zb)/2,STUCCO); B.falde(zf-zb+.16,.19,2*xc+.24,0,y1+.14,(zf+zb)/2,COPPI,PI/2,MT,.08); }
  else { tmBlocchi(B,0,.55,.28,.2,8,T,7,hp-.005); tmBlocchi(B,.85,-.2,.2,.6,7,TU,13,.0); }
}
function argentinaD(B,R){
  var w=1.4, d=3.62, hp=.3, hc=.82, r=.05, xc=w/2-.07, zf=d/2-.07, y1=hp+hc, i, zb=-d/2+.02, ix=2*xc/5, zw=zf-3*ix;
  podio(B,w,d,hp,T); gradiniConAltare(B,w,hp,d/2,d/2+.42,0);
  var col=[]; for(i=0;i<6;i++) col.push([-xc+i*ix,zf,i]); [1,2].forEach(function(i){ col.push([-xc,zf-i*ix,5+i]); col.push([xc,zf-i*ix,7+i]); });
  col.forEach(function(q){ if(!R) colArg(B,q[0],q[1],hp,hc,r,STUCCO); else colArg(B,q[0],q[1],hp,hc,r,STUCCO,[0,.35,0,0,.62,.2][q[2]%6]); });
  cellaRett(B,-w/2+.03,w/2-.03,zb,zw,hp,R?.42:hc,MT,.13,R,41);
  if(!R){ B.scatola(w-.04,.04,zw-zb-.02,0,y1-.03,(zw+zb)/2,STUCCO); trabeazione(B,[[-xc,zw],[-xc,zf],[xc,zf],[xc,zw]],y1,STUCCO,true); trabeazione(B,[[-xc,zb+.06],[-xc,zw]],y1,STUCCO,true); trabeazione(B,[[xc,zw],[xc,zb+.06],[-xc,zb+.06]],y1,STUCCO,true); B.scatola(2*xc,.025,zf-zw,0,y1+.02,(zf+zw)/2,STUCCO);
    B.falde(zf-zb+.14,.25,2*xc+.28,0,y1+.14,(zf+zb)/2,COPPI,PI/2,STUCCO,.08); }
  else { tmBlocchi(B,0,-.6,.4,.6,14,MT,8,hp-.005); tmBlocchi(B,-.95,.3,.2,.5,6,T,4,.0); tmBlocchi(B,.0,1.2,.4,.5,9,T,19,hp-.005); tmBlocchi(B,.98,-.8,.18,.7,6,T,23,.0); }
}
function argentina(B,R){
  var l0=B.lt; B.lt=.43; B.scatola(5,.04,10.4,-.3,0,0,T); B.lt=l0;      // il pavimento di travertino
  var y=.04, ry=1.658;
  B.dentro(.01,y,-4.01,ry,function(B){ argentinaA(B,R); });
  B.dentro(.37,y,-.97,ry,function(B){ argentinaB(B,R); });
  B.dentro(-.37,y,1.59,ry,function(B){ argentinaC(B,R); });
  B.dentro(-.37,y,4.01,ry,function(B){ argentinaD(B,R); });
  /* il muro del III secolo che univa le fronti di A e B (it.wikipedia), per le stanze di servizio: altezza e spessore schema */
  if(!R) B.scatola(.09,.34,.82,1.08,y,-2.45,TU).scatola(.12,.025,.84,1.08,y+.34,-2.45,T);
  else tmMuroRotto(B,1.08,-2.86,1.08,-2.04,.26,.09,TU,y-.004,5,.35);
  return B;
}

return {colCor:colCor, divoTraiano:divoTraiano, antonino:antonino, ercole:ercole, portuno:portuno, argentina:argentina};
};
})();
