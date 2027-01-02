/* Costantinopoli, scene da vicino con le figure nuove (corpi.js). Tutto schema: vesti, pose e numeri sono di fantasia dove la scheda non dice altro. Metri; la figura guarda verso +x. */
(function(){ var S=PL.Solidi, dado=PL.dado, V=PL.v3, PI=Math.PI, T=THREE, sin=Math.sin, cos=Math.cos;
function esci(G,vista,o,altro){ var g=new T.Group(); g.add(G.maglia()); (altro||[]).forEach(function(m){ g.add(m); }); (G.fumi||[]).forEach(function(m){ g.add(m); }); return {gruppo:g,vista:vista,opzioni:Object.assign({nb:.03,raggio:40,sole:[-.62,.55,.55],csole:[1.25,1.0,.78],ccielo:[.6,.7,.9],isole:1.2,icielo:.95,amb:.24,espo:1.05,ombra:4096},o||{}),L:1500,A:1000}; }
function gira(r,a){ var h=new T.Group(); r.gruppo.rotation.y=a; h.add(r.gruppo); r.gruppo=h; var cx=r.vista.cx, cz=r.vista.cz; r.vista=Object.assign({},r.vista,{cx:cx*cos(a)+cz*sin(a),cz:-cx*sin(a)+cz*cos(a)}); return r; }
function copie(fa,n){ var l=[]; for(var i=0;i<n;i++){ var G=new S(); fa(G,i); l.push(G.maglia()); } return l; }
function metti(m,x,y,z,ry,s){ var c=m.clone(); c.position.set(x,y,z); c.rotation.y=ry||0; if(s) c.scale.set(s,s,s); return c; }
function uo(G,x,z,ry,posa,o){ return PL.uomo(G,Object.assign({x:x,z:z,y:0,ry:ry,posa:posa||'fermo',fine:14},o||{})); }
var BLU='#2f5fa8', VER='#3d8a4a', PELLE=['#d9b48f','#c99a72','#b58259','#e2c2a0'], CAP=['#2a1c14','#4a3323','#6b4a2c','#1f1814','#8a7a68'];
function fz(R,a){ return a[Math.floor(R()*a.length)]; }
function sabbia(G,x0,x1,z0,z1,y){ G.tipo=3; G.scatola((x0+x1)/2,(y||0)-.4,(z0+z1)/2,x1-x0,.4,z1-z0,0,'#cdb88a'); G.tipo=0; }
/* gradinata a gradoni con la folla a copie */
function gradinata(G,o){ var R=dado(o.seme||3), t, x; G.tipo=1;
  for(t=0;t<o.n;t++){ var z=o.z0-t*o.dz*o.s, y=t*o.dy; G.scatola(0,y-.2,z,o.W,o.dy+.2,o.dz+.05,0,t%2?'#d8cdb4':'#ddd2ba'); }
  G.scatola(0,-.2,o.z0+o.dz,o.W,o.n*o.dy*.4,.6,0,'#c9bb9a'); G.tipo=0; }
function folla(G,o){ var R=dado(o.seme||4), fa=copie(function(g,k){ PL.uomo(g,{x:0,z:0,y:0,ry:0,posa:'siede',fine:6,alto:1.55+R()*.25,veste:k%3===0?(o.parte==='V'?VER:BLU):fz(R,o.cols),capelli:fz(R,CAP),donna:k%7===0,velo:k%7===0?'#e8dfcc':null}); },10), l=[], t, x;
  for(t=0;t<o.n;t++){ var z=o.z0-t*o.dz*o.s, y=t*o.dy+.02; for(x=o.x0;x<o.x1;x+=o.p){ if(R()<.12) continue; l.push(metti(fa[Math.floor(R()*10)],x+(R()-.5)*.25,y,z+.25,PI/2*(0)+PI/2+(R()-.5)*.3)); } } return l; }
/* ===================== NIKA ===================== */
function rr(G,pts,col){}
function obelisco(G,x,z){ PL.scala=.4; G.tipo=1; G.scatola(x,0,z,5.4,1.1,5.4,0,'#cbbfa3'); G.scatola(x,1.1,z,4.2,3.3,4.2,0,'#d6cab0'); G.scatola(x,4.4,z,3.2,.8,3.2,0,'#b4a384'); G.tipo=0;
  var r0=1.15, r1=.7, h=13.2, m=new T.Matrix4().makeTranslation(x,5.2+h/2,z).multiply(new T.Matrix4().makeRotationY(PI/4)); var go=new T.CylinderGeometry(r1*1.4142,r0*1.4142,h,4,1,true).toNonIndexed(); go.computeVertexNormals(); G.geo(go,m,'#b98f82');
  m=new T.Matrix4().makeTranslation(x,5.2+h+.6,z).multiply(new T.Matrix4().makeRotationY(PI/4)); G.geo(new T.ConeGeometry(r1*1.4142,1.2,4),m,'#c9a094');
  /* facce incise a righe leggere (geroglifici: solo una trama) */
  var R=dado(7), i, j; [[0,1],[1,0],[0,-1],[-1,0]].forEach(function(f){ for(i=0;i<3;i++) for(j=0;j<22;j++){ if(R()<.2) continue; var t=(5.8+j*.58-5.2)/h, w=r0+(r1-r0)*t, u=(i-1)*w*.52, hw=.1+R()*.14, hh=.16+R()*.2, px=x+f[0]*(w+.03)+f[1]*u, pz=z+f[1]*(w+.03)-f[0]*u*(-1)*(-1); G.scatola(px,5.8+j*.58,pz,f[0]?.05:hw,hh,f[1]?.05:hw,0,'#9a7567'); } }); }
function serpente(G,x,z){ G.tipo=1; G.cilindro(x,0,z,1.1,.7,'#cbbfa3',14); G.tipo=0; var P=new PL.Penna(G,new T.Matrix4(),8), i, k;
  for(k=0;k<3;k++){ var pr=null; for(i=0;i<=40;i++){ var f=i/40, r=.62*(1-.55*f)+.1, a=f*PI*5+k*2.0944, q=V(x+cos(a)*r*.7,.7+f*5.3,z+sin(a)*r*.7); if(pr) P.arto(pr,q,.2*(1-.4*f),.2*(1-.4*f),'#8a7330',true); pr=q; } var a2=PI*5+k*2.0944; P.ell(V(x+cos(a2)*.35,6.3,z+sin(a2)*.35),[.22,.15,.15],'#8a7330',[0,-a2,0]); } }
function nika(v){ var G=new S(), R=dado(61), i, k; PL.scala=.4;
  sabbia(G,-80,80,-40,40);
  /* gradinate ripide con la gente, in fondo e tagliate dal bordo */
  var dz=1.25, dy=1.25, z0=-9, nT=7; G.tipo=1; for(i=0;i<nT;i++){ G.scatola(0,i*dy-.2,z0-i*dz,150,dy+.2,dz+.05,0,i%2?'#d6cbb0':'#dcd1b8'); } G.tipo=1; G.scatola(0,nT*dy-.2,z0-nT*dz-.8,150,3.4,1.6,0,'#cdbf9f'); for(i=-20;i<=20;i++) G.cilindro(i*3.2,nT*dy+3,z0-nT*dz-.5,.3,2.2,'#e6dcc6',9); G.tipo=0;
  G.tipo=1; G.scatola(0,0,-3.2,150,.95,3,0,'#d2c6a8'); G.scatola(0,.95,-3.2,150,.2,3.4,0,'#bfae86'); G.tipo=0;
  obelisco(G,-4.4,-3.2); serpente(G,5.4,-3.2); G.tipo=1; G.scatola(17,.95,-3.2,2.2,2.4,2.2,0,'#d8ccb0'); G.cilindro(17,3.35,-3.2,.8,2,'#c9ab5a',10); G.tipo=0;
  var cols=['#c9b896','#a8553a','#d8cdb0','#7d8a5a','#b98a52','#8a6a4a','#e0d2b2','#9a4a3a','#6a7f45','#3f6aa8','#3d8a4a'];
  var fa=copie(function(g,kk){ PL.uomo(g,{x:0,z:0,y:0,ry:0,posa:['fermo','parla','fermo','lancia'][kk%4],fine:8,ritocca:kk%3===0?{Bd:[150,20,20],Bs:[40,14,50]}:undefined,alto:1.55+(kk%5)*.06,veste:cols[kk%cols.length],calzoni:'#6b5a42',capelli:CAP[kk%5],donna:kk%6===2,lunga:kk%6===2?1:0,velo:kk%6===2?'#e8dfcc':null,barba:kk%4===3?1:0}); },16), fl=[];
  for(i=0;i<nT;i++){ for(var x=-12;x<13;x+=.95){ if(R()<.1) continue; var kk=Math.floor(R()*16); fl.push(metti(fa[kk],x+(R()-.5)*.3,(i+1)*dy+.02,z0-i*dz+.3,-PI/2*(0)+PI/2*(-1)*(-1)*(0)+(-PI/2)*-1*-1+(R()-.5)*.35)); } }
  /* ry di chi guarda verso la camera: +z => -PI/2 */
  /* primo piano: gente che fugge verso di noi */
  var gr=[[-2.6,9.2,-1.5,'corre2',VER,1.8],[3.4,9.8,-1.3,'corre',BLU,1.76],[-7,8.2,-1.2,'corre',VER,1.7],[7,8,-1.6,'corre2',BLU,1.78],[-4.2,5.2,-1.2,'corre',BLU,1.78],[-.6,4.2,-1.9,'corre2',VER,1.7],[3.6,5.6,-1.0,'corre',VER,1.82],[1.2,7.4,-1.6,'carponi',BLU,1.7],[-7.4,3.6,-1.6,'corre2',BLU,1.74],[6.6,2.6,-1.9,'corre',BLU,1.74],[-2.4,1,-1.4,'corre2',VER,1.76],[8.6,5,-1.4,'corre2',VER,1.68]];
  gr.forEach(function(q,j){ uo(G,q[0],q[1],q[2],q[3],{veste:q[4],calzoni:j%2?'#6b5a42':'#d8cdb0',capelli:CAP[j%5],barba:j%3?0:1,alto:q[5],fine:14,orlo:j%2?'#d9b04c':null}); });
  uo(G,-5.6,6.4,-1.7,'corre2',{lunga:1,donna:true,velo:'#e2d6b8',veste:'#a8553a',fine:14,alto:1.62}); uo(G,-4.6,6.8,-1.5,'corre',{bimbo:true,alto:1.05,veste:'#d8c28a',fine:14});
  uo(G,10.4,3.2,-1.2,'corre2',{lunga:1,donna:true,velo:'#7a4a6a',veste:'#c9b38f',fine:14,alto:1.62});
  /* soldati: a cavallo dietro la fuga, fanti ai due lati */
  var RO={veste:'#a8322a',calzoni:'#6b5238',corazza:'#9aa0a2',elmo:'#b9bfc2',cresta:'#c9a23e',lancia:true,scudo:{col:'#a8322a',bordo:'#e6cb84'},fine:14}, ER={veste:'#6a7f45',calzoni:'#5b4a35',capelli:'#b08040',lunghi:1,barba:1,corazza:'#8a8a6a',elmo:'#a8a8a0',lancia:true,scudo:{tondo:1,col:'#e08a35',bordo:'#3c4a2c'},fine:14};
  PL.cavaliere(G,{x:-5.8,z:-.6,y:0,ry:-.9,passo:0,andatura:'passo',fase:.3,lancia:true,corazza:'#b9a26a',veste:'#a8322a',manto:'#a3241f',elmo:'#d5d0b8',cresta:'#c22f24',cavallo:{col:'#6a4a30',fine:12,pettorale:'#c9a23e'},fine:14});
  PL.cavaliere(G,{x:-1.4,z:-1.2,y:0,ry:-1.3,passo:0,andatura:'passo',fase:.7,lancia:true,corazza:'#9aa0a2',veste:'#a8322a',elmo:'#b9bfc2',cavallo:{col:'#d8cdb4',fine:12},fine:14});
  PL.cavaliere(G,{x:4.4,z:-.4,y:0,ry:-1.9,passo:0,andatura:'passo',fase:.1,lancia:true,corazza:'#8a8a6a',veste:'#6a7f45',manto:'#3c5a2c',elmo:'#a8a8a0',cavallo:{col:'#3a2a20',fine:12},fine:14});
  [[-8.8,1.2],[-8.2,3.5],[-9.6,5.6]].forEach(function(q,j){ uo(G,q[0],q[1],-.5-.2*j,j===1?'colpisce':'passo1',Object.assign({alto:1.8},RO)); });
  [[10.4,.6],[11,2.2],[9.6,4.4]].forEach(function(q,j){ uo(G,q[0],q[1],-PI+.8+.2*j,j===1?'colpisce':'passo2',Object.assign({alto:1.78},ER)); });
  /* panno e stendardo dei Verdi caduti, tagliati dal bordo */
  G.tipo=6; G.cilindro(-11.4,.1,6.4,.06,4.4,'#5a3a20',6); G.tipo=0; G.quad([-11.4,4.2,6.4],[-9.6,3.9,6.4],[-9.6,2.7,6.4],[-11.4,2.9,6.4],VER); G.quad([-11.4,2.9,6.4],[-9.6,2.7,6.4],[-9.6,3.9,6.4],[-11.4,4.2,6.4],VER);
  return esci(G,{cx:0,cz:v?.2:.6,w:v?9.6:14.5,el:17,y:2.8,D:900},{raggio:v?20:26,nb:.015,sole:[-.55,.5,.62]},fl); }
/* ===================== FUOCO GRECO ===================== */
function mare2(G,o){ var p=o.p||.5, a=new T.Color(o.a).convertSRGBToLinear(), b=new T.Color(o.b).convertSRGBToLinear(), nx=Math.round((o.x1-o.x0)/p), nz=Math.round((o.z1-o.z0)/p), N=[], i, j, k=o.k||.06;
  function H(x,z){ return k*(Math.sin(x*.55+z*.31)+.6*Math.sin(x*.23-z*.47+1)+.35*Math.sin(x*1.3+z*1.1)); }
  for(i=0;i<=nx;i++) for(j=0;j<=nz;j++){ var x=o.x0+i*p, z=o.z0+j*p, h=H(x,z), f=Math.max(0,Math.min(1,.5+h/k*.28+.2*Math.sin(x*.05+z*.07))), c=a.clone().lerp(b,f), n=V(H(x-.05,z)-H(x+.05,z),.1,H(x,z-.05)-H(x,z+.05)).normalize(); N.push([x,h,z,n.x,n.y,n.z,c.r,c.g,c.b]); }
  function m(q){ G.p.push(q[0],q[1],q[2]); G.n.push(q[3],q[4],q[5]); G.c.push(q[6],q[7],q[8]); G.t.push(0); }
  for(i=0;i<nx;i++) for(j=0;j<nz;j++){ var A=N[i*(nz+1)+j],B=N[i*(nz+1)+j+1],C=N[(i+1)*(nz+1)+j+1],D=N[(i+1)*(nz+1)+j]; m(A);m(B);m(C);m(A);m(C);m(D); } }
var FTX=[]; function texFiamma(v){ if(FTX[v]) return FTX[v]; var W=128, H=256, c=document.createElement('canvas'); c.width=W; c.height=H; var g=c.getContext('2d'), sd=v*7.31+1, rn=function(){ sd=(sd*9301+49297)%233280; return sd/233280; };
  function forma(sc,dx,top){ var pts=[], n=14, i; for(i=0;i<=n;i++){ var t=i/n, w=Math.sin(Math.PI*Math.pow(t,.72))*W*.42*sc*(1-.28*t); pts.push([W/2+dx*t*t+Math.sin(t*5+v*2)*6*t,H-6-t*(H-14)*top,w]); } g.beginPath(); for(i=0;i<=n;i++) g.lineTo(pts[i][0]+pts[i][2],pts[i][1]); for(i=n;i>=0;i--) g.lineTo(pts[i][0]-pts[i][2]*(1+.1*Math.sin(i*2+v)),pts[i][1]); g.closePath(); }
  var cols=[['rgba(70,12,6,0)','rgba(150,30,10,.8)','rgba(196,44,14,1)',1,0,1],['rgba(200,70,14,0)','rgba(232,100,20,.95)','rgba(244,120,26,1)',.8,-4,.86],['rgba(255,170,50,0)','rgba(255,196,64,.9)','rgba(255,206,84,1)',.56,-6,.6],['rgba(255,244,200,0)','rgba(255,240,180,.7)','rgba(255,250,224,1)',.3,-8,.34]];
  cols.forEach(function(q,k){ var gr=g.createLinearGradient(0,H,0,0); gr.addColorStop(0,q[2]); gr.addColorStop(.5,q[1]); gr.addColorStop(1,q[0]); g.fillStyle=gr; forma(q[3],(v%2?1:-1)*(10+k*4),q[5]); g.fill(); });
  return FTX[v]=new T.CanvasTexture(c); }
function fiamme(G,x,y,z,h,R,k){ (G.fumi=G.fumi||[]); var i, n=Math.round(12*(k||1));
  for(i=0;i<n;i++){ var a=R()*6.28, d=R()*h*.34, hh=h*(.4+R()*.85), ww=hh*(.26+R()*.14), m=new T.SpriteMaterial({map:texFiamma(i%4),transparent:true,depthWrite:false,opacity:.96}), sp=new T.Sprite(m); sp.position.set(x+cos(a)*d,y+hh*.5,z+sin(a)*d*.6+.05*i/n); sp.scale.set(ww,hh,1); m.rotation=(R()-.5)*.22; G.fumi.push(sp); } }
var TXF=null; function texF(){ if(TXF) return TXF; var c=document.createElement('canvas'); c.width=c.height=64; var g=c.getContext('2d'), r=g.createRadialGradient(32,32,0,32,32,32); r.addColorStop(0,'rgba(255,255,255,.9)'); r.addColorStop(.5,'rgba(255,255,255,.4)'); r.addColorStop(1,'rgba(255,255,255,0)'); g.fillStyle=r; g.fillRect(0,0,64,64); return TXF=new T.CanvasTexture(c); }
function sprite(G,x,y,z,r,col,op){ (G.fumi=G.fumi||[]); var m=new T.SpriteMaterial({map:texF(),color:new T.Color(col).convertSRGBToLinear(),opacity:op,transparent:true,depthWrite:false}), sp=new T.Sprite(m); sp.position.set(x,y,z); sp.scale.set(r*2,r*2,1); G.fumi.push(sp); }
function fumoS(G,x,y,z,n,R,k){ for(var i=0;i<n;i++){ var f=i/n, r=(.8+f*3.2)*k, col=['#8d8883','#9d9893','#aca7a2','#bab5b0'][Math.min(3,Math.floor(f*4))]; sprite(G,x+f*f*4*k+(R()-.5)*1.6*k,y+f*8.5*k+R()*.4,z+(R()-.5)*1.4,r*(.7+R()*.6),col,.75*(1-f*.45)); } }
function catena(G){ var P=new PL.Penna(G,new T.Matrix4(),6), i, x, z=-20, px=null; for(i=0;i<34;i++){ x=-66+i*4; P.arto(V(x,.22,z),V(x+2.9,.22,z),.34,.34,'#5a3a20'); P.arto(V(x+2.9,.3,z),V(x+4,.3,z),.04,.04,'#2a2622',true); } }
function fuocoGreco(v){ var G=new S(), R=dado(81), i; PL.scala=.4; G.tipo=0;
  mare2(G,{x0:-90,x1:90,z0:-60,z1:75,p:.5,k:.07,a:'#2b6478',b:'#4a8a98'});
  var RO={scafo:'#7d3a28',fascia:'#e3b85a',vela:'#f6ecd6',segno:'#b5281f',drappo:'#c22f24',tenda:'#c23a2c',bordo:'#54251a'}, AR={scafo:'#4a4034',fascia:'#c9a34e',vela:'#d8c9a0',drappo:'#2f6a3a',tenda:'#5a7a3a',bordo:'#2b2418',poppa:'#33402e'};
  var N=PL.galea(G,{x:-6,z:3,y:.2,ry:.06,becc:-.02,rollio:.02,col:RO,fine:12,vela:false,remi:'giu'});
  var A1=PL.galea(G,{x:17.5,z:-3,y:.1,ry:PI+.14,col:AR,fine:11,vela:false,remi:'giu'}), A2=PL.galea(G,{x:13,z:-13,y:.1,ry:PI-.2,col:AR,fine:9,vela:false,remi:false,rollio:.04});
  PL.galea(G,{x:-30,z:-14,ry:.2,col:RO,fine:6,vela:true}); PL.galea(G,{x:44,z:-12,ry:PI+.2,col:AR,fine:6,vela:true});
  function su(n,q,o,pose,ry,ex){ var p=n.su(q[0],q[1]); return PL.uomo(G,Object.assign({x:p.x,y:p.y,z:p.z,ry:ry,posa:pose,alto:1.8,fine:14},o,ex||{})); }
  var RR={veste:'#a8322a',calzoni:'#6b5238',corazza:'#9aa0a2',elmo:'#b9bfc2',cresta:'#c9a23e',scudo:{col:'#a8322a',bordo:'#e6cb84'}}, ar={veste:'#d8cdb0',calzoni:'#8a6a4a',capelli:'#2a1c14',barba:1,lunghi:1};
  su(N,[6.8,.55],{veste:'#efe6d2',calzoni:'#6b5238',capelli:'#4a3323',barba:1},'spinge',0); su(N,[5.6,-.6],RR,'colpisce',0,{lancia:null}); su(N,[3.4,.6],RR,'lancia',0,{lancia:true}); su(N,[1.8,-.7],RR,'lancia',0,{lancia:true}); su(N,[-.8,.4],{veste:'#6a7f45',calzoni:'#6b5238',capelli:'#4a3323'},'porta',0); su(N,[-3.5,-.5],RR,'arco',0,{arco:1}); su(N,[-6.5,.2],{veste:'#efe6d2',orlo:'#c22f24',corazza:'#b9a26a',manto:'#a3241f',elmo:'#d5d0b8',cresta:'#c22f24',spada:true},'parla',-.3,{alto:1.9});
  var P=new PL.Penna(G,new T.Matrix4(),9), s0=N.su(8.6,0), s1=N.su(11.6,0); P.arto(V(s0.x,s0.y+2.2,s0.z),V(s1.x,s1.y+2.9,s1.z),.2,.3,'#b98a3a'); P.ell(V(s1.x+.1,s1.y+3,s1.z),[.36,.3,.3],'#d9a64a');
  /* getto: sprite che si allargano dal sifone, giallo chiaro, arancio, poi fumo grigio chiaro */
  var gx=s1.x+.3, gy=s1.y+3, gz=s1.z, tp=A1.su(8.5,0), ex=tp.x, ey=tp.y+2.6, ez=tp.z, nS=110;
  for(i=0;i<nS;i++){ var f=i/nS, x=gx+(ex-gx)*f*1.05+(R()-.5)*.25*f, y=gy+(ey-gy)*f+sin(f*PI)*.9+(R()-.5)*.2*f, z=gz+(ez-gz)*f, r=.1+f*.5+R()*.07, col=f<.2?'#fff2b0':(f<.5?'#ffc83c':(f<.85?'#ff8a1c':'#d6501a')); sprite(G,x,y,z,r,col,.95); }
  for(i=0;i<14;i++){ var f2=1+i*.05; sprite(G,ex+i*.4,ey+.5+i*.3,ez,.9+i*.14,'#a9a49f',.4*(1-i/16)); }
  [[A1,[7,0],2.2],[A1,[3,-.5],2],[A1,[-1,.4],1.8],[A1,[-5,.2],1.6],[A2,[3,0],2],[A2,[-2,.5],1.7]].forEach(function(q){ var p=q[0].su(q[1][0],q[1][1]); fiamme(G,p.x,p.y+.6,p.z,q[2],R,1); });
  var p1=A1.su(1,0), p2=A2.su(0,0); fumoS(G,p1.x,p1.y+3,p1.z,70,R,1.3); fumoS(G,p2.x,p2.y+3,p2.z,56,R,1.1);
  su(A1,[7.8,.4],ar,'colpito',PI,{lancia:null}); su(A1,[5.2,-.6],ar,'corre',PI+.3); su(A1,[3,.7],ar,'carponi',PI); su(A1,[-.3,0],ar,'corre2',PI-.4); su(A1,[-4,-.5],ar,'colpito',-.4); su(A1,[9.6,-.8],ar,'lancia',PI,{lancia:true,scudo:{tondo:1,col:'#2f6a3a',bordo:'#e6cb84'}});
  su(A2,[4,.5],ar,'corre',PI+.2); su(A2,[1,-.6],ar,'colpito',PI); su(A2,[-3,.5],ar,'carponi',PI+.5);
  /* rive innevate in fondo */
  G.tipo=3; G.scatola(0,-3,-40,200,3.4,22,0,'#e7ecee'); G.tipo=1; G.scatola(0,-.5,-27,200,7.5,3,0,'#cdbf9a'); for(i=-25;i<=25;i++) G.scatola(i*4,7,-27,2.4,.8,3.4,0,'#eef2f2'); for(i=-12;i<=12;i++){ G.scatola(i*8+2,7,-27.5,3.2,6.4,3.4,0,'#d4c4a0'); G.scatola(i*8+2,13.4,-27.5,3.5,.9,3.8,0,'#f2f5f5'); }
  G.tipo=2; for(i=0;i<24;i++){ var hx=-90+i*7.6+(R()-.5)*3, hh=4+R()*5; G.scatola(hx,0,-36+R()*4,5.4,hh,5,0,'#c9b48a'); if(G.tetto) G.tetto(hx,hh,-36,5.4,5,1.6,0,'#eef2f2','#c9b48a',.2); }
  G.tipo=0; catena(G);
  var g=new T.Group(); g.add(G.maglia()); (G.fumi||[]).forEach(function(q){ g.add(q); });
  return {gruppo:g,vista:{cx:3,cz:-1,w:v?15:21,el:16,y:2.4,D:900},opzioni:{nb:.03,raggio:v?30:34,sole:[-.45,.42,.6],csole:[1.3,1.02,.78],ccielo:[.62,.72,.9],isole:1.25,icielo:.92,amb:.24,espo:1.05,ombra:4096},L:1500,A:1000}; }
/* ===================== strumenti comuni delle scene ===================== */
var PIETRA='#d4c19a', MATT='#a8553a', MARMO='#ece6d6';
function fascia(G,x,y,z,sx,sy,sz,ry,ric){ /* muro di calcare chiaro con fasce sottili di mattoni (circa 5 corsi, un quinto dell'altezza): schema ricavato dai «7-11 corsi» del fascicolo */ var P=2.3, hb=.5, yy=0, k=0, h; while(yy<sy-.01){ var st=(k%2===0); h=Math.min(st?P-hb:hb,sy-yy); G.tipo=st?1:2; G.scatola(x,y+yy,z,sx,h+.01,sz,ry,st?PIETRA:'#a9614a'); yy+=h; k++; } G.tipo=0; }
function merli(G,x,y,z,len,ry,dz,col){ var n=Math.round(len/1.4), k, c=cos(ry), s=sin(ry); G.tipo=1; for(k=0;k<n;k++){ var u=-len/2+(k+.5)*len/n; G.scatola(x+u*c+dz*s*0,y,z-u*s+dz*c*0,.8,.9,.5,ry,col||PIETRA); } G.tipo=0; }
function ruota(G,x,y,z,r,ry){ var P=new PL.Penna(G,new T.Matrix4().makeTranslation(x,y,z).multiply(new T.Matrix4().makeRotationY(ry)),7); P.disco(V(0,0,0),V(0,0,1),r,r,'#6b4a2c',.05); P.disco(V(0,0,0),V(0,0,1),r*.82,r*.82,'#8a6a42',.07); }
function carro(G,x,z,ry,o){ o=o||{}; var c=cos(ry), s=sin(ry); G.tipo=6; G.scatola(x,.7,z,3.2,.2,1.6,ry,'#7a5634'); [[-1.6,.9],[-1.6,-.9],[1.6,.9],[1.6,-.9]].length; G.scatola(x,.9,z,3.2,.5,.12,ry,'#6b4a2c'); [-1,1].forEach(function(l){ G.scatola(x-l*0,.9,z+l*.8*c*1+0,3.2,.5,.12,ry,'#6b4a2c'); });
  [-1,1].forEach(function(l){ var wx=x-s*l*.92*0+0; ruota(G,x+(-s)*l*.0+l*0,.62,z,.62,ry); }); G.tipo=0;
  if(o.carico==='teli'){ [[-.9,.3],[.1,.4],[1,.25]].forEach(function(q,j){ var px=x+q[0]*c, pz=z-q[0]*s; G.tipo=0; G.scatola(px,.9,pz,.95,.42+.15*j%3*.2,1.2,ry,['#e6dfcd','#d8d0b8','#ece6d6'][j]); }); }
  if(o.carico==='pietre'){ for(var i=0;i<7;i++){ G.tipo=1; G.scatola(x+(i%4-1.5)*.7*c,.9+Math.floor(i/4)*.5,z-(i%4-1.5)*.7*s,.62,.5,.55,ry+i,'#cdb98f'); } G.tipo=0; } }
function bue(G,x,z,ry,col){ PL.cavallo(G,{x:x,z:z,y:0,ry:ry,passo:0,andatura:'passo',fase:.4,bue:true,fine:12,col:col||'#8a6a4a',sella:false}); }
function tetti(G,x,y,z,w,d,h,ry,col){ G.tipo=4; if(G.tetto) G.tetto(x,y,z,w,d,h,ry,col||'#b8683f','#c9b48a',.3); G.tipo=0; }
function esci2(G,vista,o,altro){ return esci(G,vista,o,altro); }
/* profilo estruso lungo z: punti [x,y] (anche concavo) */
function prisma(G,pts,z0,z1,col,tipo){ var sh=new T.Shape(); sh.moveTo(pts[0][0],pts[0][1]); for(var i=1;i<pts.length;i++) sh.lineTo(pts[i][0],pts[i][1]); sh.closePath(); var g=new T.ExtrudeGeometry(sh,{depth:z1-z0,bevelEnabled:false}); G.tipo=tipo==null?3:tipo; G.geo(g,new T.Matrix4().makeTranslation(0,0,z0),col); G.tipo=0; }
function torreQ(G,x,z,w,h,ry,o){ o=o||{}; fascia(G,x,0,z,w,h,w,ry,.55); G.tipo=1; G.scatola(x,h,z,w+.7,.5,w+.7,ry,PIETRA); G.tipo=0; [[-1,-1],[1,-1],[-1,1],[1,1]].forEach(function(q){ G.tipo=1; G.scatola(x+q[0]*w*.45,h+.5,z+q[1]*w*.45,.9,.9,.9,ry,PIETRA); G.tipo=0; }); if(o.tetto) tetti(G,x,h+.5,z,w*.9,w*.9,2.2,ry); G.tipo=0; G.scatola(x,h*.62,z+w/2+.02,.9,1.7,.1,0,'#2b2018'); }
function soldato(G,x,y,z,ry,posa,o){ return PL.uomo(G,Object.assign({x:x,y:y,z:z,ry:ry,posa:posa||'lancia',fine:12,alto:1.8,veste:'#a8322a',calzoni:'#6b5238',corazza:'#9aa0a2',elmo:'#b9bfc2',cresta:'#c9a23e',lancia:true,scudo:{col:'#a8322a',bordo:'#e6cb84'}},o||{})); }
/* ===================== MURA 413: sezione con i muri a fasce ===================== */
function murasez(G,v){ PL.scala=.4; var L=90, z0=-L/2+10, z1=z0+L, i, k;
  /* terra: fuori (sinistra) il piano a quota 0, il fossato largo 22 m e profondo 9, poi il piano interno */
  prisma(G,[[-90,-14],[-90,0],[-47,0],[-43,-9],[-25,-9],[-21,-1.2],[-21,0],[8,0],[8,-14]],z0-4,z1+4,'#9a8a5a',3);
  /* fondo del fossato: erba e un filo d'acqua (asciutto o allagato: se ne discute) */
  G.tipo=3; G.scatola(-34,-9.02,(z0+z1)/2,17,.06,L+8,0,'#7f8f4e'); G.tipo=0;
  /* muretto basso merlato, terrazza e muro esterno (2 m, 9 m), terrazza, muro interno (5,5 m, 12 m) */
  fascia(G,-20.2,-1.2,(z0+z1)/2,1.2,2.9,L,0,.5); G.tipo=1; for(k=0;k<L/1.6;k++) G.scatola(-20.2,1.7,z0+k*1.6+.5,1.3,.9,.7,0,PIETRA); G.tipo=0;
  fascia(G,-11.5,0,(z0+z1)/2,2,9,L,0,.55); G.tipo=1; G.scatola(-11.5,9,(z0+z1)/2,2.5,.3,L,0,PIETRA); for(k=0;k<L/1.6;k++) G.scatola(-12.3,9.3,z0+k*1.6+.5,.55,.95,.85,0,PIETRA); G.tipo=0;
  fascia(G,-2.7,0,(z0+z1)/2,5.5,12,L,0,.55); G.tipo=1; G.scatola(-2.7,12,(z0+z1)/2,6,.3,L,0,PIETRA); for(k=0;k<L/1.7;k++) G.scatola(-4.8,12.3,z0+k*1.7+.6,.6,1,.9,0,PIETRA); G.tipo=0;
  /* torri: esterne (12-14 m, ogni 38 m) e interne (15-20 m, ogni 38 m, sfalsate) */
  for(k=0;k<3;k++){ torreQ(G,-12.5,z0+12+k*38,7,13,0,{}); torreQ(G,-1.5,z0+31+k*38,10.5,18,0,{tetto:k===1}); }
  /* il fronte tagliato a z1: facce di sezione colorate (muratura in sezione, terra) */
  G.tipo=0;
  /* alberi e sterpi sul margine esterno, case della città dietro il muro interno */
  var Rg=dado(17); for(i=0;i<9;i++){ var zz=z0+Rg()*L, xx=-70+Rg()*20; G.tipo=3; G.cilindro(xx,0,zz,.15,2.4,'#5a4430',5); G.cilindro(xx,2.2,zz,1.3,1.8,'#6a8444',7,.5); } G.tipo=0;
  for(i=0;i<10;i++){ var hz=z0+i*9+3; G.tipo=2; G.scatola(14,0,hz,7,5+Rg()*3,6.5,0,'#c9b48a'); tetti(G,14,6.5,hz,7,6.5,1.8,0,'#b8683f'); G.tipo=0; }
  G.tipo=1; G.scatola(34,0,(z0+z1)/2,20,3,L,0,'#cdbf9f'); G.tipo=0;
  /* uomini: sentinelle sugli spalti (balza di 12 m e di 9 m), arcieri, un ufficiale e qualcuno a terra per la scala */
  var A=[[ -2.7,12.3,z0+20,PI/2*0-1.3,'colpisce'],[-4.1,12.3,z0+31,-1.2,'lancia'],[-3.4,12.3,z0+43,-1.3,'arco'],[-1.8,12.3,z0+55,-1.3,'lancia'],[-3.3,12.3,z0+68,-1.1,'lancia']];
  A.forEach(function(q,j){ soldato(G,q[0],q[1],q[2],q[3],q[4],q[4]==='arco'?{lancia:null,scudo:null,arco:1}:{}); });
  [[-11.5,9.3,z0+14,-1.4,'lancia'],[-11.2,9.3,z0+30,-1.2,'arco'],[-11.8,9.3,z0+49,-1.5,'lancia'],[-11.5,9.3,z0+63,-1.2,'colpisce']].forEach(function(q){ soldato(G,q[0],q[1],q[2],q[3],q[4],q[4]==='arco'?{lancia:null,scudo:null,arco:1}:{}); });
  soldato(G,-20.2,1.7,z0+25,-1.4,'lancia'); soldato(G,-20.2,1.7,z0+52,-1.5,'lancia');
  /* in primo piano, a terra, accanto alla sezione: ufficiale e due operai */
  PL.uomo(G,{x:-30,y:-9,z:z1-6,ry:-.6,posa:'parla',alto:1.8,fine:16,veste:'#efe6d2',orlo:'#c22f24',corazza:'#b9a26a',manto:'#a3241f',elmo:'#d5d0b8',cresta:'#c22f24'});
  [[-36,-9,z1-8,.2],[-27.5,-9,z1-4,-1.9]].forEach(function(q){ PL.uomo(G,{x:q[0],y:q[1],z:q[2],ry:q[3],posa:'porta',alto:1.72,fine:14,veste:'#b98a52',calzoni:'#6b5a42',capelli:'#4a3323',barba:1}); });
  PL.uomo(G,{x:-58,y:0,z:z1-10,ry:-.5,posa:'fermo',alto:1.75,fine:14,veste:'#7d8a5a',calzoni:'#6b5a42',capelli:'#2a1c14'}); }
/* ===================== TERREMOTO 447: il cantiere ===================== */
function cantiere(G){ PL.scala=.4; var i, R=dado(23); sabbia(G,-60,60,-8,40,0); G.tipo=3; G.scatola(0,-.4,0,140,.4,80,0,'#9c8a5e'); G.tipo=0;
  /* il muro (9 m) e le torri: a sinistra intatte, a destra la torre crollata con il suo cumulo */
  fascia(G,-8,0,-6,40,9,3,0,.55); fascia(G,22,0,-6,16,9,3,0,.55); G.tipo=1; G.scatola(-8,9,-6,40.6,.3,3.6,0,PIETRA); for(i=0;i<26;i++) G.scatola(-27+i*1.55,9.3,-4.7,.8,.9,.5,0,PIETRA); G.tipo=0;
  torreQ(G,-21,-4.5,7,13,0,{}); torreQ(G,-1,-4.5,7,13,0,{tetto:0});
  /* torre crollata: base a monconi sul fianco destro, il resto è un cumulo di conci e mattoni */
  G.tipo=2; G.scatola(9,0,-4.5,7,4.2,7,0,G.tono(MATT,.1)); G.scatola(11,4.2,-5,3.4,2.6,5,.3,G.tono(MATT,.1)); G.tipo=1; G.scatola(7.4,4.2,-3.4,2.2,1.4,3.5,-.2,PIETRA); G.tipo=0;
  for(i=0;i<110;i++){ var a=R()*6.28, r=Math.pow(R(),.7)*8.5, x=9+Math.cos(a)*r*1.3, z=2+Math.sin(a)*r*.75, y=Math.max(0,3.2-r*.4)*R(), s=.4+R()*1.1; G.tipo=R()<.5?1:2; G.scatola(x,y,z,s*1.2,s*.6,s,R()*3,G.tipo===1?G.tono(PIETRA,.2):G.tono(MATT,.2)); } G.tipo=0;
  /* tratto già riparato a sinistra: impalcature di legno */
  G.tipo=6; for(i=0;i<8;i++){ G.cilindro(-26+i*3.4,0,-2.6,.1,9.5,'#6b4a2c',6); } for(var j=0;j<3;j++) G.scatola(-14.5,2.4+j*2.8,-3,25,.15,1.6,0,'#7a5634'); G.tipo=0; [[-22,2.4],[-17,5.2],[-12,2.4],[-8,5.2]].forEach(function(q,j2){ PL.uomo(G,{x:q[0],y:q[1],z:-3,ry:-1.4,posa:j2%2?'porta':'passo1',alto:1.7,fine:14,veste:['#b98a52','#a8553a','#7d8a5a','#c9b38f'][j2],calzoni:'#6b5a42',capelli:CAP[j2%5],maniche:false}); });
  /* argano di legno per i conci e funi tirate da uomini */
  G.tipo=6; G.cilindro(-6,0,-11.5,.1,10.5,'#5a3a20',6); G.scatola(-6,10.3,-8.5,.2,.2,6.2,0,'#5a3a20'); G.tipo=0; var P=new PL.Penna(G,new T.Matrix4(),5); P.arto(V(-6,10.3,-5.6),V(-6,2.4,-5),.03,.03,'#a08a62',true); P.arto(V(-6,10.3,-11.7),V(-6,.2,-16),.03,.03,'#a08a62',true);
  G.tipo=1; G.scatola(-6,2.4,-4.8,1.1,.8,.9,0,'#d8c9a0'); G.tipo=0;
  /* operai: portano pietre, tirano la fune dell'argano, uno caricato sulla spalla */
  var tun=['#b98a52','#a8553a','#c9b38f','#7d8a5a','#8a6a4a','#d8cdb0'], U=function(x,z,ry,posa,j,ex){ return PL.uomo(G,Object.assign({x:x,y:0,z:z,ry:ry,posa:posa,alto:1.68+(j%4)*.04,fine:14,veste:tun[j%6],calzoni:'#6b5a42',capelli:CAP[j%5],barba:j%3===0?1:0,maniche:false},ex||{})); };
  [[-12,-14],[-10.4,-13.6],[-8.8,-13.3],[-7.3,-13.2]].forEach(function(q,j){ U(q[0]-5,q[1]-3,-Math.PI/2+.1,'passo1',j+1,{lancia:null}); });
  [[-3,7],[2,9],[-9,10],[6,6.4],[13,11],[-15,5.4],[18,7],[0,3],[-5,2.8],[10,14],[-2,13.5],[-19,10.5],[22,4]].forEach(function(q,j){ U(q[0],q[1],-1.4+(j%5)*.5,j%3===0?'porta':(j%2?'passo1':'passo2'),j,{}); });
  /* carri con i buoi e conci */
  carro(G,12,13,.1,{carico:'pietre'}); bue(G,16,13,.1,'#7a5a3a'); bue(G,16,14.3,.1,'#9a7a5a'); carro(G,-14,15,PI-.2,{carico:'pietre'}); bue(G,-18.4,15.2,PI-.2);
  /* i capi: il prefetto e un capomastro con la tavoletta, e le bandiere delle due fazioni */
  PL.uomo(G,{x:-2,y:0,z:19,ry:-1.2,posa:'parla',alto:1.85,fine:16,veste:'#efe6d2',orlo:'#c22f24',manto:'#7c1f2a',clamide:1,capelli:'#4a3323',barba:1});
  [[-24,18,'#2f5fa8'],[26,16,'#3d8a4a']].forEach(function(q){ G.tipo=6; G.cilindro(q[0],0,q[1],.06,4.6,'#5a3a20',6); G.tipo=0; G.quad([q[0],4.5,q[1]],[q[0]+1.5,4.3,q[1]],[q[0]+1.5,3.1,q[1]],[q[0],3.3,q[1]],q[2]); G.quad([q[0],3.3,q[1]],[q[0]+1.5,3.1,q[1]],[q[0]+1.5,4.3,q[1]],[q[0],4.5,q[1]],q[2]); }); }

/* ===================== FORO DI COSTANTINO ===================== */
function foro(G){ PL.scala=.4; var i, R=dado(51), a=34, bb=24;
  G.tipo=1; G.scatola(0,-.5,0,180,.5,140,0,'#dcd3bd'); G.tipo=0;
  /* il portico ovale a due ordini dietro la piazza: marmo bianco */
  var N=26; for(i=0;i<=N;i++){ var t=PI+.08+(i/N)*(PI-.16), x=cos(t)*a*1.45, z=sin(t)*bb*1.35-2, tan=Math.atan2(cos(t)*bb*1.35,-sin(t)*a*1.45);
    G.tipo=1; PL.det.colonna(G,x,0,z,5.7,.50,MARMO,{n:20}); PL.det.colonna(G,x,6.4,z,3.8,.36,MARMO,{n:18}); G.tipo=1;
    if(i<N){ var t2=PI+.08+((i+1)/N)*(PI-.16), x2=cos(t2)*a*1.45, z2=sin(t2)*bb*1.35-2, mx=(x+x2)/2, mz=(z+z2)/2, ln=Math.hypot(x2-x,z2-z), ang=-Math.atan2(z2-z,x2-x); G.scatola(mx,5.7,mz,ln+.1,.7,1.1,ang,'#e6dec8'); G.scatola(mx,10.2,mz,ln+.1,.8,1.1,ang,'#e6dec8'); G.scatola(mx,6.3,mz-.1,ln,.1,.9,ang,'#d2c8ae'); G.tipo=3; G.scatola(mx,10.9,mz-.9,ln,.8,2.6,ang,'#b8683f'); G.tipo=1;
      var wx=mx-sin(ang)*1.4*0, wz=mz; G.scatola(mx+.0,.0,mz-1.05,ln,6,.5,ang,'#cfc4aa'); } }
  G.tipo=0;
  /* la colonna di porfido: basamento a gradini, rocchi di porfido con fasce dorate, capitello e la statua con la corona di raggi */
  var cx=2, cz=-6; G.tipo=1; for(i=0;i<4;i++) G.scatola(cx,i*.45,cz,9-i*1.1,.45,9-i*1.1,0,'#e6dec8'); G.scatola(cx,1.8,cz,4.6,3.2,4.6,0,'#d8ceb6'); G.tipo=0;
  for(i=0;i<7;i++){ G.cilindro(cx,5+i*2.4,cz,1.55-i*.02,2.4,i%2?'#7a3a48':'#6e3342',18); G.cilindro(cx,5+i*2.4+2.25,cz,1.62-i*.02,.16,'#c9a34e',18); }
  G.cilindro(cx,21.8,cz,1.9,.5,'#d8ccb0',14); G.cilindro(cx,22.3,cz,2.1,.9,'#c9a34e',14); G.cilindro(cx,23.2,cz,1.1,.5,'#d8ccb0',12);
  G.cilindro(cx,23.7,cz,.9,.35,'#c9a34e',18); PL.uomo(G,{x:cx,y:24.05,z:cz,ry:-PI/2,posa:'lancia',lancia:true,alto:5.4,fine:16,veste:'#c9a34e',manto:'#b98f3a',pelle:'#d2ab54',capelli:'#b98f3a',calzoni:'#c9a34e',scarpe:'#b98f3a'}); var P=new PL.Penna(G,new T.Matrix4(),10); for(i=0;i<7;i++){ P.arto(V(cx+Math.sin((i-3)*.5)*.42,29.1+Math.cos((i-3)*.5)*.42,cz),V(cx+Math.sin((i-3)*.5)*1.25,29.1+Math.cos((i-3)*.5)*1.25,cz),.07,.03,'#e0c066'); }
  /* statue su basi, tavolini e botteghe con tende */
  G.tipo=1; [[-19,-10],[20,-9],[-24,2],[25,3]].forEach(function(q){ G.scatola(q[0],0,q[1],1.5,2.2,1.5,0,'#d8ccb0'); }); G.tipo=0; var Ps=new PL.Penna(G,new T.Matrix4(),9); [[-19,-10],[20,-9],[-24,2],[25,3]].forEach(function(q){ Ps.arto(V(q[0],2.2,q[1]),V(q[0],4.4,q[1]),.28,.22,'#e6dec8'); Ps.ell(V(q[0],4.8,q[1]),[.2,.24,.2],'#e6dec8'); });
  [[-12,6,'#a8322a'],[14,7,'#3f6aa8'],[-5,13,'#c9a34e']].forEach(function(q,j){ G.tipo=6; [[-1,-.8],[1,-.8],[-1,.8],[1,.8]].forEach(function(p){ G.cilindro(q[0]+p[0]*1.1,0,q[1]+p[1],.05,2.2,'#5a3a20',5); }); G.scatola(q[0],.8,q[1],2.4,.1,1.8,0,'#7a5634'); G.tipo=0; G.scatola(q[0],2.2,q[1],2.8,.08,2.1,0,q[2]); [0,1,2,3].forEach(function(k){ G.scatola(q[0]-.9+k*.6,.92,q[1]+.1,.45,.28+(k%2)*.1,.4,0,['#d8a050','#a8553a','#7d8a5a','#e6dcc0'][k]); }); });
  /* persone: togati, tuniche, donne velate, bimbi, un carro coi buoi e un cavaliere; due gruppi che parlano */
  var tg=function(x,z,ry,posa,j,ex){ return PL.uomo(G,Object.assign({x:x,y:0,z:z,ry:ry,posa:posa,fine:14,alto:1.7+(j%4)*.05,toga:true,veste:'#e8dfcc',praetexta:j%3===0?'#7a2a4a':null,capelli:CAP[j%5],barba:j%4===1?1:0},ex||{})); };
  var tu=function(x,z,ry,posa,j,ex){ return PL.uomo(G,Object.assign({x:x,y:0,z:z,ry:ry,posa:posa,fine:14,alto:1.66+(j%3)*.05,veste:['#b98a52','#a8553a','#c9b38f','#7d8a5a','#8a6a4a','#3f6aa8','#d8cdb0'][j%7],calzoni:'#6b5a42',capelli:CAP[j%5],barba:j%3===0?1:0,clavi:j%2===0},ex||{})); };
  tg(-6,6.4,-1.0,'parla',0); tg(-4.4,7,.5,'fermo',1); tg(-5.3,5,-.2,'fermo',2); tg(9,3.4,-2.1,'parla',3); tg(11,4.6,-1.2,'fermo',4);
  tu(-1,9.6,-.6,'passo1',1); tu(3,11,-1.8,'passo2',2); tu(6.5,8,-1.3,'passo1',3); tu(-13,8.2,-1.4,'parla',4); tu(-11.4,9,-.2,'fermo',5); tu(15,10.4,-2.2,'passo2',6); tu(-8,12.5,-1,'passo1',7); tu(1.5,3,-.9,'fermo',8); tu(-2,1,-2.4,'passo2',9); tu(18,5,-1.6,'fermo',10);
  PL.uomo(G,{x:-2.6,y:0,z:6,ry:.6,posa:'fermo',lunga:1,donna:true,velo:'#e2d6b8',veste:'#a8553a',fine:14,alto:1.62}); PL.uomo(G,{x:-1.4,y:0,z:6.6,ry:.8,posa:'fermo',bimbo:true,alto:1.1,veste:'#d8c28a',fine:14});
  PL.uomo(G,{x:5,y:0,z:5.2,ry:-1.4,posa:'passo1',lunga:1,donna:true,velo:'#7a4a6a',veste:'#c9b38f',fine:14,alto:1.62}); PL.uomo(G,{x:-9.4,y:0,z:6.2,ry:-.5,posa:'fermo',lunga:1,donna:true,velo:'#e8dfcc',veste:'#7d8a5a',fine:14,alto:1.6}); PL.uomo(G,{x:12.8,y:0,z:8.2,ry:-1.6,posa:'passo2',lunga:1,donna:true,velo:'#a8322a',veste:'#e6dcc0',fine:14,alto:1.62});
  carro(G,-16,12,.15,{carico:'pietre'}); bue(G,-11.8,12.2,.15); bue(G,-11.8,13.4,.15,'#a08060');
  PL.cavaliere(G,{x:19,z:9,y:0,ry:PI+.5,passo:0,andatura:'passo',fase:.2,veste:'#a8322a',manto:'#7c1f2a',elmo:'#b9bfc2',lancia:true,corazza:'#9aa0a2',cavallo:{col:'#6a4a30',fine:12,pettorale:'#c9a23e'},fine:14}); }
/* ===================== PESTE 542: una via con portici ===================== */
function peste(G){ PL.scala=.4; var i, R=dado(71);
  /* la via lastricata (asse x), il mare in fondo a sinistra e un muro di giardino sul lato opposto */
  G.tipo=1; G.scatola(-8,-.5,0,50,.5,10,0,'#cfc4aa'); G.tipo=0; G.tipo=3; G.scatola(-8,-.6,-14,50,.5,18,0,'#b9a77a'); G.scatola(-8,-.6,12,50,.5,14,0,'#b9a77a'); G.tipo=0;
  /* edifici con portico (lato lontano, z=-6): arcate al pianterreno, finestre al piano, tetti a tegole */
  for(i=0;i<5;i++){ var x=-22+i*11, h=3.6; G.tipo=1; G.scatola(x,0,-7,10.4,h,3.2,0,'#d9ceb4'); G.tipo=0; for(var k=0;k<3;k++){ PL.det.colonna(G,x-3.5+k*3.5,0,-4.6,h,.30,MARMO,{n:18}); }
    G.tipo=1; G.scatola(x,h,-5.2,10.8,.5,3.6,0,'#e6dec8'); G.tipo=0; G.scatola(x,0,-6,10,3.3,.5,0,'#cfc4aa'); [-3.5,0,3.5].forEach(function(u){ G.scatola(x+u+1.75,0,-5.62,1.7,2.6,.1,0,'#33261a'); G.scatola(x+u+1.75,0,-5.58,1.7,.5,.06,0,'#5a3a20'); });
    G.tipo=2; G.scatola(x,h+.5,-7,10.2,4.1,2.8,0,G.tono('#c9b48a',.1)); G.tipo=0; [-3,0,3].forEach(function(u){ G.scatola(x+u,h+1.5,-5.55,.95,1.6,.1,0,'#33261a'); G.scatola(x+u,h+1.5,-5.5,1.15,.1,.1,0,'#7a5a3a'); }); tetti(G,x,h+4.6,-7,10.8,3.6,1.9,0,i%2?'#b8683f':'#a85a38'); }
  /* torre di Sycae con il tetto tolto sul mare: lontano, sulla destra, di là dall'acqua */
  G.tipo=0; G.scatola(40,-1.2,-4,60,1.3,60,0,'#2d6678'); G.tipo=1; G.scatola(17.5,-.5,0,3,.7,10,0,'#d2c6a8'); G.tipo=3; G.scatola(48,-1,-58,90,5,30,0,'#9c8c5c'); G.tipo=2; G.scatola(36,0,-44,5,14,5,0,'#b9a07a'); G.tipo=1; [[-2.2,-2.2],[2.2,-2.2],[-2.2,2.2],[2.2,2.2]].forEach(function(q){ G.scatola(36+q[0],14,-44+q[1],1.1,1.3,1.1,0,PIETRA); }); G.tipo=0;
  for(i=0;i<9;i++){ G.tipo=2; G.scatola(24+i*3.3,0,-46-(i%2)*4,2.8,2.4+(i%3),2.8,0,'#c9b48a'); G.tipo=0; } for(i=0;i<5;i++){ G.tipo=6; G.scatola(26+i*7,-.2,-14+(i%2)*7,5.5,1.2,1.8,.3*i,'#6b4a2c'); G.tipo=0; }
  /* le persone */
  var Pq=function(o){ return PL.uomo(G,Object.assign({y:0,fine:16,alto:1.7},o)); };
  /* i portatori: la barella con un corpo avvolto in un telo */
  var bx=-5, bz=2.4, ba=-.04; G.tipo=6; G.scatola(bx+.0,.82,bz,2.6,.08,.12,0,'#5a3a20'); G.scatola(bx,.82,bz+.7,2.6,.08,.12,0,'#5a3a20'); G.tipo=0; G.scatola(bx,.9,bz+.35,2.2,.28,.62,0,'#e6dfcd'); G.scatola(bx+.9,1.12,bz+.35,.4,.2,.34,0,'#cfc7b0');
  Pq({x:bx-2,z:bz+.05,ry:0,posa:'porta',veste:'#8a7a5a',calzoni:'#6b5a42',capelli:'#2a1c14',barba:1,maniche:false}); Pq({x:bx+2,z:bz+.65,ry:PI,posa:'porta',veste:'#7a6a52',calzoni:'#5a4a38',capelli:'#4a3323',barba:1,maniche:false});
  /* un prete con il turibolo e il capo coperto, dietro */
  Pq({x:bx-7,z:bz+.4,ry:0,posa:'passo1',lunga:1,veste:'#2e2a2a',capelli:'#8a8178',barba:1,velo:'#2e2a2a'});
  /* donna velata seduta accanto a una porta chiusa */
  Pq({x:2,z:-3.8,ry:-PI/2-.3,posa:'siede',lunga:1,donna:true,velo:'#5a3a52',veste:'#7a6a52',alto:1.6}); Pq({x:3.2,z:-3.5,ry:-1.8,posa:'siede',bimbo:true,alto:1.0,veste:'#d8c28a'});
  /* il carro coi corpi coperti da teli, trainato da due buoi */
  carro(G,7,2.2,.04,{carico:'teli'}); bue(G,12.8,2.6,.04,'#7a5a3a'); bue(G,12.8,3.9,.04,'#9a7a5a'); Pq({x:10,z:4.6,ry:-.2,posa:'passo1',veste:'#6a5a42',calzoni:'#5a4a38',capelli:'#2a1c14',alto:1.7,maniche:false});
  /* gente lontana: una figura sola all'imbocco della via */
  Pq({x:-13,z:3.6,ry:.1,posa:'passo2',lunga:1,donna:true,velo:'#e2d6b8',veste:'#6a5a4a',alto:1.6}); Pq({x:-1,z:3.4,ry:PI,posa:'fermo',veste:'#d8cdb0',calzoni:'#6b5a42',capelli:'#6b4a2c',alto:1.7,velo:'#d8cdb0'}); }
/* ===================== ASSEDIO 626: le mura con i difensori ===================== */
function assedio(G){ PL.scala=.4; var i, R=dado(41); sabbia(G,-60,60,-6,50,0); G.tipo=3; G.scatola(0,-.4,20,160,.4,70,0,'#a39a6a'); G.tipo=0;
  /* il muro (esterno) con le sue torri e il muro interno più alto dietro */
  fascia(G,0,0,-2,100,9,2.2,0,.55); fascia(G,0,0,-12,100,12,5,0,.55); G.tipo=1; G.scatola(0,9,-2,100,.3,2.6,0,PIETRA); G.scatola(0,12,-12,100,.3,5.5,0,PIETRA); for(i=0;i<60;i++){ G.scatola(-30+i*1.6,9.3,-.9,.8,.95,.5,0,PIETRA); G.scatola(-30+i*1.6,12.3,-9.6,.8,1,.55,0,PIETRA); } G.tipo=0;
  [-30,-8,14,36].forEach(function(x,j){ torreQ(G,x,-1.5,7,13.5,0,{}); if(j!==1) torreQ(G,x+9,-12.5,10,18,0,{tetto:j===0}); });
  /* scale d'assalto a pioli, e una «testuggine» di tavole e pelli sotto cui lavorano con l'ariete: schema, la scheda lo dice */
  function scala(x,z,ang){ G.tipo=6; var P=new PL.Penna(G,new T.Matrix4(),5); P.arto(V(x-.4,0,z+5.8),V(x-.4,8.6,z+.2),.07,.07,'#6b4a2c',true); P.arto(V(x+.4,0,z+5.8),V(x+.4,8.6,z+.2),.07,.07,'#6b4a2c',true); for(var k=0;k<11;k++){ var f=k/10; P.arto(V(x-.4,.3+f*8,z+5.6-f*5.4),V(x+.4,.3+f*8,z+5.6-f*5.4),.04,.04,'#8a6a42',true); } G.tipo=0; }
  scala(-19,0,0); scala(1,0,0); scala(23,0,0);
  G.tipo=6; G.scatola(-5,1.8,9,5,.2,7,0,'#6b4a2c'); [[-2.2,-3],[2.2,-3],[-2.2,3],[2.2,3]].forEach(function(q){ G.cilindro(-5+q[0],0,9+q[1],.1,1.8,'#5a3a20',5); }); G.tipo=0; G.scatola(-5,1.95,9,5.2,.7,7.2,0,'#a8845a'); for(i=0;i<5;i++) G.scatola(-5+i*1-2,2.6,9,.9,.08,7.4,0,'#8a6a4a');
  /* i difensori sugli spalti: arcieri, lanciatori, un ufficiale con l'icona portata dal patriarca */
  [[-26,12.3],[-21,12.3],[-14,12.3],[-6,12.3],[2,12.3],[8,12.3],[17,12.3],[28,12.3]].forEach(function(q,j){ soldato(G,q[0],q[1],-9.6,-1.5+(R()-.5)*.4,j%3===0?'colpisce':(j%3===1?'arco':'lancia'),j%3===1?{lancia:null,scudo:null,arco:1}:{}); });
  [[-24,9.3],[-17,9.3],[-3,9.3],[6,9.3],[12,9.3],[20,9.3],[31,9.3]].forEach(function(q,j){ soldato(G,q[0],q[1],-.9,-1.6+(R()-.5)*.3,j%2?'lancia':'colpisce'); });
  /* dietro le mura (sull'alto) la processione: patriarca Sergio con l'icona, sullo spalto interno; icona come tavola dorata */
  PL.uomo(G,{x:-11,y:12.3,z:-10.6,ry:-1.5,posa:'parla',lunga:1,veste:'#efe6d2',manto:'#6d2358',clamide:1,capelli:'#d8d0c0',barba:2,alto:1.8,fine:16}); G.tipo=0; G.scatola(-10,14.2,-10.4,.12,1.2,.9,0,'#c9a34e'); G.scatola(-10,14.45,-10.36,.14,.7,.55,0,'#7a3a2a');
  /* gli assalitori (Avari e Slavi), schema: tuniche chiare, scudi tondi, in basso davanti */
  var AV={veste:'#c9b38f',calzoni:'#6b5238',capelli:'#2a1c14',lunghi:1,barba:1,lancia:true,scudo:{tondo:1,col:'#e08a35',bordo:'#3c4a2c'},elmo:'#a8a8a0',fine:14,alto:1.74};
  [[-20,3,-1.5],[-18,5,-1.4],[-21.4,6.4,-1.6],[1.8,2.8,-1.4],[3,5,-1.6],[24,3.4,-1.5],[22,6,-1.3],[-8,8.5,.4],[-2.4,10.5,-.2],[-7,11.6,.1],[10,7,.2],[14,9,-.3],[-12,6,-1.5]].forEach(function(q,j){ PL.uomo(G,Object.assign({x:q[0],y:0,z:q[1],ry:q[2],posa:j%3===0?'sale':(j%3===1?'passo1':'colpisce')},AV)); });
  PL.cavaliere(G,{x:30,z:14,y:0,ry:-2.4,passo:0,andatura:'passo',fase:.4,lancia:true,veste:'#d8cdb0',elmo:'#a8a8a0',corazza:'#8a8a6a',cavallo:{col:'#6a4a30',fine:12},fine:14});
  /* i Persiani di là dal mare in lontananza: una striscia lontana di tende e un lembo d'acqua */
  G.tipo=0; G.scatola(0,-1.2,70,300,1.2,60,0,'#2d6678'); G.tipo=3; G.scatola(0,-.8,112,300,2,30,0,'#8f9a63'); for(i=0;i<30;i++){ G.tipo=0; G.scatola(-80+i*5.5,2,110+R()*6,3.2,2.1,2.8,0,i%2?'#d8cdb0':'#c9b38f'); } }

/* ===================== LE SCENE DA VICINO (23 dicembre 2026, sera): poche figure grandi che fanno qualcosa ===================== */
var VERSO=-PI/2, VIA=PI/2, TUN=['#b98a52','#a8553a','#c9b38f','#7d8a5a','#8a6a4a','#d8cdb0'];
function U(G,x,z,ry,posa,o){ return PL.uomo(G,Object.assign({x:x,y:0,z:z,ry:ry,posa:posa||'fermo',fine:16,alto:1.76,veste:'#c9b38f',calzoni:'#6b5a42',capelli:'#4a3323'},o||{})); }
function donna(G,x,z,ry,posa,o){ return U(G,x,z,ry,posa,Object.assign({lunga:1,donna:true,velo:'#e2d6b8',veste:'#a8553a',alto:1.63},o||{})); }
function taglio(r,v){ r.L=v?1000:1500; r.A=1000; return r; }
/* sassi e calcina: mucchio di pezzi piccoli e irregolari */
function mucchio(G,cx,cz,rx,rz,h,n,R){ for(var i=0;i<n;i++){ var a=R()*6.283, q=Math.sqrt(R()), x=cx+cos(a)*q*rx, z=cz+sin(a)*q*rz, y=h*Math.pow(1-q,1.15)*(.55+R()*.45), s=.16+R()*R()*.62, m=R(); G.tipo=m<.62?1:m<.8?2:7; var g=new T.BoxGeometry(s*1.5,s*.8,s); var M=new T.Matrix4().makeTranslation(x,y+s*.2,z).multiply(new T.Matrix4().makeRotationFromEuler(new T.Euler((R()-.5)*1.3,R()*6,(R()-.5)*1.3))); G.geo(g,M,m<.62?G.tono(PIETRA,.24):m<.8?G.tono('#a9614a',.2):G.tono('#b9a88a',.2)); } G.tipo=0; }
/* un muro rotto: strisce strette di altezza diversa, faccia a fasce e nucleo di calcestruzzo */
function murotto(G,x0,x1,z,sp,prof,R){ var L=.62; for(var x=x0;x<x1;x+=L){ var h=Math.max(.3,prof((x-x0)/(x1-x0))+(R()-.5)*.8); fascia(G,x+L/2,0,z,L+.01,h,sp,0); G.tipo=7; G.scatola(x+L/2,0,z,L+.012,h+.25+R()*.5,sp*.62,0,G.tono('#b3a180',.12)); G.tipo=0; } }
function merliA(G,x0,x1,y,z){ G.tipo=1; for(var x=x0;x<x1;x+=1.7) G.scatola(x+.5,y,z,.95,1.05,.55,0,PIETRA); G.tipo=0; }
function terraA(G,col){ G.tipo=3; G.scatola(0,-.4,0,160,.4,160,0,col||'#c2ac78'); G.tipo=0; }
function terraB(G,col){ G.tipo=3; G.scatola(0,-.4,-3,160,.4,58,0,col); G.tipo=0; }
function sfondo(G,seme,z0){ var R=dado(seme), k, f; for(f=0;f<3;f++) for(var x=-26+f*2;x<26;){ var w=4+R()*3.4, h=3.6+R()*3.2+f*1.2, z=z0-f*5.2-R()*1.6, c=['#d8c8a4','#cbb48a','#d9b592','#c9bd9f'][(R()*4)|0]; G.tipo=2; G.scatola(x+w/2,0,z,w,h,4,0,c); G.tipo=0; for(k=0;k<3;k++) if(R()<.75) G.scatola(x+w*(.22+k*.28),h-1.7,z+2.02,.62,.95,.05,0,'#4a3626'); G.tipo=4; G.tetto(x+w/2,h,z,w+.3,4.3,1.25,0,['#b8683f','#a65f44','#c07a52'][(R()*3)|0],c,.25); G.tipo=0; x+=w+R()*1.3; } }
function lastrico(G,x0,x1,z0,z1,col){ var R=dado(9); G.tipo=1; for(var x=x0;x<x1;x+=1.5) for(var z=z0;z<z1;z+=1.05) G.scatola(x+.75,-.25,z+.52,1.47,.27,1.02,0,G.tono(col||'#d2c7ad',.09)); G.tipo=0; }
function banco(G,x,z,ry,col,merce){ var c=cos(ry), s=sin(ry), i; function p(a,b){ return [x+a*c+b*s,z-a*s+b*c]; } var P=new PL.Penna(G,new T.Matrix4(),10);
  G.tipo=6; [[-1.25,-.7],[1.25,-.7],[-1.25,.7],[1.25,.7]].forEach(function(q){ var w=p(q[0],q[1]); G.cilindro(w[0],0,w[1],.05,q[1]>0?2.15:2.6,'#5a3a20',7); }); G.scatola(x,.82,z,2.5,.07,1.15,ry,'#8a6238'); var f=p(0,.55); G.scatola(f[0],.1,f[1],2.46,.72,.05,ry,'#7a5634'); G.tipo=0;
  for(i=0;i<8;i++){ var a=-1.4+i*.35, A=p(a,-.85), B=p(a+.35,-.85), C=p(a+.35,1.05), D=p(a,1.05), k=i%2?'#efe4cb':col; G.quad([A[0],2.62,A[1]],[D[0],2.08,D[1]],[C[0],2.08,C[1]],[B[0],2.62,B[1]],k); G.quad([B[0],2.6,B[1]],[C[0],2.06,C[1]],[D[0],2.06,D[1]],[A[0],2.6,A[1]],k); var E=p(a+.17,1.06); G.scatola(E[0],1.86,E[1],.33,.24,.02,ry,k); }
  for(i=0;i<9;i++){ var w2=p(-1.05+(i%5)*.5+(i>4?.2:0),i>4?.26:-.2); if(merce==='pane') P.ell(V(w2[0],.97,w2[1]),[.17,.09,.17],['#c98f4a','#d9a660','#b87a3a'][i%3]); else if(merce==='vasi'){ P.ell(V(w2[0],1.05,w2[1]),[.13,.17,.13],['#a8553a','#b98a52','#c9b38f'][i%3]); P.arto(V(w2[0],1.17,w2[1]),V(w2[0],1.3,w2[1]),.05,.07,'#a8553a'); } else G.scatola(w2[0],.89,w2[1],.42,.16+.05*(i%3),.34,ry+i*.2,['#a8322a','#3f6aa8','#c9a34e','#6d2358','#7d8a5a'][i%5]); } }
function ruotaR(G,x,z,r,ry){ var P=new PL.Penna(G,new T.Matrix4().makeTranslation(x,r,z).multiply(new T.Matrix4().makeRotationY(ry)),7), i, n=16; G.tipo=6; for(i=0;i<n;i++){ var a=i/n*2*PI, b=(i+1)/n*2*PI; P.arto(V(cos(a)*r*.93,sin(a)*r*.93,0),V(cos(b)*r*.93,sin(b)*r*.93,0),r*.09,r*.09,'#6b4a2c'); if(i%2===0) P.arto(V(0,0,0),V(cos(a)*r*.9,sin(a)*r*.9,0),r*.05,r*.045,'#8a6a42'); } P.ell(V(0,0,0),[r*.17,r*.17,.14],'#5a3a20'); G.tipo=0; }
function carretto(G,x,z,ry,cosa){ var c=cos(ry), s=sin(ry), i; function p(a,b){ return [x+a*c+b*s,z-a*s+b*c]; } G.tipo=6; G.scatola(x,.72,z,3,.12,1.35,ry,'#8a6238'); [[0,.68],[0,-.68]].forEach(function(q){ var w=p(q[0],q[1]); G.scatola(w[0],.84,w[1],3,.1,.07,ry,'#6b4a2c'); G.scatola(w[0],1.2,w[1],3,.09,.07,ry,'#6b4a2c'); for(i=-3;i<=3;i++){ var u=p(i*.47,q[1]); G.cilindro(u[0],.84,u[1],.035,.42,'#7a5634',6); } });
  [[-.95,.86],[.95,.86],[-.95,-.86],[.95,-.86]].forEach(function(q){ var w=p(q[0],q[1]); ruotaR(G,w[0],w[1],.52,ry); }); var P=new PL.Penna(G,new T.Matrix4(),8), t0=p(1.5,0), t1=p(4.1,0); G.tipo=6; P.arto(V(t0[0],.75,t0[1]),V(t1[0],1.15,t1[1]),.06,.05,'#6b4a2c'); G.tipo=0;
  if(cosa==='teli') for(i=0;i<4;i++){ var w3=p(-.9+(i%2)*.15,-.42+i*.28), w4=p(.85,-.42+i*.28); P.arto(V(w3[0],.98+(i%2)*.12,w3[1]),V(w4[0],.98+(i%2)*.12,w4[1]),.17,.13,'#ece4d0'); P.ell(V(w3[0],1.0+(i%2)*.12,w3[1]),[.15,.15,.13],'#e2d8c0'); }
  if(cosa==='pietre') for(i=0;i<9;i++){ var w5=p(-1.1+(i%5)*.52,(i%2?-.28:.3)); G.tipo=1; G.scatola(w5[0],.84+(i>4?.36:0),w5[1],.48,.36,.44,ry,G.tono(PIETRA,.16)); G.tipo=0; } }
var ROM={veste:'#a8322a',calzoni:'#6b5238',corazza:'#9aa0a2',elmo:'#b9bfc2',cresta:'#c9a23e',scudo:{col:'#a8322a',bordo:'#e6cb84'}}, AVA={veste:'#c9b38f',calzoni:'#6b5238',capelli:'#2a1c14',lunghi:1,barba:1,corazza:'#8f8468',elmo:'#a8a8a0'}, SLA={veste:'#b9a27a',calzoni:'#7a6a52',capelli:'#b08a50',barba:1,lunghi:1};
var LSOLE={raggio:22,nb:.015,sole:[-.55,.55,.62]};
/* ---- 330: il mercato ai piedi della colonna ---- */
function mercato(v){ var G=new S(), R=dado(5), i; PL.scala=.4; terraA(G,'#cfc4aa'); lastrico(G,-16,16,-9,11);
  var cx=-.6, cz=-5.4; G.tipo=0; for(i=0;i<5;i++) G.scatola(cx,i*.34,cz,8.4-i*.9,.34,7-i*.9,0,G.tono('#e6dec8',.05)); G.scatola(cx,1.7,cz,3.9,.5,3.4,0,'#efe8d6'); G.scatola(cx,2.2,cz,3.4,3,3,0,'#ddd3bb'); G.scatola(cx,5.2,cz,4,.45,3.5,0,'#efe8d6'); G.tipo=0; G.cilindro(cx,5.65,cz,1.5,.5,'#d8ccb0',28); G.cilindro(cx,6.15,cz,1.28,9,'#74384a',28); G.cilindro(cx,8.2,cz,1.36,.22,'#c9a34e',28);
  G.tipo=1; G.scatola(0,0,-15.5,60,9,.8,0,'#d2c6aa'); G.tipo=0; for(i=-6;i<=6;i++){ G.tipo=1; G.scatola(i*3.6,0,-12.4,1.5,.4,1.5,0,'#ddd3bb'); G.tipo=0; PL.det.colonna(G,i*3.6,.4,-12.4,6.8,.50,MARMO); } G.tipo=1; G.scatola(0,7.2,-12.4,60,1,1.3,0,'#e9e1cc'); G.tipo=4; G.scatola(0,8.3,-13.8,60,.3,4,0,'#b8683f'); G.tipo=0;
  banco(G,-5.6,1.6,.18,'#a8322a','pane'); banco(G,5.4,.8,-.2,'#3f6aa8','stoffe'); banco(G,v?1.2:9.6,v?-1.2:3.4,-.3,'#c9a34e','vasi');
  U(G,-5.8,.5,VERSO,'parla',{veste:'#d8cdb0',barba:1}); donna(G,-4.7,3.2,VIA+.5,'porta',{veste:'#7d8a5a'}); U(G,-6.6,3.4,VIA-.3,'fermo',{toga:true,veste:'#efe6d2',praetexta:'#7a2a4a',capelli:'#8a8178'});
  U(G,5.2,-.4,VERSO-.2,'parla',{veste:'#6d2358',capelli:'#1f1814',barba:1}); donna(G,4.3,2.6,VIA+.2,'parla',{veste:'#3f6aa8',velo:'#efe4cb'}); donna(G,6.3,2.4,VIA-.4,'fermo',{veste:'#c9a34e',velo:'#a8553a'});
  if(!v){ U(G,9.7,2.2,VERSO,'fermo',{veste:'#a8553a'}); U(G,8.4,4.7,VIA+.7,'passo1',{veste:'#c9b38f',barba:1}); U(G,-9.2,1.2,-.4,'passo1',{veste:'#8a6a4a',barba:1}); PL.cavallo(G,{x:-10.6,z:2.6,y:0,ry:-.4,passo:0,andatura:'passo',fase:.3,fine:12,col:'#8a6a4a'}); }
  U(G,-1.6,3.9,-.5,'parla',{toga:true,veste:'#f1e9d6',clavi:true,capelli:'#2a1c14',alto:1.8}); U(G,.3,4.3,PI+.2,'fermo',{toga:true,veste:'#e8dfcc',praetexta:'#7a2a4a',capelli:'#d8d0c0',barba:2,alto:1.74});
  donna(G,2.3,5.6,VERSO+.5,'passo1',{veste:'#a8553a'}); U(G,3.1,6.0,VERSO+.5,'corre',{bimbo:true,alto:1.12,veste:'#d8c28a'}); U(G,-3.6,6.1,.3,'corre2',{bimbo:true,alto:1.2,veste:'#7d8a5a'});
  [[-2.6,1.1,VIA],[1.6,.4,VIA+.4],[2.6,-1.2,2.2]].forEach(function(q,j){ U(G,q[0],q[1],q[2],j===0?'parla':'fermo',{veste:TUN[j+1],barba:j%2}); });
  return taglio(esci(G,{cx:v?-.6:0,cz:0,w:v?12.4:17.4,el:11,y:v?4.4:4.1,D:400},Object.assign({},LSOLE)),v); }
/* ---- 447: la torre crollata ---- */
function crolloV(v){ var G=new S(), R=dado(31), i; PL.scala=.4; terraB(G,'#c4ae7c'); sfondo(G,51,-15);
  fascia(G,-15,0,-5,15,10.2,2.4,0); merliA(G,-22,-8.2,10.2,-4.2); murotto(G,-7.5,1.8,-5,2.4,function(t){ return 10*Math.pow(1-t,.9)+.8*(sin(t*17)); },R); murotto(G,6.5,13,-5,2.4,function(t){ return 1.4+8*Math.pow(t,1.3)+.7*sin(t*19); },R); fascia(G,18,0,-5,10,10,2.4,0); merliA(G,13.2,23,10,-4.2);
  murotto(G,-4.6,-3.4,-2.2,5.4,function(t){ return 7.5-t*3; },R); murotto(G,5.2,6.6,-2.2,5.4,function(t){ return 2.2+t*2; },R);
  mucchio(G,1.6,-1.8,7.6,4,3.1,620,R); mucchio(G,-5,1.2,2.6,1.4,.7,90,R); mucchio(G,8,1.6,3,1.5,.8,110,R);
  G.tipo=6; [[-1.5,.8,1.6,.5,.35],[2.8,2.2,.9,-.7,-.3],[4.6,.6,1.9,1.1,.4]].forEach(function(q){ var P=new PL.Penna(G,new T.Matrix4(),7); P.arto(V(q[0]-1.6*cos(q[3]),q[2],q[1]+1.6*sin(q[3])),V(q[0]+1.6*cos(q[3]),q[2]+q[4]*2,q[1]-1.6*sin(q[3])),.13,.12,'#5a3a20'); }); G.tipo=0;
  for(i=0;i<26;i++) sprite(G,-3+R()*10,1+R()*4.5,-3+R()*2,1.4+R()*1.6,'#d8c8a6',.16);
  U(G,-7.2,3.6,.3,'parla',{toga:true,veste:'#efe6d2',praetexta:'#7a2a4a',capelli:'#8a8178',barba:1,alto:1.8}); U(G,-8.5,4.3,.35,'fermo',Object.assign({},ROM,{lancia:true})); 
  donna(G,-1.6,5.4,1.0,'colpito',{veste:'#7d8a5a'}); U(G,-.7,5.7,1.2,'fermo',{bimbo:true,alto:1.1,veste:'#d8c28a'});
  U(G,3.4,3.7,1.9,'carponi',{veste:TUN[0],maniche:false}); U(G,5.2,3.2,2.3,'spinge',{veste:TUN[1],barba:1,maniche:false}); U(G,1.6,3.6,1.4,'spinge',{veste:TUN[3],maniche:false,barba:1});
  U(G,8.2,4.7,2.6,'parla',{veste:TUN[4],barba:1}); if(!v) donna(G,9.4,5.2,2.7,'fermo',{veste:'#8a6a4a',velo:'#5a3a52'});
  return taglio(esci(G,{cx:v?1:.8,cz:0,w:v?14.5:20,el:12,y:v?5:4.9,D:400},Object.assign({},LSOLE)),v); }
/* ---- 447: Blu e Verdi rifanno il muro ---- */
function cantiereV(v){ var G=new S(), R=dado(37), i, P; PL.scala=.4; terraB(G,'#c4ae7c'); sfondo(G,67,-15);
  fascia(G,-4,0,-5,40,4.2,2.6,0); murotto(G,-24,-7,-5,2.6,function(t){ return 9.6-t*3.6; },R); murotto(G,-7,16,-5,2.6,function(t){ return 5.6+sin(t*9)*.7; },R);
  G.tipo=6; for(i=0;i<8;i++) G.cilindro(-13+i*3.6,0,-2.3,.1,8.6,'#6b4a2c',8); for(i=0;i<8;i++) G.cilindro(-13+i*3.6,0,-3.5,.09,8.6,'#6b4a2c',8); G.scatola(-.4,2.5,-2.9,26,.12,1.5,0,'#a57a48'); G.scatola(-.4,5.2,-2.9,26,.12,1.5,0,'#a57a48'); for(i=0;i<7;i++){ P=new PL.Penna(G,new T.Matrix4(),6); P.arto(V(-13+i*3.6,.2,-2.2),V(-9.4+i*3.6,2.5,-2.2),.05,.05,'#7a5634'); } G.tipo=0;
  /* sul ponteggio */
  [[-8.6,5.32,VIA,'spinge',BLU],[-5.6,5.32,.2,'porta',BLU],[-2.6,5.32,VIA-.2,'spinge',BLU],[3.6,5.32,VIA+.3,'spinge',VER],[6.4,5.32,PI,'porta',VER],[-6.8,2.62,.1,'porta',BLU],[5.2,2.62,PI-.2,'passo1',VER],[8.6,5.32,VIA+.3,'parla',VER]].forEach(function(q,j){ PL.uomo(G,{x:q[0],y:q[1],z:-2.8,ry:q[2],posa:q[3],alto:1.74,fine:15,veste:q[4],calzoni:'#6b5a42',capelli:CAP[j%5],barba:j%3===0?1:0,maniche:false,orlo:'#e6cb84'}); });
  /* la capra che solleva il concio, con gli uomini alla fune */
  G.tipo=6; P=new PL.Penna(G,new T.Matrix4(),8); P.arto(V(-1.2,0,1.2),V(.6,8.2,-1.6),.13,.1,'#6b4a2c'); P.arto(V(2.4,0,1.2),V(.6,8.2,-1.6),.13,.1,'#6b4a2c'); P.arto(V(-.75,2,.55),V(1.95,2,.55),.08,.08,'#6b4a2c'); G.tipo=0; P.arto(V(.6,8,-1.6),V(.6,5.1,-1.6),.03,.03,'#b89a68',true); P.arto(V(.6,8,-1.6),V(4.8,1.25,4.2),.03,.03,'#b89a68',true); G.tipo=1; G.scatola(.6,4.2,-1.6,1.15,.8,.8,.15,PIETRA); G.tipo=0; P.arto(V(.6,5.1,-1.6),V(.05,4.5,-1.6),.025,.025,'#b89a68',true); P.arto(V(.6,5.1,-1.6),V(1.15,4.5,-1.6),.025,.025,'#b89a68',true); P.disco(V(.6,8,-1.55),V(0,0,1),.24,.24,'#8a6a42',.05);
  [[4.9,4.3],[5.9,5.1],[7.0,5.9]].forEach(function(q,j){ U(G,q[0],q[1],2.45,'spinge',{veste:VER,capelli:CAP[j],barba:j%2,maniche:false,orlo:'#e6cb84'}); }); P.arto(V(4.8,1.25,4.2),V(7.6,1.05,6.4),.03,.03,'#b89a68',true);
  /* i Blu: malta e mattoni */
  G.tipo=3; G.cilindro(-4.6,0,2.6,1.1,.16,'#d9cdb0',18,.95); G.tipo=0; U(G,-5.9,2.7,0,'spinge',{veste:BLU,capelli:CAP[1],barba:1,maniche:false,orlo:'#e6cb84'}); P.arto(V(-5.3,1.35,2.7),V(-4.4,.15,2.7),.04,.04,'#7a5634'); U(G,-7.4,4.4,.3,'porta',{veste:BLU,capelli:CAP[2],maniche:false,orlo:'#e6cb84'}); G.tipo=2; for(i=0;i<30;i++) G.scatola(-8.9+(i%5)*.42,Math.floor(i/10)*.13,2+(Math.floor(i/5)%2)*.4,.4,.12,.36,0,G.tono('#a9614a',.14)); G.tipo=0;
  /* il prefetto col segno di chi comanda, e il capomastro */
  U(G,-1.7,5.2,.25,'parla',{alto:1.84,veste:'#f1e9d6',orlo:'#c22f24',manto:'#7c1f2a',clamide:1,capelli:'#4a3323',barba:1}); U(G,.1,5.5,PI+.2,'fermo',{veste:TUN[4],capelli:'#8a8178',barba:2});
  carretto(G,v?-20:9.8,1.6,PI-.12,'pietre');
  return taglio(esci(G,{cx:v?.2:.4,cz:0,w:v?13.5:19,el:12,y:v?4.6:4.6,D:400},Object.assign({},LSOLE)),v); }
/* ---- 537: dentro Santa Sofia il giorno dell'inaugurazione ---- */
function dentro(v){ var G=new S(), i, k, P=new PL.Penna(G,new T.Matrix4(),12); PL.scala=.4; G.tipo=0; G.scatola(0,-.3,0,60,.3,40,0,'#cfc8ba'); G.tipo=0; for(i=-4;i<=4;i++) G.scatola(i*4,.005,2,.34,.012,30,0,'#8fa08c'); [-3.5,1.5,6.5].forEach(function(z){ G.scatola(0,.005,z,60,.014,.3,0,'#8fa08c'); });
  /* parete della navata: colonne verdi, archi, galleria di colonne bianche, mosaici d'oro, finestre accese */
  G.tipo=0; G.scatola(0,0,-13,60,22,.6,0,'#8d7450'); for(i=-5;i<=5;i++){ G.scatola(i*4.4,1.6,-12.65,1.7,3.6,.1,0,[2.3,1.95,1.25]); G.scatola(i*4.4,9.2,-12.65,1.7,3,.1,0,[2.5,2.15,1.4]); }
  for(i=-3;i<=3;i++){ var x=i*4.4+2.2; G.tipo=0; G.scatola(x,0,-7,1.5,.35,1.5,0,'#e9e2d0'); PL.det.colonna(G,x,.35,-7,6.27,.50,'#64856c',{cesto:true,n:30,capo:'#efe8d8'}); G.tipo=9; G.cilindro(x,1.0,-7,.53,.14,'#c9a34e',26); G.cilindro(x,5.18,-7,.47,.12,'#c9a34e',26); G.tipo=0; }
  for(i=-3;i<=3;i++){ var f=new T.Shape(), xa=i*4.4; f.moveTo(xa-2.2,6.6); f.lineTo(xa-2.2,9.2); f.lineTo(xa+2.2,9.2); f.lineTo(xa+2.2,6.6); f.lineTo(xa+1.6,6.6); f.absarc(xa,6.6,1.6,0,PI,false); f.lineTo(xa-2.2,6.6); G.geo(new T.ExtrudeGeometry(f,{depth:1.1,bevelEnabled:false,curveSegments:18}),new T.Matrix4().makeTranslation(0,0,-7.55),'#d2aa4c'); }
  G.scatola(0,9.2,-7,60,.5,1.5,0,'#efe8d8'); for(i=-8;i<=8;i++){ PL.det.colonna(G,i*2.2,9.7,-7,3.4,.26,'#efe8d8',{cesto:true,n:20,capo:'#efe8d8'}); G.tipo=0; } G.scatola(0,13.1,-7,60,6,1.3,0,'#d2aa4c');
  /* lampade a corona appese */
  [[-5.2,5.4,-1.6],[0,6.2,-3],[5.2,5.4,-1.6]].forEach(function(q){ for(k=0;k<10;k++){ var a=k/10*2*PI, b=(k+1)/10*2*PI; P.arto(V(q[0]+cos(a)*.9,q[1],q[2]+sin(a)*.9),V(q[0]+cos(b)*.9,q[1],q[2]+sin(b)*.9),.05,.05,'#b98a2e'); G.cilindro(q[0]+cos(a)*.9,q[1]+.04,q[2]+sin(a)*.9,.05,.14,'#e8d6a0',7); sprite(G,q[0]+cos(a)*.9,q[1]+.27,q[2]+sin(a)*.9,.17,'#ffd98a',.95); } [0,2.09,4.19].forEach(function(a){ P.arto(V(q[0]+cos(a)*.9,q[1],q[2]+sin(a)*.9),V(q[0],q[1]+12,q[2]),.015,.015,'#7a6030',true); }); });
  /* i raggi: strisce chiare, quasi trasparenti */
  for(i=0;i<5;i++){ var xr=-8.5+i*4.4, ge=new T.BufferGeometry(); ge.setAttribute('position',new T.Float32BufferAttribute([xr,17,-6,xr+1.3,17,-6,xr+6.2,0,1.5,xr,17,-6,xr+6.2,0,1.5,xr+3.4,0,1.5],3)); ge.setAttribute('uv',new T.Float32BufferAttribute([0,0,0,0,0,0,0,0,0,0,0,0],2)); var mm=new T.MeshBasicMaterial({color:new T.Color(1.0,.86,.55),transparent:true,opacity:.075,depthWrite:false,side:T.DoubleSide,blending:T.AdditiveBlending}); (G.fumi=G.fumi||[]).push(new T.Mesh(ge,mm)); }
  /* Giustiniano entra col patriarca; ai lati corte, guardie, clero, popolo */
  U(G,-1.0,2.3,-.45,'parla',{alto:1.84,lunga:1,veste:'#f1e9d6',orlo:'#c9a34e',manto:'#5f1f52',clamide:1,capelli:'#3a2618'}); P.ell(V(-1.0+.03,1.86,2.32),[.14,.06,.14],'#e0b84a');
  U(G,1.0,2.5,PI+.35,'parla',{alto:1.8,lunga:1,veste:'#f4eee0',orlo:'#c9a34e',manto:'#efe6d2',capelli:'#e2dccf',barba:2}); 
  [[2.6,1.5,'#f1e9d6'],[3.7,2.2,'#f1e9d6'],[4.7,1.3,'#d8c9a0']].forEach(function(q,j){ U(G,q[0],q[1],PI+.25,'porta',{lunga:1,veste:q[2],orlo:'#a8322a',capelli:CAP[j],alto:1.74}); var c=[q[0]-.42,q[1]+.12]; G.cilindro(c[0],1.05,c[1],.035,.8,'#f1e6c4',8); sprite(G,c[0],1.98,c[1],.16,'#ffd070',.95); });
  [[-2.9,1.4],[-3.9,2.3]].forEach(function(q,j){ U(G,q[0],q[1],-.2,'fermo',{lunga:1,veste:'#f1e9d6',orlo:'#6d2358',manto:j?'#a8322a':'#d8cdb0',clamide:1,capelli:CAP[j+1],barba:j,alto:1.78}); });
  [[-5.3,1.2],[-6.4,2.2],[-7.4,1.0]].forEach(function(q,j){ U(G,q[0],q[1],-.15,'lancia',{lancia:true,veste:'#efe6d2',orlo:'#c22f24',calzoni:'#a8322a',capelli:CAP[j%5],alto:1.82,scudo:{col:'#2f7a56',bordo:'#e6cb84'}}); });
  donna(G,-2.6,5.0,1.1,'inginocchio',{veste:'#3f6aa8',velo:'#e6dcc0'}); U(G,2.7,5.1,2.1,'inginocchio',{veste:'#7d8a5a',barba:1}); donna(G,4.3,4.7,2.5,'fermo',{veste:'#a8553a',velo:'#efe4cb'}); U(G,5.1,5.0,2.5,'fermo',{bimbo:true,alto:1.15,veste:'#d8c28a'}); if(!v){ U(G,6.6,4.2,2.8,'parla',{veste:TUN[4],barba:1}); U(G,7.5,2.7,PI,'fermo',{toga:true,veste:'#efe6d2',praetexta:'#7a2a4a',capelli:'#8a8178'}); }
  [[-6,-2.6],[-4.4,-3],[-2.4,-3.2],[2.2,-3.3],[4.0,-2.7],[6.1,-3],[8,-2.4],[-8,-2.2]].forEach(function(q,j){ var o={veste:['#a8553a','#c9b38f','#6d8a7a','#8a5a7a','#d8cdb0','#b98a52'][j%6],capelli:CAP[j%5]}; if(j%3===1) donna(G,q[0],q[1],VERSO+(j%2?.3:-.3),'fermo',o); else U(G,q[0],q[1],VERSO+(j%2?.25:-.25),j%2?'parla':'fermo',o); });
  return taglio(esci(G,{cx:0,cz:0,w:v?11.5:16.4,el:9,y:v?4.4:4.3,D:400},{raggio:26,nb:.015,sole:[.42,.86,.5],csole:[1.45,1.12,.7],ccielo:[.85,.72,.52],isole:1.1,icielo:1.15,amb:.34,espo:1.08}),v); }
/* ---- 542: la peste, una via col mare in fondo ---- */
function pesteV(v){ var G=new S(), i, P=new PL.Penna(G,new T.Matrix4(),10), R=dado(71); PL.scala=.4; terraA(G,'#b9a77a'); lastrico(G,-18,18,-4,12,'#c9bea4');
  for(i=-1;i<=1;i++){ var x=i*8.6; G.tipo=1; G.scatola(x,0,-6.4,8.4,3.7,1,0,'#cdc1a5'); G.tipo=0; [-2.9,0,2.9].forEach(function(u,k){ G.scatola(x+u,0,-5.86,1.25,2.5,.06,0,'#4a3322'); G.scatola(x+u,1.05,-5.8,1.25,.12,.06,0,'#7a5634'); if((k+i)%2===0){ G.scatola(x+u,1.6,-5.79,.9,.1,.05,.6*0,'#8a6238'); } G.scatola(x+u,2.5,-5.86,1.5,.2,.14,0,'#e2d8c0'); });
    [-4.3,-1.45,1.45].forEach(function(u){ PL.det.colonna(G,x+u,0,-3.6,3.65,.27,MARMO,{n:22}); G.tipo=0; }); G.tipo=1; G.scatola(x,3.65,-4.6,8.6,.45,2.6,0,'#ded4bc'); G.tipo=2; G.scatola(x,4.1,-5.3,8.4,3.6,2.2,0,['#c9b48a','#cfa27c','#d2c096'][i+1]); G.tipo=0; [-2.7,0,2.7].forEach(function(u){ G.scatola(x+u,4.9,-4.17,1.0,1.5,.06,0,'#3a2a1e'); G.tipo=6; G.scatola(x+u,4.9,-4.12,.96,1.46,.05,0,'#7a5634'); G.tipo=0; }); G.tipo=4; G.tetto(x,7.7,-5.3,8.7,3.2,1.3,0,'#b8683f','#c9b48a',.3); G.tipo=0; }
  /* i portatori con la barella */
  G.tipo=6; P.arto(V(-5.6,.86,2.2),V(-1.6,.86,2.5),.045,.045,'#6b4a2c'); P.arto(V(-5.55,.86,2.85),V(-1.55,.86,3.15),.045,.045,'#6b4a2c'); G.tipo=0; P.arto(V(-4.5,1.02,2.6),V(-2.8,1.02,2.74),.2,.15,'#efe7d4'); P.ell(V(-4.75,1.05,2.58),[.17,.16,.15],'#e2d8c0'); P.arto(V(-4.1,1.05,2.63),V(-4.02,1.05,2.64),.215,.215,'#c9bda0'); P.arto(V(-3.4,1.04,2.68),V(-3.32,1.04,2.69),.19,.19,'#c9bda0');
  U(G,-5.9,2.5,-.07,'porta',{veste:'#7a6a52',barba:1}); U(G,-1.3,2.85,-.07,'porta',{veste:'#8a7a5a',capelli:'#2a1c14'});
  /* il carro */
  carretto(G,3.9,1.7,-.06,'teli'); PL.cavallo(G,{x:8.2,z:1.95,y:0,ry:-.06,passo:0,andatura:'passo',fase:.4,bue:true,fine:13,col:'#8a6a4a'}); U(G,1.75,2.5,.0,'spinge',{veste:'#6b5a42',barba:1}); U(G,5.7,3.8,1.9,'fermo',{veste:'#5a5248',velo:'#5a5248',lunga:1});
  /* chi resta: una madre col figlio sulla soglia, un prete, un uomo appoggiato alla colonna */
  donna(G,-.6,-2.5,VERSO,'inginocchio',{veste:'#6a5a4a',velo:'#4a3a4a'}); U(G,.3,-2.3,VERSO,'siede',{bimbo:true,alto:1.05,veste:'#d8c28a'}); U(G,-7.7,3.4,-.05,'passo1',{lunga:1,veste:'#3a3434',velo:'#3a3434',barba:2,capelli:'#8a8178'}); U(G,3.2,-2.3,VERSO+.6,'colpito',{veste:'#b98a52',barba:1});
  donna(G,-3.4,5.4,.9,'inginocchio',{veste:'#3f4a5a',velo:'#d8cdb0'}); if(!v) donna(G,8.6,5.3,2.8,'passo2',{veste:'#8a5a4a',velo:'#8a7a6a'});
  return taglio(esci(G,{cx:v?-1.6:.6,cz:0,w:v?11.6:17,el:13,y:v?3.3:3.4,D:400},{raggio:22,nb:.015,sole:[-.6,.5,.6],csole:[1.05,.92,.76],ccielo:[.68,.74,.86],isole:1.0,icielo:1.0,amb:.26,espo:.98}),v); }
/* ---- 626: l'assalto alle mura ---- */
function assaltoV(v){ var G=new S(), R=dado(41), i, P=new PL.Penna(G,new T.Matrix4(),8); PL.scala=.4; terraA(G,'#b7a870');
  fascia(G,0,0,-3,70,8.4,2.4,0); G.tipo=1; G.scatola(0,8.4,-2.9,70,.25,2.8,0,PIETRA); G.tipo=0; merliA(G,-24,24,8.65,-1.75); fascia(G,-10.4,0,-1.6,6,9.6,6,0); G.tipo=1; G.scatola(-10.4,9.6,-1.6,6.6,.4,6.6,0,PIETRA); G.tipo=0; fascia(G,0,0,-13,80,13.5,3,0); merliA(G,-30,30,13.5,-11.7);
  function scala(x,dx){ G.tipo=6; [-.42,.42].forEach(function(u){ P.arto(V(x+u,0,3.4),V(x+dx+u,8.9,-1.2),.075,.065,'#7a5634'); }); for(i=0;i<15;i++){ var f=.05+i/15.5; P.arto(V(x+dx*f-.42,8.9*f,3.4-4.6*f),V(x+dx*f+.42,8.9*f,3.4-4.6*f),.045,.045,'#a57a48'); } G.tipo=0; }
  scala(-3.6,.3); scala(4.6,-.3);
  [[-3.6,.3,.16,AVA],[-3.6,.3,.42,SLA],[-3.6,.3,.68,AVA],[4.6,-.3,.22,SLA],[4.6,-.3,.52,AVA]].forEach(function(q,j){ var f=q[2]; PL.uomo(G,Object.assign({fine:15,alto:1.76},q[3],{x:q[0]+q[1]*f,y:8.9*f-.75,z:3.75-4.6*f+.12,ry:VIA,posa:'sale',scudo:j%2===0?{tondo:1,col:'#c9803a',bordo:'#3c4a2c'}:null})); });
  /* sul muro: pietre, archi, il vescovo con l'icona */
  [[-6.6,'arco'],[-4.9,'colpisce'],[-1.8,'lancia'],[.2,'arco'],[2.6,'colpisce'],[6.2,'lancia'],[8.2,'arco']].forEach(function(q,j){ PL.uomo(G,Object.assign({fine:15,alto:1.78},ROM,{x:q[0],y:8.65,z:-2.55,ry:VERSO+(j%2?.25:-.25),posa:q[1],lancia:q[1]==='lancia'||q[1]==='colpisce'?true:null,arco:q[1]==='arco'?1:null,scudo:q[1]==='lancia'?ROM.scudo:null})); });
  PL.uomo(G,{x:-9.6,y:10,z:.6,ry:VERSO+.25,posa:'porta',alto:1.8,fine:16,lunga:1,veste:'#f1e9d6',orlo:'#c9a34e',manto:'#6d2358',capelli:'#e2dccf',barba:2});
  G.tipo=0; G.scatola(-9.35,11.0,1.05,.62,.86,.07,-.2,'#c9a34e'); G.scatola(-9.34,11.07,1.1,.48,.72,.05,-.2,'#8a5a34'); P.ell(V(-9.32,11.52,1.13),[.1,.12,.03],'#e6c08a'); P.ell(V(-9.32,11.52,1.115),[.17,.18,.02],'#e8c25a'); P.ell(V(-9.32,11.24,1.13),[.17,.17,.03],'#3a2f5a');
  [[-1.5,6.2,-.4],[2.3,5.4,-.2],[.4,3.4,.5]].forEach(function(q){ P.ell(V(q[0],q[1],q[2]),[.2,.17,.19],'#b9a88a',[1,2,0]); });
  for(i=0;i<9;i++){ var ax=-6+R()*13, ay=2.5+R()*5, az=1+R()*3; P.arto(V(ax,ay,az),V(ax+.35,ay+.62,az-.5),.016,.016,'#5a4430',true); }
  /* a terra: arcieri avari, slavi con gli scudi, un capo a cavallo */
  [[-7.6,5.2,1.2,'arco',AVA],[-5.9,5.7,1.35,'corre',SLA],[-1.9,4.9,1.6,'passo1',SLA],[.4,5.4,1.7,'arco',AVA],[2.3,4.6,1.4,'passo2',SLA],[6.4,4.4,1.9,'spinge',SLA],[7.9,5.6,1.9,'arco',AVA]].forEach(function(q,j){ if(v&&Math.abs(q[0])>7) return; U(G,q[0],q[1],q[2],q[3],Object.assign({},q[4],q[3]==='arco'?{arco:1,elmo:'#a8a8a0'}:{lancia:j%2?true:null,scudo:{tondo:1,col:['#c9803a','#7d8a5a','#a8553a'][j%3],bordo:'#3c4a2c'}})); });
  PL.cavaliere(G,{x:v?3.2:9.6,z:7,y:0,ry:2.5,passo:0,andatura:'passo',fase:.4,lancia:true,veste:'#8a5a3a',manto:'#5a3a24',elmo:'#c9a34e',corazza:'#a8956a',cavallo:{col:'#6a4a30',fine:13},fine:16});
  return taglio(esci(G,{cx:v?.2:-.4,cz:0,w:v?14:20.5,el:9,y:v?6.1:5.9,D:400},Object.assign({},LSOLE,{raggio:26})),v); }
/* ---- 717-718: l'inverno nel campo arabo ---- */
function neve(v){ var G=new S(), R=dado(19), i, P=new PL.Penna(G,new T.Matrix4(),10); PL.scala=.4; G.tipo=0; G.scatola(0,-.4,-6,240,.4,62,0,'#e4ebf0'); for(i=0;i<70;i++) P.ell(V(-24+R()*48,-.12,-22+R()*32),[1.2+R()*2.4,.2+R()*.16,.8+R()*1.4],'#e9eff3');
  /* le mura lontane, con la neve sopra */
  G.tipo=2; G.scatola(0,0,-29,120,2.6,1.2,0,'#a9a290'); G.scatola(0,2.6,-29,120,.18,1.4,0,'#f2f6f8'); G.scatola(0,0,-34,120,4,1.6,0,'#a39c8b'); G.scatola(0,4,-34,120,.22,1.9,0,'#f4f8fa'); for(i=-4;i<=4;i++){ G.scatola(i*9+3.5,0,-33.4,3,5.6,3,0,'#9f9786'); G.scatola(i*9+3.5,5.6,-33.4,3.2,.25,3.2,0,'#f4f8fa'); G.scatola(i*9-1,0,-28.6,2,3.4,1.8,0,'#a9a290'); G.scatola(i*9-1,3.4,-28.6,2.2,.2,2,0,'#f4f8fa'); } G.tipo=0;
  function tendaN(x,z,r,h,col){ G.cilindro(x,0,z,r,h*.45,col,14,r*.92); G.cilindro(x,h*.45,z,r*1.06,h*.55,G.tono(col,.05),14,.08); G.cilindro(x,h*.62,z,r*.79,h*.4,'#f4f8fa',14,.05); G.tipo=6; G.cilindro(x,h*.9,z,.05,.7,'#5a3a20',6); G.tipo=0; G.scatola(x+.2,0,z+r*.98,1.05,h*.42,.14,0,'#3f342a'); }
  tendaN(-7.6,-5.4,2.9,4.4,'#a8895e'); tendaN(6.4,-6.2,3.1,4.6,'#8f7a58'); tendaN(-.8,-11.5,2.8,4.2,'#b39a70'); tendaN(12.5,-14,2.8,4.2,'#a8895e'); tendaN(-15,-14,2.8,4.2,'#8f7a58');
  /* il fuoco e chi si scalda */
  G.tipo=6; for(i=0;i<6;i++){ var a=i*1.05; P.arto(V(cos(a)*.6,.05,1.4+sin(a)*.6),V(-cos(a)*.15,.42,1.4-sin(a)*.15),.07,.06,'#5a3a20'); } G.tipo=0; fiamme(G,0,.12,1.45,1.0,R,.8); sprite(G,0,.6,1.5,1.5,'#ffb050',.22); fumoS(G,.1,1.6,1.3,18,R,.12);
  var AR=[['#8a6a4a','#5a4a3a'],['#c9b38f','#7a5a3a'],['#6d7a6a','#4a4a42'],['#a8553a','#6a4a3a'],['#d8cdb0','#8a7a62'],['#5a6a7a','#3f4650']];
  function ara(x,z,ry,posa,j,o){ return U(G,x,z,ry,posa,Object.assign({lunga:1,veste:AR[j%6][0],manto:AR[j%6][1],velo:AR[(j+2)%6][0],capelli:'#1f1814',barba:j%4===3?0:1,pelle:'#b9835a'},o||{})); }
  ara(-1.7,1.9,-.1,'siede',0); ara(-1.0,.1,-.9,'inginocchio',1); ara(1.1,.2,-2.3,'inginocchio',4); ara(1.8,2.0,PI,'siede',2); ara(-3.4,3.2,.35,'colpito',3); ara(3.6,3.5,2.7,'fermo',5); 
  ara(-6.1,1.3,-.1,'porta',1,{alto:1.72}); if(!v){ ara(6.9,1.0,PI-.2,'passo1',0); ara(8.2,1.6,PI-.2,'passo2',4); }
  PL.cavallo(G,{x:v?4.6:5.2,z:-2.2,y:0,ry:2.8,passo:0,andatura:'passo',fase:.1,fine:13,col:'#7a5a3a',testa:.9}); PL.cavallo(G,{x:-4.4,z:-2.7,y:0,ry:.35,passo:0,andatura:'passo',fase:.6,fine:13,col:'#a08a68',testa:.9});
  for(i=0;i<320;i++) sprite(G,-11+R()*22,R()*11,-3+R()*10,.035+R()*.045,'#ffffff',.9);
  return taglio(esci(G,{cx:0,cz:0,w:v?11.4:16.6,el:12,y:v?3.5:3.7,D:400},{raggio:24,nb:.015,sole:[-.62,.42,.62],csole:[.95,.86,.8],ccielo:[.72,.82,1.0],isole:.8,icielo:1.0,amb:.26,espo:.95}),v); }
/* ===================== 30 dicembre 2026: pezzi realistici per Blender (PL.det) al posto degli schemi. Misure del fascicolo: fossato oltre 20 m per 10, muretto merlato 1,5 m, muro esterno 2 x 9 con torri 12-14, muro interno 5,5 x 12 con torri 15-20 larghe 10-12; fasce di mattoni di circa 40 cm. Finestre, merli e case: schema ===================== */
if(PL.det){ (function(){ var D=PL.det, BUIO='#241b15', PC=['#d6c6a4','#cfbf9c','#dacbab','#c9b996'];
  function volta(G,x,z,ry,mezzo,u,y,r,o){ o=o||{}; var c=cos(ry), s=sin(ry), t=G.tipo, M=new T.Matrix4().makeTranslation(x+u*c+mezzo*s,y,z-u*s+mezzo*c).multiply(new T.Matrix4().makeRotationY(ry)), n=Math.max(9,Math.round(r*PI/.17)), k; G.tipo=0; G.geo(new T.CircleGeometry(r,16,0,PI),M.clone().multiply(new T.Matrix4().makeTranslation(0,0,.035)),BUIO); G.tipo=2; for(k=0;k<n;k++){ var a=(k+.5)/n*PI; G.geo(new T.BoxGeometry(o.alto||.42,(r+.2)*PI/n*.93,.16),M.clone().multiply(new T.Matrix4().makeRotationZ(a)).multiply(new T.Matrix4().makeTranslation(r+(o.alto||.42)/2,0,.03)),G.tono('#b0644b',.14)); } G.tipo=t; }
  function feritoia(b,u,y,h){ b(u,y,.02,.2,h,.05,BUIO,0); b(u-.24,y-.08,.03,.24,h+.16,.1,PC[1],1); b(u+.24,y-.08,.03,.24,h+.16,.1,PC[1],1); }
  function finestrone(G,x,z,ry,mezzo,u,y,w,h){ var b=D.faccia(G,x,z,ry,mezzo); b(u,y,.02,w,h,.05,BUIO,0); b(u,y-.16,.08,w+.4,.16,.22,PC[2],1); volta(G,x,z,ry,mezzo,u,y+h,w/2); }
  fascia=function(G,x,y,z,sx,sy,sz,ry){ var P=1.45, hb=.42, yy=0, k=0, h, t=G.tipo; while(yy<sy-.01){ var st=k%2===0; h=Math.min(st?P-hb:hb,sy-yy); G.tipo=st?1:2; G.scatola(x,y+yy,z,sx+(st?0:.05),h,sz+(st?0:.05),ry,st?PC[(k/2)%4|0]:'#ad6650'); yy+=h; k++; } G.tipo=t; };
  function merlo(G,x,y,z,w,h,d,ry){ var t=G.tipo; G.tipo=1; G.scatola(x,y,z,w,h,d,ry,G.tono(PC[0],.05)); G.scatola(x,y+h,z,w+.12,.12,d+.14,ry,G.tono('#ddd0b2',.04)); G.tipo=t; }
  function fila(G,x0,z0,x1,z1,y,w,h,d,passo){ var L=Math.hypot(x1-x0,z1-z0), n=Math.max(1,Math.round(L/passo)), ry=-Math.atan2(z1-z0,x1-x0), k; for(k=0;k<n;k++){ var f=(k+.5)/n; if(!D.visto(x0+(x1-x0)*f,z0+(z1-z0)*f,h+y,1)) continue; merlo(G,x0+(x1-x0)*f,y,z0+(z1-z0)*f,w,h,d,ry); } }
  merliA=function(G,x0,x1,y,z){ fila(G,x0,z,x1,z,y,1.05,1.35,.6,1.95); G.tipo=1; G.scatola((x0+x1)/2,y,z,x1-x0,.42,.6,0,PC[1]); G.tipo=0; };
  /* buche dei ponteggi e qualche concio piu' chiaro o mancante sulla faccia di un tratto di muro */
  function pelle(G,x,z,ry,mezzo,L,y0,y1,seme){ var b=D.faccia(G,x,z,ry,mezzo,y0), R=dado(seme), i, n=Math.round(L*(y1-y0)/7); D.segni(G,b,-L/2,L/2,0,y1-y0,{ricorsi:false,rappezzi:0,seme:seme}); for(i=0;i<n;i++){ var u=(R()-.5)*(L-1), v=.2+R()*(y1-y0-.8); if((v%1.45)>.76) continue; b(u,v,.0,.34+R()*.3,.22+R()*.05,.05,R()<.25?'#6f614c':G.tono(PC[(R()*4)|0],.16),1); } }
  torreQ=function(G,x,z,w,h,ry,o){ o=o||{}; var k, m=w/2, t=G.tipo; fascia(G,x,0,z,w,h,w,ry); G.tipo=1; G.scatola(x,h-.05,z,w+.5,.38,w+.5,ry,'#dccfb0'); G.scatola(x,h*.56,z,w+.22,.2,w+.22,ry,'#d8caa8'); G.tipo=0;
    for(k=0;k<4;k++){ var a=ry+k*PI/2, c=cos(a), s=sin(a), n=w>9?3:2, e; pelle(G,x,z,a,m,w,0,h*.55,Math.round(x*3+z*7)+k+40); for(e=0;e<n;e++) finestrone(G,x,z,a,m,(e-(n-1)/2)*w/n,h*.64,w>9?1.35:1.1,w>9?1.9:1.5); var b=D.faccia(G,x,z,a,m); if(h>9) [-.22,.22].forEach(function(f){ feritoia(b,f*w,h*.30,1.25); }); 
      var p0=[x-m*c+(m-.1)*s,z+m*s+(m-.1)*c], p1=[x+m*c+(m-.1)*s,z-m*s+(m-.1)*c]; fila(G,p0[0],p0[1],p1[0],p1[1],h+.33,w>9?1.35:1.1,1.45,.62,w>9?2.3:1.95); } G.tipo=t; };
  terraA=function(G,col){ G.tipo=3; G.scatola(0,-.4,0,160,.4,160,0,col||'#b7a27a'); G.tipo=0; }; terraB=terraA;
  /* le case dietro: porte, finestre, gronde; due o tre file */
  sfondo=function(G,seme,z0){ var R=dado(seme), f, x; for(f=0;f<4;f++) for(x=-34+f*2.3;x<34;){ var w=5.2+R()*4.6, h=(R()<.45?3.6:6.7)+(f>1&&R()<.4?3:0), d=6+R()*2, z=z0-1.5-f*8.6-R()*1.4; D.casa(G,{x:x+w/2,z:z,sx:w,sz:d,h:h,ry:(R()-.5)*.07,seme:(R()*9999)|0,lod:f>1?1:0}); if(R()<.34) D.albero(G,x+w+.9,0,z+d*.4,5+R()*5,R()<.4?'cipresso':'leccio',(R()*999)|0); x+=w+(R()<.3?2.2:.25); } };
  tetti=function(G,x,y,z,w,d,h,ry,col){ G.tipo=4; G.tetto(x,y,z,w,d,h,ry,col||'#b8683f','#c9b48a',.4); G.tipo=0; };
  mucchio=function(G,cx,cz,rx,rz,h,n,R){ for(var i=0;i<n*1.5;i++){ var a=R()*6.283, q=Math.sqrt(R()), y=h*Math.pow(1-q,1.1)*(.35+R()*.65), s=.12+R()*R()*.62, m=R(); G.tipo=m<.62?1:m<.86?2:1; D.masso(G,R,cx+cos(a)*q*rx,y+s*.12,cz+sin(a)*q*rz,s,m<.62?G.tono(PC[(R()*4)|0],.18):m<.86?G.tono('#ad6650',.2):G.tono('#a99a80',.2)); } G.tipo=3; for(i=0;i<9;i++){ var b=i*2.4, r=.72*Math.sqrt(i/9); G.cilindro(cx+cos(b)*r*rx,-.1,cz+sin(b)*r*rz,(1-r*.6)*Math.min(rx,rz)*.62,h*(1-r)*.62+.12,G.tono('#b09d78',.08),11,.25); } G.tipo=0; };
  murotto=function(G,x0,x1,z,sp,prof,R){ var L=.46; for(var x=x0;x<x1;x+=L){ var h=Math.max(.3,prof((x-x0)/(x1-x0))+(R()-.5)*.7), f; fascia(G,x+L/2,0,z,L+.012,h,sp*(.94+R()*.06),0); G.tipo=1; for(f=0;f<3;f++) D.masso(G,R,x+L*R(),h-.12+R()*.32,z+(R()-.5)*sp*.8,.26+R()*.28,G.tono(f?'#b5a482':'#a8684f',.16)); G.tipo=0; } };
  murasez=function(G){ PL.scala=.4; var z1=55, z0=-105, L=z1-z0, zc=(z0+z1)/2, zz=-35, k, R=dado(17), i, x; PL.campo={v:{cx:-20,cz:0,w:62,el:24,y:6},r:1/1.5,yaw:.8};
    /* terreno: campo fuori, fossato foderato di muro, terrazze */
    prisma(G,[[-190,-14],[-190,0],[-47,0],[-46.4,-9],[-25.6,-9],[-25,-1.2],[-21,-1.2],[-21,0],[70,0],[70,-14]],z0-6,z1+40,'#9d8c60',3);
    fascia(G,-46.6,-9.2,zc+17,1.1,9.3,L+46,0); fascia(G,-25.3,-9.2,zc+17,1.1,8.05,L+46,0); G.tipo=1; G.scatola(-46.6,.08,zc+17,1.5,.2,L+46,0,'#d8caa8'); G.tipo=3; G.scatola(-36,-9.06,zc+17,19.4,.1,L+46,0,'#7d8a4c'); G.tipo=0;
    for(i=0;i<150;i++){ x=-45+R()*18; var z=z0+R()*(L+30); D.cespuglio(G,x,-9,z,.35+R()*.75,(R()*9999)|0); }
    /* muretto, muro esterno, muro interno con le strade di ronda */
    fascia(G,-20.4,-1.2,zc+17,1.0,1.9,L+46,0); fila(G,-20.6,z0,-20.6,z1+36,.7,.95,.68,.55,1.75);
    fascia(G,-11.5,0,zc+17,2,8.6,L+46,0); G.tipo=1; G.scatola(-11.5,8.6,zc+17,2.4,.28,L+46,0,'#dccfb0'); fila(G,-12.35,z0,-12.35,z1+36,8.88,1.05,1.45,.6,1.95);
    fascia(G,-2.7,0,zc+17,5.5,11.6,L+46,0); G.tipo=1; G.scatola(-2.7,11.6,zc+17,5.9,.3,L+46,0,'#dccfb0'); fila(G,-5.2,z0,-5.2,z1+36,11.9,1.25,1.5,.62,2.15); G.tipo=0;
    pelle(G,-11.5,zc,-PI/2,1.0,L,0,8.4,61); pelle(G,-2.7,zc,-PI/2,2.75,L,0,11.4,62); pelle(G,-20.4,zc,-PI/2,.5,L,-1.1,.6,63);
    /* archi ciechi con le feritoie nel muro esterno (schema) */
    for(k=0;k<Math.floor(L/5);k++){ var bz=z0+2.5+k*5, be=D.faccia(G,-11.5,bz,-PI/2,1); feritoia(be,0,4.4,1.15); }
    for(k=-2;k<3;k++){ torreQ(G,-12.9,zz+12+k*38,6.6,12.6,0); torreQ(G,-2.4,zz+31+k*38,10.6,18.2,0); }
    /* sentieri, erba e sassi sulle terrazze e fuori */
    G.tipo=3; G.scatola(-16.5,.0,zc+17,2.4,.05,L+46,0,'#b9a57c'); G.scatola(-8,.0,zc+17,2.0,.05,L+46,0,'#b9a57c'); G.scatola(-62,.0,zc+17,4.6,.06,L+46,.0,'#c0ad84'); G.tipo=0;
    for(i=0;i<90;i++){ var qx=R()<.5?-19+R()*5:-9.6+R()*3.4; D.cespuglio(G,qx,0,z0+R()*(L+20),.18+R()*.32,(R()*9999)|0); }
    PL.quota=null; D.poderi(G,-150,-52,z0+4,z1+30,77,function(X){ return X>-52||Math.abs(X+62)<4.5; }); for(i=0;i<26;i++) D.albero(G,-66-R()*70,0,z0+R()*(L+20),4.5+R()*6,['olivo','leccio','cipresso'][(R()*3)|0],(R()*9999)|0);
    /* la citta' dietro: una via lungo il muro, case e orti */
    G.tipo=3; G.scatola(4.2,.0,zc+17,6,.06,L+46,0,'#c2b08a'); G.tipo=0;
    for(i=0;i<5;i++) for(var hz=z0+2+R()*3;hz<z1+34;){ var w=6+R()*5, d=7+R()*3, h=R()<.5?3.8:6.8; if(R()<.8) D.casa(G,{x:12.5+i*10.4+R()*1.2,z:hz+w/2,sx:d,sz:w,h:h,ry:(R()-.5)*.06,fronte:3,seme:(R()*9999)|0,lod:i>1?1:0}); else for(k=0;k<3;k++) D.albero(G,10+i*10.4+R()*6,0,hz+R()*w,4+R()*6,R()<.5?'leccio':'cipresso',(R()*9999)|0); hz+=w+(R()<.3?3:.4); }
    /* sentinelle sui tre muri */
    [[-3.6,11.9,zz+20,-1.3,'lancia'],[-3.9,11.9,zz+45,-1.3,'arco'],[-3.4,11.9,zz+58,-1.2,'lancia'],[-3.6,11.9,zz+72,-1.1,'lancia'],[-11.4,8.88,zz+24,-1.4,'lancia'],[-11.3,8.88,zz+36,-1.2,'arco'],[-11.4,8.88,zz+66,-1.5,'lancia']].forEach(function(q){ soldato(G,q[0],q[1],q[2],q[3],q[4],q[4]==='arco'?{lancia:null,scudo:null,arco:1}:{}); });
    PL.campo=null; };
  PL.cost2det={volta:volta,feritoia:feritoia,finestrone:finestrone,merlo:merlo,fila:fila,pelle:pelle,PC:PC};
})(); }
/* la colonna intera, con la statua d'oro */
function foroI(v){ var G=new S(); foro(G); G.p.length=G.p.length; PL.scala=.4; var r=esci(G,{cx:2,cz:6,w:v?36:54,el:10,y:v?16:16.4,D:900},{raggio:50,nb:.03,sole:[-.5,.5,.7]}); r.L=v?1000:1500; r.A=1000; return r; }
var VICINO={}; [['mercato',mercato],['crollo',crolloV],['cantiere',cantiereV],['dentro',dentro],['peste',pesteV],['assedio',assaltoV],['neve',neve],['foro',foroI]].forEach(function(q){ VICINO[q[0]]=function(){ return q[1](false); }; VICINO[q[0]+'_v']=function(){ return q[1](true); }; });
PL.dritto=true;
PL.opere.cost2={quadri:{ foro:function(){ var G=new S(); foro(G); var r=esci(G,{cx:2,cz:10,w:50,el:12,y:14,D:900},{raggio:50,nb:.03,sole:[-.5,.5,.7]}); r.L=1500; r.A=1000; return r; }, foro_v:function(){ var G=new S(); foro(G); var r=esci(G,{cx:2,cz:9,w:34,el:12,y:17,D:900},{raggio:50,nb:.03,sole:[-.5,.5,.7]}); r.L=810; r.A=1080; return r; }, peste:function(){ var G=new S(); peste(G); return gira(esci(G,{cx:0,cz:0,w:22,el:14,y:2.2,D:900},{raggio:44,nb:.015,sole:[-.5,.4,.7]}),.62); }, peste_v:function(){ var G=new S(); peste(G); var r=gira(esci(G,{cx:0,cz:0,w:15,el:14,y:2.4,D:900},{raggio:44,nb:.015,sole:[-.5,.4,.7]}),.62); r.L=810; r.A=1080; return r; }, assedio:function(){ var G=new S(); assedio(G); return gira(esci(G,{cx:-6,cz:4,w:36,el:18,y:6,D:900},{raggio:50,nb:.025,sole:[-.5,.5,.7]}),.5); },  mura:function(){ var G=new S(); murasez(G); return gira(esci(G,{cx:-20,cz:0,w:62,el:24,y:6,D:900},{raggio:70,nb:.04,sole:[-.4,.6,.65]}),.8); }, crollo:function(){ var G=new S(); cantiere(G); return gira(esci(G,{cx:8,cz:0,w:52,el:22,y:6,D:900},{raggio:50,nb:.02,sole:[-.55,.55,.6]}),.25); },
    crollo_v:function(){ var G=new S(); cantiere(G); var r=gira(esci(G,{cx:8,cz:0,w:34,el:22,y:6,D:900},{raggio:50,nb:.02,sole:[-.55,.55,.6]}),.25); r.L=810; r.A=1080; return r; },
    assedio_v:function(){ var G=new S(); assedio(G); var r=gira(esci(G,{cx:-6,cz:4,w:26,el:18,y:7,D:900},{raggio:50,nb:.025,sole:[-.5,.5,.7]}),.5); r.L=810; r.A=1080; return r; },
    cantiere:function(){ var G=new S(); cantiere(G); return gira(esci(G,{cx:3,cz:4,w:30,el:20,y:4,D:900},{raggio:40,nb:.02,sole:[-.55,.55,.6]}),.45); }, cantiere_v:function(){ var G=new S(); cantiere(G); var r=gira(esci(G,{cx:4,cz:5,w:22,el:20,y:4.5,D:900},{raggio:36,nb:.02,sole:[-.55,.55,.6]}),.45); r.L=810; r.A=1080; return r; }, mura_v:function(){ var G=new S(); murasez(G); var r=gira(esci(G,{cx:-24,cz:0,w:48,el:24,y:6,D:900},{raggio:70,nb:.04,sole:[-.4,.6,.65]}),.8); r.L=810; r.A=1080; return r; },  nika:function(){ return nika(false); }, nika_v:function(){ var r=nika(true); r.L=810; r.A=1080; return r; }, fuoco:function(){ return fuocoGreco(false); }, fuoco_v:function(){ var r=fuocoGreco(true); r.L=810; r.A=1080; return r; } }};
Object.assign(PL.opere.cost2.quadri,VICINO);
if(PL.cost2det) Object.assign(PL.cost2det,{S:S,esci:esci,gira:gira,fascia:fascia,torreQ:torreQ,prisma:prisma,sfondo:sfondo,mucchio:mucchio,carretto:carretto,ruotaR:ruotaR,U:U,donna:donna});
})();
