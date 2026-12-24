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
PL.opere.romani={quadri:{r0:riga('fermo',-1.15),r1:riga('passo1',-1.2),r2:riga('passo2',-1.2),r3:riga('passo1',-.12),r4:riga('passo2',-.12)}}; })();
