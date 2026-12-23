/* «La vendetta di Cartagine?» (23 dicembre 2026). Tavole per l'infografica: la Cartagine punica coi suoi due porti, l'assedio casa per casa, il fuoco e Scipione che guarda,
   il sito vuoto, la colonia di Gracco e di Augusto, la Cartagine romana, la porta aperta del 439, il porto del 455, Belisario che entra, la cava.
   SCHEMI, tutti: la pianta dei porti segue la sagoma dei due bacini di «Karta Karthago fr.png» (Commons, pubblico dominio dichiarato, autore non indicato), ma le distanze fra la collina di Birsa, i porti e il mare sono ACCORCIATE
   di circa tre volte perche' stiano in una veduta; case, mura, templi, navi, persone, colori e il numero di ogni cosa sono di fantasia, non una ricostruzione. Il punto di vista e' sempre lo stesso: da est, dal golfo, verso la collina.
   Metri. x verso destra (il nord della pianta), z verso chi guarda (est, il mare). */
(function(){ var S=PL.Solidi, dado=PL.dado, V=PL.v3, PI=Math.PI, T=THREE, M0=function(){ return new T.Matrix4(); };
function mix(a,b,k){ return '#'+new T.Color(a).lerp(new T.Color(b),Math.max(0,Math.min(1,k))).getHexString(); }
function sm(t){ t=Math.max(0,Math.min(1,t)); return t*t*(3-2*t); }
function rum(x,z){ return .5+.28*Math.sin(x*.21+Math.sin(z*.17)*1.7)+.22*Math.sin(z*.37+1+Math.sin(x*.3)); }
/* ---- la geografia (schema): la collina a destra in fondo, il porto militare tondo con l'isola, quello commerciale lungo, il mare davanti ---- */
var BIRSA=[70,-110], MIL=[-20,10], COM=[-95,25];
function zc(x){ return 60+7*Math.sin(x*.03+1); }
function sdC(x,z,c,r){ return r-Math.hypot(x-c[0],z-c[1]); }
function sdB(x,z,x0,x1,z0,z1){ var dx=Math.max(x0-x,x-x1), dz=Math.max(z0-z,z-z1); return -(Math.max(dx,dz)>0?Math.hypot(Math.max(dx,0),Math.max(dz,0)):Math.max(dx,dz)); }
function bacino(x,z){ var a=Math.min(sdC(x,z,MIL,36),Math.hypot(x-MIL[0],z-MIL[1])-10), c=sdB(x,z,COM[0]-18,COM[0]+18,-10,zc(COM[0])+60), k=sdB(x,z,-80,-52,6,14); return Math.max(a,c,k); }
function hBase(x,z){ var b=bacino(x,z); if(b>0) return -3.2; var isl=10-Math.hypot(x-MIL[0],z-MIL[1]); if(isl>0) return 1.15;
  var zz=zc(x), t=Math.max(0,zz-z), h=Math.min(10,t*.05), r=Math.hypot(x-BIRSA[0],z-BIRSA[1]); h+=52*Math.exp(-Math.pow(r/56,2.2))+.8*Math.sin(x*.05)*Math.sin(z*.04);
  if(z>zz) h=.5-(z-zz)*.22; if(b>-5){ var w=sm((b+5)/5); h=h+(1.1-h)*w; } return h; }
function cBase(x,z,h){ var b=bacino(x,z); if(b>0) return ['#6d6a52',3]; if(b>-4.2||10-Math.hypot(x-MIL[0],z-MIL[1])>-4) return [mix('#d6c9a8','#c8bb98',rum(x*3,z*3)),1];
  if(h<.6&&z>zc(x)-3) return [mix('#dccb9d','#cfbd8e',rum(x,z)),3]; var m=rum(x,z), c=mix('#bba577','#a39a62',m); if(h>22) c=mix(c,'#c8b78f',sm((h-22)/16)*.7); if(m>.66) c=mix(c,'#8e9a58',.55); return [c,3]; }
function terra(G,o){ var p=o.p||3, x, z; for(x=o.x0;x<o.x1;x+=p) for(z=o.z0;z<o.z1;z+=p){ var a=o.h(x,z), b=o.h(x,z+p), c=o.h(x+p,z+p), d=o.h(x+p,z); if(Math.max(a,b,c,d)<-3.1) continue; var q=o.c(x+p/2,z+p/2,(a+b+c+d)/4); G.tipo=q[1]; G.quad([x,a,z],[x,b,z+p],[x+p,c,z+p],[x+p,d,z],q[0]); } G.tipo=0; }
function mare(G,o){ PL.mare(G,Object.assign({p:3,k:.2,a:'#2b6f84',b:'#58a0ac'},o)); }
/* ---- le case ---- */
var CALCE=['#ece1c8','#e4d3ac','#d9c49a','#efe6d2','#d3bd92'], TETTO='#b8613a', INFISSO='#3a2c22', PORTA='#5d4025';
function casa(G,x,y,z,w,d,h,ry,o){ o=o||{}; var c=Math.cos(ry), s=Math.sin(ry), R=o.R||dado(Math.round(Math.abs(x)*7+Math.abs(z)*13)+3), wall=o.col||CALCE[Math.floor(R()*CALCE.length)], tp=G.tipo, i, f, nf=Math.max(1,Math.floor(h/3.3));
  function L(a,b){ return [x+a*c+b*s,z-a*s+b*c]; } G.tipo=0; G.scatola(x,y-4,z,w,h+4,d,ry,wall);
  if(!o.senzaDettagli){ for(f=0;f<nf;f++){ var yb=y+f*3.3+(f?1.1:1.3);
    [[1,w],[-1,w]].forEach(function(q){ var n=Math.floor(q[1]/3.4); for(i=0;i<n;i++){ if(R()<.35) continue; var a=-q[1]/2+(i+.5)*q[1]/n, p=L(a,q[0]*d/2); G.scatola(p[0],yb,p[1],.85,1.2,.18,ry,INFISSO); G.scatola(p[0],yb-.14,p[1],1.1,.14,.3,ry,'#f0e6d0'); } });
    [[1,d],[-1,d]].forEach(function(q){ var n=Math.floor(q[1]/3.4); for(i=0;i<n;i++){ if(R()<.4) continue; var b=-q[1]/2+(i+.5)*q[1]/n, p=L(q[0]*w/2,b); G.scatola(p[0],yb,p[1],.18,1.2,.85,ry,INFISSO); } }); }
    var pa=L(-w/2+1.4+R()*(w-2.8),d/2); G.scatola(pa[0],y,pa[1],1.1,2.1,.2,ry,PORTA); }
  if(o.tetto){ G.tipo=4; var ca=o.sx||w, cb=o.sz||d; G.tetto(x,y+h,z,ca,cb,Math.min(2.6,cb*.28),ry,o.tegola||TETTO,wall,.5); }
  else { var pc=mix(wall,'#fff6e0',.25); G.scatola(x,y+h,z,w+.1,.7,.3,ry,pc); [[0,d/2],[0,-d/2]].forEach(function(q){ var p=L(0,q[1]); G.scatola(p[0],y+h,p[1],w+.1,.7,.32,ry,pc); }); [[w/2],[-w/2]].forEach(function(q){ var p=L(q[0],0); G.scatola(p[0],y+h,p[1],.32,.7,d-.2,ry,pc); });
    if(R()<.4){ var up=L((R()-.5)*w*.4,(R()-.5)*d*.4); G.scatola(up[0],y+h,up[1],w*.35,2.6,d*.35,ry,wall); } }
  G.tipo=tp; }
/* un tratto di mura con merli, e torri */
function muro(G,pts,h,t,col,o){ o=o||{}; var i, hh=o.h||function(){ return 0; };
  for(i=0;i<pts.length-1;i++){ var A=pts[i], B=pts[i+1], dx=B[0]-A[0], dz=B[1]-A[1], L=Math.hypot(dx,dz), ry=Math.atan2(-dz,dx), y0=Math.min(hh(A[0],A[1]),hh(B[0],B[1]))-2, m=[(A[0]+B[0])/2,(A[1]+B[1])/2];
    G.tipo=1; G.scatola(m[0],y0,m[1],L,h+2,t,ry,col); G.tipo=0;
    for(var u=.8;u<L-.4;u+=2.4){ var p=[A[0]+dx*u/L,A[1]+dz*u/L]; G.scatola(p[0],y0+h+2,p[1],1.2,.9,t*.5,ry,mix(col,'#fff0d0',.12)); } }
  if(o.torri) pts.forEach(function(P,k){ if(k%(o.torri)) return; var y0=hh(P[0],P[1])-2; G.tipo=1; G.scatola(P[0],y0,P[1],t*2.4,h+5,t*2.4,0,mix(col,'#ffffff',.06)); G.tipo=0; G.scatola(P[0],y0+h+5,P[1],t*2.8,.8,t*2.8,0,mix(col,'#fff0d0',.2)); }); G.tipo=0; }
/* le fiamme: colori piu' chiari del bianco, cosi' brillano; il fumo sale a palle scure */
function fiamma(G,x,y,z,s,R,F){ R=R||Math.random; var q=s||1, P=new PL.Penna(G,M0(),6), i, n=6; G.tipo=0;
  for(i=0;i<n;i++){ var a=i*2.1+R()*2, d=(i?1:0)*.5*q, bx=x+Math.cos(a)*d, bz=z+Math.sin(a)*d, hh=(2.2+R()*2.6)*q*(i?1:1.35), lean=(R()-.35)*.9*q;
    P.arto(V(bx,y,bz),V(bx+lean,y+hh,bz+(R()-.5)*.7*q),.62*q,.05*q,i%3===0?[3,1.9,.5]:[2.4,.8,.1],1); }
  P.arto(V(x,y,z),V(x+.1*q,y+2.6*q,z),.34*q,.04*q,[3.2,2.8,1.4],1);
  if(F) F.push({x:x,y:y+1.5*q,z:z,col:'#ff9a3c',f:3.4*q,d:26*q}); }
function fumo(G,x,y,z,n,s,R,vento){ var P=new PL.Penna(G,M0(),7), i; for(i=0;i<n;i++){ var k=i/n, r=(1.4+k*3.4)*s; P.ell(V(x+(vento||0)*k*k*10+(R()-.5)*r*.6,y+k*14*s+r,z+(R()-.5)*r*.6),[r,r*.9,r],mix('#4b4540','#7a726a',k*.6+R()*.15)); } }
/* i soldati e la gente: colori */
var ROM={veste:'#a83a2e',calzoni:'#7a5a3a',corazza:'#8d939a',elmo:'#a9afb4',cresta:'#c9a24a',scudo:{col:'#8f2a22',bordo:'#e6cb84'},maniche:true,fine:9},
    PUN={veste:'#e8dcc0',calzoni:'#e8dcc0',elmo:'#b5883a',cresta:false,capelli:'#2a1d15',barba:1,pelle:'#c48a60',scudo:{col:'#b5883a',bordo:'#e8dcc0',tondo:1},maniche:true,fine:9},
    CIV=[{veste:'#c7a877'},{veste:'#a8553d',manto:'#6d5238'},{veste:'#6f8a86'},{veste:'#d8c9a4',manto:'#8a3a2c'},{veste:'#8c7a4e'},{veste:'#e8dcc0',manto:'#7a3a5a'}],
    VAN={veste:'#6a4c3a',calzoni:'#8a8a6a',capelli:'#c9a24a',barba:1,barbacol:'#b8923c',maniche:true,fine:9},
    BIZ={veste:'#a8372c',calzoni:'#3d4a6a',corazza:'#9a9a9a',elmo:'#b5883a',cresta:'#a8372c',scudo:{col:'#a8372c',bordo:'#e6cb84',tondo:1},maniche:true,fine:9};
function uo(G,b,hh,x,z,ry,posa,o){ return PL.uomo(G,Object.assign({x:x,z:z,y:hh(x,z),ry:ry,posa:posa},b,o||{})); }
function esci(G,vista,o,altro){ var g=new T.Group(); g.add(G.maglia()); (altro||[]).forEach(function(m){ g.add(m); }); return {gruppo:g,vista:vista,opzioni:Object.assign({nb:.12,raggio:230,sole:[-.55,.62,.55],csole:[1.2,1.04,.84],ccielo:[.58,.7,.9],isole:1.18,icielo:1,amb:.2,espo:1.05},o||{}),L:1350,A:900}; }
function gira(r,a){ var h=new T.Group(); r.gruppo.rotation.y=a; h.add(r.gruppo); r.gruppo=h; if(r.opzioni.fuochi) r.opzioni.fuochi=r.opzioni.fuochi.map(function(f){ return Object.assign({},f,{x:f.x*Math.cos(a)+f.z*Math.sin(a),z:-f.x*Math.sin(a)+f.z*Math.cos(a)}); }); return r; }
/* la citta' sulla collina: file di case dalla riva alla rocca. o.rovina 0-1: case ridotte; o.romana: tetti a tegole; o.salta(x,z): luoghi da lasciare liberi */
function abitato(G,o){ var R=dado(o.seme||5), i, j, n=0, hh=o.h||hBase, F=o.fuochi, riv=o.rovina||0;
  for(i=o.x0;i<o.x1;i+=o.p){ for(j=o.z0;j<o.z1;j+=o.p){ var x=i+(R()-.5)*3, z=j+(R()-.5)*3, b=bacino(x,z); if(b>-9||hh(x,z)<1) continue; if(o.salta&&o.salta(x,z)) continue; if(Math.abs(x-o.via)<4&&o.via!=null) continue;
      var cx=Math.floor((i-o.x0)/o.p), cz=Math.floor((j-o.z0)/o.p); if(!o.senzaVie&&(cx%4===3||cz%5===4)) continue; if(R()<(o.vuoti||.08)) continue; var w=7+R()*6, d=7+R()*5, h=o.alte?5+R()*7:4+R()*5, ry=(o.ry||.12)+(R()-.5)*.1, y=Math.min(hh(x,z),hh(x+w/2,z+d/2),hh(x-w/2,z-d/2),hh(x+w/2,z-d/2),hh(x-w/2,z+d/2));
      if(riv&&R()<riv*.8) continue; if(riv) h*=1-riv*.7*R(); n++; if(o.occ) o.occ.push([x,z,Math.max(w,d)*.75]);
      casa(G,x,y,z,w,d,h,ry,{R:dado(n*17+3),tetto:o.romana&&!(riv>.5),senzaDettagli:o.lontano&&R()<.5}); if(F&&R()<(o.fiamme||0)){ fiamma(G,x+(R()-.5)*w*.5,y+h,z+(R()-.5)*d*.5,.9+R()*.8,R,F); if(R()<.55) fumo(G,x,y+h+3,z,5,.9,R,o.vento); } } }
  return n; }
/* alberi: palme e cipressi nei posti liberi (occ: elenco delle case [x,z,raggio]) */
function palma(G,x,z,hh,R,k){ var y=hh(x,z), P=new PL.Penna(G,M0(),6), t=(5.5+R()*3)*(k||1), i, a0=R()*6; G.tipo=0; P.arto(V(x,y,z),V(x+.4,y+t,z+.2),.32,.2,'#8a6a45',1);
  for(i=0;i<8;i++){ var a=a0+i*PI/4; P.ell(V(x+.4+Math.cos(a)*1.9,y+t+.1,z+.2+Math.sin(a)*1.9),[2.1,.13,.5],i%2?'#5d7a38':'#6e8a42',[0,-a,-.32]); } }
function cipresso(G,x,z,hh,R){ var y=hh(x,z), h=6+R()*4; G.tipo=0; G.cilindro(x,y,z,1.1,h,'#3f5a2e',7,.05); }
function alberi(G,o){ var R=dado(o.seme||4), n=0, t=0, hh=o.h||hBase; while(n<o.n&&t++<o.n*12){ var x=o.x0+R()*(o.x1-o.x0), z=o.z0+R()*(o.z1-o.z0), ok=hh(x,z)>1.3&&bacino(x,z)<-7&&z<zc(x)-6; if(!ok) continue; for(var i=0;i<o.occ.length&&ok;i++){ var q=o.occ[i]; if(Math.abs(q[0]-x)<q[2]+3&&Math.abs(q[1]-z)<q[2]+3) ok=false; } if(!ok||(o.salta&&o.salta(x,z))) continue; n++; if(R()<.7) palma(G,x,z,hh,R,o.k); else cipresso(G,x,z,hh,R); } return n; }
PL.opere.cartagine={quadri:{}};
var Q=PL.opere.cartagine.quadri;
/* ---------- pezzi comuni ---------- */
function tempio(G,x,y,z,w,d,ry,o){ o=o||{}; var c=Math.cos(ry), s=Math.sin(ry), mar=o.col||'#efe6d2', tp=G.tipo, i, n=o.n||6, hc=o.h||9; function L(a,b){ return [x+a*c+b*s,z-a*s+b*c]; }
  G.tipo=1; G.scatola(x,y,z,w+4,1.6,d+4,ry,'#d6c9a8'); G.scatola(x,y+1.6,z,w+2,1.2,d+2,ry,'#e4d9bf'); var y1=y+2.8; G.tipo=0;
  var cz=L(0,-d*.14); G.scatola(cz[0],y1,cz[1],w*.8,hc,d*.7,ry,mix(mar,'#d8c6a0',.4));
  for(i=0;i<n;i++){ var a=-w/2+.9+(w-1.8)*i/(n-1), p=L(a,d/2-1.2); G.cilindro(p[0],y1,p[1],.55,hc,mar,10,.48); }
  var p0=L(0,d/2-1.2); G.scatola(p0[0],y1+hc,p0[1],w,1.2,3,ry,mar);
  G.tipo=4; G.tetto(x,y1+hc+1.2,z,d+1,w+1.5,3.2,ry+PI/2,o.tegola||'#b8613a',mar,.4); G.tipo=tp; }
function torre(G,x,y,z,w,h,col){ G.tipo=1; G.scatola(x,y,z,w,h,w,0,col||'#d8cdb4'); G.tipo=0; G.scatola(x,y+h,z,w+1,.9,w+1,0,mix(col||'#d8cdb4','#fff0d0',.2)); for(var i=0;i<4;i++){ var a=i*PI/2+PI/4; G.scatola(x+Math.cos(a)*w*.55,y+h+.9,z+Math.sin(a)*w*.55,1.1,.9,1.1,0,mix(col||'#d8cdb4','#fff0d0',.2)); } G.tipo=0; }
/* gli arsenali attorno al porto tondo e i magazzini del porto lungo; navi dentro */
function porti(G,o){ var R=dado(21), i, hh=hBase, F=o.F;
  if(!o.senzaMoli){ for(i=0;i<18;i++){ var th=i/18*2*PI+.1; if(th>1.1&&th<1.9&&false) continue; var r=43, x=MIL[0]+Math.cos(th)*r, z=MIL[1]+Math.sin(th)*r; if(z>zc(x)-8&&false) continue; casa(G,x,hh(x,z),z,6.5,11,4.6,PI/2-th,{R:dado(i+60),col:'#e4d6b4',tetto:!!o.tetti,senzaDettagli:1}); }
    for(i=0;i<5;i++){ var zz=-4+i*14; [-1,1].forEach(function(l){ var x=COM[0]+l*(18+7.5); casa(G,x,hh(x,zz),zz,8,11,5.4,0,{R:dado(i*3+70+l),col:'#e0d2ae',tetto:!!o.tetti,senzaDettagli:1}); }); } }
  /* l'isola col padiglione tondo */
  G.tipo=1; G.cilindro(MIL[0],1,MIL[1],5.4,5.4,'#e4d8bc',18); G.tipo=0; G.cilindro(MIL[0],6.4,MIL[1],5.8,.7,'#c9b58a',18); G.tipo=4; G.cilindro(MIL[0],7.1,MIL[1],5.8,3.4,'#b8613a',18,.35); G.tipo=0;
  /* le due torri alla bocca del porto lungo */
  var zm=zc(COM[0]); torre(G,COM[0]-24,hh(COM[0]-24,zm-2),zm-2,6,12); torre(G,COM[0]+24,hh(COM[0]+24,zm-2),zm-2,6,12); }
function navi(G,o){ var i, R=dado(8), F=o.F;
  if(o.galee) for(i=0;i<o.galee;i++){ var th=.35+i*(2*PI-.7)/o.galee+((i*7)%3)*.02; if(th>PI*.55&&th<PI*.95&&false) continue; var r=23; PL.galea(G,{x:MIL[0]+Math.cos(th)*r,z:MIL[1]+Math.sin(th)*r,y:.55,ry:-th+PI,k:1.25,fine:8,remi:o.remi||false,vela:false,albero:false}); }
  if(o.onerarie) o.onerarie.forEach(function(q,k){ PL.oneraria(G,{x:q[0],z:q[1],y:.5,ry:q[2],k:(q[3]||.8)*1.6,fine:8,carico:q[4]!==0}); }); }
function colline(G,o){ var R=dado(o.seme||2), i; o.l.forEach(function(q){ var x=q[0], z=q[1], P=new PL.Penna(G,M0(),6), h=hBase(x,z); G.tipo=0; G.cilindro(x,h,z,.28,q[2]*.5,'#6a4a2a',5,.2); P.ell(V(x,h+q[2]*.62,z),[q[2]*.4,q[2]*.34,q[2]*.4],q[3]||'#5d7a38'); }); }
/* ---------- la Cartagine punica, vista da est ---------- */
var VISTA={cx:40,cz:-75,w:470,el:38,y:0}, VISTAV={cx:10,cz:-95,w:320,el:38,y:0};
function sceneBase(G,o){ terra(G,{x0:-440,x1:560,z0:-500,z1:140,p:3,h:hBase,c:cBase}); mare(G,{x0:-440,x1:560,z0:-120,z1:330,p:3.5}); }
function punica(v){ var G=new S(), F=[]; PL.scala=3; sceneBase(G);
  var temp=function(x,z){ return Math.hypot(x-BIRSA[0],z-BIRSA[1])<30; };
  var occ=[]; abitato(G,{x0:-300,x1:430,z0:-330,z1:58,p:14,alte:1,salta:temp,seme:7,F:F,occ:occ,vuoti:.04}); alberi(G,{n:260,occ:occ,x0:-300,x1:430,z0:-330,z1:58,salta:temp,seme:3});
  var hb=hBase(BIRSA[0],BIRSA[1]); G.tipo=1; G.scatola(BIRSA[0],hb-6,BIRSA[1],50,8,44,0,'#d9ccb0'); G.tipo=0; tempio(G,BIRSA[0],hb+2,BIRSA[1]+1,16,24,0,{h:10});
  muro(G,[[-290,-250],[-100,-300],[70,-320],[250,-300],[420,-240]],8,3,'#d8cdb4',{h:hBase,torri:1});
  porti(G,{F:F}); navi(G,{galee:9,onerarie:[[COM[0]-10,12,-PI/2,.8],[COM[0]+9,30,-PI/2,.8],[COM[0]-9,44,-PI/2,.8],[COM[0]+10,-2,-PI/2,.78],[40,95,-.4,.85,1],[130,110,-.15,.85],[-40,120,.2,.8],[230,105,-.3,.85],[-10,150,.1,.8],[90,150,-.2,.85],[300,125,-.1,.85]]});
  colline(G,{l:[[-40,-60,5],[-30,-90,6,'#6a8a3a'],[170,-100,5],[220,-60,5.5]]});
  return gira(esci(G,v?VISTAV:VISTA,{raggio:260}),-.28); }
Q.punica=function(){ var r=punica(0); return r; };
Q.punica_v=function(){ var r=punica(1); r.L=810; r.A=1080; return r; };
/* ---------- la stessa veduta: il sito vuoto, la colonia, la Cartagine romana, la cava ---------- */
function cespugli(G,o){ var R=dado(o.seme||9), P=new PL.Penna(G,M0(),6), n=0, t=0; G.tipo=0; while(n<o.n&&t++<o.n*8){ var x=o.x0+R()*(o.x1-o.x0), z=o.z0+R()*(o.z1-o.z0); if(hBase(x,z)<1.2||bacino(x,z)>-5||z>zc(x)-5) continue; n++; var h=hBase(x,z), r=.9+R()*1.6; P.ell(V(x,h+r*.45,z),[r,r*.6,r*.9],mix('#6f7f3e','#8a9a50',R())); } }
function pietre(G,o){ var R=dado(o.seme||3), n=0, t=0; G.tipo=1; while(n<o.n&&t++<o.n*8){ var x=o.x0+R()*(o.x1-o.x0), z=o.z0+R()*(o.z1-o.z0); if(hBase(x,z)<1.2||bacino(x,z)>-5||z>zc(x)-5) continue; n++; G.scatola(x,hBase(x,z)-.3,z,1.2+R()*3,.8+R()*1.6,1.2+R()*3,R()*3,mix('#d8cdb4','#b9ad92',R())); } G.tipo=0; }
function vuoto(v){ var G=new S(), occ=[]; PL.scala=3; sceneBase(G);
  abitato(G,{x0:-300,x1:430,z0:-330,z1:58,p:14,alte:1,seme:7,rovina:.88,occ:occ,vuoti:.12,lontano:1,F:null});
  var hb=hBase(BIRSA[0],BIRSA[1]); G.tipo=1; G.scatola(BIRSA[0],hb-6,BIRSA[1],50,7.4,44,0,'#cfc3a6'); G.tipo=0; [[-6,-6],[5,2],[9,-9]].forEach(function(q,k){ G.tipo=1; G.scatola(BIRSA[0]+q[0]*2,hb+1.4,BIRSA[1]+q[1]*2,4+k,1.4+k*.8,3,k,'#d8cdb4'); });
  muro(G,[[-290,-250],[-100,-300],[70,-320]],3.2,3,'#cfc3a6',{h:hBase});
  alberi(G,{n:70,occ:occ,x0:-300,x1:430,z0:-330,z1:58,seme:5}); cespugli(G,{n:520,x0:-300,x1:430,z0:-330,z1:58,seme:6}); pietre(G,{n:200,x0:-300,x1:430,z0:-330,z1:58});
  porti(G,{senzaMoli:1}); return gira(esci(G,v?VISTAV2:VISTA,{raggio:260,sole:[-.6,.5,.55],csole:[1.15,1.02,.86]}),-.28); }
var VISTAV2={cx:10,cz:-95,w:320,el:38,y:0};
Q.vuoto=function(){ return vuoto(0); }; Q.vuoto_v=function(){ var r=vuoto(1); r.L=810; r.A=1080; return r; };
/* il cantiere: cataste di blocchi, una gru di legno */
function gru(G,x,z,h0,R){ var y=h0(x,z), P=new PL.Penna(G,M0(),6); G.tipo=6; P.arto(V(x,y,z),V(x,y+11,z),.28,.22,'#7a5a38',1); P.arto(V(x-5,y+11.4,z),V(x+4,y+10.6,z),.2,.16,'#7a5a38',1); P.arto(V(x+3.6,y+10.6,z),V(x+3.6,y+5.2,z),.05,.05,'#c9b48a',1); G.scatola(x+3.6,y+4.4,z,1.1,.8,1.1,0,'#d8cdb4'); G.tipo=0; }
function cantiere(G,x,z,h0,R){ var y=h0(x,z); G.tipo=1; for(var i=0;i<5;i++) G.scatola(x+(i%3)*2.6,y,z+Math.floor(i/3)*2.2,2.2,1.1+(i%2)*.8,1.8,R()*.3,mix('#d8cdb4','#c4b896',R())); G.tipo=0; }
function terme(G,x,z,y,rov){ var C='#e6dac0', L='#cfc2a6', i; G.tipo=1; G.scatola(x,y-3,z,96,4,64,0,L); G.scatola(x,y+1,z-4,46,20,26,0,C); G.scatola(x-35,y+1,z-2,18,13,34,0,C); G.scatola(x+35,y+1,z-2,18,13,34,0,C); G.scatola(x,y+1,z-24,70,9,8,0,C); if(!rov){ G.tipo=4; G.tetto(x,y+21,z-4,46,26,3,0,'#8f918a',C,.6); G.tetto(x-35,y+14,z-2,18,34,2.2,PI/2,'#8f918a',C,.5); G.tetto(x+35,y+14,z-2,18,34,2.2,PI/2,'#8f918a',C,.5); } G.tipo=0;
  for(i=0;i<14;i++){ var cx=x-30+i*60/13; if(rov&&i%3!==1) continue; G.cilindro(cx,y+1,z+25,.7,rov?3+(i%4)*2:9,'#f1e9d6',10,.62); } if(!rov) G.scatola(x,y+10,z+25,64,1.3,2.6,0,'#efe6d2'); G.tipo=1; G.scatola(x,y+1,z+27,66,.6,5,0,L); G.tipo=0; }
function circo(G,x,z,y,len){ var W=len/2; G.tipo=1; G.scatola(x,y-3,z,len+34,3.4,40,0,'#cdc0a0'); G.cilindro(x-W,y,z,20,7,'#d8cdb4',22); G.cilindro(x+W,y,z,20,7,'#d8cdb4',22); G.scatola(x,y,z-17,len,7,5,0,'#d8cdb4'); G.scatola(x,y,z+17,len,7,5,0,'#d8cdb4');
  G.tipo=3; G.cilindro(x-W,y+.1,z,15,7,'#d7bf8a',22); G.cilindro(x+W,y+.1,z,15,7,'#d7bf8a',22); G.scatola(x,y+.1,z,len,6.9,29,0,'#d7bf8a'); G.tipo=1; G.scatola(x,y+.2,z,len-10,1,2,0,'#e4d9bf'); G.cilindro(x,y+1.2,z,.8,10,'#d8cdb4',8,.4); G.tipo=0; }
function acquedotto(G,P0,P1,y0,y1,n){ var L=Math.hypot(P1[0]-P0[0],P1[1]-P0[1]), vani=[], u; for(u=4;u<L-3;u+=6.5) vani.push({u:u,w:4.4,b:0,h:y1-y0-3.2,arco:1}); G.tipo=1; G.pannello(P0,P1,y0,y1,vani,3,[0,1],'#cfc3a6'); G.tipo=0; }
function africana(v,fase){ var G=new S(), F=[], occ=[], R=dado(31); PL.scala=3; sceneBase(G);
  var temp=function(x,z){ return Math.hypot(x-BIRSA[0],z-BIRSA[1])<32||(x>120&&x<235&&z>-30&&z<60)||(x>-250&&x<-80&&z>-110&&z<-30)||(x>-20&&x<60&&z>-85&&z<-45); };
  abitato(G,{x0:-300,x1:430,z0:-330,z1:58,p:14,alte:1,seme:12,romana:1,occ:occ,vuoti:fase?.05:.5,salta:temp,F:F});
  if(fase) alberi(G,{n:200,occ:occ,x0:-300,x1:430,z0:-330,z1:58,salta:temp,seme:9});
  var hb=hBase(BIRSA[0],BIRSA[1]); G.tipo=1; G.scatola(BIRSA[0],hb-6,BIRSA[1],54,8,48,0,'#d9ccb0'); G.tipo=0; tempio(G,BIRSA[0]-9,hb+2,BIRSA[1]+3,14,22,0,{h:9,n:6}); tempio(G,BIRSA[0]+11,hb+2,BIRSA[1]+3,12,20,0,{h:8,n:4});
  var yf=hBase(20,-65); G.tipo=1; G.scatola(20,yf-3,-65,70,3.4,48,0,'#d6c9a8'); G.tipo=0; casa(G,20,yf+.4,-78,50,12,9,0,{tetto:1,R:dado(5),col:'#efe6d2',senzaDettagli:0}); for(var i=0;i<8;i++) G.cilindro(-3+i*6.6,yf+.4,-71.5,.6,8,'#f1e9d6',9,.5);
  if(fase){ terme(G,175,22,hBase(175,22)+.3); circo(G,-165,-70,hBase(-165,-70)+.2,150); acquedotto(G,[-420,-135],[-110,-105],4,24); G.tipo=1; G.scatola(-105,hBase(-105,-100)-2,-100,14,14,12,0,'#cfc3a6'); G.tipo=0; }
  else { for(var k=0;k<7;k++){ cantiere(G,-80+k*38+R()*10,-30+R()*60,hBase,R); } gru(G,-40,-20,hBase,R); gru(G,95,-35,hBase,R); gru(G,180,-60,hBase,R); gru(G,-120,-40,hBase,R); }
  porti(G,{F:F,tetti:1}); var ON=[[COM[0]-10,12,-PI/2,.8],[COM[0]+9,30,-PI/2,.8],[COM[0]-9,44,-PI/2,.8],[COM[0]+10,-2,-PI/2,.78],[COM[0]-8,70,-PI/2,.8],[COM[0]+9,52,-PI/2,.8]];
  if(fase) ON=ON.concat([[40,95,-.2,.85],[130,110,-.1,.85],[-40,120,.1,.8],[210,100,-.05,.85],[300,120,0,.85],[-10,150,.15,.85],[90,160,-.1,.8]]); else ON=ON.slice(0,3).concat([[40,95,-.2,.85],[140,110,-.1,.85]]);
  navi(G,{galee:fase?4:0,onerarie:ON}); return gira(esci(G,v?VISTAV2:VISTA,{raggio:260}),-.28); }
Q.colonia=function(){ return africana(0,0); }; Q.colonia_v=function(){ var r=africana(1,0); r.L=810; r.A=1080; return r; };
Q.africana=function(){ return africana(0,1); }; Q.africana_v=function(){ var r=africana(1,1); r.L=810; r.A=1080; return r; };
/* la cava: le rovine, blocchi tagliati, un carro, una nave che carica */
function cava(v){ var G=new S(), occ=[], R=dado(41); PL.scala=3; sceneBase(G);
  abitato(G,{x0:-300,x1:430,z0:-330,z1:58,p:14,alte:1,seme:19,romana:1,rovina:.7,occ:occ,vuoti:.25,lontano:1});
  var hb=hBase(BIRSA[0],BIRSA[1]); G.tipo=1; G.scatola(BIRSA[0],hb-6,BIRSA[1],50,7.6,44,0,'#cfc3a6'); G.tipo=0;
  terme(G,175,22,hBase(175,22)+.3,1); G.tipo=0; alberi(G,{n:60,occ:occ,x0:-300,x1:430,z0:-330,z1:58,seme:5}); cespugli(G,{n:300,x0:-300,x1:430,z0:-330,z1:58,seme:7});
  var Pn=new PL.Penna(G,M0(),8); [[120,30],[145,48],[200,52],[230,30],[100,40]].forEach(function(q,k){ var y=hBase(q[0],q[1])+.3; G.tipo=1; for(var i=0;i<6;i++) G.scatola(q[0]+(i%3)*3.4,y+Math.floor(i/3)*1.2,q[1]+(k%2)*2,3.2,1.2,2.2,0,mix('#d8cdb4','#bdb092',R())); G.tipo=0; if(k<3){ Pn.arto(V(q[0]-8,y+.6,q[1]+8),V(q[0]+4,y+.6,q[1]+11),.8,.8,'#e8dcc4'); } });
  porti(G,{tetti:0}); navi(G,{galee:0,onerarie:[[COM[0]-10,20,-PI/2,.8],[40,95,-.2,.85,0],[130,105,-.1,.85,0]]});
  return gira(esci(G,v?{cx:120,cz:-10,w:230,el:38,y:0}:{cx:105,cz:5,w:300,el:38,y:0},{raggio:260,sole:[-.45,.5,.6],csole:[1.15,1.02,.86],ccielo:[.58,.7,.9]}),-.28); }
Q.cava=function(){ return cava(0); }; Q.cava_v=function(){ var r=cava(1); r.L=810; r.A=1080; return r; };
/* ---------- scene da vicino ---------- */
function erba(G,x0,x1,z0,z1,n,h,R){ G.tipo=3; for(var i=0;i<n;i++){ var u=x0+R()*(x1-x0), w=z0+R()*(z1-z0), y=h(u,w); for(var k=0;k<3;k++){ var a=u+(R()-.5)*.25, b=w+(R()-.5)*.2, hh=.12+R()*.3; G.tri([a-.03,h(a,b),b],[a+.03,h(a,b),b],[a+(R()-.5)*.18,h(a,b)+hh,b],G.tono(R()<.5?'#8f9a4c':'#76823c',.18)); } } G.tipo=0; }
function ground(G,o){ terra(G,{x0:o.x0,x1:o.x1,z0:o.z0,z1:o.z1,p:o.p||1.5,h:o.h,c:o.c}); }
/* ---- l'assedio: una via che sale verso la rocca, case alte, una barricata ---- */
function strada(v){ var G=new S(), F=[], R=dado(63), i, hs=function(x,z){ return -z*.05; }; PL.scala=2.2;
  ground(G,{x0:-90,x1:90,z0:-130,z1:40,p:2,h:hs,c:function(x,z,h){ return Math.abs(x)<3.4?[mix('#cdbf9f','#b9ab88',rum(x*2,z*2)),1]:[mix('#bfa87a','#a89463',rum(x,z)),3]; }});
  var NC=[]; for(i=0;i<9;i++){ var z=24-i*11.6; [-1,1].forEach(function(l){ var w=8+R()*2.5, h=10+R()*5, x=l*(4.4+w/2+.2), y=hs(x,z); casa(G,x,y,z,w,10.5,h,0,{R:dado(i*5+l+90),col:CALCE[Math.floor(R()*CALCE.length)]}); NC.push([x,z,h,y]); }); }
  NC.forEach(function(q,k){ if(k%3===1||k===4){ fiamma(G,q[0]+(R()-.5)*3,q[3]+q[2],q[1],1.3+R()*.6,R,F); fumo(G,q[0],q[3]+q[2]+3,q[1],7,1.1,R,.9); } });
  /* barricata */
  var zb=-17; G.tipo=6; [[-2.4,.2],[0,-.1],[2.2,.3]].forEach(function(q,k){ G.scatola(q[0],hs(q[0],zb),zb+q[1],3.2,1.5+k%2*.6,1.4,.2*(k-1),'#7d5935'); }); G.scatola(0,hs(0,zb)+1.4,zb,7,.5,.7,0,'#95703f'); G.tipo=0;
  var dif=[[-2.5,-19.5,'colpisce'],[-.6,-19.8,'lancia'],[1.2,-19.4,'colpisce'],[2.8,-20.4,'lancia'],[-1.6,-21.6,'lancia'],[.4,-22,'fermo'],[2,-22.6,'lancia']]; dif.forEach(function(q,k){ uo(G,PUN,hs,q[0],q[1],PI/2+PI*0+ (k%2?.1:-.1),q[2],{lancia:q[2]!=='fermo'?true:null,asta:[1.5,.8],alto:2.3,scudo:q[2]!=='fermo'?PUN.scudo:null}); });
  var tetti=[[-8.8,-30,8],[8.4,-18,5]]; tetti.forEach(function(q,k){ var y=hs(q[0],q[1])+q[2]*0+11.5+k; uo(G,PUN,function(){ return y; },q[0]+(k?-1:1),q[1],PI/2-.4*(k?-1:1),'colpisce',{lancia:null,alto:2.3,scudo:null,spada:null}); });
  var rom=[]; for(i=0;i<7;i++){ var z=-14.2+i*2.3; rom.push([-1.7,z],[1.7,z+.5]); } rom.forEach(function(q,k){ var davanti=k<3; uo(G,ROM,hs,q[0],q[1],PI/2,davanti?(k%2?'colpisce':'lancia'):(k%2?'passo1':'passo2'),{lancia:davanti?[1,.2,0]:[.2,1,0],asta:[1.3,.8],alto:2.3}); });
  [[-1,-16,.3],[1.4,-15.2,2.6],[-3,-24,1.2]].forEach(function(q,k){ uo(G,k===1?ROM:PUN,hs,q[0],q[1],q[2],'colpito',{giu:1.45,y:hs(q[0],q[1])+.13,scudo:null,lancia:null,alto:2.3}); });
  return gira(esci(G,v?{cx:0,cz:-5,w:24,el:36,y:4}:{cx:0,cz:-6,w:36,el:36,y:4},{raggio:60,nb:.04,sole:[-.62,.5,.45],csole:[1.25,.98,.7],ccielo:[.5,.58,.82],isole:1.2,icielo:.9,fuochi:F.map(function(f){ return Object.assign({},f,{f:2.2,d:20}); })}),-.14); }
Q.assedio=function(){ return strada(0); }; Q.assedio_v=function(){ var r=strada(1); r.L=810; r.A=1080; return r; };
/* ---- il fuoco: Scipione di spalle in primo piano, la citta' in fiamme in lontananza (scala forzata: la citta' e' un plastico ridotto a un trentesimo) ---- */
function fuoco(v){ var G=new S(), G2=new S(), F=[], occ=[], R=dado(77), K=.02, i; PL.scala=1.5;
  var hf=function(x,z){ return .35*Math.sin(x*.4)*Math.sin(z*.5+1)+Math.max(0,(z+3)*.0)-Math.max(0,(-z-2))*.0; };
  ground(G,{x0:-12,x1:12,z0:-8,z1:8,p:.5,h:hf,c:function(x,z,h){ return [mix('#9a8a5c','#7d7a45',rum(x*1.5,z*1.5)),3]; }}); erba(G,-11,11,-5,7,170,hf,R);
  var P=new PL.Penna(G,M0(),8); [[-4.2,1.4,.5],[3.8,.2,.4],[5.2,2.8,.6],[-6,2.6,.7]].forEach(function(q){ P.ell(V(q[0],hf(q[0],q[1])+q[2]*.4,q[1]),[q[2],q[2]*.55,q[2]*.8],'#b3a283'); });
  PL.uomo(G,{x:1.6,z:1.0,y:hf(1.6,1),ry:PI/2+.18,posa:'fermo',alto:1.85,veste:'#c9b8a0',corazza:'#c9a24a',manto:'#9a2f2a',clamide:true,mantoLungo:1.1,vento:.35,calvo:false,capelli:'#4a3323',pelle:'#d6a078',scudo:null,fine:16,maniche:false,calzoni:'#d6a078'});
  PL.uomo(G,{x:-.3,z:1.5,y:hf(-.3,1.5),ry:PI/2-.1,posa:'parla',alto:1.72,veste:'#e8e0cc',manto:'#c8b89a',clamide:true,capelli:'#cfcfcf',barba:2,barbacol:'#cfcfcf',pelle:'#d6a078',fine:14});
  [[3.1,.3],[3.8,1.7]].forEach(function(q,k){ PL.uomo(G,Object.assign({x:q[0],z:q[1],y:hf(q[0],q[1]),ry:PI/2+.3,posa:'lancia',lancia:true,asta:[1.5,1],alto:1.8},ROM)); });
  /* la citta' piccola, dietro */
  PL.scala=3; var HB=hBase; terra(G2,{x0:-380,x1:520,z0:-300,z1:140,p:3.5,h:HB,c:cBase}); mare(G2,{x0:-380,x1:520,z0:-120,z1:330,p:4,k:.1,a:'#25506a',b:'#3f7d8c'});
  abitato(G2,{x0:-260,x1:380,z0:-250,z1:58,p:14,alte:1,seme:7,occ:occ,vuoti:.04,fiamme:.6,F:F,vento:1}); porti(G2,{}); var hb=HB(BIRSA[0],BIRSA[1]); G2.tipo=1; G2.scatola(BIRSA[0],hb-6,BIRSA[1],50,8,44,0,'#d9ccb0'); G2.tipo=0; tempio(G2,BIRSA[0],hb+2,BIRSA[1]+1,16,24,0,{h:10});
  var Rf=dado(3); for(i=0;i<10;i++){ var fx=BIRSA[0]+(Rf()-.5)*70, fz=BIRSA[1]+10+(Rf()-.5)*40; fiamma(G2,fx,HB(fx,fz)+9,fz,5+Rf()*3,Rf,F); } fumo(G2,BIRSA[0]-26,HB(BIRSA[0],BIRSA[1])+4,BIRSA[1]+16,22,2.6,Rf,1.6); fumo(G2,20,6,-80,18,2.2,Rf,1.5); fumo(G2,150,5,-60,18,2.2,Rf,1.7); fumo(G2,-60,4,-30,16,2,Rf,1.4);
  var m2=G2.maglia(), px=-.1, pz=-6.4, cx0=40, cz0=-50; m2.scale.set(K,K,K); m2.position.set(px-K*cx0,-.55-K*3,pz-K*cz0);
  var fu=F.map(function(f){ return {x:px+(f.x-cx0)*K,y:(f.y-3)*K-.4,z:pz+(f.z-cz0)*K,col:'#ff9a3c',f:2.4,d:6}; }).filter(function(f,i){ return i%6===0; }).slice(0,40);
  return esci(G,v?{cx:-.4,cz:-1.5,w:5.2,el:13,y:1.1}:{cx:.2,cz:-1.5,w:7.4,el:13,y:1.0},{raggio:22,nb:.02,sole:[-.8,.18,.5],csole:[1.7,.78,.32],ccielo:[.3,.36,.66],isole:1.15,icielo:.5,amb:.1,espo:1.15,fuochi:fu},[m2]); }
Q.fuoco=function(){ return fuoco(0); }; Q.fuoco_v=function(){ var r=fuoco(1); r.L=810; r.A=1080; return r; };
/* ---- i lupi e i picchetti (Gracco, 122 a.C.) ---- */
function lupo(G,x,z,ry,h,o){ o=o||{}; var y=h(x,z), M=new T.Matrix4().makeTranslation(x,y,z).multiply(new T.Matrix4().makeRotationY(ry)).multiply(new T.Matrix4().makeScale(o.k||1,o.k||1,o.k||1)), P=new PL.Penna(G,M,8), c=o.col||'#7d7568', g=o.giu||0, i;
  P.ell(V(0,.64,0),[.52,.26,.2],c).ell(V(.4,.68-g*.05,0),[.28,.3,.21],c).ell(V(-.4,.64,0),[.3,.26,.2],mix(c,'#5a5448',.4)).ell(V(.1,.52,0),[.4,.14,.17],'#b8ad98');
  P.arto(V(.55,.76,0),V(.86,.78-g*.34,0),.14,.1,c).ell(V(.98,.78-g*.38,0),[.17,.13,.11],c).ell(V(1.14,.72-g*.38,0),[.14,.07,.06],'#3a342c'); [1,-1].forEach(function(s){ P.ell(V(.92,.92-g*.36,s*.07),[.04,.08,.03],c); });
  [[.38,.13],[.34,-.13],[-.4,.13],[-.44,-.13]].forEach(function(q,k){ P.arto(V(q[0],.55,q[1]),V(q[0]+(k%2?.06:-.04),.02,q[1]),.075,.04,c); }); P.arto(V(-.66,.66,0),V(-1.14,.42,0),.06,.04,mix(c,'#5a5448',.5)); }
function picchetto(G,x,z,h,incl,rosso){ var y=h(x,z); G.tipo=0; G.cilindro(x,y,z,.09,1.7,'#8a6a3a',5,.04); if(rosso) G.tri([x,y+1.1,z],[x+.4,y+1.0,z+.02],[x,y+.8,z],'#a8372c'); }
function lupi(v){ var G=new S(), R=dado(55), i, h=function(x,z){ return .25*Math.sin(x*.2)*Math.sin(z*.17)+Math.max(0,-z-14)*.12; }; PL.scala=1.4;
  ground(G,{x0:-40,x1:40,z0:-48,z1:30,p:1.2,h:h,c:function(x,z,y){ return [mix('#b3a275','#8e9558',rum(x*.8,z*.8)),3]; }}); erba(G,-30,30,-20,18,1200,h,R);
  /* i picchetti: due file, alcuni gia' strappati e a terra */
  for(i=0;i<9;i++){ var x=-12+i*3.6; if(i===5||i===6) continue; picchetto(G,x,-2,h,0,i%3===0); }
  for(i=0;i<5;i++) picchetto(G,-12+i*3.6,-10,h,0,i%2===0);
  [[7.5,-5.4,.9],[13,-3.2,2.2],[9.5,-9,1.4]].forEach(function(q){ var P=new PL.Penna(G,M0(),5); P.arto(V(q[0],h(q[0],q[1])+.07,q[1]),V(q[0]+Math.cos(q[2])*1.1,h(q[0],q[1])+.12,q[1]+Math.sin(q[2])*1.1),.045,.04,'#8a6a3a',1); });
  lupo(G,6.4,-2.4,PI*.9,h,{giu:.9,k:1.5}); lupo(G,11.6,-6.4,PI*1.1,h,{giu:.8,col:'#6f685c',k:1.5}); lupo(G,9,3.4,PI*1.4,h,{giu:0,col:'#8a8272',k:1.5}); lupo(G,8.4,-4.6,PI*.7,h,{giu:.85,col:'#7a7266',k:1.45}); lupo(G,5.2,-9.4,PI*.2,h,{giu:.8,col:'#6a6458',k:1.45}); lupo(G,13.4,-3,PI*1.6,h,{giu:.1,col:'#8a8272',k:1.4});
  /* i coloni e gli agrimensori; la groma: un'asta con due bracci e quattro fili a piombo */
  var gx=-8.5, gz=1.6, gy=h(gx,gz), P2=new PL.Penna(G,M0(),6); P2.arto(V(gx,gy,gz),V(gx,gy+1.7,gz),.03,.025,'#6a4a2a',1); P2.arto(V(gx-.55,gy+1.75,gz),V(gx+.55,gy+1.75,gz),.02,.02,'#6a4a2a',1); P2.arto(V(gx,gy+1.75,gz-.55),V(gx,gy+1.75,gz+.55),.02,.02,'#6a4a2a',1);
  [[-.55,0],[.55,0],[0,-.55],[0,.55]].forEach(function(q){ P2.arto(V(gx+q[0],gy+1.75,gz+q[1]),V(gx+q[0],gy+1.2,gz+q[1]),.006,.006,'#d9d0b8',1); P2.ell(V(gx+q[0],gy+1.15,gz+q[1]),[.03,.05,.03],'#6a6a6a'); });
  var TOGA={veste:'#f1ead8',lunga:1,manto:'#e6dcc4',clamide:1,capelli:'#6b5a48',fine:12}, COL=[{veste:'#c7a877'},{veste:'#a8553d'},{veste:'#6f8a86'},{veste:'#d8c9a4'}];
  uo(G,TOGA,h,gx-1.1,gz+.2,.4,'parla',{alto:1.8}); uo(G,TOGA,h,gx+1.5,gz-.3,PI+.3,'parla',{alto:1.8});
  [[-3.2,4.5,'passo1'],[-1,5.6,'fermo'],[1.5,4.2,'parla'],[3.2,6.2,'fermo'],[-5.4,6.1,'passo2'],[5.6,4.7,'fermo']].forEach(function(q,k){ uo(G,COL[k%4],h,q[0],q[1],-PI/2+(k%3-1)*.3,q[2],{alto:1.75+(k%3)*.04,fine:11}); });
  uo(G,TOGA,h,-4.5,-4.2,PI*.5,'lancia',{alto:1.8,lancia:true,asta:[2.6,.2],fine:12}); uo(G,COL[2],h,-1.2,-3.8,PI*.8,'passo1',{alto:1.7});
  return gira(esci(G,v?{cx:9.4,cz:-.8,w:6.4,el:26,y:.6}:{cx:9.6,cz:-.6,w:9.6,el:26,y:.6},{raggio:44,nb:.03,sole:[-.6,.6,.4],csole:[1.25,1.02,.78],ccielo:[.6,.7,.9]}),-.4); }
Q.lupi=function(){ return lupi(0); }; Q.lupi_v=function(){ var r=lupi(1); r.L=810; r.A=1080; return r; };
/* ---- la porta (439 e 533) ---- */
function porta(k,v){ var G=new S(), R=dado(k?88:44), i, h=function(x,z){ return 0; }; PL.scala=2;
  ground(G,{x0:-110,x1:110,z0:-110,z1:80,p:2,h:h,c:function(x,z,y){ if(Math.abs(x)<3.6&&z>-80) return [mix('#cdbf9f','#b9ab88',rum(x*2,z*2)),1]; return [mix('#bfa87a','#a89463',rum(x,z)),3]; }}); erba(G,-60,60,-4,60,k?1200:600,h,R);
  var cima=null; if(k){ cima=[]; for(i=0;i<61;i++){ var d=Math.min(Math.abs(i-14),Math.abs(i-44)); cima.push(d<2?5+d*1.8:11); } }
  G.tipo=1; G.pannello([-60,-6],[60,-6],0,11,[{u:60,w:6,b:0,h:7.2,arco:1}],3.5,[0,-1],'#d8cdb4',cima); G.tipo=0;
  for(i=0;i<60;i++){ var mx=-59.4+i*2, dd=Math.abs(mx); if(dd<4) continue; if(k&&((Math.abs(i-14)<3)||(Math.abs(i-44)<3))) continue; G.scatola(mx,11,-6-1.3,1.2,.9,1,0,'#e2d7bd'); }
  [-1,1].forEach(function(s){ torre(G,s*8.5,0,-6,8,15,'#d3c8ae'); torre(G,s*30,0,-6,7,13,'#d3c8ae'); });
  /* la citta' oltre le mura */
  for(i=0;i<7;i++) [-1,1].forEach(function(l){ var z=-16-i*11.5, x=l*(6+5+R()*1.5); casa(G,x,0,z,8+R()*2,10,10+R()*7,0,{R:dado(i*9+l+(k?30:5)),col:CALCE[Math.floor(R()*5)],tetto:!!k}); });
  [[-26,-26],[26,-30],[-34,-60],[34,-54]].forEach(function(q,j){ casa(G,q[0],0,q[1],10,11,13+j%2*4,.05*j,{R:dado(j+200),tetto:1}); }); if(k) { G.tipo=0; }
  /* gente della citta' */
  var cit=[[-9,6,'parla'],[-6.5,9,'fermo'],[-11.4,12,'passo1'],[8.4,5,'fermo'],[10,10,'parla'],[7,14,'passo2'],[-13,22,'parla'],[12,24,'fermo'],[-8,30,'fermo'],[9,33,'passo1']];
  cit.forEach(function(q,j){ uo(G,CIV[j%6],h,q[0],q[1],j%2?PI*.15:-PI*.2,q[2],{alto:1.74+(j%3)*.04,fine:10}); });
  /* un banco di mercante accanto alla porta, nel 439 */
  if(!k){ G.tipo=6; G.scatola(-12,0,3.5,3.2,1,1.4,0,'#7d5935'); G.scatola(-12,1,3.5,3.8,.12,1.8,0,'#a43f2e'); G.tipo=0; var P=new PL.Penna(G,M0(),8); [-12.9,-12,-11.1].forEach(function(x,j){ P.ell(V(x,1.35,3.5),[.3,.28,.3],['#c98a55','#d9c08a','#b8693f'][j]); }); }
  /* chi entra: per il 439 i Vandali, con gli scudi sulla schiena e senza attacco; per il 533 i soldati di Belisario in fila */
  var gen=k?BIZ:VAN, nr=k?8:7, fanti=k?30:26;
  for(i=0;i<nr;i++){ var xx=(i%2?1.45:-1.45), zz=9+Math.floor(i/2)*6.2; PL.cavaliere(G,Object.assign({x:xx,z:zz,y:0,ry:PI/2,passo:0,lancia:[.2,1,0],asta:[1.9,.9],alto:1.85,cavallo:{col:['#7a5233','#5a3a26','#a77a4a','#d8cbb4'][i%4],sella:k?'#a8372c':'#5a4630'}},gen,i===0&&!k?{manto:'#8a1f2a',capelli:'#8a6a3a',barba:2,diadema:'#c9a24a',bandiera:null}:{scudo:k?gen.scudo:null})); }
  for(i=0;i<fanti;i++){ var xf=(i%3-1)*1.3, zf=30+Math.floor(i/3)*2.4; uo(G,gen,h,xf,zf,PI/2,(i%2)?'passo1':'passo2',{alto:1.85,lancia:k?true:(i%3?null:true),asta:[1.3,.8],scudo:k?gen.scudo:null,fine:9}); }
  if(k){ for(i=0;i<2;i++) uo(G,BIZ,h,-3.6+i*7.2,3.5,PI/2,'fermo',{alto:1.9,lancia:true,scudo:BIZ.scudo,fine:10}); }
  if(!k){ uo(G,VAN,h,0,15,PI/2,'passo1',{alto:1.9}); }
  return gira(esci(G,v?{cx:1,cz:15,w:34,el:27,y:2}:{cx:0,cz:14,w:52,el:27,y:2},{raggio:70,nb:.05,sole:k?[-.5,.6,.5]:[-.65,.4,.5],csole:k?[1.2,1.04,.84]:[1.35,.98,.7],ccielo:[.55,.66,.86]}),-.4); }
Q.porta439=function(){ return porta(0,0); }; Q.porta439_v=function(){ var r=porta(0,1); r.L=810; r.A=1080; return r; };
Q.porta533=function(){ return porta(1,0); }; Q.porta533_v=function(){ var r=porta(1,1); r.L=810; r.A=1080; return r; };
/* ---- il porto del 455: prigionieri sul molo, il vescovo che riscatta ---- */
function porto(v){ var G=new S(), F=[], R=dado(99), i, h=function(x,z){ return z<0?.3:-1.2; }; PL.scala=.8;
  ground(G,{x0:-90,x1:90,z0:-80,z1:0,p:2,h:function(x,z){ return .3+.02*Math.sin(x*.3); },c:function(x,z){ return [mix('#d6c9a8','#c4b896',rum(x*3,z)),1]; }});
  mare(G,{x0:-100,x1:100,z0:0,z1:90,p:2,k:.18,a:'#2b6f84',b:'#58a0ac'});
  G.tipo=1; G.scatola(0,-1.4,.6,190,1.8,1.4,0,'#c9bc9c'); G.tipo=0;
  [[-24,12,-.0],[26,12.5,0]].forEach(function(q,k){ PL.oneraria(G,{x:q[0],z:q[1],y:.2,ry:0,k:1.05,fine:9,carico:k===0}); });
  /* la basilica dietro */
  casa(G,-6,.3,-58,44,19,13,0,{tetto:1,col:'#e8dcc0',R:dado(8),sx:44,sz:19}); [-1,0,1].forEach(function(l){ G.scatola(l*10,.3,-48.4,3,6.2,.4,0,'#5d4025'); });
  [[-46,-48],[40,-50],[-42,-70],[50,-70]].forEach(function(q,j){ casa(G,q[0],.3,q[1],11,12,10+j*1.5,0,{R:dado(j+9),tetto:1}); });
  /* i prigionieri: a sinistra gli uomini, a destra donne e bambini; fra loro i soldati con le lance */
  var UO=[{veste:'#b9a37a',calzoni:'#8a7550'},{veste:'#9a8a6a',calzoni:'#6d5a42'},{veste:'#c4b08a',calzoni:'#7a6a4a'}], DO=[{veste:'#a8553d',lunga:1,manto:'#d8c9a4'},{veste:'#6f8a86',lunga:1,manto:'#c7a877'},{veste:'#d8c9a4',lunga:1,manto:'#8a3a2c'},{veste:'#8c7a4e',lunga:1,manto:'#e8dcc0'}];
  for(i=0;i<54;i++){ var x=-31+(i%9)*2.5+(R()-.5)*.8, z=-4-Math.floor(i/9)*2.4+(R()-.5)*.6; uo(G,Object.assign({},UO[i%3],{fine:8}),h,x,z,-PI/2+.3*(R()-.5)+(i%4===0?.6:0),i%5===0?'prigione':'fermo',{alto:1.74+(i%4)*.03,calvo:false,capelli:['#3a2a1c','#5a4630','#2a1d15'][i%3],barba:i%2?1:0}); }
  for(i=0;i<46;i++){ var x2=9+(i%8)*2.2+(R()-.5)*.7, z2=-4-Math.floor(i/8)*2.4+(R()-.5)*.6, bam=i%5===2; uo(G,Object.assign({},DO[i%4],{fine:8}),h,x2,z2,-PI/2+.5*(R()-.5),bam?'fermo':(i%6===0?'prigione':'fermo'),{alto:bam?1.1:1.62+(i%3)*.03,capelli:['#3a2a1c','#5a4630','#2a1d15','#6d5238'][i%4]}); }
  for(i=0;i<9;i++){ var zg=-2.8-i*2.1; uo(G,i%3===1?Object.assign({},VAN,{pelle:'#9a6a45',capelli:'#1d130c',veste:'#8a6a3a'}):VAN,h,3.2+(R()-.5)*.8,zg,PI*(i%2?.1:-.1)+PI*0,'lancia',{lancia:true,asta:[1.5,.8],alto:1.9,scudo:i%2?VAN.scudo:null,scudoLato:0,fine:10}); }
  /* il vescovo, i diaconi, i vasi d'oro sul tavolo */
  G.tipo=6; G.scatola(-30,.3,16-20.5,5.4,1,1.8,0,'#7d5935'); G.scatola(-30,1.3,-4.5,5.8,.12,2.1,0,'#e8e0cc'); G.tipo=0; var P=new PL.Penna(G,M0(),10);
  [[-32,-4.5,.34,.52],[-30.6,-4.7,.26,.44],[-29.4,-4.4,.3,.58],[-28.2,-4.6,.24,.38],[-31.2,-4.1,.2,.3]].forEach(function(q,j){ P.ell(V(q[0],1.38+q[3]*.5,q[1]),[q[2],q[3]*.55,q[2]],[2.4,1.7,.4]); P.ell(V(q[0],1.38,q[1]),[q[2]*.6,.07,q[2]*.6],[2,1.4,.35]); });
  uo(G,{veste:'#e8e0cc',lunga:1,manto:'#4a2f5a',clamide:1,tavola:null,capelli:'#8f877b',barba:1,barbacol:'#8f877b',pelle:'#d6a078',fine:16},h,-30,-1.9,-PI/2,'parla',{alto:1.84});
  [[-33.2,-2.4],[-26.8,-2.6]].forEach(function(q){ uo(G,{veste:'#e8e0cc',lunga:1,manto:null,capelli:'#3a2a1c',pelle:'#d6a078',fine:12},h,q[0],q[1],-PI/2,'porta',{alto:1.74}); });
  return gira(esci(G,v?{cx:-2,cz:-8,w:66,el:30,y:1}:{cx:-1,cz:-8,w:76,el:30,y:1},{raggio:90,nb:.05,sole:[-.55,.6,.5],csole:[1.25,1.02,.8],ccielo:[.58,.7,.9]}),-.28); }
Q.porto=function(){ return porto(0); }; Q.porto_v=function(){ var r=porto(1); r.L=810; r.A=1080; return r; };
PL.kt={terra:terra,mare:mare,abitato:abitato,porti:porti,hBase:hBase,cBase:cBase,bacino:bacino,tempio:tempio,muro:muro,casa:casa,torre:torre,alberi:alberi,palma:palma,cipresso:cipresso,BIRSA:BIRSA,COM:COM,MIL:MIL,zc:zc,mix:mix,rum:rum,navi:navi,colline:colline,terme:terme,circo:circo,acquedotto:acquedotto,gru:gru,cantiere:cantiere,cespugli:cespugli,pietre:pietre,fiamma:fiamma,fumo:fumo,CALCE:CALCE,lupi:lupi,erba:erba,ground:ground,picchetto:picchetto};      /* per cartagine2.js */
/*FINE*/
})();
