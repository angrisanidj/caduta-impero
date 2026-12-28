/* Geometrie del giro «Giove, Laterano, Apollo, Arce» (26 dicembre 2026). Fonti: src/testi/dossier/ricerca-19-sei-letture.md (Kaderka e Tucci 2021 per Giove), ricerca-16-9-1-piu-visti.md, ricerca-16-6-arce.md.
   Come in js/templi-foro.js: 1 unità = 10 m, +z è la fronte, ogni edificio può avere più fasi nella stessa maglia (si vedano le voci in js/monumenti.js). Ciò che è schema o ipotesi è detto nelle schede di js/dati.js. */
(function(){
'use strict';
var RM=window.RM; if(!RM||RM.guasto) return;
var P=RM.P, PI=Math.PI;
RM.laterano=function(K){
var tmTrab=K.tmTrab, tmLat=K.tmLat, tmScanal=K.tmScanal, tmMuroRotto=K.tmMuroRotto, tmBlocchi=K.tmBlocchi, macerieBasse=K.macerieBasse, statuaVeste=K.statuaVeste, cavallo=K.cavallo, arto=K.arto;
var M=P.marmo, T=P.travertino, TUFO=P.tufo, ORO=P.oro, BR=P.bronzo, COPPI=P.coppi, LG=P.legnoNudo||RM.col(0x4a3a2a);
function tel(){ return RM.telDef||RM.piccolo; }
function lati(){ return RM.piccolo?7:RM.telDef?10:16; }

/* ---------- pezzi comuni ---------- */
function baseAttica(B,x,z,y0,r,hb,c){
  B.scatola(r*2.7,hb*.32,r*2.7,x,y0,z,c);
  B.cilindro(r*1.26,hb*.26,x,y0+hb*.32,z,c,r*1.2,lati()).cilindro(r*1.08,hb*.14,x,y0+hb*.58,z,c,r*1.1,lati()).cilindro(r*1.2,hb*.28,x,y0+hb*.72,z,c,r*1.04,lati());
}
function fusto(B,x,z,y0,h,r,c){ var l0=B.lt; B.lt=.48; B.cilindro(r*.99,h,x,y0,z,c,r*.84,lati()); B.lt=l0; }
/* colonna corinzia: base attica, fusto scanalato (da vicino), capitello; hc altezza totale, hb base, ha capitello */
function corinzia(B,x,z,y0,hc,r,c,hb,ha,nsc){ baseAttica(B,x,z,y0,r,hb,c); var hs=hc-hb-ha; fusto(B,x,z,y0+hb,hs,r,c); if(!tel()) B.finissimo(function(B){ tmScanal(B,x,z,y0+hb,hs,r,c,nsc); }); RM.capitelloCorinzio(B,x,z,r,y0+hc-ha,ha,0,c); }
/* un moncone di colonna spezzata: base, un tratto di fusto, la rottura storta */
function moncone(B,x,z,y0,h,r,c,hb){ baseAttica(B,x,z,y0,r,hb,c); fusto(B,x,z,y0+hb,h,r,c); if(!tel()) B.finissimo(function(B){ tmScanal(B,x,z,y0+hb,h*.98,r,c,24); }); B.cilindro(r*.84,.03,x,y0+hb+h-.004,z,c,r*.5,9); }
/* un rocchio caduto, coricato sul piano y0 */
function rocchio(B,x,z,y0,r,L,a,c){ var g=new THREE.CylinderGeometry(r*.93,r*.97,L,tel()?8:14).rotateZ(PI/2).rotateY(a).translate(x,y0+r*.9,z); var l0=B.lt; B.lt=.48; B.geo(g,c); B.lt=l0; }
/* pilastro quadrato con base e capitello tuscanico (i sostegni dei portici di Giove, Kaderka e Tucci 2021 p. 34) */
function pilastro(B,x,z,y0,h,c){ B.scatola(.11,.035,.11,x,y0,z,c); var l0=B.lt; B.lt=.48; B.scatola(.078,h-.09,.078,x,y0+.035,z,c); B.lt=l0; B.scatola(.1,.02,.1,x,y0+h-.055,z,c).scatola(.125,.035,.125,x,y0+h-.035,z,c); }
/* figura seduta di fronte (Giove): trono, gambe, busto, testa, scettro; h altezza totale */
function seduta(B,x,y,z,h,c){ var u=h/20, v=function(a,b,d){ return [x+a*u,y+b*u,z+d*u]; };
  B.scatola(7.6*u,6.6*u,3*u,x,y,z-.8*u,c).scatola(8.4*u,8*u,1*u,x,y+6.6*u,z-1.8*u,c);
  [-1,1].forEach(function(s){ arto(B,v(s*1.6,7,0),v(s*1.8,7,3.4),1.5*u,1.2*u,c,6); arto(B,v(s*1.8,7,3.4),v(s*1.8,.6,3.6),1.1*u,.8*u,c,6); arto(B,v(s*2.6,13.6,-.6),v(s*4.2,10.2,.6),.9*u,.7*u,c,5); arto(B,v(s*4.2,10.2,.6),v(s*4,11.4,2.8),.7*u,.55*u,c,5); });
  arto(B,v(0,7,-.4),v(0,14.6,-.5),2.7*u,2.3*u,c,8); arto(B,v(0,14.6,-.5),v(0,15.8,-.4),.8*u,.8*u,c,6,false); B.geo(new THREE.SphereGeometry(1.65*u,8,6).translate(x,y+17.3*u,z-.3*u),c);
  arto(B,v(4.2,0,3),v(4.2,19.6,2.6),.28*u,.28*u,c,4,false);
}
/* aquila con le ali aperte, sotto Giove */
function aquila(B,x,y,z,s,c){ arto(B,[x,y,z],[x,y+.5*s,z+.04*s],.16*s,.1*s,c,7); B.geo(new THREE.SphereGeometry(.11*s,7,5).translate(x,y+.58*s,z+.1*s),c);
  [-1,1].forEach(function(k){ B.quad([x+k*.1*s,y+.1*s,z],[x+k*.95*s,y+.55*s,z-.02*s],[x+k*.8*s,y+.2*s,z-.02*s],[x+k*.1*s,y+.02*s,z],c).quad([x+k*.1*s,y+.1*s,z-.02*s],[x+k*.1*s,y+.02*s,z-.02*s],[x+k*.8*s,y+.2*s,z-.04*s],[x+k*.95*s,y+.55*s,z-.04*s],c);
    B.quad([x+k*.1*s,y+.4*s,z],[x+k*.95*s,y+.55*s,z],[x+k*.1*s,y+.1*s,z],[x+k*.1*s,y+.3*s,z],c); }); }
/* figura sdraiata negli angoli del frontone (testa verso il centro se v=1) */
function sdraiata(B,x,y,z,v,c){ var u=.012, p=function(a,b,d){ return [x+v*a*u,y+b*u,z+d*u]; };
  arto(B,p(-9,1.2,0),p(0,2,0),1*u,1.7*u,c,6); arto(B,p(0,2,0),p(7,5.6,0),2.1*u,1.9*u,c,7); B.geo(new THREE.SphereGeometry(1.7*u,7,5).translate(p(8.6,8,0)[0],y+8*u,z),c); arto(B,p(5,5,1),p(10,1,1.6),.8*u,.6*u,c,4); arto(B,p(-9,1.2,.6),p(-13,.8,.6),.9*u,.7*u,c,5); }
/* un carro: cassone, due ruote, l'auriga, n cavalli appaiati col muso verso +z del riferimento; sc scala (1 = grandezza naturale) */
function carro(B,x,y,z,n,sc,c,ry){ B.dentro(x,y,z,ry||0,function(B){ var u=.1*sc, i, pas=.095*sc;
  for(i=0;i<n;i++) cavallo(B,(i-(n-1)/2)*pas,0,.11*sc,0,sc,c);
  B.scatola(Math.max(.14*sc,pas*n*.55),.08*sc,.07*sc,0,.07*sc,-.08*sc,c);
  B.fine(function(B){ [-1,1].forEach(function(s){ B.geo(new THREE.TorusGeometry(.055*sc,.008*sc,5,12).rotateY(PI/2).translate(s*Math.max(.08*sc,pas*n*.3),.062*sc,-.08*sc),c); });
  statuaVeste(B,0,.12*sc,-.08*sc,sc*1.05,c,0,{}); }); }); }      // ruote e auriga solo da vicino
/* una fiera di bronzo o di marmo sul tetto dei portici (scene di caccia: leonessa, orso, toro) con il suo cacciatore; forme: schema */
function caccia(B,x,y,z,ry,k,c){ B.dentro(x,y,z,ry,function(B){ var g=[1,1.15,1.25][k%3];
  var H=.098*g, toro=k%3===2, orso=k%3===1, gr=toro?1.12:orso?1.2:.92;
  arto(B,[-.085*g,H+.012*g,0],[-.02*g,H+.004*g,0],.031*g*gr,.026*g*gr,c,9); arto(B,[-.02*g,H+.004*g,0],[.06*g,H+.014*g,0],.026*g*gr,.036*g*gr,c,9);      // groppa, ventre rientrato, petto
  arto(B,[.055*g,H+.022*g,0],[.108*g,H+(toro?.03:.05)*g,0],.03*g*gr,.021*g*gr,c,8); arto(B,[.104*g,H+(toro?.034:.054)*g,0],[.15*g,H+(toro?.008:.034)*g,0],.023*g,.011*g,c,8);      // collo, testa col muso basso
  [-1,1].forEach(function(s){ if(toro) arto(B,[.11*g,H+.05*g,s*.012*g],[.128*g,H+.078*g,s*.034*g],.006*g,.002*g,c,5); else B.geo(new THREE.SphereGeometry(.008*g,5,4).translate(.104*g,H+.078*g,s*.014*g),c);
    var av=s>0?.03:-.004, dv=s>0?-.02:.012; arto(B,[.056*g,H-.002*g,s*.02*g],[(.06+av)*g,.052*g,s*.022*g],.016*g*gr,.01*g,c,6,false); arto(B,[(.06+av)*g,.052*g,s*.022*g],[(.056+av)*g,0,s*.022*g],.0095*g,.0085*g,c,6,false);      // zampe davanti, al passo
    arto(B,[-.08*g,H+.004*g,s*.018*g],[(-.078+dv)*g,.056*g,s*.022*g],.021*g*gr,.011*g,c,6,false); arto(B,[(-.078+dv)*g,.056*g,s*.022*g],[(-.092+dv)*g,.03*g,s*.022*g],.0105*g,.0085*g,c,6,false); arto(B,[(-.092+dv)*g,.03*g,s*.022*g],[(-.08+dv)*g,0,s*.022*g],.0085*g,.0085*g,c,6,false); });      // zampe dietro col garretto
  if(!orso){ arto(B,[-.108*g,H+.02*g,0],[-.142*g,H-.03*g,0],.006*g,.005*g,c,5,false); arto(B,[-.142*g,H-.03*g,0],[-.158*g,H-.052*g,0],.005*g,.007*g,c,5,false); }
  statuaVeste(B,-.25,0,0,.95,c,PI/2,{nudo:true}); }); }

/* ---------- GIOVE CAPITOLINO ---------- */
/* PIANTA (Kaderka e Tucci 2021, «tempio piccolo», misurata sulla loro figura 6, più o meno 0,3 m): platea 53,7 x 62,8 m; podio 32,4 x 41,1 col fondo su quello della platea, scala di 6,6 m fra due avancorpi, piazza di 6,8 m, portico di
   fronte profondo 8,2 con tre file di pilastri e il passaggio centrale di 8,1; portici ai lati col pilastro a 5,1 m dal filo esterno, passo 4,45. Sei colonne in fronte (passo 5,96), due dietro ogni colonna d'angolo (passo 5,7): tre file.
   Tre celle di 7,6 - 10,7 - 7,5 x 20,6 m. Colonne 18,2 m (base 0,98, fusto 15,06, capitello 2,17), diametro 1,84, 26 scanalature; frontone chiuso, 20 gradi: Giove sull'aquila, Giunone e Minerva, carri, figure sdraiate (disegno del 1576);
   quadriga sul colmo, carri e statue lungo gli spioventi. I PORTICI SONO UN'IPOTESI DEGLI AUTORI (nessuna prova di scavo). SCHEMA: le altezze dei portici, del muro di fondo, delle porte; il rivestimento del podio.
   fase 0: intero; 1 (dal 408): Stilicone ha tolto l'oro dalle porte, restano di bronzo; 2 (dal 455): la falda ovest senza tegole d'oro (Genserico, Procopio); 3 (dal 571): statue di bronzo via (Narsete, Platner e Ashby);
   4 (dal 650): tetto della cella caduto, frontone e tetto del pronao ancora su, porte via (schema); 5 (dal 780): in rovina, parte delle colonne e dei muri (schema). */
var HX=2.685, ZB=-3.14, ZF=3.14, YP=.07, HPOD=.5, HC=1.82, R=.092, PX=1.62, ZPOD=.97, ZSC=1.63, ZCOL=.83;
var COLX=[-1.49,-.894,-.298,.298,.894,1.49];
function giove(B,f,o){ f=f||0; var T0=tel(), y0=HPOD, y1=HPOD+HC, i, k;
  B.ordine='corinzio';
  /* la platea di tufo col lastricato di travertino e il cordolo sui bordi */
  B.scatola(2*HX,YP+.04,ZF-ZB,0,-.04,0,TUFO); B.scatola(2*HX+.04,.02,ZF-ZB+.04,0,YP-.012,0,T);
  /* il podio: zoccolo a due riseghe, corpo, cornice che sporge; davanti la scala fra due avancorpi */
  var zm=(ZB+ZPOD)/2, Ld=ZPOD-ZB;
  B.scatola(2*PX,HPOD-YP,Ld,0,YP,zm,T);
  B.scatola(2*PX+.09,.064,Ld+.045,0,YP-.006,zm+.022,M); B.scatola(2*PX+.05,.035,Ld+.025,0,YP+.058,zm+.012,M);
  B.scatola(2*PX+.03,.025,Ld+.015,0,HPOD-.085,zm+.007,M); B.scatola(2*PX+.09,.05,Ld+.045,0,HPOD-.058,zm+.022,M);
  if(!T0) B.fine(function(B){ var z; for(z=ZB+.3;z<ZPOD-.1;z+=.44) [-1,1].forEach(function(s){ B.scatola(.014,HPOD-YP-.19,.075,s*(PX+.004),YP+.095,z,M); }); });      // paraste basse sui fianchi del podio: SCHEMA
  if(f<5) B.gradinata(1.35,HPOD-.006,ZPOD-.02,ZSC,T,null,YP,24);
  else { var ng=12, kg, ig, hg=(HPOD-YP-.03)/ng, pg=(ZSC-ZPOD)/ng;      // in rovina: il nucleo a gradoni irregolari e i gradini di travertino rimasti a tratti, più ai lati che in mezzo (SCHEMA)
    for(kg=0;kg<ng;kg++) for(ig=0;ig<8;ig++){ var xg=-1.35+2.7*(ig+.5)/8, gr=RM.grana(kg*8+ig,71), alto=hg*(ng-kg)-hg*.9*RM.grana(ig*13+kg,72); if(alto>.004) B.scatola(2.7/8+.003,alto,pg+.004,xg,YP-.006,ZPOD+pg*(kg+.5),TUFO);
      if(gr>.18+.5*(1-Math.abs(xg)/1.35)) B.scatola(2.7/8-.006,hg*.98,pg+.012,xg,YP+hg*(ng-kg)-hg*.9,ZPOD+pg*(kg+.5)+.009,T); } }
  [-1,1].forEach(function(s){ var x=s*(1.35+PX)/2, w=PX-1.35; B.scatola(w,HPOD-YP-.004,ZSC-ZPOD,x,YP,(ZPOD+ZSC)/2,T); B.scatola(w+.05,.0645,ZSC-ZPOD+.025,x,YP-.0065,(ZPOD+ZSC)/2+.012,M); B.scatola(w+.05,.05,ZSC-ZPOD+.025,x,HPOD-.062,(ZPOD+ZSC)/2+.012,M);
    if(f<3) B.fine(function(B){ statuaVeste(B,x,HPOD-.004,(ZPOD+ZSC)/2+.1,1.7,BR,0,{corona:true}); }); else { B.scatola(.14,.08,.14,x,HPOD-.004,(ZPOD+ZSC)/2+.1,M); } });      // una statua su ogni avancorpo: SCHEMA
  /* le colonne: sei in fronte, due dietro ogni angolo */
  var col=[]; COLX.forEach(function(x){ col.push([x,ZCOL]); }); [-1,1].forEach(function(s){ col.push([s*1.49,ZCOL-.57],[s*1.49,ZCOL-1.14]); });
  var giu=f===5?{3:.52,5:.2,8:.95,9:.3}:{};      // fase 5: indice della colonna -> altezza del moncone (SCHEMA)
  col.forEach(function(q,j){ if(giu[j]!=null) moncone(B,q[0],q[1],y0,giu[j],R,M,.098); else corinzia(B,q[0],q[1],y0,HC,R,M,.098,.217,26); });
  /* le tre celle: muri di marmo spessi 1,5 m; porte nel muro di fronte delle celle */
  var zc0=-1.01, zc1=-.88, zcm=(zc0+zc1)/2, mx=[[-1.59,-1.45],[-.68,-.54],[.54,.68],[1.45,1.59]];
  var front=[[-1.59,-1.33],[-.82,-.42],[.40,.80],[1.32,1.59]], door=[[-1.33,-.82,.82],[-.42,.40,1.2],[.80,1.32,.82]];
  if(f<5){
    B.scatola(3.18,HC,.14,0,y0,ZB+.07,M);
    mx.forEach(function(q,j){ B.scatola(q[1]-q[0],HC,zc0-ZB-.13,(q[0]+q[1])/2,y0,(ZB+.13+zc0)/2+.0,M); });
    front.forEach(function(q){ B.scatola(q[1]-q[0],HC-.001,zc1-zc0,(q[0]+q[1])/2,y0,zcm,M); B.scatola(q[1]-q[0]+.04,.0945,zc1-zc0+.04,(q[0]+q[1])/2,y0-.0045,zcm,M); });      // zoccolo alle ante
    door.forEach(function(q){ var x=(q[0]+q[1])/2, w=q[1]-q[0], h=q[2];
      B.scatola(w+.006,HC-h,zc1-zc0-.004,x,y0+h,zcm,M);      // sopra la porta
      if(f<4){ var bt=f===0?ORO:BR; B.scatola(w-.01,h,.03,x,y0,zc1-.075,bt);      // i battenti: dorati fino a Stilicone (prima del 408), poi bronzo
        if(!T0) B.fine(function(B){ B.scatola(.012,h-.03,.02,x,y0+.012,zc1-.055,LG); [-1,1].forEach(function(s){ var cx=x+s*(w/4-.002), k2; for(k2=0;k2<4;k2++){ var hh=(h-.1)/4; B.scatola(w/2-.11,hh-.05,.016,cx,y0+.05+k2*hh,zc1-.057,bt); B.scatola(w/2-.14,hh-.08,.022,cx,y0+.065+k2*hh,zc1-.057,bt); } }); }); }
      else B.scatola(w-.01,h,.01,x,y0,zc0+.01,P.ombra);
      /* gli stipiti e la cornice sporgente sulla porta */
      [-1,1].forEach(function(s){ B.scatola(.05,h,.05,x+s*(w/2+.022),y0,zc1+.014,M); }); B.scatola(w+.14,.055,.06,x,y0+h,zc1+.016,M).scatola(w+.2,.028,.085,x,y0+h+.055,zc1+.022,M); });
    if(!T0) B.fine(function(B){
      [-1,1].forEach(function(s){ var x=s*1.592, z; B.scatola(.022,.11,zc1-ZB,x,y0,(ZB+zc1)/2,M).scatola(.018,.035,zc1-ZB,x,y0+HC*.62,(ZB+zc1)/2,M).scatola(.024,.05,zc1-ZB,x,y0+HC-.06,(ZB+zc1)/2,M);
        for(z=zc1-.08;z>ZB+.06;z-=.53){ B.scatola(.03,HC-.14,.15,x,y0+.09,z,M); B.scatola(.04,.06,.17,x,y0+HC-.1,z,M).scatola(.036,.03,.165,x,y0+.09,z,M); } });      // le paraste sui fianchi delle celle: SCHEMA
    });
  } else {
    tmMuroRotto(B,-1.59,ZB+.07,1.59,ZB+.07,1.45,.14,M,y0,3,.55);
    mx.forEach(function(q,j){ var x=(q[0]+q[1])/2; tmMuroRotto(B,x,ZB+.14,x,zc0,[1.35,.8,1.05,1.5][j],q[1]-q[0],M,y0,11+j*5,.35); });
    front.forEach(function(q,j){ tmMuroRotto(B,q[0],zcm,q[1],zcm,[1.6,1.1,.7,1.25][j],zc1-zc0,M,y0,31+j*7,.6); });
    door.forEach(function(q){ [-1,1].forEach(function(s){ var x=(q[0]+q[1])/2+s*((q[1]-q[0])/2+.022); B.scatola(.05,q[2]*.8,.05,x,y0,zc1+.014,M); }); });
  }
  if(f<5) B.scatola(3.19,y1+.42-(y0+HC),zc1-zc0-.006,0,y0+HC,zcm,M);      // sopra le porte il muro sale fino al tetto
  /* la trabeazione */
  var to={c:M,ext:.09,t:.19,nf:3,ha:.15,hf:.14,hc:.07,po:.14,hs:.038,mens:true,den:.12}, ytop=y1+.42;
  if(f<5){
    tmTrab(B,-1.49,ZCOL,1.49,ZCOL,0,1,y1,to);
    [-1,1].forEach(function(s){ tmTrab(B,s*1.49,ZCOL,s*1.49,ZB+.09,s,0,y1,tmLat(to,true)); });
    tmTrab(B,-1.49,ZB+.09,1.49,ZB+.09,0,-1,y1,to);
  } else {
    var to3=Object.assign({},to,{ext:.02});
    tmTrab(B,-1.49,ZCOL,-.298,ZCOL,0,1,y1,to3); tmTrab(B,-1.49,ZCOL,-1.49,ZCOL-1.14,-1,0,y1,tmLat(to3,false)); tmTrab(B,.894,ZCOL,.894-.3,ZCOL,0,1,y1,Object.assign({},to3,{mens:false,hc:.03,hs:.02}));
  }
  /* il tetto, il frontone e le statue */
  var DR=1.73, RISE=.63, zfr=ZCOL+.17, zbk=ZB-.03, lato=f===2||f===3?LG:ORO;
  function yr(x){ return ytop+RISE*(1-Math.abs(x)/DR); }
  if(f<4){ B.falde(zfr-zbk,RISE,2*DR,0,ytop-.004,(zfr+zbk)/2,ORO,PI/2,M,.12,f>=2?LG:null); }
  else if(f===4){
    var zP0=zc0; B.falde(zfr-zP0,RISE,2*DR,0,ytop-.004,(zfr+zP0)/2,ORO,PI/2,M,.12);
    B.scatola(.05,.05,zP0-zbk,0,yr(0)-.05,(zP0+zbk)/2,LG);
    for(i=0;i<7;i++){ if(i===2||i===5) continue; var z=zP0-.12-i*.29; [-1,1].forEach(function(s){ if(s>0&&i===4) return; var L=Math.hypot(DR-.1,RISE), a=Math.atan2(-RISE,DR-.1); B.geo(new THREE.BoxGeometry(L,.045,.045).rotateZ(s>0?a:PI-a).translate(s*(DR-.1)/2,ytop+RISE/2-.03,z),LG); }); }
    B.scatola(.06,.04,zP0-zbk,-1.49,ytop-.02,(zP0+zbk)/2,LG).scatola(.06,.04,zP0-zbk,1.49,ytop-.02,(zP0+zbk)/2,LG);
  }
  if(f<5){
    /* dentro il frontone: Giove seduto sull'aquila, Giunone e Minerva, due carri, due figure sdraiate (fig. 8 di Kaderka e Tucci) */
    var zt=zfr-.115;
    B.scatola(2*1.5,.02,.1,0,ytop+.001,zt+.02,M);
    aquila(B,0,ytop+.02,zt+.085,.2,M); seduta(B,0,ytop+.09,zt+.05,.4,M);
    [-1,1].forEach(function(s){ statuaVeste(B,s*.3,ytop+.02,zt+.05,2.05,M,0,s<0?{scettro:true}:{corona:true}); });
    [-1,1].forEach(function(s){ B.dentro(s*.74,ytop+.02,zt+.055,s*PI/2,function(B){ carro(B,0,0,0,2,1.02,M,0); }); sdraiata(B,s*1.18,ytop+.02,zt+.05,-s,M); });
    if(f<3){
      /* sul colmo la quadriga, sugli spioventi quattro bighe e le statue (cinque carri) */
      var za=zfr-.14, sk=lato; var oro=ORO;
      B.scatola(.56,.07,.26,0,yr(0)-.03,za,M); carro(B,0,yr(0)+.04,za,4,1.35,oro,0);
      [-1,1].forEach(function(s){ [.62,1.18].forEach(function(x,j){ B.scatola(.26-j*.04,.09,.2,s*x,yr(x)-.05,za,M); carro(B,s*x,yr(x)+.04,za,2,.95-j*.1,oro,0); });
        B.scatola(.1,.12,.1,s*.36,yr(.36)-.07,za,M); statuaVeste(B,s*.36,yr(.36)+.05,za,1.5,oro,0,{ali:true});
        B.scatola(.16,.08,.16,s*1.62,yr(1.62)-.04,za,M); statuaVeste(B,s*1.62,yr(1.62)+.04,za,1.6,oro,0,{});
        B.scatola(.14,.08,.14,s*1.62,yr(1.62)-.04,zbk+.2,M); aquila(B,s*1.62,yr(1.62)+.04,zbk+.2,.22,oro); });
      B.scatola(.05,.04,zfr-zbk-.1,0,yr(0)-.01,(zfr+zbk)/2,lato);      // il colmo
    }
  }
  /* i portici (ipotesi): muro di blocchi sul filo della platea, pilastri, architrave, tetto a un spiovente verso la piazza; di fronte tre file con il passaggio al centro */
  var yb=YP, hp=.62, yar=yb+hp, xpa=2.175, zz=[], zfp=[2.32,2.70,3.075], xf=[.41,.85,1.29,1.73,2.175], XW=HX-.04;
  for(i=0;i<11;i++) zz.push(2.32-.445*(i+1));
  function rovPil(x,z,n,intero){ var v=RM.grana(n,83); if(intero||v<.12){ pilastro(B,x,z,yb,hp,M); return; } if(v>.72) return; B.scatola(.11,.035,.11,x,yb,z,M); if(v>.56) return;      // in rovina: SCHEMA
    var hh=.05+.5*Math.pow(RM.grana(n,84),1.7), l0=B.lt; B.lt=.48; B.scatola(.078,hh,.078,x,yb+.035,z,M); B.lt=l0; if(hh<.4) B.scatola(.05,.03+.03*v,.06,x+.012,yb+.03+hh,z-.006,M); }
  [-1,1].forEach(function(s){
    if(f<5){ B.scatola(.09,.8,ZF-ZB,s*XW,YP,0,T); B.scatola(.13,.035,ZF-ZB,s*XW,YP+.8,0,M); B.scatola(.11,.05,ZF-ZB,s*XW,YP,0,M);
      B.scatola(.095,.09,2.32-ZB-.07,s*xpa,yar,(2.32+ZB+.07)/2,M); B.scatola(.125,.025,2.32-ZB-.07,s*xpa,yar+.09,(2.32+ZB+.07)/2,M);
      var xi=s*(xpa-.09), xo=s*(XW+.06), yi=yar+.11, yo=YP+.87, z0=ZB+.02, z1=2.32;
      if(s>0) B.quad([xi,yi,z1],[xo,yo,z1],[xo,yo,z0],[xi,yi,z0],COPPI); else B.quad([xo,yo,z1],[xi,yi,z1],[xi,yi,z0],[xo,yo,z0],COPPI);
      if(s>0) B.quad([xi,yi-.02,z0],[xo,yo-.02,z0],[xo,yo-.02,z1],[xi,yi-.02,z1],LG); else B.quad([xo,yo-.02,z0],[xi,yi-.02,z0],[xi,yi-.02,z1],[xo,yo-.02,z1],LG);
    } else tmMuroRotto(B,s*XW,ZB,s*XW,2.32,.66,.09,T,YP,s>0?17:23,.2);
    zz.forEach(function(z,i){ if(z<ZB+.2) return; if(f===5) rovPil(s*xpa,z,i*7+s*3+41,i<3); else pilastro(B,s*xpa,z,yb,hp,M); });
  });
  zfp.forEach(function(z,k){
    xf.forEach(function(x,i){ [-1,1].forEach(function(s){ if(f===5) rovPil(s*x,z,(i+20)*11+s*5+k*31,(k===2&&s<0&&i>0&&i<4)||(k===1&&s>0&&i>2)); else pilastro(B,s*x,z,yb,hp,M); }); });
    if(f<5) [-1,1].forEach(function(s){ B.scatola(2.265-.36,.09,.095,s*(2.265+.36)/2,yar,z,M); B.scatola(2.265-.36,.025,.125,s*(2.265+.36)/2,yar+.09,z,M); });
  });
  if(f<5){
    B.scatola(.11,.09,.76,-.41,yar,(2.32+3.075)/2,M).scatola(.11,.09,.76,.41,yar,(2.32+3.075)/2,M);
    B.falde(2*HX,.17,.93,0,yar+.11,(2.32+3.12)/2,COPPI,0,T,.04);
    /* le scene di caccia sopra i portici */
    var ycac=yar+.3; [-1.75,-.95,.95,1.75].forEach(function(x,i){ B.scatola(.5,.08,.12,x,yar+.24,(2.32+3.12)/2,M); if(f<3&&!T0) B.fine(function(B){ caccia(B,x+.07,ycac+.02,(2.32+3.12)/2,i%2?0:PI,i,BR); }); });      // i gruppi di caccia si disegnano solo da vicino
  } else {
    [-1,1].forEach(function(s){ B.scatola(.095,.09,.89,s*xpa,yar,1.42-.0,M); });
    B.scatola(.88,.09,.095,-1.29,yar,3.075,M).scatola(.44,.09,.095,1.95,yar,2.70,M);
  }
  /* le macerie (solo in rovina): blocchi e rocchi ai piedi del podio e nella piazza */
  if(f===5){
    rocchio(B,.55,1.25,HPOD*0+YP,R,.34,.5,M); rocchio(B,1.0,1.95,YP,R,.3,2.3,M); rocchio(B,-.2,2.05,YP,R,.26,1.1,M); rocchio(B,1.82,.2,YP,R,.3,1.7,M); rocchio(B,.3,.3,HPOD,R,.3,.3,M);
    tmBlocchi(B,.6,1.95,.9,.25,14,M,3,YP-.004); tmBlocchi(B,-1.0,2.0,.5,.2,8,M,9,YP-.004); tmBlocchi(B,1.9,-.9,.2,.9,8,T,6,YP-.004); tmBlocchi(B,-1.9,.6,.2,.8,7,M,13,YP-.004);
    tmBlocchi(B,0,-1.95,1.0,.9,16,M,19,HPOD-.004); tmBlocchi(B,.7,.1,.6,.35,8,M,23,HPOD-.004);
    [[-.75,1.42,.5],[.3,1.18,2.1],[.95,1.5,1.2]].forEach(function(q){ rocchio(B,q[0],q[1],YP+(HPOD-YP)*(ZSC-q[1])/(ZSC-ZPOD)-.004,R*.8,.2,q[2],M); });      // rocchi rimasti sulla scala (28 dicembre 2026: quota e z erano scambiate, e stavano a mezz'aria nel tempio)
    macerieBasse(B,-.95,-1.9,.42,.7,.13,HPOD,3,6,M); macerieBasse(B,.95,-2.3,.35,.55,.11,HPOD,7,5,M); macerieBasse(B,1.9,1.4,.22,.55,.1,YP,9,4,T);
  } else if(f===4) { tmBlocchi(B,1.9,1.0,.2,1.0,9,T,5,YP-.004); tmBlocchi(B,0,-2.0,1.0,.8,8,M,19,HPOD-.004); }
  B.ordine=null; return B; }

/* ---------- IL LATERANO DI LEONE III ---------- */
/* PIANTE (Ricerche 16-9-1 e 19: Lanciani, Forma Urbis, lette in figura). Triclinio («prima sala»): 11,2 x 25,4 m fino all'attacco dell'abside di fondo, a sud; due absidi laterali larghe circa 6,6 m (18,3 m da un capo
   all'altro), una di fondo di 6,5; colonnato al capo nord. Sala degli undici letti: 50 x 12-13 m, cinque nicchie per lato e una in fondo. Portico nord («macrona»): 60 m per 4,5-4,7. Due piani (Ballardini).
   ALTEZZE (IPOTESI, dal disegno Barb. lat. 4423): pavimento di sopra a 6-7 m da terra, cima dell'abside 9,5 m più su. SCHEMA: finestre, porte, tetti, colonne, il muro di mattoni (i marmi noti sono dell'interno). */
var MT=P.mattone, GH=[0xc4a47f,0xbd9f7e];
function finestre(B,ux,uz,fisso,asse,lista,y,w,h,tipo){ lista.forEach(function(q){ B.infisso=tipo||'finestra'; if(asse==='z') B.vano(fisso,y,q,ux,uz,w,h); else B.vano(q,y,fisso,ux,uz,w,h); B.infisso=null; }); }
/* un'abside piena a pianta semicircolare (il resto del cilindro sta dentro il muro), col tettuccio a cono, le cornici e tre finestre; (cx,cz) centro sul filo del muro, (dx,dz) verso in fuori */
function abside(B,cx,cz,dx,dz,r,h,y1){ var n=tel()?10:20, l0=B.lt; B.cilindro(r,h+.25,cx,-.25,cz,MT,null,n); B.cilindro(r+.03,.04,cx,y1-.02,cz,M,null,n); B.cilindro(r+.035,.045,cx,h-.04,cz,M,null,n); B.cono(r+.06,r*.62,cx,h,cz,COPPI,n);
  var a0=Math.atan2(dz,dx); [-.82,0,.82].forEach(function(da){ var a=a0+da, ex=Math.cos(a), ez=Math.sin(a), rr=r+.004; B.infisso='finestra'; B.vano(cx+ex*rr,y1+.28,cz+ez*rr,ez,-ex,.14,.34); B.infisso=null; }); }
function sala(B,hw,hl,h1,rise){ var H0=.65;
  B.scatola(2*hw,h1,2*hl,0,0,0,MT); B.scatola(2*hw-.004,.25,2*hl-.004,0,-.25,0,MT);      // lo zoccolo scende dove il suolo è più basso
  B.scatola(2*hw+.07,.07,2*hl+.07,0,-.004,0,T); B.scatola(2*hw+.06,.045,2*hl+.06,0,H0-.03,0,M); B.scatola(2*hw+.08,.05,2*hl+.08,0,h1-.045,0,M);
  B.falde(2*hl+.16,rise,2*hw+.18,0,h1,0,COPPI,PI/2,MT,.08); }
function triclinio(B){ var H0=.65, H1=1.75, hw=.56, hl=1.27;
  B.mostra={s:.035,c:RM.col(0xc4a47f),q:M}; B.sv=0;
  sala(B,hw,hl,H1,.32);
  abside(B,-hw,0,-1,0,.36,1.62,H0); abside(B,hw,0,1,0,.36,1.62,H0); abside(B,0,hl,0,1,.34,1.6,H0);
  [-1,1].forEach(function(s){ finestre(B,0,-s,s*(hw+.004),'z',[-1.05,-.66,.66,1.05],H0+.38,.17,.42);
    finestre(B,0,-s,s*(hw+.004),'z',[-.95,.95],.004,.22,.4,'porta'); finestre(B,0,-s,s*(hw+.004),'z',[-.6,.6],.22,.13,.24); });
  /* il capo nord: la porta in basso, sopra la loggia con tre colonnine bianche */
  var zn=-hl-.004; finestre(B,-1,0,zn,'x',[0],.004,.3,.46,'porta'); finestre(B,-1,0,zn,'x',[-.36,.36],.18,.14,.26);
  B.scatola(.98,.62,.012,0,H0+.12,zn+.001,P.ombra);
  [-.49,-.165,.165,.49].forEach(function(x){ B.scatola(.085,.02,.085,x,H0+.11,zn-.035,M); var l0=B.lt; B.lt=.48; B.cilindro(.027,.54,x,H0+.13,zn-.035,M,.023,10); B.lt=l0; B.scatola(.085,.035,.085,x,H0+.67,zn-.035,M); });
  B.scatola(1.1,.06,.12,0,H0+.705,zn-.03,M).scatola(1.1,.04,.13,0,H0+.075,zn-.035,M);
  B.mostra=null; return B; }
function aula(B){ var H0=.65, H1=1.7, hw=.63, hl=2.5;
  B.mostra={s:.035,c:RM.col(0xbd9f7e),q:M}; B.sv=0;
  B.dentro(-1.48,0,1.4,.16,function(B){      // 27 dicembre 2026: 2,2 m più a est, perché le conche del lato ovest entravano nella via; il posto è noto con un errore di qualche metro
    sala(B,hw,hl,H1,.36);
    var zz=[-2,-1,0,1,2];
    [-1,1].forEach(function(s){ zz.forEach(function(z){ abside(B,s*hw,z,s,0,.3,1.38,H0); });
      finestre(B,0,-s,s*(hw+.004),'z',[-1.5,-.5,.5,1.5],H0+.45,.16,.4); finestre(B,0,-s,s*(hw+.004),'z',[-1.5,-.5,.5,1.5],.2,.12,.24); });
    abside(B,0,hl,0,1,.31,1.42,H0);
    finestre(B,-1,0,-hl-.004,'x',[-.38,0,.38],.004,.24,.42,'porta'); finestre(B,-1,0,-hl-.004,'x',[-.38,0,.38],H0+.34,.17,.42);
  });
  B.mostra=null;
  /* il portico nord, da (166,5; 62,6) a (172,5; 62,9): muro verso sud, colonne verso nord, tetto a uno spiovente */
  var ax=-1.5, az=-2.4, bx=4.5, bz=-2.1, L=Math.hypot(bx-ax,bz-az);
  B.dentro((ax+bx)/2,0,(az+bz)/2,Math.atan2(-(bz-az),bx-ax),function(B){ var hwp=.23, n=17, i;
    B.scatola(L,.04,2*hwp+.08,0,0,0,T); B.scatola(L-.004,.25,2*hwp+.07,0,-.25,0,MT);
    B.scatola(L,.72,.09,0,0,hwp,MT); B.scatola(L+.02,.035,.12,0,.72,hwp,M);
    for(i=0;i<n;i++){ var x=-L/2+.08+i*(L-.16)/(n-1); B.scatola(.08,.025,.08,x,.04,-hwp,M); var l0=B.lt; B.lt=.48; B.cilindro(.028,.42,x,.065,-hwp,M,.023,tel()?7:10); B.lt=l0; B.scatola(.085,.03,.085,x,.485,-hwp,M); }
    B.scatola(L,.06,.09,0,.515,-hwp,M);
    B.quad([-L/2,.575,-hwp-.07],[-L/2,.7,hwp-.03],[L/2,.7,hwp-.03],[L/2,.575,-hwp-.07],COPPI);
    B.quad([-L/2,.555,-hwp-.07],[L/2,.555,-hwp-.07],[L/2,.68,hwp-.03],[-L/2,.68,hwp-.03],LG);
    B.mostra={s:.03,c:RM.col(0xbd9f7e)}; for(i=0;i<3;i++){ B.infisso='porta'; B.vano(-L/4+i*L/4,.04,hwp-.049,-1,0,.22,.38); B.infisso=null; } B.mostra=null;
  });
  return B; }

/* ---------- APOLLO PALATINO ---------- */
/* PIANTA (Zink: 2008, 2009 e 2012; Ricerca 19): sei colonne corinzie in fronte ogni 4,15 m (assi d'angolo 20,8), dieci sui fianchi contando gli angoli (37 m fra gli assi), diametro 1,53, alte quasi 15 m;
   podio di 25,4 x 45,8 m alto circa 4,7; scala di 16,1 m che sporge 4,2 fra due avancorpi; totale circa 26 m; pronao di tre campate, lungo la cella le colonne sono semicolonne (si vede nella pianta, il testo non lo dice).
   Claridge ne dà quattro in fronte (scartata). SCHEMA: trabeazione, frontone, porta, cornici, la cella. Riferimento: y=0 il piano del palazzo, +z la fronte (a sud-ovest); il suolo del podio è a -1,1. Rovina (dal 363): due colonne, muri bassi e rocchi; schema. */
var AH=.47, AR=.0765, ACH=1.5, AZF=1.73, AX=[-1.04,-.624,-.208,.208,.624,1.04];
function apollo(B,rov){ var y0=AH, i, yt=AH+ACH, zback=AZF-3.70, zcf=AZF-3*.4111;
  B.ordine='corinzio';
  /* il podio: nucleo, zoccolo e cornice; la scala fra due avancorpi */
  B.scatola(2.54,AH+1.1,4.16,0,-1.1,-.21,T);
  B.scatola(2.6,.07,4.22,0,.0,-.21,M); B.scatola(2.62,.05,4.24,0,AH-.058,-.21,M);
  [-1,1].forEach(function(s){ var x=s*1.0375; B.scatola(.465,AH+1.1,.43,x,-1.1,2.075,T); B.scatola(.525,.07,.46,x,.0,2.08,M); B.scatola(.545,.05,.47,x,AH-.058,2.085,M); });
  B.gradinata(.8,AH-.002,1.85,2.29,T,null,.02,24);
  if(!tel()) B.fine(function(B){ var z; for(z=-2.0;z<1.7;z+=.46) [-1,1].forEach(function(s){ B.scatola(.014,AH-.13,.1,s*1.276,.07,z,M); }); });
  var side=[], k; for(k=1;k<10;k++) side.push(AZF-k*.4111);
  if(!rov){
    AX.forEach(function(x){ corinzia(B,x,AZF,y0,ACH,AR,M,.085,.19,24); });
    [-1,1].forEach(function(s){ side.forEach(function(z){ corinzia(B,s*1.04,z,y0,ACH,AR,M,.085,.19,24); }); });
    /* la cella di blocchi di marmo lunense, con la porta e le paraste */
    var xw=1.0, th=.13, zb=zback-.02;
    B.scatola(2*xw,ACH,th,0,y0,zcf-th/2,M); B.scatola(2*xw,ACH,th,0,y0,zb+th/2,M);
    [-1,1].forEach(function(s){ B.scatola(th,ACH,zcf-zb-2*th+.004,s*(xw-th/2),y0,(zcf+zb)/2,M); });
    B.scatola(2*xw+.03,.08,zcf-zb+.03,0,y0-.004,(zcf+zb)/2,M);
    var dw=.55, dh=1.0;
    B.scatola(dw,dh,.02,0,y0,zcf+.004,BR);
    [-1,1].forEach(function(s){ B.scatola(.06,dh,.05,s*(dw/2+.03),y0,zcf+.02,M); });
    B.scatola(dw+.18,.06,.07,0,y0+dh,zcf+.025,M).scatola(dw+.26,.03,.1,0,y0+dh+.06,zcf+.03,M);
    if(!tel()) B.fine(function(B){ B.scatola(.012,dh-.02,.014,0,y0+.008,zcf+.02,LG); [-1,1].forEach(function(s){ for(var k2=0;k2<3;k2++) B.scatola(.19,.27,.012,s*.14,y0+.06+k2*.31,zcf+.018,BR); });
      [-1,1].forEach(function(s){ B.scatola(.1,ACH-.1,.02,s*(xw-.1),y0+.06,zcf+.008,M); B.scatola(.13,.05,.03,s*(xw-.1),y0+ACH-.08,zcf+.012,M); }); });
    /* trabeazione tutt'attorno, tetto, frontone */
    var to={c:M,ext:.08,t:.16,nf:3,ha:.1,hf:.09,hc:.055,po:.11,hs:.025,mens:true,den:.085};
    tmTrab(B,-1.04,AZF,1.04,AZF,0,1,yt,to); [-1,1].forEach(function(s){ tmTrab(B,s*1.04,AZF,s*1.04,zback,s,0,yt,tmLat(to,true)); }); tmTrab(B,-1.04,zback,1.04,zback,0,-1,yt,to);
    var ye=yt+.292, zf2=AZF+.14, zb2=zback-.14;
    B.falde(zf2-zb2,.34,2.52,0,ye-.004,(zf2+zb2)/2,COPPI,PI/2,M,.1);
  } else {
    var LT=[[-1.0,zcf-.06,-.33,zcf-.06,.55],[.33,zcf-.06,1.0,zcf-.06,.9],[-.94,zback+.05,.94,zback+.05,.7],[.94,zback+.1,.94,zcf-.1,.85],[-.94,zback+.1,-.94,zcf-.1,.45]];
    LT.forEach(function(q,j){ tmMuroRotto(B,q[0],q[1],q[2],q[3],q[4],.13,M,y0,7+j*4,.3); });
    B.scatola(2.03,.08,zcf-zback+.06,0,y0-.004,(zcf+zback)/2,M);
    corinzia(B,AX[0],AZF,y0,ACH,AR,M,.085,.19,24); corinzia(B,AX[5],AZF,y0,ACH,AR,M,.085,.19,24); corinzia(B,AX[4],AZF,y0,ACH,AR,M,.085,.19,24);
    tmTrab(B,AX[4],AZF,AX[5],AZF,0,1,yt,{c:M,ext:.09,t:.16,nf:3,ha:.1,hf:.09,hc:.03,po:.06,hs:.02,den:.085,fine:false});
    moncone(B,AX[1],AZF,y0,.55,AR,M,.085); moncone(B,AX[3],AZF,y0,.2,AR,M,.085); moncone(B,-1.04,side[0],y0,.95,AR,M,.085); moncone(B,1.04,side[2],y0,.4,AR,M,.085);
    rocchio(B,-.4,AZF-.35,y0,AR,.34,.4,M); rocchio(B,.35,1.55,y0,AR,.28,2.3,M); rocchio(B,.6,-.3,y0,AR,.3,1.2,M); rocchio(B,-.2,-1.2,y0,AR,.36,.2,M);
    tmBlocchi(B,.2,-.7,.55,.7,12,M,5,y0-.004); tmBlocchi(B,-.1,1.35,.7,.2,8,M,11,y0-.004);
  }
  B.ordine=null; return B; }

/* ---------- SAN PAOLO DI COSTANTINO ---------- */
/* Camerlenghi 2018 (Ricerca 16-9-1): 15,5 x 19 m, abside a ovest larga 9,4 m fuori, ingresso a est; una navata sola è un'ipotesi. SCHEMA: altezze (muri 8 m), finestre, porta, tetto. Locale: l'abside a -x. */
function paolo(B){ var hl=.95, hw=.775, h=.8, ra=.47, n=tel()?10:24;
  B.scatola(2*hl,h,2*hw,0,0,0,MT); B.scatola(2*hl+.07,.07,2*hw+.07,0,-.004,0,T); B.scatola(2*hl+.06,.045,2*hw+.06,0,h-.04,0,M);
  B.falde(2*hl+.16,.34,2*hw+.18,0,h,0,COPPI,0,MT,.08);
  B.cilindro(ra,.66,-hl,0,0,MT,null,n); B.cilindro(ra+.03,.035,-hl,.625,0,M,null,n); B.cono(ra+.06,.22,-hl,.66,0,COPPI,n);
  B.mostra={s:.035,c:RM.col(0xc4a47f),q:M}; B.sv=0;
  [-1,1].forEach(function(s){ finestre(B,s,0,s*(hw+.004),'x',[-.66,-.22,.22,.66],.36,.16,.3); });
  [-1.05,0,1.05].forEach(function(a){ var ex=-Math.cos(a), ez=Math.sin(a); B.infisso='finestra'; B.vano(-hl+ex*(ra+.004),.28,ez*(ra+.004),ez,-ex,.13,.24); B.infisso=null; });
  finestre(B,0,-1,hl+.004,'z',[0],.004,.3,.5,'porta'); finestre(B,0,-1,hl+.004,'z',[-.5,.5],.004,.19,.34,'porta'); finestre(B,0,-1,hl+.004,'z',[-.3,.3],.55,.13,.2);
  B.mostra=null;
  B.scatola(.012,.14,.03,hl+.012,h+.1,0,M).scatola(.03,.012,.1,hl+.012,h+.19,0,M);      // una piccola croce sul timpano (schema)
  return B; }
/* ---------- SANTA MARIA IN CAPITOLIO ---------- */
/* Malmstrom 1976 e Tucci 2018 (Ricerca 16-6): sotto il transetto dell'Aracoeli, facciata a SUD e abside a NORD, molto piccola, su blocchi di tufo riusati, col monastero accanto; muri dell'inizio del IX secolo.
   Misure non trovate: 8 x 16 m e tutto l'alzato sono SCHEMA. */
function capitolio(B){ var hw=.4, hl=.8, h=.65, n=tel()?8:16;
  B.scatola(2*hw+.1,.18,2*hl+.1,0,-.12,0,TUFO); B.scatola(2*hw,h,2*hl,0,0,0,MT); B.scatola(2*hw+.05,.04,2*hl+.05,0,h-.035,0,M);
  B.falde(2*hl+.12,.24,2*hw+.14,0,h,0,COPPI,PI/2,MT,.06);
  B.cilindro(.26,.52,0,0,-hl,MT,null,n); B.cono(.3,.14,0,.52,-hl,COPPI,n);
  B.mostra={s:.03,c:RM.col(0xc4a47f),q:M}; B.sv=0;
  finestre(B,-1,0,hl+.004,'x',[0],.064,.2,.34,'porta'); finestre(B,-1,0,hl+.004,'x',[0],.46,.11,.15);
  [-1,1].forEach(function(s){ finestre(B,0,-s,s*(hw+.004),'z',[-.45,0,.45],.36,.11,.2); });
  B.mostra=null;
  /* il monastero: un'ala bassa a ovest e il recinto della corte (schema) */
  B.scatola(.5,.45,1.2,-hw-.45,0,-.1,MT); B.falde(1.3,.17,.6,-hw-.45,.45,-.1,COPPI,PI/2,MT,.04);
  B.mostra={s:.025,c:RM.col(0xc4a47f)}; finestre(B,0,1,-hw-.704,'z',[-.45,-.15,.15,.45],.2,.09,.15); finestre(B,-1,0,.504,'x',[-hw-.45],.004,.16,.28,'porta'); B.mostra=null;
  B.scatola(.45,.2,.06,-hw-.22,0,hl-.05,MT);
  return B; }
/* la torre piccola accanto a Sant'Andrea, dopo l'847 (Ricerca 16-9-1); misure e forma: SCHEMA */
function torrePietro(B){ var w=.55, h=1.7;
  B.scatola(w,h,w,0,0,0,MT); B.scatola(w+.07,.06,w+.07,0,-.004,0,T); B.scatola(w+.06,.035,w+.06,0,1.05,0,M); B.scatola(w+.08,.05,w+.08,0,h-.02,0,M); B.cono(.45,.28,0,h+.03,0,COPPI,4); B.scatola(.018,.2,.018,0,h+.29,0,ORO).scatola(.11,.018,.018,0,h+.41,0,ORO);
  B.mostra={s:.025,c:RM.col(0xc4a47f)}; B.sv=0;
  [[0,1],[0,-1]].forEach(function(q){ finestre(B,q[1],0,q[1]*(w/2+.004),'x',[-.1,.1],1.25,.14,.26,'finestra'); });
  [-1,1].forEach(function(s){ finestre(B,0,-s,s*(w/2+.004),'z',[-.1,.1],1.25,.14,.26,'finestra'); });
  finestre(B,1,0,w/2+.004,'x',[0],.004,.16,.3,'porta'); B.mostra=null; return B; }

return {giove:giove, triclinio:triclinio, aula:aula, apollo:apollo, paolo:paolo, capitolio:capitolio, torrePietro:torrePietro};
};
})();
