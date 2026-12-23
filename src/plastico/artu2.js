/* Artù, 23 dicembre 2026 (giro «tavole piene»): attrezzi comuni delle tavole nuove e le due prime scene (imbarco, Vallo).
   Luce calda col sole basso, tavole piene fino ai bordi (niente velo), figure grandi e in primo piano. Sono SCHEMI: navi, soldati, edifici e vesti sono di fantasia. */
(function(){ PL.scala=.4; var A=PL.artu, S=A.S, dado=A.dado, mix=A.mix, rum=A.rum, V=PL.v3, PI=Math.PI, M0=function(){ return new THREE.Matrix4(); }, Q=A.Q;
/* luce: sole basso e caldo, cielo azzurro, nessuna sfumatura ai bordi */
function luce2(o){ return Object.assign({nb:.03,raggio:30,sole:[-.62,.4,.62],csole:[1.32,1.06,.76],ccielo:[.52,.66,.98],isole:1.22,icielo:.95,amb:.2,espo:1.06,velo:0},o||{}); }
function esci2(G,vista,o,altri){ var g=new THREE.Group(), m=G.maglia(), a=vista.gira||0; g.add(m); if(G.F){ var f=G.F.maglia(new THREE.MeshBasicMaterial({vertexColors:true,side:THREE.DoubleSide})); f.castShadow=false; f.receiveShadow=false; g.add(f); } (G.fumi||[]).forEach(function(q){ g.add(q); }); (altri||[]).forEach(function(q){ g.add(q); });
  if(a){ g.rotation.y=a; var x=vista.cx,z=vista.cz; vista=Object.assign({},vista,{cx:x*Math.cos(a)+z*Math.sin(a),cz:-x*Math.sin(a)+z*Math.cos(a)}); } return {gruppo:g,vista:vista,opzioni:luce2(o)}; }
/* un uomo/una donna: ry guarda verso +x; q = direzione verso cui guarda in gradi sul piano (0 = +x, 90 = -z ossia lontano da chi guarda) */
function U(G,y,x,z,gr,posa,o,o2){ if(typeof o==='number') o=o2; return PL.uomo(G,Object.assign({x:x,z:z,y:y,ry:gr*PI/180,posa:posa||'fermo',fine:14},o||{})); }
var PELLI=['#d8a77e','#c98f68','#e0b48c','#d1a074'], CAPE=['#2a1c12','#4a3323','#a47a42','#6b4a2a','#8b6a3a'], CV=['#8f5b3a','#6d7fa0','#7c8f5a','#b8563e','#c9a45c','#7a6f9a','#a76a56','#5f7f78','#b9a47a','#a85a4a'];
function civ(G,y,x,z,gr,posa,i,o){ return U(G,y,x,z,gr,posa,Object.assign({veste:CV[i%CV.length],calzoni:'#8a7a60',pelle:PELLI[i%4],capelli:CAPE[i%5],alto:1.7,barba:i%3===0?1:0,fine:14},o||{})); }
function donna(G,y,x,z,gr,posa,i,o){ return U(G,y,x,z,gr,posa,Object.assign({veste:['#b8563e','#6d7fa0','#7c8f5a','#a76a56','#c9a45c'][i%5],lunga:true,donna:1,pelle:PELLI[(i+1)%4],capelli:CAPE[i%5],alto:1.6,manto:i%2?'#e9e0cf':null,fine:14},o||{})); }
function bimbo(G,y,x,z,gr,posa,i,o){ return U(G,y,x,z,gr,posa,Object.assign({veste:['#d9b452','#b8563e','#7c8f5a'][i%3],pelle:PELLI[i%4],capelli:CAPE[i%5],alto:1.0,bimbo:1,lunga:true,fine:12},o||{})); }
var ROM={veste:'#8f4f34',calzoni:'#b49a73',elmo:'#a9adad',cresta:false,corazza:'#9aa0a6',scudo:{col:'#8e2f2a',bordo:'#d9b452',tondo:1},barba:0,pelle:'#d8a77e',capelli:'#4a3323',maniche:true};
function rom(G,y,x,z,gr,posa,i,o){ return U(G,y,x,z,gr,posa,Object.assign({},ROM,{veste:['#8f4f34','#7a4a3a','#9a5a3a'][i%3],pelle:PELLI[i%4],capelli:CAPE[i%5],barba:i%2,alto:1.82,fine:14},o||{})); }
/* alberi e ciuffi */
function ciuffi(G,hf,R,n,x0,x1,z0,z1,c1,c2,k){ k=k||1; for(var i=0;i<n;i++){ var s=x0+R()*(x1-x0), t=z0+R()*(z1-z0); for(var j=0;j<4;j++){ var u=s+(R()-.5)*.2*k, w=t+(R()-.5)*.14*k, h=(.1+R()*.22)*k; G.tri([u-.03*k,hf(u,w),w],[u+.03*k,hf(u,w),w],[u+(R()-.5)*.16*k,hf(u,w)+h,w],G.tono(R()<.5?c1:c2,.18)); } } }
function sassi(G,hf,R,n,x0,x1,z0,z1,r0,col){ for(var i=0;i<n;i++){ var x=x0+R()*(x1-x0), z=z0+R()*(z1-z0), r=r0*(.6+R()*.9); new PL.Penna(G,M0(),6).ell(V(x,hf(x,z)+r*.3,z),[r*1.3,r*.7,r],G.tono(col||'#9a968a',.2)); } }
/* un terreno fitto: colore dal basso, con la distanza che sfuma verso la foschia */
function suolo(G,hf,x0,x1,z0,z1,p,cf){ G.tipo=3; for(var x=x0;x<x1;x+=p) for(var z=z0;z<z1;z+=p){ var m=rum(x,z,1); function q(u,w){ return [u,hf(u,w),w]; } G.quad(q(x,z),q(x,z+p),q(x+p,z+p),q(x+p,z),cf(x+p/2,z+p/2,hf(x+p/2,z+p/2),m)); } G.tipo=0; }
/* nave lunga dei Sassoni (Gildas: «tre cyulae»): fasciame a clinker, prua e poppa alte e semplici, scudi lungo il bordo, remi. Prua verso +x */
function lunga(G,o){ var k=o.k||1, c=Math.cos(o.ry||0), s=Math.sin(o.ry||0), tp=G.tipo, Pn=new PL.Penna(G,new THREE.Matrix4().makeTranslation(o.x||0,o.y||0,o.z||0).multiply(new THREE.Matrix4().makeRotationY(o.ry||0)).multiply(new THREE.Matrix4().makeScale(k,k,k)),o.fine||9);
  var SZ=[[-8.2,.2,.7,2.7],[-7.2,.95,.0,1.7],[-5,1.55,-.45,1.3],[-2,1.9,-.62,1.12],[1,1.9,-.62,1.12],[4,1.7,-.5,1.2],[6.6,1.1,-.1,1.55],[8,.55,.3,2.2],[8.6,.18,.75,3.05]];
  var an=SZ.map(function(q){ return [V(q[0],q[3],0),V(0,-1,0),V(0,0,1),q[3]-q[2],q[1]]; });
  G.tipo=8; Pn.pelle(an,o.scafo||'#7a5a38',{da:-PI/2,a:PI/2,n:14}); G.tipo=0;
  [1,-1].forEach(function(l){ for(var i=0;i<SZ.length-1;i++){ var a=SZ[i],b=SZ[i+1]; Pn.arto(V(a[0],a[3],l*a[1]),V(b[0],b[3],l*b[1]),.07,.07,o.bordo||'#4e3420',1); Pn.arto(V(a[0],a[3]-.4*(a[3]-a[2]),l*a[1]*.97),V(b[0],b[3]-.4*(b[3]-b[2]),l*b[1]*.97),.05,.05,o.fascia||'#a8783f',1); } });
  /* le due teste: dritto di prua e di poppa che si alzano e si arricciano, senza testa d'animale */
  [[8.6,1],[-8.2,-1]].forEach(function(e){ var x0=e[0], d=e[1]; Pn.arto(V(x0,3.0,0),V(x0+d*.7,4.1,0),.13,.1,o.scafo||'#7a5a38'); Pn.arto(V(x0+d*.7,4.1,0),V(x0+d*.35,4.9,0),.1,.08,o.scafo||'#7a5a38'); Pn.arto(V(x0+d*.35,4.9,0),V(x0-d*.15,4.75,0),.08,.07,o.scafo||'#7a5a38'); Pn.ell(V(x0-d*.15,4.75,0),[.1,.1,.1],o.testa||'#c9a24a'); });
  G.tipo=6; for(var i=0;i<SZ.length-1;i++){ var a=SZ[i],b=SZ[i+1]; function p(q,l){ var v=V(q[0],q[3]-.46,l*q[1]*.92).applyMatrix4(Pn.M); return [v.x,v.y,v.z]; } G.quad(p(a,-1),p(a,1),p(b,1),p(b,-1),'#a78558'); G.quad(p(a,-1),p(b,-1),p(b,1),p(a,1),'#a78558'); } G.tipo=0;
  /* panche e scudi tondi sul bordo, remi */
  var cs=o.scudi||['#a8322a','#2f4f7a','#d9b452','#e9e0cf','#3f6a4a'], n=o.nScudi==null?9:o.nScudi;
  for(i=0;i<n;i++){ var x=-5.4+i*1.35, w=Math.max(1.0,1.95-Math.max(0,Math.abs(x)-3.4)*.18); [1,-1].forEach(function(l){ var yb=1.36; Pn.disco(V(x,yb+.05,l*(w+.05)),V(0,.05,l),.46,.46,'#e6d2a0',.06).disco(V(x,yb+.05,l*(w+.09)),V(0,.05,l),.4,.4,cs[(i+(l>0?2:0))%cs.length],.07).disco(V(x,yb+.05,l*(w+.13)),V(0,.05,l),.1,.1,'#d9c79a',.08); }); }
  if(o.remi!==false) for(i=0;i<8;i++){ var x2=-4.6+i*1.25; [1,-1].forEach(function(l){ Pn.arto(V(x2,1.5,l*1.7),V(x2-.35,-.3,l*3.6),.045,.03,'#8a6a42',1); }); }
  if(o.albero) { Pn.arto(V(-.4,1.0,0),V(-.4,9,0),.17,.11,'#6a4a2a'); }
  G.tipo=tp; return {Pn:Pn}; }
/* chiglia, mare */
function mare(G,x0,x1,z0,z1,p,k,a,b){ PL.mare(G,{x0:x0,x1:x1,z0:z0,z1:z1,p:p||.5,a:a||'#2a6e84',b:b||'#66aab4',k:k==null?.4:k}); }
A.luce2=luce2; A.esci2=esci2; A.U=U; A.civ=civ; A.donna=donna; A.bimbo=bimbo; A.rom=rom; A.ciuffi=ciuffi; A.sassi=sassi; A.suolo=suolo; A.lunga=lunga; A.mare=mare; A.PELLI=PELLI; A.CAPE=CAPE; A.CV=CV; A.ROM=ROM;

/* ---------- 1. l'imbarco, 383-407 ---------- */
function falesia(G,R,zf){ var hx=function(x){ return 2.6+1.0*Math.sin(x*.21)+.6*Math.sin(x*.53+1); }, p=1.3, x;
  for(x=-48;x<48;x+=p){ var h0=hx(x), h1=hx(x+p); G.tipo=0; G.quad([x,-.6,zf],[x+p,-.6,zf+(R()-.5)*.3],[x+p,h1,zf-.2],[x,h0,zf-.2],G.tono(R()<.5?'#ece7da':'#e2dccb',.1)); G.quad([x,h0,zf-.2],[x+p,h1,zf-.2],[x+p,h1+.05,zf-.4],[x,h0+.05,zf-.4],'#5f7a40');
    G.tipo=3; G.quad([x,h0+.05,zf-.4],[x+p,h1+.05,zf-.4],[x+p,h1+.9,zf-14],[x,h0+.9,zf-14],mix('#86a45a','#6f8f4c',rum(x,zf,1))); G.tipo=0; } }
function imbarco2(v){ var G=new S(), R=dado(3), i, Y=.95, K=1.15;
  mare(G,-48,48,-50,-1.1,.5,.45);
  G.tipo=1; G.scatola(0,-1.6,9.4,100,2.55,21,0,'#a9a395'); G.tipo=0; G.tipo=1; G.scatola(0,Y,-.95,100,.22,.5,0,'#c0baa9'); G.tipo=0;
  for(i=0;i<7;i++){ var bx=-16+i*3.4; G.cilindro(bx,Y,-.55,.17,.4,'#4a3a2a',8,.2); }
  PL.oneraria(G,{x:.9,y:-.1,z:-3.55,ry:0,k:.44,fine:11,hd:true,vela:'#eadfc6',scafo:'#9a6a3a',gonfia:1.2});
  G.tipo=6; G.quad([-1.7,Y,-.95],[-.5,Y,-.95],[-.5,Y,-2.5],[-1.7,Y,-2.5],'#8a6a42'); G.quad([-1.7,Y,-2.5],[-.5,Y,-2.5],[-.5,Y,-.95],[-1.7,Y,-.95],'#8a6a42'); G.tipo=0;
  falesia(G,R,-10.5);
  var rm=function(x,z,gr,posa,k,o){ return rom(G,Y,x,z,gr,posa,k,Object.assign({lancia:[.05,1,0],asta:[1.5,.9],alto:2.02},o||{})); };
  rm(-1.1,-1.75,90,'passo1',0,{y:Y+.03,manto:'#7a1f2a'}); rm(-1.0,-.3,95,'passo2',1,{}); rm(.45,.2,172,'passo1',2,{manto:'#7a1f2a'}); rm(1.8,.4,178,'passo2',3,{}); rm(3.0,.1,182,'passo1',4,{manto:'#7a1f2a'});
  rom(G,.85,-1.7,-3.5,190,'fermo',5,{manto:'#7a1f2a',clamide:1,cresta:'#c9a24a',lancia:null,y:.85,alto:2.0}); rom(G,.85,.3,-3.6,150,'porta',6,{lancia:null,y:.85,scudo:null,alto:2.0});
  donna(G,Y,5.0,.7,178,'fermo',0,{ritocca:{Bd:[168,18,20]},manto:'#e9e0cf',alto:1.82}); bimbo(G,Y,5.75,1.5,170,'fermo',1,{ritocca:{Bd:[165,12,10]},alto:1.1}); civ(G,Y,6.6,.5,185,'parla',2,{lunga:true,alto:1.9,ritocca:{Bd:[150,25,25]},barba:1,capelli:'#cfcfc4'}); donna(G,Y,7.6,1.3,190,'fermo',3,{ritocca:{Bd:[150,22,30]},alto:1.8});
  bimbo(G,Y,4.2,1.7,150,'passo1',0,{alto:1.05});
  G.tipo=6; [[-6,1.4,.8],[-6.9,1.2,.7],[-5.2,1.6,.6]].forEach(function(q){ G.cilindro(q[0],Y,q[1],.42,.8,'#8a6a42',10,.42); }); [[-8.2,.9],[-9.1,1.1]].forEach(function(q){ G.scatola(q[0],Y,q[1],1.2,.9,1,.2,'#a27a4a'); }); G.tipo=0;
  A.sassi(G,function(){ return Y; },R,10,-12,12,1.5,6,.14,'#9a968a');
    civ(G,Y,-4.6,2.6,170,'porta',5,{alto:1.85,lunga:true}); civ(G,Y,-3.2,3.3,175,'porta',6,{alto:1.8});
  return esci2(G,{cx:1.9,cz:-2.7,w:v?7.2:11.8,el:21,y:2.5},{raggio:22,sole:[-.55,.42,.62]}); }
Q.imbarco=function(){ var r=imbarco2(false); r.L=1500; r.A=1000; return r; }; Q.imbarco_v=function(){ var r=imbarco2(true); r.L=900; r.A=1200; return r; };

/* ---------- 2. il Vallo di Adriano ---------- */
function vacca(G,hf,x,z,c,c2,ry){ var y=hf(x,z), ca=Math.cos(ry||0), sa=Math.sin(ry||0), Pc=new PL.Penna(G,M0(),10); function L(a,b,d){ return V(x+a*ca+d*sa,y+b,z-a*sa+d*ca); }
  Pc.ell(L(0,1.0,0),[.9,.48,.4],c); Pc.ell(L(.5,1.04,0),[.5,.5,.42],c); Pc.ell(L(-.55,1.02,0),[.5,.48,.4],c2); Pc.ell(L(-.1,.82,0),[.55,.3,.38],c); Pc.arto(L(.75,1.05,0),L(1.2,.82,0),.27,.2,c); Pc.ell(L(1.38,.74,0),[.3,.21,.2],c); Pc.ell(L(1.62,.68,0),[.12,.1,.11],'#d9b1a0'); Pc.ell(L(1.28,.9,.2),[.1,.05,.04],c2); Pc.ell(L(1.28,.9,-.2),[.1,.05,.04],c2);
  Pc.arto(L(1.2,.94,.14),L(1.18,1.1,.26),.035,.02,'#efe6d2',1); Pc.arto(L(1.2,.94,-.14),L(1.18,1.1,-.26),.035,.02,'#efe6d2',1); Pc.ell(L(-.2,.58,0),[.2,.14,.2],'#e0b8a8');
  [[-.62,.22],[-.62,-.22],[.6,.2],[.6,-.2]].forEach(function(w){ Pc.arto(L(w[0],.72,w[1]),L(w[0]+.02,.14,w[1]),.13,.075,c,1); Pc.ell(L(w[0]+.02,.06,w[1]),[.1,.07,.09],'#2a2018'); }); Pc.arto(L(-.98,1.08,0),L(-1.12,.45,0),.04,.025,c2,1); Pc.ell(L(.1,1.3,.3),[.3,.12,.12],c2); }
function vallo2(v){ var G=new S(), R=dado(9), i, W=-9, WH=3.4;
  var hf=function(x,z){ var cr=Math.exp(-Math.pow((z-W)/3.4,2)), hill=Math.max(0,Math.min(1,(x-1)/12)); hill=hill*hill*(3-2*hill)*4.6; return (hill+.4*Math.sin(x*.17))*cr+hill*.5*Math.exp(-Math.pow((z-W+7)/9,2))+Math.max(0,-z-W-2.5)*.14+.22*Math.sin(x*.5)*Math.sin(z*.45)+Math.max(0,x-14)*.25*Math.exp(-Math.pow((z-W)/9,2)); };
  A.prato2(G,R,hf,-50,50,function(x){ return -34+3*Math.sin(x*.12)+1.5*Math.sin(x*.31); },24,function(x,z,y,m){ var d=Math.max(0,Math.min(1,(-z-12)/20)); var c=mix(mix('#86a04e','#6f8f46',m),'#9aa268',(rum(x*.3,z*.3,3)-.5)*.5+.1); if(z>4&&m>.6) c=mix(c,'#a89870',.5); return mix(c,'#9fb8a0',d*.6); });
  /* il Vallo: nastro di pietra che segue il terreno, senza scalini, fino all'orizzonte */
  G.tipo=1; for(var x=-50;x<50;x+=.5){ var y0=hf(x,W), y1=hf(x+.5,W), zf=W+1.1, zb=W-1.1; G.quad([x,y0+WH,zf],[x+.5,y1+WH,zf],[x+.5,y1-.6,zf],[x,y0-.6,zf],'#aaa598'); G.quad([x,y0+WH,zb],[x,y0-.6,zb],[x+.5,y1-.6,zb],[x+.5,y1+WH,zb],'#a39e91'); G.quad([x,y0+WH,zb],[x+.5,y1+WH,zb],[x+.5,y1+WH,zf],[x,y0+WH,zf],'#b8b3a6'); }

  var fx=-4.6, fy=hf(fx,W), fz=W+2.9, FW=5.0, FD=4.0, FH=3.7;
  G.tipo=1; G.scatola(fx,fy-.5,fz,FW,FH+.5,FD,0,'#a49f91'); G.tipo=0;
  G.tipo=4; G.tetto(fx,fy+FH,fz,FW+.4,FD+.4,1.2,0,'#8a5a42','#a49f91',.35); G.tipo=0;
  var zf2=fz+FD/2+.03; G.tipo=6; G.scatola(fx-.4,fy,zf2,1.3,2.2,.08,0,'#4a3626'); G.scatola(fx-.4,fy+2.2,zf2+.02,1.6,.16,.12,0,'#6f5030'); G.scatola(fx-1.1,fy,zf2+.02,.16,2.3,.12,0,'#6f5030'); G.scatola(fx+.3,fy,zf2+.02,.16,2.3,.12,0,'#6f5030'); G.tipo=0;
  G.scatola(fx+1.5,fy+1.7,zf2,.46,.72,.06,0,'#2a2724'); G.scatola(fx+2.05,fy+1.7,zf2,.46,.72,.06,0,'#2a2724');
  rom(G,hf(.6,W)+WH+.1,.6,W,95,'lancia',2,{lancia:[.05,1,0],asta:[1.5,.9],alto:2.0,capelli:'#cfcfc4',manto:'#6f3a2c'});
  var zp=zf2+2.2, yy=function(x,z){ return hf(x,z); };
  G.tipo=1; G.scatola(-6.9,yy(-6.9,zp)-.05,zp,1.4,.5,.9,0,'#a49f91'); G.tipo=0;
  rom(G,yy(-6.9,zp)+.44,-6.9,zp,-25,'siede',0,{elmo:null,scudo:null,lancia:null,corazza:null,veste:'#8a7a56',capelli:'#d4d2c8',barba:1,alto:2.1,manto:'#6f4a32'});
  donna(G,yy(-5.0,zp+.7),-5.0,zp+.7,200,'porta',1,{alto:2.0,veste:'#b8563e',manto:'#e9e0cf'}); bimbo(G,yy(-3.6,zp+.1),-3.6,zp+.1,165,'passo1',0,{alto:1.3});
  civ(G,yy(1.2,zp+1.8),1.2,zp+1.8,-35,'colpisce',3,{alto:2.15,lancia:[.04,1.4,0],asta:[1.7,.7],veste:'#7c8f5a',lunga:false});
  for(i=0;i<6;i++){ G.tipo=3; G.scatola(-.6+i*.55,yy(.2,zp+4)-.02,zp+3.4,.3,.14,3.2,0,'#6a5232'); G.tipo=0; }
  for(i=0;i<6;i++){ var gx=-9+R()*3.5, gz=zp+1.4+R()*2.3, Pg=new PL.Penna(G,M0(),6); Pg.ell(V(gx,hf(gx,gz)+.2,gz),[.22,.17,.13],i%2?'#b9763a':'#e9e0cf'); Pg.ell(V(gx+.15,hf(gx,gz)+.38,gz),[.08,.09,.07],i%2?'#b9763a':'#e9e0cf'); }
  vacca(G,hf,5.4,zp+2.4,'#7a5338','#5a3a26',.3); vacca(G,hf,8.4,zp+3.4,'#e4dccb','#7a5338',-.2); vacca(G,hf,11.0,zp+1.4,'#6b4a2a','#4a3320',.1);
  sassi(G,hf,R,18,-20,20,zp,zp+8,.22,'#8b867c');
  return esci2(G,{cx:v?-1.6:2.4,cz:zp-1.6,w:v?9:19,el:15,y:v?4.0:4.4},{raggio:28,sole:[.35,.42,.6]}); }
Q.vallo=function(){ var r=vallo2(false); r.L=1500; r.A=1000; return r; }; Q.vallo_v=function(){ var r=vallo2(true); r.L=900; r.A=1200; return r; };
})();
