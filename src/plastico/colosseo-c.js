/* Gladiatori (scambio a ciclo), Telemaco, ultime cacce: fotogrammi del plastico per «Il Colosseo, storia di un luogo» (24 dicembre 2026). Pose e armi sono uno schema, senza sangue. */
(function(){
var H=PL.colH, S=H.S, dado=H.dado, E=H.E, d=H.d, pi=H.pi, K=H.K, suolo=H.suolo, Q=H.Q, chiusa=H.chiusa, ALTO=H.ALTO, VG=H.VG, TR=K.TR, MA=K.MA, LE=K.LE, MT=K.MT, TRS=K.TRS;
function duo(nome,f,vo,vv,op){ Q[nome]=chiusa(f,vo,op); Q[nome+'_v']=function(){ var r=chiusa(f,vv||vo,op)(); r.L=810; r.A=1080; return r; }; }
function mixa(a,b,f){ return a.map(function(v,i){ return Array.isArray(v)?mixa(v,b[i],f):v+(b[i]-v)*f; }); }
function mixp(a,b,f){ var o={}; for(var k in a) o[k]=Array.isArray(a[k])?mixa(a[k],b[k],f):a[k]+(b[k]-a[k])*f; return o; }
function lerp(a,b,f){ return a+(b-a)*f; }
function sm(f){ f=Math.max(0,Math.min(1,f)); return f*f*(3-2*f); }
/* i fotogrammi chiave: tempo, [x del reziario, posa, direzione e sporgenza del tridente], [x del murmillone, posa, spada, scudo [cx,cy,cz,gira]] */
var RG={L:6,H:.9,C:0,Bd:[70,20,70],Bs:[34,24,60],Gd:[-14,8,10],Gs:[24,8,30]}, RA={L:20,H:.8,C:-4,Bd:[100,10,20],Bs:[30,18,60],Gd:[-32,8,22],Gs:[50,8,52]}, RB={L:2,H:.9,C:0,Bd:[64,18,70],Bs:[150,24,30],Gd:[-10,8,10],Gs:[18,8,26]}, RT={L:14,H:.86,C:-4,Bd:[64,18,70],Bs:[84,12,12],Gd:[-24,8,18],Gs:[40,8,46]};
var MG={L:8,H:.9,C:0,Bd:[60,20,60],Bs:[55,12,55],Gd:[-18,6,12],Gs:[28,6,40]}, MP={L:12,H:.86,C:0,Bd:[70,14,50],Bs:[62,12,62],Gd:[-24,6,16],Gs:[40,6,46]}, MC={L:-12,H:.86,C:-18,Bd:[40,40,50],Bs:[50,20,80],Gd:[30,8,40],Gs:[-6,8,36]};
var KR=[[0,-3.7,RG,[.2,.98,0]],[.16,-2.5,RA,[.985,-.1,0]],[.30,-2.7,RA,[.985,-.1,0]],[.42,-3.8,RB,[.3,.95,0]],[.56,-3.8,RB,[.3,.95,0]],[.66,-3.5,RT,[.3,.95,0]],[.84,-3.6,RT,[.3,.95,0]],[.94,-3.7,RG,[.2,.98,0]],[1,-3.7,RG,[.2,.98,0]]];
var KM=[[0,3.5,MG,[.5,.8,0],[.34,.8,-.42,.5]],[.16,3.7,MP,[.5,.8,0],[.55,.86,-.3,.25]],[.30,3.5,MP,[.5,.8,0],[.55,.86,-.3,.25]],[.42,3.2,MG,[.95,.3,0],[.34,.8,-.42,.5]],[.56,3.1,MG,[.95,.3,0],[.34,.8,-.42,.5]],[.74,3.3,MP,[.5,.8,0],[.5,.86,-.3,.3]],[.84,3.9,MC,[.2,-.9,0],[.2,.74,-.42,.5]],[.94,3.5,MG,[.5,.8,0],[.34,.8,-.42,.5]],[1,3.5,MG,[.5,.8,0],[.34,.8,-.42,.5]]];
function chiave(T,u){ var i=0; while(i<T.length-2&&u>=T[i+1][0]) i++; var a=T[i], b=T[i+1], f=sm((u-a[0])/(b[0]-a[0])); return {a:a,b:b,f:f}; }
function reteDisco(G,c,r,ang,tilt){ var P=new PL.Penna(G,new THREE.Matrix4(),6), V3=THREE.Vector3, n=11, i, j, pt=[], col='#efe2bd';
  function p(rr,t){ var x=rr*Math.cos(t+ang), z=rr*Math.sin(t+ang), y=z*Math.sin(tilt); z=z*Math.cos(tilt); return new V3(c[0]+x,c[1]+y,c[2]+z); }
  for(i=0;i<n;i++){ P.arto(p(0,0),p(r,i*2*pi/n),.03,.03,col,1); } [.34,.67,1].forEach(function(f){ for(i=0;i<n;i++) P.arto(p(r*f,i*2*pi/n),p(r*f,(i+1)*2*pi/n),.03,.03,col,1); }); }
function scambio(G,u,solo){ var ka=chiave(KR,u), kb=chiave(KM,u), x=lerp(ka.a[1],ka.b[1],ka.f), po=mixp(ka.a[2],ka.b[2],ka.f), td=ka.a[3].map(function(v,i){ return lerp(v,ka.b[3][i],ka.f); }), x2=lerp(kb.a[1],kb.b[1],kb.f), p2=mixp(kb.a[2],kb.b[2],kb.f), sp=kb.a[3].map(function(v,i){ return lerp(v,kb.b[3][i],kb.f); }), sc=mixa(kb.a[4],kb.b[4],kb.f);
  var ur=PL.uomo(G,{x:x,y:0,z:-13.6,ry:.06,alto:ALTO,posa:'fermo',ritocca:po,veste:'#2f7a62',orlo:'#e3c56a',cintura:'#c9a24a',maniche:false,corazza:'#dca67c',pelle:'#dca67c',fine:12});
  H.tridente(G,ur,td,.95,.75); if(u<.46||u>.9) H.rete(G,ur);
  else if(u<.66){ var m=ur.mani[1], w=new THREE.Vector3(m.x,m.y,m.z).applyMatrix4(ur.M); reteDisco(G,[w.x,w.y+1.1,w.z],1.3,u*60,.2); }
  else if(u<.9){ var f=(u-.66)/.24, a0=new THREE.Vector3(ur.mani[1].x,ur.mani[1].y,ur.mani[1].z).applyMatrix4(ur.M); reteDisco(G,[lerp(a0.x,x2-.4,sm(f)),lerp(a0.y+1.2,3.4,sm(f)),lerp(a0.z,-14.4,sm(f))],lerp(1.1,3.4,sm(f)),u*50,lerp(.2,.5,f)); }
  var um=PL.uomo(G,{x:x2,y:0,z:-14.4,ry:pi-.06,alto:ALTO,posa:'fermo',ritocca:p2,veste:'#f0e6cf',orlo:'#a8322a',cintura:'#c9a24a',elmo:'#b9a35e',cresta:'#a8322a',spada:sp,maniche:false,corazza:'#cf966c',pelle:'#cf966c',fine:12}); H.scudone(G,um,sc[0],sc[1],sc[2],sc[3]);
  var ar=u<.62?0:u<.8?(u-.62)/.18:u<.9?1:1-(u-.9)/.1, az=lerp(-19.8,-15.6,sm(ar)), ax=lerp(.1,.2,sm(ar));
  PL.uomo(G,{x:ax,y:0,z:az,ry:-pi/2-.25,alto:ALTO*.93,posa:'parla',ritocca:{Bd:[lerp(70,150,sm(ar)),20,lerp(60,10,sm(ar))]},veste:'#f1ead9',lunga:true,orlo:'#8d2f2a',lancia:[.25,1,0],asta:[.9,.3],grossa:.03,fine:12}); }
function sfGlad(G){ H.sfondoArena(G); H.orme(G); }
/* sfondo senza figure, e un fotogramma per volta (gl00...gl23) */
Q.gladsfondo=chiusa(function(G){ sfGlad(G); H.tagliaSud(G,-2); },VG,{raggio:16});
Q.glfig=chiusa(function(G){ scambio(G,0,1); },VG,{raggio:16});
var NG=24;
for(var i=0;i<NG;i++) (function(i){ Q['gl'+(i<10?'0':'')+i]=function(){ var f=chiusa(function(G){ scambio(G,i/NG,1); },VG,{raggio:16,ombraterra:.34}); var r=f(); return r; }; })(i);
/* Telemaco: il monaco scende fra i due e allarga le braccia (14 fotogrammi, senza ciclo) */
var NT=14;
function monaco(G,u){ var f=sm(u), z=lerp(-20.5,-14.2,Math.min(1,u/.7)), br=sm((u-.62)/.38), pas=u<.7?(Math.floor(u*18)%2?'passo2':'passo1'):'parla';
  PL.uomo(G,{x:lerp(-.6,.1,Math.min(1,u/.7)),y:0,z:z,ry:-pi/2,alto:ALTO,posa:pas,ritocca:u<.7?{}:{Bd:[lerp(10,86,br),lerp(10,76,br),lerp(10,20,br)],Bs:[lerp(10,86,br),lerp(10,76,br),lerp(10,20,br)],L:0},veste:'#4a3d33',lunga:true,cintura:'#b9a27a',barba:2,barbacol:'#5a4535',manto:'#3a3029',fine:12}); }
function telFig(G,u){ var rg=PL.uomo(G,{x:lerp(-3.5,-4.2,sm((u-.7)/.3)),y:0,z:-14.6,ry:.1,alto:ALTO,posa:'fermo',veste:'#2f7a62',orlo:'#e3c56a',cintura:'#c9a24a',maniche:false,corazza:'#dca67c',pelle:'#dca67c',fine:12}); H.tridente(G,rg,[.05,1,0],1.0,.72); H.rete(G,rg);
  var mg=PL.uomo(G,{x:lerp(3.5,4.2,sm((u-.7)/.3)),y:0,z:-14.6,ry:pi-.1,alto:ALTO,posa:'fermo',ritocca:{},veste:'#f0e6cf',orlo:'#a8322a',cintura:'#c9a24a',elmo:'#b9a35e',cresta:'#a8322a',spada:[.35,-.9,0],maniche:false,corazza:'#cf966c',pelle:'#cf966c',fine:12}); H.scudone(G,mg,.2,.74,-.42,.5); monaco(G,u); }
Q.telsfondo=chiusa(function(G){ sfGlad(G); H.tagliaSud(G,-2); },VG,{raggio:16});
for(i=0;i<NT;i++) (function(i){ Q['tl'+(i<10?'0':'')+i]=function(){ return chiusa(function(G){ telFig(G,i/(NT-1)); },VG,{raggio:16,ombraterra:.34})(); }; })(i);

/* ---------- le ultime cacce (523): l'arena piena di vita, da vicino ---------- */
var VCA={cx:0,cz:-6,w:104}, VCV={cx:0,cz:-6,w:94};
function grata(G,k){ var a=k*d, p=E(43.4,a), c=-a; G.tipo=0; G.scatola(p[0],0,p[1],.5,3.3,3,c,'#2c241d'); for(var j=-4;j<=4;j++){ var q=[p[0]+Math.sin(c)*.3*0+j*.3*Math.sin(c), p[1]+j*.3*Math.cos(c)]; G.scatola(p[0]-.28*Math.cos(c)+j*.3*Math.sin(c)*-1*0,0,p[1]+j*.3*Math.cos(c),.06,3.3,.06,c,'#8a6a3a'); } }
duo('cacce2',function(G){ H.terreno(G,{pieno:1,colore:function(){ return '#d8c6a2'; }}); H.gradinate(G,{resta:function(k,i,f){ return f.g<2||((k*5+Math.floor(i/3))%13)>2; }}); H.portico(G,{senzaTetto:1}); H.anelloFuori(G,{quota:H.intero}); H.arena(G,'#d9b982'); H.corona(G,43,44.3,4.1,4.9,'#f0e5cf'); H.folla(G,{piena:.34,fino:1});
  for(var k=0;k<80;k+=10) if(k%20) grata(G,k+3); [4,16,24,36,44,56,64,76].forEach(function(k){ grata(G,k+.5); });
  /* il riparo di canne e la ruota */ G.tipo=6; for(var j=0;j<14;j++){ var a=j*2*pi/14; G.scatola(-12+1.35*Math.cos(a),0,-2+1.35*Math.sin(a),.12,2.6,.12,0,'#bfa763'); } G.cilindro(-12,2.6,-2,1.6,.8,'#c7b16b',10,.05); G.tipo=0;
  G.tipo=6; G.scatola(10,0,5.4,.5,3.6,.5,0,LE); G.scatola(10,0,1.4,.5,3.6,.5,0,LE); G.scatola(10,3.4,3.4,.5,.5,4.5,0,LE); G.tipo=0; },VCA,VCV);
})();
