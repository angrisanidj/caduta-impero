/* I cinque narratori dei sacchi, per «I sacchi di Roma a confronto» (24 dicembre 2026): mezze figure con il codice e il calamo, sfondo trasparente (il tondo lo disegna js/infografiche.js).
   Vesti, eta' e volti sono di fantasia: le figure servono a distinguere chi racconta. Metri. */
(function(){ var S=PL.Solidi, V=PL.v3, PI=Math.PI, M0=function(){ return new THREE.Matrix4(); };
function ritratto(o,c){ return function(){ var G=new S(), P=new PL.Penna(G,M0(),14), r, a, b, m, ang=.32, T; G.tipo=0;
  r=PL.uomo(G,Object.assign({x:0,y:0,z:0,ry:-PI/2+.3,posa:'fermo',fine:40,alto:1.8,ritocca:{Bd:[34,6,72],Bs:[30,8,66],C:9}},o)); a=r.mani[0].clone().applyMatrix4(r.M); b=r.mani[1].clone().applyMatrix4(r.M); m=a.clone().add(b).multiplyScalar(.5); m.y+=.03; m.z+=.05;
  /* il codice aperto, inclinato verso chi scrive */
  T=M0().makeTranslation(m.x,m.y,m.z).multiply(M0().makeRotationY(.3)).multiply(M0().makeRotationX(.62)); function q(x,y,z,sx,sy,sz,col){ G.geo(new THREE.BoxGeometry(sx,sy,sz),T.clone().multiply(M0().makeTranslation(x,y,z)),col); }
  q(0,-.012,0,.42,.018,.29,c||'#7c2a22'); q(-.1,.006,0,.19,.024,.265,'#f6ecd2'); q(.1,.006,0,.19,.024,.265,'#f1e4c4'); for(var i=0;i<7;i++){ q(-.1,.0195,-.1+i*.032,.14,.002,.007,'#8a7354'); if(i<4) q(.1,.0195,-.1+i*.032,.14,.002,.007,'#8a7354'); }
  P.arto(V(a.x-.01,a.y+.01,a.z+.02),V(a.x+.07,a.y+.2,a.z-.02),.009,.004,'#efe6cc'); G.tipo=0;
  var g=new THREE.Group(); g.add(G.maglia()); return {gruppo:g,vista:{cx:0,cz:0,w:.92,el:6,y:1.42},opzioni:{nb:.006,raggio:2.4,sole:[-.55,.6,.72],csole:[1.25,1.06,.84],ccielo:[.62,.7,.9],isole:1.12,icielo:1,amb:.24,espo:1.08,ombraterra:0},L:480,A:480}; }; }
PL.opere.autori={quadri:{
  girolamo:ritratto({veste:'#8a6a48',manto:'#6b4a34',clamide:true,lunga:true,nudegambe:false,maniche:true,capelli:'#dcd8cc',calvo:1,barba:2,barbacol:'#e6e2d6',pelle:'#d2a079'},'#3f5f6a'),
  orosio:ritratto({veste:'#e9dfc8',manto:'#5b5a6e',clamide:true,lunga:true,nudegambe:false,maniche:true,capelli:'#3b2a1c',barba:1,pelle:'#cf9a70'},'#8a6a3a'),
  prospero:ritratto({veste:'#cdb98f',manto:'#7d8a5a',clamide:true,lunga:true,nudegambe:false,maniche:true,capelli:'#8d8072',pelle:'#d6a57e'},'#7c2a22'),
  marcellino:ritratto({veste:'#f2ead8',manto:'#a8402f',clamide:true,tavola:'#6f1f4e',lunga:true,nudegambe:false,maniche:true,capelli:'#5a3b24',pelle:'#d6a57e'},'#5d6b45'),
  procopio:ritratto({veste:'#efe4cc',manto:'#2f6a72',clamide:true,lunga:true,nudegambe:false,maniche:true,capelli:'#2f2119',barba:1,pelle:'#c9946a'},'#6f1f4e')
}}; })();
