/* «Come si abitava a Roma» (23 dicembre 2026). Tavole per l'infografica `abitare`: la domus coi tetti e senza (spaccato), il palazzo d'affitto (insula), i due palazzi del quadro dei limiti d'altezza, la casa grande con fontana e terme,
   la domus divisa dal tramezzo, le due case del Foro di Nerva, il confronto finale. Le stanze e la loro disposizione vengono SOLO dalla pianta che c'era gia' nella pagina (Vitruvio VI 3 e 5, Smith, case di Pompei):
   fauci fra due botteghe, atrio col vano aperto nel tetto (compluvio) e la vasca (impluvio), tablino, peristilio col giardino, stanze attorno. Misure, colori, arredi, persone sono uno SCHEMA (ipotesi), detto in pagina.
   Metri; la domus sta fra x -13,7 e 13,7, z -15,3 (fondo) e 15,3 (strada), girata di .5 rad verso chi guarda */
(function(){ PL.scala=.14; PL.pietra=3; PL.tegola=3; PL.malta=1.1; PL.dritto=true; var S=PL.Solidi, dado=PL.dado, V=PL.v3, PI=Math.PI, M0=function(){ return new THREE.Matrix4(); };
var TEG='#9b6150', TEG2='#8d5646', PIE='#e4dac6', MAR='#f1ebdc', LEG='#7a5533', CALCE='#e8d9bb';
function uo(G,b,x,y,z,ry,posa,o){ return PL.uomo(G,Object.assign({x:x,y:y,z:z,ry:ry,posa:posa,fine:14,alto:1.68},b,o||{})); }
var P1={veste:'#e9dcc0',capelli:'#4a3323'}, DON={veste:'#b8553d',lunga:true,nudegambe:false,maniche:true,capelli:'#3b2a1c'}, SCHI={veste:'#c8b58c',capelli:'#3a2a1f',maniche:false}, TOG={veste:'#f1ead8',lunga:true,nudegambe:false,manto:'#e6dcc4',capelli:'#6b5a48'}, BAM={veste:'#6f8a86',capelli:'#2f2218'};
function esci(G,vista,o,a,altro){ var g=new THREE.Group(); g.add(G.maglia()); (G.extra||[]).forEach(function(e){ g.add(e); }); (altro||[]).forEach(function(e){ g.add(e); }); if(a){ g.rotation.y=a; var h=new THREE.Group(); h.add(g); g=h; }
  return {gruppo:g,vista:vista,opzioni:Object.assign({nb:.05,raggio:44,sole:[-.55,.7,.6],csole:[1.16,1.03,.84],ccielo:[.62,.72,.88],isole:1.18,icielo:1.02,amb:.2,espo:1.08},o||{}),L:1600,A:1066}; }
/* muro dritto lungo x (orient 'x', fisso z) o lungo z ('z', fisso x), da a a b, buchi [{c,w,h}], colore, tipo di texture; y0 base */
function muro(G,or,f,a,b,h,gaps,col,tipo,t,y0){ t=t||.5; y0=y0||0; G.tipo=tipo==null?0:tipo; gaps=(gaps||[]).slice().sort(function(p,q){ return p.c-q.c; }); var cur=a;
  function pezzo(u0,u1,yy,hh){ if(u1-u0<.02||hh<.02) return; var c=(u0+u1)/2, l=u1-u0; if(or==='x') G.scatola(c,yy,f,l,hh,t,0,col); else G.scatola(f,yy,c,t,hh,l,0,col); }
  gaps.forEach(function(g){ if(g.c-g.w/2<a-.01||g.c+g.w/2>b+.01) return; var g0=g.c-g.w/2, g1=g.c+g.w/2; pezzo(cur,g0,y0,h); pezzo(g0,g1,y0+g.h,h-g.h); cur=g1; }); pezzo(cur,b,y0,h); G.tipo=0; }
/* colonna liscia con base e capitello semplici */
function colonna(G,x,z,h,r,col){ r=r||.3; col=col||MAR; G.tipo=0; G.scatola(x,0,z,r*2.7,.22,r*2.7,0,col); G.cilindro(x,.22,z,r,h-.5,col,12,r*.86); G.scatola(x,h-.28,z,r*2.7,.28,r*2.7,0,col); }
function letto(G,x,z,ry,col,y){ y=y||0; var c=Math.cos(ry), n=Math.sin(ry); function P(a,b){ return [x+a*c+b*n,z-a*n+b*c]; } G.tipo=6; G.scatola(x,y+.27,z,2,.13,.95,ry,LEG); [[-.93,-.41],[.93,-.41],[-.93,.41],[.93,.41]].forEach(function(q){ var u=P(q[0],q[1]); G.cilindro(u[0],y,u[1],.035,.09,LEG,8,.055); G.cilindro(u[0],y+.09,u[1],.055,.18,LEG,8,.04); }); var t=P(-1,0); G.scatola(t[0],y+.3,t[1],.06,.52,.95,ry,LEG); t=P(1,0); G.scatola(t[0],y+.3,t[1],.05,.2,.95,ry,LEG); G.tipo=0; G.scatola(x,y+.4,z,1.92,.16,.9,ry,'#d9c8a6'); t=P(.2,0); G.scatola(t[0],y+.43,t[1],1.46,.16,.97,ry,col); G.scatola(x-c*.78,y+.56,z+n*.78,.32,.13,.58,ry,'#f3ead3'); }
function tavolo(G,x,z,ry,y){ y=y||0; G.tipo=6; G.scatola(x,y+.62,z,1.2,.08,.7,ry,LEG); [[-.5,-.25],[.5,-.25],[-.5,.25],[.5,.25]].forEach(function(q){ var c=Math.cos(ry),s=Math.sin(ry); G.scatola(x+q[0]*c+q[1]*s,y,z-q[0]*s+q[1]*c,.07,.62,.07,0,LEG); }); G.tipo=0; }
function colombo(G,x,y,z,ry,chiaro){ var P=new PL.Penna(G,M0(),14), c=Math.cos(ry), n=Math.sin(ry), K=chiaro?['#ded8ca','#d3ccbd','#c9c1b1']:['#868d95','#6c7479','#9da3a8']; function p(a,b,l){ a*=1.12; b*=1.12; l*=1.12; return V(x+a*c+l*n,y+b,z-a*n+l*c); } P.ell(p(0,.135,0),[.15,.078,.076],K[0],[0,ry,.30]).ell(p(.075,.155,0),[.085,.08,.072],K[0],[0,ry,.5]); P.arto(p(.105,.18,0),p(.135,.265,0),.052,.034,K[1]); P.ell(p(.142,.285,0),[.042,.036,.034],K[1],[0,ry,0]); P.arto(p(.175,.283,0),p(.212,.274,0),.012,.004,'#5a4a42'); P.ell(p(-.045,.14,.062),[.135,.052,.022],K[2],[0,ry,.22]).ell(p(-.045,.14,-.062),[.135,.052,.022],K[2],[0,ry,.22]); P.ell(p(-.20,.085,0),[.10,.014,.042],K[1],[0,ry,.24]); [-.028,.028].forEach(function(l){ P.arto(p(.02,.08,l),p(.03,0,l),.009,.008,'#a4564a'); }); }
function tornito(G,x,y,z,pr,col,n){ var i, k, Q=[], m=pr.length; G.tipo=0; for(i=0;i<m-1;i++){ var a=pr[Math.max(0,i-1)], b=pr[i], d=pr[i+1], e=pr[Math.min(m-1,i+2)]; for(k=0;k<3;k++){ var t=k/3; Q.push([b[0]+(d[0]-b[0])*t,.5*(2*b[1]+(d[1]-a[1])*t+(2*a[1]-5*b[1]+4*d[1]-e[1])*t*t+(3*b[1]-a[1]-3*d[1]+e[1])*t*t*t)]); } } Q.push(pr[m-1]); for(i=0;i<Q.length-1;i++) G.cilindro(x,y+Q[i][0],z,Q[i][1],Q[i+1][0]-Q[i][0],col,n,Q[i+1][1]); }
function anfora(G,x,z,y){ y=y||0; tornito(G,x,y,z,[[0,.05],[.05,.095],[.14,.15],[.26,.185],[.38,.185],[.48,.15],[.55,.09],[.6,.06],[.73,.055],[.745,.085],[.79,.085]],'#b9733f',22); var P=new PL.Penna(G,M0(),6), k; for(k=-1;k<2;k+=2){ P.arto(V(x+k*.055,y+.71,z),V(x+k*.13,y+.68,z),.016,.016,'#b9733f'); P.arto(V(x+k*.13,y+.68,z),V(x+k*.135,y+.5,z),.016,.016,'#b9733f'); } }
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
/* 29 dicembre 2026: come si chiudevano le finestre (ricerca 2 dell'utente, strumenti-3d/fonti-utente/case-2; Michielin, Fores et fenestrae, 2019, vol. 1). A ROMA nessuna finestra d'insula conserva la chiusura: si ragiona con Ostia, Ercolano, Nemi e il Digesto.
   LETTO: due ante piu' spesso di una, a pannelli o di assi con traverse (Michielin, p. 221; imposte carbonizzate di Ercolano, fotografia guardata); lastre di vetro piccole, verdi-azzurre, in un telaio di legno (pp. 98-101; impronte a Ostia, insula delle Ierodule, piano terra);
   tende contro il freddo e per fare ombra (Digesto 33.7.12.16); l'inquilino mette porte e finestre di tasca sua (6.1.59). IPOTESI: ante che si aprono in dentro, quale chiusura a quale piano, vani vuoti in cima (Marziale VIII 14).
   che: vetro, chiuse, socchiuse, aperte, tenda, rotta, vuota. x,z sul filo del muro, ry il giro della parete (0 = guarda verso +z) */
var ANTE=['#7d6044','#6f5233','#8a6d4e','#75644f','#86745c','#634a32'], TELA=['#b7a684','#a8946c','#9c8069','#c2b69c'];
function ante(G,x,y,z,w,h,ry,che,R,k){ var c=Math.cos(ry), s=Math.sin(ry), tp=G.tipo, col=schiari(ANTE[Math.floor(R()*6)],k||0), f=-.17, i; function sc(a,b,yy,sx,sy,sz,g,cc){ G.scatola(x+a*c+b*s,yy,z-a*s+b*c,sx,sy,sz,ry+(g||0),cc); }
  function anta(q,t,manca){ var l=w/2-.012, ct=Math.cos(t), st=Math.sin(t); function p(u,o,yy,sx,sy,sz,cc){ sc(q*(w/2-u*ct-o*st),f-u*st+o*ct,yy,sx,sy,sz,q<0?t:-t,cc); } G.tipo=6; for(i=0;i<4;i++) if(i!==manca) p((i+.5)*l/4,0,y+.012,l/4-.006,h-.024,.026,G.tono(col,.2)); [.05,h/2-.05,h-.15].forEach(function(b){ p(l/2,.02,y+b,l-.01,.1,.022,G.tono(col,.1)); }); [.035,l-.035].forEach(function(u){ p(u,.018,y+.02,.06,h-.04,.022,G.tono(col,.1)); }); }
  if(che==='chiuse'){ anta(-1,.02); anta(1,.03); } else if(che==='socchiuse'){ var g=.5+R()*.6, d=R()<.5; anta(-1,d?g:.03); anta(1,d?.03:g); } else if(che==='aperte'){ anta(-1,1.25+R()*.25); anta(1,1.25+R()*.25); } else if(che==='rotta'){ var m=R()<.5?-1:1; anta(m,.06+R()*.5,1+Math.floor(R()*2)); }
  else if(che==='vetro'){ var nx=3, ny=Math.max(3,Math.round(h/.3)); G.tipo=11; for(i=0;i<nx;i++) for(var j=0;j<ny;j++) sc(-w/2+(i+.5)*w/nx,f-.012,y+j*h/ny,w/nx,h/ny,.012,0,schiari(['#7fa896','#8fb5a6','#75a093','#9abdae'][Math.floor(R()*4)],(k||0)*.6)); G.tipo=6; for(i=0;i<=nx;i++) sc(-w/2+i*w/nx+(i===0?.025:i===nx?-.025:0),f+.01,y,i%nx?.03:.055,h,.04,0,col); for(i=0;i<=ny;i++) sc(0,f+.01,y+i*h/ny-(i===0?0:i===ny?.055:.015),w,i%ny?.03:.055,.04,0,col); }
  else if(che==='tenda'){ var tc=schiari(TELA[Math.floor(R()*4)],k||0), n=14, v=.45+R()*.5, a0=R()<.5?-w/2:w/2-w*v, P=function(i,b){ var a=a0+w*v*i/n, o=f-.05+(i%2?.035:-.03); return [x+a*c+o*s,b,z-a*s+o*c]; }; G.tipo=0; for(i=0;i<n;i++) G.quad(P(i,y+.05+(i%3)*.015),P(i+1,y+.05+((i+1)%3)*.015),P(i+1,y+h-.05),P(i,y+h-.05),G.tono(tc,.08)); G.tipo=6; sc(0,f-.05,y+h-.06,w,.03,.03,0,col); }
  G.tipo=tp; }
/* quale chiusura: primo piano vetri o imposte, piani di mezzo imposte, ultimo piano anche tende, ante rotte e vani vuoti */
function chiusura(R,j,n){ var r=R(), t=j===1&&n>2?[['vetro',.42],['chiuse',.62],['socchiuse',.82],['aperte',1]]:j>=n-1&&n>2?[['chiuse',.27],['socchiuse',.47],['aperte',.64],['rotta',.77],['tenda',.88],['vuota',1]]:[['chiuse',.36],['socchiuse',.66],['aperte',.94],['tenda',1]]; for(var i=0;i<t.length;i++) if(r<t[i][1]) return t[i][0]; return 'vuota'; }
/* botteghe e porte chiuse da assi verticali infilate nella soglia */
function assi(G,x,y,z,w,h,col,R){ var n=Math.max(4,Math.round(w/.26)), i; G.tipo=6; for(i=0;i<n;i++) G.scatola(x-w/2+(i+.5)*w/n,y+.02,z-.22,w/n-.008,h-.02,.05,0,G.tono(col,.2)); G.scatola(x,y+h*.5,z-.18,w,.09,.05,0,col); G.tipo=0; }
function isolato(G,x,z,w,d,h,col,teg,R,mat,k){ var n=Math.max(1,Math.round((h-1)/3.1)), i, j, nf=Math.max(2,Math.floor(w/2.3)), nd=Math.floor(d/2.8), cor=mat?schiari(LIST,k):schiari('#cdbb98',k), ros=schiari(MINIO[0],k*.9), dav=schiari(TRAV,k*.5), imp=schiari('#6f5233',k), y, zf=z+d/2, R3=dado(Math.round(x*31+z*17)+7), F=[], L=[[],[]], ch=[], TP=mat?2:10, sp=.4;
  G.tipo=0; G.scatola(x,0,z,w-2.2,h-.1,d-2.2,0,'#2c221b'); G.scatola(x,h-.38,z,w+.34,.24,d+.34,0,cor);
  for(j=0;j<n;j++){ y=j?.95+j*h/n:0; if(j&&h>6){ G.scatola(x,j*h/n-.05,zf+.02,w+.06,.12,.12,0,cor); [-1,1].forEach(function(q){ G.scatola(x+q*(w/2+.01),j*h/n-.05,z,.1,.12,d,0,cor); }); }
    for(i=0;i<nf;i++){ var u=x-w/2+(i+.5)*w/nf; if(!j&&R()>.62) continue; var ww=j?.9:1.6, hh=j?1.22:2.4; if(y+hh>h-.45) hh=h-.45-y; if(hh<.5) continue; F.push({u:u-x+w/2+((i*7+j*3)%11-5)*.004,w:ww,b:y+(j?((i*5+j)%7-3)*.004:0),h:hh}); if(mat) piatta(G,u,y+hh,ww,.3,.13,zf+.012); else { G.tipo=0; G.scatola(u,y+hh,zf+.0,ww+.2,.1,.06,0,dav); }
      if(j) R(); else if(R()<.4) R(); G.tipo=0; if(j){ G.scatola(u,y-.08,zf+.03,ww+.18,.08,.16,0,dav); ante(G,u,y,zf,ww,hh,0,chiusura(R3,j,n),R3,k*.7); } else if(R3()<.45) assi(G,u,0,zf,ww,hh,imp,R3); G.tipo=0; }
    for(i=0;i<nd;i++){ var v=z-d/2+(i+.5)*d/nd; if(j&&y+1.2<h-.45) [-1,1].forEach(function(q,a){ L[a].push({u:(a?zf-v:v-z+d/2)+((i*5+j*3)%9-4)*.004,w:.8,b:y+((i+j)%5-2)*.004,h:1.2}); G.tipo=0; G.scatola(x+q*(w/2+.02),y-.08,v,.14,.08,.96,0,dav); ante(G,x+q*w/2,y,v,.8,1.2,q*PI/2,chiusura(R3,j,n),R3,k*.7); }); } }
  G.tipo=TP; G.pannello([x-w/2,zf],[x+w/2,zf],0,h,F,sp,[0,-1],col); G.pannello([x+w/2,z-d/2],[x-w/2,z-d/2],0,h,[],sp,[0,1],col); G.pannello([x-w/2,z-d/2],[x-w/2,zf],0,h,L[0],sp,[1,0],col); G.pannello([x+w/2,zf],[x+w/2,z-d/2],0,h,L[1],sp,[-1,0],col);
  if(!mat){ G.tipo=0; [-1,1].forEach(function(q){ G.scatola(x+q*(w/2+.02),0,z,.05,1.1,d+.08,0,schiari('#a4674c',k)); }); var pr=x-w/2, zo=F.filter(function(f){ return f.b<.5; }).sort(function(a,b){ return a.u-b.u; }); zo.concat([{u:w+1,w:2}]).forEach(function(f){ var e=x-w/2+f.u-f.w/2; if(e-pr>.05) G.scatola((pr+e)/2,0,zf+.02,e-pr,1.1,.05,0,schiari('#a4674c',k)); pr=x-w/2+f.u+f.w/2; }); }
  G.tipo=mat?2:0; if(w>=d) G.tetto(x,h,z,w,d,d*.2,0,teg,col,.5); else G.tetto(x,h,z,d,w,w*.2,PI/2,teg,col,.5); G.tipo=0; }
function citta(G,seme,x0,x1,z0,z1,buchi,o){ o=o||{}; var R=dado(seme), R2=dado(seme+101), z=z0, k0=o.k==null?.4:o.k, hm=o.h||[4.6,9.5]; G.tipo=1; if(!o.nosuolo) G.quad([x0-60,-.06,z0-60],[x0-60,-.06,z1+130],[x1+60,-.06,z1+130],[x1+60,-.06,z0-60],'#bcae95'); G.tipo=0;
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
  pav(XL,XR,0.3,ZF,'#cdb08c'); pav(-9,9,.6,9.3,'#d6b898',7); pav(-3.8,3.8,2.8,7.1,'#6a8f92',5); pav(-4.2,4.2,2.4,7.5,'#efe5cc'); { G.tipo=5; G.scatola(0,.04,4.95,7.2,.1,4,0,'#5c8d93'); G.tipo=7; [[0,2.83,7.8,.3],[0,7.07,7.8,.3],[-3.75,4.95,.3,3.95],[3.75,4.95,.3,3.95]].forEach(function(q){ G.scatola(q[0],.05,q[1],q[2],.19,q[3],0,'#e2d6bd'); }); G.tipo=0; }
  pav(XL,XR,-4.2,.3,'#d4b78e'); pav(-3.2,3.2,-4,.2,'#c6564a');
  pav(XL,XR,ZB,-4.2,'#d8c39f'); G.tipo=3; G.scatola(0,.02,-9.6,21,.08,6.9,0,'#6f8f4e'); G.tipo=0;
  /* muri esterni */
  muro(G,'x',ZB,XL,XR,H(4.9,true),null,ocra,0,.55);
  if(A) muro(G,'z',XR,ZB,ZF,3.5,null,ocra,0,.55); else { muro(G,'z',XR,ZB,9.6,5.0,null,ocra,0,.55); muro(G,'z',XR,9.6,ZF,4.45,null,ocra,0,.55); }
  if(A) muro(G,'z',XL,ZB,ZF,1.0,[],ocra,0,.55); else { muro(G,'z',XL,ZB,9.6,5.0,[],ocra,0,.55); muro(G,'z',XL,9.6,ZF,4.45,[],ocra,0,.55); }
  var porteF=[{c:-11.2,w:2.1,h:3.0},{c:-5.4,w:2.4,h:3.0},{c:5.4,w:2.4,h:3.0},{c:11.2,w:2.1,h:3.0},{c:0,w:4.2,h:3.4}];
  muro(G,'x',ZF,XL,XR,A?.9:4.5,A?[]:porteF,ocra,0,.55);
  /* fauci e botteghe */
  muro(G,'z',-2.35,9.5,ZF,H(4.5,false,1.4),null,rosso,0,.45); muro(G,'z',2.35,9.5,ZF,H(4.5,false,1.4),null,rosso,0,.45);
  muro(G,'z',-8.5,9.5,ZF,H(4.5,false,1.4),null,'#c9a06b',0,.4); muro(G,'z',8.5,9.5,ZF,H(4.5,false,1.4),null,'#c9a06b',0,.4);
  if(A) muro(G,'x',9.5,XL,XR,1.4,[{c:0,w:4.4,h:3.2}],rosso,0,.5); else { muro(G,'x',9.5,-9.25,9.25,6.0,[{c:0,w:4.4,h:3.2}],rosso,0,.5); muro(G,'x',9.5,XL,-9.25,4.9,null,rosso,0,.5); muro(G,'x',9.5,9.25,XR,4.9,null,rosso,0,.5); }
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
  }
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
function dolio(G,x,z){ G.tipo=0; tornito(G,x,0,z,[[0,.26],[.08,.37],[.24,.49],[.42,.53],[.6,.48],[.72,.38],[.78,.33],[.8,.38],[.87,.39]],'#a8693f',46); G.cilindro(x,.868,z,.31,.006,'#4a3527',46,.31); }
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
function fronte(H,xa,xb,zf,top,o){ var L=xb-xa, m=(xa+xb)/2, R=dado(o.seme||3), R3=dado((o.seme||3)*37+Math.round(xa*3)), vani=[], k, z=zf+.012, hf=1.35, wf=.95, b, pr=o.prof||.45;
  (o.bot||[]).forEach(function(q){ vani.push({u:q[0]-xa,w:q[1],b:0,h:q[2]}); if(o.mezza) vani.push({u:q[0]-xa,w:.9,b:q[2]+(o.mezza===true?.82:.95),h:o.mezza===true?.5:o.mezza}); }); if(o.porta!=null) vani.push({u:o.porta-xa,w:1.35,b:0,h:2.6}); (o.terra||[]).forEach(function(x){ vani.push({u:x-xa,w:.8,b:2,h:.95}); });
  for(k=1;k<=o.N;k++){ b=o.hg+(k-1)*o.hp+.92; (o.xs||[]).forEach(function(x){ vani.push({u:x-xa,w:wf,b:b,h:hf}); }); if(o.scale!=null) vani.push({u:o.scale-xa,w:.5,b:b+.25,h:.85}); }
  vani.forEach(function(v,i){ v.u+=((i*7)%11-5)*.004; if(v.b) v.b+=((i*5)%7-3)*.004; });      // vani tutti in fila perfetta mandano in errore la triangolazione, che ne chiudeva qualcuno
  H.tipo=2; H.pannello([xa,zf],[xb,zf],0,top,vani,pr,[0,-1],o.col); H.tipo=0;
  (o.bot||[]).forEach(function(q){ H.tipo=1; H.scatola(q[0],0,zf-.05,q[1]+.1,.12,.7,0,TRAV); H.scatola(q[0],q[2],zf-.1,q[1]+.5,.2,.28,0,TRAV); ghiera(H,q[0],q[2]+.2,q[1]+.3,q[1]>2.9?.3:.2,.36,z); if(o.mezza) ante(H,q[0],q[2]+(o.mezza===true?.82:.95),zf,.9,o.mezza===true?.5:o.mezza,0,['chiuse','aperte','socchiuse'][Math.floor(R3()*3)],R3,0); });
  (o.terra||[]).forEach(function(x){ piatta(H,x,2.95,.8,.36,.12,z); });
  for(k=1;k<=o.N;k++){ b=o.hg+(k-1)*o.hp+.92; (o.xs||[]).forEach(function(x){ piatta(H,x,b+hf,wf,.42,.16,z); H.tipo=0; H.scatola(x,b-.09,zf+.04,wf+.2,.09,.2,0,TRAV); var r=R(); H.tipo=6;
      ante(H,x,b,zf,wf,hf,0,chiusura(R3,k,o.N+1),R3,0); H.tipo=0; });
    if(o.scale!=null) piatta(H,o.scale,b+1.1,.5,.32,.1,z); }
  /* i ricorsi rossi che segnano i piani, la cornice in cima */
  H.tipo=0; for(k=0;k<o.N;k++) H.scatola(m,o.hg+k*o.hp-.08,zf+.03,L+.06,.13,.13,0,LIST); H.scatola(m,top-.5,zf+.05,L+.1,.14,.18,0,LIST); H.scatola(m,top-.36,zf+.09,L+.18,.22,.26,0,LIST);
  if(o.porta!=null){ var x=o.porta, i; H.tipo=0; [-1,1].forEach(function(q){ H.scatola(x+q*.92,0,zf+.07,.32,2.75,.2,0,LIST); H.scatola(x+q*.92,2.75,zf+.09,.42,.14,.26,0,TRAV); }); H.scatola(x,2.89,zf+.09,2.4,.2,.26,0,LIST);
    H.tri([x-1.3,3.09,zf+.22],[x+1.3,3.09,zf+.22],[x,3.72,zf+.22],LIST).quad([x-1.38,3.09,zf+.3],[x,3.8,zf+.3],[x,3.8,zf],[x-1.38,3.09,zf],MINIO[1]).quad([x,3.8,zf+.3],[x+1.38,3.09,zf+.3],[x+1.38,3.09,zf],[x,3.8,zf],MINIO[0]);
    if(o.gradini!==false){ H.tipo=1; for(i=0;i<8;i++) H.scatola(x,0,zf-.55-i*.3,1.33,(i+1)*.19,.3,0,TRAV); H.tipo=0; } }
  if(o.balcone){ var yb=o.hg+(o.by-1)*o.hp, x0=o.bx[0], x1=o.bx[1], l=x1-x0, c=(x0+x1)/2, n, j;
    if(o.balcone==='legno'){ H.tipo=6; H.scatola(c,yb-.02,zf+.45,l,.12,.9,0,LEG); n=Math.round(l/.55); for(j=0;j<=n;j++) H.scatola(x0+.04+j*(l-.08)/n,yb+.1,zf+.86,.06,.85,.06,0,LEG); H.scatola(c,yb+.92,zf+.86,l,.08,.1,0,LEG); n=Math.max(2,Math.round(l/2)); for(j=0;j<=n;j++) H.scatola(x0+.12+j*(l-.24)/n,yb-.2,zf+.42,.15,.18,.84,0,LEG); var tu=x0+l*.62, tw=1.15, nt=46, mt=9, Q=function(i,m){ var u=i/nt, w=m/mt, x=tu+tw*(u-.5)*(1-.10*w)+tw*.5, f=.018+.075*w, z=Math.sin(u*19+1.2*w)*.55+Math.sin(u*41+2.1+w*2)*.28+Math.sin(u*9.5+.7)*.45, giu=1.02-(1.36+.10*Math.sin(u*5.2+.4)+.05*Math.sin(u*17))*w; return [x+Math.sin(u*23+w*3)*.012*w,yb+giu,zf+.955+f*z*(w>.12?1:.25)]; }, m; H.tipo=0; for(j=0;j<nt;j++) for(m=0;m<mt;m++) H.quad(Q(j,m+1),Q(j+1,m+1),Q(j+1,m),Q(j,m),'#c8b48e'); for(j=0;j<nt;j++) H.quad(Q(j,0),Q(j+1,0),[Q(j+1,0)[0],yb+1.0,zf+.80],[Q(j,0)[0],yb+1.0,zf+.80],'#c8b48e'); }
    else { H.tipo=0; H.scatola(c,yb-.1,zf+.45,l,.2,.9,0,LIST); H.scatola(c,yb+.1,zf+.84,l,.85,.12,0,o.col); H.scatola(c,yb+.95,zf+.84,l+.06,.08,.2,0,TRAV); n=Math.max(2,Math.round(l/2.2)); for(j=0;j<=n;j++) H.scatola(x0+.15+j*(l-.3)/n,yb-.5,zf+.36,.26,.4,.72,0,TRAV); for(j=0;j<n;j++){ var u=x0+.15+(j+.5)*(l-.3)/n; ghiera(H,u,yb-.48,(l-.3)/n-.3,.16,.18,zf+.7); } }
    H.tipo=0; }
  (o.tende||[]).forEach(function(q){ H.tipo=0; H.quad([q[0]-q[1]/2,q[3]||2.95,zf+.06],[q[0]-q[1]/2,(q[3]||2.95)-.6,zf+1.35],[q[0]+q[1]/2,(q[3]||2.95)-.6,zf+1.35],[q[0]+q[1]/2,q[3]||2.95,zf+.06],q[2]); H.tipo=6; [-1,1].forEach(function(s){ H.scatola(q[0]+s*(q[1]/2-.04),0,zf+1.32,.06,(q[3]||2.95)-.6,.06,0,LEG); }); H.tipo=0; }); }
function facciataInsula(H,N){ fronte(H,X0-.25,XT+.25,ZF2+.45,HG+N*HP,{hg:HG,hp:HP,N:N,xs:[-6.3,-4.4,-2.5,.6,2.5,4.4],bot:[[-6.1,2.4,2.6],[-3,2.4,2.6],[1,2.4,2.6],[4.1,2.4,2.6]],mezza:1.15,porta:7.75,gradini:false,scale:7.75,col:MAT_R,balcone:'legno',by:2,bx:[-7.2,-1.6],seme:23}); }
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
  /* 29 dicembre 2026: i solai sono travi fitte, tavolato e pavimento (Vitruvio II 8, 17: contignationibus crebris coaxatae; Packer 1971, p. 132: contignatio in una stanza di Diana), non lastre piene. Passo e sezione delle travi sono uno schema. x, z centro; w, d misure; yy piano di calpestio */
  function solaio(x,yy,z,w,d){ var i, m=Math.max(2,Math.round(w/.52)), ps=(w-.18)/(m-1); H.tipo=7; H.scatola(x,yy-.075,z,w,.075,d,0,'#b58a6b'); H.tipo=6; H.scatola(x,yy-.12,z,w,.045,d-.02,0,'#8f6a42'); for(i=0;i<m;i++) H.scatola(x-w/2+.09+i*ps,yy-.32,z+.02,.16,.2,d-.06,0,H.tono('#84603a',.22)); H.tipo=0; }
  for(k=0;k<=N;k++){ var yy=k===0?HG:Y[k+1]; H.tipo=0; var cs=k===0?'#b79f7c':'#c4ab84'; solaio((X0+X1+.2)/2+.05,yy,0,X1+.2-X0-.1,2*ZF2-.3);
    if(k===0){ solaio(6.85,yy,3.425,1.3,2.85); solaio(8.25,yy,2.6,1.5,4.5); solaio(7.6,yy,-3.6,2.8,2.5); }      // il solaio del primo piano, aperto sopra la scala che sale dalla strada
    else { solaio(7.6,yy,-1.55,2.8,6.6); solaio(6.5,yy,3.3,.6,3.1); } }      // ai piani di sopra il vano della scala resta aperto: solo il pianerottolo a sinistra
  H.scatola((X0+XT)/2,top-.3,ZF2-.04,XT-X0,.3,.12,0,'#c9b48b');      // 25 dicembre 2026: la soletta sotto il tetto era larga solo fino a X1 e sporgeva dalla falda (l'utente: «la striscia bianca che arriva fino ad un certo punto»); resta il solaio di sopra, dentro i muri
  /* il vano sotto il cornicione davanti ai piani alti: soglie */
  /* 29 dicembre 2026: tolte le soglie davanti ai piani: la fronte e' tagliata via per intero e del solaio si vede la sezione, con le teste delle travi */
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
  forno(H,-6.2,-3.7); bancone(H,-6.45,4.3,1.9,0); H.tipo=0; for(i=0;i<3;i++) H.scatola(-6.8+i*.55,0,2.9,.45,.35,.35,0,'#e9dfc9'); anfora(H,-7.2,-1.4); 
  mensola(H,3.2,-4.5,4.2); dolio(H,.7,1.6); dolio(H,1.9,1.6); dolio(H,3.1,1.6); bancone(H,.5,4.3,1.9,0); bancone(H,1.1,3.15,1.5,PI/2);
  /* mezzanino: un letto e una cassa per bottega */
  function dorme(x,z,ry,col,cap,lato){ var nx=30, nz=22, a, b; uo(H,{veste:'#d8cbb0',capelli:cap},x+.80,ym+.315,z,0,'fermo',{giu:PI/2-.115,alto:1.62,ritocca:{L:0,H:.92,C:10,Bd:[-3,5,4],Bs:[-3,5,4],Gd:[1,2,2],Gs:[0,2,2]}});
    function h(i,j){ var A=i/nx, B=j/nz*2-1, m=A<.2?1:A<.45?1-.1*(A-.2)/.25:A<.8?.9-.3*(A-.45)/.35:A<.93?.6+.45*(A-.8)/.13:1.05-9*(A-.93); return [x-.36+A*1.32,ym+.352+(Math.abs(B)>.97?-.15:0)+.245*m*Math.exp(-Math.pow(Math.abs(B)/.6,3.2))+.009*Math.sin(A*21+B*6+x)+.007*Math.sin(B*15-A*9),z+B*.5]; }
    H.tipo=0; for(a=0;a<nx;a++) for(b=0;b<nz;b++) H.quad(h(a,b),h(a,b+1),h(a+1,b+1),h(a+1,b),col); }
  letto(H,-5.0,.66,0,'#a4503c',ym-.24); dorme(-5.0,.66,0,'#b8604a','#3a2a1f'); letto(H,2.5,.66,0,'#3f6e6a',ym-.24); dorme(2.5,.66,0,'#4f807b','#5a3d28'); H.tipo=6; H.scatola(-1.9,ym,.5,.8,.5,.6,0,'#6b4a2c'); H.scatola(.1,ym,.5,.8,.5,.6,0,'#6b4a2c'); H.tipo=0;
  /* piani alti: due alloggi per piano con letti, tavolo, anfore; i piu' alti hanno meno cose */
  for(k=1;k<=N;k++){ var yf=HG+(k-1)*HP, ric=N+1-k;
    letto(H,-5.6,-3.4,0,['#8a3f33','#3f6e6a','#b88a3c','#6b4a77'][k-1],yf); tavolo(H,-3.2,.5,0,yf); anfora(H,-7.1,1.8,yf); if(ric>1) anfora(H,-2,-4.4,yf);
    letto(H,2.8,-3.6,0,['#3f6e6a','#8a3f33','#6b4a77','#b88a3c'][k-1],yf); tavolo(H,3.6,.8,0,yf); anfora(H,5.2,-4,yf); if(k%2) anfora(H,.5,-4.4,yf);
    /* il braciere */ H.tipo=0; H.scatola(.7,yf,.2,.6,.35,.6,0,'#5b4a3d'); H.scatola(.7,yf+.35,.2,.5,.05,.5,0,'#d4631f'); }
  /* interni: parete di fondo intonacata con zoccolo, stuoie, mensole coi vasi, casse, panni stesi alle finestre; pane e tegami sui banchi */
  for(k=1;k<=N;k++){ var yq=HG+(k-1)*HP, zf=ZB2+.62, cz=['#a4503c','#6f8f7a','#b88a3c','#8a7a62'][k-1], c1=['#eddcb4','#e6d3a8','#dfcba0','#d6c39a'][k-1]; H.tipo=7; [[X0+.6,-1.25],[-.75,X1-.25]].forEach(function(q){ var w=q[1]-q[0], c=(q[0]+q[1])/2; H.scatola(c,yq,zf,w,.85,.05,0,cz); H.scatola(c,yq+.85,zf,w,.06,.06,0,'#f4ead0'); H.scatola(c,yq+2.4,zf,w,HP-2.8,.05,0,c1); }); H.tipo=0;
    H.scatola(3.4,yq+.005,1.4,2.6,.03,1.7,0,['#a4503c','#5f7f78','#b88a3c','#8a7a62'][k-1]); H.scatola(3.4,yq+.03,1.4,2.2,.015,1.3,0,'#e6d3a8'); H.tipo=6; H.scatola(-6.9,yq,1.1,.9,.55,.6,0,'#6b4a2c'); H.scatola(4.9,yq,-1.2,.6,.5,1,0,'#6b4a2c'); H.tipo=0; H.cilindro(-3.4,yq+.7,.5,.13,.12,'#b9733f',22,.16); H.cilindro(3.42,yq+.7,.86,.09,.16,'#b98253',18,.065); [[3.14,.66],[3.72,.98],[4.02,.64]].forEach(function(q){ H.cilindro(q[0],yq+.7,q[1],.05,.05,'#c9a265',18,.085); }); }
  H.scatola(-7.2,HG+HP+1.7,ZF2-.25,.02,.02,.02,0,LEG); [[-6.7,'#e9dcc0'],[-6,'#b8553d'],[-5.2,'#e6d3a8'],[-4.5,'#6f8a86']].forEach(function(q){ H.quad([q[0]-.28,HG+HP*3+2.35,ZF2-.45],[q[0]-.28,HG+HP*3+1.25,ZF2-.42],[q[0]+.28,HG+HP*3+1.25,ZF2-.48],[q[0]+.28,HG+HP*3+2.35,ZF2-.45],q[1]); }); H.tipo=6; H.scatola(-5.6,HG+HP*3+2.34,ZF2-.45,3.6,.03,.03,0,LEG); H.tipo=0;
  var Pn=new PL.Penna(H,M0(),10); for(i=0;i<9;i++) Pn.ell(V(-7.15+i*.17,1.2,4.3+(i%2)*.36-.18),[.19,.09,.19],H.tono('#c98a45',.2)); for(i=0;i<4;i++) H.cilindro(-.15+i*.42,1.1,4.3,.17,.14,'#b9733f',22,.2);
  /* persone: una per piano, a posti diversi */
  uo(H,SCHI,-6.2,0,-1.3,PI/2,'passo1',{alto:1.7}); uo(H,DON,2.2,0,.2,-PI/2,'porta',{alto:1.6});
  uo(H,DON,-3.6,HG,1.3,-1,'fermo',{alto:1.6}); uo(H,BAM,-1.9,HG,2.6,.4,'corre',{alto:1.1}); uo(H,SCHI,3,HG,-.8,PI/2+.4,'parla',{alto:1.7});
  uo(H,TOG,-5.8,HG+HP,-1.6,-1,'parla',{alto:1.72}); uo(H,DON,2,HG+HP,-1,.6,'passo1',{alto:1.6}); if(!o.fuoco) uo(H,P1,-2.8,HG+2*HP,-.7,PI/2,'siede',{alto:1.7}); uo(H,SCHI,3.6,HG+2*HP,.2,-1.4,'fermo',{alto:1.7}); if(N>3) uo(H,BAM,-4.4,HG+3*HP,.8,-.4,'fermo',{alto:1.1});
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
      var Pd=new PL.Penna(H,M0(),8); [[-5.6,top+ht+.13,-.2,.4],[-3.9,top+ht+.13,.1,-.3],[1.4,top+ht+.13,0,1],[4.2,top+ht+.13,.2,.2],[-2.2,top-.1,ZF2+.62,0]].forEach(function(q){ colombo(H,q[0],q[1]+.03,q[2],q[3],q[0]<-4?1:q[0]>4?1:0); }); }
    else { H.tipo=2; H.tetto(.75,top,0,XT-X0+.6,2*ZF2+1,ht,0,TEG,mat,.5); }
    H.tipo=0; var lc=o.tetto==='aperto'?XT-X0+1:XT-X0+1.6; H.scatola((X0+XT)/2,top+ht-.04,0,lc,.2,.32,0,TEG2); }
  return top; }
/* la soffitta: sotto le tegole */
function soffitta(H){ var N=4, top=HG+N*HP; var yf=top-HP; }
var VI={cx:8,cz:0,w:41,el:13,y:9.2}, RI=.28;
var CQ1V={cx:1,cz:-1,w:60,el:22,y:5.5,r:4/3}, VQ3={cx:1.6,cz:0,w:24,el:14,y:15.8}, VQ3V={cx:.8,cz:0,w:19,el:14,y:13.5,r:4/3};
var VQ={cx:1.6,cz:0,w:36.5,el:14,y:10.1}, VQV={cx:.8,cz:0,w:22.5,el:14,y:10.3}, VQZ={cx:-1.8,cz:0,w:15.5,el:14,y:2.9}, VQZV={cx:-1.8,cz:0,w:10.5,el:14,y:3.9};
function suoloInsula(G){ }
function tavolaInsula(o,v,op,dim){ var G=new S(); mettiIn(G,function(H){ insula(H,o); },0,0,1); if(!(o&&o.solo)) vicinoInsula(G,o&&o.quieta); if(dim&&dim[1]>dim[0]&&!(o&&o.solo)) citta(G,91,-70,80,-150,-96,[],o&&o.quieta?{h:[4.4,7.4],k:.5,nosuolo:true}:{h:[7,15],nosuolo:true}); var r=esci(G,Object.assign({},VI,v||{}),Object.assign({raggio:36,amb:.6,sole:[-.3,.5,.85],isole:1.28,icielo:.75,espo:1.04},op||{}),RI); if(dim){ r.L=dim[0]; r.A=dim[1]; } return r; }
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
  else { zatt(.4,0,24,25); G.tipo=3; G.scatola(.4,0,0,23.4,.04,24.4,0,'#b3a56f'); G.tipo=0; mettiIn(G,function(H){ casaGrande(H,'tutto',true); },-28.4,8.9,1); pozzo(G,-6.2,-6.7); orto(G,9.6,5.4,4.6,7); muretto(G,-11,-11.6,-11,4,.9,3); albero(G,-9.2,-10,3.6,'#7f9650',260); pecore(G,-10.4,8.4,3); v={cx:0,cz:0,w:40,el:30,y:2.7,ww:40,yy:2.6,t:{cx:0,cz:0,w:22,el:36,y:3}}; }
  if(formato==='row'||formato==='rv'){ var gg=che==='domus'?[[-7,21.5,SCHI,1.3],[5,21,TOG,-1.4],[9,21.8,DON,-1.2]]:che==='nerva'?[[-9.9,-1.6,DON,1.2],[6.8,10.8,SCHI,-2.4]]:[]; gg.forEach(function(q,i){ uo(G,q[2],q[0],0,q[1]-(che==='domus'?5.2:0),q[3],i?'passo1':'parla',{alto:1.7}); }); }      // 24 dicembre 2026: qualcuno davanti alla casa (schema)
  var vv=formato==='row'||formato==='rv'?{cx:v.cx,cz:v.cz,w:v.ww,el:v.el,y:v.yy}:(v.t||{cx:v.cx,cz:v.cz,w:v.w,el:v.el,y:v.y});
  var r=esci(G,vv,{raggio:48,amb:.5,sole:[-.45,.62,.66],isole:1.25,icielo:.85,espo:1.05,ombraterra:formato==='row'?0:.3},.38); if(formato==='row'){ r.L=1400; r.A=800; } else if(formato==='rv'){ r.L=1000; r.A=760; } else { r.L=640; r.A=1100; } return r; }

/* ---------- quadro 4: i due palazzi del limite d'altezza. Un piede romano misura circa 29,6 cm: 70 piedi = 20,7 m, 60 piedi = 17,8 m. La pertica a fasce misura dieci piedi per fascia.
   25 dicembre 2026: di mattoni come il palazzo degli altri quadri, uno rosso bruno e uno giallo (Calza 1923, si veda «fronte») ---------- */
function palazzo(H,h,col,o){ o=o||{}; var w=13.2, d=9.6, hg=5.2, hp=3.0, N=Math.floor((h-hg-.2)/hp), xs=[-5.3,-3.7,-.95,.95,3.7,5.3], bot=[[-4.7,2.3,2.75],[-1.5,2.3,2.75],[1.7,2.3,2.75]], T=['#b8553d','#d9b56a','#7d8f7a'];
  H.tipo=0; H.scatola(0,0,0,w-2,h-.1,d-2,0,'#2c221b');
  fronte(H,-w/2,w/2,d/2,h,{hg:hg,hp:hp,N:N,xs:xs,bot:bot,mezza:true,porta:4.95,col:col,balcone:o.balcone||'legno',by:2,bx:o.balcone==='muro'?[-w/2+.1,w/2-.1]:[-6.2,-.2],seme:o.seme||5});
  [-1,1].forEach(function(q){ giraIn(H,function(F){ fronte(F,-d/2,d/2,0,h,{hg:hg,hp:hp,N:N,xs:[-3,0,3],terra:[-2.6,0,2.6],col:col,seme:9+q}); },q*w/2,0,q*PI/2); });
  H.tipo=2; H.pannello([w/2,-d/2],[-w/2,-d/2],0,h,[],.42,[0,1],col); H.tipo=0;
  bot.forEach(function(q,k){ var x=q[0]-.25, z=d/2-.75, m=k+(o.t?3:0), i; bancone(H,x,z,1.5,0); H.tipo=0;
    if(m===0||m===4){ anfora(H,x-.35,z,1.1); if(m===0) anfora(H,x+.35,z-.05,1.1); else H.cilindro(x+.3,1.1,z,.2,.2,'#a8643a',16,.26); }
    else if(m===1){ var Pp=new PL.Penna(H,M0(),10); for(i=0;i<8;i++) Pp.ell(V(x-.54+(i%4)*.36,1.17,z-.16+Math.floor(i/4)*.32),[.155,.085,.145],['#b98247','#a9713a','#c48d52'][i%3]); }
    else if(m===2){ for(i=0;i<4;i++) H.cilindro(x-.54+i*.36,1.1,z,.1,.13+(i%2)*.08,['#a8643a','#8c5230','#b9733f'][i%3],16,.16); }
    else if(m===3){ ['#8c3b2e','#d8ccb0','#3f6e6a','#c9a24e'].forEach(function(t,j){ H.scatola(x-.45+(j%3)*.42,1.1+(j>2?.17:0),z,.36,.17,.46,0,t); }); }
    else { [[-.4,'#7d9a4a'],[.05,'#b8553d'],[.48,'#d1a13f']].forEach(function(t){ H.cilindro(x+t[0],1.1,z,.15,.16,'#b08a55',14,.2); var P5=new PL.Penna(H,M0(),7); for(i=0;i<6;i++) P5.ell(V(x+t[0]+Math.cos(i*1.05)*.1,1.28,z+Math.sin(i*1.05)*.1),[.06,.055,.06],t[1]); }); } H.tipo=0; });
  H.tipo=2; H.tetto(0,h+.04,0,w,d,1.7,0,TEG,col,.55); H.tipo=0; H.scatola(0,h+1.66,0,w+1.1,.18,.32,0,TEG2); }
function pertica(H,x,z,fasce){ H.tipo=0; for(var i=0;i<fasce;i++) H.scatola(x,i*2.96,z,.28,2.96,.28,0,i%2?'#efe6d0':'#8c2f4a'); H.scatola(x,fasce*2.96,z,.42,.14,.42,0,'#c79a3c'); }
function tavolaAltezze(v,dim){ var G=new S(); citta(G,73,-150,150,-330,2,[[-21,21,-11,60]],{h:[6.5,13.5],aria:true}); strada(G,7,14.6,-110,110); strada(G,15.3,120,-140,140);
  mettiIn(G,function(H){ palazzo(H,20.72,MAT_R,{balcone:'legno',seme:5,t:0}); },-10.6,0,1); mettiIn(G,function(H){ palazzo(H,17.76,MAT_G,{balcone:'muro',seme:12,t:2}); },10.6,0,1);
  G.tipo=0; for(var xd=-17;xd<18;xd+=1.5){ [[20.6,'#b3123f'],[17.64,'#f0a818']].forEach(function(q){ G.tipo=12; G.scatola(xd,q[0]-.05,5.86,1.02,.34,.06,0,'#fff3d6'); G.scatola(xd,q[0]+.01,5.95,.92,.22,.08,0,q[1]); G.tipo=0; }); }
  pertica(G,-18.1,5.4,7); pertica(G,3.2,5.4,6); uo(G,TOG,-19.6,0,8.2,.6,'fermo',{alto:1.72}); uo(G,SCHI,19,0,7.6,-1.3,'fermo',{alto:1.72}); uo(G,DON,-1.4,0,6.4,-.4,'fermo',{alto:1.6}); albero(G,-34,-12,6); albero(G,34,-10,5); anfora(G,1.6,6.2);
  return fin(esci(G,Object.assign({cx:0,cz:0,w:52,el:7,y:9.6},v||{}),{raggio:52,amb:.5,sole:[-.35,.6,.8],isole:1.25,icielo:.8,espo:1.04},.32),dim); }
/* ---------- quadro 7: una casa grande come una città. Solo fontane e terme, come dicono Olimpiodoro e Fozio; la forma e' uno schema ---------- */
function fontana(H,x,z,r){ H.tipo=1; H.cilindro(x,0,z,r,.8,'#cfc3ac',16,r); H.tipo=5; H.cilindro(x,.8,z,r-.35,.06,'#5c8d93',16,r-.35); H.tipo=1; H.cilindro(x,0,z,.6,2.6,'#d6c9b1',10,.4); H.cilindro(x,2.6,z,1.3,.3,'#d6c9b1',12,1.1); H.tipo=5; H.cilindro(x,2.9,z,1.0,.05,'#5c8d93',12,1.0); H.tipo=0; var P=new PL.Penna(H,M0(),7); for(var i=0;i<8;i++){ var a=i/8*2*PI; for(var k=0;k<6;k++){ var A1=k/6, A2=(k+1)/6, Y=function(t){ return 2.95+1.1*t-3.15*t*t; }, D=function(t){ return .85+(r-1.35)*t; }; P.arto(V(x+Math.cos(a)*D(A1),Y(A1),z+Math.sin(a)*D(A1)),V(x+Math.cos(a)*D(A2),Y(A2),z+Math.sin(a)*D(A2)),.022+.01*A1,.022+.01*A2,'#eef5f5',true); } } P.arto(V(x,2.9,z),V(x,3.9,z),.05,.03,'#eef5f5',true); P.ell(V(x,3.95,z),[.09,.13,.09],'#f4f9f9'); }
function terme(H,x,z){ var br='#b9704e', ca='#cdbba0'; H.tipo=2; H.scatola(x,0,z,24,7.6,14,0,br); H.scatola(x-8,7.6,z,8,2.4,14,0,br); H.tipo=7; var P=new PL.Penna(H,M0(),14); H.tipo=2; H.cilindro(x+3,7.6,z,6.6,2.2,br,28,6.6); H.tipo=7; P.ell(V(x+3,9.8,z),[6.6,4.4,6.6],'#c8b79a'); H.scatola(x+3,14.1,z,1.6,.5,1.6,0,'#a89a82'); H.tipo=2; H.cilindro(x+12,0,z,4.2,7,br,24,4.2); H.tipo=7; P.ell(V(x+12,7,z),[4.2,2.8,4.2],'#c8b79a'); H.tipo=4; H.tetto(x-8,10,z,8,14,1.8,PI/2,TEG,br,.4); H.tipo=0;
  [0,2.6,5.2,7.8].forEach(function(q){ var X=x-3+q, k; H.tipo=11; H.scatola(X,2.6,z+7.02,1.9,3.3,.08,0,'#5f7f78'); H.tipo=6; for(k=-1;k<2;k++) H.scatola(X+k*.92,2.6,z+7.08,.11,3.3,.12,0,LEG); for(k=0;k<4;k++) H.scatola(X,2.6+k*1.07,z+7.08,1.95,.1,.12,0,LEG); H.tipo=0; }); H.tipo=6; H.scatola(x-9,0,z+7.1,3,3.5,.2,0,LEG); H.tipo=0; for(var i=-2;i<=2;i++){ H.cilindro(x-9+i*1.5,0,z+8.6,.28,4.6,MAR,10,.24); } H.scatola(x-9,4.6,z+8.6,8.2,.4,.9,0,PIE); H.tipo=4; H.tetto(x-9,5,z+8.2,8.2,2.4,.8,0,TEG,PIE,.2); H.tipo=0; }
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
/* ---------- quadro 9: le due case del Foro di Nerva a meta' del IX secolo. Metri; x = verso sud-ovest, z = verso nord-ovest, origine nel mezzo del foro: si guarda da nord-ovest, col muro del foro sul fondo (z -21); fonti e ipotesi stanno sopra casaGrande ---------- */
var V9={cx:21,cz:0,w:50,el:24,y:8.4}, V9V={cx:21.3,cz:0,w:31,el:24,y:11,r:4/3}, V9Z={cx:25.5,cz:0,w:24,el:24,y:11.5}, V9ZV={cx:25,cz:0,w:15,el:24,y:11.5,r:4/3};
var BLO='#b3a78f', BLO2='#a99c84', CUR='#a67c5f', HT=2.85, HA=3.2;
function lastra(H,q,y0,y1,col){ H.quad([q[0][0],y1,q[0][1]],[q[3][0],y1,q[3][1]],[q[2][0],y1,q[2][1]],[q[1][0],y1,q[1][1]],col); for(var i=0;i<4;i++){ var a=q[i], b=q[(i+1)%4]; H.quad([a[0],y0,a[1]],[a[0],y1,a[1]],[b[0],y1,b[1]],[b[0],y0,b[1]],col); } }
function via2(P,Q,d){ var x=Q[0]-P[0], z=Q[1]-P[1], l=Math.hypot(x,z); return [P[0]+x/l*d,P[1]+z/l*d]; }
/* ---- 25 dicembre 2026, rifinitura del quadro del Foro di Nerva (l'utente: «Rifinisci un po' Nerva»): blocchi di peperino di reimpiego a corsi, archi coi conci, file di coppi sui tetti, orti e stazzo recintati. Le forme delle case non cambiano ---- */
var PEP=['#8d877a','#9b9486','#827c71','#a69d8b','#777269','#b0a58f'];
/* i blocchi sulla faccia di fuori del muro P-Q (c = un punto dentro la casa); vani come in muroP */
function blocchi(H,P,Q,y0,y1,vani,c,seme,pal){ pal=pal||PEP; var x=Q[0]-P[0], z=Q[1]-P[1], l=Math.hypot(x,z), t=[x/l,z/l], n=[-t[1],t[0]], R=dado(seme||Math.round(P[0]*7+P[1]*13+l)+5), ry=Math.atan2(-t[1],t[0]), y; if((c[0]-P[0])*n[0]+(c[1]-P[1])*n[1]>0) n=[-n[0],-n[1]];
  function pos(u,o){ return [P[0]+t[0]*u+n[0]*o,P[1]+t[1]*u+n[1]*o]; } H.tipo=0;
  for(y=y0;y<y1-.05;){ var h=Math.min(y1-y,.3+R()*.14), u=-R()*.5; while(u<l){ var w=.42+R()*.62, pezzi=[[Math.max(0,u),Math.min(l,u+w)]]; u+=w;
        (vani||[]).forEach(function(v){ var r=v.arco?v.w/2:0, cy=v.b+v.h-r, ym=y+h/2, half=v.w/2; if(y>v.b+v.h+(r?.24:0)||y+h<v.b) return; if(r&&ym>cy){ var d=ym-cy; half=d<r+.24?Math.sqrt((r+.24)*(r+.24)-d*d):0; } else if(r) half=v.w/2+.02; if(!half) return;
          var out=[]; pezzi.forEach(function(q){ if(q[1]<=v.u-half||q[0]>=v.u+half) return out.push(q); if(q[0]<v.u-half) out.push([q[0],v.u-half]); if(q[1]>v.u+half) out.push([v.u+half,q[1]]); }); pezzi=out; });
        var col=pal[Math.floor(R()*pal.length)]; pezzi.forEach(function(q){ if(q[1]-q[0]<.1) return; var p=pos((q[0]+q[1])/2,.015); H.tipo=7; H.scatola(p[0],y+.015,p[1],q[1]-q[0]-.035,h-.035,.05+R()*.025,ry,H.tono(col,.12)); H.tipo=0; }); }
    y+=h; }
  (vani||[]).forEach(function(v){ if(!v.arco||v.b+v.h>y1+.01) return; var r=v.w/2, cy=v.b+v.h-r, i, N=9;
    for(i=0;i<N;i++){ var a=Math.PI*i/N+.012, b=Math.PI*(i+1)/N-.012, col=H.tono(i%2?'#6f695e':'#c2b79d',.08), A=function(an,rr,o){ var p=pos(v.u-rr*Math.cos(an),o); return [p[0],cy+rr*Math.sin(an),p[1]]; };
      H.quad(A(a,r,.075),A(a,r+.27,.075),A(b,r+.27,.075),A(b,r,.075),col).quad(A(a,r,-.05),A(a,r,.075),A(b,r,.075),A(b,r,-.05),col).quad(A(a,r+.27,.075),A(a,r+.27,.0),A(b,r+.27,.0),A(b,r+.27,.075),col); }
    [-1,1].forEach(function(k){ var p=pos(v.u+k*(r+.11),.05); H.scatola(p[0],cy-.16,p[1],.3,.17,.12,ry,'#c9bfa6'); p=pos(v.u+k*(r+.06),.03); for(var yy=v.b;yy<cy-.2;yy+=.46) H.scatola(p[0],yy+.01,p[1],.16+(Math.round(yy*2)%2)*.1,.43,.09,ry,H.tono('#aba28f',.14)); }); }); }
function muroB(H,P,Q,y0,y1,vani,t,col,tipo,c,pal){ muroP(H,P,Q,y0,y1,vani,t,col,tipo,c); blocchi(H,P,Q,y0,y1,vani,c,0,pal); }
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
/* 29 dicembre 2026, le due case RIFATTE sulla pianta di scavo con la scala giusta (Santangeli Valenzani 1997, fig. 2; pianta 2004), riportata sul muro di fondo del foro: scarto dai resti di OpenStreetMap circa 1 m.
   LETTO (Santangeli Valenzani 1997, pp. 64-65; Companion 2026, pp. 739-740): meta' del IX secolo; casa grande larga 10,30 m dentro e lunga circa 19, addossata al muro del foro; pianterreno di blocchi di peperino alto 2,60 m; piano di sopra di mattoni
   recuperati a corsi irregolari; soglia di 1,05 m a destra piu' un vano chiuso da assi; scala di LEGNO a sinistra, di cui restano le buche dei pali; terra battuta; base di lastre quadrate di terracotta, 1 x 1,75 m, nell'angolo; un palo di 30 cm a 3,20 m
   dal muro e 1,30 dalla facciata; rientranza di 1,5 x 8 m a destra col pozzo nero e sopra la latrina; stalle e magazzini, forse, nel corpo lungo contro il muro del foro. Casa piccola: 17 x 9 m, blocchi piu' piccoli e mattoni, una finestrella larga 0,60 a
   2,50 m da terra, scala di pezzi di marmo (due gradini verso il muro, pianerottolo, poi lungo il muro), cortile chiuso da frammenti di marmo a secco con una soglia di 2,50 m a circa 4 m dalla strada, capanna addossata fuori.
   Il PORTICO di quattro archi non c'e': fu aggiunto negli ultimi decenni del IX secolo.
   IPOTESI: forma e verso della scala di legno, altezza del piano di sopra e del tetto (gronda 6 m, colmo 8,3: ricostruzione di Meneghini), scandole di legno (Santangeli Valenzani 2004; Dey 2021), finestre, pali in due file (una passa per quello trovato), cassone di terra del focolare, arredi, bestie */
var PAG=['#b39a63','#a48b57','#c0a872','#94805a','#ab9468','#8d7a55'];
/* spigolo pieno dove due muri si incontrano */
function spigolo(H,p,a,b,t,y0,y1,col,tipo){ function d(q){ var l=Math.hypot(q[0]-p[0],q[1]-p[1]); return [(q[0]-p[0])/l,(q[1]-p[1])/l]; } var u=d(a), v=d(b); H.tipo=tipo; H.scatola(p[0]+(u[0]+v[0])*t*.5,y0,p[1]+(u[1]+v[1])*t*.5,t-.002,y1-y0+.008,t-.002,Math.atan2(-u[1],u[0]),col); H.tipo=0; }
var AFL=[22.7,-2.1], AFR=[34.4,-1.3], ABR=[34.9,-20.95], ABL=[23.7,-20.95], AC=[28.8,-11];
var SCA=['#8d8171','#7d7264','#9a8e7c','#6f655a','#a39782','#857460'], MISTO=['#8d877a','#9b9486','#94775f','#a69d8b','#857e70','#b0a58f','#9c8168','#999080','#8a6a56'], MARMO=['#e6e0d2','#d9d3c6','#efeadf','#cfcabf','#e2d8c4','#d6d8d6'];
/* tetto di scandole: file di tavolette di legno sovrapposte. A-B il lato alto, D-C la gronda (A sopra D) */
function scandole(H,A,B,C,D,seme,paglia){ var R=dado(seme||3), Lu=Math.hypot(C[0]-D[0],C[1]-D[1],C[2]-D[2]), Ls=Math.hypot(A[0]-D[0],A[1]-D[1],A[2]-D[2]), e=paglia?.13:.23, l=paglia?.62:.5, k, u; function P(f,s,o){ var t=s/Ls, q=[0,1,2].map(function(i){ var a=D[i]+(C[i]-D[i])*f, b=A[i]+(B[i]-A[i])*f; return a+(b-a)*t; }); return [q[0]+N[0]*o,q[1]+N[1]*o,q[2]+N[2]*o]; }
  var a=[C[0]-D[0],C[1]-D[1],C[2]-D[2]], b=[A[0]-D[0],A[1]-D[1],A[2]-D[2]], N=[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]], ln=Math.hypot(N[0],N[1],N[2]), dir=N[1]<0?-1:1; N=N.map(function(v){ return v/ln*dir; });
  function q4(p,q,r,s,col){ if(dir>0) H.quad(p,q,r,s,col); else H.quad(q,p,s,r,col); } H.tipo=paglia?0:6;
  q4(P(0,0,-.02),P(1,0,-.02),P(1,Ls,-.02),P(0,Ls,-.02),'#4d4338');
  for(k=0;k*e<Ls-.1;k++) for(u=-R()*.1;u<Lu;){ var w=paglia?.035+R()*.03:.1+R()*.075, f0=Math.max(0,u)/Lu, f1=Math.min(Lu,u+w-.008)/Lu, s0=Math.max(-.02,k*e+(R()-.5)*(paglia?.16:.05)), s1=Math.min(Ls,k*e+l), o=.055+R()*.02, col=H.tono((paglia?PAG:SCA)[Math.floor(R()*6)],.22); u+=w; if(f1-f0<.02/Lu) continue;
      q4(P(f0,s0,o),P(f1,s0,o),P(f1,s1,.012),P(f0,s1,.012),col); q4(P(f0,s0,o-.03),P(f1,s0,o-.03),P(f1,s0,o),P(f0,s0,o),paglia?'#7d6b48':'#54493d'); }
  H.tipo=0; }
/* tetto a due falde di scandole su FL FR BR BL, col colmo da fronte a fondo; sporto davanti e ai lati, niente sul fondo (la casa si appoggia al muro del foro) */
function tettoS(H,q,y,h,sp,col,seme){ y+=.07; var FL=q[0],FR=q[1],BR=q[2],BL=q[3], m=function(a,b){ return [(a[0]+b[0])/2,(a[1]+b[1])/2]; }, F=m(FL,FR), B=m(BL,BR), dv=via2(F,B,-sp), av=[dv[0]-F[0],dv[1]-F[1]], w=Math.hypot(FR[0]-FL[0],FR[1]-FL[1])/2, k=h/w*sp;
  function lato(a,v,o){ var p=via2(a,v,-sp); return o?[p[0]+av[0],p[1]+av[1]]:p; } var a=lato(FL,FR,1), b=lato(FR,FL,1), c=lato(BR,BL), d=lato(BL,BR), F1=[F[0]+av[0],F[1]+av[1]], P=new PL.Penna(H,M0(),7);
  scandole(H,[F1[0],y+h,F1[1]],[B[0],y+h,B[1]],[d[0],y-k,d[1]],[a[0],y-k,a[1]],seme||3); scandole(H,[B[0],y+h,B[1]],[F1[0],y+h,F1[1]],[b[0],y-k,b[1]],[c[0],y-k,c[1]],(seme||3)+9);
  H.tipo=6; P.arto(V(F1[0],y+h+.05,F1[1]),V(B[0],y+h+.05,B[1]),.1,.1,'#6f655a',true); [[a,F1],[b,F1]].forEach(function(t){ P.arto(V(t[0][0],y-k-.07,t[0][1]),V(t[1][0],y+h-.09,t[1][1]),.07,.07,LEG,true); });
  H.tipo=2; [[FL,FR,F],[BR,BL,B]].forEach(function(t){ H.tri([t[0][0],y,t[0][1]],[t[1][0],y,t[1][1]],[t[2][0],y+h-.1,t[2][1]],col); }); H.tipo=0; }
/* architrave di marmo di reimpiego sopra un vano del muro P-Q */
function architrave(H,P,Q,u,y,w,col){ var p=via2(P,Q,u), l=Math.hypot(Q[0]-P[0],Q[1]-P[1]); H.scatola(p[0],y,p[1],w,.2,.12,Math.atan2(-(Q[1]-P[1])/l,(Q[0]-P[0])/l),col); }
/* che: 'tutto', 'nuda' (senza tetto, i due muri verso chi guarda tagliati), 'terra' (solo il pianterreno), 'tetto' e 'piano' (i pezzi che si alzano). sola: senza stalle, bestie e cortile */
function casaGrande(H,che,sola){ var T=che==='tutto'||che==='nuda'||che==='terra', U=che==='tutto'||che==='nuda'||che==='piano', C=che==='tutto'||che==='tetto', lt=che==='terra', y1=HT, y2=HT+HA, i, R=dado(41), PO=[AFL,ABL,ABR,AFR], ry=Math.atan2(-(AFR[1]-AFL[1]),AFR[0]-AFL[0]), LE='#6f5233';
  if(T){ var hs=lt?.32:y1, hl=lt?.6:y1, K=[AFR,[34.5,-5],[33.2,-5.05],[33.45,-13],[34.7,-13.05],ABR];
    muroB(H,AFL,AFR,0,hs,lt?[{u:8.25,w:1.62,b:0,h:.31}]:[{u:8.25,w:1.62,b:0,h:2.1},{u:2.7,w:.22,b:1.35,h:.7},{u:5.2,w:.22,b:1.35,h:.7}],.6,BLO,1,AC); muroB(H,AFL,ABL,0,hl,lt?[]:[{u:2,w:.22,b:1.35,h:.7},{u:14.6,w:.22,b:1.35,h:.7}],.6,BLO2,1,AC); muroB(H,ABL,ABR,0,y1,[],.6,BLO,1,AC);
    for(i=0;i<5;i++) muroB(H,K[i],K[i+1],0,y1,[],.6,BLO2,1,i===1||i===3?[K[i][0],K[i][1]+(i===1?3:-3)]:AC);
    [[AFL,AFR,ABL,hs],[AFR,AFL,K[1],hs],[ABR,ABL,K[4],y1],[ABL,ABR,AFL,hl],[K[1],AFR,[33.2,-5.02],y1],[K[4],ABR,[33.45,-13.02],y1]].forEach(function(q){ spigolo(H,q[0],q[1],q[2],.6,0,q[3],BLO2,1); });
    lastra(H,PO,-.05,.03,'#a08a68'); var pf=function(u,o){ var p=via2(AFL,AFR,u); return [p[0]-Math.sin(ry)*o,p[1]-Math.cos(ry)*o]; }, p=pf(8.25,.3); H.tipo=7; H.scatola(p[0],0,p[1],1.7,.09,.62,ry,'#9b9486'); H.tipo=0;
    if(!lt){ /* la porta di 1,05 m e, accanto, il vano di mezzo metro chiuso da assi infilate in una scanalatura */
      H.tipo=6; p=pf(8.58,.2); for(i=0;i<5;i++){ var pp=pf(8.16+i*.2,.2); H.scatola(pp[0],.09,pp[1],.19,2,.06,ry,H.tono(LE,.12)); } [.45,1.5].forEach(function(y){ H.scatola(p[0],y,p[1]+.04,.98,.1,.05,ry,'#5a4128'); }); p=pf(7.7,.2); for(i=0;i<8;i++) H.scatola(p[0],.09+i*.25,p[1],.46,.235,.05,ry,H.tono('#8d6b45',.16)); H.tipo=7; p=pf(8.0,.16); H.scatola(p[0],.09,p[1],.14,2.02,.2,ry,'#a69d8b'); architrave(H,AFL,AFR,8.25,2.1,2.3,'#a69d8b'); H.tipo=0; }
    else { /* dentro: base di lastre di terracotta col cassone di terra per il fuoco, pali che reggono il solaio, provviste */
      H.tipo=0; for(i=0;i<15;i++) H.scatola(23.62+(i%3)*.34,.03,-4.42+Math.floor(i/3)*.35,.325,.06,.335,(R()-.5)*.05,H.tono('#a5593c',.2)); H.tipo=6; [[-.42,0,.07,1.1],[.42,0,.07,1.1],[0,-.52,.9,.07],[0,.52,.9,.07]].forEach(function(q){ H.scatola(23.97+q[0],.09,-3.7+q[1],q[2],.36,q[3],0,'#6b4a2c'); }); H.tipo=3; H.scatola(23.97,.09,-3.7,.8,.31,1,0,'#6e5a42'); H.tipo=0;
      H.cilindro(23.97,.4,-3.7,.27,.05,'#2f2722',12,.2); vampa(H,23.97,.42,-3.7,.7,R); H.tipo=6; [[-.2,-.1,.42,.3],[.02,.14,.5,1.9],[.17,-.13,.36,2.6],[-.05,.02,.3,1.1]].forEach(function(q,j){ H.scatola(23.97+q[0]*.7,.42+(j>1?.05:0),-3.7+q[1]*.7,q[2],.065,.07,q[3],'#3a2a1f'); }); H.tipo=12; for(i=0;i<22;i++) H.scatola(23.97+(R()-.5)*.34,.425+R()*.05,-3.7+(R()-.5)*.34,.05+R()*.05,.035,.05+R()*.04,R()*3,['#ff7a1e','#ffa53a','#e8480f'][i%3]); H.tipo=0; H.cilindro(24.02,.53,-3.72,.12,.17,'#6b4030',16,.17); H.cilindro(24.02,.7,-3.72,.17,.05,'#6b4030',16,.13); H.cilindro(24.35,.03,-5.15,.2,.3,'#8a5a3c',10,.24);
      H.tipo=6; [[26.55,-4],[26.55,-9.6],[26.55,-15.2],[30.15,-4],[30.15,-9.6],[30.15,-15.2]].forEach(function(q){ H.tipo=7; H.scatola(q[0],.02,q[1],.62,.16,.6,.2,'#b7ae9c'); H.tipo=0; H.cilindro(q[0],.18,q[1],.15,y1-.42,'#7a5a3a',10,.14); }); H.tipo=6; [26.55,30.15].forEach(function(x){ H.scatola(x,y1-.24,-11.6,.22,.22,17.9,0,'#7a5a3a'); }); H.tipo=0;
      [[29.4,-19.9],[30.2,-19.8]].forEach(function(s){ anfora(H,s[0],s[1],.03); }); [[31.9,-15.8],[32.6,-16.5],[31.8,-16.9],[32.5,-15.2]].forEach(function(s,j){ H.scatola(s[0],.03,s[1],.7,.45,.5,j,'#d3c39c'); }); dolio(H,32.4,-18.6); dolio(H,33.5,-19); H.tipo=6; H.scatola(25,.03,-13.4,.85,.7,1.8,.05,LEG); H.scatola(31.9,.03,-7.4,1.9,.72,.8,.06,'#7d5a37'); H.tipo=0; H.cilindro(31.8,.75,-7.4,.16,.14,'#b9733f',22,.2);
      uo(H,DON,25.35,.03,-4.5,-1.05,'parla',{alto:1.58}); uo(H,SCHI,31.1,.03,-14.2,1.5,'porta',{alto:1.68}); } }
  if(U){ var cut=che!=='tutto', hb=cut?.95:HA, bk='#a05f43'; H.tipo=6; lastra(H,PO,y1-.22,y1+.02,'#a5855c'); H.tipo=0;
    muroP(H,AFL,AFR,y1,y1+hb,cut?[]:[{u:3,w:.8,b:1,h:1.15},{u:8.6,w:.8,b:1,h:1.15}],.45,CUR,2,AC); if(cut){ muroP(H,AFL,via2(AFL,ABL,6.5),y1,y1+hb,[],.45,CUR,2,AC); muroP(H,via2(AFL,ABL,7.5),ABL,y1,y1+hb,[],.45,CUR,2,AC); } else muroP(H,AFL,ABL,y1,y1+hb,[{u:3,w:.7,b:1,h:1},{u:7,w:1,b:0,h:1.95},{u:11,w:.7,b:1,h:1},{u:15.6,w:.7,b:1,h:1}],.45,CUR,2,AC);
    muroP(H,AFR,ABR,y1,y2,[{u:3,w:.7,b:1,h:1},{u:15.8,w:.7,b:1,h:1}],.45,CUR,2,AC); muroP(H,ABL,ABR,y1,y2,[],.45,CUR,2,AC);
    if(!cut){ [3,8.6].forEach(function(u,k){ architrave(H,AFL,AFR,u,y1+2.15,1.2,MARMO[k*3]); }); H.tipo=6; muroP(H,via2(AFL,ABL,6.5),via2(AFL,ABL,7.5),y1,y1+1.95,[],.08,LE,6,AC); H.tipo=0; }
    [[AFL,AFR,ABL,1],[AFR,AFL,ABR,1],[ABR,ABL,AFR,0],[ABL,ABR,AFL,1]].forEach(function(q){ spigolo(H,q[0],q[1],q[2],.45,y1,q[3]?y1+hb:y2,CUR,2); });
    if(cut){ /* l'alloggio: letti, tavolo, cassa, un tramezzo di assi; la latrina sta nello sporto a destra, sopra il pozzo nero */
      letto(H,31.6,-19.5,0,'#8a3f33',y1); letto(H,28.4,-19.5,0,'#3f6e6a',y1); letto(H,25.5,-18.6,PI/2,'#b88a3c',y1); H.tipo=6; H.scatola(30.6,y1,-14.6,7.6,1.5,.12,0,'#8d6b42'); H.scatola(33.5,y1,-5.4,.7,.6,1.3,0,'#6b4a2c'); [-9.1,-10.7].forEach(function(z){ H.scatola(33.75,y1,z,1.3,1.75,.08,0,'#8d6b42'); }); H.scatola(34.05,y1,-9.9,.62,.46,1.5,0,'#7d5a37'); H.tipo=0; H.cilindro(34.02,y1+.46,-9.9,.15,.015,'#1d1612',14,.15);
      tavolo(H,29.8,-6.8,.15,y1); H.tipo=6; [[28.7,-6.5],[30.9,-7.1]].forEach(function(s){ H.scatola(s[0],y1,s[1],.45,.42,.45,.1,LEG); }); H.tipo=0; H.cilindro(29.6,y1+.7,-6.8,.15,.13,'#b9733f',22,.19); anfora(H,33.4,-3.6,y1); H.tipo=7; H.scatola(28.8,y1+.03,-10.2,3.4,.02,1.9,.05,'#a4503c'); H.scatola(28.8,y1+.05,-10.2,2.9,.015,1.4,.05,'#dcc79a'); H.tipo=0;
      uo(H,SCHI,28.2,y1+.03,-10.3,-.6,'parla',{alto:1.7}); uo(H,DON,27.9,y1+.03,-16.6,.2,'porta',{alto:1.58}); uo(H,BAM,31.2,y1+.03,-9.6,-1.4,'fermo',{alto:1.1}); uo(H,P1,28.4,y1+.05,-19.22,0,'siede',{alto:1.7}); } }
  if(C) tettoS(H,[AFL,AFR,ABR,ABL],y2,2.2,.5,CUR,5);
  if(T){ /* la scala di legno: i sei pali sono le buche della pianta; rampa e ballatoio sono un'ipotesi */
    var Z=[[20.1,-2.2],[20.15,-3.1],[20.38,-4.5],[21,-6.3],[21,-9.6],[21,-12.5]], a=Z[0], b=Z[3], n=13, rr=-Math.atan2(b[0]-a[0],-(b[1]-a[1])), nx=Math.cos(rr), nz=-Math.sin(rr), Ps=new PL.Penna(H,M0(),7), PA='#7a5a3a'; H.tipo=6;
    for(i=0;i<n;i++){ var f=(i+.5)/n; H.scatola(a[0]+(b[0]-a[0])*f+nx*.68,y1*(i+1)/n-.07,a[1]+(b[1]-a[1])*f+nz*.68,1.3,.07,.36,rr,H.tono('#8f6d45',.12)); }
    [.04,1.32].forEach(function(o){ Ps.arto(V(a[0]+nx*o,.05,a[1]+nz*o+.1),V(b[0]+nx*o,y1-.08,b[1]+nz*o),.085,.085,PA,true); });
    Z.forEach(function(q,k){ var g=k<3?Math.hypot(q[0]-a[0],q[1]-a[1])/Math.hypot(b[0]-a[0],b[1]-a[1])*y1:y1; Ps.arto(V(q[0],0,q[1]),V(q[0],g+1.02,q[1]),.085,.075,PA,true); q[2]=g; if(k){ var u=Z[k-1]; Ps.arto(V(u[0],u[2]+.98,u[1]),V(q[0],g+.98,q[1]),.045,.045,PA,true); if(k>3) Ps.arto(V(u[0],u[2]+.5,u[1]),V(q[0],g+.5,q[1]),.035,.035,PA,true); } });
    for(i=0;i<21;i++) H.scatola(22+i*.008,y1-.09,-6.45-i*.3,2.05,.07,.285,0,H.tono('#8f6d45',.14)); Ps.arto(V(21,y1-.17,-6.2),V(21,y1-.17,-12.6),.09,.09,PA,true); [-6.3,-9.6,-12.5].forEach(function(z){ Ps.arto(V(21,y1-.17,z),V(23,y1-.17,z),.075,.075,PA,true).arto(V(22.95,1.7,z),V(21.9,y1-.2,z),.055,.055,PA,true); }); Ps.arto(V(21,y1+.98,-12.5),V(22.94,y1+.98,-12.5),.045,.045,PA,true).arto(V(21,y1+.5,-12.5),V(22.94,y1+.5,-12.5),.035,.035,PA,true).arto(V(22.94,y1-.1,-12.5),V(22.94,y1+1.02,-12.5),.065,.06,PA,true); H.tipo=0;
    if(sola) return;
    /* a destra: abbeveratoio scavato in un blocco, il corpo lungo di stalle e magazzini contro il muro del foro, il recinto a secco */
    H.tipo=7; H.scatola(35.05,0,-2.9,1.1,.62,.85,.05,'#8d877a'); H.tipo=5; H.scatola(35.05,.6,-2.9,.86,.03,.6,.05,'#5f7d78'); H.tipo=0;
    muroB(H,[35,-15.9],[46,-15.7],0,2.3,[{u:3,w:1.7,b:0,h:1.95},{u:8.2,w:1.7,b:0,h:1.95}],.45,BLO2,1,[40,-18]); muroB(H,[46,-15.7],[46,-20.95],0,2.3,[],.45,BLO2,1,[40,-18]); H.tipo=7; [3,8.2].forEach(function(u){ H.scatola(35+u,0,-15.9+u*.2/11-.2,1.68,.085,.56,-.018,'#9b9486'); }); H.tipo=2; H.tri([46,2.3,-15.7],[46,2.3,-20.95],[46,3.7,-20.95],CUR); if(lt){ H.quad([34.8,2.2,-20.95],[34.8,2.2,-15.5],[34.8,2.32,-15.5],[34.8,3.76,-20.95],CUR); H.quad([34.8,2.2,-15.5],[34.8,2.2,-20.95],[34.8,3.76,-20.95],[34.8,2.32,-15.5],CUR); } H.scatola(40.4,.02,-20.6,11,3.4,.1,0,'#33271f'); H.tipo=0; scandole(H,[34.75,3.85,-20.95],[46.4,3.85,-20.95],[46.4,2.28,-15.2],[34.75,2.28,-15.4],21); } }
/* la casa piu' piccola, dall'altra parte della strada: si appoggia al muro del foro da questa parte, che non si disegna; da qui il fondo cieco */
function casaScala(H){ var q=[[10.6,5.2],[19.2,5.95],[18.7,23.3],[9.9,23.3]], c=[14.6,14], hb=2.85; muroB(H,q[0],q[1],0,hb,[],.6,BLO,1,c,MISTO); muroB(H,q[1],q[2],0,hb,[{u:3,w:.6,b:2.36,h:.4}],.6,BLO,1,c,MISTO); muroB(H,q[2],q[3],0,hb,[],.6,BLO2,1,c,MISTO); muroB(H,q[3],q[0],0,hb,[{u:5,w:.22,b:1.4,h:.7},{u:12.4,w:.22,b:1.4,h:.7}],.6,BLO2,1,c,MISTO);
  lastra(H,q,hb-.05,hb+.02,'#a5855c'); [[0,1,[2.4,6.2]],[1,2,[3,14.6]],[2,3,[]],[3,0,[2.8,8.6,14.4]]].forEach(function(s){ muroP(H,q[s[0]],q[s[1]],hb,hb+HA,s[2].map(function(u){ return {u:u,w:.7,b:1,h:1}; }).concat(s[0]===1?[{u:11,w:1,b:0,h:1.95}]:[]),.45,CUR,2,c); }); H.tipo=0; H.scatola(14.6,.1,14.3,7,5.4,15.4,-.02,'#33271f');
  tettoS(H,q,hb+HA,1.8,.5,CUR,13); scalaMarmo(H,q[1],q[2],hb); cortileB(H); }
/* scala di pezzi di marmo di recupero: due gradini verso il muro, pianerottolo, poi la rampa lungo il muro; veri solo i primi quattro gradini, il resto e la porta sono ricostruiti */
function scalaMarmo(H,A,B,hb){ var R=dado(77), xm=function(z){ return A[0]+(B[0]-A[0])*(z-A[1])/(B[1]-A[1]); }, i, j, n=11, y0=.42, al=(hb-y0)/n, ry=Math.atan2(B[0]-A[0],B[1]-A[1]), zi=13.4;
  function pezzo(x,y,z,w,h,d,col,g){ H.scatola(x,y,z,w,h,d,ry+(g||0),H.tono(col,.05)); } function mm(){ return MARMO[Math.floor(R()*6)]; }
  pezzo(xm(12.8)+1.95,0,12.45,.42,.2,.62,mm()); pezzo(xm(12.8)+1.95,0,13.05,.42,.2,.56,mm()); pezzo(xm(12.8)+1.58,0,12.75,.4,.41,1.2,mm()); pezzo(xm(12.8)+.5,.0,12.76,.94,y0,1.22,mm()); pezzo(xm(12.8)+1.2,0,12.76,.42,y0,1.22,mm());
  for(i=0;i<n;i++){ var z=zi+.17+i*.33, x0=xm(z)+.02, L=1.38+(R()-.5)*.08, y=y0+al*i, m=R()<.55?2:3, u=0; H.tipo=7; for(j=0;j*.46<y-.02;j++){ var hh=Math.min(.45,y-j*.46); pezzo(x0+L*.29,j*.46,z,L*.56,hh,.33,PEP[Math.floor(R()*PEP.length)]); pezzo(x0+L*.79,j*.46,z,L*.4,hh,.33,j%2?mm():PEP[Math.floor(R()*PEP.length)]); } H.tipo=0;
    for(j=0;j<m;j++){ var w=j===m-1?L-u:L*(m===2?.35+R()*.3:.26+R()*.14); pezzo(x0+u+w/2,y-.01+(R()-.5)*.016,z-.02+(R()-.5)*.02,w-.015,al+.01,.37+R()*.04,mm(),(R()-.5)*.03); u+=w; } }
  var p=via2(A,B,11), zp=zi+n*.33+.45; H.tipo=7; for(i=0;i*.44<hb-.2;i++) for(j=0;j<2;j++) pezzo(xm(zp)+.72,i*.44,zp-.22+j*.45,1.36,Math.min(.43,hb-.17-i*.44),.44,PEP[Math.floor(R()*PEP.length)]); H.tipo=0; pezzo(xm(zp)+.38,hb-.17,zp,.72,.17,.92,MARMO[0]); pezzo(xm(zp)+1.09,hb-.17,zp,.68,.16,.9,MARMO[3]);
  H.tipo=6; muroP(H,via2(A,B,10.5),via2(A,B,11.5),hb,hb+1.95,[],.08,'#6f5233',6,[14.6,14]); H.tipo=0; }
/* il cortile della casa piccola: frammenti di marmo accatastati a secco, un gran blocco di peperino per stipite, soglia di 2,50 m a due battenti */
function cortileB(H){ muretto(H,19.4,11.6,22.6,11.6,1.3,12,MARMO); muretto(H,25.7,12.2,25.5,23,1.3,13,MARMO); H.tipo=7; H.scatola(25.65,0,11.6,.95,1.7,.8,.08,'#8d877a'); H.scatola(22.75,0,11.6,.5,1.5,.6,.04,'#9b9486'); H.scatola(24.1,0,11.6,2.5,.12,.5,0,'#9b9486'); H.tipo=6; [[23.0,.9,-.5],[25.15,-.75,.62]].forEach(function(q,k){ for(var i=0;i<5;i++){ var d=.12+i*.22; H.scatola(q[0]+Math.cos(q[2])*d*(k?-1:1),.12,11.7+Math.abs(Math.sin(q[2]))*d,.21,1.5,.06,(k?1:-1)*.55,H.tono('#7d5a37',.14)); } }); H.tipo=0; }
/* muro del foro: blocchi di peperino, colonne corinzie a 1,3 m, trabeazione e attico che girano su ogni colonna (Platner e Ashby; misure del modello di Roma): qualche pezzo caduto (schema) */
function muroForo(H){ var MR='#e3dccb', z=-21, i, R=dado(19), giu={2:2,3:2,4:2,7:1}; H.tipo=1; H.scatola(24,0,z-.7,84,17.3,1.4,0,'#a2957f'); H.scatola(24,17.3,z-.7,84.6,.35,1.9,0,'#b7ab94'); H.tipo=0;
  for(i=-3;i<=11;i++){ var x=54.2-6.38*i, rotto=giu[i]; H.scatola(x+3.19,10.9,z+.38,6.38-1.5,2,.76,0,R()<.25?'#cfc6b2':MR); if(i%5!==2) H.scatola(x+3.19,12.9,z+.25,6.38-1.5,3.9,.5,0,'#d9d0bc');
    if(!rotto){ colonnaCor(H,x,-19.7,9.9,.53,MR); H.scatola(x,10.9,z+.95,1.5,2,1.9,0,MR); H.scatola(x,12.75,z+1,1.8,.3,2.1,0,'#efe9da'); H.scatola(x,13.05,z+.75,1.4,3.7,1.5,0,'#ddd4c1'); H.scatola(x,16.7,z+.8,1.7,.35,1.75,0,'#efe9da'); }
    else { /* caduta la colonna col suo aggetto, la fascia murata nel muro continua */ H.scatola(x,10.9,z+.37,1.52,2,.74,0,'#d8cfbc'); if(rotto>1) continue; H.scatola(x,0,-19.7,1.5,1,1.5,0,MR); H.cilindro(x,1,-19.7,.54,1.6,MR,16,.53); var P=new PL.Penna(H,M0(),16); P.arto(V(x-1.4,.45,-16.9),V(x+1.3,.45,-16.2),.5,.5,MR,true); } }
  var Pe=new PL.Penna(H,M0(),6); H.tipo=3; for(i=0;i<34;i++){ var ex=-6+R()*62, la=1.2+R()*2.6, lu=1+R()*4.2, j; for(j=0;j<70;j++){ var f=R(), sx=(R()-.5)*la*(1.1-f*.7); Pe.ell(V(ex+sx,17.5-f*lu,z+.12+R()*.45+(f<.12?.3:0)),[.13,.11,.06],H.tono('#76854a',.4),[R(),R(),R()]); } } H.tipo=0; }
function colonnaCor(H,x,z,h,r,col){ var i, P=new PL.Penna(H,M0(),6); H.scatola(x,0,z,r*2.9,.75,r*2.9,0,col); H.scatola(x,.75,z,r*2.6,.2,r*2.6,0,col); H.cilindro(x,.95,z,r*1.25,.2,col,20,r*1.2); H.cilindro(x,1.15,z,r,h-1.25,col,22,r*.86); var yc=h-.1; H.cilindro(x,yc,z,r*.88,.95,col,16,r*1.25);
  for(i=0;i<8;i++){ var a=i*PI/4; P.ell(V(x+Math.cos(a)*r*.98,yc+.28,z+Math.sin(a)*r*.98),[.13,.24,.13],col); P.ell(V(x+Math.cos(a+.39)*r*1.12,yc+.62,z+Math.sin(a+.39)*r*1.12),[.13,.24,.13],col); } H.scatola(x,yc+.88,z,r*2.7,.14,r*2.7,0,col); }
/* la strada: ciottoli di marmo e di laterizio coi solchi dei carri */
function ciottoli(G,seme){ var R=dado(seme), A=[62,12], B=[-62,-15.4], x=B[0]-A[0], z=B[1]-A[1], l=Math.hypot(x,z), d=[x/l,z/l], n=[-d[1],d[0]], i, C=['#cfc7b6','#bdb29c','#a99f8d','#b98a6c','#ded8ca','#9c907c']; function P(t,s,y){ return [A[0]+d[0]*t+n[0]*s,y,A[1]+d[1]*t+n[1]*s]; }
  G.tipo=3; for(i=0;i<l;i+=1.5) for(var s=-2.8;s<2.7;s+=1.4) G.quad(P(i,s,.0),P(i+1.5,s,.0),P(i+1.5,s+1.4,.0),P(i,s+1.4,.0),G.tono('#a8997c',.12)); G.tipo=0;
  for(i=0;i<7200;i++){ var t=R()*l, u=(R()-.5)*5.7, q=P(t,u,0), so=Math.abs(Math.abs(u)-.75)<.16; if(so&&R()<.8) continue; if(Math.abs(u)>2.4&&R()<.5) continue; var g=.09+R()*.13; G.scatola(q[0],-.03,q[2],g*1.5,.06+R()*.04,g,R()*3,G.tono(C[Math.floor(R()*6)],.15)); } }
function muretto(G,x0,z0,x1,z1,h,seme,pal){ var R=dado(seme), l=Math.hypot(x1-x0,z1-z0), n=Math.round(l/.34), i, j, ry=Math.atan2(-(z1-z0),x1-x0); G.tipo=0; for(j=0;j<Math.round(h/.24);j++) for(i=0;i<n;i++){ var f=(i+.5+(j%2)*.5)/n; if(f>1||j>h/.24-2&&R()<.35) continue; G.scatola(x0+(x1-x0)*f,j*.24,z0+(z1-z0)*f,.3+R()*.12,.23+R()*.04,.34+R()*.12,ry+(R()-.5)*.25,G.tono((pal||['#b9ad95','#a99d86','#c9bea8'])[Math.floor(R()*(pal?pal.length:3))],.16)); } }
function erba(G,seme,evita){ var R=dado(seme), i, k, P=new PL.Penna(G,M0(),5); for(i=0;i<2600;i++){ var a=-14+R()*66, b=-20.6+R()*46; if(evita(a,b)) continue; for(k=0;k<4;k++) P.arto(V(a+(R()-.5)*.3,0,b+(R()-.5)*.3),V(a+(R()-.5)*.6,.14+R()*.3,b+(R()-.5)*.5),.035,.008,['#7f8f45','#6d7d3a','#96a05a'][k%3],true); }
  G.tipo=1; for(i=0;i<26;i++){ var bx=-12+R()*62, bz=-19+R()*42; if(evita(bx,bz)||bz<-15) continue; G.scatola(bx,-.12,bz,.7+R()*.8,.35+R()*.4,.6+R()*.5,R()*3,G.tono('#c6bca6',.16)); } G.tipo=0; }
function pozzo(H,x,z){ H.tipo=1; H.cilindro(x,0,z,.85,.95,'#b5a68d',14,.8); H.tipo=0; H.cilindro(x,.9,z,.58,.07,'#2f2a25',12,.58); H.scatola(x-.85,.95,z,.14,1.9,.14,0,LEG); H.scatola(x+.85,.95,z,.14,1.9,.14,0,LEG); H.scatola(x,2.8,z,1.9,.14,.14,0,LEG); }
function orto(H,x,z,w,d){ H.tipo=3; var R=dado(Math.round(x+z)+3), P=new PL.Penna(H,M0(),6), r, c, k; H.scatola(x,-.03,z,w,.09,d,0,'#94784f'); for(r=0;r<d-.5;r+=.95){ H.scatola(x,.04,z-d/2+.5+r,w-.3,.12,.42,0,'#86693f'); for(c=0;c<w-.5;c+=.5){ var g=G3(r), px=x-w/2+.35+c, pz=z-d/2+.5+r; for(k=0;k<5;k++) P.ell(V(px+Math.cos(k*1.26)*.1,.24+R()*.08,pz+Math.sin(k*1.26)*.1),[.13,.09,.1],H.tono(g,.3),[R()*.6,k*1.26,.5]); } } H.tipo=0; }
function G3(r){ return ['#7f9d4b','#678a43','#93ab5c','#5f7f4c'][Math.round(r/.95)%4]; }
function capanna(H,x,z,ry){ giraIn(H,function(F){ var R=dado(71), k, y; F.tipo=0; F.scatola(0,0,0,3.1,1.95,3.9,0,'#a98a64'); F.tri([-1.55,1.95,1.95],[1.55,1.95,1.95],[0,3.75,1.95],'#a48560').tri([1.55,1.95,-1.95],[-1.55,1.95,-1.95],[0,3.75,-1.95],'#a48560'); F.tipo=6; [-1.5,-.62,.62,1.5].forEach(function(a){ F.scatola(a,0,1.98,.13,1.95,.12,0,'#6b5136'); }); F.scatola(0,1.9,1.99,3.3,.13,.14,0,'#6b5136'); F.scatola(0,0,2.0,1.1,1.72,.05,0,'#5a4330'); for(k=-2;k<=2;k++) F.scatola(k*.2,.04,2.04,.18,1.62,.04,0,F.tono('#7a5d3e',.16)); F.scatola(0,.42,2.07,1.0,.11,.03,0,'#5a4330'); F.scatola(0,1.24,2.07,1.0,.11,.03,0,'#5a4330'); F.tipo=1; for(k=0;k<34;k++){ y=k%2; var u=(k/34)*4, l=Math.floor(u), t=(u-l)*2-1, X=l===0?t*1.62:l===1?1.62:l===2?t*1.62:-1.62, Z=l===0?2.02:l===1?t*2.0:l===2?-2.02:t*2.0; if(l===0&&Math.abs(X)<.72) continue; F.scatola(X,0,Z,.34+R()*.2,.16+R()*.2,.24+R()*.1,R()*.4-.2,F.tono('#b7ab93',.2)); } scandole(F,[0,3.98,2.5],[0,3.98,-2.5],[-2.25,1.42,-2.5],[-2.25,1.42,2.5],41,true); scandole(F,[0,3.98,-2.5],[0,3.98,2.5],[2.25,1.42,2.5],[2.25,1.42,-2.5],43,true); F.tipo=0; },x,z,ry||0); }
function pecore(H,x,z,n){ var P=new PL.Penna(H,M0(),7), R=dado(5), i, k; for(i=0;i<n;i++){ var a=x+(i%2)*1.35+R()*.5,b=z+Math.floor(i/2)*1.15+R()*.4,r=R()*6, c=Math.cos(r), s=Math.sin(r), giu=i%3===0, W=function(u,v,w){ return V(a+u*c+w*s,v,b-u*s+w*c); }, la=['#ded4c0','#d3c7af','#e4dccb','#8d7a63'][i%4]; for(k=0;k<150;k++){ var h=R()*2*PI, q=Math.acos(2*R()-1), X=Math.sin(q)*Math.cos(h), Y=Math.cos(q), Z=Math.sin(q)*Math.sin(h); P.ell(W(X*.40,.60+Y*.235,Z*.215),[.058+R()*.022,.05+R()*.02,.058+R()*.022],H.tono(la,.10),[0,r,0]); } P.ell(W(0,.60,0),[.41,.24,.22],la,[0,r,0]); var ny=giu?.42:.80, nx=giu?.60:.55; P.arto(W(.32,.68,0),W(nx-.06,ny+.02,0),.115,.075,la); P.ell(W(nx+.05,ny-(giu?.05:.015),0),[.14,.078,.07],'#43352a',[0,r,giu?-.9:-.35]); [1,-1].forEach(function(e){ P.arto(W(nx-.03,ny+.05,e*.05),W(nx-.07,ny+.03,e*.15),.024,.012,'#6d5a46',true); }); [[.25,.11],[.21,-.11],[-.27,.12],[-.24,-.12]].forEach(function(q){ P.arto(W(q[0],.42,q[1]),W(q[0]+.02,.2,q[1]),.045,.026,'#6d5a46'); P.arto(W(q[0]+.02,.2,q[1]),W(q[0],0,q[1]),.024,.026,'#5a4a3a',true); }); P.arto(W(-.40,.68,0),W(-.47,.46,0),.045,.02,la); } }
function tavolaNerva(o){ o=o||{}; var G=new S(), che=o.che||'tutto', op=Object.assign({cx:20,cz:0,w:50,el:30,y:8},o.v||{}), lu={raggio:46,amb:.42,sole:[-.52,.6,.55],isole:1.42,csole:[1.24,1.0,.72],ccielo:[.62,.7,.86]}; if(che==='tetto'||che==='piano'){ casaGrande(G,che); return fin(esci(G,op,lu,.3),o.dim); }
  G.tipo=3; G.quad([-90,-.05,-150],[-90,-.05,-21.8],[130,-.05,-21.8],[130,-.05,-150],'#aea77c'); G.tipo=0; [[-14,-34,5.5],[-3,-52,6.5],[9,-40,5],[20,-60,7],[31,-46,5.5],[-24,-60,7],[44,-38,5]].forEach(function(q,k){ if(o.v&&o.v.r) return; albero(G,q[0],q[1],q[2],k%2?'#8a9a5e':'#7f8f56',120); }); terra(G,-44,70,-21.8,42,'#a9a274'); ciottoli(G,31); mettiIn(G,muroForo,0,0,1,-.5); casaGrande(G,che); if(!o.vicino) casaScala(G); pozzo(G,22.2,-15.6); muretto(G,18.4,-2.8,18.4,-18.6,1.1,3); muretto(G,38.8,.4,45.8,1.7,1,6); muretto(G,45.8,1.7,46,-15.4,1,7); orto(G,14.6,-14,6.4,6); recinto(G,[[12.6,-10.6],[11.1,-10.6],[11.1,-17.3],[18,-17.3],[18,-10.6],[14.6,-10.6]],.9); albero(G,5.2,-13.6,4.6,'#7f9650',300);
  if(!o.vicino){ capanna(G,27.4,14,0); orto(G,34.6,13.8,8.4,5.2); recinto(G,[[32,10.9],[30.1,10.9],[30.1,16.7],[39.1,16.7],[39.1,10.9],[33.8,10.9]],.85); recinto(G,[[40.2,11.4],[43.8,11.4],[43.8,14.6],[40.2,14.6],[40.2,11.4]],1); G.tipo=3; G.scatola(42,-.02,13,3.6,.07,3.1,0,'#8f7a52'); G.tipo=0; pecore(G,40.9,12.3,4); zappatore(G,{veste:'#8a6f55',capelli:'#3a2a1f',x:35.9,y:.05,z:14.2,ry:2.6}); uo(G,{veste:'#8a6f55',capelli:'#3a2a1f'},40.4,0,10.4,1.2,'fermo',{alto:1.68}); }
  erba(G,77,function(x,z){ var s=(z-(12+(x-62)*.221))*.976; return Math.abs(s)<2.9||x>19.6&&x<35.2&&z<-.6||x>34.9&&x<46.4&&z<-14.8||x>9.4&&x<26.2&&z>4.6||x>25.6&&x<29.4&&z>12||x>29.8&&x<39.4&&z>10.6||x>39.9&&x<44.1&&z>11.1&&z<15||x>10.9&&x<18.8&&z>-17.8&&z<-10.4; });
  if(!o.vicino){ var R9=dado(913), P9=new PL.Penna(G,M0(),5), i9, k9; for(i9=0;i9<420;i9++){ var a9=26+R9()*30, b9=17.2+R9()*15; for(k9=0;k9<4;k9++) P9.arto(V(a9+(R9()-.5)*.3,0,b9+(R9()-.5)*.3),V(a9+(R9()-.5)*.6,.14+R9()*.3,b9+(R9()-.5)*.5),.035,.008,['#7f8f45','#6d7d3a','#96a05a'][k9%3],true); } G.tipo=1; [[33.4,19.6,1.1],[31.2,23.4,2.3],[38.6,21.2,.4],[43.2,18.6,1.8]].forEach(function(q){ G.scatola(q[0],-.12,q[1],.8+R9()*.7,.35+R9()*.35,.6+R9()*.4,q[2],G.tono('#c6bca6',.16)); }); G.tipo=0; }
  PL.cavallo(G,{x:37,z:-3.2,y:0,ry:PI-.2,passo:0,col:'#8f8072',crine:'#4a3a2a',fine:13,k:.74}); uo(G,SCHI,37.3,0,-1.9,-2.2,'fermo',{alto:1.68});
  portatore(G,{x:20.3,z:-15.3,ry:.35}); portatore(G,{x:19.3,z:-9.6,ry:-.9},true); zappatore(G,{veste:'#c8b58c',capelli:'#3a2a1f',maniche:false,x:13.7,y:.05,z:-13.1,ry:.25});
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
  q9vicino:function(){ return tavolaNerva({vicino:true,che:'nuda',v:V9Z,dim:[1600,1066]}); }, q9vicino_v:function(){ return tavolaNerva({vicino:true,che:'nuda',v:V9ZV,dim:[810,1080]}); },
  q9terra:function(){ return tavolaNerva({vicino:true,che:'terra',v:V9Z,dim:[1600,1066]}); }, q9terra_v:function(){ return tavolaNerva({vicino:true,che:'terra',v:V9ZV,dim:[810,1080]}); },
  q9piano:function(){ return tavolaNerva({che:'piano',v:V9Z,dim:[1600,1066]}); }, q9piano_v:function(){ return tavolaNerva({che:'piano',v:V9ZV,dim:[810,1080]}); },
  q10insula:function(){ return boxCasa('insula','tall'); }, q10insula_r:function(){ return boxCasa('insula','row'); },
  q10domus:function(){ return boxCasa('domus','tall'); }, q10domus_r:function(){ return boxCasa('domus','row'); }, q10domus_rv:function(){ return boxCasa('domus','rv'); },
  q10nerva:function(){ return boxCasa('nerva','tall'); }, q10nerva_r:function(){ return boxCasa('nerva','row'); }, q10nerva_rv:function(){ return boxCasa('nerva','rv'); }
}};
PL.casa={citta:citta,isolato:isolato,albero:albero,cespuglio:cespuglio,strada:strada,gente:gente,palazzo:palazzo,mettiIn:mettiIn,letto:letto,tavolo:tavolo,anfora:anfora,colonna:colonna,schiari:schiari,terra:terra};
})();
