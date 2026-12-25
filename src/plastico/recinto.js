/* 24 dicembre 2026 (l'utente: «fai capire meglio che i visigoti trovando il corpo del loro re smettono di combattere e mostra il ritiro anche dei romani»): aggiunte cerca0 e cerca1 (Giordane 214: «diutius exploratum... inter densissima cadavera»),
   canti col corteo in quattro passi (214: «cantibus honoratum inimicis spectantibus abstulerunt»), consiglio (215-216, Gregorio di Tours II 7), i Franchi e le partenze una dopo l'altra (Gregorio II 7). */
/* Il campo di Attila il giorno dopo la battaglia (Giordane 212-218): cerchio di carri, arcieri «intra septa castrorum locatis», trombe, Goti e Romani tenuti lontano, il rogo di selle, il corpo di Teodorico, la partenza dei Visigoti.
   Forma e grandezza del campo, numero e posto degli uomini sono uno schema; i colori dicono la parte. */
(function(){ var S=PL.Solidi, dado=PL.dado, V=PL.v3, PI=Math.PI, M0=function(){ return new THREE.Matrix4(); };
function suolo(x,z){ var r=Math.hypot(x,z); return (.35*Math.sin(x*.12+1)*Math.sin(z*.1)+.12*Math.sin(x*.4+z*.3))*Math.min(1,Math.max(.15,(r-9)/20)); }
function mac(x,z){ return .5+.27*Math.sin(x*.12+Math.sin(z*.1)*1.7)+.23*Math.sin(z*.21+1+Math.sin(x*.17)); }
function prato(G,ampio){ G.tipo=3; var p=1.6, R=dado(5), a0=new THREE.Color('#b7b56c'), b0=new THREE.Color('#8c9a50'), A=ampio||46; for(var x=-A;x<A;x+=p) for(var z=-A-26;z<A;z+=p){ var c='#'+a0.clone().lerp(b0,Math.max(0,Math.min(1,mac(x,z)))).getHexString(); function q(a,b){ return [a,suolo(a,b),b]; } G.quad(q(x,z),q(x,z+p),q(x+p,z+p),q(x+p,z),c); }
  for(var i=0;i<2400;i++){ var a=(R()-.5)*A*1.8, b=-A+R()*A*1.8, t=R()<.6?'#7d8a42':'#c0b468'; for(var k=0;k<4;k++){ var h=.18+R()*.3,u=a+(R()-.5)*.3,w=b+(R()-.5)*.2; G.tri([u-.04,suolo(u,w),w],[u+.04,suolo(u,w),w],[u+(R()-.5)*.2,suolo(u,w)+h,w],G.tono(t,.16)); } } G.tipo=0; }
var RC=11.5, NC=21;
function carri(G,aperto){ var R=dado(31); for(var i=0;i<NC;i++){ var a=i/NC*2*PI+.07, w=(R()-.5)*.24, d=(R()-.5)*.5; if(aperto&&i===4) continue; PL.carro(G,Math.cos(a)*(RC+d),Math.sin(a)*(RC+d)*.92,-a-PI/2+w+(i%2?PI:0),R,i); } }
var AL=2.55; function U(G,x,z,ry,posa,o){ return PL.uomo(G,Object.assign({alto:AL,x:x,z:z,y:suolo(x,z),ry:ry,posa:posa,fine:10},o||{})); }
var UN={veste:'#7a3f98',calzoni:'#4a3a52',elmo:'#8d7ba0',barba:1}, VI={veste:'#2f6ea8',calzoni:'#50606c',capelli:'#a9773a',lunghi:1,barba:1,scudo:{tondo:1,col:'#1f62a3',bordo:'#dfe8ee'},lancia:true}, RO={veste:'#c23a2c',calzoni:'#7b5a3c',elmo:'#c3c8c8',cresta:'#d9b04c',scudo:{col:'#c22f24',bordo:'#f2d78c'},lancia:true};
var FA={veste:'#c08a12',calzoni:'#5f4a30',capelli:'#d9b56a',lunghi:1,barba:1,scudo:{tondo:1,col:'#b98410',bordo:'#fff0cf'},lancia:true};
function dentro(G,o){ var R=dado(9), i; for(i=0;i<27;i++){ var a=(i+.5)/27*2*PI+.05+(i%2)*.012, r=RC-2.1-(i%2)*.55; U(G,Math.cos(a)*r,Math.sin(a)*r*.92,-a+(i%3-1)*.07,o&&o.quieti?'fermo':'arco',Object.assign({arco:1},UN,{capelli:['#2c211a','#3a2a1c','#4a3323'][i%3],veste:['#7a3f98','#6b3a86','#8a4aa6','#5f3478'][i%4]})); }
  if(!(o&&o.soloArcieri)) for(i=0;i<13;i++){ var b=R()*6.28, q=3.6+R()*3.4; U(G,Math.cos(b)*q,Math.sin(b)*q*.9,R()*6.28,i%3?'lancia':'fermo',Object.assign({lancia:true,scudo:{tondo:1,col:'#6a2f8a',bordo:'#e3cdf0'}},UN)); } }
function tromba(G,x,z,ry){ U(G,x,z,ry,'fermo',Object.assign({ritocca:{Bd:[62,12,58],Bs:[50,-10,60]}},UN)); var k=AL/1.75,c=Math.cos(ry)*k,s=-Math.sin(ry)*k,y=suolo(x,z)+1.62*k,P=new PL.Penna(G,M0(),9); P.arto(V(x+c*.14,y-.02,z+s*.14),V(x+c*1.25,y+.34,z+s*1.25),.03,.05,'#e0b64a').arto(V(x+c*1.25,y+.34,z+s*1.25),V(x+c*1.5,y+.43,z+s*1.5),.06,.24,'#e8c25a'); }
function attila(G,x,z,ry,posa,o){ return U(G,x,z,ry,posa,Object.assign({veste:'#5a2a76',orlo:'#d9b04c',calzoni:'#3a2a42',manto:'#8e2c3a',clamide:1,capelli:'#2c211a',barba:1,diadema:'#e6c15c',alto:AL*1.12,fine:16},o||{})); }
function selle(G,k){ var P=new PL.Penna(G,M0(),10), n=0; for(var l=0;l<5;l++) for(var i=0;i<(5-l)*3;i++){ if(n++>45*k) return; var a=i/((5-l)*3)*6.28+l*.5, r=(5-l)*.44, x=Math.cos(a)*r,z=Math.sin(a)*r,y=.25+l*.42, c=['#8a4f2a','#6d3d22','#a3632f','#5a3220'][(i+l)%4], t=V(-Math.sin(a),0,Math.cos(a));
    P.ell(V(x,y,z),[.42,.16,.3],c); P.arto(V(x,y,z).addScaledVector(t,-.36),V(x,y+.34,z).addScaledVector(t,-.42),.09,.06,c).arto(V(x,y,z).addScaledVector(t,.36),V(x,y+.28,z).addScaledVector(t,.44),.09,.06,c); } }
/* i Visigoti a sinistra (ovest: se ne andranno verso Tolosa), i Romani a destra davanti, i Franchi a destra dietro (nord-est): posti scelti da noi */
function fuori(G,vis,rom,fra){ var R=dado(21), i, k; for(i=0;i<52;i++){ var a=i/52*2*PI+.09, r=RC+8.2+(i%4)*1.6+R()*.9, x=Math.cos(a)*r*1.12, z=Math.sin(a)*r*.88, dx=Math.cos(a)>.05, fr=dx&&Math.sin(a)<.05; if(fr?!fra:dx?!rom:!vis) continue; if(vis==='giro'&&z>10&&Math.abs(x-5)<8) continue; U(G,x,z,Math.atan2(z,-x),i%7===3?'colpito':i%4===1?'passo1':i%4===2?'colpisce':'lancia',Object.assign({},fr?FA:dx?RO:VI,i%7===3?{giu:i%2?1.45:-1.45,scudo:null,lancia:null}:{})); }
  /* scudi a riparo dalle frecce */ }
function frecceATerra(G){ var R=dado(4),P=new PL.Penna(G,M0(),6); for(var i=0;i<260;i++){ var a=R()*6.28,r=RC+3+R()*14,x=Math.cos(a)*r*1.08,z=Math.sin(a)*r*.9,y=suolo(x,z), d=V(-Math.cos(a)*.5,.86,-Math.sin(a)*.5); P.arto(V(x,y,z),V(x,y,z).addScaledVector(d,.8),.03,.028,'#c9a870').arto(V(x,y,z).addScaledVector(d,.6),V(x,y,z).addScaledVector(d,.82),.07,.05,'#f4ecd8'); } }
function scudi(G){ var R=dado(77),P=new PL.Penna(G,M0(),12); for(var i=0;i<46;i++){ var a=R()*6.28,r=RC+7+R()*15,x=Math.cos(a)*r*1.1,z=Math.sin(a)*r,c=['#c22f24','#1f62a3','#e08316','#6a2f8a','#f4efe2','#2f7a4a'][i%6], n=V((R()-.5)*.3,1,(R()-.5)*.3); if(z>22||z<-34) continue; P.disco(V(x,suolo(x,z)+.09,z),n,.34,.34,'#efe2bd',.045).disco(V(x,suolo(x,z)+.12,z),n,.28,.28,c,.045); } }
function esci(G,vista,o,L,A){ var g=new THREE.Group(); g.add(G.maglia()); return {gruppo:g,vista:vista,opzioni:Object.assign({nb:.04,raggio:52,sole:[-.6,.72,.42],csole:[1.12,1,.84],isole:1.12,icielo:.95,amb:.2,espo:1.08},o||{}),L:L||1200,A:A||1100}; }
var LARGA={cx:0,cz:-1.6,w:42,el:36,y:0};
function corpo(G,x,z,ry){ var c=Math.cos(ry),s=-Math.sin(ry), P=new PL.Penna(G,M0(),8); [-.6,.6].forEach(function(d){ P.arto(V(x-c*2-s*d,1.8,z-s*2+c*d),V(x+c*2-s*d,1.8,z+s*2+c*d),.05,.05,'#7a5636'); }); PL.uomo(G,{alto:2.3,x:x-c*1.15,z:z-s*1.15,y:1.95,ry:ry,giu:1.53,posa:'fermo',ritocca:{L:4,Bd:[12,4,30],Bs:[14,4,40],Gd:[4,4,6],Gs:[2,4,6]},veste:'#2f6ea8',orlo:'#e6c15c',manto:'#7a1f2b',capelli:'#d8d2c4',barba:2,lunghi:1,corona:'#e6c15c',fine:14});
  [-1.7,1.7].forEach(function(u,j){ [-.6,.6].forEach(function(d,k){ U(G,x+c*u-s*d,z+s*u+c*d,ry,(j+k)%2?'passo1':'passo2',Object.assign({},VI,{scudo:null,lancia:null,ritocca:{Bd:[40,10,60],Bs:[40,10,60]}})); }); }); }
function giro(v,ro,fr){ AL=2.55; var G=new S(); prato(G); carri(G); dentro(G); selle(G,1); attila(G,3.6,1.4,-2.7,'fermo'); fuori(G,v,ro,fr); frecceATerra(G); scudi(G); return esci(G,LARGA); }
/* ---------- le scene da vicino: sullo sfondo un pezzo del cerchio di carri, con gli arcieri unni che guardano ---------- */
var OS={veste:'#e08a1e',calzoni:'#6b5136',capelli:'#a9773a',lunghi:1,barba:1}, VICINA={cx:0,cz:-3.4,w:12.5,el:24,y:.6}, CORT={cx:-1.4,cz:2.2,w:13,el:24,y:.9}, VOPZ={nb:.03,raggio:24};
function carriV(G,zc){ var R=dado(31); for(var i=2;i<9;i++){ var a=i/NC*2*PI+.07; PL.carro(G,Math.cos(a)*RC*1.02,zc+Math.sin(a)*RC*.92,-a-PI/2+(R()-.5)*.2+(i%2?PI:0),R,i); }
  for(i=0;i<11;i++){ var b=.42+i*.226, q=RC-2.2-(i%2)*.5; U(G,Math.cos(b)*q,zc+Math.sin(b)*q*.92,-b+(i%3-1)*.1,i%4===1?'lancia':'fermo',Object.assign(i%4===1?{lancia:true}:{arco:1},UN,{capelli:['#2c211a','#3a2a1c','#4a3323'][i%3]})); } }
function giuC(G,b,x,z,ry,sup){ var c=(AL/1.75)*.85, v=sup?1:-1; return U(G,x+v*Math.cos(ry)*c,z-v*Math.sin(ry)*c,ry,sup?'fermo':'colpito',Object.assign({giu:v*1.47,fine:12},b,{scudo:null,lancia:null,arco:null,y:suolo(x,z)+.13},sup?{ritocca:{Bd:[20,40,20],Bs:[30,34,30],Gd:[8,12,10],Gs:[-4,10,16]}}:{})); }
function terraV(G){ prato(G,24); }
/* i caduti: piu' fitti attorno al re quando fitto e' vero */
function caduti(G,seme,n,vuoti,cx,cz,lx,lz){ var R=dado(seme), P=new PL.Penna(G,M0(),12), T=[VI,UN,OS,VI,UN,RO], k=0, t=0; while(k<n&&t++<600){ var x=cx+(R()-.5)*lx, z=cz+(R()-.5)*lz; if(vuoti.some(function(q){ return Math.hypot((x-q[0]),(z-q[1])*1.1)<(q[2]||1.25); })) continue; vuoti.push([x,z,1.32]); giuC(G,T[k%6],x,z,R()*6.28,k%2); 
    var u=x+(R()-.5)*1.8, w=z+(R()-.5)*1.6, c=['#1f62a3','#6a2f8a','#e08316','#c22f24'][k%4], nn=V((R()-.5)*.3,1,(R()-.5)*.3); if(k%2) P.disco(V(u,suolo(u,w)+.07,w),nn,.36,.36,'#efe2bd',.045).disco(V(u,suolo(u,w)+.1,w),nn,.3,.3,c,.045).disco(V(u,suolo(u,w)+.14,w),nn,.1,.1,'#e3c56a',.06); else { var an=R()*3; P.arto(V(u,suolo(u,w)+.05,w),V(u+Math.cos(an)*1.9,suolo(u,w)+.07,w+Math.sin(an)*1.9),.02,.02,'#7a5a38'); } k++; } }
function re(G,x,z,ry,y){ return U(G,x,z,ry,'fermo',{y:y==null?suolo(x,z)+.13:y,giu:1.5,fine:18,ritocca:{L:2,Bd:[14,8,36],Bs:[14,10,44],Gd:[4,5,8],Gs:[-2,5,4]},veste:'#2f6ea8',orlo:'#e6c15c',calzoni:'#50606c',manto:'#8e2c3a',capelli:'#d8d2c4',barba:2,barbacol:'#d8d2c4',lunghi:1,corona:'#e6c15c'}); }
var TOR={veste:'#2a679f',orlo:'#e6c15c',calzoni:'#50606c',capelli:'#c08a45',lunghi:1,barba:1,manto:'#f0e6cf',clamide:1,diadema:'#e6c15c',fine:18};
function scenaV(seme,n,piu){ AL=1.8; var G=new S(); terraV(G); carriV(G,-20.4); caduti(G,seme,n,[[0,2.2,2.4],[-3,2.2,2.4],[3,2.2,2.4],[-6,2.2,2.4],[6,2.2,2.4]],0,-3,14,4); return G; }
function cerca(m){ AL=1.8; var G=new S(), k=AL/1.75, L=Object.assign({},VI,{lancia:null,scudo:null}), X=1.5, Z=1.6; terraV(G); carriV(G,-20.4);
  PL.cavallo(G,{x:X+2.6,z:Z-1.7,y:suolo(X+2.6,Z-1.7)+.24,ry:2.6,lato:1.45,col:'#5a3a26',fine:12,sella:'#8e2c3a'});
  re(G,X+1,Z,.12);
  var vu=[[X,Z,1.7],[X+1.2,Z,1.4],[X-1,Z,1.4],[X+2.6,Z-1.7,1.7]].concat(m?[[.55,.35,1.05],[3.1,.1,1],[-.7,2.5,1],[-2.2,.9,1.1],[-4.4,1.6,1.2],[-3.6,3.7,1.1],[4.9,3.2,1.1]]:[[-5.2,2.9,1.2],[-2.7,-1.4,1.1],[-1.9,3.4,1.2],[-4.6,-.4,1.2],[4.9,3,1.2],[-.7,.1,1.1],[2.2,4.4,1.1]]);
  caduti(G,2147,15,vu,1.2,.9,8.2,7.4); caduti(G,99,14,vu,0,0,14.4,11);
  if(!m){ U(G,-5.2,2.9,.25,'passo1',L); U(G,-2.7,-1.4,-.5,'fermo',Object.assign({},L,{ritocca:{L:46,H:.82,C:14,Bd:[62,8,16],Bs:[54,8,20],Gd:[-14,6,24],Gs:[30,6,40]}})); U(G,-1.9,3.4,2.7,'inginocchio',L); U(G,-4.6,-.4,.9,'fermo',Object.assign({},L,{ritocca:{L:-4,C:-6,Bd:[120,14,60],Bs:[18,10,30]}})); U(G,4.9,3,2.5,'fermo',Object.assign({},L,{ritocca:{L:40,H:.84,C:16,Bd:[58,10,18],Bs:[50,8,24],Gd:[-10,6,20],Gs:[26,6,36]}})); U(G,-.7,.1,-.9,'passo2',TOR); U(G,2.2,4.4,-2.2,'passo1',L); }
  else { U(G,.55,.35,-.95,'inginocchio',TOR); U(G,-2.2,.9,-.35,'fermo',Object.assign({},L,{ritocca:{L:-2,C:-6,Bd:[166,12,8],Bs:[20,12,40]}})); U(G,-.7,2.5,.55,'inginocchio',L); U(G,3.1,.1,-1.95,'fermo',Object.assign({},L,{ritocca:{L:12,C:26,Bd:[42,-2,96],Bs:[42,-2,96]}})); U(G,-4.4,1.6,.05,'corre',L); U(G,-3.6,3.7,.35,'corre2',L); U(G,4.9,3.2,2.7,'corre',L); }
  return esci(G,VICINA,VOPZ); }
/* il corteo: un passo per tavola, fondo trasparente; sotto ogni uomo un'ombra piatta */
function corteo(f){ AL=1.8; var G=new S(), P=new PL.Penna(G,M0(),14), z=2.2, posa=function(i){ return [['passo1',null],['fermo',{Gd:[8,4,20],Gs:[4,4,6]}],['passo2',null],['fermo',{Gd:[4,4,6],Gs:[8,4,20]}]][(f+(i%2)*2)%4]; };
  function om(x,w,a){ P.disco(V(x+.32,.012,w-.12),V(0,1,0),a||.62,.3,'#8d8f4d',.006); }
  function uno(b,x,w,i,ri,o){ var q=posa(i); om(x,w); return PL.uomo(G,Object.assign({alto:AL,x:x,z:w,y:0,ry:0,posa:q[0],fine:14},b,o||{},{ritocca:Object.assign({},q[1]||{},ri||{})})); }
  var L=Object.assign({},VI,{lancia:null,scudo:null}), SP={Bd:[34,16,112],Bs:[34,16,112]}, i;
  om(0,z,2.5); [-.5,.5].forEach(function(d){ P.arto(V(-2,1.5,z+d),V(2,1.5,z+d),.045,.045,'#7a5636'); }); for(i=0;i<7;i++) P.arto(V(-1.2+i*.4,1.5,z-.5),V(-1.2+i*.4,1.5,z+.5),.03,.03,'#8a6540'); P.disco(V(0,1.56,z),V(0,1,0),1.35,.44,'#8e2c3a',.05);
  re(G,.95,z,0,1.68);
  [[-1.65,-.5],[-1.65,.5],[1.65,-.5],[1.65,.5]].forEach(function(q,j){ uno(L,q[0],z+q[1],j,SP); });
  uno(Object.assign({},L,{scudo:{tondo:1,col:'#8e2c3a',bordo:'#e6c15c',umbone:'#e6c15c',k:1.15}}),3.5,z-.45,0,{C:14}); uno(Object.assign({},L,{spada:[.1,1,0]}),3.5,z+.55,1,{C:14,Bd:[40,10,66]});
  uno(TOR,-3.2,z,1,{C:20,Bd:[30,-2,80],Bs:[30,-2,80]});
  [-4.5,-5.5,-6.5].forEach(function(x,j){ [-.55,.55].forEach(function(d,h){ uno(Object.assign({},VI,{scudo:null,lancia:[.3,-1,0],asta:[.55,1.3]}),x,z+d,j+h,{C:12}); }); });
  return esci(G,CORT,VOPZ,1248,400); }
/* Torismondo vuole attaccare, Ezio lo trattiene e gli indica la strada di casa */
function consiglio(){ AL=1.82; var G=new S(), L=Object.assign({},VI); prato(G,24);
  [[-2.9,-3.1,.3,'#5a3a26'],[-.9,-3.7,.15,'#8a6a48'],[2.7,-3.3,PI-.25,'#e4dccb']].forEach(function(q){ PL.cavallo(G,{x:q[0],z:q[1],y:suolo(q[0],q[1]),ry:q[2],col:q[3],fine:14,sella:q[0]<1?'#2f6ea8':'#8e2c3a'}); });
  U(G,-.74,1.2,-2.25,'fermo',Object.assign({},TOR,{fine:26,ry:0,spada:[-.2,1,.1],ritocca:{L:4,C:-2,Bd:[66,14,46],Bs:[10,14,34],Gd:[-12,8,8],Gs:[20,8,14]}}));
  U(G,.74,1.4,2.75,'parla',{fine:26,veste:'#b5352a',orlo:'#e6c15c',calzoni:'#7b5a3c',capelli:'#5a4433',barba:1,manto:'#7a1f2b',clamide:1,ritocca:{L:3,C:0,Bd:[74,-6,8],Bs:[84,62,6],Gd:[8,6,6],Gs:[-8,6,4]}});
  [[-2.5,.2,.5],[-3.1,1.7,.35],[-2.2,-1,-.1]].forEach(function(q,j){ U(G,q[0],q[1],q[2]-.6,'lancia',L); }); [[2.5,.4,2.7],[3.2,1.8,2.9],[2.1,-1,3.2]].forEach(function(q,j){ U(G,q[0],q[1],q[2],'lancia',RO); });
  return esci(G,{cx:0,cz:-.7,w:6.6,el:15,y:.95},{nb:.016,raggio:14}); }
PL.recintoA={UN:UN,VI:VI,RO:RO,FA:FA,OS:OS,TOR:TOR,RC:RC,NC:NC};      // per recinto-b.js
PL.opere.recinto={quadri:{
  assedio:function(){ AL=2.55; var G=new S(); prato(G); carri(G); dentro(G); tromba(G,-5.4,5.6,PI*.9+.6); tromba(G,6,5.2,-.8); tromba(G,0,-7.6,PI/2); attila(G,0,.6,-.5,'parla'); fuori(G,1,1,1); frecceATerra(G); scudi(G); return esci(G,LARGA); },
  /* le partenze: tutti ancora attorno al campo; poi senza Visigoti; poi soli Romani */
  tutti:function(){ return giro(1,1,1); }, partenza:function(){ return giro(0,1,1); }, romani:function(){ return giro(0,1,0); },
  cerca0:function(){ return cerca(0); }, cerca1:function(){ return cerca(1); },
  canti:function(){ var G=scenaV(77,5,.5); return esci(G,VICINA,VOPZ); },
  corteo0:function(){ return corteo(0); }, corteo1:function(){ return corteo(1); }, corteo2:function(){ return corteo(2); }, corteo3:function(){ return corteo(3); },
  consiglio:function(){ return consiglio(); },
  vuoto:function(){ AL=2.55; var G=new S(), i; prato(G); carri(G,1); dentro(G,{quieti:1,soloArcieri:1}); selle(G,.3); attila(G,1.2,14.5,-PI/2+.2,'fermo'); [[-1.6,12.8],[3.6,13],[-.2,10.4],[2.2,9.4]].forEach(function(q,k){ U(G,q[0],q[1],-PI/2+(k-1.5)*.15,k%2?'passo1':'passo2',Object.assign({lancia:true,scudo:{tondo:1,col:'#6a2f8a',bordo:'#e3cdf0'}},UN)); }); frecceATerra(G); scudi(G); return esci(G,LARGA); },
  rogo:function(){ AL=1.78; var G=new S(), i; prato(G,24); carri(G); selle(G,1); attila(G,3.1,1.5,-2.5,'fermo'); [[-3.4,.8,'porta',.1],[-4.6,2.4,'porta',.4]].forEach(function(q){ U(G,q[0],q[1],q[3],q[2],UN); var P=new PL.Penna(G,M0(),9); P.ell(V(q[0]+.35,1.5,q[1]),[.42,.16,.3],'#8a4f2a'); }); U(G,1.2,4,1.9,'fermo',UN); U(G,-1.4,4.4,1.3,'lancia',Object.assign({lancia:true},UN)); U(G,5.4,-.6,-2.9,'lancia',Object.assign({lancia:true,scudo:{tondo:1,col:'#6a2f8a',bordo:'#e3cdf0'}},UN)); [-5.8,-2.4,2.6,6].forEach(function(x,k){ U(G,x,-6.6+Math.abs(x)*.25,PI/2,'arco',Object.assign({arco:1},UN)); }); tromba(G,-6.6,-1.2,PI*.85); return esci(G,{cx:0,cz:-1.6,w:14.5,el:24,y:1.2},{nb:.03,raggio:26}); }
}}; })();
