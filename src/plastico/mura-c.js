/* «Le mura di Roma», terza parte: anfiteatro Castrense, piramide di Cestio, le mura leonine. */
(function(){
var K=PL.muraKit, T=THREE, PI=Math.PI, sin=Math.sin, cos=Math.cos, max=Math.max, min=Math.min, abs=Math.abs, hyp=Math.hypot, exp=Math.exp;
var MATT=K.MATT, GHI=K.GHI, TRA=K.TRA, MAR=K.MAR, BUIO=K.BUIO, TEG=K.TEG, scegli=K.scegli, nuovo=K.nuovo, Fr=K.Fr, prisma=K.prisma, cassa=K.cassa, ghiera=K.ghiera, finestra=K.finestra, merlatura=K.merlatura, muro=K.muro, torreQ=K.torreQ, torreT=K.torreT, fronte=K.fronte, suolo=K.suolo, strada=K.strada, sasso=K.sasso, cespuglio=K.cespuglio, pino=K.pino, cipresso=K.cipresso, casa=K.casa, verde=K.verde, coppia=K.coppia, Q=K.Q;
var O=Fr(0,0,0,0), DT=PL.det;
/* ================= anfiteatro Castrense: la metà sud (+z) sporge dalle mura con le arcate murate ================= */
var RX=39, RZ=44, TH=-.23, N=40;
function ell(f,k){ var a=2*PI*(k+.5)/N, x=RX*f*cos(a), z=RZ*f*sin(a); return [x*cos(TH)+z*sin(TH),-x*sin(TH)+z*cos(TH)]; }
function anello(G,f0,f1,y,col){ for(var k=0;k<N;k++){ var a=ell(f0,k), b=ell(f0,k+1), c=ell(f1,k+1), d=ell(f1,k); G.quad([a[0],y,a[1]],[b[0],y,b[1]],[c[0],y,c[1]],[d[0],y,d[1]],col); } }
function cinta(G,f,y0,y1,col){ for(var k=0;k<N;k++){ var a=ell(f,k), b=ell(f,k+1); G.quad([a[0],y0,a[1]],[b[0],y0,b[1]],[b[0],y1,b[1]],[a[0],y1,a[1]],col); } }
/* il terzo ordine come lo disegnavano a metà Cinquecento (Lafreri 1560 e il foglio del 1584): finestra rettangolare con l'arco di scarico, sopra una fascia piena con due mensole per campata */
function attico(G,F,L){ var t=G.tipo; G.tipo=0;
  cassa(G,F,-.75,.75,16.2,18.2,-.3,.05,BUIO); cassa(G,F,-.95,-.75,16.2,18.2,-.2,.09,G.tono(GHI,.1)); cassa(G,F,.75,.95,16.2,18.2,-.2,.09,G.tono(GHI,.1)); cassa(G,F,-.95,.95,16.06,16.2,-.2,.18,TRA); cassa(G,F,-.95,.95,18.2,18.34,-.2,.14,TRA);
  ghiera(G,F,0,18.38,.75,.25,.02,GHI,9); G.tipo=0;
  cassa(G,F,-L/2-.05,L/2+.05,19.5,19.68,-.3,.12,G.tono(GHI,.07));
  [-1,1].forEach(function(k){ cassa(G,F,k*L/4-.22,k*L/4+.22,19.85,20.3,-.2,.38,TRA); });
  G.tipo=t; }
function anfiteatro(G){ var k, i, MT='#b17b5b', MC='#ba906e';
  for(k=0;k<N;k++){ var a=ell(1,k), b=ell(1,k+1), mx=(a[0]+b[0])/2, mz=(a[1]+b[1])/2, dx=b[0]-a[0], dz=b[1]-a[1], L=hyp(dx,dz), nx=dz/L, nz=-dx/L; if(nx*mx+nz*mz<0){ nx=-nx; nz=-nz; }
    var F=Fr(mx,0,mz,Math.atan2(nx,nz)), sud=mz>.5, w=L*.66, col=G.tono(MT,.07);
    [[0,7.6,5.9],[8.2,14.6,5]].forEach(function(p,l){ var y0=p[0], y1=p[1]+.6, h=p[2], b0=l?0:.1;
      G.tipo=2; G.pannello(a,b,y0,y1,[{u:L/2,w:w,b:b0,h:h,arco:true}],1.3,[-nx,-nz],col);
      ghiera(G,F,0,y0+b0+h-w/2,w/2,.55,0,GHI,11);
      var r=w/2, yc=y0+b0+h-r, pts=[[-r,y0+b0],[r,y0+b0]]; for(i=0;i<=10;i++) pts.push([r*cos(PI*i/10),yc+r*sin(PI*i/10)]);
      if(sud){ G.tipo=2; prisma(G,F,pts,-1,-.3,G.tono('#9c7f66',.08)); }      // l'arco murato
      else if(l){ G.tipo=0; cassa(G,F,-r,r,y0+b0,y0+b0+1.05,-.55,-.15,G.tono(TRA,.1)); }      // il parapetto basso del secondo piano
    });
    G.tipo=2; G.pannello(a,b,15.2,20.6,[],1.3,[-nx,-nz],G.tono(MC,.06)); attico(G,F,L);
    G.tipo=0; [[7.55,.65],[14.6,.65],[20.6,.6]].forEach(function(c){ cassa(G,F,-L/2-.22,L/2+.22,c[0],c[0]+c[1],-1.45,.4,G.tono(GHI,.07)); });
    var p=ell(1.004,k), ang=Math.atan2(p[0]/RX,p[1]/RZ);
    G.tipo=2; G.cilindro(p[0],0,p[1],.55,7,'#a9765a',10,.5); G.tipo=0; G.scatola(p[0],7,p[1],1.35,.55,1.35,ang,G.tono(GHI,.08)); G.scatola(p[0],0,p[1],1.3,.35,1.3,ang,G.tono(GHI,.08));      // primo ordine: semicolonne
    var q=ell(1,k), qa=ell(1,k-1), qb=ell(1,k+1), tx=qb[0]-qa[0], tz=qb[1]-qa[1], gi=Math.atan2(-tz,tx);      // secondo ordine: lesene piatte, sporgenti 0,25 m (Velázquez, Du Pérac)
    G.tipo=2; G.scatola(q[0],8.2,q[1],.9,5.85,.5,gi,'#a9765a'); G.tipo=0; G.scatola(q[0],14.05,q[1],1.15,.55,.75,gi,G.tono(GHI,.08)); G.scatola(q[0],8.2,q[1],1.1,.35,.7,gi,G.tono(GHI,.08));
    G.tipo=2; G.scatola(p[0],15.25,p[1],.95,5.35,.95,ang,'#a9765a'); }
  G.tipo=0; anello(G,.965,.89,20.7,'#c39d80'); 
  G.tipo=2; cinta(G,.87,-.2,17,'#8a6450'); cinta(G,.89,15.2,20.7,'#a9765a'); G.tipo=0; anello(G,.87,.89,17,GHI); anello(G,.96,.87,8,'#9c8670');
  /* la cavea a gradoni e l'arena */
  var n=9; for(i=0;i<n;i++){ var f0=.87-i*(.3/n), f1=.87-(i+1)*(.3/n), y=13-i*1.25, c=i%2?'#c9b79a':'#bfab8c'; G.tipo=1; anello(G,f0,f1,y,G.tono(c,.06)); cinta(G,f1,y-1.25,y,G.tono('#a89478',.06)); }
  cinta(G,.867,13,13.9,'#d5c6a5'); G.tipo=1; cinta(G,.57,.2,1.75,'#d5c6a5'); G.tipo=3; for(var k2=0;k2<N;k2++){ var p0=ell(.575,k2), p1=ell(.575,k2+1); G.tri([0,.25,0],[p1[0],.25,p1[1]],[p0[0],.25,p0[1]],G.tono('#d8bd87',.04)); }
}
function castrense(){ var G=nuovo(91,.42);
  suolo(G,{X:170,z0:-180,z1:130,col:function(x,z){ if(hyp(x/48,z/53)<1) return '#b9a47e'; if(z<-4&&z>-9&&abs(x)>38) return '#bea77f'; return null; }});
  anfiteatro(G);
  var xe=RX*cos(TH)-1.2, ze=RX*sin(-TH);
  [-1,1].forEach(function(k){ var F=Fr(0,0,0,0); G.tipo=2; var x0=k<0?-160:xe-.3, x1=k<0?-xe+.3:160; muro(G,x0,x1,k*ze+1.8,6.1,{}); });
  [-1,1].forEach(function(k){ torreQ(G,k*66,k*ze+1.8,10.6,{fin:[7.4]}); torreQ(G,k*96,k*ze+1.8,10.6,{fin:[7.4]}); });
  var R=PL.dado(92), i;
  for(i=0;i<34;i++){ var x=(R()<.5?-1:1)*(48+R()*80), z=-(24+R()*110); casa(G,x,0,z,7+R()*8,6+R()*4,3.6+R()*3,(R()-.5)*.5); }
  for(i=0;i<60;i++){ var x2=(R()-.5)*220, z2=(R()-.5)*240; if(hyp(x2/52,z2/58)<1||abs(z2)<14) continue; if(i%3) pino(G,x2,0,z2,8+R()*4); else cipresso(G,x2,0,z2,8+R()*5); }
  [[-44,46],[52,38]].forEach(function(a){ casa(G,a[0],0,a[1],10,7,4,.3); });
  var fuoriA=function(x,z){ return hyp(x/50,z/55)<1||(abs(z)<13&&abs(x)>34); }; K.campi(G,-92,92,-86,-12,97,fuoriA); K.campi(G,-92,92,14,84,98,fuoriA);
  verde(G,1100,-90,90,-60,75,function(x,z){ return hyp(x/44,z/50)<1||(abs(z)<9&&abs(x)>35); });
  return G; }
coppia('castrense',castrense,{cx:0,cz:2,w:124,y:6,el:40},{cx:0,cz:2,w:100,y:6,el:44});
/* ================= la piramide di Cestio presa nel muro ================= */
function piramide(G){ var h=36.4, b=14.75, n=28, i, lati=[[0,1],[1,0],[0,-1],[-1,0]];
  lati.forEach(function(l,li){ for(i=0;i<n;i++){ var y0=h*i/n, y1=h*(i+1)/n, r0=b*(1-y0/h), r1=b*(1-y1/h); G.tipo=1;
      function P(u,y,r){ return [l[0]*r+l[1]*u,y,l[1]*r-l[0]*u]; }
      var seg=max(1,Math.round(r0/2.2)), j; for(j=0;j<seg;j++){ var a=-1+2*j/seg, c=-1+2*(j+1)/seg; G.quad(P(a*r0,y0,r0),P(c*r0,y0,r0),P(c*r1,y1,r1),P(a*r1,y1,r1),G.tono('#e9e5d9',.075)); }
      G.tipo=0; G.quad(P(-r0,y0,r0+.045),P(r0,y0,r0+.045),P(r0-.09*b/h,y0+.09,r0+.045-.09*b/h),P(-r0+.09*b/h,y0+.09,r0+.045-.09*b/h),'#c9c2b0'); } });
  G.tipo=1; G.scatola(0,-.3,0,30.4,.75,30.4,0,'#d5c9ae'); }
/* la postierla a ovest della piramide, aperta nel 271 (Richmond; scheda portaostienseovest): luce di 3,60 m, spalle di blocchi di travertino di 67 cm, soglia di un solo blocco, architrave con due archi di scarico di mattoni. Altezze, raggi e materiale dell'architrave: ipotesi */
function postierla(G,x,zf){ var F=Fr(0,0,zf,0), t=G.tipo, th=3.66, H=3, n=9, i, R=3.22, m=Math.asin(1.8/R), cy=H+.45+.55-R;
  muro(G,x-1.84,x+1.84,zf,6.1,{y0:H+.45});
  G.tipo=1; [-1,1].forEach(function(k){ cassa(G,F,x+k*1.8+(k<0?-.67:0),x+k*1.8+(k<0?0:.67),-.4,H,-th-.06,.16,G.tono(TRA,.1)); });
  cassa(G,F,x-2.4,x+2.4,H,H+.45,-th-.06,.18,TRA); cassa(G,F,x-2.1,x+2.1,-.1,.12,-th-.3,.4,G.tono(TRA,.12));
  G.tipo=2; for(i=0;i<n;i++){ var a=-m+2*m*i/n, b=-m+2*m*(i+1)/n-.012; prisma(G,F,[[x+R*sin(a),cy+R*cos(a)],[x+R*sin(b),cy+R*cos(b)],[x+(R+.3)*sin(b),cy+(R+.3)*cos(b)],[x+(R+.3)*sin(a),cy+(R+.3)*cos(a)]],-.06,.2+(i%2)*.012,G.tono(GHI,i%2?.1:.2)); }      // l'arco molto ribassato
  ghiera(G,F,x,H+.45,1.86,.35,.04,GHI,13);      // l'arco a tutto sesto
  G.tipo=t; }
function cestio(){ var G=nuovo(93,.55), GX=47;
  suolo(G,{X:170,z0:-180,z1:110,col:function(x,z){ if(hyp(x,z)<24) return '#bda67e'; if(abs(x-GX)<13&&z>-20&&z<24) return '#bea87f'; return null; }});
  piramide(G); PL.scala=.34;
  muro(G,-140,-19.84,1.83,6.1,{}); muro(G,-16.16,-11.8,1.83,6.1,{}); muro(G,11.8,GX-8,1.83,6.1,{}); muro(G,GX+8,140,1.83,6.1,{});
  postierla(G,-18,1.83);
  torreQ(G,-36,1.83,10.6,{fin:[7.4]}); torreQ(G,-66,1.83,10.6,{fin:[7.4]}); torreQ(G,26,1.83,10.6,{fin:[7.4],w:6}); torreQ(G,80,1.83,10.6,{fin:[7.4]});
  /* porta Ostiense di Aureliano: due fornici e due torri semicircolari (Platner e Ashby: «probabilmente») */
  var v=[{x:GX-2.9,w:3.6,h:7},{x:GX+2.9,w:3.6,h:7}], F=Fr(0,0,2.4,0);
  fronte(G,GX-7,GX+7,2.4,-.4,8.8,v,4.4,TRA,1); fronte(G,GX-7,GX+7,2.36,8.8,12.6,[],4.3,MATT[0],2);
  v.forEach(function(q){ ghiera(G,F,q.x,7-1.8,1.8,.7,.02,'#e9ddc2',13); }); G.tipo=0; cassa(G,F,GX-7,GX+7,12.6,12.95,-4.5,.16,GHI); [-4,-1.35,1.35,4].forEach(function(u){ finestra(G,F,GX+u,9.7,1,1.8); }); merlatura(G,F,GX-5,GX+5,12.95,{passo:2});
  [-1,1].forEach(function(k){ K.torreD(G,GX+k*9,1.8,3.8,-.4,14.6,{fin:[10.2],corsi:[6.1,8.8,14.5],nf:3,zr:-4.4}); });
  strada(G,GX,4.1,-120,-10,0); strada(G,GX,9.6,-10,12,0); strada(G,GX,4.1,12,100,0);
  var R=PL.dado(94), i;
  for(i=0;i<34;i++){ var x=(R()-.5)*240, z=-(28+R()*110); if(abs(x-GX)<9) continue; casa(G,x,0,z,6+R()*8,5+R()*4,3.6+R()*3,(R()-.5)*.5); }
  for(i=0;i<50;i++){ var x2=(R()-.5)*230, z2=(R()-.5)*220; if(abs(x2-GX)<8||hyp(x2,z2)<28||(abs(z2)<16)) continue; if(i%3) pino(G,x2,0,z2,8+R()*4); else cipresso(G,x2,0,z2,8+R()*5); }
  var fuoriC=function(x,z){ return abs(x-GX)<11||hyp(x,z)<27; }; K.campi(G,-70,100,-100,-12,99,fuoriC); K.campi(G,-70,100,14,72,100,fuoriC);
  verde(G,1100,-75,100,4,70,function(x,z){ return abs(x-GX)<6||(abs(x)<17&&z<17); });
  [[GX-9,26],[GX+9,33],[GX+8,52]].forEach(function(a){ G.tipo=1; G.scatola(a[0],-.1,a[1],3,.6,2.6,.1,'#cfc5b0'); G.scatola(a[0],.5,a[1],2.2,2.2,2,.1,'#d8cfba'); G.scatola(a[0],2.7,a[1],2.7,.35,2.4,.1,'#cfc5b0'); });
  return G; }
coppia('cestio',cestio,{cx:16,cz:0,w:108,y:12,el:26},{cx:22,cz:0,w:86,y:12,el:30},.3,[15,0]);
/* ================= le mura leonine: plastico visto dall'alto. 1 unità della città 3D = 10 m; origine presso il centro del Borgo ================= */
function XZ(x,z){ return [(x+235)*10,(z+105)*10]; }
var LEO=[[-163,-120],[-233.3,-121],[-250,-124],[-272,-127],[-294,-124.5],[-300,-119],[-307,-111],[-313,-100.5],[-304,-96.5],[-285,-89],[-262,-87],[-240.2,-87.7],[-212,-86.5],[-196.5,-86.7],[-187,-84]].map(function(p){ return XZ(p[0],p[1]); });
var FIUME=[[-90,-330],[-119.6,-237.7],[-108.7,-196.2],[-90.9,-159.2],[-90.6,-143.1],[-94,-133.2],[-102.3,-121.1],[-109.8,-115.5],[-125.5,-109.1],[-164.5,-103.3],[-175.2,-95.3],[-179,-89],[-180.6,-81.7],[-179.7,-73.3],[-163.4,-44.2],[-116,6],[-106.5,12.5],[-60.8,30.2],[-20,70]].map(function(p){ return XZ(p[0],p[1]); });
function dPol(P,x,z){ var d=1e9, i; for(i=0;i+1<P.length;i++){ var a=P[i], b=P[i+1], ux=b[0]-a[0], uz=b[1]-a[1], t=max(0,min(1,((x-a[0])*ux+(z-a[1])*uz)/(ux*ux+uz*uz))); d=min(d,hyp(x-a[0]-ux*t,z-a[1]-uz*t)); } return d; }
function colle(x,z){ var h=62*exp(-Math.pow((x+760)/330,2)-Math.pow((z+10)/330,2))+30*exp(-Math.pow((x+900)/500,2)-Math.pow((z-700)/420,2)); if(dPol(FIUME,x,z)<140) h=0; return h<.6?0:h; }
function nastro(G,P,w,y,col){ var i; for(i=0;i+1<P.length;i++){ var a=P[i], b=P[i+1], dx=b[0]-a[0], dz=b[1]-a[1], L=hyp(dx,dz), nx=-dz/L*w/2, nz=dx/L*w/2; G.quad([a[0]+nx,y,a[1]+nz],[b[0]+nx,y,b[1]+nz],[b[0]-nx,y,b[1]-nz],[a[0]-nx,y,a[1]-nz],col); G.cilindro(a[0],y-.3,a[1],w/2,.28,col,20); } }
function tetto4(G,x,y,z,sx,sz,h,ry,col){ var F=Fr(x,0,z,ry), a=F(-sx/2,y,sz/2), b=F(sx/2,y,sz/2), c=F(sx/2,y,-sz/2), d=F(-sx/2,y,-sz/2), v=F(0,y+h,0), t=G.tipo; G.tipo=4; G.tri(a,b,v,col).tri(b,c,v,col).tri(c,d,v,col).tri(d,a,v,col); G.tipo=t; }
function cintaLeonina(G){ var i, k, acc=70;
  for(i=0;i+1<LEO.length;i++){ var a=LEO[i], b=LEO[i+1], dx=b[0]-a[0], dz=b[1]-a[1], L=hyp(dx,dz), n=max(1,Math.round(L/22)), ry=Math.atan2(-dz,dx), ux=dx/L, uz=dz/L;
    var mex=(a[0]+b[0])/2, mez=(a[1]+b[1])/2, fuori=dentroL(mex-uz*8,mez+ux*8)?-1:1;      // il lato del muro che guarda fuori dal Borgo: i merli stanno solo lì (Gibson e Ward-Perkins)
    for(k=0;k<n;k++){ var x=a[0]+dx*(k+.5)/n, z=a[1]+dz*(k+.5)/n, y=colle(x,z), l=L/n; G.tipo=2; G.scatola(x,y-12,z,l+2.5,29,7.5,ry,G.tono('#a9835f',.09));
      G.tipo=0; G.scatola(x,y+17,z,l+2.6,1.1,9,ry,GHI); G.scatola(x,y-.5,z,l+2.6,3.2,8.3,ry,'#a89470');
      var j, m=Math.round(l/7); for(j=0;j<m;j++){ var q=(j+.5)/m*l-l/2; G.scatola(x+ux*q-uz*fuori*3.3,y+18.1,z+uz*q+ux*fuori*3.3,3.6,3.2,1.8,ry,'#c39d80'); }
      acc+=l; var tondo=hyp(x-XZ(-313,-100.5)[0],z-XZ(-313,-100.5)[1])<60||hyp(x-XZ(-300,-119)[0],z-XZ(-300,-119)[1])<60;
      if(acc>=140&&!tondo){ acc=0; G.tipo=2; G.scatola(x,y-12,z,19,42,17,ry,'#ba906e'); G.tipo=0; G.scatola(x,y+30,z,21,1.2,19,ry,GHI); tetto4(G,x,y+31.2,z,22,20,8,ry,TEG);
        [-1,1].forEach(function(s){ var F=Fr(x-uz*s*8.5,0,z+ux*s*8.5,Math.atan2(-uz*s,ux*s)); [-5,0,5].forEach(function(u){ finestra(G,F,u,y+22,2.8,5,{g:.9}); }); });      // tre davanti e tre verso il Borgo
        [-1,1].forEach(function(s){ finestra(G,Fr(x+ux*s*9.5,0,z+uz*s*9.5,Math.atan2(ux*s,uz*s)),0,y+22,2.8,5,{g:.9}); }); } } }      // e una per fianco
  [[-313,-100.5,13],[-300,-119,12]].forEach(function(t){ var p=XZ(t[0],t[1]), y=colle(p[0],p[1]); G.tipo=2; G.cilindro(p[0],y-12,p[1],t[2],44,'#ba906e',28); G.tipo=0; G.cilindro(p[0],y+32,p[1],t[2]+1.4,1.4,GHI,28); for(k=0;k<14;k++){ var q=k*2*PI/14; G.scatola(p[0]+cos(q)*t[2],y+33.4,p[1]+sin(q)*t[2],3.2,3.6,2.4,-q+PI/2,'#c39d80'); } });
  /* le tre aperture: ognuna segue il giro del suo tratto, 6 m più in là del punto, lontano dalla piega del muro e dalle torri quadre (posto: scelta) */
  [[-233.3,-121,3.6,4.8,2],[-170,-120.1,2.4,3,0],[-196.5,-86.7,2.4,3,12]].forEach(function(p){ var c=XZ(p[0],p[1]), v=LEO[p[4]], l=hyp(v[0]-c[0],v[1]-c[1]), ux=(v[0]-c[0])/l, uz=(v[1]-c[1])/l, x=c[0]+ux*6, z=c[1]+uz*6, y=colle(x,z); [-1,1].forEach(function(s){ var nx=-uz*s, nz=ux*s, F=Fr(x+nx*3.75,0,z+nz*3.75,Math.atan2(nx,nz)); G.tipo=0; var w=p[2], r=w/2, yc=y+p[3]-r, pts=[[-r,y],[r,y]], j; for(j=0;j<=8;j++) pts.push([r*cos(PI*j/8),yc+r*sin(PI*j/8)]); prisma(G,F,pts,-1,.8,BUIO);      // vani semplici, larghi come nella città; ghiera di mattoni
      for(j=0;j<9;j++){ var a=PI*j/9, b=PI*(j+1)/9-.012; prisma(G,F,[[r*cos(a),yc+r*sin(a)],[(r+.8)*cos(a),yc+(r+.8)*sin(a)],[(r+.8)*cos(b),yc+(r+.8)*sin(b)],[r*cos(b),yc+r*sin(b)]],0,.86,G.tono(GHI,j%2?.1:.22)); } }); });
}
/* le due rotonde sul fianco sud e il campanile di Stefano II, coi posti di js/monumenti.js (indicativi; la seconda rotonda accostata al braccio del transetto); forme e altezze: ipotesi */
function rotondePietro(G){ var a=XZ(-260.6,-101.4), p=[-284.5,28], c=XZ(-247.65,-105.5), MT='#bd9577', k;
  function giro(x,z,r,y,h,col,tipo,rt){ G.tipo=tipo; G.cilindro(x,y,z,r,h,col,24,rt); }
  giro(a[0],a[1],14.85,-.5,10.2,MT,2); giro(a[0],a[1],15.2,9.7,.6,TRA,0); giro(a[0],a[1],11.4,10.3,9.7,MT,2); giro(a[0],a[1],11.8,20,.5,TRA,0); giro(a[0],a[1],11.6,20.5,1.8,TEG,4,9); giro(a[0],a[1],9,22.3,1.5,TEG,4,4); giro(a[0],a[1],4,23.8,.5,TEG,4,0);      // Sant'Andrea: tamburo, corpo con le finestre, cupola bassa
  for(k=0;k<8;k++){ var q=(k*45+7.5)*PI/180, rr=11.4*cos(PI/24); finestra(G,Fr(a[0]+rr*cos(q),0,a[1]+rr*sin(q),Math.atan2(cos(q),sin(q))),0,13,2.6,4.4,{g:.5}); }
  giro(p[0],p[1],13,-.5,16.5,MT,2); giro(p[0],p[1],13.4,16,.5,TRA,0); giro(p[0],p[1],14,16.5,5,TEG,4,0);      // il mausoleo di Onorio, poi Santa Petronilla
  G.tipo=2; G.scatola(c[0],-.5,c[1],9,23.5,9,0,MT); G.tipo=0; [10.5,16.2,23].forEach(function(y){ G.scatola(c[0],y,c[1],10,.7,10,0,TRA); }); tetto4(G,c[0],23.7,c[1],10.4,10.4,4,0,TEG);
  [0,PI/2,PI,3*PI/2].forEach(function(ry){ [12,17.8].forEach(function(y){ [-1.7,1.7].forEach(function(u){ finestra(G,Fr(c[0]+sin(ry)*4.5,0,c[1]+cos(ry)*4.5,ry),u,y,2,3.6,{g:.35}); }); }); }); G.tipo=0; }
function basilica(G){ var c=XZ(-259,-108), X=c[0], Z=c[1], MT='#bd9577', i, k, BRA='#cda552', BRB='#a07c36', ROSSO='#b9623c';      // il tetto della chiesa è di tegole di bronzo dal 630 (Onorio I); atrio e ingresso di terracotta
  function R(x){ return X+x; }
  function corpo(x,z,sx,sz,h){ G.tipo=2; G.scatola(R(x),-.5,Z+z,sx,h+.5,sz,0,MT); G.tipo=0; G.scatola(R(x),h,Z+z,sx+.6,.7,sz+.6,0,TRA); }
  function falde(x,z,L,W,y,h,lungoX,col){ var t=G.tipo; G.tetto(R(x),y,Z+z,L,W,h,lungoX?0:PI/2,col||ROSSO,MT,.8); G.tipo=t; }
  G.tipo=1; G.scatola(R(30),-1,Z,200,2.2,98,0,'#cfc0a2');
  corpo(9,0,97,24,33); falde(9,0,97,25,33.7,7.5,true,BRA);
  rotondePietro(G);
  [-1,1].forEach(function(q){ corpo(9,q*17,97,10,20.5); corpo(9,q*27,97,10,14); G.tipo=4; G.quad([R(-39.5),25,Z+q*12],[R(57.5),25,Z+q*12],[R(57.5),21,Z+q*22.4],[R(-39.5),21,Z+q*22.4],BRB); G.quad([R(-39.5),18,Z+q*22],[R(57.5),18,Z+q*22],[R(57.5),14.5,Z+q*32.6],[R(-39.5),14.5,Z+q*32.6],BRB);
    for(i=0;i<11;i++){ var u=R(9-44+i*8.8); finestra(G,Fr(u,0,Z+q*12,q>0?0:PI),0,26,3.2,5,{g:.5}); finestra(G,Fr(u,0,Z+q*32,q>0?0:PI),0,6,2.6,4.6,{g:.5}); } });
  corpo(-48.5,0,18,90,30); falde(-48.5,0,90,19,30.7,7,false,BRA);
  G.tipo=2; G.cilindro(R(-57.5),-.5,Z,9,24.5,MT,24); G.tipo=4; G.cilindro(R(-57.5),24,Z,9.6,6,BRB,24,.2);
  var F=Fr(R(57.5),0,Z,PI/2); [-8,0,8].forEach(function(u){ finestra(G,F,u,22,4,6.5,{g:.6}); finestra(G,F,u,14.5,4,6,{g:.6}); });
  /* il quadriportico, il corpo d'ingresso, la fontana e la gradinata */
  var ax=83.9, aw=52.8, ad=62;
  [-1,1].forEach(function(q){ corpo(ax,q*(ad/2-1),aw,2,11); G.tipo=4; G.quad([R(ax-aw/2),12.5,Z+q*(ad/2)],[R(ax+aw/2),12.5,Z+q*(ad/2)],[R(ax+aw/2),9,Z+q*(ad/2-10)],[R(ax-aw/2),9,Z+q*(ad/2-10)],ROSSO); G.tipo=0; for(i=0;i<9;i++) G.cilindro(R(ax-aw/2+9+i*4.7),0,Z+q*(ad/2-9.5),.7,9,MAR,8); });
  [-1,1].forEach(function(q){ var x=ax+q*(aw/2-5); G.tipo=4; G.quad([R(x+q*5),12.5,Z-ad/2+9],[R(x+q*5),12.5,Z+ad/2-9],[R(x-q*4),9,Z+ad/2-9],[R(x-q*4),9,Z-ad/2+9],ROSSO); G.tipo=0; for(i=0;i<9;i++) G.cilindro(R(x-q*3.6),0,Z-20+i*5,.7,9,MAR,8); });
  corpo(ax+aw/2,0,4,31,17); falde(ax+aw/2,0,31,6,17.7,3,false); [-1,1].forEach(function(q){ corpo(ax+aw/2,q*23,3,15,11); });
  var Fe=Fr(R(ax+aw/2+2),0,Z,PI/2); [-7,0,7].forEach(function(u){ finestra(G,Fe,u,1,4.5,8,{g:.6}); });
  G.tipo=0; G.cilindro(R(ax),1,Z,3.6,1.6,MAR,16); G.tipo=4; G.cilindro(R(ax),8,Z,4.5,3,'#8c7a4a',4,.2); G.tipo=0; [[-2.5,-2.5],[2.5,-2.5],[2.5,2.5],[-2.5,2.5]].forEach(function(p){ G.cilindro(R(ax+p[0]),1,Z+p[1],.5,7,'#a98a70',8); });
  G.tipo=1; for(i=0;i<4;i++) G.scatola(R(ax+aw/2+5+i*3),-.5,Z,3,3.2-i*.75,54,0,'#d8ccb2');
}
/* rilievo vero attorno al Vaticano (SRTM 30 m, NASA; dalla griglia di js/roma-topo.js): metri sopra la riva, righe da sud a nord; solo per le colline di sfondo, lontano dal muro */
var VAT={"x0":-441.7,"dx":12.0332,"z0":97.27,"dz":12.0979,"nx":34,"nz":49,"v":[50,48,45,43,43,44,46,47,47,46,44,42,40,39,42,49,55,60,62,62,60,55,44,30,18,10,6,2,0,-1,-1,0,5,11,51,49,46,45,46,47,47,48,48,47,47,46,44,44,45,51,57,62,64,64,62,56,45,31,19,12,7,4,2,0,-1,-2,0,5,52,50,49,49,50,51,51,50,49,49,50,51,50,48,49,53,59,63,65,64,62,56,44,31,20,12,9,6,5,3,0,-2,-2,1,53,53,53,54,55,56,55,53,51,51,53,55,54,51,50,53,58,62,64,63,61,54,42,29,19,12,9,8,7,5,2,-1,-3,-2,55,55,56,58,59,59,58,56,53,53,54,56,55,51,50,52,56,59,60,59,56,48,36,25,16,11,9,8,7,6,3,0,-3,-3,57,57,58,59,60,60,60,58,56,55,54,54,51,48,48,50,53,54,53,52,47,38,27,19,13,10,8,7,6,5,2,-1,-4,-4,58,58,58,59,59,59,59,58,56,53,51,48,45,43,44,47,48,47,45,43,37,28,19,13,10,8,6,4,3,2,0,-3,-4,-3,59,59,57,56,55,56,56,55,51,48,44,39,36,36,39,42,42,40,38,35,29,20,13,10,8,6,4,2,1,1,0,-2,-3,-1,59,58,55,53,52,52,51,49,45,39,35,31,29,30,34,37,36,34,32,28,22,15,10,8,7,5,3,2,2,3,2,1,0,2,59,57,54,51,49,48,47,44,39,33,28,26,25,27,30,32,31,29,27,25,18,12,8,7,6,5,4,4,5,7,7,6,5,6,59,58,54,51,48,46,44,41,36,30,26,24,24,25,27,28,27,26,25,23,17,11,7,6,6,6,6,7,9,10,9,8,8,9,61,59,55,51,48,45,43,40,36,31,27,24,23,23,24,25,24,24,24,22,16,10,6,5,6,7,8,11,12,12,10,10,10,11,63,61,56,52,48,45,43,41,38,34,29,25,22,22,22,22,22,22,23,20,14,9,6,5,6,8,10,12,13,12,11,10,11,12,62,59,55,51,48,46,43,42,40,37,32,26,22,20,19,19,19,20,19,16,12,7,5,5,6,9,11,13,13,13,12,11,12,13,57,54,50,46,44,43,41,41,40,38,33,27,22,19,17,16,16,16,15,13,9,5,4,4,6,9,11,12,12,13,12,12,13,14,52,49,43,39,37,36,35,36,36,36,33,28,23,19,17,15,13,13,12,10,7,4,2,2,3,6,8,9,10,11,12,13,14,15,47,44,38,33,29,28,28,28,29,30,30,28,24,21,18,15,12,9,9,8,6,3,0,-1,0,1,3,5,7,9,12,13,15,15,42,39,34,29,25,23,23,23,24,25,26,27,25,23,20,16,11,8,7,7,6,4,1,-1,-2,-1,0,2,3,5,9,12,14,15,36,34,31,27,24,22,22,21,21,22,23,24,24,23,21,16,12,9,8,8,8,7,4,1,0,0,1,1,0,1,5,9,13,15,32,31,28,25,24,24,24,23,22,20,20,20,21,22,20,16,13,10,9,9,10,9,7,5,4,4,4,2,-1,-1,1,6,10,14,31,29,26,24,24,26,27,26,23,19,17,16,16,18,18,15,13,11,10,10,11,10,10,9,8,8,6,3,0,-2,-1,4,9,13,32,29,26,24,25,28,30,29,24,19,15,13,13,14,15,14,13,11,11,11,11,11,11,11,10,10,8,5,1,-1,0,4,9,13,32,29,26,25,28,32,35,32,27,20,15,12,11,12,13,13,12,11,11,10,11,11,11,11,11,11,8,5,1,1,3,7,11,14,32,30,27,27,32,38,40,36,29,22,16,13,12,12,12,12,12,11,10,10,10,10,10,11,11,10,7,3,1,2,5,9,13,16,31,30,28,30,36,43,45,39,31,24,18,15,13,12,12,12,11,10,10,9,9,9,9,10,10,9,6,2,0,2,7,11,15,19,32,30,30,34,41,47,46,40,32,25,20,17,14,12,12,12,11,10,9,9,9,8,9,9,9,7,4,0,0,3,8,12,16,22,33,32,33,38,45,49,47,40,34,29,24,19,14,12,11,11,10,9,9,9,9,9,8,9,8,6,1,-2,-1,4,8,13,18,24,34,34,36,42,48,51,47,42,38,34,28,21,14,10,10,10,9,9,9,10,10,9,9,9,8,4,-1,-3,-1,4,8,13,19,25,36,36,40,45,51,52,49,45,43,40,34,23,14,9,8,8,8,9,9,10,10,10,9,9,8,4,-1,-3,-1,3,8,13,20,25,38,39,44,50,54,55,52,50,49,47,40,27,16,9,7,6,7,7,9,10,10,9,10,9,8,4,0,-2,0,3,7,13,19,24,40,42,47,54,58,59,56,55,56,55,47,32,18,10,7,5,5,6,7,8,9,9,9,10,8,5,1,0,2,4,8,12,18,22,41,44,50,58,63,63,61,60,62,63,56,40,23,12,7,5,5,5,6,7,8,9,10,10,8,5,2,1,2,5,8,12,16,21,41,45,52,61,66,67,65,65,67,69,63,47,28,15,8,6,5,5,6,6,7,9,10,9,6,3,0,0,2,6,9,13,17,22,43,46,54,62,68,69,69,69,71,73,68,53,35,20,11,8,7,7,7,7,7,8,8,6,3,-1,-2,-1,2,7,13,17,21,25,45,49,55,63,68,71,72,73,74,76,72,60,45,31,20,13,9,8,7,7,6,5,4,1,-3,-5,-4,-1,4,12,19,25,28,30,47,50,56,64,70,75,77,78,79,80,77,70,61,48,34,21,12,8,7,5,3,2,0,-3,-5,-6,-4,0,8,17,27,33,34,33,48,51,58,66,74,80,83,84,85,86,85,83,79,68,50,30,14,7,4,2,1,-1,-2,-3,-5,-4,-2,2,10,21,32,38,37,33,49,53,61,71,79,85,89,91,92,93,93,94,93,83,62,36,16,6,1,-1,-1,-1,-1,-1,-1,0,2,4,10,20,31,37,37,32,51,56,65,75,85,91,95,97,98,98,99,100,99,89,66,38,16,4,-1,-3,-3,-1,1,2,3,3,4,5,8,15,25,32,33,30,54,58,68,80,90,96,100,102,103,103,102,101,97,85,61,35,15,3,-2,-5,-3,0,3,4,4,5,5,5,6,10,17,23,27,27,57,61,71,82,93,100,104,106,108,107,104,99,90,73,51,29,13,3,-3,-5,-3,0,3,4,5,5,5,4,4,6,10,15,19,22,62,65,72,82,92,100,105,109,111,109,103,94,79,60,40,22,10,3,-2,-4,-3,0,3,4,5,5,4,3,3,3,5,9,14,18,67,69,74,81,89,95,101,106,109,107,100,86,69,49,31,17,9,3,0,-2,-1,1,3,4,5,5,4,3,2,2,3,6,11,16,71,72,75,79,84,89,96,102,105,102,93,80,62,43,26,15,9,5,1,0,0,1,3,4,5,5,4,3,2,2,3,5,9,12,77,77,78,80,82,86,92,98,101,97,87,74,58,40,25,14,9,5,2,1,1,1,2,3,4,5,4,3,3,2,3,4,7,8,85,84,84,84,85,88,93,99,100,95,85,72,57,40,25,14,8,5,3,2,1,1,1,1,2,3,3,3,2,2,2,4,4,4,93,93,91,90,91,94,98,101,101,96,87,75,59,41,25,14,7,4,2,2,2,1,-1,-2,-1,1,2,2,1,1,2,2,2,1,101,100,98,97,97,99,101,103,102,98,92,80,62,43,26,14,6,3,2,3,3,1,-2,-3,-3,-1,0,0,0,0,0,0,0,0,105,104,102,101,101,102,103,103,102,100,95,84,65,44,26,14,6,2,2,4,4,1,-2,-4,-4,-2,-2,-1,-1,-1,-1,0,-1,-1]};
function quotaV(x,z){ var X=x/10-235, Z=z/10-105, c=max(0,min(VAT.nx-1.001,(X-VAT.x0)/VAT.dx)), r=max(0,min(VAT.nz-1.001,(VAT.z0-Z)/VAT.dz)), a=Math.floor(c), b=Math.floor(r), f=c-a, g=r-b, i=b*VAT.nx+a, v=VAT.v; return (v[i]*(1-f)+v[i+1]*f)*(1-g)+(v[i+VAT.nx]*(1-f)+v[i+VAT.nx+1]*f)*g; }
function dentroL(x,z){ var c=false, P=LEO, i, j; for(i=0,j=P.length-1;i<P.length;j=i++) if((P[i][1]>z)!==(P[j][1]>z)&&x<(P[j][0]-P[i][0])*(z-P[i][1])/(P[j][1]-P[i][1])+P[i][0]) c=!c; return c; }
function sfu(a,b,t){ t=max(0,min(1,(t-a)/(b-a))); return t*t*(3-2*t); }
var MEM={};
function terra(x,z){ var k=Math.round(x*2)+','+Math.round(z*2), h; if(k in MEM) return MEM[k]; h=colle(x,z); if(!dentroL(x,z)) h+=max(0,quotaV(x,z)-14)*1.15*sfu(60,420,dPol(LEO,x,z))*sfu(90,260,dPol(FIUME,x,z)); return MEM[k]=h; }
/* un campo visto da lontano: la terra e i filari, che seguono il pendio */
function campoL(G,x,z,w,d,ry){ var R=G.R, k=cos(ry), l=sin(ry), t=G.tipo, q=R(), pas=q<.4?3.1:q<.75?2.2:0, i, j, n=max(1,Math.round(w/11)), m=max(1,Math.round(d/11)), P=function(u,v,a){ var X=x+u*k+v*l, Z=z-u*l+v*k; return [X,terra(X,Z)+a,Z]; }, base=G.tono(q<.4?scegli(G,['#9c845c','#a89166','#8d7a50']):q<.75?scegli(G,['#8a6f4b','#7c6442','#94794f']):scegli(G,['#c0ad68','#cbb878','#7f9450','#6c8643','#a99c5c','#93774e','#849a58']),.10); G.tipo=3;
  for(i=0;i<n;i++) for(j=0;j<m;j++) G.quad(P(-w/2+w*i/n,-d/2+d*(j+1)/m,.3),P(-w/2+w*(i+1)/n,-d/2+d*(j+1)/m,.3),P(-w/2+w*(i+1)/n,-d/2+d*j/m,.3),P(-w/2+w*i/n,-d/2+d*j/m,.3),base);
  if(pas) for(j=pas/2;j<d-.4;j+=pas) for(i=0;i<n*2;i++){ if(R()<.07) continue; var a=P(-w/2+w*(i+.5)/n/2,-d/2+j,0), h=(q<.4?1.25:.5)*(.8+R()*.4); G.scatola(a[0],a[1]+.1,a[2],w/n/2*(.86+R()*.12),h,q<.4?.95:.8,ry,G.tono(q<.4?'#6d7f42':'#7f8f4c',.14)); }
  G.tipo=t; }
/* albero visto da lontano: tronco e una decina di masse di foglie, senza rami */
var ICO=null; function massa(G,x,y,z,rx,ry,col){ if(!ICO){ var g=new T.IcosahedronGeometry(1,0).toNonIndexed(), p=g.attributes.position; ICO=[]; for(var i=0;i<p.count;i++) ICO.push([p.getX(i),p.getY(i),p.getZ(i)]); } var a=G.R()*6.28, k=cos(a), l=sin(a), f=G.tono(col,.13), P=function(q){ return [x+(q[0]*k+q[2]*l)*rx,y+q[1]*ry,z+(q[2]*k-q[0]*l)*rx]; }; for(var j=0;j<60;j+=3) G.tri(P(ICO[j]),P(ICO[j+1]),P(ICO[j+2]),f); }
function alberoL(G,x,z,h,che){ var R=G.R, y=terra(x,z)-.2, t=G.tipo, i, C=che==='pino'?['#4d6236','#5a7040','#43562f']:che==='cipresso'?['#3f5232','#4a5e38']:che==='olivo'?['#8a9471','#7a8663']:['#5d7240','#6a7f49','#4f6438','#76853f']; G.tipo=6; G.cilindro(x,y,z,h*.035,h*(che==='pino'?.8:.5),'#6f523a',5,h*.02); G.tipo=3;
  if(che==='cipresso') for(i=0;i<5;i++) massa(G,x,y+h*(.2+i*.17),z,h*(.12-.018*i),h*.16,scegli(G,C)); else for(i=0;i<9;i++){ var a=R()*6.28, r=Math.sqrt(R())*h*(che==='pino'?.34:.27), w=1-r/(h*.4); massa(G,x+cos(a)*r,y+h*(che==='pino'?.86:.55+.32*w*R()),z+sin(a)*r,h*(.13+R()*.08),h*(che==='pino'?.07:.12+R()*.05),scegli(G,C)); }
  G.tipo=t; }
/* siepi e alberi al bordo di un campo */
function bordo(G,x,z,w,d,ry){ var R=G.R, k=cos(ry), l=sin(ry), i, n=Math.round(w/5); if(R()<.5) for(i=0;i<n;i++) if(R()<.8){ var u=-w/2+(i+.5)*w/n, v=d/2+1.2, X=x+u*k+v*l, Z=z-u*l+v*k; { G.tipo=3; massa(G,X,terra(X,Z)+.7,Z,1.3+R()*.9,1.1+R()*.7,scegli(G,['#5d7240','#6a7f49','#76853f'])); } } }
/* una fila di case lungo un vicolo, coi vuoti e gli orti dietro (schema) */
function vicolo(G,P,lato,pas,libero,o){ var R=G.R, i, k; o=o||{}; for(i=0;i+1<P.length;i++){ var a=P[i], b=P[i+1], dx=b[0]-a[0], dz=b[1]-a[1], L=hyp(dx,dz), ux=dx/L, uz=dz/L, ry=Math.atan2(-uz,ux), s;
    lato.forEach(function(q){ for(s=6+R()*8;s<L-8;){ var w=11+R()*9, d=8+R()*4.5, h=(o.h||6)+R()*4.5, st=5+d/2+R()*2, x=a[0]+ux*(s+w/2)-uz*q*st, z=a[1]+uz*(s+w/2)+ux*q*st; s+=w+(R()<.45?.6:3+R()*pas); if(R()<(o.vuoti||.16)||!libero(x,z,16)||presa(G,x,z,max(w,d)*.5)||(G.vie||[]).some(function(V){ return V!==P&&dPol(V,x,z)<d*.5+4; })) continue;
        casa(G,x,terra(x,z)-.2,z,w,d,h,ry+(R()-.5)*.08); (G.occ=G.occ||[]).push([x,z,max(w,d)*.5]);
        if(R()<.55){ var ox=x-uz*q*(d/2+8), oz=z+ux*q*(d/2+8); if(libero(ox,oz,16)&&!presa(G,ox,oz,7)){ campoL(G,ox,oz,w*.9,11,ry); G.occ.push([ox,oz,8]); } }
        else if(R()<.5){ var ax=x-uz*q*(d/2+5), az=z+ux*q*(d/2+5); if(libero(ax,az,14)&&!presa(G,ax,az,3)) alberoL(G,ax,az,7+R()*4,R()<.4?'olivo':'leccio'); } } }); }
  for(i=0;i+1<P.length;i++){ var A=P[i], B=P[i+1], n=max(1,Math.round(hyp(B[0]-A[0],B[1]-A[1])/9)); for(k=0;k<n;k++){ var x0=A[0]+(B[0]-A[0])*k/n, z0=A[1]+(B[1]-A[1])*k/n, x1=A[0]+(B[0]-A[0])*(k+1.05)/n, z1=A[1]+(B[1]-A[1])*(k+1.05)/n, l=hyp(x1-x0,z1-z0), nx=-(z1-z0)/l*(o.w||2.3), nz=(x1-x0)/l*(o.w||2.3), v=function(x,z){ return [x,terra(x,z)+.22,z]; }; G.tipo=3; if(!k&&i) G.cilindro(x0,terra(x0,z0)-.4,z0,(o.w||2.3)*1.02,.6,o.col||'#b9a27c',12); G.quad(v(x0+nx,z0+nz),v(x1+nx,z1+nz),v(x1-nx,z1-nz),v(x0-nx,z0-nz),o.col||'#b9a27c'); } } }
/* dentro l'inquadratura, col margine */
function visto2(x,z){ return PL.det.visto(x,z,12,30); }
function presa(G,x,z,r){ return (G.occ||[]).some(function(c){ return hyp(c[0]-x,c[1]-z)<c[2]+r; }); }
/* i colori della campagna: prato verde, erba secca, macchia bruna, a chiazze grandi e piccole (schema) */
function chz(x,z,s){ var a=Math.floor(x), b=Math.floor(z), u=x-a, v=z-b; u=u*u*(3-2*u); v=v*v*(3-2*v); function h(i,j){ var q=sin(i*127.1+j*311.7+s*74.7)*43758.5453; return q-Math.floor(q); } return (h(a,b)*(1-u)+h(a+1,b)*u)*(1-v)+(h(a,b+1)*(1-u)+h(a+1,b+1)*u)*v; }
function prateria(x,z){ var g=chz(x*.0042,z*.0042,1)*.6+chz(x*.013,z*.013,2)*.28+chz(x*.05,z*.05,3)*.12, m=sfu(.52,.74,chz(x*.0031+9,z*.0031,4)*.7+chz(x*.02,z*.02,5)*.3), t=sfu(.30,.68,g), i, r=[], A=[.185,.255,.078], B=[.375,.352,.150], C=[.205,.205,.085]; for(i=0;i<3;i++){ var c=A[i]+(B[i]-A[i])*t; r.push((c+(C[i]-c)*m*.7)*(.92+.16*chz(x*.11,z*.11,6))); } return r; }
/* il mausoleo di Adriano già fortezza (come in js/monumenti.js, adrianoMole): base di marmo, 6 torri e 164 merli (itinerario di Einsiedeln; posti: schema), sul tamburo il rivestimento caduto a zone (ipotesi), sopra la terra, la torre di mezzo con la cappella di San Michele, il ponte ad archi. Senza cipressi: nel modello della città non ci sono dal 600 */
function castello(G,mx,mz){ var i, k, q, BR='#b88a6a', D=PL.dado(31), N=48;
  G.tipo=0; G.scatola(mx,-.5,mz,86,12.5,86,0,MAR); G.scatola(mx,12,mz,89,1.6,89,0,MAR);
  G.tipo=2; G.cilindro(mx,13,mz,32,22,'#c29a76',N);
  G.tipo=0; for(i=0;i<N;i++){ var u=D(), a=i*2*PI/N, b=(i+1)*2*PI/N, y1=13.5+6+u*15.5, P=function(an,r,y){ return [mx+r*cos(an),y,mz+r*sin(an)]; }, c; if(u<.22) continue; c=G.tono(MAR,.07);      // una zona su quattro o cinque è caduta del tutto
      G.quad(P(a,32.45,13),P(a,32.45,y1),P(b,32.45,y1),P(b,32.45,13),c); G.quad(P(a,31.8,y1),P(b,31.8,y1),P(b,32.45,y1),P(a,32.45,y1),c); G.quad(P(a,31.8,13),P(a,31.8,y1),P(a,32.45,y1),P(a,32.45,13),c); G.quad(P(b,32.45,13),P(b,32.45,y1),P(b,31.8,y1),P(b,31.8,13),c); }
  G.tipo=0; G.cilindro(mx,35,mz,33.4,1.5,GHI,N);
  /* la cima: terra battuta attorno alla torre ed erbosa verso l'orlo */
  G.tipo=3; G.cilindro(mx,36.5,mz,31.5,1.6,'#8f9a5c',N,22); G.cilindro(mx,38.1,mz,22,1.4,'#8c7d60',N,9);
  G.tipo=2; G.cilindro(mx,38,mz,8,9,BR,28); G.tipo=0; G.cilindro(mx,46.6,mz,8.5,.6,GHI,28);
  G.scatola(mx,47.1,mz,10,4.2,6.2,0,'#e4d6bc'); G.tetto(mx,51.3,mz,10,6.2,2.2,0,TEG,'#e4d6bc',.5); G.tipo=0; [-2.2,2.2].forEach(function(u){ finestra(G,Fr(mx,0,mz+3.1,0),u,48.6,.9,2); });
  /* le sei torri: quattro agli angoli della base, due sui lati est e ovest */
  [[-1,-1],[1,-1],[-1,1],[1,1],[-1,0],[1,0]].forEach(function(p,n){ var x=mx+p[0]*37.8, z=mz+p[1]*37.8, h=n<4?12.5:10, y=13.6;
    G.tipo=2; G.scatola(x,y,z,11,h,11,0,BR); G.tipo=0; G.scatola(x,y+h-.3,z,11.8,.6,11.8,0,GHI);
    [0,PI/2,PI,3*PI/2].forEach(function(ry){ var ox=sin(ry), oz=cos(ry); if((n<4?(p[0]*ox+p[1]*oz):p[0]*ox)<=0) return; [-2,2].forEach(function(u){ finestra(G,Fr(x+ox*5.5,0,z+oz*5.5,ry),u,y+h*.5,1.3,2.4); }); }); });
  /* il coronamento della base: un muretto e 41 merli per lato, passo di 2 m (164) */
  [0,PI/2,PI,3*PI/2].forEach(function(ry){ var F=Fr(mx,0,mz,ry); G.tipo=2; cassa(G,F,-41.6,41.6,13.6,15.2,42.1,43.1,BR); for(i=0;i<41;i++) cassa(G,F,-41.4+2.07*i-.53,-41.4+2.07*i+.53,15.2,16.4,42.14,43.14,'#c39d80'); });
  /* il ponte Elio: impalcato ad archi sulle pile */
  var zb=mz+43, L=90-zb, vani=[{u:3.75,w:6,b:.05,h:7,arco:true}]; for(i=0;zb+12+(i+1)*26<85;i++) vani.push({u:25+i*26,w:17,b:.05,h:8.95,arco:true});
  G.tipo=1; G.pannello([mx-6,zb],[mx-6,90],-1,9,vani,12,[1,0],'#d5c9b0'); [-1,1].forEach(function(s){ G.scatola(mx+s*5.6,9,(zb+90)/2,1,2,90-zb,0,'#c9bca0'); }); for(i=0;zb+12+i*26<85;i++) G.scatola(mx,-1,zb+12+i*26,15,7.4,9,0,'#b8ab90');
  G.tipo=0; }
function leonine(campo){ PL.campo=campo||null; var G=nuovo(95,1), R, i, j;
  DT.terreno(G,{X:1800,z0:-1900,z1:1900,st:12,larga:48,vicino:[-760,720,-420,420],h:terra,col:function(x,z){ var d=dPol(FIUME,x,z); if(d<60+14*chz(x*.021,z*.021,3)) return [.33,.262,.146]; return prateria(x,z); }});
  G.tipo=3; nastro(G,FIUME,104,.5,'#9c8760'); G.tipo=5; nastro(G,FIUME,88,1.1,'#6f8d8a');
  cintaLeonina(G); basilica(G);
  /* l'obelisco, il portico dei pellegrini, Castel Sant'Angelo (già fortezza) e il ponte */
  var o=XZ(-258.3,-101.1); G.tipo=1; G.scatola(o[0],-.5,o[1],8,6,8,0,TRA); G.cilindro(o[0],5.5,o[1],2.4,25,'#b08068',4,1.5); G.cilindro(o[0],30.5,o[1],1.5,3,'#b08068',4,.05);
  var z0=XZ(-259,-108)[1]; for(i=0;i<23;i++){ var x=-105+i*36; if(x>690) break; G.tipo=0; G.scatola(x+18,-.3,z0-1,35,7,7,0,'#d5c3a0'); G.tetto(x+18,6.7,z0-1,35.2,8,2.4,0,'#c08766','#d5c3a0',.6); for(j=0;j<6;j++){ G.tipo=0; G.scatola(x+3+j*6,0,z0+2.7,2.6,4.6,.6,0,'#5a463a'); } }
  var m=XZ(-156.97,-118), mx=m[0], mz=m[1];
  castello(G,mx,mz);
  /* case del Borgo (scholae: schema) in file lungo i vicoli, la città di là dal fiume, orti, vigne, boschi sul colle */
  R=G.R=PL.dado(96); var pz=XZ(-259,-108), q0=PL.quota; PL.quota=terra;
  function libero(x,z,d){ return dPol(FIUME,x,z)>76&&dPol(LEO,x,z)>d&&!(x>pz[0]-95&&x<pz[0]+150&&abs(z-pz[1])<62)&&!(abs(z-pz[1])<17&&x<710&&x>pz[0])&&hyp(x-mx,z-mz)>72&&hyp(x+256,z-36)>20&&hyp(x+284.5,z-28)>18; }
  function dentro(x,z,d){ return dentroL(x,z)&&libero(x,z,d); }
  [[[-90,z0+30],[180,z0+36],[430,z0+34],[640,z0+30]],[[-100,z0-31],[190,z0-34],[430,z0-32],[660,z0-34]],[[-60,z0+86],[150,z0+92],[380,z0+88],[560,z0+80]],[[20,z0-78],[260,z0-80],[470,z0-74],[610,z0-70]],[[170,z0+132],[420,z0+128]],[[-330,z0+70],[-200,z0+92],[-90,z0+96]],[[-300,z0-66],[-170,z0-88],[-60,z0-92]],[[90,z0-20],[96,z0-120]],[[330,z0+20],[336,z0+150]]].forEach(function(P,k,A){ G.vie=A; vicolo(G,P,[-1,1],9,dentro,{vuoti:.2}); });
  /* Roma di là dal fiume: gruppi di case fra orti, com'era una città che si era ristretta (schema) */
  function rom(x,z,d){ if(dentroL(x,z)||!libero(x,z,30)) return false; var fx=null, k; for(k=0;k+1<FIUME.length;k++){ var a=FIUME[k], b=FIUME[k+1]; if(a[1]<=z&&b[1]>z) fx=a[0]+(b[0]-a[0])*(z-a[1])/(b[1]-a[1]); } return fx==null?x>1200:x>fx+60; }
  [[[790,60],[960,170],[1200,250],[1500,300]],[[700,190],[900,300],[1130,420],[1400,520]],[[660,330],[820,470],[1010,640],[1180,800]],[[930,40],[900,220],[860,400],[850,600]],[[1130,60],[1100,280],[1040,520],[1010,760]],[[1330,120],[1310,330],[1260,560],[1230,800]],[[1000,-60],[1240,-20],[1500,40]],[[760,420],[960,360],[1130,300],[1330,240]],[[800,640],[1000,560],[1200,480]]].forEach(function(P,k,A){ G.vie=A; vicolo(G,P,[-1,1],9,rom,{vuoti:.18,h:7,w:3}); }); G.vie=null;
  /* campagna: poderi in piano, boschi sui pendii */
  function rip(x,z){ return abs(terra(x+12,z)-terra(x-12,z))+abs(terra(x,z+12)-terra(x,z-12)); }
  /* strade che escono dalle tre aperture (direzioni: schema) */
  var VIE=[[XZ(-233.3,-122.2),[40,-330],[150,-560],[190,-1000]],[XZ(-170,-121.3),[640,-300],[560,-520],[520,-1000]],[XZ(-196.5,-85.6),[350,330],[190,620],[60,1000]],[[190,620],[-260,560],[-700,640],[-1100,600]],[[40,-330],[-330,-420],[-700,-380],[-1100,-520]]];
  VIE.forEach(function(P){ vicolo(G,P,[],0,function(){ return false; },{w:2.6,col:'#bda680'}); });
  function via(x,z){ return VIE.some(function(P){ return dPol(P,x,z)<9; }); }
  function no(x,z){ return dPol(LEO,x,z)<24||dPol(FIUME,x,z)<88||(dentroL(x,z)&&!libero(x,z,24))||rip(x,z)>7||hyp(x-mx,z-mz)<84||via(x,z)||presa(G,x,z,7); }
  /* poderi a isole: ogni isola ha la sua direzione; una su tre e' bosco o pascolo */
  var ISO=[]; for(i=0;i<74;i++) ISO.push({x:-1050+R()*2350,z:-1000+R()*1950,a:(R()-.5)*1.5,t:R()});
  function isola(x,z){ var d=1e18, b=0, k; for(k=0;k<ISO.length;k++){ var u=ISO[k].x-x, v=ISO[k].z-z, e=u*u+v*v; if(e<d){ d=e; b=k; } } return ISO[b]; }
  ISO.forEach(function(I){ var u, v, w6, d6, k=cos(I.a), l=sin(I.a); if(I.t<.34) return; for(v=-230;v<230;v+=d6+3+(R()<.15?6:0)){ d6=20+R()*13; for(u=-230-R()*20;u<230;u+=w6+3){ w6=20+R()*44; var c6=I.x+(u+w6/2)*k+(v+d6/2)*l, e6=I.z-(u+w6/2)*l+(v+d6/2)*k; if(!visto2(c6,e6)) continue; if([[0,0],[-.5,-.5],[.5,-.5],[-.5,.5],[.5,.5],[0,.5],[0,-.5]].some(function(q){ var X=c6+q[0]*w6*k+q[1]*d6*l, Z=e6-q[0]*w6*l+q[1]*d6*k; return isola(X,Z)!==I||no(X,Z); })) continue; if(R()<.10){ if(R()<.6) alberoL(G,c6,e6,8+R()*5,'leccio'); continue; } campoL(G,c6,e6,w6,d6,I.a); bordo(G,c6,e6,w6,d6,I.a); } } });
  for(i=0;i<30000;i++){ var x5=-1050+R()*2350, z5=-1000+R()*1950, p5=R(), q5=R(); if(!visto2(x5,z5)||dPol(LEO,x5,z5)<15||dPol(FIUME,x5,z5)<62||hyp(x5-mx,z5-mz)<70||via(x5,z5)||presa(G,x5,z5,2)||(dentroL(x5,z5)&&!libero(x5,z5,15))) continue; var I5=isola(x5,z5), den=rip(x5,z5)>7?.5:I5.t<.2?.55*(.12+.88*sfu(-.5,.7,sin(x5*.031)+sin(z5*.037+x5*.012))):I5.t<.34?.055:.02; if(dentroL(x5,z5)) den=x5<pz[0]-60?.075:.035; if(p5>den) continue; alberoL(G,x5,z5,8+R()*6,q5<.10?'cipresso':q5<.24?'pino':q5<.4?'olivo':'leccio'); }
  for(i=0;i+1<FIUME.length;i++){ var fa=FIUME[i], fb=FIUME[i+1], fl=hyp(fb[0]-fa[0],fb[1]-fa[1]), fn=Math.round(fl/7); for(j=0;j<fn;j++) [-1,1].forEach(function(q){ if(R()<.45) return; var t=(j+R())/fn, r=53+R()*15, X=fa[0]+(fb[0]-fa[0])*t-(fb[1]-fa[1])/fl*q*r, Z=fa[1]+(fb[1]-fa[1])*t+(fb[0]-fa[0])/fl*q*r; if(!visto2(X,Z)||dPol(FIUME,X,Z)<51||hyp(X-mx,Z-mz)<75||dPol(LEO,X,Z)<12||presa(G,X,Z,2)||(X>mx-22&&X<mx+22)) return; if(R()<.5) alberoL(G,X,Z,6+R()*5,'leccio'); else { G.tipo=3; massa(G,X,terra(X,Z)+.8,Z,1.8+R()*1.6,1.4+R(),scegli(G,['#5d7240','#6a7f49','#76853f'])); } }); }
  PL.quota=q0; PL.campo=null; return G; }
Q.leonine=function(){ var v={cx:32,cz:0,w:1720,y:0,el:42,D:6000}; return K.fine(leonine({v:v,r:900/1350,yaw:-.2,piv:[0,0]}),v,1350,900,-.2,[0,0]); };
Q.leonine_v=function(){ var v={cx:0,cz:0,w:1150,y:0,el:52,D:6000}; return K.fine(leonine({v:v,r:1100/900,yaw:-1.12,piv:[0,0]}),v,900,1100,-1.12,[0,0]); };
Q.leonine_q=function(){ var v={cx:65,cz:-62,w:1355,y:0,el:42,D:6000}; return K.fine(leonine({v:v,r:976/1350,yaw:-.82,piv:[0,0]}),v,1350,976,-.82,[0,0]); };      // telefono in piedi, riquadro largo: la cinta in diagonale, intera
Q.porte_q=function(){ var v={cx:412,cz:208,w:855,y:0,el:42,D:6000}; return K.fine(leonine({v:v,r:976/1350,yaw:-.82,piv:[0,0]}),v,1350,976,-.82,[0,0]); };      // telefono in piedi, riquadro largo: le tre aperture da vicino
Q.leonina_q=function(){ var v={cx:69,cz:-28,w:1174,y:0,el:46,D:6000}; return K.fine(leonine({v:v,r:.95,yaw:-1.00,piv:[0,0]}),v,1200,1140,-1.00,[0,0]); };      // quasi quadrata: «Il trionfo del Cristianesimo» sul telefono
})();
