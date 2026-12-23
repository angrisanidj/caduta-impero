/* Artù, secondo giro (23 dicembre 2026): le miniature m2-m7, la sagoma e il finale rifatti; terreno con il profilo pulito, castelli e abbazia con forme vere,
   armatura su manichino, ombra scura nella nebbia. Chiavi: m2-m7, sagoma, fine. Volti, vesti e architetture sono quelli che il medioevo immaginava, non del V secolo: schemi. */
(function(){ var A=PL.artu, S=A.S, dado=A.dado, mix=A.mix, rum=A.rum, V=PL.v3, PI=Math.PI, M0=function(){ return new THREE.Matrix4(); }, Q=A.Q, esci2=A.esci2, U=A.U, civ=A.civ, donna=A.donna, bimbo=A.bimbo, dueF=A.dueF, fiamme=A.fiamme, toga=A.toga, T=THREE;
var ORO={nb:.03,raggio:18,sole:[-.5,.55,.62],csole:[1.3,1.03,.7],ccielo:[.82,.74,.62],isole:1.12,icielo:.9,amb:.2,espo:1.03};
function ss(a){ a=Math.max(0,Math.min(1,a)); return a*a*(3-2*a); }
/* aloni e veli: sprite morbidi con un gradiente radiale */
var HT={}; function texAlone(c){ if(HT[c]) return HT[c]; var cv=document.createElement('canvas'); cv.width=cv.height=128; var g=cv.getContext('2d'), gr=g.createRadialGradient(64,64,0,64,64,64); gr.addColorStop(0,'rgba('+c+',1)'); gr.addColorStop(.45,'rgba('+c+',.55)'); gr.addColorStop(1,'rgba('+c+',0)'); g.fillStyle=gr; g.fillRect(0,0,128,128); return HT[c]=new T.CanvasTexture(cv); }
function alone(G,x,y,z,sx,sy,c,op){ (G.fumi=G.fumi||[]); var m=new T.SpriteMaterial({map:texAlone(c),transparent:true,depthWrite:false,opacity:op==null?1:op}), sp=new T.Sprite(m); sp.position.set(x,y,z); sp.scale.set(sx,sy,1); G.fumi.push(sp); }
/* prato col profilo lontano pulito: colonne sottili che partono dal bordo, niente scalini */
function prato2(G,R,hf,x0,x1,edge,zfar,col){ var dx=.14, dz=.5, x, j; G.tipo=3;
  for(x=x0;x<x1;x+=dx){ var e0=edge(x), e1=edge(x+dx), m=rum(x,e0,1.6); for(j=0;j*dz<zfar-e0;j++){ var za=e0+j*dz, zb=e0+(j+1)*dz, zc=e1+(j+1)*dz, zd=e1+j*dz; function q(a,b){ return [a,hf(a,b),b]; }
      G.quad(q(x,za),q(x,zb),q(x+dx,zc),q(x+dx,zd),(col&&col(x,za,hf(x,za),m))||mix(mix('#8fa84a','#b3b866',m),'#6f8d3e',Math.min(1,j*dz/6)*.45)); } } G.tipo=0;
  var P=new PL.Penna(G,M0(),6), n=(x1-x0)*(zfar+6)*.5, i, y, h;
  for(i=0;i<n;i++){ x=x0+R()*(x1-x0); var z=edge(x)+.25+R()*(zfar-edge(x)-.25); y=hf(x,z); if(Math.abs(hf(x+.3,z)-y)>.45) continue; P.arto(V(x,y,z),V(x,y+.12,z),.008,.008,'#5f7a30',1); P.ell(V(x,y+.14,z),[.04,.035,.04],['#c8402f','#e8d36a','#f1ece0','#3b66b0'][i%4]); }
  for(i=0;i<n*2.4;i++){ x=x0+R()*(x1-x0); z=edge(x)+.2+R()*(zfar-edge(x)-.2); y=hf(x,z); if(Math.abs(hf(x+.3,z)-y)>.45) continue; G.tri([x-.025,y,z],[x+.025,y,z],[x+(R()-.5)*.1,y+.1+R()*.15,z],G.tono('#789a3a',.2)); } }
function edgeB(x){ return -3.6+1.1*Math.sin(x*.33)+.5*Math.sin(x*.9+1); }
/* muro con arcate a sesto acuto che parte da terra: pilastri e archi fanno un solo pezzo, la cima rotta */
function gotico(G,x0,x1,z,y0,cs,w,hs,tops,prof,col){ var L=x1-x0, f=new T.Shape(), i, k, n=10; f.moveTo(0,0);
  cs.forEach(function(c){ var u=c-x0; f.lineTo(u-w/2,0); f.lineTo(u-w/2,hs); for(k=1;k<=n;k++){ var th=PI-(PI/3)*k/n; f.lineTo(u+w/2+w*Math.cos(th),hs+w*Math.sin(th)); } for(k=1;k<=n;k++){ var th2=PI/3-(PI/3)*k/n; f.lineTo(u-w/2+w*Math.cos(th2),hs+w*Math.sin(th2)); } f.lineTo(u+w/2,0); });
  f.lineTo(L,0); for(i=tops.length-1;i>=0;i--) f.lineTo(L*i/(tops.length-1),Math.max(.05,tops[i]-y0)); f.lineTo(0,0);
  var g=new T.ExtrudeGeometry(f,{depth:prof,bevelEnabled:false,curveSegments:4}), m=new T.Matrix4(); m.set(1,0,0,x0, 0,1,0,y0, 0,0,-1,z, 0,0,0,1); G.tipo=1; G.geo(g,m,col); G.tipo=0; }
/* il torrione: cilindro di pietra con la fascia dei merli e il tetto a cono */
function torre(G,x,y,z,r,h,col,tetto,cono){ G.tipo=1; G.cilindro(x,y,z,r,h,col,14,r*.97); G.cilindro(x,y+h,z,r*1.12,.28,col,14,r*1.12); for(var i=0;i<10;i++){ var a=i*2*PI/10; G.scatola(x+Math.cos(a)*r*1.06,y+h+.28,z+Math.sin(a)*r*1.06,r*.34,.34,r*.34,-a,col); } G.tipo=0; if(cono!==0) { G.tipo=4; G.cilindro(x,y+h+.1,z,r*1.2,cono||r*2.2,tetto,14,0); G.tipo=0; } }
function merli(G,x0,x1,y,z,col,d){ G.tipo=1; for(var x=x0;x<x1-.2;x+=.9) G.scatola(x+.28,y,z,.5,.5,d||.7,0,col); G.tipo=0; }
function bandiera(G,x,y,z,s,col){ var P=new PL.Penna(G,M0(),6); P.arto(V(x,y,z),V(x,y+s*1.6,z),.025,.02,'#7a5a38',1); G.quad([x,y+s*1.6,z],[x+s*.9,y+s*1.45,z],[x+s*.9,y+s*1.0,z],[x,y+s*1.15,z],col); G.quad([x,y+s*1.15,z],[x+s*.9,y+s*1.0,z],[x+s*.9,y+s*1.45,z],[x,y+s*1.6,z],col); }
function spada2(G,x,y,z,k){ var P=new PL.Penna(G,M0(),8); P.arto(V(x,y,z),V(x,y+.95*k,z),.03,.012,'#e2e5e6'); P.arto(V(x-.2*k,y,z),V(x+.2*k,y,z),.03,.03,'#c9a24a',1); P.arto(V(x,y-.2*k,z),V(x,y,z),.03,.03,'#6f4a2a',1); P.ell(V(x,y-.22*k,z),[.05,.05,.05],'#c9a24a'); }
function coppa(G,x,y,z,k){ var P=new PL.Penna(G,M0(),12); P.arto(V(x,y,z),V(x,y+.28*k,z),.05*k,.03*k,'#e0b64e',1); P.ell(V(x,y+.1*k,z),[.09*k,.05*k,.09*k],'#d6a63a'); P.arto(V(x,y+.28*k,z),V(x,y+.5*k,z),.13*k,.2*k,'#e8c04a',1); P.ell(V(x,y+.5*k,z),[.2*k,.03*k,.2*k],'#fff0a8'); }
function sassi2(G,hf,R,n,x0,x1,z0,z1,r0,col){ A.sassi(G,hf,R,n,x0,x1,z0,z1,r0,col); }
/* ---------- m2. circa 1136: Merlino, Uther e la spada, sotto il castello di Tintagel ---------- */
function m2(v){ var G=new S(), R=dado(45), GH=1.1, PH=3.0, hf=function(x,z){ var pl=ss((x+.9)/1.4)*ss((-z-1.1)/1.0), se=ss((x-.1)/1.6)*ss((z+1.2)/1.2)*(1-pl); return GH+(PH-GH)*pl-(GH+1.7)*se+.1*Math.sin(x*.5)*Math.cos(z*.4)*(1-pl); }, i;
  prato2(G,R,hf,-14,15,function(x){ return -8+.6*Math.sin(x*.4)+.3*Math.sin(x*1.1); },12,function(x,z,y,m){ var sl=Math.abs(hf(x+.3,z)-y)+Math.abs(hf(x,z+.3)-y); if(sl>.4&&y<PH-.12) return mix(mix('#6a6258','#8a7f70',m),'#5a534b',Math.min(1,Math.abs(Math.sin(x*3.1+z*2.3))*.6)); if(y<GH-.25) return mix('#c2b48c','#a89a74',m); return null; });
  PL.mare(G,{x0:-.3,x1:30,z0:-12,z1:16,p:.5,a:'#2f6f8a',b:'#7bb7c2',k:.25});
  /* il castello sulla rupe: cinta con porta e merli, torrioni coi tetti a cono, il maschio dietro */
  var bw='#c3bba6', cz=-3.6, cxo=1.6; G.tipo=1; G.pannello([1.0,cz],[6.2,cz],PH-.2,PH+2.0,[{u:3.2,w:1.5,b:.2,h:1.5,arco:1}],.8,[0,-1],bw); G.pannello([1.0,cz-3.2],[1.0,cz],PH-.2,PH+1.8,[],.8,[1,0],bw); G.pannello([6.2,cz-3.2],[6.2,cz],PH-.2,PH+1.8,[],.8,[-1,0],bw);
  G.scatola(3.6,PH-.2,-6.4,3.2,4.2,2.6,0,'#b8b09b'); G.tipo=0; G.tipo=4; G.tetto(3.6,PH+4.0,-6.4,3.2,2.6,1.2,0,'#4f5f78','#b8b09b',.3); G.tipo=0;
  merli(G,1.0,6.2,PH+1.8,cz+.05,bw,.8); torre(G,1.0,PH-.2,cz,.85,2.6,bw,'#4f5f78',1.7); torre(G,6.2,PH-.2,cz,.85,2.6,bw,'#4f5f78',1.7); bandiera(G,3.6,PH+5.2,-6.4,.6,'#7a1f2a');
  /* Merlino (veste azzurra, cono) e Uther (corona, manto) ai lati della spada, la gente di corte dietro */
  var mx=-4.4, mz=1.9, my=hf(mx,mz); var mer=U(G,my,mx,mz,-25,'parla',2,{veste:'#3b4a8a',lunga:true,manto:'#2f3a6a',clamide:1,pelle:'#d6a078',capelli:'#e0ddd2',barba:2,barbacol:'#e0ddd2',alto:2.45,fine:20,ritocca:{Bd:[96,22,34]}}); var Pc=new PL.Penna(G,mer.M,12), c=mer.capo; Pc.arto(c.clone().add(V(-.02,.05,0)),c.clone().add(V(-.1,.66,.02)),.2,.012,'#2f3a6a',1);
  U(G,hf(-1.5,1.7),-1.5,1.7,-155,'fermo',3,{veste:'#8a3a2a',manto:'#7a1f2a',clamide:1,corona:'#e0b64e',pelle:'#d6a078',capelli:'#6b4a2a',barba:1,alto:2.5,fine:20,collare:'#e0b64e',ritocca:{Bd:[70,16,50]}});
  var sy=hf(-3.0,1.9); G.tipo=1; G.scatola(-3.0,sy,1.9,1.2,.95,1.1,.2,'#9a9486'); G.tipo=0; spada2(G,-3.0,sy+.95,1.9,1.9);
  donna(G,hf(-3.6,.3),-3.6,.3,-40,'fermo',1,{alto:2.25,manto:'#e9e0cf'}); civ(G,hf(-.4,.9),-.4,.9,-130,'fermo',4,{alto:2.4,veste:'#7c8f5a',lunga:true}); civ(G,hf(-5.6,.3),-5.6,.3,-30,'parla',5,{alto:2.35,veste:'#6d7fa0'});
  return esci2(G,{cx:v?1.4:2.0,cz:-.4,w:v?15.5:18,el:17,y:v?5.0:4.5},Object.assign({},ORO,{raggio:24,sole:[-.5,.5,.55]})); }
/* ---------- m3. 1155: la Tavola Rotonda, nella sala del re ---------- */
function m3(v){ var G=new S(), R=dado(46), i, k, WZ=-3.2;
  G.tipo=0; for(var x=-9;x<9;x+=1.1) for(var z=-3;z<8;z+=1.1) { var ck=((Math.round((x+9)/1.1)+Math.round((z+3)/1.1))%2); G.quad([x,0,z],[x,0,z+1.1],[x+1.1,0,z+1.1],[x+1.1,0,z],ck?'#8f6f4a':'#a98a5f'); } G.tipo=0;
  G.tipo=1; G.pannello([-10,WZ],[10,WZ],0,4.4,[{u:5,w:1.5,b:1.3,h:2.1,arco:1},{u:10,w:1.5,b:1.3,h:2.1,arco:1},{u:15,w:1.5,b:1.3,h:2.1,arco:1}],.9,[0,-1],'#c4b79a'); G.tipo=0;
  /* arazzi fra le finestre, travi del soffitto, due pali di quercia */
  [[-2.5,'#a8322a'],[2.5,'#2f5a96'],[-8.2,'#3f6a4a'],[8.2,'#7a4a9a']].forEach(function(t){ var x=t[0], y0=1.0, y1=3.8; G.quad([x-.75,y1,WZ+.02],[x+.75,y1,WZ+.02],[x+.75,y0,WZ+.02],[x-.75,y0,WZ+.02],t[1]); G.quad([x-.75,y0,WZ+.02],[x+.75,y0,WZ+.02],[x+.75,y1,WZ+.02],[x-.75,y1,WZ+.02],t[1]); G.quad([x-.75,y1+.12,WZ+.03],[x+.75,y1+.12,WZ+.03],[x+.75,y1,WZ+.03],[x-.75,y1,WZ+.03],'#e0b64e'); G.quad([x-.75,y0,WZ+.03],[x+.75,y0,WZ+.03],[x+.75,y0-.1,WZ+.03],[x-.75,y0-.1,WZ+.03],'#e0b64e'); var P=new PL.Penna(G,M0(),8); P.ell(V(x,2.4,WZ+.05),[.3,.3,.03],'#e0b64e'); });
  G.tipo=6; G.scatola(0,4.35,WZ+.4,20,.4,.5,0,'#6f4f30'); for(i=-9;i<=9;i+=3) G.scatola(i,4.0,WZ+.4,.35,.4,.5,0,'#6f4f30'); [-6.4,6.4].forEach(function(px){ G.scatola(px,0,WZ+.5,.5,4.4,.5,0,'#6f4f30'); }); G.tipo=0;
  var TY=.95, tr=2.0, tz=1.2; G.tipo=6; G.cilindro(0,TY-.12,tz,tr,.12,'#7d5935',28,tr); G.cilindro(0,0,tz,.4,TY-.12,'#6f4f30',10,.5); G.tipo=0;
  var Pt=new PL.Penna(G,M0(),10); for(i=0;i<9;i++){ var a=i*2*PI/9+.2; Pt.disco(V(1.3*Math.cos(a),TY+.01,tz+1.3*Math.sin(a)),V(0,1,0),.2,.2,'#e6e8e8',.02); Pt.ell(V(.95*Math.cos(a+.2),TY+.08,tz+.95*Math.sin(a+.2)),[.07,.1,.07],'#e0b64e'); }
  Pt.ell(V(0,TY+.18,tz),[.14,.2,.14],'#e0b64e'); Pt.ell(V(.4,TY+.06,tz+.2),[.2,.05,.14],'#efe0b4'); Pt.ell(V(-.5,TY+.06,tz-.3),[.2,.05,.14],'#c8402f');
  var cs=['#2f5a96','#a8322a','#d9b452','#3f6a4a','#7a4a9a','#c8702f','#2f6f6f','#8a3a2a','#6d7fa0'];
  for(k=0;k<9;k++){ var th=PI/2+(k-4)*(2*PI/10)*1.0+.0, sx=2.45*Math.cos(th), sz=tz+2.45*Math.sin(th), gr=Math.atan2(Math.sin(th),-Math.cos(th))*180/PI;
    G.tipo=6; G.cilindro(sx,0,sz,.3,.46,'#8a6a42',8,.3); G.tipo=0;
    U(G,0,sx,sz,gr,'siede',k,{veste:cs[k%9],corazza:k%2?'#aeb6bd':null,maniche:true,calzoni:'#6d5a42',pelle:A.PELLI[k%4],capelli:A.CAPE[k%5],barba:k%3===0?1:0,alto:1.85,fine:15,corona:k===4?'#e0b64e':null,manto:k===4?'#7a1f2a':k%3===1?'#7a5a38':null,mantoCorto:1,ritocca:{Bd:[48,20,56],Bs:[34,18,62],H:.64}}); }
  return esci2(G,{cx:0,cz:.6,w:v?6.8:9.4,el:20,y:2.4},Object.assign({},ORO,{raggio:20,sole:[-.45,.6,.55]})); }
/* ---------- m4. 1170-90: Camelot, Lancillotto e Ginevra, il Graal ---------- */
function m4(v){ var G=new S(), R=dado(47), hf=function(x,z){ return .16*Math.sin(x*.4)*Math.cos(z*.3)+1.2*ss((-z-3)/4); }, i;
  prato2(G,R,hf,-15,16,function(x){ return -8.5+.9*Math.sin(x*.3+1); },12);
  function cast(x,z,k,tet,fl){ var y=hf(x,z)-.1, w=3.4*k, d=2.2*k; G.tipo=1; G.scatola(x,y,z,w,2.4*k,d,0,'#eadfc4'); G.tipo=0; merli(G,x-w/2,x+w/2,y+2.4*k,z+d/2-.2,'#eadfc4',.4*k); G.tipo=1; G.scatola(x,y,z-.2*k,1.1*k,4.4*k,1.1*k,0,'#e8dcc0'); G.tipo=0; G.tipo=4; G.cilindro(x,y+4.4*k,z-.2*k,.95*k,1.9*k,tet,4,0); G.tipo=0;
    torre(G,x-w/2,y,z+d/2,.5*k,3.2*k,'#eadfc4',tet,1.5*k); torre(G,x+w/2,y,z+d/2,.5*k,3.6*k,'#eadfc4',tet,1.5*k); G.tipo=1; G.pannello([x-.5*k,z+d/2+.03],[x+.5*k,z+d/2+.03],y,y+1.5*k,[],.05,[0,1],'#5a4630'); G.tipo=0; bandiera(G,x,y+6.2*k,z-.2*k,.5*k,fl); }
  cast(-2.6,-5.0,.95,'#3a5a9a','#7a1f2a'); cast(3.6,-6.2,.7,'#8a3a2a','#2f5a96'); cast(8.0,-7.0,.5,'#3a5a9a','#c9a24a'); cast(-7.4,-6.8,.55,'#8a3a2a','#7a1f2a');
  /* il Graal: altare coperto da un panno, coppa d'oro grande, alone morbido e luce calda */
  var gx=4.0, gz=.8, gy=hf(gx,gz); G.tipo=1; G.cilindro(gx,gy,gz,.45,.85,'#cfc8b6',10,.38); G.tipo=0; G.tipo=0; G.quad([gx-.6,gy+.86,gz-.4],[gx+.6,gy+.86,gz-.4],[gx+.6,gy+.86,gz+.4],[gx-.6,gy+.86,gz+.4],'#a8322a'); coppa(G,gx,gy+.88,gz,1.9);
  alone(G,gx,gy+1.9,gz,3.4,3.4,'255,238,170',.8); alone(G,gx,gy+1.9,gz,1.6,1.6,'255,250,215',.9);
  var lx=-.6, lz=.9, ly=hf(lx,lz);
  U(G,ly,lx,lz,-20,'inginocchio',2,{veste:'#8a8a96',corazza:'#aeb6bd',maniche:true,calzoni:'#6d5a42',pelle:'#d6a078',capelli:'#3a2a1a',alto:1.9,fine:18,mantoCorto:1,manto:'#2f5a96'});
  donna(G,hf(1.2,.6),1.2,.6,-160,'fermo',0,{alto:1.78,veste:'#a8322a',manto:'#e9e0cf',corona:'#e0b64e',fine:18});
  A.rom(G,hf(-4.6,.2),-4.6,.2,-60,'lancia',1,{alto:1.9,lancia:[.04,1,0],asta:[1.7,1]});
  return esci2(G,{cx:v?.6:.6,cz:-1.0,w:v?7.6:11.2,el:17,y:2.8},Object.assign({},ORO,{raggio:22,fuochi:[{x:gx,y:gy+1.9,z:gz,f:5,d:9,col:'#ffd878'}]})); }
/* ---------- m5. 1191: Glastonbury, la croce di piombo ---------- */
function m5(v){ var G=new S(), R=dado(48), hf=function(x,z){ return .1*Math.sin(x*.4)*Math.cos(z*.3); }, i;
  prato2(G,R,hf,-14,15,function(x){ return -5.6; },12);
  var tops=[4.8,5.6,6.4,6.1,6.6,6.0,5.8,6.3,6.5,6.2,5.9,6.4,6.6,6.0,5.4,5.0,5.9,4.6,4.0];
  gotico(G,-9,9,-3.4,0,[-4.6,0,4.6],2.8,3.0,tops,.9,'#b6ad9c');
  [-6.9,-2.3,2.3,6.9].forEach(function(px){ G.tipo=1; G.cilindro(px,0,-2.9,.26,3.1,'#cfc7b4',10,.24); G.cilindro(px,3.1,-2.9,.34,.3,'#c0b8a6',10,.4); G.tipo=0; });
  G.tipo=1; G.scatola(-7.6,0,-2.2,1.3,.5,.8,.4,'#a8a08e'); G.scatola(6.1,0,-1.9,1.1,.45,.7,-.3,'#a8a08e'); G.scatola(7.6,0,-1.2,.9,.4,.6,.8,'#a8a08e'); G.tipo=0;
  /* la fossa: terra rovesciata, il coperchio di pietra spostato, la croce di piombo */
  G.tipo=3; G.scatola(.2,-.1,.4,3.2,.12,1.9,0,'#4a3c2a'); G.scatola(-2.4,0,.3,1.7,.4,1.4,.3,'#7a6648'); G.scatola(3.0,0,.9,1.5,.34,1.1,-.2,'#7a6648'); G.tipo=0;
  G.tipo=1; G.scatola(1.7,0,-.6,1.9,.24,1.2,-.35,'#aaa496'); G.tipo=0;
  var Pk=new PL.Penna(G,M0(),8); Pk.arto(V(.7,.3,.4),V(.7,1.5,.4),.06,.06,'#9aa0a6',1); Pk.arto(V(.35,1.2,.4),V(1.05,1.2,.4),.06,.06,'#9aa0a6',1);
  var mn={veste:'#2a2420',calzoni:'#2a2420',lunga:true,calvo:1,pelle:'#d6a078',alto:1.8,fine:18,maniche:true,manto:'#2a2420'};
  U(G,0,-.8,.3,-40,'colpisce',1,Object.assign({},mn,{spada:null,lancia:[.04,1,0],asta:[1.4,.9]})); U(G,0,1.3,1.1,-150,'carponi',2,mn); U(G,0,-.1,1.6,-90,'porta',3,Object.assign({},mn,{alto:1.85}));
  U(G,0,2.8,.2,-140,'parla',4,{veste:'#7a1f2a',manto:'#e9e0cf',lunga:true,capelli:'#d4d2c8',barba:1,alto:1.85,fine:18,asta:[1.5,.9],lancia:[.05,1,0]});
  return esci2(G,{cx:v?0:.4,cz:-.4,w:v?7.8:11,el:16,y:3.1},Object.assign({},ORO,{raggio:22,sole:[-.5,.5,.55]})); }
/* ---------- m6. circa 1200: la spada nella roccia, in un cimitero, con la chiesa ---------- */
function m6(v){ var G=new S(), R=dado(49), hf=function(x,z){ return .1*Math.sin(x*.4)*Math.cos(z*.3); }, i;
  prato2(G,R,hf,-14,15,function(x){ return -5.2; },12);
  G.tipo=1; G.pannello([-8,-3.6],[1,-3.6],0,3.4,[{u:2.2,w:1.5,b:.5,h:2.2,arco:1},{u:5.0,w:1.5,b:0,h:2.4,arco:1},{u:7.8,w:1.5,b:.5,h:2.2,arco:1}],.7,[0,-1],'#c9bf9f'); G.scatola(2.6,0,-4.2,2.4,6.4,2.4,0,'#bdb392'); G.tipo=0;
  G.tipo=4; G.tetto(-3.5,3.4,-4.4,9.8,2.6,2.0,0,'#8a4a36','#c9bf9f',.3); G.cilindro(2.6,6.4,-4.2,1.9,2.4,'#6f7f9a',4,0); G.tipo=0;
  var cr=new PL.Penna(G,M0(),6); cr.arto(V(2.6,8.8,-4.2),V(2.6,9.6,-4.2),.04,.04,'#7a5a38',1);
  [[-6.4,-1.8],[-4.8,-.9],[5.6,-1.6],[7.0,-.6]].forEach(function(p){ G.tipo=1; G.scatola(p[0],0,p[1],.55,.9,.18,0,'#a8a08e'); G.tipo=0; });
  /* la pietra con l'incudine e la spada, grande, al centro */
  G.tipo=1; G.scatola(0,0,.5,1.9,1.1,1.5,.1,'#8f8a7c'); G.scatola(.1,1.1,.5,1.5,.25,1.1,.1,'#a29c8c'); G.tipo=0;
  var Pa=new PL.Penna(G,M0(),8); Pa.arto(V(-.25,1.38,.5),V(.35,1.38,.5),.16,.16,'#2c2a2a',1); Pa.arto(V(.35,1.42,.5),V(.8,1.38,.5),.07,.03,'#3a3838',1); Pa.arto(V(0,1.55,.5),V(0,1.75,.5),.13,.13,'#2c2a2a',1);
  var Pk=new PL.Penna(G,M0(),10); Pk.arto(V(0,1.4,.5),V(0,2.28,.5),.045,.055,'#e6eaec',1); Pk.arto(V(-.27,2.3,.5),V(.27,2.3,.5),.04,.04,'#d9b452',1); Pk.arto(V(0,2.3,.5),V(0,2.58,.5),.038,.034,'#6f4a2a',1); Pk.ell(V(0,2.64,.5),[.075,.075,.075],'#e0b64e');
  U(G,0,-1.9,1.5,-20,'colpisce',0,{veste:'#8f5b3a',calzoni:'#6d5a42',pelle:'#e0b48c',capelli:'#a47a42',alto:1.62,fine:18,mantoCorto:1});
  U(G,0,-3.8,1.0,-15,'parla',2,{veste:'#3b4a8a',lunga:true,manto:'#2f3a6a',clamide:1,pelle:'#d6a078',capelli:'#e0ddd2',barba:2,barbacol:'#e0ddd2',alto:1.9,fine:20,ritocca:{Bd:[96,22,34]}});
  A.civ(G,0,2.2,1.5,-160,'parla',4,{alto:1.88,corazza:'#aeb6bd',maniche:true,scudo:{col:'#a8322a',bordo:'#d9c79a',tondo:1},veste:'#486a8f'}); A.civ(G,0,3.8,.6,-150,'fermo',5,{alto:1.86,corazza:'#aeb6bd',maniche:true,veste:'#6f7a4e',lancia:[.04,1,0],asta:[1.7,1]}); A.civ(G,0,5.2,1.6,-140,'parla',3,{alto:1.8,veste:'#8a3a2a'});
  return esci2(G,{cx:v?-.4:.4,cz:-.1,w:v?7.8:10.4,el:16,y:2.2},Object.assign({},ORO,{raggio:22})); }
/* ---------- m7. 1485: la stamperia di Caxton ---------- */
function armatura(G,x,z,k){ var P=new PL.Penna(G,M0(),12), ac='#8f98a2', sc='#6f7882'; G.tipo=6; G.cilindro(x,0,z,.5*k,.1*k,'#6f4f30',10,.5*k); G.tipo=0; P.arto(V(x,.1*k,z-.1*k),V(x,1.35*k,z-.1*k),.04*k,.04*k,'#6f4f30',1);
  P.arto(V(x-.13*k,.1*k,z),V(x-.16*k,.95*k,z),.075*k,.06*k,ac,1); P.arto(V(x+.13*k,.1*k,z),V(x+.16*k,.95*k,z),.075*k,.06*k,ac,1); P.ell(V(x,1.0*k,z),[.3*k,.17*k,.2*k],sc);
  P.ell(V(x,1.38*k,z),[.22*k,.33*k,.16*k],ac); P.ell(V(x,1.46*k,z+.05*k),[.17*k,.2*k,.08*k],'#c3cad1'); P.ell(V(x,1.1*k,z),[.25*k,.14*k,.18*k],sc); P.ell(V(x-.17*k,.82*k,z),[.1*k,.18*k,.12*k],sc); P.ell(V(x+.17*k,.82*k,z),[.1*k,.18*k,.12*k],sc); P.arto(V(x+.42*k,1.05*k,z+.05*k),V(x+.46*k,.95*k,z+.15*k),.05*k,.05*k,'#5a6068',1); P.arto(V(x+.44*k,.75*k,z+.12*k),V(x+.44*k,1.5*k,z+.12*k),.018*k,.012*k,'#dfe2e3',1);
  P.ell(V(x-.3*k,1.6*k,z),[.12*k,.1*k,.12*k],ac); P.ell(V(x+.3*k,1.6*k,z),[.12*k,.1*k,.12*k],ac);
  P.arto(V(x-.36*k,1.55*k,z),V(x-.4*k,1.05*k,z+.05*k),.065*k,.055*k,ac,1); P.arto(V(x+.36*k,1.55*k,z),V(x+.4*k,1.05*k,z+.05*k),.065*k,.055*k,ac,1);
  P.ell(V(x,1.78*k,z),[.09*k,.07*k,.09*k],sc); P.ell(V(x,1.96*k,z),[.15*k,.17*k,.16*k],ac); P.arto(V(x-.13*k,1.94*k,z+.12*k),V(x+.13*k,1.94*k,z+.12*k),.025*k,.025*k,'#2a2a2e',1); P.arto(V(x,2.08*k,z-.02*k),V(x-.03*k,2.38*k,z-.2*k),.04*k,.01*k,'#a8322a',1); }
function m7(v){ var G=new S(), R=dado(50), i;
  G.tipo=6; for(var x=-9;x<9;x+=1.0) G.scatola(x+.5,-.05,1,1.03,.08,12,0,mix('#8a6a42','#9a7a52',rum(x,1,1))); G.tipo=0;
  G.tipo=1; G.pannello([-10,-3.4],[10,-3.4],0,6.4,[{u:13.5,w:1.8,b:1.9,h:2.8,arco:1}],.8,[0,-1],'#d6c9aa'); G.tipo=0;
  G.tipo=6; G.scatola(0,6.2,-3.0,20,.35,.5,0,'#6f4f30'); G.tipo=0;
  /* arazzo azzurro con le due spade incrociate */
  G.quad([-3.4,4.9,-3.38],[-.4,4.9,-3.38],[-.4,1.3,-3.38],[-3.4,1.3,-3.38],'#2f5a96'); G.quad([-3.4,1.3,-3.38],[-.4,1.3,-3.38],[-.4,4.9,-3.38],[-3.4,4.9,-3.38],'#2f5a96'); G.quad([-3.4,1.3,-3.36],[-.4,1.3,-3.36],[-.4,1.12,-3.36],[-3.4,1.12,-3.36],'#e0b64e');
  var Ps=new PL.Penna(G,M0(),8); Ps.arto(V(-3.0,1.8,-3.3),V(-.8,4.4,-3.3),.05,.04,'#dfe2e3',1); Ps.arto(V(-.8,1.8,-3.3),V(-3.0,4.4,-3.3),.05,.04,'#dfe2e3',1); Ps.arto(V(-2.9,2.1,-3.28),V(-.9,2.1,-3.28),.04,.04,'#c9a24a',1); Ps.ell(V(-1.9,3.1,-3.25),[.2,.2,.05],'#c9a24a');
  armatura(G,-4.9,-1.2,1.0);
  /* il torchio: telaio di legno, vite, barra, piano di stampa; l'operaio tira la barra */
  G.tipo=6; G.scatola(2.6,0,-.6,2.5,1.0,1.6,0,'#7a5a38'); G.scatola(1.55,1.0,-.6,.28,2.6,.3,0,'#6f4f30'); G.scatola(3.65,1.0,-.6,.28,2.6,.3,0,'#6f4f30'); G.scatola(2.6,3.4,-.6,2.4,.36,.5,0,'#6f4f30'); G.cilindro(2.6,2.1,-.6,.18,1.3,'#5a4630',10,.18); G.tipo=0;
  var Pp=new PL.Penna(G,M0(),8); Pp.arto(V(2.6,2.5,-.6),V(3.9,2.5,.5),.07,.06,'#4a3a2a',1); G.quad([1.9,1.05,-1.0],[3.3,1.05,-1.0],[3.3,1.05,-.2],[1.9,1.05,-.2],'#e9e2cf'); G.quad([1.9,1.05,-.2],[3.3,1.05,-.2],[3.3,1.05,-1.0],[1.9,1.05,-1.0],'#e9e2cf');
  U(G,0,4.4,.7,-170,'colpisce',3,{veste:'#8f5b3a',calzoni:'#6d5a42',pelle:'#d6a078',capelli:'#4a3323',alto:1.85,fine:18,maniche:true,mantoCorto:1});
  U(G,0,.6,.0,-20,'parla',1,{veste:'#2f5a96',calzoni:'#4a3f35',pelle:'#e0b48c',capelli:'#a47a42',alto:1.85,fine:18,mantoCorto:1,barba:1});
  /* il libro stampato, aperto, su un leggio ben in vista */
  G.tipo=6; G.scatola(-1.2,0,1.6,2.2,.95,1.3,0,'#8a6a42'); G.tipo=0; var by=.97; G.quad([-2.3,by,.95],[-1.2,by+.03,.95],[-1.2,by+.03,2.25],[-2.3,by,2.25],'#f4ebd2'); G.quad([-1.2,by+.03,.95],[-.1,by,.95],[-.1,by,2.25],[-1.2,by+.03,2.25],'#efe4c8'); G.scatola(-1.2,by-.04,1.6,.08,.06,1.34,0,'#7a1f2a'); G.scatola(-1.2,by-.06,1.6,2.3,.04,1.4,0,'#7a1f2a');
  for(i=0;i<10;i++){ var zz=1.1+i*.11; G.quad([-2.15,by+.005,zz],[-1.4,by+.02,zz],[-1.4,by+.02,zz+.035],[-2.15,by+.005,zz+.035],'#3a2a1a'); G.quad([-1.0,by+.02,zz],[-.25,by+.005,zz],[-.25,by+.005,zz+.035],[-1.0,by+.02,zz+.035],'#3a2a1a'); }
  return esci2(G,{cx:v?-.8:-.4,cz:.2,w:v?7.8:10.4,el:17,y:2.7},Object.assign({},ORO,{raggio:20,sole:[-.45,.5,.6]})); }
/* ---------- la sagoma: un'ombra scura e indistinta, mantello e lancia, senza volto né pieghe ---------- */
function ombra(G,x,y,z,k){ var c='#2b323a', P=new PL.Penna(G,M0(),10); G.tipo=0; G.cilindro(x,y,z,.62*k,1.5*k,c,12,.2*k); P.ell(V(x,y+1.62*k,z),[.3*k,.2*k,.2*k],c); P.ell(V(x,y+1.9*k,z),[.17*k,.2*k,.17*k],c); P.arto(V(x+.5*k,y,z),V(x+.5*k,y+2.9*k,z),.025*k,.02*k,'#2a3036',1); P.arto(V(x+.5*k,y+2.9*k,z),V(x+.5*k,y+3.15*k,z),.03*k,.002,'#2a3036',1); P.arto(V(x+.36*k,y+1.4*k,z),V(x+.5*k,y+1.2*k,z),.07*k,.05*k,c,1); }
function sagoma(v){ var G=new S(), R=dado(31), i, hf0=function(){ return 0; };
  G.tipo=6; for(var x=-10;x<10;x+=1.0) G.scatola(x+.5,-.1,0,1.03,.1,14,0,A.mix('#7a5a3a','#8a6a46',rum(x,1,1))); G.tipo=0;
  G.tipo=1; G.pannello([-8,-3.2],[10,-3.2],0,6.6,[{u:9.6,w:3.0,b:0,h:4.2,arco:1}],.9,[0,-1],'#8a8070'); G.tipo=0;
  G.tipo=3; G.scatola(0,-.7,-7.5,40,.8,8,0,'#7d8a8d'); G.tipo=0;
  G.tipo=0; G.quad([-16,-1,-10.5],[16,-1,-10.5],[16,9,-10.5],[-16,9,-10.5],'#cfd8dc'); G.quad([-16,9,-10.5],[16,9,-10.5],[16,-1,-10.5],[-16,-1,-10.5],'#cfd8dc');
  for(i=0;i<3;i++) alone(G,.6+i*1.0+R()*.4,1.0+R()*2.0,-9.2,3.4+R()*1.5,1.8+R()*1.2,'226,232,236',.3+R()*.15);
  
  tavolo3(G,3.0,-.2,2.9,1.2,.84,'#8a6a42');
  G.tipo=0; var by=.9, bz=-.2, Pn=new PL.Penna(G,M0(),8);
  G.quad([1.65,by,bz-.5],[2.7,by+.02,bz-.5],[2.7,by+.02,bz+.5],[1.65,by,bz+.5],'#f4ebd2'); G.quad([2.72,by+.02,bz-.5],[3.77,by,bz-.5],[3.77,by,bz+.5],[2.72,by+.02,bz+.5],'#efe4c8'); G.scatola(2.7,by-.02,bz,.1,.06,1.04,0,'#7a1f2a');
  for(i=0;i<9;i++){ var zz=bz-.4+i*.1; G.quad([1.75,by+.003,zz],[2.6,by+.01,zz],[2.6,by+.01,zz+.025],[1.75,by+.003,zz+.025],'#4a3a2a'); if(i<7) G.quad([2.82,by+.01,zz],[3.66,by+.003,zz],[3.66,by+.003,zz+.025],[2.82,by+.01,zz+.025],'#4a3a2a'); }
  Pn.arto(V(3.3,by+.02,bz+.2),V(3.35,by+.5,bz+.5),.008,.005,'#efe6d2',1); Pn.ell(V(3.28,by+.04,bz+.42),[.05,.07,.05],'#2a2a2a');
  Pn.arto(V(4.2,by,bz-.2),V(4.2,by+.34,bz-.2),.05,.05,'#e8dcc0',1); fiamme(G,4.2,by+.36,bz-.2,.24,R,.5); Pn.arto(V(4.2,by,bz-.2),V(4.2,by+.02,bz-.2),.1,.1,'#a8884a',1);
  G.tipo=6; G.scatola(1.05,0,-.2,.55,.52,.55,0,'#6f5030'); G.tipo=0;
  U(G,0,1.0,-.2,0,'siede',1,{veste:'#4f4438',lunga:true,manto:'#3b342b',clamide:1,pelle:'#d1a074',capelli:'#a8a398',calvo:1,barba:1,alto:1.8,fine:20,ritocca:{L:18,C:34,Bd:[58,6,58],Bs:[50,8,62],H:.66}});
  return esci2(G,{cx:v?.6:.9,cz:-1.2,w:v?6.0:7.2,el:19,y:2.1},{raggio:16,sole:[.3,.22,.8],csole:[.55,.7,1],ccielo:[.45,.58,.9],isole:.5,icielo:.6,amb:.2,espo:1.05,fuochi:[{x:3.9,y:1.5,z:-.1,f:7,d:10,col:'#ffb25c'}]}); }
function tavolo3(G,x,z,w,d,h,col){ G.tipo=6; G.scatola(x,h-.08,z,w,.08,d,0,col||'#8a6a42'); [[-1,-1],[1,-1],[-1,1],[1,1]].forEach(function(q){ G.scatola(x+q[0]*(w/2-.1),0,z+q[1]*(d/2-.1),.1,h-.08,.1,0,'#6f5030'); }); G.tipo=0; }
/* ---------- fine: l'ombra grande sull'altura, nella nebbia ---------- */
function fine(v){ var G=new S(), R=dado(31), hf=function(x,z){ return 3.2*Math.exp(-(x*x+(z+1)*(z+1))/(2*6*6))+.1*Math.sin(x*.6)*Math.sin(z*.5); }, i;
  A.suolo(G,hf,-26,26,-26,24,.9,function(x,z,y,m){ return mix(mix('#8d9a8d','#738476',m),'#a2a9a2',Math.max(0,(y-1.5)/3)*.4); });
  A.ciuffi(G,hf,R,420,-14,14,-12,12,'#8d9a8d','#738476'); for(i=0;i<7;i++) A.sassi(G,hf,R,1,-5,5,-4,4,.3,'#9c9d99');
  G.tipo=0; G.quad([-22,-1,-11],[22,-1,-11],[22,12,-11],[-22,12,-11],'#dde5e9'); G.quad([-22,12,-11],[22,12,-11],[22,-1,-11],[-22,-1,-11],'#dde5e9');
  var y=hf(0,-1.2);
  for(i=0;i<8;i++) alone(G,-5+i*1.3+R()*.5,y+.8+R()*2.6,-4.0-R()*3,3.6+R()*1.6,2.0+R()*1.4,'232,238,242',.35+R()*.15);
  alone(G,0,y-.1,-.4,10,1.8,'232,238,242',.55);
  return esci2(G,{cx:v?-.2:2.4,cz:-1.4,w:v?7:9.4,el:14,y:y+(v?-.1:1.2)},{raggio:20,sole:[-.3,.5,.6],csole:[.9,.98,1.1],ccielo:[.72,.82,.98],isole:.7,icielo:1.05,velo:0}); }
function figura(G,x,y,z,alto){ var c='#222'; U(G,y,x,z,-78,'fermo',2,{veste:c,calzoni:c,manto:c,clamide:1,lunga:true,elmo:c,cresta:false,pelle:c,capelli:c,barba:0,alto:alto,lancia:[.05,1,0],asta:[1.5,.9],maniche:true,fine:8}); }
function fineFig(v){ var G=new S(), y=3.2*Math.exp(-(0+(-1.2+1)*(-1.2+1))/(72)); figura(G,0,y,-1.2,v?1.9:3.0); return esci2(G,{cx:v?-.2:2.4,cz:-1.4,w:v?7:9.4,el:14,y:y+(v?-.1:1.2)},{raggio:20,sole:[-.3,.5,.6],velo:0}); }
function sagomaFig(v){ var G=new S(); figura(G,1.6,-.3,-5.0,2.5); return esci2(G,{cx:v?.6:.9,cz:-1.2,w:v?6.0:7.2,el:19,y:2.1},{raggio:16,sole:[.3,.35,.8],velo:0}); }
A.prato2=prato2; A.alone=alone; A.armatura=armatura; dueF('m2',m2); dueF('m3',m3); dueF('m4',m4); dueF('m5',m5); dueF('m6',m6); dueF('m7',m7); dueF('sagoma',sagoma); dueF('fine',fine); dueF('fineF',fineFig); dueF('sagomaF',sagomaFig);
})();
