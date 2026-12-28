/* I pezzi rotti comuni a tutte le rovine (26 dicembre 2026, notte). I giudici: «scatole posate», «cubi impilati», «griglia di pilastrini».
   Un muro romano di mattoni non si rompe a scatola: la cortina si stacca a chiazze, dall'orlo a dente, e dietro resta il calcestruzzo a strati, più chiaro e ruvido; gli spigoli si mangiano per primi.
   Guardati: Laessoe, Terme di Caracalla (1845 circa); Piranesi, Caracalla e basilica di Massenzio (src/prove/fonti-utente/ricerca-18-3-rovine); fotografia dei Mercati di Traiano (Wikimedia Commons, Nicholas Hartmann).
   COME si rompe ogni pezzo è schema nostro: quanto ne resta lo decide chi chiama (schede e fascicoli).
   Misure in unità di scena (1 = 10 m). I numeri a caso sono di questo file (nessun filo della città si sposta). */
(function(){
'use strict';
var RM=window.RM; if(!RM||RM.guasto) return;
function h2(a,b){ var n=Math.sin(a*127.1+b*311.7)*43758.5453; return n-Math.floor(n); }
function liscio(t){ return t*t*(3-2*t); }
function onda(x,y,s){ var i=Math.floor(x), j=Math.floor(y), u=liscio(x-i), v=liscio(y-j), q=s*17.3; return (h2(i+q,j)*(1-u)+h2(i+1+q,j)*u)*(1-v)+(h2(i+q,j+1)*(1-u)+h2(i+1+q,j+1)*u)*v; }
var NUCLEO=[RM.col(0xa89a84),RM.col(0x9c8d77),RM.col(0xb3a58f),RM.col(0x968a78)], TIPO_N=.4835;      // .4835: il calcestruzzo a vista (js/costruttore.js, ramo suo)
function tel(){ return !!(RM.piccolo||RM.telDef); }
/* il corpo di un muro rotto. P0, P1: i capi dell'asse; th: spessore; y0: piede; alt(u): altezza della cima lungo il muro (u da 0 a L);
   o: seme, col (cortina), perdita (0-1: quanta cortina manca), sotto(u) (per il muro sopra un arco: da dove comincia), chiusi [true,true] (le testate), pietra (true: conci, senza nucleo: solo spigoli consumati), passo (larghezza delle colonne) */
function corpo0(B,P0,P1,th,y0,alt,o,T){ var stretto=o.stretto||0;
  var dx=P1[0]-P0[0], dz=P1[1]-P0[1], L=Math.hypot(dx,dz); if(L<.015) return; var ux=dx/L, uz=dz/L, s=o.seme||1;
  var passo=o.passo||(T?.07:.034), n=Math.max(2,Math.round(L/passo)), m=Math.max(2,Math.round(th/(T?.09:.042))), i, j, k, W=n+1, ph=o.pietra?(T?.12:.06):T?.11:.044;
  if(m>4) m=4; if(n>120) n=120, W=n+1;
  if(o.U){ n=o.U.length-1; W=n+1; }
  var U=[0], tot=0, w=[]; for(i=0;i<n;i++){ w.push(.55+.9*h2(i,s)); tot+=w[i]; } for(i=0;i<n;i++) U.push(U[i]+w[i]/tot*L); U[n]=L; if(o.U) U=o.U;
  var V=[]; for(k=0;k<=m;k++) V.push(k/m+(k&&k<m?(h2(k,s+5)-.5)*.3/m:0));
  var sotto=o.sotto||function(){ return 0; }, pietra=!!o.pietra, perd=o.perdita==null?.34:o.perdita, col=o.col, chiusi=o.chiusi||[true,true];
  /* le cime, una per nodo: la quota chiesta, mossa a salti di filari, più bassa agli spigoli */
  function cimaN(a,b){ var u=U[a], v=V[b], h=alt(u), am=Math.min(1,.3+L*1.6), q=((onda(u*7+3,v*2.4,s)-.5)*.085*am+(onda(u*21+1,v*4,s+9)-.5)*.03*am)*(o.liscio?.2:1), cen=1-Math.abs(v*2-1); h+=q*Math.min(1,h/.16)+.012*cen-.008;
    if(L>.45&&!o.U&&!o.liscio){ h+=((onda(u*2.3+7,.5,s+12)-.5)*.34+(onda(u*5.3+2,.5,s+13)-.5)*.16)*Math.min(1,h/.45); var mo=onda(u*3.1+4,.5,s+14); if(mo>.62) h-=(mo-.62)*1.3*Math.min(h,.55); }      // un muro lungo: tratti alti, tratti bassi e qualche morso
    var gr=.0348, hg=Math.floor(h/gr)*gr; h=hg+(h-hg)*(o.liscio?.8:L<.3?.12:.35);      // si rompe lungo i filari: ripiani, non punte
    if((a===0&&chiusi[0])||(a===n&&chiusi[1])) h-=.018*h2(a+b*7,s+8); return Math.max(sotto(u)+.004,h); }
  var C=[]; for(i=0;i<=n;i++){ C.push([]); for(k=0;k<=m;k++) C[i].push(cimaN(i,k)); }
  var mg=Math.min(1,Math.min(th,L)/.19);      // un pilastro stretto si mangia meno di un muro
  /* quanto rientra la superficie rotta, a una quota: di più in cima e agli spigoli */
  function rientro(p,y,ci,sp){ if(pietra) return .0006+.0018*onda(p*22,y*17,s+1)+(sp?.0035+.012*Math.pow(onda(p*31+7,y*21,s+3),3):0);
    var g=.0065+.009*onda(p*26,y*24,s+1)+.010*Math.pow(onda(p*7+2,y*6,s+4),2), su=Math.max(0,1-(ci-y)/.06); return (g+.007*su*su+(sp?.004+.013*onda(p*13+5,y*13,s+6):0))*mg; }
  function P(u,v,y){ var t=(v-.5)*th; return [P0[0]+ux*u-uz*t, y0+y, P0[1]+uz*u+ux*t]; }
  /* una faccia verticale: N nodi (a,b sulla griglia della pianta), con il verso in dentro */
  function faccia(nodi,gira,cap){ var N=nodi.length-1, giu=[], su=[], pos=[], p=0, S=[0], Y, q, a, R;
    for(q=0;q<N;q++){ var A=nodi[q], D=nodi[q+1]; p+=Math.hypot((D.u-A.u),(D.v-A.v)*th); S.push(p); }
    var alta=0, bassa=1e9; nodi.forEach(function(d){ alta=Math.max(alta,d.c); bassa=Math.min(bassa,d.b); });
    Y=[bassa]; var y=bassa, r=0; while(y<alta-1e-6){ y+=pietra?ph:ph*(.7+.6*h2(r,s+11)); if(!pietra) y=bassa+Math.round((y-bassa)/.0116)*.0116; r++; Y.push(Math.min(y,alta)); if(r>90) break; } R=Y.length-1;
    function manca(q,j){ if(q<0||q>=N) return true; if(pietra) return false; var A=nodi[q], D=nodi[q+1], c=Math.min(A.c,D.c), ym=(Y[j]+Y[j+1])/2; if(Y[j+1]>c-.0005) return true; if(Y[j]<Math.max(A.b,D.b)-.0005) return Y[j+1]<Math.max(A.b,D.b)+.001;
      var pm=(S[q]+S[q+1])/2+cap*3.7, v=.62*onda(pm*5.2+1,ym*6.1+cap,s+20)+.38*onda(pm*17+4,ym*21,s+21), d=Math.min(S[q]+S[q+1],2*S[N]-S[q]-S[q+1])/2, bo=Math.max(A.b,D.b), t=(o.sotto&&ym-bo<.06?-.35:0)+perd+(o.liscio?.1:.30)*Math.max(0,1-(c-ym)/.13)+.13*Math.max(0,1-ym/.05)*(sotto(0)?0:1)+(d<.03?.12:0); return v<t; }
    var M=[]; for(q=-1;q<=N;q++){ M[q+1]=[]; for(j=0;j<=R;j++) M[q+1][j]=j<R?manca(q,j):true; }
    /* 28 dicembre 2026 (i giudici: «toppe rettangolari ritagliate»): sull'orlo delle toppe i nodi si spostano nel piano del muro, così la cortina finisce storta */
    var IY={}; Y.forEach(function(v,j){ IY[v.toFixed(6)]=j; });
    function misto(q,j){ if(T||pietra||q<=0||q>=N||j<=0||j>=R) return false; var a=M[q][j-1], b=M[q][j], c=M[q+1][j-1], d=M[q+1][j]; return !(a===b&&b===c&&c===d); }
    function vicino(q,j){ return misto(q,j)||misto(q,j-1)||misto(q,j+1); }
    function mosso(q,y){ var j=IY[y.toFixed(6)], d=nodi[q]; if(j===undefined||d.sp||y>=d.c-.004||y<=d.b+.004||!misto(q,j)) return null; var w=(h2(q*7+j*13+cap*5,s+81)-.5)*.86, o=nodi[w>0?q+1:q-1], e=Math.abs(w), g=(h2(q*11+j*5+cap*3,s+82)-.5)*.8; return [(o.u-d.u)*e,(o.v-d.v)*e,Math.max(d.b,Math.min(d.c-.002,y+g*(g>0?Y[j+1]-Y[j]:Y[j]-Y[j-1])))]; }
    function nodo(q,y,liv){ var mo=mosso(q,y), d=nodi[q], yy=mo?mo[2]:Math.max(d.b,Math.min(d.c,y)), e=(liv?rientro(d.sp?(d.a?9.7:3.1)+(d.k?4.3:0):S[q]+cap*5.1,yy,d.c,d.sp):0)+stretto; return P(d.u+(mo?mo[0]:0)+d.nu*e,d.v+(mo?mo[1]:0)+d.nv*e/th,yy); }
    function quad(a,b,c,d,cl){ var va=Math.hypot(a[0]-d[0],a[1]-d[1],a[2]-d[2])>1e-5, vb=Math.hypot(b[0]-c[0],b[1]-c[1],b[2]-c[2])>1e-5; if(!va&&!vb) return; if(gira){ var t=a; a=b; b=t; t=d; d=c; c=t; t=va; va=vb; vb=t; }
      if(va&&vb) B.quad(a,b,c,d,cl); else if(va) B.tri(a,b,d,cl); else B.tri(a,b,c,cl); }
    var l0=B.lt, tono, qn=function(q,j){ return NUCLEO[Math.floor(h2(q*3+cap*7+j*13,s+31)*4)]; };
    for(q=0;q<N;q++){ var A0=nodi[q], D0=nodi[q+1], pieno=0;
      for(j=0;j<R;j++){ var ya=Y[j], yb=Y[j+1]; if(yb<=Math.min(A0.b,D0.b)+1e-6||ya>=Math.max(A0.c,D0.c)-1e-6) continue;
        if(M[q+1][j]&&!pietra||pietra){      // la superficie rotta (o, di pietra, quella consumata)
          if(pietra){ quad(nodo(q,ya,1),nodo(q+1,ya,1),nodo(q+1,yb,1),nodo(q,yb,1),col); continue; }
          B.lt=TIPO_N; quad(nodo(q,ya,1),nodo(q+1,ya,1),nodo(q+1,yb,1),nodo(q,yb,1),qn(q,j)); B.lt=l0; continue; }
        /* la cortina: un pezzo solo per tutta la fila di celle piene */
        var je=j; while(je+1<R&&!M[q+1][je+1]&&!vicino(q,je+1)&&!vicino(q+1,je+1)) je++; var y1=Y[je+1], j2;
        quad(nodo(q,ya,0),nodo(q+1,ya,0),nodo(q+1,y1,0),nodo(q,y1,0),col);
        if(!T){ B.lt=TIPO_N; if(je+1>=R||M[q+1][je+1]) quad(nodo(q,y1,0),nodo(q+1,y1,0),nodo(q+1,y1,1),nodo(q,y1,1),NUCLEO[2]); if(ya>Math.max(A0.b,D0.b)+.002&&(!j||M[q+1][j-1])) quad(nodo(q,ya,1),nodo(q+1,ya,1),nodo(q+1,ya,0),nodo(q,ya,0),NUCLEO[3]); B.lt=l0;
          for(j2=j;j2<=je;j2++){ if(M[q][j2]&&(q>0||!nodi.giro)) quad(nodo(q,Y[j2],1),nodo(q,Y[j2],0),nodo(q,Y[j2+1],0),nodo(q,Y[j2+1],1),col); if(M[q+2][j2]&&(q<N-1||!nodi.giro)) quad(nodo(q+1,Y[j2],0),nodo(q+1,Y[j2],1),nodo(q+1,Y[j2+1],1),nodo(q+1,Y[j2+1],0),col); } }
        j=je; } }
    nodi.forEach(function(d,q){ d.P=nodo(q,d.c,1); }); }
  function nd(a,b,nu,nv,sp){ return {u:U[a],v:V[b],c:C[a][b],b:sotto(U[a]),nu:nu,nv:nv,sp:sp,a:a,k:b}; }
  var F=[], D=[], G=[], H=[], r7=.7071;
  for(i=0;i<=n;i++){ var sp=(i===0&&chiusi[0])?1:(i===n&&chiusi[1])?-1:0; F.push(nd(i,0,sp*r7,sp?r7:1,!!sp)); D.push(nd(i,m,sp*r7,sp?-r7:-1,!!sp)); }
  faccia(F,true,0); faccia(D,false,1);
  if(chiusi[0]){ for(k=0;k<=m;k++){ var e0=k===0?r7:k===m?-r7:0; G.push(nd(0,k,e0?r7:1,e0,!!e0)); } faccia(G,false,2); }
  if(chiusi[1]){ for(k=0;k<=m;k++){ var e1=k===0?r7:k===m?-r7:0; H.push(nd(n,k,e1?-r7:-1,e1,!!e1)); } faccia(H,true,3); }
  /* la cima: una griglia che si attacca agli orli, col nucleo in vista (di pietra: il piano dei conci) */
  var Z=[]; for(i=0;i<=n;i++){ Z.push([]); for(k=0;k<=m;k++) Z[i].push(k===0?F[i].P:k===m?D[i].P:(i===0&&chiusi[0])?G[k].P:(i===n&&chiusi[1])?H[k].P:P(U[i],V[k],C[i][k])); }
  var lz=B.lt; if(!pietra) B.lt=TIPO_N; for(i=0;i<n;i++) for(k=0;k<m;k++) B.quad(Z[i][k],Z[i][k+1],Z[i+1][k+1],Z[i+1][k],pietra?col:NUCLEO[Math.floor(h2(i*5+k,s+41)*4)]); B.lt=lz; }
/* un muro o un pilastro di conci: non si sbriciola, perde i blocchi interi dall'alto. Una griglia di blocchi con le cime a filari di 60 cm, gli spigoli in vista smussati dal tempo, i lati solo dove si vedono */
function conci(B,P0,P1,th,y0,alt,o,T){ var dx=P1[0]-P0[0], dz=P1[1]-P0[1], L=Math.hypot(dx,dz); if(L<.015) return; var ux=dx/L, uz=dz/L, s=o.seme||1, hc=.06, lb=o.blocco||.09, n=Math.max(L>.1?2:1,Math.round(L/lb)), m=th>.105?2:1, i, k, U=[0], V, H=[], e=T?0:.0075, tot=0, w=[];
  if(n>150) n=150; for(i=0;i<n;i++){ w.push(.7+.6*h2(i,s)); tot+=w[i]; } for(i=0;i<n;i++) U.push(U[i]+w[i]/tot*L); U[n]=L; V=m===2?[0,.42+.16*h2(s,4),1]:[0,1];
  for(i=0;i<n;i++){ H.push([]); for(k=0;k<m;k++){ var h=alt((U[i]+U[i+1])/2); if(L>.45){ h+=(onda(U[i]*2.6+5,.5,s+12)-.5)*.2*Math.min(1,h/.3)+(onda(U[i]*6.5+3,k*.4,s+15)-.5)*.13; if(h2(i*3+k,s+2)<.07) h-=hc*(1+Math.floor(2*h2(i,s+3))); } else h+=(h2(i*3+k,s+2)-.5)*.075;      // 27 dicembre 2026: un muro lungo non finisce a merli: i filari cadono a tratti di più blocchi, qualche concio manca da solo
      H[i].push(Math.max(hc*.55,Math.round(h/hc)*hc-.006*h2(i+k*9,s+6))); } }
  if(L>.45) for(k=0;k<m;k++) for(var gi=0;gi<2;gi++) for(i=1;i<n-1;i++){ var hs=H[i-1][k], hd=H[i+1][k]; if(H[i][k]>Math.max(hs,hd)+hc*.5&&h2(i,s+31)<.86) H[i][k]=Math.max(hs,hd); else if(H[i][k]<Math.min(hs,hd)-hc*.5&&h2(i,s+32)<.6) H[i][k]=Math.min(hs,hd); }      // un concio solo, ritto fra due vuoti, è un merlo: cade quasi sempre
  function P(u,v,y){ var t=(v-.5)*th; return [P0[0]+ux*u-uz*t, y0+y, P0[1]+uz*u+ux*t]; }
  function q4(a,b,c,d,nu,nv,ny){ var X=ux*nu-uz*nv, Z=uz*nu+ux*nv, e1=[b[0]-a[0],b[1]-a[1],b[2]-a[2]], e2=[c[0]-a[0],c[1]-a[1],c[2]-a[2]], N=(e1[1]*e2[2]-e1[2]*e2[1])*X+(e1[2]*e2[0]-e1[0]*e2[2])*ny+(e1[0]*e2[1]-e1[1]*e2[0])*Z; if(N>=0) B.quad(a,b,c,d,o.col); else B.quad(d,c,b,a,o.col); }
  function alto(a,b){ return a<0||a>=n||b<0||b>=m?-1:H[a][b]; }
  for(i=0;i<n;i++) for(k=0;k<m;k++){ var h1=H[i][k], ua=U[i], ub=U[i+1], va=V[k], vb=V[k+1], ev=e/th, S=[alto(i-1,k),alto(i+1,k),alto(i,k-1),alto(i,k+1)], ex=S.map(function(z){ return z<h1-.012; }), Ua=ua+(ex[0]?e*(.6+.9*h2(i,s+21)):0), Ub=ub-(ex[1]?e*(.6+.9*h2(i,s+22)):0), Va=va+(ex[2]?ev*(.6+.9*h2(i,s+23)):0), Vb=vb-(ex[3]?ev*(.6+.9*h2(i,s+24)):0), hh=e&&(ex[0]||ex[1]||ex[2]||ex[3])?h1-e*(.7+.7*h2(i+k,s+25)):h1;
    if(!ex[0]&&S[0]<h1-1e-5) q4(P(Ua,Va,S[0]),P(Ua,Vb,S[0]),P(Ua,Vb,h1),P(Ua,Va,h1),-1,0,0);
    if(ex[0]){ q4(P(ua,va,Math.max(0,S[0])),P(ua,vb,Math.max(0,S[0])),P(ua,vb,hh),P(ua,va,hh),-1,0,0); if(e) q4(P(ua,va,hh),P(ua,vb,hh),P(Ua,Vb,h1),P(Ua,Va,h1),-1,0,.6); }
    if(!ex[1]&&S[1]<h1-1e-5) q4(P(Ub,Va,S[1]),P(Ub,Vb,S[1]),P(Ub,Vb,h1),P(Ub,Va,h1),1,0,0);
    if(ex[1]){ q4(P(ub,va,Math.max(0,S[1])),P(ub,vb,Math.max(0,S[1])),P(ub,vb,hh),P(ub,va,hh),1,0,0); if(e) q4(P(ub,va,hh),P(ub,vb,hh),P(Ub,Vb,h1),P(Ub,Va,h1),1,0,.6); }
    if(!ex[2]&&S[2]<h1-1e-5) q4(P(Ua,Va,S[2]),P(Ub,Va,S[2]),P(Ub,Va,h1),P(Ua,Va,h1),0,-1,0);
    if(ex[2]){ q4(P(ua,va,Math.max(0,S[2])),P(ub,va,Math.max(0,S[2])),P(ub,va,hh),P(ua,va,hh),0,-1,0); if(e) q4(P(ua,va,hh),P(ub,va,hh),P(Ub,Va,h1),P(Ua,Va,h1),0,-1,.6); }
    if(!ex[3]&&S[3]<h1-1e-5) q4(P(Ua,Vb,S[3]),P(Ub,Vb,S[3]),P(Ub,Vb,h1),P(Ua,Vb,h1),0,1,0);
    if(ex[3]){ q4(P(ua,vb,Math.max(0,S[3])),P(ub,vb,Math.max(0,S[3])),P(ub,vb,hh),P(ua,vb,hh),0,1,0); if(e) q4(P(ua,vb,hh),P(ub,vb,hh),P(Ub,Vb,h1),P(Ua,Vb,h1),0,1,.6); }
    q4(P(Ua,Va,h1),P(Ub,Va,h1),P(Ub,Vb,h1),P(Ua,Vb,h1),0,0,1); } }
/* un muro di blocchi di tufo (27 dicembre 2026; i giudici: «rotto a scalini regolari, senza spessore»): filari di 60 cm (la quota dei giunti disegnati), blocchi di lunghezza diversa coi giunti sfalsati, ogni blocco posato su quello di sotto;
   in cima tratti di altezza e lunghezza diverse, qualche concio scostato o rimasto in un solo paramento (così si vede lo spessore), e ai piedi i blocchi caduti, sotto il punto più basso. Bordi verticali e irregolari: vedute Sadeler (rovine-vere.md). La forma è schema.
   semplice: un pezzo solo per ogni tratto di filare (da lontano e sui telefoni) */
var HT=.06;
/* la quota si legge nel mezzo di ogni tratto: sui pendii vengono bordi verticali di altezze diverse, non una scala */
function profiloTufo(L,alt,s,calmo){ var T=[], x=0, i=0; while(x<L-1e-4){ var w=(calmo?.2:.07)+.24*Math.pow(h2(i,s+51),1.6), a=h2(i,s+52), d=calmo?(a<.1?-1:a>.9?1:0):a<.16?-2-Math.floor(3*h2(i,s+53)):a<.36?-1:a<.70?0:a<.90?1:-.5; T.push([x,Math.min(L,x+w),d]); x+=w; i++; }
  return function(u){ var k=0; while(k<T.length-1&&u>=T[k][1]) k++; var h=alt((T[k][0]+T[k][1])/2), d=T[k][2]; if(h>1.05) d=Math.max(-1,d); return Math.max(1,Math.round(h/HT+d*Math.min(1,h/.24))); }; }
function tufo(B,P0,P1,th,y0,alt,o,semplice){ var dx=P1[0]-P0[0], dz=P1[1]-P0[1], L=Math.hypot(dx,dz); if(L<.015) return; var ux=dx/L, uz=dz/L, s=o.seme||1, N=profiloTufo(L,alt,s,o.calmo), col=o.col, j, k, i;
  var righe=[], sotto=[[0,L]], nmax=0; for(i=0;i<=40;i++) nmax=Math.max(nmax,N(L*i/40));
  for(j=0;j<nmax&&j<60;j++){ var u=0, riga=[], n=0; while(u<L-1e-4){ var w=.085+.105*h2(n+j*17,s+54); if(!n) w*=.35+.65*h2(j,s+55); var b=Math.min(L,u+w); if(L-b<.04) b=L;
        var reg=0; sotto.forEach(function(q){ reg+=Math.max(0,Math.min(b,q[1])-Math.max(u,q[0])); });
        var mid=(u+b)/2, su=N(mid); if(su>j&&reg>(b-u)*.55&&!(j>1&&su===j+1&&h2(n+j*29,s+56)<.16)) riga.push({a:u,b:b,n:n}); u=b; n++; }
    righe.push(riga); sotto=riga.map(function(q){ return [q.a,q.b]; }); if(!riga.length) break; }
  function P(u,t,y){ return [P0[0]+ux*u-uz*t, y0+y, P0[1]+uz*u+ux*t]; }
  function q4(a,b,c,d,nu,nv,ny){ var X=ux*nu-uz*nv, Z=uz*nu+ux*nv, e1=[b[0]-a[0],b[1]-a[1],b[2]-a[2]], e2=[c[0]-a[0],c[1]-a[1],c[2]-a[2]]; if((e1[1]*e2[2]-e1[2]*e2[1])*X+(e1[2]*e2[0]-e1[0]*e2[2])*ny+(e1[0]*e2[1]-e1[1]*e2[0])*Z>=0) B.quad(a,b,c,d,col); else B.quad(d,c,b,a,col); }
  /* un concio: uA-uB lungo il muro, tA-tB nello spessore, ruotato di an attorno al suo mezzo; lati: quali facce si vedono */
  function concio(uA,uB,tA,tB,ya,yb,an,sx,dxx,sopra,sm){ if(sm){ scheggiato(uA,uB,tA,tB,ya,yb,an,sx,dxx,sm); return; } var um=(uA+uB)/2, tm=(tA+tB)/2, ca=Math.cos(an), sa=Math.sin(an), V=function(u,t,y){ var a=u-um, b=t-tm; return P(um+a*ca-b*sa,tm+a*sa+b*ca,y); };
    q4(V(uA,tB,ya),V(uB,tB,ya),V(uB,tB,yb),V(uA,tB,yb),-sa,ca,0); q4(V(uA,tA,ya),V(uB,tA,ya),V(uB,tA,yb),V(uA,tA,yb),sa,-ca,0);
    if(sx) q4(V(uA,tA,ya),V(uA,tB,ya),V(uA,tB,yb),V(uA,tA,yb),-ca,-sa,0); if(dxx) q4(V(uB,tA,ya),V(uB,tB,ya),V(uB,tB,yb),V(uB,tA,yb),ca,sa,0);
    if(sopra) q4(V(uA,tA,yb),V(uB,tA,yb),V(uB,tB,yb),V(uA,tB,yb),0,0,1); }
  /* il concio in cima a una rottura: lo spigolo libero è mangiato, la testa di sopra pende verso il vuoto e uno dei due paramenti è più basso (28 dicembre 2026: prima la breccia scendeva a scalini netti) */
  function scheggiato(uA,uB,tA,tB,ya,yb,an,sx,dxx,sm){ var h=yb-ya, w=uB-uA, um=(uA+uB)/2, tm=(tA+tB)/2, ca=Math.cos(an), sa=Math.sin(an), V=function(u,t,y){ var a=u-um, b=t-tm; return P(um+a*ca-b*sa,tm+a*sa+b*ca,y); };
    var dA=sx?h*(.12+.6*h2(sm,71)):0, dB=dxx?h*(.12+.6*h2(sm,72)):0, eA=sx?Math.min(.03,w*.3)*h2(sm,73):0, eB=dxx?Math.min(.03,w*.3)*h2(sm,74):0, sk=h*.4*(h2(sm,75)-.5), up=uA+w*(.3+.4*h2(sm,76)), c1=[uA+eA,yb-dA], c2=[up,yb-.002], c3=[uB-eB,yb-dB];
    [[tB,1,sk>0?sk:0],[tA,-1,sk<0?-sk:0]].forEach(function(F){ var tt=F[0], g=F[2], a0=V(uA,tt,ya), b0=V(uB,tt,ya), p1=V(c1[0],tt,c1[1]-(sx?g:0)), p2=V(c2[0],tt,c2[1]-g*.5), p3=V(c3[0],tt,c3[1]-(dxx?g:0)), pm=V(up,tt,ya); q4(a0,pm,p2,p1,-sa*F[1],ca*F[1],0); q4(pm,b0,p3,p2,-sa*F[1],ca*F[1],0); });
    var gB=sk>0?sk:0, gA=sk<0?-sk:0, A1=V(c1[0],tA,c1[1]-(sx?gA:0)), A2=V(c2[0],tA,c2[1]-gA*.5), A3=V(c3[0],tA,c3[1]-(dxx?gA:0)), B1=V(c1[0],tB,c1[1]-(sx?gB:0)), B2=V(c2[0],tB,c2[1]-gB*.5), B3=V(c3[0],tB,c3[1]-(dxx?gB:0));
    q4(A1,A2,B2,B1,0,0,1); q4(A2,A3,B3,B2,0,0,1); if(sx) q4(V(uA,tA,ya),V(uA,tB,ya),B1,A1,-ca,-sa,0); if(dxx) q4(V(uB,tA,ya),V(uB,tB,ya),B3,A3,ca,sa,0); }
  /* prima si decide quali conci di cima sono scostati (m=2) o ridotti a un paramento (m=1): quelli non contano come copertura e i vicini chiudono le loro testate (27 dicembre 2026: se no restavano buchi) */
  if(!semplice) righe.forEach(function(R,j){ var su=righe[j+1]||[]; R.forEach(function(q){ q.m=0; if(!j||su.some(function(z){ return Math.min(q.b,z.b)-Math.max(q.a,z.a)>.001; })) return; var h=h2(q.n+j*31,s+57); q.m=h<.20&&th>.08?1:h<.42?2:0; q.libero=true; }); });
  for(j=0;j<righe.length;j++){ var R=righe[j], su=righe[j+1]||[];
    function coperto(a,b){ var c=0; su.forEach(function(q){ if(!q.m) c+=Math.max(0,Math.min(b,q.b)-Math.max(a,q.a)); }); return c>(b-a)-.001; }
    if(semplice){ var a0=null; for(k=0;k<R.length;k++){ if(a0===null) a0=R[k].a; if(k===R.length-1||R[k+1].a>R[k].b+1e-5){ concio(a0,R[k].b,-th/2,th/2,j*HT,(j+1)*HT,0,true,true,!coperto(a0,R[k].b)); a0=null; } } continue; }
    for(k=0;k<R.length;k++){ var q=R[k], sx=!k||R[k-1].b<q.a-1e-5||!!R[k-1].m, dxx=k===R.length-1||R[k+1].a>q.b+1e-5||!!R[k+1].m, ya=j*HT, yb=ya+HT;
      if(q.m===1){ var lato=h2(q.n,s+58+j)<.5?-1:1, m=th*(.42+.14*h2(q.n+j,s+59)); concio(q.a+.002,q.b-.002,lato<0?-th/2:th/2-m,lato<0?-th/2+m:th/2,ya,yb,0,true,true,true); }      // di un concio resta un paramento solo
      else if(o.guasti&&!q.m&&j>0&&h2(q.n+j*13,s+91)<.08){ var inc=h2(q.n+j,s+92)<.55; var sp2=.003+.005*h2(q.n+j*3,s+93); if(inc){ var c0=col; col=c0.clone().multiplyScalar(.86); concio(q.a+.002,q.b-.002,-th/2+.022,th/2-.022,ya,yb,0,true,true,true); col=c0; } else concio(q.a+.004,q.b-.004,-th/2-sp2,th/2+sp2,ya+.003,yb-.004,(h2(q.n,s+94+j)-.5)*.06,true,true,true); }      // o.guasti: un concio che manca (rientra) o che sporge di pochi centimetri
      else if(q.m===2){ var sp=(h2(q.n+j*5,s+60)-.5)*.03; concio(q.a+.003,q.b-.006-.02*h2(q.n,s+61+j),-th/2+sp,th/2+sp,ya,yb-.008*h2(q.n+j,s+62),(h2(q.n+j*3,s+63)-.5)*.16,true,true,true,q.n*7+j*131+s); }      // scostato e girato
      else if((j+q.n)%2&&th>.07&&(sx||dxx||q.libero)){ var mz=th*.16*(h2(q.n+j*3,s+101)-.5), g, solo=q.libero&&j>0&&h2(q.n+j*7,s+102)<.34, tolto=h2(q.n+j,s+103)<.5?0:1;      // 28 dicembre 2026 (i giudici: «pile di scatole»)
        for(g=0;g<2;g++){ if(solo&&g===tolto) continue; var ea=sx?.034*h2(q.n+j*5+g,s+104):0, eb=dxx?.034*h2(q.n+j*5+g,s+105):0; concio(q.a+ea,q.b-eb,g?mz+.0015:-th/2,g?th/2:mz-.0015,ya,yb-(q.libero?.010*h2(q.n+j*7+g,s+106):0),0,sx,dxx,true,q.libero&&j>0?q.n*7+j*131+s+g*17:0); } }
      else concio(q.a,q.b,-th/2,th/2,ya,yb-(q.libero?.006*h2(q.n+j*7,s+64):0),0,sx,dxx,!coperto(q.a,q.b),q.libero&&j>0?q.n*7+j*131+s:0); } } }
/* i blocchi caduti ai piedi di un muro, sotto il punto da cui sono venuti: due grandi a terra, uno appoggiato sopra, schegge e un po' di terra fra loro. (x,z) il piede, ux,uz il verso del muro, lato -1 o 1, q la grandezza (0-1) */
function caduti(B,x,z,y0,ux,uz,th,lato,q,s,col,terra){ var nx=-uz*lato, nz=ux*lato, ry=Math.atan2(-uz,ux), k, t=tel();
  function blocco(a,b,y,w,hh,d,gy,rx,rz){ var g=new THREE.BoxGeometry(w,hh,d); g.rotateX(rx); g.rotateZ(rz); g.rotateY(ry+gy); g.translate(x+ux*a+nx*(th/2+b),y0+y,z+uz*a+nz*(th/2+b)); B.geo(g,col); }
  var w1=.085+.05*h2(s,1), w2=.07+.045*h2(s,2);
  blocco(-.035,.045,.02,w1,.055,.062,(h2(s,3)-.5)*.5,(h2(s,4)-.5)*.14,(h2(s,5)-.5)*.14);
  blocco(.075,.062,.016,w2,.05,.06,.5+h2(s,6),(h2(s,7)-.5)*.2,(h2(s,8)-.5)*.2);
  if(q>.3) blocco(.012,.048,.064,.08,.048,.056,(h2(s,9)-.5)*1.1,-lato*.2,(h2(s,10)-.5)*.5);
  if(q>.6&&!t) blocco(-.02,.13,.012,.095,.05,.058,1.1+h2(s,11),.1,.22);
  var lt=B.lt, fine=function(B2){ var i; for(i=0;i<7;i++){ var w=.018+.022*h2(s+i,12), g=new THREE.BoxGeometry(w*1.4,w*.7,w); g.rotateY(6.3*h2(s+i,13)); g.rotateX(h2(s+i,14)-.5); g.translate(x+ux*(h2(s+i,15)-.5)*.26+nx*(th/2+.015+.15*h2(s+i,16)),y0+w*.2,z+uz*(h2(s+i,15)-.5)*.26+nz*(th/2+.015+.15*h2(s+i,16))); B2.geo(g,col); } };
  if(!t&&B.fine) B.fine(fine);
  /* la terra raccolta contro il piede: una calotta bassa e storta, che finisce sotto il suolo */
  if(terra){ var NS=t?7:10, C=[x+nx*(th/2+.02),y0+.026+.02*q,z+nz*(th/2+.02)], Q=[]; B.lt=2.25; for(k=0;k<NS;k++){ var a=-k/NS*6.2832, r=.8+.4*h2(s+k,17); Q.push([x+(ux*Math.cos(a)*.17+nx*Math.sin(a)*.11)*r*lato+nx*(th/2+.05),y0-.006,z+(uz*Math.cos(a)*.17+nz*Math.sin(a)*.11)*r*lato+nz*(th/2+.05)]); }
    for(k=0;k<NS;k++) B.tri(C,Q[k],Q[(k+1)%NS],terra); B.lt=lt; } }
/* da lontano (oltre circa 165 m) una forma semplice con la stessa sagoma, da vicino quella piena: si danno il cambio (B.lontano e B.medioFine in js/costruttore.js, RM.dettagliVicini). Sui telefoni resta quella semplice */
function corpo(B,P0,P1,th,y0,alt,o){ o=o||{}; if(o.tufo){ if(o.pieno&&tel()) tufo(B,P0,P1,th,y0,alt,o,false); else if(o.semplice||tel()||!B.lontano) tufo(B,P0,P1,th,y0,alt,o,true); else { B.lontano(function(B){ tufo(B,P0,P1,th,y0,alt,o,true); }); B.medioFine(function(B){ tufo(B,P0,P1,th,y0,alt,o,false); }); } return; } if(o.pietra){ conci(B,P0,P1,th,y0,alt,o,tel()); return; } if(tel()||!B.lontano){ corpo0(B,P0,P1,th,y0,alt,o,true); return; }
  B.lontano(function(B){ var q={}, k; for(k in o) q[k]=o[k]; q.stretto=.005; corpo0(B,P0,P1,th,y0,alt,q,true); });
  B.medioFine(function(B){ corpo0(B,P0,P1,th,y0,alt,o,false); }); }
/* un masso di muratura caduto: calcestruzzo con un resto di cortina */
function masso(B,x,y,z,w,h,d,ry,s,col){ var l0=B.lt, a=Math.cos(ry), b=Math.sin(ry), N=T8(s), i, k, V=[], R=tel()?5:8, H=tel()?2:3;
  for(k=0;k<=H;k++) for(i=0;i<R;i++){ var t=k/H, an=i/R*6.2832, r=(t<.99?1-.34*t*t:.42)*(.78+.4*h2(i*3+k*7,s)), px=Math.cos(an)*w/2*r*1.12, pz=Math.sin(an)*d/2*r*1.12, py=-.012+t*h*(.86+.3*h2(i+k*5,s+3)); V.push([x+px*a+pz*b,y+py,z-px*b+pz*a]); }
  B.lt=TIPO_N; for(k=0;k<H;k++) for(i=0;i<R;i++){ var j=(i+1)%R, A=V[k*R+i], C=V[k*R+j], D=V[(k+1)*R+j], E=V[(k+1)*R+i], cor=k<H-1&&i>=N&&i<N+2; if(cor) B.lt=l0; B.quad(C,A,E,D,cor?col:NUCLEO[Math.floor(h2(i+k*3,s+9)*4)]); if(cor) B.lt=TIPO_N; }
  var c=[0,0,0]; for(i=0;i<R;i++){ c[0]+=V[H*R+i][0]/R; c[1]+=V[H*R+i][1]/R; c[2]+=V[H*R+i][2]/R; } c[1]+=h*.08; for(i=0;i<R;i++) B.tri(V[H*R+(i+1)%R],V[H*R+i],c,NUCLEO[i%4]); B.lt=l0; }
function T8(s){ return Math.floor(h2(s,17)*6); }
RM.rovine={corpo:corpo, masso:masso, caduti:caduti, profiloTufo:profiloTufo, NUCLEO:NUCLEO, TIPO:TIPO_N, onda:onda, h2:h2};
})();
