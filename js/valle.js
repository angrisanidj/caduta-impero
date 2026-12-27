/* La valle del Colosseo (26 dicembre 2026). Il portico di mattoni ai piedi dell'Oppio: G. Schingo, «La sistemazione delle pendici dell'Oppio a nord dell'Anfiteatro», in R. Rea (a cura di),
   Rota Colisei, Milano 2002, pp. 66-84 (riassunto, coordinate e quote in src/testi/dossier/ricerca-24-colosseo-lato-nord.md). Posizioni, lunghezze, passo dei pilastri (6,0 e 6,05 m),
   sezioni dei pilastri, fronte nuova del 238 e strada coperta di 6,5 m vengono dalle figure; le ALTEZZE NON SONO PUBBLICATE (il testo dice solo che le proporzioni ricordano il
   pianterreno del Colosseo): tutte le quote in alzato, la forma di archi e tetti e gli anni della rovina sono SCHEMA, detto nella scheda «porticooppio» di js/dati.js.
   Unità 1 = 10 m. Ogni tratto si disegna nel proprio riferimento: s lungo il portico (da ovest a est), d verso il Colosseo. */
(function(){
'use strict';
var RM=window.RM; if(!RM||RM.guasto) return;
var P=RM.P, PI=Math.PI;
RM.valle=function(K){
var suSuolo=K.suSuolo, tmMuroRotto=K.tmMuroRotto, moncone=K.moncone, tmBlocchi=K.tmBlocchi, macerieBasse=K.macerieBasse, arcoCieco=K.arcoCieco;
var OX=60.5, OZ=15.5, V={fase:0};      // 0: dal 235 al 237; 1: dal 238 (il tratto est avanza); 2: dal 410 (tramezzi, pavimento e strada più alti); 3: dal 600 (rovina)
var LAT=P.mattone, TR=P.travertino, COPPI=P.coppi, MATT2=P.mattone.clone().multiplyScalar(.9), STUCCO=RM.col(0xd5cbb8), FINTOM=RM.col(0xab8a72), TERRA=RM.col(0x8a7f6a), PAV=RM.col(0x9a8a74);
var tel=function(){ return RM.telDef||RM.piccolo; };
/* i due tratti: P0, P1 in coordinate di scena (Ricerca 24, tabella dei punti) */
var OVEST={p0:[54.69,13.68],p1:[61.12,15.13]}, EST={p0:[61.12,15.13],p1:[66.32,17.07]};
function tratto(T){ var dx=T.p1[0]-T.p0[0], dz=T.p1[1]-T.p0[1], L=Math.hypot(dx,dz); T.L=L; T.u=[dx/L,dz/L]; T.n=[-dz/L,dx/L]; T.ry=-Math.atan2(dz,dx);
  T.w=function(s,d){ return [T.p0[0]+T.u[0]*s+T.n[0]*d, T.p0[1]+T.u[1]*s+T.n[1]*d]; }; return T; }
tratto(OVEST); tratto(EST);

/* un arco a tutto sesto (o ribassato, con f la freccia) fra due pilastri: facce davanti e dietro coi pennacchi fino a yT, intradosso */
function arco(B,s0,s1,yI,yT,d0,d1,col,f){ var N=tel()?5:9, a=(s1-s0)/2, c=(s0+s1)/2, k, fr=f==null?a:Math.min(f,a);
  function q(t){ return [c-a*Math.cos(t), yI+fr*Math.sin(t)]; }
  for(k=0;k<N;k++){ var q0=q(PI*k/N), q1=q(PI*(k+1)/N);
    B.quad([q0[0],q0[1],d1],[q1[0],q1[1],d1],[q1[0],yT,d1],[q0[0],yT,d1],col); B.quad([q1[0],q1[1],d0],[q0[0],q0[1],d0],[q0[0],yT,d0],[q1[0],yT,d0],col);      // i pennacchi
    B.quad([q0[0],q0[1],d1],[q0[0],q0[1],d0],[q1[0],q1[1],d0],[q1[0],q1[1],d1],col);      // l'intradosso
    if(!tel()) B.fine(function(B){ var e=.028, m0=[c-(a+e)*Math.cos(PI*k/N),yI+(fr+e)*Math.sin(PI*k/N)], m1=[c-(a+e)*Math.cos(PI*(k+1)/N),yI+(fr+e)*Math.sin(PI*(k+1)/N)];
      B.quad([q0[0],q0[1],d1+.006],[q1[0],q1[1],d1+.006],[m1[0],Math.min(yT,m1[1]),d1+.006],[m0[0],Math.min(yT,m0[1]),d1+.006],MATT2); });      // la ghiera di mattoni
  }
  B.quad([s0,yT,d1],[s1,yT,d1],[s1,yT,d0],[s0,yT,d0],col);      // il dorso
}
/* un pilastro: dado di travertino, corpo di mattoni, semicolonna verso il Colosseo con capitello */
function pilastro(B,s,d,g,F,yCol,yImp,w,dep,semi){
  var lo=Math.min(g,F)-.05;
  B.scatola(w+.04,F+.08-lo,dep+.04,s,lo,d,TR);
  B.scatola(w,yCol-F-.0845,dep,s,F+.08,d,LAT);
  if(yImp) B.scatola(w+.03,.03,dep+.03,s,yImp-.03,d,TR);      // l'imposta
  if(semi){ B.cilindro(.065,yCol-F-.08-.03,s,F+.08,d+dep/2,LAT,null,tel()?8:14); B.scatola(.13,.035,.09,s,yCol-.035,d+dep/2+.015,TR); }
  B.scatola(w*.8,yCol-F-.08,.05,s,F+.08,d-dep/2-.02,LAT);      // la parasta sul retro
}
function trabeazione(B,s0,s1,y,d,dep,h){ h=h||.12; B.scatola(s1-s0,h-.035,dep,(s0+s1)/2,y,d,LAT); B.scatola(s1-s0+.03,.035,dep+.07,(s0+s1)/2,y+h-.035,d,TR); }
function falda(B,s0,s1,dA,yA,dB,yB){ B.quad([s0,yA,dA],[s1,yA,dA],[s1,yB,dB],[s0,yB,dB],COPPI); B.quad([s0,yB-.035,dB],[s1,yB-.035,dB],[s1,yA-.035,dA],[s0,yA-.035,dA],COPPI);
  B.quad([s0,yA-.035,dA],[s1,yA-.035,dA],[s1,yA,dA],[s0,yA,dA],TR); }
function tettoDue(B,s0,s1,dA,dB,y,h){ var m=(dA+dB)/2; falda(B,s0,s1,dA+.05,y,m,y+h); falda(B,s0,s1,m,y+h,dB-.05,y);
  [s0,s1].forEach(function(s,i){ if(i) B.tri([s,y,dA],[s,y+h,m],[s,y,dB],LAT); else B.tri([s,y,dB],[s,y+h,m],[s,y,dA],LAT); }); }
/* il suolo sotto un tratto: la quota minima e massima sulla fila dei pilastri (e sul fondo) */
function quote(T,sue){ var lo=1e9, hi=-1e9, i, d; for(i=0;i<=12;i++) [0,-.3].forEach(function(d){ var p=T.w(T.L*i/12,d), v=sue(p[0]-OX,p[1]-OZ); lo=Math.min(lo,v); hi=Math.max(hi,v); }); return [lo,hi]; }

function disegnaTratto(B,T,est,sue,F){
  var f=V.fase, rov=f===3, l0=B.lt, o=[T.p0[0]-OX,T.p0[1]-OZ];
  function g(s,d){ var p=T.w(s,d); return sue(p[0]-OX,p[1]-OZ); }
  var S=[], i; if(est){ for(i=0;i<9;i++) S.push((.7+6.4+i*6.05)/10); } else { for(i=1;i<=11;i++) S.push(T.L*i/11); }      // ovest: passo 6,0 m; lo zero è il muro di chiusura; est: nove pilastri (Ricerca 24, punti)
  var avanti=est&&f>=1, sF=[1.92,3.13,4.34,5.55].filter(function(s){ return s<=T.L+.02; });      // le quattro pile della fronte nuova, ogni 12,1 m, sul filo dei rinforzi
  B.dentro(o[0],0,o[1],T.ry,function(B){
    var k, pil=S;
    /* il pavimento (a spina di pesce a ovest; qui la tinta chiara) e, dal 410, il rialzo di 70 cm */
    var yP=F+.015+(f>=2?.07:0);
    B.lt=.48; B.scatola(T.L-.02,.026+(f>=2?.059:0),.62,T.L/2,F-.0,-.29,PAV); B.lt=l0;
    /* il muro di fondo, dietro i pilastri */
    var yF=avanti?F+.6:F+1.5;
    /* 27 dicembre 2026: a est, fino a 34 m dall'attacco, il fondo del portico è la terrazza delle Terme di Tito: lì il muro di mattoni non si disegna (prima attraversava l'angolo della terrazza) */
    var fondo=est?[[3.42,T.L]]:[[0,T.L]];
    fondo.forEach(function(q,j){ var L=q[1]-q[0], m=(q[0]+q[1])/2;
      if(!rov){ B.scatola(L,yF-F+.08,.09,m,F-.08,-.62,MATT2); if(!avanti) B.scatola(L+.02,.03,.12,m,yF,-.62,TR); }
      else tmMuroRotto(B,q[0],-.62,q[1],-.62,.82,.09,MATT2,F-.08,(est?5:9)+j*4,.55); });
    if(!est){ if(!rov) B.scatola(.25,1.58,.76,0,F-.08,-.24,LAT); else tmMuroRotto(B,0,-.6,0,.12,.8,.25,LAT,F-.08,3,.6); }      // il muro di chiusura a ovest, di 2,50 m
    /* rovina: quanto resta in piedi, a gruppi di tre pilastri (un gruppo intero caduto, uno a mezza altezza, uno ancora alto con l'arco): così la fila non sembra una merlatura (26 dicembre 2026; schema) */
    function resta(j){ var q=RM.grana(Math.floor((j+(est?1:0))/3)*11+(est?5:2),27), r=RM.grana(j*7+(est?3:1),11); return q<.36?.05+.13*r:q<.68?.2+.34*r:.8+.17*r; }
    /* i pilastri */
    pil.forEach(function(s,j){ if(est && j===1) return;      // qui sta il contrafforte d'angolo della terrazza di Tito: gli archi poggiano su quello
      var gg=g(s,0), alto=rov?F+.1+resta(j):null;
      var yC=rov?alto:(avanti?F+.68:F+.78);
      pilastro(B,s,0,gg,F,yC,rov?0:(avanti?F+.42:F+.54),.18,.24,!rov||alto>F+.7);
      if(rov) moncone(B,s,0,.176,.236,.1+.16*RM.grana(j,9),alto-.002,LAT,j*1.7+(est?31:3));      // la cresta spezzata
      else if(!avanti){ B.scatola(.16,.54,.2,s,F+.9,0,LAT); B.cilindro(.052,.48,s,F+.9,.1,LAT,null,tel()?8:12); B.scatola(.12,.025,.09,s,F+1.375,.115,TR); }      // l'ordine di sopra
    });
    /* archi e trabeazioni */
    var pA=[0].concat(pil);
    for(k=0;k<pA.length-1;k++){ var a=pA[k]+(k===0?(est?.09:.12):.09), b=pA[k+1]-.09; if(b-a<.12) continue;
      if(!rov){
        if(!avanti){ arco(B,a,b,F+.54,F+.78,-.09,.09,LAT); arco(B,a+.01,b-.01,F+1.2,F+1.42,-.08,.08,LAT); B.scatola(b-a,.3,.14,(a+b)/2,F+.9,0,LAT); }
        else arco(B,a,b,F+.42,F+.68,-.09,.09,LAT);
      } else if(k>0 && resta(k-1)>.7 && resta(k)>.7){ arco(B,a,b,F+.54,F+.78,-.09,.09,LAT); tmMuroRotto(B,a-.02,0,b+.02,0,.16,.17,LAT,F+.76,k*3+(est?7:1),.7); }
    }
    if(!rov){
      if(!avanti){ trabeazione(B,0,T.L,F+.78,0,.24); trabeazione(B,0,T.L,F+1.42,0,.22,.1);
        tettoDue(B,est?0:.12,T.L,-.7,.18,F+1.52,.24); }
      else { trabeazione(B,0,T.L,F+.68,0,.24,.1); falda(B,0,T.L,-.12,F+.78,-.66,F+.63); }
    }
    /* la fronte nuova del 238 (tratto est): pile più larghe verso il Colosseo, rinforzi dietro, strada coperta */
    if(avanti){
      sF.forEach(function(s,j){
        var gg=g(s,1.1), h=rov?F+.14+.62*resta(j+1):F+.68;
        B.scatola(.29,F+.1-Math.min(gg,F)+.05,.28,s,Math.min(gg,F)-.05,1.1,TR); B.scatola(.25,h-F-.1,.24,s,F+.1,1.1,LAT); if(!rov) B.scatola(.28,.03,.27,s,F+.41,1.1,TR);
        var gr=g(s,0); B.scatola(.26,F+.3-Math.min(gr,F)+.05,.32,s,Math.min(gr,F)-.05,0,TR);      // il dado di rinforzo, 2,6 x 3,2 m
        if(rov) moncone(B,s,1.1,.246,.236,.12+.16*RM.grana(j,31),h-.002,LAT,j*2.3+11);
      });
      if(!rov){
        for(k=0;k<sF.length-1;k++) arco(B,sF[k]+.125,sF[k+1]-.125,F+.42,F+.68,1.0,1.2,LAT,.2);
        trabeazione(B,sF[0]-.14,sF[sF.length-1]+.14,F+.68,1.1,.26,.1);
        tettoDue(B,sF[0]-.14,sF[sF.length-1]+.14,1.26,-.14,F+.78,.24);
      }
      /* le testate dal tetto al muro, ai due capi */
    }
    /* i muri avanzati verso il Colosseo, coi pilastri lisci alla testata (tratto ovest, data non detta: nel modello dal 238) */
    if(!est&&f>=1){ pil.forEach(function(s,j){ if(j===pil.length-1) return; var q=s-.05, gg=Math.min(g(q,.66),g(q,.1),F), h=rov?F+.2+.28*RM.grana(j*9+1,7):F+.58;
      if(rov){ var hr=.06+.5*resta(j); tmMuroRotto(B,q,.12,q,.74,F-gg+hr,.11,MATT2,gg-.05,j*5+2,.75); return; }      // i muri di testata, rotti a scaletta
      B.scatola(.11,h-gg+.05,.5,q,gg-.05,.37,MATT2); B.scatola(.16,h+.04-gg+.05,.14,q,gg-.05,.67,LAT); if(!rov) B.scatola(.19,.03,.17,q,h+.04,.67,TR); }); }
    /* IV-V secolo: tramezzi fra i pilastri con l'intonaco a finto marmo, una bottega con la porta scorrevole */
    if(f>=2){
      for(k=0;k<pA.length-1;k++){ var a2=pA[k]+.09, b2=pA[k+1]-.09; if(b2-a2<.12 || RM.grana(k*3+(est?41:1),13)<(rov?.55:.28)) continue;
        var bott=est&&k===3, h2=rov?F+.16+.3*RM.grana(k,19):F+.5;
        B.scatola(b2-a2,h2-F,.045,(a2+b2)/2,F,.02,STUCCO);
        if(!rov){ B.lt=.48; B.scatola((b2-a2)*.8,.2,.052,(a2+b2)/2,F+.14,.022,FINTOM); B.lt=l0;
          if(bott){ B.infisso='porta'; B.vano((a2+b2)/2,F+.07,.075,1,0,.2,.3,true); B.infisso=null; B.scatola(.26,.02,.02,(a2+b2)/2+.05,F+.38,.085,MATT2); } }
      }
    }
    /* rovina: i crolli ai piedi */
    if(rov){ for(k=0;k<pil.length;k++){ if(RM.grana(k*13+(est?7:2),5)<.45) continue; var sm=pil[k]-.3+.1*RM.grana(k,3), dm=.3+.15*RM.grana(k,4);
        macerieBasse(B,sm,dm,.2+.1*RM.grana(k,8),.14,.08,F,k*1.7+(est?3:0),tel()?3:6,LAT); } }
  });
}
/* dal 410 la strada a nord è più alta di circa 70 cm (Schingo p. 77; la data è un'ipotesi): un piano di terra dal portico fin quasi all'anello di travertino, che scende verso di esso. Coordinate dal centro del Colosseo, in metri (Ricerca 24) */
function strada(B,sue){
  var c=Math.cos(19.4*PI/180), s=Math.sin(19.4*PI/180), i, j, NX=tel()?18:36, X0=-66, X1=50, l0=B.lt;
  function W(mx,my){ var X=58.07+(mx*c+my*s)/10, Z=25.72+(mx*s-my*c)/10; return [X-OX,Z-OZ]; }
  function fuori(mx){ return mx<-6.4 ? 102.3+(mx+71.9)*7.7/65.5-1.5 : 108; }      // fino ai pilastri: a est la strada passa sotto il tetto
  function dentro(mx){ var r=1-Math.pow(mx/116,2); return r>0?100*Math.sqrt(r):70; }      // l'anello di travertino resta scoperto
  var R=[];
  for(i=0;i<=NX;i++){ var mx=X0+(X1-X0)*i/NX, a=dentro(mx), b=Math.max(fuori(mx),a+1.6), col=[];
    [[a,.04],[a+1.4,.07],[b,.07]].forEach(function(q){ var p=W(mx,q[0]); col.push([p[0],sue(p[0],p[1])+q[1]+.012,p[1]]); }); R.push(col); }
  B.lt=2;
  for(i=0;i<NX;i++) for(j=0;j<2;j++) B.quad(R[i][j],R[i][j+1],R[i+1][j+1],R[i+1][j],TERRA);
  B.lt=l0;
}
V.portico=function(B){
  var sue=suSuolo(OX,OZ,0), qa=quote(OVEST,sue), qe=quote(EST,sue), F=Math.min(qa[1],qe[1]);
  V.quote=[qa,qe,F];
  disegnaTratto(B,OVEST,false,sue,F); disegnaTratto(B,EST,true,sue,F);
  if(V.fase>=2) strada(B,sue);
};
V.posto=[OX,OZ];
return V;
};
})();
