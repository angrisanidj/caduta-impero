/* Edifici dello spettacolo e grandi edifici del Campo Marzio e del Quirinale (26 dicembre 2026): Teatro di Pompeo, Stadio di Domiziano, Serapeo del Quirinale.
   Fonti: src/testi/dossier/ricerca-21-volume-di-caen.md (misure: Monterroso, Bernard, Golvin), rovine-vere.md, pietre-dei-monumenti.md. Ogni edificio ha due fasi nella stessa maglia (rov=0 intero, rov=1 in rovina).
   Come in js/laterano.js: 1 unità = 10 m. Nessun numero a caso: le varietà vengono da RM.grana(n,m). Ciò che è schema o ipotesi è detto nelle schede di js/dati.js. */
(function(){
'use strict';
var RM=window.RM; if(!RM||RM.guasto) return;
var P=RM.P, PI=Math.PI;
RM.spettacoli=function(K){
var campata=K.campata, summaCavea=K.summaCavea, quadSu=K.quadSu, tmMuroRotto=muroSbrecciato,tmBlocchi=K.tmBlocchi, macerieBasse=K.macerieBasse, statuaVeste=K.statuaVeste, scalaSuolo=K.scalaSuolo, velario=K.velario;
var M=P.marmo, T=P.travertino, TUFO=P.tufo, COPPI=P.coppi, TC=K.TRAV_C;
var PEP=RM.col(0xb3ab9a), GRR=RM.PIETRE.granitorosa;
function tel(){ return RM.telDef||RM.piccolo; }
function G(n,m){ return RM.grana(n,m); }
function pol(r,a){ return [r*Math.cos(a),r*Math.sin(a)]; }
/* una faccia rivolta in giù (il contrario di quadSu) */
function quadGiu(B,p0,p1,p2,p3,col){ var ny=(p2[0]-p0[0])*(p1[2]-p0[2])-(p1[0]-p0[0])*(p2[2]-p0[2]); return ny<0?B.quad(p0,p1,p2,p3,col):B.quad(p0,p3,p2,p1,col); }
/* un tratto di fascia che sporge dal muro di raggio r: fra gli angoli a0 e a1, da y0 a y1, sporgenza s; capi: chiude le testate */
function fascia(B,r,a0,a1,y0,y1,s,col,c0,c1){ var p=pol(r,a0), q=pol(r,a1), P0=pol(r+s,a0), Q0=pol(r+s,a1);
  B.quad([P0[0],y0,P0[1]],[Q0[0],y0,Q0[1]],[Q0[0],y1,Q0[1]],[P0[0],y1,P0[1]],col);
  quadSu(B,[p[0],y1,p[1]],[q[0],y1,q[1]],[Q0[0],y1,Q0[1]],[P0[0],y1,P0[1]],col); quadGiu(B,[p[0],y0,p[1]],[q[0],y0,q[1]],[Q0[0],y0,Q0[1]],[P0[0],y0,P0[1]],col);
  if(c0) B.quad([p[0],y0,p[1]],[P0[0],y0,P0[1]],[P0[0],y1,P0[1]],[p[0],y1,p[1]],col);
  if(c1) B.quad([Q0[0],y0,Q0[1]],[q[0],y0,q[1]],[q[0],y1,q[1]],[Q0[0],y1,Q0[1]],col); }
function liscio(B,fn){ var l0=B.lt; B.lt=.48; fn(); B.lt=l0; }
/* semicolonna addossata al filo del muro, nel riferimento radiale (+z in fuori): base, fusto, capitello; ord 0 dorico, 1 ionico, 2 corinzio */
function semiColonna(B,x,z,ang,y0,h,r,ord,fc,cc){
  B.dentro(x,y0,z,ang,function(B){
    var hb=r*1.0, hc=ord===2?r*2.3:r*1.3, hs=h-hb-hc;
    B.scatola(r*2.7,hb*.45,r*1.9,0,0,r*.35,cc);
    liscio(B,function(){ B.geo(new THREE.CylinderGeometry(r*1.14,r*1.3,hb*.55,tel()?5:10,1,true,-PI/2,PI).translate(0,hb*.72,0),cc);
      B.geo(new THREE.CylinderGeometry(r*.86,r,hs,tel()?5:10,1,true,-PI/2,PI).translate(0,hb+hs/2,0),fc); });
    if(ord===2){ if(!tel()) RM.capitelloCorinzio(B,0,0,r*.9,hb+hs,hc,0,cc); else B.cilindro(r*.85,hc,0,hb+hs,0,cc,r*1.35,6); }
    else if(ord===1){ B.scatola(r*2.9,r*.55,r*1.7,0,h-hc*.75,r*.3,cc); B.scatola(r*2.7,r*.35,r*1.9,0,h-r*.35,r*.35,cc);
      [-1,1].forEach(function(s){ B.geo(new THREE.CylinderGeometry(r*.52,r*.52,r*1.2,8).rotateX(PI/2).translate(s*r*1.12,h-hc*.8,r*.5),cc); }); }
    else { B.cilindro(r*.9,hc*.55,0,hb+hs,0,cc,r*1.3,tel()?6:12); B.scatola(r*2.7,hc*.45,r*2.2,0,h-hc*.45,r*.35,cc); }
  });
}

/* un muro rotto ma intero alla base: la cima è una linea continua che sale e scende (non una fila di pali), con qualche dente; poggia a terra da y0. hm: l'altezza più alta */
function muroSbrecciato(B,x0,z0,x1,z1,hm,th,col,y0,seed){
  var dx=x1-x0, dz=z1-z0, L=Math.hypot(dx,dz), n=Math.max(2,Math.round(L/.3)), ux=dx/L, uz=dz/L, px=-uz*th/2, pz=ux*th/2, i, H=[];
  for(i=0;i<=n;i++){ var a=G(Math.floor(i/3)+seed*5,131), b=G(Math.floor(i/3)+1+seed*5,131), t=(i%3)/3, q=a+(b-a)*t; H.push(y0+hm*(.4+.6*q)*(1-.12*G(i+seed*11,133))); }
  for(i=0;i<n;i++){ var u=L*i/n, v=L*(i+1)/n, ax=x0+ux*u, az=z0+uz*u, bx=x0+ux*v, bz=z0+uz*v, ha=H[i], hb=H[i+1];
    B.quad([ax+px,y0,az+pz],[bx+px,y0,bz+pz],[bx+px,hb,bz+pz],[ax+px,ha,az+pz],col).quad([bx-px,y0,bz-pz],[ax-px,y0,az-pz],[ax-px,ha,az-pz],[bx-px,hb,bz-pz],col);
    quadSu(B,[ax+px,ha,az+pz],[bx+px,hb,bz+pz],[bx-px,hb,bz-pz],[ax-px,ha,az-pz],col.clone().multiplyScalar(.85)); }
  B.quad([x0-px,y0,z0-pz],[x0+px,y0,z0+pz],[x0+px,H[0],z0+pz],[x0-px,H[0],z0-pz],col).quad([x1+px,y0,z1+pz],[x1-px,y0,z1-pz],[x1-px,H[n],z1-pz],[x1+px,H[n],z1+pz],col);
}

/* ================= TEATRO DI POMPEO ================= */
/* Monterroso (ricerca 21, sez. 2): diametro 165 m, facciata di circa 45 m, cornici a 11,7, 21,9 e 34 m, attico di 10,2 m, gradinata a 28 gradi senza muri divisori con 18 spicchi, tempio di Venere in cima.
   Il raggio qui è 8,12 (con le semicolonne 164 m): il ponteggio del 493 (js/scene-tappe.js) sta a 8,22. Ipotesi: posto del tempio dentro la gradinata (discusso), numero degli archi (48), scena e portico in cima alla cavea.
   rov=1 (dal 663, anno dello spoglio): perdite a tratti (quali campate: nessuna fonte, è uno schema), gradini spogliati del marmo, scena a muri rotti, tempio senza tetto. */
var PR=8.12, NB=48, ORD=[[0,1.17,.2],[1.17,2.19,.18],[2.19,3.4,.2]], PRI=PR-.6, RO=2.5, YT=2.52, ATT=4.42;
function livello(k){ var L=[[0,2,1],[3,8,2],[9,14,3],[15,18,4],[19,28,3],[29,34,2],[35,42,3],[43,44,4],[45,47,2]], i; for(i=0;i<L.length;i++) if(k>=L[i][0]&&k<=L[i][1]) return L[i][2]; return 3; }
function pompeo(B,rov){
  var R=rov?1:0, tl=tel(), k, l, i, r=PR, n=NB, da=PI/n, passo=r*da;
  var LV=[]; for(k=0;k<n;k++) LV.push(R?livello(k):4);
  function lv(k){ return k<0||k>=n?0:LV[k]; }
  /* la crepidine e il basamento, che scende dove il suolo è più basso */
  for(k=0;k<n;k++){ fascia(B,r,k*da,(k+1)*da,-.22,.035,.13,T,k===0,k===n-1); }
  for(k=0;k<n;k++){
    var a0=k*da, a1=(k+1)*da, p0=pol(r,a0), p1=pol(r,a1), h=LV[k];
    /* gli ordini di arcate aperte */
    for(l=0;l<Math.min(3,h);l++){
      var o=ORD[l], y0=o[0], y1=o[1], te=o[2], yc=y1-te, aw=passo*.62;
      campata(B,p0,p1,y0,yc,aw,(yc-y0)*(l?.8:.86),.24,PEP);
      var m0=lv(k-1)<=l, m1=lv(k+1)<=l;
      B.quad([p0[0],yc,p0[1]],[p1[0],yc,p1[1]],[p1[0],y1,p1[1]],[p0[0],y1,p0[1]],PEP);      // il fregio
      var rotta=R&&G(k*3+l,17)<.18;
      fascia(B,r,a0,a1,yc,yc+te*.3,.022,TC,m0,m1);
      if(!rotta) fascia(B,r,a0,a1,y1-te*.34,y1,.075,TC,m0,m1);
      /* il piano dell'ambulacro */
      var q0=pol(PRI,a0), q1=pol(PRI,a1);
      quadSu(B,[q0[0],y1-.0035,q0[1]],[q1[0],y1-.0035,q1[1]],[p1[0],y1-.0035,p1[1]],[p0[0],y1-.0035,p0[1]],PEP);
      if(!tl){ var am=a0+da/2, pm=pol(PRI+.008,am); B.infisso='no'; B.vano(pm[0],y0+.001,pm[1],Math.sin(am),-Math.cos(am),passo*.34,(y1-y0)*.56,l>0); B.infisso=null; }      // le porte sul muro di dentro
    }
    /* il muro di dentro, fin dove arriva la facciata */
    var hm=h>=4?ORD[2][1]:ORD[Math.min(3,h)-1][1], w0=pol(PRI,a0), w1=pol(PRI,a1);
    B.quad([w0[0],0,w0[1]],[w1[0],0,w1[1]],[w1[0],hm,w1[1]],[w0[0],hm,w0[1]],PEP);
    /* l'attico: muro, finestre a campate alterne, cornicione */
    if(h>=4){
      var i0=pol(r-.14,a0), i1=pol(r-.14,a1), am2=a0+da/2, f=pol(r*Math.cos(da/2)+.006,am2);
      B.quad([p0[0],3.4,p0[1]],[p1[0],3.4,p1[1]],[p1[0],ATT,p1[1]],[p0[0],ATT,p0[1]],PEP);
      B.quad([i1[0],3.4,i1[1]],[i0[0],3.4,i0[1]],[i0[0],ATT-.02,i0[1]],[i1[0],ATT-.02,i1[1]],PEP);
      quadSu(B,[i0[0],ATT,i0[1]],[i1[0],ATT,i1[1]],[p1[0],ATT,p1[1]],[p0[0],ATT,p0[1]],PEP);
      fascia(B,r,a0,a1,3.4,3.5,.04,TC,lv(k-1)<4,lv(k+1)<4);
      fascia(B,r,a0,a1,ATT-.11,ATT+.005,.12,TC,lv(k-1)<4,lv(k+1)<4);
      if(lv(k-1)<4) B.quad([p0[0],3.4,p0[1]],[p0[0],ATT,p0[1]],[i0[0],ATT,i0[1]],[i0[0],3.4,i0[1]],PEP);
      if(lv(k+1)<4) B.quad([i1[0],3.4,i1[1]],[i1[0],ATT,i1[1]],[p1[0],ATT,p1[1]],[p1[0],3.4,p1[1]],PEP);
      if(k%2===0){ B.mostra={s:.04,c:TC,q:TC}; B.infisso='finestra'; B.vano(f[0],3.69,f[1],Math.sin(am2),-Math.cos(am2),.2,.3,true); B.infisso=null; B.mostra=null; }
      if(!tl&&!R) B.fine(function(B){ for(var j=0;j<7;j++){ var ad=a0+da*(j+.5)/7, d=pol(r+.035,ad); B.scatola(.032,.035,.08,d[0],ATT-.146,d[1],TC,Math.atan2(d[0],d[1])); } });
    } else if(R){
      /* la cima rotta: monconi irregolari di pilastro, che poggiano sull'ultimo ordine in piedi */
      var yb=ORD[Math.min(3,h)-1][1];
      [0,.5].forEach(function(fr,j){ var g=G(k*5+j,23); if(g<.4) return; var as=a0+da*(fr+.04), s=pol(r-.11,as), hs=.08+.5*(g-.4)*(j?.6:1), ang=Math.atan2(s[0],s[1]);
        B.scatola(passo*(.18+.22*G(k+j,29)),hs,.2,s[0],yb-.006,s[1],PEP,ang); if(g>.72) B.scatola(passo*.13,hs*.45,.16,s[0],yb+hs-.01,s[1],PEP,ang+.1); });
    }
  }
  /* le semicolonne fra gli archi, e le lesene dell'attico */
  for(k=0;k<=n;k++){
    var a=k*da, s=pol(r+.008,a), ang=Math.atan2(s[0],s[1]), h2=Math.max(lv(k-1),lv(k));
    for(l=0;l<Math.min(3,h2);l++){
      var o2=ORD[l], hh=o2[1]-o2[2]-o2[0]-(l?0:.035);
      if(R&&l===0&&G(k,31)<.4) continue;                                       // le colonne di granito portate via a tratti (schema)
      if(R&&l>0&&G(k*7+l,33)<.12) continue;
      semiColonna(B,s[0],s[1],ang,o2[0]+(l?0:.035),hh,l===0?.058:.052,l,l===0?GRR:TC,TC);
    }
    if(h2>=4&&(k>0&&k<n)){ var u=pol(r+.012,a), aa=Math.atan2(u[0],u[1]);
      B.scatola(.11,.05,.06,u[0],3.5,u[1],TC,aa).scatola(.085,.66,.045,u[0],3.55,u[1],PEP,aa).scatola(.115,.07,.065,u[0],4.21,u[1],TC,aa); }
  }
  for(k=0;k<n;k+=tl?2:1){ if(lv(k)<4) continue; var vm=pol(r*Math.cos(da/2)*1.006,(k+.5)*da); B.scatola(.06,.07,.07,vm[0],4.04,vm[1],TC,Math.atan2(vm[0],vm[1])); }      // le mensole di pietra del velario, solo dove l'attico è in piedi; i pali sono in fondo alla voce
  /* la cavea: 24 file, due corridoi con le porte, le scale fra i 18 spicchi */
  var NS=24, dy=(YT-.25)/NS, dr=(PRI-RO)/NS;
  function capo(k){ var h=LV[k]; return h>=3?NS:h===2?19:11; }      // quante file restano nella campata
  function arco(q,k){ return [pol(q,k*da),pol(q,(k+1)*da)]; }
  for(k=0;k<n;k++) for(i=0;i<capo(k);i++){
    var ra=RO+dr*i, ya=.25+dy*i, yb2=ya+dy, A0=arco(ra,k), B0=arco(ra+dr,k);
    var sed=M, alz=M.clone().multiplyScalar(.82);
    if(R){ var gg=G(k+i*53,37); sed=TUFO.clone().multiplyScalar(.82+.3*gg); if(G(Math.floor(k/3)*11+Math.floor(i/4),39)<.3) sed=M.clone().multiplyScalar(.72); alz=sed.clone().multiplyScalar(.75); }
    B.strisciaS(A0,ya,A0,yb2,alz,i?dy:0).strisciaS([B0[1],B0[0]],yb2,[A0[1],A0[0]],yb2,sed,i<capo(k)-1?dy:0,true);
    if(i===8||i===16){ fascia(B,ra,k*da,(k+1)*da,ya,yb2+.12,.0,R?sed:TC); var fa0=pol(ra,k*da), fa1=pol(ra,(k+1)*da), in0=pol(ra+.09,k*da), in1=pol(ra+.09,(k+1)*da);
      quadSu(B,[fa0[0],yb2+.12,fa0[1]],[fa1[0],yb2+.12,fa1[1]],[in1[0],yb2+.12,in1[1]],[in0[0],yb2+.12,in0[1]],R?sed:TC);
      B.quad([in1[0],yb2,in1[1]],[in0[0],yb2,in0[1]],[in0[0],yb2+.12,in0[1]],[in1[0],yb2+.12,in1[1]],R?sed:TC);
      if(k%5===2&&!tl){ var av=(k+.5)*da, pv=pol(ra*Math.cos(da/2)-.006,av); B.infisso='no'; B.vano(pv[0],ya+.002,pv[1],-Math.sin(av),Math.cos(av),.13,.19,true); B.infisso=null; } }
  }
  /* i fianchi dove una campata perde più file della vicina: la sezione piena fino a terra */
  for(k=1;k<n;k++){ var c0=capo(k-1), c1=capo(k); if(c0===c1) continue;
    for(i=Math.min(c0,c1);i<Math.max(c0,c1);i++){ var u0=pol(RO+dr*i,k*da), u1=pol(RO+dr*(i+1),k*da), yy=.25+dy*(i+1);
      B.quad([u0[0],0,u0[1]],[u1[0],0,u1[1]],[u1[0],yy,u1[1]],[u0[0],yy,u0[1]],TUFO); }
    var x0=pol(RO+dr*Math.max(c0,c1),k*da), x1=pol(PRI,k*da), yx=.25+dy*Math.max(c0,c1); if(Math.max(c0,c1)<NS) B.quad([x0[0],0,x0[1]],[x1[0],0,x1[1]],[x1[0],yx,x1[1]],[x0[0],yx,x0[1]],TUFO); }
  for(k=0;k<n;k++){ var cp=capo(k); if(cp<NS){ var t0=pol(RO+dr*cp,k*da), t1=pol(RO+dr*cp,(k+1)*da), z0=pol(PRI,k*da), z1=pol(PRI,(k+1)*da), yz=.25+dy*cp;      // sopra le file cadute il nucleo della sostruzione
      quadSu(B,[t0[0],yz-.004,t0[1]],[t1[0],yz-.004,t1[1]],[z1[0],yz-.004,z1[1]],[z0[0],yz-.004,z0[1]],TUFO.clone().multiplyScalar(.85)); } }
  for(k=1;k<18;k++){ var as2=PI*k/18, kb=Math.min(n-1,Math.floor(as2/da));
    if(R&&G(k,41)<.4) continue;
    for(i=0;i<capo(kb);i++){ var r0=RO+dr*i, r1=r0+dr, hw=.05, e0=pol(r0,as2-hw/r0), e1=pol(r0,as2+hw/r0), g0=pol(r1,as2-hw/r1), g1=pol(r1,as2+hw/r1), y3=.25+dy*(i+1)+.005;
      quadSu(B,[e0[0],y3,e0[1]],[e1[0],y3,e1[1]],[g1[0],y3,g1[1]],[g0[0],y3,g0[1]],R?TUFO:T); } }
  /* l'orchestra */
  var arcoO=RM.ellisse(RO,RO,28,0,PI);
  B.striscia(arcoO,0,arcoO,.25,M,false);
  for(k=0;k<28;k++) B.tri([0,.1,0],[arcoO[k+1][0],.1,arcoO[k+1][1]],[arcoO[k][0],.1,arcoO[k][1]],R?TUFO:M);
  /* le testate: il muro che chiude la cavea ai lati della scena, con due ordini di porte */
  [-1,1].forEach(function(s){
    var kc=s>0?0:n-1, ht=LV[kc]>=4?3.4:ORD[Math.min(3,LV[kc])-1][1], cp=capo(kc), j;
    for(j=0;j<cp;j++){ var xa=s*(RO+dr*j), xb=s*(RO+dr*(j+1)), yj=.25+dy*(j+1); B.quad([xa,0,0],[xb,0,0],[xb,yj,0],[xa,yj,0],PEP); }
    B.quad([s*PRI,0,0],[s*PR,0,0],[s*PR,ht,0],[s*PRI,ht,0],PEP);
    for(l=0;l<Math.min(3,LV[kc]);l++){ var o3=ORD[l]; B.infisso='no'; B.vano(s*(PR-.3),o3[0]+.004,-.006,-1,0,.3,(o3[1]-o3[0])*.6); B.infisso=null; B.scatola(.6,.09,.07,s*(PR-.3),o3[1]-.09,-.004,TC); }
    B.infisso='no'; [5.7,6.6].forEach(function(x){ B.vano(s*x,.02,-.006,-1,0,.34,.62); }); B.infisso=null;
  });
  if(R) scenaRotta(B); else scena(B);
  /* il tempio di Venere Vincitrice in cima alla gradinata (posto discusso: Canina, Packer e Madeleine lo fanno sporgere dietro) */
  var zt=6.66;
  B.scatola(2.5,YT-.006,2.3,0,0,zt,PEP);
  B.scatola(2.58,.08,2.38,0,YT-.09,zt,TC);
  if(!R){ B.dentro(0,YT,zt,PI,function(B){ B.tempio(2,2,1.2,0,0,0,{fronte:6,podio:.15,senzaScala:true}); });
  } else {
    B.scatola(2.5,.15,2.5,0,YT,zt,T);
    tmMuroRotto(B,-.7,zt+1.0,.7,zt+1.0,.85,.12,T,YT+.15,3,.35); [-1,1].forEach(function(s){ tmMuroRotto(B,s*.72,zt-.3,s*.72,zt+1.0,.7,.12,T,YT+.15,s+5,.25); });
    [-.84,-.5,-.17,.17,.5,.84].forEach(function(x,j){ var g=G(j,47); if(g<.2) return; liscio(B,function(){ B.cilindro(.072,.14+1.0*(g-.2)*(g-.2),x,YT+.148,zt-1.0,M,.064,tl?6:12); }); B.scatola(.2,.04,.2,x,YT+.148,zt-1.0,M); });
  }
  var ri=PRI-.07;
  function hCavea(x,z){ var q=Math.hypot(x,z), j; if(q<RO) return .1; if(q>=PRI) return YT; j=Math.floor((q-RO)/(PRI-RO)*NS); return .25+dy*(j+1); }
  B.dentro(0,.006,0,PI,function(B){ B.gradinata(.74,YT+.15,1.22-zt,-2.5,R?TUFO:M,.05,.1); });      // girata di 180 gradi: prima i gradini guardavano dentro la gradinata e non si vedevano (collaudo, scale.sospese); la scala del tempio: una rampa dritta dall'orchestra al podio, sopra le file della gradinata (schema)
  /* il portico in cima alle gradinate (schema) */
  if(!R){ summaCavea(B,{r:PR,summa:{y:YT,trab:.14,rc:.048,tempio:1.42,colore:M}},RM.ellisse(PRI,PRI,48,0,PI),PRI,3.4,PEP);
    for(k=0;k<n;k++){ var h0=pol(PRI-.06,k*da), h1=pol(PRI-.06,(k+1)*da), j0=pol(PR-.14,k*da), j1=pol(PR-.14,(k+1)*da); if(Math.abs(h0[0])<1.42||Math.abs(h1[0])<1.42) continue;
      quadSu(B,[h0[0],3.42,h0[1]],[h1[0],3.42,h1[1]],[j1[0],3.42,j1[1]],[j0[0],3.42,j0[1]],COPPI); } }
  else {
    for(k=0;k<=n;k++){ var v=pol(PRI+.08,k*da), g2=G(k,53); if(Math.abs(v[0])<1.42||Math.min(lv(k-1)||4,lv(k)||4)<3||g2<.35) continue;
      liscio(B,function(){ B.cilindro(.046,.1+.55*(g2-.35),v[0],YT-.004,v[1],M,.042,tl?6:10); }); B.scatola(.12,.0395,.12,v[0],YT-.0085,v[1],M,Math.atan2(v[0],v[1])); }
    /* macerie ai piedi della facciata, sull'orchestra e sulla gradinata */
    [2,6,12,21,26,31,33,39,46].forEach(function(k2,j){ var a3=(k2+.5)*da, q=pol(PR+.38,a3); macerieBasse(B,q[0],q[1],.45+.2*G(j,59),.4,.14+.12*G(j,61),-.02,j*3+2,tl?5:11,PEP); });
    [2,7,30,45].forEach(function(k2,j){ var a4=(k2+.5)*da, q=pol(RO-.5,a4); macerieBasse(B,q[0],q[1],.45,.4,.1,.1,j*5+40,tl?5:9,M); });
    tmBlocchi(B,.3,1.4,1.4,.7,tl?6:16,M,13,.1);
  }
  return B;
}
/* la scena: lunga 95 m (Platner), alta come il portico in cima alla cavea (Vitruvio V 6, 4); palco, tre ordini di colonne a edicole, tre porte, nicchie, retro con finestre. Alzato: schema */
var SL=9.5, SH=3.4;
function scena(B){
  var tl=tel(), zf=-.6, zb=-2.0;
  B.scatola(SL-.3,.15,.6,0,0,-.3,T);
  B.scatola(SL-.3,.03,.04,0,.14,.005,M);
  for(var q=-9;q<=9;q++) if(q%2===0) B.scatola(.3,.09,.02,q*.48,.02,.005,M); else { B.infisso='no'; B.vano(q*.48,.02,.006,1,0,.22,.1); B.infisso=null; }      // le nicchie della fronte del palco
  B.scatola(SL,SH,zf-zb,0,0,(zf+zb)/2,PEP);
  B.scatola(SL+.08,.09,zf-zb+.08,0,SH-.05,(zf+zb)/2,TC);
  /* la fronte: tre ordini di edicole (coppie di colonne con la trabeazione che sporge) */
  var OR=[[.15,.92,.055],[1.27,.82,.048],[2.29,.76,.042]], XS=[-4.35,-3.25,-2.25,-1.1,-.48,.48,1.1,2.25,3.25,4.35];
  OR.forEach(function(o,l){ var y=o[0], h=o[1], r=o[2];
    B.scatola(SL,.07,.06,0,y+h+.13,zf+.02,TC);
    XS.forEach(function(x){ B.scatola(r*2.8,.04,r*2.8,x,y,zf+.17,M); liscio(B,function(){ B.cilindro(r,h-.04-r*2.2,x,y+.04,zf+.17,l===0?GRR:l===1?RM.PIETRE.giallo:RM.PIETRE.pavonazzetto,r*.85,tl?6:12); });
      if(!tl) B.fine(function(B){ RM.capitelloCorinzio(B,x,zf+.17,r*.95,y+h-r*2.2,r*2.2,0,M); }); else B.cilindro(r*.85,r*2.2,x,y+h-r*2.2,zf+.17,M,r*1.4,6); });
    [[-4.35,-3.25],[-2.25,-1.1],[-.48,.48],[1.1,2.25],[3.25,4.35]].forEach(function(c,j){ var xm=(c[0]+c[1])/2, w=c[1]-c[0]+.16; B.scatola(w,.09,.3,xm,y+h,zf+.12,M).scatola(w+.06,.04,.34,xm,y+h+.09,zf+.13,TC);
      if(l===2&&j%2===0) B.falde(.34,.2,w+.04,xm,y+h+.13,zf+.13,M,PI/2,M); });
    if(l>0) [-3.8,-1.68,1.68,3.8].forEach(function(x){ B.infisso='no'; B.vano(x,y+.08,zf+.006,1,0,.34,h*.72); B.infisso=null; if(!tl) B.fine(function(B){ statuaVeste(B,x,y+.08,zf+.07,.95,M,0,{}); }); });
  });
  [[0,.55,.82],[-1.68,.4,.66],[1.68,.4,.66]].forEach(function(d){ B.mostra={s:.05,c:M,q:M}; B.infisso='porta'; B.vano(d[0],.151,zf+.008,1,0,d[1],d[2],true); B.infisso=null; B.mostra=null; B.scatola(d[1]+.2,.06,.07,d[0],.151+d[2]+.05,zf+.02,M); });
  [-3.8,3.8].forEach(function(x){ B.infisso='no'; B.vano(x,.25,zf+.006,1,0,.34,.62); B.infisso=null; if(!tl) B.fine(function(B){ statuaVeste(B,x,.25,zf+.07,1.0,M,0,{corona:true}); }); });
  /* il tetto del palco, sporgente, e il tetto dell'edificio */
  quadSu(B,[-SL/2-.04,SH+.14,zf],[SL/2+.04,SH+.14,zf],[SL/2+.04,SH-.06,zf+.6],[-SL/2-.04,SH-.06,zf+.6],COPPI);
  B.falde(SL+.06,.3,zf-zb+.02,0,SH+.04,(zf+zb)/2,COPPI,0,PEP);
  /* il retro, verso il portico: cornici, lesene, finestre e porte */
  [1.12,2.24].forEach(function(y){ B.scatola(SL+.06,.07,.08,0,y,zb-.01,TC); });
  for(var j=0;j<=12;j++){ var x=-SL/2+.1+(SL-.2)*j/12; B.scatola(.1,SH-.12,.05,x,0,zb-.02,PEP); }
  for(var j2=0;j2<12;j2++){ var x2=-SL/2+.1+(SL-.2)*(j2+.5)/12;
    B.mostra={s:.04,c:TC,q:TC}; B.infisso='porta'; if(j2%2) B.vano(x2,.02,zb-.008,-1,0,.3,.58); else { B.infisso='finestra'; B.vano(x2,.4,zb-.008,-1,0,.24,.42); }
    B.infisso='finestra'; B.vano(x2,1.42,zb-.008,-1,0,.24,.46); B.vano(x2,2.54,zb-.008,-1,0,.2,.34); B.infisso=null; B.mostra=null; }
  /* i corpi ai capi del palco */
  [-1,1].forEach(function(s){ var x=s*(SL/2+.36); B.scatola(.72,3.2,2.0,x,0,-1.0,PEP).scatola(.8,.09,2.08,x,3.16,-1.0,TC).falde(2.06,.28,.78,x,3.25,-1.0,COPPI,PI/2,PEP,.04);
    B.mostra={s:.035,c:TC,q:TC}; B.infisso='porta'; B.vano(x,.02,.006,1,0,.3,.6); B.infisso='finestra'; B.vano(x,1.4,.006,1,0,.24,.42); B.vano(x,2.4,.006,1,0,.24,.36); B.infisso=null; B.mostra=null; });
}
function scenaRotta(B){
  var tl=tel(), zf=-.6, zb=-2.0, muro=PEP;
  B.scatola(SL-.3,.14,.6,0,0,-.3,TUFO);
  /* i due muri lunghi e quelli di traverso, rotti a quote diverse: stanno tutti a terra */
  var tratti=[[-4.75,-2.9,2.0],[-2.9,-1.2,1.1],[-1.2,1.2,.5],[1.2,3.1,1.45],[3.1,4.75,2.6]];
  tratti.forEach(function(t,j){ tmMuroRotto(B,t[0],zf-.12,t[1],zf-.12,t[2],.22,muro,0,j+2,.45); tmMuroRotto(B,t[0],zb+.12,t[1],zb+.12,t[2]*1.25+.2,.22,muro,0,j+11,.55); });
  [-4.65,-2.9,-1.2,1.2,3.1,4.65].forEach(function(x,j){ tmMuroRotto(B,x,zf-.22,x,zb+.22,[2.2,1.3,.8,.9,1.6,2.5][j],.18,muro,0,j+23,.5); });
  [-3.8,-1.68,1.68,3.8].forEach(function(x){ B.infisso='no'; B.vano(x,.15,zf-.008,1,0,.34,.42); B.infisso=null; });
  /* le colonne della fronte: poche in piedi, le altre a terra */
  [-4.35,-3.25,-2.25,-1.1,-.48,.48,1.1,2.25,3.25,4.35].forEach(function(x,j){ var g=G(j,67);
    B.scatola(.16,.04,.16,x,.135,zf+.17,M); if(g<.25) return; liscio(B,function(){ B.cilindro(.055,j>7?.78:.1+.5*(g-.25),x,.17,zf+.17,GRR,j>7?.047:.052,tl?6:12); });
    if(j>7) B.cilindro(.048,.11,x,.945,zf+.17,M,.078,tl?6:10); });
  B.scatola(1.22,.09,.24,3.8,1.052,zf+.14,M);
  [[-2.7,-.2,.4],[-.9,-.14,2.4],[.5,-.4,1.2],[1.9,-.1,.15],[-3.6,.5,1.8]].forEach(function(q){ liscio(B,function(){ B.geo(new THREE.CylinderGeometry(.052,.055,.34,tl?6:12).rotateZ(PI/2).rotateY(q[2]).translate(q[0],q[1]<-.3?.2:.2,q[1]),GRR); }); });
  [-3.6,-.3,2.2].forEach(function(x,j){ macerieBasse(B,x,zf+.25,.6,.3,.12,.14,j+71,tl?5:10,muro); });
  macerieBasse(B,0,zb-.2,.8,.45,.22,-.02,81,tl?6:14,muro); macerieBasse(B,-3.4,zb-.15,.6,.4,.18,-.02,83,tl?5:10,muro);
}

/* ================= STADIO DI DOMIZIANO ================= */
/* Bernard (ricerca 21, sez. 3): circa 105 m di larghezza, gradinata profonda 26 m, altezza circa 17 m con l'attico, cornici a 8,2 e 14,8 m, un'arcata ogni 4 m (luce 2,9 x 4,7), ordine ionico sotto e corinzio sopra,
   muro della pista di 3,4 m; il velario con i pali è una proposta dell'autore. La pianta (arena e lunghezza) viene da Colini. Schema: gradoni, porte dell'ambulacro, avancorpi degli ingressi, posto delle perdite.
   Il lato sud verso l'Odeon è incerto. rov=1 (dal 650, anno scelto): la cavea spogliata, il piano alto caduto a tratti (la piazza Navona di oggi è fatta delle case posate sulle gradinate, quindi molto resta),
   l'oratorio di Sant'Agnese del VII secolo nell'ingresso ovest (Bernard). */
var SH1=.82, SH2=1.48, SHT=1.7;
function stadio(B,L,W,ar,rov){
  var R=rov?1:0, tl=tel(), k, i, l, j;
  function pr(d){ return RM.stadio(L-2*d,W-2*d,26,14); }
  var est=pr(0), pod=RM.arenaStadio(L,ar);
  function mezzo(a,b,t){ return a.map(function(p,q){ return [p[0]+(b[q][0]-p[0])*t,p[1]+(b[q][1]-p[1])*t]; }); }
  var P165=pr(1.65);
  function prof(d){ return d<=1.65?pr(d):mezzo(P165,pod,(d-1.65)/1.0); }      // d: di quanto si rientra dalla facciata, fino a 2,65 (il muro della pista)
  var fit=K.ricampiona(est,tl?.55:.4), nf=fit.length;
  function nor(k){ var a=fit[k], b=fit[(k+1)%nf], dx=b[0]-a[0], dz=b[1]-a[1], m=Math.hypot(dx,dz)||1, nx=dz/m, nz=-dx/m; if(nx*(a[0]+b[0])+nz*(a[1]+b[1])<0){ nx=-nx; nz=-nz; } return [nx,nz]; }      // la normale verso fuori, come in campata() con perp
  var NS=[], VN=[]; for(k=0;k<nf;k++) NS.push(nor(k));
  for(k=0;k<nf;k++){ var n0=NS[(k+nf-1)%nf], n1=NS[k], ax=n0[0]+n1[0], az=n0[1]+n1[1], m2=Math.hypot(ax,az)||1; VN.push([ax/m2,az/m2]); }
  function LVb(k){ if(!R) return 3; var g=G(Math.floor((k%nf)/9)*5+1,89); return g<.22?1:g<.8?2:3; }
  var LV=[]; for(k=0;k<nf;k++) LV.push(LVb(k));
  function lv(k){ return LV[(k+nf)%nf]; }
  function off(k,s){ var p=fit[k%nf], n=VN[k%nf]; return [p[0]+n[0]*s,p[1]+n[1]*s]; }
  function fa(k,y0,y1,s,col,c0,c1){ var p=off(k,0), q=off(k+1,0), P0=off(k,s), Q0=off(k+1,s);
    B.quad([P0[0],y0,P0[1]],[Q0[0],y0,Q0[1]],[Q0[0],y1,Q0[1]],[P0[0],y1,P0[1]],col);
    quadSu(B,[p[0],y1,p[1]],[q[0],y1,q[1]],[Q0[0],y1,Q0[1]],[P0[0],y1,P0[1]],col); quadGiu(B,[p[0],y0,p[1]],[q[0],y0,q[1]],[Q0[0],y0,Q0[1]],[P0[0],y0,P0[1]],col);
    if(c0) B.quad([p[0],y0,p[1]],[P0[0],y0,P0[1]],[P0[0],y1,P0[1]],[p[0],y1,p[1]],col); if(c1) B.quad([Q0[0],y0,Q0[1]],[q[0],y0,q[1]],[q[0],y1,q[1]],[Q0[0],y1,Q0[1]],col); }
  var amb=pr(.5), na=amb.length;
  /* lo zoccolo, che scende dove il suolo è più basso */
  for(k=0;k<nf;k++) fa(k,-.17,.04,.05,T,false,false);
  for(k=0;k<nf;k++){
    var p0=fit[k], p1=fit[(k+1)%nf], h=LV[k], len=Math.hypot(p1[0]-p0[0],p1[1]-p0[1]);
    var OR=[[0,SH1,.17,.47],[SH1,SH2,.15,.4]];
    for(l=0;l<Math.min(2,h);l++){
      var o=OR[l], y0=o[0], y1=o[1], te=o[2], yc=y1-te;
      campata(B,p0,p1,y0,yc,len*.725,Math.min(o[3],yc-y0-.06),.26,T,true,tl?6:8,tl);
      B.quad([p0[0],yc,p0[1]],[p1[0],yc,p1[1]],[p1[0],y1,p1[1]],[p0[0],y1,p0[1]],T);
      var rotta=R&&G(k*3+l,91)<.2;
      fa(k,yc,yc+te*.3,.02,TC,lv(k-1)<=l,lv(k+1)<=l); if(!rotta) fa(k,y1-te*.36,y1,.07,TC,lv(k-1)<=l,lv(k+1)<=l);
      var i0=[p0[0]-NS[k][0]*.5,p0[1]-NS[k][1]*.5], i1=[p1[0]-NS[k][0]*.5,p1[1]-NS[k][1]*.5];
      var yA=y1-.004-(k%2)*.0045; quadSu(B,[i0[0],yA,i0[1]],[i1[0],yA,i1[1]],[p1[0],yA,p1[1]],[p0[0],yA,p0[1]],T);      // il piano dell'ambulacro
    }
    if(h>=3){ var q0=[p0[0]-NS[k][0]*.17,p0[1]-NS[k][1]*.17], q1=[p1[0]-NS[k][0]*.17,p1[1]-NS[k][1]*.17];
      B.quad([p0[0],SH2,p0[1]],[p1[0],SH2,p1[1]],[p1[0],SHT,p1[1]],[p0[0],SHT,p0[1]],T);
      B.quad([q1[0],1.56,q1[1]],[q0[0],1.56,q0[1]],[q0[0],SHT-.01,q0[1]],[q1[0],SHT-.01,q1[1]],T);
      quadSu(B,[q0[0],SHT,q0[1]],[q1[0],SHT,q1[1]],[p1[0],SHT,p1[1]],[p0[0],SHT,p0[1]],T);
      fa(k,SHT-.06,SHT+.004,.05,TC,lv(k-1)<3,lv(k+1)<3);
      if(lv(k-1)<3) B.quad([p0[0],SH2,p0[1]],[p0[0],SHT,p0[1]],[q0[0],SHT,q0[1]],[q0[0],SH2,q0[1]],T);
      if(lv(k+1)<3) B.quad([p1[0],SH2,p1[1]],[p1[0],SHT,p1[1]],[q1[0],SHT,q1[1]],[q1[0],SH2,q1[1]],T);
    } else if(R){      // la cima rotta: monconi di pilastro diversi, che poggiano sull'ultimo ordine in piedi
      var g=G(k,93); if(g>.45){ var yb=h>=2?SH2:SH1, hs=.05+.34*(g-.45)*1.6, c=[p0[0]-NS[k][0]*.12,p0[1]-NS[k][1]*.12]; if(Math.abs(yb-.006+hs-1.56)<.008) hs+=.014; B.scatola(.1+.08*G(k,95),hs,.18,c[0],yb-.006,c[1],T,Math.atan2(NS[k][0],NS[k][1])); }
    }
  }
  /* le semicolonne sui pilastri: ioniche sotto, corinzie sopra */
  for(k=0;k<nf;k++){ var v=off(k,.006), ang=Math.atan2(VN[k][0],VN[k][1]), h3=Math.max(lv(k-1),lv(k));
    for(l=0;l<Math.min(2,h3);l++){ var yy=l?SH1:.04, hh=(l?SH2-.15:SH1-.17)-yy; if(R&&G(k*7+l,97)<.14) continue;
      semiColonna(B,v[0],v[1],ang,yy,hh,l?.034:.04,l?2:1,TC,TC); }
    if(h3>=3&&k%2===0){ var a=off(k,.012); B.scatola(.07,.04,.04,a[0],SH2+.02,a[1],TC,ang).scatola(.05,.16,.03,a[0],SH2+.05,a[1],T,ang);
      if(!R&&k%4===0){ var b=off(k,.05); B.scatola(.045,.035,.075,b[0],SHT-.09,b[1],TC,ang).scatola(.022,.55,.022,b[0],SHT-.1,b[1],P.tronco,ang); } } }      // i pali del velario (proposta dell'autore), sulle mensole
  /* il muro di dentro dell'ambulacro, con le porte; fin dove arriva la cavea */
  function nearest(x,z){ var m=1e9, q=0, i; for(i=0;i<nf;i++){ var dx=(fit[i][0]+fit[(i+1)%nf][0])/2-x, dz=(fit[i][1]+fit[(i+1)%nf][1])/2-z, d=dx*dx+dz*dz; if(d<m){ m=d; q=i; } } return q; }
  var SEG=[]; for(i=0;i<na;i++){ var mx=(amb[i][0]+amb[(i+1)%na][0])/2, mz=(amb[i][1]+amb[(i+1)%na][1])/2; SEG.push(R?LV[nearest(mx,mz)]:3); }
  for(i=0;i<na;i++){ var a0=amb[i], a1=amb[(i+1)%na], hi=SEG[i]>=2?SH2:SH1; B.quad([a0[0],0,a0[1]],[a1[0],0,a1[1]],[a1[0],hi,a1[1]],[a0[0],hi,a0[1]],T);
    var sl=Math.hypot(a1[0]-a0[0],a1[1]-a0[1]); if(!tl&&sl>.4){ var ux=(a1[0]-a0[0])/sl, uz=(a1[1]-a0[1])/sl, nx=uz, nz=-ux, c=[(a0[0]+a1[0])/2,(a0[1]+a1[1])/2]; if(nx*c[0]+nz*c[1]<0){ ux=-ux; uz=-uz; }
      B.infisso='no'; for(j=0;j<Math.floor(sl/.4);j++){ var t=(j+.5)/Math.floor(sl/.4), px=a0[0]+(a1[0]-a0[0])*t, pz=a0[1]+(a1[1]-a0[1])*t, s=(nx*c[0]+nz*c[1]<0)?-.006:.006; B.vano(px+nx*s,.004,pz+nz*s,ux,uz,.2,.45); } B.infisso=null; } }
  /* la cavea, dal muro della pista all'alto: due ordini di gradinate con il corridoio in mezzo */
  var tufo=TUFO.clone();
  function colore(i,q){ if(!R) return M; var g=G(i+q*31,101); return g<.18?M.clone().multiplyScalar(.7):tufo.clone().multiplyScalar(.8+.3*g); }
  function fetta(A,ya,Bb,yb,col,i){ var j=(i+1)%na; B.quad([A[i][0],ya,A[i][1]],[A[j][0],ya,A[j][1]],[Bb[j][0],yb,Bb[j][1]],[Bb[i][0],yb,Bb[i][1]],col); }
  function gradoni(d0,d1,y0,y1,ng,alto){ var q, i; var dD=(d1-d0)/ng, dY=(y1-y0)/ng;      // da d0 (in alto) a d1 (in basso): d cresce, y scende
    for(q=0;q<ng;q++){ var A=prof(d0+dD*q), C=prof(d0+dD*(q+1)), ya=y0+dY*q, yn=y0+dY*(q+1);
      for(i=0;i<na;i++){ if(alto&&SEG[i]<2) continue; var j=(i+1)%na, col=colore(i,q), alz=col.clone().multiplyScalar(.78);
        B.strisciaS([C[i],C[j]],yn,[C[i],C[j]],ya,alz,q<ng-1?-dY:0).strisciaS([C[j],C[i]],ya,[A[j],A[i]],ya,col,q?-dY:0,true); } } }
  var a17=pr(.17), a54=pr(.54);
  for(i=0;i<na;i++){ if(SEG[i]<2) continue; fetta(a17,1.56,a54,1.56,R?tufo:T,i); if(!R) fetta(a17,SH2,a17,1.56,T,i); }
  gradoni(.54,1.30,1.56,1.06,tl?5:10,true);
  var b13=pr(1.30), b134=pr(1.34), b165=pr(1.65);
  for(i=0;i<na;i++){ if(SEG[i]>=2){ fetta(b134,.86,b13,1.06,R?tufo:T,i); } else fetta(pr(.5),SH1,b134,.86,tufo,i); fetta(b134,.86,b165,.86,R?tufo:T,i); }
  gradoni(1.65,2.30,.86,.48,tl?4:8,false); gradoni(2.30,2.65,.48,.35,tl?2:4,false);
  var fine=prof(2.65);
  for(i=0;i<na;i++){ fetta(fine,.35,fine,-.05,R?tufo:T,i); }
  var cen=fine.map(function(p){ return [Math.max(fine[0][0],Math.min(L/2-ar[2]-ar[1]/2,p[0])),0]; });
  for(i=0;i<na;i++) fetta(fine,.12,cen,.12,R?RM.col(0x8b8a63):P.sabbia,i);      // la pista: sabbia (12 cm sopra il piano, perché il terreno non la copra); in rovina terra ed erba
  /* i fianchi della cavea dove il piano alto è caduto */
  if(R) for(i=0;i<na;i++){ var j2=(i+1)%na; if((SEG[i]<2)===(SEG[j2]<2)) continue; var q0b=prof(.5)[j2], q1b=prof(1.3)[j2]; B.quad([q0b[0],SH1,q0b[1]],[q1b[0],.86,q1b[1]],[q1b[0],1.06,q1b[1]],[q0b[0],1.56,q0b[1]],tufo); }
  /* le scale fra i cunei */
  if(!tl) for(i=2;i<na-2;i+=4){ var lungo=Math.hypot(fine[(i+1)%na][0]-fine[i][0],fine[(i+1)%na][1]-fine[i][1]); if(lungo<.15) continue;
    [[.54,1.30,1.56,1.06,true],[1.65,2.65,.86,.35,false]].forEach(function(z){ if(z[4]&&SEG[i]<2) return; var A=prof(z[0]), C=prof(z[1]), w=Math.min(.45,.1/lungo);
      function pt(P1,t){ var j=(i+1)%na; return [P1[i][0]+(P1[j][0]-P1[i][0])*t,P1[i][1]+(P1[j][1]-P1[i][1])*t]; }
      var u=pt(A,.5-w/2), v=pt(A,.5+w/2), u2=pt(C,.5-w/2), v2=pt(C,.5+w/2); quadSu(B,[u[0],z[2]+.012,u[1]],[v[0],z[2]+.012,v[1]],[v2[0],z[3]+.012,v2[1]],[u2[0],z[3]+.012,u2[1]],R?M.clone().multiplyScalar(.7):TC); }); }
  /* gli avancorpi degli ingressi, in mezzo ai lati lunghi e sulla curva: un arco fra due coppie di colonne con la trabeazione e il timpano */
  var xm=-W/4;
  function ingresso(x,z,ry,cor){ B.dentro(x,0,z,ry,function(B){ K.muroForato(B,1.6,1.15,.36,[[0,.7,.95]],T,0);
      B.scatola(1.7,.05,.44,0,-.02,0,T);
      [-.68,-.46,.46,.68].forEach(function(u){ B.scatola(.13,.09,.13,u,0,.27,TC); liscio(B,function(){ B.cilindro(.05,.82,u,.09,.27,M,.043,tl?6:12); }); if(!tl) RM.capitelloCorinzio(B,u,.27,.05,.91,.11,0,M); else B.cilindro(.043,.11,u,.91,.27,M,.07,6); });
      B.scatola(1.64,.08,.2,0,1.02,.25,TC).scatola(1.72,.05,.62,0,1.15,.04,TC); if(cor) B.falde(.46,.3,1.66,0,1.2,.06,M,0,M); }); }
  if(!R){ ingresso(xm,W/2+.02,0,true); ingresso(xm,-W/2-.02,PI,true); ingresso(L/2+.02,0,PI/2,true); }
  else {
    B.dentro(xm,0,W/2+.02,0,function(B){ K.muroForato(B,1.6,1.15,.36,[[0,.7,.95]],T,0); [-.68,.46].forEach(function(u){ B.scatola(.13,.09,.13,u,0,.27,TC); liscio(B,function(){ B.cilindro(.05,.82,u,.09,.27,M,.043,tl?6:12); }); }); });
    ingresso(L/2+.02,0,PI/2,false);
    /* Sant'Agnese: un piccolo oratorio nell'ingresso ovest (Bernard: VII secolo); forma e misure sono uno schema */
    B.dentro(xm,0,-W/2-.12,PI,function(B){ var W2=.8, D=1.1; B.scatola(W2,.62,D,0,0,0,P.mattone); B.scatola(W2+.04,.05,D+.04,0,-.01,0,T);
      B.falde(D+.1,.22,W2+.12,0,.62,0,COPPI,PI/2,P.mattone); B.cilindro(.24,.46,0,0,-D/2,P.mattone,null,tl?8:14); B.cono(.28,.14,0,.46,-D/2,COPPI,tl?8:14);
      B.mostra={s:.025,c:RM.col(0xc4a47f),q:M}; B.infisso='porta'; B.vano(0,.01,D/2+.006,1,0,.22,.36); B.infisso='finestra'; B.vano(0,.42,D/2+.006,1,0,.1,.13); B.vano(W2/2+.006,.3,0,0,-1,.1,.18); B.vano(-W2/2-.006,.3,0,0,1,.1,.18); B.infisso=null; B.mostra=null;
      B.scatola(.018,.16,.018,0,.84,D/2,T).scatola(.09,.018,.018,0,.94,D/2,T); });
    for(k=3;k<nf;k+=14){ var w=off(k,.3); macerieBasse(B,w[0],w[1],.4,.35,.1+.1*G(k,103),-.02,k+7,tl?4:9,T); }
    tmBlocchi(B,2,1.6,1.6,.6,tl?5:14,M,19,.02); tmBlocchi(B,-6,-1.4,1.4,.7,tl?5:12,M,23,.02);
  }
  return B;
}

/* ================= SERAPEO DEL QUIRINALE ================= */
/* Golvin (ricerca 21, sez. 4): pianta di circa 70 x 86 m, dodici colonne in fronte, colonne di circa 21,2 m con la trabeazione di 4,7, circa 39 m dal suolo al colmo; la fronte guarda il colle (est),
   verso il Campo Marzio si vedono il retro e le scale coperte a volta, con finestre ad arco, che salgono circa 40 m. Posto: Lanciani, Forma Urbis tav. 16 (T. SOLIS), riportata sulla scena.
   Fonte debole (quasi tutto Palladio): quattordici campate sui fianchi, frontone, podio di 4 m e cella sono ipotesi. Sicuri, per Golvin, la larghezza, l'angolo posteriore e le scale.
   rov=1 (dal 663): restano l'angolo posteriore col pezzo di frontone (il «frontone di Nerone» visto fino al Cinquecento, ricordato nelle vedute di Du Pérac) e parti dei muri; il resto a terra. Quanto e quando: ipotesi.
   Riferimento locale: +z la fronte (est nella scena); suolo(lx,lz): quota del terreno rispetto al piano. */
var HW=3.5, HD=4.3, HP=.4, HC=2.12, HT=.47, HG=.93, RC=.105;
function colonnaG(B,x,z,h,intera){
  var tl=tel(), hb=.11, cap=intera?.25:0;
  B.scatola(RC*3,.045,RC*3,x,HP,z,M); liscio(B,function(){ B.cilindro(RC*1.32,hb-.045,x,HP+.045,z,M,RC*1.02,tl?6:12,true); B.cilindro(RC,h-hb-cap,x,HP+hb,z,M,RC*(intera?.85:.92),tl?6:14,!!intera); });
  if(intera){ if(!tl) B.finissimo(function(B){ RM.capitelloCorinzio(B,x,z,RC*.9,HP+h-cap,cap,0,M); }); B.cilindro(RC*.86,cap*.8,x,HP+h-cap,z,M,RC*1.4,tl?6:8,true); B.scatola(RC*3,cap*.2,RC*3,x,HP+h-cap*.2,z,M); }
}
function sxz(B,x0,x1,y,h,z0,z1,col){ B.scatola(x1-x0,h,z1-z0,(x0+x1)/2,y,(z0+z1)/2,col); }
function trabe(B,x0,x1,z0,z1){      // architrave, fregio e cornice su un rettangolo di travi
  var y=HP+HC, w=.27;
  [[x0,x1,z1-w,z1,0,1],[x0,x1,z0,z0+w,0,-1]].forEach(function(q){ sxz(B,q[0],q[1],y,.16,q[2],q[3],M); sxz(B,q[0]+.012,q[1]-.012,y+.16,.17,q[2]+.012,q[3]-.012,M); sxz(B,q[0]-.11,q[1]+.11,y+.33,.14,q[2]-(q[5]<0?.11:0),q[3]+(q[5]>0?.11:0),M); });
  [[x0,x0+w,-1],[x1-w,x1,1]].forEach(function(q){ sxz(B,q[0],q[1],y,.16,z0+w,z1-w,M); sxz(B,q[0]+.012,q[1]-.012,y+.16,.17,z0+w,z1-w,M); sxz(B,q[0]-(q[2]<0?.11:0),q[1]+(q[2]>0?.11:0),y+.33,.14,z0+w,z1-w,M); });
}
function serapeo(B,rov,suolo){
  var R=rov?1:0, tl=tel(), i, j, x, z;
  var XF=[], ZL=[]; for(i=0;i<12;i++) XF.push(-HW+.12+(2*HW-.24)*i/11); for(j=0;j<15;j++) ZL.push(-HD+.15+(HD-.75+HD-.15)*j/14);
  var zF=ZL[14], zB=ZL[0];
  /* il basamento scende fin dove il suolo è più basso, con la sua cornice */
  var basso=0; [[-HW,-HD],[HW,-HD],[-HW,HD],[HW,HD],[0,-HD],[-HW,0],[HW,0],[0,HD],[-HW,HF],[HW,HF]].forEach(function(p){ basso=Math.min(basso,suolo(p[0],p[1])); });
  if(basso<-.02){ zoccoloSuSuolo(B,suolo); muraglia(B,suolo,basso); }      // la cima sta 7 cm sotto la fascia di marmo, se no le due facce si contendono i pixel
  B.scatola(2*HW+.5,.07,HD+5.37,0,-.069,(5.12-HD-.25)/2,TC).scatola(.2,.07,HF-5.02,-HW-.15,-.069,(HF+5.22)/2,TC).scatola(.2,.07,HF-5.02,HW+.15,-.069,(HF+5.22)/2,TC).scatola(2*HW+.5,.07,.15,0,-.069,HF+.025,TC);      // sotto i due gradini solo l'orlo: intera, la lastra stava a filo del suolo
  B.scatola(2*HW+.2,.025,.24,0,-.006,5.14,TC).scatola(2*HW+.2,.057,HF-5.2,0,-.02,(HF+5.2)/2,TC);      // due gradini bassi verso il colle, che lì sta 30 cm più in alto del ripiano (prima la terra lo copriva)
  /* il podio e la scalinata sulla fronte */
  sxz(B,-HW,HW,0,HP-.03,-HD,HD-.55,T); sxz(B,-HW-.05,HW+.05,HP-.06,.06,-HD-.05,HD-.55,TC);
  B.gradinata(HW-.5,HP,HD-.55,HD,T);
  [-1,1].forEach(function(s){ B.scatola(.46,HP+.04,.62,s*(HW-.24),0,HD-.3,T).scatola(.52,.06,.68,s*(HW-.24),HP+.04,HD-.3,TC); if(!R) B.fine(function(B){ statuaVeste(B,s*(HW-.24),HP+.1,HD-.3,1.3,P.marmo,0,{}); }); });
  /* le colonne: due file in fronte, una sui fianchi e sul retro */
  var fronte=[], fianchi=[];
  if(!R){
    XF.forEach(function(x){ colonnaG(B,x,zF,HC,true); colonnaG(B,x,zF-.6,HC,true); colonnaG(B,x,zB,HC,true); });
    for(j=1;j<14;j++){ if(Math.abs(ZL[j]-(zF-.6))<.2) continue; colonnaG(B,XF[0],ZL[j],HC,true); colonnaG(B,XF[11],ZL[j],HC,true); }      // non dove c'e' gia' la seconda fila della fronte (erano due colonne a 5 cm)
    trabe(B,-HW,HW,-HD,zF+.135);
    sxz(B,-HW+.27,HW-.27,HP+HC+.34,.1,-HD+.27,zF-.14,M);
    B.falde(zF+.135+HD+.22,HG,2*HW+.22,0,HP+HC+HT,(zF+.135-HD)/2,COPPI,PI/2,M,.1);
    [-1,1].forEach(function(s){ var zz=s>0?zF+.25:-HD-.11; [-HW-.05,HW+.05,0].forEach(function(x,k){ var y=HP+HC+HT+(k===2?HG:.0)+.02; B.scatola(.22,.1,.22,x,y,zz,M); B.fine(function(B){ statuaVeste(B,x,y+.1,zz,k===2?1.5:1.1,P.statua,0,{}); }); }); });
    cella(B,false);
  } else {
    /* l'angolo posteriore che resta (scelta: quello a sinistra di chi guarda dalla città), col pezzo di frontone */
    for(i=0;i<5;i++) colonnaG(B,XF[11-i],zB,HC,true);
    for(j=1;j<5;j++) colonnaG(B,XF[11],ZL[j],HC,true);
    var y=HP+HC, w=.27;
    [[XF[7]-.16,HW,-HD,-HD+w,1],[HW-w,HW,-HD+w,ZL[4]+.14,0]].forEach(function(q){ sxz(B,q[0],q[1],y,.16,q[2],q[3],M); sxz(B,q[0]+.012,q[1]-.012,y+.16,.17,q[2]+.012,q[3]-.012,M); sxz(B,q[0]-.06,q[1]+.11,y+.33,.14,q[2]-.11,q[3],M); });
    /* il frontone rotto: il mezzo caduto, resta il triangolo dall'angolo fino a metà campata */
    var xa=HW+.11, xb=XF[8]-.1, yg=y+HT, hgb=HG*(xa-xb)/(HW+.11), zg=-HD-.05;
    [[zg,1],[zg+.2,-1]].forEach(function(f){ var p0=[xa,yg,f[0]], p1=[xb,yg,f[0]], p2=[xb,yg+hgb,f[0]]; if(f[1]>0) B.tri(p0,p1,p2,M); else B.tri(p0,p2,p1,M); });
    quadSu(B,[xa,yg,zg],[xb,yg+hgb,zg],[xb,yg+hgb,zg+.2],[xa,yg,zg+.2],M); B.quad([xb,yg,zg],[xb,yg,zg+.2],[xb,yg+hgb,zg+.2],[xb,yg+hgb,zg],M);
    /* sulla fronte e sull'altro fianco: poche colonne spezzate, a quote diverse, e i muri della cella */
    XF.forEach(function(x,k){ var g=G(k,111); if(g>.62) colonnaG(B,x,zF,HC*(.22+.55*(g-.62)*2.2),false); else if(g>.4) B.scatola(RC*3,.045,RC*3,x,HP,zF,M); });
    for(j=2;j<14;j++){ var g2=G(j,113); if(g2>.55) colonnaG(B,XF[0],ZL[j],HC*(.15+1.4*(g2-.55)),false); }
    cella(B,true);
    /* i rocchi e i blocchi caduti, a terra e sul podio */
    [[-1.6,3.1,.5],[1.1,2.6,2.2],[-2.3,-1.4,1.0],[2.2,1.0,.2],[.4,-3.0,2.8]].forEach(function(q){ liscio(B,function(){ B.geo(new THREE.CylinderGeometry(RC*.95,RC,.55,tl?6:14).rotateZ(PI/2).rotateY(q[2]).translate(q[0],HP+RC-.008,q[1]),M); }); });
    macerieBasse(B,-1.4,1.2,1.5,1.1,.4,HP+.025,121,tl?8:20,M); macerieBasse(B,1.2,3.2,1.0,.7,.25,HP+.025,123,tl?6:14,M); macerieBasse(B,-2.6,-3.4,.7,.7,.25,HP+.025,125,tl?5:10,T);
    tmBlocchi(B,.9,-1.6,1.3,1.1,tl?6:14,M,31,HP);
  }
  /* le scale verso il Campo Marzio: un corpo largo 64 m sotto il retro, con le rampe coperte a volta che scendono e finestre ad arco (Golvin); quanto lunghe lo dice il pendio del modello */
  scaleOvest(B,suolo,R);
}
/* il basamento sotto il piano, coi fianchi che si fermano 5 cm sotto il suolo di ogni tratto (26 dicembre 2026: era un parallelepipedo fino al punto piu' basso, e a monte finiva 40 m sotto terra) */
/* 27 dicembre 2026: davanti alla scala, che guarda il colle, il pendio era un fosso di 13 m e la scala finiva nel vuoto. Ora il ripiano artificiale arriva fino al colle (Golvin: fronte verso il colle, piano artificiale sul pendio); quanto sporga è schema: 21 m, dove il colle è alla stessa quota */
var HF=6.45;
function zoccoloSuSuolo(B,suolo){
  var X=HW+.15, Z=HD+.15, T0=-.07, C=[[-X,-Z],[X,-Z],[X,HF],[-X,HF]], i, k;
  for(k=0;k<4;k++){ var a=C[k], b=C[(k+1)%4], n=Math.ceil(Math.hypot(b[0]-a[0],b[1]-a[1])/.5);
    for(i=0;i<n;i++){ var x0=a[0]+(b[0]-a[0])*i/n, z0=a[1]+(b[1]-a[1])*i/n, x1=a[0]+(b[0]-a[0])*(i+1)/n, z1=a[1]+(b[1]-a[1])*(i+1)/n;
      var y0=Math.min(T0-.02,suolo(x0,z0)-.05), y1=Math.min(T0-.02,suolo(x1,z1)-.05);
      B.quad([x0,T0,z0],[x1,T0,z1],[x1,y1,z1],[x0,y0,z0],P.mattone); } }
  B.quad([-X,-.035,-Z],[-X,-.035,5.62],[X,-.035,5.62],[X,-.035,-Z],P.mattone);      // la cima, chiusa dentro lo spessore della fascia di marmo (prima stava a filo del suolo)
}
/* il muraglione che regge il tempio sul pendio: contrafforti, due cornici e arcate cieche (schema: dalle fonti solo che il piano è artificiale e le scale coperte a volta) */
function muraglia(B,suolo,basso){
  var tl=tel(), lati=[[0,-HD-.15,1,0,2*HW+.3,0,-1],[-HW-.15,(HF-HD-.15)/2,0,1,HF+HD+.15,-1,0],[HW+.15,(HF-HD-.15)/2,0,1,HF+HD+.15,1,0],[0,HF,1,0,2*HW+.3,0,1]];
  lati.forEach(function(q){ var n=Math.round(q[4]/1.0), i, ry=Math.atan2(q[5],q[6]);
    for(i=0;i<=n;i++){ var t=-q[4]/2+q[4]*i/n, x=q[0]+q[2]*t+q[5]*.06, z=q[1]+q[3]*t+q[6]*.06, g=suolo(x,z); if(g>-.3) continue;
      B.scatola(.2,-g-.0345-(B.nc=((B.nc|0)+1)%3)*.0045,.14,x,g-.02,z,P.mattone,ry).scatola(.24,.06,.18,x,-.13-(B.nc|0)*.0045,z,TC,ry); }
    for(i=0;i<n;i++){ var t2=-q[4]/2+q[4]*(i+.5)/n, x2=q[0]+q[2]*t2+q[5]*.007, z2=q[1]+q[3]*t2+q[6]*.007, g2=suolo(x2,z2), h;
      for(h=-1.35;h>g2+.15;h-=1.35){ B.infisso=h<g2+1.6?'no':'finestra'; B.mostra={s:.04,c:T,q:T}; B.vano(x2,h+.14,z2,q[6],-q[5],.34,.72,true); B.infisso=null; B.mostra=null; }
    }
    var lx=q[2]?q[4]:.14, lz=q[3]?q[4]:.14; [-.65,-2.0,-3.35].forEach(function(y){ if(y<=basso+.2) return; var m=Math.ceil(q[4]/.5), k, da=-1;      // la cornice solo dove il suolo sta sotto (a monte finiva dentro il colle)
      for(k=0;k<=m;k++){ var tm=-q[4]/2+q[4]*(k+.5)/m, fuori=k<m&&suolo(q[0]+q[2]*tm+q[5]*.06,q[1]+q[3]*tm+q[6]*.06)<y+.02; if(fuori){ if(da<0) da=k; continue; } if(da<0) continue;
        var L=q[4]*(k-da)/m, tc=-q[4]/2+q[4]*(da+k)/2/m; da=-1; B.scatola(q[2]?L:.16,.08,q[3]?L:.16,q[0]+q[2]*tc+q[5]*.02,y,q[1]+q[3]*tc+q[6]*.02,T); } }); });
}
function cella(B,rotta){
  var tl=tel(), x0=-2.25, x1=2.25, z0=-3.55, z1=2.15, th=.2, y=HP, hm=HC-.02, muro=rotta?PEP:M;      // in rovina il rivestimento di marmo è tolto e resta il peperino (schema)
  if(!rotta){
    sxz(B,x0,x1,y,hm,z0,z0+th,muro); sxz(B,x0,x0+th,y,hm,z0+th,z1-th,muro); sxz(B,x1-th,x1,y,hm,z0+th,z1-th,muro); sxz(B,x0,x1,y,hm,z1-th,z1,muro);
    B.mostra={s:.09,c:M,q:M}; B.infisso='porta'; B.vano(0,y+.001,z1+.006,1,0,1.0,1.65,true); B.infisso=null; B.mostra=null;
    B.scatola(x1-x0+.1,.09,z1-z0+.1,0,y+.005,(z0+z1)/2,TC);
    for(var k=0;k<5;k++){ var z=z0+.5+(z1-z0-1)*k/4; [-1,1].forEach(function(s){ B.scatola(.05,hm-.1,.18,s*(x1+.02),y+.09,z,M); }); }
  } else {
    tmMuroRotto(B,x0,z0+.1,x1,z0+.1,1.5,th,muro,y,7,.4); tmMuroRotto(B,x0+.1,z0,x0+.1,z1,1.1,th,muro,y,9,.3); tmMuroRotto(B,x1-.1,z0,x1-.1,z1,1.7,th,muro,y,13,.45);
    tmMuroRotto(B,x0,z1-.1,-.55,z1-.1,.9,th,muro,y,15,.35); tmMuroRotto(B,.55,z1-.1,x1,z1-.1,.75,th,muro,y,17,.35);
  }
}
/* le scale: due corpi inclinati dietro il retro (ai lati), con un pianerottolo alla base del podio; finestre ad arco sui fianchi e sul fronte verso la città */
function scaleOvest(B,suolo,R){
  var tl=tel(), zi=-HD-.15, L=4.6, w=1.9, muro=R?P.mattone:P.mattone, tetto=R?TUFO:M;
  /* la terrazza dietro il tempio, alla quota del piano */
  var b0=Math.min(0,suolo(-3.2,zi-.6),suolo(3.2,zi-.6),suolo(0,zi-.6))-.02;
  sxz(B,-3.2,3.2,b0,-b0-.05,zi-1.1,zi,muro); sxz(B,-3.28,3.28,-.06,.075,zi-1.18,zi,TC);
  var zt=zi-1.1;
  /* la faccia della terrazza fra le due rampe: tre ordini di arcate con la loro cornice */
  [-.85,-1.9,-2.95,-4.0].forEach(function(y){ if(y<b0+.05) return; B.scatola(2.5,.07,.12,0,y+.8,zt-.01,T); [-.8,0,.8].forEach(function(x){ B.infisso=y<b0+1.2?'no':'finestra'; B.mostra={s:.05,c:T,q:T}; B.vano(x,y,zt-.006,-1,0,.44,.7,true); B.infisso=null; B.mostra=null; }); });
  [-1,1].forEach(function(s){
    var xc=s*(3.2-w/2), xa=xc-w/2, xb=xc+w/2, N=tl?5:9, i;
    for(i=0;i<N;i++){
      var za=zt-L*i/N, zb=zt-L*(i+1)/N, ya=-.02+0, gb=Math.min(suolo(xa,zb),suolo(xb,zb),suolo(xc,zb),suolo(xc,za)), top=Math.max(gb+.16,.0+(gb-0)*((i+1)/N)*1.0);
      var t0=i/N, t1=(i+1)/N, y0=(1-t0)*0+t0*(gb+.1), y1=(1-t1)*0+t1*(gb+.1);
      if(R&&G(i+(s>0?31:7),117)<.14&&i>1){ tmMuroRotto(B,xa+.08,za,xa+.08,zb,Math.max(.2,y1-gb+.1),.16,muro,gb-.02,i+3,.4); tmMuroRotto(B,xb-.08,za,xb-.08,zb,Math.max(.2,y1-gb+.1),.16,muro,gb-.02,i+9,.4); continue; }
      var bas=gb-.03;
      /* il blocco sotto la rampa: fianchi, fronte e piano inclinato con i gradini */
      B.quad([xa,bas,za],[xa,bas,zb],[xa,y1,zb],[xa,y0,za],muro).quad([xb,bas,zb],[xb,bas,za],[xb,y0,za],[xb,y1,zb],muro);
      var ng=tl?3:6, g; for(g=0;g<ng;g++){ var z0g=za+(zb-za)*g/ng, z1g=za+(zb-za)*(g+1)/ng, y0g=y0+(y1-y0)*g/ng, y1g=y0+(y1-y0)*(g+1)/ng;
        quadSu(B,[xa,y1g,z0g],[xb,y1g,z0g],[xb,y1g,z1g],[xa,y1g,z1g],tetto); B.quad([xb,y1g,z0g],[xa,y1g,z0g],[xa,y0g,z0g],[xb,y0g,z0g],tetto); }
      if(i===N-1) B.quad([xa,bas,zb],[xb,bas,zb],[xb,y1,zb],[xa,y1,zb],muro);
      /* finestre ad arco sui fianchi di fuori */
      if(!(R&&G(i,119)<.2)){ var yv, zm=(za+zb)/2, passo=Math.abs(za-zb)*.55; for(yv=Math.min(y1,y0)-.75;yv>gb+.08;yv-=1.05){ [-1,1].forEach(function(f){ var xf=f>0?xb+.006:xa-.006; B.infisso=yv<gb+1.2?'no':'finestra'; B.mostra={s:.04,c:T,q:T}; B.vano(xf,yv,zm,0,-f,passo,.55,true); B.infisso=null; B.mostra=null; }); } }
      /* il filo inclinato della volta: un cordolo di travertino sui due fianchi */
      [-1,1].forEach(function(f){ var xf=f>0?xb:xa, xo=xf+f*.07; B.quad([xo,y0-.1,za],[xo,y1-.1,zb],[xo,y1+.03,zb],[xo,y0+.03,za],TC); if(f>0) B.quad([xo,y0-.1,za],[xf,y0-.1,za],[xf,y1-.1,zb],[xo,y1-.1,zb],TC); else B.quad([xf,y0-.1,za],[xo,y0-.1,za],[xo,y1-.1,zb],[xf,y1-.1,zb],TC); quadSu(B,[xf,y0+.03,za],[xf,y1+.03,zb],[xo,y1+.03,zb],[xo,y0+.03,za],TC); });
    }
    /* la volta di copertura non si disegna sopra le rampe: nel modello si vedono i gradini (schema) */
  });
}

return {pompeo:pompeo, stadio:stadio, serapeo:serapeo, PR:PR};
};
})();
