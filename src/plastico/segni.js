/* I segni della pianta di «Il trionfo del Cristianesimo a Roma» (23 dicembre 2026): tempio aperto, tempio chiuso, basilica, chiesa piccola, come piccoli plastici visti a 42 gradi.
   Sono SCHEMI, non ricostruzioni di un edificio: il tempio ha sei colonne in facciata e il tetto a due falde, la basilica tre navate, il portico e la croce sul colmo, la chiesa minore un'aula sola.
   node src/plastico/scatta.mjs segni img/infografiche/segni 200x200 60  (poi i webp si riducono a 200 px con la trasparenza). Metri; fronte verso +z. */
(function(){
var S=PL.Solidi, pi=Math.PI;
var MARMO='#f1e9d6', PODIO='#d8cbb0', CELLA='#e6d9be', ORO='#e9b22a', TEGOLA='#c9821c', GRIGIO='#a3a7b0', GRIGIOC='#c4c7ce', GRIGIOT='#7d818b', VIOLA='#5b3fc4', VIOLAC='#7d63de', MURO='#efe4cf', ARCO='#8d6a3a';
function croce(G,x,y,z,h,col){ G.tipo=0; G.scatola(x,y,z,h*.17,h,h*.17,0,col); G.scatola(x,y+h*.62,z,h*.62,h*.17,h*.17,0,col); }
function colonne(G,x0,x1,z,n,h,r,col,y){ for(var i=0;i<n;i++){ var x=x0+(x1-x0)*i/(n-1); G.tipo=0; G.cilindro(x,y,z,r*1.18,.5,col,10); G.cilindro(x,y+.5,z,r,h-1,col,10); G.cilindro(x,y+h-.5,z,r*1.2,.5,col,10); } }
function tempio(G,chiuso){ var m=chiuso?GRIGIOC:MARMO, p=chiuso?GRIGIO:PODIO, c=chiuso?GRIGIOC:CELLA, te=chiuso?GRIGIOT:TEGOLA, W=15, D=22;
  G.tipo=1; G.scatola(0,0,0,W+3,.7,D+3,0,chiuso?GRIGIO:'#cfc2a6'); G.scatola(0,.7,0,W+1,1.1,D+1,0,p);
  var y=1.8; G.scatola(0,y,-3.5,W-3,8.2,D-9,0,c); colonne(G,-W/2+1.2,W/2-1.2,D/2-1.2,6,8.2,.62,m,y);
  G.tipo=1; G.scatola(0,y+8.2,2,W,1.3,D-6,0,m); G.tipo=4; G.tetto(0,y+9.5,2,D-6,W,3.6,pi/2,te,m,.5); G.tipo=0;
  if(chiuso){ G.tipo=6; G.scatola(0,y,D/2-4.6,3.6,5.6,.5,0,'#5a5d66'); for(var i=-1;i<=1;i++) G.scatola(i*1.1,y+.2,D/2-4.2,.22,5.2,.2,0,'#2e3036'); G.scatola(0,y+2.6,D/2-4.1,4,.34,.26,.0,'#2e3036'); G.scatola(0,y+1.2,D/2-4.1,4,.34,.26,0,'#2e3036'); G.tipo=0; }
  else { G.tipo=1; G.scatola(0,y,D/2+3.2,2.4,1.2,2.4,0,'#d4c7ab'); G.tipo=0; G.cilindro(0,y+1.2,D/2+3.2,.9,.5,'#9a8a6a',10); G.cilindro(0,y+1.7,D/2+3.2,.8,1.6,'#ff8a1c',8,.05); G.cilindro(0,y+1.7,D/2+3.2,.5,2.4,'#ffd84a',8,.02); G.tipo=6; G.scatola(0,y,D/2-4.6,3.6,5.6,.5,0,'#6b4a2a'); G.tipo=0; } }
function basilica(G){ var L=30, y=0;
  G.tipo=1; G.scatola(0,0,0,20,.5,L+6,0,'#cdbfa2'); G.tipo=2; G.scatola(0,.5,0,8,10,L,0,MURO); G.scatola(-6.2,.5,0,4.4,5.4,L,0,MURO); G.scatola(6.2,.5,0,4.4,5.4,L,0,MURO);
  G.tipo=4; G.tetto(0,10.5,0,L,8.6,4,pi/2,VIOLA,MURO,.5); G.tetto(-6.2,5.9,0,L,5,2.2,pi/2,VIOLAC,MURO,.4); G.tetto(6.2,5.9,0,L,5,2.2,pi/2,VIOLAC,MURO,.4);
  G.tipo=2; G.cilindro(0,.5,-L/2,4,8,MURO,16); G.tipo=4; G.cilindro(0,8.5,-L/2,4.3,.2,VIOLA,16,.2); G.cilindro(0,8.5,-L/2,4.3,2.2,VIOLA,16,.2);
  G.tipo=0; colonne(G,-6,6,L/2+2.2,5,4.6,.42,MARMO,.5); G.tipo=1; G.scatola(0,5.1,L/2+2.2,14,.7,3.4,0,MARMO); G.tipo=4; G.tetto(0,5.8,L/2+1.5,14,5,1.6,0,VIOLAC,MURO,.4);
  G.tipo=2; G.scatola(0,.5,L/2+.2,5,4,.4,0,'#6b4a2a'); croce(G,0,14.3,L/2-.4,4.2,ORO); }
function chiesa(G){ G.tipo=1; G.scatola(0,0,0,12,.4,18,0,'#cdbfa2'); G.tipo=2; G.scatola(0,.4,0,7,6.2,13,0,MURO); G.cilindro(0,.4,-6.5,3.5,5,MURO,14); G.tipo=4; G.cilindro(0,5.4,-6.5,3.8,1.8,VIOLA,14,.2); G.tetto(0,6.6,0,13,7.8,3.2,pi/2,VIOLA,MURO,.5); G.tipo=2; G.scatola(0,.4,6.6,2.2,3.3,.4,0,'#6b4a2a'); croce(G,0,9.8,5.6,4.4,ORO); G.tipo=0; }
function quadro(f,w,cz,y,fuochi){ return function(){ var g=new THREE.Group(), G=new S(); f(G); g.add(G.maglia()); return {gruppo:g,vista:{cx:0,cz:cz,w:w,y:y,el:42},opzioni:{ombraterra:.34,nb:.05,raggio:40,amb:.34,espo:1.12,sole:[-.55,.8,.5],fuochi:fuochi||[]},L:200,A:200}; }; }
PL.opere.segni={quadri:{
  tempio:quadro(function(G){ tempio(G,false); },30,1,5,[{x:0,y:3.8,z:15,f:2,d:14}]),
  tempioChiuso:quadro(function(G){ tempio(G,true); },30,1,5),
  basilica:quadro(function(G){ basilica(G); },38,0,5),
  chiesa:quadro(function(G){ chiesa(G); },23,0,4)
}};
/* le cose portate via o distrutte nei sacchi (per l'infografica «I sacchi di Roma a confronto»): schemi, non oggetti veri */
function fiamma(G,x,y,z,h){ G.tipo=0; G.cilindro(x,y,z,h*.34,h,'#ff7a1a',8,.02); G.cilindro(x+h*.12,y,z-h*.05,h*.2,h*1.25,'#ffd23f',8,.01); G.cilindro(x-h*.18,y,z+h*.08,h*.18,h*.8,'#ff5a14',8,.01); }
function casaFuoco(G){ G.tipo=2; G.scatola(0,0,0,13,6,10,0,'#d8c2a0'); G.tipo=4; G.tetto(0,6,0,13,10,3,0,'#8a4a32','#d8c2a0',.4); G.tipo=0; G.scatola(-2.5,2,5.1,2.2,3,.3,0,'#4a3322'); G.scatola(3,2.4,5.1,2,2.4,.3,0,'#2a1c12'); fiamma(G,-1,6.4,1,6); fiamma(G,4,6.2,-2,4.4); fiamma(G,-5,3,5.4,3.4); }
function tettoOro(G){ G.tipo=1; G.scatola(0,0,0,18,1,10,0,'#d8cbb0'); G.tipo=4; G.tetto(0,1,0,16,9,4.6,0,'#f2b92a','#e6d9be',.5); G.tipo=0; for(var i=0;i<6;i++) G.cilindro(-6.5+i*2.6,1,4.6,.45,4,'#f1e9d6',10); }
function bronzi(G){ G.tipo=0; var c=['#b9803a','#c98f45','#a86f2f']; for(var i=0;i<4;i++) for(var j=0;j<3-Math.floor(i/2);j++) G.scatola(-5+j*3.8+(i%2)*1.9,i*1.3,0,3.6,1.2,5,0,c[(i+j)%3]); G.cilindro(0,5.2,0,1.2,1.2,'#cf9a4c',12); G.cilindro(0,6.4,0,1.5,.6,'#d9a85a',12,.2); }
function tesoro(G){ G.tipo=6; G.scatola(0,0,0,9,4,5.4,0,'#7a4f2a'); G.tipo=0; G.scatola(0,3.9,0,9.2,.5,5.6,0,'#8a5a30'); G.scatola(-3,0,0,.8,4.5,5.6,0,'#d9a62a'); G.scatola(3,0,0,.8,4.5,5.6,0,'#d9a62a'); for(var i=0;i<9;i++) G.cilindro(-4+(i%5)*2+Math.floor(i/5),4.4+(i>4?.4:0),-.3+(i%2)*.9,.75,.22+(i%3)*.1,'#ffcf3d',10); G.cilindro(7,0,.5,.8,.2,'#ffcf3d',10); G.cilindro(6.6,.2,-1.2,.8,.2,'#ffd958',10); }
function muraBreccia(G){ G.tipo=1; G.scatola(-6.5,0,0,8,7,3,0,'#c7b595'); G.scatola(6.5,0,0,8,7,3,0,'#c7b595'); G.scatola(0,0,0,5,1.3,3,0,'#c7b595'); G.scatola(-.6,1.3,.2,2.4,1,2.2,.4,'#b8a583'); G.scatola(1.2,1.2,-.4,1.8,.8,1.8,-.3,'#b8a583'); G.scatola(0,0,2.8,1.6,.8,1.4,.6,'#bfae8e'); G.scatola(-1.8,0,3,1.4,.7,1.2,.2,'#b8a583'); }
function croceOro(G){ G.tipo=1; G.scatola(0,0,0,8,1.2,8,0,'#d8cbb0'); G.tipo=0; G.scatola(0,1.2,0,1.6,9,1.6,0,'#f0b92c'); G.scatola(0,6.2,0,6,1.6,1.6,0,'#f0b92c'); }
function pezzo(f,w){ return function(){ var g=new THREE.Group(), G=new S(); f(G); g.add(G.maglia()); return {gruppo:g,vista:{cx:0,cz:0,w:w,y:2,el:42},opzioni:{ombraterra:.3,nb:.05,raggio:30,amb:.34,espo:1.12,sole:[-.55,.8,.5]},L:128,A:128}; }; }
PL.opere.segni.quadri.cFuoco=pezzo(casaFuoco,17); PL.opere.segni.quadri.cTetto=pezzo(tettoOro,21); PL.opere.segni.quadri.cBronzo=pezzo(bronzi,14); PL.opere.segni.quadri.cTesoro=pezzo(tesoro,14); PL.opere.segni.quadri.cMura=pezzo(muraBreccia,20); PL.opere.segni.quadri.cCroce=pezzo(croceOro,12);

/* Terzo giro (23 dicembre 2026): la Curia e i piccoli disegni dei quadri (libri, scudo, altare, grano, corona), SCHEMI nello stesso stile; la Curia e' una sala di mattoni con frontone e porta di bronzo, senza pretese di precisione */
function curiaS(G){ G.tipo=1; G.scatola(0,0,0,17,.6,16,0,'#cfc2a6'); G.tipo=2; G.scatola(0,.6,0,14,10.5,12,0,'#c98f66'); G.tipo=1; G.scatola(0,11.1,0,14.8,.8,12.8,0,'#e6d9be'); G.tipo=4; G.tetto(0,11.9,0,14.8,12.8,3,0,'#9a5a3a','#e6d9be',.4); G.tipo=1; G.scatola(0,.6,6.05,14,2.4,.5,0,'#e6d9be'); G.scatola(0,.6,6.2,4.4,6.4,.5,0,'#8a6a2a'); G.tipo=0; G.scatola(0,.6,6.5,3.6,5.8,.3,0,'#b88a3a'); G.scatola(-4,4.2,6.1,1.4,2.8,.3,0,'#3a2a1c'); G.scatola(4,4.2,6.1,1.4,2.8,.3,0,'#3a2a1c'); }
function libriS(G){ G.tipo=0; var c=['#8a2b2b','#2f5d8a','#c9a23a','#4a7a4a']; for(var i=0;i<4;i++) G.scatola(0,i*.7,0,5.6-i*.3,.62,4.2,i*.25,c[i]); G.scatola(0,2.9,0,.4,.2,5,.2,'#d9c9a0'); G.cilindro(-3.8,0,2.4,.55,3.6,'#e6d9b0',10); G.cilindro(3.9,0,2.6,.55,3.2,'#d9c9a0',10); G.cilindro(0,0,-3.4,.6,3.3,'#e6d9b0',10); }
function scudoS(G){ G.tipo=0; G.cilindro(0,0,0,4.6,.9,'#f0d98a',24); G.cilindro(0,.9,0,4.1,.4,'#a82a22',24); G.cilindro(0,1.3,0,.8,.5,'#e9b22a',14); G.scatola(0,1.3,0,.7,.5,6.4,0,'#e9b22a'); G.scatola(0,1.3,0,.7,.5,6.4,pi/2,'#e9b22a'); G.scatola(0,1.3,0,.7,.5,6.4,pi/4,'#e9b22a'); }
function altareS(G){ G.tipo=1; G.scatola(0,0,0,8,.6,6,0,'#cfc2a6'); G.scatola(0,.6,0,6,1.2,4.4,0,'#e6d9be'); G.scatola(0,1.8,0,5,2.4,3.6,0,'#f1e9d6'); G.scatola(0,4.2,0,5.6,.5,4.2,0,'#e6d9be'); G.tipo=0; G.cilindro(0,4.7,0,.35,2.4,'#e9b22a',10); G.cilindro(0,7.1,0,.7,.3,'#e9b22a',12); }
function granoS(G){ G.tipo=0; var c=['#d9c28a','#c9ae6e','#e0cb98']; [[-2.4,-1],[0,-1.2],[2.4,-1],[-1.2,1.3],[1.2,1.3]].forEach(function(q,i){ G.cilindro(q[0],0,q[1],1.15,1.9,c[i%3],12,.3); G.cilindro(q[0],1.9,q[1],.55,.5,c[(i+1)%3],10,.2); }); G.cilindro(0,1.9,.2,1,.3,'#e9b22a',10); }
function coronaS(G){ G.tipo=0; G.cilindro(0,0,0,3.6,.7,'#8a2b4a',20); G.cilindro(0,.7,0,3.2,.3,'#b04a6a',20); for(var i=0;i<12;i++){ var a=i/12*pi*2; G.cilindro(Math.cos(a)*2.3,1,Math.sin(a)*2.3,.62,1.4+(i%2)*.6,'#e9b22a',8); } G.cilindro(0,1,0,2.5,.5,'#e9b22a',20); G.cilindro(0,1.5,0,2.1,.2,'#a82a22',20); for(i=0;i<4;i++){ var b=i/4*pi*2; G.cilindro(Math.cos(b)*2.3,2.3,Math.sin(b)*2.3,.35,.35,'#7ad0e8',8); } }
PL.opere.segni.quadri.curia=quadro(function(G){ curiaS(G); },24,0,5); PL.opere.segni.quadri.vLibri=pezzo(libriS,12); PL.opere.segni.quadri.vScudo=pezzo(scudoS,13); PL.opere.segni.quadri.vAltare=pezzo(altareS,12); PL.opere.segni.quadri.vGrano=pezzo(granoS,10); PL.opere.segni.quadri.vCorona=pezzo(coronaS,10);
function letteraS(G){ G.tipo=0; G.scatola(0,0,0,6.4,.25,4.4,.15,'#efe3c2'); G.scatola(0,.25,0,5.6,.08,3.6,.15,'#e6d6aa'); [-1,-.2,.6,1.3].forEach(function(z,i){ G.scatola(-.4,.33,z,3.6-i*.4,.06,.18,.15,'#6b4a2a'); }); G.cilindro(1.9,.3,-1.2,.55,.18,'#a82a22',12); }
function genteS(G){ var C=['#d9cfb3','#a8b7c9','#c9a48a','#bfb391','#9aa98a']; [[-2.2,.4],[-.8,-.6],[.7,.5],[2.1,-.3],[0,1.8]].forEach(function(q,i){ PL.uomo(G,{x:q[0],z:q[1],y:0,ry:-.8+i*.3,posa:i%2?'passo1':'passo2',fine:10,alto:3.1,veste:C[i],calzoni:'#7a6a50',lancia:null,scudo:null,capelli:'#3a2a1c'}); }); }
PL.opere.segni.quadri.vLettera=pezzo(letteraS,10); PL.opere.segni.quadri.vGente=pezzo(genteS,9);
})();
