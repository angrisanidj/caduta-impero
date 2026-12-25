/* La gente di Roma per il finale di «Dove finirono i Romani» (24 dicembre 2026): otto figure in cinque pose, una riga per posa. Le righe si uniscono in img/infografiche/popoli-romani.webp (caselle di 80 x 112).
   Vesti, volti e proporzioni fra i mestieri sono di fantasia: le figure servono solo a contare. */
(function(){ var P0=PL.popoli, S=PL.Solidi, NOM=8, PASSO=2.2;
function G0(){ return new S(); } function gr(s){ var x=new THREE.Group(); x.add(s.maglia()); return x; }
var GENTE=[
  {toga:'#ece4d2',praetexta:'#7a2246',clavi:true,capelli:'#8a8178',alto:1.86},
  {veste:'#d9c9a8',donna:true,lunga:true,velo:'#a8503c',veloLungo:.9,orlo:'#7a3b2c',alto:1.7},
  {veste:'#b0683a',calzoni:'#6a5a44',capelli:'#3a2a1c',barba:1,alto:1.76},
  {veste:'#5f7f86',donna:true,lunga:true,velo:'#e6dcc4',veloLungo:.8,orlo:'#e6dcc4',alto:1.66},
  {veste:'#e9dfc6',clavi:'#8a2f3a',capelli:'#5a3b24',alto:1.8},
  {veste:'#7f8a55',calzoni:'#6a5a44',capelli:'#d0cabd',barba:2,manto:'#6b5a3e',alto:1.7},
  {veste:'#c9a04a',bimbo:true,capelli:'#6a4a2a',alto:1.24},
  {veste:'#8d5f74',lunga:true,donna:true,capelli:'#4a2f1e',lunghi:true,manto:'#d8cbb0',alto:1.68}];
function riga(posa,ry){ return function(){ var G=G0(); GENTE.forEach(function(q,k){ PL.uomo(G,Object.assign({fine:14,x:(k-3.5)*PASSO,z:0,y:0,ry:ry+(posa==='fermo'?[.1,-.25,.2,-.1,.25,-.2,.05,.3][k]:0),posa:posa},q)); });
  return {gruppo:gr(G),vista:{cx:0,cz:0,w:NOM*PASSO,el:16,y:1.02},opzioni:{nb:.012,raggio:12,sole:[-.45,.62,.65],csole:[1.25,1.05,.82],ccielo:[.58,.7,.94],isole:1.12,icielo:.95,amb:.24,espo:1.08,ombraterra:.2},L:NOM*160,A:224}; }; }
var Q={r0:riga('fermo',-1.15),r1:riga('passo1',-1.2),r2:riga('passo2',-1.2),r3:riga('passo1',-.12),r4:riga('passo2',-.12)};
/* 25 dicembre 2026 (l'utente: «carina, anche qui leggermente a scatti»): il passo intero in dodici momenti (PL.popoli.camm), al posto di due pose alternate.
   via_<nn>: le otto figure del finale che se ne vanno verso destra; gen_<nn>: sei viandanti in cinque direzioni (0 destra, 1 destra e avanti, 2 verso chi guarda, 6 di spalle, 7 destra e indietro; le altre tre sono lo specchio),
   uno ogni 2 m, per le strade delle carte. I fogli li fa src/plastico/viandanti.py. Chi parte e che cosa porta sono di fantasia */
var camm=PL.popoli.camm, DIR=[0,1,2,6,7], V=function(x,y,z){ return new THREE.Vector3(x,y,z); };
var VIA=[{q:GENTE[0]},{q:GENTE[1],k:.8},{q:{veste:'#b0683a',calzoni:'#6a5a44',capelli:'#3a2a1c',barba:1,alto:1.76},cosa:'sacco'},{q:GENTE[6],k:.85},{q:{veste:'#8a6a4a',calzoni:'#6a5a44',capelli:'#2f2218',alto:1.72},cosa:'cassa'},{q:GENTE[3],k:.8,cosa:'fagotto'}];
function passo(f,v){ var b=v.cosa==='cassa'?[[52,10,46],[52,10,46]]:v.cosa==='sacco'?[[118,10,104],[2+22*Math.cos(f*6.283),9,20]]:v.cosa==='fagotto'?[[44,-6,72],[44,-6,72]]:null; return camm(f,b,v.k); }
function carico(G,v,x,z,ry,f){ if(!v.cosa) return; var c=Math.cos(ry), s=Math.sin(ry), P=function(a,l){ return [x+a*c+l*s,z-a*s+l*c]; }, y=-.012*Math.cos(f*12.566), q;
  if(v.cosa==='cassa'){ q=P(.4,0); G.tipo=6; G.scatola(q[0],.98+y,q[1],.34,.3,.56,ry,'#7a5a38'); G.scatola(q[0],1.27+y,q[1],.37,.05,.6,ry,'#b8963a'); G.tipo=0; return; }
  var M=new THREE.Matrix4(), N=new PL.Penna(G,M,12);
  if(v.cosa==='sacco'){ q=P(-.12,.2); N.ell(V(q[0],1.62+y,q[1]),[.27,.2,.2],'#c9b184'); q=P(.12,.2); N.ell(V(q[0],1.6+y,q[1]),[.1,.08,.08],'#b59c6e'); }
  else { q=P(.27,0); N.ell(V(q[0],1.08+y,q[1]),[.17,.14,.2],'#b04a3a'); N.ell(V(q[0],1.2+y,q[1]),[.06,.06,.06],'#8f3a2c'); } }
function via(n){ return function(){ var G=G0(), f=n/12; GENTE.forEach(function(q,k){ PL.uomo(G,Object.assign({fine:14,x:(k-3.5)*PASSO,z:0,y:0,ry:-.12,posa:'passo1',ritocca:camm((f+k*.29)%1,null,q.donna||q.bimbo||q.toga?.8:1)},q)); });
  return {gruppo:gr(G),vista:{cx:0,cz:0,w:NOM*PASSO,el:16,y:1.02},opzioni:{nb:.012,raggio:12,sole:[-.45,.62,.65],csole:[1.25,1.05,.82],ccielo:[.58,.7,.94],isole:1.12,icielo:.95,amb:.24,espo:1.08,ombraterra:.2},L:NOM*160,A:224}; }; }
function gen(n){ return function(){ var G=G0(), f=n/12, N=VIA.length*DIR.length; VIA.forEach(function(v,i){ DIR.forEach(function(d,j){ var x=(i*DIR.length+j-(N-1)/2)*2, ry=-d*Math.PI/4, g=(f+i*.21)%1; PL.uomo(G,Object.assign({fine:13,x:x,z:0,y:0,ry:ry,posa:'passo1',ritocca:passo(g,v)},v.q)); carico(G,v,x,0,ry,g); }); });
  return {gruppo:gr(G),vista:{cx:0,cz:0,w:N*2,el:22,y:.95},opzioni:{nb:.012,raggio:34,sole:[-.45,.72,.55],csole:[1.25,1.05,.82],ccielo:[.58,.7,.94],isole:1.12,icielo:.98,amb:.26,espo:1.1},L:N*120,A:132}; }; }
for(var n=0;n<12;n++){ var nn=(n<10?'0':'')+n; Q['via_'+nn]=via(n); Q['gen_'+nn]=gen(n); }
PL.opere.romani={quadri:Q}; })();
