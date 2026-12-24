/* Le navi: galee da guerra tardoantiche e navi da carico, a pezzi tondi. Metri; la prua guarda verso +x.
   Forme: la galea (sperone, dritto di poppa ricurvo, un ordine di remi, vela quadra) e' uno schema; la nave da carico segue il rilievo Torlonia e l'affresco della Isis Giminiana (src/testi/dossier/infografiche-disegni.md, 2).
   PL.galea(G,{x,z,ry,...}), PL.oneraria(G,{...}), PL.mare(G,{...}) ; opera «navi»: tavole a 16 direzioni per le flotte viste dall'alto e le scene di Giovanni */
(function(){ var S=PL.Solidi, dado=PL.dado, V=PL.v3, PI=Math.PI;
/* l'onda: quota del mare in (x,z) */
/* 23 dicembre 2026, sera (l'utente: «le onde con il vento»): creste spezzate, più ripide sottovento, tutte dallo stesso vento (verso +x) */
function hh(i,j){ var q=Math.sin(i*127.1+j*311.7)*43758.5453; return q-Math.floor(q); }
function ru(x,z){ var i=Math.floor(x), j=Math.floor(z), a=x-i, b=z-j; a=a*a*(3-2*a); b=b*b*(3-2*b); return (hh(i,j)*(1-a)+hh(i+1,j)*a)*(1-b)+(hh(i,j+1)*(1-a)+hh(i+1,j+1)*a)*b; }
function cresta(s){ var q=s/(2*PI); q-=Math.floor(q); return q<.62?Math.pow(q/.62,1.7):Math.pow((1-q)/.38,1.25); }
function onda(x,z,k){ k=k==null?1:k; var u=x*.95+z*.3, w1=ru(x*.05+3,z*.07)*7, w2=ru(x*.11,z*.13+9)*5, f=.45+1.1*ru(x*.07+7,z*.1+4); return k*(.62*f*(cresta(u*.52+w1)-.42)+.2*(cresta(u*1.25-z*.35+w2)-.42)+.1*(ru(x*.9,z*1.1)-.5)); }
function mare(G,o){ var p=o.p||.3, a=new THREE.Color(o.a||'#245f74').convertSRGBToLinear(), b=new THREE.Color(o.b||'#4f93a1').convertSRGBToLinear(), sch=new THREE.Color('#e6f2f0').convertSRGBToLinear(), k=o.k==null?1:o.k, nx=Math.round((o.x1-o.x0)/p), nz=Math.round((o.z1-o.z0)/p), N=[], x,z,i,j;
  function H(x,z){ return onda(x,z,k)+k*.07*(ru(x*2.3+z*.6,z*3.1)-.5); }
  for(i=0;i<=nx;i++) for(j=0;j<=nz;j++){ x=o.x0+i*p; z=o.z0+j*p; var h=onda(x,z,1), f=Math.max(0,Math.min(1,.42+h*1.25)), c=a.clone().lerp(b,f*f*(3-2*f)), t=ru(x*1.7,z*2.6+4), t2=ru(x*4.2+2,z*5.5), w=Math.max(0,Math.min(1,(h-(o.rada?.27:.2))*5.5))*Math.max(0,Math.min(1,(t*.65+t2*.5-.42)*3.4)); c.lerp(sch,Math.min(.9,w));
    var st=Math.max(0,ru(x*.22+z*.05,z*1.5-x*.35)-.72)*Math.max(0,t2-.35)*(o.rada?1.1:2.2); c.lerp(sch,Math.min(.4,st));
    if(o.scie) o.scie.forEach(function(e){ var dx=(x-e[0])/e[2], dz=(z-e[1])/e[3], d=Math.sqrt(dx*dx+dz*dz); if(d<1.32&&d>.7) c.lerp(sch,(1-Math.abs(d-.98)/.32)*Math.max(0,Math.min(.85,(t*.6+t2*.7-.3)*1.7))); });
    var n=V(H(x-.06,z)-H(x+.06,z),.12,H(x,z-.06)-H(x,z+.06)).normalize(); N.push([x,H(x,z),z,n.x,n.y,n.z,c.r,c.g,c.b]); }
  function m(q){ G.p.push(q[0],q[1],q[2]); G.n.push(q[3],q[4],q[5]); G.c.push(q[6],q[7],q[8]); G.t.push(9); }
  for(i=0;i<nx;i++) for(j=0;j<nz;j++){ var A=N[i*(nz+1)+j],B=N[i*(nz+1)+j+1],C=N[(i+1)*(nz+1)+j+1],D=N[(i+1)*(nz+1)+j]; m(A);m(B);m(C);m(A);m(C);m(D); } }
/* ciò che sta sotto il pelo dell'acqua si taglia (navi che affondano): da = primo vertice da guardare */
function taglia(G,da){ var p=G.p.splice(da*3), n=G.n.splice(da*3), c=G.c.splice(da*3), t=G.t.splice(da), i, k; for(i=0;i<t.length;i+=3){ var L=[], O=[]; for(k=0;k<3;k++){ var q=(i+k)*3; L.push([p[q],p[q+1],p[q+2],n[q],n[q+1],n[q+2],c[q],c[q+1],c[q+2]]); }
    for(k=0;k<3;k++){ var A=L[k], B=L[(k+1)%3]; if(A[1]>=0) O.push(A); if((A[1]>=0)!==(B[1]>=0)){ var f=A[1]/(A[1]-B[1]); O.push(A.map(function(v,m){ return v+(B[m]-v)*f; })); } }
    for(k=1;k+1<O.length;k++) [O[0],O[k],O[k+1]].forEach(function(v){ G.p.push(v[0],v[1],v[2]); G.n.push(v[3],v[4],v[5]); G.c.push(v[6],v[7],v[8]); G.t.push(t[i]); }); } }
/* lo scafo per sezioni: [x, mezza larghezza, quota chiglia, quota bordo] */
function scafo(P,sz,col,o){ o=o||{}; var an=sz.map(function(s){ return [V(s[0],s[3],0),V(0,-1,0),V(0,0,1),s[3]-s[2],s[1]]; });
  P.pelle(an,col,{da:-PI/2,a:PI/2,n:14});
  if(o.fascia) [1,-1].forEach(function(l){ for(var i=0;i<sz.length-1;i++){ var a=sz[i],b=sz[i+1], q=function(s){ return V(s[0],s[3]-.28*(s[3]-s[2]),l*s[1]*.985); }; P.arto(q(a),q(b),.075,.075,o.fascia); } });
  [1,-1].forEach(function(l){ for(var i=0;i<sz.length-1;i++){ var a=sz[i],b=sz[i+1]; P.arto(V(a[0],a[3],l*a[1]),V(b[0],b[3],l*b[1]),.085,.085,o.bordo||'#5a3520'); } }); }
function ponte(G,M,sz,giu,col){ var tp=G.tipo; G.tipo=6; for(var i=0;i<sz.length-1;i++){ var a=sz[i],b=sz[i+1], q=function(s,l){ var v=V(s[0],s[3]-giu,l*s[1]*.93).applyMatrix4(M); return [v.x,v.y,v.z]; }; G.quad(q(a,-1),q(a,1),q(b,1),q(b,-1),col); G.quad(q(a,-1),q(b,-1),q(b,1),q(a,1),col); } G.tipo=tp; }
/* vela quadra gonfia verso la prua; g gonfiezza; strappi per le bruciate */
function vela(P,x,y0,y1,l0,l1,g,col,o){ o=o||{}; var an=[],n=10,i; for(i=0;i<=n;i++){ var f=i/n, y=y1+(y0-y1)*f, w=l1+(l0-l1)*f, b=Math.sin(Math.PI*(.12+.8*f))*g; an.push([V(x+b*.35,y,0),V(1,0,0),V(0,0,1),b+.03,w]); }
  P.pelle(an,col,{da:-PI/2,a:PI/2,n:16}); for(i=-3;i<=3;i++){ var z=i/3.4*l1, pr=null; for(var j=0;j<=n;j+=2){ var f2=j/n, w2=l1+(l0-l1)*f2, b2=Math.sin(Math.PI*(.12+.8*f2))*g, s=i/3.4, q=V(x+b2*.35+(b2+.05)*Math.sqrt(1-s*s),y1+(y0-y1)*f2,w2*s); if(pr) P.arto(pr,q,.022,.022,o.corde||'#a08a62',true); pr=q; } }
  P.arto(V(x,y1+.05,-l1-.4),V(x,y1+.05,l1+.4),.1,.1,'#5a3b24'); }
function M4(o){ return new THREE.Matrix4().makeTranslation(o.x||0,o.y||0,o.z||0).multiply(new THREE.Matrix4().makeRotationY(o.ry||0)).multiply(new THREE.Matrix4().makeRotationZ(o.becc||0)).multiply(new THREE.Matrix4().makeRotationX(o.rollio||0)).multiply(new THREE.Matrix4().makeScale(o.k||1,o.k||1,o.k||1)); }
var SG=[[-10.2,.25,1.5,3.1],[-9,.95,.2,2.35],[-7,1.6,-.35,1.8],[-3.5,2,-.55,1.55],[0,2.1,-.6,1.5],[3.5,2,-.55,1.55],[7,1.45,-.35,1.75],[9,.8,-.1,2.05],[10.2,.16,.25,2.35]];
function galea(G,o){ var M=M4(o), P=new PL.Penna(G,M,o.fine||9), c=o.col||{}, sc=c.scafo||'#7b4a2a', i; G.tipo=8; scafo(P,SG,sc,{fascia:c.fascia||'#c79a4c',bordo:c.bordo||'#4e2f1c'}); G.tipo=0; ponte(G,M,SG,.32,'#a67d50');
  /* sperone, dritto di poppa che si arriccia, occhio */
  P.arto(V(9.4,.1,0),V(12.1,.02,0),.3,.1,c.sperone||'#b98a3a'); P.arto(V(10.1,2.2,0),V(10.9,3.3,0),.16,.12,sc).arto(V(10.9,3.3,0),V(10.6,4,0),.12,.1,sc);
  var pr=V(-10.1,2.9,0); [[-10.9,3.9],[-11,5],[-10.4,5.9],[-9.5,6.2],[-9,5.8]].forEach(function(q,k){ var n=V(q[0],q[1],0); P.arto(pr,n,.2-.025*k,.18-.025*k,c.poppa||sc); pr=n; });
  [1,-1].forEach(function(l){ P.disco(V(8.9,1.35,l*.86),V(.45,0,l),.24,.2,'#f1e9d4',.06).disco(V(8.95,1.35,l*.91),V(.45,0,l),.11,.11,'#23303a',.06); });
  /* remi */
  if(o.remi!==false) [1,-1].forEach(function(l){ for(i=0;i<12;i++){ var x=-6.2+i*1.08, w=2.02-Math.max(0,Math.abs(x+.3)-3.6)*.15, a=o.remi==='su'?1:0; P.arto(V(x,1.15,l*w),V(x-(o.remo||.9),a?2.6:-.15,l*(w+2.9)),.045,.05,'#c7a067',true); if(!a) P.ell(V(x-(o.remo||.9)*1.02,-.18,l*(w+2.98)),[.09,.05,.32],'#d8b57c'); } });
  /* timoni */ [1,-1].forEach(function(l){ P.arto(V(-8.6,2.7,l*1.2),V(-9.8,-.1,l*1.75),.07,.07,'#6b4526').ell(V(-9.9,-.2,l*1.78),[.16,.75,.07],'#6b4526',[0,0,-.4]); });
  /* albero e vela */
  var h=o.albero===false?0:8.6; if(h){ P.arto(V(.6,1.1,0),V(.6,h+1.2,0),.14,.09,'#5a3b24'); if(o.vela===false) P.arto(V(.75,h,-3.3),V(.75,h,3.3),.26,.26,c.vela||'#efe4c8').arto(V(.6,h+.2,-3.7),V(.6,h+.2,3.7),.09,.09,'#5a3b24'); else vela(P,.75,2.9,h,3.7,3.4,o.gonfia||1.5,c.vela||'#efe4c8',{corde:c.corde}); if(c.segno&&o.vela!==false) P.disco(V(2.55,5.7,0),V(1,.02,0),.95,.95,c.segno,.04);
    [[9.6,2.3,0],[-8.6,2.6,.9],[-8.6,2.6,-.9]].forEach(function(q){ P.arto(V(.6,h+.9,0),V(q[0],q[1],q[2]),.022,.022,'#6a5236',true); });
    if(c.drappo) for(i=0;i<4;i++) P.disco(V(.6+(i+.5)*.42,h+1.25+.09*Math.sin(i*1.4),0),V(0,0,1),.26,.24-.05*i,c.drappo,.03); }
  /* casotto di poppa */
  if(o.casotto!==false) P.pelle([[V(-7.6,1.7,0),V(0,1,0),V(0,0,1),1.5,1.05],[V(-5.7,1.55,0),V(0,1,0),V(0,0,1),1.4,1.12]],c.tenda||'#b5533c',{da:-PI/2,a:PI/2,n:10});
  if(o.scudi) [1,-1].forEach(function(l){ for(i=0;i<10;i++){ var x=-5.4+i*1.12, w=2.06-Math.max(0,Math.abs(x+.3)-3.6)*.14; P.disco(V(x,1.62,l*(w+.06)),V(0,.05,l),.36,.36,o.scudi[1],.05).disco(V(x,1.62,l*(w+.09)),V(0,.05,l),.29,.29,o.scudi[0],.05); } });
  return {M:M,P:P,su:function(x,z){ return V(x,1.24,z||0).applyMatrix4(M); }}; }
/* l'oneraria: scafo panciuto, poppa a collo d'oca, vela con gli imbrogli, artemone */
var SO=[[-9.2,.5,1.9,4.1],[-8,1.7,.1,3.5],[-5.5,2.6,-.7,2.9],[-2,3,-.95,2.6],[2,3,-.95,2.6],[5.5,2.5,-.7,2.9],[8,1.5,.1,3.4],[9.6,.3,1.4,4]];
/* la nave del VI secolo, dal mosaico del porto di Classe (Sant'Apollinare Nuovo): scafo a mezzaluna dorato coi cinti rossi e bruni, le due estremità alzate, una sola vela quadra bianca a riquadri, due remi-timone,
   una piccola croce in cima all'albero; né collo d'oca né artemone. Le misure non le dà: proporzioni nostre (24 dicembre 2026) */
var SOT=[[-9,.4,3.3,5.6],[-7.9,1.45,1.1,4.35],[-5.4,2.5,-.45,3.1],[-2,3,-.95,2.6],[2,3,-.95,2.6],[5.4,2.45,-.45,3.1],[7.9,1.35,1.1,4.35],[9.1,.3,3.3,5.7]];
function oneraria(G,o){ var M=M4(o), P=new PL.Penna(G,M,o.fine||9), T=o.tarda, ST=T?SOT:SO, sc=o.scafo||(T?'#d0a049':'#c4873e'), i; G.tipo=8; scafo(P,ST,sc,{fascia:T?'#9a3324':'#8a3a22',bordo:T?'#6b3a22':'#74291c'}); G.tipo=0; ponte(G,M,ST,.5,'#b18a59');
  var pr=V(-9.1,3.9,0); if(!T) (function(){ var cu=new THREE.CatmullRomCurve3([V(-9.1,3.7,0),V(-10.05,5,0),V(-10.25,6.1,0),V(-9.8,6.95,0),V(-9.05,7.15,0),V(-8.45,6.7,0)]), n=o.hd?22:7; for(var k=1;k<=n;k++){ var p=cu.getPoint(k/n), f=k/n; P.arto(pr,p,.27-.13*(k-1)/n,.27-.13*f,'#8a3323'); pr=p; } })(); if(!T) P.ell(pr,[.34,.17,.16],'#efe4c8').arto(V(9.5,3.6,0),V(10.3,4.9,0),.24,.16,'#8a3323'); else P.arto(V(-8.9,5,0),V(-9.5,6.3,0),.2,.12,'#8a3323').arto(V(9,5,0),V(9.6,6.4,0),.2,.12,'#8a3323');
  G.scatola; if(!T) P.pelle([[V(-7.9,3,0),V(0,1,0),V(0,0,1),1.7,1.25],[V(-5.4,2.4,0),V(0,1,0),V(0,0,1),1.9,1.45]],'#c79b5e',{da:-PI/2,a:PI/2,n:8});
  [1,-1].forEach(function(l){ P.arto(V(-7.6,3.7,l*1.8),V(-9.3,-.3,l*2.3),.1,.1,'#5a3520').ell(V(-9.5,-.5,l*2.34),[.24,1.05,.1],'#5a3520',[0,0,-.4]); });
  P.arto(V(.2,1.6,0),V(.2,11.6,0),.19,.12,'#5a3b24'); vela(P,.4,4.3,10.2,4.6,4.4,o.gonfia||2,o.vela||'#f3ead5'); if(T) P.arto(V(.2,11.5,0),V(.2,12.7,0),.07,.07,'#d9b45a').arto(V(.2,12.25,-.38),V(.2,12.25,.38),.07,.07,'#d9b45a'); else P.pelle([[V(.3,11.5,0),V(1,0,0),V(0,0,1),.03,.12],[V(.55,10.3,0),V(1,0,0),V(0,0,1),.35,3.8]],o.vela||'#eadfc6',{da:-PI/2,a:PI/2,n:8});
  if(!T){ P.arto(V(6.6,2.8,0),V(9.8,6.9,0),.12,.08,'#5a3b24'); vela(P,9.4,4.5,6.7,1.35,1.3,.7,'#eadfc6'); }
  [[9.2,3.9,0],[-7.4,3.6,1.6],[-7.4,3.6,-1.6]].forEach(function(q){ P.arto(V(.2,11,0),V(q[0],q[1],q[2]),.026,.026,'#6a5236',true); }); if(!T) (function(){ var n=o.hd?16:5, L=2.4, q=function(f,t){ return V(.25+f*L,11.6+t*.3*(1-f)+.12*Math.sin(f*7),.14*Math.sin(f*8)).applyMatrix4(M).toArray(); }; G.tipo=0; for(var k=0;k<n;k++){ var a=k/n,b=(k+1)/n; G.quad(q(a,-1),q(b,-1),q(b,1),q(a,1),'#a5342b'); } })();
  if(o.carico!==false&&!o.hd){ var R=dado(3); for(i=0;i<14;i++){ var x=-3.6+(i%7)*1.05,z=i<7?-1:1; P.ell(V(x+R()*.2,2.35,z*(1+R()*.3)),[.42,.4,.46],['#b8693f','#c98a55','#d9c08a'][i%3]); } }
  if(o.hd){ var R2=dado(12), bo=function(x){ for(var q=0;q<ST.length-1;q++) if(x<=ST[q+1][0]){ var f=(x-ST[q][0])/(ST[q+1][0]-ST[q][0]); return [ST[q][1]+(ST[q+1][1]-ST[q][1])*f,ST[q][3]+(ST[q+1][3]-ST[q][3])*f]; } return [.4,4]; }, b, l;
    /* parapetto a montanti, cinte, teste delle travi del ponte */
    [1,-1].forEach(function(l){ var pr=null; for(var x=-7.6;x<8.3;x+=.62){ b=bo(x); var p0=V(x,b[1]+.02,l*b[0]), p1=V(x,b[1]+.62,l*(b[0]+.03)); P.arto(p0,p1,.045,.045,'#6b3f22',true); if(pr) P.arto(pr,p1,.065,.065,'#8a5028',true); pr=p1; }
      [.18,.48].forEach(function(h,k){ pr=null; for(x=-8.4;x<8.8;x+=.8){ b=bo(x); var g=V(x,b[1]-h*(b[1]+.9)*.8,l*b[0]*(k?.955:.995)); if(pr) P.arto(pr,g,.1,.1,k?'#5c2c1c':'#8a3a22',true); pr=g; } });
      for(x=-5.4;x<6;x+=1.6){ b=bo(x); P.arto(V(x,b[1]-.62,l*(b[0]*.9)),V(x,b[1]-.62,l*(b[0]+.2)),.12,.12,'#5a3520'); } });
    /* anfore coricate nella paglia, sacchi, casse, matasse di cima */
    function anf(x,y,z,a,c){ var d=V(Math.cos(a),0.1,Math.sin(a)); P.ell(V(x,y,z),[.4,.24,.24],c,[0,-a,0]).arto(V(x,y,z).addScaledVector(d,.3),V(x,y,z).addScaledVector(d,.68),.1,.085,c).arto(V(x,y,z).addScaledVector(d,-.3),V(x,y,z).addScaledVector(d,-.58),.12,.03,c); P.arto(V(x,y+.18,z).addScaledVector(d,.22),V(x,y+.14,z).addScaledVector(d,.56),.03,.03,c,true); }
    for(l=0;l<2;l++) for(i=0;i<(l?8:18);i++){ var q=i%(l?4:9), w=Math.floor(i/(l?4:9)); anf(1.7+q*.52+(l?.26:0),2.42+l*.36,(w?.95:-.95)+(R2()-.5)*.1+(l?(w?-.2:.2):0),w?-PI/2:PI/2,['#b8693f','#c98a55','#a95c38','#cf9a68'][Math.floor(R2()*4)]); }
    for(i=0;i<11;i++) P.ell(V(-4.4+(i%4)*.78+R2()*.1,2.42+Math.floor(i/8)*.42,(i%8<4?-1.35:1.35)+(R2()-.5)*.2),[.48,.3,.36],['#d9c79a','#cdb888','#e2d3ab'][i%3],[0,R2(),0]);
    [[-1.2,-.1,1.1],[-2.3,.2,.8]].forEach(function(q){ G.tipo=6; G.geo(new THREE.BoxGeometry(q[2],.62,.8),new THREE.Matrix4().multiplyMatrices(M,new THREE.Matrix4().makeTranslation(q[0],2.42,q[1])),'#9a6f42'); G.tipo=0; });
    [[4.9,1.3],[-5,1.9]].forEach(function(q){ for(var k=0;k<3;k++) for(var a=0;a<12;a++){ var a0=a/12*2*PI,a1=(a+1)/12*2*PI,rr=.42-.04*k; P.arto(V(q[0]+Math.cos(a0)*rr,2.2+k*.1,q[1]+Math.sin(a0)*rr),V(q[0]+Math.cos(a1)*rr,2.2+k*.1,q[1]+Math.sin(a1)*rr),.055,.055,'#d8bf8a',true); } });
    /* sartie con le griselle, scotte, anelli della vela */
    [1,-1].forEach(function(l){ var c0=V(.2,10.4,0), pp=[-1.6,-.8,.6,1.4].map(function(x){ b=bo(x); return V(x,b[1]+.1,l*b[0]); }); pp.forEach(function(e){ P.arto(c0,e,.03,.03,'#5b452c',true); }); for(i=1;i<13;i++){ var f=i/14; [[0,1],[2,3]].forEach(function(e){ P.arto(pp[e[0]].clone().lerp(c0,f),pp[e[1]].clone().lerp(c0,f),.018,.018,'#6a5236',true); }); }
      P.arto(V(.75,4.3,l*4.5),V(-6.4,3.5,l*2.2),.028,.028,'#6a5236',true); P.arto(V(.4,10.2,l*4.4),V(-6.8,3.6,l*1.9),.022,.022,'#6a5236',true); });
    for(i=1;i<8;i++) for(l=-3;l<=3;l++){ var fy=i/8, bz=Math.sin(PI*(.12+.8*fy))*(o.gonfia||2), sz2=l/3.4; P.ell(V(.4+bz*.35+(bz+.09)*Math.sqrt(1-sz2*sz2),10.2-5.9*fy,4.4*sz2*(1+.02*fy)),[.07,.09,.09],'#8a6a3e'); }
    /* il dritto di prua con l'occhio, il collo d'oca */
    [1,-1].forEach(function(l){ P.disco(V(8.35,2.75,l*1.22),V(.5,0,l),.34,.26,'#f1e9d4',.05).disco(V(8.4,2.75,l*1.27),V(.5,0,l),.15,.15,'#2a2f33',.05); }); }
  return {M:M,su:function(x,z){ return V(x,2.1,z||0).applyMatrix4(M); }}; }
PL.galea=galea; PL.oneraria=oneraria; PL.mare=mare; PL.ondaMare=onda;
/* i Vandali in giallo oro (l'utente: «i Vandali di altro colore?»): i colori delle flotte servono solo a distinguerle */
var RO={scafo:'#7d3a28',fascia:'#e3b85a',vela:'#f6ecd6',segno:'#b5281f',drappo:'#c22f24',tenda:'#c23a2c',bordo:'#54251a'}, VA={scafo:'#33474c',fascia:'#efc02f',vela:'#f4c22c',drappo:'#f4c22c',tenda:'#e0ac1f',bordo:'#22333a',poppa:'#efc02f',corde:'#b98a1c'}, VU={scafo:'#4b4538',fascia:'#6b6048',vela:'#c9ad6d',bordo:'#2f2a20',tenda:'#5a4a30'};
var EL=48;
/* tavola: 16 direzioni in due file da 8; caselle da 24 m di lato e 20 di alto sullo schermo */
function tavola(f){ var G=new S(), SE=Math.sin(EL*PI/180), c=26, a=22; for(var k=0;k<16;k++) f(G,{x:c*(k%8+.5),z:(Math.floor(k/8)*a+a*.62)/SE,ry:-k*PI/8,fine:7});
  var g=new THREE.Group(); g.add(G.maglia()); return {gruppo:g,vista:{cx:c*4,cz:a/SE,w:c*8,el:EL},opzioni:{nb:.05,raggio:110,sole:[-.55,.75,.35],amb:.32,espo:1.12},L:1920,A:Math.round(1920*a*2/(c*8))}; }
/* trentadue direzioni in quattro file da otto: le navi piccole delle carte girano senza scatti */
function tavola32(f){ var G=new S(), SE=Math.sin(EL*PI/180), c=26, a=22; for(var k=0;k<32;k++) f(G,{x:c*(k%8+.5),z:(Math.floor(k/8)*a+a*.62)/SE,ry:-k*PI/16,fine:12,hd:1});
  var g=new THREE.Group(); g.add(G.maglia()); return {gruppo:g,vista:{cx:c*4,cz:a*2/SE,w:c*8,el:EL},opzioni:{nb:.05,raggio:150,sole:[-.55,.75,.35],amb:.32,espo:1.14},L:1920,A:Math.round(1920*a*4/(c*8))}; }
function gente(G,N,L,o){ L.forEach(function(q){ var p=N.su(q[0],q[1]); PL.uomo(G,Object.assign({x:p.x,y:p.y,z:p.z,ry:q[2],posa:q[3],alto:o.alto||1.8,fine:q[5]||12},o.tipo,q[4]||{})); }); }
var UV={veste:'#dba823',calzoni:'#5b4a35',capelli:'#b08040',lunghi:1,barba:1,scudo:{tondo:1,col:'#f2c42e',bordo:'#33474c'},lancia:true}, UR={veste:'#c23a2c',calzoni:'#7b5a3c',elmo:'#c3c8c8',cresta:'#d9b04c',scudo:{col:'#c22f24',bordo:'#f2d78c'},lancia:true};
var GIO={veste:'#efe6d2',orlo:'#c22f24',corazza:'#b9bec0',calzoni:'#7b5a3c',manto:'#a3241f',elmo:'#d5d0b8',cresta:'#c22f24',pennacchio:'#c22f24',scudo:{col:'#c22f24',bordo:'#f2d78c'},spada:true};
function relitto(G,x,z,ry,seme){ var R=dado(seme),P=new PL.Penna(G,new THREE.Matrix4().makeTranslation(x,onda(x,z)+.05,z).multiply(new THREE.Matrix4().makeRotationY(ry)),7); for(var i=0;i<7;i++) P.arto(V((R()-.5)*5,R()*.15,(R()-.5)*4),V((R()-.5)*7,R()*.25,(R()-.5)*4),.1,.08,['#2c211a','#4a3324','#6b4a2c'][i%3]); }
function scenaG(passo){ var G=new S(); mare(G,{x0:-21,x1:21,z0:-42,z1:26,p:.16,scie:[[-7,2.9,11.6,3.3],[11.2,-1.6,10.8,3.3]]}); 
  var N=galea(G,{x:-7,z:2.5,y:.3,ry:.1,becc:-.035,rollio:.05,col:RO,fine:12,vela:false,remi:'giu',scudi:['#c22f24','#f2d78c']}), W=galea(G,{x:11.2,z:-1.9,y:.2,ry:PI+.3,col:VA,fine:12,vela:false,scudi:['#f2c42e','#33474c']}), W2=galea(G,{x:-15,z:-13,y:.1,ry:.55,col:VA,fine:9,scudi:['#f2c42e','#33474c']}); galea(G,{x:9,z:-24,ry:PI-.3,col:RO,fine:7,vela:false});
  gente(G,W,[[8.2,0,0,'parla',{lancia:null,manto:'#33474c',clamide:1,orlo:'#efc02f',veste:'#e8bd45',scudo:null,elmo:'#c9a34e',cresta:false,alto:2},16],[6.4,-.6,0,'lancia'],[6.3,.7,0,'colpisce'],[4.4,-.9,0,'lancia'],[4.2,.6,0,'lancia'],[2.2,0,0,'fermo'],[-1.5,.8,0,'lancia'],[-3,-.7,0,'lancia']],{tipo:UV});
  gente(G,W2,[[7,.4,0,'lancia'],[6,-.7,0,'lancia'],[3.6,.7,0,'lancia'],[-1,0,0,'arco',{lancia:null,scudo:null,arco:1}]],{tipo:UV});
  /* Vandali gia' saliti a prua della nave romana, i Romani a terra */
  gente(G,N,passo%2?[[6.9,.2,PI,'passo2'],[5.3,-.7,PI,'colpisce'],[4.6,.8,PI,'lancia'],[7.9,-.3,PI,'lancia']]:[[7.4,.2,PI,'passo1'],[5.9,-.7,PI,'lancia'],[5,.8,PI,'colpisce'],[8.2,-.3,PI,'lancia']],{tipo:UV}); gente(G,N,passo%2?[[3.1,.6,0,'lancia'],[3.4,-.8,0,'colpisce']]:[[2.9,.6,0,'colpisce'],[3,-.8,0,'lancia']],{tipo:UR}); [[.2,.9],[-5,-.8]].forEach(function(q,k){ var p=N.su(q[0],q[1]); PL.uomo(G,Object.assign({},UR,{x:p.x,y:p.y+.12,z:p.z,ry:k*2,giu:1.5,lancia:null,scudo:null})); });
  function gio(o){ PL.uomo(G,Object.assign({alto:2.05,fine:20},GIO,o)); }
  var g0=N.su(-1.2,.35), g1=N.su(-1.2,1.75);
  if(passo===0) gio({x:g0.x,y:g0.y,z:g0.z,ry:-.25,posa:'colpisce'});
  if(passo===1) gio({x:g0.x+.25,y:g0.y,z:g0.z+.1,ry:-.1,posa:'colpisce',ritocca:{L:20,Bd:[62,18,6],Bs:[60,14,60]},spada:[1,.05,0]});
  if(passo===2) gio({x:g1.x,y:g1.y+.42,z:g1.z,ry:-1.2,posa:'parla',ritocca:{Bd:[128,34,8],Bs:[14,22,40]},spada:[.25,1,.2]});
  if(passo===3) gio({x:-8.1,y:2.35,z:6.1,ry:-1.15,giu:-.35,posa:'corre',ritocca:{Bd:[120,34,20],Bs:[70,30,30]}});
  if(passo===4) gio({x:-7.9,y:.75,z:7.8,ry:-1.05,giu:-1.15,posa:'corre',ritocca:{Bd:[150,24,10],Bs:[140,24,16]}});
  if(passo===5||passo===6){ var P=new PL.Penna(G,new THREE.Matrix4(),9), R=dado(5), X0=-7.8, Z0=9, y0=onda(X0,Z0); for(var i=0;i<(passo===5?300:0);i++){ var a=R()*6.28, v=R(), al=Math.pow(R(),.7), d=(.25+v*.9)*(.35+al*.9), h=2.5*al*(1-v*.55), g=.05+.13*(1-al)*R(); P.ell(V(X0+Math.cos(a)*d,y0+h,Z0+Math.sin(a)*d*.8),[g,g*1.35,g],['#f3f9f8','#d9ebeb','#b9d8dc'][i%3]); }
    for(i=0;i<(passo===5?150:210);i++){ var b=R()*6.28, e=(passo===5?1.1:.7)+R()*(passo===5?.8:2), xx=X0+Math.cos(b)*e*1.25, zz=Z0+Math.sin(b)*e; P.ell(V(xx,onda(xx,zz)+.05,zz),[.1+R()*.2,.05,.08+R()*.13],['#e6f1f0','#c4dde0'][i%2]); } P.disco(V(-5.9,onda(-5.9,9.9)+.18,9.9),V(.15,1,.35),.36,.52,'#f2d78c',.05).disco(V(-5.9,onda(-5.9,9.9)+.23,9.9),V(.15,1,.35),.3,.45,'#c22f24',.05); }
  relitto(G,2.2,10.4,.4,3);
  var g=new THREE.Group(); g.add(G.maglia()); return {gruppo:g,vista:{cx:-3.7,cz:3,w:18.5,el:25,y:3},opzioni:{nb:.05,raggio:60,sole:[-.62,.6,.5],csole:[1.18,.96,.74],isole:1.15,icielo:.9,amb:.24,espo:1.08},L:1300,A:1040}; }
/* una nave che cola a picco in otto momenti (colonne), prua a sinistra e prua a sinistra di sbieco (righe): si solleva la prua, si rovescia, restano assi e naufraghi. Schema */
function tavolaGiu(col,o2){ var G=new S(), SE=Math.sin(EL*PI/180), c=26, a=22, g=new THREE.Group(), k; for(k=0;k<16;k++){ var f=(k%8)/7, X=c*(k%8+.5), Z=(Math.floor(k/8)*a+a*.62)/SE, ry=-(k<8?8:9)*PI/8, da=G.t.length, R=dado(31+k%8);
    if(k%8<7) galea(G,Object.assign({x:X,z:Z,ry:ry,y:-.25-1.2*f-5.4*f*f,becc:.05+.95*f*f+.16*f,rollio:.12+.62*f,col:col,vela:false,casotto:f<.5,fine:7,remi:o2.remi===false||f>.45?false:'giu'},o2)); taglia(G,da);
    var P=new PL.Penna(G,new THREE.Matrix4().makeTranslation(X,0,Z),6), i, n=Math.round(4+f*15); G.tipo=0; for(i=0;i<n;i++){ var q=R()*6.28, d=(1.6+R()*6.4)*(.45+.55*f), x=Math.cos(q)*d*1.15, z=Math.sin(q)*d, l=.5+R()*1.3, b=R()*3; P.arto(V(x-Math.cos(b)*l,.06,z-Math.sin(b)*l),V(x+Math.cos(b)*l,.12,z+Math.sin(b)*l),.13,.11,[col.scafo,'#8a6238','#6b4526'][i%3]); }
    for(i=0;i<Math.round(2+f*7);i++){ var q2=R()*6.28, d2=(2.5+R()*5)*(.6+.4*f), x2=Math.cos(q2)*d2, z2=Math.sin(q2)*d2; P.ell(V(x2,.3,z2),[.27,.3,.27],'#d9a67c').ell(V(x2,.46,z2),[.29,.2,.29],'#5a3b24').arto(V(x2,.1,z2+.2),V(x2+.5,.6,z2+.3),.1,.08,'#d9a67c'); }
    for(i=0;i<44;i++){ var q3=R()*6.28, d3=(5.2+R()*2.6)*(1-.28*f); P.ell(V(Math.cos(q3)*d3*1.35*(1-.35*f),.03,Math.sin(q3)*d3*.62),[.35+R()*.5,.05,.18+R()*.28],['#eef7f5','#d3e6e6'][i%2]); } }
  g.add(G.maglia()); return {gruppo:g,vista:{cx:c*4,cz:a/SE,w:c*8,el:EL},opzioni:{nb:.05,raggio:110,sole:[-.55,.75,.35],amb:.32,espo:1.12},L:1920,A:Math.round(1920*a*2/(c*8))}; }
var ARSO={scafo:'#2b211b',fascia:'#3b2c22',bordo:'#1d1613',vela:'#3a2f27',tenda:'#2a211b',sperone:'#3a2f24',poppa:'#251c17'};
PL.opere.navi={quadri:{
  giu:function(){ return tavolaGiu(RO,{}); },
  giuarse:function(){ return tavolaGiu(ARSO,{remi:false}); },
  romane:function(){ return tavola(function(G,o){ galea(G,Object.assign({col:RO,vela:false},o)); }); },
  romanevela:function(){ return tavola(function(G,o){ galea(G,Object.assign({col:RO},o)); }); },
  vandale:function(){ return tavola(function(G,o){ galea(G,Object.assign({col:VA},o)); }); },
  vuote:function(){ return tavola(function(G,o){ galea(G,Object.assign({col:VU,remi:false,k:.8},o)); }); },
  arse:function(){ return tavola(function(G,o){ galea(G,Object.assign({col:{scafo:'#2b211b',fascia:'#3b2c22',bordo:'#1d1613',vela:'#3a2f27',tenda:'#2a211b',sperone:'#3a2f24',poppa:'#251c17'},vela:false,remi:false,casotto:false,rollio:.16},o)); }); },
  onerarie:function(){ return tavola(function(G,o){ oneraria(G,Object.assign({},o)); }); },
  mercanti:function(){ return tavola32(function(G,o){ oneraria(G,Object.assign({gonfia:2.3},o)); }); },
  mercantitardi:function(){ return tavola32(function(G,o){ oneraria(G,Object.assign({gonfia:2.3,tarda:1},o)); }); },
  mare:function(){ var G=new S(), g=new THREE.Group(); mare(G,{x0:-108,x1:108,z0:-100,z1:100,p:.42,a:'#1d5267',b:'#4a93a2',rada:1}); g.add(G.maglia()); return {gruppo:g,vista:{cx:0,cz:0,w:210,el:EL},opzioni:{nb:.05,raggio:200,sole:[-.62,.5,.5],csole:[1.15,.98,.8],amb:.3,espo:1.02},L:1600,A:1066}; },
  nave:function(){ var G=new S(); mare(G,{x0:-30,x1:30,z0:-80,z1:22,p:.13,a:'#1d5a70',b:'#58a5ae',scie:[[.2,.5,10.6,3.7]]}); var N=oneraria(G,{x:0,z:0,y:.1,ry:.34,becc:.035,rollio:.05,fine:18,gonfia:2.4,hd:1,scafo:'#b87a3c'});
    var EQ=[[-6.9,.9,.1,'spinge',{veste:'#c7a878',capelli:'#d0c8bc',barba:2},.95],[-3.4,-.5,.5,'parla',{veste:'#efe4cc',clavi:'#8a2f3a',manto:'#7a3b2e',capelli:'#4a3222'},0],[-5.1,-1.2,-.4,'fermo',{veste:'#6f8a94',capelli:'#33241c',barba:1},.2],[-.5,1.6,1.2,'sale',{veste:'#b98a52',capelli:'#5b3f2a',corta:1},0],[.6,-1.8,2.6,'spinge',{veste:'#a8553a',capelli:'#33241c'},0],[5.9,.6,.3,'arco',{veste:'#7d8a5a',capelli:'#5b3f2a',barba:1},.25],[6.6,-.7,.1,'fermo',{veste:'#d8cdb0',capelli:'#33241c'},.35]];
    EQ.forEach(function(q){ var p=N.su(q[0],q[1]); PL.uomo(G,Object.assign({x:p.x,y:p.y+q[5]-.02,z:p.z,ry:.34+q[2],posa:q[3],alto:1.78,fine:18},q[4])); });
    oneraria(G,{x:-24,z:-40,ry:.34,fine:9}); oneraria(G,{x:15,z:-58,ry:.38,fine:9}); oneraria(G,{x:27,z:-24,ry:.32,fine:10,becc:-.02});
    var g=new THREE.Group(); g.add(G.maglia()); return {gruppo:g,vista:{cx:.9,cz:-3.4,w:28.5,el:17,y:4.2},opzioni:{nb:.03,raggio:52,ombra:4096,sole:[-.6,.5,.62],csole:[1.22,1,.78],isole:1.2,icielo:.95,amb:.22,espo:1.12},L:1800,A:1200}; },
  giovanni0:function(){ return scenaG(0); },
  giovanni1:function(){ return scenaG(1); },
  giovanni2:function(){ return scenaG(2); },
  giovanni3:function(){ return scenaG(3); },
  giovanni4:function(){ return scenaG(4); },
  giovanni5:function(){ return scenaG(5); },
  giovanni6:function(){ return scenaG(6); }
}}; })();
