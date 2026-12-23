/* «Artù: dalla storia alla leggenda». Tavole del plastico. PRIMA METÀ (luce fredda): imbarco, Vallo di Adriano, «difendetevi da soli», le tre navi dei Sassoni, città con sala di legno,
   il monte Badon, la sagoma sull'altura. SECONDA METÀ (luce calda, miniatura): una sola figura, sempre nello stesso punto e nella stessa posa, che a ogni autore si veste di un pezzo (stati 0-7).
   Sono SCHEMI: forme, colori, armi e pose sono di fantasia; le armature della seconda metà sono quelle immaginate dal medioevo, non quelle del V secolo. Chiavi: nome e nome_v (tavola verticale). */
(function(){ var S=PL.Solidi, dado=PL.dado, V=PL.v3, PI=Math.PI, M0=function(){ return new THREE.Matrix4(); }, C=THREE.Color;
function mix(a,b,t){ var x=new C(a), y=new C(b); return '#'+x.lerp(y,Math.max(0,Math.min(1,t))).getHexString(); }
function rum(x,z,s){ return .5+.28*Math.sin(x*.21*s+Math.sin(z*.17*s)*1.7)+.22*Math.sin(z*.37*s+1+Math.sin(x*.3*s)); }
/* terreno a griglia: hf(x,z)=quota, cf(x,z,y,m)=colore */
function terreno(G,hf,x0,x1,z0,z1,p,cf){ G.tipo=3; for(var x=x0;x<x1;x+=p) for(var z=z0;z<z1;z+=p){ var m=rum(x,z,1); function q(u,w){ return [u,hf(u,w),w]; } G.quad(q(x,z),q(x,z+p),q(x+p,z+p),q(x+p,z),cf(x+p/2,z+p/2,hf(x+p/2,z+p/2),m)); } G.tipo=0; }
function erba(G,hf,R,n,x0,x1,z0,z1,c1,c2){ for(var i=0;i<n;i++){ var s=x0+R()*(x1-x0), t=z0+R()*(z1-z0); for(var k=0;k<4;k++){ var u=s+(R()-.5)*.2, w=t+(R()-.5)*.14, h=.1+R()*.22; G.tri([u-.025,hf(u,w),w],[u+.025,hf(u,w),w],[u+(R()-.5)*.16,hf(u,w)+h,w],G.tono(R()<.5?c1:c2,.18)); } } }
function acqua(G,x0,x1,z0,z1,y,col,p){ G.tipo=5; for(var x=x0;x<x1;x+=p) for(var z=z0;z<z1;z+=p) G.quad([x,y,z],[x,y,z+p],[x+p,y,z+p],[x+p,y,z],col||'#6e8c99'); G.tipo=0; }
function pietra(G,x,y,z,r,col,R){ var P=new PL.Penna(G,M0(),7); P.ell(V(x,y+r*.35,z),[r*(1+R()*.4),r*(.5+R()*.3),r*(.8+R()*.4)],col||'#8c8a84'); }
function albero(G,hf,x,z,k,R,col,tr){ var y=hf(x,z), P=new PL.Penna(G,M0(),8); P.arto(V(x,y,z),V(x,y+1.6*k,z),.16*k,.11*k,tr||'#5a4430'); [[0,2.5,0,1.1],[.55,2.1,.2,.8],[-.5,2.2,-.2,.85],[.1,3.1,.1,.75]].forEach(function(q,i){ P.ell(V(x+q[0]*k,y+q[1]*k,z+q[2]*k),[q[3]*k,q[3]*k*.85,q[3]*k],mix(col||'#4f6b3a','#6f8a48',R()*.6)); }); }
function pino(G,hf,x,z,k,R){ var y=hf(x,z), P=new PL.Penna(G,M0(),7); P.arto(V(x,y,z),V(x,y+1.2*k,z),.13*k,.1*k,'#4e3b2a'); for(var i=0;i<4;i++){ G.cilindro(x,y+(.8+i*.85)*k,z,(1.15-i*.22)*k,1.0*k,mix('#34513a','#4c6b45',R()*.5),9,.02); } }
function P(G,hf,x,z,fx,fz,posa,o){ return PL.uomo(G,Object.assign({x:x,z:z,y:hf(x,z),ry:Math.atan2(-fz,fx),posa:posa,fine:12},o||{})); }
function CAV(G,hf,x,z,fx,fz,passo,o){ return PL.cavaliere(G,Object.assign({x:x,z:z,y:hf(x,z),ry:Math.atan2(-fz,fx),passo:passo,fine:11},o||{})); }
var PL0=function(){ return 0; };
/* scafo: u lungo, t dalla chiglia al capodibanda */
function scafo(G,o){ var NU=16,NL=4,c=Math.cos(o.ry||0),s=Math.sin(o.ry||0),i,j,sd; G.tipo=6;
  function pt(u,t,sd){ var lx=u*o.L/2, hw=(o.W/2)*Math.pow(Math.max(0,1-Math.pow(Math.abs(u),o.f||3)),.55)*(.12+.88*Math.sin(t*PI/2)), lz=sd*hw, y=o.y+t*o.H+(o.sh||0)*Math.pow(Math.abs(u),o.g||3)*(.3+.7*t)-(1-t)*.28*(1-Math.abs(u)*.5); return [o.x+lx*c+lz*s,y,o.z-lx*s+lz*c]; }
  for(sd=-1;sd<=1;sd+=2) for(i=0;i<NU;i++) for(j=0;j<NL;j++){ var u0=-1+2*i/NU,u1=-1+2*(i+1)/NU,t0=j/NL,t1=(j+1)/NL, col=j===NL-1?o.c3:(j%2?o.c2:o.c1); G.quad(pt(u0,t0,sd),pt(u1,t0,sd),pt(u1,t1,sd),pt(u0,t1,sd),col); G.quad(pt(u0,t1,sd),pt(u1,t1,sd),pt(u1,t0,sd),pt(u0,t0,sd),col); }
  for(i=0;i<NU;i++){ var a=-1+2*i/NU,b=-1+2*(i+1)/NU; G.quad(pt(a,.62,-1),pt(b,.62,-1),pt(b,.62,1),pt(a,.62,1),o.deck||'#9a7a52'); G.quad(pt(a,.62,1),pt(b,.62,1),pt(b,.62,-1),pt(a,.62,-1),o.deck||'#9a7a52'); }
  G.tipo=0; return pt; }
function remi(G,pt,o,n,R){ var Pn=new PL.Penna(G,M0(),5); for(var i=0;i<n;i++){ var u=-.62+1.24*i/(n-1); [-1,1].forEach(function(sd){ var a=pt(u,.97,sd), b=pt(u-.05,.2,sd*1.9); a=V(a[0],a[1]+.15,a[2]); b=V(b[0],b[1]-.15,b[2]); if(!o.alza) Pn.arto(a,b,.04,.03,'#8a6a42',1); else { Pn.arto(a,V(a.x+(b.x-a.x)*.9,a.y+.9,a.z+(b.z-a.z)*.9),.04,.03,'#8a6a42',1); } }); } }
function scudi(G,pt,n,cols,sdr){ var Pn=new PL.Penna(G,M0(),12); for(var i=0;i<n;i++){ var u=-.7+1.4*i/(n-1); [-1,1].forEach(function(sd){ var a=pt(u,1,sd), c=cols[(i+(sd>0?2:0))%cols.length]; var nr=V(0,0,sd); var ry=0; Pn.disco(V(a[0],a[1]+.1,a[2]+sd*.04),V(-Math.sin(sdr||0)*sd,0,Math.cos(sdr||0)*sd),.46,.46,'#e6d2a0',.04).disco(V(a[0],a[1]+.1,a[2]+sd*.08),V(-Math.sin(sdr||0)*sd,0,Math.cos(sdr||0)*sd),.41,.41,c,.05); }); } }
function luceF(o){ return Object.assign({nb:.04,raggio:34,sole:[-.62,.5,.55],csole:[.98,1,1.08],ccielo:[.6,.72,.98],isole:.95,icielo:.95,amb:.22,espo:1.02,velo:.07},o||{}); }
function esci(G,vista,o,v){ var g=new THREE.Group(), m=G.maglia(), a=vista.gira||0; g.add(m); if(a){ m.rotation.y=a; var x=vista.cx,z=vista.cz; vista=Object.assign({},vista,{cx:x*Math.cos(a)+z*Math.sin(a),cz:-x*Math.sin(a)+z*Math.cos(a)}); } return {gruppo:g,vista:vista,opzioni:luceF(o)}; }
/* ---------- 1. l'imbarco, 383-407 ---------- */
function imbarco(v){ var G=new S(), R=dado(3), hf=function(x,z){ return z>-2.6?0:-1.6; }, i;
  acqua(G,-40,40,-40,-2.4,-1.2,'#6a8795',1.6); G.tipo=3; for(var x=-36;x<36;x+=1.8) for(var z=-2.4;z<22;z+=1.8) G.quad([x,0,z],[x,0,z+1.8],[x+1.8,0,z+1.8],[x+1.8,0,z],mix('#a09c8c','#8a8a7e',rum(x,z,1))); G.tipo=1;
  /* banchina di pietra con il bordo rialzato */
  G.scatola(0,-1.2,-2.6,60,1.2,.5,0,'#a8a398'); G.tipo=0;
  var pt=scafo(G,{x:-1,y:-1.1,z:-8.5,ry:.0,L:23,W:6.6,H:3.1,sh:1.7,g:3,f:3,c1:'#6d4e32',c2:'#8a6840',c3:'#4a3524',deck:'#a78558'});
  var Pn=new PL.Penna(G,M0(),9); Pn.arto(V(-2,1.5,-8.5),V(-2,11.2,-8.5),.22,.16,'#6f4f30'); Pn.arto(V(-7.2,9.6,-8.5),V(4.2,9.6,-8.5),.12,.12,'#6f4f30'); Pn.ell(V(-1.5,8.4,-8.5),[5.6,1,.7],'#d9cfb6');
  G.tipo=6; G.scatola(-1,1.2,-8.5,11,.3,3,0,'#b58f5a'); G.tipo=0;
  /* passerella inclinata dalla banchina al ponte */
  G.tipo=6; G.quad([-6.3,0,-2.4],[-4.9,0,-2.4],[-4.9,1.9,-5.5],[-6.3,1.9,-5.5],'#8a6a42'); G.quad([-6.3,1.9,-5.5],[-4.9,1.9,-5.5],[-4.9,0,-2.4],[-6.3,0,-2.4],'#8a6a42'); G.tipo=0;
  var roman={veste:'#8f5b3a',calzoni:'#b49a73',elmo:'#a9adad',cresta:'#9a2f2a',corazza:'#9aa0a6',barba:0,scudo:{col:'#8e2f2a',bordo:'#d9b452'},fine:14,alto:1.8};
  for(i=0;i<11;i++){ var x=-6.2-i*1.45+(R()-.5)*.15, z=-.7+(i%2)*.55+(R()-.5)*.15; P(G,hf,x,z,1,0,i%2?'passo1':'passo2',Object.assign({},roman,{lancia:i%3!==0?[.05,1,0]:null,asta:[1.5,.9],elmo:i%4===0?null:roman.elmo})); }
  [[-5.6,-3.0,.4],[-5.6,-4.1,1.0]].forEach(function(q,k){ PL.uomo(G,Object.assign({x:q[0],z:q[1],y:q[2]*1.2,ry:Math.atan2(1,0)-.05,posa:k?'passo2':'passo1'},roman,{lancia:null})); });
  PL.uomo(G,Object.assign({x:-5.6,z:-1.5,y:0,ry:-1.57,posa:'parla'},roman,{lancia:null,manto:'#7a1f2a',clamide:1,cresta:'#c9a24a'}));
  [[-3.0,1.8,-1,.2,'parla','#b8563e',1.65,'#2a1c12'],[-1.9,1.6,-1,.1,'fermo','#7c8f5a',1.58,'#a47a42'],[-.9,2.3,-1,.4,'fermo','#c9a45c',1.1,'#4a3323'],[-3.9,2.7,-.8,.2,'fermo','#6d7fa0',1.62,'#4a3323']].forEach(function(q){ P(G,hf,q[0],q[1],q[2],q[3],q[4],{veste:q[5],fine:14,alto:q[6],lunga:true,pelle:'#d8a77e',capelli:q[7]}); });
  for(i=0;i<5;i++){ G.tipo=6; G.scatola(-17+i*1.3,0,-1.5,1,.55,.9,0,'#9a7048'); G.tipo=0; }
  return esci(G,{cx:-6.5,cz:v?-3:-3.2,w:v?14:20,el:v?27:25,y:1,gira:-.5},{raggio:26,sole:[-.55,.5,.55]},v); }
/* ---------- 2. il Vallo di Adriano ---------- */
function vallo(v){ var G=new S(), R=dado(9), A=-.55, ca=Math.cos(A), sa=Math.sin(A);
  var hf=function(x,z){ var u=-x*sa+z*ca; /* distanza dal Vallo, positiva a sud */ return 1.8*Math.exp(-Math.pow(u+2,2)/60)+.35*Math.sin(x*.19)*Math.sin(z*.23)+(u<0?.6*Math.min(8,-u)*.12:0); };
  terreno(G,hf,-30,30,-30,30,1.4,function(x,z,y,m){ var u=-x*sa+z*ca, br=u<-3; return br?mix('#7b7a5a','#6a5f58',m*.8+(R()*.15)):mix('#85915a','#6c8450',m); });
  erba(G,hf,R,900,-24,24,-24,24,'#8c9650','#6f8248'); var i;
  function sul(l,u,y){ return [l*ca+u*sa,y,-l*sa+u*ca]; }
  /* il muro: tratti di pietra squadrata */
  G.tipo=1; for(var l=-30;l<30;l+=2){ var ps=sul(l,0,0); G.scatola(ps[0],hf(ps[0],ps[2])-.2,ps[2],2.05,4.7,2.6,A,'#a8a498'); } G.tipo=0;
  for(l=-30;l<30;l+=2){ ps=sul(l,0,0); G.tipo=1; G.scatola(ps[0],hf(ps[0],ps[2])+4.5,ps[2],2.05,.3,2.9,A,'#b9b5a8'); G.tipo=0; }
  /* il fortino al miglio: portale ad arco, torre, tetto */
  var f=sul(2,0,0); G.tipo=1; G.scatola(f[0],hf(f[0],f[2])-.2,f[2],7.5,5.2,8,A,'#9f9b8e'); G.tipo=0;
  var arco=new THREE.Group(); var cx=f[0],cz=f[2];
  /* vano: due pilastri scuri e un arco di cunei, sul lato nord */
  var pn=sul(2,-4.1,0); var Pa=new PL.Penna(G,M0(),12); Pa.disco(V(pn[0],hf(pn[0],pn[2])+1.5,pn[2]),V(sa,0,-ca),1.1,1.7,'#2b2926',.05); Pa.disco(V(pn[0]-sa*.06,hf(pn[0],pn[2])+1.5,pn[2]+ca*.06),V(sa,0,-ca),1.25,1.85,'#c4bfb0',.04);
  var ps2=sul(2,4.1,0); Pa.disco(V(ps2[0],hf(ps2[0],ps2[2])+1.5,ps2[2]),V(-sa,0,ca),1.1,1.7,'#2b2926',.05);
  G.tipo=4; G.tetto(f[0],hf(f[0],f[2])+5,f[2],8,6.4,1.6,A-PI/2,'#7a4a3a','#a8a498',.4); G.tipo=0;
  var t=sul(-9,0,0); G.tipo=1; G.scatola(t[0],hf(t[0],t[2])-.2,t[2],3.6,7.2,4.6,A,'#a8a498'); G.scatola(t[0],hf(t[0],t[2])+7,t[2],3.9,.4,4.9,A,'#b9b5a8'); G.tipo=0; G.tipo=4; G.tetto(t[0],hf(t[0],t[2])+7.4,t[2],3.6,3.6,1.4,A-PI/2,'#7a4a3a','#a8a498',.2); G.tipo=0;
  /* chi resta: soldati sul camminamento e davanti alla porta, famiglia, galline, vacche */
  var sol={veste:'#7a6a56',calzoni:'#8a7a60',elmo:'#a9adad',cresta:false,corazza:'#8c9296',scudo:{col:'#6f3a2c',bordo:'#c9b27a'},fine:13,alto:1.8,barba:1};
  var qt=sul(2,5.6,0); P(G,hf,qt[0],qt[2],sa*-1,ca,'lancia',Object.assign({},sol,{lancia:[.05,1,0],asta:[1.5,.9]})); qt=sul(-.6,6.4,0); P(G,hf,qt[0],qt[2],-.4,1,'siede',Object.assign({},sol,{elmo:null,scudo:null,capelli:'#cfcfc4'}));
  qt=sul(5.5,7.2,0); P(G,hf,qt[0],qt[2],-1,.2,'fermo',{veste:'#8f4f3a',manto:null,lunga:true,fine:13,alto:1.62,pelle:'#d8a77e',capelli:'#2a1c12'}); qt=sul(6.9,7.8,0); P(G,hf,qt[0],qt[2],-1,.4,'fermo',{veste:'#b8a24a',fine:13,alto:1.05,lunga:true,pelle:'#d8a77e'}); qt=sul(4.6,8.4,0); P(G,hf,qt[0],qt[2],-.7,-.4,'fermo',{veste:'#6f7a4e',fine:13,alto:.9,pelle:'#d8a77e',lunga:true});
  qt=sul(-3.2,3.8,0); var pa=sul(-3.2,3.8,0);
  var sent=sul(-3,-7,0); P(G,hf,sent[0],sent[2],sa,-ca,'lancia',Object.assign({},sol,{lancia:[.05,1,0]}));
  for(i=0;i<6;i++){ var gp=sul(7.8+R()*1.4,9+R()*1.2,0), Pg=new PL.Penna(G,M0(),6); Pg.ell(V(gp[0],hf(gp[0],gp[2])+.22,gp[2]),[.2,.16,.12],'#b9763a'); Pg.ell(V(gp[0]+.15,hf(gp[0],gp[2])+.38,gp[2]),[.07,.08,.06],'#b9763a'); }
  for(i=0;i<2;i++){ var va=sul(-8+i*4.5,10+i*1.4,0), y=hf(va[0],va[2]), Pc=new PL.Penna(G,M0(),8); Pc.ell(V(va[0],y+.95,va[2]),[.95,.5,.4],i?'#e4dccb':'#7a5338'); Pc.ell(V(va[0]+.95*Math.cos(A)*-1,y+1.15,va[2]+.95*Math.sin(A)),[.3,.28,.26],i?'#e4dccb':'#7a5338'); [[.6,.2],[.6,-.2],[-.6,.2],[-.6,-.2]].forEach(function(q){ Pc.arto(V(va[0]+q[0],y+.7,va[2]+q[1]),V(va[0]+q[0],y,va[2]+q[1]),.07,.05,i?'#d8d0bd':'#5f402c',1); }); }
  /* casetta di pietra e legno e un orto */
  var ca2=sul(-1,13,0); G.tipo=1; G.scatola(ca2[0],hf(ca2[0],ca2[2]),ca2[2],5,2.5,3.6,A,'#9d9684'); G.tipo=0; G.tipo=4; G.tetto(ca2[0],hf(ca2[0],ca2[2])+2.5,ca2[2],5,3.6,1.5,A-PI/2,'#8c6a3e',null,.4); G.tipo=0;
  for(i=0;i<14;i++) pietra(G,-28+R()*56,0,-28+R()*30,.5+R()*.5,'#8b867c',R);
  return esci(G,{cx:v?3:3.5,cz:v?4.5:4.5,w:v?19:29,el:v?22:24,y:1.5},{raggio:26,sole:[.35,.45,.6],csole:[.96,.98,1.06]},v); }
PL.opere.artu={quadri:{}};
var Q=PL.opere.artu.quadri;
function dueFormati(nome,fn){ Q[nome]=function(){ var r=fn(false); r.L=1500; r.A=1000; return r; }; Q[nome+'_v']=function(){ var r=fn(true); r.L=900; r.A=1200; return r; }; }
PL.artu={S:S,dado:dado,mix:mix,rum:rum,terreno:terreno,erba:erba,acqua:acqua,pietra:pietra,albero:albero,pino:pino,P:P,CAV:CAV,scafo:scafo,remi:remi,scudi:scudi,esci:esci,luceF:luceF,dueFormati:dueFormati,Q:Q};
dueFormati('imbarco',imbarco); dueFormati('vallo',vallo);
})();
document.write('<script src=/src/plastico/navi.js><\/script><script src=/src/plastico/artu2.js><\/script><script src=/src/plastico/artu-b.js><\/script><script src=/src/plastico/artu-c.js><\/script><script src=/src/plastico/artu-d.js><\/script><script src=/src/plastico/artu-e.js><\/script>');
