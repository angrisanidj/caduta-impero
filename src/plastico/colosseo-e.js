/* La reggia di Nerone, il lago prosciugato da Vespasiano, la via dell'Impero: tavole di «Il Colosseo, storia di un luogo» (24 dicembre 2026).
   Fonti: src/testi/dossier/colosseo-infografica.md §§2, 3 e 7. La reggia e' scritta come funzione pulita (misure in metri) per la citta' 3D della versione 2.0: PL.reggiaNerone(G,{x0,zF,...}). Tutto e' schema. */
(function(){
var H=PL.colH, S=H.S, dado=H.dado, E=H.E, d=H.d, pi=H.pi, K=H.K, suolo=H.suolo, misto=H.misto, Q=H.Q, chiusa=H.chiusa, TR=K.TR, TRS=K.TRS, MA=K.MA, MT=K.MT, TE=K.TE, PR=K.PR, LE=K.LE, TERRA=K.TERRA;
function duo(nome,f,vo,vv,op){ Q[nome]=chiusa(f,vo,op); Q[nome+'_v']=function(){ var r=chiusa(f,vv||vo,op)(); r.L=810; r.A=1080; return r; }; }
var INT='#ecd9b6', INTS='#e3cfa8', TEG='#b9653f', ORO='#d6b04a', GRIGIO='#cfc9b8';

/* ---- il padiglione sull'Oppio: 280 x 60 m. Locale: u da ovest a est (0-280), v dal fronte sud verso nord (0-60). o: {x0, zF, y, aperto} ---- */
function reggiaNerone(G,o){ var x0=o.x0, zF=o.zF, y=o.y; function X(u){ return x0+u; } function Z(v){ return zF-v; }
  function blocco(u0,u1,v0,v1,y0,h,col,tetto){ var cx=X((u0+u1)/2), cz=Z((v0+v1)/2); G.tipo=0; G.scatola(cx,y0,cz,u1-u0,h,v1-v0,0,col); if(tetto){ G.tetto(cx,y0+h,cz,u1-u0,v1-v0,Math.min(5,(v1-v0)*.2),0,tetto,col,.4); } }
  function colonne(u0,u1,v,h,passo){ var n=Math.max(1,Math.round((u1-u0)/passo)); for(var i=0;i<=n;i++) G.cilindro(X(u0+(u1-u0)*i/n),y,Z(v),.5,h,MA,8,.44); }
  /* terrazza di fondazione */ G.tipo=1; G.scatola(X(140),y-12,Z(30),292,12,76,0,TR); G.tipo=0;
  /* portico lungo il lato sud, verso la valle */ G.tipo=1; colonne(0,280,3,7,5); G.scatola(X(140),y+7,Z(3),282,1,7,0,MA); G.tipo=0; G.tetto(X(140),y+8,Z(3),282,7,1.6,0,TEG,MA,.2);
  /* parte ovest: stanze attorno al cortile rettangolare con portico su tre lati */
  blocco(0,95,6,22,y,11,INT,TEG); blocco(0,95,46,60,y,11,INT,TEG); blocco(0,22,22,46,y,11,INT,TEG); blocco(70,95,22,46,y,11,INT,TEG);
  G.tipo=3; G.scatola(X(46),y+.05,Z(34),48,.12,24,0,'#e6d6b5'); G.tipo=0; colonne(22,70,24,5.4,4.2); colonne(22,70,44,5.4,4.2); [22,70].forEach(function(u){ for(var v=24;v<=44;v+=4.8) G.cilindro(X(u),y,Z(v),.45,5.4,MA,8,.4); });
  /* parte di mezzo e parte est: due grandi rientranze a cinque lati e, in mezzo, la sala ottagonale con la cupola */
  blocco(95,130,6,60,y,11,INT,TEG); blocco(130,280,34,60,y,12,INTS,TEG); blocco(130,148,6,34,y,11,INT,TEG); blocco(182,218,6,34,y,11,INT); blocco(252,280,6,34,y,11,INT,TEG);
  [165,235].forEach(function(uc){ var pv=[[uc-17,6],[uc+17,6],[uc+17,22],[uc,34],[uc-17,22]]; G.tipo=3; for(var i=0;i<5;i++){ var a=pv[i], b=pv[(i+1)%5]; G.tri([X(uc),y+.08,Z(18)],[X(a[0]),y+.08,Z(a[1])],[X(b[0]),y+.08,Z(b[1])],'#e6d6b5'); } G.tipo=0;
    for(i=1;i<5;i++){ var a2=pv[i], b2=pv[(i+1)%5]; if(i===4) b2=pv[0]; var L=Math.hypot(b2[0]-a2[0],b2[1]-a2[1]), ang=Math.atan2(b2[1]-a2[1],b2[0]-a2[0]); G.scatola(X((a2[0]+b2[0])/2),y,Z((a2[1]+b2[1])/2),L,7,1.4,ang,INT); } });
  var oc=[X(200),Z(24)]; G.scatola(oc[0],y+11,oc[1],26,.6,26,0,INTS); for(var i=0;i<8;i++){ var a=i*pi/4+pi/8, b=(i+1)*pi/4+pi/8; G.quad([oc[0]+9.5*Math.cos(a),y+11.6,oc[1]+9.5*Math.sin(a)],[oc[0]+9.5*Math.cos(b),y+11.6,oc[1]+9.5*Math.sin(b)],[oc[0]+9.5*Math.cos(b),y+17,oc[1]+9.5*Math.sin(b)],[oc[0]+9.5*Math.cos(a),y+17,oc[1]+9.5*Math.sin(a)],MA); }
  G.geo(new THREE.SphereGeometry(9.4,16,8,0,pi*2,0,pi/2),new THREE.Matrix4().makeTranslation(oc[0],y+17,oc[1]),GRIGIO);
  /* il secondo piano, arretrato e piu' leggero */ blocco(20,262,32,58,y+11,6.5,'#f1e3c4','#c98a62');
  return y; }
PL.reggiaNerone=reggiaNerone;

/* ---- il vestibolo sulla Velia: tre portici e il Colosso di bronzo dorato ---- */
function vestiboloNerone(G){ var y=suolo(-215,-30)*.75+3, ry=-.12, C=Math.cos(ry), s=Math.sin(ry); G.tipo=1; G.scatola(-222,-3,-28,128,y+3,86,ry,TR); G.tipo=0;
  [-68,-28,12].forEach(function(z){ G.scatola(-222,y,z,124,.6,10,ry,MA); for(var i=-60;i<=60;i+=4.6) [-3.8,3.8].forEach(function(b){ G.cilindro(-222+i*C+b*s,y+.6,z-i*s+b*C,.5,6,MA,6); }); G.scatola(-222,y+6.6,z,124,1,10,ry,MA); G.tetto(-222,y+7.6,z,124,10,1.8,ry,TEG,MA); });
  return y; }
function statuaOro(G,x,z,y){ var g=new S(); H.colosso(g,true,true); var dx=x-H.COLX,dz=z-H.COLZ,dy=y-suolo(H.COLX,H.COLZ), c=new THREE.Color(ORO).convertSRGBToLinear(); for(var i=0;i<g.p.length;i+=3){ G.p.push(g.p[i]+dx,g.p[i+1]+dy,g.p[i+2]+dz); G.n.push(g.n[i],g.n[i+1],g.n[i+2]); var base=g.c[i]>.3&&g.c[i+1]>.3&&g.c[i+2]>.3; G.c.push(base?g.c[i]:c.r,base?g.c[i+1]:c.g,base?g.c[i+2]:c.b); G.t.push(g.t[i/3]); } }

/* ---- il ninfeo sul fianco del Celio, contro il basamento del tempio di Claudio: tre ordini di nicchie, quattro bacini ---- */
function ninfeo(G,acqua){ var cx=70,cz=108,ry=-2.6, y=suolo(cx,cz)+2, C=Math.cos(ry), s=Math.sin(ry); function q(a,b){ return [cx+a*C+b*s,cz-a*s+b*C]; }
  G.tipo=1; G.scatola(cx,y-6,cz,64,6,10,ry,TRS); [0,1,2].forEach(function(i){ var w=60-i*4, h0=y+i*7; var p=q(0,4.6-i*1.2); G.tipo=0; G.scatola(p[0],h0,p[1],w,7,3.4,ry,INT); for(var j=-Math.floor(w/6);j<=Math.floor(w/6);j++){ var u=q(j*6,5.2-i*1.2); G.scatola(u[0],h0+.6,u[1],2.8,5,.5,ry,'#7b8f86'); var c=q(j*6+3,6.2-i*1.2); G.cilindro(c[0],h0,c[1],.5,6.6,MA,8,.42); } });
  var top=q(0,8); G.scatola(top[0],y+21,top[1],62,1.2,6,ry,MA);
  if(acqua) [[14,4.4,36],[24,3.5,28],[34,2.6,20],[44,1.7,12]].forEach(function(b,i){ var p=q(0,b[0]), L=b[2]; G.tipo=1; G.scatola(p[0],y-4+i*0,p[1],L,b[1]*.35,7,ry,TRS); G.tipo=5; G.scatola(p[0],y-4+b[1]*.3,p[1],L-1.6,.12,5.4,ry,'#7fb0ad'); G.tipo=0; }); }
/* ---- il lago, con le rive, i padiglioni e il bosco di Svetonio; f = quanto resta pieno (1 pieno, 0 asciutto) ---- */
function riva(t,sc){ var r=sc*(1+.07*Math.sin(t*2+.6)+.05*Math.sin(t*3)); return [97*r*Math.cos(t),86*r*Math.sin(t)]; }
function lagoF(G,f,o){ o=o||{}; var R=dado(4), i, k;
  for(k=0;k<90;k++){ var a=k*pi/45,b=a+pi/45,A=riva(a,1),B=riva(b,1),C=riva(a,1.05),D=riva(b,1.05), A2=riva(a,Math.max(.01,f)),B2=riva(b,Math.max(.01,f));
    if(o.fango){ G.tipo=3; G.tri([0,.1,0],[B[0],.1,B[1]],[A[0],.1,A[1]],G.tono('#7d6a4a',.1)); }
    if(f>.02){ G.tipo=5; G.tri([0,.5,0],[B2[0],.5,B2[1]],[A2[0],.5,A2[1]],'#5f9a9c'); }
    G.tipo=1; G.quad([A[0],.95,A[1]],[B[0],.95,B[1]],[D[0],.95,D[1]],[C[0],.95,C[1]],TR); G.quad([A[0],.3,A[1]],[B[0],.3,B[1]],[B[0],.95,B[1]],[A[0],.95,A[1]],TR); }
  G.tipo=0; }
function terrenoReggia(G,o){ o=o||{}; H.terreno(G,{pieno:1,colore:function(x,z){ var e=Math.hypot(x/104,z/92), c=misto('#83966a','#98a268',(e-1)*4);
    if(x>112&&x<225&&z>-95&&z<45) c=(Math.floor((x-112)/6)%2)?'#7a9650':'#9a8a56';          // vigne
    else if(x>-30&&x<150&&z>150&&z<235) c=((Math.floor(x/22)+Math.floor(z/22))%2)?'#c3b373':'#a3ad62';          // campi
    else if(x<-95&&z>60&&z<190) c='#8fa66a';          // pascolo
    return o.terra?misto(c,'#a89473',.35):c; }}); }
function bosco2(G,R,omessi){ var l=[]; for(var i=0;i<86;i++){ var a=R()*6.28,r=1.2+R()*1.0; l.push([97*r*Math.cos(a),86*r*Math.sin(a)]); } H.bosco(G,l.filter(function(q){ return !(q[0]<-150&&q[1]<40)&&!(q[1]<-125&&q[0]>-60)&&!(q[0]>-10&&q[0]<130&&q[1]>90&&q[1]<170); }),11,R); }
function padiglioni(G){ [[-120,40,-1.3],[-100,-70,-.8],[-40,-108,0],[40,-104,.2],[108,-62,.9],[126,22,1.4],[100,84,2.2],[-100,92,-2.2]].forEach(function(q){ var a=q[2]; var y=suolo(q[0],q[1]); G.tipo=0; G.scatola(q[0],y,q[1],14,5,7,a,INT); G.tetto(q[0],y+5,q[1],14,7,2.2,a,TEG,INT); for(var j=-3;j<=3;j++){ var c=Math.cos(a), s=Math.sin(a); G.cilindro(q[0]+j*2.2*c+4.6*s,y,q[1]-j*2.2*s+4.6*c,.32,4.6,MA,6); } }); }
var VRo={cx:-40,cz:-34,w:540}, VRv={cx:-40,cz:-30,w:430};
function reggiaScena(G,o){ o=o||{}; var R=dado(7); terrenoReggia(G); lagoF(G,1,{}); padiglioni(G); reggiaNerone(G,{x0:-60,zF:-146,y:suolo(80,-170)+1.2});
  var yv=vestiboloNerone(G); statuaOro(G,-196,-28,yv); ninfeo(G,true); bosco2(G,R);
  [[-150,110,.3],[-130,150,.5],[160,110,-.4],[190,60,.2],[-70,160,.1],[60,160,.3]].forEach(function(q,i){ H.casa(G,q[0],q[1],16+R()*8,10+R()*3,5+(i%3)*1.4,q[2]); });
  H.sparsi(G,0,function(){ return [0,0]; },1,1); }
duo('reggia',reggiaScena,VRo,VRv);
PL.reggiaScena=reggiaScena;

/* ---- il lago prosciugato: il livello cala, resta il fango con le pozze e la canaletta, poi lo scavo e l'anello di fondazione ---- */
function proscF(G,n){ var R=dado(9); terrenoReggia(G,{terra:n>=1?.5:0}); var f=[.55,.18,0][n]; lagoF(G,f,{fango:1}); padiglioni(G); reggiaNerone(G,{x0:-60,zF:-146,y:suolo(80,-170)+1.2}); var yv=vestiboloNerone(G); statuaOro(G,-196,-28,yv); ninfeo(G,n===0); bosco2(G,R);
  [[-150,110,.3],[-130,150,.5],[160,110,-.4],[190,60,.2]].forEach(function(q,i){ H.casa(G,q[0],q[1],16+R()*8,10+R()*3,5+(i%3)*1.4,q[2]); });
  if(n>=1){ G.tipo=5; [[-46,-30,10,6],[34,24,14,8],[-10,44,9,5],[52,-36,8,5]].forEach(function(p){ for(var k=0;k<14;k++){ var a=k*2*pi/14,b=a+2*pi/14; G.tri([p[0],.4,p[1]],[p[0]+p[2]*Math.cos(b),.4,p[1]+p[3]*Math.sin(b)],[p[0]+p[2]*Math.cos(a),.4,p[1]+p[3]*Math.sin(a)],'#6f9fa0'); } }); G.tipo=5; for(k=0;k<30;k++){ var u0=k/30,u1=(k+1)/30; G.quad([-60-u0*130,.35,-6+u0*0],[-60-u1*130,.35,-6],[-60-u1*130,.35,-2],[-60-u0*130,.35,-2],'#6f9fa0'); } G.tipo=0; }      // pozze e canaletta di scarico verso ovest
  if(n===2){ G.tipo=1; H.corona(G,46,96,-3,1.2,'#c9ad82'); H.corona(G,93,97,1.2,2.2,TR); G.tipo=0; for(var k2=0;k2<80;k2++){ var a=k2*d; [93,86.5,75].forEach(function(r,j){ if(k2%80>46&&j===0) return; var h=2.4+((k2*7+j)%4)*.5, p=E(r,a); G.tipo=1; G.scatola(p[0],1.2,p[1],2.6,h,2.2,-a,G.tono(TR,.12)); }); } G.tipo=0; [[-60,70],[90,60],[100,-60]].forEach(function(q,i){ H.gru(G,q[0],q[1],16,i*1.3); }); }
}
[0,1,2].forEach(function(n){ duo('prosc'+n,function(G){ proscF(G,n); },VRo,VRv); });

/* ---- la via dell'Impero (1932): quartiere, Velia, fori, strada. Schema: la pianta dei fori e del quartiere e' indicativa. Veduta dall'alto, dal Colosseo (in basso) verso piazza Venezia (in alto) ---- */
var VIO={cx:0,cz:-300,w:1180,y:0,el:48}, VIV={cx:0,cz:-300,w:760,y:0,el:48};
function quartiere(G,stato){ var R=dado(12), i, j, y;
  G.tipo=3; for(var x=-600;x<600;x+=30) for(var z=-880;z<260;z+=30) G.quad([x,0,z],[x+30,0,z],[x+30,0,z+30],[x,0,z+30],G.tono('#c8b88f',.05)); G.tipo=0;
  /* la Velia: una collina bassa fra il Colosseo e i fori */ if(stato<2){ G.tipo=3; for(var a=-120;a<120;a+=15) for(var b=-330;b<-150;b+=15){ var h=Math.max(0,1-Math.hypot(a/120,(b+240)/90))*14; if(h>.5) G.quad([a,h,b],[a+15,h,b],[a+15,h,b+15],[a,h,b+15],'#a99a6a'); } G.tipo=0; }
  /* i fori imperiali: lastricati di travertino con colonne, ai due lati della futura strada */ var fori=[[-90,-560,130,70],[60,-500,150,90],[-100,-470,120,60],[-70,-400,110,80]]; G.tipo=1; fori.forEach(function(f,k){ G.scatola(f[0],0,f[1],f[2],1.4,f[3],0,'#d9c8a2'); for(var c=-f[2]/2+4;c<f[2]/2;c+=8) G.cilindro(f[0]+c,1.4,f[1]-f[3]/2+2,.7,6,MA,6); }); G.tipo=0;
  /* il Colosseo e la sua base, in basso */ G.tipo=1; G.cilindro(0,0,120,100,34,TR,40,94); G.cilindro(0,34,120,94,6,MA,40,90); G.tipo=0;
  if(stato<2){ G.tipo=1; G.cilindro(-46,0,60,8,2,MA,16,7); G.scatola(-80,0,52,16,5,14,0,MA); G.tipo=0; }      // Meta Sudans e base del Colosso
  /* le case del quartiere Alessandrino: fitte, di colori diversi, tolte a ondate */ var tol=stato===0?0:stato===1?.55:1.2, COL=['#d8bc92','#e3cfa8','#c9a67a','#d9b38b','#e8d3ae','#cda27a']; G.tipo=0;
  for(i=0;i<5200;i++){ var x2=(R()-.5)*1000, z2=-700+R()*760, w=8+R()*14, dd=8+R()*10, h=9+R()*13; if(Math.abs(x2)<34&&stato>=2) continue; if(z2>-90&&z2<-40&&Math.abs(x2)<110) continue; var ok=true; fori.forEach(function(f){ if(Math.abs(x2-f[0])<f[2]/2+8&&Math.abs(z2-f[1])<f[3]/2+8) ok=false; }); if(!ok) continue; if(Math.hypot(x2,(z2-120)*.8)<125) continue;
    if(stato>=2) continue; var ondata=(z2+700)/760+(R()-.5)*.3; if(ondata<tol-.0&&stato>0){ if(stato===1&&R()<.5) continue; if(stato===2) continue; }
    y=0; if(stato<2){ var hh=Math.max(0,1-Math.hypot(x2/120,(z2+240)/90))*14; y=hh; } G.scatola(x2,y,z2,w,h,dd,(R()-.5)*.3,COL[(R()*6)|0]); G.tetto(x2,y+h,z2,w,dd,dd*.2,(R()-.5)*.3,TE,COL[(R()*6)|0]); }
  /* la strada dritta: da piazza Venezia al Colosseo */ if(stato===1){ G.tipo=1; G.scatola(0,0,-215,34,.5,230,0,'#8f8b86'); G.tipo=0; }
  if(stato>=2){ G.tipo=1; G.scatola(0,0,-320,34,.5,820-60,0,'#8f8b86'); for(j=0;j<34;j++) G.scatola(0,.52,-90-j*20,1.2,.1,9,0,'#e8e2d0'); G.tipo=0; }
  if(stato>=3){ var C2=['#b5312a','#2f4f86','#e8e2d4','#3f3a35','#6b8f4a','#c9a24a']; for(j=0;j<26;j++){ var cz=-100-j*19.5-(j%3)*3, cx=(j%2?9:-9); G.tipo=0; G.scatola(cx,.5,cz,5,2.2,9.6,0,C2[j%6]); G.scatola(cx,2.5,cz-.6,4.2,1.1,4.8,0,'#25303a'); } }
  /* la piazza Venezia in alto, con il monumento a Vittorio Emanuele (bianco) */ G.tipo=1; G.scatola(0,0,-740,90,16,40,0,MA); G.scatola(0,16,-740,70,5,24,0,MA); G.tipo=0; }
[0,1,2,3].forEach(function(n){ duo('via'+n,function(G){ quartiere(G,n); },VIO,VIV,{raggio:560}); });
})();
