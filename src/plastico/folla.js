/* Le tavole dei popoli dei Barbari (armati, colore di parte) e la gente senza armi (civili), come schiere.js: node src/plastico/scatta.mjs folla <uscita> 768x2208 48
   Vestiti e colori sono uno schema; i colori dicono il popolo, non sono quelli veri. Va caricata dopo schiere.js (scatta.mjs carica ogni opera dopo figure.js e schiere.js). */
(function(){ var S=PL.Solidi, EL=42, P=1/40, CF=2.4, CC=3.6;      // metri per punto; lato della casella del fante e del cavaliere in metri
var RIGHE=[['fermo','f'],['passo1','f'],['passo2','f'],['colpisce','f'],['c0','c'],['c1','c'],['c2','c'],['giu','g']];
function tavola(T){ var G=new S(), SE=Math.sin(EL*Math.PI/180), y=0, L=CC*8;
  RIGHE.forEach(function(r){ var c=r[1]==='f'?CF:CC, alt=r[1]==='g'?1.6:r[1]==='c'?3.2:2.3, base=y+alt*(r[1]==='g'?.6:.86); for(var k=0;k<8;k++){ var o=Object.assign({x:c*(k+.5),z:base/SE,ry:-k*Math.PI/4,fine:8},T), c0=T.cavallo||{}; delete o.cavallo;
      if(r[1]==='f'){ o.posa=r[0]==='fermo'?'lancia':r[0]; if(r[0]==='colpisce') o.lancia=[1,-.16,0]; else if(r[0]!=='fermo') o.lancia=[.45,1,0]; o.asta=[1.05,.8]; PL.uomo(G,o); }
      else if(r[1]==='c'){ o.passo=+r[0][1]; o.lancia=o.passo?[1,.05,0]:[.2,1,0]; o.asta=o.passo?[1.3,.8]:[1.1,.8]; o.cavallo=c0; o.x+=-.1; PL.cavaliere(G,o); }
      else { if(k<5){ o.lancia=null; o.posa=k%2?'colpito':'fermo'; o.ry=k*1.3; o.giu=k%2?-1.5:1.5; o.y=.14; o.scudo=null; var vg=k%2?1:-1; o.x-=vg*Math.cos(o.ry)*.85; o.z+=vg*Math.sin(o.ry)*.85; PL.uomo(G,o); } else { var P2=new PL.Penna(G,new THREE.Matrix4().makeTranslation(c*(k+.5),.04,base/SE),10); if(k===5&&T.scudo) P2.disco(PL.v3(0,0,0),PL.v3(.1,1,.1),T.scudo.tondo?.36:.3,T.scudo.tondo?.36:.46,T.scudo.bordo||'#e6d2a0',.045).disco(PL.v3(0,.03,0),PL.v3(.1,1,.1),.29,T.scudo.tondo?.29:.4,T.scudo.col,.045).disco(PL.v3(0,.07,0),PL.v3(.1,1,.1),.1,.1,'#e3c56a',.06); else if(k===6) P2.arto(PL.v3(-.9,0,.2),PL.v3(.7,0,-.1),.02,.02,'#7a5a38').arto(PL.v3(.7,0,-.1),PL.v3(.9,0,-.13),.035,.005,'#c8cbc9'); else if(k===7) PL.cavallo(G,Object.assign({x:c*(k+.5)-.5,z:base/SE+.2,ry:.5,fine:8,y:-.5},c0,{passo:2})); } } }
    y+=alt; });
  var g=new THREE.Group(); g.add(G.maglia()); return {gruppo:g,vista:{cx:L/2,cz:y/2/SE,w:L,el:EL},opzioni:{nb:.02,raggio:26,amb:.32,espo:1.12},L:Math.round(L/P),A:Math.round(y/P)}; }
PL.opere.folla={quadri:{
  svevi:function(){ return tavola({veste:'#b07a00',calzoni:'#5e4a2c',capelli:'#c9a45a',lunghi:1,barba:1,manto:'#7a5400',mantoLungo:.8,scudo:{tondo:1,col:'#b07a00',bordo:'#f4e2b0'},lancia:true,cavallo:{col:'#5b4636',sella:'#7a5400'}}); },
  burgundi:function(){ return tavola({veste:'#d6336c',calzoni:'#5a4350',capelli:'#a9773a',lunghi:1,barba:1,manto:'#9e1f4d',mantoLungo:.8,scudo:{tondo:1,col:'#d6336c',bordo:'#fbe3ec'},lancia:true,cavallo:{col:'#4a3527',sella:'#9e1f4d'}}); },
  alamanni:function(){ return tavola({veste:'#6b7f1f',calzoni:'#52563a',capelli:'#8a6a38',lunghi:1,barba:1,manto:'#4a5a14',mantoLungo:.8,scudo:{tondo:1,col:'#6b7f1f',bordo:'#eef0c9'},lancia:true,cavallo:{col:'#4a3527',sella:'#4a5a14'}}); },
  sassoni:function(){ return tavola({veste:'#0e8fa8',calzoni:'#4a5a60',capelli:'#d0b070',lunghi:1,barba:1,manto:'#0a6478',mantoLungo:.8,scudo:{tondo:1,col:'#0e8fa8',bordo:'#dff3f7'},lancia:true,cavallo:{col:'#4a3527',sella:'#0a6478'}}); },
  longobardi:function(){ return tavola({veste:'#7a4a21',calzoni:'#4a3a2c',capelli:'#caa86a',lunghi:1,barba:1,manto:'#552f10',mantoLungo:.8,scudo:{tondo:1,col:'#7a4a21',bordo:'#ecd9bd'},lancia:true,cavallo:{col:'#3e2d22',sella:'#552f10'}}); },
  unni:function(){ return tavola({veste:'#3a4558',calzoni:'#2c323c',capelli:'#1d1a18',barba:0,manto:'#232a37',mantoLungo:.7,scudo:null,lancia:true,cavallo:{col:'#5b4636',sella:'#232a37'}}); },
  /* la gente senza armi: otto tipi per tre pose (fermo, passo1, passo2), caselle di 96 x 92 punti, 8 direzioni per riga (come le schiere). Tipi: 0 uomo in tunica chiara, 1 uomo in tunica scura, 2 donna col mantello lungo, 3 donna in tunica rossa, 4 bambino, 5 bambina, 6 vecchio, 7 servo */
  civili:function(){ var G=new S(), SE=Math.sin(EL*Math.PI/180), y=0, L=CF*8, TIPI=[
      {veste:'#d9c9a3',calzoni:'#7b5a3c',capelli:'#4a3323'},{veste:'#6a5a46',calzoni:'#4a3a2c',capelli:'#2e2218',barba:1},
      {veste:'#7a4a7a',calzoni:'#7a4a7a',lunga:1,gonna:true,manto:'#5a3a5a',mantoLungo:1.5,lunghi:1,capelli:'#3a2a20',nudegambe:false},{veste:'#a8402e',calzoni:'#a8402e',lunga:1,manto:'#e8dcc0',mantoLungo:1.2,lunghi:1,capelli:'#5a3a22'},
      {veste:'#c9a86a',calzoni:'#8a6a44',capelli:'#6a4a2a',alto:1.1},{veste:'#8fae7a',calzoni:'#8fae7a',lunga:1,lunghi:1,capelli:'#3a2a20',alto:1.05},
      {veste:'#b9b2a0',calzoni:'#8a8070',capelli:'#d8d4cc',barba:1,calvo:1,alto:1.62},{veste:'#8a7a5c',calzoni:'#6a5a40',capelli:'#3a2a20',alto:1.72}];
    TIPI.forEach(function(T,t){ ['fermo','passo1','passo2'].forEach(function(po){ var alt=2.3, base=y+alt*.86; for(var k=0;k<8;k++){ var o=Object.assign({x:CF*(k+.5),z:base/SE,ry:-k*Math.PI/4,fine:8,posa:po},T); PL.uomo(G,o); } y+=alt; }); });
    var g=new THREE.Group(); g.add(G.maglia()); return {gruppo:g,vista:{cx:L/2,cz:y/2/SE,w:L,el:EL},opzioni:{nb:.02,raggio:26,amb:.32,espo:1.12},L:Math.round(L/P),A:Math.round(y/P)}; }
}}; })();
