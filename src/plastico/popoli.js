/* «I barbari» e «Dove finirono i Romani» (23 dicembre 2026): carovane dei popoli, imbarco dei Vandali, il regno, i senatori al molo, la strada di Roma.
   Sono SCHEMI: carri a quattro ruote piene (Nefedkin, da Adamclisi), buoi da tiro, volte di tela (Plinio, Claudiano), famiglie a piedi (Procopio, Paolo Diacono II 7); colori delle vesti e dei teli = colori dei popoli sulla carta.
   Metri; la carovana guarda verso +x. Quadri: car_<popolo> (sprite con trasparenza), chi (scena grande), imbarco, regno, molo, strada. */
(function(){ var S=PL.Solidi, dado=PL.dado, V=PL.v3, PI=Math.PI;
function G0(){ return new S(); } function gr(s){ var x=new THREE.Group(); x.add(s.maglia()); return x; }
/* copia le facce di L in G, ruotate attorno a y di ry e spostate; k = scala */
function posiziona(G,L,x,y,z,ry,k){ var c=Math.cos(ry||0), s=Math.sin(ry||0), i; k=k||1; for(i=0;i<L.p.length;i+=3){ var a=L.p[i]*k, b=L.p[i+1]*k, d=L.p[i+2]*k; G.p.push(x+a*c+d*s,y+b,z-a*s+d*c); var na=L.n[i], nc=L.n[i+2]; G.n.push(na*c+nc*s,L.n[i+1],-na*s+nc*c); } for(i=0;i<L.c.length;i++){ G.c.push(L.c[i]); } for(i=0;i<L.t.length;i++){ G.t.push(L.t[i]); }
  if(L.corpi&&L.corpi.length){ var M=new THREE.Matrix4().makeTranslation(x,y,z).multiply(new THREE.Matrix4().makeRotationY(ry||0)).multiply(new THREE.Matrix4().makeScale(k,k,k)); (G.corpi||(G.corpi=[])); L.corpi.forEach(function(q){ G.corpi.push([q[0],M.clone().multiply(q[1])]); }); } }
/* il suolo: tessere di prato e terra con tufti d'erba; sentiero lungo x (z=0) */
function suolo(G,x0,x1,z0,z1,o){ o=o||{}; var R=dado(o.seme||5), a=new THREE.Color(o.a||'#9aa05a'), b=new THREE.Color(o.b||'#7c8a46'), t=new THREE.Color(o.t||'#a58a5a'), p=o.p||.9, x, z, tp=G.tipo, ril=o.rilievo||0, zs=o.zs||0, sen=o.sentiero==null?1.7:o.sentiero;
  function H(x,z){ return ril*(Math.sin(x*.17+z*.11)+Math.sin(z*.23-x*.05))*.5; } G.tipo=3;
  for(x=x0;x<x1;x+=p) for(z=z0;z<z1;z+=p){ var xm=x+p/2, zm=z+p/2, m=.5+.3*Math.sin(xm*.23+Math.sin(zm*.19)*1.7)+.2*Math.sin(zm*.41+1), c=a.clone().lerp(b,Math.max(0,Math.min(1,m))), d=Math.abs(zm-zs-1.1*Math.sin(xm*.09)); if(d<sen) c.lerp(t,Math.min(1,(sen-d)/(sen*.6))*.92); c.multiplyScalar(.9+R()*.2);
    G.quad([x,H(x,z),z],[x,H(x,z+p),z+p],[x+p,H(x+p,z+p),z+p],[x+p,H(x+p,z),z],c.toArray()); }
  G.tipo=0; var P=new PL.Penna(G,new THREE.Matrix4(),5), n=o.erba==null?500:o.erba; for(var i=0;i<n;i++){ x=x0+R()*(x1-x0); z=z0+R()*(z1-z0); if(Math.abs(z-zs)<sen*.9) continue; var hh=.12+R()*.3, y=H(x,z); P.arto(V(x,y,z),V(x+(R()-.5)*.2,y+hh,z+(R()-.5)*.2),.014,.004,['#8f9a4c','#a39a55','#6f7f3d','#7b8a40'][i%4],true); } G.tipo=tp; }
function ruota(P,x,y,z,col,r){ r=r||.52; P.disco(V(x,y,z),V(0,0,1),r,r,col,.07).disco(V(x,y,z+(z>0?.05:-.05)),V(0,0,1),r*.82,r*.82,'#9a7448',.04).disco(V(x,y,z+(z>0?.09:-.09)),V(0,0,1),.12,.12,'#4a3220',.05); }
var POP={goti:{c:'#7B3FBF',v:'#6c4a8f'},ostrogoti:{c:'#0F8A6C',v:'#3f7f6a'},vandali:{c:'#E4B622',v:'#d9a92a'},svevi:{c:'#B4540F',v:'#a8623a'},burgundi:{c:'#D6336C',v:'#b04a6a'},franchi:{c:'#1F5FBF',v:'#3f67a8'},alamanni:{c:'#6B7F1F',v:'#6c7a3a'},sassoni:{c:'#0E8FA8',v:'#3a8696'},longobardi:{c:'#7A4A21',v:'#7a5a3a'},unni:{c:'#3A4558',v:'#4f5666'}};
/* il carro con la volta di tela, i buoi, gli oggetti; local, +x avanti; v = variante di composizione 0..2 */
function carro(L,o){ var P=new PL.Penna(L,new THREE.Matrix4(),o.fine||10), tela=o.tela||'#c9b88d', col=o.col||'#7B3FBF', leg='#8a6a44', sc='#6b4a2c', k;
  L.tipo=6; L.scatola(0,.74,0,3.3,.16,1.75,0,leg); L.scatola(0,.9,.9,3.3,.34,.1,0,sc); L.scatola(0,.9,-.9,3.3,.34,.1,0,sc); L.scatola(-1.62,.9,0,.1,.34,1.75,0,sc); L.scatola(1.62,.9,0,.1,.34,1.75,0,sc); L.tipo=0;
  P.arto(V(-.9,.52,-1.05),V(-.9,.52,1.05),.07,.07,sc).arto(V(1.0,.52,-1.05),V(1.0,.52,1.05),.07,.07,sc);
  [[-.9,.95],[-.9,-.95],[1.0,.95],[1.0,-.95]].forEach(function(q){ ruota(P,q[0],.52,q[1],'#5b3d24'); });
  P.arto(V(1.7,.72,.0),V(4.3,1.06,0),.07,.06,sc);                            // timone
  P.arto(V(4.1,1.12,-.95),V(4.1,1.12,.95),.07,.07,'#6a4a2a');                // giogo
  var an=[]; for(k=0;k<9;k++){ var x=-1.5+k*.375, f=k===0||k===8?.82:1; an.push([V(x,.94,0),V(0,1,0),V(0,0,1),1.05*f,.82*f]); }
  P.pelle(an,tela,{da:-PI/2,a:PI/2,n:14}); for(k=0;k<9;k+=2){ P.pelle([[V(-1.5+k*.375,.94,0),V(0,1,0),V(0,0,1),1.07,.84],[V(-1.5+k*.375+.12,.94,0),V(0,1,0),V(0,0,1),1.07,.84]],col,{da:-PI/2,a:PI/2,n:12}); }
  P.pelle([[V(1.6,.94,0),V(0,1,0),V(0,0,1),.86,.68],[V(1.76,.94,0),V(0,1,0),V(0,0,1),.62,.5]],col,{da:-PI/2,a:PI/2,n:10});        // il bordo davanti, nel colore del popolo
  /* il carico fuori dalla volta: botte, sacchi, una pentola */
  P.ell(V(-1.9,.9,.35),[.2,.34,.3],'#8a6a44').ell(V(-1.95,1.0,-.3),[.28,.2,.24],'#c4b48a').ell(V(-1.92,.72,-.55),[.22,.16,.2],'#a8956a'); L.tipo=6; L.scatola(-1.95,.84,.2,.3,.34,.4,.3,'#7a5a38'); L.tipo=0;
  if(o.v===1){ P.arto(V(-1.75,.8,-.9),V(-2.3,.35,-1.05),.03,.03,'#6b4a2c',true); }
  /* i buoi */
  PL.cavallo(L,{x:4.9,z:-.5,y:0,ry:0,bue:true,andatura:'passo',fase:o.f0||.1,col:o.bue||'#8a6a4a',fine:o.fine||10,k:.82}); PL.cavallo(L,{x:4.7,z:.5,y:0,ry:0,bue:true,andatura:'passo',fase:(o.f0||.1)+.5,col:o.bue2||'#c9b99a',fine:o.fine||10,k:.82}); }
function uomo(L,x,z,ry,posa,o){ return PL.uomo(L,Object.assign({x:x,z:z,y:0,ry:ry||0,posa:posa||'fermo',fine:12},o||{})); }
/* la gente della carovana (veste = tunica del popolo), variante v; l'uomo armato cammina avanti, a piedi */
function gente(L,o){ var v=o.v||0, col=o.veste, cal='#5a4630', pel=[['#d6a078','#c99468','#e0b08a'][v%3]]; var R=dado(7+v);
  var uom={veste:col,calzoni:cal,stivali:true,barba:1,capelli:['#4a3323','#8a5a2a','#2f2218'][v%3],lunghi:true,riccia:v===1,fine:12,pelle:pel[0]};
  uomo(L,6.4,-.3+v*.15,-.1,'lancia',Object.assign({},uom,{lancia:[.05,1,0],asta:[1.5,.8],scudo:{col:o.scudo||col,bordo:'#e6d2a0',tondo:true,k:1},corazza:v===2?'#7c8183':null,manto:v===0?'#6a4a38':null,clamide:true}));
  uomo(L,1.9,1.6,0,'passo1',{veste:'#d9cdaa',lunga:true,donna:true,velo:o.veste,veloLungo:.9,fine:12,orlo:'#b04a3a'});                                    // la donna a fianco del carro
  uomo(L,3.5,1.4,-.1,'passo2',{veste:'#c9a870',bimbo:true,alto:1.1,fine:11,capelli:'#8a5a2a'});                                                                     // il bambino
  if(v!==2) uomo(L,-.3,.35,0,'siede',{veste:'#8a8f77',lunga:true,donna:true,velo:'#d9d2c2',alto:1.55,fine:11,y:.78,calvo:false});                                          // la nonna nel carro
  if(v===1){ uomo(L,-3.1,-1.2,0,'passo1',{veste:col,calzoni:cal,barba:2,volto:{age:.8},capelli:'#bdb6a8',barbacol:'#bdb6a8',alto:1.62,fine:11}); }                       // il vecchio dietro
  if(v===0){ uomo(L,-3.2,1.6,0,'porta',{veste:'#c9b58a',donna:true,veloLungo:.8,velo:'#b04a3a',lunga:true,fine:11}); }
  if(v===2){ uomo(L,-3.0,-1.8,0,'passo2',{veste:col,calzoni:cal,bimbo:true,alto:1.2,fine:11}); uomo(L,-4.1,.9,0,'porta',{veste:'#c9b58a',donna:true,velo:o.veste,lunga:true,fine:11}); }
  /* il cavaliere dietro (variante 1 e 2) e il bestiame */
  if(v>0) PL.cavaliere(L,{x:-6.2,z:-1.9,y:0,ry:0,passo:0,fine:11,veste:col,calzoni:cal,barba:1,capelli:'#3a2a1c',lancia:true,scudo:{col:o.scudo||col,bordo:'#e6d2a0',tondo:true},cavallo:{fine:11,col:v===1?'#7a5233':'#a8895e',andatura:'passo',fase:.2}});
  PL.cavallo(L,{x:-4.9,z:1.9,y:0,ry:.05,bue:true,andatura:'passo',fase:.45,col:'#b79a74',fine:10,k:.68});  PL.cavallo(L,{x:-7.4,z:.5,y:0,ry:-.04,bue:true,andatura:'passo',fase:.8,col:'#5a4332',fine:10,k:.7}); }
function carovana(G,x,y,z,ry,k,o){ var L=G0(); carro(L,o); gente(L,o); posiziona(G,L,x,y,z,ry,k); }
/* sprite di un popolo */
function sprite(chiave,v){ return function(){ var G=G0(), p=POP[chiave]; carovana(G,0,0,0,0,1,{col:p.c,tela:'#d3c4a0',veste:p.c,scudo:p.c,v:v,fine:11,bue:v===1?'#6e5238':'#8a6a4a'});
  return {gruppo:gr(G),vista:{cx:-.3,cz:0,w:16.6,el:20,y:1.2},opzioni:{nb:.02,raggio:18,sole:[-.45,.62,.65],csole:[1.25,1.04,.8],ccielo:[.58,.7,.94],isole:1.1,icielo:.9,amb:.22,espo:1.05,ombraterra:.26},L:760,A:290}; }; }
function sprite2(chiave,v){ return sprite(chiave,v); }
var Q={}; Object.keys(POP).forEach(function(k,i){ Q['car_'+k]=sprite(k,i%3); Q['car2_'+k]=sprite(k,(i+1)%3); });
PL.opere.popoli={quadri:Q}; PL.popoli={G0:G0,gr:gr,posiziona:posiziona,suolo:suolo,carro:carro,gente:gente,carovana:carovana,uomo:uomo,POP:POP,Q:Q};
})();
document.write('<script src=/src/plastico/navi.js><\/script><script src=/src/plastico/popoli-b.js><\/script><script src=/src/plastico/case.js><\/script><script src=/src/plastico/popoli-c.js><\/script>');
