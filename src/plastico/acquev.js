window.FMTV='v';
/* «Gli acquedotti, tagliati e riparati»: le scene in 3D (arcate in campagna, 493, accampamento dei Goti, tagli del 537, mulini sulle barche di Belisario, sala delle terme a secco e con le tombe, rovina, restauro del 776).
   node src/plastico/scatta.mjs acque <uscita> 1000x800 36 [a,a493,campo,partenza,taglio,barche,terme,tombe,rovina554,rovina602,ponteggi,fine776]
   Sono SCHEMI: numero e forma delle campate, dove i Goti tagliarono (le fonti non lo dicono), l'accampamento, il mulino sulle barche (Procopio, Guerre V 19: due barche affiancate, la ruota fra l'una e l'altra), i ponteggi e le macchine dei muratori del 776 non seguono un rilievo o un'immagine precisa.
   Rossi i Romani, blu i Goti (colori di parte, come nelle altre tavole). */
(function(){ var S=PL.Solidi, dado=PL.dado, V=PL.v3, PI=Math.PI, M0=function(){ return new THREE.Matrix4(); };
function mix(a,b,t){ return '#'+new THREE.Color(a).lerp(new THREE.Color(b),Math.max(0,Math.min(1,t))).getHexString(); }
function YT(x,z){ return .07*Math.sin(x*.21)*Math.sin(z*.19)+.04*Math.sin(x*.8+z*.5); }
function suolo(G,x0,x1,z0,z1,p,fh,fc){ G.tipo=3; for(var x=x0;x<x1-1e-6;x+=p) for(var z=z0;z<z1-1e-6;z+=p){ var q=function(a,b){ return [a,fh(a,b),b]; }; G.quad(q(x,z),q(x,z+p),q(x+p,z+p),q(x+p,z),fc(x+p/2,z+p/2)); } G.tipo=0; }
function campagna(G,o){ o=o||{}; var A=o.A||60, dy=o.dy||0; function fc(x,z){ var n=Math.sin(x*.31+Math.sin(z*.23)*1.7)*.5+.5, m=Math.sin(z*.17+1+Math.sin(x*.11))*.5+.5, c=mix(o.a||'#b4b46a',o.b||'#8d9b55',n); c=mix(c,'#c9b78c',m*.28); if(o.strada&&Math.abs(x-o.strada(z))<1.7) c=mix('#bda57a','#a8905f',n); return c; } suolo(G,-A,A,-A,A,o.p||.9,function(x,z){ return YT(x,z)+dy; },fc); }
function esci(G,vista,o,altro,L,A){ var g=new THREE.Group(); var FM=window.FMTV||'p'; if(FM==='v'){ L=1200; A=800; } else { L=800; A=1000; vista.w*=.8; } g.add(G.maglia()); (altro||[]).forEach(function(m){ g.add(m); }); return {gruppo:g,vista:vista,opzioni:Object.assign({nb:.04,raggio:34,sole:[-.62,.62,.5],csole:[1.2,1.02,.82],ccielo:[.58,.68,.88],isole:1.15,icielo:.95,amb:.2,espo:1.06,ombra:3072},o||{}),L:L||1000,A:A||800}; }
function albero(G,x,z,h,seme,pino){ var R=dado(seme||3), y=YT(x,z); G.tipo=6; G.cilindro(x,y,z,h*.04,h*(pino?.62:.5),'#7a5a3e',6); G.tipo=3; var P=new PL.Penna(G,M0(),8), i; if(pino){ for(i=0;i<9;i++){ var a=R()*6.28,q=R()*h*.2; P.ell(V(x+Math.cos(a)*q,y+h*(.68+R()*.16),z+Math.sin(a)*q),[h*.2,h*.07,h*.2],G.tono('#4f7040',.2)); } } else for(i=0;i<10;i++){ var a2=R()*6.28,q2=R()*h*.24; P.ell(V(x+Math.cos(a2)*q2,y+h*(.55+R()*.35),z+Math.sin(a2)*q2),[h*.17,h*.14,h*.17],G.tono('#7a9250',.24)); } G.tipo=0; }
function cespo(G,x,z,r,seme,col){ var R=dado(seme||5), P=new PL.Penna(G,M0(),8), y=YT(x,z); G.tipo=3; for(var i=0;i<5;i++) P.ell(V(x+(R()-.5)*r,y+r*.35,z+(R()-.5)*r),[r*.5,r*.4,r*.5],G.tono(col||'#6f8a45',.25)); G.tipo=0; }
function uom(G,x,z,ry,posa,o,y){ return PL.uomo(G,Object.assign({x:x,z:z,y:(y==null?YT(x,z):y),ry:ry,posa:posa,fine:11},o||{})); }
var CON={veste:'#b89a68',calzoni:'#8a6a46',capelli:'#4a3323'}, CON2={veste:'#8f7a52',calzoni:'#6a5238',capelli:'#2e2218',barba:1}, RO={veste:'#b0372c',calzoni:'#6d5238',elmo:'#b9bfc2',cresta:'#cda23e',scudo:{col:'#a82a22',bordo:'#e6cb84'},lancia:true},
  GO={veste:'#2f6ea8',calzoni:'#50606c',capelli:'#a9773a',lunghi:1,barba:1,manto:'#1f4d7c',scudo:{tondo:1,col:'#1f62a3',bordo:'#dfe8ee'}};
function bue(G,x,z,ry,col,k){ var M=new THREE.Matrix4().makeTranslation(x,YT(x,z),z).multiply(new THREE.Matrix4().makeRotationY(ry||0)).multiply(new THREE.Matrix4().makeScale(k||1,k||1,k||1)), P=new PL.Penna(G,M,9), y=.95, cr='#e9dfc8';
  P.ell(V(0,y,0),[.78,.42,.36],col).ell(V(.5,y+.04,0),[.4,.4,.33],col).ell(V(-.5,y,0),[.4,.39,.34],col).ell(V(.36,y+.4,0),[.26,.2,.22],col);
  P.arto(V(.8,y+.1,0),V(1.18,y-.14,0),.18,.14,col); P.ell(V(1.3,y-.22,0),[.2,.15,.14],mix(col,'#d8c8b0',.4));
  [1,-1].forEach(function(s){ P.arto(V(1.12,y+.1,s*.1),V(1.18,y+.34,s*.31),.03,.014,cr); P.arto(V(1.18,y+.34,s*.31),V(1.22,y+.55,s*.26),.014,.008,cr); });
  [[.55,.18],[.55,-.18],[-.55,.18],[-.55,-.18]].forEach(function(q){ P.arto(V(q[0],y-.2,q[1]),V(q[0],.07,q[1]),.1,.06,col); P.ell(V(q[0],.04,q[1]),[.07,.045,.06],'#3a2c20'); });
  P.arto(V(-.85,y+.1,0),V(-1.05,y-.5,0),.04,.02,col); }
function sacco(G,x,y,z,h,col){ var M=new THREE.Matrix4().makeTranslation(x,y,z), P=new PL.Penna(G,M,9); P.ell(V(0,h*.38,0),[h*.34,h*.4,h*.3],col||'#b99a6a'); P.ell(V(0,h*.78,0),[h*.2,h*.22,h*.18],col||'#b99a6a'); }
function tenda(G,x,z,r,col){ var P=new PL.Penna(G,M0(),16), y=YT(x,z); P.pelle([[V(x,y+r*1.25,z),V(1,0,0),V(0,0,1),.05,.05],[V(x,y+r*.72,z),V(1,0,0),V(0,0,1),r*.86,r*.86],[V(x,y,z),V(1,0,0),V(0,0,1),r,r]],col,{pieghe:12,prof:.04,n:36}); P.arto(V(x,y+r*1.2,z),V(x,y+r*1.55,z),.04,.03,'#6d4a2a'); }
function fuoco(G,x,z){ var P=new PL.Penna(G,M0(),8), y=YT(x,z); G.tipo=6; for(var i=0;i<6;i++){ var a=i*1.05; P.arto(V(x+Math.cos(a)*.55,y+.07,z+Math.sin(a)*.55),V(x-Math.cos(a)*.1,y+.4,z-Math.sin(a)*.1),.07,.06,'#4a2f1c'); } G.tipo=0; P.ell(V(x,y+.4,z),[.22,.4,.22],'#f0a028').ell(V(x,y+.55,z),[.12,.34,.12],'#ffd860'); }
/* ---- l'arcata: pile e campate separate, ognuna con il suo stato; il canale in cima ---- */
function arcata(G,o){ var W=o.w||5, P=o.p||2.4, H=o.H||14, Th=o.T||3.2, an=o.ang||0, c=Math.cos(an), s=Math.sin(an), n=o.n, i, A={W:W,P:P,H:H,Th:Th,ry:an,c:c,s:s};
  A.X=function(k){ return k*(W+P); }; A.T=function(u,v){ return [o.x+u*c+v*s,o.z-u*s+v*c]; };
  var VEC=o.vecchia||'#c4b08c', NUO=o.nuova||'#e6cfa4'; G.tipo=1;
  for(i=0;i<=n;i++){ var h=o.pila&&o.pila[i]!=null?o.pila[i]:H; if(h<=0) continue; var t=A.T(A.X(i)+P/2,Th/2); G.scatola(t[0],-.4,t[1],P,h+.4,Th,an,(o.colPila&&o.colPila[i])||VEC); }
  for(i=0;i<n;i++){ var st=o.baia&&o.baia[i]||'ok'; if(st==='manca'||st==='parz') continue; var u0=A.X(i)+P, p0=A.T(u0,0), p1=A.T(u0+W,0), col=st==='nuova'?NUO:VEC, Hb=o.Hbaia&&o.Hbaia[i]||H;
    G.pannello(p0,p1,0,Hb,[{u:W/2,w:W-.06,b:0,h:Math.min(H*.62,Hb-1),arco:true}],Th,[A.s,A.c],col); }
  A.canale=function(u0,u1,q){ q=q||{}; var m=(u0+u1)/2, L=u1-u0, t=A.T(m,Th/2), y0=q.H==null?H:q.H, col=q.col||VEC; G.tipo=1;
    G.scatola(t[0],y0,t[1],L,.55,2.9,an,col); var tb=A.T(m,Th/2-1.2), tf=A.T(m,Th/2+1.2); G.scatola(tb[0],y0+.55,tb[1],L,1.9,.5,an,col); G.scatola(tf[0],y0+.55,tf[1],L,.3,.5,an,col);
    if(q.acqua){ G.tipo=5; G.scatola(t[0],y0+.55,t[1],L,.5,1.9,an,'#4d9fd0'); G.tipo=0; }
    if(q.tetto!=null){ var P2=new PL.Penna(G,M0(),12), a0=q.tetto, k, an2=[]; for(k=0;k<=4;k++){ var uu=a0+(u1-a0)*k/4, tt=A.T(uu,Th/2); an2.push([V(tt[0],y0+.55+1.9,tt[1]),V(0,1,0),V(s,0,c),1.45,1.45]); } if(u1>a0) P2.pelle(an2,col,{da:-PI/2,a:PI/2,n:10}); }
    G.tipo=0; };
  A.cascata=function(u,q){ q=q||{}; var y0=(q.H==null?H:q.H)+1.05, i2, tp=A.T(u,Th/2); G.tipo=5; var T=Math.sqrt(2*y0/9.8), cx, cy, tx=A.T(u,Th/2), px=0;
    var NC=44; for(i2=0;i2<NC;i2++){ var tt=T*i2/(NC-1), t2=T*(i2+1)/(NC-1), ox=3*tt, y=y0-4.9*tt*tt, y2=y0-4.9*t2*t2, pp=A.T(u+ox+.2,Th/2), hh=Math.max(.12,y-Math.max(0,y2))+.12; G.scatola(pp[0],Math.max(0,y2)-.05,pp[1],.45,hh,1.8-.5*tt/T,an,i2%4===0?'#a5d3ec':'#58a8d6'); }
    var pe=A.T(u+3*T+.4,Th/2); G.cilindro(pe[0],.0,pe[1],3.3,.08,'#4d9fd0',18); G.cilindro(pe[0],.06,pe[1],1.7,.05,'#a5d3ec',14); G.tipo=0; return pe; };
  A.sassi=function(u0,u1,nn,seme,sp){ var R=dado(seme||4), i3; G.tipo=1; for(i3=0;i3<nn;i3++){ var u=u0+R()*(u1-u0), v=-1+R()*(Th+3), t=A.T(u,v), z=.3+R()*(sp||1.2); G.scatola(t[0],YT(t[0],t[1])-.1,t[1],z*(1+R()),z*(.6+R()*.6),z*(.8+R()),R()*6,G.tono(R()<.3?NUO:VEC,.18)); } G.tipo=0; };
  A.edera=function(u0,u1,nn,seme,sc){ sc=sc||1; var R=dado(seme||6), P2=new PL.Penna(G,M0(),8), i3; G.tipo=3; for(i3=0;i3<nn;i3++){ var u=u0+R()*(u1-u0), t=A.T(u,Th+.1+R()*.2), y=R()*(H*.6); P2.ell(V(t[0],y+.4,t[1]),[(.7+R()*.5)*sc,(.5+R()*.5)*sc,.5*sc],G.tono('#5b7d3a',.25)); } G.tipo=0; };
  return A; }
/* ---- scene ---- */
function sasso(G,x,z){ }
PL.opere.acquev={quadri:{
  /* a: le arcate in campagna, l'acqua nel canale (il coperchio manca in testa per farla vedere), un carro con due buoi sotto un'arcata, gente e pini */
  a:function(){ return arcateScena({}); },
  a493:function(){ return arcateScena({divieto:true}); },
  fine776:function(){ return arcateScena({nuova:true,acquaOk:true}); },
  campo:function(){ return campoScena(false); }, partenza:function(){ return campoScena(true); },
  taglio:function(){ var G=new S(), R=dado(9), i; campagna(G,{A:70}); var A=arcata(G,{x:-16,z:-3,ang:-.22,n:4,baia:['ok','manca','manca','ok'],pila:[14,14,5.5,14,14]}); G.tipo=1;
    A.canale(A.X(0),A.X(1)+A.P,{acqua:true,tetto:A.X(0)+10}); A.canale(A.X(3),A.X(4)+A.P,{acqua:false,tetto:A.X(3)}); var pe=A.cascata(A.X(1)+A.P); A.sassi(A.X(1)+2,A.X(3)+1,40,3,2.4);
    /* il pilastro mezzo demolito, la fune tesa dalla cima e i Goti che tirano */
    var tp=A.T(A.X(2)+A.P/2,A.Th/2), tc=A.T(A.X(2)+A.P/2,A.Th+3), Pn=new PL.Penna(G,M0(),6); Pn.arto(V(tp[0],5.8,tp[1]),V(tc[0]+9*Math.cos(-.22-.2),.9,tc[1]+9*Math.sin(.22+.2)+6),.035,.035,'#7a6038',true);
    var base=A.T(A.X(2)+A.P/2,A.Th+2.5); for(i=0;i<6;i++) uom(G,base[0]+4+i*1.05,base[1]+6.2+i*.3,PI+.72,'spinge',Object.assign({},GO,{scudo:null,alto:1.9,fine:11,lancia:null}));
    for(i=0;i<4;i++){ var q=A.T(A.X(1)+A.P+1.2+i*1.9,A.Th+1.1+R()*2.2); uom(G,q[0],q[1],-1.2-.2*i,'colpisce',Object.assign({},GO,{scudo:null,alto:1.9,lancia:[1,-.4,0],asta:[.55,.4],fine:11})); }
    var up=A.T(A.X(3)+1.4,A.Th/2); uom(G,up[0],up[1],.5,'colpisce',Object.assign({},GO,{scudo:null,alto:1.9,lancia:[1,-.5,0],asta:[.9,.5],fine:11}),A.H+.55);
    var ur=A.T(A.X(1)+1.2,A.Th/2); uom(G,ur[0],ur[1],-.3,'spinge',Object.assign({},GO,{scudo:null,alto:1.9,lancia:[1,.6,0],asta:[1.6,.5],fine:11}),A.H+.55);
    [[12,-4,2.3,'#e8d6a8'],[17,-9,2.1,'#d98f2b'],[8,-9.4,2,'#e8d6a8']].forEach(function(t){ tenda(G,t[0],t[1],t[2],t[3]); }); fuoco(G,10.5,-6.6); uom(G,9.4,-6,1.2,'siede',Object.assign({},GO,{scudo:null,fine:11})); uom(G,11.8,-6.4,-2.4,'fermo',Object.assign({},GO,{fine:11}));
    [[-27,-12,5,1],[-8,-12,4.6,0],[-2,10,4.4,0],[26,6,4,1],[-30,6,4.4,0]].forEach(function(t,k){ albero(G,t[0],t[1],t[2],20+k,t[3]); });
    return esci(G,{cx:-5.5,cz:5,w:26,el:30,y:4},{raggio:30,nb:.05},null); },
  gianicolo:function(){ var G=new S(), R=dado(41), i; campagna(G,{A:60,a:'#a9b062',b:'#8d9b55'}); var Pw=new PL.Penna(G,M0(),10);
    /* il mulino del Gianicolo: edificio, ruota grande in primo piano sul fianco, canale in legno e pietra senz'acqua, due uomini fermi con i sacchi (schema) */
    G.tipo=2; G.scatola(3,0,-3,9,6.2,6,0,'#d9c8a2'); G.tipo=4; G.tetto(3,6.2,-3,9,6,2.2,0,'#b8683f','#d9c8a2',.4); G.tipo=0; G.scatola(3,0,.03,1.6,3.1,.1,0,'#3a2c1c');
    var cx=-3.4, cy=3.9, rr=3.6; Pw.arto(V(cx,cy,-3.2),V(cx,cy,1.4),.2,.2,'#5a3b24'); G.tipo=6;
    for(i=0;i<16;i++){ var a=i/16*2*PI; G.geo(new THREE.BoxGeometry(.3,1.3,1.5),new THREE.Matrix4().makeTranslation(cx,cy,-1).multiply(new THREE.Matrix4().makeRotationZ(a)).multiply(new THREE.Matrix4().makeTranslation(0,rr,0)),'#8a6238'); Pw.arto(V(cx,cy,-1.9),V(cx+Math.cos(a+PI/2)*rr,cy+Math.sin(a+PI/2)*rr,-1.9),.1,.1,'#7a5530'); Pw.arto(V(cx,cy,-.1),V(cx+Math.cos(a+PI/2)*rr,cy+Math.sin(a+PI/2)*rr,-.1),.1,.1,'#7a5530'); }
    for(i=0;i<24;i++){ var a2=i/24*2*PI, a3=(i+1)/24*2*PI; Pw.arto(V(cx+Math.cos(a2)*rr,cy+Math.sin(a2)*rr,-1.9),V(cx+Math.cos(a3)*rr,cy+Math.sin(a3)*rr,-1.9),.12,.12,'#7a5530'); Pw.arto(V(cx+Math.cos(a2)*rr,cy+Math.sin(a2)*rr,-.1),V(cx+Math.cos(a3)*rr,cy+Math.sin(a3)*rr,-.1),.12,.12,'#7a5530'); }
    G.tipo=1; G.scatola(-9.6,0,-1,1.1,6.2,1.9,0,'#cdbfa0'); G.scatola(-12.8,0,-1,1.1,7.4,1.9,0,'#cdbfa0'); G.tipo=6; G.scatola(-6.5,6.8,-1,7,.2,1.9,.0,'#8a6238'); G.scatola(-6.5,6.95,-1.85,7,.35,.15,0,'#7a5530'); G.scatola(-6.5,6.95,-.15,7,.35,.15,0,'#7a5530'); G.scatola(-12,7.5,-1,5,.2,1.9,0,'#8a6238'); G.tipo=0;
    G.tipo=1; G.scatola(-3.4,0,-1,2.6,.8,2.6,0,'#cdbfa0'); G.tipo=0;
    sacco(G,8.6,0,1.6,1.0,'#c9ab72'); sacco(G,9.4,0,2.2,.9,'#b99a6a'); sacco(G,7.2,0,2.6,.95,'#c9ab72');
    uom(G,6.0,3.0,-.3,'fermo',Object.assign({},CON,{alto:1.78}),0); uom(G,7.6,3.6,.7,'porta',Object.assign({},CON2,{alto:1.78}),0);
    [[-18,-12,5.2,1],[14,-14,5,1],[18,6,4.8,0],[-14,10,4.6,0]].forEach(function(t,k){ albero(G,t[0],t[1],t[2],50+k,t[3]); });
    return esci(G,{cx:-.5,cz:-.3,w:22,el:26,y:3.4},{raggio:26,nb:.04},null); },
  barche:function(){ var G=new S(), R=dado(14), i; var rive=[[-14,'#b4a46e'],[14,'#b4a46e']];
    G.tipo=3; var fa=new THREE.Color('#9fa862'), fb=new THREE.Color('#7f9650'); for(var x=-44;x<44;x+=1.1) for(var z of [[-40,-8],[8,40]]) for(var zz=z[0];zz<z[1];zz+=1.1){ var c='#'+fa.clone().lerp(fb,Math.sin(x*.3+zz*.2)*.5+.5).getHexString(); G.quad([x,.9,zz],[x,.9,zz+1.1],[x+1.1,.9,zz+1.1],[x+1.1,.9,zz],c); } G.tipo=1;
    G.scatola(0,-.3,-8.3,90,1.4,1.2,0,'#cdbfa0'); G.scatola(0,-.3,8.3,90,1.4,1.2,0,'#cdbfa0'); G.tipo=0;
    G.tipo=5; for(var fx=-44;fx<44;fx+=.5) for(var fz=-8;fz<8;fz+=.5){ var hh=function(x,z){ return .05*Math.sin(x*.9+z*.4)+.04*Math.sin(x*.4-z*1.1); }, cc=mix('#6f7a45','#a0a463',Math.sin(fx*.6+fz*.8)*.5+.5); G.quad([fx,hh(fx,fz),fz],[fx,hh(fx,fz+.5),fz+.5],[fx+.5,hh(fx+.5,fz+.5),fz+.5],[fx+.5,hh(fx+.5,fz),fz],cc); } G.tipo=0;
    /* il ponte: pile nel fiume, arcate larghe, parapetto */
    G.tipo=1; [-5.5,5.5].forEach(function(zp){ G.scatola(-17,-.8,zp,4.2,5.4,2.2,0,'#c9b894'); }); G.pannello([-19.2,-8],[-19.2,8],-.6,4.4,[{u:2.5,w:4.6,b:.0,h:3.2,arco:true},{u:8,w:6.2,b:.0,h:4.4,arco:true},{u:13.5,w:4.6,b:.0,h:3.2,arco:true}],4.2,[1,0],'#cdbc98'); G.scatola(-17,4.4,0,4.6,.8,17,0,'#bfae8a'); G.tipo=0;
    function barca(x,z,col){ var SG=[[-4.6,.5,.3,1.2],[-3.4,1.15,-.25,.98],[-1.4,1.4,-.4,.9],[1.4,1.4,-.4,.9],[3.4,1.15,-.25,.98],[4.6,.4,.4,1.25]], P=new PL.Penna(G,new THREE.Matrix4().makeTranslation(x,0,z),12), an=SG.map(function(s){ return [V(s[0],s[3],0),V(0,-1,0),V(0,0,1),s[3]-s[2],s[1]]; }); G.tipo=0; P.pelle(an,col,{da:-PI/2,a:PI/2,n:14});
      [1,-1].forEach(function(l){ for(var k=0;k<SG.length-1;k++){ var a=SG[k],b=SG[k+1]; P.arto(V(a[0],a[3],l*a[1]),V(b[0],b[3],l*b[1]),.07,.07,'#5a3520'); } }); G.tipo=6; G.scatola(x,.82,z,9,.1,2.4,0,'#a67d50'); G.tipo=0; }
    function mulino(x){ var zz=[-2.3,2.3]; zz.forEach(function(z,k){ barca(x,z,'#7b5a38');
        G.tipo=2; G.scatola(x-.2,.9,z+(k?.1:-.1),3.4,2.1,2.0,0,k?'#d9c8a2':'#cdb78e'); G.tipo=4; G.tetto(x-.2,3.0,z+(k?.1:-.1),3.4,2.0,1.1,0,'#b8683f',k?'#d9c8a2':'#cdb78e',.3); G.tipo=0; G.scatola(x-.2,1.4,z+(k?-.95:.95),.9,1.5,.08,0,'#3a2c1c'); sacco(G,x+2.6,.92,z+(k?.4:-.4),.7,'#c9ab72'); sacco(G,x+3.1,.92,z+(k?-.3:.3),.6,'#b99a6a'); });
      /* la ruota fra le due barche: asse lungo z, pale a raggiera, mezza nell'acqua */
      var Pw=new PL.Penna(G,M0(),10); Pw.arto(V(x,.8,-2.7),V(x,.8,2.7),.09,.09,'#5a3b24'); G.tipo=6; for(var q=0;q<12;q++){ var a=q/12*2*PI, cy=.8; G.geo(new THREE.BoxGeometry(.55,.06,1.5),new THREE.Matrix4().makeTranslation(x,cy,0).multiply(new THREE.Matrix4().makeRotationZ(a)).multiply(new THREE.Matrix4().makeTranslation(1.3,0,0)),'#8a6238'); [-.35,.35].forEach(function(zs){ G.geo(new THREE.CylinderGeometry(.04,.04,1.1,5),new THREE.Matrix4().makeTranslation(x,cy,zs).multiply(new THREE.Matrix4().makeRotationZ(a+PI/2)).multiply(new THREE.Matrix4().makeTranslation(0,.6,0)),'#6b4526'); }); } G.tipo=0;
      uom(G,x+1.6,-2.3,PI/2,'porta',Object.assign({},CON,{alto:1.78}),.95); uom(G,x-1.9,2.3,-PI/2,'fermo',Object.assign({},CON2,{alto:1.78}),.95); }
    [-7,5,17].forEach(mulino);
    /* le funi alle rive e la catena a monte */
    var Pf=new PL.Penna(G,M0(),5); [-7,5,17].forEach(function(x){ [-2.3,2.3].forEach(function(z){ Pf.arto(V(x-4.6,1.0,z),V(x-9,1.1,z*3.9),.03,.03,'#7a6038',true); }); });
    uom(G,-3,9.6,-.3,'porta',Object.assign({},CON,{alto:1.78}),.9); uom(G,5,-9.8,2.8,'lancia',Object.assign({},RO,{scudo:null,alto:1.8,fine:11}),.9); PL.cavallo(G,{x:-8,z:10,y:.9,ry:-.4,passo:0,col:'#9a8a78',crine:'#5a4a3a',sella:'#8a6a3a',fine:11,k:.8});
    [[-30,-16,5],[-6,-17,4.6],[24,-14,5],[-28,15,5.2],[20,17,4.4],[34,12,5]].forEach(function(t,k){ albero(G,t[0],t[1],t[2],40+k,k%2); });
    var Q=esci(G,{cx:3,cz:.5,w:21,el:40,y:.9},{raggio:30,nb:.05},null); Q.gruppo.rotation.y=-.62; Q.gruppo.position.set(-2.4,0,3.5); return Q; },
  terme:function(){ return termeScena(false); }, tombe:function(){ return termeScena(true); },
  rovina554:function(){ return rovinaScena(true); }, rovina602:function(){ return rovinaScena(false); },
  ponteggi:function(){ return ponteggiScena(false); }
}};
function arcateScena(q){ var G=new S(), R=dado(5), i; campagna(G,{A:70,strada:function(z){ return -4+Math.sin(z*.1)*1.2; }}); var an=-.3, A=arcata(G,{x:-16,z:-6,ang:an,n:4,baia:q.nuova?['ok','nuova','ok','ok']:undefined});
  A.canale(A.X(0),A.X(4)+A.P,{acqua:true,tetto:A.X(0)+10}); G.tipo=0;
  /* il carro con due buoi sotto la campata di mezzo */
  var cp=A.T(A.X(1)+A.P+A.W/2,A.Th+3); PL.carro(G,cp[0]-1,cp[1]+.8,PI/2+an); [[-1.9,0],[-1.9,1.2]].forEach(function(o){ }); bue(G,cp[0]-1+.25,cp[1]+3.6,PI/2+an,'#8a5a3a',1.15); bue(G,cp[0]-1-.95,cp[1]+3.7,PI/2+an,'#c9b99a',1.15);
  uom(G,cp[0]+1.6,cp[1]+1.8,PI/2+an+.2,'passo1',Object.assign({alto:1.85,lancia:[.3,1,0],asta:[1.2,.2]},CON2)); var pa=A.T(A.X(3)+A.P+1,A.Th+4); uom(G,pa[0],pa[1],PI/2,'passo2',Object.assign({alto:1.8},CON)); uom(G,pa[0]+1.3,pa[1]+.3,PI/2,'fermo',Object.assign({alto:1.7,veste:'#a8402e',lunga:1,manto:'#e8dcc0',mantoLungo:1.2,lunghi:1,capelli:'#5a3a22'}));
  if(q.divieto){ var dp=A.T(A.X(3)+A.P+1.6,A.Th+1.6); var Pn=new PL.Penna(G,M0(),6); Pn.arto(V(dp[0]-1.4,.4,dp[1]),V(dp[0]-.4,.5,dp[1]),.1,.1,'#6b7076'); uom(G,dp[0]+1,dp[1]+.5,-PI/2-an,'colpito',Object.assign({alto:1.8},CON2,{ritocca:{L:-6}})); uom(G,dp[0]+2.8,dp[1]+1.4,PI-.4,'parla',Object.assign({},GO,{scudo:null,alto:1.95,fine:13,manto:'#1f4d7c',corona:false,ritocca:{Bd:[92,18,30]}})); uom(G,dp[0]+3.8,dp[1]+.1,PI-.9,'lancia',Object.assign({},GO,{alto:1.9,lancia:true,fine:11})); }
  if(q.nuova){ var pr=A.T(A.X(1)+A.P+A.W/2,A.Th+2.2); sacco(G,pr[0],0,pr[1],.9,'#c9ab72'); uom(G,pr[0]+.9,pr[1]+.5,.3,'fermo',Object.assign({alto:1.8,veste:'#b0372c',calzoni:'#6d5238',capelli:'#2e2218'})); }
  [[-34,-8,5.5,1],[10,-17,5,1],[30,-6,5.4,1],[-4,12,4.5,0],[22,8,4.6,0],[-36,10,4.4,0]].forEach(function(t,k){ albero(G,t[0],t[1],t[2],11+k,t[3]); }); for(i=0;i<10;i++) cespo(G,-30+R()*60,-14+R()*30,1+R()*.8,i);
  return esci(G,{cx:-8,cz:1.8,w:34,el:34,y:8.5},{raggio:36,nb:.05},null); }
function campoScena(parte){ var G=new S(), R=dado(8), i; campagna(G,{A:70}); var A=arcata(G,{x:-20,z:-11,ang:-.18,n:4}); A.canale(A.X(0),A.X(4)+A.P,{acqua:!parte,tetto:A.X(0)+10});
  var T=parte?[[-2,2,2.2,'#e8d6a8'],[9,-1,2.1,'#d98f2b']]:[[-6,3,2.3,'#e8d6a8'],[3,-1,2.1,'#d98f2b'],[12,3.5,2.4,'#e8d6a8'],[-1,9,2.2,'#e8d6a8'],[9,10,2.1,'#d98f2b']]; T.forEach(function(t){ tenda(G,t[0],t[1],t[2],t[3]); });
  if(!parte){ fuoco(G,-1,4.6); fuoco(G,9,5); [[-2.3,5.6,2.2],[-.2,5.8,-2.2],[7.8,6,2.4],[10,5.3,-2.6]].forEach(function(f,k){ uom(G,f[0],f[1],f[2],k%2?'siede':'fermo',Object.assign({},GO,{scudo:null,fine:12,alto:1.9}),k%2?0:undefined); }); for(i=0;i<5;i++){ uom(G,-8+i*5.2,-5.4+R()*1.4,PI/2,'lancia',Object.assign({},GO,{alto:1.9,lancia:true,fine:11})); }
    PL.cavallo(G,{x:5,z:-5.6,y:YT(5,-5.6),ry:2.2,passo:0,col:'#7a5233',crine:'#2f2018',sella:'#2f6ea8',fine:12,k:1.1}); PL.cavallo(G,{x:15,z:6,y:YT(15,6),ry:-2.5,passo:0,col:'#5a3a26',crine:'#2f2018',sella:'#2f6ea8',fine:12,k:1.1});
    PL.carro(G,-12,7,.4); var pg=new PL.Penna(G,M0(),8); [[16,-3],[17.4,-2.4]].forEach(function(q){ G.tipo=6; pg.arto(V(q[0],.05,q[1]),V(q[0]+.1,3.6,q[1]+.2),.07,.04,'#6d4a2a'); G.quad([q[0]+.1,3.4,q[1]+.2],[q[0]+.1,2.4,q[1]+.2],[q[0]+1.7,2.5,q[1]+.1],[q[0]+1.7,3.3,q[1]+.1],'#2f6ea8'); G.tipo=0; }); }
  else { for(i=0;i<5;i++) uom(G,-3+i*2.4,5+R()*2,PI/2-.2,'porta',Object.assign({},GO,{scudo:null,fine:11,alto:1.9})); PL.carro(G,-9,2,.3); PL.carro(G,-6,7.5,-.2); for(i=0;i<3;i++) PL.cavallo(G,{x:-4+i*5,z:11.5,y:YT(-4+i*5,11.5),ry:-1.2,passo:0,col:['#7a5233','#5a3a26','#a77a4a'][i],crine:'#2f2018',sella:'#2f6ea8',fine:11,k:1.1}); fuoco(G,4,2); }
  [[-34,-14,5.5,1],[18,-14,5,1],[30,-8,5.4,1],[22,10,4.5,0],[-30,12,4.6,0],[-16,16,4.6,0]].forEach(function(t,k){ albero(G,t[0],t[1],t[2],11+k,t[3]); });
  return esci(G,{cx:-5,cz:1,w:35,el:33,y:5},{raggio:36,nb:.05},null); }
function termeScena(tombe){ var G=new S(), R=dado(18), i, x, z, LB=14, LP=11; campagna(G,{A:60,dy:-2.05,a:'#a9b062',b:'#8d9b55'});
  G.tipo=1;
  /* il pavimento in lastre, con la vasca asciutta: quattro fasce attorno a un vuoto di 13 x 6,4 metri, profondo 1,9 */
  var pw=6.5, pd=3.2, dep=1.9; var hs=dep+.05; G.scatola(0,-hs,-(pd+(LP-pd)/2),2*LB,hs,LP-pd,0,'#e6dfcd'); G.scatola(0,-hs,(pd+(LP-pd)/2),2*LB,hs,LP-pd,0,'#e6dfcd'); G.scatola(-(pw+(LB-pw)/2),-hs,0,LB-pw,hs,2*pd,0,'#e6dfcd'); G.scatola(pw+(LB-pw)/2,-hs,0,LB-pw,hs,2*pd,0,'#e6dfcd');
  G.tipo=0; G.scatola(0,-.01,-(LP-1.6),2*LB-2,.03,.5,0,'#a86a3a'); G.scatola(0,-.01,(LP-1.6),2*LB-2,.03,.5,0,'#a86a3a'); G.tipo=1;
  G.scatola(0,-dep-.1,0,2*pw,.1,2*pd,0,'#c4b9a0'); G.scatola(0,-dep,-pd+.1,2*pw,dep,.2,0,'#ebe4d2'); G.scatola(0,-dep,pd-.1,2*pw,dep,.2,0,'#ddd5c0'); G.scatola(-pw+.1,-dep,0,.2,dep,2*pd,0,'#e3dcc9'); G.scatola(pw-.1,-dep,0,.2,dep,2*pd,0,'#e3dcc9');
  for(i=0;i<4;i++) G.scatola(pw-.4-i*.5,-dep+.3+i*.4-.4,0,.5,.5,3.2,0,'#e8e1cf');      // la scalinata
  G.tipo=0; for(i=0;i<9;i++){ var a=R()*2*PI; G.scatola((R()*2-1)*(pw-1.4),-dep-.0,(R()*2-1)*(pd-.8),.05,.04,.8+R()*1.6,R()*3,'#6a5f4a'); } G.scatola(-1.5,-dep-.0,0,.9,.03,.9,0,'#3a342a');      // le crepe e lo scarico
  var P=new PL.Penna(G,M0(),6), n=tombe?0:7; for(i=0;i<16;i++) P.ell(V((R()*2-1)*(pw-.6),-dep+.04,(R()*2-1)*(pd-.5)),[.2,.02,.12],G.tono('#a8905a',.3),[0,R()*3,0]);
  /* le mura: sul fondo e a sinistra, con grandi arcate; il lato destro e quello verso chi guarda sono tolti */
  G.tipo=2; var arc=function(n,w){ var v=[]; for(var k=0;k<n;k++) v.push({u:w/(n+1)*(k+1),w:3.6,b:0,h:7.2,arco:true}); return v; };
  G.pannello([-LB,-LP-1],[LB,-LP-1],0,12,arc(5,2*LB),1.6,[0,1],'#c8a074'); G.scatola(0,0,-LP-3,2*LB,12,1.2,0,'#6b5640'); G.pannello([-LB-1,LP],[-LB-1,-LP-1],0,12,arc(4,2*LP+1),1.6,[1,0],'#c39b70'); G.scatola(-LB-3,0,0,1.2,12,2*LP,0,'#6b5640');
  G.tipo=0; var cl=[[-LB+2.4,-LP+2.2],[-LB+2.4,LP-2.2],[LB-2.4,-LP+2.2],[-5,-LP+2.2],[5,-LP+2.2],[-5,LP-2.2],[5,LP-2.2],[-LB+2.4,0],[LB-2.4,0]];
  cl.forEach(function(c,k){ if(tombe&&k%3===1){ G.cilindro(c[0]+1.4,0,c[1]+.2,.62,.9,'#e9e2d0',12); G.cilindro(c[0]+2.6,.0,c[1]+.9,.58,.8,'#e1dac8',12); G.scatola(c[0]-.6,0,c[1]+2,.9,.9,.9,.3,'#d6ceb8'); return; } G.cilindro(c[0],0,c[1],.7,.5,'#ece5d2',12); G.cilindro(c[0],.5,c[1],.62,8.2,'#efe9dc',14,.55); G.scatola(c[0],8.7,c[1],1.6,.5,1.6,0,'#e4dcc8'); });
  if(!tombe){ uom(G,-pw-1.5,pd+1.1,-1.2,'parla',{veste:'#f1ead8',lunga:1,manto:'#e6dcc4',clamide:1,tavola:'#7c2a55',capelli:'#6b5a48',fine:13,alto:1.8}); uom(G,-pw-2.8,pd+1.4,-.6,'fermo',{veste:'#c9b38f',calzoni:'#6a5238',capelli:'#2e2218',barba:1,fine:12,alto:1.75}); uom(G,pw+1.6,pd+1.3,PI+1,'fermo',{veste:'#a8402e',lunga:1,manto:'#e8dcc0',mantoLungo:1.2,lunghi:1,capelli:'#5a3a22',fine:12}); P.ell(V(-LB+1.6,.7,-LP+1.8),[.5,.7,.5],'#b8a888'); }
  else { for(i=0;i<5;i++){ var gx=-8+i*4+(i%2)*.8, gz=(i%2?-1:1)*1.0+ (i>2?5:-5.5); G.tipo=3; G.scatola(gx,0,gz,3.4,.4,1.3,.1*i,'#6a5338'); G.scatola(gx,.4,gz,2.9,.12,.9,.1*i,'#7d6444'); G.tipo=1; [[-1.5,0],[1.5,0]].forEach(function(e){ G.scatola(gx+e[0],0,gz+e[1],.35,.5,1.0,.1*i,'#cdc3aa'); }); G.cilindro(gx,.4,gz-.6,.05,.9,'#5a3b24',5); G.scatola(gx,1.0,gz-.6,.5,.07,.07,0,'#5a3b24'); }
    uom(G,pw+3,pd+2,PI-.7,'prigione',{veste:'#4a3e30',lunga:1,manto:'#3a3226',capelli:'#d8d4cc',calvo:0,fine:12,alto:1.72}); uom(G,-pw-2.4,-pd-1.5,.9,'fermo',{veste:'#4a3e30',lunga:1,manto:'#3a3226',capelli:'#3a2a20',fine:12}); }
  G.tipo=3; for(i=0;i<(tombe?36:10);i++){ var wx=(R()*2-1)*(LB-1), wz=(R()*2-1)*(LP-1); if(Math.abs(wx)<pw+.3&&Math.abs(wz)<pd+.3) continue; P.ell(V(wx,.12,wz),[.3+R()*.3,.2,.3],G.tono(tombe?'#68863f':'#7d8a4a',.3)); }
  return esci(G,{cx:0,cz:0,w:34,el:47,y:1.5},{raggio:34,nb:.04},null); }
function rovinaScena(pergamena){ var G=new S(), R=dado(22), i; campagna(G,{A:70,a:'#a9b062',b:'#7f9650'}); var A=arcata(G,{x:-16,z:-5,ang:-.25,n:4,baia:['ok','ok','manca','manca'],pila:[14,14,10,6,2],colPila:[]});
  A.canale(A.X(0),A.X(2)+A.P/2,{acqua:false,tetto:A.X(0)+14}); A.sassi(A.X(2),A.X(4)+3,70,4,2.1); A.edera(A.X(0),A.X(2)+A.P,pergamena?3:6,3,.35);
  for(i=0;i<(pergamena?4:8);i++){ var q=A.T(A.X(2)+R()*A.X(3),R()*12-3); cespo(G,q[0],q[1],.45+R()*.35,i,'#5b7d3a'); }
  /* il mulino sul pendio, con la ruota ferma e il canaletto a secco */
  G.tipo=2; G.scatola(20,0,-6,7,4.4,5.2,0,'#d9c8a2'); G.tipo=4; G.tetto(20,4.4,-6,7,5.2,1.9,0,'#b8683f','#d9c8a2',.4); G.tipo=0; var Pw=new PL.Penna(G,M0(),10); G.tipo=6; for(i=0;i<12;i++){ var a=i/12*2*PI; G.geo(new THREE.BoxGeometry(.18,1.1,.9),new THREE.Matrix4().makeTranslation(15.7,2.3,-6).multiply(new THREE.Matrix4().makeRotationZ(a)).multiply(new THREE.Matrix4().makeTranslation(0,2.0,0)),'#8a6238'); Pw.arto(V(15.7,2.3,-6.0),V(15.7+Math.sin(a)*(-2.0),2.3+Math.cos(a)*2.0,-6.0),.05,.05,'#6b4526'); } G.tipo=0;
  G.tipo=1; G.scatola(12.5,1.2,-6,5,.4,1.2,0,'#cdbfa0'); G.scatola(12.5,1.5,-6.7,5,.5,.3,0,'#cdbfa0'); G.scatola(12.5,1.5,-5.3,5,.5,.3,0,'#cdbfa0'); G.tipo=0;
  if(pergamena){ var up=A.T(A.X(2)+3,A.Th+4.5); uom(G,up[0],up[1],-.5,'parla',{veste:'#efe6d2',orlo:'#7c2a55',manto:'#7c2a55',capelli:'#8f877b',barba:1,fine:13,alto:1.85,ritocca:{Bd:[96,18,40]}}); uom(G,up[0]+1.3,up[1]+.9,PI+.4,'fermo',Object.assign({alto:1.85,fine:12},RO,{scudo:null,lancia:true})); var Pn=new PL.Penna(G,M0(),8); Pn.arto(V(up[0]+.2,1.6,up[1]-.2),V(up[0]+.5,1.45,up[1]+.1),.06,.06,'#efe4c8'); }
  else { var u2=A.T(A.X(3),A.Th+5); uom(G,u2[0]+2,u2[1],.2,'fermo',Object.assign({alto:1.75},CON2,{lancia:[.2,1,0],asta:[1.7,.3]})); for(i=0;i<5;i++){ var sp=A.T(A.X(2)+2+i*1.4,A.Th+9+(i%2)*1.3); var Pm=new PL.Penna(G,M0(),8); Pm.ell(V(sp[0],.5,sp[1]),[.5,.38,.34],'#e9e3d3'); Pm.ell(V(sp[0]+.4,.62,sp[1]),[.2,.18,.17],'#d9d2c0'); } }
  [[-34,-8,5.5,1],[10,-16,5,1],[32,6,5.4,1],[-4,12,4.5,0],[26,12,4.6,0],[-34,12,4.4,0]].forEach(function(t,k){ albero(G,t[0],t[1],t[2],11+k,t[3]); });
  return esci(G,{cx:-8,cz:1,w:38,el:31,y:6},{raggio:38,nb:.05},null); }
/* i ponteggi: due campate nuove (una finita, una sotto la centina), gru con la ruota, muratori su assi di legno, mattoni e calce a terra */
function ponteggiScena(fine){ var G=new S(), R=dado(31), i; campagna(G,{A:70}); var A=arcata(G,{x:-16,z:-6,ang:-.3,n:4,baia:['ok','nuova','parz','ok'],pila:[14,14,14,14,14],colPila:[]});
  A.canale(A.X(0),A.X(1)+A.P/2,{acqua:false,tetto:A.X(0)+14}); A.canale(A.X(1)+A.P/2,A.X(2)+A.P,{acqua:false,col:'#e6cfa4',tetto:A.X(1)+A.P}); A.canale(A.X(3),A.X(4)+A.P,{acqua:false,tetto:A.X(3)});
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
  [[pal[0]+1,A.Th+2.2,10.8,.6,'colpisce'],[pal[1]-1,A.Th+2.2,10.8,PI+.5,'colpisce'],[pal[1]+2,A.Th+2.2,7.2,.2,'porta'],[pal[0]+3,A.Th+2.2,3.6,PI,'porta']].forEach(function(m,k){ var p=A.T(m[0],m[1]); uom(G,p[0],p[1],m[3]-A.ry,m[4],Object.assign({},k%2?CON:CON2,{alto:1.85,lancia:m[4]==='colpisce'?[1,-.5,0]:null,asta:[.4,.2],fine:11}),m[2]+.12); });
  var cm=A.T(A.X(2)-3,A.Th+5); uom(G,cm[0],cm[1],.4,'porta',Object.assign({alto:1.8},CON)); uom(G,cm[0]+1.4,cm[1]-.4,1.9,'passo1',Object.assign({alto:1.8},CON2)); uom(G,cm[0]-1.8,cm[1]+.6,-.6,'parla',{veste:'#efe6d2',orlo:'#7c2a55',manto:'#7c2a55',capelli:'#8f877b',barba:1,fine:12,alto:1.85});
  /* la gru: albero inclinato, bozzello, fune e ruota a gabbia */
  var g0=A.T(A.X(3)+3,A.Th+7), Pg=new PL.Penna(G,M0(),6); G.tipo=6; Pg.arto(V(g0[0],0,g0[1]),V(g0[0]+1,13.4,g0[1]-.3),.18,.12,'#7a5530'); Pg.arto(V(g0[0]+1,12.8,g0[1]-.3),V(g0[0]-4.5,12.4,g0[1]+3),.1,.07,'#7a5530',true); Pg.arto(V(g0[0]+.6,10.8,g0[1]-.2),V(g0[0]-4.5,12.4,g0[1]+3),.03,.03,'#7a6038',true); Pg.arto(V(g0[0]-4.5,12.4,g0[1]+3),V(g0[0]-4.5,6,g0[1]+3),.03,.03,'#7a6038',true); G.geo(new THREE.BoxGeometry(.9,.6,.9),new THREE.Matrix4().makeTranslation(g0[0]-4.5,5.6,g0[1]+3),'#8f6a3a'); G.geo(new THREE.CylinderGeometry(1.5,1.5,.8,16),new THREE.Matrix4().makeTranslation(g0[0]+1.4,1.6,g0[1]-.4).multiply(new THREE.Matrix4().makeRotationX(PI/2)),'#9a6c3a'); for(i=0;i<8;i++){ var aa=i/8*PI*2; Pg.arto(V(g0[0]+1.4,1.6,g0[1]-.4),V(g0[0]+1.4+Math.cos(aa)*1.5,1.6+Math.sin(aa)*1.5,g0[1]-.4),.04,.04,'#6b4526'); } uom(G,g0[0]+1.4,g0[1]-.4,0,'corre',Object.assign({alto:1.7},CON2),.9);
  /* mattoni e calce a terra */
  G.tipo=2; for(i=0;i<14;i++){ var bp=A.T(A.X(3)+2+(i%7)*.9,A.Th+9+Math.floor(i/7)*1.2); G.scatola(bp[0],0,bp[1],.8,.55+(i%3)*.12,.55,A.ry+.1*i,'#d9a26a'); } G.tipo=3; var cp=A.T(A.X(1),A.Th+6); G.cilindro(cp[0],0,cp[1],1.5,.4,'#e8e1cf',12); G.tipo=0;
  [[-34,-8,5.5,1],[10,-17,5,1],[30,-6,5.4,1],[-4,12,4.5,0],[22,8,4.6,0],[-36,10,4.4,0]].forEach(function(t,k){ albero(G,t[0],t[1],t[2],11+k,t[3]); });
  return esci(G,{cx:-8,cz:1.8,w:34,el:34,y:8.5},{raggio:36,nb:.05},null); }
})();
