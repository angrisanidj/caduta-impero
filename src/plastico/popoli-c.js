/* Scene grandi di «I barbari» e «Dove finirono i Romani», seconda stesura (23 dicembre 2026, sera). Prendono il posto di quelle di popoli-b.js con lo stesso nome.
   patto: un re barbaro e un funzionario romano davanti al testo di un trattato; terra: una famiglia che si stabilisce su un campo assegnato; partiti, morti, nati: le tre vie per cui una città si svuota;
   molo: i senatori s'imbarcano; citta_*: le capitali sulle carte. Forme, vesti, stanze e gesti sono uno SCHEMA (ipotesi), detto in pagina. */
(function(){ var S=PL.Solidi, dado=PL.dado, V=PL.v3, PI=Math.PI, P0=PL.popoli, K=PL.casa, uo=P0.uomo, Q=P0.Q, M0=function(){ return new THREE.Matrix4(); };
var TOG={toga:'#f0e9d9',praetexta:'#7a2246',clavi:true,capelli:'#8a8178',barba:0}, SER={veste:'#a07a50',calzoni:'#6a5a44',capelli:'#33261b'}, GOT={veste:'#7B3FBF',calzoni:'#5a4630',stivali:true,barba:1,lunghi:true,capelli:'#6a4527'};
function esci(G,vista,o,L,A){ var g=new THREE.Group(), h=new THREE.Group(); g.add(G.maglia()); g.rotation.y=vista.gira||0; h.add(g); vista.D=vista.D||30; return {gruppo:h,vista:vista,opzioni:Object.assign({nb:.03,raggio:24,sole:[-.55,.62,.6],csole:[1.26,1.05,.82],ccielo:[.6,.7,.9],isole:1.2,icielo:1,amb:.24,espo:1.06},o||{}),L:L||1500,A:A||1000}; }
function due(nome,f){ Q[nome]=function(){ return f(false); }; Q[nome+'_v']=function(){ var r=f(true); r.L=900; r.A=1200; return r; }; }
function lastre(G,x0,x1,z0,z1,p,a,b,y,seme){ var R=dado(seme||5); G.tipo=0; for(var x=x0;x<x1-.01;x+=p) for(var z=z0;z<z1-.01;z+=p) G.quad([x+.015,y||0,z+.015],[x+.015,y||0,z+p-.015],[x+p-.015,y||0,z+p-.015],[x+p-.015,y||0,z+.015],G.tono((Math.round(x/p)+Math.round(z/p))%2?a:b,.07)); G.quad([x0,(y||0)-.01,z0],[x0,(y||0)-.01,z1],[x1,(y||0)-.01,z1],[x1,(y||0)-.01,z0],'#8f8168'); }
/* tenda a pieghe, appesa a un'asta: da x0 a x1 alla quota y, alta h, davanti a z */
function tenda(G,x0,x1,y,h,z,col){ var n=Math.max(8,Math.round((x1-x0)/.09)), i, g=function(i){ return z+Math.sin(i*1.25)*.07; }; G.tipo=0; for(i=0;i<n;i++){ var a=x0+(x1-x0)*i/n, b=x0+(x1-x0)*(i+1)/n; G.quad([a,y-h,g(i)],[b,y-h,g(i+1)],[b,y,z],[a,y,z],G.tono(col,.06)); } }
function lampada(G,x,y,z){ var P=new PL.Penna(G,M0(),10); P.arto(V(x,y+1.6,z),V(x,y,z),.012,.012,'#6b5230',true); P.disco(V(x,y,z),V(0,1,0),.34,.34,'#c79a3c',.05); for(var i=0;i<6;i++){ var a=i*PI/3; P.ell(V(x+Math.cos(a)*.3,y+.08,z+Math.sin(a)*.3),[.045,.03,.045],'#c79a3c').ell(V(x+Math.cos(a)*.3,y+.17,z+Math.sin(a)*.3),[.022,.06,.022],'#ffd98a'); } }
function cassa(G,x,y,z,ry,k,col){ k=k||1; G.tipo=6; G.scatola(x,y,z,.95*k,.5*k,.55*k,ry,col||'#7a5a38'); G.scatola(x,y+.5*k,z,1*k,.09*k,.6*k,ry,'#6b4a2c'); G.tipo=0; [-.3,.3].forEach(function(q){ G.scatola(x+Math.cos(ry)*q*k,y,z-Math.sin(ry)*q*k,.06*k,.61*k,.62*k,ry,'#a98a3a'); }); }
function fagotto(G,x,y,z,r,col){ var P=new PL.Penna(G,M0(),12); P.ell(V(x,y+r*.72,z),[r,r*.74,r*.9],col).ell(V(x,y+r*1.45,z),[r*.24,r*.2,r*.24],col); }

/* ====== I PATTI: il re, i suoi e il funzionario con la toga davanti al testo ====== */
function patto(vert){ var G=new S(), P=new PL.Penna(G,M0(),14), i;
  lastre(G,-13,13,-4,15,1.3,'#d9c9ab','#c3a98a',0,3); G.scatola(0,.004,1.1,6.6,.012,3.4,0,'#8f3340'); G.scatola(0,.012,1.1,6.1,.012,2.9,0,'#a8485a');
  /* la parete: zoccolo rosso, riquadri d'intonaco, tre finestre ad arco piene di luce, semicolonne */
  G.tipo=0; G.scatola(0,0,-4.75,30,9,.1,0,'#ffffff'); G.pannello([13,-4],[-13,-4],0,7.4,[{u:5.2,w:1.7,b:2.5,h:3.2,arco:true},{u:13,w:1.7,b:2.5,h:3.2,arco:true},{u:20.8,w:1.7,b:2.5,h:3.2,arco:true}],.6,[0,-1],'#ead9b8');
  G.scatola(0,0,-3.96,26,1.25,.1,0,'#9c4a3a'); G.scatola(0,1.25,-3.93,26,.12,.16,0,'#e9dcc0'); G.scatola(0,6.6,-3.9,26,.3,.3,0,'#e9dcc0');
  [-9.75,-5.85,-1.95,1.95,5.85,9.75].forEach(function(x){ K.colonna(G,x,-3.55,6.6,.27,'#f1ebdc'); });
  [[-9.4,-6.2],[-1.65,1.65],[6.2,9.4]].forEach(function(q,k){ if(k===1) return; [-1,1].forEach(function(s){ var c=(q[0]+q[1])/2+s*1.25; tenda(G,c-.42,c+.42,5.9,4.4,-3.72,'#a8485a'); }); G.tipo=6; G.scatola((q[0]+q[1])/2,5.9,-3.72,3.5,.07,.07,0,'#6b4a2c'); G.tipo=0; });
  if(!vert){ lampada(G,-4,4.3,-1.6); lampada(G,4,4.3,-1.6); }
  /* il tavolino col trattato, i rotoli e il calamaio */
  G.tipo=6; G.scatola(0,.8,.55,1.9,.09,.95,0,'#7a5233'); [[-.82,.2],[.82,.2],[-.82,.9],[.82,.9]].forEach(function(q){ G.scatola(q[0],0,q[1],.1,.8,.1,0,'#5f3f27'); }); G.tipo=0; G.scatola(0,.892,.6,1.05,.012,.6,.05,'#f0e4c4'); for(i=0;i<6;i++) G.scatola(-.02,.906,.4+i*.075,.8-(i%3)*.12,.004,.018,.05,'#6e5a3c');
  P.arto(V(-.56,.92,.36),V(-.5,.92,.9),.035,.035,'#e4d4ac'); P.arto(V(.52,.92,.32),V(.58,.92,.86),.035,.035,'#e4d4ac'); G.cilindro(.8,.89,.4,.05,.09,'#5b4630',10); P.arto(V(.8,.93,.4),V(.9,1.17,.34),.007,.004,'#e9dcc0');
  /* a sinistra il re col mantello fermato dalla fibula, i suoi guerrieri, la moglie col figlio */
  uo(G,-1.55,.7,0,'parla',{veste:'#8b5a2e',orlo:'#d9b04a',calzoni:'#4f4a3a',stivali:true,manto:'#7B3FBF',clamide:true,barba:2,lunghi:true,capelli:'#9a6a34',barbacol:'#9a6a34',diadema:'#d9b04a',cintura:'#5a3b24',alto:1.9,fine:20,ritocca:{Bd:[58,10,30],Bs:[6,12,30],L:3}});
  uo(G,-3.1,-.5,.12,'lancia',Object.assign({},GOT,{lancia:[.02,1,0],asta:[1.5,.8],scudo:{col:'#7B3FBF',bordo:'#e6d2a0',tondo:true,k:1},corazza:'#8d9396',alto:1.86,fine:16}));
  uo(G,-4.1,.9,.05,'lancia',Object.assign({},GOT,{veste:'#6f5a8a',capelli:'#b98a4a',barba:2,lancia:[.05,1,0],asta:[1.5,.8],scudo:{col:'#7B3FBF',bordo:'#e6d2a0',tondo:true,k:1},alto:1.82,fine:16}));
  uo(G,-2.75,2.3,.25,'fermo',{veste:'#d9cdaa',donna:true,lunga:true,velo:'#7a5a9a',veloLungo:.9,orlo:'#b04a3a',alto:1.68,fine:17}); uo(G,-2.1,2.75,.3,'fermo',{veste:'#c9a870',bimbo:true,alto:1.08,fine:14,capelli:'#b98a4a'});
  /* a destra il funzionario in toga, il segretario con la tavoletta, due soldati romani */
  uo(G,1.55,.7,PI,'parla',Object.assign({},TOG,{alto:1.8,fine:20,ritocca:{Bd:[54,12,36],Bs:[14,10,60],L:2}}));
  uo(G,2.75,1.7,PI-.2,'fermo',{veste:'#d8cba6',lunga:true,clavi:true,capelli:'#4a3323',tavola:true,alto:1.72,fine:17,ritocca:{Bs:[40,8,60],Bd:[34,10,74]}});
  uo(G,3.2,-.6,PI-.1,'lancia',{veste:'#b8452f',calzoni:'#6a5a44',stivali:true,corazza:'#8d9598',elmo:'#a9b0b2',lancia:[.02,1,0],asta:[1.5,.8],scudo:{col:'#b8352b',bordo:'#d9b04a',k:1},alto:1.78,fine:16});
  uo(G,4.35,.7,PI,'lancia',{veste:'#c2553a',calzoni:'#6a5a44',stivali:true,corazza:'#8d9598',elmo:'#a9b0b2',lancia:[.04,1,0],asta:[1.5,.8],scudo:{col:'#b8352b',bordo:'#d9b04a',k:1},alto:1.76,fine:16});
  return esci(G,vert?{cx:0,cz:.4,w:5.6,el:14,y:1.55,gira:.16}:{cx:0,cz:.4,w:8.6,el:13,y:1.6,gira:.16},{raggio:13,nb:.015,sole:[-.5,.62,.62]}); }
due('regno',patto);

/* ====== LA TERRA: una famiglia si stabilisce su un campo, il proprietario romano guarda ====== */
function terra(vert){ var G=new S(), P1=new PL.Penna(G,M0(),6), R=dado(12), i, k, x; P0.suolo(G,-40,40,-50,22,{erba:2400,rilievo:.3,seme:6,a:'#8b9448',b:'#6f8039',p:1.1});
  /* il campo arato: solchi veri, più scuri */
  for(i=0;i<9;i++){ var z=-1.4-i*.68, a=-8.5+i*.16, b=9.5+i*.14; for(x=a;x<b;x+=.55){ var h=.3+R()*.07, h2=.3+R()*.07, zz=z+(R()-.5)*.05; G.tipo=0; G.quad([x,.05,z+.36],[x+.56,.05,z+.36],[x+.56,.14,zz+.2],[x,.14,zz+.2],G.tono('#5a3c26',.12)); G.quad([x,.14,zz+.2],[x+.56,.14,zz+.2],[x+.56,h2,zz],[x,h,zz],G.tono('#a27448',.14)); G.quad([x,h,zz],[x+.56,h2,zz],[x+.56,.05,z-.32],[x,.05,z-.32],G.tono('#6e4a2e',.12)); if(R()<.5) P1.ell(V(x+R()*.5,.16+R()*.14,zz+.1+R()*.12),[.05+R()*.05,.04,.05+R()*.04],G.tono('#8a603c',.2)); } } G.tipo=0;
  for(i=0;i<9;i++) K.albero(G,-15+i*3.6+R()*2,-12-R()*5,2.6+R()*1.4,'#7a9350',360); for(i=0;i<8;i++) K.cespuglio(G,-13+R()*26,2.2+R()*1.4*(i%2?1:-.6)+(i%2?3:0),.45+R()*.25);
  /* la casa romana sul fondo e quella nuova, di legno e paglia, a sinistra */
  K.isolato(G,5.6,-10.5,6.4,3.4,3.1,'#efdfbd','#b8613a',R); K.isolato(G,10.4,-10,3.4,3.6,2.5,'#e6d2aa','#b8613a',R);
  G.tipo=6; G.scatola(-4.6,0,-10.4,4,1.5,2.6,.12,'#9a7248'); G.tetto(-4.6,1.5,-10.4,4,2.6,1.5,.12,'#d9bd78','#9a7248',.45); G.tipo=0; G.scatola(-4.4,0,-9.07,.7,1.25,.08,.12,'#3b2a1c');
  /* l'aratro tirato da due buoi, l'uomo che lo guida */
  PL.cavallo(G,{x:1.7,z:-1.75,y:.2,ry:0,bue:true,andatura:'passo',fase:.2,col:'#d9cbb0',fine:15,k:.8}); PL.cavallo(G,{x:1.7,z:-.75,y:.2,ry:0,bue:true,andatura:'passo',fase:.65,col:'#a9835a',fine:15,k:.8});
  var P=new PL.Penna(G,M0(),10); P.arto(V(2.35,1.42,-2.2),V(2.35,1.42,-.3),.06,.06,'#6b4a2c',true); P.arto(V(2.3,1.36,-1.25),V(-.7,.62,-1.25),.045,.055,'#6b4a2c',true); P.arto(V(-.7,.62,-1.25),V(-1.05,.12,-1.25),.06,.05,'#6b4a2c',true); P.arto(V(-1.05,.14,-1.25),V(-.55,.05,-1.25),.07,.02,'#5a5f62',true); P.arto(V(-.95,.3,-1.25),V(-1.75,1.12,-1.25),.04,.035,'#6b4a2c',true);
  uo(G,-2.2,-1.2,0,'spinge',{veste:'#d9a92a',calzoni:'#5a4630',stivali:true,barba:1,lunghi:true,capelli:'#8a5a2a',alto:1.8,fine:18,y:.16,ritocca:{L:14,Bd:[40,8,34],Bs:[46,8,30],Gd:[-22,6,16],Gs:[26,6,24]}});
  /* davanti: la donna semina, il bambino la segue, lo scudo e la lancia appoggiati a una pietra di confine */
  uo(G,-3.6,1.5,0,'passo1',{veste:'#d9cdaa',donna:true,lunga:true,velo:'#c98a2a',veloLungo:.8,orlo:'#b04a3a',alto:1.66,fine:18,ritocca:{Bd:[62,30,16]}}); uo(G,-4.7,1.9,0,'passo2',{veste:'#c9a870',bimbo:true,alto:1.06,fine:15,capelli:'#b98a4a'});
  for(i=0;i<26;i++) P.ell(V(-2.9+R()*1.5,.2+R()*.8,1.2+R()*.8),[.02,.02,.02],'#e8cf86');
  G.tipo=1; G.scatola(4.7,0,1.7,.55,1.05,.42,.2,'#d8cdb6'); G.tipo=0; P.disco(V(4.55,.52,2.02),V(-.12,.22,1),.5,.5,'#f2c42e',.1).disco(V(4.55,.53,2.05),V(-.12,.22,1),.42,.42,'#e4b622',.12).ell(V(4.54,.55,2.12),[.11,.11,.08],'#8d9396'); P.arto(V(5.35,0,2.0),V(4.85,2.25,1.6),.022,.018,'#7a5a38',true).arto(V(4.85,2.25,1.6),V(4.79,2.53,1.55),.035,.004,'#b9c0c2',true);
  /* a destra il proprietario in toga e il suo servo con la tavoletta */
  uo(G,6.5,.9,PI+.25,'parla',Object.assign({},TOG,{alto:1.78,fine:18,ritocca:{Bd:[52,16,30]}})); uo(G,7.5,.3,PI+.1,'fermo',Object.assign({},SER,{tavola:true,alto:1.68,fine:15,ritocca:{Bs:[40,8,60],Bd:[34,10,74]}}));
  return esci(G,vert?{cx:1.35,cz:-.6,w:13,el:14,y:2.9,gira:.2}:{cx:1.1,cz:-.6,w:16,el:13,y:2.1,gira:.2},{raggio:22,nb:.025,sole:[-.62,.5,.6],csole:[1.34,1.05,.74],isole:1.05,icielo:.8}); }
due('terra',terra);

/* ====== LE TRE VIE: la stessa strada di Roma, tre momenti ====== */
function via(seme,vuota){ var G=new S(), R=dado(seme), i; K.strada(G,-1.2,8.2,-40,40); K.citta(G,seme,-46,46,-62,-24,[],{h:[7,11],k:.3}); [-23.6,-12.4,0,12.4,23.6].forEach(function(x,q){ K.mettiIn(G,function(H){ K.palazzo(H,[11.3,14.4,11.3,14.4,11.3][q],['#e6b98c','#f0dcb4','#dba27c','#ecd2a4','#e0b48a'][q]); },x,-6.4,1); }); G.scatola(0,-.02,-1.7,80,.24,1.1,0,'#cfc3aa');
  if(vuota) for(i=0;i<46;i++) K.cespuglio(G,-16+R()*32,-1.4+(R()<.5?R()*.5:R()*9),.12+R()*.16,'#8a9a54'); return G; }
function partiti(vert){ var G=via(21), L=new S(); P0.carro(L,{col:'#8f2f2c',tela:'#efe3c4',fine:12}); P0.posiziona(G,L,-3.6,0,1.2,0,.92);
  uo(G,1.9,3.5,0,'passo1',Object.assign({},TOG,{alto:1.8,fine:20})); uo(G,.55,3.9,0,'passo2',{veste:'#e2d3b0',donna:true,lunga:true,velo:'#a8485a',veloLungo:.95,orlo:'#7a2246',alto:1.66,fine:20}); uo(G,-.35,4.3,0,'passo1',{veste:'#f0e9d9',bimbo:true,alto:1.1,fine:16,capelli:'#6a4a2a',clavi:true});
  uo(G,-1.9,3.7,0,'porta',Object.assign({},SER,{alto:1.7,fine:16,ritocca:{Bd:[62,10,52],Bs:[62,10,52]}})); cassa(G,-1.48,.98,3.7,PI/2,.8);
  uo(G,-3.6,4.3,0,'passo2',Object.assign({},SER,{veste:'#8f8a5c',alto:1.68,fine:15,ritocca:{Bd:[150,16,20],L:6}})); fagotto(G,-3.55,1.62,4.25,.34,'#c9b07c'); uo(G,-5.4,3.8,0,'passo1',{veste:'#c98a5a',donna:true,lunga:true,velo:'#d9d2c2',alto:1.6,fine:15});
  uo(G,3.9,2.4,0,'passo2',Object.assign({},TOG,{capelli:'#d6d0c4',alto:1.74,fine:18,praetexta:null})); uo(G,5.2,3.4,0,'passo1',Object.assign({},SER,{lancia:[.1,1,0],asta:[.8,.9],alto:1.72,fine:15}));
  uo(G,-7,-.9,.6,'fermo',{veste:'#b8553d',donna:true,lunga:true,alto:1.6,fine:13}); uo(G,6.9,-1,PI-.4,'parla',{veste:'#7c8f8a',capelli:'#33261b',alto:1.66,fine:13});
  return esci(G,vert?{cx:.6,cz:2.6,w:6.6,el:12,y:1.9,gira:.2}:{cx:-.2,cz:2.6,w:11.4,el:12,y:1.9,gira:.2},{raggio:18}); }
due('partiti',partiti);
function morti(vert){ var G=via(33), P=new PL.Penna(G,M0(),14), k; G.tipo=6; G.scatola(0,1.42,3.4,2.2,.09,.78,0,'#7a5a38'); [-.36,.36].forEach(function(q){ G.scatola(0,1.36,3.4+q,3.7,.08,.08,0,'#5f3f27'); }); G.tipo=0; G.scatola(0,1.51,3.4,2,.07,.66,0,'#f0e6cf');
  P.ell(V(-.2,1.7,3.4),[.84,.17,.25],'#efe6d2').ell(V(.78,1.76,3.4),[.15,.13,.13],'#efe6d2').ell(V(.62,1.62,3.4),[.3,.09,.24],'#e2d5ba'); [-.7,-.3,.1,.45].forEach(function(q){ P.disco(V(q,1.72,3.4),V(1,0,0),.262,.182,'#d8c9a8',.04); });
  [[-1.5,3.04],[-1.5,3.76],[1.5,3.04],[1.5,3.76]].forEach(function(q,i){ uo(G,q[0],q[1],0,i%2?'passo1':'passo2',{veste:['#7d776c','#8d8474','#6f6a63','#857b6a'][i],calzoni:'#4a4036',capelli:'#33261b',alto:1.7,fine:17,ritocca:{L:3,Bd:[i%2?24:158,8,i%2?14:16],Bs:[i%2?158:24,8,i%2?16:14]}}); });
  uo(G,-3.2,3.3,0,'passo1',{veste:'#4d4854',donna:true,lunga:true,velo:'#37323e',veloLungo:1,alto:1.64,fine:18,ritocca:{C:24,Bd:[96,4,112],Bs:[92,4,112]}}); uo(G,-4.2,4.1,.05,'passo2',{veste:'#5d5660',donna:true,lunga:true,velo:'#46404c',veloLungo:.95,alto:1.6,fine:17,ritocca:{C:20}}); uo(G,-4.75,3.5,0,'passo1',{veste:'#7a7068',bimbo:true,alto:1.08,fine:14,capelli:'#4a3323',ritocca:{C:18}});
  uo(G,-6.1,3.9,0,'passo2',{veste:'#8a8272',manto:'#5a5248',clamide:true,capelli:'#cfc8ba',barba:2,barbacol:'#cfc8ba',alto:1.66,fine:15,ritocca:{C:16}}); uo(G,3.6,3.4,0,'passo1',{veste:'#4a4550',lunga:true,capelli:'#5a4a3a',barba:1,alto:1.7,fine:17,ritocca:{C:14}});
  uo(G,6.2,-.95,PI+.7,'fermo',{veste:'#8f8674',donna:true,lunga:true,velo:'#b0a690',alto:1.58,fine:13,ritocca:{C:18}});
  return esci(G,vert?{cx:0,cz:2.8,w:6.6,el:12,y:1.8,gira:.2}:{cx:-.5,cz:2.8,w:11,el:12,y:1.8,gira:.2},{raggio:18,sole:[-.62,.46,.6],csole:[1.08,.94,.8],ccielo:[.6,.7,.92],isole:1.05}); }
due('morti',morti);
/* la culla vuota in una stanza: la luce della finestra ci cade sopra */
function nati(vert){ var G=new S(), P=new PL.Penna(G,M0(),14), i, s;
  G.tipo=6; for(i=-14;i<14;i++) G.quad([i*.55,0,-3],[i*.55,0,8],[i*.55+.53,0,8],[i*.55+.53,0,-3],G.tono('#a98058',.1)); G.quad([-8,-.02,-3],[-8,-.02,8],[8,-.02,8],[8,-.02,-3],'#4b3626'); G.tipo=0;
   G.pannello([8,-3],[-8,-3],0,14,[{u:9.4,w:1.15,b:1.35,h:1.7,arco:true},{u:3.6,w:1.3,b:0,h:2.4}],.45,[0,-1],'#ead9b6'); G.scatola(0,0,-2.97,16,.9,.08,0,'#b0604a'); G.scatola(4.4,-.01,-2.95,1.3,.95,.12,0,'#4b3626'); G.scatola(4.4,0,-3.3,1.3,2.4,.1,0,'#5b4532'); G.scatola(0,.9,-2.95,16,.06,.12,0,'#e9dcc0'); G.scatola(4.4,.86,-2.94,1.3,.14,.14,0,'#5b4532'); G.scatola(-1.4,1.27,-2.9,1.45,.08,.3,0,'#e9dcc0');
  G.pannello([-5.2,-3],[-5.2,8],0,14,[{u:4.8,w:1.05,b:2.7,h:2.8,arco:true},{u:6.5,w:1.05,b:2.7,h:2.8,arco:true}],.3,[-1,0],'#e2cda6'); G.scatola(-5.18,0,2.5,.08,.9,11,0,'#a85843');
  /* le imposte aperte, la mensola coi vasi, il letto col panno, lo sgabello, il cavallino di legno per terra */
  G.tipo=6; G.scatola(-2.32,1.35,-2.82,.55,1.45,.05,.35,'#7f8f6a'); G.scatola(-.48,1.35,-2.82,.55,1.45,.05,-.35,'#7f8f6a'); G.scatola(1.75,2.2,-2.78,1.9,.07,.34,0,'#7a5a38'); G.tipo=0; [[1.15,'#b9733f',.17],[1.6,'#c98a5a',.13],[2.1,'#a8643e',.19]].forEach(function(q){ P.ell(V(q[0],2.27+q[2],-2.78),[q[2]*.8,q[2],q[2]*.8],q[1]); G.cilindro(q[0],2.27+q[2]*1.8,-2.78,q[2]*.35,.1,q[1],10,q[2]*.5); });
  K.letto(G,-3.7,-1.4,PI/2,'#a8485a'); K.letto(G,-3.7,-1.4,PI/2,'#a8485a');
  G.tipo=6; [[1.9,-.7]].forEach(function(q){ G.scatola(q[0],.44,q[1],.52,.07,.42,.3,'#8a6440'); [[-.18,-.13],[.18,-.13],[-.18,.13],[.18,.13]].forEach(function(w){ G.scatola(q[0]+w[0],0,q[1]+w[1],.06,.44,.06,.3,'#6b4a2c'); }); }); G.tipo=0; fagotto(G,1.9,.5,-.7,.16,'#e9dcc0'); 
  /* la culla a dondolo, vuota: cuscino e coperta ripiegata */
  var cx=0, cz=.75, W=1.35, D=.68; G.tipo=6; [-1,1].forEach(function(q){ for(i=0;i<10;i++){ var a0=-.55+i*.11, a1=a0+.11, r=1.05, y0=.95-Math.cos(a0)*r+.12, y1=.95-Math.cos(a1)*r+.12; P.arto(V(cx+q*W*.4,Math.max(.03,y0),cz+Math.sin(a0)*r),V(cx+q*W*.4,Math.max(.03,y1),cz+Math.sin(a1)*r),.035,.035,'#6b4a2c',true); } });
  G.scatola(cx,.24,cz,W,.07,D*.8,0,'#8a6440'); [-1,1].forEach(function(q){ G.quad([cx-W/2,.28,cz+q*D*.4],[cx+W/2,.28,cz+q*D*.4],[cx+W/2,.66,cz+q*D*.56],[cx-W/2,.66,cz+q*D*.56],'#9a7248'); G.quad([cx-W/2,.66,cz+q*D*.52],[cx+W/2,.66,cz+q*D*.52],[cx+W/2,.28,cz+q*D*.36],[cx-W/2,.28,cz+q*D*.36],'#9a7248'); P.arto(V(cx-W/2,.67,cz+q*D*.54),V(cx+W/2,.67,cz+q*D*.54),.03,.03,'#7a5233',true); });
  G.scatola(cx+W/2,.24,cz,.06,.62,D*1.02,0,'#8a6440'); G.scatola(cx-W/2,.24,cz,.06,.92,D*1.02,0,'#8a6440'); P.arto(V(cx-W/2,1.18,cz-.34),V(cx-W/2,1.18,cz+.34),.04,.04,'#7a5233',true); G.tipo=0;
  P.ell(V(cx+.08,.42,cz),[.55,.1,.26],'#f3ead6').ell(V(cx-.42,.52,cz),[.17,.075,.21],'#fbf5e6'); G.scatola(cx+.4,.5,cz,.34,.07,.5,0,'#5f86a3'); G.scatola(cx+.4,.57,cz,.32,.06,.47,0,'#7ba0ba'); G.scatola(cx+.4,.63,cz,.05,.012,.48,0,'#f3ead6');
  /* il cavallino di legno sulle ruote */
  var hx=1.35, hz=1.9; G.tipo=6; G.scatola(hx,.1,hz,.46,.035,.16,.5,'#7a5233'); G.tipo=0; [[-.15,-.1],[.15,-.1],[-.15,.1],[.15,.1]].forEach(function(q){ var c=Math.cos(.5), w=Math.sin(.5), x=hx+q[0]*c+q[1]*w, z=hz-q[0]*w+q[1]*c; P.disco(V(x,.07,z),V(w,0,c),.07,.07,'#5a3b24',.03); P.arto(V(hx+q[0]*c*.8+q[1]*.5*w,.13,hz-q[0]*w*.8+q[1]*.5*c),V(hx+q[0]*c*.75,.3,hz-q[0]*w*.75),.018,.022,'#a8643e',true); }); P.arto(V(hx-.15,.34,hz+.08),V(hx+.14,.34,hz-.08),.062,.06,'#a8643e'); P.arto(V(hx+.13,.37,hz-.07),V(hx+.23,.53,hz-.12),.042,.032,'#a8643e'); P.arto(V(hx+.22,.54,hz-.12),V(hx+.32,.49,hz-.17),.034,.022,'#a8643e');
  return esci(G,vert?{cx:-.1,cz:.2,w:4.7,el:21,y:.85,D:16}:{cx:.1,cz:.2,w:6,el:21,y:1.15,D:16},{raggio:9,nb:.012,sole:[-.75,.5,.3],csole:[1.6,1.3,.86],ccielo:[.72,.72,.78],isole:2.2,icielo:1.25,amb:.55,espo:1.24}); }
due('nati',nati);

/* ====== IL MOLO: i senatori s'imbarcano ====== */
function molo(vert){ var G=new S(), R=dado(8), i, P=new PL.Penna(G,M0(),12), U=function(x,z,ry,po,o){ return uo(G,x,z,ry,po,Object.assign({y:1},o)); };
  PL.mare(G,{x0:-80,x1:80,z0:-110,z1:-2.1,p:.5,k:.35,a:'#2d6b72',b:'#6aa9ac',rada:true}); for(i=0;i<G.p.length;i+=3) if(G.p[i+2]<-2.05&&G.p[i+1]<.9) G.p[i+1]-=1.3;
  PL.oneraria(G,{x:-1.5,y:-.2,z:-6.2,ry:0,k:1.12,fine:14,hd:true,vela:'#f0e6cc',scafo:'#9a5a34'});
  lastre(G,-30,30,-1.8,20,1.5,'#cbbd9f','#bfb092',1,4); G.tipo=1; G.scatola(0,-1.6,-1.95,70,2.6,.4,0,'#a99b80'); G.tipo=0; [-9,3.2,9.6].forEach(function(x){ G.cilindro(x,1,-1.35,.2,.5,'#6a5f50',12,.24); });
  /* la passerella */
  G.tipo=6; for(i=0;i<12;i++){ var f=(i+.5)/12; G.scatola(4.3+f*.5,1.05+f*1.55,-1.3-f*3.1,1.5,.09,.28,-.15,'#a87b4c'); } G.tipo=0;
  U(2.7,1.1,.25,'passo1',Object.assign({},TOG,{alto:1.82,fine:20})); U(1.35,1.7,.1,'passo2',{veste:'#e2d3b0',donna:true,lunga:true,velo:'#a8485a',veloLungo:.95,orlo:'#7a2246',alto:1.66,fine:20}); U(.5,2.2,.1,'passo1',{veste:'#f0e9d9',bimbo:true,alto:1.12,fine:16,capelli:'#6a4a2a',clavi:true});
  U(-1.2,1.3,0,'passo2',Object.assign({},TOG,{capelli:'#5a4632',alto:1.78,fine:18,praetexta:null})); U(-2.1,2.1,0,'passo1',Object.assign({},TOG,{capelli:'#d6d0c4',alto:1.72,fine:18}));
  U(-4,1.6,0,'porta',Object.assign({},SER,{alto:1.7,fine:16,ritocca:{Bd:[62,10,52],Bs:[62,10,52]}})); cassa(G,-3.58,1.98,1.6,PI/2,.8); U(-5.6,2.3,0,'passo2',Object.assign({},SER,{veste:'#8f8a5c',alto:1.68,fine:15,ritocca:{Bd:[150,16,20],L:6}})); fagotto(G,-5.55,2.62,2.25,.34,'#c9b07c');
  uo(G,4.62,-2.5,PI/2-.15,'passo1',Object.assign({},TOG,{y:1.72,alto:1.78,fine:16})); U(6,1.3,PI-.3,'parla',{veste:'#6f8f8a',calzoni:'#5a4630',capelli:'#33261b',barba:1,alto:1.72,fine:16});
  cassa(G,7.4,1,2.4,.3,1); cassa(G,8.3,1,1.5,-.2,1); cassa(G,7.8,1.6,2,.1,.85); cassa(G,-7.6,1,3.1,.4,1); fagotto(G,6.7,1,3.4,.36,'#d8c79a'); fagotto(G,7.2,1,3.8,.3,'#c98a6a'); for(i=0;i<6;i++) K.anfora(G,-8.8+i*.42,1.9+(i%2)*.4,1);
  return esci(G,vert?{cx:1.4,cz:.4,w:7.6,el:14,y:2.5,gira:.16}:{cx:.5,cz:.4,w:12,el:14,y:2.6,gira:.16},{raggio:20,nb:.03,sole:[-.62,.5,.6],csole:[1.32,1.04,.78]}); }
due('molo',molo);

/* ====== le città delle carte: cerchia tonda, case, la basilica, la torre col vessillo del popolo ====== */
function citta(col,seme){ return function(){ var G=new S(), R=dado(seme), P=new PL.Penna(G,M0(),10), i, a, n=26, rx=10.5, rz=8, mu='#dccba6';
  G.tipo=3; for(i=0;i<40;i++){ a=i*PI/20; var b=a+PI/20; G.tri([0,.02,0],[Math.cos(b)*(rx+1.6),0,Math.sin(b)*(rz+1.4)],[Math.cos(a)*(rx+1.6),0,Math.sin(a)*(rz+1.4)],'#b7ab74'); } G.tipo=0;
  for(var gx=-3;gx<=3;gx++) for(var gz=-3;gz<=3;gz++){ var x=gx*2.75+(R()-.5)*.5, z=gz*2.25+(R()-.5)*.4; if((x*x)/((rx-2)*(rx-2))+(z*z)/((rz-1.7)*(rz-1.7))>1||(Math.abs(gx)<=1&&Math.abs(gz)<=0)||(gx===-2&&gz===-1)) continue; var w=1.9+R()*.4,d=1.5+R()*.3,h=1.5+R()*1.3,c=['#f0dfba','#e6cfa2','#dfb98e'][Math.floor(R()*3)]; G.tipo=0; G.scatola(x,0,z,w,h,d,0,c); G.scatola(x-.4,h*.4,z+d/2+.02,.35,.6,.04,0,'#6b4a36'); G.scatola(x+.4,h*.4,z+d/2+.02,.35,.6,.04,0,'#6b4a36'); G.tetto(x,h,z,w,d,.7,0,R()<.5?'#c0633c':'#ad5532',c,.2); }
  G.scatola(0,0,0,5.6,3.4,2.6,0,'#f3e7ca'); G.tetto(0,3.4,0,5.6,2.6,1.3,0,'#b8572f','#f3e7ca',.3); [-2,-.7,.7,2].forEach(function(q){ G.scatola(q,1.6,1.32,.5,1,.05,0,'#6b4a36'); });
  G.scatola(-5.4,0,-2.2,1.7,6.8,1.7,0,'#f0e2c0'); G.scatola(-5.4,6.8,-2.2,2.1,.35,2.1,0,'#d8c59c'); P.arto(V(-5.4,7,-2.2),V(-5.4,11.4,-2.2),.09,.07,'#6b4a2c',true); for(i=0;i<7;i++){ var u=i*.5, v=u+.5; G.quad([-5.3+u,9.3+Math.sin(u*2)*.12,-2.2+Math.sin(u*2.4)*.2],[-5.3+v,9.3+Math.sin(v*2)*.12,-2.2+Math.sin(v*2.4)*.2],[-5.3+v,11.3+Math.sin(v*2)*.12,-2.2+Math.sin(v*2.4)*.2],[-5.3+u,11.3+Math.sin(u*2)*.12,-2.2+Math.sin(u*2.4)*.2],col); }
  for(i=0;i<n;i++){ a=(i+.5)/n*2*PI; var x0=Math.cos(a)*rx, z0=Math.sin(a)*rz, tx=-Math.sin(a)*rx, tz=Math.cos(a)*rz, L=Math.hypot(tx,tz)*2*PI/n+.12, ry=-Math.atan2(tz,tx); G.scatola(x0,0,z0,L,1.9,.7,ry,mu); for(var k=-1;k<=1;k++) G.scatola(x0+tx/Math.hypot(tx,tz)*k*L*.33,1.9,z0+tz/Math.hypot(tx,tz)*k*L*.33,.42,.42,.7,ry,mu); }
  for(i=0;i<9;i++){ a=PI/2+(i+.5)*2*PI/9; G.cilindro(Math.cos(a)*rx,0,Math.sin(a)*rz,.95,3,'#e4d3ac',12); G.cilindro(Math.cos(a)*rx,3,Math.sin(a)*rz,1.15,.4,'#cdbb92',12); } G.scatola(0,0,rz+.1,1.9,2.9,1.3,0,'#eadab6'); G.scatola(0,0,rz+.78,1,1.8,.05,0,'#4b3626');
  var g=new THREE.Group(); g.add(G.maglia()); return {gruppo:g,vista:{cx:0,cz:0,w:27,el:33,y:2.7},opzioni:{nb:.03,raggio:18,sole:[-.45,.66,.6],csole:[1.3,1.06,.8],ccielo:[.62,.72,.94],isole:1.2,icielo:1,amb:.26,espo:1.08},L:560,A:440}; }; }
Q.citta_goti=citta('#7B3FBF',3); Q.citta_vandali=citta('#E4B622',4); Q.citta_ostrogoti=citta('#0F8A6C',5); Q.citta_longobardi=citta('#7A4A21',6); Q.citta_franchi=citta('#1F5FBF',7);
})();
