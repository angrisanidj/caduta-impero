/* «Come si abitava a Roma» (23 dicembre 2026). Tavole per l'infografica `abitare`: la domus coi tetti e senza (spaccato), il palazzo d'affitto (insula), i due palazzi del quadro dei limiti d'altezza, la casa grande con fontana e terme,
   la domus divisa dal tramezzo, le due case del Foro di Nerva, il confronto finale. Le stanze e la loro disposizione vengono SOLO dalla pianta che c'era gia' nella pagina (Vitruvio VI 3 e 5, Smith, case di Pompei):
   fauci fra due botteghe, atrio col vano aperto nel tetto (compluvio) e la vasca (impluvio), tablino, peristilio col giardino, stanze attorno. Misure, colori, arredi, persone sono uno SCHEMA (ipotesi), detto in pagina.
   Metri; la domus sta fra x -13,7 e 13,7, z -15,3 (fondo) e 15,3 (strada), girata di .5 rad verso chi guarda */
(function(){ PL.scala=.14; PL.pietra=3; PL.tegola=3; PL.malta=1.1; PL.dritto=true; var S=PL.Solidi, dado=PL.dado, V=PL.v3, PI=Math.PI, M0=function(){ return new THREE.Matrix4(); };
var TEG='#9b6150', TEG2='#8d5646', PIE='#e4dac6', MAR='#f1ebdc', LEG='#7a5533', CALCE='#e8d9bb';
function uo(G,b,x,y,z,ry,posa,o){ return PL.uomo(G,Object.assign({x:x,y:y,z:z,ry:ry,posa:posa,fine:14,alto:1.68},b,o||{})); }
var P1={veste:'#e9dcc0',capelli:'#4a3323'}, DON={veste:'#b8553d',lunga:true,nudegambe:false,maniche:true,capelli:'#3b2a1c'}, SCHI={veste:'#c8b58c',capelli:'#3a2a1f',maniche:false}, TOG={veste:'#f1ead8',lunga:true,nudegambe:false,manto:'#e6dcc4',clamide:true,capelli:'#6b5a48'}, BAM={veste:'#6f8a86',capelli:'#2f2218'};
function esci(G,vista,o,a,altro){ var g=new THREE.Group(); g.add(G.maglia()); (G.extra||[]).forEach(function(e){ g.add(e); }); (altro||[]).forEach(function(e){ g.add(e); }); if(a){ g.rotation.y=a; var h=new THREE.Group(); h.add(g); g=h; }
  return {gruppo:g,vista:vista,opzioni:Object.assign({nb:.05,raggio:44,sole:[-.55,.7,.6],csole:[1.16,1.03,.84],ccielo:[.62,.72,.88],isole:1.18,icielo:1.02,amb:.2,espo:1.08},o||{}),L:1600,A:1066}; }
/* muro dritto lungo x (orient 'x', fisso z) o lungo z ('z', fisso x), da a a b, buchi [{c,w,h}], colore, tipo di texture; y0 base */
function muro(G,or,f,a,b,h,gaps,col,tipo,t,y0){ t=t||.5; y0=y0||0; G.tipo=tipo==null?0:tipo; gaps=(gaps||[]).slice().sort(function(p,q){ return p.c-q.c; }); var cur=a;
  function pezzo(u0,u1,yy,hh){ if(u1-u0<.02||hh<.02) return; var c=(u0+u1)/2, l=u1-u0; if(or==='x') G.scatola(c,yy,f,l,hh,t,0,col); else G.scatola(f,yy,c,t,hh,l,0,col); }
  gaps.forEach(function(g){ if(g.c-g.w/2<a-.01||g.c+g.w/2>b+.01) return; var g0=g.c-g.w/2, g1=g.c+g.w/2; pezzo(cur,g0,y0,h); pezzo(g0,g1,y0+g.h,h-g.h); cur=g1; }); pezzo(cur,b,y0,h); G.tipo=0; }
/* colonna liscia con base e capitello semplici */
function colonna(G,x,z,h,r,col){ r=r||.3; col=col||MAR; G.tipo=0; G.scatola(x,0,z,r*2.7,.22,r*2.7,0,col); G.cilindro(x,.22,z,r,h-.5,col,12,r*.86); G.scatola(x,h-.28,z,r*2.7,.28,r*2.7,0,col); }
function letto(G,x,z,ry,col,y){ y=y||0; G.tipo=6; G.scatola(x,y,z,2,.42,.95,ry,LEG); G.tipo=0; G.scatola(x,y+.42,z,1.9,.2,.88,ry,col); G.scatola(x-Math.cos(ry)*.82,y+.62,z+Math.sin(ry)*.82,.3,.12,.5,ry,'#f3ead3'); }
function tavolo(G,x,z,ry,y){ y=y||0; G.tipo=6; G.scatola(x,y+.62,z,1.2,.08,.7,ry,LEG); [[-.5,-.25],[.5,-.25],[-.5,.25],[.5,.25]].forEach(function(q){ var c=Math.cos(ry),s=Math.sin(ry); G.scatola(x+q[0]*c+q[1]*s,y,z-q[0]*s+q[1]*c,.07,.62,.07,0,LEG); }); G.tipo=0; }
function anfora(G,x,z,y){ y=y||0; G.tipo=0; G.cilindro(x,y,z,.2,.55,'#b9733f',9,.06); G.cilindro(x,y+.55,z,.08,.18,'#b9733f',8,.12); G.cilindro(x,y+.7,z,.12,.05,'#b9733f',8,.14); }
function cespuglio(G,x,z,r,col){ var P=new PL.Penna(G,M0(),7), R=dado(Math.round(x*7+z*13)+9), i; G.tipo=3; for(i=0;i<34;i++){ var a=R()*6.28,q=Math.sqrt(R())*r*.75; P.ell(V(x+Math.cos(a)*q,r*(.15+R()*.85*(1.1-q/r)),z+Math.sin(a)*q),[r*.17,r*.13,r*.17],G.tono(col||'#6d8a45',.4),[R(),R(),R()]); } G.tipo=0; }
function albero(G,x,z,h,col,n){ var R=dado(Math.round(x*3+z*5)+4), P=new PL.Penna(G,M0(),8), i; h*=1.2; col=col||'#7a9350'; n=n||150; G.tipo=6; P.arto(V(x,0,z),V(x+h*.03,h*.5,z),h*.035,h*.022,'#7a5a3e'); for(i=0;i<5;i++){ var b=i*1.3+R(); P.arto(V(x+h*.02,h*.36,z),V(x+Math.cos(b)*h*.17,h*.6,z+Math.sin(b)*h*.17),h*.016,h*.008,'#7a5a3e'); }
  G.tipo=3; for(i=0;i<n;i++){ var a=R()*6.28,q=Math.sqrt(R()),w=.42+R()*.54; q*=h*.31*(Math.sin((w-.36)/.64*PI)*.9+.2); P.ell(V(x+Math.cos(a)*q,h*w,z+Math.sin(a)*q),[h*.055,h*.04,h*.055],G.tono(col,.4),[R(),R(),R()]); } G.tipo=0; }
/* strada di basoli davanti e case vicine senza dettagli */
function strada(G,z0,z1,x0,x1){ var R=dado(5), x, z; G.tipo=1; for(x=x0;x<x1;x+=3) for(z=z0;z<z1;z+=3) G.quad([x,-.02,z],[x,-.02,Math.min(z1,z+3)],[x+3,-.02,Math.min(z1,z+3)],[x+3,-.02,z],G.tono(R()<.5?'#b3a48e':'#a69784',.1)); G.scatola((x0+x1)/2,-.02,z0-.35,x1-x0,.2,.7,0,'#c4b89f'); G.scatola((x0+x1)/2,-.02,z1+.35,x1-x0,.2,.7,0,'#c4b89f'); G.tipo=0; }
function terraG(G,x0,x1,z0,z1,col,y){ G.tipo=1; G.quad([x0,y,z0],[x0,y,z1],[x1,y,z1],[x1,y,z0],'#b3a994'); G.tipo=0; }
function terra(G,x0,x1,z0,z1,col){ G.tipo=3; var p=1.6, R=dado(3); for(var x=x0;x<x1;x+=p) for(var z=z0;z<z1;z+=p) G.quad([x,-.03,z],[x,-.03,z+p],[x+p,-.03,z+p],[x+p,-.03,z],G.tono(col||'#c0ad84',.1)); G.tipo=0; }
/* la città attorno: un plastico più chiaro del soggetto, così la casa di cui si parla resta in evidenza. Case qualsiasi, uno schema. buchi: [x0,x1,z0,z1] da lasciare liberi */
function schiari(c,k){ return '#'+new THREE.Color(c).lerp(new THREE.Color('#e4d8bf'),k).getHexString(); }
function isolato(G,x,z,w,d,h,col,teg,R){ var n=Math.max(1,Math.round((h-1)/3.1)), i, k, fin=schiari('#5a4636',.12), cor=schiari('#e9dcc0',.3), y; G.tipo=0; G.scatola(x,0,z,w,h,d,0,col); G.scatola(x,0,z,w+.12,.9,d+.12,0,schiari('#9b6a4c',.45)); G.scatola(x,h-.22,z,w+.45,.22,d+.45,0,cor);
  for(k=0;k<n;k++){ y=k?.9+k*h/n:0; for(i=0;i<Math.floor(w/2.3);i++){ var u=x-w/2+(i+.5)*w/Math.floor(w/2.3); if(k||R()<.6){ var ww=k?.8:1.5, hh=k?1.25:2.35; G.scatola(u,y,z+d/2+.02,ww,hh,.1,0,fin); if(k) G.scatola(u,y-.1,z+d/2+.08,ww+.3,.1,.24,0,cor); else if(R()<.45) G.quad([u-1,2.75,z+d/2+.05],[u-1,2.45,z+d/2+1.1],[u+1,2.45,z+d/2+1.1],[u+1,2.75,z+d/2+.05],schiari(TEG,.3)); } }
    for(i=0;i<Math.floor(d/2.6);i++){ var v=z-d/2+(i+.5)*d/Math.floor(d/2.6); if(k) [-1,1].forEach(function(q){ G.scatola(x+q*(w/2+.02),y,v,.1,1.25,.8,0,fin); }); } }
  if(w>=d) G.tetto(x,h,z,w,d,d*.2,0,teg,col,.5); else G.tetto(x,h,z,d,w,w*.2,PI/2,teg,col,.5); G.tipo=0; if(R()<.4) G.scatola(x+(R()-.5)*w*.5,h+.4,z-d*.2,.7,1.8,.7,0,cor); }
function citta(G,seme,x0,x1,z0,z1,buchi,o){ o=o||{}; var R=dado(seme), z=z0, k=o.k==null?.42:o.k, hm=o.h||[4.6,9.5]; G.tipo=1; G.quad([x0-60,-.06,z0-60],[x0-60,-.06,z1+40],[x1+60,-.06,z1+40],[x1+60,-.06,z0-60],'#bcae95'); G.tipo=0;
  while(z<z1){ var d=8+R()*3.5, x=x0+R()*4; while(x<x1){ var w=8+R()*9, h=hm[0]+R()*(hm[1]-hm[0]), a=x, b=x+w, c=z, e=z+d; if(!(buchi||[]).some(function(q){ return b>q[0]&&a<q[1]&&e>q[2]&&c<q[3]; })){ if(R()<.1) albero(G,x+w/2,z+d/2,5+R()*2,schiari('#7a9350',.3),70); else isolato(G,x+w/2,z+d/2,w,d,h,schiari(['#e0cfa6','#d9b98a','#cf9f78','#e6dcc2','#c98a68'][Math.floor(R()*5)],k),schiari(R()<.5?TEG:TEG2,k*.72),R); } x=b+(R()<.3?2.6:.5); } z=z+d+4.2; } }
/* gente per la via: poche figure, ferme o in cammino */
function gente(G,seme,n,x0,x1,z0,z1){ var R=dado(seme), T=[TOG,SCHI,DON,P1,BAM], Q=['passo1','passo2','fermo','parla','porta']; for(var i=0;i<n;i++){ var t=T[Math.floor(R()*5)]; uo(G,t,x0+(i+.2+R()*.6)*(x1-x0)/n,0,z0+R()*(z1-z0),(R()<.5?1:-1)*PI/2+(R()-.5)*.7,Q[Math.floor(R()*5)],{alto:t===BAM?1.15:1.58+R()*.18}); } }
function vicino(G,x,z,w,d,h,col,fronte){ G.tipo=0; G.scatola(x,0,z,w,h,d,0,col||'#d9c8a6'); G.tipo=4; G.tetto(x,h,z,w,d,1.4,0,TEG2,col||'#d9c8a6',.4); G.tipo=0; [-1,1].forEach(function(s){ G.scatola(x+s*w*.22,h*.45,z+d/2+.02,.9,1.2,.05,0,'#5a4636'); }); }
/* ---------- la domus ---------- */
var XL=-13.7, XR=13.7, ZB=-15.3, ZF=15.3;
function pianta(G,aperta,o){ o=o||{};
  var A=!!aperta, cA=A?3.5:null;
  function H(h,lontano,basso){ return A?(lontano?3.5:basso||1.35):h; }
  var rosso='#b5553c', ocra='#d3a96b', giallo='#dcb867', verde='#7c9b72', bianco='#e9dcc0', zoccolo='#8e4a37';
  /* suolo e pavimenti */
  if(!o.nosuolo){  strada(G,16.4,26,-60,60); } G.tipo=0; if(!o.nosuolo&&!o.senzaBase) G.scatola(0,-.6,0,2*XR+.4,.6,(ZF-ZB)+.4,0,'#a99a80');
  function pav(x0,x1,z0,z1,c,tp){ G.tipo=tp||0; G.scatola((x0+x1)/2,0,(z0+z1)/2,x1-x0,.06,z1-z0,0,c); G.tipo=0; }
  pav(XL,XR,0.3,ZF,'#cdb08c'); pav(-9,9,.6,9.3,'#d6b898',7); pav(-3.8,3.8,2.8,7.1,'#6a8f92',5); pav(-4.2,4.2,2.4,7.5,'#efe5cc'); if(A){ G.tipo=5; G.scatola(0,.04,4.95,7.2,.1,4,0,'#5c8d93'); G.tipo=0; }
  pav(XL,XR,-4.2,.3,'#d4b78e'); pav(-3.2,3.2,-4,.2,'#c6564a');
  pav(XL,XR,ZB,-4.2,'#d8c39f'); G.tipo=3; G.scatola(0,.02,-9.6,21,.08,6.9,0,'#6f8f4e'); G.tipo=0;
  /* muri esterni */
  muro(G,'x',ZB,XL,XR,H(4.9,true),null,ocra,0,.55);
  muro(G,'z',XR,ZB,ZF,A?3.5:5.0,null,ocra,0,.55);
  muro(G,'z',XL,ZB,ZF,A?1.0:5.0,[],ocra,0,.55);
  var porteF=[{c:-11.2,w:2.1,h:3.0},{c:-5.4,w:2.4,h:3.0},{c:5.4,w:2.4,h:3.0},{c:11.2,w:2.1,h:3.0},{c:0,w:4.2,h:3.4}];
  muro(G,'x',ZF,XL,XR,A?.9:4.5,A?[]:porteF,ocra,0,.55);
  /* fauci e botteghe */
  muro(G,'z',-2.35,9.5,ZF,H(4.5,false,1.4),null,rosso,0,.45); muro(G,'z',2.35,9.5,ZF,H(4.5,false,1.4),null,rosso,0,.45);
  muro(G,'z',-8.5,9.5,ZF,H(4.5,false,1.4),null,'#c9a06b',0,.4); muro(G,'z',8.5,9.5,ZF,H(4.5,false,1.4),null,'#c9a06b',0,.4);
  muro(G,'x',9.5,XL,XR,H(6.0,false,1.4),[{c:0,w:4.4,h:3.2}],rosso,0,.5);
  /* stanze attorno all'atrio */
  muro(G,'z',-9,.3,9.5,H(6.0,false,1.5),[{c:2.8,w:1.4,h:2.7},{c:7.5,w:1.4,h:2.7}],zoccolo,0,.45); muro(G,'z',9,.3,9.5,H(6.0,false,1.5),[{c:2.8,w:1.4,h:2.7},{c:7.5,w:1.4,h:2.7}],zoccolo,0,.45);
  muro(G,'x',5.4,XL,-9,H(5.0,false,1.35),[{c:-11.4,w:1.4,h:2.7}],giallo,0,.4); muro(G,'x',5.4,9,XR,H(5.0,false,1.35),[{c:11.4,w:1.4,h:2.7}],giallo,0,.4);
  var dz=[{c:0,w:6,h:4.5},{c:-11.4,w:1.4,h:2.7},{c:-6.2,w:1.4,h:2.7},{c:6.2,w:1.4,h:2.7},{c:11.4,w:1.4,h:2.7}];
  muro(G,'x',.3,XL,-9,H(5.0,false,1.4),dz,ocra,0,.5); muro(G,'x',.3,-9,9,H(6.0,false,1.4),dz,ocra,0,.5); muro(G,'x',.3,9,XR,H(5.0,false,1.4),dz,ocra,0,.5);
  /* tablino e stanze accanto */
  muro(G,'z',-3.4,-4.2,.3,H(5.0,false,1.4),null,rosso,0,.45); muro(G,'z',3.4,-4.2,.3,H(5.0,false,1.4),null,rosso,0,.45);
  muro(G,'z',-9,-4.2,.3,H(5,false,1.35),[{c:-1.6,w:1.3,h:2.7}],giallo,0,.4); muro(G,'z',9,-4.2,.3,H(5,false,1.35),[{c:-1.6,w:1.3,h:2.7}],giallo,0,.4);
  muro(G,'x',-4.2,XL,XR,H(5.0,false,1.4),[{c:0,w:4.4,h:3.6},{c:-11.4,w:1.4,h:2.7},{c:11.4,w:1.4,h:2.7}],ocra,0,.5);
  /* peristilio: colonne attorno al giardino, banchina */
  var xs=[], i; for(i=-10.5;i<=10.6;i+=3.5) xs.push(i);
  xs.forEach(function(x){ colonna(G,x,-13.2,3.9); colonna(G,x,-5.7,3.9); });
  [-9.6,-7.8,-6.9].forEach(function(z,k){ if(k===0) return; });
  [-11,-8.2].forEach(function(z){ colonna(G,-11.7,z,3.9); colonna(G,11.7,z,3.9); });
  G.tipo=0; G.scatola(0,3.9,-13.2,23.6,.5,.6,0,PIE); G.scatola(0,3.9,-5.7,23.6,.5,.6,0,PIE); G.scatola(-11.7,3.9,-9.5,.6,.5,8,0,PIE); G.scatola(11.7,3.9,-9.5,.6,.5,8,0,PIE);
  /* giardino: aiuole e due vasche */
  G.tipo=3; [[-6.2,-9.5],[6.2,-9.5]].forEach(function(q){ G.scatola(q[0],0,q[1],6.4,.28,4.6,0,'#7e9b54'); cespuglio(G,q[0]-1.4,q[1]-.8,.9); cespuglio(G,q[0]+1.3,q[1]+.8,.8,'#71903f'); }); G.tipo=0;
  G.tipo=0; G.scatola(0,0,-9.5,3.4,.3,3.4,0,PIE); G.tipo=5; G.scatola(0,.22,-9.5,2.8,.12,2.8,0,'#5c8d93'); G.tipo=0;
  albero(G,-9.6,-12.2,3.6); albero(G,9.7,-6.6,3.2,'#76943f');
  if(A) arredi(G);
  G.tipo=0;
}
function arredi(G){
  /* triclinio: tre letti attorno al tavolo (stanza a sinistra del tablino), cubicula, cucina, impluvio */
  letto(G,-11.4,2.2,0,'#a24a3c'); letto(G,-11.4,7.4,0,'#3f6e6a'); letto(G,11.4,2.2,PI,'#a24a3c'); letto(G,11.4,7.4,PI,'#d1a75c');
  tavolo(G,-6.2,-2,0); letto(G,-6.2,-3.4,0,'#a24a3c'); letto(G,-7.9,-1.9,PI/2,'#3f6e6a'); letto(G,-4.5,-1.9,PI/2,'#d1a75c');
  letto(G,-11.4,-2,0,'#3f6e6a'); letto(G,10.4,-2,PI,'#a24a3c'); tavolo(G,6.2,-1.8,0);
  G.tipo=1; G.scatola(2,0,-3.3,1.6,1.0,.8,0,'#9a8b73'); G.scatola(2,1.0,-3.3,1.2,.3,.6,0,'#6b5744'); G.tipo=0;
  G.tipo=6; G.scatola(0,0,-.9,2.6,.85,.9,0,LEG); G.scatola(0,.85,-.9,2.8,.12,1.0,0,'#9a7248'); G.tipo=0;
  anfora(G,-12.4,11.4); anfora(G,-9.8,13.6); anfora(G,12.4,12.5); anfora(G,5.2,11.6); anfora(G,-3.3,7.2); anfora(G,3.3,2.5);
  G.tipo=6; G.scatola(-5.4,0,12.6,3,1,1.2,0,LEG); G.scatola(5.4,0,12.6,3,1,1.2,0,LEG); G.tipo=0; G.scatola(-11.2,0,14.4,1.2,.6,.8,0,'#b8a584'); G.scatola(11.2,0,14.4,1.2,.6,.8,0,'#b8a584');
  /* persone, poche: serve la scala */
  uo(G,TOG,-1.6,0,1.2,-1.2,'parla',{alto:1.72}); uo(G,DON,-.2,0,8.1,-.7,'porta',{alto:1.6});
  uo(G,SCHI,-6,0,4.3,0,'passo1',{alto:1.7});      // 25 dicembre 2026: tolto il bambino che correva dentro la vasca (nelle tavole q6 e q8 l'acqua è stata ritoccata, src/prove/notte/bimbo.py)
  uo(G,SCHI,-5.4,0,13.2,-PI/2,'parla',{alto:1.7}); uo(G,TOG,6.2,0,-9.5,-.4,'passo1',{alto:1.72}); uo(G,DON,-6.4,0,-9.2,.8,'fermo',{alto:1.6});
  uo(G,P1,-6.2,.5,-1.7,0,'siede',{alto:1.7}); }
function tetti(G){
  var T=4; function tt(x,y,z,sx,sz,h,ry,col,muro,sp){ G.tipo=4; G.tetto(x,y,z,sx,sz,h,ry,col||TEG,muro||'#dccaa6',sp==null?.45:sp); G.tipo=0; }
  /* botteghe e fauci: falde verso la strada */
  tt(-8.2,4.5,12.4,11.2,5.8,1.3,0,TEG); tt(8.2,4.5,12.4,11.2,5.8,1.3,0,TEG2); tt(0,4.5,12.4,4.7,5.8,1.3,0,TEG);
  /* atrio: falde verso il vano del compluvio */
  var yo=6.0, yi=5.0, X0=-9,X1=9,Z0=.3,Z1=9.5, x0=-5.2,x1=5.2,z0=2.2,z1=7.6; G.tipo=4;
  G.quad([X0-.5,yo,Z1+.5],[X1+.5,yo,Z1+.5],[x1,yi,z1],[x0,yi,z1],TEG).quad([X1+.5,yo,Z0-.5],[X0-.5,yo,Z0-.5],[x0,yi,z0],[x1,yi,z0],TEG2).quad([X0-.5,yo,Z0-.5],[X0-.5,yo,Z1+.5],[x0,yi,z1],[x0,yi,z0],TEG).quad([X1+.5,yo,Z1+.5],[X1+.5,yo,Z0-.5],[x1,yi,z0],[x1,yi,z1],TEG); G.tipo=0;
  G.scatola(0,5.0,z0-.2,10.6,.2,.3,0,PIE); G.scatola(0,5.0,z1+.2,10.6,.2,.3,0,PIE);
  /* le stanze attorno */
  tt(-11.35,5.0,2.9,4.7,5.2,1.0,PI/2,TEG); tt(-11.35,5.0,7.4,4.7,4.1,.9,PI/2,TEG2); tt(11.35,5.0,2.9,4.7,5.2,1.0,PI/2,TEG); tt(11.35,5.0,7.4,4.7,4.1,.9,PI/2,TEG2);
  tt(0,5.0,-1.95,6.8,4.5,1.2,PI/2,TEG); tt(-11.35,5.0,-1.95,4.7,4.5,1.0,PI/2,TEG2); tt(-6.2,5.0,-1.95,5.6,4.5,1.0,PI/2,TEG); tt(6.2,5.0,-1.95,5.6,4.5,1.0,PI/2,TEG2); tt(11.35,5.0,-1.95,4.7,4.5,1.0,PI/2,TEG);
  /* portici del peristilio: ciambella inclinata verso il giardino */
  var o=[[XL-.4,ZB-.4],[XR+.4,ZB-.4],[XR+.4,-4.2+.4],[XL-.4,-4.2+.4]], ii=[[-12.3,-13.9],[12.3,-13.9],[12.3,-5.0],[-12.3,-5.0]], yO=5.3, yI=4.5; G.tipo=4;
  for(var k=0;k<4;k++){ var a=o[k], b=o[(k+1)%4], c=ii[(k+1)%4], d=ii[k]; G.quad([a[0],yO,a[1]],[d[0],yI,d[1]],[c[0],yI,c[1]],[b[0],yO,b[1]],k%2?TEG2:TEG); } G.tipo=0;
  G.tipo=0; G.scatola(0,4.4,-13.5,25.6,.4,.5,0,PIE); G.scatola(0,4.4,-5.4,25.6,.4,.5,0,PIE); G.scatola(-12.2,4.4,-9.5,.5,.4,8.6,0,PIE); G.scatola(12.2,4.4,-9.5,.5,.4,8.6,0,PIE);
  /* comignoli e i vicini */
  G.scatola(-12.6,5.6,-9,.9,1.3,.9,0,'#c6ad85'); G.scatola(11.7,5.6,-1.2,.9,1.3,.9,0,'#c6ad85'); }
function fin(r,dim){ if(dim){ r.L=dim[0]; r.A=dim[1]; } return r; }
function persone(G){ uo(G,TOG,-.5,0,19,-1.4,'passo1',{alto:1.72}); uo(G,DON,6.5,0,19.4,-PI/2+.3,'porta',{alto:1.6}); uo(G,SCHI,-9,0,20.5,PI/2,'fermo',{alto:1.7}); anfora(G,10.4,20); }
function vicini(G){ citta(G,41,-62,64,-58,40,[[-16.2,16.2,-17.5,40]],{h:[4.4,7.2]}); gente(G,8,9,-26,24,17.5,24); }
var VD={cx:1,cz:-1,w:62,el:50,y:2.2}, RD=.5;
function tavoleDomus(aperta,o){ o=o||{}; var G=new S(); if(o.tettiSolo){ tetti(G); return fin(esci(G,Object.assign({},VD,o.v||{}),{raggio:44},RD),o.dim); } pianta(G,aperta); if(!aperta) tetti(G); if(o.quieta) citta(G,41,-62,64,-58,40,[[-16.2,16.2,-17.5,40]],{h:[4.4,6.4],k:.8}); else { vicini(G); persone(G); } return fin(esci(G,Object.assign({},VD,o.v||{}),{raggio:44},RD),o.dim); }
/* ---------- utilita': un oggetto costruito a parte, scalato e spostato dentro la tavola ---------- */
function mettiIn(G,fn,ox,oz,k,oy){ var H=new S(), i; H.R=G.R; fn(H); k=k||1; oy=oy||0; for(i=0;i<H.p.length;i+=3){ H.p[i]=H.p[i]*k+ox; H.p[i+1]=H.p[i+1]*k+oy; H.p[i+2]=H.p[i+2]*k+oz; }
  for(i=0;i<H.p.length;i+=3000){ Array.prototype.push.apply(G.p,H.p.slice(i,i+3000)); Array.prototype.push.apply(G.n,H.n.slice(i,i+3000)); Array.prototype.push.apply(G.c,H.c.slice(i,i+3000)); } for(i=0;i<H.t.length;i+=3000) Array.prototype.push.apply(G.t,H.t.slice(i,i+3000));
  (H.corpi||[]).forEach(function(q){ q[1].premultiply(M0().makeTranslation(ox,oy,oz).multiply(M0().makeScale(k,k,k))); (G.corpi=G.corpi||[]).push(q); });
  (H.extra||[]).forEach(function(e){ e.position.set(e.position.x*k+ox,e.position.y*k+oy,e.position.z*k+oz); e.scale.multiplyScalar(k); (G.extra=G.extra||[]).push(e); }); }
var TX={}; function tex(){ if(TX.a) return TX.a; var c=document.createElement('canvas'); c.width=c.height=64; var g=c.getContext('2d'), r=g.createRadialGradient(32,32,0,32,32,32); r.addColorStop(0,'rgba(255,255,255,1)'); r.addColorStop(.35,'rgba(255,255,255,.62)'); r.addColorStop(1,'rgba(255,255,255,0)'); g.fillStyle=r; g.fillRect(0,0,64,64); return TX.a=new THREE.CanvasTexture(c); }
function sbuffo(G,x,y,z,r,col,op,add){ var m=new THREE.SpriteMaterial({map:tex(),color:new THREE.Color(col).convertSRGBToLinear(),opacity:op,transparent:true,depthWrite:false,blending:add?THREE.AdditiveBlending:THREE.NormalBlending}), s=new THREE.Sprite(m); s.position.set(x,y,z); s.scale.set(r*2,r*2*(add?1.5:1),1); (G.extra=G.extra||[]).push(s); }
function vampa(G,x,y,z,h,R){ for(var i=0;i<26;i++){ var f=i/26; sbuffo(G,x+(R()-.5)*h*.34*(1-f)+f*h*.1,y+f*h+R()*.3,z+(R()-.5)*h*.2*(1-f),h*(.2*(1-f*.8)+.03),f<.25?'#ffd98a':f<.55?'#ff9c30':'#e8501a',.36*(1-f*.55),true); } }
function fumo(G,x,y,z,h,R){ for(var i=0;i<22;i++){ var f=i/22; sbuffo(G,x+f*h*.22+(R()-.5)*h*.08,y+f*h,z+(R()-.5)*.8,.7+f*h*.17,'#8d8782',.5*(1-f*.5),false); } }
function pannelloMuro(G,P0,P1,y0,y1,vani,prof,dentro,col,tipo){ G.tipo=tipo==null?2:tipo; G.pannello(P0,P1,y0,y1,vani,prof,dentro,col); G.tipo=0; }
function forno(G,x,z){ G.tipo=2; G.scatola(x,0,z,2.4,.9,2,0,'#9c553c'); var P=new PL.Penna(G,M0(),10); P.ell(V(x,.95,z),[1.15,.85,.95],'#a85a3b'); G.tipo=0; G.scatola(x+.2,.5,z+1.02,.9,.6,.08,0,'#2a1f1a'); }
function dolio(G,x,z){ G.tipo=0; G.cilindro(x,0,z,.5,.7,'#a8693f',10,.34); G.cilindro(x,.7,z,.34,.14,'#a8693f',10,.38); }
function bancone(G,x,z,l,ry){ G.tipo=1; G.scatola(x,0,z,l,1.0,.7,ry||0,'#b89a74'); G.tipo=6; G.scatola(x,1.0,z,l+.1,.1,.8,ry||0,LEG); G.tipo=0; }
function mensola(G,x,z,l){ G.tipo=6; G.scatola(x,1.4,z,l,.07,.4,0,LEG); G.scatola(x,2.2,z,l,.07,.4,0,LEG); G.tipo=0; for(var i=0;i<l/.6;i++){ anfora(G,x-l/2+.3+i*.6,z,1.47); anfora(G,x-l/2+.3+i*.6,z,2.27); } }
/* ---------- il palazzo d'affitto (insula): spaccato, fronte aperta. Aracoeli e Diana: due esempi (A66, A72-73), qui schema ---------- */
var HG=4.4, HP=3.1, X0=-8, X1=6, XT=9.5, ZB2=-5, ZF2=5;
/* la facciata della casa d'affitto, sul filo della strada: intonaco crema con lo zoccolo rosso scuro e il mattone che spunta dove e' caduto, due botteghe aperte con l'architrave, la porta della scala, finestre
   piccole con davanzale e imposte di legno, un ballatoio, le tende. Misure e partiture sono uno schema (Aracoeli e Diana, A66 e A72-73) */
function facciataInsula(H,N){ var top=HG+N*HP, zf=ZF2+.45, xa=X0-.25, xb=XT+.25, L=xb-xa, R=dado(23), k, i, vani=[], fin=[[-6,-3.1],[1.6,4.4]], gia=['#b5553d','#d9b56a'];
  vani.push({u:-4.5-xa,w:5.4,b:0,h:3.3},{u:2.5-xa,w:5.4,b:0,h:3.3},{u:8-xa,w:1.5,b:0,h:2.7,arco:true});
  for(k=1;k<=N;k++){ var b=HG+(k-1)*HP+.85; [-6,-3.1,1.6,4.4].forEach(function(x){ vani.push({u:x-xa,w:.86,b:b,h:1.3}); }); vani.push({u:8-xa,w:.5,b:b+.2,h:.9}); }
  H.tipo=0; H.pannello([xa,zf],[xb,zf],0,top,vani,.5,[0,-1],'#dcc8a0');
  H.tipo=2; [[xa,xa+1.05],[-1.8,-.2],[5.2,7.25],[8.75,xb]].forEach(function(q){ H.scatola((q[0]+q[1])/2,0,zf+.03,q[1]-q[0],.95,.12,0,'#86634d'); }); H.tipo=0;
  [[-7.2,-1.8],[-.2,5.2]].forEach(function(q){ H.tipo=1; H.scatola((q[0]+q[1])/2,3.3,zf+.08,q[1]-q[0]+.5,.38,.34,0,'#c9bba1'); H.scatola((q[0]+q[1])/2,0,zf+.1,q[1]-q[0],.16,.5,0,'#b8ab93'); H.tipo=0; });
  for(i=0;i<26;i++){ var px=xa+.4+R()*(L-.8), pz=R()*(top-1.2)+.3, pw=.5+R()*1.2, ph=.4+R()*.9; if(px>-7.3&&px<-1.7&&pz<3.7||px>-.3&&px<5.3&&pz<3.7||px>7.2&&px<8.8&&pz<3.2) continue; H.tipo=2; H.scatola(px,pz,zf+.015,pw,ph,.035,0,'#a47c60'); H.tipo=0; }
  for(k=1;k<=N;k++){ var yb=HG+(k-1)*HP+.85;
    [-6,-3.1,1.6,4.4].forEach(function(x,j){ H.tipo=1; H.scatola(x,yb-.12,zf+.14,1.3,.12,.3,0,'#c6b99f'); H.tipo=6; var r=R(); if(r<.38){ H.scatola(x,yb,zf+.06,.8,1.3,.05,0,LEG); } else { H.scatola(x-.62,yb,zf+.1,.4,1.3,.05,0,'#6f5233'); H.scatola(x+.62,yb,zf+.1,.4,1.3,.05,0,'#6f5233'); } H.tipo=0; });
    H.tipo=0; H.scatola((xa+xb)/2,HG+k*HP-.3,zf+.1,L+.5,.28,.34,0,'#c9b48b'); }
  H.tipo=0; H.scatola((xa+xb)/2,HG-.3,zf+.1,L+.4,.3,.36,0,'#c9b48b');
  /* ballatoio di legno al secondo piano e tende davanti alle botteghe */
  var yy=HG+HP; H.tipo=6; H.scatola(-4.6,yy-.12,zf+.65,6.4,.14,1.2,0,LEG); for(i=0;i<=10;i++) H.scatola(-7.8+i*.64,yy,zf+1.2,.07,.9,.07,0,LEG); H.scatola(-4.6,yy+.88,zf+1.2,6.4,.08,.1,0,LEG); [-7.4,-4.6,-1.8].forEach(function(x){ H.scatola(x,yy-.9,zf+.3,.14,.8,.7,0,LEG); }); H.tipo=0;
  [[-4.5,0],[2.5,1]].forEach(function(q){ var x=q[0]; H.quad([x-2.8,3.5,zf+.1],[x-2.8,2.85,zf+1.6],[x+2.8,2.85,zf+1.6],[x+2.8,3.5,zf+.1],gia[q[1]]); });
  H.tipo=6; [[-4.5],[2.5]].forEach(function(q){ [-2.7,2.7].forEach(function(d){ H.scatola(q[0]+d,0,zf+1.55,.07,2.9,.07,0,LEG); }); }); H.tipo=0; }
function insula(H,o){ o=o||{}; var N=o.piani==null?4:o.piani, Y=[0], i, k, top=HG+N*HP, R=dado(31), alt=o.alt||null;
  for(i=0;i<=N;i++) Y.push(HG+i*HP-0); // Y[1] = soffitto del pianterreno ...
  if(o.faldaFronte){ var xa0=X0-.5, xb0=XT+.5, ht0=2.6; H.tipo=4; H.quad([xa0,top-.3,ZF2+.6],[xb0,top-.3,ZF2+.6],[xb0,top+ht0,0],[xa0,top+ht0,0],TEG); H.tipo=0; H.scatola(-1,top+ht0,0,XT-X0+.6,.2,.3,0,'#a9532f'); return top; }
  if(o.facciata==='sola'){ facciataInsula(H,N); return top; }
  var cast='#c9ad84', mat='#b3906f', int1='#d9bd8f', int2='#c98a63', int3='#c9b27f';
  /* suolo: strada di basoli, il cortile, la terra */
  if(!o.nosuolo){ strada(H,5.9,13,-60,70);  } H.tipo=1; for(var x=9.6;x<20;x+=2.5) for(var z=-5;z<5.4;z+=2.5) H.quad([x,.0,z],[x,.0,z+2.5],[x+2.5,.0,z+2.5],[x+2.5,.0,z],H.tono('#bfb09a',.08)); H.tipo=0;
  /* muri di cinta e facce */
  var vv=[], u;
  function finestreMuro(L,x0f){ var v=[]; for(k=0;k<=N;k++){ var b=(k===0?1.3:HG+(k-1)*HP+.9); for(u=x0f;u<L-1;u+=3.6) v.push({u:u,w:1.0,b:b,h:k===0?1.6:1.45,arco:true}); } return v; }
  var Lback=(XT+.25)-(X0-.25);
  pannelloMuro(H,[X0-.25,ZB2+.25],[XT+.25,ZB2+.25],0,top,finestreMuro(Lback,1.8),.5,[0,-1],mat,2);
  /* parete di sinistra, con crepa e puntello a richiesta */
  var vl=[]; for(k=0;k<=N;k++){ var bb=(k===0?1.3:HG+(k-1)*HP+.9); [2.5,7.4].forEach(function(uu){ vl.push({u:uu,w:1.0,b:bb,h:k===0?1.6:1.45,arco:true}); }); }
  pannelloMuro(H,[X0+.25,ZF2],[X0+.25,ZB2-.5],0,top,vl,.5,[-1,0],mat,2);
  pannelloMuro(H,[XT-.25,ZF2],[XT-.25,ZB2],0,top,[{u:3,w:.7,b:HG+.9,h:1.1,arco:true},{u:3,w:.7,b:HG+HP+.9,h:1.1,arco:true},{u:3,w:.7,b:HG+2*HP+.9,h:1.1,arco:true},{u:3,w:.7,b:HG+3*HP+.9,h:1.1,arco:true}],.5,[1,0],mat,2);
  /* il fronte: pilastri del pianterreno e cornicione sottile ai piani */
  H.tipo=2; [X0,-1,X1].forEach(function(x){ H.scatola(x,0,ZF2,1.0,HG,.7,0,'#8a6650'); }); H.scatola(XT-.3,0,ZF2,.8,HG,.7,0,'#8a6650'); H.tipo=0;
  for(k=0;k<=N;k++){ var yy=k===0?HG:Y[k+1]; H.tipo=0; H.scatola((X0+XT)/2,yy-.3,0,XT-X0-.2,.3,2*ZF2-.3,0,k===0?'#b79f7c':'#c4ab84'); }
  H.scatola((X0+X1)/2,top-.05,.25,X1-X0+.4,.3,2*ZF2+.5,0,'#c9b48b');
  /* il vano sotto il cornicione davanti ai piani alti: soglie */
  for(k=1;k<=N;k++){ var y0=HG+(k-1)*HP; H.scatola((X0+X1)/2,y0,ZF2-.05,X1-X0,.55,.1,0,'#bfa57d'); H.scatola(XT-1.5,y0,ZF2-.05,2.5,.5,.1,0,'#bfa57d'); }
  /* tramezzi di ogni piano */
  for(k=0;k<=N;k++){ var yb=k===0?0:HG+(k-1)*HP, hh=(k===0?HG:HP)-.35; muro(H,'z',-1,ZB2+.1,ZF2-.1,hh,[{c:0,w:1.2,h:Math.min(2.4,hh-.5)}],int1,0,.35,yb); muro(H,'z',X1,ZB2+.1,ZF2-.1,.95,[],int2,0,.4,yb); }
  /* i due appartamenti hanno una divisione anche in profondita' nei piani alti */
  for(k=1;k<=N;k++){ var ya=HG+(k-1)*HP; muro(H,'x',-1.5,X0+.1,-1,HP-.4,[{c:-4.5,w:1.1,h:2.3}],int3,0,.3,ya); }
  /* pianterreno: mezzanino di legno sul fondo, scala a pioli */
  var ym=2.75; H.tipo=6; H.scatola((X0+X1)/2,ym-.2,-2.9,X1-X0-.6,.2,4.2,0,LEG); H.scatola(-3,ym-.2+.2,-.7,12,.5,.1,0,'#8a6a45'); [-7,0.4,5].forEach(function(x){ H.scatola(x,0,-.9,.18,ym-.2,.18,0,LEG); }); [0,1,2,3,4,5,6,7].forEach(function(j){ H.scatola(-3.9,.2+j*.33,-.3+.02,.9,.07,.1,0,LEG); }); H.tipo=0;
  H.scatola(-4.5,0,-.3,.1,2.9,.1,0,LEG); H.scatola(-3.3,0,-.3,.1,2.9,.1,0,LEG);
  /* i solai del pianterreno e degli altri piani: pavimento */
  /* pianterreno: forno e bottega del pane a sinistra, osteria a destra */
  forno(H,-6.2,-3.7); bancone(H,-3.4,4.3,5,0); H.tipo=0; for(i=0;i<3;i++) H.scatola(-6.8+i*.55,0,2.9,.45,.35,.35,0,'#e9dfc9'); anfora(H,-7.2,-1.4); 
  mensola(H,3.2,-4.5,4.2); dolio(H,.7,1.6); dolio(H,1.9,1.6); dolio(H,3.1,1.6); bancone(H,2.6,4.3,4,0);
  /* mezzanino: un letto e una cassa per bottega */
  letto(H,-5.2,-3.1,0,'#8a3f33',ym); letto(H,3.3,-3.1,0,'#3f6e6a',ym); H.tipo=6; H.scatola(-1.9,ym,-4.3,.8,.5,.6,0,LEG); H.scatola(5.2,ym,-4.3,.8,.5,.6,0,LEG); H.tipo=0;
  /* piani alti: due alloggi per piano con letti, tavolo, anfore; i piu' alti hanno meno cose */
  for(k=1;k<=N;k++){ var yf=HG+(k-1)*HP, ric=N+1-k;
    letto(H,-5.6,-3.4,0,['#8a3f33','#3f6e6a','#b88a3c','#6b4a77'][k-1],yf); tavolo(H,-3.2,.5,0,yf); anfora(H,-7.1,1.8,yf); if(ric>1) anfora(H,-2,-4.4,yf);
    letto(H,2.8,-3.6,0,['#3f6e6a','#8a3f33','#6b4a77','#b88a3c'][k-1],yf); tavolo(H,3.6,.8,0,yf); anfora(H,5.2,-4,yf); if(k%2) anfora(H,.5,-4.4,yf);
    /* il braciere */ H.tipo=0; H.scatola(.7,yf,.2,.6,.35,.6,0,'#5b4a3d'); H.scatola(.7,yf+.35,.2,.5,.05,.5,0,'#d4631f'); }
  /* interni: parete di fondo intonacata con zoccolo, stuoie, mensole coi vasi, casse, panni stesi alle finestre; pane e tegami sui banchi */
  for(k=1;k<=N;k++){ var yq=HG+(k-1)*HP, zf=ZB2+.62, cz=['#a4503c','#6f8f7a','#b88a3c','#8a7a62'][k-1], c1=['#eddcb4','#e6d3a8','#dfcba0','#d6c39a'][k-1]; H.tipo=7; [[X0+.6,-1.25],[-.75,X1-.25]].forEach(function(q){ var w=q[1]-q[0], c=(q[0]+q[1])/2; H.scatola(c,yq,zf,w,.85,.05,0,cz); H.scatola(c,yq+.85,zf,w,.06,.06,0,'#f4ead0'); H.scatola(c,yq+2.4,zf,w,HP-2.8,.05,0,c1); }); H.tipo=0;
    H.scatola(3.4,yq+.005,1.4,2.6,.03,1.7,0,['#a4503c','#5f7f78','#b88a3c','#8a7a62'][k-1]); H.scatola(3.4,yq+.03,1.4,2.2,.015,1.3,0,'#e6d3a8'); H.tipo=6; H.scatola(-6.9,yq,1.1,.9,.55,.6,0,'#6b4a2c'); H.scatola(4.9,yq,-1.2,.6,.5,1,0,'#6b4a2c'); H.tipo=0; H.cilindro(-3.4,yq+.7,.5,.13,.12,'#b9733f',9,.16); H.cilindro(3.4,yq+.7,.8,.1,.16,'#c98a55',9,.07); [2.2,2.9,3.6].forEach(function(x,q){ H.cilindro(x,yq+.7,.75+q*.1,.07,.05,'#d9b56a',8,.09); }); }
  H.scatola(-7.2,HG+HP+1.7,ZF2-.25,.02,.02,.02,0,LEG); [[-6.7,'#e9dcc0'],[-6,'#b8553d'],[-5.2,'#e6d3a8'],[-4.5,'#6f8a86']].forEach(function(q){ H.quad([q[0]-.28,HG+HP*3+2.35,ZF2-.45],[q[0]-.28,HG+HP*3+1.25,ZF2-.42],[q[0]+.28,HG+HP*3+1.25,ZF2-.48],[q[0]+.28,HG+HP*3+2.35,ZF2-.45],q[1]); }); H.tipo=6; H.scatola(-5.6,HG+HP*3+2.34,ZF2-.45,3.6,.03,.03,0,LEG); H.tipo=0;
  var Pn=new PL.Penna(H,M0(),10); for(i=0;i<9;i++) Pn.ell(V(-5.4+i*.45,1.2,4.3+(i%2)*.14-.07),[.19,.09,.19],H.tono('#c98a45',.2)); for(i=0;i<4;i++) H.cilindro(1.2+i*.8,1.1,4.3,.17,.14,'#b9733f',10,.2);
  /* persone: una per piano, a posti diversi */
  uo(H,SCHI,-6.2,0,-1.3,PI/2,'passo1',{alto:1.7}); uo(H,DON,2.2,0,.2,-PI/2,'porta',{alto:1.6}); uo(H,P1,-5.2,ym+.55,-3.1,0,'siede',{alto:1.7});
  uo(H,DON,-3.6,HG,1.3,-1,'fermo',{alto:1.6}); uo(H,BAM,-1.9,HG,2.6,.4,'corre',{alto:1.1}); uo(H,SCHI,3,HG,-.8,PI/2+.4,'parla',{alto:1.7});
  uo(H,TOG,-5.8,HG+HP,-1.6,-1,'parla',{alto:1.72}); uo(H,DON,2,HG+HP,-1,.6,'passo1',{alto:1.6}); uo(H,P1,-2.8,HG+2*HP,-.7,PI/2,'siede',{alto:1.7}); uo(H,SCHI,3.6,HG+2*HP,.2,-1.4,'fermo',{alto:1.7}); if(N>3) uo(H,BAM,-4.4,HG+3*HP,.8,-.4,'fermo',{alto:1.1});
  /* la scala nella torretta: rampe a zig-zag a vista */
  var zA=2.1, zB=-.9, wL=1.3; H.tipo=6; var dir=1, xs0=6.35;
  for(k=0;k<=N-1;k++){ var yb2=k===0?0:HG+(k-1)*HP, rise=k===0?HG:HP, ns=Math.round(rise/.31), st=rise/ns, zc=k%2?zB:zA, d=k%2?-1:1;
    for(i=0;i<ns;i++){ var xx=d>0?xs0+i*(2.7/ns):xs0+2.7-(i+1)*(2.7/ns); H.scatola(xx+1.35/ns,yb2,zc,2.7/ns,(i+1)*st,wL,0,'#a9835d'); }
    var xl=d>0?XT-.7:xs0-.1; H.scatola(xl+.4,yb2+rise-.15,(zA+zB)/2,.8,.15,wL*3.1,0,'#9a7650'); }
  H.tipo=0;
  /* il cortile a destra: basamento di pietra con la vasca, pozzo, anfore, muro di cinta basso con la porta ad arco */
  muro(H,'x',ZB2+.2,XT,21,3.2,[{c:15,w:1.8,h:2.3}],mat,2,.5); muro(H,'z',21,ZB2,ZF2,3.2,[],mat,2,.5);
  H.tipo=1; H.cilindro(14.6,0,.4,1.7,.7,'#b9ad98',14,1.5); H.tipo=5; H.cilindro(14.6,.7,.4,1.45,.05,'#5c8d93',14,1.45); H.tipo=1; H.cilindro(14.6,0,.4,.4,1.5,'#b9ad98',8,.3); H.cilindro(14.6,1.5,.4,.2,.25,'#b9ad98',8,.2); H.tipo=0;
  H.tipo=1; H.cilindro(18.6,0,-2.2,.9,.8,'#a99e8a',10,.85); H.tipo=0; H.scatola(18.6,.8,-2.2,.1,1.7,.1,0,LEG); H.scatola(18.6,2.4,-2.2,.1,.1,1.4,0,LEG);
  anfora(H,11.2,-3.8); anfora(H,12,-3.9); anfora(H,19.8,3.4); anfora(H,10.8,3.4); albero(H,19.6,-3.9,4.2); albero(H,11.8,3.9,2.6);
  uo(H,DON,16.2,0,2.2,-PI/2+.3,'porta',{alto:1.6}); uo(H,BAM,12.6,0,1.6,.6,'corre',{alto:1.1}); uo(H,SCHI,18.2,0,.6,PI,'fermo',{alto:1.7});
  if(o.crepa){ H.tipo=0; var cz0=3.2, cy=2.5; [[cz0,cy,.55,1.4],[cz0-.5,cy+1.3,.55,1.2],[cz0+.3,cy+2.4,.5,1.5],[cz0-.2,cy+3.7,.5,1.3],[cz0+.4,cy+4.9,.45,1.6],[cz0-.1,cy+6.4,.4,1.5]].forEach(function(q,j){ H.scatola(X0-.27,q[1],q[0],.05,q[3],.13,0,'#2c1f19'); H.scatola(X0-.27,q[1]+q[3]-.1,q[0]-.4,.05,.14,.8,0,'#2c1f19'); });
    var Pp=new PL.Penna(H,M0(),8); Pp.arto(V(X0-3.8,0,3.4),V(X0-.35,9.2,3.4),.2,.17,'#8a6a45',true); Pp.arto(V(X0-3.8,0,1.9),V(X0-.35,8.6,1.9),.18,.15,'#8a6a45',true); H.tipo=6; H.scatola(X0-1.5,3.1,2.65,.14,.14,1.8,0,'#7a5a3a'); H.scatola(X0-2.6,1.7,2.65,.14,.14,1.8,0,'#7a5a3a'); H.scatola(X0-.5,9.1,2.65,.5,.2,2.2,0,'#7a5a3a'); H.tipo=0;
    uo(H,DON,X0-4.6,0,5.5,PI/2+.4,'passo1',{alto:1.6}); uo(H,TOG,X0-5.4,0,3.4,-PI/2+.1,'parla',{alto:1.72}); }
  if(o.fuoco){ var Rf=dado(77); vampa(H,-6.2,.7,-3.0,3.2,Rf); vampa(H,-6.1,.7,-2.7,2.0,Rf); fumo(H,-3.5,HG+HP*2-.5,2.4,10,Rf); fumo(H,-3.8,HG+HP*2-.3,1.6,9,Rf); fumo(H,-6.2,HG+.2,-2.6,9,Rf); }
  if(o.facciata) facciataInsula(H,N);
  /* il tetto */
  if(o.tetto!==false){ var ht=2.6, ry=0, tp=4; H.tipo=4;
    if(o.tetto==='aperto'){ /* la falda anteriore senza tegole: restano i travicelli; sotto, la soffitta */
      var xa=X0-.5, xb=XT+.5, xm=(xa+xb)/2; H.quad([xa,top-.3,-ZF2-.6],[xb,top-.3,-ZF2-.6],[xb,top+ht,0],[xa,top+ht,0],TEG); H.tipo=0; H.tri([X0,top,-ZF2],[X0,top,ZF2],[X0,top+ht,0],'#c9ad84'); H.tri([XT,top,ZF2],[XT,top,-ZF2],[XT,top+ht,0],'#c9ad84');
      var Pr=new PL.Penna(H,M0(),6); for(var xr=xa+.3;xr<xb;xr+=.85) Pr.arto(V(xr,top+ht,0),V(xr,top-.3,ZF2+.6),.07,.07,'#8a6a45',true); H.tipo=6; H.scatola(xm,top+ht-.05,0,xb-xa,.14,.2,0,'#7a5a3a'); H.scatola(xm,top-.3,ZF2+.6,xb-xa,.14,.2,0,'#7a5a3a'); H.tipo=0;
      /* l'inquilino della soffitta: un pagliericcio, una brocca, un secchio sotto le gocce; colombe sul colmo e sul bordo */
      letto(H,-4.8,-1.6,0,'#9a8b73',top); anfora(H,-2.6,-1.2,top); H.cilindro(-.8,top,1.4,.28,.34,'#6d5233',9,.22); uo(H,{veste:'#a9855a',capelli:'#4a3323'},-2.6,top,1.8,-PI/2+.3,'fermo',{alto:1.7}); anfora(H,3.8,.4,top); H.tipo=6; H.scatola(3.2,top,-1.2,1.2,.5,.8,0,LEG); H.tipo=0;
      var Pd=new PL.Penna(H,M0(),8); [[-5.6,top+ht+.13,-.2,.4],[-3.9,top+ht+.13,.1,-.3],[1.4,top+ht+.13,0,1],[4.2,top+ht+.13,.2,.2],[-2.2,top-.1,ZF2+.62,0]].forEach(function(q){ Pd.ell(V(q[0],q[1]+.17,q[2]),[.2,.15,.13],'#f4eee2',[0,q[3],0]).ell(V(q[0]+Math.cos(q[3])*.19,q[1]+.31,q[2]-Math.sin(q[3])*.19),[.07,.07,.07],'#f4eee2'); }); }
    else H.tetto(.75,top,0,XT-X0+.6,2*ZF2+1,ht,0,TEG,'#c9ad84',.5);
    H.tipo=0; H.scatola(-1,top+ht,0,XT-X0+.6,.2,.3,0,'#a9532f'); }
  return top; }
/* la soffitta: sotto le tegole */
function soffitta(H){ var N=4, top=HG+N*HP; var yf=top-HP; }
var VI={cx:8,cz:0,w:41,el:13,y:9.2}, RI=.28;
var CQ1V={cx:1,cz:-1,w:60,el:22,y:5.5,r:4/3}, VQ3={cx:1.6,cz:0,w:24,el:14,y:14.9}, VQ3V={cx:.8,cz:0,w:19,el:14,y:12.6,r:4/3};
var VQ={cx:1.6,cz:0,w:35,el:14,y:9.6}, VQV={cx:.8,cz:0,w:22.5,el:14,y:9.6}, VQZ={cx:-1.8,cz:0,w:15.5,el:14,y:2.6}, VQZV={cx:-1.8,cz:0,w:10.5,el:14,y:3.8};
function suoloInsula(G){ }
function tavolaInsula(o,v,op,dim){ var G=new S(); mettiIn(G,function(H){ insula(H,o); },0,0,1); if(!(o&&o.solo)) vicinoInsula(G,o&&o.quieta); var r=esci(G,Object.assign({},VI,v||{}),Object.assign({raggio:36,amb:.6,sole:[-.3,.5,.85],isole:1.28,icielo:.75,espo:1.04},op||{}),RI); if(dim){ r.L=dim[0]; r.A=dim[1]; } return r; }
function vicinoInsula(G,quieta){ if(quieta){ citta(G,57,-70,80,-90,4,[[-11,23,-9,60]],{h:[4.4,6.4],k:.82}); return; } citta(G,57,-70,80,-90,4,[[-11,23,-9,60]],{h:[7,15]}); gente(G,12,8,-12,22,6.2,11.5); }
/* quadro 2 (24 dicembre): la facciata sola su fondo trasparente (si alza), e le persone (figure ritagliate, vedi tavolaGente) */
function tavolaFacciata(v,dim){ var G=new S(); mettiIn(G,function(H){ insula(H,{facciata:'sola'}); },0,0,1); var r=esci(G,Object.assign({},VI,v),{raggio:36,amb:.6,sole:[-.3,.5,.85],isole:1.28,icielo:.75,espo:1.04},RI); r.L=dim[0]; r.A=dim[1]; return r; }
function marcia(f){ var c=Math.cos(f*2*PI), s=Math.sin(f*2*PI); return {Gd:[4+26*c,4,10+24*Math.max(0,-s)],Gs:[4-26*c,4,10+24*Math.max(0,s)],Bd:[4-21*c,9,22],Bs:[4+21*c,9,22],L:4}; }
var GENTE_TIPI=[[TOG,1.72],[DON,1.6],[SCHI,1.7],[BAM,1.12]];
/* una tavola di figure per direzione: 4 tipi in riga, 12 colonne (8 passi, fermo, chiede, paga, riceve); 80 punti per metro, casella 2 x 2,3 m */
function tavolaGente(dir){ var G=new S(), EL=14*PI/180, SEN=Math.sin(EL), th=[0,PI,PI/2,-PI/2][dir]+RI;
  GENTE_TIPI.forEach(function(t,j){ var zf=-( 4.6-(j+1)*2.3+.3)/SEN; for(var i=0;i<12;i++){ var x=-11+2*i, o={x:x,y:0,z:zf,ry:th,alto:t[1],fine:14};
    if(i<8) o.posa='passo1', o.ritocca=marcia(i/8); else if(i===8) o.posa='fermo'; else if(i===9) o.posa='parla'; else if(i===10) o.posa='parla', o.ritocca={Bd:[96,22,40],Bs:[20,10,40]}; else o.posa='porta';
    PL.uomo(G,Object.assign({},t[0],o)); } });
  var g=new THREE.Group(); g.add(G.maglia()); return {gruppo:g,vista:{cx:0,cz:0,w:24,el:14,y:0},opzioni:{nb:.05,raggio:34,sole:[-.3,.5,.85],csole:[1.16,1.03,.84],ccielo:[.62,.72,.88],isole:1.28,icielo:.75,amb:.6,espo:1.04},L:1920,A:736}; }
/* i tre box del quadro 10: una casa su una zattera di terra, ombra sul foglio, il resto trasparente. «tall» per le colonne, «row» per le righe */
function boxCasa(che,formato){ var G=new S(), v, w, h;
  function zatt(cx,cz,w,d,col){ G.tipo=1; G.scatola(cx,-.5,cz,w,.5,d,0,col||'#cdbf9f'); G.scatola(cx,-.5,cz,w+.5,.18,d+.5,0,'#b3a587'); G.tipo=0; }
  if(che==='insula'){ zatt(5.5,0,34,17); mettiIn(G,function(H){ insula(H,{nosuolo:true}); },0,0,1); v={cx:6.8,cz:0,w:37,el:30,y:8.2,ww:50,yy:8.2,t:{cx:.6,cz:0,w:24,el:34,y:10}}; }
  else if(che==='domus'){ zatt(0,0,30,33); mettiIn(G,function(H){ pianta(H,false,{nosuolo:true,senzaBase:true}); tetti(H); },0,0,1); v={cx:0,cz:0,w:41,el:30,y:3,ww:formato==='rv'?42:50,yy:formato==='rv'?2:2.6,t:{cx:0,cz:3,w:21,el:40,y:3}}; }
  else { zatt(2,-1.5,24,17); G.tipo=3; G.scatola(2,-.0,-1.5,23.4,.04,16.4,0,'#b3a56f'); G.tipo=0; mettiIn(G,function(H){ casaNerva(H); },-3,-1,1); pozzo(G,-12,4); orto(G,3,5.5,7,4); pecore(G,-4,7.5,3); albero(G,9,4,4.4); v={cx:1,cz:-.5,w:28,el:30,y:3,ww:formato==='rv'?28:33,yy:formato==='rv'?2.6:2.4,t:{cx:-1.5,cz:0,w:17.5,el:36,y:3}}; }
  if(formato==='row'||formato==='rv'){ var gg=che==='domus'?[[-7,21.5,SCHI,1.3],[5,21,TOG,-1.4],[9,21.8,DON,-1.2]]:che==='nerva'?[[-9,5.6,DON,1.2],[6.4,8.6,SCHI,-2.4]]:[]; gg.forEach(function(q,i){ uo(G,q[2],q[0],0,q[1]-(che==='domus'?5.2:0),q[3],i?'passo1':'parla',{alto:1.7}); }); }      // 24 dicembre 2026: qualcuno davanti alla casa (schema)
  var vv=formato==='row'||formato==='rv'?{cx:v.cx,cz:v.cz,w:v.ww,el:v.el,y:v.yy}:(v.t||{cx:v.cx,cz:v.cz,w:v.w,el:v.el,y:v.y});
  var r=esci(G,vv,{raggio:48,amb:.5,sole:[-.45,.62,.66],isole:1.25,icielo:.85,espo:1.05,ombraterra:.3},.38); if(formato==='row'){ r.L=1400; r.A=800; } else if(formato==='rv'){ r.L=1000; r.A=760; } else { r.L=640; r.A=1100; } return r; }

/* ---------- quadro 4: i due palazzi del limite d'altezza. Un piede romano misura circa 29,6 cm: 70 piedi = 20,7 m, 60 piedi = 17,8 m. La pertica a fasce misura dieci piedi per fascia ---------- */
function palazzo(H,h,col,lato){ var w=11, d=9, hg=4.4, y, k, vf=[], vl=[], xs=[1.5,3.1,4.7,6.3,7.9,9.5], R=dado(Math.round(h)), scuro='#4b382c', cor='#d8c7a4';
  [2.3,5.5,8.7].forEach(function(u){ vf.push({u:u,w:2.3,b:0,h:3.1}); vf.push({u:u,w:.9,b:3.35,h:.6}); });
  for(y=hg+1;y+1.9<h-.4;y+=3.1){ xs.forEach(function(u){ vf.push({u:u,w:.8,b:y,h:1.3}); }); [2,4.5,7].forEach(function(u){ vl.push({u:u,w:.8,b:y,h:1.3}); }); }
  H.tipo=0; H.scatola(0,0,0,w-.9,h-.1,d-.9,0,scuro); H.tipo=0; H.pannello([-w/2,d/2],[w/2,d/2],0,h,vf,.42,[0,-1],col); H.pannello([w/2,d/2],[w/2,-d/2],0,h,vl,.42,[-1,0],col); H.pannello([-w/2,-d/2],[-w/2,d/2],0,h,vl,.42,[1,0],col); H.pannello([w/2,-d/2],[-w/2,-d/2],0,h,[],.42,[0,1],col);
  H.tipo=2; for(y=hg+1;y+1.9<h-.4;y+=3.1){ [2.3,3.9,5.5,7.1,8.7].forEach(function(u){ if(R()<.35) H.scatola(u-w/2,y+1.75,d/2+.015,.5+R()*.4,.55+R()*.4,.03,0,'#a98265'); }); } H.tipo=0;
  H.tipo=0; H.scatola(0,hg-.2,d/2+.12,w+.3,.26,.4,0,cor); for(y=hg+1;y+1.9<h-.4;y+=3.1){ H.scatola(0,y+2,d/2+.05,w+.12,.13,.16,0,cor); xs.forEach(function(u){ var x=u-w/2; H.scatola(x,y-.12,d/2+.08,1.15,.12,.26,0,cor); if(R()<.55){ H.tipo=6; [-1,1].forEach(function(q){ H.scatola(x+q*.6,y,d/2+.05,.4,1.05,.07,0,'#7a4f33'); }); H.tipo=0; } }); }
  /* un balcone di legno al secondo piano, le tende delle botteghe, i banchi */
  y=hg+3.1+.55; H.tipo=6; H.scatola(-.0,y,d/2+.6,7.4,.14,1.2,0,LEG); for(k=0;k<=12;k++) H.scatola(-3.6+k*.6,y+.14,d/2+1.14,.07,.85,.07,0,LEG); H.scatola(0,y+.95,d/2+1.14,7.4,.08,.1,0,LEG); [-3.4,-1.1,1.1,3.4].forEach(function(x){ H.scatola(x,y-.5,d/2+.35,.14,.5,.7,0,LEG); }); H.tipo=0;
  [2.3,5.5,8.7].forEach(function(u,q){ var x=u-w/2; H.quad([x-1.35,3.3,d/2+.05],[x-1.35,2.75,d/2+1.5],[x+1.35,2.75,d/2+1.5],[x+1.35,3.3,d/2+.05],['#b8553d','#d9b56a','#5f7f78'][q]); bancone(H,x-.2,d/2+.35,1.6,0); anfora(H,x-.7,d/2+.35,1.1); anfora(H,x+.2,d/2+.3,1.1); });
  H.scatola(0,h-.15,0,w+.5,.3,d+.5,0,cor); H.tipo=4; H.tetto(0,h+.15,0,w,d,1.6,0,TEG,col,.45); H.tipo=0; }
function pertica(H,x,z,fasce){ H.tipo=0; for(var i=0;i<fasce;i++) H.scatola(x,i*2.96,z,.28,2.96,.28,0,i%2?'#efe6d0':'#8c2f4a'); H.scatola(x,fasce*2.96,z,.42,.14,.42,0,'#c79a3c'); }
function tavolaAltezze(v,dim){ var G=new S(); citta(G,73,-110,110,-150,4,[[-19,19,-9,60]],{h:[4.4,7.4],k:.8}); strada(G,7,14.6,-90,90); strada(G,15.3,120,-120,120); gente(G,19,9,-24,24,7.6,13.4); mettiIn(G,function(H){ palazzo(H,20.72,'#d6b8a2'); },-11,0,1); mettiIn(G,function(H){ palazzo(H,17.76,'#dcc496'); },11,0,1);
  G.tipo=0; for(var xd=-16;xd<17;xd+=1.5){ G.scatola(xd,20.66,5.2,.9,.12,.12,0,'#8c2f4a'); G.scatola(xd,17.7,5.2,.9,.12,.12,0,'#b9813c'); } G.scatola(-16.2,17.7,5.2,.12,3.1,.12,0,'#8c2f4a');
  pertica(G,-17.7,5.3,7); pertica(G,4.1,5.3,6); uo(G,TOG,-6.2,0,7.2,-1.3,'fermo',{alto:1.72}); uo(G,SCHI,16.4,0,7.2,-1.3,'fermo',{alto:1.72}); uo(G,DON,-3,0,10,-1.7,'passo1',{alto:1.6}); uo(G,BAM,19,0,10,-1.5,'fermo',{alto:1.1}); albero(G,-34,-12,6); albero(G,34,-10,5); anfora(G,5.3,7.6); anfora(G,-7.1,6.8);
  return fin(esci(G,Object.assign({cx:0,cz:0,w:52,el:7,y:9.6},v||{}),{raggio:46,amb:.5,sole:[-.35,.6,.8],isole:1.25,icielo:.8,espo:1.04},.32),dim); }
/* ---------- quadro 7: una casa grande come una città. Solo fontane e terme, come dicono Olimpiodoro e Fozio; la forma e' uno schema ---------- */
function fontana(H,x,z,r){ H.tipo=1; H.cilindro(x,0,z,r,.8,'#cfc3ac',16,r); H.tipo=5; H.cilindro(x,.8,z,r-.35,.06,'#5c8d93',16,r-.35); H.tipo=1; H.cilindro(x,0,z,.6,2.6,'#d6c9b1',10,.4); H.cilindro(x,2.6,z,1.3,.3,'#d6c9b1',12,1.1); H.tipo=5; H.cilindro(x,2.9,z,1.0,.05,'#5c8d93',12,1.0); H.tipo=0; var P=new PL.Penna(H,M0(),7); for(var i=0;i<8;i++){ var a=i/8*2*PI; P.arto(V(x+Math.cos(a)*.9,2.95,z+Math.sin(a)*.9),V(x+Math.cos(a)*2.6,.9,z+Math.sin(a)*2.6),.05,.03,'#bfe0e4',true); } P.arto(V(x,2.9,z),V(x,4.6,z),.08,.04,'#bfe0e4',true); P.ell(V(x,4.7,z),[.16,.2,.16],'#e8f4f6'); }
function terme(H,x,z){ var br='#b9704e', ca='#cdbba0'; H.tipo=2; H.scatola(x,0,z,24,7.6,14,0,br); H.scatola(x-8,7.6,z,8,2.4,14,0,br); H.tipo=7; var P=new PL.Penna(H,M0(),14); H.tipo=2; H.cilindro(x+3,7.6,z,6.6,2.2,br,28,6.6); H.tipo=7; P.ell(V(x+3,9.8,z),[6.6,4.4,6.6],'#c8b79a'); H.scatola(x+3,14.1,z,1.6,.5,1.6,0,'#a89a82'); H.tipo=2; H.cilindro(x+12,0,z,4.2,7,br,24,4.2); H.tipo=7; P.ell(V(x+12,7,z),[4.2,2.8,4.2],'#c8b79a'); H.tipo=4; H.tetto(x-8,10,z,8,14,1.8,PI/2,TEG,br,.4); H.tipo=0;
  [-5,-1.7,1.7,5].forEach(function(q){ H.scatola(x-4+q*.5,2.4,z+7.04,1.5,3.4,.1,0,'#2f241d'); }); H.scatola(x-9,0,z+7.1,3,3.5,.2,0,'#2f241d'); for(var i=-2;i<=2;i++){ H.cilindro(x-9+i*1.5,0,z+8.6,.28,4.6,MAR,10,.24); } H.scatola(x-9,4.6,z+8.6,8.2,.4,.9,0,PIE); H.tipo=4; H.tetto(x-9,5,z+8.2,8.2,2.4,.8,0,TEG,PIE,.2); H.tipo=0; }
function tavolaGrande(v,dim){ var G=new S(), i, j; citta(G,91,-96,100,-96,70,[[-35,35,-25,25]],{h:[5,9.5]}); G.tipo=1; G.scatola(0,-.4,0,64,.4,50,0,'#a9a08c'); G.tipo=3; G.scatola(-17,0,-1,28,.12,22,0,'#789a53'); G.tipo=0;
  muro(G,'x',-22,-32,32,3.6,[],'#cdb592',0,.8); muro(G,'z',-32,-22,22,3.6,[],'#cdb592',0,.8); muro(G,'z',32,-22,22,3.6,[],'#cdb592',0,.8); muro(G,'x',22,-32,-5,1.2,[],'#cdb592',0,.8); muro(G,'x',22,5,32,1.2,[],'#cdb592',0,.8);
  /* la casa: lungo il fondo, con portico */
  G.tipo=0; G.scatola(-12,0,-17,40,8,8,0,'#e0cfa9'); G.tipo=4; G.tetto(-12,8,-17,40,8,2.4,0,TEG,'#e0cfa9',.6); G.tipo=0; for(i=-9;i<=9;i++) colonna(G,-12+i*2,-11.8,5.2,.32); G.scatola(-12,5.2,-11.8,40,.5,1,0,PIE); G.scatola(-12,0,-14,40,.4,3.8,0,'#d8cdb5'); G.tipo=4; G.tetto(-12,5.7,-12.9,40,3.6,.8,0,TEG2,PIE,.3); G.tipo=0;
  for(i=0;i<5;i++) G.scatola(-28+i*8,2.6,-12.97,1.4,3.2,.1,0,'#3a2a22');
  /* il cortile con la fontana e il colonnato */
  var cx=-17, cz=-1; for(i=-4;i<=4;i++){ colonna(G,cx+i*2.7,cz-9,4.2,.3); colonna(G,cx+i*2.7,cz+9,4.2,.3); } for(j=-2;j<=2;j++){ if(!j) continue; colonna(G,cx-11,cz+j*3.6,4.2,.3); colonna(G,cx+11,cz+j*3.6,4.2,.3); }
  G.scatola(cx,4.2,cz-9,23,.4,.6,0,PIE); G.scatola(cx,4.2,cz+9,23,.4,.6,0,PIE); G.scatola(cx-11,4.2,cz,.6,.4,18,0,PIE); G.scatola(cx+11,4.2,cz,.6,.4,18,0,PIE);
  fontana(G,cx,cz,3.3); [[-8,-6],[8,-6],[-8,6],[8,6]].forEach(function(q,k){ albero(G,cx+q[0],cz+q[1],3.4,k%2?'#76943f':'#6a8b40'); cespuglio(G,cx+q[0]*.6,cz+q[1]*.9,.9); });
  /* le terme a destra */
  terme(G,18,-5); fontana(G,16,15,1.9);
  uo(G,TOG,cx+4.5,0,cz+3.4,-.4,'parla',{alto:1.72}); uo(G,DON,cx-5,0,cz+5.5,PI,'porta',{alto:1.6}); uo(G,SCHI,10,0,13,-1.2,'passo1',{alto:1.7}); uo(G,TOG,22,0,12,-PI/2,'fermo',{alto:1.72}); uo(G,BAM,cx+1,0,cz+6,.5,'corre',{alto:1.1});
  return fin(esci(G,Object.assign({cx:2,cz:-2,w:86,el:38,y:2},v||{}),{raggio:58,amb:.45},.3),dim); }
/* ---------- quadro 8: la domus con il tramezzo e la stalla. Il percorso del tramezzo e' quello della pianta di prima, uno schema ---------- */
function tavolaTramezzo(o){ o=o||{}; var G=new S(); if(o.tettiSolo){ tetti(G); return fin(esci(G,Object.assign({cx:5,cz:-5.5,w:40,el:46,y:2},o.v||{}),{raggio:44},RD),o.dim); } pianta(G,!o.chiusa,{senzaBase:true}); if(o.chiusa) tetti(G); citta(G,43,-62,64,-58,40,[[-16.2,16.2,-17.5,40]],{h:[4.4,6.4],k:.8}); G.tipo=0; var T0='#8c6c58';
  muro(G,'z',-10.3,ZB+.4,-4.2,3.2,[],T0,2,.35); muro(G,'x',-4.2,-10.3,3.2,3.2,[{c:-1,w:1.4,h:2.2}],T0,2,.35); muro(G,'z',3.2,-4.2,.3,3.2,[],T0,2,.35); muro(G,'x',.3,3.2,13.4,3.2,[{c:12,w:1.3,h:2.2}],T0,2,.35); G.tipo=6; [[-10.3,-9.6],[-10.3,-6],[-5,-4.2],[0,-4.2],[3.2,-2],[8,.3]].forEach(function(q){ G.scatola(q[0],0,q[1],.4,3.45,.4,0,'#a8814f'); }); G.tipo=0;
  /* la stalla: paglia, mangiatoia, asino, sacchi */
  G.tipo=3; G.scatola(8.6,0,-1.95,10,.08,4.2,0,'#cdb36c'); G.tipo=6; G.scatola(8.5,0,-3.85,6,.6,.5,0,LEG); G.tipo=0; PL.cavallo(G,{x:7.4,z:-1.8,y:.08,ry:PI*.5+.2,passo:0,col:'#8a7a6a',crine:'#4a3a2a',fine:13,k:.8}); G.tipo=3; var P=new PL.Penna(G,M0(),6), R=dado(8); for(var i=0;i<10;i++) P.ell(V(5+R()*7,.2,-3.5+R()*3.4),[.4,.18,.3],'#d3b970'); G.tipo=0; G.scatola(12.2,0,-3.2,.9,.5,.6,0,'#d8cdb0'); G.scatola(12.4,0,-2.3,.8,.45,.6,0,'#d8cdb0');
  uo(G,{veste:'#8a6f55',capelli:'#3a2a1f'},11,0,-1.2,PI,'porta',{alto:1.7}); for(i=0;i<8;i++) cespuglio(G,-9+R()*18,-14+R()*7,.5+R()*.4,'#7a8a4a');
  return fin(esci(G,Object.assign({cx:5,cz:-5.5,w:40,el:46,y:2},o.v||{}),{raggio:44},RD),o.dim); }
/* ---------- quadro 9: due case del Foro di Nerva, IX secolo (Santangeli Valenzani, Peresso, Meneghini): pianterreno in blocchi di recupero, piano di sopra, tetto, scala esterna, pozzo, focolare; capanna del X secolo (Peresso) ---------- */
function casaNerva(H,o){ o=o||{}; var w=12, d=8, hg=3.1, hu=2.7, i;
  if(o.soloTetto){ H.tipo=4; H.tetto(0,hg+hu,0,w+1,d+1.2,2.2,0,TEG,'#bf8d63',.5); H.tipo=0; return; }
  var arc=[{u:3,w:2.4,b:0,h:2.5,arco:true},{u:9,w:2.4,b:0,h:2.5,arco:true}];
  pannelloMuro(H,[-w/2,d/2],[w/2,d/2],0,hg,arc,.8,[0,-1],'#bda98a',1); muro(H,'z',-w/2,-d/2,d/2,hg,[],'#b4a081',1,.8); muro(H,'z',w/2,-d/2,d/2,hg,[{c:0,w:1.4,h:2.1}],'#b4a081',1,.8); muro(H,'x',-d/2,-w/2,w/2,hg,[],'#b4a081',1,.8);
  H.tipo=0; H.scatola(0,0,0,w-1.4,.1,d-1.4,0,'#a69277'); H.scatola(0,hg-.25,0,w,.3,d,0,'#9b7f5c');
  if(!o.senzaTetto){ muro(H,'x',-d/2,-w/2,w/2,hu,[{c:-2.5,w:1.2,h:1.2},{c:2.5,w:1.2,h:1.2}],'#bf8d63',2,.45,hg); muro(H,'z',-w/2,-d/2,d/2,hu,[],'#bf8d63',2,.45,hg); muro(H,'z',w/2,-d/2,d/2,hu,[{c:.5,w:1.1,h:2.1}],'#bf8d63',2,.45,hg); muro(H,'x',d/2,-w/2,w/2,.9,[],'#bf8d63',2,.45,hg);
    if(o.aperto||o.nudo){ var xa=-w/2-.5, xb=w/2+.5, tp=hg+hu, hr=2.2; if(!o.nudo){ H.tipo=4; H.quad([xa,tp-.2,-d/2-.6],[xb,tp-.2,-d/2-.6],[xb,tp+hr,0],[xa,tp+hr,0],TEG); H.tipo=0; } H.tri([-w/2,tp,-d/2],[-w/2,tp,d/2],[-w/2,tp+hr,0],'#bf8d63'); H.tri([w/2,tp,d/2],[w/2,tp,-d/2],[w/2,tp+hr,0],'#bf8d63');
      var Pr=new PL.Penna(H,M0(),6); for(var xr=xa+.3;xr<xb;xr+=.9) { Pr.arto(V(xr,tp+hr,0),V(xr,tp-.2,d/2+.6),.07,.07,'#8a6a45',true); if(o.nudo) Pr.arto(V(xr,tp+hr,0),V(xr,tp-.2,-d/2-.6),.07,.07,'#8a6a45',true); } H.tipo=6; H.scatola(0,tp+hr-.05,0,xb-xa,.14,.2,0,'#7a5a3a'); H.scatola(0,tp-.2,d/2+.6,xb-xa,.14,.2,0,'#7a5a3a'); H.tipo=0; }
    else { H.tipo=4; H.tetto(0,hg+hu,0,w+1,d+1.2,2.2,0,TEG,'#bf8d63',.5); H.tipo=0; } }
  /* dentro: focolare e persona sotto, letto e tavolo sopra */
  H.tipo=0; H.cilindro(-3.6,.1,-1,.9,.2,'#5b4a3d',10,.8); var R=dado(5); vampa(H,-3.6,.3,-1,1.6,R); anfora(H,-1,-2.8); anfora(H,.2,-3); anfora(H,4.2,-2.2,0); H.tipo=6; H.scatola(3.6,0,1.2,1.6,.9,.9,0,LEG); H.tipo=0;
  if(!o.senzaTetto){ letto(H,2.6,-2.2,0,'#8a3f33',hg); tavolo(H,-2.4,-1,0,hg); anfora(H,-4.6,-3,hg); uo(H,SCHI,-.2,hg,-.6,.4,'parla',{alto:1.7}); uo(H,P1,2.6,hg+.55,-2.2,0,'siede',{alto:1.7}); }
  uo(H,DON,-1.8,0,.4,-PI/2+.2,'fermo',{alto:1.6}); uo(H,SCHI,5,0,.2,-1,'fermo',{alto:1.7});
  /* scala esterna di blocchi */
  H.tipo=1; var ns=11; for(i=0;i<ns;i++) H.scatola(w/2+.9+i*.0,0,d/2-.7-i*.62+.5,1.4,(i+1)*hg/ns,.6,0,'#c4b295'); H.scatola(w/2+.9,hg-.1,-d/2+.3,1.4,.15,1.6,0,'#9b7f5c'); H.tipo=0; }
function pozzo(H,x,z){ H.tipo=1; H.cilindro(x,0,z,.85,.95,'#b5a68d',12,.8); H.tipo=0; H.scatola(x-.85,.95,z,.14,1.9,.14,0,LEG); H.scatola(x+.85,.95,z,.14,1.9,.14,0,LEG); H.scatola(x,2.8,z,1.9,.14,.14,0,LEG); H.cilindro(x+.2,1.1,z,.18,.3,'#6d5233',8,.14); }
function orto(H,x,z,w,d){ H.tipo=3; var R=dado(Math.round(x+z)+3), P=new PL.Penna(H,M0(),6); H.scatola(x,0,z,w,.12,d,0,'#9b7e55'); for(var r=0;r<d-.6;r+=.9){ for(var c=0;c<w-.4;c+=.55) P.ell(V(x-w/2+.3+c,.3,z-d/2+.45+r),[.2,.2,.2],H.tono(R()<.5?'#6f9344':'#7fa34c',.2)); } H.tipo=0; }
function capanna(H,x,z){ H.tipo=6; H.scatola(x,0,z,3.6,1.5,2.8,0,'#8a6a45'); H.tipo=3; H.tetto(x,1.5,z,3.6,2.8,1.5,0,'#cdb06a','#8a6a45',.5); H.tipo=0; H.scatola(x,0,z+1.42,.9,1.2,.05,0,'#2a1f1a'); }
function pecore(H,x,z,n){ var P=new PL.Penna(H,M0(),7), R=dado(5); for(var i=0;i<n;i++){ var a=x+R()*2,b=z+R()*1.4,r=R()*6; P.ell(V(a,.5,b),[.45,.32,.28],'#efe9dc',[0,r,0]); P.ell(V(a+Math.cos(r)*.45,.62,b-Math.sin(r)*.45),[.16,.16,.14],'#4a3d32'); [-.2,.2].forEach(function(q){ P.arto(V(a+q,.2,b-.1),V(a+q,0,b-.1),.04,.03,'#4a3d32'); P.arto(V(a+q,.2,b+.1),V(a+q,0,b+.1),.04,.03,'#4a3d32'); }); } }
/* il Foro abbandonato: terra ed erba sopra il lastricato, di cui affiorano le lastre; blocchi caduti */
function erba(G,seme){ var R=dado(seme), i, k, P=new PL.Penna(G,M0(),5); G.tipo=1; for(i=0;i<130;i++){ var x=(R()-.5)*70, z=-26+R()*46, w=1+R()*1.4; G.scatola(x,-.03,z,w,.07,w*.7,.02*(R()-.5),G.tono('#c3b9a3',.16)); } for(i=0;i<26;i++){ var bx=(R()<.5?-1:1)*(19+R()*20), bz=-26+R()*30; G.scatola(bx,-.1,bz,.8+R(),.5+R()*.5,.7+R()*.5,R()*3,G.tono('#c0b49a',.16)); } G.tipo=0;
  for(i=0;i<900;i++){ var a=(R()-.5)*96, b=-44+R()*66; for(k=0;k<4;k++) P.arto(V(a,0,b),V(a+(R()-.5)*.5,.18+R()*.34,b+(R()-.5)*.4),.035,.008,['#7f8f45','#6d7d3a','#96a05a'][k%3],true); } }
function tavolaNerva(o){ o=o||{}; var G=new S(); terra(G,-64,64,-64,34,'#a9a070'); erba(G,77);
  mettiIn(G,function(H){ casaNerva(H,{aperto:!o.tettoSolo&&!o.nudo,nudo:o.nudo||o.tettoSolo?!o.tettoSolo:false,soloTetto:o.tettoSolo}); },-3,0,1); mettiIn(G,function(H){ casaNerva(H,{senzaTetto:false}); },12,-13,.72);
  pozzo(G,-12.5,3.5); orto(G,-9,10,8,4.6); orto(G,2,11,6,4); pecore(G,-4,12,3); capanna(G,16,5.4); G.tipo=0; G.scatola(16,.02,5.4,5,.04,4.4,0,'#6d5238');
  uo(G,{veste:'#7a6247',capelli:'#3a2a1f'},-11,0,6,.9,'porta',{alto:1.7}); [[-20,-6],[-18,2],[22,-6]].forEach(function(q){ albero(G,q[0],q[1],4.4); });
  return fin(esci(G,Object.assign({cx:3,cz:-1,w:46,el:30,y:3.4},o.v||{}),{raggio:42,amb:.5,sole:[-.45,.6,.7],isole:1.3},.38),o.dim); }
/* ---------- quadro 10: i tre modi di abitare, uno accanto all'altro (non in scala fra loro) ---------- */
function tavolaConfronto(){ var G=new S(); citta(G,29,-92,110,-90,60,[[-30,42,-24,34]],{h:[4.6,8.5],k:.6}); gente(G,31,8,-26,38,11,16);
  mettiIn(G,function(H){ insula(H,{nosuolo:true}); },-17,-2,.78); mettiIn(G,function(H){ pianta(H,false,{nosuolo:true}); tetti(H); },6,-6,.95); mettiIn(G,function(H){ casaNerva(H); },27,2,1.4);
  G.tipo=0; return esci(G,{cx:8,cz:-3,w:74,el:32,y:5},{raggio:60,amb:.5},.28); }
/* ---------- quadro 1: i due tipi di casa che i cataloghi contano, l'insula e la domus ---------- */
function tavolaConteggio(v,dim){ var G=new S(); citta(G,37,-100,100,-110,50,[[-34,36,-24,34]],{h:[4.6,9],k:.6}); gente(G,33,9,-28,32,11,16);
  mettiIn(G,function(H){ insula(H,{nosuolo:true}); },-20,0,.95); mettiIn(G,function(H){ pianta(H,false,{nosuolo:true}); tetti(H); },17,-6,1.0);
  G.tipo=0; return fin(esci(G,Object.assign({cx:1,cz:-1,w:74,el:22,y:5.5},v||{}),{raggio:60,amb:.55},.2),dim); }
PL.opere.case={quadri:{
  domustetti:function(){ return tavoleDomus(false); },
  domusaperta:function(){ return tavoleDomus(true); },
  insula:function(){ return tavolaInsula(); },
  insulatetto:function(){ return tavolaInsula({tetto:'aperto'},{cx:1.6,w:25,el:14,y:14.9}); },
  insulafuoco:function(){ return tavolaInsula({crepa:true,fuoco:true},{cx:4,w:45,y:8.8,cz:0}); },
  altezze:function(){ return tavolaAltezze(); },
  grande:function(){ return tavolaGrande(); },
  tramezzo:function(){ return tavolaTramezzo(); },
  nerva:function(){ return tavolaNerva(); },
  confronto:function(){ return tavolaConfronto(); },
  conteggio:function(){ return tavolaConteggio(); },
  /* 24 dicembre 2026: nuove tavole, orizzontali (nome) e verticali (nome_v) */
  q2aperta:function(){ return tavolaInsula({quieta:true},VQ,null,[1600,1066]); },
  q2aperta_v:function(){ return tavolaInsula({quieta:true},VQV,null,[810,1080]); },
  q2facciata:function(){ return tavolaFacciata(VQ,[1600,1066]); },
  q2facciata_v:function(){ return tavolaFacciata(VQV,[810,1080]); },
  q2bottega:function(){ return tavolaInsula({quieta:true},VQZ,null,[1600,1066]); },
  q2bottega_v:function(){ return tavolaInsula({quieta:true},VQZV,null,[810,1080]); },
  gente0:function(){ return tavolaGente(0); }, gente1:function(){ return tavolaGente(1); }, gente2:function(){ return tavolaGente(2); }, gente3:function(){ return tavolaGente(3); },
  q1:function(){ return tavolaConteggio(null,[1600,1066]); }, q1_v:function(){ return tavolaConteggio(CQ1V,[810,1080]); },
  q3aperta:function(){ return tavolaInsula({tetto:'aperto',quieta:true},VQ3,null,[1600,1066]); }, q3aperta_v:function(){ return tavolaInsula({tetto:'aperto',quieta:true},VQ3V,null,[810,1080]); },
  q3tegole:function(){ return tavolaInsula({faldaFronte:true,solo:true},VQ3,null,[1600,1066]); }, q3tegole_v:function(){ return tavolaInsula({faldaFronte:true,solo:true},VQ3V,null,[810,1080]); },
  q4:function(){ return tavolaAltezze(null,[1600,1066]); }, q4_v:function(){ return tavolaAltezze({w:41,y:11.6},[810,1080]); },
  q5:function(){ return tavolaInsula({crepa:true,fuoco:true,quieta:true},{cx:4,w:45,y:8.8,cz:0},null,[1600,1066]); }, q5_v:function(){ return tavolaInsula({crepa:true,fuoco:true,quieta:true},{cx:-1,w:30,y:9.4,cz:0,r:4/3},null,[810,1080]); },
  q6chiusa:function(){ return tavoleDomus(false,{quieta:true,dim:[1600,1066]}); }, q6chiusa_v:function(){ return tavoleDomus(false,{quieta:true,v:{w:42,r:4/3},dim:[810,1080]}); },
  q6aperta:function(){ return tavoleDomus(true,{quieta:true,dim:[1600,1066]}); }, q6aperta_v:function(){ return tavoleDomus(true,{quieta:true,v:{w:42,r:4/3},dim:[810,1080]}); },
  q6tetti:function(){ return tavoleDomus(false,{tettiSolo:true,dim:[1600,1066]}); }, q6tetti_v:function(){ return tavoleDomus(false,{tettiSolo:true,v:{w:42,r:4/3},dim:[810,1080]}); },
  q6atrio:function(){ return tavoleDomus(true,{quieta:true,v:{cx:0,cz:4.5,w:26,y:1},dim:[1600,1066]}); }, q6atrio_v:function(){ return tavoleDomus(true,{quieta:true,v:{cx:0,cz:4.5,w:17,y:1,r:4/3},dim:[810,1080]}); },
  q7:function(){ return tavolaGrande(null,[1600,1066]); }, q7_v:function(){ return tavolaGrande({cx:-2,cz:-3,w:56,y:2},[810,1080]); },
  q8chiusa:function(){ return tavolaTramezzo({chiusa:true,dim:[1600,1066]}); }, q8chiusa_v:function(){ return tavolaTramezzo({chiusa:true,v:{w:30,r:4/3,cx:4,cz:-4},dim:[810,1080]}); },
  q8aperta:function(){ return tavolaTramezzo({dim:[1600,1066]}); }, q8aperta_v:function(){ return tavolaTramezzo({v:{w:30,r:4/3,cx:4,cz:-4},dim:[810,1080]}); },
  q8tetti:function(){ return tavolaTramezzo({tettiSolo:true,dim:[1600,1066]}); }, q8tetti_v:function(){ return tavolaTramezzo({tettiSolo:true,v:{w:30,r:4/3,cx:4,cz:-4},dim:[810,1080]}); },
  q8stalla:function(){ return tavolaTramezzo({v:{cx:6.9,cz:-5,w:13,y:1},dim:[1600,1066]}); }, q8stalla_v:function(){ return tavolaTramezzo({v:{cx:6.4,cz:-5,w:9,y:1,r:4/3},dim:[810,1080]}); },
  q9nuda:function(){ return tavolaNerva({nudo:true,dim:[1600,1066]}); }, q9nuda_v:function(){ return tavolaNerva({nudo:true,v:{cx:1,cz:-2,w:30,r:4/3},dim:[810,1080]}); },
  q9tetto:function(){ return tavolaNerva({tettoSolo:true,dim:[1600,1066]}); }, q9tetto_v:function(){ return tavolaNerva({tettoSolo:true,v:{cx:1,cz:-2,w:30,r:4/3},dim:[810,1080]}); },
  q9vicino:function(){ return tavolaNerva({nudo:true,v:{cx:-3,cz:0,w:15,y:3.2},dim:[1600,1066]}); }, q9vicino_v:function(){ return tavolaNerva({nudo:true,v:{cx:-3,cz:0,w:11,y:3.6,r:4/3},dim:[810,1080]}); },
  q10insula:function(){ return boxCasa('insula','tall'); }, q10insula_r:function(){ return boxCasa('insula','row'); },
  q10domus:function(){ return boxCasa('domus','tall'); }, q10domus_r:function(){ return boxCasa('domus','row'); }, q10domus_rv:function(){ return boxCasa('domus','rv'); },
  q10nerva:function(){ return boxCasa('nerva','tall'); }, q10nerva_r:function(){ return boxCasa('nerva','row'); }, q10nerva_rv:function(){ return boxCasa('nerva','rv'); }
}};
PL.casa={citta:citta,isolato:isolato,albero:albero,cespuglio:cespuglio,strada:strada,gente:gente,palazzo:palazzo,mettiIn:mettiIn,letto:letto,tavolo:tavolo,anfora:anfora,colonna:colonna,schiari:schiari,terra:terra};
})();
