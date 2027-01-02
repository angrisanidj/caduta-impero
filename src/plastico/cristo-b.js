/* «Il trionfo del Cristianesimo a Roma», quadri nuovi per Blender (2 gennaio 2027; consegna-disegni-residui.md, parte A): n313, n330, v303, v852 (e le gemelle _v).
   Metri; x est, z sud (verso chi guarda quando yaw=0). Quote del Vaticano: 0 = fondo della valle presso il circo; il pavimento della basilica a 7 m.
   FONTI (da src/testi/): pianta di San Pietro dal modello js/monumenti.js (voce pietro: navata 97 m, larga 64, transetto 90 x 18, abside di 9 m, atrio 53 x 62; Alfarano e Frothingham in topografia-fonti.md): cinque navate, 88 colonne di riuso (Frothingham), scala di 35 gradini (Frothingham), fontana nell'atrio sotto un baldacchino, dal 755 con la pigna (topografia-fonti.md);
   cantiere dal 320, uso dal 333 (Krautheimer; altri al 357). Obelisco: monolite di 25,36 m (vatican.va; Platner e Ashby), 69 m a sud dell'asse, 7 a est (modello). Rotonda severiana su podio, di circa 34 m, poi rifatta col tamburo (vaticano-prima-di-costantino.md); seconda rotonda (Onorio) dopo il 400.
   Nel 235 del circo non restava traccia (Liverani 2025): nei quadri NON si disegnano ruderi del circo. Necropoli lungo una via sotto la navata (Turismo Roma): due file; misure e numero: schema. Pendio a nord e a ovest: si', quote: schema. Mura leonine: 848-852, muro pieno di 7-8 m e 2,5 di spessore con torri (Gibson e Ward-Perkins, nel commento di monumenti.js); il giro e' compresso a ovest: schema.
   313: il tempio, l'altare, la casa di culto, le persone e il segno sopra la porta (chi e rho dipinti) sono SCHEMA: nessuna fonte descrive il posto. Nessun animale ucciso.
   SCHEMA anche: orti, case, viottoli, alberi, numero degli operai, forma di gru e ponteggi. */
(function(){ var K=PL.muraKit, D=PL.det, O=PL.opere.cristo; if(!K||!D||!O) return;
var PI=Math.PI, sin=Math.sin, cos=Math.cos, V=PL.v3, dado=PL.dado, S=PL.Solidi, Q=O.quadri, M0=function(){ return new THREE.Matrix4(); };
var POP=[{veste:'#c7a877'},{veste:'#a8553d',manto:'#6d5238'},{veste:'#6f8a86'},{veste:'#d8c9a4',manto:'#8a6a3a'},{veste:'#8c7a4e'},{veste:'#b9a58a',manto:'#7a4f3a'}], DON=[{veste:'#b98a6a',lunga:true,donna:true},{veste:'#7d8f7a',lunga:true,donna:true},{veste:'#d9c8a2',lunga:true,donna:true}], OPE=[{veste:'#c7a877'},{veste:'#a8644a'},{veste:'#6f7f76'},{veste:'#9c8558'},{veste:'#d8c9a4'},{veste:'#8a5a3c'}];
function uo(G,b,x,y,z,ry,posa,o){ return PL.uomo(G,Object.assign({x:x,y:y,z:z,ry:ry,posa:posa,fine:10,alto:1.72},b,o||{})); }
function verso(x0,z0,x1,z1){ return Math.atan2(-(z1-z0),x1-x0); }
function gira(n,yaw){ var c=cos(yaw), s=sin(yaw), i; if(PL.POSTI) PL.POSTI.girati=true; if(PL.POSTI) for(i=n;i<PL.POSTI.length;i++){ var p=PL.POSTI[i].split(','), x=+p[1], z=+p[3]; p[1]=(x*c+z*s).toFixed(3); p[3]=(-x*s+z*c).toFixed(3); p[4]=(+p[4]+yaw*180/PI).toFixed(1); PL.POSTI[i]=p.join(','); } }
function scena(nome,costr,vo,vv,yaw){ function una(v){ var n=PL.POSTI?PL.POSTI.length:0; PL.campo={v:v,r:1000/1500,yaw:yaw,piv:[0,0]}; var G=costr(); PL.campo=null; gira(n,yaw); return K.fine(G,v,1500,1000,yaw,[0,0]); }
  Q[nome]=function(){ return una(vo); }; Q[nome+'_v']=function(){ return una(vv); }; }
/* un arco pieno di buio (finestra o porta) su una faccia: dir 's' guarda +z, 'n' -z, 'e' +x, 'w' -x */
function vano(G,x,y,z,w,h,dir,col,arco){ var t=G.tipo, e=.06, r=arco===false?0:w/2, i, n=8; G.tipo=0; col=col||'#33271f';
  var P=function(u,v){ return dir==='s'?[x+u,v,z+e]:dir==='n'?[x-u,v,z-e]:dir==='e'?[x+e,v,z-u]:[x-e,v,z+u]; };
  G.quad(P(-w/2,y),P(w/2,y),P(w/2,y+h-r),P(-w/2,y+h-r),col);
  if(r) for(i=0;i<n;i++){ var a=i/n*PI, b=(i+1)/n*PI; G.tri(P(0,y+h-r),P(r*cos(a),y+h-r+r*sin(a)),P(r*cos(b),y+h-r+r*sin(b)),col); } G.tipo=t; }

/* ================= 313: i due culti nella stessa piazzetta ================= */
function tempioPic(G,cx){ var t0=G.tipo, MAR='#e4dac6', B=1.7, H=6.4, W=5.3, i, k, s, zF=-1.0;
  G.tipo=1; G.scatola(cx,0,zF-5.6,2*W+.6,B,12.6,0,'#c9bb9d'); G.tipo=8; G.scatola(cx,B-.22,zF-5.6,2*W+1,.24,13,0,MAR); G.scatola(cx,0,zF-5.6,2*W+1,.3,13,0,MAR);
  G.tipo=1; for(i=0;i<8;i++) G.scatola(cx,0,zF+.72+i*.34+.17,2*W-2.4,B-i*.205,.34,0,G.tono('#d2c6ab',.05)); [-1,1].forEach(function(s){ G.scatola(cx+s*(W-.6),0,zF+1.9,1.1,B-.15,2.8,0,'#c9bb9d'); G.tipo=8; G.scatola(cx+s*(W-.6),B-.15,zF+1.9,1.3,.17,3,0,MAR); G.tipo=1; });
  for(i=0;i<4;i++) D.colonna(G,cx-4.35+i*2.9,B,zF,H,.38,MAR,{capo:MAR,n:18}); [-1,1].forEach(function(s){ for(k=1;k<3;k++) D.colonna(G,cx+s*4.35,B,zF-k*2.7,H,.38,MAR,{capo:MAR,n:18}); });
  G.tipo=0; G.pannello([cx-4.4,zF-3.6],[cx+4.4,zF-3.6],B,B+H,[{u:4.4,w:2.3,b:0,h:4.4}],.6,[0,-1],'#d8c8a8'); [-1,1].forEach(function(s){ G.scatola(cx+s*4.1,B,zF-7.9,.6,H,8.2,0,'#d3c3a2'); }); G.scatola(cx,B,zF-11.9,8.8,H,.6,0,'#d3c3a2');
  G.scatola(cx,B,zF-4.6,2.4,4.4,.1,0,'#241c17'); [-1,1].forEach(function(s){ G.tipo=9; G.scatola(cx+s*1.2,B+.04,zF-3.4,.1,4.3,1.0,0,'#8f733f'); });
  G.tipo=8; G.scatola(cx,B+H,zF-5.5,2*W-1.1,.62,12.2,0,MAR); G.scatola(cx,B+H+.62,zF-5.5,2*W-1.0,.5,12.3,0,'#d9cdb6'); G.scatola(cx,B+H+1.12,zF-5.5,2*W-.2,.3,13,0,MAR);
  var ye=B+H+1.42, yc=ye+2.4, fz=zF+.55; G.tipo=8; G.tri([cx-W+.25,ye,fz],[cx+W-.25,ye,fz],[cx,yc-.22,fz],'#d6cab2'); [-1,1].forEach(function(s){ var l=Math.hypot(W,yc-ye); G.geo(new THREE.BoxGeometry(l,.28,.7),new THREE.Matrix4().makeTranslation(cx+s*W/2,(ye+yc)/2,fz+.2).multiply(new THREE.Matrix4().makeRotationZ(-s*Math.atan2(yc-ye,W))),MAR); });
  G.tipo=4; G.quad([cx-W-.15,ye+.14,zF+.95],[cx,yc+.16,zF+.95],[cx,yc+.16,zF-12.4],[cx-W-.15,ye+.14,zF-12.4],'#b8623c').quad([cx,yc+.16,zF+.95],[cx+W+.15,ye+.14,zF+.95],[cx+W+.15,ye+.14,zF-12.4],[cx,yc+.16,zF-12.4],'#b8623c');
  G.tipo=t0; }
/* altare acceso: la brace e la legna, la fiamma la mette la resa (PL.FUOCHI) */
function altareAcceso(G,x,z){ var t=G.tipo, R=dado(313), i, P=new PL.Penna(G,M0(),8); G.tipo=8; G.scatola(x,0,z,1.5,.16,1.35,0,'#d4c8b0'); G.scatola(x,.16,z,1.36,.16,1.05,0,'#ddd2bb'); G.scatola(x,.32,z,1.2,.6,.9,0,'#e2d8c3'); G.scatola(x,.92,z,1.44,.13,1.08,0,'#ddd2bb');
  [-1,1].forEach(function(s){ G.geo(new THREE.CylinderGeometry(.08,.08,1.06,10),new THREE.Matrix4().makeTranslation(x+s*.62,1.12,z).multiply(new THREE.Matrix4().makeRotationX(PI/2)),'#ddd2bb'); });
  G.tipo=0; for(i=0;i<26;i++){ var a=R()*6.28, r=Math.sqrt(R())*.40, br=i%2; G.scatola(x-.28+cos(a)*r,1.05+R()*.04,z+sin(a)*r,.09,.05,.08,R()*3,br?'#d8551c':'#2c221d'); } G.tipo=6; for(i=0;i<6;i++){ var b=i*1.05; P.arto(V(x-.28+cos(b)*.40,1.08,z+sin(b)*.40),V(x-.28-cos(b)*.06,1.42,z-sin(b)*.06),.05,.035,'#4a3626'); }
  (PL.FUOCHI=PL.FUOCHI||[]).push(['f',x-.28,1.22,z,.9]); G.tipo=t; }
/* la casa di culto: come una casa grande, due piani, porta larga spalancata e il tetto col timpano sulla strada */
function casaCulto(G,cx){ var t0=G.tipo, W=10.6, H=7.0, zF=-2, Z1=-15.6, IN='#d9b98c', MU='#d9c3a0', i, s;
  var fin=[1.6,3.6,7.0,9.0].map(function(u){ return {u:u,w:1.0,b:4.9,h:1.35,arco:true}; }).concat([{u:1.6,w:1.0,b:1.5,h:1.3},{u:9.0,w:1.0,b:1.5,h:1.3}]);
  G.tipo=0; G.pannello([cx-W/2,zF],[cx+W/2,zF],0,H,[{u:W/2,w:3.0,b:0,h:4.1,arco:true}].concat(fin),.55,[0,-1],MU,null);
  G.scatola(cx-W/2+.28,0,(zF+Z1)/2-.28,.55,H,zF-Z1-.55,0,MU); G.scatola(cx+W/2-.28,0,(zF+Z1)/2-.28,.55,H,zF-Z1-.55,0,MU); G.scatola(cx,0,Z1,W,H,.55,0,MU);
  [-1,1].forEach(function(s){ G.scatola(cx+s*3.65,0,zF+.04,3.38,.75,.1,0,'#a8553f'); }); /* lo zoccolo si ferma agli stipiti: la porta resta aperta */
  /* l'interno: pavimento, parete di fondo, panche, la tavola */ G.tipo=1; G.scatola(cx,.0,(zF+Z1)/2,W-1.1,.14,zF-Z1-1,0,'#b7a480'); G.tipo=0; G.scatola(cx,0,-9.8,W-1.1,H-.3,.2,0,IN); G.tipo=6; [-1,1].forEach(function(s){ G.scatola(cx+s*3.4,.14,-6,.4,.45,4.5,0,'#6d4a2c'); });
  vano(G,cx-3.3,2.6,-9.68,1.0,1.4,'s'); vano(G,cx+3.3,2.6,-9.68,1.0,1.4,'s');
  /* la porta: stipiti, l'arco di mattoni continuo, i battenti aperti verso fuori */ G.tipo=2; for(i=0;i<14;i++){ var a=i/14*PI, b=(i+1)/14*PI, ci=i%2?'#a9684a':'#9a5a40', P=function(an,r,dz){ return [cx+cos(an)*r,2.6+sin(an)*r,zF+dz]; };
    G.quad(P(a,1.5,.16),P(a,1.96,.16),P(b,1.96,.16),P(b,1.5,.16),ci).quad(P(a,1.96,.16),P(a,1.96,-.02),P(b,1.96,-.02),P(b,1.96,.16),ci).quad(P(b,1.5,.16),P(b,1.5,-.02),P(a,1.5,-.02),P(a,1.5,.16),ci); }
  [-1,1].forEach(function(s){ G.scatola(cx+s*1.73,0,zF+.06,.46,2.6,.2,0,'#a9684a'); });
  G.tipo=6; [-1,1].forEach(function(s){ G.geo(new THREE.BoxGeometry(.1,2.6,1.4),new THREE.Matrix4().makeTranslation(cx+s*1.55,1.3,zF+.72).multiply(new THREE.Matrix4().makeRotationY(s*.14)),'#6d4d30'); });
  /* il chi e rho dipinto in rosso sopra l'arco (SCHEMA) */ G.tipo=0; G.scatola(cx,5.1,zF+.04,.10,1.1,.05,0,'#9c2f22'); [-1,1].forEach(function(s){ G.geo(new THREE.BoxGeometry(.10,1.0,.05),new THREE.Matrix4().makeTranslation(cx,5.62,zF+.06).multiply(new THREE.Matrix4().makeRotationZ(s*.75)),'#9c2f22'); }); G.geo(new THREE.TorusGeometry(.17,.045,6,12,PI),new THREE.Matrix4().makeTranslation(cx+.03,6.03,zF+.07).multiply(new THREE.Matrix4().makeRotationZ(-PI/2)),'#9c2f22');
  /* finestre: cornici e imposte */ G.tipo=8; fin.forEach(function(f){ G.scatola(cx-W/2+f.u,f.b-.1,zF+.08,1.3,.1,.2,0,'#e0d6c1'); }); G.tipo=0; fin.forEach(function(f){ vano(G,cx-W/2+f.u,f.b,zF-.42,f.w,f.h,'s','#3a2d23',!!f.arco); });
  G.tetto(cx,H,(zF+Z1)/2-.1,zF-Z1+.2,W,2.6,PI/2,'#b8623c',MU,.55);
  /* due gradini */ G.tipo=1; G.scatola(cx,0,zF+.55,4.2,.2,1.1,0,'#cfc2a6'); G.scatola(cx,0,zF+1.25,4.8,.1,.5,0,'#c4b698'); G.tipo=t0; }
function n313(){ var G=new S(), i, t, R=dado(313);
  G.tipo=1; G.scatola(0,-1,-12,130,1,110,0,'#b3a78f'); G.tipo=15; G.scatola(0,0,13.5,44,.03,25,0,'#8f877a'); G.scatola(0,0,-12,3.8,.035,26,0,'#8f877a'); G.tipo=t;
  tempioPic(G,-8.2); casaCulto(G,8.0); altareAcceso(G,-8.2,6.4);
  [[-21,-8,10,12,8.5],[21.5,-9,11,13,9.5],[-17,-24,12,11,10],[-4.6,-24,6,9,8],[4.8,-25,7,9,9.5],[17,-26,12,11,8],[-5,-40,11,10,11],[9,-40,12,10,9],[27,8,8,10,6.5],[-27,8,8,10,6.5]].forEach(function(q,k){ D.casa(G,{x:q[0],z:q[1],sx:q[2],sz:q[3],h:q[4],seme:313+k*11,fronte:q[0]<-18?1:q[0]>18?3:0}); });
  G.tipo=0; G.scatola(-14.9,0,-3,2.7,2.2,.4,0,'#c9ad86'); G.tipo=8; G.scatola(-14.9,2.2,-3,2.8,.14,.52,0,'#d8ccb2'); /* muro d'orto visto di fronte, coi cipressi dietro */ D.albero(G,-14.8,0,-6,5.5,'cipresso',11); D.albero(G,-15.2,0,-10,6,'cipresso',12); D.albero(G,15.6,0,-2.4,5.8,'fico',13); D.albero(G,.8,0,-19,6.5,'leccio',14);
  /* il culto antico: il sacerdote che versa (il braccio teso a 36 cm avanti e 34 a destra, quota 1,22), la coppa e il filo di vino sulla brace */
  var px=-9.18, pz=6.1; uo(G,{veste:'#efe7d6',toga:true,manto:'#efe7d6'},px,0,pz,0,'parla',{alto:1.72,vera:'senatore1'}); var P=new PL.Penna(G,M0(),10), tp=G.tipo; G.tipo=9; G.cilindro(px+.38,1.215,pz+.34,.05,.035,'#a9803a',12,.10); G.tipo=0; P.arto(V(px+.46,1.245,pz+.32),V(px+.52,1.06,pz+.30),.012,.007,'#7a2430'); G.tipo=tp;
  [[-11.4,6.0,3,0],[-11.9,8.1,'d0'],[-6.0,8.9,1],[-5.2,6.2,4],[-10.2,9.4,'d2'],[-5.4,10.4,2]].forEach(function(q){ var d=typeof q[2]==='string'; uo(G,d?DON[+q[2][1]]:POP[q[2]],q[0],0,q[1],verso(q[0],q[1],-8.2,6.4),'fermo',{alto:d?1.62:1.74}); });
  uo(G,POP[1],-7.6,1.7,-1.8,-PI/2,'fermo');
  /* la casa di culto: la gente entra in fila, qualcuno accoglie sulla porta, due gia' dentro */
  [[8.0,-1.2,'d1','passo1'],[8.6,.9,0,'passo2'],[7.3,2.4,'d0','passo1'],[8.4,3.9,2,'passo1'],[7.5,5.4,4,'passo2'],[9.0,6.6,'d2','passo2'],[7.9,8.2,3,'passo1'],[10.6,7.4,5,'passo1'],[5.8,8.6,1,'passo2']].forEach(function(q){ var d=typeof q[2]==='string'; uo(G,d?DON[+q[2][1]]:POP[q[2]],q[0],q[1]<-.8?.2:q[1]<1.5?.1:0,q[1],verso(q[0],q[1],8,q[1]>1?-1:-6),q[3],{alto:d?1.62:1.74}); });
  uo(G,{veste:'#eee6d4',manto:'#6b432c'},5.9,.1,-1.0,-PI*.32,'parla',{alto:1.76}); uo(G,POP[4],7.2,.14,-3.6,PI*.5,'passo1'); uo(G,DON[1],9.0,.14,-3.9,PI*.6,'passo1',{alto:1.62});
  uo(G,POP[0],13.4,0,4.6,verso(13.4,4.6,11,6),'parla'); uo(G,DON[0],12.2,0,5.4,verso(12.2,5.4,13.4,4.6),'fermo',{alto:1.62}); uo(G,POP[2],1.2,0,-5,PI*.5,'passo1'); uo(G,POP[5],-.6,0,3.4,.2,'passo2');
  G.tipo=0; return G; }
scena('n313',n313,{cx:.3,cz:.1,w:32,el:17,y:6.2},{cx:.1,cz:0,w:29.4,el:17,y:6.35},0);

/* ================= il Vaticano: terreno, strada, obelisco (comune a n330, v303, v852) ================= */
var FL=7, GIRO=-.38;
function liscio(a){ a=a<0?0:a>1?1:a; return a*a*(3-2*a); }
function hT(x,z){ var h=Math.max(0,10-z)*.11; h+=liscio((-x-90)/120)*14+liscio((-z-110)/100)*13; h+=(sin(x*.031+z*.017)+sin(x*.013-z*.041))*1.4*liscio((Math.max(-z-55,-x-85))/60); var w=liscio((x-85)/20)*liscio((150-x)/12)*liscio((40-Math.abs(z))/12); return h*(1-w)+1.1*w; }
/* la spianata del cantiere e della basilica: sotto la pianta non si disegna il pendio piu' alto del pavimento */
function terreno(G,piatto){ var t=G.tipo, i, j, X0=-340, X1=330, Z0=-330, Z1=190, st=7, h=function(x,z){ var v=hT(x,z); if(piatto&&x>-70&&x<62&&z>-52&&z<50) v=Math.min(v,FL-.6); return v; }, R=dado(12);
  G.tipo=3; for(i=X0;i<X1;i+=st) for(j=Z0;j<Z1;j+=st){ var x=i+st/2, z=j+st/2, n=sin(x*.07)*sin(z*.09)+sin((x+z)*.031), c=n>.5?'#8f9458':n<-.5?'#a89a6a':'#9d9a62'; if(x<-105||z<-105) c=n>.2?'#717c45':'#858a51';
    var A=[i,h(i,j),j], B=[i,h(i,j+st),j+st], C=[i+st,h(i+st,j+st),j+st], E=[i+st,h(i+st,j),j]; G.tri(A,B,C,c).tri(A,C,E,c); }
  G.tipo=t; }
function stradaE(G,x0,x1,z,w,col){ var t=G.tipo, x; G.tipo=15; for(x=x0;x<x1;x+=6){ var x2=Math.min(x1,x+6), a=hT(x,z)+.12, b=hT(x2,z)+.12; G.quad([x,a,z-w/2],[x,a,z+w/2],[x2,b,z+w/2],[x2,b,z-w/2],col||'#8a8276'); } G.tipo=t; }
function obelisco(G){ var x=7, z=69, y=hT(x,z), t=G.tipo; G.tipo=8; G.scatola(x,y-.2,z,7,1.1,7,0,'#d8ceb8'); G.scatola(x,y+.9,z,5.6,1.4,5.6,0,'#ddd2bb'); G.scatola(x,y+2.3,z,4.6,.5,4.6,0,'#d8ceb8'); G.scatola(x,y+2.8,z,4.0,.4,4.0,0,'#d8ceb8');
  G.tipo=7; G.cilindro(x,y+3.2,z,2.05,22.9,'#a8705c',4,1.24); G.cilindro(x,y+26.1,z,1.28,2.45,'#b07a64',4,0); G.tipo=9; G.cilindro(x,y+28.5,z,.25,.5,'#b48a3c',8,.25); G.tipo=t; }
/* la rotonda: fase 1 su podio, senza tamburo (severiana); fase 2 col tamburo finestrato */
function rotonda(G,x,z,fase){ var y=hT(x,z), t=G.tipo, k; G.tipo=2;
  if(fase===1){ G.cilindro(x,y-.3,z,17.6,2.8,'#a97453',32); G.tipo=8; G.cilindro(x,y+2.5,z,18,.6,'#d8ccb2',32); G.tipo=2; G.cilindro(x,y+3.1,z,16.4,11.5,'#b07a58',32); G.tipo=8; G.cilindro(x,y+14.6,z,16.9,.8,'#d8ccb2',32); G.tipo=0; cupola(G,x,y+15.4,z,15.4,6.5,'#b58a6a'); G.tipo=0; vano(G,x,y+3.1,z-16.3,3.6,6.2,'n'); G.tipo=t; return; }
  G.cilindro(x,y-.3,z,14.85,FL+5.4,'#a97453',32); G.tipo=8; G.cilindro(x,y+FL+5.1,z,15.2,.5,'#d8ccb2',32); G.tipo=2; G.cilindro(x,y+FL+5.6,z,11.6,9,'#b07a58',28); G.tipo=0; cupola(G,x,y+FL+14.6,z,11.9,5,'#b58a6a');
  for(k=0;k<8;k++){ var a=k*PI/4+PI/8, dx=cos(a), dz=sin(a), t2=G.tipo; G.tipo=0; G.scatola(x+dx*11.55,y+FL+7.6,z+dz*11.55,2.2,3.8,.35,PI/2-a,'#33271f'); G.tipo=t2; } G.tipo=t; }
function cupola(G,x,y,z,r,h,col){ var n=48, m=10, i, j; for(j=0;j<m;j++){ var a=j/m*PI/2, b=(j+1)/m*PI/2; for(i=0;i<n;i++){ var u=i/n*2*PI, w=(i+1)/n*2*PI, P=function(an,q){ return [x+cos(q)*r*cos(an),y+h*sin(an),z+sin(q)*r*cos(an)]; }; G.quad(P(a,u),P(b,u),P(b,w),P(a,w),col); } } }
/* gli alberi e le macchie dei colli: uguali nei tre quadri (seme fisso), fuori dalle mura e dalla spianata */
function colli(G){ var R=dado(71), i; for(i=0;i<900;i++){ var x=-280+R()*500, z=-250+R()*330; var q=R(); if(!(z<-82||x<-118)) continue; if(z>-70&&x>-118) continue; if(Math.abs(z+112)<9&&x>-90) continue; if(x<-100&&x>-148&&z>-96) continue; if(x<-78&&x>-122&&z<-78&&z>-120) continue; D.albero(G,x,hT(x,z)-.3,z,5+R()*5,q<.22?'cipresso':q<.5?'pino':q<.7?'olivo':'leccio',i+5); }
  for(i=0;i<140;i++){ var x2=-70+R()*300, z2=92+R()*90; D.albero(G,x2,hT(x2,z2)-.2,z2,4+R()*5,R()<.4?'olivo':R()<.7?'pino':'leccio',i+900); } }
function comune(G,piatto){ terreno(G,piatto); stradaE(G,124,300,0,6.5); obelisco(G); colli(G); }
function casette(G,lista,seme){ lista.forEach(function(q,k){ D.casa(G,{x:q[0],y:hT(q[0],q[1])-.4,z:q[1],sx:q[2],sz:q[3],h:q[4],ry:q[5]||0,fronte:q[6]||0,seme:seme+k*13,lod:1}); }); }
/* un sepolcro a camera: mattoni, cornice, porta sulla via (dir 1 = porta a sud); copertura a falde, a terrazza o a botte, a volte un timpano sulla fronte (forme e misure: SCHEMA) */
function sepolcro(G,x,z,w,d,h,dir,k){ var y=hT(x,z)-.4, t=G.tipo, co=['#b1785a','#a96f52','#c08a66','#c9a684','#b88a6c'][k%5], q=(k*7+3)%10, i, n=8, top=y+h+.3, zf=z+dir*d/2; G.tipo=2; G.scatola(x,y,z,w,h,d,0,co); G.tipo=8; G.scatola(x,y+h,z,w+.35,.3,d+.35,0,'#e0d6c1');
  if(q<3) G.tetto(x,top,z,d,w,w*.18,PI/2,['#a9623f','#9a6a4c','#b8623c'][k%3],co,.25);
  else if(q<7){ G.tipo=2; [-1,1].forEach(function(s){ G.scatola(x+s*(w/2-.14),top,z,.28,.55,d,0,co); G.scatola(x,top,z+s*(d/2-.14),w-.56,.55,.28,0,co); }); G.tipo=7; G.scatola(x,top,z,w-.5,.06,d-.5,0,'#b9a68a'); }
  else { var r=w/2, al=w*.3, P=function(a,zz){ return [x+cos(a)*r,top+sin(a)*al,zz]; }; G.tipo=0; for(i=0;i<n;i++){ var a=i/n*PI, b=(i+1)/n*PI; G.quad(P(a,z+d/2),P(a,z-d/2),P(b,z-d/2),P(b,z+d/2),'#bfa084'); G.tri([x,top,z+d/2],P(a,z+d/2),P(b,z+d/2),co); G.tri([x,top,z-d/2],P(b,z-d/2),P(a,z-d/2),co); } }
  vano(G,x,y+.4,zf,Math.min(1.5,w*.28),Math.min(h*.6,2.6),dir>0?'s':'n',null,false); G.tipo=8; G.scatola(x,y+.4+Math.min(h*.6,2.6)+.1,zf+dir*.06,Math.min(2.4,w*.4),.3,.12,0,'#e6ddc8');
  if(k%4===1&&q>=3){ G.tipo=8; var yt=y+h+.86, hw=w*.36, A=[x-hw*dir,yt,zf], B=[x+hw*dir,yt,zf], C=[x,yt+w*.16,zf]; G.tri(A,B,C,'#ded2ba'); }
  G.tipo=t; }

/* ---- la basilica finita ---- */
var TRAV='#d9cdb4', MUR='#c08a66', MUR2='#b88260', TEG='#b8623c', BRONZO='#9a7a3c';
function falda(G,x0,x1,zo,yo,zi,yi,col){ var s=zo>zi?1:-1, t=G.tipo; G.tipo=4; if(s>0) G.quad([x0,yo,zo],[x1,yo,zo],[x1,yi,zi],[x0,yi,zi],col); else G.quad([x1,yo,zo],[x0,yo,zo],[x0,yi,zi],[x1,yi,zi],col); G.tipo=t; }
function basilica(G){ var t=G.tipo, i, s, F=FL;
  /* il basamento: la spianata murata, alta 7 m sul fondo della valle */
  G.tipo=7; G.scatola(9.5,-.5,0,97.5,F+.5,66,0,'#b7a283'); G.scatola(-48.5,-.5,0,20,F+.5,92,0,'#b7a283'); G.scatola(84.5,-.5,0,53.5,F+.5,64,0,'#b7a283'); G.cilindro(-58,-.5,0,10.2,F+.5,'#b7a283',20);
  G.tipo=8; G.scatola(9.5,F-.35,0,98,.4,66.6,0,'#d8ccb2'); G.scatola(84.5,F-.35,0,54,.4,64.6,0,'#d8ccb2');
  /* navata centrale: muri alti con undici finestre per lato, facciata a timpano, tetto di tegole di bronzo */
  var finN=[]; for(i=0;i<11;i++) finN.push(-39.5+97*(i+.5)/11);
  G.tipo=2; [-1,1].forEach(function(s){ G.scatola(9,F+14,s*12,97,19,1.2,0,MUR); }); G.tipo=0; [-1,1].forEach(function(s){ finN.forEach(function(x){ vano(G,x,F+23.6,s*12.6,3.2,4.9,s>0?'s':'n'); }); });
  G.tipo=8; [-1,1].forEach(function(s){ G.scatola(9,F+32.6,s*12.15,97.4,.6,1.5,0,'#e0d6c1'); });
  G.tetto(9,F+33,0,97,25.2,7.5,0,BRONZO,null,.7); var tp=G.tipo; G.tipo=9; var yk=F+33; [-1,1].forEach(function(s){ G.quad(s>0?[-39.7,yk-.25,s*13.35]:[57.7,yk-.25,s*13.35],s>0?[57.7,yk-.25,s*13.35]:[-39.7,yk-.25,s*13.35],s>0?[57.7,yk+7.6,0]:[-39.7,yk+7.6,0],s>0?[-39.7,yk+7.6,0]:[57.7,yk+7.6,0],BRONZO); }); G.tipo=tp;
  for(i=0;i<40;i++){ var x=-39+i*2.45; [-1,1].forEach(function(s){ G.tipo=9; G.geo(new THREE.BoxGeometry(.25,.12,15.3),new THREE.Matrix4().makeTranslation(x,F+33+3.72,s*6.7).multiply(new THREE.Matrix4().makeRotationX(s*Math.atan2(7.85,13.35))),'#806330'); }); }
  /* facciata a est */ G.tipo=0; G.pannello([56.6,12.6],[56.6,-12.6],F,F+33,[{u:12.6,w:5,b:0,h:10,arco:true},{u:4.6,w:3.4,b:0,h:8.4,arco:true},{u:20.6,w:3.4,b:0,h:8.4,arco:true},{u:6,w:3,b:17,h:5,arco:true},{u:12.6,w:3,b:17,h:5,arco:true},{u:19.2,w:3,b:17,h:5,arco:true},{u:6,w:3,b:25,h:5,arco:true},{u:12.6,w:3,b:25,h:5,arco:true},{u:19.2,w:3,b:25,h:5,arco:true}],1.2,[1,0],'#d4b48c',null);
  G.tipo=0; G.scatola(57.25,F,0,.15,32,24,0,'#2d241d'); G.tri([57.8,F+33,12.6],[57.8,F+33,-12.6],[57.8,F+40.3,0],'#d4b48c'); G.tri([-39.5,F+33,-12.6],[-39.5,F+33,12.6],[-39.5,F+40.3,0],'#c89a74');
  /* navatelle: interne (muro fino a 19,5) ed esterne (14), tetti a una falda */
  [-1,1].forEach(function(s){ var j; G.tipo=2; G.scatola(9,F,s*22,97,19.5,.9,0,MUR2); G.scatola(9,F,s*31.5,97,14,1.1,0,MUR);
    falda(G,-39.5,57.8,s*22.9,F+19.5,s*12.4,F+22.6,TEG); falda(G,-39.5,57.8,s*33,F+13.8,s*22,F+17.4,TEG);
    G.tipo=0; finN.forEach(function(x){ vano(G,x,F+6.5,s*32.05,3,5,s>0?'s':'n'); vano(G,x,F+17.6,s*22.45,1.6,1.5,s>0?'s':'n'); });
    G.tipo=8; G.scatola(9,F+13.5,s*31.7,97.3,.5,1.3,0,'#e0d6c1');
    /* i triangoli sotto le falde, ai capi est: il tetto chiude */ G.tipo=2; [[12,22.9,19.5,22.75],[22,32.2,14,17.4]].forEach(function(q){ var a=[57.8,F+q[2],s*q[1]], b=[57.8,F+q[2],s*q[0]], c=[57.8,F+q[3],s*q[0]]; if(s>0) G.tri(a,b,c,'#c49a76'); else G.tri(b,a,c,'#c49a76'); G.quad(s>0?[57.2,F+q[2],s*q[1]]:[57.2,F+q[3],s*q[0]],s>0?[57.8,F+q[2],s*q[1]]:[57.8,F+q[3],s*q[0]],s>0?[57.8,F+q[3],s*q[0]]:[57.8,F+q[2],s*q[1]],s>0?[57.2,F+q[3],s*q[0]]:[57.2,F+q[2],s*q[1]],'#c49a76'); });
    /* i capi a est delle navatelle */ G.tipo=2; G.scatola(57.2,F,s*17,1.2,19.5,10,0,'#c49a76'); G.scatola(57.2,F,s*27,1.2,14,10,0,'#c49a76'); G.tipo=0; vano(G,57.8,F,s*17,3,7,'e'); vano(G,57.8,F,s*27,2.8,6,'e'); vano(G,57.8,F+10,s*17,2.4,4,'e'); });
  /* il transetto, sporgente, e l'abside a ovest */
  G.tipo=2; G.scatola(-48.5,F,0,18,30,90,0,MUR); G.tetto(-48.5,F+30,0,90,18,6,PI/2,TEG,'#c08a66',.6); G.tipo=0; [-1,1].forEach(function(s){ [-53,-48.5,-44].forEach(function(x){ vano(G,x,F+16,s*45,2.6,5.5,s>0?'s':'n'); vano(G,x,F+5,s*45,2.4,4.5,s>0?'s':'n'); }); [20,28,36].forEach(function(z){ vano(G,-39.5,F+23,s*z,2.6,4.5,'e'); vano(G,-57.5,F+16,s*z,2.6,5.5,'w'); }); });
  G.tipo=2; G.cilindro(-57.6,F,0,9.4,23,MUR2,20); G.tipo=4; G.cilindro(-57.6,F+23,0,10,6,TEG,20,0);
  G.tipo=t; atrio(G); }
var RS=(FL-1.1)/35;
function atrio(G){ var t=G.tipo, i, s, F=FL;
  G.tipo=2; [-1,1].forEach(function(s){ G.scatola(84.2,F,s*30.6,53,9,.9,0,MUR); }); G.tipo=0; [-1,1].forEach(function(s){ for(i=0;i<8;i++) vano(G,62+i*6.2,F+3,s*31.05,1.5,2.4,s>0?'s':'n'); });
  /* portici sui quattro lati: colonne e tetto a una falda */
  var CC=['#d8cfbd','#b9a79c','#9fa79a','#d8cfbd','#c3a59a']; for(i=0;i<12;i++){ var x=60.5+i*4.3; [-1,1].forEach(function(s){ D.colonna(G,x,F,s*24,5.4,.42,CC[(i+(s>0?2:0))%5],{n:10}); }); } for(i=1;i<11;i++){ var z=-24+i*4.36; D.colonna(G,60.5,F,z,5.4,.42,CC[i%5],{n:10}); D.colonna(G,107.8,F,z,5.4,.42,CC[(i+3)%5],{n:10}); }
  G.tipo=8; [-1,1].forEach(function(s){ G.scatola(84.2,F+5.4,s*24,48.5,.6,.9,0,'#e0d6c1'); }); G.scatola(60.5,F+5.4,0,.9,.6,48,0,'#e0d6c1'); G.scatola(107.8,F+5.4,0,.9,.6,48,0,'#e0d6c1');
  [-1,1].forEach(function(s){ falda(G,58.2,110.5,s*30.2,F+8.8,s*23.5,F+6.2,TEG); }); G.tipo=4; G.quad([58,F+8.6,-30],[58,F+8.6,30],[61,F+6.2,23.5],[61,F+6.2,-23.5],TEG); G.quad([107.3,F+6.2,-23.5],[107.3,F+6.2,23.5],[110.6,F+8.8,30],[110.6,F+8.8,-30],TEG);
  /* il corpo d'ingresso con tre porte */ G.tipo=0; G.pannello([109.8,14],[109.8,-14],F,F+13,[{u:14,w:4,b:0,h:7,arco:true},{u:7,w:3,b:0,h:5.6,arco:true},{u:21,w:3,b:0,h:5.6,arco:true},{u:7,w:1.8,b:8.4,h:2.8,arco:true},{u:14,w:1.8,b:8.4,h:2.8,arco:true},{u:21,w:1.8,b:8.4,h:2.8,arco:true}],1.6,[1,0],'#d4b48c',null); G.tipo=4; G.tetto(110.6,F+13,0,28,4,2.6,PI/2,TEG,'#d4b48c',.6);
  G.tipo=2; [-1,1].forEach(function(s){ G.scatola(110.6,F,s*22.4,1.6,9,16.6,0,MUR); }); G.tipo=0; [-1,1].forEach(function(s){ [18,24,28].forEach(function(z){ vano(G,111.4,F+3,s*z,1.5,2.6,'e'); }); });
  /* il campanile di Stefano II accanto all'ingresso (forma: schema) */ G.tipo=2; G.scatola(113,-.4,25.5,9,F+24,9,0,'#b47a58'); G.tipo=8; [F+10.5,F+16,F+23.4].forEach(function(y){ G.scatola(113,y,25.5,9.6,.5,9.6,0,'#e0d6c1'); }); G.tipo=0; [F+11.8,F+17.6].forEach(function(y){ [-1.8,1.8].forEach(function(u){ vano(G,113+u,y,30,2,3.6,'s'); vano(G,117.5,y,25.5+u,2,3.6,'e'); }); }); G.tipo=4; G.cilindro(113,F+23.9,25.5,6.6,5,TEG,4,0);
  /* la fontana: vasca, otto colonne, baldacchino di bronzo e la pigna */ G.tipo=8; G.cilindro(84,F,0,4.6,1.1,'#ded4bf',16); G.tipo=5; G.cilindro(84,F+1.1,0,4.2,.05,'#4f7a86',16); G.tipo=8; for(i=0;i<8;i++){ var a=i*PI/4; G.cilindro(84+cos(a)*4,F,sin(a)*4,.34,6,'#c3a59a',8); } G.tipo=9; G.cilindro(84,F+6,0,5,.5,BRONZO,16); G.cilindro(84,F+6.5,0,4.9,2.4,'#8a6e38',16,.4); G.cilindro(84,F+1.1,0,.9,.6,'#6d5a34',10); G.cilindro(84,F+1.7,0,1.2,1.2,'#6d6038',12,.8); G.cilindro(84,F+2.9,0,.8,1.4,'#6d6038',12,0);
  /* la scala: trentacinque gradini fino alla strada */ G.tipo=1; for(i=0;i<35;i++) G.scatola(111.4+i*.36+.18,-.5,0,.36,F+.5-(i+1)*RS+.02,41,0,G.tono('#d5c9ae',.05)); G.tipo=t; }
/* le mura leonine: muro merlato che segue il suolo, torri rettangolari e due torri tonde agli angoli del colle (posto compresso: schema) */
var LEO=[[300,-106],[150,-110],[60,-112],[-30,-118],[-84,-112],[-112,-86],[-130,-46],[-138,8],[-134,62],[-112,112],[-80,160]];
function mura(G){ var t=G.tipo, i, k; for(i=0;i<LEO.length-1;i++){ var a=LEO[i], b=LEO[i+1], L=Math.hypot(b[0]-a[0],b[1]-a[1]), n=Math.ceil(L/4), ry=Math.atan2(-(b[1]-a[1]),b[0]-a[0]);
    for(k=0;k<n;k++){ var f=(k+.5)/n, x=a[0]+(b[0]-a[0])*f, z=a[1]+(b[1]-a[1])*f, y=hT(x,z)-1.5; G.tipo=2; G.scatola(x,y,z,L/n+.1,9,2.6,ry,G.tono('#c39d80',.05)); G.tipo=0; var dx=cos(ry), dz=-sin(ry); [-1,1].forEach(function(s){ G.scatola(x+dx*s*L/n*.25,y+9,z+dz*s*L/n*.25,L/n*.27,1.1,2.7,ry,'#c9a88c'); }); }
    var m=Math.max(1,Math.round(L/70)); for(k=(i%2?0:0);k<m;k++){ var g=(k+.5)/m, tx=a[0]+(b[0]-a[0])*g, tz=a[1]+(b[1]-a[1])*g, ty=hT(tx,tz)-2; G.tipo=2; G.scatola(tx,ty,tz,7,14,6,ry,'#b98f72'); G.tipo=4; G.cilindro(tx,ty+14,tz,5.2,3,TEG,4,0); vano(G,tx,ty+10,tz+3.4,1.6,2.4,'s'); } }
  [[-84,-112],[-130,-46]].forEach(function(q){ var y=hT(q[0],q[1])-2; G.tipo=2; G.cilindro(q[0],y,q[1],7,16,'#bd9376',18); G.tipo=4; G.cilindro(q[0],y+16,q[1],7.6,4.5,TEG,18,0); }); G.tipo=t; }

/* ---- 303: prima della basilica ---- */
/* il recinto sepolcrale con l'ara, il sepolcro a terrazza, la stele e il sarcofago: forme e misure sono SCHEMA */
function recinto(G,x,z,w,d,k){ var y=hT(x,z)-.4, t=G.tipo; G.tipo=7; [-1,1].forEach(function(s){ G.scatola(x+s*(w/2-.2),y,z,.4,2,d,0,'#c4b291'); G.scatola(x,y,z+s*(d/2-.2),w,2,.4,0,'#c4b291'); }); G.tipo=8; G.scatola(x,y,z,1.2,1.9,1,0,'#e0d6c1'); G.scatola(x,y+1.9,z,1.5,.3,1.3,0,'#ded2ba'); G.tipo=t; }
function terrazza(G,x,z,w,d,h,dir,k){ var y=hT(x,z)-.4, t=G.tipo; G.tipo=2; G.scatola(x,y,z,w,h,d,0,['#c9a07c','#b1785a','#d3b490'][k%3]); G.tipo=8; G.scatola(x,y+h,z,w+.3,.3,d+.3,0,'#e0d6c1'); G.tipo=7; [-1,1].forEach(function(s){ G.scatola(x+s*(w/2-.15),y+h+.3,z,.3,.5,d,0,'#d0c2a4'); G.scatola(x,y+h+.3,z+s*(d/2-.15),w,.5,.3,0,'#d0c2a4'); }); vano(G,x,y+.4,z+dir*d/2,w*.3,Math.min(h*.6,2.6),dir>0?'s':'n',null,false); G.tipo=t; }
function stele(G,x,z,R){ var y=hT(x,z)-.15, t=G.tipo, k=R(); G.tipo=8; if(k<.6){ var h=.9+R()*.8; G.scatola(x,y,z,.65,h,.24,(R()-.5)*.4,G.tono('#ded4bf',.1)); G.tri([x-.32,y+h,z+.12],[x+.32,y+h,z+.12],[x,y+h+.35,z+.12],'#ded4bf'); } else { G.scatola(x,y,z,2.3,.75,1,(R()-.5)*.6,G.tono('#d4cab6',.08)); G.scatola(x,y+.75,z,2.45,.25,1.1,0,'#c9bda4'); } G.tipo=t; }
function schiera(G,x0,x1,z,dir,R,h0,vh){ var x=x0, i=Math.round(Math.abs(x0*3+z)); vh=vh==null?3:vh; while(x<x1){ var w=3.4+R()*4.4, d=4.2+R()*2.6, h=h0+R()*vh, q=R(), zz=z-dir*R()*1.5; if(q<.2) recinto(G,x+w/2,zz,w,d,i); else if(q<.3) terrazza(G,x+w/2,zz,w,d,h*.7,dir,i); else sepolcro(G,x+w/2,zz,w,d,h,dir,i); if(R()<.18) D.albero(G,x+w/2,hT(x+w/2,zz-dir*5)-.2,zz-dir*5,4+R()*3,'cipresso',i+500); x+=w+(R()<.25?1.2+R()*3:.15); i++; } }
function v303(){ var G=new S(), R=dado(303), x, i; comune(G,false);
  stradaE(G,-96,124,0,6.5); G.tipo=15; for(x=-210;x<-96;x+=6){ var ya=hT(x,0)+.3, yb=hT(x+6,0)+.3; if(x+6>=-96) yb=hT(-96,0)+.14; G.quad([x,ya,-3.25],[x,ya,3.25],[x+6,yb,3.25],[x+6,yb,-3.25],'#8a8276'); } /* la via continua a ovest su per il colle */
  schiera(G,-66,72,-7,1,R,2.8,3.2); schiera(G,-56,60,10,-1,R,1.9,.9);
  schiera(G,-48,30,-16,1,R,2.8); schiera(G,-92,-70,-8,1,R,2.6); schiera(G,40,62,-15,1,R,2.6); schiera(G,78,100,10,-1,R,1.9,.9); schiera(G,72,100,-8,1,R,2.4);
  [[-70,-30,34],[-20,-36,40],[24,-31,28],[-96,-22,16],[62,-34,18]].forEach(function(c){ schiera(G,c[0],c[0]+c[2],c[1],1,R,2.2); for(i=0;i<c[2];i++) stele(G,c[0]+R()*(c[2]+6)-3,c[1]+4+R()*4,R); });
  for(i=0;i<150;i++){ var sx=-100+R()*200, sz=-54+R()*14; stele(G,sx,sz,R); } for(i=0;i<60;i++) stele(G,-70+R()*150,11+R()*7,R);
  rotonda(G,-16,66,1);
  /* il sepolcreto sulle pendici a nord-ovest, a terrazze (il fatto: vaticano-prima-di-costantino.md, via Trionfale; posto e forme: SCHEMA) */
  [[-128,-52,44,-52],[-116,-68,50,-68],[-70,-52,36,-52],[-46,-82,40,-82],[14,-60,30,-60]].forEach(function(c,k){ var j; G.tipo=1; for(j=0;j<c[2];j+=5) G.scatola(c[0]+j+2.5,hT(c[0]+j+2.5,c[1]+4.6)-1.2,c[1]+4.6,5.1,2.1,.6,0,G.tono('#b8a98a',.08)); schiera(G,c[0],c[0]+c[2],c[1],1,R,2,1.6); });
  /* orti e vigne chiusi da muretti e siepi, di forme diverse (SCHEMA) */
  var evita=function(x,z){ return Math.abs(z)<17||Math.hypot(x+16,z-66)<24||Math.hypot(x-7,z-69)<9||(x>-60&&x<64&&z<0&&z>-52)||(x>78&&x<104&&z>-14&&z<18); };
  PL.quota=null; D.poderi(G,-105,150,19,112,303,evita,1.35); PL.passoOrto=1.8; PL.quota=hT; D.poderi(G,70,210,-108,-30,517,evita,1.5); D.poderi(G,-150,200,-175,-100,518,evita,1.7); PL.quota=null; PL.passoOrto=0;
  casette(G,[[150,-46,11,8,5,.1],[166,18,10,8,4.5,-.1],[186,-20,12,9,5.5],[-84,48,10,8,4.5,.3],[88,90,11,8,5,-.2],[198,42,10,8,4.5,.1]],303);
  for(i=0;i<110;i++){ var ax=-100+R()*250, az=-56+R()*160; if(az>-12&&az<14) continue; if(ax<70&&ax>-110&&az<0&&az>-60&&R()<.7) continue; if(Math.hypot(ax+16,az-66)<22||Math.hypot(ax-7,az-69)<10) continue; D.albero(G,ax,hT(ax,az)-.2,az,4+R()*4,R()<.35?'cipresso':R()<.6?'olivo':R()<.8?'pino':'leccio',i+40); }
  [[-52,.8,5],[-50.4,1.6,'d1'],[-26,-2.4,1],[-6,.6,'d2'],[-4.8,-.4,4],[22,-1.6,'d0'],[23.4,-2.2,3],[56,1.2,2],[96,-1,5],[112,.8,'d2'],[-20,1.2,0],[-18.4,.2,'d0'],[12,-1,2],[34,1,4],[36,-.6,'d2'],[78,.4,1],[-44,-.8,3]].forEach(function(q){ var d=typeof q[2]==='string'; uo(G,d?DON[+q[2][1]]:POP[q[2]],q[0],hT(q[0],q[1])+.12,q[1],q[0]%2?0:PI,'passo1',{alto:d?1.62:1.74}); });
  G.tipo=0; return G; }
/* ---- 852: la basilica, l'atrio, le mura nuove, il borgo ---- */
function v852(){ var G=new S(), R=dado(852), i, k; comune(G,false); stradaE(G,123,126,0,6.5);
  basilica(G); rotonda(G,-16,66,2); var ty=hT(-46,66); G.tipo=2; G.cilindro(-46,ty-.3,66,13,FL+9,'#a97453',24); G.tipo=8; G.cilindro(-46,ty+FL+8.2,66,13.4,.5,'#d8ccb2',24); G.cilindro(-46,ty+3.2,66,13.25,.35,'#d8ccb2',24); G.tipo=4; G.cilindro(-46,ty+FL+8.7,66,14,5.5,TEG,24,0); G.tipo=0;
  /* porta a est e finestre delle due rotonde (forma e posto: SCHEMA) */
  function foro(cx,cz,r,a,y,w,h){ var t2=G.tipo; G.tipo=0; G.scatola(cx+cos(a)*r,y,cz+sin(a)*r,w,h,.4,PI/2-a,'#33271f'); G.tipo=8; G.scatola(cx+cos(a)*(r+.08),y+h,cz+sin(a)*(r+.08),w+.5,.35,.4,PI/2-a,'#e0d6c1'); G.tipo=t2; }
  for(k=0;k<8;k++){ foro(-46,66,12.9,k*PI/4+PI/8,ty+FL+3,2,3.4); } foro(-46,66,12.95,PI*.375,ty,3,5.2); var ry0=hT(-16,66); foro(-16,66,14.8,PI*.375,ry0,3.2,5.6); for(k=0;k<8;k++) foro(-16,66,14.78,k*PI/4+PI/8+PI/8,ry0+FL+1,1.6,2.6);
  /* il borgo: case attorno alla strada e presso l'atrio, le scholae; un portico dalla citta' (posti: schema) */
  var L=[]; [-1,1].forEach(function(s){ var x=129, w, d; while(x<236){ w=5.5+R()*6; d=7+R()*3.5; L.push([x+w/2,s*(11.2+d/2+(s<0?.6:0)),w,d,4.2+R()*4.6,(R()-.5)*.03,s>0?2:0]); x+=w+(R()<.18?2.5+R()*3:.1); }
    x=134; while(x<232){ w=5+R()*8; d=5.5+R()*4; if(R()<.72) L.push([x+w/2,s*(27+R()*6),w,d,3.6+R()*3.4,(R()-.5)*.3,(R()*4)|0]); x+=w+1+R()*4; }
    x=140; while(x<215){ w=5+R()*6; if(R()<.45) L.push([x+w/2,s*(41+R()*6),w,5+R()*3,3.4+R()*3,(R()-.5)*.5,(R()*4)|0]); x+=w+3+R()*7; } });
  /* presso l'atrio: file di case addossate lungo vicoli, di misure diverse (posti: schema) */
  [[30,124,56,2],[38,122,72,0],[46,112,88,2],[30,120,-58,0],[44,126,-74,2]].forEach(function(c){ var x=c[0]+R()*5, w, d; while(x<c[1]){ w=5+R()*7; d=6.5+R()*4; L.push([x+w/2,c[2]+(R()-.5)*2.4,w,d,3.8+R()*4.6,(R()-.5)*.08,c[3]]); x+=w+(R()<.2?3+R()*5:.15); } });
  casette(G,L,852);
  /* orti fra le case e dietro (SCHEMA) */ PL.passoOrto=1.8; D.poderi(G,20,150,96,140,854,function(){ return false; },1.3); D.poderi(G,130,270,50,104,852,function(x,z){ return L.some(function(q){ return Math.abs(q[0]-x)<q[2]/2+1&&Math.abs(q[1]-z)<q[3]/2+1; }); },1.2); D.poderi(G,130,270,-100,-50,853,function(x,z){ return L.some(function(q){ return Math.abs(q[0]-x)<q[2]/2+1&&Math.abs(q[1]-z)<q[3]/2+1; }); },1.2); PL.passoOrto=0;
  /* portico lungo la strada, posato sul suo terreno */ var yp=hT(210,-5.2), ym=hT(210,-7.6); G.tipo=8; for(k=0;k<36;k++){ var px=130+k*4.6; G.cilindro(px,yp-.1,-5.2,.35,4.3,'#d8cfbd',8); } G.scatola(210.5,yp+4.2,-5.2,166,.5,.9,0,'#e0d6c1'); G.tipo=4; G.quad([127.5,yp+6,-7.6],[127.5,yp+4.7,-4.4],[293,yp+4.7,-4.4],[293,yp+6,-7.6],TEG); G.tipo=0; G.scatola(210,ym-.5,-7.6,165,yp+6.4-ym,.5,0,'#d9c3a0');
  mura(G);
  /* pellegrini */ [[114,-8,4],[115.5,-6.6,'d0'],[121,11,2],[128,-1.4,'d2'],[145,2.2,5],[146.4,1.2,'d1'],[152,-2,0],[168,-.6,3],[183,2,'d0'],[198,1.4,4],[200,.2,1],[216,-1.4,'d2'],[226,1,5],[126,2,0],[131,-1,'d0'],[133,1.6,2],[142,-1.6,4],[157,.8,1],[159,-.6,'d2'],[176,1.4,3],[120,5,5],[117,-6,'d1'],[190,-1,0],[206,1,2],[118,9,4]].forEach(function(q){ var d=typeof q[2]==='string', x=q[0], y=x<123.9?FL-Math.ceil((x-111.4)/.36)*RS:hT(x,q[1])+.12; uo(G,d?DON[+q[2][1]]:POP[q[2]],x,y,q[1],PI,'passo1',{alto:d?1.62:1.74}); });
  [[70,8,1],[74,-7,'d0'],[92,10,3],[96,-9,5],[88,6,0]].forEach(function(q){ var d=typeof q[2]==='string'; uo(G,d?DON[+q[2][1]]:POP[q[2]],q[0],FL+.05,q[1],verso(q[0],q[1],58,0),'passo1',{alto:d?1.62:1.74}); });
  G.tipo=0; return G; }
var VA={cx:16,cz:-2,w:248,el:31,y:8}, VAv={cx:12,cz:-1,w:230,el:31,y:9}; scena('v303',v303,VA,VAv,GIRO); scena('v852',v852,VA,VAv,GIRO);

/* ================= circa 330: il cantiere di San Pietro ================= */
function cassaB(G,x,y,z,ry){ var t=G.tipo, c=cos(ry), s=sin(ry); G.tipo=6; G.scatola(x,y,z,.80,.07,.38,ry,'#7a5634'); G.tipo=2; [-.25,0,.25].forEach(function(u){ G.scatola(x+u*c,y+.07,z-u*s,.23,.17,.34,ry,'#b0644b'); }); G.tipo=t; } /* la tavola coi mattoni, larga quanto le due mani della posa «porta» */
function catasta(G,x,y,z,ry,che,n,R){ var c=cos(ry), s=sin(ry), i, t=G.tipo; for(i=0;i<n;i++){ var a=(i%4-1.5), b=Math.floor(i/4)%2, k=Math.floor(i/8); if(che==='mattoni'){ G.tipo=2; G.scatola(x+a*1.3*c+b*1.3*s,y+k*.6,z-a*1.3*s+b*1.3*c,1.15,.55,1.15,ry+(R()-.5)*.08,G.tono('#b0644b',.14)); } else { G.tipo=7; G.scatola(x+a*2.1*c+b*1.5*s,y+k*.85,z-a*2.1*s+b*1.5*c,1.9,.8,1.3,ry+(R()-.5)*.12,G.tono('#d8ccb2',.1)); } } G.tipo=t; }
/* ponteggio davanti a un muro: pali, impalcati ogni 2,6 m, controventi */
function ponte(G,ax,az,bx,bz,y0,h,lato,R){ var L=Math.hypot(bx-ax,bz-az), dx=(bx-ax)/L, dz=(bz-az)/L, nx=-dz*lato, nz=dx*lato, n=Math.max(1,Math.round(L/3.2)), k, r, y, t=G.tipo, P=new PL.Penna(G,M0(),6), ry=-Math.atan2(dz,dx); G.tipo=6; function q(u,v,yy){ return V(ax+dx*u+nx*v,y0+yy,az+dz*u+nz*v); }
  for(k=0;k<=n;k++) for(r=0;r<2;r++) P.arto(q(k*L/n,.5+r*1.7,0),q(k*L/n+(R()-.5)*.2,.5+r*1.7,h+1+R()),.17,.13,'#7a5634');
  for(y=2.6;y<=h+.1;y+=2.6){ for(k=0;k<=n;k++) P.arto(q(k*L/n,0,y-.15),q(k*L/n,2.4,y-.15),.11,.11,'#6b4a2c'); for(k=0;k<n;k++) if(R()<.93){ var c=q((k+.5)*L/n,1.35,y); G.scatola(c.x,c.y,c.z,L/n*1.02,.12,1.9,ry,G.tono('#a57a48',.12)); } P.arto(q(0,2.25,y+1),q(L,2.25,y+1),.07,.07,'#8a5f36'); }
  for(k=0;k<n;k+=2) P.arto(q(k*L/n,2.3,0),q((k+1)*L/n,2.3,h),.08,.08,'#6b4a2c'); G.tipo=t; }
/* gru a due montanti con la ruota calcatoria, come nei rilievi romani (forma: schema); il blocco o il rocchio appeso */
function gru(G,x,y,z,h,ry,carico){ var P=new PL.Penna(G,M0(),8), c=cos(ry), s=sin(ry), t=G.tipo, k, n=18; function q(a,b,d){ return V(x+a*c+d*s,y+b,z-a*s+d*c); } G.tipo=6; P.arto(q(-2.4,0,2),q(-.2,h,-2.4),.34,.24,'#6b4a2c'); P.arto(q(2.4,0,2),q(.2,h,-2.4),.34,.24,'#6b4a2c'); [.3,.55,.8].forEach(function(f){ P.arto(q(-2.4+2.2*f,h*f,2-4.4*f),q(2.4-2.2*f,h*f,2-4.4*f),.16,.16,'#7a5634'); });
  P.arto(q(-3.6,3,3.2),q(3.6,3,3.2),.2,.2,'#5a3f28'); for(k=0;k<n;k++){ var a=k/n*2*PI, b=(k+1)/n*2*PI; [2.6,3.8].forEach(function(u){ P.arto(q(u,3+2.9*sin(a),3.2+2.9*cos(a)),q(u,3+2.9*sin(b),3.2+2.9*cos(b)),.13,.13,'#8a6238'); if(k%3===0) P.arto(q(u,3,3.2),q(u,3+2.9*sin(a),3.2+2.9*cos(a)),.1,.1,'#7a5634'); }); P.arto(q(2.6,3+2.9*sin(a),3.2+2.9*cos(a)),q(3.8,3+2.9*sin(a),3.2+2.9*cos(a)),.08,.08,'#a57a48'); }
  P.arto(q(0,h,-2.4),q(0,3,3.2),.07,.07,'#c9b07a'); P.arto(q(0,h,-2.4),q(0,h*.5,-2.8),.07,.07,'#c9b07a'); P.arto(q(0,h,-2.4),q(-12,0,9),.07,.07,'#c9b07a'); P.arto(q(0,h,-2.4),q(12,0,9),.07,.07,'#c9b07a');
  if(carico==='rocchio'){ G.tipo=8; P.arto(q(-2.6,h*.5-.4,-2.8),q(2.6,h*.5-.4,-2.8),.52,.48,'#b9a79c',true); G.tipo=9; P.arto(q(0,h*.5,-2.8),q(-1.6,h*.5-.2,-2.8),.05,.05,'#4a433c'); P.arto(q(0,h*.5,-2.8),q(1.6,h*.5-.2,-2.8),.05,.05,'#4a433c'); } else { G.tipo=7; G.scatola(q(0,0,-2.8).x,y+h*.5-1.4,q(0,0,-2.8).z,2.2,1.2,1.5,ry,'#d8ccb2'); } G.tipo=t; }
function carro(G,x,y,z,ry,che){ var g=new S(), P=new PL.Penna(g,M0(),10), i, k, R=dado(5); g.tipo=6; g.scatola(0,1.25,0,4.2,.16,1.9,0,'#7a5432'); [-1,1].forEach(function(s){ g.scatola(0,1.4,s*.95,4.2,.35,.1,0,'#7a5a38'); for(i=0;i<20;i++){ var a=i/20*2*PI, b=(i+1)/20*2*PI; P.arto(V(-.5+.85*cos(a),.88+.85*sin(a),s*1.15),V(-.5+.85*cos(b),.88+.85*sin(b),s*1.15),.09,.09,'#5f452b'); } for(i=0;i<8;i++) P.arto(V(-.5,.88,s*1.15),V(-.5+.82*cos(i*PI/4),.88+.82*sin(i*PI/4),s*1.15),.05,.045,'#76573a'); });
  P.arto(V(-.5,.88,-1.15),V(-.5,.88,1.15),.1,.1,'#5b4129'); P.arto(V(2.1,1.3,0),V(5.6,1.45,0),.09,.07,'#6d4f31');
  if(che==='colonna'){ g.tipo=8; P.arto(V(-2.6,1.9,0),V(2.3,1.9,0),.46,.42,'#9fa79a',true); } else { g.tipo=2; for(k=0;k<3;k++) for(i=0;i<6-k;i++) g.scatola(-1.6+i*.62+k*.3,1.4+k*.3,0,.58,.28,1.6,0,G.tono('#b0644b',.14)); } g.tipo=6; P.arto(V(5.3,1.75,-1.1),V(5.3,1.75,1.1),.08,.08,'#6d4f31');
  var c=cos(ry), s=sin(ry); for(i=0;i<g.p.length;i+=3){ var X=g.p[i], Z=g.p[i+2]; g.p[i]=x+X*c+Z*s; g.p[i+1]+=y; g.p[i+2]=z-X*s+Z*c; X=g.n[i]; Z=g.n[i+2]; g.n[i]=X*c+Z*s; g.n[i+2]=-X*s+Z*c; } G.p=G.p.concat(g.p); G.n=G.n.concat(g.n); G.c=G.c.concat(g.c); G.t=G.t.concat(g.t);
  [-1,1].forEach(function(q){ D.bue(G,{x:x+4.6*c+q*.66*s,y:y,z:z-4.6*s+q*.66*c,ry:ry,passo:q>0?.1:.55,scuro:.35,k:1.15}); }); }
function terra(G,x,z,r,h,k){ var t=G.tipo; G.tipo=3; G.cilindro(x,hT(x,z)-.4,z,r,h,k%2?'#a58b66':'#96805c',13,r*.5); G.tipo=t; }
function coricata(G,x,y,z,ry,L,r,col){ var P=new PL.Penna(G,M0(),12), t=G.tipo; G.tipo=8; P.arto(V(x-cos(ry)*L/2,y+r,z+sin(ry)*L/2),V(x+cos(ry)*L/2,y+r,z-sin(ry)*L/2),r,r*.86,col,true); G.tipo=t; }
function n330(){ var G=new S(), R=dado(330), F=FL, i, k, s, x; comune(G,true);
  /* la spianata: terra riportata fra muri, e la rampa da est */
  G.tipo=3; G.scatola(9.5,-.5,0,96,F+.45,71,0,'#b09670'); G.scatola(-50.25,-.5,0,23.5,F+.45,99,0,'#b09670'); G.cilindro(-57.6,-.5,0,11,F+.52,'#b09670',24); G.tipo=7; [-1,1].forEach(function(s){ G.scatola(9.5,-.5,s*35.7,96,F+.3,1.4,0,'#b7a283'); G.scatola(-50.25,-.5,s*49.7,23.5,F+.3,1.4,0,'#b7a283'); G.scatola(-62.3,-.5,s*30,.6,F+.3,39,0,'#b7a283'); });
  G.cilindro(-57.6,-.5,0,11.4,F+.2,'#b7a283',24);
  var YR=2.8, ramp=function(x){ return x<57.4?F:F-.05-(x-57.4)/34.6*(F-.05-YR); }; G.tipo=3; G.quad([57.4,F-.05,-14],[57.4,F-.05,14],[92,YR,14],[92,YR,-14],'#a58b66'); G.quad([57.4,F-.05,14],[57.4,-.3,14],[92,-.3,14],[92,YR,14],'#8f7855'); G.tri([57.4,F-.05,-14],[92,YR,-14],[57.4,-.3,-14],'#8f7855'); G.quad([57.4,-.3,-14],[92,-.3,-14],[92,YR,-14],[57.4,F-.05,-14],'#8f7855');
  /* i sepolcri che l'interro sta coprendo, ai piedi della spianata: tetti tolti, muri rotti, camere colme di terra, un argine di riporto che avanza (interro dal 320 al 326: nel 330 si finge l'ultima coda, SCHEMA) */
  function demolito(x,z,w,d,h,k){ var y=hT(x,z)-.4, col=['#b1785a','#a96f52','#c08a66'][k%3]; function lato(ax,az,bx,bz){ var L=Math.hypot(bx-ax,bz-az), n=Math.max(2,Math.round(L/1.2)), i; G.tipo=2; for(i=0;i<n;i++){ var f=(i+.5)/n; G.scatola(ax+(bx-ax)*f,y,az+(bz-az)*f,Math.abs(bx-ax)/n+.4*(ax===bx),h*(.45+R()*.6),Math.abs(bz-az)/n+.4*(az===bz),0,G.tono(col,.08)); } }
    lato(x-w/2,z-d/2,x+w/2,z-d/2); lato(x-w/2,z+d/2,x+w/2,z+d/2); lato(x-w/2,z-d/2,x-w/2,z+d/2); lato(x+w/2,z-d/2,x+w/2,z+d/2); G.tipo=3; G.scatola(x,y,z,w-.2,h*.4+R()*.5,d-.2,0,'#9c8260');
    for(var j=0;j<7;j++){ G.tipo=j<4?4:2; G.scatola(x+(R()-.5)*(w+3),y+.35,z+(j%2?1:-1)*(d/2+.5+R()*1.4),.5+R()*.7,.15+R()*.35,.4+R()*.5,R()*3,j<4?'#a9623f':col); } }
  function argine(x0,x1,z,s){ var x, t=G.tipo; G.tipo=3; for(x=x0;x<x1;x+=3.2){ G.cilindro(x,hT(x,z)-.4,z+s*(R()-.5)*2,3.4+R()*1.8,1.2+R()*1.4,R()<.5?'#a58b66':'#96805c',11,1.2+R()); } G.tipo=t; }
  for(x=60,i=0;x<92;i++){ var w=4.5+R()*3; demolito(x+w/2,23+R()*2,w,5+R()*2,3+R()*1.6,i); x+=w+.5+R()*1.6; }
  for(x=60,i=0;x<88;i++){ var w2=4.5+R()*3; demolito(x+w2/2,-25-R()*2,w2,5+R()*2,3+R()*1.6,i+1); x+=w2+.5+R()*1.6; }
  argine(59,80,18,1); argine(59,76,-20,-1);
  [[61,30.5],[67,31],[73,30],[79,31.5],[86,30],[63,-33],[72,-32],[80,-34]].forEach(function(q,i){ uo(G,OPE[i%6],q[0],hT(q[0],q[1]),q[1],verso(q[0],q[1],q[0]+2,q[1]+(q[1]>0?-7:7)),['inginocchio','porta','passo1'][i%3],{alto:1.74}); });
  rotonda(G,-16,66,1);
  /* le trincee delle fondazioni e le file di colonne ancora da alzare, le cataste di travi */
  G.tipo=3; [12,22].forEach(function(z){ G.scatola(9,F-.1,z,95,.18,3.2,0,'#8a6d4b'); }); G.tipo=6; [[-30,2,.1],[-12,-9,.06],[40,8,-.1],[-14,22.5,.05],[30,-6,.4],[88,46,.2]].forEach(function(q){ var y=q[0]>57?hT(q[0],q[1]):F; for(k=0;k<14;k++) G.scatola(q[0]+(k%5)*.1,y+Math.floor(k/5)*.34,q[1]+(k%5)*.42-1,8.5,.3,.3,q[2],G.tono('#a57a48',.14)); });
  /* muri di mattoni alzati a meta': orlo a gradoni */
  function muro(ax,az,bx,bz,sp,alto,vari,vanoH){ var L=Math.hypot(bx-ax,bz-az), n=Math.max(1,Math.round(L/3)), ry=-Math.atan2(bz-az,bx-ax), i; for(i=0;i<n;i++){ var f=(i+.5)/n, h=alto+(Math.floor(R()*3)-1)*vari+sin(i*.55)*vari; G.tipo=2; G.scatola(ax+(bx-ax)*f,F-.05,az+(bz-az)*f,L/n+.05,h,sp,ry,G.tono('#b57a58',.06)); G.tipo=0; G.scatola(ax+(bx-ax)*f,F-.05+h,az+(bz-az)*f,L/n+.06,.12,sp+.06,ry,'#d8ccb2'); if(vanoH&&i%3===1&&h>vanoH+1){ var nx=-(bz-az)/L, nz=(bx-ax)/L; [-1,1].forEach(function(s){ G.scatola(ax+(bx-ax)*f+nx*s*sp/2,F+2.2,az+(bz-az)*f+nz*s*sp/2,2.2,vanoH-2.2,.08,ry,'#3a2d23'); }); } } }
  muro(-39.5,31.6,57,31.6,1.6,7.5,.9,5.5); muro(-39.5,-31.6,57,-31.6,1.6,8.5,.9,6); muro(57,-31.6,57,-14,1.6,6,.8); muro(57,14,57,31.6,1.6,5,.8); muro(57,-12,57,-6,1.6,4,.6); muro(57,6,57,12,1.6,3,.6);
  muro(-57.6,-45,-57.6,-10,1.6,13,1.2,8); muro(-57.6,10,-57.6,45,1.6,11,1.2,8); muro(-57.6,-45,-39.5,-45,1.6,14,1.1,8); muro(-57.6,45,-39.5,45,1.6,9,1.1); muro(-39.5,-45,-39.5,-32,1.6,12,.9); muro(-39.5,32,-39.5,45,1.6,8,.9);
  for(i=0;i<12;i++){ var a=PI/2+(i+.5)*PI/12, h=11+sin(i*1.3)*1.4; G.tipo=2; G.scatola(-57.6+cos(a)*9,F-.05,sin(a)*9,1.8,h,2.6,-a,G.tono('#b57a58',.06)); G.tipo=0; G.scatola(-57.6+cos(a)*9,F-.05+h,sin(a)*9,1.86,.12,2.66,-a,'#d8ccb2'); }
  /* colonne di riuso: quattro file di ventidue; a nord in piedi, a sud in montaggio */
  var CC=['#d8cfbd','#c3a59a','#9fa79a','#b9a79c','#c9bfae'], xs=function(i){ return -37+i*4.35; };
  for(i=0;i<22;i++){ x=xs(i); G.tipo=1; [-22,-12,12,22].forEach(function(z){ G.scatola(x,F-.1,z,2,.35,2,0,'#cfc2a6'); });
    D.colonna(G,x,F,-12,9.8,.62,CC[(i*3+1)%5],{n:12}); D.colonna(G,x,F,-22,6.4,.44,CC[(i*2)%5],{n:10}); if(i<10) D.colonna(G,x,F,12,9.8,.62,CC[(i*3+2)%5],{n:12}); if(i<5) D.colonna(G,x,F,22,6.4,.44,CC[(i+3)%5],{n:10}); }
  G.tipo=8; G.scatola((xs(0)+xs(13))/2,F+9.8,-12,xs(13)-xs(0)+1.4,1,1.3,0,'#e0d6c1'); G.scatola((xs(0)+xs(9))/2,F+7.0-.6,-22,xs(9)-xs(0)+1.2,.7,.9,0,'#e0d6c1'); for(i=14;i<21;i+=3) G.scatola(xs(i)+2.2,F+9.8,-12,5.2,1,1.3,0,'#e0d6c1');
  /* rocchi e fusti a terra, in attesa */
  for(i=0;i<9;i++) coricata(G,4+(i%3)*11+R()*1.5,F,17+Math.floor(i/3)*3.4,(R()-.5)*.12,8.6,.6,CC[i%5]); for(i=0;i<6;i++) coricata(G,18+R()*22,F,24+R()*5,(R()-.5)*.5,5.4,.45,CC[(i+2)%5]);
  /* ponteggi, gru, mucchi, calce, carri */
  ponte(G,-36,32.6,18,32.6,F,7.8,1,R); ponte(G,-56,46,-40,46,F,9.6,1,R); ponte(G,-59,-8,-59,-44,F,12,-1,R); ponte(G,-59,44,-59,10,F,10,-1,R); ponte(G,-56,-44,-40,-44,F,14,1,R);
  gru(G,xs(11)+1,F,8.5,19,PI*.12,'rocchio'); gru(G,-49,F,6,22,PI/2,'blocco'); gru(G,34,F,-2,17,-PI*.35,'blocco');
  [[46,18,0,'mattoni',40],[46,24,.1,'mattoni',32],[30,26,.05,'mattoni',24],[-48,26,PI/2,'mattoni',32],[-48,-24,PI/2,'mattoni',24],[44,-22,0,'blocchi',20],[-46,34,0,'blocchi',12],[70,34,.2,'mattoni',40],[76,-34,-.2,'blocchi',16]].forEach(function(q){ catasta(G,q[0],q[0]>57?hT(q[0],q[1]):F,q[1],q[2],q[3],q[4],R); });
  [[43,-4.5],[-26,8],[68,46]].forEach(function(q){ var y=q[0]>57?hT(q[0],q[1]):F; G.tipo=6; [-1,1].forEach(function(s){ G.scatola(q[0],y,q[1]+s*2.1,5.4,.45,.25,0,'#7a5634'); G.scatola(q[0]+s*2.7,y,q[1],.25,.45,4.4,0,'#7a5634'); }); G.tipo=0; G.scatola(q[0],y+.06,q[1],5,.22,4,0,'#eee8da'); G.tipo=1; for(k=0;k<9;k++) G.scatola(q[0]+4.2+(R()-.5)*1.6,y,q[1]+(R()-.5)*2,.9+R()*.7,.5+R()*.5,.9+R()*.6,R()*3,G.tono('#d8cfbb',.1)); });
  carro(G,26,F,2,PI,'mattoni'); carro(G,-14,F,1,.05,'colonna'); carro(G,132,hT(132,30),30,PI*.75,'mattoni'); carro(G,104,hT(104,3)+.12,3,PI,'colonna'); carro(G,124,hT(124,-2.5)+.12,-2.5,PI,'mattoni'); carro(G,84,hT(84,46),46,PI*.8,'colonna'); stradaE(G,92,124,0,6.5);
  /* baracche degli operai (SCHEMA) */ casette(G,[[108,30,11,7,3.6,.1],[112,-34,10,7,3.4,-.1],[94,52,9,7,3.2,.2]],330);
  /* a nord il deposito del cantiere e, oltre, orti e vigne sul colle (SCHEMA) */
  var yn=function(x,z){ return hT(x,z); };
  [[8,-52,'mattoni',40,0],[22,-54,'mattoni',40,.1],[40,-50,'blocchi',24,-.1],[58,-44,'mattoni',32,.4],[-14,-50,'blocchi',16,.2]].forEach(function(q){ catasta(G,q[0],yn(q[0],q[1]),q[1],q[4],q[2],q[3],R); });
  [[34,-62],[72,-48]].forEach(function(q){ var y=yn(q[0],q[1]); G.tipo=1; G.cilindro(q[0],y-.5,q[1],3.4,3.6,'#b7a283',14,2.6); G.tipo=0; G.scatola(q[0],y,q[1]+3.15,1.4,1.5,.5,0,'#2d241d'); G.tipo=8; G.cilindro(q[0],y+3.1,q[1],2.4,.25,'#eee8da',14,1.6); });
  for(i=0;i<6;i++) coricata(G,48+(i%3)*10,yn(48+(i%3)*10,-56-Math.floor(i/3)*3)-.1,-56-Math.floor(i/3)*3,.08,8,.55,['#d8cfbd','#c3a59a','#9fa79a'][i%3]);
  G.tipo=6; [[-2,-60],[52,-66]].forEach(function(q){ for(k=0;k<18;k++) G.scatola(q[0]+(k%6)*.1,yn(q[0],q[1])+Math.floor(k/6)*.34-.05,q[1]+(k%6)*.45,9,.3,.3,.05,G.tono('#a57a48',.14)); });
  casette(G,[[14,-68,9,6,3.4,.1],[84,-58,10,7,3.6,-.2],[98,-44,8,6,3.2,.3]],331); carro(G,48,yn(48,-46)+.05,-46,.15,'mattoni'); carro(G,-4,yn(-4,-46)+.05,-46,.4,'colonna');
  PL.passoOrto=2.2; PL.quota=hT; D.poderi(G,-30,170,-112,-74,330,function(x,z){ return hT(x,z)>11; },2.6); D.poderi(G,100,180,-70,-24,331,function(x,z){ return (x<118&&z>-52); },2.4); PL.quota=null; PL.passoOrto=0;
  [[6,-47],[12,-55],[27,-49],[38,-58],[46,-52],[62,-48],[68,-56],[-8,-55]].forEach(function(q,i){ uo(G,OPE[i%6],q[0],hT(q[0],q[1]),q[1],i%2?0:PI,['passo1','inginocchio','fermo','parla'][i%4],{alto:1.74}); });
  /* gli operai */
  function op(x,y,z,ry,posa,k){ var r=uo(G,OPE[k%6],x,y,z,ry,posa,{alto:1.74}); if(posa==='porta'&&r&&r.mani){ var m=r.mani[0].clone().add(r.mani[1]).multiplyScalar(.5); m.applyMatrix4(r.M); cassaB(G,m.x,m.y-.04,m.z,ry+PI/2); } }
  var pose=['porta','passo1','spinge','fermo','parla','inginocchio','porta','passo2'];
  [[42,20],[40,23],[36,27],[28,23],[24,28],[12,27.5],[-4,28],[-18,27],[-30,28],[-44,30],[-50,20],[-44,-20],[-30,4],[-24,-3],[-12,5],[-6,-4],[2,6],[14,-3],[22,5],[30,-6],[40,3],[50,-4],[50,10],[8,14],[16,30],[34,19],[-2,-26],[18,-27],[38,-27],[-22,-27]].forEach(function(q,i){ op(q[0],F,q[1],verso(q[0],q[1],q[0]-10+((i*37)%21),q[1]+((i*17)%15)-7),pose[i%8],i); });
  [[-26,34.6],[-10,34.6],[6,34.6]].forEach(function(q,i){ op(q[0],F+5.26,q[1],PI/2,i%2?'parla':'inginocchio',i+2); }); [[-52,47.6],[-46,47.6]].forEach(function(q,i){ op(q[0],F+5.26,q[1],PI/2,'inginocchio',i); });
  [[66,4],[74,-6],[82,6],[98,-8],[100,12],[70,40],[62,52],[86,36],[-2,48],[-34,56],[32,46]].forEach(function(q,i){ var y=q[0]<92&&Math.abs(q[1])<14&&q[0]>57?ramp(q[0]):hT(q[0],q[1]); op(q[0],y,q[1],verso(q[0],q[1],20,0),i%2?'porta':'passo1',i+1); });
  /* squadre attorno alle gru e alle colonne, e i portatori in fila sulla rampa */
  var q2=[]; [[14,16,7],[-8,19,6],[36,8,6],[-46,6,7],[-34,-6,5],[2,-6,5],[24,14,5],[48,30,6],[-14,8,6]].forEach(function(c,g){ for(k=0;k<c[2];k++){ var a=k*6.283/c[2]+g, rr=3+((k*7+g)%4)*.7; op(c[0]+cos(a)*rr,F,c[1]+sin(a)*rr*.8,verso(c[0]+cos(a)*rr,c[1]+sin(a)*rr*.8,c[0],c[1]),['spinge','fermo','porta','parla','inginocchio','passo1'][(k+g)%6],k+g); } });
  for(k=0;k<14;k++){ var px=60+k*2.6, pz=-7+(k%2)*1.3+(k%5)*.25; op(px,px<92?ramp(px):hT(px,pz)+.12,pz,PI,'porta',k); }
  [[-3,40],[8,42],[22,39],[-26,41],[44,44],[12,37],[-14,45],[52,36]].forEach(function(q,i){ op(q[0],hT(q[0],q[1]),q[1],i%2?0:PI,i%3?'porta':'passo2',i); });
  G.tipo=0; return G; }
scena('n330',n330,{cx:9,cz:3,w:152,el:34,y:9},{cx:5,cz:3,w:144,el:34,y:10},GIRO);
})();
