PL.opere.cartagine2={quadri:{}};
/* «La vendetta di Cartagine?», scene da vicino (23 dicembre 2026, sera). Figure alla scala vera (circa 1,8 m), inquadrature larghe 9-16 m.
   TUTTO SCHEMA: case, vesti, pose, numeri e colori sono di fantasia dove il fascicolo (src/testi/dossier/cartagine.md) non dice altro.
   Le tavole usano navi.js e schiere.js (PL.carro). Metri; la figura guarda verso +x, la camera sta a +z. ry=-PI/2: la figura guarda la camera; ry=PI/2: ha le spalle alla camera.
   node src/plastico/scatta.mjs cartagine2 <uscita> 1350x900 96 [quadri]   (404 per cartagine2-suolo.js: voluto) */
document.write('<script src=/src/plastico/navi.js><\/script><script src=/src/plastico/cartagine.js><\/script>');
(function(){ var S=PL.Solidi, dado=PL.dado, V=PL.v3, PI=Math.PI, T=THREE, sin=Math.sin, cos=Math.cos, Q=PL.opere.cartagine2.quadri;
function mix(a,b,k){ return '#'+new T.Color(a).lerp(new T.Color(b),Math.max(0,Math.min(1,k))).getHexString(); }
function rum(x,z){ return .5+.28*Math.sin(x*.21+Math.sin(z*.17)*1.7)+.22*Math.sin(z*.37+1+Math.sin(x*.3)); }
function M0(){ return new T.Matrix4(); }
function esci(G,vista,o,altro,v){ var g=new T.Group(); g.add(G.maglia()); (altro||[]).forEach(function(m){ g.add(m); }); (G.fumi||[]).forEach(function(m){ g.add(m); });
  return {gruppo:g,vista:vista,opzioni:Object.assign({nb:.05,raggio:40,sole:[-.55,.55,.55],csole:[1.25,1.02,.8],ccielo:[.58,.7,.9],isole:1.2,icielo:.95,amb:.24,espo:1.05,ombra:4096},o||{}),L:v?810:1350,A:v?1080:900}; }
function gira(r,a){ var h=new T.Group(); r.gruppo.rotation.y=a; h.add(r.gruppo); r.gruppo=h; var cx=r.vista.cx, cz=r.vista.cz; r.vista=Object.assign({},r.vista,{cx:cx*cos(a)+cz*sin(a),cz:-cx*sin(a)+cz*cos(a)});
  if(r.opzioni.fuochi) r.opzioni.fuochi=r.opzioni.fuochi.map(function(f){ return Object.assign({},f,{x:f.x*cos(a)+f.z*sin(a),z:-f.x*sin(a)+f.z*cos(a)}); }); return r; }
/* fiamme e fumo a immagini sfumate (da cost2.js): niente coni, niente sfere */
var FTX=[]; function texFiamma(v){ if(FTX[v]) return FTX[v]; var W=128, H=256, c=document.createElement('canvas'); c.width=W; c.height=H; var g=c.getContext('2d');
  function forma(sc,dx,top){ var pts=[], n=14, i; for(i=0;i<=n;i++){ var t=i/n, w=Math.sin(Math.PI*Math.pow(t,.72))*W*.42*sc*(1-.28*t); pts.push([W/2+dx*t*t+Math.sin(t*5+v*2)*6*t,H-6-t*(H-14)*top,w]); } g.beginPath(); for(i=0;i<=n;i++) g.lineTo(pts[i][0]+pts[i][2],pts[i][1]); for(i=n;i>=0;i--) g.lineTo(pts[i][0]-pts[i][2]*(1+.1*Math.sin(i*2+v)),pts[i][1]); g.closePath(); }
  var cols=[['rgba(70,12,6,0)','rgba(150,30,10,.8)','rgba(196,44,14,1)',1,0,1],['rgba(200,70,14,0)','rgba(232,100,20,.95)','rgba(244,120,26,1)',.8,-4,.86],['rgba(255,170,50,0)','rgba(255,196,64,.9)','rgba(255,206,84,1)',.56,-6,.6],['rgba(255,244,200,0)','rgba(255,240,180,.7)','rgba(255,250,224,1)',.3,-8,.34]];
  cols.forEach(function(q,k){ var gr=g.createLinearGradient(0,H,0,0); gr.addColorStop(0,q[2]); gr.addColorStop(.5,q[1]); gr.addColorStop(1,q[0]); g.fillStyle=gr; forma(q[3],(v%2?1:-1)*(10+k*4),q[5]); g.fill(); });
  return FTX[v]=new T.CanvasTexture(c); }
function fiamme(G,x,y,z,h,R,k){ (G.fumi=G.fumi||[]); var i, n=Math.round(12*(k||1));
  for(i=0;i<n;i++){ var a=R()*6.28, d=R()*h*.34, hh=h*(.4+R()*.85), ww=hh*(.26+R()*.14), m=new T.SpriteMaterial({map:texFiamma(i%4),transparent:true,depthWrite:false,opacity:.96}), sp=new T.Sprite(m); sp.position.set(x+cos(a)*d,y+hh*.5,z+sin(a)*d*.6+.05*i/n); sp.scale.set(ww,hh,1); m.rotation=(R()-.5)*.22; G.fumi.push(sp); } }
var TXF=null; function texF(){ if(TXF) return TXF; var c=document.createElement('canvas'); c.width=c.height=64; var g=c.getContext('2d'), r=g.createRadialGradient(32,32,0,32,32,32); r.addColorStop(0,'rgba(255,255,255,.9)'); r.addColorStop(.5,'rgba(255,255,255,.4)'); r.addColorStop(1,'rgba(255,255,255,0)'); g.fillStyle=r; g.fillRect(0,0,64,64); return TXF=new T.CanvasTexture(c); }
function sprite(G,x,y,z,r,col,op){ (G.fumi=G.fumi||[]); var m=new T.SpriteMaterial({map:texF(),color:new T.Color(col).convertSRGBToLinear(),opacity:op,transparent:true,depthWrite:false}), sp=new T.Sprite(m); sp.position.set(x,y,z); sp.scale.set(r*2,r*2,1); G.fumi.push(sp); }
function fumoS(G,x,y,z,n,R,k,vx){ for(var i=0;i<n;i++){ var f=i/n, r=(.8+f*3.2)*k, col=['#8d8883','#9d9893','#aca7a2','#bab5b0'][Math.min(3,Math.floor(f*4))]; sprite(G,x+f*f*4*k*(vx==null?1:vx)+(R()-.5)*1.6*k,y+f*8.5*k+R()*.4,z+(R()-.5)*1.4,r*(.7+R()*.6),col,.75*(1-f*.45)); } }
/* colori delle genti */
var ROM={veste:'#a83a2e',calzoni:'#7a5a3a',corazza:'#8d939a',elmo:'#a9afb4',cresta:'#c9a24a',scudo:{col:'#8f2a22',bordo:'#e6cb84'},maniche:true,fine:14},
    PUN={veste:'#e8dcc0',calzoni:'#e8dcc0',elmo:'#b5883a',cresta:false,capelli:'#2a1d15',barba:1,pelle:'#c48a60',scudo:{col:'#b5883a',bordo:'#e8dcc0',tondo:1},maniche:true,fine:14},
    CIV=[{veste:'#c7a877'},{veste:'#a8553d',manto:'#6d5238'},{veste:'#6f8a86'},{veste:'#d8c9a4',manto:'#8a3a2c'},{veste:'#8c7a4e'},{veste:'#e8dcc0',manto:'#7a3a5a'}],
    ORO='#E4B622', OROS='#6E5200',
    VAN={veste:ORO,calzoni:'#7a6a4a',capelli:'#c9a24a',barba:1,barbacol:'#b8923c',maniche:true,pelle:'#d9a07a',fine:14,scudo:{tondo:1,col:'#E4B622',bordo:'#6E5200'}},
    BIZ={veste:'#a8372c',calzoni:'#3d4a6a',corazza:'#9a9a9a',elmo:'#b5883a',cresta:'#a8372c',scudo:{col:'#a8372c',bordo:'#e6cb84',tondo:1},maniche:true,fine:14};
function uo(G,b,x,y,z,ry,posa,o){ return PL.uomo(G,Object.assign({x:x,z:z,y:y,ry:ry,posa:posa,fine:14},b,o||{})); }
function elencoCIV(j){ return CIV[j%CIV.length]; }
function piano(G,x0,x1,z0,z1,col,tipo,y){ G.tipo=tipo==null?3:tipo; G.scatola((x0+x1)/2,(y||0)-.6,(z0+z1)/2,x1-x0,.6,z1-z0,0,col); G.tipo=0; }
/* una facciata su strada: muro, finestre con imposte, balconi di legno, cornicioni, porta. s=+1: la casa sta a x>2.7; la strada e' lungo z */
var CALCE=['#ece1c8','#e4d3ac','#d9c49a','#efe6d2','#d3bd92','#e0c9a4'];
function facciata(G,s,zc,w,h,R,o){ o=o||{}; var d=o.d||9, xs=o.xs==null?2.7:o.xs, col=o.col||CALCE[Math.floor(R()*CALCE.length)], nf=Math.max(1,Math.floor(h/3.4)), f, i, face=s*xs, tp=G.tipo;
  G.tipo=o.mattoni?2:0; G.scatola(s*(xs+d/2),-3,zc,d,h+3,w,0,o.mattoni?G.tono('#b9754f',.1):col); G.tipo=0;
  var nw=Math.max(2,Math.floor(w/3.1));
  for(f=0;f<nf;f++){ var yb=f*3.4+(f?1.0:1.2); if(f>0){ G.scatola(s*(xs-.04),f*3.4-.2,zc,.2,.26,w,0,mix(col,'#fff4dc',.35)); }
    for(i=0;i<nw;i++){ var zz=zc-w/2+(i+.5)*w/nw; if(f===0&&i===Math.floor(nw/2)) continue;
      G.scatola(s*(xs-.05),yb,zz,.12,1.35,.82,0,'#2b2018'); G.scatola(s*(xs-.07),yb-.12,zz,.22,.14,1.1,0,'#f0e6d0'); G.scatola(s*(xs-.07),yb+1.33,zz,.22,.12,1.0,0,mix(col,'#fff4dc',.4));
      var r=R(); if(r<.35){ G.tipo=6; G.scatola(s*(xs-.16),yb-.02,zz-.62,.08,1.4,.42,s*(.2+R()*.6),'#6b4a2c'); G.scatola(s*(xs-.16),yb-.02,zz+.62,.08,1.4,.42,-s*(.2+R()*.6),'#6b4a2c'); G.tipo=0; }
      else if(r<.5){ G.tipo=6; G.scatola(s*(xs-.2),yb-.18,zz,.1,1.55,.95,0,'#7a5634'); G.tipo=0; } }
    if(f>0&&R()<.55){ G.tipo=6; var bz=zc+(R()-.5)*w*.4, bl=Math.min(w*.7,3.4); G.scatola(s*(xs-.55),f*3.4-.1,bz,1.1,.14,bl,0,'#8a6a44'); for(i=0;i<5;i++) G.scatola(s*(xs-1.05),f*3.4+.04,bz-bl/2+i*bl/4,.07,.85,.07,0,'#6b4a2c'); G.scatola(s*(xs-1.05),f*3.4+.88,bz,.09,.07,bl,0,'#6b4a2c'); G.tipo=0; } }
  var pz=zc+(w/nw)*0, door=zc-w/2+(Math.floor(nw/2)+.5)*w/nw; G.scatola(s*(xs-.06),0,door,.14,2.5,1.5,0,'#5d4025'); G.scatola(s*(xs-.1),2.4,door,.2,.18,1.9,0,mix(col,'#fff4dc',.4)); G.scatola(s*(xs-.1),0,door-.9,.2,2.6,.18,0,mix(col,'#fff4dc',.3)); G.scatola(s*(xs-.1),0,door+.9,.2,2.6,.18,0,mix(col,'#fff4dc',.3));
  G.scatola(s*(xs+d/2-.1),h,zc,d+.2,.5,w+.2,0,mix(col,'#fff4dc',.3)); G.tipo=tp; return {x:face,h:h,w:w,zc:zc,nf:nf}; }
function finestraPos(s,zc,w,nf,f,i,xs){ var nw=Math.max(2,Math.floor(w/3.1)); return [s*((xs==null?2.7:xs)+.5), f*3.4, zc-w/2+(i+.5)*w/nw]; }
/* ---------------- 1. «Si combatte casa per casa»: una via stretta fra case alte, i Romani passano da un tetto all'altro su un'asse ---------------- */
function assedio2(v){ var G=new S(), F=[], R=dado(63), i, k, Z0=-44; PL.scala=.6;
  piano(G,-60,60,-60,16,'#a89463',3); G.tipo=1; G.scatola(0,-.05,-22,5.6,.1,70,0,'#b6a885'); G.tipo=0;
  var zs=[], z=-4; var alt=[6.6,15,17,19,16,18,19,17,19], seg=[];
  /* lato destro (x>0), dal fondo alla bocca della via; il lato sinistro comincia piu' indietro */
  var zR=12; for(i=0;i<9;i++){ var w=7.6+R()*2.4, h=i===0?6.8:alt[(i+3)%alt.length]; zR-=w/2; seg.push(['R',zR,w,h]); zR-=w/2; }
  var zL=-7; for(i=0;i<6;i++){ var w2=7.6+R()*2.4, h2=i===0?5.4:alt[(i+1)%alt.length]; zL-=w2/2; seg.push(['L',zL,w2,h2]); zL-=w2/2; }
  var CAS=[]; seg.forEach(function(q,j){ var s=q[0]==='R'?1:-1; CAS.push(Object.assign({s:s},facciata(G,s,q[1],q[2],q[3],dado(j*7+5),{mattoni:j%4===2||(q[0]==='L'&&j===9)}))); });
  var cl=seg.filter(function(q){ return q[0]==='L'; })[0]; G.tipo=0; for(i=0;i<3;i++){ G.scatola(-3.5-i*2.6,1.1,cl[1]+cl[2]/2+.04,.9,1.3,.12,0,'#2b2018'); G.scatola(-3.5-i*2.6,1.0,cl[1]+cl[2]/2+.06,1.2,.14,.14,0,'#f0e6d0'); } G.scatola(-9.2,0,cl[1]+cl[2]/2+.05,1.5,2.4,.14,0,'#5d4025');
  /* terrazze basse: la casa di fronte e quella di sinistra col parapetto, dove si appoggia l'asse */
  /* l'asse fra le due terrazze (quota 6,8) con due soldati sopra */
  var za=-13.5, ya=5.4; G.tipo=6; G.scatola(.6,ya,za,3.4,.14,.7,.0,'#9a7446'); G.scatola(.6,ya-.14,za-.3,3.4,.1,.12,0,'#6b4a2c'); G.scatola(.6,ya-.14,za+.3,3.4,.1,.12,0,'#6b4a2c'); G.scatola(2.4,ya-.2,za,2.2,.14,2.4,0,'#8a6a44'); for(i=0;i<4;i++) G.scatola(1.5+i*.6,ya+.0,za+1.1,.07,.9,.07,0,'#6b4a2c'); G.tipo=0;
  uo(G,ROM,-.3,ya+.14,za,PI,'passo1',{lancia:true,asta:[1.3,.8],alto:1.8}); uo(G,ROM,1.2,ya+.14,za,PI,'passo2',{lancia:null,alto:1.8,scudo:ROM.scudo});
  /* difensori alle finestre e sulle terrazze, che lanciano tegole e pietre dall'alto */
  [[1,-1,1,0],[1,-10,1,1],[1,-19,1,1],[1,-28,2,0],[1,-13,2,0]].forEach(function(q,j){ var c=CAS.filter(function(c){ return c.s===q[0]&&Math.abs(c.zc-q[1])<c.w/2+1&&c.nf>q[2]; })[0]; if(!c) return; var p=finestraPos(c.s,c.zc,c.w,c.nf,q[2],q[3]); G.tipo=6; G.scatola(c.s*2.0,p[1]-.1,p[2],1.6,.12,1.6,0,'#8a6a44'); G.tipo=0; uo(G,PUN,c.s*2.0-c.s*.1,p[1]+.02,p[2],c.s>0?PI-.6:.6,'colpisce',{lancia:null,scudo:null,alto:1.85}); });
  uo(G,PUN,-3.6,ya+.02,za-.5,.3,'colpisce',{lancia:null,scudo:null,alto:1.85}); uo(G,PUN,-4.4,ya+.02,za-3.2,.5,'lancia',{lancia:null,scudo:PUN.scudo,alto:1.85}); uo(G,PUN,-3.5,ya+.02,za+2.6,.2,'colpisce',{lancia:null,scudo:null,alto:1.85});
  /* i legionari nella via, in colonna dietro gli scudi; i primi a destra tengono lo scudo sopra la testa */
  var rm=[[-.9,-4.8,'colpisce'],[.9,-5.8,'lancia'],[-.8,-7.1,'lancia'],[1,-8.1,'passo2'],[-1,-9,'passo1'],[.2,-9.9,'lancia'],[-1.1,-11,'lancia'],[1,-11.9,'passo1']];
  rm.forEach(function(q,j){ uo(G,ROM,q[0],0,q[1],-PI/2+.9+(j%2?.25:-.25),q[2],{lancia:q[2]==='lancia'?true:[1,.2,0],asta:[1.35,.8],alto:1.78+(j%3)*.04,varia:null}); });
  /* un ferito appoggiato al muro e un compagno che gli porge l'acqua */
  uo(G,ROM,2.0,0,-2,PI+.4,'fermo',{lancia:null,alto:1.76}); uo(G,ROM,1.6,0,-3.1,.4,'porta',{lancia:null,alto:1.78});
  /* fuoco e fumo in fondo (sfumati), e nelle finestre alte delle case lontane */
  var fi=[[1,-33,6.4],[-1,-40,5.2],[1,-26,10.5]]; fi.forEach(function(q){ fiamme(G,q[0]*3.3,q[2],q[1],1.9,R,.8); F.push({x:q[0]*3.2,y:q[2]+1,z:q[1],col:'#ff9a3c',f:3.2,d:22}); });
  fumoS(G,3.4,7.5,-33,18,R,1.8,.3); fumoS(G,-3.4,6.5,-40,18,R,2,-.3); fumoS(G,3,12,-26,14,R,1.5,.5); fiamme(G,3.3,4.2,-1.0,1.5,R,.8); fumoS(G,3.3,5.5,-1.0,12,R,1.1,-.4); F.push({x:3,y:4.6,z:-1,col:'#ff9a3c',f:3,d:14}); fumoS(G,-6,8,-24,12,R,1.8,.4); fumoS(G,-4,11,-33,12,R,2,.2);
  return gira(esci(G,v?{cx:-.6,cz:-12,w:9.6,el:8,y:5.3,D:900}:{cx:.8,cz:-9.5,w:13,el:8,y:3.6,D:900},{raggio:50,nb:.04,sole:[-.35,.5,.75],csole:[1.3,1.0,.74],ccielo:[.55,.62,.82],isole:1.3,icielo:.9,fuochi:F},null,v),v?.62:.58); }
Q.assedio2=function(){ return assedio2(0); }; Q.assedio2_v=function(){ return assedio2(1); };
/*FINE1*/
/* ---------------- 2. «Scipione guarda e piange»: Scipione e Polibio vicini, la citta' in fiamme in lontananza, tramonto ---------------- */
function fuoco2(v,var_){ var G=new S(), G2=new S(), R=dado(77), K=.036, i, K0=PL.kt; PL.scala=1.5;
  var hf=function(x,z){ return .3*Math.sin(x*.4)*Math.sin(z*.5+1)-Math.max(0,z-1.5)*.15; };
  piano(G,-14,14,-9,9,'#8a7a50',3); G.tipo=3; for(i=0;i<130;i++){ var gx=-11+R()*22, gz=-6+R()*10; for(var k=0;k<3;k++){ var a=gx+(R()-.5)*.25, b=gz+(R()-.5)*.2; G.tri([a-.03,0,b],[a+.03,0,b],[a+(R()-.5)*.18,.12+R()*.3,b],G.tono(R()<.5?'#8f9a4c':'#76823c',.18)); } } G.tipo=0;
  var P=new PL.Penna(G,M0(),8); [[-4.4,1.4,.5],[4.2,.4,.4],[5.6,2.8,.6],[-6,2.6,.7]].forEach(function(q){ P.ell(V(q[0],q[2]*.4,q[1]),[q[2],q[2]*.55,q[2]*.8],'#b3a283'); });
  /* Scipione (profilo, guarda la citta' a destra, la mano destra al volto), Polibio accanto, due ufficiali piu' indietro */
  var ex={Bd:[[55,8,125]][0],Bs:[8,10,40]};
  PL.uomo(G,{x:.6,z:.6,y:0,ry:-.3,posa:'fermo',ritocca:ex,alto:1.85,veste:'#c9b8a0',corazza:'#c9a24a',manto:'#9a2f2a',clamide:true,mantoLungo:1.1,vento:.35,capelli:'#4a3323',pelle:'#d6a078',scudo:null,fine:16,maniche:false,calzoni:'#d6a078'});
  PL.uomo(G,{x:-1.3,z:.9,y:0,ry:.3,posa:'parla',alto:1.72,veste:'#e8e0cc',manto:'#c8b89a',clamide:true,capelli:'#cfcfcf',barba:2,barbacol:'#cfcfcf',pelle:'#d6a078',fine:16});
  uo(G,ROM,3.0,0,-.7,-.5,'lancia',{lancia:true,asta:[1.6,1],alto:1.8}); uo(G,ROM,-3.4,0,-.5,.6,'lancia',{lancia:true,asta:[1.6,1],alto:1.8}); uo(G,ROM,-4.6,0,.8,.9,'fermo',{lancia:null,alto:1.8});
  /* la citta' a miniatura, dietro, con fiamme e fumo a immagini sfumate */
  PL.scala=3; var HB=K0.hBase; K0.terra(G2,{x0:-380,x1:520,z0:-300,z1:140,p:3.5,h:HB,c:K0.cBase}); K0.mare(G2,{x0:-380,x1:520,z0:-120,z1:330,p:4,k:.1,a:'#25506a',b:'#3f7d8c'});
  var occ=[]; K0.abitato(G2,{x0:-260,x1:380,z0:-250,z1:58,p:14,alte:1,seme:7,occ:occ,vuoti:.04,F:null}); K0.porti(G2,{}); var hb=HB(K0.BIRSA[0],K0.BIRSA[1]); G2.tipo=1; G2.scatola(K0.BIRSA[0],hb-6,K0.BIRSA[1],50,8,44,0,'#d9ccb0'); G2.tipo=0; K0.tempio(G2,K0.BIRSA[0],hb+2,K0.BIRSA[1]+1,16,24,0,{h:10});
  var m2=G2.maglia(), px=v?.6:2.8, pz=-17, cx0=40, cz0=-50; m2.scale.set(K,K,K); m2.position.set(px-K*cx0,-.55-K*3,pz-K*cz0);
  var Rf=dado(3), F=[]; function W(x,z,y){ return [px+(x-cx0)*K,(y-3)*K-.4,pz+(z-cz0)*K]; }
  for(i=0;i<46;i++){ var fx=K0.BIRSA[0]+(Rf()-.5)*150, fz=K0.BIRSA[1]+10+(Rf()-.5)*90, q=W(fx,fz,HB(fx,fz)+9), hh=.22+Rf()*.5; fiamme(G,q[0],q[1],q[2],hh*1.3,Rf,.3); sprite(G,q[0],q[1]+hh*.3,q[2]+.05,hh*1.1,'#ff8a24',.5); }
  for(i=0;i<14;i++){ var gx2=-200+Rf()*520, gz2=-200+Rf()*230, q2=W(gx2,gz2,HB(gx2,gz2)+5); if(Rf()<.7){ fiamme(G,q2[0],q2[1],q2[2],.15+Rf()*.3,Rf,.3); sprite(G,q2[0],q2[1]+.1,q2[2],.3,'#ff8a24',.4); } }
  var qb=W(K0.BIRSA[0]-10,K0.BIRSA[1]+10,HB(K0.BIRSA[0],K0.BIRSA[1])+4); fumoS(G,qb[0],qb[1],qb[2],26,Rf,1.7,1.6); var q3=W(20,-80,6); fumoS(G,q3[0],q3[1],q3[2],16,Rf,1.2,1.4); var q4=W(150,-60,5); fumoS(G,q4[0],q4[1],q4[2],16,Rf,1.2,1.7);
  return esci(G,v?{cx:.2,cz:-1.5,w:5.4,el:7,y:2.8}:{cx:.9,cz:-2,w:8,el:7,y:2.2},{raggio:24,nb:.02,sole:[-.8,.18,.5],csole:[1.7,.78,.32],ccielo:[.3,.36,.66],isole:1.15,icielo:.5,amb:.1,espo:1.15,fuochi:F},[m2],v); }
Q.fuoco2=function(){ return fuoco2(0); }; Q.fuoco2_v=function(){ return fuoco2(1); };
/*FINE2*/
/* ---------------- 3. «Le mura e la porta aperta» (439): Genserico entra con il suo popolo; e 533: Belisario entra con i soldati in ordine ---------------- */
function bue2(G,x,z,ry,col){ PL.cavallo(G,{x:x,z:z,y:0,ry:ry,passo:0,andatura:'passo',fase:.4,bue:true,fine:12,col:col||'#8a6a4a',sella:false}); }
/* oltre l'arco: la strada che prosegue fra i campi, filari di alberi e colline lontane */
function campagna(G,K0,R,k){ var i, P=new PL.Penna(G,M0(),10), h0=function(){ return 0; };
  G.tipo=1; G.scatola(0,-.04,-48,7,.1,64,0,'#c2b48f'); G.tipo=0;
  [[-30,-40,14,'#b9a45e'],[26,-36,16,'#8f9f55'],[-24,-62,18,'#9aa860'],[30,-60,16,'#c0aa62']].forEach(function(q){ G.tipo=3; G.scatola(q[0],-.02,q[1],q[2]*1.6,.06,q[2],0,q[3]); G.tipo=0; });
  function albero(x,z,s){ G.tipo=0; G.cilindro(x,0,z,.07*s,1.3*s,'#6a4a2a',5,.8); P.ell(V(x,1.6*s,z),[.55*s,.5*s,.55*s],R()<.5?'#6f8a3e':'#5d7a38'); }
  for(i=0;i<14;i++){ var s2=i%2?1:-1; albero(s2*(6+(i%4)*3.5),-44-i*2.2,.8+(i%3)*.1); }
  for(i=0;i<8;i++){ var cx=-38+R()*76, cz=-52-R()*20; if(Math.abs(cx)<7) continue; albero(cx,cz,.75); }
  [[-46,-74,34,9,'#8f9c7e'],[10,-78,48,12,'#8795a0'],[52,-72,30,8,'#97a487']].forEach(function(q){ P.ell(V(q[0],-3,q[1]),[q[2],q[3],q[2]*.35],q[4]); }); }
function porta2(k,v){ var G=new S(), R=dado(k?88:44), i, j, K0=PL.kt, hh0=function(){ return 0; }; PL.scala=.55; var F=[];
  piano(G,-70,70,-16,60,'#b9a77a',3); G.tipo=1; G.scatola(0,-.05,20,8,.1,70,0,'#b6a885'); G.tipo=0; piano(G,-70,70,-80,-16,'#a0a65e',3); campagna(G,K0,R,k);
  G.tipo=1; G.pannello([-22,-14],[22,-14],0,10,[{u:22,w:6.6,b:0,h:7.6,arco:1}],3.6,[0,-1],'#d8cdb4'); G.tipo=0;
  for(i=0;i<46;i++){ var mx=-22+i*.96; if(Math.abs(mx)<3.6) continue; G.scatola(mx,10,-14.6,.7,.9,.9,0,'#e2d7bd'); }
  [-1,1].forEach(function(s){ K0.torre(G,s*9.8,0,-14,6.6,13.5,'#d3c8ae'); K0.torre(G,s*21,0,-14,6.4,12,'#d3c8ae'); });
  /* stendardi sulle torri: in oro per i Vandali, in rosso e oro per Belisario */
  [-1,1].forEach(function(s){ G.tipo=6; G.cilindro(s*9.8,14.4,-12.2,.06,3.6,'#5a3a20',6); G.tipo=0; var c=k?'#a8372c':ORO; G.quad([s*9.8,17.8,-12.2],[s*9.8+1.7,17.5,-12.2],[s*9.8+1.7,16.2,-12.2],[s*9.8,16.5,-12.2],c); G.quad([s*9.8,16.5,-12.2],[s*9.8+1.7,16.2,-12.2],[s*9.8+1.7,17.5,-12.2],[s*9.8,17.8,-12.2],c); });
  /* case della citta' ai lati della via (le facce verso la via) */
  [-1,1].forEach(function(s){ facciata(G,s,-9.6,7.4,8.6+(s>0?3:0),dado((s>0?5:9)+k),{xs:8.4,d:6}); });
  /* lampade e fiaccole accese sui due lati (533) o solo la luce del giorno (439) */
  if(k) [[-7.2,-9.4],[7.2,-9.4],[-7.4,0],[7.4,0],[-4.2,-13.4],[4.2,-13.4]].forEach(function(q){ G.tipo=6; G.cilindro(q[0],0,q[1],.07,2.5,'#5a3a20',6); G.tipo=0; G.scatola(q[0],2.5,q[1],.3,.18,.3,0,'#6b4a2c'); fiamme(G,q[0],2.65,q[1],.5,R,.25); sprite(G,q[0],2.9,q[1],.9,'#ffb040',.55); F.push({x:q[0],y:2.9,z:q[1]+.5,col:'#ffb040',f:1.6,d:9}); });
  /* la gente della citta' ai due lati: guarda chi entra */
  var cit=[[-6.2,-6.5,'parla'],[-5.4,-4.6,'fermo'],[-7.4,-2.4,'fermo'],[-6.4,.8,'parla'],[-5.6,3.4,'fermo'],[-7.2,5.4,'passo1'],[5.8,-6,'fermo'],[6.6,-3.4,'parla'],[5.4,-1.2,'fermo'],[6.9,1.6,'fermo'],[5.6,4.4,'parla'],[7,7,'fermo']];
  cit.forEach(function(q,j){ var l=q[0]<0, don=j%4===1; uo(G,elencoCIV(j),q[0],0,q[1],l?-.5-(j%3)*.15:PI+.5+(j%3)*.15,q[2],Object.assign({alto:1.7+(j%3)*.05,fine:14},don?{lunga:1,donna:true,velo:'#e8dfcc',alto:1.6}:{})); });
  uo(G,{lunga:1,donna:true,velo:'#7a4a6a',veste:'#c9b38f'},-4.7,0,-3.2,-.3,'fermo',{alto:1.6}); uo(G,{bimbo:true,veste:'#d8c28a'},-5.4,0,-3.3,-.5,'fermo',{alto:1.05});
  if(!k){
    /* Genserico a cavallo, due cavalieri ai lati, i guerrieri a piedi, i carri con le famiglie, i buoi, il bestiame */
    var VC=Object.assign({},VAN,{scudo:VAN.scudo});
    PL.cavaliere(G,Object.assign({x:-.4,z:.5,y:0,ry:-PI/2,passo:0,lancia:null,alto:1.88,cavallo:{col:'#e0d6c2',sella:'#6E5200',pettorale:ORO},manto:'#8a1f2a',capelli:'#c9a24a',barba:2,diadema:'#c9a24a'},{veste:ORO,calzoni:'#7a6a4a',maniche:true,fine:14}));
    PL.cavaliere(G,Object.assign({x:-3.1,z:-2.6,y:0,ry:-PI/2,passo:0,lancia:[.2,1,0],asta:[1.9,.9],alto:1.85,cavallo:{col:'#5a3a26',sella:'#5a4630'}},VC)); PL.cavaliere(G,Object.assign({x:2.6,z:-3,y:0,ry:-PI/2,passo:0,lancia:[.2,1,0],asta:[1.9,.9],alto:1.85,cavallo:{col:'#7a5233',sella:'#5a4630'}},VC));
    [[-2,4.2],[2.2,3.6],[-3.4,-.4],[3.4,.2],[.4,-5]].forEach(function(q,j){ uo(G,VAN,q[0],0,q[1],-PI/2+(j%2?.25:-.2),j%2?'passo1':'passo2',{alto:1.85,lancia:j%2?true:null,asta:[1.5,.9],capelli:['#c9a24a','#8a6a3a','#d8b85a'][j%3]}); });
    carro(G,-1.5,-7.4,-PI/2,R,0); bue2(G,-1.5,-4.1,-PI/2,'#8a6a4a'); bue2(G,-.6,-4.1,-PI/2,'#9a7a5a'); carro(G,2.6,-10,-PI/2,R,3); bue2(G,2.6,-6.8,-PI/2);
    function famiglia(cx,cz,j){ uo(G,{lunga:1,donna:true,velo:'#e4c8d0',veste:'#8a6a3a'},cx,1.0,cz,-PI/2,'siede',{alto:1.6,pelle:'#d9a07a'}); uo(G,{bimbo:true,veste:ORO},cx+.5,1.0,cz+.3,-PI/2,'siede',{alto:1.05}); }
    famiglia(-1.5,-5.7); famiglia(2.6,-8.3);
    [[-6,1.8],[5,2.4]].forEach(function(q,j){ uo(G,{lunga:1,donna:true,velo:j?'#d8c9a4':'#c9a24a',veste:j?'#6f8a86':'#8a6a3a'},q[0]+(j?-4.5:4.5),0,q[1]-4,-PI/2+.2,'passo1',{alto:1.6}); uo(G,{bimbo:true,veste:ORO},q[0]+(j?-3.9:3.9),0,q[1]-3.4,-PI/2,'passo2',{alto:1.05}); });
    uo(G,{veste:'#b9a37a',calzoni:'#7a6a4a',capelli:'#cfcfcf',barba:2,barbacol:'#cfcfcf'},4.6,0,-5.4,-PI/2+.2,'passo1',{alto:1.7}); uo(G,VAN,-4.8,0,-6.2,-PI/2-.2,'passo2',{alto:1.85,lancia:true,asta:[1.5,.9]});
    G.tipo=6; [[-2.4,-13.6],[2.4,-13.6]].forEach(function(q){ G.cilindro(q[0],0,q[1],.06,3.4,'#5a3a20',6); G.tipo=0; G.quad([q[0],3.4,q[1]],[q[0]+1.3,3.2,q[1]],[q[0]+1.3,2.1,q[1]],[q[0],2.3,q[1]],ORO); G.quad([q[0],2.3,q[1]],[q[0]+1.3,2.1,q[1]],[q[0]+1.3,3.2,q[1]],[q[0],3.4,q[1]],ORO); G.tipo=6; });
    G.tipo=0;
  } else {
    /* Belisario a cavallo con la guardia, e le file dei soldati in ordine con le insegne */
    PL.cavaliere(G,{x:0,z:.8,y:0,ry:-PI/2,passo:0,lancia:null,alto:1.9,cavallo:{col:'#2e2a26',sella:'#a8372c',pettorale:'#c9a23e'},corazza:'#c9b26a',veste:'#a8372c',manto:'#7c1f2a',elmo:'#d5d0b8',cresta:'#c22f24',calzoni:'#3d4a6a',maniche:true,fine:14});
    [[-2.7,-1.6],[2.7,-1.6]].forEach(function(q){ PL.cavaliere(G,Object.assign({x:q[0],z:q[1],y:0,ry:-PI/2,passo:0,lancia:[.2,1,0],asta:[1.9,.9],alto:1.85,cavallo:{col:'#6a4a30',sella:'#a8372c'}},BIZ)); });
    for(j=0;j<12;j++){ var fx=(j%2?1:-1)*1.15, fz=-5.6-Math.floor(j/2)*2.3; uo(G,BIZ,fx,0,fz,-PI/2,(j%4<2)?'passo1':'passo2',{alto:1.82,lancia:true,asta:[1.5,.9],scudo:BIZ.scudo}); }
    [[-2.1,-6],[2.1,-6]].forEach(function(q){ uo(G,BIZ,q[0],0,q[1],-PI/2,'fermo',{alto:1.85,lancia:true,asta:[1.5,.9],scudo:BIZ.scudo}); G.tipo=6; G.cilindro(q[0]+(q[0]<0?.4:-.4),0,q[1],.05,3.3,'#5a3a20',6); G.tipo=0; G.quad([q[0],3.3,q[1]+.1],[q[0],3.3,q[1]+1.1],[q[0],2.4,q[1]+1.1],[q[0],2.4,q[1]+.1],'#a8372c'); });
    uo(G,{veste:'#e8dcc0',lunga:1,manto:'#4a2f5a',clamide:1,capelli:'#8f877b',barba:1,barbacol:'#8f877b'},-5.6,0,-2.8,-.5,'parla',{alto:1.78}); uo(G,{lunga:1,donna:true,velo:'#e8dfcc',veste:'#6f8a86'},5,0,-4.2,PI+.6,'fermo',{alto:1.6}); uo(G,{bimbo:true,veste:'#d8c28a'},5.7,0,-4.1,PI+.5,'fermo',{alto:1.05});
  }
  var vi={cx:0,cz:-1.2,w:v?8.6:12.5,el:11,y:v?3.4:3.3};
  return gira(esci(G,vi,{raggio:44,nb:.05,sole:k?[-.5,.5,.6]:[-.6,.45,.55],csole:k?[1.3,1.0,.74]:[1.3,1.02,.8],ccielo:[.55,.66,.86],isole:1.25,icielo:.9,fuochi:F},null,v),k?-.2:.2); }
Q.porta439=function(){ return porta2(0,0); }; Q.porta439_v=function(){ return porta2(0,1); }; Q.porta533=function(){ return porta2(1,0); }; Q.porta533_v=function(){ return porta2(1,1); };
function carro(G,x,z,ry,R,q){ PL.carro(G,x,z,ry,R,q); }
/*FINE3*/
/* ---------------- 4. «Il carico torna a Cartagine» (455): molo con la nave e lo scarico; la famiglia divisa. E la basilica del vescovo Deogratias ---------------- */
function candelabro(G,x,y,z,h){ var P=new PL.Penna(G,M0(),7), c='#d9a93c', i; G.tipo=0; P.arto(V(x,y,z),V(x,y+h,z),.05*h/1.2,.035*h/1.2,c); P.ell(V(x,y+.03,z),[.18*h/1.2,.05,.18*h/1.2],c);
  for(i=-3;i<=3;i++){ if(!i) continue; var a=Math.abs(i), sg=i>0?1:-1, tp=V(x+sg*a*.13*h/1.2,y+h*(.62+.1*(3-a)*.3),z); P.arto(V(x,y+h*.3,z),V(x+sg*a*.07*h/1.2,y+h*.42,z),.022*h/1.2,.022*h/1.2,c); P.arto(V(x+sg*a*.07*h/1.2,y+h*.42,z),tp,.02*h/1.2,.02*h/1.2,c); P.ell(tp,[.03,.025,.03],'#fff0b0'); } P.ell(V(x,y+h,z),[.03,.025,.03],'#fff0b0'); }
function vaso(G,x,y,z,k,col){ var P=new PL.Penna(G,M0(),8), c=col||'#d9a93c'; P.ell(V(x,y+.1*k,z),[.09*k,.1*k,.09*k],c); P.arto(V(x,y+.2*k,z),V(x,y+.3*k,z),.03*k,.03*k,c); P.ell(V(x,y+.34*k,z),[.1*k,.04*k,.1*k],c); }
function cassa(G,x,y,z,ry,w,h,d){ G.tipo=6; G.scatola(x,y,z,w,h,d,ry,'#7a5634'); G.tipo=0; G.scatola(x,y+h*.2,z,w+.04,.07,d+.04,ry,'#d9a93c'); G.scatola(x,y+h*.7,z,w+.04,.07,d+.04,ry,'#d9a93c'); }
function statua(G,x,y,z){ G.tipo=1; G.scatola(x,y,z,.9,.55,.9,0,'#d6c9a8'); G.tipo=0; uo(G,{veste:'#ece6d6',calzoni:'#ece6d6',pelle:'#e6e0cf',capelli:'#e2dccb',manto:'#ece6d6',clamide:1,mantoLungo:1},x,y+.55,z,-PI/2+.3,'fermo',{alto:1.85,fine:16,maniche:false}); }
function statuetta(G,x,y,z){ var P=new PL.Penna(G,M0(),8); G.tipo=1; G.scatola(x,y,z,.8,.5,.8,0,'#d6c9a8'); G.tipo=0; P.arto(V(x,y+.5,z),V(x,y+1.9,z),.28,.2,'#e6dec8'); P.ell(V(x,y+2.15,z),[.17,.22,.17],'#e6dec8'); P.arto(V(x,y+1.7,z),V(x+.4,y+1.4,z),.07,.06,'#e6dec8'); }
function molo(v){ var G=new S(), R=dado(99), i, F=[]; PL.scala=.55; var K0=PL.kt;
  piano(G,-40,40,0,26,'#cfc4aa',1,.9); G.tipo=1; G.scatola(0,-.4,-.3,80,1.4,.7,0,'#b8ab8b'); G.tipo=0;
  PL.mare(G,{x0:-40,x1:40,z0:-30,z1:-.1,p:.5,k:.25,a:'#2b6f84',b:'#58a0ac'});
  /* la nave attraccata dietro lo scaricatore (a destra la prua), il mare e la riva lontana */
  var N=PL.oneraria(G,{x:-2.5,z:-5.4,y:.25,ry:0,k:.5,fine:14,carico:true,vela:false,gonfia:1.2});
  G.tipo=1; G.scatola(0,-2,-34,80,3,3,0,'#cdbf9f'); G.tipo=0; [[-24,-35],[-10,-35],[6,-35],[22,-35]].forEach(function(q,j){ K0.casa(G,q[0],0,q[1],9,7,5+j%2*2,0,{R:dado(j+9),tetto:1,col:'#e0d2ae',senzaDettagli:1}); });
  G.tipo=6; for(i=0;i<5;i++) G.cilindro(-18+i*9,.9,.9,.14,.5,'#3a2c20',6); G.scatola(-5,.62,-3.1,1,.1,3.2,0,'#9a7446'); G.tipo=0;
  var P=new PL.Penna(G,M0(),8), Y=.95;
  cassa(G,-5.2,Y,2.2,-.3,1.1,.7,.7); cassa(G,-6.3,Y,1.6,.2,.9,.6,.7); cassa(G,-5.7,Y+.7,2.0,.1,.8,.5,.6); cassa(G,-2.4,Y,3.4,.3,.9,.6,.8); candelabro(G,-1.4,Y,3.1,1.4); for(i=0;i<5;i++) P.ell(V(-8.2+i*.45,Y+.4,3.2-(i%2)*.35),[.2,.4,.2],'#b8693f'); statua(G,-.8,Y,4.6); cassa(G,-3.3,Y,2.9,.2,.8,.5,.6); cassa(G,-3.7,Y+.7,2.7,-.1,.7,.45,.55);
  for(i=0;i<4;i++){ P.ell(V(-7+i*.4,Y+.38,3.6-(i%2)*.3),[.18,.36,.18],'#c27a4a'); }
  candelabro(G,.4,Y,2.2,1.5);
  [[-6,-.2,'porta',1],[-1.5,-1.4,'passo1',2],[2.4,-1.1,'passo2',3],[-2.8,.4,'porta',4]].forEach(function(q,j){ uo(G,elencoCIV(j+2),q[0],Y,-q[1]+1.2,j===1||j===2?.1:-PI-.1,q[2],{alto:1.75,lancia:null,maniche:false}); });
  uo(G,VAN,-.3,Y,1.9,-PI*.35,'parla',{alto:1.86,lancia:null,scudo:null}); uo(G,{veste:'#e8dcc0',calzoni:'#8a7a5a',capelli:'#3a2a1c'},-5.2,Y,1.7,-PI/2*.4,'porta',{alto:1.72});
  vaso(G,-5.7,Y+1.0,.3,1.3); cassa(G,-.6,Y+.82,.6,-.2,.5,.35,.4);
  G.tipo=6; G.scatola(-9,Y+.55,4.2,.1,.1,2.4,0,'#6b4a2c'); G.scatola(-9.7,Y+.55,4.2,.1,.1,2.4,0,'#6b4a2c'); G.tipo=0; var Ps=new PL.Penna(G,M0(),10); Ps.arto(V(-9.35,Y+.7,4.2),V(-9.35,Y+2.3,4.2),.3,.22,'#e6dec8'); Ps.ell(V(-9.35,Y+2.55,4.2),[.2,.26,.2],'#e6dec8');
  uo(G,{veste:'#b98a52',calzoni:'#6b5a42',capelli:'#2a1c14'},-9.35,Y,5.5,-PI/2,'porta',{alto:1.7}); uo(G,{veste:'#7d8a5a',calzoni:'#6b5a42',capelli:'#4a3323'},-9.35,Y,2.8,PI/2,'porta',{alto:1.72});
  /* la famiglia divisa: il padre portato via da un guardiano, la madre con i bambini che lo cerca */
  uo(G,{veste:'#b9a37a',calzoni:'#8a7550',capelli:'#3a2a1c',barba:1},8.4,Y,2.3,PI-.2,'prigione',{alto:1.74}); uo(G,VAN,9.9,Y,2.1,PI-.1,'colpisce',{alto:1.88,lancia:null,scudo:null,spada:null});
  uo(G,{lunga:1,donna:true,velo:'#a8553d',veste:'#6f8a86',manto:'#d8c9a4'},5.6,Y,2.7,.15,'parla',{alto:1.62,pelle:'#d6a078',ritocca:{Bd:[75,12,120],Bs:[10,10,40]}});
  uo(G,{bimbo:true,veste:'#d8c28a'},6.4,Y,3.6,-.2,'fermo',{alto:1.05}); uo(G,{bimbo:true,veste:'#c7a877'},4.8,Y,3.7,-.5,'fermo',{alto:1.2});
  [[11.8,5.2],[13,3.4]].forEach(function(q,j){ uo(G,j?{lunga:1,donna:true,velo:'#e8dfcc',veste:'#8c7a4e'}:{veste:'#9a8a6a',calzoni:'#6d5a42',capelli:'#2a1d15'},q[0],Y,q[1],-PI/2+.5,j?'siede':'prigione',{alto:j?1.55:1.72}); });
  uo(G,VAN,4,Y,6,.2,'lancia',{alto:1.88,lancia:true,asta:[1.5,.9]});
  return esci(G,v?{cx:.4,cz:-.4,w:7.4,el:19,y:2.3}:{cx:.6,cz:-.8,w:12,el:19,y:2.4},{raggio:34,nb:.05,sole:[-.55,.55,.55],csole:[1.25,1.02,.8],ccielo:[.58,.7,.9],isole:1.2,icielo:.95},null,v); }
Q.molo=function(){ return molo(0); }; Q.molo_v=function(){ return molo(1); };
function malato(G,x,y,z,col,hair,dir,ry){ /* un uomo vero, disteso sul pagliericcio con la coperta fino alla vita; la testa verso il mezzo della navata */
  var U=new S(), i, a=ry+(dir<0?PI:0), c=Math.cos(a), sn=Math.sin(a); uo(U,{veste:'#e8dfca',calzoni:'#cbbd9c',capelli:hair,barba:hair==='#cfcfcf'?1:0,barbacol:hair},0,0,0,0,'fermo',{alto:1.7,fine:14});
  G.tipo=2; G.scatola(x,y,z,2.25,.3,.95,ry,'#c9ad68'); G.tipo=0; G.scatola(x-c*.86,y+.3,z+sn*.86,.42,.12,.56,ry,'#efe6d2');
  function gi(vx,vy,vz){ var X=-vy, Y=vx, Z=vz; return [X*c+Z*sn,Y,-X*sn+Z*c]; }
  for(i=0;i<U.p.length;i+=3){ var q=gi(U.p[i],U.p[i+1]-.85,U.p[i+2]), n=gi(U.n[i],U.n[i+1],U.n[i+2]); G.p.push(x+q[0],y+.5+q[1],z+q[2]); G.n.push(n[0],n[1],n[2]); G.c.push(U.c[i],U.c[i+1],U.c[i+2]); G.t.push(U.t[i/3]); }
  var ML=M0().makeTranslation(x,y+.5,z).multiply(M0().makeRotationY(a)).multiply(M0().makeRotationZ(PI/2)).multiply(M0().makeTranslation(0,-.85,0)); (U.corpi||[]).forEach(function(q){ (G.corpi||(G.corpi=[])).push([q[0],ML.clone().multiply(q[1])]); });
  var P=new PL.Penna(G,M0().makeTranslation(x,y+.36,z).multiply(M0().makeRotationY(a)),16); P.ell(V(.52,.06,0),[.72,.27,.46],col); P.ell(V(-.12,.12,0),[.16,.2,.44],mix(col,'#ffffff',.25)); }
function basilica(v){ var G=new S(), R=dado(12), i, F=[]; PL.scala=.55;
  piano(G,-16,16,-14,8,'#cdbf9f',1,0); for(i=0;i<8;i++){ G.tipo=1; G.scatola(-14+i*4,.01,-3,3.8,.03,24,0,i%2?'#d6c9a8':'#c9bb98'); } G.tipo=0;
  /* parete di fondo in mattoni con l'abside (la conca scura) e quattro finestre ad arco con la luce */
  G.tipo=2; G.pannello([-16,-12.4],[16,-12.4],0,9.6,[{u:16,w:6.2,b:0,h:6.6,arco:1},{u:10.4,w:1.3,b:2.4,h:3.6,arco:1},{u:21.6,w:1.3,b:2.4,h:3.6,arco:1},{u:3,w:1.3,b:2.4,h:3.6,arco:1},{u:29,w:1.3,b:2.4,h:3.6,arco:1}],1.2,[0,1],'#c9a57a'); G.tipo=0;
  /* l'abside: conca d'oro, marmi colorati in basso, tre finestre (schema) */
  (function(){ var r=3.1, cz0=-12.35, n=24, k, q, MA=['#b7836a','#e2d6bb','#7f978c','#e2d6bb']; function Pn(a,y,rr){ return [Math.cos(a)*(rr||r),y,cz0-Math.sin(a)*(rr||r)]; }
    for(k=0;k<n;k++){ var a0=PI*k/n, a1=PI*(k+1)/n; [[0,.5,'#a89878'],[.5,2.5,MA[(k>>1)%4]],[2.5,2.75,'#c9a23e'],[2.75,6.6,'#e9dcbc'],[6.35,6.6,'#c9a23e']].forEach(function(f,w){ var rr=w===4?r-.05:r; G.quad(Pn(a1,f[0],rr),Pn(a0,f[0],rr),Pn(a0,f[1],rr),Pn(a1,f[1],rr),f[2]); });
      for(q=0;q<10;q++){ var t0=q*PI/20, t1=(q+1)*PI/20, co=q%5===4?'#c08f2e':(k+q)%2?'#dcae44':'#d5a53a'; G.quad(Pn(a1,6.6+r*Math.sin(t0),r*Math.cos(t0)),Pn(a0,6.6+r*Math.sin(t0),r*Math.cos(t0)),Pn(a0,6.6+r*Math.sin(t1),Math.max(.01,r*Math.cos(t1))),Pn(a1,6.6+r*Math.sin(t1),Math.max(.01,r*Math.cos(t1))),co); } }
    [PI*.27,PI*.5,PI*.73].forEach(function(a){ var x=Math.cos(a)*2.98, z=cz0-Math.sin(a)*2.98, g=a-PI/2; G.scatola(x,3.15,z,1.06,2.6,.1,g,'#cdb88e'); G.scatola(x*.985,3.25,z+.05,.82,2.35,.12,g,'#fff3cc'); }); G.scatola(0,0,cz0,8.4,.02,7,0,'#cbbd9a'); })();
  [-13,-5.6,5.6,13].forEach(function(x){ G.scatola(x,2.3,-13.4,1.6,3.9,.4,0,'#fff3c8'); });
  /* due file di colonne con l'architrave; capriate di legno sopra */
  [-1,1].forEach(function(sg){ for(i=0;i<6;i++){ G.tipo=1; G.cilindro(sg*7.1,0,-10.5+i*3.4,.5,4.6,'#f6f0e2',14,.55); G.tipo=0; G.scatola(sg*7.1,4.6,-10.5+i*3.4,1.2,.35,1.2,0,'#e4d9bf'); } G.scatola(sg*7.1,4.95,-2,.9,.7,19,0,'#dccfb0'); });
  
  /* l'altare con il drappo e i vasi d'oro, il candelabro */
  G.scatola(0,0,-6.4,3.4,1.1,1.5,0,'#efe6d2'); G.scatola(0,1.1,-6.4,3.7,.12,1.8,0,'#8a2a3a'); [-1.4,-.7,0,.7,1.4].forEach(function(x,j){ vaso(G,x,1.22,-6.4+(j%2?.15:-.1),1.5,'#d9a93c'); }); [-2.5,2.5].forEach(function(x){ G.cilindro(x,0,-6.2,.2,.1,'#c9a23e',14); G.cilindro(x,.1,-6.2,.05,1.55,'#d9b452',10); G.cilindro(x,1.65,-6.2,.16,.06,'#d9b452',12); G.cilindro(x,1.71,-6.2,.05,.3,'#f4ead0',8); G.cilindro(x,2.01,-6.2,.035,.12,'#ffd66a',6,.004); });
  /* i malati distesi, con le coperte e un cuscino: due file, davanti la piu' vicina */
  var COL=['#a8553d','#6f8a86','#d8c9a4','#8c7a4e','#7a3a5a','#a8553d'], CAP=['#3a2a1c','#6b4a2c','#8a7a68','#2a1d15','#cfcfcf','#4a3323'];
  [[-4.4,-9.2,-1],[-4.4,-5.6,-1],[-4.4,-2.0,-1],[4.4,-9.2,1],[4.4,-5.6,1],[4.4,-2.0,1]].forEach(function(q,j){ malato(G,q[0],0,q[1],COL[j],CAP[j],q[2],q[2]*.55); });
  /* Deogratias in primo piano che mostra la patena d'oro; un diacono accanto a un malato; una famiglia ritrovata; una donna che porta una ciotola */
  uo(G,{veste:'#efe6d2',lunga:1,manto:'#4a2f5a',clamide:1,capelli:'#8f877b',barba:1,barbacol:'#8f877b',pelle:'#d6a078'},.4,0,1.0,-.45,'parla',{alto:1.95,fine:18,ritocca:{Bd:[80,10,100],Bs:[8,10,40]}}); G.tipo=6; G.scatola(1.6,0,1.15,.7,.95,.7,0,'#7a5634'); G.tipo=0; G.scatola(1.6,.95,1.15,.8,.06,.8,0,'#efe6d2'); vaso(G,1.6,1.01,1.15,1.7); vaso(G,1.35,1.01,1.0,1.1);
  uo(G,{veste:'#e8e0cc',lunga:1,capelli:'#3a2a1c',pelle:'#d6a078'},-2.3,0,-.4,-PI/2*.6,'porta',{alto:1.8,fine:16});
  uo(G,{veste:'#8c7a4e',calzoni:'#6d5a42',capelli:'#3a2a1c',barba:1},3.2,0,.2,PI+.3,'parla',{alto:1.8,fine:16}); uo(G,{lunga:1,donna:true,velo:'#a8553d',veste:'#6f8a86'},4.2,0,-.1,PI-.3,'parla',{alto:1.68,fine:16}); uo(G,{bimbo:true,veste:'#d8c28a'},3.7,0,.9,PI+.1,'fermo',{alto:1.1});
  uo(G,VAN,-5.6,0,-.6,.4,'fermo',{alto:1.9,lancia:true,asta:[1.5,.9]});
  return esci(G,v?{cx:1.5,cz:-3.2,w:7,el:13,y:2.6}:{cx:.3,cz:-3.2,w:11,el:13,y:2.9},{raggio:30,nb:.05,sole:[-.2,.5,.8],csole:[1.2,1.02,.84],ccielo:[.62,.68,.78],isole:1.1,icielo:1.1,amb:.32},null,v); }
Q.basilica=function(){ return basilica(0); }; Q.basilica_v=function(){ return basilica(1); };
/*FINE4*/
/* ---------------- 5. «I poeti la chiamano Birsa»: Sidonio recita davanti all'imperatore (456-468) ---------------- */
function sidonio(v){ var G=new S(), R=dado(31), i; PL.scala=.6;
  piano(G,-16,16,-12,8,'#d8cdb0',1,0); for(i=0;i<9;i++){ G.tipo=1; G.scatola(-14+i*3.6,.01,-2,1.8,.03,18,0,'#9a3a30'); G.scatola(-12.2+i*3.6,.01,-2,1.8,.03,18,0,'#d9ccb0'); } G.tipo=0;
  /* aula: parete di fondo di marmo con un'abside ad arco (la conca dorata), colonne ai lati e tende */
  G.tipo=0; G.pannello([-16,-11.4],[16,-11.4],0,10,[{u:16,w:7.4,b:0,h:7.4,arco:1}],1.2,[0,1],'#e2d4b4'); var PC=['#8a4a3a','#6f7a5a','#b09a70','#7a5a7a']; for(i=0;i<8;i++){ if(i===3||i===4) continue; G.scatola(-14.4+i*4.1,1.2,-10.78,3.3,3.4,.08,0,PC[i%4]); G.scatola(-14.4+i*4.1,1.1,-10.72,3.5,.12,.1,0,'#d9a93c'); G.scatola(-14.4+i*4.1,4.7,-10.72,3.5,.12,.1,0,'#d9a93c'); } G.scatola(0,8.3,-10.78,32,.5,.08,0,'#2a5a7a'); for(i=0;i<16;i++) G.scatola(-15+i*2,8.4,-10.7,.3,.3,.06,0,'#e6c35a'); G.scatola(0,0,-12.6,8,8.6,1.2,0,'#b8862e'); G.scatola(0,3.6,-12,7.6,.14,.2,0,'#e6c35a');
  [[-11,'#6a2a52'],[11,'#6a2a52']].forEach(function(q){ G.scatola(q[0],0,-10.6,2.8,8.2,.3,0,q[1]); for(i=0;i<6;i++) G.scatola(q[0]-1.2+i*.48,0,-10.4,.1,8,.1,0,mix(q[1],'#000000',.22)); G.scatola(q[0],8.2,-10.5,3.2,.4,.4,0,'#d9a93c'); });
  [-13,-7.4,7.4,13].forEach(function(x){ G.tipo=1; G.cilindro(x,0,-9,.7,8.4,'#efe6d2',14,.6); G.scatola(x,8.4,-9,1.7,.45,1.7,0,'#e4d9bf'); G.tipo=0; });
  G.scatola(0,9.4,-9,34,.5,1.2,0,'#e4d9bf');
  /* podio a gradini, trono con braccioli e baldacchino su quattro colonnine, l'imperatore in porpora */
  G.tipo=1; G.scatola(0,0,-6.2,8.2,.45,4,0,'#d6c9a8'); G.scatola(0,.45,-6.6,6.4,.45,3,0,'#e4d9bf'); G.tipo=0;
  G.tipo=6; G.scatola(0,.9,-7.1,1.5,.5,1.1,0,'#7a5634'); G.scatola(0,1.4,-7.6,1.5,1.5,.18,0,'#7a5634'); G.scatola(-.78,1.4,-7.1,.16,.5,1.0,0,'#7a5634'); G.scatola(.78,1.4,-7.1,.16,.5,1.0,0,'#7a5634'); G.tipo=0; G.scatola(0,1.2,-7,1.3,.14,.9,0,'#8a2a3a');
  [[-1.5,-6.2],[1.5,-6.2],[-1.5,-7.9],[1.5,-7.9]].forEach(function(q){ G.cilindro(q[0],.9,q[1],.06,3.6,'#d9a93c',10,.06); }); G.scatola(0,4.5,-7.05,3.6,.2,2.2,0,'#a8402f'); G.scatola(0,4.7,-7.05,3.8,.1,2.4,0,'#d9a93c');
  uo(G,{veste:'#6a2a52',manto:'#6a2a52',clamide:1,lunga:1,capelli:'#4a3323',pelle:'#d6a078',diadema:'#d9a93c',orlo:'#d9a93c'},0,1.35,-7,-PI/2,'siede',{alto:1.78,fine:18});
  uo(G,ROM,-2.9,.9,-6.2,-PI/2,'lancia',{lancia:true,asta:[1.8,1],alto:1.85,scudo:ROM.scudo}); uo(G,ROM,2.9,.9,-6.2,-PI/2,'lancia',{lancia:true,asta:[1.8,1],alto:1.85,scudo:ROM.scudo});
  /* i senatori e i cortigiani in toga, sui due lati, in piedi e seduti sulle panche; due scribi con tavolette */
  G.tipo=1; [-1,1].forEach(function(sg){ G.scatola(sg*6.2,0,-4.2,2.6,.5,6.5,0,'#d6c9a8'); G.scatola(sg*6.2,.5,-4.2,2.2,.5,6.1,0,'#e4d9bf'); }); G.tipo=0;
  var T=[['#e8dfcc','#4a3323',0],['#f1ead8','#8a7a68',1],['#e8dfcc','#2a1d15',0],['#f1ead8','#cfcfcf',1],['#e8dfcc','#6b4a2c',0],['#f1ead8','#3a2a1c',1]];
  [-1,1].forEach(function(sg){ for(i=0;i<6;i++){ var t=T[i]; uo(G,{toga:true,veste:t[0],praetexta:i%3===0?'#7a2a4a':null,capelli:t[1],barba:t[2]},sg*(6.2+(i%2?.3:-.3)),1.0,-6.6+i*1.1,sg>0?PI+.35:-.35,i%2?'siede':'fermo',{alto:1.74+(i%3)*.04,fine:14}); } });
  [[-4.6,-1.1,.7],[4.8,-1,PI-.6],[-3.4,.2,.3]].forEach(function(q,j){ uo(G,{toga:true,veste:'#e8dfcc',capelli:['#4a3323','#8a7a68','#2a1d15'][j]},q[0],0,q[1],q[2],j%2?'fermo':'parla',{alto:1.76+(j%2)*.05,fine:14}); });
  /* Sidonio in primo piano con il rotolo */
  uo(G,{toga:true,veste:'#f1ead8',capelli:'#3a2a1c',pelle:'#d6a078',barba:0},-.9,0,.9,.1,'parla',{alto:1.84,fine:18,ritocca:{Bd:[85,12,100],Bs:[12,10,40]}});
  var Pr=new PL.Penna(G,M0(),8); Pr.arto(V(-.2,1.5,1.2),V(-.1,1.45,1.85),.06,.06,'#f0e6c8');
  G.tipo=6; G.scatola(3.8,0,1.6,.9,.7,.9,0,'#7a5634'); G.tipo=0; var Pa=new PL.Penna(G,M0(),6); for(i=0;i<14;i++){ var a=i/14*6.283; Pa.ell(V(3.8+Math.cos(a)*.28,.74,1.6+Math.sin(a)*.28),[.07,.03,.04],'#5d7a38'); }
  return esci(G,v?{cx:0,cz:-3.2,w:8.2,el:8,y:3.4}:{cx:0,cz:-3,w:13,el:8,y:3.9},{raggio:34,nb:.05,sole:[-.25,.55,.8],csole:[1.2,1.02,.84],ccielo:[.62,.66,.78],isole:1.1,icielo:1.1,amb:.32},null,v); }
Q.sidonio=function(){ return sidonio(0); }; Q.sidonio_v=function(){ return sidonio(1); };
/* ---------------- 6. la cava: uomini caricano colonne e conci su un carro fra le rovine (dopo il 698) ---------------- */
function carroLegno(G,x,z,ry,carico){ var c=cos(ry), s=sin(ry), P=new PL.Penna(G,M0().makeTranslation(x,0,z).multiply(M0().makeRotationY(ry)),10);
  G.tipo=6; G.geo(new T.BoxGeometry(3.8,.2,1.8),M0().makeTranslation(x,.85,z).multiply(M0().makeRotationY(ry)),'#8a6a44'); [-1,1].forEach(function(l){ G.geo(new T.BoxGeometry(3.8,.4,.1),M0().makeTranslation(x-s*0*l,1.1,z).multiply(M0().makeRotationY(ry)).multiply(M0().makeTranslation(0,0,l*.88)),'#7a5634'); }); G.tipo=0;
  [-1,1].forEach(function(l){ [-.9,.9].forEach(function(u){ P.disco(V(u,.62,l*1.0),V(0,0,1),.62,.62,'#6b4a2c',.12); P.disco(V(u,.62,l*1.0),V(0,0,1),.1,.1,'#4a3220',.2); }); });
  P.arto(V(1.9,.9,0),V(4.2,.95,0),.07,.06,'#6b4a2c');
  if(carico) carico(G,x,z,ry); }
function cava(v){ var G=new S(), R=dado(41), i, K0=PL.kt; PL.scala=.55;
  piano(G,-30,30,-20,24,'#a39a62',3,0); G.tipo=3; for(i=0;i<160;i++){ var gx=-18+R()*40, gz=-12+R()*20; for(var k=0;k<3;k++){ var a=gx+(R()-.5)*.3, b=gz+(R()-.5)*.3; G.tri([a-.04,0,b],[a+.04,0,b],[a+(R()-.5)*.2,.15+R()*.3,b],G.tono(R()<.5?'#8f9a4c':'#76823c',.18)); } } G.tipo=0;
  /* le rovine: un colonnato spezzato e un muro con gli archi aperti, dietro */
  G.tipo=1; G.pannello([-16,-9],[2,-9],0,8,[{u:4.5,w:3.6,b:0,h:5.4,arco:1},{u:12.5,w:3.6,b:0,h:5.4,arco:1}],1.6,[0,-1],'#d4c8aa',[8,8,6.5,5,4.2,3.5,3,3,3.5,4,4.5,5,7,8,8,8,8,8,8]); G.tipo=0;
  [[-5,-5.2,4.1],[-1,-5,6.4],[3,-5.4,2.6],[7,-5.1,5.6]].forEach(function(q){ G.tipo=1; G.cilindro(q[0],0,q[1],.7,q[2],'#e6dcc6',14,.62); G.tipo=0; G.scatola(q[0],q[2],q[1],1.7,.35,1.7,.2,'#d8ccb0'); });
  /* rocchi di colonna caduti, un capitello, conci tagliati */
  G.tipo=1; [[-9,-3,.4],[-7.4,-3.6,1.2],[6.3,-2.8,.3]].forEach(function(q){ G.geo(new T.CylinderGeometry(.62,.66,2.2,14),M0().makeTranslation(q[0],.66,q[1]).multiply(M0().makeRotationZ(PI/2)).multiply(M0().makeRotationX(q[2])),'#e6dcc6'); }); G.tipo=0;
  G.tipo=1; for(i=0;i<7;i++) G.scatola(-12+(i%4)*1.5,Math.floor(i/4)*.7,-5.5+Math.floor(i/4)*.5,1.4,.7,.9,R()*.3,mix('#d8cdb4','#bdb092',R())); G.tipo=0;
  var Pc=new PL.Penna(G,M0(),8); Pc.arto(V(-3.6,.3,-2.2),V(-1.5,.3,-2.4),.7,.7,'#e6dcc6'); Pc.ell(V(-4,.5,-2.2),[.7,.5,.7],'#d8ccb0');
  /* il carro con una colonna già caricata e il rocchio che gli uomini fanno scivolare su due assi inclinate */
  carroLegno(G,3.4,1.6,.05,function(G2,x,z,ry){ G2.tipo=1; G2.geo(new T.CylinderGeometry(.58,.62,3.0,14),M0().makeTranslation(x-.1,1.7,z).multiply(M0().makeRotationZ(PI/2)),'#e6dcc6'); G2.geo(new T.CylinderGeometry(.58,.62,1.5,14),M0().makeTranslation(x+.4,2.9,z).multiply(M0().makeRotationZ(PI/2)),'#dcd0b6'); G2.tipo=0; });
  G.tipo=6; G.scatola(-.2,.3,1.4,.1,.12,3.2,0,'#6b4a2c'); [[-.9,1.2],[-.9,2.8]].forEach(function(q){ G.geo(new T.BoxGeometry(2.6,.1,.18),M0().makeTranslation(q[0]+1,.5,q[1]).multiply(M0().makeRotationZ(.34)),'#8a6a44'); }); G.tipo=0;
  G.tipo=1; G.geo(new T.CylinderGeometry(.6,.64,2.2,14),M0().makeTranslation(-.7,.88,2),'#e6dcc6'); G.tipo=0;
  /* i buoi, gli uomini con le leve e le funi, un sorvegliante con la tavoletta */
  bue2(G,9.2,1.2,PI,'#7a5a3a'); bue2(G,9.2,2.5,PI,'#9a7a5a'); G.tipo=1; [[-11.5,-1.2,.2],[-10.4,.6,1.3],[-13,1.8,.9]].forEach(function(q){ G.geo(new T.CylinderGeometry(.6,.64,1.8,14),M0().makeTranslation(q[0],.62,q[1]).multiply(M0().makeRotationZ(PI/2)).multiply(M0().makeRotationX(q[2])),'#e6dcc6'); }); G.scatola(-9.2,0,-3.6,1.7,.5,1.7,.3,'#d8ccb0'); G.cilindro(-9.2,.5,-3.6,.55,.5,'#efe6d2',12,.9); G.scatola(-12.4,0,-4.2,1.8,.9,1.2,.5,'#d3c7a8'); G.tipo=0;
  function leva(x,z,ry,l){ var Pl=new PL.Penna(G,M0(),5); Pl.arto(V(x,.3,z),V(x+cos(ry)*l,1.2,z-sin(ry)*l),.05,.05,'#6b4a2c',true); }
  var UM=[{veste:'#b98a52',calzoni:'#6b5a42',capelli:'#2a1c14',barba:1},{veste:'#a8553d',calzoni:'#6b5a42',capelli:'#4a3323'},{veste:'#7d8a5a',calzoni:'#6b5a42',capelli:'#6b4a2c',barba:1},{veste:'#c9b38f',calzoni:'#6b5a42',capelli:'#8a7a68',barba:1},{veste:'#8a6a4a',calzoni:'#6b5a42',capelli:'#2a1c14'}];
  [[-2.2,3.1,.3,'spinge'],[-.9,3.5,.1,'spinge'],[.4,.7,-PI/2*0-3.1+PI,'spinge'],[-2.3,.8,-.2,'spinge']].forEach(function(q,j){ uo(G,UM[j%5],q[0],0,q[1],q[2]+(j===2?0:0),q[3],{alto:1.7+(j%3)*.04,maniche:false,fine:14}); });
  leva(-2.6,2.4,-.2,2.2); leva(-2.6,3.9,-.1,2.1);
  [[1.5,4.2,'porta',-.4],[-4.7,.2,'porta',.5],[5.6,.6,'passo1',PI+.3],[-6.5,-1.8,'porta',.2]].forEach(function(q,j){ uo(G,UM[(j+2)%5],q[0],0,q[1],q[3],q[2],{alto:1.72,maniche:false,fine:14}); });
  uo(G,{veste:'#efe6d2',lunga:1,manto:'#7c1f2a',clamide:1,capelli:'#4a3323',barba:1},6.2,0,3.8,PI-.4,'parla',{alto:1.82,fine:16});
  /* sullo sfondo una nave che carica, il mare */
  PL.mare(G,{x0:-30,x1:30,z0:-20,z1:-12,p:.6,k:.2,a:'#2b6f84',b:'#58a0ac'});
  return esci(G,v?{cx:1.4,cz:1.5,w:9.5,el:10,y:2}:{cx:2.2,cz:1.5,w:16,el:10,y:2.2}, {raggio:34,nb:.05,sole:[-.45,.55,.65],csole:[1.2,1.02,.84],ccielo:[.58,.7,.9],isole:1.2,icielo:.95},null,v); }
Q.cava2=function(){ return cava(0); }; Q.cava2_v=function(){ return cava(1); };
/*FINE5*/
/* ---------------- vedute dall'alto rifatte (secondo giro): isolati veri lungo vie dritte, case accostate con cortile, orti, moli e tettoie, rovine ---------------- */
var kt, CAL=['#ece1c8','#e4d3ac','#d9c49a','#efe6d2','#d3bd92','#e8c9a0','#cfa97c','#f2ead8','#dccaa4'], TEG=['#b8613a','#a8532f','#c46f45','#9a4a2c','#b0683f'];
function hC(x,z){ var zz=kt.zc(x); if(z>zz&&kt.bacino(x,z)<=0) return Math.max(-3.4,.5-(z-zz)*.55); return kt.hBase(x,z); }
function terra2(G){ kt.terra(G,{x0:-440,x1:560,z0:-500,z1:150,p:3,h:hC,c:kt.cBase}); kt.mare(G,{x0:-440,x1:560,z0:-120,z1:330,p:3.5,k:.1}); }
function lastrico(G,x0,z0,x1,z1,w,col){ var L=Math.hypot(x1-x0,z1-z0), n=Math.max(1,Math.round(L/5)), i, dx=(x1-x0)/L, dz=(z1-z0)/L, px=-dz*w/2, pz=dx*w/2; G.tipo=1;
  for(i=0;i<n;i++){ var a=[x0+(x1-x0)*i/n,z0+(z1-z0)*i/n], b=[x0+(x1-x0)*(i+1)/n,z0+(z1-z0)*(i+1)/n]; if(kt.bacino(a[0],a[1])>-4||kt.bacino(b[0],b[1])>-4||a[1]>kt.zc(a[0])-3) continue; var ha=hC(a[0],a[1])+.12, hb=hC(b[0],b[1])+.12;
    G.quad([a[0]-px,ha,a[1]-pz],[a[0]+px,ha,a[1]+pz],[b[0]+px,hb,b[1]+pz],[b[0]-px,hb,b[1]-pz],col||'#d6ccb2'); } G.tipo=0; }
function quartiere(G,o){ var R=dado(o.seme||5), bx=o.bx||40, bz=o.bz||31, st=o.st||5, X, Z, n=0, occ=o.occ||[], hh=hC;
  function ok(x,z){ return kt.bacino(x,z)<-10&&hh(x,z)>1.1&&z<kt.zc(x)-9&&Math.hypot(x-kt.MIL[0],z-kt.MIL[1])>58&&!(o.salta&&o.salta(x,z)); }
  for(X=o.x0;X<=o.x1;X+=bx) lastrico(G,X,o.z0,X,o.z1,(Math.round((X-o.x0)/bx)%4===0)?st*1.6:st);
  for(Z=o.z0;Z<=o.z1;Z+=bz) lastrico(G,o.x0,Z,o.x1,Z,(Math.round((Z-o.z0)/bz)%4===0)?st*1.6:st);
  for(X=o.x0;X<o.x1;X+=bx) for(Z=o.z0;Z<o.z1;Z+=bz){ var cx=X+bx/2, cz=Z+bz/2, x0=X+st/2+.8, x1=X+bx-st/2-.8, z0=Z+st/2+.8, z1=Z+bz-st/2-.8;
    if(!(ok(x0,z0)&&ok(x1,z0)&&ok(x0,z1)&&ok(x1,z1)&&ok(cx,cz))) continue; var tipo=R(), far=cz<-170; if(R()<(o.vb||0)){ if(o.vb>.3&&R()<.5) kt.cespugli(G,{n:3,x0:x0,x1:x1,z0:z0,z1:z1,seme:n+7}); continue; }
    if(tipo<(o.orti||.12)){ /* orto: terra scura, filari e palme */
      G.tipo=3; var y0=Math.max(hh(x0,z0),hh(x1,z1))+.15; G.quad([x0,y0,z0],[x0,y0,z1],[x1,y0,z1],[x1,y0,z0],kt.mix('#7d8a4a','#8f9a58',R())); G.tipo=0; for(var k=0;k<5;k++){ var px=x0+3+R()*(x1-x0-6), pz=z0+3+R()*(z1-z0-6); if(R()<.6) kt.palma(G,px,pz,hh,R,.8); else kt.cipresso(G,px,pz,hh,R); }
      var cx2=x0+R()*(x1-x0-9); casa(G,cx2+4,y0,z1-5,8,6,3.8,0,{R:dado(n+3),senzaDettagli:1}); occ.push([cx,cz,Math.max(bx,bz)*.55]); n++; continue; }
    var yb=Math.min(hh(x0,z0),hh(x1,z0),hh(x0,z1),hh(x1,z1),hh(cx,cz)), dA=8+R()*3, dB=8+R()*3, rows=[[z0+dA/2,dA],[z1-dB/2,dB]], cortile=(z1-z0)-dA-dB;
    rows.forEach(function(rw,ri){ var u=x0; while(u<x1-4){ var w=Math.min(x1-u,6+R()*4); if(x1-u-w<4) w=x1-u; var hcasa=(o.alte?5+R()*7:4+R()*5)*(far?1:1), rov=o.rov||0, cxh=u+w/2; u+=w; n++;
        if(rov){ ruderi(G,cxh,rw[0],w,rw[1],yb,rov,R); continue; }
        casa(G,cxh,yb,rw[0],w,rw[1],hcasa,0,{R:dado(n*13+5),col:CAL[Math.floor(R()*CAL.length)],tetto:o.romana?R()<(o.tetti==null?.8:o.tetti):false,tegola:TEG[Math.floor(R()*TEG.length)],senzaDettagli:far||R()<.25}); } });
    if(cortile>2){ G.tipo=3; var yc=yb+.2; G.quad([x0,yc,z0+dA],[x0,yc,z1-dB],[x1,yc,z1-dB],[x1,yc,z0+dA],kt.mix('#cdbd94','#b5a577',R())); G.tipo=0; if(R()<.55&&!o.rov) kt.palma(G,cx+(R()-.5)*10,cz+(R()-.5)*2,hh,R,.7); }
    occ.push([cx,cz,Math.max(bx,bz)*.58]); }
  return n; }
/* un lotto in rovina: muri bassi e spezzati, qualche pezzo alto con i vani, macerie, cespugli */
function ruderi(G,x,z,w,d,y,rov,R){ var i, col=kt.mix('#d8cdb4','#b9ad92',R()); G.tipo=1;
  [[0,-d/2,w,.9],[0,d/2,w,.9],[-w/2,0,.9,d],[w/2,0,.9,d]].forEach(function(q){ var h=.4+R()*(q[2]>q[3]?2.2:2.8), tr=R(); if(tr<.28) return; var L=(q[2]>q[3]?q[2]:q[3])*(.45+R()*.55); G.scatola(x+q[0]+(R()-.5)*(q[2]>q[3]?(q[2]-L):0),y-.2,z+q[1]+(R()-.5)*(q[3]>q[2]?(q[3]-L):0),q[2]>q[3]?L:q[2],h,q[2]>q[3]?q[3]:L,0,col); });
  if(R()<.35){ G.scatola(x+(R()-.5)*w*.5,y-.2,z-d/2,.9,4+R()*3,2.4,0,col); }
  for(i=0;i<4;i++) G.scatola(x+(R()-.5)*w*.8,y-.1,z+(R()-.5)*d*.7,.8+R()*1.6,.4+R()*.7,.8+R()*1.4,R()*3,kt.mix('#d8cdb4','#a89c82',R()));
  G.tipo=0; if(R()<.5){ var P=new PL.Penna(G,M0(),6), r=.8+R()*1.2; P.ell(V(x+(R()-.5)*w*.6,y+r*.4,z+(R()-.5)*d*.6),[r,r*.6,r*.9],kt.mix('#6f7f3e','#8a9a50',R())); } }
function casa(G,x,y,z,w,d,h,ry,o){ return kt.casa(G,x,y,z,w,d,h,ry,o); }
/* il porto tondo e il lungo: banchine, tettoie, moli */
function banchine(G){ var i, MIL=kt.MIL, COM=kt.COM, hh=hC, zm=kt.zc(COM[0]); G.tipo=1;
  for(i=0;i<46;i++){ var th=i/46*2*PI; if(Math.abs(Math.atan2(Math.sin(th-PI),Math.cos(th-PI)))<.3) continue; var r=37.6, x=MIL[0]+Math.cos(th)*r, z=MIL[1]+Math.sin(th)*r; G.scatola(x,.85,z,5,.7,3.4,PI/2-th+PI/2*0-(PI/2-PI/2),'#dfd3b6'); G.scatola(x,.85,z,5,.7,3.4,-th+PI/2,'#dfd3b6'); }
  [-1,1].forEach(function(l){ var x=COM[0]+l*19.6; G.scatola(x,.85,(zm+46)/2,3,.7,zm+56,0,'#dfd3b6'); for(i=0;i<6;i++){ var zz=4+i*11; G.scatola(x-l*4.5,.85,zz,9,.6,1.8,0,'#d3c7a8'); } });
  G.scatola(COM[0],.85,-11.5,38,.7,3,0,'#dfd3b6'); G.tipo=0;
  /* tettoie sul porto lungo: due file di capannoni con tetto a tegole, sulla banchina */
  [-1,1].forEach(function(l){ for(i=0;i<6;i++){ var zz=-2+i*11.5, x=COM[0]+l*24.2; kt.casa(G,x,hh(x,zz),zz,7,9.6,4.4,0,{R:dado(i+l*9+40),col:CAL[(i+3)%CAL.length],tetto:true,tegola:TEG[i%5],senzaDettagli:1}); } }); }
function costa(G,o){ /* tre fari-torri alla bocca del porto lungo, due palme sulla riva, due moli */
  var zm=kt.zc(kt.COM[0]); G.tipo=1; G.scatola(kt.COM[0]-26,.3,zm+34,3.4,1,62,0,'#d3c7a8'); G.scatola(kt.COM[0]+26,.3,zm+34,3.4,1,62,0,'#d3c7a8'); G.tipo=0; }
function sede(G,o){ /* colle di Birsa: terrazza a gradoni con muro di sostegno, scalinata e tempio */
  var B=kt.BIRSA, hb=hC(B[0],B[1]), i; G.tipo=1; G.scatola(B[0],hb-7,B[1],74,7,64,0,'#cdbf9f'); G.scatola(B[0],hb-1,B[1],60,2.2,50,0,'#d9ccb0'); G.scatola(B[0],hb+1.2,B[1],52,1.8,42,0,'#e2d7bd');
  for(i=0;i<7;i++) G.scatola(B[0],hb-1+i*.5,B[1]+25+(7-i)*1,16,.6,1.4,0,'#e8dec6'); G.tipo=0;
  kt.tempio(G,B[0]-1,hb+3,B[1]-3,18,26,0,{h:10,n:6}); if(o&&o.due) kt.tempio(G,B[0]+22,hb+3,B[1]+6,10,16,0,{h:7,n:4});
  G.tipo=1; [[-1,-1],[1,-1],[-1,1],[1,1]].forEach(function(q){ G.scatola(B[0]+q[0]*24,hb+3,B[1]+q[1]*19,1.6,6,1.6,0,'#efe6d2'); }); G.tipo=0; }
function dentro(x,z){ return Math.hypot(x-kt.BIRSA[0],z-kt.BIRSA[1])<42; }
var VT={cx:40,cz:-85,w:430,el:34,y:0}, VTV={cx:20,cz:-95,w:300,el:34,y:0};
function citta2(v,tipo){ kt=PL.kt; var G=new S(), occ=[], R=dado(tipo*9+3), romana=tipo>=2, rov=tipo===1?.9:0; PL.scala=3; terra2(G);
  var salta=function(x,z){ return dentro(x,z)||(tipo===3&&((x>120&&x<235&&z>-30&&z<60)||(x>-250&&x<-80&&z>-110&&z<-30)||(x>-20&&x<60&&z>-85&&z<-45))); };
  var nn=quartiere(G,{x0:-310,x1:450,z0:-340,z1:62,bx:40,bz:31,st:5,seme:tipo*7+2,romana:romana,tetti:tipo===3?.85:.7,alte:!romana||tipo===3,rov:rov,occ:occ,salta:salta,orti:tipo===0?.1:tipo===1?0:.14,vb:tipo===2?.55:0});
  sede(G,{due:tipo===3}); banchine(G); kt.porti(G,{tetti:romana});
  if(tipo===0){ kt.muro(G,[[-300,-262],[-110,-312],[70,-332],[250,-312],[440,-250]],8,3,'#d8cdb4',{h:hC,torri:1}); }
  if(tipo===1){ kt.muro(G,[[-300,-262],[-110,-312],[70,-332]],3.2,3,'#cfc3a6',{h:hC}); kt.alberi(G,{n:90,occ:occ,x0:-300,x1:430,z0:-330,z1:58,seme:5,h:hC}); kt.cespugli(G,{n:620,x0:-300,x1:430,z0:-330,z1:58,seme:6}); kt.pietre(G,{n:240,x0:-300,x1:430,z0:-330,z1:58}); }
  else kt.alberi(G,{n:tipo===0?160:200,occ:occ,x0:-300,x1:430,z0:-330,z1:58,salta:salta,seme:3,h:hC});
  return {G:G,occ:occ,R:R}; }
function punica2(v){ var c=citta2(v,0), G=c.G; kt.navi(G,{galee:10,onerarie:[[kt.COM[0]-10,12,-PI/2,.8],[kt.COM[0]+9,30,-PI/2,.8],[kt.COM[0]-9,44,-PI/2,.8],[kt.COM[0]+10,-2,-PI/2,.78],[40,95,-.4,.85,1],[130,110,-.15,.85],[-40,120,.2,.8],[230,105,-.3,.85],[-10,150,.1,.8],[90,150,-.2,.85],[300,125,-.1,.85]]});
  return gira(esci(G,v?VTV:VT,{raggio:270,nb:.1,sole:[-.55,.58,.55]},null,v),-.28); }
function vuoto2(v){ var c=citta2(v,1), G=c.G; return gira(esci(G,v?VTV:VT,{raggio:270,sole:[-.6,.5,.55],csole:[1.15,1.02,.86]},null,v),-.28); }
function colonia2(v,fase){ var c=citta2(v,fase?3:2), G=c.G, R=c.R, i, h=hC;
  if(fase){ var yt=h(175,22)+.3; kt.terme(G,175,22,yt); kt.circo(G,-165,-70,h(-165,-70)+.2,150); kt.acquedotto(G,[-420,-135],[-110,-105],4,24); var yf=h(20,-65); G.tipo=1; G.scatola(20,yf-3,-65,70,3.4,48,0,'#d6c9a8'); G.tipo=0; kt.casa(G,20,yf+.4,-78,50,12,9,0,{tetto:1,R:dado(5),col:'#efe6d2'}); for(i=0;i<8;i++) G.cilindro(-3+i*6.6,yf+.4,-71.5,.6,8,'#f1e9d6',9,.5); }
  else { for(i=0;i<9;i++) kt.cantiere(G,-110+i*38+R()*10,-40+R()*70,h,R); [[-40,-20],[95,-35],[180,-60],[-120,-40],[10,10],[230,0]].forEach(function(q){ kt.gru(G,q[0],q[1],h,R); }); }
  var ON=[[kt.COM[0]-10,12,-PI/2,.8],[kt.COM[0]+9,30,-PI/2,.8],[kt.COM[0]-9,44,-PI/2,.8],[kt.COM[0]+10,-2,-PI/2,.78]]; if(fase) ON=ON.concat([[40,95,-.2,.85],[130,110,-.1,.85],[-40,120,.1,.8],[210,100,-.05,.85],[300,120,0,.85],[-10,150,.15,.85],[90,160,-.1,.8]]); else ON=ON.concat([[40,95,-.2,.85],[140,110,-.1,.85]]);
  kt.navi(G,{galee:fase?4:0,onerarie:ON}); return gira(esci(G,v?VTV:VT,{raggio:270,nb:.1},null,v),-.28); }
Q.punica2=function(){ return punica2(0); }; Q.punica2_v=function(){ return punica2(1); };
Q.vuoto2=function(){ return vuoto2(0); }; Q.vuoto2_v=function(){ return vuoto2(1); };
Q.colonia2=function(){ return colonia2(0,0); }; Q.colonia2_v=function(){ return colonia2(1,0); };
Q.africana2=function(){ return colonia2(0,1); }; Q.africana2_v=function(){ return colonia2(1,1); };
/* il lupo: un solo corpo di sezioni ellittiche raccordate (coda, groppa, ventre, petto, collo), muso, orecchie, zampe col piede; pelo grigio, chiaro sotto */
/* un corpo liscio: sezioni ellittiche [x,y,ry,rz] raccordate con una curva; tinta secondo l'altezza sulla sezione (dorso, fianco, ventre) */
function corpoLiscio(G,M,S,tinte,nx){ var N=nx||46, K=20, cr=function(a,b,c,d,t){ return .5*((2*b)+(-a+c)*t+(2*a-5*b+4*c-d)*t*t+(-a+3*b-3*c+d)*t*t*t); }, i,j,q, A=[];
  for(i=0;i<=N;i++){ var u=i/N*(S.length-1), k=Math.min(S.length-2,Math.floor(u)), f=u-k, s0=S[Math.max(0,k-1)], s1=S[k], s2=S[k+1], s3=S[Math.min(S.length-1,k+2)]; A.push([0,1,2,3].map(function(w){ var v=cr(s0[w],s1[w],s2[w],s3[w],f); return w>1?Math.max(.004,v):v; })); }
  function pt(i,j){ var a=j/K*2*PI, e=A[i], pelo=1+.035*Math.sin(j*5.1+i*2.3)+.025*Math.sin(i*3.7+j*1.9); return new T.Vector3(e[0],e[1]+Math.sin(a)*e[2]*pelo,Math.cos(a)*e[3]*pelo); }
  function nr(i,j){ var a=pt(Math.min(N,i+1),j).sub(pt(Math.max(0,i-1),j)), b=pt(i,(j+1)%K).sub(pt(i,(j+K-1)%K)); return a.cross(b).normalize(); }
  var nm=new T.Matrix3().getNormalMatrix(M);
  for(i=0;i<N;i++) for(j=0;j<K;j++){ var g=[[i,j],[i,(j+1)%K],[i+1,(j+1)%K],[i+1,j]]; [[0,1,2],[0,2,3]].forEach(function(t){ var pp=t.map(function(h){ return pt(g[h][0],g[h][1]).applyMatrix4(M); }), nn=t.map(function(h){ return nr(g[h][0],g[h][1]).applyMatrix3(nm).normalize(); }), fc=pp[1].clone().sub(pp[0]).cross(pp[2].clone().sub(pp[0]));
    if(fc.dot(nn[0])<0){ pp=[pp[0],pp[2],pp[1]]; nn=[nn[0],nn[2],nn[1]]; t=[t[0],t[2],t[1]]; }
    for(q=0;q<3;q++){ var h=Math.sin(g[t[q]][1]/K*2*PI), c3=PL.T3?PL.T3(h>0?mix(tinte[1],tinte[0],h*1.15):mix(tinte[1],tinte[2],-h*1.3)):tinta3(h>0?mix(tinte[1],tinte[0],h*1.15):mix(tinte[1],tinte[2],-h*1.3)); G.p.push(pp[q].x,pp[q].y,pp[q].z); G.n.push(nn[q].x,nn[q].y,nn[q].z); G.c.push(c3[0],c3[1],c3[2]); G.t.push(G.tipo); } }); } }
/* il colore come lo scrive il plastico: si chiede a un solido di prova */
function tinta3(c){ var U=new S(); U.tri([0,0,0],[1,0,0],[0,1,0],c); return [U.c[0],U.c[1],U.c[2]]; }
/* il lupo: corpo, collo e muso in un pezzo solo; giu = quanto abbassa la testa (0..1) */
function lupo2(G,x,z,ry,k,giu,col){ var M=M0().makeTranslation(x,0,z).multiply(M0().makeRotationY(ry)).multiply(M0().makeScale(k,k,k)), P=new PL.Penna(G,M,12), g=giu||0, c=col||'#7d7568', dorso=mix(c,'#3f3a34',.5), ven=mix(c,'#e2d8c2',.65), zam=mix(c,'#cfc3aa',.35); G.tipo=0;
  corpoLiscio(G,M,[[-.66,.72,.03,.03],[-.6,.73,.13,.1],[-.44,.74,.18,.14],[-.2,.73,.165,.135],[.06,.71,.19,.15],[.3,.71,.235,.165],[.46,.78-g*.03,.215,.15],[.6,.9-g*.2,.175,.125],[.72,.99-g*.38,.135,.11],[.84,1.02-g*.5,.115,.105],[.94,1.0-g*.58,.09,.085],[1.03,.965-g*.63,.06,.055],[1.13,.945-g*.67,.05,.042],[1.2,.94-g*.69,.02,.02]],[dorso,c,ven],60);
  var hy=1.02-g*.5; P.ell(V(1.205,.95-g*.69,0),[.028,.026,.03],'#1d1a18'); [1,-1].forEach(function(sg){ P.ell(V(.965,hy+.03-g*.07,sg*.066),[.018,.016,.012],'#1d1a18'); P.arto(V(.8,hy+.07,sg*.065),V(.775,hy+.235,sg*.085),.05,.008,dorso); });
  /* zampe: spalla e coscia, garretto piegato dietro, piede */
  [[.36,.1,.05],[.27,-.1,-.12]].forEach(function(q){ P.ell(V(q[0],.62,q[1]),[.115,.2,.075],c); P.arto(V(q[0],.55,q[1]),V(q[0]+q[2]*.6,.3,q[1]),.066,.044,zam); P.arto(V(q[0]+q[2]*.6,.3,q[1]),V(q[0]+q[2],.05,q[1]),.042,.034,zam); P.ell(V(q[0]+q[2]+.035,.03,q[1]),[.07,.032,.045],zam); });
  [[-.44,.1,.1],[-.5,-.1,-.08]].forEach(function(q){ P.ell(V(q[0],.62,q[1]),[.15,.21,.085],c); P.arto(V(q[0]+.03,.52,q[1]),V(q[0]-.05+q[2]*.3,.34,q[1]),.085,.05,c); P.arto(V(q[0]-.05+q[2]*.3,.34,q[1]),V(q[0]-.1+q[2],.25,q[1]),.05,.036,zam); P.arto(V(q[0]-.1+q[2],.25,q[1]),V(q[0]-.04+q[2],.05,q[1]),.036,.032,zam); P.ell(V(q[0]+q[2],.03,q[1]),[.07,.032,.045],zam); });
  corpoLiscio(G,M,[[-.6,.76,.045,.045],[-.72,.68,.06,.055],[-.84,.54,.08,.07],[-.92,.4,.075,.065],[-.97,.28,.045,.04],[-.99,.21,.01,.01]],[dorso,c,c],18); }
function stecca(G,x,z,ry,incl,h){ var P=new PL.Penna(G,M0(),6); G.tipo=6; P.arto(V(x,0,z),V(x+Math.sin(incl)*Math.cos(ry)*h,Math.cos(incl)*h,z-Math.sin(incl)*Math.sin(ry)*h),.07,.06,'#8a6a3a',1); G.tipo=0; }
function lupi3(v){ kt=PL.kt; var G=new S(), R=dado(55), i, h=function(x,z){ return .15*Math.sin(x*.2)*Math.sin(z*.17); }; PL.scala=1.4;
  kt.ground(G,{x0:-40,x1:40,z0:-40,z1:30,p:1.2,h:h,c:function(x,z,y){ return [mix('#b3a275','#8e9558',rum(x*.8,z*.8)),3]; }}); kt.erba(G,-25,25,-16,16,1100,h,R);
  for(i=0;i<9;i++){ var xx=-9+i*2.6; if(i===4) continue; stecca(G,xx,-2.5,0,0,1.6); if(i%3===0){ G.tipo=0; G.tri([xx,1.5,-2.5],[xx+.45,1.4,-2.48],[xx,1.15,-2.5],'#a8372c'); } }
  /* un picchetto caduto, il lupo che strappa quello al centro (lo tiene fra i denti), altri due lupi */
  stecca(G,-1.4,-.6,.6,1.5,1.6); stecca(G,2.35,-1.54,0,-.67,1.5); lupo2(G,.2,-1.62,-.05,1.35,.62,'#857b6c'); lupo2(G,-3.1,1.0,-.45,1.35,.1,'#776e61'); lupo2(G,4.0,1.3,PI-.35,1.35,0,'#8d8475');
  var COL=[{veste:'#c7a877'},{veste:'#a8553d'}], TOGA={veste:'#f1ead8',lunga:1,manto:'#e6dcc4',clamide:1,capelli:'#6b5a48',fine:14};
  uo(G,TOGA,-2.6,0,-6.4,-.5,'parla',{alto:1.8}); uo(G,COL[0],-1.5,0,-7,-.7,'colpito',{alto:1.74}); uo(G,COL[1],3.6,0,-6.6,-2.3,'parla',{alto:1.74});
  var r=gira(esci(G,v?{cx:.5,cz:-2.2,w:6.6,el:17,y:.9}:{cx:.5,cz:-2.2,w:10.2,el:17,y:.9},{raggio:44,nb:.03,sole:[-.6,.6,.4],csole:[1.25,1.02,.78],ccielo:[.6,.7,.9],amb:.3},null,v),-.3); return r; }
Q.lupi2=function(){ return lupi3(0); }; Q.lupi2_v=function(){ return lupi3(1); };
/*FINE6*/





})();
