/* «Il cielo, il fiume e la malattia» (23 dicembre 2026). Tavole per l'infografica: la strada con i malati e Cipriano (251), il Colosseo che si crepa (443) e che si restaura (484 o 508),
   il mezzogiorno di Roma limpido e velato (536), la strada chiusa della peste (542 e 590), le piene del Tevere (589, 716, 791, 844), l'angelo della leggenda sul mausoleo di Adriano,
   il tetto di San Paolo (801), il lato sud del Colosseo (847). Sono SCHEMI: i fatti stanno nei testi della pagina (Cipriano, Procopio, Cassiodoro, Gregorio di Tours, Liber Pontificalis,
   Annali del regno dei Franchi, scheda del Colosseo); forme degli edifici, numero e pose delle persone, volti, colori e l'estensione dell'acqua sono di fantasia. Metri; z verso chi guarda. */
(function(){ var S=PL.Solidi, dado=PL.dado, V=PL.v3, PI=Math.PI, M0=function(){ return new THREE.Matrix4(); };
var BR='#b9714c', INT='#dcc7a2', INT2='#cdb28a', TEG='#b8613a', TRA='#d9ccb0', MAR='#efe9dc', LEG='#7a5533', SCU='#3b2c22', PORTA='#2f2218';
function uo(G,b,x,y,z,ry,posa,o){ return PL.uomo(G,Object.assign({x:x,y:y,z:z,ry:ry,posa:posa,fine:10},b,o||{})); }
var POP=[{veste:'#c7a877'},{veste:'#a8553d',manto:'#6d5238'},{veste:'#6f8a86'},{veste:'#d8c9a4',manto:'#8a6a3a'},{veste:'#8c7a4e'},{veste:'#b9a58a',manto:'#7a4f3a'}];
var VESC={veste:'#efe6d2',orlo:'#c79a3c',manto:'#4d3a52',lunga:true,nudegambe:false,maniche:true,capelli:'#8d8072',barba:1};
function esci(G,vista,o){ o=o||{}; var g=new THREE.Group(), w=new THREE.Group(); w.add(G.maglia()); (G.extra||[]).forEach(function(e){ w.add(e); });
  if(o.rot){ w.rotation.y=o.rot; var f=o.fuoco||[0,0], c=Math.cos(o.rot), s=Math.sin(o.rot); vista=Object.assign({},vista,{cx:f[0]*c+f[1]*s,cz:-f[0]*s+f[1]*c}); } g.add(w);
  return {gruppo:g,vista:vista,opzioni:Object.assign({nb:.05,raggio:30,sole:[-.55,.7,.5],csole:[1.18,1.04,.84],ccielo:[.62,.72,.88],isole:1.15,icielo:1,amb:.2,espo:1.05},o),L:1500,A:1000}; }
function piano(G,x0,x1,z0,z1,y,col,tipo){ var t=G.tipo; G.tipo=tipo==null?3:tipo; G.scatola((x0+x1)/2,y-.4,(z0+z1)/2,x1-x0,.4,z1-z0,0,col); G.tipo=t; }
/* un lastricato a poligoni grigi con qualche zolla: il tipo 1 ha i giunti */
function strada(G,x0,x1,z0,z1,y){ piano(G,x0,x1,z0,z1,y,'#b9b1a1',1); }
var INTO=['#d3b98c','#c99d6e','#c4875f','#dccaa0'];
function casa(G,x,z,sx,sz,h,o){ o=o||{}; var t=G.tipo, y0=o.y||0, ch=o.chiusa; G.tipo=o.liscio?0:2; G.scatola(x,y0,z,sx,h,sz,0,o.col||BR); G.tipo=0;
  var fl=Math.max(1,Math.round(h/3.2)), n=Math.max(1,Math.round(sx/3.2)), zf=z+sz/2, i,f, leg=ch?'#6b4a30':'#7a5533';
  G.tipo=1; G.scatola(x,y0,zf+.05,sx+.06,.75,.14,0,'#a89d86'); G.tipo=0;
  for(f=0;f<fl;f++) for(i=0;i<n;i++){ var wx=x-sx/2+(i+.5)*sx/n;
    if(f===0&&i===(o.porta==null?Math.floor(n/2):o.porta)){ G.scatola(wx,y0,zf+.05,1.3,2.3,.1,0,ch?'#5a3a24':PORTA); G.tipo=1; G.scatola(wx-.8,y0,zf+.12,.24,2.55,.34,0,'#cfc2a6'); G.scatola(wx+.8,y0,zf+.12,.24,2.55,.34,0,'#cfc2a6'); G.scatola(wx,y0+2.3,zf+.12,1.9,.3,.38,0,'#d6c9ad'); G.scatola(wx,y0,zf+.5,1.9,.22,.6,0,'#bdb299'); G.tipo=0;
      if(ch){ G.tipo=6; G.scatola(wx,y0+1.0,zf+.14,1.5,.13,.05,.08,'#8a6a42'); G.scatola(wx,y0+1.5,zf+.14,1.5,.13,.05,-.06,'#8a6a42'); G.tipo=0; } continue; }
    var yy=y0+f*3.2+1.1; G.scatola(wx,yy,zf+.05,.8,1.15,.1,0,SCU); G.tipo=1; G.scatola(wx,yy-.12,zf+.1,1.05,.12,.32,0,'#cdbfa5'); G.scatola(wx,yy+1.15,zf+.1,1.0,.14,.22,0,'#d0c3a8'); G.tipo=6;
    if(ch){ G.scatola(wx,yy,zf+.13,.8,1.15,.06,0,leg); G.scatola(wx,yy+.57,zf+.17,.8,.05,.04,0,'#4a3220'); } else { G.scatola(wx-.58,yy,zf+.2,.4,1.15,.05,.5,leg); G.scatola(wx+.58,yy,zf+.2,.4,1.15,.05,-.5,leg); }
    G.tipo=0; }
  if(o.balcone&&fl>1){ G.tipo=6; var bw=sx*.78, by=y0+3.2; G.scatola(x,by,zf+.6,bw,.14,1.1,0,'#8a6a42'); for(i=0;i<=4;i++) G.scatola(x-bw/2+i*bw/4,by+.14,zf+1.1,.08,.95,.08,0,'#7a5a38'); G.scatola(x,by+1.05,zf+1.1,bw,.08,.1,0,'#7a5a38'); for(i=0;i<3;i++) G.scatola(x-bw/2+.4+i*(bw-.8)/2,by-.5,zf+.4,.12,.5,.7,0,'#6b4a2c'); G.tipo=0; }
  G.tipo=1; G.scatola(x,y0+h,z+.25,sx+.4,.3,sz+.8,0,'#cdbfa5'); G.tipo=0; if(!o.piatto) G.tetto(x,y0+h+.3,z+.2,sx+.3,sz+.7,o.tt||1.8,0,TEG,null,.5); G.tipo=t; }
/* una fila di case lungo il lato nord della via; il fronte sta a z+3.5; ogni casa sporge o rientra un poco */
function filaC(G,z,seme,x0,x1,o){ var x=x0, R=dado(seme), i=0; o=o||{}; while(x<x1-2.4){ var w=Math.min(4+Math.floor(R()*4)*1.1,x1-x), h=7.4+Math.floor(R()*3)*3.2, dz=(R()-.5)*1.7; casa(G,x+w/2,z+dz,w,7,h,{col:i%3===0?INTO[(i/3|0)%4]:BR,liscio:i%3===0,chiusa:o.chiusa,y:o.y,balcone:i%3===1}); x+=w+.15; i++; } }
function cassa(G,x,y,z,col,ry){ G.tipo=6; G.scatola(x,y,z,.9,.55,.6,ry||0,col||'#8d6a40'); G.tipo=0; }
/* l'arcata del Colosseo: ordini dorico, ionico, corinzio e attico; x0..x1 tre-quattro campate sul fronte, che guarda +z. rotto: vettore delle quote dell'attico; muro: tolto fra gli ordini */
var CAM=5.4;
function arcata(G,x0,x1,o){ o=o||{}; var n=Math.round((x1-x0)/CAM), w=(x1-x0)/n, ord=[[0,10.4],[10.4,20.8],[20.8,31.2]], k, i, top=o.top||function(){ return 99; }, N=60;
  function cm(y0,y1){ var c=[], tutto=true; for(i=0;i<N;i++){ var x=x0+(x1-x0)*i/(N-1), t=Math.max(y0+.05,Math.min(y1,top(x))); if(t<y1) tutto=false; c.push(t); } return tutto?null:c; }
  function pann(ya,yb,vani,col){ var runs=[], st=null, i2, xx, ok; for(i2=0;i2<N;i2++){ xx=x0+(x1-x0)*i2/(N-1); ok=top(xx)>ya+.35; if(ok&&st==null) st=i2; if(st!=null&&(!ok||i2===N-1)){ var e=ok?i2:i2-1; if(e>st) runs.push([st,e]); st=null; } }
    runs.forEach(function(r){ var xa=x0+(x1-x0)*r[0]/(N-1), xb=x0+(x1-x0)*r[1]/(N-1), c=[], tutto=true, m=24, j, vv=[]; for(j=0;j<m;j++){ var x=xa+(xb-xa)*j/(m-1), t=Math.min(yb,top(x)); if(t<yb) tutto=false; c.push(Math.max(ya+.05,t)); }
      vani.forEach(function(v){ var gx=x0+v.u; if(gx-v.w/2>=xa&&gx+v.w/2<=xb) vv.push(Object.assign({},v,{u:gx-xa})); }); G.pannello([xa,-2.4],[xb,-2.4],ya,yb,vv,2.4,[0,1],col,tutto?null:c); }); }
  G.tipo=1;
  ord.forEach(function(q,j){ var vani=[]; for(k=0;k<n;k++) if(top(x0+(k+.5)*w)>=q[0]+(j?1.4:0)+6) vani.push({u:(k+.5)*w,w:3.4,b:j?1.4:0,h:j?5.6:7.2,arco:true}); pann(q[0],q[1],vani,TRA);
    for(k=0;k<n;k++){ var xm=x0+(k+.5)*w; if(top(xm)>=q[1]-.5) G.scatola(xm,q[1]-.5,.1,w+.04,.5,2.7,0,'#cfc2a6'); }
    for(k=0;k<=n;k++){ var cx=x0+k*w; if(top(cx)>=q[1]-.5) G.cilindro(cx,q[0]+(j?1.4:0),2.65,.52,q[1]-q[0]-(j?1.4:0)-.5,'#d4c7ab',10); } });
  var vaniA=[]; for(k=0;k<n;k++) if(top(x0+(k+.5)*w)>=38) vaniA.push({u:(k+.5)*w,w:1.5,b:3.4,h:2.6,arco:false}); pann(31.2,43.4,vaniA,'#d0c3a8');
  for(k=0;k<n;k++){ var xa=x0+(k+.5)*w; if(top(xa)>=43.4) G.scatola(xa,43.4,.1,w+.04,.5,2.8,0,'#cdbfa5'); } G.tipo=0;
  if(!o.nofondo) G.scatola((x0+x1)/2,0,-3,x1-x0,43,.5,0,'#9a7458'); }
/* una crepa: nastro scuro a zigzag lungo il fronte, a z poco davanti alla pietra; punti [x,y] */
function crepa(G,pts,z,sp){ var t=G.tipo; G.tipo=0; for(var i=0;i<pts.length-1;i++){ var a=pts[i],b=pts[i+1], d=Math.hypot(b[0]-a[0],b[1]-a[1]), nx=-(b[1]-a[1])/d*(sp||.09), ny=(b[0]-a[0])/d*(sp||.09); G.quad([a[0]-nx,a[1]-ny,z],[a[0]+nx,a[1]+ny,z],[b[0]+nx,b[1]+ny,z],[b[0]-nx,b[1]-ny,z],'#1f1914'); } G.tipo=t; }
function macerie(G,x0,x1,z0,z1,n,seme,mx){ var R=dado(seme||3), t=G.tipo, i; G.tipo=1; for(i=0;i<n;i++){ var s=.5+R()*(mx||1.6), x=x0+R()*(x1-x0), z=z0+R()*(z1-z0); G.scatola(x,R()*.3,z,s*1.5,s*.8,s,R()*3,G.tono(R()<.5?TRA:'#c9bb9d',.18)); } G.tipo=t; }
function ponteggio(G,x0,x1,z,liv){ var t=G.tipo; G.tipo=6; var i,j; for(i=0;i<=Math.round((x1-x0)/2.4);i++){ var x=x0+i*2.4; G.scatola(x,0,z,.16,liv*3.6+.4,.16,0,'#8a6a42'); G.scatola(x,0,z+1.6,.16,liv*3.6+.4,.16,0,'#8a6a42'); G.scatola(x,0,z+.8,.1,liv*3.6,.1,0,'#7a5a38'); }
  for(j=1;j<=liv;j++){ G.scatola((x0+x1)/2,j*3.6,z+.8,x1-x0+.4,.12,1.9,0,'#a8814e'); G.scatola((x0+x1)/2,j*3.6,z,x1-x0+.4,.09,.12,0,'#8a6a42'); G.scatola((x0+x1)/2,j*3.6,z+1.6,x1-x0+.4,.09,.12,0,'#8a6a42'); G.scatola((x0+x1)/2,j*3.6+.9,z+1.6,x1-x0+.4,.07,.08,0,'#8a6a42'); } G.tipo=t; }
PL.opere.cielo={quadri:{}};
var Q=PL.opere.cielo.quadri;
var TER={el:15,w:9.5,y:2.5}, SOLB={sole:[-.75,.34,.5],csole:[1.3,1.05,.78],ccielo:[.58,.66,.84],isole:1.25,icielo:.9,amb:.16};
function verso(x0,z0,x1,z1){ return Math.atan2(-(z1-z0),x1-x0); }
function viale(G,sz){ strada(G,-150,150,-3,120,0); piano(G,-150,150,-1.8,-.3,.16,'#a99f8d',1); }
/* ---------- 251: una strada, Cipriano che parla ai fedeli, i malati lungo il muro ---------- */
Q.s251=function(){ var G=new S(), R=dado(251), i; viale(G); filaC(G,-5.3,251,-40,40);
  G.tipo=1; G.scatola(-1.6,0,1.5,1.7,.34,1.5,0,'#cfc4aa'); G.tipo=0; uo(G,VESC,-1.6,.34,1.5,0,'parla',{alto:1.85,fine:16,ritocca:{Bd:[78,26,40]}});
  [[.9,.3],[1.9,1.7],[.8,2.9],[2.9,.5],[3.5,2.2],[2.3,3.6],[4.5,1.2],[4.1,3.3]].forEach(function(q,k){ uo(G,POP[k%6],q[0],.02,q[1],verso(q[0],q[1],-1.6,1.5)+(k%2?.15:-.1),k%3===1?'inginocchio':'fermo',{alto:1.72,fine:10,ritocca:k%3===1?{}:{C:14}}); });
  /* i malati, a terra lungo il muro sul marciapiede; uno seduto contro il muro */
  [[-4.7,-1.05,0],[-3.2,-.95,.25],[-6,-1.15,-.2],[6.2,-1,.1]].forEach(function(q,k){ uo(G,POP[(k+2)%6],q[0],.38,q[1],q[2],'fermo',{giu:-PI/2,alto:1.7,fine:10,gonna:false}); G.tipo=0; G.scatola(q[0]-.1,.16,q[1]+.1,2,.08,.8,q[2],'#b8a98a'); });
  uo(G,POP[1],-3.9,.02,.5,PI*.5,'prigione',{alto:1.7,fine:10}); uo(G,POP[4],-2.9,.02,.5,PI*.5,'porta',{alto:1.7,fine:10}); uo(G,POP[3],5,.18,-1.2,-PI/2,'siede',{alto:1.7,fine:10}); cassa(G,-6.5,.16,.8,'#8d6a40',.2); cassa(G,7,0,3.2,'#8d6a40',-.3);
  return esci(G,{el:TER.el,w:TER.w,y:TER.y},Object.assign({rot:.55,fuoco:[.4,1.1],raggio:24},SOLB)); };

/* ---------- il Colosseo: 443 crepa, 484 o 508 restauro, 847 lato sud ---------- */
function colosseo(G,o){ o=o||{}; strada(G,-80,80,0,60,0); arcata(G,-24.3,24.3,{top:o.top}); if(o.crepa){ crepa(G,[[-9.2,0],[-8.6,4],[-7.8,7.4],[-8.4,10.6],[-7.4,14],[-8,17.5],[-6.9,21],[-7.5,24.6],[-6.4,28],[-6.8,32.4],[-5.8,37],[-6.1,41.5]],2.62); crepa(G,[[-7.8,7.4],[-5.4,8.2],[-3.5,7.6]],2.62,.06); crepa(G,[[-7.4,14],[-10.6,15.4],[-12.3,14.8]],2.62,.06); crepa(G,[[-6.9,21],[-4.6,22.2],[-2.8,21.4]],2.62,.06); } }
Q.c443=function(){ var G=new S(), R=dado(443), i; colosseo(G,{crepa:true,top:function(x){ return [43.4,43.4,43.4,38.2,32.4,38.2,43.4,43.4,43.4][Math.max(0,Math.min(8,Math.floor((x+24.3)/5.4)))]; }}); macerie(G,-14,0,3.5,11,30,4,1.5);
  for(i=0;i<6;i++) uo(G,POP[i],-9+i*3.6+R()*2,.02,13+R()*3,PI*.5+R()*.4,i%2?'fermo':'parla',{alto:1.7,fine:9,ritocca:i%2?{C:-18}:{}});
  return esci(G,{cx:0,cz:12,w:82,el:20,y:22},{raggio:46,nb:.06}); };
Q.c484=function(){ var G=new S(), R=dado(484), i; colosseo(G,{}); ponteggio(G,-10.8,5.4,2.7,4); macerie(G,-18,18,12,16,10,9,.8);
  /* una lastra di marmo appoggiata a terra: l'iscrizione del restauro */ G.tipo=1; G.scatola(8.2,0,6.4,3.6,.5,.4,0,'#f1ece0'); G.scatola(8.2,.5,6.32,3.2,1.4,.2,0,'#f3eee3'); G.tipo=0; G.scatola(8.2,1.2,6.2,2.2,.07,.02,0,'#7d7364'); G.scatola(8.2,1.6,6.2,2.4,.07,.02,0,'#7d7364'); G.scatola(8.2,1.9,6.2,1.8,.07,.02,0,'#7d7364');
  [[-8,3.6,3],[-4,3.6,3.5],[0,7.2,3],[-6,10.8,3.2],[-1,10.8,3.4]].forEach(function(q,k){ uo(G,{veste:'#c39a63',calzoni:'#7a5a3a'},q[0],q[1]+.02,q[2]+.4,PI*.1,k%2?'porta':'lancia',{alto:1.7,fine:9,lancia:false,scudo:null}); });
  uo(G,{veste:'#efe6d2',orlo:'#8c2f4a',manto:'#6f1f4e',lunga:true,nudegambe:false,maniche:true,capelli:'#4a3323'},10.8,.02,9,-PI*.6,'parla',{alto:1.85,fine:14}); [[6.4,8],[12.2,8.4],[13.6,10.4]].forEach(function(q,k){ uo(G,POP[k],q[0],.02,q[1]+2,-PI*.5,'fermo',{alto:1.7,fine:9}); });
  G.tipo=6; G.scatola(-12.4,0,9,2,.9,1,.3,'#8d6a40'); G.scatola(-13.2,0,10.4,1.6,.7,.9,-.2,'#8d6a40'); G.tipo=0;
  return esci(G,{cx:0,cz:12,w:82,el:20,y:22},{raggio:46,nb:.06}); };
Q.c847=function(){ var G=new S(), R=dado(847), i, P=[[-24.3,43.4],[-14,43.4],[-11,38.5],[-8.4,30.5],[-6.5,22],[-4.3,12.5],[-2.6,4],[-1,.6],[3,.6],[4.6,5],[6.4,13.5],[8.8,25],[11.4,33],[14.5,39.5],[17.5,43.4],[24.3,43.4]];
  function top(x){ var k=0, y; while(k<P.length-2&&x>P[k+1][0]) k++; y=P[k][1]+(P[k+1][1]-P[k][1])*Math.max(0,Math.min(1,(x-P[k][0])/(P[k+1][0]-P[k][0]))); if(y>1&&y<43) y+=1.6*Math.sin(x*3.1+1)+1.1*Math.sin(x*7.3)+.7*Math.sin(x*13.1+2); return Math.max(.5,Math.min(43.4,y)); }      // orlo irregolare del crollo: da fonte nessuna forma, e' uno schema
  function top2(x){ return Math.max(.5,Math.min(40,top(x*.9+1)+7+1.4*Math.sin(x*2.3))); }
  strada(G,-80,80,0,60,0); G.tipo=2; var cm=[]; for(i=0;i<60;i++) cm.push(top2(-24.3+48.6*i/59)); G.pannello([-24.3,-10],[24.3,-10],0,40,(function(){ var v=[]; for(i=0;i<9;i++){ v.push({u:(i+.5)*5.4,w:3,b:0,h:5.6,arco:true}); v.push({u:(i+.5)*5.4,w:3,b:9,h:5,arco:true}); } return v; })(),2,[0,1],'#c08560',cm); G.tipo=0;
  arcata(G,-24.3,24.3,{top:top,nofondo:true}); macerie(G,-8,12,2.8,12,90,5,2.6);
  G.tipo=1; for(i=0;i<64;i++){ var s=.9+R()*(i<8?3.8:2.6), x=-13+R()*28, z=2.8+R()*(i<24?14:9); G.scatola(x,Math.max(0,3-Math.abs(x-1.2)*.28)*R(),z,s*1.6,s*.8,s,R()*3,G.tono(R()<.5?TRA:'#c9bb9d',.18)); } G.tipo=0;
  for(i=0;i<5;i++) uo(G,POP[i],-20+i*3.3+R(),.02,17+R()*3,PI*.4+R()*.6,i%2?'fermo':'parla',{alto:1.7,fine:9});
  return esci(G,{cx:0,cz:12,w:82,el:20,y:22},{raggio:50,nb:.06}); };

/* ---------- 536: lo stesso mezzogiorno, limpido e velato ---------- */
function mezzogiorno(G){ var R=dado(536), i; strada(G,-80,80,-3,60,0); G.tipo=1; /* colonna: base, fusto, capitello, statua */
  G.scatola(-11,0,-1,4.4,2.6,4.4,0,TRA); G.cilindro(-11,2.6,-1,1.9,28,'#e8e0cf',16,1.7); G.cilindro(-11,30.6,-1,2.3,.8,'#d9cfb8',16); G.cilindro(-11,31.4,-1,.7,3.4,'#9c7a3a',8,.5); G.tipo=0;
  /* tempio: sei colonne e il frontone */ G.tipo=1; G.scatola(7,0,-2,17,.9,9,0,TRA); G.scatola(7,.9,-2,17.4,.5,9.4,0,'#dfd4bc'); for(i=0;i<6;i++) G.cilindro(1.2+i*2.7,1.4,2,.58,10.4,'#ebe4d4',12,.5); G.scatola(7,11.8,.2,16,1.4,5,0,'#ddd2ba'); G.scatola(7,11.8,-3,16,1.4,6,0,'#ddd2ba'); G.tetto(7,13.2,-.2,16,9,2.8,0,TEG,TRA,.4); G.tipo=0;
  G.scatola(7,1.4,-.8,6,5,.4,0,'#3a2e28'); casa(G,-3.5,-4.4,5.2,5,8,{}); casa(G,19,-3,6,6,9.6,{col:INT2,liscio:true});
  uo(G,POP[0],-3,.02,6,PI*.5,'fermo',{alto:1.7,fine:12}); uo(G,POP[1],-1.4,.02,6.4,PI*.55,'parla',{alto:1.7,fine:12}); uo(G,POP[2],-4,.02,7.6,PI*.4,'fermo',{alto:1.1,fine:12}); uo(G,POP[3],4.5,.02,7,PI*.5,'passo1',{alto:1.7,fine:12}); uo(G,POP[4],11,.02,9,PI*.5,'passo2',{alto:1.7,fine:12}); uo(G,POP[5],12.4,.02,9.6,PI*.5,'passo1',{alto:1.6,fine:12}); }
Q.v536a=function(){ var G=new S(); mezzogiorno(G); return esci(G,{cx:0,cz:5,w:42,el:28,y:9},{raggio:40,sole:[-.28,.93,.22],csole:[1.35,1.2,.98],ccielo:[.5,.66,.95],isole:1.5,icielo:.7,amb:.12,espo:1.05}); };
Q.v536b=function(){ var G=new S(); mezzogiorno(G); return esci(G,{cx:0,cz:5,w:42,el:28,y:9},{raggio:40,sole:[-.28,.93,.22],csole:[.5,.56,.64],ccielo:[.78,.82,.9],isole:.12,icielo:1.9,amb:.35,espo:.96}); };

function acqua(G,y,x0,x1,z0,z1,a,b,k){ var n0=G.t.length; PL.mare(G,{x0:x0,x1:x1,z0:z0,z1:z1,p:.42,k:k==null?.16:k,a:a||'#6d8a8e',b:b||'#a9bcae',rada:true}); for(var i=n0*3+1;i<G.p.length;i+=3) G.p[i]+=y; }
function muroC(G,x0,x1,z,h,prof,vani,cima,col,tipo){ var t=G.tipo; G.tipo=tipo==null?2:tipo; G.pannello([x0,z-prof],[x1,z-prof],0,h,vani||[],prof,[0,1],col||BR,cima); G.tipo=t; }
function sacco(G,x,y,z,ry){ var P=new PL.Penna(G,M0(),8); P.ell(V(x,y,z),[.42,.2,.24],'#cdb98c',[0,ry||0,0]); }
function tavola(G,x,y,z,l,ry,col){ var t=G.tipo; G.tipo=6; G.scatola(x,y,z,l,.12,.32,ry||0,col||'#8a6a42'); G.tipo=t; }
/* ---------- 542 e 590: la strada chiusa ---------- */
Q.p542=function(){ var G=new S(), R=dado(542), i; viale(G); filaC(G,-5.3,542,-40,40,{chiusa:true});
  /* davanti a una porta: uno steso, uno che lo cura in ginocchio, una donna in piedi con le mani al volto */
  uo(G,POP[2],-3.4,.38,-.85,.1,'fermo',{giu:-PI/2,alto:1.7,fine:10,gonna:false}); G.scatola(-3.5,.16,-.75,2.1,.08,.9,.1,'#b8a98a'); uo(G,POP[4],-3.3,.02,.45,PI/2,'inginocchio',{alto:1.72,fine:12}); uo(G,POP[1],-1.2,.02,.6,PI*.55,'prigione',{alto:1.72,fine:10});
  /* due portano un morto avvolto in un lenzuolo; piu' in la', un uomo solo e uno seduto */
  uo(G,POP[5],1.5,.02,1.7,0,'porta',{alto:1.72,fine:10}); uo(G,POP[3],4.6,.02,1.7,0,'porta',{alto:1.72,fine:10}); tavola(G,3.05,1.0,1.7,3.7,0,'#d6cdb8'); G.tipo=0; G.scatola(3.05,1.1,1.7,2.7,.34,.62,0,'#e6dfcc');
  uo(G,POP[0],6.2,.02,4.4,PI*.9,'passo1',{alto:1.72,fine:9}); uo(G,POP[2],5.6,.18,-1.2,-PI/2,'siede',{alto:1.7,fine:10}); G.tipo=6; G.scatola(-5.8,.16,.4,1.4,.5,.8,.2,'#7a5030'); G.tipo=0;
  return esci(G,{el:TER.el,w:TER.w,y:TER.y},Object.assign({rot:-.5,fuoco:[1,1],raggio:24},SOLB,{csole:[1.05,.98,.86],ccielo:[.54,.6,.74],isole:1.1})); };
Q.p590=function(){ var G=new S(), R=dado(590), i; viale(G); filaC(G,-5.3,590,-40,40,{chiusa:true});
  /* un portico antico senza trabeazione davanti a una casa rovinata */
  G.tipo=1; [2.6,4.6,6.6].forEach(function(x,k){ G.cilindro(x,.16,-.5,.48,k===1?3.4:6.2,'#d8ccb2',10,.42); }); G.scatola(5.6,.16,.7,2.4,.6,.8,.3,'#d4c8ae'); G.tipo=0; macerie(G,1.5,8,-1.2,2.6,14,6,.9);
  /* la barella con quattro portatori */
  [[-4.5,1.2],[-4.5,2.7],[-1.5,1.2],[-1.5,2.7]].forEach(function(q,k){ uo(G,POP[(k+1)%6],q[0],.02,q[1],0,'porta',{alto:1.72,fine:10}); }); G.tipo=6; G.scatola(-3,1.0,1.95,3.6,.1,1.6,0,'#8a6a42'); G.tipo=0; G.scatola(-3,1.1,1.95,2.8,.3,.7,0,'#e6dfcc');
  uo(G,POP[3],-.4,.02,3.4,PI*1.1,'prigione',{alto:1.72,fine:10}); uo(G,POP[0],-6.4,.38,-.9,.3,'fermo',{giu:-PI/2,alto:1.7,fine:9,gonna:false}); G.scatola(-6.5,.16,-.8,2.1,.08,.9,.3,'#b8a98a'); uo(G,POP[4],-5.6,.02,.5,PI*.6,'inginocchio',{alto:1.72,fine:11});
  return esci(G,{el:TER.el,w:TER.w,y:TER.y},Object.assign({rot:.5,fuoco:[0,1.2],raggio:24},SOLB,{csole:[1.05,.98,.86],ccielo:[.54,.6,.74],isole:1.1})); };

/* ---------- 589 e 716: il Tevere in citta' ---------- */
/* il Tevere nelle vie: una scalinata di otto gradini porta al portico di un edificio alto, a sinistra un granaio col muro crollato; l'acqua copre i gradini piu' bassi */
function citta(G){ var i, k; strada(G,-150,150,-3,120,0); filaC(G,-5.3,589,-40,-9.8); filaC(G,-5.3,589,9.8,40);
  G.tipo=1; G.scatola(0,0,-5.2,19,3.2,7.9,0,'#cfc4aa'); for(k=0;k<8;k++) G.scatola(0,0,-1.25+(8-k-.5)*.5-.5,10.6,(k+1)*.4,.55,0,k%2?'#d8ceb6':'#d0c6ae'); G.tipo=0;
  casa(G,0,-4.45,10.4,6,6.8,{y:3.2,porta:1,liscio:true,col:INT2,chiusa:false}); casa(G,-7.4,-4.6,5.6,6,5.2,{y:3.2,col:BR}); casa(G,7.4,-4.6,5.6,6,5.2,{y:3.2,col:INTO[1],liscio:true});
  muroC(G,-9.6,-3.6,-1.8,9,2.6,[{u:1.5,w:2.4,b:0,h:3.6,arco:true},{u:4.4,w:2.4,b:0,h:3.6,arco:true}],[9,9,8.4,6.6,4.6,2.8,1.5,.7,.6,.6,.6,.6],'#a8714e'); macerie(G,-8,-4,-1.5,2.2,18,2,1.1); }
var SOL589={raggio:30,nb:.06,sole:[-.75,.34,.5],csole:[1.05,.98,.86],ccielo:[.58,.66,.8],isole:1.1,icielo:1.05}, V589={el:14,w:9,y:3.4};
function pienaGente(G,liv,alte){ [[1,-.8,3,'parla'],[2.4,1,5,'fermo'],[3.8,1.8,6,'fermo'],[5.3,2.6,7,'parla'],[-1.4,.6,4,'fermo'],[6.8,3.4,7,'fermo']].forEach(function(q,k){ var s=alte?Math.max(q[2],5):q[2]; uo(G,POP[k],q[0]-1.2,(s+1)*.4,-1.25+(8-s-.5)*.5-.1,-PI/2+(k-2)*.15,q[3],{alto:1.72,fine:11}); }); }
function galleggia(G,y,n){ var R=dado(5891), k; for(k=0;k<n;k++){ var x=-4+R()*14, z=3+R()*8; if(k%4===0) tavola(G,x,y+.05,z,1.6+R()*1.6,R()*3); else if(k%4===1) cassa(G,x,y-.12,z,'#8d6a40',R()*3); else sacco(G,x,y+.12,z,R()*3); } }
Q.f589a=function(){ var G=new S(); citta(G); acqua(G,.5,-30,30,-2.4,34,'#6d8a8e','#a9bcae',.15); pienaGente(G,.5,false); galleggia(G,.5,22); sacco(G,-2.2,.62,.2,1);
  return esci(G,V589,Object.assign({rot:.5,fuoco:[1.4,.6]},SOL589)); };
Q.f589b=function(){ var G=new S(); citta(G); acqua(G,2.6,-30,30,-2.4,34,'#6d8a8e','#a9bcae',.15); pienaGente(G,2.6,true); galleggia(G,2.6,26);
  return esci(G,V589,Object.assign({rot:.5,fuoco:[1.4,.6]},SOL589)); };
Q.f716=function(){ var G=new S(), i, R=dado(716); strada(G,-150,150,-3,120,0); filaC(G,-5.3,716,-40,-3.2); filaC(G,-5.3,716,6.6,40); casa(G,1.7,-4.45,9.6,6,4.4,{piatto:true,liscio:true,col:INT2});
  G.tipo=2; G.scatola(-1.9,4.4,-1.55,.4,.7,.5,0,'#c4875f'); G.scatola(5.3,4.4,-1.55,.4,.7,.5,0,'#c4875f'); G.tipo=0;
  acqua(G,2.0,-30,30,-2.4,34,'#6d8a8e','#a9bcae',.14);
  /* una barca bassa con due uomini: scafo di navi.js piccolo, senza remi ne' vela; l'uomo a poppa spinge con un palo */
  var N=PL.galea(G,{x:1.2,y:1.95,z:3.2,ry:.25,k:.34,fine:9,remi:false,albero:false,casotto:false,col:{scafo:'#6b4a2c',fascia:'#8a6a3a',bordo:'#4a3220',poppa:'#6b4a2c',sperone:'#5a3b24'}});
  var a=N.su(-.5,0), b=N.su(2,0), Pn=new PL.Penna(G,M0(),6);
  uo(G,POP[1],a.x,a.y-.02,a.z,.25+PI,'siede',{alto:1.6,fine:11}); uo(G,POP[3],b.x,b.y-.02,b.z,.25,'fermo',{alto:1.7,fine:11}); Pn.arto(V(b.x+.35,b.y+1.3,b.z-.1),V(b.x+.7,1.5,b.z+.6),.045,.04,'#6b4a2c',true);
  /* sul tetto piatto: due persone che chiamano */
  uo(G,POP[4],-.4,4.7,-1.1,-PI/2,'parla',{alto:1.72,fine:11}); uo(G,POP[2],1.3,4.7,-.9,-PI/2+.2,'parla',{alto:1.72,fine:11}); uo(G,POP[5],3.1,4.7,-1.2,-PI/2,'fermo',{alto:1.72,fine:11});
  for(i=0;i<12;i++){ var x=-5+R()*13, z=5.5+R()*8; if(i%3===0) tavola(G,x,2.05,z,1.5+R()*1.5,R()*3); else if(i%3===1) cassa(G,x,1.88,z,'#8d6a40',R()*3); else sacco(G,x,2.12,z,R()*3); }
  return esci(G,{el:15,w:9.8,y:4.1},{rot:.45,fuoco:[1.4,2.2],raggio:30,nb:.05,sole:[-.75,.34,.5],csole:[1.05,.98,.86],ccielo:[.58,.66,.8],isole:1.1,icielo:1.05}); };

/* ---------- 791: porta Flaminia e le mura presso ponte Sisto ---------- */
function torre(G,x,z,r,h){ var t=G.tipo; G.tipo=2; G.cilindro(x,0,z,r,h,'#a96f4c',20,r*.98); G.tipo=1; G.cilindro(x,h,z,r+.5,.7,'#cdbfa5',20,r+.3); G.tipo=0; for(var i=0;i<12;i++){ var a=i*PI/6; G.scatola(x+Math.cos(a)*(r+.2),h+.7,z+Math.sin(a)*(r+.2),1.1,1.1,.9,-a,'#a96f4c'); } G.tipo=t; }
function merli(G,x0,x1,z,h){ var t=G.tipo; G.tipo=2; for(var x=x0;x<x1;x+=2.2) G.scatola(x+.5,h,z,1.1,1.1,3.1,0,'#a96f4c'); G.tipo=t; }
Q.f791=function(){ var G=new S(), i; strada(G,-80,80,-6,70,0); var porta=[{u:30,w:6.4,b:0,h:7.6,arco:true}];
  muroC(G,-30,30,-10,12,3.6,porta,null,'#a96f4c'); merli(G,-30,-9,-10,12); merli(G,9,30,-10,12); torre(G,-8.3,-8.6,4.4,16); torre(G,8.3,-8.6,4.4,16);
  G.tipo=1; G.scatola(0,12,-8.6,13,.6,4.6,0,'#cdbfa5'); G.tipo=0;
  casa(G,-22,-2,5,6,8,{}); casa(G,-27.4,-2,5,6,6.4,{col:INT2,liscio:true}); casa(G,22,-2,5.6,6,8.6,{}); casa(G,28,-2,5,6,6.4,{col:INT2,liscio:true});
  acqua(G,1.2,-80,80,-12,70,'#6d8a8e','#a9bcae',.3);
  /* i battenti, strappati, trascinati per la via: due grandi assi legnose a pelo d'acqua */
  G.tipo=6; G.scatola(1.5,1.3,13,3.6,.34,5,.6,'#6b4a2c'); G.scatola(-3.6,1.3,21,3.6,.34,5,-.9,'#7a5533'); G.scatola(3,1.2,29,.6,.2,3.8,.4,'#8a6a42'); G.tipo=0; for(i=0;i<5;i++) tavola(G,-6+i*3.4,1.3,7+i*3.6,2.6,i*1.2);
  [[-13,12],[-10,14],[13,9],[11.4,12]].forEach(function(q,k){ uo(G,POP[k],q[0],1.2,q[1]+8,PI*.55+k,'fermo',{alto:1.7,fine:10}); }); G.tipo=1; G.scatola(-12,0,26,9,1.8,5,0,'#cfc4aa'); G.tipo=0; [[-14,26.4],[-11,27],[-9.8,25.6]].forEach(function(q,k){ uo(G,POP[k+2],q[0],1.8,q[1],PI*(1+k*.05),'fermo',{alto:1.7,fine:10}); });
  return esci(G,{cx:0,cz:4,w:56,el:22,y:6.5},{raggio:50,nb:.06,sole:[-.3,.5,.8],csole:[.85,.85,.82],ccielo:[.6,.66,.78],isole:.75,icielo:1.2}); };
Q.f791b=function(){ var G=new S(), i; strada(G,-80,80,-2,70,0);
  var cima=[]; for(i=0;i<24;i++){ var x=-30+60*i/23; cima.push(Math.abs(x)<8?Math.max(.4,Math.pow(Math.abs(x)/8,3)*12):12); }
  muroC(G,-30,30,-8,12,3.6,[{u:6,w:3,b:0,h:4,arco:true},{u:54,w:3,b:0,h:4,arco:true}],cima,'#a96f4c'); merli(G,-30,-9,-8,12); merli(G,9,30,-8,12);
  macerie(G,-9,9,-9,-1,60,12,2.4); casa(G,-22,6,6,7,8,{}); casa(G,22,6,6,7,8.6,{col:INT2,liscio:true}); casa(G,-14,16,5,7,7.2,{}); 
  acqua(G,-.5,-80,80,-60,-10,'#6d8a8e','#a9bcae',.2); piano(G,-80,80,-90,-60,.3,'#7f8a55',3);       // il fiume, piu' in basso, dietro le mura
  piano(G,-80,80,-10,-6.4,-.05,'#a99f8d',3);
  for(i=0;i<5;i++) uo(G,POP[i],-6+i*3.2,.02,4+(i%2)*2,PI*.9+i*.2,'fermo',{alto:1.7,fine:10,ritocca:{C:-14}});
  return esci(G,{cx:0,cz:0,w:56,el:22,y:6.5},{raggio:50,nb:.06,sole:[-.3,.5,.8],csole:[.85,.85,.82],ccielo:[.6,.66,.78],isole:.75,icielo:1.2}); };
/* ---------- 801: il tetto di San Paolo ---------- */
Q.f801=function(){ var G=new S(), R=dado(801), i, k, s, P=new PL.Penna(G,M0(),6), LEG=['#7a5533','#6b4a2c','#8a6a42']; piano(G,-90,90,-60,60,0,'#a89d84',3); G.tipo=1; G.scatola(0,0,0,76,.5,36,0,'#cfc4aa'); G.tipo=0;
  /* la sera del 30 aprile: siamo nella navata, di tre quarti. In fondo il muro alto con le finestre, davanti la fila di colonne piu' vicina senza il muro che le sta sopra (tolto per vedere dentro, come in un plastico) */
  muroC(G,-38,38,-17,15.5,1.4,(function(){ var v=[]; for(i=0;i<12;i++) v.push({u:(i+.5)*6.33,w:2,b:6,h:6,arco:true}); return v; })(),null,'#cdbfa5',1);
  G.tipo=1; G.pannello([-38,-7.6],[38,-7.6],11.5,24.4,(function(){ var v=[]; for(i=0;i<14;i++) v.push({u:(i+.5)*5.43,w:2.1,b:4.4,h:5.6,arco:true}); return v; })(),1.2,[0,1],'#dccfb2',null); G.tipo=0;
  G.tipo=1; for(i=0;i<15;i++){ var x=-38+i*5.43, dt=PL.det; if(!dt){ G.cilindro(x,.5,-7,.92,.6,'#d8ceb6',14,.92); G.cilindro(x,1.1,-7,.66,8.2,'#e8e0cf',14,.56); G.cilindro(x,9.3,-7,.6,1.3,'#d6c79f',12,.98); } else dt.colonna(G,x,.5,-7,10.1,.66,'#e4dccb'); if(i<12){ if(!dt){ G.cilindro(x,.5,8.6,.92,.6,'#d8ceb6',14,.92); if(i>1) G.cilindro(x,1.1,8.6,.66,i===4?4.6:8.2,'#e8e0cf',14,.56); if(i>4) G.cilindro(x,9.3,8.6,.6,1.3,'#d6c79f',12,.98); } else dt.colonna(G,x,.5,8.6,10.1,.66,'#e4dccb',i>4?{}:{rotta:[1.2,.9,8.6,8.2,5.1][i]}); } } G.scatola(0,10.6,-7,76,.9,1.5,0,'#e2d6bb'); G.tipo=0;
  /* il tetto: in fondo a destra le capriate sono ancora su, con le tegole; il resto e' caduto nella navata */
  function capriata(x,intera){ var y=24.4, c=LEG[(x|0)&1]; P.arto(V(x,y,-8),V(x,y,intera?9:-1.5),.34,.34,c,true); P.arto(V(x,y+.2,-8.6),V(x,y+5,.6),.3,.3,c,true); if(intera){ P.arto(V(x,y+.2,9.6),V(x,y+5,.6),.3,.3,c,true); P.arto(V(x,y,.6),V(x,y+4.8,.6),.24,.24,c,true); } }
  for(i=0;i<8;i++) capriata(8+i*4,i>0); G.tipo=6; for(k=0;k<6;k++) G.scatola(25,24.9+k*.86,-8+k*1.6,34-k*1.5,.24,.3,0,'#8a6a42'); G.tipo=0;
  for(i=0;i<34;i++) for(k=0;k<9;k++){ if(i<7+((k*5+i)%4)*1.5+R()*3) continue; var zz=-8.4+k*1.02; G.scatola(9+i,25.3+k*.55,zz,.86,.1,1.12,0,G.tono(TEG,.16)); }
  /* le travi cadute, a mucchi incrociati, e le tegole rotte */
  [[-24,1],[-12,-1.5],[0,1.6],[10,0]].forEach(function(q,h){ for(i=0;i<9;i++){ var a=-.5+R()*1.6, L=5+R()*5, x0=q[0]+(R()-.5)*7, z0=q[1]+(R()-.5)*7, y0=.7+R()*1.2, su=R()*3.4; P.arto(V(x0-Math.cos(a)*L/2,y0,z0-Math.sin(a)*L/2),V(x0+Math.cos(a)*L/2,y0+su,z0+Math.sin(a)*L/2),.26,.22,LEG[i%3],true); } });
  P.arto(V(-17,.6,2),V(-20,13.5,-6.2),.32,.3,LEG[1],true); P.arto(V(4,.6,3),V(1,17,-6.4),.32,.3,LEG[0],true); P.arto(V(6,.6,5),V(9,23.4,-5),.3,.28,LEG[2],true);
  G.tipo=0; for(i=0;i<520;i++){ var q=[-24,-12,0,10][i%4], r=Math.pow(R(),.6)*8, a2=R()*2*PI; G.scatola(q+Math.cos(a2)*r,.5+Math.max(0,1.5-r*.25)*R(),Math.sin(a2)*r*.75,.8,.1,.55,R()*3,G.tono(TEG,.2)); }
  for(i=0;i<5;i++) uo(G,POP[i],[-30,-28.4,-6.5,16.5,18.4][i],.5,[4.5,6,6.6,4.4,5.6][i],[.2,.5,2.4,PI*.9,PI*1.1][i],['corre','corre2','fermo','fermo','fermo'][i],{alto:window.GENTE_VERA?1.72:2.6,fine:10});
  return esci(G,{cx:0,cz:0,w:58,el:18,y:14.5},{raggio:52,nb:.06,rot:.5,fuoco:[3,0],sole:[-.75,.42,.55],csole:[3,2.1,1.25]}); };
/* ---------- 844: la posterula di Sant'Agata, all'alba ---------- */
Q.f844=function(){ var G=new S(), R=dado(844), i; piano(G,-90,90,-14,70,0,'#7f8a55',3); G.tipo=3; for(i=0;i<80;i++) G.scatola(-70+R()*140,.02,-6+R()*60,2.4,.1,1.6,R()*3,G.tono('#8c9560',.2)); G.tipo=0;
  muroC(G,-40,40,-12,12,3.6,[{u:40,w:3.6,b:0,h:5.2,arco:true}],null,'#a96f4c'); merli(G,-40,-2,-12,12); merli(G,2,40,-12,12);
  casa(G,-10,-18,6,7,8,{}); casa(G,-3,-19,5,7,10,{col:INT2,liscio:true}); casa(G,9,-18,6,7,9,{}); casa(G,17,-20,5,7,7.2,{});
  acqua(G,.7,-90,90,-11.6,70,'#6d8a8e','#a9bcae',.2);
  /* alberi: alcuni in piedi, mezzi sommersi; altri sradicati, coricati col groviglio delle radici */
  function albero(x,z,h){ G.tipo=6; G.cilindro(x,0,z,h*.045,h*.5,'#6b4e30',6,h*.03); G.tipo=3; var Pn=new PL.Penna(G,M0(),8); [[0,.62],[.28,.75],[-.3,.7],[.1,.9]].forEach(function(q,k){ Pn.ell(V(x+q[0]*h*.4,h*(.4+q[1]*.5),z+(k%2?.1:-.1)*h),[h*.3,h*.2,h*.28],['#6f8440','#7d9148','#5f7537'][k%3]); }); }
  if(PL.det) albero=function(x,z,h){ PL.det.albero(G,x,0,z,h*1.15,'leccio'); };
  [[-17,6,6],[-9,12,5.4],[14,7,6],[20,15,5.6],[-21,14,5]].forEach(function(q){ albero(q[0],q[1],q[2]); });
  [[-6,3,.5,6],[8,9,-.3,5.5],[-2,18,1.1,5],[11,20,.2,5],[-14,22,-.6,5.5]].forEach(function(q,k){ var c=V(q[0],1.1,q[1]), d=V(Math.cos(q[2]),.12,Math.sin(q[2])), Pn=new PL.Penna(G,M0(),8); G.tipo=0; Pn.arto(c,c.clone().addScaledVector(d,q[3]),.34,.15,'#6b4e30',true); for(var j=0;j<6;j++) Pn.arto(c,c.clone().add(V((R()-.5)*1.6,.4+R()*1.3,(R()-.5)*1.6)),.12,.04,'#5a3e26',true); Pn.ell(c.clone().addScaledVector(d,q[3]*.9),[1.1,.7,1.1],'#6f8440'); });
  for(i=0;i<5;i++) uo(G,POP[i],-4+i*1.5,.02,-9.4+(i%2)*.6,PI*.5,'fermo',{alto:1.7,fine:9});
  return esci(G,{cx:0,cz:5,w:48,el:21,y:6},{raggio:54,nb:.06,sole:[-.85,.22,.45],csole:[1.5,1.0,.62],ccielo:[.5,.55,.78],isole:1.3,icielo:.95,amb:.16}); };
/* ---------- la leggenda: l'angelo sul mausoleo di Adriano, in controluce al tramonto (schema della leggenda: nessuna fonte ne da' la figura) ---------- */
Q.angelo=function(){ var G=new S(), i, R=dado(1260);
  /* il tamburo visto dal basso: blocchi, cornice, secondo ordine; il tumulo e la base della statua */
  G.tipo=1; G.cilindro(0,-40,0,34,32,'#cdbfa2',56,34); G.cilindro(0,-8,0,34.6,1.6,'#e0d6bd',56,34.6); G.cilindro(0,-6.4,0,31,2.8,'#c3b698',56,31); G.cilindro(0,-3.6,0,28.4,1.4,'#e0d6bd',56,28.4);
  G.tipo=3; G.cilindro(0,-2.2,0,27.5,2.2,'#6f7a4a',56,19); G.cilindro(0,0,0,15,2.1,'#6f7a4a',56,6.4); G.tipo=1; G.cilindro(0,2.1,0,6.4,3.4,'#d2c7ac',24,5.6); G.cilindro(0,5.5,0,4.2,.8,'#e0d6bd',24,3.8);
  for(i=0;i<9;i++){ var a=i*2*PI/9+.3; PL.uomo(G,{x:Math.cos(a)*33,y:-6.4,z:Math.sin(a)*33,ry:-a,alto:3.4,posa:'fermo',veste:'#d8cfb8',fine:6}); }
  var MA=new THREE.Matrix4().makeTranslation(0,6.3,0).multiply(new THREE.Matrix4().makeRotationY(-PI/2)).multiply(new THREE.Matrix4().makeScale(2.1,2.1,2.1)), A=new PL.Penna(G,MA,14), P=V; G.tipo=0;
  /* il corpo: la statuina di sempre, con la veste lunga; la destra cala la spada verso il fodero che pende all'anca sinistra */
  var U=PL.uomo(G,{x:0,y:6.3,z:0,ry:-PI/2,alto:6.9,posa:'parla',veste:'#ece0c8',lunga:true,orlo:'#c9a24a',cintura:'#c9a24a',manto:'#d8c7a4',capelli:'#8a5f32',lunghi:true,pelle:'#e2bd98',spada:[.12,-.72,-.62],ritocca:{Bd:[34,26,74],Bs:[-6,20,52]},fine:14}), B=new PL.Penna(G,U.M,14);
  B.arto(P(.16,1.0,-.2),P(.02,.32,-.36),.034,.026,'#5a4530',true).ell(P(.165,1.03,-.195),[.045,.03,.045],'#c9a24a');
  /* ali aperte, mezze alzate: un braccio dalla spalla al polso, remiganti a ventaglio dal polso, secondarie lungo il braccio e due file di copritrici sopra, tutte penne arrotondate */
  [1,-1].forEach(function(l){ var C=['#efe4cd','#e2d3b5','#d2bf9c'], k, u, S0=V(-.3,2.42,l*.16), Wp=V(-.5,3.45,l*1.12);
    function piuma(r,a,len,w,x,col){ var d=V(-.06,Math.cos(a),l*Math.sin(a)); A.ell(r.clone().addScaledVector(d,len*.5).add(V(x,0,0)),[.028,len*.54,w],col,[l*a,0,0]); }
    for(k=0;k<9;k++){ u=k/8; piuma(Wp,.16+u*1.35,2.15-u*.75,.135,-.07-.008*k,C[(k+1)%2+1]); }
    for(k=0;k<9;k++){ u=k/8; piuma(Wp.clone().lerp(S0,u*.92),1.55+u*1.05,1.4-u*.25,.14,-.06-.006*k,C[k%2+1]); }
    for(k=0;k<7;k++){ u=k/6; piuma(Wp,.12+u*1.4,1.12-u*.3,.13,-.01,C[k%2]); }
    for(k=0;k<8;k++){ u=k/7; piuma(Wp.clone().lerp(S0,u*.92),1.5+u*1.0,.78-u*.12,.13,0,C[k%2]); }
    for(k=0;k<8;k++){ u=k/7; piuma(Wp.clone().lerp(S0,u*.95),1.4+u*.95,.4,.11,.04,C[0]); }
    A.arto(S0,Wp,.13,.1,C[0]); A.ell(Wp,[.1,.13,.13],C[0]); });
  return esci(G,{cx:0,cz:2,w:30,el:-6,y:8.2},{raggio:50,nb:.08,sole:[.9,.3,.32],csole:[3,1.75,.85],ccielo:[.62,.5,.66],isole:1.25,icielo:.42,amb:.06,espo:1}); };
})();
