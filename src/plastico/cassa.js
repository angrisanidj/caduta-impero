/* «Senza soldi non c'è esercito»: le quattro scene del circolo (la terra, le tasse, la paga, i soldati) e la cassa dello Stato in cinque livelli.
   node src/plastico/scatta.mjs cassa <uscita> 1500x1000 50 [terra,tasse,paga,soldati,c0..c4]
   Sono SCHEMI: campi, banco dell'esattore, fila dei soldati pagati, colonna in marcia e forziere non seguono un rilievo o una pittura precisa; le vesti dei soldati sono rosse come nelle altre tavole (colore di parte). */
(function(){ var S=PL.Solidi, dado=PL.dado, V=PL.v3, PI=Math.PI, M0=function(){ return new THREE.Matrix4(); };
function mix(a,b,t){ return '#'+new THREE.Color(a).lerp(new THREE.Color(b),Math.max(0,Math.min(1,t))).getHexString(); }
function suolo(G,x0,x1,z0,z1,p,fh,fc){ G.tipo=3; for(var x=x0;x<x1-1e-6;x+=p) for(var z=z0;z<z1-1e-6;z+=p){ var q=function(a,b){ return [a,fh(a,b),b]; }; G.quad(q(x,z),q(x,z+p),q(x+p,z+p),q(x+p,z),fc(x+p/2,z+p/2)); } G.tipo=0; }
function esci(G,vista,o,altro,L,A){ var g=new THREE.Group(); g.add(G.maglia()); (altro||[]).forEach(function(m){ g.add(m); }); return {gruppo:g,vista:vista,opzioni:Object.assign({nb:.03,raggio:30,sole:[-.62,.66,.5],csole:[1.2,1.02,.82],ccielo:[.58,.68,.88],isole:1.15,icielo:.95,amb:.2,espo:1.06,ombra:2048},o||{}),L:L||1500,A:A||1000}; }
function albero(G,x,z,h,seme,pino){ var R=dado(seme||3), y=0; G.tipo=6; G.cilindro(x,y,z,h*.045,h*.5,'#7a5a3e',6); G.tipo=3; var P=new PL.Penna(G,M0(),8); for(var i=0;i<10;i++){ var a=R()*6.28,q=R()*h*.24; P.ell(V(x+Math.cos(a)*q,y+h*(.55+R()*.35),z+Math.sin(a)*q),[h*.17,h*.14,h*.17],G.tono(pino?'#566f45':'#7a9250',.24)); } G.tipo=0; }
function bue(G,x,z,ry,col,k){ var M=new THREE.Matrix4().makeTranslation(x,0,z).multiply(new THREE.Matrix4().makeRotationY(ry||0)).multiply(new THREE.Matrix4().makeScale(k||1,k||1,k||1)), P=new PL.Penna(G,M,9), y=.95, cr='#e9dfc8';
  P.ell(V(0,y,0),[.78,.42,.36],col).ell(V(.5,y+.04,0),[.4,.4,.33],col).ell(V(-.5,y,0),[.4,.39,.34],col).ell(V(.36,y+.4,0),[.26,.2,.22],col);
  P.arto(V(.8,y+.1,0),V(1.18,y-.14,0),.18,.14,col); P.ell(V(1.3,y-.22,0),[.2,.15,.14],mix(col,'#d8c8b0',.4));
  [1,-1].forEach(function(s){ P.arto(V(1.12,y+.1,s*.1),V(1.18,y+.34,s*.31),.03,.014,cr); P.arto(V(1.18,y+.34,s*.31),V(1.22,y+.55,s*.26),.014,.008,cr); });
  [[.55,.18],[.55,-.18],[-.55,.18],[-.55,-.18]].forEach(function(q){ P.arto(V(q[0],y-.2,q[1]),V(q[0],.07,q[1]),.1,.06,col); P.ell(V(q[0],.04,q[1]),[.07,.045,.06],'#3a2c20'); });
  P.arto(V(-.85,y+.1,0),V(-1.05,y-.5,0),.04,.02,col); }
function uomo(G,x,z,ry,posa,o,y){ return PL.uomo(G,Object.assign({x:x,z:z,y:y||0,ry:ry,posa:posa,fine:11},o||{})); }
var CON={veste:'#b89a68',calzoni:'#8a6a46',capelli:'#4a3323'}, CON2={veste:'#8f7a52',calzoni:'#6a5238',capelli:'#2e2218',barba:1}, RO={veste:'#b0372c',calzoni:'#6d5238',elmo:'#b9bfc2',cresta:'#cda23e',scudo:{col:'#a82a22',bordo:'#e6cb84'},lancia:true};
/* il forziere: liv da 0 (vuoto) a 1 (colmo, con le monete che traboccano); il coperchio è rovesciato all'indietro. Lungo 2 m, largo 1,1, alto 1 */
function forziere(G,x,y,z,ry,liv,k){ k=k||1; var M=new THREE.Matrix4().makeTranslation(x,y,z).multiply(new THREE.Matrix4().makeRotationY(ry||0)).multiply(new THREE.Matrix4().makeScale(k,k,k)), P=new PL.Penna(G,M,8), R=dado(41+Math.round(liv*10)), tp=G.tipo;
  function box(cx,cy,cz,sx,sy,sz,col,rx){ var m=new THREE.Matrix4().makeTranslation(cx,cy,cz); if(rx) m.multiply(new THREE.Matrix4().makeRotationX(rx)); G.geo(new THREE.BoxGeometry(sx,sy,sz),new THREE.Matrix4().multiplyMatrices(M,m),col); }
  G.tipo=6; box(0,.05,0,2,.1,1.1,'#5a3b22'); box(0,.375,.5,2,.75,.1,'#8a5a2e'); box(0,.375,-.5,2,.75,.1,'#7a4f28'); box(-.95,.375,0,.1,.75,1.1,'#7a4f28'); box(.95,.375,0,.1,.75,1.1,'#7a4f28');
  [-.62,.62].forEach(function(bx){ box(bx,.375,.545,.14,.77,.05,'#575c63'); box(bx,.76,0,.14,.05,1.12,'#575c63'); box(bx,.375,-.545,.14,.77,.05,'#4c5056'); }); box(0,.5,.56,.3,.28,.05,'#d9b24a');
  /* il coperchio, aperto all'indietro */
  var lid=new THREE.Matrix4().makeTranslation(0,.75,-.5).multiply(new THREE.Matrix4().makeRotationX(-1.8)); [[0,.05,.58,2.04,.1,1.2,'#7e5129'],[-.62,.115,.58,.14,.04,1.22,'#575c63'],[.62,.115,.58,.14,.04,1.22,'#575c63']].forEach(function(q){ G.geo(new THREE.BoxGeometry(q[3],q[4],q[5]),new THREE.Matrix4().multiplyMatrices(M,lid.clone().multiply(new THREE.Matrix4().makeTranslation(q[0],q[1],q[2]))),q[6]); });
  /* le monete: un blocco d'oro sotto, i dischi sopra */
  var ys=.12+liv*.5; G.tipo=0; if(liv>.3){ box(0,(.1+ys-.05)/2,0,1.8,ys-.15,.92,'#c4962c'); var n=Math.round(500+liv*1100), cols=['#f3cc55','#e8b83c','#fbe08a','#d9a52c','#f0c24a'];
    for(var i=0;i<n;i++){ var u=(R()*2-1)*.88, v=(R()*2-1)*.43, hb=liv>.5?.26*liv*(1-Math.pow(u/.95,2))*(1-Math.pow(v/.5,2)):0; P.disco(V(u,ys+hb+R()*.02,v),V((R()-.5)*.6,1,(R()-.5)*.6),.07,.07,cols[i%5],.022); } }
  else { var nn=liv<.1?0:Math.round(liv*130); for(var j=0;j<nn;j++) P.disco(V((R()*2-1)*(.4+R()*.45),.13+(R()<.3?.04:0),(R()*2-1)*(.15+R()*.28)),V((R()-.5)*.6,1,(R()-.5)*.6),.07,.07,['#f3cc55','#e8b83c','#d9a52c'][j%3],.022); }
  if(liv>=.85){ for(var s=0;s<16;s++){ var a=R()*6.28, rr=.5+R()*.7; P.disco(V(Math.cos(a)*(1.1+rr*.6),.03,.9+Math.abs(Math.sin(a))*rr),V((R()-.5)*.4,1,(R()-.5)*.4),.1,.1,'#e8b83c',.03); } }
  G.tipo=tp; return {M:M}; }
function sacco(G,x,z,ry,h,col){ var M=new THREE.Matrix4().makeTranslation(x,0,z).multiply(new THREE.Matrix4().makeRotationY(ry||0)), P=new PL.Penna(G,M,9); P.ell(V(0,h*.38,0),[h*.34,h*.4,h*.3],col||'#b99a6a'); P.ell(V(0,h*.78,0),[h*.2,h*.22,h*.18],col||'#b99a6a'); P.arto(V(0,h*.66,0),V(0,h*.7,0),h*.17,h*.14,'#6b2f1f'); }
function banco(G,x,z,ry,lungo){ lungo=lungo||3.2; G.tipo=6; var M=new THREE.Matrix4().makeTranslation(x,0,z).multiply(new THREE.Matrix4().makeRotationY(ry||0)); function b(cx,cy,cz,sx,sy,sz,col){ G.geo(new THREE.BoxGeometry(sx,sy,sz),new THREE.Matrix4().multiplyMatrices(M,new THREE.Matrix4().makeTranslation(cx,cy,cz)),col); }
  b(0,.8,0,lungo,.1,1.1,'#9a6c3a'); [[-1,-1],[1,-1],[-1,1],[1,1]].forEach(function(q){ b(q[0]*(lungo/2-.14),.4,q[1]*.44,.12,.78,.12,'#6b4526'); }); b(0,.45,0,lungo-.3,.06,.8,'#7a5230'); G.tipo=0; return M; }
function monete(G,M,cx,cz,n,r){ var P=new PL.Penna(G,M,9); G.tipo=0; for(var i=0;i<n;i++){ var h=.88+i*.045; P.disco(V(cx,h,cz),V(0,1,0),r,r,i%2?'#e8b83c':'#f3cc55',.03); } }
function fondoMuro(G,z,larg,alto,col,archi){ G.tipo=2; var vani=[]; for(var i=0;i<archi;i++) vani.push({u:larg/(archi+1)*(i+1),w:2.6,b:0,h:alto*.72,arco:true}); G.pannello([-larg/2,z],[larg/2,z],0,alto,vani,.9,[0,-1],col); G.tipo=2; G.scatola(0,0,z-1.2,larg,alto,.4,0,'#3e2f22'); G.tipo=0; }
function pavimento(G,larg,prof,z0,col){ G.tipo=1; G.scatola(0,-.3,z0+prof/2,larg,.3,prof,0,col); G.tipo=0; }
PL.opere.cassa={quadri:{
  /* la terra: aratura con i buoi, grano da mietere, covoni, una fattoria con gli alberi e un carro */
  terra:function(){ var G=new S(), R=dado(21), i;
    function fh(x,z){ return .06*Math.sin(x*.4)*Math.sin(z*.33); }
    function fc(x,z){ var bx=1.2, par=Math.floor(z/.4)%2, n=Math.sin(x*1.3+z*.9)*.5+.5;
      if(x<bx) return mix(par?'#684529':'#7e5a36','#5a3d25',n*.35);
      if(x<bx+1.3) return mix('#a8946a','#8e9a58',.5+.5*Math.sin(z*.6+x));
      return mix(par?'#c9a43c':'#d9b650','#b08a2c',n*.4); }
    suolo(G,-22,22,-22,22,.4,fh,fc);
    G.tipo=3; for(i=0;i<5;i++) G.quad([-14,.035,-1.9+i*.3],[-14,.035,-1.7+i*.3],[-5.2,.035,-1.7+i*.3],[-5.2,.035,-1.9+i*.3],'#4a3220'); G.tipo=0;
    [[-1.9,-1.6,'#8a5a3a'],[-1.9,-.4,'#c9b99a']].forEach(function(q){ bue(G,q[0],q[1],0,q[2],1.2); });
    var P=new PL.Penna(G,M0(),8); P.arto(V(-1.2,1.55,-2.0),V(-1.2,1.55,.2),.07,.07,'#6b4526').arto(V(-1.2,1.35,-1),V(-5.0,.55,-1),.055,.055,'#6b4526').arto(V(-5.0,.55,-1),V(-5.5,1.5,-.8),.055,.055,'#6b4526').arto(V(-5.0,.55,-1),V(-5.5,0,-1),.08,.04,'#5a5d63');
    uomo(G,-6.3,-.8,0,'passo1',Object.assign({lancia:[.3,1,0],asta:[1.2,.2],alto:1.85,fine:12},CON)); uomo(G,-1.6,-3.0,0,'passo2',Object.assign({lancia:[.2,1,0],asta:[1.7,.3],alto:1.8,fine:12},CON2));
    [[3.6,-4.6,.3],[5.2,-1.6,-.4],[3.6,1.0,.5],[7,-3.4,.2]].forEach(function(q,k){ uomo(G,q[0],q[1],q[2],'fermo',Object.assign({alto:1.8,fine:11,ritocca:{C:20,L:58,Bd:[22,8,18],Bs:[34,2,30]}},k%2?CON:CON2)); });
    var Pg=new PL.Penna(G,M0(),4); for(i=0;i<2600;i++){ var gx=2.8+R()*11, gz=-16+R()*17.5; if(gz>-5.6&&gx<4.6+(gz>-2.6?1.4:0)+(gz>-.2?-1.6:0)) continue; Pg.arto(V(gx,0,gz),V(gx+(R()-.4)*.16,.5+R()*.25,gz+(R()-.5)*.1),.03,.045,['#d9b650','#c9a43c','#e4c869'][i%3]); }      // il grano ancora in piedi, davanti ai mietitori
    for(i=0;i<12;i++){ var cx=2.0+(i%6)*1.5+R()*.3, cz=i<6?3.2:5.0; G.tipo=3; G.cilindro(cx,0,cz,.42,1.05,G.tono('#d8b448',.2),8,.16); G.cilindro(cx,.4,cz,.44,.07,'#7a5a2e',8); G.tipo=0; }
    PL.carro(G,9,-5.2,.5); [0,1,2].forEach(function(k){ sacco(G,8.4+k*.6,-5.4+k*.15,0,.7,'#c9ab72'); });
    G.tipo=0; G.scatola(-7,0,-10.5,9,3.4,5,0,'#e9dcbc'); G.tetto(-7,3.4,-10.5,9,5,1.6,0,'#b8683f','#e9dcbc',.4); G.scatola(-1.6,0,-10.8,4,2.4,3.4,0,'#dccfae'); G.tetto(-1.6,2.4,-10.8,4,3.4,1.2,0,'#b8683f','#dccfae',.35);
    [[-11,-5.5,4.2],[-9.5,5,3.6],[2,-9,4.5],[11,-9,4],[11.5,5,3.8],[-11,7,4.2]].forEach(function(t,k){ albero(G,t[0],t[1],t[2],7+k,k===1); });
    return esci(G,{cx:.4,cz:-2.2,w:14.5,el:28,y:1},{raggio:16},null); },
  /* le tasse: l'esattore al banco coi registri e le monete, il forziere accanto, i contribuenti in fila coi sacchi, una guardia, l'arcata di mattoni dietro */
  tasse:function(){ var G=new S(), R=dado(33), i; pavimento(G,28,30,-5,'#d3c6aa'); fondoMuro(G,-4.4,26,5.4,'#c9a578',5);
    var M=banco(G,0,-.6,0,3.4); var Pm=new PL.Penna(G,M0(),8); monete(G,M0().makeTranslation(0,0,-.6),-.8,0,5,.12); monete(G,M0().makeTranslation(0,0,-.6),-.4,.15,3,.12); monete(G,M0().makeTranslation(0,0,-.6),.1,-.1,7,.12);
    G.tipo=0; G.scatola(1.0,.85,-.7,.7,.06,.5,.2,'#ece0c0'); G.scatola(1.0,.91,-.7,.64,.03,.44,.2,'#d9c9a0'); G.tipo=6; G.cilindro(.45,.86,-.45,.07,.16,'#2c2a30',8);
    G.tipo=6; G.scatola(0,0,-2.2,.7,.55,.6,0,'#7a5230'); G.tipo=0; uomo(G,0,-2.2,-PI/2,'siede',{veste:'#efe6d2',orlo:'#7c2a55',manto:'#7c2a55',lunga:0,capelli:'#8f877b',barba:0,alto:1.78,fine:14},.45);
    G.tipo=6; G.scatola(2.3,0,-1.9,.6,.5,.5,0,'#7a5230'); G.tipo=0; uomo(G,2.3,-1.9,-PI/2,'siede',{veste:'#c9b38f',calzoni:'#6a5238',capelli:'#2e2218',alto:1.7,fine:12},.4);
    forziere(G,-2.9,0,-2.3,-PI/2+.15,.78,.85); sacco(G,-4.1,-1.2,0,.9,'#c9ab72'); sacco(G,-4.5,-2,0,.8,'#b99a6a');
    var cc=[[-1.8,2.0,CON],[-.4,3.0,CON2],[1.4,2.3,CON],[2.9,3.2,CON2],[-3.0,3.2,CON]]; cc.forEach(function(c,k){ uomo(G,c[0],c[1],PI/2-.1+(k%2)*.2,k%3===2?'fermo':'porta',Object.assign({alto:1.7+R()*.12},c[2])); if(k%3!==2){ sacco(G,c[0]-.1,c[1]-.05,0,.5,'#c9ab72'); } });
    for(i=0;i<3;i++) G.tipo=0, sacco(G,-2.2+i*.5,2.9+i*.3,i,.8,'#c9ab72'); var P=new PL.Penna(G,M0(),8);
    uomo(G,4.2,-1.0,PI-.3,'lancia',Object.assign({},RO,{alto:1.85,fine:12})); uomo(G,-4.6,-.3,.3,'lancia',Object.assign({},RO,{alto:1.85,fine:12}));
    return esci(G,{cx:0,cz:.3,w:11.5,el:26,y:1.35},{raggio:12,nb:.02},null); },
  /* la paga: l'ufficiale al banco coi sacchetti di monete, la cassa dello Stato accanto, una fila di soldati che aspetta e uno che riceve */
  paga:function(){ var G=new S(), R=dado(12), i; pavimento(G,28,30,-5,'#d6c9aa'); fondoMuro(G,-4.8,26,5.6,'#d0b184',5);
    banco(G,.2,-1,0,3.6); G.tipo=0; [[-1.1,-.15,'#b99a6a'],[-.5,.05,'#c9ab72'],[.4,-.05,'#b99a6a']].forEach(function(s){ var M=M0().makeTranslation(s[0]+.2,.85,-1+s[1]); var P=new PL.Penna(G,M,9); P.ell(V(0,.2,0),[.24,.26,.22],s[2]).ell(V(0,.5,0),[.14,.14,.12],s[2]); P.arto(V(0,.44,0),V(0,.5,0),.12,.1,'#6b2f1f'); });
    monete(G,M0().makeTranslation(.2,0,-1),1.1,0,6,.12); monete(G,M0().makeTranslation(.2,0,-1),1.5,.2,3,.12);
    uomo(G,.4,-2.2,-PI/2,'parla',Object.assign({},RO,{lancia:null,scudo:null,manto:'#7c1f2a',corazza:'#b98f3c',maniche:true,elmo:'#b9bfc2',pennacchio:'#c0392b',alto:1.9,fine:14,ritocca:{Bd:[88,18,28]}}));
    G.tipo=6; G.scatola(-2.2,0,-2.2,.7,.55,.6,0,'#7a5230'); G.tipo=0; uomo(G,-2.2,-2.2,-PI/2,'siede',{veste:'#c9b38f',calzoni:'#6a5238',capelli:'#2e2218',alto:1.7,fine:12},.4);
    forziere(G,3.5,0,-2.4,-PI/2-.2,.7,.85);
    /* la fila: dal banco verso sinistra, uno dopo l'altro, in due file strette */
    for(i=0;i<6;i++){ var z=.9+i*.92, x=-1+(i>2?-.2:0)+(i%2?.12:-.12); uomo(G,i===0?.2:-2.4+i*.05-i*.25,i===0?.65:z-.2,PI/2,i===0?'parla':'lancia',Object.assign({},RO,{scudo:i%2?RO.scudo:null,alto:1.85,fine:12,ritocca:i===0?{Bd:[82,12,34]}:{}})); }
    for(i=0;i<4;i++) uomo(G,-4.4-i*.05,-.2+i*1.0,PI/2+.3,'lancia',Object.assign({},RO,{alto:1.85,fine:11}));
    uomo(G,2.4,1.9,PI-.2,'lancia',Object.assign({},RO,{alto:1.9,asta:[1.9,.9],bandiera:'#7c1f2a',scudo:null,fine:12}));
    return esci(G,{cx:-.4,cz:.4,w:11.5,el:28,y:1.35},{raggio:13,nb:.02},null); },
  /* i soldati: la colonna in marcia, file serrate, aquile e bandiere, un ufficiale a cavallo davanti */
  soldati:function(){ var G=new S(), R=dado(77), i, j; function fh(x,z){ return .05*Math.sin(x*.3)*Math.sin(z*.4); } function fc(x,z){ var s=Math.abs(z+1.6); return s<4.6?mix('#c9b58a','#b79f72',.5+.5*Math.sin(x*1.3+z*2)):mix('#8f9a58','#7a8a48',.5+.5*Math.sin(x*.5+z*.4)); } suolo(G,-40,40,-30,30,.8,fh,fc);
    for(j=0;j<5;j++) for(i=0;i<9;i++){ var x=8-i*1.12+R()*.1, z=-3.6+j*1.0+R()*.05; uomo(G,x,z,.0,(i+j)%2?'passo1':'passo2',Object.assign({},RO,{scudo:(i+j)%3?RO.scudo:null,alto:1.8,fine:8,asta:[1.2,.9],lancia:[.3,1,0]})); }
    [[8.9,-1.6],[8.9,.4],[3.2,-1.6],[-2.4,-1.6]].forEach(function(q,k){ uomo(G,q[0],q[1],0,'passo1',Object.assign({},RO,{scudo:null,alto:1.85,fine:10,asta:[2.2,.9],bandiera:k%2?'#7c1f2a':'#c0392b',lancia:[0,1,0]})); });
    PL.cavaliere(G,Object.assign({x:11.8,z:-1.3,y:0,ry:0,passo:0,lancia:true,fine:11,cavallo:{col:'#7a5233',sella:'#a8501f'},manto:'#7c1f2a',corazza:'#b98f3c'},RO,{scudo:null,pennacchio:'#c0392b'}));
    PL.carro(G,-12.5,-1.4,0); PL.carro(G,-16.5,-.8,0);
    [[-8,-10,4.5],[2,-11,4],[14,-9,4.2],[-14,8,4]].forEach(function(t,k){ albero(G,t[0],t[1],t[2],9+k,k%2); });
    return esci(G,{cx:6.2,cz:-1.5,w:12.5,el:22,y:1.2},{raggio:16,nb:.03},null); },
  c0:function(){ return cas(1); }, c1:function(){ return cas(.75); }, c2:function(){ return cas(.5); }, c3:function(){ return cas(.25); }, c4:function(){ return cas(.04); }
}};
function cas(liv){ var G=new S(); forziere(G,0,0,0,0,liv,1); return esci(G,{cx:0,cz:.35,w:4.0,el:44,y:.35},{raggio:5,nb:.01,amb:.26},null,760,640); }
})();
