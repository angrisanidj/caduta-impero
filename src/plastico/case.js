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
var MAT_G='#cda376', MAT_R='#b98260', MINIO=['#a8492f','#9a4029'], LIST='#a65a3e', TRAV='#d3c6ab';
function schiari(c,k){ return '#'+new THREE.Color(c).lerp(new THREE.Color('#e4d8bf'),k).getHexString(); }
/* la città attorno, rifatta il 25 dicembre 2026 nella stessa famiglia dei soggetti (l'utente: «le case che sono troppo diverse dal resto»): due case su tre di mattoni a vista, le altre intonacate, tegole uguali per tutte;
   solo un po' più chiare, e più velate lontano (o.aria), così la casa di cui si parla resta in evidenza. Case qualsiasi, uno schema */
function isolato(G,x,z,w,d,h,col,teg,R,mat,k){ var n=Math.max(1,Math.round((h-1)/3.1)), i, j, nf=Math.max(2,Math.floor(w/2.3)), fin=schiari('#4b382c',k*.45), cor=mat?schiari(LIST,k):schiari('#cdbb98',k), ros=schiari(MINIO[0],k*.9), dav=schiari(TRAV,k*.5), imp=schiari('#6f5233',k), y, zf=z+d/2;
  G.tipo=mat?2:0; G.scatola(x,0,z,w,h,d,0,col); G.tipo=0; if(!mat) G.scatola(x,0,z,w+.1,1.1,d+.1,0,schiari('#a4674c',k)); G.scatola(x,h-.38,z,w+.34,.24,d+.34,0,cor);
  for(j=0;j<n;j++){ y=j?.95+j*h/n:0; if(j&&h>6) G.scatola(x,j*h/n-.05,zf+.02,w+.06,.12,.12,0,cor);
    for(i=0;i<nf;i++){ var u=x-w/2+(i+.5)*w/nf; if(!j&&R()>.62) continue; var ww=j?.85:1.6, hh=j?1.25:2.4; if(y+hh>h-.4) hh=h-.4-y; if(hh<.5) continue; G.scatola(u,y,zf+.01,ww,hh,.06,0,fin); if(mat) G.scatola(u,y+hh,zf+.02,ww+.3,.26,.07,0,ros); else G.scatola(u,y+hh,zf+.02,ww+.2,.12,.09,0,dav);
      if(j){ G.scatola(u,y-.09,zf+.06,ww+.2,.09,.18,0,dav); if(R()<.4) [-1,1].forEach(function(q){ G.scatola(u+q*(ww/2+.18),y,zf+.05,.34,hh,.05,0,imp); }); } else if(R()<.4) G.quad([u-1,2.75,zf+.05],[u-1,2.4,zf+1.1],[u+1,2.4,zf+1.1],[u+1,2.75,zf+.05],schiari(R()<.5?'#a4503c':'#cbb184',k*.8)); }
    for(i=0;i<Math.floor(d/2.8);i++){ var v=z-d/2+(i+.5)*d/Math.floor(d/2.8); if(j&&y+1.2<h-.3) [-1,1].forEach(function(q){ G.scatola(x+q*(w/2+.01),y,v,.06,1.2,.8,0,fin); if(mat) G.scatola(x+q*(w/2+.02),y+1.2,v,.07,.24,1.1,0,ros); }); } }
  G.tipo=mat?2:0; if(w>=d) G.tetto(x,h,z,w,d,d*.2,0,teg,col,.5); else G.tetto(x,h,z,d,w,w*.2,PI/2,teg,col,.5); G.tipo=0; }
function citta(G,seme,x0,x1,z0,z1,buchi,o){ o=o||{}; var R=dado(seme), R2=dado(seme+101), z=z0, k0=o.k==null?.4:o.k, hm=o.h||[4.6,9.5]; G.tipo=1; G.quad([x0-60,-.06,z0-60],[x0-60,-.06,z1+130],[x1+60,-.06,z1+130],[x1+60,-.06,z0-60],'#bcae95'); G.tipo=0;
  while(z<z1){ var d=8+R()*3.5, x=x0+R()*4; while(x<x1){ var w=8+R()*9, h=hm[0]+R()*(hm[1]-hm[0]), a=x, b=x+w, c=z, e=z+d, k=o.aria?Math.min(.78,k0+Math.max(0,-z-14)/260):k0, s=Math.floor(R()*1e6); if(!(buchi||[]).some(function(q){ return b>q[0]&&a<q[1]&&e>q[2]&&c<q[3]; })){
        if(R()<.08) albero(G,x+w/2,z+d/2,5+R()*2,schiari('#7a9350',.3),70); else { var m=R2()<.66, cl=m?[MAT_R,MAT_R,MAT_G,'#c08e6a'][Math.floor(R2()*4)]:['#dcc49a','#d8bd92','#ddcba6'][Math.floor(R2()*3)]; isolato(G,x+w/2,z+d/2,w,d,h,schiari(cl,k),schiari(R()<.5?TEG:TEG2,k*.8),dado(s),m,k); } } x=b+(R()<.3?2.6:.5); } z=z+d+4.2; } }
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
  uo(G,P1,-6.2,.05,-3.08,0,'siede',{alto:1.7}); }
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
function tavoleDomus(aperta,o){ o=o||{}; var G=new S(); if(o.tettiSolo){ tetti(G); return fin(esci(G,Object.assign({},VD,o.v||{}),{raggio:44},RD),o.dim); } pianta(G,aperta); if(!aperta) tetti(G); if(o.quieta) citta(G,41,-62,64,-58,40,[[-16.2,16.2,-17.5,40]],{h:[4.4,6.4],k:.5}); else { vicini(G); persone(G); } return fin(esci(G,Object.assign({},VD,o.v||{}),{raggio:44},RD),o.dim); }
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
/* 26 dicembre 2026: pianterreno e scala sulle misure di J. E. Packer, The Insulae of Imperial Ostia, 1971 (letto: src/testi/dossier/packer-1971-insulae.md): a Diana i muri del pianterreno sono alti 5-6 m, le travi del mezzanino stanno a 3,05-3,12 m, la finestra del mezzanino sopra ogni porta e' di 0,90 x 1,20 m; la scala comune ha gradini di travertino dalla strada e di mattoni piu' su */
var HG=5.3, HP=3.1, X0=-8, X1=6, XT=9.5, ZB2=-5, ZF2=5;
/* ---------- la facciata dei caseggiati, rifatta il 25 dicembre 2026 (l'utente: «le case che sono troppo diverse dal resto»). Prima il palazzo in spaccato era di mattoni e le facciate intere rosa, gialle e crema.
   G. Calza, «Le origini latine dell'abitazione moderna», 1923 (letto): sulle fronti di mattoni di Ostia d'intonaco «non ce n'è mai traccia»; mattone «talvolta giallo talvolta rosso marrone», archi di porte e finestre
   e aggetti dipinti di rosso minio, ingressi con lesene e frontespizio triangolare; per Roma cita l'emiciclo dei Mercati di Traiano. Balcone di muratura della Casa di Diana: sporge 90 cm (Calza 1917).
   Numero e posto delle aperture, tende e balconi di legno sono uno schema ---------- */
function giraIn(G,fn,ox,oz,ry){ var H=new S(), c=Math.cos(ry), s=Math.sin(ry), i, k; H.R=G.R; fn(H); for(i=0;i<H.p.length;i+=3) [H.p,H.n].forEach(function(q,j){ var x=q[i], z=q[i+2]; q[i]=x*c+z*s+(j?0:ox); q[i+2]=-x*s+z*c+(j?0:oz); });
  ['p','n','c','t'].forEach(function(n){ for(k=0;k<H[n].length;k+=3000) Array.prototype.push.apply(G[n],H[n].slice(k,k+3000)); }); }
/* arco ribassato di mattoni messi a raggiera: corda w, freccia f, spessore sp, imposta y */
function ghiera(H,x,y,w,f,sp,z){ var R=(w*w/4+f*f)/(2*f), cy=y+f-R, al=Math.asin(Math.min(1,w/2/R)), n=Math.max(7,Math.round(2*al*R/.16)), i; H.tipo=0;
  for(i=0;i<n;i++){ var a=PI/2-al+2*al*i/n, b=PI/2-al+2*al*(i+1)/n; H.quad([x+R*Math.cos(a),cy+R*Math.sin(a),z],[x+(R+sp)*Math.cos(a),cy+(R+sp)*Math.sin(a),z],[x+(R+sp)*Math.cos(b),cy+(R+sp)*Math.sin(b),z],[x+R*Math.cos(b),cy+R*Math.sin(b),z],MINIO[i%2]); } }
/* piattabanda: lo stesso, dritta, sopra una finestra */
function piatta(H,x,y,w,h,e,z){ var n=Math.max(5,Math.round(w/.16)), i; H.tipo=0; for(i=0;i<n;i++){ var a=i/n-.5, b=(i+1)/n-.5; H.quad([x+a*w,y,z],[x+b*w,y,z],[x+b*(w+2*e),y+h,z],[x+a*(w+2*e),y+h,z],MINIO[i%2]); } }
/* una fronte di mattoni che guarda verso +z, sul filo zf, da xa a xb. o: {hg,hp,N,xs:finestre dei piani,bot:[[x,w,h]],mezza:true finestrini sopra le botteghe,porta:x,scale:x finestrella delle scale,terra:[x] finestre alte del pianterreno,
   col,balcone:'legno'|'muro',by:piano del balcone,bx:[x0,x1],tende:[x…],seme,prof} */
function fronte(H,xa,xb,zf,top,o){ var L=xb-xa, m=(xa+xb)/2, R=dado(o.seme||3), vani=[], k, z=zf+.012, hf=1.35, wf=.95, b, pr=o.prof||.45;
  (o.bot||[]).forEach(function(q){ vani.push({u:q[0]-xa,w:q[1],b:0,h:q[2]}); if(o.mezza) vani.push({u:q[0]-xa,w:.9,b:q[2]+(o.mezza===true?.82:.95),h:o.mezza===true?.5:o.mezza}); }); if(o.porta!=null) vani.push({u:o.porta-xa,w:1.35,b:0,h:2.6}); (o.terra||[]).forEach(function(x){ vani.push({u:x-xa,w:.8,b:2,h:.95}); });
  for(k=1;k<=o.N;k++){ b=o.hg+(k-1)*o.hp+.92; (o.xs||[]).forEach(function(x){ vani.push({u:x-xa,w:wf,b:b,h:hf}); }); if(o.scale!=null) vani.push({u:o.scale-xa,w:.5,b:b+.25,h:.85}); }
  vani.forEach(function(v,i){ v.u+=((i*7)%11-5)*.004; if(v.b) v.b+=((i*5)%7-3)*.004; });      // vani tutti in fila perfetta mandano in errore la triangolazione, che ne chiudeva qualcuno
  H.tipo=2; H.pannello([xa,zf],[xb,zf],0,top,vani,pr,[0,-1],o.col); H.tipo=0;
  (o.bot||[]).forEach(function(q){ H.tipo=1; H.scatola(q[0],0,zf-.05,q[1]+.1,.12,.7,0,TRAV); H.scatola(q[0],q[2],zf-.1,q[1]+.5,.2,.28,0,TRAV); ghiera(H,q[0],q[2]+.2,q[1]+.3,q[1]>2.9?.3:.2,.36,z); });
  (o.terra||[]).forEach(function(x){ piatta(H,x,2.95,.8,.36,.12,z); });
  for(k=1;k<=o.N;k++){ b=o.hg+(k-1)*o.hp+.92; (o.xs||[]).forEach(function(x){ piatta(H,x,b+hf,wf,.42,.16,z); H.tipo=0; H.scatola(x,b-.09,zf+.04,wf+.2,.09,.2,0,TRAV); var r=R(); H.tipo=6;
      if(r<.3) H.scatola(x,b,zf-.16,wf,hf,.05,0,'#6f5233'); else if(r<.62){ [-1,1].forEach(function(q){ H.scatola(x+q*(wf/2+.2),b+.02,zf+.05,.4,hf-.06,.05,0,'#6f5233'); }); } H.tipo=0; });
    if(o.scale!=null) piatta(H,o.scale,b+1.1,.5,.32,.1,z); }
  /* i ricorsi rossi che segnano i piani, la cornice in cima */
  H.tipo=0; for(k=0;k<o.N;k++) H.scatola(m,o.hg+k*o.hp-.08,zf+.03,L+.06,.13,.13,0,LIST); H.scatola(m,top-.5,zf+.05,L+.1,.14,.18,0,LIST); H.scatola(m,top-.36,zf+.09,L+.18,.22,.26,0,LIST);
  if(o.porta!=null){ var x=o.porta, i; H.tipo=0; [-1,1].forEach(function(q){ H.scatola(x+q*.92,0,zf+.07,.32,2.75,.2,0,LIST); H.scatola(x+q*.92,2.75,zf+.09,.42,.14,.26,0,TRAV); }); H.scatola(x,2.89,zf+.09,2.4,.2,.26,0,LIST);
    H.tri([x-1.3,3.09,zf+.22],[x+1.3,3.09,zf+.22],[x,3.72,zf+.22],LIST).quad([x-1.38,3.09,zf+.3],[x,3.8,zf+.3],[x,3.8,zf],[x-1.38,3.09,zf],MINIO[1]).quad([x,3.8,zf+.3],[x+1.38,3.09,zf+.3],[x+1.38,3.09,zf],[x,3.8,zf],MINIO[0]);
    if(o.gradini!==false){ H.tipo=1; for(i=0;i<8;i++) H.scatola(x,0,zf-.55-i*.3,1.33,(i+1)*.19,.3,0,TRAV); H.tipo=0; } }
  if(o.balcone){ var yb=o.hg+(o.by-1)*o.hp, x0=o.bx[0], x1=o.bx[1], l=x1-x0, c=(x0+x1)/2, n, j;
    if(o.balcone==='legno'){ H.tipo=6; H.scatola(c,yb-.02,zf+.45,l,.12,.9,0,LEG); n=Math.round(l/.55); for(j=0;j<=n;j++) H.scatola(x0+.04+j*(l-.08)/n,yb+.1,zf+.86,.06,.85,.06,0,LEG); H.scatola(c,yb+.92,zf+.86,l,.08,.1,0,LEG); n=Math.max(2,Math.round(l/2)); for(j=0;j<=n;j++) H.scatola(x0+.12+j*(l-.24)/n,yb-.2,zf+.42,.15,.18,.84,0,LEG); }
    else { H.tipo=0; H.scatola(c,yb-.1,zf+.45,l,.2,.9,0,LIST); H.scatola(c,yb+.1,zf+.84,l,.85,.12,0,o.col); H.scatola(c,yb+.95,zf+.84,l+.06,.08,.2,0,TRAV); n=Math.max(2,Math.round(l/2.2)); for(j=0;j<=n;j++) H.scatola(x0+.15+j*(l-.3)/n,yb-.5,zf+.36,.26,.4,.72,0,TRAV); for(j=0;j<n;j++){ var u=x0+.15+(j+.5)*(l-.3)/n; ghiera(H,u,yb-.48,(l-.3)/n-.3,.16,.18,zf+.7); } }
    H.tipo=0; }
  (o.tende||[]).forEach(function(q){ H.tipo=0; H.quad([q[0]-q[1]/2,q[3]||2.95,zf+.06],[q[0]-q[1]/2,(q[3]||2.95)-.6,zf+1.35],[q[0]+q[1]/2,(q[3]||2.95)-.6,zf+1.35],[q[0]+q[1]/2,q[3]||2.95,zf+.06],q[2]); H.tipo=6; [-1,1].forEach(function(s){ H.scatola(q[0]+s*(q[1]/2-.04),0,zf+1.32,.06,(q[3]||2.95)-.6,.06,0,LEG); }); H.tipo=0; }); }
function facciataInsula(H,N){ fronte(H,X0-.25,XT+.25,ZF2+.45,HG+N*HP,{hg:HG,hp:HP,N:N,xs:[-6.3,-4.4,-2.5,.6,2.5,4.4],bot:[[-6.1,2.4,2.6],[-3,2.4,2.6],[1,2.4,2.6],[4.1,2.4,2.6]],mezza:1.15,porta:7.75,gradini:false,scale:7.75,col:MAT_R,balcone:'legno',by:2,bx:[-7.2,-1.6],tende:[[-3,2.7,'#c9b48b'],[1,2.7,'#a4503c']],seme:23}); }
function insula(H,o){ o=o||{}; var N=o.piani==null?4:o.piani, Y=[0], i, k, top=HG+N*HP, R=dado(31), alt=o.alt||null;
  for(i=0;i<=N;i++) Y.push(HG+i*HP-0); // Y[1] = soffitto del pianterreno ...
  if(o.faldaFronte){ var xa0=X0-.5, xb0=XT+.5, ht0=2.6; H.tipo=4; H.quad([xa0,top-.3,ZF2+.6],[xb0,top-.3,ZF2+.6],[xb0,top+ht0,0],[xa0,top+ht0,0],TEG); H.tipo=0; H.scatola((xa0+xb0)/2,top+ht0-.04,0,xb0-xa0,.2,.32,0,TEG2); return top; }
  if(o.facciata==='sola'){ facciataInsula(H,N); return top; }
  var cast='#c9ad84', mat=MAT_R, int1='#d9bd8f', int2='#c98a63', int3='#c9b27f';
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
  H.tipo=2; [X0,-1,X1].forEach(function(x){ H.scatola(x,0,ZF2,1.0,HG,.7,0,'#a5714f'); }); H.scatola(XT-.3,0,ZF2,.8,HG,.7,0,'#a5714f'); H.tipo=0;
  for(k=0;k<=N;k++){ var yy=k===0?HG:Y[k+1]; H.tipo=0; var cs=k===0?'#b79f7c':'#c4ab84'; H.scatola((X0+X1+.2)/2+.05,yy-.3,0,X1+.2-X0-.1,.3,2*ZF2-.3,0,cs);
    if(k===0){ H.scatola(6.85,yy-.3,3.425,1.3,.3,2.85,0,cs); H.scatola(8.25,yy-.3,2.6,1.5,.3,4.5,0,cs); H.scatola(7.6,yy-.3,-3.6,2.8,.3,2.5,0,cs); }      // il solaio del primo piano, aperto sopra la scala che sale dalla strada
    else { H.scatola(7.6,yy-.3,-1.55,2.8,.3,6.6,0,cs); H.scatola(6.5,yy-.3,3.3,.6,.3,3.1,0,cs); } }      // ai piani di sopra il vano della scala resta aperto: solo il pianerottolo a sinistra
  H.scatola((X0+XT)/2,top-.3,ZF2-.04,XT-X0,.3,.12,0,'#c9b48b');      // 25 dicembre 2026: la soletta sotto il tetto era larga solo fino a X1 e sporgeva dalla falda (l'utente: «la striscia bianca che arriva fino ad un certo punto»); resta il solaio di sopra, dentro i muri
  /* il vano sotto il cornicione davanti ai piani alti: soglie */
  for(k=1;k<=N;k++){ var y0=HG+(k-1)*HP; H.scatola((X0+X1)/2,y0,ZF2-.05,X1-X0,.55,.1,0,'#bfa57d'); if(k===1) H.scatola(XT-1.5,y0,ZF2-.05,2.5,.5,.1,0,'#bfa57d'); }
  /* tramezzi di ogni piano */
  for(k=0;k<=N;k++){ var yb=k===0?0:HG+(k-1)*HP, hh=(k===0?HG:HP)-.35; muro(H,'z',-1,ZB2+.1,ZF2-.1,hh,[{c:0,w:1.2,h:Math.min(2.4,hh-.5)}],int1,0,.35,yb); if(k===0) muro(H,'z',X1,ZB2+.1,ZF2-.1,.95,[],int2,0,.4,yb); else { muro(H,'z',X1,ZB2+.1,2.3,.95,[],int2,0,.4,yb); muro(H,'z',X1,3.4,ZF2-.1,.95,[],int2,0,.4,yb); } }
  /* i due appartamenti hanno una divisione anche in profondita' nei piani alti */
  for(k=1;k<=N;k++){ var ya=HG+(k-1)*HP; muro(H,'x',-1.5,X0+.1,-1,HP-.4,[{c:-4.5,w:1.1,h:2.3}],int3,0,.3,ya); }
  /* pianterreno: mezzanino di legno sul fondo, scala a pioli */
  /* 25 dicembre 2026: il mezzanino era a 2,75 m e in fondo, quindi nascosto dietro il solaio del primo piano, e il cartellino indicava il solaio; arrivava a 2,3 m; ora sta a 3,05 m come a Diana (Packer p. 128) e arriva piu' avanti: si vedono il tavolato, il letto e chi ci dorme (la profondita' e' uno schema) */
  var ym=3.05; H.tipo=6; [[-4.45,6.4],[2.5,6.4]].forEach(function(q){ H.scatola(q[0],ym-.16,-1.5,q[1],.16,5.4,0,'#8a6238'); H.scatola(q[0],ym-.24,1.16,q[1],.24,.12,0,LEG); }); [-7.4,-1.5,-.5,5.4].forEach(function(x){ H.scatola(x,0,1.1,.16,ym-.2,.16,0,LEG); });
  [-3.3,4.9].forEach(function(x){ [0,1,2,3,4,5,6,7,8].forEach(function(j){ H.scatola(x,.25+j*.34,1.34,.6,.06,.08,0,'#a87b4a'); }); [-.33,.33].forEach(function(d){ H.scatola(x+d,0,1.34,.08,ym+.55,.08,0,'#a87b4a'); }); }); H.tipo=0;
  /* i solai del pianterreno e degli altri piani: pavimento */
  /* pianterreno: forno e bottega del pane a sinistra, osteria a destra */
  forno(H,-6.2,-3.7); bancone(H,-3.4,4.3,5,0); H.tipo=0; for(i=0;i<3;i++) H.scatola(-6.8+i*.55,0,2.9,.45,.35,.35,0,'#e9dfc9'); anfora(H,-7.2,-1.4); 
  mensola(H,3.2,-4.5,4.2); dolio(H,.7,1.6); dolio(H,1.9,1.6); dolio(H,3.1,1.6); bancone(H,2.6,4.3,4,0);
  /* mezzanino: un letto e una cassa per bottega */
  function dorme(x,z,ry,col,cap){ var P=new PL.Penna(H,M0(),12); P.ell(V(x+.12,ym+.38,z),[.68,.17,.33],col); P.ell(V(x-.7,ym+.56,z+.07),[.13,.12,.12],'#d09a70'); P.ell(V(x-.77,ym+.6,z),[.13,.11,.13],cap); }
  letto(H,-5.0,.66,0,'#a4503c',ym-.24); dorme(-5.0,.66,0,'#b8604a','#3a2a1f'); letto(H,2.5,.66,0,'#3f6e6a',ym-.24); dorme(2.5,.66,0,'#4f807b','#5a3d28'); H.tipo=6; H.scatola(-1.9,ym,.5,.8,.5,.6,0,'#6b4a2c'); H.scatola(.1,ym,.5,.8,.5,.6,0,'#6b4a2c'); H.tipo=0;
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
  uo(H,SCHI,-6.2,0,-1.3,PI/2,'passo1',{alto:1.7}); uo(H,DON,2.2,0,.2,-PI/2,'porta',{alto:1.6});
  uo(H,DON,-3.6,HG,1.3,-1,'fermo',{alto:1.6}); uo(H,BAM,-1.9,HG,2.6,.4,'corre',{alto:1.1}); uo(H,SCHI,3,HG,-.8,PI/2+.4,'parla',{alto:1.7});
  uo(H,TOG,-5.8,HG+HP,-1.6,-1,'parla',{alto:1.72}); uo(H,DON,2,HG+HP,-1,.6,'passo1',{alto:1.6}); uo(H,P1,-2.8,HG+2*HP,-.7,PI/2,'siede',{alto:1.7}); uo(H,SCHI,3.6,HG+2*HP,.2,-1.4,'fermo',{alto:1.7}); if(N>3) uo(H,BAM,-4.4,HG+3*HP,.8,-.4,'fermo',{alto:1.1});
  /* la scala, RIFATTA il 25 dicembre 2026 (l'utente: «perché la scala si vede solo in un piano dell'insula?»): prima i solai la chiudevano a ogni piano e una rampa su due restava dietro.
     Dalla strada una rampa di 16 gradini di travertino entra dritta e una seconda torna verso la fronte, come al Caseggiato di Diana (Bakker, scala 1: prima rampa di 16 gradini, cinque conservati della seconda);
     sopra, due rampe di mattoni per piano con un pianerottolo in mezzo, che e' la regola delle insulae di Ostia (Packer 1971, pp. 28-31; di legno sono le case piccole e certe scale interne). Che salga cosi' fino alle tegole e' uno schema: a Ostia i piani alti mancano. */
  var TR='#ddd2ba', MT1='#b9714f', MT2='#a9623f', st=HG/28, zi=3.35, pd=.27; H.tipo=1;
  for(i=0;i<16;i++) H.scatola(8.25,0,zi-(i+.5)*pd,1.4,(i+1)*st,pd,0,i%2?TR:'#d3c7ad');
  H.scatola(7.6,0,zi-16*pd-.65,2.8,16*st,1.3,0,TR); H.tipo=0; for(i=0;i<11;i++) H.scatola(6.85,0,zi-16*pd+(i+.5)*pd,1.3,(17+i)*st,pd,0,i%2?MT1:MT2);
  var zF=4.08, zD=2.55, wL=1.42, LS='#b9714f', LS2='#a9623f';
  for(k=1;k<=N;k++){ var yb2=HG+(k-1)*HP, sr=HP/16, tr=1.6/7;
    muro(H,'x',1.72,X1+.2,XT-.5,HP-.3,[{c:6.85,w:1,h:2.15}],['#efe2c2','#ead9b2','#e6d3a8','#dfcba0'][k-1]||'#dfcba0',0,.18,yb2);
    H.tipo=0; for(i=0;i<7;i++){ H.scatola(6.8+(i+.5)*tr,yb2+(i+1)*sr-.24,zF,tr+.01,.24,wL,0,i%2?LS:LS2); H.scatola(8.4-(i+.5)*tr,yb2+HP/2+(i+1)*sr-.24,zD,tr+.01,.24,wL,0,i%2?LS:LS2); }
    H.scatola(8.7,yb2+HP/2-.2,3.3,.6,.2,3.02,0,LS);
    H.scatola(8.44,yb2+HP/2,4.76,.07,.9,.07,0,LEG); H.scatola(6.76,yb2,4.76,.07,.9,.07,0,LEG); H.tipo=0;
    var Pc=new PL.Penna(H,M0(),6); Pc.arto(V(6.76,yb2+.9,4.76),V(8.44,yb2+HP/2+.9,4.76),.04,.04,LEG,true); }
  uo(H,SCHI,8.25,7*st,zi-6.4*pd,PI,'passo1',{alto:1.7}); uo(H,DON,7.5,HG+4*HP/16,zF,PI/2,'passo1',{alto:1.6}); uo(H,P1,7.7,HG+2*HP+4*HP/16,zF,PI/2,'passo1',{alto:1.68});
  /* il cortile a destra: basamento di pietra con la vasca, pozzo, anfore, muro di cinta basso con la porta ad arco */
  muro(H,'x',ZB2+.2,XT,21,3.2,[{c:15,w:1.8,h:2.3}],mat,2,.5); muro(H,'z',21,ZB2,ZF2,3.2,[],mat,2,.5);
  H.tipo=1; H.cilindro(14.6,0,.4,1.7,.7,'#b9ad98',14,1.5); H.tipo=5; H.cilindro(14.6,.7,.4,1.45,.05,'#5c8d93',14,1.45); H.tipo=1; H.cilindro(14.6,0,.4,.4,1.5,'#b9ad98',8,.3); H.cilindro(14.6,1.5,.4,.2,.25,'#b9ad98',8,.2); H.tipo=0;
  H.tipo=1; H.cilindro(18.6,0,-2.2,.9,.8,'#a99e8a',10,.85); H.tipo=0; H.scatola(18.6,.8,-2.2,.1,1.7,.1,0,LEG); H.scatola(18.6,2.4,-2.2,.1,.1,1.4,0,LEG);
  anfora(H,11.2,-3.8); anfora(H,12,-3.9); anfora(H,19.8,3.4); anfora(H,10.8,3.4); albero(H,19.6,-3.9,4.2); albero(H,11.8,3.9,2.6);
  uo(H,DON,16.2,0,2.2,-PI/2+.3,'porta',{alto:1.6}); uo(H,BAM,12.6,0,1.6,.6,'corre',{alto:1.1}); uo(H,SCHI,18.2,0,.6,PI,'fermo',{alto:1.7});
  if(o.crepa){ H.tipo=0; var xc=X0-.262, spacca=function(L){ for(var i=0;i<L.length-1;i++){ var p=L[i], q=L[i+1]; H.quad([xc,p[0],p[1]-p[2]],[xc,p[0],p[1]+p[2]],[xc,q[0],q[1]+q[2]],[xc,q[0],q[1]-q[2]],'#33221a'); } }; spacca([[.3,3.1,.2],[1.5,3.5,.19],[2.3,2.9,.2],[3.6,3.5,.17],[4.5,3,.18],[5.9,3.7,.15],[6.8,3.1,.15],[8.1,3.6,.12],[9,3.1,.11],[10.2,3.5,.07],[11.2,3.2,.02]]); spacca([[3.6,3.5,.12],[4.3,4.2,.09],[5.2,4.5,.02]]); spacca([[6.8,3.1,.11],[7.5,2.4,.08],[8.6,2.2,.02]]); spacca([[2.3,2.9,.1],[2.9,2.2,.07],[3.4,1.6,.02]]);
    var Pp=new PL.Penna(H,M0(),8); Pp.arto(V(X0-3.8,0,3.4),V(X0-.35,9.2,3.4),.2,.17,'#8a6a45',true); Pp.arto(V(X0-3.8,0,1.9),V(X0-.35,8.6,1.9),.18,.15,'#8a6a45',true); H.tipo=6; H.scatola(X0-1.5,3.1,2.65,.14,.14,1.8,0,'#7a5a3a'); H.scatola(X0-2.6,1.7,2.65,.14,.14,1.8,0,'#7a5a3a'); H.scatola(X0-.5,9.1,2.65,.5,.2,2.2,0,'#7a5a3a'); H.tipo=0;
    uo(H,DON,X0-4.6,0,5.5,PI/2+.4,'passo1',{alto:1.6}); uo(H,TOG,X0-5.4,0,3.4,-PI/2+.1,'parla',{alto:1.72}); }
  if(o.fuoco){ var Rf=dado(77); vampa(H,-6.2,.7,-3.0,3.2,Rf); vampa(H,-6.1,.7,-2.7,2.0,Rf); }
  if(o.facciata) facciataInsula(H,N);
  /* il tetto */
  if(o.tetto!==false){ var ht=2.6, ry=0, tp=4; H.tipo=4;
    if(o.tetto==='aperto'){ /* la falda anteriore senza tegole: restano i travicelli; sotto, la soffitta */
      var xa=X0-.5, xb=XT+.5, xm=(xa+xb)/2; H.quad([xa,top-.3,-ZF2-.6],[xb,top-.3,-ZF2-.6],[xb,top+ht,0],[xa,top+ht,0],TEG); H.tipo=0; H.tipo=2; H.tri([X0,top,-ZF2],[X0,top,ZF2],[X0,top+ht,0],mat); H.tri([XT,top,ZF2],[XT,top,-ZF2],[XT,top+ht,0],mat); H.tipo=0;
      var Pr=new PL.Penna(H,M0(),6); for(var xr=xa+.3;xr<xb;xr+=.85) Pr.arto(V(xr,top+ht,0),V(xr,top-.3,ZF2+.6),.07,.07,'#8a6a45',true); H.tipo=6; H.scatola(xm,top+ht-.05,0,xb-xa,.14,.2,0,'#7a5a3a'); H.scatola(xm,top-.3,ZF2+.6,xb-xa,.14,.2,0,'#7a5a3a'); H.tipo=0;
      /* l'inquilino della soffitta: un pagliericcio, una brocca, un secchio sotto le gocce; colombe sul colmo e sul bordo */
      letto(H,-4.8,-1.6,0,'#9a8b73',top); anfora(H,-2.6,-1.2,top); H.cilindro(-.8,top,1.4,.28,.34,'#6d5233',9,.22); uo(H,{veste:'#a9855a',capelli:'#4a3323'},-2.6,top,1.8,-PI/2+.3,'fermo',{alto:1.7}); anfora(H,3.8,.4,top); H.tipo=6; H.scatola(3.2,top,-1.2,1.2,.5,.8,0,LEG); H.tipo=0;
      var Pd=new PL.Penna(H,M0(),8); [[-5.6,top+ht+.13,-.2,.4],[-3.9,top+ht+.13,.1,-.3],[1.4,top+ht+.13,0,1],[4.2,top+ht+.13,.2,.2],[-2.2,top-.1,ZF2+.62,0]].forEach(function(q){ Pd.ell(V(q[0],q[1]+.17,q[2]),[.2,.15,.13],'#f4eee2',[0,q[3],0]).ell(V(q[0]+Math.cos(q[3])*.19,q[1]+.31,q[2]-Math.sin(q[3])*.19),[.07,.07,.07],'#f4eee2'); }); }
    else { H.tipo=2; H.tetto(.75,top,0,XT-X0+.6,2*ZF2+1,ht,0,TEG,mat,.5); }
    H.tipo=0; var lc=o.tetto==='aperto'?XT-X0+1:XT-X0+1.6; H.scatola((X0+XT)/2,top+ht-.04,0,lc,.2,.32,0,TEG2); }
  return top; }
/* la soffitta: sotto le tegole */
function soffitta(H){ var N=4, top=HG+N*HP; var yf=top-HP; }
var VI={cx:8,cz:0,w:41,el:13,y:9.2}, RI=.28;
var CQ1V={cx:1,cz:-1,w:60,el:22,y:5.5,r:4/3}, VQ3={cx:1.6,cz:0,w:24,el:14,y:15.8}, VQ3V={cx:.8,cz:0,w:19,el:14,y:13.5,r:4/3};
var VQ={cx:1.6,cz:0,w:36.5,el:14,y:10.1}, VQV={cx:.8,cz:0,w:22.5,el:14,y:10.3}, VQZ={cx:-1.8,cz:0,w:15.5,el:14,y:2.9}, VQZV={cx:-1.8,cz:0,w:10.5,el:14,y:3.9};
function suoloInsula(G){ }
function tavolaInsula(o,v,op,dim){ var G=new S(); mettiIn(G,function(H){ insula(H,o); },0,0,1); if(!(o&&o.solo)) vicinoInsula(G,o&&o.quieta); var r=esci(G,Object.assign({},VI,v||{}),Object.assign({raggio:36,amb:.6,sole:[-.3,.5,.85],isole:1.28,icielo:.75,espo:1.04},op||{}),RI); if(dim){ r.L=dim[0]; r.A=dim[1]; } return r; }
function vicinoInsula(G,quieta){ if(quieta){ citta(G,57,-70,80,-90,4,[[-11,23,-9,60]],{h:[4.4,7.4],k:.5}); return; } citta(G,57,-70,80,-90,4,[[-11,23,-9,60]],{h:[7,15]}); gente(G,12,8,-12,22,6.2,11.5); }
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
  else { zatt(.4,0,24,25); G.tipo=3; G.scatola(.4,0,0,23.4,.04,24.4,0,'#b3a56f'); G.tipo=0; mettiIn(G,function(H){ casaPortico(H,'tutto'); },-28.8,8.4,1); pozzo(G,-8.6,-4); orto(G,9.4,5.4,4.8,7); muretto(G,-11,-11.6,-11,4,.9,3); albero(G,-8.6,-9.4,4,'#7f9650',260); pecore(G,-10.4,8.4,3); v={cx:0,cz:0,w:40,el:30,y:2.7,ww:40,yy:1.7,t:{cx:0,cz:0,w:22,el:36,y:3}}; }
  if(formato==='row'||formato==='rv'){ var gg=che==='domus'?[[-7,21.5,SCHI,1.3],[5,21,TOG,-1.4],[9,21.8,DON,-1.2]]:che==='nerva'?[[-8.4,-1.6,DON,1.2],[6.8,10.8,SCHI,-2.4]]:[]; gg.forEach(function(q,i){ uo(G,q[2],q[0],0,q[1]-(che==='domus'?5.2:0),q[3],i?'passo1':'parla',{alto:1.7}); }); }      // 24 dicembre 2026: qualcuno davanti alla casa (schema)
  var vv=formato==='row'||formato==='rv'?{cx:v.cx,cz:v.cz,w:v.ww,el:v.el,y:v.yy}:(v.t||{cx:v.cx,cz:v.cz,w:v.w,el:v.el,y:v.y});
  var r=esci(G,vv,{raggio:48,amb:.5,sole:[-.45,.62,.66],isole:1.25,icielo:.85,espo:1.05,ombraterra:formato==='row'?0:.3},.38); if(formato==='row'){ r.L=1400; r.A=800; } else if(formato==='rv'){ r.L=1000; r.A=760; } else { r.L=640; r.A=1100; } return r; }

/* ---------- quadro 4: i due palazzi del limite d'altezza. Un piede romano misura circa 29,6 cm: 70 piedi = 20,7 m, 60 piedi = 17,8 m. La pertica a fasce misura dieci piedi per fascia.
   25 dicembre 2026: di mattoni come il palazzo degli altri quadri, uno rosso bruno e uno giallo (Calza 1923, si veda «fronte») ---------- */
function palazzo(H,h,col,o){ o=o||{}; var w=13.2, d=9.6, hg=4.4, hp=3.1, N=Math.floor((h-hg-.2)/hp), xs=[-5.3,-3.7,-.95,.95,3.7,5.3], bot=[[-4.7,2.3,2.75],[-1.5,2.3,2.75],[1.7,2.3,2.75]], T=['#b8553d','#d9b56a','#7d8f7a'];
  H.tipo=0; H.scatola(0,0,0,w-1,h-.1,d-1,0,'#3f3027');
  fronte(H,-w/2,w/2,d/2,h,{hg:hg,hp:hp,N:N,xs:xs,bot:bot,mezza:true,porta:4.95,col:col,balcone:o.balcone||'legno',by:2,bx:o.balcone==='muro'?[-w/2+.1,w/2-.1]:[-6.2,-.2],tende:[[-4.7,2.6,T[o.t||0],2.9]],seme:o.seme||5});
  [-1,1].forEach(function(q){ giraIn(H,function(F){ fronte(F,-d/2,d/2,0,h,{hg:hg,hp:hp,N:N,xs:[-3,0,3],terra:[-2.6,0,2.6],col:col,seme:9+q}); },q*w/2,0,q*PI/2); });
  H.tipo=2; H.pannello([w/2,-d/2],[-w/2,-d/2],0,h,[],.42,[0,1],col); H.tipo=0;
  bot.forEach(function(q){ bancone(H,q[0]-.25,d/2-.75,1.5,0); anfora(H,q[0]-.6,d/2-.75,1.1); anfora(H,q[0]+.1,d/2-.8,1.1); });
  H.tipo=2; H.tetto(0,h+.04,0,w,d,1.7,0,TEG,col,.55); H.tipo=0; H.scatola(0,h+1.66,0,w+1.1,.18,.32,0,TEG2); }
function pertica(H,x,z,fasce){ H.tipo=0; for(var i=0;i<fasce;i++) H.scatola(x,i*2.96,z,.28,2.96,.28,0,i%2?'#efe6d0':'#8c2f4a'); H.scatola(x,fasce*2.96,z,.42,.14,.42,0,'#c79a3c'); }
function tavolaAltezze(v,dim){ var G=new S(); citta(G,73,-150,150,-330,2,[[-21,21,-11,60]],{h:[6.5,13.5],aria:true}); strada(G,7,14.6,-110,110); strada(G,15.3,120,-140,140);
  mettiIn(G,function(H){ palazzo(H,20.72,MAT_R,{balcone:'legno',seme:5,t:0}); },-10.6,0,1); mettiIn(G,function(H){ palazzo(H,17.76,MAT_G,{balcone:'muro',seme:12,t:2}); },10.6,0,1);
  G.tipo=0; for(var xd=-17;xd<18;xd+=1.5){ G.scatola(xd,20.66,5.9,.9,.12,.12,0,'#8c2f4a'); G.scatola(xd,17.7,5.9,.9,.12,.12,0,'#b9813c'); }
  pertica(G,-18.1,5.4,7); pertica(G,3.2,5.4,6); uo(G,TOG,-19.6,0,8.2,.6,'fermo',{alto:1.72}); uo(G,SCHI,19,0,7.6,-1.3,'fermo',{alto:1.72}); uo(G,DON,-1.4,0,6.4,-.4,'fermo',{alto:1.6}); albero(G,-34,-12,6); albero(G,34,-10,5); anfora(G,1.6,6.2);
  return fin(esci(G,Object.assign({cx:0,cz:0,w:52,el:7,y:9.6},v||{}),{raggio:52,amb:.5,sole:[-.35,.6,.8],isole:1.25,icielo:.8,espo:1.04},.32),dim); }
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
function tavolaTramezzo(o){ o=o||{}; var G=new S(); if(o.tettiSolo){ tetti(G); return fin(esci(G,Object.assign({cx:5,cz:-5.5,w:40,el:46,y:2},o.v||{}),{raggio:44},RD),o.dim); } pianta(G,!o.chiusa,{senzaBase:true}); if(o.chiusa) tetti(G); citta(G,43,-62,64,-58,40,[[-16.2,16.2,-17.5,40]],{h:[4.4,6.4],k:.5}); G.tipo=0; var T0='#8c6c58';
  muro(G,'z',-10.3,ZB+.4,-4.2,3.2,[],T0,2,.35); muro(G,'x',-4.2,-10.3,3.2,3.2,[{c:-1,w:1.4,h:2.2}],T0,2,.35); muro(G,'z',3.2,-4.2,.3,3.2,[],T0,2,.35); muro(G,'x',.3,3.2,13.4,3.2,[{c:12,w:1.3,h:2.2}],T0,2,.35); G.tipo=6; [[-10.3,-9.6],[-10.3,-6],[-5,-4.2],[0,-4.2],[3.2,-2],[8,.3]].forEach(function(q){ G.scatola(q[0],0,q[1],.4,3.45,.4,0,'#a8814f'); }); G.tipo=0;
  /* la stalla: paglia, mangiatoia, asino, sacchi */
  G.tipo=3; G.scatola(8.6,0,-1.95,10,.08,4.2,0,'#cdb36c'); G.tipo=6; G.scatola(8.5,0,-3.85,6,.6,.5,0,LEG); G.tipo=0; PL.cavallo(G,{x:7.4,z:-1.8,y:.08,ry:PI*.5+.2,passo:0,col:'#8a7a6a',crine:'#4a3a2a',fine:13,k:.8}); G.tipo=3; var P=new PL.Penna(G,M0(),6), R=dado(8); for(var i=0;i<10;i++) P.ell(V(5+R()*7,.2,-3.5+R()*3.4),[.4,.18,.3],'#d3b970'); G.tipo=0; G.scatola(12.2,0,-3.2,.9,.5,.6,0,'#d8cdb0'); G.scatola(12.4,0,-2.3,.8,.45,.6,0,'#d8cdb0');
  uo(G,{veste:'#8a6f55',capelli:'#3a2a1f'},11,0,-1.2,PI,'porta',{alto:1.7}); for(i=0;i<8;i++) cespuglio(G,-9+R()*18,-14+R()*7,.5+R()*.4,'#7a8a4a');
  return fin(esci(G,Object.assign({cx:5,cz:-5.5,w:40,el:46,y:2},o.v||{}),{raggio:44},RD),o.dim); }
/* ---------- quadro 9: le due case del Foro di Nerva, IX secolo. RIFATTE il 25 dicembre 2026 sulla pianta di scavo (G. Peresso, tesi Roma Tre 2016, figg. 5-6, da Meneghini e Santangeli Valenzani) riportata sui resti di
   OpenStreetMap (vie 995413528 e 995413673): src/testi/dossier/ricerca-18-2-case.md. Prima erano due scatole di 12 x 8 m con due archi, in un prato.
   Metri; x = verso sud-ovest, z = verso nord-ovest, origine nel mezzo del foro: si guarda da nord-ovest, col muro del foro sul fondo (z -21); il muro da questa parte (z +19) non si disegna.
   DAGLI SCAVI: piante, quattro archi (interasse 2,05 m), piano terra di blocchi di recupero, piano alto di mattoni, scala esterna, focolare in un angolo, pozzo, strada di ciottoli in obliquo, muro e colonne del foro in piedi.
   IPOTESI: altezze, tetti (Santangeli Valenzani 1999, fig. 2: due falde e una falda sola sul portico), finestre, arredi, animali; il posto della scala della casa col portico ---------- */
var V9={cx:21,cz:0,w:50,el:24,y:9.6}, V9V={cx:21.3,cz:0,w:31,el:24,y:11,r:4/3}, V9Z={cx:25.5,cz:0,w:24,el:24,y:11.5}, V9ZV={cx:25,cz:0,w:15,el:24,y:11.5,r:4/3};
var BLO='#b3a78f', BLO2='#a99c84', CUR='#b98a68', HT=3.05, HA=2.55;
function lastra(H,q,y0,y1,col){ H.quad([q[0][0],y1,q[0][1]],[q[3][0],y1,q[3][1]],[q[2][0],y1,q[2][1]],[q[1][0],y1,q[1][1]],col); for(var i=0;i<4;i++){ var a=q[i], b=q[(i+1)%4]; H.quad([a[0],y0,a[1]],[a[0],y1,a[1]],[b[0],y1,b[1]],[b[0],y0,b[1]],col); } }
function via2(P,Q,d){ var x=Q[0]-P[0], z=Q[1]-P[1], l=Math.hypot(x,z); return [P[0]+x/l*d,P[1]+z/l*d]; }
/* ---- 25 dicembre 2026, rifinitura del quadro del Foro di Nerva (l'utente: «Rifinisci un po' Nerva»): blocchi di peperino di reimpiego a corsi, archi coi conci, file di coppi sui tetti, orti e stazzo recintati. Le forme delle case non cambiano ---- */
var PEP=['#8d877a','#9b9486','#827c71','#a69d8b','#777269','#b0a58f'];
/* i blocchi sulla faccia di fuori del muro P-Q (c = un punto dentro la casa); vani come in muroP */
function blocchi(H,P,Q,y0,y1,vani,c,seme){ var x=Q[0]-P[0], z=Q[1]-P[1], l=Math.hypot(x,z), t=[x/l,z/l], n=[-t[1],t[0]], R=dado(seme||Math.round(P[0]*7+P[1]*13+l)+5), ry=Math.atan2(-t[1],t[0]), y; if((c[0]-P[0])*n[0]+(c[1]-P[1])*n[1]>0) n=[-n[0],-n[1]];
  function pos(u,o){ return [P[0]+t[0]*u+n[0]*o,P[1]+t[1]*u+n[1]*o]; } H.tipo=0;
  for(y=y0;y<y1-.05;){ var h=Math.min(y1-y,.3+R()*.14), u=-R()*.5; while(u<l){ var w=.42+R()*.62, pezzi=[[Math.max(0,u),Math.min(l,u+w)]]; u+=w;
        (vani||[]).forEach(function(v){ var r=v.arco?v.w/2:0, cy=v.b+v.h-r, ym=y+h/2, half=v.w/2; if(y>v.b+v.h+(r?.24:0)||y+h<v.b) return; if(r&&ym>cy){ var d=ym-cy; half=d<r+.24?Math.sqrt((r+.24)*(r+.24)-d*d):0; } else if(r) half=v.w/2+.02; if(!half) return;
          var out=[]; pezzi.forEach(function(q){ if(q[1]<=v.u-half||q[0]>=v.u+half) return out.push(q); if(q[0]<v.u-half) out.push([q[0],v.u-half]); if(q[1]>v.u+half) out.push([v.u+half,q[1]]); }); pezzi=out; });
        var col=PEP[Math.floor(R()*PEP.length)]; pezzi.forEach(function(q){ if(q[1]-q[0]<.1) return; var p=pos((q[0]+q[1])/2,.015); H.tipo=7; H.scatola(p[0],y+.015,p[1],q[1]-q[0]-.035,h-.035,.05+R()*.025,ry,H.tono(col,.12)); H.tipo=0; }); }
    y+=h; }
  (vani||[]).forEach(function(v){ if(!v.arco||v.b+v.h>y1+.01) return; var r=v.w/2, cy=v.b+v.h-r, i, N=9;
    for(i=0;i<N;i++){ var a=Math.PI*i/N+.012, b=Math.PI*(i+1)/N-.012, col=H.tono(i%2?'#6f695e':'#c2b79d',.08), A=function(an,rr,o){ var p=pos(v.u-rr*Math.cos(an),o); return [p[0],cy+rr*Math.sin(an),p[1]]; };
      H.quad(A(a,r,.075),A(a,r+.27,.075),A(b,r+.27,.075),A(b,r,.075),col).quad(A(a,r,-.05),A(a,r,.075),A(b,r,.075),A(b,r,-.05),col).quad(A(a,r+.27,.075),A(a,r+.27,.0),A(b,r+.27,.0),A(b,r+.27,.075),col); }
    [-1,1].forEach(function(k){ var p=pos(v.u+k*(r+.11),.05); H.scatola(p[0],cy-.16,p[1],.3,.17,.12,ry,'#c9bfa6'); p=pos(v.u+k*(r+.06),.03); for(var yy=v.b;yy<cy-.2;yy+=.46) H.scatola(p[0],yy+.01,p[1],.16+(Math.round(yy*2)%2)*.1,.43,.09,ry,H.tono('#aba28f',.14)); }); }); }
function muroB(H,P,Q,y0,y1,vani,t,col,tipo,c){ muroP(H,P,Q,y0,y1,vani,t,col,tipo,c); blocchi(H,P,Q,y0,y1,vani,c); }
/* file di coppi su una falda: il lato alto A-B e il lato basso D-C, punti [x,y,z] */
function coppi(H,A,B,C,D,col){ var l=Math.hypot(B[0]-A[0],B[2]-A[2]), n=Math.max(2,Math.round(l/.5)), i, P=new PL.Penna(H,M0(),6); H.tipo=0; for(i=0;i<=n;i++){ var f=i/n; P.arto(V(A[0]+(B[0]-A[0])*f,A[1]+(B[1]-A[1])*f+.04,A[2]+(B[2]-A[2])*f),V(D[0]+(C[0]-D[0])*f,D[1]+(C[1]-D[1])*f+.04,D[2]+(C[2]-D[2])*f),.075,.085,H.tono(col||'#a9594a',.1),true); } }
/* recinto di pali e rami intrecciati */
function recinto(H,pts,h){ var i,j,P=new PL.Penna(H,M0(),5), R=dado(19); H.tipo=6; for(i=0;i<pts.length-1;i++){ var a=pts[i], b=pts[i+1], l=Math.hypot(b[0]-a[0],b[1]-a[1]), n=Math.max(1,Math.round(l/.9)); for(j=0;j<=n;j++){ var f=j/n, x=a[0]+(b[0]-a[0])*f, z=a[1]+(b[1]-a[1])*f; H.scatola(x,0,z,.11,h*(1.08+R()*.2),.11,R(),'#6e4f32'); if(j<n){ var x2=a[0]+(b[0]-a[0])*(j+1)/n, z2=a[1]+(b[1]-a[1])*(j+1)/n; [.34,.6,.86].forEach(function(q,k){ var s=(j+k)%2?.06:-.06, mx=(x+x2)/2+s*(a[1]-b[1])/l, mz=(z+z2)/2+s*(b[0]-a[0])/l; P.arto(V(x,h*q,z),V(mx,h*q+.03,mz),.035,.035,H.tono('#8d6b45',.2),true).arto(V(mx,h*q+.03,mz),V(x2,h*q,z2),.035,.035,H.tono('#8d6b45',.2),true); }); } } } H.tipo=0; }
/* chi zappa: le due mani sul manico, la lama nella terra */
function zappatore(H,o){ var u=uo(H,o,o.x,o.y||0,o.z,o.ry,'spinge',{alto:o.alto||1.7,fine:14}), a=u.mani[0].clone().applyMatrix4(u.M), b=u.mani[1].clone().applyMatrix4(u.M), m=a.clone().add(b).multiplyScalar(.5), dx=Math.cos(o.ry), dz=-Math.sin(o.ry), tip=V(m.x+dx*.55,.14,m.z+dz*.55), P=new PL.Penna(H,M0(),7), dietro=m.clone().addScaledVector(tip.clone().sub(m).normalize(),-.35); H.tipo=0; P.arto(dietro,tip,.028,.028,'#6e4a2a').arto(a,m,.03,.03,'#d6a078').arto(b,m,.03,.03,'#d6a078'); H.scatola(tip.x+dx*.04,.05,tip.z+dz*.04,.1,.12,.3,o.ry,'#55514c'); }
/* chi porta l'acqua: la brocca fra le mani */
function portatore(H,o,donna){ var u=uo(H,donna?DON:SCHI,o.x,o.y||0,o.z,o.ry,'porta',{alto:o.alto||1.65}), m=u.mani[0].clone().add(u.mani[1]).multiplyScalar(.5).applyMatrix4(u.M); H.tipo=0; H.cilindro(m.x,m.y-.26,m.z,.09,.12,'#a8643a',12,.2); H.cilindro(m.x,m.y-.14,m.z,.2,.24,'#a8643a',12,.13); H.cilindro(m.x,m.y+.1,m.z,.13,.08,'#a8643a',10,.06); H.cilindro(m.x,m.y+.18,m.z,.06,.12,'#8c5230',10,.08); }
/* muro fra due punti in pianta, il centro della casa sta in c: lo spessore va verso c */
function muroP(H,P,Q,y0,y1,vani,t,col,tipo,c){ var x=Q[0]-P[0], z=Q[1]-P[1], l=Math.hypot(x,z), n=[-z/l,x/l]; if((c[0]-P[0])*n[0]+(c[1]-P[1])*n[1]<0) n=[-n[0],-n[1]]; H.tipo=tipo; H.pannello(P,Q,y0,y1,vani,t,n,col); H.tipo=0; }
/* tetto a due falde su un quadrilatero FL FR BR BL, col colmo da fronte a fondo; timpani di mattoni */
function tettoP(H,q,y,h,sp,col){ y+=.07; var FL=q[0],FR=q[1],BR=q[2],BL=q[3], m=function(a,b){ return [(a[0]+b[0])/2,(a[1]+b[1])/2]; }, F=m(FL,FR), B=m(BL,BR), F1=via2(F,B,-sp), B1=via2(B,F,-sp), w=Math.hypot(FR[0]-FL[0],FR[1]-FL[1])/2, k=h/w*sp;
  function ang(a,b,c){ var p=via2(a,b,-sp), d=via2(a,c,-sp); return [p[0]+d[0]-a[0],p[1]+d[1]-a[1]]; } var a=ang(FL,FR,BL), b=ang(FR,FL,BR), c=ang(BR,BL,FR), d=ang(BL,BR,FL); H.tipo=4;
  H.quad([a[0],y-k,a[1]],[F1[0],y+h,F1[1]],[B1[0],y+h,B1[1]],[d[0],y-k,d[1]],TEG).quad([b[0],y-k,b[1]],[c[0],y-k,c[1]],[B1[0],y+h,B1[1]],[F1[0],y+h,F1[1]],TEG2); H.tipo=0;
  coppi(H,[F1[0],y+h,F1[1]],[B1[0],y+h,B1[1]],[d[0],y-k,d[1]],[a[0],y-k,a[1]],TEG); coppi(H,[F1[0],y+h,F1[1]],[B1[0],y+h,B1[1]],[c[0],y-k,c[1]],[b[0],y-k,b[1]],TEG2);
  var P=new PL.Penna(H,M0(),7); P.arto(V(F1[0],y+h+.02,F1[1]),V(B1[0],y+h+.02,B1[1]),.15,.15,TEG2,true);
  H.tipo=2; [[FL,FR,F],[BL,BR,B]].forEach(function(t){ var hh=h-.1; H.tri([t[0][0],y,t[0][1]],[t[1][0],y,t[1][1]],[t[2][0],y+hh,t[2][1]],col); }); H.tipo=0;
  H.tipo=6; [[a,F1],[b,F1],[c,B1],[d,B1]].forEach(function(t){ P.arto(V(t[0][0],y-k-.07,t[0][1]),V(t[1][0],y+h-.09,t[1][1]),.07,.07,LEG,true); }); H.tipo=0; }
var AFL=[23.4,-.8], AFR=[33.5,1.35], ABR=[34.2,-18.7], ABL=[24.5,-18.7], AIL=via2(AFL,ABL,2.8), AIR=via2(AFR,ABR,2.8), AC=[28.8,-10];
/* che: 'tutto', 'nuda' (senza tetto, i due muri verso chi guarda tagliati), 'terra' (solo il pianterreno), 'tetto' e 'piano' (i pezzi che si alzano) */
function casaPortico(H,che){ var T=che==='tutto'||che==='nuda'||che==='terra', U=che==='tutto'||che==='nuda'||che==='piano', C=che==='tutto'||che==='tetto', y1=HT, y2=HT+HA, i, q, R=dado(41), fr=function(k){ var p=via2(AFL,AFR,k); return p; };
  if(T){ /* il portico: cinque pilastri e quattro archi, un arco sul fianco (fotografia dei resti), poi il muro pieno */
    muroB(H,AFL,AFR,0,2.95,[1.375,3.425,5.475,7.525].map(function(u){ return {u:u,w:1.36,b:0,h:2.15,arco:true}; }),.6,BLO,1,AC); muroB(H,AFL,AIL,0,2.95,[{u:1.45,w:1.3,b:0,h:2.15,arco:true}],.55,BLO2,1,AC); muroB(H,AFR,AIR,0,2.95,[],.55,BLO2,1,AC);
    var lt=che==='terra', hs=lt?1.0:y1; muroB(H,AIL,AIR,0,hs,lt?[{u:4,w:1.5,b:0,h:.98}]:[{u:4,w:1.5,b:0,h:2.2,arco:true}],.6,BLO,1,AC);
    muroB(H,AIL,ABL,0,hs,lt?[{u:12.6,w:2,b:0,h:.98}]:[{u:12.6,w:2,b:0,h:2.3}],.6,BLO2,1,AC); muroB(H,AIR,ABR,0,y1,[],.6,BLO2,1,AC); muroB(H,ABL,ABR,0,y1,[],.6,BLO,1,AC);
    if(!lt){ H.tipo=6; var p0=via2(AIL,ABL,11.6), p1=via2(AIL,ABL,13.6); muroP(H,p0,p1,0,2.3,[],.08,'#6f5233',6,AC); }
    lastra(H,[AFL,AFR,ABR,ABL],-.05,.03,'#a08a68');
    if(lt){ /* dentro: focolare in un angolo, paglia e asino, sacchi, anfore */
      H.tipo=1; for(i=0;i<9;i++) H.scatola(26.6+Math.cos(i*.7)*.85,.03,-16.5+Math.sin(i*.7)*.75,.42,.24,.3,-i*.7,'#8b7f6b'); H.tipo=0; H.cilindro(26.6,.04,-16.5,.72,.1,'#3b2f28',12,.7); vampa(H,26.6,.12,-16.5,1.25,R); H.tipo=6; for(i=0;i<3;i++) H.scatola(26.6,.14,-16.5,1,.1,.12,i*1.05,'#4a3626'); H.tipo=0; H.cilindro(27.9,.03,-17.3,.3,.42,'#8a5a3c',10,.36);
      H.tipo=3; H.scatola(31.6,.02,-14.6,3.6,.1,5.4,0,'#c9ae68'); H.tipo=6; H.scatola(32.9,.03,-14.6,.55,.6,4.4,0,LEG); H.tipo=0; PL.cavallo(H,{x:31.2,z:-13.2,y:.1,ry:.25,passo:0,col:'#8f8072',crine:'#4a3a2a',fine:13,k:.74});
      [[29,-17.6],[29.8,-17.7],[30.5,-17.6]].forEach(function(s){ anfora(H,s[0],s[1],.03); }); H.tipo=0; [[31.9,-9.8],[32.5,-10.4],[31.8,-10.8]].forEach(function(s,j){ H.scatola(s[0],.03,s[1],.7,.5,.5,j,'#d3c39c'); }); H.tipo=6; H.scatola(28.8,.03,-9.6,1.7,.75,.8,.1,LEG); H.tipo=0; dolio(H,31.8,-7.6); dolio(H,32.6,-6.4);
      uo(H,DON,25.6,.03,-14.9,2.7,'parla',{alto:1.58}); uo(H,SCHI,29.6,.03,-12.4,1.3,'fermo',{alto:1.68}); } }
  if(U){ var cut=che!=='tutto', hb=cut?.95:HA, c4=[AIL,AIR,ABR,ABL]; H.tipo=6; lastra(H,c4,y1-.22,y1+.02,'#a5855c'); H.tipo=0;
    muroP(H,AIL,AIR,y1,y1+hb,cut?[]:[{u:2.6,w:.65,b:1,h:.95},{u:7.3,w:.65,b:1,h:.95}],.45,CUR,2,AC); muroP(H,AIL,ABL,y1,y1+hb,cut?[{u:10,w:1,b:0,h:.9}]:[{u:2.6,w:.65,b:1,h:.95},{u:6.2,w:.65,b:1,h:.95},{u:10,w:1,b:0,h:1.95},{u:13.4,w:.65,b:1,h:.95}],.45,CUR,2,AC);
    muroP(H,AIR,ABR,y1,y2,[{u:4,w:.65,b:1,h:.95},{u:12,w:.65,b:1,h:.95}],.45,CUR,2,AC); muroP(H,ABL,ABR,y1,y2,[{u:3,w:.65,b:1,h:.95},{u:6.9,w:.65,b:1,h:.95}],.45,CUR,2,AC);
    if(!cut){ H.tipo=6; var d0=via2(AIL,ABL,9.5), d1=via2(AIL,ABL,10.5); muroP(H,d0,d1,y1,y1+1.95,[],.08,'#6f5233',6,AC); H.tipo=0; }
    /* la falda sola sul portico */ q=[via2(AFL,ABL,-.45),via2(AFR,ABR,-.45)]; var e0=via2(q[0],q[1],-.35), e1=via2(q[1],q[0],-.35), w0=via2(AIL,AIR,-.35), w1=via2(AIR,AIL,-.35); coppi(H,[w0[0],y1+.82,w0[1]],[w1[0],y1+.82,w1[1]],[e1[0],2.95,e1[1]],[e0[0],2.95,e0[1]],TEG); H.tipo=4; H.quad([e0[0],2.95,e0[1]],[e1[0],2.95,e1[1]],[w1[0],y1+.82,w1[1]],[w0[0],y1+.82,w0[1]],TEG); H.quad([e0[0],2.8,e0[1]],[w0[0],y1+.67,w0[1]],[w1[0],y1+.67,w1[1]],[e1[0],2.8,e1[1]],LEG); H.tipo=6;
    H.quad([e0[0],2.8,e0[1]],[e1[0],2.8,e1[1]],[e1[0],2.95,e1[1]],[e0[0],2.95,e0[1]],LEG).quad([w0[0],y1+.67,w0[1]],[e0[0],2.8,e0[1]],[e0[0],2.95,e0[1]],[w0[0],y1+.82,w0[1]],LEG); H.tipo=0;
    if(cut){ /* l'alloggio: letti, tavolo, cassa, una tramezza di legno */
      letto(H,31.4,-17.2,0,'#8a3f33',y1); letto(H,28.4,-17.2,0,'#3f6e6a',y1); letto(H,26,-16.6,PI/2,'#b88a3c',y1); H.tipo=6; H.scatola(30.7,y1,-12.4,5.6,1.5,.12,0,'#8d6b42'); H.scatola(33,y1,-10.4,.7,.6,1.3,0,'#6b4a2c'); H.tipo=0; tavolo(H,30.4,-7.6,.15,y1); H.tipo=6; [[29.3,-7.3],[31.5,-7.9]].forEach(function(s){ H.scatola(s[0],y1,s[1],.45,.42,.45,.1,LEG); }); H.tipo=0; H.cilindro(30.2,y1+.7,-7.6,.15,.13,'#b9733f',9,.19); anfora(H,32.9,-7,y1); anfora(H,32.9,-5.9,y1);
      H.tipo=7; H.scatola(29.4,y1+.03,-9.9,3.4,.02,1.9,.05,'#a4503c'); H.scatola(29.4,y1+.05,-9.9,2.9,.015,1.4,.05,'#dcc79a'); H.tipo=0;
      uo(H,SCHI,29,y1+.03,-10,-.6,'parla',{alto:1.7}); uo(H,DON,28.3,y1+.03,-14.6,.2,'porta',{alto:1.58}); uo(H,BAM,31.7,y1+.03,-9.6,-1.4,'fermo',{alto:1.1}); uo(H,P1,28.4,y1+.05,-16.92,0,'siede',{alto:1.7}); } }
  if(C) tettoP(H,[AIL,AIR,ABR,ABL],y2,2.05,.5,CUR);
  if(T){ /* la scala di legno sul fianco, fino alla porta del piano di sopra */
    H.tipo=6; var a=via2(AIL,ABL,4.6), b=via2(AIL,ABL,9.4), n=11; for(i=0;i<n;i++){ var f=(i+.5)/n; H.scatola(a[0]+(b[0]-a[0])*f-.62,HT*(i+1)/n-.08,a[1]+(b[1]-a[1])*f,1.1,.09,.46,0,'#8f6d45'); } var Ps=new PL.Penna(H,M0(),6);
    [-.1,-1.16].forEach(function(o){ Ps.arto(V(a[0]+o,.05,a[1]+.2),V(b[0]+o,HT-.1,b[1]),.09,.09,'#7a5a3a',true); }); Ps.arto(V(a[0]-1.16,1.05,a[1]+.1),V(b[0]-1.16,HT+.95,b[1]),.05,.05,'#7a5a3a',true); [0,.33,.66,1].forEach(function(f){ var x=a[0]+(b[0]-a[0])*f-1.16, z=a[1]+(b[1]-a[1])*f; Ps.arto(V(x,HT*f,z),V(x,HT*f+1,z),.05,.05,'#7a5a3a',true); });
    H.scatola(b[0]-.62,HT-.12,b[1]-.8,1.15,.12,1.7,0,'#8f6d45'); [[-1.1,-.1],[-1.1,-1.5]].forEach(function(s){ H.scatola(b[0]+s[0],0,b[1]+s[1],.14,HT-.1,.14,0,'#7a5a3a'); }); Ps.arto(V(b[0]-1.16,HT+.95,b[1]),V(b[0]-1.16,HT+.95,b[1]-1.6),.05,.05,'#7a5a3a',true); H.scatola(b[0]-1.16,HT,b[1]-1.6,.08,1,.08,0,'#7a5a3a'); H.tipo=0;
    /* il corpo basso contro il muro del foro (stalle e magazzini, Peresso) */
    muroB(H,[34.4,-10],[38.9,-10],0,2.08,[{u:2.2,w:1.7,b:0,h:1.9}],.4,BLO2,1,[36.6,-14]); muroB(H,[38.9,-10],[38.9,-18.7],0,2.08,[],.4,BLO2,1,[36.6,-14]); coppi(H,[34.3,3.2,-9.6],[34.3,3.2,-18.9],[39.3,2.1,-18.9],[39.3,2.1,-9.6],TEG2); H.tipo=4; H.quad([34.3,3.2,-9.6],[34.3,3.2,-18.9],[39.3,2.1,-18.9],[39.3,2.1,-9.6],TEG2); H.tipo=0; } }
/* la casa senza portico, sull'altro lato della strada: due stanze a volta sotto, scala di pietra sul fianco verso il Foro Romano */
function casaScala(H){ var q=[[9.7,4.35],[17.9,5.45],[17.1,18.8],[8.7,18.8]], c=[13.3,12], i; muroB(H,q[0],q[1],0,HT,[{u:2.2,w:1.4,b:0,h:2.1,arco:true},{u:6.1,w:1.4,b:0,h:2.1,arco:true}],.6,BLO,1,c); muroB(H,q[1],q[2],0,HT,[],.6,BLO,1,c); muroB(H,q[2],q[3],0,HT,[],.6,BLO2,1,c); muroB(H,q[3],q[0],0,HT,[{u:9,w:1.3,b:0,h:2.1}],.6,BLO2,1,c);
  lastra(H,q,HT-.05,HT+.02,'#a5855c'); [[0,1,[2,6]],[1,2,[3,11]],[2,3,[2.3,6]],[3,0,[2.6,6.4,10.6]]].forEach(function(s){ muroP(H,q[s[0]],q[s[1]],HT,HT+HA,s[2].map(function(u){ return {u:u,w:.65,b:1,h:.95}; }),.45,CUR,2,c); }); H.tipo=0; H.scatola(13.2,.1,12,5.4,5.2,12,-.02,'#33271f');
  tettoP(H,q,HT+HA,1.9,.5,CUR); H.tipo=1; for(i=0;i<13;i++) H.scatola(18.45,0,10.8+i*.4,1.4,HT*(i+1)/13,.42,0,'#c4b79f'); H.tipo=0; }
/* muro del foro: blocchi di peperino, colonne corinzie a 1,3 m, trabeazione e attico che girano su ogni colonna (Platner e Ashby; misure del modello di Roma): qualche pezzo caduto (schema) */
function muroForo(H){ var MR='#e3dccb', z=-21, i, R=dado(19), giu={2:1,7:1}; H.tipo=1; H.scatola(24,0,z-.7,84,17.3,1.4,0,'#a2957f'); H.scatola(24,17.3,z-.7,84.6,.35,1.9,0,'#b7ab94'); H.tipo=0;
  for(i=-3;i<=11;i++){ var x=54.2-6.38*i, rotto=giu[i]; H.scatola(x+3.19,10.9,z+.38,6.38-1.5,2,.76,0,R()<.25?'#cfc6b2':MR); if(i%5!==2) H.scatola(x+3.19,12.9,z+.25,6.38-1.5,3.9,.5,0,'#d9d0bc');
    if(!rotto){ colonnaCor(H,x,-19.7,9.9,.53,MR); H.scatola(x,10.9,z+.95,1.5,2,1.9,0,MR); H.scatola(x,12.75,z+1,1.8,.3,2.1,0,'#efe9da'); H.scatola(x,13.05,z+.75,1.4,3.7,1.5,0,'#ddd4c1'); H.scatola(x,16.7,z+.8,1.7,.35,1.75,0,'#efe9da'); }
    else { /* caduta la colonna col suo aggetto, la fascia murata nel muro continua */ H.scatola(x,10.9,z+.37,1.52,2,.74,0,'#d8cfbc'); H.scatola(x,0,-19.7,1.5,1,1.5,0,MR); H.cilindro(x,1,-19.7,.54,1.6,MR,16,.53); var P=new PL.Penna(H,M0(),16); P.arto(V(x-1.4,.45,-16.9),V(x+1.3,.45,-16.2),.5,.5,MR,true); } }
  var Pe=new PL.Penna(H,M0(),6); H.tipo=3; for(i=0;i<34;i++){ var ex=-6+R()*62, la=1.2+R()*2.6, lu=1+R()*4.2, j; for(j=0;j<70;j++){ var f=R(), sx=(R()-.5)*la*(1.1-f*.7); Pe.ell(V(ex+sx,17.5-f*lu,z+.12+R()*.45+(f<.12?.3:0)),[.13,.11,.06],H.tono('#76854a',.4),[R(),R(),R()]); } } H.tipo=0; }
function colonnaCor(H,x,z,h,r,col){ var i, P=new PL.Penna(H,M0(),6); H.scatola(x,0,z,r*2.9,.75,r*2.9,0,col); H.scatola(x,.75,z,r*2.6,.2,r*2.6,0,col); H.cilindro(x,.95,z,r*1.25,.2,col,20,r*1.2); H.cilindro(x,1.15,z,r,h-1.25,col,22,r*.86); var yc=h-.1; H.cilindro(x,yc,z,r*.88,.95,col,16,r*1.25);
  for(i=0;i<8;i++){ var a=i*PI/4; P.ell(V(x+Math.cos(a)*r*.98,yc+.28,z+Math.sin(a)*r*.98),[.13,.24,.13],col); P.ell(V(x+Math.cos(a+.39)*r*1.12,yc+.62,z+Math.sin(a+.39)*r*1.12),[.13,.24,.13],col); } H.scatola(x,yc+.88,z,r*2.7,.14,r*2.7,0,col); }
/* la strada: ciottoli di marmo e di laterizio coi solchi dei carri */
function ciottoli(G,seme){ var R=dado(seme), A=[62,12], B=[-62,-15.4], x=B[0]-A[0], z=B[1]-A[1], l=Math.hypot(x,z), d=[x/l,z/l], n=[-d[1],d[0]], i, C=['#cfc7b6','#bdb29c','#a99f8d','#b98a6c','#ded8ca','#9c907c']; function P(t,s,y){ return [A[0]+d[0]*t+n[0]*s,y,A[1]+d[1]*t+n[1]*s]; }
  G.tipo=3; for(i=0;i<l;i+=1.5) for(var s=-2.8;s<2.7;s+=1.4) G.quad(P(i,s,.0),P(i+1.5,s,.0),P(i+1.5,s+1.4,.0),P(i,s+1.4,.0),G.tono('#a8997c',.12)); G.tipo=0;
  for(i=0;i<7200;i++){ var t=R()*l, u=(R()-.5)*5.7, q=P(t,u,0), so=Math.abs(Math.abs(u)-.75)<.16; if(so&&R()<.8) continue; if(Math.abs(u)>2.4&&R()<.5) continue; var g=.09+R()*.13; G.scatola(q[0],-.03,q[2],g*1.5,.06+R()*.04,g,R()*3,G.tono(C[Math.floor(R()*6)],.15)); } }
function muretto(G,x0,z0,x1,z1,h,seme){ var R=dado(seme), l=Math.hypot(x1-x0,z1-z0), n=Math.round(l/.34), i, j, ry=Math.atan2(-(z1-z0),x1-x0); G.tipo=0; for(j=0;j<Math.round(h/.24);j++) for(i=0;i<n;i++){ var f=(i+.5+(j%2)*.5)/n; if(f>1||j>h/.24-2&&R()<.35) continue; G.scatola(x0+(x1-x0)*f,j*.24,z0+(z1-z0)*f,.3+R()*.12,.23+R()*.04,.34+R()*.12,ry+(R()-.5)*.25,G.tono(['#b9ad95','#a99d86','#c9bea8'][Math.floor(R()*3)],.16)); } }
function erba(G,seme,evita){ var R=dado(seme), i, k, P=new PL.Penna(G,M0(),5); for(i=0;i<2600;i++){ var a=-14+R()*66, b=-20.6+R()*46; if(evita(a,b)) continue; for(k=0;k<4;k++) P.arto(V(a+(R()-.5)*.3,0,b+(R()-.5)*.3),V(a+(R()-.5)*.6,.14+R()*.3,b+(R()-.5)*.5),.035,.008,['#7f8f45','#6d7d3a','#96a05a'][k%3],true); }
  G.tipo=1; for(i=0;i<26;i++){ var bx=-12+R()*62, bz=-19+R()*42; if(evita(bx,bz)||bz<-15) continue; G.scatola(bx,-.12,bz,.7+R()*.8,.35+R()*.4,.6+R()*.5,R()*3,G.tono('#c6bca6',.16)); } G.tipo=0; }
function pozzo(H,x,z){ H.tipo=1; H.cilindro(x,0,z,.85,.95,'#b5a68d',14,.8); H.tipo=0; H.cilindro(x,.9,z,.58,.07,'#2f2a25',12,.58); H.scatola(x-.85,.95,z,.14,1.9,.14,0,LEG); H.scatola(x+.85,.95,z,.14,1.9,.14,0,LEG); H.scatola(x,2.8,z,1.9,.14,.14,0,LEG); }
function orto(H,x,z,w,d){ H.tipo=3; var R=dado(Math.round(x+z)+3), P=new PL.Penna(H,M0(),6), r, c, k; H.scatola(x,-.03,z,w,.09,d,0,'#94784f'); for(r=0;r<d-.5;r+=.95){ H.scatola(x,.04,z-d/2+.5+r,w-.3,.12,.42,0,'#86693f'); for(c=0;c<w-.5;c+=.5){ var g=G3(r), px=x-w/2+.35+c, pz=z-d/2+.5+r; for(k=0;k<5;k++) P.ell(V(px+Math.cos(k*1.26)*.1,.24+R()*.08,pz+Math.sin(k*1.26)*.1),[.13,.09,.1],H.tono(g,.3),[R()*.6,k*1.26,.5]); } } H.tipo=0; }
function G3(r){ return ['#7f9d4b','#678a43','#93ab5c','#5f7f4c'][Math.round(r/.95)%4]; }
function capanna(H,x,z,ry){ giraIn(H,function(F){ F.tipo=6; F.scatola(0,0,0,3.4,1.55,2.5,0,'#97754c'); F.tipo=3; F.tetto(0,1.5,0,3.4,2.5,1.5,0,'#c9b071','#97754c',.45); F.tipo=0; F.scatola(.3,0,1.27,.85,1.35,.05,0,'#2a1f1a'); },x,z,ry||0); }
function pecore(H,x,z,n){ var P=new PL.Penna(H,M0(),9), R=dado(5), i, k; for(i=0;i<n;i++){ var a=x+R()*2.6,b=z+R()*1.8,r=R()*6, c=Math.cos(r), s=Math.sin(r); P.ell(V(a,.62,b),[.46,.3,.27],'#e6dfcf',[0,r,0]); for(k=0;k<14;k++) P.ell(V(a+c*(R()-.5)*.7+s*(R()-.5)*.4,.66+R()*.2,b-s*(R()-.5)*.7+c*(R()-.5)*.4),[.12,.1,.12],H.tono('#efe9dc',.1)); P.ell(V(a+c*.52,.78,b-s*.52),[.17,.12,.1],'#5a4a3c',[0,r,-.4]); [[.26,.12],[.26,-.12],[-.26,.12],[-.26,-.12]].forEach(function(q){ var X=a+q[0]*c+q[1]*s, Z=b-q[0]*s+q[1]*c; P.arto(V(X,.4,Z),V(X,0,Z),.05,.035,'#5a4a3c'); }); } }
function tavolaNerva(o){ o=o||{}; var G=new S(), che=o.che||'tutto', op=Object.assign({cx:20,cz:0,w:50,el:30,y:8},o.v||{}), lu={raggio:46,amb:.42,sole:[-.52,.6,.55],isole:1.42,csole:[1.24,1.0,.72],ccielo:[.62,.7,.86]}; if(che==='tetto'||che==='piano'){ casaPortico(G,che); return fin(esci(G,op,lu,.3),o.dim); }
  G.tipo=3; G.quad([-90,-.05,-150],[-90,-.05,-21.8],[130,-.05,-21.8],[130,-.05,-150],'#aea77c'); G.tipo=0; [[-14,-34,5.5],[-3,-52,6.5],[9,-40,5],[20,-60,7],[31,-46,5.5],[-24,-60,7],[44,-38,5]].forEach(function(q,k){ albero(G,q[0],q[1],q[2],k%2?'#8a9a5e':'#7f8f56',120); }); terra(G,-44,70,-21.8,42,'#a9a274'); ciottoli(G,31); muroForo(G); casaPortico(G,che); casaScala(G); pozzo(G,20.5,-12.6); muretto(G,18.4,-2.8,18.4,-18.6,1.1,3); muretto(G,18.4,-2.8,22.6,-1.9,1.1,4); orto(G,14.6,-14,6.4,6); orto(G,27.2,13.2,8.4,5.2); recinto(G,[[12.6,-10.6],[11.1,-10.6],[11.1,-17.3],[18,-17.3],[18,-10.6],[14.6,-10.6]],.9); recinto(G,[[24.6,10.3],[22.7,10.3],[22.7,16.1],[31.7,16.1],[31.7,10.3],[26.4,10.3]],.85); recinto(G,[[32.6,10.4],[36,10.4],[36,13.4],[32.6,13.4],[32.6,10.4]],1); G.tipo=3; G.scatola(35.6,-.02,11.9,4.2,.07,2.8,0,'#8f7a52'); G.tipo=0; pecore(G,32.9,11,4); capanna(G,9.6,-8.6,.2); albero(G,5.2,-13.6,4.6,'#7f9650',300); albero(G,35.6,15.4,3.6,'#86984f',260);
  erba(G,77,function(x,z){ var s=(z-(12+(x-62)*.221))*.976; return Math.abs(s)<2.9||x>23&&x<39.2&&z<1.6||x>8.4&&x<19.4&&z>4&&z<19||x>11.2&&x<18&&z>-17.2&&z<-10.8||x>22.4&&x<32&&z>10&&z<16.4||x>32.4&&x<36.2&&z>10.2&&z<13.6||x>10.9&&x<18.2&&z>-17.5&&z<-10.4; });
  portatore(G,{x:21.6,z:-12.4,ry:.35}); portatore(G,{x:21.4,z:-8.4,ry:-.9},true); zappatore(G,{veste:'#c8b58c',capelli:'#3a2a1f',maniche:false,x:13.7,y:.05,z:-13.1,ry:.25}); zappatore(G,{veste:'#8a6f55',capelli:'#3a2a1f',x:28.6,y:.05,z:13.6,ry:2.6}); uo(G,{veste:'#8a6f55',capelli:'#3a2a1f'},32.6,0,9.2,1.2,'fermo',{alto:1.68});
  return fin(esci(G,op,lu,.3),o.dim); }
/* ---------- quadro 1: i due tipi di casa che i cataloghi contano, l'insula e la domus ---------- */
function tavolaConteggio(v,dim){ var G=new S(); citta(G,37,-100,100,-110,50,[[-34,36,-24,34]],{h:[4.6,9],k:.42}); gente(G,33,9,-28,32,11,16);
  mettiIn(G,function(H){ insula(H,{nosuolo:true}); },-20,0,.95); mettiIn(G,function(H){ pianta(H,false,{nosuolo:true}); tetti(H); },17,-6,1.0);
  G.tipo=0; return fin(esci(G,Object.assign({cx:1,cz:-1,w:74,el:22,y:5.5},v||{}),{raggio:60,amb:.55},.2),dim); }
PL.opere.case={quadri:{
  domustetti:function(){ return tavoleDomus(false); },
  domusaperta:function(){ return tavoleDomus(true); },
  insula:function(){ return tavolaInsula(); },
  insulatetto:function(){ return tavolaInsula({tetto:'aperto'},{cx:1.6,w:25,el:14,y:15.8}); },
  insulafuoco:function(){ return tavolaInsula({crepa:true,fuoco:true},{cx:4,w:45,y:8.8,cz:0}); },
  altezze:function(){ return tavolaAltezze(); },
  grande:function(){ return tavolaGrande(); },
  tramezzo:function(){ return tavolaTramezzo(); },
  nerva:function(){ return tavolaNerva(); },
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
  q5:function(){ return tavolaInsula({crepa:true,fuoco:true,quieta:true},{cx:4,w:45,y:9.3,cz:0},null,[1600,1066]); }, q5_v:function(){ return tavolaInsula({crepa:true,fuoco:true,quieta:true},{cx:-1,w:30,y:9.9,cz:0,r:4/3},null,[810,1080]); },
  q6chiusa:function(){ return tavoleDomus(false,{quieta:true,dim:[1600,1066]}); }, q6chiusa_v:function(){ return tavoleDomus(false,{quieta:true,v:{w:42,r:4/3},dim:[810,1080]}); },
  q6aperta:function(){ return tavoleDomus(true,{quieta:true,dim:[1600,1066]}); }, q6aperta_v:function(){ return tavoleDomus(true,{quieta:true,v:{w:42,r:4/3},dim:[810,1080]}); },
  q6tetti:function(){ return tavoleDomus(false,{tettiSolo:true,dim:[1600,1066]}); }, q6tetti_v:function(){ return tavoleDomus(false,{tettiSolo:true,v:{w:42,r:4/3},dim:[810,1080]}); },
  q6atrio:function(){ return tavoleDomus(true,{quieta:true,v:{cx:0,cz:4.5,w:26,y:1},dim:[1600,1066]}); }, q6atrio_v:function(){ return tavoleDomus(true,{quieta:true,v:{cx:0,cz:4.5,w:17,y:1,r:4/3},dim:[810,1080]}); },
  q7:function(){ return tavolaGrande(null,[1600,1066]); }, q7_v:function(){ return tavolaGrande({cx:-2,cz:-3,w:56,y:2},[810,1080]); },
  q8chiusa:function(){ return tavolaTramezzo({chiusa:true,dim:[1600,1066]}); }, q8chiusa_v:function(){ return tavolaTramezzo({chiusa:true,v:{w:30,r:4/3,cx:4,cz:-4},dim:[810,1080]}); },
  q8aperta:function(){ return tavolaTramezzo({dim:[1600,1066]}); }, q8aperta_v:function(){ return tavolaTramezzo({v:{w:30,r:4/3,cx:4,cz:-4},dim:[810,1080]}); },
  q8tetti:function(){ return tavolaTramezzo({tettiSolo:true,dim:[1600,1066]}); }, q8tetti_v:function(){ return tavolaTramezzo({tettiSolo:true,v:{w:30,r:4/3,cx:4,cz:-4},dim:[810,1080]}); },
  q8stalla:function(){ return tavolaTramezzo({v:{cx:6.9,cz:-5,w:13,y:1},dim:[1600,1066]}); }, q8stalla_v:function(){ return tavolaTramezzo({v:{cx:6.4,cz:-5,w:9,y:1,r:4/3},dim:[810,1080]}); },
  q9nuda:function(){ return tavolaNerva({che:'nuda',v:V9,dim:[1600,1066]}); }, q9nuda_v:function(){ return tavolaNerva({che:'nuda',v:V9V,dim:[810,1080]}); },
  q9chiusa:function(){ return tavolaNerva({che:'tutto',v:V9,dim:[1600,1066]}); }, q9chiusa_v:function(){ return tavolaNerva({che:'tutto',v:V9V,dim:[810,1080]}); },
  q9tetti:function(){ return tavolaNerva({che:'tetto',v:V9,dim:[1600,1066]}); }, q9tetti_v:function(){ return tavolaNerva({che:'tetto',v:V9V,dim:[810,1080]}); },
  q9vicino:function(){ return tavolaNerva({che:'nuda',v:V9Z,dim:[1600,1066]}); }, q9vicino_v:function(){ return tavolaNerva({che:'nuda',v:V9ZV,dim:[810,1080]}); },
  q9terra:function(){ return tavolaNerva({che:'terra',v:V9Z,dim:[1600,1066]}); }, q9terra_v:function(){ return tavolaNerva({che:'terra',v:V9ZV,dim:[810,1080]}); },
  q9piano:function(){ return tavolaNerva({che:'piano',v:V9Z,dim:[1600,1066]}); }, q9piano_v:function(){ return tavolaNerva({che:'piano',v:V9ZV,dim:[810,1080]}); },
  q10insula:function(){ return boxCasa('insula','tall'); }, q10insula_r:function(){ return boxCasa('insula','row'); },
  q10domus:function(){ return boxCasa('domus','tall'); }, q10domus_r:function(){ return boxCasa('domus','row'); }, q10domus_rv:function(){ return boxCasa('domus','rv'); },
  q10nerva:function(){ return boxCasa('nerva','tall'); }, q10nerva_r:function(){ return boxCasa('nerva','row'); }, q10nerva_rv:function(){ return boxCasa('nerva','rv'); }
}};
PL.casa={citta:citta,isolato:isolato,albero:albero,cespuglio:cespuglio,strada:strada,gente:gente,palazzo:palazzo,mettiIn:mettiIn,letto:letto,tavolo:tavolo,anfora:anfora,colonna:colonna,schiari:schiari,terra:terra};
})();
