/* Le navi: galee da guerra tardoantiche e navi da carico, a pezzi tondi. Metri; la prua guarda verso +x.
   Forme: la galea (sperone, dritto di poppa ricurvo, un ordine di remi, vela quadra) e' uno schema; la nave da carico segue il rilievo Torlonia e l'affresco della Isis Giminiana (src/testi/dossier/infografiche-disegni.md, 2).
   PL.galea(G,{x,z,ry,...}), PL.oneraria(G,{...}), PL.mare(G,{...}) ; opera «navi»: tavole a 16 direzioni per le flotte viste dall'alto e le scene di Giovanni */
(function(){ var S=PL.Solidi, dado=PL.dado, V=PL.v3, PI=Math.PI;
/* l'onda: quota del mare in (x,z) */
function onda(x,z,k){ k=k==null?1:k; var u=x+2.6*Math.sin(z*.11+.7)+1.7*Math.sin(x*.07+z*.05), v=z+2.9*Math.sin(x*.09)+1.5*Math.sin(z*.13-x*.04+2); x=u; z=v; return k*(.22*Math.sin(x*.42+z*.2)+.16*Math.sin(x*.19-z*.61+1.3)+.09*Math.sin(x*1.1+z*.9+.4)); }
function mare(G,o){ var p=o.p||.3, a=new THREE.Color(o.a||'#245f74').convertSRGBToLinear(), b=new THREE.Color(o.b||'#4f93a1').convertSRGBToLinear(), sch=new THREE.Color('#d5e8e8').convertSRGBToLinear(), k=o.k==null?1:o.k, nx=Math.round((o.x1-o.x0)/p), nz=Math.round((o.z1-o.z0)/p), N=[], x,z,i,j;
  function trama(x,z){ return Math.sin(x*2.3+Math.sin(z*1.7)*1.4)*Math.sin(z*2.9+Math.sin(x*1.3)*1.6); }
  function H(x,z){ return onda(x,z,k)+.035*trama(x,z); }
  for(i=0;i<=nx;i++) for(j=0;j<=nz;j++){ x=o.x0+i*p; z=o.z0+j*p; var h=onda(x,z,1), f=Math.max(0,Math.min(1,.45+h*1.05)), c=a.clone().lerp(b,f), t=trama(x*1.6+3,z*1.6), w=Math.max(0,h-.25)*2.6*Math.max(0,t-.1)*(o.rada?Math.max(0,Math.sin(x*.13+1.1)*Math.sin(z*.17-.6)*1.3):1); c.lerp(sch,Math.min(.75,w*1.7));
    if(o.scie) o.scie.forEach(function(e){ var dx=(x-e[0])/e[2], dz=(z-e[1])/e[3], d=Math.sqrt(dx*dx+dz*dz); if(d<1.25&&d>.72) c.lerp(sch,(1-Math.abs(d-.98)/.27)*.55*Math.max(0,.45+.6*t)); });
    var n=V(H(x-.05,z)-H(x+.05,z),.1,H(x,z-.05)-H(x,z+.05)).normalize(); N.push([x,H(x,z),z,n.x,n.y,n.z,c.r,c.g,c.b]); }
  function m(q){ G.p.push(q[0],q[1],q[2]); G.n.push(q[3],q[4],q[5]); G.c.push(q[6],q[7],q[8]); G.t.push(0); }
  for(i=0;i<nx;i++) for(j=0;j<nz;j++){ var A=N[i*(nz+1)+j],B=N[i*(nz+1)+j+1],C=N[(i+1)*(nz+1)+j+1],D=N[(i+1)*(nz+1)+j]; m(A);m(B);m(C);m(A);m(C);m(D); } }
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
function galea(G,o){ var M=M4(o), P=new PL.Penna(G,M,o.fine||9), c=o.col||{}, sc=c.scafo||'#7b4a2a', i; G.tipo=0; scafo(P,SG,sc,{fascia:c.fascia||'#c79a4c',bordo:c.bordo||'#4e2f1c'}); ponte(G,M,SG,.32,'#a67d50');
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
function oneraria(G,o){ var M=M4(o), P=new PL.Penna(G,M,o.fine||9), sc=o.scafo||'#c4873e', i; G.tipo=0; scafo(P,SO,sc,{fascia:'#8a3a22',bordo:'#74291c'}); ponte(G,M,SO,.5,'#b18a59');
  var pr=V(-9.1,3.9,0); [[-10.1,5],[-10.3,6.1],[-9.8,7],[-9,7.2],[-8.4,6.7]].forEach(function(q,k){ var n=V(q[0],q[1],0); P.arto(pr,n,.26-.03*k,.23-.03*k,'#8a3323'); pr=n; }); P.ell(pr,[.34,.17,.16],'#efe4c8');
  P.arto(V(9.5,3.6,0),V(10.3,4.9,0),.24,.16,'#8a3323');
  G.scatola; P.pelle([[V(-7.9,3,0),V(0,1,0),V(0,0,1),1.7,1.25],[V(-5.4,2.4,0),V(0,1,0),V(0,0,1),1.9,1.45]],'#c79b5e',{da:-PI/2,a:PI/2,n:8});
  [1,-1].forEach(function(l){ P.arto(V(-7.6,3.7,l*1.8),V(-9.3,-.3,l*2.3),.1,.1,'#5a3520').ell(V(-9.5,-.5,l*2.34),[.24,1.05,.1],'#5a3520',[0,0,-.4]); });
  P.arto(V(.2,1.6,0),V(.2,11.6,0),.19,.12,'#5a3b24'); vela(P,.4,4.3,10.2,4.6,4.4,o.gonfia||2,o.vela||'#f3ead5'); P.pelle([[V(.3,11.5,0),V(1,0,0),V(0,0,1),.03,.12],[V(.55,10.3,0),V(1,0,0),V(0,0,1),.35,3.8]],o.vela||'#eadfc6',{da:-PI/2,a:PI/2,n:8});
  P.arto(V(6.6,2.8,0),V(9.8,6.9,0),.12,.08,'#5a3b24'); vela(P,9.4,4.5,6.7,1.35,1.3,.7,'#eadfc6');
  [[9.2,3.9,0],[-7.4,3.6,1.6],[-7.4,3.6,-1.6]].forEach(function(q){ P.arto(V(.2,11,0),V(q[0],q[1],q[2]),.026,.026,'#6a5236',true); }); for(i=0;i<4;i++) P.disco(V(.2+(i+.5)*.5,11.75+.08*Math.sin(i*1.5),0),V(0,0,1),.3,.26-.05*i,'#9a2f2a',.03);
  if(o.carico!==false){ var R=dado(3); for(i=0;i<14;i++){ var x=-3.6+(i%7)*1.05,z=i<7?-1:1; P.ell(V(x+R()*.2,2.35,z*(1+R()*.3)),[.42,.4,.46],['#b8693f','#c98a55','#d9c08a'][i%3]); } }
  return {M:M,su:function(x,z){ return V(x,2.1,z||0).applyMatrix4(M); }}; }
PL.galea=galea; PL.oneraria=oneraria; PL.mare=mare; PL.ondaMare=onda;
var RO={scafo:'#7d3a28',fascia:'#e3b85a',vela:'#f6ecd6',segno:'#b5281f',drappo:'#c22f24',tenda:'#c23a2c',bordo:'#54251a'}, VA={scafo:'#3f4a3a',fascia:'#c9a34e',vela:'#e2913f',drappo:'#d9701f',tenda:'#5a7a3a',bordo:'#2b3326',poppa:'#33402e'}, VU={scafo:'#4b4538',fascia:'#6b6048',vela:'#c9ad6d',bordo:'#2f2a20',tenda:'#5a4a30'};
var EL=48;
/* tavola: 16 direzioni in due file da 8; caselle da 24 m di lato e 20 di alto sullo schermo */
function tavola(f){ var G=new S(), SE=Math.sin(EL*PI/180), c=26, a=22; for(var k=0;k<16;k++) f(G,{x:c*(k%8+.5),z:(Math.floor(k/8)*a+a*.62)/SE,ry:-k*PI/8,fine:7});
  var g=new THREE.Group(); g.add(G.maglia()); return {gruppo:g,vista:{cx:c*4,cz:a/SE,w:c*8,el:EL},opzioni:{nb:.05,raggio:110,sole:[-.55,.75,.35],amb:.32,espo:1.12},L:1920,A:Math.round(1920*a*2/(c*8))}; }
function gente(G,N,L,o){ L.forEach(function(q){ var p=N.su(q[0],q[1]); PL.uomo(G,Object.assign({x:p.x,y:p.y,z:p.z,ry:q[2],posa:q[3],alto:o.alto||1.8,fine:q[5]||12},o.tipo,q[4]||{})); }); }
var UV={veste:'#6a7f45',calzoni:'#5b4a35',capelli:'#b08040',lunghi:1,barba:1,scudo:{tondo:1,col:'#e08a35',bordo:'#3c4a2c'},lancia:true}, UR={veste:'#c23a2c',calzoni:'#7b5a3c',elmo:'#c3c8c8',cresta:'#d9b04c',scudo:{col:'#c22f24',bordo:'#f2d78c'},lancia:true};
var GIO={veste:'#efe6d2',orlo:'#c22f24',corazza:'#b9bec0',calzoni:'#7b5a3c',manto:'#a3241f',elmo:'#d5d0b8',cresta:'#c22f24',pennacchio:'#c22f24',scudo:{col:'#c22f24',bordo:'#f2d78c'},spada:true};
function relitto(G,x,z,ry,seme){ var R=dado(seme),P=new PL.Penna(G,new THREE.Matrix4().makeTranslation(x,onda(x,z)+.05,z).multiply(new THREE.Matrix4().makeRotationY(ry)),7); for(var i=0;i<7;i++) P.arto(V((R()-.5)*5,R()*.15,(R()-.5)*4),V((R()-.5)*7,R()*.25,(R()-.5)*4),.1,.08,['#2c211a','#4a3324','#6b4a2c'][i%3]); }
function scenaG(passo){ var G=new S(); mare(G,{x0:-21,x1:21,z0:-42,z1:26,p:.16,scie:[[-7,2.9,11.6,3.3],[11.2,-1.6,10.8,3.3]]}); 
  var N=galea(G,{x:-7,z:2.5,y:.3,ry:.1,becc:-.035,rollio:.05,col:RO,fine:12,vela:false,remi:'giu',scudi:['#c22f24','#f2d78c']}), W=galea(G,{x:11.2,z:-1.9,y:.2,ry:PI+.3,col:VA,fine:12,vela:false,scudi:['#e08a35','#3c4a2c']}), W2=galea(G,{x:-15,z:-13,y:.1,ry:.55,col:VA,fine:9,scudi:['#e08a35','#3c4a2c']}); galea(G,{x:9,z:-24,ry:PI-.3,col:RO,fine:7,vela:false});
  gente(G,W,[[8.2,0,0,'parla',{lancia:null,manto:'#3c5a2c',clamide:1,orlo:'#d9b04c',veste:'#8a9a55',scudo:null,elmo:'#c9a34e',cresta:false,alto:2},16],[6.4,-.6,0,'lancia'],[6.3,.7,0,'colpisce'],[4.4,-.9,0,'lancia'],[4.2,.6,0,'lancia'],[2.2,0,0,'fermo'],[-1.5,.8,0,'lancia'],[-3,-.7,0,'lancia']],{tipo:UV});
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
PL.opere.navi={quadri:{
  romane:function(){ return tavola(function(G,o){ galea(G,Object.assign({col:RO,vela:false},o)); }); },
  romanevela:function(){ return tavola(function(G,o){ galea(G,Object.assign({col:RO},o)); }); },
  vandale:function(){ return tavola(function(G,o){ galea(G,Object.assign({col:VA},o)); }); },
  vuote:function(){ return tavola(function(G,o){ galea(G,Object.assign({col:VU,remi:false,k:.8},o)); }); },
  arse:function(){ return tavola(function(G,o){ galea(G,Object.assign({col:{scafo:'#2b211b',fascia:'#3b2c22',bordo:'#1d1613',vela:'#3a2f27',tenda:'#2a211b',sperone:'#3a2f24',poppa:'#251c17'},vela:false,remi:false,casotto:false,rollio:.16},o)); }); },
  onerarie:function(){ return tavola(function(G,o){ oneraria(G,Object.assign({},o)); }); },
  mare:function(){ var G=new S(), g=new THREE.Group(); mare(G,{x0:-108,x1:108,z0:-100,z1:100,p:.62,a:'#1f5468',b:'#3f8393',rada:1}); g.add(G.maglia()); return {gruppo:g,vista:{cx:0,cz:0,w:210,el:EL},opzioni:{nb:.05,raggio:200,sole:[-.62,.5,.5],csole:[1.15,.98,.8],amb:.3,espo:1.02},L:1600,A:1066}; },
  nave:function(){ var G=new S(); mare(G,{x0:-34,x1:34,z0:-90,z1:30,p:.2,a:'#22647a',b:'#5aa3ae',scie:[[.4,.6,11,3.9]]}); var N=oneraria(G,{x:0,z:0,y:.15,ry:.32,becc:.03,rollio:.05,fine:14,gonfia:2.3});
    [[-6.2,1.2,'spinge'],[-3.6,-1.6,'fermo'],[3.6,1.3,'porta'],[5.4,-.6,'fermo'],[1.6,-1.7,'sale']].forEach(function(q,k){ var p=N.su(q[0],q[1]); PL.uomo(G,{x:p.x,y:p.y+(k===0?.9:0),z:p.z,ry:[.3,2.4,-.6,.2,1.4][k],posa:q[2],alto:1.75,fine:14,veste:['#c9b38f','#a8553a','#d8cdb0','#7d8a5a','#b98a52'][k]}); });
    oneraria(G,{x:-25,z:-44,ry:.32,fine:7}); oneraria(G,{x:16,z:-62,ry:.36,fine:7}); oneraria(G,{x:30,z:-26,ry:.3,fine:8,becc:-.02});
    var g=new THREE.Group(); g.add(G.maglia()); return {gruppo:g,vista:{cx:.6,cz:-3.2,w:35,el:17,y:3.6},opzioni:{nb:.05,raggio:70,sole:[-.6,.5,.62],csole:[1.2,.98,.76],isole:1.15,icielo:.92,amb:.25,espo:1.1},L:1500,A:1000}; },
  giovanni0:function(){ return scenaG(0); },
  giovanni1:function(){ return scenaG(1); },
  giovanni2:function(){ return scenaG(2); },
  giovanni3:function(){ return scenaG(3); },
  giovanni4:function(){ return scenaG(4); },
  giovanni5:function(){ return scenaG(5); },
  giovanni6:function(){ return scenaG(6); }
}}; })();
