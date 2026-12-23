/* Le quadrighe del circo di Caligola e Nerone (infografica «San Pietro, storia di un luogo»): otto momenti del galoppo per ogni colore, in due file di quattro.
   node src/plastico/scatta.mjs circo <uscita> 1280x512 40   Quattro cavalli affiancati, carro leggero basso, auriga in tunica della fazione con le redini: la forma del carro è quella solita dei rilievi del circo, in schema */
(function(){ var S=PL.Solidi, EL=17, PI=Math.PI, CW=6.4, CH=2.56; function v(a,b,c){ return PL.v3(a,b,c); }
function quadriga(G,X,Z,fase,col,cap){ var P=new PL.Penna(G,new THREE.Matrix4().makeTranslation(X,0,Z),12), manti=['#7a4a30','#a26a42','#4a2f22','#c9b498'], i, k;
  for(i=0;i<4;i++) PL.cavallo(G,{x:X+.92+(i%2?.06:0),z:Z-1.17+i*.78,k:.9,fine:10,andatura:'galoppo',fase:(fase+[0,.07,.03,.1][i])%1,col:manti[i],crine:i===3?'#8f7a60':'#2b1c14',sella:false});
  var hop=.03*Math.sin(fase*2*PI), xa=-2.02, r=.34;
  G.tipo=0; P.arto(v(xa+.1,.46+hop,0),v(-.55,.62,0),.035,.03,'#6b4a2a').arto(v(-.55,.62,0),v(.95,1.08,0),.03,.028,'#6b4a2a').arto(v(1.02,1.12,-.62),v(1.02,1.12,.62),.028,.028,'#6b4a2a');      // il timone e il giogo
  P.arto(v(xa,r,-.62),v(xa,r,.62),.03,.03,'#5a3d24');
  [-.56,.56].forEach(function(z){ G.geo(new THREE.TorusGeometry(r-.03,.034,8,30),new THREE.Matrix4().makeTranslation(X+xa,r,Z+z),'#c9a24a'); for(k=0;k<6;k++){ var a=k*PI/3-fase*2*PI*1.6; P.arto(v(xa,r,z),v(xa+Math.cos(a)*(r-.03),r+Math.sin(a)*(r-.03),z),.018,.016,'#8a6238'); } P.ell(v(xa,r,z),[.055,.055,.06],'#c9a24a'); });
  P.ell(v(xa-.03,.42+hop,0),[.42,.045,.44],'#6b4a2a');      // il fondo
  var an=[]; [[.42,.4,.43],[.62,.43,.45],[.86,.42,.44],[1.02,.36,.4],[1.05,.35,.39]].forEach(function(q){ an.push([v(xa-.03,q[0]+hop,0),v(1,0,0),v(0,0,1),q[1],q[2]]); }); P.pelle(an,col,{da:-1.5,a:1.5,n:20}); P.pelle([[v(xa-.03,1.0+hop,0),v(1,0,0),v(0,0,1),.385,.42],[v(xa-.03,1.06+hop,0),v(1,0,0),v(0,0,1),.375,.41]],'#e0bb5c',{da:-1.52,a:1.52,n:20});
  var u=PL.uomo(G,{x:X+xa-.1,z:Z,y:.44+hop,alto:1.68,fine:12,posa:'fermo',veste:col,cintura:'#5a3b24',elmo:'#8a5a34',cresta:false,maniche:true,pugni:true,ritocca:{L:17,C:-10,H:.87,Bd:[58,10,36],Bs:[54,10,40],Gd:[20,8,26],Gs:[-6,8,22]}});
  for(i=0;i<4;i++){ var z=-1.17+i*.78; P.arto(v(xa+.47,1.38+hop+(i%2)*.02,i<2?-.2:.2),v(1.52,1.52,z),.012,.011,'#4a2f1c').arto(v(1.52,1.52,z),v(1.98,1.55,z),.012,.011,'#4a2f1c'); }
}
function tavola(col){ return function(){ var G=new S(), SE=Math.sin(EL*PI/180), i; for(i=0;i<8;i++) quadriga(G,CW*(i%4+.5)+.12,(CH*(Math.floor(i/4)+1)-.42)/SE,i/8,col); var g=new THREE.Group(); g.add(G.maglia()); return {gruppo:g,vista:{cx:CW*2,cz:CH/SE,w:CW*4,el:EL},opzioni:{nb:.012,raggio:18,amb:.3,espo:1.1,ombra:4096},L:1920,A:384}; }; }
PL.opere.circo={quadri:{verdi:tavola('#3f7d3a'),rossi:tavola('#b5342a')}}; })();
