/* Artù, tavole 3-7 della prima metà (23 dicembre 2026, giro «tavole piene»): la lettera, i Sassoni, la sala di legno, il monte Badon, Gildas. Schemi: persone, edifici e colli sono di fantasia. */
(function(){ var A=PL.artu, S=A.S, dado=A.dado, mix=A.mix, rum=A.rum, V=PL.v3, PI=Math.PI, M0=function(){ return new THREE.Matrix4(); }, Q=A.Q, esci2=A.esci2, U=A.U, civ=A.civ, donna=A.donna, bimbo=A.bimbo, rom=A.rom, suolo=A.suolo, ciuffi=A.ciuffi, sassi=A.sassi, lunga=A.lunga, mare=A.mare;
function dueF(nome,fn){ Q[nome]=function(){ var r=fn(false); r.L=1500; r.A=1000; return r; }; Q[nome+'_v']=function(){ var r=fn(true); r.L=900; r.A=1200; return r; }; }
function toga(G,y,x,z,gr,posa,i,o){ return U(G,y,x,z,gr,posa,Object.assign({veste:'#f1ead8',lunga:1,manto:'#e6dcc4',clamide:1,pelle:A.PELLI[i%4],capelli:['#6b5a48','#b9b0a2','#4a3323','#8f877b'][i%4],barba:i%2,alto:1.76,fine:14},o||{})); }
function colonna(G,x,y,z,h,r){ G.tipo=1; G.cilindro(x,y,z,r*1.25,.3,'#cbc6b8',12,r*1.25); G.cilindro(x,y+.3,z,r,h-.9,'#d6d1c3',14,r*.9); G.cilindro(x,y+h-.6,z,r*1.05,.3,'#cbc6b8',12,r*1.3); G.scatola(x,y+h-.3,z,r*3,.3,r*3,0,'#cbc6b8'); G.tipo=0; }
/* ---------- 3. «difendetevi da soli», 410 ---------- */
function lettera3(v){ var G=new S(), R=dado(5), i, hf=function(){ return 0; };
  G.tipo=1; for(var x=-16;x<16;x+=1.8) for(var z=-7;z<12;z+=1.8) G.quad([x,0,z],[x,0,z+1.8],[x+1.8,0,z+1.8],[x+1.8,0,z],mix('#a8a396','#8f8b7e',rum(x,z,1.7)+R()*.2)); G.tipo=0;
  /* la basilica del foro: facciata di colonne, muro di pietra, porta, tetto di tegole; i gradini */
  G.tipo=1; G.scatola(0,0,-5.6,30,7.4,1.6,0,'#b3ad9d'); G.scatola(0,0,-4.2,30,.25,1.6,0,'#c2bcad'); G.scatola(0,0,-3.2,30,.12,.9,0,'#bdb7a8'); G.tipo=0;
  [-9,-6,-3,0,3,6,9].forEach(function(c,k){ colonna(G,c+(k===3?0:0),0,-4.1,6,.42); }); G.tipo=1; G.scatola(0,6,-4.1,22,.55,1.2,0,'#cbc6b8'); G.tipo=0; G.tipo=4; G.tetto(0,6.4,-4.2,23,3.4,1.5,0,'#9a5a42','#cbc6b8',.4); G.tipo=0;
  G.tipo=1; G.scatola(0,0,-4.9,3.0,4.4,.3,0,'#25221f'); G.tipo=0;
  /* il palchetto di pietra, basso, con il magistrato che legge */
  G.tipo=1; G.scatola(0,0,-1.8,3.0,.55,2.2,0,'#bdb8aa'); G.scatola(0,0,.2,3.0,.2,.8,0,'#bdb8aa'); G.tipo=0;
  var mg=toga(G,.55,0,-1.9,-90,'fermo',1,{veste:'#f1ead8',manto:'#e6dcc4',clamide:1,alto:1.9,barba:1,capelli:'#8f877b',diadema:'#7f8f3c',ritocca:{Bd:[60,14,104],Bs:[62,14,104],H:.92,C:12},fine:20});
  /* la lettera: pergamena tesa fra le mani, il sigillo di cera che pende */
  var ly=.55+1.38, lz=-1.38; G.tipo=0; var cp='#f2e8cf', q1=[-.3,ly+.2,lz-.1], q2=[.3,ly+.2,lz-.1], q3=[.3,ly-.2,lz+.06], q4=[-.3,ly-.2,lz+.06]; G.quad(q1,q2,q3,q4,cp); G.quad(q4,q3,q2,q1,'#e6dcbc');
  for(i=0;i<5;i++){ var k=i/5; G.quad([-.24,ly+.14-k*.28,lz-.095+k*.13],[.24-(i%2)*.08,ly+.14-k*.28,lz-.095+k*.13],[.24-(i%2)*.08,ly+.125-k*.28,lz-.09+k*.13],[-.24,ly+.125-k*.28,lz-.09+k*.13],'#4a3a2a'); }
  var Pn=new PL.Penna(G,M0(),10); Pn.arto(V(0,ly-.2,lz+.08),V(0,ly-.42,lz+.14),.012,.012,'#a82a22',1); Pn.ell(V(0,ly-.47,lz+.16),[.09,.09,.04],'#a82a22'); Pn.ell(V(0,ly-.47,lz+.19),[.05,.05,.02],'#c63a2e');
  /* i notabili in toga, di profilo, e gli uomini con le armi che litigano fra loro */
  toga(G,0,-2.2,-1.3,0,'fermo',0,{ritocca:{Bd:[80,20,70]},alto:1.8}); toga(G,0,-3.3,-.3,8,'parla',2,{alto:1.75}); toga(G,0,-2.6,.9,-15,'fermo',3,{alto:1.72,ritocca:{Bd:[20,14,40]}});
  toga(G,0,2.4,-1.2,180,'fermo',1,{alto:1.8,barba:1,ritocca:{Bd:[92,16,40]}}); toga(G,0,3.5,-.1,172,'parla',0,{alto:1.74,capelli:'#cfcfc4'}); donna(G,0,2.5,1.2,200,'fermo',2,{alto:1.64,manto:'#7a6f9a'});
  var arm=function(x,z,gr,posa,k,o){ return civ(G,0,x,z,gr,posa,k,Object.assign({lancia:[.05,1,0],asta:[1.5,.9],scudo:{col:['#7a3a2a','#3a5a7a','#b9a47a'][k%3],bordo:'#d9c79a',tondo:1},corazza:k%2?'#8d9598':null,elmo:k%3===0?'#9aa0a6':null,cresta:false,alto:1.82,veste:['#486a8f','#5b7f5a','#8a6a4a','#a0623f'][k%4],barba:1,maniche:true,lunga:false},o||{})); };
  arm(-4.7,1.1,-20,'parla',0,{ritocca:{Bd:[118,30,36]},lancia:null}); arm(-3.5,2.1,170,'colpisce',1,{lancia:null,spada:[.5,.9,0],ritocca:{L:6}}); arm(-5.6,2.4,10,'fermo',2,{});
  arm(4.7,1.2,190,'parla',3,{ritocca:{Bd:[126,28,30]},lancia:null}); arm(5.8,2.3,170,'lancia',4,{}); arm(3.9,2.3,-170,'parla',5,{lancia:null,ritocca:{Bd:[108,22,40]}});
  rom(G,.55,-1.2,-2.7,-90,'lancia',0,{alto:1.9,lancia:[.05,1,0],asta:[1.5,.9]}); rom(G,.55,1.2,-2.7,-90,'lancia',2,{alto:1.9,lancia:[.05,1,0],asta:[1.5,.9]});
  sassi(G,hf,R,8,-14,14,3,10,.15,'#8b867c');
  return esci2(G,{cx:0,cz:.5,w:v?7.2:9.6,el:24,y:1.15},{raggio:20,sole:[-.5,.45,.62]}); }
/* ---------- 4. i Sassoni: tre navi lunghe che toccano riva (Gildas 23: «tre cyulae») ---------- */
function sassoni3(v){ var G=new S(), R=dado(8), i, zb=v?3.2:1.7, hf=function(x,z){ return z<zb?-.3:Math.min(.4,-.3+(z-zb)*.12); };
  suolo(G,hf,-26,26,zb-.2,24,1.1,function(x,z,y,m){ var d=(z-zb); return d<6?mix(mix('#dccfa6','#cdbd91',m),'#b6a67c',Math.max(0,1-d)*.4):mix(mix('#a5a766','#7f9150',m),'#8da057',.3); });
  mare(G,-30,30,-40,zb+.9,.5,.5);
  var nv=v?[[4.4,-2.0,-2.55],[6.6,-2.0,-2.5],[8.8,-2.2,-2.55]]:[[6.2,-2.1,-2.52],[8.9,-2.0,-2.55],[11.6,-2.1,-2.5]];
  nv.forEach(function(n,k){ lunga(G,{x:n[0],z:zb+n[1],y:-.28,ry:n[2],k:.5,fine:11,nScudi:8,scudi:[['#a8322a','#2f4f7a','#d9b452','#e9e0cf','#3f6a4a'][k],'#e9e0cf']}); });
  var sax={calzoni:'#7d6a4a',elmo:null,fine:14,alto:1.9,barba:1,pelle:'#e0b48c',maniche:true,cresta:false};
  var sa=function(x,z,gr,posa,k,o){ return U(G,hf(x,z),x,z,gr,posa,Object.assign({},sax,{veste:['#a07a4a','#7d8a5a','#8a5a3a','#6f7a8a'][k%4],capelli:['#c9a24a','#a47a42','#6b4a2a'][k%3],scudo:{col:['#a8322a','#2f4f7a','#d9b452','#e9e0cf','#3f6a4a'][k%5],bordo:'#e6d2a0',tondo:1},lancia:[.1,1,0],asta:[1.6,.9],elmo:k%4===0?'#9aa0a6':null},o||{})); };
  sa(.4,zb+1.0,-60,'passo1',0,{}); sa(2.2,zb+1.4,-45,'passo2',1,{}); sa(4.1,zb+.8,-70,'passo1',2,{y:-.05}); sa(6.4,zb+1.5,-50,'passo2',3,{}); sa(1.4,zb+3.0,-20,'fermo',4,{ritocca:{Bd:[110,20,40]},lancia:null});
  /* le famiglie che scendono: donne con fagotti e bambini, un vecchio col bastone, capre */
  donna(G,hf(-.6,zb+3.3),-.6,zb+3.3,-40,'porta',0,{alto:1.8}); bimbo(G,hf(.3,zb+4.1),.3,zb+4.1,-60,'passo1',1,{alto:1.2}); donna(G,hf(3.0,zb+3.4),3.0,zb+3.4,-35,'porta',2,{alto:1.78,manto:'#9a7a52'}); civ(G,hf(2.0,zb+4.3),2.0,zb+4.3,-20,'fermo',3,{alto:1.84,capelli:'#cfcfc4',barba:1,lunga:true,asta:[1.5,.7],lancia:[.03,1,0]}); bimbo(G,hf(4.6,zb+3.0),4.6,zb+3.0,-10,'passo2',0,{alto:1.15});
  [[3.9,zb+5.2,.3],[-.9,zb+5.2,2.4]].forEach(function(q){ var y=hf(q[0],q[1]), Pc=new PL.Penna(G,M0(),8), ca=Math.cos(q[2]), sa2=Math.sin(q[2]); function L(a,b,c){ return V(q[0]+a*ca+c*sa2,y+b,q[1]-a*sa2+c*ca); } [[0,.62,0,.6,.36,.3],[.3,.7,.08,.3,.28,.26],[-.3,.68,-.08,.32,.3,.27],[.05,.82,.0,.38,.2,.28],[-.05,.5,.1,.45,.22,.25]].forEach(function(o,i){ Pc.ell(L(o[0],o[1],o[2]),[o[3],o[4],o[5]],i%2?'#efe8d6':'#e6decb'); }); Pc.ell(L(.78,.78,0),[.2,.2,.15],'#3a3028'); Pc.ell(L(.7,.9,.12),[.07,.1,.04],'#3a3028'); Pc.ell(L(.7,.9,-.12),[.07,.1,.04],'#3a3028'); [[.34,.14],[.34,-.14],[-.34,.14],[-.34,-.14]].forEach(function(w){ Pc.arto(L(w[0],.4,w[1]),L(w[0],.02,w[1]),.07,.05,'#3a3028',1); }); });
  /* il capo dei Britanni, che li accoglie: mantello azzurro, torque d'oro, la mano tesa; dietro tre uomini e un cavaliere */
  var bx=v?1.8:5.9, bz=zb+4.3;
  U(G,hf(bx,bz),bx,bz,188,'parla',1,{veste:'#8f5b3a',manto:'#2f5a96',clamide:1,collare:'#e0b64e',barba:1,capelli:'#4a3323',pelle:'#d8a77e',alto:1.95,ritocca:{Bd:[96,26,24]},fine:20});
  [[bx+1.3,bz+.6,200],[bx+.9,bz-1.1,175]].forEach(function(q,k){ civ(G,hf(q[0],q[1]),q[0],q[1],q[2],'lancia',k+3,{alto:1.85,lancia:[.05,1,0],asta:[1.5,.9],scudo:{col:'#3a5a7a',bordo:'#d9c79a',tondo:1},veste:['#486a8f','#5b7f5a'][k],barba:1,maniche:true,lunga:false}); });
  A.CAV(G,hf,bx+2.6,bz+.2,-1,.1,0,{veste:'#c9b27a',manto:'#7a1f2a',clamide:1,alto:1.85,lancia:[.05,1,0],asta:[1.6,1],cavallo:{col:'#6a4a32',sella:'#7a1f2a'},fine:12});
  /* il Saxon capo: mantello rosso, elmo, mano sul petto, di faccia al britanno */
  U(G,hf(bx-2.3,bz),bx-2.3,bz,8,'parla',2,{veste:'#8a5a3a',manto:'#a8322a',clamide:1,elmo:'#c9b27a',cresta:false,barba:2,capelli:'#c9a24a',pelle:'#e0b48c',alto:1.98,ritocca:{Bd:[70,20,90]},scudo:{col:'#d9b452',bordo:'#e6d2a0',tondo:1},fine:20});
  sassi(G,hf,R,10,-16,16,zb+1,zb+9,.18,'#9a968a');
  return esci2(G,{cx:v?2.8:4.6,cz:zb+(v?2.4:2.0),w:v?7.8:11.6,el:18,y:1.05},{raggio:24,sole:[-.55,.42,.62]}); }
dueF('lettera',lettera3); dueF('sassoni',sassoni3);

/* ---- fuoco e fumo buoni (copiati da cost2.js): fiamme a sprite sfumati ---- */
var T=THREE, FTX=[]; function texFiamma(v){ if(FTX[v]) return FTX[v]; var W=128, H=256, c=document.createElement('canvas'); c.width=W; c.height=H; var g=c.getContext('2d');
  function forma(sc,dx,top){ var pts=[], n=14, i; for(i=0;i<=n;i++){ var t=i/n, w=Math.sin(Math.PI*Math.pow(t,.72))*W*.42*sc*(1-.28*t); pts.push([W/2+dx*t*t+Math.sin(t*5+v*2)*6*t,H-6-t*(H-14)*top,w]); } g.beginPath(); for(i=0;i<=n;i++) g.lineTo(pts[i][0]+pts[i][2],pts[i][1]); for(i=n;i>=0;i--) g.lineTo(pts[i][0]-pts[i][2]*(1+.1*Math.sin(i*2+v)),pts[i][1]); g.closePath(); }
  var cols=[['rgba(70,12,6,0)','rgba(150,30,10,.8)','rgba(196,44,14,1)',1,0,1],['rgba(200,70,14,0)','rgba(232,100,20,.95)','rgba(244,120,26,1)',.8,-4,.86],['rgba(255,170,50,0)','rgba(255,196,64,.9)','rgba(255,206,84,1)',.56,-6,.6],['rgba(255,244,200,0)','rgba(255,240,180,.7)','rgba(255,250,224,1)',.3,-8,.34]];
  cols.forEach(function(q,k){ var gr=g.createLinearGradient(0,H,0,0); gr.addColorStop(0,q[2]); gr.addColorStop(.5,q[1]); gr.addColorStop(1,q[0]); g.fillStyle=gr; forma(q[3],(v%2?1:-1)*(10+k*4),q[5]); g.fill(); });
  return FTX[v]=new T.CanvasTexture(c); }
function fiamme(G,x,y,z,h,R,k){ (G.fumi=G.fumi||[]); var i, n=Math.round(12*(k||1));
  for(i=0;i<n;i++){ var a=R()*6.28, d=R()*h*.34, hh=h*(.4+R()*.85), ww=hh*(.26+R()*.14), m=new T.SpriteMaterial({map:texFiamma(i%4),transparent:true,depthWrite:false,opacity:.96}), sp=new T.Sprite(m); sp.position.set(x+Math.cos(a)*d,y+hh*.5,z+Math.sin(a)*d*.6+.05*i/n); sp.scale.set(ww,hh,1); m.rotation=(R()-.5)*.22; G.fumi.push(sp); } }
A.fiamme=fiamme;
function tavolo(G,x,z,w,d,h,col){ G.tipo=6; G.scatola(x,h-.08,z,w,.08,d,0,col||'#8a6a42'); [[-1,-1],[1,-1],[-1,1],[1,1]].forEach(function(q){ G.scatola(x+q[0]*(w/2-.1),0,z+q[1]*(d/2-.1),.1,h-.08,.1,0,'#6f5030'); }); G.tipo=0; }
/* ---------- 5. dentro le mura, una sala di legno (Wroxeter, Birdoswald) ---------- */
function citta3(v){ var G=new S(), R=dado(12), i, hf=function(x,z){ return .04*Math.sin(x*.7)*Math.sin(z*.6); };
  suolo(G,hf,-24,24,-18,22,1.0,function(x,z,y,m){ return mix(mix('#9a9266','#7a8450',m),'#a79a74',Math.max(0,.35-Math.abs(z-3.8)*.08)); });
  ciuffi(G,hf,R,600,-20,20,-14,18,'#8c9650','#6f8248');
  /* la strada romana a lastroni, con buchi */
  G.tipo=1; for(var x=-24;x<24;x+=1.3){ for(var z=7.2;z<10;z+=1.3) if(R()>.15) G.quad([x,.05,z],[x,.05,z+1.2],[x+1.2,.05,z+1.2],[x+1.2,.05,z],mix('#a8a498','#8e8a7c',R())); } G.tipo=0;
  /* la basilica delle terme in rovina, sul fondo a sinistra: muro altissimo con due grandi archi, colonne tronche, pietre cadute */
  G.tipo=2; G.pannello([-9,-6.4],[1.5,-6.4],0,8.4,[{u:2.9,w:3.0,b:0,h:5.4,arco:1},{u:7.7,w:3.0,b:0,h:5.4,arco:1}],1.4,[0,-1],'#b9a885',[8.4,8.0,7.2,6.7,6.9,7.6,8.2,7.9,7.3,6.4,6.0]); G.tipo=0;
  G.tipo=2; G.scatola(-9,0,-6.7,1.4,8.2,1.6,0,'#b3a380'); G.scatola(1.5,0,-6.7,1.3,7.0,1.6,0,'#b3a380'); G.tipo=0;
  [[-6.6,-3.6,3.1],[-4.4,-3.5,4.4],[-2.2,-3.6,2.3]].forEach(function(c){ A.colonna(G,c[0],0,c[1],c[2],.45); });
  
  /* la sala di legno: pali, assi, tetto di paglia; porta aperta; sale dentro le rovine */
  var hx=4.2, hz=-2.2, hw=6.4, hd=3.8; G.tipo=3; G.scatola(hx,0,hz,hw+.8,.3,hd+.8,0,'#9a9486'); G.tipo=0;
  G.tipo=6; G.scatola(hx,.3,hz,hw,2.8,hd,0,'#a68858'); G.tipo=0; G.tipo=4; G.tetto(hx,3.1,hz,hw,hd,1.8,0,'#8a7648','#a68858',.8); G.tipo=0;
  var Pp=new PL.Penna(G,M0(),6); for(i=0;i<8;i++) Pp.arto(V(hx-hw/2+.3+i*.85,.3,hz+hd/2+.08),V(hx-hw/2+.3+i*.85,3.1,hz+hd/2+.08),.11,.11,'#5a4430',1);
  G.tipo=6; G.scatola(hx+.6,.3,hz+hd/2+.04,1.3,2.1,.08,0,'#2b2118'); G.scatola(hx+.6,2.45,hz+hd/2+.06,1.6,.14,.12,0,'#6f5030'); G.scatola(hx-.15,1.35,hz+hd/2+.06,.14,2.2,.12,0,'#6f5030'); G.scatola(hx+1.35,1.35,hz+hd/2+.06,.14,2.2,.12,0,'#6f5030'); G.scatola(hx-2.0,.3,hz+hd/2+.04,1.2,1.0,.06,0,'#6a5236'); G.tipo=0;
  /* il fabbro all'incudine, col fuoco della fucina */
  G.tipo=1; G.scatola(1.0,0,2.0,.9,.6,.5,0,'#6f6b64'); G.scatola(.8,.6,2.0,.8,.2,.45,0,'#4a4a4e'); G.tipo=0;
  var sm=U(G,0,.1,1.9,-20,'colpisce',2,{veste:'#8a7a56',lunga:false,calzoni:'#6d5a42',pelle:'#c98f68',capelli:'#2a1c12',barba:1,alto:1.84,maniche:true,fine:16,ritocca:{L:8}});
  var hm=sm.mani&&sm.mani[0]?sm.mani[0].clone().applyMatrix4(sm.M):V(.3,1.7,1.9); var Ph=new PL.Penna(G,M0(),8); Ph.arto(hm,V(hm.x+.16,hm.y+.12,hm.z-.12),.03,.03,'#6a4a2a',1); Ph.arto(V(hm.x+.1,hm.y+.1,hm.z-.07),V(hm.x+.3,hm.y+.2,hm.z-.2),.07,.07,'#55585e',1);
  G.tipo=1; G.scatola(2.7,0,2.3,1.1,.8,.9,0,'#7a766e'); G.tipo=0; fiamme(G,2.7,.82,2.3,.7,R,.9); var Pb=new PL.Penna(G,M0(),8); Pb.ell(V(2.7,.78,2.3),[.38,.06,.32],'#e6772a');
  /* una donna al telaio verticale (pesi di terracotta in basso), un'altra al fuoco con il paiolo, bambini, maiali, sacchi */
  G.tipo=6; [[6.8,1.0],[8.3,1.0]].forEach(function(q){ G.scatola(q[0],0,q[1],.12,2.5,.12,0,'#6f5030'); }); G.scatola(7.55,2.4,1.0,1.8,.12,.12,0,'#6f5030'); G.tipo=0; for(i=0;i<9;i++){ G.quad([6.9+i*.15,2.3,1.0],[6.9+i*.15+.03,2.3,1.0],[6.9+i*.15+.03,.7,1.0],[6.9+i*.15,.7,1.0],'#d9ccae'); G.quad([6.9+i*.15,.7,1.0],[6.9+i*.15+.03,.7,1.0],[6.9+i*.15+.03,2.3,1.0],[6.9+i*.15,2.3,1.0],'#d9ccae'); var Pw=new PL.Penna(G,M0(),6); Pw.ell(V(6.98+i*.15,.55,1.0),[.06,.09,.06],'#b8693f'); }
  G.tipo=0; G.quad([6.9,2.3,.98],[8.2,2.3,.98],[8.2,1.85,.98],[6.9,1.85,.98],'#b8563e'); G.quad([6.9,1.85,.98],[8.2,1.85,.98],[8.2,2.3,.98],[6.9,2.3,.98],'#b8563e');
  donna(G,0,7.55,1.8,-90,'porta',1,{alto:1.72,ritocca:{Bd:[85,20,40],Bs:[85,20,40]},veste:'#7c8f5a'});
  donna(G,0,-3.1,4.0,30,'fermo',3,{alto:1.68,ritocca:{Bd:[75,15,70]}}); G.tipo=0; var Pf=new PL.Penna(G,M0(),12); Pf.arto(V(-3.9,.5,4.7),V(-3.9,.1,4.7),.5,.62,'#3a3835'); Pf.ell(V(-3.9,.85,4.7),[.46,.34,.46],'#4a4642'); fiamme(G,-3.9,.05,4.7,.5,R,.6);
  bimbo(G,0,-2.3,5.5,-150,'passo2',0,{alto:1.2}); bimbo(G,0,1.9,5.2,10,'fermo',2,{alto:1.0});
  civ(G,0,3.3,4.6,150,'porta',4,{alto:1.78,lunga:false,ritocca:{Bd:[70,12,60],Bs:[70,12,60]}});
  [[-6.4,5.2,.4,'#d9b1a0'],[-5.1,6.1,2.4,'#8a6a58'],[-7.4,6.4,.9,'#d9b1a0']].forEach(function(q){ var Pg=new PL.Penna(G,M0(),8), y=0; Pg.ell(V(q[0],y+.42,q[1]),[.65,.36,.32],q[3]); Pg.ell(V(q[0]+.62,y+.45,q[1]),[.22,.22,.2],q[3]); [[.4,.15],[.4,-.15],[-.4,.15],[-.4,-.15]].forEach(function(w){ Pg.arto(V(q[0]+w[0],y+.3,q[1]+w[1]),V(q[0]+w[0],y,q[1]+w[1]),.06,.04,q[3],1); }); });
  G.tipo=6; for(i=0;i<4;i++) G.cilindro(-.8+i*.62,0,-.3,.3,.9,'#8a6a42',8,.3); [[7.9,3.3],[8.7,3.7]].forEach(function(q){ G.scatola(q[0],0,q[1],1.0,.8,.8,.2,'#a27a4a'); }); G.tipo=0; for(i=0;i<8;i++){ G.tipo=6; G.scatola(-12+i*1.3,0,10.9,.12,1.1,.12,0,'#6f5030'); G.tipo=0; } G.tipo=6; G.scatola(-7.5,.95,10.9,9.4,.1,.1,0,'#6f5030'); G.tipo=0;
  return esci2(G,{cx:v?2.4:3.2,cz:v?1.0:1.0,w:v?8:11,el:21,y:1.7},{raggio:26,sole:[-.55,.46,.62]}); }
/* ---------- 6. il monte Badon: il bastione di terra e la palizzata, da vicino ---------- */
function badon3(v){ var G=new S(), R=dado(21), i, ZB=-3.6;
  var bank=function(z){ var d=(z-ZB)/1.5; return z<ZB+1.2?1.5*Math.exp(-d*d*.35)+Math.max(0,ZB-z)*.01:0; };
  var hf=function(x,z){ var f=Math.max(0,(-z)*.2), dz=z-(ZB+2.2); return f+bank(z)-(Math.exp(-dz*dz*1.4)*.75)+.06*Math.sin(x*.6)*Math.sin(z*.7); };
  suolo(G,hf,-26,26,-20,16,.8,function(x,z,y,m){ var c=mix('#86a04e','#6f8f46',m); if(z<ZB+1.8&&z>ZB-1.8) c=mix(c,'#8a7656',.75); if(z<ZB-1.9) c=mix(c,'#8da057',.3); return mix(c,'#9fb69a',Math.max(0,Math.min(.5,(-z-8)/20))); });
  ciuffi(G,hf,R,900,-22,22,-14,12,'#8aa050','#6c8a44');
  /* la palizzata: tronchi appuntiti alti due metri, con una porta a due battenti aperta a sinistra; un ballatoio dietro */
  var pal=function(x){ var y=hf(x,ZB); G.tipo=6; G.cilindro(x,y-.1,ZB,.13,2.15+Math.sin(x*3.7)*.18,'#7a5a38',6,.04); G.tipo=0; };
  for(var x=-8;x<9;x+=.27){ if(x>-3.4&&x<-1.2) continue; pal(x); pal(x+.06); }
  G.tipo=6; G.scatola(2,hf(2,ZB)+1.35,ZB+.1,17,.1,.12,0,'#5a4430'); G.scatola(2,hf(2,ZB)+.55,ZB+.1,17,.1,.12,0,'#5a4430'); G.scatola(-3.55,0,ZB,.35,3.4,.35,0,'#5a4430'); G.scatola(-1.05,0,ZB,.35,3.4,.35,0,'#5a4430'); G.scatola(-2.3,hf(-2.3,ZB)+3.2,ZB,2.8,.3,.35,0,'#5a4430'); G.tipo=0;
  G.tipo=6; G.scatola(2,hf(2,ZB)+.4,ZB-1.0,17,.14,1.4,0,'#8a6a42'); G.tipo=0;
  /* i difensori sul ballatoio, dietro gli scudi; il capo a cavallo nella porta (Ambrosio Aureliano: nome da Gildas, tutto il resto è schema) */
  var yb=hf(2,ZB)+.45, br=function(x,gr,posa,k,o){ return civ(G,yb,x,ZB-.95,gr,posa,k,Object.assign({lancia:[.05,1,0],asta:[1.5,.9],scudo:{col:['#e9e0cf','#3a5a7a','#a8322a'][k%3],bordo:'#d9c79a',tondo:1,k:1.1},elmo:k%2?'#9aa0a6':null,cresta:false,alto:1.86,veste:['#486a8f','#5b7f5a','#8a6a4a'][k%3],barba:1,maniche:true,lunga:false},o||{})); };
  br(0.2,-80,'colpisce',0,{lancia:null,spada:[.5,.9,0]}); br(1.7,-95,'lancia',1,{}); br(3.2,-100,'colpisce',2,{lancia:[.05,1,0]}); br(4.9,-85,'lancia',3,{}); br(6.3,-95,'parla',4,{lancia:null,ritocca:{Bd:[130,20,30]}});
  A.CAV(G,hf,-2.3,ZB-.8,.02,1,0,{veste:'#c9b27a',manto:'#a8322a',clamide:1,alto:1.95,lancia:[.05,1,0],asta:[1.7,1],cavallo:{col:'#efe6d6',sella:'#7a1f2a',k:1.12},elmo:'#c9b27a',cresta:'#c9a24a',scudo:{col:'#a8322a',bordo:'#e0b64e',tondo:1},fine:14});
  /* gli assalitori, sul pendio davanti al fossato: scudi alzati, aste, due scivolati: nessun sangue */
  var sa=function(x,z,gr,posa,k,o){ return U(G,hf(x,z),x,z,gr,posa,Object.assign({calzoni:'#7d6a4a',elmo:k%4===0?'#9aa0a6':null,fine:13,alto:1.9,barba:1,pelle:'#e0b48c',maniche:true,cresta:false,veste:['#a07a4a','#7d8a5a','#8a5a3a','#6f7a8a'][k%4],capelli:['#c9a24a','#a47a42','#6b4a2a'][k%3],scudo:{col:['#a8322a','#2f4f7a','#d9b452','#e9e0cf','#3f6a4a'][k%5],bordo:'#e6d2a0',tondo:1,k:1.15},lancia:[.1,1,0],asta:[1.6,.8]},o||{})); };
  sa(-.3,ZB+3.0,60,'colpisce',0,{}); sa(1.5,ZB+3.7,120,'corre',1,{}); sa(3.0,ZB+2.9,70,'corre2',2,{}); sa(4.6,ZB+3.9,110,'colpisce',3,{}); sa(6.0,ZB+3.0,75,'corre',4,{}); sa(-2.2,ZB+4.4,100,'corre2',5,{}); sa(2.2,ZB+5.2,55,'corre',6,{});
  PL.uomo(G,{x:.9,z:ZB+2.6,y:hf(.9,ZB+2.6)+.1,ry:1.2,posa:'colpito',giu:1.3,fine:11,veste:'#a07a4a',calzoni:'#7d6a4a',pelle:'#e0b48c',capelli:'#c9a24a',barba:1,alto:1.85,maniche:true});
  sassi(G,hf,R,16,-20,20,-12,10,.22,'#8b867c');
  return esci2(G,{cx:v?.6:1.5,cz:ZB+.6,w:v?8:11.6,el:22,y:v?3.8:4.0},{raggio:22,sole:[-.5,.42,.62]}); }
/* ---------- 7. Gildas scrive; dietro, nella nebbia, la sagoma ---------- */
function sagoma3(v){ var G=new S(), R=dado(31), i, hf0=function(){ return 0; };
  /* pavimento di assi, muro di pietra con un finestrone ad arco sul fondo */
  G.tipo=6; for(var x=-10;x<10;x+=1.0) G.scatola(x+.5,-.1,0,1.02,.1,14,0,A.mix('#7a5a3a','#8a6a46',rum(x,1,1))); G.tipo=0;
  G.tipo=1; G.pannello([-8,-3.2],[10,-3.2],0,6.6,[{u:9.6,w:3.0,b:1.3,h:3.9,arco:1}],.9,[0,-1],'#8a8070'); G.tipo=0;
  /* fuori dalla finestra: terra grigia, una collina, la sagoma, la nebbia come un piano bianco e freddo */
  G.tipo=3; G.scatola(0,-.7,-7.5,40,.8,8,0,'#8d9a8d'); G.scatola(0,-.7,-12,40,1.4,6,0,'#9aa59a'); G.tipo=0;
  G.tipo=0; G.quad([-16,-1,-10.5],[16,-1,-10.5],[16,9,-10.5],[-16,9,-10.5],'#dde5e9'); G.quad([-16,9,-10.5],[16,9,-10.5],[16,-1,-10.5],[-16,-1,-10.5],'#dde5e9');
  PL.uomo(G,{x:1.6,z:-6.6,y:0,ry:-PI/2+.15,posa:'fermo',veste:'#bfc6cc',calzoni:'#bfc6cc',pelle:'#c6ccd1',capelli:'#b4bbc2',fine:12,alto:1.95,lunga:true,manto:'#aab3bb',scarpe:'#aab3bb'});
  for(i=0;i<6;i++){ var q=new PL.Penna(G,M0(),6); q.ell(V(-7+R()*14,.05,-5.5-R()*3),[.45,.3,.4],'#a2a9a2'); }
  /* lo scrittoio: tavolo di legno, il codice aperto con righe di scrittura, il calamaio, la candela accesa */
  tavolo(G,3.0,-.2,2.9,1.2,.84,'#8a6a42');
  G.tipo=0; var by=.9, bz=-.2, Pn=new PL.Penna(G,M0(),8);
  G.quad([1.65,by,bz-.5],[2.7,by+.02,bz-.5],[2.7,by+.02,bz+.5],[1.65,by,bz+.5],'#f4ebd2'); G.quad([2.72,by+.02,bz-.5],[3.77,by,bz-.5],[3.77,by,bz+.5],[2.72,by+.02,bz+.5],'#efe4c8'); G.scatola(2.7,by-.02,bz,.1,.06,1.04,0,'#7a1f2a');
  for(i=0;i<9;i++){ var zz=bz-.4+i*.1; G.quad([1.75,by+.003,zz],[2.6,by+.01,zz],[2.6,by+.01,zz+.025],[1.75,by+.003,zz+.025],'#4a3a2a'); if(i<7) G.quad([2.82,by+.01,zz],[3.66,by+.003,zz],[3.66,by+.003,zz+.025],[2.82,by+.01,zz+.025],'#4a3a2a'); }
  Pn.arto(V(3.3,by+.02,bz+.2),V(3.35,by+.5,bz+.5),.008,.005,'#efe6d2',1); Pn.ell(V(3.28,by+.04,bz+.42),[.05,.07,.05],'#2a2a2a');
  Pn.arto(V(4.2,by,bz-.2),V(4.2,by+.34,bz-.2),.05,.05,'#e8dcc0',1); fiamme(G,4.2,by+.36,bz-.2,.24,R,.5);
  Pn.arto(V(4.2,by,bz-.2),V(4.2,by+.02,bz-.2),.1,.1,'#a8884a',1);
  /* Gildas: sgabello, abito scuro, il capo chino, la mano che scrive */
  G.tipo=6; G.scatola(1.05,0,-.2,.55,.52,.55,0,'#6f5030'); G.tipo=0;
  U(G,.0,1.0,-.2,0,'siede',1,{veste:'#4f4438',lunga:true,manto:'#3b342b',clamide:1,pelle:'#d1a074',capelli:'#a8a398',calvo:1,barba:1,alto:1.8,fine:20,ritocca:{L:18,C:34,Bd:[58,6,58],Bs:[50,8,62],H:.66}});
  return esci2(G,{cx:v?1.9:2.4,cz:-1.2,w:v?6.0:7.2,el:19,y:1.7},{raggio:16,sole:[.3,.35,.8],csole:[.8,.85,1],ccielo:[.5,.6,.86],isole:.55,icielo:.7,amb:.2,espo:1.14,fuochi:[{x:3.9,y:1.5,z:-.1,f:7,d:10,col:'#ffb25c'}]}); }
dueF('citta',citta3); dueF('badon',badon3); dueF('sagoma',sagoma3);
A.dueF=dueF; A.toga=toga; A.colonna=colonna;
})();
