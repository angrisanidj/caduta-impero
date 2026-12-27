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
  function cimaN(a,b){ var u=U[a], v=V[b], h=alt(u), am=Math.min(1,.3+L*1.6), q=(onda(u*7+3,v*2.4,s)-.5)*.085*am+(onda(u*21+1,v*4,s+9)-.5)*.03*am, cen=1-Math.abs(v*2-1); h+=q*Math.min(1,h/.16)+.012*cen-.008;
    if(L>.45&&!o.U){ h+=((onda(u*2.3+7,.5,s+12)-.5)*.34+(onda(u*5.3+2,.5,s+13)-.5)*.16)*Math.min(1,h/.45); var mo=onda(u*3.1+4,.5,s+14); if(mo>.62) h-=(mo-.62)*1.3*Math.min(h,.55); }      // un muro lungo: tratti alti, tratti bassi e qualche morso
    var gr=.0348, hg=Math.floor(h/gr)*gr; h=hg+(h-hg)*(L<.3?.12:.35);      // si rompe lungo i filari: ripiani, non punte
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
      var pm=(S[q]+S[q+1])/2+cap*3.7, v=.62*onda(pm*5.2+1,ym*6.1+cap,s+20)+.38*onda(pm*17+4,ym*21,s+21), d=Math.min(S[q]+S[q+1],2*S[N]-S[q]-S[q+1])/2, bo=Math.max(A.b,D.b), t=(o.sotto&&ym-bo<.06?-.35:0)+perd+.30*Math.max(0,1-(c-ym)/.13)+.13*Math.max(0,1-ym/.05)*(sotto(0)?0:1)+(d<.03?.12:0); return v<t; }
    var M=[]; for(q=-1;q<=N;q++){ M[q+1]=[]; for(j=0;j<=R;j++) M[q+1][j]=j<R?manca(q,j):true; }
    function nodo(q,y,liv){ var d=nodi[q], yy=Math.max(d.b,Math.min(d.c,y)), e=(liv?rientro(d.sp?(d.a?9.7:3.1)+(d.k?4.3:0):S[q]+cap*5.1,yy,d.c,d.sp):0)+stretto; return P(d.u+d.nu*e,d.v+d.nv*e/th,yy); }
    function quad(a,b,c,d,cl){ var va=Math.hypot(a[0]-d[0],a[1]-d[1],a[2]-d[2])>1e-5, vb=Math.hypot(b[0]-c[0],b[1]-c[1],b[2]-c[2])>1e-5; if(!va&&!vb) return; if(gira){ var t=a; a=b; b=t; t=d; d=c; c=t; t=va; va=vb; vb=t; }
      if(va&&vb) B.quad(a,b,c,d,cl); else if(va) B.tri(a,b,d,cl); else B.tri(a,b,c,cl); }
    var l0=B.lt, tono, qn=function(q,j){ return NUCLEO[Math.floor(h2(q*3+cap*7+j*13,s+31)*4)]; };
    for(q=0;q<N;q++){ var A0=nodi[q], D0=nodi[q+1], pieno=0;
      for(j=0;j<R;j++){ var ya=Y[j], yb=Y[j+1]; if(yb<=Math.min(A0.b,D0.b)+1e-6||ya>=Math.max(A0.c,D0.c)-1e-6) continue;
        if(M[q+1][j]&&!pietra||pietra){      // la superficie rotta (o, di pietra, quella consumata)
          if(pietra){ quad(nodo(q,ya,1),nodo(q+1,ya,1),nodo(q+1,yb,1),nodo(q,yb,1),col); continue; }
          B.lt=TIPO_N; quad(nodo(q,ya,1),nodo(q+1,ya,1),nodo(q+1,yb,1),nodo(q,yb,1),qn(q,j)); B.lt=l0; continue; }
        /* la cortina: un pezzo solo per tutta la fila di celle piene */
        var je=j; while(je+1<R&&!M[q+1][je+1]) je++; var y1=Y[je+1], j2;
        quad(nodo(q,ya,0),nodo(q+1,ya,0),nodo(q+1,y1,0),nodo(q,y1,0),col);
        if(!T){ B.lt=TIPO_N; quad(nodo(q,y1,0),nodo(q+1,y1,0),nodo(q+1,y1,1),nodo(q,y1,1),NUCLEO[2]); if(ya>Math.max(A0.b,D0.b)+.002) quad(nodo(q,ya,1),nodo(q+1,ya,1),nodo(q+1,ya,0),nodo(q,ya,0),NUCLEO[3]); B.lt=l0;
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
/* da lontano (oltre circa 165 m) una forma semplice con la stessa sagoma, da vicino quella piena: si danno il cambio (B.lontano e B.medioFine in js/costruttore.js, RM.dettagliVicini). Sui telefoni resta quella semplice */
function corpo(B,P0,P1,th,y0,alt,o){ o=o||{}; if(o.pietra){ conci(B,P0,P1,th,y0,alt,o,tel()); return; } if(tel()||!B.lontano){ corpo0(B,P0,P1,th,y0,alt,o,true); return; }
  B.lontano(function(B){ var q={}, k; for(k in o) q[k]=o[k]; q.stretto=.005; corpo0(B,P0,P1,th,y0,alt,q,true); });
  B.medioFine(function(B){ corpo0(B,P0,P1,th,y0,alt,o,false); }); }
/* un masso di muratura caduto: calcestruzzo con un resto di cortina */
function masso(B,x,y,z,w,h,d,ry,s,col){ var l0=B.lt, a=Math.cos(ry), b=Math.sin(ry), N=T8(s), i, k, V=[], R=tel()?5:8, H=tel()?2:3;
  for(k=0;k<=H;k++) for(i=0;i<R;i++){ var t=k/H, an=i/R*6.2832, r=(t<.99?1-.34*t*t:.42)*(.78+.4*h2(i*3+k*7,s)), px=Math.cos(an)*w/2*r*1.12, pz=Math.sin(an)*d/2*r*1.12, py=-.012+t*h*(.86+.3*h2(i+k*5,s+3)); V.push([x+px*a+pz*b,y+py,z-px*b+pz*a]); }
  B.lt=TIPO_N; for(k=0;k<H;k++) for(i=0;i<R;i++){ var j=(i+1)%R, A=V[k*R+i], C=V[k*R+j], D=V[(k+1)*R+j], E=V[(k+1)*R+i], cor=k<H-1&&i>=N&&i<N+2; if(cor) B.lt=l0; B.quad(C,A,E,D,cor?col:NUCLEO[Math.floor(h2(i+k*3,s+9)*4)]); if(cor) B.lt=TIPO_N; }
  var c=[0,0,0]; for(i=0;i<R;i++){ c[0]+=V[H*R+i][0]/R; c[1]+=V[H*R+i][1]/R; c[2]+=V[H*R+i][2]/R; } c[1]+=h*.08; for(i=0;i<R;i++) B.tri(V[H*R+(i+1)%R],V[H*R+i],c,NUCLEO[i%4]); B.lt=l0; }
function T8(s){ return Math.floor(h2(s,17)*6); }
RM.rovine={corpo:corpo, masso:masso, NUCLEO:NUCLEO, TIPO:TIPO_N, onda:onda, h2:h2};
})();
