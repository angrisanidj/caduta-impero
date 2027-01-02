/* «Il cielo, il fiume e la malattia», 542: dove compaiono i bubboni (2 gennaio 2027). Una persona sola davanti a un muro intonacato; i gonfiori sono nel modello della persona (umani/scene_bubboni.py, Procopio, Guerre II 22). FONTE: i quattro posti dei gonfiori. SCHEMA: stanza, zoccolo rosso, volto, grandezza e colore dei gonfiori. Metri; x a destra, z verso chi guarda */
(function(){
if(!PL.opere||!PL.opere.cielo) return; var S=PL.Solidi, Q=PL.opere.cielo.quadri, T=THREE;
function stanza(tel){ var G=new S(), x, z, R=PL.dado(5421), g=new T.Group();
  G.tipo=17; G.scatola(0,0,-1.25,14,4.2,.5,0,'#cdb78f'); G.tipo=17; G.scatola(0,0,-.985,14,.92,.03,0,'#8a3a2a'); G.tipo=0; G.scatola(0,.92,-.98,14,.035,.045,0,'#d8c9a6');
  G.tipo=0; for(x=-16;x<16;x++) for(z=-2;z<8;z++) G.scatola(x*.44+(z%2?.22:0),-.06,z*.44+.1,.432,.06,.432,0,G.tono(['#a5633f','#9a5a3a','#b06f49'][Math.floor(R()*3)],.10)); G.tipo=3; G.scatola(0,-.155,1.5,14,.15,5.2,0,'#7a6248');
  if(PL.POSTI) PL.POSTI.push('malato,0,0,0,-114,1,0,0'); g.add(G.maglia());
  return {gruppo:g,vista:tel?{cx:0,cz:0,w:1.92,y:1.075,el:5}:{cx:0,cz:0,w:3.45,y:1.075,el:5},opzioni:{nb:.03,raggio:6,sole:[-.55,.62,.75]},L:tel?900:1500,A:tel?1100:1000}; }
Q.p542b=function(){ return stanza(false); }; Q.p542b_v=function(){ return stanza(true); };
})();
