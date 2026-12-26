/* Valle, abitato, crolli a stati, fortezza costruita a stati, fulmine, cava, speroni: tavole nuove per «Il Colosseo, storia di un luogo» (24 dicembre 2026). Schemi: le fonti non dicono come caddero le arcate né come si costruì la fortezza. */
(function(){
var H=PL.colH, S=H.S, dado=H.dado, E=H.E, P=H.P, d=H.d, pi=H.pi, K=H.K, suolo=H.suolo, misto=H.misto, Q=H.Q, chiusa=H.chiusa, TR=K.TR, TRS=K.TRS, MA=K.MA, MT=K.MT, TE=K.TE, PR=K.PR, LE=K.LE, TERRA=K.TERRA, V3=H.V3, V1=H.V1, V2=H.V2;
function duo(nome,f,vo,vv,op){ Q[nome]=chiusa(f,vo,op); Q[nome+'_v']=function(){ var r=chiusa(f,vv||vo,op)(); r.L=810; r.A=1080; return r; }; }

/* ---------- 1. la valle: acqua solo nel punto piu' basso, strade asciutte, santuario, fontana, poche case ---------- */
var VV={cx:-15,cz:-14,w:480}, VVV={cx:-40,cz:-14,w:440};
duo('valle2',function(G){ var R=dado(3);
  H.terreno(G,{pieno:1,colore:function(x,z){ var e=Math.hypot((x-18)/92,(z+14)/44); return misto('#7f9368',PR,(e-.95)*3.2); }});
  G.tipo=5; for(var k=0;k<40;k++){ var a=k*pi/20,b=a+pi/20; function p(t){ var r=1+.12*Math.sin(t*3+1); return [14+50*r*Math.cos(t),.35,-14+17*r*Math.sin(t)]; } G.tri([14,.35,-14],p(b),p(a),'#86aaa0'); }
  /* il ruscello arriva da est (dalla parte di via Labicana), per il terreno basso, ed entra nello stagno: stessi punti in RUSCELLO di js/infografiche.js */
  var RS=[[58,-13],[92,-4],[112,12],[132,30],[160,42],[200,49],[250,56],[334,60]]; G.tipo=5; for(k=0;k<RS.length-1;k++){ var A=RS[k],B=RS[k+1],L=Math.hypot(B[0]-A[0],B[1]-A[1]),n=Math.ceil(L/4),nx=-(B[1]-A[1])/L*2.4,nz=(B[0]-A[0])/L*2.4; for(var j=0;j<n;j++){ var x0=A[0]+(B[0]-A[0])*j/n,z0=A[1]+(B[1]-A[1])*j/n,x1=A[0]+(B[0]-A[0])*(j+1.04)/n,z1=A[1]+(B[1]-A[1])*(j+1.04)/n; function v(x,z){ return [x,suolo(x,z)+.3,z]; } G.tri(v(x0-nx,z0-nz),v(x0+nx,z0+nz),v(x1+nx,z1+nz),'#86aaa0'); G.tri(v(x0-nx,z0-nz),v(x1+nx,z1+nz),v(x1-nx,z1-nz),'#86aaa0'); } } G.tipo=0;
  H.via(G,[[-290,10],[-190,42],[-123.3,56.5],[-20,100],[80,140],[190,160],[290,190]],8,'#d8c49c',.5,3);
  H.via(G,[[-170,-200],[-140,-90],[-123.3,56.5],[-96,140],[-110,240]],8,'#d8c49c',.5,3);
  H.metaSudans(G,0);      // la fontana di Augusto sull'incrocio
  /* santuario: un tempietto con quattro colonne, schema */ var sx=-142,sz=90,sy=suolo(sx,sz); G.tipo=1; G.scatola(sx,sy,sz,14,1.2,11,.2,MA); [-5,-1.7,1.7,5].forEach(function(u){ G.cilindro(sx+u*Math.cos(.2)+4.4*Math.sin(.2),sy+1.2,sz-u*Math.sin(.2)+4.4*Math.cos(.2),.45,5,MA,8,.4); }); G.scatola(sx,sy+1.2,sz,10,5,6,.2,'#e8dcc0'); G.tetto(sx,sy+6.2,sz,13,11,2.6,.2,TE,MA); G.tipo=0;
  [[-168,12,.3],[-150,-30,.8],[-60,98,.1],[-30,128,.4],[-190,70,.2],[-125,128,-.2],[40,130,.1],[-92,-30,.5]].forEach(function(q,i){ H.casa(G,q[0],q[1],14+R()*8,9+R()*3,5+(i%3)*1.6,q[2]); });
  H.bosco(G,[[-190,-60],[-170,-120],[-60,-150],[40,-160],[130,-130],[200,-20],[190,90],[-210,150],[30,170],[-80,90]],13,R);
  for(var i=0;i<110;i++){ var q=[18+(R()-.5)*180,-14+(R()-.5)*60]; G.tipo=3; G.cilindro(q[0],0,q[1],.5+R()*.5,1.4+R()*1.4,G.tono('#7f8f4e',.3),5,.05); } G.tipo=0; },VV,VVV);

/* ---------- l'abitato: l'anello esterno ancora intero (80 arcate), ripari, recinti ---------- */
function abitatoF(G){ H.medioevo(G); H.piazza(G,{manca:function(k){ return k>4&&k<38; }}); H.arena(G,'#b9a070',3); H.anelloFuori(G,{quota:H.intero,atticoCol:TRS}); H.gradinate(G,{resta:H.restaMarmo(.5,1),senzaBocche:1}); H.ossatura(G,H.rovinaDentro(.12)); H.ripari(G); H.sparsi(G,150,function(R){ var a=(.08+R()*.84)*pi,r=1.02+R()*.16; return [100*r*Math.cos(a),84*r*Math.sin(a)]; },12,1.6); H.sparsi(G,60,function(R){ var a=R()*6.28,r=R(); return [38*r*Math.cos(a),22*r*Math.sin(a)]; },13,1.3); H.cespugli(G,120,14,function(R){ var a=R()*6.28,r=R(); return [40*r*Math.cos(a),0,24*r*Math.sin(a)]; }); }
duo('abitato2',abitatoF,V3,V3);

/* ---------- i crolli, a stati ---------- */
function crepe(G,k0,k1){ var R=dado(41), c='#2b221b'; G.tipo=0; for(var k=k0;k<=k1;k++){ var a=(k+.5)*d, y=2+R()*4, i; for(i=0;i<9;i++){ var a1=a+(R()-.5)*.018, y1=y+3.8+R()*1.6; G.quad(P(94.3,a-.004,y-.18),P(94.3,a1-.004,y1-.18),P(94.3,a1+.004,y1+.18),P(94.3,a-.004,y+.18),c); a=a1; y=y1; if(y>34) break; } } }
function quotaTratto(k0,k1){ return function(k){ k=(k+80)%80; if(k>=k0&&k<=k1){ var e=Math.min(k-k0,k1-k); return e===0?30:e===1?14:0; } return 48.5; }; }
function statoCrollo(G,n){ H.medioevo(G); H.piazza(G,{manca:function(k){ return k>3&&k<39; }}); H.arena(G,'#b0a06c',3);      /* nord, gradoni, strutture e piante sono gli stessi in tutti gli stati: cambia solo il lato sud (25 dicembre 2026) */
  var qu=n<=1?H.intero:n===2?quotaTratto(10,28):H.rottura;
  H.anelloFuori(G,{quota:qu,senzaLoggia:1,atticoCol:TRS}); H.anelloDentro(G,H.orlo); H.gradinate(G,{resta:H.restaMarmo(.2,2),senzaBocche:1}); H.ossatura(G,H.rovinaDentro(.3));
  if(n===2){ H.cumulo(G,{k0:9,k1:29,r0:76,r1:114,h:13,blocchi:900,col:'#d3bd94',seme:33}); H.cumulo(G,{k0:6,k1:32,r0:80,r1:95,h:6,blocchi:300,col:'#c9b28a',seme:35}); } if(n===3) H.cumulo(G,{k0:3,k1:41,r0:76,r1:121,h:17,blocchi:1700,col:'#d3bd94'});
  H.cespugli(G,220,15,function(R){ if(R()<.5){ var a=R()*6.28,r=R(); return [40*r*Math.cos(a),0,24*r*Math.sin(a)]; } var b=R()*6.28,p=E(50+R()*10,b); return [p[0],8,p[1]]; }); }
[0,1,2,3].forEach(function(n){ duo('crl'+n,function(G){ statoCrollo(G,n); },V3,V3); });

/* ---------- la fortezza dei Frangipane, costruita a stati: murature delle arcate a est, torre, palazzo, cortile, porta ---------- */
var VF={cx:30,cz:-14,w:250}, VFV={cx:40,cz:-12,w:200};
function murature(G,k0,k1,n,col){ var R=dado(5); for(var k=k0;k<=k1;k++) for(var i=0;i<2;i++){ var q=H.PIANI[i], m=(k+.5)*d, A=E(86.5,k*d), B=E(86.5,(k+1)*d), nx=-Math.cos(m)/86.5, nz=-Math.sin(m)/70.5, l=Math.hypot(nx,nz), c=[(A[0]+B[0])/2+nx/l*.9,(A[1]+B[1])/2+nz/l*.9], ang=-Math.atan2(B[1]-A[1],B[0]-A[0]); G.tipo=2; G.scatola(c[0],q[0]+(i?1.1:.3),c[1],4.4,q[2]*.95,.8,ang,G.tono(col||'#b8805a',.1)); G.tipo=0; if(n){ G.scatola(c[0]+nx/l*.45,q[0]+(i?1.1:.3)+q[2]*.45,c[1]+nz/l*.45,.35,1.9,.12,ang,'#2a1f18'); } } }
function torre(G){ var x=112,z=-24,y=suolo(x,z); G.tipo=2; G.scatola(x,y-2,z,15,38,15,.2,'#b87350'); G.tipo=0; for(var a=0;a<4;a++) for(var j=-3;j<=3;j+=1){ var u=a%2?[a>1?7:-7,j*2.1]:[j*2.1,a?7:-7], c=Math.cos(.2),s=Math.sin(.2); G.scatola(x+u[0]*c+u[1]*s,y+36,z-u[0]*s+u[1]*c,1.3,2,1.3,.2,'#b87350'); } G.tipo=2; G.scatola(x,y+36,z,13,.6,13,.2,'#8a5a3f'); G.tipo=0; }
function palazzo(G){ var x=134,z=6,y=suolo(x,z); G.tipo=2; G.scatola(x,y-2,z,36,19,16,.2,'#cfa07a'); G.tetto(x,y+17,z,36,16,4,.2,TE,'#cfa07a'); G.tipo=0; [[-10,0],[0,0],[10,0]].forEach(function(f){ G.scatola(x+f[0]*Math.cos(.2)+8.05*Math.sin(.2),y+7,z-f[0]*Math.sin(.2)+8.05*Math.cos(.2),2.2,3.2,.2,.2,'#2a1f18'); }); }
function cortile(G,aperta){ var pts=[[104,-52],[160,-42],[164,36],[112,44]], y; G.tipo=2; for(var i=0;i<4;i++){ var a=pts[i], b=pts[(i+1)%4], L=Math.hypot(b[0]-a[0],b[1]-a[1]), ang=-Math.atan2(b[1]-a[1],b[0]-a[0]), mx=(a[0]+b[0])/2, mz=(a[1]+b[1])/2; y=suolo(mx,mz); if(i===1){ G.scatola(mx,y-1,mz-22,L*.34,5.6,1.6,ang,'#9a6f4d'); G.scatola(mx,y-1,mz+22,L*.34,5.6,1.6,ang,'#9a6f4d'); if(!aperta){ G.tipo=6; G.scatola(mx,y,mz,L*.3,5,1.4,ang,'#6b4a2a'); G.tipo=2; } } else G.scatola(mx,y-1,mz,L,5.6,1.6,ang,'#9a6f4d'); G.tipo=6; for(var j=0;j<L/2.4;j++){ var f=j/(L/2.4), px=a[0]+(b[0]-a[0])*f, pz=a[1]+(b[1]-a[1])*f; G.cilindro(px,suolo(px,pz)+4.2,pz,.18,2.2,LE,4,.02); } G.tipo=2; } G.tipo=0; }
function fortF(G,n){ H.medioevo(G); H.piazza(G,{manca:function(k){ return k>3&&k<39; }}); H.arena(G,'#aca46a',3); H.anelloFuori(G,{quota:H.rottura,senzaLoggia:1,atticoCol:TRS}); H.anelloDentro(G,H.orlo); H.gradinate(G,{resta:H.restaMarmo(.1,2),senzaBocche:1}); H.ossatura(G,H.rovinaDentro(.36)); H.cumulo(G,{k0:3,k1:41,r0:76,r1:117,h:13,blocchi:1200});
  if(n>=1) murature(G,n===1?70:64,76,n>=2,'#b8805a'); if(n>=2) murature(G,64,76,1); if(n>=3) torre(G); if(n>=4) palazzo(G); if(n>=5) cortile(G,n===5);
  H.cespugli(G,200,16,function(R){ if(R()<.4){ var a=R()*6.28,r=R(); return [40*r*Math.cos(a),0,24*r*Math.sin(a)]; } var b=R()*6.28,p=E(50+R()*23,b); return [p[0],R()<.5?9:24,p[1]]; }); }
for(var nf=0;nf<=4;nf++) (function(n){ duo('frt'+n,function(G){ fortF(G,n); },VF,VFV); })(nf);
/* la porta si chiude: il sesto stato e' il quinto con il battente chiuso (n=6 -> cortile chiuso) */
duo('frt5',function(G){ fortF(G,4); cortile(G,true); },VF,VFV); duo('frt6',function(G){ fortF(G,4); cortile(G,false); },VF,VFV);

/* ---------- il fulmine: il Colosseo intero, poi la parte alta che brucia ---------- */
function fulmF(G,brucia){ H.terreno(G,{colore:function(){ return '#d5c49d'; }}); H.piazza(G); H.arena(G,'#e0c08a'); H.anelloFuori(G,{quota:H.intero}); H.gradinate(G); H.portico(G); var R=dado(8);
  if(brucia){ for(var k=14;k<=34;k++){ var a=(k+.5)*d; H.corona(G,75.7,91.9,47.2,47.9,'#3d2b22',k,k+1,1); } }
  H.metaSudans(G,0); H.colosso(G,true); }
Q.fulm0=chiusa(function(G){ fulmF(G,0); H.velario(G); },V2,{isole:1.0,icielo:1.3}); Q.fulm1=chiusa(function(G){ fulmF(G,1); H.velario(G); },V2,{isole:1.0,icielo:1.3});

/* ---------- la cava: senza i carri fermi (si muovono nella pagina) ---------- */
duo('cava2',function(G){ H.medioevo(G); H.piazza(G,{manca:function(k){ return k>3&&k<39; }}); H.arena(G,'#aca46a',3); H.anelloFuori(G,{quota:H.rottura,senzaLoggia:1,atticoCol:TRS}); H.anelloDentro(G,H.orlo); H.ossatura(G,H.rovinaDentro(.45)); H.cumulo(G,{k0:12,k1:32,r0:78,r1:104,h:5.5,blocchi:420}); [[96,60],[-20,98],[-96,62]].forEach(function(q,i){ H.gru(G,q[0],q[1],15,1.2+i); }); H.cespugli(G,380,17,function(R){ if(R()<.3){ var a=R()*6.28,r=R(); return [40*r*Math.cos(a),0,24*r*Math.sin(a)]; } var b=R()*6.28,p=E(50+R()*23,b); return [p[0],R()<.5?9:24,p[1]]; }); },V3,V3);

/* ---------- gli speroni: prima senza, poi Stern, poi anche Valadier ---------- */
function sper(G,n){ H.ottocento(G); H.arena(G,'#c9b283',3); H.anelloFuori(G,{quota:H.speronata,senzaLoggia:1,atticoCol:TRS}); H.anelloDentro(G,H.orlo); H.ossatura(G,H.rovinaDentro(.45));
  if(n>=1){ H.sperone(G,H.NORD1+1,1,45,11); }
  if(n>=2){ [[43,12.6,0],[42,12.6,0],[41,12.6,0],[43,24.6,1],[42,24.6,1],[43,36.7,2]].forEach(function(q){ var i=q[2],p=H.PIANI[i]; [94,86.5].forEach(function(r,j){ H.ordine(G,{r:r,y0:p[0],y1:p[1],luce:4.3,alta:p[2],soglia:i?1.1:.3,spesso:2.4,col:'#c0704d',tipo:2,bay:function(k){ return k===q[0]?{}:false; }}); }); H.corona(G,84.5,94.9,p[1],p[1]+.8,MA,q[0],q[0]+1,2); }); } }
[0,1,2].forEach(function(n){ duo('sp'+n,function(G){ sper(G,n); },V3,V3); });
})();
