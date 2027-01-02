/* «Le mura di Roma»: modello 3D (solo geometria) per le tavole in Blender. Misure in metri, x a destra, y in alto, z verso chi guarda (di norma la faccia esterna del muro). Fonti e schemi: src/testi/dossier/mura-blender.md */
(function(){
var S=PL.Solidi, dado=PL.dado, T=THREE, PI=Math.PI, sin=Math.sin, cos=Math.cos, max=Math.max, min=Math.min, hyp=Math.hypot, Q={};
PL.dritto=true;
/* ---- colori: mattoni come la tavola di oggi (js/infografiche.js, trama laterizi, dal modello js/mura.js) ---- */
var MATT=['#b1896a','#b48b6b','#af8465','#b08567','#ac8163','#b1896a'], NUC='#ab9983', GHI='#c39d80', TRA='#e3d6b9', MAR='#eee9dc', BUIO='#43302a', SELCE=['#7a766f','#6d6963','#86817a'], LEGNO=['#8a5f3c','#9a6e48','#7d5535'], TEG=PL.det?'#a0644a':'#b8623c';
var MURO_ALTO_APPIA=true;      // appia1 e appia2: muro ai lati già rialzato (il modello segue Massenzio, quadro 5); false = muro basso in tutte e tre
var DT=PL.det;      // 30 dicembre 2026: case, alberi, terreno e particolari dei muri dalla cassetta comune (dettagli.js)
function scegli(G,L){ return L[(G.R()*L.length)|0]; }
function nuovo(seme,scala){ var G=new S(); G.R=dado(seme); PL.scala=scala||.34; return G; }
/* ---- cornice di riferimento: u lungo la faccia, v in alto, d in fuori (verso chi guarda) ---- */
function Fr(ox,oy,oz,ry){ var c=cos(ry||0), s=sin(ry||0); var f=function(u,v,d){ return [ox+u*c+d*s,oy+v,oz-u*s+d*c]; }; f.ox=ox; f.oy=oy; f.oz=oz; f.ry=ry||0; return f; }
/* prisma: poligono nel piano (u,v), in senso antiorario visto da davanti, da d0 a d1 */
function prisma(G,F,pts,d0,d1,col){ var n=pts.length, i, a, b;
  for(i=1;i<n-1;i++) G.tri(F(pts[0][0],pts[0][1],d1),F(pts[i][0],pts[i][1],d1),F(pts[i+1][0],pts[i+1][1],d1),col);
  for(i=0;i<n;i++){ a=pts[i]; b=pts[(i+1)%n]; G.quad(F(a[0],a[1],d0),F(b[0],b[1],d0),F(b[0],b[1],d1),F(a[0],a[1],d1),col); } }
function cassa(G,F,u0,u1,v0,v1,d0,d1,col){ prisma(G,F,[[u0,v0],[u1,v0],[u1,v1],[u0,v1]],d0,d1,col); G.quad(F(u1,v0,d0),F(u0,v0,d0),F(u0,v1,d0),F(u1,v1,d0),col); }
/* ghiera di conci attorno a un arco: centro (u,v), raggio r, larghezza g */
function ghiera(G,F,u,v,r,g,d,col,n){ var i,t=G.tipo; n=n||Math.max(7,Math.round(r*5)|1); G.tipo=0;
  for(i=0;i<n;i++){ var a=PI*i/n, b=PI*(i+1)/n-.012, c=G.tono(col,i%2?.1:.22); prisma(G,F,[[u+r*cos(a),v+r*sin(a)],[u+(r+g)*cos(a),v+(r+g)*sin(a)],[u+(r+g)*cos(b),v+(r+g)*sin(b)],[u+r*cos(b),v+r*sin(b)]],d-.06,d+.1+(i%2)*.012,c); }
  G.tipo=t; }
/* finestra ad arco finta: vano scuro 5 cm in fuori, ghiera e davanzale */
function finestra(G,F,u,v,w,h,o){ o=o||{}; var r=w/2, yc=v+h-r, i, pts=[[u-r,v],[u+r,v]], t=G.tipo; G.tipo=0;
  for(i=0;i<=8;i++) pts.push([u+r*cos(PI*i/8),yc+r*sin(PI*i/8)]);
  prisma(G,F,pts,-.3,.05,o.buio||BUIO);
  ghiera(G,F,u,yc,r,o.g||min(.3,w*.28),.02,o.col||GHI,7); G.tipo=0;
  cassa(G,F,u-r-.12,u+r+.12,v-.14,v,-.2,.18,o.dav||TRA);
  cassa(G,F,u-r-(o.g||.2),u-r,v,yc,-.2,.09,o.st||G.tono(GHI,.1)); cassa(G,F,u+r,u+r+(o.g||.2),v,yc,-.2,.09,o.st||G.tono(GHI,.1)); G.tipo=t; }
/* feritoia: taglio stretto con stipiti di pietra */
function feritoia(G,F,u,v,h){ var t=G.tipo; G.tipo=0; h=h||1.3; cassa(G,F,u-.11,u+.11,v,v+h,-.2,.045,BUIO); cassa(G,F,u-.27,u-.11,v,v+h,-.2,.1,GHI); cassa(G,F,u+.11,u+.27,v,v+h,-.2,.1,GHI); cassa(G,F,u-.34,u+.34,v+h,v+h+.18,-.2,.14,TRA); cassa(G,F,u-.34,u+.34,v-.14,v,-.2,.14,TRA); G.tipo=t; }
/* un merlo col suo coronamento; ala: muretto sul lato sinistro di chi difende (+u), verso la città */
function merlo(G,F,u,v,w,o){ o=o||{}; var h=(o.h||1.15)*(G.R()<.16?.62+G.R()*.25:.96+G.R()*.06), sp=o.sp||.55, t=G.tipo; G.tipo=2; var c=scegli(G,MATT);
  cassa(G,F,u-w/2,u+w/2,v,v+h,-sp,0,c); G.tipo=0; cassa(G,F,u-w/2-.06,u+w/2+.06,v+h,v+h+.14,-sp-.06,.07,G.tono(GHI,.12));
  if(o.ala){ G.tipo=2; cassa(G,F,u+w/2-.42,u+w/2,v,v+h,-sp-1.05,-sp,o.alacol||'#bf9a78'); G.tipo=0; cassa(G,F,u+w/2-.48,u+w/2+.06,v+h,v+h+.14,-sp-1.11,-sp-.06,GHI); }
  G.tipo=t; }
function merlatura(G,F,u0,u1,v,o){ o=o||{}; var passo=o.passo||2.1, n=max(1,Math.round((u1-u0)/passo)), p=(u1-u0)/n, i; for(i=0;i<n;i++) if(!o.salta||!o.salta(i)) merlo(G,F,u0+p*(i+.5),v,o.w||p*.56,o); }
/* un tratto di muro pieno lungo x: faccia esterna a z=zf, spessore th */
function muro(G,x0,x1,zf,h,o){ o=o||{}; var th=o.th||3.66, F=Fr(0,0,zf,0), t=G.tipo, x, n=max(1,Math.round((x1-x0)/9)), w=(x1-x0)/n, i;
  G.tipo=2; for(i=0;i<n;i++){ var c=scegli(G,MATT); cassa(G,F,x0+i*w,x0+(i+1)*w,o.y0==null?-.4:o.y0,h,-th,0,c); }      // o.y0: il pezzo di muro sopra un vano, senza piede
  G.tipo=0; cassa(G,F,x0,x1,h,h+.28,-th-.14,.14,GHI);
  if(o.y0==null) cassa(G,F,x0,x1,-.4,.45,-.1,.12,'#9b7a62');
  if(o.merli!==false){ G.tipo=2; cassa(G,F,x0,x1,h+.28,h+.95,-.5,-.02,scegli(G,MATT)); merlatura(G,F,x0,x1,h+.95,{ala:o.ala,h:o.mh||1.1,passo:o.passo,salta:o.salta}); G.tipo=2; cassa(G,F,x0,x1,h+.28,h+.75,-th+.02,-th+.4,scegli(G,MATT)); }
  if(o.fer) for(x=x0+2.2;x<x1-1.5;x+=4.29) feritoia(G,F,x,o.fer,o.fh||1.7);
  if(o.corso) { G.tipo=0; o.corso.forEach(function(v){ cassa(G,F,x0,x1,v,v+.16,-.15,.07,G.tono(GHI,.1)); }); }
  var a0=max(x0,-46), a1=min(x1,46), fz=[]; if(o.fer) for(x=x0+2.2;x<x1-1.5;x+=4.29) fz.push(x);
  if(a1-a0>3&&o.y0==null){ DT.segni(G,DT.faccia(G,0,zf,0,0,0),a0,a1,.5,h-.2,{seme:o.seme||Math.round(a0*3+h*7)+40,libero:function(u,v){ return !(o.fer&&v>o.fer-.5&&v<o.fer+2.3&&fz.some(function(q){ return Math.abs(q-u)<.75; }))&&!(o.corso||[]).some(function(c){ return Math.abs(c+.08-v)<.22; })&&!(o.libero&&!o.libero(u,v)); }}); DT.piede(G,a0,a1,zf+.12,{n:1.1}); }
  G.tipo=t; }
/* torre quadrata che sporge: centro x, fronte z=zf+sporto */
function torreQ(G,x,zf,h,o){ o=o||{}; var w=o.w||7.6, p=o.p||3.35, t=G.tipo, F=Fr(x,0,zf+p,0), c=scegli(G,MATT);
  G.tipo=2; cassa(G,F,-w/2,w/2,-.4,h,-p-1.2,0,c);
  G.tipo=0; [h*.985-(o.sotto||0),o.fascia].forEach(function(v){ if(v) cassa(G,F,-w/2-.15,w/2+.15,v,v+.3,-p-1.35,.15,GHI); }); cassa(G,F,-w/2-.1,w/2+.1,-.4,.5,-.4,.14,'#9b7a62');
  if(o.tetto){ G.tipo=4; var y=h+.3, a=[x-w/2-.5,y,zf+p+.5], b=[x+w/2+.5,y,zf+p+.5], cc=[x+w/2+.5,y,zf-1.7], d=[x-w/2-.5,y,zf-1.7], v=[x,y+(o.th||2.6),zf+(p-1.2)/2]; G.tri(a,b,v,TEG).tri(b,cc,v,TEG).tri(cc,d,v,TEG).tri(d,a,v,TEG); }
  else { var yy=h+.3; merlatura(G,F,-w/2,w/2,yy,{passo:1.9,h:1});
    [-1,1].forEach(function(k){ merlatura(G,Fr(x+k*w/2,0,zf+p/2-.3,k*PI/2),-p/2,p/2-.2,yy,{passo:1.9,h:1}); }); }
  (o.fin||[]).forEach(function(v){ (o.u||[-1.7,1.7]).forEach(function(u){ finestra(G,F,u,v,o.fw||.85,o.fh||1.6); });
    [-1,1].forEach(function(k){ finestra(G,Fr(x+k*w/2,0,zf+p/2,k*PI/2),0,v,.75,1.5); }); });
  if(Math.abs(x)<46){ var lib=function(us){ return function(u,v){ return !(o.fin||[]).some(function(f){ return v>f-.5&&v<f+2.3&&us.some(function(q){ return Math.abs(q-u)<1.0; }); }); }; }; DT.segni(G,DT.faccia(G,x,zf+p,0,0,0),-w/2+.1,w/2-.1,.5,h-.5,{seme:Math.round(x*5+h)+90,libero:lib(o.u||[-1.7,1.7])}); [-1,1].forEach(function(k){ DT.segni(G,DT.faccia(G,x+k*w/2,zf+p/2,k*PI/2,0,0),-p/2+.1,p/2-.1,.5,h-.5,{seme:Math.round(x*5+h)+92+k,rappezzi:.6,libero:lib([0])}); }); DT.piede(G,x-w/2,x+w/2,zf+p+.12,{n:1.5}); }
  G.tipo=t; }
/* torre a fronte tonda: raggio r, centro a z=cz, arco da -a ad a attorno alla fronte */
function torreT(G,x,cz,r,y0,y1,o){ o=o||{}; var a=o.a||PI/2, n=o.n||36, i, t=G.tipo, c=o.col||scegli(G,MATT);
  function P(q,y,rr){ return [x+rr*sin(q),y,cz+rr*cos(q)]; }
  var zA=cz+min(0,r*cos(a));      // oltre il mezzo giro il tamburo si chiude sulla corda
  function anello(yb,yt,rr,col,tp){ G.tipo=tp; for(var i=0;i<n;i++){ var q=-a+2*a*i/n, w=-a+2*a*(i+1)/n; G.quad(P(q,yb,rr),P(w,yb,rr),P(w,yt,rr),P(q,yt,rr),col); G.quad(P(q,yt,r-.3),P(q,yt,rr),P(w,yt,rr),P(w,yt,r-.3),col); G.quad(P(q,yb,rr),P(q,yb,r-.3),P(w,yb,r-.3),P(w,yb,rr),col); G.tri([x,yt,zA],P(q,yt,r-.3),P(w,yt,r-.3),col); }
    G.quad(P(-a,yb,rr),P(-a,yt,rr),[x,yt,zA],[x,yb,zA],col).quad(P(a,yt,rr),P(a,yb,rr),[x,yb,zA],[x,yt,zA],col); }
  anello(y0,y1,r,c,2);
  if(o.gronda!==false) anello(y1-.05,y1+.3,r+.22,o.gronda||GHI,0); if(y0<=0) anello(y0-.1,y0+.5,r+.12,'#9b7a62',0);
  (o.fasce||[]).forEach(function(f){ anello(f[0],f[0]+f[1],r+.1,TRA,1); });
  (o.corsi||[]).forEach(function(v){ anello(v,v+.18,r+.09,G.tono(GHI,.1),0); });
  if(o.merli!==false){ var m=max(3,Math.round(2*a*r/1.9)); for(i=0;i<m;i++){ var q=-a+2*a*(i+.5)/m, p=P(q,0,r); merlo(G,Fr(p[0],0,p[2],q),0,y1+.3,1.05,{h:1,sp:.45}); } }
  (o.fin||[]).forEach(function(v){ var k=o.nf||3, j; for(j=0;j<k;j++){ var q=(j-(k-1)/2)*(o.da||.6), p=P(q,0,r+.01); finestra(G,Fr(p[0],0,p[2],q),0,v,o.fw||.8,o.fh||1.5,{g:.18}); } });
  var RT=dado(Math.round(x*7+y0*3)+77), yv, kk; if(!o.pietra) for(yv=y0+1.2,kk=0;yv<y1-.5;yv+=1.45+RT()*.1,kk++){ if((o.fin||[]).some(function(v){ return yv>v-.35&&yv<v+(o.fh||1.5)+.35; })||(o.corsi||[]).some(function(v){ return Math.abs(v+.09-yv)<.24; })||(o.fasce||[]).some(function(f){ return yv>f[0]-.15&&yv<f[0]+f[1]+.15; })) continue; for(var qa=-a+.12+(kk%2)*.22;qa<a-.08;qa+=1.75/r*(.85+RT()*.3)) if(RT()<.82){ var pb=P(qa,0,r+.004); DT.faccia(G,pb[0],pb[2],qa,0,0)(0,yv,-.045,.13,.13,.10,'#33261f',0); } }
  if(!o.pietra) for(yv=y0+1.9;yv<y1-.4;yv+=1.7+RT()*.4){ if((o.fin||[]).some(function(v){ return yv>v-.3&&yv<v+(o.fh||1.5)+.3; })) continue; for(var qe=-a+.05;qe<a-.1;qe+=.62/r){ if(RT()<.7){ var pe=P(qe+.3/r,0,r+.004); DT.faccia(G,pe[0],pe[2],qe+.3/r,0,0)(0,yv,-.02,.60,.06,.05,G.tono('#c79a76',.10),0); } } }
  G.tipo=t; }
/* torre di porta intera: fronte tonda e, dietro, un corpo diritto verso la città alto uguale, col parapetto e i merli tutt'attorno (porta San Sebastiano com'è oggi; fasi 1 e 2 disegnate da Coarelli).
   zr: fondo verso la città; yb: da dove parte il corpo diritto; lw: mezza larghezza del corpo; porte:[[lato,quota]] sul cammino di ronda; ala: merli col muretto */
function torreD(G,x,cz,r,y0,y1,o){ var a=o.a||PI/2, lw=o.lw||r, z1=cz+min(0,r*cos(a))+.12, zr=o.zr, yb=o.yb==null?-.4:o.yb, t=G.tipo, c=o.col||scegli(G,MATT), PA=.62, i, k, oo={}; for(k in o) oo[k]=o[k];
  oo.merli=false; oo.gronda=false; oo.col=c; torreT(G,x,cz,r,y0,y1,oo);
  var F0=Fr(x,0,z1,0), L=z1-zr; G.tipo=2; cassa(G,F0,-lw,lw,yb,y1,-L,0,c);
  G.tipo=0; (o.corsi||[]).forEach(function(v){ if(v>yb) cassa(G,F0,-lw-.09,lw+.09,v,v+.18,-L-.09,-.02,G.tono(GHI,.1)); });
  var PAV='#b08f76', n=36, P=function(q,y,rr){ return [x+rr*sin(q),y,cz+rr*cos(q)]; }; G.tipo=17;      // il piano della terrazza, di cocciopesto
  for(i=0;i<n;i++){ var q=-a+2*a*i/n, w=-a+2*a*(i+1)/n; G.tri([x,y1+.03,z1-.12],P(q,y1+.03,r-.4),P(w,y1+.03,r-.4),PAV); } cassa(G,F0,-lw+.4,lw-.4,y1,y1+.03,-L+.4,.0,PAV);
  G.tipo=2; for(i=0;i<n;i++){ var q1=-a+2*a*i/n, w1=-a+2*a*(i+1)/n, yt=y1+PA; G.quad(P(q1,y1,r),P(w1,y1,r),P(w1,yt,r),P(q1,yt,r),c).quad(P(q1,yt,r-.45),P(q1,yt,r),P(w1,yt,r),P(w1,yt,r-.45),c).quad(P(w1,y1,r-.45),P(q1,y1,r-.45),P(q1,yt,r-.45),P(w1,yt,r-.45),c); }
  cassa(G,F0,-lw,lw,y1,y1+PA,-L,-L+.45,c); [-1,1].forEach(function(s){ cassa(G,F0,s<0?-lw:lw-.45,s<0?-lw+.45:lw,y1,y1+PA,-L+.45,0,c); });
  if(lw-r*sin(min(a,PI/2))>-.5&&a>PI/2) [-1,1].forEach(function(s){ var e=r*sin(a)-.3; cassa(G,F0,s<0?-lw:e,s<0?-e:lw,y1,y1+PA,-.45,0,c); });      // la spalla fra il corpo e il tamburo
  var mo={h:o.mh||1.1,sp:.45,ala:o.ala,alacol:o.alacol}, m=max(5,Math.round(2*a*r/1.95)); for(i=0;i<m;i++){ var qm=-a+2*a*(i+.5)/m, pm=P(qm,0,r); merlo(G,Fr(pm[0],0,pm[2],qm),0,y1+PA,1.02,mo); }
  var ms={h:mo.h,sp:.45,passo:1.95,w:1.02}; merlatura(G,Fr(x,0,zr,PI),-lw,lw,y1+PA,ms); [-1,1].forEach(function(s){ merlatura(G,Fr(x+s*lw,0,(z1+zr)/2,s*PI/2),-L/2+.55,L/2,y1+PA,ms); });
  (o.porte||[]).forEach(function(p){ finestra(G,Fr(x+p[0]*lw,0,(z1+zr)/2+(p[2]||0),p[0]*PI/2),0,p[1],1.15,2.2,{g:.3}); });
  [-1,1].forEach(function(s){ DT.segni(G,DT.faccia(G,x+s*lw,(z1+zr)/2,s*PI/2,0,0),-L/2+.2,L/2-.2,max(.5,yb+.5),y1-.3,{seme:Math.round(x*3+y1)+120+s,rappezzi:1.4,libero:function(u,v){ return !(o.porte||[]).some(function(p){ return p[0]===s&&v>p[1]-.5&&v<p[1]+2.9&&Math.abs(u-(-s*(p[2]||0)))<1.3; }); }}); });
  G.tipo=t; }
/* muro con fornici passanti: x0..x1, faccia a zf, profondità sp */
function fronte(G,x0,x1,zf,y0,y1,vani,sp,col,tipo){ var t=G.tipo; G.tipo=tipo; G.pannello([x0,zf],[x1,zf],y0,y1,vani.map(function(v){ return {u:v.x-x0,w:v.w,b:v.b==null?-y0+.02:v.b,h:v.h,arco:v.arco!==false}; }),sp,[0,-1],col); G.tipo=t; }
/* ---- terreno, strada, verde, case ---- */
var ERBA=['#8f9a5c','#9aa064','#a6a46c','#878f52','#b0a677'], TERRA=['#bfa67c','#c6ae86','#b39a70'];
function rumore(x,z){ return sin(x*.071+z*.043)+sin(x*.029-z*.087+2)+.6*sin(x*.19+z*.161); }
function suolo(G,o){ o=o||{}; DT.terreno(G,{X:o.X||150,z0:o.z0||-170,z1:o.z1||90,h:o.h,col:o.col,vicino:o.vicino,st:.9,larga:4.5}); }
function strada(G,cx,w,z0,z1,y){ var z=z0, t=G.tipo; y=y||0; G.tipo=3; G.quad([cx-w/2-.7,y+.03,z1],[cx+w/2+.7,y+.03,z1],[cx+w/2+.7,y+.03,z0],[cx-w/2-.7,y+.03,z0],'#a89272'); G.tipo=0;
  while(z<z1){ var d=.8+G.R()*.35, x=cx-w/2; while(x<cx+w/2-.05){ var l=min(.7+G.R()*.75,cx+w/2-x); if(cx+w/2-x-l<.35) l=cx+w/2-x;
      var j=function(){ return (G.R()-.5)*.2; }, F=Fr(0,y,0,0), p=[[x+.04,z+.04+j()],[x+l/2,z+j()*.5+.03],[x+l-.04,z+.04+j()],[x+l-.04+j()*.4,z+d/2],[x+l-.05,z+d-.04+j()],[x+.05,z+d-.04+j()]], h=.1+G.R()*.05, c=G.tono(scegli(G,SELCE),.08), i;
      for(i=0;i<6;i++){ var a=p[i], b=p[(i+1)%6]; G.tri([x+l/2,y+h+.02,z+d/2],[b[0],y+h,b[1]],[a[0],y+h,a[1]],c); G.quad([a[0],y,a[1]],[a[0],y+h,a[1]],[b[0],y+h,b[1]],[b[0],y,b[1]],c); } x+=l; } z+=d; }
  [-1,1].forEach(function(k){ for(var z=z0;z<z1;z+=1.6) G.scatola(cx+k*(w/2+.25),y-.05,z+.8,.42,.32,1.52,0,G.tono('#b8ac93',.14)); }); G.tipo=t; }
function ciuffo(){}      // l'erba la semina la resa, filo per filo (erba3d.py)
function sasso(G,x,y,z,rx,ry,rz,col,det){ var g=new T.IcosahedronGeometry(1,det||0), P=g.attributes.position, seme=G.R()*40, i; for(i=0;i<P.count;i++){ var a=P.getX(i), b=P.getY(i), c=P.getZ(i), f=1+.28*sin(a*5.1+seme)*sin(b*4.3+seme*2)+.18*sin(c*6.7+seme); P.setXYZ(i,a*f,b*f,c*f); } g.computeVertexNormals();
  var m=new T.Matrix4().makeRotationFromEuler(new T.Euler((G.R()-.5)*.8,G.R()*6.28,(G.R()-.5)*.8)); m.premultiply(new T.Matrix4().makeScale(rx,ry,rz)); m.setPosition(x,y,z); G.geo(g,m,col); }
function cespuglio(G,x,y,z,s){ DT.cespuglio(G,x,y,z,s*1.1,1+(G.R()*9999|0)); }
function pino(G,x,y,z,h){ DT.albero(G,x,y,z,h*1.15,G.R()<.55?'pino':'leccio',1+(G.R()*9999|0)); }
function cipresso(G,x,y,z,h){ DT.albero(G,x,y,z,h*1.1,'cipresso',1+(G.R()*9999|0)); }
function casa(G,x,y,z,sx,sz,h,ry){ (G.case=G.case||[]).push([x,z,Math.max(sx,sz)*.5+.4]); DT.casa(G,{x:x,y:y,z:z,sx:sx,sz:sz,h:h,ry:ry,seme:1+(G.R()*9999|0),lod:Math.abs(z)>75?1:0}); }
function verde(G,n,x0,x1,z0,z1,libero,h){ var i; h=h||function(){ return 0; }; for(i=0;i<n;i++){ var x=x0+G.R()*(x1-x0), z=z0+G.R()*(z1-z0); if(libero&&libero(x,z)) continue; var q=G.R(); if(q<.86) ciuffo(G,x,h(x,z),z,.3+G.R()*.3); else cespuglio(G,x,h(x,z),z,.5+G.R()*.6); } }
function campi(G,x0,x1,z0,z1,seme,evita){ DT.poderi(G,x0,x1,z0,z1,seme,function(x,z){ return (evita&&evita(x,z))||(G.case||[]).some(function(c){ return Math.hypot(c[0]-x,c[1]-z)<c[2]; }); }); }
/* ---- chiusura di una scena ---- */
function fine(G,vista,L,A,yaw,piv){ var m=G.maglia(PL.materia()), g=new T.Group(); g.add(m); if(yaw){ var p=piv||[0,0]; m.position.set(-p[0],0,-p[1]); var h=new T.Group(); h.add(m); h.rotation.y=yaw; h.position.set(p[0],0,p[1]); g.add(h); } return {gruppo:g,vista:vista,opzioni:{},L:L,A:A}; }
function coppia(nome,costr,vo,vv,yaw,piv){ function con(v,r){ PL.campo={v:v,r:r,yaw:yaw,piv:piv}; var G=costr(); PL.campo=null; return G; } Q[nome]=function(){ return fine(con(vo,900/1350),vo,1350,900,yaw,piv); }; Q[nome+'_v']=function(){ return fine(con(vv,1100/900),vv,900,1100,yaw,piv); }; }
PL.muraKit={fine:fine,Q:Q,S:S,dado:dado,MATT:MATT,NUC:NUC,GHI:GHI,TRA:TRA,MAR:MAR,BUIO:BUIO,LEGNO:LEGNO,TEG:TEG,scegli:scegli,nuovo:nuovo,Fr:Fr,prisma:prisma,cassa:cassa,ghiera:ghiera,finestra:finestra,feritoia:feritoia,merlo:merlo,merlatura:merlatura,muro:muro,torreQ:torreQ,torreT:torreT,torreD:torreD,fronte:fronte,suolo:suolo,strada:strada,ciuffo:ciuffo,sasso:sasso,cespuglio:cespuglio,pino:pino,cipresso:cipresso,casa:casa,campi:campi,verde:verde,coppia:coppia};
/* ================= porta Appia ================= */
function sfondoAppia(G){
  suolo(G,{X:150,z0:-170,z1:80,col:function(x,z){ if(z>3&&z<9&&Math.abs(x)<22) return '#bfa57d'; if(z<-3&&z>-22&&Math.abs(x)<60) return '#c0a880'; return null; }});
  strada(G,0,4.1,-95,-9,0); strada(G,0,10.4,-9,11,0); strada(G,0,4.1,11,70,0);      // lo slargo davanti ai due fornici di Aureliano (schema), uguale in tutte le scene
  var R=dado(31), i; for(i=0;i<46;i++){ var k=R()<.5?-1:1, x=k*(12+R()*62), z=-16-R()*78; casa(G,x,0,z,6+R()*7,5+R()*4,3.4+R()*3.4,(R()-.5)*.5); }
  for(i=0;i<34;i++){ var x2=(R()<.5?-1:1)*(8+R()*90), z2=-22-R()*100; if(i%3) pino(G,x2,0,z2,7+R()*4); else cipresso(G,x2,0,z2,7+R()*4); }
  [[-34,17,9],[-41,30,7],[37,24,8],[31,38,10],[-23,42,6]].forEach(function(a){ cipresso(G,a[0],0,a[1],a[2]); });
  campi(G,-46,46,-78,-11,33,function(x,z){ return Math.abs(x)<5.4; }); campi(G,-46,46,13,46,34,function(x,z){ return Math.abs(x)<4.4||z<14||Math.abs(x)<14&&z<30; });
  verde(G,900,-70,70,2.5,55,function(x,z){ return Math.abs(x)<4||(Math.abs(x)<17&&z<6); });
  [[-22,7],[-31,5],[19,6.5],[27,12],[46,6],[-48,9]].forEach(function(a){ cespuglio(G,a[0],0,a[1],1); });
  [[9,20,1.7],[-10,26,2.2]].forEach(function(a){ G.tipo=1; G.scatola(a[0],-.1,a[1],a[2],.5,a[2]*.8,.1,'#cfc5b0'); G.scatola(a[0],.4,a[1],a[2]*.75,1.5,a[2]*.6,.1,'#d8cfba'); G.scatola(a[0],1.9,a[1],a[2]*.9,.3,a[2]*.75,.1,'#cfc5b0'); });
}
function latiAppia(G,alto,contraff){
  [-1,1].forEach(function(k){ var x0=k<0?-90:14, x1=k<0?-14:90, xt=k*40;
    if(!alto){ muro(G,x0,x1,0,6.1,{}); torreQ(G,xt,0,10.6,{fin:[7.4]}); }
    else { muro(G,x0,x1,0,15.5,{fer:9.3,corso:[6.1]}); torreQ(G,xt,0,15.8,{fin:[11]}); torreQ(G,xt,-1.6,20.4,{w:6.4,p:3.3,fin:[17]}); } });
  if(contraff) [22,28.5].forEach(function(x){ var F=Fr(x,0,0,0); G.tipo=2; cassa(G,F,-1.2,1.2,-.4,8,-.5,2.4,'#a9765a'); cassa(G,F,-1.05,1.05,8,12,-.5,1.4,'#b17b5b'); G.tipo=1; cassa(G,F,-1.3,1.3,7.9,8.2,-.4,2.5,TRA); cassa(G,F,-1.15,1.15,12,12.3,-.4,1.5,TRA); });
}
function appia0(){ var G=nuovo(41); sfondoAppia(G); latiAppia(G,false); var F=Fr(0,0,1.0,0);
  var v=[{x:-3.2,w:3.8,h:7.4},{x:3.2,w:3.8,h:7.4}];
  fronte(G,-9,9,1.0,-.4,9.2,v,4.6,TRA,1); fronte(G,-9,9,.96,9.2,13,[],4.5,'#b1896a',2);
  v.forEach(function(q){ ghiera(G,F,q.x,7.4-1.9,1.9,.75,.02,'#e9ddc2',13); [-1,1].forEach(function(k){ G.tipo=1; cassa(G,F,q.x+k*2.28-.42,q.x+k*2.28+.42,5.15,5.5,-.2,.2,'#d5c6a5'); }); });
  G.tipo=1; cassa(G,F,-9,9,9.05,9.4,-.2,.25,'#d5c6a5'); G.tipo=0; cassa(G,F,-9.1,9.1,13,13.35,-4.7,.18,GHI);
  [-5.2,-2.6,0,2.6,5.2].forEach(function(u){ finestra(G,F,u,10.2,1,1.9); });
  merlatura(G,F,-7,7,13.35,{passo:2});
  [-1,1].forEach(function(k){ torreD(G,k*10.4,.4,4,-.4,15,{fin:[10.5],corsi:[6.1,9.2,14.9],nf:3,zr:-5.6}); });
  return G; }
function appiaOn(G,piu){ var F=Fr(0,0,1.0,0), h=17.6, M=10;      // la cortina non sale nel 442: il piano in più va alle torri (due file di sette finestre, Platner e Ashby)
  var v=[{x:0,w:4.2,h:8.2}];
  fronte(G,-7,7,1.0,-.4,M,v,4.6,MAR,1); fronte(G,-7,7,.96,M,h,[],4.5,'#b1896a',2);
  ghiera(G,F,0,6.1,2.1,.85,.02,'#f1ebdc',15);
  G.tipo=1; [-1,1].forEach(function(k){ cassa(G,F,k*2.55-.5,k*2.55+.5,5.7,6.1,-.2,.25,'#e2d9c4'); }); cassa(G,F,-7,7,M-.15,M+.3,-.2,.28,'#e2d9c4');
  G.tipo=0; cassa(G,F,-7.1,7.1,h,h+.35,-4.7,.18,GHI); cassa(G,F,-7,7,13.6,13.8,-.2,.1,GHI);
  var j; for(j=-3;j<=3;j++){ finestra(G,F,j*1.75,11,.9,1.9,{g:.2}); finestra(G,F,j*1.75,14.3,.9,1.9,{g:.2}); }
  merlatura(G,F,-6.2,6.2,h+.35,{passo:1.9});
  [-1,1].forEach(function(k){ var x=k*10.6, Fb=Fr(x,0,4.6,0);
    G.tipo=1; cassa(G,Fb,-4.2,4.2,-.4,M,-8.4,0,MAR);
    cassa(G,Fb,-4.45,4.45,-.4,.7,-8.5,.25,'#d7cdb6'); cassa(G,Fb,-4.45,4.45,M,M+.5,-8.6,.28,'#e6ddc8');
    G.tipo=0; [-2.1,2.1].forEach(function(u){ var i, p=[]; for(i=0;i<18;i++) p.push([u+.85*cos(i*PI/9),6.4+.85*sin(i*PI/9)]); prisma(G,Fb,p,-.1,.12,'#ddd3bc'); p=[]; for(i=0;i<14;i++) p.push([u+.42*cos(i*PI/7),6.4+.42*sin(i*PI/7)]); prisma(G,Fb,p,-.1,.26,'#cfc3a8'); });
    var top=piu?26.25:22.25;      // col parapetto e i merli le torri arrivano a 28 metri (Platner e Ashby), prima del 442 a 24 (Todd)
    G.tipo=2; cassa(G,Fb,-4.1,4.1,M+.5,16.6,-8.2,-.2,'#b17d65'); G.tipo=0; cassa(G,Fb,-4.3,4.3,16.6,16.95,-8.4,0,GHI);
    var Fm=Fr(x,0,4.4,0); [-1.35,1.35].forEach(function(u){ finestra(G,Fm,u,14.05,.95,1.9,{g:.2}); }); feritoia(G,Fm,.3,11.4,1.3);      // due finestre sotto la cornice e una feritoia, come nella torre ovest di oggi
    torreD(G,x,-.25,3.8,16.9,top,{a:1.95,n:48,lw:3.95,zr:-8.2,yb:-.4,fin:piu?[17.75,23.35]:[17.75,20.1],nf:5,da:.55,fw:.85,fh:1.65,porte:[[-k,18.05,1.6],[k,15.95,1.6]]});
    if(piu){ G.tipo=1; var RB=dado(300+k); [[13.25,.3],[14.3,.5],[15.35,.45]].forEach(function(b){ [[Fm,-4.1,4.1],[Fr(x-4.1,0,.4,-PI/2),-4,4],[Fr(x+4.1,0,.4,PI/2),-4,4]].forEach(function(f,nf){ for(var u=f[1];u<f[2]-.05;){ var l=min(f[2]-u,.9+RB()*1.1); if(f[2]-u-l<.4) l=f[2]-u; if(!(nf===0&&b[0]>14&&Math.abs(Math.abs(u+l/2)-1.35)<l/2+.62)&&RB()>.07) cassa(G,f[0],u+.02,u+l-.02,b[0],b[0]+b[1],-.2,.05,G.tono(TRA,.1)); u+=l; } }); }); }      // le fasce di travertino del 442 stanno sul corpo quadrato, come si vede nella torre ovest
  });
  if(piu){ G.tipo=1; cassa(G,F,-7,7,16.7,17.35,-.3,.22,TRA); }
}
coppia('appia0',appia0,{cx:0,cz:0,w:56,y:13,el:21},{cx:0,cz:0,w:40,y:14,el:21},.2);
coppia('appia1',function(){ var G=nuovo(41); sfondoAppia(G); latiAppia(G,MURO_ALTO_APPIA); appiaOn(G,false); return G; },{cx:0,cz:0,w:56,y:13,el:21},{cx:0,cz:0,w:40,y:14,el:21},.2);
coppia('appia2',function(){ var G=nuovo(41); sfondoAppia(G); latiAppia(G,MURO_ALTO_APPIA,true); appiaOn(G,true); return G; },{cx:0,cz:0,w:56,y:13,el:21},{cx:0,cz:0,w:40,y:14,el:21},.2);
PL.opere=PL.opere||{}; PL.opere.mura={quadri:Q};
})();
