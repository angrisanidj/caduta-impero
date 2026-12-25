/* «Come si abitava a Roma», quadro «Pompei · 79 d.C.»: tre vedute ad altezza d'occhi lungo lo stesso asse nella Casa del Menandro (I 10, 4), dalla porta al peristilio (25 dicembre 2026).
   Misure e loro fonti in src/testi/dossier/domus-menandro.md (pianta di Pompeii in Pictures messa in scala col giardino di OpenStreetMap; altezza dell'atrio da Vitruvio VI 3). Altezze, soffitti, disegno delle pitture, siepi e persone sono ipotesi.
   Metri. Si guarda verso sud: x verso la destra di chi guarda (ovest), y in alto, z = -d, con d la distanza dalla porta di strada. Fotografie della fonte solo guardate, mai copiate. */
(function(){
var S=PL.Solidi, dado=PL.dado, T=THREE, PI=Math.PI;
var GIALLO='#cf9a45', ROSSO='#a23d2b', NERO='#3f3835', ZOCC='#564a45', CREMA='#e6d8b6', BIANCO='#efe8d8', LEG='#5f3f28', LEG2='#7a5433', TEGOLA='#a5634a', PAV='#8f8880', PAV2='#a39b90', MARMO='#e9e3d4', TUFO='#c5ad84';
var XA=3.4, HA=6.6;                                 // atrio: mezza larghezza e altezza sotto le travi
var SOLE=[-.16,.93,-.33];                            // dal cielo verso sud, alto: la macchia cade sulla vasca

function box(G,x,y,d,sx,sy,sz,col,tipo,ry){ G.tipo=tipo||0; G.scatola(x,y,-d,sx,sy,sz,ry||0,col); G.tipo=0; }
function P(x,y,d){ return [x,y,-d]; }
function quad(G,a,b,c,e,col,tipo){ G.tipo=tipo||0; G.quad(a,b,c,e,col); G.tipo=0; }

/* una faccia di muro dipinta. F(u,y,o) = punto a u metri lungo il muro, alto y, staccato o dal filo. buchi: [u0,u1,h] */
function dipinta(G,F,L,H,buchi,o){ o=o||{}; var R=dado(o.seme||7), segs=[], cur=0, i;
  buchi=(buchi||[]).slice().sort(function(a,b){ return a[0]-b[0]; });
  function q(u0,u1,y0,y1,col,off,tipo){ if(u1-u0<.01||y1-y0<.01) return; quad(G,F(u0,y0,off),F(u1,y0,off),F(u1,y1,off),F(u0,y1,off),col,tipo); }
  function tri(a,b,c,col,off){ G.tri(F(a[0],a[1],off),F(b[0],b[1],off),F(c[0],c[1],off),col); }
  function tondo(u,y,r,col,off){ for(var k=0;k<14;k++){ var a=k*PI/7, b=(k+1)*PI/7; tri([u,y],[u+r*Math.cos(a),y+r*Math.sin(a)],[u+r*Math.cos(b),y+r*Math.sin(b)],col,off); } }
  function ovale(u,y,rx,ry,col,off){ for(var k=0;k<16;k++){ var a=k*PI/8, b=(k+1)*PI/8; tri([u,y],[u+rx*Math.cos(a),y+ry*Math.sin(a)],[u+rx*Math.cos(b),y+ry*Math.sin(b)],col,off); } }
  /* quadretto di paesaggio con un tempietto e un albero: disegno di fantasia nel gusto delle pitture, non una copia */
  function paese(m,v){ var s=v===2?-1:1; q(m-.31,m+.31,2.08,2.84,'#e8d6a8',.022); q(m-.27,m+.27,2.12,2.8,'#a9bcbc',.026); q(m-.27,m+.27,2.45,2.8,'#8ea7b0',.027);
    tri([m-.27,2.36],[m-.02,2.36],[m-.17,2.55],'#8c9478',.028); tri([m-.1,2.36],[m+.27,2.36],[m+.12,2.5],'#7f8a6c',.029); q(m-.27,m+.27,2.12,2.37,'#8d8550',.03); q(m-.27,m+.27,2.12,2.2,'#6f6a3e',.031);
    var c=m+s*.07, k; q(c-.12,c+.12,2.26,2.29,'#d8cba8',.032); for(k=-1;k<2;k++) q(c+k*.085-.014,c+k*.085+.014,2.29,2.53,'#efe6cc',.034); q(c-.12,c+.12,2.53,2.56,'#efe6cc',.034); tri([c-.14,2.56],[c+.14,2.56],[c,2.65],'#a85a3c',.035);
    var t=m-s*.16; q(t-.012,t+.012,2.22,2.52,'#5c432c',.036); ovale(t,2.57,.075,.07,'#55703c',.037); ovale(t+.04,2.52,.055,.045,'#647f45',.038); ovale(t-.035,2.63,.05,.045,'#6d884c',.039);
    ovale(m-s*.04,2.31,.016,.045,'#8a3b2c',.04); ovale(m-s*.04,2.37,.015,.016,'#c99372',.041); }
  function cornice(u0,u1,y0,y1,s,col,off){ q(u0,u1,y0,y0+s,col,off); q(u0,u1,y1-s,y1,col,off); q(u0,u0+s,y0,y1,col,off); q(u1-s,u1,y0,y1,col,off); }
  buchi.forEach(function(b){ if(b[0]>cur) segs.push([cur,b[0]]); cur=Math.max(cur,b[1]); }); if(cur<L) segs.push([cur,L]);
  /* il muro intero: pezzi pieni e architravi */
  segs.forEach(function(s){ q(s[0],s[1],0,H,CREMA,0); });
  buchi.forEach(function(b){ q(b[0],b[1],b[2],H,CREMA,0); q(b[0]-.09,b[1]+.09,b[2],b[2]+.14,LEG,.03); q(b[0]-.09,b[0],0,b[2],LEG,.03); q(b[1],b[1]+.09,0,b[2],LEG,.03); });
  var zc=o.zoccolo||ZOCC, n0=0, alto=o.campo||3.5;
  segs.forEach(function(s){ var a=s[0]+(s[0]>0?.09:0), b=s[1]-(s[1]<L?.09:0), l=b-a; if(l<.12) return;
    q(a,b,0,1.02,zc,.012); q(a,b,1.02,1.1,'#d9c49a',.016); q(a,b,.93,.97,'#8c6b4a',.016);
    for(var u=a+.25;u<b-.15;u+=.62){ var k; for(k=0;k<5;k++){ var w=(k-2)*.075; tri([u-.012,.12],[u+.012,.12],[u+w,.42+.14*R()-Math.abs(w)*.7],o.pianta||'#647a4c',.02); } }
    var n=Math.max(1,Math.round(l/1.35)), pw=l/n;
    for(i=0;i<n;i++){ var u0=a+i*pw, u1=u0+pw, st=pw>.85?.16:0, c=(n0++%2)?(o.c2||ROSSO):(o.c1||GIALLO), m=(u0+u1-st)/2;
      q(u0,u1-st,1.14,alto,c,.014); cornice(u0+.09,u1-st-.09,1.26,alto-.12,.028,c===ROSSO?'#e3b765':'#f0dcae',.02);
      if(pw>.95&&!o.nudo){ var r=.2;       // al centro: un medaglione o un quadretto
        if((n0+(o.seme||0))%2){ tondo(m,2.45,r+.035,'#e8d6a8',.022); tondo(m,2.45,r,'#5f7880',.026); ovale(m,2.30,.13,.07,'#7c3128',.03); ovale(m,2.405,.032,.05,'#b9875e',.032); ovale(m,2.525,.085,.092,'#4a3222',.034); ovale(m+.008,2.505,.058,.074,'#d3a57c',.036); }
        else { paese(m,(n0+(o.seme||0))%4); } }
      if(st){ var v=u1-st; q(v,u1,1.14,alto,'#e3d2ac',.014); q(v+.025,v+.045,1.2,alto-.55,'#8d5b3a',.02); q(u1-.045,u1-.025,1.2,alto-.55,'#8d5b3a',.02); q(v+.02,u1-.02,alto-.58,alto-.52,'#8d5b3a',.022); tri([v+.01,alto-.5],[u1-.01,alto-.5],[v+st/2,alto-.3],'#8d5b3a',.022); tondo(v+st/2,2.2,.045,ROSSO,.022); } }
    q(a,b,alto,alto+.09,'#f3e8c8',.02); q(a,b,alto+.09,alto+.2,ROSSO,.018); q(a,b,alto+.2,alto+.25,'#f3e8c8',.02);
    /* zona alta: riquadri sottili e uccelli */
    var na=Math.max(1,Math.round(l/1.7)), aw=l/na; for(i=0;i<na;i++){ var e0=a+i*aw+.14, e1=a+(i+1)*aw-.14, y1=Math.min(H-.3,alto+1.9); if(e1-e0<.3||y1-alto<.8) continue; cornice(e0,e1,alto+.42,y1,.035,'#b4634a',.016); var mu=(e0+e1)/2, my=(alto+.42+y1)/2; tondo(mu,my,.075,i%2?'#56707a':'#8a7a44',.02); tri([mu+.04,my+.02],[mu+.2,my+.09],[mu+.05,my-.05],i%2?'#56707a':'#8a7a44',.022); }
  }); }
/* muro lungo l'asse (x fisso), faccia rivolta verso verso (+1 = verso +x); d0..d1 */
function muroLungo(G,x,d0,d1,H,verso,buchi,o){ dipinta(G,function(u,y,off){ return [x+verso*off,y,-(d0+u)]; },d1-d0,H,(buchi||[]).map(function(b){ return [b[0]-d0,b[1]-d0,b[2]]; }),o);
  var cur=d0; (buchi||[]).slice().sort(function(a,b){ return a[0]-b[0]; }).concat([[d1,d1,0]]).forEach(function(b){ if(b[0]-cur>.02) box(G,x-verso*.2,0,(cur+b[0])/2,.36,H,b[0]-cur,CREMA); if(b[1]-b[0]>.02) box(G,x-verso*.2,b[2],(b[0]+b[1])/2,.36,H-b[2],b[1]-b[0],CREMA); cur=b[1]; }); }
/* muro di traverso (d fisso), faccia verso chi arriva (verso=+1: verso nord, cioè verso l'occhio) */
function muroTraverso(G,d,x0,x1,H,verso,buchi,o){ dipinta(G,function(u,y,off){ return [x0+u,y,-(d-verso*off)]; },x1-x0,H,(buchi||[]).map(function(b){ return [b[0]-x0,b[1]-x0,b[2]]; }),o);
  var cur=x0; (buchi||[]).slice().sort(function(a,b){ return a[0]-b[0]; }).concat([[x1,x1,0]]).forEach(function(b){ if(b[0]-cur>.02) box(G,(cur+b[0])/2,0,d+verso*.2,b[0]-cur,H,.36,CREMA); if(b[1]-b[0]>.02) box(G,(b[0]+b[1])/2,b[2],d+verso*.2,b[1]-b[0],H-b[2],.36,CREMA); cur=b[1]; }); }
/* il fondo scuro di una camera dietro una porta */
function camera(G,x,d,sx,sd,h){ box(G,x,-.02,d,sx,.02,sd,'#6e6258'); box(G,x+(x<0?-sx/2:sx/2),0,d,.1,h,sd,'#8d7254'); box(G,x,0,d+sd/2,sx,h,.1,'#8a3f30'); box(G,x,0,d-sd/2,sx,h,.1,'#8a6a45'); box(G,x,h,d,sx,.1,sd,'#4a3626'); }
/* pavimento di battuto con le scaglie di pietra */
function battuto(G,x0,x1,d0,d1,col,seme,passo){ var R=dado(seme), i, n=Math.round((x1-x0)*(d1-d0)*(passo||5)); quad(G,P(x0,0,d0),P(x1,0,d0),P(x1,0,d1),P(x0,0,d1),col,7);
  for(i=0;i<n;i++){ var x=x0+R()*(x1-x0), d=d0+R()*(d1-d0), r=.022+R()*.03, a=R()*6; quad(G,P(x+r*Math.cos(a),.006,d+r*Math.sin(a)),P(x+r*Math.cos(a+1.6),.006,d+r*Math.sin(a+1.6)),P(x+r*Math.cos(a+3.1),.006,d+r*Math.sin(a+3.1)),P(x+r*Math.cos(a+4.7),.006,d+r*Math.sin(a+4.7)),R()<.6?'#ded6c4':R()<.5?'#4c4642':'#9c5a48'); } }
/* colonna dorica scanalata */
function scanalata(G,x,d,h,r,col,basso,hb){ var n=16, i, k, z=-d, y=[0,hb||0,h-.28];
  for(k=0;k<2;k++){ var y0=y[k], y1=y[k+1]; if(y1-y0<.02) continue; var c=k===0?(basso||col):col, r0=r*(1-.14*y0/h), r1=r*(1-.14*y1/h);
    for(i=0;i<n*2;i++){ var a=i*PI/n, b=(i+1)*PI/n, fa=i%2?.9:1, fb=(i+1)%2?.9:1; G.quad([x+r0*fa*Math.cos(a),y0,z+r0*fa*Math.sin(a)],[x+r1*fa*Math.cos(a),y1,z+r1*fa*Math.sin(a)],[x+r1*fb*Math.cos(b),y1,z+r1*fb*Math.sin(b)],[x+r0*fb*Math.cos(b),y0,z+r0*fb*Math.sin(b)],c); } }
  G.cilindro(x,h-.3,z,r*.87,.16,col,16,r*1.3); G.scatola(x,h-.14,z,r*2.75,.14,r*2.75,0,col); }
/* bosso tosato: blocco e fogliame minuto */
function bosso(G,x,d,sx,sz,h,seme){ var R=dado(seme), i, z=-d; box(G,x,0,d,sx*.94,h*.88,sz*.94,'#4f6a35',3);
  G.tipo=3; var n=Math.round((sx*sz+(sx+sz)*h*2)*46); for(i=0;i<n;i++){ var a=R(), px=x+(R()-.5)*sx, pz=z+(R()-.5)*sz, py=h*(.82+R()*.2); if(a<.45){ py=R()*h; if(R()<.5) pz=z+(R()<.5?-1:1)*sz/2; else px=x+(R()<.5?-1:1)*sx/2; } var s=.035+R()*.035; G.tri([px-s,py,pz],[px+s*.3,py+s*1.5,pz+s*.4],[px+s,py,pz-s*.3],G.tono(R()<.5?'#6f8c43':'#587536',.3)); } G.tipo=0; }
function cono(G,x,d,h,r,seme){ var R=dado(seme), i, z=-d; G.tipo=3; G.cilindro(x,0,z,r*.95,h,'#4c6933',14,.02);
  for(i=0;i<520;i++){ var f=R(), a=R()*6.283, q=r*(1-f)*(.95+R()*.14), px=x+q*Math.cos(a), pz=z+q*Math.sin(a), s=.04+R()*.035; G.tri([px-s,f*h,pz],[px,f*h+s*1.7,pz],[px+s,f*h,pz],G.tono(R()<.5?'#708f45':'#55722f',.3)); } G.tipo=0; }
function tettoia(G,a,b,c,e,n,col){ /* falda vista da sotto: a,b in alto (al muro), c,e in basso (sulle colonne), punti [x,y,d]; n travicelli */
  quad(G,P(a[0],a[1],a[2]),P(b[0],b[1],b[2]),P(c[0],c[1],c[2]),P(e[0],e[1],e[2]),col||'#80593a',6);
  var i, Pn=new PL.Penna(G,new T.Matrix4(),5); for(i=0;i<=n;i++){ var f=i/n, p0=PL.v3(a[0]+(b[0]-a[0])*f,a[1]+(b[1]-a[1])*f-.09,-(a[2]+(b[2]-a[2])*f)), p1=PL.v3(e[0]+(c[0]-e[0])*f,e[1]+(c[1]-e[1])*f-.09,-(e[2]+(c[2]-e[2])*f)); G.tipo=6; Pn.arto(p0,p1,.065,.065,LEG,true); G.tipo=0; } }

/* ---------- la casa ---------- */
function casa(){ var G=new S(), R=dado(21), i, k, x, d;
  /* --- la soglia e le fauci: d 0..3,3, larghe 1,7 --- */
  battuto(G,-.85,.85,-.4,3.3,PAV,3,9);
  muroLungo(G,-.85,0,3.3,4.4,1,[],{seme:2,c1:ROSSO,c2:GIALLO,campo:3.1});
  muroLungo(G,.85,0,3.3,4.4,-1,[],{seme:3,c1:ROSSO,c2:GIALLO,campo:3.1,nudo:true});
  /* il cigno ad ali aperte, sulla parete di destra */
  (function(){ var X=.83;
    function f(u,y,o){ return [X-(o||0),2.12+(y-2.4)*.68,-(2.78+(u-2.45)*.68)]; }
    function tri(a,b,c,col,o){ G.tri(f(a[0],a[1],o),f(b[0],b[1],o),f(c[0],c[1],o),col); }
    function ov(u,y,rx,ry,col,o){ for(var k=0;k<18;k++){ var a=k*PI/9, b=(k+1)*PI/9; tri([u,y],[u+rx*Math.cos(a),y+ry*Math.sin(a)],[u+rx*Math.cos(b),y+ry*Math.sin(b)],col,o); } }
    function ret(u0,u1,y0,y1,col,o){ tri([u0,y0],[u1,y0],[u1,y1],col,o); tri([u0,y0],[u1,y1],[u0,y1],col,o); }
    function tratto(a,b,w0,w1,col,o){ var du=b[0]-a[0], dy=b[1]-a[1], l=Math.sqrt(du*du+dy*dy)||1, nu=-dy/l, ny=du/l; tri([a[0]+nu*w0,a[1]+ny*w0],[a[0]-nu*w0,a[1]-ny*w0],[b[0]-nu*w1,b[1]-ny*w1],col,o); tri([a[0]+nu*w0,a[1]+ny*w0],[b[0]-nu*w1,b[1]-ny*w1],[b[0]+nu*w1,b[1]+ny*w1],col,o); }
    ret(1.82,3.08,1.82,3.02,'#e8d6a8',.004); ret(1.88,3.02,1.88,2.96,'#8f3427',.008);
    [-1,1].forEach(function(s){ var k, base=[2.45+s*.04,2.34]; for(k=0;k<6;k++){ var a=.35+k*.2, lun=.52-.035*Math.abs(k-3); var p=[2.45+s*lun*Math.cos(a)*.92,2.34+lun*Math.sin(a)]; tratto(base,[base[0]+(p[0]-base[0])*.82,base[1]+(p[1]-base[1])*.82],.035,.042,k%2?'#e9e2d0':'#f6f1e4',.012+k*.0006); ov(base[0]+(p[0]-base[0])*.82,base[1]+(p[1]-base[1])*.82,.04,.04,k%2?'#e9e2d0':'#f6f1e4',.012+k*.0006); } });
    ov(2.45,2.27,.17,.11,'#f6f1e4',.017); tri([2.6,2.24],[2.72,2.19],[2.58,2.33],'#e9e2d0',.018);
    var collo=[[2.34,2.3],[2.26,2.4],[2.27,2.52],[2.33,2.6],[2.32,2.7],[2.25,2.73]]; for(var j=0;j<collo.length-1;j++){ tratto(collo[j],collo[j+1],.04-j*.004,.036-j*.004,'#f6f1e4',.021); ov(collo[j+1][0],collo[j+1][1],.036-j*.004,.036-j*.004,'#f6f1e4',.022); }
    ov(2.24,2.73,.04,.032,'#f6f1e4',.024); tri([2.22,2.75],[2.13,2.69],[2.23,2.71],'#c8762e',.026); ov(2.23,2.74,.008,.008,'#3a2a20',.028);
    tratto([2.4,2.18],[2.37,2.04],.012,.012,'#b56a2c',.014); tratto([2.52,2.18],[2.54,2.04],.012,.012,'#b56a2c',.014); ret(2.05,2.85,2.0,2.035,'#6f8a4a',.015); })();
  box(G,0,4.4,1.65,2.1,.12,3.5,'#6b4a30',6); for(d=.3;d<3.3;d+=.62) box(G,0,4.24,d,1.7,.17,.16,LEG,6);
  box(G,0,0,3.34,1.7,.035,.22,'#c8bfae',1);
  /* --- l'atrio: d 3,3..12,1 --- */
  var PX=.2, P0=6.1, P1=9.7, PW=1.3;            // la vasca: centro, inizio, fine, mezza larghezza
  battuto(G,-XA,XA,3.3,P0,PAV,5); battuto(G,-XA,XA,P1,12.1,PAV,6); battuto(G,-XA,PX-PW,P0,P1,PAV,8); battuto(G,PX+PW,XA,P0,P1,PAV,9);
  /* impluvio: orlo di marmo a due gradini, acqua bassa */
  [[PX,P0+.14,2*PW,.28],[PX,P1-.14,2*PW,.28],[PX-PW+.14,(P0+P1)/2,.28,P1-P0-.56],[PX+PW-.14,(P0+P1)/2,.28,P1-P0-.56]].forEach(function(q){ box(G,q[0],-.3,q[1],q[2],.42,q[3],MARMO); });
  [[PX,P0+.34,2*PW-.56,.12],[PX,P1-.34,2*PW-.56,.12],[PX-PW+.34,(P0+P1)/2,.12,P1-P0-.8],[PX+PW-.34,(P0+P1)/2,.12,P1-P0-.8]].forEach(function(q){ box(G,q[0],-.3,q[1],q[2],.33,q[3],'#d8d0bd'); });
  box(G,PX,-.3,(P0+P1)/2,2*PW-.5,.2,P1-P0-.5,'#547c80',5);
  /* la lastra col chiusino davanti alla vasca */
  box(G,PX,0,5.45,.62,.02,.55,MARMO); G.cilindro(PX,.02,-5.45,.17,.015,'#77706a',16,.17);
  /* pareti dell'atrio */
  muroLungo(G,-XA,3.3,12.1,HA,1,[[4.3,5.35,2.85],[6.3,9.6,4.3],[10.4,11.3,2.85]],{seme:4});
  muroLungo(G,XA,3.3,12.1,HA,-1,[[4.35,5.3,2.85],[6.15,7.15,2.85],[8.6,9.55,2.85]],{seme:5});
  muroTraverso(G,3.3,-XA,-.85,HA,-1,[[-2.45,-1.55,2.8]],{seme:8}); muroTraverso(G,3.3,.85,XA,HA,-1,[[1.55,2.45,2.8]],{seme:9}); box(G,0,4.4,3.14,1.72,HA-4.4,.3,CREMA);
  camera(G,-4.55,4.85,1.9,1.5,2.95); camera(G,-4.55,10.85,1.9,1.4,2.95); camera(G,4.55,4.85,1.9,1.5,2.95); camera(G,4.55,6.65,1.9,1.5,2.95); camera(G,4.55,9.1,1.9,1.4,2.95);
  /* l'ala a sinistra (ambiente 4) */
  battuto(G,-6.6,-XA,6.3,9.6,PAV2,12);
  muroLungo(G,-6.6,6.3,9.6,4.6,1,[],{seme:10,c1:ROSSO,c2:ROSSO}); muroTraverso(G,9.6,-6.6,-XA-.2,4.6,1,[],{seme:11}); muroTraverso(G,6.3,-6.6,-XA-.2,4.6,-1,[],{seme:12}); box(G,-5,4.6,7.95,3.4,.12,3.3,LEG,6);
  /* il tetto: quattro falde che scendono verso l'apertura (compluvio) */
  var cx0=PX-PW-.05, cx1=PX+PW+.05, c0=P0, c1=P1, hi=HA+.55, lo=HA-.05;
  tettoia(G,[-XA-.2,hi,3.1],[-XA-.2,hi,12.3],[cx0,lo,c1],[cx0,lo,c0],14);
  tettoia(G,[XA+.2,hi,3.1],[XA+.2,hi,12.3],[cx1,lo,c1],[cx1,lo,c0],14);
  tettoia(G,[-XA-.2,hi,3.1],[XA+.2,hi,3.1],[cx1,lo,c0],[cx0,lo,c0],9);
  tettoia(G,[-XA-.2,hi,12.3],[XA+.2,hi,12.3],[cx1,lo,c1],[cx0,lo,c1],9);
  [c0,c1].forEach(function(q){ box(G,0,lo-.34,q,2*XA+.4,.34,.3,LEG2,6); }); [cx0,cx1].forEach(function(q){ box(G,q,lo-.26,(c0+c1)/2,.22,.24,c1-c0,LEG2,6); });
  for(x=cx0+.1;x<cx1;x+=.3){ G.tipo=4; G.cilindro(x,lo-.02,-c1+.02,.085,.14,TEGOLA,7,.06); G.cilindro(x,lo-.02,-c0-.02,.085,.14,TEGOLA,7,.06); G.tipo=0; }
  for(d=c0+.1;d<c1;d+=.3){ G.tipo=4; G.cilindro(cx0,lo-.02,-d,.085,.14,TEGOLA,7,.06); G.cilindro(cx1,lo-.02,-d,.085,.14,TEGOLA,7,.06); G.tipo=0; }
  [-1,1].forEach(function(s){ box(G,s*(XA-.04),HA-.45,7.7,.09,.45,8.8,'#8a5f3c',6); });
  /* --- il fondo dell'atrio: il tablino fra due semicolonne, i due corridoi --- */
  var TX=.3, TW=1.8;
  muroTraverso(G,12.1,-XA,TX-TW,HA,1,[[-2.45,-1.65,2.9]],{seme:13,campo:3.6}); muroTraverso(G,12.1,TX+TW,XA,HA,1,[[2.35,3.15,2.9]],{seme:14,campo:3.6});
  box(G,TX,5.05,12.3,2*TW,HA-5.05+.6,.36,CREMA); dipinta(G,function(u,y,o){ return [TX-TW+u,5.05+y,-(12.11-o)]; },2*TW,HA-5.05+.4,[],{zoccolo:CREMA,c1:CREMA,c2:CREMA,campo:1.2,pianta:CREMA});
  [-1,1].forEach(function(s){ var px=TX+s*(TW+.02); box(G,px,0,12.02,.66,.22,.5,TUFO); scanalata(G,px,11.98,4.72,.27,'#e8dfc8','#c8963f',1.7); box(G,px,4.72,12.02,.74,.26,.56,TUFO); });
  box(G,TX,4.98,12.06,2*TW+.8,.28,.34,LEG,6);
  /* corridoi 9 e 10: stretti, fino al peristilio */
  [[-2.05,-2.5,-1.6],[2.75,2.25,3.2]].forEach(function(c){ battuto(G,c[1],c[2],12.1,17.3,PAV,15,3); muroLungo(G,c[1],12.45,17.3,3.1,1,[],{seme:16,c1:GIALLO,c2:GIALLO,campo:2.3}); muroLungo(G,c[2],12.45,17.3,3.1,-1,[],{seme:17,c1:GIALLO,c2:GIALLO,campo:2.3}); box(G,c[0],3.1,14.7,c[2]-c[1]+.1,.1,5.2,LEG,6); });
  /* --- il tablino: d 12,1..17,3 --- */
  battuto(G,TX-TW,TX+TW,12.1,17.3,'#a79c8d',18,7);
  box(G,TX,0,12.22,2*TW-.3,.02,.2,MARMO);
  [[TX,13.35,2.0,.09],[TX,16.15,2.0,.09],[TX-1,14.75,.09,2.8],[TX+1,14.75,.09,2.8]].forEach(function(q){ box(G,q[0],0,q[1],q[2],.018,q[3],'#4b4440'); });
  muroLungo(G,TX-TW,12.2,17.3,5.1,1,[],{seme:19,zoccolo:NERO,c1:ROSSO,c2:ROSSO,campo:3.4}); muroLungo(G,TX+TW,12.2,17.3,5.1,-1,[],{seme:20,zoccolo:NERO,c1:ROSSO,c2:ROSSO,campo:3.4});
  /* un felino sullo zoccolo nero di sinistra */
  (function(){ var X=TX-TW+.03, c='#c89a58'; function f(u,y){ return [X,y,-u]; } G.quad(f(13.2,.45),f(13.9,.42),f(13.9,.62),f(13.25,.66),c).tri(f(13.9,.5),f(14.15,.72),f(13.88,.66),c).tri(f(13.2,.6),f(12.9,.78),f(13.24,.66),c); [13.28,13.45,13.72,13.86].forEach(function(u,i){ G.quad(f(u,.45),f(u+.06,.45),f(u+(i%2?.1:-.04),.22),f(u+(i%2?.04:-.1),.22),c); }); })();
  box(G,TX,5.1,14.7,2*TW+.2,.12,5.2,'#8a6a48',6); for(x=TX-TW+.45;x<TX+TW;x+=.9) box(G,x,4.96,14.7,.14,.16,5.2,LEG,6); for(d=12.9;d<17.2;d+=.9) box(G,TX,4.98,d,2*TW,.14,.14,LEG,6);
  /* il letto da triclinio di legno e bronzo trovato qui */
  (function(){ var lx=TX-TW+.62, ld=15.35; [-.82,.82].forEach(function(q){ [-.36,.36].forEach(function(w){ G.cilindro(lx+w,0,-(ld+q),.045,.42,'#9a7332',9,.075); G.cilindro(lx+w,.3,-(ld+q),.085,.06,'#c29a4a',9,.085); }); }); box(G,lx,.42,ld,.9,.13,1.95,'#6d4426',6); box(G,lx,.55,ld,.84,.14,1.86,'#9c3f34'); box(G,lx,.69,ld+.7,.66,.16,.4,'#e6d6b0'); box(G,lx-.4,.55,ld+.98,.1,.42,.1,'#c29a4a'); box(G,lx+.4,.55,ld+.98,.1,.42,.1,'#c29a4a'); box(G,lx,.9,ld+.98,.9,.08,.08,'#c29a4a'); })();
  /* la parete sul peristilio: un'apertura larga quanto il tablino */
  muroTraverso(G,17.3,-9.2,TX-TW,5.1,1,[[-2.45,-1.65,2.9]],{seme:22}); muroTraverso(G,17.3,TX+TW,7.2,5.1,1,[[2.35,3.15,2.9],[4.2,5.6,3]],{seme:23}); camera(G,4.9,16.5,1.5,1.4,3);
  box(G,TX,4.3,17.48,2*TW,.8,.36,CREMA); box(G,TX,4.1,17.3,2*TW,.22,.42,LEG,6); [-1,1].forEach(function(s){ box(G,TX+s*(TW-.08),0,17.3,.18,4.1,.4,LEG,6); });
  /* dietro, le facce verso il peristilio */
  muroTraverso(G,17.52,-9.2,TX-TW,5.1,-1,[[-2.45,-1.65,2.9]],{seme:24}); muroTraverso(G,17.52,TX+TW,7.2,5.1,-1,[[2.35,3.15,2.9],[4.2,5.6,3]],{seme:25});
  /* --- il peristilio --- */
  var GX0=-6.1, GX1=5.0, G0=20.8, G1=35.5, XE=-9.2, XW=7.2, SD=38.5;
  battuto(G,XE,XW,17.3,G0+.25,PAV2,30,3); battuto(G,XE,GX0,G0+.25,SD,PAV2,31,1.5); battuto(G,GX1,XW,G0+.25,SD,PAV2,32,1.5); battuto(G,GX0,GX1,G1,SD,PAV2,33,1.5);
  quad(G,P(GX0,0,G0),P(GX1,0,G0),P(GX1,0,G1),P(GX0,0,G1),'#8e7c5a',3);
  muroLungo(G,XE,17.3,SD,5,1,[[23,24.2,3],[27.5,28.7,3],[31.5,34,3.4]],{seme:26}); muroLungo(G,XW,17.3,SD,5,-1,[[24,25.2,3],[30,31.2,3]],{seme:27});
  camera(G,XE-1.3,23.6,1.8,1.6,3.1); camera(G,XE-1.3,28.1,1.8,1.6,3.1); camera(G,XE-1.3,32.7,1.8,2.8,3.5); camera(G,XW+1.3,24.6,1.8,1.6,3.1); camera(G,XW+1.3,30.6,1.8,1.6,3.1);
  /* in fondo: le nicchie; al centro quella del poeta */
  muroTraverso(G,SD,XE,XW,5,1,[],{seme:28,campo:3.2});
  function nicchia(x,w,h,catino,poeta){ var n=14, j, hs=catino?h-w/2:h; box(G,x,0,SD-.12,w+.3,h+.2,.12,'#d9cba8'); box(G,x,.04,SD-.19,w,hs,.05,poeta?'#c89246':ROSSO); box(G,x,.04,SD-.23,w,.95,.04,NERO);
    if(catino) for(j=0;j<n;j++){ var a=j*PI/n, b=(j+1)*PI/n; G.tri(P(x,hs,SD-.22),P(x+w/2*Math.cos(a),hs+w/2*Math.sin(a),SD-.22),P(x+w/2*Math.cos(b),hs+w/2*Math.sin(b),SD-.22),j%2?'#e8e0c8':'#b9a98a'); }
    if(poeta){ var z=SD-.25; var tr=function(a,b,c,col,o){ G.tri(P(x+a[0],a[1],z-(o||0)),P(x+b[0],b[1],z-(o||0)),P(x+c[0],c[1],z-(o||0)),col); };
      var qd=function(a,b,c,e,col,o){ tr(a,b,c,col,o); tr(a,c,e,col,o); }, ov=function(u,y,rx,ry,col,o){ for(var k=0;k<16;k++){ var a=k*PI/8, b=(k+1)*PI/8; tr([u,y],[u+rx*Math.cos(a),y+ry*Math.sin(a)],[u+rx*Math.cos(b),y+ry*Math.sin(b)],col,o); } };
      qd([-.62,.98],[.62,.98],[.62,1.06],[-.62,1.06],'#6f4a2c',.005);
      qd([-.42,1.06],[-.36,1.06],[-.34,2.2],[-.42,2.2],'#7a5433',.01); qd([.02,1.06],[.08,1.06],[.08,1.55],[.02,1.55],'#7a5433',.01); qd([-.42,1.52],[.12,1.52],[.12,1.62],[-.42,1.62],'#8b623a',.015);
      qd([.3,1.06],[.46,1.06],[.42,1.62],[.28,1.68],'#d8ccb0',.02); qd([-.28,1.62],[.34,1.6],[.42,1.78],[-.28,1.86],'#efe7d4',.025);
      qd([-.32,1.64],[.0,1.66],[-.02,2.22],[-.28,2.24],'#efe7d4',.03); tr([-.28,2.2],[-.02,2.18],[.0,1.8],'#d8ccb0',.032);
      qd([-.16,2.1],[-.08,2.1],[.2,1.9],[.14,1.84],'#efe7d4',.035); qd([.14,1.84],[.19,1.9],[.34,2.0],[.3,1.93],'#bd8a62',.036);
      ov(.36,2.05,.09,.11,'#c9a15a',.038); ov(.34,2.07,.018,.022,'#4a3222',.04); ov(.39,2.07,.018,.022,'#4a3222',.04);
      ov(-.12,2.36,.115,.13,'#4a3222',.04); ov(-.095,2.35,.09,.115,'#c99a72',.042); qd([.34,1.0],[.52,1.0],[.5,1.06],[.34,1.08],'#8a5a38',.045); }
    else box(G,x,1.35,SD-.22,.6,.8,.03,'#d9c49a'); }
  nicchia(TX,2.1,3.3,false,true); nicchia(-3,1.7,3.3,true); nicchia(3.6,1.7,3.3,true); nicchia(6,1.2,2.9,false);
  /* colonne: 5 sui lati corti, 7 sui lunghi */
  var XN=[GX0,-3.7,-1.55,2.25,GX1], XS=[GX0,-3.35,-.9,2.3,GX1];
  XN.forEach(function(x){ scanalata(G,x,G0,3.75,.24,BIANCO,'#cfc4ae',1.15); }); XS.forEach(function(x){ scanalata(G,x,G1,3.75,.24,BIANCO,'#cfc4ae',1.15); });
  for(k=1;k<6;k++){ d=G0+k*(G1-G0)/6; scanalata(G,GX0,d,3.75,.24,BIANCO,'#cfc4ae',1.15); scanalata(G,GX1,d,3.75,.24,BIANCO,'#cfc4ae',1.15); }
  /* muretto dipinto fra le colonne, aperto davanti al tablino */
  function muretto(x0,x1,d0,d1){ var lungo=Math.abs(x1-x0)>Math.abs(d1-d0), j, L=lungo?x1-x0:d1-d0; box(G,(x0+x1)/2,0,(d0+d1)/2,lungo?L:.2,1.0,lungo?.2:L,'#4a3b36'); box(G,(x0+x1)/2,1.0,(d0+d1)/2,lungo?L:.28,.08,lungo?.28:L,'#cbbd9c');
    for(j=.2;j<L-.1;j+=.34){ var h=.35+.3*R(), k2; for(k2=-1;k2<2;k2++){ var w=k2*.11; if(lungo) G.tri(P(x0+j-.02,.1,d0-.106),P(x0+j+.02,.1,d0-.106),P(x0+j+w,h-Math.abs(w),d0-.106),R()<.5?'#6f8a4a':'#8b9a52'); else { var sx=x0<0?.106:-.106; G.tri(P(x0+sx,.1,d0+j-.02),P(x0+sx,.1,d0+j+.02),P(x0+sx,h-Math.abs(w),d0+j+w),R()<.5?'#6f8a4a':'#8b9a52'); } } if(R()<.25) box(G,lungo?x0+j:x0+(x0<0?.11:-.11),h,lungo?d0-.11:d0+j,.05,.05,.02,'#b8543c'); } }
  muretto(GX0,-.1,G0,G0); muretto(1.85,GX1,G0,G0); muretto(GX0,GX1,G1,G1); muretto(GX0,GX0,G0,G1); muretto(GX1,GX1,G0,G1);
  /* architravi e tetti dei portici */
  [G0,G1].forEach(function(q){ box(G,(GX0+GX1)/2,3.75,q,GX1-GX0+.6,.36,.4,CREMA); box(G,(GX0+GX1)/2,3.93,q,GX1-GX0+.66,.07,.44,ROSSO); });
  [GX0,GX1].forEach(function(q){ box(G,q,3.75,(G0+G1)/2,.4,.36,G1-G0,CREMA); box(G,q,3.93,(G0+G1)/2,.44,.07,G1-G0,ROSSO); });
  tettoia(G,[XE,5.0,17.5],[XW,5.0,17.5],[GX1+.5,4.12,G0+.45],[GX0-.5,4.12,G0+.45],30);
  tettoia(G,[XE,5.0,SD],[XW,5.0,SD],[GX1+.5,4.12,G1-.45],[GX0-.5,4.12,G1-.45],30);
  tettoia(G,[XE,5.0,17.5],[XE,5.0,SD],[GX0-.45,4.12,G1],[GX0-.45,4.12,G0],34);
  tettoia(G,[XW,5.0,17.5],[XW,5.0,SD],[GX1+.45,4.12,G1],[GX1+.45,4.12,G0],34);
  /* le tegole viste dal giardino, sul lato in fondo e sui lati */
  function tegole(a,b,c,e,n){ var j; quad(G,P(a[0],a[1]+.12,a[2]),P(b[0],b[1]+.12,b[2]),P(c[0],c[1]+.12,c[2]),P(e[0],e[1]+.12,e[2]),TEGOLA,4); var Pn=new PL.Penna(G,new T.Matrix4(),6); for(j=0;j<=n;j++){ var f=j/n; G.tipo=4; Pn.arto(PL.v3(a[0]+(b[0]-a[0])*f,a[1]+.17,-(a[2]+(b[2]-a[2])*f)),PL.v3(e[0]+(c[0]-e[0])*f,e[1]+.17,-(e[2]+(c[2]-e[2])*f)),.07,.07,'#8f5240',true); G.tipo=0; } }
  tegole([XE,5.0,SD],[XW,5.0,SD],[GX1+.5,4.12,G1-.45],[GX0-.5,4.12,G1-.45],40);
  /* il pozzo di terracotta, nel portico nord a ovest */
  G.cilindro(3.0,0,-(G0-.42),.34,.62,'#b06a45',16,.3); G.cilindro(3.0,.62,-(G0-.42),.37,.08,'#c07a52',16,.37); G.cilindro(3.0,.7,-(G0-.42),.25,.005,'#3b2e28',16,.25);
  /* il giardino: siepi di bosso a riquadri, quattro coni, la vaschetta */
  var mx=(GX0+GX1)/2+.55, md=28.4;
  [[GX0+1,GX1-1,22.1],[GX0+1,GX1-1,34.3]].forEach(function(q,i){ bosso(G,(q[0]+mx-.9)/2,q[2],mx-.9-q[0],.55,.42,40+i); bosso(G,(mx+.9+q[1])/2,q[2],q[1]-mx-.9,.55,.42,42+i); });
  [GX0+1,GX1-1].forEach(function(x,i){ bosso(G,x,28.2,.55,12.8,.42,44+i); });
  [[mx-2.3,24.9],[mx+2.3,24.9],[mx-2.3,31.8],[mx+2.3,31.8]].forEach(function(q,i){ bosso(G,q[0],q[1]-1.25,2.2,.4,.36,50+i); bosso(G,q[0],q[1]+1.25,2.2,.4,.36,54+i); cono(G,q[0],q[1],1.55,.62,60+i); });
  box(G,mx,0,30.2,1.5,.34,1.5,MARMO); box(G,mx,.3,30.2,1.15,.06,1.15,'#547c80',5);
  quad(G,P(mx-.75,.015,G0+.4),P(mx+.75,.015,G0+.4),P(mx+.75,.015,29),P(mx-.75,.015,29),'#b8a988',3);
  /* oltre il muro di fondo: un tetto e le chiome di un giardino vicino */
  box(G,0,0,41.5,26,4.6,.4,'#cdbb94'); tegole([-13,6.4,44],[13,6.4,44],[13,4.6,41.2],[-13,4.6,41.2],50);
  return G; }

/* persone: tre in tutta la casa */
function uomo(G,o){ return PL.uomo(G,Object.assign({fine:14,y:0},o)); }
function gente(G,quale){
  /* una schiava con l'anfora fra le braccia, nell'atrio */
  var a={x:-2.05,z:-10.3,ry:-PI/2+.85,posa:'porta',alto:1.6,donna:true,veste:'#b5654a',lunga:true,nudegambe:false,maniche:true,capelli:'#3b2a1c'};
  var u=uomo(G,a), m=u.mani[0].clone().add(u.mani[1]).multiplyScalar(.5).applyMatrix4(u.M);
  var rv=Math.max(.17,u.mani[0].clone().applyMatrix4(u.M).distanceTo(u.mani[1].clone().applyMatrix4(u.M))/2-.025);      // il ventre dell'anfora arriva alle mani
  G.cilindro(m.x,m.y-.3,m.z,.07,.14,'#b9733f',14,rv); G.cilindro(m.x,m.y-.16,m.z,rv,.24,'#b9733f',14,rv*.84); G.cilindro(m.x,m.y+.08,m.z,rv*.84,.1,'#b9733f',14,.065); G.cilindro(m.x,m.y+.18,m.z,.055,.14,'#b9733f',10,.075);
  /* il padrone in toga davanti al tablino, che parla */
  uomo(G,{x:1.55,z:-13.3,ry:-PI/2-.65,posa:'parla',alto:1.72,veste:'#efe7d4',lunga:true,nudegambe:false,manto:'#e4d9bf',clamide:true,capelli:'#5a4636'});
  /* un servo fermo nel portico, rivolto al giardino */
  uomo(G,{x:-.75,z:-19.9,ry:.65,posa:'fermo',alto:1.7,veste:'#cdb98d',capelli:'#3a2a1f',scarpe:'#7a5434',piede:.7}); }

/* le tre soste: d del visitatore, angolo di campo, orizzonte */
var SOSTE=[{d:.55,fov:64,ov:52,oriz:.56,orizV:.55,y:1.68},{d:5.0,fov:76,ov:58,oriz:.56,orizV:.54,y:1.68},{d:15.3,fov:70,ov:54,oriz:.55,orizV:.53,y:1.68}];
function tavola(k,tel){ var s=SOSTE[k], G=casa(); gente(G,k); var g=new T.Group(); g.add(G.maglia()); (G.extra||[]).forEach(function(e){ g.add(e); });
  var L=tel?810:1600, A=tel?1080:1066, p={x:0,y:s.y,z:-s.d,fov:tel?s.ov:s.fov,oriz:tel?s.orizV:s.oriz};
  var luci=[{x:0,y:3.4,z:-1.6,col:'#ffdfb4',f:.22,d:6},{x:-1.6,y:3.8,z:-4.8,col:'#ffe6c2',f:.3,d:9},{x:1.8,y:3.6,z:-10.8,col:'#ffe6c2',f:.28,d:8},{x:-5,y:3.4,z:-7.9,col:'#ffd9a8',f:.25,d:5},{x:.3,y:3.6,z:-14.6,col:'#ffe0b4',f:.32,d:6},{x:0,y:3.2,z:-19,col:'#fff0d4',f:.2,d:12}];
  return {gruppo:g,L:L,A:A,vista:{cx:0,cz:-19,w:40,p:p},opzioni:{nb:.02,raggio:27,ombra:4096,sole:SOLE,csole:[1.2,1.05,.84],ccielo:[.82,.9,1.04],isole:1.65,icielo:1.5,amb:.42,espo:k===1?1.24:1.12,fuochi:luci,dopo:function(cv,r,sc,cam){ return finisci(cv,r,sc,cam,p,L,A,k,tel); }}}; }
/* dopo la ripresa: il cielo dietro le aperture e il raggio di sole dal tetto, nascosto da cio' che gli sta davanti */
function finisci(cv,r,sc,cam,p,L,A,k,tel){
  var g=cv.getContext('2d'), gr=g.createLinearGradient(0,0,0,A*p.oriz); gr.addColorStop(0,'#7fa9cf'); gr.addColorStop(.6,'#b9d2e0'); gr.addColorStop(1,'#eee7d3');
  g.globalCompositeOperation='destination-over'; g.fillStyle=gr; g.fillRect(0,0,L,A); g.globalCompositeOperation='source-over';
  if(k<2){ cam.setViewOffset(L,A,0,(.5-p.oriz)*A,L,A); r.setRenderTarget(null); r.setClearColor(0,0); r.clear();
    var buio=new T.MeshBasicMaterial({colorWrite:false,side:T.DoubleSide}); sc.overrideMaterial=buio; var luci=[]; r.render(sc,cam); sc.overrideMaterial=null;
    var pos=[], col=[], s=SOLE, t=6.55/s[1], dx=-s[0]*t, dz=-s[2]*t, q=[[-1.0,6.1],[1.45,6.1],[1.45,9.7],[-1.0,9.7]];
    for(var i=0;i<4;i++){ var a=q[i], b=q[(i+1)%4], A0=[a[0],6.55,-a[1]], B0=[b[0],6.55,-b[1]], B1=[b[0]+dx,0,-b[1]+dz], A1=[a[0]+dx,0,-a[1]+dz];
      [[A0,1],[B0,1],[B1,.45],[A0,1],[B1,.45],[A1,.45]].forEach(function(v){ pos.push.apply(pos,v[0]); col.push(.085*v[1],.068*v[1],.038*v[1]); }); }
    var ge=new T.BufferGeometry(); ge.setAttribute('position',new T.Float32BufferAttribute(pos,3)); ge.setAttribute('color',new T.Float32BufferAttribute(col,3));
    var fascio=new T.Scene(); fascio.add(new T.Mesh(ge,new T.MeshBasicMaterial({vertexColors:true,blending:T.AdditiveBlending,transparent:true,depthWrite:false,side:T.DoubleSide})));
    r.autoClear=false; r.render(fascio,cam); r.autoClear=true;
    g.globalCompositeOperation='screen'; g.drawImage(r.domElement,0,0); g.globalCompositeOperation='source-over'; }
  return cv; }
var Q={}; [0,1,2].forEach(function(k){ Q['dm'+(k+1)]=function(){ return tavola(k,false); }; Q['dm'+(k+1)+'_v']=function(){ return tavola(k,true); }; });
PL.opere.domus={quadri:Q,soste:SOSTE};
PL.scala=.14; PL.pietra=3; PL.tegola=3; PL.malta=1.1; PL.dritto=true;
})();
