/* «La terra trema» e «Basilio paga il restauro» (2 gennaio 2027), solo per la resa in Blender. 'ter0', 'ter1' e le gemelle '_q': un tratto di podio e di primi gradini visto dall'alto, dall'arena.
   FONTE (src/testi/dossier/colosseo-pubblico-palco.md, righe 72 e 113): dopo il terremoto del 443 Lampadio restaura arena e gradinate; dopo quello del 484 o 508 Basilio restaura arena e podio e fa incidere il restauro
   (le basi sono in marmo). Lanciani (riga 98): il terremoto butto' nell'arena la cornice del podio e il parapetto. Forma dell'anfiteatro da colosseo.js; corridoio dietro il podio largo 1,65 m (Beste e Rea 2022, §13).
   SCHEMA: il punto e l'estensione del crollo, la forma dei blocchi, il nucleo a vista, la capra, gli operai, il blocco con l'iscrizione (senza lettere leggibili). Camera e sole uguali nei due quadri. */
(function(){ var PL=window.PL, H=PL&&PL.colH, T=window.THREE; if(!PL||!H||!PL.det) return;
var Q=H.Q, dado=H.dado, E=H.E, d=H.d, pi=Math.PI, K=H.K, MA=K.MA, sin=Math.sin, cos=Math.cos, abs=Math.abs, max=Math.max, min=Math.min, hyp=Math.hypot, V=PL.v3;
var K0=51, K1=58, A0=K0*d, A1=K1*d, TAU=2*pi;
var TRAV='#e6dbc4', MARMO='#efe8da', NUOVO='#f7f1e3', COTTO='#b8714c', NUCLEO='#a8916e', LEGNO='#8a6541';
function dir(a,r){ var p=E(r,a); return [p[0],p[1]]; }
function angolo(x,z,r){ var a=Math.atan2(z/(r-16),x/r); return a<0?a+TAU:a; }
/* toglie i triangoli del tratto crollato: podio, parapetto, file dei senatori; l'arena (y circa 0) resta */
function scava(G){ var o={p:[],n:[],c:[],t:[]}, i, j;      /* G.t ha un valore per vertice, tre per triangolo */
  for(i=0;i<G.p.length/9;i++){ var k=i*9, x=(G.p[k]+G.p[k+3]+G.p[k+6])/3, y=(G.p[k+1]+G.p[k+4]+G.p[k+7])/3, z=(G.p[k+2]+G.p[k+5]+G.p[k+8])/3, a=angolo(x,z,45.5), r=hyp(x/45.5,z/29.5)*45.5;
    if(a>A0+.002&&a<A1-.002&&y>.06&&(y<5.35&&r<48.75||y<4.3&&r<49.45)) continue;
    for(j=0;j<9;j++){ o.p.push(G.p[k+j]); o.n.push(G.n[k+j]); o.c.push(G.c[k+j]); } for(j=0;j<3;j++) o.t.push(G.t[i*3+j]); }
  G.p=o.p; G.n=o.n; G.c=o.c; G.t=o.t; }
/* un blocco inclinato a piacere, appoggiato: y e' il punto piu' basso */
function blocco(G,x,y,z,sx,sy,sz,rx,ry,rz,col,tipo){ var m=new T.Matrix4().makeRotationFromEuler(new T.Euler(rx,ry,rz,'YXZ')), e=m.elements, h=(abs(e[1])*sx+abs(e[5])*sy+abs(e[9])*sz)/2; m.setPosition(x,y+h,z); var t=G.tipo; G.tipo=tipo==null?7:tipo; G.geo(new T.BoxGeometry(sx,sy,sz),m,col); G.tipo=t; }
function quadSu(G,p,q,r,s,col,vx,vz){ var ux=q[0]-p[0], uy=q[1]-p[1], uz=q[2]-p[2], wx=r[0]-p[0], wy=r[1]-p[1], wz=r[2]-p[2], nx=uy*wz-uz*wy, ny=uz*wx-ux*wz, nz=ux*wy-uy*wx; if(nx*vx+ny*.6+nz*vz<0) G.quad(p,s,r,q,col); else G.quad(p,q,r,s,col); }
/* il nucleo di mattoni e di calcestruzzo che resta a vista dietro il podio, con l'orlo rotto. Le facce seguono un'onda lenta (niente pieghe a ogni spicchio); la rottura la fanno i blocchetti sporgenti */
function nucleo(G){ var n=56, i, j, R=dado(4431), prof=[[46.35,0],[46.35,1.55],[47.15,1.65],[47.15,3.0],[47.9,3.1],[47.9,4.0],[49.0,4.05],[49.1,4.1]], M=[];
  function onda(u,k){ return .6*sin(u*9.1+k*2.3)+.4*sin(u*17.7+k*5.1); }
  for(i=0;i<=n;i++){ var u=i/n, a=A0+(A1-A0)*u, sp=[]; for(j=0;j<prof.length;j++){ var k=(j+1)>>1, fermo=(i===0||i===n||j===0||j===prof.length-1), r=prof[j][0]+(fermo?0:.22*onda(u,k)), y=prof[j][1]+(fermo?0:.2*onda(u+.31,k)), p=dir(a,r); sp.push([p[0],max(0,y),p[1]]); } M.push(sp); }
  for(i=0;i<n;i++){ var am=A0+(A1-A0)*(i+.5)/n, vx=-cos(am), vz=-sin(am); for(j=0;j<prof.length-1;j++){ var mat=(j%2===0); G.tipo=mat?2:7; quadSu(G,M[i][j],M[i+1][j],M[i+1][j+1],M[i][j+1],G.tono(mat?(j===2?'#a8795a':COTTO):NUCLEO,.04),vx,vz); } }
  /* la muratura rotta: mattoni e pezzi di calcestruzzo che sporgono a mezza altezza dalle facce, e quelli smossi sui ripiani */
  for(i=0;i<240;i++){ var j1=2*((R()*3)|0), u1=(R()*n)|0, f=R(), g=.08+R()*.84, A=M[u1][j1], B=M[u1+1][j1], C=M[u1][j1+1], D=M[u1+1][j1+1], q=[0,1,2].map(function(k){ return (A[k]*(1-f)+B[k]*f)*(1-g)+(C[k]*(1-f)+D[k]*f)*g; }), sass=R()<.42, am1=A0+(A1-A0)*(u1+f)/n;
    blocco(G,q[0],q[1]-.08,q[2],sass?.22+R()*.4:.28+R()*.26,sass?.16+R()*.26:.09+R()*.08,sass?.22+R()*.3:.2+R()*.16,(R()-.5)*(sass?.8:.15),-am1+pi/2+(R()-.5)*(sass?1:.25),(R()-.5)*(sass?.7:.12),G.tono(sass?'#bfa780':(R()<.5?COTTO:'#9a5a3c'),.2),sass?7:2); }
  for(i=0;i<80;i++){ var j2=1+2*((R()*3)|0), u2=(R()*n)|0, A2=M[u2][j2], B2=M[u2][j2+1], f2=R(); blocco(G,A2[0]+(B2[0]-A2[0])*f2,A2[1]+(B2[1]-A2[1])*f2-.04,A2[2]+(B2[2]-A2[2])*f2,.2+R()*.4,.1+R()*.18,.2+R()*.3,(R()-.5)*.4,R()*3,(R()-.5)*.4,G.tono(R()<.6?COTTO:'#c7b08a',.18),R()<.6?2:7); }
  /* il fondo fra il paramento e il nucleo: calcinacci */
  for(i=0;i<n;i++){ var aa=A0+(A1-A0)*i/n, ab=A0+(A1-A0)*(i+1)/n, p0=dir(aa,43.0), p1=dir(ab,43.0), p2=dir(ab,46.5), p3=dir(aa,46.5); G.tipo=7; quadSu(G,[p0[0],.08,p0[1]],[p1[0],.08,p1[1]],[p2[0],.08,p2[1]],[p3[0],.08,p3[1]],G.tono('#b59b73',.08),0,0); }
  G.tipo=0; }
/* le lastre dei sedili scivolate sui ripiani del nucleo */
function scivolate(G){ var R=dado(4439), i; for(i=0;i<17;i++){ var k=i%3, a=A0+(A1-A0)*(.06+R()*.88), p=dir(a,[46.9,47.6,48.35][k]); blocco(G,p[0],[1.55,3.0,4.05][k]-.1,p[1],1.5+R(),.18,.66,(R()-.5)*.35-.22,-a+pi/2+(R()-.5)*.5,(R()-.5)*.3,G.tono(MARMO,.07),8); } }
/* le due testate rotte: la sezione piena del podio, col corridoio a volta dietro (largo 1,65 m) */
function testata(G,a,verso,seme){ var R=dado(seme), V2=function(q){ return new T.Vector2(q[0],q[1]); };
  var c=[[43,.02],[43,3.2],[44.05,3.2],[44.05,3.35]]; H.FILE.slice(0,5).forEach(function(f){ c.push([f.r0,f.y],[f.r1,f.y]); }); c.push([49.1,4.3],[48.75,4.3],[48.75,.02]);
  var bu=[[46.35,.06],[46.35,1.5]], i; for(i=1;i<8;i++) bu.push([47.17-.82*cos(i*pi/8),1.5+.82*sin(i*pi/8)]); bu.push([48.0,1.5],[48.0,.06]);
  var P=c.map(V2), B=bu.map(V2); if(T.ShapeUtils.isClockWise(P)) P.reverse(); if(!T.ShapeUtils.isClockWise(B)) B.reverse(); var tr=T.ShapeUtils.triangulateShape(P,[B]), tu=P.concat(B);
  var nx=-sin(a)*verso, nz=cos(a)*verso; tr.forEach(function(t){ var q=t.map(function(k){ var p=dir(a,tu[k].x); return [p[0],tu[k].y,p[1]]; }); var mx=(q[0][1]+q[1][1]+q[2][1])/3; G.tipo=mx>2.9?7:2; var ux=q[1][0]-q[0][0],uy=q[1][1]-q[0][1],uz=q[1][2]-q[0][2], vx=q[2][0]-q[0][0],vy=q[2][1]-q[0][1],vz=q[2][2]-q[0][2], s=(uy*vz-uz*vy)*nx+(ux*vy-uy*vx)*nz; var col=G.tono(mx>2.9?'#d6c7a6':COTTO,.16); if(s>0) G.tri(q[0],q[1],q[2],col); else G.tri(q[0],q[2],q[1],col); });
  /* il fondo buio del corridoio, poco dentro la parte in piedi: senza, dalla volta si vede il vuoto */
  var af=a-verso*.012, tb=T.ShapeUtils.triangulateShape(B,[]), tutto=[[45.9,.0],[45.9,2.9],[48.5,2.9],[48.5,0]]; G.tipo=7; for(i=0;i<1;i++){ tutto=[[45.6,.0],[45.6,3.2],[49.0,3.2],[49.0,0]]; var q4=tutto.map(function(v){ var p=dir(af,v[0]); return [p[0],v[1],p[1]]; }); G.quad(q4[0],q4[1],q4[2],q4[3],'#3a2d24'); G.quad(q4[3],q4[2],q4[1],q4[0],'#3a2d24'); }
  /* il paramento di blocchi che sporge a denti dalla rottura: filari appoggiati uno sull'altro, sempre piu' corti salendo */
  [43.5,44.15].forEach(function(r,k){ var j, n=k?3:5; for(j=0;j<n;j++){ var L=(1.15-j*.18)*(.8+R()*.35), ang=L/2/r, p=dir(a+verso*(ang-.004),r); blocco(G,p[0],j*.54,p[1],L,.52,.62,0,-a+pi/2+(R()-.5)*.06,0,G.tono(TRAV,.1)); } });
  G.tipo=0; }
/* un pezzo di parapetto rovesciato: pilastrini e transenna, coricato */
function parapettoPezzo(G,x,y,z,ry,L,col){ var c=cos(ry), s=sin(ry), i, n=Math.round(L/.62); blocco(G,x,y,z,L,.14,.2,0,ry,0,col,8); blocco(G,x+s*.95,y,z+c*.95,L,.14,.2,0,ry,0,col,8); for(i=0;i<=n;i++){ var u=-L/2+i*L/n; blocco(G,x+u*c+s*.47,y,z-u*s+c*.47,.18,.16,1.05,0,ry,0,col,8); } for(i=0;i<n;i++){ var u2=-L/2+(i+.5)*L/n; blocco(G,x+u2*c+s*.47,y,z-u2*s+c*.47,.1,.09,1.12,0,ry+(i%2?.48:-.48),0,col,8); } }
/* un pezzo composto che cade intero: parti [dx,dy,dz,sx,sy,sz,colore,tipo]; y e' il punto piu' basso */
function pezzo(G,x,y,z,rx,ry,rz,parti){ var m=new T.Matrix4().makeRotationFromEuler(new T.Euler(rx,ry,rz,'YXZ')), e=m.elements, basso=1e9; parti.forEach(function(q){ var cy=e[1]*q[0]+e[5]*q[1]+e[9]*q[2], h=(abs(e[1])*q[3]+abs(e[5])*q[4]+abs(e[9])*q[5])/2; basso=min(basso,cy-h); }); m.setPosition(x,y-basso,z); var t=G.tipo; parti.forEach(function(q){ G.tipo=q[7]; G.geo(new T.BoxGeometry(q[3],q[4],q[5]),m.clone().multiply(new T.Matrix4().makeTranslation(q[0],q[1],q[2])),q[6]); }); G.tipo=t; }
/* un tratto della cornice del podio (tre modanature) e uno del paramento (due filari di blocchi ancora legati) */
function cornicePezzo(G,L){ return [[0,0,0,L,.2,1.0,G.tono(MARMO,.04),8],[0,.17,.1,L,.16,1.2,G.tono(MARMO,.04),8],[0,.31,.2,L,.14,1.4,G.tono(NUOVO,.04),8]]; }
function muroPezzo(G,R){ var o=[], i, j; for(j=0;j<3;j++) for(i=0;i<3;i++){ if(j===2&&R()<.45) continue; o.push([(i-1)*1.02+(j%2?.35:0),j*.54,0,.98,.5,.9,G.tono(TRAV,.08),7]); } return o; }
/* le macerie sull'arena e al piede del nucleo. resta: quota di pezzi ancora a terra (1 subito dopo il terremoto) */
function crollo(G,resta){ var R=dado(4432), i, a, p, am=(A0+A1)/2;
  function dentro(a,r,s){ return a>A0+(s+.2)/45&&a<A1-(s+.2)/45||r<42.6-s; }      /* fuori dal tratto nessun pezzo entra nel podio in piedi */
  /* il cumulo minuto: il grosso presso il piede del nucleo */
  for(i=0;i<420;i++){ a=A0+(A1-A0)*(.5+(R()-.5)*(.9+R()*.18)); var r=45.9-Math.pow(R(),1.5)*8.2, s=.14+Math.pow(R(),2)*.6, h=max(0,1.45-abs(r-43.3)*.42)*max(0,1-abs(a-am)/((A1-A0)*.55))*Math.pow(R(),.7); if(R()>resta||!dentro(a,r,s)) continue; p=dir(a,r); var q=R(); blocco(G,p[0],h,p[1],s*1.4,s*.6,s,(R()-.5)*.9,R()*3,(R()-.5)*.9,G.tono(q<.3?TRAV:q<.62?COTTO:'#bfa880',.16),q>=.3&&q<.62?2:7); }
  /* i blocchi del paramento e le lastre dei sedili */
  for(i=0;i<22;i++){ a=A0+(A1-A0)*(.07+R()*.86); var r2=43.9-R()*5.4, hh=max(0,1.1-abs(r2-43)*.36)*R(); if(R()>resta) continue; p=dir(a,r2); blocco(G,p[0],hh,p[1],1.2+R()*.8,.55+R()*.2,.8+R()*.3,(R()-.5)*.55,-a+pi/2+(R()-.5)*1.7,(R()-.5)*.45,G.tono(TRAV,.08),7); }
  for(i=0;i<14;i++){ a=A0+(A1-A0)*(.1+R()*.8); var r3=45-R()*6, hh2=max(0,1.4-abs(r3-43.4)*.4)*(.4+R()*.6); if(R()>resta) continue; p=dir(a,r3); blocco(G,p[0],hh2,p[1],1.8+R()*.8,.17,.66,(R()-.5)*.6,-a+pi/2+(R()-.5)*2.2,(R()-.5)*.4,G.tono(MARMO,.05),8); }
  /* pezzi riconoscibili, in vista davanti al cumulo: tratti di paramento, di cornice e di parapetto */
  if(resta>=1){ [[.2,39.4,.35,.5],[.6,39.0,-.2,-.42],[.8,40.2,.5,.3]].forEach(function(q){ var a5=A0+(A1-A0)*q[0]; p=dir(a5,q[1]); pezzo(G,p[0],.02,p[1],q[3],-a5+pi/2+q[2],q[3]*.15,muroPezzo(G,R)); });
    [[.34,37.4,.25,3.0,.12],[.52,38.9,-.5,2.5,-.2],[.72,36.9,.12,2.8,.06],[.13,37.8,-.35,2.2,-.1]].forEach(function(q){ var a6=A0+(A1-A0)*q[0]; p=dir(a6,q[1]); pezzo(G,p[0],.02,p[1],q[4],-a6+pi/2+q[2],0,cornicePezzo(G,q[3])); }); }
  [[.26,36.0,.3],[.45,35.8,-.15],[.63,35.4,.55],[.86,37.4,-.35]].forEach(function(q,k){ var a4=A0+(A1-A0)*q[0]; if(k/4>=resta) return; p=dir(a4,q[1]); parapettoPezzo(G,p[0],.02,p[1],-a4+pi/2+q[2],2.4,MARMO); });
  G.tipo=0; }
/* il podio che risale: filari di blocchi squadrati coi giunti, piu' alto ai lati e basso nel mezzo. I gradini non si toccano: Basilio e' attestato per arena e podio */
function rialzo(G){ var R=dado(5081), i, j, n=22, dA=(A1-A0)/n, CIMA=[6,6,5,5,4,4,3,3,2,2,1,1,1,1,2,2,3,4,4,5,6,6];
  for(j=0;j<6;j++){ var bordi=[0]; for(i=j%2?.5:1;i<n;i+=1) bordi.push(i); bordi.push(n);      /* filari sfalsati di mezzo blocco, pieni da un capo all'altro */
    for(i=0;i<bordi.length-1;i++){ var u0=bordi[i], u1=bordi[i+1], c=CIMA[min(n-1,(u0+u1)/2|0)]; if(j>=c) continue; var pa=dir(A0+dA*u0,43.5), pb=dir(A0+dA*u1,43.5), L=hyp(pb[0]-pa[0],pb[1]-pa[1]), ry=-Math.atan2(pb[1]-pa[1],pb[0]-pa[0]); G.tipo=7; G.scatola((pa[0]+pb[0])/2,j*.535,(pa[1]+pb[1])/2,L-.045,.505,1.02,ry,G.tono(j>=c-2?NUOVO:TRAV,.07)); } }
  /* la cornice e il parapetto gia' rimessi ai due capi, con le transenne a croce come quelle accanto (colosseo.js) */
  [[0,2],[20,22]].forEach(function(q){ var a0=A0+dA*q[0], a1=A0+dA*q[1], m=4, k; for(k=0;k<m;k++){ var a=a0+(a1-a0)*k/m, b=a0+(a1-a0)*(k+1)/m, P0=dir(a,43.4), P1=dir(b,43.4), ry=-Math.atan2(P1[1]-P0[1],P1[0]-P0[0]); G.tipo=8; G.scatola((P0[0]+P1[0])/2,3.21,(P0[1]+P1[1])/2,hyp(P1[0]-P0[0],P1[1]-P0[1])+.01,.14,1.15,ry,NUOVO);
      var A=dir(a,43.18), B=dir(b,43.18), L=hyp(B[0]-A[0],B[1]-A[1]), r2=-Math.atan2(B[1]-A[1],B[0]-A[0]), ux=(B[0]-A[0])/L, uz=(B[1]-A[1])/L, xm=(A[0]+B[0])/2, zm=(A[1]+B[1])/2; G.scatola(A[0],3.35,A[1],.2,.86,.2,r2,NUOVO); if(k===m-1) G.scatola(B[0],3.35,B[1],.2,.86,.2,r2,NUOVO); G.scatola(xm,3.35,zm,L,.1,.14,r2,NUOVO); G.scatola(xm,4.06,zm,L+.02,.13,.22,r2,NUOVO);
      [1,-1].forEach(function(s){ for(var v=0;v<5;v++){ var f=(v+.5)/5, h=s>0?f:1-f; G.scatola(A[0]+ux*L*f,3.36+h*.62,A[1]+uz*L*f,L/5+.015,.17,.06,r2,NUOVO); } }); } });
  G.tipo=0; }
function verso(x,z,x1,z1){ return Math.atan2(-(z1-z),x1-x); }
function uomo(G,x,y,z,ry,posa,o){ return PL.uomo(G,Object.assign({x:x,y:y,z:z,ry:ry,posa:posa,alto:1.72,fine:11,abito:'civile'},o||{})); }
var OP=[{veste:'#b98a4a'},{veste:'#8a5a3a'},{veste:'#c9b38f'},{veste:'#7d6a52'},{veste:'#a8553d'},{veste:'#6f7a78'}];
/* coordinate del cantiere: lungo (0..1 da sinistra a destra di chi guarda) e raggio */
function posto(f,r){ var a=A0+(A1-A0)*f, p=dir(a,r); return [p[0],p[1],a]; }
function cantiere(G){ var R=dado(5082), i, p, q;
  /* la capra con l'argano, sull'arena, vista di fianco: il blocco pende a destra dei montanti, sopra il tratto basso del podio */
  p=posto(.59,43.0); var ac=.22, cx=p[0]-3.1*cos(ac), cz=p[1]+3.1*sin(ac); H.gruSu(G,cx,0,cz,9.2,ac);
  var QC=function(f,l){ return [cx+f*cos(ac)+l*sin(ac),cz-f*sin(ac)+l*cos(ac)]; };
  /* blocchi squadrati in attesa, su travetti */
  [[.08,40.2],[.15,38.9],[.22,40.4],[.12,37.4],[.25,38.0]].forEach(function(s,k){ var p=posto(s[0],s[1]), ry=-p[2]+pi/2+(R()-.5)*.25; G.tipo=6; G.scatola(p[0],0,p[1],1.5,.12,.25,ry+pi/2,LEGNO); G.tipo=7; G.scatola(p[0],.12,p[1],1.65,.55,.9,ry,G.tono(NUOVO,.08)); if(k<2) G.scatola(p[0],.69,p[1],1.5,.5,.85,ry+.1,G.tono(TRAV,.08)); });
  /* lastre nuove di marmo, accatastate */
  var l=posto(.9,39.6), ry=-l[2]+pi/2+.2; G.tipo=8; for(i=0;i<5;i++) G.scatola(l[0]+(R()-.5)*.1,.1+i*.19,l[1]+(R()-.5)*.1,2.1,.15,.72,ry+(R()-.5)*.08,G.tono(NUOVO,.05)); G.tipo=6; G.scatola(l[0],0,l[1],2.2,.1,.9,ry,LEGNO);
  /* il trogolo della malta, il mucchio di sabbia e le ceste */
  var m=posto(.78,40.4); G.tipo=6; G.scatola(m[0],0,m[1],1.9,.4,1.0,-m[2]+pi/2,LEGNO); G.tipo=7; G.scatola(m[0],.3,m[1],1.7,.12,.8,-m[2]+pi/2,'#c8c0ac'); var s=posto(.84,41.7); G.tipo=3; G.cilindro(s[0],0,s[1],1.0,.75,'#b59a6c',14,.05); G.tipo=6; [[.74,40.9],[.72,39.3],[.31,41.3]].forEach(function(c){ var p=posto(c[0],c[1]); G.cilindro(p[0],0,p[1],.26,.42,'#8a6a3a',10,.34); });
  /* il ponteggio basso davanti al tratto di destra */
  G.tipo=6; [.70,.79,.88].forEach(function(f){ [41.9,42.75].forEach(function(r){ var p=posto(f,r); G.cilindro(p[0],0,p[1],.09,2.75,LEGNO,6); }); }); for(i=0;i<6;i++){ var pa=posto(.70+i*.03,42.33), pb=posto(.73+i*.03,42.33), L=hyp(pb[0]-pa[0],pb[1]-pa[1]); G.scatola((pa[0]+pb[0])/2,1.62,(pa[1]+pb[1])/2,L+.05,.1,1.1,-Math.atan2(pb[1]-pa[1],pb[0]-pa[0]),'#b08a58'); }
  /* il blocco di marmo con l'iscrizione di Basilio, in piedi su due travi: righe senza lettere leggibili */
  var b=posto(.36,37.2), by=-b[2]+3*pi/2, c=cos(by), sn=sin(by); G.tipo=6; [-.75,.75].forEach(function(u){ G.scatola(b[0]+u*c,0,b[1]-u*sn,.28,.22,1.3,by,LEGNO); });
  by=0; c=1; sn=0; G.tipo=8; G.scatola(b[0],.22,b[1],2.5,1.55,.62,by,MARMO); G.scatola(b[0],1.77,b[1],2.66,.12,.72,by,MARMO); G.tipo=0;
  for(i=0;i<5;i++){ var u=-1.05, y=1.5-i*.25, fine=i===4?.35:1.05; while(u<fine){ var w=.06+R()*.08; G.scatola(b[0]+u+w/2,y,b[1]+.315,w,.13,.012,0,'#7b5844'); u+=w+.045+(R()<.16?.09:0); } }
  /* gli operai */
  var o=posto(.36,37.2); uomo(G,o[0]-.7,0,o[1]+1.0,pi/2+.15,'inginocchio',OP[2]); uomo(G,o[0]+1.9,0,o[1]+.4,pi*.95,'parla',{veste:'#efe6d2',manto:'#6f1f4e',abito:'manto'});
  [1,-1].forEach(function(l,k){ var q=QC(-.42,l*1.15); uomo(G,q[0],0,q[1],ac,'spinge',OP[k]); });      /* ai due lati dell'argano, le mani alle leve */
  var t=QC(1.4,3.1); uomo(G,t[0],0,t[1],verso(t[0],t[1],p[0],p[1]),'parla',OP[3]); var t2=posto(.47,39.0); uomo(G,t2[0],0,t2[1],pi/2+.2,'porta',OP[4]);
  [[.76,39.5,'porta',OP[5]],[.8,40.9,'inginocchio',OP[0]],[.17,41.6,'passo1',OP[4]],[.29,40.0,'porta',OP[1]]].forEach(function(s){ var p=posto(s[0],s[1]), q=posto(s[0],44); uomo(G,p[0],0,p[1],verso(p[0],p[1],q[0],q[1])+(R()-.5),s[2],s[3]); });
  [[.75,.5],[.84,.9]].forEach(function(f){ var p=posto(f[0],42.33), q=posto(f[0],45); uomo(G,p[0],1.72,p[1],verso(p[0],p[1],q[0],q[1]),'porta',OP[(f[0]*10|0)%6]); });
  /* uno in ginocchio ai piedi del podio, che aggiusta il filare */ var k9=posto(.24,42.4), k8=posto(.24,45); uomo(G,k9[0],0,k9[1],verso(k9[0],k9[1],k8[0],k8[1]),'inginocchio',OP[5]);
}
var AM=(A0+A1)/2, CEN=dir(AM,43);
function quadro(fase,vista){ return function(G){ H.arena(G,'#d9bd88'); H.gradinate(G); scava(G); nucleo(G); testata(G,A0,1,4433); testata(G,A1,-1,4434);
  if(!fase){ crollo(G,1); scivolate(G); var R=dado(4435); [[.07,36.2,'parla'],[.13,35.4,'fermo'],[.95,36.2,'fermo']].forEach(function(s,i){ var p=posto(s[0],s[1]), q=posto(.5,43.5); uomo(G,p[0],0,p[1],verso(p[0],p[1],q[0],q[1]),s[2],OP[i+1]); }); }
  else { rialzo(G); crolloResto(G); cantiere(G); } }; }
/* in restauro a terra restano pochi pezzi, ai lati, non ancora portati via */
function crolloResto(G){ var R=dado(5083), i, p; for(i=0;i<70;i++){ var f=i%2?.6+R()*.34:.03+R()*.3, q=posto(f,41.6+R()*1.1), s=.14+Math.pow(R(),2)*.5; blocco(G,q[0],0,q[1],s*1.4,s*.7,s,(R()-.5)*.5,R()*3,(R()-.5)*.5,G.tono(R()<.4?TRAV:R()<.6?COTTO:'#c2ad87',.16),7); } }
/* la camera: dall'arena, in alto, di fronte al tratto; uguale nei due quadri */
var VT={cx:CEN[0]+.6,cz:CEN[1]-.8,w:30,y:2.6,el:34}, VTq={cx:CEN[0]+.4,cz:CEN[1]-1.0,w:27,y:2.6,el:39};
[0,1].forEach(function(f){ Q['ter'+f]=function(){ return H.chiusa(quadro(f,VT),VT,{raggio:34,ombra:4096})(); }; Q['ter'+f+'_q']=function(){ var r=H.chiusa(quadro(f,VTq),VTq,{raggio:34,ombra:4096})(); r.L=1080; r.A=940; return r; }; });
})();
