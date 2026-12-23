/* Scene grandi dei popoli (23 dicembre 2026): chi, imbarco, regno, molo, strada. Schemi: forme, pose e colori sono di fantasia, sulle fonti dette nella scheda delle infografiche. */
(function(){ var S=PL.Solidi, dado=PL.dado, V=PL.v3, PI=Math.PI, P0=PL.popoli, G0=P0.G0, gr=P0.gr, uo=P0.uomo, suolo=P0.suolo, Q=P0.Q;
function esci(G,vista,o){ return {gruppo:gr(G),vista:vista,opzioni:Object.assign({nb:.03,raggio:30,sole:[-.55,.7,.5],csole:[1.2,1.05,.86],ccielo:[.55,.66,.84],isole:1.12,icielo:.95,amb:.2,espo:1.05},o||{}),L:1500,A:1000}; }
function ver(f){ return function(){ var r=f(true); r.L=810; r.A=1080; return r; }; }
function colline(G,z,alt,col1,col2,seme){ var R=dado(seme||3), tp=G.tipo, x, i; G.tipo=3; var a=new THREE.Color(col1), b=new THREE.Color(col2); function h(x){ return alt*(.55+.45*Math.sin(x*.045+1)*Math.sin(x*.021+seme)+.2*Math.sin(x*.11)); }
  for(x=-90;x<90;x+=2){ var h0=h(x), h1=h(x+2), c=a.clone().lerp(b,(Math.sin(x*.07)+1)/2); G.quad([x,0,z],[x,h0,z-6],[x+2,h1,z-6],[x+2,0,z],c.toArray()); } G.tipo=tp; }
/* alberi tondi a pezzi */
function albero(G,x,z,r,R){ var P=new PL.Penna(G,new THREE.Matrix4(),9); P.arto(V(x,0,z),V(x+.1,r*1.2,z),r*.1,r*.06,'#6b4e30'); for(var i=0;i<7;i++) P.ell(V(x+(R()-.5)*r*1.3,r*(1.3+R()*.8),z+(R()-.5)*r*1.1),[r*.5,r*.42,r*.5],['#6f8440','#7d9148','#5f7537'][i%3]); }
/* un muro con vani; la faccia che guarda la camera sta a z, lo spessore va verso -z */
function facciata(G,x0,x1,z,alt,col,o){ o=o||{}; var vani=[], n=o.n||Math.max(1,Math.round((x1-x0)/4.2)), i; for(i=0;i<n;i++){ var u=(i+.5)/n*(x1-x0); vani.push(i===(o.porta==null?-1:o.porta)?{u:u,w:1.7,b:0,h:2.9,arco:true}:{u:u,w:.95,b:alt*.5,h:1.45,arco:true}); }
  G.tipo=o.tipo==null?2:o.tipo; G.pannello([x0,z],[x1,z],0,alt,vani,.7,[0,-1],col); G.tipo=0; if(o.tetto!==false){ G.tetto((x0+x1)/2,alt,z-.35,x1-x0,2.4,1.6,0,o.tcol||'#a85a3c',col,.5); } }
function lungo(P,a,b,r,col){ P.arto(a,b,r,r,col,true); }

/* ====== CHI SI MUOVEVA: la carovana vista da vicino ====== */
function chi(vert){ var G=G0(), R=dado(4); suolo(G,-36,36,-48,24,{erba:2600,sentiero:3.4,zs:-1,rilievo:.35,seme:2,a:'#8f9a4c',b:'#6f8340',t:'#a8895c',p:1.1}); colline(G,-52,8,'#7d8d63','#6f7f66',4); for(var i=0;i<14;i++) albero(G,-30+R()*60,-28-R()*14,2.2+R()*1.6,R);
  var p=P0.POP.goti; P0.carovana(G,-2.4,0,-1.8,-.4,1,{col:'#7B3FBF',tela:'#d6c8a3',veste:'#7B3FBF',scudo:'#7B3FBF',v:0,fine:14});
  P0.carovana(G,-9,0,-12,-.3,1,{col:'#0F8A6C',tela:'#cdbf9c',veste:'#0F8A6C',scudo:'#0F8A6C',v:1,fine:9,f0:.5}); P0.carovana(G,6,0,-21,-.25,1,{col:'#E4B622',tela:'#d2c39f',veste:'#d9a92a',scudo:'#efc02f',v:2,fine:8,f0:.3});
  /* in primo piano: una donna col bambino in braccio e un uomo armato che cammina accanto */
  uo(G,3.4,3.6,-.4,'passo1',{veste:'#d9cdaa',lunga:true,donna:true,velo:'#7B3FBF',veloLungo:1,orlo:'#b04a3a',alto:1.78,fine:15});
  uo(G,4.2,3.7,-.25,'passo2',{veste:'#c9a870',bimbo:true,alto:1.15,fine:13,capelli:'#8a5a2a'});
  uo(G,-3.2,4.6,-.55,'lancia',{veste:'#7B3FBF',calzoni:'#5a4630',stivali:true,barba:2,lunghi:true,capelli:'#6a4a2a',lancia:[.06,1,0],asta:[1.6,.8],scudo:{col:'#7B3FBF',bordo:'#e6d2a0',tondo:true,k:1.05},corazza:'#7c8183',maniche:true,alto:1.86,fine:15});
  uo(G,-6.6,2.8,-.3,'passo2',{veste:'#8a8f77',lunga:true,donna:true,velo:'#cfc7b6',alto:1.6,fine:13});
  return esci(G,vert?{cx:.4,cz:1.6,w:8.6,el:15,y:1.25}:{cx:.6,cz:1.4,w:11.4,el:15,y:1.25},{raggio:26,nb:.025,sole:[-.78,.36,.5],csole:[1.35,1.0,.68],ccielo:[.5,.62,.9],isole:1.2,icielo:.95,amb:.18,espo:1.05}); }
Q.chi=function(){ return chi(false); }; Q.chi_v=ver(chi);

/* ====== L'IMBARCO DEI VANDALI ====== */
function imbarco(vert){ var G=G0(), R=dado(9), i;
  /* la spiaggia: sabbia e ciottoli; il mare oltre la riva; sull'altro lato la costa lontana */
  G.tipo=3; var sab=new THREE.Color('#cdb98c'), umi=new THREE.Color('#a8956b'); for(var x=-40;x<40;x+=1.1) for(var z=-4.6;z<34;z+=1.1){ var ond=Math.sin(x*.13)*1.1, f=Math.max(0,Math.min(1,(z-(-1.6+ond))/1.6)), c=umi.clone().lerp(sab,f); c.multiplyScalar(.93+R()*.14); var y=-.04*Math.max(0,1-z/4)+(z<-1.5+ond?-.16:0); G.quad([x,y,z],[x,y,z+1.1],[x+1.1,y,z+1.1],[x+1.1,y,z],c.toArray()); }
  G.tipo=0; var Pc=new PL.Penna(G,new THREE.Matrix4(),5); for(i=0;i<420;i++){ var x2=-38+R()*76, z2=2+R()*30; Pc.ell(V(x2,.03,z2),[.07+R()*.1,.04,.06+R()*.08],['#9b9078','#b8a888','#85795f'][i%3]); }
  PL.mare(G,{x0:-48,x1:48,z0:-60,z1:-1.4,p:.55,k:.5,a:'#2a6a78',b:'#6aa9ac',rada:true,scie:[[-8,-2.4,10,1.4],[12,-2.2,12,1.3],[-26,-2.6,9,1.2]]}); for(i=0;i<G.p.length;i+=3){ if(G.p[i+2]<-1.3) G.p[i+1]-=.05; }
  colline(G,-62,6,'#8a9a8a','#7a8a92',5);
  /* le navi: una vicina, due lontane */
  PL.oneraria(G,{x:-9,y:-.25,z:-9,ry:0,k:1,fine:13,hd:true,vela:'#e9dec3',scafo:'#8a4a30'}); PL.oneraria(G,{x:20,y:-.25,z:-20,ry:.1,k:.9,fine:8,vela:'#e2d6b8'}); PL.oneraria(G,{x:-34,y:-.25,z:-30,ry:-.1,k:.8,fine:7,vela:'#e6dbc0'});
  /* la passerella: dalla riva al bordo della nave */
  var P=new PL.Penna(G,new THREE.Matrix4(),7); G.tipo=6; var a0=V(-2.4,.06,-1.1), a1=V(-2.4,2.55,-5.6); for(i=0;i<16;i++){ var f=(i+.5)/16, q=a0.clone().lerp(a1,f); G.scatola(q.x,q.y,q.z,1.9,.1,.34,0,['#a87b4c','#99693d','#b58a58'][i%3]); } G.tipo=0; lungo(P,V(-3.3,.06,-1.1),V(-3.3,2.55,-5.6),.09,'#5d3f26'); lungo(P,V(-1.5,.06,-1.1),V(-1.5,2.55,-5.6),.09,'#5d3f26');
  /* in fila sulla passerella: una famiglia dopo l'altra */
  var FILA=[[.08,'porta',{veste:'#c9b58a',donna:true,velo:'#d9a92a',lunga:true}],[.24,'passo2',{veste:'#d9a92a',calzoni:'#5a4630',bimbo:true,alto:1.1}],[.38,'passo1',{veste:'#d9a92a',calzoni:'#5a4630',barba:1,lunghi:true,capelli:'#4a3323',alto:1.8}],[.56,'passo2',{veste:'#8a8f77',donna:true,lunga:true,velo:'#d9d2c2',alto:1.6}],[.72,'porta',{veste:'#d9a92a',calzoni:'#5a4630',barba:2,capelli:'#8a5a2a',alto:1.78}],[.88,'passo1',{veste:'#c9a870',bimbo:true,alto:1.0}]];
  FILA.forEach(function(q){ var pt=a0.clone().lerp(a1,q[0]); uo(G,pt.x+(q[0]*7%1-.5)*.5,pt.z,PI/2,q[1],Object.assign({y:pt.y+.08,fine:12},q[2])); });
  /* sulla spiaggia: carri senza buoi con le ceste, i buoi in fila, i cavalli portati all'acqua, i guerrieri col loro scudo */
  var Lc=G0(); P0.carro(Lc,{col:'#E4B622',tela:'#d6c8a3',fine:10}); P0.posiziona(G,Lc,10.5,0,4.6,-.5,1);
  PL.cavallo(G,{x:6.2,z:6.2,y:0,ry:-.9,bue:true,andatura:'passo',fase:.3,col:'#8a6a4a',fine:11,k:.82}); PL.cavallo(G,{x:3.6,z:7.6,y:0,ry:-.7,bue:true,andatura:'passo',fase:.7,col:'#c9b99a',fine:11,k:.82});
  PL.cavaliere(G,{x:-8.4,z:2.4,y:0,ry:PI/2-.3,passo:0,fine:12,veste:'#d9a92a',calzoni:'#5a4630',barba:1,lancia:true,scudo:{col:'#efc02f',bordo:'#4a4a3a',tondo:true},cavallo:{fine:12,col:'#7a5233',andatura:'passo',fase:.3}});
  PL.cavallo(G,{x:-12.4,z:3.2,y:0,ry:PI/2+.2,andatura:'passo',fase:.6,col:'#a8895e',fine:11,sella:false}); uo(G,-11.8,2.4,PI/2+.5,'passo1',{veste:'#d9a92a',calzoni:'#5a4630',barba:1,capelli:'#3a2a1c',fine:12});
  [[-5.4,3.6],[-4.2,4.8],[.6,5.2]].forEach(function(q,k){ uo(G,q[0],q[1],-.4+k*.6,'lancia',{veste:'#d9a92a',calzoni:'#5a4630',stivali:true,barba:1,lunghi:true,capelli:'#4a3323',lancia:[.06,1,0],asta:[1.5,.8],scudo:{col:'#efc02f',bordo:'#4a4a3a',tondo:true},corazza:k===1?'#7c8183':null,fine:12}); });
  /* in primo piano: una famiglia seduta fra le ceste e un uomo che alza un bambino */
  uo(G,-3,9.4,-PI/2+.3,'siede',{veste:'#8a8f77',donna:true,lunga:true,velo:'#d9d2c2',alto:1.55,fine:14,y:0}); uo(G,-1.7,9.9,-PI/2-.3,'passo2',{veste:'#c9a870',bimbo:true,alto:1.05,fine:13});
  uo(G,3.4,10.6,-PI/2+.5,'porta',{veste:'#d9a92a',calzoni:'#5a4630',barba:2,lunghi:true,capelli:'#6a4a2a',alto:1.85,fine:15});
  G.tipo=6; [[-6.4,8.2],[-5,9.1],[7.8,9]].forEach(function(q,k){ G.scatola(q[0],0,q[1],.9,.6,.6,k*.7,'#8a6a44'); G.scatola(q[0],.6,q[1],.95,.1,.65,k*.7,'#6b4a2c'); }); G.tipo=0; var Pe=new PL.Penna(G,new THREE.Matrix4(),8); for(i=0;i<6;i++) Pe.ell(V(-1+R()*2,.2,12.4-R()*.8+i*.0),[.32,.28,.3],['#c4b48a','#a8956a','#b8a37a'][i%3]);
  return esci(G,vert?{cx:-2.6,cz:2.2,w:10.5,el:19,y:1.5}:{cx:-1.6,cz:2,w:15.6,el:19,y:1.5},{raggio:42,nb:.06,sole:[-.62,.45,.6],csole:[1.3,1.02,.76],ccielo:[.52,.64,.92],isole:1.15,icielo:.95,amb:.2,espo:1.05}); }
Q.imbarco=function(){ return imbarco(false); }; Q.imbarco_v=ver(imbarco);

/* ====== IL REGNO: il re barbaro e il funzionario romano allo stesso tavolo ====== */
function regno(vert){ var G=G0(), R=dado(6), i, P=new PL.Penna(G,new THREE.Matrix4(),9);
  G.tipo=1; for(var x=-16;x<16;x+=2) for(var z=-10;z<24;z+=2){ var c=((x/2+z/2)%2===0)?'#b6a88f':'#a89b82'; G.quad([x,0,z],[x,0,z+2],[x+2,0,z+2],[x+2,0,z],new THREE.Color(c).multiplyScalar(.95+R()*.1).toArray()); } G.tipo=0;
  /* il fondo: un muro con tre finestre ad arco, la luce che entra */
  G.tipo=2; G.pannello([-12,-5],[12,-5],0,7.4,[{u:5.6,w:2.1,b:2.2,h:3.5,arco:true},{u:12,w:2.1,b:2.2,h:3.5,arco:true},{u:18.4,w:2.1,b:2.2,h:3.5,arco:true}],.9,[0,-1],'#d1b890'); G.tipo=0; G.scatola(0,-.5,-7.1,30,10,.3,0,'#f4f7ff');
  G.tipo=1; for(i=-3;i<=3;i++) G.scatola(i*3.6,0,-4.7,.7,6.8,.7,0,'#d4c6a8'); G.tipo=0;
  /* il tavolo con la tovaglia rossa, i rotoli, le tavolette, il sacco di monete, la bilancia, una coppa */
  G.tipo=6; G.scatola(0,.78,-.6,6.4,.1,1.9,0,'#6a4a2c'); [[-2.9,-1.4],[2.9,-1.4],[-2.9,.2],[2.9,.2]].forEach(function(q){ G.scatola(q[0],0,q[1],.2,.78,.2,0,'#5a3b24'); }); G.tipo=0;
  P.pelle([[V(-3.4,.9,-.6),V(0,0,1),V(0,1,0),.001,.001]],'#8a2a2a'); G.tipo=0; G.scatola(0,.74,-.6,6.9,.07,2.3,0,'#8f2f2c'); G.scatola(0,.62,.55,6.9,.17,.05,0,'#8f2f2c');
  G.scatola(-.6,.88,-.5,1.7,.015,1.1,.1,'#e7dcc0'); for(i=0;i<5;i++) P.arto(V(-1.2,.93,-.7+i*.17),V(-.1,.93,-.7+i*.17+.05),.01,.01,'#7a6a4a',true);
  [[1.6,-.9],[1.9,-.5],[-2.5,-.9]].forEach(function(q,k){ P.arto(V(q[0]-.38,.93,q[1]),V(q[0]+.38,.93,q[1]+.1),.05,.05,'#e9dec3').ell(V(q[0]-.38,.93,q[1]),[.06,.06,.06],'#8a2a2a'); });
  P.ell(V(.9,.96,-.1),[.2,.17,.18],'#9a7a3a'); for(i=0;i<9;i++) P.disco(V(1.2+(i%3)*.12,.9+Math.floor(i/3)*.012,.1+Math.floor(i/3)*.1),V(0,1,0),.05,.05,'#d9b04a',.012);
  P.arto(V(1.2,.9,-.6),V(1.2,1.25,-.6),.015,.015,'#6a4a2c').arto(V(.95,1.25,-.6),V(1.45,1.25,-.6),.015,.015,'#6a4a2c').disco(V(.95,1.12,-.6),V(0,1,0),.12,.12,'#c9a24a',.01).disco(V(1.45,1.12,-.6),V(0,1,0),.12,.12,'#c9a24a',.01);
  P.ell(V(-2.4,.95,-.15),[.07,.1,.07],'#c9a24a');
  /* il re barbaro a sinistra, in piedi: tunica, calzoni, mantello fermato dalla fibula, torque al collo, barba e capelli lunghi */
  uo(G,-3.6,0,0,'parla',{veste:'#7a4a8a',calzoni:'#4f4a3a',stivali:true,manto:'#7B3FBF',clamide:true,barba:2,lunghi:true,capelli:'#8a5a2a',barbacol:'#8a5a2a',diadema:'#d9b04a',collare:'#d9b04a',alto:2.05,fine:17,ritocca:{Bd:[88,22,14],C:4}});
  uo(G,-6.2,-1.4,0,'lancia',{veste:'#7B3FBF',calzoni:'#5a4630',stivali:true,barba:1,lunghi:true,capelli:'#4a3323',lancia:[.04,1,0],asta:[1.5,.8],scudo:{col:'#7B3FBF',bordo:'#e6d2a0',tondo:true},corazza:'#7c8183',alto:1.86,fine:12});
  uo(G,-7.6,.6,0,'fermo',{veste:'#7B3FBF',calzoni:'#5a4630',stivali:true,barba:2,lunghi:true,capelli:'#9a8a6a',alto:1.78,fine:11,manto:'#6a4a38',clamide:true});
  /* il funzionario romano a destra, con la toga e una tavoletta; due segretari; lo scriba seduto dietro il tavolo */
  uo(G,3.7,-.1,PI,'parla',{toga:'#e8dfcc',praetexta:'#7a2246',clavi:true,capelli:'#8a8178',alto:1.9,fine:17,barba:0,ritocca:{Bd:[70,30,60],C:-4}});
  uo(G,6.2,-1.1,PI,'fermo',{toga:'#e8dfcc',capelli:'#3a2a1c',alto:1.8,fine:12}); uo(G,7.6,.6,PI,'fermo',{veste:'#c9b88a',lunga:true,capelli:'#6a4a2a',alto:1.76,fine:11});
  uo(G,.2,-1.9,-PI/2,'siede',{veste:'#b9ae92',capelli:'#6a4a2a',alto:1.7,fine:14,y:.02}); G.tipo=6; G.scatola(.2,0,-2.0,1,.5,.6,0,'#6a4a2c'); G.tipo=0;
  return esci(G,vert?{cx:0,cz:.8,w:8.6,el:9,y:1.5}:{cx:.1,cz:.8,w:9.6,el:9,y:1.55},{raggio:20,nb:.02,sole:[-.55,.55,.55],csole:[1.3,1.05,.78],ccielo:[.62,.7,.9],isole:1.0,icielo:1.0,amb:.28,espo:1.05}); }
Q.regno=function(){ return regno(false); }; Q.regno_v=ver(regno);

/* ====== IL MOLO: i senatori in toga con la famiglia e i servi salgono sulla nave ====== */
function molo(vert){ var G=G0(), R=dado(8), i, uo1=function(L,x,z,ry,po,o){ o=Object.assign({y:1},o); return uo(L,x,z,ry,po,o); }, P=new PL.Penna(G,new THREE.Matrix4(),8);
  G.tipo=1; for(var x=-34;x<34;x+=1.6) for(var z=-1.8;z<30;z+=1.6){ var c=new THREE.Color(((Math.floor(x/1.6)+Math.floor(z/1.6))%2)?'#b3a58a':'#a99b82'); c.multiplyScalar(.94+R()*.12); G.quad([x,1,z],[x,1,z+1.6],[x+1.6,1,z+1.6],[x+1.6,1,z],c.toArray()); } G.scatola(0,-1.6,-1.9,70,2.6,.5,0,'#9a8c72'); G.tipo=0;
  PL.mare(G,{x0:-70,x1:70,z0:-100,z1:-2.1,p:.5,k:.4,a:"#2d6b72",b:"#6aa9ac",rada:true}); for(i=0;i<G.p.length;i+=3) if(G.p[i+2]<-2.05&&G.p[i+1]<.9) G.p[i+1]-=1.3;
  PL.oneraria(G,{x:-1,y:-.2,z:-6.2,ry:0,k:1.12,fine:11,vela:'#f0e6cc',scafo:'#9a5a34'});
  /* il magazzino con le arcate, le anfore, i bitte */
  facciata(G,-40,-12,-1.0,6.4,'#b08a64',{n:7,porta:3}); G.scatola(-26,0,-1.6,28,6.4,.3,0,'#3a2c22'); G.tipo=6; for(i=0;i<5;i++){ var xx=-14+i*1.9; P.ell(V(xx,1.6,3.4),[.3,.6,.3],'#b9764a').arto(V(xx,2.1,3.4),V(xx+.02,2.4,3.4),.1,.07,'#a8643e'); } for(i=0;i<8;i++) G.cilindro(8.5+(i%4)*1.1,1,3.1+Math.floor(i/4)*1.1,.38,.9,'#8a6a44',8); G.tipo=0;
  [-12.4,3.4,10.6].forEach(function(x){ G.cilindro(x,1,-1.4,.18,.55,'#4a4036',8); });
  /* la passerella dal molo al ponte */
  G.tipo=6; var a0=V(4.4,1.05,-1.4), a1=V(5.2,2.6,-4.6); for(i=0;i<12;i++){ var q=a0.clone().lerp(a1,(i+.5)/12); G.scatola(q.x,q.y,q.z,1.5,.09,.28,-.15,'#a87b4c'); } G.tipo=0;
  /* il corteo, da sinistra: il senatore in toga con la sua famiglia, i servi con le casse; verso la passerella (+x) */
  uo1(G,1.7,2.2,0,'parla',{toga:'#ece4d2',praetexta:'#7a2246',clavi:true,capelli:'#8a8178',alto:1.92,fine:16,barba:0,ritocca:{L:2,Bd:[44,18,50]}});
  uo1(G,.2,2.8,0,'passo1',{veste:'#d9c9a8',donna:true,lunga:true,velo:'#7a4a8a',veloLungo:.95,orlo:'#b04a3a',alto:1.72,fine:15});
  uo1(G,-1.2,3.3,0,'passo2',{veste:'#ece4d2',toga:'#ece4d2',praetexta:'#7a2246',bimbo:true,alto:1.2,fine:13,capelli:'#6a4a2a'});
  uo1(G,-2.9,2.4,0,'passo1',{veste:'#d9cdaa',donna:true,lunga:true,velo:'#d9d2c2',alto:1.6,fine:12});
  /* due servi con una cassa su un palo, uno con un fagotto, uno col baule sulle spalle */
  var LC=G0(); LC.tipo=6; LC.scatola(0,.55,0,1.1,.7,.7,0,'#7a5a38'); LC.scatola(0,1.2,0,1.15,.1,.75,0,'#6b4a2c'); LC.scatola(0,.9,0,1.15,.07,.75,0,'#b8963a'); LC.tipo=0; P0.posiziona(G,LC,-5.6,1.45,3.2,0,1);
  uo1(G,-6.6,3.2,0,'porta',{veste:'#8a6a4a',calzoni:'#6a5a44',capelli:'#3a2a1c',alto:1.7,fine:12}); uo1(G,-4.6,3.2,0,'porta',{veste:'#9a7a54',calzoni:'#6a5a44',capelli:'#2f2218',alto:1.68,fine:12}); lungo(P,V(-6.9,2.55,3.2),V(-4.4,2.55,3.2),.04,'#5a3b24');
  uo1(G,-8.6,2.2,0,'passo2',{veste:'#a8855a',calzoni:'#6a5a44',capelli:'#2f2218',alto:1.66,fine:11}); uo1(G,-10.4,3.1,0,'passo1',{veste:'#8a6a4a',calzoni:'#6a5a44',capelli:'#4a3323',alto:1.7,fine:11});
  /* un altro senatore, già sulla passerella, e due servi che sollevano le casse sulla nave */
  uo1(G,4.64,-2.36,PI/2-.2,'passo1',{toga:'#ece4d2',clavi:true,capelli:'#8a8178',alto:1.9,fine:14,y:1.5});
  G.tipo=6; [[6.4,1.1],[7.6,.9],[3.2,5.4],[2.4,6.4]].forEach(function(q,k){ G.scatola(q[0],1,q[1]+3.5,.9,.6,.6,k*.5,'#7a5a38'); G.scatola(q[0],1.6,q[1]+3.5,.95,.08,.65,k*.5,'#b8963a'); }); G.tipo=0; for(i=0;i<4;i++) P.ell(V(10+R()*3,1.25,4+R()*2),[.38,.26,.34],['#c4b48a','#a8956a'][i%2]);
  uo1(G,-14.4,5.4,-.3,'siede',{veste:'#d9cdaa',donna:true,lunga:true,velo:'#7a4a8a',alto:1.55,fine:12,y:1}); uo1(G,6.2,3.2,PI,'parla',{veste:'#c9b58a',calzoni:'#6a5a44',capelli:'#3a2a1c',alto:1.74,fine:12});
  return esci(G,vert?{cx:-.2,cz:1.4,w:13.5,el:14,y:2.2}:{cx:.6,cz:1.2,w:17,el:14,y:2.3},{raggio:30,nb:.04,sole:[-.62,.5,.6],csole:[1.32,1.04,.78],ccielo:[.54,.66,.92],isole:1.15,icielo:.95,amb:.2,espo:1.05}); }
Q.molo=function(){ return molo(false); }; Q.molo_v=ver(molo);

/* ====== LA STRADA: chi parte, chi muore, la culla vuota ====== */
function strada(vert){ var G=G0(), R=dado(10), i, P=new PL.Penna(G,new THREE.Matrix4(),8);
  G.tipo=1; for(var x=-40;x<40;x+=1.5) for(var z=-7;z<30;z+=1.5){ var c=new THREE.Color(((Math.floor(x/1.5)*7+Math.floor(z/1.5)*3)%5)?'#8f8678':'#7d7466'); c.multiplyScalar(.9+R()*.15); G.quad([x,0,z],[x,0,z+1.5],[x+1.5,0,z+1.5],[x+1.5,0,z],c.toArray()); } G.tipo=0;
  /* tre blocchi di case a due piani sul fondo, con finestre e portoni; il terzo ha la porta aperta per la culla */
  G.scatola(0,0,-6.2,70,9,.3,0,'#3a2c22'); facciata(G,-28,-9,-5,7.2,'#c19a72',{n:4,porta:1}); facciata(G,-8.5,8,-5,7.6,'#b48a64',{n:4,porta:2,tcol:'#9a5a3c'}); facciata(G,8.5,28,-5,7,'#c7a47a',{n:4,porta:1,tcol:'#a85a3c'});
  /* A SINISTRA, chi parte: il senatore in toga con la famiglia, i servi, il carro carico di casse (verso il bordo sinistro) */
  var Lc=G0(); P0.carro(Lc,{col:'#8f2f2c',tela:'#d9cdb0',fine:10}); P0.posiziona(G,Lc,-17.5,0,1.4,PI,.86);
  uo(G,-14.2,3.8,PI,'passo1',{toga:'#ece4d2',praetexta:'#7a2246',clavi:true,capelli:'#8a8178',alto:1.92,fine:16,barba:0});
  uo(G,-12.2,4.4,PI,'passo2',{veste:'#d9c9a8',donna:true,lunga:true,velo:'#7a4a8a',veloLungo:.95,orlo:'#b04a3a',alto:1.72,fine:15});
  uo(G,-10.8,3.9,PI,'passo1',{veste:'#ece4d2',toga:'#ece4d2',praetexta:'#7a2246',bimbo:true,alto:1.2,fine:13,capelli:'#6a4a2a'});
  uo(G,-8.9,4.6,PI,'porta',{veste:'#8a6a4a',calzoni:'#6a5a44',capelli:'#3a2a1c',alto:1.7,fine:12}); uo(G,-7.6,3.8,PI,'passo2',{veste:'#9a7a54',calzoni:'#6a5a44',capelli:'#2f2218',alto:1.68,fine:11});
  /* AL CENTRO, chi muore: la bara portata a spalla da quattro uomini, due donne con il velo che piangono, un bambino (verso destra) */
  G.tipo=6; G.scatola(0,1.38,3.8,2.1,.14,.8,0,'#6a4a2c'); G.scatola(0,1.52,3.8,1.9,.06,.7,0,'#e9dfc8'); G.tipo=0; P.ell(V(0,1.72,3.8),[.9,.22,.26],'#e2d8c0'); P.ell(V(.85,1.82,3.8),[.15,.15,.14],'#d6c3a2'); lungo(P,V(-1.2,1.3,3.5),V(1.2,1.3,3.5),.04,'#5a3b24'); lungo(P,V(-1.2,1.3,4.1),V(1.2,1.3,4.1),.04,'#5a3b24');
  [[-1.1,3.4],[-1.1,4.2],[1.1,3.4],[1.1,4.2]].forEach(function(q,k){ uo(G,q[0],q[1],0,k%2?'passo1':'passo2',{veste:['#8f8a7e','#7a7468','#968f80','#847d70'][k],calzoni:'#4a4036',capelli:'#3a2a1c',alto:1.7,fine:13,ritocca:{Bd:[150,12,10],Bs:[150,12,10],L:2}}); });
  uo(G,-3.4,4.6,0,'parla',{veste:'#4a4650',donna:true,lunga:true,velo:'#2f2c36',veloLungo:1,alto:1.64,fine:14,ritocca:{Bd:[140,26,60],Bs:[120,18,60]}}); uo(G,-4.8,3.7,0,'passo1',{veste:'#56505a',donna:true,lunga:true,velo:'#3a3640',veloLungo:.9,alto:1.6,fine:12});
  uo(G,3.6,4.4,0,'passo2',{veste:'#6a645e',bimbo:true,alto:1.1,fine:12,capelli:'#4a3323'});
  /* A DESTRA, chi non nasce: sulla soglia una culla vuota e uno sgabello, la porta aperta e buia */
  G.tipo=2; G.scatola(14.6,0,-3.9,2.3,3,.15,0,'#1d1814'); G.tipo=6; G.scatola(14.6,0,-3.3,3.2,.12,1.7,0,'#9a8a74'); G.scatola(14.6,.12,-3.6,.9,.28,.6,.2,'#7a5a38'); G.tipo=0;
  var Cx=14.1, Cz=-1.5; G.tipo=6; G.scatola(Cx,.34,Cz,1.05,.14,.55,0,'#8a6a44'); G.scatola(Cx-.5,.34,Cz,.06,.5,.55,0,'#7a5a38'); G.scatola(Cx+.5,.34,Cz,.06,.36,.55,0,'#7a5a38'); G.scatola(Cx,.34,Cz+.28,1.05,.3,.05,0,'#7a5a38'); G.scatola(Cx,.34,Cz-.28,1.05,.3,.05,0,'#7a5a38'); G.tipo=0;
  P.ell(V(Cx,.5,Cz),[.45,.07,.2],'#ece4d2'); P.ell(V(Cx-.3,.54,Cz),[.17,.07,.13],'#f4eee0'); P.arto(V(Cx-.4,.2,Cz-.3),V(Cx+.4,.2,Cz-.3),.02,.02,'#5a3b24',true); [Cz-.3,Cz+.3].forEach(function(z0){ for(var s=-1;s<=1;s+=.25) P.ell(V(Cx+s*.5,.2-.04*(1-s*s),z0),[.05,.03,.05],'#5a3b24'); }); P.ell(V(Cx+1.2,.1,Cz+.1),[.1,.08,.1],'#c4a05a');
  G.tipo=6; G.scatola(Cx+1.9,0,Cz+.4,.5,.42,.5,0,'#7a5a38'); G.tipo=0; P.ell(V(Cx+1.9,.62,Cz+.4),[.2,.08,.2],'#b04a3a');
  var r=esci(G,{cx:.5,cz:2.2,w:30,el:11,y:2.6},{raggio:46,nb:.05,sole:[-.62,.5,.5],csole:[1.3,1.03,.8],ccielo:[.55,.66,.92],isole:1.15,icielo:.95,amb:.22,espo:1.05}); r.L=1800; r.A=720; return r; }
Q.strada=function(){ return strada(false); };

/* ====== SPRITE: i senatori in toga che camminano (due fotogrammi) e la città dove le carovane si fermano ====== */
function togati(f){ return function(){ var G=G0(), A=f?'passo2':'passo1', B=f?'passo1':'passo2';
  uo(G,1.5,0,0,A,{toga:'#ece4d2',praetexta:'#7a2246',clavi:true,capelli:'#8a8178',alto:1.9,fine:13,barba:0,y:0});
  uo(G,-.2,.5,0,B,{veste:'#d9c9a8',donna:true,lunga:true,velo:'#7a4a8a',veloLungo:.95,orlo:'#b04a3a',alto:1.7,fine:12});
  uo(G,-1.5,-.2,0,A,{veste:'#ece4d2',toga:'#ece4d2',praetexta:'#7a2246',bimbo:true,alto:1.2,fine:11,capelli:'#6a4a2a'});
  uo(G,-3,.3,0,B,{veste:'#8a6a4a',calzoni:'#6a5a44',capelli:'#3a2a1c',alto:1.68,fine:11,y:0}); var LC=G0(); LC.tipo=6; LC.scatola(0,0,0,.9,.55,.6,0,'#7a5a38'); LC.scatola(0,.5,0,.95,.08,.65,0,'#b8963a'); LC.tipo=0; P0.posiziona(G,LC,-3,1.55,.3,0,1);
  return {gruppo:gr(G),vista:{cx:-.7,cz:0,w:7.2,el:14,y:1.15},opzioni:{nb:.015,raggio:10,sole:[-.45,.62,.65],csole:[1.25,1.04,.8],ccielo:[.58,.7,.94],isole:1.1,icielo:.9,amb:.22,espo:1.05,ombraterra:.22},L:420,A:300}; }; }
Q.togati_a=togati(0); Q.togati_b=togati(1);
function citta(col,seme){ return function(){ var G=G0(), R=dado(seme||5), i, P=new PL.Penna(G,new THREE.Matrix4(),8);
  G.tipo=3; G.scatola(0,-.3,0,30,.3,22,0,'#a8956a'); G.tipo=0;
  for(i=0;i<11;i++){ var a=R()*PI*2, r=3+R()*7, x=Math.cos(a)*r, z=Math.sin(a)*r*.7; G.tipo=2; G.scatola(x,0,z,2.2+R()*1.4,2+R()*1.4,2+R()*1.2,R()*.6,['#d6c6a4','#cbb994','#ddceae'][i%3]); G.tipo=0; G.tetto(x,2.4,z,3.2,2.6,1.1,0,['#a85a3c','#b8664a','#9a5236'][i%3],'#d6c6a4',.3); }
  G.tipo=1; G.scatola(0,0,0,4,6.5,3.6,0,'#e4d6b6'); G.tipo=0; G.tetto(0,6.5,0,4.6,4.2,1.9,0,'#a85a3c','#e4d6b6',.3); G.tipo=1; G.scatola(-4.4,0,-1,1.6,9.5,1.6,0,'#cdbf9e'); G.tipo=0; G.tetto(-4.4,9.5,-1,2,2,1.2,0,col,'#cdbf9e',.1);
  P.arto(V(-4.4,10.5,-1),V(-4.4,12.5,-1),.05,.05,'#5a3b24'); P.pelle([[V(-4.3,12.4,-1),V(1,0,0),V(0,1,0),.01,.01],[V(-3.2,12.1,-1),V(1,0,0),V(0,1,0),.01,.01]],col); G.quad([-4.4,12.5,-1],[-2.7,12.2,-1],[-2.7,11.4,-1],[-4.4,11.5,-1],new THREE.Color(col).convertSRGBToLinear().toArray());
  /* le mura: un anello basso con torri */ G.tipo=1; for(i=0;i<20;i++){ var a2=i/20*PI*2, x2=Math.cos(a2)*12.5, z2=Math.sin(a2)*9; G.scatola(x2,0,z2,3.2,2.2,.8,-a2+PI/2,'#cbbd9c'); if(i%4===0) G.scatola(x2,0,z2,1.5,3.6,1.5,0,'#bfb08e'); } G.tipo=0;
  return {gruppo:gr(G),vista:{cx:0,cz:0,w:31,el:32,y:2.5},opzioni:{nb:.04,raggio:24,sole:[-.45,.62,.65],csole:[1.25,1.04,.8],ccielo:[.58,.7,.94],isole:1.1,icielo:.9,amb:.22,espo:1.05,ombraterra:.2},L:440,A:330}; }; }
Q.citta_goti=citta('#7B3FBF',3); Q.citta_vandali=citta('#E4B622',4); Q.citta_ostrogoti=citta('#0F8A6C',5); Q.citta_longobardi=citta('#7A4A21',6); Q.citta_franchi=citta('#1F5FBF',7);
})();
