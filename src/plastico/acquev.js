window.FMTV='v';
/* «Gli acquedotti, tagliati e riparati»: le scene in 3D (arcate in campagna, 493, accampamento dei Goti, tagli del 537, mulini sulle barche di Belisario, sala delle terme a secco e con le tombe, rovina, restauro del 776).
   node src/plastico/scatta.mjs acque <uscita> 1000x800 36 [a,a493,campo,partenza,taglio,barche,terme,tombe,rovina554,rovina602,ponteggi,fine776]
   Sono SCHEMI: numero e forma delle campate, dove i Goti tagliarono (le fonti non lo dicono), l'accampamento, il mulino sulle barche (Procopio, Guerre V 19: due barche affiancate, la ruota fra l'una e l'altra), i ponteggi e le macchine dei muratori del 776 non seguono un rilievo o un'immagine precisa.
   Rossi i Romani, blu i Goti (colori di parte, come nelle altre tavole). */
(function(){ var S=PL.Solidi, dado=PL.dado, V=PL.v3, PI=Math.PI, M0=function(){ return new THREE.Matrix4(); };
function mix(a,b,t){ return '#'+new THREE.Color(a).lerp(new THREE.Color(b),Math.max(0,Math.min(1,t))).getHexString(); }
function YT(x,z){ return .07*Math.sin(x*.21)*Math.sin(z*.19)+.04*Math.sin(x*.8+z*.5); }
function suolo(G,x0,x1,z0,z1,p,fh,fc){ G.tipo=3; for(var x=x0;x<x1-1e-6;x+=p) for(var z=z0;z<z1-1e-6;z+=p){ var q=function(a,b){ return [a,fh(a,b),b]; }; G.quad(q(x,z),q(x,z+p),q(x+p,z+p),q(x+p,z),fc(x+p/2,z+p/2)); } G.tipo=0; }
function campagna(G,o){ o=o||{}; PL.scala=.5; var A=o.A||60, dy=o.dy||0; function fc(x,z){ var n=Math.sin(x*.31+Math.sin(z*.23)*1.7)*.5+.5, m=Math.sin(z*.17+1+Math.sin(x*.11))*.5+.5, c=mix(o.a||'#b4b46a',o.b||'#8d9b55',n); c=mix(c,'#c9b78c',m*.28); if(o.strada&&Math.abs(x-o.strada(z))<1.7) c=mix('#bda57a','#a8905f',n); return c; } suolo(G,-A,A,-(o.F||34),40,o.p||.6,function(x,z){ return YT(x,z)+dy; },fc); }
function esci(G,vista,o,altro,L,A){ var g=new THREE.Group(); var FM=window.FMTV||'p'; if(FM==='v'){ L=1600; A=800; vista.w*=vista.largo||1.333; } else { L=1000; A=1250; vista.w*=.8; if(vista.xp!=null) vista.cx=vista.xp; if((vista.el||0)<30) vista.y=(vista.y||0)+vista.w*.1; } vista.D=vista.D||130; g.add(G.maglia()); (altro||[]).forEach(function(m){ g.add(m); }); return {gruppo:g,vista:vista,opzioni:Object.assign({nb:.04,raggio:34,sole:[-.62,.62,.5],csole:[1.2,1.02,.82],ccielo:[.58,.68,.88],isole:1.15,icielo:.95,amb:.2,espo:1.06,ombra:3072},o||{}),L:L||1000,A:A||800}; }
function albero(G,x,z,h,seme,pino){ var R=dado(seme||3), y=YT(x,z), P=new PL.Penna(G,M0(),10), i; h*=1.25; G.tipo=6; P.arto(V(x,y-.1,z),V(x+h*.03,y+h*(pino?.66:.5),z),h*.035,h*.024,'#7a5a3e'); for(i=0;i<5;i++){ var b=i*1.3+R(); P.arto(V(x+h*.02,y+h*(pino?.56:.36),z),V(x+Math.cos(b)*h*(pino?.24:.17),y+h*(pino?.72:.6),z+Math.sin(b)*h*(pino?.24:.17)),h*.016,h*.008,'#7a5a3e'); } G.tipo=3; P=new PL.Penna(G,M0(),12); for(i=0;i<190;i++){ var a=R()*6.28,q=Math.sqrt(R()),u=R(); if(pino){ q*=h*.36; P.ell(V(x+Math.cos(a)*q,y+h*(.7+u*.13*(1.2-q/(h*.36))),z+Math.sin(a)*q),[h*.05,h*.03,h*.05],G.tono('#58713f',.4),[R(),R(),R()]); } else { var w=.42+u*.54; q*=h*.31*(Math.sin((w-.36)/.64*PI)*.9+.2); P.ell(V(x+Math.cos(a)*q,y+h*w,z+Math.sin(a)*q),[h*.048,h*.036,h*.048],G.tono('#7a9350',.4),[R(),R(),R()]); } } G.tipo=0; }
function cespo(G,x,z,r,seme,col){ var R=dado(seme||5), P=new PL.Penna(G,M0(),10), y=YT(x,z); G.tipo=3; for(var i=0;i<70;i++){ var a=R()*6.28,q=Math.sqrt(R())*r*.62,u=R(); P.ell(V(x+Math.cos(a)*q,y+r*(.12+u*.55*(1-q/r)),z+Math.sin(a)*q),[r*.12,r*.08,r*.12],G.tono(col||'#76904a',.4),[R(),R(),R()]); } G.tipo=0; }
function uom(G,x,z,ry,posa,o,y){ var q=Object.assign({x:x,z:z,y:(y==null?YT(x,z):y),ry:ry,posa:posa,varia:o&&o.scudo?1:null},o||{}); q.fine=14; q.alto=(q.alto||1.8)*1.22; return PL.uomo(G,q); }
var CON={veste:'#b89a68',calzoni:'#8a6a46',capelli:'#4a3323'}, CON2={veste:'#8f7a52',calzoni:'#6a5238',capelli:'#2e2218',barba:1}, RO={veste:'#b0372c',calzoni:'#6d5238',elmo:'#b9bfc2',cresta:'#cda23e',scudo:{col:'#a82a22',bordo:'#e6cb84'},lancia:true},
  GO={veste:'#2f6ea8',calzoni:'#50606c',capelli:'#a9773a',lunghi:1,barba:1,manto:'#1f4d7c',scudo:{tondo:1,col:'#1f62a3',bordo:'#dfe8ee'}};
function bue(G,x,z,ry,col,k){ PL.cavallo(G,{x:x,z:z,y:YT(x,z),ry:ry||0,bue:true,sella:false,andatura:'passo',fase:col==='#8a5a3a'?.2:.65,col:col,fine:14,k:(k||1)*1.1}); }
function sacco(G,x,y,z,h,col){ var M=new THREE.Matrix4().makeTranslation(x,y,z), P=new PL.Penna(G,M,9); P.ell(V(0,h*.38,0),[h*.34,h*.4,h*.3],col||'#b99a6a'); P.ell(V(0,h*.78,0),[h*.2,h*.22,h*.18],col||'#b99a6a'); }
function tenda(G,x,z,r,col){ var P=new PL.Penna(G,M0(),16), y=YT(x,z); P.pelle([[V(x,y+r*1.25,z),V(1,0,0),V(0,0,1),.05,.05],[V(x,y+r*.72,z),V(1,0,0),V(0,0,1),r*.86,r*.86],[V(x,y,z),V(1,0,0),V(0,0,1),r,r]],col,{pieghe:12,prof:.04,n:36}); P.arto(V(x,y+r*1.2,z),V(x,y+r*1.55,z),.04,.03,'#6d4a2a'); }
function fuoco(G,x,z){ var P=new PL.Penna(G,M0(),8), y=YT(x,z); G.tipo=6; for(var i=0;i<6;i++){ var a=i*1.05; P.arto(V(x+Math.cos(a)*.55,y+.07,z+Math.sin(a)*.55),V(x-Math.cos(a)*.1,y+.4,z-Math.sin(a)*.1),.07,.06,'#4a2f1c'); } G.tipo=0; P.ell(V(x,y+.4,z),[.22,.4,.22],'#f0a028').ell(V(x,y+.55,z),[.12,.34,.12],'#ffd860'); }
/* un solido a sei facce (quattro punti sotto, quattro sopra): il verso di ogni faccia è scelto perché guardi in fuori */
function solido(G,p,col){ var m=[0,0,0]; p.forEach(function(q){ m[0]+=q[0]/8; m[1]+=q[1]/8; m[2]+=q[2]/8; });
  [[0,1,2,3],[4,5,6,7],[0,1,5,4],[3,2,6,7],[0,3,7,4],[1,2,6,5]].forEach(function(f){ var a=p[f[0]],b=p[f[1]],c=p[f[2]],d=p[f[3]], ux=b[0]-a[0],uy=b[1]-a[1],uz=b[2]-a[2],vx=c[0]-a[0],vy=c[1]-a[1],vz=c[2]-a[2];
    if((uy*vz-uz*vy)*(a[0]+c[0]-2*m[0])+(uz*vx-ux*vz)*(a[1]+c[1]-2*m[1])+(ux*vy-uy*vx)*(a[2]+c[2]-2*m[2])>0) G.quad(a,b,c,d,col); else G.quad(a,d,c,b,col); }); }
/* la testa rotta: per ognuno dei tre strati del muro (davanti, mezzo, dietro) fin dove arriva ogni corso. Corsi 0-7 la muratura sotto il canale (y 10-14), 8 il fondo, 9-12 le spallette.
   eB al piede, eF al fondo del canale, eT in cima; verso = +1 se la rottura è a destra. Ogni strato ha tratti quasi a piombo e una mensola larga, a quote diverse; andando in su non esce mai. */
function testa(verso,eB,eF,eT,seme){ var R=dado(seme), D1=verso*(eB-eF), D2=verso*(eF-eT);
  var tratto=function(n,D,mens){ var w=[], tot=0, k; for(k=0;k<n;k++){ w[k]=R()<.3?.03+R()*.09:0; } mens.forEach(function(m){ w[m[0]]=0; }); for(k=0;k<n;k++) tot+=w[k]; var f=tot>D*.2?D*.2/tot:1; tot*=f; for(k=0;k<n;k++) w[k]*=f; mens.forEach(function(m){ w[m[0]]=(D-tot)*m[1]; }); return w; };      // a piombo, con mensole larghe
  var strato=function(m1,m2,rientro,D2s){ var d=[rientro], a=tratto(8,D1-rientro,m1), b=tratto(4,D2s,[[m2,1]]), k; for(k=0;k<8;k++) d.push(d[k]+a[k]); for(k=0;k<4;k++) d.push(d[8+k]+b[k]); return d; };
  var dav=strato([[1,1]],1,0,D2+.55), die=strato([[5,1]],3,.1+R()*.15,D2*.4);      // una sola mensola per faccia, a quote diverse; in cima la spalletta davanti è molto più rotta di quella dietro
  var mez=dav.map(function(v,i){ return i>=8?D1+(i-8)*.45*D2/1.8:Math.max(v,die[i])+(i%3?.22:.45); }); mez[7]=Math.min(mez[7],D1); for(i=6;i>=0;i--) mez[i]=Math.min(mez[i],mez[i+1]);
  var u=function(v){ return eB-verso*v; }; return {verso:verso,dav:dav.map(u),mez:mez.map(u),die:die.map(u)}; }
/* un corso dall'attacco (fisso) al bordo rotto e: l'ultimo blocco ha una lunghezza sua, spesso uno spigolo saltato, a volte un angolo di pochi gradi */
function corso(G,A,R,fisso,e,verso,y,h,v0,v1,col,o){ o=o||{}; if(verso*(e-fisso)<.05) return; var L=Math.min(.68+R()*1.0,verso*(e-fisso)), c=e-verso*L, lui=G.tono(col,o.tono==null?.13:o.tono);
  var pezzo=function(pts,tinta){ var P3=function(q,v){ var t=A.T(q[0],v); return [t[0],q[1],t[1]]; }, i, j, m=pts.length; for(i=0;i<m;i++){ j=(i+1)%m; G.quad(P3(pts[i],v0),P3(pts[j],v0),P3(pts[j],v1),P3(pts[i],v1),tinta); } for(i=1;i<m-1;i++){ G.tri(P3(pts[0],v0),P3(pts[i],v0),P3(pts[i+1],v0),tinta); G.tri(P3(pts[0],v1),P3(pts[i],v1),P3(pts[i+1],v1),tinta); } };
  var rett=function(a,b,tinta){ if(Math.abs(b-a)>.04) pezzo([[a,y],[b,y],[b,y+h],[a,y+h]],tinta); };
  if(o.tacca&&verso*(c-fisso)>1.2){ var t1=c-verso*R()*.08, t0=t1-verso*(.4+R()*.25); rett(fisso,t0,col); rett(t1,c,col); } else rett(fisso,c,col);
  var pts=[[c,y],[e,y],[e,y+h],[c,y+h]], caso=R();
  if(caso<.34){ var cu=Math.min(L*.6,.16+R()*.34), ch=h*(.35+R()*.45); pts=[[c,y],[e,y],[e,y+h-ch],[e-verso*cu,y+h],[c,y+h]]; }
  else if(caso<.5){ var cu2=Math.min(L*.5,.12+R()*.24), ch2=h*(.3+R()*.35); pts=[[c,y],[e-verso*cu2,y],[e,y+ch2],[e,y+h],[c,y+h]]; }
  if(o.libero&&R()<.7){ var an=verso*(.018+R()*.035), cs=Math.cos(an), sn=Math.sin(an); pts=pts.map(function(q){ return [c+(q[0]-c)*cs-(q[1]-y)*sn, y+(q[0]-c)*sn+(q[1]-y)*cs]; }); }
  pezzo(pts,lui); }
/* ---- l'arcata: pile e campate separate, ognuna con il suo stato; il canale in cima ---- */
function arcata(G,o){ var W=o.w||5, P=o.p||2.4, H=o.H||14, Th=o.T||3.2, an=o.ang||0, c=Math.cos(an), s=Math.sin(an), n=o.n, i, A={W:W,P:P,H:H,Th:Th,ry:an,c:c,s:s};
  A.X=function(k){ return k*(W+P); }; A.T=function(u,v){ return [o.x+u*c+v*s,o.z-u*s+v*c]; };
  var VEC=o.vecchia||'#c4b08c', NUO=o.nuova||'#e6cfa4'; G.tipo=1;
  for(i=0;i<=n;i++){ var h=o.pila&&o.pila[i]!=null?o.pila[i]:H; if(h<=0) continue; var t=A.T(A.X(i)+P/2,Th/2); G.scatola(t[0],-.4,t[1],P,h+.4,Th,an,(o.colPila&&o.colPila[i])||VEC); }
  for(i=0;i<n;i++){ var st=o.baia&&o.baia[i]||'ok'; if(st==='manca'||st==='parz') continue; var u0=A.X(i)+P, p0=A.T(u0,0), p1=A.T(u0+W,0), col=st==='nuova'?NUO:VEC, Hb=o.Hbaia&&o.Hbaia[i]||H;
    G.pannello(p0,p1,0,Hb,[{u:W/2,w:W-.06,b:0,h:Math.min(H*.62,Hb-1),arco:true}],Th,[A.s,A.c],col); if(Hb>H*.62+1){ var ra=(W-.06)/2, yi=Math.min(H*.62,Hb-1)-ra, cu=u0+W/2, kg; G.tipo=0; for(kg=0;kg<15;kg++){ var ag=PI*(kg+.5)/15, pg=A.T(cu+Math.cos(ag)*(ra+.42),Th/2); G.geo(new THREE.BoxGeometry(.84,(ra+.42)*PI/15-.045,Th+.16),new THREE.Matrix4().makeTranslation(pg[0],yi+Math.sin(ag)*(ra+.42),pg[1]).multiply(new THREE.Matrix4().makeRotationY(an)).multiply(new THREE.Matrix4().makeRotationZ(ag)),G.tono(col,.12)); } [u0-P/2,u0+W+P/2].forEach(function(ui,q){ if(q===0&&i>0&&(o.baia?o.baia[i-1]:'ok')!=='manca'&&(o.baia?o.baia[i-1]:'ok')!=='parz') return; var pi2=A.T(ui,Th/2); G.scatola(pi2[0],yi-.42,pi2[1],P+.4,.42,Th+.4,an,mix(col,'#f3e6cc',.25)); }); G.tipo=1; } }
  A.canale=function(u0,u1,q){ q=q||{}; var y0=q.H==null?H:q.H, col=q.col||VEC, T0=q.t0||null, T1=q.t1||null, R=dado(61+Math.round(u0*7+u1*3));
    var box=function(a,b,v,y,h,w,c){ if(b-a<.05) return; var t=A.T((a+b)/2,v); G.scatola(t[0],y,t[1],b-a,h,w,an,c||col); };
    /* un pezzo lungo in uno strato, con i capi rotti presi dalla testa: k = corso, st = strato */
    var lungo=function(a,b,v0,v1,y,h,k,st,c,o){ if(!T0&&!T1){ box(a,b,(v0+v1)/2,y,h,v1-v0,c); return; } var ea=T0?Math.max(a,T0[st][k]):a, eb=T1?T1[st][k]:b; if(eb-ea<.05) return; var m=T0&&T1?(ea+eb)/2:(T1?ea:eb);
      if(T1) corso(G,A,R,m,eb,1,y,h,v0,v1,c,o); else box(m,eb,(v0+v1)/2,y,h,v1-v0,c); if(T0) corso(G,A,R,m,ea,-1,y,h,v0,v1,c,o); else box(ea,m,(v0+v1)/2,y,h,v1-v0,c); };
    var chiaro=mix(col,'#f3e6cc',.25), scuro=mix(col,'#8d7a5c',.3);
    if(!T0&&!T1){ G.tipo=0; box(u0-.1,u1+.1,Th/2,y0-.12,.42,Th+.55,chiaro); G.tipo=1; box(u0,u1,Th/2,y0,.55,2.9); }
    else { G.tipo=0; lungo(u0-.1,u1+.1,-.275,Th*.34,y0-.12,.42,7,'die',chiaro,{tono:.05}); lungo(u0-.1,u1+.1,Th*.34,Th*.66,y0-.12,.42,7,'mez',chiaro,{tono:.05}); lungo(u0-.1,u1+.1,Th*.66,Th+.275,y0-.12,.42,7,'dav',chiaro,{tono:.05});
      G.tipo=1; lungo(u0,u1,.15,1.1,y0,.55,8,'die',col); lungo(u0,u1,1.1,2.1,y0,.55,8,'mez',scuro); lungo(u0,u1,2.1,3.05,y0,.55,8,'dav',col); }
    var muro=function(v,y,n,hc,a,b,st){ for(var k=0;k<n;k++) lungo(a(k),b,v-.25,v+.25,y+k*hc,hc,9+k,st,col); };
    var sempre=function(){ return u0; }, a0=q.tetto!=null?Math.max(q.tetto,u0):null, fine=q.fino!=null?Math.min(q.fino,u1):u1;
    muro(Th/2-1.2,y0+.55,4,.475,sempre,u1,'die'); lungo(u0,u1,Th/2+.95,Th/2+1.45,y0+.55,.3,9,'dav',col);
    if(a0!=null&&fine>a0){ var apre=a0>u0+.01;      // dove c'è la volta anche la spalletta davanti sale fino all'imposta; dove manca resta bassa
      var T1s=T1; muro(Th/2+1.2,y0+.85,4,.4,function(k){ return !apre?u0:Math.max(u0,T0||T1?a0-[1.6,1.5,1.45,.15][k]:a0-1.5+k*.45+(k%2)*.12); },fine+(fine<u1?.55:0),'dav');
      var va=a0, vb=fine; if(T0) va=Math.max(va,Math.max(T0.dav[12],T0.die[12])+.25); if(T1) vb=Math.min(vb,Math.min(T1.dav[12],T1.die[12])-.25);
      var yc=y0+2.45, k, N=9; G.tipo=1;
      for(k=0;k<N;k++){ var g0=PI*k/N, g1=PI*(k+1)/N, alto=Math.sin((g0+g1)/2), s0=va+(T0?R()*.22+(alto>.9?.55:0):apre?(T1?R()*.22+(alto>.9?.55:0):alto*.85+R()*.25):0), s1=vb-(T1?R()*.22+(alto>.9?.55:0):fine<u1?alto*.85+R()*.25:0); if(s1-s0<.2) continue;
        var Q=function(u,g,r){ var t=A.T(u,Th/2+Math.cos(g)*r); return [t[0],yc+Math.sin(g)*r,t[1]]; }, p=[Q(s0,g0,1.0),Q(s1,g0,1.0),Q(s1,g1,1.0),Q(s0,g1,1.0),Q(s0,g0,1.45),Q(s1,g0,1.45),Q(s1,g1,1.45),Q(s0,g1,1.45)];
        solido(G,p,G.tono(col,.05)); } }
    if(q.acqua&&!PL.pianoAcqua) PL.pianoAcqua={y:y0+1.05,o:A.T(u0,Th/2),u:[c,-s],v:[s,c]};      // il piano dell'acqua: serve a chi fa scorrere i riflessi (js/infografiche.js, ACQUA_AQ)
    if(q.acqua){ G.tipo=5; box(u0,u1,Th/2,y0+.55,.5,1.9,'#4d9fd0'); G.tipo=0; }
    G.tipo=0; };
  /* la muratura sotto il canale alla testa rotta: tre strati che si rompono in punti diversi; fisso = il lato attaccato al muro intero */
  A.capo=function(fisso,T,seme){ var R=dado(seme||13), verso=T.verso, y=10, k, hc=.5, scuro=mix(VEC,'#8d7a5c',.3); G.tipo=1;
    var strati=[['die',0,Th*.34,VEC],['mez',Th*.34,Th*.66,scuro],['dav',Th*.66,Th,VEC]];
    for(k=0;k<8;k++){ strati.forEach(function(st){ var E=T[st[0]], e=E[k], sopra=E[k+1], mensola=verso*(e-sopra)>.55, faccia=st[0]!=='mez';
        var sporge=faccia&&k>0&&!mensola&&verso*(E[k-1]-e)<.2&&R()<.22?.2+R()*.16:0;      // un blocco sporge di meno di un terzo, sul corso di sotto che lo porta
        corso(G,A,R,fisso,e+verso*sporge,verso,y+k*hc,hc,st[1],st[2],st[3],{tacca:faccia&&k>1&&k<7&&R()<.13,libero:mensola});
        if(mensola&&faccia&&R()<.75){ var t2=A.T(sopra+verso*(.25+R()*.3),(st[1]+st[2])/2+(R()-.5)*.3); G.scatola(t2[0],y+(k+1)*hc,t2[1],.35+R()*.35,.2+R()*.16,.4+R()*.4,an+R()*.7-.35,G.tono(VEC,.2)); } }); }
    G.tipo=0; };
  /* un pilone rimasto da solo: la cima è spezzata di sbieco, a schegge di muratura di altezze diverse (alta da un capo, bassa dall'altro) */
  A.monco=function(i,yb,yt,seme){ var R=dado(seme||17), verso=R()<.5?1:-1, us=[0,.45+R()*.2,1.0+R()*.25,1.6+R()*.25,P], vs=[0,Th*(.3+R()*.15),Th*(.62+R()*.15),Th], h=[], a, b;
    for(a=0;a<5;a++){ h[a]=[]; for(b=0;b<4;b++){ var k=us[a]/P; if(verso<0) k=1-k; var v=yt-.25-(yt-yb-.6)*k+(R()-.5)*.8; if(a===2&&b===1) v-=.5; h[a][b]=Math.max(yb+.06,Math.min(yt+.15,v)); } }      // le quote sono comuni ai pezzi vicini
    var P3=function(a,b,y){ var t=A.T(A.X(i)+us[a],vs[b]); return [t[0],y,t[1]]; }, lati=function(a0,b0,a1,b1){ G.tipo=1; G.quad(P3(a0,b0,yb),P3(a1,b1,yb),P3(a1,b1,h[a1][b1]),P3(a0,b0,h[a0][b0]),VEC); };
    for(a=0;a<4;a++){ lati(a,0,a+1,0); lati(a,3,a+1,3); } for(b=0;b<3;b++){ lati(0,b,0,b+1); lati(4,b,4,b+1); }
    for(a=0;a<4;a++) for(b=0;b<3;b++){ G.tipo=7; var col=G.tono(mix(VEC,'#8d7a5c',.25),.22), q=[P3(a,b,h[a][b]),P3(a+1,b,h[a+1][b]),P3(a+1,b+1,h[a+1][b+1]),P3(a,b+1,h[a][b+1])]; G.tri(q[0],q[1],q[2],col); G.tri(q[0],q[2],q[3],G.tono(col,.2));
      if(R()<.4){ var t=A.T(A.X(i)+(us[a]+us[a+1])/2,(vs[b]+vs[b+1])/2), y=Math.min(h[a][b],h[a+1][b],h[a][b+1],h[a+1][b+1]); G.tipo=1; G.scatola(t[0],y-.05,t[1],.4+R()*.25,.38,.4+R()*.3,an+R()*.6-.3,G.tono(VEC,.15)); } }
    G.tipo=0; };
  /* il moncone dell'arco caduto: pochi cunei che escono dal pilone i, retti dall'imposta; lato = +1 se l'arco era a destra del pilone */
  A.moncone=function(i,lato,nd,nt,seme){ var R=dado(seme||19), ra=(W-.06)/2, yi=H*.62-ra, cu=lato>0?A.X(i)+P+W/2:A.X(i)-W/2; G.tipo=0;
    [[Th*.74,nd],[Th*.26,nt]].forEach(function(f){ for(var kg=0;kg<f[1];kg++){ var ag=PI*(kg+.5)/15; if(lato>0) ag=PI-ag; var rad=kg===f[1]-1?.6+R()*.2:.84, rr=ra+rad/2, pg=A.T(cu+Math.cos(ag)*rr,f[0]); G.geo(new THREE.BoxGeometry(rad,(ra+.42)*PI/15-.045,Th*.5+.08),new THREE.Matrix4().makeTranslation(pg[0],yi+Math.sin(ag)*rr,pg[1]).multiply(new THREE.Matrix4().makeRotationY(an)).multiply(new THREE.Matrix4().makeRotationZ(ag)),G.tono(VEC,.14)); } }); };
  A.cascata=function(u,q){ q=q||{}; var y0=(q.H==null?H:q.H)+1.05, i2, tp=A.T(u,Th/2); G.tipo=5; var T=Math.sqrt(2*y0/9.8), cx, cy, tx=A.T(u,Th/2), px=0;
    var PC=new PL.Penna(G,M0(),16), an3=[], NC=26; for(i2=0;i2<=NC;i2++){ var tt=T*i2/NC, pp=A.T(u+3*tt+.1,Th/2), vx=3, vy=-9.8*tt, vl=Math.hypot(vx,vy); an3.push([V(pp[0],y0-4.9*tt*tt,pp[1]),V(s,0,c),V(-vy/vl*c,vx/vl,vy/vl*s),.95-.2*tt/T,.24+.2*tt/T]); } PL.gettoAcqua=an3.map(function(q){ return [q[0].x,q[0].y,q[0].z]; }); PC.pelle(an3,'#8cc6e4',{n:18,pieghe:9,prof:.05}); G.tipo=0; var RC=dado(77), pz=A.T(u+3*T+.2,Th/2); for(i2=0;i2<34;i2++){ var aS=RC()*6.28,qS=.3+RC()*1.7; PC.ell(V(pz[0]+Math.cos(aS)*qS,.15+RC()*(1.7-qS*.7),pz[1]+Math.sin(aS)*qS),[.1+RC()*.14,.08+RC()*.1,.1+RC()*.14],'#eef7fb'); } G.tipo=5;
    var pe=A.T(u+3*T+.4,Th/2); G.cilindro(pe[0],.0,pe[1],3.3,.08,'#4d9fd0',18); G.cilindro(pe[0],.06,pe[1],1.7,.05,'#a5d3ec',14); G.tipo=0; return pe; };
  /* i conci caduti: blocchi interi di tufo, da mezzo metro a un metro e trenta, inclinati e uno sull'altro; più fitti ai piedi della rottura (uc), radi lontano. Mai dentro un pilone né sopra le persone (fuori) */
  A.sassi=function(u0,u1,nn,seme,q){ q=q||{}; var R=dado(seme||4), i3, C=.35, alt={}, uc=q.uc==null?(u0+u1)/2:q.uc, sp=q.sp||4, fuori=q.fuori||[], TUFO=['#b49b76','#c4ad86','#a68d6b','#bfa47a','#ab9677','#cdb892'];
    var H0=function(u,v){ return alt[Math.round(u/C)+'_'+Math.round(v/C)]||0; }, gauss=function(){ return (R()+R()+R()-1.5)/1.5; }; G.tipo=0;
    for(i3=0;i3<nn*1.15;i3++){ var prova, u, v, ok=false, cl=R(), gr=cl<.13, md=cl<.55, lx=gr?1.15+R()*.6:md?.55+R()*.4:.22+R()*.26, ly=gr?.55+R()*.22:md?.3+R()*.18:.16+R()*.14, lz=gr?.65+R()*.35:md?.4+R()*.25:.2+R()*.16, r=Math.hypot(lx,lz)/2;
      for(prova=0;prova<30&&!ok;prova++){ var lontano=R()<.14; u=lontano?u0+R()*(u1-u0):uc+gauss()*sp; v=Th/2+.5+gauss()*(lontano?6:3.3); if(u<u0||u>u1) continue; ok=true;
        for(var j=0;j<=n;j++){ var hj=o.pila&&o.pila[j]!=null?o.pila[j]:H; if(hj>0&&u>A.X(j)-r*.75&&u<A.X(j)+P+r*.75&&v>-r*.75&&v<Th+r*.75) ok=false; }
        fuori.forEach(function(f){ if(Math.hypot(u-f[0],v-f[1])<f[2]+r*.6) ok=false; }); }
      if(!ok) continue;
      var m=new THREE.Matrix4().makeRotationFromEuler(new THREE.Euler((R()-.5)*.6,R()*6.28,(R()-.5)*.6,'YXZ')), e=m.elements, giu=(Math.abs(e[1])*lx+Math.abs(e[5])*ly+Math.abs(e[9])*lz)/2;
      var h0=H0(u,v), hm=Math.max(h0,H0(u+r*.5,v),H0(u-r*.5,v),H0(u,v+r*.5),H0(u,v-r*.5)), base=Math.min(.95,h0*.45+hm*.55), t=A.T(u,v);
      m.setPosition(t[0],YT(t[0],t[1])+base+giu-.1-(h0<hm?.06:0)-(h0===0&&R()<.3?ly*(.3+R()*.25):0),t[1]); var informe=R()<.22?.42:.17, angoli=[[-1,-1,-1],[1,-1,-1],[1,-1,1],[-1,-1,1],[-1,1,-1],[1,1,-1],[1,1,1],[-1,1,1]].map(function(k){ var w=V(k[0]*lx/2*(1-R()*informe),k[1]*ly/2*(1-R()*informe),k[2]*lz/2*(1-R()*informe)).applyMatrix4(m); return [w.x,w.y,w.z]; });      // conci coi canti rotti, qualche pezzo informe, qualcuno mezzo interrato
      G.tipo=7; solido(G,angoli,G.tono(TUFO[Math.floor(R()*TUFO.length)],.14)); G.tipo=0;
      for(var du=-r*.7;du<=r*.7;du+=C) for(var dv=-r*.7;dv<=r*.7;dv+=C){ var k=Math.round((u+du)/C)+'_'+Math.round((v+dv)/C); alt[k]=Math.max(alt[k]||0,base+ly*.85); } }
    /* scaglie minute attorno */
    for(i3=0;i3<nn*1.3;i3++){ var us=uc+gauss()*sp*1.7, vs=Th/2+1+gauss()*7, ts=A.T(us,vs), z=.1+R()*.2; if(us<u0-1||us>u1+1||H0(us,vs)>0||(vs>-.2&&vs<Th+.2&&us<u0+1)) continue; G.scatola(ts[0],YT(ts[0],ts[1])-.04,ts[1],z*1.6,z,z*1.2,R()*6,G.tono(TUFO[Math.floor(R()*TUFO.length)],.15)); }
    G.tipo=0; };
  /* il verde: ciuffi di foglioline che scendono da una sporgenza; punti = [u, quota, v] dell'attacco */
  A.edera=function(punti,seme){ var R=dado(seme||6), VERDI=['#4f6f31','#5f8238','#6d8f40','#456029']; G.tipo=0;
    var foglia=function(p,d,col){ var a=R()*6.28, ax=[Math.cos(a)*d,Math.sin(a)*d*.8,(R()-.5)*d], bx=[-Math.sin(a)*d*.55,Math.cos(a)*d*.45,(R()-.3)*d*.9]; G.quad([p[0]-ax[0],p[1]-ax[1],p[2]-ax[2]],[p[0]-bx[0],p[1]-bx[1],p[2]-bx[2]],[p[0]+ax[0],p[1]+ax[1],p[2]+ax[2]],[p[0]+bx[0],p[1]+bx[1],p[2]+bx[2]],col); };
    punti.forEach(function(pt){ var col=VERDI[Math.floor(R()*VERDI.length)], k, i;
      for(i=0;i<110;i++){ var t=A.T(pt[0]+(R()-.5)*1.1*(1-R()*.3),pt[2]+R()*.22); foglia([t[0],pt[1]+(R()-.45)*.42,t[1]],.075+R()*.07,G.tono(R()<.3?VERDI[2]:col,.25)); }
      for(k=0;k<5;k++){ var u=pt[0]+(R()-.5)*.9, y=pt[1], L=.5+R()*1.5, n=Math.round(L*24); for(i=0;i<n;i++){ u+=(R()-.5)*.07; y-=L/n; var t2=A.T(u+(R()-.5)*.2*(1-i/n),pt[2]+.04+R()*.1); foglia([t2[0],y,t2[1]],(.055+R()*.06)*(1-.4*i/n),G.tono(col,.3)); } } });
    G.tipo=0; };
  return A; }
/* 24 dicembre 2026 (l'utente: «da mobile la parte sotto finisce tagliata»): sul telefono il riquadro è largo il doppio dell'altezza; le tavole ora hanno quella forma e le arcate continuano oltre i bordi */
function oltre(G,A,sx,dx,qs,qd){ var pa=A.W+A.P, t, B, i, p; if(sx){ t=A.T(-sx*pa,0); p=[]; for(i=0;i<sx;i++) p.push(A.H); p.push(0); B=arcata(G,{x:t[0],z:t[1],ang:A.ry,n:sx,pila:p}); B.canale(-.2,sx*pa,qs||{}); }
  if(dx){ t=A.T(4*pa,0); p=[0]; for(i=0;i<dx;i++) p.push(A.H); B=arcata(G,{x:t[0],z:t[1],ang:A.ry,n:dx,pila:p}); B.canale(A.P,dx*pa+A.P,qd||{}); } }
/* ---- scene ---- */
function lastre(G,x0,x1,z0,z1,col){ var R=dado(17), z=z0, r=0, l=.92; G.tipo=0; G.scatola((x0+x1)/2,-.3,(z0+z1)/2,x1-x0,.28,z1-z0,0,'#7f7361'); G.tipo=7; while(z<z1){ var x=x0-(r%2)*.7; while(x<x1){ var w=1+R()*.7; G.scatola(x+w/2,-.06,z+l/2,w-.025,.06+R()*.012,l-.025,0,G.tono(col,.16)); x+=w; } z+=l; r++; } G.tipo=0; }
PL.opere.acquev={quadri:{
  /* a: le arcate in campagna, l'acqua nel canale (il coperchio manca in testa per farla vedere), un carro con due buoi sotto un'arcata, gente e pini */
  a:function(){ return arcateScena({}); },
  a493:function(){ return arcateScena({divieto:true,v:{cx:6.5,cz:6.5,w:12.6,largo:1.9,el:8,y:2.4}}); },
  fine776:function(){ return arcateScena({nuova:true,acquaOk:true,v:{cx:-3,cz:3,w:28,largo:1.9,el:42,y:0}}); },
  campo:function(){ return campoScena(false); }, partenza:function(){ return campoScena(true); },
  taglio:function(){ var G=new S(), R=dado(9), i; campagna(G,{A:70}); var A=arcata(G,{x:-16,z:-3,ang:-.22,n:4,baia:['ok','manca','manca','ok'],pila:[14,10,4.6,10,14]}); G.tipo=1;
    var Ts=testa(1,A.X(1)+2.35,A.X(1)+.85,A.X(1)+.1,21), Td=testa(-1,A.X(3)+.05,A.X(3)+.8,A.X(3)+1.25,22); A.capo(A.X(1),Ts,121); A.capo(A.X(3)+A.P,Td,122); A.moncone(1,1,3,2,1); A.moncone(3,-1,2,4,2); A.monco(2,4.6,6.5,23);
    A.canale(A.X(0),A.X(1)+.75,{acqua:true,t1:Ts}); A.canale(A.X(3)+1.15,A.X(4)+A.P,{acqua:false,t0:Td,tetto:A.X(3)+4}); oltre(G,A,2,1,{acqua:true},{tetto:0}); var pe=A.cascata(A.X(1)+.75); A.sassi(A.X(1)+1,A.X(3)+2,150,3,{uc:A.X(1)+6,sp:6.5,fuori:[[11,4.6,1],[12.9,5.6,1],[14.8,4.9,1],[16.7,5.8,1],[A.X(2)+5,A.Th+9,4]]});
    /* il pilastro mezzo demolito, la fune tesa dalla cima e i Goti che tirano */
    var tp=A.T(A.X(2)+A.P/2,A.Th/2), tc=A.T(A.X(2)+A.P/2,A.Th+3), Pn=new PL.Penna(G,M0(),6); Pn.arto(V(tp[0],5.8,tp[1]),V(tc[0]+9*Math.cos(-.22-.2),.9,tc[1]+9*Math.sin(.22+.2)+6),.035,.035,'#7a6038',true);
    var base=A.T(A.X(2)+A.P/2,A.Th+2.5); for(i=0;i<6;i++) uom(G,base[0]+4+i*1.05,base[1]+6.2+i*.3,PI+.72,'spinge',Object.assign({},GO,{scudo:null,alto:1.9,fine:14,lancia:null}));
    for(i=0;i<4;i++){ var q=A.T(A.X(1)+A.P+1.2+i*1.9,A.Th+1.1+R()*2.2); uom(G,q[0],q[1],-1.2-.2*i,'colpisce',Object.assign({},GO,{scudo:null,alto:1.9,lancia:[1,-.4,0],asta:[.55,.4],fine:14})); }
    var up=A.T(A.X(3)+1.6,A.Th/2); uom(G,up[0],up[1],.5,'colpisce',Object.assign({},GO,{scudo:null,alto:1.9,lancia:[1,-.5,0],asta:[.9,.5],fine:14}),A.H+.55);
    var ur=A.T(A.X(1)-.3,A.Th/2); uom(G,ur[0],ur[1],-.3,'spinge',Object.assign({},GO,{scudo:null,alto:1.9,lancia:[1,.6,0],asta:[1.6,.5],fine:14}),A.H+.55);
    [[12,-4,2.3,'#e8d6a8'],[17,-9,2.1,'#d98f2b'],[8,-9.4,2,'#e8d6a8']].forEach(function(t){ tenda(G,t[0],t[1],t[2],t[3]); }); fuoco(G,10.5,-6.6); uom(G,9.4,-6,1.2,'siede',Object.assign({},GO,{scudo:null,fine:14})); uom(G,11.8,-6.4,-2.4,'fermo',Object.assign({},GO,{fine:14}));
    [[-27,-12,5,1],[-8,-12,4.6,0],[-19,3,3.2,0],[26,6,4,1],[-30,6,4.4,0]].forEach(function(t,k){ albero(G,t[0],t[1],t[2],20+k,t[3]); });
    return esci(G,{cx:-3,cz:4,w:27,largo:1.7,el:12,y:8.7},{raggio:30,nb:.05},null); },
  gianicolo:function(){ var G=new S(), R=dado(41), i; campagna(G,{A:60,a:'#a9b062',b:'#8d9b55'}); var Pw=new PL.Penna(G,M0(),10);
    /* il mulino del Gianicolo: edificio, ruota grande in primo piano sul fianco, canale in legno e pietra senz'acqua, due uomini fermi con i sacchi (schema) */
    G.tipo=2; G.scatola(1.5,0,-3,13,6.2,6,0,'#d9c8a2'); G.tipo=4; G.tetto(1.5,6.2,-3,13,6,2.2,0,'#b8683f','#d9c8a2',.4); G.tipo=0; G.scatola(4.6,0,.03,1.6,3.1,.1,0,'#3a2c1c'); G.scatola(4.6,3.1,.06,2.1,.3,.16,0,'#b9a57c'); G.scatola(7,3.5,.03,.9,1,.1,0,'#3a2c1c');      // 24 dicembre 2026 (l'utente: «il mulino finisce nella casa»): la ruota gira davanti alla facciata, con l'asse nel muro
    
    var cx=-1.5, cy=3.55, rr=3.2, zr=1.5; Pw.arto(V(cx,cy,-.3),V(cx,cy,zr+1.15),.2,.2,'#5a3b24'); G.tipo=6;
    for(i=0;i<16;i++){ var a=i/16*2*PI; G.geo(new THREE.BoxGeometry(.3,1.2,1.4),new THREE.Matrix4().makeTranslation(cx,cy,zr).multiply(new THREE.Matrix4().makeRotationZ(a)).multiply(new THREE.Matrix4().makeTranslation(0,rr,0)),'#8a6238'); [zr-.8,zr+.8].forEach(function(z){ Pw.arto(V(cx,cy,z),V(cx+Math.cos(a+PI/2)*rr,cy+Math.sin(a+PI/2)*rr,z),.1,.1,'#7a5530'); }); }
    for(i=0;i<24;i++){ var a2=i/24*2*PI, a3=(i+1)/24*2*PI; [zr-.8,zr+.8].forEach(function(z){ Pw.arto(V(cx+Math.cos(a2)*rr,cy+Math.sin(a2)*rr,z),V(cx+Math.cos(a3)*rr,cy+Math.sin(a3)*rr,z),.12,.12,'#7a5530'); }); }
    /* il canale di legno sui pilastri, alla stessa distanza dal muro della ruota: arriva sopra le pale */
    G.tipo=1; [-6.6,-11,-15.4].forEach(function(x){ G.scatola(x,0,zr,1.1,7.35,1.9,0,'#cdbfa0'); G.scatola(x,7.1,zr,1.5,.3,2.2,0,'#dccfae'); }); G.tipo=6; G.scatola(-9.4,7.4,zr,15.2,.2,1.8,0,'#8a6238'); [-.8,.8].forEach(function(z){ G.scatola(-9.4,7.6,zr+z,15.2,.42,.15,0,'#7a5530'); }); G.tipo=0;
    G.tipo=1; [-1.15,1.15].forEach(function(z){ G.scatola(cx,0,zr+z,5.2,.55,.4,0,'#cdbfa0'); }); G.scatola(cx,-.05,zr,5.2,.12,1.9,0,'#8f8468'); G.tipo=0;
    sacco(G,8.6,0,1.6,1.0,'#c9ab72'); sacco(G,9.4,0,2.2,.9,'#b99a6a'); sacco(G,7.2,0,2.6,.95,'#c9ab72');
    uom(G,6.0,3.0,-.3,'fermo',Object.assign({},CON,{alto:1.78}),0); uom(G,7.6,3.6,.7,'porta',Object.assign({},CON2,{alto:1.78}),0);
    [[-18,-12,5.2,1],[14,-14,5,1],[18,6,4.8,0],[-14,10,4.6,0]].forEach(function(t,k){ albero(G,t[0],t[1],t[2],50+k,t[3]); });
    return esci(G,{cx:.2,cz:0,w:18,el:14,y:3.6},{raggio:26,nb:.04},null); },
  barche:function(){ PL.scala=.5; var G=new S(), R=dado(14), i; var rive=[[-14,'#b4a46e'],[14,'#b4a46e']];
    G.tipo=3; var fa=new THREE.Color('#9fa862'), fb=new THREE.Color('#7f9650'); for(var x=-44;x<44;x+=1.1) for(var z of [[-40,-8],[8,40]]) for(var zz=z[0];zz<z[1];zz+=1.1){ var c='#'+fa.clone().lerp(fb,Math.sin(x*.3+zz*.2)*.5+.5).getHexString(); G.quad([x,.9,zz],[x,.9,zz+1.1],[x+1.1,.9,zz+1.1],[x+1.1,.9,zz],c); } G.tipo=1;
    G.scatola(0,-.3,-8.3,90,1.4,1.2,0,'#cdbfa0'); G.scatola(0,-.3,8.3,90,1.4,1.2,0,'#cdbfa0'); G.tipo=0;
    G.tipo=5; for(var fx=-44;fx<44;fx+=.5) for(var fz=-8;fz<8;fz+=.5){ var hh=function(x,z){ return .05*Math.sin(x*.9+z*.4)+.04*Math.sin(x*.4-z*1.1); }, cc=mix('#6f7a45','#a0a463',Math.sin(fx*.6+fz*.8)*.5+.5); G.quad([fx,hh(fx,fz),fz],[fx,hh(fx,fz+.5),fz+.5],[fx+.5,hh(fx+.5,fz+.5),fz+.5],[fx+.5,hh(fx+.5,fz),fz],cc); } G.tipo=0;
    /* il ponte: pile nel fiume, arcate larghe, parapetto */
    G.tipo=1; [-5.5,5.5].forEach(function(zp){ G.scatola(-17,-.8,zp,4.2,5.4,2.2,0,'#c9b894'); }); G.pannello([-19.2,-8],[-19.2,8],-.6,4.4,[{u:2.5,w:4.6,b:.0,h:3.2,arco:true},{u:8,w:6.2,b:.0,h:4.4,arco:true},{u:13.5,w:4.6,b:.0,h:3.2,arco:true}],4.2,[1,0],'#cdbc98'); G.scatola(-17,4.4,0,4.6,.8,17,0,'#bfae8a'); G.tipo=0;
    function barca(x,z,col){ var SG=[[-4.6,.5,.3,1.2],[-3.4,1.15,-.25,.98],[-1.4,1.4,-.4,.9],[1.4,1.4,-.4,.9],[3.4,1.15,-.25,.98],[4.6,.4,.4,1.25]], P=new PL.Penna(G,new THREE.Matrix4().makeTranslation(x,0,z),12), an=SG.map(function(s){ return [V(s[0],s[3],0),V(0,-1,0),V(0,0,1),s[3]-s[2],s[1]]; }); G.tipo=0; P.pelle(an,col,{da:-PI/2,a:PI/2,n:14});
      [1,-1].forEach(function(l){ for(var k=0;k<SG.length-1;k++){ var a=SG[k],b=SG[k+1]; P.arto(V(a[0],a[3],l*a[1]),V(b[0],b[3],l*b[1]),.07,.07,'#5a3520'); } }); G.tipo=6; G.scatola(x,.82,z,9,.1,2.4,0,'#a67d50'); G.tipo=0; }
    function mulino(x){ var zz=[-2.3,2.3]; zz.forEach(function(z,k){ barca(x,z,'#7b5a38');
        G.tipo=2; G.scatola(x-2.35,.9,z+(k?.1:-.1),2.5,1.9,1.9,0,k?'#d9c8a2':'#cdb78e'); G.tipo=4; G.tetto(x-2.35,2.8,z+(k?.1:-.1),2.5,1.9,1.0,0,'#b8683f',k?'#d9c8a2':'#cdb78e',.3); G.tipo=0; G.scatola(x-1.1,.95,z+(k?.1:-.1),.08,1.45,.85,0,'#3a2c1c'); sacco(G,x+(k?2.95:2.6),.92,z+(k?.3:-.4),.7,'#c9ab72'); sacco(G,x+(k?3.4:3.1),.92,z+(k?-.3:.3),.6,'#b99a6a'); });
      /* la ruota fra le due barche: asse lungo z, pale a raggiera, mezza nell'acqua */
      var Pw=new PL.Penna(G,M0(),10), fr=(window.FASE_RUOTA||0)*PI/6, cy=.8; Pw.arto(V(x,.8,-2.7),V(x,.8,2.7),.09,.09,'#5a3b24'); G.tipo=0; for(q=0;q<24;q++) [-.62,.62].forEach(function(zs){ var a1=q/24*2*PI, a2=(q+1)/24*2*PI; Pw.arto(V(x+Math.cos(a1)*1.22,cy+Math.sin(a1)*1.22,zs),V(x+Math.cos(a2)*1.22,cy+Math.sin(a2)*1.22,zs),.055,.055,'#6b4526'); }); G.tipo=6; for(var q=0;q<12;q++){ var a=q/12*2*PI+fr; G.geo(new THREE.BoxGeometry(.55,.06,1.5),new THREE.Matrix4().makeTranslation(x,cy,0).multiply(new THREE.Matrix4().makeRotationZ(a)).multiply(new THREE.Matrix4().makeTranslation(1.3,0,0)),'#8a6238'); [-.35,.35].forEach(function(zs){ G.geo(new THREE.CylinderGeometry(.04,.04,1.1,5),new THREE.Matrix4().makeTranslation(x,cy,zs).multiply(new THREE.Matrix4().makeRotationZ(a+PI/2)).multiply(new THREE.Matrix4().makeTranslation(0,.6,0)),'#6b4526'); }); } G.tipo=0;
      uom(G,x+1.5,-2.3,PI/2,'porta',Object.assign({},CON,{alto:1.78}),.95); uom(G,x+2.0,2.75,-PI/2-.5,'fermo',Object.assign({},CON2,{alto:1.78}),.95); }
    [-7,5,17].forEach(mulino);
    /* le funi alle rive e la catena a monte */
    var Pf=new PL.Penna(G,M0(),5); [-7,5,17].forEach(function(x){ [-2.3,2.3].forEach(function(z){ Pf.arto(V(x-4.6,1.0,z),V(x-9,1.1,z*3.9),.03,.03,'#7a6038',true); }); });
    uom(G,-3,9.6,-.3,'porta',Object.assign({},CON,{alto:1.78}),.9); uom(G,5,-9.8,2.8,'lancia',Object.assign({},RO,{scudo:null,alto:1.8,fine:14}),.9); PL.cavallo(G,{x:-8,z:10,y:.9,ry:-.4,passo:0,col:'#9a8a78',crine:'#5a4a3a',sella:'#8a6a3a',fine:14,k:.8});
    [[-30,-16,5],[-6,-17,4.6],[24,-14,5],[-28,15,5.2],[20,17,4.4],[34,12,5]].forEach(function(t,k){ albero(G,t[0],t[1],t[2],40+k,k%2); });
    var Q=esci(G,{cx:2.6,cz:.5,w:17,el:29,y:1.2},{raggio:30,nb:.05},null); Q.gruppo.rotation.y=-.62; Q.gruppo.position.set(-2.4,0,3.5); return Q; },
  terme:function(){ return termeScena(false,{cx:.5,cz:1.4,w:16.6,largo:1.9,el:36,y:.4}); }, tombe:function(){ return termeScena(true,{cx:.5,cz:1,w:16.6,largo:1.9,el:34,y:.4}); },
  rovina554:function(){ return rovinaScena(true); }, rovina602:function(){ return rovinaScena(false,{cx:3,cz:4,w:16.6,largo:1.9,el:22,y:1.8}); },
  ponteggi:function(){ return ponteggiScena(false); }, ponteggi2:function(){ return ponteggiScena(false,{cx:1,cz:5,w:17.5,largo:1.9,el:16,y:6.2}); }
}};
function arcateScena(q){ var G=new S(), R=dado(5), i; campagna(G,{A:70,strada:function(z){ return -4+Math.sin(z*.1)*1.2; }}); var an=-.3, A=arcata(G,{x:-16,z:-6,ang:an,n:4,baia:q.nuova?['ok','nuova','ok','ok']:undefined});
  A.canale(A.X(0),A.X(4)+A.P,{acqua:true,tetto:q.nuova?A.X(3):A.X(2)+2}); oltre(G,A,2,q.nuova?3:1,{acqua:true},{acqua:true,tetto:q.nuova?null:0}); G.tipo=0;      // l'acqua prosegue nell'ultima campata (25 dicembre 2026: finiva contro il muro)
  /* il carro con due buoi sotto la campata di mezzo */
  var cp=A.T(A.X(1)+A.P+A.W/2,A.Th+3); PL.carro(G,cp[0]-1,cp[1]+.8,PI/2+an); [[-1.9,0],[-1.9,1.2]].forEach(function(o){ }); bue(G,cp[0]-1+.25,cp[1]+3.6,PI/2+an,'#8a5a3a',1.15); bue(G,cp[0]-1-.95,cp[1]+3.7,PI/2+an,'#c9b99a',1.15);
  uom(G,cp[0]+1.6,cp[1]+1.8,PI/2+an+.2,'passo1',Object.assign({alto:1.85,lancia:[.3,1,0],asta:[1.2,.2]},CON2)); var pa=A.T(A.X(3)+A.P+1,A.Th+4); uom(G,pa[0],pa[1],PI/2,'passo2',Object.assign({alto:1.8},CON)); uom(G,pa[0]+1.3,pa[1]+.3,PI/2,'fermo',Object.assign({alto:1.7,veste:'#a8402e',lunga:1,manto:'#e8dcc0',mantoLungo:1.2,lunghi:1,capelli:'#5a3a22'}));
  if(q.divieto){ var dp=A.T(A.X(3)+A.P+1.6,A.Th+1.6); var Pn=new PL.Penna(G,M0(),6); Pn.arto(V(dp[0]-1.4,.4,dp[1]),V(dp[0]-.4,.5,dp[1]),.1,.1,'#6b7076'); uom(G,dp[0]+1,dp[1]+.5,-PI/2-an,'colpito',Object.assign({alto:1.8},CON2,{ritocca:{L:-6}})); uom(G,dp[0]+2.8,dp[1]+1.4,PI-.4,'parla',Object.assign({},GO,{scudo:null,alto:1.95,fine:14,manto:'#1f4d7c',corona:false,ritocca:{Bd:[92,18,30]}})); uom(G,dp[0]+3.8,dp[1]+.1,PI-.9,'lancia',Object.assign({},GO,{alto:1.9,lancia:true,fine:14})); }
  if(q.nuova){ var pr=A.T(A.X(1)+A.P+A.W/2,A.Th+2.2); sacco(G,pr[0],0,pr[1],.9,'#c9ab72'); uom(G,pr[0]+.9,pr[1]+.5,.3,'fermo',Object.assign({alto:1.8,veste:'#b0372c',calzoni:'#6d5238',capelli:'#2e2218'})); }
  [[-34,-8,5.5,1],[10,-17,5,1],[30,-6,5.4,1],[-24,-1,3.6,0],[22,8,4.6,0],[-36,10,4.4,0]].forEach(function(t,k){ albero(G,t[0],t[1],t[2],11+k,t[3]); }); for(i=0;i<10;i++) cespo(G,-30+R()*60,-14+R()*30,1+R()*.8,i);
  return esci(G,Object.assign({cx:q.divieto?0:-3,cz:2,w:29,largo:1.56,el:11,y:9.1},q.v||{}),{raggio:36,nb:.05},null); }
function campoScena(parte){ var G=new S(), R=dado(8), i; campagna(G,{A:70}); var A=arcata(G,{x:-20,z:-11,ang:-.18,n:4}); A.canale(A.X(0),A.X(4)+A.P,{acqua:!parte,tetto:parte?A.X(0)+10:A.X(3)+2}); oltre(G,A,1,2,{acqua:!parte},{tetto:0});
  var T=parte?[[-2,2,2.2,'#e8d6a8'],[9,-1,2.1,'#d98f2b']]:[[-6,3,2.3,'#e8d6a8'],[3,-1,2.1,'#d98f2b'],[12,3.5,2.4,'#e8d6a8'],[-1,9,2.2,'#e8d6a8'],[9,10,2.1,'#d98f2b']]; T.forEach(function(t){ tenda(G,t[0],t[1],t[2],t[3]); });
  if(!parte){ fuoco(G,-1,4.6); fuoco(G,9,5); [[-2.3,5.6,2.2],[-.2,5.8,-2.2],[7.8,6,2.4],[10,5.3,-2.6]].forEach(function(f,k){ uom(G,f[0],f[1],f[2],k%2?'siede':'fermo',Object.assign({},GO,{scudo:null,fine:14,alto:1.9}),k%2?0:undefined); }); for(i=0;i<5;i++){ uom(G,-8+i*5.2,-5.4+R()*1.4,PI/2,'lancia',Object.assign({},GO,{alto:1.9,lancia:true,fine:14})); }
    PL.cavallo(G,{x:5,z:-5.6,y:YT(5,-5.6),ry:2.2,passo:0,col:'#7a5233',crine:'#2f2018',sella:'#2f6ea8',fine:14,k:1.1}); PL.cavallo(G,{x:15,z:6,y:YT(15,6),ry:-2.5,passo:0,col:'#5a3a26',crine:'#2f2018',sella:'#2f6ea8',fine:14,k:1.1});
    PL.carro(G,-12,7,.4); var pg=new PL.Penna(G,M0(),8); [[16,-3],[17.4,-2.4]].forEach(function(q){ G.tipo=6; pg.arto(V(q[0],.05,q[1]),V(q[0]+.1,3.6,q[1]+.2),.07,.04,'#6d4a2a'); G.quad([q[0]+.1,3.4,q[1]+.2],[q[0]+.1,2.4,q[1]+.2],[q[0]+1.7,2.5,q[1]+.1],[q[0]+1.7,3.3,q[1]+.1],'#2f6ea8'); G.tipo=0; }); }
  else { for(i=0;i<5;i++) uom(G,-3+i*2.4,5+R()*2,PI/2-.2,'porta',Object.assign({},GO,{scudo:null,fine:14,alto:1.9})); PL.carro(G,-9,2,.3); PL.carro(G,-6,7.5,-.2); for(i=0;i<3;i++) PL.cavallo(G,{x:-4+i*5,z:11.5,y:YT(-4+i*5,11.5),ry:-1.2,passo:0,col:['#7a5233','#5a3a26','#a77a4a'][i],crine:'#2f2018',sella:'#2f6ea8',fine:14,k:1.1}); fuoco(G,4,2); }
  [[-34,-14,5.5,1],[18,-14,5,1],[30,-8,5.4,1],[22,10,4.5,0],[-30,12,4.6,0],[-16,16,4.6,0]].forEach(function(t,k){ albero(G,t[0],t[1],t[2],11+k,t[3]); });
  return esci(G,{cx:2.5,cz:3.5,w:25,largo:1.5,el:17,y:5.9},{raggio:36,nb:.05},null); }
function termeScena(tombe,vt){ var G=new S(), R=dado(18), i, x, z, LB=14, LP=11; campagna(G,{A:60,dy:-2.05,a:'#a9b062',b:'#8d9b55'});
  G.tipo=7;
  /* il pavimento in lastre, con la vasca asciutta: quattro fasce attorno a un vuoto di 13 x 6,4 metri, profondo 1,9 */
  var pw=6.5, pd=3.2, dep=1.9; var hs=dep+.05; G.scatola(0,-hs,-(pd+(LP-pd)/2),2*LB,hs,LP-pd,0,'#e6dfcd'); G.scatola(0,-hs,(pd+(LP-pd)/2),2*LB,hs,LP-pd,0,'#e6dfcd'); G.scatola(-(pw+(LB-pw)/2),-hs,0,LB-pw,hs,2*pd,0,'#e6dfcd'); G.scatola(pw+(LB-pw)/2,-hs,0,LB-pw,hs,2*pd,0,'#e6dfcd');
  G.tipo=0; G.scatola(0,-.01,-(LP-1.6),2*LB-2,.03,.5,0,'#a86a3a'); G.scatola(0,-.01,(LP-1.6),2*LB-2,.03,.5,0,'#a86a3a'); (function(){ for(var a=-LB;a<=LB;a+=1.6) [[-LP,-pd],[pd,LP]].forEach(function(z){ G.scatola(a,0,(z[0]+z[1])/2,.04,.012,z[1]-z[0],0,'#a59c86'); }); for(a=-LP;a<=LP;a+=1.6){ if(Math.abs(a)<pd) [[-LB,-pw],[pw,LB]].forEach(function(x){ G.scatola((x[0]+x[1])/2,0,a,x[1]-x[0],.012,.04,0,'#a59c86'); }); else G.scatola(0,0,a,2*LB,.012,.04,0,'#a59c86'); } })(); G.tipo=7;
  G.scatola(0,-dep-.1,0,2*pw,.1,2*pd,0,'#c4b9a0'); G.scatola(0,-dep,-pd+.1,2*pw,dep,.2,0,'#ebe4d2'); G.scatola(0,-dep,pd-.1,2*pw,dep,.2,0,'#ddd5c0'); G.scatola(-pw+.1,-dep,0,.2,dep,2*pd,0,'#e3dcc9'); G.scatola(pw-.1,-dep,0,.2,dep,2*pd,0,'#e3dcc9');
  for(i=0;i<4;i++) G.scatola(pw-.4-i*.5,-dep+.3+i*.4-.4,0,.5,.5,3.2,0,'#e8e1cf');      // la scalinata
  G.tipo=0; for(i=0;i<9;i++){ var a=R()*2*PI; G.scatola((R()*2-1)*(pw-1.4),-dep-.0,(R()*2-1)*(pd-.8),.05,.04,.8+R()*1.6,R()*3,'#6a5f4a'); } G.scatola(-1.5,-dep-.0,0,.9,.03,.9,0,'#3a342a');      // le crepe e lo scarico
  var P=new PL.Penna(G,M0(),6), n=tombe?0:7; for(i=0;i<16;i++) P.ell(V((R()*2-1)*(pw-.6),-dep+.04,(R()*2-1)*(pd-.5)),[.2,.02,.12],G.tono('#a8905a',.3),[0,R()*3,0]);
  /* le mura: sul fondo e a sinistra, con grandi arcate; il lato destro e quello verso chi guarda sono tolti */
  G.tipo=2; var arc=function(n,w){ var v=[]; for(var k=0;k<n;k++) v.push({u:w/(n+1)*(k+1),w:3.6,b:0,h:7.2,arco:true}); return v; };
  G.pannello([-LB,-LP-1],[LB,-LP-1],0,12,arc(5,2*LB),1.6,[0,1],'#c8a074'); G.scatola(0,0,-LP-3,2*LB,12,1.2,0,'#6b5640'); G.pannello([-LB-1,LP],[-LB-1,-LP-1],0,12,arc(4,2*LP+1),1.6,[1,0],'#c39b70'); G.scatola(-LB-3,0,0,1.2,12,2*LP,0,'#6b5640');
  G.tipo=0; var cl=[[-LB+2.4,-LP+2.2],[-LB+2.4,LP-2.2],[LB-2.4,-LP+2.2],[-5,-LP+2.2],[5,-LP+2.2],[-5,LP-2.2],[5,LP-2.2],[-LB+2.4,0],[LB-2.4,0]];
  cl.forEach(function(c,k){ if(tombe&&k%3===1){ G.cilindro(c[0]+1.4,0,c[1]+.2,.62,.9,'#e9e2d0',12); G.cilindro(c[0]+2.6,.0,c[1]+.9,.58,.8,'#e1dac8',12); G.scatola(c[0]-.6,0,c[1]+2,.9,.9,.9,.3,'#d6ceb8'); return; } G.cilindro(c[0],0,c[1],.7,.5,'#ece5d2',12); G.cilindro(c[0],.5,c[1],.62,8.2,'#efe9dc',14,.55); G.scatola(c[0],8.7,c[1],1.6,.5,1.6,0,'#e4dcc8'); });
  if(!tombe){ uom(G,-pw-1.5,pd+1.1,-1.2,'parla',{veste:'#f1ead8',lunga:1,manto:'#e6dcc4',clamide:1,tavola:'#7c2a55',capelli:'#6b5a48',fine:14,alto:1.8}); uom(G,-pw-2.8,pd+1.4,-.6,'fermo',{veste:'#c9b38f',calzoni:'#6a5238',capelli:'#2e2218',barba:1,fine:14,alto:1.75}); uom(G,pw+1.6,pd+1.3,PI+1,'fermo',{veste:'#a8402e',lunga:1,manto:'#e8dcc0',mantoLungo:1.2,lunghi:1,capelli:'#5a3a22',fine:14}); P.ell(V(-LB+1.6,.7,-LP+1.8),[.5,.7,.5],'#b8a888'); }
  else { for(i=0;i<5;i++){ var gx=-8+i*4+(i%2)*.8, gz=(i%2?-1:1)*1.0+ (i>2?5:-5.5); G.tipo=3; G.scatola(gx,0,gz,3.4,.4,1.3,.1*i,'#6a5338'); G.scatola(gx,.4,gz,2.9,.12,.9,.1*i,'#7d6444'); G.tipo=1; [[-1.5,0],[1.5,0]].forEach(function(e){ G.scatola(gx+e[0],0,gz+e[1],.35,.5,1.0,.1*i,'#cdc3aa'); }); G.cilindro(gx,.4,gz-.6,.05,.9,'#5a3b24',5); G.scatola(gx,1.0,gz-.6,.5,.07,.07,0,'#5a3b24'); }
    uom(G,pw+3,pd+2,PI-.7,'prigione',{veste:'#4a3e30',lunga:1,manto:'#3a3226',capelli:'#d8d4cc',calvo:0,fine:14,alto:1.72}); uom(G,-pw-2.4,-pd-1.5,.9,'fermo',{veste:'#4a3e30',lunga:1,manto:'#3a3226',capelli:'#3a2a20',fine:14}); }
  G.tipo=3; for(i=0;i<(tombe?36:10);i++){ var wx=(R()*2-1)*(LB-1), wz=(R()*2-1)*(LP-1); if(Math.abs(wx)<pw+.3&&Math.abs(wz)<pd+.3) continue; P.ell(V(wx,.12,wz),[.3+R()*.3,.2,.3],G.tono(tombe?'#68863f':'#7d8a4a',.3)); }
    /* 25 dicembre 2026 (giro dei voti): più gente alla vasca asciutta e una fontana senza getto, come dice il testo del quadro; dove stesse la gente le fonti non lo dicono: è uno schema */
  (function(){ var fx=pw+3.4, fz=pd+3.6, kk;
    if(!tombe){ G.tipo=1; G.cilindro(fx,0,fz,1.0,.9,'#e9e2d0',14); G.cilindro(fx,.9,fz,1.75,.32,'#e1dac8',18); G.cilindro(fx,1.2,fz,.13,1.0,'#8a6a3a',8); G.scatola(fx-.35,2.15,fz,.8,.12,.12,0,'#8a6a3a'); G.tipo=0;
      [[fx-2.4,fz+.2,1.7,'porta','#b6a07a'],[fx-1.3,fz+1.9,PI+.5,'fermo','#a8402e'],[fx+1.9,fz+1.0,-2.3,'porta','#8aa0a8'],[-4.2,pd+2.0,.5,'parla','#c9b38f'],[-3.0,pd+1.8,-.7,'parla','#d8c9a8'],[1.6,pd+2.4,.3,'fermo','#9a5a3c'],[4.2,pd+1.9,-.4,'passo1','#c8b080']].forEach(function(f,k){ uom(G,f[0],f[1],f[2],f[3],Object.assign({},k%2?CON:CON2,{alto:1.72+(k%3)*.04,fine:14,veste:f[4]})); });
      for(kk=0;kk<5;kk++) G.cilindro(-6.2+kk*.55,0,pd+3.4,.26,.75,'#b8683f',8); }
    else { [[-3.6,4.4,.4,'fermo','#3a3226'],[-2.4,4.7,-.3,'fermo','#4a3e30'],[2.6,4.5,PI-.4,'siede','#4a3e30'],[5.5,3.4,PI+.6,'parla','#e8dcc0'],[6.7,3.0,-2.6,'fermo','#3a3226'],[-6.5,-2.0,1.2,'colpisce','#8f7a52']].forEach(function(f,k){ uom(G,f[0],f[1],f[2],f[3],Object.assign({},k%2?CON:CON2,{alto:1.72,fine:14,veste:f[4],lancia:f[3]==='colpisce'?[1,-.5,0]:null,asta:[.5,.4]})); });
      G.tipo=3; G.scatola(-8.0,0,-2.0,2.4,.35,1.3,.2,'#7a5c3c'); G.scatola(-7.8,.35,-2.0,1.8,.2,.9,.2,'#8a6c4a'); G.tipo=0; } })();
  return esci(G,Object.assign({cx:0,cz:.2,w:28,largo:1.04,el:40,y:1.1},vt||{}),{raggio:34,nb:.04},null); }
function rovinaScena(pergamena,vt){ var G=new S(), R=dado(22), i; campagna(G,{A:70,a:'#a9b062',b:'#7f9650'}); var A=arcata(G,{x:-16,z:-5,ang:-.25,n:4,baia:['ok','ok','manca','manca'],pila:[14,14,10,5,1.3],Hbaia:[14,10],colPila:[]});
  var Tr=testa(1,A.X(2)+2.35,A.X(2)+1.55,A.X(2)+1.15,31); A.capo(A.X(1)+A.P,Tr,131); A.moncone(2,1,4,2,3); A.monco(3,5,6.6,32); A.monco(4,1.3,2.6,33);
  A.canale(A.X(0),A.X(2)-.65,{acqua:false,t1:Tr,tetto:A.X(1)+1.2}); oltre(G,A,2,0,{tetto:-.2}); A.sassi(A.X(1)+A.P+1,A.X(4)+5,230,4,{uc:A.X(2)+4.5,sp:7.5,fuori:pergamena?[[A.X(2)+3,A.Th+4.5,1.3],[A.X(2)+4.4,A.Th+5.3,1.2]]:[[A.X(3)+2,A.Th+5,1.6],[A.X(2)+5,A.Th+9.6,4.4]]});
  A.edera([[A.X(1)+1.7,6.25,A.Th+.22],[A.X(2)+1.6,10,A.Th+.06],[A.X(0)+1.2,13.9,A.Th+.3]].concat(pergamena?[]:[[A.X(2)+.6,6.25,A.Th+.22],[A.X(3)+.7,5.6,A.Th+.08],[A.X(0)+1.4,6.25,A.Th+.22]]),3);
  for(i=0;i<(pergamena?4:8);i++){ var q=A.T(A.X(2)+R()*A.X(3),R()*12-3); cespo(G,q[0],q[1],.45+R()*.35,i,'#5b7d3a'); }
  if(pergamena){ var up=A.T(A.X(2)+3,A.Th+4.5); uom(G,up[0],up[1],-.5,'parla',{veste:'#efe6d2',orlo:'#7c2a55',manto:'#7c2a55',capelli:'#8f877b',barba:1,fine:14,alto:1.85,ritocca:{Bd:[96,18,40]}}); uom(G,up[0]+1.3,up[1]+.9,PI+.4,'fermo',Object.assign({alto:1.85,fine:14},RO,{scudo:null,lancia:true})); var Pn=new PL.Penna(G,M0(),8); Pn.arto(V(up[0]+.2,1.6,up[1]-.2),V(up[0]+.5,1.45,up[1]+.1),.06,.06,'#efe4c8'); }
  else { var u2=A.T(A.X(3),A.Th+5); uom(G,u2[0]+2,u2[1],.2,'fermo',Object.assign({alto:1.75},CON2,{lancia:[.2,1,0],asta:[1.7,.3]})); for(i=0;i<5;i++){ var sp=A.T(A.X(2)+2+i*1.4,A.Th+9+(i%2)*1.3); var Pm=new PL.Penna(G,M0(),8); Pm.ell(V(sp[0],.5,sp[1]),[.5,.38,.34],'#e9e3d3'); Pm.ell(V(sp[0]+.4,.62,sp[1]),[.2,.18,.17],'#d9d2c0'); } }
  [[-34,-8,5.5,1],[10,-16,5,1],[32,6,5.4,1],[-24,-1,3.6,0],[26,12,4.6,0],[-34,12,4.4,0]].forEach(function(t,k){ albero(G,t[0],t[1],t[2],11+k,t[3]); });
  return esci(G,Object.assign({cx:-2,cz:2.5,w:29,largo:1.56,el:11,y:8.9},vt||{}),{raggio:38,nb:.05},null); }
/* i ponteggi: due campate nuove (una finita, una sotto la centina), gru con la ruota, muratori su assi di legno, mattoni e calce a terra */
function ponteggiScena(fine,vt){ var G=new S(), R=dado(31), i; campagna(G,{A:70}); var A=arcata(G,{x:-16,z:-6,ang:-.3,n:4,baia:['ok','nuova','parz','ok'],pila:[14,14,10,10,14],colPila:[]});
  var Ts2=testa(1,A.X(2)+2.4,A.X(2)+1.65,A.X(2)+1.25,41), Td2=testa(-1,A.X(3),A.X(3)+.7,A.X(3)+1.05,42); A.capo(A.X(2),Ts2,141); A.capo(A.X(3)+A.P,Td2,142);
  A.canale(A.X(0),A.X(1)+A.P/2,{acqua:false}); A.canale(A.X(1)+A.P/2,A.X(2)+.9,{acqua:false,col:'#e6cfa4',t1:Ts2,tetto:A.X(1)+A.P}); A.canale(A.X(3)+1.5,A.X(4)+A.P,{acqua:false,t0:Td2,tetto:A.X(3)+1.5}); oltre(G,A,2,1,{tetto:-.2},{tetto:0});
  /* la centina di legno nella campata 2 e i conci già posati */
  var cu=A.X(2)+A.P+A.W/2, ct=A.T(cu,A.Th/2), r=A.W/2-.1, hy=H0(A)-0, i2;
  function H0(a){ return a.H*.62-r; }
  G.tipo=6; for(i2=0;i2<=12;i2++){ var ag=PI*i2/12, ux=cu+Math.cos(ag)*r, uy=hy+Math.sin(ag)*r, pp=A.T(ux,A.Th/2), g2=new THREE.Matrix4().makeTranslation(pp[0],uy,pp[1]).multiply(new THREE.Matrix4().makeRotationY(A.ry)).multiply(new THREE.Matrix4().makeRotationZ(ag+PI/2)); G.geo(new THREE.BoxGeometry(.45,.7,A.Th-.6),g2,'#a8743c'); }
  G.tipo=1; for(i2=0;i2<=12;i2++){ var ag2=PI*i2/12; if(ag2>.95&&ag2<PI-.95) continue; var rr=r+.65, u3=cu+Math.cos(ag2)*rr, y3=hy+Math.sin(ag2)*rr, p3=A.T(u3,A.Th/2); G.geo(new THREE.BoxGeometry(.9,1.0,A.Th),new THREE.Matrix4().makeTranslation(p3[0],y3,p3[1]).multiply(new THREE.Matrix4().makeRotationY(A.ry)).multiply(new THREE.Matrix4().makeRotationZ(ag2+PI/2)),'#e6cfa4'); }
  /* i pali e le assi: due palchi davanti alla campata in lavoro */
  G.tipo=6; var P2=new PL.Penna(G,M0(),5); [[-.2,0],[A.W+A.P-.4,0]].forEach(function(o2){ [0,A.Th+1.6].forEach(function(v){ [0,1].forEach(function(lv){ var a1=A.T(A.X(2)+o2[0]+lv*0,v); }); }); });
  var pal=[A.X(2)+A.P*.2, A.X(2)+A.P+A.W/2, A.X(3)+A.P*.5]; pal.forEach(function(u){ var q0=A.T(u,A.Th+1.6); P2.arto(V(q0[0],0,q0[1]),V(q0[0],13.6,q0[1]),.1,.09,'#8a6238'); }); [3.6,7.2,10.8].forEach(function(y){ var qa=A.T(pal[0],A.Th+1.6), qb=A.T(pal[2],A.Th+1.6); P2.arto(V(qa[0],y,qa[1]),V(qb[0],y,qb[1]),.07,.07,'#8a6238'); var qm=A.T((pal[0]+pal[2])/2,A.Th+2.2); G.scatola(qm[0],y,qm[1],pal[2]-pal[0]+.4,.12,1.9,A.ry,'#b88a4a'); var tw=A.T(pal[0],A.Th/2); P2.arto(V(tw[0],y,tw[1]),V(qa[0],y,qa[1]),.05,.05,'#8a6238'); });
  var rampa=A.T(A.X(3)+3,A.Th+8); P2.arto(V(rampa[0],0,rampa[1]),V(rampa[0]-8*A.c,3.6,rampa[1]+8*A.s),.09,.09,'#8a6238'); G.tipo=0;
  /* muratori: due sul palco alto con la cazzuola, due che portano mattoni, uno alla gru, un altro alla calce */
  [[pal[0]+1,A.Th+2.2,10.8,.6,'colpisce'],[pal[1]-1,A.Th+2.2,10.8,PI+.5,'colpisce'],[pal[1]+2,A.Th+2.2,7.2,.2,'porta'],[pal[0]+3,A.Th+2.2,3.6,PI,'porta']].forEach(function(m,k){ var p=A.T(m[0],m[1]); uom(G,p[0],p[1],m[3]-A.ry,m[4],Object.assign({},k%2?CON:CON2,{alto:1.85,lancia:m[4]==='colpisce'?[1,-.5,0]:null,asta:[.4,.2],fine:14}),m[2]+.12); });
  var cm=A.T(A.X(2)-3,A.Th+5); uom(G,cm[0],cm[1],.4,'porta',Object.assign({alto:1.8},CON)); uom(G,cm[0]+1.4,cm[1]-.4,1.9,'passo1',Object.assign({alto:1.8},CON2)); uom(G,cm[0]-1.8,cm[1]+.6,-.6,'parla',{veste:'#efe6d2',orlo:'#7c2a55',manto:'#7c2a55',capelli:'#8f877b',barba:1,fine:14,alto:1.85});
  /* la gru: albero inclinato, bozzello, fune e ruota a gabbia */
  var g0=A.T(A.X(3)+3,A.Th+7), Pg=new PL.Penna(G,M0(),6); G.tipo=6; Pg.arto(V(g0[0],0,g0[1]),V(g0[0]+1,13.4,g0[1]-.3),.18,.12,'#7a5530'); Pg.arto(V(g0[0]+1,12.8,g0[1]-.3),V(g0[0]-4.5,12.4,g0[1]+3),.1,.07,'#7a5530',true); Pg.arto(V(g0[0]+.6,10.8,g0[1]-.2),V(g0[0]-4.5,12.4,g0[1]+3),.03,.03,'#7a6038',true); Pg.arto(V(g0[0]-4.5,12.4,g0[1]+3),V(g0[0]-4.5,6,g0[1]+3),.03,.03,'#7a6038',true); G.geo(new THREE.BoxGeometry(.9,.6,.9),new THREE.Matrix4().makeTranslation(g0[0]-4.5,5.6,g0[1]+3),'#8f6a3a'); G.geo(new THREE.CylinderGeometry(1.5,1.5,.8,16),new THREE.Matrix4().makeTranslation(g0[0]+1.4,1.6,g0[1]-.4).multiply(new THREE.Matrix4().makeRotationX(PI/2)),'#9a6c3a'); for(i=0;i<8;i++){ var aa=i/8*PI*2; Pg.arto(V(g0[0]+1.4,1.6,g0[1]-.4),V(g0[0]+1.4+Math.cos(aa)*1.5,1.6+Math.sin(aa)*1.5,g0[1]-.4),.04,.04,'#6b4526'); } uom(G,g0[0]+1.4,g0[1]-.4,0,'corre',Object.assign({alto:1.7},CON2),.9);
  /* mattoni e calce a terra */
  G.tipo=2; for(i=0;i<14;i++){ var bp=A.T(A.X(3)+2+(i%7)*.9,A.Th+9+Math.floor(i/7)*1.2); G.scatola(bp[0],0,bp[1],.8,.55+(i%3)*.12,.55,A.ry+.1*i,'#d9a26a'); } G.tipo=3; var cp=A.T(A.X(1),A.Th+6); G.cilindro(cp[0],0,cp[1],1.5,.4,'#e8e1cf',12); G.tipo=0;
  [[-34,-8,5.5,1],[10,-17,5,1],[30,-6,5.4,1],[-24,-1,3.6,0],[22,8,4.6,0],[-36,10,4.4,0]].forEach(function(t,k){ albero(G,t[0],t[1],t[2],11+k,t[3]); });
  return esci(G,Object.assign({cx:-.5,cz:2,w:29,largo:1.56,el:11,y:8.9},vt||{}),{raggio:36,nb:.05},null); }
})();
