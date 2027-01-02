/* «Le mura di Roma», seconda parte: alzato in spaccato, porta Pinciana, breccia, i lavori dei papi. */
(function(){
var K=PL.muraKit, T=THREE, PI=Math.PI, sin=Math.sin, cos=Math.cos, max=Math.max, min=Math.min, abs=Math.abs;
var MATT=K.MATT, NUC=K.NUC, GHI=K.GHI, TRA=K.TRA, MAR=K.MAR, BUIO=K.BUIO, LEGNO=K.LEGNO, scegli=K.scegli, nuovo=K.nuovo, Fr=K.Fr, prisma=K.prisma, cassa=K.cassa, ghiera=K.ghiera, finestra=K.finestra, feritoia=K.feritoia, merlatura=K.merlatura, muro=K.muro, torreQ=K.torreQ, torreT=K.torreT, fronte=K.fronte, suolo=K.suolo, strada=K.strada, sasso=K.sasso, cespuglio=K.cespuglio, pino=K.pino, cipresso=K.cipresso, casa=K.casa, verde=K.verde, coppia=K.coppia;
var O=Fr(0,0,0,0);
function trave(G,a,b,s,col){ var d=new T.Vector3(b[0]-a[0],b[1]-a[1],b[2]-a[2]), L=d.length(); d.normalize(); var g=new T.BoxGeometry(s,L,s), m=new T.Matrix4().makeRotationFromQuaternion(new T.Quaternion().setFromUnitVectors(new T.Vector3(0,1,0),d)); m.setPosition((a[0]+b[0])/2,(a[1]+b[1])/2,(a[2]+b[2])/2); G.geo(g,m,col); }
/* ================= alzato in spaccato: faccia esterna a z=0, città verso -z; il taglio è al capo x=-22 ================= */
var X0=-22, X1=34;
function contornoAlzato(G){
  suolo(G,{X:150,z0:-150,z1:150,col:function(x,z){ if(z<-6.5&&z>-12) return '#bda67f'; if(z<-3.6&&z>-6.5) return '#c3ae87'; return null; }});
  var R=PL.dado(52), i;
  for(i=0;i<46;i++){ var x=(R()-.5)*170, z=14+R()*95; if(i%3) pino(G,x,0,z,7+R()*4); else cipresso(G,x,0,z,7+R()*5); }
  for(i=0;i<8;i++){ var x3=(R()-.5)*130; casa(G,x3,0,45+R()*60,7+R()*5,5+R()*3,3.6+R()*2,(R()-.5)*.6); }
  for(i=0;i<12;i++){ var k=R()<.5?-1:1; casa(G,k*(36+R()*55),0,-(10+R()*45),7+R()*6,5+R()*3,3.5+R()*3,(R()-.5)*.3); }
  K.campi(G,-46,46,-64,-14,55); K.campi(G,-46,46,8,70,56);
  verde(G,800,-70,70,-45,25,function(x,z){ return z>-13&&z<4.5; });
}
/* un nucleo di calcestruzzo fra due paramenti: al capo tagliato si vedono i pezzi di pietra e di mattone nella malta */
function corpoBasso(G,h){ var t=G.tipo, i, x;
  G.tipo=2; for(x=X0;x<X1;x+=8){ var w=min(8,X1-x); cassa(G,O,x,x+w,-.4,h,-.45,0,scegli(G,MATT)); cassa(G,O,x,x+w,-.4,h,-3.66,-3.21,scegli(G,MATT)); }
  G.tipo=7; cassa(G,O,X0,X1,-.4,h,-3.21,-.45,NUC);
  G.tipo=0; for(i=0;i<130;i++){ var z=-.6-G.R()*2.45, y=.1+G.R()*(h-.3); sasso(G,X0-.02,y,z,.06,.09+G.R()*.1,.1+G.R()*.13,G.tono(scegli(G,['#cbbba2','#8b7763','#bca88e','#9c6d54','#d6c8b0']),.1)); }
  G.tipo=t; }
function scalinature(G,h){ var t=G.tipo; G.tipo=0; cassa(G,O,X0,X1,h-.02,h+.12,-3.9,-3.64,GHI); G.tipo=t; }
function alzato0(){ var G=nuovo(51,.3); contornoAlzato(G); corpoBasso(G,6.1);
  G.tipo=0; cassa(G,O,X0,X1,6.1,6.18,-3.6,-.55,'#b9a488');      // il cammino di ronda
  G.tipo=2; cassa(G,O,X0,X1,6.1,7.0,-.55,0,MATT[0]); merlatura(G,O,X0,X1,7.0,{h:1.1});
  G.tipo=2; cassa(G,O,X0,X1,6.1,6.45,-3.66,-3.3,MATT[2]); scalinature(G,5.9);
  torreQ(G,-12,0,10.6,{fin:[7.6]}); torreQ(G,18,0,10.6,{fin:[7.6]}); segniDentro(G,6.1);
  return G; }
function alzato1(){ var G=nuovo(51,.3); contornoAlzato(G); corpoBasso(G,6.1); scalinature(G,5.9);
  var y0=6.1, yi=10.2, rv=.78, zc=-2.28, H=15.5, x, i, B=30/7, Fz=Fr(0,0,0,PI/2);      // Fz: u=-z, v=alto, d=x
  G.tipo=0; cassa(G,O,X0+.02,X1,y0,y0+.06,-3.06,-1.5,'#b9a488');      // il piano della galleria, già cammino di ronda
  /* il muro di fuori, con le feritoie */
  G.tipo=2; cassa(G,O,X0+.45,X1,y0,H,-.45,0,MATT[1]); cassa(G,O,X0+.45,X1,y0,H,-1.5,-1.2,MATT[0]);
  G.tipo=7; cassa(G,O,X0+.45,X1,y0,H,-1.2,-.45,NUC);
  G.tipo=2; cassa(G,O,X0,X0+.45,y0,H,-.45,0,MATT[1]); cassa(G,O,X0,X0+.45,y0,H,-1.5,-1.2,MATT[0]); G.tipo=7; cassa(G,O,X0,X0+.45,y0,8.9,-1.2,-.45,NUC); cassa(G,O,X0,X0+.45,10.9,H,-1.2,-.45,NUC);
  G.tipo=0; cassa(G,O,X0+.4,X0+.45,8.9,10.9,-1.2,-.45,BUIO);      // al taglio si vede il vano di una feritoia
  /* il muro di città, ad archi */
  var vani=[]; for(x=X0+B/2+.35;x+1.5<X1;x+=B) vani.push({x:x,w:2.9,b:.06,h:5.6});
  fronte(G,X0,X1,-3.06,y0,H,vani,.6,MATT[3],2);
  vani.forEach(function(v){ var F=Fr(v.x,0,-3.66,PI); ghiera(G,F,0,y0+.06+5.6-1.45,1.45,.5,0,GHI,11); G.tipo=0; [-1,1].forEach(function(k){ cassa(G,F,k*1.7-.3,k*1.7+.3,y0+4.0,y0+4.25,-.2,.16,TRA); });
    var Fi=Fr(v.x,0,-1.5,PI); finestra(G,Fi,0,y0+1.3,1.5,2.9,{g:.22}); G.tipo=0; cassa(G,Fi,-.1,.1,y0+1.9,y0+3.6,-.05,.09,'#e8d8b0'); feritoia(G,O,v.x,y0+2.6,2); });
  /* la volta e il pieno sopra */
  var n=12, R2=rv+.3; function pieno(pts,d0,d1,col){ prisma(G,Fz,pts,d0,d1,col); G.quad(Fz(pts[1][0],pts[1][1],d0),Fz(pts[0][0],pts[0][1],d0),Fz(pts[3][0],pts[3][1],d0),Fz(pts[2][0],pts[2][1],d0),col); }      // prisma fa solo un capo: al taglio serve anche l'altro
  for(i=0;i<n;i++){ var a=PI*i/n, b=PI*(i+1)/n, ua=-zc-rv*cos(a), ub=-zc-rv*cos(b), va=-zc-R2*cos(a), vb=-zc-R2*cos(b);
    G.tipo=7; pieno([[ua,yi+rv*sin(a)],[ub,yi+rv*sin(b)],[ub,H],[ua,H]],X0+.08,X1,NUC);
    G.tipo=2; pieno([[va,yi+R2*sin(a)],[vb,yi+R2*sin(b)],[ub,yi+rv*sin(b)],[ua,yi+rv*sin(a)]],X0,X0+.08,i%2?'#c39d80':'#a9765a');
    G.tipo=7; pieno([[va,yi+R2*sin(a)],[vb,yi+R2*sin(b)],[vb,H],[va,H]],X0,X0+.08,NUC); }
  G.tipo=0; for(i=0;i<60;i++){ var z=-.55-G.R()*.55, y=yi+1.4+G.R()*(H-yi-1.6); sasso(G,X0-.01,G.R()<.6?y:6.4+G.R()*2.2,z,.05,.09+G.R()*.08,.09+G.R()*.1,G.tono(scegli(G,['#cbbba2','#8b7763','#9c6d54','#d6c8b0']),.1)); }
  /* il nuovo cammino in cima */
  G.tipo=0; cassa(G,O,X0,X1,H,H+.14,-3.82,.16,GHI); cassa(G,O,X0,X1,H+.14,H+.2,-3.6,-.55,'#b9a488');
  G.tipo=2; cassa(G,O,X0,X1,H+.14,H+1,-.55,0,MATT[0]); merlatura(G,O,X0,X1,H+1,{h:1.1}); G.tipo=2; cassa(G,O,X0,X1,H+.14,H+.6,-3.66,-3.3,MATT[2]);
  torreQ(G,-12,0,15.8,{fin:[11]}); torreQ(G,18,0,15.8,{fin:[11]}); torreQ(G,-12,-1.6,20.4,{w:6.4,p:3.3,fin:[17]}); torreQ(G,18,-1.6,20.4,{w:6.4,p:3.3,fin:[17]}); segniDentro(G,6.1,15.5);
  return G; }
/* 30 dicembre 2026: la faccia verso la citta' ha gli stessi segni di quella di fuori (buche dei ponteggi, riprese, piede); nella parte alta solo sopra gli archi */
function segniDentro(G,h,alto){ if(!PL.det) return; var F=PL.det.faccia(G,0,-3.66,PI,0,0); PL.det.segni(G,F,-X1,-X0,.5,h-.4,{seme:271}); if(alto) PL.det.segni(G,F,-X1,-X0,12.5,alto-.3,{seme:403}); PL.det.piede(G,X0,X1,-3.76,{n:1.1,verso:-1}); }
var VA={cx:-3,cz:0,w:63,y:10.6,el:27}, VAv={cx:4,cz:0,w:44,y:10.6,el:27};
coppia('alzato0',alzato0,VA,VAv,PI-.62,[0,-1.8]);
coppia('alzato1',alzato1,VA,VAv,PI-.62,[0,-1.8]);
/* ================= porta Pinciana nel 537 ================= */
function fossa(x,z){ return (z>9&&z<14.5&&abs(x)>3)?-1.9:0; }
function campagna(G,seme,o){ o=o||{}; var h=o.h||function(){ return 0; };
  suolo(G,{X:150,z0:-160,z1:90,st:o.st||2.5,h:h,col:o.col});
  var R=PL.dado(seme), i; for(i=0;i<40;i++){ var k=R()<.5?-1:1; casa(G,k*(8+R()*70),0,-(18+R()*80),6+R()*7,5+R()*4,3.4+R()*3,(R()-.5)*.5); }
  for(i=0;i<42;i++){ var x=(R()-.5)*180, z=-(10+R()*110); if(i%3) pino(G,x,0,z,7+R()*4); else cipresso(G,x,0,z,7+R()*4); }
  K.campi(G,-44,44,-74,-10,seme+3); K.campi(G,-44,44,16,46,seme+4,function(x,z){ return Math.abs(x)<4||z<17; });
  verde(G,o.n||700,-60,60,4,45,o.libero,h);
}
function mattonelle(G,zf){ var i; G.tipo=2; for(i=0;i<22;i++){ var x=(G.R()-.5)*70; if(abs(x)<13) continue; cassa(G,O,x,x+1+G.R()*2.5,1+G.R()*11,0+12.3+G.R(),zf-.2,zf-.2,MATT[0]); } }
function pinciana(){ var G=nuovo(61,.3);
  campagna(G,62,{h:fossa,libero:function(x,z){ return abs(x)<3.2||z<15.5&&z>8; },col:function(x,z){ if(z>7.4&&z<15.1&&abs(x)>2.6) return z<10?'#77664a':z<12.6?'#57492f':'#9c895f'; if(abs(x)<2.6&&z>0) return '#bea57e'; if(z>0&&z<9) return '#b9a477'; return null; }});
  var v=[{x:0,w:4,h:8}];
  fronte(G,-4.6,4.6,1.0,-.4,9,v,4.6,TRA,1); fronte(G,-4.6,4.6,.97,9,17,[],4.55,MATT[2],2);
  ghiera(G,Fr(0,0,1,0),0,6,2,.8,.02,'#efe4ca',13); G.tipo=1; [-1,1].forEach(function(k){ cassa(G,Fr(0,0,1,0),k*2.45-.45,k*2.45+.45,5.6,6,-.2,.22,'#d5c6a5'); }); cassa(G,Fr(0,0,1,0),-4.6,4.6,8.95,9.3,-.2,.2,'#d5c6a5');
  [-3,-1,1,3].forEach(function(u){ finestra(G,Fr(0,0,1,0),u,12,1,1.9); });
  G.tipo=0; cassa(G,O,-4.6,4.6,17,17.3,-3.55,1.15,GHI); merlatura(G,Fr(0,0,.95,0),-4.4,4.4,17.3,{passo:2.2,h:1.4,w:1.35,ala:true,sp:.5,alacol:'#c9a37e'});
  [-1,1].forEach(function(k){ torreT(G,k*7,.9,3.6,-.4,20,{fin:[13,16.6],corsi:[9],merli:false}); torreMerli(G,k*7,.9,3.6,20.3); });
  [-1,1].forEach(function(k){ muro(G,k<0?-80:9.6,k<0?-9.6:80,0,15.5,{fer:9.6,corso:[6.1],ala:true,passo:2.4,mh:1.4}); torreQ(G,k*31,0,15.8,{fin:[11]}); torreQ(G,k*31,-1.6,20.4,{w:6.4,p:3.3,fin:[17]}); });
  return G; }
/* merli con l'ala anche sulle torri tonde */
function torreMerli(G,x,cz,r,y){ var m=7, i; for(i=0;i<m;i++){ var q=-PI/2+PI*(i+.5)/m; K.merlo(G,Fr(x+r*sin(q),0,cz+r*cos(q),q),0,y,1.05,{h:1.25,sp:.45,ala:true,alacol:'#c9a37e'}); } }
coppia('pinciana',pinciana,{cx:0,cz:0,w:42,y:9.6,el:32},{cx:0,cz:0,w:28,y:9,el:32},-.34,[0,0]);
/* ================= la breccia (546) e la toppa (547) ================= */
var H=15.5, FIUME=false;      // FIUME: il muro di riva non fu mai alzato e non aveva torri (Richmond p. 253; Procopio, Todd p. 44): lo usa «Il cielo, il fiume, la malattia», 791
function orlo(x){ var a=abs(x+(x<0?.6:0)); return a; }      // il lato sinistro è un poco più largo
function quota(G,x){ var a=orlo(x); if(a>=8.5) return H; if(a<=3.6) return 1.2+1.3*abs(sin(x*1.7)); return min(H,2.2+(a-3.6)/4.9*(H-2.5)+(G.R()-.5)*4.2); }
function profilo(x,n){ var a=orlo(x); if(a>=8.5) return H; if(a<=3.6) return 1.2+1.3*abs(sin(x*1.7))+n*.35; return min(H,max(.8,2.2+(a-3.6)/4.9*(H-2.5)+n*min(1,(8.6-a)/1.2))); }
function muroRotto(G){ var x, w=PL.det?.25:.7, nd=PL.det?2:4, zn=function(x){ return .62*sin(x*1.9+.7)+.38*sin(x*4.3+2.1)+(G.R()-.5)*.26; };      // da vicino il profilo della rottura va a denti piccoli, non a gradoni (31 dicembre 2026)
 
  var om=FIUME?{corso:[4.4]}:{fer:9.6,corso:[6.1],ala:true}; muro(G,-80,-9.1,0,H,om); muro(G,8.5,80,0,H,om);      // dal 536 ogni merlo ha l'ala (Procopio I 14)
  for(x=-9.1;x<8.45;x+=w){ var h=PL.det?profilo(x+w/2,zn(x+w/2)):quota(G,x+w/2), x1=min(8.5,x+w), c=MATT[0];
    G.tipo=2; cassa(G,O,x,x1,-.4,h,-.45,0,c); cassa(G,O,x,x1,-.4,max(.5,PL.det?h-.35+.5*sin(x*2.7)+(G.R()-.5)*.3:h-1.4+G.R()*1.8),-3.66,-3.21,MATT[3]);
    G.tipo=7; if(h>12.4){ cassa(G,O,x,x1,-.4,6.1,-3.21,-.45,NUC); cassa(G,O,x,x1,6.1,h-.25,-1.5,-.45,NUC); cassa(G,O,x,x1,12.4,h-.3,-3.21,-1.5,NUC); } else cassa(G,O,x,x1,-.4,max(.3,h-.1-G.R()*(PL.det?.22:.6)),-3.21,-.45,NUC);
    var i; for(i=0;i<nd;i++) sasso(G,x+G.R()*w,h-.15+G.R()*.2,-.6-G.R()*2.3*(h>12.4?.3:1),.25+G.R()*.2,.15+G.R()*.2,.3,G.tono(scegli(G,['#cbbba2','#a5917b','#9c6d54','#b1896a']),.1)); }
  if(FIUME) return; torreQ(G,-16,0,15.8,{fin:[11]}); torreQ(G,16,0,15.8,{fin:[11]}); torreQ(G,-16,-1.6,20.4,{w:6.4,p:3.3,fin:[17]}); torreQ(G,16,-1.6,20.4,{w:6.4,p:3.3,fin:[17]});
}
var CADUTI=['#b1896a','#a9765a','#ba906e','#bca88e','#cbbba2','#9c7053','#a5917b'];
function macerie(G,n,rx,rz,alt){ var i, j, zc=2.2;      // un monticello pieno e, posati sopra, i pezzi (nessuno sta per aria)
  function h(q){ return q>=1?0:alt*.8*Math.pow(1-q,1.3); }
  function P(q,a){ var w=1+q*(.10*sin(a*3+1)+.08*sin(a*5+.4)+.05*sin(a*11)); return [cos(a)*q*rx*w,h(q)-.03-(q>.9?.06:0),max(.02,zc+sin(a)*q*rz*w)]; }
  G.tipo=3; for(i=0;i<8;i++) for(j=0;j<28;j++){ var a=j*PI/14, b=(j+1)*PI/14; G.quad(P(i/8,a),P(i/8,b),P((i+1)/8,b),P((i+1)/8,a),G.tono('#8f7c64',.12)); }
  /* il minuto: calcinacci e schegge di mattone, fitti in cima e radi all'orlo, oltre il bordo del mucchio */ G.tipo=0; for(i=0;i<n*3;i++){ var am=G.R()*2*PI, qm=Math.pow(G.R(),.62)*1.12, sm=.05+G.R()*G.R()*.17, xm=cos(am)*qm*rx, zm=zc+sin(am)*qm*rz; if(zm>.3) sasso(G,xm,h(qm)+sm*.15,zm,sm,sm*.6,sm*.85,G.tono(scegli(G,CADUTI),.2)); }
  G.tipo=0; for(i=0;i<n;i++){ var an=G.R()*2*PI, q=Math.pow(G.R(),.7), x=cos(an)*q*rx, z=zc+sin(an)*q*rz, s=.18+G.R()*G.R()*.75; if(z<.3){ z=.3+G.R()*1.5; q=hyp2(x/rx,(z-zc)/rz); } sasso(G,x,h(q)+s*.2,z,s,s*.55,s*.8,G.tono(scegli(G,CADUTI),.14)); } }
function hyp2(a,b){ return Math.sqrt(a*a+b*b); }
function scenaBreccia(dopo){ var G=nuovo(71,.3);
  campagna(G,72,{h:function(){ return 0; },libero:function(x,z){ return abs(x)<12&&z<14; },col:function(x,z){ if(z>0&&z<14&&abs(x)<22) return '#b9a47a'; return null; }});
  muroRotto(G);
  if(!dopo){ if(FIUME) macerie(G,420,10,7,2.9); else macerie(G,800,11,9,5.2); var i; for(i=0;i<(FIUME?5:9);i++){ G.tipo=2; var x=(G.R()-.5)*14, z=3+G.R()*7; var y0=1+G.R()*.4-(z-3)*.14; if(PL.det){ var rx=FIUME?10:11, rz=FIUME?7:9, qb=hyp2(x/rx,(z-2.2)/rz)+.12; y0=(qb>=1?0:(FIUME?2.9:5.2)*.8*Math.pow(1-qb,1.3))-.18; } var lx=1.4+G.R()*1.6, ly=.5+G.R()*.6, lz=.9+G.R(), gy=G.R()*3, cm=scegli(G,MATT); if(PL.det){ G.tipo=2; sasso(G,x,y0+ly*.4,z,lx*.40,ly*.55,lz*.44,cm); } else G.scatola(x,y0,z,lx,ly,lz,gy,cm); } }
  else {
    var y=0, riga=0, PIETRE=['#d9cdb0','#a89470','#8a8378','#b9a68a','#9b7a62','#c9bc9e','#77706a','#b08a6a'];
    while(y<12.4){ var h=.55+G.R()*.55, x0=-9.1, k=x0; while(quota(G,k)>y+h&&k<0) k+=.1;
      var sx=-8.6; while(sx<8.5&&quota(G,sx)>y+.4) sx+=.2; var dx=8.5; while(dx>-8.6&&quota(G,dx)>y+.4) dx-=.2;
      var u=sx-.3; while(u<dx+.3){ var l=.5+G.R()*1.3, j=function(){ return (G.R()-.5)*.26; }, d=.12+G.R()*.07; if(!(y>11&&G.R()<.3)){ G.tipo=0; prisma(G,O,[[u+.05+j()*.5,y+.04+j()*.4],[u+l-.05+j()*.5,y+.04+j()*.4],[u+l+j()*.3,y+h*.55+j()],[u+l-.1+j(),y+h-.04+j()*.6],[u+.12+j(),y+h-.04+j()*.6]],-.9-G.R()*.5,d,G.tono(scegli(G,PIETRE),.12)); } u+=l+.02; }
      G.tipo=0; cassa(G,O,sx,dx,y,y+h-.1,-3.0,-.55,'#8d8172'); y+=h; riga++; }
    var i2; for(i2=0;i2<60;i2++) sasso(G,(G.R()-.5)*8.5,12.3+G.R()*.4,-.4-G.R()*2,.35+G.R()*.3,.25+G.R()*.2,.4,G.tono(scegli(G,PIETRE),.1));
    macerie(G,80,11,5,.4);
    var p; for(p=-13;p<=13;p+=.75){ var zp=9+(G.R()-.5)*.35, hp=2.1+G.R()*.45, px=p+(G.R()-.5)*.15, col=G.tono(scegli(G,LEGNO),.12); G.tipo=6; G.cilindro(px,-.2,zp,.17,hp,col,7); G.cilindro(px,hp-.2,zp,.17,.45,G.tono('#c0966a',.1),7,0); }
    G.tipo=6; trave(G,[-13,1.4,8.75],[13,1.4,8.75],.13,LEGNO[2]); }
  return G; }
var VB={cx:0,cz:0,w:46,y:8,el:27}, VBv={cx:0,cz:0,w:30,y:8,el:27};
coppia('breccia0',function(){ return scenaBreccia(false); },VB,VBv,.22,[0,0]);
PL.opere.mura.sulFiume=function(fa){ var h0=H; H=7.6; FIUME=true; try{ return fa(); } finally{ H=h0; FIUME=false; } };
coppia('breccia1',function(){ return scenaBreccia(true); },VB,VBv,.22,[0,0]);
/* ================= i papi restaurano le mura (VIII secolo) ================= */
function papi(){ var G=nuovo(81,.3);
  campagna(G,82,{libero:function(x,z){ return abs(x)<18&&z<17; },col:function(x,z){ if(z>0&&z<16&&abs(x+2)<20) return '#bca67e'; return null; },n:900});
  muro(G,-80,80,0,H,{fer:9.6,corso:[6.1],ala:true,salta:function(i){ var x=-80+160/76*(i+.5); return x>-9&&x<3||x>24&&x<28; }});
  torreQ(G,-17,0,15.8,{fin:[11]}); torreQ(G,15,0,15.8,{fin:[11]}); torreQ(G,-17,-1.6,20.4,{w:6.4,p:3.3,fin:[17]}); torreQ(G,15,-1.6,20.4,{w:6.4,p:3.3,fin:[17]});
  var i, j, x, y;
  /* il rappezzo con mattoni di recupero, a corsi diseguali */
  G.tipo=2; for(y=7.2,j=0;y<15.4;y+=.62,j++){ var a=-9.4+abs(sin(j*2.3))*1.8+(j<4?(4-j)*.7:0), b=2.6-abs(sin(j*3.7))*2-(j<3?(3-j)*.9:0); for(x=a;x<b;){ var l=min(b-x,.7+G.R()*1.6); cassa(G,O,x,x+l,y,y+.62,-.2,.05+G.R()*.02,G.tono(scegli(G,['#c29a76','#b88462','#c4a488','#a87458','#cdb296']),.08)); x+=l; } }
  G.tipo=2; merlatura(G,O,-8.4,-4.2,H+.95,{h:.55,passo:2.1,ala:true});
  /* impalcatura: pali, traverse, tavole, scale */
  var piani=[3.4,6.8,10.2,13.6], px=[]; for(x=-10.5;x<=4.6;x+=2.5) px.push(x);
  G.tipo=6;
  px.forEach(function(x){ [.45,2.1].forEach(function(z){ G.cilindro(x,-.1,z,.14,z>1?16.6:15.6,G.tono(scegli(G,LEGNO),.1),8); }); piani.forEach(function(y){ trave(G,[x,y-.18,.1],[x,y-.18,2.4],.15,LEGNO[2]); }); });
  piani.forEach(function(y,k){ [.45,2.1].forEach(function(z){ trave(G,[-10.8,y-.14,z+.12],[4.8,y-.14,z+.12],.15,G.tono(LEGNO[0],.1)); });
    for(j=0;j<4;j++) G.scatola(-3+(G.R()-.5)*.3,y,.42+j*.45,15.4-G.R()*.6,.09,.4,0,G.tono(scegli(G,['#a97e54','#b68c60','#99704b']),.12)); });
  for(i=0;i+1<px.length;i+=2){ trave(G,[px[i],.2,2.25],[px[i+1],piani[0]-.2,2.25],.11,LEGNO[1]); for(j=0;j+1<piani.length;j+=2) trave(G,[px[i+1],piani[j],2.25],[px[i],piani[j+1]-.2,2.25],.11,LEGNO[1]); }
  function scala(a,b){ [-.32,.32].forEach(function(d){ trave(G,[a[0]+d,a[1],a[2]],[b[0]+d,b[1],b[2]],.11,LEGNO[1]); }); for(var k=1;k<11;k++){ var f=k/11, q=[a[0]+(b[0]-a[0])*f,a[1]+(b[1]-a[1])*f,a[2]+(b[2]-a[2])*f]; trave(G,[q[0]-.32,q[1],q[2]],[q[0]+.32,q[1],q[2]],.07,LEGNO[0]); } }
  scala([7,0,4],[5.3,3.5,2.3]); scala([-9,3.45,2.5],[-7.2,6.9,2.3]); scala([-.5,6.85,2.5],[1.4,10.3,2.3]);
  /* la capra con la carrucola (schema) */
  var c=[8.2,0,5]; trave(G,[c[0]-1.6,0,c[2]+1.6],[c[0]-.2,9.6,c[2]-1.2],.2,LEGNO[2]); trave(G,[c[0]+1.6,0,c[2]+1.6],[c[0]+.2,9.6,c[2]-1.2],.2,LEGNO[2]); trave(G,[c[0],0,c[2]-4.2],[c[0],9.6,c[2]-1.2],.18,LEGNO[0]); trave(G,[c[0]-.9,4.8,c[2]+.2],[c[0]+.9,4.8,c[2]+.2],.14,LEGNO[0]);
  G.tipo=0; G.cilindro(c[0],9.2,c[2]-1.1,.34,.22,'#5e4432',10); trave(G,[c[0],9.3,c[2]-.9],[c[0],3.1,c[2]-.9],.07,'#d8c494'); G.tipo=6; G.scatola(c[0],2.2,c[2]-.9,1.3,.18,1,0,LEGNO[0]); [-.6,.6].forEach(function(d){ trave(G,[c[0]+d,2.3,c[2]-.9],[c[0],3.2,c[2]-.9],.06,'#d8c494'); }); G.tipo=2; G.scatola(c[0],2.38,c[2]-.9,1,.45,.7,0,'#b88462');
  /* materiali */
  function pila(x,z,ry,nx,ny){ G.tipo=0; var i,j,k; for(j=0;j<ny;j++) for(i=0;i<nx;i++) for(k=0;k<3;k++){ G.scatola(x+(i-(nx-1)/2)*.52*cos(ry)+(k-1)*.34*sin(ry),j*.17,z-(i-(nx-1)/2)*.52*sin(ry)+(k-1)*.34*cos(ry),.46,.15,.3,ry+(G.R()-.5)*.08,G.tono(scegli(G,['#c29a76','#b0795a','#bd8d6c']),.15)); } }
  pila(-12.5,7,.2,5,5); pila(-8.5,8.2,-.15,4,3); pila(12,6.5,.4,5,4); G.tipo=2; pila(-.5,1.3+5,.05,3,2);
  G.tipo=1; G.scatola(-3.5,-.1,10,5.4,.6,.45,0,'#a89470'); G.scatola(-3.5,-.1,13,5.4,.6,.45,0,'#a89470'); G.scatola(-6,-.1,11.5,.45,.6,2.55,0,'#b5a27e'); G.scatola(-1,-.1,11.5,.45,.6,2.55,0,'#b5a27e'); G.tipo=0; G.scatola(-3.5,0,11.5,4.55,.3,2.55,0,'#f0ece0'); trave(G,[-2.6,.4,11.4],[-.2,1.7,13.8],.09,LEGNO[0]);
  G.tipo=3; G.cilindro(4.5,0,11,2.1,1.5,'#cdb27e',14,.15); G.tipo=0; for(i=0;i<60;i++) sasso(G,13+(G.R()-.5)*4,.15+G.R()*.3,11+(G.R()-.5)*3,.2+G.R()*.25,.2,.25,G.tono(scegli(G,CADUTI),.15));
  G.tipo=6; for(i=0;i<5;i++) for(j=0;j<3-(i>2?1:0);j++) trave(G,[-16,.2+j*.3,9+i*.36],[-10.5,.2+j*.3,10+i*.36],.28,G.tono(scegli(G,LEGNO),.12));
  /* un carro senza buoi */
  G.tipo=6; G.scatola(7.5,.95,13,3.2,.2,1.7,-.25,LEGNO[0]); [-.8,.8].forEach(function(d){ G.scatola(7.5+d*sin(-.25),1.1,13+d*cos(-.25),3.2,.55,.12,-.25,LEGNO[1]); }); trave(G,[8.9,1,13.4],[11.6,.15,14.1],.14,LEGNO[2]);
  [-1.05,1.05].forEach(function(d){ var cx=7.3+d*sin(-.25), cz=13+d*cos(-.25), k; var t=new T.TorusGeometry(.72,.1,6,18), m=new T.Matrix4().makeRotationY(-.25); m.setPosition(cx,.82,cz); G.geo(t,m,'#5e4432'); for(k=0;k<4;k++){ var q=k*PI/4; trave(G,[cx-.68*cos(q)*cos(.25),.82-.68*sin(q),cz-.68*cos(q)*sin(.25)],[cx+.68*cos(q)*cos(.25),.82+.68*sin(q),cz+.68*cos(q)*sin(.25)],.08,LEGNO[0]); } });
  return G; }
coppia('papi',papi,{cx:-1,cz:3,w:46,y:7.5,el:29},{cx:-3,cz:3,w:30,y:8,el:29},-.25,[0,0]);
})();
