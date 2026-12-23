/* Artù, la seconda metà (23 dicembre 2026): sette scene in stile miniatura, una per passo del racconto (830, 1136, 1155, 1170-90, 1191, 1200, 1485), più la sagoma nella nebbia del finale.
   Volti e vesti sono di fantasia; le armature e i castelli sono quelli che il medioevo immaginava, non quelli del V secolo. Chiavi: m1-m7, fine. */
(function(){ var A=PL.artu, S=A.S, dado=A.dado, mix=A.mix, rum=A.rum, V=PL.v3, PI=Math.PI, M0=function(){ return new THREE.Matrix4(); }, Q=A.Q, esci2=A.esci2, U=A.U, civ=A.civ, donna=A.donna, bimbo=A.bimbo, suolo=A.suolo, dueF=A.dueF, toga=A.toga, fiamme=A.fiamme;
var ORO={nb:.03,raggio:18,sole:[-.5,.55,.62],csole:[1.3,1.03,.7],ccielo:[.82,.74,.62],isole:1.12,icielo:.9,amb:.2,espo:1.03};
/* un prato di miniatura: collina che sale dal fondo, fiori piccoli rossi, gialli, bianchi e azzurri, fili d'erba */
function prato(G,R,hf,x0,x1,z0,z1){ return A.prato2(G,R,hf,x0,x1,function(x){ return -3.6+1.1*Math.sin(x*.33)+.5*Math.sin(x*.9+1); },z1); }
function castello(G,x,z,y,k,c,t,o){ o=o||{}; G.tipo=1; G.scatola(x,y,z,2.6*k,.9*k,1.3*k,0,c); [[-1.2,-.5],[1.2,-.5],[-1.2,.5],[1.2,.5]].forEach(function(q,i){ var h=(1.6+(i%2)*.4)*k; G.cilindro(x+q[0]*k,y,z+q[1]*k,.34*k,h,c,10,.34*k); G.cilindro(x+q[0]*k,y+h,z+q[1]*k,.44*k,.5*k,t,10,0); }); G.cilindro(x,y,z-.2*k,.5*k,2.1*k,c,10,.5*k); G.cilindro(x,y+2.1*k,z-.2*k,.62*k,.7*k,t,10,0); G.tipo=0;
  var P=new PL.Penna(G,M0(),6); P.arto(V(x,y+2.8*k,z-.2*k),V(x,y+3.15*k,z-.2*k),.012,.012,'#7a5a38',1); var yy=y+3.15*k, zz=z-.2*k; G.quad([x,yy,zz],[x+.3*k,yy-.08*k,zz],[x+.3*k,yy-.23*k,zz],[x,yy-.17*k,zz],o.bandiera||'#c9a24a'); G.quad([x,yy-.17*k,zz],[x+.3*k,yy-.23*k,zz],[x+.3*k,yy-.08*k,zz],[x,yy,zz],o.bandiera||'#c9a24a'); }
function spada(G,x,y,z,k,punta){ var P=new PL.Penna(G,M0(),6); P.arto(V(x,y,z),V(x,y+.7*k,z),.018,.01,'#d9dcdc'); P.arto(V(x-.1*k,y,z),V(x+.1*k,y,z),.016,.016,'#c9a24a',1); P.arto(V(x,y-.12*k,z),V(x,y,z),.018,.018,'#6f4a2a',1); P.ell(V(x,y-.14*k,z),[.03,.03,.03],'#c9a24a'); }
/* ---------- m1. circa 830: il capo di guerra e i suoi cavalieri ---------- */
function m1(v){ var G=new S(), R=dado(44), hf=function(x,z){ return .18*Math.sin(x*.4)*Math.cos(z*.3); }; prato(G,R,hf,-16,16,-8,10);
  var kit={veste:'#6d5a42',corazza:'#aeb6bd',elmo:'#98a0a6',cresta:false,calzoni:'#6d5a42',pelle:'#d6a078',capelli:'#4a3323',barba:1,maniche:true,alto:1.9,fine:16};
  var R1=function(x,z,fx,fz,passo,o,cav){ return A.CAV(G,hf,x,z,fx,fz,passo,Object.assign({},kit,o||{},{cavallo:cav})); };
  R1(-.4,.3,-1,.55,1,{manto:'#7a1f2a',clamide:1,veste:'#2f5a96',scudo:{col:'#7a4a2a',bordo:'#d9c79a',tondo:1},lancia:[.04,1,0],asta:[1.7,1],alto:2.05},{col:'#efe6d6',sella:'#7a1f2a',k:1.12});
  R1(2.6,-1.4,-1,.5,1,{veste:'#8a3a2a',scudo:{col:'#3a5a7a',bordo:'#d9c79a',tondo:1},lancia:[.04,1,0],asta:[1.7,1],bandiera:'#7a1f2a'},{col:'#6a4a32',sella:'#a8322a'});
  R1(4.6,.7,-1,.4,2,{veste:'#6f7a4e',scudo:{col:'#a8322a',bordo:'#d9c79a',tondo:1},lancia:[.04,1,0],asta:[1.7,1]},{col:'#4a3a2a',sella:'#2f5a96'});
  R1(-3.4,-1.6,-1,.45,2,{veste:'#8a5a3a',scudo:{col:'#d9b452',bordo:'#7a4a2a',tondo:1},lancia:[.04,1,0],asta:[1.7,1]},{col:'#8a6a42',sella:'#7a1f2a'});
  R1(1.0,-3.0,-1,.5,1,{veste:'#486a8f',scudo:{col:'#e9e0cf',bordo:'#7a4a2a',tondo:1},lancia:[.04,1,0],asta:[1.7,1]},{col:'#cfc4ac',sella:'#3a5a7a'});
  return esci2(G,{cx:.9,cz:-.9,w:v?7.2:11.4,el:20,y:1.0},Object.assign({},ORO,{raggio:22})); }
/* ---------- m2. circa 1136: Merlino, Uther e la spada, a Tintagel ---------- */
function m2(v){ var G=new S(), R=dado(45), hf=function(x,z){ return .12*Math.sin(x*.5)*Math.cos(z*.4)+Math.max(0,x-3.5)*.0; }; prato(G,R,hf,-16,16,-8,10);
  /* il promontorio con il castello, il mare dietro a destra */
  G.tipo=1; G.scatola(4.2,-.4,-3.4,6.5,3.4,3.2,.15,'#8f8a7c'); G.scatola(5.2,-.4,-4.4,4.5,4.6,2.6,-.1,'#a29c8c'); G.tipo=0; castello(G,5.4,-4.2,4.2,1.25,'#c9c1ac','#4f5f78',{bandiera:'#7a1f2a'});
  PL.mare(G,{x0:9,x1:20,z0:-10,z1:2,p:.5,a:'#2f6f8a',b:'#6fb0bd',k:.3});
  /* Merlino: veste azzurra, mantello, lunga barba, cappello a cono; Uther: corona, manto rosso; fra loro la spada su un ceppo di pietra */
  var mer=U(G,0,-1.9,.6,-20,'parla',2,{veste:'#3b4a8a',lunga:true,manto:'#2f3a6a',clamide:1,pelle:'#d6a078',capelli:'#e0ddd2',barba:2,barbacol:'#e0ddd2',alto:1.86,fine:20,ritocca:{Bd:[96,22,34]}}); var Pc=new PL.Penna(G,mer.M,12); var c=mer.capo; Pc.arto(c.clone().add(V(-.02,.05,0)),c.clone().add(V(-.1,.62,.02)),.2,.012,'#2f3a6a',1);
  U(G,0,1.9,.3,172,'fermo',3,{veste:'#8a3a2a',manto:'#7a1f2a',clamide:1,corona:'#e0b64e',pelle:'#d6a078',capelli:'#6b4a2a',barba:1,alto:1.9,fine:20,collare:'#e0b64e',ritocca:{Bd:[70,16,50]}});
  G.tipo=1; G.scatola(0,0,.6,.7,.55,.7,0,'#8f8a7c'); G.tipo=0; spada(G,0,.55,.6,1.3);
  /* la gente di corte, piccola e dietro */
  donna(G,0,2.9,-.8,200,'fermo',1,{alto:1.7,manto:'#e9e0cf'}); civ(G,0,-3.4,-1.0,-10,'fermo',4,{alto:1.78,veste:'#7c8f5a',lunga:true});
  return esci2(G,{cx:v?.6:.9,cz:-.2,w:v?7:10.4,el:20,y:1.4},Object.assign({},ORO,{raggio:20})); }
/* ---------- m3. 1155: la Tavola Rotonda, i cavalieri seduti intorno ---------- */
function m3(v){ var G=new S(), R=dado(46), hf=function(x,z){ return .05*Math.sin(x*.7)*Math.cos(z*.6); };
  /* pavimento a lastre di sala, il tavolo tondo, le piatti e le coppe */
  G.tipo=1; for(var x=-9;x<9;x+=1.5) for(var z=-6;z<7;z+=1.5) G.quad([x,0,z],[x,0,z+1.5],[x+1.5,0,z+1.5],[x+1.5,0,z],mix('#c9b99a','#b3a380',rum(x,z,1)+R()*.2)); G.tipo=0;
  var TY=.9, tr=2.3; G.tipo=6; G.cilindro(0,TY-.12,0,tr,.12,'#7d5935',28,tr); G.cilindro(0,0,0,.38,TY-.12,'#6f4f30',10,.5); G.tipo=0;
  var Pt=new PL.Penna(G,M0(),10); for(var i=0;i<9;i++){ var a=i*2*PI/9+.2; Pt.disco(V(1.5*Math.cos(a),TY+.01,1.5*Math.sin(a)),V(0,1,0),.2,.2,'#d9dcdc',.02); Pt.ell(V(1.1*Math.cos(a+.2),TY+.08,1.1*Math.sin(a+.2)),[.07,.1,.07],'#e0b64e'); }
  Pt.ell(V(0,TY+.18,0),[.14,.2,.14],'#e0b64e'); Pt.ell(V(.5,TY+.06,.2),[.2,.05,.14],'#efe0b4'); Pt.ell(V(-.6,TY+.06,-.3),[.2,.05,.14],'#c8402f');
  /* nove sedili e nove cavalieri seduti, di fronte al centro; il re in corona, in capo, sul lato lontano */
  var cs=['#2f5a96','#a8322a','#d9b452','#3f6a4a','#7a4a9a','#c8702f','#2f6f6f','#8a3a2a'], ks=[[-2.3,.9],[-1.5,1.9],[0,2.5],[1.5,1.9],[2.3,.9],[2.3,-.7],[1.3,-1.8],[-1.3,-1.8],[-2.3,-.7]];
  ks.forEach(function(q,k){ var a=q[0], b=q[1], r=Math.hypot(a*1.0,b*1.0)+.9, ang=Math.atan2(b,a), sx=a+Math.cos(ang)*.95, sz=b+Math.sin(ang)*.95, gr=-(ang+PI)*180/PI;
    G.tipo=6; G.cilindro(sx,0,sz,.3,.46,'#8a6a42',8,.3); G.tipo=0;
    U(G,0,sx,sz,gr,'siede',k,{veste:cs[k%8],corazza:k%2?'#aeb6bd':null,maniche:true,calzoni:'#6d5a42',pelle:A.PELLI[k%4],capelli:A.CAPE[k%5],barba:k%3===0?1:0,alto:1.85,fine:15,corona:k===0?'#e0b64e':null,manto:k===0?'#7a1f2a':null,mantoCorto:1,ritocca:{Bd:[48,20,56],Bs:[34,18,62],H:.64}}); });
  return esci2(G,{cx:0,cz:.3,w:v?7.2:9.6,el:34,y:.9},Object.assign({},ORO,{raggio:16,sole:[-.45,.7,.5]})); }
/* ---------- m4. 1170-90: Lancillotto e Ginevra, Camelot, il Graal ---------- */
function m4(v){ var G=new S(), R=dado(47), hf=function(x,z){ return .14*Math.sin(x*.4)*Math.cos(z*.3); }; prato(G,R,hf,-16,16,-8,10);
  castello(G,-1.2,-4.4,hf(0,-4.4),1.7,'#eadfc4','#3a5a9a'); castello(G,3.9,-5.4,hf(0,-5),1.1,'#e4d8bc','#3a5a9a',{bandiera:'#7a1f2a'});
  /* il Graal: coppa d'oro su una colonnina, con raggi di luce e una luce calda */
  G.tipo=1; G.cilindro(4.2,0,1.1,.28,.8,'#cbc6b8',10,.2); G.tipo=0; var Pg=new PL.Penna(G,M0(),14), gy=.82+.06; Pg.ell(V(4.2,gy+.14,1.1),[.16,.1,.16],'#e0b64e'); Pg.arto(V(4.2,gy+.1,1.1),V(4.2,gy-.04,1.1),.03,.03,'#e0b64e',1); Pg.ell(V(4.2,gy-.08,1.1),[.1,.02,.1],'#e0b64e'); Pg.ell(V(4.2,gy+.2,1.1),[.12,.015,.12],'#ffe9a8');
  for(var i=0;i<7;i++){ var a=-1.2+i*.4; Pg.arto(V(4.2,gy+.2,1.1),V(4.2+Math.sin(a)*1.0,gy+.2+Math.cos(a)*1.0,1.1),.012,.004,'#ffe9a8',1); }
  /* Lancillotto in ginocchio con la mano al petto, Ginevra in veste lunga e corona che gli tende la mano */
  U(G,0,-.9,.9,-8,'inginocchio',2,{veste:'#2f5a96',manto:'#a8322a',clamide:1,corazza:'#aeb6bd',maniche:true,calzoni:'#8a7a60',pelle:'#d6a078',capelli:'#4a3323',barba:0,alto:1.88,fine:20,ritocca:{Bd:[44,14,70],Bs:[30,10,70]}});
  donna(G,0,1.0,.4,175,'parla',1,{veste:'#a8322a',manto:'#e4d8bc',corona:'#e0b64e',lunga:true,donna:1,pelle:'#e0b48c',capelli:'#c9a24a',alto:1.74,fine:20,ritocca:{Bd:[76,22,38]}});
  civ(G,0,-3.6,.3,-5,'fermo',3,{veste:'#3f6a4a',corazza:'#aeb6bd',maniche:true,lancia:[.04,1,0],asta:[1.7,1],scudo:{col:'#d9b452',bordo:'#7a4a2a',tondo:0},alto:1.86,barba:1});
  return esci2(G,{cx:.7,cz:-.6,w:v?7.4:10.6,el:19,y:1.5},Object.assign({},ORO,{raggio:20,fuochi:[{x:4.2,y:1.3,z:1.1,f:2.6,d:7,col:'#ffd27a'}]})); }
/* ---------- m5. 1191: Glastonbury, i monaci scavano e tirano su la croce di piombo ---------- */
function m5(v){ var G=new S(), R=dado(48), hf=function(x,z){ return .12*Math.sin(x*.4)*Math.cos(z*.3); }; prato(G,R,hf,-16,16,-8,10);
  /* le rovine dell'abbazia dopo l'incendio del 1184: pilastri e archi spezzati dietro */
  G.tipo=1; G.pannello([-10,-5.1],[10,-5.1],0,5.2,[{u:3.4,w:3.0,b:0,h:3.5,arco:1},{u:10,w:3.0,b:0,h:3.5,arco:1},{u:16.6,w:3.0,b:0,h:3.5,arco:1}],.8,[0,-1],'#b8b0a0',[4.6,5.0,4.2,3.9,4.4,4.9,5.2,4.7,4.0,3.8,4.3,4.8,5.0,4.4,3.9,4.2]); G.tipo=0;
  /* la fossa, con il coperchio di pietra spostato, la terra rovesciata */
  G.tipo=3; G.scatola(.2,-.9,.3,3.0,1.0,1.8,0,'#5a4a34'); G.tipo=0; G.tipo=3; G.scatola(-2.2,0,.2,1.6,.35,1.3,.3,'#7a6648'); G.scatola(2.8,0,.9,1.4,.3,1.1,-.2,'#7a6648'); G.tipo=0;
  G.tipo=1; G.scatola(1.8,.05,-1.1,2.3,.28,1.0,.2,'#aaa598'); G.tipo=0;
  var hab=function(x,z,gr,posa,k,o){ return U(G,0,x,z,gr,posa,Object.assign({veste:'#3a3330',lunga:true,manto:'#2a2522',clamide:1,pelle:A.PELLI[k%4],capelli:'#8f877b',calvo:1,alto:1.8,fine:16},o||{})); };
  var m1_=hab(-1.3,1.4,-25,'carponi',0,{veste:'#3a3330'}); var m2_=hab(.3,1.5,-60,'colpisce',1,{lancia:[.04,1,0],asta:[1.4,.6]}); hab(1.9,1.2,-120,'colpisce',2,{ritocca:{L:20}});
  /* una croce di piombo grigia, sollevata da due mani */
  var cx=.2, cz=.3, P2=new PL.Penna(G,M0(),8); P2.arto(V(cx,.55,cz+.2),V(cx,1.55,cz+.2),.045,.045,'#8a8f98',1); P2.arto(V(cx-.3,1.32,cz+.2),V(cx+.3,1.32,cz+.2),.045,.045,'#8a8f98',1); P2.ell(V(cx,.55,cz+.2),[.05,.05,.05],'#8a8f98');
  hab(-.7,.1,-5,'porta',3,{ritocca:{Bd:[110,12,70],Bs:[104,12,70]}});
  /* l'abate con il pastorale e la mitra */
  var ab=hab(3.4,-.4,175,'parla',2,{veste:'#e9e0cf',manto:'#6a2f3a',clamide:1,calvo:0,capelli:'#cfcfc4',alto:1.88,ritocca:{Bd:[60,20,40]}}); var Pa=new PL.Penna(G,M0(),8); Pa.arto(V(3.0,0,-.7),V(3.0,2.0,-.7),.04,.04,'#7a5a38',1); Pa.arto(V(3.0,2.0,-.7),V(2.82,2.25,-.7),.04,.04,'#c9a24a',1);
  return esci2(G,{cx:.7,cz:-.7,w:v?7.6:10.4,el:23,y:1.4},Object.assign({},ORO,{raggio:20})); }
/* ---------- m6. circa 1200: la spada nell'incudine, in un cimitero (Robert de Boron) ---------- */
function m6(v){ var G=new S(), R=dado(49), hf=function(x,z){ return .1*Math.sin(x*.5)*Math.cos(z*.4); }; prato(G,R,hf,-16,16,-8,10);
  /* la chiesa del cimitero sul fondo, le lapidi */
  G.tipo=1; G.scatola(-3.6,0,-4.6,4.6,3.0,3.2,0,'#cbc3ae'); G.tipo=0; G.tipo=4; G.tetto(-3.6,3.0,-4.6,4.6,3.2,1.4,0,'#8a5a42','#cbc3ae',.3); G.tipo=0; G.tipo=1; G.scatola(-1.3,0,-4.6,1.3,5.0,1.3,0,'#cbc3ae'); G.tipo=0; G.tipo=4; G.tetto(-1.3,5.0,-4.6,1.3,1.3,1.4,0,'#3a5a9a','#cbc3ae',.1); G.tipo=0;
  [[3.6,-2.8],[4.8,-2.2],[5.7,-3.2],[-5.8,-.4]].forEach(function(q){ G.tipo=1; G.scatola(q[0],0,q[1],.5,.75,.18,0,'#aaa598'); G.tipo=0; });
  /* il masso quadro con l'incudine e la spada */
  G.tipo=1; G.scatola(1.9,0,-.6,1.5,1.1,1.3,.1,'#8f8a7c'); G.tipo=0; G.scatola(1.9,1.1,-.6,.9,.3,.5,.1,'#4f535a'); G.scatola(1.9,1.4,-.6,.5,.22,.3,.1,'#4f535a'); spada(G,1.9,1.62,-.6,1.4);
  /* il giovane, di faccia, che stringe l'elsa; Merlino e i baroni che guardano; la folla piccola */
  U(G,0,.7,.4,-20,'sale',1,{veste:'#b8563e',calzoni:'#8a7a60',pelle:'#e0b48c',capelli:'#a47a42',alto:1.7,fine:20,ritocca:{Bd:[96,12,26],Bs:[88,14,34],H:.92}});
  var mer=U(G,0,3.5,.6,180,'parla',2,{veste:'#3b4a8a',lunga:true,manto:'#2f3a6a',clamide:1,pelle:'#d6a078',capelli:'#e0ddd2',barba:2,barbacol:'#e0ddd2',alto:1.86,fine:18,ritocca:{Bd:[110,20,26]}}); var Pc=new PL.Penna(G,mer.M,12), c=mer.capo; Pc.arto(c.clone().add(V(-.02,.05,0)),c.clone().add(V(-.1,.62,.02)),.2,.012,'#2f3a6a',1);
  var cs=['#2f5a96','#a8322a','#d9b452','#3f6a4a','#7a4a9a']; [[-1.6,.5,-10],[-2.9,1.1,5],[-4.2,.2,15],[4.9,1.4,190],[6.0,.6,170]].forEach(function(q,k){ civ(G,0,q[0],q[1],q[2],'fermo',k,{veste:cs[k%5],corazza:k%2?'#aeb6bd':null,maniche:true,calzoni:'#6d5a42',alto:1.84,barba:k%3?1:0,lunga:false,ritocca:k%2?{Bd:[24,12,60]}:{}}); });
  return esci2(G,{cx:.8,cz:-.5,w:v?7.2:10.6,el:20,y:1.5},Object.assign({},ORO,{raggio:20})); }
/* ---------- m7. 1485: Caxton stampa Malory; il re completo, due spade ---------- */
function m7(v){ var G=new S(), R=dado(50), hf=function(x,z){ return .05*Math.sin(x*.7)*Math.cos(z*.6); };
  G.tipo=6; for(var x=-9;x<9;x+=1.0) G.scatola(x+.5,-.05,0,1.03,.08,14,0,mix('#8a6a42','#9a7a52',rum(x,1,1))); G.tipo=0;
  /* il muro di fondo con un arazzo azzurro e due spade incrociate */
  G.tipo=1; G.scatola(0,0,-4.4,20,6.2,.8,0,'#d9ccae'); G.tipo=0; G.tipo=0; G.scatola(-2.2,1.2,-3.95,3.0,3.6,.05,0,'#2f5a96'); G.scatola(-2.2,1.2,-3.92,2.6,.16,.05,0,'#e0b64e'); G.scatola(-2.2,4.5,-3.92,2.6,.16,.05,0,'#e0b64e');
  var Ps=new PL.Penna(G,M0(),8); Ps.arto(V(-3.1,2.0,-3.85),V(-1.3,4.1,-3.85),.04,.03,'#d9dcdc',1); Ps.arto(V(-1.3,2.0,-3.85),V(-3.1,4.1,-3.85),.04,.03,'#d9dcdc',1); Ps.arto(V(-3.0,2.0,-3.82),V(-1.4,4.0,-3.82),.01,.01,'#c9a24a'); Ps.ell(V(-2.2,3.05,-3.8),[.18,.18,.05],'#c9a24a');
  /* l'armatura a piastre su un sostegno: elmo, corazza, bracciali, con la corona sopra */
  G.tipo=6; G.cilindro(-5.3,0,-2.4,.09,1.4,'#5a4430',6,.09); G.tipo=0; var Pk=new PL.Penna(G,M0(),12); Pk.ell(V(-5.3,1.95,-2.4),[.5,.78,.38],'#cfd6da'); Pk.ell(V(-5.3,2.9,-2.4),[.26,.3,.26],'#dfe3e6'); Pk.arto(V(-5.3,3.15,-2.4),V(-5.3,3.45,-2.4),.12,.04,'#7a1f2a',1); Pk.ell(V(-5.75,2.35,-2.4),[.16,.46,.16],'#cfd6da'); Pk.ell(V(-4.85,2.35,-2.4),[.16,.46,.16],'#cfd6da'); Pk.ell(V(-5.3,3.2,-2.4),[.24,.09,.24],'#e0b64e');
  /* il torchio a vite: due montanti, la traversa, la vite e la barra; il tipografo che tira */
  G.tipo=6; G.scatola(2.0,0,-.5,2.2,1.0,1.6,0,'#7d5935'); G.scatola(1.1,1.0,-.5,.22,2.3,.4,0,'#6f4f30'); G.scatola(2.9,1.0,-.5,.22,2.3,.4,0,'#6f4f30'); G.scatola(2.0,3.0,-.5,2.2,.32,.5,0,'#6f4f30'); G.tipo=0;
  var Pv=new PL.Penna(G,M0(),10); Pv.arto(V(2.0,3.0,-.5),V(2.0,1.6,-.5),.1,.1,'#5a4430',1); Pv.arto(V(1.1,2.2,-.5),V(3.0,2.5,-.5),.05,.05,'#5a4430',1); G.tipo=0; G.scatola(2.0,1.0,-.5,1.5,.1,1.1,0,'#d6d1c3'); G.scatola(2.0,1.1,-.5,1.3,.02,.9,0,'#efe6cf');
  U(G,0,.5,.3,5,'spinge',1,{veste:'#8a3a2a',calzoni:'#4a3f35',capelli:'#6b4a2a',barba:1,alto:1.82,fine:20,pelle:'#d6a078',ritocca:{Bd:[96,14,20],Bs:[86,12,20]}});
  /* l'aiutante che appende i fogli, il libro finito aperto sul tavolo con la copertina d'oro, in primo piano; il re in tavola... */
  tavolo2(G,-.3,3.0,2.4,1.1,.88); G.tipo=0; G.scatola(-.3,.9,3.0,1.5,.12,1.0,0,'#7a1f2a'); G.scatola(-.3,1.02,3.0,1.35,.06,.9,0,'#efe6cf'); G.scatola(-.3,1.02,3.0,.04,.07,.92,0,'#7a1f2a');
  for(var i=0;i<7;i++){ G.scatola(-.9,1.08,2.7+i*.1,.5,.003,.02,0,'#4a3a2a'); G.scatola(.3,1.08,2.7+i*.1,.5,.003,.02,0,'#4a3a2a'); }
  U(G,0,3.6,1.9,185,'porta',3,{veste:'#3f6a4a',calzoni:'#4a3f35',capelli:'#a47a42',alto:1.7,fine:16,pelle:'#e0b48c',ritocca:{Bd:[110,10,60],Bs:[110,10,60]}});
  return esci2(G,{cx:-.4,cz:.3,w:v?7.6:11,el:22,y:1.7},Object.assign({},ORO,{raggio:20,sole:[-.45,.55,.7]})); }
function tavolo2(G,x,z,w,d,h){ G.tipo=6; G.scatola(x,h-.08,z,w,.08,d,0,'#8a6a42'); [[-1,-1],[1,-1],[-1,1],[1,1]].forEach(function(q){ G.scatola(x+q[0]*(w/2-.1),0,z+q[1]*(d/2-.1),.1,h-.08,.1,0,'#6f5030'); }); G.tipo=0; }
/* ---------- fine: la sagoma nella nebbia, grande, sull'altura ---------- */
function fine(v){ var G=new S(), R=dado(31), hf=function(x,z){ return 3.2*Math.exp(-(x*x+(z+1)*(z+1))/(2*6*6))+.1*Math.sin(x*.6)*Math.sin(z*.5); }, i;
  suolo(G,hf,-26,26,-26,24,.9,function(x,z,y,m){ return mix(mix('#8d9a8d','#738476',m),'#a2a9a2',Math.max(0,(y-1.5)/3)*.4); });
  A.ciuffi(G,hf,R,420,-14,14,-12,12,'#8d9a8d','#738476');
  for(i=0;i<7;i++) A.sassi(G,hf,R,1,-5,5,-4,4,.3,'#9c9d99');
  G.tipo=0; G.quad([-22,-1,-11],[22,-1,-11],[22,12,-11],[-22,12,-11],'#dde5e9'); G.quad([-22,12,-11],[22,12,-11],[22,-1,-11],[-22,-1,-11],'#dde5e9');
  var y=hf(0,-1.2);
  PL.uomo(G,{x:0,z:-1.2,y:y,ry:-PI/2+.15,posa:'fermo',veste:'#bfc6cc',calzoni:'#bfc6cc',pelle:'#c6ccd1',capelli:'#b4bbc2',fine:14,alto:1.95,lunga:true,manto:'#aab3bb',scarpe:'#aab3bb'});
  return esci2(G,{cx:v?0:-1.4,cz:-1.4,w:v?7:9.4,el:14,y:y+1.0},{raggio:20,sole:[-.3,.5,.6],csole:[.9,.98,1.1],ccielo:[.72,.82,.98],isole:.7,icielo:1.05,velo:0}); }
dueF('m1',m1); dueF('m2',m2); dueF('m3',m3); dueF('m4',m4); dueF('m5',m5); dueF('m6',m6); dueF('m7',m7); dueF('fine',fine);
})();
