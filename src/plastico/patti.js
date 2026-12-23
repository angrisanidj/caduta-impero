/* I patti dei Barbari con Roma e le tre vie dello svuotamento di Roma: tavole per le infografiche «I barbari» e «Dove finirono i Romani» (albero gb, 23 dicembre 2026).
   Scene viste da vicino, tutte di SCHEMA: gesti, oggetti e vesti non vengono da un rilievo o da una fonte, illustrano solo la frase della scheda. Colori di parte: rossi i Romani, azzurri i Goti, arancio i Vandali. Modello: valeriano.js. */
(function(){ var S=PL.Solidi, dado=PL.dado, V=PL.v3, PI=Math.PI, M0=function(){ return new THREE.Matrix4(); };
function suolo(x,z){ return .06*Math.sin(x*.9+1)*Math.sin(z*.7)+.03*Math.sin(x*2.1+z*1.7); }
function mac(x,z){ return .5+.28*Math.sin(x*.5+Math.sin(z*.4)*1.7)+.22*Math.sin(z*.9+1+Math.sin(x*.7)); }
/* il terreno: quadri di due toni con ciuffi e sassi; solchi=[[z,spessore]] strisce di terra smossa lungo x */
function prato(G,A,c1,c2,seme,solchi){ G.tipo=3; var R=dado(seme||5), a0=new THREE.Color(c1), b0=new THREE.Color(c2), p=.5, x, z;
  for(x=-A;x<A;x+=p) for(z=-A*.8;z<A*.8;z+=p){ var c='#'+a0.clone().lerp(b0,Math.max(0,Math.min(1,mac(x,z)))).getHexString(); function q(a,b){ return [a,suolo(a,b),b]; } G.quad(q(x,z),q(x,z+p),q(x+p,z+p),q(x+p,z),c); }
  (solchi||[]).forEach(function(s){ for(x=-A;x<A;x+=1.2) G.quad([x,suolo(x,s[0])+.03,s[0]-s[1]],[x,suolo(x,s[0])+.03,s[0]+s[1]],[x+1.2,suolo(x,s[0])+.03,s[0]+s[1]],[x+1.2,suolo(x,s[0])+.03,s[0]-s[1]],'#6f5535'); });
  for(var i=0;i<700;i++){ var a=(R()-.5)*A*1.8, b=(R()-.5)*A*1.4, n=3+Math.floor(R()*3); for(var k=0;k<n;k++){ var h=.1+R()*.2, u=a+(R()-.5)*.2, w=b+(R()-.5)*.12; G.tri([u-.024,suolo(u,w),w],[u+.024,suolo(u,w),w],[u+(R()-.5)*.14,suolo(u,w)+h,w],G.tono(R()<.5?'#8da45a':'#7a8f4a',.18)); } }
  G.tipo=0; }
var RO={veste:'#b0372c',calzoni:'#6d5238',elmo:'#b9bfc2',cresta:'#cda23e',scudo:{col:'#a82a22',bordo:'#e6cb84'},corazza:'#a8a9a4'}, GO={veste:'#2f6ea8',calzoni:'#50606c',capelli:'#a9773a',lunghi:1,barba:1,manto:'#1f4d7c',mantoLungo:.8,scudo:{tondo:1,col:'#1f62a3',bordo:'#dfe8ee'}}, VA={veste:'#e08a1e',calzoni:'#6b5136',capelli:'#a9773a',lunghi:1,barba:1,manto:'#b5640f',mantoLungo:.8,scudo:{tondo:1,col:'#e08316',bordo:'#fff0cf'}};
function U(G,o,base){ var p=Object.assign({y:suolo(o.x,o.z),fine:16},base||{},o); return PL.uomo(G,p); }
function esci(G,vista,o,altro){ var g=new THREE.Group(); g.add(G.maglia()); (altro||[]).forEach(function(m){ g.add(m); }); return {gruppo:g,vista:vista,opzioni:Object.assign({nb:.03,raggio:18,sole:[-.62,.62,.55],csole:[1.2,1.02,.8],ccielo:[.55,.66,.86],isole:1.15,icielo:.95,amb:.2,espo:1.05},o||{}),L:1200,A:450}; }
function B(G,x,y,z,w,h,d,ry,col){ G.scatola(x,y,z,w,h,d,ry||0,col); }
/* un bue (schema): corpo, testa bassa con le corna, quattro zampe */
function bue(G,x,z,ry,col){ var M=new THREE.Matrix4().makeTranslation(x,suolo(x,z),z).multiply(new THREE.Matrix4().makeRotationY(-ry)).multiply(new THREE.Matrix4().makeScale(.78,.78,.78)), P=new PL.Penna(G,M,12); G.tipo=0;
  P.ell(V(0,1.1,0),[.85,.46,.4],col); P.ell(V(-.75,1.15,0),[.4,.4,.36],col); P.ell(V(.85,1.35,0),[.36,.34,.3],col); P.ell(V(1.25,1.12,0),[.3,.22,.2],col); P.ell(V(.55,1.0,0),[.35,.4,.34],col);
  [[.55,.22],[.55,-.22],[-.55,.22],[-.55,-.22]].forEach(function(q){ P.arto(V(q[0],.8,q[1]),V(q[0],.05,q[1]),.1,.06,col); }); P.arto(V(.95,1.6,.17),V(1.05,2.0,.32),.05,.01,'#e9e0c8'); P.arto(V(.95,1.6,-.17),V(1.05,2.0,-.32),.05,.01,'#e9e0c8'); P.arto(V(-1.1,1.2,0),V(-1.35,.6,0),.04,.02,col); }
function lancia(G,x,z,dx){ var P=new PL.Penna(G,M0(),8), y=suolo(x,z); P.arto(V(x,y,z),V(x+dx,y+2.3,z-.1),.03,.025,'#7a5a38'); P.arto(V(x+dx,y+2.3,z-.1),V(x+dx*1.07,y+2.55,z-.11),.04,.002,'#c8cbc9'); }
function scudoApp(G,x,z,g,col,bordo){ var P=new PL.Penna(G,M0(),12), n=V(.1,.45,1), c=V(x,suolo(x,z)+.5,z); P.disco(c,n,.5,.52,bordo,.06,g).disco(c.clone().add(V(0,.02,.06)),n,.45,.47,col,.06,g).disco(c.clone().add(V(0,.04,.1)),n,.1,.1,'#d9b452',.07,g); }
function tavolaTrattato(G,x,y,z,ry){ B(G,x,y,z,.5,.04,.34,ry,'#e9dcb8'); B(G,x,y+.03,z,.46,.02,.3,ry,'#f3ead0'); }
PL.opere.patti={quadri:{
  /* capo barbaro e ufficiale romano con la tavoletta del trattato, due scorte per parte */
  federati:function(){ var G=new S(); prato(G,12,'#a9a073','#8c9a5a',3); U(G,{x:-1.0,z:.1,ry:.12,posa:'parla',alto:1.86,corona:false,capelli:'#a9773a',ritocca:{Bd:[70,16,34]}},GO); U(G,{x:1.0,z:.05,ry:PI-.12,posa:'porta',alto:1.8,tavola:'#d9c79c',lancia:null,cresta:'#cc3a2a'},RO);
    U(G,{x:-2.4,z:-.9,ry:.2,posa:'lancia',lancia:true,alto:1.78},GO); U(G,{x:-2.0,z:1.0,ry:.1,posa:'lancia',lancia:true,alto:1.76},GO); U(G,{x:2.4,z:-.95,ry:PI-.2,posa:'lancia',lancia:true,alto:1.78},RO); U(G,{x:2.1,z:1.0,ry:PI-.1,posa:'lancia',lancia:true,alto:1.76},RO);
    return esci(G,{cx:0,cz:-0.45,w:11.1,el:26,y:.95},{raggio:12}); },
  /* contadino con aratro e buoi; lancia e scudo appoggiati a un palo */
  laeti:function(){ var G=new S(); prato(G,12,'#a89b6c','#8f8a52',4,[[-.6,.28],[.5,.28],[1.6,.28]]); bue(G,1.7,-.05,PI,'#8a6a4a'); bue(G,1.7,.75,PI,'#6e5238');
    var P=new PL.Penna(G,M0(),10); P.arto(V(.9,1.0,.35),V(-.9,.95,.3),.05,.05,'#7a5a38'); P.arto(V(-.4,.95,.3),V(-.25,.1,.3),.06,.04,'#6b4a2a'); P.arto(V(-.05,.1,.3),V(-.7,.08,.3),.05,.03,'#5b3d22'); P.arto(V(-.4,.95,.3),V(-1.3,1.4,.15),.03,.03,'#7a5a38'); P.arto(V(-.4,.95,.3),V(-1.3,1.4,.55),.03,.03,'#7a5a38');
    U(G,{x:-1.7,z:.35,ry:PI,posa:'passo1',alto:1.74,veste:'#c9b38f',calzoni:'#7b5a3c',capelli:'#6a4a2a',barba:1,lancia:null},{});
    B(G,-3.3,0,-1.0,.14,1.7,.14,0,'#6e4d2c'); lancia(G,-3.05,-.9,.35); scudoApp(G,-3.45,-.7,2,'#1f62a3','#dfe8ee');
    return esci(G,{cx:-.5,cz:-0.25,w:11.7,el:27,y:.95},{raggio:12}); },
  /* barbari in fila che ricevono scudi da un ufficiale romano */
  esercito:function(){ var G=new S(); prato(G,12,'#a9a073','#8c9a5a',6); [[0,1],[1,1],[2,1]].forEach(function(q,k){ var P=new PL.Penna(G,M0(),12), c=V(2.55+k*.02,.05+k*.07,1.1), n=V(0,1,0); P.disco(c,n,.5,.52,'#e6cb84',.06,2).disco(c.clone().add(V(0,.02,0)),n,.45,.47,'#a82a22',.06,2).disco(c.clone().add(V(0,.04,0)),n,.1,.1,'#d9b452',.07,2); });
    U(G,{x:1.7,z:.1,ry:PI,posa:'porta',alto:1.84,lancia:null,cresta:'#cc3a2a',scudo:{col:'#a82a22',bordo:'#e6cb84'}},RO);
    for(var i=0;i<4;i++) U(G,{x:.55-i*1.25,z:.1+(i%2)*.18,ry:i===0?0:.05,posa:i===0?'sale':'fermo',alto:1.76+i*.02,lancia:i>0?true:null,scudo:i>0?RO.scudo:null,ritocca:i===0?{Bd:[88,14,20]}:{}},GO);
    return esci(G,{cx:0,cz:-0.45,w:12.3,el:25,y:.95},{raggio:12}); },
  /* famiglia vandala col carro davanti a un campo con cippi di confine */
  terre:function(){ var G=new S(); prato(G,12,'#b3a66d','#968e55',7,[[-1.7,.26],[-.9,.26]]); for(var k=0;k<6;k++){ B(G,-3.4+k*1.9,0,-2.4+(k%2)*.1,.32,.62,.3,.1*k,'#cfc7b2'); B(G,-3.4+k*1.9,.62,-2.4+(k%2)*.1,.2,.14,.2,.1*k,'#b9b19a'); }
    PL.carro(G,-1.6,.8,.3); bue(G,-3.4,1.0,.3,'#8a6a4a'); G.tipo=0;
    U(G,{x:.4,z:.5,ry:-.5,posa:'fermo',alto:1.82,lancia:null},VA); U(G,{x:1.2,z:1.1,ry:-.4,posa:'fermo',alto:1.68,lunga:1,lancia:null,veste:'#8a5a8a',manto:'#5a3a5a',mantoLungo:1.5,scudo:null,barba:0,capelli:'#3a2a20'},VA); U(G,{x:1.9,z:.7,ry:-.5,posa:'fermo',alto:1.15,lancia:null,scudo:null,manto:null,barba:0,veste:'#c9a86a'},VA); U(G,{x:2.4,z:1.2,ry:-.3,posa:'fermo',alto:1.3,lancia:null,scudo:null,manto:null,barba:0,veste:'#8fae7a',lunga:1},VA);
    return esci(G,{cx:.2,cz:-0.35,w:12.6,el:27,y:.95},{raggio:12}); },
  /* un funzionario conta monete su un tavolo davanti a un capo */
  imposte:function(){ var G=new S(); prato(G,12,'#b3a98a','#9a9266',8); B(G,.2,.78,-.1,2.2,.09,.95,0,'#8a6238'); [[-.8,-.4],[1.2,-.4],[-.8,.2],[1.2,.2]].forEach(function(q){ B(G,q[0],0,q[1],.1,.8,.1,0,'#6e4d2c'); });
    var P=new PL.Penna(G,M0(),12); for(var k=0;k<14;k++){ var cx=-.3+k%5*.17+(k>9?.6:0), cz=-.1+Math.floor(k/5)*.0, y=.87+Math.floor(k/5)*.03; P.disco(V(cx,y+(k%5)*.0,cz+(k%2)*.1-.1),V(0,1,0),.07,.07,'#e3c04a',.03,2); }
    for(k=0;k<4;k++) for(var j=0;j<k+2;j++) P.disco(V(1.0+k*.2,.87+j*.032,.0),V(0,1,0),.07,.07,'#e3c04a',.03,2);
    B(G,1.5,.87,-.35,.3,.18,.2,0,'#7a5a38');
    U(G,{x:.25,z:-.85,ry:PI/2,posa:'fermo',alto:1.76,lancia:null,veste:'#f1ead8',lunga:1,manto:'#e6dcc4',clamide:1,capelli:'#6b5a48',scudo:null,ritocca:{Bd:[50,12,70]}},{});
    U(G,{x:.1,z:1.1,ry:-PI/2,posa:'parla',alto:1.86,corona:false,lancia:null,ritocca:{Bd:[70,16,34]}},GO); U(G,{x:-1.0,z:1.9,ry:-PI/2+.3,posa:'lancia',lancia:true,alto:1.78},GO); U(G,{x:1.4,z:1.9,ry:-PI/2-.3,posa:'lancia',lancia:true,alto:1.78},GO);
    return esci(G,{cx:.2,cz:-0.25,w:10.8,el:30,y:.9},{raggio:12}); },
  /* i tre motivi dello svuotamento di Roma (schemi): chi parte, chi muore, chi non nasce */
  /* il terreno della colonna in marcia (senza figure): prato e una larga strada di terra battuta */
  marcia:function(){ var G=new S(); prato(G,44,'#a9a073','#8c9a5a',12); G.tipo=3; for(var x=-34;x<34;x+=.6) G.quad([x,.2,-3.6],[x,.2,3.8],[x+.6,.2,3.8],[x+.6,.2,-3.6],'#bba982'); G.tipo=0; return esci(G,{cx:0,cz:.2,w:34,el:62,y:0},{raggio:16}); },
  partono:function(){ var G=new S(); prato(G,12,'#b6ab7c','#9c9660',9); G.tipo=3; for(var x=-9;x<9;x+=.5) G.quad([x,.02,.5],[x,.02,2.1],[x+.5,.02,2.1],[x+.5,.02,.5],'#c9b88c'); G.tipo=0;
    PL.carro(G,.6,1.2,0); bue(G,-1.5,1.35,0,'#8a6a4a'); var P=new PL.Penna(G,M0(),10); P.ell(V(.5,1.45,1.2),[.8,.35,.5],'#a07a4a'); P.ell(V(-.1,1.55,1.3),[.35,.3,.3],'#8a6a4a');
    U(G,{x:-3.2,z:.95,ry:0,posa:'passo1',alto:1.76,lancia:null,veste:'#d9c9a3',calzoni:'#7b5a3c',capelli:'#4a3323',scudo:null},{}); U(G,{x:-2.5,z:1.4,ry:0,posa:'passo2',alto:1.66,lunga:1,lancia:null,veste:'#a8402e',manto:'#e8dcc0',mantoLungo:1.2,lunghi:1,capelli:'#5a3a22'},{}); U(G,{x:-2.0,z:.9,ry:0,posa:'passo1',alto:1.15,lancia:null,veste:'#c9a86a',capelli:'#6a4a2a'},{}); U(G,{x:2.7,z:1.0,ry:0,posa:'passo2',alto:1.72,lancia:null,veste:'#8a7a5c',calzoni:'#6a5a40',capelli:'#3a2a20'},{});
    return esci(G,{cx:0,cz:0.35,w:13.5,el:25,y:.9},{raggio:12}); },
  muoiono:function(){ var G=new S(); prato(G,12,'#a9a58a','#8e9070',10); G.tipo=3; for(var x=-9;x<9;x+=.5) G.quad([x,.02,.2],[x,.02,1.8],[x+.5,.02,1.8],[x+.5,.02,.2],'#bfb393'); G.tipo=0;
    B(G,0,.95,1.0,2.0,.12,.7,0,'#8a6238'); var P=new PL.Penna(G,M0(),12); P.pelle([[V(-.95,1.2,1.0),V(0,1,0),V(0,0,1),.08,.3],[V(0,1.2,1.0),V(0,1,0),V(0,0,1),.12,.34],[V(.95,1.2,1.0),V(0,1,0),V(0,0,1),.08,.3]],'#ece4d2',{n:12});
    [[-.8,.55],[-.8,1.45],[.8,.55],[.8,1.45]].forEach(function(q,i){ U(G,{x:q[0],z:q[1],ry:0,posa:i%2?'passo1':'passo2',alto:1.74,lancia:null,veste:'#6a5a46',calzoni:'#4a3a2c',capelli:'#2e2218',scudo:null,ritocca:{Bd:[40,14,70],Bs:[40,14,70]}},{}); });
    U(G,{x:-2.4,z:1.0,ry:0,posa:'passo2',alto:1.64,lunga:1,lancia:null,veste:'#3a3a40',manto:'#2a2a30',mantoLungo:1.5,lunghi:1,capelli:'#3a2a20'},{}); U(G,{x:2.5,z:1.1,ry:0,posa:'passo1',alto:1.74,lancia:null,veste:'#6a5a46',capelli:'#d8d4cc',barba:1,scudo:null},{});
    return esci(G,{cx:0,cz:0.45,w:12.6,el:25,y:.95},{raggio:12}); },
  nonnati:function(){ var G=new S(); prato(G,12,'#b3ab88','#9b9768',11);
    B(G,-1.8,0,-.4,3.2,2.0,2.4,0,'#d9c49a'); G.tetto(-1.8,2.0,-.4,3.5,2.7,.9,0,'#b8683f','#d9c49a',.25); B(G,-1.5,0,.82,.9,1.5,.08,0,'#5e4027'); B(G,-2.4,.8,.82,.55,.55,.06,0,'#4a3320'); B(G,-2.4,.8,.88,.5,.04,.02,0,'#2a1d12'); B(G,-2.4,.8,.88,.04,.5,.02,0,'#2a1d12');
    var P=new PL.Penna(G,M0(),12), k=1.7; B(G,1.2,.3,1.3,1.5,.24,.9,0,'#8a6238'); B(G,1.2,.62,.86,1.5,.5,.07,0,'#9c7344'); B(G,1.2,.62,1.74,1.5,.5,.07,0,'#9c7344'); B(G,.5,.62,1.3,.07,.5,.9,0,'#9c7344'); B(G,1.9,.62,1.3,.07,.5,.9,0,'#9c7344'); P.pelle([[V(1.2,.5,1.3),V(1,0,0),V(0,0,1),.65,.38],[V(1.2,.58,1.3),V(1,0,0),V(0,0,1),.65,.38]],'#f1ead8',{n:10}); B(G,1.2,.06,1.3,1.7,.08,.2,0,'#6e4d2c');
    return esci(G,{cx:-.1,cz:0.15,w:11.1,el:27,y:1.0},{raggio:12}); }
}}; })();
