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
/* ---------- 5. la sala di legno di Birdoswald, sul Vallo (rifatta il 23 dicembre 2026 sul rapporto di scavo) ----------
   Wilmott, Birdoswald, English Heritage Archaeological Report 14, 1997, pp. 214 e 223-224, figg. 150 e 154 (lette e guardate): edificio 200, 23 x 8,60 m; cinque coppie di basi di pietra, quattro campate di 3, 9, 6 e 3 m,
   porte opposte nella campata larga; un lato lungo sopra il muro del granaio romano (edificio 198), testata ovest allineata alla porta del forte; tetto «probably thatched», pareti forse di zolle; travi curve a coppie
   (cruck) solo proposte dagli scavatori. Altezze, cantiere in corso, granaio a rudere, persone e porta del forte: schema. */
function citta3(v){ var G=new S(), R=dado(12), i, j, k, hf=function(x,z){ return .05*Math.sin(x*.7)*Math.sin(z*.6); }, TH=.62, ct=Math.cos(TH), st=Math.sin(TH), OX=v?-3.0:-4.6, OZ=v?1.2:.9;
  function L(u,w,y){ return [OX+u*ct+w*st,y,OZ-u*st+w*ct]; }      // u lungo la sala (0 la testata verso di noi), w di traverso (+ verso chi guarda)
  function LV(u,w,y){ var p=L(u,w,y); return V(p[0],p[1],p[2]); }
  function box(u0,u1,w0,w1,y0,y1,col){ var A0=L(u0,w0,y0),B0=L(u1,w0,y0),C0=L(u1,w1,y0),D0=L(u0,w1,y0),A1=L(u0,w0,y1),B1=L(u1,w0,y1),C1=L(u1,w1,y1),D1=L(u0,w1,y1); G.quad(A1,D1,C1,B1,col); G.quad(D0,C0,C1,D1,col); G.quad(B0,A0,A1,B1,col); G.quad(C0,B0,B1,C1,col); G.quad(A0,D0,D1,A1,col); }
  suolo(G,hf,-26,26,-24,20,1.0,function(x,z,y,m){ return mix(mix('#8f9660','#7a8b50',m),'#a99b74',Math.max(0,.55-Math.hypot(x+3,z-4)*.07)); });
  ciuffi(G,hf,R,620,-20,20,-18,16,'#8c9650','#6f8248');
  /* il granaio romano a rudere, sul lato verso chi guarda: muri bassi coi contrafforti, pavimento sfondato */
  function muro(u0,u1,w,hA,hB){ G.tipo=2; var n=Math.max(1,Math.round((u1-u0)/1.15)), q; for(q=0;q<n;q++){ var h=hA+(hB-hA)*q/n+(R()-.5)*.36; box(u0+(u1-u0)*q/n,u0+(u1-u0)*(q+1)/n,w-.42,w+.42,-.1,Math.max(.25,h),mix('#b0a88f','#978f78',R())); } G.tipo=0; }
  function muroW(w0,w1,u,hA,hB){ G.tipo=2; var n=Math.round((w1-w0)/1.1), q; for(q=0;q<n;q++) box(u-.42,u+.42,w0+(w1-w0)*q/n,w0+(w1-w0)*(q+1)/n,-.1,Math.max(.25,hA+(hB-hA)*q/n+(R()-.5)*.3),mix('#b0a88f','#978f78',R())); G.tipo=0; }
  muro(2.6,24,9.4,.7,1.5); muroW(4.9,9.4,2.6,.95,.6); G.tipo=2; for(i=0;i<5;i++) box(5.2+i*3.9,6.2+i*3.9,9.8,10.6,-.1,.7+R()*.5,'#a39b84'); G.tipo=0;
  G.tipo=1; for(i=0;i<60;i++){ var su=3.3+R()*18, sw=5.2+R()*3.7; box(su,su+.55+R()*.4,sw,sw+.5+R()*.3,.0,.07+R()*.08,mix('#a29b89','#878070',R())); } G.tipo=0;
  /* le basi di pietra e le cinque coppie di travi curve */
  var UU=[1,4,13,19,22], PU=new PL.Penna(G,M0(),10), RG=6.6, pr=[[3.75,.12],[3.72,1.3],[3.45,2.5],[2.75,3.7],[1.65,5.05],[.06,RG]];
  UU.forEach(function(u,n){ [1,-1].forEach(function(s1){ G.tipo=1; box(u-.5,u+.5,s1*3.75-.5,s1*3.75+.5,0,.14,'#9b9484'); G.tipo=0; if(n>2) return; for(k=0;k<pr.length-1;k++) PU.arto(LV(u,s1*pr[k][0],pr[k][1]),LV(u,s1*pr[k+1][0],pr[k+1][1]),.19-.012*k,.178-.012*k,k%2?'#8f6a3f':'#94704a',1); });
    if(n<3){ PU.arto(LV(u,-3.2,2.85),LV(u,3.2,2.85),.12,.12,'#7d5a35',1); PU.arto(LV(u,-1.75,4.75),LV(u,1.75,4.75),.1,.1,'#7d5a35',1); } });
  /* colmo e arcarecci, scoperti fin dove arriva la paglia */
  [[0,RG+.12,.12],[1.62,5.2,.08],[-1.62,5.2,.08],[2.85,3.75,.08],[-2.85,3.75,.08]].forEach(function(q){ PU.arto(LV(-.2,q[0],q[1]),LV(23,q[0],q[1]),q[2],q[2],'#8a673e',1); });
  /* correntini sul tratto ancora senza paglia */
  function falda(s1,f){ var w=4.75*f, y=RG+.2-(RG+.2-2.0)*f+Math.sin(f*Math.PI)*.42; return [s1*w,y]; }
  for(i=0;i<9;i++) [1,-1].forEach(function(s1){ var u=.15+i*.62, a=falda(s1,.02), b=falda(s1,.5), c=falda(s1,1); PU.arto(LV(u,a[0],a[1]),LV(u,b[0],b[1]-.02),.045,.045,'#a5814f',1); PU.arto(LV(u,b[0],b[1]-.02),LV(u,c[0],c[1]),.045,.045,'#a5814f',1); });
  /* la paglia a mazzi, dalla gronda al colmo: file sfalsate, orlo rotto verso la testata */
  var NR=26; [1,-1].forEach(function(s1){ for(j=0;j<NR;j++){ var f1=1.03-j/NR, f0=Math.max(0,f1-2.1/NR), u=5.1+j*.18+R()*.35; while(u<23.7){ var du=.07+R()*.075, a=falda(s1,f0), b=falda(s1,Math.min(1.05,f1+R()*.022)), up=.075+R()*.045, c=mix(mix('#c9ab66','#a5834a',R()),'#8a7446',j===0?.3:R()*R()*.5+.12*Math.abs(Math.sin(u*1.3+j)));
      var P0=L(u,a[0],a[1]+.05), P1=L(u+du,a[0],a[1]+.05), P2=L(u+du,b[0],b[1]+up), P3=L(u,b[0],b[1]+up); if(s1>0){ G.quad(P0,P3,P2,P1,c); G.quad(P3,L(u,b[0],b[1]-.05),L(u+du,b[0],b[1]-.05),P2,mix(c,'#6d5630',.5)); } else { G.quad(P1,P2,P3,P0,c); }
      G.quad(L(u,a[0],a[1]-.02),P0,P3,L(u,b[0],b[1]-.03),mix(c,'#6d5630',.4)); u+=du; } } });
  /* il colmo cucito: mazzi a cavallo e bacchette incrociate */
  for(i=0;i<130;i++){ var uc=9.9+i*.108; [1,-1].forEach(function(s1){ var a0=L(uc,0,RG+.62), a1=L(uc+.108,0,RG+.62), b1=L(uc+.108,s1*.95,RG-.28+.4), b0=L(uc,s1*.95,RG-.28+.4+(i%2)*.05), cc=mix('#b9964f','#9c7c40',R()); if(s1>0) G.quad(a0,b0,b1,a1,cc); else G.quad(a1,b1,b0,a0,cc); }); if(i%7===0) PU.arto(LV(uc,.9,RG+.2),LV(uc+.8,.1,RG+.66),.025,.025,'#6a4d2c',1); }
  /* le pareti di zolle, a corsi, con la porta nella campata larga; verso la testata ancora basse */
  function zolle(w,u0,u1,alt){ var y=0,r=0; while(y<alt-.02){ var u=u0+(r%2?-.3:0); while(u<u1){ var l=.62+R()*.12, ua=Math.max(u0,u), ub=Math.min(u1,u+l); if(ub-ua>.06){ var hh=alt; if(ua<3.4) hh=Math.min(alt,.35+Math.max(0,ua)*.38); if(y<hh) box(ua+.012,ub-.012,w-.5,w+.5,y+.01,y+.205,mix(mix('#7f7446','#6c7a42',R()),'#5d5136',R()*.55)); } u+=l; } y+=.21; r++; } }
  zolle(4.15,.2,7.7,1.95); zolle(4.15,9.5,23,1.95); zolle(-4.15,.2,23,1.95);
  G.tipo=6; box(7.55,7.8,3.6,4.72,0,1.95,'#6f5030'); box(9.4,9.65,3.6,4.72,0,1.95,'#6f5030'); box(7.5,9.7,3.6,4.74,1.78,1.95,'#6f5030'); G.tipo=0; box(7.8,9.4,3.55,3.65,0,1.9,'#231b14');
  /* la scala appoggiata alla falda, l'uomo che lega la paglia, i mazzi a terra */
  function scala(u,w0,w1,y1){ [-.22,.22].forEach(function(d){ PU.arto(LV(u+d,w0,0),LV(u+d,w1,y1),.045,.045,'#7a5a34',1); }); for(k=1;k<9;k++){ var t=k/9; PU.arto(LV(u-.22,w0+(w1-w0)*t,y1*t),LV(u+.22,w0+(w1-w0)*t,y1*t),.03,.03,'#7a5a34',1); } }
  scala(4.75,6.1,3.2,4.0);
  var gr=function(d){ return -90+d; }, posto=function(u,w){ return L(u,w,0); }, q;
  q=L(4.75,4.35,1.95); civ(G,q[1],q[0],q[2]+.12,120,'colpisce',1,{alto:1.78,lunga:false,ritocca:{Bd:[120,20,30],Bs:[110,16,30]},veste:'#a0623f'});
  function mazzo(u,w,y,g,l){ for(k=0;k<9;k++){ var a=k*.7, dy=Math.abs(Math.sin(a))*.16+.05, dw=Math.cos(a)*.17; PU.arto(LV(u-Math.cos(g)*l/2,w+dw-Math.sin(g)*l/2,y+dy),LV(u+Math.cos(g)*l/2,w+dw*1.3+Math.sin(g)*l/2,y+dy*1.1),.05,.065,mix('#cfae63','#ab8a48',R()),1); } PU.arto(LV(u-.05,w-.2,y+.14),LV(u+.05,w+.2,y+.14),.19,.19,'#8a6a3a',1); }
  [[-.9,6.0,0,.3],[-.7,6.5,0,.2],[-1.0,7.0,0,.35],[-.8,6.25,.3,.25],[-.85,6.75,.3,.3],[-3.0,-1.6,0,1.2]].forEach(function(b){ mazzo(b[0],b[1],b[2],b[3],1.5); });
  /* tronchi e zolle pronte */
  G.tipo=6; [[-3.4,1.9],[-3.4,2.35],[-3.3,2.1]].forEach(function(b,n){ PU.arto(LV(b[0]-.2,b[1]-2.2,.17+(n===2?.3:0)),LV(b[0]+.6,b[1]+1.6,.17+(n===2?.3:0)),.17,.15,'#8f6a42',1); }); G.tipo=0;
  for(i=0;i<12;i++) box(1.0+(i%4)*.66,1.6+(i%4)*.66,6.9+Math.floor(i/4)*.02,7.5,Math.floor(i/4)*.21,Math.floor(i/4)*.21+.2,mix('#7f7446','#6c7a42',R()));
  /* le persone: chi porta i mazzi e le zolle, il capo che indica, una donna con la cesta, i bambini, un cane */
  var dove=v?[[-1.6,5.2],[1.6,8.6],[-2.6,3.6],[-3.2,6.6],[-2.2,8.2],[.1,9.4]]:[[-1.9,5.2],[1.9,8.7],[-3.9,4.4],[-4.6,7.2],[-3.1,8.4],[-.4,9.9]];
  q=posto(dove[0][0],dove[0][1]); civ(G,hf(q[0],q[2]),q[0],q[2],60,'porta',3,{alto:1.8,lunga:false,ritocca:{Bd:[72,14,62],Bs:[72,14,62]},veste:'#8a6a4a'}); var fw=PL.v3(q[0],1.16,q[2]); for(k=0;k<8;k++){ var a9=k*.78; PU.arto(V(fw.x-.75,fw.y+.1*Math.sin(a9),fw.z-.42+.1*Math.cos(a9)),V(fw.x+.8,fw.y+.1*Math.sin(a9),fw.z-.42+.12*Math.cos(a9)),.05,.06,mix('#cfae63','#ab8a48',R()),1); }
  q=posto(dove[1][0],dove[1][1]); civ(G,hf(q[0],q[2]),q[0],q[2],110,'porta',0,{alto:1.76,lunga:false,ritocca:{Bd:[68,12,60],Bs:[68,12,60]},veste:'#5b7f5a',barba:1});
  q=posto(dove[2][0],dove[2][1]); U(G,hf(q[0],q[2]),q[0],q[2],35,'parla',1,{veste:'#8f5b3a',manto:'#2f5a96',clamide:1,collare:'#c9a24a',barba:1,capelli:'#4a3323',pelle:'#d8a77e',alto:1.88,fine:20,ritocca:{Bd:[104,24,20]}});
  q=posto(dove[3][0],dove[3][1]); donna(G,hf(q[0],q[2]),q[0],q[2],20,'porta',2,{alto:1.7,manto:'#9a7a52',ritocca:{Bd:[70,14,58],Bs:[70,14,58]}});
  q=posto(dove[4][0],dove[4][1]); bimbo(G,hf(q[0],q[2]),q[0],q[2],40,'passo2',0,{alto:1.2}); q=posto(dove[5][0],dove[5][1]); bimbo(G,hf(q[0],q[2]),q[0],q[2],150,'fermo',1,{alto:1.05});
  q=L(1.1,-1.4,0); civ(G,0,q[0],q[2],-70,'lancia',2,{alto:1.8,lunga:false,veste:'#486a8f',lancia:null,ritocca:{Bd:[130,16,20]}});
  /* la porta del forte, dietro la testata: due torri e l'arco, muro romano */
  var gx=v?-6.6:-9.6, gz=v?-9.5:-7.6; G.tipo=2; G.scatola(gx-3.4,0,gz,3.6,7.4,3.6,TH,'#aaa28b'); G.scatola(gx+3.0,0,gz-4.4,3.6,6.3,3.6,TH,'#a39b84'); G.scatola(gx-3.4,7.4,gz,4.0,.3,4.0,TH,'#b9b19a'); G.pannello([gx-1.9,gz+.0],[gx+1.6,gz-2.5],0,4.6,[{u:2.1,w:2.4,b:0,h:3.6,arco:1}],1.2,[st,ct],'#aea68e',[4.6,4.5,4.2,4.4,4.0,3.7]); G.tipo=0;
  sassi(G,hf,R,16,-13,12,2,12,.2,'#9a9382');
  return esci2(G,{cx:v?.6:1.1,cz:v?1.5:1.9,w:v?8.8:15.5,el:v?21:20,y:v?2.5:2.5},{raggio:26,sole:[-.62,.5,.6]}); }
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
