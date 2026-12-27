/* Le due case del Foro di Nerva (prima metà del IX secolo), rifatte sulla Ricerca 18-2 (src/testi/dossier/ricerca-18-2-case.md, 25 dicembre 2026).
   Prima erano due scatole di mattoni di 34 x 22 m e 26 x 20 m, alte 17 e 14 m: errore nostro. Le misure vere: casa grande 10,30 x 19 m, casa piccola circa 8,3 m di fronte
   e 14-18 m di fondo, due piani (Peresso 2016, tesi, figg. 5 e 6; Santangeli Valenzani 1999, pp. 163-164). Locale come la voce del foro di Nerva (js/monumenti.js): 1 unità = 10 m,
   x = u verso nord-est, z = v verso sud-est, giro .7038; il piano del foro sta a .1. Dentro ogni casa: origine al mezzo della fronte, x lungo la fronte, z verso il retro.
   DATO (letto o misurato): posto e giro delle fronti (muri 995413528 e 995413673 di OpenStreetMap riportati sulle piante della tesi), larghezza e lunghezza, piano terra di blocchi
   di peperino di reimpiego (Santangeli Valenzani; Meneghini scrive tufo: la pietra non è la stessa, grigio scuro o giallastra), piano alto di mattoni a filari ondulati, scala esterna
   (di legno nella grande, di pezzi di marmo nella piccola), pozzo, cortile chiuso da un muro, strada in obliquo di ciottoli di marmo e laterizio coi solchi dei carri.
   SCHEMA (detto in scheda): altezza del piano terra (2,60 m: i muri in piedi di Guidobaldi 2014), quota del piano alto (circa 3 m, calcolata dalla scala), altezza del piano alto, tetto
   a due falde di tegole di recupero (le ricostruzioni degli scavatori divergono: due falde o padiglione), aperture, colmo, orto, corpo basso, larghezza e fondo della strada.
   NIENTE portico: i quattro archi di tufo sono aggiunti negli ultimi decenni del IX secolo (Santangeli Valenzani, Companion to Rome, pp. 739-740) e il modello finisce nell'852. */
(function(){
'use strict';
var RM=window.RM; if(!RM||RM.guasto) return;
var P=RM.P, PI=Math.PI;
var PEPE=RM.col(0x948c7f), PEPE_B=RM.col(0x8a8275), MATT=P.mattone, MATT_B=RM.col(0xa5846a), TEGOLE=P.coppi, TEGOLE_B=RM.col(0x9a5a42), LEGNO=P.legnoNudo, MARMO=P.marmo;
function senzaConci(hex){ var c=RM.col(hex); c.tipo=2; return c; }      // tipo 2: niente conci, crepe né crolli (come la terra e la sabbia): i ciottoli non devono sembrare lastre
var CIOTT=senzaConci(0x8f877a), SOLCO=senzaConci(0x6a6256), CIOTT2=senzaConci(0x9d9585), MARMO_P=senzaConci(0xbdb6a7), LATER_P=senzaConci(0x8c6c5b);
var Y0=.1;      // il piano del foro
function h2(i,j){ var s=Math.sin(i*127.1+j*311.7)*43758.5453; return s-Math.floor(s); }      // un numero deterministico: nessun numero a caso della città

/* una trave inclinata (il fianco di una scala di legno), dal punto (x,y0,z0) al punto (x,y1,z1); larga w, spessa t */
function trave(B,x,y0,z0,y1,z1,w,t,col){ var L=Math.hypot(y1-y0,z1-z0), g=new THREE.BoxGeometry(w,t,L); g.rotateX(-Math.atan2(y1-y0,z1-z0)); g.translate(x,(y0+y1)/2,(z0+z1)/2); return B.geo(g,col); }

/* la scala di legno: 13 gradini di 23 cm, larga 1,2 m, sale verso +z lungo il fianco x; piede in (x,0,z0), cima a quota h; due travi di fianco (8 x 30 cm), pedate di 5 cm, pianerottolo e due montanti fino a terra (8 cm) */
function scalaLegno(B,x,z0,h,passo,n,larga){ var k, al=h/n, hw=larga/2;
  for(k=0;k<n;k++) B.scatola(larga,.005,passo+.004,x,(k+1)*al-.005,z0+(k+.5)*passo,LEGNO);      // pedate
  trave(B,x-hw-.004,0,z0,h-.015,z0+n*passo,.008,.03,LEGNO); trave(B,x+hw+.004,0,z0,h-.015,z0+n*passo,.008,.03,LEGNO);      // i due fianchi, appena fuori dalle pedate
  B.scatola(larga,.006,.12,x,h-.006,z0+n*passo+.06,LEGNO);      // il pianerottolo
  for(k=0;k<2;k++) B.scatola(.008,h-.006,.008,x+(k?hw:-hw),0,z0+n*passo+.11,LEGNO);      // due montanti davanti al pianerottolo, fino a terra
  /* non registrata con B.scala: il piede poggia sul piano del foro, 1 m sopra il suolo del posto, che il collaudo non riconosce come luogo dove si cammina (scale.isolate 99 m); le stesse misure, 13 alzate di 23 cm, sono qui sopra */ }

/* la scala di pietra e marmo (casa piccola): una rampa piena a gradini, i suoi fianchi, il pianerottolo; pezzi di marmo e blocchi di reimpiego a colori alternati */
function scalaPietra(B,x,zTop,h,corsa,larga){ B.dentro(x,0,zTop,PI,function(B){
    B.gradinata(larga/2,h,0,corsa,MARMO,null,0,13);
    B.scatola(larga,h+.03,.12,0,-.03,-.06,PEPE_B);      // il pianerottolo, di blocchi, davanti alla porta
  }); }

/* una porta o una finestra nel muro che guarda verso z-: (cx,cz) il posto sul muro, (ux,uz) la direzione del muro; i muri visti da fuori hanno la normale verso z- o x- */
function apri(B,tipo,cx,y,cz,ux,uz,w,h){ var p=B.infisso; B.infisso=tipo; B.vano(cx,y,cz,ux,uz,w,h,tipo==='porta'); B.infisso=p; }

/* la casa a due piani: W larga, D lunga, base alta GH di blocchi di peperino, piano alto SH di mattoni a filari ondulati, tetto a due falde con il colmo lungo z (il frontone alla strada) */
function casa(B,W,D,o){ var GH=.26, SH=.28, TH=o.colmo||.22, hh=GH+SH;
  B.scatola(W,GH+.03,D,0,-.03,D/2,PEPE);
  B.scatola(W-.004,SH,D-.004,0,GH,D/2,MATT);      // le due pelli quasi alla stessa linea: 2 mm dentro, niente facce coincidenti
  if(!RM.piccolo&&!RM.telDef) B.fine(function(B){ B.scatola(W+.012,.02,D+.012,0,GH-.01,D/2,PEPE_B); });      // il cordolo fra i piani, solo da vicino
  B.dentro(0,hh,D/2,PI/2,function(B){ B.falde(D-.02,TH,W+.14,0,0,0,TEGOLE,0,MATT); });      // il tetto: colmo lungo z, falde che sporgono di 7 cm
  return hh; }

/* casa grande: 10,30 x 18,5 m (19 m scavati: il foro del modello arriva alle colonne a 18,6 m dalla fronte), fronte girata di 12 gradi sulla strada */
function grande(B){ var W=1.03, D=1.85, hh, x0=-W/2;
  B.dentro(-2.8775,Y0,-.035,-.211,function(B){
    hh=casa(B,W,D,{colmo:.23});
    apri(B,'porta',-.2,0,-.006,-1,0,.2,.23);      // il portone di tavole sulla strada (aperture e tetto sono ipotesi)
    [-.30,.0,.30].forEach(function(x){ apri(B,'finestra',x+.08,.40,-.006,-1,0,.06,.09); });      // tre finestre al piano alto, piccole (come nella ricostruzione, fig. 1c)
    apri(B,'finestra',x0-.006,.40,1.55,0,1,.06,.09);
    scalaLegno(B,x0-.07,.35,.30,.028,13,.12);      // la scala di legno sul fianco sud-ovest, fino alla porta del piano alto
    apri(B,'porta',x0-.006,.30,.775,0,1,.07,.17);
    /* il corpo basso addossato al muro del foro (stalle e magazzini): circa 9 x 4,5 m, un solo spiovente */
    B.scatola(.9,.23,.45,x0-.45-.02,-.03,D-.225,PEPE_B);
    B.quad([x0-.02,.2,D-.5],[x0-.92,.2,D-.5],[x0-.92,.3,D+.0],[x0-.02,.3,D+.0],TEGOLE_B);
    apri(B,'porta',x0-.5,0,D-.455,-1,0,.18,.20);
    B.cilindro(.05,.09,x0-1.5,0,.95,PEPE_B,.05,14); B.cilindro(.033,.004,x0-1.5,.092,.95,P.ombra,.033,12);      // il pozzo dell'acqua, di un metro di diametro
    for(var r=0;r<5;r++) B.scatola(.02,.01,.7,x0-2.2+r*.05,0,1.35,P.prato);      // i filari dell'orto accanto alla casa (spazi aperti coltivati, schema)
  }); }

/* casa piccola: 8,3 m di fronte, dal muro verso la strada fino al muro del foro di Cesare; la scala di marmo sul fianco sud-ovest e il cortile chiuso da un muro */
function piccola(B){ var W=.83, D=1.14, hh;
  B.dentro(-1.79,Y0,-.545,PI-.07,function(B){
    B.dentro(-W/2,0,0,0,function(B){ hh=casa(B,W,D,{colmo:.19}); });      // origine al mezzo della fronte: x negativo verso nord-est
    B.dentro(-W/2,0,0,0,function(B){
      apri(B,'porta',-.18,0,-.006,-1,0,.15,.23);
      apri(B,'finestra',.18,.40,-.006,-1,0,.06,.09);
      apri(B,'finestra',-.18,.40,-.006,-1,0,.06,.09);
    });
    scalaPietra(B,.08,1.06,.30,.52,.14);
    B.dentro(0,0,0,0,function(B){ apri(B,'porta',.006,.30,1.13,0,-1,.07,.17); });
    B.scatola(.05,.18,1.15,.55,-.03,.575,PEPE);      // il muro del cortile, a 5,5 m dal fianco
    B.cilindro(.05,.09,.66,0,.45,PEPE_B,.05,14); B.cilindro(.033,.004,.66,.092,.45,P.ombra,.033,12);      // il pozzo, subito fuori dal muro
  }); }

/* la strada: l'Argileto in obliquo dal Foro Romano al tempio di Minerva, di ciottoli di marmo e laterizio coi solchi dei carri */
function strada(B){ var n=RM.piccolo?220:RM.telDef?450:1100, k, L=11.6, Wd=.52;
  B.dentro(0,Y0,.175,-.2176,function(B){
    B.scatola(L,.012,Wd,0,-.007,0,CIOTT);      // 27 dicembre 2026: strada, orlo e fondo dei solchi a 4 cm uno dall'altro (stavano a 2 cm e a uno e mezzo, e da lontano sfarfallavano)
   
    [-.07,.07].forEach(function(z,q){ var N=RM.piccolo?40:120, bordo=CIOTT.clone().lerp(SOLCO,.45), j; bordo.tipo=2; [[.0088,.0092,bordo],[.0046,.0134,SOLCO]].forEach(function(st){ var P=function(j,s){ var w=st[0]*(1+.18*Math.sin(j*.9+q*2.1)+.1*Math.sin(j*2.3+q)), m=z+.005*Math.sin(j*.21+q*2)+.002*Math.sin(j*.57+q); return [-L/2+L*j/N,st[1],m+s*w]; }; for(j=0;j<N;j++) B.quad(P(j,1),P(j+1,1),P(j+1,-1),P(j,-1),st[2]); }); });      // i due solchi dei carri, larghi circa 12 cm, a 1,4 m uno dall'altro: un orlo più chiaro e il fondo (26 dicembre 2026: prima due tinte alternate tratto per tratto, che da terra sembravano schegge)
    var sassi=function(B,k0,k1){ for(k=k0;k<k1;k++){ var x=(h2(k,1)<.7?-4.5+4.5*h2(k,7):(h2(k,7)-.5)*(L-.04)), z=(h2(k,2)-.5)*(Wd-.03), a=h2(k,3)*PI, s=.0025+.0035*h2(k,4), c=h2(k,5)<.1?MARMO_P:h2(k,5)<.16?LATER_P:h2(k,5)<.6?CIOTT2:SOLCO;      // sette decimi dei ciottoli stanno fra le due case, il resto lungo tutta la strada; pochi pezzi di marmo e di laterizio
      if(Math.abs(Math.abs(z)-.07)<.012) continue;
      var q=.0092+.0006*h2(k,6), V=[], j; for(j=0;j<5;j++){ var an=-a-j*1.2566+.7*(h2(k,51+j)-.5), rg=s*(.7+.6*h2(k,61+j)); V.push([x+rg*1.25*Math.cos(an),q,z+rg*Math.sin(an)]); }      // un ciottolo: cinque lati disuguali (prima un rettangolo)
      B.quad(V[0],V[1],V[2],V[3],c); B.tri(V[0],V[3],V[4],c); } }; sassi(B,0,n); if(!RM.piccolo&&!RM.telDef) B.finissimo(function(B){ sassi(B,n,n+4200); }); }); }      // 26 dicembre 2026: da vicino la strada è fitta di ciottoli e scaglie (al PC), da lontano ne restano un quarto

RM.caseNerva=function(B){ strada(B); grande(B); piccola(B); };
})();
